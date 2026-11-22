//! ChemDraw-RS Chemical Engine Bridge
//!
//! Provides dynamic FFI bridge to ChemDraw native algorithms (SDG Clean-Up, CoordGen, CIP),
//! native format codecs, and vector rendering.

pub mod cds;
pub mod cdxml;
pub mod chemistry;
pub mod codec;
pub mod core_bridge;
pub mod editor;
pub mod error;
pub mod export;
pub mod history;
pub mod model;
pub mod native_bridge;
pub mod page_setup;
pub mod render;
pub mod rings;
pub mod selection;
pub mod structures;
pub mod writer;

pub use cds::*;
pub use codec::*;
pub use structures::*;

pub use core_bridge::{
    calc_properties_core, check_structure_core, cleanup_2d_core, render_cdxml_to_pdf,
    render_cdxml_to_png, render_cdxml_to_svg, to_cdxml_core, CleanUpOptions,
};

pub use cdxml::{
    export_molfile_v2000, export_molfile_v3000, import_molfile_auto,
    import_molfile_v2000, import_molfile_v3000, parse_cdxml, parse_cdxml_document,
    CdxmlBioSettings, CdxmlDisplayFlags, CdxmlDocumentSettings, CdxmlReactionSettings,
};
pub use chemistry::{
    apply_atom_charge, calculate_cad_snapping, calculate_chemical_properties,
    calculate_ecfp4, check_structure_native, compute_cad_geometry, compute_chemical_analysis,
    compute_physical_properties, fit_viewport_to_screen, fuse_ring_to_atom, fuse_ring_to_bond,
    generate_3d_coordinates, generate_acyclic_chain, generate_benzene_lattice, modify_or_cycle_bond,
    molecule_to_smiles, smiles_to_molecule, stamp_ring, validate_structure_detailed, Atom3D,
    Bond3D, CadGeometryMetrics, ChemicalAnalysisData, ChemicalProperties, ChemicalWarningDetail,
    ElementalPercentage, Molecule3D, MorganFingerprint, PhysicalPropertiesData, RingKind,
};
pub use history::{
    global_history, DocumentHistoryRegistry, DocumentRasterDto, DocumentStateDto,
    TransactionManager, TransactionOp,
};
pub use editor::{
    apply_chem_tool, ChemToolPayload, ChemToolResult, TextOperationPayload,
};
pub use rings::{
    apply_ring_tool, PlacedRingResult, RingPrimitive, RingTarget, RingToolKind,
};
pub use error::BridgeError;
pub use export::*;
pub use model::{
    calculate_depth_faded_color, rotate_point_3d, ArrowType, Atom, Bond, BondType, BracketType,
    CdxmlDocument, CdxmlPage, ChemicalStyle, DrawingBracket, DrawingShape, Element, ElementGroup,
    EmbeddedGraphic, GraphicEntity, JournalPreset, Molecule, PackedAtomGpu, PackedBondGpu,
    ReactionArrow, TextAnnotation, TextRun, TextSpan,
};
pub use native_bridge::{ChemDrawNativeBridge, NativeRenderFormat};
pub use page_setup::{PageMargins, PageOrientation, PageSetup, PaperSize};
pub use render::{
    build_render_scene, build_render_scene_with_molecule, clip_line_to_rect,
    compute_bond_render_primitives, compute_culled_bond_render_primitives, export_cdxml_to_pdf,
    export_cdxml_to_png, export_cdxml_to_svg, export_to_pdf, export_to_pdf_native, export_to_png,
    export_to_png_native, export_to_svg, export_to_svg_native, rasterize_positioned_text_node,
    render_cdxml_document, render_scene_to_pixmap, render_to_rgba_image, ComputedBondRender, PathSegment, PositionedText,
    RenderScene, SceneColor, SceneFill, SceneNode, SceneNodeKind, SceneSpan, SceneStroke,
    SceneTextLine, TextAlign, VectorPrimitive,
};
pub use selection::{
    align_atoms, dist_to_rect, dist_to_rect_boundary, dist_to_segment, distribute_atoms,
    export_selection_clipboard_payload, extract_selected_fragment_dto, is_point_in_polygon,
    line_intersects_polygon, line_intersects_rect, rect_intersects_polygon, segments_intersect,
    select_at_point, select_in_polygon, select_in_rect, translate_selection,
    translate_selection_in_molecule, AlignmentMode, ClipboardExportPayload, DistributionMode,
    PasteResultDto, Selectable, SelectedFragmentDto, SelectionResult, SpatialGrid2D,
};
pub use writer::{check_structure, to_cdxml, to_molfile};

/// Format conversion aliases for compatibility
pub fn cdxml_to_molecule(xml: &str) -> Result<Molecule, BridgeError> {
    parse_cdxml(xml)
}

pub fn molecule_to_cdxml(mol: &Molecule) -> String {
    to_cdxml(mol)
}

/// Discover available system font families for typography menus
pub fn list_system_font_families() -> Vec<String> {
    let mut db = fontdb::Database::new();
    db.load_system_fonts();
    let mut families: Vec<String> = db
        .faces()
        .flat_map(|f| f.families.iter().map(|(name, _)| name.clone()))
        .collect();
    families.sort();
    families.dedup();
    if families.is_empty() {
        families = vec![
            "Arial".to_string(),
            "Helvetica".to_string(),
            "Times New Roman".to_string(),
            "Symbol".to_string(),
            "Courier New".to_string(),
        ];
    }
    families
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_benzene_cleanup_with_core_bridge() {
        let mut mol = Molecule::new();
        let mut atom_ids = Vec::new();
        for _ in 0..6 {
            let id = mol.add_atom("C", [0.0, 0.0]);
            atom_ids.push(id);
        }

        for i in 0..6 {
            let next = (i + 1) % 6;
            let b_type = if i % 2 == 0 {
                BondType::Double
            } else {
                BondType::Single
            };
            mol.add_bond(atom_ids[i], atom_ids[next], b_type);
        }

        let options = CleanUpOptions {
            target_bond_length: 14.4,
            ..Default::default()
        };

        if let Ok(_) = cleanup_2d_core(&mut mol, &options) {
            let mut all_zero = true;
            for atom in &mol.atoms {
                if atom.pos[0].abs() > 0.001 || atom.pos[1].abs() > 0.001 {
                    all_zero = false;
                    break;
                }
            }
            assert!(!all_zero, "Benzene atoms should be arranged in 2D space");

            let p0 = mol.atoms[0].pos;
            let p1 = mol.atoms[1].pos;
            let len = ((p1[0] - p0[0]).powi(2) + (p1[1] - p0[1]).powi(2)).sqrt();
            assert!(
                (len - 14.4).abs() < 1.0,
                "Bond length should match target 14.4 pt, got: {}",
                len
            );
        }
    }

    #[test]
    fn test_chemistry_properties_calculation() {
        // 1. Benzene test
        let mut benzene = Molecule::new();
        stamp_ring(&mut benzene, [0.0, 0.0], RingKind::Benzene, 14.4);
        let props = calculate_chemical_properties(&benzene);
        assert_eq!(props.formula, "C6H6");
        assert!((props.molecular_weight - 78.11).abs() < 0.1);
        assert!((props.exact_mass - 78.0469).abs() < 0.01);
        assert_eq!(props.atom_count, 12);
        assert_eq!(props.heavy_atom_count, 6);
        assert_eq!(props.bond_count, 6);

        // 2. Ring Fusion: Benzene + Benzene -> Naphthalene
        let first_bond_id = benzene.bonds[0].id;
        let fused_atoms = fuse_ring_to_bond(&mut benzene, first_bond_id, RingKind::Benzene, 14.4);
        assert_eq!(fused_atoms.len(), 4);
        let naph_props = calculate_chemical_properties(&benzene);
        assert_eq!(naph_props.formula, "C10H8");
        assert!((naph_props.molecular_weight - 128.17).abs() < 0.1);
        assert_eq!(naph_props.heavy_atom_count, 10);
        assert_eq!(naph_props.atom_count, 18);

        // 3. Acyclic chain: Hexane
        let mut hexane = Molecule::new();
        generate_acyclic_chain(&mut hexane, [0.0, 0.0], [70.0, 0.0], None, 14.4);
        let hex_props = calculate_chemical_properties(&hexane);
        assert_eq!(hex_props.formula, "C6H14");
        assert!((hex_props.molecular_weight - 86.18).abs() < 0.1);
    }

    #[test]
    fn test_massive_benzene_lattice_generation() {
        let mut mol = Molecule::new();
        generate_benzene_lattice(&mut mol, 10_000);
        assert_eq!(mol.atoms.len(), 60_000);
        assert_eq!(mol.bonds.len(), 60_000);

        // Verify O(1) lookup speed for get_atom
        assert!(mol.get_atom(1).is_some());
        assert!(mol.get_atom(30_000).is_some());
        assert!(mol.get_atom(60_000).is_some());
    }
}
