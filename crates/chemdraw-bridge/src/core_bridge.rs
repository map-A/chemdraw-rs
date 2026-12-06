//! ChemDraw Bridge Pure-Rust Engine Adapter
//!
//! Provides authoritative pure-Rust 2D Clean-Up, CoreChemistry-compatible molecular
//! property calculations, CDXML serialization, and vector/raster rendering directly
//! on `chemdraw_bridge::model::Molecule`.

use crate::chemistry::ChemicalProperties;
use crate::error::BridgeError;
use crate::model::{BondType, Molecule};
use std::collections::HashMap;

/// CleanUp 2D options matching ChemDraw SDG & CoordGen parameters
#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct CleanUpOptions {
    /// Preferred standard bond length in screen points (default: 14.4 pt = ACS 1996)
    pub target_bond_length: f64,
    /// Whether to only clean up currently selected sub-fragments
    pub selection_only: bool,
    /// Atom IDs to constrain/cleanup if selection_only is true
    pub selected_atom_ids: Vec<usize>,
    /// Avoid steric collisions with existing unselected molecules
    pub avoid_clashes: bool,
}

impl Default for CleanUpOptions {
    fn default() -> Self {
        Self {
            target_bond_length: 14.4,
            selection_only: false,
            selected_atom_ids: Vec::new(),
            avoid_clashes: true,
        }
    }
}

/// 2D Structure Clean-Up in pure Rust (SSSR ring templates, fused/spiro/bridged systems,
/// hybridization-aware chains, rotatable-bond clash flips, and harmonic minimization).
pub fn cleanup_2d_core(mol: &mut Molecule, options: &CleanUpOptions) -> Result<(), BridgeError> {
    crate::chemistry::cleanup_2d::cleanup_molecule_2d(mol, options)
}

/// Calculate high-precision molecular properties (MW, Exact Mass, Formula) in pure Rust
/// matching `CoreChemistry::csFormulaProperties` (118 elements, isotopes, radicals, and charge electron mass).
pub fn calc_properties_core(mol: &Molecule) -> Result<ChemicalProperties, BridgeError> {
    if mol.atoms.is_empty() {
        return Ok(ChemicalProperties::default());
    }
    Ok(crate::chemistry::properties::calculate_chemical_properties_precise(mol))
}

/// Serialize a `chemdraw_core::Molecule` into official CambridgeSoft CDXML format.
pub fn to_cdxml_core(mol: &Molecule) -> Result<String, BridgeError> {
    Ok(crate::molecule_to_cdxml(mol))
}

/// Render a CDXML document string directly into high-fidelity PNG bytes using the pure-Rust `RenderScene` engine.
pub fn render_cdxml_to_png(cdxml: &str, scale: f64, transparent: bool) -> Result<Vec<u8>, BridgeError> {
    let doc = crate::cdxml::parse_cdxml_document(cdxml)?;
    let dpi = ((scale.max(0.1) * 72.0).round() as u32).max(18);
    crate::export::export_cdxml_to_png(&doc, dpi, transparent)
}

/// Render a CDXML document string directly into high-fidelity SVG string using the pure-Rust `RenderScene` emitter.
pub fn render_cdxml_to_svg(cdxml: &str) -> Result<String, BridgeError> {
    let doc = crate::cdxml::parse_cdxml_document(cdxml)?;
    crate::export::export_cdxml_to_svg(&doc, 72, true)
}

/// Render a CDXML document string directly into high-fidelity PDF bytes using the pure-Rust `RenderScene` emitter.
pub fn render_cdxml_to_pdf(cdxml: &str) -> Result<Vec<u8>, BridgeError> {
    let doc = crate::cdxml::parse_cdxml_document(cdxml)?;
    crate::export::export_cdxml_to_pdf(&doc, 72, false)
}

/// Perform chemical structure integrity verification directly on `chemdraw_core::Molecule`.
pub fn check_structure_core(mol: &Molecule) -> Vec<String> {
    let mut warnings = Vec::new();

    // 1. Overlapping atoms check
    let n = mol.atoms.len();
    for i in 0..n {
        for j in (i + 1)..n {
            let p1 = mol.atoms[i].pos;
            let p2 = mol.atoms[j].pos;
            let dist_sq = (p1[0] - p2[0]).powi(2) + (p1[1] - p2[1]).powi(2);
            if dist_sq < 0.01 {
                warnings.push(format!(
                    "Atom #{} and #{} are overlapping at ({:.1}, {:.1})",
                    mol.atoms[i].id, mol.atoms[j].id, p1[0], p1[1]
                ));
            }
        }
    }

    // 2. Valence violations check
    let mut atom_bonds = HashMap::new();
    for bond in &mol.bonds {
        let order = match bond.bond_type {
            BondType::Single
            | BondType::Wedge
            | BondType::HollowWedge
            | BondType::Hash
            | BondType::HashParallel
            | BondType::HashedLine
            | BondType::Dotted
            | BondType::Bold
            | BondType::Wavy
            | BondType::Dative
            | BondType::Any
            | BondType::SingleOrDouble
            | BondType::SingleOrAromatic => 1,
            BondType::Double
            | BondType::DoubleEither
            | BondType::BoldDouble
            | BondType::DashedDouble
            | BondType::DoubleDashed
            | BondType::DoubleOrAromatic
            | BondType::Aromatic => 2,
            BondType::Triple | BondType::Quadruple => 3,
        };
        *atom_bonds.entry(bond.source).or_insert(0) += order;
        *atom_bonds.entry(bond.target).or_insert(0) += order;
    }

    for atom in &mol.atoms {
        let total_order = *atom_bonds.get(&atom.id).unwrap_or(&0);
        let max_valence = match atom.element_enum().symbol() {
            "H" => 1,
            "C" => 4,
            "N" => 4,
            "O" => 2,
            "F" | "Cl" | "Br" | "I" => 1,
            _ => 8,
        };
        if total_order > max_valence {
            warnings.push(format!(
                "Atom #{}: {} exceeds standard valence (bond order sum {} > max {})",
                atom.id, atom.element_enum().symbol(), total_order, max_valence
            ));
        }
    }

    warnings
}

#[allow(dead_code)]
fn escape_xml(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&apos;")
}
