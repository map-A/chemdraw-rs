//! Thin Tauri IPC Command Handlers for Authoritative Domain & Scientific Calculations
//!
//! All domain mathematics live in `chemdraw-bridge` and workspace plugin crates;
//! this module performs lightweight session lookup and IPC serialization only.

use chemdraw_bridge::Molecule;
use chemdraw_bridge::chemistry::{
    BioSequenceStatsDto, CadGeometryMetrics, ChemStatsDto, ClipboardPreviewDto,
    CrystalCellMetricsDto, EntitySearchResultDto, HitTestDto, MarkushLibraryDto, RGroupInputDto,
    ResolvedChemicalDto, RetroRouteNodeDto, TlcSpotInputDto, ViewportFitResult,
    analyze_biopolymer_sequence, analyze_retrosynthesis_tree, apply_structure_action,
    calculate_crystal_cell, compute_cad_geometry, compute_chem_stats_dto,
    enumerate_markush_library, fit_document_viewport, generate_dft_input_deck, hit_test_molecule,
    preview_chain_points, preview_clipboard_content, resolve_chemical_identifier,
    rotate_atoms_3d_deltas, search_molecule_entities, select_connected_component,
    snap_bond_endpoint, stamp_orbital_into_molecule, stamp_tlc_plate_into_molecule,
};
use chemdraw_bridge::history::{
    DocumentStateDto, StampCdxmlResultDto, TransactionOp, global_history,
};
use chemdraw_bridge::selection::SelectionResult;
use serde::Serialize;

#[derive(Debug, Clone, Serialize)]
pub struct JoinAtomsResultDto {
    pub merged_count: usize,
    pub document_state: DocumentStateDto,
}

#[derive(Debug, Clone, Serialize)]
pub struct SproutBondResultDto {
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
    pub document_state: DocumentStateDto,
}

#[derive(Debug, Clone, Serialize)]
pub struct StructureActionResultDto {
    pub changed_count: usize,
    pub document_state: DocumentStateDto,
}

#[tauri::command]
pub fn doc_calculate_chem_stats(
    doc_id: String,
    selected_atom_ids: Option<Vec<usize>>,
    selected_bond_ids: Option<Vec<usize>>,
) -> Result<ChemStatsDto, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    Ok(compute_chem_stats_dto(
        mol,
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
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    let metrics = compute_cad_geometry(mol, selected_atom_ids.as_deref())?;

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
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    let cdxml_doc = history.get_cdxml_document(&doc_id);
    Ok(fit_document_viewport(
        cdxml_doc,
        mol,
        viewport_width,
        viewport_height,
        padding.unwrap_or(56.0),
    ))
}

#[tauri::command]
pub fn doc_hit_test(doc_id: String, x: f32, y: f32, zoom: f32) -> Result<HitTestDto, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    Ok(hit_test_molecule(mol, x, y, zoom))
}

#[tauri::command]
pub fn doc_select_connected_component(
    doc_id: String,
    atom_id: Option<usize>,
    bond_id: Option<usize>,
) -> Result<SelectionResult, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    Ok(select_connected_component(mol, atom_id, bond_id))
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
) -> Result<Option<DocumentStateDto>, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    let deltas = {
        let mol = history
            .get_molecule(&doc_id)
            .ok_or_else(|| format!("Document '{}' not found", doc_id))?;
        rotate_atoms_3d_deltas(mol, &selected_atom_ids, yaw_rad, pitch_rad)
    };
    if deltas.is_empty() {
        return Ok(history.get_document_state(&doc_id));
    }
    let op = TransactionOp::RotateAtoms3D { deltas };
    if commit {
        Ok(history.apply_op(&doc_id, op))
    } else {
        if let Some(mol) = history.get_molecule_mut(&doc_id) {
            op.apply(mol);
        }
        history.sync_molecule_to_cdxml(&doc_id);
        Ok(history.get_document_state(&doc_id))
    }
}

#[tauri::command]
pub fn doc_batch_ops(
    doc_id: String,
    ops: Vec<TransactionOp>,
) -> Result<Option<DocumentStateDto>, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    Ok(history.apply_batch_ops(&doc_id, ops))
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
) -> Result<Option<DocumentStateDto>, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    Ok(history.delete_selection(
        &doc_id,
        &atom_ids,
        &bond_ids,
        &arrow_ids,
        &bracket_ids,
        &text_ids,
        &shape_ids,
    ))
}

#[tauri::command]
pub fn doc_group_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    arrow_ids: Vec<usize>,
    bracket_ids: Vec<usize>,
    text_ids: Vec<usize>,
    shape_ids: Vec<usize>,
) -> Result<Option<(usize, DocumentStateDto)>, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    Ok(history.group_selection(
        &doc_id,
        atom_ids,
        bond_ids,
        arrow_ids,
        bracket_ids,
        text_ids,
        shape_ids,
    ))
}

#[tauri::command]
pub fn doc_ungroup_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    arrow_ids: Vec<usize>,
    bracket_ids: Vec<usize>,
    text_ids: Vec<usize>,
    shape_ids: Vec<usize>,
) -> Result<Option<DocumentStateDto>, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    Ok(history.ungroup_selection(
        &doc_id,
        &atom_ids,
        &bond_ids,
        &arrow_ids,
        &bracket_ids,
        &text_ids,
        &shape_ids,
    ))
}

#[tauri::command]
pub fn doc_reorder_shapes(
    doc_id: String,
    shape_ids: Vec<usize>,
    to_front: bool,
) -> Result<Option<DocumentStateDto>, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    Ok(history.reorder_shapes(&doc_id, &shape_ids, to_front))
}

#[tauri::command]
pub fn doc_join_selected_atoms(
    doc_id: String,
    atom_ids: Vec<usize>,
    tolerance: Option<f32>,
) -> Result<JoinAtomsResultDto, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    let (merged_count, document_state) =
        history.join_selected_atoms(&doc_id, &atom_ids, tolerance.unwrap_or(25.0))?;
    Ok(JoinAtomsResultDto {
        merged_count,
        document_state,
    })
}

#[tauri::command]
pub fn doc_sprout_or_connect_bond(
    doc_id: String,
    source_atom_id: Option<usize>,
    start_pos: [f32; 2],
    end_pos: [f32; 2],
    target_atom_id: Option<usize>,
    bond_type: chemdraw_bridge::BondType,
    element: Option<String>,
) -> Result<SproutBondResultDto, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    let (added_atom_ids, added_bond_ids, document_state) = history.sprout_or_connect_bond(
        &doc_id,
        source_atom_id,
        start_pos,
        end_pos,
        target_atom_id,
        bond_type,
        element.as_deref().unwrap_or("C"),
    )?;
    Ok(SproutBondResultDto {
        added_atom_ids,
        added_bond_ids,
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
) -> Result<StampCdxmlResultDto, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    history.merge_molecule_subgraph(&doc_id, incoming, center, angle_rad, scale)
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
    alignment: Option<String>,
) -> Result<Option<DocumentStateDto>, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    Ok(history.apply_style_patch(
        &doc_id,
        &atom_ids,
        &bond_ids,
        &shape_ids,
        &text_ids,
        color,
        fill_color,
        font_family,
        font_size,
        bold,
        italic,
        alignment,
    ))
}

#[tauri::command]
pub fn doc_scale_coordinates(
    doc_id: String,
    ratio: f32,
) -> Result<Option<DocumentStateDto>, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    Ok(history.scale_document_coordinates(&doc_id, ratio))
}

#[tauri::command]
pub fn doc_apply_structure_action(
    doc_id: String,
    action: String,
    selected_atom_ids: Vec<usize>,
    selected_bond_ids: Vec<usize>,
    extra: Option<String>,
) -> Result<StructureActionResultDto, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    let mut next_mol = history.get_molecule(&doc_id).cloned().unwrap_or_default();
    let prev_mol = next_mol.clone();
    let changed_count = apply_structure_action(
        &mut next_mol,
        &action,
        &selected_atom_ids,
        &selected_bond_ids,
        extra.as_deref(),
    )?;
    let document_state = history
        .apply_op(
            &doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev_mol),
                next: Box::new(next_mol),
            },
        )
        .ok_or_else(|| "Structure action failed".to_string())?;
    Ok(StructureActionResultDto {
        changed_count,
        document_state,
    })
}

#[tauri::command]
pub fn doc_search_entities(
    doc_id: String,
    query: String,
    match_case: bool,
    scope_atoms: bool,
    scope_bonds: bool,
) -> Result<EntitySearchResultDto, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    Ok(search_molecule_entities(
        mol,
        &query,
        match_case,
        scope_atoms,
        scope_bonds,
    ))
}

#[tauri::command]
pub fn doc_predict_nmr(
    doc_id: String,
    nucleus: String,
    selected_atom_ids: Option<Vec<usize>>,
) -> Result<chemdraw_plugin_spectroscopy::NmrSpectrumResult, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let base_mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);

    let target_mol = match selected_atom_ids.as_ref() {
        Some(sel) if !sel.is_empty() => {
            let bond_ids: Vec<usize> = base_mol
                .bonds
                .iter()
                .filter(|b| sel.contains(&b.source) && sel.contains(&b.target))
                .map(|b| b.id)
                .collect();
            base_mol.extract_subgraph(sel, &bond_ids)
        }
        _ => base_mol.clone(),
    };

    if nucleus.to_uppercase().contains("13C") {
        Ok(chemdraw_plugin_spectroscopy::predict_13c_nmr(&target_mol))
    } else {
        Ok(chemdraw_plugin_spectroscopy::predict_1h_nmr(&target_mol))
    }
}

#[tauri::command]
pub fn doc_calculate_stoichiometry(
    doc_id: String,
    limiting_scale_mg: Option<f64>,
    isolated_mg: Option<f64>,
) -> Result<chemdraw_plugin_stoichiometry::StoichiometryReport, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    chemdraw_plugin_stoichiometry::analyze_stoichiometry(mol, limiting_scale_mg, isolated_mg)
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
) -> Result<StampCdxmlResultDto, String> {
    let trimmed = input.trim();
    if trimmed.is_empty() {
        return Err("Empty biopolymer sequence".to_string());
    }
    let pos = origin.unwrap_or([260.0, 220.0]);
    let built_mol = if trimmed.contains('{') && trimmed.contains('}') {
        chemdraw_plugin_helm_monomer::parse_helm_notation(trimmed, pos)?
    } else {
        let mode = seq_type.as_deref().unwrap_or("peptide").to_lowercase();
        let tokens: Vec<String> = if trimmed.contains('-') || trimmed.contains('.') {
            trimmed
                .split(['-', '.', ' '])
                .filter(|s| !s.is_empty())
                .map(|s| s.to_string())
                .collect()
        } else {
            trimmed
                .chars()
                .filter(|c| c.is_ascii_alphabetic())
                .map(|c| c.to_string())
                .collect()
        };
        if mode == "dna" {
            chemdraw_plugin_helm_monomer::build_nucleic_molecule(&tokens, true, pos)?
        } else if mode == "rna" {
            chemdraw_plugin_helm_monomer::build_nucleic_molecule(&tokens, false, pos)?
        } else {
            chemdraw_plugin_helm_monomer::build_peptide_molecule(&tokens, pos)?
        }
    };

    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    history.merge_molecule_subgraph(&doc_id, built_mol, Some(pos), None, None)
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
) -> Result<CrystalCellMetricsDto, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    Ok(calculate_crystal_cell(
        mol,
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

#[tauri::command]
pub fn doc_generate_dft_deck(
    doc_id: String,
    engine: String,
    method: String,
    basis_set: String,
    task: String,
    charge: i32,
    multiplicity: u32,
) -> Result<String, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    generate_dft_input_deck(
        mol,
        &engine,
        &method,
        &basis_set,
        &task,
        charge,
        multiplicity,
    )
}

#[tauri::command]
pub fn doc_analyze_retrosynthesis(doc_id: String) -> Result<RetroRouteNodeDto, String> {
    let history = global_history().lock().map_err(|e| e.to_string())?;
    let empty_mol = Molecule::new();
    let mol = history.get_molecule(&doc_id).unwrap_or(&empty_mol);
    Ok(analyze_retrosynthesis_tree(mol))
}

#[tauri::command]
pub fn markush_enumerate_library(
    scaffold_smiles: String,
    r_groups: Vec<RGroupInputDto>,
) -> MarkushLibraryDto {
    enumerate_markush_library(&scaffold_smiles, &r_groups)
}

#[tauri::command]
pub fn resolve_chemical_name(query: String) -> Result<ResolvedChemicalDto, String> {
    let custom_pairs: Vec<(String, String)> = match chemdraw_storage::db::Database::open_default() {
        Ok(db) => db
            .list_nicknames()
            .unwrap_or_default()
            .into_iter()
            .filter_map(|n| n.smiles.map(|s| (n.name, s)))
            .collect(),
        Err(_) => Vec::new(),
    };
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
) -> Result<DocumentStateDto, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    let mut next_mol = history.get_molecule(&doc_id).cloned().unwrap_or_default();
    let prev_mol = next_mol.clone();
    stamp_tlc_plate_into_molecule(
        &mut next_mol,
        lane_count,
        &spots,
        &solvent_system,
        show_rf_table,
        origin.unwrap_or([220.0, 140.0]),
    );
    history
        .apply_op(
            &doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev_mol),
                next: Box::new(next_mol),
            },
        )
        .ok_or_else(|| "Failed to stamp TLC plate".to_string())
}

#[tauri::command]
pub fn doc_stamp_orbital(
    doc_id: String,
    orbital_type: String,
    atom_id: Option<usize>,
    pos: Option<[f32; 2]>,
    color: Option<String>,
) -> Result<DocumentStateDto, String> {
    let mut history = global_history().lock().map_err(|e| e.to_string())?;
    let mut next_mol = history.get_molecule(&doc_id).cloned().unwrap_or_default();
    let prev_mol = next_mol.clone();
    stamp_orbital_into_molecule(&mut next_mol, &orbital_type, atom_id, pos, color);
    history
        .apply_op(
            &doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev_mol),
                next: Box::new(next_mol),
            },
        )
        .ok_or_else(|| "Failed to stamp orbital".to_string())
}
