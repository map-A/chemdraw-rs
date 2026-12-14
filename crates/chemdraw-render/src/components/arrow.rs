//! CDXML Reaction & Curved Arrow Component Emitter

use super::super::resolve_cdxml_color;
use super::super::scene::{PathSegment, RenderScene, SceneColor, SceneFill, SceneStroke};
use super::arrow_geom::{build_arrow_paths, build_hollow_arrow_path};
use crate::model::{ArrowType, GraphicEntity};
use chemdraw_xcdx::XcdxDocument;
use tiny_skia::PathSegment as SkiaSeg;

pub fn skia_path_to_segments(path: &tiny_skia::Path) -> Vec<PathSegment> {
    let mut segs = Vec::new();
    let mut last = [0.0f32, 0.0f32];
    for seg in path.segments() {
        match seg {
            SkiaSeg::MoveTo(p) => {
                last = [p.x, p.y];
                segs.push(PathSegment::MoveTo(last));
            }
            SkiaSeg::LineTo(p) => {
                last = [p.x, p.y];
                segs.push(PathSegment::LineTo(last));
            }
            SkiaSeg::QuadTo(q, p) => {
                let c1 = [
                    last[0] + (2.0 / 3.0) * (q.x - last[0]),
                    last[1] + (2.0 / 3.0) * (q.y - last[1]),
                ];
                let c2 = [
                    p.x + (2.0 / 3.0) * (q.x - p.x),
                    p.y + (2.0 / 3.0) * (q.y - p.y),
                ];
                last = [p.x, p.y];
                segs.push(PathSegment::CubicTo(c1, c2, last));
            }
            SkiaSeg::CubicTo(c1, c2, p) => {
                last = [p.x, p.y];
                segs.push(PathSegment::CubicTo([c1.x, c1.y], [c2.x, c2.y], last));
            }
            SkiaSeg::Close => segs.push(PathSegment::Close),
        }
    }
    segs
}

pub fn emit_arrow_entity(scene: &mut RenderScene, g: &GraphicEntity, doc: &XcdxDocument, z: usize) {
    let GraphicEntity::Arrow {
        start,
        end,
        arrow_type,
        head_size,
        stroke_width,
        dashed,
        color_idx,
        fill_color_idx,
        shaft_spacing,
        head_width,
        head_center_size,
        center,
        angular_size,
        ..
    } = g
    else {
        return;
    };

    let col = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
        .unwrap_or(scene.default_color);
    let col_sc = SceneColor::new(col, 255);

    if matches!(arrow_type, ArrowType::Hollow) {
        if let Some(path) = build_hollow_arrow_path(
            start[0],
            start[1],
            end[0],
            end[1],
            *center,
            *angular_size,
            *head_size,
            *shaft_spacing,
            1.0,
        ) {
            let segs = skia_path_to_segments(&path);
            let fill = resolve_cdxml_color(*fill_color_idx, &doc.document.theme.color_palette)
                .map(|fc| SceneFill::Solid(SceneColor::new(fc, 255)));
            let stroke = Some(SceneStroke {
                width: stroke_width.max(0.4),
                color: col_sc,
                dash: None,
                round_cap: false,
            });
            scene.push_path(z, 0, segs, fill, stroke);
        }
        return;
    }

    let (strokes, fills) = build_arrow_paths(
        start[0],
        start[1],
        end[0],
        end[1],
        *center,
        *angular_size,
        *arrow_type,
        *head_size,
        *stroke_width,
        *shaft_spacing,
        *head_width,
        *head_center_size,
        1.0,
    );
    let dash = if *dashed {
        let hs = doc.document.style.hash_spacing.clamp(1.2, 4.0);
        Some([(hs * 1.11).max(0.8), (hs * 0.89).max(0.8)])
    } else {
        None
    };

    for sp in &strokes {
        scene.push_path(
            z,
            0,
            skia_path_to_segments(sp),
            None,
            Some(SceneStroke {
                width: stroke_width.max(0.05),
                color: col_sc,
                dash,
                round_cap: false,
            }),
        );
    }
    for fp in &fills {
        scene.push_path(
            z,
            0,
            skia_path_to_segments(fp),
            Some(SceneFill::Solid(col_sc)),
            None,
        );
    }
}
