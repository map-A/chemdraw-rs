use chemdraw_core::molecule::Molecule;
use std::collections::HashMap;

/// Force-directed 2D structure cleanup algorithm.
/// Untangles overlapping atoms, regularizes bond lengths to standard length,
/// and equalizes bond angles without requiring external C++ libraries.
pub fn clean_up_structure(mol: &mut Molecule, target_bond_len: f32, iterations: usize) -> bool {
    if mol.atoms.len() < 2 {
        return false;
    }

    let k_spring = 0.25;
    let k_repulsion = 1500.0;
    let damping = 0.85;

    // Map atom id to index
    let id_to_idx: HashMap<usize, usize> = mol
        .atoms
        .iter()
        .enumerate()
        .map(|(idx, a)| (a.id, idx))
        .collect();

    let n = mol.atoms.len();
    let mut positions: Vec<[f32; 2]> = mol.atoms.iter().map(|a| a.pos).collect();
    let mut velocities: Vec<[f32; 2]> = vec![[0.0, 0.0]; n];

    // Build adjacency set for non-bonded repulsion filtering
    let mut bonded_pairs: Vec<(usize, usize)> = Vec::with_capacity(mol.bonds.len());
    for b in &mol.bonds {
        if let (Some(&i), Some(&j)) = (id_to_idx.get(&b.source), id_to_idx.get(&b.target)) {
            bonded_pairs.push((i, j));
        }
    }

    for _ in 0..iterations {
        let mut forces: Vec<[f32; 2]> = vec![[0.0, 0.0]; n];

        // 1. Bond Spring Forces (Hooke's Law)
        for &(i, j) in &bonded_pairs {
            let dx = positions[j][0] - positions[i][0];
            let dy = positions[j][1] - positions[i][1];
            let dist = (dx * dx + dy * dy).sqrt().max(1.0);
            let delta = dist - target_bond_len;
            let force = k_spring * delta;
            let fx = (dx / dist) * force;
            let fy = (dy / dist) * force;

            forces[i][0] += fx;
            forces[i][1] += fy;
            forces[j][0] -= fx;
            forces[j][1] -= fy;
        }

        // 2. Non-bonded Repulsion Forces (Coulomb-like 1/r^2)
        for i in 0..n {
            for j in (i + 1)..n {
                let dx = positions[j][0] - positions[i][0];
                let dy = positions[j][1] - positions[i][1];
                let dist_sq = dx * dx + dy * dy;
                let dist = dist_sq.sqrt().max(2.0);

                if dist < target_bond_len * 2.5 {
                    let rep_force = k_repulsion / (dist_sq.max(10.0));
                    let fx = (dx / dist) * rep_force;
                    let fy = (dy / dist) * rep_force;

                    forces[i][0] -= fx;
                    forces[i][1] -= fy;
                    forces[j][0] += fx;
                    forces[j][1] += fy;
                }
            }
        }

        // 3. Integration Step
        for i in 0..n {
            velocities[i][0] = (velocities[i][0] + forces[i][0] * 0.1) * damping;
            velocities[i][1] = (velocities[i][1] + forces[i][1] * 0.1) * damping;

            // Clamp max velocity to prevent numerical explosion
            let speed = (velocities[i][0] * velocities[i][0] + velocities[i][1] * velocities[i][1]).sqrt();
            let max_speed = 15.0;
            if speed > max_speed {
                velocities[i][0] = (velocities[i][0] / speed) * max_speed;
                velocities[i][1] = (velocities[i][1] / speed) * max_speed;
            }

            positions[i][0] += velocities[i][0];
            positions[i][1] += velocities[i][1];
        }
    }

    // Apply new positions back to molecule
    for (i, atom) in mol.atoms.iter_mut().enumerate() {
        atom.pos = positions[i];
    }

    true
}

#[cfg(test)]
mod tests {
    use super::*;
    use chemdraw_core::{BondType, Element};

    #[test]
    fn test_clean_up_stretched_bond() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::C, [200.0, 0.0]); // Overly stretched bond (200px vs target 45px)
        mol.add_bond(a1, a2, BondType::Single);

        clean_up_structure(&mut mol, 45.0, 80);

        let dx = mol.atoms[1].pos[0] - mol.atoms[0].pos[0];
        let dy = mol.atoms[1].pos[1] - mol.atoms[0].pos[1];
        let final_dist = (dx * dx + dy * dy).sqrt();

        // Should have relaxed close to 45px
        assert!((final_dist - 45.0).abs() < 10.0, "Expected close to 45.0, got {}", final_dist);
    }
}
