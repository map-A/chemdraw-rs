//! Export Fidelity & Lossless Downgrade Analysis
//!
//! Replaces artificial runtime editing locks (`DocumentCapability::MoleculeOnly`).
//! Users can freely add arrows, text annotations, brackets, and multi-fragment reaction schemes
//! to ANY opened document (even one originally opened from `.mol` or `.smi`). When saving back to
//! a narrow legacy format, `check_export_fidelity` reports exact structural/visual items that
//! cannot be represented in that target format and recommends `.xcdx` or `.cdxml`.

use crate::XcdxFormatKind;
use chemdraw_xcdx::XcdxDocument;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct FidelityWarning {
    pub code: String,
    pub message: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ExportFidelityReport {
    pub target_format: XcdxFormatKind,
    pub is_lossless: bool,
    pub recommended_format: XcdxFormatKind,
    pub warnings: Vec<FidelityWarning>,
}

/// Inspect an `XcdxDocument` prior to exporting/saving to `target_format` and report any
/// CAD graphics, text annotations, multi-fragment layouts, or styling that would be lost.
pub fn check_export_fidelity(
    doc: &XcdxDocument,
    target_format: XcdxFormatKind,
) -> ExportFidelityReport {
    match target_format {
        XcdxFormatKind::Xcdx => ExportFidelityReport {
            target_format,
            is_lossless: true,
            recommended_format: XcdxFormatKind::Xcdx,
            warnings: Vec::new(),
        },
        XcdxFormatKind::Cdxml | XcdxFormatKind::Cdx => {
            let mut warnings = Vec::new();
            if !doc.extra_entries.is_empty() {
                warnings.push(FidelityWarning {
                    code: "extra_archive_entries".to_string(),
                    message: format!(
                        "{} embedded XCDX analytical/extension payload(s) are only preserved in .xcdx.",
                        doc.extra_entries.len()
                    ),
                });
            }
            ExportFidelityReport {
                target_format,
                is_lossless: warnings.is_empty(),
                recommended_format: XcdxFormatKind::Xcdx,
                warnings,
            }
        }
        XcdxFormatKind::MolfileV2000 | XcdxFormatKind::MolfileV3000 | XcdxFormatKind::Sdf => {
            let mut warnings = Vec::new();
            if !doc.graphics.nodes.is_empty() {
                warnings.push(FidelityWarning {
                    code: "cad_graphics_dropped".to_string(),
                    message: format!(
                        "{} CAD graphic object(s) (arrows, brackets, orbitals, shapes) cannot be stored in {} and will be omitted.",
                        doc.graphics.nodes.len(),
                        target_format.display_name()
                    ),
                });
            }
            if !doc.graphics.text_boxes.is_empty() {
                warnings.push(FidelityWarning {
                    code: "text_annotations_dropped".to_string(),
                    message: format!(
                        "{} standalone text annotation(s) cannot be stored in {} and will be omitted.",
                        doc.graphics.text_boxes.len(),
                        target_format.display_name()
                    ),
                });
            }
            if target_format != XcdxFormatKind::Sdf && doc.topology.fragments.len() > 1 {
                warnings.push(FidelityWarning {
                    code: "multi_fragment_flattened".to_string(),
                    message: format!(
                        "{} separate molecular fragments will be merged into a single CTfile connection table.",
                        doc.topology.fragments.len()
                    ),
                });
            }
            if target_format == XcdxFormatKind::MolfileV2000
                && doc.topology.total_atom_count() > 999
            {
                warnings.push(FidelityWarning {
                    code: "v2000_atom_limit".to_string(),
                    message: "Atom count exceeds 999 limit of V2000; use V3000 or .xcdx."
                        .to_string(),
                });
            }
            ExportFidelityReport {
                target_format,
                is_lossless: warnings.is_empty(),
                recommended_format: XcdxFormatKind::Xcdx,
                warnings,
            }
        }
        XcdxFormatKind::Smiles | XcdxFormatKind::Helm => {
            let mut warnings = Vec::new();
            if doc.topology.total_atom_count() > 0 {
                warnings.push(FidelityWarning {
                    code: "coordinates_dropped".to_string(),
                    message: "Explicit 2D coordinates, custom bond lengths, and visual styles are not stored in line notation.".to_string(),
                });
            }
            if !doc.graphics.nodes.is_empty() || !doc.graphics.text_boxes.is_empty() {
                warnings.push(FidelityWarning {
                    code: "cad_scene_dropped".to_string(),
                    message: "CAD graphics, reaction arrows, and text boxes will be omitted."
                        .to_string(),
                });
            }
            ExportFidelityReport {
                target_format,
                is_lossless: warnings.is_empty(),
                recommended_format: XcdxFormatKind::Xcdx,
                warnings,
            }
        }
        XcdxFormatKind::Cds | XcdxFormatKind::Rxn | XcdxFormatKind::Json => ExportFidelityReport {
            target_format,
            is_lossless: doc.graphics.nodes.is_empty() && doc.graphics.text_boxes.is_empty(),
            recommended_format: XcdxFormatKind::Xcdx,
            warnings: Vec::new(),
        },
    }
}
