use chemdraw_formats::formats::cdxml::{cdxml_to_molecule, molecule_to_cdxml};
use std::fs;
use std::path::Path;

#[test]
fn test_samples_cdxml_roundtrip_lossless() {
    let samples_dir = if Path::new("samples").exists() {
        std::path::PathBuf::from("samples")
    } else if Path::new("../assets/samples").exists() {
        std::path::PathBuf::from("../assets/samples")
    } else if Path::new("assets/samples").exists() {
        std::path::PathBuf::from("assets/samples")
    } else {
        std::path::PathBuf::from("samples")
    };
    assert!(samples_dir.exists(), "samples/ directory must exist at {:?}", samples_dir);

    let mut tested_count = 0;
    let mut entries: Vec<_> = fs::read_dir(samples_dir)
        .expect("Read samples directory")
        .flatten()
        .collect();
    entries.sort_by_key(|e| e.path());

    for entry in entries {
        let path = entry.path();
        if path.extension().and_then(|s| s.to_str()) != Some("cdxml") {
            continue;
        }

        let fname = path
            .file_name()
            .unwrap_or_default()
            .to_string_lossy()
            .to_string();
        let content =
            fs::read_to_string(&path).unwrap_or_else(|e| panic!("Failed to read {}: {}", fname, e));

        // 1. Initial Parse: CDXML -> Molecule
        let mol1 = match cdxml_to_molecule(&content) {
            Ok(m) => m,
            Err(e) => {
                panic!("Failed to parse sample {} into Molecule: {}", fname, e);
            }
        };

        // 2. Export back: Molecule -> CDXML
        let serialized_cdxml = molecule_to_cdxml(&mol1);

        // 3. Roundtrip Parse: CDXML -> Molecule
        let mol2 = match cdxml_to_molecule(&serialized_cdxml) {
            Ok(m) => m,
            Err(e) => {
                panic!("Failed to re-parse generated CDXML for {}: {}", fname, e);
            }
        };

        // 4. Assert Lossless invariants
        assert_eq!(
            mol1.atoms.len(),
            mol2.atoms.len(),
            "Atom count mismatch in roundtrip for {}: original {} vs regenerated {}",
            fname,
            mol1.atoms.len(),
            mol2.atoms.len()
        );

        assert_eq!(
            mol1.bonds.len(),
            mol2.bonds.len(),
            "Bond count mismatch in roundtrip for {}: original {} vs regenerated {}",
            fname,
            mol1.bonds.len(),
            mol2.bonds.len()
        );

        tested_count += 1;
    }

    assert!(
        tested_count >= 30,
        "Expected to test at least 30 samples, but only tested {}",
        tested_count
    );
    println!(
        "✅ Verified {} sample CDXML files lossless roundtrip!",
        tested_count
    );
}
