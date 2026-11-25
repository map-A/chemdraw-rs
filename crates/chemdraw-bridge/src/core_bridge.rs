//! ChemDraw Bridge Native Adapter
//!
//! Provides direct bindings to ChemDraw native FFI algorithms (CoordGen 2D Clean-Up,
//! ChemProp / CoreChemistry property calculations, CDXML generation, and native SDK rendering)
//! operating directly on `chemdraw_bridge::model::Molecule`.

use crate::chemistry::ChemicalProperties;
use crate::error::BridgeError;
use crate::native_bridge::{
    chemdraw_shim_calc_properties, chemdraw_shim_cleanup_2d, ChemDrawNativeBridge, ChemShimAtom,
    ChemShimBond, ChemShimOptions, ChemShimProperties, NativeRenderFormat,
};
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

/// 2D Structure Clean-Up using ChemDraw native CoordGen / SDG algorithm directly on `chemdraw_core::Molecule`.
///
/// Guaranteed 100% ChemDraw official layout precision. Fails if native libraries are unavailable.
pub fn cleanup_2d_core(mol: &mut Molecule, options: &CleanUpOptions) -> Result<(), BridgeError> {
    let _bridge = ChemDrawNativeBridge::new()?;

    let atom_count = mol.atoms.len();
    if atom_count <= 1 {
        return Ok(());
    }

    let mut id_to_idx = HashMap::with_capacity(atom_count);
    let mut shim_atoms = Vec::with_capacity(atom_count);

    for (idx, atom) in mol.atoms.iter().enumerate() {
        id_to_idx.insert(atom.id, idx as i32);
        let atomic_num = atom.element_enum().atomic_number() as i32;
        shim_atoms.push(ChemShimAtom {
            id: atom.id as i32,
            atomic_number: atomic_num,
            x: atom.pos[0],
            y: atom.pos[1],
        });
    }

    let mut shim_bonds = Vec::with_capacity(mol.bonds.len());
    for bond in &mol.bonds {
        if let (Some(&idx1), Some(&idx2)) = (id_to_idx.get(&bond.source), id_to_idx.get(&bond.target)) {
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
            shim_bonds.push(ChemShimBond {
                atom1_idx: idx1,
                atom2_idx: idx2,
                order,
            });
        }
    }

    let target_len = if options.target_bond_length > 0.0 {
        options.target_bond_length as f32
    } else {
        14.4
    };

    let shim_options = ChemShimOptions {
        target_bond_length: target_len,
    };

    let mut out_x = vec![0.0f32; atom_count];
    let mut out_y = vec![0.0f32; atom_count];

    let ret = unsafe {
        chemdraw_shim_cleanup_2d(
            atom_count,
            shim_atoms.as_ptr(),
            shim_bonds.len(),
            shim_bonds.as_ptr(),
            &shim_options,
            out_x.as_mut_ptr(),
            out_y.as_mut_ptr(),
        )
    };

    if ret != 0 {
        return Err(BridgeError::CleanUpFailed(format!(
            "ChemDraw native CoordGen 2D Clean-Up failed with return code {}",
            ret
        )));
    }

    for (idx, atom) in mol.atoms.iter_mut().enumerate() {
        atom.pos = [out_x[idx], out_y[idx]];
    }

    Ok(())
}

/// Calculate high-precision molecular properties (MW, Exact Mass, Formula) via native ChemProp / CoreChemistry.
pub fn calc_properties_core(mol: &Molecule) -> Result<ChemicalProperties, BridgeError> {
    let _bridge = ChemDrawNativeBridge::new()?;

    let atom_count = mol.atoms.len();
    if atom_count == 0 {
        return Ok(ChemicalProperties::default());
    }

    let mut id_to_idx = HashMap::with_capacity(atom_count);
    let mut shim_atoms = Vec::with_capacity(atom_count);
    let mut heavy_count = 0;

    for (idx, atom) in mol.atoms.iter().enumerate() {
        id_to_idx.insert(atom.id, idx as i32);
        let atomic_num = atom.element_enum().atomic_number() as i32;
        if atomic_num > 1 {
            heavy_count += 1;
        }
        shim_atoms.push(ChemShimAtom {
            id: atom.id as i32,
            atomic_number: atomic_num,
            x: atom.pos[0],
            y: atom.pos[1],
        });
    }

    let mut shim_bonds = Vec::with_capacity(mol.bonds.len());
    for bond in &mol.bonds {
        if let (Some(&idx1), Some(&idx2)) = (id_to_idx.get(&bond.source), id_to_idx.get(&bond.target)) {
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
            shim_bonds.push(ChemShimBond {
                atom1_idx: idx1,
                atom2_idx: idx2,
                order,
            });
        }
    }

    let mut out_props = ChemShimProperties {
        molecular_weight: 0.0,
        exact_mass: 0.0,
        formula: [0u8; 128],
    };

    let ret = unsafe {
        chemdraw_shim_calc_properties(
            atom_count,
            shim_atoms.as_ptr(),
            shim_bonds.len(),
            shim_bonds.as_ptr(),
            &mut out_props,
        )
    };

    if ret != 0 {
        return Err(BridgeError::ShimExecutionFailed {
            code: ret,
            message: "ChemDraw native property calculation failed".to_string(),
        });
    }

    let formula_len = out_props
        .formula
        .iter()
        .position(|&b| b == 0)
        .unwrap_or(out_props.formula.len());
    let formula_str = String::from_utf8_lossy(&out_props.formula[..formula_len]).to_string();

    Ok(ChemicalProperties {
        formula: formula_str,
        molecular_weight: out_props.molecular_weight,
        exact_mass: out_props.exact_mass,
        atom_count,
        heavy_atom_count: heavy_count,
        bond_count: mol.bonds.len(),
        elemental_analysis: Vec::new(),
    })
}

/// Serialize a `chemdraw_core::Molecule` into official CambridgeSoft CDXML format.
pub fn to_cdxml_core(mol: &Molecule) -> Result<String, BridgeError> {
    Ok(crate::molecule_to_cdxml(mol))
}

/// Render a CDXML document string directly into high-fidelity PNG bytes using native ChemDraw SDK.
pub fn render_cdxml_to_png(cdxml: &str, scale: f64, transparent: bool) -> Result<Vec<u8>, BridgeError> {
    ChemDrawNativeBridge::render_cdxml_native(cdxml, NativeRenderFormat::Png, scale, transparent)
        .ok_or_else(|| {
            BridgeError::SerializationError(
                "ChemDraw native SDK rendering failed or framework is unavailable".to_string(),
            )
        })
}

/// Render a CDXML document string directly into high-fidelity SVG string using native ChemDraw SDK.
pub fn render_cdxml_to_svg(cdxml: &str) -> Result<String, BridgeError> {
    let bytes = ChemDrawNativeBridge::render_cdxml_native(cdxml, NativeRenderFormat::Svg, 1.0, true)
        .ok_or_else(|| {
            BridgeError::SerializationError(
                "ChemDraw native SDK SVG rendering failed or framework is unavailable".to_string(),
            )
        })?;
    String::from_utf8(bytes).map_err(|e| BridgeError::SerializationError(e.to_string()))
}

/// Render a CDXML document string directly into high-fidelity PDF bytes using native ChemDraw SDK.
pub fn render_cdxml_to_pdf(cdxml: &str) -> Result<Vec<u8>, BridgeError> {
    ChemDrawNativeBridge::render_cdxml_native(cdxml, NativeRenderFormat::Pdf, 1.0, false)
        .ok_or_else(|| {
            BridgeError::SerializationError(
                "ChemDraw native SDK PDF rendering failed or framework is unavailable".to_string(),
            )
        })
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
