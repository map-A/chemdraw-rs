pub use chemdraw_bridge::{align_atoms, distribute_atoms, AlignmentMode, DistributionMode};

#[cfg(test)]
mod tests {
    use super::*;
    use chemdraw_bridge::{Atom, Element};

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
