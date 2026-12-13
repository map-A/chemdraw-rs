pub mod assembly;
pub mod canonical;
pub mod templates;

pub use assembly::{
    PlacedStructureResult, StructureFragment, StructurePreviewDto, StructureTarget,
    apply_structure_to_molecule, calculate_optimal_sprout_angle, compute_structure_preview,
    generate_bond, generate_bond_with_options, generate_structure, place_structure_fragment,
    resolve_structure_primitive,
};
pub use canonical::{
    ChainToolKind, RingPrimitive, RingToolKind, StructurePrimitive, generate_canonical_chain,
    generate_canonical_ring,
};
pub use templates::{
    StampedCdxmlResult, TemplateCategory, TemplateItem, TemplateSummary,
    compute_molecule_median_bond_length, flip_graphic_entity_in_place, get_template,
    get_template_primitive, list_template_categories, list_template_category_names,
    list_templates_in_category, remap_graphic_colors, search_templates, set_graphic_id,
    stamp_cdxml_into_document, stamp_template_to_molecule, transform_graphic_entity_in_place,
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
        let preview =
            compute_structure_preview(&mol, "ring_benzene", target, 42.0, Some(0.5), Some(1.2))
                .unwrap();
        assert_eq!(preview.points.len(), 6);
        assert_eq!(preview.bonds.len(), 6);
        assert!(!preview.is_fused);
        assert!(!preview.is_spiro);

        let mut mol_placed = Molecule::new();
        let placed = apply_structure_to_molecule(
            &mut mol_placed,
            "ring_benzene",
            target,
            42.0,
            Some(0.5),
            Some(1.2),
        )
        .unwrap();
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
        let preview =
            compute_structure_preview(&mol, "ring_cyclopentane", target, 42.0, None, None).unwrap();
        assert_eq!(preview.points.len(), 5);
        assert!(preview.is_fused);
        assert_eq!(preview.target_id, Some(bid));

        let placed =
            apply_structure_to_molecule(&mut mol, "ring_cyclopentane", target, 42.0, None, None)
                .unwrap();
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
        let preview =
            compute_structure_preview(&mol, "ring_cyclohexane", target, 42.0, None, None).unwrap();
        assert_eq!(preview.points.len(), 6);
        assert!(preview.is_spiro);
        assert_eq!(preview.target_id, Some(a1));

        let placed =
            apply_structure_to_molecule(&mut mol, "ring_cyclohexane", target, 42.0, None, None)
                .unwrap();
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
        let placed =
            apply_structure_to_molecule(&mut mol, "adamantane", target, 42.0, None, None).unwrap();
        assert_eq!(placed.new_atom_ids.len(), 10);
        assert_eq!(placed.new_bond_ids.len(), 12);
    }

    #[test]
    fn test_bold_and_wedged_bonds_support() {
        let mut mol = Molecule::new();
        let target = StructureTarget::BlankSpace([100.0, 100.0]);
        let placed_bold =
            apply_structure_to_molecule(&mut mol, "bond_bold", target, 42.0, None, None).unwrap();
        assert_eq!(placed_bold.new_atom_ids.len(), 2);
        assert_eq!(placed_bold.new_bond_ids.len(), 1);
        assert_eq!(
            mol.get_bond(placed_bold.new_bond_ids[0]).unwrap().bond_type,
            crate::model::BondType::Bold
        );

        let placed_wedge =
            apply_structure_to_molecule(&mut mol, "bond_wedged", target, 42.0, None, None).unwrap();
        assert_eq!(placed_wedge.new_atom_ids.len(), 2);
        assert_eq!(placed_wedge.new_bond_ids.len(), 1);
        assert_eq!(
            mol.get_bond(placed_wedge.new_bond_ids[0])
                .unwrap()
                .bond_type,
            crate::model::BondType::Wedge
        );

        let frag_rev = generate_bond_with_options("wedge", 42.0, true);
        assert_eq!(frag_rev.bonds[0].0, 1);
        assert_eq!(frag_rev.bonds[0].1, 0);
        assert_eq!(frag_rev.bonds[0].2, crate::model::BondType::Wedge);
    }

    #[test]
    fn test_hollow_wedged_and_wavy_bonds_support() {
        let mut mol = Molecule::new();
        let target = StructureTarget::BlankSpace([100.0, 100.0]);
        let placed_hw =
            apply_structure_to_molecule(&mut mol, "bond_hollow_wedge", target, 42.0, None, None)
                .unwrap();
        assert_eq!(placed_hw.new_atom_ids.len(), 2);
        assert_eq!(placed_hw.new_bond_ids.len(), 1);
        assert_eq!(
            mol.get_bond(placed_hw.new_bond_ids[0]).unwrap().bond_type,
            crate::model::BondType::HollowWedge
        );

        let placed_wavy =
            apply_structure_to_molecule(&mut mol, "bond_wavy", target, 42.0, None, None).unwrap();
        assert_eq!(placed_wavy.new_atom_ids.len(), 2);
        assert_eq!(placed_wavy.new_bond_ids.len(), 1);
        assert_eq!(
            mol.get_bond(placed_wavy.new_bond_ids[0]).unwrap().bond_type,
            crate::model::BondType::Wavy
        );

        let frag_rev = generate_bond_with_options("hollow_wedge", 42.0, true);
        assert_eq!(frag_rev.bonds[0].0, 1);
        assert_eq!(frag_rev.bonds[0].1, 0);
        assert_eq!(frag_rev.bonds[0].2, crate::model::BondType::HollowWedge);
    }

    #[test]
    fn test_builtin_templates_registry_and_stamping() {
        // 1. Categories check
        let cats = list_template_categories();
        assert_eq!(
            cats.len(),
            30,
            "Should have exactly 30 ChemDraw template categories"
        );

        // 2. Exact ID lookup
        let tmpl_benzene = get_template("aromatics/10").expect("aromatics/10 should exist");
        assert_eq!(tmpl_benzene.id, "aromatics/10");
        assert!(tmpl_benzene.is_chemical());
        assert_eq!(tmpl_benzene.atom_count(), 6); // Benzene has 6 atoms
        assert_eq!(tmpl_benzene.bond_count(), 6);

        // 3. Alias lookup
        let tmpl_alias = get_template("benzene").expect("alias 'benzene' should resolve");
        assert_eq!(tmpl_alias.id, "aromatics/10");
        assert_eq!(tmpl_alias.atom_count(), 6);

        let tmpl_fc = get_template("ferrocene").expect("alias 'ferrocene' should resolve");
        assert_eq!(tmpl_fc.category_slug, "metallocenes");

        let tmpl_clip = get_template("clipware_part_1/1").expect("clipware_part_1/1 should exist");
        assert_eq!(tmpl_clip.category_slug, "clipware_part_1");
        assert!(tmpl_clip.shape_count() > 0);

        // 4. Dynamic SVG rendering
        let svg = tmpl_fc.to_svg(None);
        assert!(svg.contains("<svg"));
        assert!(svg.contains("</svg>"));

        let svg_clip = tmpl_clip.to_svg(None);
        assert!(svg_clip.contains("<svg"));
        assert!(svg_clip.contains("</svg>"));

        // 5. Stamping onto Molecule (independent placement)
        let mut mol = Molecule::new();
        let placed = stamp_template_to_molecule(&mut mol, tmpl_fc, [200.0, 300.0], 0.0, 1.0);
        assert_eq!(placed.new_atom_ids.len(), tmpl_fc.atom_count());
        assert_eq!(placed.new_bond_ids.len(), tmpl_fc.bond_count());
        assert_eq!(mol.atoms.len(), tmpl_fc.atom_count());
        assert_eq!(mol.bonds.len(), tmpl_fc.bond_count());

        // Stamping again does not mutate prior atoms/bonds
        let placed2 = stamp_template_to_molecule(&mut mol, tmpl_clip, [500.0, 500.0], 0.0, 1.0);
        assert_eq!(placed2.new_atom_ids.len(), 0);
        let total_graphics =
            mol.shapes.len() + mol.arrows.len() + mol.brackets.len() + mol.texts.len();
        assert_eq!(
            total_graphics,
            tmpl_fc.shape_count() + tmpl_clip.shape_count()
        );

        // 6. Verify heteroatoms in Hexoses have custom_label preserved
        let tmpl_hexose = get_template("hexoses/1").expect("hexoses/1 should exist");
        let heteroatoms = tmpl_hexose
            .molecule
            .atoms
            .iter()
            .filter(|a| a.custom_label.as_deref() == Some("O") || a.element == "O")
            .count();
        assert!(heteroatoms > 0, "Hexoses must contain oxygen heteroatoms");

        // 7. Verify lossless CDXML, color extraction, grouping, and pure-Rust Skia rasterization for BioDraw templates
        let tmpl_bio = get_template("advanced_biodraw/4").expect("advanced_biodraw/4 should exist");
        assert!(
            tmpl_bio.shape_count() > 0,
            "BioDraw template must contain graphic entities"
        );
        assert!(
            tmpl_bio.is_figure,
            "BioDraw template must be marked as figure"
        );
        assert!(
            !tmpl_bio.cdxml.is_empty(),
            "BioDraw template must contain lossless CDXML"
        );
        assert!(
            tmpl_bio.cdxml.contains("<colortable>"),
            "Lossless CDXML must contain colortable"
        );

        let doc = crate::cdxml::parser::parse_cdxml_document(&tmpl_bio.cdxml)
            .expect("parse_cdxml_document must succeed");
        assert!(
            !doc.graphics.is_empty(),
            "Parsed BioDraw CDXML must contain graphic entities"
        );
        assert!(
            !doc.color_table.is_empty(),
            "Parsed BioDraw CDXML must contain custom color_table"
        );

        let (pixmap, bounds) =
            crate::export::cdxml::render_cdxml_document_with_bounds(&doc, 144, true)
                .expect("render_cdxml_document_with_bounds must succeed");
        assert!(
            pixmap.width() > 0 && pixmap.height() > 0,
            "Pixmap must have non-zero dimensions"
        );
        assert!(
            bounds[2] > bounds[0] && bounds[3] > bounds[1],
            "Rendered bounds must have positive width/height"
        );

        // 8. Verify authoritative CDXML figure stamping & cohesive ElementGroup creation
        let mut target_doc = crate::model::CdxmlDocument::new_blank();
        let mut target_mol = Molecule::new();
        let stamped1 = stamp_cdxml_into_document(
            &mut target_doc,
            &mut target_mol,
            &tmpl_bio.cdxml,
            [250.0, 250.0],
            0.0,
            1.0,
            None,
            true,
        )
        .expect("stamp_cdxml_into_document must succeed");
        assert!(!stamped1.added_graphic_ids.is_empty());
        assert!(
            stamped1.group_id.is_some(),
            "Stamped figure must create a cohesive ElementGroup"
        );
        assert_eq!(target_mol.groups.len(), 1);

        let stamped2 = stamp_cdxml_into_document(
            &mut target_doc,
            &mut target_mol,
            &tmpl_clip.cdxml,
            [550.0, 250.0],
            0.35,
            1.2,
            None,
            true,
        )
        .expect("second stamp_cdxml_into_document must succeed");
        assert!(!stamped2.added_graphic_ids.is_empty());
        assert_eq!(target_mol.groups.len(), 2);
    }
}
