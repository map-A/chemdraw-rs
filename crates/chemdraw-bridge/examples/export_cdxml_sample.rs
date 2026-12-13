//! Render and Export CDXML Sample using High-Fidelity CDXML Raster Engine

use chemdraw_bridge::{export_cdxml_to_png, parse_cdxml_document};
use std::env;
use std::fs;
use std::path::Path;

fn main() {
    let args: Vec<String> = env::args().collect();
    let sample_name = args
        .get(1)
        .map(|s| s.as_str())
        .unwrap_or("Alcohol Metabolism");

    let candidates = [
        format!(
            "/Users/mm/Documents/chemdraw-rs/assets/samples/{}.cdxml",
            sample_name
        ),
        format!("assets/samples/{}.cdxml", sample_name),
        format!("../../assets/samples/{}.cdxml", sample_name),
    ];

    let cdxml_path = candidates
        .into_iter()
        .find(|p| Path::new(p).exists())
        .expect("Sample CDXML exists");

    println!("Loading CDXML from: {}", cdxml_path);
    let xml = fs::read_to_string(&cdxml_path).expect("Read CDXML");

    let doc = parse_cdxml_document(&xml).expect("Parse CDXML document");
    println!(
        "Parsed document: {} molecules, {} graphics, {} text boxes, {} colors",
        doc.molecules.len(),
        doc.graphics.len(),
        doc.text_boxes.len(),
        doc.color_table.len()
    );

    let png_bytes = export_cdxml_to_png(&doc, 300, true).expect("Export CDXML to PNG");
    println!("Rendered PNG: {} bytes", png_bytes.len());

    if let Some(custom_out) = args.get(2) {
        let p = Path::new(custom_out);
        if let Some(parent) = p.parent() {
            let _ = fs::create_dir_all(parent);
        }
        fs::write(p, &png_bytes).expect("Write PNG");
        println!("Saved to: {}", custom_out);
        return;
    }

    let out_candidates = [
        format!(
            "ChemDraw-tauri/tests/golden/chemdraw_rs/{}.png",
            sample_name
        ),
        format!(
            "../../ChemDraw-tauri/tests/golden/chemdraw_rs/{}.png",
            sample_name
        ),
        format!("target/{}.png", sample_name),
    ];

    for out in &out_candidates {
        let p = Path::new(out);
        if let Some(parent) = p.parent() {
            if parent.exists() {
                fs::write(p, &png_bytes).expect("Write PNG");
                println!("Saved to: {}", out);
                break;
            }
        }
    }
}
