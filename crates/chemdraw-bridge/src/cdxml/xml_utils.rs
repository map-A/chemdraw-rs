//! Fast string-based XML parsing primitives for CDXML documents

use crate::model::TextSpan;

pub fn find_tag_start(haystack: &str, from_idx: usize, tag: &str) -> Option<usize> {
    let bytes = haystack.as_bytes();
    let tag_bytes = tag.as_bytes();
    let mut i = from_idx;

    while i + 1 + tag_bytes.len() < bytes.len() {
        if bytes[i] == b'<' && &bytes[i + 1..i + 1 + tag_bytes.len()] == tag_bytes {
            let next_ch = bytes[i + 1 + tag_bytes.len()];
            if next_ch.is_ascii_whitespace() || next_ch == b'/' || next_ch == b'>' {
                return Some(i + 1 + tag_bytes.len());
            }
        }
        i += 1;
    }
    None
}

pub fn extract_attr<'a>(attrs: &'a str, attr_name: &str) -> Option<&'a str> {
    let pattern = format!("{}=\"", attr_name);
    if let Some(start) = attrs.find(&pattern) {
        let val_start = start + pattern.len();
        let rest = &attrs[val_start..];
        if let Some(end) = rest.find('"') {
            return Some(&rest[..end]);
        }
    }
    None
}

pub fn parse_text_spans_from_xml(
    t_content: &str,
    default_font_size: f32,
) -> (String, Vec<TextSpan>) {
    let mut spans = Vec::new();
    let mut full_text = String::new();
    let mut cursor = 0;

    while let Some(tag_content_start) = find_tag_start(t_content, cursor, "s") {
        if let Some(rel_tag_end) = t_content[tag_content_start..].find('>') {
            let tag_end = tag_content_start + rel_tag_end;
            let attrs = &t_content[tag_content_start..tag_end];

            let (span_text, next_cursor) =
                if let Some(rel_close) = t_content[tag_end + 1..].find("</s>") {
                    let close_idx = tag_end + 1 + rel_close;
                    (&t_content[tag_end + 1..close_idx], close_idx + 4)
                } else {
                    (&t_content[tag_end + 1..], t_content.len())
                };

            let font_size = extract_attr(attrs, "size")
                .and_then(|s| s.parse::<f32>().ok())
                .unwrap_or(default_font_size);
            let font_family = extract_attr(attrs, "font").map(|s| s.to_string());
            let face: u32 = extract_attr(attrs, "face")
                .and_then(|s| s.parse::<u32>().ok())
                .unwrap_or(0);
            let color_idx = extract_attr(attrs, "color").and_then(|s| s.parse::<usize>().ok());

            let is_bold = (face & 1) != 0;
            let is_italic = (face & 2) != 0;
            let is_underline = (face & 4) != 0;
            let is_formula = face == 96 || (face & 96) == 96;

            if is_formula {
                let mut current_segment = String::new();
                let mut current_is_sub = false;

                for ch in span_text.chars() {
                    let is_sub = ch.is_ascii_digit();
                    if is_sub != current_is_sub && !current_segment.is_empty() {
                        spans.push(TextSpan {
                            text: current_segment.clone(),
                            font_family: font_family.clone(),
                            font_size: if current_is_sub {
                                font_size * 0.8
                            } else {
                                font_size
                            },
                            is_subscript: current_is_sub,
                            is_superscript: false,
                            is_bold,
                            is_italic,
                            is_underline,
                            color_idx,
                        });
                        current_segment.clear();
                    }
                    current_is_sub = is_sub;
                    current_segment.push(ch);
                }
                if !current_segment.is_empty() {
                    spans.push(TextSpan {
                        text: current_segment,
                        font_family: font_family.clone(),
                        font_size: if current_is_sub {
                            font_size * 0.8
                        } else {
                            font_size
                        },
                        is_subscript: current_is_sub,
                        is_superscript: false,
                        is_bold,
                        is_italic,
                        is_underline,
                        color_idx,
                    });
                }
            } else {
                let is_super = (face & 32) != 0;
                let is_sub = (face & 64) != 0;
                spans.push(TextSpan {
                    text: span_text.to_string(),
                    font_family,
                    font_size,
                    is_subscript: is_sub,
                    is_superscript: is_super,
                    is_bold,
                    is_italic,
                    is_underline,
                    color_idx,
                });
            }

            full_text.push_str(span_text);
            cursor = next_cursor;
        } else {
            break;
        }
    }

    if spans.is_empty() {
        let plain = t_content.trim();
        let mut clean = String::new();
        let mut in_tag = false;
        for c in plain.chars() {
            if c == '<' {
                in_tag = true;
            } else if c == '>' {
                in_tag = false;
            } else if !in_tag {
                clean.push(c);
            }
        }
        let clean = clean.trim();
        if !clean.is_empty() {
            full_text = clean.to_string();
            spans.push(TextSpan {
                text: clean.to_string(),
                font_family: None,
                font_size: default_font_size,
                is_subscript: false,
                is_superscript: false,
                is_bold: false,
                is_italic: false,
                is_underline: false,
                color_idx: None,
            });
        }
    }

    (full_text, spans)
}
