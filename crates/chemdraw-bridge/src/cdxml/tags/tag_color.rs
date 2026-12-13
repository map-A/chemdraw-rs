//! Tag Handler for `<colortable>` and `<color>`
//!
//! Parses custom color palette definitions into normalized sRGB vectors,
//! and provides ChemDraw CDXColorTable slot resolution (Slot 0=Black, Slot 1=White, Slot 2+=Custom).

use crate::cdxml::tree::XmlNode;

/// Convert ChemDraw calibrated RGB float values into clamped sRGB [0.0, 1.0]
#[inline]
pub fn calibrated_to_srgb(r: f32, g: f32, b: f32) -> [f32; 3] {
    [r.clamp(0.0, 1.0), g.clamp(0.0, 1.0), b.clamp(0.0, 1.0)]
}

/// Parse all `<color>` children inside `<colortable>` node
pub fn parse_colortable(ct_node: &XmlNode, color_table: &mut Vec<[f32; 3]>) {
    for child in &ct_node.children {
        if child.tag == "color" {
            let r = child
                .attr("r")
                .and_then(|v| v.parse::<f32>().ok())
                .unwrap_or(0.0);
            let g = child
                .attr("g")
                .and_then(|v| v.parse::<f32>().ok())
                .unwrap_or(0.0);
            let b = child
                .attr("b")
                .and_then(|v| v.parse::<f32>().ok())
                .unwrap_or(0.0);
            color_table.push(calibrated_to_srgb(r, g, b));
        }
    }
}

/// Lookup standard ChemDraw fallback palette color (`CoreChemistry::CDXColorTable` slots 0..=9).
///
/// Verified against `CDXColorTable::CDXColorTable()` (`CoreChemistry+0x0eb3ac`) and
/// `docs/developer/reverse_engineering/chemdraw_color_system`:
/// - Slots 0..=3 initialized in `CDXColorTable` constructor: Black, White, White, Black
/// - Slots 4..=9 standard ChemDraw 8-color chemical element/highlight palette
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

/// Resolve a ChemDraw color slot index into RGB
/// - Slot 0: Pen / Foreground (#000000)
/// - Slot 1: Canvas / Background (#ffffff)
/// - Slot k >= 2: color_table[k - 2], with fallback to ChemDraw standard palette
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

/// Convenience lookup for string-encoded color index attribute
pub fn lookup_color(color_idx_str: Option<&str>, color_table: &[[f32; 3]]) -> Option<[f32; 3]> {
    let idx = color_idx_str?.parse::<usize>().ok()?;
    resolve_cdxml_color(Some(idx), color_table)
}

/// Convert Apple `GenericRGB` float channels into clamped `sRGB` `[0.0, 1.0]`.
///
/// macOS ChemDraw stores `<color>` slots in `kCGColorSpaceGenericRGB` (`gamma = 1.80078125`)
/// and exports Golden PNGs in `sRGB` via CoreGraphics ColorSync.
#[inline]
pub fn generic_rgb_to_srgb(col: [f32; 3]) -> [f32; 3] {
    let vr = col[0].clamp(0.0, 1.0).powf(1.800_781_25);
    let vg = col[1].clamp(0.0, 1.0).powf(1.800_781_25);
    let vb = col[2].clamp(0.0, 1.0).powf(1.800_781_25);

    // Exact D50-adapted Apple Generic RGB -> sRGB linear primaries matrix (rows sum to 1.0)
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

/// Convert Apple `GenericRGB` float channels + alpha into rounded sRGB `[r, g, b, a]` bytes.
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

/// Apply ChemDraw `FadePercent` tinting toward white into `color_table`, returning the new color slot.
///
/// In ChemDraw CDXML, `FadePercent` is encoded in per-mille (`0..1000`, tenths of a percent):
/// - `FadePercent >= 999` (e.g. `1000` with `FillType="Solid"`) means 100% solid (no white fade).
/// - `FadePercent="300"` means `30.0%` foreground color + `70.0%` white in `GenericRGB`.
pub fn resolve_fade_color(
    color_idx: Option<usize>,
    fade_attr: Option<&str>,
    color_table: &mut Vec<[f32; 3]>,
) -> Option<usize> {
    let fade_val = match fade_attr.and_then(|s| s.parse::<f32>().ok()) {
        Some(v) if v > 0.0 && v < 999.0 => v,
        _ => return color_idx,
    };
    let base_col = color_idx
        .and_then(|ci| resolve_cdxml_color(Some(ci), color_table))
        .unwrap_or([0.0, 0.0, 0.0]);
    let factor = (fade_val / 1000.0).clamp(0.0, 1.0);
    let faded = [
        base_col[0] * factor + (1.0 - factor),
        base_col[1] * factor + (1.0 - factor),
        base_col[2] * factor + (1.0 - factor),
    ];
    color_table.push(faded);
    Some(color_table.len() - 1 + 2)
}
