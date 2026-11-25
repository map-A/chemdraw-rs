use std::fs::File;
use std::io::{Read, Write};
use std::path::Path;
use flate2::write::DeflateEncoder;
use flate2::Compression;
use chemdraw_bridge::structures::TemplateItem;

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let json_path = Path::new("crates/chemdraw-bridge/resources/builtin_templates.json");
    if !json_path.exists() {
        eprintln!("Error: {:?} does not exist. Run scripts/pack_builtin_templates.py first.", json_path);
        std::process::exit(1);
    }

    println!("Reading JSON from {:?}...", json_path);
    let mut file = File::open(json_path)?;
    let mut json_str = String::new();
    file.read_to_string(&mut json_str)?;

    println!("Deserializing JSON into Vec<TemplateItem>...");
    let templates: Vec<TemplateItem> = serde_json::from_str(&json_str)?;
    println!("Successfully loaded {} template items!", templates.len());

    println!("Serializing to compact JSON...");
    let json_bytes = serde_json::to_vec(&templates)?;
    println!("Compact JSON size: {:.1} KB", json_bytes.len() as f64 / 1024.0);

    println!("Compressing with deflate (level: best)...");
    let mut encoder = DeflateEncoder::new(Vec::new(), Compression::best());
    encoder.write_all(&json_bytes)?;
    let compressed = encoder.finish()?;
    println!("Compressed binary size: {:.1} KB", compressed.len() as f64 / 1024.0);

    println!("Benchmarking decompression and serde_json deserialization...");
    let t0 = std::time::Instant::now();
    let mut decoder = flate2::read::DeflateDecoder::new(&compressed[..]);
    let mut decompressed = Vec::new();
    decoder.read_to_end(&mut decompressed)?;
    let deser: Vec<TemplateItem> = serde_json::from_slice(&decompressed)?;
    let elapsed = t0.elapsed();
    println!("Decompressed {} items in {:.2?}!", deser.len(), elapsed);

    let out_bin_path = Path::new("crates/chemdraw-bridge/resources/builtin_templates.bin");
    let mut out_file = File::create(out_bin_path)?;
    out_file.write_all(&compressed)?;
    println!("Successfully wrote packed templates to {:?}", out_bin_path);

    Ok(())
}
