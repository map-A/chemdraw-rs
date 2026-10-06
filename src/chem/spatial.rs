use crate::chem::atom::Atom;
use crate::chem::bond::Bond;
use std::collections::HashMap;

/// 2D Spatial Hash Grid for high-throughput O(1) hit testing and proximity queries.
/// Replaces O(N) linear scans when interacting with large-scale molecular layouts.
pub struct SpatialGrid2D {
    cell_size: f32,
    atom_cells: HashMap<(i32, i32), Vec<usize>>,
    bond_cells: HashMap<(i32, i32), Vec<usize>>,
}

impl SpatialGrid2D {
    pub fn new(cell_size: f32) -> Self {
        Self {
            cell_size: cell_size.max(10.0),
            atom_cells: HashMap::new(),
            bond_cells: HashMap::new(),
        }
    }

    #[inline]
    fn to_cell(&self, pos: [f32; 2]) -> (i32, i32) {
        (
            (pos[0] / self.cell_size).floor() as i32,
            (pos[1] / self.cell_size).floor() as i32,
        )
    }

    /// Build spatial hash index from molecule atoms and bonds in O(N + B)
    pub fn build(atoms: &[Atom], bonds: &[Bond], cell_size: f32) -> Self {
        let mut index = Self::new(cell_size);

        for atom in atoms {
            let cell = index.to_cell(atom.pos);
            index.atom_cells.entry(cell).or_default().push(atom.id);
        }

        // Create quick atom lookup table for bond positions
        let atom_pos_map: HashMap<usize, [f32; 2]> = atoms.iter().map(|a| (a.id, a.pos)).collect();

        for bond in bonds {
            if let (Some(&p1), Some(&p2)) = (atom_pos_map.get(&bond.source), atom_pos_map.get(&bond.target)) {
                let c1 = index.to_cell(p1);
                let c2 = index.to_cell(p2);
                let min_x = c1.0.min(c2.0);
                let max_x = c1.0.max(c2.0);
                let min_y = c1.1.min(c2.1);
                let max_y = c1.1.max(c2.1);

                for x in min_x..=max_x {
                    for y in min_y..=max_y {
                        index.bond_cells.entry((x, y)).or_default().push(bond.id);
                    }
                }
            }
        }

        index
    }

    /// Query nearest atom within radius in O(1) expected time
    pub fn find_atom_at(&self, pos: [f32; 2], radius: f32, atoms: &[Atom]) -> Option<usize> {
        let r_sq = radius * radius;
        let min_cell = self.to_cell([pos[0] - radius, pos[1] - radius]);
        let max_cell = self.to_cell([pos[0] + radius, pos[1] + radius]);

        let mut closest_id = None;
        let mut closest_d_sq = r_sq;

        for cx in min_cell.0..=max_cell.0 {
            for cy in min_cell.1..=max_cell.1 {
                if let Some(ids) = self.atom_cells.get(&(cx, cy)) {
                    for &id in ids {
                        let atom = if id < atoms.len() && atoms[id].id == id {
                            Some(&atoms[id])
                        } else if id > 0 && id - 1 < atoms.len() && atoms[id - 1].id == id {
                            Some(&atoms[id - 1])
                        } else {
                            atoms.iter().find(|a| a.id == id)
                        };
                        if let Some(atom) = atom {
                            let dx = atom.pos[0] - pos[0];
                            let dy = atom.pos[1] - pos[1];
                            let d_sq = dx * dx + dy * dy;
                            if d_sq <= closest_d_sq {
                                closest_d_sq = d_sq;
                                closest_id = Some(id);
                            }
                        }
                    }
                }
            }
        }

        closest_id
    }

    /// Query nearest bond within threshold in O(1) expected time
    pub fn find_bond_at(
        &self,
        pos: [f32; 2],
        threshold: f32,
        bonds: &[Bond],
        get_atom_pos: impl Fn(usize) -> Option<[f32; 2]>,
    ) -> Option<usize> {
        let cell = self.to_cell(pos);
        let mut closest_id = None;
        let mut closest_dist = threshold;

        for cx in (cell.0 - 1)..=(cell.0 + 1) {
            for cy in (cell.1 - 1)..=(cell.1 + 1) {
                if let Some(ids) = self.bond_cells.get(&(cx, cy)) {
                    for &id in ids {
                        let bond = if id < bonds.len() && bonds[id].id == id {
                            Some(&bonds[id])
                        } else if id > 0 && id - 1 < bonds.len() && bonds[id - 1].id == id {
                            Some(&bonds[id - 1])
                        } else {
                            bonds.iter().find(|b| b.id == id)
                        };
                        if let Some(bond) = bond {
                            if let (Some(p1), Some(p2)) = (get_atom_pos(bond.source), get_atom_pos(bond.target)) {
                                let dist = dist_to_segment(pos, p1, p2);
                                if dist <= closest_dist {
                                    closest_dist = dist;
                                    closest_id = Some(id);
                                }
                            }
                        }
                    }
                }
            }
        }

        closest_id
    }
}

fn dist_to_segment(p: [f32; 2], a: [f32; 2], b: [f32; 2]) -> f32 {
    let dx = b[0] - a[0];
    let dy = b[1] - a[1];
    let len_sq = dx * dx + dy * dy;

    if len_sq < 1e-6 {
        let ex = p[0] - a[0];
        let ey = p[1] - a[1];
        return (ex * ex + ey * ey).sqrt();
    }

    let t = ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len_sq;
    let t_clamped = t.clamp(0.0, 1.0);

    let proj_x = a[0] + t_clamped * dx;
    let proj_y = a[1] + t_clamped * dy;

    let ex = p[0] - proj_x;
    let ey = p[1] - proj_y;
    (ex * ex + ey * ey).sqrt()
}
