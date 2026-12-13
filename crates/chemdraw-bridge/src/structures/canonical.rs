//! Canonical geometric primitives for ChemDraw rings and chains.
//! Strictly complies with ChemDraw 26 specifications and ACS standard bond lengths (~42.0 px).

use crate::model::BondType;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum RingToolKind {
    Cyclopropane,
    Cyclobutane,
    Cyclopentane,
    Cyclohexane,
    Cycloheptane,
    Cyclooctane,
    Chair1,
    Chair2,
    Cyclopentadiene,
    Benzene,
}

impl RingToolKind {
    pub fn from_str_id(s: &str) -> Option<Self> {
        let key = s.trim().to_lowercase();
        let key = key.strip_prefix("ring_").unwrap_or(&key);
        match key {
            "cyclopropane" => Some(Self::Cyclopropane),
            "cyclobutane" => Some(Self::Cyclobutane),
            "cyclopentane" | "cyclopentyl" => Some(Self::Cyclopentane),
            "cyclohexane" | "cyclohexyl" => Some(Self::Cyclohexane),
            "cycloheptane" | "cycloheptyl" => Some(Self::Cycloheptane),
            "cyclooctane" | "cyclooctyl" => Some(Self::Cyclooctane),
            "chair" | "chair1" | "chair_1" | "chair_cyclohexane1" => Some(Self::Chair1),
            "chair2" | "chair_2" | "chair_cyclohexane2" => Some(Self::Chair2),
            "cyclopentadiene" => Some(Self::Cyclopentadiene),
            "benzene" | "phenyl" => Some(Self::Benzene),
            _ => None,
        }
    }

    pub fn sides(&self) -> usize {
        match self {
            Self::Cyclopropane => 3,
            Self::Cyclobutane => 4,
            Self::Cyclopentane | Self::Cyclopentadiene => 5,
            Self::Cyclohexane | Self::Chair1 | Self::Chair2 | Self::Benzene => 6,
            Self::Cycloheptane => 7,
            Self::Cyclooctane => 8,
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum ChainToolKind {
    Acyclic,
    Snaking,
}

impl ChainToolKind {
    pub fn from_str_id(s: &str) -> Option<Self> {
        let key = s.trim().to_lowercase();
        let key = key.strip_prefix("chain_").unwrap_or(&key);
        match key {
            "acyclic" | "zigzag" => Some(Self::Acyclic),
            "snaking" | "snake" => Some(Self::Snaking),
            _ => None,
        }
    }
}

/// Standalone canonical coordinate & bond topology representation for a chemical primitive.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StructurePrimitive {
    pub id: String,
    pub name: String,
    pub category: String,
    /// Relative coordinates from centroid [dx, dy] in standard scale
    pub relative_positions: Vec<[f32; 2]>,
    /// Bonds connecting index pairs: (idx_a, idx_b, bond_type, double_position)
    pub bonds: Vec<(usize, usize, BondType, Option<String>)>,
    /// Default attachment atom index (e.g. for substituents/superatoms)
    pub default_attach_idx: Option<usize>,
}

pub type RingPrimitive = StructurePrimitive;

/// Generates canonical geometry and bonds for a standard ChemDraw ring.
pub fn generate_canonical_ring(kind: RingToolKind, bond_length: f32) -> StructurePrimitive {
    match kind {
        RingToolKind::Chair1 | RingToolKind::Chair2 => {
            // Authentic ChemDraw chair conformation with C_i inversion center symmetry.
            // ChemDraw manual specifies 2:1 width-to-height ratio with parallel bond pairs:
            // C1-C2 || C4-C5, C2-C3 || C5-C6, C3-C4 || C6-C1.
            let is_chair2 = kind == RingToolKind::Chair2;
            let sign = if is_chair2 { -1.0 } else { 1.0 };
            let dx1 = bond_length * 0.615 * sign;
            let dy1 = bond_length * 0.405;
            let dx2 = bond_length * 1.033 * sign;
            let dy2 = bond_length * 0.516;
            let dx3 = bond_length * 0.084 * sign;
            let dy3 = bond_length * 0.237;

            let relative_positions = vec![
                [-dx1, -dy1],
                [-dx2, dy2],
                [-dx3, dy3],
                [dx1, dy1],
                [dx2, -dy2],
                [dx3, -dy3],
            ];

            let mut bonds = Vec::with_capacity(6);
            for i in 0..6 {
                bonds.push((i, (i + 1) % 6, BondType::Single, None));
            }

            StructurePrimitive {
                id: if is_chair2 {
                    "ring_chair2".to_string()
                } else {
                    "ring_chair".to_string()
                },
                name: if is_chair2 {
                    "Chair Cyclohexane 2".to_string()
                } else {
                    "Chair Cyclohexane 1".to_string()
                },
                category: "Rings".to_string(),
                relative_positions,
                bonds,
                default_attach_idx: Some(0),
            }
        }
        _ => {
            let n = kind.sides();
            let radius = bond_length / (2.0 * (std::f32::consts::PI / n as f32).sin());
            let angle_step = 2.0 * std::f32::consts::PI / n as f32;

            // Authentic ChemDraw Initial Canonical Orientations:
            // - Cyclopropane (3): Apex points East (0 rad), left edge vertical.
            // - Cyclobutane (4): Edges strictly horizontal & vertical (-3*PI/4).
            // - Cyclopentane (5): Apex points East (0 rad), left edge vertical.
            // - Cyclohexane & Benzene (6): Apices point North (-90 deg) and South (+90 deg).
            // - Cycloheptane (7): Apex points North (-90 deg), bottom edge horizontal.
            // - Cyclooctane (8): Top/bottom horizontal, left/right vertical (PI/8).
            // - Cyclopentadiene (5): Apex points North (-90 deg), bottom edge horizontal.
            let base_angle = match kind {
                RingToolKind::Cyclopropane => 0.0,
                RingToolKind::Cyclobutane => -std::f32::consts::FRAC_PI_4 * 3.0,
                RingToolKind::Cyclopentane => 0.0,
                RingToolKind::Cyclohexane | RingToolKind::Benzene => -std::f32::consts::FRAC_PI_2,
                RingToolKind::Cycloheptane => -std::f32::consts::FRAC_PI_2,
                RingToolKind::Cyclooctane => std::f32::consts::FRAC_PI_8,
                RingToolKind::Cyclopentadiene => -std::f32::consts::FRAC_PI_2,
                _ => -std::f32::consts::FRAC_PI_2,
            };

            let mut relative_positions = Vec::with_capacity(n);
            for i in 0..n {
                let theta = base_angle + (i as f32) * angle_step;
                relative_positions.push([radius * theta.cos(), radius * theta.sin()]);
            }

            let mut bonds = Vec::with_capacity(n);
            for i in 0..n {
                let next = (i + 1) % n;
                let (btype, double_pos) = match kind {
                    RingToolKind::Benzene => {
                        // In ChemDraw Benzene: 3 alternating double bonds on edges 0, 2, 4.
                        if i % 2 == 0 {
                            let p_i = relative_positions[i];
                            let p_next = relative_positions[next];
                            let dx = p_next[0] - p_i[0];
                            let dy = p_next[1] - p_i[1];
                            let mid_x = (p_i[0] + p_next[0]) * 0.5;
                            let mid_y = (p_i[1] + p_next[1]) * 0.5;
                            let dot_right = dy * (-mid_x) + (-dx) * (-mid_y);
                            let pos_str = if dot_right > 0.0 { "Right" } else { "Left" };
                            (BondType::Double, Some(pos_str.to_string()))
                        } else {
                            (BondType::Single, None)
                        }
                    }
                    RingToolKind::Cyclopentadiene => {
                        // Conjugated double bonds are Edge 1 (right flank) and Edge 3 (left flank).
                        if i == 1 || i == 3 {
                            let p_i = relative_positions[i];
                            let p_next = relative_positions[next];
                            let dx = p_next[0] - p_i[0];
                            let dy = p_next[1] - p_i[1];
                            let mid_x = (p_i[0] + p_next[0]) * 0.5;
                            let mid_y = (p_i[1] + p_next[1]) * 0.5;
                            let dot_right = dy * (-mid_x) + (-dx) * (-mid_y);
                            let pos_str = if dot_right > 0.0 { "Right" } else { "Left" };
                            (BondType::Double, Some(pos_str.to_string()))
                        } else {
                            (BondType::Single, None)
                        }
                    }
                    _ => (BondType::Single, None),
                };
                bonds.push((i, next, btype, double_pos));
            }

            let str_id = match kind {
                RingToolKind::Cyclopropane => "ring_cyclopropane",
                RingToolKind::Cyclobutane => "ring_cyclobutane",
                RingToolKind::Cyclopentane => "ring_cyclopentane",
                RingToolKind::Cyclohexane => "ring_cyclohexane",
                RingToolKind::Cycloheptane => "ring_cycloheptane",
                RingToolKind::Cyclooctane => "ring_cyclooctane",
                RingToolKind::Cyclopentadiene => "ring_cyclopentadiene",
                RingToolKind::Benzene => "ring_benzene",
                _ => "ring_unknown",
            };

            StructurePrimitive {
                id: str_id.to_string(),
                name: format!("{:?}", kind),
                category: "Rings".to_string(),
                relative_positions,
                bonds,
                default_attach_idx: Some(0),
            }
        }
    }
}

/// Generates canonical geometry and bonds for acyclic or snaking alkane chains.
pub fn generate_canonical_chain(
    kind: ChainToolKind,
    num_carbons: usize,
    bond_length: f32,
) -> StructurePrimitive {
    let count = num_carbons.max(2);
    let mut relative_positions = Vec::with_capacity(count);
    let mut bonds = Vec::with_capacity(count - 1);

    // Standard ACS 120-degree zigzag: alternating +/- 30 deg from horizontal axis
    let dx = bond_length * (std::f32::consts::PI / 6.0).cos(); // 30 deg
    let dy = bond_length * (std::f32::consts::PI / 6.0).sin();

    match kind {
        ChainToolKind::Acyclic => {
            let mut x = 0.0;
            let mut y = 0.0;
            for i in 0..count {
                relative_positions.push([x, y]);
                if i + 1 < count {
                    bonds.push((i, i + 1, BondType::Single, None));
                    x += dx;
                    y = if i % 2 == 0 { -dy } else { 0.0 };
                }
            }
        }
        ChainToolKind::Snaking => {
            // Snaking chain: wraps around every 6 carbons with smooth 120 deg U-turns
            let mut x = 0.0;
            let mut y = 0.0;
            let mut dir_x = 1.0;
            let segment_len = 6;

            for i in 0..count {
                relative_positions.push([x, y]);
                if i + 1 < count {
                    bonds.push((i, i + 1, BondType::Single, None));
                    if (i + 1) % segment_len == 0 {
                        // U-turn down
                        y += bond_length;
                        dir_x = -dir_x;
                    } else {
                        x += dx * dir_x;
                        let step_y = if i % 2 == 0 { -dy } else { dy };
                        y += step_y * 0.5;
                    }
                }
            }
        }
    }

    // Recenter coordinates around centroid
    if !relative_positions.is_empty() {
        let mut min_x = f32::MAX;
        let mut max_x = f32::MIN;
        let mut min_y = f32::MAX;
        let mut max_y = f32::MIN;
        for p in &relative_positions {
            if p[0] < min_x {
                min_x = p[0];
            }
            if p[0] > max_x {
                max_x = p[0];
            }
            if p[1] < min_y {
                min_y = p[1];
            }
            if p[1] > max_y {
                max_y = p[1];
            }
        }
        let cx = (min_x + max_x) * 0.5;
        let cy = (min_y + max_y) * 0.5;
        for p in &mut relative_positions {
            p[0] -= cx;
            p[1] -= cy;
        }
    }

    StructurePrimitive {
        id: match kind {
            ChainToolKind::Acyclic => "chain_acyclic".to_string(),
            ChainToolKind::Snaking => "chain_snaking".to_string(),
        },
        name: match kind {
            ChainToolKind::Acyclic => "Acyclic Chain".to_string(),
            ChainToolKind::Snaking => "Snaking Chain".to_string(),
        },
        category: "Chains".to_string(),
        relative_positions,
        bonds,
        default_attach_idx: Some(0),
    }
}
