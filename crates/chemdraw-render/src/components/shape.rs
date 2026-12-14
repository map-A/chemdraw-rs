//! CDXML Shape Component Emitter (`Rectangle`, `Oval`, `Circle`, `Polygon`, `Line`, `Arc`)

use super::super::resolve_cdxml_color;
use super::super::scene::{
    PathSegment, RenderScene, SceneClip, SceneColor, SceneFill, SceneStroke, circle_segments,
};
use crate::model::GraphicEntity;
use chemdraw_xcdx::XcdxDocument;

#[inline]
fn lerp_gen(fg: [f32; 3], bg: [f32; 3], w_fg: f32) -> [f32; 3] {
    let w_bg = 1.0 - w_fg;
    [
        fg[0] * w_fg + bg[0] * w_bg,
        fg[1] * w_fg + bg[1] * w_bg,
        fg[2] * w_fg + bg[2] * w_bg,
    ]
}

#[inline]
fn dash_pattern(dashed: bool, hash_spacing: f32) -> Option<[f32; 2]> {
    if !dashed {
        return None;
    }
    let hs = hash_spacing.clamp(1.2, 4.0);
    Some([(hs * 1.11).max(0.8), (hs * 0.89).max(0.8)])
}

pub fn rect_segments(x: f32, y: f32, w: f32, h: f32, cr: Option<f32>) -> Vec<PathSegment> {
    let Some(r_raw) = cr else {
        return vec![
            PathSegment::MoveTo([x, y]),
            PathSegment::LineTo([x + w, y]),
            PathSegment::LineTo([x + w, y + h]),
            PathSegment::LineTo([x, y + h]),
            PathSegment::Close,
        ];
    };
    let r = r_raw.min(w * 0.5).min(h * 0.5).max(0.0);
    if r <= 0.05 {
        return rect_segments(x, y, w, h, None);
    }
    let k = 0.55228475 * r;
    vec![
        PathSegment::MoveTo([x + r, y]),
        PathSegment::LineTo([x + w - r, y]),
        PathSegment::CubicTo([x + w - r + k, y], [x + w, y + r - k], [x + w, y + r]),
        PathSegment::LineTo([x + w, y + h - r]),
        PathSegment::CubicTo(
            [x + w, y + h - r + k],
            [x + w - r + k, y + h],
            [x + w - r, y + h],
        ),
        PathSegment::LineTo([x + r, y + h]),
        PathSegment::CubicTo([x + r - k, y + h], [x, y + h - r + k], [x, y + h - r]),
        PathSegment::LineTo([x, y + r]),
        PathSegment::CubicTo([x, y + r - k], [x + r - k, y], [x + r, y]),
        PathSegment::Close,
    ]
}

fn ellipse_basis_segments(cx: f32, cy: f32, u: [f32; 2], v: [f32; 2]) -> Vec<PathSegment> {
    let k = 0.55228475;
    let pt =
        |px: f32, py: f32| -> [f32; 2] { [cx + px * u[0] + py * v[0], cy + px * u[1] + py * v[1]] };
    vec![
        PathSegment::MoveTo(pt(1.0, 0.0)),
        PathSegment::CubicTo(pt(1.0, k), pt(k, 1.0), pt(0.0, 1.0)),
        PathSegment::CubicTo(pt(-k, 1.0), pt(-1.0, k), pt(-1.0, 0.0)),
        PathSegment::CubicTo(pt(-1.0, -k), pt(-k, -1.0), pt(0.0, -1.0)),
        PathSegment::CubicTo(pt(k, -1.0), pt(1.0, -k), pt(1.0, 0.0)),
        PathSegment::Close,
    ]
}

pub fn oval_segments(
    cx: f32,
    cy: f32,
    rx: f32,
    ry: f32,
    rotation: f32,
    basis_u: Option<[f32; 2]>,
    basis_v: Option<[f32; 2]>,
) -> Vec<PathSegment> {
    if let (Some(u), Some(v)) = (basis_u, basis_v) {
        return ellipse_basis_segments(cx, cy, u, v);
    }
    let (s, c) = rotation.sin_cos();
    ellipse_basis_segments(cx, cy, [rx * c, rx * s], [-ry * s, ry * c])
}

fn emit_shaded_oval_layers(
    scene: &mut RenderScene,
    z: usize,
    cx: f32,
    cy: f32,
    rx: f32,
    ry: f32,
    rotation: f32,
    basis_u: Option<[f32; 2]>,
    basis_v: Option<[f32; 2]>,
    fg: [f32; 3],
    bg: [f32; 3],
) {
    let (u, v) = if let (Some(bu), Some(bv)) = (basis_u, basis_v) {
        (bu, bv)
    } else {
        let (s, c) = rotation.sin_cos();
        ([rx * c, rx * s], [-ry * s, ry * c])
    };
    let hw = (u[0] * u[0] + v[0] * v[0]).sqrt();
    let hh = (u[1] * u[1] + v[1] * v[1]).sqrt();
    if hw < 0.05 || hh < 0.05 {
        return;
    }
    let mut hx = -0.5 * hw;
    let mut hy = -0.5 * hh;
    let det = u[0] * v[1] - u[1] * v[0];
    if det.abs() > 1e-4 {
        let a = (hx * v[1] - hy * v[0]) / det;
        let b = (u[0] * hy - u[1] * hx) / det;
        let norm = (a * a + b * b).sqrt();
        if norm > 0.85 {
            let k = 0.85 / norm;
            hx = a * k * u[0] + b * k * v[0];
            hy = a * k * u[1] + b * k * v[1];
        }
    }
    let steps = 32usize;
    let s_max = 8.0 / 9.0;
    for i in 0..steps {
        let t = (i as f32) / ((steps - 1) as f32);
        let s = t * s_max;
        let sc = 1.0 - s;
        let segs = ellipse_basis_segments(
            cx + s * hx,
            cy + s * hy,
            [u[0] * sc, u[1] * sc],
            [v[0] * sc, v[1] * sc],
        );
        let col = lerp_gen(fg, bg, (1.0 - t).powi(2));
        scene.push_path(
            z,
            0,
            segs,
            Some(SceneFill::Solid(SceneColor::new(col, 255))),
            None,
        );
    }
}

fn emit_shaded_rect_layers(
    scene: &mut RenderScene,
    z: usize,
    x: f32,
    y: f32,
    w: f32,
    h: f32,
    cr: Option<f32>,
    fg: [f32; 3],
    bg: [f32; 3],
) {
    let steps = 32usize;
    let s_max = 8.0 / 9.0;
    for i in 0..steps {
        let t = (i as f32) / ((steps - 1) as f32);
        let s = t * s_max;
        let cw = w * (1.0 - s);
        let ch = h * (1.0 - s);
        if cw <= 0.15 || ch <= 0.15 {
            break;
        }
        let segs = rect_segments(
            x + s * w * 0.0625,
            y + s * h * 0.0625,
            cw,
            ch,
            cr.map(|v| v * (1.0 - s)),
        );
        let col = lerp_gen(fg, bg, (1.0 - t).powi(2));
        scene.push_path(
            z,
            0,
            segs,
            Some(SceneFill::Solid(SceneColor::new(col, 255))),
            None,
        );
    }
}

fn emit_shaded_poly_layers(
    scene: &mut RenderScene,
    z: usize,
    points: &[[f32; 2]],
    fg: [f32; 3],
    bg: [f32; 3],
) {
    if points.len() < 3 {
        return;
    }
    let (mut min_x, mut min_y, mut max_x, mut max_y) = (f32::MAX, f32::MAX, f32::MIN, f32::MIN);
    for p in points {
        min_x = min_x.min(p[0]);
        min_y = min_y.min(p[1]);
        max_x = max_x.max(p[0]);
        max_y = max_y.max(p[1]);
    }
    let outer_segs = {
        let mut s = Vec::with_capacity(points.len() + 1);
        for (j, p) in points.iter().enumerate() {
            if j == 0 {
                s.push(PathSegment::MoveTo(*p));
            } else {
                s.push(PathSegment::LineTo(*p));
            }
        }
        s.push(PathSegment::Close);
        s
    };
    let clip = SceneClip {
        segments: outer_segs,
        even_odd: false,
    };
    let hx = min_x + 0.25 * (max_x - min_x);
    let hy = min_y + 0.25 * (max_y - min_y);
    let steps = 24usize;
    let s_max = 8.0 / 9.0;
    for i in 0..steps {
        let t = (i as f32) / ((steps - 1) as f32);
        let s = t * s_max;
        let sc = 1.0 - s;
        let mut segs = Vec::with_capacity(points.len() + 1);
        for (j, p) in points.iter().enumerate() {
            let np = [p[0] * sc + s * hx, p[1] * sc + s * hy];
            if j == 0 {
                segs.push(PathSegment::MoveTo(np));
            } else {
                segs.push(PathSegment::LineTo(np));
            }
        }
        segs.push(PathSegment::Close);
        let col = lerp_gen(fg, bg, (1.0 - t).powi(2));
        scene.push_clipped_path(
            z,
            0,
            segs,
            clip.clone(),
            Some(SceneFill::Solid(SceneColor::new(col, 255))),
            None,
        );
    }
}

pub fn parse_svg_path_to_segments(d: &str, offset: [f32; 2]) -> Vec<PathSegment> {
    let mut segs = Vec::new();
    let mut cur_cmd = ' ';
    let mut numbers = Vec::new();

    let flush_cmd = |cmd: char, nums: &[f32], segs: &mut Vec<PathSegment>| match cmd {
        'M' => {
            let mut i = 0;
            while i + 1 < nums.len() {
                let pt = [nums[i] + offset[0], nums[i + 1] + offset[1]];
                if i == 0 {
                    segs.push(PathSegment::MoveTo(pt));
                } else {
                    segs.push(PathSegment::LineTo(pt));
                }
                i += 2;
            }
        }
        'L' => {
            let mut i = 0;
            while i + 1 < nums.len() {
                segs.push(PathSegment::LineTo([
                    nums[i] + offset[0],
                    nums[i + 1] + offset[1],
                ]));
                i += 2;
            }
        }
        'C' => {
            let mut i = 0;
            while i + 5 < nums.len() {
                let cp1 = [nums[i] + offset[0], nums[i + 1] + offset[1]];
                let cp2 = [nums[i + 2] + offset[0], nums[i + 3] + offset[1]];
                let p = [nums[i + 4] + offset[0], nums[i + 5] + offset[1]];
                segs.push(PathSegment::CubicTo(cp1, cp2, p));
                i += 6;
            }
        }
        'Z' | 'z' => {
            segs.push(PathSegment::Close);
        }
        _ => {}
    };

    let mut token = String::new();
    for ch in d.chars() {
        if ch.is_ascii_alphabetic() {
            if !token.is_empty() {
                if let Ok(n) = token.trim().parse::<f32>() {
                    numbers.push(n);
                }
                token.clear();
            }
            if cur_cmd != ' ' {
                flush_cmd(cur_cmd, &numbers, &mut segs);
                numbers.clear();
            }
            cur_cmd = ch;
        } else if ch == ',' || ch.is_whitespace() {
            if !token.is_empty() {
                if let Ok(n) = token.trim().parse::<f32>() {
                    numbers.push(n);
                }
                token.clear();
            }
        } else if ch == '-' {
            if !token.is_empty() {
                if let Ok(n) = token.trim().parse::<f32>() {
                    numbers.push(n);
                }
                token.clear();
            }
            token.push(ch);
        } else {
            token.push(ch);
        }
    }
    if !token.is_empty() {
        if let Ok(n) = token.trim().parse::<f32>() {
            numbers.push(n);
        }
    }
    if cur_cmd != ' ' {
        flush_cmd(cur_cmd, &numbers, &mut segs);
    }

    segs
}

pub fn emit_shape_entity(scene: &mut RenderScene, g: &GraphicEntity, doc: &XcdxDocument, z: usize) {
    let hs = doc.document.style.hash_spacing;
    let bg = scene.bg_color;
    let def_col = scene.default_color;

    match g {
        GraphicEntity::Line {
            start,
            end,
            stroke_width,
            dashed,
            color_idx,
            ..
        } => {
            if *stroke_width <= 0.02 {
                return;
            }
            let col = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
                .unwrap_or(def_col);
            scene.push_path(
                z,
                0,
                vec![PathSegment::MoveTo(*start), PathSegment::LineTo(*end)],
                None,
                Some(SceneStroke {
                    width: *stroke_width,
                    color: SceneColor::new(col, 255),
                    dash: dash_pattern(*dashed, hs),
                    round_cap: false,
                }),
            );
        }
        GraphicEntity::Arc {
            center,
            radius,
            start_angle,
            end_angle,
            stroke_width,
            color_idx,
            ..
        } => {
            let col = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
                .unwrap_or(def_col);
            let steps = 36usize;
            let sweep = end_angle - start_angle;
            let mut segs = Vec::with_capacity(steps + 1);
            for i in 0..=steps {
                let th = start_angle + sweep * (i as f32 / steps as f32);
                let pt = [center[0] + radius * th.cos(), center[1] + radius * th.sin()];
                if i == 0 {
                    segs.push(PathSegment::MoveTo(pt));
                } else {
                    segs.push(PathSegment::LineTo(pt));
                }
            }
            scene.push_path(
                z,
                0,
                segs,
                None,
                Some(SceneStroke {
                    width: stroke_width.max(0.4),
                    color: SceneColor::new(col, 255),
                    dash: None,
                    round_cap: true,
                }),
            );
        }
        GraphicEntity::Circle {
            center,
            radius,
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
            ..
        } => {
            let segs = circle_segments(center[0], center[1], *radius);
            let fill = if *filled {
                let fcol = resolve_cdxml_color(
                    fill_color_idx.or(*color_idx),
                    &doc.document.theme.color_palette,
                )
                .unwrap_or(def_col);
                Some(SceneFill::Solid(SceneColor::new(fcol, 255)))
            } else {
                None
            };
            let stroke = if *stroke_width > 0.05 {
                let scol = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
                    .unwrap_or(def_col);
                Some(SceneStroke {
                    width: *stroke_width,
                    color: SceneColor::new(scol, 255),
                    dash: dash_pattern(*dashed, hs),
                    round_cap: false,
                })
            } else {
                None
            };
            scene.push_path(z, 0, segs, fill, stroke);
        }
        GraphicEntity::Oval {
            center,
            radius_x,
            radius_y,
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
            shaded,
            rotation,
            basis_u,
            basis_v,
            ..
        } => {
            let fcol = resolve_cdxml_color(
                fill_color_idx.or(*color_idx),
                &doc.document.theme.color_palette,
            )
            .unwrap_or(def_col);
            if *shaded {
                emit_shaded_oval_layers(
                    scene, z, center[0], center[1], *radius_x, *radius_y, *rotation, *basis_u,
                    *basis_v, fcol, bg,
                );
                return;
            }
            let segs = oval_segments(
                center[0], center[1], *radius_x, *radius_y, *rotation, *basis_u, *basis_v,
            );
            let fill = if *filled {
                Some(SceneFill::Solid(SceneColor::new(fcol, 255)))
            } else {
                None
            };
            let stroke = if *stroke_width > 0.05 {
                let scol = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
                    .unwrap_or(def_col);
                Some(SceneStroke {
                    width: *stroke_width,
                    color: SceneColor::new(scol, 255),
                    dash: dash_pattern(*dashed, hs),
                    round_cap: false,
                })
            } else {
                None
            };
            scene.push_path(z, 0, segs, fill, stroke);
        }
        GraphicEntity::Rectangle {
            bounds,
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
            corner_radius,
            shaded,
            shadow_size,
            shadow_dir,
            ..
        } => {
            let (x, y) = (bounds[0], bounds[1]);
            let (w, h) = (bounds[2] - bounds[0], bounds[3] - bounds[1]);
            let border_col = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
                .unwrap_or(def_col);
            let fill_col = resolve_cdxml_color(
                fill_color_idx.or(*color_idx),
                &doc.document.theme.color_palette,
            )
            .unwrap_or(border_col);
            if let Some(ss) = shadow_size {
                let [dx_s, dy_s] = shadow_dir.unwrap_or([1.0, 1.0]);
                let sx = ss * dx_s;
                let sy = ss * dy_s;
                let sc = SceneColor::new(border_col, 63);
                if *filled {
                    scene.push_path(
                        z,
                        0,
                        rect_segments(x + sx, y + sy, w, h, *corner_radius),
                        Some(SceneFill::Solid(sc)),
                        None,
                    );
                } else if corner_radius.is_none() {
                    // For unfilled sharp rectangles, emit disjoint exterior shadow strips directly.
                    // This avoids full-box fill artifacts on GPUI backends that do not support clipping masks,
                    // and ensures the interior of the rectangle remains 100% transparent.
                    let (v_w, h_h) = (sx.abs(), sy.abs());
                    if v_w > 0.05 {
                        let vx = if sx > 0.0 { x + w } else { x + sx };
                        let vy = y + sy;
                        let vh = h;
                        scene.push_path(
                            z,
                            0,
                            rect_segments(vx, vy, v_w, vh, None),
                            Some(SceneFill::Solid(sc)),
                            None,
                        );
                    }
                    if h_h > 0.05 {
                        let hx = if sx > 0.0 { x + sx } else { x };
                        let hy = if sy > 0.0 { y + h } else { y + sy };
                        let hw = w - v_w;
                        if hw > 0.05 {
                            scene.push_path(
                                z,
                                0,
                                rect_segments(hx, hy, hw, h_h, None),
                                Some(SceneFill::Solid(sc)),
                                None,
                            );
                        }
                    }
                } else {
                    let pad = ss.abs() + stroke_width.max(1.0) + 12.0;
                    let mut clip_segs =
                        rect_segments(x - pad, y - pad, w + 2.0 * pad, h + 2.0 * pad, None);
                    clip_segs.extend(rect_segments(x, y, w, h, *corner_radius));
                    scene.push_clipped_path(
                        z,
                        0,
                        rect_segments(x + sx, y + sy, w, h, *corner_radius),
                        SceneClip {
                            segments: clip_segs,
                            even_odd: true,
                        },
                        Some(SceneFill::Solid(sc)),
                        None,
                    );
                }
            }
            if *shaded {
                emit_shaded_rect_layers(scene, z, x, y, w, h, *corner_radius, fill_col, bg);
            } else if *filled {
                scene.push_path(
                    z,
                    0,
                    rect_segments(x, y, w, h, *corner_radius),
                    Some(SceneFill::Solid(SceneColor::new(fill_col, 255))),
                    None,
                );
            }
            if *stroke_width > 0.05 {
                scene.push_path(
                    z,
                    0,
                    rect_segments(x, y, w, h, *corner_radius),
                    None,
                    Some(SceneStroke {
                        width: *stroke_width,
                        color: SceneColor::new(border_col, 255),
                        dash: dash_pattern(*dashed, hs),
                        round_cap: false,
                    }),
                );
            }
        }
        GraphicEntity::Polygon {
            points,
            stroke_width,
            filled,
            shaded,
            color_idx,
            ..
        } => {
            let col = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
                .unwrap_or(def_col);
            if *shaded {
                emit_shaded_poly_layers(scene, z, points, col, bg);
            } else if let Some(first) = points.first() {
                let mut segs = Vec::with_capacity(points.len() + 1);
                segs.push(PathSegment::MoveTo(*first));
                for pt in &points[1..] {
                    segs.push(PathSegment::LineTo(*pt));
                }
                segs.push(PathSegment::Close);
                let fill = if *filled {
                    Some(SceneFill::Solid(SceneColor::new(col, 255)))
                } else {
                    None
                };
                let stroke = if !*filled && *stroke_width > 0.05 {
                    Some(SceneStroke {
                        width: *stroke_width,
                        color: SceneColor::new(col, 255),
                        dash: None,
                        round_cap: false,
                    })
                } else {
                    None
                };
                scene.push_path(z, 0, segs, fill, stroke);
            }
        }
        GraphicEntity::Table {
            bounds,
            rows,
            cols,
            stroke_width,
            color_idx,
            ..
        } => {
            let col = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
                .unwrap_or(def_col);
            let min_x = bounds[0].min(bounds[2]);
            let max_x = bounds[0].max(bounds[2]);
            let min_y = bounds[1].min(bounds[3]);
            let max_y = bounds[1].max(bounds[3]);
            let w = max_x - min_x;
            let h = max_y - min_y;
            let stroke = Some(SceneStroke {
                width: stroke_width.max(0.4),
                color: SceneColor::new(col, 255),
                dash: None,
                round_cap: false,
            });

            // Outer rectangle
            let segs = rect_segments(min_x, min_y, w, h, None);
            scene.push_path(z, 0, segs, None, stroke.clone());

            let r_count = (*rows).max(1);
            let c_count = (*cols).max(1);
            let cell_w = w / (c_count as f32);
            let cell_h = h / (r_count as f32);

            for r in 1..r_count {
                let y = min_y + (r as f32) * cell_h;
                scene.push_path(
                    z,
                    0,
                    vec![
                        PathSegment::MoveTo([min_x, y]),
                        PathSegment::LineTo([max_x, y]),
                    ],
                    None,
                    stroke.clone(),
                );
            }
            for c in 1..c_count {
                let x = min_x + (c as f32) * cell_w;
                scene.push_path(
                    z,
                    0,
                    vec![
                        PathSegment::MoveTo([x, min_y]),
                        PathSegment::LineTo([x, max_y]),
                    ],
                    None,
                    stroke.clone(),
                );
            }
        }
        GraphicEntity::Path {
            d,
            offset,
            stroke_width,
            color_idx,
            fill_color_idx,
            filled,
            ..
        } => {
            let segs = parse_svg_path_to_segments(d, *offset);
            let fill = if *filled {
                let fcol = resolve_cdxml_color(
                    fill_color_idx.or(*color_idx),
                    &doc.document.theme.color_palette,
                )
                .unwrap_or(def_col);
                Some(SceneFill::Solid(SceneColor::new(fcol, 255)))
            } else {
                None
            };
            let stroke = if *stroke_width > 0.02 || !*filled {
                let scol = resolve_cdxml_color(*color_idx, &doc.document.theme.color_palette)
                    .unwrap_or(def_col);
                Some(SceneStroke {
                    width: stroke_width.max(0.4),
                    color: SceneColor::new(scol, 255),
                    dash: None,
                    round_cap: true,
                })
            } else {
                None
            };
            scene.push_path(z, 0, segs, fill, stroke);
        }
        _ => {}
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_step3_rect_shadow_clipping_and_corner_radius() {
        let doc = XcdxDocument::default();
        let mut scene =
            RenderScene::new([0.0, 0.0, 200.0, 200.0], [1.0, 1.0, 1.0], [0.0, 0.0, 0.0]);
        let entity = GraphicEntity::Rectangle {
            id: 1,
            bounds: [10.0, 10.0, 90.0, 50.0],
            stroke_width: 1.0,
            filled: false,
            dashed: false,
            color_idx: None,
            fill_color_idx: None,
            corner_radius: Some(4.0),
            shaded: false,
            shadow_size: Some(3.0),
            shadow_dir: Some([1.0, 1.0]),
        };
        emit_shape_entity(&mut scene, &entity, &doc, 0);
        let clipped = scene.nodes.iter().any(|n| match &n.kind {
            crate::SceneNodeKind::Path { clip, .. } => clip.as_ref().is_some_and(|c| c.even_odd),
            _ => false,
        });
        assert!(
            clipped,
            "Unfilled shadow rectangle must emit EvenOdd clipped shadow path"
        );
    }

    #[test]
    fn test_unfilled_sharp_rect_shadow_disjoint_strips() {
        let doc = XcdxDocument::default();
        let mut scene =
            RenderScene::new([0.0, 0.0, 200.0, 200.0], [1.0, 1.0, 1.0], [0.0, 0.0, 0.0]);
        let entity = GraphicEntity::Rectangle {
            id: 2,
            bounds: [10.0, 10.0, 90.0, 50.0],
            stroke_width: 1.0,
            filled: false,
            dashed: false,
            color_idx: None,
            fill_color_idx: None,
            corner_radius: None,
            shaded: false,
            shadow_size: Some(3.0),
            shadow_dir: Some([1.0, 1.0]),
        };
        emit_shape_entity(&mut scene, &entity, &doc, 0);
        let has_clip = scene.nodes.iter().any(|n| match &n.kind {
            crate::SceneNodeKind::Path { clip, .. } => clip.is_some(),
            _ => false,
        });
        assert!(
            !has_clip,
            "Unfilled sharp shadow rectangle should emit direct shadow strips without clipping"
        );
    }
}
