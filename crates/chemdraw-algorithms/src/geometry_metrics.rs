use crate::model::{Atom, Molecule};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CadGeometryMetrics {
    pub bbox: [f32; 4], // [min_x, min_y, max_x, max_y]
    pub width: f32,
    pub height: f32,
    pub center_of_mass: [f32; 2],
    pub centroid: [f32; 2],
    pub radius_of_gyration: f32,
    pub principal_angle_deg: f32,
    pub avg_bond_length: f32,
    pub total_atoms: usize,
    pub total_bonds: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ViewportFitResult {
    pub pan: [f32; 2],
    pub zoom: f32,
    pub content_center: [f32; 2],
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SnapResult {
    pub snapped_pos: [f32; 2],
    pub is_angle_snapped: bool,
    pub snapped_angle_deg: Option<f32>,
    pub is_length_snapped: bool,
}

/// Compute precision CAD geometry metrics for whole molecule or selected subset
pub fn compute_cad_geometry(
    mol: &Molecule,
    selected_atoms: Option<&[usize]>,
) -> Result<CadGeometryMetrics, String> {
    if mol.atoms.is_empty() {
        return Ok(CadGeometryMetrics {
            bbox: [0.0, 0.0, 0.0, 0.0],
            width: 0.0,
            height: 0.0,
            center_of_mass: [0.0, 0.0],
            centroid: [0.0, 0.0],
            radius_of_gyration: 0.0,
            principal_angle_deg: 0.0,
            avg_bond_length: 0.0,
            total_atoms: 0,
            total_bonds: 0,
        });
    }

    let target_atoms: Vec<&Atom> = if let Some(sel) = selected_atoms {
        if !sel.is_empty() {
            mol.atoms.iter().filter(|a| sel.contains(&a.id)).collect()
        } else {
            mol.atoms.iter().collect()
        }
    } else {
        mol.atoms.iter().collect()
    };

    if target_atoms.is_empty() {
        return Err("No atoms found in selection".to_string());
    }

    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    let mut sum_x = 0.0f32;
    let mut sum_y = 0.0f32;
    let mut weighted_x = 0.0f64;
    let mut weighted_y = 0.0f64;
    let mut total_mass = 0.0f64;

    for a in &target_atoms {
        min_x = min_x.min(a.pos[0]);
        min_y = min_y.min(a.pos[1]);
        max_x = max_x.max(a.pos[0]);
        max_y = max_y.max(a.pos[1]);

        sum_x += a.pos[0];
        sum_y += a.pos[1];

        let mass = a.element_enum().atomic_weight();
        weighted_x += a.pos[0] as f64 * mass;
        weighted_y += a.pos[1] as f64 * mass;
        total_mass += mass;
    }

    let n = target_atoms.len() as f32;
    let centroid = [sum_x / n, sum_y / n];
    let com = if total_mass > 0.0 {
        [
            (weighted_x / total_mass) as f32,
            (weighted_y / total_mass) as f32,
        ]
    } else {
        centroid
    };

    // Radius of gyration
    let mut sum_sq_dist = 0.0f32;
    let mut cov_xx = 0.0f32;
    let mut cov_yy = 0.0f32;
    let mut cov_xy = 0.0f32;

    for a in &target_atoms {
        let dx = a.pos[0] - centroid[0];
        let dy = a.pos[1] - centroid[1];
        sum_sq_dist += dx * dx + dy * dy;

        cov_xx += dx * dx;
        cov_yy += dy * dy;
        cov_xy += dx * dy;
    }
    let radius_of_gyration = (sum_sq_dist / n).sqrt();

    // Principal axis angle in degrees: tan(2 * theta) = 2 * cov_xy / (cov_xx - cov_yy)
    let principal_angle_rad = 0.5 * (2.0 * cov_xy).atan2(cov_xx - cov_yy);
    let principal_angle_deg = principal_angle_rad.to_degrees();

    // Average bond length
    let mut total_bond_len = 0.0f32;
    let mut valid_bonds = 0usize;
    let target_ids: std::collections::HashSet<usize> = target_atoms.iter().map(|a| a.id).collect();

    for b in &mol.bonds {
        if target_ids.contains(&b.source) && target_ids.contains(&b.target) {
            if let (Some(a1), Some(a2)) = (mol.get_atom(b.source), mol.get_atom(b.target)) {
                let dx = a1.pos[0] - a2.pos[0];
                let dy = a1.pos[1] - a2.pos[1];
                total_bond_len += (dx * dx + dy * dy).sqrt();
                valid_bonds += 1;
            }
        }
    }

    let avg_bond_length = if valid_bonds > 0 {
        total_bond_len / valid_bonds as f32
    } else {
        40.0
    };

    Ok(CadGeometryMetrics {
        bbox: [min_x, min_y, max_x, max_y],
        width: (max_x - min_x).max(0.0),
        height: (max_y - min_y).max(0.0),
        center_of_mass: com,
        centroid,
        radius_of_gyration,
        principal_angle_deg,
        avg_bond_length,
        total_atoms: target_atoms.len(),
        total_bonds: valid_bonds,
    })
}

/// Compute optimal zoom and pan to fit all content neatly within the canvas viewport
pub fn fit_viewport_to_screen(
    mol: &Molecule,
    viewport_width: f32,
    viewport_height: f32,
    padding: Option<f32>,
) -> ViewportFitResult {
    if mol.atoms.is_empty() {
        return ViewportFitResult {
            pan: [0.0, 0.0],
            zoom: 1.0,
            content_center: [0.0, 0.0],
        };
    }

    let pad = padding.unwrap_or(60.0);
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    for a in &mol.atoms {
        min_x = min_x.min(a.pos[0] - 15.0); // Margin for atom label text
        min_y = min_y.min(a.pos[1] - 15.0);
        max_x = max_x.max(a.pos[0] + 15.0);
        max_y = max_y.max(a.pos[1] + 15.0);
    }

    let content_w = (max_x - min_x).max(40.0);
    let content_h = (max_y - min_y).max(40.0);

    let avail_w = (viewport_width - 2.0 * pad).max(100.0);
    let avail_h = (viewport_height - 2.0 * pad).max(100.0);

    let zoom_x = avail_w / content_w;
    let zoom_y = avail_h / content_h;
    let optimal_zoom = zoom_x.min(zoom_y).clamp(0.2, 3.5);

    let center_x = (min_x + max_x) * 0.5;
    let center_y = (min_y + max_y) * 0.5;

    let pan_x = (viewport_width * 0.5) - (center_x * optimal_zoom);
    let pan_y = (viewport_height * 0.5) - (center_y * optimal_zoom);

    ViewportFitResult {
        pan: [pan_x, pan_y],
        zoom: optimal_zoom,
        content_center: [center_x, center_y],
    }
}

/// CAD snapping for cursor angles (15° / 30° / 120° increments) and bond length (40 pt standard)
pub fn calculate_cad_snapping(
    cursor_pos: [f32; 2],
    anchor_pos: Option<[f32; 2]>,
    grid_size: f32,
    standard_bond_len: f32,
) -> SnapResult {
    if let Some(anchor) = anchor_pos {
        let dx = cursor_pos[0] - anchor[0];
        let dy = cursor_pos[1] - anchor[1];
        let raw_dist = (dx * dx + dy * dy).sqrt();

        if raw_dist < 4.0 {
            return SnapResult {
                snapped_pos: cursor_pos,
                is_angle_snapped: false,
                snapped_angle_deg: None,
                is_length_snapped: false,
            };
        }

        // Angle snapping in 15-degree steps
        let raw_angle_rad = dy.atan2(dx);
        let step_rad = 15.0f32.to_radians();
        let snapped_step = (raw_angle_rad / step_rad).round();
        let snapped_angle_rad = snapped_step * step_rad;

        let angle_diff_deg = (raw_angle_rad - snapped_angle_rad).to_degrees().abs();
        let is_angle_snapped = angle_diff_deg < 6.0;

        let use_angle = if is_angle_snapped {
            snapped_angle_rad
        } else {
            raw_angle_rad
        };

        // Length snapping to standard bond length (40.0 pt default)
        let is_length_snapped = (raw_dist - standard_bond_len).abs() < 10.0;
        let use_dist = if is_length_snapped {
            standard_bond_len
        } else {
            raw_dist
        };

        let snapped_x = anchor[0] + use_dist * use_angle.cos();
        let snapped_y = anchor[1] + use_dist * use_angle.sin();

        SnapResult {
            snapped_pos: [snapped_x, snapped_y],
            is_angle_snapped,
            snapped_angle_deg: if is_angle_snapped {
                Some(snapped_angle_rad.to_degrees())
            } else {
                None
            },
            is_length_snapped,
        }
    } else {
        // Grid snapping
        let g = grid_size.max(5.0);
        let sx = (cursor_pos[0] / g).round() * g;
        let sy = (cursor_pos[1] / g).round() * g;
        SnapResult {
            snapped_pos: [sx, sy],
            is_angle_snapped: false,
            snapped_angle_deg: None,
            is_length_snapped: false,
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::{BondType, Element};

    #[test]
    fn test_cad_geometry_metrics() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::C, [40.0, 0.0]);
        mol.add_bond(a1, a2, BondType::Single);

        let metrics = compute_cad_geometry(&mol, None).expect("Geometry metrics failed");
        assert_eq!(metrics.width, 40.0);
        assert_eq!(metrics.height, 0.0);
        assert_eq!(metrics.avg_bond_length, 40.0);
        assert!((metrics.centroid[0] - 20.0).abs() < 0.01);
    }

    #[test]
    fn test_fit_viewport_to_screen() {
        let mut mol = Molecule::new();
        mol.add_atom(Element::C, [100.0, 100.0]);
        mol.add_atom(Element::C, [500.0, 400.0]);

        let fit = fit_viewport_to_screen(&mol, 1200.0, 800.0, Some(50.0));
        assert!(fit.zoom > 0.5 && fit.zoom < 3.0);
        assert_eq!(fit.content_center[0], 300.0);
        assert_eq!(fit.content_center[1], 250.0);
    }
}
