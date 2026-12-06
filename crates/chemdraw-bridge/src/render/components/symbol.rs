//! CDXML Symbols, Electrons, Orbitals, Polymer Beads & Highlight Halos

use super::super::resolve_cdxml_color;
use super::super::scene::{
    circle_segments, PathSegment, RenderScene, SceneColor, SceneFill, SceneStroke,
};
use crate::model::{Atom, CdxmlDocument, GraphicEntity};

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
        [bx + along * len * ux + across * len * nx, by + along * len * uy + across * len * ny]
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
            let Some(col) = bond.highlight_color else { continue };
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
                scene.set_current_entity(Some((super::super::scene::SceneEntityKind::Atom, atom.id)));
                let fill = Some(SceneFill::Solid(SceneColor::new(col, 255)));
                if let Some([x0, y0, x1, y1]) = atom.label_bbox {
                    let (w, h) = ((x1 - x0).abs(), (y1 - y0).abs());
                    let k = 0.55228475;
                    let ellipse_at = |cx: f32, cy: f32, rx: f32, ry: f32| {
                        vec![
                            PathSegment::MoveTo([cx + rx, cy]),
                            PathSegment::CubicTo([cx + rx, cy + k * ry], [cx + k * rx, cy + ry], [cx, cy + ry]),
                            PathSegment::CubicTo([cx - k * rx, cy + ry], [cx - rx, cy + k * ry], [cx - rx, cy]),
                            PathSegment::CubicTo([cx - rx, cy - k * ry], [cx - k * rx, cy - ry], [cx, cy - ry]),
                            PathSegment::CubicTo([cx + k * rx, cy - ry], [cx + rx, cy - k * ry], [cx + rx, cy]),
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
                    scene.push_path(0, 0, circle_segments(atom.pos[0], atom.pos[1], 4.5), fill, None);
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
        scene.push_path(z, 0, segs, Some(SceneFill::Solid(SceneColor::new(col, 255))), None);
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
        let halos = scene.nodes.iter().filter(|n| n.z == 0 && n.prio == 0).count();
        assert_eq!(halos, 3);
    }
}

