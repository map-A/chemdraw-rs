//! `xcdx` Command-Line Tool: Universal Format <-> XCDX Compiler, AI Inspector & Parity Verifier
//!
//! Usage:
//!   xcdx convert <input> -o <output.xcdx|output.cdxml|output.mol|output.sdf|output.smi|output.png|output.svg|output.pdf>
//!   xcdx inspect <input>
//!   xcdx verify-parity <file_or_dir>

use chemdraw_codecs::{
    XcdxFormatKind, export_xcdx_to_bytes, import_bytes_to_xcdx, verify_cdxml_xcdx_png_parity,
};
use chemdraw_render::{export_xcdx_to_pdf, export_xcdx_to_png, export_xcdx_to_svg};
use chemdraw_xcdx::XcdxDocument;
use std::io::Write;
use std::path::{Path, PathBuf};
use std::process::ExitCode;

fn write_line(msg: &str) {
    let mut out = std::io::stdout().lock();
    let _ = out.write_all(msg.as_bytes());
    let _ = out.write_all(b"\n");
}

fn write_err(msg: &str) {
    let mut err = std::io::stderr().lock();
    let _ = err.write_all(msg.as_bytes());
    let _ = err.write_all(b"\n");
}

fn load_any_xcdx(path: &Path) -> Result<XcdxDocument, String> {
    let bytes =
        std::fs::read(path).map_err(|e| format!("Failed to read {}: {}", path.display(), e))?;
    let ext = path.extension().and_then(|s| s.to_str());
    import_bytes_to_xcdx(&bytes, None, ext)
        .map(|(doc, _)| doc)
        .map_err(|e| e.to_string())
}

fn collect_cdxml_files(target: &Path, out: &mut Vec<PathBuf>) {
    if target.is_file() {
        if target
            .extension()
            .and_then(|s| s.to_str())
            .is_some_and(|ext| ext.eq_ignore_ascii_case("cdxml"))
        {
            out.push(target.to_path_buf());
        }
        return;
    }
    if let Ok(entries) = std::fs::read_dir(target) {
        let mut paths: Vec<PathBuf> = entries.flatten().map(|e| e.path()).collect();
        paths.sort();
        for p in paths {
            collect_cdxml_files(&p, out);
        }
    }
}

fn main() -> ExitCode {
    let args: Vec<String> = std::env::args().skip(1).collect();
    let Some(cmd) = args.first().map(|s| s.as_str()) else {
        write_err(
            "Usage:\n  xcdx convert <input> -o <output>\n  xcdx inspect <input>\n  xcdx verify-parity <file_or_dir>",
        );
        return ExitCode::from(2);
    };

    match cmd {
        "convert" => {
            let Some(inp) = args.get(1) else {
                write_err("Missing <input> path for `xcdx convert`");
                return ExitCode::from(2);
            };
            let out_idx = args.iter().position(|a| a == "-o" || a == "--output");
            let Some(out_path_str) = out_idx.and_then(|i| args.get(i + 1)) else {
                write_err("Missing `-o <output>` path for `xcdx convert`");
                return ExitCode::from(2);
            };
            let in_path = Path::new(inp);
            let out_path = Path::new(out_path_str);
            let doc = match load_any_xcdx(in_path) {
                Ok(d) => d,
                Err(e) => {
                    write_err(&e);
                    return ExitCode::FAILURE;
                }
            };
            let ext = out_path
                .extension()
                .and_then(|s| s.to_str())
                .unwrap_or("xcdx")
                .to_ascii_lowercase();
            let res: Result<(), String> = match ext.as_str() {
                "png" => export_xcdx_to_png(&doc, 144, false)
                    .map_err(|e| e.to_string())
                    .and_then(|png| std::fs::write(out_path, png).map_err(|e| e.to_string())),
                "svg" => {
                    let svg = export_xcdx_to_svg(&doc, false);
                    std::fs::write(out_path, svg.as_bytes()).map_err(|e| e.to_string())
                }
                "pdf" => {
                    let pdf = export_xcdx_to_pdf(&doc, false);
                    std::fs::write(out_path, pdf).map_err(|e| e.to_string())
                }
                other => {
                    if let Some(fmt) = XcdxFormatKind::from_extension(other) {
                        export_xcdx_to_bytes(&doc, fmt)
                            .map_err(|e| e.to_string())
                            .and_then(|b| std::fs::write(out_path, b).map_err(|e| e.to_string()))
                    } else {
                        Err(format!("Unsupported output extension: .{}", other))
                    }
                }
            };
            match res {
                Ok(()) => {
                    write_line(&format!(
                        "Converted {} -> {}",
                        in_path.display(),
                        out_path.display()
                    ));
                    ExitCode::SUCCESS
                }
                Err(e) => {
                    write_err(&e);
                    ExitCode::FAILURE
                }
            }
        }
        "inspect" => {
            let Some(inp) = args.get(1) else {
                write_err("Missing <input> path for `xcdx inspect`");
                return ExitCode::from(2);
            };
            match load_any_xcdx(Path::new(inp)) {
                Ok(doc) => {
                    let summary = serde_json::json!({
                        "manifest": doc.manifest,
                        "page": doc.document.page,
                        "style": doc.document.style,
                        "theme": doc.document.theme,
                        "fragment_count": doc.topology.fragments.len(),
                        "atom_count": doc.topology.total_atom_count(),
                        "bond_count": doc.topology.total_bond_count(),
                        "graphic_count": doc.graphics.nodes.len(),
                        "textbox_count": doc.graphics.text_boxes.len(),
                        "molecules": doc.properties.fragments,
                        "reactions": doc.reactions,
                    });
                    if let Ok(pretty) = serde_json::to_string_pretty(&summary) {
                        write_line(&pretty);
                    }
                    ExitCode::SUCCESS
                }
                Err(e) => {
                    write_err(&e);
                    ExitCode::FAILURE
                }
            }
        }
        "verify-parity" => {
            let Some(target) = args.get(1) else {
                write_err("Missing <file_or_dir> for `xcdx verify-parity`");
                return ExitCode::from(2);
            };
            let mut files = Vec::new();
            collect_cdxml_files(Path::new(target), &mut files);
            if files.is_empty() {
                write_err("No .cdxml files found");
                return ExitCode::FAILURE;
            }
            let mut failed = 0usize;
            for f in &files {
                let Ok(xml) = std::fs::read_to_string(f) else {
                    failed += 1;
                    write_err(&format!("[FAIL] {} (UTF-8 read error)", f.display()));
                    continue;
                };
                match verify_cdxml_xcdx_png_parity(&xml, 144) {
                    Ok(rep) if rep.is_bit_identical() => {
                        write_line(&format!(
                            "[PASS] {} ({}x{}, 0 diff pixels, RMSE=0.0)",
                            f.display(),
                            rep.width,
                            rep.height
                        ));
                    }
                    Ok(rep) => {
                        failed += 1;
                        write_err(&format!(
                            "[FAIL] {}: diff_pixels={}/{}, max_diff={}, rmse={:.6}",
                            f.display(),
                            rep.diff_pixels,
                            rep.total_pixels,
                            rep.max_channel_diff,
                            rep.rmse
                        ));
                    }
                    Err(e) => {
                        failed += 1;
                        write_err(&format!("[FAIL] {}: {}", f.display(), e));
                    }
                }
            }
            write_line(&format!(
                "Summary: {}/{} passed (0-pixel error)",
                files.len() - failed,
                files.len()
            ));
            if failed == 0 {
                ExitCode::SUCCESS
            } else {
                ExitCode::FAILURE
            }
        }
        other => {
            write_err(&format!("Unknown subcommand: {}", other));
            ExitCode::from(2)
        }
    }
}
