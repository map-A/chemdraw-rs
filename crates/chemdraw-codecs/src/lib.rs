//! `chemdraw-codecs` — Stateless Boundary Format Compilers ($\pi_{\text{in}} / \pi_{\text{out}}$) (Layer 3b)
//!
//! Compiles all external chemical/CAD file formats (`CDXML`, `CDX`, `CDS`, `MOL V2000/V3000`,
//! `SDF`, `SMILES`, `HELM`, `RXN`, `JSON`) into canonical `XcdxDocument` v3.0 at the I/O boundary,
//! and exports `XcdxDocument` back out with lossless downgrade fidelity reporting.

pub mod convert;
pub mod fidelity;

pub use convert::{
    compile_cdxml_doc_to_xcdx, compile_cdxml_str_to_xcdx, compile_xcdx_to_cdxml_doc,
    compile_xcdx_to_cdxml_string, export_xcdx_to_bytes, import_bytes_to_xcdx, resolve_slot_hex,
    verify_cdxml_xcdx_png_parity,
};
pub use fidelity::{ExportFidelityReport, FidelityWarning, check_export_fidelity};

use chemdraw_xcdx::XcdxDocument;
use serde::{Deserialize, Serialize};

#[derive(Debug, thiserror::Error)]
pub enum CodecError {
    #[error("Decode failed: {0}")]
    Decode(String),
    #[error("Encode failed: {0}")]
    Encode(String),
    #[error("Render verification failed: {0}")]
    Render(String),
}

/// Supported boundary persistence & interchange formats
#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub enum XcdxFormatKind {
    Xcdx,
    Cdxml,
    Cdx,
    Cds,
    MolfileV2000,
    MolfileV3000,
    Sdf,
    Smiles,
    Helm,
    Rxn,
    Json,
}

impl XcdxFormatKind {
    pub fn as_str(&self) -> &'static str {
        match self {
            Self::Xcdx => "xcdx",
            Self::Cdxml => "cdxml",
            Self::Cdx => "cdx",
            Self::Cds => "cds",
            Self::MolfileV2000 => "mol_v2000",
            Self::MolfileV3000 => "mol_v3000",
            Self::Sdf => "sdf",
            Self::Smiles => "smiles",
            Self::Helm => "helm",
            Self::Rxn => "rxn",
            Self::Json => "json",
        }
    }

    pub fn display_name(&self) -> &'static str {
        match self {
            Self::Xcdx => "ChemDraw-RS Native Archive (.xcdx)",
            Self::Cdxml => "ChemDraw XML (.cdxml)",
            Self::Cdx => "ChemDraw Binary (.cdx)",
            Self::Cds => "ChemDraw Stationery (.cds)",
            Self::MolfileV2000 => "MDL Molfile V2000 (.mol)",
            Self::MolfileV3000 => "MDL Molfile V3000 (.mol)",
            Self::Sdf => "Structure-Data File (.sdf)",
            Self::Smiles => "SMILES Line Notation (.smi)",
            Self::Helm => "HELM Biopolymer Notation (.helm)",
            Self::Rxn => "MDL Reaction (.rxn)",
            Self::Json => "Chemical / Declarative JSON (.json)",
        }
    }

    pub fn from_extension(ext: &str) -> Option<Self> {
        match ext.trim_start_matches('.').to_ascii_lowercase().as_str() {
            "xcdx" => Some(Self::Xcdx),
            "cdxml" => Some(Self::Cdxml),
            "cdx" | "ctp" => Some(Self::Cdx),
            "cds" => Some(Self::Cds),
            "mol" => Some(Self::MolfileV2000),
            "sdf" => Some(Self::Sdf),
            "smi" | "smiles" => Some(Self::Smiles),
            "helm" => Some(Self::Helm),
            "rxn" => Some(Self::Rxn),
            "json" => Some(Self::Json),
            _ => None,
        }
    }
}

/// Detect input format from byte magic + optional file extension hint.
pub fn detect_xcdx_format(bytes: &[u8], ext_hint: Option<&str>) -> XcdxFormatKind {
    if XcdxDocument::is_xcdx_zip(bytes) {
        return XcdxFormatKind::Xcdx;
    }
    if bytes.len() >= 8 && &bytes[0..4] == b"VjCD" {
        if ext_hint
            .map(|e| e.trim_start_matches('.').eq_ignore_ascii_case("cds"))
            .unwrap_or(false)
        {
            return XcdxFormatKind::Cds;
        }
        return XcdxFormatKind::Cdx;
    }
    if let Ok(text) = std::str::from_utf8(bytes) {
        let trimmed = text.trim();
        if trimmed.starts_with("<?xml") || trimmed.contains("<CDXML") {
            return XcdxFormatKind::Cdxml;
        }
        if trimmed.starts_with("$RXN") {
            return XcdxFormatKind::Rxn;
        }
        if trimmed.contains("$$$$") {
            return XcdxFormatKind::Sdf;
        }
        if trimmed.contains("V3000") {
            return XcdxFormatKind::MolfileV3000;
        }
        if trimmed.contains("V2000") || trimmed.contains("M  END") {
            return XcdxFormatKind::MolfileV2000;
        }
        if trimmed.starts_with('{') && trimmed.ends_with('}') {
            return XcdxFormatKind::Json;
        }
        if trimmed.starts_with("PEPTIDE")
            || trimmed.starts_with("RNA")
            || trimmed.starts_with("CHEM")
        {
            return XcdxFormatKind::Helm;
        }
    }
    if let Some(ext) = ext_hint
        && let Some(kind) = XcdxFormatKind::from_extension(ext)
    {
        return kind;
    }
    XcdxFormatKind::Smiles
}

/// Bit-exact pixel parity report between direct CDXML rendering and native `XcdxDocument` rendering
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct PngParityReport {
    pub width: u32,
    pub height: u32,
    pub total_pixels: usize,
    pub diff_pixels: usize,
    pub max_channel_diff: u8,
    pub rmse: f64,
}

impl PngParityReport {
    pub fn is_bit_identical(&self) -> bool {
        self.diff_pixels == 0 && self.max_channel_diff == 0
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use chemdraw_xcdx::GraphicEntity;

    #[test]
    fn test_universal_import_and_fidelity_downgrade_check() {
        let (mut xdoc, kind) =
            import_bytes_to_xcdx(b"c1ccccc1", Some(XcdxFormatKind::Smiles), None)
                .expect("SMILES -> XcdxDocument");
        assert_eq!(kind, XcdxFormatKind::Smiles);
        assert_eq!(xdoc.topology.fragments.len(), 1);
        assert_eq!(xdoc.topology.total_atom_count(), 6);

        // Even though opened from SMILES, user can freely add CAD arrows & text annotations!
        let arrow_id = xdoc.alloc_id();
        let arrow_z = xdoc.alloc_z();
        xdoc.graphics.nodes.push(chemdraw_xcdx::XcdxGraphicNode {
            id: arrow_id,
            z_index: arrow_z,
            bbox: [100.0, 50.0, 160.0, 56.0],
            resolved_stroke_hex: Some("#000000".to_string()),
            resolved_fill_hex: None,
            asset_path: None,
            entity: GraphicEntity::Arrow {
                id: arrow_id,
                start: [100.0, 53.0],
                end: [160.0, 53.0],
                arrow_type: chemdraw_xcdx::ArrowType::Full,
                head_size: 1000.0,
                stroke_width: 1.0,
                dashed: false,
                color_idx: Some(0),
                fill_color_idx: None,
                shaft_spacing: None,
                head_width: Some(250.0),
                head_center_size: Some(875.0),
                center: None,
                angular_size: None,
            },
        });

        let xcdx_rep = check_export_fidelity(&xdoc, XcdxFormatKind::Xcdx);
        assert!(xcdx_rep.is_lossless);

        let mol_rep = check_export_fidelity(&xdoc, XcdxFormatKind::MolfileV2000);
        assert!(!mol_rep.is_lossless);
        assert!(
            mol_rep
                .warnings
                .iter()
                .any(|w| w.code == "cad_graphics_dropped")
        );
    }
}
