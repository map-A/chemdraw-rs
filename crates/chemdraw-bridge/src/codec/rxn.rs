//! MDL Reaction (`.rxn` V2000) Codec

use super::{DocumentCapability, DocumentCodec, FormatKind};
use crate::error::BridgeError;
use crate::model::{ArrowType, CdxmlDocument, GraphicEntity, Molecule};

#[derive(Debug, Default, Clone)]
pub struct RxnCodec;

fn translate_molecule(mol: &mut Molecule, target_cx: f32, target_cy: f32) {
    if mol.atoms.is_empty() {
        return;
    }
    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    for a in &mol.atoms {
        min_x = min_x.min(a.pos[0]);
        max_x = max_x.max(a.pos[0]);
        min_y = min_y.min(a.pos[1]);
        max_y = max_y.max(a.pos[1]);
    }
    let dx = target_cx - (min_x + max_x) * 0.5;
    let dy = target_cy - (min_y + max_y) * 0.5;
    for a in &mut mol.atoms {
        a.pos[0] += dx;
        a.pos[1] += dy;
    }
}

impl DocumentCodec for RxnCodec {
    fn format_kind(&self) -> FormatKind {
        FormatKind::Rxn
    }

    fn default_capability(&self) -> DocumentCapability {
        DocumentCapability::ReactionOnly
    }

    fn decode(&self, input: &[u8]) -> Result<CdxmlDocument, BridgeError> {
        let text = std::str::from_utf8(input)
            .map_err(|e| BridgeError::SerializationError(format!("Invalid UTF-8 in RXN: {}", e)))?;
        let lines: Vec<&str> = text.lines().collect();
        if lines.len() < 5 || !lines[0].trim_start().starts_with("$RXN") {
            return Err(BridgeError::UnsupportedFormat(
                "Invalid MDL RXN file: missing $RXN header".to_string(),
            ));
        }

        let counts_line = lines[4];
        let mut counts_parts = counts_line.split_whitespace();
        let reactant_count: usize = if counts_line.len() >= 6
            && counts_line.is_char_boundary(3)
            && counts_line.is_char_boundary(6)
        {
            counts_line[0..3]
                .trim()
                .parse()
                .ok()
                .or_else(|| counts_parts.next().and_then(|s| s.parse().ok()))
                .ok_or_else(|| {
                    BridgeError::SerializationError("Invalid RXN reactant count".to_string())
                })?
        } else {
            counts_parts
                .next()
                .and_then(|s| s.parse().ok())
                .ok_or_else(|| {
                    BridgeError::SerializationError("Invalid RXN reactant count".to_string())
                })?
        };
        let product_count: usize = if counts_line.len() >= 6
            && counts_line.is_char_boundary(3)
            && counts_line.is_char_boundary(6)
        {
            counts_line[3..6]
                .trim()
                .parse()
                .ok()
                .or_else(|| counts_parts.next().and_then(|s| s.parse().ok()))
                .ok_or_else(|| {
                    BridgeError::SerializationError("Invalid RXN product count".to_string())
                })?
        } else {
            counts_parts
                .next()
                .and_then(|s| s.parse().ok())
                .ok_or_else(|| {
                    BridgeError::SerializationError("Invalid RXN product count".to_string())
                })?
        };

        let body = lines[5..].join("\n");
        let mol_blocks: Vec<&str> = body
            .split("$MOL")
            .skip(1)
            .map(|s| s.trim_start_matches(['\r', '\n']))
            .collect();

        if mol_blocks.len() < reactant_count + product_count {
            return Err(BridgeError::SerializationError(format!(
                "RXN truncated: expected {} + {} $MOL blocks, got {}",
                reactant_count,
                product_count,
                mol_blocks.len()
            )));
        }

        let mut doc = CdxmlDocument::new_blank();
        let arrow_start_x = 120.0 + (reactant_count.max(1) as f32) * 140.0;
        let arrow_end_x = arrow_start_x + 70.0;

        for idx in 0..reactant_count {
            let mut mol = crate::cdxml::import_molfile_auto(mol_blocks[idx]).map_err(|e| {
                BridgeError::SerializationError(format!(
                    "Invalid reactant $MOL #{}: {}",
                    idx + 1,
                    e
                ))
            })?;
            let cx = 100.0 + (idx as f32) * 140.0;
            translate_molecule(&mut mol, cx, 260.0);
            doc.molecules.push(mol);
        }

        for p_idx in 0..product_count {
            let mut mol = crate::cdxml::import_molfile_auto(mol_blocks[reactant_count + p_idx])
                .map_err(|e| {
                    BridgeError::SerializationError(format!(
                        "Invalid product $MOL #{}: {}",
                        p_idx + 1,
                        e
                    ))
                })?;
            let cx = arrow_end_x + 90.0 + (p_idx as f32) * 140.0;
            translate_molecule(&mut mol, cx, 260.0);
            doc.molecules.push(mol);
        }

        doc.graphics.push(GraphicEntity::Arrow {
            id: 1,
            start: [arrow_start_x, 260.0],
            end: [arrow_end_x, 260.0],
            arrow_type: ArrowType::Full,
            head_size: 10.0,
            stroke_width: 0.75,
            dashed: false,
            color_idx: None,
            fill_color_idx: None,
            shaft_spacing: None,
            head_width: None,
            head_center_size: None,
            center: None,
            angular_size: None,
        });
        doc.graphic_zs.push(1);
        Ok(doc)
    }

    fn encode(&self, doc: &CdxmlDocument) -> Result<Vec<u8>, BridgeError> {
        let split_x = doc.graphics.iter().find_map(|g| match g {
            GraphicEntity::Arrow { start, end, .. } => Some((start[0] + end[0]) * 0.5),
            _ => None,
        });

        let mut reactants: Vec<&Molecule> = Vec::new();
        let mut products: Vec<&Molecule> = Vec::new();
        for mol in &doc.molecules {
            if mol.atoms.is_empty() {
                continue;
            }
            if let Some(ax) = split_x {
                let cx = mol.atoms.iter().map(|a| a.pos[0]).sum::<f32>() / mol.atoms.len() as f32;
                if cx <= ax {
                    reactants.push(mol);
                } else {
                    products.push(mol);
                }
            } else {
                reactants.push(mol);
            }
        }

        let mut out = String::new();
        out.push_str("$RXN\n\n  ChemDraw-RS Reaction\n\n");
        out.push_str(&format!(
            "{:>3}{:>3}\n",
            reactants.len().min(999),
            products.len().min(999)
        ));
        for r in reactants.iter().take(999) {
            out.push_str("$MOL\n");
            out.push_str(&crate::cdxml::export_molfile_v2000(r, "Reactant"));
            if !out.ends_with('\n') {
                out.push('\n');
            }
        }
        for p in products.iter().take(999) {
            out.push_str("$MOL\n");
            out.push_str(&crate::cdxml::export_molfile_v2000(p, "Product"));
            if !out.ends_with('\n') {
                out.push('\n');
            }
        }
        Ok(out.into_bytes())
    }
}
