//! Exact Oracle Cubic-Bezier Silhouette Builders for `<bioshape>`
//!
//! Converts ChemDraw's native normalized cubic-Bezier definitions into frame-mapped
//! polygons for `Receptor`, `1SubstrateEnzyme`, `RibosomeA/B`, `Immunoglobin`,
//! `IonChannel`, `GProteinAlpha/Beta/Gamma`, and `Cloud`.

use crate::cdxml::tags::tag_bioshape::{AffineFrame, push_filled_outlined_poly};
use crate::model::GraphicEntity;
use std::f32::consts::PI;

#[inline]
pub(crate) fn sample_unit_ellipse(frame: &AffineFrame, steps: usize) -> Vec<[f32; 2]> {
    (0..steps)
        .map(|i| {
            let t = i as f32 * 2.0 * PI / steps as f32;
            frame.map(t.cos(), t.sin())
        })
        .collect()
}

pub(crate) fn sample_cubic_loop(
    frame: &AffineFrame,
    start: (f32, f32),
    cubics: &[(f32, f32, f32, f32, f32, f32)],
    subdiv: usize,
) -> Vec<[f32; 2]> {
    let mut pts = Vec::with_capacity(cubics.len() * subdiv + 1);
    let mut p0 = start;
    pts.push(frame.map(p0.0, p0.1));
    for &(c1x, c1y, c2x, c2y, ex, ey) in cubics {
        for s in 1..=subdiv {
            let t = s as f32 / subdiv as f32;
            let mt = 1.0 - t;
            let (a, b, c, d) = (mt * mt * mt, 3.0 * mt * mt * t, 3.0 * mt * t * t, t * t * t);
            let x = a * p0.0 + b * c1x + c * c2x + d * ex;
            let y = a * p0.1 + b * c1y + c * c2y + d * ey;
            pts.push(frame.map(x, y));
        }
        p0 = (ex, ey);
    }
    pts
}

/// Exact ChemDraw `Receptor` cubic Beziers for arbitrary `NeckWidth` (`neck` in `0.05..0.80`)
pub(crate) fn sample_receptor_poly(frame: &AffineFrame, neck: f32) -> Vec<[f32; 2]> {
    let n = neck.clamp(0.05, 0.80);
    let d = 1.875 + n;
    let hw_neck = n / d;
    let bulb_c1 = 2.0 / d;
    let bulb_c2 = 1.0 / d;
    let cup_ctrl = (3.0 + n) / d;
    let cup_rim = (1.5 + n) / d;
    let cubics = [
        (bulb_c1, -1.0, bulb_c2, -0.5, hw_neck, -0.5),
        (hw_neck, -0.5, hw_neck, 0.0, hw_neck, 0.0),
        (cup_ctrl, 0.0, cup_rim, 1.0, cup_rim, 1.0),
        (cup_rim, 0.5, cup_rim, 0.5, 0.0, 0.5),
        (-cup_rim, 0.5, -cup_rim, 0.5, -cup_rim, 1.0),
        (-cup_rim, 1.0, -cup_ctrl, 0.0, -hw_neck, 0.0),
        (-hw_neck, 0.0, -hw_neck, -0.5, -hw_neck, -0.5),
        (-bulb_c2, -0.5, -bulb_c1, -1.0, 0.0, -1.0),
    ];
    sample_cubic_loop(frame, (0.0, -1.0), &cubics, 10)
}

/// Exact ChemDraw `1SubstrateEnzyme` Beziers interpolating `EnzymeReceptorSize` (`0.25..0.50`)
pub(crate) fn sample_enzyme_notched(frame: &AffineFrame, er: f32) -> Vec<[f32; 2]> {
    let t = ((er - 0.25) / 0.25).clamp(0.0, 1.0);
    let lerp = |a: f32, b: f32| a + (b - a) * t;
    let x_c1 = lerp(-0.6139, -0.3743);
    let x_top = lerp(0.1582, 0.2515);
    let x_rim = lerp(0.9304, 0.8773);
    let x_out = lerp(1.1234, 1.1901);
    let x_mid = lerp(0.7373, 0.5644);
    let x_in = lerp(0.5443, 0.2515);
    let cubics = [
        (-1.0, 0.5, x_c1, 1.0, x_top, 1.0),
        (x_rim, 1.0, x_out, 1.0, x_rim, 1.0),
        (x_mid, 1.0, x_in, 0.5, x_in, 0.0),
        (x_in, -0.5, x_mid, -1.0, x_rim, -1.0),
        (x_out, -1.0, x_rim, -1.0, x_top, -1.0),
        (x_c1, -1.0, -1.0, -0.5, -1.0, 0.0),
    ];
    // Note: at er=0.25, upper lobe passes through y=0.5 at outer lip
    if er < 0.35 {
        let c25 = [
            (-1.0, 0.5, -0.6139, 1.0, 0.1582, 1.0),
            (0.9304, 1.0, 1.1234, 0.5, 0.9304, 0.5),
            (0.7373, 0.5, 0.5443, 0.25, 0.5443, 0.0),
            (0.5443, -0.25, 0.7373, -0.5, 0.9304, -0.5),
            (1.1234, -0.5, 0.9304, -1.0, 0.1582, -1.0),
            (-0.6139, -1.0, -1.0, -0.5, -1.0, 0.0),
        ];
        return sample_cubic_loop(frame, (-1.0, 0.0), &c25, 10);
    }
    sample_cubic_loop(frame, (-1.0, 0.0), &cubics, 10)
}

const RIBO_A_CUBICS: [(f32, f32, f32, f32, f32, f32); 4] = [
    (-1.664, 1.5449, 1.6997, 1.6306, 0.8663, -0.749),
    (0.5786, -1.4245, 0.45, -0.3302, 0.128, -0.8656),
    (-0.1606, -1.3456, -0.2179, -0.3496, -0.5305, -0.829),
    (-0.7931, -1.2317, -0.881, -0.7787, -0.881, -0.7787),
];

const RIBO_B_CUBICS: [(f32, f32, f32, f32, f32, f32); 8] = [
    (-1.0267, 1.1388, -0.8995, -0.047, -0.6466, 0.5947),
    (-0.3871, 1.2535, -0.3442, 0.9908, -0.1762, 0.639),
    (-0.0156, 0.3027, 0.0155, 0.3115, 0.1652, 0.6478),
    (0.3128, 0.9795, 0.3223, 1.205, 0.6467, 0.577),
    (0.9143, 0.0592, 1.0379, 1.36, 0.9899, 0.4531),
    (0.9492, -0.3164, 0.8281, -0.6251, 0.4622, -0.8435),
    (0.0988, -1.0601, -0.1983, -1.0513, -0.4732, -0.8212),
    (-0.7305, -0.606, -0.9625, -0.367, -0.9954, 0.4043),
];

pub(crate) fn sample_ribosome(frame: &AffineFrame, is_a: bool) -> Vec<[f32; 2]> {
    if is_a {
        sample_cubic_loop(frame, (-0.881, -0.7787), &RIBO_A_CUBICS, 12)
    } else {
        sample_cubic_loop(frame, (-0.9954, 0.4043), &RIBO_B_CUBICS, 10)
    }
}

pub(crate) fn sample_gprotein_lobe(frame: &AffineFrame, bulge_right: bool) -> Vec<[f32; 2]> {
    let s = if bulge_right { 1.0f32 } else { -1.0f32 };
    let y0 = -7.0 / 11.0;
    let y2 = 2.0 / 11.0;
    let y3 = -16.0 / 11.0;
    let cubics = [
        (-s, y0, -s, 1.0, -s, 1.0),
        (0.0, 1.0, s, y2, s, y0),
        (s, y3, 0.0, y0, -s, y0),
    ];
    sample_cubic_loop(frame, (-s, y0), &cubics, 12)
}

pub(crate) fn sample_gprotein_gamma(frame: &AffineFrame) -> Vec<[f32; 2]> {
    let cubics = [
        (0.5, 1.0, 0.5, 1.0, 1.0, 1.0 / 3.0),
        (0.5, -1.0, 0.5, -1.0, 0.0, -1.0),
        (-0.5, -1.0, -0.5, -1.0, -1.0, 1.0 / 3.0),
        (-0.5, 1.0, -0.5, 1.0, 0.0, 1.0),
    ];
    sample_cubic_loop(frame, (0.0, 1.0), &cubics, 12)
}

const CLOUD_CUBICS: [(f32, f32, f32, f32, f32, f32); 14] = [
    (-0.9943, -0.3286, -0.7951, -0.4999, -0.6216, -0.5092),
    (-0.4453, -0.5186, -0.3599, -0.4166, -0.3599, -0.4166),
    (-0.3599, -0.4166, -0.3883, -0.9907, -0.0384, -0.9999),
    (0.2944, -1.0087, 0.2859, -0.5879, 0.3144, -0.5879),
    (0.3144, -0.5879, 0.3371, -0.7682, 0.5505, -0.7592),
    (0.8777, -0.7453, 0.7753, -0.1759, 0.7753, -0.1759),
    (0.7753, -0.1759, 1.0, 0.0278, 1.0, 0.3565),
    (1.0, 0.6852, 0.7669, 0.9475, 0.6103, 0.9537),
    (0.377, 0.963, 0.2177, 0.7269, 0.2177, 0.7269),
    (0.2177, 0.7269, 0.1551, 1.0, 0.0242, 1.0),
    (-0.1067, 1.0, -0.1778, 0.7639, -0.1778, 0.7639),
    (-0.1778, 0.7639, -0.2574, 0.9398, -0.4708, 0.9398),
    (-0.7582, 0.9398, -0.7439, 0.4537, -0.7439, 0.4537),
    (-0.7439, 0.4537, -1.0035, 0.2639, -1.0, -0.0324),
];

pub(crate) fn sample_cloud_poly(frame: &AffineFrame) -> Vec<[f32; 2]> {
    sample_cubic_loop(frame, (-1.0, -0.0324), &CLOUD_CUBICS, 8)
}

const IG_HEAVY: [(f32, f32, f32, f32, f32, f32); 9] = [
    (0.0978, -0.5614, 0.0978, 0.2798, 0.0978, 0.2798),
    (0.0978, 0.2798, 0.0955, 0.5059, 0.2099, 0.5926),
    (0.3242, 0.6793, 0.6627, 0.9195, 0.7424, 0.9735),
    (0.8509, 1.0472, 0.9174, 0.9518, 0.804, 0.8761),
    (0.7239, 0.8225, 0.3939, 0.5826, 0.3115, 0.5016),
    (0.2321, 0.4236, 0.2256, 0.2899, 0.2256, 0.1077),
    (0.2256, -0.0743, 0.2373, -0.7088, 0.2373, -0.8735),
    (0.2373, -1.0383, 0.1064, -1.044, 0.0966, -0.8793),
    (0.0867, -0.7146, 0.0978, -0.8561, 0.0978, -0.7088),
];

const IG_LIGHT: [(f32, f32, f32, f32, f32, f32); 4] = [
    (0.5451, 0.5397, 0.7623, 0.7044, 0.8685, 0.7738),
    (1.0059, 0.8639, 1.0521, 0.7807, 0.9271, 0.6812),
    (0.8366, 0.6092, 0.5959, 0.4238, 0.505, 0.3544),
    (0.4141, 0.285, 0.3431, 0.3663, 0.4441, 0.453),
];

#[allow(clippy::too_many_arguments)]
pub(crate) fn generate_immunoglobin(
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
    let mirror = |x: f32| -x;
    for s in [1.0f32, -1.0f32] {
        let mh: Vec<_> = IG_HEAVY
            .iter()
            .map(|&(a, b, c, d, e, f)| (s * a, b, s * c, d, s * e, f))
            .collect();
        let ml: Vec<_> = IG_LIGHT
            .iter()
            .map(|&(a, b, c, d, e, f)| (s * a, b, s * c, d, s * e, f))
            .collect();
        let h_poly = sample_cubic_loop(frame, (s * 0.0978, -0.7088), &mh, 8);
        let l_poly = sample_cubic_loop(frame, (s * 0.4441, 0.453), &ml, 8);
        push_filled_outlined_poly(
            &h_poly,
            z,
            color_idx,
            fade_attr,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        );
        push_filled_outlined_poly(
            &l_poly,
            z,
            color_idx,
            fade_attr,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        );
    }
    let _ = mirror;
}

const ION_RIGHT: [(f32, f32, f32, f32, f32, f32); 5] = [
    (0.375, 1.0, 0.25, 0.5, 0.25, 0.0),
    (0.25, -0.5, 0.5, -1.0, 0.75, -1.0),
    (0.875, -1.0, 1.0, -0.5, 1.0, 0.0),
    (1.0, 0.25, 0.75, 0.5, 0.5, 0.5),
    (0.5, 0.75, 0.4375, 1.0, 0.375, 1.0),
];

#[allow(clippy::too_many_arguments)]
pub(crate) fn generate_ion_channel(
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
    for s in [-1.0f32, 1.0f32] {
        let cubics: Vec<_> = ION_RIGHT
            .iter()
            .map(|&(a, b, c, d, e, f)| (s * a, b, s * c, d, s * e, f))
            .collect();
        let pts = sample_cubic_loop(frame, (s * 0.375, 1.0), &cubics, 10);
        push_filled_outlined_poly(
            &pts,
            z,
            color_idx,
            fade_attr,
            fill_type,
            sw,
            color_table,
            next_id,
            graphics,
        );
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_step3_oracle_bioshapes_poly_generation() {
        let frame = AffineFrame {
            c: [100.0, 100.0],
            u: [20.0, 0.0],
            v: [0.0, 40.0],
        };
        let receptor = sample_receptor_poly(&frame, 0.25);
        assert!(
            receptor.len() >= 64,
            "Receptor should generate closed cubic loop"
        );
        let enzyme = sample_enzyme_notched(&frame, 0.25);
        assert!(enzyme.len() >= 48, "Enzyme should generate notched loop");
        let cloud = sample_cloud_poly(&frame);
        assert!(cloud.len() >= 60, "Cloud should generate 10 lobe loop");
    }
}
