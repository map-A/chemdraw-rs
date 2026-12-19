//! Converged Document Lifecycle & Editing IPC Handlers
//!
//! All `doc_*` commands delegate 100% to `chemdraw-command::CommandCenter` (`XcdxDocument`),
//! eliminating `DocumentHistoryRegistry` split-brain and `DocumentCapability::MoleculeOnly` locks.

use crate::commands::command_center::{
    AuthoritativeDocumentStateDto, build_state_dto_from_session, cmd_dispatch, cmd_open, cmd_redo,
    cmd_undo, maybe_persist_draft,
};
use crate::storage::get_db;
use chemdraw_algorithms::{
    ChemicalAnalysisData, ChemicalWarningDetail, Molecule3D, PhysicalPropertiesData,
    compute_chemical_analysis, compute_physical_properties, generate_3d_coordinates,
    molecule_to_smiles as algo_molecule_to_smiles, smiles_to_molecule as algo_smiles_to_molecule,
    validate_structure_detailed,
};
use chemdraw_bridge::history::DocumentRasterDto;
use chemdraw_command::{GhostPreviewDto, XcdxCommand, global_command_center};
use chemdraw_render::render_xcdx_document_with_bounds;
use chemdraw_xcdx::{ElementGroup, Molecule, PageSetup, Selectable, SelectionHitSet};
use serde::{Deserialize, Serialize};

#[derive(Serialize)]
pub struct SelectedFragmentDto {
    pub molecule: Molecule,
    pub smiles: String,
    pub suggested_attachment_atom_id: Option<usize>,
    pub svg_preview: String,
}

#[derive(Serialize)]
pub struct ClipboardExportPayload {
    pub cdxml: String,
    pub smiles: String,
    pub molfile: String,
    pub png_base64: Option<String>,
}

#[derive(Serialize)]
pub struct PasteResultDto {
    pub document_state: AuthoritativeDocumentStateDto,
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
    pub added_graphic_ids: Vec<usize>,
    pub added_text_ids: Vec<usize>,
}

#[derive(Serialize)]
pub struct PasteSpecialResultDto {
    pub status: String,
    pub prefill_text: String,
    pub suggested_seq_type: Option<String>,
    pub matched_label: Option<String>,
    pub paste_result: Option<PasteResultDto>,
}

#[derive(Serialize)]
pub struct FullClipboardInspectionDto {
    pub change_count: i64,
    pub flavors: Vec<String>,
    pub primary_format: String,
    pub raw_text: String,
    pub has_image: bool,
    pub png_base64: Option<String>,
    pub image_width: Option<u32>,
    pub image_height: Option<u32>,
    pub chem_preview: Option<chemdraw_plugins::ClipboardPreviewDto>,
}

#[derive(Serialize)]
pub struct ApplyRingResultDto {
    pub document_state: AuthoritativeDocumentStateDto,
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
}

#[derive(Serialize)]
pub struct ApplyChemToolResultDto {
    pub document_state: AuthoritativeDocumentStateDto,
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_atom_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
    pub new_text_ids: Vec<usize>,
    pub modified_text_ids: Vec<usize>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ApplyStructureResultDto {
    pub document_state: AuthoritativeDocumentStateDto,
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ConvergedStampCdxmlResultDto {
    pub document_state: AuthoritativeDocumentStateDto,
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
    pub added_graphic_ids: Vec<usize>,
    pub added_text_ids: Vec<usize>,
    pub group_id: Option<usize>,
}

fn encode_base64(bytes: &[u8]) -> String {
    const BASE64_ALPHABET: &[u8; 64] =
        b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut result = String::with_capacity(bytes.len().div_ceil(3) * 4);
    for chunk in bytes.chunks(3) {
        let b0 = chunk[0] as usize;
        let b1 = if chunk.len() > 1 {
            chunk[1] as usize
        } else {
            0
        };
        let b2 = if chunk.len() > 2 {
            chunk[2] as usize
        } else {
            0
        };
        let triple = (b0 << 16) | (b1 << 8) | b2;
        result.push(BASE64_ALPHABET[(triple >> 18) & 0x3F] as char);
        result.push(BASE64_ALPHABET[(triple >> 12) & 0x3F] as char);
        result.push(if chunk.len() > 1 {
            BASE64_ALPHABET[(triple >> 6) & 0x3F] as char
        } else {
            '='
        });
        result.push(if chunk.len() > 2 {
            BASE64_ALPHABET[triple & 0x3F] as char
        } else {
            '='
        });
    }
    result
}

#[tauri::command]
pub fn doc_open(
    doc_id: String,
    initial_mol: Option<Molecule>,
    format: Option<String>,
    _capability: Option<String>,
    file_path: Option<String>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_open(doc_id, file_path, None, format, initial_mol)
}

#[tauri::command]
pub fn doc_set_page_setup(doc_id: String, page_setup: PageSetup) -> Result<(), String> {
    let _ = cmd_dispatch(doc_id, XcdxCommand::SetPageSetup { page_setup }, None)?;
    Ok(())
}

#[tauri::command]
pub fn doc_promote_to_cad(doc_id: String) -> Result<AuthoritativeDocumentStateDto, String> {
    doc_get(doc_id)?.ok_or_else(|| "Document session not found".to_string())
}

#[tauri::command]
pub fn doc_render_raster(doc_id: String, dpi: Option<u32>) -> Result<DocumentRasterDto, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    let (pixmap, bounds) = render_xcdx_document_with_bounds(xdoc, dpi.unwrap_or(144), true)
        .map_err(|e| e.to_string())?;
    let png_bytes = pixmap.encode_png().map_err(|e| e.to_string())?;
    Ok(DocumentRasterDto {
        png_bytes,
        bounds,
        page_bounds: xdoc.document.page.bounds,
        cdxml: None,
    })
}

#[tauri::command]
pub fn doc_close(doc_id: String) -> Result<(), String> {
    let mut center = global_command_center().lock().map_err(|e| e.to_string())?;
    let db = get_db().ok();
    center.close_session(&doc_id, db.as_deref());
    Ok(())
}

#[tauri::command]
pub fn doc_get(doc_id: String) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(receipt) = center.get_receipt(&doc_id) else {
        return Ok(None);
    };
    let Some(sess) = center.get_session(&doc_id) else {
        return Ok(None);
    };
    Ok(Some(build_state_dto_from_session(sess, &receipt)))
}

#[tauri::command]
pub fn doc_apply_op(
    doc_id: String,
    op: chemdraw_bridge::history::TransactionOp,
) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_dispatch(doc_id, XcdxCommand::LegacyTransactionOp { op }, None)
}

#[tauri::command]
pub fn doc_set_molecule(
    doc_id: String,
    next: Molecule,
    commit_history: bool,
) -> Result<AuthoritativeDocumentStateDto, String> {
    if commit_history {
        cmd_dispatch(
            doc_id,
            XcdxCommand::LegacyTransactionOp {
                op: chemdraw_bridge::history::TransactionOp::SetFullMolecule {
                    prev: Box::default(),
                    next: Box::new(next),
                },
            },
            None,
        )
    } else {
        cmd_open(doc_id, None, None, None, Some(next))
    }
}

#[tauri::command]
pub fn doc_undo_session(doc_id: String) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    cmd_undo(doc_id)
}

#[tauri::command]
pub fn doc_redo_session(doc_id: String) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    cmd_redo(doc_id)
}

#[tauri::command]
pub fn doc_select_at_point(
    doc_id: String,
    x: f32,
    y: f32,
    tolerance: Option<f32>,
) -> Result<SelectionHitSet, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center.select_at_point(&doc_id, x, y, tolerance.unwrap_or(8.0)))
}

#[tauri::command]
pub fn doc_select_in_rect(doc_id: String, rect: [f32; 4]) -> Result<SelectionHitSet, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center.select_in_rect(&doc_id, rect))
}

#[tauri::command]
pub fn doc_select_in_polygon(
    doc_id: String,
    polygon: Vec<[f32; 2]>,
) -> Result<SelectionHitSet, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center.select_in_polygon(&doc_id, &polygon))
}

#[tauri::command]
pub fn doc_translate_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    graphic_ids: Vec<usize>,
    text_ids: Vec<usize>,
    dx: f32,
    dy: f32,
    tx_group_id: Option<String>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_dispatch(
        doc_id,
        XcdxCommand::TranslateEntities {
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
            dx,
            dy,
        },
        tx_group_id,
    )
}

#[allow(clippy::too_many_arguments)]
#[tauri::command]
pub fn doc_transform_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    graphic_ids: Vec<usize>,
    text_ids: Vec<usize>,
    angle_rad: f32,
    scale: f32,
    tx_group_id: Option<String>,
    flip_x: Option<bool>,
    flip_y: Option<bool>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_dispatch(
        doc_id,
        XcdxCommand::TransformEntities {
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
            angle_rad,
            scale,
            flip_x: flip_x.unwrap_or(false),
            flip_y: flip_y.unwrap_or(false),
        },
        tx_group_id,
    )
}

#[tauri::command]
pub fn doc_stamp_cdxml_template(
    doc_id: String,
    cdxml: String,
    center: [f32; 2],
    angle_rad: Option<f32>,
    scale: Option<f32>,
    normalize_bond_length: Option<bool>,
    create_group: Option<bool>,
) -> Result<ConvergedStampCdxmlResultDto, String> {
    let mut cc = global_command_center().lock().map_err(|e| e.to_string())?;
    let receipt = cc.dispatch(
        &doc_id,
        XcdxCommand::StampCdxmlTemplate {
            cdxml,
            center,
            angle_rad: angle_rad.unwrap_or(0.0),
            scale: scale.unwrap_or(1.0),
            normalize_bond_length: normalize_bond_length.unwrap_or(false),
            create_group: create_group.unwrap_or(true),
        },
        None,
    )?;
    maybe_persist_draft(&cc, &doc_id, false);
    let sess = cc
        .get_session(&doc_id)
        .ok_or_else(|| "Session missing".to_string())?;
    let state = build_state_dto_from_session(sess, &receipt);
    Ok(ConvergedStampCdxmlResultDto {
        document_state: state,
        added_atom_ids: receipt.added_atom_ids,
        added_bond_ids: receipt.added_bond_ids,
        added_graphic_ids: receipt.added_graphic_ids,
        added_text_ids: receipt.added_text_ids,
        group_id: None,
    })
}

#[tauri::command]
pub fn doc_clean_up(
    doc_id: String,
    target_bond_len: Option<f32>,
    _iterations: Option<usize>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_dispatch(
        doc_id,
        XcdxCommand::CleanUp2D {
            fragment_ids: None,
            target_bond_length: target_bond_len,
        },
        None,
    )
}

#[tauri::command]
pub fn doc_align_selected(
    doc_id: String,
    mode: String,
    atom_ids: Vec<usize>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    Ok(Some(cmd_dispatch(
        doc_id,
        XcdxCommand::AlignEntities {
            mode,
            atom_ids,
            graphic_ids: graphic_ids.unwrap_or_default(),
            text_ids: text_ids.unwrap_or_default(),
        },
        None,
    )?))
}

#[tauri::command]
pub fn doc_distribute_selected(
    doc_id: String,
    mode: String,
    atom_ids: Vec<usize>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    Ok(Some(cmd_dispatch(
        doc_id,
        XcdxCommand::DistributeEntities {
            mode,
            atom_ids,
            graphic_ids: graphic_ids.unwrap_or_default(),
            text_ids: text_ids.unwrap_or_default(),
        },
        None,
    )?))
}

#[tauri::command]
pub fn doc_center_on_page(
    doc_id: String,
    atom_ids: Option<Vec<usize>>,
    bond_ids: Option<Vec<usize>>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_dispatch(
        doc_id,
        XcdxCommand::CenterOnPage {
            atom_ids: atom_ids.unwrap_or_default(),
            bond_ids: bond_ids.unwrap_or_default(),
            graphic_ids: graphic_ids.unwrap_or_default(),
            text_ids: text_ids.unwrap_or_default(),
        },
        None,
    )
}

#[tauri::command]
pub fn doc_clear_document(doc_id: String) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_dispatch(doc_id, XcdxCommand::ClearDocument, None)
}

#[tauri::command]
pub fn doc_add_frame(
    doc_id: String,
    frame_type: String,
    atom_ids: Option<Vec<usize>>,
    bond_ids: Option<Vec<usize>>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
    color: Option<String>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_dispatch(
        doc_id,
        XcdxCommand::AddFrame {
            frame_type,
            atom_ids: atom_ids.unwrap_or_default(),
            bond_ids: bond_ids.unwrap_or_default(),
            graphic_ids: graphic_ids.unwrap_or_default(),
            text_ids: text_ids.unwrap_or_default(),
            color,
        },
        None,
    )
}

#[tauri::command]
pub fn doc_flatten_entities(
    doc_id: String,
    atom_ids: Option<Vec<usize>>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    cmd_dispatch(
        doc_id,
        XcdxCommand::FlattenEntities {
            atom_ids: atom_ids.unwrap_or_default(),
            graphic_ids: graphic_ids.unwrap_or_default(),
            text_ids: text_ids.unwrap_or_default(),
        },
        None,
    )
}

#[tauri::command]
pub fn doc_calculate_properties(doc_id: String) -> Result<ChemicalAnalysisData, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    Ok(compute_chemical_analysis(&xdoc.merged_molecule()))
}

#[tauri::command]
pub fn doc_calculate_physical_props(doc_id: String) -> Result<PhysicalPropertiesData, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    Ok(compute_physical_properties(&xdoc.merged_molecule()))
}

#[tauri::command]
pub fn doc_validate_structure(doc_id: String) -> Result<Vec<ChemicalWarningDetail>, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    let mut warnings = Vec::new();
    for frag in &xdoc.topology.fragments {
        warnings.extend(validate_structure_detailed(&frag.molecule));
    }
    Ok(warnings)
}

#[tauri::command]
pub fn doc_extract_selected_fragment(
    doc_id: String,
    atom_ids: Vec<usize>,
) -> Result<SelectedFragmentDto, String> {
    if atom_ids.is_empty() {
        return Err("No atoms selected".to_string());
    }
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    let merged = xdoc.merged_molecule();
    let (sub_mol, suggested_attach) = merged.extract_fragment_with_attachment(&atom_ids);
    let smiles = algo_molecule_to_smiles(&sub_mol);
    let mut preview_doc = chemdraw_xcdx::XcdxDocument::new_blank();
    preview_doc.insert_isolated_fragment(sub_mol.clone());
    let svg_preview = chemdraw_render::export_xcdx_to_svg(&preview_doc, true);

    Ok(SelectedFragmentDto {
        molecule: sub_mol,
        smiles,
        suggested_attachment_atom_id: suggested_attach,
        svg_preview,
    })
}

fn build_selection_sub_xdoc(
    xdoc: &chemdraw_xcdx::XcdxDocument,
    atom_ids: &[usize],
    bond_ids: &[usize],
    g_ids: &[usize],
    t_ids: &[usize],
) -> (chemdraw_xcdx::XcdxDocument, Molecule) {
    let mut sub_xdoc = chemdraw_xcdx::XcdxDocument::new_blank();
    sub_xdoc.document.style = xdoc.document.style.clone();
    sub_xdoc.document.theme = xdoc.document.theme.clone();

    let sub_mol = if !atom_ids.is_empty() || !bond_ids.is_empty() {
        let merged = xdoc.merged_molecule();
        let m = merged.extract_subgraph(atom_ids, bond_ids);
        if !m.atoms.is_empty() {
            sub_xdoc.insert_isolated_fragment(m.clone());
        }
        m
    } else {
        Molecule::new()
    };

    if !g_ids.is_empty() {
        let gset: std::collections::HashSet<usize> = g_ids.iter().copied().collect();
        for node in &xdoc.graphics.nodes {
            if gset.contains(&node.id) {
                sub_xdoc.graphics.nodes.push(node.clone());
            }
        }
    }
    if !t_ids.is_empty() || !g_ids.is_empty() {
        let tset: std::collections::HashSet<usize> = t_ids.iter().copied().collect();
        let gset: std::collections::HashSet<usize> = g_ids.iter().copied().collect();
        for (i, tb) in xdoc.graphics.text_boxes.iter().enumerate() {
            let tid = tb.entity_id();
            if tset.contains(&tid) || gset.contains(&tid) {
                sub_xdoc.graphics.text_boxes.push(tb.clone());
                let tz = xdoc.graphics.text_box_zs.get(i).copied().unwrap_or(0);
                sub_xdoc.graphics.text_box_zs.push(tz);
            }
        }
    }
    let aset: std::collections::HashSet<usize> = atom_ids.iter().copied().collect();
    let bset: std::collections::HashSet<usize> = bond_ids.iter().copied().collect();
    let gset: std::collections::HashSet<usize> = g_ids.iter().copied().collect();
    let tset: std::collections::HashSet<usize> = t_ids.iter().copied().collect();
    for grp in &xdoc.graphics.groups {
        let match_grp = grp.atom_ids.iter().any(|id| aset.contains(id))
            || grp.shape_ids.iter().any(|id| gset.contains(id))
            || grp.arrow_ids.iter().any(|id| gset.contains(id))
            || grp.bracket_ids.iter().any(|id| gset.contains(id))
            || grp.text_ids.iter().any(|id| tset.contains(id));
        if match_grp {
            sub_xdoc.graphics.groups.push(ElementGroup {
                id: grp.id,
                atom_ids: grp
                    .atom_ids
                    .iter()
                    .filter(|id| aset.contains(id))
                    .copied()
                    .collect(),
                bond_ids: grp
                    .bond_ids
                    .iter()
                    .filter(|id| bset.contains(id))
                    .copied()
                    .collect(),
                arrow_ids: grp
                    .arrow_ids
                    .iter()
                    .filter(|id| gset.contains(id))
                    .copied()
                    .collect(),
                bracket_ids: grp
                    .bracket_ids
                    .iter()
                    .filter(|id| gset.contains(id))
                    .copied()
                    .collect(),
                text_ids: grp
                    .text_ids
                    .iter()
                    .filter(|id| tset.contains(id))
                    .copied()
                    .collect(),
                shape_ids: grp
                    .shape_ids
                    .iter()
                    .filter(|id| gset.contains(id))
                    .copied()
                    .collect(),
            });
        }
    }
    (sub_xdoc, sub_mol)
}

fn avoid_paste_overlap(xdoc: &chemdraw_xcdx::XcdxDocument, base: [f32; 2]) -> [f32; 2] {
    let mut existing_centers: Vec<[f32; 2]> = Vec::new();
    for frag in &xdoc.topology.fragments {
        if !frag.molecule.atoms.is_empty() {
            let mut min_x = f32::INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            for a in &frag.molecule.atoms {
                min_x = min_x.min(a.pos[0]);
                min_y = min_y.min(a.pos[1]);
                max_x = max_x.max(a.pos[0]);
                max_y = max_y.max(a.pos[1]);
            }
            existing_centers.push([(min_x + max_x) * 0.5, (min_y + max_y) * 0.5]);
        }
    }
    for node in &xdoc.graphics.nodes {
        existing_centers.push([
            (node.bbox[0] + node.bbox[2]) * 0.5,
            (node.bbox[1] + node.bbox[3]) * 0.5,
        ]);
    }
    let mut candidate = base;
    for _ in 0..12 {
        let collides = existing_centers
            .iter()
            .any(|c| (c[0] - candidate[0]).hypot(c[1] - candidate[1]) < 8.0);
        if !collides {
            break;
        }
        candidate[0] += 22.0;
        candidate[1] += 22.0;
    }
    candidate
}

fn dispatch_paste_content_internal(
    doc_id: &str,
    content: String,
    target_pos: Option<[f32; 2]>,
) -> Result<PasteResultDto, String> {
    let mut cc = global_command_center().lock().map_err(|e| e.to_string())?;
    let base_pos = target_pos.unwrap_or([360.0, 280.0]);
    let adjusted_pos = cc
        .get_xdoc(doc_id)
        .map(|xdoc| avoid_paste_overlap(xdoc, base_pos))
        .unwrap_or(base_pos);
    let receipt = cc.dispatch(
        doc_id,
        XcdxCommand::PasteContent {
            content,
            target_pos: Some(adjusted_pos),
        },
        None,
    )?;
    maybe_persist_draft(&cc, doc_id, false);
    let sess = cc
        .get_session(doc_id)
        .ok_or_else(|| "Session missing".to_string())?;
    let state = build_state_dto_from_session(sess, &receipt);
    Ok(PasteResultDto {
        document_state: state,
        added_atom_ids: receipt.added_atom_ids,
        added_bond_ids: receipt.added_bond_ids,
        added_graphic_ids: receipt.added_graphic_ids,
        added_text_ids: receipt.added_text_ids,
    })
}

fn dispatch_paste_png_internal(
    doc_id: &str,
    png_bytes: &[u8],
    target_pos: Option<[f32; 2]>,
) -> Result<PasteResultDto, String> {
    let decoded = image::load_from_memory(png_bytes)
        .map_err(|e| format!("Failed to decode clipboard bitmap: {}", e))?;
    let rgba_img = decoded.to_rgba8();
    let width = rgba_img.width();
    let height = rgba_img.height();
    if width == 0 || height == 0 {
        return Err("Clipboard image has zero dimensions".to_string());
    }
    let rgba = rgba_img.into_raw();
    let max_dim = width.max(height) as f32;
    let display_scale = (320.0_f32 / max_dim).min(1.0);
    let half_w = (width as f32) * display_scale * 0.5;
    let half_h = (height as f32) * display_scale * 0.5;

    let mut cc = global_command_center().lock().map_err(|e| e.to_string())?;
    let base_pos = target_pos.unwrap_or([360.0, 260.0]);
    let center = cc
        .get_xdoc(doc_id)
        .map(|xdoc| avoid_paste_overlap(xdoc, base_pos))
        .unwrap_or(base_pos);
    let bounds = [
        center[0] - half_w,
        center[1] - half_h,
        center[0] + half_w,
        center[1] + half_h,
    ];
    let receipt = cc.dispatch(
        doc_id,
        XcdxCommand::AddGraphic {
            entity: chemdraw_xcdx::GraphicEntity::Image {
                id: 0,
                bounds,
                width,
                height,
                rgba,
            },
            z_index: None,
            stroke_color: None,
            fill_color: None,
        },
        None,
    )?;
    maybe_persist_draft(&cc, doc_id, false);
    let sess = cc
        .get_session(doc_id)
        .ok_or_else(|| "Session missing".to_string())?;
    let state = build_state_dto_from_session(sess, &receipt);
    Ok(PasteResultDto {
        document_state: state,
        added_atom_ids: receipt.added_atom_ids,
        added_bond_ids: receipt.added_bond_ids,
        added_graphic_ids: receipt.added_graphic_ids,
        added_text_ids: receipt.added_text_ids,
    })
}

#[tauri::command]
pub fn doc_export_selection_clipboard(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<ClipboardExportPayload, String> {
    let g_ids = graphic_ids.unwrap_or_default();
    let t_ids = text_ids.unwrap_or_default();
    if atom_ids.is_empty() && bond_ids.is_empty() && g_ids.is_empty() && t_ids.is_empty() {
        return Err("No selection to copy".to_string());
    }
    let (sub_xdoc, sub_mol) = {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        let xdoc = center
            .get_xdoc(&doc_id)
            .ok_or_else(|| format!("Document not found: {}", doc_id))?;
        build_selection_sub_xdoc(xdoc, &atom_ids, &bond_ids, &g_ids, &t_ids)
    };

    let cdxml = chemdraw_codecs::compile_xcdx_to_cdxml_string(&sub_xdoc);
    let (smiles, molfile) = if !sub_mol.atoms.is_empty() {
        (
            algo_molecule_to_smiles(&sub_mol),
            chemdraw_bridge::export_molfile_v2000(&sub_mol, "ChemDrawSelection"),
        )
    } else {
        (String::new(), String::new())
    };
    let png_base64 = chemdraw_render::export_xcdx_to_png(&sub_xdoc, 300, true)
        .ok()
        .map(|b| encode_base64(&b));

    Ok(ClipboardExportPayload {
        cdxml,
        smiles,
        molfile,
        png_base64,
    })
}

/// Authoritative multi-flavor `Copy (⌘C)`: writes `chemical/x-cdxml`, `com.adobe.pdf`,
/// `public.png` (300 DPI), `public.svg-image`, `chemical/x-mdl-molfile`, and `SMILES` plain text
/// directly to the native OS pasteboard in one atomic transaction.
#[tauri::command]
pub fn doc_copy_selected(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<ClipboardExportPayload, String> {
    let g_ids = graphic_ids.unwrap_or_default();
    let t_ids = text_ids.unwrap_or_default();
    if atom_ids.is_empty() && bond_ids.is_empty() && g_ids.is_empty() && t_ids.is_empty() {
        return Err("No selection to copy".to_string());
    }
    let (sub_xdoc, sub_mol) = {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        let xdoc = center
            .get_xdoc(&doc_id)
            .ok_or_else(|| format!("Document not found: {}", doc_id))?;
        build_selection_sub_xdoc(xdoc, &atom_ids, &bond_ids, &g_ids, &t_ids)
    };

    let cdxml = chemdraw_codecs::compile_xcdx_to_cdxml_string(&sub_xdoc);
    let (smiles, molfile) = if !sub_mol.atoms.is_empty() {
        (
            algo_molecule_to_smiles(&sub_mol),
            chemdraw_bridge::export_molfile_v2000(&sub_mol, "ChemDrawSelection"),
        )
    } else {
        (String::new(), String::new())
    };
    let svg = chemdraw_render::export_xcdx_to_svg(&sub_xdoc, true);
    let pdf_bytes = chemdraw_render::export_xcdx_to_pdf(&sub_xdoc, true);
    let png_bytes = chemdraw_render::export_xcdx_to_png(&sub_xdoc, 300, true).ok();
    let png_base64 = png_bytes.as_ref().map(|b| encode_base64(b));

    let plain_text = if !smiles.is_empty() {
        smiles.clone()
    } else {
        cdxml.clone()
    };

    crate::clipboard::write_multi_flavor_clipboard(&crate::clipboard::MultiFlavorClipboardWrite {
        cdxml: Some(cdxml.clone()),
        molfile: if molfile.is_empty() {
            None
        } else {
            Some(molfile.clone())
        },
        plain_text: Some(plain_text),
        svg: Some(svg),
        pdf_bytes: if pdf_bytes.is_empty() {
            None
        } else {
            Some(pdf_bytes)
        },
        png_bytes,
    })?;

    Ok(ClipboardExportPayload {
        cdxml,
        smiles,
        molfile,
        png_base64,
    })
}

/// Authoritative `Copy As ▸` for all 8 formats (`smiles`, `cdxml`, `mol`, `mol_v3000`, `svg`, `inchi`, `inchikey`, `png`).
#[tauri::command]
pub fn doc_copy_as_format(
    doc_id: String,
    format: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<String, String> {
    let g_ids = graphic_ids.unwrap_or_default();
    let t_ids = text_ids.unwrap_or_default();
    let fmt = format.trim().to_ascii_lowercase();

    if fmt == "png" {
        let png_bytes = {
            let center = global_command_center().lock().map_err(|e| e.to_string())?;
            let xdoc = center
                .get_xdoc(&doc_id)
                .ok_or_else(|| format!("Document not found: {}", doc_id))?;
            let any_sel = !atom_ids.is_empty()
                || !bond_ids.is_empty()
                || !g_ids.is_empty()
                || !t_ids.is_empty();
            if any_sel {
                let (sub_xdoc, _) =
                    build_selection_sub_xdoc(xdoc, &atom_ids, &bond_ids, &g_ids, &t_ids);
                chemdraw_render::export_xcdx_to_png(&sub_xdoc, 300, true)
                    .map_err(|e| e.to_string())?
            } else {
                if xdoc.topology.fragments.is_empty()
                    && xdoc.graphics.nodes.is_empty()
                    && xdoc.graphics.text_boxes.is_empty()
                {
                    return Err("EMPTY_CANVAS".to_string());
                }
                chemdraw_render::export_xcdx_to_png(xdoc, 300, true).map_err(|e| e.to_string())?
            }
        };
        crate::clipboard::write_png_image_clipboard(png_bytes)?;
        return Ok("PNG (300 DPI)".to_string());
    }

    if atom_ids.is_empty() && bond_ids.is_empty() && g_ids.is_empty() && t_ids.is_empty() {
        return Err("NO_SELECTION".to_string());
    }

    let (sub_xdoc, sub_mol) = {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        let xdoc = center
            .get_xdoc(&doc_id)
            .ok_or_else(|| format!("Document not found: {}", doc_id))?;
        build_selection_sub_xdoc(xdoc, &atom_ids, &bond_ids, &g_ids, &t_ids)
    };

    let text_out = match fmt.as_str() {
        "smiles" => {
            if sub_mol.atoms.is_empty() {
                return Err("NO_CHEMICAL_ATOMS".to_string());
            }
            algo_molecule_to_smiles(&sub_mol)
        }
        "cdxml" => chemdraw_codecs::compile_xcdx_to_cdxml_string(&sub_xdoc),
        "mol" | "molfile" | "mol_v2000" => {
            if sub_mol.atoms.is_empty() {
                return Err("NO_CHEMICAL_ATOMS".to_string());
            }
            chemdraw_bridge::export_molfile_v2000(&sub_mol, "ChemDrawSelection")
        }
        "mol_v3000" => {
            if sub_mol.atoms.is_empty() {
                return Err("NO_CHEMICAL_ATOMS".to_string());
            }
            chemdraw_bridge::export_molfile_v3000(&sub_mol, "ChemDrawSelection")
        }
        "svg" => chemdraw_render::export_xcdx_to_svg(&sub_xdoc, true),
        "inchi" | "inchikey" => {
            if sub_mol.atoms.is_empty() {
                return Err("NO_CHEMICAL_ATOMS".to_string());
            }
            let mol_v2000 = chemdraw_bridge::export_molfile_v2000(&sub_mol, "ChemDrawSelection");
            let smi = algo_molecule_to_smiles(&sub_mol);
            let (inchi, inchikey) = crate::rdkit_bridge::compute_inchi_and_key(&mol_v2000, &smi)?;
            if fmt == "inchikey" { inchikey } else { inchi }
        }
        other => return Err(format!("Unsupported Copy As format: {}", other)),
    };

    if text_out.trim().is_empty() {
        return Err("EMPTY_EXPORT".to_string());
    }
    crate::clipboard::write_plain_text_clipboard(&text_out)?;
    Ok(text_out)
}

#[tauri::command]
pub fn doc_cut_selected(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    graphic_ids: Option<Vec<usize>>,
    text_ids: Option<Vec<usize>>,
) -> Result<ClipboardExportPayload, String> {
    let g_ids = graphic_ids.unwrap_or_default();
    let t_ids = text_ids.unwrap_or_default();
    let payload = doc_copy_selected(
        doc_id.clone(),
        atom_ids.clone(),
        bond_ids.clone(),
        Some(g_ids.clone()),
        Some(t_ids.clone()),
    )?;
    let _ = cmd_dispatch(
        doc_id,
        XcdxCommand::RemoveEntities {
            atom_ids,
            bond_ids,
            graphic_ids: g_ids,
            text_ids: t_ids,
        },
        None,
    )?;
    Ok(payload)
}

#[tauri::command]
pub fn doc_paste_text(
    doc_id: String,
    text: String,
    target_pos: Option<[f32; 2]>,
) -> Result<PasteResultDto, String> {
    let trimmed = text.trim();
    if trimmed.starts_with("InChI=") {
        let (molblock, _) = crate::rdkit_bridge::inchi_to_2d_molblock(trimmed)?;
        return dispatch_paste_content_internal(&doc_id, molblock, target_pos);
    }
    dispatch_paste_content_internal(&doc_id, text, target_pos)
}

fn extract_inchi_line(text: &str) -> Option<&str> {
    text.lines()
        .map(str::trim)
        .find(|line| line.starts_with("InChI="))
}

/// Authoritative multi-flavor `Paste (⌘V)`: sniffs native OS pasteboard in strict ChemDraw receptor priority:
/// `chemical/x-cdxml` -> `chemical/x-mdl-molfile` -> `PlainText (CDXML / Molfile / InChI / SMILES / HELM)` -> `Bitmap PNG/TIFF`.
#[tauri::command]
pub fn doc_paste_clipboard(
    doc_id: String,
    target_pos: Option<[f32; 2]>,
) -> Result<PasteResultDto, String> {
    let snap = crate::clipboard::read_native_clipboard();
    let has_any = snap.cdxml.is_some()
        || snap.molfile.is_some()
        || snap.plain_text.is_some()
        || snap.png_bytes.is_some();
    if !has_any {
        return Err("EMPTY_CLIPBOARD".to_string());
    }

    if let Some(ref cdxml) = snap.cdxml
        && let Ok(res) = dispatch_paste_content_internal(&doc_id, cdxml.clone(), target_pos)
    {
        return Ok(res);
    }

    if let Some(ref mol) = snap.molfile
        && let Ok(res) = dispatch_paste_content_internal(&doc_id, mol.clone(), target_pos)
    {
        return Ok(res);
    }

    if let Some(ref txt) = snap.plain_text {
        let trimmed = txt.trim();
        if let Some(inchi_line) = extract_inchi_line(trimmed)
            && let Ok((molblock, _)) = crate::rdkit_bridge::inchi_to_2d_molblock(inchi_line)
            && let Ok(res) = dispatch_paste_content_internal(&doc_id, molblock, target_pos)
        {
            return Ok(res);
        }
        if let Ok(res) = dispatch_paste_content_internal(&doc_id, trimmed.to_string(), target_pos) {
            return Ok(res);
        }
    }

    if let Some(ref png) = snap.png_bytes
        && let Ok(res) = dispatch_paste_png_internal(&doc_id, png, target_pos)
    {
        return Ok(res);
    }

    Err("UNRECOGNIZED_CLIPBOARD".to_string())
}

/// Authoritative `Paste Special ▸` dispatcher (`smiles`, `name`, `inchi`, `mol_cdxml`, `sequence`).
#[tauri::command]
pub fn doc_paste_special(
    doc_id: String,
    format: String,
    target_pos: Option<[f32; 2]>,
) -> Result<PasteSpecialResultDto, String> {
    let snap = crate::clipboard::read_native_clipboard();
    let fmt = format.trim().to_ascii_lowercase();
    let raw_plain = snap.plain_text.clone().unwrap_or_default();
    let trimmed_plain = raw_plain.trim();

    match fmt.as_str() {
        "smiles" => {
            if trimmed_plain.is_empty() {
                return Err("EMPTY_CLIPBOARD".to_string());
            }
            if trimmed_plain.starts_with("InChI=")
                || trimmed_plain.contains("<CDXML")
                || trimmed_plain.contains("M  END")
                || trimmed_plain.contains(char::is_whitespace)
            {
                return Err("INVALID_SMILES".to_string());
            }
            let mol = algo_smiles_to_molecule(trimmed_plain, [0.0, 0.0])
                .map_err(|_| "INVALID_SMILES".to_string())?;
            if mol.atoms.is_empty() {
                return Err("INVALID_SMILES".to_string());
            }
            let molblock = chemdraw_bridge::export_molfile_v2000(&mol, "PastedSMILES");
            let res = dispatch_paste_content_internal(&doc_id, molblock, target_pos)?;
            Ok(PasteSpecialResultDto {
                status: "pasted".to_string(),
                prefill_text: trimmed_plain.to_string(),
                suggested_seq_type: None,
                matched_label: Some("SMILES".to_string()),
                paste_result: Some(res),
            })
        }
        "inchi" => {
            if trimmed_plain.is_empty() {
                return Err("EMPTY_CLIPBOARD".to_string());
            }
            let Some(inchi_line) = extract_inchi_line(trimmed_plain) else {
                return Err("INVALID_INCHI".to_string());
            };
            let (molblock, _) = crate::rdkit_bridge::inchi_to_2d_molblock(inchi_line)
                .map_err(|_| "INVALID_INCHI".to_string())?;
            let res = dispatch_paste_content_internal(&doc_id, molblock, target_pos)?;
            Ok(PasteSpecialResultDto {
                status: "pasted".to_string(),
                prefill_text: inchi_line.to_string(),
                suggested_seq_type: None,
                matched_label: Some("InChI".to_string()),
                paste_result: Some(res),
            })
        }
        "mol_cdxml" | "mol" | "cdxml" => {
            if let Some(ref xml) = snap.cdxml
                && let Ok(res) = dispatch_paste_content_internal(&doc_id, xml.clone(), target_pos)
            {
                return Ok(PasteSpecialResultDto {
                    status: "pasted".to_string(),
                    prefill_text: String::new(),
                    suggested_seq_type: None,
                    matched_label: Some("CDXML".to_string()),
                    paste_result: Some(res),
                });
            }
            if let Some(ref mol) = snap.molfile
                && let Ok(res) = dispatch_paste_content_internal(&doc_id, mol.clone(), target_pos)
            {
                return Ok(PasteSpecialResultDto {
                    status: "pasted".to_string(),
                    prefill_text: String::new(),
                    suggested_seq_type: None,
                    matched_label: Some("Molfile".to_string()),
                    paste_result: Some(res),
                });
            }
            if trimmed_plain.is_empty() {
                return Err("EMPTY_CLIPBOARD".to_string());
            }
            let is_mol_or_cdxml = trimmed_plain.contains("<CDXML")
                || trimmed_plain.contains("V2000")
                || trimmed_plain.contains("V3000")
                || trimmed_plain.contains("M  END")
                || trimmed_plain.contains("$$$$");
            if !is_mol_or_cdxml {
                return Err("INVALID_MOL_CDXML".to_string());
            }
            let res =
                dispatch_paste_content_internal(&doc_id, trimmed_plain.to_string(), target_pos)
                    .map_err(|_| "INVALID_MOL_CDXML".to_string())?;
            Ok(PasteSpecialResultDto {
                status: "pasted".to_string(),
                prefill_text: String::new(),
                suggested_seq_type: None,
                matched_label: Some(if trimmed_plain.contains("<CDXML") {
                    "CDXML".to_string()
                } else {
                    "Molfile".to_string()
                }),
                paste_result: Some(res),
            })
        }
        "name" => {
            if trimmed_plain.is_empty()
                || trimmed_plain.contains("<CDXML")
                || trimmed_plain.contains("M  END")
            {
                return Ok(PasteSpecialResultDto {
                    status: "open_name_modal".to_string(),
                    prefill_text: String::new(),
                    suggested_seq_type: None,
                    matched_label: None,
                    paste_result: None,
                });
            }
            let single_line = trimmed_plain.lines().next().unwrap_or("").trim();
            if single_line.len() <= 160 {
                let custom_pairs = crate::commands::domain::load_custom_nickname_pairs();
                let resolved_smi =
                    chemdraw_plugins::resolve_chemical_name_strict(single_line, &custom_pairs)
                        .ok()
                        .map(|r| (r.matched_name, r.smiles))
                        .or_else(|| {
                            crate::rdkit_bridge::try_lookup_iupac_smiles(single_line)
                                .map(|s| (single_line.to_string(), s))
                        });
                if let Some((matched_name, smi)) = resolved_smi
                    && let Ok(mol) = algo_smiles_to_molecule(&smi, [0.0, 0.0])
                    && !mol.atoms.is_empty()
                {
                    let molblock = chemdraw_bridge::export_molfile_v2000(&mol, &matched_name);
                    let res = dispatch_paste_content_internal(&doc_id, molblock, target_pos)?;
                    return Ok(PasteSpecialResultDto {
                        status: "pasted".to_string(),
                        prefill_text: single_line.to_string(),
                        suggested_seq_type: None,
                        matched_label: Some(matched_name),
                        paste_result: Some(res),
                    });
                }
            }
            Ok(PasteSpecialResultDto {
                status: "open_name_modal".to_string(),
                prefill_text: single_line.chars().take(120).collect(),
                suggested_seq_type: None,
                matched_label: None,
                paste_result: None,
            })
        }
        "sequence" => {
            if trimmed_plain.is_empty()
                || trimmed_plain.contains("<CDXML")
                || trimmed_plain.contains("M  END")
            {
                return Ok(PasteSpecialResultDto {
                    status: "open_sequence_modal".to_string(),
                    prefill_text: String::new(),
                    suggested_seq_type: None,
                    matched_label: None,
                    paste_result: None,
                });
            }
            let dest = target_pos.unwrap_or([300.0, 240.0]);
            match chemdraw_plugins::resolve_biopolymer_clipboard(trimmed_plain, dest) {
                Ok(chemdraw_plugins::BiopolymerClipboardResolution::Resolved {
                    molecule,
                    detected_kind,
                }) => {
                    let molblock = if molecule.atoms.len() > 999 || molecule.bonds.len() > 999 {
                        chemdraw_bridge::export_molfile_v3000(&molecule, "Biopolymer")
                    } else {
                        chemdraw_bridge::export_molfile_v2000(&molecule, "Biopolymer")
                    };
                    let res = dispatch_paste_content_internal(&doc_id, molblock, target_pos)?;
                    Ok(PasteSpecialResultDto {
                        status: "pasted".to_string(),
                        prefill_text: trimmed_plain.to_string(),
                        suggested_seq_type: Some(detected_kind.clone()),
                        matched_label: Some(detected_kind),
                        paste_result: Some(res),
                    })
                }
                Ok(chemdraw_plugins::BiopolymerClipboardResolution::Ambiguous {
                    clean_sequence,
                    suggested_type,
                }) => Ok(PasteSpecialResultDto {
                    status: "open_sequence_modal".to_string(),
                    prefill_text: clean_sequence,
                    suggested_seq_type: Some(suggested_type),
                    matched_label: None,
                    paste_result: None,
                }),
                Err(_) => Ok(PasteSpecialResultDto {
                    status: "open_sequence_modal".to_string(),
                    prefill_text: trimmed_plain.chars().take(240).collect(),
                    suggested_seq_type: None,
                    matched_label: None,
                    paste_result: None,
                }),
            }
        }
        other => Err(format!("Unsupported Paste Special format: {}", other)),
    }
}

/// Inspects the live native OS pasteboard for `Show Clipboard Viewer...` (`ClipboardModal.tsx`).
#[tauri::command]
pub fn inspect_system_clipboard() -> FullClipboardInspectionDto {
    let snap = crate::clipboard::read_native_clipboard();
    let mut image_width = None;
    let mut image_height = None;
    let png_base64 = snap.png_bytes.as_ref().map(|bytes| {
        if let Ok(img) = image::load_from_memory(bytes) {
            image_width = Some(img.width());
            image_height = Some(img.height());
        }
        encode_base64(bytes)
    });
    let has_image = png_base64.is_some();

    let source_text = snap
        .cdxml
        .clone()
        .or_else(|| snap.molfile.clone())
        .or_else(|| snap.plain_text.clone())
        .unwrap_or_default();

    let chem_preview = if !source_text.trim().is_empty() {
        let trimmed = source_text.trim();
        if let Some(inchi_line) = extract_inchi_line(trimmed)
            && let Ok((molblock, _)) = crate::rdkit_bridge::inchi_to_2d_molblock(inchi_line)
        {
            let mut p = chemdraw_plugins::preview_clipboard_content(&molblock);
            p.detected_format = "IUPAC InChI".to_string();
            Some(p)
        } else {
            let p = chemdraw_plugins::preview_clipboard_content(trimmed);
            Some(p)
        }
    } else {
        None
    };

    let primary_format = if snap.cdxml.is_some() {
        "chemical/x-cdxml".to_string()
    } else if snap.molfile.is_some() {
        "chemical/x-mdl-molfile".to_string()
    } else if let Some(ref cp) = chem_preview
        && cp.valid
    {
        cp.detected_format.clone()
    } else if has_image {
        "image/png".to_string()
    } else if !source_text.trim().is_empty() {
        "text/plain".to_string()
    } else {
        "clipboard/empty".to_string()
    };

    let display_raw_text = snap
        .plain_text
        .or(snap.molfile)
        .or(snap.cdxml)
        .unwrap_or_default();

    FullClipboardInspectionDto {
        change_count: snap.change_count,
        flavors: snap.flavors,
        primary_format,
        raw_text: display_raw_text,
        has_image,
        png_base64,
        image_width,
        image_height,
        chem_preview,
    }
}

#[tauri::command]
pub fn clear_system_clipboard() {
    crate::clipboard::clear_native_clipboard();
}

#[tauri::command]
pub fn write_system_clipboard_text(text: String) -> Result<(), String> {
    crate::clipboard::write_plain_text_clipboard(&text)
}

#[tauri::command]
pub fn smiles_to_molecule(smiles: String, start_pos: Option<[f32; 2]>) -> Result<Molecule, String> {
    let trimmed = smiles.trim();
    if trimmed.is_empty() {
        return Ok(Molecule::default());
    }
    algo_smiles_to_molecule(trimmed, start_pos.unwrap_or([0.0, 0.0]))
        .map_err(|e| format!("Failed to parse SMILES: {}", e))
}

#[tauri::command]
pub fn molecule_to_smiles(mol: Molecule) -> Result<String, String> {
    Ok(algo_molecule_to_smiles(&mol))
}

#[tauri::command]
pub fn doc_generate_3d(doc_id: String) -> Result<Molecule3D, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    generate_3d_coordinates(&xdoc.merged_molecule())
}

#[tauri::command]
pub fn doc_apply_chem_tool(
    doc_id: String,
    payload: chemdraw_bridge::editor::tools::ChemToolPayload,
) -> Result<ApplyChemToolResultDto, String> {
    let mut cc = global_command_center().lock().map_err(|e| e.to_string())?;
    let receipt = cc.dispatch(&doc_id, XcdxCommand::ApplyChemTool { payload }, None)?;
    maybe_persist_draft(&cc, &doc_id, false);
    let sess = cc
        .get_session(&doc_id)
        .ok_or_else(|| "Session missing".to_string())?;
    let state = build_state_dto_from_session(sess, &receipt);
    Ok(ApplyChemToolResultDto {
        document_state: state,
        new_atom_ids: receipt.added_atom_ids,
        new_bond_ids: receipt.added_bond_ids,
        modified_atom_ids: receipt.modified_atom_ids,
        modified_bond_ids: receipt.modified_bond_ids,
        new_text_ids: receipt.added_text_ids,
        modified_text_ids: receipt.modified_text_ids,
    })
}

#[tauri::command]
pub fn doc_get_structure_preview(
    doc_id: String,
    tool_id: String,
    target: chemdraw_bridge::structures::StructureTarget,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<GhostPreviewDto, String> {
    let cc = global_command_center().lock().map_err(|e| e.to_string())?;
    cc.preview(
        &doc_id,
        &XcdxCommand::PlaceStructure {
            tool_id,
            target,
            rotation_rad: custom_rotation,
            scale: custom_scale,
        },
    )
}

#[tauri::command]
pub fn doc_apply_structure_tool(
    doc_id: String,
    tool_id: String,
    target: chemdraw_bridge::structures::StructureTarget,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<ApplyStructureResultDto, String> {
    let mut cc = global_command_center().lock().map_err(|e| e.to_string())?;
    let receipt = cc.dispatch(
        &doc_id,
        XcdxCommand::PlaceStructure {
            tool_id,
            target,
            rotation_rad: custom_rotation,
            scale: custom_scale,
        },
        None,
    )?;
    maybe_persist_draft(&cc, &doc_id, false);
    let sess = cc
        .get_session(&doc_id)
        .ok_or_else(|| "Session missing".to_string())?;
    let state = build_state_dto_from_session(sess, &receipt);
    Ok(ApplyStructureResultDto {
        document_state: state,
        new_atom_ids: receipt.added_atom_ids,
        new_bond_ids: receipt.added_bond_ids,
        modified_bond_ids: receipt.modified_bond_ids,
    })
}

#[tauri::command]
pub fn doc_apply_ring_tool(
    doc_id: String,
    ring_type: String,
    target: chemdraw_bridge::rings::RingTarget,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<ApplyRingResultDto, String> {
    let struct_target = match target {
        chemdraw_bridge::rings::RingTarget::BlankSpace(pt) => {
            chemdraw_bridge::structures::StructureTarget::BlankSpace(pt)
        }
        chemdraw_bridge::rings::RingTarget::Atom(aid) => {
            chemdraw_bridge::structures::StructureTarget::Atom(aid)
        }
        chemdraw_bridge::rings::RingTarget::Bond(bid) => {
            chemdraw_bridge::structures::StructureTarget::Bond(bid)
        }
    };
    let res = doc_apply_structure_tool(
        doc_id,
        ring_type,
        struct_target,
        custom_rotation,
        custom_scale,
    )?;
    Ok(ApplyRingResultDto {
        document_state: res.document_state,
        new_atom_ids: res.new_atom_ids,
        new_bond_ids: res.new_bond_ids,
        modified_bond_ids: res.modified_bond_ids,
    })
}

#[tauri::command]
pub fn doc_commit_snapshot(
    doc_id: String,
    _prev_json: String,
    next_json: String,
) -> Result<bool, String> {
    let next: Molecule = serde_json::from_str(&next_json).map_err(|e| e.to_string())?;
    let _ = doc_set_molecule(doc_id, next, true)?;
    Ok(true)
}

#[tauri::command]
pub fn doc_undo(doc_id: String, _current_json: String) -> Result<Option<String>, String> {
    let Some(state) = cmd_undo(doc_id)? else {
        return Ok(None);
    };
    serde_json::to_string(&state.molecule)
        .map(Some)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn doc_redo(doc_id: String, _current_json: String) -> Result<Option<String>, String> {
    let Some(state) = cmd_redo(doc_id)? else {
        return Ok(None);
    };
    serde_json::to_string(&state.molecule)
        .map(Some)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn doc_can_undo_redo(doc_id: String) -> Result<(bool, bool), String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center.can_undo_redo(&doc_id))
}
