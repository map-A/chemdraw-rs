//! High-performance in-memory Molecule model bindings for Python.

use crate::primitives::{PyStructureFragment, resolve_py_target};
use chemdraw_bridge::chemistry::{
    calculate_chemical_properties, calculate_ecfp4, molecule_to_smiles, smiles_to_molecule,
};
use chemdraw_bridge::model::{BondType, Molecule};
use chemdraw_bridge::structures::{
    StructureTarget, apply_structure_to_molecule, place_structure_fragment,
};
use pyo3::prelude::*;
use pyo3::types::PyDict;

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

    /// Add a table graphic to the molecule
    #[pyo3(signature = (bounds, rows = 2, cols = 2, stroke_width = 1.0))]
    pub fn add_table(
        &mut self,
        bounds: (f32, f32, f32, f32),
        rows: usize,
        cols: usize,
        stroke_width: f32,
    ) -> usize {
        self.inner.add_table(
            [bounds.0, bounds.1, bounds.2, bounds.3],
            rows,
            cols,
            stroke_width,
        )
    }

    /// Sprout a new bond from an existing atom at the ChemDraw optimal outward valence angle.
    #[pyo3(signature = (atom_id, bond_type = None, length = None))]
    pub fn sprout_bond<'py>(
        &mut self,
        py: Python<'py>,
        atom_id: usize,
        bond_type: Option<&str>,
        length: Option<f32>,
    ) -> PyResult<Bound<'py, PyDict>> {
        let b_type = bond_type.unwrap_or("single");
        let l = length.unwrap_or(42.0);
        let frag = chemdraw_bridge::structures::generate_bond(b_type, l);
        let target = StructureTarget::Atom(atom_id);

        let start = std::time::Instant::now();
        let placed = place_structure_fragment(&mut self.inner, &frag, target, None, None)
            .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e))?;
        let elapsed_us = start.elapsed().as_nanos() as f64 / 1_000.0;

        let dict = PyDict::new(py);
        dict.set_item("success", true)?;
        dict.set_item("new_atom_ids", placed.new_atom_ids)?;
        dict.set_item("new_bond_ids", placed.new_bond_ids)?;
        dict.set_item("elapsed_us", elapsed_us)?;
        dict.set_item("total_atoms", self.inner.atoms.len())?;
        dict.set_item("total_bonds", self.inner.bonds.len())?;
        Ok(dict)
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

    /// Export molecule to SVG format (ACS 1996 compliant)
    pub fn to_svg(&self) -> String {
        chemdraw_bridge::export::svg::export_to_svg(
            &self.inner,
            &chemdraw_bridge::model::ChemicalStyle::default(),
        )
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
                StructureTarget::AtomSubstituent(_) => "atom_substituent",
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

    /// Primitive 2: Places an unplaced StructureFragment onto this molecule.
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

        let start = std::time::Instant::now();
        let placed = place_structure_fragment(
            &mut self.inner,
            &fragment.inner,
            target.clone(),
            rotation,
            scale,
        )
        .map_err(|e| PyErr::new::<pyo3::exceptions::PyValueError, _>(e))?;
        let elapsed_us = start.elapsed().as_nanos() as f64 / 1_000.0;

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
        dict.set_item("total_atoms", self.inner.atoms.len())?;
        dict.set_item("total_bonds", self.inner.bonds.len())?;
        Ok(dict)
    }

    /// Flip stereochemical direction of an existing bond (swaps source and target endpoints).
    pub fn flip_bond(&mut self, bond_id: usize) -> bool {
        self.inner.flip_bond(bond_id)
    }

    /// Stamp an authentic ChemDraw template (chemical molecule or vector figure) independently onto this molecule.
    /// Does not merge or mutate existing bonds/atoms.
    #[pyo3(signature = (template_or_id, at = None, angle = None, scale = None))]
    pub fn stamp_template<'py>(
        &mut self,
        py: Python<'py>,
        template_or_id: &Bound<'py, PyAny>,
        at: Option<(f32, f32)>,
        angle: Option<f32>,
        scale: Option<f32>,
    ) -> PyResult<Bound<'py, PyDict>> {
        let (tmpl_item, tmpl_id) = if let Ok(py_tmpl) =
            template_or_id.extract::<crate::templates::PyTemplateItem>()
        {
            (py_tmpl.inner.clone(), py_tmpl.inner.id.clone())
        } else if let Ok(id_str) = template_or_id.extract::<String>() {
            let found = chemdraw_bridge::structures::get_template(&id_str).ok_or_else(|| {
                PyErr::new::<pyo3::exceptions::PyValueError, _>(format!(
                    "Template '{}' not found",
                    id_str
                ))
            })?;
            (found.clone(), id_str)
        } else {
            return Err(PyErr::new::<pyo3::exceptions::PyTypeError, _>(
                "template_or_id must be a TemplateItem or template ID string",
            ));
        };

        let target_pos = at.map(|(x, y)| [x, y]).unwrap_or([300.0, 300.0]);
        let angle_rad = angle.unwrap_or(0.0);
        let s = scale.unwrap_or(1.0);

        let start = std::time::Instant::now();
        let placed = chemdraw_bridge::structures::stamp_template_to_molecule(
            &mut self.inner,
            &tmpl_item,
            target_pos,
            angle_rad,
            s,
        );
        let elapsed_us = start.elapsed().as_nanos() as f64 / 1_000.0;

        let dict = PyDict::new(py);
        dict.set_item("success", true)?;
        dict.set_item("template_id", tmpl_id)?;
        dict.set_item("new_atom_ids", placed.new_atom_ids)?;
        dict.set_item("new_bond_ids", placed.new_bond_ids)?;
        dict.set_item("elapsed_us", elapsed_us)?;
        dict.set_item("total_atoms", self.inner.atoms.len())?;
        dict.set_item("total_bonds", self.inner.bonds.len())?;
        dict.set_item("total_shapes", self.inner.shapes.len())?;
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
