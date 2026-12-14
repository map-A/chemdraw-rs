use crate::model::{BondType, Element, Molecule};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Atom3D {
    pub id: usize,
    pub element: String,
    pub pos: [f32; 3],   // [x, y, z] in Angstroms
    pub vdw_radius: f32, // Van der Waals radius in Angstroms
    pub color: String,   // Hex color string
    pub is_hydrogen: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Bond3D {
    pub id: usize,
    pub source: usize,
    pub target: usize,
    pub bond_type: String,
    pub order: f32,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Molecule3D {
    pub atoms: Vec<Atom3D>,
    pub bonds: Vec<Bond3D>,
    pub center: [f32; 3],
    pub radius: f32,
    pub formula: String,
    pub mw: f64,
}

/// Standard Van der Waals radius (Angstroms)
pub fn vdw_radius(element: Element) -> f32 {
    match element {
        Element::H => 1.20,
        Element::C => 1.70,
        Element::N => 1.55,
        Element::O => 1.52,
        Element::F => 1.47,
        Element::P => 1.80,
        Element::S => 1.80,
        Element::Cl => 1.75,
        Element::Br => 1.85,
        Element::I => 1.98,
        Element::B => 1.92,
        Element::Si => 2.10,
        _ => 1.70,
    }
}

/// Standard CPK element color
pub fn element_cpk_color(element: Element) -> &'static str {
    match element {
        Element::H => "#f1f5f9",
        Element::C => "#334155",
        Element::N => "#2563eb",
        Element::O => "#dc2626",
        Element::F => "#16a34a",
        Element::P => "#ea580c",
        Element::S => "#ca8a04",
        Element::Cl => "#15803d",
        Element::Br => "#991b1b",
        Element::I => "#7e22ce",
        Element::B => "#db2777",
        Element::Si => "#475569",
        _ => "#64748b",
    }
}

/// Equilibrium bond length in Angstroms
pub fn ideal_bond_length(e1: Element, e2: Element, btype: BondType) -> f32 {
    if e1 == Element::H || e2 == Element::H {
        match if e1 == Element::H { e2 } else { e1 } {
            Element::C => 1.09,
            Element::N => 1.01,
            Element::O => 0.96,
            Element::S => 1.34,
            Element::P => 1.42,
            _ => 1.05,
        }
    } else {
        match btype {
            BondType::Triple => 1.20,
            BondType::Double
            | BondType::DoubleEither
            | BondType::BoldDouble
            | BondType::DashedDouble
            | BondType::DoubleDashed
            | BondType::DoubleOrAromatic => 1.34,
            BondType::Aromatic => 1.40,
            _ => match (e1, e2) {
                (Element::C, Element::C) => 1.54,
                (Element::C, Element::N) | (Element::N, Element::C) => 1.47,
                (Element::C, Element::O) | (Element::O, Element::C) => 1.43,
                (Element::C, Element::S) | (Element::S, Element::C) => 1.82,
                (Element::C, Element::F) | (Element::F, Element::C) => 1.35,
                (Element::C, Element::Cl) | (Element::Cl, Element::C) => 1.77,
                (Element::C, Element::Br) | (Element::Br, Element::C) => 1.94,
                (Element::C, Element::I) | (Element::I, Element::C) => 2.14,
                (Element::N, Element::O) | (Element::O, Element::N) => 1.40,
                (Element::P, Element::O) | (Element::O, Element::P) => 1.63,
                (Element::S, Element::O) | (Element::O, Element::S) => 1.45,
                _ => 1.50,
            },
        }
    }
}

// 3D vector math helpers
#[inline]
fn vec3_sub(a: [f32; 3], b: [f32; 3]) -> [f32; 3] {
    [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
}

#[inline]
fn vec3_add(a: [f32; 3], b: [f32; 3]) -> [f32; 3] {
    [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
}

#[inline]
fn vec3_scale(a: [f32; 3], s: f32) -> [f32; 3] {
    [a[0] * s, a[1] * s, a[2] * s]
}

#[inline]
fn vec3_len(a: [f32; 3]) -> f32 {
    (a[0] * a[0] + a[1] * a[1] + a[2] * a[2]).sqrt().max(1e-6)
}

#[inline]
fn vec3_norm(a: [f32; 3]) -> [f32; 3] {
    let l = vec3_len(a);
    [a[0] / l, a[1] / l, a[2] / l]
}

#[inline]
fn vec3_dot(a: [f32; 3], b: [f32; 3]) -> f32 {
    a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
}

#[inline]
fn vec3_cross(a: [f32; 3], b: [f32; 3]) -> [f32; 3] {
    [
        a[1] * b[2] - a[2] * b[1],
        a[2] * b[0] - a[0] * b[2],
        a[0] * b[1] - a[1] * b[0],
    ]
}

/// Generates optimized 3D coordinates from a 2D molecule using VSEPR rules & distance force field.
pub fn generate_3d_coordinates(mol: &Molecule) -> Result<Molecule3D, String> {
    if mol.atoms.is_empty() {
        return Ok(Molecule3D {
            atoms: Vec::new(),
            bonds: Vec::new(),
            center: [0.0, 0.0, 0.0],
            radius: 0.0,
            formula: String::new(),
            mw: 0.0,
        });
    }

    // 1. Initial 2D to 3D scaling (canvas 40px ~= 1.54 Angstroms -> factor = 1.54 / 40.0)
    let scale_factor = 1.54 / 40.0;
    let mut positions: Vec<[f32; 3]> = Vec::with_capacity(mol.atoms.len() * 2);
    let mut atom_elements: Vec<Element> = Vec::with_capacity(mol.atoms.len() * 2);
    let mut atom_ids: Vec<usize> = Vec::with_capacity(mol.atoms.len() * 2);
    let mut is_h: Vec<bool> = Vec::with_capacity(mol.atoms.len() * 2);

    // Centroid of 2D coordinates
    let avg_x: f32 = mol.atoms.iter().map(|a| a.pos[0]).sum::<f32>() / mol.atoms.len() as f32;
    let avg_y: f32 = mol.atoms.iter().map(|a| a.pos[1]).sum::<f32>() / mol.atoms.len() as f32;

    for (idx, atom) in mol.atoms.iter().enumerate() {
        let x = (atom.pos[0] - avg_x) * scale_factor;
        let y = -(atom.pos[1] - avg_y) * scale_factor; // Invert Y for 3D right-handed system
        // Minor deterministic Z perturbation based on atom index to break planar stagnation
        let z = ((idx as f32 * 1.618).sin()) * 0.25;
        positions.push([x, y, z]);
        atom_elements.push(atom.element_enum());
        atom_ids.push(atom.id);
        is_h.push(false);
    }

    // Graph adjacency
    let mut adj: Vec<Vec<(usize, BondType)>> = vec![Vec::new(); mol.atoms.len()];
    let atom_id_to_idx: std::collections::HashMap<usize, usize> = mol
        .atoms
        .iter()
        .enumerate()
        .map(|(idx, a)| (a.id, idx))
        .collect();

    let mut bonds_3d: Vec<Bond3D> = Vec::new();
    for bond in &mol.bonds {
        if let (Some(&u), Some(&v)) = (
            atom_id_to_idx.get(&bond.source),
            atom_id_to_idx.get(&bond.target),
        ) {
            adj[u].push((v, bond.bond_type));
            adj[v].push((u, bond.bond_type));
            bonds_3d.push(Bond3D {
                id: bond.id,
                source: bond.source,
                target: bond.target,
                bond_type: format!("{:?}", bond.bond_type),
                order: match bond.bond_type {
                    BondType::Quadruple => 4.0,
                    BondType::Triple => 3.0,
                    BondType::Double
                    | BondType::DoubleEither
                    | BondType::BoldDouble
                    | BondType::DashedDouble
                    | BondType::DoubleDashed
                    | BondType::DoubleOrAromatic => 2.0,
                    BondType::Aromatic => 1.5,
                    _ => 1.0,
                },
            });
        }
    }

    // 2. Add 3D implicit hydrogens
    let valence_map = mol.compute_valence_map();
    let mut next_hid = 100_000;
    let mut next_bid = 100_000;

    for (idx, atom) in mol.atoms.iter().enumerate() {
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let num_h = mol.implicit_hydrogens_cached(atom, val);
        if num_h == 0 {
            continue;
        }

        let p_center = positions[idx];
        let neighbors: Vec<[f32; 3]> = adj[idx].iter().map(|&(nbr, _)| positions[nbr]).collect();

        // Compute ideal directions for H placement based on neighbor geometry
        let h_dirs = compute_hydrogen_directions(p_center, &neighbors, num_h as usize);
        let h_bond_len = ideal_bond_length(atom.element_enum(), Element::H, BondType::Single);

        for dir in h_dirs {
            let h_pos = vec3_add(p_center, vec3_scale(dir, h_bond_len));
            let h_idx = positions.len();
            positions.push(h_pos);
            atom_elements.push(Element::H);
            atom_ids.push(next_hid);
            is_h.push(true);

            // Add bond from parent atom to this H
            bonds_3d.push(Bond3D {
                id: next_bid,
                source: atom.id,
                target: next_hid,
                bond_type: "Single".to_string(),
                order: 1.0,
            });

            // Update local adjacency for force field
            adj.push(vec![(idx, BondType::Single)]);
            adj[idx].push((h_idx, BondType::Single));

            next_hid += 1;
            next_bid += 1;
        }
    }

    // 3. Force Field Energy Minimization (Bond stretch + Angle bend + Steric VdW repulsion)
    let n_atoms = positions.len();
    let iterations = 80;
    let step_size = 0.08;

    for _ in 0..iterations {
        let mut forces = vec![[0.0f32; 3]; n_atoms];

        // 3a. Bond stretching force
        for u in 0..n_atoms {
            for &(v, btype) in &adj[u] {
                if u >= v {
                    continue;
                }
                let delta = vec3_sub(positions[v], positions[u]);
                let dist = vec3_len(delta);
                let ideal_len = ideal_bond_length(atom_elements[u], atom_elements[v], btype);
                let diff = dist - ideal_len;
                let k_bond = 12.0; // Spring constant
                let f_mag = k_bond * diff;
                let dir = vec3_norm(delta);
                let f_vec = vec3_scale(dir, f_mag);

                forces[u] = vec3_add(forces[u], f_vec);
                forces[v] = vec3_sub(forces[v], f_vec);
            }
        }

        // 3b. Angle bending force for triplets u - v - w
        for v in 0..n_atoms {
            let nbrs = &adj[v];
            if nbrs.len() < 2 {
                continue;
            }
            // Ideal angle based on hybridization
            let ideal_angle = match nbrs.len() {
                2 => {
                    // Check if sp (triple bond or cumulative double)
                    let has_triple = nbrs.iter().any(|(_, t)| *t == BondType::Triple);
                    if has_triple {
                        std::f32::consts::PI // 180°
                    } else {
                        2.0 * std::f32::consts::PI / 3.0 // 120° (sp2) or 109.5° (sp3 bent)
                    }
                }
                3 => 2.0 * std::f32::consts::PI / 3.0, // 120°
                _ => 1.9106,                           // 109.47° tetrahedral
            };

            for i in 0..nbrs.len() {
                for j in (i + 1)..nbrs.len() {
                    let u = nbrs[i].0;
                    let w = nbrs[j].0;

                    let d1 = vec3_sub(positions[u], positions[v]);
                    let d2 = vec3_sub(positions[w], positions[v]);
                    let r1 = vec3_len(d1);
                    let r2 = vec3_len(d2);
                    let cos_theta = (vec3_dot(d1, d2) / (r1 * r2)).clamp(-0.9999, 0.9999);
                    let theta = cos_theta.acos();

                    let angle_diff = theta - ideal_angle;
                    let k_angle = 6.0;
                    let torque = k_angle * angle_diff;

                    // Repel or attract endpoints u and w
                    let u_to_w = vec3_sub(positions[w], positions[u]);
                    let u_to_w_dir = vec3_norm(u_to_w);
                    let f_ang = vec3_scale(u_to_w_dir, torque);

                    forces[u] = vec3_add(forces[u], f_ang);
                    forces[w] = vec3_sub(forces[w], f_ang);
                }
            }
        }

        // 3c. Steric non-bonded repulsion (Lennard-Jones soft-core)
        for i in 0..n_atoms {
            for j in (i + 1)..n_atoms {
                let is_bonded = adj[i].iter().any(|&(k, _)| k == j);
                if is_bonded {
                    continue;
                }
                let delta = vec3_sub(positions[j], positions[i]);
                let dist = vec3_len(delta);
                let min_dist =
                    vdw_radius(atom_elements[i]) * 0.7 + vdw_radius(atom_elements[j]) * 0.7;

                if dist < min_dist {
                    let overlap = min_dist - dist;
                    let k_repulse = 8.0;
                    let f_rep = vec3_scale(vec3_norm(delta), -k_repulse * overlap);
                    forces[i] = vec3_add(forces[i], f_rep);
                    forces[j] = vec3_sub(forces[j], f_rep);
                }
            }
        }

        // Apply forces with damping
        for i in 0..n_atoms {
            positions[i] = vec3_add(positions[i], vec3_scale(forces[i], step_size));
        }
    }

    // 4. Center molecule at origin (0, 0, 0) and compute radius
    let mut c_x = 0.0f32;
    let mut c_y = 0.0f32;
    let mut c_z = 0.0f32;
    for p in &positions {
        c_x += p[0];
        c_y += p[1];
        c_z += p[2];
    }
    let center = [
        c_x / n_atoms as f32,
        c_y / n_atoms as f32,
        c_z / n_atoms as f32,
    ];

    for p in &mut positions {
        *p = vec3_sub(*p, center);
    }

    let mut max_r = 0.0f32;
    for p in &positions {
        max_r = max_r.max(vec3_len(*p));
    }

    // 5. Construct final 3D atom array
    let atoms_3d: Vec<Atom3D> = positions
        .into_iter()
        .enumerate()
        .map(|(idx, pos)| {
            let elem = atom_elements[idx];
            Atom3D {
                id: atom_ids[idx],
                element: elem.symbol().to_string(),
                pos,
                vdw_radius: vdw_radius(elem),
                color: element_cpk_color(elem).to_string(),
                is_hydrogen: is_h[idx],
            }
        })
        .collect();

    let formula = mol.compute_formula();
    let mw = mol.compute_molecular_weight();

    Ok(Molecule3D {
        atoms: atoms_3d,
        bonds: bonds_3d,
        center: [0.0, 0.0, 0.0],
        radius: max_r + 1.2,
        formula,
        mw,
    })
}

/// Compute unit vectors for placing N implicit hydrogen atoms around a parent atom
fn compute_hydrogen_directions(
    center: [f32; 3],
    neighbors: &[[f32; 3]],
    count: usize,
) -> Vec<[f32; 3]> {
    let mut dirs = Vec::with_capacity(count);

    if neighbors.is_empty() {
        // Isolated single atom (like methane CH4) -> place at tetrahedral vertices
        let v1 = vec3_norm([1.0, 1.0, 1.0]);
        let v2 = vec3_norm([-1.0, -1.0, 1.0]);
        let v3 = vec3_norm([-1.0, 1.0, -1.0]);
        let v4 = vec3_norm([1.0, -1.0, -1.0]);
        let all = [v1, v2, v3, v4];
        for i in 0..count.min(4) {
            dirs.push(all[i]);
        }
        return dirs;
    }

    // Mean direction opposite to neighbors
    let mut sum_nbr = [0.0f32; 3];
    for &nbr in neighbors {
        let v = vec3_norm(vec3_sub(nbr, center));
        sum_nbr = vec3_add(sum_nbr, v);
    }
    let opp_dir = vec3_norm(vec3_scale(sum_nbr, -1.0));

    // Choose perpendicular axis
    let mut perp = vec3_cross(opp_dir, [0.0, 1.0, 0.0]);
    if vec3_len(perp) < 0.1 {
        perp = vec3_cross(opp_dir, [1.0, 0.0, 0.0]);
    }
    perp = vec3_norm(perp);
    let perp2 = vec3_norm(vec3_cross(opp_dir, perp));

    match count {
        1 => {
            dirs.push(opp_dir);
        }
        2 => {
            // Tetrahedral split angle ~109.5° / 2 = 54.75° -> cos ~ 0.577, sin ~ 0.816
            let spread = 0.55;
            dirs.push(vec3_norm(vec3_add(
                vec3_scale(opp_dir, 0.8),
                vec3_scale(perp, spread),
            )));
            dirs.push(vec3_norm(vec3_add(
                vec3_scale(opp_dir, 0.8),
                vec3_scale(perp, -spread),
            )));
        }
        3 => {
            // Umbrella configuration (like -CH3 methyl group)
            for i in 0..3 {
                let angle = (i as f32) * (2.0 * std::f32::consts::PI / 3.0);
                let radial = vec3_add(
                    vec3_scale(perp, angle.cos()),
                    vec3_scale(perp2, angle.sin()),
                );
                dirs.push(vec3_norm(vec3_add(
                    vec3_scale(opp_dir, 0.5),
                    vec3_scale(radial, 0.85),
                )));
            }
        }
        _ => {
            dirs.push(opp_dir);
        }
    }

    dirs
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_generate_3d_ethanol() {
        let mut mol = Molecule::new();
        let c1 = mol.add_atom(Element::C, [100.0, 100.0]);
        let c2 = mol.add_atom(Element::C, [140.0, 100.0]);
        let o = mol.add_atom(Element::O, [170.0, 130.0]);
        mol.add_bond(c1, c2, BondType::Single);
        mol.add_bond(c2, o, BondType::Single);

        let res = generate_3d_coordinates(&mol).expect("3D generation should succeed");
        // C2H6O should have 2 C + 1 O + 6 H = 9 atoms
        assert_eq!(res.atoms.len(), 9);
        assert!(res.radius > 1.0);
        assert_eq!(res.formula, "C2H6O");
    }

    #[test]
    fn test_generate_3d_benzene() {
        let mut mol = Molecule::new();
        for i in 0..6 {
            let angle = (i as f32) * std::f32::consts::PI / 3.0;
            mol.add_atom(
                Element::C,
                [200.0 + 40.0 * angle.cos(), 200.0 + 40.0 * angle.sin()],
            );
        }
        for i in 1..=6 {
            let next = if i == 6 { 1 } else { i + 1 };
            mol.add_bond(
                i,
                next,
                if i % 2 == 1 {
                    BondType::Double
                } else {
                    BondType::Single
                },
            );
        }

        let res = generate_3d_coordinates(&mol).expect("Benzene 3D generation should succeed");
        // 6 Carbons + 6 Hydrogens = 12 atoms
        assert_eq!(res.atoms.len(), 12);
        assert_eq!(res.bonds.len(), 12);
        assert_eq!(res.formula, "C6H6");
    }
}
