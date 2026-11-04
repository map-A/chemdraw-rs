use chemdraw_core::{DrawingShape, EmbeddedGraphic, Molecule};
use std::collections::HashMap;

use super::helpers::{decode_hex_stream, lookup_color, parse_bbox};
use super::tree::XmlNode;

pub fn parse_table<'a, F>(
    node: &'a XmlNode,
    mol: &mut Molecule,
    color_table: &[String],
    current_offset: [f32; 2],
    next_shape_id: &mut usize,
    mut recurse_children: F,
) where
    F: FnMut(&'a XmlNode, &mut Molecule, [f32; 2], &mut usize),
{
    if let Some(bb_str) = node.attr("BoundingBox") {
        let bb = parse_bbox(bb_str);
        let min_x = bb[0].min(bb[2]) + current_offset[0];
        let max_x = bb[0].max(bb[2]) + current_offset[0];
        let min_y = bb[1].min(bb[3]) + current_offset[1];
        let max_y = bb[1].max(bb[3]) + current_offset[1];

        // Render table background if document has a designated bgcolor or table specifies color
        let table_bg = lookup_color(node.attr("bgcolor").or(Some("2")), color_table);
        if let Some(bg_c) = table_bg {
            let id = node
                .attr("id")
                .and_then(|v| v.parse::<usize>().ok())
                .unwrap_or_else(|| {
                    let i = *next_shape_id;
                    *next_shape_id += 1;
                    i
                });
            let z = node.attr("Z").and_then(|v| v.parse::<i32>().ok()).unwrap_or(0);
            mol.shapes.push(DrawingShape {
                id,
                shape_type: "rectangle".to_string(),
                start_pos: [min_x, min_y],
                end_pos: [max_x, max_y],
                stroke_color: None,
                fill_color: Some(bg_c),
                line_width: None,
                line_style: None,
                svg_path: None,
                z_order: Some(z.saturating_sub(1)),
                corner_radius: None,
                fill_type: Some("solid".to_string()),
            });
        }
    }

    // Recurse into table pages (cells)
    for child in &node.children {
        recurse_children(child, mol, current_offset, next_shape_id);
    }
}

pub fn parse_border(
    node: &XmlNode,
    mol: &mut Molecule,
    color_table: &[String],
    current_offset: [f32; 2],
    next_shape_id: &mut usize,
) {
    let line_w = node
        .attr("LineWidth")
        .and_then(|v| v.parse::<f32>().ok())
        .unwrap_or(1.0);
    if line_w <= 0.0 {
        return;
    }
    let side = node.attr("Side").unwrap_or("");
    if let Some(bb_str) = node.attr("BoundingBox") {
        let bb = parse_bbox(bb_str);
        let x1 = bb[0].min(bb[2]) + current_offset[0];
        let x2 = bb[0].max(bb[2]) + current_offset[0];
        let y1 = bb[1].min(bb[3]) + current_offset[1];
        let y2 = bb[1].max(bb[3]) + current_offset[1];

        let (p1, p2) = match side {
            "top" => ([x1, y1], [x2, y1]),
            "bottom" => ([x1, y2], [x2, y2]),
            "left" => ([x1, y1], [x1, y2]),
            "right" => ([x2, y1], [x2, y2]),
            _ => ([x1, y1], [x2, y2]),
        };

        let stroke_color =
            lookup_color(node.attr("color"), color_table).or_else(|| Some("#000000".to_string()));
        let id = node
            .attr("id")
            .and_then(|v| v.parse::<usize>().ok())
            .unwrap_or_else(|| {
                let i = *next_shape_id;
                *next_shape_id += 1;
                i
            });
        let z = node.attr("Z").and_then(|v| v.parse::<i32>().ok());
        mol.shapes.push(DrawingShape {
            id,
            shape_type: "line".to_string(),
            start_pos: p1,
            end_pos: p2,
            stroke_color,
            fill_color: None,
            line_width: Some(line_w),
            line_style: Some("solid".to_string()),
            svg_path: None,
            z_order: z,
            corner_radius: None,
            fill_type: None,
        });
    }
}

pub fn parse_colored_molecular_area(
    node: &XmlNode,
    mol: &mut Molecule,
    color_table: &[String],
    bond_map: &HashMap<usize, (usize, usize)>,
    next_shape_id: &mut usize,
) {
    let fill_color = lookup_color(node.attr("bgcolor"), color_table);
    if let Some(basis) = node.attr("BasisObjects") {
        let b_ids: Vec<usize> = basis
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        if !b_ids.is_empty() {
            let mut edges: Vec<(usize, usize)> = Vec::new();
            for bid in b_ids {
                if let Some(&edge) = bond_map.get(&bid) {
                    edges.push(edge);
                }
            }
            if edges.len() >= 3 {
                let mut cycle = Vec::new();
                let mut used = vec![false; edges.len()];
                cycle.push(edges[0].0);
                let mut cur = edges[0].1;
                cycle.push(cur);
                used[0] = true;

                for _ in 1..edges.len() {
                    let mut found = false;
                    for (i, e) in edges.iter().enumerate() {
                        if !used[i] {
                            if e.0 == cur {
                                cur = e.1;
                                used[i] = true;
                                found = true;
                                break;
                            } else if e.1 == cur {
                                cur = e.0;
                                used[i] = true;
                                found = true;
                                break;
                            }
                        }
                    }
                    if !found || cur == cycle[0] {
                        break;
                    }
                    cycle.push(cur);
                }

                if cycle.len() >= 3 {
                    let mut path_str = String::new();
                    let mut min_pt = [f32::INFINITY, f32::INFINITY];
                    let mut max_pt = [f32::NEG_INFINITY, f32::NEG_INFINITY];
                    for (idx, &atom_id) in cycle.iter().enumerate() {
                        if let Some(atom) = mol.get_atom(atom_id) {
                            let p = atom.pos;
                            min_pt[0] = min_pt[0].min(p[0]);
                            min_pt[1] = min_pt[1].min(p[1]);
                            max_pt[0] = max_pt[0].max(p[0]);
                            max_pt[1] = max_pt[1].max(p[1]);
                            if idx == 0 {
                                path_str.push_str(&format!("M {:.2} {:.2}", p[0], p[1]));
                            } else {
                                path_str.push_str(&format!(" L {:.2} {:.2}", p[0], p[1]));
                            }
                        }
                    }
                    path_str.push_str(" Z");

                    let id = *next_shape_id;
                    *next_shape_id += 1;
                    mol.shapes.push(DrawingShape {
                        id,
                        shape_type: "polygon".to_string(),
                        start_pos: min_pt,
                        end_pos: max_pt,
                        stroke_color: None,
                        fill_color,
                        line_width: None,
                        line_style: None,
                        svg_path: Some(path_str),
                        z_order: node.attr("Z").and_then(|v| v.parse::<i32>().ok()),
                        corner_radius: None,
                        fill_type: Some("shaded".to_string()),
                    });
                }
            }
        }
    }
}

pub fn parse_embedded_object(
    node: &XmlNode,
    mol: &mut Molecule,
    current_offset: [f32; 2],
) {
    let hex_data = node
        .attr("PNG")
        .map(|d| (d, "png"))
        .or_else(|| node.attr("JPEG").map(|d| (d, "jpeg")));

    if let Some((hex_str, format)) = hex_data {
        if let Some(image_data) = decode_hex_stream(hex_str) {
            let bb_str = node.attr("BoundingBox").unwrap_or("0 0 0 0");
            let bb = parse_bbox(bb_str);
            let bounding_box = [
                bb[0].min(bb[2]) + current_offset[0],
                bb[1].min(bb[3]) + current_offset[1],
                bb[0].max(bb[2]) + current_offset[0],
                bb[1].max(bb[3]) + current_offset[1],
            ];
            let id = node
                .attr("id")
                .and_then(|i| i.parse().ok())
                .unwrap_or(mol.embedded_graphics.len() + 1);
            mol.embedded_graphics.push(EmbeddedGraphic {
                id,
                bounding_box,
                image_data,
                format: format.to_string(),
                z_order: node.attr("Z").and_then(|v| v.parse::<i32>().ok()),
            });
        }
    }
}
