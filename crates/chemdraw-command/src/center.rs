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
    ChemicalStyle, Molecule, PageSetup, SelectionHitSet, XcdxDocument, XcdxProperties,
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

        let (diff, meta) = execute_command(&mut session.xdoc, cmd, tx_group_id)?;
        let scene_diff = build_incremental_scene_diff(&session.xdoc, &diff);
        session.sync_cache_from_diff(&scene_diff);

        if !diff.is_noop() {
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
