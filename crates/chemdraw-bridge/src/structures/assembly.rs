//! Intelligent assembly and target-aware placement engine.
//! Handles BlankSpace placement, Fused Ring (并环) on Bonds, and Spiro / Branch (螺环/接枝) on Atoms.
//! Guarantees that preview geometry and committed geometry are 100% mathematically and visually identical.

use super::canonical::{
    ChainToolKind, RingToolKind, StructurePrimitive, generate_canonical_chain,
    generate_canonical_ring,
};
use super::templates::get_template_primitive;
use crate::model::{BondType, Element, Molecule};
use serde::{Deserialize, Serialize};

/// Target on which the chemical structure tool is applied.
#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", content = "id")]
pub enum StructureTarget {
    /// Clicked/hovered on blank space at world coordinate [x, y]
    BlankSpace([f32; 2]),
    /// Shift-clicked/spiro on an existing atom (spiro or chain sprout sharing atom)
    Atom(usize),
    /// Default ChemDraw ring click on an existing atom: sprouts a single connecting bond + ring (e.g. Biphenyl)
    AtomSubstituent(usize),
    /// Clicked/hovered on an existing bond (fused / condensed ring creation)
    Bond(usize),
}

/// Precise preview data transfer object for 60fps canvas Ghost rendering.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct StructurePreviewDto {
    pub points: Vec<[f32; 2]>,
    pub bonds: Vec<(usize, usize, String, Option<String>)>, // (src_idx, tgt_idx, bond_type_str, double_pos)
    pub is_fused: bool,
    pub is_spiro: bool,
    pub target_id: Option<usize>,
    #[serde(default)]
    pub bond_length: f32,
    #[serde(default)]
    pub line_width: f32,
    #[serde(default)]
    pub bond_spacing: f32,
    #[serde(default)]
    pub anchor_pos: Option<[f32; 2]>,
    #[serde(default)]
    pub anchor_bond_ends: Option<[[f32; 2]; 2]>,
}

/// Result of structure placement operation on a molecule.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PlacedStructureResult {
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
}

/// StructureFragment represents an unplaced, isolated chemical structure fragment.
/// This is the core data transfer unit of Primitive 1 (generate_structure).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct StructureFragment {
    pub id: String,
    pub name: String,
    pub category: String,
    pub relative_positions: Vec<[f32; 2]>,
    pub bonds: Vec<(usize, usize, BondType, Option<String>)>,
    pub default_attach_idx: Option<usize>,
    pub elements: Vec<String>,
}

impl From<StructurePrimitive> for StructureFragment {
    fn from(prim: StructurePrimitive) -> Self {
        let n = prim.relative_positions.len();
        Self {
            id: prim.id,
            name: prim.name,
            category: prim.category,
            relative_positions: prim.relative_positions,
            bonds: prim.bonds,
            default_attach_idx: prim.default_attach_idx,
            elements: vec!["C".to_string(); n],
        }
    }
}

/// Helper to normalize any angle to [-PI, PI]
pub fn normalize_angle(mut a: f32) -> f32 {
    while a > std::f32::consts::PI {
        a -= 2.0 * std::f32::consts::PI;
    }
    while a < -std::f32::consts::PI {
        a += 2.0 * std::f32::consts::PI;
    }
    a
}

/// Calculates the optimal outward valence sprout angle for a single bond or branch from an atom.
/// Strictly follows standard ChemDraw geometry (sp2/sp3 120/109.5 degree zigzag and bisectors).
pub fn calculate_optimal_sprout_angle(mol: &Molecule, atom_id: usize) -> f32 {
    let atom_pos = match mol.get_atom(atom_id) {
        Some(a) => a.pos,
        None => return -std::f32::consts::PI / 6.0,
    };

    let mut connected_angles = Vec::new();
    for b in &mol.bonds {
        if b.source == atom_id {
            if let Some(other) = mol.get_atom(b.target) {
                connected_angles
                    .push((other.pos[1] - atom_pos[1]).atan2(other.pos[0] - atom_pos[0]));
            }
        } else if b.target == atom_id {
            if let Some(other) = mol.get_atom(b.source) {
                connected_angles
                    .push((other.pos[1] - atom_pos[1]).atan2(other.pos[0] - atom_pos[0]));
            }
        }
    }

    if connected_angles.is_empty() {
        return -std::f32::consts::PI / 6.0;
    }

    if connected_angles.len() == 1 {
        let in_angle = connected_angles[0];
        let dy = in_angle.sin();
        let sprout_delta = if dy > 0.0 {
            -2.0 * std::f32::consts::PI / 3.0
        } else {
            2.0 * std::f32::consts::PI / 3.0
        };
        return normalize_angle(in_angle + sprout_delta);
    }

    if connected_angles.len() == 2 {
        let mut a1 = connected_angles[0];
        let mut a2 = connected_angles[1];
        if a1 > a2 {
            std::mem::swap(&mut a1, &mut a2);
        }
        let diff = a2 - a1;
        if diff < std::f32::consts::PI {
            let bisector = a1 - (2.0 * std::f32::consts::PI - diff) / 2.0;
            return normalize_angle(bisector);
        } else {
            let bisector = a1 + diff / 2.0;
            return normalize_angle(bisector);
        }
    }

    connected_angles.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
    let mut max_gap = 0.0f32;
    let mut best_bisector = 0.0f32;
    for i in 0..connected_angles.len() {
        let a_curr = connected_angles[i];
        let a_next = if i + 1 < connected_angles.len() {
            connected_angles[i + 1]
        } else {
            connected_angles[0] + 2.0 * std::f32::consts::PI
        };
        let gap = a_next - a_curr;
        if gap > max_gap {
            max_gap = gap;
            best_bisector = a_curr + gap / 2.0;
        }
    }
    normalize_angle(best_bisector)
}

/// Primitive 1: Generates a detached StructureFragment without side-effects.
pub fn generate_structure(tool_id: &str, bond_length: f32) -> Result<StructureFragment, String> {
    let prim = resolve_structure_primitive(tool_id, bond_length)?;
    Ok(prim.into())
}

/// Primitive 1: Generates a standalone bond StructureFragment for any of the 12 multiple bonds or standard bonds.
pub fn generate_bond(bond_type: &str, length: f32) -> StructureFragment {
    let norm = bond_type.to_lowercase().replace('_', "");
    let btype = match norm.as_str() {
        "double" => BondType::Double,
        "bolddouble" => BondType::BoldDouble,
        "dasheddouble" => BondType::DashedDouble,
        "doubledashed" => BondType::DoubleDashed,
        "doubleeither" => BondType::DoubleEither,
        "triple" => BondType::Triple,
        "quadruple" => BondType::Quadruple,
        "dative" => BondType::Dative,
        "any" => BondType::Any,
        "singleordouble" => BondType::SingleOrDouble,
        "singleoraromatic" => BondType::SingleOrAromatic,
        "doubleoraromatic" => BondType::DoubleOrAromatic,
        "dotted" | "hydrogen" | "dottedhydrogen" => BondType::Dotted,
        "dashed" | "hashedline" => BondType::HashedLine,
        "aromatic" => BondType::Aromatic,
        "wedge" | "wedged" => BondType::Wedge,
        "hash" | "hashed_wedged" | "wedged_hash" | "hashedwedged" => BondType::Hash,
        "hashed" | "hash_parallel" | "hashparallel" | "parallel_hash" => BondType::HashParallel,
        "bold" => BondType::Bold,
        "hollowwedge" | "hollow_wedge" | "hollowwedged" | "hollow_wedged" => BondType::HollowWedge,
        "wavy" | "wave" => BondType::Wavy,
        _ => BondType::Single,
    };
    StructureFragment {
        id: format!("bond_{}", bond_type.to_lowercase()),
        name: format!("{} Bond", bond_type),
        category: "Bonds".to_string(),
        relative_positions: vec![[0.0, 0.0], [length, 0.0]],
        bonds: vec![(0, 1, btype, None)],
        default_attach_idx: Some(0),
        elements: vec!["C".to_string(), "C".to_string()],
    }
}

/// Generates an isolated bond fragment with optional reverse stereochemical orientation.
pub fn generate_bond_with_options(
    bond_type: &str,
    length: f32,
    reverse: bool,
) -> StructureFragment {
    let mut frag = generate_bond(bond_type, length);
    if reverse && !frag.bonds.is_empty() {
        let btype = frag.bonds[0].2;
        frag.bonds[0] = (1, 0, btype, None);
    }
    frag
}

/// Resolves a tool identifier into its canonical StructurePrimitive.
pub fn resolve_structure_primitive(
    tool_id: &str,
    bond_length: f32,
) -> Result<StructurePrimitive, String> {
    if tool_id == "bond_solid"
        || tool_id == "solid_bond"
        || tool_id == "bond_single"
        || tool_id == "single_bond"
        || tool_id == "bond"
    {
        return Ok(StructurePrimitive {
            id: "bond_solid".to_string(),
            name: "Solid Bond (Single)".to_string(),
            category: "Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::Single, None)],
            default_attach_idx: Some(0),
        });
    }

    // Multiple Bonds Suite (12 Canonical ChemDraw tools)
    let mb_type = match tool_id {
        "bond_double" | "double" => Some((BondType::Double, "Double Bond")),
        "bond_bold_double" | "bold_double" => Some((BondType::BoldDouble, "Bold Double Bond")),
        "bond_dashed_double" | "dashed_double" => {
            Some((BondType::DashedDouble, "Dashed Double Bond"))
        }
        "bond_double_dashed" | "double_dashed" => {
            Some((BondType::DoubleDashed, "Double Dashed Double Bond"))
        }
        "bond_double_either" | "double_either" => {
            Some((BondType::DoubleEither, "Double Either Bond"))
        }
        "bond_dative" | "dative" => Some((BondType::Dative, "Dative Bond")),
        "bond_triple" | "triple" => Some((BondType::Triple, "Triple Bond")),
        "bond_quadruple" | "quadruple" => Some((BondType::Quadruple, "Quadruple Bond")),
        "bond_any" | "any" => Some((BondType::Any, "Any Bond")),
        "bond_single_or_double" | "single_or_double" => {
            Some((BondType::SingleOrDouble, "Single or Double Query Bond"))
        }
        "bond_single_or_aromatic" | "single_or_aromatic" => {
            Some((BondType::SingleOrAromatic, "Single or Aromatic Query Bond"))
        }
        "bond_double_or_aromatic" | "double_or_aromatic" => {
            Some((BondType::DoubleOrAromatic, "Double or Aromatic Query Bond"))
        }
        _ => None,
    };
    if let Some((btype, name)) = mb_type {
        return Ok(StructurePrimitive {
            id: tool_id.to_string(),
            name: name.to_string(),
            category: "Multiple Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, btype, None)],
            default_attach_idx: Some(0),
        });
    }

    // Dotted and Dashed Bonds Suite (ChemDraw 1x2 Matrix)
    if tool_id == "bond_dotted"
        || tool_id == "dotted"
        || tool_id == "bond_hydrogen"
        || tool_id == "hydrogen"
    {
        return Ok(StructurePrimitive {
            id: "bond_dotted".to_string(),
            name: "Dotted Hydrogen Bond".to_string(),
            category: "Dotted & Dashed Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::Dotted, None)],
            default_attach_idx: Some(0),
        });
    }
    if tool_id == "bond_dashed" || tool_id == "dashed" || tool_id == "bond_hashed_line" {
        return Ok(StructurePrimitive {
            id: "bond_dashed".to_string(),
            name: "Dashed Bond".to_string(),
            category: "Dotted & Dashed Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::HashedLine, None)],
            default_attach_idx: Some(0),
        });
    }

    // Hashed & Hashed Wedged Bonds (ChemDraw Standalone Tools)
    if tool_id == "bond_hashed"
        || tool_id == "hashed"
        || tool_id == "bond_hash_parallel"
        || tool_id == "hash_parallel"
    {
        return Ok(StructurePrimitive {
            id: "bond_hashed".to_string(),
            name: "Hashed Bond (Parallel)".to_string(),
            category: "Hashed Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::HashParallel, None)],
            default_attach_idx: Some(0),
        });
    }
    if tool_id == "bond_hashed_wedged"
        || tool_id == "hashed_wedged"
        || tool_id == "bond_hash"
        || tool_id == "hash"
    {
        return Ok(StructurePrimitive {
            id: "bond_hashed_wedged".to_string(),
            name: "Hashed Wedged Bond".to_string(),
            category: "Hashed Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::Hash, None)],
            default_attach_idx: Some(0),
        });
    }

    // Bold & Wedged Bonds (ChemDraw Standalone Tools)
    if tool_id == "bond_bold" || tool_id == "bold" {
        return Ok(StructurePrimitive {
            id: "bond_bold".to_string(),
            name: "Bold Bond".to_string(),
            category: "Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::Bold, None)],
            default_attach_idx: Some(0),
        });
    }
    if tool_id == "bond_wedged"
        || tool_id == "wedged"
        || tool_id == "bond_wedge"
        || tool_id == "wedge"
    {
        return Ok(StructurePrimitive {
            id: "bond_wedged".to_string(),
            name: "Wedged Bond".to_string(),
            category: "Stereo Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::Wedge, None)],
            default_attach_idx: Some(0),
        });
    }
    // Hollow Wedged & Wavy Bonds (ChemDraw Standalone Tools)
    if tool_id == "bond_hollow_wedge"
        || tool_id == "bond_hollow_wedged"
        || tool_id == "hollow_wedge"
        || tool_id == "hollowwedge"
    {
        return Ok(StructurePrimitive {
            id: "bond_hollow_wedge".to_string(),
            name: "Hollow Wedged Bond".to_string(),
            category: "Stereo Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::HollowWedge, None)],
            default_attach_idx: Some(0),
        });
    }
    if tool_id == "bond_wavy" || tool_id == "bond_wave" || tool_id == "wavy" || tool_id == "wave" {
        return Ok(StructurePrimitive {
            id: "bond_wavy".to_string(),
            name: "Wavy Bond".to_string(),
            category: "Stereo Bonds".to_string(),
            relative_positions: vec![[0.0, 0.0], [bond_length, 0.0]],
            bonds: vec![(0, 1, BondType::Wavy, None)],
            default_attach_idx: Some(0),
        });
    }
    if let Some(rkind) = RingToolKind::from_str_id(tool_id) {
        return Ok(generate_canonical_ring(rkind, bond_length));
    }
    if let Some(ckind) = ChainToolKind::from_str_id(tool_id) {
        return Ok(generate_canonical_chain(ckind, 6, bond_length));
    }
    if let Some((kind_part, count_part)) = tool_id.split_once(':').or_else(|| {
        if tool_id.starts_with("chain_acyclic_") || tool_id.starts_with("chain_snaking_") {
            let idx = tool_id.rfind('_')?;
            Some((&tool_id[..idx], &tool_id[idx + 1..]))
        } else {
            None
        }
    }) {
        if let Some(ckind) = ChainToolKind::from_str_id(kind_part) {
            if let Ok(count) = count_part.parse::<usize>() {
                return Ok(generate_canonical_chain(ckind, count.max(2), bond_length));
            }
        }
    }
    if let Some(stripped) = tool_id.strip_prefix("chain_") {
        if let Ok(count) = stripped.parse::<usize>() {
            return Ok(generate_canonical_chain(
                ChainToolKind::Acyclic,
                count.max(2),
                bond_length,
            ));
        }
    }
    if let Some(tpl) = get_template_primitive(tool_id, bond_length) {
        return Ok(tpl);
    }
    Err(format!("Unknown structure or ring tool: {}", tool_id))
}

/// Computes the exact preview geometry (Ghost) for a given tool and target.
/// This matches the placed coordinates pixel-for-pixel.
pub fn compute_structure_preview(
    mol: &Molecule,
    tool_id: &str,
    target: StructureTarget,
    bond_length: f32,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<StructurePreviewDto, String> {
    let scale = custom_scale.unwrap_or(1.0).max(0.1);
    let prim = resolve_structure_primitive(tool_id, bond_length * scale)?;

    let bonds_dto: Vec<(usize, usize, String, Option<String>)> = prim
        .bonds
        .iter()
        .map(|(u, v, btype, dpos)| (*u, *v, format!("{:?}", btype), dpos.clone()))
        .collect();

    match target {
        StructureTarget::BlankSpace(anchor_pos) => {
            let rot = custom_rotation.unwrap_or(0.0);
            let cos = rot.cos();
            let sin = rot.sin();

            let attach_idx = prim
                .default_attach_idx
                .unwrap_or(0)
                .min(prim.relative_positions.len().saturating_sub(1));
            let anchor = if !prim.relative_positions.is_empty() {
                prim.relative_positions[attach_idx]
            } else {
                [0.0, 0.0]
            };

            let points = prim
                .relative_positions
                .iter()
                .map(|p| {
                    let dx = p[0] - anchor[0];
                    let dy = p[1] - anchor[1];
                    let rx = dx * cos - dy * sin;
                    let ry = dx * sin + dy * cos;
                    [anchor_pos[0] + rx, anchor_pos[1] + ry]
                })
                .collect();

            Ok(StructurePreviewDto {
                points,
                bonds: bonds_dto,
                is_fused: false,
                is_spiro: false,
                target_id: None,
                bond_length: bond_length * scale,
                line_width: 1.0,
                bond_spacing: (bond_length * scale * 0.18).max(2.5),
                anchor_pos: None,
                anchor_bond_ends: None,
            })
        }
        StructureTarget::Bond(bond_id) => {
            let existing_bond = mol
                .get_bond(bond_id)
                .ok_or_else(|| format!("Target bond {} not found", bond_id))?;

            let a1 = mol
                .get_atom(existing_bond.source)
                .ok_or_else(|| format!("Atom {} not found", existing_bond.source))?
                .pos;
            let a2 = mol
                .get_atom(existing_bond.target)
                .ok_or_else(|| format!("Atom {} not found", existing_bond.target))?
                .pos;

            let edge_dx = a2[0] - a1[0];
            let edge_dy = a2[1] - a1[1];
            let edge_len = (edge_dx * edge_dx + edge_dy * edge_dy).sqrt().max(1.0);

            // Outward normal vector pointing away from molecule center
            let mut nx = -edge_dy / edge_len;
            let mut ny = edge_dx / edge_len;

            let mut center_x = 0.0;
            let mut center_y = 0.0;
            let mut count = 0;
            for b in &mol.bonds {
                if b.id != bond_id {
                    if b.source == existing_bond.source || b.source == existing_bond.target {
                        if let Some(other) = mol.get_atom(b.target) {
                            center_x += other.pos[0];
                            center_y += other.pos[1];
                            count += 1;
                        }
                    } else if b.target == existing_bond.source || b.target == existing_bond.target {
                        if let Some(other) = mol.get_atom(b.source) {
                            center_x += other.pos[0];
                            center_y += other.pos[1];
                            count += 1;
                        }
                    }
                }
            }

            if count > 0 {
                let mid_x = (a1[0] + a2[0]) * 0.5;
                let mid_y = (a1[1] + a2[1]) * 0.5;
                let avg_x = center_x / count as f32;
                let avg_y = center_y / count as f32;
                let to_mid_x = mid_x - avg_x;
                let to_mid_y = mid_y - avg_y;
                if nx * to_mid_x + ny * to_mid_y < 0.0 {
                    nx = -nx;
                    ny = -ny;
                }
            }

            // Dragging across the target bond passes |custom_rotation| > PI/2 to flip the fused ring side
            if custom_rotation.unwrap_or(0.0).abs() > std::f32::consts::FRAC_PI_2 {
                nx = -nx;
                ny = -ny;
            }

            let n = prim.relative_positions.len();
            if n < 2 {
                return Err("Cannot fuse a single-atom template onto a bond".to_string());
            }
            let (v0_idx, v1_idx) = prim
                .bonds
                .first()
                .map(|b| (b.0, b.1))
                .unwrap_or((0, 1.min(n - 1)));
            let p0 = prim.relative_positions[v0_idx];
            let p1 = prim.relative_positions[v1_idx];
            let canon_dx = p1[0] - p0[0];
            let canon_dy = p1[1] - p0[1];
            let canon_len = (canon_dx * canon_dx + canon_dy * canon_dy).sqrt().max(1.0);

            let u_x = canon_dx / canon_len;
            let u_y = canon_dy / canon_len;
            let m_x = -u_y;
            let m_y = u_x;

            let t_x = edge_dx / edge_len;
            let t_y = edge_dy / edge_len;

            // Target outward normal is (nx, ny).
            // Find a reference non-edge vertex's perpendicular offset sign in canonical space:
            let ref_idx = (0..n)
                .find(|&idx| idx != v0_idx && idx != v1_idx)
                .unwrap_or(v0_idx);
            let p2 = prim.relative_positions[ref_idx];
            let beta2 = (p2[0] - p0[0]) * m_x + (p2[1] - p0[1]) * m_y;
            let s = if beta2.abs() > 1e-4 {
                beta2.signum()
            } else {
                1.0
            };

            let scale_factor = edge_len / canon_len;

            let points: Vec<[f32; 2]> = prim
                .relative_positions
                .iter()
                .map(|p| {
                    let alpha = (p[0] - p0[0]) * u_x + (p[1] - p0[1]) * u_y;
                    let beta = (p[0] - p0[0]) * m_x + (p[1] - p0[1]) * m_y;
                    let target_alpha = alpha * scale_factor;
                    let target_beta = (beta / s) * scale_factor;
                    [
                        a1[0] + target_alpha * t_x + target_beta * nx,
                        a1[1] + target_alpha * t_y + target_beta * ny,
                    ]
                })
                .collect();

            Ok(StructurePreviewDto {
                points,
                bonds: bonds_dto,
                is_fused: true,
                is_spiro: false,
                target_id: Some(bond_id),
                bond_length: edge_len,
                line_width: 1.0,
                bond_spacing: (edge_len * 0.18).max(2.5),
                anchor_pos: Some([(a1[0] + a2[0]) * 0.5, (a1[1] + a2[1]) * 0.5]),
                anchor_bond_ends: Some([a1, a2]),
            })
        }
        StructureTarget::Atom(atom_id) => {
            let target_atom = mol
                .get_atom(atom_id)
                .ok_or_else(|| format!("Target atom {} not found", atom_id))?;
            let atom_pos = target_atom.pos;

            let rot = if prim.relative_positions.len() <= 2 {
                let sprout_angle = calculate_optimal_sprout_angle(mol, atom_id);
                custom_rotation.unwrap_or(0.0) + sprout_angle
            } else {
                let outward_angle = calculate_optimal_sprout_angle(mol, atom_id);
                let attach_idx = prim.default_attach_idx.unwrap_or(0);
                let v_att = prim.relative_positions[attach_idx];
                let v_att_angle = v_att[1].atan2(v_att[0]);
                outward_angle - (v_att_angle + std::f32::consts::PI)
                    + custom_rotation.unwrap_or(0.0)
            };
            let cos = rot.cos();
            let sin = rot.sin();

            let attach_idx = prim.default_attach_idx.unwrap_or(0);
            let v_att = prim.relative_positions[attach_idx];

            let points: Vec<[f32; 2]> = prim
                .relative_positions
                .iter()
                .map(|p| {
                    let dx = p[0] - v_att[0];
                    let dy = p[1] - v_att[1];
                    let rx = dx * cos - dy * sin;
                    let ry = dx * sin + dy * cos;
                    [atom_pos[0] + rx, atom_pos[1] + ry]
                })
                .collect();

            Ok(StructurePreviewDto {
                points,
                bonds: bonds_dto,
                is_fused: false,
                is_spiro: prim.relative_positions.len() > 2,
                target_id: Some(atom_id),
                bond_length: bond_length * scale,
                line_width: 1.0,
                bond_spacing: (bond_length * scale * 0.18).max(2.5),
                anchor_pos: Some(atom_pos),
                anchor_bond_ends: None,
            })
        }
        StructureTarget::AtomSubstituent(atom_id) => {
            let target_atom = mol
                .get_atom(atom_id)
                .ok_or_else(|| format!("Target atom {} not found", atom_id))?;
            let atom_pos = target_atom.pos;
            let eff_len = bond_length * scale;
            let outward_angle =
                calculate_optimal_sprout_angle(mol, atom_id) + custom_rotation.unwrap_or(0.0);
            let new_attach_pos = [
                atom_pos[0] + eff_len * outward_angle.cos(),
                atom_pos[1] + eff_len * outward_angle.sin(),
            ];

            let attach_idx = prim.default_attach_idx.unwrap_or(0);
            let v_att = prim.relative_positions[attach_idx];
            let v_att_angle = v_att[1].atan2(v_att[0]);
            let rot = outward_angle - (v_att_angle + std::f32::consts::PI);
            let cos = rot.cos();
            let sin = rot.sin();

            let mut points: Vec<[f32; 2]> = prim
                .relative_positions
                .iter()
                .map(|p| {
                    let dx = p[0] - v_att[0];
                    let dy = p[1] - v_att[1];
                    let rx = dx * cos - dy * sin;
                    let ry = dx * sin + dy * cos;
                    [new_attach_pos[0] + rx, new_attach_pos[1] + ry]
                })
                .collect();
            let anchor_pt_idx = points.len();
            points.push(atom_pos);

            let mut sub_bonds = bonds_dto;
            sub_bonds.push((anchor_pt_idx, attach_idx, "Single".to_string(), None));

            Ok(StructurePreviewDto {
                points,
                bonds: sub_bonds,
                is_fused: false,
                is_spiro: false,
                target_id: Some(atom_id),
                bond_length: eff_len,
                line_width: 1.0,
                bond_spacing: (eff_len * 0.18).max(2.5),
                anchor_pos: Some(atom_pos),
                anchor_bond_ends: None,
            })
        }
    }
}

/// Primitive 2: Places an unplaced StructureFragment onto a target on the Molecule.
pub fn place_structure_fragment(
    mol: &mut Molecule,
    frag: &StructureFragment,
    target: StructureTarget,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<PlacedStructureResult, String> {
    let bond_length = if frag.relative_positions.len() >= 2 {
        let p0 = frag.relative_positions[0];
        let p1 = frag.relative_positions[1];
        ((p1[0] - p0[0]).powi(2) + (p1[1] - p0[1]).powi(2))
            .sqrt()
            .max(1.0)
    } else {
        42.0
    };
    apply_structure_to_molecule(
        mol,
        &frag.id,
        target,
        bond_length,
        custom_rotation,
        custom_scale,
    )
}
pub fn apply_structure_to_molecule(
    mol: &mut Molecule,
    tool_id: &str,
    target: StructureTarget,
    bond_length: f32,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<PlacedStructureResult, String> {
    let preview = compute_structure_preview(
        mol,
        tool_id,
        target,
        bond_length,
        custom_rotation,
        custom_scale,
    )?;

    let scale = custom_scale.unwrap_or(1.0).max(0.1);
    let prim = resolve_structure_primitive(tool_id, bond_length * scale)?;
    let tmpl_opt = super::templates::get_template(tool_id).or_else(|| {
        tool_id
            .strip_prefix("template_")
            .and_then(super::templates::get_template)
    });
    let n = preview.points.len();

    let copy_tmpl_atom_attrs = |mol: &mut Molecule, aid: usize, idx: usize| {
        if let Some(src_atom) = tmpl_opt.and_then(|t| t.molecule.atoms.get(idx)) {
            if let Some(dst) = mol.get_atom_mut(aid) {
                dst.element = src_atom.element.clone();
                dst.charge = src_atom.charge;
                dst.custom_label = src_atom.custom_label.clone();
                dst.explicit_hydrogens = src_atom.explicit_hydrogens;
                dst.color = src_atom.color;
                dst.formatted_spans = src_atom.formatted_spans.clone();
                dst.label_runs = src_atom.label_runs.clone();
            }
        }
    };

    match target {
        StructureTarget::BlankSpace(_) => {
            let mut new_atoms = Vec::with_capacity(n);
            let mut id_map = Vec::with_capacity(n);

            for (idx, pt) in preview.points.iter().enumerate() {
                let aid = mol.add_atom(Element::C, *pt);
                copy_tmpl_atom_attrs(mol, aid, idx);
                new_atoms.push(aid);
                id_map.push(aid);
            }

            let mut new_bonds = Vec::with_capacity(prim.bonds.len());
            for (b_idx, (i1, i2, btype, dpos)) in prim.bonds.iter().enumerate() {
                let a1 = id_map[*i1];
                let a2 = id_map[*i2];
                let bid = mol.add_bond(a1, a2, *btype);
                if let Some(b) = mol.get_bond_mut(bid) {
                    b.double_position = dpos.clone();
                    if let Some(sb) = tmpl_opt.and_then(|t| t.molecule.bonds.get(b_idx)) {
                        b.stereo = sb.stereo.clone();
                        b.color = sb.color;
                    }
                }
                new_bonds.push(bid);
            }

            Ok(PlacedStructureResult {
                new_atom_ids: new_atoms,
                new_bond_ids: new_bonds,
                modified_bond_ids: Vec::new(),
            })
        }
        StructureTarget::Bond(bond_id) => {
            let existing_bond = mol
                .get_bond(bond_id)
                .cloned()
                .ok_or_else(|| format!("Target bond {} not found", bond_id))?;

            let (v0_idx, v1_idx) = prim
                .bonds
                .first()
                .map(|b| (b.0, b.1))
                .unwrap_or((0, 1.min(n.saturating_sub(1))));

            let mut ring_atom_ids = vec![0; n];
            ring_atom_ids[v0_idx] = existing_bond.source;
            ring_atom_ids[v1_idx] = existing_bond.target;

            let mut new_atoms = Vec::with_capacity(n.saturating_sub(2));
            for i in 0..n {
                if i == v0_idx || i == v1_idx {
                    continue;
                }
                let aid = mol.add_atom(Element::C, preview.points[i]);
                copy_tmpl_atom_attrs(mol, aid, i);
                ring_atom_ids[i] = aid;
                new_atoms.push(aid);
            }

            let mut new_bonds = Vec::with_capacity(prim.bonds.len());
            let mut modified_bonds = Vec::new();

            for (b_idx, (i1, i2, btype, dpos)) in prim.bonds.iter().enumerate() {
                let u = ring_atom_ids[*i1];
                let v = ring_atom_ids[*i2];

                // If connecting between the 2 existing atoms, reuse and potentially upgrade the existing bond
                if (u == existing_bond.source && v == existing_bond.target)
                    || (u == existing_bond.target && v == existing_bond.source)
                {
                    if prim.bonds.len() == 1 {
                        // Single-bond tool clicked directly on an existing bond: modify type or cycle double bond side
                        if let Some(b) = mol.get_bond_mut(bond_id) {
                            if b.bond_type == *btype
                                && matches!(
                                    b.bond_type,
                                    BondType::Double
                                        | BondType::BoldDouble
                                        | BondType::DashedDouble
                                )
                            {
                                b.double_position = match b.double_position.as_deref() {
                                    None => Some("Right".to_string()),
                                    Some("Right") => Some("Left".to_string()),
                                    Some("Left") => Some("Center".to_string()),
                                    _ => None,
                                };
                            } else {
                                b.bond_type = *btype;
                                if dpos.is_some() {
                                    b.double_position = dpos.clone();
                                }
                            }
                            modified_bonds.push(bond_id);
                        }
                    } else if *btype == BondType::Double
                        && existing_bond.bond_type == BondType::Single
                    {
                        if let Some(b) = mol.get_bond_mut(bond_id) {
                            b.bond_type = BondType::Double;
                            b.double_position = dpos.clone();
                            modified_bonds.push(bond_id);
                        }
                    }
                    continue;
                }

                let bid = mol.add_bond(u, v, *btype);
                if let Some(b) = mol.get_bond_mut(bid) {
                    b.double_position = dpos.clone();
                    if let Some(sb) = tmpl_opt.and_then(|t| t.molecule.bonds.get(b_idx)) {
                        b.stereo = sb.stereo.clone();
                        b.color = sb.color;
                    }
                }
                new_bonds.push(bid);
            }

            Ok(PlacedStructureResult {
                new_atom_ids: new_atoms,
                new_bond_ids: new_bonds,
                modified_bond_ids: modified_bonds,
            })
        }
        StructureTarget::Atom(atom_id) => {
            let attach_idx = prim.default_attach_idx.unwrap_or(0);
            let mut ring_atom_ids = vec![0; n];
            ring_atom_ids[attach_idx] = atom_id;

            let mut new_atoms = Vec::with_capacity(n.saturating_sub(1));
            for i in 0..n {
                if i == attach_idx {
                    continue;
                }
                let aid = mol.add_atom(Element::C, preview.points[i]);
                copy_tmpl_atom_attrs(mol, aid, i);
                ring_atom_ids[i] = aid;
                new_atoms.push(aid);
            }

            let mut new_bonds = Vec::with_capacity(prim.bonds.len());
            for (b_idx, (i1, i2, btype, dpos)) in prim.bonds.iter().enumerate() {
                let u = ring_atom_ids[*i1];
                let v = ring_atom_ids[*i2];
                let bid = mol.add_bond(u, v, *btype);
                if let Some(b) = mol.get_bond_mut(bid) {
                    b.double_position = dpos.clone();
                    if let Some(sb) = tmpl_opt.and_then(|t| t.molecule.bonds.get(b_idx)) {
                        b.stereo = sb.stereo.clone();
                        b.color = sb.color;
                    }
                }
                new_bonds.push(bid);
            }

            Ok(PlacedStructureResult {
                new_atom_ids: new_atoms,
                new_bond_ids: new_bonds,
                modified_bond_ids: Vec::new(),
            })
        }
        StructureTarget::AtomSubstituent(atom_id) => {
            let attach_idx = prim.default_attach_idx.unwrap_or(0);
            let ring_count = prim.relative_positions.len();
            let mut ring_atom_ids = Vec::with_capacity(ring_count);

            for i in 0..ring_count {
                let aid = mol.add_atom(Element::C, preview.points[i]);
                copy_tmpl_atom_attrs(mol, aid, i);
                ring_atom_ids.push(aid);
            }

            let mut new_bonds = Vec::with_capacity(prim.bonds.len() + 1);
            if let Some(&att_aid) = ring_atom_ids.get(attach_idx) {
                let conn_bid = mol.add_bond(atom_id, att_aid, BondType::Single);
                new_bonds.push(conn_bid);
            }
            for (b_idx, (i1, i2, btype, dpos)) in prim.bonds.iter().enumerate() {
                let u = ring_atom_ids[*i1];
                let v = ring_atom_ids[*i2];
                let bid = mol.add_bond(u, v, *btype);
                if let Some(b) = mol.get_bond_mut(bid) {
                    b.double_position = dpos.clone();
                    if let Some(sb) = tmpl_opt.and_then(|t| t.molecule.bonds.get(b_idx)) {
                        b.stereo = sb.stereo.clone();
                        b.color = sb.color;
                    }
                }
                new_bonds.push(bid);
            }

            Ok(PlacedStructureResult {
                new_atom_ids: ring_atom_ids,
                new_bond_ids: new_bonds,
                modified_bond_ids: Vec::new(),
            })
        }
    }
}
