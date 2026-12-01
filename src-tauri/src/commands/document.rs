use super::export::CdxmlRenderOutput;

#[derive(serde::Serialize)]
pub struct SelectedFragmentDto {
    pub molecule: chemdraw_bridge::Molecule,
    pub smiles: String,
    pub suggested_attachment_atom_id: Option<usize>,
    pub svg_preview: String,
}

#[derive(serde::Serialize)]
pub struct ClipboardExportPayload {
    pub cdxml: String,
    pub smiles: String,
    pub molfile: String,
    pub png_base64: Option<String>,
}

#[derive(serde::Serialize)]
pub struct PasteResultDto {
    pub document_state: chemdraw_bridge::history::DocumentStateDto,
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
}

#[derive(serde::Serialize)]
pub struct ApplyRingResultDto {
    pub document_state: chemdraw_bridge::history::DocumentStateDto,
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
}

#[derive(serde::Serialize)]
pub struct ApplyChemToolResultDto {
    pub document_state: chemdraw_bridge::history::DocumentStateDto,
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_atom_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
    pub new_text_ids: Vec<usize>,
    pub modified_text_ids: Vec<usize>,
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct ApplyStructureResultDto {
    pub document_state: chemdraw_bridge::history::DocumentStateDto,
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
}

#[tauri::command]
pub fn doc_open(
    doc_id: String,
    initial_mol: Option<chemdraw_bridge::Molecule>,
    cdxml_content: Option<String>,
    format: Option<String>,
    capability: Option<String>,
) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;

    if let Some(ref raw) = cdxml_content {
        if !raw.trim().is_empty() {
            let fmt_hint = format
                .as_deref()
                .and_then(chemdraw_bridge::codec::detect_format_from_extension);

            if let Ok((cdxml_doc, resolved_fmt, default_cap)) =
                chemdraw_bridge::codec::decode_document(raw.as_bytes(), fmt_hint)
            {
                let cap = capability
                    .as_deref()
                    .and_then(|c| match c {
                        "CadFull" => Some(chemdraw_bridge::codec::DocumentCapability::CadFull),
                        "MoleculeOnly" => {
                            Some(chemdraw_bridge::codec::DocumentCapability::MoleculeOnly)
                        }
                        "ReactionOnly" => {
                            Some(chemdraw_bridge::codec::DocumentCapability::ReactionOnly)
                        }
                        _ => None,
                    })
                    .unwrap_or(default_cap);

                return Ok(history.open_encoded_document(&doc_id, cdxml_doc, resolved_fmt, cap));
            }
        }
    }

    Ok(history.open_document(&doc_id, initial_mol))
}

#[tauri::command]
pub fn doc_set_page_setup(
    doc_id: String,
    page_setup: chemdraw_bridge::PageSetup,
) -> Result<(), String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history.set_page_setup(&doc_id, &page_setup);
    Ok(())
}

#[tauri::command]
pub fn doc_promote_to_cad(doc_id: String) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history
        .promote_to_cad(&doc_id)
        .ok_or_else(|| format!("Document session not found: {}", doc_id))
}

#[tauri::command]
pub fn doc_render_raster(doc_id: String, dpi: Option<u32>) -> Result<CdxmlRenderOutput, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history
        .render_raster(&doc_id, dpi.unwrap_or(144))
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn doc_close(doc_id: String) -> Result<(), String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history.close_document(&doc_id);
    Ok(())
}

#[tauri::command]
pub fn doc_get(doc_id: String) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.get_document_state(&doc_id))
}

#[tauri::command]
pub fn doc_apply_op(doc_id: String, op: chemdraw_bridge::history::TransactionOp) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history
        .apply_op(&doc_id, op)
        .ok_or_else(|| format!("Document session not found: {}", doc_id))
}

#[tauri::command]
pub fn doc_set_molecule(doc_id: String, next: chemdraw_bridge::Molecule, commit_history: bool) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.set_molecule(&doc_id, next, commit_history))
}

#[tauri::command]
pub fn doc_undo_session(doc_id: String) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.undo_session(&doc_id))
}

#[tauri::command]
pub fn doc_redo_session(doc_id: String) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.redo_session(&doc_id))
}

#[tauri::command]
pub fn doc_select_at_point(
    doc_id: String,
    x: f32,
    y: f32,
    tolerance: Option<f32>,
) -> Result<chemdraw_bridge::cdxml::SelectionResult, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.select_at_point(&doc_id, x, y, tolerance.unwrap_or(8.0)))
}

#[tauri::command]
pub fn doc_select_in_rect(
    doc_id: String,
    rect: [f32; 4],
) -> Result<chemdraw_bridge::cdxml::SelectionResult, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.select_in_rect(&doc_id, rect))
}

#[tauri::command]
pub fn doc_select_in_polygon(
    doc_id: String,
    polygon: Vec<[f32; 2]>,
) -> Result<chemdraw_bridge::cdxml::SelectionResult, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.select_in_polygon(&doc_id, &polygon))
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
) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history
        .translate_selection(&doc_id, &atom_ids, &bond_ids, &graphic_ids, &text_ids, dx, dy)
        .map_err(|e| e.to_string())
}

#[tauri::command]
pub fn doc_transform_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    graphic_ids: Vec<usize>,
    text_ids: Vec<usize>,
    angle_rad: f32,
    scale: f32,
) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history.transform_selection(
        &doc_id,
        &atom_ids,
        &bond_ids,
        &graphic_ids,
        &text_ids,
        angle_rad,
        scale,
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
) -> Result<chemdraw_bridge::history::StampCdxmlResultDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let target_bl = if normalize_bond_length.unwrap_or(false) {
        Some(42.0f32)
    } else {
        None
    };
    history.stamp_cdxml_template(
        &doc_id,
        &cdxml,
        center,
        angle_rad.unwrap_or(0.0),
        scale.unwrap_or(1.0),
        target_bl,
        create_group.unwrap_or(true),
    )
}

#[tauri::command]
pub fn doc_clean_up(doc_id: String, target_bond_len: Option<f32>, _iterations: Option<usize>) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule_mut(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    let prev = mol.clone();
    let bond_len = target_bond_len.unwrap_or(40.0);
    let options = chemdraw_bridge::CleanUpOptions {
        target_bond_length: bond_len as f64,
        ..Default::default()
    };
    let _ = chemdraw_bridge::cleanup_2d_core(mol, &options);
    let next = mol.clone();
    history.push_op(&doc_id, chemdraw_bridge::history::TransactionOp::SetFullMolecule {
        prev: Box::new(prev),
        next: Box::new(next),
    });
    history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to retrieve document state".to_string())
}

#[tauri::command]
pub fn doc_align_selected(doc_id: String, mode: String, atom_ids: Vec<usize>) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let align_mode = match mode.to_lowercase().as_str() {
        "left" => chemdraw_bridge::selection::AlignmentMode::Left,
        "right" => chemdraw_bridge::selection::AlignmentMode::Right,
        "top" => chemdraw_bridge::selection::AlignmentMode::Top,
        "bottom" => chemdraw_bridge::selection::AlignmentMode::Bottom,
        "center_x" => chemdraw_bridge::selection::AlignmentMode::CenterX,
        "center_y" => chemdraw_bridge::selection::AlignmentMode::CenterY,
        _ => return Err(format!("Unknown alignment mode: {}", mode)),
    };
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = match history.get_molecule_mut(&doc_id) {
        Some(m) => m,
        None => return Ok(None),
    };
    let prev = mol.clone();
    chemdraw_bridge::selection::align_atoms(&mut mol.atoms, &atom_ids, align_mode);
    let next = mol.clone();
    history.push_op(&doc_id, chemdraw_bridge::history::TransactionOp::SetFullMolecule {
        prev: Box::new(prev),
        next: Box::new(next),
    });
    Ok(history.get_document_state(&doc_id))
}

#[tauri::command]
pub fn doc_distribute_selected(doc_id: String, mode: String, atom_ids: Vec<usize>) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let dist_mode = match mode.to_lowercase().as_str() {
        "horizontal" | "h" => chemdraw_bridge::selection::DistributionMode::Horizontal,
        "vertical" | "v" => chemdraw_bridge::selection::DistributionMode::Vertical,
        _ => return Err(format!("Unknown distribution mode: {}", mode)),
    };
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = match history.get_molecule_mut(&doc_id) {
        Some(m) => m,
        None => return Ok(None),
    };
    let prev = mol.clone();
    chemdraw_bridge::selection::distribute_atoms(&mut mol.atoms, &atom_ids, dist_mode);
    let next = mol.clone();
    history.push_op(&doc_id, chemdraw_bridge::history::TransactionOp::SetFullMolecule {
        prev: Box::new(prev),
        next: Box::new(next),
    });
    Ok(history.get_document_state(&doc_id))
}

#[tauri::command]
pub fn doc_calculate_properties(doc_id: String) -> Result<chemdraw_bridge::chemistry::ChemicalAnalysisData, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    Ok(chemdraw_bridge::chemistry::compute_chemical_analysis(mol))
}

#[tauri::command]
pub fn doc_calculate_physical_props(doc_id: String) -> Result<chemdraw_bridge::chemistry::PhysicalPropertiesData, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    Ok(chemdraw_bridge::chemistry::compute_physical_properties(mol))
}

#[tauri::command]
pub fn doc_validate_structure(doc_id: String) -> Result<Vec<chemdraw_bridge::chemistry::ChemicalWarningDetail>, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    Ok(chemdraw_bridge::chemistry::validate_structure_detailed(mol))
}

#[tauri::command]
pub fn doc_extract_selected_fragment(
    doc_id: String,
    atom_ids: Vec<usize>,
) -> Result<SelectedFragmentDto, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;

    if atom_ids.is_empty() {
        return Err("No atoms selected".to_string());
    }

    let (sub_mol, suggested_attach) = mol.extract_fragment_with_attachment(&atom_ids);
    let smiles = chemdraw_bridge::molecule_to_smiles(&sub_mol);
    let style = chemdraw_bridge::ChemicalStyle::default();
    let svg_preview = chemdraw_bridge::export_to_svg(&sub_mol, &style);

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
) -> Result<ClipboardExportPayload, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;

    if atom_ids.is_empty() && bond_ids.is_empty() {
        return Err("No selection to copy".to_string());
    }

    let sub_mol = mol.extract_subgraph(&atom_ids, &bond_ids);
    let cdxml = chemdraw_bridge::molecule_to_cdxml(&sub_mol);
    let smiles = chemdraw_bridge::molecule_to_smiles(&sub_mol);
    let molfile = chemdraw_bridge::export_molfile_v2000(&sub_mol, "ChemDrawSelection");

    let style = chemdraw_bridge::ChemicalStyle::default();
    let png_base64 = chemdraw_bridge::export_to_png(&sub_mol, &style, 300, true)
        .ok()
        .map(|bytes| {
            const BASE64_ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            let mut result = String::with_capacity((bytes.len() + 2) / 3 * 4);
            for chunk in bytes.chunks(3) {
                let b0 = chunk[0] as usize;
                let b1 = if chunk.len() > 1 { chunk[1] as usize } else { 0 };
                let b2 = if chunk.len() > 2 { chunk[2] as usize } else { 0 };

                let triple = (b0 << 16) | (b1 << 8) | b2;

                result.push(BASE64_ALPHABET[(triple >> 18) & 0x3F] as char);
                result.push(BASE64_ALPHABET[(triple >> 12) & 0x3F] as char);

                if chunk.len() > 1 {
                    result.push(BASE64_ALPHABET[(triple >> 6) & 0x3F] as char);
                } else {
                    result.push('=');
                }

                if chunk.len() > 2 {
                    result.push(BASE64_ALPHABET[triple & 0x3F] as char);
                } else {
                    result.push('=');
                }
            }
            result
        });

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
) -> Result<ClipboardExportPayload, String> {
    if atom_ids.is_empty() && bond_ids.is_empty() {
        return Err("No selection to cut".to_string());
    }

    let export_payload = doc_export_selection_clipboard(doc_id.clone(), atom_ids.clone(), bond_ids.clone())?;

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule_mut(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;

    let mut ops = Vec::new();
    for &aid in &atom_ids {
        if let Some(op) = chemdraw_bridge::history::TransactionOp::remove_atom_with_bonds(aid, mol) {
            ops.push(op);
        }
    }
    for &bid in &bond_ids {
        if let Some(b) = mol.get_bond(bid) {
            ops.push(chemdraw_bridge::history::TransactionOp::RemoveBond(b.clone()));
        }
    }

    let batch_op = chemdraw_bridge::history::TransactionOp::Batch(ops);
    batch_op.apply(mol);
    history.push_op(&doc_id, batch_op);

    Ok(export_payload)
}

#[tauri::command]
pub fn doc_paste_text(
    doc_id: String,
    text: String,
    target_pos: Option<[f32; 2]>,
) -> Result<PasteResultDto, String> {
    let trimmed = text.trim();
    if trimmed.is_empty() {
        return Err("Clipboard text is empty".to_string());
    }

    // 1. Sniff format priority: CDXML -> Molfile -> SMILES
    let imported_mol = if trimmed.starts_with("<?xml") || trimmed.contains("<CDXML") {
        chemdraw_bridge::cdxml_to_molecule(trimmed).map_err(|e| format!("Failed to parse CDXML: {}", e))?
    } else if trimmed.contains("M  END") || trimmed.starts_with("$$$$") {
        chemdraw_bridge::import_molfile_auto(trimmed).map_err(|e| format!("Failed to parse Molfile: {}", e))?
    } else {
        // Fallback to SMILES
        chemdraw_bridge::smiles_to_molecule(trimmed, [0.0, 0.0])
            .map_err(|e| format!("Unable to parse clipboard as SMILES or chemical format: {}", e))?
    };

    if imported_mol.atoms.is_empty() && imported_mol.bonds.is_empty() && imported_mol.texts.is_empty() {
        return Err("Parsed structure contains no atoms or elements".to_string());
    }

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule_mut(&doc_id)
        .ok_or_else(|| format!("Document session '{}' not found in history registry", doc_id))?;

    // Calculate source bounding box center
    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    for a in &imported_mol.atoms {
        min_x = min_x.min(a.pos[0]);
        max_x = max_x.max(a.pos[0]);
        min_y = min_y.min(a.pos[1]);
        max_y = max_y.max(a.pos[1]);
    }

    let (src_cx, src_cy) = if min_x.is_finite() && max_x.is_finite() {
        ((min_x + max_x) * 0.5, (min_y + max_y) * 0.5)
    } else {
        (0.0, 0.0)
    };

    let offset = match target_pos {
        Some(t) => [t[0] - src_cx, t[1] - src_cy],
        None => [400.0 - src_cx, 300.0 - src_cy], // Default to center of canvas
    };

    let (new_atom_ids, new_bond_ids) = mol.merge_subgraph(&imported_mol, offset);

    // Build atomic transaction batch for undo/redo
    let mut ops = Vec::new();
    for &aid in &new_atom_ids {
        if let Some(atom) = mol.get_atom(aid) {
            ops.push(chemdraw_bridge::history::TransactionOp::AddAtom(atom.clone()));
        }
    }
    for &bid in &new_bond_ids {
        if let Some(bond) = mol.get_bond(bid) {
            ops.push(chemdraw_bridge::history::TransactionOp::AddBond(bond.clone()));
        }
    }

    let batch_op = chemdraw_bridge::history::TransactionOp::Batch(ops);
    history.push_op(&doc_id, batch_op);

    let state = history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to get document state after paste".to_string())?;

    Ok(PasteResultDto {
        document_state: state,
        added_atom_ids: new_atom_ids,
        added_bond_ids: new_bond_ids,
    })
}

#[tauri::command]
pub fn smiles_to_molecule(smiles: String, start_pos: Option<[f32; 2]>) -> Result<chemdraw_bridge::Molecule, String> {
    let trimmed = smiles.trim();
    if trimmed.is_empty() {
        return Ok(chemdraw_bridge::Molecule::default());
    }
    let pos = start_pos.unwrap_or([0.0, 0.0]);
    chemdraw_bridge::smiles_to_molecule(trimmed, pos)
        .map_err(|e| format!("Failed to parse SMILES: {}", e))
}

#[tauri::command]
pub fn molecule_to_smiles(mol: chemdraw_bridge::Molecule) -> Result<String, String> {
    Ok(chemdraw_bridge::molecule_to_smiles(&mol))
}

#[tauri::command]
pub fn doc_generate_3d(doc_id: String) -> Result<chemdraw_bridge::chemistry::Molecule3D, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    chemdraw_bridge::chemistry::generate_3d_coordinates(mol)
}

#[tauri::command]
pub fn doc_apply_chem_tool(
    doc_id: String,
    payload: chemdraw_bridge::editor::tools::ChemToolPayload,
) -> Result<ApplyChemToolResultDto, String> {
    let prev_mol;
    let next_mol;
    let tool_res;
    {
        let mut history = chemdraw_bridge::history::global_history()
            .lock()
            .map_err(|e| e.to_string())?;
        let mol = history
            .get_molecule_mut(&doc_id)
            .ok_or_else(|| {
                format!(
                    "Document session '{}' not found in history registry. Document must be opened before applying chem tools.",
                    doc_id
                )
            })?;

        prev_mol = mol.clone();
        let bond_length = 42.0f32; // ChemDraw canonical bond length (14.4 pt)
        tool_res = chemdraw_bridge::editor::tools::apply_chem_tool(mol, payload, bond_length)?;
        next_mol = mol.clone();
    }

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history.push_op(
        &doc_id,
        chemdraw_bridge::history::TransactionOp::SetFullMolecule {
            prev: Box::new(prev_mol),
            next: Box::new(next_mol),
        },
    );

    let doc_state = history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to get document state".to_string())?;

    Ok(ApplyChemToolResultDto {
        document_state: doc_state,
        new_atom_ids: tool_res.new_atom_ids,
        new_bond_ids: tool_res.new_bond_ids,
        modified_atom_ids: tool_res.modified_atom_ids,
        modified_bond_ids: tool_res.modified_bond_ids,
        new_text_ids: tool_res.new_text_ids,
        modified_text_ids: tool_res.modified_text_ids,
    })
}

#[tauri::command]
pub fn doc_get_structure_preview(
    doc_id: String,
    tool_id: String,
    target: chemdraw_bridge::structures::StructureTarget,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<chemdraw_bridge::structures::StructurePreviewDto, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document session '{}' not found", doc_id))?;
    let bond_length = 42.0f32;
    chemdraw_bridge::structures::compute_structure_preview(
        mol,
        &tool_id,
        target,
        bond_length,
        custom_rotation,
        custom_scale,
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
    let prev_mol;
    let next_mol;
    let placed_res;
    {
        let mut history = chemdraw_bridge::history::global_history()
            .lock()
            .map_err(|e| e.to_string())?;
        let mol = history
            .get_molecule_mut(&doc_id)
            .ok_or_else(|| {
                format!(
                    "Document session '{}' not found in history registry.",
                    doc_id
                )
            })?;

        prev_mol = mol.clone();
        let bond_length = 42.0f32;
        placed_res = chemdraw_bridge::structures::apply_structure_to_molecule(
            mol,
            &tool_id,
            target,
            bond_length,
            custom_rotation,
            custom_scale,
        )?;
        next_mol = mol.clone();
    }

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history.push_op(
        &doc_id,
        chemdraw_bridge::history::TransactionOp::SetFullMolecule {
            prev: Box::new(prev_mol),
            next: Box::new(next_mol),
        },
    );

    let doc_state = history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to get document state".to_string())?;

    Ok(ApplyStructureResultDto {
        document_state: doc_state,
        new_atom_ids: placed_res.new_atom_ids,
        new_bond_ids: placed_res.new_bond_ids,
        modified_bond_ids: placed_res.modified_bond_ids,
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
    let kind = chemdraw_bridge::rings::RingToolKind::from_str_id(&ring_type)
        .ok_or_else(|| format!("Unsupported ring type: {}", ring_type))?;

    let prev_mol;
    let next_mol;
    let ring_res;
    {
        let mut history = chemdraw_bridge::history::global_history()
            .lock()
            .map_err(|e| e.to_string())?;
        let mol = history
            .get_molecule_mut(&doc_id)
            .ok_or_else(|| {
                format!(
                    "Document session '{}' not found in history registry. Document must be opened before applying ring tools.",
                    doc_id
                )
            })?;

        prev_mol = mol.clone();
        let bond_length = 42.0f32; // ChemDraw canonical bond length (14.4 pt)
        ring_res = chemdraw_bridge::rings::apply_ring_tool(
            mol,
            kind,
            target,
            bond_length,
            custom_rotation,
            custom_scale,
        )?;
        next_mol = mol.clone();
    }

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    // Commit snapshot to history registry for undo/redo
    history.push_op(
        &doc_id,
        chemdraw_bridge::history::TransactionOp::SetFullMolecule {
            prev: Box::new(prev_mol),
            next: Box::new(next_mol),
        },
    );

    let doc_state = history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to get document state".to_string())?;

    Ok(ApplyRingResultDto {
        document_state: doc_state,
        new_atom_ids: ring_res.new_atom_ids,
        new_bond_ids: ring_res.new_bond_ids,
        modified_bond_ids: ring_res.modified_bond_ids,
    })
}

#[tauri::command]
pub fn doc_commit_snapshot(doc_id: String, prev_json: String, next_json: String) -> Result<bool, String> {
    let prev: chemdraw_bridge::Molecule = serde_json::from_str(&prev_json).map_err(|e| e.to_string())?;
    let next: chemdraw_bridge::Molecule = serde_json::from_str(&next_json).map_err(|e| e.to_string())?;
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.commit_snapshot(&doc_id, &prev, &next))
}

#[tauri::command]
pub fn doc_undo(doc_id: String, current_json: String) -> Result<Option<String>, String> {
    let mut mol: chemdraw_bridge::Molecule = serde_json::from_str(&current_json).map_err(|e| e.to_string())?;
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    if history.undo(&doc_id, &mut mol) {
        let json = serde_json::to_string(&mol).map_err(|e| e.to_string())?;
        Ok(Some(json))
    } else {
        Ok(None)
    }
}

#[tauri::command]
pub fn doc_redo(doc_id: String, current_json: String) -> Result<Option<String>, String> {
    let mut mol: chemdraw_bridge::Molecule = serde_json::from_str(&current_json).map_err(|e| e.to_string())?;
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    if history.redo(&doc_id, &mut mol) {
        let json = serde_json::to_string(&mol).map_err(|e| e.to_string())?;
        Ok(Some(json))
    } else {
        Ok(None)
    }
}

#[tauri::command]
pub fn doc_can_undo_redo(doc_id: String) -> Result<(bool, bool), String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok((history.can_undo(&doc_id), history.can_redo(&doc_id)))
}
