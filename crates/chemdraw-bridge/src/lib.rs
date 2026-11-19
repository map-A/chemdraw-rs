//! ChemDraw-RS Chemical Engine Bridge
//!
//! Provides dynamic FFI bridge to ChemDraw native algorithms (SDG Clean-Up, CoordGen, CIP),
//! native format codecs, and vector rendering.

pub mod cds;
pub mod cdx;
pub mod cdxml;
pub mod chemistry;
pub mod core_bridge;
pub mod editor;
pub mod error;
pub mod fallback;
pub mod fonts;
pub mod gpu_types;
pub mod model;
pub mod native_bridge;
pub mod page_setup;
pub mod render;
pub mod router;
pub mod samples;
pub mod spatial;
pub mod stationery;
pub mod traits;
pub mod xcdx;

pub use gpu_types::*;
pub use spatial::*;

pub use core_bridge::{
    calc_properties_core, check_structure_core, cleanup_2d_core, render_cdxml_to_pdf,
    render_cdxml_to_png, render_cdxml_to_svg, to_cdxml_core,
};

pub use cdx::{
    cdx_to_molecule, is_cdx_binary, molecule_to_cdx, parse_cdx_document, parse_ctp_document,
};
pub use cdxml::{
    check_structure, export_molfile_v2000, export_molfile_v3000, import_molfile_auto,
    import_molfile_v2000, import_molfile_v3000, parse_cdxml, parse_cdxml_document, to_cdxml,
    to_molfile, CdxmlBioSettings, CdxmlDisplayFlags, CdxmlDocumentSettings, CdxmlReactionSettings,
};
pub use chemistry::{
    apply_atom_charge, calculate_chemical_properties, calculate_ecfp4, fuse_ring_to_atom, fuse_ring_to_bond,
    generate_acyclic_chain, generate_benzene_lattice, modify_or_cycle_bond, molecule_to_smiles,
    smiles_to_molecule, stamp_ring, ChemicalProperties, MorganFingerprint, RingKind,
};
pub use editor::{
    align_atoms, apply_chem_tool, apply_ring_tool, distribute_atoms,
    export_selection_clipboard_payload, extract_selected_fragment_dto, global_history,
    AlignmentMode, ChemToolPayload, ChemToolResult, ClipboardExportPayload, DistributionMode,
    DocumentHistoryRegistry, DocumentStateDto, PasteResultDto, PlacedRingResult, RingPrimitive,
    RingTarget, RingToolKind, SelectedFragmentDto, TextOperationPayload, TransactionManager,
    TransactionOp,
};
pub use error::BridgeError;
pub use fallback::PureRustFallbackBridge;
pub use fonts::FontRegistry;
pub use model::{
    calculate_depth_faded_color, rotate_point_3d, ArrowType, Atom, Bond, BondType, BracketType,
    CdxmlDocument, CdxmlPage, ChemicalStyle, DrawingBracket, DrawingShape, Element, ElementGroup,
    EmbeddedGraphic, GraphicEntity, JournalPreset, Molecule, ReactionArrow, TextAnnotation,
    TextRun, TextSpan,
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
pub use router::EngineRouter;
pub use samples::{
    scan_samples_in_dirs, OfficialSampleDefinition, SampleSummary, OFFICIAL_SAMPLES,
    OFFICIAL_SAMPLES_COUNT,
};
pub use stationery::{
    is_cds_binary, load_stationery_from_disk, parse_cds_bytes, parse_cdxml_stationery,
    parse_json_stationery, scan_stationery_in_dirs, StationeryFileResult, StationerySummary,
};
pub use traits::{ChemicalEngineBridge, CleanUpOptions, StereoPerceptionResult};
pub use xcdx::{
    convert_cdx_to_xcdx, convert_cdxml_to_xcdx, convert_xcdx_to_cdx, convert_xcdx_to_cdxml,
    read_xcdx_package, write_xcdx_package, WalDeltaOp, XcdxDocument, XcdxManifest, XcdxPackage,
    XcdxPropertiesCache, XcdxWal, XCDX_GENERATOR, XCDX_SCHEMA_VERSION,
};

/// Format conversion aliases for compatibility
pub fn cdxml_to_molecule(xml: &str) -> Result<Molecule, BridgeError> {
    parse_cdxml(xml)
}

pub fn molecule_to_cdxml(mol: &Molecule) -> String {
    to_cdxml(mol)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_router_creation_and_probe() {
        let router = EngineRouter::new();
        let engine = router.engine_name();
        println!("Engine name is: {}", engine);
        assert!(!engine.is_empty());
        assert!(router.is_available());
    }

    #[test]
    fn test_benzene_cleanup_with_bridge() {
        let router = EngineRouter::new();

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

        let result = router.cleanup_2d(&mut mol, &options);
        assert!(result.is_ok(), "CleanUp failed: {:?}", result.err());

        if router.is_native_bound() {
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
