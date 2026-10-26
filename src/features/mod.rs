//! ChemDraw-RS Feature Subsystem (Aggregated & Re-exported from Crates and Plugins)
//!
//! Architectural Design:
//! Core domain algorithms are located in clean, standalone crates under `crates/`:
//! - `crates/chemdraw-formats`: CDXML, Molfile, CDX, XCDX, SVG, PNG, PDF, PageSetup
//! - `crates/chemdraw-structure`: 2D Clean Up, 3D Conformer, Validation

pub use chemdraw_formats as file;
pub use chemdraw_formats::*;

pub use chemdraw_structure as structure;
pub use chemdraw_structure::*;

pub use chemdraw_plugin_spectroscopy::backend as spectroscopy;
pub use chemdraw_plugin_spectroscopy::backend::*;

pub use chemdraw_plugin_object::backend as object;
pub use chemdraw_plugin_object::backend::*;

pub use chemdraw_plugin_view::backend as view;
pub use chemdraw_plugin_view::backend::*;

pub use chemdraw_plugin_plugins::backend as plugin_package;
pub use chemdraw_plugin_plugins::backend::*;

pub use chemdraw_plugin_template_library::templates as templates;
pub use chemdraw_plugin_template_library::FunctionalGroup;
