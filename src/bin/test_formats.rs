//! Integration test binary: Validates end-to-end multi-format export & import
//! (.cdxml, .mol) across molecules.

use chemdraw_rs::chem::{BondType, Element, Molecule};
use chemdraw_rs::features::{
    cdxml_to_molecule, export_molfile_v2000, molecule_to_cdxml,
};
use std::fs;

fn main() {
    println!("🧪 Starting ChemDraw Multi-Format Integration Suite...");

    // 1. Build an Aspirin molecule
    let mut aspirin = Molecule::new();
    let c1 = aspirin.add_atom(Element::C, [200.0, 200.0]);
    let c2 = aspirin.add_atom(Element::C, [240.0, 200.0]);
    let o1 = aspirin.add_atom(Element::O, [260.0, 230.0]);
    let o2 = aspirin.add_atom(Element::O, [260.0, 170.0]);
    aspirin.add_bond(c1, c2, BondType::Single);
    aspirin.add_bond(c2, o1, BondType::Single);
    aspirin.add_bond(c2, o2, BondType::Double);

    // Test CDXML Roundtrip
    let cdxml_str = molecule_to_cdxml(&aspirin);
    let _ = fs::create_dir_all("test");
    fs::write("test/integration_aspirin.cdxml", &cdxml_str)
        .expect("Failed to write integration_aspirin.cdxml");
    let mol_from_cdxml = cdxml_to_molecule(&cdxml_str).expect("Failed to parse generated CDXML");
    assert_eq!(mol_from_cdxml.atoms.len(), aspirin.atoms.len());
    assert_eq!(mol_from_cdxml.bonds.len(), aspirin.bonds.len());
    println!(
        "  ✅ CDXML Roundtrip verified ({} atoms, {} bonds)",
        mol_from_cdxml.atoms.len(),
        mol_from_cdxml.bonds.len()
    );

    // Test Molfile export
    let mol_str = export_molfile_v2000(&aspirin, "Aspirin");
    fs::write("test/integration_aspirin.mol", &mol_str)
        .expect("Failed to write integration_aspirin.mol");
    assert!(mol_str.contains("V2000"));
    println!("  ✅ Molfile V2000 export verified");

    println!("🎉 Multi-format test suite completed successfully!");
}
