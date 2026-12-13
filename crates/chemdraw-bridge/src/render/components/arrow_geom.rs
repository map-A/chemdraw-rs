//! High-Fidelity Arrow Geometry and Path Construction for CDXML
//!
//! Provides mathematically accurate straight/arc shafts and standardized arrowheads
//! across all CDXML `ArrowType` styles, with proportional head clamping on short arrows.

use crate::model::ArrowType;
use tiny_skia::{Path, PathBuilder};

pub fn build_curved_arrow(
    cx: f32,
    cy: f32,
    tx: f32,
    ty: f32,
    hx: f32,
    hy: f32,
    angular_size_deg: f32,
    head_size_pt: f32,
    scale: f32,
) -> (Option<Path>, Option<Path>) {
    let (strokes, fills) = build_curved_arrow_typed(
        cx,
        cy,
        tx,
        ty,
        hx,
        hy,
        angular_size_deg,
        ArrowType::Full,
        head_size_pt,
        1.0,
        None,
        None,
        None,
        scale,
    );
    (strokes.into_iter().next(), fills.into_iter().next())
}

pub fn build_straight_arrow(
    tx: f32,
    ty: f32,
    hx: f32,
    hy: f32,
    head_size_pt: f32,
    scale: f32,
) -> (Option<Path>, Option<Path>) {
    let (strokes, fills) = build_straight_arrow_typed(
        tx,
        ty,
        hx,
        hy,
        ArrowType::Full,
        head_size_pt,
        1.0,
        None,
        None,
        None,
        scale,
    );
    (strokes.into_iter().next(), fills.into_iter().next())
}

/// Build all stroke and fill paths for a straight or curved CDXML arrow
#[allow(clippy::too_many_arguments)]
pub fn build_arrow_paths(
    tx: f32,
    ty: f32,
    hx: f32,
    hy: f32,
    center: Option<[f32; 2]>,
    angular_size: Option<f32>,
    arrow_type: ArrowType,
    head_size_pt: f32,
    stroke_width: f32,
    shaft_spacing: Option<f32>,
    head_width: Option<f32>,
    head_center_size: Option<f32>,
    scale: f32,
) -> (Vec<Path>, Vec<Path>) {
    if let (Some(c), Some(ang)) = (center, angular_size) {
        if ang.abs() > 0.1 {
            return build_curved_arrow_typed(
                c[0],
                c[1],
                tx,
                ty,
                hx,
                hy,
                ang,
                arrow_type,
                head_size_pt,
                stroke_width,
                shaft_spacing,
                head_width,
                head_center_size,
                scale,
            );
        }
    }
    build_straight_arrow_typed(
        tx,
        ty,
        hx,
        hy,
        arrow_type,
        head_size_pt,
        stroke_width,
        shaft_spacing,
        head_width,
        head_center_size,
        scale,
    )
}

#[allow(clippy::too_many_arguments)]
fn build_curved_arrow_typed(
    cx: f32,
    cy: f32,
    tx: f32,
    ty: f32,
    hx: f32,
    hy: f32,
    angular_size_deg: f32,
    arrow_type: ArrowType,
    head_size_pt: f32,
    stroke_width: f32,
    _shaft_spacing: Option<f32>,
    head_width: Option<f32>,
    head_center_size: Option<f32>,
    scale: f32,
) -> (Vec<Path>, Vec<Path>) {
    let r = ((tx - cx).powi(2) + (ty - cy).powi(2))
        .sqrt()
        .max(0.24 * scale);
    let theta_start = (ty - cy).atan2(tx - cx);
    let theta_head = (hy - cy).atan2(hx - cx);

    let mut sweep = theta_head - theta_start;
    if angular_size_deg < 0.0 {
        if sweep < 0.0 {
            sweep += 2.0 * std::f32::consts::PI;
        }
    } else if sweep > 0.0 {
        sweep -= 2.0 * std::f32::consts::PI;
    }

    let mut strokes = Vec::new();
    let mut fills = Vec::new();

    if matches!(arrow_type, ArrowType::NoHead) {
        let steps = 28;
        let mut pb_shaft = PathBuilder::new();
        for i in 0..=steps {
            let t = i as f32 / steps as f32;
            let theta = theta_start + sweep * t;
            let px = cx + r * theta.cos();
            let py = cy + r * theta.sin();
            if i == 0 {
                pb_shaft.move_to(px, py);
            } else {
                pb_shaft.line_to(px, py);
            }
        }
        if let Some(p) = pb_shaft.finish() {
            strokes.push(p);
        }
        return (strokes, fills);
    }

    let arc_len = (r * sweep.abs()).max(0.24 * scale);
    let raw_hl = (head_size_pt * scale).max(0.72 * scale);
    let head_len = raw_hl.min(arc_len * 0.55);
    let len_ratio = (head_len / raw_hl).clamp(0.45, 1.0);
    let half_w = head_width
        .map(|w| (w * scale * len_ratio).max(0.35 * scale))
        .unwrap_or_else(|| (head_len * 0.2575).max(0.35 * scale));
    let notch_frac = head_center_size
        .filter(|_| raw_hl > 1e-3)
        .map(|c| (c * scale / raw_hl).clamp(0.35, 1.0))
        .unwrap_or(0.875);
    let sw = (stroke_width * scale).max(0.2 * scale);

    let d_theta = ((head_len * notch_frac) / r).min(sweep.abs() * 0.85);
    let start_trim = if matches!(arrow_type, ArrowType::Resonance) {
        sweep.signum() * d_theta
    } else {
        0.0
    };
    let end_trim = sweep.signum() * d_theta;
    let theta_s = theta_start + start_trim;
    let shaft_sweep = sweep - start_trim - end_trim;

    let steps = 28;
    let mut pb_shaft = PathBuilder::new();
    for i in 0..=steps {
        let t = i as f32 / steps as f32;
        let theta = theta_s + shaft_sweep * t;
        let px = cx + r * theta.cos();
        let py = cy + r * theta.sin();
        if i == 0 {
            pb_shaft.move_to(px, py);
        } else {
            pb_shaft.line_to(px, py);
        }
    }
    if let Some(p) = pb_shaft.finish() {
        strokes.push(p);
    }

    let dir = if sweep >= 0.0 { 1.0 } else { -1.0 };
    let ux = -dir * theta_head.sin();
    let uy = dir * theta_head.cos();
    push_head(
        hx,
        hy,
        ux,
        uy,
        arrow_type,
        head_len,
        half_w,
        notch_frac,
        sw,
        &mut strokes,
        &mut fills,
    );

    if matches!(arrow_type, ArrowType::Resonance) {
        let sux = dir * theta_start.sin();
        let suy = -dir * theta_start.cos();
        push_head(
            tx,
            ty,
            sux,
            suy,
            ArrowType::Full,
            head_len,
            half_w,
            notch_frac,
            sw,
            &mut strokes,
            &mut fills,
        );
    }

    (strokes, fills)
}

#[allow(clippy::too_many_arguments)]
fn build_straight_arrow_typed(
    tx: f32,
    ty: f32,
    hx: f32,
    hy: f32,
    arrow_type: ArrowType,
    head_size_pt: f32,
    stroke_width: f32,
    shaft_spacing: Option<f32>,
    head_width: Option<f32>,
    head_center_size: Option<f32>,
    scale: f32,
) -> (Vec<Path>, Vec<Path>) {
    let dx = hx - tx;
    let dy = hy - ty;
    let len = (dx * dx + dy * dy).sqrt().max(1e-4);
    let (ux, uy) = (dx / len, dy / len);
    // Screen-space left normal (90 deg CCW visually) and right normal
    let (lx, ly) = (uy, -ux);

    let raw_hl = (head_size_pt * scale).max(0.72 * scale);
    let head_len = raw_hl.min(len * 0.55);
    let len_ratio = (head_len / raw_hl).clamp(0.45, 1.0);
    let half_w = head_width
        .map(|w| (w * scale * len_ratio).max(0.35 * scale))
        .unwrap_or_else(|| (head_len * 0.2575).max(0.35 * scale));
    let notch_frac = head_center_size
        .filter(|_| raw_hl > 1e-3)
        .map(|c| (c * scale / raw_hl).clamp(0.35, 1.0))
        .unwrap_or(0.875);
    let sw = (stroke_width * scale).max(0.2 * scale);

    let mut strokes = Vec::new();
    let mut fills = Vec::new();

    match arrow_type {
        ArrowType::NoHead => {
            if let Some(p) = line_path(tx, ty, hx, hy) {
                strokes.push(p);
            }
        }
        ArrowType::Equilibrium => {
            let sep = shaft_spacing
                .map(|s| (s * 0.5 * scale).clamp(0.6 * scale, 4.5 * scale))
                .unwrap_or_else(|| (stroke_width * 1.5 * scale).clamp(0.9 * scale, 3.5 * scale));
            let h_len = head_len;
            let hw = half_w;

            let (tx1, ty1) = (tx + lx * sep, ty + ly * sep);
            let (hx1, hy1) = (hx + lx * sep, hy + ly * sep);
            if let Some(p) = line_path(
                tx1,
                ty1,
                hx1 - h_len * notch_frac * ux,
                hy1 - h_len * notch_frac * uy,
            ) {
                strokes.push(p);
            }
            push_head(
                hx1,
                hy1,
                ux,
                uy,
                ArrowType::HalfLeft,
                h_len,
                hw,
                notch_frac,
                sw,
                &mut strokes,
                &mut fills,
            );

            let (tx2, ty2) = (hx - lx * sep, hy - ly * sep);
            let (hx2, hy2) = (tx - lx * sep, ty - ly * sep);
            if let Some(p) = line_path(
                tx2,
                ty2,
                hx2 + h_len * notch_frac * ux,
                hy2 + h_len * notch_frac * uy,
            ) {
                strokes.push(p);
            }
            push_head(
                hx2,
                hy2,
                -ux,
                -uy,
                ArrowType::HalfLeft,
                h_len,
                hw,
                notch_frac,
                sw,
                &mut strokes,
                &mut fills,
            );
        }
        ArrowType::Retrosynthetic => {
            let sep = shaft_spacing
                .map(|s| (s * 0.5 * scale).max(0.8 * scale))
                .unwrap_or_else(|| (stroke_width * 1.5 * scale).max(1.5 * scale));
            let base_x = hx - head_len * ux;
            let base_y = hy - head_len * uy;
            if let Some(p) = line_path(
                tx + lx * sep,
                ty + ly * sep,
                base_x + lx * sep,
                base_y + ly * sep,
            ) {
                strokes.push(p);
            }
            if let Some(p) = line_path(
                tx - lx * sep,
                ty - ly * sep,
                base_x - lx * sep,
                base_y - ly * sep,
            ) {
                strokes.push(p);
            }
            let w = half_w.max(sep * 1.45);
            let mut pb = PathBuilder::new();
            pb.move_to(base_x + lx * w, base_y + ly * w);
            pb.line_to(hx, hy);
            pb.line_to(base_x - lx * w, base_y - ly * w);
            if let Some(p) = pb.finish() {
                strokes.push(p);
            }
        }
        ArrowType::Resonance => {
            let bx_start = tx + head_len * notch_frac * ux;
            let by_start = ty + head_len * notch_frac * uy;
            let bx_end = hx - head_len * notch_frac * ux;
            let by_end = hy - head_len * notch_frac * uy;
            if let Some(p) = line_path(bx_start, by_start, bx_end, by_end) {
                strokes.push(p);
            }
            push_head(
                hx,
                hy,
                ux,
                uy,
                ArrowType::Full,
                head_len,
                half_w,
                notch_frac,
                sw,
                &mut strokes,
                &mut fills,
            );
            push_head(
                tx,
                ty,
                -ux,
                -uy,
                ArrowType::Full,
                head_len,
                half_w,
                notch_frac,
                sw,
                &mut strokes,
                &mut fills,
            );
        }
        _ => {
            let base_x = hx - head_len * notch_frac * ux;
            let base_y = hy - head_len * notch_frac * uy;
            if let Some(p) = line_path(tx, ty, base_x, base_y) {
                strokes.push(p);
            }
            push_head(
                hx,
                hy,
                ux,
                uy,
                arrow_type,
                head_len,
                half_w,
                notch_frac,
                sw,
                &mut strokes,
                &mut fills,
            );
        }
    }

    (strokes, fills)
}

#[allow(clippy::too_many_arguments)]
fn push_head(
    hx: f32,
    hy: f32,
    ux: f32,
    uy: f32,
    arrow_type: ArrowType,
    head_len: f32,
    half_w: f32,
    notch_frac: f32,
    sw: f32,
    _strokes: &mut Vec<Path>,
    fills: &mut Vec<Path>,
) {
    let (lx, ly) = (uy, -ux);
    let base_x = hx - head_len * ux;
    let base_y = hy - head_len * uy;
    let notch_x = hx - head_len * notch_frac * ux;
    let notch_y = hy - head_len * notch_frac * uy;
    let half_sw = sw * 0.5;

    match arrow_type {
        ArrowType::HalfLeft => {
            if let Some(p) = quad_path(
                [hx - lx * half_sw, hy - ly * half_sw],
                [notch_x - lx * half_sw, notch_y - ly * half_sw],
                [notch_x, notch_y],
                [base_x + lx * half_w, base_y + ly * half_w],
            ) {
                fills.push(p);
            }
        }
        ArrowType::HalfRight => {
            if let Some(p) = quad_path(
                [hx + lx * half_sw, hy + ly * half_sw],
                [notch_x + lx * half_sw, notch_y + ly * half_sw],
                [notch_x, notch_y],
                [base_x - lx * half_w, base_y - ly * half_w],
            ) {
                fills.push(p);
            }
        }
        _ => {
            if let Some(p) = quad_path(
                [hx, hy],
                [base_x - lx * half_w, base_y - ly * half_w],
                [notch_x, notch_y],
                [base_x + lx * half_w, base_y + ly * half_w],
            ) {
                fills.push(p);
            }
        }
    }
}

fn line_path(x0: f32, y0: f32, x1: f32, y1: f32) -> Option<Path> {
    let mut pb = PathBuilder::new();
    pb.move_to(x0, y0);
    pb.line_to(x1, y1);
    pb.finish()
}

fn quad_path(p0: [f32; 2], p1: [f32; 2], p2: [f32; 2], p3: [f32; 2]) -> Option<Path> {
    let mut pb = PathBuilder::new();
    pb.move_to(p0[0], p0[1]);
    pb.line_to(p1[0], p1[1]);
    pb.line_to(p2[0], p2[1]);
    pb.line_to(p3[0], p3[1]);
    pb.close();
    pb.finish()
}

/// Build closed block outline path for straight or curved `ArrowType::Hollow` arrows
#[allow(clippy::too_many_arguments)]
pub fn build_hollow_arrow_path(
    tx: f32,
    ty: f32,
    hx: f32,
    hy: f32,
    center: Option<[f32; 2]>,
    angular_size: Option<f32>,
    head_size_pt: f32,
    shaft_spacing_pt: Option<f32>,
    scale: f32,
) -> Option<Path> {
    if let (Some(c), Some(ang)) = (center, angular_size) {
        if ang.abs() > 0.1 {
            let cx = c[0];
            let cy = c[1];
            let r = ((tx - cx).powi(2) + (ty - cy).powi(2))
                .sqrt()
                .max(0.24 * scale);
            let theta_start = (ty - cy).atan2(tx - cx);
            let theta_head = (hy - cy).atan2(hx - cx);
            let mut sweep = theta_head - theta_start;
            if ang < 0.0 {
                if sweep < 0.0 {
                    sweep += 2.0 * std::f32::consts::PI;
                }
            } else if sweep > 0.0 {
                sweep -= 2.0 * std::f32::consts::PI;
            }
            let arc_len = (r * sweep.abs()).max(1.0);
            let head_len = (head_size_pt * scale).max(2.0 * scale).min(arc_len / 3.0);
            let half_hw = head_len;
            let half_sw = (shaft_spacing_pt.unwrap_or(head_size_pt * 0.4) * 0.5 * scale)
                .clamp(0.5 * scale, half_hw * 0.85);
            let d_theta = (head_len / r).min(sweep.abs() * 0.8);
            let theta_base = theta_start + (sweep - sweep.signum() * d_theta);

            let mut pb = PathBuilder::new();
            let steps = 24usize;
            for i in 0..=steps {
                let th = theta_start + (theta_base - theta_start) * (i as f32 / steps as f32);
                let px = cx + (r + half_sw) * th.cos();
                let py = cy + (r + half_sw) * th.sin();
                if i == 0 {
                    pb.move_to(px, py);
                } else {
                    pb.line_to(px, py);
                }
            }
            pb.line_to(
                cx + (r + half_hw) * theta_base.cos(),
                cy + (r + half_hw) * theta_base.sin(),
            );
            pb.line_to(hx, hy);
            pb.line_to(
                cx + (r - half_hw).max(0.24 * scale) * theta_base.cos(),
                cy + (r - half_hw).max(0.24 * scale) * theta_base.sin(),
            );
            for i in (0..=steps).rev() {
                let th = theta_start + (theta_base - theta_start) * (i as f32 / steps as f32);
                let r_in = (r - half_sw).max(0.24 * scale);
                pb.line_to(cx + r_in * th.cos(), cy + r_in * th.sin());
            }
            pb.close();
            return pb.finish();
        }
    }

    let dx = hx - tx;
    let dy = hy - ty;
    let len = (dx * dx + dy * dy).sqrt().max(1e-4);
    let (ux, uy) = (dx / len, dy / len);
    let (lx, ly) = (uy, -ux);
    let head_len = (head_size_pt * scale)
        .max(2.0 * scale)
        .min(len * (2.0 / 3.0));
    let half_hw = head_len;
    let half_sw = (shaft_spacing_pt.unwrap_or(head_size_pt * 0.4) * 0.5 * scale)
        .clamp(0.5 * scale, half_hw * 0.85);
    let bx = hx - head_len * ux;
    let by = hy - head_len * uy;

    let mut pb = PathBuilder::new();
    pb.move_to(tx + lx * half_sw, ty + ly * half_sw);
    pb.line_to(bx + lx * half_sw, by + ly * half_sw);
    pb.line_to(bx + lx * half_hw, by + ly * half_hw);
    pb.line_to(hx, hy);
    pb.line_to(bx - lx * half_hw, by - ly * half_hw);
    pb.line_to(bx - lx * half_sw, by - ly * half_sw);
    pb.line_to(tx - lx * half_sw, ty - ly * half_sw);
    pb.close();
    pb.finish()
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::cdxml::parse_cdxml_document;
    use crate::model::GraphicEntity;

    #[test]
    fn test_bold_arrow_head_uses_linewidth_and_hollow_proportion() {
        let xml = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML LineWidth="1.0" BoldWidth="4.0"><page>
  <arrow id="1" Tail3D="100 100 0" Head3D="160 100 0" LineType="Bold" ArrowheadType="Solid" ArrowheadHead="Full" HeadSize="1000" ArrowheadWidth="500"/>
</page></CDXML>"#;
        let doc = parse_cdxml_document(xml).expect("parse bold arrow");
        match &doc.graphics[0] {
            GraphicEntity::Arrow {
                stroke_width,
                head_size,
                head_width,
                ..
            } => {
                assert!((*stroke_width - 4.0).abs() < 1e-3);
                assert!(
                    (*head_size - 10.0).abs() < 1e-3,
                    "HeadSize uses LineWidth, not BoldWidth"
                );
                assert!((head_width.unwrap() - 5.0).abs() < 1e-3);
            }
            other => panic!("expected Arrow, got {:?}", other),
        }
        let hollow = build_hollow_arrow_path(
            100.0,
            100.0,
            150.0,
            100.0,
            None,
            None,
            60.0,
            Some(20.0),
            1.0,
        )
        .unwrap();
        let b = hollow.bounds();
        assert!(
            (b.height() - (100.0 / 3.0) * 2.0).abs() < 0.2,
            "hollow wing clamped 1:1 with 2/3 len, got {}",
            b.height()
        );
    }
}
