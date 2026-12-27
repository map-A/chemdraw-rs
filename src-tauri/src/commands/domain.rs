//! Thin Tauri IPC Command Handlers for Authoritative Domain & Scientific Calculations
//!
//! All domain operations read from and commit through `chemdraw-command::CommandCenter` (`XcdxDocument`).

use crate::commands::command_center::{
    AuthoritativeDocumentStateDto, build_state_dto_from_session, cmd_dispatch, maybe_persist_draft,
};
use crate::commands::document::ConvergedStampCdxmlResultDto;
use chemdraw_bridge::chemistry::{
    CadGeometryMetrics, ChemStatsDto, EntitySearchResultDto, HitTestDto, ViewportFitResult,
    compute_cad_geometry, compute_chem_stats_dto, fit_document_viewport, hit_test_molecule,
    preview_chain_points, search_molecule_entities, select_connected_component, snap_bond_endpoint,
};
use chemdraw_bridge::history::TransactionOp;
use chemdraw_bridge::selection::SelectionResult;
use chemdraw_codecs::compile_xcdx_to_cdxml_doc;
use chemdraw_command::{XcdxCommand, global_command_center};
use chemdraw_plugins::{
    BioSequenceStatsDto, ChemicalPropertyReport, ClipboardPreviewDto, CrystalCellMetricsDto,
    Geometry3DMeasurementDto, MarkushLibraryDto, NmrSpectrumResult, RGroupInputDto, RLogicRuleDto,
    ResolvedChemicalDto, RetroRouteNodeDto, StoichiometryReport, StructureToNameDto,
    StructureValidationReportDto, TlcSpotInputDto, analyze_biopolymer_sequence,
    analyze_retrosynthesis_on_xcdx, analyze_stoichiometry_on_xcdx, analyze_structure_on_xcdx,
    build_biopolymer_from_input, build_orbital_subgraph, build_tlc_plate_subgraph,
    calculate_crystal_cell_on_xcdx, enumerate_markush_with_r_logic, generate_dft_deck_on_xcdx,
    measure_3d_geometry_on_xcdx, predict_nmr_on_xcdx_with_options, preview_clipboard_content,
    resolve_chemical_identifier, structure_to_iupac_or_common_name, validate_structure_on_xcdx,
};
use chemdraw_xcdx::{BondType, Molecule};
use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
pub struct JoinAtomsResultDto {
    pub merged_count: usize,
    pub document_state: AuthoritativeDocumentStateDto,
}

#[derive(Debug, Clone, Serialize)]
pub struct SproutBondResultDto {
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
    pub document_state: AuthoritativeDocumentStateDto,
}

#[derive(Debug, Clone, Serialize)]
pub struct StructureActionResultDto {
    pub changed_count: usize,
    pub document_state: AuthoritativeDocumentStateDto,
}

fn merged_or_empty(doc_id: &str) -> Result<Molecule, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center
        .get_xdoc(doc_id)
        .map(|d| d.merged_molecule())
        .unwrap_or_default())
}

#[tauri::command]
pub fn doc_calculate_chem_stats(
    doc_id: String,
    selected_atom_ids: Option<Vec<usize>>,
    selected_bond_ids: Option<Vec<usize>>,
) -> Result<ChemStatsDto, String> {
    let mol = merged_or_empty(&doc_id)?;
    Ok(compute_chem_stats_dto(
        &mol,
        selected_atom_ids.as_deref().unwrap_or(&[]),
        selected_bond_ids.as_deref().unwrap_or(&[]),
    ))
}

#[derive(Debug, Clone, Serialize)]
pub struct CadGeometryExtendedDto {
    pub metrics: CadGeometryMetrics,
    pub pair_distance_px: Option<f32>,
    pub pair_distance_angstrom: Option<f32>,
    pub pair_angle_deg: Option<f32>,
    pub pair_dx: Option<f32>,
    pub pair_dy: Option<f32>,
}

#[tauri::command]
pub fn doc_calculate_geometry(
    doc_id: String,
    selected_atom_ids: Option<Vec<usize>>,
) -> Result<CadGeometryExtendedDto, String> {
    let mol = merged_or_empty(&doc_id)?;
    let metrics = compute_cad_geometry(&mol, selected_atom_ids.as_deref())?;

    let mut pair_distance_px = None;
    let mut pair_distance_angstrom = None;
    let mut pair_angle_deg = None;
    let mut pair_dx = None;
    let mut pair_dy = None;

    if let Some(ref ids) = selected_atom_ids {
        if ids.len() == 2 {
            if let (Some(a1), Some(a2)) = (mol.get_atom(ids[0]), mol.get_atom(ids[1])) {
                let dx = a2.pos[0] - a1.pos[0];
                let dy = a2.pos[1] - a1.pos[1];
                let dist = (dx * dx + dy * dy).sqrt();
                pair_dx = Some(dx);
                pair_dy = Some(dy);
                pair_distance_px = Some(dist);
                pair_distance_angstrom = Some((dist / 42.0) * 1.54);
                pair_angle_deg = Some((-dy).atan2(dx).to_degrees());
            }
        }
    }

    Ok(CadGeometryExtendedDto {
        metrics,
        pair_distance_px,
        pair_distance_angstrom,
        pair_angle_deg,
        pair_dx,
        pair_dy,
    })
}

#[tauri::command]
pub fn doc_fit_viewport(
    doc_id: String,
    viewport_width: f32,
    viewport_height: f32,
    padding: Option<f32>,
) -> Result<ViewportFitResult, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    if let Some(xdoc) = center.get_xdoc(&doc_id) {
        let cdxml_doc = compile_xcdx_to_cdxml_doc(xdoc);
        let mol = xdoc.merged_molecule();
        Ok(fit_document_viewport(
            Some(&cdxml_doc),
            &mol,
            viewport_width,
            viewport_height,
            padding.unwrap_or(56.0),
        ))
    } else {
        let empty = Molecule::new();
        Ok(fit_document_viewport(
            None,
            &empty,
            viewport_width,
            viewport_height,
            padding.unwrap_or(56.0),
        ))
    }
}

#[tauri::command]
pub fn doc_hit_test(doc_id: String, x: f32, y: f32, zoom: f32) -> Result<HitTestDto, String> {
    let mol = merged_or_empty(&doc_id)?;
    Ok(hit_test_molecule(&mol, x, y, zoom))
}

#[tauri::command]
pub fn doc_select_connected_component(
    doc_id: String,
    atom_id: Option<usize>,
    bond_id: Option<usize>,
) -> Result<SelectionResult, String> {
    let mol = merged_or_empty(&doc_id)?;
    Ok(select_connected_component(&mol, atom_id, bond_id))
}

#[tauri::command]
pub fn doc_snap_bond_cursor(
    anchor_pos: [f32; 2],
    cursor_pos: [f32; 2],
    fixed_angle_deg: Option<f32>,
    fixed_length_mult: Option<f32>,
    canonical_bond_len: Option<f32>,
) -> [f32; 2] {
    snap_bond_endpoint(
        anchor_pos,
        cursor_pos,
        fixed_angle_deg,
        fixed_length_mult,
        canonical_bond_len.unwrap_or(30.0),
    )
}

#[tauri::command]
pub fn doc_preview_chain(
    chain_type: String,
    start_pos: [f32; 2],
    cursor_pos: [f32; 2],
    bond_length: Option<f32>,
) -> Vec<[f32; 2]> {
    preview_chain_points(
        &chain_type,
        start_pos,
        cursor_pos,
        bond_length.unwrap_or(30.0),
    )
}

#[tauri::command]
pub fn doc_rotate_3d_atoms(
    doc_id: String,
    selected_atom_ids: Vec<usize>,
    yaw_rad: f32,
    pitch_rad: f32,
    commit: bool,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let tx_group = if commit {
        None
    } else {
        Some(format!("rot3d_{}", doc_id))
    };
    let state = cmd_dispatch(
        doc_id,
        XcdxCommand::RotateAtoms3D {
            selected_atom_ids,
            yaw_rad,
            pitch_rad,
        },
        tx_group,
    )?;
    Ok(Some(state))
}

#[tauri::command]
pub fn doc_batch_ops(
    doc_id: String,
    ops: Vec<TransactionOp>,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let state = cmd_dispatch(
        doc_id,
        XcdxCommand::LegacyTransactionOp {
            op: TransactionOp::Batch(ops),
        },
        None,
    )?;
    Ok(Some(state))
}

#[tauri::command]
pub fn doc_delete_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    arrow_ids: Vec<usize>,
    bracket_ids: Vec<usize>,
    text_ids: Vec<usize>,
    shape_ids: Vec<usize>,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let mut graphic_ids = shape_ids;
    graphic_ids.extend(arrow_ids);
    graphic_ids.extend(bracket_ids);
    let state = cmd_dispatch(
        doc_id,
        XcdxCommand::RemoveEntities {
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
        },
        None,
    )?;
    Ok(Some(state))
}

#[allow(clippy::too_many_arguments)]
#[tauri::command]
pub fn doc_group_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    arrow_ids: Vec<usize>,
    bracket_ids: Vec<usize>,
    text_ids: Vec<usize>,
    shape_ids: Vec<usize>,
) -> Result<Option<(usize, AuthoritativeDocumentStateDto)>, String> {
    let mut graphic_ids = shape_ids;
    graphic_ids.extend(arrow_ids.iter().copied());
    graphic_ids.extend(bracket_ids.iter().copied());
    let state = cmd_dispatch(
        doc_id.clone(),
        XcdxCommand::GroupEntities {
            atom_ids,
            bond_ids,
            graphic_ids,
            arrow_ids,
            bracket_ids,
            text_ids,
            group_type: None,
        },
        None,
    )?;
    let group_id = global_command_center()
        .lock()
        .ok()
        .and_then(|c| {
            c.get_xdoc(&doc_id)
                .and_then(|d| d.graphics.groups.last().map(|g| g.id))
        })
        .unwrap_or(1);
    Ok(Some((group_id, state)))
}

#[allow(clippy::too_many_arguments)]
#[tauri::command]
pub fn doc_ungroup_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    arrow_ids: Vec<usize>,
    bracket_ids: Vec<usize>,
    text_ids: Vec<usize>,
    shape_ids: Vec<usize>,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let group_ids = {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        if let Some(xdoc) = center.get_xdoc(&doc_id) {
            xdoc.graphics
                .groups
                .iter()
                .filter(|g| {
                    g.atom_ids.iter().any(|a| atom_ids.contains(a))
                        || g.bond_ids.iter().any(|b| bond_ids.contains(b))
                        || g.shape_ids.iter().any(|s| shape_ids.contains(s))
                        || g.arrow_ids.iter().any(|a| arrow_ids.contains(a))
                        || g.bracket_ids.iter().any(|b| bracket_ids.contains(b))
                        || g.text_ids.iter().any(|t| text_ids.contains(t))
                })
                .map(|g| g.id)
                .collect::<Vec<_>>()
        } else {
            Vec::new()
        }
    };
    let state = cmd_dispatch(doc_id, XcdxCommand::UngroupEntities { group_ids }, None)?;
    Ok(Some(state))
}

#[tauri::command]
pub fn doc_reorder_shapes(
    doc_id: String,
    shape_ids: Vec<usize>,
    to_front: bool,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let state = cmd_dispatch(
        doc_id,
        XcdxCommand::ReorderZ {
            entity_ids: shape_ids,
            bring_to_front: to_front,
        },
        None,
    )?;
    Ok(Some(state))
}

#[tauri::command]
pub fn doc_join_selected_atoms(
    doc_id: String,
    atom_ids: Vec<usize>,
    tolerance: Option<f32>,
) -> Result<JoinAtomsResultDto, String> {
    if atom_ids.len() < 2 {
        return Err("Select at least 2 atoms to join".to_string());
    }
    let (atom_a, atom_b) = {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        if let Some(xdoc) = center.get_xdoc(&doc_id) {
            let find_pos = |id: usize| -> Option<[f32; 2]> {
                xdoc.topology
                    .fragments
                    .iter()
                    .find_map(|f| f.molecule.get_atom(id).map(|a| a.pos))
            };
            let mut best_pair = (atom_ids[0], atom_ids[1]);
            let mut best_dist = f32::INFINITY;
            for i in 0..atom_ids.len() {
                for j in (i + 1)..atom_ids.len() {
                    if let (Some(p1), Some(p2)) = (find_pos(atom_ids[i]), find_pos(atom_ids[j])) {
                        let d = (p1[0] - p2[0]).hypot(p1[1] - p2[1]);
                        if d < best_dist {
                            best_dist = d;
                            best_pair = (atom_ids[i], atom_ids[j]);
                        }
                    }
                }
            }
            if let Some(max_dist) = tolerance
                && best_dist.is_finite()
                && best_dist > max_dist
            {
                return Err(format!(
                    "Selected atoms are {:.1} pt apart (tolerance {:.1} pt)",
                    best_dist, max_dist
                ));
            }
            best_pair
        } else {
            (atom_ids[0], atom_ids[1])
        }
    };
    let state = cmd_dispatch(doc_id, XcdxCommand::JoinAtoms { atom_a, atom_b }, None)?;
    Ok(JoinAtomsResultDto {
        merged_count: 1,
        document_state: state,
    })
}

#[tauri::command]
pub fn doc_sprout_or_connect_bond(
    doc_id: String,
    source_atom_id: Option<usize>,
    start_pos: [f32; 2],
    end_pos: [f32; 2],
    target_atom_id: Option<usize>,
    bond_type: BondType,
    element: Option<String>,
) -> Result<SproutBondResultDto, String> {
    let mut cc = global_command_center().lock().map_err(|e| e.to_string())?;
    let mut receipt = cc.dispatch(
        &doc_id,
        XcdxCommand::AddOrCycleBond {
            start_atom_id: source_atom_id,
            start_pos,
            end_atom_id: target_atom_id,
            end_pos,
            bond_type,
        },
        None,
    )?;
    if let Some(el) = element {
        if el != "C" {
            if let Some(&last_aid) = receipt.added_atom_ids.last() {
                receipt = cc.dispatch(
                    &doc_id,
                    XcdxCommand::SetAtomProps {
                        atom_id: last_aid,
                        element: Some(el),
                        charge: None,
                        isotope: None,
                        radical: None,
                        custom_label: None,
                    },
                    None,
                )?;
            }
        }
    }
    maybe_persist_draft(&cc, &doc_id, false);
    let sess = cc
        .get_session(&doc_id)
        .ok_or_else(|| "Session missing".to_string())?;
    let document_state = build_state_dto_from_session(sess, &receipt);
    Ok(SproutBondResultDto {
        added_atom_ids: receipt.added_atom_ids,
        added_bond_ids: receipt.added_bond_ids,
        document_state,
    })
}

#[tauri::command]
pub fn doc_merge_molecule_subgraph(
    doc_id: String,
    incoming: Molecule,
    center: Option<[f32; 2]>,
    angle_rad: Option<f32>,
    scale: Option<f32>,
) -> Result<ConvergedStampCdxmlResultDto, String> {
    let xml = chemdraw_bridge::to_cdxml(&incoming);
    crate::commands::document::doc_stamp_cdxml_template(
        doc_id,
        xml,
        center.unwrap_or([320.0, 240.0]),
        angle_rad,
        scale,
        Some(false),
        Some(false),
    )
}

#[allow(clippy::too_many_arguments)]
#[tauri::command]
pub fn doc_apply_style_patch(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    shape_ids: Vec<usize>,
    text_ids: Vec<usize>,
    color: Option<String>,
    fill_color: Option<String>,
    font_family: Option<String>,
    font_size: Option<f32>,
    bold: Option<bool>,
    italic: Option<bool>,
    underline: Option<bool>,
    subscript: Option<bool>,
    superscript: Option<bool>,
    alignment: Option<String>,
    line_height_pt: Option<f32>,
    max_width: Option<f32>,
    rotation_deg: Option<f32>,
    stroke_style: Option<String>,
    arrowhead_end: Option<String>,
    fill_style: Option<String>,
    line_width: Option<f32>,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let state = cmd_dispatch(
        doc_id,
        XcdxCommand::PatchSelectionStyle {
            atom_ids,
            bond_ids,
            graphic_ids: shape_ids,
            text_ids,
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
        },
        None,
    )?;
    Ok(Some(state))
}

#[tauri::command]
pub fn doc_scale_coordinates(
    doc_id: String,
    ratio: f32,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let all_atom_ids = {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        center
            .get_xdoc(&doc_id)
            .map(|d| {
                d.topology
                    .fragments
                    .iter()
                    .flat_map(|f| f.molecule.atoms.iter().map(|a| a.id))
                    .collect::<Vec<_>>()
            })
            .unwrap_or_default()
    };
    let state = cmd_dispatch(
        doc_id,
        XcdxCommand::TransformEntities {
            atom_ids: all_atom_ids,
            bond_ids: Vec::new(),
            graphic_ids: Vec::new(),
            text_ids: Vec::new(),
            angle_rad: 0.0,
            scale: ratio.max(0.05),
            flip_x: false,
            flip_y: false,
        },
        None,
    )?;
    Ok(Some(state))
}

#[tauri::command]
pub fn doc_apply_structure_action(
    doc_id: String,
    action: String,
    selected_atom_ids: Vec<usize>,
    selected_bond_ids: Vec<usize>,
    extra: Option<String>,
) -> Result<StructureActionResultDto, String> {
    let enriched_extra = match action.as_str() {
        "expand_labels" | "structure_to_name_caption" if extra.is_none() => {
            let pairs = load_custom_nickname_pairs();
            serde_json::to_string(&pairs).ok()
        }
        "contract_labels" => {
            let pairs = load_custom_nickname_pairs();
            let raw_lbl = extra
                .as_deref()
                .map(str::trim)
                .filter(|s| !s.is_empty() && !s.starts_with('{'));
            serde_json::to_string(&serde_json::json!({
                "label": raw_lbl,
                "custom_nicknames": pairs,
            }))
            .ok()
            .or(extra)
        }
        _ => extra,
    };

    let mut cc = global_command_center().lock().map_err(|e| e.to_string())?;
    let receipt = cc.dispatch(
        &doc_id,
        XcdxCommand::ApplyStructureAction {
            action,
            atom_ids: selected_atom_ids,
            bond_ids: selected_bond_ids,
            extra: enriched_extra,
        },
        None,
    )?;
    maybe_persist_draft(&cc, &doc_id, false);
    let sess = cc
        .get_session(&doc_id)
        .ok_or_else(|| "Session missing".to_string())?;
    let changed_count = receipt.changed_count;
    let document_state = build_state_dto_from_session(sess, &receipt);
    Ok(StructureActionResultDto {
        changed_count,
        document_state,
    })
}

#[tauri::command]
pub fn doc_diagnose_structure(
    doc_id: String,
    selected_atom_ids: Option<Vec<usize>>,
) -> Result<StructureValidationReportDto, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let blank = chemdraw_xcdx::XcdxDocument::new_blank();
    let xdoc = center.get_xdoc(&doc_id).unwrap_or(&blank);
    Ok(validate_structure_on_xcdx(
        xdoc,
        selected_atom_ids.as_deref(),
    ))
}

#[tauri::command]
pub fn doc_measure_3d_geometry(
    doc_id: String,
    selected_atom_ids: Vec<usize>,
    prop_type: String,
) -> Result<Geometry3DMeasurementDto, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document session '{}' not found", doc_id))?;
    measure_3d_geometry_on_xcdx(xdoc, &selected_atom_ids, &prop_type)
}

#[tauri::command]
pub fn doc_search_entities(
    doc_id: String,
    query: String,
    match_case: bool,
    scope_atoms: bool,
    scope_bonds: bool,
) -> Result<EntitySearchResultDto, String> {
    let mol = merged_or_empty(&doc_id)?;
    Ok(search_molecule_entities(
        &mol,
        &query,
        match_case,
        scope_atoms,
        scope_bonds,
    ))
}

pub(crate) fn load_custom_nickname_pairs() -> Vec<(String, String)> {
    match crate::storage::get_db() {
        Ok(db) => db
            .list_nicknames()
            .unwrap_or_default()
            .into_iter()
            .filter_map(|n| n.smiles.map(|s| (n.name, s)))
            .collect(),
        Err(_) => Vec::new(),
    }
}

#[tauri::command]
pub fn doc_analyze_structure_props(
    doc_id: String,
    selected_atom_ids: Option<Vec<usize>>,
) -> Result<ChemicalPropertyReport, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(xdoc) = center.get_xdoc(&doc_id) else {
        return Ok(chemdraw_plugins::analyze_structure(&Molecule::new()));
    };
    Ok(analyze_structure_on_xcdx(
        xdoc,
        selected_atom_ids.as_deref(),
    ))
}

#[tauri::command]
pub fn doc_structure_to_name(
    doc_id: String,
    selected_atom_ids: Option<Vec<usize>>,
) -> Result<StructureToNameDto, String> {
    let custom_pairs = load_custom_nickname_pairs();
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let xdoc = center
        .get_xdoc(&doc_id)
        .ok_or_else(|| format!("Document session '{}' not found", doc_id))?;
    structure_to_iupac_or_common_name(xdoc, selected_atom_ids.as_deref(), &custom_pairs)
}

#[tauri::command]
pub fn doc_get_document_extra(
    doc_id: String,
    key: String,
) -> Result<Option<serde_json::Value>, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    Ok(center
        .get_xdoc(&doc_id)
        .and_then(|xdoc| xdoc.document.extra.get(&key).cloned()))
}

#[tauri::command]
pub fn doc_predict_nmr(
    doc_id: String,
    nucleus: String,
    selected_atom_ids: Option<Vec<usize>>,
    frequency_mhz: Option<f32>,
    solvent: Option<String>,
) -> Result<NmrSpectrumResult, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(xdoc) = center.get_xdoc(&doc_id) else {
        return Ok(chemdraw_plugins::predict_1h_nmr(&Molecule::new()));
    };
    Ok(predict_nmr_on_xcdx_with_options(
        xdoc,
        &nucleus,
        selected_atom_ids.as_deref(),
        frequency_mhz,
        solvent.as_deref(),
    ))
}

#[tauri::command]
pub fn doc_calculate_stoichiometry(
    doc_id: String,
    limiting_scale_mg: Option<f64>,
    isolated_mg: Option<f64>,
) -> Result<StoichiometryReport, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(xdoc) = center.get_xdoc(&doc_id) else {
        return chemdraw_plugins::analyze_stoichiometry(
            &Molecule::new(),
            limiting_scale_mg,
            isolated_mg,
        );
    };
    analyze_stoichiometry_on_xcdx(xdoc, limiting_scale_mg, isolated_mg)
}

#[tauri::command]
pub fn bio_analyze_sequence(sequence: String) -> BioSequenceStatsDto {
    analyze_biopolymer_sequence(&sequence)
}

#[tauri::command]
pub fn doc_stamp_helm_sequence(
    doc_id: String,
    input: String,
    seq_type: Option<String>,
    origin: Option<[f32; 2]>,
) -> Result<ConvergedStampCdxmlResultDto, String> {
    let pos = origin.unwrap_or([260.0, 220.0]);
    let built_mol = build_biopolymer_from_input(&input, seq_type.as_deref(), pos)?;
    doc_merge_molecule_subgraph(doc_id, built_mol, Some(pos), None, None)
}

#[allow(clippy::too_many_arguments)]
#[tauri::command]
pub fn crystal_calculate_cell(
    doc_id: String,
    space_group: String,
    a: f64,
    b: f64,
    c: f64,
    alpha: f64,
    beta: f64,
    gamma: f64,
    z: u32,
    selected_atom_ids: Option<Vec<usize>>,
) -> Result<CrystalCellMetricsDto, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(xdoc) = center.get_xdoc(&doc_id) else {
        return Ok(chemdraw_plugins::calculate_crystal_cell(
            &Molecule::new(),
            &space_group,
            a,
            b,
            c,
            alpha,
            beta,
            gamma,
            z,
        ));
    };
    Ok(calculate_crystal_cell_on_xcdx(
        xdoc,
        selected_atom_ids.as_deref(),
        &space_group,
        a,
        b,
        c,
        alpha,
        beta,
        gamma,
        z,
    ))
}

#[allow(clippy::too_many_arguments)]
#[tauri::command]
pub fn doc_generate_dft_deck(
    doc_id: String,
    engine: String,
    method: String,
    basis_set: String,
    task: String,
    charge: i32,
    multiplicity: u32,
    selected_atom_ids: Option<Vec<usize>>,
) -> Result<String, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(xdoc) = center.get_xdoc(&doc_id) else {
        return chemdraw_plugins::generate_dft_input_deck(
            &Molecule::new(),
            &engine,
            &method,
            &basis_set,
            &task,
            charge,
            multiplicity,
        );
    };
    generate_dft_deck_on_xcdx(
        xdoc,
        selected_atom_ids.as_deref(),
        &engine,
        &method,
        &basis_set,
        &task,
        charge,
        multiplicity,
    )
}

#[tauri::command]
pub fn doc_analyze_retrosynthesis(
    doc_id: String,
    selected_atom_ids: Option<Vec<usize>>,
) -> Result<RetroRouteNodeDto, String> {
    let center = global_command_center().lock().map_err(|e| e.to_string())?;
    let Some(xdoc) = center.get_xdoc(&doc_id) else {
        return Ok(chemdraw_plugins::analyze_retrosynthesis_tree(
            &Molecule::new(),
        ));
    };
    Ok(analyze_retrosynthesis_on_xcdx(
        xdoc,
        selected_atom_ids.as_deref(),
    ))
}

#[tauri::command]
pub fn markush_enumerate_library(
    scaffold_smiles: String,
    r_groups: Vec<RGroupInputDto>,
    doc_id: Option<String>,
    r_logic_rules: Option<Vec<RLogicRuleDto>>,
) -> MarkushLibraryDto {
    let resolved_rules: Vec<RLogicRuleDto> = if let Some(explicit) = r_logic_rules {
        explicit
    } else if let Some(did) = doc_id
        && let Ok(center) = global_command_center().lock()
        && let Some(xdoc) = center.get_xdoc(&did)
        && let Some(raw) = xdoc.document.extra.get("r_logic_rules")
    {
        serde_json::from_value::<Vec<RLogicRuleDto>>(raw.clone()).unwrap_or_default()
    } else {
        Vec::new()
    };
    enumerate_markush_with_r_logic(&scaffold_smiles, &r_groups, &resolved_rules)
}

#[tauri::command]
pub fn resolve_chemical_name(query: String) -> Result<ResolvedChemicalDto, String> {
    let custom_pairs = load_custom_nickname_pairs();
    if let Ok(found) = chemdraw_plugins::resolve_chemical_name_strict(&query, &custom_pairs) {
        return Ok(found);
    }
    if let Some(pubchem_smi) = crate::rdkit_bridge::try_lookup_iupac_smiles(&query)
        && let Ok(mol) = chemdraw_algorithms::smiles_to_molecule(pubchem_smi.trim(), [320.0, 240.0])
    {
        return Ok(ResolvedChemicalDto {
            query: query.trim().to_string(),
            matched_name: query.trim().to_string(),
            smiles: pubchem_smi.trim().to_string(),
            formula: mol.compute_formula(),
            molecular_weight: mol.compute_molecular_weight(),
            molecule: mol,
        });
    }
    resolve_chemical_identifier(&query, &custom_pairs)
}

#[tauri::command]
pub fn preview_clipboard_chemical(text: String) -> ClipboardPreviewDto {
    preview_clipboard_content(&text)
}

#[tauri::command]
pub fn doc_stamp_tlc_plate(
    doc_id: String,
    lane_count: usize,
    spots: Vec<TlcSpotInputDto>,
    solvent_system: String,
    show_rf_table: bool,
    origin: Option<[f32; 2]>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    let temp_mol = build_tlc_plate_subgraph(
        lane_count,
        &spots,
        &solvent_system,
        show_rf_table,
        origin.unwrap_or([220.0, 140.0]),
    );
    let res = doc_merge_molecule_subgraph(doc_id, temp_mol, None, None, None)?;
    Ok(res.document_state)
}

#[tauri::command]
pub fn doc_stamp_orbital(
    doc_id: String,
    orbital_type: String,
    atom_id: Option<usize>,
    pos: Option<[f32; 2]>,
    color: Option<String>,
) -> Result<AuthoritativeDocumentStateDto, String> {
    let (temp_mol, anchor_pos) = {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        let blank = chemdraw_xcdx::XcdxDocument::new_blank();
        let xdoc = center.get_xdoc(&doc_id).unwrap_or(&blank);
        build_orbital_subgraph(xdoc, &orbital_type, atom_id, pos, color)
    };
    let res = doc_merge_molecule_subgraph(doc_id, temp_mol, anchor_pos, None, None)?;
    Ok(res.document_state)
}
