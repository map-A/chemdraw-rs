//! Integration test binary: Validates end-to-end multi-format export & import
//! (.xcdx, .cdxml, .cdx) across small molecules and ultra-large lattices.

use chemdraw_rs::chem::{BondType, Element, Molecule};
use chemdraw_rs::features::{
    XcdxPackage, cdx_to_molecule, cdxml_to_molecule, molecule_to_cdx, molecule_to_cdxml,
    read_xcdx_package, write_xcdx_package,
};
use std::fs;

fn main() {
    println!("🧪 Starting ChemDraw & XCDX Multi-Format Integration Suite...");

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

    // Test CDX Binary Roundtrip
    let cdx_bytes = molecule_to_cdx(&aspirin);
    fs::write("test/integration_aspirin.cdx", &cdx_bytes)
        .expect("Failed to write integration_aspirin.cdx");
    let mol_from_cdx = cdx_to_molecule(&cdx_bytes).expect("Failed to parse generated CDX");
    assert_eq!(mol_from_cdx.atoms.len(), aspirin.atoms.len());
    assert_eq!(mol_from_cdx.bonds.len(), aspirin.bonds.len());
    println!(
        "  ✅ CDX Binary Roundtrip verified ({} atoms, {} bonds)",
        mol_from_cdx.atoms.len(),
        mol_from_cdx.bonds.len()
    );

    // Test XCDX Package Roundtrip
    let mut pkg = XcdxPackage::from_molecule(aspirin.clone());
    pkg.document.title = "Aspirin Integration Test".to_string();
    pkg.spectra.insert(
        "sample_1h.jdx".to_string(),
        "##TITLE=1H Aspirin\n##END=\n".to_string(),
    );
    let xcdx_bytes = write_xcdx_package(&pkg).expect("Failed to write XCDX package");
    fs::write("test/integration_aspirin.xcdx", &xcdx_bytes)
        .expect("Failed to write integration_aspirin.xcdx");
    let pkg_read = read_xcdx_package(&xcdx_bytes).expect("Failed to read XCDX package");
    assert_eq!(pkg_read.molecule.atoms.len(), aspirin.atoms.len());
    assert_eq!(pkg_read.document.title, "Aspirin Integration Test");
    assert!(pkg_read.spectra.contains_key("sample_1h.jdx"));
    println!(
        "  ✅ XCDX Package Roundtrip verified (JSON mode, {} atoms)",
        pkg_read.molecule.atoms.len()
    );

    // 2. Test Mega 50k Nanolattice with XCDX Binary Chunking
    if let Ok(data) = fs::read_to_string("test/extreme_50k_nanolattice.json") {
        println!("  ⚡ Testing 50,000-Atom Nanolattice with XCDX adaptive chunking...");
        let big_mol: Molecule = serde_json::from_str(&data).expect("Parse 50k json failed");
        let t0 = std::time::Instant::now();
        let big_pkg = XcdxPackage::from_molecule(big_mol);
        let big_xcdx_bytes = write_xcdx_package(&big_pkg).expect("Failed to pack 50k XCDX");
        let pack_time = t0.elapsed();
        fs::write("test/extreme_50k_nanolattice.xcdx", &big_xcdx_bytes)
            .expect("Failed to write extreme_50k_nanolattice.xcdx");

        let t1 = std::time::Instant::now();
        let big_pkg_read = read_xcdx_package(&big_xcdx_bytes).expect("Failed to unpack 50k XCDX");
        let unpack_time = t1.elapsed();

        assert_eq!(big_pkg_read.molecule.atoms.len(), 50000);
        println!(
            "  🚀 50k Nanolattice XCDX Packed in {:.2}ms (Size: {:.2} MB), Unpacked in {:.2}ms",
            pack_time.as_secs_f64() * 1000.0,
            big_xcdx_bytes.len() as f64 / (1024.0 * 1024.0),
            unpack_time.as_secs_f64() * 1000.0
        );
    }

    println!("\n🎉 ALL MULTI-FORMAT INTEGRATION TESTS PASSED SUCCESFULLY!");
}
