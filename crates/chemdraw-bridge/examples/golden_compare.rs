//! Golden Nicknames Batch Exporter & ChemDraw Comparison Tool
//!
//! Loads CDXML files from ChemDraw-tauri golden_nicknames/cdxml,
//! renders them with chemdraw-bridge tiny-skia renderer at 300 DPI,
//! and compares dimensions and visual properties with ChemDraw's golden PNGs.

use chemdraw_bridge::{ChemicalStyle, export_to_png, parse_cdxml};
use std::fs;
use std::path::Path;

fn main() {
    let cdxml_candidates = [
        Path::new("ChemDraw-tauri/tests/golden_nicknames/cdxml"),
        Path::new("../../ChemDraw-tauri/tests/golden_nicknames/cdxml"),
    ];
    let cdxml_dir = cdxml_candidates
        .into_iter()
        .find(|p| p.exists())
        .expect("cdxml directory exists");

    let chemdraw_candidates = [
        Path::new("ChemDraw-tauri/tests/golden_nicknames/chemdraw"),
        Path::new("../../ChemDraw-tauri/tests/golden_nicknames/chemdraw"),
    ];
    let chemdraw_dir = chemdraw_candidates
        .into_iter()
        .find(|p| p.exists())
        .expect("chemdraw directory exists");

    let out_dir = Path::new("target/golden_output");

    fs::create_dir_all(out_dir).expect("Create output directory");

    let mut entries: Vec<_> = fs::read_dir(cdxml_dir)
        .expect("Read cdxml directory")
        .flatten()
        .collect();
    entries.sort_by_key(|e| e.path());

    let style = ChemicalStyle::default();
    let mut total = 0;
    let mut matched = 0;

    println!(
        "{:<15} {:<15} {:<15} {:<15} {:<10}",
        "Nickname", "chem-bridge", "ChemDraw", "DimensionDiff", "Status"
    );
    println!("{:-<75}", "");

    for entry in entries {
        let path = entry.path();
        if path.extension().and_then(|s| s.to_str()) != Some("cdxml") {
            continue;
        }

        let stem = path.file_stem().unwrap().to_string_lossy().to_string();
        let xml = match fs::read_to_string(&path) {
            Ok(x) => x,
            Err(_) => continue,
        };

        let mol = match parse_cdxml(&xml) {
            Ok(m) => m,
            Err(e) => {
                println!("{:<15} Parse Error: {}", stem, e);
                continue;
            }
        };

        // Export at 300 DPI, transparent background (matching ChemDraw golden PNG standard)
        let png_bytes = match export_to_png(&mol, &style, 300, true) {
            Ok(b) => b,
            Err(e) => {
                println!("{:<15} Render Error: {}", stem, e);
                continue;
            }
        };

        let out_path = out_dir.join(format!("{}.png", stem));
        fs::write(&out_path, &png_bytes).expect("Write PNG");

        total += 1;

        // Compare with ChemDraw golden PNG
        let golden_path = chemdraw_dir.join(format!("{}.png", stem));
        if golden_path.exists() {
            // Read image dimensions via basic PNG header parsing
            let (our_w, our_h) = read_png_dimensions(&png_bytes).unwrap_or((0, 0));
            let gold_bytes = fs::read(&golden_path).unwrap_or_default();
            let (gold_w, gold_h) = read_png_dimensions(&gold_bytes).unwrap_or((0, 0));

            let diff_w = (our_w as i32 - gold_w as i32).abs();
            let diff_h = (our_h as i32 - gold_h as i32).abs();

            let status = if diff_w <= 2 && diff_h <= 2 {
                matched += 1;
                "✅ EXACT"
            } else if diff_w <= 10 && diff_h <= 10 {
                "🟡 CLOSE"
            } else {
                "⚪ DIFF"
            };

            println!(
                "{:<15} {:<15} {:<15} {:<15} {:<10}",
                stem,
                format!("{}x{}", our_w, our_h),
                format!("{}x{}", gold_w, gold_h),
                format!("Δw={}, Δh={}", diff_w, diff_h),
                status
            );
        } else {
            println!("{:<15} Exported (no ChemDraw golden)", stem);
        }
    }

    println!("{:-<75}", "");
    println!(
        "Total processed: {}, Exact/Near Matches: {}",
        total, matched
    );
}

fn read_png_dimensions(bytes: &[u8]) -> Option<(u32, u32)> {
    if bytes.len() >= 24 && &bytes[0..8] == b"\x89PNG\r\n\x1a\n" {
        let width = u32::from_be_bytes([bytes[16], bytes[17], bytes[18], bytes[19]]);
        let height = u32::from_be_bytes([bytes[20], bytes[21], bytes[22], bytes[23]]);
        Some((width, height))
    } else {
        None
    }
}
