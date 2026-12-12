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
}
