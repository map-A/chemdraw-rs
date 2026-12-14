//! Graphic entity and arrow/bracket types shared across ChemDraw models and renderers.

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct TextSpan {
    pub text: String,
    pub font_family: Option<String>,
    pub font_size: f32,
    pub is_subscript: bool,
    pub is_superscript: bool,
    pub is_bold: bool,
    pub is_italic: bool,
    #[serde(default)]
    pub is_underline: bool,
    pub color_idx: Option<usize>,
}

impl TextSpan {
    pub fn plain(text: impl Into<String>) -> Self {
        Self {
            text: text.into(),
            font_family: None,
            font_size: 10.0,
            is_subscript: false,
            is_superscript: false,
            is_bold: false,
            is_italic: false,
            is_underline: false,
            color_idx: None,
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum ArrowType {
    Full,
    HalfLeft,
    HalfRight,
    Resonance,
    Equilibrium,
    Retrosynthetic,
    Hollow,
    NoHead,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum BracketType {
    Square,
    Round,
    Curly,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum GraphicEntity {
    Line {
        id: usize,
        start: [f32; 2],
        end: [f32; 2],
        stroke_width: f32,
        #[serde(default)]
        dashed: bool,
        #[serde(default)]
        color_idx: Option<usize>,
    },
    Arrow {
        id: usize,
        start: [f32; 2],
        end: [f32; 2],
        arrow_type: ArrowType,
        head_size: f32,
        stroke_width: f32,
        #[serde(default)]
        dashed: bool,
        #[serde(default)]
        color_idx: Option<usize>,
        #[serde(default)]
        fill_color_idx: Option<usize>,
        #[serde(default)]
        shaft_spacing: Option<f32>,
        #[serde(default)]
        head_width: Option<f32>,
        #[serde(default)]
        head_center_size: Option<f32>,
        #[serde(default)]
        center: Option<[f32; 2]>,
        #[serde(default)]
        angular_size: Option<f32>,
    },
    Bracket {
        id: usize,
        bounds: [f32; 4],
        bracket_type: BracketType,
        charge_label: Option<String>,
        #[serde(default)]
        color_idx: Option<usize>,
        #[serde(default)]
        lip_size: Option<f32>,
        #[serde(default)]
        single_sided: bool,
    },
    TextBox {
        id: usize,
        pos: [f32; 2],
        spans: Vec<TextSpan>,
        bounding_box: Option<[f32; 4]>,
        #[serde(default)]
        justification: Option<String>,
        #[serde(default)]
        rotation_deg: f32,
        #[serde(default)]
        line_height_pt: Option<f32>,
        #[serde(default, skip_serializing_if = "Option::is_none")]
        max_width: Option<f32>,
    },
    Circle {
        id: usize,
        center: [f32; 2],
        radius: f32,
        stroke_width: f32,
        filled: bool,
        #[serde(default)]
        dashed: bool,
        #[serde(default)]
        color_idx: Option<usize>,
        #[serde(default)]
        fill_color_idx: Option<usize>,
    },
    Oval {
        id: usize,
        center: [f32; 2],
        radius_x: f32,
        radius_y: f32,
        stroke_width: f32,
        filled: bool,
        #[serde(default)]
        dashed: bool,
        #[serde(default)]
        color_idx: Option<usize>,
        #[serde(default)]
        fill_color_idx: Option<usize>,
        #[serde(default)]
        shaded: bool,
        #[serde(default)]
        rotation: f32,
        #[serde(default)]
        basis_u: Option<[f32; 2]>,
        #[serde(default)]
        basis_v: Option<[f32; 2]>,
    },
    Rectangle {
        id: usize,
        bounds: [f32; 4],
        stroke_width: f32,
        filled: bool,
        #[serde(default)]
        dashed: bool,
        #[serde(default)]
        color_idx: Option<usize>,
        #[serde(default)]
        fill_color_idx: Option<usize>,
        #[serde(default)]
        corner_radius: Option<f32>,
        #[serde(default)]
        shaded: bool,
        #[serde(default)]
        shadow_size: Option<f32>,
        #[serde(default)]
        shadow_dir: Option<[f32; 2]>,
    },
    Arc {
        id: usize,
        center: [f32; 2],
        radius: f32,
        start_angle: f32,
        end_angle: f32,
        stroke_width: f32,
        #[serde(default)]
        color_idx: Option<usize>,
    },
    PlasmidMap {
        id: usize,
        center: [f32; 2],
        radius: f32,
        num_base_pairs: usize,
    },
    Curve {
        id: usize,
        points: Vec<[f32; 2]>,
        arrow_head: bool,
        stroke_width: f32,
        #[serde(default)]
        filled: bool,
        #[serde(default)]
        shaded: bool,
        #[serde(default)]
        closed: bool,
        #[serde(default)]
        dashed: bool,
        #[serde(default)]
        color_idx: Option<usize>,
        #[serde(default)]
        fill_color_idx: Option<usize>,
    },
    Polygon {
        id: usize,
        points: Vec<[f32; 2]>,
        stroke_width: f32,
        filled: bool,
        #[serde(default)]
        shaded: bool,
        #[serde(default)]
        color_idx: Option<usize>,
    },
    Lobe {
        id: usize,
        base: [f32; 2],
        tip: [f32; 2],
        stroke_width: f32,
        filled: bool,
        shaded: bool,
        #[serde(default)]
        dashed: bool,
        #[serde(default)]
        color_idx: Option<usize>,
    },
    Image {
        id: usize,
        bounds: [f32; 4],
        width: u32,
        height: u32,
        #[serde(skip)]
        rgba: Vec<u8>,
    },
    Table {
        id: usize,
        bounds: [f32; 4],
        rows: usize,
        cols: usize,
        stroke_width: f32,
        #[serde(default)]
        color_idx: Option<usize>,
    },
    Path {
        id: usize,
        d: String,
        bounds: [f32; 4],
        offset: [f32; 2],
        stroke_width: f32,
        #[serde(default)]
        color_idx: Option<usize>,
        #[serde(default)]
        fill_color_idx: Option<usize>,
        #[serde(default)]
        filled: bool,
    },
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct TextRun {
    pub text: String,
    #[serde(
        rename = "fontFamily",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub font_family: Option<String>,
    #[serde(rename = "fontSize", default, skip_serializing_if = "Option::is_none")]
    pub font_size: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bold: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub italic: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub underline: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub subscript: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub superscript: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct ReactionArrow {
    pub id: usize,
    pub start_pos: [f32; 2],
    pub end_pos: [f32; 2],
    pub arrow_type: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stroke_style: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub arrowhead_start: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub arrowhead_end: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub fill_style: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
    #[serde(rename = "lineWidth", default, skip_serializing_if = "Option::is_none")]
    pub line_width: Option<f32>,
    #[serde(rename = "headSize", default, skip_serializing_if = "Option::is_none")]
    pub head_size: Option<f32>,
    #[serde(
        rename = "headCenterSize",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub head_center_size: Option<f32>,
    #[serde(rename = "headWidth", default, skip_serializing_if = "Option::is_none")]
    pub head_width: Option<f32>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct DrawingBracket {
    pub id: usize,
    pub start_pos: [f32; 2],
    pub end_pos: [f32; 2],
    pub bracket_type: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub subscript: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub usage: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub repeat_pattern: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub flip_type: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct TextAnnotation {
    pub id: usize,
    pub pos: [f32; 2],
    pub text: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub format: Option<String>,
    #[serde(
        rename = "fontFamily",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub font_family: Option<String>,
    #[serde(rename = "fontSize", default, skip_serializing_if = "Option::is_none")]
    pub font_size: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bold: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub italic: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub alignment: Option<String>,
    #[serde(
        rename = "boundingBox",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub bounding_box: Option<[f32; 4]>,
    #[serde(
        rename = "rotationAngle",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub rotation_angle: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub runs: Option<Vec<TextRun>>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub line_spacing: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub max_width: Option<f32>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct EmbeddedGraphic {
    pub id: usize,
    pub bounding_box: [f32; 4],
    pub image_data: Vec<u8>,
    pub format: String,
    #[serde(rename = "zOrder", default, skip_serializing_if = "Option::is_none")]
    pub z_order: Option<i32>,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize, PartialEq)]
pub struct DrawingShape {
    pub id: usize,
    pub shape_type: String,
    pub start_pos: [f32; 2],
    pub end_pos: [f32; 2],
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stroke_color: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub fill_color: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub line_width: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub line_style: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub svg_path: Option<String>,
    #[serde(rename = "zOrder", default, skip_serializing_if = "Option::is_none")]
    pub z_order: Option<i32>,
    #[serde(
        rename = "cornerRadius",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub corner_radius: Option<f32>,
    #[serde(rename = "fillType", default, skip_serializing_if = "Option::is_none")]
    pub fill_type: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub rows: Option<usize>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub cols: Option<usize>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct ElementGroup {
    pub id: usize,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub atom_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub bond_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub arrow_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub bracket_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub text_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub shape_ids: Vec<usize>,
}

/// Resolve a ChemDraw palette index (`0 => black`, `1 => white`, `2+ => palette[i-2]` or standard color) to `#rrggbb`.
pub fn resolve_standard_or_palette_hex(
    color_idx: Option<usize>,
    color_palette: &[[f32; 3]],
) -> Option<String> {
    let idx = color_idx?;
    let rgb = match idx {
        0 => [0.0, 0.0, 0.0],
        1 => [1.0, 1.0, 1.0],
        i if i >= 2 => {
            if let Some(col) = color_palette.get(i - 2) {
                *col
            } else {
                match i {
                    2 => [1.0, 1.0, 1.0],
                    3 => [0.0, 0.0, 0.0],
                    4 => [1.0, 0.0, 0.0],
                    5 => [1.0, 1.0, 0.0],
                    6 => [0.0, 1.0, 0.0],
                    7 => [0.0, 1.0, 1.0],
                    8 => [0.0, 0.0, 1.0],
                    9 => [1.0, 0.0, 1.0],
                    _ => return None,
                }
            }
        }
        _ => return None,
    };
    let r = (rgb[0].clamp(0.0, 1.0) * 255.0).round() as u8;
    let g = (rgb[1].clamp(0.0, 1.0) * 255.0).round() as u8;
    let b = (rgb[2].clamp(0.0, 1.0) * 255.0).round() as u8;
    Some(format!("#{:02x}{:02x}{:02x}", r, g, b))
}

#[inline]
fn estimate_char_width(ch: char, eff_size: f32, is_bold: bool) -> f32 {
    let base = if ch == ' ' || ch == '\t' {
        0.28
    } else if !ch.is_ascii() && ('\u{2E80}'..='\u{9FFF}').contains(&ch)
        || ('\u{AC00}'..='\u{D7AF}').contains(&ch)
        || ('\u{3040}'..='\u{30FF}').contains(&ch)
        || ('\u{FF00}'..='\u{FFEF}').contains(&ch)
    {
        0.96
    } else if ch.is_ascii_uppercase() || matches!(ch, 'W' | 'M' | 'w' | 'm') {
        0.66
    } else if matches!(
        ch,
        'i' | 'l' | 'I' | '1' | '.' | ',' | ':' | ';' | '!' | '|' | '\'' | '-'
    ) {
        0.30
    } else {
        0.54
    };
    let weight_mul = if is_bold { 1.07 } else { 1.0 };
    eff_size * base * weight_mul
}

/// Estimate horizontal ink advance width of a single `TextSpan` in PostScript points.
pub fn estimate_span_width(sp: &TextSpan) -> f32 {
    let eff = if sp.is_subscript || sp.is_superscript {
        sp.font_size.max(1.0) * 0.75
    } else {
        sp.font_size.max(1.0)
    };
    sp.text
        .chars()
        .map(|ch| estimate_char_width(ch, eff, sp.is_bold))
        .sum()
}

/// Split `spans` by explicit newlines AND optional `max_width` word/CJK wrap while preserving per-run styling.
pub fn wrap_text_spans(spans: &[TextSpan], max_width: Option<f32>) -> Vec<Vec<TextSpan>> {
    let mut hard_lines: Vec<Vec<TextSpan>> = vec![Vec::new()];
    for sp in spans {
        let norm = sp.text.replace("\r\n", "\n").replace('\r', "\n");
        for (idx, part) in norm.split('\n').enumerate() {
            if idx > 0 {
                hard_lines.push(Vec::new());
            }
            if !part.is_empty() || spans.len() == 1 {
                let mut cloned = sp.clone();
                cloned.text = part.to_string();
                if let Some(last) = hard_lines.last_mut() {
                    last.push(cloned);
                }
            }
        }
    }

    let Some(limit) = max_width.filter(|&w| w.is_finite() && w > 8.0) else {
        return hard_lines;
    };

    let mut wrapped: Vec<Vec<TextSpan>> = Vec::with_capacity(hard_lines.len());
    for line_spans in hard_lines {
        if line_spans.is_empty() {
            wrapped.push(Vec::new());
            continue;
        }
        let mut cur_line: Vec<TextSpan> = Vec::new();
        let mut cur_w = 0.0f32;
        for sp in line_spans {
            let eff = if sp.is_subscript || sp.is_superscript {
                sp.font_size.max(1.0) * 0.75
            } else {
                sp.font_size.max(1.0)
            };
            let mut token_buf = String::new();
            let flush_piece = |piece: &str,
                               piece_w: f32,
                               sp: &TextSpan,
                               cur_line: &mut Vec<TextSpan>,
                               cur_w: &mut f32,
                               wrapped: &mut Vec<Vec<TextSpan>>| {
                if piece.is_empty() {
                    return;
                }
                if !cur_line.is_empty() && *cur_w + piece_w > limit {
                    wrapped.push(std::mem::take(cur_line));
                    *cur_w = 0.0;
                    let trimmed = piece.trim_start();
                    if trimmed.is_empty() {
                        return;
                    }
                    let trimmed_w: f32 = trimmed
                        .chars()
                        .map(|c| estimate_char_width(c, eff, sp.is_bold))
                        .sum();
                    let mut seg = sp.clone();
                    seg.text = trimmed.to_string();
                    cur_line.push(seg);
                    *cur_w += trimmed_w;
                    return;
                }
                if let Some(last) = cur_line.last_mut()
                    && last.font_family == sp.font_family
                    && (last.font_size - sp.font_size).abs() < 1e-3
                    && last.is_bold == sp.is_bold
                    && last.is_italic == sp.is_italic
                    && last.is_underline == sp.is_underline
                    && last.is_subscript == sp.is_subscript
                    && last.is_superscript == sp.is_superscript
                    && last.color_idx == sp.color_idx
                {
                    last.text.push_str(piece);
                } else {
                    let mut seg = sp.clone();
                    seg.text = piece.to_string();
                    cur_line.push(seg);
                }
                *cur_w += piece_w;
            };

            // Segment into word tokens / CJK chars so ASCII words stay intact while CJK wraps naturally
            for ch in sp.text.chars() {
                if ch.is_whitespace() || !ch.is_ascii() {
                    if !token_buf.is_empty() {
                        let tw: f32 = token_buf
                            .chars()
                            .map(|c| estimate_char_width(c, eff, sp.is_bold))
                            .sum();
                        flush_piece(&token_buf, tw, &sp, &mut cur_line, &mut cur_w, &mut wrapped);
                        token_buf.clear();
                    }
                    let cw = estimate_char_width(ch, eff, sp.is_bold);
                    let mut single = [0u8; 4];
                    let s = ch.encode_utf8(&mut single);
                    flush_piece(s, cw, &sp, &mut cur_line, &mut cur_w, &mut wrapped);
                } else {
                    token_buf.push(ch);
                }
            }
            if !token_buf.is_empty() {
                let tw: f32 = token_buf
                    .chars()
                    .map(|c| estimate_char_width(c, eff, sp.is_bold))
                    .sum();
                flush_piece(&token_buf, tw, &sp, &mut cur_line, &mut cur_w, &mut wrapped);
            }
        }
        if !cur_line.is_empty() {
            wrapped.push(cur_line);
        }
    }
    if wrapped.is_empty() {
        wrapped.push(Vec::new());
    }
    wrapped
}

/// Compute tight geometric world bounding box `[x0, y0, x1, y1]` for a `GraphicEntity::TextBox`
/// relative to its alphabetic line-1 baseline anchor `pos`.
pub fn compute_textbox_tight_bbox(
    pos: [f32; 2],
    spans: &[TextSpan],
    justification: Option<&str>,
    rotation_deg: f32,
    line_height_pt: Option<f32>,
    max_width: Option<f32>,
) -> [f32; 4] {
    let wrapped = wrap_text_spans(spans, max_width);
    let mut line_max_sizes = Vec::with_capacity(wrapped.len());
    let mut line_widths = Vec::with_capacity(wrapped.len());
    for line in &wrapped {
        let mut msz = 0.0f32;
        let mut w = 0.0f32;
        for sp in line {
            msz = msz.max(sp.font_size);
            w += estimate_span_width(sp);
        }
        line_max_sizes.push(if msz > 0.1 { msz } else { 12.0 });
        line_widths.push(w);
    }
    let first_sz = line_max_sizes.first().copied().unwrap_or(12.0);
    let last_sz = line_max_sizes.last().copied().unwrap_or(12.0);
    let ref_sz = line_max_sizes
        .iter()
        .skip(1)
        .copied()
        .fold(0.0f32, f32::max)
        .max(first_sz);
    let ratio = if let Some(lh) = line_height_pt {
        (lh / ref_sz.max(1.0)).clamp(0.4, 3.0)
    } else {
        1.15
    };
    let mut dy = 0.0f32;
    for sz in line_max_sizes.iter().skip(1) {
        dy += *sz * ratio;
    }

    let content_max_w = line_widths.iter().copied().fold(0.0f32, f32::max).max(
        max_width
            .filter(|w| w.is_finite() && *w > 8.0)
            .unwrap_or(16.0),
    );
    let align_lc = justification
        .map(|s| s.to_ascii_lowercase())
        .unwrap_or_default();
    let (x_min_rel, x_max_rel) = match align_lc.as_str() {
        "center" | "stacked_center" => (-content_max_w * 0.5, content_max_w * 0.5),
        "right" | "stacked_right" => (-content_max_w, 0.0),
        _ => (0.0, content_max_w),
    };
    let y_min_rel = -(0.88 * first_sz).max(8.0);
    let y_max_rel = dy + (0.32 * last_sz).max(3.5);

    if rotation_deg.abs() <= 0.05 {
        return [
            pos[0] + x_min_rel,
            pos[1] + y_min_rel,
            pos[0] + x_max_rel,
            pos[1] + y_max_rel,
        ];
    }

    let rad = rotation_deg.to_radians();
    let (sin_t, cos_t) = rad.sin_cos();
    let corners = [
        [x_min_rel, y_min_rel],
        [x_max_rel, y_min_rel],
        [x_max_rel, y_max_rel],
        [x_min_rel, y_max_rel],
    ];
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    for [cx, cy] in corners {
        let rx = pos[0] + cx * cos_t - cy * sin_t;
        let ry = pos[1] + cx * sin_t + cy * cos_t;
        min_x = min_x.min(rx);
        min_y = min_y.min(ry);
        max_x = max_x.max(rx);
        max_y = max_y.max(ry);
    }
    [min_x, min_y, max_x, max_y]
}

/// Parse chemical formula text (e.g. `H2O`, `CH3COOH`, `Fe3+`, `SO4^2-`) into styled `TextSpan`s,
/// preserving explicit newlines cleanly.
pub fn parse_formula_to_text_spans(
    text: &str,
    font_family: Option<String>,
    font_size: f32,
    bold: bool,
    italic: bool,
    underline: bool,
    color_idx: Option<usize>,
) -> Vec<TextSpan> {
    let make_span = |txt: String, is_subscript: bool, is_superscript: bool| TextSpan {
        text: txt,
        font_family: font_family.clone(),
        font_size,
        is_subscript,
        is_superscript,
        is_bold: bold,
        is_italic: italic,
        is_underline: underline,
        color_idx,
    };

    let mut spans: Vec<TextSpan> = Vec::new();
    let chars: Vec<char> = text.chars().collect();
    let n = chars.len();
    let mut i = 0usize;
    let mut buf = String::new();

    while i < n {
        let ch = chars[i];
        if ch == '^' && i + 1 < n {
            if !buf.is_empty() {
                spans.push(make_span(std::mem::take(&mut buf), false, false));
            }
            i += 1;
            let mut sup = String::new();
            while i < n && (chars[i].is_ascii_digit() || chars[i] == '+' || chars[i] == '-') {
                sup.push(chars[i]);
                i += 1;
            }
            if !sup.is_empty() {
                spans.push(make_span(sup, false, true));
            } else {
                buf.push('^');
            }
            continue;
        }
        if ch.is_ascii_digit() {
            let prev = if i > 0 { Some(chars[i - 1]) } else { None };
            let next = if i + 1 < n { Some(chars[i + 1]) } else { None };
            let is_after_chem =
                prev.is_some_and(|p| p.is_ascii_alphabetic() || matches!(p, ')' | ']' | '}'));
            let has_trailing_charge = next.is_some_and(|nx| nx == '+' || nx == '-');
            if is_after_chem {
                if !buf.is_empty() {
                    spans.push(make_span(std::mem::take(&mut buf), false, false));
                }
                let mut num = String::new();
                while i < n && chars[i].is_ascii_digit() {
                    num.push(chars[i]);
                    i += 1;
                }
                let next_after = if i < n { Some(chars[i]) } else { None };
                if matches!(next_after, Some('+') | Some('-')) && has_trailing_charge
                    || matches!(next_after, Some('+') | Some('-'))
                {
                    // e.g. Fe3+ -> trailing "3+" as superscript only when no preceding count
                    let is_charge_pair = num.len() == 1 && next_after.is_some();
                    if is_charge_pair {
                        num.push(chars[i]);
                        i += 1;
                        spans.push(make_span(num, false, true));
                    } else {
                        spans.push(make_span(num, true, false));
                    }
                } else {
                    spans.push(make_span(num, true, false));
                }
                continue;
            }
        }
        if (ch == '+' || ch == '-')
            && i > 0
            && (chars[i - 1].is_ascii_alphanumeric() || matches!(chars[i - 1], ')' | ']' | '}'))
        {
            let next = if i + 1 < n { Some(chars[i + 1]) } else { None };
            let standalone_op = i >= 1 && chars[i - 1] == ' ' && next.is_none_or(|c| c == ' ');
            if !standalone_op
                && next.is_none_or(|c| c.is_whitespace() || c == ',' || c == ')' || c == '\n')
            {
                if !buf.is_empty() {
                    spans.push(make_span(std::mem::take(&mut buf), false, false));
                }
                spans.push(make_span(ch.to_string(), false, true));
                i += 1;
                continue;
            }
        }
        buf.push(ch);
        i += 1;
    }
    if !buf.is_empty() || spans.is_empty() {
        spans.push(make_span(buf, false, false));
    }
    spans
}

/// Project an XCDX `GraphicEntity` into the frontend-compatible `Molecule` DTO lists
/// (`arrows`, `brackets`, `texts`, `shapes`).
pub fn project_graphic_entity_into_molecule(
    entity: &GraphicEntity,
    resolved_bbox: Option<[f32; 4]>,
    color_palette: &[[f32; 3]],
    out: &mut super::Molecule,
) {
    match entity {
        GraphicEntity::Arrow {
            id,
            start,
            end,
            arrow_type,
            stroke_width,
            center,
            dashed,
            color_idx,
            head_size,
            head_center_size,
            head_width,
            ..
        } => {
            let at_str = if center.is_some() {
                match arrow_type {
                    ArrowType::HalfLeft | ArrowType::HalfRight => "curved_half",
                    _ => "curved",
                }
            } else {
                match arrow_type {
                    ArrowType::Resonance => "resonance",
                    ArrowType::Equilibrium => "equilibrium",
                    ArrowType::Retrosynthetic => "retrosynthetic",
                    _ => "reaction",
                }
            };
            out.arrows.push(ReactionArrow {
                id: *id,
                start_pos: *start,
                end_pos: *end,
                arrow_type: at_str.to_string(),
                stroke_style: Some(if *dashed { "dashed" } else { "solid" }.to_string()),
                arrowhead_start: None,
                arrowhead_end: Some(
                    match arrow_type {
                        ArrowType::HalfLeft => "half_left",
                        ArrowType::HalfRight => "half_right",
                        ArrowType::NoHead => "none",
                        _ => "full",
                    }
                    .to_string(),
                ),
                fill_style: Some(
                    if *arrow_type == ArrowType::Hollow {
                        "closed"
                    } else {
                        "filled"
                    }
                    .to_string(),
                ),
                color: resolve_standard_or_palette_hex(*color_idx, color_palette),
                line_width: Some(*stroke_width),
                head_size: Some(*head_size),
                head_center_size: *head_center_size,
                head_width: *head_width,
            });
        }
        GraphicEntity::Bracket {
            id,
            bounds,
            bracket_type,
            charge_label,
            color_idx,
            ..
        } => {
            let bt_str = match bracket_type {
                BracketType::Round => "curve",
                BracketType::Curly => "curly",
                _ => "square",
            };
            out.brackets.push(DrawingBracket {
                id: *id,
                start_pos: [bounds[0], bounds[1]],
                end_pos: [bounds[2], bounds[3]],
                bracket_type: bt_str.to_string(),
                subscript: charge_label.clone(),
                usage: None,
                repeat_pattern: None,
                flip_type: None,
                color: resolve_standard_or_palette_hex(*color_idx, color_palette),
            });
        }
        GraphicEntity::TextBox {
            id,
            pos,
            spans,
            bounding_box,
            justification,
            rotation_deg,
            line_height_pt,
            max_width,
        } => {
            let text = spans
                .iter()
                .map(|s| s.text.as_str())
                .collect::<Vec<_>>()
                .join("");
            let runs: Vec<TextRun> = spans
                .iter()
                .map(|s| TextRun {
                    text: s.text.clone(),
                    font_family: s.font_family.clone(),
                    font_size: Some(s.font_size),
                    bold: Some(s.is_bold),
                    italic: Some(s.is_italic),
                    underline: Some(s.is_underline),
                    subscript: Some(s.is_subscript),
                    superscript: Some(s.is_superscript),
                    color: resolve_standard_or_palette_hex(s.color_idx, color_palette),
                })
                .collect();
            let first = spans.first();
            let first_size = first
                .map(|s| s.font_size)
                .filter(|&s| s > 0.5)
                .unwrap_or(12.0);
            let line_spacing = line_height_pt.map(|lh| (lh / first_size).clamp(0.6, 3.0));
            out.texts.push(TextAnnotation {
                id: *id,
                pos: *pos,
                text,
                format: None,
                font_family: first.and_then(|s| s.font_family.clone()),
                font_size: first.map(|s| s.font_size),
                bold: first.map(|s| s.is_bold),
                italic: first.map(|s| s.is_italic),
                color: first
                    .and_then(|s| resolve_standard_or_palette_hex(s.color_idx, color_palette)),
                alignment: justification.clone().map(|j| j.to_ascii_lowercase()),
                bounding_box: resolved_bbox.or(*bounding_box),
                rotation_angle: Some(*rotation_deg),
                runs: Some(runs),
                line_spacing,
                max_width: *max_width,
            });
        }
        GraphicEntity::Line {
            id,
            start,
            end,
            stroke_width,
            dashed,
            color_idx,
        } => {
            out.shapes.push(DrawingShape {
                id: *id,
                shape_type: "line".to_string(),
                start_pos: *start,
                end_pos: *end,
                stroke_color: resolve_standard_or_palette_hex(*color_idx, color_palette),
                line_width: Some(*stroke_width),
                line_style: Some(if *dashed { "dashed" } else { "solid" }.to_string()),
                ..Default::default()
            });
        }
        GraphicEntity::Rectangle {
            id,
            bounds,
            stroke_width,
            filled,
            dashed,
            corner_radius,
            color_idx,
            fill_color_idx,
            ..
        } => {
            out.shapes.push(DrawingShape {
                id: *id,
                shape_type: "rectangle".to_string(),
                start_pos: [bounds[0].min(bounds[2]), bounds[1].min(bounds[3])],
                end_pos: [bounds[0].max(bounds[2]), bounds[1].max(bounds[3])],
                stroke_color: resolve_standard_or_palette_hex(*color_idx, color_palette),
                fill_color: if *filled {
                    resolve_standard_or_palette_hex(fill_color_idx.or(*color_idx), color_palette)
                } else {
                    None
                },
                line_width: Some(*stroke_width),
                line_style: Some(if *dashed { "dashed" } else { "solid" }.to_string()),
                corner_radius: *corner_radius,
                fill_type: if *filled {
                    Some("solid".to_string())
                } else {
                    None
                },
                ..Default::default()
            });
        }
        GraphicEntity::Circle {
            id,
            center,
            radius,
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
        } => {
            out.shapes.push(DrawingShape {
                id: *id,
                shape_type: "circle".to_string(),
                start_pos: [center[0] - radius, center[1] - radius],
                end_pos: [center[0] + radius, center[1] + radius],
                stroke_color: resolve_standard_or_palette_hex(*color_idx, color_palette),
                fill_color: if *filled {
                    resolve_standard_or_palette_hex(fill_color_idx.or(*color_idx), color_palette)
                } else {
                    None
                },
                line_width: Some(*stroke_width),
                line_style: Some(if *dashed { "dashed" } else { "solid" }.to_string()),
                fill_type: if *filled {
                    Some("solid".to_string())
                } else {
                    None
                },
                ..Default::default()
            });
        }
        GraphicEntity::Oval {
            id,
            center,
            radius_x,
            radius_y,
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
            shaded,
            ..
        } => {
            out.shapes.push(DrawingShape {
                id: *id,
                shape_type: "oval".to_string(),
                start_pos: [center[0] - radius_x, center[1] - radius_y],
                end_pos: [center[0] + radius_x, center[1] + radius_y],
                stroke_color: resolve_standard_or_palette_hex(*color_idx, color_palette),
                fill_color: if *filled {
                    resolve_standard_or_palette_hex(fill_color_idx.or(*color_idx), color_palette)
                } else {
                    None
                },
                line_width: Some(*stroke_width),
                line_style: Some(if *dashed { "dashed" } else { "solid" }.to_string()),
                fill_type: if *shaded {
                    Some("shaded".to_string())
                } else if *filled {
                    Some("solid".to_string())
                } else {
                    None
                },
                ..Default::default()
            });
        }
        GraphicEntity::Table {
            id,
            bounds,
            rows,
            cols,
            stroke_width,
            color_idx,
        } => {
            out.shapes.push(DrawingShape {
                id: *id,
                shape_type: "table".to_string(),
                start_pos: [bounds[0].min(bounds[2]), bounds[1].min(bounds[3])],
                end_pos: [bounds[0].max(bounds[2]), bounds[1].max(bounds[3])],
                stroke_color: resolve_standard_or_palette_hex(*color_idx, color_palette),
                line_width: Some(*stroke_width),
                rows: Some(*rows),
                cols: Some(*cols),
                ..Default::default()
            });
        }
        GraphicEntity::Curve {
            id,
            points,
            stroke_width,
            filled,
            color_idx,
            ..
        }
        | GraphicEntity::Polygon {
            id,
            points,
            stroke_width,
            filled,
            color_idx,
            ..
        } => {
            let mut min_x = f32::INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            for p in points {
                min_x = min_x.min(p[0]);
                min_y = min_y.min(p[1]);
                max_x = max_x.max(p[0]);
                max_y = max_y.max(p[1]);
            }
            if min_x.is_finite() {
                let fc_idx = match entity {
                    GraphicEntity::Curve { fill_color_idx, .. } => *fill_color_idx,
                    _ => None,
                };
                out.shapes.push(DrawingShape {
                    id: *id,
                    shape_type: "curve".to_string(),
                    start_pos: [min_x, min_y],
                    end_pos: [max_x, max_y],
                    stroke_color: resolve_standard_or_palette_hex(*color_idx, color_palette),
                    fill_color: if *filled {
                        resolve_standard_or_palette_hex(fc_idx.or(*color_idx), color_palette)
                    } else {
                        None
                    },
                    line_width: Some(*stroke_width),
                    line_style: Some(
                        if matches!(entity, GraphicEntity::Curve { dashed: true, .. }) {
                            "dashed"
                        } else {
                            "solid"
                        }
                        .to_string(),
                    ),
                    ..Default::default()
                });
            }
        }
        GraphicEntity::Arc { .. }
        | GraphicEntity::PlasmidMap { .. }
        | GraphicEntity::Lobe { .. }
        | GraphicEntity::Image { .. }
        | GraphicEntity::Path { .. } => {}
    }
}
