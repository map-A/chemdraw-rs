//! Automated 1:1 Golden Pixel Comparison across all 858 extracted `.ctp` templates.
//!
//! Compares official ChemDrawSDK Golden PNGs (`target/ctp_golden_cache/png/...`) against
//! pure-Rust `chemdraw-bridge` rendering (`parse_cdxml_document` -> `render_cdxml_document` +
//! `render_cdxml_document_to_svg` with `CHEMDRAW_DISABLE_NATIVE_SDK=1`).

use chemdraw_bridge::cdxml::parse_cdxml_document;
use chemdraw_bridge::export::cdxml::render_cdxml_document;
use chemdraw_bridge::render::svg_emitter::render_cdxml_document_to_svg;
use serde::Deserialize;
use std::fs;
use std::path::PathBuf;

#[derive(Debug, Deserialize)]
struct PageEntry {
    name: String,
    cdxml: String,
    golden_png_path: String,
    golden_width: u32,
    golden_height: u32,
}

#[derive(Debug, Deserialize)]
struct CatManifest {
    category: String,
    slug: String,
    items: Vec<PageEntry>,
}

#[derive(Debug)]
struct ItemDiff {
    category: String,
    slug: String,
    idx: usize,
    name: String,
    golden_dim: (u32, u32),
    rust_dim: (u32, u32),
    mae_rgb_alpha: f64,
    ink_iou: f64,
    color_mae_on_ink: f64,
}

fn compare_png_vs_pixmap(golden_png: &[u8], pixmap: &tiny_skia::Pixmap) -> (f64, f64, f64) {
    let g_img = image::load_from_memory(golden_png)
        .expect("decode golden png")
        .to_rgba8();
    let (gw, gh) = g_img.dimensions();
    let rw = pixmap.width();
    let rh = pixmap.height();

    // Compare over the common resized/aligned canvas (or direct overlap if within a few pixels,
    // resized via triangle filter if dimensions differ noticeably so geometry/color bugs stand out).
    let r_raw = pixmap.data();
    // Unpremultiply tiny-skia pixmap for fair RGBA comparison
    let mut r_unpremul = Vec::with_capacity(r_raw.len());
    for px in r_raw.chunks_exact(4) {
        let a = px[3];
        if a == 0 {
            r_unpremul.extend_from_slice(&[255, 255, 255, 0]);
        } else {
            let af = a as f32 / 255.0;
            let r = ((px[0] as f32 / af).round().clamp(0.0, 255.0)) as u8;
            let g = ((px[1] as f32 / af).round().clamp(0.0, 255.0)) as u8;
            let b = ((px[2] as f32 / af).round().clamp(0.0, 255.0)) as u8;
            r_unpremul.extend_from_slice(&[r, g, b, a]);
        }
    }
    let r_img_orig = image::RgbaImage::from_raw(rw, rh, r_unpremul).unwrap();
    // Align both images at 1:1 unscaled pixel resolution by center-padding onto common canvas
    // (avoids resampling distortion when border rounding differs by 1-2 px).
    let cw = gw.max(rw);
    let ch = gh.max(rh);
    let gx0 = (cw - gw) / 2;
    let gy0 = (ch - gh) / 2;
    let rx0 = (cw - rw) / 2;
    let ry0 = (ch - rh) / 2;

    let mut sum_err = 0.0f64;
    let mut ink_inter = 0usize;
    let mut ink_union = 0usize;
    let mut color_err_on_ink = 0.0f64;
    let total_px = (cw as usize * ch as usize).max(1);

    for y in 0..ch {
        for x in 0..cw {
            let gp = if x >= gx0 && x < gx0 + gw && y >= gy0 && y < gy0 + gh {
                *g_img.get_pixel(x - gx0, y - gy0)
            } else {
                image::Rgba([255, 255, 255, 0])
            };
            let rp = if x >= rx0 && x < rx0 + rw && y >= ry0 && y < ry0 + rh {
                *r_img_orig.get_pixel(x - rx0, y - ry0)
            } else {
                image::Rgba([255, 255, 255, 0])
            };
            let ga = gp[3] as f64 / 255.0;
            let ra = rp[3] as f64 / 255.0;

            let g_comp = [
                gp[0] as f64 * ga + 255.0 * (1.0 - ga),
                gp[1] as f64 * ga + 255.0 * (1.0 - ga),
                gp[2] as f64 * ga + 255.0 * (1.0 - ga),
            ];
            let r_comp = [
                rp[0] as f64 * ra + 255.0 * (1.0 - ra),
                rp[1] as f64 * ra + 255.0 * (1.0 - ra),
                rp[2] as f64 * ra + 255.0 * (1.0 - ra),
            ];

            let px_err = ((g_comp[0] - r_comp[0]).abs()
                + (g_comp[1] - r_comp[1]).abs()
                + (g_comp[2] - r_comp[2]).abs())
                / (3.0 * 255.0);
            sum_err += px_err;

            let g_ink = gp[3] > 24;
            let r_ink = rp[3] > 24;
            if g_ink || r_ink {
                ink_union += 1;
            }
            if g_ink && r_ink {
                ink_inter += 1;
                color_err_on_ink += px_err;
            }
        }
    }

    let mae = sum_err / (total_px as f64);
    let iou = if ink_union > 0 {
        ink_inter as f64 / ink_union as f64
    } else {
        1.0
    };
    let c_mae = if ink_inter > 0 {
        color_err_on_ink / (ink_inter as f64)
    } else {
        0.0
    };
    (mae, iou, c_mae)
}

fn main() {
    unsafe {
        std::env::set_var("CHEMDRAW_DISABLE_NATIVE_SDK", "1");
    }

    let root_dir = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../..");
    let cache_dir = root_dir.join("target/ctp_golden_cache");
    let index_bytes = fs::read(cache_dir.join("index.json")).expect("read index.json");
    let cats: Vec<CatManifest> = serde_json::from_slice(&index_bytes).expect("parse index.json");

    let mut all_diffs = Vec::new();
    let mut parse_failures = 0usize;
    let mut svg_failures = 0usize;

    println!(
        "{:<24} | {:>5} | {:>9} | {:>8} | {:>10}",
        "Category", "Items", "Mean MAE", "Mean IoU", "InkColMAE"
    );
    println!("{}", "-".repeat(68));

    for cat in &cats {
        let mut cat_mae = 0.0;
        let mut cat_iou = 0.0;
        let mut cat_cmae = 0.0;
        let mut cnt = 0usize;

        for (i, item) in cat.items.iter().enumerate() {
            let Ok(doc) = parse_cdxml_document(&item.cdxml) else {
                parse_failures += 1;
                eprintln!("PARSE FAIL: {} #{} ({})", cat.category, i + 1, item.name);
                continue;
            };
            let svg = render_cdxml_document_to_svg(&doc, true);
            if !svg.contains("<svg") || svg.len() < 80 {
                svg_failures += 1;
            }
            let Ok(pixmap) = render_cdxml_document(&doc, 144, true) else {
                parse_failures += 1;
                eprintln!("RENDER FAIL: {} #{} ({})", cat.category, i + 1, item.name);
                continue;
            };
            let g_bytes = fs::read(&item.golden_png_path).expect("read golden png");
            let (mae, iou, c_mae) = compare_png_vs_pixmap(&g_bytes, &pixmap);

            cat_mae += mae;
            cat_iou += iou;
            cat_cmae += c_mae;
            cnt += 1;

            all_diffs.push(ItemDiff {
                category: cat.category.clone(),
                slug: cat.slug.clone(),
                idx: i + 1,
                name: item.name.clone(),
                golden_dim: (item.golden_width, item.golden_height),
                rust_dim: (pixmap.width(), pixmap.height()),
                mae_rgb_alpha: mae,
                ink_iou: iou,
                color_mae_on_ink: c_mae,
            });
        }

        if cnt > 0 {
            println!(
                "{:<24} | {:>5} | {:>8.2}% | {:>7.1}% | {:>9.2}%",
                cat.category,
                cnt,
                (cat_mae / cnt as f64) * 100.0,
                (cat_iou / cnt as f64) * 100.0,
                (cat_cmae / cnt as f64) * 100.0
            );
        }
    }

    println!("{}", "-".repeat(68));
    let total = all_diffs.len().max(1) as f64;
    let overall_mae: f64 = all_diffs.iter().map(|d| d.mae_rgb_alpha).sum::<f64>() / total;
    let overall_iou: f64 = all_diffs.iter().map(|d| d.ink_iou).sum::<f64>() / total;
    let overall_cmae: f64 = all_diffs.iter().map(|d| d.color_mae_on_ink).sum::<f64>() / total;
    println!(
        "OVERALL ({} templates, {} parse_err, {} svg_err): MAE={:.2}%, Ink_IoU={:.1}%, InkColorMAE={:.2}%",
        all_diffs.len(),
        parse_failures,
        svg_failures,
        overall_mae * 100.0,
        overall_iou * 100.0,
        overall_cmae * 100.0
    );

    // Sort worst items by combined visual discrepancy: (1 - IoU) * 0.5 + MAE * 2.0 + color_mae
    all_diffs.sort_by(|a, b| {
        let sa = (1.0 - a.ink_iou) * 0.5 + a.mae_rgb_alpha * 2.0 + a.color_mae_on_ink;
        let sb = (1.0 - b.ink_iou) * 0.5 + b.mae_rgb_alpha * 2.0 + b.color_mae_on_ink;
        sb.partial_cmp(&sa).unwrap()
    });

    println!("\nTop 25 Largest Discrepancies:");
    for d in all_diffs.iter().take(25) {
        println!(
            "  [{}/#{:02}] {:<28} dim_g={:?} dim_r={:?} MAE={:.2}% IoU={:.1}% ColMAE={:.2}%",
            d.slug,
            d.idx,
            d.name,
            d.golden_dim,
            d.rust_dim,
            d.mae_rgb_alpha * 100.0,
            d.ink_iou * 100.0,
            d.color_mae_on_ink * 100.0
        );
    }
}
