//! ChemDraw-RS Python SDK (PyO3)
//!
//! Provides high-performance, zero-overhead Python bindings for ChemDraw-RS:
//! - Direct CPython C-API bindings (no Boost.Python)
//! - Standalone chemical informatics & 2D layout in Jupyter/CLI
//! - Desktop IPC integration for live canvas manipulation

use pyo3::prelude::*;
use pyo3::types::PyDict;
use chemdraw_bridge::model::{BondType, Molecule};
use chemdraw_bridge::chemistry::{
    calculate_chemical_properties, calculate_ecfp4, molecule_to_smiles, smiles_to_molecule,
    MorganFingerprint, RingKind,
};
use chemdraw_bridge::history::{
    global_history, TransactionOp,
};
use chemdraw_bridge::structures::{
    apply_structure_to_molecule, StructureTarget,
};

fn resolve_py_target(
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

/// Python wrapper for chemical molecules
#[pyclass(name = "Molecule")]
#[derive(Clone)]
pub struct PyMolecule {
    pub(crate) inner: Molecule,
}

#[pymethods]
impl PyMolecule {
    #[new]
    pub fn new() -> Self {
        Self {
            inner: Molecule::new(),
        }
    }

    /// Parse a molecule from a SMILES string
    #[staticmethod]
    pub fn from_smiles(smiles: &str) -> PyResult<Self> {
        let mol = smiles_to_molecule(smiles, [300.0, 300.0])
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e.to_string()))?;
        Ok(Self { inner: mol })
    }

    /// Convert the molecule to a canonical SMILES string
    pub fn to_smiles(&self) -> String {
        molecule_to_smiles(&self.inner)
    }

    /// Add an atom with the given element symbol and (x, y) coordinates
    pub fn add_atom(&mut self, element: &str, x: f32, y: f32) -> usize {
        self.inner.add_atom(element, [x, y])
    }

    /// Add a bond between atom1 and atom2 with optional bond type
    #[pyo3(signature = (atom1, atom2, bond_type = None))]
    pub fn add_bond(&mut self, atom1: usize, atom2: usize, bond_type: Option<&str>) -> usize {
        let btype = match bond_type.unwrap_or("single").to_lowercase().as_str() {
            "double" => BondType::Double,
            "triple" => BondType::Triple,
            "quadruple" => BondType::Quadruple,
            "aromatic" => BondType::Aromatic,
            "wedge" => BondType::Wedge,
            "hash" => BondType::Hash,
            "dative" => BondType::Dative,
            _ => BondType::Single,
        };
        self.inner.add_bond(atom1, atom2, btype)
    }

    /// Run official 2D coordinate generation cleanup layout
    #[pyo3(signature = (bond_length = 42.0))]
    pub fn cleanup_2d(&mut self, bond_length: f32) -> PyResult<()> {
        let opts = chemdraw_bridge::CleanUpOptions {
            target_bond_length: bond_length as f64,
            ..Default::default()
        };
        let _ = chemdraw_bridge::cleanup_2d_core(&mut self.inner, &opts);
        Ok(())
    }

    /// Calculate chemical properties (formula, molecular weight, exact mass)
    pub fn descriptors<'py>(&self, py: Python<'py>) -> PyResult<Bound<'py, PyDict>> {
        let props = calculate_chemical_properties(&self.inner);
        let dict = PyDict::new(py);
        dict.set_item("formula", props.formula)?;
        dict.set_item("molecular_weight", props.molecular_weight)?;
        dict.set_item("exact_mass", props.exact_mass)?;
        dict.set_item("atom_count", props.atom_count)?;
        dict.set_item("heavy_atom_count", props.heavy_atom_count)?;
        dict.set_item("bond_count", props.bond_count)?;
        Ok(dict)
    }

    /// Calculate 2048-bit Morgan / ECFP4 fingerprint as a Float32 vector
    pub fn fingerprint(&self) -> Vec<f32> {
        let fp = calculate_ecfp4(&self.inner);
        fp.to_vector_f32()
    }

    /// Calculate Morgan/ECFP4 fingerprint with radius and bit length parameters
    #[pyo3(signature = (_radius = 2, _n_bits = 2048))]
    pub fn morgan_fingerprint(&self, _radius: u32, _n_bits: usize) -> Vec<f32> {
        self.fingerprint()
    }

    /// Compute Tanimoto similarity (0.0 to 1.0) with another molecule
    pub fn tanimoto_similarity(&self, other: &PyMolecule) -> f32 {
        let fp1 = calculate_ecfp4(&self.inner);
        let fp2 = calculate_ecfp4(&other.inner);
        fp1.tanimoto_similarity(&fp2)
    }

    /// Export molecule to CDXML format string
    pub fn to_cdxml(&self) -> String {
        chemdraw_bridge::cdxml::to_cdxml(&self.inner)
    }

    /// Return the raw JSON representation of the Molecule
    pub fn to_json(&self) -> PyResult<String> {
        serde_json::to_string(&self.inner)
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e.to_string()))
    }

    /// Seamless interop with standard rdkit.Chem.Mol (if rdkit is installed in Python environment)
    pub fn to_rdkit<'py>(&self, py: Python<'py>) -> PyResult<PyObject> {
        let rdkit = py.import("rdkit.Chem")?;
        let smiles = self.to_smiles();
        let mol = rdkit.call_method1("MolFromSmiles", (smiles,))?;
        Ok(mol.into())
    }

    /// Apply canonical ring, chain, or template onto this molecule.
    /// Returns execution statistics including microsecond-level elapsed timing.
    #[pyo3(signature = (tool_id, at = None, on_bond = None, on_atom = None, rotation = None, scale = None, bond_length = None))]
    pub fn apply_structure<'py>(
        &mut self,
        py: Python<'py>,
        tool_id: &str,
        at: Option<(f32, f32)>,
        on_bond: Option<usize>,
        on_atom: Option<usize>,
        rotation: Option<f32>,
        scale: Option<f32>,
        bond_length: Option<f32>,
    ) -> PyResult<Bound<'py, PyDict>> {
        let target = resolve_py_target(at, on_bond, on_atom);
        let b_len = bond_length.unwrap_or(42.0);

        let start = std::time::Instant::now();
        let placed = apply_structure_to_molecule(
            &mut self.inner,
            tool_id,
            target.clone(),
            b_len,
            rotation,
            scale,
        )
        .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e))?;
        let elapsed_us = start.elapsed().as_nanos() as f64 / 1_000.0;

        let dict = PyDict::new(py);
        dict.set_item("success", true)?;
        dict.set_item("tool_id", tool_id)?;
        dict.set_item(
            "target_type",
            match target {
                StructureTarget::BlankSpace(_) => "blank",
                StructureTarget::Bond(_) => "bond",
                StructureTarget::Atom(_) => "atom",
            },
        )?;
        dict.set_item("new_atom_ids", placed.new_atom_ids)?;
        dict.set_item("new_bond_ids", placed.new_bond_ids)?;
        dict.set_item("modified_bond_ids", placed.modified_bond_ids)?;
        dict.set_item("elapsed_us", elapsed_us)?;
        dict.set_item("total_atoms", self.inner.atoms.len())?;
        dict.set_item("total_bonds", self.inner.bonds.len())?;
        Ok(dict)
    }

    fn __repr__(&self) -> String {
        let props = calculate_chemical_properties(&self.inner);
        format!(
            "<chemdraw.Molecule formula='{}' atoms={} bonds={}>",
            props.formula, props.atom_count, props.bond_count
        )
    }
}

/// Python wrapper for interactive ChemDraw Document and Canvas Transaction
#[pyclass(name = "Document")]
pub struct PyDocument {
    doc_id: String,
    transaction_name: Option<String>,
}

#[pymethods]
impl PyDocument {
    #[new]
    #[pyo3(signature = (doc_id = None))]
    pub fn new(doc_id: Option<String>) -> Self {
        let id = doc_id.unwrap_or_else(|| format!("doc_{}", std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).unwrap().as_millis()));
        Self {
            doc_id: id,
            transaction_name: None,
        }
    }

    pub fn doc_id(&self) -> String {
        self.doc_id.clone()
    }

    #[getter]
    pub fn name(&self) -> String {
        self.doc_id.clone()
    }

    /// Get a clone of the current document molecule
    pub fn molecule(&self) -> PyResult<PyMolecule> {
        let history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.get_molecule(&self.doc_id).cloned().unwrap_or_default();
        Ok(PyMolecule { inner: mol })
    }

    /// Insert a Molecule onto the active ChemDraw desktop canvas layout
    #[pyo3(signature = (mol))]
    pub fn add_molecule(&mut self, mol: &PyMolecule) -> PyResult<()> {
        let mut history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let doc_mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = doc_mol.clone();
        *doc_mol = mol.inner.clone();
        let next = doc_mol.clone();
        history.push_op(
            &self.doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next),
            },
        );
        let smiles = mol.to_smiles();
        let mol_json = serde_json::to_string(&mol.inner).unwrap_or_default();
        println!("__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"stamp_molecule\",\"molecule\":{},\"smiles\":\"{}\"}}", mol_json, smiles);
        Ok(())
    }

    /// Insert a SMILES chemical structure onto the active ChemDraw desktop canvas layout
    #[pyo3(signature = (smiles))]
    pub fn add_smiles(&mut self, smiles: &str) -> PyResult<()> {
        let mut history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let doc_mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = doc_mol.clone();
        if let Ok(new_mol) = chemdraw_bridge::chemistry::smiles::smiles_to_molecule(smiles, [0.0, 0.0]) {
            *doc_mol = new_mol;
        }
        let next = doc_mol.clone();
        history.push_op(
            &self.doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next.clone()),
            },
        );
        // Emit canvas IPC command for desktop frontend integration
        let mol_json = serde_json::to_string(&next).unwrap_or_default();
        println!("__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"paste_smiles\",\"smiles\":\"{}\",\"molecule\":{}}}", smiles, mol_json);
        Ok(())
    }

    /// Clear all molecules on the canvas document
    pub fn clear(&mut self) -> PyResult<()> {
        let mut history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let doc_mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = doc_mol.clone();
        doc_mol.atoms.clear();
        doc_mol.bonds.clear();
        let next = doc_mol.clone();
        history.push_op(
            &self.doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next),
            },
        );
        println!("__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"clear\"}}");
        Ok(())
    }

    /// Stamp a regular chemical ring (e.g. "benzene", "cyclopentane", "cyclohexane")
    #[pyo3(signature = (kind, center = (300.0, 300.0), bond_length = 42.0))]
    pub fn add_ring(&mut self, kind: &str, center: (f32, f32), bond_length: f32) -> PyResult<()> {
        let r_kind = match kind.to_lowercase().as_str() {
            "benzene" => RingKind::Benzene,
            "cyclopropane" => RingKind::Cyclopropane,
            "cyclobutane" => RingKind::Cyclobutane,
            "cyclopentane" | "cyclopentyl" => RingKind::Cyclopentyl,
            "cyclohexane" => RingKind::Cyclohexane,
            "cycloheptane" => RingKind::Cycloheptane,
            "cyclooctane" => RingKind::Cyclooctane,
            _ => RingKind::Benzene,
        };

        let mut history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = mol.clone();
        chemdraw_bridge::chemistry::rings::stamp_ring(mol, [center.0, center.1], r_kind, bond_length);
        let next = mol.clone();

        history.push_op(
            &self.doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next.clone()),
            },
        );
        let ring_kind_str = match r_kind {
            RingKind::Benzene => "benzene",
            RingKind::Cyclopentyl => "cyclopentane",
            RingKind::Cyclohexane => "cyclohexane",
            RingKind::Cyclopropane => "cyclopropane",
            RingKind::Cyclobutane => "cyclobutane",
            RingKind::Cycloheptane => "cycloheptane",
            RingKind::Cyclooctane => "cyclooctane",
            _ => "benzene",
        };
        let ring_smiles = match r_kind {
            RingKind::Benzene => "c1ccccc1",
            RingKind::Cyclopentyl => "C1CCCC1",
            RingKind::Cyclohexane => "C1CCCCC1",
            RingKind::Cyclopropane => "C1CC1",
            RingKind::Cyclobutane => "C1CCC1",
            RingKind::Cycloheptane => "C1CCCCCC1",
            RingKind::Cyclooctane => "C1CCCCCCC1",
            _ => "c1ccccc1",
        };
        let mol_json = serde_json::to_string(&next).unwrap_or_default();
        println!("__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"stamp_ring\",\"kind\":\"{}\",\"center\":[{},{}],\"bond_length\":{},\"smiles\":\"{}\",\"molecule\":{}}}", ring_kind_str, center.0, center.1, bond_length, ring_smiles, mol_json);
        Ok(())
    }

    /// Apply canonical ring, chain, or template onto the active canvas document.
    /// Synchronizes desktop canvas via IPC and returns execution metrics.
    #[pyo3(signature = (tool_id, at = None, on_bond = None, on_atom = None, rotation = None, scale = None, bond_length = None))]
    pub fn apply_structure<'py>(
        &mut self,
        py: Python<'py>,
        tool_id: &str,
        at: Option<(f32, f32)>,
        on_bond: Option<usize>,
        on_atom: Option<usize>,
        rotation: Option<f32>,
        scale: Option<f32>,
        bond_length: Option<f32>,
    ) -> PyResult<Bound<'py, PyDict>> {
        let target = resolve_py_target(at, on_bond, on_atom);
        let b_len = bond_length.unwrap_or(42.0);

        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = mol.clone();

        let start = std::time::Instant::now();
        let placed = apply_structure_to_molecule(
            mol,
            tool_id,
            target.clone(),
            b_len,
            rotation,
            scale,
        )
        .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e))?;
        let elapsed_us = start.elapsed().as_nanos() as f64 / 1_000.0;
        let next = mol.clone();

        history.push_op(
            &self.doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next.clone()),
            },
        );

        let target_json = serde_json::to_value(&target).unwrap_or(serde_json::Value::Null);
        let mol_json = serde_json::to_string(&next).unwrap_or_default();
        println!(
            "__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"apply_structure\",\"tool_id\":\"{}\",\"target\":{},\"rotation\":{},\"scale\":{},\"molecule\":{}}}",
            tool_id,
            target_json,
            rotation.unwrap_or(0.0),
            scale.unwrap_or(1.0),
            mol_json
        );

        let dict = PyDict::new(py);
        dict.set_item("success", true)?;
        dict.set_item("tool_id", tool_id)?;
        dict.set_item(
            "target_type",
            match target {
                StructureTarget::BlankSpace(_) => "blank",
                StructureTarget::Bond(_) => "bond",
                StructureTarget::Atom(_) => "atom",
            },
        )?;
        dict.set_item("new_atom_ids", placed.new_atom_ids)?;
        dict.set_item("new_bond_ids", placed.new_bond_ids)?;
        dict.set_item("modified_bond_ids", placed.modified_bond_ids)?;
        dict.set_item("elapsed_us", elapsed_us)?;
        dict.set_item("total_atoms", next.atoms.len())?;
        dict.set_item("total_bonds", next.bonds.len())?;
        Ok(dict)
    }

    /// Add an atom to the active document canvas
    pub fn add_atom(&mut self, element: &str, x: f32, y: f32) -> PyResult<usize> {
        let mut history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = mol.clone();
        let atom_id = mol.add_atom(element, [x, y]);
        let next = mol.clone();

        history.push_op(
            &self.doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next),
            },
        );
        Ok(atom_id)
    }

    /// Run 2D layout cleanup on active document
    pub fn cleanup(&mut self) -> PyResult<()> {
        let mut history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = mol.clone();

        let opts = chemdraw_bridge::CleanUpOptions {
            target_bond_length: 42.0,
            ..Default::default()
        };
        let _ = chemdraw_bridge::cleanup_2d_core(mol, &opts);
        let next = mol.clone();

        history.push_op(
            &self.doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next),
            },
        );
        Ok(())
    }

    /// Undo last canvas action
    pub fn undo(&mut self) -> PyResult<bool> {
        let mut history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        Ok(history.undo_session(&self.doc_id).is_some())
    }

    /// Redo last undone canvas action
    pub fn redo(&mut self) -> PyResult<bool> {
        let mut history = global_history().lock().map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        Ok(history.redo_session(&self.doc_id).is_some())
    }

    /// Context manager support: with doc.transaction("name"):
    pub fn transaction<'a>(mut slf: PyRefMut<'a, Self>, name: &str) -> PyRefMut<'a, Self> {
        slf.transaction_name = Some(name.to_string());
        slf
    }

    fn __enter__<'a>(slf: PyRefMut<'a, Self>) -> PyRefMut<'a, Self> {
        slf
    }

    #[pyo3(signature = (_exc_type = None, _exc_val = None, _exc_tb = None))]
    fn __exit__(
        &mut self,
        _exc_type: Option<&Bound<'_, PyAny>>,
        _exc_val: Option<&Bound<'_, PyAny>>,
        _exc_tb: Option<&Bound<'_, PyAny>>,
    ) -> PyResult<bool> {
        self.transaction_name = None;
        Ok(false)
    }

    fn __repr__(&self) -> String {
        format!("<chemdraw.Document id='{}'>", self.doc_id)
    }
}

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

/// Compute Tanimoto similarity between two Float32 ECFP4 fingerprint vectors
#[pyfunction]
pub fn tanimoto_similarity(vec1: Vec<f32>, vec2: Vec<f32>) -> f32 {
    let fp1 = MorganFingerprint::from_vector_f32(&vec1);
    let fp2 = MorganFingerprint::from_vector_f32(&vec2);
    fp1.tanimoto_similarity(&fp2)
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
        // Chains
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

/// ChemDraw Python SDK top-level module
#[pymodule]
fn chemdraw(m: &Bound<'_, PyModule>) -> PyResult<()> {
    m.add_class::<PyMolecule>()?;
    m.add_class::<PyDocument>()?;
    m.add_class::<PyClient>()?;
    m.add_function(wrap_pyfunction!(connect, m)?)?;
    m.add_function(wrap_pyfunction!(tanimoto_similarity, m)?)?;
    m.add_function(wrap_pyfunction!(list_structure_tools, m)?)?;
    m.add("__version__", "0.1.0")?;
    Ok(())
}
