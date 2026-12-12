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
            ids.push(mol.add_atom("C", [center[0] + 14.4 * ang.cos(), center[1] + 14.4 * ang.sin()]));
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
        let all_ids: std::collections::HashSet<usize> = f1_atoms
            .iter()
            .chain(f2_atoms.iter())
            .copied()
            .collect();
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
}
