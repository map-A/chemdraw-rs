//! Ring stamping, fusion, acyclic chains, and bond modification algorithms

use crate::model::{BondType, Molecule};

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum RingKind {
    Cyclopropane,
    Cyclobutane,
    Cyclopentyl,
    Cyclohexane,
    Cycloheptane,
    Cyclooctane,
    Benzene,
    Cyclopentadiene,
    Chair1,
    Chair2,
    BicycloHeptane,
}

impl RingKind {
    pub fn vertex_count(&self) -> usize {
        match self {
            RingKind::Cyclopropane => 3,
            RingKind::Cyclobutane => 4,
            RingKind::Cyclopentyl | RingKind::Cyclopentadiene => 5,
            RingKind::Cyclohexane | RingKind::Benzene | RingKind::Chair1 | RingKind::Chair2 => 6,
            RingKind::Cycloheptane => 7,
            RingKind::Cyclooctane => 8,
            RingKind::BicycloHeptane => 7,
        }
    }
}

pub fn stamp_ring(
    mol: &mut Molecule,
    center: [f32; 2],
    ring: RingKind,
    bond_length: f32,
) -> Vec<usize> {
    match ring {
        RingKind::Chair1 | RingKind::Chair2 => {
            stamp_chair_ring(mol, center, ring == RingKind::Chair2, bond_length)
        }
        RingKind::BicycloHeptane => stamp_bicyclo_heptane(mol, center, bond_length),
        _ => stamp_regular_ring(mol, center, ring, bond_length),
    }
}

fn stamp_regular_ring(
    mol: &mut Molecule,
    center: [f32; 2],
    ring: RingKind,
    bond_length: f32,
) -> Vec<usize> {
    let n = ring.vertex_count();
    let angle_step = 2.0 * std::f32::consts::PI / n as f32;
    let radius = bond_length / (2.0 * (std::f32::consts::PI / n as f32).sin());

    let start_angle = match ring {
        RingKind::Benzene | RingKind::Cyclohexane => {
            -std::f32::consts::FRAC_PI_2 + angle_step * 0.5
        }
        _ => -std::f32::consts::FRAC_PI_2,
    };

    let mut atom_ids = Vec::with_capacity(n);
    for i in 0..n {
        let angle = start_angle + i as f32 * angle_step;
        let x = center[0] + radius * angle.cos();
        let y = center[1] + radius * angle.sin();
        let id = mol.add_atom("C", [x, y]);
        atom_ids.push(id);
    }

    for i in 0..n {
        let next = (i + 1) % n;
        let btype = match ring {
            RingKind::Benzene => {
                if i % 2 == 0 {
                    BondType::Double
                } else {
                    BondType::Single
                }
            }
            RingKind::Cyclopentadiene => {
                if i == 0 || i == 2 {
                    BondType::Double
                } else {
                    BondType::Single
                }
            }
            _ => BondType::Single,
        };
        mol.add_bond(atom_ids[i], atom_ids[next], btype);
    }

    atom_ids
}

fn stamp_chair_ring(
    mol: &mut Molecule,
    center: [f32; 2],
    is_chair2: bool,
    bond_length: f32,
) -> Vec<usize> {
    let dx = bond_length * 0.866;
    let dy = bond_length * 0.5;
    let s = if is_chair2 { -1.0 } else { 1.0 };

    let offsets = [
        [-dx * 1.2, -dy * 0.6 * s],
        [-dx * 0.4, -dy * 1.4 * s],
        [dx * 0.8, -dy * 1.0 * s],
        [dx * 1.2, dy * 0.6 * s],
        [dx * 0.4, dy * 1.4 * s],
        [-dx * 0.8, dy * 1.0 * s],
    ];

    let mut atom_ids = Vec::with_capacity(6);
    for off in offsets {
        let x = center[0] + off[0];
        let y = center[1] + off[1];
        let id = mol.add_atom("C", [x, y]);
        atom_ids.push(id);
    }

    for i in 0..6 {
        let next = (i + 1) % 6;
        mol.add_bond(atom_ids[i], atom_ids[next], BondType::Single);
    }

    atom_ids
}

fn stamp_bicyclo_heptane(mol: &mut Molecule, center: [f32; 2], bond_length: f32) -> Vec<usize> {
    let ring_atoms = stamp_regular_ring(mol, center, RingKind::Cyclohexane, bond_length);
    let (Some(a1), Some(a4)) = (
        mol.atoms.iter().find(|a| a.id == ring_atoms[0]),
        mol.atoms.iter().find(|a| a.id == ring_atoms[3]),
    ) else {
        return ring_atoms;
    };
    let p1 = a1.pos;
    let p4 = a4.pos;
    let bridge_x = (p1[0] + p4[0]) * 0.5;
    let bridge_y = (p1[1] + p4[1]) * 0.5 - bond_length * 0.9;

    let bridge_id = mol.add_atom("C", [bridge_x, bridge_y]);
    mol.add_bond(ring_atoms[0], bridge_id, BondType::Single);
    mol.add_bond(ring_atoms[3], bridge_id, BondType::Single);

    let mut all = ring_atoms;
    all.push(bridge_id);
    all
}

pub fn fuse_ring_to_bond(
    mol: &mut Molecule,
    bond_id: usize,
    ring: RingKind,
    bond_length: f32,
) -> Vec<usize> {
    let bond = match mol.bonds.iter().find(|b| b.id == bond_id) {
        Some(b) => b.clone(),
        None => return Vec::new(),
    };

    let p_src = match mol.atoms.iter().find(|a| a.id == bond.source) {
        Some(a) => a.pos,
        None => return Vec::new(),
    };
    let p_tgt = match mol.atoms.iter().find(|a| a.id == bond.target) {
        Some(a) => a.pos,
        None => return Vec::new(),
    };

    let n = ring.vertex_count();
    let num_new_atoms = n - 2;

    let dx = p_tgt[0] - p_src[0];
    let dy = p_tgt[1] - p_src[1];
    let edge_len = (dx * dx + dy * dy).sqrt().max(1.0);

    let n1 = [-dy / edge_len, dx / edge_len];
    let n2 = [dy / edge_len, -dx / edge_len];

    let mut neighbor_center = [0.0f32, 0.0f32];
    let mut neighbor_count = 0;
    for b in &mol.bonds {
        if b.id == bond_id {
            continue;
        }
        let other_id = if b.source == bond.source || b.source == bond.target {
            Some(b.target)
        } else if b.target == bond.source || b.target == bond.target {
            Some(b.source)
        } else {
            None
        };

        if let Some(oid) = other_id {
            if let Some(other_atom) = mol.atoms.iter().find(|a| a.id == oid) {
                neighbor_center[0] += other_atom.pos[0];
                neighbor_center[1] += other_atom.pos[1];
                neighbor_count += 1;
            }
        }
    }

    let bond_mid = [(p_src[0] + p_tgt[0]) * 0.5, (p_src[1] + p_tgt[1]) * 0.5];
    let normal = if neighbor_count > 0 {
        neighbor_center[0] /= neighbor_count as f32;
        neighbor_center[1] /= neighbor_count as f32;
        let v_in = [
            neighbor_center[0] - bond_mid[0],
            neighbor_center[1] - bond_mid[1],
        ];
        if n1[0] * v_in[0] + n1[1] * v_in[1] > 0.0 {
            n2
        } else {
            n1
        }
    } else {
        n1
    };

    let int_angle = std::f32::consts::PI * (n as f32 - 2.0) / n as f32;
    let turn_angle = std::f32::consts::PI - int_angle;
    let cross = (dx * normal[1] - dy * normal[0]).signum();
    let signed_turn = turn_angle * cross;

    let mut current_pt = p_tgt;
    let mut current_angle = dy.atan2(dx) + signed_turn;
    let eff_len = if bond_length > 0.0 {
        bond_length
    } else {
        edge_len
    };

    let mut new_atom_ids = Vec::with_capacity(num_new_atoms);
    for _ in 0..num_new_atoms {
        let x = current_pt[0] + eff_len * current_angle.cos();
        let y = current_pt[1] + eff_len * current_angle.sin();
        let new_id = mol.add_atom("C", [x, y]);
        new_atom_ids.push(new_id);
        current_pt = [x, y];
        current_angle += signed_turn;
    }

    if !new_atom_ids.is_empty() {
        mol.add_bond(bond.target, new_atom_ids[0], BondType::Single);
        for i in 0..new_atom_ids.len() - 1 {
            let btype = match ring {
                RingKind::Benzene => {
                    if i % 2 == 0 {
                        BondType::Double
                    } else {
                        BondType::Single
                    }
                }
                RingKind::Cyclopentadiene => {
                    if i == 0 {
                        BondType::Double
                    } else {
                        BondType::Single
                    }
                }
                _ => BondType::Single,
            };
            mol.add_bond(new_atom_ids[i], new_atom_ids[i + 1], btype);
        }
        let last_btype = match ring {
            RingKind::Benzene => {
                if bond.bond_type == BondType::Single {
                    BondType::Double
                } else {
                    BondType::Single
                }
            }
            _ => BondType::Single,
        };
        if let Some(&last_id) = new_atom_ids.last() {
            mol.add_bond(last_id, bond.source, last_btype);
        }
    }

    new_atom_ids
}

pub fn fuse_ring_to_atom(
    mol: &mut Molecule,
    atom_id: usize,
    ring: RingKind,
    bond_length: f32,
) -> Vec<usize> {
    let p_atom = match mol.atoms.iter().find(|a| a.id == atom_id) {
        Some(a) => a.pos,
        None => return Vec::new(),
    };

    let mut angles = Vec::new();
    for b in &mol.bonds {
        if b.source == atom_id {
            if let Some(other) = mol.atoms.iter().find(|a| a.id == b.target) {
                angles.push((other.pos[1] - p_atom[1]).atan2(other.pos[0] - p_atom[0]));
            }
        } else if b.target == atom_id {
            if let Some(other) = mol.atoms.iter().find(|a| a.id == b.source) {
                angles.push((other.pos[1] - p_atom[1]).atan2(other.pos[0] - p_atom[0]));
            }
        }
    }

    let outward_angle = if angles.is_empty() {
        0.0f32
    } else {
        let mut sum_x = 0.0f32;
        let mut sum_y = 0.0f32;
        for a in angles {
            sum_x += a.cos();
            sum_y += a.sin();
        }
        (-sum_y).atan2(-sum_x)
    };

    let n = ring.vertex_count();
    let num_new_atoms = n - 1;
    let angle_step = 2.0 * std::f32::consts::PI / n as f32;
    let radius = bond_length / (2.0 * (std::f32::consts::PI / n as f32).sin());

    let center = [
        p_atom[0] + radius * outward_angle.cos(),
        p_atom[1] + radius * outward_angle.sin(),
    ];

    let start_angle = outward_angle + std::f32::consts::PI;
    let mut new_atom_ids = Vec::with_capacity(num_new_atoms);

    for i in 1..n {
        let ang = start_angle + i as f32 * angle_step;
        let x = center[0] + radius * ang.cos();
        let y = center[1] + radius * ang.sin();
        let id = mol.add_atom("C", [x, y]);
        new_atom_ids.push(id);
    }

    if !new_atom_ids.is_empty() {
        mol.add_bond(atom_id, new_atom_ids[0], BondType::Single);
        for i in 0..new_atom_ids.len() - 1 {
            mol.add_bond(new_atom_ids[i], new_atom_ids[i + 1], BondType::Single);
        }
        if let Some(&last_id) = new_atom_ids.last() {
            mol.add_bond(last_id, atom_id, BondType::Single);
        }
    }

    new_atom_ids
}

pub fn generate_acyclic_chain(
    mol: &mut Molecule,
    start_pos: [f32; 2],
    end_pos: [f32; 2],
    start_atom_id: Option<usize>,
    bond_length: f32,
) -> Vec<usize> {
    let dx = end_pos[0] - start_pos[0];
    let dy = end_pos[1] - start_pos[1];
    let dist = (dx * dx + dy * dy).sqrt();

    let eff_len = if bond_length > 0.0 { bond_length } else { 14.4 };
    let num_segments = (dist / eff_len).round().max(1.0) as usize;
    let total_carbons = num_segments + 1;

    let main_angle = dy.atan2(dx);
    let zigzag_half_angle = std::f32::consts::PI / 6.0;

    let mut atom_ids = Vec::with_capacity(total_carbons);
    let mut current_pos = start_pos;

    let first_id = match start_atom_id {
        Some(id) => id,
        None => mol.add_atom("C", start_pos),
    };
    atom_ids.push(first_id);

    for i in 1..total_carbons {
        let sign = if i % 2 == 1 { 1.0 } else { -1.0 };
        let seg_angle = main_angle + sign * zigzag_half_angle;
        let next_pos = [
            current_pos[0] + eff_len * seg_angle.cos(),
            current_pos[1] + eff_len * seg_angle.sin(),
        ];
        let id = mol.add_atom("C", next_pos);
        mol.add_bond(atom_ids[i - 1], id, BondType::Single);
        atom_ids.push(id);
        current_pos = next_pos;
    }

    atom_ids
}

pub fn modify_or_cycle_bond(
    mol: &mut Molecule,
    bond_id: usize,
    desired_type: Option<BondType>,
) -> Option<BondType> {
    if let Some(bond) = mol.bonds.iter_mut().find(|b| b.id == bond_id) {
        let next_type = if let Some(dt) = desired_type {
            if bond.bond_type == dt {
                match dt {
                    BondType::Single => BondType::Double,
                    BondType::Double => BondType::Triple,
                    BondType::Triple => BondType::Single,
                    BondType::Wedge => BondType::Hash,
                    BondType::Hash => BondType::Wedge,
                    BondType::Bold => BondType::Single,
                    _ => dt,
                }
            } else {
                dt
            }
        } else {
            match bond.bond_type {
                BondType::Single => BondType::Double,
                BondType::Double => BondType::Triple,
                BondType::Triple => BondType::Single,
                BondType::Wedge => BondType::Hash,
                BondType::Hash => BondType::Wedge,
                _ => BondType::Single,
            }
        };
        bond.bond_type = next_type;
        Some(next_type)
    } else {
        None
    }
}

pub fn apply_atom_charge(mol: &mut Molecule, atom_id: usize, charge_delta: i8) -> Option<i8> {
    if let Some(atom) = mol.atoms.iter_mut().find(|a| a.id == atom_id) {
        atom.charge += charge_delta;
        Some(atom.charge)
    } else {
        None
    }
}
