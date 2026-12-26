//! Re-exports the authoritative `chemdraw-plugins::rdkit_engine` worker so Tauri IPC commands
//! and crate algorithms share one persistent RDKit daemon process without duplicating logic in `src-tauri`.

pub use chemdraw_plugins::{compute_inchi_and_key, inchi_to_2d_molblock, try_lookup_iupac_smiles};

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_rdkit_inchi_and_inchikey_roundtrip() {
        if chemdraw_plugins::find_embedded_python_path().is_none() {
            return;
        }
        let (inchi, inchikey) =
            compute_inchi_and_key("", "CC(=O)Oc1ccccc1C(=O)O").expect("compute aspirin InChI");
        assert!(inchi.starts_with("InChI=1S/C9H8O4/"));
        assert_eq!(inchikey, "BSYNRYMUTXBXSQ-UHFFFAOYSA-N");

        let (molblock, smi) = inchi_to_2d_molblock(&inchi).expect("InChI -> 2D MolBlock");
        assert!(molblock.contains("V2000"));
        assert!(!smi.is_empty());
    }
}
