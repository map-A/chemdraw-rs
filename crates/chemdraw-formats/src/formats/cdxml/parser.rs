use chemdraw_core::{
    BondType, DrawingBracket, DrawingShape, Element, Molecule, ReactionArrow,
    TextAnnotation,
};
use std::collections::HashMap;

use super::bioshape::parse_bioshape;
use super::embedded::{
    parse_border, parse_colored_molecular_area, parse_embedded_object, parse_table,
};
use super::helpers::{
    curve_to_svg_path, fade_color, lookup_color, parse_2d_point, parse_3d_point,
    parse_bbox,
};
use super::plasmid::generate_plasmid_region_path;
use super::text_parser::{
    calibrated_to_srgb_u8, format_vertical_label_runs, infer_element_from_label, parse_text_runs,
    swap_right_justified_label,
};
use super::tree::{XmlNode, find_descendant, parse_xml_to_tree};

pub fn cdxml_to_molecule(xml: &str) -> Result<Molecule, String> {
    let tree = parse_xml_to_tree(xml)?;

    let mut mol = Molecule::new();
    let cdxml_node = find_descendant(&tree, "CDXML").unwrap_or(&tree);
    if let Some(bb_str) = cdxml_node.attr("BoundingBox") {
        let bb = parse_bbox(bb_str);
        mol.bounding_box = Some([
            bb[0].min(bb[2]),
            bb[1].min(bb[3]),
            bb[0].max(bb[2]),
            bb[1].max(bb[3]),
        ]);
    }
    mol.line_width = cdxml_node.attr("LineWidth").and_then(|s| s.parse::<f32>().ok());
    mol.bold_width = cdxml_node.attr("BoldWidth").and_then(|s| s.parse::<f32>().ok());
    mol.bond_length = cdxml_node.attr("BondLength").and_then(|s| s.parse::<f32>().ok());
    mol.bond_spacing = cdxml_node.attr("BondSpacing").and_then(|s| s.parse::<f32>().ok());
    mol.margin_width = cdxml_node.attr("MarginWidth").and_then(|s| s.parse::<f32>().ok());
    mol.hash_spacing = cdxml_node.attr("HashSpacing").and_then(|s| s.parse::<f32>().ok());
    // In ChemDraw CoreChemistry (CDXColorTable), slots 0 and 1 are fixed:
    // Slot 0 = Foreground/Pen Black (#000000)
    // Slot 1 = Background White (#ffffff)
    // CDXML <colortable> appends custom palette colors starting at index 2.
    let mut color_table: Vec<String> = vec![
        "#000000".to_string(), // Slot 0
        "#ffffff".to_string(), // Slot 1
    ];

    // 1. Parse <colortable>
    if let Some(ct) = find_descendant(&tree, "colortable") {
        for child in &ct.children {
            if child.tag == "color" {
                let r = child
                    .attr("r")
                    .and_then(|v| v.parse::<f32>().ok())
                    .unwrap_or(0.0);
                let g = child
                    .attr("g")
                    .and_then(|v| v.parse::<f32>().ok())
                    .unwrap_or(0.0);
                let b = child
                    .attr("b")
                    .and_then(|v| v.parse::<f32>().ok())
                    .unwrap_or(0.0);
                let (r_u8, g_u8, b_u8) = calibrated_to_srgb_u8(r, g, b);
                color_table.push(format!("#{:02x}{:02x}{:02x}", r_u8, g_u8, b_u8));
            }
        }
    }

    // Fallback standard ChemDraw palette if colortable only has pre-allocated slots
    if color_table.len() == 2 {
        color_table.extend_from_slice(&[
            "#ffffff".to_string(), // 2
            "#000000".to_string(), // 3
            "#ff0000".to_string(), // 4
            "#ffff00".to_string(), // 5
            "#00ff00".to_string(), // 6
            "#00ffff".to_string(), // 7
            "#0000ff".to_string(), // 8
            "#ff00ff".to_string(), // 9
        ]);
    }

    // 1b. Parse <fonttable>
    let mut font_table: HashMap<String, String> = HashMap::new();
    if let Some(ft) = find_descendant(&tree, "fonttable") {
        for child in &ft.children {
            if child.tag == "font" {
                if let (Some(id), Some(name)) = (child.attr("id"), child.attr("name")) {
                    font_table.insert(id.to_string(), name.to_string());
                }
            }
        }
    }

    let mut id_map: HashMap<usize, usize> = HashMap::new();
    let mut bond_map: HashMap<usize, (usize, usize)> = HashMap::new();
    let mut next_arrow_id = 1;
    let mut next_shape_id = 1;
    let mut next_text_id = 1;
    let mut next_bracket_id = 1;

    // 2. Traverse hierarchy
    traverse_elements(
        &tree,
        &mut mol,
        &color_table,
        &font_table,
        false,
        [0.0, 0.0],
        &mut id_map,
        &mut bond_map,
        &mut next_arrow_id,
        &mut next_shape_id,
        &mut next_text_id,
        &mut next_bracket_id,
    );

    mol.shapes.sort_by_key(|s| s.z_order.unwrap_or(0));

    let mut ext_counter = 1u8;
    for atom in &mut mol.atoms {
        if atom.node_type.as_deref() == Some("ExternalConnectionPoint") {
            if atom.external_connection_num.is_none() {
                atom.external_connection_num = Some(ext_counter);
                ext_counter += 1;
            }
        }
    }

    Ok(mol)
}

// ---------------------------------------------------------------------------
// XML DOM Tree & Tokenizer
// ---------------------------------------------------------------------------

fn traverse_elements<'a>(
    node: &'a XmlNode<'a>,
    mol: &mut Molecule,
    color_table: &[String],
    font_table: &HashMap<String, String>,
    in_contracted_n: bool,
    parent_offset: [f32; 2],
    id_map: &mut HashMap<usize, usize>,
    bond_map: &mut HashMap<usize, (usize, usize)>,
    next_arrow_id: &mut usize,
    next_shape_id: &mut usize,
    next_text_id: &mut usize,
    next_bracket_id: &mut usize,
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

    match node.tag {
        "n" => {
            if in_contracted_n {
                return;
            }
            let old_id = node
                .attr("id")
                .and_then(|s| s.parse::<usize>().ok())
                .unwrap_or(0);
            let raw_pos = node.attr("p").map(parse_2d_point).unwrap_or([0.0, 0.0]);
            let pos = [
                raw_pos[0] + current_offset[0],
                raw_pos[1] + current_offset[1],
            ];

            // Direct label text inside child <t>
            let mut custom_label = None;
            let mut label_color = None;
            let mut label_pos = None;
            let mut label_alignment = None;
            let mut label_runs = None;
            let mut label_bounding_box = None;
            for child in &node.children {
                if child.tag == "t" {
                    let txt = child.collect_all_text();
                    let trimmed = txt.trim().to_string();
                    if !trimmed.is_empty() {
                        custom_label = Some(trimmed);
                    }
                    if let Some(col) = lookup_color(child.attr("color"), color_table) {
                        label_color = Some(col);
                    }
                    for s_child in &child.children {
                        if s_child.tag == "s" {
                            if let Some(col) = lookup_color(s_child.attr("color"), color_table) {
                                label_color = Some(col);
                                break;
                            }
                        }
                    }
                    if let Some(p_str) = child.attr("p") {
                        let p = parse_2d_point(p_str);
                        label_pos = Some([p[0] + current_offset[0], p[1] + current_offset[1]]);
                    }
                    if let Some(bb_str) = child.attr("BoundingBox") {
                        let bb = parse_bbox(bb_str);
                        label_bounding_box = Some([
                            bb[0].min(bb[2]) + current_offset[0],
                            bb[1].min(bb[3]) + current_offset[1],
                            bb[0].max(bb[2]) + current_offset[0],
                            bb[1].max(bb[3]) + current_offset[1],
                        ]);
                    }
                    let align_attr = child.attr("LabelAlignment");
                    let just = child
                        .attr("Justification")
                        .or_else(|| child.attr("LabelJustification"))
                        .unwrap_or("Center");
                    let is_right = just.eq_ignore_ascii_case("right")
                        || align_attr.map(|a| a.eq_ignore_ascii_case("right")).unwrap_or(false);
                    let is_left = just.eq_ignore_ascii_case("left")
                        || align_attr.map(|a| a.eq_ignore_ascii_case("left")).unwrap_or(false);
                    let is_above = align_attr
                        .map(|a| a.eq_ignore_ascii_case("Above"))
                        .unwrap_or(false);
                    let is_below = align_attr
                        .map(|a| a.eq_ignore_ascii_case("Below"))
                        .unwrap_or(false);

                    label_alignment = Some(if is_above {
                        "Above".to_string()
                    } else if is_below {
                        "Below".to_string()
                    } else if is_right {
                        "right".to_string()
                    } else if is_left {
                        "left".to_string()
                    } else {
                        "center".to_string()
                    });

                    let mut runs = parse_text_runs(child, font_table, color_table);
                    if is_above || is_below {
                        let align_str = if is_above { "Above" } else { "Below" };
                        let (vert_runs, vert_label) = format_vertical_label_runs(
                            &runs,
                            custom_label.as_deref().unwrap_or(""),
                            align_str,
                        );
                        runs = vert_runs;
                        if !vert_label.is_empty() {
                            custom_label = Some(vert_label);
                        }
                    } else if is_right {
                        let (swapped_runs, swapped_label) = swap_right_justified_label(
                            &runs,
                            custom_label.as_deref().unwrap_or(""),
                        );
                        runs = swapped_runs;
                        if !swapped_label.is_empty() {
                            custom_label = Some(swapped_label);
                        }
                    }
                    if !runs.is_empty() {
                        label_runs = Some(runs);
                    }
                    break;
                }
            }

            let element = if let Some(elem_str) = node.attr("Element") {
                if let Ok(num) = elem_str.parse::<u8>() {
                    Element::from_atomic_number(num).unwrap_or(Element::C)
                } else {
                    Element::from_symbol(elem_str).unwrap_or(Element::C)
                }
            } else if let Some(ref lbl) = custom_label {
                infer_element_from_label(lbl)
            } else {
                Element::C
            };

            if custom_label.is_none() {
                if let Some(gn) = node.attr("GenericNickname") {
                    custom_label = Some(gn.to_string());
                } else if let Some(res) = node.attr("Residue") {
                    custom_label = Some(res.to_string());
                }
            }

            let atom_id = mol.add_atom(element, pos);
            if let Some(atom) = mol.get_atom_mut(atom_id) {
                if let Some(ch_str) = node.attr("Charge") {
                    atom.charge = ch_str.parse::<i8>().unwrap_or(0);
                }
                if let Some(h_str) = node.attr("NumHydrogens") {
                    atom.explicit_hydrogens = h_str.parse::<u8>().ok();
                }
                atom.custom_label = custom_label;
                let highlight_col = lookup_color(node.attr("highlightColor"), color_table);
                let color_col = lookup_color(node.attr("color"), color_table);
                atom.color = highlight_col.or(color_col).or(label_color);
                atom.label_pos = label_pos;
                atom.label_alignment = label_alignment;
                atom.label_runs = label_runs;
                atom.label_bounding_box = label_bounding_box;
                atom.node_type = node.attr("NodeType").map(|s| s.to_string());
                atom.external_connection_num = node
                    .attr("ExternalConnectionNum")
                    .and_then(|s| s.parse::<u8>().ok());
            }
            id_map.insert(old_id, atom_id);

            // Any <fragment> inside an <n> is an internal exploded definition:
            // Traverse its children with in_contracted_n = true so they are hidden.
            for child in &node.children {
                traverse_elements(
                    child,
                    mol,
                    color_table,
                    font_table,
                    true,
                    current_offset,
                    id_map,
                    bond_map,
                    next_arrow_id,
                    next_shape_id,
                    next_text_id,
                    next_bracket_id,
                );
            }
        }
        "b" => {
            if in_contracted_n {
                return;
            }
            let old_id = node
                .attr("id")
                .and_then(|s| s.parse::<usize>().ok())
                .unwrap_or(0);
            let src_old = node
                .attr("B")
                .and_then(|s| s.parse::<usize>().ok())
                .unwrap_or(0);
            let tgt_old = node
                .attr("E")
                .and_then(|s| s.parse::<usize>().ok())
                .unwrap_or(0);
            if let (Some(&src), Some(&tgt)) = (id_map.get(&src_old), id_map.get(&tgt_old)) {
                if old_id != 0 {
                    bond_map.insert(old_id, (src, tgt));
                }
                let display = node.attr("Display").unwrap_or("");
                let order = node.attr("Order").unwrap_or("1");
                let (bond_type, swap_endpoints) = match display {
                    "WedgedSolidBegin" | "WedgeBegin" => (BondType::Wedge, false),
                    "WedgedSolidEnd" | "WedgeEnd" => (BondType::Wedge, true),
                    "WedgedHashBegin" | "HashBegin" => (BondType::Hash, false),
                    "WedgedHashEnd" | "HashEnd" => (BondType::Hash, true),
                    _ => match order {
                        "2" => (BondType::Double, false),
                        "3" => (BondType::Triple, false),
                        "1.5" | "4" => (BondType::Aromatic, false),
                        _ if display.contains("Dash") => (BondType::Aromatic, false),
                        _ => (BondType::Single, false),
                    },
                };
                let (b_src, b_tgt) = if swap_endpoints {
                    (tgt, src)
                } else {
                    (src, tgt)
                };
                if let Some(bond_id) = mol.add_bond(b_src, b_tgt, bond_type) {
                    if let Some(bond) = mol.get_bond_mut(bond_id) {
                        let highlight_col = lookup_color(node.attr("highlightColor"), color_table);
                        let color_col = lookup_color(node.attr("color"), color_table);
                        bond.color = highlight_col.or(color_col);
                        bond.double_position = node.attr("DoublePosition").map(|s| s.to_string());
                    }
                }
            }
        }
        "arrow" => {
            if in_contracted_n {
                return;
            }
            let tail_str = node.attr("Tail3D").unwrap_or("0 0 0");
            let head_str = node.attr("Head3D").unwrap_or("0 0 0");
            let start_raw = parse_3d_point(tail_str);
            let end_raw = parse_3d_point(head_str);
            let start_pos = [
                start_raw[0] + current_offset[0],
                start_raw[1] + current_offset[1],
            ];
            let end_pos = [
                end_raw[0] + current_offset[0],
                end_raw[1] + current_offset[1],
            ];
            let arrow_type = if node.attr("AngularSize").is_some() {
                "curved".to_string()
            } else if node.attr("ArrowheadHead") == Some("HalfLeft")
                || node.attr("ArrowheadHead") == Some("HalfRight")
            {
                "curved_half".to_string()
            } else if node.attr("ArrowType") == Some("Resonance") {
                "resonance".to_string()
            } else if node.attr("ArrowType") == Some("Equilibrium") {
                "equilibrium".to_string()
            } else if node.attr("ArrowType") == Some("Retrosynthetic") {
                "retrosynthetic".to_string()
            } else {
                "reaction".to_string()
            };

            let arrowhead_start = node
                .attr("ArrowheadStart")
                .or_else(|| node.attr("ArrowheadTail"))
                .map(|s| s.to_string());
            let arrowhead_end = node.attr("ArrowheadHead").map(|s| s.to_string());
            let fill_style = node.attr("ArrowheadType").map(|s| s.to_string());
            let color = lookup_color(node.attr("color"), color_table);

            let line_width = node.attr("LineWidth").and_then(|v| v.parse::<f32>().ok());
            let head_size = node
                .attr("HeadSize")
                .and_then(|v| v.parse::<f32>().ok())
                .map(|w| w / 100.0);
            let head_center_size = node
                .attr("HeadCenterSize")
                .or_else(|| node.attr("ArrowheadCenterSize"))
                .and_then(|v| v.parse::<f32>().ok())
                .map(|w| w / 100.0);
            let head_width = node
                .attr("HeadWidth")
                .or_else(|| node.attr("ArrowheadWidth"))
                .and_then(|v| v.parse::<f32>().ok())
                .map(|w| w / 100.0);

            let id = *next_arrow_id;
            *next_arrow_id += 1;
            mol.arrows.push(ReactionArrow {
                id,
                start_pos,
                end_pos,
                arrow_type,
                stroke_style: None,
                arrowhead_start,
                arrowhead_end,
                fill_style,
                color,
                line_width,
                head_size,
                head_center_size,
                head_width,
            });
        }
        "t" => {
            if in_contracted_n {
                return;
            }
            let text = node.collect_all_text();
            let trimmed = text.trim();
            if trimmed.is_empty() {
                return;
            }

            let justification = node
                .attr("Justification")
                .or_else(|| node.attr("CaptionJustification"))
                .or_else(|| node.attr("LabelJustification"))
                .unwrap_or("Left");
            let alignment = match justification.to_lowercase().as_str() {
                "center" => "center",
                "right" => "right",
                _ => "left",
            };

            let pos = if let Some(p_str) = node.attr("p") {
                let p = parse_2d_point(p_str);
                [p[0] + current_offset[0], p[1] + current_offset[1]]
            } else if let Some(bb_str) = node.attr("BoundingBox") {
                let bb = parse_bbox(bb_str);
                let min_x = bb[0].min(bb[2]) + current_offset[0];
                let max_x = bb[0].max(bb[2]) + current_offset[0];
                let min_y = bb[1].min(bb[3]) + current_offset[1];
                let max_y = bb[1].max(bb[3]) + current_offset[1];
                let baseline = max_y - (max_y - min_y) * 0.2;
                if alignment == "center" {
                    [(min_x + max_x) * 0.5, baseline]
                } else if alignment == "right" {
                    [max_x, baseline]
                } else {
                    [min_x, baseline]
                }
            } else {
                [current_offset[0], current_offset[1]]
            };

            let mut font_family = None;
            let mut font_size = None;
            let mut bold = None;
            let mut italic = None;
            let mut text_color = lookup_color(node.attr("color"), color_table);

            for child in &node.children {
                if child.tag == "s" {
                    if let Some(fid) = child.attr("font") {
                        if let Some(fname) = font_table.get(fid) {
                            font_family = Some(fname.clone());
                        }
                    }
                    if let Some(sz_str) = child.attr("size") {
                        if let Ok(sz) = sz_str.parse::<f32>() {
                            if font_size.is_none() {
                                font_size = Some(sz);
                            }
                        }
                    }
                    if let Some(face_str) = child.attr("face") {
                        if let Ok(face) = face_str.parse::<u32>() {
                            if face & 1 != 0 {
                                bold = Some(true);
                            }
                            if face & 2 != 0 {
                                italic = Some(true);
                            }
                        }
                    }
                    if text_color.is_none() {
                        text_color = lookup_color(child.attr("color"), color_table);
                    }
                }
            }

            let id = *next_text_id;
            *next_text_id += 1;
            let bounding_box = node.attr("BoundingBox").map(|bb_str| {
                let bb = parse_bbox(bb_str);
                [
                    bb[0].min(bb[2]) + current_offset[0],
                    bb[1].min(bb[3]) + current_offset[1],
                    bb[0].max(bb[2]) + current_offset[0],
                    bb[1].max(bb[3]) + current_offset[1],
                ]
            });
            let rotation_angle = node
                .attr("RotationAngle")
                .and_then(|ra_str| ra_str.parse::<f32>().ok().map(|ra| ra / 65536.0));
            let runs = parse_text_runs(node, font_table, color_table);
            let runs_opt = if runs.is_empty() { None } else { Some(runs) };
            mol.texts.push(TextAnnotation {
                id,
                pos,
                text: text.to_string(),
                format: Some("plain".to_string()),
                font_family: font_family.or_else(|| Some("Arial".to_string())),
                font_size,
                bold,
                italic,
                color: text_color,
                alignment: Some(alignment.to_string()),
                bounding_box,
                rotation_angle,
                runs: runs_opt,
            });
        }
        "graphic" => {
            if in_contracted_n || node.attr("SupersededBy").is_some() {
                return;
            }

            let graphic_type = node.attr("GraphicType").unwrap_or("Rectangle");
            let (min_x, max_x, min_y, max_y) = if (graphic_type == "Orbital"
                || graphic_type == "Oval")
                && node.attr("Center3D").is_some()
                && node.attr("MajorAxisEnd3D").is_some()
            {
                let c = parse_3d_point(
                    node.attr("Center3D")
                        .expect("Center3D guaranteed by is_some"),
                );
                let maj = parse_3d_point(
                    node.attr("MajorAxisEnd3D")
                        .expect("MajorAxisEnd3D guaranteed by is_some"),
                );
                let rx = (maj[0] - c[0]).abs().max((maj[1] - c[1]).abs());
                let ry = if let Some(min_str) = node.attr("MinorAxisEnd3D") {
                    let min_pt = parse_3d_point(min_str);
                    (min_pt[0] - c[0]).abs().max((min_pt[1] - c[1]).abs())
                } else {
                    rx
                };
                let cx = c[0] + current_offset[0];
                let cy = c[1] + current_offset[1];
                (cx - rx, cx + rx, cy - ry, cy + ry)
            } else {
                let bb_str = node.attr("BoundingBox").unwrap_or("0 0 0 0");
                let bb = parse_bbox(bb_str);
                (
                    bb[0].min(bb[2]) + current_offset[0],
                    bb[0].max(bb[2]) + current_offset[0],
                    bb[1].min(bb[3]) + current_offset[1],
                    bb[1].max(bb[3]) + current_offset[1],
                )
            };

            if graphic_type == "Bracket" {
                let id = *next_bracket_id;
                *next_bracket_id += 1;
                mol.brackets.push(DrawingBracket {
                    id,
                    start_pos: [min_x, min_y],
                    end_pos: [max_x, max_y],
                    bracket_type: "square".to_string(),
                    subscript: None,
                    usage: None,
                    repeat_pattern: None,
                    flip_type: None,
                    color: lookup_color(node.attr("color"), color_table),
                });
            } else {
                let shape_type = match graphic_type {
                    "Oval" | "Orbital" => "oval",
                    "Line" => "line",
                    _ => "rectangle",
                };
                let col = lookup_color(node.attr("color"), color_table);
                let rect_type = node.attr("RectangleType").unwrap_or("");
                let oval_type = node.attr("OvalType").unwrap_or("");
                let _fade_pct = node.attr("FadePercent").and_then(|v| v.parse::<f32>().ok());
                let is_shaded = rect_type.contains("Shaded")
                    || oval_type.contains("Shaded")
                    || node.attr("FillType") == Some("Shaded");
                let is_solid = rect_type.contains("Filled")
                    || oval_type.contains("Filled")
                    || node.attr("FillType") == Some("Solid");

                let corner_radius = node
                    .attr("CornerRadius")
                    .and_then(|s| s.parse::<f32>().ok())
                    .map(|r| r / 100.0)
                    .or_else(|| {
                        if rect_type.contains("RoundEdge") {
                            Some(6.0)
                        } else {
                            None
                        }
                    });

                let (stroke_color, fill_color, fill_type) = if is_shaded {
                    let base_c = col.clone().unwrap_or_else(|| "#b8ddff".to_string());
                    (None, Some(base_c), Some("shaded".to_string()))
                } else if is_solid {
                    (col.clone(), col, Some("solid".to_string()))
                } else {
                    (col.or_else(|| Some("#000000".to_string())), None, None)
                };

                let id = node
                    .attr("id")
                    .and_then(|v| v.parse::<usize>().ok())
                    .unwrap_or_else(|| {
                        let i = *next_shape_id;
                        *next_shape_id += 1;
                        i
                    });
                mol.shapes.push(DrawingShape {
                    id,
                    shape_type: shape_type.to_string(),
                    start_pos: [min_x, min_y],
                    end_pos: [max_x, max_y],
                    stroke_color,
                    fill_color,
                    line_width: Some(1.5),
                    line_style: Some("solid".to_string()),
                    svg_path: None,
                    z_order: node.attr("Z").and_then(|v| v.parse::<i32>().ok()),
                    corner_radius,
                    fill_type,
                });
            }
        }
        "curve" => {
            if in_contracted_n || node.attr("SupersededBy").is_some() {
                return;
            }
            let pts_str = node.attr("CurvePoints").unwrap_or("");
            let fill_type = node.attr("FillType").unwrap_or("None");
            let is_shaded = fill_type == "Shaded";
            let is_solid = fill_type == "Solid";
            let c_type = node.attr("CurveType").unwrap_or("");
            let closed = node.attr("Closed") == Some("yes")
                || is_solid
                || is_shaded
                || c_type == "128"
                || c_type == "129"
                || c_type == "257";
            if let Some((svg_d, min_pt, max_pt)) =
                curve_to_svg_path(pts_str, closed, current_offset)
            {
                let col = lookup_color(node.attr("color"), color_table);
                let fade_pct = node.attr("FadePercent").and_then(|v| v.parse::<f32>().ok());

                let (stroke_color, fill_color) = if is_shaded {
                    let base_c = col.clone().unwrap_or_else(|| "#000000".to_string());
                    let faded = fade_color(&base_c, fade_pct);
                    (col.or_else(|| Some("#000000".to_string())), Some(faded))
                } else if is_solid {
                    (col.clone(), col)
                } else {
                    (col.or_else(|| Some("#000000".to_string())), None)
                };

                let line_w = node
                    .attr("LineHeight")
                    .or_else(|| node.attr("LineWidth"))
                    .and_then(|v| v.parse::<f32>().ok())
                    .unwrap_or(0.6);
                let id = node
                    .attr("id")
                    .and_then(|v| v.parse::<usize>().ok())
                    .unwrap_or_else(|| {
                        let i = *next_shape_id;
                        *next_shape_id += 1;
                        i
                    });
                mol.shapes.push(DrawingShape {
                    id,
                    shape_type: "path".to_string(),
                    start_pos: min_pt,
                    end_pos: max_pt,
                    stroke_color,
                    fill_color,
                    line_width: Some(line_w),
                    line_style: Some("solid".to_string()),
                    svg_path: Some(svg_d),
                    z_order: node.attr("Z").and_then(|v| v.parse::<i32>().ok()),
                    corner_radius: None,
                    fill_type: if is_shaded {
                        Some("shaded".to_string())
                    } else if is_solid {
                        Some("solid".to_string())
                    } else {
                        None
                    },
                });
            }
        }
        "bioshape" => {
            if in_contracted_n || node.attr("SupersededBy").is_some() {
                return;
            }
            parse_bioshape(node, color_table, current_offset, next_shape_id, mol);
        }
        "table" => {
            if in_contracted_n || node.attr("SupersededBy").is_some() {
                return;
            }
            parse_table(
                node,
                mol,
                color_table,
                current_offset,
                next_shape_id,
                |child, mol, offset, shape_id| {
                    traverse_elements(
                        child,
                        mol,
                        color_table,
                        font_table,
                        in_contracted_n,
                        offset,
                        id_map,
                        bond_map,
                        next_arrow_id,
                        shape_id,
                        next_text_id,
                        next_bracket_id,
                    );
                },
            );
        }
        "border" => {
            if in_contracted_n || node.attr("SupersededBy").is_some() {
                return;
            }
            parse_border(node, mol, color_table, current_offset, next_shape_id);
        }
        "ColoredMolecularArea" => {
            if in_contracted_n {
                return;
            }
            parse_colored_molecular_area(node, mol, color_table, bond_map, next_shape_id);
        }
        "embeddedobject" => {
            if in_contracted_n || node.attr("SupersededBy").is_some() {
                return;
            }
            parse_embedded_object(node, mol, current_offset);
        }
        "plasmidmap" => {
            if in_contracted_n {
                return;
            }
            let total_bp = node
                .attr("NumberBasePairs")
                .and_then(|v| v.parse::<f32>().ok())
                .unwrap_or(4400.0);
            let p_center = node.attr("p").map(parse_2d_point).unwrap_or([250.0, 250.0]);
            let center = [
                p_center[0] + current_offset[0],
                p_center[1] + current_offset[1],
            ];
            let default_r = node
                .attr("RingRadius")
                .and_then(|v| v.parse::<f32>().ok())
                .map(|rr| rr / 65536.0)
                .unwrap_or(100.0);

            for child in &node.children {
                if child.tag == "plasmidregion" && total_bp <= 10000.0 {
                    let s_bp = child
                        .attr("RegionStart")
                        .and_then(|v| v.parse::<f32>().ok())
                        .unwrap_or(0.0);
                    let e_bp = child
                        .attr("RegionEnd")
                        .and_then(|v| v.parse::<f32>().ok())
                        .unwrap_or(s_bp);
                    let shaft_pt = child
                        .attr("ArrowShaftSpacing")
                        .and_then(|v| v.parse::<f32>().ok())
                        .map(|s| s / 100.0)
                        .unwrap_or(6.0);
                    let head_size_pt = child
                        .attr("HeadSize")
                        .and_then(|v| v.parse::<f32>().ok())
                        .map(|s| s / 100.0 * 1.15)
                        .unwrap_or(7.0);
                    let head_width_pt = child
                        .attr("ArrowheadWidth")
                        .and_then(|v| v.parse::<f32>().ok())
                        .map(|s| s / 100.0 * 2.85)
                        .unwrap_or(4.0);
                    let has_tail = child.attr("ArrowheadTail") == Some("Full");
                    let has_head = child.attr("ArrowheadHead") == Some("Full");

                    let r = if let (Some(c_str), Some(m_str)) =
                        (child.attr("Center3D"), child.attr("MajorAxisEnd3D"))
                    {
                        let c = parse_3d_point(c_str);
                        let m = parse_3d_point(m_str);
                        (m[0] - c[0]).hypot(m[1] - c[1])
                    } else {
                        default_r
                    };

                    let c_pt = child
                        .attr("Center3D")
                        .map(parse_3d_point)
                        .map(|c| [c[0] + current_offset[0], c[1] + current_offset[1]])
                        .unwrap_or(center);

                    let explicit_angles = match (child.attr("Head3D"), child.attr("Tail3D")) {
                        (Some(h_str), Some(t_str)) => {
                            let h = parse_3d_point(h_str);
                            let t = parse_3d_point(t_str);
                            let a0 = (h[1] - c_pt[1]).atan2(h[0] - c_pt[0]);
                            let a1 = (t[1] - c_pt[1]).atan2(t[0] - c_pt[0]);
                            Some((a0, a1))
                        }
                        _ => None,
                    };

                    if let Some((svg_d, min_pt, max_pt)) = generate_plasmid_region_path(
                        c_pt[0],
                        c_pt[1],
                        r,
                        s_bp,
                        e_bp,
                        total_bp,
                        shaft_pt,
                        has_tail,
                        has_head,
                        head_size_pt,
                        head_width_pt,
                        explicit_angles,
                    ) {
                        let col = lookup_color(child.attr("color"), color_table);
                        let fade_pct = child
                            .attr("FadePercent")
                            .and_then(|v| v.parse::<f32>().ok());
                        let fill_color = col.as_ref().map(|base_c| fade_color(base_c, fade_pct));
                        let stroke_color = if has_tail || has_head {
                            col.or_else(|| Some("#000000".to_string()))
                        } else {
                            None
                        };

                        let id = *next_shape_id;
                        *next_shape_id += 1;
                        mol.shapes.push(DrawingShape {
                            id,
                            shape_type: "path".to_string(),
                            start_pos: min_pt,
                            end_pos: max_pt,
                            stroke_color,
                            fill_color,
                            line_width: Some(1.0),
                            line_style: Some("solid".to_string()),
                            svg_path: Some(svg_d),
                            z_order: child.attr("Z").and_then(|v| v.parse::<i32>().ok()),
                            corner_radius: None,
                            fill_type: Some("solid".to_string()),
                        });
                    }
                } else {
                    // Recurse into child elements (e.g. plasmidmarker containing t and curve, or graphic)
                    traverse_elements(
                        child,
                        mol,
                        color_table,
                        font_table,
                        in_contracted_n,
                        current_offset,
                        id_map,
                        bond_map,
                        next_arrow_id,
                        next_shape_id,
                        next_text_id,
                        next_bracket_id,
                    );
                }
            }
        }
        _ => {
            for child in &node.children {
                traverse_elements(
                    child,
                    mol,
                    color_table,
                    font_table,
                    in_contracted_n,
                    current_offset,
                    id_map,
                    bond_map,
                    next_arrow_id,
                    next_shape_id,
                    next_text_id,
                    next_bracket_id,
                );
            }
        }
    }
}
// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
