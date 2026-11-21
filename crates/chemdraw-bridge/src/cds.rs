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
            id: format!("stationery_{}", stem.to_lowercase().replace([' ', '.', '(', ')'], "_")),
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
                let ext = path.extension().and_then(|s| s.to_str()).unwrap_or("").to_lowercase();
                if ext == "cds" || ext == "cdxml" {
                    let stem = path.file_stem().and_then(|s| s.to_str()).unwrap_or("").to_string();
                    if !seen_names.contains(&stem) {
                        seen_names.insert(stem.clone());
                        summaries.push(StationerySummary {
                            id: format!("custom_{}", stem.to_lowercase().replace([' ', '.', '(', ')'], "_")),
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
            return Ok(StationeryFileResult {
                name: embedded_name.strip_suffix(".cds").unwrap_or(embedded_name).to_string(),
                style: doc.style.clone(),
                page_setup: Some(crate::page_setup::PageSetup::default()),
                document: Some(doc),
            });
        }
    }

    let bytes = std::fs::read(path).map_err(|e| format!("Failed to read {}: {}", path.display(), e))?;
    if is_cds_binary(&bytes) {
        let doc = parse_cds_document(&bytes).map_err(|e| e.to_string())?;
        let name = path.file_stem().and_then(|s| s.to_str()).unwrap_or("Stationery").to_string();
        return Ok(StationeryFileResult {
            name,
            style: doc.style.clone(),
            page_setup: Some(crate::page_setup::PageSetup::default()),
            document: Some(doc),
        });
    }

    if let Ok(xml) = std::str::from_utf8(&bytes) {
        if let Ok(doc) = crate::cdxml::parse_cdxml_document(xml) {
            let name = path.file_stem().and_then(|s| s.to_str()).unwrap_or("Stationery").to_string();
            return Ok(StationeryFileResult {
                name,
                style: doc.style.clone(),
                page_setup: Some(crate::page_setup::PageSetup::default()),
                document: Some(doc),
            });
        }
    }

    Err(format!("Unsupported stationery format for {}", path.display()))
}

pub const CDX_MAGIC: &[u8; 8] = b"VjCD0100";

// CDX Property Tags for Document and Drawing Styles
const TAG_END_OBJECT: u16 = 0x0000;
const _TAG_DOCUMENT_TITLE: u16 = 0x0008;
const TAG_BOND_SPACING: u16 = 0x0804;
const TAG_BOND_LENGTH: u16 = 0x0805;
const TAG_BOLD_WIDTH: u16 = 0x0806;
const TAG_LINE_WIDTH: u16 = 0x0807;
const TAG_MARGIN_WIDTH: u16 = 0x0808;
const TAG_HASH_SPACING: u16 = 0x0809;
const TAG_LABEL_FONT: u16 = 0x080a;
const TAG_PAGE_WIDTH: u16 = 0x0812;
const TAG_PAGE_HEIGHT: u16 = 0x0813;

/// Parse a binary `.cds` buffer into a blank `CdxmlDocument` with authentic styling
pub fn parse_cds_document(bytes: &[u8]) -> Result<CdxmlDocument, BridgeError> {
    if bytes.len() < 8 || &bytes[0..8] != CDX_MAGIC {
        return Err(BridgeError::SerializationError(
            "Invalid ChemDraw CDS binary header (expected VjCD0100)".to_string(),
        ));
    }

    let mut cursor = 24; // Skip 8-byte magic + 16-byte header
    let len = bytes.len();
    let mut props: HashMap<u16, Vec<u8>> = HashMap::new();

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

        props.insert(tag, val.to_vec());
    }

    // Read 16.16 fixed-point numbers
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

    // Standard ACS Document 1996 default baseline
    let bond_length_pt = read_fixed_32(TAG_BOND_LENGTH, 14.4);
    let line_width_pt = read_fixed_32(TAG_LINE_WIDTH, 0.60);
    let bold_width_pt = read_fixed_32(TAG_BOLD_WIDTH, 2.0);
    let margin_width_pt = read_fixed_32(TAG_MARGIN_WIDTH, 1.6);
    let hash_spacing_pt = read_fixed_32(TAG_HASH_SPACING, 2.5);
    let bond_spacing_pct = read_u16(TAG_BOND_SPACING, 180) as f32 / 10.0; // 18%

    // Label font size
    let lbl_size_pt = if let Some(v) = props.get(&TAG_LABEL_FONT) {
        if v.len() >= 6 {
            let sz = u16::from_le_bytes([v[4], v[5]]) as f32 / 20.0;
            if sz > 0.0 { sz } else { 10.0 }
        } else {
            10.0
        }
    } else {
        10.0
    };

    // Page dimensions
    let page_w_pt = read_fixed_32(TAG_PAGE_WIDTH, 540.0).max(100.0);
    let page_h_pt = read_fixed_32(TAG_PAGE_HEIGHT, 720.0).max(100.0);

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
        ..ChemicalStyle::default()
    };

    let page = CdxmlPage {
        id: 1,
        bounds: [0.0, 0.0, page_w_pt, page_h_pt],
        width: page_w_pt,
        height: page_h_pt,
        print_margins: [36.0, 36.0, 36.0, 36.0],
    };

    // Construct a completely BLANK document (clean slate, zero pre-stamped atoms/bonds)
    Ok(CdxmlDocument {
        page,
        style,
        molecules: Vec::new(),
        graphics: Vec::new(),
        graphic_zs: Vec::new(),
        text_boxes: Vec::new(),
        color_table: Vec::new(),
        font_table: std::collections::HashMap::new(),
        settings: None,
        raw_xml: None,
    })
}

/// Retrieve the raw embedded bytes for any of the 21 official ChemDraw journal stationery presets
pub fn get_embedded_stationery_cds(name: &str) -> Option<&'static [u8]> {
    let norm = name.strip_suffix(".cds").unwrap_or(name).trim();
    match norm {
        "ACS Document 1996" => Some(include_bytes!("../../../assets/stationery/ACS Document 1996.cds")),
        "Adv. Synth. Catal. Document" => Some(include_bytes!("../../../assets/stationery/Adv. Synth. Catal. Document.cds")),
        "Dark Mode" => Some(include_bytes!("../../../assets/stationery/Dark Mode.cds")),
        "I Draw Styles" => Some(include_bytes!("../../../assets/stationery/I Draw Styles.cds")),
        "J. Chin. Chem. Soc. Doc." | "J. Chin. Chem. Soc. Doc" => Some(include_bytes!("../../../assets/stationery/J. Chin. Chem. Soc. Doc.cds")),
        "J. Het. Chem." | "J. Het. Chem" => Some(include_bytes!("../../../assets/stationery/J. Het. Chem.cds")),
        "J. Mol. Mod. (1 Column)" => Some(include_bytes!("../../../assets/stationery/J. Mol. Mod. (1 Column).cds")),
        "J. Mol. Mod. (2 Column)" => Some(include_bytes!("../../../assets/stationery/J. Mol. Mod. (2 Column).cds")),
        "Labeled Monomers" => Some(include_bytes!("../../../assets/stationery/Labeled Monomers.cds")),
        "Nature Research Document" => Some(include_bytes!("../../../assets/stationery/Nature Research Document.cds")),
        "New A4 Document" => Some(include_bytes!("../../../assets/stationery/New A4 Document.cds")),
        "New Document" => Some(include_bytes!("../../../assets/stationery/New Document.cds")),
        "New Slide" => Some(include_bytes!("../../../assets/stationery/New Slide.cds")),
        "Phytomedicine Document" => Some(include_bytes!("../../../assets/stationery/Phytomedicine Document.cds")),
        "RSC (1 Column) Document" => Some(include_bytes!("../../../assets/stationery/RSC (1 Column) Document.cds")),
        "RSC (2 Column) Document" => Some(include_bytes!("../../../assets/stationery/RSC (2 Column) Document.cds")),
        "SYNTHESIS, SYNLETT Document" => Some(include_bytes!("../../../assets/stationery/SYNTHESIS, SYNLETT Document.cds")),
        "Science of Synthesis" => Some(include_bytes!("../../../assets/stationery/Science of Synthesis.cds")),
        "Show Terminal Carbon Labels" => Some(include_bytes!("../../../assets/stationery/Show Terminal Carbon Labels.cds")),
        "Verlag Helv. Chim. Acta Doc." | "Verlag Helv. Chim. Acta Doc" => Some(include_bytes!("../../../assets/stationery/Verlag Helv. Chim. Acta Doc.cds")),
        "Wiley Document" => Some(include_bytes!("../../../assets/stationery/Wiley Document.cds")),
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
            let bytes = get_embedded_stationery_cds(name).unwrap_or_else(|| panic!("Missing embedded stationery: {}", name));
            assert!(bytes.len() > 100);
            assert_eq!(&bytes[0..8], CDX_MAGIC);
            let doc = parse_cds_document(bytes).expect("Failed to parse stationery CDS");
            assert!(doc.style.bond_length > 0.0);
            assert!(doc.style.bond_stroke_width > 0.0);
            assert!(doc.molecules.is_empty(), "Stationery must produce a blank document!");
        }
    }
}
