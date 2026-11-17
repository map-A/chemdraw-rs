use chemdraw_core::atom::Atom;

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum AlignmentMode {
    Left,
    Right,
    Top,
    Bottom,
    CenterX,
    CenterY,
}

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum DistributionMode {
    Horizontal,
    Vertical,
}

/// Align selected atoms geometrically along an axis.
/// Completely decoupled and standalone: takes only atoms and selected IDs.
pub fn align_atoms(atoms: &mut [Atom], selected_ids: &[usize], mode: AlignmentMode) -> bool {
    if selected_ids.len() < 2 {
        return false;
    }

    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    for &id in selected_ids {
        if let Some(atom) = atoms.iter().find(|a| a.id == id) {
            min_x = min_x.min(atom.pos[0]);
            max_x = max_x.max(atom.pos[0]);
            min_y = min_y.min(atom.pos[1]);
            max_y = max_y.max(atom.pos[1]);
        }
    }

    let target_val = match mode {
        AlignmentMode::Left => min_x,
        AlignmentMode::Right => max_x,
        AlignmentMode::Top => min_y,
        AlignmentMode::Bottom => max_y,
        AlignmentMode::CenterX => (min_x + max_x) * 0.5,
        AlignmentMode::CenterY => (min_y + max_y) * 0.5,
    };

    for atom in atoms.iter_mut() {
        if selected_ids.contains(&atom.id) {
            match mode {
                AlignmentMode::Left | AlignmentMode::Right | AlignmentMode::CenterX => {
                    atom.pos[0] = target_val;
                }
                AlignmentMode::Top | AlignmentMode::Bottom | AlignmentMode::CenterY => {
                    atom.pos[1] = target_val;
                }
            }
        }
    }

    true
}

/// Distribute selected atoms evenly along an axis.
pub fn distribute_atoms(atoms: &mut [Atom], selected_ids: &[usize], mode: DistributionMode) -> bool {
    if selected_ids.len() < 3 {
        return false;
    }

    let mut selected_indices: Vec<(usize, f32)> = Vec::new();
    for &id in selected_ids {
        if let Some(atom) = atoms.iter().find(|a| a.id == id) {
            let coord = match mode {
                DistributionMode::Horizontal => atom.pos[0],
                DistributionMode::Vertical => atom.pos[1],
            };
            selected_indices.push((id, coord));
        }
    }

    // Sort atoms by coordinate
    selected_indices.sort_by(|a, b| a.1.partial_cmp(&b.1).unwrap_or(std::cmp::Ordering::Equal));

    let first_coord = selected_indices.first().unwrap().1;
    let last_coord = selected_indices.last().unwrap().1;
    let total_span = last_coord - first_coord;
    let step = total_span / (selected_indices.len() - 1) as f32;

    for (idx, (id, _)) in selected_indices.iter().enumerate() {
        let new_coord = first_coord + (idx as f32) * step;
        if let Some(atom) = atoms.iter_mut().find(|a| a.id == *id) {
            match mode {
                DistributionMode::Horizontal => atom.pos[0] = new_coord,
                DistributionMode::Vertical => atom.pos[1] = new_coord,
            }
        }
    }

    true
}

#[cfg(test)]
mod tests {
    use super::*;
    use chemdraw_core::element::Element;

    #[test]
    fn test_align_left() {
        let mut atoms = vec![
            Atom::new(1, Element::C, [100.0, 50.0]),
            Atom::new(2, Element::C, [150.0, 80.0]),
            Atom::new(3, Element::C, [200.0, 120.0]),
        ];
        align_atoms(&mut atoms, &[1, 2, 3], AlignmentMode::Left);
        assert_eq!(atoms[0].pos[0], 100.0);
        assert_eq!(atoms[1].pos[0], 100.0);
        assert_eq!(atoms[2].pos[0], 100.0);
    }

    #[test]
    fn test_distribute_horizontal() {
        let mut atoms = vec![
            Atom::new(1, Element::C, [0.0, 0.0]),
            Atom::new(2, Element::C, [30.0, 0.0]),
            Atom::new(3, Element::C, [100.0, 0.0]),
        ];
        distribute_atoms(&mut atoms, &[1, 2, 3], DistributionMode::Horizontal);
        assert_eq!(atoms[0].pos[0], 0.0);
        assert_eq!(atoms[1].pos[0], 50.0);
        assert_eq!(atoms[2].pos[0], 100.0);
    }
}
