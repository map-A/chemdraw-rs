//! ChemDraw Binary CDX / CTP Document and Template Library Parser
//!
//! Parses authentic ChemDraw binary formats (`VjCD0100`):
//! - Full object tree (Document, Page, Group, Fragment, Node, Bond, Text, Graphic, TemplateGrid)
//! - 16.16 fixed-point 2D coordinate unpacking
//! - Chemical elements, charges, bond orders, bond displays (solid, dash, hash, wedge)
//! - TemplateGrid layout engine: arranges multi-page template libraries (.ctp)
//!   into an authentic publication-grade cell matrix with bounding grids.

pub mod layout;
pub mod parser;
pub mod types;
pub mod writer;

pub use parser::parse_cdx_document;
pub use types::{atomic_number_to_symbol, CDX_MAGIC};
pub use writer::{cdx_to_molecule, is_cdx_binary, molecule_to_cdx};

use crate::error::BridgeError;
use crate::model::CdxmlDocument;

pub fn parse_ctp_document(bytes: &[u8]) -> Result<CdxmlDocument, BridgeError> {
    parse_cdx_document(bytes)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_parse_ctp_aromatics() {
        let candidates = [
            "/Users/mm/Documents/chemdraw-rs/assets/templates/Aromatics.ctp",
            "assets/templates/Aromatics.ctp",
            "../../assets/templates/Aromatics.ctp",
        ];
        if let Some(path) = candidates.into_iter().find(|p| std::path::Path::new(p).exists()) {
            let bytes = std::fs::read(path).expect("Read Aromatics.ctp");
            let doc = parse_cdx_document(&bytes).expect("Parse Aromatics.ctp succeeds");
            let mol = doc.merged_molecule();
            assert!(mol.atoms.len() >= 500, "Must parse all ~591 aromatic atoms");
            assert!(mol.bonds.len() >= 600, "Must parse all ~712 aromatic bonds");
            assert!(doc.graphics.len() >= 42, "Must contain template cell boundary graphics");
            assert!(doc.page.width > 500.0);
        }
    }
}
