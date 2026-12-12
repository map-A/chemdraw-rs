//! Top-Level Selection & Transformation Engine for ChemDraw-RS
//!
//! Provides:
//! 1. `Selectable` trait implemented for all CDXML visible entities (Atoms, Bonds, CAD Graphics, Texts, BioShapes, Arrows, Brackets, Curves).
//! 2. Spatial hit-testing queries: point-click, rectangular marquee, and polygonal lasso.
//! 3. In-place coordinate transformation (`translate_selection` / `translate_selection_in_molecule`).
//! 4. Alignment, distribution, and clipboard substructure operations.

pub use chemdraw_xcdx::spatial::{geometry, traits};
pub mod ops;
pub mod query;
pub mod transform;

pub use geometry::{
    dist_to_rect, dist_to_rect_boundary, dist_to_segment, is_point_in_polygon, line_intersects_polygon,
    line_intersects_rect, rect_intersects_polygon, segments_intersect, SpatialGrid2D,
};
pub use ops::{
    align_atoms, distribute_atoms, export_selection_clipboard_payload,
    extract_selected_fragment_dto, AlignmentMode, ClipboardExportPayload, DistributionMode,
    PasteResultDto, SelectedFragmentDto,
};
pub use query::{select_at_point, select_in_polygon, select_in_rect, SelectionResult};
pub use traits::Selectable;
pub use transform::{translate_selection, translate_selection_in_molecule};

#[cfg(test)]
pub mod tests {
    use super::*;
    use crate::model::{Atom, CdxmlDocument, GraphicEntity, Molecule};

    #[test]
    fn test_point_in_polygon_ray_casting() {
        let square = vec![
            [10.0, 10.0],
            [30.0, 10.0],
            [30.0, 30.0],
            [10.0, 30.0],
        ];

        assert!(is_point_in_polygon([20.0, 20.0], &square));
        assert!(!is_point_in_polygon([5.0, 20.0], &square));
        assert!(!is_point_in_polygon([35.0, 20.0], &square));
        assert!(!is_point_in_polygon([20.0, 5.0], &square));
        assert!(!is_point_in_polygon([20.0, 35.0], &square));
    }

    #[test]
    fn test_exact_line_intersects_rect() {
        let rect = [80.0, 80.0, 90.0, 90.0];
        let p1 = [0.0, 100.0];
        let p2 = [100.0, 0.0];
        assert!(!line_intersects_rect(p1, p2, rect));

        let p3 = [70.0, 85.0];
        let p4 = [95.0, 85.0];
        assert!(line_intersects_rect(p3, p4, rect));
    }

    #[test]
    fn test_bracket_hit_testing_avoids_hollow_interior_hijacking() {
        let mut doc = CdxmlDocument::new();
        doc.graphics.push(GraphicEntity::Bracket {
            id: 999,
            bounds: [100.0, 100.0, 300.0, 300.0],
            bracket_type: crate::model::BracketType::Square,
            charge_label: None,
            color_idx: None,
            lip_size: None,
            single_sided: false,
        });

        let mut mol = Molecule::new();
        mol.atoms.push(Atom::new(42, "O", [200.0, 200.0]));
        doc.molecules.push(mol);

        let sel = select_at_point(&doc, 200.0, 200.0, 5.0);
        assert_eq!(sel.atom_ids, vec![42]);
        assert!(sel.graphic_ids.is_empty());
    }

    #[test]
    fn test_selectable_trait_and_translate_in_place() {
        let mut doc = CdxmlDocument::new();
        let mut mol = Molecule::new();
        mol.atoms.push(Atom::new(1, "C", [50.0, 50.0]));
        mol.bounding_box = Some([40.0, 40.0, 60.0, 60.0]);
        doc.molecules.push(mol);

        doc.graphics.push(GraphicEntity::Line {
            id: 10,
            start: [0.0, 0.0],
            end: [10.0, 10.0],
            stroke_width: 1.0,
            dashed: false,
            color_idx: None,
        });

        // Hit testing
        assert!(doc.molecules[0].atoms[0].hit_test_point([50.0, 50.0], 2.0));
        assert!(doc.graphics[0].hit_test_rect([-5.0, -5.0, 5.0, 5.0]));

        // In-place translation
        let ok = translate_selection(&mut doc, &[1], &[10], &[], 15.0, -10.0);
        assert!(ok);

        assert_eq!(doc.molecules[0].atoms[0].pos, [65.0, 40.0]);
        if let GraphicEntity::Line { start, end, .. } = &doc.graphics[0] {
            assert_eq!(*start, [15.0, -10.0]);
            assert_eq!(*end, [25.0, 0.0]);
        } else {
            panic!("Expected Line graphic entity");
        }
    }
}
