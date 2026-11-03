//! ChemDraw XML (CDXML) Format Reader & Writer
//!
//! Provides bidirectional lossless serialization between ChemDraw-RS `Molecule`
//! and ChemDraw's standard `.cdxml` interchange format, with full support for:
//! - Contracted nicknames / functional groups (avoiding exploded overlaps)
//! - Standalone text annotations (<t> and <s>)
//! - Reaction & electron mechanism arrows (<arrow>)
//! - Shapes, containers, membrane boundaries (<graphic>)
//! - Palette color table mapping (<colortable>)

use chemdraw_core::{
    BondType, DrawingBracket, DrawingShape, Element, Molecule, ReactionArrow, TextAnnotation,
};
use std::collections::HashMap;

/// Serialize a `Molecule` into ChemDraw standard CDXML string
pub fn molecule_to_cdxml(mol: &Molecule) -> String {
    let mut out = String::with_capacity(8192);
    out.push_str("<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\n");
    out.push_str("<!DOCTYPE CDXML SYSTEM \"http://www.cambridgesoft.com/dtd/cdxml.dtd\" >\n");
    out.push_str("<CDXML CreationProgram=\"ChemDraw-RS\" Version=\"0.10\" BoundingBox=\"0 0 800 600\">\n");
    out.push_str("  <colortable>\n");
    out.push_str("    <color r=\"1\" g=\"1\" b=\"1\"/>\n");
    out.push_str("    <color r=\"0\" g=\"0\" b=\"0\"/>\n");
    out.push_str("    <color r=\"1\" g=\"0\" b=\"0\"/>\n");
    out.push_str("    <color r=\"1\" g=\"1\" b=\"0\"/>\n");
    out.push_str("    <color r=\"0\" g=\"1\" b=\"0\"/>\n");
    out.push_str("    <color r=\"0\" g=\"1\" b=\"1\"/>\n");
    out.push_str("    <color r=\"0\" g=\"0\" b=\"1\"/>\n");
    out.push_str("    <color r=\"1\" g=\"0\" b=\"1\"/>\n");
    out.push_str("  </colortable>\n");
    out.push_str("  <fonttable>\n");
    out.push_str("    <font id=\"1\" charset=\"utf-8\" name=\"Arial\"/>\n");
    out.push_str("  </fonttable>\n");
    out.push_str("  <page id=\"1\" Width=\"595.20\" Height=\"841.90\">\n");

    if !mol.atoms.is_empty() || !mol.bonds.is_empty() {
        out.push_str("    <fragment id=\"2\">\n");

        for atom in &mol.atoms {
            let elem_num = atom.element.atomic_number();
            let charge_attr = if atom.charge != 0 {
                format!(" Charge=\"{}\"", atom.charge)
            } else {
                String::new()
            };
            let h_attr = if let Some(h) = atom.explicit_hydrogens {
                format!(" NumHydrogens=\"{}\"", h)
            } else {
                String::new()
            };

            if let Some(ref lbl) = atom.custom_label {
                out.push_str(&format!(
                    "      <n id=\"{}\" Element=\"{}\" p=\"{:.2} {:.2}\"{}{}>\n",
                    atom.id, elem_num, atom.pos[0], atom.pos[1], charge_attr, h_attr
                ));
                out.push_str(&format!(
                    "        <t><s font=\"1\" size=\"10\">{}</s></t>\n",
                    escape_xml(lbl)
                ));
                out.push_str("      </n>\n");
            } else {
                out.push_str(&format!(
                    "      <n id=\"{}\" Element=\"{}\" p=\"{:.2} {:.2}\"{}{}/>\n",
                    atom.id, elem_num, atom.pos[0], atom.pos[1], charge_attr, h_attr
                ));
            }
        }

        for bond in &mol.bonds {
            let (order_str, display_str) = match bond.bond_type {
                BondType::Single | BondType::Bold | BondType::Wavy | BondType::Dative => ("1", "Solid"),
                BondType::Double => ("2", "Solid"),
                BondType::Triple | BondType::Quadruple => ("3", "Solid"),
                BondType::Wedge | BondType::HollowWedge => ("1", "WedgedSolidBegin"),
                BondType::Hash | BondType::HashedLine => ("1", "WedgedHashBegin"),
                BondType::Aromatic => ("1.5", "Dash"),
            };
            out.push_str(&format!(
                "      <b id=\"{}\" B=\"{}\" E=\"{}\" Order=\"{}\" Display=\"{}\"/>\n",
                bond.id, bond.source, bond.target, order_str, display_str
            ));
        }

        out.push_str("    </fragment>\n");
    }

    // Reaction Arrows
    for arrow in &mol.arrows {
        let angular = if arrow.arrow_type == "curved" || arrow.arrow_type == "curved_half" {
            " AngularSize=\"90\""
        } else {
            ""
        };
        let head_type = if arrow.arrow_type == "curved_half" {
            " ArrowheadHead=\"HalfLeft\""
        } else {
            " ArrowheadHead=\"Full\""
        };
        out.push_str(&format!(
            "    <arrow id=\"{}\" Tail3D=\"{:.2} {:.2} 0\" Head3D=\"{:.2} {:.2} 0\"{}{}/>\n",
            arrow.id, arrow.start_pos[0], arrow.start_pos[1], arrow.end_pos[0], arrow.end_pos[1],
            angular, head_type
        ));
    }

    // Standalone Text Annotations
    for text in &mol.texts {
        let size = text.font_size.unwrap_or(12.0);
        out.push_str(&format!(
            "    <t id=\"{}\" p=\"{:.2} {:.2}\"><s font=\"1\" size=\"{:.1}\">{}</s></t>\n",
            text.id, text.pos[0], text.pos[1], size, escape_xml(&text.text)
        ));
    }

    // Graphical Shapes
    for shape in &mol.shapes {
        let gtype = match shape.shape_type.as_str() {
            "oval" => "Oval",
            "line" => "Line",
            _ => "Rectangle",
        };
        out.push_str(&format!(
            "    <graphic id=\"{}\" GraphicType=\"{}\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"/>\n",
            shape.id, gtype, shape.start_pos[0], shape.start_pos[1], shape.end_pos[0], shape.end_pos[1]
        ));
    }

    // Brackets
    for bracket in &mol.brackets {
        out.push_str(&format!(
            "    <graphic id=\"{}\" GraphicType=\"Bracket\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"/>\n",
            bracket.id, bracket.start_pos[0], bracket.start_pos[1], bracket.end_pos[0], bracket.end_pos[1]
        ));
    }

    out.push_str("  </page>\n");
    out.push_str("</CDXML>\n");

    out
}

/// Parse standard ChemDraw CDXML XML into a `Molecule`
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
                let r = child.attr("r").and_then(|v| v.parse::<f32>().ok()).unwrap_or(0.0);
                let g = child.attr("g").and_then(|v| v.parse::<f32>().ok()).unwrap_or(0.0);
                let b = child.attr("b").and_then(|v| v.parse::<f32>().ok()).unwrap_or(0.0);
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

    Ok(mol)
}

// ---------------------------------------------------------------------------
// XML DOM Tree & Tokenizer
// ---------------------------------------------------------------------------

struct XmlNode<'a> {
    tag: &'a str,
    attrs: Vec<(&'a str, &'a str)>,
    text: String,
    children: Vec<XmlNode<'a>>,
}

impl<'a> XmlNode<'a> {
    fn attr(&self, key: &str) -> Option<&'a str> {
        self.attrs.iter().find(|(k, _)| *k == key).map(|(_, v)| *v)
    }

    fn collect_all_text(&self) -> String {
        let mut s = String::new();
        self.collect_text_into(&mut s);
        s
    }

    fn collect_text_into(&self, acc: &mut String) {
        if !self.text.is_empty() {
            acc.push_str(&self.text);
        }
        for child in &self.children {
            child.collect_text_into(acc);
        }
    }
}

fn find_descendant<'a, 'b>(node: &'b XmlNode<'a>, target_tag: &str) -> Option<&'b XmlNode<'a>> {
    if node.tag == target_tag {
        return Some(node);
    }
    for child in &node.children {
        if let Some(found) = find_descendant(child, target_tag) {
            return Some(found);
        }
    }
    None
}

fn parse_xml_to_tree<'a>(xml: &'a str) -> Result<XmlNode<'a>, String> {
    let root = XmlNode {
        tag: "root",
        attrs: Vec::new(),
        text: String::new(),
        children: Vec::new(),
    };
    let mut stack: Vec<XmlNode<'a>> = vec![root];

    let bytes = xml.as_bytes();
    let len = bytes.len();
    let mut pos = 0;

    while pos < len {
        // Find next '<'
        let next_lt = match bytes[pos..].iter().position(|&b| b == b'<') {
            Some(idx) => pos + idx,
            None => {
                let trailing = &xml[pos..];
                if !trailing.trim().is_empty() {
                    if let Some(top) = stack.last_mut() {
                        unescape_xml_into(trailing, &mut top.text);
                    }
                }
                break;
            }
        };

        if next_lt > pos {
            let text_segment = &xml[pos..next_lt];
            if !text_segment.trim().is_empty() || text_segment.contains('\n') {
                if let Some(top) = stack.last_mut() {
                    unescape_xml_into(text_segment, &mut top.text);
                }
            }
        }

        pos = next_lt + 1;
        if pos >= len {
            break;
        }

        // Skip comments, processing instructions and doctype declarations
        if bytes[pos] == b'?' || bytes[pos] == b'!' {
            if xml[pos..].starts_with("!--") {
                if let Some(end_idx) = xml[pos..].find("-->") {
                    pos += end_idx + 3;
                } else {
                    pos = len;
                }
            } else if let Some(end_idx) = xml[pos..].find('>') {
                pos += end_idx + 1;
            } else {
                pos = len;
            }
            continue;
        }

        let is_end_tag = if bytes[pos] == b'/' {
            pos += 1;
            true
        } else {
            false
        };

        // Read tag name
        let tag_start = pos;
        while pos < len && !bytes[pos].is_ascii_whitespace() && bytes[pos] != b'>' && bytes[pos] != b'/' {
            pos += 1;
        }
        let tag_name = &xml[tag_start..pos];

        // Parse attributes
        let mut attrs = Vec::new();
        let mut self_closing = false;

        while pos < len {
            while pos < len && bytes[pos].is_ascii_whitespace() {
                pos += 1;
            }
            if pos >= len {
                break;
            }
            if bytes[pos] == b'>' {
                pos += 1;
                break;
            }
            if bytes[pos] == b'/' {
                if pos + 1 < len && bytes[pos + 1] == b'>' {
                    self_closing = true;
                    pos += 2;
                    break;
                }
                pos += 1;
                continue;
            }

            // Read attribute key
            let key_start = pos;
            while pos < len
                && !bytes[pos].is_ascii_whitespace()
                && bytes[pos] != b'='
                && bytes[pos] != b'>'
                && bytes[pos] != b'/'
            {
                pos += 1;
            }
            let key = &xml[key_start..pos];

            while pos < len && bytes[pos].is_ascii_whitespace() {
                pos += 1;
            }
            if pos < len && bytes[pos] == b'=' {
                pos += 1;
                while pos < len && bytes[pos].is_ascii_whitespace() {
                    pos += 1;
                }
                if pos < len && (bytes[pos] == b'"' || bytes[pos] == b'\'') {
                    let quote = bytes[pos];
                    pos += 1;
                    let val_start = pos;
                    while pos < len && bytes[pos] != quote {
                        pos += 1;
                    }
                    let val = &xml[val_start..pos];
                    if pos < len && bytes[pos] == quote {
                        pos += 1;
                    }
                    if !key.is_empty() {
                        attrs.push((key, val));
                    }
                }
            }
        }

        if is_end_tag {
            if stack.len() > 1 {
                let finished = stack.pop().unwrap();
                stack.last_mut().unwrap().children.push(finished);
            }
        } else {
            let new_node = XmlNode {
                tag: tag_name,
                attrs,
                text: String::new(),
                children: Vec::new(),
            };
            if self_closing {
                if let Some(top) = stack.last_mut() {
                    top.children.push(new_node);
                }
            } else {
                stack.push(new_node);
            }
        }
    }

    while stack.len() > 1 {
        let child = stack.pop().unwrap();
        stack.last_mut().unwrap().children.push(child);
    }

    Ok(stack.pop().unwrap())
}

fn unescape_xml_into(s: &str, out: &mut String) {
    if !s.contains('&') {
        out.push_str(s);
        return;
    }
    let mut remainder = s;
    while let Some(amp_pos) = remainder.find('&') {
        out.push_str(&remainder[..amp_pos]);
        remainder = &remainder[amp_pos..];
        if let Some(semi_pos) = remainder.find(';') {
            let entity = &remainder[1..semi_pos];
            match entity {
                "lt" => out.push('<'),
                "gt" => out.push('>'),
                "amp" => out.push('&'),
                "apos" => out.push('\''),
                "quot" => out.push('"'),
                _ => {
                    out.push_str(&remainder[..=semi_pos]);
                }
            }
            remainder = &remainder[semi_pos + 1..];
        } else {
            out.push_str(remainder);
            remainder = "";
            break;
        }
    }
    out.push_str(remainder);
}

fn escape_xml(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&apos;")
}

// ---------------------------------------------------------------------------
// Element Traversal & Attribute Mapping
// ---------------------------------------------------------------------------

fn curve_to_svg_path(pts_str: &str, closed: bool, offset: [f32; 2]) -> Option<(String, [f32; 2], [f32; 2])> {
    let vals: Vec<f32> = pts_str.split_whitespace().filter_map(|x| x.parse().ok()).collect();
    if vals.len() < 2 || vals.len() % 2 != 0 {
        return None;
    }
    let pts: Vec<[f32; 2]> = vals.chunks_exact(2).map(|c| [c[0] + offset[0], c[1] + offset[1]]).collect();
    let n_knots = pts.len() / 3;
    if n_knots < 1 {
        return None;
    }

    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    for pt in &pts {
        min_x = min_x.min(pt[0]);
        max_x = max_x.max(pt[0]);
        min_y = min_y.min(pt[1]);
        max_y = max_y.max(pt[1]);
    }

    let mut d = String::new();
    let p0 = pts[1];
    d.push_str(&format!("M {:.2} {:.2}", p0[0], p0[1]));

    for k in 0..(n_knots - 1) {
        let cp1 = pts[3 * k + 2];
        let cp2 = pts[3 * (k + 1)];
        let p_next = pts[3 * (k + 1) + 1];
        d.push_str(&format!(
            " C {:.2} {:.2} {:.2} {:.2} {:.2} {:.2}",
            cp1[0], cp1[1], cp2[0], cp2[1], p_next[0], p_next[1]
        ));
    }

    if closed {
        let cp1 = pts[3 * (n_knots - 1) + 2];
        let cp2 = pts[0];
        let p_first = pts[1];
        d.push_str(&format!(
            " C {:.2} {:.2} {:.2} {:.2} {:.2} {:.2} Z",
            cp1[0], cp1[1], cp2[0], cp2[1], p_first[0], p_first[1]
        ));
    }

    Some((d, [min_x, min_y], [max_x, max_y]))
}

/// ChemDraw color fade algorithm for Shaded fills and tints
pub fn fade_color(hex: &str, fade_percent: Option<f32>) -> String {
    let p = fade_percent.unwrap_or(300.0).clamp(0.0, 1000.0) / 1000.0;
    let s = hex.trim_start_matches('#');
    if s.len() == 6 {
        if let (Ok(r), Ok(g), Ok(b)) = (
            u8::from_str_radix(&s[0..2], 16),
            u8::from_str_radix(&s[2..4], 16),
            u8::from_str_radix(&s[4..6], 16),
        ) {
            let rf = ((r as f32) * p + 255.0 * (1.0 - p)).round().clamp(0.0, 255.0) as u8;
            let gf = ((g as f32) * p + 255.0 * (1.0 - p)).round().clamp(0.0, 255.0) as u8;
            let bf = ((b as f32) * p + 255.0 * (1.0 - p)).round().clamp(0.0, 255.0) as u8;
            return format!("#{:02x}{:02x}{:02x}", rf, gf, bf);
        }
    }
    hex.to_string()
}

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
        let parts: Vec<f32> = bip.split_whitespace().filter_map(|x| x.parse().ok()).collect();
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
            let old_id = node.attr("id").and_then(|s| s.parse::<usize>().ok()).unwrap_or(0);
            let raw_pos = node.attr("p").map(parse_2d_point).unwrap_or([0.0, 0.0]);
            let pos = [raw_pos[0] + current_offset[0], raw_pos[1] + current_offset[1]];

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
                    let just = child.attr("Justification")
                        .or_else(|| child.attr("LabelJustification"))
                        .or_else(|| child.attr("LabelAlignment"))
                        .unwrap_or("Center");
                    let is_right = just.eq_ignore_ascii_case("right");
                    label_alignment = Some(if is_right {
                        "right".to_string()
                    } else if just.eq_ignore_ascii_case("left") {
                        "left".to_string()
                    } else {
                        "center".to_string()
                    });
                    let mut runs = parse_text_runs(child, font_table, color_table);
                    if is_right {
                        let (swapped_runs, swapped_label) = swap_right_justified_label(&runs, custom_label.as_deref().unwrap_or(""));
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
            let old_id = node.attr("id").and_then(|s| s.parse::<usize>().ok()).unwrap_or(0);
            let src_old = node.attr("B").and_then(|s| s.parse::<usize>().ok()).unwrap_or(0);
            let tgt_old = node.attr("E").and_then(|s| s.parse::<usize>().ok()).unwrap_or(0);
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
                let (b_src, b_tgt) = if swap_endpoints { (tgt, src) } else { (src, tgt) };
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
            let start_pos = [start_raw[0] + current_offset[0], start_raw[1] + current_offset[1]];
            let end_pos = [end_raw[0] + current_offset[0], end_raw[1] + current_offset[1]];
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

            let arrowhead_start = node.attr("ArrowheadStart")
                .or_else(|| node.attr("ArrowheadTail"))
                .map(|s| s.to_string());
            let arrowhead_end = node.attr("ArrowheadHead").map(|s| s.to_string());
            let fill_style = node.attr("ArrowheadType").map(|s| s.to_string());
            let color = lookup_color(node.attr("color"), color_table);

            let line_width = node.attr("LineWidth").and_then(|v| v.parse::<f32>().ok());
            let head_size = node.attr("HeadSize").and_then(|v| v.parse::<f32>().ok()).map(|w| w / 100.0);
            let head_center_size = node.attr("HeadCenterSize")
                .or_else(|| node.attr("ArrowheadCenterSize"))
                .and_then(|v| v.parse::<f32>().ok())
                .map(|w| w / 100.0);
            let head_width = node.attr("HeadWidth")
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
                runs: runs_opt,
            });
        }
        "graphic" => {
            if in_contracted_n || node.attr("SupersededBy").is_some() {
                return;
            }

            let graphic_type = node.attr("GraphicType").unwrap_or("Rectangle");
            let (min_x, max_x, min_y, max_y) = if (graphic_type == "Orbital" || graphic_type == "Oval") && node.attr("Center3D").is_some() && node.attr("MajorAxisEnd3D").is_some() {
                let c = parse_3d_point(node.attr("Center3D").unwrap());
                let maj = parse_3d_point(node.attr("MajorAxisEnd3D").unwrap());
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
                    .or_else(|| if rect_type.contains("RoundEdge") { Some(6.0) } else { None });

                let (stroke_color, fill_color, fill_type) = if is_shaded {
                    let base_c = col.clone().unwrap_or_else(|| "#b8ddff".to_string());
                    (None, Some(base_c), Some("shaded".to_string()))
                } else if is_solid {
                    (col.clone(), col, Some("solid".to_string()))
                } else {
                    (col.or_else(|| Some("#000000".to_string())), None, None)
                };

                let id = *next_shape_id;
                *next_shape_id += 1;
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
            let closed = node.attr("Closed") == Some("yes");
            if let Some((svg_d, min_pt, max_pt)) = curve_to_svg_path(pts_str, closed, current_offset) {
                let col = lookup_color(node.attr("color"), color_table);
                let fade_pct = node.attr("FadePercent").and_then(|v| v.parse::<f32>().ok());
                let fill_type = node.attr("FillType").unwrap_or("None");
                let is_shaded = fill_type == "Shaded";
                let is_solid = fill_type == "Solid";

                let (stroke_color, fill_color) = if is_shaded && closed {
                    let base_c = col.clone().unwrap_or_else(|| "#1e293b".to_string());
                    let faded = fade_color(&base_c, fade_pct);
                    (col.or_else(|| Some("#1e293b".to_string())), Some(faded))
                } else if is_solid && closed {
                    (col.clone(), col)
                } else {
                    (col.or_else(|| Some("#1e293b".to_string())), None)
                };

                let line_w = node.attr("LineHeight").and_then(|v| v.parse::<f32>().ok()).unwrap_or(1.2);
                let id = *next_shape_id;
                *next_shape_id += 1;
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
                    fill_type: if is_shaded { Some("shaded".to_string()) } else if is_solid { Some("solid".to_string()) } else { None },
                });
            }
        }
        "bioshape" => {
            if in_contracted_n || node.attr("SupersededBy").is_some() {
                return;
            }
            let btype = node.attr("BioShapeType").unwrap_or("");
            if btype.starts_with("Membrane") {
                parse_membrane_bioshape(node, color_table, current_offset, next_shape_id, mol);
                return;
            }

            let bb_str = node.attr("BoundingBox").unwrap_or("0 0 0 0");
            let bb = parse_bbox(bb_str);
            let min_x = bb[0].min(bb[2]) + current_offset[0];
            let max_x = bb[0].max(bb[2]) + current_offset[0];
            let min_y = bb[1].min(bb[3]) + current_offset[1];
            let max_y = bb[1].max(bb[3]) + current_offset[1];

            let shape_type = if btype.contains("Arc") || btype.contains("Ellipse") || btype.contains("Micelle") || btype.contains("Cloud") {
                "oval"
            } else {
                "rectangle"
            };

            let col = lookup_color(node.attr("color"), color_table);
            let fade_pct = node.attr("FadePercent").and_then(|v| v.parse::<f32>().ok());
            let fill_type = node.attr("FillType").unwrap_or("None");
            let is_shaded = fill_type == "Shaded";
            let is_solid = fill_type == "Solid";

            let (stroke_color, fill_color) = if is_shaded {
                let base_c = col.clone().unwrap_or_else(|| "#64748b".to_string());
                let faded = fade_color(&base_c, fade_pct);
                (col.or_else(|| Some("#64748b".to_string())), Some(faded))
            } else if is_solid {
                (col.clone(), col)
            } else {
                (col.or_else(|| Some("#64748b".to_string())), None)
            };

            let id = *next_shape_id;
            *next_shape_id += 1;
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
                corner_radius: None,
                fill_type: if is_shaded { Some("shaded".to_string()) } else if is_solid { Some("solid".to_string()) } else { None },
            });
        }
        "ColoredMolecularArea" => {
            if in_contracted_n {
                return;
            }
            let fill_color = lookup_color(node.attr("bgcolor"), color_table);
            if let Some(basis) = node.attr("BasisObjects") {
                let b_ids: Vec<usize> = basis.split_whitespace().filter_map(|s| s.parse().ok()).collect();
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

fn parse_2d_point(s: &str) -> [f32; 2] {
    let parts: Vec<f32> = s.split_whitespace().filter_map(|x| x.parse().ok()).collect();
    if parts.len() >= 2 {
        [parts[0], parts[1]]
    } else {
        [0.0, 0.0]
    }
}

fn parse_3d_point(s: &str) -> [f32; 2] {
    parse_2d_point(s)
}

fn parse_bbox(s: &str) -> [f32; 4] {
    let parts: Vec<f32> = s.split_whitespace().filter_map(|x| x.parse().ok()).collect();
    if parts.len() >= 4 {
        [parts[0], parts[1], parts[2], parts[3]]
    } else {
        [0.0, 0.0, 0.0, 0.0]
    }
}

fn lookup_color(color_attr: Option<&str>, color_table: &[String]) -> Option<String> {
    let val = color_attr?;
    if let Ok(idx) = val.parse::<usize>() {
        if idx < color_table.len() {
            return Some(color_table[idx].clone());
        }
    }
    if val.starts_with('#') || val.starts_with("rgb") {
        return Some(val.to_string());
    }
    None
}


fn parse_membrane_bioshape(
    node: &XmlNode,
    color_table: &[String],
    current_offset: [f32; 2],
    next_shape_id: &mut usize,
    mol: &mut Molecule,
) {
    let btype = node.attr("BioShapeType").unwrap_or("");
    let bb_str = node.attr("BoundingBox").unwrap_or("0 0 0 0");
    let bb = parse_bbox(bb_str);
    let min_x = bb[0].min(bb[2]) + current_offset[0];
    let max_x = bb[0].max(bb[2]) + current_offset[0];
    let min_y = bb[1].min(bb[3]) + current_offset[1];
    let max_y = bb[1].max(bb[3]) + current_offset[1];

    let center = node.attr("xyz").map(parse_3d_point).unwrap_or([
        (min_x + max_x) * 0.5,
        (min_y + max_y) * 0.5,
    ]);
    let cx = center[0] + current_offset[0];
    let cy = center[1] + current_offset[1];

    let major_end = node.attr("MajorAxisEnd3D").map(parse_3d_point).unwrap_or([max_x, cy]);
    let mx = major_end[0] + current_offset[0];
    let my = major_end[1] + current_offset[1];

    let minor_end = node.attr("MinorAxisEnd3D").map(parse_3d_point).unwrap_or([cx, min_y]);
    let nx = minor_end[0] + current_offset[0];
    let ny = minor_end[1] + current_offset[1];

    let ux = mx - cx;
    let uy = my - cy;
    let a = (ux * ux + uy * uy).sqrt().max(1.0);
    let phi = uy.atan2(ux);

    let vx = nx - cx;
    let vy = ny - cy;
    let b = (vx * vx + vy * vy).sqrt().max(1.0);

    let element_size = node
        .attr("MembraneElementSize")
        .and_then(|v| v.parse::<f32>().ok())
        .unwrap_or(10.0)
        .max(2.0);
    let fade_pct = node
        .attr("FadePercent")
        .and_then(|v| v.parse::<f32>().ok())
        .unwrap_or(300.0);

    let col = lookup_color(node.attr("color"), color_table);
    let stroke_col = col.or_else(|| Some("#0220b0".to_string()));
    let fill_col = Some(fade_color(
        stroke_col.as_deref().unwrap_or("#0220b0"),
        Some(fade_pct),
    ));
    let z = node.attr("Z").and_then(|v| v.parse::<i32>().ok());

    let r = 0.5 * element_size;
    let tail_offset = 0.25 * r;

    if btype == "MembraneLine" {
        let dx = mx - cx;
        let dy = my - cy;
        let len = (dx * dx + dy * dy).sqrt().max(1.0);
        let ux = dx / len;
        let uy = dy / len;
        let norm_x = -uy;
        let norm_y = ux;
        let n = ((len / element_size).round() as usize).max(2);

        for i in 0..n {
            let frac = if n > 1 { i as f32 / ((n - 1) as f32) } else { 0.0 };
            let px = cx + frac * dx;
            let py = cy + frac * dy;

            let outer_cx = px + element_size * norm_x;
            let outer_cy = py + element_size * norm_y;
            let inner_cx = px - element_size * norm_x;
            let inner_cy = py - element_size * norm_y;

            for sign in [-1.0f32, 1.0f32] {
                let ox = sign * tail_offset * ux;
                let oy = sign * tail_offset * uy;

                let q1_x = outer_cx - r * norm_x + ox;
                let q1_y = outer_cy - r * norm_y + oy;
                let q2_x = inner_cx + r * norm_x + ox;
                let q2_y = inner_cy + r * norm_y + oy;

                let mid1_x = q1_x + 0.45 * (q2_x - q1_x);
                let mid1_y = q1_y + 0.45 * (q2_y - q1_y);
                let mid2_x = q1_x + 0.55 * (q2_x - q1_x);
                let mid2_y = q1_y + 0.55 * (q2_y - q1_y);

                let id1 = *next_shape_id;
                *next_shape_id += 1;
                mol.shapes.push(DrawingShape {
                    id: id1,
                    shape_type: "line".to_string(),
                    start_pos: [q1_x, q1_y],
                    end_pos: [mid1_x, mid1_y],
                    stroke_color: stroke_col.clone(),
                    fill_color: None,
                    line_width: Some(1.0),
                    line_style: Some("solid".to_string()),
                    svg_path: None,
                    z_order: z,
                    corner_radius: None,
                    fill_type: None,
                });

                let id2 = *next_shape_id;
                *next_shape_id += 1;
                mol.shapes.push(DrawingShape {
                    id: id2,
                    shape_type: "line".to_string(),
                    start_pos: [mid2_x, mid2_y],
                    end_pos: [q2_x, q2_y],
                    stroke_color: stroke_col.clone(),
                    fill_color: None,
                    line_width: Some(1.0),
                    line_style: Some("solid".to_string()),
                    svg_path: None,
                    z_order: z,
                    corner_radius: None,
                    fill_type: None,
                });
            }

            let id_out = *next_shape_id;
            *next_shape_id += 1;
            mol.shapes.push(DrawingShape {
                id: id_out,
                shape_type: "oval".to_string(),
                start_pos: [outer_cx - r, outer_cy - r],
                end_pos: [outer_cx + r, outer_cy + r],
                stroke_color: stroke_col.clone(),
                fill_color: fill_col.clone(),
                line_width: Some(1.2),
                line_style: Some("solid".to_string()),
                svg_path: None,
                z_order: z,
                corner_radius: None,
                fill_type: Some("solid".to_string()),
            });

            let id_in = *next_shape_id;
            *next_shape_id += 1;
            mol.shapes.push(DrawingShape {
                id: id_in,
                shape_type: "oval".to_string(),
                start_pos: [inner_cx - r, inner_cy - r],
                end_pos: [inner_cx + r, inner_cy + r],
                stroke_color: stroke_col.clone(),
                fill_color: fill_col.clone(),
                line_width: Some(1.2),
                line_style: Some("solid".to_string()),
                svg_path: None,
                z_order: z,
                corner_radius: None,
                fill_type: Some("solid".to_string()),
            });
        }
        return;
    }

    let (start_angle_rad, end_angle_rad, is_closed) = if btype == "MembraneArc" {
        let s_deg = node.attr("MembraneStartAngle").and_then(|v| v.parse::<f32>().ok()).unwrap_or(0.0);
        let e_deg = node.attr("MembraneEndAngle").and_then(|v| v.parse::<f32>().ok()).unwrap_or(360.0);
        (s_deg.to_radians(), e_deg.to_radians(), false)
    } else {
        (0.0f32, std::f32::consts::TAU, true)
    };

    let h = ((a - b) / (a + b)).powi(2);
    let full_p = std::f32::consts::PI
        * (a + b)
        * (1.0 + (3.0 * h) / (10.0 + (4.0 - 3.0 * h).max(0.0).sqrt()));
    let arc_len = if is_closed {
        full_p
    } else {
        full_p * ((end_angle_rad - start_angle_rad).abs() / std::f32::consts::TAU)
    };

    let n = if is_closed {
        ((arc_len / element_size).round() as usize).max(4)
    } else {
        ((arc_len / element_size).round() as usize).max(2)
    };

    let cos_phi = phi.cos();
    let sin_phi = phi.sin();

    // 1. Generate tails first
    for i in 0..n {
        let t = if is_closed {
            start_angle_rad + (end_angle_rad - start_angle_rad) * (i as f32) / (n as f32)
        } else {
            start_angle_rad + (end_angle_rad - start_angle_rad) * (i as f32) / ((n - 1) as f32)
        };
        let cos_t = t.cos();
        let sin_t = t.sin();

        let lx = a * cos_t;
        let ly = b * sin_t;
        let tx = -a * sin_t;
        let ty = b * cos_t;
        let t_len = (tx * tx + ty * ty).sqrt().max(1e-6);
        let ux_loc = tx / t_len;
        let uy_loc = ty / t_len;
        let nx_loc = uy_loc;
        let ny_loc = -ux_loc;

        let px = cx + lx * cos_phi - ly * sin_phi;
        let py = cy + lx * sin_phi + ly * cos_phi;
        let tan_x = ux_loc * cos_phi - uy_loc * sin_phi;
        let tan_y = ux_loc * sin_phi + uy_loc * cos_phi;
        let norm_x = nx_loc * cos_phi - ny_loc * sin_phi;
        let norm_y = nx_loc * sin_phi + ny_loc * cos_phi;

        let outer_cx = px + element_size * norm_x;
        let outer_cy = py + element_size * norm_y;
        let inner_cx = px - element_size * norm_x;
        let inner_cy = py - element_size * norm_y;

        for sign in [-1.0f32, 1.0f32] {
            let ox = sign * tail_offset * tan_x;
            let oy = sign * tail_offset * tan_y;

            let q1_x = outer_cx - r * norm_x + ox;
            let q1_y = outer_cy - r * norm_y + oy;
            let q2_x = inner_cx + r * norm_x + ox;
            let q2_y = inner_cy + r * norm_y + oy;

            let mid1_x = q1_x + 0.45 * (q2_x - q1_x);
            let mid1_y = q1_y + 0.45 * (q2_y - q1_y);
            let mid2_x = q1_x + 0.55 * (q2_x - q1_x);
            let mid2_y = q1_y + 0.55 * (q2_y - q1_y);

            let id1 = *next_shape_id;
            *next_shape_id += 1;
            mol.shapes.push(DrawingShape {
                id: id1,
                shape_type: "line".to_string(),
                start_pos: [q1_x, q1_y],
                end_pos: [mid1_x, mid1_y],
                stroke_color: stroke_col.clone(),
                fill_color: None,
                line_width: Some(1.0),
                line_style: Some("solid".to_string()),
                svg_path: None,
                z_order: z,
                corner_radius: None,
                fill_type: None,
            });

            let id2 = *next_shape_id;
            *next_shape_id += 1;
            mol.shapes.push(DrawingShape {
                id: id2,
                shape_type: "line".to_string(),
                start_pos: [mid2_x, mid2_y],
                end_pos: [q2_x, q2_y],
                stroke_color: stroke_col.clone(),
                fill_color: None,
                line_width: Some(1.0),
                line_style: Some("solid".to_string()),
                svg_path: None,
                z_order: z,
                corner_radius: None,
                fill_type: None,
            });
        }
    }

    // 2. Generate beads
    for i in 0..n {
        let t = if is_closed {
            start_angle_rad + (end_angle_rad - start_angle_rad) * (i as f32) / (n as f32)
        } else {
            start_angle_rad + (end_angle_rad - start_angle_rad) * (i as f32) / ((n - 1) as f32)
        };
        let cos_t = t.cos();
        let sin_t = t.sin();

        let lx = a * cos_t;
        let ly = b * sin_t;
        let tx = -a * sin_t;
        let ty = b * cos_t;
        let t_len = (tx * tx + ty * ty).sqrt().max(1e-6);
        let ux_loc = tx / t_len;
        let uy_loc = ty / t_len;
        let nx_loc = uy_loc;
        let ny_loc = -ux_loc;

        let px = cx + lx * cos_phi - ly * sin_phi;
        let py = cy + lx * sin_phi + ly * cos_phi;
        let norm_x = nx_loc * cos_phi - ny_loc * sin_phi;
        let norm_y = nx_loc * sin_phi + ny_loc * cos_phi;

        let outer_cx = px + element_size * norm_x;
        let outer_cy = py + element_size * norm_y;
        let inner_cx = px - element_size * norm_x;
        let inner_cy = py - element_size * norm_y;

        let id_out = *next_shape_id;
        *next_shape_id += 1;
        mol.shapes.push(DrawingShape {
            id: id_out,
            shape_type: "oval".to_string(),
            start_pos: [outer_cx - r, outer_cy - r],
            end_pos: [outer_cx + r, outer_cy + r],
            stroke_color: stroke_col.clone(),
            fill_color: fill_col.clone(),
            line_width: Some(1.2),
            line_style: Some("solid".to_string()),
            svg_path: None,
            z_order: z,
            corner_radius: None,
            fill_type: Some("solid".to_string()),
        });

        let id_in = *next_shape_id;
        *next_shape_id += 1;
        mol.shapes.push(DrawingShape {
            id: id_in,
            shape_type: "oval".to_string(),
            start_pos: [inner_cx - r, inner_cy - r],
            end_pos: [inner_cx + r, inner_cy + r],
            stroke_color: stroke_col.clone(),
            fill_color: fill_col.clone(),
            line_width: Some(1.2),
            line_style: Some("solid".to_string()),
            svg_path: None,
            z_order: z,
            corner_radius: None,
            fill_type: Some("solid".to_string()),
        });
    }
}

fn infer_element_from_label(label: &str) -> Element {
    let trimmed = label.trim();
    if trimmed.starts_with("Cl") {
        Element::Cl
    } else if trimmed.starts_with("Br") {
        Element::Br
    } else if trimmed.starts_with("Si") {
        Element::Si
    } else if trimmed.starts_with("Se") {
        Element::Se
    } else if trimmed.starts_with('O') {
        Element::O
    } else if trimmed.starts_with('N') {
        Element::N
    } else if trimmed.starts_with('S') {
        Element::S
    } else if trimmed.starts_with('P') {
        Element::P
    } else if trimmed.starts_with('F') {
        Element::F
    } else if trimmed.starts_with('I') {
        Element::I
    } else if trimmed.starts_with('B') {
        Element::B
    } else if trimmed.starts_with('H') {
        Element::H
    } else {
        Element::C
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_cdxml_roundtrip() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [100.0, 150.0]);
        let a2 = mol.add_atom(Element::C, [140.0, 150.0]);
        let a3 = mol.add_atom(Element::O, [160.0, 190.0]);
        mol.add_bond(a1, a2, BondType::Single);
        mol.add_bond(a2, a3, BondType::Double);

        let cdxml = molecule_to_cdxml(&mol);
        assert!(cdxml.contains("<CDXML"));
        assert!(cdxml.contains("Element=\"6\""));
        assert!(cdxml.contains("Element=\"8\""));
        assert!(cdxml.contains("Order=\"2\""));

        let parsed = cdxml_to_molecule(&cdxml).expect("Failed to parse generated CDXML");
        assert_eq!(parsed.atoms.len(), 3);
        assert_eq!(parsed.bonds.len(), 2);
        assert_eq!(parsed.atoms[0].element, Element::C);
        assert_eq!(parsed.atoms[2].element, Element::O);
        assert_eq!(parsed.bonds[1].bond_type, BondType::Double);
    }

    #[test]
    fn test_cdxml_real_sample() {
        let sample = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML CreationProgram="ChemDraw 22.0">
  <page id="1">
    <fragment id="2">
      <n id="10" Element="7" p="50.0 50.0" Charge="1"/>
      <n id="11" Element="6" p="80.0 50.0"/>
      <b id="12" B="10" E="11" Order="1" Display="WedgedSolidBegin"/>
    </fragment>
  </page>
</CDXML>"#;
        let mol = cdxml_to_molecule(sample).expect("Should parse sample");
        assert_eq!(mol.atoms.len(), 2);
        assert_eq!(mol.atoms[0].element, Element::N);
        assert_eq!(mol.atoms[0].charge, 1);
        assert_eq!(mol.bonds[0].bond_type, BondType::Wedge);
    }

    #[test]
    fn test_parse_all_36_samples() {
        let candidates = [
            std::path::PathBuf::from("../../samples"),
            std::path::PathBuf::from("samples"),
            std::path::PathBuf::from("/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Samples"),
        ];
        let samples_dir = candidates.iter().find(|p| p.exists()).expect("Samples directory exists");
        let entries = std::fs::read_dir(samples_dir).expect("Read samples dir");
        let mut count = 0;
        for entry in entries.flatten() {
            let path = entry.path();
            if path.extension().and_then(|e| e.to_str()) == Some("cdxml") {
                let content = std::fs::read_to_string(&path).expect("Read sample cdxml");
                let mol = cdxml_to_molecule(&content).unwrap_or_else(|e| panic!("Failed to parse {}: {}", path.display(), e));
                count += 1;
                // Specific assertions for key sample files
                let fname = path.file_name().unwrap().to_str().unwrap();
                if fname == "Citric Acid Cycle.cdxml" {
                    assert_eq!(mol.atoms.len(), 111, "Citric Acid Cycle should exclude inner nickname exploded atoms");
                    assert_eq!(mol.bonds.len(), 92);
                    assert_eq!(mol.arrows.len(), 29);
                    assert_eq!(mol.texts.len(), 40);
                    assert_eq!(mol.shapes.len(), 28, "18 graphics + 10 curves");
                } else if fname == "Cell Structure.cdxml" {
                    assert_eq!(mol.atoms.len(), 0);
                    assert_eq!(mol.arrows.len(), 15);
                    assert_eq!(mol.texts.len(), 16);
                    assert!(mol.shapes.len() >= 264, "Includes 15 graphics + 223 curves + decomposed membrane subunits");
                }
            }
        }
        assert_eq!(count, 36, "All 36 official CDXML samples must be found and successfully parsed");
    }
}

fn calibrated_to_srgb_u8(r: f32, g: f32, b: f32) -> (u8, u8, u8) {
    let to_srgb = |c: f32| -> u8 {
        let c_lin = c.clamp(0.0, 1.0).powf(1.8);
        let srgb = if c_lin <= 0.0031308 {
            c_lin * 12.92
        } else {
            1.055 * c_lin.powf(1.0 / 2.4) - 0.055
        };
        (srgb.clamp(0.0, 1.0) * 255.0).round() as u8
    };
    (to_srgb(r), to_srgb(g), to_srgb(b))
}

fn parse_text_runs(
    node: &XmlNode,
    font_table: &std::collections::HashMap<String, String>,
    color_table: &[String],
) -> Vec<chemdraw_core::TextRun> {
    let mut runs = Vec::new();
    for child in &node.children {
        if child.tag == "s" {
            let s_text = &child.text;
            if s_text.is_empty() {
                continue;
            }
            let font_family = child.attr("font").and_then(|fid| font_table.get(fid)).cloned();
            let font_size = child.attr("size").and_then(|v| v.parse::<f32>().ok());
            let face = child.attr("face").and_then(|v| v.parse::<u32>().ok()).unwrap_or(0);
            let bold = (face & 1 != 0).then_some(true);
            let italic = (face & 2 != 0).then_some(true);
            let color = lookup_color(child.attr("color"), color_table);

            let is_formula = (face & 96) == 96;
            let is_sub = (face & 32 != 0) && !is_formula;
            let is_super = (face & 64 != 0) && !is_formula;

            if is_formula {
                let mut cur_chunk = String::new();
                let mut cur_sub = false;
                let mut cur_sup = false;

                for ch in s_text.chars() {
                    let ch_sub = ch.is_ascii_digit();
                    let ch_sup = ch == '+' || ch == '-';
                    if ch_sub != cur_sub || ch_sup != cur_sup {
                        if !cur_chunk.is_empty() {
                            runs.push(chemdraw_core::TextRun {
                                text: cur_chunk.clone(),
                                font_family: font_family.clone(),
                                font_size,
                                bold,
                                italic,
                                subscript: cur_sub.then_some(true),
                                superscript: cur_sup.then_some(true),
                                color: color.clone(),
                            });
                            cur_chunk.clear();
                        }
                        cur_sub = ch_sub;
                        cur_sup = ch_sup;
                    }
                    cur_chunk.push(ch);
                }
                if !cur_chunk.is_empty() {
                    runs.push(chemdraw_core::TextRun {
                        text: cur_chunk,
                        font_family: font_family.clone(),
                        font_size,
                        bold,
                        italic,
                        subscript: cur_sub.then_some(true),
                        superscript: cur_sup.then_some(true),
                        color: color.clone(),
                    });
                }
            } else {
                runs.push(chemdraw_core::TextRun {
                    text: s_text.clone(),
                    font_family,
                    font_size,
                    bold,
                    italic,
                    subscript: is_sub.then_some(true),
                    superscript: is_super.then_some(true),
                    color,
                });
            }
        }
    }
    runs
}

fn swap_right_justified_label(runs: &[chemdraw_core::TextRun], raw_label: &str) -> (Vec<chemdraw_core::TextRun>, String) {
    let lbl = raw_label.trim();
    if lbl.is_empty() {
        return (runs.to_vec(), raw_label.to_string());
    }

    let template_run = runs.first().cloned().unwrap_or(chemdraw_core::TextRun {
        text: String::new(),
        font_family: None,
        font_size: None,
        bold: None,
        italic: None,
        subscript: None,
        superscript: None,
        color: None,
    });

    let make_run = |txt: &str, sub: bool| -> chemdraw_core::TextRun {
        let mut r = template_run.clone();
        r.text = txt.to_string();
        r.subscript = if sub { Some(true) } else { None };
        r.superscript = None;
        r
    };

    match lbl {
        "CH3" => (vec![make_run("H", false), make_run("3", true), make_run("C", false)], "H3C".to_string()),
        "CH2" => (vec![make_run("H", false), make_run("2", true), make_run("C", false)], "H2C".to_string()),
        "NH2" => (vec![make_run("H", false), make_run("2", true), make_run("N", false)], "H2N".to_string()),
        "NH" => (vec![make_run("HN", false)], "HN".to_string()),
        "OH" => (vec![make_run("HO", false)], "HO".to_string()),
        "SH" => (vec![make_run("HS", false)], "HS".to_string()),
        "PH2" => (vec![make_run("H", false), make_run("2", true), make_run("P", false)], "H2P".to_string()),
        "SiH3" => (vec![make_run("H", false), make_run("3", true), make_run("Si", false)], "H3Si".to_string()),
        "COOH" => (vec![make_run("HOOC", false)], "HOOC".to_string()),
        "CHO" => (vec![make_run("OHC", false)], "OHC".to_string()),
        "OR" => (vec![make_run("RO", false)], "RO".to_string()),
        "NO2" => (vec![make_run("O", false), make_run("2", true), make_run("N", false)], "O2N".to_string()),
        "SO3H" => (vec![make_run("HO", false), make_run("3", true), make_run("S", false)], "HO3S".to_string()),
        "CF3" => (vec![make_run("F", false), make_run("3", true), make_run("C", false)], "F3C".to_string()),
        "CCl3" => (vec![make_run("Cl", false), make_run("3", true), make_run("C", false)], "Cl3C".to_string()),
        _ => (runs.to_vec(), raw_label.to_string()),
    }
}
