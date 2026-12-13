//! ChemDraw Binary Stationery (.cds / CDX) Parser & Embedded Presets
//!
//! Decodes ChemDraw's binary stationery format (`VjCD0100`), extracting
//! publication-grade styling parameters (bond length, stroke width, bold width,
//! spacings, font sizes, page geometry, colors) into structured `CdxmlDocument`
//! and `ChemicalStyle`.
//!
//! Embedded with the complete 21 official journal style specifications.
//! 100% portable and cross-platform with zero hardcoded filesystem paths.

use crate::error::BridgeError;
use crate::model::{CdxmlDocument, CdxmlPage, ChemicalStyle};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::path::{Path, PathBuf};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StationerySummary {
    pub id: String,
    pub name: String,
    pub category: String,
    pub file_path: String,
    pub is_builtin: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StationeryFileResult {
    pub name: String,
    pub style: ChemicalStyle,
    pub page_setup: Option<crate::page_setup::PageSetup>,
    pub document: Option<CdxmlDocument>,
}

pub fn is_cds_binary(bytes: &[u8]) -> bool {
    bytes.len() >= 8 && &bytes[0..8] == CDX_MAGIC
}

pub fn scan_stationery_in_dirs(dirs: &[PathBuf]) -> Vec<StationerySummary> {
    let mut summaries = Vec::new();
    let mut seen_names = std::collections::HashSet::new();

    // 1. First add the 21 official embedded presets
    for &file in all_embedded_stationery_names() {
        let stem = file.strip_suffix(".cds").unwrap_or(file);
        seen_names.insert(stem.to_string());
        summaries.push(StationerySummary {
            id: format!(
                "stationery_{}",
                stem.to_lowercase().replace([' ', '.', '(', ')'], "_")
            ),
            name: stem.to_string(),
            category: "Official Presets".to_string(),
            file_path: format!("embedded://{}", file),
            is_builtin: true,
        });
    }

    // 2. Scan disk directories for custom stationery
    for dir in dirs {
        if !dir.exists() {
            continue;
        }
        if let Ok(entries) = std::fs::read_dir(dir) {
            for entry in entries.flatten() {
                let path = entry.path();
                let ext = path
                    .extension()
                    .and_then(|s| s.to_str())
                    .unwrap_or("")
                    .to_lowercase();
                if ext == "cds" || ext == "cdxml" {
                    let stem = path
                        .file_stem()
                        .and_then(|s| s.to_str())
                        .unwrap_or("")
                        .to_string();
                    if !seen_names.contains(&stem) {
                        seen_names.insert(stem.clone());
                        summaries.push(StationerySummary {
                            id: format!(
                                "custom_{}",
                                stem.to_lowercase().replace([' ', '.', '(', ')'], "_")
                            ),
                            name: stem,
                            category: "Custom".to_string(),
                            file_path: path.to_string_lossy().to_string(),
                            is_builtin: false,
                        });
                    }
                }
            }
        }
    }

    summaries
}

pub fn load_stationery_from_disk(path: &Path) -> Result<StationeryFileResult, String> {
    let path_str = path.to_string_lossy().to_string();
    if let Some(embedded_name) = path_str.strip_prefix("embedded://") {
        if let Some(bytes) = get_embedded_stationery_cds(embedded_name) {
            let doc = parse_cds_document(bytes).map_err(|e| e.to_string())?;
            let page_setup = crate::page_setup::PageSetup::from_cdxml_page(&doc.page);
            return Ok(StationeryFileResult {
                name: embedded_name
                    .strip_suffix(".cds")
                    .unwrap_or(embedded_name)
                    .to_string(),
                style: doc.style.clone(),
                page_setup: Some(page_setup),
                document: Some(doc),
            });
        }
    }

    let bytes =
        std::fs::read(path).map_err(|e| format!("Failed to read {}: {}", path.display(), e))?;
    if is_cds_binary(&bytes) {
        let doc = parse_cds_document(&bytes).map_err(|e| e.to_string())?;
        let page_setup = crate::page_setup::PageSetup::from_cdxml_page(&doc.page);
        let name = path
            .file_stem()
            .and_then(|s| s.to_str())
            .unwrap_or("Stationery")
            .to_string();
        return Ok(StationeryFileResult {
            name,
            style: doc.style.clone(),
            page_setup: Some(page_setup),
            document: Some(doc),
        });
    }

    if let Ok(xml) = std::str::from_utf8(&bytes) {
        if let Ok(doc) = crate::cdxml::parse_cdxml_document(xml) {
            let page_setup = crate::page_setup::PageSetup::from_cdxml_page(&doc.page);
            let name = path
                .file_stem()
                .and_then(|s| s.to_str())
                .unwrap_or("Stationery")
                .to_string();
            return Ok(StationeryFileResult {
                name,
                style: doc.style.clone(),
                page_setup: Some(page_setup),
                document: Some(doc),
            });
        }
    }

    Err(format!(
        "Unsupported stationery format for {}",
        path.display()
    ))
}

pub const CDX_MAGIC: &[u8; 8] = b"VjCD0100";

// CDX Object & Property Tags for Document, Page, Color and Drawing Styles
const TAG_END_OBJECT: u16 = 0x0000;
const OBJ_PAGE: u16 = 0x8001;
const TAG_BOUNDING_BOX: u16 = 0x0204;
const TAG_COLOR_TABLE: u16 = 0x0300;
const TAG_FOREGROUND_COLOR: u16 = 0x0301;
const TAG_BACKGROUND_COLOR: u16 = 0x0302;
const TAG_PRINT_MARGINS: u16 = 0x0802;
const TAG_CHAIN_ANGLE: u16 = 0x0803;
const TAG_BOND_SPACING: u16 = 0x0804;
const TAG_BOND_LENGTH: u16 = 0x0805;
const TAG_BOLD_WIDTH: u16 = 0x0806;
const TAG_LINE_WIDTH: u16 = 0x0807;
const TAG_MARGIN_WIDTH: u16 = 0x0808;
const TAG_HASH_SPACING: u16 = 0x0809;
const TAG_LABEL_FONT: u16 = 0x080a;
const TAG_WIDTH_PAGES: u16 = 0x080f;
const TAG_HEIGHT_PAGES: u16 = 0x0810;
const TAG_DRAWING_SPACE_TYPE: u16 = 0x0811;
const TAG_PAGE_WIDTH: u16 = 0x0812;
const TAG_PAGE_HEIGHT: u16 = 0x0813;
const TAG_HEADER_POSITION: u16 = 0x0816;
const TAG_FOOTER_POSITION: u16 = 0x0818;
const TAG_PRINT_TRIM_MARKS: u16 = 0x0819;

/// Parse a binary `.cds` buffer into a blank `CdxmlDocument` with authentic styling & page geometry
pub fn parse_cds_document(bytes: &[u8]) -> Result<CdxmlDocument, BridgeError> {
    if bytes.len() < 22 || &bytes[0..8] != CDX_MAGIC {
        return Err(BridgeError::SerializationError(
            "Invalid ChemDraw CDS binary header (expected VjCD0100)".to_string(),
        ));
    }

    let mut cursor = 22; // Standard CDX header: 8-byte magic + 14-byte reserved/header
    let len = bytes.len();
    let mut doc_props: HashMap<u16, Vec<u8>> = HashMap::new();
    let mut page_props: HashMap<u16, Vec<u8>> = HashMap::new();
    let mut obj_stack: Vec<u16> = Vec::new();
    let mut seen_first_page = false;

    while cursor + 2 <= len {
        let tag = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]);
        cursor += 2;

        if tag == TAG_END_OBJECT {
            if let Some(popped) = obj_stack.pop() {
                if popped == OBJ_PAGE {
                    seen_first_page = true;
                }
            }
            continue;
        }

        if tag >= 0x8000 {
            // Object start: 4-byte object ID follows
            if cursor + 4 > len {
                break;
            }
            cursor += 4;
            obj_stack.push(tag);
            continue;
        }

        // Property: 2-byte length (or 0xFFFF followed by 4-byte length)
        if cursor + 2 > len {
            break;
        }
        let mut plen = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]) as usize;
        cursor += 2;
        if plen == 0xFFFF {
            if cursor + 4 > len {
                break;
            }
            plen = u32::from_le_bytes([
                bytes[cursor],
                bytes[cursor + 1],
                bytes[cursor + 2],
                bytes[cursor + 3],
            ]) as usize;
            cursor += 4;
        }
        if cursor + plen > len {
            break;
        }
        let val = &bytes[cursor..cursor + plen];
        cursor += plen;

        let in_page = obj_stack.last().copied() == Some(OBJ_PAGE) && !seen_first_page;
        if in_page {
            page_props.insert(tag, val.to_vec());
        } else if obj_stack.len() <= 1 {
            doc_props.insert(tag, val.to_vec());
        }
    }

    let read_fixed_32 = |map: &HashMap<u16, Vec<u8>>, tag: u16, default_val: f32| -> f32 {
        if let Some(v) = map.get(&tag) {
            if v.len() >= 4 {
                let raw = i32::from_le_bytes([v[0], v[1], v[2], v[3]]);
                return raw as f32 / 65536.0;
            }
        }
        default_val
    };

    let read_opt_fixed_32 = |map: &HashMap<u16, Vec<u8>>, tag: u16| -> Option<f32> {
        let v = map.get(&tag)?;
        if v.len() >= 4 {
            let raw = i32::from_le_bytes([v[0], v[1], v[2], v[3]]);
            Some(raw as f32 / 65536.0)
        } else {
            None
        }
    };

    let read_u16 = |map: &HashMap<u16, Vec<u8>>, tag: u16, default_val: u16| -> u16 {
        if let Some(v) = map.get(&tag) {
            if v.len() >= 2 {
                return u16::from_le_bytes([v[0], v[1]]);
            }
        }
        default_val
    };

    let read_rect_f32 = |map: &HashMap<u16, Vec<u8>>, tag: u16| -> Option<[f32; 4]> {
        let v = map.get(&tag)?;
        if v.len() >= 16 {
            let a = i32::from_le_bytes([v[0], v[1], v[2], v[3]]) as f32 / 65536.0;
            let b = i32::from_le_bytes([v[4], v[5], v[6], v[7]]) as f32 / 65536.0;
            let c = i32::from_le_bytes([v[8], v[9], v[10], v[11]]) as f32 / 65536.0;
            let d = i32::from_le_bytes([v[12], v[13], v[14], v[15]]) as f32 / 65536.0;
            Some([a, b, c, d])
        } else {
            None
        }
    };

    // Parse CDX Color Table (0x0300): 2-byte count + count * (u16 r, u16 g, u16 b)
    let mut color_table: Vec<[f32; 3]> = Vec::new();
    if let Some(ct) = doc_props.get(&TAG_COLOR_TABLE) {
        if ct.len() >= 2 {
            let count = u16::from_le_bytes([ct[0], ct[1]]) as usize;
            for i in 0..count {
                let off = 2 + i * 6;
                if off + 6 <= ct.len() {
                    let r = u16::from_le_bytes([ct[off], ct[off + 1]]) as f32 / 65535.0;
                    let g = u16::from_le_bytes([ct[off + 2], ct[off + 3]]) as f32 / 65535.0;
                    let b = u16::from_le_bytes([ct[off + 4], ct[off + 5]]) as f32 / 65535.0;
                    color_table.push([r, g, b]);
                }
            }
        }
    }

    let resolve_cdx_color = |slot: u16, fallback: &str| -> String {
        match slot {
            0 => "#000000".to_string(),
            1 => "#ffffff".to_string(),
            idx => {
                if let Some([r, g, b]) = color_table.get((idx - 2) as usize) {
                    format!(
                        "#{:02x}{:02x}{:02x}",
                        (r.clamp(0.0, 1.0) * 255.0).round() as u8,
                        (g.clamp(0.0, 1.0) * 255.0).round() as u8,
                        (b.clamp(0.0, 1.0) * 255.0).round() as u8
                    )
                } else {
                    fallback.to_string()
                }
            }
        }
    };

    let fg_slot = read_u16(&doc_props, TAG_FOREGROUND_COLOR, 0);
    let bg_slot = read_u16(&doc_props, TAG_BACKGROUND_COLOR, 1);
    let fg_color = resolve_cdx_color(fg_slot, "#0f172a");
    let bg_color = resolve_cdx_color(bg_slot, "#ffffff");

    // Standard ACS Document 1996 default baseline
    let bond_length_pt = read_fixed_32(&doc_props, TAG_BOND_LENGTH, 14.4);
    let line_width_pt = read_fixed_32(&doc_props, TAG_LINE_WIDTH, 0.60);
    let bold_width_pt = read_fixed_32(&doc_props, TAG_BOLD_WIDTH, 2.0);
    let margin_width_pt = read_fixed_32(&doc_props, TAG_MARGIN_WIDTH, 1.6);
    let hash_spacing_pt = read_fixed_32(&doc_props, TAG_HASH_SPACING, 2.5);
    let bond_spacing_pct = read_u16(&doc_props, TAG_BOND_SPACING, 180) as f32 / 10.0; // 18%
    let chain_angle_deg = read_fixed_32(&doc_props, TAG_CHAIN_ANGLE, 120.0);

    // Label font size
    let lbl_size_pt = if let Some(v) = doc_props.get(&TAG_LABEL_FONT) {
        if v.len() >= 6 {
            let sz = u16::from_le_bytes([v[4], v[5]]) as f32 / 20.0;
            if sz > 0.0 { sz } else { 10.0 }
        } else {
            10.0
        }
    } else {
        10.0
    };

    // Page geometry: CDX Page BoundingBox is [top, left, bottom, right] in 16.16 fixed-point pt
    let (bbox_w, bbox_h) =
        if let Some([top, left, bottom, right]) = read_rect_f32(&page_props, TAG_BOUNDING_BOX) {
            ((right - left).abs(), (bottom - top).abs())
        } else {
            (0.0, 0.0)
        };
    let page_w_pt = read_opt_fixed_32(&page_props, TAG_PAGE_WIDTH)
        .filter(|&v| v >= 100.0)
        .unwrap_or_else(|| if bbox_w >= 100.0 { bbox_w } else { 540.0 });
    let page_h_pt = read_opt_fixed_32(&page_props, TAG_PAGE_HEIGHT)
        .filter(|&v| v >= 100.0)
        .unwrap_or_else(|| if bbox_h >= 100.0 { bbox_h } else { 720.0 });

    let print_margins =
        read_rect_f32(&doc_props, TAG_PRINT_MARGINS).unwrap_or([36.0, 36.0, 36.0, 36.0]);
    let width_pages = read_u16(&page_props, TAG_WIDTH_PAGES, 1).max(1);
    let height_pages = read_u16(&page_props, TAG_HEIGHT_PAGES, 1).max(1);
    let is_poster = page_props
        .get(&TAG_DRAWING_SPACE_TYPE)
        .and_then(|v| v.first().copied())
        .map(|b| b == 1)
        .unwrap_or(false);
    let header_position = read_opt_fixed_32(&page_props, TAG_HEADER_POSITION);
    let footer_position = read_opt_fixed_32(&page_props, TAG_FOOTER_POSITION);
    let print_trim_marks = page_props.contains_key(&TAG_PRINT_TRIM_MARKS);

    // Canvas scaling: standard ChemDraw 14.4 pt maps to 30.0 px canvas bond length
    let pt_to_canvas = 30.0 / 14.4;
    let bond_length = (bond_length_pt * pt_to_canvas).round();
    let bond_stroke_width = (line_width_pt * pt_to_canvas).max(0.8);
    let bold_width = (bold_width_pt * pt_to_canvas).max(2.5);
    let double_bond_spacing = ((bond_spacing_pct / 100.0) * bond_length * 0.8).max(4.0);
    let hash_spacing = (hash_spacing_pt * pt_to_canvas).max(1.5);
    let atom_label_margin = (margin_width_pt * pt_to_canvas).max(2.0);

    let style = ChemicalStyle {
        bond_length,
        bond_stroke_width,
        bold_width,
        double_bond_spacing,
        hash_spacing,
        atom_label_margin,
        atom_font_size: lbl_size_pt,
        chain_angle_deg,
        bg_color,
        fg_color,
        ..ChemicalStyle::default()
    };

    let page = CdxmlPage {
        id: 1,
        bounds: [0.0, 0.0, page_w_pt, page_h_pt],
        width: page_w_pt,
        height: page_h_pt,
        print_margins,
        width_pages,
        height_pages,
        is_poster,
        header_position,
        footer_position,
        print_trim_marks,
    };

    // Construct a completely BLANK document (clean slate, zero pre-stamped atoms/bonds)
    Ok(CdxmlDocument {
        page,
        style,
        molecules: Vec::new(),
        graphics: Vec::new(),
        graphic_zs: Vec::new(),
        text_boxes: Vec::new(),
        text_box_zs: Vec::new(),
        color_table,
        font_table: std::collections::HashMap::new(),
        settings: None,
        raw_xml: None,
    })
}

/// Retrieve the raw embedded bytes for any of the 21 official ChemDraw journal stationery presets
pub fn get_embedded_stationery_cds(name: &str) -> Option<&'static [u8]> {
    let norm = name.strip_suffix(".cds").unwrap_or(name).trim();
    match norm {
        "ACS Document 1996" => Some(include_bytes!(
            "../../../assets/stationery/ACS Document 1996.cds"
        )),
        "Adv. Synth. Catal. Document" => Some(include_bytes!(
            "../../../assets/stationery/Adv. Synth. Catal. Document.cds"
        )),
        "Dark Mode" => Some(include_bytes!("../../../assets/stationery/Dark Mode.cds")),
        "I Draw Styles" => Some(include_bytes!(
            "../../../assets/stationery/I Draw Styles.cds"
        )),
        "J. Chin. Chem. Soc. Doc." | "J. Chin. Chem. Soc. Doc" => Some(include_bytes!(
            "../../../assets/stationery/J. Chin. Chem. Soc. Doc.cds"
        )),
        "J. Het. Chem." | "J. Het. Chem" => Some(include_bytes!(
            "../../../assets/stationery/J. Het. Chem.cds"
        )),
        "J. Mol. Mod. (1 Column)" => Some(include_bytes!(
            "../../../assets/stationery/J. Mol. Mod. (1 Column).cds"
        )),
        "J. Mol. Mod. (2 Column)" => Some(include_bytes!(
            "../../../assets/stationery/J. Mol. Mod. (2 Column).cds"
        )),
        "Labeled Monomers" => Some(include_bytes!(
            "../../../assets/stationery/Labeled Monomers.cds"
        )),
        "Nature Research Document" => Some(include_bytes!(
            "../../../assets/stationery/Nature Research Document.cds"
        )),
        "New A4 Document" => Some(include_bytes!(
            "../../../assets/stationery/New A4 Document.cds"
        )),
        "New Document" => Some(include_bytes!(
            "../../../assets/stationery/New Document.cds"
        )),
        "New Slide" => Some(include_bytes!("../../../assets/stationery/New Slide.cds")),
        "Phytomedicine Document" => Some(include_bytes!(
            "../../../assets/stationery/Phytomedicine Document.cds"
        )),
        "RSC (1 Column) Document" => Some(include_bytes!(
            "../../../assets/stationery/RSC (1 Column) Document.cds"
        )),
        "RSC (2 Column) Document" => Some(include_bytes!(
            "../../../assets/stationery/RSC (2 Column) Document.cds"
        )),
        "SYNTHESIS, SYNLETT Document" => Some(include_bytes!(
            "../../../assets/stationery/SYNTHESIS, SYNLETT Document.cds"
        )),
        "Science of Synthesis" => Some(include_bytes!(
            "../../../assets/stationery/Science of Synthesis.cds"
        )),
        "Show Terminal Carbon Labels" => Some(include_bytes!(
            "../../../assets/stationery/Show Terminal Carbon Labels.cds"
        )),
        "Verlag Helv. Chim. Acta Doc." | "Verlag Helv. Chim. Acta Doc" => Some(include_bytes!(
            "../../../assets/stationery/Verlag Helv. Chim. Acta Doc.cds"
        )),
        "Wiley Document" => Some(include_bytes!(
            "../../../assets/stationery/Wiley Document.cds"
        )),
        _ => None,
    }
}

/// Returns a slice of all 21 embedded stationery preset filenames
pub fn all_embedded_stationery_names() -> &'static [&'static str] {
    &[
        "ACS Document 1996.cds",
        "Adv. Synth. Catal. Document.cds",
        "Dark Mode.cds",
        "I Draw Styles.cds",
        "J. Chin. Chem. Soc. Doc.cds",
        "J. Het. Chem.cds",
        "J. Mol. Mod. (1 Column).cds",
        "J. Mol. Mod. (2 Column).cds",
        "Labeled Monomers.cds",
        "Nature Research Document.cds",
        "New A4 Document.cds",
        "New Document.cds",
        "New Slide.cds",
        "Phytomedicine Document.cds",
        "RSC (1 Column) Document.cds",
        "RSC (2 Column) Document.cds",
        "SYNTHESIS, SYNLETT Document.cds",
        "Science of Synthesis.cds",
        "Show Terminal Carbon Labels.cds",
        "Verlag Helv. Chim. Acta Doc.cds",
        "Wiley Document.cds",
    ]
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_embedded_stationery_all_exist_and_parse() {
        for name in all_embedded_stationery_names() {
            let bytes = get_embedded_stationery_cds(name)
                .unwrap_or_else(|| panic!("Missing embedded stationery: {}", name));
            assert!(bytes.len() > 100);
            assert_eq!(&bytes[0..8], CDX_MAGIC);
            let doc = parse_cds_document(bytes).expect("Failed to parse stationery CDS");
            assert!(doc.style.bond_length > 0.0);
            assert!(doc.style.bond_stroke_width > 0.0);
            assert!(
                doc.molecules.is_empty(),
                "Stationery must produce a blank document!"
            );
        }
    }

    #[test]
    fn test_stationery_page_geometry_and_colors() {
        let a4_bytes = get_embedded_stationery_cds("New A4 Document.cds").unwrap();
        let a4_doc = parse_cds_document(a4_bytes).unwrap();
        let a4_setup = crate::page_setup::PageSetup::from_cdxml_page(&a4_doc.page);
        assert_eq!(a4_setup.paper_size, crate::page_setup::PaperSize::A4);
        assert_eq!(
            a4_setup.orientation,
            crate::page_setup::PageOrientation::Portrait
        );
        assert!((a4_doc.page.width - 523.2).abs() < 1.0);
        assert!((a4_doc.page.height - 769.8).abs() < 1.0);

        let slide_bytes = get_embedded_stationery_cds("New Slide.cds").unwrap();
        let slide_doc = parse_cds_document(slide_bytes).unwrap();
        let slide_setup = crate::page_setup::PageSetup::from_cdxml_page(&slide_doc.page);
        assert_eq!(
            slide_setup.orientation,
            crate::page_setup::PageOrientation::Landscape
        );
        assert_eq!(slide_doc.style.bg_color, "#0000ff");
        assert_eq!(slide_doc.style.fg_color, "#ffffff");

        let dark_bytes = get_embedded_stationery_cds("Dark Mode.cds").unwrap();
        let dark_doc = parse_cds_document(dark_bytes).unwrap();
        let dark_setup = crate::page_setup::PageSetup::from_cdxml_page(&dark_doc.page);
        assert_eq!(dark_setup.tiles_across, 2);
        assert_eq!(dark_setup.tiles_down, 2);
        assert_eq!(dark_doc.style.bg_color, "#1f1b24");
        assert_eq!(dark_doc.style.fg_color, "#feffff");

        let rsc_bytes = get_embedded_stationery_cds("RSC (1 Column) Document.cds").unwrap();
        let rsc_doc = parse_cds_document(rsc_bytes).unwrap();
        assert!((rsc_doc.page.width - 235.28).abs() < 1.0);
        assert!((rsc_doc.page.print_margins[1] - 162.0).abs() < 1.0);
    }

    #[test]
    fn test_alcohol_metabolism_cdxml_page_setup() {
        let xml = include_str!("../../../assets/samples/Alcohol Metabolism.cdxml");
        let doc = crate::cdxml::parse_cdxml_document(xml).unwrap();
        assert_eq!(doc.page.bounds, [0.0, 0.0, 540.0, 720.0]);
        assert_eq!(doc.page.print_margins, [36.0, 36.0, 36.0, 36.0]);
        assert_eq!(doc.page.width_pages, 1);
        assert_eq!(doc.page.height_pages, 1);
        assert!(doc.page.print_trim_marks);
        let setup = crate::page_setup::PageSetup::from_cdxml_page(&doc.page);
        assert_eq!(setup.paper_size, crate::page_setup::PaperSize::Letter);
        assert_eq!(
            setup.orientation,
            crate::page_setup::PageOrientation::Portrait
        );
        assert_eq!(setup.content_width_pt, Some(540.0));
        assert_eq!(setup.content_height_pt, Some(720.0));
    }
}
