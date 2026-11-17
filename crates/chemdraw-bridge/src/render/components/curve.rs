//! CDXML Cubic Bezier Curve / Spline Component Emitter

use super::super::resolve_cdxml_color;
use super::super::scene::{PathSegment, RenderScene, SceneClip, SceneColor, SceneFill, SceneStroke};
use crate::model::{CdxmlDocument, GraphicEntity};

pub fn spline_segments(points: &[[f32; 2]], closed: bool) -> Vec<PathSegment> {
    let n = points.len();
    if n < 3 {
        return Vec::new();
    }
    let k = n / 3;
    let mut segs = Vec::new();
    if closed {
        segs.push(PathSegment::MoveTo(points[1 % n]));
        for s in 0..k {
            segs.push(PathSegment::CubicTo(
                points[(3 * s + 2) % n],
                points[(3 * s + 3) % n],
                points[(3 * s + 4) % n],
            ));
        }
        segs.push(PathSegment::Close);
    } else if k >= 2 {
        segs.push(PathSegment::MoveTo(points[1]));
        for s in 0..(k - 1) {
            segs.push(PathSegment::CubicTo(
                points[3 * s + 2],
                points[3 * s + 3],
                points[3 * s + 4],
            ));
        }
    } else {
        segs.push(PathSegment::MoveTo(points[0]));
        segs.push(PathSegment::LineTo(points[n - 1]));
    }
    segs
}

fn spline_anchor_bounds(points: &[[f32; 2]]) -> [f32; 4] {
    let mut min_x = f32::MAX;
    let mut min_y = f32::MAX;
    let mut max_x = f32::MIN;
    let mut max_y = f32::MIN;
    for p in points {
        min_x = min_x.min(p[0]);
        min_y = min_y.min(p[1]);
        max_x = max_x.max(p[0]);
        max_y = max_y.max(p[1]);
    }
    [min_x, min_y, max_x, max_y]
}

fn scale_segments(segs: &[PathSegment], hx: f32, hy: f32, sc: f32) -> Vec<PathSegment> {
    let s = 1.0 - sc;
    let map = |p: [f32; 2]| -> [f32; 2] { [p[0] * sc + s * hx, p[1] * sc + s * hy] };
    segs.iter()
        .map(|seg| match *seg {
            PathSegment::MoveTo(p) => PathSegment::MoveTo(map(p)),
            PathSegment::LineTo(p) => PathSegment::LineTo(map(p)),
            PathSegment::CubicTo(c1, c2, e) => PathSegment::CubicTo(map(c1), map(c2), map(e)),
            PathSegment::Close => PathSegment::Close,
        })
        .collect()
}

pub fn emit_curve_entity(scene: &mut RenderScene, g: &GraphicEntity, doc: &CdxmlDocument, z: usize) {
    let GraphicEntity::Curve {
        points,
        arrow_head,
        stroke_width,
        filled,
        shaded,
        closed,
        dashed,
        color_idx,
        fill_color_idx,
        ..
    } = g
    else {
        return;
    };

    let is_closed = *closed || *filled || *shaded;
    let base_segs = spline_segments(points, is_closed);
    if base_segs.is_empty() {
        return;
    }

    let col = resolve_cdxml_color(*color_idx, &doc.color_table).unwrap_or(scene.default_color);
    let fill_col = resolve_cdxml_color(*fill_color_idx, &doc.color_table).unwrap_or(col);
    let bg = scene.bg_color;

    if *shaded {
        let [x0, y0, x1, y1] = spline_anchor_bounds(points);
        let hx = x0 + 0.25 * (x1 - x0);
        let hy = y0 + 0.25 * (y1 - y0);
        let clip = SceneClip { segments: base_segs.clone(), even_odd: false };
        let steps = 32usize;
        let s_max = 8.0 / 9.0;
        for i in 0..steps {
            let t = (i as f32) / ((steps - 1) as f32);
            let s = t * s_max;
            let w_fg = (1.0 - t).powi(2);
            let w_bg = 1.0 - w_fg;
            let c = [
                fill_col[0] * w_fg + bg[0] * w_bg,
                fill_col[1] * w_fg + bg[1] * w_bg,
                fill_col[2] * w_fg + bg[2] * w_bg,
            ];
            scene.push_clipped_path(
                z,
                0,
                scale_segments(&base_segs, hx, hy, 1.0 - s),
                clip.clone(),
                Some(SceneFill::Solid(SceneColor::new(c, 255))),
                None,
            );
        }
        return;
    }

    let fill = if *filled {
        Some(SceneFill::Solid(SceneColor::new(fill_col, 255)))
    } else {
        None
    };
    let needs_outline = !*filled || (fill_color_idx.is_some() && *fill_color_idx != *color_idx);
    let stroke = if needs_outline && *stroke_width > 0.05 {
        Some(SceneStroke {
            width: *stroke_width,
            color: SceneColor::new(col, 255),
            dash: if *dashed { Some([1.4, 1.8]) } else { None },
            round_cap: true,
        })
    } else {
        None
    };
    scene.push_path(z, 0, base_segs, fill, stroke);

    if *arrow_head && points.len() >= 4 {
        let p_prev = points[points.len() - 3];
        let p_end = points[points.len() - 2];
        let dx = p_end[0] - p_prev[0];
        let dy = p_end[1] - p_prev[1];
        let len = dx.hypot(dy);
        if len > 1e-3 {
            let ux = dx / len;
            let uy = dy / len;
            let nx = -uy;
            let ny = ux;
            let hl = 5.5;
            let hw = 2.6;
            let bx = p_end[0] - ux * hl;
            let by = p_end[1] - uy * hl;
            scene.push_path(
                z,
                0,
                vec![
                    PathSegment::MoveTo(p_end),
                    PathSegment::LineTo([bx + nx * hw, by + ny * hw]),
                    PathSegment::LineTo([p_end[0] - ux * (hl * 0.7), p_end[1] - uy * (hl * 0.7)]),
                    PathSegment::LineTo([bx - nx * hw, by - ny * hw]),
                    PathSegment::Close,
                ],
                Some(SceneFill::Solid(SceneColor::new(col, 255))),
                None,
            );
        }
    }
}
