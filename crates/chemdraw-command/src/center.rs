//! Authoritative `CommandCenter` Session Manager, Undo/Redo Coordinator & Storage Bridge
//!
//! Single gateway for opening, creating, editing, previewing, undoing/redoing, selecting,
//! crash-recovering, and saving canonical `XcdxDocument` sessions across all open tabs.

use crate::command::{CommandEffectMeta, XcdxCommand, execute_command};
use crate::diff::{
    SceneDiff, XcdxDiff, build_full_scene_diff, build_incremental_scene_diff,
    compute_document_bounds,
};
use crate::preview::{GhostPreviewDto, preview_command};
use chemdraw_codecs::{
    ExportFidelityReport, XcdxFormatKind, check_export_fidelity, export_xcdx_to_bytes,
    import_bytes_to_xcdx,
};
use chemdraw_render::{export_xcdx_to_pdf, export_xcdx_to_png, export_xcdx_to_svg};
use chemdraw_storage::{Database, SessionDraftRecord};
use chemdraw_xcdx::{
    ChemicalStyle, Molecule, PageSetup, Selectable, SelectionHitSet, XcdxDocument, XcdxProperties,
};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::path::Path;
use std::sync::{LazyLock, Mutex};

const MAX_UNDO_DEPTH: usize = 256;

/// Live in-memory session state for one editor tab
#[derive(Debug, Clone)]
pub struct ActiveDocumentSession {
    pub doc_id: String,
    pub xdoc: XcdxDocument,
    pub origin_path: Option<String>,
    pub origin_format: XcdxFormatKind,
    pub tab_index: i32,
    pub is_dirty: bool,
    pub clean_undo_depth: Option<usize>,
    pub undo_stack: Vec<XcdxDiff>,
    pub redo_stack: Vec<XcdxDiff>,
    pub last_repeatable_cmd: Option<XcdxCommand>,
    /// Incrementally maintained per-fragment `SceneNode` cache (`O(|dirty_fragment|)` updates)
    pub cached_fragment_nodes: HashMap<usize, Vec<chemdraw_render::SceneNode>>,
    /// Incrementally maintained CAD graphics + standalone text `SceneNode` cache
    pub cached_graphics_nodes: Vec<chemdraw_render::SceneNode>,
}

/// Unified authoritative response DTO emitted by `CommandCenter` on `open`, `dispatch`, `undo`, `redo`
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CommandDispatchReceipt {
    pub doc_id: String,
    pub title: String,
    pub origin_path: Option<String>,
    pub origin_format: String,
    pub is_dirty: bool,
    pub can_undo: bool,
    pub can_redo: bool,
    pub undo_count: usize,
    pub redo_count: usize,
    #[serde(default)]
    pub undo_label: Option<String>,
    #[serde(default)]
    pub redo_label: Option<String>,
    #[serde(default)]
    pub can_repeat: bool,
    #[serde(default)]
    pub repeat_label: Option<String>,
    #[serde(default)]
    pub added_atom_ids: Vec<usize>,
    #[serde(default)]
    pub added_bond_ids: Vec<usize>,
    #[serde(default)]
    pub modified_atom_ids: Vec<usize>,
    #[serde(default)]
    pub modified_bond_ids: Vec<usize>,
    #[serde(default)]
    pub added_graphic_ids: Vec<usize>,
    #[serde(default)]
    pub modified_graphic_ids: Vec<usize>,
    #[serde(default)]
    pub added_text_ids: Vec<usize>,
    #[serde(default)]
    pub modified_text_ids: Vec<usize>,
    #[serde(default)]
    pub changed_count: usize,
    pub page_bounds: [f32; 4],
    pub page_setup: PageSetup,
    pub style: ChemicalStyle,
    pub properties: XcdxProperties,
    pub scene_diff: SceneDiff,
}

impl ActiveDocumentSession {
    fn sync_cache_from_diff(&mut self, scene_diff: &SceneDiff) {
        if scene_diff.is_full_replace {
            self.cached_fragment_nodes.clear();
        }
        for rid in &scene_diff.removed_fragment_ids {
            self.cached_fragment_nodes.remove(rid);
        }
        for bucket in &scene_diff.upserted_fragments {
            self.cached_fragment_nodes
                .insert(bucket.fragment_id, bucket.nodes.clone());
        }
        if let Some(ref gnodes) = scene_diff.graphics_nodes {
            self.cached_graphics_nodes = gnodes.clone();
        }
    }

    /// Assemble the complete Z-ordered `RenderScene` from cached fragment & graphic buckets
    /// without re-running bond geometry or CoreText measurement on untouched fragments!
    pub fn compose_cached_render_scene(&self) -> chemdraw_render::RenderScene {
        let bounds = compute_document_bounds(&self.xdoc);
        let mut scene = chemdraw_render::RenderScene::new(
            bounds,
            self.xdoc.document.theme.bg_rgb,
            self.xdoc.document.theme.fg_rgb,
        );
        for frag in &self.xdoc.topology.fragments {
            if let Some(nodes) = self.cached_fragment_nodes.get(&frag.fragment_id) {
                scene.nodes.extend(nodes.iter().cloned());
            }
            let mut pos_by_id = HashMap::with_capacity(frag.molecule.atoms.len());
            for a in &frag.molecule.atoms {
                pos_by_id.insert(a.id, a.pos);
                if a.visible {
                    scene.hit_boxes.push(chemdraw_render::SceneHitBox {
                        kind: chemdraw_render::SceneEntityKind::Atom,
                        id: a.id,
                        bounds: a.label_bbox.unwrap_or([
                            a.pos[0] - 5.0,
                            a.pos[1] - 5.0,
                            a.pos[0] + 5.0,
                            a.pos[1] + 5.0,
                        ]),
                    });
                }
            }
            for b in &frag.molecule.bonds {
                if let (Some(&p1), Some(&p2)) = (pos_by_id.get(&b.source), pos_by_id.get(&b.target))
                {
                    scene.hit_boxes.push(chemdraw_render::SceneHitBox {
                        kind: chemdraw_render::SceneEntityKind::Bond,
                        id: b.id,
                        bounds: [
                            p1[0].min(p2[0]),
                            p1[1].min(p2[1]),
                            p1[0].max(p2[0]),
                            p1[1].max(p2[1]),
                        ],
                    });
                }
            }
        }
        scene
            .nodes
            .extend(self.cached_graphics_nodes.iter().cloned());
        for g in &self.xdoc.graphics.nodes {
            scene.hit_boxes.push(chemdraw_render::SceneHitBox {
                kind: chemdraw_render::SceneEntityKind::Graphic,
                id: g.id,
                bounds: g.bbox,
            });
        }
        for tb in &self.xdoc.graphics.text_boxes {
            scene.hit_boxes.push(chemdraw_render::SceneHitBox {
                kind: chemdraw_render::SceneEntityKind::TextBox,
                id: chemdraw_xcdx::Selectable::entity_id(tb),
                bounds: chemdraw_xcdx::Selectable::bounding_box(tb),
            });
        }
        for (seq, node) in scene.nodes.iter_mut().enumerate() {
            node.seq = seq;
        }
        scene.nodes.sort_by_key(|n| (n.z, n.prio, n.seq));
        scene
    }

    fn build_receipt(
        &self,
        scene_diff: SceneDiff,
        meta: CommandEffectMeta,
    ) -> CommandDispatchReceipt {
        let undo_label = self
            .undo_stack
            .last()
            .map(|d| d.label.clone())
            .filter(|s| !s.is_empty());
        let redo_label = self
            .redo_stack
            .last()
            .map(|d| d.label.clone())
            .filter(|s| !s.is_empty());
        let can_repeat = !self.redo_stack.is_empty() || self.last_repeatable_cmd.is_some();
        let repeat_label = if !self.redo_stack.is_empty() {
            redo_label.clone()
        } else {
            self.last_repeatable_cmd
                .as_ref()
                .and_then(repeatable_command_label)
        };
        CommandDispatchReceipt {
            doc_id: self.doc_id.clone(),
            title: self.xdoc.document.title.clone(),
            origin_path: self.origin_path.clone(),
            origin_format: self.origin_format.as_str().to_string(),
            is_dirty: self.is_dirty,
            can_undo: !self.undo_stack.is_empty(),
            can_redo: !self.redo_stack.is_empty(),
            undo_count: self.undo_stack.len(),
            redo_count: self.redo_stack.len(),
            undo_label,
            redo_label,
            can_repeat,
            repeat_label,
            added_atom_ids: meta.added_atom_ids,
            added_bond_ids: meta.added_bond_ids,
            modified_atom_ids: meta.modified_atom_ids,
            modified_bond_ids: meta.modified_bond_ids,
            added_graphic_ids: meta.added_graphic_ids,
            modified_graphic_ids: meta.modified_graphic_ids,
            added_text_ids: meta.added_text_ids,
            modified_text_ids: meta.modified_text_ids,
            changed_count: meta.changed_count,
            page_bounds: self.xdoc.document.page.bounds,
            page_setup: PageSetup::from_cdxml_page(&self.xdoc.document.page),
            style: self.xdoc.document.style.clone(),
            properties: self.xdoc.properties.clone(),
            scene_diff,
        }
    }
}

/// Thread-safe multi-tab `CommandCenter`
#[derive(Debug, Default)]
pub struct CommandCenter {
    sessions: HashMap<String, ActiveDocumentSession>,
}

static GLOBAL_COMMAND_CENTER: LazyLock<Mutex<CommandCenter>> =
    LazyLock::new(|| Mutex::new(CommandCenter::new()));

pub fn global_command_center() -> &'static Mutex<CommandCenter> {
    &GLOBAL_COMMAND_CENTER
}

impl CommandCenter {
    pub fn new() -> Self {
        Self {
            sessions: HashMap::new(),
        }
    }

    /// Open a blank `XcdxDocument` session (optionally seeded with an initial `Molecule`).
    pub fn open_blank(
        &mut self,
        doc_id: &str,
        initial_mol: Option<Molecule>,
    ) -> CommandDispatchReceipt {
        let mut xdoc = XcdxDocument::new_blank();
        if let Some(mol) = initial_mol
            && (!mol.atoms.is_empty() || !mol.bonds.is_empty())
        {
            xdoc.insert_isolated_fragment(mol);
            chemdraw_algorithms::refresh_xcdx_derived_metadata(&mut xdoc);
        }
        xdoc.sync_id_counters();
        let tab_index = self.sessions.len() as i32;
        let mut session = ActiveDocumentSession {
            doc_id: doc_id.to_string(),
            xdoc,
            origin_path: None,
            origin_format: XcdxFormatKind::Xcdx,
            tab_index,
            is_dirty: false,
            clean_undo_depth: Some(0),
            undo_stack: Vec::new(),
            redo_stack: Vec::new(),
            last_repeatable_cmd: None,
            cached_fragment_nodes: HashMap::new(),
            cached_graphics_nodes: Vec::new(),
        };
        let scene_diff = build_full_scene_diff(&session.xdoc);
        session.sync_cache_from_diff(&scene_diff);
        let receipt = session.build_receipt(scene_diff, CommandEffectMeta::default());
        self.sessions.insert(doc_id.to_string(), session);
        receipt
    }

    /// Open any supported external byte payload or disk file into a canonical `XcdxDocument` session!
    pub fn open_bytes(
        &mut self,
        doc_id: &str,
        bytes: &[u8],
        origin_path: Option<String>,
        format_hint: Option<XcdxFormatKind>,
    ) -> Result<CommandDispatchReceipt, String> {
        let ext_hint = origin_path
            .as_deref()
            .and_then(|p| Path::new(p).extension().and_then(|e| e.to_str()));
        let (mut xdoc, detected_fmt) =
            import_bytes_to_xcdx(bytes, format_hint, ext_hint).map_err(|e| e.to_string())?;
        if let Some(ref p) = origin_path
            && let Some(stem) = Path::new(p).file_stem().and_then(|s| s.to_str())
        {
            xdoc.document.title = stem.to_string();
        }
        xdoc.sync_id_counters();
        let tab_index = self.sessions.len() as i32;
        let mut session = ActiveDocumentSession {
            doc_id: doc_id.to_string(),
            xdoc,
            origin_path,
            origin_format: detected_fmt,
            tab_index,
            is_dirty: false,
            clean_undo_depth: Some(0),
            undo_stack: Vec::new(),
            redo_stack: Vec::new(),
            last_repeatable_cmd: None,
            cached_fragment_nodes: HashMap::new(),
            cached_graphics_nodes: Vec::new(),
        };
        let scene_diff = build_full_scene_diff(&session.xdoc);
        session.sync_cache_from_diff(&scene_diff);
        let receipt = session.build_receipt(scene_diff, CommandEffectMeta::default());
        self.sessions.insert(doc_id.to_string(), session);
        Ok(receipt)
    }

    /// Open directly from a filesystem path (`CDXML`, `XCDX`, `CDX`, `CDS`, `MOL`, `SDF`, `SMI`, `JSON`).
    pub fn open_file(
        &mut self,
        doc_id: &str,
        path: &Path,
        format_hint: Option<XcdxFormatKind>,
        db: Option<&Database>,
    ) -> Result<CommandDispatchReceipt, String> {
        let bytes =
            std::fs::read(path).map_err(|e| format!("Failed to read {}: {}", path.display(), e))?;
        let path_str = path.to_string_lossy().to_string();
        let receipt = self.open_bytes(doc_id, &bytes, Some(path_str.clone()), format_hint)?;
        if let Some(database) = db
            && let Some(sess) = self.sessions.get(doc_id)
        {
            let fname = path
                .file_name()
                .and_then(|n| n.to_str())
                .unwrap_or("document");
            let hash = format!("{:x}", bytes.len() ^ 0x9E37_79B9);
            let thumb = if bytes.len() <= 2_000_000 {
                export_xcdx_to_png(&sess.xdoc, 72, false).ok()
            } else {
                None
            };
            let _ = database.index_xcdx_document(
                doc_id,
                &path_str,
                fname,
                sess.origin_format.as_str(),
                &hash,
                &sess.xdoc,
                thumb,
            );
        }
        Ok(receipt)
    }

    pub fn close_session(&mut self, doc_id: &str, db: Option<&Database>) {
        self.sessions.remove(doc_id);
        if let Some(database) = db {
            let _ = database.remove_session_draft(doc_id);
        }
    }

    pub fn get_xdoc(&self, doc_id: &str) -> Option<&XcdxDocument> {
        self.sessions.get(doc_id).map(|s| &s.xdoc)
    }

    pub fn get_session(&self, doc_id: &str) -> Option<&ActiveDocumentSession> {
        self.sessions.get(doc_id)
    }

    pub fn get_receipt(&self, doc_id: &str) -> Option<CommandDispatchReceipt> {
        let s = self.sessions.get(doc_id)?;
        let scene_diff = build_full_scene_diff(&s.xdoc);
        Some(s.build_receipt(scene_diff, CommandEffectMeta::default()))
    }

    /// Dispatch a mutating `XcdxCommand` on `doc_id`, updating `UndoStack` (with `tx_group_id` coalescing)
    /// and returning an `O(|dirty_fragments|)` incremental `SceneDiff`!
    pub fn dispatch(
        &mut self,
        doc_id: &str,
        cmd: XcdxCommand,
        tx_group_id: Option<String>,
    ) -> Result<CommandDispatchReceipt, String> {
        if !self.sessions.contains_key(doc_id) {
            self.open_blank(doc_id, None);
        }
        let session = self
            .sessions
            .get_mut(doc_id)
            .ok_or_else(|| format!("Session {} missing", doc_id))?;

        let repeatable_snapshot = normalize_repeatable_command(&cmd);
        let (diff, meta) = execute_command(&mut session.xdoc, cmd, tx_group_id)?;
        let scene_diff = build_incremental_scene_diff(&session.xdoc, &diff);
        session.sync_cache_from_diff(&scene_diff);

        if !diff.is_noop() {
            if let Some(rep_cmd) = repeatable_snapshot {
                session.last_repeatable_cmd = Some(rep_cmd);
            }
            if session
                .clean_undo_depth
                .is_some_and(|d| d > session.undo_stack.len())
            {
                session.clean_undo_depth = None;
            }
            session.is_dirty = true;
            session.redo_stack.clear();
            let allow_coalesce = session.clean_undo_depth != Some(session.undo_stack.len());
            let pushed = if allow_coalesce {
                if let Some(last) = session.undo_stack.last_mut() {
                    match last.try_coalesce(diff) {
                        Ok(()) => None,
                        Err(unmerged) => Some(unmerged),
                    }
                } else {
                    Some(diff)
                }
            } else {
                Some(diff)
            };
            if let Some(d) = pushed {
                if session.undo_stack.len() >= MAX_UNDO_DEPTH {
                    session.undo_stack.remove(0);
                    session.clean_undo_depth = session
                        .clean_undo_depth
                        .and_then(|depth| depth.checked_sub(1));
                }
                session.undo_stack.push(d);
            }
        }

        Ok(session.build_receipt(scene_diff, meta))
    }

    /// Pure stateless preview of `cmd` (`0` mutation, `0` history push).
    pub fn preview(&self, doc_id: &str, cmd: &XcdxCommand) -> Result<GhostPreviewDto, String> {
        let blank = XcdxDocument::new_blank();
        let doc = self.get_xdoc(doc_id).unwrap_or(&blank);
        preview_command(doc, cmd)
    }

    /// Undo the top `XcdxDiff` via its exact mathematical inverse `diff.invert()`.
    pub fn undo(&mut self, doc_id: &str) -> Option<CommandDispatchReceipt> {
        let session = self.sessions.get_mut(doc_id)?;
        let diff = session.undo_stack.pop()?;
        let inv = diff.invert();
        inv.apply_to(&mut session.xdoc);
        let scene_diff = build_incremental_scene_diff(&session.xdoc, &inv);
        session.sync_cache_from_diff(&scene_diff);
        session.redo_stack.push(diff);
        session.is_dirty = session.clean_undo_depth != Some(session.undo_stack.len());
        Some(session.build_receipt(scene_diff, CommandEffectMeta::default()))
    }

    /// Redo the top `XcdxDiff` from `redo_stack`.
    pub fn redo(&mut self, doc_id: &str) -> Option<CommandDispatchReceipt> {
        let session = self.sessions.get_mut(doc_id)?;
        let diff = session.redo_stack.pop()?;
        diff.apply_to(&mut session.xdoc);
        let scene_diff = build_incremental_scene_diff(&session.xdoc, &diff);
        session.sync_cache_from_diff(&scene_diff);
        session.undo_stack.push(diff);
        session.is_dirty = session.clean_undo_depth != Some(session.undo_stack.len());
        Some(session.build_receipt(scene_diff, CommandEffectMeta::default()))
    }

    pub fn can_undo_redo(&self, doc_id: &str) -> (bool, bool) {
        self.sessions
            .get(doc_id)
            .map(|s| (!s.undo_stack.is_empty(), !s.redo_stack.is_empty()))
            .unwrap_or((false, false))
    }

    /// Dual-mode `Repeat Last Action (⌘Y)`:
    /// 1. If `redo_stack` is non-empty (immediately after `Undo`), performs `Redo`.
    /// 2. Otherwise replays `last_repeatable_cmd` adapted to the current selection (or with a `+24pt` spatial offset).
    pub fn repeat_last_action(
        &mut self,
        doc_id: &str,
        atom_ids: &[usize],
        bond_ids: &[usize],
        graphic_ids: &[usize],
        text_ids: &[usize],
    ) -> Result<Option<CommandDispatchReceipt>, String> {
        let has_redo = self
            .sessions
            .get(doc_id)
            .is_some_and(|s| !s.redo_stack.is_empty());
        if has_redo {
            return Ok(self.redo(doc_id));
        }

        let Some(last_cmd) = self
            .sessions
            .get(doc_id)
            .and_then(|s| s.last_repeatable_cmd.clone())
        else {
            return Ok(None);
        };

        let commands = {
            let xdoc = self
                .get_xdoc(doc_id)
                .ok_or_else(|| format!("Session {} missing", doc_id))?;
            adapt_repeatable_command(xdoc, &last_cmd, atom_ids, bond_ids, graphic_ids, text_ids)
        };
        if commands.is_empty() {
            return Ok(None);
        }

        let group_id = if commands.len() > 1 {
            let seq = self
                .sessions
                .get(doc_id)
                .map(|s| s.undo_stack.len())
                .unwrap_or(0);
            Some(format!("repeat_batch_{}_{}", doc_id, seq))
        } else {
            None
        };

        let mut final_receipt = None;
        for cmd in commands {
            final_receipt = Some(self.dispatch(doc_id, cmd, group_id.clone())?);
        }
        Ok(final_receipt)
    }

    // --- Spatial Selection Queries (Direct over XcdxDocument) ---

    pub fn select_at_point(&self, doc_id: &str, x: f32, y: f32, tolerance: f32) -> SelectionHitSet {
        self.get_xdoc(doc_id)
            .map(|d| d.select_at_point(x, y, tolerance))
            .unwrap_or_default()
    }

    pub fn select_in_rect(&self, doc_id: &str, rect: [f32; 4]) -> SelectionHitSet {
        self.get_xdoc(doc_id)
            .map(|d| d.select_in_rect(rect[0], rect[1], rect[2], rect[3]))
            .unwrap_or_default()
    }

    pub fn select_in_polygon(&self, doc_id: &str, polygon: &[[f32; 2]]) -> SelectionHitSet {
        self.get_xdoc(doc_id)
            .map(|d| d.select_in_polygon(polygon))
            .unwrap_or_default()
    }

    // --- Save, Export & Crash-Recovery Persistence (`chemdraw-storage` + `chemdraw-codecs`) ---

    pub fn check_save_fidelity(
        &self,
        doc_id: &str,
        target_format: XcdxFormatKind,
    ) -> Result<ExportFidelityReport, String> {
        let doc = self
            .get_xdoc(doc_id)
            .ok_or_else(|| format!("Session {} not found", doc_id))?;
        Ok(check_export_fidelity(doc, target_format))
    }

    /// Export active `XcdxDocument` directly to `.xcdx`, `.cdxml`, `.mol`, `.sdf`, `.smi`, `.png`, `.svg`, or `.pdf`.
    pub fn export_session(
        &self,
        doc_id: &str,
        format: &str,
        dpi: u32,
        transparent: bool,
    ) -> Result<Vec<u8>, String> {
        let doc = self
            .get_xdoc(doc_id)
            .ok_or_else(|| format!("Session {} not found", doc_id))?;
        match format.trim_start_matches('.').to_ascii_lowercase().as_str() {
            "png" => export_xcdx_to_png(doc, dpi.max(36), transparent).map_err(|e| e.to_string()),
            "svg" => Ok(export_xcdx_to_svg(doc, transparent).into_bytes()),
            "pdf" => Ok(export_xcdx_to_pdf(doc, transparent)),
            other => {
                let kind = XcdxFormatKind::from_extension(other)
                    .ok_or_else(|| format!("Unsupported export format: {}", other))?;
                export_xcdx_to_bytes(doc, kind).map_err(|e| e.to_string())
            }
        }
    }

    /// Save active `XcdxDocument` to disk, clearing dirty state, removing crash draft, and indexing into SQLite!
    pub fn save_to_disk(
        &mut self,
        doc_id: &str,
        path: &Path,
        explicit_format: Option<XcdxFormatKind>,
        db: Option<&Database>,
    ) -> Result<(XcdxFormatKind, ExportFidelityReport), String> {
        let target_fmt = explicit_format.unwrap_or_else(|| {
            path.extension()
                .and_then(|e| e.to_str())
                .and_then(XcdxFormatKind::from_extension)
                .unwrap_or(XcdxFormatKind::Xcdx)
        });

        let (bytes, report) = {
            let sess = self
                .sessions
                .get(doc_id)
                .ok_or_else(|| format!("Session {} not found", doc_id))?;
            let rep = check_export_fidelity(&sess.xdoc, target_fmt);
            let encoded =
                export_xcdx_to_bytes(&sess.xdoc, target_fmt).map_err(|e| e.to_string())?;
            (encoded, rep)
        };

        if let Some(parent) = path.parent() {
            let _ = std::fs::create_dir_all(parent);
        }
        std::fs::write(path, &bytes)
            .map_err(|e| format!("Failed to write {}: {}", path.display(), e))?;

        let path_str = path.to_string_lossy().to_string();
        if let Some(sess) = self.sessions.get_mut(doc_id) {
            sess.origin_path = Some(path_str.clone());
            sess.origin_format = target_fmt;
            sess.is_dirty = false;
            sess.clean_undo_depth = Some(sess.undo_stack.len());
            if let Some(stem) = path.file_stem().and_then(|s| s.to_str()) {
                sess.xdoc.document.title = stem.to_string();
            }
            if let Some(database) = db {
                let _ = database.remove_session_draft(doc_id);
                let fname = path
                    .file_name()
                    .and_then(|n| n.to_str())
                    .unwrap_or("document.xcdx");
                let hash = format!("{:x}", bytes.len() ^ 0x517C_C1B7);
                let thumb = if bytes.len() <= 2_000_000 {
                    export_xcdx_to_png(&sess.xdoc, 72, false).ok()
                } else {
                    None
                };
                let _ = database.index_xcdx_document(
                    doc_id,
                    &path_str,
                    fname,
                    target_fmt.as_str(),
                    &hash,
                    &sess.xdoc,
                    thumb,
                );
            }
        }

        Ok((target_fmt, report))
    }

    /// Build a crash-recovery `SessionDraftRecord` containing `.xcdx` archive bytes + `XcdxDiff` WAL JSON.
    pub fn build_session_draft(&self, doc_id: &str) -> Option<SessionDraftRecord> {
        let sess = self.sessions.get(doc_id)?;
        let snapshot_xcdx = sess.xdoc.encode_zip().ok();
        let wal_tail_start = sess.undo_stack.len().saturating_sub(16);
        let wal_log_bytes = serde_json::to_vec(&sess.undo_stack[wal_tail_start..]).ok();
        let now = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);

        Some(SessionDraftRecord {
            doc_id: sess.doc_id.clone(),
            tab_index: sess.tab_index,
            file_path: sess.origin_path.clone(),
            is_dirty: sess.is_dirty,
            wal_log_bytes,
            snapshot_xcdx,
            last_active_at: now,
        })
    }

    /// Persist a session draft into SQLite `editor_sessions`.
    pub fn persist_session_draft(&self, doc_id: &str, db: &Database) -> Result<(), String> {
        if let Some(draft) = self.build_session_draft(doc_id) {
            db.save_session_draft(&draft)?;
        }
        Ok(())
    }

    /// Recover a crashed `ActiveDocumentSession` from SQLite `SessionDraftRecord` (`.xcdx` + `XcdxDiff` WAL).
    pub fn recover_session_draft(
        &mut self,
        draft: &SessionDraftRecord,
    ) -> Result<CommandDispatchReceipt, String> {
        let zip_bytes = draft.snapshot_xcdx.as_deref().ok_or_else(|| {
            format!(
                "Session draft {} has no snapshot_xcdx payload",
                draft.doc_id
            )
        })?;
        let mut xdoc = XcdxDocument::decode_zip(zip_bytes).map_err(|e| e.to_string())?;
        xdoc.sync_id_counters();

        let undo_stack: Vec<XcdxDiff> = draft
            .wal_log_bytes
            .as_deref()
            .and_then(|b| serde_json::from_slice(b).ok())
            .unwrap_or_default();

        let origin_format = draft
            .file_path
            .as_deref()
            .and_then(|p| Path::new(p).extension().and_then(|e| e.to_str()))
            .and_then(XcdxFormatKind::from_extension)
            .unwrap_or(XcdxFormatKind::Xcdx);

        let mut session = ActiveDocumentSession {
            doc_id: draft.doc_id.clone(),
            xdoc,
            origin_path: draft.file_path.clone(),
            origin_format,
            tab_index: draft.tab_index,
            is_dirty: draft.is_dirty,
            clean_undo_depth: if draft.is_dirty {
                None
            } else {
                Some(undo_stack.len())
            },
            undo_stack,
            redo_stack: Vec::new(),
            last_repeatable_cmd: None,
            cached_fragment_nodes: HashMap::new(),
            cached_graphics_nodes: Vec::new(),
        };
        let scene_diff = build_full_scene_diff(&session.xdoc);
        session.sync_cache_from_diff(&scene_diff);
        let receipt = session.build_receipt(scene_diff, CommandEffectMeta::default());
        self.sessions.insert(draft.doc_id.clone(), session);
        Ok(receipt)
    }
}

fn repeatable_command_label(cmd: &XcdxCommand) -> Option<String> {
    let label = match cmd {
        XcdxCommand::TransformEntities {
            flip_x,
            flip_y,
            angle_rad,
            scale,
            ..
        } => {
            if *flip_x || *flip_y {
                "Flip"
            } else if (*angle_rad).abs() > 1e-4 {
                "Rotate"
            } else if (*scale - 1.0).abs() > 1e-4 {
                "Scale"
            } else {
                "Transform"
            }
        }
        XcdxCommand::RotateAtoms3D { .. } => "Rotate3D",
        XcdxCommand::TranslateEntities { .. } => "Move",
        XcdxCommand::AlignEntities { .. } => "Align",
        XcdxCommand::DistributeEntities { .. } => "Distribute",
        XcdxCommand::CenterOnPage { .. } => "CenterOnPage",
        XcdxCommand::FlattenEntities { .. } => "Flatten",
        XcdxCommand::PatchSelectionStyle { .. } => "Style",
        XcdxCommand::AddFrame { .. } => "AddFrame",
        XcdxCommand::CleanUp2D { .. } => "CleanUp2D",
        XcdxCommand::SetAtomProps { .. } | XcdxCommand::ApplyAtomSymbol { .. } => "SetAtom",
        XcdxCommand::ModifyBond { .. } => "ModifyBond",
        XcdxCommand::SproutBond { .. } => "SproutBond",
        XcdxCommand::PlaceStructure { .. } => "PlaceStructure",
        XcdxCommand::StampCdxmlTemplate { .. } => "StampTemplate",
        XcdxCommand::PasteContent { .. } => "PasteContent",
        XcdxCommand::AddAtom { .. } => "AddAtom",
        XcdxCommand::AddGraphic { .. } => "AddGraphic",
        _ => return None,
    };
    Some(label.to_string())
}

fn normalize_repeatable_command(cmd: &XcdxCommand) -> Option<XcdxCommand> {
    repeatable_command_label(cmd)?;
    Some(cmd.clone())
}

fn adapt_repeatable_command(
    xdoc: &XcdxDocument,
    last: &XcdxCommand,
    atom_ids: &[usize],
    bond_ids: &[usize],
    graphic_ids: &[usize],
    text_ids: &[usize],
) -> Vec<XcdxCommand> {
    use chemdraw_bridge::structures::{StructureTarget, set_graphic_id};
    let has_sel = !atom_ids.is_empty()
        || !bond_ids.is_empty()
        || !graphic_ids.is_empty()
        || !text_ids.is_empty();

    match last {
        XcdxCommand::TransformEntities {
            atom_ids: prev_a,
            bond_ids: prev_b,
            graphic_ids: prev_g,
            text_ids: prev_t,
            angle_rad,
            scale,
            flip_x,
            flip_y,
        } => vec![XcdxCommand::TransformEntities {
            atom_ids: if has_sel {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            bond_ids: if has_sel {
                bond_ids.to_vec()
            } else {
                prev_b.clone()
            },
            graphic_ids: if has_sel {
                graphic_ids.to_vec()
            } else {
                prev_g.clone()
            },
            text_ids: if has_sel {
                text_ids.to_vec()
            } else {
                prev_t.clone()
            },
            angle_rad: *angle_rad,
            scale: *scale,
            flip_x: *flip_x,
            flip_y: *flip_y,
        }],
        XcdxCommand::RotateAtoms3D {
            selected_atom_ids: prev_a,
            yaw_rad,
            pitch_rad,
        } => vec![XcdxCommand::RotateAtoms3D {
            selected_atom_ids: if !atom_ids.is_empty() {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            yaw_rad: *yaw_rad,
            pitch_rad: *pitch_rad,
        }],
        XcdxCommand::TranslateEntities {
            atom_ids: prev_a,
            bond_ids: prev_b,
            graphic_ids: prev_g,
            text_ids: prev_t,
            dx,
            dy,
        } => vec![XcdxCommand::TranslateEntities {
            atom_ids: if has_sel {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            bond_ids: if has_sel {
                bond_ids.to_vec()
            } else {
                prev_b.clone()
            },
            graphic_ids: if has_sel {
                graphic_ids.to_vec()
            } else {
                prev_g.clone()
            },
            text_ids: if has_sel {
                text_ids.to_vec()
            } else {
                prev_t.clone()
            },
            dx: *dx,
            dy: *dy,
        }],
        XcdxCommand::AlignEntities {
            mode,
            atom_ids: prev_a,
            graphic_ids: prev_g,
            text_ids: prev_t,
        } => vec![XcdxCommand::AlignEntities {
            mode: mode.clone(),
            atom_ids: if has_sel {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            graphic_ids: if has_sel {
                graphic_ids.to_vec()
            } else {
                prev_g.clone()
            },
            text_ids: if has_sel {
                text_ids.to_vec()
            } else {
                prev_t.clone()
            },
        }],
        XcdxCommand::DistributeEntities {
            mode,
            atom_ids: prev_a,
            graphic_ids: prev_g,
            text_ids: prev_t,
        } => vec![XcdxCommand::DistributeEntities {
            mode: mode.clone(),
            atom_ids: if has_sel {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            graphic_ids: if has_sel {
                graphic_ids.to_vec()
            } else {
                prev_g.clone()
            },
            text_ids: if has_sel {
                text_ids.to_vec()
            } else {
                prev_t.clone()
            },
        }],
        XcdxCommand::CenterOnPage {
            atom_ids: prev_a,
            bond_ids: prev_b,
            graphic_ids: prev_g,
            text_ids: prev_t,
        } => vec![XcdxCommand::CenterOnPage {
            atom_ids: if has_sel {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            bond_ids: if has_sel {
                bond_ids.to_vec()
            } else {
                prev_b.clone()
            },
            graphic_ids: if has_sel {
                graphic_ids.to_vec()
            } else {
                prev_g.clone()
            },
            text_ids: if has_sel {
                text_ids.to_vec()
            } else {
                prev_t.clone()
            },
        }],
        XcdxCommand::FlattenEntities {
            atom_ids: prev_a,
            graphic_ids: prev_g,
            text_ids: prev_t,
        } => vec![XcdxCommand::FlattenEntities {
            atom_ids: if has_sel {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            graphic_ids: if has_sel {
                graphic_ids.to_vec()
            } else {
                prev_g.clone()
            },
            text_ids: if has_sel {
                text_ids.to_vec()
            } else {
                prev_t.clone()
            },
        }],
        XcdxCommand::PatchSelectionStyle {
            atom_ids: prev_a,
            bond_ids: prev_b,
            graphic_ids: prev_g,
            text_ids: prev_t,
            color,
            fill_color,
            font_family,
            font_size,
            bold,
            italic,
            underline,
            subscript,
            superscript,
            alignment,
            line_height_pt,
            max_width,
            rotation_deg,
            stroke_style,
            arrowhead_end,
            fill_style,
            line_width,
        } => vec![XcdxCommand::PatchSelectionStyle {
            atom_ids: if has_sel {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            bond_ids: if has_sel {
                bond_ids.to_vec()
            } else {
                prev_b.clone()
            },
            graphic_ids: if has_sel {
                graphic_ids.to_vec()
            } else {
                prev_g.clone()
            },
            text_ids: if has_sel {
                text_ids.to_vec()
            } else {
                prev_t.clone()
            },
            color: color.clone(),
            fill_color: fill_color.clone(),
            font_family: font_family.clone(),
            font_size: *font_size,
            bold: *bold,
            italic: *italic,
            underline: *underline,
            subscript: *subscript,
            superscript: *superscript,
            alignment: alignment.clone(),
            line_height_pt: *line_height_pt,
            max_width: *max_width,
            rotation_deg: *rotation_deg,
            stroke_style: stroke_style.clone(),
            arrowhead_end: arrowhead_end.clone(),
            fill_style: fill_style.clone(),
            line_width: *line_width,
        }],
        XcdxCommand::AddFrame {
            frame_type,
            atom_ids: prev_a,
            bond_ids: prev_b,
            graphic_ids: prev_g,
            text_ids: prev_t,
            color,
        } => vec![XcdxCommand::AddFrame {
            frame_type: frame_type.clone(),
            atom_ids: if has_sel {
                atom_ids.to_vec()
            } else {
                prev_a.clone()
            },
            bond_ids: if has_sel {
                bond_ids.to_vec()
            } else {
                prev_b.clone()
            },
            graphic_ids: if has_sel {
                graphic_ids.to_vec()
            } else {
                prev_g.clone()
            },
            text_ids: if has_sel {
                text_ids.to_vec()
            } else {
                prev_t.clone()
            },
            color: color.clone(),
        }],
        XcdxCommand::CleanUp2D {
            target_bond_length, ..
        } => {
            let fragment_ids = if !atom_ids.is_empty() {
                let aset: std::collections::HashSet<usize> = atom_ids.iter().copied().collect();
                let fids: Vec<usize> = xdoc
                    .topology
                    .fragments
                    .iter()
                    .filter(|f| f.molecule.atoms.iter().any(|a| aset.contains(&a.id)))
                    .map(|f| f.fragment_id)
                    .collect();
                if fids.is_empty() { None } else { Some(fids) }
            } else {
                None
            };
            vec![XcdxCommand::CleanUp2D {
                fragment_ids,
                target_bond_length: *target_bond_length,
            }]
        }
        XcdxCommand::SetAtomProps {
            atom_id,
            element,
            charge,
            isotope,
            radical,
            custom_label,
        } => {
            let targets = if !atom_ids.is_empty() {
                atom_ids.to_vec()
            } else {
                vec![*atom_id]
            };
            targets
                .into_iter()
                .map(|aid| XcdxCommand::SetAtomProps {
                    atom_id: aid,
                    element: element.clone(),
                    charge: *charge,
                    isotope: *isotope,
                    radical: *radical,
                    custom_label: custom_label.clone(),
                })
                .collect()
        }
        XcdxCommand::ApplyAtomSymbol { atom_id, symbol } => {
            let targets = if !atom_ids.is_empty() {
                atom_ids.to_vec()
            } else {
                vec![*atom_id]
            };
            targets
                .into_iter()
                .map(|aid| XcdxCommand::ApplyAtomSymbol {
                    atom_id: aid,
                    symbol: symbol.clone(),
                })
                .collect()
        }
        XcdxCommand::ModifyBond {
            bond_id,
            bond_type,
            swap_direction,
        } => {
            let targets = if !bond_ids.is_empty() {
                bond_ids.to_vec()
            } else {
                vec![*bond_id]
            };
            targets
                .into_iter()
                .map(|bid| XcdxCommand::ModifyBond {
                    bond_id: bid,
                    bond_type: *bond_type,
                    swap_direction: *swap_direction,
                })
                .collect()
        }
        XcdxCommand::SproutBond {
            atom_id,
            bond_type,
            element,
            angle_rad,
        } => {
            let target_aid = atom_ids.first().copied().unwrap_or(*atom_id);
            vec![XcdxCommand::SproutBond {
                atom_id: target_aid,
                bond_type: *bond_type,
                element: element.clone(),
                angle_rad: *angle_rad,
            }]
        }
        XcdxCommand::PlaceStructure {
            tool_id,
            target,
            rotation_rad,
            scale,
        } => {
            let next_target = if bond_ids.len() == 1 {
                StructureTarget::Bond(bond_ids[0])
            } else if atom_ids.len() == 1 && bond_ids.is_empty() {
                StructureTarget::Atom(atom_ids[0])
            } else {
                match target {
                    StructureTarget::BlankSpace(pos) => {
                        StructureTarget::BlankSpace([pos[0] + 24.0, pos[1] + 24.0])
                    }
                    _ => StructureTarget::BlankSpace([360.0, 260.0]),
                }
            };
            vec![XcdxCommand::PlaceStructure {
                tool_id: tool_id.clone(),
                target: next_target,
                rotation_rad: *rotation_rad,
                scale: *scale,
            }]
        }
        XcdxCommand::StampCdxmlTemplate {
            cdxml,
            center,
            angle_rad,
            scale,
            normalize_bond_length,
            create_group,
        } => vec![XcdxCommand::StampCdxmlTemplate {
            cdxml: cdxml.clone(),
            center: [center[0] + 24.0, center[1] + 24.0],
            angle_rad: *angle_rad,
            scale: *scale,
            normalize_bond_length: *normalize_bond_length,
            create_group: *create_group,
        }],
        XcdxCommand::PasteContent {
            content,
            target_pos,
        } => {
            let base = target_pos.unwrap_or([360.0, 280.0]);
            vec![XcdxCommand::PasteContent {
                content: content.clone(),
                target_pos: Some([base[0] + 24.0, base[1] + 24.0]),
            }]
        }
        XcdxCommand::AddAtom {
            element,
            pos,
            charge,
            isotope,
        } => vec![XcdxCommand::AddAtom {
            element: element.clone(),
            pos: [pos[0] + 24.0, pos[1] + 24.0],
            charge: *charge,
            isotope: *isotope,
        }],
        XcdxCommand::AddGraphic {
            entity,
            stroke_color,
            fill_color,
            ..
        } => {
            let mut cloned = entity.clone();
            set_graphic_id(&mut cloned, 0);
            cloned.translate(24.0, 24.0);
            vec![XcdxCommand::AddGraphic {
                entity: cloned,
                z_index: None,
                stroke_color: stroke_color.clone(),
                fill_color: fill_color.clone(),
            }]
        }
        _ => Vec::new(),
    }
}
