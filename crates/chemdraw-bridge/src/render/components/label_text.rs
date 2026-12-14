//! Unified Typography & Label Component Emitter
//!
//! Emits structured `PositionedText` nodes for atom labels (single-line, stacked, rotated)
//! and standalone `<t>` text boxes so PNG export and GPUI share identical text layout.

use super::super::resolve_cdxml_color;
use super::super::scene::{
    PositionedText, RenderScene, SceneEntityKind, SceneNodeKind, SceneSpan, SceneTextLine,
    TextAlign,
};
use crate::model::{CdxmlDocument, GraphicEntity, TextSpan};
use crate::selection::Selectable;

fn to_scene_span(
    span: &TextSpan,
    doc: &CdxmlDocument,
    default_col: [f32; 3],
    override_col: Option<[f32; 3]>,
) -> SceneSpan {
    let color = if let Some(c) = override_col {
        c
    } else {
        resolve_cdxml_color(span.color_idx, &doc.color_table).unwrap_or(default_col)
    };
    SceneSpan {
        text: span.text.clone(),
        font_family: span
            .font_family
            .clone()
            .unwrap_or_else(|| "Arial".to_string()),
        font_size: span.font_size,
        color,
        is_bold: span.is_bold,
        is_italic: span.is_italic,
        is_underline: span.is_underline,
        is_subscript: span.is_subscript,
        is_superscript: span.is_superscript,
    }
}

pub fn emit_text_nodes(scene: &mut RenderScene, doc: &CdxmlDocument) {
    let def_col = scene.default_color;

    for mol in &doc.molecules {
        for atom in &mol.atoms {
            if !atom.visible
                || atom.external_connection_type.as_deref() == Some("PolymerBead")
                || atom.node_type.as_deref() == Some("ExternalConnectionPoint")
            {
                continue;
            }
            if atom.formatted_spans.is_empty() {
                continue;
            }
            let align_str = atom.label_alignment.as_deref().unwrap_or("left");
            let is_stacked = align_str.starts_with("stacked_");
            let align = match align_str {
                "right" | "stacked_right" => TextAlign::Right,
                "center" | "stacked_center" => TextAlign::Center,
                _ => TextAlign::Left,
            };
            let anchor = if let Some(lp) = atom.label_pos {
                lp
            } else if let Some(bbox) = atom.label_bbox {
                let bx = match align {
                    TextAlign::Right => bbox[2],
                    TextAlign::Center => (bbox[0] + bbox[2]) * 0.5,
                    TextAlign::Left | TextAlign::Justify => bbox[0],
                };
                [bx, atom.pos[1] + 3.5]
            } else {
                atom.pos
            };

            let mut lines = Vec::new();
            if is_stacked {
                let mut rows: Vec<Vec<&TextSpan>> = vec![vec![]];
                for sp in &atom.formatted_spans {
                    if sp.text == "\n" {
                        rows.push(vec![]);
                    } else if let Some(last_row) = rows.last_mut() {
                        last_row.push(sp);
                    }
                }
                for row in rows {
                    if row.is_empty() {
                        continue;
                    }
                    let max_font_size = row
                        .iter()
                        .map(|s| s.font_size)
                        .fold(0.0f32, f32::max)
                        .max(1.0);
                    let spans = row
                        .into_iter()
                        .map(|sp| to_scene_span(sp, doc, def_col, atom.color))
                        .collect();
                    lines.push(SceneTextLine {
                        spans,
                        max_font_size,
                    });
                }
            } else {
                let max_font_size = atom
                    .formatted_spans
                    .iter()
                    .map(|s| s.font_size)
                    .fold(0.0f32, f32::max)
                    .max(1.0);
                let spans = atom
                    .formatted_spans
                    .iter()
                    .map(|sp| to_scene_span(sp, doc, def_col, atom.color))
                    .collect();
                lines.push(SceneTextLine {
                    spans,
                    max_font_size,
                });
            }

            scene.set_current_entity(Some((SceneEntityKind::Atom, atom.id)));
            scene.push_node(
                atom.z.max(10000),
                3,
                SceneNodeKind::Text(PositionedText {
                    anchor,
                    bbox: atom.label_bbox,
                    align,
                    line_height_ratio: if is_stacked {
                        if lines
                            .first()
                            .is_some_and(|l| l.spans.iter().any(|s| s.is_subscript))
                        {
                            1.04
                        } else {
                            0.85
                        }
                    } else {
                        1.15
                    },
                    rotation_deg: atom.label_rotation_deg,
                    is_stacked_center: is_stacked,
                    is_atom_label: true,
                    lines,
                }),
            );
        }
    }

    for (idx, tb) in doc.text_boxes.iter().enumerate() {
        let GraphicEntity::TextBox {
            pos,
            spans,
            justification,
            rotation_deg,
            line_height_pt,
            max_width,
            ..
        } = tb
        else {
            continue;
        };

        let align_lc = justification
            .as_deref()
            .map(|s| s.to_ascii_lowercase())
            .unwrap_or_default();
        let align = match align_lc.as_str() {
            "center" | "stacked_center" => TextAlign::Center,
            "right" | "stacked_right" => TextAlign::Right,
            "justify" | "justified" => TextAlign::Justify,
            _ => TextAlign::Left,
        };

        let wrapped = chemdraw_xcdx::wrap_text_spans(spans, *max_width);
        let mut lines: Vec<SceneTextLine> = Vec::with_capacity(wrapped.len());
        for line_spans in wrapped {
            let mut sc_spans = Vec::with_capacity(line_spans.len());
            let mut max_fs = 0.0f32;
            for sp in &line_spans {
                max_fs = max_fs.max(sp.font_size);
                sc_spans.push(to_scene_span(sp, doc, def_col, None));
            }
            lines.push(SceneTextLine {
                spans: sc_spans,
                max_font_size: if max_fs > 0.1 { max_fs } else { 10.0 },
            });
        }
        if lines.is_empty() {
            lines.push(SceneTextLine {
                spans: Vec::new(),
                max_font_size: 10.0,
            });
        }

        let line_height_ratio = if let Some(lh) = line_height_pt {
            let ref_size = lines
                .iter()
                .skip(1)
                .map(|l| l.max_font_size)
                .fold(0.0f32, f32::max)
                .max(lines.first().map_or(10.0, |l| l.max_font_size));
            (*lh / ref_size.max(1.0)).clamp(0.4, 3.0)
        } else {
            1.15
        };

        scene.set_current_entity(Some((SceneEntityKind::TextBox, tb.entity_id())));
        scene.push_node(
            100000 + idx,
            4,
            SceneNodeKind::Text(PositionedText {
                anchor: *pos,
                bbox: Some(tb.bounding_box()),
                align,
                line_height_ratio,
                rotation_deg: *rotation_deg,
                is_stacked_center: false,
                is_atom_label: false,
                lines,
            }),
        );
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::cdxml::parse_cdxml_document;
    use crate::render::scene::build_render_scene;

    #[test]
    fn test_step2_whitespace_lineheight_linestarts_and_formula_sub() {
        let xml = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML BoundingBox="0 0 200 200">
<fonttable><font id="3" name="Arial"/></fonttable>
<colortable><color r="0" g="0" b="0"/></colortable>
<page id="1" BoundingBox="0 0 200 200">
  <fragment id="2">
    <n id="3" p="50 50"><t p="50 50"><s font="3" size="10" color="0" face="96">CH3</s></t></n>
  </fragment>
  <t id="4" p="20 100" LineHeight="14.0" LineStarts="7 13">
    <s font="3" size="10" color="0" face="1">Perkin</s><s font="3" size="10" color="0"> </s><s font="3" size="10" color="0">[1868]</s>
  </t>
</page></CDXML>"#;
        let doc = parse_cdxml_document(xml).expect("parse step2 cdxml");
        // Subscript ratio is 1.0 in parsed TextSpan (skia applies 0.75 * font_size without 0.8 double-shrink)
        let atom = &doc.molecules[0].atoms[0];
        let sub = atom
            .formatted_spans
            .iter()
            .find(|s| s.is_subscript)
            .expect("formula sub");
        assert!((sub.font_size - 10.0).abs() < 0.01);

        // Space span between <s>Perkin</s> and <s>[1868]</s> preserved + LineStarts wraps into 2 lines + LineHeight=14
        let scene = build_render_scene(&doc, &[]);
        let tb = scene
            .nodes
            .iter()
            .filter_map(|n| match &n.kind {
                SceneNodeKind::Text(t) if !t.is_atom_label => Some(t),
                _ => None,
            })
            .next()
            .expect("standalone text node");
        assert_eq!(tb.lines.len(), 2);
        assert!((tb.line_height_ratio - 1.4).abs() < 0.01);
        let full: String = tb
            .lines
            .iter()
            .flat_map(|l| l.spans.iter().map(|s| s.text.as_str()))
            .collect();
        assert!(
            full.contains("Perkin") && full.contains("[1868]") && full.contains(' '),
            "got {:?}",
            full
        );
    }
}
