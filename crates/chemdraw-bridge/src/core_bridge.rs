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
    let mut out = String::with_capacity(4096);
    out.push_str("<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\n");
    out.push_str("<!DOCTYPE CDXML SYSTEM \"http://www.cambridgesoft.com/xml/cdxml.dtd\" >\n");

    let (min_x, min_y, max_x, max_y) = if mol.atoms.is_empty() {
        (0.0f32, 0.0f32, 500.0f32, 500.0f32)
    } else {
        let mut min_x = f32::MAX;
        let mut min_y = f32::MAX;
        let mut max_x = f32::MIN;
        let mut max_y = f32::MIN;
        for atom in &mol.atoms {
            min_x = min_x.min(atom.pos[0]);
            min_y = min_y.min(atom.pos[1]);
            max_x = max_x.max(atom.pos[0]);
            max_y = max_y.max(atom.pos[1]);
        }
        let pad = 20.0f32;
        (min_x - pad, min_y - pad, max_x + pad, max_y + pad)
    };

    out.push_str(&format!(
        "<CDXML CreationProgram=\"ChemDraw-RS Bridge\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\" WindowPosition=\"0 0\">\n",
        min_x, min_y, max_x, max_y
    ));
    out.push_str("<colortable>\n");
    out.push_str(" <color r=\"1\" g=\"1\" b=\"1\"/>\n");
    out.push_str(" <color r=\"0\" g=\"0\" b=\"0\"/>\n");
    out.push_str(" <color r=\"1\" g=\"0\" b=\"0\"/>\n");
    out.push_str(" <color r=\"0\" g=\"0\" b=\"1\"/>\n");
    out.push_str("</colortable>\n");
    out.push_str("<fonttable>\n");
    out.push_str(" <font id=\"1\" charset=\"utf-8\" name=\"Arial\"/>\n");
    out.push_str("</fonttable>\n");
    out.push_str("<page id=\"1\">\n");
    out.push_str("<fragment id=\"2\">\n");

    for atom in &mol.atoms {
        let elem_num = atom.element_enum().atomic_number();
        let charge_attr = if atom.charge != 0 {
            format!(" Charge=\"{}\"", atom.charge)
        } else {
            String::new()
        };
        let h_attr = if let Some(h) = atom.explicit_hydrogens {
            format!(" NumHydrogens=\"{}\"", h)
        } else {
            String::new()
        };

        if let Some(ref lbl) = atom.custom_label {
            out.push_str(&format!(
                "  <n id=\"{}\" Element=\"{}\" p=\"{:.2} {:.2}\"{}{}>\n",
                atom.id, elem_num, atom.pos[0], atom.pos[1], charge_attr, h_attr
            ));
            out.push_str(&format!(
                "   <t><s font=\"1\" size=\"10\">{}</s></t>\n",
                escape_xml(lbl)
            ));
            out.push_str("  </n>\n");
        } else {
            out.push_str(&format!(
                "  <n id=\"{}\" Element=\"{}\" p=\"{:.2} {:.2}\"{}{}/>\n",
                atom.id, elem_num, atom.pos[0], atom.pos[1], charge_attr, h_attr
            ));
        }
    }

    for bond in &mol.bonds {
        let (order, display) = match bond.bond_type {
            BondType::Single => ("1", ""),
            BondType::Double => ("2", ""),
            BondType::BoldDouble => ("2", " Display=\"Bold\""),
            BondType::DashedDouble => ("2", " Display=\"Dash\""),
            BondType::DoubleDashed => ("2", " Display=\"DoubleDashed\""),
            BondType::DoubleEither => ("2", " Display=\"DoubleEither\""),
            BondType::Triple => ("3", ""),
            BondType::Quadruple => ("4", ""),
            BondType::Wedge => ("1", " Display=\"WedgeBegin\""),
            BondType::HollowWedge => ("1", " Display=\"HollowWedgeBegin\""),
            BondType::Hash => ("1", " Display=\"WedgedHashBegin\""),
            BondType::HashedLine => ("1", " Display=\"Dash\""),
            BondType::Dotted => ("1", " Display=\"Dash\" Display2=\"Dot\""),
            BondType::HashParallel => ("1", " Display=\"Hash\""),
            BondType::Aromatic => ("4", ""),
            BondType::Bold => ("1", " Display=\"Bold\""),
            BondType::Wavy => ("1", " Display=\"Wavy\""),
            BondType::Dative => ("1", " Display=\"Dative\""),
            BondType::Any => ("any", " Display=\"Any\""),
            BondType::SingleOrDouble => ("single or double", ""),
            BondType::SingleOrAromatic => ("single or aromatic", ""),
            BondType::DoubleOrAromatic => ("double or aromatic", ""),
        };
        out.push_str(&format!(
            "  <b id=\"{}\" B=\"{}\" E=\"{}\" Order=\"{}\"{}/>\n",
            bond.id, bond.source, bond.target, order, display
        ));
    }

    out.push_str("</fragment>\n</page>\n</CDXML>\n");
    Ok(out)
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

fn escape_xml(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&apos;")
}
