//! Alignment, Distribution, Substructure Extraction & Clipboard Operations

use crate::cdxml::{parse_cdxml_document, to_cdxml, to_molfile};
use crate::chemistry::molecule_to_smiles;
use crate::history::DocumentStateDto;
use crate::model::{Atom, Molecule};
use crate::render::export_cdxml_to_svg;
use serde::{Deserialize, Serialize};

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum AlignmentMode {
    Left,
    Right,
    Top,
    Bottom,
    CenterX,
    CenterY,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq, Serialize, Deserialize)]
pub enum DistributionMode {
    Horizontal,
    Vertical,
}

/// Align selected atoms geometrically along an axis.
pub fn align_atoms(atoms: &mut [Atom], selected_ids: &[usize], mode: AlignmentMode) -> bool {
    if selected_ids.len() < 2 {
        return false;
    }

    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    for &id in selected_ids {
        if let Some(atom) = atoms.iter().find(|a| a.id == id) {
            min_x = min_x.min(atom.pos[0]);
            max_x = max_x.max(atom.pos[0]);
            min_y = min_y.min(atom.pos[1]);
            max_y = max_y.max(atom.pos[1]);
        }
    }

    let target_val = match mode {
        AlignmentMode::Left => min_x,
        AlignmentMode::Right => max_x,
        AlignmentMode::Top => min_y,
        AlignmentMode::Bottom => max_y,
        AlignmentMode::CenterX => (min_x + max_x) * 0.5,
        AlignmentMode::CenterY => (min_y + max_y) * 0.5,
    };

    for atom in atoms.iter_mut() {
        if selected_ids.contains(&atom.id) {
            match mode {
                AlignmentMode::Left | AlignmentMode::Right | AlignmentMode::CenterX => {
                    atom.pos[0] = target_val;
                }
                AlignmentMode::Top | AlignmentMode::Bottom | AlignmentMode::CenterY => {
                    atom.pos[1] = target_val;
                }
            }
        }
    }

    true
}

/// Distribute selected atoms evenly along an axis.
pub fn distribute_atoms(
    atoms: &mut [Atom],
    selected_ids: &[usize],
    mode: DistributionMode,
) -> bool {
    if selected_ids.len() < 3 {
        return false;
    }

    let mut selected_indices: Vec<(usize, f32)> = Vec::new();
    for &id in selected_ids {
        if let Some(atom) = atoms.iter().find(|a| a.id == id) {
            let coord = match mode {
                DistributionMode::Horizontal => atom.pos[0],
                DistributionMode::Vertical => atom.pos[1],
            };
            selected_indices.push((id, coord));
        }
    }

    selected_indices.sort_by(|a, b| a.1.partial_cmp(&b.1).unwrap_or(std::cmp::Ordering::Equal));

    let first_coord = match selected_indices.first() {
        Some(v) => v.1,
        None => return false,
    };
    let last_coord = match selected_indices.last() {
        Some(v) => v.1,
        None => return false,
    };
    let total_span = last_coord - first_coord;
    let step = total_span / (selected_indices.len() - 1) as f32;

    for (idx, (id, _)) in selected_indices.iter().enumerate() {
        let new_coord = first_coord + (idx as f32) * step;
        if let Some(atom) = atoms.iter_mut().find(|a| a.id == *id) {
            match mode {
                DistributionMode::Horizontal => atom.pos[0] = new_coord,
                DistributionMode::Vertical => atom.pos[1] = new_coord,
            }
        }
    }

    true
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SelectedFragmentDto {
    pub molecule: Molecule,
    pub smiles: String,
    pub suggested_attachment_atom_id: Option<usize>,
    pub svg_preview: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ClipboardExportPayload {
    pub cdxml: String,
    pub smiles: String,
    pub molfile: String,
    pub png_base64: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PasteResultDto {
    pub document_state: DocumentStateDto,
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
}

pub fn extract_selected_fragment_dto(
    mol: &Molecule,
    atom_ids: &[usize],
) -> Result<SelectedFragmentDto, String> {
    if atom_ids.is_empty() {
        return Err("No atoms selected".to_string());
    }

    let (sub_mol, suggested_attach) = mol.extract_fragment_with_attachment(atom_ids);
    let smiles = molecule_to_smiles(&sub_mol);
    let cdxml_str = to_cdxml(&sub_mol);
    let cdxml_doc = parse_cdxml_document(&cdxml_str).map_err(|e| format!("{:?}", e))?;
    let svg_preview = export_cdxml_to_svg(&cdxml_doc, 72, true).map_err(|e| format!("{:?}", e))?;

    Ok(SelectedFragmentDto {
        molecule: sub_mol,
        smiles,
        suggested_attachment_atom_id: suggested_attach,
        svg_preview,
    })
}

pub fn export_selection_clipboard_payload(
    mol: &Molecule,
    atom_ids: &[usize],
    bond_ids: &[usize],
) -> Result<ClipboardExportPayload, String> {
    if atom_ids.is_empty() && bond_ids.is_empty() {
        return Err("No selection to copy".to_string());
    }

    let sub_mol = mol.extract_subgraph(atom_ids, bond_ids);
    let cdxml = to_cdxml(&sub_mol);
    let smiles = molecule_to_smiles(&sub_mol);
    let molfile = to_molfile(&sub_mol);

    let cdxml_doc = parse_cdxml_document(&cdxml).ok();
    let png_base64 = cdxml_doc.and_then(|doc| {
        crate::render::export_cdxml_to_png(&doc, 300, true)
            .ok()
            .map(|bytes| {
                const BASE64_ALPHABET: &[u8; 64] =
                    b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
                let mut result = String::with_capacity((bytes.len() + 2) / 3 * 4);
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
            })
    });

    Ok(ClipboardExportPayload {
        cdxml,
        smiles,
        molfile,
        png_base64,
    })
}
