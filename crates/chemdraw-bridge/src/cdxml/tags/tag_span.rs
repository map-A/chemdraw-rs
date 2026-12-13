//! Tag Handler for `<s>` (Formatted Rich Text & Chemical Formula Spans)
//!
//! Parses inline `<s>` text runs, font mappings, color indices, bold/italic styles,
//! Adobe/Mac Symbol font Greek mappings, and formula subscript/superscript tokenization.

use crate::cdxml::tree::XmlNode;
use crate::model::TextSpan;
use std::collections::HashMap;

/// Map legacy Adobe/Mac `Symbol` font ASCII letters into Unicode Greek equivalents
pub fn decode_symbol_font_text(input: &str) -> (String, bool) {
    let mut out = String::with_capacity(input.len() * 2);
    let mut mapped = false;
    for ch in input.chars() {
        let rep = match ch {
            'a' => Some('α'),
            'b' => Some('β'),
            'g' => Some('γ'),
            'd' => Some('δ'),
            'e' => Some('ε'),
            'z' => Some('ζ'),
            'h' => Some('η'),
            'q' => Some('θ'),
            'i' => Some('ι'),
            'k' => Some('κ'),
            'l' => Some('λ'),
            'm' => Some('μ'),
            'n' => Some('ν'),
            'x' => Some('ξ'),
            'p' => Some('π'),
            'r' => Some('ρ'),
            's' => Some('σ'),
            't' => Some('τ'),
            'u' => Some('υ'),
            'f' => Some('φ'),
            'c' => Some('χ'),
            'y' => Some('ψ'),
            'w' => Some('ω'),
            'A' => Some('Α'),
            'B' => Some('Β'),
            'G' => Some('Γ'),
            'D' => Some('Δ'),
            'E' => Some('Ε'),
            'Z' => Some('Ζ'),
            'H' => Some('Η'),
            'Q' => Some('Θ'),
            'I' => Some('Ι'),
            'K' => Some('Κ'),
            'L' => Some('Λ'),
            'M' => Some('Μ'),
            'N' => Some('Ν'),
            'X' => Some('Ξ'),
            'P' => Some('Π'),
            'R' => Some('Ρ'),
            'S' => Some('Σ'),
            'T' => Some('Τ'),
            'U' => Some('Υ'),
            'F' => Some('Φ'),
            'C' => Some('Χ'),
            'Y' => Some('Ψ'),
            'W' => Some('Ω'),
            '³' => Some('≥'),
            '£' => Some('≤'),
            '±' => Some('±'),
            _ => None,
        };
        if let Some(u) = rep {
            out.push(u);
            mapped = true;
        } else {
            out.push(ch);
        }
    }
    (out, mapped)
}

/// Parse a single `<s ...>text</s>` XML child into one or more `TextSpan`s
pub fn parse_single_span<'a>(
    child: &XmlNode<'a>,
    default_font_size: f32,
    parent_color_idx: Option<usize>,
    font_table: &HashMap<String, String>,
    spans: &mut Vec<TextSpan>,
    raw_text_acc: &mut String,
) {
    let raw_s = &child.text;
    if raw_s.is_empty() {
        return;
    }
    let mut font_family = child
        .attr("font")
        .and_then(|fid| font_table.get(fid))
        .cloned();
    let font_size = child
        .attr("size")
        .and_then(|v| v.parse::<f32>().ok())
        .unwrap_or(default_font_size);
    let face = child
        .attr("face")
        .and_then(|v| v.parse::<u32>().ok())
        .unwrap_or(0);
    let bold = (face & 1) != 0;
    let italic = (face & 2) != 0;
    let underline = (face & 4) != 0;
    let color_idx = child
        .attr("color")
        .and_then(|v| v.parse::<usize>().ok())
        .or(parent_color_idx);

    let decoded_storage: String;
    let s_text: &str = if font_family.as_deref() == Some("Symbol") {
        let (decoded, did_map) = decode_symbol_font_text(raw_s);
        if did_map {
            font_family = Some("Arial".to_string());
        }
        decoded_storage = decoded;
        &decoded_storage
    } else {
        raw_s.as_str()
    };

    raw_text_acc.push_str(s_text);

    let is_formula = (face & 96) == 96;
    let is_sub = (face & 32 != 0) && !is_formula;
    let is_super = (face & 64 != 0) && !is_formula;

    if is_formula {
        tokenize_formula_text(
            s_text,
            font_family,
            font_size,
            bold,
            italic,
            underline,
            color_idx,
            spans,
        );
    } else {
        spans.push(TextSpan {
            text: s_text.to_string(),
            font_family,
            font_size,
            is_subscript: is_sub,
            is_superscript: is_super,
            is_bold: bold,
            is_italic: italic,
            is_underline: underline,
            color_idx,
        });
    }
}

/// Tokenize a chemical formula string into base, subscript (digits), and superscript (`+`/`-`) spans
#[allow(clippy::too_many_arguments)]
pub fn tokenize_formula_text(
    text: &str,
    font_family: Option<String>,
    base_font_size: f32,
    is_bold: bool,
    is_italic: bool,
    is_underline: bool,
    color_idx: Option<usize>,
    out: &mut Vec<TextSpan>,
) {
    let mut cur_chunk = String::new();
    let mut cur_sub = false;
    let mut cur_sup = false;

    let chars: Vec<char> = text.chars().collect();
    let n = chars.len();

    let mut is_sub_flags = vec![false; n];
    let mut is_sup_flags = vec![false; n];

    for i in 0..n {
        let ch = chars[i];
        if ch.is_ascii_digit() {
            let followed_by_dot = i + 1 < n && chars[i + 1] == '.';
            if !followed_by_dot && i > 0 {
                let prev = chars[i - 1];
                if prev.is_ascii_alphabetic() || matches!(prev, ')' | ']' | '}') {
                    is_sub_flags[i] = true;
                } else if prev.is_ascii_digit() && is_sub_flags[i - 1] {
                    is_sub_flags[i] = true;
                }
            }
        } else if ch == '+' || ch == '-' {
            if i > 0 {
                let prev = chars[i - 1];
                let prev_ok = prev.is_ascii_alphanumeric() || matches!(prev, ')' | ']' | '}');
                let next_ok = i + 1 == n
                    || matches!(
                        chars[i + 1],
                        ' ' | ',' | '/' | ';' | ')' | ']' | '}' | '\n' | '\r'
                    );
                if prev_ok && next_ok {
                    is_sup_flags[i] = true;
                }
            }
        }
    }

    for (i, &ch) in chars.iter().enumerate() {
        let ch_sub = is_sub_flags[i];
        let ch_sup = is_sup_flags[i];
        if (ch_sub != cur_sub || ch_sup != cur_sup) && !cur_chunk.is_empty() {
            out.push(TextSpan {
                text: cur_chunk.clone(),
                font_family: font_family.clone(),
                font_size: base_font_size,
                is_subscript: cur_sub,
                is_superscript: cur_sup,
                is_bold,
                is_italic,
                is_underline,
                color_idx,
            });
            cur_chunk.clear();
        }
        cur_sub = ch_sub;
        cur_sup = ch_sup;
        cur_chunk.push(ch);
    }
    if !cur_chunk.is_empty() {
        out.push(TextSpan {
            text: cur_chunk,
            font_family,
            font_size: base_font_size,
            is_subscript: cur_sub,
            is_superscript: cur_sup,
            is_bold,
            is_italic,
            is_underline,
            color_idx,
        });
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_formula_tokenization_preserves_step_numbers_and_hyphens() {
        let mut spans = Vec::new();
        tokenize_formula_text(
            "2. NaBD4 (NaBH4)",
            None,
            10.0,
            false,
            false,
            false,
            None,
            &mut spans,
        );
        let sub_texts: Vec<(&str, bool)> = spans
            .iter()
            .map(|s| (s.text.as_str(), s.is_subscript))
            .collect();
        assert_eq!(
            sub_texts,
            vec![
                ("2. NaBD", false),
                ("4", true),
                (" (NaBH", false),
                ("4", true),
                (")", false)
            ]
        );

        let mut spans2 = Vec::new();
        tokenize_formula_text(
            "DMSO-H2O",
            None,
            10.0,
            false,
            false,
            false,
            None,
            &mut spans2,
        );
        let sub2: Vec<(&str, bool, bool)> = spans2
            .iter()
            .map(|s| (s.text.as_str(), s.is_subscript, s.is_superscript))
            .collect();
        assert_eq!(
            sub2,
            vec![
                ("DMSO-H", false, false),
                ("2", true, false),
                ("O", false, false)
            ]
        );
    }
}
