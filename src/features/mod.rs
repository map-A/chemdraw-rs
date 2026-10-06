//! ChemDraw-RS Modular Feature Subsystem
//!
//! Architectural Design:
//! - Highly decoupled & modular: Each feature resides in its own isolated module.
//! - Plug-and-play: Modules can be individually extended, disabled, or removed without breaking
//!   core chemistry data structures (`Molecule`, `Atom`, `Bond`) or the base GUI canvas.

pub mod alignment;
pub mod cdx;
pub mod cdxml;
pub mod clean_up;
pub mod molfile;
pub mod spectroscopy;
pub mod structure_analysis;
pub mod svg_export;
pub mod templates;
pub mod xcdx;
pub mod page_setup;
pub mod pdf_export;
pub mod image_export;
pub mod print_service;

// Re-export primary features for convenience
pub use alignment::{align_atoms, distribute_atoms, AlignmentMode, DistributionMode};
pub use cdx::{cdx_to_molecule, is_cdx_binary, molecule_to_cdx};
pub use cdxml::{cdxml_to_molecule, molecule_to_cdxml};
pub use clean_up::clean_up_structure;
pub use molfile::{export_molfile_v2000, import_molfile_v2000};
pub use spectroscopy::{predict_13c_nmr, predict_1h_nmr, NmrSpectrumResult};
pub use structure_analysis::{analyze_structure, ChemicalPropertyReport};
pub use svg_export::export_to_svg;
pub use templates::FunctionalGroup;
pub use xcdx::{read_xcdx_package, write_xcdx_package, XcdxPackage, XcdxWal};
pub use page_setup::{PageMargins, PageOrientation, PageSetup, PaperSize};
pub use pdf_export::export_to_pdf;
pub use image_export::export_to_png;
pub use print_service::PrintService;

