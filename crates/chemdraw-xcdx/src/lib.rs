//! `chemdraw-xcdx` — Canonical XCDX v3.0 Scene Graph & Foundational Chemical Model (Layer 1)
//!
//! Zero internal workspace dependencies. Serves as the sole canonical data representation
//! for all rendering, chemical algorithms, `CommandCenter` operations, and `chemdraw-storage` indexing.

pub mod archive;
pub mod model;
pub mod page_setup;
pub mod schema;
pub mod spatial;

pub use model::*;
pub use page_setup::{PageMargins, PageOrientation, PageSetup, PaperSize};
pub use schema::*;
pub use spatial::*;

#[derive(Debug, thiserror::Error)]
pub enum XcdxError {
    #[error("ZIP archive error: {0}")]
    Zip(#[from] zip::result::ZipError),
    #[error("I/O error: {0}")]
    Io(#[from] std::io::Error),
    #[error("JSON schema error: {0}")]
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

    fn make_ring_mol(center: [f32; 2], n: usize) -> Molecule {
        let mut mol = Molecule::new();
        let mut ids = Vec::with_capacity(n);
        for i in 0..n {
            let ang = (i as f32) * std::f32::consts::TAU / (n as f32);
            ids.push(mol.add_atom(
                "C",
                [center[0] + 14.4 * ang.cos(), center[1] + 14.4 * ang.sin()],
            ));
        }
        for i in 0..n {
            mol.add_bond(ids[i], ids[(i + 1) % n], BondType::Single);
        }
        mol
    }

    #[test]
    fn test_fragment_orthogonality_merge_split_and_zip_roundtrip() {
        let mut doc = XcdxDocument::new_blank();

        // 1. Insert two isolated 5-membered rings: fragment 1 must NOT be disturbed when fragment 2 is inserted!
        let (f1_id, f1_atoms, _) = doc.insert_isolated_fragment(make_ring_mol([100.0, 100.0], 5));
        let snap_f1 = doc.topology.fragments[0].clone();

        let (f2_id, f2_atoms, _) = doc.insert_isolated_fragment(make_ring_mol([250.0, 100.0], 5));
        assert_ne!(f1_id, f2_id);
        assert_eq!(doc.topology.fragments.len(), 2);
        assert_eq!(
            doc.topology.fragments[0], snap_f1,
            "Existing fragment must remain 100% untouched when inserting new fragment"
        );

        // Verify globally unique EntityIds across fragments
        let all_ids: std::collections::HashSet<usize> =
            f1_atoms.iter().chain(f2_atoms.iter()).copied().collect();
        assert_eq!(all_ids.len(), 10);

        // 2. Connect an atom of fragment 1 to fragment 2 -> atomic merge into 1 connected fragment!
        let (merged_fid, bridge_bid, removed_fid) = doc
            .connect_atoms(f1_atoms[0], f2_atoms[0], BondType::Single)
            .expect("connect_atoms across two fragments");
        assert_eq!(merged_fid, f1_id);
        assert_eq!(removed_fid, Some(f2_id));
        assert_eq!(doc.topology.fragments.len(), 1);
        assert_eq!(doc.topology.total_atom_count(), 10);
        assert_eq!(doc.topology.total_bond_count(), 11);

        // 3. Delete the bridge bond and run `split_disconnected_fragments` -> splits back into 2 fragments!
        doc.topology.fragments[0].molecule.remove_bond(bridge_bid);
        let split_ids = doc.split_disconnected_fragments();
        assert_eq!(doc.topology.fragments.len(), 2);
        assert_eq!(split_ids.len(), 2);

        // 4. Verify HitIndex & pure `.xcdx` Zip round-trip
        let hit_idx = doc.build_hit_index();
        assert_eq!(hit_idx.atoms.len(), 10);
        assert_eq!(hit_idx.bonds.len(), 10);

        let zip_bytes = doc.encode_zip().expect("encode .xcdx zip");
        let decoded = XcdxDocument::decode_zip(&zip_bytes).expect("decode .xcdx zip");
        assert_eq!(decoded.topology.fragments.len(), 2);
        assert_eq!(decoded.topology.total_atom_count(), 10);
    }

    #[test]
    fn test_merged_molecule_exports_graphics_and_tight_textbox_bounds() {
        let mut doc = XcdxDocument::new_blank();
        doc.document.theme.color_palette.push([0.0, 0.0, 1.0]);
        let color_idx = doc.document.theme.color_palette.len() + 1;
        doc.graphics.text_boxes.push(GraphicEntity::TextBox {
            id: 42,
            pos: [200.0, 150.0],
            bounding_box: None,
            spans: vec![TextSpan {
                text: "Catalytic hydrogenation with Pd on carbon catalyst".to_string(),
                font_family: Some("Arial".to_string()),
                font_size: 12.0,
                color_idx: Some(color_idx),
                is_bold: true,
                is_italic: false,
                is_underline: false,
                is_subscript: false,
                is_superscript: false,
            }],
            justification: Some("center".to_string()),
            line_height_pt: Some(15.0),
            max_width: Some(90.0),
            rotation_deg: 0.0,
        });
        doc.graphics.text_box_zs.push(5);
        doc.graphics.nodes.push(XcdxGraphicNode {
            id: 43,
            z_index: 1,
            bbox: [100.0, 96.0, 220.0, 104.0],
            resolved_stroke_hex: None,
            resolved_fill_hex: None,
            asset_path: None,
            entity: GraphicEntity::Arrow {
                id: 43,
                start: [100.0, 100.0],
                end: [220.0, 100.0],
                arrow_type: ArrowType::Full,
                head_size: 8.0,
                stroke_width: 1.2,
                dashed: false,
                color_idx: None,
                fill_color_idx: None,
                shaft_spacing: None,
                head_width: None,
                head_center_size: None,
                center: None,
                angular_size: None,
            },
        });

        let merged = doc.merged_molecule();
        assert_eq!(merged.texts.len(), 1);
        assert_eq!(merged.arrows.len(), 1);
        assert_eq!(merged.texts[0].alignment.as_deref(), Some("center"));
        assert_eq!(merged.texts[0].max_width, Some(90.0));
        assert_eq!(merged.texts[0].color.as_deref(), Some("#0000ff"));

        // Verify tight bbox places line 1 above baseline (`y0 < 150.0`) and spans multiple lines when wrapped to 90pt
        let tb = &doc.graphics.text_boxes[0];
        let bbox = tb.bounding_box();
        assert!(
            bbox[1] < 150.0,
            "line-1 ascenders sit above alphabetic baseline"
        );
        assert!(
            bbox[3] > 170.0,
            "wrapped text spans multiple lines downward"
        );
        assert!(
            bbox[0] < 200.0 && bbox[2] > 200.0,
            "centered text straddles anchor x=200"
        );
        assert!(
            tb.hit_test_point([200.0, 144.0], 1.0),
            "hit-test must hit line-1 glyphs"
        );
    }
}
