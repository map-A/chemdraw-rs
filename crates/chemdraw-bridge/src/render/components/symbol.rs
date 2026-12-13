//! CDXML Symbols, Electrons, Orbitals, Polymer Beads & Highlight Halos

use super::super::resolve_cdxml_color;
use super::super::scene::{
    PathSegment, PositionedText, RenderScene, SceneColor, SceneFill, SceneNodeKind, SceneSpan,
    SceneStroke, SceneTextLine, TextAlign, circle_segments,
};
use crate::model::{Atom, CdxmlDocument, GraphicEntity, Molecule};

pub fn lobe_segments(bx: f32, by: f32, tx: f32, ty: f32) -> Vec<PathSegment> {
    let dx = tx - bx;
    let dy = ty - by;
    let len = dx.hypot(dy);
    if len < 0.5 {
        return Vec::new();
    }
    let ux = dx / len;
    let uy = dy / len;
    let nx = -uy;
    let ny = ux;
    let pt = |along: f32, across: f32| -> [f32; 2] {
        [
            bx + along * len * ux + across * len * nx,
            by + along * len * uy + across * len * ny,
        ]
    };
    let w = 0.34f32;
    let k = 0.55228 * w;
    vec![
        PathSegment::MoveTo([bx, by]),
        PathSegment::CubicTo(pt(0.28, 0.08), pt(0.58, w), pt(0.68, w)),
        PathSegment::CubicTo(pt(0.68 + k, w), pt(1.0, k), pt(1.0, 0.0)),
        PathSegment::CubicTo(pt(1.0, -k), pt(0.68 + k, -w), pt(0.68, -w)),
        PathSegment::CubicTo(pt(0.58, -w), pt(0.28, -0.08), [bx, by]),
        PathSegment::Close,
    ]
}

pub fn emit_highlight_halos(scene: &mut RenderScene, doc: &CdxmlDocument) {
    for mol in &doc.molecules {
        for bond in &mol.bonds {
            let Some(col) = bond.highlight_color else {
                continue;
            };
            let (Some(a), Some(b)) = (mol.get_atom(bond.source), mol.get_atom(bond.target)) else {
                continue;
            };
            if !a.visible || !b.visible {
                continue;
            }
            scene.set_current_entity(Some((super::super::scene::SceneEntityKind::Bond, bond.id)));
            scene.push_path(
                0,
                0,
                vec![PathSegment::MoveTo(a.pos), PathSegment::LineTo(b.pos)],
                None,
                Some(SceneStroke {
                    width: 6.0,
                    color: SceneColor::new(col, 255),
                    dash: None,
                    round_cap: true,
                }),
            );
        }
        for atom in &mol.atoms {
            if !atom.visible {
                continue;
            }
            if let Some(col) = atom.highlight_color {
                scene.set_current_entity(Some((
                    super::super::scene::SceneEntityKind::Atom,
                    atom.id,
                )));
                let fill = Some(SceneFill::Solid(SceneColor::new(col, 255)));
                if let Some([x0, y0, x1, y1]) = atom.label_bbox {
                    let (w, h) = ((x1 - x0).abs(), (y1 - y0).abs());
                    let k = 0.55228475;
                    let ellipse_at = |cx: f32, cy: f32, rx: f32, ry: f32| {
                        vec![
                            PathSegment::MoveTo([cx + rx, cy]),
                            PathSegment::CubicTo(
                                [cx + rx, cy + k * ry],
                                [cx + k * rx, cy + ry],
                                [cx, cy + ry],
                            ),
                            PathSegment::CubicTo(
                                [cx - k * rx, cy + ry],
                                [cx - rx, cy + k * ry],
                                [cx - rx, cy],
                            ),
                            PathSegment::CubicTo(
                                [cx - rx, cy - k * ry],
                                [cx - k * rx, cy - ry],
                                [cx, cy - ry],
                            ),
                            PathSegment::CubicTo(
                                [cx + k * rx, cy - ry],
                                [cx + rx, cy - k * ry],
                                [cx + rx, cy],
                            ),
                            PathSegment::Close,
                        ]
                    };
                    if w >= h {
                        let ry = h * 0.5 + 1.6;
                        let rx = ry * 0.5;
                        let cy = (y0 + y1) * 0.5;
                        scene.push_path(0, 0, ellipse_at(x0, cy, rx, ry), fill.clone(), None);
                        scene.push_path(0, 0, ellipse_at(x1, cy, rx, ry), fill.clone(), None);
                        scene.push_path(
                            0,
                            0,
                            vec![
                                PathSegment::MoveTo([x0, cy - ry]),
                                PathSegment::LineTo([x1, cy - ry]),
                                PathSegment::LineTo([x1, cy + ry]),
                                PathSegment::LineTo([x0, cy + ry]),
                                PathSegment::Close,
                            ],
                            fill,
                            None,
                        );
                    } else {
                        let rx = w * 0.5 + 1.6;
                        let ry = rx * 0.5;
                        let cx = (x0 + x1) * 0.5;
                        scene.push_path(0, 0, ellipse_at(cx, y0, rx, ry), fill.clone(), None);
                        scene.push_path(0, 0, ellipse_at(cx, y1, rx, ry), fill.clone(), None);
                        scene.push_path(
                            0,
                            0,
                            vec![
                                PathSegment::MoveTo([cx - rx, y0]),
                                PathSegment::LineTo([cx + rx, y0]),
                                PathSegment::LineTo([cx + rx, y1]),
                                PathSegment::LineTo([cx - rx, y1]),
                                PathSegment::Close,
                            ],
                            fill,
                            None,
                        );
                    }
                } else {
                    scene.push_path(
                        0,
                        0,
                        circle_segments(atom.pos[0], atom.pos[1], 4.5),
                        fill,
                        None,
                    );
                }
            }
        }
    }
}

pub fn emit_lobe_entity(scene: &mut RenderScene, g: &GraphicEntity, doc: &CdxmlDocument, z: usize) {
    let GraphicEntity::Lobe {
        base,
        tip,
        stroke_width,
        filled,
        shaded,
        dashed,
        color_idx,
        ..
    } = g
    else {
        return;
    };

    let segs = lobe_segments(base[0], base[1], tip[0], tip[1]);
    if segs.is_empty() {
        return;
    }
    let col = resolve_cdxml_color(*color_idx, &doc.color_table).unwrap_or(scene.default_color);
    if *shaded {
        let dx = tip[0] - base[0];
        let dy = tip[1] - base[1];
        let len = dx.hypot(dy).max(1.0);
        let cx = base[0] + dx * 0.65 - 0.08 * len;
        let cy = base[1] + dy * 0.65 - 0.08 * len;
        scene.push_path(
            z,
            0,
            segs.clone(),
            Some(SceneFill::Radial {
                center: [cx, cy],
                radius: len * 0.56,
                inner: SceneColor::new(scene.bg_color, 255),
                outer: SceneColor::new(col, 255),
            }),
            Some(SceneStroke {
                width: 0.05,
                color: SceneColor::new(col, 255),
                dash: None,
                round_cap: false,
            }),
        );
    } else if *filled {
        scene.push_path(
            z,
            0,
            segs,
            Some(SceneFill::Solid(SceneColor::new(col, 255))),
            None,
        );
    } else {
        scene.push_path(
            z,
            0,
            segs,
            Some(SceneFill::Solid(SceneColor::new(scene.bg_color, 255))),
            Some(SceneStroke {
                width: stroke_width.max(0.5),
                color: SceneColor::new(col, 255),
                dash: if *dashed { Some([1.4, 1.8]) } else { None },
                round_cap: false,
            }),
        );
    }
}

pub fn emit_polymer_bead(scene: &mut RenderScene, atom: &Atom) {
    let r = atom.label_size.unwrap_or(100.0) * 0.77;
    let col = atom.color.unwrap_or([1.0, 1.0, 0.0]);
    let segs = circle_segments(atom.pos[0], atom.pos[1], r);
    scene.push_path(
        atom.z,
        2,
        segs,
        Some(SceneFill::Radial {
            center: [atom.pos[0] - 0.28 * r, atom.pos[1] - 0.28 * r],
            radius: r * 1.15,
            inner: SceneColor::new(scene.bg_color, 255),
            outer: SceneColor::new(col, 255),
        }),
        None,
    );
}

/// Emit `NodeType="ExternalConnectionPoint"` markers (`ChemDrawBase::CDAtom::DrawAttachGraphic`
/// & `DrawRankIndicatorNonGraphic` at `0x233280` / `0x241ffc`).
pub fn emit_external_connection_point(
    scene: &mut RenderScene,
    atom: &Atom,
    mol: &Molecule,
    doc: &CdxmlDocument,
) {
    if atom.external_connection_type.as_deref() == Some("PolymerBead") {
        emit_polymer_bead(scene, atom);
        return;
    }
    if atom.node_type.as_deref() != Some("ExternalConnectionPoint") {
        return;
    }

    let cx = atom.pos[0];
    let cy = atom.pos[1];
    let fg = atom.color.unwrap_or(scene.default_color);
    let label_size = atom.label_size.unwrap_or(doc.style.atom_font_size).max(4.0);
    let line_w = doc.style.bond_stroke_width.max(0.5);

    match atom.external_connection_type.as_deref() {
        Some("Star") => {
            scene.push_node(
                atom.z,
                3,
                SceneNodeKind::Text(PositionedText {
                    anchor: [cx, cy + label_size * 0.35],
                    bbox: Some([
                        cx - label_size * 0.3,
                        cy - label_size * 0.4,
                        cx + label_size * 0.3,
                        cy + label_size * 0.4,
                    ]),
                    align: TextAlign::Center,
                    line_height_ratio: 1.0,
                    rotation_deg: 0.0,
                    is_stacked_center: false,
                    is_atom_label: false,
                    lines: vec![SceneTextLine {
                        max_font_size: label_size,
                        spans: vec![SceneSpan {
                            text: "*".to_string(),
                            font_family: "Symbol".to_string(),
                            font_size: label_size,
                            color: fg,
                            is_bold: false,
                            is_italic: false,
                            is_underline: false,
                            is_subscript: false,
                            is_superscript: false,
                        }],
                    }],
                }),
            );
        }
        Some("Wavy") => {
            let mut nx = 0.0f32;
            let mut ny = 1.0f32;
            for b in &mol.bonds {
                let other_id = if b.source == atom.id {
                    Some(b.target)
                } else if b.target == atom.id {
                    Some(b.source)
                } else {
                    None
                };
                if let Some(oid) = other_id {
                    if let Some(oa) = mol.get_atom(oid) {
                        let dx = cx - oa.pos[0];
                        let dy = cy - oa.pos[1];
                        let len = dx.hypot(dy);
                        if len > 1e-3 {
                            nx = -dy / len;
                            ny = dx / len;
                            break;
                        }
                    }
                }
            }
            let half = 4.5f32;
            let amp = 1.4f32;
            let ax = -ny;
            let ay = nx;
            let pt = |t: f32, w: f32| -> [f32; 2] {
                [
                    cx + t * half * nx + w * amp * ax,
                    cy + t * half * ny + w * amp * ay,
                ]
            };
            let segs = vec![
                PathSegment::MoveTo(pt(-1.0, 0.0)),
                PathSegment::CubicTo(pt(-0.66, 1.0), pt(-0.33, 1.0), pt(0.0, 0.0)),
                PathSegment::CubicTo(pt(0.33, -1.0), pt(0.66, -1.0), pt(1.0, 0.0)),
            ];
            scene.push_path(
                atom.z,
                2,
                segs,
                None,
                Some(SceneStroke {
                    width: line_w,
                    color: SceneColor::new(fg, 255),
                    dash: None,
                    round_cap: true,
                }),
            );
        }
        None | Some("Diamond") | Some("Unspecified") => {
            // Exact `ChemDrawBase::CDAtom::CalcRankIndicator` (`0x234464`):
            // diameter = (label_size / 20.0) * 15.0 + 2.0 * line_width; r = 0.5 * diameter
            let r = 0.375 * label_size + line_w;
            let segs = vec![
                PathSegment::MoveTo([cx - r, cy]),
                PathSegment::LineTo([cx, cy - r]),
                PathSegment::LineTo([cx + r, cy]),
                PathSegment::LineTo([cx, cy + r]),
                PathSegment::Close,
            ];
            scene.push_path(
                atom.z,
                2,
                segs,
                Some(SceneFill::Solid(SceneColor::new(fg, 255))),
                None,
            );

            let rank = atom.external_connection_num.unwrap_or(1);
            let rank_size = label_size * 0.75;
            let (is_bold, is_italic) = doc.settings.as_ref().map_or((false, false), |s| {
                ((s.label_face & 1) != 0, (s.label_face & 2) != 0)
            });
            scene.push_node(
                atom.z,
                3,
                SceneNodeKind::Text(PositionedText {
                    anchor: [cx, cy + rank_size * 0.35],
                    bbox: Some([cx - r, cy - r, cx + r, cy + r]),
                    align: TextAlign::Center,
                    line_height_ratio: 1.0,
                    rotation_deg: 0.0,
                    is_stacked_center: false,
                    is_atom_label: false,
                    lines: vec![SceneTextLine {
                        max_font_size: rank_size,
                        spans: vec![SceneSpan {
                            text: rank.to_string(),
                            font_family: doc
                                .style
                                .atom_font_family
                                .clone()
                                .unwrap_or_else(|| "Arial".to_string()),
                            font_size: rank_size,
                            color: scene.bg_color,
                            is_bold,
                            is_italic,
                            is_underline: false,
                            is_subscript: false,
                            is_superscript: false,
                        }],
                    }],
                }),
            );
        }
        _ => {}
    }
}

#[cfg(test)]
mod tests {
    use super::super::super::scene::build_render_scene;
    use crate::cdxml::parse_cdxml_document;

    #[test]
    fn test_atom_highlight_emits_stadium_pill_around_label_bbox() {
        let xml = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML BoundingBox="0 0 100 100">
<fonttable><font id="3" name="Arial"/></fonttable>
<colortable><color r="0" g="0" b="0"/><color r="1" g="0" b="0"/></colortable>
<page id="1" BoundingBox="0 0 100 100"><fragment id="2">
  <n id="3" p="50 50" highlightColor="3"><t p="42 54" BoundingBox="42 46 62 54"><s font="3" size="10" color="0">NH2</s></t></n>
</fragment></page></CDXML>"#;
        let doc = parse_cdxml_document(xml).expect("parse highlightColor cdxml");
        let scene = build_render_scene(&doc, &[]);
        // Highlight halo nodes (layer=0) for horizontal pill: two endcap ellipses + connecting rect = 3 paths
        let halos = scene
            .nodes
            .iter()
            .filter(|n| n.z == 0 && n.prio == 0)
            .count();
        assert_eq!(halos, 3);
    }
}
