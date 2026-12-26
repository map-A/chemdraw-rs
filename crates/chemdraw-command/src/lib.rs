//! `chemdraw-command` — Unified `CommandCenter`, Reversible `XcdxDiff`, and `GhostPreview` (Layer 4a)
//!
//! All user gestures, keyboard shortcuts, AI commands, and menu operations execute through
//! `CommandCenter` directly on canonical `XcdxDocument` v3.0 with `O(|dirty_fragments|)` incremental
//! `SceneDiff` compilation and native `.xcdx` crash-recovery persistence.

pub mod center;
pub mod command;
pub mod diff;
pub mod preview;

pub use center::{
    ActiveDocumentSession, CommandCenter, CommandDispatchReceipt, global_command_center,
};
pub use command::{CommandEffectMeta, XcdxCommand, execute_command};
pub use diff::{
    DocConfigMutation, FragmentMutation, FragmentSceneBucket, GraphicMutation, SceneDiff,
    TranslationDelta, XcdxDiff, build_full_scene_diff, build_incremental_scene_diff,
};
pub use preview::{GhostPreviewBond, GhostPreviewDto, preview_command};

#[cfg(test)]
mod tests {
    use super::*;
    use chemdraw_bridge::structures::StructureTarget;
    use chemdraw_storage::Database;
    use chemdraw_xcdx::BondType;
    use std::path::Path;

    #[test]
    fn test_catecholamines_blank_ring_zero_disturbance_and_undo_redo() {
        let sample_path =
            Path::new(env!("CARGO_MANIFEST_DIR")).join("../../assets/samples/Catecholamines.cdxml");
        let mut center = CommandCenter::new();
        let open_rec = center
            .open_file("doc-cat", &sample_path, None, None)
            .expect("open Catecholamines.cdxml");

        let orig_xdoc = center.get_xdoc("doc-cat").expect("xdoc").clone();
        let orig_frag_count = orig_xdoc.topology.fragments.len();
        assert!(
            orig_frag_count >= 4,
            "Catecholamines has multiple catecholamine fragments"
        );
        assert!(open_rec.scene_diff.is_full_replace);

        // Stamp two 5-membered rings in blank space — existing fragments MUST remain 100% bit-identical!
        let r1 = center
            .dispatch(
                "doc-cat",
                XcdxCommand::PlaceStructure {
                    tool_id: "ring_cyclopentane".to_string(),
                    target: StructureTarget::BlankSpace([620.0, 180.0]),
                    rotation_rad: None,
                    scale: None,
                },
                None,
            )
            .expect("stamp first 5-ring");
        assert!(!r1.scene_diff.is_full_replace);
        assert_eq!(
            r1.scene_diff.upserted_fragments.len(),
            1,
            "Incremental SceneDiff must recompile ONLY the 1 newly inserted fragment!"
        );

        let r2 = center
            .dispatch(
                "doc-cat",
                XcdxCommand::PlaceStructure {
                    tool_id: "ring_cyclopentane".to_string(),
                    target: StructureTarget::BlankSpace([720.0, 180.0]),
                    rotation_rad: None,
                    scale: None,
                },
                None,
            )
            .expect("stamp second 5-ring");
        assert_eq!(r2.scene_diff.upserted_fragments.len(), 1);

        let after_xdoc = center.get_xdoc("doc-cat").expect("xdoc");
        assert_eq!(after_xdoc.topology.fragments.len(), orig_frag_count + 2);
        for i in 0..orig_frag_count {
            assert_eq!(
                after_xdoc.topology.fragments[i], orig_xdoc.topology.fragments[i],
                "Fragment #{} in Catecholamines was disturbed by blank-space ring insertion!",
                i
            );
        }

        // Undo x2 -> exact restoration of original XcdxDocument!
        center.undo("doc-cat").expect("undo ring 2");
        center.undo("doc-cat").expect("undo ring 1");
        let undone_xdoc = center.get_xdoc("doc-cat").expect("xdoc");
        assert_eq!(undone_xdoc.topology, orig_xdoc.topology);
        assert_eq!(undone_xdoc.graphics, orig_xdoc.graphics);

        // Redo x2 -> exact restoration of 2 added rings!
        center.redo("doc-cat").expect("redo ring 1");
        center.redo("doc-cat").expect("redo ring 2");
        assert_eq!(
            center
                .get_xdoc("doc-cat")
                .expect("xdoc")
                .topology
                .fragments
                .len(),
            orig_frag_count + 2
        );
    }

    #[test]
    fn test_cross_fragment_merge_split_and_drag_coalescing() {
        let mut center = CommandCenter::new();
        center.open_blank("doc-merge", None);

        let rec_a = center
            .dispatch(
                "doc-merge",
                XcdxCommand::AddAtom {
                    element: "C".to_string(),
                    pos: [100.0, 100.0],
                    charge: 0,
                    isotope: None,
                },
                None,
            )
            .expect("atom A");
        let rec_b = center
            .dispatch(
                "doc-merge",
                XcdxCommand::AddAtom {
                    element: "O".to_string(),
                    pos: [130.0, 100.0],
                    charge: 0,
                    isotope: None,
                },
                None,
            )
            .expect("atom B");

        let a_id = rec_a.added_atom_ids[0];
        let b_id = rec_b.added_atom_ids[0];
        assert_eq!(
            center
                .get_xdoc("doc-merge")
                .expect("xdoc")
                .topology
                .fragments
                .len(),
            2
        );

        // Connect Atom A and Atom B -> merges 2 fragments into 1!
        let merge_rec = center
            .dispatch(
                "doc-merge",
                XcdxCommand::AddOrCycleBond {
                    start_atom_id: Some(a_id),
                    start_pos: [100.0, 100.0],
                    end_atom_id: Some(b_id),
                    end_pos: [130.0, 100.0],
                    bond_type: BondType::Single,
                },
                None,
            )
            .expect("connect A-B");
        let bond_id = merge_rec.added_bond_ids[0];
        assert_eq!(
            center
                .get_xdoc("doc-merge")
                .expect("xdoc")
                .topology
                .fragments
                .len(),
            1
        );

        // Simulate 10 drag frames with identical `tx_group_id = "drag-1"` -> coalesced into 1 Undo step!
        let undo_before_drag = center.get_session("doc-merge").expect("s").undo_stack.len();
        for _ in 0..10 {
            center
                .dispatch(
                    "doc-merge",
                    XcdxCommand::TranslateEntities {
                        atom_ids: vec![a_id, b_id],
                        bond_ids: Vec::new(),
                        graphic_ids: Vec::new(),
                        text_ids: Vec::new(),
                        dx: 5.0,
                        dy: -2.0,
                    },
                    Some("drag-1".to_string()),
                )
                .expect("drag step");
        }
        let undo_after_drag = center.get_session("doc-merge").expect("s").undo_stack.len();
        assert_eq!(
            undo_after_drag,
            undo_before_drag + 1,
            "10 continuous drag frames with same tx_group_id must coalesce into 1 Undo entry"
        );

        // Single undo reverts all 10 drag frames (+50, -20 -> back to [100, 100])!
        center.undo("doc-merge").expect("undo coalesced drag");
        let pos_a = center
            .get_xdoc("doc-merge")
            .expect("xdoc")
            .topology
            .fragments[0]
            .molecule
            .get_atom(a_id)
            .expect("a")
            .pos;
        assert!((pos_a[0] - 100.0).abs() < 1e-4 && (pos_a[1] - 100.0).abs() < 1e-4);

        // Delete the connecting bond -> splits 1 fragment back into 2 disconnected fragments!
        center
            .dispatch(
                "doc-merge",
                XcdxCommand::RemoveEntities {
                    atom_ids: Vec::new(),
                    bond_ids: vec![bond_id],
                    graphic_ids: Vec::new(),
                    text_ids: Vec::new(),
                },
                None,
            )
            .expect("remove bridge bond");
        assert_eq!(
            center
                .get_xdoc("doc-merge")
                .expect("xdoc")
                .topology
                .fragments
                .len(),
            2
        );

        // Undo bond removal -> merges back into 1 fragment!
        center.undo("doc-merge").expect("undo bond removal");
        assert_eq!(
            center
                .get_xdoc("doc-merge")
                .expect("xdoc")
                .topology
                .fragments
                .len(),
            1
        );
    }

    #[test]
    fn test_storage_session_draft_recovery_and_3_tier_indexing() {
        let db = Database::open_in_memory().expect("in-memory sqlite");
        let mut center = CommandCenter::new();
        center
            .open_bytes("tab-1", b"CCO", Some("/tmp/ethanol.smi".to_string()), None)
            .expect("open smiles");
        center
            .dispatch(
                "tab-1",
                XcdxCommand::PlaceStructure {
                    tool_id: "ring_benzene".to_string(),
                    target: StructureTarget::BlankSpace([280.0, 120.0]),
                    rotation_rad: None,
                    scale: None,
                },
                None,
            )
            .expect("add benzene fragment");

        center
            .persist_session_draft("tab-1", &db)
            .expect("persist .xcdx draft");
        let drafts = db.list_session_drafts().expect("list drafts");
        assert_eq!(drafts.len(), 1);
        assert!(drafts[0].is_dirty);

        // Simulate crash & fresh CommandCenter recovery
        let mut recovered_center = CommandCenter::new();
        let rec = recovered_center
            .recover_session_draft(&drafts[0])
            .expect("recover draft");
        assert_eq!(rec.undo_count, 1);
        assert_eq!(
            recovered_center
                .get_xdoc("tab-1")
                .expect("xdoc")
                .topology
                .fragments
                .len(),
            2
        );

        // Save to disk as `.xcdx` and verify 3-tier fragment indexing in SQLite!
        let tmp_xcdx =
            std::env::temp_dir().join(format!("chemdraw_cmd_test_{}.xcdx", std::process::id()));
        let (fmt, fidelity) = recovered_center
            .save_to_disk("tab-1", &tmp_xcdx, None, Some(&db))
            .expect("save .xcdx");
        assert_eq!(fmt, chemdraw_codecs::XcdxFormatKind::Xcdx);
        assert!(fidelity.is_lossless);
        assert!(db.list_session_drafts().expect("drafts cleared").is_empty());

        let indexed_frags = db
            .search_document_fragments("C6H6", Some(70.0), Some(85.0), 10)
            .expect("search indexed fragments");
        assert_eq!(indexed_frags.len(), 1);
        assert_eq!(indexed_frags[0].formula, "C6H6");
        let _ = std::fs::remove_file(&tmp_xcdx);
    }

    #[test]
    fn test_xcdx_mixed_align_distribute_flip_center_undo_redo() {
        use chemdraw_xcdx::{ArrowType, GraphicEntity, Molecule, Selectable, TextSpan};

        let mut center = CommandCenter::new();
        center.open_blank("mixed-layout", None);

        // Two isolated molecules (IDs assigned cleanly)
        center
            .dispatch(
                "mixed-layout",
                XcdxCommand::AddOrCycleBond {
                    start_atom_id: None,
                    start_pos: [100.0, 100.0],
                    end_atom_id: None,
                    end_pos: [140.0, 100.0],
                    bond_type: BondType::Single,
                },
                None,
            )
            .expect("mol1");
        center
            .dispatch(
                "mixed-layout",
                XcdxCommand::AddOrCycleBond {
                    start_atom_id: None,
                    start_pos: [300.0, 200.0],
                    end_atom_id: None,
                    end_pos: [340.0, 200.0],
                    bond_type: BondType::Double,
                },
                None,
            )
            .expect("mol2");

        // Reaction arrow + text box
        let r_arrow = center
            .dispatch(
                "mixed-layout",
                XcdxCommand::AddGraphic {
                    entity: GraphicEntity::Arrow {
                        id: 0,
                        start: [180.0, 150.0],
                        end: [240.0, 150.0],
                        arrow_type: ArrowType::Full,
                        head_size: 1000.0,
                        stroke_width: 1.5,
                        dashed: false,
                        color_idx: Some(0),
                        fill_color_idx: None,
                        shaft_spacing: None,
                        head_width: None,
                        head_center_size: None,
                        center: None,
                        angular_size: None,
                    },
                    z_index: None,
                    stroke_color: None,
                    fill_color: None,
                },
                None,
            )
            .expect("arrow");
        let arrow_id = r_arrow.added_graphic_ids[0];

        let r_tb = center
            .dispatch(
                "mixed-layout",
                XcdxCommand::AddGraphic {
                    entity: GraphicEntity::TextBox {
                        id: 0,
                        pos: [210.0, 120.0],
                        spans: vec![TextSpan::plain("Pd(PPh3)4")],
                        bounding_box: Some([190.0, 110.0, 250.0, 130.0]),
                        justification: None,
                        rotation_deg: 0.0,
                        line_height_pt: None,
                        max_width: None,
                    },
                    z_index: None,
                    stroke_color: None,
                    fill_color: None,
                },
                None,
            )
            .expect("tb");
        let tb_id = r_tb.added_text_ids[0];

        let all_atoms: Vec<usize> = center
            .get_xdoc("mixed-layout")
            .unwrap()
            .topology
            .fragments
            .iter()
            .flat_map(|f| f.molecule.atoms.iter().map(|a| a.id))
            .collect();
        assert_eq!(all_atoms.len(), 4);

        // Align center_y across two fragments + arrow + textbox
        center
            .dispatch(
                "mixed-layout",
                XcdxCommand::AlignEntities {
                    mode: "center_y".to_string(),
                    atom_ids: all_atoms.clone(),
                    graphic_ids: vec![arrow_id],
                    text_ids: vec![tb_id],
                },
                None,
            )
            .expect("align center_y");

        let xdoc_aligned = center.get_xdoc("mixed-layout").unwrap();
        let frag0_cy = (xdoc_aligned.topology.fragments[0].bbox[1]
            + xdoc_aligned.topology.fragments[0].bbox[3])
            * 0.5;
        let frag1_cy = (xdoc_aligned.topology.fragments[1].bbox[1]
            + xdoc_aligned.topology.fragments[1].bbox[3])
            * 0.5;
        let arrow_cy =
            (xdoc_aligned.graphics.nodes[0].bbox[1] + xdoc_aligned.graphics.nodes[0].bbox[3]) * 0.5;
        let tb_b = xdoc_aligned.graphics.text_boxes[0].bounding_box();
        let tb_cy = (tb_b[1] + tb_b[3]) * 0.5;
        assert!((frag0_cy - arrow_cy).abs() < 1e-2);
        assert!((frag1_cy - arrow_cy).abs() < 1e-2);
        assert!((tb_cy - arrow_cy).abs() < 1e-2);

        // Distribute horizontally across frag0, arrow, frag1
        center
            .dispatch(
                "mixed-layout",
                XcdxCommand::DistributeEntities {
                    mode: "horizontal".to_string(),
                    atom_ids: all_atoms.clone(),
                    graphic_ids: vec![arrow_id],
                    text_ids: Vec::new(),
                },
                None,
            )
            .expect("distribute_h");
        let xdoc_dist = center.get_xdoc("mixed-layout").unwrap();
        let c0 = (xdoc_dist.topology.fragments[0].bbox[0]
            + xdoc_dist.topology.fragments[0].bbox[2])
            * 0.5;
        let ca = (xdoc_dist.graphics.nodes[0].bbox[0] + xdoc_dist.graphics.nodes[0].bbox[2]) * 0.5;
        let c1 = (xdoc_dist.topology.fragments[1].bbox[0]
            + xdoc_dist.topology.fragments[1].bbox[2])
            * 0.5;
        assert!(((ca - c0) - (c1 - ca)).abs() < 1e-2);

        // Flip horizontally flips BOTH fragments AND arrow points around shared center
        let arrow_before_flip = xdoc_dist.graphics.nodes[0].entity.clone();
        center
            .dispatch(
                "mixed-layout",
                XcdxCommand::TransformEntities {
                    atom_ids: all_atoms.clone(),
                    bond_ids: Vec::new(),
                    graphic_ids: vec![arrow_id],
                    text_ids: vec![tb_id],
                    angle_rad: 0.0,
                    scale: 1.0,
                    flip_x: true,
                    flip_y: false,
                },
                None,
            )
            .expect("flip_x");
        if let (
            GraphicEntity::Arrow {
                start: s0, end: e0, ..
            },
            GraphicEntity::Arrow {
                start: s1, end: e1, ..
            },
        ) = (
            arrow_before_flip,
            center.get_xdoc("mixed-layout").unwrap().graphics.nodes[0]
                .entity
                .clone(),
        ) {
            // Arrow should now point opposite horizontally (`e1[0] - s1[0] == -(e0[0] - s0[0])`)
            assert!(((e1[0] - s1[0]) + (e0[0] - s0[0])).abs() < 1e-2);
        } else {
            panic!("Expected arrow");
        }

        // CenterOnPage moves overall doc bounds center to page center and Undoes cleanly
        let before_center_bounds =
            crate::diff::compute_document_bounds(center.get_xdoc("mixed-layout").unwrap());
        center
            .dispatch(
                "mixed-layout",
                XcdxCommand::CenterOnPage {
                    atom_ids: Vec::new(),
                    bond_ids: Vec::new(),
                    graphic_ids: Vec::new(),
                    text_ids: Vec::new(),
                },
                None,
            )
            .expect("center_on_page");
        let xdoc_centered = center.get_xdoc("mixed-layout").unwrap();
        let cb = crate::diff::compute_document_bounds(xdoc_centered);
        let pb = xdoc_centered.document.page.bounds;
        assert!((((cb[0] + cb[2]) * 0.5) - ((pb[0] + pb[2]) * 0.5)).abs() < 1e-2);
        assert!((((cb[1] + cb[3]) * 0.5) - ((pb[1] + pb[3]) * 0.5)).abs() < 1e-2);

        center.undo("mixed-layout").expect("undo center");
        let restored =
            crate::diff::compute_document_bounds(center.get_xdoc("mixed-layout").unwrap());
        assert!((restored[0] - before_center_bounds[0]).abs() < 1e-3);
        let _ = Molecule::default();
    }

    #[test]
    fn test_xcdx_reorder_z_text_graphics_and_clipboard_paste() {
        use chemdraw_xcdx::{GraphicEntity, TextSpan};

        let mut center = CommandCenter::new();
        center.open_blank("z-paste", None);

        let r_rect = center
            .dispatch(
                "z-paste",
                XcdxCommand::AddGraphic {
                    entity: GraphicEntity::Rectangle {
                        id: 0,
                        bounds: [100.0, 100.0, 200.0, 180.0],
                        stroke_width: 1.5,
                        filled: true,
                        dashed: false,
                        color_idx: Some(0),
                        fill_color_idx: Some(0),
                        corner_radius: None,
                        shaded: false,
                        shadow_size: None,
                        shadow_dir: None,
                    },
                    z_index: None,
                    stroke_color: Some("#2563eb".to_string()),
                    fill_color: Some("#dbeafe".to_string()),
                },
                None,
            )
            .expect("rect");
        let rect_id = r_rect.added_graphic_ids[0];
        let rect_z_initial = center.get_xdoc("z-paste").unwrap().graphics.nodes[0].z_index;

        let r_tb = center
            .dispatch(
                "z-paste",
                XcdxCommand::UpsertTextBox {
                    id: None,
                    pos: [150.0, 140.0],
                    text: "Solvent".to_string(),
                    font_family: None,
                    font_size: Some(14.0),
                    bold: false,
                    italic: false,
                    underline: false,
                    subscript: false,
                    superscript: false,
                    formula_mode: false,
                    justification: None,
                    color: Some("#dc2626".to_string()),
                    line_height_pt: None,
                    max_width: None,
                    rotation_deg: None,
                    runs: None,
                },
                None,
            )
            .expect("tb");
        let tb_id = r_tb.added_text_ids[0];
        let tb_z_initial = center.get_xdoc("z-paste").unwrap().graphics.text_box_zs[0];
        assert!(tb_z_initial > rect_z_initial);

        // Send textbox to back (lower Z than rect!)
        center
            .dispatch(
                "z-paste",
                XcdxCommand::ReorderZ {
                    entity_ids: vec![tb_id],
                    bring_to_front: false,
                },
                None,
            )
            .expect("send_to_back");
        let xdoc_back = center.get_xdoc("z-paste").unwrap();
        assert_eq!(xdoc_back.graphics.text_box_zs[0], 1);
        assert!(xdoc_back.graphics.nodes[0].z_index > 1);

        // Undo restores initial text_box_zs cleanly
        center.undo("z-paste").expect("undo z");
        assert_eq!(
            center.get_xdoc("z-paste").unwrap().graphics.text_box_zs[0],
            tb_z_initial
        );

        // Build a rich CDXML payload containing molecule + graphic node + textbox and PasteContent
        let mut src_doc = chemdraw_xcdx::XcdxDocument::new_blank();
        let mut m = chemdraw_xcdx::Molecule::new();
        let a1 = m.add_atom("C", [10.0, 10.0]);
        let a2 = m.add_atom("N", [40.0, 10.0]);
        m.add_bond(a1, a2, BondType::Single);
        src_doc.insert_isolated_fragment(m);
        let nid = src_doc.alloc_id();
        src_doc.graphics.nodes.push(chemdraw_xcdx::XcdxGraphicNode {
            id: nid,
            z_index: 5,
            bbox: [0.0, 0.0, 60.0, 30.0],
            resolved_stroke_hex: Some("#000000".to_string()),
            resolved_fill_hex: None,
            asset_path: None,
            entity: GraphicEntity::Rectangle {
                id: nid,
                bounds: [0.0, 0.0, 60.0, 30.0],
                stroke_width: 1.0,
                filled: false,
                dashed: false,
                color_idx: Some(0),
                fill_color_idx: None,
                corner_radius: None,
                shaded: false,
                shadow_size: None,
                shadow_dir: None,
            },
        });
        let tid = src_doc.alloc_id();
        src_doc.graphics.text_boxes.push(GraphicEntity::TextBox {
            id: tid,
            pos: [30.0, 45.0],
            spans: vec![TextSpan::plain("HCl")],
            bounding_box: Some([20.0, 35.0, 45.0, 50.0]),
            justification: None,
            rotation_deg: 0.0,
            line_height_pt: None,
            max_width: None,
        });
        let cdxml = chemdraw_codecs::compile_xcdx_to_cdxml_string(&src_doc);

        let paste_rec = center
            .dispatch(
                "z-paste",
                XcdxCommand::PasteContent {
                    content: cdxml,
                    target_pos: Some([420.0, 320.0]),
                },
                None,
            )
            .expect("paste rich cdxml");
        assert!(!paste_rec.added_atom_ids.is_empty());
        assert!(!paste_rec.added_graphic_ids.is_empty());
        assert!(!paste_rec.added_text_ids.is_empty());
        let final_xdoc = center.get_xdoc("z-paste").unwrap();
        assert_eq!(final_xdoc.topology.fragments.len(), 1);
        assert_eq!(final_xdoc.graphics.nodes.len(), 2);
        assert_eq!(final_xdoc.graphics.text_boxes.len(), 2);
        assert_ne!(paste_rec.added_graphic_ids[0], rect_id);
        let _ = tb_id;
    }

    #[test]
    fn test_xcdx_style_patch_frame_flatten_clear_and_fragment_isolation() {
        let mut center = CommandCenter::new();
        center.open_blank("style-ops", None);

        // Fragment 1 (double bond) + Fragment 2 (untouched single bond)
        let r1 = center
            .dispatch(
                "style-ops",
                XcdxCommand::AddOrCycleBond {
                    start_atom_id: None,
                    start_pos: [100.0, 100.0],
                    end_atom_id: None,
                    end_pos: [140.0, 100.0],
                    bond_type: BondType::Double,
                },
                None,
            )
            .expect("f1");
        let r2 = center
            .dispatch(
                "style-ops",
                XcdxCommand::AddOrCycleBond {
                    start_atom_id: None,
                    start_pos: [260.0, 100.0],
                    end_atom_id: None,
                    end_pos: [300.0, 100.0],
                    bond_type: BondType::Single,
                },
                None,
            )
            .expect("f2");
        let frag2_id_before =
            center.get_xdoc("style-ops").unwrap().topology.fragments[1].fragment_id;

        // Apply structure action ONLY on fragment 1 bond -> fragment 2 preserves exact ID & bond
        let sa = center
            .dispatch(
                "style-ops",
                XcdxCommand::ApplyStructureAction {
                    action: "toggle_aromatic".to_string(),
                    atom_ids: r1.added_atom_ids.clone(),
                    bond_ids: r1.added_bond_ids.clone(),
                    extra: None,
                },
                None,
            )
            .expect("structure action");
        assert_eq!(sa.changed_count, 1);
        let doc_after_sa = center.get_xdoc("style-ops").unwrap();
        assert_eq!(doc_after_sa.topology.fragments.len(), 2);
        assert_eq!(
            doc_after_sa.topology.fragments[1].fragment_id,
            frag2_id_before
        );
        assert_eq!(
            doc_after_sa.topology.fragments[0].molecule.bonds[0].bond_type,
            BondType::Aromatic
        );
        assert_eq!(
            doc_after_sa.topology.fragments[1].molecule.bonds[0].bond_type,
            BondType::Single
        );

        // AddFrame around fragment 1
        let frame_rec = center
            .dispatch(
                "style-ops",
                XcdxCommand::AddFrame {
                    frame_type: "round_rect".to_string(),
                    atom_ids: r1.added_atom_ids.clone(),
                    bond_ids: r1.added_bond_ids.clone(),
                    graphic_ids: Vec::new(),
                    text_ids: Vec::new(),
                    color: Some("#0f172a".to_string()),
                },
                None,
            )
            .expect("add frame");
        let frame_id = frame_rec.added_graphic_ids[0];

        // PatchSelectionStyle applies stroke + fill to frame + color to atom
        center
            .dispatch(
                "style-ops",
                XcdxCommand::PatchSelectionStyle {
                    atom_ids: vec![r2.added_atom_ids[0]],
                    bond_ids: Vec::new(),
                    graphic_ids: vec![frame_id],
                    text_ids: Vec::new(),
                    color: Some("#e11d48".to_string()),
                    fill_color: Some("#cffafe".to_string()),
                    font_family: None,
                    font_size: None,
                    bold: None,
                    italic: None,
                    underline: None,
                    subscript: None,
                    superscript: None,
                    alignment: None,
                    line_height_pt: None,
                    max_width: None,
                    rotation_deg: None,
                    stroke_style: Some("dashed".to_string()),
                    arrowhead_end: None,
                    fill_style: None,
                    line_width: Some(2.0),
                },
                None,
            )
            .expect("patch style");
        let styled_node = &center.get_xdoc("style-ops").unwrap().graphics.nodes[0];
        assert_eq!(styled_node.resolved_stroke_hex.as_deref(), Some("#e11d48"));
        assert_eq!(styled_node.resolved_fill_hex.as_deref(), Some("#cffafe"));

        // ClearDocument clears ALL fragments & graphics & restores cleanly on Undo
        center
            .dispatch("style-ops", XcdxCommand::ClearDocument, None)
            .expect("clear doc");
        let cleared = center.get_xdoc("style-ops").unwrap();
        assert!(cleared.topology.fragments.is_empty());
        assert!(cleared.graphics.nodes.is_empty());

        center.undo("style-ops").expect("undo clear");
        let restored = center.get_xdoc("style-ops").unwrap();
        assert_eq!(restored.topology.fragments.len(), 2);
        assert_eq!(restored.graphics.nodes.len(), 1);
    }

    #[test]
    fn test_rich_text_upsert_formula_justify_and_export() {
        use chemdraw_render::{
            SceneNodeKind, TextAlign, build_render_scene, render_xcdx_document_to_svg,
        };
        use chemdraw_xcdx::TextRun;

        let mut center = CommandCenter::new();
        center.open_blank("text-ops", None);

        // 1. Create a wrapped Justified TextBox + verify tight wrapped bbox + SVG word-spacing output
        let rec1 = center
            .dispatch(
                "text-ops",
                XcdxCommand::UpsertTextBox {
                    id: None,
                    pos: [80.0, 100.0],
                    text: "Selective Pd-catalyzed cross coupling reaction under mild conditions"
                        .to_string(),
                    font_family: Some("Arial".to_string()),
                    font_size: Some(12.0),
                    bold: false,
                    italic: false,
                    underline: false,
                    subscript: false,
                    superscript: false,
                    formula_mode: false,
                    justification: Some("justify".to_string()),
                    color: Some("#0f172a".to_string()),
                    line_height_pt: Some(16.0),
                    max_width: Some(110.0),
                    rotation_deg: Some(0.0),
                    runs: None,
                },
                None,
            )
            .expect("create wrapped justified textbox");
        let tid1 = rec1.added_text_ids[0];

        let doc1 = center.get_xdoc("text-ops").expect("doc exists");
        let merged1 = doc1.merged_molecule();
        assert_eq!(merged1.texts.len(), 1);
        assert_eq!(merged1.texts[0].max_width, Some(110.0));
        assert_eq!(merged1.texts[0].alignment.as_deref(), Some("justify"));

        let scene = build_render_scene(doc1, &[]);
        let text_nodes: Vec<_> = scene
            .nodes
            .iter()
            .filter_map(|n| match &n.kind {
                SceneNodeKind::Text(tb) => Some(tb),
                _ => None,
            })
            .collect();
        assert_eq!(text_nodes.len(), 1);
        assert_eq!(text_nodes[0].align, TextAlign::Justify);
        assert!(
            text_nodes[0].lines.len() >= 2,
            "wrapped box should break into >= 2 lines"
        );

        let svg = render_xcdx_document_to_svg(doc1, false);
        assert!(svg.contains("<text"));

        // 2. Edit TextBox with formula_mode: true -> creates subscript/superscript spans
        center
            .dispatch(
                "text-ops",
                XcdxCommand::UpsertTextBox {
                    id: Some(tid1),
                    pos: [80.0, 100.0],
                    text: "H2SO4 / SO4^2-".to_string(),
                    font_family: Some("Arial".to_string()),
                    font_size: Some(12.0),
                    bold: false,
                    italic: false,
                    underline: false,
                    subscript: false,
                    superscript: false,
                    formula_mode: true,
                    justification: Some("left".to_string()),
                    color: Some("#0f172a".to_string()),
                    line_height_pt: Some(14.0),
                    max_width: None,
                    rotation_deg: None,
                    runs: None,
                },
                None,
            )
            .expect("upsert formula textbox");

        let xdoc_formula = center.get_xdoc("text-ops").expect("doc exists");
        let chemdraw_xcdx::GraphicEntity::TextBox { spans, .. } =
            &xdoc_formula.graphics.text_boxes[0]
        else {
            panic!("expected textbox");
        };
        assert!(spans.iter().any(|s| s.is_subscript && s.text == "2"));
        assert!(spans.iter().any(|s| s.is_superscript && s.text == "2-"));

        // 3. Edit TextBox with explicit per-run styling (underline + bold + color) & check FormatFormula on atom
        let mut atom_rec = center
            .dispatch(
                "text-ops",
                XcdxCommand::AddAtom {
                    element: "C".to_string(),
                    pos: [220.0, 120.0],
                    charge: 0,
                    isotope: None,
                },
                None,
            )
            .expect("add atom");
        let aid = atom_rec.added_atom_ids.pop().expect("added atom id");
        center
            .dispatch(
                "text-ops",
                XcdxCommand::SetAtomProps {
                    atom_id: aid,
                    element: None,
                    charge: None,
                    isotope: None,
                    radical: None,
                    custom_label: Some(Some("CH2Cl2".to_string())),
                },
                None,
            )
            .expect("set custom atom label");
        center
            .dispatch(
                "text-ops",
                XcdxCommand::ApplyChemTool {
                    payload: serde_json::from_value(serde_json::json!({
                        "action": "TextOperation",
                        "payload": { "op": { "type": "FormatFormula", "payload": { "atom_id": aid } } }
                    }))
                    .expect("valid chem tool payload"),
                },
                None,
            )
            .expect("format atom formula");
        let formatted_atom = &center
            .get_xdoc("text-ops")
            .expect("doc exists")
            .topology
            .fragments[0]
            .molecule
            .atoms[0];
        let fspans = &formatted_atom.formatted_spans;
        assert!(fspans.iter().any(|s| s.is_subscript && s.text == "2"));

        // 4. Rich per-run UpsertTextBox with underline + color
        center
            .dispatch(
                "text-ops",
                XcdxCommand::UpsertTextBox {
                    id: Some(tid1),
                    pos: [80.0, 100.0],
                    text: "BoldUnder".to_string(),
                    font_family: Some("Times New Roman".to_string()),
                    font_size: Some(14.0),
                    bold: false,
                    italic: false,
                    underline: false,
                    subscript: false,
                    superscript: false,
                    formula_mode: false,
                    justification: Some("center".to_string()),
                    color: Some("#0f172a".to_string()),
                    line_height_pt: None,
                    max_width: None,
                    rotation_deg: Some(15.0),
                    runs: Some(vec![
                        TextRun {
                            text: "Bold".to_string(),
                            font_family: None,
                            font_size: None,
                            bold: Some(true),
                            italic: Some(false),
                            underline: Some(false),
                            subscript: Some(false),
                            superscript: Some(false),
                            color: Some("#dc2626".to_string()),
                        },
                        TextRun {
                            text: "Under".to_string(),
                            font_family: None,
                            font_size: None,
                            bold: Some(false),
                            italic: Some(false),
                            underline: Some(true),
                            subscript: Some(false),
                            superscript: Some(false),
                            color: None,
                        },
                    ]),
                },
                None,
            )
            .expect("rich runs upsert");
        let chemdraw_xcdx::GraphicEntity::TextBox {
            spans: r_spans,
            rotation_deg,
            ..
        } = &center
            .get_xdoc("text-ops")
            .expect("doc exists")
            .graphics
            .text_boxes[0]
        else {
            panic!("expected textbox");
        };
        assert_eq!(r_spans.len(), 2);
        assert!(r_spans[0].is_bold);
        assert!(r_spans[1].is_underline);
        assert_eq!(*rotation_deg, 15.0);
    }

    #[test]
    fn test_extended_props_reaction_autonumber_and_doc_extra_undo_redo() {
        use chemdraw_xcdx::{BracketType, GraphicEntity};

        let mut center = CommandCenter::new();
        center.open_blank("plugin-cmd", None);

        let r1 = center
            .dispatch(
                "plugin-cmd",
                XcdxCommand::AddOrCycleBond {
                    start_atom_id: None,
                    start_pos: [80.0, 140.0],
                    end_atom_id: None,
                    end_pos: [120.0, 140.0],
                    bond_type: BondType::Single,
                },
                None,
            )
            .expect("reactant");
        let _r2 = center
            .dispatch(
                "plugin-cmd",
                XcdxCommand::AddOrCycleBond {
                    start_atom_id: None,
                    start_pos: [300.0, 140.0],
                    end_atom_id: None,
                    end_pos: [340.0, 140.0],
                    bond_type: BondType::Double,
                },
                None,
            )
            .expect("product");

        // 1. SetAtomExtendedProps + SetBondProps
        let target_atom = r1.added_atom_ids[0];
        let target_bond = r1.added_bond_ids[0];
        center
            .dispatch(
                "plugin-cmd",
                XcdxCommand::SetAtomExtendedProps {
                    atom_id: target_atom,
                    element: Some("N".to_string()),
                    charge: Some(1),
                    isotope: Some(Some(15)),
                    radical: Some(false),
                    explicit_hydrogens: Some(Some(2)),
                    custom_label: None,
                    substituents: Some(Some("FreeSites".to_string())),
                    free_sites: Some(Some(1)),
                    ring_bond_count: Some(Some("NoRingBonds".to_string())),
                    unsaturation: None,
                    abnormal_valence: Some(true),
                    enhanced_stereo: Some(Some("OR".to_string())),
                    stereo_group: Some(Some(1)),
                    reaction_change: None,
                    reaction_stereo: None,
                    isotopic_abundance: None,
                    color: Some("#2563eb".to_string()),
                },
                None,
            )
            .expect("set extended atom props");

        center
            .dispatch(
                "plugin-cmd",
                XcdxCommand::SetBondProps {
                    bond_id: target_bond,
                    bond_type: Some(BondType::Wedge),
                    swap_direction: false,
                    stereo: Some(Some("Up".to_string())),
                    topology: Some(Some("Chain".to_string())),
                    reaction_center: Some(Some("MakeOrBreak".to_string())),
                    double_position: None,
                    line_width: Some(1.6),
                    color: None,
                },
                None,
            )
            .expect("set bond props");

        // 2. Bracket polymer SRU properties projected into merged_molecule()
        let brk_rec = center
            .dispatch(
                "plugin-cmd",
                XcdxCommand::AddGraphic {
                    entity: GraphicEntity::Bracket {
                        id: 0,
                        bounds: [70.0, 120.0, 130.0, 160.0],
                        bracket_type: BracketType::Square,
                        charge_label: Some("n".to_string()),
                        color_idx: None,
                        lip_size: None,
                        single_sided: false,
                    },
                    z_index: None,
                    stroke_color: None,
                    fill_color: None,
                },
                None,
            )
            .expect("add bracket");
        let brk_id = brk_rec.added_graphic_ids[0];
        center
            .dispatch(
                "plugin-cmd",
                XcdxCommand::UpdateBracketProps {
                    id: brk_id,
                    bracket_type: Some("curly".to_string()),
                    subscript: Some(Some("m".to_string())),
                    usage: Some("Copolymer".to_string()),
                    repeat_pattern: Some("HeadToHead".to_string()),
                    flip_type: Some("Flip".to_string()),
                    color: Some("#7c3aed".to_string()),
                },
                None,
            )
            .expect("update bracket props");

        // 3. Autonumber reaction + SetDocumentExtra R-Logic + Undo
        center
            .dispatch(
                "plugin-cmd",
                XcdxCommand::ApplyStructureAction {
                    action: "autonumber_reaction".to_string(),
                    atom_ids: Vec::new(),
                    bond_ids: Vec::new(),
                    extra: None,
                },
                None,
            )
            .expect("autonumber");

        center
            .dispatch(
                "plugin-cmd",
                XcdxCommand::SetDocumentExtra {
                    key: "r_logic_rules".to_string(),
                    value: Some(serde_json::json!([{"r_group": "R2", "occurrence": "0, 1", "rest_h": true, "if_then": "IF R1"}])),
                },
                None,
            )
            .expect("set r_logic_rules");

        let xdoc = center.get_xdoc("plugin-cmd").expect("doc exists");
        assert_eq!(xdoc.graphics.text_boxes.len(), 2);
        assert!(xdoc.document.extra.contains_key("r_logic_rules"));
        let merged = xdoc.merged_molecule();
        assert_eq!(merged.brackets[0].usage.as_deref(), Some("Copolymer"));
        assert_eq!(
            merged.brackets[0].repeat_pattern.as_deref(),
            Some("HeadToHead")
        );

        center.undo("plugin-cmd").expect("undo r_logic");
        center.undo("plugin-cmd").expect("undo autonumber");
        let after_undo = center.get_xdoc("plugin-cmd").expect("doc exists");
        assert!(after_undo.graphics.text_boxes.is_empty());
        assert!(!after_undo.document.extra.contains_key("r_logic_rules"));
    }

    #[test]
    fn test_undo_labels_and_dual_mode_repeat_last_action() {
        let mut center = CommandCenter::new();
        center.open_blank("repeat-doc", None);

        let r1 = center
            .dispatch(
                "repeat-doc",
                XcdxCommand::AddAtom {
                    element: "C".to_string(),
                    pos: [120.0, 120.0],
                    charge: 0,
                    isotope: None,
                },
                None,
            )
            .expect("atom 1");
        assert_eq!(r1.undo_label.as_deref(), Some("AddAtom"));
        assert!(r1.can_repeat);

        let r2 = center
            .dispatch(
                "repeat-doc",
                XcdxCommand::AddAtom {
                    element: "C".to_string(),
                    pos: [160.0, 120.0],
                    charge: 0,
                    isotope: None,
                },
                None,
            )
            .expect("atom 2");
        let aid1 = r1.added_atom_ids[0];
        let aid2 = r2.added_atom_ids[0];

        // SetAtomProps on atom 1 -> Nitrogen, then Repeat on atom 2 -> Nitrogen!
        center
            .dispatch(
                "repeat-doc",
                XcdxCommand::SetAtomProps {
                    atom_id: aid1,
                    element: Some("N".to_string()),
                    charge: None,
                    isotope: None,
                    radical: None,
                    custom_label: None,
                },
                None,
            )
            .expect("set N on atom 1");

        let rep = center
            .repeat_last_action("repeat-doc", &[aid2], &[], &[], &[])
            .expect("repeat ok")
            .expect("repeat receipt");
        assert_eq!(rep.undo_label.as_deref(), Some("SetAtomProps"));
        let merged = center
            .get_xdoc("repeat-doc")
            .expect("doc")
            .merged_molecule();
        assert_eq!(merged.atoms.iter().filter(|a| a.element == "N").count(), 2);

        // After Undo, Repeat Last Action acts as Redo!
        let undone = center.undo("repeat-doc").expect("undo");
        assert_eq!(undone.redo_label.as_deref(), Some("SetAtomProps"));
        let redone = center
            .repeat_last_action("repeat-doc", &[], &[], &[], &[])
            .expect("repeat redo ok")
            .expect("redo receipt");
        assert!(!redone.can_redo);
        let merged_after = center
            .get_xdoc("repeat-doc")
            .expect("doc")
            .merged_molecule();
        assert_eq!(
            merged_after
                .atoms
                .iter()
                .filter(|a| a.element == "N")
                .count(),
            2
        );
    }

    #[test]
    fn test_rdkit_structure_ops_expand_contract_aromatic_3d_and_undo() {
        use chemdraw_bridge::structures::StructureTarget;
        use chemdraw_xcdx::BondType;

        let mut center = CommandCenter::new();
        center.open_blank("struct-rdkit", None);

        // 1. Place Kekule benzene ring -> RDKit toggle_aromatic alternates Kekule <-> Aromatic & Undoes cleanly
        let ring_rec = center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::PasteContent {
                    content: "C1=CC=CC=C1".to_string(),
                    target_pos: Some([180.0, 180.0]),
                },
                None,
            )
            .expect("place benzene");
        let _ = StructureTarget::Atom;
        assert_eq!(ring_rec.added_atom_ids.len(), 6);

        center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::ApplyStructureAction {
                    action: "toggle_aromatic".to_string(),
                    atom_ids: Vec::new(),
                    bond_ids: Vec::new(),
                    extra: None,
                },
                None,
            )
            .expect("toggle aromatic");
        let mol_arom = center.get_xdoc("struct-rdkit").unwrap().merged_molecule();
        assert!(
            mol_arom
                .bonds
                .iter()
                .all(|b| b.bond_type == BondType::Aromatic)
        );

        // Toggle back -> Kekule alternating 3 Single + 3 Double bonds (not naive idx % 2!)
        center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::ApplyStructureAction {
                    action: "toggle_aromatic".to_string(),
                    atom_ids: Vec::new(),
                    bond_ids: Vec::new(),
                    extra: None,
                },
                None,
            )
            .expect("toggle kekule");
        let mol_kek = center.get_xdoc("struct-rdkit").unwrap().merged_molecule();
        let double_count = mol_kek
            .bonds
            .iter()
            .filter(|b| b.bond_type == BondType::Double)
            .count();
        let single_count = mol_kek
            .bonds
            .iter()
            .filter(|b| b.bond_type == BondType::Single)
            .count();
        assert_eq!(double_count, 3);
        assert_eq!(single_count, 3);

        // 2. Sprout substituent, label as `COOH`, then `expand_labels` -> grows real C(=O)O 3-atom subgraph!
        let sprout_rec = center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::SproutBond {
                    atom_id: ring_rec.added_atom_ids[0],
                    bond_type: BondType::Single,
                    element: "C".to_string(),
                    angle_rad: None,
                },
                None,
            )
            .expect("sprout C");
        let sub_aid = sprout_rec.added_atom_ids[0];
        center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::SetAtomProps {
                    atom_id: sub_aid,
                    element: None,
                    charge: None,
                    isotope: None,
                    radical: None,
                    custom_label: Some(Some("COOH".to_string())),
                },
                None,
            )
            .expect("label COOH");

        center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::ApplyStructureAction {
                    action: "expand_labels".to_string(),
                    atom_ids: vec![sub_aid],
                    bond_ids: Vec::new(),
                    extra: None,
                },
                None,
            )
            .expect("expand COOH");
        let mol_expanded = center.get_xdoc("struct-rdkit").unwrap().merged_molecule();
        assert_eq!(mol_expanded.atoms.len(), 9); // 6 ring C + 1 C + 2 O!
        assert_eq!(
            mol_expanded
                .atoms
                .iter()
                .filter(|a| a.element == "O")
                .count(),
            2
        );

        // Contract the 3 carboxyl atoms back -> RDKit recognizes `COOH`!
        let carboxyl_ids: Vec<usize> = mol_expanded
            .atoms
            .iter()
            .filter(|a| !ring_rec.added_atom_ids.contains(&a.id))
            .map(|a| a.id)
            .collect();
        assert_eq!(carboxyl_ids.len(), 3);
        center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::ApplyStructureAction {
                    action: "contract_labels".to_string(),
                    atom_ids: carboxyl_ids,
                    bond_ids: Vec::new(),
                    extra: None,
                },
                None,
            )
            .expect("contract carboxyl");
        let mol_contracted = center.get_xdoc("struct-rdkit").unwrap().merged_molecule();
        assert_eq!(mol_contracted.atoms.len(), 7);
        assert!(
            mol_contracted
                .atoms
                .iter()
                .any(|a| a.custom_label.as_deref() == Some("COOH"))
        );

        // Single-step Undo restores the 9-atom expanded benzoic acid!
        center.undo("struct-rdkit").expect("undo contract");
        assert_eq!(
            center
                .get_xdoc("struct-rdkit")
                .unwrap()
                .merged_molecule()
                .atoms
                .len(),
            9
        );

        // 3. Multi-center organometallic attachment & 3D geometric measurement stamp + Undo
        center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::ApplyStructureAction {
                    action: "add_multicenter".to_string(),
                    atom_ids: ring_rec.added_atom_ids.clone(),
                    bond_ids: Vec::new(),
                    extra: Some("Fe".to_string()),
                },
                None,
            )
            .expect("add multicenter");
        assert!(
            center
                .get_xdoc("struct-rdkit")
                .unwrap()
                .merged_molecule()
                .atoms
                .iter()
                .any(|a| a.element == "Fe")
        );
        center.undo("struct-rdkit").expect("undo multicenter");

        center
            .dispatch(
                "struct-rdkit",
                XcdxCommand::ApplyStructureAction {
                    action: "stamp_3d_property".to_string(),
                    atom_ids: vec![ring_rec.added_atom_ids[0], ring_rec.added_atom_ids[1]],
                    bond_ids: Vec::new(),
                    extra: Some("distance".to_string()),
                },
                None,
            )
            .expect("stamp 3D distance");
        assert_eq!(
            center
                .get_xdoc("struct-rdkit")
                .unwrap()
                .graphics
                .text_boxes
                .len(),
            1
        );
        center.undo("struct-rdkit").expect("undo 3D stamp");
        assert!(
            center
                .get_xdoc("struct-rdkit")
                .unwrap()
                .graphics
                .text_boxes
                .is_empty()
        );
    }
}
