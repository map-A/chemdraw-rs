pub mod canonical;
pub mod templates;
pub mod assembly;

pub use canonical::{
    generate_canonical_chain, generate_canonical_ring, ChainToolKind, RingPrimitive, RingToolKind,
    StructurePrimitive,
};
pub use templates::{
    get_template_primitive, list_template_categories, TemplateSummary,
};
pub use assembly::{
    apply_structure_to_molecule, calculate_optimal_sprout_angle, compute_structure_preview,
    generate_bond, generate_bond_with_options, generate_structure, place_structure_fragment, resolve_structure_primitive,
    PlacedStructureResult, StructureFragment, StructurePreviewDto, StructureTarget,
};

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::{Element, Molecule};

    #[test]
    fn test_canonical_rings_and_chains() {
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

        let acyclic = generate_canonical_chain(ChainToolKind::Acyclic, 8, 42.0);
        assert_eq!(acyclic.relative_positions.len(), 8);
        assert_eq!(acyclic.bonds.len(), 7);

        let snaking = generate_canonical_chain(ChainToolKind::Snaking, 12, 42.0);
        assert_eq!(snaking.relative_positions.len(), 12);
        assert_eq!(snaking.bonds.len(), 11);
    }

    #[test]
    fn test_preview_matches_placed_geometry_on_blank_space() {
        let mol = Molecule::new();
        let target = StructureTarget::BlankSpace([250.0, 300.0]);
        let preview = compute_structure_preview(&mol, "ring_benzene", target, 42.0, Some(0.5), Some(1.2)).unwrap();
        assert_eq!(preview.points.len(), 6);
        assert_eq!(preview.bonds.len(), 6);
        assert!(!preview.is_fused);
        assert!(!preview.is_spiro);

        let mut mol_placed = Molecule::new();
        let placed = apply_structure_to_molecule(&mut mol_placed, "ring_benzene", target, 42.0, Some(0.5), Some(1.2)).unwrap();
        assert_eq!(placed.new_atom_ids.len(), 6);
        assert_eq!(placed.new_bond_ids.len(), 6);

        // Verify that placed atom coordinates are 100% equal to preview points
        for (i, &aid) in placed.new_atom_ids.iter().enumerate() {
            let atom = mol_placed.get_atom(aid).unwrap();
            let pt = preview.points[i];
            assert!((atom.pos[0] - pt[0]).abs() < 1e-4);
            assert!((atom.pos[1] - pt[1]).abs() < 1e-4);
        }

        // Verify anchor atom (atom 0) is positioned exactly at the target anchor coordinate [250.0, 300.0]
        let anchor_atom = mol_placed.get_atom(placed.new_atom_ids[0]).unwrap();
        assert!((anchor_atom.pos[0] - 250.0).abs() < 1e-4);
        assert!((anchor_atom.pos[1] - 300.0).abs() < 1e-4);
    }

    #[test]
    fn test_preview_matches_placed_geometry_on_fused_bond() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [100.0, 100.0]);
        let a2 = mol.add_atom(Element::C, [100.0, 142.0]);
        let bid = mol.add_bond(a1, a2, crate::model::BondType::Single);

        let target = StructureTarget::Bond(bid);
        let preview = compute_structure_preview(&mol, "ring_cyclopentane", target, 42.0, None, None).unwrap();
        assert_eq!(preview.points.len(), 5);
        assert!(preview.is_fused);
        assert_eq!(preview.target_id, Some(bid));

        let placed = apply_structure_to_molecule(&mut mol, "ring_cyclopentane", target, 42.0, None, None).unwrap();
        // 5-ring fused adds 3 new atoms (points[2..5])
        assert_eq!(placed.new_atom_ids.len(), 3);
        assert_eq!(placed.new_bond_ids.len(), 4);

        for (i, &aid) in placed.new_atom_ids.iter().enumerate() {
            let atom = mol.get_atom(aid).unwrap();
            let pt = preview.points[i + 2];
            assert!((atom.pos[0] - pt[0]).abs() < 1e-4);
            assert!((atom.pos[1] - pt[1]).abs() < 1e-4);
        }
    }

    #[test]
    fn test_preview_matches_placed_geometry_on_spiro_atom() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [200.0, 200.0]);
        let a2 = mol.add_atom(Element::C, [200.0, 242.0]);
        mol.add_bond(a1, a2, crate::model::BondType::Single);

        let target = StructureTarget::Atom(a1);
        let preview = compute_structure_preview(&mol, "ring_cyclohexane", target, 42.0, None, None).unwrap();
        assert_eq!(preview.points.len(), 6);
        assert!(preview.is_spiro);
        assert_eq!(preview.target_id, Some(a1));

        let placed = apply_structure_to_molecule(&mut mol, "ring_cyclohexane", target, 42.0, None, None).unwrap();
        assert_eq!(placed.new_atom_ids.len(), 5);
        assert_eq!(placed.new_bond_ids.len(), 6);

        for (i, &aid) in placed.new_atom_ids.iter().enumerate() {
            let atom = mol.get_atom(aid).unwrap();
            let pt = preview.points[i + 1];
            assert!((atom.pos[0] - pt[0]).abs() < 1e-4);
            assert!((atom.pos[1] - pt[1]).abs() < 1e-4);
        }
    }

    #[test]
    fn test_templates_support() {
        let mut mol = Molecule::new();
        let target = StructureTarget::BlankSpace([300.0, 300.0]);
        let placed = apply_structure_to_molecule(&mut mol, "adamantane", target, 42.0, None, None).unwrap();
        assert_eq!(placed.new_atom_ids.len(), 10);
        assert_eq!(placed.new_bond_ids.len(), 12);
    }

    #[test]
    fn test_bold_and_wedged_bonds_support() {
        let mut mol = Molecule::new();
        let target = StructureTarget::BlankSpace([100.0, 100.0]);
        let placed_bold = apply_structure_to_molecule(&mut mol, "bond_bold", target, 42.0, None, None).unwrap();
        assert_eq!(placed_bold.new_atom_ids.len(), 2);
        assert_eq!(placed_bold.new_bond_ids.len(), 1);
        assert_eq!(mol.get_bond(placed_bold.new_bond_ids[0]).unwrap().bond_type, crate::model::BondType::Bold);

        let placed_wedge = apply_structure_to_molecule(&mut mol, "bond_wedged", target, 42.0, None, None).unwrap();
        assert_eq!(placed_wedge.new_atom_ids.len(), 2);
        assert_eq!(placed_wedge.new_bond_ids.len(), 1);
        assert_eq!(mol.get_bond(placed_wedge.new_bond_ids[0]).unwrap().bond_type, crate::model::BondType::Wedge);

        let frag_rev = generate_bond_with_options("wedge", 42.0, true);
        assert_eq!(frag_rev.bonds[0].0, 1);
        assert_eq!(frag_rev.bonds[0].1, 0);
        assert_eq!(frag_rev.bonds[0].2, crate::model::BondType::Wedge);
    }

    #[test]
    fn test_hollow_wedged_and_wavy_bonds_support() {
        let mut mol = Molecule::new();
        let target = StructureTarget::BlankSpace([100.0, 100.0]);
        let placed_hw = apply_structure_to_molecule(&mut mol, "bond_hollow_wedge", target, 42.0, None, None).unwrap();
        assert_eq!(placed_hw.new_atom_ids.len(), 2);
        assert_eq!(placed_hw.new_bond_ids.len(), 1);
        assert_eq!(mol.get_bond(placed_hw.new_bond_ids[0]).unwrap().bond_type, crate::model::BondType::HollowWedge);

        let placed_wavy = apply_structure_to_molecule(&mut mol, "bond_wavy", target, 42.0, None, None).unwrap();
        assert_eq!(placed_wavy.new_atom_ids.len(), 2);
        assert_eq!(placed_wavy.new_bond_ids.len(), 1);
        assert_eq!(mol.get_bond(placed_wavy.new_bond_ids[0]).unwrap().bond_type, crate::model::BondType::Wavy);

        let frag_rev = generate_bond_with_options("hollow_wedge", 42.0, true);
        assert_eq!(frag_rev.bonds[0].0, 1);
        assert_eq!(frag_rev.bonds[0].1, 0);
        assert_eq!(frag_rev.bonds[0].2, crate::model::BondType::HollowWedge);
    }
}
