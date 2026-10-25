//! ChemDraw-RS Feature Subsystem (Aggregated & Re-exported from Vertical Plugins)
//!
//! Architectural Design:
//! All domain algorithms have been relocated into their respective self-contained plugins under `plugins/<feature>/src/backend`.
//! This module aggregates and re-exports them to preserve 100% backward compatibility for Tauri and internal tools.

pub use chemdraw_plugin_file::backend as file;
pub use chemdraw_plugin_file::backend::*;

pub use chemdraw_plugin_structure::backend as structure;
pub use chemdraw_plugin_structure::backend::*;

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
