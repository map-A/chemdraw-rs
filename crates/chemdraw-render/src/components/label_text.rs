//! Unified Typography & Label Component Emitter
//!
//! Emits structured `PositionedText` nodes for atom labels (single-line, stacked, rotated)
//! and standalone `<t>` text boxes so PNG export and GPUI share identical text layout.

use super::super::resolve_cdxml_color;
use super::super::scene::{
    PositionedText, RenderScene, SceneEntityKind, SceneNodeKind, SceneSpan, SceneTextLine,
    TextAlign,
};
use crate::model::{GraphicEntity, Molecule, TextSpan};
use crate::selection::Selectable;
use chemdraw_xcdx::XcdxDocument;

fn to_scene_span(
    span: &TextSpan,
    doc: &XcdxDocument,
    default_col: [f32; 3],
    override_col: Option<[f32; 3]>,
) -> SceneSpan {
    let color = if let Some(c) = override_col {
        c
    } else {
        resolve_cdxml_color(span.color_idx, &doc.document.theme.color_palette)
            .unwrap_or(default_col)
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

pub fn emit_fragment_atom_labels(scene: &mut RenderScene, mol: &Molecule, doc: &XcdxDocument) {
    let def_col = scene.default_color;
    {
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
}

pub fn emit_text_nodes(scene: &mut RenderScene, doc: &XcdxDocument) {
    let def_col = scene.default_color;
    for frag in &doc.topology.fragments {
        scene.set_current_fragment(Some(frag.fragment_id));
        emit_fragment_atom_labels(scene, &frag.molecule, doc);
    }
    scene.set_current_fragment(None);

    for (idx, tb) in doc.graphics.text_boxes.iter().enumerate() {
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

        let z_val = doc
            .graphics
            .text_box_zs
            .get(idx)
            .copied()
            .unwrap_or(100_000 + idx);
        scene.set_current_entity(Some((SceneEntityKind::TextBox, tb.entity_id())));
        scene.push_node(
            z_val,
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
    use crate::scene::build_render_scene;

    #[test]
    fn test_standalone_textbox_lineheight_and_multiline() {
        let mut doc = XcdxDocument::new_blank();
        doc.graphics.text_boxes.push(GraphicEntity::TextBox {
            id: 4,
            pos: [20.0, 100.0],
            spans: vec![
                TextSpan {
                    text: "Perkin".to_string(),
                    font_family: Some("Arial".to_string()),
                    font_size: 10.0,
                    is_subscript: false,
                    is_superscript: false,
                    is_bold: true,
                    is_italic: false,
                    is_underline: false,
                    color_idx: Some(0),
                },
                TextSpan::plain(" \n[1868]"),
            ],
            bounding_box: None,
            justification: Some("Left".to_string()),
            rotation_deg: 0.0,
            line_height_pt: Some(14.0),
            max_width: None,
        });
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
    }
}
