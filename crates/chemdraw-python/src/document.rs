//! Desktop Document and Canvas Transaction bindings for Python.

use pyo3::prelude::*;
use pyo3::types::PyDict;
use chemdraw_bridge::chemistry::RingKind;
use chemdraw_bridge::history::{global_history, TransactionOp};
use chemdraw_bridge::structures::{
    apply_structure_to_molecule, place_structure_fragment, StructureTarget,
};
use crate::molecule::PyMolecule;
use crate::primitives::{resolve_py_target, PyStructureFragment};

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
        let id = doc_id.unwrap_or_else(|| {
            format!(
                "doc_{}",
                std::time::SystemTime::now()
                    .duration_since(std::time::UNIX_EPOCH)
                    .unwrap()
                    .as_millis()
            )
        });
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
        let history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.get_molecule(&self.doc_id).cloned().unwrap_or_default();
        Ok(PyMolecule { inner: mol })
    }

    /// Insert a Molecule onto the active ChemDraw desktop canvas layout
    #[pyo3(signature = (mol))]
    pub fn add_molecule(&mut self, mol: &PyMolecule) -> PyResult<()> {
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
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
        println!(
            "__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"stamp_molecule\",\"molecule\":{},\"smiles\":\"{}\"}}",
            mol_json, smiles
        );
        Ok(())
    }

    /// Insert a SMILES chemical structure onto the active ChemDraw desktop canvas layout
    #[pyo3(signature = (smiles))]
    pub fn add_smiles(&mut self, smiles: &str) -> PyResult<()> {
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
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
        let mol_json = serde_json::to_string(&next).unwrap_or_default();
        println!(
            "__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"paste_smiles\",\"smiles\":\"{}\",\"molecule\":{}}}",
            smiles, mol_json
        );
        Ok(())
    }

    /// Clear all molecules on the canvas document
    pub fn clear(&mut self) -> PyResult<()> {
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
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

        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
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
        println!(
            "__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"stamp_ring\",\"kind\":\"{}\",\"center\":[{},{}],\"bond_length\":{},\"smiles\":\"{}\",\"molecule\":{}}}",
            ring_kind_str, center.0, center.1, bond_length, ring_smiles, mol_json
        );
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
                StructureTarget::AtomSubstituent(_) => "atom_substituent",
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

    /// Primitive 2: Places a StructureFragment onto the active desktop document canvas.
    #[pyo3(signature = (fragment, at = None, on_bond = None, on_atom = None, rotation = None, scale = None))]
    pub fn place_structure<'py>(
        &mut self,
        py: Python<'py>,
        fragment: &PyStructureFragment,
        at: Option<(f32, f32)>,
        on_bond: Option<usize>,
        on_atom: Option<usize>,
        rotation: Option<f32>,
        scale: Option<f32>,
    ) -> PyResult<Bound<'py, PyDict>> {
        let target = resolve_py_target(at, on_bond, on_atom);

        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = mol.clone();

        let start = std::time::Instant::now();
        let placed = place_structure_fragment(
            mol,
            &fragment.inner,
            target.clone(),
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
            fragment.inner.id,
            target_json,
            rotation.unwrap_or(0.0),
            scale.unwrap_or(1.0),
            mol_json
        );

        let dict = PyDict::new(py);
        dict.set_item("success", true)?;
        dict.set_item("fragment_id", &fragment.inner.id)?;
        dict.set_item(
            "target_type",
            match target {
                StructureTarget::BlankSpace(_) => "blank",
                StructureTarget::Bond(_) => "bond",
                StructureTarget::Atom(_) => "atom",
                StructureTarget::AtomSubstituent(_) => "atom_substituent",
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

    /// Flip the stereochemical direction of an existing bond on canvas.
    pub fn flip_bond(&mut self, bond_id: usize) -> PyResult<bool> {
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = mol.clone();
        let flipped = mol.flip_bond(bond_id);
        if flipped {
            let next = mol.clone();
            history.push_op(
                &self.doc_id,
                TransactionOp::SetFullMolecule {
                    prev: Box::new(prev),
                    next: Box::new(next.clone()),
                },
            );
            println!(
                "__CHEMDRAW_CANVAS_ACTION__:{{\"action\":\"flip_bond\",\"bond_id\":{}}}",
                bond_id
            );
        }
        Ok(flipped)
    }

    /// Add an atom to the active document canvas
    pub fn add_atom(&mut self, element: &str, x: f32, y: f32) -> PyResult<usize> {
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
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

    /// Add a table graphic to the active document canvas
    #[pyo3(signature = (bounds, rows = 2, cols = 2, stroke_width = 1.0))]
    pub fn add_table(
        &mut self,
        bounds: (f32, f32, f32, f32),
        rows: usize,
        cols: usize,
        stroke_width: f32,
    ) -> PyResult<usize> {
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        let mol = history.ensure_molecule_mut(&self.doc_id);
        let prev = mol.clone();
        let table_id = mol.add_table([bounds.0, bounds.1, bounds.2, bounds.3], rows, cols, stroke_width);
        let next = mol.clone();

        history.push_op(
            &self.doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next),
            },
        );
        Ok(table_id)
    }

    /// Run 2D layout cleanup on active document
    pub fn cleanup(&mut self) -> PyResult<()> {
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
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
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        Ok(history.undo_session(&self.doc_id).is_some())
    }

    /// Redo last undone canvas action
    pub fn redo(&mut self) -> PyResult<bool> {
        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;
        Ok(history.redo_session(&self.doc_id).is_some())
    }

    /// Stamp an authentic ChemDraw template (chemical molecule or vector figure) independently onto canvas document.
    /// Synchronizes desktop canvas via IPC and updates undo/redo history.
    #[pyo3(signature = (template_or_id, at = None, angle = None, scale = None))]
    pub fn stamp_template<'py>(
        &mut self,
        py: Python<'py>,
        template_or_id: &Bound<'py, PyAny>,
        at: Option<(f32, f32)>,
        angle: Option<f32>,
        scale: Option<f32>,
    ) -> PyResult<Bound<'py, PyDict>> {
        let (tmpl_item, tmpl_id) = if let Ok(py_tmpl) = template_or_id.extract::<crate::templates::PyTemplateItem>() {
            (py_tmpl.inner.clone(), py_tmpl.inner.id.clone())
        } else if let Ok(id_str) = template_or_id.extract::<String>() {
            let found = chemdraw_bridge::structures::get_template(&id_str)
                .ok_or_else(|| PyErr::new::<pyo3::exceptions::PyValueError, _>(format!("Template '{}' not found", id_str)))?;
            (found.clone(), id_str)
        } else {
            return Err(PyErr::new::<pyo3::exceptions::PyTypeError, _>(
                "template_or_id must be a TemplateItem or template ID string",
            ));
        };

        let target_pos = at.map(|(x, y)| [x, y]).unwrap_or([300.0, 300.0]);
        let angle_rad = angle.unwrap_or(0.0);
        let s = scale.unwrap_or(1.0);

        let mut history = global_history()
            .lock()
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e.to_string()))?;

        let start = std::time::Instant::now();
        let (new_atom_ids, new_bond_ids, next) = if !tmpl_item.cdxml.is_empty() {
            let dto = history
                .stamp_cdxml_template(
                    &self.doc_id,
                    &tmpl_item.cdxml,
                    target_pos,
                    angle_rad,
                    s,
                    None,
                    tmpl_item.is_figure,
                )
                .map_err(|e| PyErr::new::<pyo3::exceptions::PyRuntimeError, _>(e))?;
            (dto.added_atom_ids, dto.added_bond_ids, dto.document_state.molecule)
        } else {
            let mol = history.ensure_molecule_mut(&self.doc_id);
            let prev = mol.clone();
            let placed = chemdraw_bridge::structures::stamp_template_to_molecule(
                mol,
                &tmpl_item,
                target_pos,
                angle_rad,
                s,
            );
            let next_m = mol.clone();
            history.push_op(
                &self.doc_id,
                TransactionOp::SetFullMolecule {
                    prev: Box::new(prev),
                    next: Box::new(next_m.clone()),
                },
            );
            (placed.new_atom_ids, placed.new_bond_ids, next_m)
        };
        let elapsed_us = start.elapsed().as_nanos() as f64 / 1_000.0;

        let payload_json = serde_json::json!({
            "action": "stamp_template",
            "template_id": tmpl_id,
            "name": tmpl_item.name,
            "pos": [target_pos[0], target_pos[1]],
            "angle": angle_rad,
            "scale": s,
            "is_figure": tmpl_item.is_figure,
            "cdxml": tmpl_item.cdxml,
            "molecule": next,
        });
        println!("__CHEMDRAW_CANVAS_ACTION__:{}", payload_json);

        let dict = PyDict::new(py);
        dict.set_item("success", true)?;
        dict.set_item("template_id", tmpl_id)?;
        dict.set_item("new_atom_ids", new_atom_ids)?;
        dict.set_item("new_bond_ids", new_bond_ids)?;
        dict.set_item("elapsed_us", elapsed_us)?;
        dict.set_item("total_atoms", next.atoms.len())?;
        dict.set_item("total_bonds", next.bonds.len())?;
        dict.set_item("total_shapes", next.shapes.len())?;
        Ok(dict)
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
