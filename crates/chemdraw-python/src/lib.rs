//! ChemDraw-RS Python SDK (PyO3)
//!
//! Provides high-performance, zero-overhead Python bindings for ChemDraw-RS:
//! - Direct CPython C-API bindings (no Boost.Python)
//! - Standalone chemical informatics & 2D layout in Jupyter/CLI
//! - Desktop IPC integration for live canvas manipulation
//! - Two-Primitive architecture (generate_structure & place_structure) for AI-driven chemistry

pub mod client;
pub mod document;
pub mod molecule;
pub mod primitives;
pub mod properties;
pub mod templates;

use pyo3::prelude::*;

pub use client::{connect, PyClient};
pub use document::PyDocument;
pub use molecule::PyMolecule;
pub use primitives::{
    generate_bond, generate_structure, list_structure_tools, PyStructureFragment,
};
pub use properties::tanimoto_similarity;
pub use templates::{
    get_template, list_template_categories, list_templates, search_templates, stamp_template,
    PyTemplateItem,
};

/// ChemDraw Python SDK top-level module
#[pymodule]
fn chemdraw(m: &Bound<'_, PyModule>) -> PyResult<()> {
    m.add_class::<PyMolecule>()?;
    m.add_class::<PyDocument>()?;
    m.add_class::<PyClient>()?;
    m.add_class::<PyStructureFragment>()?;
    m.add_class::<PyTemplateItem>()?;

    m.add_function(wrap_pyfunction!(connect, m)?)?;
    m.add_function(wrap_pyfunction!(tanimoto_similarity, m)?)?;
    m.add_function(wrap_pyfunction!(list_structure_tools, m)?)?;
    m.add_function(wrap_pyfunction!(generate_structure, m)?)?;
    m.add_function(wrap_pyfunction!(generate_bond, m)?)?;

    m.add_function(wrap_pyfunction!(list_template_categories, m)?)?;
    m.add_function(wrap_pyfunction!(list_templates, m)?)?;
    m.add_function(wrap_pyfunction!(get_template, m)?)?;
    m.add_function(wrap_pyfunction!(search_templates, m)?)?;
    m.add_function(wrap_pyfunction!(stamp_template, m)?)?;

    m.add("__version__", "0.1.0")?;
    Ok(())
}
