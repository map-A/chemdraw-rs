//! Offline ChemDraw `.ctp` to lossless single-page `CDXML` + Golden Reference `PNG` extractor.
//!
//! Splits each binary `.ctp` (`VjCD0100`) file into its header + individual `<page>` (`0x8001`) slices,
//! converts both the full `.ctp` (for `<templategrid>` layout metadata) and each non-empty page
//! into lossless `CDXML` + Golden Reference PNG via `ChemDrawNativeBridge`, and saves a clean
//! offline manifest in `target/ctp_golden_cache/`.

use chemdraw_bridge::native_bridge::{ChemDrawNativeBridge, NativeRenderFormat};
use serde::{Deserialize, Serialize};
use std::fs;
use std::path::PathBuf;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExtractedPageEntry {
    pub page_index: usize,
    pub raw_page_id: u32,
    pub name: String,
    pub cdxml: String,
    pub golden_png_path: String,
    pub golden_width: u32,
    pub golden_height: u32,
    pub is_chemical: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ExtractedCategoryManifest {
    pub category: String,
    pub slug: String,
    pub num_columns: usize,
    pub num_rows: usize,
    pub pane_height: f32,
    pub total_raw_pages: usize,
    pub items: Vec<ExtractedPageEntry>,
}

fn slugify_category(cat: &str) -> String {
    cat.to_lowercase()
        .replace(", ", "_")
        .replace(' ', "_")
        .replace('-', "_")
}

/// Split a binary CDX/CTP file into `(doc_prefix_bytes, Vec<(page_obj_id, page_slice_bytes)>)`.
/// Note: Any document-level objects after pages (such as `<templategrid>` `0x800b` or `0x800d`) are
/// skipped from per-page slices, while `doc_prefix_bytes` preserves the `VjCD0100` 28-byte header
/// and all pre-page properties (`0x0300` ColorTable, `0x0100` FontTable, creation styles, etc.).
fn split_ctp_pages(buf: &[u8]) -> Result<(Vec<u8>, Vec<(u32, Vec<u8>)>), String> {
    if buf.len() < 28 || &buf[0..8] != b"VjCD0100" {
        return Err("Not a valid VjCD0100 binary file".to_string());
    }
    let mut pos = 28usize;
    let mut depth = 0i32;
    let mut first_page_offset: Option<usize> = None;
    let mut post_page_doc_props = Vec::<u8>::new();
    let mut pages = Vec::<(u32, Vec<u8>)>::new();
    let mut current_page_start: Option<(u32, usize)> = None;

    while pos + 2 <= buf.len() {
        let tag_pos = pos;
        let tag = u16::from_le_bytes([buf[pos], buf[pos + 1]]);
        pos += 2;

        if tag == 0 {
            if depth == 0 {
                // End of document
                break;
            }
            depth -= 1;
            if depth == 0 {
                if let Some((page_id, start)) = current_page_start.take() {
                    pages.push((page_id, buf[start..pos].to_vec()));
                }
            }
            continue;
        }

        if (tag & 0x8000) != 0 {
            if pos + 4 > buf.len() {
                break;
            }
            let obj_id = u32::from_le_bytes([buf[pos], buf[pos + 1], buf[pos + 2], buf[pos + 3]]);
            pos += 4;
            if depth == 0 && tag == 0x8001 {
                if first_page_offset.is_none() {
                    first_page_offset = Some(tag_pos);
                }
                current_page_start = Some((obj_id, tag_pos));
            }
            depth += 1;
        } else {
            if pos + 2 > buf.len() {
                break;
            }
            let mut vlen = u16::from_le_bytes([buf[pos], buf[pos + 1]]) as usize;
            pos += 2;
            if vlen == 0xFFFF {
                if pos + 4 > buf.len() {
                    break;
                }
                vlen = u32::from_le_bytes([buf[pos], buf[pos + 1], buf[pos + 2], buf[pos + 3]])
                    as usize;
                pos += 4;
            }
            if pos + vlen > buf.len() {
                break;
            }
            let prop_end = pos + vlen;
            // If a document-level property (like ColorTable 0x0300 or FontTable 0x0100) appears AFTER pages!
            if depth == 0
                && first_page_offset.is_some()
                && tag != 0x0b00
                && tag != 0x0b01
                && tag != 0x0b02
            {
                post_page_doc_props.extend_from_slice(&buf[tag_pos..prop_end]);
            }
            pos = prop_end;
        }
    }

    let prefix_end = first_page_offset.unwrap_or(buf.len().saturating_sub(2));
    let mut prefix = buf[0..prefix_end].to_vec();
    prefix.extend_from_slice(&post_page_doc_props);
    Ok((prefix, pages))
}

fn extract_attr_value<'a>(xml_tag: &'a str, attr: &str) -> Option<&'a str> {
    let needle = format!("{}=\"", attr);
    let idx = xml_tag.find(&needle)?;
    let rest = &xml_tag[idx + needle.len()..];
    let end = rest.find('"')?;
    Some(&rest[..end])
}

fn parse_template_grid_from_full_cdxml(full_cdxml: &str) -> (usize, usize, f32) {
    let mut cols = 4usize;
    let mut rows = 0usize;
    let mut pane_h = 0.0f32;
    if let Some(tg_idx) = full_cdxml.find("<templategrid") {
        let rest = &full_cdxml[tg_idx..];
        if let Some(end_idx) = rest.find('>') {
            let tag_str = &rest[..end_idx];
            if let Some(c) = extract_attr_value(tag_str, "NumColumns").and_then(|v| v.parse().ok())
            {
                if c > 0 {
                    cols = c;
                }
            }
            if let Some(r) = extract_attr_value(tag_str, "NumRows").and_then(|v| v.parse().ok()) {
                rows = r;
            }
            if let Some(p) = extract_attr_value(tag_str, "PaneHeight").and_then(|v| v.parse().ok())
            {
                pane_h = p;
            }
        }
    }
    (cols, rows, pane_h)
}

fn extract_page_name_from_cdxml(page_cdxml: &str, category: &str, idx_1based: usize) -> String {
    // 1. Look for <annotation Keyword="Name" Content="..."/> (ChemDrawSDK standard output)
    let mut search_from = 0usize;
    while let Some(rel) = page_cdxml[search_from..].find("<annotation") {
        let start = search_from + rel;
        let rest = &page_cdxml[start..];
        let Some(end_rel) = rest.find('>') else { break };
        let tag_str = &rest[..end_rel];
        if extract_attr_value(tag_str, "Keyword") == Some("Name") {
            if let Some(val) = extract_attr_value(tag_str, "Content") {
                let trimmed = val.trim();
                if !trimmed.is_empty() {
                    return trimmed
                        .replace("&amp;", "&")
                        .replace("&lt;", "<")
                        .replace("&gt;", ">")
                        .replace("&quot;", "\"")
                        .replace("&apos;", "'");
                }
            }
        }
        search_from = start + end_rel + 1;
    }

    // 2. Fallback: <objecttag Type="Undefined" Name="Name" Value="..."/>
    search_from = 0;
    while let Some(rel) = page_cdxml[search_from..].find("<objecttag") {
        let start = search_from + rel;
        let rest = &page_cdxml[start..];
        let Some(end_rel) = rest.find('>') else { break };
        let tag_str = &rest[..end_rel];
        if extract_attr_value(tag_str, "Name") == Some("Name") {
            if let Some(val) = extract_attr_value(tag_str, "Value") {
                let trimmed = val.trim();
                if !trimmed.is_empty() {
                    return trimmed
                        .replace("&amp;", "&")
                        .replace("&lt;", "<")
                        .replace("&gt;", ">")
                        .replace("&quot;", "\"")
                        .replace("&apos;", "'");
                }
            }
        }
        search_from = start + end_rel + 1;
    }
    format!("{} #{}", category, idx_1based)
}

fn png_dimensions(png: &[u8]) -> Option<(u32, u32)> {
    if png.len() >= 24 && &png[0..8] == b"\x89PNG\r\n\x1a\n" {
        let w = u32::from_be_bytes([png[16], png[17], png[18], png[19]]);
        let h = u32::from_be_bytes([png[20], png[21], png[22], png[23]]);
        Some((w, h))
    } else {
        None
    }
}

fn main() {
    if !ChemDrawNativeBridge::sdk_available() {
        eprintln!("ERROR: ChemDrawNativeBridge::sdk_available() returned false!");
        std::process::exit(1);
    }

    let root_dir = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../..");
    let templates_dir = root_dir.join("assets/templates");
    let out_dir = root_dir.join("target/ctp_golden_cache");
    fs::create_dir_all(&out_dir).expect("create target/ctp_golden_cache");

    let mut entries: Vec<PathBuf> = fs::read_dir(&templates_dir)
        .expect("read assets/templates")
        .filter_map(|e| e.ok().map(|x| x.path()))
        .filter(|p| p.extension().and_then(|s| s.to_str()) == Some("ctp"))
        .collect();
    entries.sort();

    println!("Found {} .ctp files in {:?}", entries.len(), templates_dir);

    let mut total_extracted = 0usize;
    let mut all_manifests = Vec::new();

    for ctp_path in &entries {
        let stem = ctp_path.file_stem().unwrap().to_string_lossy().to_string();
        let slug = slugify_category(&stem);
        let raw_bytes = fs::read(ctp_path).expect("read .ctp");

        let full_cdxml = ChemDrawNativeBridge::cdx_to_cdxml_native(&raw_bytes).unwrap_or_default();
        let (num_columns, num_rows, pane_height) = parse_template_grid_from_full_cdxml(&full_cdxml);

        let (prefix, pages) = split_ctp_pages(&raw_bytes).expect("split_ctp_pages");
        let cat_png_dir = out_dir.join("png").join(&slug);
        let cat_cdxml_dir = out_dir.join("cdxml").join(&slug);
        fs::create_dir_all(&cat_png_dir).unwrap();
        fs::create_dir_all(&cat_cdxml_dir).unwrap();
        if !full_cdxml.is_empty() {
            fs::write(
                out_dir.join("cdxml").join(format!("{}_full.cdxml", slug)),
                &full_cdxml,
            )
            .unwrap();
        }

        let mut cat_items = Vec::new();
        for (p_idx, (raw_page_id, page_slice)) in pages.iter().enumerate() {
            let mut single_cdx = Vec::with_capacity(prefix.len() + page_slice.len() + 2);
            single_cdx.extend_from_slice(&prefix);
            single_cdx.extend_from_slice(page_slice);
            single_cdx.extend_from_slice(&[0u8, 0u8]); // End-of-document tag 0x0000

            let Some(page_cdxml) = ChemDrawNativeBridge::cdx_to_cdxml_native(&single_cdx) else {
                continue;
            };

            // Check if page actually contains drawable objects (<fragment, <graphic, <curve, <bioshape, <arrow, <bracket, <t )
            let has_drawable = page_cdxml.contains("<fragment")
                || page_cdxml.contains("<graphic")
                || page_cdxml.contains("<curve")
                || page_cdxml.contains("<bioshape")
                || page_cdxml.contains("<arrow")
                || page_cdxml.contains("<bracket");
            if !has_drawable {
                // Skip pure empty spacer cells or section header text-only cells (like "SUGARS" in Hexoses)
                continue;
            }

            // Render 144 DPI (scale = 2.0) transparent Golden Reference PNG via official ChemDrawSDK
            let Some(png_bytes) = ChemDrawNativeBridge::render_cdx_native(
                &single_cdx,
                NativeRenderFormat::Png,
                2.0,
                true,
            ) else {
                continue;
            };
            let Some((gw, gh)) = png_dimensions(&png_bytes) else {
                continue;
            };
            if gw <= 2 || gh <= 2 {
                continue;
            }

            let item_num = cat_items.len() + 1;
            let name = extract_page_name_from_cdxml(&page_cdxml, &stem, item_num);
            let is_chemical = page_cdxml.contains("<fragment")
                && !page_cdxml.contains("<bioshape")
                && !page_cdxml.contains("FillType=\"Shaded\"");

            let png_path = cat_png_dir.join(format!("{:03}.png", item_num));
            let cdxml_path = cat_cdxml_dir.join(format!("{:03}.cdxml", item_num));
            fs::write(&png_path, &png_bytes).unwrap();
            fs::write(&cdxml_path, &page_cdxml).unwrap();

            cat_items.push(ExtractedPageEntry {
                page_index: p_idx,
                raw_page_id: *raw_page_id,
                name,
                cdxml: page_cdxml,
                golden_png_path: png_path.to_string_lossy().to_string(),
                golden_width: gw,
                golden_height: gh,
                is_chemical,
            });
        }

        println!(
            "  [{:<24}] cols={} rows={} raw_pages={:<3} -> valid_items={}",
            stem,
            num_columns,
            num_rows,
            pages.len(),
            cat_items.len()
        );
        total_extracted += cat_items.len();

        let manifest = ExtractedCategoryManifest {
            category: stem,
            slug: slug.clone(),
            num_columns,
            num_rows,
            pane_height,
            total_raw_pages: pages.len(),
            items: cat_items,
        };
        fs::write(
            out_dir.join(format!("{}.json", slug)),
            serde_json::to_string_pretty(&manifest).unwrap(),
        )
        .unwrap();
        all_manifests.push(manifest);
    }

    fs::write(
        out_dir.join("index.json"),
        serde_json::to_string_pretty(&all_manifests).unwrap(),
    )
    .unwrap();
    println!(
        "\nSUCCESS: Extracted {} lossless CDXML templates + Golden PNGs across {} categories into {:?}",
        total_extracted,
        all_manifests.len(),
        out_dir
    );
}
