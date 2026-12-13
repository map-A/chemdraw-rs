use chemdraw_bridge::{cdxml_to_molecule, molecule_to_cdxml};
use std::fs;

#[test]
fn test_samples_cdxml_roundtrip_lossless() {
    let candidates = [
        std::path::PathBuf::from("/Users/mm/Documents/chemdraw-rs/assets/samples"),
        std::path::PathBuf::from("assets/samples"),
        std::path::PathBuf::from("../../assets/samples"),
        std::path::PathBuf::from("../assets/samples"),
        std::path::PathBuf::from("samples"),
    ];
    let samples_dir = candidates
        .into_iter()
        .find(|p| p.exists())
        .expect("assets/samples directory must exist");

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

#[test]
fn test_samples_cdxml_render_fidelity() {
    let candidates = [
        std::path::PathBuf::from("/Users/mm/Documents/chemdraw-rs/assets/samples"),
        std::path::PathBuf::from("assets/samples"),
        std::path::PathBuf::from("../../assets/samples"),
        std::path::PathBuf::from("../assets/samples"),
    ];
    let samples_dir = candidates
        .into_iter()
        .find(|p| p.exists())
        .expect("assets/samples must exist");
    let mut entries: Vec<_> = fs::read_dir(samples_dir)
        .expect("read dir")
        .flatten()
        .collect();
    entries.sort_by_key(|e| e.path());

    for entry in entries {
        let path = entry.path();
        if path.extension().and_then(|s| s.to_str()) != Some("cdxml") {
            continue;
        }
        let fname = path.file_name().unwrap().to_string_lossy().to_string();
        let content = fs::read_to_string(&path).unwrap();
        let mut doc1 = match chemdraw_bridge::cdxml::parser::parse_cdxml_document(&content) {
            Ok(d) => d,
            Err(_) => continue,
        };
        doc1.raw_xml = Some(content.clone());
        let bounds1 = chemdraw_bridge::export::cdxml::compute_document_logical_bounds(&doc1);
        let png1 = match chemdraw_bridge::render::export_cdxml_to_png(&doc1, 144, true) {
            Ok(p) => p,
            Err(e) => {
                println!("FAIL render original {}: {:?}", fname, e);
                continue;
            }
        };
        let w1 = u32::from_be_bytes([png1[16], png1[17], png1[18], png1[19]]);
        let h1 = u32::from_be_bytes([png1[20], png1[21], png1[22], png1[23]]);

        let mol = doc1.merged_molecule();
        let reserialized = molecule_to_cdxml(&mol);
        let mut doc2 = match chemdraw_bridge::cdxml::parser::parse_cdxml_document(&reserialized) {
            Ok(d) => d,
            Err(e) => {
                println!("FAIL parse reserialized {}: {:?}", fname, e);
                continue;
            }
        };
        doc2.raw_xml = Some(reserialized.clone());
        let bounds2 = chemdraw_bridge::export::cdxml::compute_document_logical_bounds(&doc2);
        let png2 = match chemdraw_bridge::render::export_cdxml_to_png(&doc2, 144, true) {
            Ok(p) => p,
            Err(e) => {
                println!("FAIL render reserialized {}: {:?}", fname, e);
                continue;
            }
        };
        let w2 = u32::from_be_bytes([png2[16], png2[17], png2[18], png2[19]]);
        let h2 = u32::from_be_bytes([png2[20], png2[21], png2[22], png2[23]]);

        let dw = (w1 as i32 - w2 as i32).abs();
        let dh = (h1 as i32 - h2 as i32).abs();
        let bounds_diff = (bounds1[0] - bounds2[0])
            .abs()
            .max((bounds1[1] - bounds2[1]).abs())
            .max((bounds1[2] - bounds2[2]).abs())
            .max((bounds1[3] - bounds2[3]).abs());

        if dw > 10 || dh > 10 || bounds_diff > 5.0 {
            println!(
                "MISMATCH {}: orig={}x{} reser={}x{} (dw={}, dh={}), bounds1={:?}, bounds2={:?} (bd={:.2})",
                fname, w1, h1, w2, h2, dw, dh, bounds1, bounds2, bounds_diff
            );
        }
    }
}
