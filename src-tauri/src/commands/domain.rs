//! Thin Tauri IPC Command Handlers for Authoritative Domain & Scientific Calculations
//!
//! All domain operations read from and commit through `chemdraw-command::CommandCenter` (`XcdxDocument`).

use crate::commands::command_center::{
    AuthoritativeDocumentStateDto, build_state_dto_from_session, cmd_dispatch, maybe_persist_draft,
};
use crate::commands::document::ConvergedStampCdxmlResultDto;
use chemdraw_bridge::chemistry::{
    BioSequenceStatsDto, CadGeometryMetrics, ChemStatsDto, ClipboardPreviewDto,
    CrystalCellMetricsDto, EntitySearchResultDto, HitTestDto, MarkushLibraryDto, RGroupInputDto,
    ResolvedChemicalDto, RetroRouteNodeDto, TlcSpotInputDto, ViewportFitResult,
    analyze_biopolymer_sequence, analyze_retrosynthesis_tree, apply_structure_action,
    calculate_crystal_cell, compute_cad_geometry, compute_chem_stats_dto,
    enumerate_markush_library, fit_document_viewport, generate_dft_input_deck, hit_test_molecule,
    preview_chain_points, preview_clipboard_content, resolve_chemical_identifier,
    search_molecule_entities, select_connected_component, snap_bond_endpoint,
    stamp_orbital_into_molecule, stamp_tlc_plate_into_molecule,
};
use chemdraw_bridge::history::TransactionOp;
use chemdraw_bridge::selection::SelectionResult;
use chemdraw_codecs::compile_xcdx_to_cdxml_doc;
use chemdraw_command::{XcdxCommand, global_command_center};
use chemdraw_xcdx::{BondType, Molecule, parse_hex_rgb};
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

#[tauri::command]
pub fn doc_group_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    _bond_ids: Vec<usize>,
    arrow_ids: Vec<usize>,
    bracket_ids: Vec<usize>,
    _text_ids: Vec<usize>,
    shape_ids: Vec<usize>,
) -> Result<Option<(usize, AuthoritativeDocumentStateDto)>, String> {
    let mut graphic_ids = shape_ids;
    graphic_ids.extend(arrow_ids);
    graphic_ids.extend(bracket_ids);
    let state = cmd_dispatch(
        doc_id.clone(),
        XcdxCommand::GroupEntities {
            atom_ids,
            graphic_ids,
            group_type: None,
        },
        None,
    )?;
    let group_id = global_command_center()
        .lock()
        .ok()
        .and_then(|c| c.get_xdoc(&doc_id).and_then(|d| d.graphics.groups.last().map(|g| g.id)))
        .unwrap_or(1);
    Ok(Some((group_id, state)))
}

#[tauri::command]
pub fn doc_ungroup_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    _bond_ids: Vec<usize>,
    _arrow_ids: Vec<usize>,
    _bracket_ids: Vec<usize>,
    _text_ids: Vec<usize>,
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
                        || g.shape_ids.iter().any(|s| shape_ids.contains(s))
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
    if let Some(max_dist) = tolerance {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        if let Some(xdoc) = center.get_xdoc(&doc_id) {
            let find_pos = |id: usize| -> Option<[f32; 2]> {
                xdoc.topology.fragments.iter().find_map(|f| f.molecule.get_atom(id).map(|a| a.pos))
            };
            if let (Some(p1), Some(p2)) = (find_pos(atom_ids[0]), find_pos(atom_ids[1])) {
                let d = (p1[0] - p2[0]).hypot(p1[1] - p2[1]);
                if d > max_dist {
                    return Err(format!("Selected atoms are {:.1} pt apart (tolerance {:.1} pt)", d, max_dist));
                }
            }
        }
    }
    let state = cmd_dispatch(
        doc_id,
        XcdxCommand::JoinAtoms {
            atom_a: atom_ids[0],
            atom_b: atom_ids[1],
        },
        None,
    )?;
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
    _shape_ids: Vec<usize>,
    text_ids: Vec<usize>,
    color: Option<String>,
    _fill_color: Option<String>,
    font_family: Option<String>,
    font_size: Option<f32>,
    bold: Option<bool>,
    italic: Option<bool>,
    alignment: Option<String>,
) -> Result<Option<AuthoritativeDocumentStateDto>, String> {
    let parsed_rgb = color.as_deref().and_then(parse_hex_rgb);
    let mut ops = Vec::new();
    {
        let center = global_command_center().lock().map_err(|e| e.to_string())?;
        if let Some(xdoc) = center.get_xdoc(&doc_id) {
            for frag in &xdoc.topology.fragments {
                for a in &frag.molecule.atoms {
                    if atom_ids.contains(&a.id) {
                        let mut next_a = a.clone();
                        if let Some(rgb) = parsed_rgb {
                            next_a.color = Some(rgb);
                        }
                        if font_family.is_some() {
                            next_a.font_family = font_family.clone();
                        }
                        if font_size.is_some() {
                            next_a.font_size = font_size;
                        }
                        ops.push(TransactionOp::UpdateAtom {
                            prev: a.clone(),
                            next: next_a,
                        });
                    }
                }
                for b in &frag.molecule.bonds {
                    if bond_ids.contains(&b.id) {
                        let mut next_b = b.clone();
                        if let Some(rgb) = parsed_rgb {
                            next_b.color = Some(rgb);
                        }
                        ops.push(TransactionOp::UpdateBond {
                            prev: b.clone(),
                            next: next_b,
                        });
                    }
                }
            }
        }
    }
    let patch_group_id = if !ops.is_empty() && !text_ids.is_empty() {
        let nanos = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or(0);
        Some(format!("batch:style_{}", nanos))
    } else {
        None
    };
    if !ops.is_empty() {
        let state = cmd_dispatch(
            doc_id.clone(),
            XcdxCommand::LegacyTransactionOp {
                op: TransactionOp::Batch(ops),
            },
            patch_group_id.clone(),
        )?;
        if text_ids.is_empty() {
            return Ok(Some(state));
        }
    }
    for tid in text_ids {
        let _ = cmd_dispatch(
            doc_id.clone(),
            XcdxCommand::ApplyChemTool {
                payload: chemdraw_bridge::editor::tools::ChemToolPayload::TextOperation {
                    op: chemdraw_bridge::editor::tools::TextOperationPayload::UpdateText {
                        id: tid,
                        text: None,
                        font_family: font_family.clone(),
                        font_size,
                        color: color.clone(),
                        bold,
                        italic,
                        alignment: alignment.clone(),
                    },
                },
            },
            patch_group_id.clone(),
        )?;
    }
    crate::commands::document::doc_get(doc_id)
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
    let mut next_mol = merged_or_empty(&doc_id)?;
    let prev_mol = next_mol.clone();
    let changed_count = apply_structure_action(
        &mut next_mol,
        &action,
        &selected_atom_ids,
        &selected_bond_ids,
        extra.as_deref(),
    )?;
    let document_state = cmd_dispatch(
        doc_id,
        XcdxCommand::LegacyTransactionOp {
            op: TransactionOp::SetFullMolecule {
                prev: Box::new(prev_mol),
                next: Box::new(next_mol),
            },
        },
        None,
    )?;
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
    let mol = merged_or_empty(&doc_id)?;
    Ok(search_molecule_entities(
        &mol,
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
    let base_mol = merged_or_empty(&doc_id)?;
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
        _ => base_mol,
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
    let mol = merged_or_empty(&doc_id)?;
    chemdraw_plugin_stoichiometry::analyze_stoichiometry(&mol, limiting_scale_mg, isolated_mg)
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
) -> Result<CrystalCellMetricsDto, String> {
    let mol = merged_or_empty(&doc_id)?;
    Ok(calculate_crystal_cell(
        &mol,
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
    let mol = merged_or_empty(&doc_id)?;
    generate_dft_input_deck(
        &mol,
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
    let mol = merged_or_empty(&doc_id)?;
    Ok(analyze_retrosynthesis_tree(&mol))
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
    let custom_pairs: Vec<(String, String)> = match crate::storage::get_db() {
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
) -> Result<AuthoritativeDocumentStateDto, String> {
    let mut temp_mol = Molecule::new();
    stamp_tlc_plate_into_molecule(
        &mut temp_mol,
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
    let anchor_pos = pos.or_else(|| {
        let aid = atom_id?;
        let center = global_command_center().lock().ok()?;
        let xdoc = center.get_xdoc(&doc_id)?;
        let fidx = xdoc.topology.find_atom_fragment_index(aid)?;
        xdoc.topology.fragments[fidx]
            .molecule
            .get_atom(aid)
            .map(|a| a.pos)
    });
    let mut temp_mol = Molecule::new();
    stamp_orbital_into_molecule(&mut temp_mol, &orbital_type, None, anchor_pos, color);
    let res = doc_merge_molecule_subgraph(doc_id, temp_mol, anchor_pos, None, None)?;
    Ok(res.document_state)
}
