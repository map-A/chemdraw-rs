//! CDXML Graphic Entities, Plasmid Maps, Bioshapes, Tables, and Text Boxes Dispatcher
//!
//! Coordinates hierarchical traversal and delegates tag-specific parsing to `cdxml/tags/*`.

use super::tags::tag_arrow::parse_single_arrow;
use super::tags::tag_bioshape::parse_single_bioshape;
use super::tags::tag_curve::parse_single_curve;
use super::tags::tag_embedded::parse_embedded_object;
use super::tags::tag_gep::parse_gep_plate;
use super::tags::tag_graphic::parse_single_graphic;
use super::tags::tag_molecular_area::{index_topology_for_areas, parse_colored_molecular_area};
use super::tags::tag_plasmid::{parse_plasmid_marker, parse_plasmid_region};
use super::tags::tag_table::parse_table_borders;
use super::tags::tag_text::parse_standalone_text;
use super::tree::XmlNode;
use crate::model::GraphicEntity;
use std::collections::HashMap;

#[allow(clippy::too_many_arguments)]
pub fn traverse_cdxml_graphics<'a>(
    node: &'a XmlNode<'a>,
    font_table: &HashMap<String, String>,
    color_table: &mut Vec<[f32; 3]>,
    current_offset: [f32; 2],
    parent_z: usize,
    doc_bgcolor: usize,
    default_caption_size: f32,
    default_line_width: f32,
    default_bold_width: f32,
    show_atom_stereo: bool,
    show_atom_enhanced_stereo: bool,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
    text_boxes: &mut Vec<(usize, GraphicEntity)>,
) {
    let mut atom_pos = HashMap::new();
    let mut bond_ends = HashMap::new();
    if contains_tag(node, "ColoredMolecularArea") {
        index_topology_for_areas(node, current_offset, &mut atom_pos, &mut bond_ends);
    }
    traverse_with_topology(
        node,
        font_table,
        color_table,
        current_offset,
        parent_z,
        doc_bgcolor,
        default_caption_size,
        default_line_width,
        default_bold_width,
        show_atom_stereo,
        show_atom_enhanced_stereo,
        next_id,
        graphics,
        text_boxes,
        &atom_pos,
        &bond_ends,
    );
}

fn contains_tag<'a>(node: &'a XmlNode<'a>, target: &str) -> bool {
    if node.tag == target {
        return true;
    }
    node.children.iter().any(|c| contains_tag(c, target))
}

#[allow(clippy::too_many_arguments)]
fn traverse_with_topology<'a>(
    node: &'a XmlNode<'a>,
    font_table: &HashMap<String, String>,
    color_table: &mut Vec<[f32; 3]>,
    current_offset: [f32; 2],
    parent_z: usize,
    doc_bgcolor: usize,
    default_caption_size: f32,
    default_line_width: f32,
    default_bold_width: f32,
    show_atom_stereo: bool,
    show_atom_enhanced_stereo: bool,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
    text_boxes: &mut Vec<(usize, GraphicEntity)>,
    atom_pos: &HashMap<usize, [f32; 2]>,
    bond_ends: &HashMap<usize, (usize, usize)>,
) {
    let mut offset = current_offset;
    if let Some(bip) = node.attr("BoundsInParent") {
        let parts: Vec<f32> = bip
            .split_whitespace()
            .filter_map(|x| x.parse().ok())
            .collect();
        if parts.len() >= 2 {
            offset[0] += parts[0];
            offset[1] += parts[1];
        }
    }

    let current_z = node
        .attr("Z")
        .and_then(|s| s.parse::<usize>().ok())
        .unwrap_or(parent_z);

    match node.tag {
        "graphic" => {
            if node.attr("SupersededBy").is_none() {
                parse_single_graphic(
                    node,
                    offset,
                    current_z,
                    default_line_width,
                    default_bold_width,
                    color_table,
                    next_id,
                    graphics,
                );
            }
        }
        "arrow" => {
            parse_single_arrow(
                node,
                offset,
                current_z,
                default_line_width,
                default_bold_width,
                color_table,
                next_id,
                graphics,
            );
        }
        "curve" => {
            parse_single_curve(
                node,
                offset,
                current_z,
                default_line_width,
                default_bold_width,
                color_table,
                next_id,
                graphics,
            );
        }
        "embeddedobject" => {
            parse_embedded_object(node, offset, current_z, next_id, graphics);
        }
        "plasmidregion" => {
            parse_plasmid_region(node, offset, current_z, color_table, next_id, graphics);
        }
        "plasmidmarker" => {
            parse_plasmid_marker(node, offset, current_z, next_id, graphics);
        }
        "gepplate" => {
            parse_gep_plate(
                node,
                font_table,
                color_table,
                offset,
                current_z,
                doc_bgcolor,
                next_id,
                graphics,
                text_boxes,
            );
            return;
        }
        "bioshape" => {
            parse_single_bioshape(node, offset, current_z, color_table, next_id, graphics);
        }
        "table" => {
            parse_table_borders(node, offset, current_z, doc_bgcolor, next_id, graphics);
        }
        "border" => {
            // Borders are parsed relative to parent cell <page BoundsInParent=...> inside tag_table
        }
        "ColoredMolecularArea" => {
            parse_colored_molecular_area(node, atom_pos, bond_ends, current_z, next_id, graphics);
        }
        "objecttag" => {
            if node.attr("Visible") == Some("no") {
                return;
            }
            let tag_name = node.attr("Name").unwrap_or("");
            if tag_name == "stereo" && !show_atom_stereo {
                return;
            }
            if tag_name == "enhancedstereo" && !show_atom_enhanced_stereo {
                return;
            }
            if tag_name == "stereo" {
                let before = text_boxes.len();
                for child in &node.children {
                    if child.tag == "t" {
                        parse_standalone_text(
                            child,
                            offset,
                            font_table,
                            current_z,
                            default_caption_size,
                            next_id,
                            text_boxes,
                        );
                    }
                }
                for (_, tb) in &mut text_boxes[before..] {
                    if let GraphicEntity::TextBox {
                        pos,
                        spans,
                        bounding_box,
                        justification,
                        ..
                    } = tb
                    {
                        for sp in spans.iter_mut() {
                            let tr = sp.text.trim();
                            if tr.starts_with('(') && tr.ends_with(')') && tr.len() >= 3 {
                                sp.text = tr[1..tr.len() - 1].to_string();
                            }
                        }
                        if let Some(bb) = bounding_box {
                            pos[0] = (bb[0] + bb[2]) * 0.5;
                            *justification = Some("Center".to_string());
                        }
                    }
                }
                return;
            }
        }
        "t" => {
            // Only standalone text boxes (ancestor is not <n>)
            parse_standalone_text(
                node,
                offset,
                font_table,
                current_z,
                default_caption_size,
                next_id,
                text_boxes,
            );
            return;
        }
        "n" => {
            // Do not parse direct <t> atom labels or contracted <fragment>; only visit visible <objecttag>s
            for child in &node.children {
                if child.tag == "objecttag" {
                    traverse_with_topology(
                        child,
                        font_table,
                        color_table,
                        offset,
                        current_z,
                        doc_bgcolor,
                        default_caption_size,
                        default_line_width,
                        default_bold_width,
                        show_atom_stereo,
                        show_atom_enhanced_stereo,
                        next_id,
                        graphics,
                        text_boxes,
                        atom_pos,
                        bond_ends,
                    );
                }
            }
            return;
        }
        _ => {}
    }

    for child in &node.children {
        traverse_with_topology(
            child,
            font_table,
            color_table,
            offset,
            current_z,
            doc_bgcolor,
            default_caption_size,
            default_line_width,
            default_bold_width,
            show_atom_stereo,
            show_atom_enhanced_stereo,
            next_id,
            graphics,
            text_boxes,
            atom_pos,
            bond_ends,
        );
    }
}
