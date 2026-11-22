//! Intelligent assembly and target-aware placement engine.
//! Handles BlankSpace placement, Fused Ring (并环) on Bonds, and Spiro / Branch (螺环/接枝) on Atoms.
//! Guarantees that preview geometry and committed geometry are 100% mathematically and visually identical.

use super::canonical::{
    generate_canonical_chain, generate_canonical_ring, ChainToolKind, RingToolKind,
    StructurePrimitive,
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
    /// Clicked/hovered on an existing atom (spiro or substituent ring/chain attachment)
    Atom(usize),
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
}

/// Result of structure placement operation on a molecule.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PlacedStructureResult {
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
}

/// Resolves a tool identifier into its canonical StructurePrimitive.
pub fn resolve_structure_primitive(tool_id: &str, bond_length: f32) -> Result<StructurePrimitive, String> {
    if let Some(rkind) = RingToolKind::from_str_id(tool_id) {
        return Ok(generate_canonical_ring(rkind, bond_length));
    }
    if let Some(ckind) = ChainToolKind::from_str_id(tool_id) {
        return Ok(generate_canonical_chain(ckind, 6, bond_length));
    }
    if let Some(stripped) = tool_id.strip_prefix("chain_") {
        if let Ok(count) = stripped.parse::<usize>() {
            return Ok(generate_canonical_chain(ChainToolKind::Acyclic, count.max(2), bond_length));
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

            let n = prim.relative_positions.len();
            let p0 = prim.relative_positions[0];
            let p1 = prim.relative_positions[1];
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
            // Find reference vertex p2's perpendicular offset sign in canonical space:
            let p2 = prim.relative_positions[2 % n];
            let beta2 = (p2[0] - p0[0]) * m_x + (p2[1] - p0[1]) * m_y;
            let s = if beta2.abs() > 1e-4 { beta2.signum() } else { 1.0 };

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
            })
        }
        StructureTarget::Atom(atom_id) => {
            let target_atom = mol
                .get_atom(atom_id)
                .ok_or_else(|| format!("Target atom {} not found", atom_id))?;
            let atom_pos = target_atom.pos;

            let mut connected_angles = Vec::new();
            for b in &mol.bonds {
                if b.source == atom_id {
                    if let Some(other) = mol.get_atom(b.target) {
                        connected_angles.push((other.pos[1] - atom_pos[1]).atan2(other.pos[0] - atom_pos[0]));
                    }
                } else if b.target == atom_id {
                    if let Some(other) = mol.get_atom(b.source) {
                        connected_angles.push((other.pos[1] - atom_pos[1]).atan2(other.pos[0] - atom_pos[0]));
                    }
                }
            }

            let outward_angle = if connected_angles.is_empty() {
                -std::f32::consts::FRAC_PI_2
            } else if connected_angles.len() == 1 {
                connected_angles[0] + std::f32::consts::PI
            } else {
                let mut avg_dx = 0.0;
                let mut avg_dy = 0.0;
                for a in &connected_angles {
                    avg_dx += a.cos();
                    avg_dy += a.sin();
                }
                (-avg_dy).atan2(-avg_dx)
            };

            let attach_idx = prim.default_attach_idx.unwrap_or(0);
            let v_att = prim.relative_positions[attach_idx];
            let v_att_angle = v_att[1].atan2(v_att[0]);
            let rot = outward_angle - (v_att_angle + std::f32::consts::PI);
            let cos = rot.cos();
            let sin = rot.sin();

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
                is_spiro: true,
                target_id: Some(atom_id),
            })
        }
    }
}

/// Authoritatively applies a structure or ring tool onto a Molecule.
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
    let n = preview.points.len();

    match target {
        StructureTarget::BlankSpace(_) => {
            let mut new_atoms = Vec::with_capacity(n);
            let mut id_map = Vec::with_capacity(n);

            for pt in &preview.points {
                let aid = mol.add_atom(Element::C, *pt);
                new_atoms.push(aid);
                id_map.push(aid);
            }

            let mut new_bonds = Vec::with_capacity(prim.bonds.len());
            for (i1, i2, btype, dpos) in &prim.bonds {
                let a1 = id_map[*i1];
                let a2 = id_map[*i2];
                let bid = mol.add_bond(a1, a2, *btype);
                if let Some(b) = mol.get_bond_mut(bid) {
                    b.double_position = dpos.clone();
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

            let mut ring_atom_ids = vec![0; n];
            // Vertices 0 and 1 map to the existing bond atoms
            ring_atom_ids[0] = existing_bond.source;
            ring_atom_ids[1] = existing_bond.target;

            let mut new_atoms = Vec::with_capacity(n.saturating_sub(2));
            for i in 2..n {
                let aid = mol.add_atom(Element::C, preview.points[i]);
                ring_atom_ids[i] = aid;
                new_atoms.push(aid);
            }

            let mut new_bonds = Vec::with_capacity(prim.bonds.len());
            let mut modified_bonds = Vec::new();

            for (i1, i2, btype, dpos) in &prim.bonds {
                let u = ring_atom_ids[*i1];
                let v = ring_atom_ids[*i2];

                // If connecting between the 2 existing atoms, reuse and potentially upgrade the existing bond
                if (u == existing_bond.source && v == existing_bond.target)
                    || (u == existing_bond.target && v == existing_bond.source)
                {
                    if *btype == BondType::Double && existing_bond.bond_type == BondType::Single {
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
                ring_atom_ids[i] = aid;
                new_atoms.push(aid);
            }

            let mut new_bonds = Vec::with_capacity(prim.bonds.len());
            for (i1, i2, btype, dpos) in &prim.bonds {
                let u = ring_atom_ids[*i1];
                let v = ring_atom_ids[*i2];
                let bid = mol.add_bond(u, v, *btype);
                if let Some(b) = mol.get_bond_mut(bid) {
                    b.double_position = dpos.clone();
                }
                new_bonds.push(bid);
            }

            Ok(PlacedStructureResult {
                new_atom_ids: new_atoms,
                new_bond_ids: new_bonds,
                modified_bond_ids: Vec::new(),
            })
        }
    }
}
