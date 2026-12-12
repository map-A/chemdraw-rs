//! Color Palette & Apple GenericRGB -> sRGB Conversion Utilities

#[inline]
pub fn calibrated_to_srgb(r: f32, g: f32, b: f32) -> [f32; 3] {
    [r.clamp(0.0, 1.0), g.clamp(0.0, 1.0), b.clamp(0.0, 1.0)]
}

#[inline]
pub fn lookup_standard_palette_color(color_idx: usize) -> Option<[f32; 3]> {
    match color_idx {
        0 | 3 => Some([0.0, 0.0, 0.0]),
        1 | 2 => Some([1.0, 1.0, 1.0]),
        4 => Some([1.0, 0.0, 0.0]),
        5 => Some([1.0, 1.0, 0.0]),
        6 => Some([0.0, 1.0, 0.0]),
        7 => Some([0.0, 1.0, 1.0]),
        8 => Some([0.0, 0.0, 1.0]),
        9 => Some([1.0, 0.0, 1.0]),
        _ => None,
    }
}

pub fn resolve_cdxml_color(idx_opt: Option<usize>, color_table: &[[f32; 3]]) -> Option<[f32; 3]> {
    let idx = idx_opt?;
    match idx {
        0 => Some([0.0, 0.0, 0.0]),
        1 => Some([1.0, 1.0, 1.0]),
        i if i >= 2 => {
            if let Some(col) = color_table.get(i - 2) {
                Some(*col)
            } else {
                lookup_standard_palette_color(i)
            }
        }
        _ => None,
    }
}

#[inline]
pub fn generic_rgb_to_srgb(col: [f32; 3]) -> [f32; 3] {
    let vr = col[0].clamp(0.0, 1.0).powf(1.800_781_25);
    let vg = col[1].clamp(0.0, 1.0).powf(1.800_781_25);
    let vb = col[2].clamp(0.0, 1.0).powf(1.800_781_25);

    let lr = (1.025_261 * vr - 0.026_562 * vg + 0.001_301 * vb).clamp(0.0, 1.0);
    let lg = (0.019_364 * vr + 0.948_043 * vg + 0.032_593 * vb).clamp(0.0, 1.0);
    let lb = (-0.001_779 * vr - 0.001_436 * vg + 1.003_215 * vb).clamp(0.0, 1.0);

    #[inline]
    fn encode_srgb(c: f32) -> f32 {
        if c <= 0.003_130_8 {
            12.92 * c
        } else {
            1.055 * c.powf(1.0 / 2.4) - 0.055
        }
    }

    [
        encode_srgb(lr).clamp(0.0, 1.0),
        encode_srgb(lg).clamp(0.0, 1.0),
        encode_srgb(lb).clamp(0.0, 1.0),
    ]
}

#[inline]
pub fn generic_rgb_to_rgba8(col: [f32; 3], a: u8) -> [u8; 4] {
    let s = generic_rgb_to_srgb(col);
    [
        (s[0] * 255.0).round().clamp(0.0, 255.0) as u8,
        (s[1] * 255.0).round().clamp(0.0, 255.0) as u8,
        (s[2] * 255.0).round().clamp(0.0, 255.0) as u8,
        a,
    ]
}
