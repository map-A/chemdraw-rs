//! Batch exporter for ChemDraw samples to PNG and SVG
use chemdraw_rs::chem::ChemicalStyle;
use chemdraw_rs::features::{cdxml_to_molecule, export_to_png, export_to_svg};
use std::env;
use std::fs;
use std::path::Path;

fn main() {
    let args: Vec<String> = env::args().collect();
    let filter = args.get(1).map(|s| s.as_str());

    let samples_dir_str = args.get(2).map(|s| s.as_str()).unwrap_or("samples");
    let out_dir_str = args
        .get(3)
        .map(|s| s.as_str())
        .unwrap_or("tests/golden/chemdraw_rs");

    let samples_dir = Path::new(samples_dir_str);
    let out_dir = Path::new(out_dir_str);
    fs::create_dir_all(out_dir).expect("Failed to create out_dir");

    let style = ChemicalStyle::default();
    let mut entries: Vec<_> = fs::read_dir(samples_dir)
        .expect("Read samples dir")
        .flatten()
        .collect();
    entries.sort_by_key(|e| e.path());

    let mut count = 0;
    for entry in entries {
        let path = entry.path();
        if path.extension().and_then(|e| e.to_str()) == Some("cdxml") {
            let Some(file_stem) = path.file_stem().and_then(|s| s.to_str()) else {
                continue;
            };
            let fname = file_stem;
            if let Some(f) = filter {
                if !fname.contains(f) {
                    continue;
                }
            }
            let xml = fs::read_to_string(&path).expect("Read cdxml");
            let mol = match cdxml_to_molecule(&xml) {
                Ok(m) => m,
                Err(e) => {
                    eprintln!("❌ Failed to parse {}: {}", fname, e);
                    continue;
                }
            };

            // 1. Export SVG
            let svg = export_to_svg(&mol, &style);
            let svg_path = out_dir.join(format!("{}.svg", fname));
            fs::write(&svg_path, svg).expect("Write SVG");

            // 2. Export PNG (300 DPI, white background)
            let png_bytes = export_to_png(&mol, &style, 300, true).expect("Export PNG");
            let png_path = out_dir.join(format!("{}.png", fname));
            fs::write(&png_path, png_bytes).expect("Write PNG");

            count += 1;
            println!("✅ Exported: {}", fname);
        }
    }

    println!(
        "\n🎉 Successfully exported {} ChemDraw-RS sample graphics to tests/golden/chemdraw_rs/",
        count
    );
}
