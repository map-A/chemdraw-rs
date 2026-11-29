//! High-Performance Rust In-Memory Golden Difference & Semantic Diagnostic Tool
//!
//! Directly compares ChemDraw desktop golden PNGs with ChemDraw-RS rendered outputs in-memory,
//! pinpointing spatial discrepancies and mapping them back to individual CDXML element IDs.

use chemdraw_rs::chem::ChemicalStyle;
use chemdraw_rs::features::{cdxml_to_molecule, render_to_rgba_image};
use image::{ImageReader, Rgba, RgbaImage};
use serde::{Deserialize, Serialize};
use std::env;
use std::fs;
use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

#[derive(Debug, Serialize, Deserialize)]
pub struct DiscrepancyElement {
    pub id: usize,
    pub element_type: String,
    pub subtype: Option<String>,
    pub bbox_pt: [f32; 4],
    pub category: String,
    pub mismatch_score: f64,
    pub diff_pixel_pct: f64,
    pub crop_path: Option<String>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct SampleDiagnosticReport {
    pub sample_name: String,
    pub similarity: f64,
    pub mean_diff: f64,
    pub golden_size: [u32; 2],
    pub rs_size: [u32; 2],
    pub top_mismatches: Vec<DiscrepancyElement>,
}

#[derive(Debug, Serialize, Deserialize)]
pub struct SuiteDiagnosticReport {
    pub updated_at: String,
    pub average_similarity: f64,
    pub sample_count: usize,
    pub samples: Vec<SampleDiagnosticReport>,
}

/// Compute fast perceptual and pixel-wise difference between golden and ChemDraw-RS images
pub fn compute_image_difference(
    golden_img: &RgbaImage,
    rs_img: &RgbaImage,
) -> (f64, f64, Vec<Vec<f32>>, RgbaImage, RgbaImage) {
    let comp_w = 1200u32;
    let gold_w = golden_img.width();
    let gold_h = golden_img.height();
    let comp_h = ((comp_w as f64 * (gold_h as f64 / gold_w as f64)).round() as u32).max(200);

    let gold_scaled = image::imageops::resize(
        golden_img,
        comp_w,
        comp_h,
        image::imageops::FilterType::Lanczos3,
    );
    let rs_scaled = image::imageops::resize(
        rs_img,
        comp_w,
        comp_h,
        image::imageops::FilterType::Lanczos3,
    );

    let mut total_diff = 0.0f64;
    let mut diff_map = vec![vec![0.0f32; comp_w as usize]; comp_h as usize];

    for y in 0..comp_h {
        for x in 0..comp_w {
            let p_g = gold_scaled.get_pixel(x, y);
            let p_r = rs_scaled.get_pixel(x, y);

            // Composite over white if alpha < 255
            let a_g = p_g[3] as f32 / 255.0;
            let a_r = p_r[3] as f32 / 255.0;

            let rg = p_g[0] as f32 * a_g + 255.0 * (1.0 - a_g);
            let gg = p_g[1] as f32 * a_g + 255.0 * (1.0 - a_g);
            let bg = p_g[2] as f32 * a_g + 255.0 * (1.0 - a_g);

            let rr = p_r[0] as f32 * a_r + 255.0 * (1.0 - a_r);
            let gr = p_r[1] as f32 * a_r + 255.0 * (1.0 - a_r);
            let br = p_r[2] as f32 * a_r + 255.0 * (1.0 - a_r);

            let d = ((rg - rr).abs() + (gg - gr).abs() + (bg - br).abs()) / 3.0;
            diff_map[y as usize][x as usize] = d;
            total_diff += d as f64;
        }
    }

    let num_pixels = (comp_w * comp_h) as f64;
    let mean_diff = total_diff / num_pixels;
    let similarity = (100.0 - (mean_diff / 255.0) * 100.0).clamp(0.0, 100.0);

    (similarity, mean_diff, diff_map, gold_scaled, rs_scaled)
}

fn diagnose_sample(
    sample_name: &str,
    cdxml_content: &str,
    golden_path: &Path,
    save_crops: bool,
    crop_out_dir: &Path,
) -> Result<SampleDiagnosticReport, String> {
    let style = ChemicalStyle::default();
    let mol = cdxml_to_molecule(cdxml_content).map_err(|e| e.to_string())?;

    // 1. Render RS image directly in memory
    let rs_img = render_to_rgba_image(&mol, &style, 300, false)?;

    // 2. Load ChemDraw golden image
    let gold_reader = ImageReader::open(golden_path)
        .map_err(|e| format!("Failed to open {}: {}", golden_path.display(), e))?;
    let gold_dynamic = gold_reader
        .decode()
        .map_err(|e| format!("Decode error {}: {}", golden_path.display(), e))?;
    let gold_img = gold_dynamic.to_rgba8();

    let gold_w = gold_img.width();
    let gold_h = gold_img.height();
    let rs_w = rs_img.width();
    let rs_h = rs_img.height();

    // 3. Compute in-memory difference map
    let (similarity, mean_diff, diff_map, gold_scaled, rs_scaled) =
        compute_image_difference(&gold_img, &rs_img);

    // 4. Map CDXML element bounding boxes onto the comparison space
    let comp_w = gold_scaled.width() as usize;
    let comp_h = gold_scaled.height() as usize;

    let doc_bb = mol.bounding_box.unwrap_or([0.0, 0.0, 540.0, 720.0]);
    let doc_w = (doc_bb[2] - doc_bb[0]).max(1.0);
    let doc_h = (doc_bb[3] - doc_bb[1]).max(1.0);

    // Element diagnostic candidates
    struct Candidate {
        id: usize,
        elem_type: String,
        subtype: Option<String>,
        bbox: [f32; 4],
    }

    let mut candidates = Vec::new();

    for shape in &mol.shapes {
        candidates.push(Candidate {
            id: shape.id,
            elem_type: "shape".to_string(),
            subtype: Some(shape.shape_type.clone()),
            bbox: [
                shape.start_pos[0].min(shape.end_pos[0]),
                shape.start_pos[1].min(shape.end_pos[1]),
                shape.start_pos[0].max(shape.end_pos[0]),
                shape.start_pos[1].max(shape.end_pos[1]),
            ],
        });
    }

    for arrow in &mol.arrows {
        candidates.push(Candidate {
            id: arrow.id,
            elem_type: "arrow".to_string(),
            subtype: Some(arrow.arrow_type.clone()),
            bbox: [
                arrow.start_pos[0].min(arrow.end_pos[0]),
                arrow.start_pos[1].min(arrow.end_pos[1]),
                arrow.start_pos[0].max(arrow.end_pos[0]),
                arrow.start_pos[1].max(arrow.end_pos[1]),
            ],
        });
    }

    for text in &mol.texts {
        let bb = text.bounding_box.unwrap_or([
            text.pos[0],
            text.pos[1],
            text.pos[0] + 30.0,
            text.pos[1] + 15.0,
        ]);
        candidates.push(Candidate {
            id: text.id,
            elem_type: "text".to_string(),
            subtype: None,
            bbox: bb,
        });
    }

    // 5. Score discrepancy within each candidate's projection bounding box
    let mut scored_elements = Vec::new();

    for cand in candidates {
        let pad = 2.0;
        let x1_pt = cand.bbox[0] - pad;
        let y1_pt = cand.bbox[1] - pad;
        let x2_pt = cand.bbox[2] + pad;
        let y2_pt = cand.bbox[3] + pad;

        let max_cw = comp_w.saturating_sub(1);
        let max_ch = comp_h.saturating_sub(1);
        let cx1 = ((((x1_pt - doc_bb[0]) / doc_w) * comp_w as f32).floor() as usize).min(max_cw);
        let cx2 = ((((x2_pt - doc_bb[0]) / doc_w) * comp_w as f32).ceil() as usize).min(max_cw);
        let cy1 = ((((y1_pt - doc_bb[1]) / doc_h) * comp_h as f32).floor() as usize).min(max_ch);
        let cy2 = ((((y2_pt - doc_bb[1]) / doc_h) * comp_h as f32).ceil() as usize).min(max_ch);

        if cx2 <= cx1 || cy2 <= cy1 {
            continue;
        }

        let mut energy = 0.0f64;
        let mut diff_pixels = 0usize;
        let mut gold_ink = 0usize;
        let mut rs_ink = 0usize;
        let total_box_pixels = ((cx2 - cx1 + 1) * (cy2 - cy1 + 1)) as f64;

        for y in cy1..=cy2 {
            for x in cx1..=cx2 {
                let d = diff_map[y][x];
                energy += d as f64;
                if d > 25.0 {
                    diff_pixels += 1;
                }
                let p_g = gold_scaled.get_pixel(x as u32, y as u32);
                let p_r = rs_scaled.get_pixel(x as u32, y as u32);
                if p_g[0] < 220 || p_g[1] < 220 || p_g[2] < 220 {
                    gold_ink += 1;
                }
                if p_r[0] < 220 || p_r[1] < 220 || p_r[2] < 220 {
                    rs_ink += 1;
                }
            }
        }

        let diff_ratio = diff_pixels as f64 / total_box_pixels;
        let mismatch_score = energy / total_box_pixels;

        if mismatch_score > 8.0 && diff_ratio > 0.03 {
            let category = if rs_ink > gold_ink {
                "EXTRA_INK".to_string()
            } else if gold_ink > rs_ink {
                "MISSING_INK".to_string()
            } else {
                "GEOMETRY_MISMATCH".to_string()
            };

            let mut crop_path_str = None;
            if save_crops {
                // Generate a cropped comparison image for this element
                let scale_gold = gold_w as f32 / comp_w as f32;
                let gx1 = (cx1 as f32 * scale_gold).round() as u32;
                let gy1 = (cy1 as f32 * scale_gold).round() as u32;
                let gw = ((cx2 - cx1 + 1) as f32 * scale_gold)
                    .round()
                    .min(gold_w as f32 - gx1 as f32) as u32;
                let gh = ((cy2 - cy1 + 1) as f32 * scale_gold)
                    .round()
                    .min(gold_h as f32 - gy1 as f32) as u32;

                if gw > 10 && gh > 10 {
                    let crop_filename = format!(
                        "{}_{}_{}.png",
                        sample_name.replace(' ', "_"),
                        cand.elem_type,
                        cand.id
                    );
                    let target_crop = crop_out_dir.join(&crop_filename);

                    let crop_g = image::imageops::crop_imm(&gold_img, gx1, gy1, gw, gh).to_image();
                    let crop_r = image::imageops::crop_imm(
                        &rs_img,
                        (gx1).min(rs_w.saturating_sub(gw)),
                        (gy1).min(rs_h.saturating_sub(gh)),
                        gw.min(rs_w),
                        gh.min(rs_h),
                    )
                    .to_image();

                    // Stitch side by side
                    let mut stitched =
                        RgbaImage::from_pixel(gw * 2 + 4, gh, Rgba([200, 200, 200, 255]));
                    image::imageops::overlay(&mut stitched, &crop_g, 0, 0);
                    image::imageops::overlay(&mut stitched, &crop_r, (gw + 4) as i64, 0);
                    let _ = stitched.save(&target_crop);
                    crop_path_str = Some(target_crop.to_string_lossy().to_string());
                }
            }

            scored_elements.push(DiscrepancyElement {
                id: cand.id,
                element_type: cand.elem_type,
                subtype: cand.subtype,
                bbox_pt: cand.bbox,
                category,
                mismatch_score,
                diff_pixel_pct: diff_ratio * 100.0,
                crop_path: crop_path_str,
            });
        }
    }

    scored_elements.sort_by(|a, b| {
        b.mismatch_score
            .partial_cmp(&a.mismatch_score)
            .unwrap_or(std::cmp::Ordering::Equal)
    });
    scored_elements.truncate(10);

    Ok(SampleDiagnosticReport {
        sample_name: sample_name.to_string(),
        similarity,
        mean_diff,
        golden_size: [gold_w, gold_h],
        rs_size: [rs_w, rs_h],
        top_mismatches: scored_elements,
    })
}

fn main() {
    let args: Vec<String> = env::args().collect();
    let filter = args.iter().skip(1).find(|a| !a.starts_with("--"));
    let save_crops = args.iter().any(|a| a == "--save-crops");
    let json_only = args.iter().any(|a| a == "--json");

    let samples_dir = Path::new("samples");
    let golden_dir = Path::new("tests/golden/chemdraw");
    let out_report_path = Path::new("tests/golden/golden_diagnostics.json");
    let crop_out_dir = Path::new("tests/golden/crops");

    if save_crops {
        fs::create_dir_all(crop_out_dir).expect("Failed to create crops dir");
    }

    let mut entries: Vec<_> = fs::read_dir(samples_dir)
        .expect("Read samples dir")
        .flatten()
        .collect();
    entries.sort_by_key(|e| e.path());

    let mut sample_reports = Vec::new();
    let mut total_sim = 0.0;

    for entry in entries {
        let path = entry.path();
        if path.extension().and_then(|e| e.to_str()) == Some("cdxml") {
            let Some(file_stem) = path.file_stem().and_then(|s| s.to_str()) else {
                continue;
            };
            let sample_name = file_stem;

            if let Some(f) = filter {
                if !sample_name.to_lowercase().contains(&f.to_lowercase()) {
                    continue;
                }
            }

            let golden_png = golden_dir.join(format!("{}.png", sample_name));
            if !golden_png.exists() {
                continue;
            }

            let content = match fs::read_to_string(&path) {
                Ok(c) => c,
                Err(e) => {
                    eprintln!("Failed to read {}: {}", path.display(), e);
                    continue;
                }
            };

            match diagnose_sample(sample_name, &content, &golden_png, save_crops, crop_out_dir) {
                Ok(rep) => {
                    total_sim += rep.similarity;
                    if !json_only {
                        println!(
                            "📊 [{}] 相似度: {:.2}% (Golden: {}x{}, RS: {}x{})",
                            rep.sample_name,
                            rep.similarity,
                            rep.golden_size[0],
                            rep.golden_size[1],
                            rep.rs_size[0],
                            rep.rs_size[1]
                        );
                        if !rep.top_mismatches.is_empty() {
                            println!("   失配图元排行 (Top Discrepancies):");
                            for (idx, m) in rep.top_mismatches.iter().take(4).enumerate() {
                                let sub = m.subtype.as_deref().unwrap_or("-");
                                println!(
                                    "   {:02}. ID={:<5} 类型={:<10} 类别={:<12} 评分={:<6.1} 像素差异={:.1}%",
                                    idx + 1,
                                    m.id,
                                    format!("{}:{}", m.element_type, sub),
                                    m.category,
                                    m.mismatch_score,
                                    m.diff_pixel_pct
                                );
                            }
                        }
                    }
                    sample_reports.push(rep);
                }
                Err(err) => {
                    eprintln!("Error diagnosing {}: {}", sample_name, err);
                }
            }
        }
    }

    let count = sample_reports.len();
    let avg_sim = if count > 0 {
        total_sim / count as f64
    } else {
        0.0
    };

    let timestamp = SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_secs().to_string())
        .unwrap_or_else(|_| "0".to_string());

    let suite = SuiteDiagnosticReport {
        updated_at: timestamp,
        average_similarity: avg_sim,
        sample_count: count,
        samples: sample_reports,
    };

    let json_bytes = serde_json::to_string_pretty(&suite).expect("Serialize diagnostic report");
    fs::write(out_report_path, json_bytes).expect("Write golden_diagnostics.json");

    if !json_only {
        println!("\n============================================================");
        println!(
            "🎉 诊断完成! 已分析 {} 个样本 | 平均相似度: {:.2}%",
            count, avg_sim
        );
        println!(
            "📑 详细诊断 JSON 报告已生成至: {}",
            out_report_path.display()
        );
    }
}
