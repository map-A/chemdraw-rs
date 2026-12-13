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
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    let mut sub_xdoc = chemdraw_xcdx::XcdxDocument::new_blank();
    sub_xdoc.document.style = xdoc.document.style.clone();
    sub_xdoc.document.theme = xdoc.document.theme.clone();

    let sub_mol = if !atom_ids.is_empty() || !bond_ids.is_empty() {
        let merged = xdoc.merged_molecule();
        let m = merged.extract_subgraph(&atom_ids, &bond_ids);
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
                    .filter(|id| bond_ids.contains(id))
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
    let payload = doc_export_selection_clipboard(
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
    let mut cc = global_command_center().lock().map_err(|e| e.to_string())?;
    let receipt = cc.dispatch(
        &doc_id,
        XcdxCommand::PasteContent {
            content: text,
            target_pos,
        },
        None,
    )?;
    maybe_persist_draft(&cc, &doc_id, false);
    let sess = cc
        .get_session(&doc_id)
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
