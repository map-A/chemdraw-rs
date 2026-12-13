//! Bioshapes and Membranes CDXML Parser Facade & Parametric Helix/Protein Generators
//!
//! Delegates `<bioshape>` parsing to `cdxml/tags/tag_bioshape` and houses
//! parametric DNA double helix and GPCR 7-TM helix protein bundle generators.

use super::tags::tag_bioshape::{
    AffineFrame, parse_single_bioshape as tag_parse_single_bioshape, push_filled_outlined_poly,
};
use super::tags::tag_color::resolve_fade_color;
use super::tree::XmlNode;
use crate::model::GraphicEntity;
use std::f32::consts::PI;

pub fn parse_single_bioshape(
    node: &XmlNode,
    offset: [f32; 2],
    parent_z: usize,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    tag_parse_single_bioshape(node, offset, parent_z, color_table, next_id, graphics);
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn generate_dna_helix(
    node: &XmlNode,
    frame: &AffineFrame,
    z: usize,
    color_idx: Option<usize>,
    fade_attr: Option<&str>,
    fill_type: Option<&str>,
    sw: f32,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let u_len = (frame.u[0] * frame.u[0] + frame.u[1] * frame.u[1])
        .sqrt()
        .max(5.0);
    let ux = frame.u[0] / u_len;
    let uy = frame.u[1] / u_len;
    let nx = uy;
    let ny = -ux;

    let wave_h = node
        .attr("DNAWaveHeight")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(20.0);
    let wave_len = node
        .attr("DNAWaveLength")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(30.0)
        .max(6.0);
    let wave_w = node
        .attr("DNAWaveWidth")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(5.0)
        .max(1.0);
    let wave_off = node
        .attr("DNAWaveOffset")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(wave_w);

    let half_l = 0.5 * wave_len;
    let n_half = ((2.0 * u_len) / half_l).floor().max(1.0) as usize;
    let amp = 0.5 * wave_h;
    let base = [frame.c[0] - frame.u[0], frame.c[1] - frame.u[1]];

    let map_helix =
        |s: f32, y: f32| -> [f32; 2] { [base[0] + s * ux + y * nx, base[1] + s * uy + y * ny] };

    let build_half_ribbon = |h: usize, wave_two: bool| -> Vec<[f32; 2]> {
        const STEPS: usize = 16;
        let u0 = (h as f32) * half_l;
        let shift = if wave_two { wave_off } else { 0.0 };
        let sign = if wave_two { 1.0f32 } else { -1.0f32 };
        let mut pts = Vec::with_capacity(STEPS * 2 + 2);
        for i in 0..=STEPS {
            let u = u0 + (i as f32 / STEPS as f32) * half_l;
            let y = amp * (1.0 + sign * (PI * u / half_l).cos());
            pts.push(map_helix(u + shift, y));
        }
        for i in (0..=STEPS).rev() {
            let u = u0 + (i as f32 / STEPS as f32) * half_l;
            let y = amp * (1.0 + sign * (PI * u / half_l).cos());
            pts.push(map_helix(u + shift + wave_w, y));
        }
        pts
    };

    let back_fade = fade_attr.or(Some("300"));
    // Pass 1: ascending (`/`) back half-strands with FadePercent fill + outline
    for h in 0..n_half {
        let wave_two = h % 2 == 1;
        let pts = build_half_ribbon(h, wave_two);
        push_filled_outlined_poly(
            &pts,
            z,
            color_idx,
            back_fade,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        );
    }
    // Pass 2: descending (`\`) front half-strands with opaque white interior + colored outline
    for h in 0..n_half {
        let wave_two = h % 2 == 0;
        let pts = build_half_ribbon(h, wave_two);
        push_filled_outlined_poly(
            &pts,
            z,
            color_idx,
            back_fade,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        );
        if fill_type != Some("Solid") {
            let len = graphics.len();
            if len >= 2 {
                if let GraphicEntity::Polygon {
                    color_idx: ref mut fc,
                    ..
                } = graphics[len - 2].1
                {
                    *fc = Some(1);
                }
            }
        }
    }
}

#[allow(clippy::too_many_arguments)]
fn push_tube_path(
    spine: &[[f32; 2]],
    pipe_w: f32,
    z: usize,
    color_idx: Option<usize>,
    fade_attr: Option<&str>,
    sw: f32,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    if spine.len() < 2 {
        return;
    }
    if pipe_w <= 0.35 {
        for w in spine.windows(2) {
            graphics.push((
                z,
                GraphicEntity::Line {
                    id: *next_id,
                    start: w[0],
                    end: w[1],
                    stroke_width: sw,
                    dashed: false,
                    color_idx,
                },
            ));
            *next_id += 1;
        }
        return;
    }
    let hw = 0.5 * pipe_w;
    let n = spine.len();
    let mut norms = Vec::with_capacity(n);
    for i in 0..n {
        let p0 = spine[i.saturating_sub(1)];
        let p1 = spine[(i + 1).min(n - 1)];
        let tx = p1[0] - p0[0];
        let ty = p1[1] - p0[1];
        let len = (tx * tx + ty * ty).sqrt().max(1e-5);
        norms.push([-ty / len, tx / len]);
    }
    let mut poly = Vec::with_capacity(n * 2);
    for i in 0..n {
        poly.push([
            spine[i][0] + hw * norms[i][0],
            spine[i][1] + hw * norms[i][1],
        ]);
    }
    for i in (0..n).rev() {
        poly.push([
            spine[i][0] - hw * norms[i][0],
            spine[i][1] - hw * norms[i][1],
        ]);
    }
    push_filled_outlined_poly(
        &poly,
        z,
        color_idx,
        fade_attr,
        Some("None"),
        sw * 0.85,
        color_table,
        next_id,
        graphics,
    );
}

#[allow(clippy::too_many_arguments)]
pub(crate) fn generate_helix_protein(
    node: &XmlNode,
    frame: &AffineFrame,
    z: usize,
    color_idx: Option<usize>,
    fade_attr: Option<&str>,
    fill_type: Option<&str>,
    sw: f32,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let u_len = (frame.u[0] * frame.u[0] + frame.u[1] * frame.u[1])
        .sqrt()
        .max(5.0);
    let ux = frame.u[0] / u_len;
    let uy = frame.u[1] / u_len;
    let mut nx = -uy;
    let mut ny = ux;
    if nx * frame.v[0] + ny * frame.v[1] < 0.0 {
        nx = -nx;
        ny = -ny;
    }

    let cyl_w = node
        .attr("CylinderWidth")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(9.0);
    let cyl_h = node
        .attr("CylinderHeight")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(80.0);
    let cyl_dist = node
        .attr("CylinderDistance")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(5.0);
    let extra = node
        .attr("HelixProteinExtra")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(5.0);
    let pipe_w = node
        .attr("PipeWidth")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(1.0);

    let pitch = (cyl_w + cyl_dist).max(4.0);
    let count = ((2.0 * u_len - extra) / pitch).round().clamp(1.0, 14.0) as usize;
    let start_c = [
        frame.c[0] - frame.u[0] + 0.5 * cyl_w * ux,
        frame.c[1] - frame.u[1] + 0.5 * cyl_w * uy,
    ];
    let faded_fill = resolve_fade_color(color_idx, fade_attr, color_table);

    let emit_loop_arc =
        |i: usize, g: &mut Vec<(usize, GraphicEntity)>, nid: &mut usize, ct: &mut Vec<[f32; 3]>| {
            let top = i % 2 == 1;
            let sign = if top { -1.0f32 } else { 1.0f32 };
            let c0x = start_c[0] + (i as f32) * pitch * ux;
            let c0y = start_c[1] + (i as f32) * pitch * uy;
            let arch = sign * (pitch * 0.52);
            let y_off = sign * (0.5 * cyl_h);
            let steps = 12usize;
            let mut spine = Vec::with_capacity(steps + 1);
            for k in 0..=steps {
                let frac = k as f32 / steps as f32;
                let along = frac * pitch;
                let perp = y_off + arch * (PI * frac).sin();
                spine.push([c0x + along * ux + perp * nx, c0y + along * uy + perp * ny]);
            }
            push_tube_path(&spine, pipe_w, z, color_idx, fade_attr, sw, ct, nid, g);
        };

    for i in 0..count.saturating_sub(1) {
        emit_loop_arc(i, graphics, next_id, color_table);
    }
    if extra > 0.5 {
        let c0 = start_c;
        let top_y = -0.5 * cyl_h;
        let arm = (extra * 1.4).max(6.0);
        let n_tail = [
            [c0[0] + top_y * nx, c0[1] + top_y * ny],
            [c0[0] + (top_y - extra) * nx, c0[1] + (top_y - extra) * ny],
            [
                c0[0] + arm * ux + (top_y - extra) * nx,
                c0[1] + arm * uy + (top_y - extra) * ny,
            ],
        ];
        push_tube_path(
            &n_tail,
            pipe_w,
            z,
            color_idx,
            fade_attr,
            sw,
            color_table,
            next_id,
            graphics,
        );

        let last = (count - 1) as f32;
        let cl = [
            start_c[0] + last * pitch * ux,
            start_c[1] + last * pitch * uy,
        ];
        let bot_sign = if (count - 1) % 2 == 0 {
            1.0f32
        } else {
            -1.0f32
        };
        let end_y = bot_sign * (0.5 * cyl_h);
        let c_tail = [
            [cl[0] + end_y * nx, cl[1] + end_y * ny],
            [
                cl[0] + (end_y + bot_sign * extra) * nx,
                cl[1] + (end_y + bot_sign * extra) * ny,
            ],
            [
                cl[0] - arm * ux + (end_y + bot_sign * extra) * nx,
                cl[1] - arm * uy + (end_y + bot_sign * extra) * ny,
            ],
        ];
        push_tube_path(
            &c_tail,
            pipe_w,
            z,
            color_idx,
            fade_attr,
            sw,
            color_table,
            next_id,
            graphics,
        );
    }

    for i in 0..count {
        let cx = start_c[0] + (i as f32) * pitch * ux;
        let cy = start_c[1] + (i as f32) * pitch * uy;
        let bounds = [
            cx - 0.5 * cyl_w,
            cy - 0.5 * cyl_h,
            cx + 0.5 * cyl_w,
            cy + 0.5 * cyl_h,
        ];
        if let Some(fc) = faded_fill {
            graphics.push((
                z,
                GraphicEntity::Rectangle {
                    id: *next_id,
                    bounds,
                    stroke_width: 0.0,
                    filled: true,
                    dashed: false,
                    color_idx: Some(fc),
                    fill_color_idx: Some(fc),
                    corner_radius: Some(cyl_w * 0.18),
                    shaded: false,
                    shadow_size: None,
                    shadow_dir: None,
                },
            ));
            *next_id += 1;
        }
        graphics.push((
            z,
            GraphicEntity::Rectangle {
                id: *next_id,
                bounds,
                stroke_width: sw,
                filled: false,
                dashed: false,
                color_idx,
                fill_color_idx: None,
                corner_radius: Some(cyl_w * 0.18),
                shaded: false,
                shadow_size: None,
                shadow_dir: None,
            },
        ));
        *next_id += 1;
    }
    let _ = fill_type;
}
