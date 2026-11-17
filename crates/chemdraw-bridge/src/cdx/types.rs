//! Binary CDX & CTP Type Definitions and Constants

use crate::model::GraphicEntity;
use std::collections::HashMap;

pub const CDX_MAGIC: &[u8; 8] = b"VjCD0100";

pub const OBJ_DOCUMENT: u16 = 0x8000;
pub const OBJ_PAGE: u16 = 0x8001;
pub const OBJ_NODE: u16 = 0x8004;
pub const OBJ_BOND: u16 = 0x8005;
pub const OBJ_TEXT: u16 = 0x8006;
pub const OBJ_GRAPHIC: u16 = 0x8007;
pub const OBJ_CURVE: u16 = 0x8008;
pub const OBJ_TEMPLATE_GRID: u16 = 0x800b;

pub const TAG_END_OBJECT: u16 = 0x0000;
pub const TAG_2D_POSITION: u16 = 0x0200;
pub const TAG_BOUNDING_BOX: u16 = 0x0204;
pub const TAG_NODE_ELEMENT: u16 = 0x0402;
pub const TAG_NODE_CHARGE: u16 = 0x042b;
pub const TAG_NODE_LABEL: u16 = 0x0437;
pub const TAG_BOND_ORDER: u16 = 0x0600;
pub const TAG_BOND_DISPLAY: u16 = 0x0603;
pub const TAG_BOND_BEGIN: u16 = 0x0604;
pub const TAG_BOND_END: u16 = 0x0605;
pub const TAG_TEXT_CONTENT: u16 = 0x0700;
pub const TAG_BOND_SPACING: u16 = 0x0804;
pub const TAG_BOND_LENGTH: u16 = 0x0805;
pub const TAG_BOLD_WIDTH: u16 = 0x0806;
pub const TAG_LINE_WIDTH: u16 = 0x0807;
pub const TAG_MARGIN_WIDTH: u16 = 0x0808;
pub const TAG_HASH_SPACING: u16 = 0x0809;
pub const TAG_GRID_COLS: u16 = 0x1001;
pub const TAG_GRID_ROWS: u16 = 0x1002;
pub const TAG_CURVE_POINTS: u16 = 0x0a23;

#[derive(Default, Clone)]
pub struct ParsedRawNode {
    pub pos: [f32; 2],
    pub element: String,
    pub charge: i8,
    pub label: Option<String>,
}

#[derive(Default, Clone)]
pub struct ParsedRawBond {
    pub id: u32,
    pub begin: u32,
    pub end: u32,
    pub order: u16,
    pub display: u16,
}

#[derive(Default, Clone)]
pub struct ParsedRawPage {
    pub nodes: HashMap<u32, ParsedRawNode>,
    pub bonds: Vec<ParsedRawBond>,
    pub texts: Vec<(u32, [f32; 2], String)>,
    pub curves: Vec<GraphicEntity>,
    pub graphics: Vec<GraphicEntity>,
}

pub fn atomic_number_to_symbol(num: i16) -> &'static str {
    match num {
        1 => "H", 2 => "He", 3 => "Li", 4 => "Be", 5 => "B",
        6 => "C", 7 => "N", 8 => "O", 9 => "F", 10 => "Ne",
        11 => "Na", 12 => "Mg", 13 => "Al", 14 => "Si", 15 => "P",
        16 => "S", 17 => "Cl", 18 => "Ar", 19 => "K", 20 => "Ca",
        26 => "Fe", 27 => "Co", 28 => "Ni", 29 => "Cu", 30 => "Zn",
        35 => "Br", 47 => "Ag", 53 => "I", 78 => "Pt", 79 => "Au",
        _ => "C",
    }
}

pub fn extract_cdx_text(bytes: &[u8]) -> Option<String> {
    if bytes.len() < 2 {
        return None;
    }
    let num_styles = u16::from_le_bytes([bytes[0], bytes[1]]) as usize;
    let offset = 2 + num_styles * 10;
    if offset <= bytes.len() {
        let text_bytes = &bytes[offset..];
        if let Ok(s) = std::str::from_utf8(text_bytes) {
            let clean = s.replace('\r', "\n").trim().to_string();
            if !clean.is_empty() {
                return Some(clean);
            }
        }
    }
    let mut clean = String::new();
    for &b in bytes {
        if b.is_ascii_graphic() || b == b' ' || b == b'\r' || b == b'\n' {
            clean.push(b as char);
        }
    }
    let res = clean.replace('\r', "\n").trim().to_string();
    if res.len() >= 2 { Some(res) } else { None }
}

