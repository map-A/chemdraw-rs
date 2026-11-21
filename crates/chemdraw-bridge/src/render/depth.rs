//! ChemDraw 3D Depth Perception & Color Fading Utility
//!
//! Derived from ChemDraw native decompiled algorithms:
//! `Page::CalculateDepthFadedColour` and `CDColor::Fade`.

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
pub struct DepthRange {
    pub min_z: f32,
    pub max_z: f32,
    pub has_depth: bool,
}

impl DepthRange {
    pub fn empty() -> Self {
        Self {
            min_z: 0.0,
            max_z: 0.0,
            has_depth: false,
        }
    }
}

/// Parses an RGB or Hex color string into `[r, g, b]` components.
pub fn parse_color_to_rgb(color_str: &str) -> [u8; 3] {
    let s = color_str.trim();
    if s.is_empty() {
        return [15, 23, 42]; // default slate-900
    }

    if let Some(hex) = s.strip_prefix('#') {
        let hex = if hex.len() == 3 {
            let mut expanded = String::with_capacity(6);
            for c in hex.chars() {
                expanded.push(c);
                expanded.push(c);
            }
            expanded
        } else {
            hex.to_string()
        };

        if hex.len() >= 6 {
            if let Ok(num) = u32::from_str_radix(&hex[..6], 16) {
                let r = ((num >> 16) & 0xFF) as u8;
                let g = ((num >> 8) & 0xFF) as u8;
                let b = (num & 0xFF) as u8;
                return [r, g, b];
            }
        }
    }

    [15, 23, 42]
}

/// Calculates depth-faded color blending linearly towards white `(255, 255, 255)`.
///
/// Formula derived from ChemDrawBase `Page::CalculateDepthFadedColour` and `CDColor::Fade`:
/// - Maximum fade factor = 0.75 (furthest elements fade up to 75% towards white).
/// - Foreground elements (`max_z`) remain at 100% full original opacity / contrast.
pub fn calculate_depth_faded_rgb(base_rgb: [u8; 3], z: f32, min_z: f32, max_z: f32) -> [u8; 3] {
    let z_range = max_z - min_z;
    if z_range <= 1e-4 {
        return base_rgb;
    }

    let clamped_z = z.clamp(min_z, max_z);
    // Official ChemDraw constant: maximum fade attenuation factor = 0.75
    let attenuation = ((max_z - clamped_z) / z_range) * 0.75;

    let fade_ch = |c: u8| -> u8 {
        let faded = (c as f32) + (255.0 - c as f32) * attenuation;
        faded.round().clamp(0.0, 255.0) as u8
    };

    [
        fade_ch(base_rgb[0]),
        fade_ch(base_rgb[1]),
        fade_ch(base_rgb[2]),
    ]
}

/// Scans a list of Z coordinates to compute `min_z` and `max_z`.
pub fn compute_depth_range(z_coords: &[f32]) -> DepthRange {
    if z_coords.is_empty() {
        return DepthRange::empty();
    }

    let mut min_z = f32::INFINITY;
    let mut max_z = f32::NEG_INFINITY;
    let mut count = 0;

    for &z in z_coords {
        if z.is_finite() {
            min_z = min_z.min(z);
            max_z = max_z.max(z);
            count += 1;
        }
    }

    if count == 0 || (max_z - min_z) <= 1e-4 {
        DepthRange::empty()
    } else {
        DepthRange {
            min_z,
            max_z,
            has_depth: true,
        }
    }
}

/// Rotates a 3D point around a centroid by Euler pitch (`angle_x`) and yaw (`angle_y`) in radians.
pub fn rotate_point_3d(point: [f32; 3], center: [f32; 3], angle_x: f32, angle_y: f32) -> [f32; 3] {
    crate::model::rotate_point_3d(point, center, angle_x, angle_y)
}
