//! Unified `CommandCenter` Tauri IPC Gateway
//!
//! Thin IPC forwarding layer connecting the frontend `CommandDispatcher` to
//! `chemdraw-command::CommandCenter`, `chemdraw-codecs`, `chemdraw-render`, and `chemdraw-storage`.

use crate::storage::get_db;
use chemdraw_codecs::{ExportFidelityReport, XcdxFormatKind};
use chemdraw_command::{
    ActiveDocumentSession, CommandDispatchReceipt, GhostPreviewDto, SceneDiff, XcdxCommand,
    global_command_center,
};
use chemdraw_render::RenderScene;
use chemdraw_storage::DocumentFragmentRecord;
use chemdraw_xcdx::{ChemicalStyle, Molecule, PageSetup, SelectionHitSet, XcdxProperties};
use serde::{Deserialize, Serialize};
use std::path::Path;

/// Unified authoritative state DTO returned across both `cmd_*` and converged `doc_*` endpoints.
/// Eliminates `DocumentRasterDto` bitmap overhead and `DocumentCapability::MoleculeOnly` locks.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct AuthoritativeDocumentStateDto {
    pub doc_id: String,
    pub title: String,
    pub molecule: Molecule,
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
    pub is_dirty: bool,
    pub scene: Option<RenderScene>,
    pub scene_diff: Option<SceneDiff>,
    pub page_bounds: [f32; 4],
    pub page_setup: PageSetup,
    pub style: ChemicalStyle,
    pub properties: XcdxProperties,
    pub capability: String,
    pub format: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SaveReceiptDto {
    pub saved_path: String,
    pub format: String,
    pub fidelity: ExportFidelityReport,
}

/// Build an `AuthoritativeDocumentStateDto` from a live `ActiveDocumentSession` in `O(N_nodes)`
/// using its incrementally cached per-fragment `SceneNode` buckets!
pub fn build_state_dto_from_session(
    session: &ActiveDocumentSession,
    receipt: &CommandDispatchReceipt,
) -> AuthoritativeDocumentStateDto {
    let scene_diff = Some(receipt.scene_diff.clone());
    AuthoritativeDocumentStateDto {
        doc_id: receipt.doc_id.clone(),
        title: receipt.title.clone(),
        molecule: session.xdoc.merged_molecule(),
        can_undo: receipt.can_undo,
        can_redo: receipt.can_redo,
        undo_count: receipt.undo_count,
        redo_count: receipt.redo_count,
        undo_label: receipt.undo_label.clone(),
        redo_label: receipt.redo_label.clone(),
        can_repeat: receipt.can_repeat,
        repeat_label: receipt.repeat_label.clone(),
        is_dirty: receipt.is_dirty,
        scene: None,
        scene_diff,
        page_bounds: receipt.page_bounds,
        page_setup: receipt.page_setup.clone(),
        style: receipt.style.clone(),
        properties: receipt.properties.clone(),
        capability: "CadFull".to_string(),
        format: receipt.origin_format.clone(),
    }
}

/// Auto-persist `.xcdx` crash-recovery draft to SQLite on non-transient commits.
pub fn maybe_persist_draft(
    center: &chemdraw_command::CommandCenter,
    doc_id: &str,
    is_transient_drag: bool,
) {
    if is_transient_drag {
        return;
    }
    if let Ok(db) = get_db() {
        let _ = center.persist_session_draft(doc_id, &db);
    }
}

#[tauri::command]
pub fn cmd_open(
    doc_id: String,
    file_path: Option<String>,
    raw_bytes: Option<Vec<u8>>,
    format_hint: Option<String>,
    initial_mol: Option<Molecule>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    let mut center = global_command_center().lock().map_err(|e| e.to_string())?;
    let parsed_hint = format_hint
        .as_deref()
        .and_then(XcdxFormatKind::from_extension);

    let receipt = if let Some(ref fp) = file_path {
        let p = Path::new(fp);
        if p.exists() {
            let db = get_db().ok();
            center.open_file(&doc_id, p, parsed_hint, db.as_deref())?
        } else if let Some(mol) = initial_mol {
            center.open_blank(&doc_id, Some(mol))
        } else {
            return Err(format!("Chemical document file not found: {}", fp));
        }
    } else if let Some(ref bytes) = raw_bytes {
        center.open_bytes(&doc_id, bytes, None, parsed_hint)?
    } else {
        center.open_blank(&doc_id, initial_mol)
    };

    let session = center
        .get_session(&doc_id)
        .ok_or_else(|| format!("Session {} missing after open", doc_id))?;
    Ok(build_state_dto_from_session(session, &receipt))
}

#[tauri::command]
pub fn cmd_dispatch(
    doc_id: String,
    command: XcdxCommand,
    tx_group_id: Option<String>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    let is_drag = tx_group_id.is_some();
    let mut center = global_command_center().lock().map_err(|e| e.to_string())?;
    let receipt = center.dispatch(&doc_id, command, tx_group_id)?;
    maybe_persist_draft(&center, &doc_id, is_drag);
    let session = center
        .get_session(&doc_id)
        .ok_or_else(|| format!("Session {} missing", doc_id))?;
    Ok(build_state_dto_from_session(session, &receipt))
}

#[tauri::command]
pub fn cmd_preview(doc_id: String, command: XcdxCommand) -> Result<GhostPreviewDto, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    center.preview(&doc_id, &command)
}

#[tauri::command]
pub fn cmd_undo(doc_id: String) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let mut center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(receipt) = center.undo(&doc_id) else {
        return Ok(None);
    };
    maybe_persist_draft(&center, &doc_id, false);
    let session = center
        .get_session(&doc_id)
        .ok_or_else(|| format!("Session {} missing", doc_id))?;
    Ok(Some(build_state_dto_from_session(session, &receipt)))
}

#[tauri::command]
pub fn cmd_redo(doc_id: String) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let mut center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(receipt) = center.redo(&doc_id) else {
        return Ok(None);
    };
    maybe_persist_draft(&center, &doc_id, false);
    let session = center
        .get_session(&doc_id)
        .ok_or_else(|| format!("Session {} missing", doc_id))?;
    Ok(Some(build_state_dto_from_session(session, &receipt)))
}

#[tauri::command]
pub fn cmd_repeat(
    doc_id: String,
    atom_ids: Option<Vec<usize>>,
    bond_ids: Option<Vec<usize>>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let mut center = global_command_center().lock().map_err(|e| e.to_string())?;
    let a = atom_ids.unwrap_or_default();
    let b = bond_ids.unwrap_or_default();
    let g = graphic_ids.unwrap_or_default();
    let t = text_ids.unwrap_or_default();
    let Some(receipt) = center.repeat_last_action(&doc_id, &a, &b, &g, &t)? else {
        return Ok(None);
    };
    maybe_persist_draft(&center, &doc_id, false);
    let session = center
        .get_session(&doc_id)
        .ok_or_else(|| format!("Session {} missing", doc_id))?;
    Ok(Some(build_state_dto_from_session(session, &receipt)))
}

#[tauri::command]
pub fn cmd_check_save_fidelity(
    doc_id: String,
    target_format: String,
) -> Result<ExportFidelityReport, String> {
    let fmt = XcdxFormatKind::from_extension(&target_format)
        .ok_or_else(|| format!("Unknown target format: {}", target_format))?;
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    center.check_save_fidelity(&doc_id, fmt)
}

#[tauri::command]
pub fn cmd_save(
    doc_id: String,
    file_path: String,
    format: Option<String>,
) -> Result<SaveReceiptDto, String> {
    let explicit_fmt = format.as_deref().and_then(XcdxFormatKind::from_extension);
    let mut center = global_command_center().lock().map_err(|e| e.to_string())?;
    let db = get_db().ok();
    let path = Path::new(&file_path);
    let (resolved_fmt, fidelity) =
        center.save_to_disk(&doc_id, path, explicit_fmt, db.as_deref())?;

    // Trigger background LanceDB fragment indexing asynchronously if runtime available
    if let Some(xdoc_clone) = center.get_xdoc(&doc_id).cloned() {
        let did = doc_id.clone();
        tauri::async_runtime::spawn(async move {
            if let Ok(lance) = crate::storage::get_lance().await {
                let _ = lance.index_xcdx_document_fragments(&did, &xdoc_clone).await;
            }
        });
    }

    Ok(SaveReceiptDto {
        saved_path: file_path,
        format: resolved_fmt.as_str().to_string(),
        fidelity,
    })
}

#[tauri::command]
pub fn cmd_export(
    doc_id: String,
    format: String,
    dpi: Option<u32>,
    transparent: Option<bool>,
) -> Result<Vec<u8>, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    center.export_session(
        &doc_id,
        &format,
        dpi.unwrap_or(300),
        transparent.unwrap_or(false),
    )
}

#[tauri::command]
pub fn cmd_select_at_point(
    doc_id: String,
    x: f32,
    y: f32,
    tolerance: Option<f32>,
) -> Result<SelectionHitSet, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center.select_at_point(&doc_id, x, y, tolerance.unwrap_or(8.0)))
}

#[tauri::command]
pub fn cmd_select_in_rect(doc_id: String, rect: [f32; 4]) -> Result<SelectionHitSet, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center.select_in_rect(&doc_id, rect))
}

#[tauri::command]
pub fn cmd_select_in_polygon(
    doc_id: String,
    polygon: Vec<[f32; 2]>,
) -> Result<SelectionHitSet, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center.select_in_polygon(&doc_id, &polygon))
}

#[tauri::command]
pub fn cmd_recover_drafts() -> Result<Vec<AuthoritativeDocumentStateDto>, String> {
    let db = get_db()?;
    let drafts = db.list_session_drafts()?;
    let mut center = global_command_center().lock().map_err(|e| e.to_string())?;
    let mut recovered = Vec::new();
    for draft in &drafts {
        if draft.snapshot_xcdx.is_some() {
            if let Ok(receipt) = center.recover_session_draft(draft) {
                if let Some(sess) = center.get_session(&draft.doc_id) {
                    recovered.push(build_state_dto_from_session(sess, &receipt));
                }
            }
        }
    }
    Ok(recovered)
}

#[tauri::command]
pub fn db_search_document_fragments(
    query: String,
    min_mw: Option<f64>,
    max_mw: Option<f64>,
    limit: Option<usize>,
) -> Result<Vec<DocumentFragmentRecord>, String> {
    let db = get_db()?;
    db.search_document_fragments(&query, min_mw, max_mw, limit.unwrap_or(50))
}
