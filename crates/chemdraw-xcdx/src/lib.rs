//! ChemDraw-RS Next-Generation AI-Native `XCDX v2.0` Format & Bidirectional CDXML Compiler
//!
//! Implements the XCDX v2.0 Open Packaging Zip specification:
//! - Lossless normalization of legacy CDXML documents into explicit, self-contained `XcdxDocument`s
//! - 100% zero-pixel-diff PNG parity with pure-Rust Skia CDXML rendering
//! - Dual-bitmap split-layer rendering for 60fps live selection translation
//! - AI-native reaction graph extraction (`chemistry/reactions.json`) & coordinate-free SMILES authoring

pub mod archive;
pub mod convert;
pub mod reactions;
pub mod schema;

pub use archive::{PngParityReport, SplitSelectionRenderOutput, verify_cdxml_xcdx_png_parity};
pub use reactions::{compose_from_declarative, infer_reactions_from_scene};
pub use schema::*;

use thiserror::Error;

#[derive(Debug, Error)]
pub enum XcdxError {
    #[error("I/O error: {0}")]
    Io(#[from] std::io::Error),
    #[error("Zip archive error: {0}")]
    Zip(#[from] zip::result::ZipError),
    #[error("JSON serialization error: {0}")]
    Json(#[from] serde_json::Error),
    #[error("Binary chunk serialization error: {0}")]
    Serialization(String),
    #[error("Format conversion error: {0}")]
    Conversion(String),
    #[error("Render error: {0}")]
    Render(String),
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_alcohol_metabolism_xcdx_zero_pixel_diff_and_ai_reactions() {
        let xml = include_str!("../../../assets/samples/Alcohol Metabolism.cdxml");
        let report = verify_cdxml_xcdx_png_parity(xml, 144)
            .expect("Failed to run parity check on Alcohol Metabolism.cdxml");
        assert!(
            report.is_bit_identical(),
            "Expected 0 pixel diff, got diff_pixels={}, max_diff={}, rmse={}",
            report.diff_pixels,
            report.max_channel_diff,
            report.rmse
        );

        // Verify AI reaction semantics & molecular properties were extracted automatically
        let xdoc = XcdxDocument::from_cdxml_str(xml).unwrap();
        assert!(!xdoc.topology.fragments.is_empty());
        assert_eq!(
            xdoc.properties.fragments.len(),
            xdoc.topology.fragments.len()
        );
        assert!(
            !xdoc.reactions.steps.is_empty(),
            "Expected Alcohol Metabolism reaction arrows to be extracted into reactions.json"
        );

        // Verify unknown Zip entry passthrough (e.g. NMR JCAMP-DX spectrum)
        let mut with_jdx = xdoc.clone();
        with_jdx.extra_entries.insert(
            "analytics/spectra_1h_nmr.jdx".to_string(),
            b"##TITLE=Ethanol 1H NMR\n##JCAMP-DX=5.00\n".to_vec(),
        );
        let zip_bytes = with_jdx.encode_zip().unwrap();
        assert!(XcdxDocument::is_xcdx_zip(&zip_bytes));
        let unpacked = XcdxDocument::decode_zip(&zip_bytes).unwrap();
        assert!(
            unpacked
                .extra_entries
                .contains_key("analytics/spectra_1h_nmr.jdx")
        );
        assert_eq!(unpacked.document.page.bounds, [0.0, 0.0, 540.0, 720.0]);
    }

    #[test]
    fn test_declarative_ai_smiles_pathway_generation() {
        let molecules = vec![
            DeclarativeMoleculeSpec {
                key: "etoh".to_string(),
                smiles: "CCO".to_string(),
                label: Some("Ethanol".to_string()),
            },
            DeclarativeMoleculeSpec {
                key: "acoh".to_string(),
                smiles: "CC=O".to_string(),
                label: Some("Acetaldehyde".to_string()),
            },
            DeclarativeMoleculeSpec {
                key: "acet".to_string(),
                smiles: "CC(=O)O".to_string(),
                label: Some("Acetic Acid".to_string()),
            },
        ];
        let steps = vec![
            DeclarativeReactionStepSpec {
                reactants: vec!["etoh".to_string()],
                products: vec!["acoh".to_string()],
                reagents_above: vec!["ADH, NAD+".to_string()],
                conditions_below: vec!["Cytosol".to_string()],
            },
            DeclarativeReactionStepSpec {
                reactants: vec!["acoh".to_string()],
                products: vec!["acet".to_string()],
                reagents_above: vec!["ALDH2, NAD+".to_string()],
                conditions_below: vec!["Mitochondria".to_string()],
            },
        ];

        let doc = compose_from_declarative("AI Generated Ethanol Pathway", &molecules, &steps)
            .expect("Declarative pathway layout should succeed");
        assert_eq!(doc.topology.fragments.len(), 3);
        assert_eq!(doc.reactions.steps.len(), 2);
        let zip_bytes = doc.encode_zip().unwrap();
        let reloaded = XcdxDocument::decode_zip(&zip_bytes).unwrap();
        let (png, _bounds) = reloaded.render_png(144, false).unwrap();
        assert!(png.len() > 500);
    }

    #[test]
    fn test_batch_nicknames_and_samples_zero_pixel_diff() {
        let samples = [
            include_str!("../../../assets/nicknames/1-Naph.cdxml"),
            include_str!("../../../assets/samples/Alcohol Metabolism.cdxml"),
        ];
        for xml in samples {
            let rep = verify_cdxml_xcdx_png_parity(xml, 144).unwrap();
            assert!(rep.is_bit_identical());
        }
    }

    #[test]
    fn test_multi_fragment_and_rich_graphics_xcdx_to_cdxml_roundtrip() {
        for xml in [
            include_str!("../../../assets/samples/Catecholamines.cdxml"),
            include_str!("../../../assets/samples/Antigen Pathway.cdxml"),
        ] {
            let xdoc = XcdxDocument::from_cdxml_str(xml).expect("parse CDXML into XCDX");
            let orig_frags = xdoc.topology.fragments.len();
            let orig_atoms = xdoc.topology.total_atom_count();
            let orig_bonds = xdoc.topology.total_bond_count();
            let orig_graphics = xdoc.graphics.nodes.len();
            let orig_texts = xdoc.graphics.text_boxes.len();

            let exported_cdxml = xdoc.to_cdxml_string();
            let roundtripped = XcdxDocument::from_cdxml_str(&exported_cdxml)
                .expect("re-parse exported CDXML into XCDX");

            assert_eq!(roundtripped.topology.fragments.len(), orig_frags);
            assert_eq!(roundtripped.topology.total_atom_count(), orig_atoms);
            assert_eq!(roundtripped.topology.total_bond_count(), orig_bonds);
            assert_eq!(roundtripped.graphics.nodes.len(), orig_graphics);
            assert_eq!(roundtripped.graphics.text_boxes.len(), orig_texts);
        }
    }
}
