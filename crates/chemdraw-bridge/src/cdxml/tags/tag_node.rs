//! Tag Handler for `<n>` (Chemical Nodes & Atoms)
//!
//! Parses 2D/3D atom coordinates, elements, charges, isotopes,
//! custom labels, alignment, highlight halos, polymer beads, and terminus visibility.

use super::tag_color::lookup_color;
use super::tag_text::{
    atomic_number_to_symbol, build_stacked_vertical_label_spans, infer_element_from_label,
    parse_text_spans_from_node, swap_right_justified_label,
};
use crate::cdxml::tree::XmlNode;
use crate::model::{CdxmlDocument, Molecule};
use std::collections::HashMap;

/// Traverse all `<n>` nodes across the CDXML hierarchy
pub fn traverse_cdxml_nodes<'a>(
    node: &'a XmlNode<'a>,
    mol: &mut Molecule,
    doc: &mut CdxmlDocument,
    font_table: &HashMap<String, String>,
    in_contracted_n: bool,
    parent_offset: [f32; 2],
    id_map: &mut HashMap<usize, usize>,
) {
    let mut current_offset = parent_offset;
    if let Some(bip) = node.attr("BoundsInParent") {
        let parts: Vec<f32> = bip
            .split_whitespace()
            .filter_map(|x| x.parse().ok())
            .collect();
        if parts.len() >= 2 {
            current_offset[0] += parts[0];
            current_offset[1] += parts[1];
        }
    }

    if node.tag == "n" {
        if in_contracted_n {
            return;
        }
        let old_id = node
            .attr("id")
            .and_then(|s| s.parse::<usize>().ok())
            .unwrap_or(0);
        let mut coords = [0.0f32, 0.0f32];
        if let Some(p_str) = node.attr("p") {
            let parts: Vec<f32> = p_str
                .split_whitespace()
                .filter_map(|s| s.parse().ok())
                .collect();
            if parts.len() >= 2 {
                coords = [parts[0] + current_offset[0], parts[1] + current_offset[1]];
            }
        }

        let node_label_size = node.attr("LabelSize").and_then(|s| s.parse::<f32>().ok());
        let default_label_sz = node_label_size.unwrap_or(doc.style.atom_font_size);

        let mut custom_label = None;
        let mut label_bbox = None;
        let mut label_pos = None;
        let mut formatted_spans = Vec::new();
        let mut label_alignment = None;
        let mut label_color = None;
        let mut label_rotation_deg = 0.0f32;

        for child in &node.children {
            if child.tag == "t" {
                let (txt, mut spans) =
                    parse_text_spans_from_node(child, default_label_sz, font_table);
                label_rotation_deg = child
                    .attr("RotationAngle")
                    .and_then(|s| s.parse::<f32>().ok())
                    .map(|raw| raw / 65536.0)
                    .unwrap_or(0.0);
                if !txt.is_empty() {
                    custom_label = Some(txt.clone());
                }
                if let Some(col) = lookup_color(child.attr("color"), &doc.color_table) {
                    label_color = Some(col);
                }
                if let Some(p_str) = child.attr("p") {
                    let parts: Vec<f32> = p_str
                        .split_whitespace()
                        .filter_map(|s| s.parse().ok())
                        .collect();
                    if parts.len() >= 2 {
                        label_pos =
                            Some([parts[0] + current_offset[0], parts[1] + current_offset[1]]);
                    }
                }
                if let Some(bb_str) = child.attr("BoundingBox") {
                    let parts: Vec<f32> = bb_str
                        .split_whitespace()
                        .filter_map(|s| s.parse().ok())
                        .collect();
                    if parts.len() >= 4 {
                        label_bbox = Some([
                            parts[0].min(parts[2]) + current_offset[0],
                            parts[1].min(parts[3]) + current_offset[1],
                            parts[0].max(parts[2]) + current_offset[0],
                            parts[1].max(parts[3]) + current_offset[1],
                        ]);
                    }
                }

                // Only Justification or LabelJustification controls X-anchor alignment (never LabelAlignment)
                let just = child
                    .attr("Justification")
                    .or_else(|| child.attr("LabelJustification"))
                    .unwrap_or("Auto");

                if just.eq_ignore_ascii_case("right") {
                    let (swapped_spans, swapped_lbl) =
                        swap_right_justified_label(&spans, custom_label.as_deref().unwrap_or(""));
                    spans = swapped_spans;
                    if !swapped_lbl.is_empty() {
                        custom_label = Some(swapped_lbl);
                    }
                    label_alignment = Some("right".to_string());
                } else if just.eq_ignore_ascii_case("center") {
                    label_alignment = Some("center".to_string());
                }

                // Vertically stacked 2-line atom labels (`LabelAlignment="Above" | "Below"` + `LineStarts`)
                if child.attr("LineStarts").is_some() {
                    let la_opt = child.attr("LabelAlignment");
                    let is_above = la_opt.is_some_and(|la| la.eq_ignore_ascii_case("above"));
                    let is_below = la_opt.is_some_and(|la| la.eq_ignore_ascii_case("below"));
                    if is_above || is_below {
                        if let Some(stacked) = build_stacked_vertical_label_spans(
                            &spans,
                            custom_label.as_deref().unwrap_or(""),
                            is_below,
                        ) {
                            spans = stacked;
                            let stacked_mode = if just.eq_ignore_ascii_case("center") {
                                "stacked_center"
                            } else if just.eq_ignore_ascii_case("right") {
                                "stacked_right"
                            } else {
                                "stacked_left"
                            };
                            label_alignment = Some(stacked_mode.to_string());
                            // Restrict bond-clipping `label_bbox` to the heavy-atom row (`CDAtom::GetBondEndPosition`)
                            if let Some(bb) = &mut label_bbox {
                                let hw = (default_label_sz * 0.72).min(bb[2] - bb[0]);
                                let hh = (default_label_sz * 0.80).min(bb[3] - bb[1]);
                                if is_below {
                                    bb[2] = bb[0] + hw;
                                    bb[3] = bb[1] + hh;
                                } else {
                                    bb[2] = bb[0] + hw;
                                    bb[1] = bb[3] - hh;
                                }
                            }
                        }
                    }
                }

                formatted_spans = spans;
                break;
            }
        }

        let element_str = if let Some(elem_attr) = node.attr("Element") {
            if let Ok(num) = elem_attr.parse::<u8>() {
                atomic_number_to_symbol(num).to_string()
            } else {
                elem_attr.to_string()
            }
        } else if let Some(ref lbl) = custom_label {
            infer_element_from_label(lbl).to_string()
        } else {
            "C".to_string()
        };

        let mol_atom_id = mol.add_atom(element_str, coords);
        let z = node
            .attr("Z")
            .and_then(|s| s.parse::<usize>().ok())
            .unwrap_or(0);
        let atom_color = lookup_color(node.attr("color"), &doc.color_table).or(label_color);
        let highlight_color = lookup_color(node.attr("highlightColor"), &doc.color_table);
        let node_type = node.attr("NodeType").map(|s| s.to_string());
        let ext_conn = node.attr("ExternalConnectionType").map(|s| s.to_string());
        let ext_conn_num = node
            .attr("ExternalConnectionNum")
            .and_then(|s| s.parse::<u8>().ok());
        let charge = node
            .attr("Charge")
            .and_then(|s| s.parse::<i8>().ok())
            .unwrap_or(0);
        let visible = !(ext_conn.as_deref() == Some("Terminus")
            && node.attr("ShowSequenceTermini") == Some("no"));

        if let Some(a) = mol.get_atom_mut(mol_atom_id) {
            a.charge = charge;
            a.custom_label = custom_label;
            a.label_bbox = label_bbox;
            a.label_pos = label_pos;
            a.formatted_spans = formatted_spans;
            a.color = atom_color;
            a.highlight_color = highlight_color;
            a.node_type = node_type;
            a.external_connection_type = ext_conn;
            a.external_connection_num = ext_conn_num;
            a.label_size = node_label_size;
            a.label_alignment = label_alignment;
            a.label_rotation_deg = label_rotation_deg;
            a.z = z;
            a.visible = visible;
        }

        if old_id > 0 {
            id_map.insert(old_id, mol_atom_id);
        }

        for child in &node.children {
            traverse_cdxml_nodes(child, mol, doc, font_table, true, current_offset, id_map);
        }
    } else {
        for child in &node.children {
            traverse_cdxml_nodes(
                child,
                mol,
                doc,
                font_table,
                in_contracted_n,
                current_offset,
                id_map,
            );
        }
    }
}
