//! ChemDraw Membrane Bilayer Generator
//!
//! Generates authentic phospholipid bilayer membranes (polar heads and fatty acid tails)
//! replicating ChemDraw `CDOrnamentedShape::DrawOrnaments` 1:1 with exact ellipse handedness,
//! modular sweep normalization, and `FadePercent`/`FillType` head styling.

use crate::cdxml::tags::tag_color::resolve_fade_color;
use crate::model::GraphicEntity;
use std::f32::consts::PI;

#[allow(clippy::too_many_arguments)]
fn emit_bilayer_unit(
    p: [f32; 2],
    ux: f32,
    uy: f32,
    nx: f32,
    ny: f32,
    elem_size: f32,
    double_layer: bool,
    is_full_ellipse: bool,
    z: usize,
    head_fill_idx: Option<usize>,
    stroke_idx: Option<usize>,
    head_stroke_w: f32,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let hr_factor = if is_full_ellipse { 0.452 } else { 0.50 };
    let head_radius = (elem_size * hr_factor).max(1.2);
    let tail_offset = head_radius * 0.25;
    let tail_sw = (elem_size * 0.11).clamp(0.45, 1.15);
    let half_s = if double_layer { elem_size * 1.00 } else { 0.0 };

    let p_out = [p[0] + half_s * nx, p[1] + half_s * ny];
    graphics.push((
        z,
        GraphicEntity::Circle {
            id: *next_id,
            center: p_out,
            radius: head_radius,
            stroke_width: head_stroke_w,
            filled: head_fill_idx.is_some(),
            dashed: false,
            color_idx: stroke_idx,
            fill_color_idx: head_fill_idx,
        },
    ));
    *next_id += 1;

    if !double_layer {
        let len = elem_size * 0.8;
        for sign in [1.0f32, -1.0f32] {
            let off_x = sign * tail_offset * ux;
            let off_y = sign * tail_offset * uy;
            let s = [
                p_out[0] + off_x - head_radius * nx,
                p_out[1] + off_y - head_radius * ny,
            ];
            let e = [s[0] - len * nx, s[1] - len * ny];
            graphics.push((
                z,
                GraphicEntity::Line {
                    id: *next_id,
                    start: s,
                    end: e,
                    stroke_width: tail_sw,
                    dashed: false,
                    color_idx: stroke_idx,
                },
            ));
            *next_id += 1;
        }
        return;
    }

    let p_in = [p[0] - half_s * nx, p[1] - half_s * ny];
    graphics.push((
        z,
        GraphicEntity::Circle {
            id: *next_id,
            center: p_in,
            radius: head_radius,
            stroke_width: head_stroke_w,
            filled: head_fill_idx.is_some(),
            dashed: false,
            color_idx: stroke_idx,
            fill_color_idx: head_fill_idx,
        },
    ));
    *next_id += 1;

    // Fatty acid tails from outer and inner heads toward bilayer midline
    let mid_gap = 0.045 * half_s;
    for sign in [1.0f32, -1.0f32] {
        let off_x = sign * tail_offset * ux;
        let off_y = sign * tail_offset * uy;
        let os = [
            p_out[0] + off_x - head_radius * nx,
            p_out[1] + off_y - head_radius * ny,
        ];
        let oe = [p[0] + off_x + mid_gap * nx, p[1] + off_y + mid_gap * ny];
        graphics.push((
            z,
            GraphicEntity::Line {
                id: *next_id,
                start: os,
                end: oe,
                stroke_width: tail_sw,
                dashed: false,
                color_idx: stroke_idx,
            },
        ));
        *next_id += 1;

        let is = [
            p_in[0] + off_x + head_radius * nx,
            p_in[1] + off_y + head_radius * ny,
        ];
        let ie = [p[0] + off_x - mid_gap * nx, p[1] + off_y - mid_gap * ny];
        graphics.push((
            z,
            GraphicEntity::Line {
                id: *next_id,
                start: is,
                end: ie,
                stroke_width: tail_sw,
                dashed: false,
                color_idx: stroke_idx,
            },
        ));
        *next_id += 1;
    }
}

/// Generate phospholipid bilayer elements along an elliptical arc (`MembraneArc`, `MembraneEllipse`, `MembraneMicelle`)
#[allow(clippy::too_many_arguments)]
pub fn generate_membrane_arc(
    center: [f32; 2],
    major_end: [f32; 2],
    minor_end: [f32; 2],
    start_deg: f32,
    end_deg: f32,
    element_size: f32,
    is_full_ellipse: bool,
    double_layer: bool,
    z: usize,
    color_idx: Option<usize>,
    fade_attr: Option<&str>,
    fill_type: Option<&str>,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let elem_size = if element_size > 0.5 {
        element_size
    } else {
        10.0
    };
    let cx = center[0];
    let cy = center[1];

    let ax = major_end[0] - cx;
    let ay = major_end[1] - cy;
    let rx = (ax * ax + ay * ay).sqrt();
    let bx = minor_end[0] - cx;
    let by = minor_end[1] - cy;
    let b_len_sq = bx * bx + by * by;
    if rx < 0.05 && b_len_sq < 0.0025 {
        return;
    }
    let (u_ax, u_ay) = if rx > 0.05 {
        (ax / rx, ay / rx)
    } else {
        (1.0, 0.0)
    };
    let ry = if b_len_sq > 0.0025 {
        b_len_sq.sqrt()
    } else {
        rx
    };
    let (u_bx, u_by) = if b_len_sq > 0.0025 {
        (bx / ry, by / ry)
    } else {
        (-u_ay, u_ax)
    };

    // Handedness factor of (U, V) basis matches ChemDraw arc orientation across all 15 sample arcs
    let cross = ax * by - ay * bx;
    let sgn = if cross >= 0.0 || b_len_sq <= 0.0025 {
        1.0f32
    } else {
        -1.0f32
    };

    let (a0, sweep) = if is_full_ellipse {
        (0.0f32, 2.0 * PI)
    } else {
        let s0 = start_deg.rem_euclid(360.0);
        let e0 = end_deg.rem_euclid(360.0);
        let mut sw = (e0 - s0).rem_euclid(360.0);
        if sw < 0.5 {
            sw = 360.0;
        }
        (s0.to_radians(), sw.to_radians())
    };

    const SAMPLES: usize = 256;
    let delta_a = sweep / SAMPLES as f32;
    let mut cum_len = Vec::with_capacity(SAMPLES + 1);
    cum_len.push(0.0f32);
    let mut prev_pt = eval_ellipse_pt(cx, cy, rx, ry, u_ax, u_ay, u_bx, u_by, sgn, a0);
    for s in 1..=SAMPLES {
        let t = a0 + s as f32 * delta_a;
        let pt = eval_ellipse_pt(cx, cy, rx, ry, u_ax, u_ay, u_bx, u_by, sgn, t);
        let seg = ((pt[0] - prev_pt[0]).powi(2) + (pt[1] - prev_pt[1]).powi(2)).sqrt();
        cum_len.push(cum_len[s - 1] + seg);
        prev_pt = pt;
    }
    let arc_len = *cum_len.last().unwrap_or(&0.0);

    let k = ((arc_len / elem_size).round() as usize).max(2);
    let end_i = if is_full_ellipse {
        k.saturating_sub(1)
    } else {
        k
    };
    let ds = arc_len / (k as f32);
    let dt_nominal = sweep / (k as f32);

    let angle_at_arc = |target_s: f32| -> f32 {
        let s_clamped = target_s.clamp(0.0, arc_len);
        let idx = cum_len.partition_point(|&v| v < s_clamped);
        if idx == 0 {
            a0
        } else if idx >= cum_len.len() {
            a0 + sweep
        } else {
            let s0 = cum_len[idx - 1];
            let s1 = cum_len[idx];
            let frac = if s1 > s0 + 1e-6 {
                (s_clamped - s0) / (s1 - s0)
            } else {
                0.0
            };
            a0 + ((idx - 1) as f32 + frac) * delta_a
        }
    };

    let is_solid = fill_type == Some("Solid");
    let head_fill_idx = if is_solid {
        color_idx
    } else {
        resolve_fade_color(color_idx, fade_attr, color_table)
    };
    let head_stroke_w = if is_solid { 0.0 } else { 0.75 };

    for i in 0..=end_i {
        let target_s = (i as f32) * ds;
        let t = angle_at_arc(target_s);
        let p = eval_ellipse_pt(cx, cy, rx, ry, u_ax, u_ay, u_bx, u_by, sgn, t);

        // Symmetric finite chord tangent prevents degenerate 90-degree flips on sharp minor vertices
        let half_step = (ds * 0.45).max(dt_nominal.abs() * 0.25);
        let (t_prev, t_next) = if is_full_ellipse {
            let s_p = (target_s - half_step).rem_euclid(arc_len.max(1e-4));
            let s_n = (target_s + half_step).rem_euclid(arc_len.max(1e-4));
            let tp = angle_at_arc(s_p);
            let tn = angle_at_arc(s_n);
            (tp, tn)
        } else {
            let s_p = (target_s - half_step).max(0.0);
            let s_n = (target_s + half_step).min(arc_len);
            (angle_at_arc(s_p), angle_at_arc(s_n))
        };
        let p0 = eval_ellipse_pt(cx, cy, rx, ry, u_ax, u_ay, u_bx, u_by, sgn, t_prev);
        let p1 = eval_ellipse_pt(cx, cy, rx, ry, u_ax, u_ay, u_bx, u_by, sgn, t_next);
        let tx = p1[0] - p0[0];
        let ty = p1[1] - p0[1];
        let t_len = (tx * tx + ty * ty).sqrt().max(1e-4);
        let ux = tx / t_len;
        let uy = ty / t_len;

        let mut nx = -uy;
        let mut ny = ux;
        if (p[0] - cx) * nx + (p[1] - cy) * ny < 0.0 {
            nx = -nx;
            ny = -ny;
        }

        emit_bilayer_unit(
            p,
            ux,
            uy,
            nx,
            ny,
            elem_size,
            double_layer,
            is_full_ellipse,
            z,
            head_fill_idx,
            color_idx,
            head_stroke_w,
            next_id,
            graphics,
        );
    }
}

/// Generate a straight phospholipid bilayer along segment `[p0, p1]` (`MembraneLine`)
#[allow(clippy::too_many_arguments)]
pub fn generate_membrane_line(
    center: [f32; 2],
    major_end: [f32; 2],
    element_size: f32,
    z: usize,
    color_idx: Option<usize>,
    fade_attr: Option<&str>,
    fill_type: Option<&str>,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let elem_size = if element_size > 0.5 {
        element_size
    } else {
        10.0
    };
    let dx = major_end[0] - center[0];
    let dy = major_end[1] - center[1];
    let half_len = (dx * dx + dy * dy).sqrt();
    if half_len < 1.0 {
        return;
    }
    let ux = dx / half_len;
    let uy = dy / half_len;
    let nx = -uy;
    let ny = ux;
    let total_len = half_len * 2.0;
    let start = [center[0] - dx, center[1] - dy];

    let k = ((total_len / elem_size).round() as usize).max(2);
    let is_solid = fill_type == Some("Solid");
    let head_fill_idx = if is_solid {
        color_idx
    } else {
        resolve_fade_color(color_idx, fade_attr, color_table)
    };
    let head_stroke_w = if is_solid { 0.0 } else { 0.75 };

    for i in 0..=k {
        let frac = i as f32 / k as f32;
        let p = [
            start[0] + ux * total_len * frac,
            start[1] + uy * total_len * frac,
        ];
        emit_bilayer_unit(
            p,
            ux,
            uy,
            nx,
            ny,
            elem_size,
            true,
            false,
            z,
            head_fill_idx,
            color_idx,
            head_stroke_w,
            next_id,
            graphics,
        );
    }
}

#[allow(clippy::too_many_arguments)]
#[inline]
fn eval_ellipse_pt(
    cx: f32,
    cy: f32,
    rx: f32,
    ry: f32,
    u_ax: f32,
    u_ay: f32,
    u_bx: f32,
    u_by: f32,
    sgn: f32,
    angle: f32,
) -> [f32; 2] {
    let cos_t = angle.cos();
    let sin_t = sgn * angle.sin();
    [
        cx + rx * cos_t * u_ax + ry * sin_t * u_bx,
        cy + rx * cos_t * u_ay + ry * sin_t * u_by,
    ]
}
