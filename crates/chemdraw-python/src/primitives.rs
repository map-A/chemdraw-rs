//! Canonical chemical structure primitives, targets, and two-primitive generators.

use chemdraw_bridge::structures::{
    StructureFragment, StructureTarget,
    generate_bond_with_options as bridge_generate_bond_with_options,
    generate_structure as bridge_generate_structure,
};
use pyo3::prelude::*;

/// Target on which the chemical structure tool is applied.
pub fn resolve_py_target(
    at: Option<(f32, f32)>,
    on_bond: Option<usize>,
    on_atom: Option<usize>,
) -> StructureTarget {
    if let Some(b) = on_bond {
        StructureTarget::Bond(b)
    } else if let Some(a) = on_atom {
        StructureTarget::Atom(a)
    } else if let Some((x, y)) = at {
        StructureTarget::BlankSpace([x, y])
    } else {
        StructureTarget::BlankSpace([300.0, 300.0])
    }
}

/// Standalone, unplaced chemical structure fragment (Primitive 1 output).
/// Designed for AI-driven generation and rules-based modular chemistry stamps.
#[pyclass(name = "StructureFragment")]
#[derive(Clone)]
pub struct PyStructureFragment {
    pub(crate) inner: StructureFragment,
}

#[pymethods]
impl PyStructureFragment {
    #[getter]
    pub fn id(&self) -> String {
        self.inner.id.clone()
    }

    #[getter]
    pub fn name(&self) -> String {
        self.inner.name.clone()
    }

    #[getter]
    pub fn category(&self) -> String {
        self.inner.category.clone()
    }

    #[getter]
    pub fn atom_count(&self) -> usize {
        self.inner.relative_positions.len()
    }

    #[getter]
    pub fn bond_count(&self) -> usize {
        self.inner.bonds.len()
    }

    /// Serializes this fragment to a JSON string for AI pipeline transfer
    pub fn to_json(&self) -> PyResult<String> {
        serde_json::to_string(&self.inner)
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e.to_string()))
    }

    /// Deserializes a StructureFragment from a JSON string
    #[staticmethod]
    pub fn from_json(json_str: &str) -> PyResult<Self> {
        let frag: StructureFragment = serde_json::from_str(json_str)
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e.to_string()))?;
        Ok(Self { inner: frag })
    }

    fn __repr__(&self) -> String {
        format!(
            "<chemdraw.StructureFragment id='{}' atoms={} bonds={}>",
            self.inner.id,
            self.inner.relative_positions.len(),
            self.inner.bonds.len()
        )
    }
}

/// Primitive 1: Generates an isolated StructureFragment by tool/template ID without modifying canvas.
#[pyfunction]
#[pyo3(signature = (tool_id, bond_length = None))]
pub fn generate_structure(
    tool_id: &str,
    bond_length: Option<f32>,
) -> PyResult<PyStructureFragment> {
    let b_len = bond_length.unwrap_or(42.0);
    let frag = bridge_generate_structure(tool_id, b_len)
        .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e))?;
    Ok(PyStructureFragment { inner: frag })
}

/// Primitive 1: Generates an isolated single, double, wedge, or hashed bond StructureFragment.
#[pyfunction]
#[pyo3(signature = (bond_type = None, length = None, reverse = None))]
pub fn generate_bond(
    bond_type: Option<&str>,
    length: Option<f32>,
    reverse: Option<bool>,
) -> PyStructureFragment {
    let b_type = bond_type.unwrap_or("single");
    let l = length.unwrap_or(42.0);
    let rev = reverse.unwrap_or(false);
    let frag = bridge_generate_bond_with_options(b_type, l, rev);
    PyStructureFragment { inner: frag }
}

/// List all registered canonical structure tools and template IDs
#[pyfunction]
pub fn list_structure_tools() -> Vec<String> {
    vec![
        // Canonical Rings (10)
        "ring_cyclopropane".to_string(),
        "ring_cyclobutane".to_string(),
        "ring_cyclopentyl".to_string(),
        "ring_cyclohexane".to_string(),
        "ring_cycloheptane".to_string(),
        "ring_cyclooctane".to_string(),
        "ring_chair_1".to_string(),
        "ring_chair_2".to_string(),
        "ring_cyclopentadiene".to_string(),
        "ring_benzene".to_string(),
        // Solid & Standard Bonds
        "bond_solid".to_string(),
        // Dotted & Dashed Bonds Suite (ChemDraw 1x2 Matrix)
        "bond_dotted".to_string(),
        "bond_dashed".to_string(),
        // Hashed & Hashed Wedged Bonds (ChemDraw Standalone Tools)
        "bond_hashed".to_string(),
        "bond_hashed_wedged".to_string(),
        // Bold & Wedged Bonds (ChemDraw Standalone Tools)
        "bond_bold".to_string(),
        "bond_wedged".to_string(),
        // Hollow Wedged & Wavy Bonds (ChemDraw Standalone Tools)
        "bond_hollow_wedge".to_string(),
        "bond_wavy".to_string(),
        // Multiple Bonds Suite (12 Canonical Tools)
        "bond_double".to_string(),
        "bond_dashed_double".to_string(),
        "bond_double_either".to_string(),
        "bond_triple".to_string(),
        "bond_bold_double".to_string(),
        "bond_double_dashed".to_string(),
        "bond_dative".to_string(),
        "bond_quadruple".to_string(),
        "bond_any".to_string(),
        "bond_single_or_double".to_string(),
        "bond_single_or_aromatic".to_string(),
        "bond_double_or_aromatic".to_string(),
        // Chains
        "chain_acyclic".to_string(),
        "chain_zigzag".to_string(),
        "chain_snaking".to_string(),
        "chain_4".to_string(),
        "chain_6".to_string(),
        "chain_8".to_string(),
        "chain_10".to_string(),
        "chain_12".to_string(),
        "chain_16".to_string(),
        // Common Templates
        "template_phenyl".to_string(),
        "template_tertbutyl".to_string(),
        "template_acetyl".to_string(),
        "template_methoxy".to_string(),
        "template_adamantane".to_string(),
        "template_cubane".to_string(),
        "template_norbornane".to_string(),
        "template_steroid_chair".to_string(),
        "template_steroid_flat".to_string(),
        "template_ferrocene".to_string(),
        "template_alanine".to_string(),
        "template_glucose_pyranose".to_string(),
        "template_fullerene_c20".to_string(),
    ]
}
