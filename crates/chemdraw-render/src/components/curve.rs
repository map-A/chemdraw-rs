//! CDXML Cubic Bezier Curve / Spline Component Emitter

use super::super::resolve_cdxml_color;
use super::super::scene::{
    PathSegment, RenderScene, SceneClip, SceneColor, SceneFill, SceneStroke,
};
use crate::model::GraphicEntity;
use chemdraw_xcdx::XcdxDocument;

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

pub fn segments_tight_bounds(segs: &[PathSegment]) -> Option<[f32; 4]> {
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    let mut cur = [0.0f32, 0.0f32];
    for seg in segs {
        match *seg {
            PathSegment::MoveTo(p) => {
                min_x = min_x.min(p[0]);
                min_y = min_y.min(p[1]);
                max_x = max_x.max(p[0]);
                max_y = max_y.max(p[1]);
                cur = p;
            }
            PathSegment::LineTo(p) => {
                min_x = min_x.min(p[0]);
                min_y = min_y.min(p[1]);
                max_x = max_x.max(p[0]);
                max_y = max_y.max(p[1]);
                cur = p;
            }
            PathSegment::CubicTo(c1, c2, p3) => {
                let p0 = cur;
                min_x = min_x.min(p3[0]);
                min_y = min_y.min(p3[1]);
                max_x = max_x.max(p3[0]);
                max_y = max_y.max(p3[1]);
                for axis in 0..2 {
                    let v0 = p0[axis];
                    let v1 = c1[axis];
                    let v2 = c2[axis];
                    let v3 = p3[axis];
                    let a = -v0 + 3.0 * v1 - 3.0 * v2 + v3;
                    let b = 2.0 * (v0 - 2.0 * v1 + v2);
                    let c = v1 - v0;
                    let eval = |t: f32| -> f32 {
                        let mt = 1.0 - t;
                        mt * mt * mt * v0
                            + 3.0 * mt * mt * t * v1
                            + 3.0 * mt * t * t * v2
                            + t * t * t * v3
                    };
                    if a.abs() < 1e-6 {
                        if b.abs() > 1e-6 {
                            let t = -c / b;
                            if t > 0.0 && t < 1.0 {
                                let val = eval(t);
                                if axis == 0 {
                                    min_x = min_x.min(val);
                                    max_x = max_x.max(val);
                                } else {
                                    min_y = min_y.min(val);
                                    max_y = max_y.max(val);
                                }
                            }
                        }
                    } else {
                        let disc = b * b - 4.0 * a * c;
                        if disc >= 0.0 {
                            let sq = disc.sqrt();
                            for t in [(-b - sq) / (2.0 * a), (-b + sq) / (2.0 * a)] {
                                if t > 0.0 && t < 1.0 {
                                    let val = eval(t);
                                    if axis == 0 {
                                        min_x = min_x.min(val);
                                        max_x = max_x.max(val);
                                    } else {
                                        min_y = min_y.min(val);
                                        max_y = max_y.max(val);
                                    }
                                }
                            }
                        }
                    }
                }
                cur = p3;
            }
            PathSegment::Close => {}
        }
    }
    if min_x <= max_x && min_y <= max_y {
        Some([min_x, min_y, max_x, max_y])
    } else {
        None
    }
}

fn spline_anchor_bounds(segs: &[PathSegment], points: &[[f32; 2]]) -> [f32; 4] {
    if let Some(b) = segments_tight_bounds(segs) {
        return b;
    }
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

pub fn emit_curve_entity(scene: &mut RenderScene, g: &GraphicEntity, doc: &XcdxDocument, z: usize) {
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

    // Only wrap the trailing cubic segment around `points[0]` when `Closed="yes"` (`*closed`);
    // if an open spline has `FillType="Solid"|"Shaded"`, close the open spline with a straight chord.
    let mut base_segs = spline_segments(points, *closed);
    if base_segs.is_empty() {
        return;
    }
    if (*filled || *shaded) && !*closed {
        base_segs.push(PathSegment::Close);
    }

    let col = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
        .unwrap_or(scene.default_color);
    let fill_col =
        resolve_cdxml_color(*fill_color_idx, &doc.document.theme.color_palette).unwrap_or(col);
    let bg = scene.bg_color;

    if *shaded {
        let [x0, y0, x1, y1] = spline_anchor_bounds(&base_segs, points);
        let hx = x0 + 0.25 * (x1 - x0);
        let hy = y0 + 0.25 * (y1 - y0);
        let clip = SceneClip {
            segments: base_segs.clone(),
            even_odd: false,
        };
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
