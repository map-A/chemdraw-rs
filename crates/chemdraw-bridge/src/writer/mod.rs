//! ChemDraw CDXML and MDL Molfile serialization and structure verification

use crate::model::{BondType, Molecule};
use std::collections::HashMap;

fn escape_xml(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
}

fn find_color_slot(color: [f32; 3], color_table: &[[f32; 3]]) -> Option<usize> {
    if color[0].abs() < 1e-4 && color[1].abs() < 1e-4 && color[2].abs() < 1e-4 {
        return Some(0);
    }
    if (color[0] - 1.0).abs() < 1e-4
        && (color[1] - 1.0).abs() < 1e-4
        && (color[2] - 1.0).abs() < 1e-4
    {
        return Some(1);
    }
    for (i, c) in color_table.iter().enumerate() {
        if (c[0] - color[0]).abs() < 1e-3
            && (c[1] - color[1]).abs() < 1e-3
            && (c[2] - color[2]).abs() < 1e-3
        {
            return Some(i + 2);
        }
    }
    None
}

fn parse_hex_color(hex: &str) -> Option<[f32; 3]> {
    let clean = hex.trim().trim_start_matches('#');
    if clean.len() == 6 {
        let r = u8::from_str_radix(&clean[0..2], 16).ok()? as f32 / 255.0;
        let g = u8::from_str_radix(&clean[2..4], 16).ok()? as f32 / 255.0;
        let b = u8::from_str_radix(&clean[4..6], 16).ok()? as f32 / 255.0;
        Some([r, g, b])
    } else {
        None
    }
}

fn split_formula_subscripts(label: &str) -> Vec<(String, bool)> {
    let mut chunks = Vec::new();
    let mut current_text = String::new();
    let mut current_is_sub = false;

    for (i, ch) in label.chars().enumerate() {
        let is_sub = ch.is_ascii_digit() && i > 0;
        if chunks.is_empty() && current_text.is_empty() {
            current_is_sub = is_sub;
            current_text.push(ch);
        } else if is_sub == current_is_sub {
            current_text.push(ch);
        } else {
            chunks.push((current_text, current_is_sub));
            current_text = String::new();
            current_is_sub = is_sub;
            current_text.push(ch);
        }
    }
    if !current_text.is_empty() {
        chunks.push((current_text, current_is_sub));
    }
    chunks
}

fn resolve_font_id(
    font_table: &HashMap<String, String>,
    preferred_name: Option<&str>,
    fallback_id: &str,
) -> String {
    if let Some(name) = preferred_name {
        if let Some((id, _)) = font_table.iter().find(|(_, n)| *n == name) {
            return id.clone();
        }
    }
    if font_table.contains_key(fallback_id) {
        return fallback_id.to_string();
    }
    if let Some(min_id) = font_table
        .keys()
        .min_by_key(|k| k.parse::<u32>().unwrap_or(u32::MAX))
    {
        return min_id.clone();
    }
    fallback_id.to_string()
}

pub fn to_cdxml(mol: &Molecule) -> String {
    let mut out = String::new();
    out.push_str("<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\n");
    out.push_str("<!DOCTYPE CDXML SYSTEM \"http://www.cambridgesoft.com/xml/cdxml.dtd\" >\n");

    let live_bounds = mol.bounds();
    let root_bbox = match (
        mol.cdxml_settings
            .as_ref()
            .and_then(|s| s.bounding_box)
            .or(mol.bounding_box),
        live_bounds,
    ) {
        (Some(orig), Some(live)) => {
            let min_x = orig[0].min(live[0]);
            let min_y = orig[1].min(live[1]);
            let max_x = orig[2].max(live[2]);
            let max_y = orig[3].max(live[3]);
            Some([min_x, min_y, max_x, max_y])
        }
        (Some(orig), None) => Some(orig),
        (None, _) => None,
    };

    let label_font_name = mol
        .cdxml_settings
        .as_ref()
        .and_then(|s| s.label_font.as_deref());
    let default_label_font_id = resolve_font_id(&mol.font_table, label_font_name, "1");
    let caption_font_name = mol
        .cdxml_settings
        .as_ref()
        .and_then(|s| s.caption_font.as_deref());
    let default_caption_font_id =
        resolve_font_id(&mol.font_table, caption_font_name, &default_label_font_id);
    let label_size = mol
        .cdxml_settings
        .as_ref()
        .map(|s| s.label_size)
        .or(mol.cdxml_style.as_ref().map(|s| s.atom_font_size))
        .unwrap_or(10.0);

    out.push_str("<CDXML");
    if let Some(ref s) = mol.cdxml_settings {
        let prog = s
            .creation_program
            .as_deref()
            .unwrap_or("ChemDraw-RS CAD Workbench");
        out.push_str(&format!(" CreationProgram=\"{}\"", escape_xml(prog)));
        if let Some(bb) = root_bbox {
            out.push_str(&format!(
                " BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"",
                bb[0], bb[1], bb[2], bb[3]
            ));
        }
        out.push_str(&format!(" LineWidth=\"{:.2}\"", s.line_width));
        out.push_str(&format!(" BoldWidth=\"{:.2}\"", s.bold_width));
        out.push_str(&format!(" BondLength=\"{:.2}\"", s.bond_length));
        out.push_str(&format!(" BondSpacing=\"{:.2}\"", s.bond_spacing));
        out.push_str(&format!(" HashSpacing=\"{:.2}\"", s.hash_spacing));
        out.push_str(&format!(" MarginWidth=\"{:.2}\"", s.margin_width));
        out.push_str(&format!(" ChainAngle=\"{:.0}\"", s.chain_angle));
        out.push_str(&format!(" LabelSize=\"{:.1}\"", s.label_size));
        out.push_str(&format!(" CaptionSize=\"{:.1}\"", s.caption_size));
        if s.bgcolor != 1 {
            out.push_str(&format!(" bgcolor=\"{}\"", s.bgcolor));
        }
        if s.color != 0 {
            out.push_str(&format!(" color=\"{}\"", s.color));
        }
        if let Some(ref lf) = s.label_font {
            out.push_str(&format!(" LabelFont=\"{}\"", lf));
        }
        if let Some(ref cf) = s.caption_font {
            out.push_str(&format!(" CaptionFont=\"{}\"", cf));
        }
        if !s.label_justification.is_empty() {
            out.push_str(&format!(
                " LabelJustification=\"{}\"",
                s.label_justification
            ));
        }
        if !s.caption_justification.is_empty() {
            out.push_str(&format!(
                " CaptionJustification=\"{}\"",
                s.caption_justification
            ));
        }
    } else if let Some(ref st) = mol.cdxml_style {
        out.push_str(" CreationProgram=\"ChemDraw-RS CAD Workbench\"");
        if let Some(bb) = root_bbox {
            out.push_str(&format!(
                " BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"",
                bb[0], bb[1], bb[2], bb[3]
            ));
        }
        out.push_str(&format!(" LineWidth=\"{:.2}\"", st.bond_stroke_width));
        out.push_str(&format!(" BoldWidth=\"{:.2}\"", st.bold_width));
        out.push_str(&format!(" BondLength=\"{:.2}\"", st.bond_length));
        out.push_str(&format!(" BondSpacing=\"{:.2}\"", st.double_bond_spacing));
        out.push_str(&format!(" HashSpacing=\"{:.2}\"", st.hash_spacing));
        out.push_str(&format!(" MarginWidth=\"{:.2}\"", st.atom_label_margin));
        out.push_str(&format!(" LabelSize=\"{:.1}\"", st.atom_font_size));
        out.push_str(&format!(
            " CaptionSize=\"{:.1}\"",
            st.caption_font_size.unwrap_or(10.0)
        ));
    } else {
        out.push_str(" CreationProgram=\"ChemDraw-RS CAD Workbench\"");
        if let Some(bb) = root_bbox {
            out.push_str(&format!(
                " BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"",
                bb[0], bb[1], bb[2], bb[3]
            ));
        }
        out.push_str(" LineWidth=\"0.60\" BoldWidth=\"2.00\" BondLength=\"14.40\" BondSpacing=\"18.00\" HashSpacing=\"2.50\" MarginWidth=\"1.60\" LabelSize=\"10.0\" CaptionSize=\"10.0\"");
    }
    out.push_str(" WindowPosition=\"0 0\">\n");

    // Color table
    let mut effective_color_table = mol.color_table.clone();
    let mut register_color = |rgb: [f32; 3]| {
        if (rgb[0].abs() < 1e-4 && rgb[1].abs() < 1e-4 && rgb[2].abs() < 1e-4)
            || ((rgb[0] - 1.0).abs() < 1e-4
                && (rgb[1] - 1.0).abs() < 1e-4
                && (rgb[2] - 1.0).abs() < 1e-4)
        {
            return;
        }
        if !effective_color_table.iter().any(|c| {
            (c[0] - rgb[0]).abs() < 1e-3
                && (c[1] - rgb[1]).abs() < 1e-3
                && (c[2] - rgb[2]).abs() < 1e-3
        }) {
            effective_color_table.push(rgb);
        }
    };

    for atom in &mol.atoms {
        if let Some(c) = atom.color {
            register_color(c);
        }
    }
    for bond in &mol.bonds {
        if let Some(c) = bond.color {
            register_color(c);
        }
    }
    for shape in &mol.shapes {
        if let Some(ref hex) = shape.stroke_color {
            if let Some(rgb) = parse_hex_color(hex) {
                register_color(rgb);
            }
        }
        if let Some(ref hex) = shape.fill_color {
            if let Some(rgb) = parse_hex_color(hex) {
                register_color(rgb);
            }
        }
    }
    for arr in &mol.arrows {
        if let Some(ref hex) = arr.color {
            if let Some(rgb) = parse_hex_color(hex) {
                register_color(rgb);
            }
        }
    }
    for br in &mol.brackets {
        if let Some(ref hex) = br.color {
            if let Some(rgb) = parse_hex_color(hex) {
                register_color(rgb);
            }
        }
    }
    for text in &mol.texts {
        if let Some(ref hex) = text.color {
            if let Some(rgb) = parse_hex_color(hex) {
                register_color(rgb);
            }
        }
        if let Some(ref runs) = text.runs {
            for run in runs {
                if let Some(ref hex) = run.color {
                    if let Some(rgb) = parse_hex_color(hex) {
                        register_color(rgb);
                    }
                }
            }
        }
    }

    out.push_str("<colortable>\n");
    if !effective_color_table.is_empty() {
        for c in &effective_color_table {
            out.push_str(&format!(
                " <color r=\"{:.3}\" g=\"{:.3}\" b=\"{:.3}\"/>\n",
                c[0], c[1], c[2]
            ));
        }
    } else {
        out.push_str(" <color r=\"1\" g=\"1\" b=\"1\"/>\n <color r=\"0\" g=\"0\" b=\"0\"/>\n");
    }
    out.push_str("</colortable>\n");

    // Font table
    out.push_str("<fonttable>\n");
    if !mol.font_table.is_empty() {
        let mut sorted_fonts: Vec<(&String, &String)> = mol.font_table.iter().collect();
        sorted_fonts.sort_by_key(|(id, _)| id.parse::<u32>().unwrap_or(0));
        for (id, name) in sorted_fonts {
            out.push_str(&format!(
                " <font id=\"{}\" charset=\"utf-8\" name=\"{}\"/>\n",
                id,
                escape_xml(name)
            ));
        }
        if !mol.font_table.contains_key(&default_label_font_id) {
            out.push_str(&format!(
                " <font id=\"{}\" charset=\"utf-8\" name=\"Arial\"/>\n",
                default_label_font_id
            ));
        }
        if default_caption_font_id != default_label_font_id
            && !mol.font_table.contains_key(&default_caption_font_id)
        {
            out.push_str(&format!(
                " <font id=\"{}\" charset=\"utf-8\" name=\"Arial\"/>\n",
                default_caption_font_id
            ));
        }
    } else {
        out.push_str(&format!(
            " <font id=\"{}\" charset=\"utf-8\" name=\"Arial\"/>\n",
            default_label_font_id
        ));
    }
    out.push_str("</fonttable>\n");

    // Page
    if let Some(ref p) = mol.page {
        let mut page_attrs = format!(
            "id=\"{}\" Width=\"{:.2}\" Height=\"{:.2}\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\" PrintMargins=\"{:.2} {:.2} {:.2} {:.2}\" WidthPages=\"{}\" HeightPages=\"{}\"",
            p.id,
            p.width,
            p.height,
            p.bounds[0],
            p.bounds[1],
            p.bounds[2],
            p.bounds[3],
            p.print_margins[0],
            p.print_margins[1],
            p.print_margins[2],
            p.print_margins[3],
            p.width_pages.max(1),
            p.height_pages.max(1)
        );
        if p.is_poster {
            page_attrs.push_str(" DrawingSpace=\"Poster\"");
        }
        if let Some(hdr) = p.header_position {
            page_attrs.push_str(&format!(" HeaderPosition=\"{:.2}\"", hdr));
        }
        if let Some(ftr) = p.footer_position {
            page_attrs.push_str(&format!(" FooterPosition=\"{:.2}\"", ftr));
        }
        if p.print_trim_marks {
            page_attrs.push_str(" PrintTrimMarks=\"yes\"");
        }
        out.push_str(&format!("<page {}>\n", page_attrs));
    } else {
        out.push_str("<page id=\"1\" Width=\"540.00\" Height=\"720.00\" BoundingBox=\"0.00 0.00 540.00 720.00\" PrintMargins=\"36.00 36.00 36.00 36.00\" WidthPages=\"1\" HeightPages=\"1\">\n");
    }

    if !mol.atoms.is_empty() || !mol.bonds.is_empty() {
        out.push_str("<fragment id=\"2\">\n");

        for atom in &mol.atoms {
            let label = atom.custom_label.as_deref().unwrap_or(&atom.element);
            let mut attrs = format!(
                "id=\"{}\" p=\"{:.2} {:.2}\"",
                atom.id, atom.pos[0], atom.pos[1]
            );
            if atom.charge != 0 {
                attrs.push_str(&format!(" Charge=\"{}\"", atom.charge));
            }
            if let Some(num_h) = atom.explicit_hydrogens {
                attrs.push_str(&format!(" NumHydrogens=\"{}\"", num_h));
            }
            if atom.has_radical {
                attrs.push_str(" Radical=\"Doublet\"");
            }
            if let Some(ref nt) = atom.node_type {
                attrs.push_str(&format!(" NodeType=\"{}\"", escape_xml(nt)));
            }
            if let Some(c) = atom.color {
                if let Some(slot) = find_color_slot(c, &effective_color_table) {
                    attrs.push_str(&format!(" color=\"{}\"", slot));
                }
            }

            if label == "C" && atom.custom_label.is_none() && atom.formatted_spans.is_empty() {
                out.push_str(&format!("  <n {}/>\n", attrs));
            } else if !atom.formatted_spans.is_empty() {
                out.push_str(&format!("  <n {}><t>", attrs));
                for span in &atom.formatted_spans {
                    let mut face = 0u32;
                    if span.is_bold {
                        face |= 1;
                    }
                    if span.is_italic {
                        face |= 2;
                    }
                    if span.is_underline {
                        face |= 4;
                    }
                    if span.is_subscript {
                        face |= 96;
                    } else if span.is_superscript {
                        face |= 64;
                    }
                    let mut s_attrs = format!("size=\"{:.1}\" face=\"{}\"", span.font_size, face);
                    let fid = resolve_font_id(
                        &mol.font_table,
                        span.font_family.as_deref(),
                        &default_label_font_id,
                    );
                    s_attrs.push_str(&format!(" font=\"{}\"", fid));
                    if let Some(c_idx) = span.color_idx {
                        s_attrs.push_str(&format!(" color=\"{}\"", c_idx));
                    }
                    out.push_str(&format!("<s {}>{}</s>", s_attrs, escape_xml(&span.text)));
                }
                out.push_str("</t></n>\n");
            } else {
                let chunks = split_formula_subscripts(label);
                out.push_str(&format!("  <n {}><t>", attrs));
                for (chunk, is_sub) in chunks {
                    let face = if is_sub { 96 } else { 0 };
                    out.push_str(&format!(
                        "<s size=\"{:.1}\" face=\"{}\" font=\"{}\">{}</s>",
                        label_size,
                        face,
                        default_label_font_id,
                        escape_xml(&chunk)
                    ));
                }
                out.push_str("</t></n>\n");
            }
        }

        for bond in &mol.bonds {
            let (order, display_attr) = match bond.bond_type {
                BondType::Single => ("1", ""),
                BondType::Double => ("2", ""),
                BondType::BoldDouble => ("2", " Display=\"Bold\""),
                BondType::DashedDouble => ("2", " Display=\"Dash\""),
                BondType::DoubleDashed => ("2", " Display=\"DoubleDashed\""),
                BondType::DoubleEither => ("2", " Display=\"DoubleEither\""),
                BondType::Triple => ("3", ""),
                BondType::Wedge => ("1", " Display=\"WedgeBegin\""),
                BondType::HollowWedge => ("1", " Display=\"HollowWedgeBegin\""),
                BondType::Hash => ("1", " Display=\"WedgedHashBegin\""),
                BondType::HashedLine => ("1", " Display=\"Dash\""),
                BondType::Dotted => ("1", " Display=\"Dash\" Display2=\"Dot\""),
                BondType::HashParallel => ("1", " Display=\"Hash\""),
                BondType::Aromatic => ("4", ""),
                BondType::Bold => ("1", " Display=\"Bold\""),
                BondType::Wavy => ("1", " Display=\"Wavy\""),
                BondType::Dative => ("1", " Display=\"Dative\""),
                BondType::Quadruple => ("4", ""),
                BondType::Any => ("any", " Display=\"Any\""),
                BondType::SingleOrDouble => ("single or double", ""),
                BondType::SingleOrAromatic => ("single or aromatic", ""),
                BondType::DoubleOrAromatic => ("double or aromatic", ""),
            };
            let mut extra = String::new();
            if let Some(ref d) = bond.display {
                extra.push_str(&format!(" Display=\"{}\"", escape_xml(d)));
            } else if !display_attr.is_empty() {
                extra.push_str(display_attr);
            }
            if let Some(ref dp) = bond.double_position {
                extra.push_str(&format!(" DoublePosition=\"{}\"", escape_xml(dp)));
            }
            if let Some(c) = bond.color {
                if let Some(slot) = find_color_slot(c, &effective_color_table) {
                    extra.push_str(&format!(" color=\"{}\"", slot));
                }
            }
            out.push_str(&format!(
                "  <b id=\"{}\" B=\"{}\" E=\"{}\" Order=\"{}\"{}/>\n",
                bond.id, bond.source, bond.target, order, extra
            ));
        }

        out.push_str("</fragment>\n");
    }

    for shape in &mol.shapes {
        let min_x = shape.start_pos[0].min(shape.end_pos[0]);
        let max_x = shape.start_pos[0].max(shape.end_pos[0]);
        let min_y = shape.start_pos[1].min(shape.end_pos[1]);
        let max_y = shape.start_pos[1].max(shape.end_pos[1]);

        if shape.shape_type == "table" {
            let rows = shape.rows.unwrap_or(2).max(1);
            let cols = shape.cols.unwrap_or(2).max(1);
            let lw = shape.line_width.unwrap_or(0.6);
            let cell_w = (max_x - min_x) / (cols as f32);
            let cell_h = (max_y - min_y) / (rows as f32);
            out.push_str(&format!(
                "  <table id=\"{}\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\">\n",
                shape.id, min_x, min_y, max_x, max_y
            ));
            for r in 0..rows {
                for c in 0..cols {
                    let r_min_x = min_x + (c as f32) * cell_w;
                    let r_max_x = r_min_x + cell_w;
                    let r_min_y = min_y + (r as f32) * cell_h;
                    let r_max_y = r_min_y + cell_h;
                    out.push_str(&format!(
                        "    <page BoundsInParent=\"{:.2} {:.2} {:.2} {:.2}\">\n",
                        r_min_x, r_min_y, r_max_x, r_max_y
                    ));
                    out.push_str(&format!(
                        "      <border Side=\"top\" LineWidth=\"{:.2}\"/>\n",
                        lw
                    ));
                    out.push_str(&format!(
                        "      <border Side=\"bottom\" LineWidth=\"{:.2}\"/>\n",
                        lw
                    ));
                    out.push_str(&format!(
                        "      <border Side=\"left\" LineWidth=\"{:.2}\"/>\n",
                        lw
                    ));
                    out.push_str(&format!(
                        "      <border Side=\"right\" LineWidth=\"{:.2}\"/>\n",
                        lw
                    ));
                    out.push_str("    </page>\n");
                }
            }
            out.push_str("  </table>\n");
            continue;
        }

        if shape.shape_type == "path" {
            let mut extra = String::new();
            if shape.fill_color.is_some() || shape.fill_type.as_deref() == Some("solid") {
                extra.push_str(" FillType=\"Solid\"");
            }
            if let Some(lw) = shape.line_width {
                extra.push_str(&format!(" LineWidth=\"{:.2}\"", lw));
            }
            if let Some(ref hex) = shape.stroke_color {
                if let Some(rgb) = parse_hex_color(hex) {
                    if let Some(slot) = find_color_slot(rgb, &effective_color_table) {
                        extra.push_str(&format!(" color=\"{}\"", slot));
                    }
                }
            }
            if let Some(ref hex) = shape.fill_color {
                if hex != "none" {
                    if let Some(rgb) = parse_hex_color(hex) {
                        if let Some(slot) = find_color_slot(rgb, &effective_color_table) {
                            extra.push_str(&format!(" FillColor=\"{}\"", slot));
                        }
                    }
                }
            }
            out.push_str(&format!(
                "  <graphic id=\"{}\" GraphicType=\"Path\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"{}>\n",
                shape.id, min_x, min_y, max_x, max_y, extra
            ));
            if let Some(ref p) = shape.svg_path {
                out.push_str(&format!(
                    "    <path data=\"{}\"/>\n",
                    p.replace('"', "&quot;")
                ));
            }
            out.push_str("  </graphic>\n");
            continue;
        }

        let gtype = match shape.shape_type.as_str() {
            "line" => "Line",
            "oval" => "Oval",
            _ => "Rectangle",
        };
        let mut extra = String::new();
        if let Some(cr) = shape.corner_radius {
            if cr > 0.0 {
                extra.push_str(" RectangleType=\"RoundEdge\"");
            }
        }
        if shape.fill_type.as_deref() == Some("solid") {
            extra.push_str(" FillType=\"Solid\"");
        }
        if let Some(lw) = shape.line_width {
            extra.push_str(&format!(" LineWidth=\"{:.2}\"", lw));
        }
        if shape.line_style.as_deref() == Some("dashed") {
            extra.push_str(" LineType=\"Dashed\"");
        }
        if let Some(ref hex) = shape.stroke_color {
            if let Some(rgb) = parse_hex_color(hex) {
                if let Some(slot) = find_color_slot(rgb, &effective_color_table) {
                    extra.push_str(&format!(" color=\"{}\"", slot));
                }
            }
        }

        if gtype == "Line" {
            out.push_str(&format!(
                "  <graphic id=\"{}\" GraphicType=\"Line\" p=\"{:.2} {:.2} {:.2} {:.2}\"{}/>\n",
                shape.id,
                shape.start_pos[0],
                shape.start_pos[1],
                shape.end_pos[0],
                shape.end_pos[1],
                extra
            ));
        } else {
            out.push_str(&format!(
                "  <graphic id=\"{}\" GraphicType=\"{}\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"{}/>\n",
                shape.id, gtype, min_x, min_y, max_x, max_y, extra
            ));
        }
    }

    for arr in &mol.arrows {
        let atype = match arr.arrow_type.to_lowercase().as_str() {
            "resonance" => "Resonance",
            "equilibrium" => "Equilibrium",
            "retrosynthetic" | "retrosynthesis" => "Retrosynthetic",
            "curved_half" => "HalfLeft",
            "curved" => "Full",
            "hollow" => "Hollow",
            _ => "Solid",
        };
        let mut extra = String::new();
        if arr.stroke_style.as_deref() == Some("dashed") {
            extra.push_str(" LineType=\"Dashed\"");
        }
        if let Some(ref hex) = arr.color {
            if let Some(rgb) = parse_hex_color(hex) {
                if let Some(slot) = find_color_slot(rgb, &effective_color_table) {
                    extra.push_str(&format!(" color=\"{}\"", slot));
                }
            }
        }
        out.push_str(&format!(
            "  <arrow id=\"{}\" Head3D=\"{:.2} {:.2} 0\" Tail3D=\"{:.2} {:.2} 0\" ArrowheadType=\"{}\"{}/>\n",
            arr.id, arr.end_pos[0], arr.end_pos[1], arr.start_pos[0], arr.start_pos[1], atype, extra
        ));
    }

    for br in &mol.brackets {
        let btype = match br.bracket_type.as_str() {
            "curve" => "Round",
            "curly" => "Curly",
            _ => "Square",
        };
        let mut extra = String::new();
        if let Some(ref hex) = br.color {
            if let Some(rgb) = parse_hex_color(hex) {
                if let Some(slot) = find_color_slot(rgb, &effective_color_table) {
                    extra.push_str(&format!(" color=\"{}\"", slot));
                }
            }
        }
        out.push_str(&format!(
            "  <graphic id=\"{}\" GraphicType=\"Bracket\" BracketType=\"{}\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"{}/>\n",
            br.id, btype, br.start_pos[0], br.start_pos[1], br.end_pos[0], br.end_pos[1], extra
        ));
    }

    for text in &mol.texts {
        let size = text.font_size.unwrap_or(10.0);
        let mut extra_t = String::new();
        if let Some(ref align) = text.alignment {
            let just = match align.to_lowercase().as_str() {
                "right" => "Right",
                "center" => "Center",
                _ => "Left",
            };
            extra_t.push_str(&format!(" Justification=\"{}\"", just));
        }
        if let Some(rot) = text.rotation_angle {
            if rot.abs() > 1e-3 {
                extra_t.push_str(&format!(" RotationAngle=\"{:.0}\"", rot * 65536.0));
            }
        }
        if let Some(ref runs) = text.runs {
            if !runs.is_empty() {
                out.push_str(&format!(
                    "  <t id=\"{}\" p=\"{:.2} {:.2}\"{}>",
                    text.id, text.pos[0], text.pos[1], extra_t
                ));
                for run in runs {
                    let mut face = 0u32;
                    if run.bold.unwrap_or(false) {
                        face |= 1;
                    }
                    if run.italic.unwrap_or(false) {
                        face |= 2;
                    }
                    if run.subscript.unwrap_or(false) {
                        face |= 96;
                    } else if run.superscript.unwrap_or(false) {
                        face |= 64;
                    }
                    let run_size = run.font_size.unwrap_or(size);
                    let mut s_attrs = format!("size=\"{:.1}\" face=\"{}\"", run_size, face);
                    let fid = resolve_font_id(
                        &mol.font_table,
                        run.font_family.as_deref(),
                        &default_caption_font_id,
                    );
                    s_attrs.push_str(&format!(" font=\"{}\"", fid));
                    if let Some(ref hex) = run.color {
                        if let Some(rgb) = parse_hex_color(hex) {
                            if let Some(slot) = find_color_slot(rgb, &effective_color_table) {
                                s_attrs.push_str(&format!(" color=\"{}\"", slot));
                            }
                        }
                    }
                    out.push_str(&format!("<s {}>{}</s>", s_attrs, escape_xml(&run.text)));
                }
                out.push_str("</t>\n");
                continue;
            }
        }
        let mut face = 0u32;
        if text.bold.unwrap_or(false) {
            face |= 1;
        }
        if text.italic.unwrap_or(false) {
            face |= 2;
        }
        let mut s_attrs = format!("size=\"{:.1}\" face=\"{}\"", size, face);
        let fid = resolve_font_id(
            &mol.font_table,
            text.font_family.as_deref(),
            &default_caption_font_id,
        );
        s_attrs.push_str(&format!(" font=\"{}\"", fid));
        if let Some(ref hex) = text.color {
            if let Some(rgb) = parse_hex_color(hex) {
                if let Some(slot) = find_color_slot(rgb, &effective_color_table) {
                    s_attrs.push_str(&format!(" color=\"{}\"", slot));
                }
            }
        }
        out.push_str(&format!(
            "  <t id=\"{}\" p=\"{:.2} {:.2}\"{}><s {}>{}</s></t>\n",
            text.id,
            text.pos[0],
            text.pos[1],
            extra_t,
            s_attrs,
            escape_xml(&text.text)
        ));
    }

    out.push_str("</page>\n</CDXML>\n");
    out
}

pub fn to_molfile(mol: &Molecule) -> String {
    let mut out = String::new();
    out.push_str("ChemDraw-RS Molecule\n");
    out.push_str("  ChemDraw-GPUI 1.0 2D\n\n");

    let num_atoms = mol.atoms.len().min(999);
    let num_bonds = mol.bonds.len().min(999);
    out.push_str(&format!(
        "{:3}{:3}  0     0  0  0  0  0  0999 V2000\n",
        num_atoms, num_bonds
    ));

    let mut id_to_1based = HashMap::new();
    for (i, atom) in mol.atoms.iter().enumerate() {
        id_to_1based.insert(atom.id, i + 1);
        let elem = atom.custom_label.as_deref().unwrap_or(&atom.element);
        out.push_str(&format!(
            "{:10.4}{:10.4}{:10.4} {:<3} 0  0  0  0  0  0  0  0  0  0  0  0\n",
            atom.pos[0], -atom.pos[1], 0.0, elem
        ));
    }

    for bond in &mol.bonds {
        let src = id_to_1based.get(&bond.source).copied().unwrap_or(1);
        let tgt = id_to_1based.get(&bond.target).copied().unwrap_or(1);
        let btype = match bond.bond_type {
            BondType::Single => 1,
            BondType::Double
            | BondType::DoubleEither
            | BondType::BoldDouble
            | BondType::DashedDouble
            | BondType::DoubleDashed
            | BondType::DoubleOrAromatic => 2,
            BondType::Triple => 3,
            BondType::Quadruple => 4,
            BondType::Aromatic => 4,
            BondType::Wedge
            | BondType::HollowWedge
            | BondType::Hash
            | BondType::HashParallel
            | BondType::HashedLine
            | BondType::Dotted
            | BondType::Bold
            | BondType::Wavy
            | BondType::Dative
            | BondType::Any
            | BondType::SingleOrDouble
            | BondType::SingleOrAromatic => 1,
        };
        let bstereo = match bond.bond_type {
            BondType::Wedge | BondType::HollowWedge => 1,
            BondType::Hash | BondType::HashParallel | BondType::HashedLine => 6,
            _ => 0,
        };
        out.push_str(&format!(
            "{:3}{:3}{:3}{:3}  0  0  0\n",
            src, tgt, btype, bstereo
        ));
    }

    out.push_str("M  END\n");
    out
}

pub fn check_structure(mol: &Molecule) -> Vec<String> {
    let mut warnings = Vec::new();
    if mol.atoms.is_empty() {
        return vec!["Empty document: no atoms or bonds found.".to_string()];
    }

    let mut valence_map: HashMap<usize, u8> = HashMap::new();
    for b in &mol.bonds {
        *valence_map.entry(b.source).or_insert(0) += b.bond_type.order();
        *valence_map.entry(b.target).or_insert(0) += b.bond_type.order();
    }

    for atom in &mol.atoms {
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let elem = atom.element.as_str();
        let max_val = match elem {
            "H" | "F" | "Cl" | "Br" | "I" => 1,
            "O" => 2,
            "N" => 4,
            "C" => 4,
            "P" => 5,
            "S" => 6,
            _ => 8,
        };

        if val > max_val {
            warnings.push(format!(
                "Valence Warning: Atom #{} ({}) has valence {} (standard limit is {})",
                atom.id, elem, val, max_val
            ));
        }
    }

    warnings
}

#[cfg(test)]
pub mod tests {
    use super::*;
    use crate::cdxml::parser::parse_cdxml_document;
    use crate::export::cdxml::render_cdxml_document;
    use crate::model::graphics::{DrawingBracket, DrawingShape, ReactionArrow, TextAnnotation};

    #[test]
    fn test_to_cdxml_full_fidelity_serialization_and_render() {
        let mut mol = Molecule::new();

        // 1. Atoms: C, charged N+, custom label OH, radical
        let a1 = mol.add_atom("C", [100.0, 100.0]);
        let a2 = mol.add_atom("N", [140.0, 100.0]);
        if let Some(atom) = mol.get_atom_mut(a2) {
            atom.charge = 1;
        }
        let a3 = mol.add_atom("O", [180.0, 100.0]);
        if let Some(atom) = mol.get_atom_mut(a3) {
            atom.charge = -1;
            atom.custom_label = Some("O-".to_string());
        }

        // 2. Bonds with double position and wedge
        mol.add_bond(a1, a2, BondType::Double);
        if let Some(b) = mol.bonds.last_mut() {
            b.double_position = Some("Right".to_string());
        }
        mol.add_bond(a2, a3, BondType::Wedge);

        // 3. Shapes
        mol.shapes.push(DrawingShape {
            id: 10,
            shape_type: "rectangle".to_string(),
            start_pos: [50.0, 50.0],
            end_pos: [250.0, 150.0],
            corner_radius: Some(4.0),
            fill_type: Some("solid".to_string()),
            line_width: Some(1.2),
            line_style: Some("dashed".to_string()),
            stroke_color: None,
            fill_color: None,
            svg_path: None,
            z_order: None,
            rows: None,
            cols: None,
        });

        // 4. Reaction arrows
        mol.arrows.push(ReactionArrow {
            id: 20,
            start_pos: [260.0, 100.0],
            end_pos: [320.0, 100.0],
            arrow_type: "resonance".to_string(),
            stroke_style: None,
            arrowhead_start: None,
            arrowhead_end: None,
            fill_style: None,
            color: None,
            line_width: None,
            head_size: None,
            head_center_size: None,
            head_width: None,
        });

        // 5. Brackets
        mol.brackets.push(DrawingBracket {
            id: 30,
            bracket_type: "square".to_string(),
            start_pos: [40.0, 40.0],
            end_pos: [330.0, 160.0],
            subscript: Some("n".to_string()),
            usage: None,
            repeat_pattern: None,
            flip_type: None,
            color: None,
        });

        // 6. Text annotation
        mol.texts.push(TextAnnotation {
            id: 40,
            pos: [100.0, 180.0],
            text: "Yield: 95%".to_string(),
            format: None,
            font_family: Some("Arial".to_string()),
            font_size: Some(12.0),
            bold: Some(true),
            italic: None,
            color: None,
            alignment: Some("center".to_string()),
            line_spacing: None,
            max_width: None,
            bounding_box: Some([100.0, 180.0, 200.0, 200.0]),
            rotation_angle: None,
            runs: None,
        });

        let xml = to_cdxml(&mol);

        // Verify XML attributes
        assert!(
            xml.contains("Charge=\"1\""),
            "Must serialize positive charge"
        );
        assert!(
            xml.contains("Charge=\"-1\""),
            "Must serialize negative charge"
        );
        assert!(
            xml.contains("DoublePosition=\"Right\""),
            "Must serialize DoublePosition"
        );
        assert!(
            xml.contains("Display=\"WedgeBegin\""),
            "Must serialize WedgeBegin"
        );
        assert!(
            xml.contains("RectangleType=\"RoundEdge\""),
            "Must serialize RoundEdge"
        );
        assert!(
            xml.contains("LineType=\"Dashed\""),
            "Must serialize Dashed line"
        );
        assert!(
            xml.contains("ArrowheadType=\"Resonance\""),
            "Must serialize Resonance arrow"
        );
        assert!(
            xml.contains("BracketType=\"Square\""),
            "Must serialize Square bracket"
        );
        assert!(xml.contains("face=\"1\""), "Must serialize bold face");
        assert!(
            xml.contains("Justification=\"Center\""),
            "Must serialize Center justification"
        );

        // Verify roundtrip parsing and Skia rasterization succeeds without error
        let doc = parse_cdxml_document(&xml).expect("parse serialized cdxml");
        let pixmap = render_cdxml_document(&doc, 144, true).expect("render cdxml to pixmap");
        assert!(pixmap.width() > 0 && pixmap.height() > 0);
    }

    #[test]
    fn test_to_cdxml_preserves_document_settings_page_and_raster_fidelity() {
        let sample = r#"<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE CDXML SYSTEM "https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd" >
<CDXML
 CreationProgram="ChemDraw 22.0"
 LineWidth="1.2"
 BoldWidth="4.2"
 BondLength="30"
 BondSpacing="15"
 HashSpacing="2.8"
 MarginWidth="2.5"
 LabelSize="11"
>
<colortable>
 <color r="1" g="1" b="1"/>
 <color r="0" g="0" b="0"/>
 <color r="0.800" g="0.100" b="0.100"/>
</colortable>
<fonttable>
 <font id="1" charset="utf-8" name="Arial"/>
 <font id="3" charset="utf-8" name="Times New Roman"/>
</fonttable>
<page id="1" Width="540.00" Height="720.00" BoundingBox="0.00 0.00 540.00 720.00" PrintMargins="36.00 36.00 36.00 36.00">
  <fragment id="2">
    <n id="10" p="100.0 150.0">
      <t BoundingBox="95.0 145.0 115.0 155.0">
        <s font="3" size="10" face="96">CH3</s>
      </t>
    </n>
    <n id="11" p="130.0 150.0"/>
    <b id="12" B="10" E="11" Order="1" Display="WedgeBegin"/>
    <b id="13" B="11" E="14" Order="2"/>
    <n id="14" p="160.0 150.0">
      <t>
        <s font="3" size="10" face="96">O</s>
      </t>
    </n>
  </fragment>
  <arrow id="20" Head3D="300.00 200.00 0" Tail3D="200.00 200.00 0" ArrowheadType="Solid" color="4"/>
  <graphic id="21" GraphicType="Bracket" BracketType="Square" BoundingBox="80 120 180 180"/>
</page>
</CDXML>"#;
        let doc1 = parse_cdxml_document(sample).unwrap();
        let bounds1 = crate::export::cdxml::compute_document_logical_bounds(&doc1);
        let png1 = crate::render::export_cdxml_to_png(&doc1, 144, true).unwrap();

        let mol = doc1.merged_molecule();
        assert!(
            mol.cdxml_settings.is_some(),
            "Must copy cdxml_settings to merged Molecule"
        );
        assert!(mol.page.is_some(), "Must copy page to merged Molecule");
        assert_eq!(
            mol.color_table.len(),
            3,
            "Must copy color table to merged Molecule"
        );
        assert_eq!(
            mol.font_table.len(),
            2,
            "Must copy font table to merged Molecule"
        );

        let xml_reserialized = to_cdxml(&mol);

        // Verify that reserialized XML contains the document settings, colortable, fonttable, page
        assert!(xml_reserialized.contains("LineWidth=\"1.20\""));
        assert!(xml_reserialized.contains("BoldWidth=\"4.20\""));
        assert!(xml_reserialized.contains("BondLength=\"30.00\""));
        assert!(xml_reserialized.contains("BondSpacing=\"15.00\""));
        assert!(xml_reserialized.contains("HashSpacing=\"2.80\""));
        assert!(xml_reserialized.contains("<color r=\"0.800\" g=\"0.100\" b=\"0.100\"/>"));
        assert!(xml_reserialized.contains("Times New Roman"));
        assert!(xml_reserialized.contains("PrintMargins=\"36.00 36.00 36.00 36.00\""));

        let doc2 = parse_cdxml_document(&xml_reserialized).unwrap();
        let bounds2 = crate::export::cdxml::compute_document_logical_bounds(&doc2);
        let png2 = crate::render::export_cdxml_to_png(&doc2, 144, true).unwrap();

        println!("=== ORIGINAL XML ===\n{}", sample);
        println!("=== RESERIALIZED XML ===\n{}", xml_reserialized);
        assert_eq!(
            bounds1, bounds2,
            "Logical bounds must match exactly between original and reserialized"
        );

        let w1 = u32::from_be_bytes([png1[16], png1[17], png1[18], png1[19]]);
        let h1 = u32::from_be_bytes([png1[20], png1[21], png1[22], png1[23]]);
        let w2 = u32::from_be_bytes([png2[16], png2[17], png2[18], png2[19]]);
        let h2 = u32::from_be_bytes([png2[20], png2[21], png2[22], png2[23]]);

        assert_eq!(w1, w2, "Rendered PNG width must match exactly");
        assert_eq!(h1, h2, "Rendered PNG height must match exactly");
    }

    #[test]
    fn test_table_export_cdxml_and_svg() {
        let mut mol = Molecule::new();
        let table_id = mol.add_table([50.0, 50.0, 200.0, 150.0], 3, 2, 1.0);
        assert_eq!(table_id, 1);
        assert_eq!(mol.shapes.len(), 1);
        assert_eq!(mol.shapes[0].shape_type, "table");
        assert_eq!(mol.shapes[0].rows, Some(3));
        assert_eq!(mol.shapes[0].cols, Some(2));

        let cdxml = to_cdxml(&mol);
        assert!(cdxml.contains("<table id=\"1\" BoundingBox=\"50.00 50.00 200.00 150.00\">"));
        assert!(cdxml.contains("<page BoundsInParent="));
        assert!(cdxml.contains("<border Side=\"top\""));

        let svg = crate::export::svg::export_to_svg(&mol, &crate::model::ChemicalStyle::default());
        assert!(svg.contains("width=\"150.0\" height=\"100.0\""));
        assert!(svg.contains("<line x1="));
    }
}
