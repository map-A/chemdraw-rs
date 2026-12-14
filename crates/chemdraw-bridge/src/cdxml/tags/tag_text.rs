//! Tag Handler for `<t>` and `<s>`
//!
//! Parses CAD text boxes, formula formatting, typographic spans,
//! chemical element inferences, right-justified group inversion, and text justifications.

use super::tag_span::{parse_single_span, tokenize_formula_text};
use crate::cdxml::tree::XmlNode;
use crate::model::{GraphicEntity, TextSpan};
use std::collections::HashMap;

/// Convert atomic number into IUPAC chemical symbol
pub fn atomic_number_to_symbol(atomic_num: u8) -> &'static str {
    match atomic_num {
        1 => "H",
        2 => "He",
        3 => "Li",
        4 => "Be",
        5 => "B",
        6 => "C",
        7 => "N",
        8 => "O",
        9 => "F",
        10 => "Ne",
        11 => "Na",
        12 => "Mg",
        13 => "Al",
        14 => "Si",
        15 => "P",
        16 => "S",
        17 => "Cl",
        18 => "Ar",
        19 => "K",
        20 => "Ca",
        21 => "Sc",
        22 => "Ti",
        23 => "V",
        24 => "Cr",
        25 => "Mn",
        26 => "Fe",
        27 => "Co",
        28 => "Ni",
        29 => "Cu",
        30 => "Zn",
        31 => "Ga",
        32 => "Ge",
        33 => "As",
        34 => "Se",
        35 => "Br",
        36 => "Kr",
        53 => "I",
        _ => "C",
    }
}

/// Infer chemical element symbol from text label prefix
pub fn infer_element_from_label(label: &str) -> &'static str {
    let trimmed = label.trim();
    if trimmed.starts_with("Cl") {
        "Cl"
    } else if trimmed.starts_with("Br") {
        "Br"
    } else if trimmed.starts_with("Si") {
        "Si"
    } else if trimmed.starts_with("Se") {
        "Se"
    } else if trimmed.starts_with('O') {
        "O"
    } else if trimmed.starts_with('N') {
        "N"
    } else if trimmed.starts_with('S') {
        "S"
    } else if trimmed.starts_with('P') {
        "P"
    } else if trimmed.starts_with('F') {
        "F"
    } else if trimmed.starts_with('I') {
        "I"
    } else if trimmed.starts_with('B') {
        "B"
    } else if trimmed.starts_with('H') {
        "H"
    } else {
        "C"
    }
}

/// Parse all formatted `<s>` text runs from `<t>` node
pub fn parse_text_spans_from_node(
    t_node: &XmlNode,
    default_font_size: f32,
    font_table: &HashMap<String, String>,
) -> (String, Vec<TextSpan>) {
    let parent_color_idx = t_node.attr("color").and_then(|v| v.parse::<usize>().ok());
    let mut spans = Vec::new();
    let mut full_text = String::new();

    for child in &t_node.children {
        if child.tag == "s" {
            parse_single_span(
                child,
                default_font_size,
                parent_color_idx,
                font_table,
                &mut spans,
                &mut full_text,
            );
        }
    }

    if spans.is_empty() {
        let txt = t_node.collect_all_text();
        let trimmed = txt.trim().to_string();
        if !trimmed.is_empty() {
            full_text = trimmed.clone();
            let mut span = TextSpan::plain(trimmed);
            span.font_size = default_font_size;
            span.color_idx = parent_color_idx;
            spans.push(span);
        }
    }

    (full_text, spans)
}

/// Invert functional groups when attached on the left with right-justification,
/// re-tokenizing formula subscripts/superscripts while preserving typography metadata.
pub fn swap_right_justified_label(spans: &[TextSpan], raw_label: &str) -> (Vec<TextSpan>, String) {
    let lbl = raw_label.trim();
    if lbl.is_empty() || spans.is_empty() {
        return (spans.to_vec(), raw_label.to_string());
    }

    let swapped = match lbl {
        "CH3" => "H3C",
        "CH2" => "H2C",
        "OH" => "HO",
        "OH2" => "H2O",
        "O-" => "-O",
        "SH" => "HS",
        "NH" => "HN",
        "NH2" => "H2N",
        "NH3" => "H3N",
        "NH3+" => "H3N+",
        "OCH3" => "H3CO",
        "OMe" => "MeO",
        "OEt" => "EtO",
        "OPr" => "PrO",
        "OBu" => "BuO",
        "OBn" => "BnO",
        "OAc" => "AcO",
        "NO2" => "O2N",
        "CF3" => "F3C",
        "CCl3" => "Cl3C",
        "CN" => "NC",
        "NC" => "CN",
        "CO2H" => "HO2C",
        "COOH" => "HOOC",
        "CO2Me" => "MeO2C",
        "COOMe" => "MeOOC",
        "CO2Et" => "EtO2C",
        "COOEt" => "EtOOC",
        "CO2R" => "RO2C",
        "CHO" => "OHC",
        "CH2OH" => "HOCH2",
        "SO3H" => "HO3S",
        "SO2Cl" => "ClO2S",
        _ => return (spans.to_vec(), raw_label.to_string()),
    };

    let base_font = spans.iter().find_map(|s| s.font_family.clone());
    let base_size = spans
        .iter()
        .filter(|s| !s.is_subscript && !s.is_superscript)
        .map(|s| s.font_size)
        .fold(0.0f32, f32::max);
    let eff_size = if base_size > 0.5 {
        base_size
    } else {
        spans[0].font_size
    };
    let is_bold = spans[0].is_bold;
    let is_italic = spans[0].is_italic;
    let is_underline = spans[0].is_underline;
    let color_idx = spans[0].color_idx;

    let mut out = Vec::new();
    tokenize_formula_text(
        swapped,
        base_font,
        eff_size,
        is_bold,
        is_italic,
        is_underline,
        color_idx,
        &mut out,
    );
    (out, swapped.to_string())
}

/// Build two vertically stacked spans for `LabelAlignment="Above" | "Below"` (`LineStarts` attr)
/// supporting `NH`, `NH2`, `CH`, `CH2`, `OH`, `SH`, `PH`, `BH`, `SiH`, `SiH2`.
pub fn build_stacked_nh_spans(spans: &[TextSpan], align_below: bool) -> Vec<TextSpan> {
    build_stacked_vertical_label_spans(spans, "NH", align_below).unwrap_or_else(|| spans.to_vec())
}

pub fn build_stacked_vertical_label_spans(
    spans: &[TextSpan],
    raw_label: &str,
    align_below: bool,
) -> Option<Vec<TextSpan>> {
    let split = match raw_label.trim() {
        "NH" | "HN" => Some(("N", "H")),
        "NH2" | "H2N" => Some(("N", "H2")),
        "CH" | "HC" => Some(("C", "H")),
        "CH2" | "H2C" => Some(("C", "H2")),
        "OH" | "HO" => Some(("O", "H")),
        "SH" | "HS" => Some(("S", "H")),
        "PH" | "HP" => Some(("P", "H")),
        "BH" | "HB" => Some(("B", "H")),
        "SiH" | "HSi" => Some(("Si", "H")),
        "SiH2" | "H2Si" => Some(("Si", "H2")),
        _ => None,
    }?;

    let base_font = spans.iter().find_map(|s| s.font_family.clone());
    let base_size = spans.first().map(|s| s.font_size).unwrap_or(10.0);
    let is_bold = spans.first().map(|s| s.is_bold).unwrap_or(false);
    let is_italic = spans.first().map(|s| s.is_italic).unwrap_or(false);
    let is_underline = spans.first().map(|s| s.is_underline).unwrap_or(false);
    let color_idx = spans.first().and_then(|s| s.color_idx);

    let (top, bot) = if align_below {
        (split.0, split.1)
    } else {
        (split.1, split.0)
    };

    let mut out = Vec::new();
    tokenize_formula_text(
        top,
        base_font.clone(),
        base_size,
        is_bold,
        is_italic,
        is_underline,
        color_idx,
        &mut out,
    );
    out.push(TextSpan {
        text: "\n".to_string(),
        font_family: base_font.clone(),
        font_size: base_size,
        is_subscript: false,
        is_superscript: false,
        is_bold,
        is_italic,
        is_underline,
        color_idx,
    });
    tokenize_formula_text(
        bot,
        base_font,
        base_size,
        is_bold,
        is_italic,
        is_underline,
        color_idx,
        &mut out,
    );
    Some(out)
}

/// Parse standalone `<t>` text boxes (top-level or inside graphics containers)
pub fn parse_standalone_text(
    node: &XmlNode,
    offset: [f32; 2],
    font_table: &HashMap<String, String>,
    z: usize,
    default_caption_size: f32,
    next_id: &mut usize,
    text_boxes: &mut Vec<(usize, GraphicEntity)>,
) {
    if node.attr("Visible") == Some("no") {
        return;
    }

    let bbox = parse_optional_bbox(node.attr("BoundingBox"), offset);
    let pos = if let Some(p_str) = node.attr("p") {
        let parts: Vec<f32> = p_str
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        if parts.len() >= 2 {
            [parts[0] + offset[0], parts[1] + offset[1]]
        } else {
            bbox.map(|b| [b[0], b[1]]).unwrap_or([offset[0], offset[1]])
        }
    } else {
        bbox.map(|b| [b[0], b[1]]).unwrap_or([offset[0], offset[1]])
    };

    let justification = node
        .attr("Justification")
        .or_else(|| node.attr("CaptionJustification"))
        .or_else(|| node.attr("LabelJustification"))
        .map(|s| s.to_string());
    let rotation_deg = node
        .attr("RotationAngle")
        .and_then(|s| s.parse::<f32>().ok())
        .map(|raw| raw / 65536.0)
        .unwrap_or(0.0);
    let line_height_pt = node
        .attr("LineHeight")
        .and_then(|s| s.parse::<f32>().ok())
        .filter(|&v| v > 0.5);

    let (_, mut spans) = parse_text_spans_from_node(node, default_caption_size, font_table);
    if let Some(ls) = node.attr("LineStarts") {
        apply_line_starts(&mut spans, ls);
    }
    if !spans.is_empty() {
        text_boxes.push((
            z,
            GraphicEntity::TextBox {
                id: *next_id,
                pos,
                spans,
                bounding_box: bbox,
                justification,
                rotation_deg,
                line_height_pt,
                max_width: None,
            },
        ));
        *next_id += 1;
    }
}

fn apply_line_starts(spans: &mut [TextSpan], line_starts_attr: &str) {
    let mut breaks: Vec<usize> = line_starts_attr
        .split_whitespace()
        .filter_map(|s| s.parse::<usize>().ok())
        .collect();
    let total_chars: usize = spans.iter().map(|s| s.text.chars().count()).sum();
    breaks.retain(|&idx| idx > 0 && idx < total_chars);
    if breaks.is_empty() {
        return;
    }
    let full: String = spans.iter().map(|s| s.text.as_str()).collect();
    let chars: Vec<char> = full.chars().collect();
    let mut insert_at = Vec::new();
    for b in breaks {
        if !matches!(chars.get(b.wrapping_sub(1)), Some('\n' | '\r')) {
            insert_at.push(b);
        }
    }
    if insert_at.is_empty() {
        return;
    }
    let mut cursor = 0usize;
    for sp in spans.iter_mut() {
        let len = sp.text.chars().count();
        let local: Vec<usize> = insert_at
            .iter()
            .copied()
            .filter(|&b| b > cursor && b <= cursor + len)
            .map(|b| b - cursor)
            .collect();
        if !local.is_empty() {
            let mut out = String::with_capacity(sp.text.len() + local.len());
            for (ci, ch) in sp.text.chars().enumerate() {
                if local.contains(&ci) {
                    out.push('\n');
                }
                out.push(ch);
            }
            if local.contains(&len) {
                out.push('\n');
            }
            sp.text = out;
        }
        cursor += len;
    }
}

fn parse_optional_bbox(attr: Option<&str>, offset: [f32; 2]) -> Option<[f32; 4]> {
    let parts: Vec<f32> = attr?
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    if parts.len() >= 4 {
        Some([
            parts[0].min(parts[2]) + offset[0],
            parts[1].min(parts[3]) + offset[1],
            parts[0].max(parts[2]) + offset[0],
            parts[1].max(parts[3]) + offset[1],
        ])
    } else {
        None
    }
}
