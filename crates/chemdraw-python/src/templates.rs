//! ChemDraw native templates and vector figures Python bindings.
//! Provides flat top-level API for listing, retrieving, SVG rendering, and stamping 868+ ChemDraw templates.

use crate::document::PyDocument;
use crate::molecule::PyMolecule;
use chemdraw_bridge::structures::{
    TemplateItem, get_template as bridge_get_template,
    list_template_categories as bridge_list_categories,
    list_templates_in_category as bridge_list_templates,
    search_templates as bridge_search_templates,
};
use pyo3::prelude::*;
use pyo3::types::PyDict;

/// Python wrapper for an authentic ChemDraw template item (molecule or vector figure)
#[pyclass(name = "TemplateItem")]
#[derive(Clone)]
pub struct PyTemplateItem {
    pub(crate) inner: TemplateItem,
}

#[pymethods]
impl PyTemplateItem {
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
    pub fn category_slug(&self) -> String {
        self.inner.category_slug.clone()
    }

    #[getter]
    pub fn item_index(&self) -> usize {
        self.inner.item_index
    }

    #[getter]
    pub fn aliases(&self) -> Vec<String> {
        self.inner.aliases.clone()
    }

    #[getter]
    pub fn atom_count(&self) -> usize {
        self.inner.atom_count()
    }

    #[getter]
    pub fn bond_count(&self) -> usize {
        self.inner.bond_count()
    }

    #[getter]
    pub fn shape_count(&self) -> usize {
        self.inner.shape_count()
    }

    #[getter]
    pub fn is_chemical(&self) -> bool {
        self.inner.is_chemical()
    }

    #[getter]
    pub fn cdxml(&self) -> String {
        self.inner.cdxml.clone()
    }

    #[getter]
    pub fn grid_columns(&self) -> usize {
        self.inner.grid_columns
    }

    /// Renders dynamic, scalable SVG string using the Bridge high-fidelity SVG renderer
    #[pyo3(signature = (scale = None))]
    pub fn to_svg(&self, scale: Option<f32>) -> String {
        if scale.is_none() {
            return self.inner.to_svg(None);
        }
        let mut style = chemdraw_bridge::model::ChemicalStyle::default();
        if let Some(s) = scale {
            style.bond_stroke_width *= s;
            style.atom_font_size *= s;
        }
        self.inner.to_svg(Some(&style))
    }

    /// Exports template's chemical atoms/bonds as an in-memory Molecule instance
    pub fn to_molecule(&self) -> PyMolecule {
        PyMolecule {
            inner: self.inner.molecule.clone(),
        }
    }

    /// Serializes this template to JSON
    pub fn to_json(&self) -> PyResult<String> {
        serde_json::to_string(&self.inner)
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e.to_string()))
    }

    /// Deserializes a TemplateItem from JSON
    #[staticmethod]
    pub fn from_json(json_str: &str) -> PyResult<Self> {
        let tmpl: TemplateItem = serde_json::from_str(json_str)
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e.to_string()))?;
        Ok(Self { inner: tmpl })
    }

    fn __repr__(&self) -> String {
        format!(
            "<chemdraw.TemplateItem id='{}' name='{}' category='{}' atoms={} bonds={} shapes={}>",
            self.inner.id,
            self.inner.name,
            self.inner.category,
            self.inner.atom_count(),
            self.inner.bond_count(),
            self.inner.shape_count()
        )
    }
}

/// Lists all 30 available ChemDraw template category names
#[pyfunction]
pub fn list_template_categories() -> Vec<String> {
    bridge_list_categories()
        .into_iter()
        .map(|c| c.name)
        .collect()
}

/// Lists available template summaries, optionally filtered by category name or slug
#[pyfunction]
#[pyo3(signature = (category = None))]
pub fn list_templates<'py>(
    py: Python<'py>,
    category: Option<&str>,
) -> PyResult<Vec<Bound<'py, PyDict>>> {
    let items = bridge_list_templates(category);
    let mut result = Vec::with_capacity(items.len());

    for tmpl in items {
        let d = PyDict::new(py);
        d.set_item("id", &tmpl.id)?;
        d.set_item("name", &tmpl.name)?;
        d.set_item("category", &tmpl.category)?;
        d.set_item("category_slug", &tmpl.category_slug)?;
        d.set_item("item_index", tmpl.item_index)?;
        d.set_item("aliases", &tmpl.aliases)?;
        d.set_item("atom_count", tmpl.atom_count())?;
        d.set_item("bond_count", tmpl.bond_count())?;
        d.set_item("shape_count", tmpl.shape_count())?;
        d.set_item("is_chemical", tmpl.is_chemical())?;
        result.push(d);
    }

    Ok(result)
}

/// Retrieves a TemplateItem instance by ID, alias, or chemical name
#[pyfunction]
pub fn get_template(template_id: &str) -> PyResult<PyTemplateItem> {
    bridge_get_template(template_id)
        .map(|t| PyTemplateItem { inner: t.clone() })
        .ok_or_else(|| {
            PyErr::new::<pyo3::exceptions::PyValueError, _>(format!(
                "Template '{}' not found in ChemDraw template library",
                template_id
            ))
        })
}

/// Searches templates matching keyword query in ID, name, or aliases
#[pyfunction]
pub fn search_templates(query: &str) -> Vec<PyTemplateItem> {
    bridge_search_templates(query)
        .into_iter()
        .map(|t| PyTemplateItem { inner: t.clone() })
        .collect()
}

/// Global convenience function to stamp a template onto a Molecule or active Document
#[pyfunction]
#[pyo3(signature = (target, template_id, at = None, angle = None, scale = None))]
pub fn stamp_template<'py>(
    py: Python<'py>,
    target: &Bound<'py, PyAny>,
    template_id: &Bound<'py, PyAny>,
    at: Option<(f32, f32)>,
    angle: Option<f32>,
    scale: Option<f32>,
) -> PyResult<Bound<'py, PyDict>> {
    if let Ok(mut mol) = target.extract::<pyo3::PyRefMut<PyMolecule>>() {
        mol.stamp_template(py, template_id, at, angle, scale)
    } else if let Ok(mut doc) = target.extract::<pyo3::PyRefMut<PyDocument>>() {
        doc.stamp_template(py, template_id, at, angle, scale)
    } else {
        Err(PyErr::new::<pyo3::exceptions::PyTypeError, _>(
            "Target must be a chemdraw.Molecule or chemdraw.Document instance",
        ))
    }
}
