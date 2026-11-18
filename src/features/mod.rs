//! ChemDraw-RS Feature Subsystem (Aggregated & Re-exported from Crates and Plugins)
//!
//! Architectural Design:
//! Core domain algorithms are located in clean, standalone crates under `crates/`:
//! - `crates/chemdraw-bridge`: CDXML, Molfile, CDX, XCDX, SVG, PNG, PDF, PageSetup, Editor Tools, History
//! - `crates/chemdraw-structure`: 2D Clean Up, 3D Conformer, Validation, Alignment, Geometry Metrics, Properties Calculator

pub use chemdraw_bridge as file;
pub use chemdraw_bridge::*;

pub use chemdraw_structure as structure;
pub use chemdraw_structure::*;

pub use chemdraw_structure::alignment as object;
pub use chemdraw_structure::geometry_metrics as view;

pub use chemdraw_plugin_spectroscopy::backend as spectroscopy;
pub use chemdraw_plugin_spectroscopy::backend::*;

pub use chemdraw_plugin_api::{PluginPackage, pack_plugin_package, unpack_plugin_package};

pub use chemdraw_plugin_template_library::FunctionalGroup;
pub use chemdraw_plugin_template_library::templates;
