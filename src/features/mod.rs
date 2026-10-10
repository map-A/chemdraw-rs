//! ChemDraw-RS Modular Feature Subsystem
//!
//! Architectural Design:
//! - Highly decoupled & modular: Each feature resides in its own isolated module.
//! - Plug-and-play: Modules can be individually extended, disabled, or removed without breaking
//!   core chemistry data structures (`Molecule`, `Atom`, `Bond`) or the base GUI canvas.

pub mod alignment;
pub mod clean_up;
pub mod conformer_3d;
pub mod formats;
pub mod geometry_metrics;
pub mod image_export;
pub mod page_setup;
pub mod pdf_export;
pub mod plugin_package;
pub mod print_service;
pub mod spectroscopy;
pub mod stoichiometry;
pub mod structure_analysis;
pub mod svg_export;
pub mod templates;
pub mod validation;

// Re-export primary features for convenience
pub use plugin_package::{pack_plugin_package, unpack_plugin_package, PluginPackage};
pub use alignment::{align_atoms, distribute_atoms, AlignmentMode, DistributionMode};
pub use clean_up::clean_up_structure;
pub use conformer_3d::{generate_3d_coordinates, Atom3D, Bond3D, Molecule3D};
pub use formats::*;
pub use geometry_metrics::{
    calculate_cad_snapping, compute_cad_geometry, fit_viewport_to_screen, CadGeometryMetrics, SnapResult,
    ViewportFitResult,
};
pub use image_export::export_to_png;
pub use page_setup::{PageMargins, PageOrientation, PageSetup, PaperSize};
pub use pdf_export::export_to_pdf;
pub use print_service::PrintService;
pub use spectroscopy::{predict_13c_nmr, predict_1h_nmr, NmrSpectrumResult};
pub use stoichiometry::{analyze_stoichiometry, ChemicalComponent, StoichiometryReport};
pub use structure_analysis::{analyze_structure, ChemicalPropertyReport};
pub use svg_export::export_to_svg;
pub use templates::FunctionalGroup;
pub use validation::{validate_structure_detailed, ChemicalWarningDetail};
