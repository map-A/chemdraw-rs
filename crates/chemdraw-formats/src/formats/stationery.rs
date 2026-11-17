//! ChemDraw Stationery (.cds, .cdxml, .json) Scanning & Loading Subsystem
//!
//! Provides bidirectional alignment with ChemDraw's 21 official journal style specifications,
//! CDX binary stationery decoding (`VjCD0100`), and automatic scanning of local disk directories.

use chemdraw_core::{ChemicalStyle, JournalPreset};
use crate::page_setup::{PageMargins, PageOrientation, PageSetup, PaperSize};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::path::{Path, PathBuf};

pub const CDX_MAGIC: &[u8; 8] = b"VjCD0100";

// CDX Property Tags for Documents and Styles
const TAG_END_OBJECT: u16 = 0x0000;
const TAG_DOCUMENT_TITLE: u16 = 0x0008;
const TAG_FONTTABLE: u16 = 0x0100;
const TAG_COLORTABLE: u16 = 0x0300;
const TAG_COLOR_BG: u16 = 0x0301;
const TAG_COLOR_FG: u16 = 0x0302;
const TAG_SHOW_ATOM_NUMBER: u16 = 0x0442;
const TAG_SHOW_TERMINAL_CARBON: u16 = 0x0444;
const TAG_CHAIN_ANGLE: u16 = 0x0803;
const TAG_BOND_SPACING: u16 = 0x0804;
const TAG_BOND_LENGTH: u16 = 0x0805;
const TAG_BOLD_WIDTH: u16 = 0x0806;
const TAG_LINE_WIDTH: u16 = 0x0807;
const TAG_MARGIN_WIDTH: u16 = 0x0808;
const TAG_HASH_SPACING: u16 = 0x0809;
const TAG_LABEL_FONT: u16 = 0x080a;
const TAG_CAPTION_FONT: u16 = 0x080b;
const TAG_PAGES_WIDE: u16 = 0x080f;
const TAG_PAGES_HIGH: u16 = 0x0810;
const TAG_PAGE_WIDTH: u16 = 0x0812;
const TAG_PAGE_HEIGHT: u16 = 0x0813;

/// Summary descriptor for stationery listed in UI menus
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct StationerySummary {
    pub id: String,
    pub name: String,
    pub file_path: String,
    pub format: String, // "cds" | "cdxml" | "json"
    pub is_builtin: bool,
    pub description: String,
}

/// Fully decoded stationery document containing layout style and page setup
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct StationeryFileResult {
    pub name: String,
    pub file_path: Option<String>,
    pub format: String,
    pub is_builtin: bool,
    pub style: ChemicalStyle,
    pub page_setup: Option<PageSetup>,
}

/// Check if buffer starts with CDX binary magic header
pub fn is_cds_binary(bytes: &[u8]) -> bool {
    bytes.len() >= 8 && &bytes[0..8] == CDX_MAGIC
}

/// Parse a `.cds` binary ChemDraw stationery buffer into `StationeryFileResult`
pub fn parse_cds_bytes(bytes: &[u8], filename_hint: Option<&str>) -> Result<StationeryFileResult, String> {
    if !is_cds_binary(bytes) {
        return Err("Not a valid ChemDraw CDS binary file (Missing VjCD0100 header)".to_string());
    }

    let mut cursor = 24; // skip 8-byte magic + 16-byte header
    let len = bytes.len();
    let mut props: HashMap<u16, Vec<u8>> = HashMap::new();
    let mut fonts: HashMap<u16, String> = HashMap::new();
    let mut colors: Vec<(u8, u8, u8)> = Vec::new();

    while cursor + 2 <= len {
        let tag = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]);
        cursor += 2;

        if tag == TAG_END_OBJECT {
            continue;
        }

        if tag >= 0x8000 {
            // Object start: 4-byte object ID follows
            if cursor + 4 > len {
                break;
            }
            cursor += 4;
            continue;
        }

        // Property: 2-byte length follows
        if cursor + 2 > len {
            break;
        }
        let plen = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]) as usize;
        cursor += 2;

        if cursor + plen > len {
            break;
        }
        let val = &bytes[cursor..cursor + plen];
        cursor += plen;

        if tag == TAG_FONTTABLE {
            let mut sub_c = 2; // skip font count u16
            while sub_c + 6 <= val.len() {
                let fid = u16::from_le_bytes([val[sub_c], val[sub_c + 1]]);
                let nlen = u16::from_le_bytes([val[sub_c + 4], val[sub_c + 5]]) as usize;
                if sub_c + 6 + nlen <= val.len() {
                    let fname = String::from_utf8_lossy(&val[sub_c + 6..sub_c + 6 + nlen]).to_string();
                    fonts.insert(fid, fname);
                }
                sub_c += 6 + nlen;
            }
        } else if tag == TAG_COLORTABLE && val.len() >= 2 {
            let count = u16::from_le_bytes([val[0], val[1]]) as usize;
            for i in 0..count {
                let offset = 2 + i * 6;
                if offset + 6 <= val.len() {
                    let r = val[offset + 1];
                    let g = val[offset + 3];
                    let b = val[offset + 5];
                    colors.push((r, g, b));
                }
            }
        }

        props.insert(tag, val.to_vec());
    }

    // Extract Document Title / Name
    let doc_title = if let Some(title_bytes) = props.get(&TAG_DOCUMENT_TITLE) {
        if title_bytes.len() > 2 {
            String::from_utf8_lossy(&title_bytes[2..]).trim_end_matches(".cds").to_string()
        } else {
            String::new()
        }
    } else {
        String::new()
    };

    let name = if !doc_title.is_empty() {
        doc_title
    } else if let Some(hint) = filename_hint {
        Path::new(hint)
            .file_stem()
            .and_then(|s| s.to_str())
            .unwrap_or("Stationery")
            .to_string()
    } else {
        "Stationery".to_string()
    };

    // Match against official 21 presets if name matches
    let matched_preset = JournalPreset::all_official_presets()
        .iter()
        .find(|p| {
            if let Some(cf) = p.cds_filename() {
                if let Some(hint) = filename_hint {
                    if hint.ends_with(cf) || hint.contains(&cf.replace(".cds", "")) {
                        return true;
                    }
                }
                if name.contains(&cf.replace(".cds", "")) || cf.starts_with(&name) {
                    return true;
                }
            }
            false
        })
        .copied();

    // 16.16 Fixed Point helper
    let read_fixed_32 = |tag: u16, default_val: f32| -> f32 {
        if let Some(v) = props.get(&tag) {
            if v.len() >= 4 {
                let raw = i32::from_le_bytes([v[0], v[1], v[2], v[3]]);
                return raw as f32 / 65536.0;
            }
        }
        default_val
    };

    let read_u16 = |tag: u16, default_val: u16| -> u16 {
        if let Some(v) = props.get(&tag) {
            if v.len() >= 2 {
                return u16::from_le_bytes([v[0], v[1]]);
            }
        }
        default_val
    };

    let bond_length_pt = read_fixed_32(TAG_BOND_LENGTH, 14.4);
    let line_width_pt = read_fixed_32(TAG_LINE_WIDTH, 0.60);
    let bold_width_pt = read_fixed_32(TAG_BOLD_WIDTH, 2.01);
    let margin_width_pt = read_fixed_32(TAG_MARGIN_WIDTH, 1.59);
    let hash_spacing_pt = read_fixed_32(TAG_HASH_SPACING, 2.49);
    let chain_angle = read_fixed_32(TAG_CHAIN_ANGLE, 120.0);
    let bond_spacing_pct = read_u16(TAG_BOND_SPACING, 180) as f32 / 10.0;

    let show_terminal_carbons = props
        .get(&TAG_SHOW_TERMINAL_CARBON)
        .or_else(|| props.get(&TAG_SHOW_ATOM_NUMBER))
        .map(|v| !v.is_empty() && v[0] == 1)
        .unwrap_or(false)
        || name.contains("Terminal");

    // Fonts
    let (lbl_font_name, lbl_size_pt) = if let Some(v) = props.get(&TAG_LABEL_FONT) {
        if v.len() >= 6 {
            let fid = u16::from_le_bytes([v[0], v[1]]);
            let sz = u16::from_le_bytes([v[4], v[5]]) as f32 / 20.0;
            let fname = fonts.get(&fid).cloned().unwrap_or_else(|| "Arial".to_string());
            (fname, if sz > 0.0 { sz } else { 10.0 })
        } else {
            ("Arial".to_string(), 10.0)
        }
    } else {
        ("Arial".to_string(), 10.0)
    };

    let (cap_font_name, cap_size_pt) = if let Some(v) = props.get(&TAG_CAPTION_FONT) {
        if v.len() >= 6 {
            let fid = u16::from_le_bytes([v[0], v[1]]);
            let sz = u16::from_le_bytes([v[4], v[5]]) as f32 / 20.0;
            let fname = fonts.get(&fid).cloned().unwrap_or_else(|| "Times New Roman".to_string());
            (fname, if sz > 0.0 { sz } else { 10.0 })
        } else {
            ("Times New Roman".to_string(), 10.0)
        }
    } else {
        ("Times New Roman".to_string(), 10.0)
    };

    // Colors
    let bg_idx = read_u16(TAG_COLOR_BG, 0) as usize;
    let fg_idx = read_u16(TAG_COLOR_FG, 1) as usize;

    let bg_color = if name.contains("Dark") {
        "#1e293b".to_string()
    } else if bg_idx < colors.len() {
        let c = colors[bg_idx];
        format!("#{:02x}{:02x}{:02x}", c.0, c.1, c.2)
    } else {
        "#ffffff".to_string()
    };

    let fg_color = if name.contains("Dark") {
        "#f8fafc".to_string()
    } else if fg_idx < colors.len() {
        let c = colors[fg_idx];
        format!("#{:02x}{:02x}{:02x}", c.0, c.1, c.2)
    } else {
        "#0f172a".to_string()
    };

    // Convert Points to Canvas Pixels (ChemDraw Standard baseline: 14.4 pt = 42.0 px)
    const PT_TO_PX: f32 = 42.0 / 14.4; // ~2.9167
    let bond_length = (bond_length_pt * PT_TO_PX).round();
    let bond_stroke_width = ((line_width_pt * (1.8 / 0.60)) * 10.0).round() / 10.0;
    let bold_width = ((bold_width_pt * (5.5 / 2.01)) * 10.0).round() / 10.0;
    let double_bond_spacing = ((bond_spacing_pct / 100.0) * bond_length * 0.65).max(3.5);
    let hash_spacing = ((hash_spacing_pt * (3.0 / 2.49)) * 10.0).round() / 10.0;
    let atom_label_margin = ((margin_width_pt * (9.5 / 1.59)) * 10.0).round() / 10.0;

    let mut style = ChemicalStyle {
        preset: matched_preset.unwrap_or(JournalPreset::Custom),
        atom_font_size: lbl_size_pt,
        bond_length,
        bond_stroke_width: bond_stroke_width.max(1.2),
        bold_width: bold_width.max(3.0),
        double_bond_spacing,
        hash_spacing: hash_spacing.max(1.8),
        atom_label_margin: atom_label_margin.max(5.0),
        chain_angle_deg: chain_angle,
        show_terminal_carbons,
        show_atom_numbers: false,
        show_stereochemistry: true,
        bg_color,
        fg_color,
        atom_font_family: Some(lbl_font_name),
        caption_font_family: Some(cap_font_name),
        caption_font_size: Some(cap_size_pt),
    };

    // If perfectly matched an official preset, we can also ensure standard presets are fine-tuned
    if let Some(preset) = matched_preset {
        style.preset = preset;
    }

    // Page Setup
    let pages_w = read_u16(TAG_PAGES_WIDE, 1) as usize;
    let pages_h = read_u16(TAG_PAGES_HIGH, 1) as usize;
    let page_w_pt = read_fixed_32(TAG_PAGE_WIDTH, 540.0);
    let page_h_pt = read_fixed_32(TAG_PAGE_HEIGHT, 720.0);

    let paper_size = if (page_w_pt - 595.0).abs() < 20.0 && (page_h_pt - 842.0).abs() < 20.0 {
        PaperSize::A4
    } else if (page_w_pt - 612.0).abs() < 20.0 && (page_h_pt - 792.0).abs() < 20.0 {
        PaperSize::Letter
    } else if name.contains("A4") {
        PaperSize::A4
    } else {
        PaperSize::Custom {
            width_mm: page_w_pt * 25.4 / 72.0,
            height_mm: page_h_pt * 25.4 / 72.0,
        }
    };

    let orientation = if page_w_pt > page_h_pt || name.contains("Slide") {
        PageOrientation::Landscape
    } else {
        PageOrientation::Portrait
    };

    let page_setup = PageSetup {
        paper_size,
        orientation,
        margins: PageMargins::default(),
        scale_percent: 100.0,
        show_page_boundary: pages_w > 1 || pages_h > 1 || name.contains("A4") || name.contains("Slide"),
        show_tile_grid: pages_w > 1 || pages_h > 1,
        tiles_across: pages_w.max(1),
        tiles_down: pages_h.max(1),
        print_document_title: true,
    };

    Ok(StationeryFileResult {
        name,
        file_path: filename_hint.map(|s| s.to_string()),
        format: "cds".to_string(),
        is_builtin: matched_preset.is_some(),
        style,
        page_setup: Some(page_setup),
    })
}

/// Parse a JSON serialized stationery document
pub fn parse_json_stationery(json_str: &str, filename_hint: Option<&str>) -> Result<StationeryFileResult, String> {
    // Try parsing as combined StationeryFileResult
    if let Ok(res) = serde_json::from_str::<StationeryFileResult>(json_str) {
        return Ok(res);
    }

    // Try parsing as ChemicalStyle
    if let Ok(style) = serde_json::from_str::<ChemicalStyle>(json_str) {
        let name = filename_hint
            .and_then(|h| Path::new(h).file_stem().and_then(|s| s.to_str()))
            .unwrap_or(style.preset.name())
            .to_string();
        return Ok(StationeryFileResult {
            name,
            file_path: filename_hint.map(|s| s.to_string()),
            format: "json".to_string(),
            is_builtin: false,
            style,
            page_setup: Some(PageSetup::default()),
        });
    }

    Err("Invalid JSON stationery specification".to_string())
}

/// Parse ChemDraw XML (.cdxml) for style properties
pub fn parse_cdxml_stationery(xml: &str, filename_hint: Option<&str>) -> Result<StationeryFileResult, String> {
    let mut style = ChemicalStyle::default();
    let name = filename_hint
        .and_then(|h| Path::new(h).file_stem().and_then(|s| s.to_str()))
        .unwrap_or("Custom CDXML Stationery")
        .to_string();

    // Extract attributes using fast substring scanning
    let extract_attr_f32 = |tag: &str| -> Option<f32> {
        let pattern = format!("{}=\"", tag);
        if let Some(pos) = xml.find(&pattern) {
            let start = pos + pattern.len();
            if let Some(end) = xml[start..].find('"') {
                return xml[start..start + end].parse::<f32>().ok();
            }
        }
        None
    };

    if let Some(bl) = extract_attr_f32("BondLength") {
        style.bond_length = (bl * (42.0 / 14.4)).round();
    }
    if let Some(lw) = extract_attr_f32("LineWidth") {
        style.bond_stroke_width = (lw * (1.8 / 0.6)).max(1.0);
    }
    if let Some(bw) = extract_attr_f32("BoldWidth") {
        style.bold_width = (bw * (5.5 / 2.01)).max(2.5);
    }
    if let Some(ca) = extract_attr_f32("ChainAngle") {
        style.chain_angle_deg = ca;
    }
    if let Some(lbl_sz) = extract_attr_f32("LabelSize") {
        style.atom_font_size = lbl_sz;
    }

    style.preset = JournalPreset::Custom;

    Ok(StationeryFileResult {
        name,
        file_path: filename_hint.map(|s| s.to_string()),
        format: "cdxml".to_string(),
        is_builtin: false,
        style,
        page_setup: Some(PageSetup::default()),
    })
}

/// Load any stationery file from disk (.cds, .cdxml, .json)
pub fn load_stationery_from_disk(path: &Path) -> Result<StationeryFileResult, String> {
    if !path.exists() {
        return Err(format!("Stationery file not found: {}", path.display()));
    }

    let bytes = fs::read(path).map_err(|e| format!("Failed to read {}: {}", path.display(), e))?;
    let path_str = path.to_string_lossy().to_string();

    if is_cds_binary(&bytes) {
        return parse_cds_bytes(&bytes, Some(&path_str));
    }

    let text = String::from_utf8_lossy(&bytes);
    if text.trim_start().starts_with('{') {
        return parse_json_stationery(&text, Some(&path_str));
    }

    if text.contains("<CDXML") {
        return parse_cdxml_stationery(&text, Some(&path_str));
    }

    Err(format!("Unsupported stationery file format for {}", path.display()))
}

/// Scan disk directories for custom and builtin stationery (.cds, .cdxml, .json)
pub fn scan_stationery_in_dirs(dirs: &[PathBuf]) -> Vec<StationerySummary> {
    let mut results: Vec<StationerySummary> = Vec::new();
    let mut seen_paths: HashMap<String, bool> = HashMap::new();

    for dir in dirs {
        if !dir.exists() || !dir.is_dir() {
            continue;
        }

        let entries = match fs::read_dir(dir) {
            Ok(e) => e,
            Err(_) => continue,
        };

        for entry in entries.flatten() {
            let p = entry.path();
            if !p.is_file() {
                continue;
            }

            let ext = match p.extension().and_then(|s| s.to_str()) {
                Some(e) => e.to_lowercase(),
                None => continue,
            };

            if ext != "cds" && ext != "cdxml" && ext != "json" {
                continue;
            }

            let canonical_str = p.canonicalize().unwrap_or_else(|_| p.clone()).to_string_lossy().to_string();
            if seen_paths.contains_key(&canonical_str) {
                continue;
            }
            seen_paths.insert(canonical_str.clone(), true);

            let stem = p.file_stem().and_then(|s| s.to_str()).unwrap_or("Stationery").to_string();
            let is_builtin = JournalPreset::all_official_presets().iter().any(|preset| {
                preset.cds_filename().map(|cf| cf.replace(".cds", "") == stem).unwrap_or(false)
            });

            let desc = format!("{} 格式样式表 ({})", ext.to_uppercase(), stem);

            results.push(StationerySummary {
                id: format!("stationery_{}", stem.to_lowercase().replace([' ', '.', '(', ')'], "_")),
                name: stem,
                file_path: canonical_str,
                format: ext,
                is_builtin,
                description: desc,
            });
        }
    }

    // Sort: builtins first by official order, then alphabetical
    results.sort_by(|a, b| {
        if a.is_builtin != b.is_builtin {
            return b.is_builtin.cmp(&a.is_builtin);
        }
        a.name.cmp(&b.name)
    });

    results
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_scan_and_parse_all_21_stationery() {
        let repo_stationery = PathBuf::from("stationery");
        if !repo_stationery.exists() {
            return;
        }

        let scanned = scan_stationery_in_dirs(&[repo_stationery.clone()]);
        assert_eq!(scanned.len(), 21, "Expected 21 stationery files scanned in stationery/ directory");

        for item in scanned {
            let res = load_stationery_from_disk(Path::new(&item.file_path))
                .expect(&format!("Failed to parse stationery {}", item.name));
            assert!(res.style.bond_length > 20.0, "Bond length should be positive px");
            assert!(res.style.bond_stroke_width >= 1.0, "Stroke width should be valid");
            assert!(res.page_setup.is_some(), "Page setup should be parsed");
        }
    }
}
