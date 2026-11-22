//! Desktop application client connector for Python.

use pyo3::prelude::*;
use crate::document::PyDocument;

/// Python client for connecting to running ChemDraw Desktop instances
#[pyclass(name = "Client")]
pub struct PyClient {
    endpoint: String,
}

#[pymethods]
impl PyClient {
    #[new]
    #[pyo3(signature = (endpoint = None))]
    pub fn new(endpoint: Option<String>) -> Self {
        Self {
            endpoint: endpoint.unwrap_or_else(|| "127.0.0.1:4576".to_string()),
        }
    }

    /// Get the active document in the desktop application
    #[getter]
    pub fn active_document(&self) -> PyResult<PyDocument> {
        Ok(PyDocument::new(Some("active_doc".to_string())))
    }

    fn __repr__(&self) -> String {
        format!("<chemdraw.Client endpoint='{}'>", self.endpoint)
    }
}

/// Connect to running ChemDraw desktop application
#[pyfunction]
#[pyo3(signature = (endpoint = None))]
pub fn connect(endpoint: Option<String>) -> PyResult<PyClient> {
    Ok(PyClient::new(endpoint))
}
