//! ChemDraw authentic ring topology and geometry generator.
//! Follows ChemDraw 26 specifications for 10 canonical ring systems,
//! bond length standards (ACS 14.4 pt = ~42 px), and intelligent fusion/spiro attachment.

use crate::model::{BondType, Element, Molecule};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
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
            "cyclopentane" => Some(Self::Cyclopentane),
            "cyclohexane" => Some(Self::Cyclohexane),
            "cycloheptane" => Some(Self::Cycloheptane),
            "cyclooctane" => Some(Self::Cyclooctane),
            "chair" | "chair1" | "chair_cyclohexane1" => Some(Self::Chair1),
            "chair2" | "chair_cyclohexane2" => Some(Self::Chair2),
            "cyclopentadiene" => Some(Self::Cyclopentadiene),
            "benzene" => Some(Self::Benzene),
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

/// Standalone relative coordinate & bond topology representation for a ring.
#[derive(Debug, Clone)]
pub struct RingPrimitive {
    /// Relative coordinates from centroid [dx, dy]
    pub relative_positions: Vec<[f32; 2]>,
    /// Bonds connecting index pairs: (idx_a, idx_b, bond_type, double_position)
    pub bonds: Vec<(usize, usize, BondType, Option<String>)>,
}

/// Generates canonical geometry and bonds for a ChemDraw ring.
/// `bond_length` defaults to ChemDraw standard ~42.0 px.
pub fn generate_canonical_ring(kind: RingToolKind, bond_length: f32) -> RingPrimitive {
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

            // Inversion-symmetric points around centroid (0, 0)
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
            RingPrimitive {
                relative_positions,
                bonds,
            }
        }
        _ => {
            let n = kind.sides();
            let radius = bond_length / (2.0 * (std::f32::consts::PI / n as f32).sin());
            let angle_step = 2.0 * std::f32::consts::PI / n as f32;

            // Authentic ChemDraw Initial Canonical Orientations:
            // - Cyclopropane (3): Apex points East (0 rad), left edge vertical.
            // - Cyclobutane (4): Edges strictly horizontal & vertical.
            // - Cyclopentane (5): Apex points East (0 rad), left edge vertical.
            // - Cyclohexane & Benzene (6): Apices point North (-90 deg) and South (+90 deg), left and right edges strictly vertical.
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
                        // (Edge 4 is the vertical left edge, Edge 0 is top-right, Edge 2 is bottom-right).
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
                        // In ChemDraw Cyclopentadiene: apex (node 0) is saturated CH2.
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

            RingPrimitive {
                relative_positions,
                bonds,
            }
        }
    }
}

/// Target on which the ring tool is applied.
#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", content = "id")]
pub enum RingTarget {
    /// Clicked on blank space at world coordinate
    BlankSpace([f32; 2]),
    /// Clicked on an existing atom (spiro or substituent ring attachment)
    Atom(usize),
    /// Clicked on an existing bond (fused / condensed ring creation)
    Bond(usize),
}

/// Result of ring placement operation.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PlacedRingResult {
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
}

/// Places a ring into a Molecule according to ChemDraw authoritative behavior.
/// Returns the generated/modified atom and bond IDs.
pub fn apply_ring_tool(
    mol: &mut Molecule,
    kind: RingToolKind,
    target: RingTarget,
    bond_length: f32,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<PlacedRingResult, String> {
    let scale = custom_scale.unwrap_or(1.0).max(0.1);
    let prim = generate_canonical_ring(kind, bond_length * scale);

    match target {
        RingTarget::BlankSpace(center) => {
            let rot = custom_rotation.unwrap_or(0.0);
            let cos = rot.cos();
            let sin = rot.sin();

            let mut new_atoms = Vec::with_capacity(prim.relative_positions.len());
            let mut id_map = Vec::with_capacity(prim.relative_positions.len());

            for p in &prim.relative_positions {
                let rx = p[0] * cos - p[1] * sin;
                let ry = p[0] * sin + p[1] * cos;
                let pos = [center[0] + rx, center[1] + ry];
                let aid = mol.add_atom(Element::C, pos);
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

            Ok(PlacedRingResult {
                new_atom_ids: new_atoms,
                new_bond_ids: new_bonds,
                modified_bond_ids: Vec::new(),
            })
        }
        RingTarget::Bond(bond_id) => {
            // ChemDraw Fused Ring (并环/稠环):
            // The existing bond becomes one edge of the new ring.
            // (N - 2) new atoms are added, and (N - 1) new bonds are added.
            let existing_bond = mol
                .get_bond(bond_id)
                .cloned()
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

            // Perpendicular outward normal vector (choose side away from center of existing molecule or standard normal)
            let mut nx = -edge_dy / edge_len;
            let mut ny = edge_dx / edge_len;

            // Compute center of existing connected neighbors to ensure ring faces OUTWARD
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
                // If dot product with vector from avg to mid is negative, flip normal to point away
                let to_mid_x = mid_x - avg_x;
                let to_mid_y = mid_y - avg_y;
                if nx * to_mid_x + ny * to_mid_y < 0.0 {
                    nx = -nx;
                    ny = -ny;
                }
            }

            // Find matching edge in canonical ring
            let n = prim.relative_positions.len();
            // Edge 0->1 in canonical ring
            let p0 = prim.relative_positions[0];
            let p1 = prim.relative_positions[1];
            let canon_dx = p1[0] - p0[0];
            let canon_dy = p1[1] - p0[1];
            let canon_len = (canon_dx * canon_dx + canon_dy * canon_dy).sqrt().max(1.0);

            // Transform remaining (N-2) canonical vertices so that (p0, p1) maps to (a1, a2)
            // Scale and rotate
            let angle_target = edge_dy.atan2(edge_dx);
            let angle_canon = canon_dy.atan2(canon_dx);
            let d_angle = angle_target - angle_canon;

            // Check if normal orientation matches outward normal
            let cos_try = d_angle.cos();
            let sin_try = d_angle.sin();
            let p2 = prim.relative_positions[2 % n];
            let test_vx = (p2[0] - p0[0]) * cos_try - (p2[1] - p0[1]) * sin_try;
            let test_vy = (p2[0] - p0[0]) * sin_try + (p2[1] - p0[1]) * cos_try;

            let (origin, rot, mut ring_atom_ids) = if test_vx * nx + test_vy * ny >= 0.0 {
                // Forward mapping: p0 -> a1, p1 -> a2
                let mut ids = vec![0; n];
                ids[0] = existing_bond.source;
                ids[1] = existing_bond.target;
                (a1, d_angle, ids)
            } else {
                // Reversed mapping across edge: p0 -> a2, p1 -> a1
                let mut ids = vec![0; n];
                ids[0] = existing_bond.target;
                ids[1] = existing_bond.source;
                let rev_angle = (a1[1] - a2[1]).atan2(a1[0] - a2[0]);
                (a2, rev_angle - angle_canon, ids)
            };

            let cos = rot.cos();
            let sin = rot.sin();
            let scale_factor = edge_len / canon_len;
            let mut new_atoms = Vec::new();

            for i in 2..n {
                let p = prim.relative_positions[i];
                let rx = (p[0] - p0[0]) * scale_factor;
                let ry = (p[1] - p0[1]) * scale_factor;
                let tx = rx * cos - ry * sin + origin[0];
                let ty = rx * sin + ry * cos + origin[1];
                let aid = mol.add_atom(Element::C, [tx, ty]);
                ring_atom_ids[i] = aid;
                new_atoms.push(aid);
            }

            // Add bonds between newly formed ring vertices
            let mut new_bonds = Vec::new();
            for (i1, i2, btype, dpos) in &prim.bonds {
                let u = ring_atom_ids[*i1];
                let v = ring_atom_ids[*i2];
                // If this is the fused existing edge, do not add duplicate bond, but allow upgrading to double if Benzene
                if (u == existing_bond.source && v == existing_bond.target)
                    || (u == existing_bond.target && v == existing_bond.source)
                {
                    if kind == RingToolKind::Benzene && existing_bond.bond_type == BondType::Single
                    {
                        if let Some(b) = mol.get_bond_mut(existing_bond.id) {
                            b.bond_type = BondType::Double;
                            b.double_position = dpos.clone();
                        }
                    }
                } else {
                    let bid = mol.add_bond(u, v, *btype);
                    if let Some(b) = mol.get_bond_mut(bid) {
                        b.double_position = dpos.clone();
                    }
                    new_bonds.push(bid);
                }
            }

            Ok(PlacedRingResult {
                new_atom_ids: new_atoms,
                new_bond_ids: new_bonds,
                modified_bond_ids: vec![existing_bond.id],
            })
        }
        RingTarget::Atom(atom_id) => {
            // ChemDraw Spiro / Substituent attachment:
            // The existing atom becomes vertex 0 of the new ring.
            // The ring points outwards along the angle bisector of existing bonds at this atom.
            let atom_pos = mol
                .get_atom(atom_id)
                .ok_or_else(|| format!("Target atom {} not found", atom_id))?
                .pos;

            // Find all connected bonds to determine outward direction
            let mut connected_angles = Vec::new();
            for b in &mol.bonds {
                let other_id = if b.source == atom_id {
                    Some(b.target)
                } else if b.target == atom_id {
                    Some(b.source)
                } else {
                    None
                };
                if let Some(oid) = other_id {
                    if let Some(other_atom) = mol.get_atom(oid) {
                        let dx = other_atom.pos[0] - atom_pos[0];
                        let dy = other_atom.pos[1] - atom_pos[1];
                        connected_angles.push(dy.atan2(dx));
                    }
                }
            }

            let outward_angle = if connected_angles.is_empty() {
                -std::f32::consts::FRAC_PI_2 // Default pointing upwards
            } else if connected_angles.len() == 1 {
                connected_angles[0] + std::f32::consts::PI // Opposite to the single bond
            } else {
                // Average angle negated, pointing outwards
                let mut avg_dx = 0.0;
                let mut avg_dy = 0.0;
                for a in &connected_angles {
                    avg_dx += a.cos();
                    avg_dy += a.sin();
                }
                (-avg_dy).atan2(-avg_dx)
            };

            let n = prim.relative_positions.len();
            // In canonical ring, vertex 0 points from center.
            let v0 = prim.relative_positions[0];
            let v0_angle = v0[1].atan2(v0[0]);
            let rot = outward_angle - (v0_angle + std::f32::consts::PI);
            let cos = rot.cos();
            let sin = rot.sin();

            let mut new_atoms = Vec::with_capacity(n - 1);
            let mut ring_atom_ids = vec![0; n];
            ring_atom_ids[0] = atom_id;

            for i in 1..n {
                let p = prim.relative_positions[i];
                let dx = p[0] - v0[0];
                let dy = p[1] - v0[1];
                let rx = dx * cos - dy * sin;
                let ry = dx * sin + dy * cos;
                let aid = mol.add_atom(Element::C, [atom_pos[0] + rx, atom_pos[1] + ry]);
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

            Ok(PlacedRingResult {
                new_atom_ids: new_atoms,
                new_bond_ids: new_bonds,
                modified_bond_ids: Vec::new(),
            })
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_all_10_rings_generate() {
        let kinds = [
            RingToolKind::Cyclopropane,
            RingToolKind::Cyclobutane,
            RingToolKind::Cyclopentane,
            RingToolKind::Cyclohexane,
            RingToolKind::Cycloheptane,
            RingToolKind::Cyclooctane,
            RingToolKind::Chair1,
            RingToolKind::Chair2,
            RingToolKind::Cyclopentadiene,
            RingToolKind::Benzene,
        ];

        for k in kinds {
            let prim = generate_canonical_ring(k, 42.0);
            assert_eq!(prim.relative_positions.len(), k.sides());
            assert_eq!(prim.bonds.len(), k.sides());
        }
    }

    #[test]
    fn test_blank_space_placement() {
        let mut mol = Molecule::new();
        let res = apply_ring_tool(
            &mut mol,
            RingToolKind::Benzene,
            RingTarget::BlankSpace([100.0, 100.0]),
            42.0,
            None,
            None,
        )
        .unwrap();

        assert_eq!(res.new_atom_ids.len(), 6);
        assert_eq!(res.new_bond_ids.len(), 6);
        assert_eq!(mol.atoms.len(), 6);
        assert_eq!(mol.bonds.len(), 6);
    }

    #[test]
    fn test_fused_ring_placement() {
        let mut mol = Molecule::new();
        // Add initial benzene ring
        apply_ring_tool(
            &mut mol,
            RingToolKind::Benzene,
            RingTarget::BlankSpace([100.0, 100.0]),
            42.0,
            None,
            None,
        )
        .unwrap();

        let bond_to_fuse = mol.bonds[0].id;
        // Fuse a cyclopentane onto this bond
        let res = apply_ring_tool(
            &mut mol,
            RingToolKind::Cyclopentane,
            RingTarget::Bond(bond_to_fuse),
            42.0,
            None,
            None,
        )
        .unwrap();

        // 5-ring fused onto existing bond adds 3 new atoms and 4 new bonds
        assert_eq!(res.new_atom_ids.len(), 3);
        assert_eq!(res.new_bond_ids.len(), 4);
        assert_eq!(mol.atoms.len(), 9);
        assert_eq!(mol.bonds.len(), 10);

        // Verify that every bond in the fused ring has approximately 42.0 px length
        for &bid in &res.new_bond_ids {
            let b = mol.get_bond(bid).unwrap();
            let p1 = mol.get_atom(b.source).unwrap().pos;
            let p2 = mol.get_atom(b.target).unwrap().pos;
            let len = ((p1[0] - p2[0]).powi(2) + (p1[1] - p2[1]).powi(2)).sqrt();
            assert!(
                (len - 42.0).abs() < 1.0,
                "Bond {} length was {} (expected ~42.0)",
                bid,
                len
            );
        }
    }

    #[test]
    fn test_spiro_atom_attachment() {
        let mut mol = Molecule::new();
        let a0 = mol.add_atom(Element::C, [200.0, 242.0]);
        let a1 = mol.add_atom(Element::C, [200.0, 200.0]);
        mol.add_bond(a0, a1, BondType::Single);

        let res = apply_ring_tool(
            &mut mol,
            RingToolKind::Cyclohexane,
            RingTarget::Atom(a1),
            42.0,
            None,
            None,
        )
        .unwrap();

        // 6-ring attached to 1 existing atom adds 5 new atoms and 6 bonds
        assert_eq!(res.new_atom_ids.len(), 5);
        assert_eq!(res.new_bond_ids.len(), 6);
        assert_eq!(mol.atoms.len(), 7);
        assert_eq!(mol.bonds.len(), 7);

        // Every new ring atom must have y < 200.0 (pointing away from a0 at y=242.0)
        for &aid in &res.new_atom_ids {
            let pos = mol.get_atom(aid).unwrap().pos;
            assert!(
                pos[1] < 200.0,
                "Atom {} pos was {:?} (expected y < 200.0 pointing away from a0)",
                aid,
                pos
            );
        }
    }
}
