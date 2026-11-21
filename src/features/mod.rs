//! ChemDraw-RS Feature Subsystem (Aggregated & Re-exported from Crates and Plugins)
//!
//! Core domain algorithms are located in clean, standalone crates under `crates/`:
//! - `crates/chemdraw-bridge`: CDXML, Molfile, SVG, PNG, PDF, PageSetup, Editor Tools, History, Selection, Chemistry

pub use chemdraw_bridge as file;
pub use chemdraw_bridge::*;

pub use chemdraw_bridge::chemistry as structure;
pub use chemdraw_bridge::selection as object;
pub use chemdraw_bridge::chemistry::geometry_metrics as view;

pub use chemdraw_plugin_spectroscopy::backend as spectroscopy;
pub use chemdraw_plugin_spectroscopy::backend::*;

pub use chemdraw_plugin_api::{PluginPackage, pack_plugin_package, unpack_plugin_package};

pub use chemdraw_plugin_template_library::FunctionalGroup;
pub use chemdraw_plugin_template_library::templates;
