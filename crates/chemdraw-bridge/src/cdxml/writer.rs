//! ChemDraw CDXML and MDL Molfile serialization and structure verification

use crate::model::{BondType, Molecule};
use std::collections::HashMap;

pub fn to_cdxml(mol: &Molecule) -> String {
    let mut out = String::new();
    out.push_str("<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\n");
    out.push_str("<!DOCTYPE CDXML SYSTEM \"http://www.cambridgesoft.com/xml/cdxml.dtd\" >\n");
    let [min_x, min_y, max_x, max_y] = mol.bounds().unwrap_or([0.0, 0.0, 100.0, 100.0]);
    out.push_str(&format!(
        "<CDXML CreationProgram=\"ChemDraw-RS CAD Workbench\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\" WindowPosition=\"0 0\">\n",
        min_x, min_y, max_x, max_y
    ));
    out.push_str("<colortable>\n <color r=\"1\" g=\"1\" b=\"1\"/>\n <color r=\"0\" g=\"0\" b=\"0\"/>\n</colortable>\n");
    out.push_str("<page id=\"1\">\n<fragment id=\"2\">\n");

    for atom in &mol.atoms {
        let label = atom.custom_label.as_deref().unwrap_or(&atom.element);
        if label == "C" {
            out.push_str(&format!("  <n id=\"{}\" p=\"{:.2} {:.2}\"/>\n", atom.id, atom.pos[0], atom.pos[1]));
        } else {
            out.push_str(&format!("  <n id=\"{}\" p=\"{:.2} {:.2}\"><t><s>{}</s></t></n>\n", atom.id, atom.pos[0], atom.pos[1], label));
        }
    }

    for bond in &mol.bonds {
        let (order, display) = match bond.bond_type {
            BondType::Single => ("1", ""),
            BondType::Double => ("2", ""),
            BondType::Triple => ("3", ""),
            BondType::Wedge => ("1", " Display=\"WedgeBegin\""),
            BondType::HollowWedge => ("1", " Display=\"HollowWedgeBegin\""),
            BondType::Hash | BondType::HashedLine => ("1", " Display=\"WedgedHashBegin\""),
            BondType::HashParallel => ("1", " Display=\"Hash\""),
            BondType::Aromatic => ("4", ""),
            BondType::Bold => ("1", " Display=\"Bold\""),
            BondType::Wavy => ("1", " Display=\"Wavy\""),
            BondType::Dative => ("1", " Display=\"Dative\""),
            BondType::DoubleEither => ("2", " Display=\"DoubleEither\""),
            BondType::Quadruple => ("4", ""),
        };
        out.push_str(&format!(
            "  <b id=\"{}\" B=\"{}\" E=\"{}\" Order=\"{}\"{}/>\n",
            bond.id, bond.source, bond.target, order, display
        ));
    }

    out.push_str("</fragment>\n</page>\n</CDXML>\n");
    out
}

pub fn to_molfile(mol: &Molecule) -> String {
    let mut out = String::new();
    out.push_str("ChemDraw-RS Molecule\n");
    out.push_str("  ChemDraw-GPUI 1.0 2D\n\n");

    let num_atoms = mol.atoms.len().min(999);
    let num_bonds = mol.bonds.len().min(999);
    out.push_str(&format!("{:3}{:3}  0     0  0  0  0  0  0999 V2000\n", num_atoms, num_bonds));

    let mut id_to_1based = HashMap::new();
    for (i, atom) in mol.atoms.iter().enumerate() {
        id_to_1based.insert(atom.id, i + 1);
        let elem = atom.custom_label.as_deref().unwrap_or(&atom.element);
        out.push_str(&format!(
            "{:10.4}{:10.4}{:10.4} {:<3} 0  0  0  0  0  0  0  0  0  0  0  0\n",
            atom.pos[0], -atom.pos[1], 0.0, elem
        ));
    }

    for bond in &mol.bonds {
        let src = id_to_1based.get(&bond.source).copied().unwrap_or(1);
        let tgt = id_to_1based.get(&bond.target).copied().unwrap_or(1);
        let btype = match bond.bond_type {
            BondType::Single => 1,
            BondType::Double | BondType::DoubleEither => 2,
            BondType::Triple => 3,
            BondType::Quadruple => 4,
            BondType::Aromatic => 4,
            BondType::Wedge | BondType::HollowWedge | BondType::Hash | BondType::HashParallel | BondType::HashedLine | BondType::Bold | BondType::Wavy | BondType::Dative => 1,
        };
        let bstereo = match bond.bond_type {
            BondType::Wedge | BondType::HollowWedge => 1,
            BondType::Hash | BondType::HashParallel | BondType::HashedLine => 6,
            _ => 0,
        };
        out.push_str(&format!("{:3}{:3}{:3}{:3}  0  0  0\n", src, tgt, btype, bstereo));
    }

    out.push_str("M  END\n");
    out
}

pub fn check_structure(mol: &Molecule) -> Vec<String> {
    let mut warnings = Vec::new();
    if mol.atoms.is_empty() {
        return vec!["Empty document: no atoms or bonds found.".to_string()];
    }

    let mut valence_map: HashMap<usize, u8> = HashMap::new();
    for b in &mol.bonds {
        *valence_map.entry(b.source).or_insert(0) += b.bond_type.order();
        *valence_map.entry(b.target).or_insert(0) += b.bond_type.order();
    }

    for atom in &mol.atoms {
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let elem = atom.element.as_str();
        let max_val = match elem {
            "H" | "F" | "Cl" | "Br" | "I" => 1,
            "O" => 2,
            "N" => 4,
            "C" => 4,
            "P" => 5,
            "S" => 6,
            _ => 8,
        };

        if val > max_val {
            warnings.push(format!(
                "Valence Warning: Atom #{} ({}) has valence {} (standard limit is {})",
                atom.id, elem, val, max_val
            ));
        }
    }

    warnings
}

