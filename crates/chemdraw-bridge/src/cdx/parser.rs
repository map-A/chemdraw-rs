//! Binary CDX and CTP Template Library Parser Implementation

use super::layout::layout_template_grid;
use super::types::*;
use crate::error::BridgeError;
use crate::model::{
    BondType, CdxmlDocument, ChemicalStyle, GraphicEntity, Molecule, TextSpan,
};
use std::collections::HashMap;

pub fn parse_cdx_document(bytes: &[u8]) -> Result<CdxmlDocument, BridgeError> {
    if bytes.len() < 8 || &bytes[0..8] != CDX_MAGIC {
        return Err(BridgeError::SerializationError(
            "Invalid ChemDraw CDX/CTP binary header (expected VjCD0100)".to_string(),
        ));
    }

    let mut cursor = 22;
    let len = bytes.len();
    let mut style = ChemicalStyle::default();
    let mut stack: Vec<(u16, u32)> = Vec::new();

    let mut pages: Vec<ParsedRawPage> = Vec::new();
    let mut current_page = ParsedRawPage::default();
    let mut grid_cols: usize = 0;
    let mut grid_rows: usize = 0;
    let mut last_text_pos = [0.0f32, 0.0f32];

    while cursor + 2 <= len {
        let tag = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]);
        cursor += 2;

        if tag == TAG_END_OBJECT {
            if let Some((popped_tag, _)) = stack.pop() {
                if popped_tag == OBJ_PAGE {
                    pages.push(std::mem::take(&mut current_page));
                }
            }
            continue;
        }

        if tag & 0x8000 != 0 {
            if cursor + 4 > len {
                break;
            }
            let obj_id = u32::from_le_bytes([
                bytes[cursor],
                bytes[cursor + 1],
                bytes[cursor + 2],
                bytes[cursor + 3],
            ]);
            cursor += 4;
            stack.push((tag, obj_id));

            if tag == OBJ_NODE {
                current_page.nodes.insert(
                    obj_id,
                    ParsedRawNode {
                        pos: [0.0, 0.0],
                        element: "C".to_string(),
                        charge: 0,
                        label: None,
                    },
                );
            } else if tag == OBJ_BOND {
                current_page.bonds.push(ParsedRawBond {
                    id: obj_id,
                    begin: 0,
                    end: 0,
                    order: 1,
                    display: 0,
                });
            } else if tag == OBJ_TEXT {
                last_text_pos = [0.0, 0.0];
            }
            continue;
        }

        if cursor + 2 > len {
            break;
        }
        let mut prop_len = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]) as usize;
        cursor += 2;
        if prop_len == 0xFFFF {
            if cursor + 4 > len {
                break;
            }
            prop_len = u32::from_le_bytes([
                bytes[cursor],
                bytes[cursor + 1],
                bytes[cursor + 2],
                bytes[cursor + 3],
            ]) as usize;
            cursor += 4;
        }

        if cursor + prop_len > len {
            break;
        }
        let prop_bytes = &bytes[cursor..cursor + prop_len];
        cursor += prop_len;

        if let Some(&(curr_tag, curr_id)) = stack.last() {
            match curr_tag {
                OBJ_DOCUMENT => match tag {
                    TAG_BOND_LENGTH if prop_len >= 4 => {
                        let val = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                        style.bond_length = (val as f32) / 65536.0;
                    }
                    TAG_LINE_WIDTH if prop_len >= 4 => {
                        let val = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                        style.bond_stroke_width = (val as f32) / 65536.0;
                    }
                    TAG_BOLD_WIDTH if prop_len >= 4 => {
                        let val = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                        style.bold_width = (val as f32) / 65536.0;
                    }
                    TAG_HASH_SPACING if prop_len >= 4 => {
                        let val = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                        style.hash_spacing = (val as f32) / 65536.0;
                    }
                    TAG_MARGIN_WIDTH if prop_len >= 4 => {
                        let val = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                        style.atom_label_margin = (val as f32) / 65536.0;
                    }
                    TAG_BOND_SPACING if prop_len >= 4 => {
                        let val = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                        style.double_bond_spacing = (val as f32) / 65536.0;
                    }
                    _ => {}
                },
                OBJ_NODE => {
                    if let Some(node) = current_page.nodes.get_mut(&curr_id) {
                        match tag {
                            TAG_2D_POSITION if prop_len >= 8 => {
                                let y = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                                let x = i32::from_le_bytes([prop_bytes[4], prop_bytes[5], prop_bytes[6], prop_bytes[7]]);
                                node.pos = [(x as f32) / 65536.0, (y as f32) / 65536.0];
                            }
                            TAG_NODE_ELEMENT if prop_len >= 2 => {
                                let elem_num = i16::from_le_bytes([prop_bytes[0], prop_bytes[1]]);
                                node.element = atomic_number_to_symbol(elem_num).to_string();
                            }
                            TAG_NODE_CHARGE if !prop_bytes.is_empty() => {
                                node.charge = prop_bytes[0] as i8;
                            }
                            TAG_NODE_LABEL => {
                                if let Ok(s) = std::str::from_utf8(prop_bytes) {
                                    node.label = Some(s.trim().to_string());
                                }
                            }
                            _ => {}
                        }
                    }
                }
                OBJ_BOND => {
                    if let Some(bond) = current_page.bonds.last_mut() {
                        match tag {
                            TAG_BOND_BEGIN if prop_len >= 4 => {
                                bond.begin = u32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                            }
                            TAG_BOND_END if prop_len >= 4 => {
                                bond.end = u32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                            }
                            TAG_BOND_ORDER if prop_len >= 2 => {
                                bond.order = u16::from_le_bytes([prop_bytes[0], prop_bytes[1]]);
                            }
                            TAG_BOND_DISPLAY if prop_len >= 2 => {
                                bond.display = u16::from_le_bytes([prop_bytes[0], prop_bytes[1]]);
                            }
                            _ => {}
                        }
                    }
                }
                OBJ_TEXT => match tag {
                    TAG_2D_POSITION if prop_len >= 8 => {
                        let y = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]);
                        let x = i32::from_le_bytes([prop_bytes[4], prop_bytes[5], prop_bytes[6], prop_bytes[7]]);
                        last_text_pos = [(x as f32) / 65536.0, (y as f32) / 65536.0];
                    }
                    TAG_TEXT_CONTENT => {
                        if let Some(clean) = extract_cdx_text(prop_bytes) {
                            if stack.len() >= 2 && stack[stack.len() - 2].0 == OBJ_NODE {
                                let node_id = stack[stack.len() - 2].1;
                                if let Some(node) = current_page.nodes.get_mut(&node_id) {
                                    node.label = Some(clean.clone());
                                }
                            } else {
                                current_page.texts.push((curr_id, last_text_pos, clean));
                            }
                        }
                    }
                    _ => {}
                },
                OBJ_CURVE => {
                    if tag == TAG_CURVE_POINTS && prop_len >= 8 {
                        let num_points = prop_len / 8;
                        let mut points = Vec::with_capacity(num_points);
                        for i in 0..num_points {
                            let offset = i * 8;
                            let y = i32::from_le_bytes([prop_bytes[offset], prop_bytes[offset + 1], prop_bytes[offset + 2], prop_bytes[offset + 3]]);
                            let x = i32::from_le_bytes([prop_bytes[offset + 4], prop_bytes[offset + 5], prop_bytes[offset + 6], prop_bytes[offset + 7]]);
                            points.push([(x as f32) / 65536.0, (y as f32) / 65536.0]);
                        }
                        current_page.curves.push(GraphicEntity::Curve {
                            id: curr_id as usize,
                            points,
                            arrow_head: false,
                            stroke_width: 1.0,
                            filled: false,
                            shaded: false,
                            closed: false,
                            dashed: false,
                            color_idx: None,
                            fill_color_idx: None,
                        });
                    }
                }
                OBJ_GRAPHIC => {
                    if tag == TAG_BOUNDING_BOX && prop_len >= 16 {
                        let top = i32::from_le_bytes([prop_bytes[0], prop_bytes[1], prop_bytes[2], prop_bytes[3]]) as f32 / 65536.0;
                        let left = i32::from_le_bytes([prop_bytes[4], prop_bytes[5], prop_bytes[6], prop_bytes[7]]) as f32 / 65536.0;
                        let bottom = i32::from_le_bytes([prop_bytes[8], prop_bytes[9], prop_bytes[10], prop_bytes[11]]) as f32 / 65536.0;
                        let right = i32::from_le_bytes([prop_bytes[12], prop_bytes[13], prop_bytes[14], prop_bytes[15]]) as f32 / 65536.0;
                        current_page.graphics.push(GraphicEntity::Rectangle {
                            id: curr_id as usize,
                            bounds: [left, top, right, bottom],
                            stroke_width: 1.0,
                            filled: false,
                            dashed: false,
                            color_idx: None,
                            fill_color_idx: None,
                            corner_radius: None,
                            shaded: false,
                            shadow_size: None,
                            shadow_dir: None,
                        });
                    }
                }
                OBJ_TEMPLATE_GRID => match tag {
                    TAG_GRID_COLS if prop_len >= 2 => {
                        grid_cols = u16::from_le_bytes([prop_bytes[0], prop_bytes[1]]) as usize;
                    }
                    TAG_GRID_ROWS if prop_len >= 2 => {
                        grid_rows = u16::from_le_bytes([prop_bytes[0], prop_bytes[1]]) as usize;
                    }
                    _ => {}
                },
                _ => {}
            }
        }
    }

    if !current_page.nodes.is_empty() || !current_page.bonds.is_empty() || !current_page.curves.is_empty() || !current_page.graphics.is_empty() {
        pages.push(current_page);
    }

    let mut doc = CdxmlDocument::new();
    doc.style = style;
    if pages.is_empty() {
        return Ok(doc);
    }

    let is_template_library = pages.len() > 1 || grid_cols > 0;
    if !is_template_library {
        let page = &pages[0];
        let mut mol = Molecule::new();
        let mut id_map: HashMap<u32, usize> = HashMap::new();

        for (&raw_id, raw_node) in &page.nodes {
            let atom_id = mol.add_atom(raw_node.element.as_str(), raw_node.pos);
            if let Some(atom) = mol.atoms.iter_mut().find(|a| a.id == atom_id) {
                atom.charge = raw_node.charge;
                atom.custom_label = raw_node.label.clone();
            }
            id_map.insert(raw_id, atom_id);
        }

        for raw_bond in &page.bonds {
            if let (Some(&src), Some(&tgt)) = (id_map.get(&raw_bond.begin), id_map.get(&raw_bond.end)) {
                let bond_type = match (raw_bond.order, raw_bond.display) {
                    (2, _) => BondType::Double,
                    (4, _) => BondType::Triple,
                    (8, _) => BondType::Aromatic,
                    (_, 4) => BondType::Wedge,
                    (_, 2) | (_, 3) => BondType::Hash,
                    _ => BondType::Single,
                };
                mol.add_bond(src, tgt, bond_type);
            }
        }
        doc.molecules.push(mol);
        doc.graphics.extend(page.curves.clone());
        doc.graphics.extend(page.graphics.clone());
        for (tid, tpos, ttext) in &page.texts {
            doc.text_boxes.push(GraphicEntity::TextBox {
                id: *tid as usize,
                pos: *tpos,
                spans: vec![TextSpan {
                    text: ttext.clone(),
                    font_family: None,
                    font_size: 10.0,
                    is_subscript: false,
                    is_superscript: false,
                    is_bold: false,
                    is_italic: false,
                    is_underline: false,
                    color_idx: None,
                }],
                bounding_box: None,
                justification: None,
                rotation_deg: 0.0,
                line_height_pt: None,
            });
        }
        return Ok(doc);
    }

    layout_template_grid(&pages, grid_cols, grid_rows, &mut doc);
    Ok(doc)
}
