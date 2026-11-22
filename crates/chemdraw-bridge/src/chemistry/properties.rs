//! Chemical Properties & Formula Calculations
//!
//! Provides Hill system formatting, molecular weight, exact mass, and elemental analysis.

use crate::model::Molecule;
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap};

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize, Default)]
pub struct ChemicalProperties {
    pub formula: String,
    pub molecular_weight: f64,
    pub exact_mass: f64,
    pub atom_count: usize,
    pub heavy_atom_count: usize,
    pub bond_count: usize,
    pub elemental_analysis: Vec<(String, f64)>,
}

/// Element mass table
struct ElementData {
    standard_weight: f64,
    monoisotopic_mass: f64,
}

fn get_element_data(sym: &str) -> Option<ElementData> {
    match sym {
        "H" => Some(ElementData { standard_weight: 1.008, monoisotopic_mass: 1.007825032 }),
        "B" => Some(ElementData { standard_weight: 10.81, monoisotopic_mass: 11.0093054 }),
        "C" => Some(ElementData { standard_weight: 12.011, monoisotopic_mass: 12.000000000 }),
        "N" => Some(ElementData { standard_weight: 14.007, monoisotopic_mass: 14.003074004 }),
        "O" => Some(ElementData { standard_weight: 15.999, monoisotopic_mass: 15.994914620 }),
        "F" => Some(ElementData { standard_weight: 18.9984, monoisotopic_mass: 18.998403163 }),
        "Na" => Some(ElementData { standard_weight: 22.9898, monoisotopic_mass: 22.98976928 }),
        "Mg" => Some(ElementData { standard_weight: 24.305, monoisotopic_mass: 24.2985837 }),
        "Si" => Some(ElementData { standard_weight: 28.085, monoisotopic_mass: 27.97692653 }),
        "P" => Some(ElementData { standard_weight: 30.9738, monoisotopic_mass: 30.973761998 }),
        "S" => Some(ElementData { standard_weight: 32.06, monoisotopic_mass: 31.97207100 }),
        "Cl" => Some(ElementData { standard_weight: 35.45, monoisotopic_mass: 34.96885268 }),
        "K" => Some(ElementData { standard_weight: 39.0983, monoisotopic_mass: 38.96370668 }),
        "Ca" => Some(ElementData { standard_weight: 40.078, monoisotopic_mass: 39.96259098 }),
        "Br" => Some(ElementData { standard_weight: 79.904, monoisotopic_mass: 78.9183371 }),
        "I" => Some(ElementData { standard_weight: 126.9045, monoisotopic_mass: 126.904473 }),
        "Fe" => Some(ElementData { standard_weight: 55.845, monoisotopic_mass: 55.9349375 }),
        "Cu" => Some(ElementData { standard_weight: 63.546, monoisotopic_mass: 62.9296011 }),
        "Zn" => Some(ElementData { standard_weight: 65.38, monoisotopic_mass: 63.9291422 }),
        _ => None,
    }
}

/// Decompose custom labels / superatoms into elementary formulas
fn decompose_group_label(label: &str) -> Option<HashMap<String, usize>> {
    let mut map = HashMap::new();
    match label {
        "OH" => { map.insert("O".to_string(), 1); map.insert("H".to_string(), 1); }
        "OMe" => { map.insert("C".to_string(), 1); map.insert("H".to_string(), 3); map.insert("O".to_string(), 1); }
        "OEt" => { map.insert("C".to_string(), 2); map.insert("H".to_string(), 5); map.insert("O".to_string(), 1); }
        "COOH" => { map.insert("C".to_string(), 1); map.insert("H".to_string(), 1); map.insert("O".to_string(), 2); }
        "CHO" => { map.insert("C".to_string(), 1); map.insert("H".to_string(), 1); map.insert("O".to_string(), 1); }
        "NO2" => { map.insert("N".to_string(), 1); map.insert("O".to_string(), 2); }
        "NH2" => { map.insert("N".to_string(), 1); map.insert("H".to_string(), 2); }
        "SO3H" => { map.insert("S".to_string(), 1); map.insert("O".to_string(), 3); map.insert("H".to_string(), 1); }
        "CN" => { map.insert("C".to_string(), 1); map.insert("N".to_string(), 1); }
        "Ph" => { map.insert("C".to_string(), 6); map.insert("H".to_string(), 5); }
        "Ac" => { map.insert("C".to_string(), 2); map.insert("H".to_string(), 3); map.insert("O".to_string(), 1); }
        "Me" => { map.insert("C".to_string(), 1); map.insert("H".to_string(), 3); }
        "Et" => { map.insert("C".to_string(), 2); map.insert("H".to_string(), 5); }
        "tBu" => { map.insert("C".to_string(), 4); map.insert("H".to_string(), 9); }
        "iPr" => { map.insert("C".to_string(), 3); map.insert("H".to_string(), 7); }
        "Boc" => { map.insert("C".to_string(), 5); map.insert("H".to_string(), 9); map.insert("O".to_string(), 2); }
        "Ts" => { map.insert("C".to_string(), 7); map.insert("H".to_string(), 7); map.insert("O".to_string(), 2); map.insert("S".to_string(), 1); }
        "OTf" => { map.insert("C".to_string(), 1); map.insert("F".to_string(), 3); map.insert("O".to_string(), 3); map.insert("S".to_string(), 1); }
        "Bn" => { map.insert("C".to_string(), 7); map.insert("H".to_string(), 7); }
        _ => return None,
    }
    Some(map)
}

/// Calculate Hill system chemical properties
pub fn calculate_chemical_properties(mol: &Molecule) -> ChemicalProperties {
    if mol.atoms.is_empty() {
        return ChemicalProperties {
            formula: "Empty".to_string(),
            molecular_weight: 0.0,
            exact_mass: 0.0,
            atom_count: 0,
            heavy_atom_count: 0,
            bond_count: 0,
            elemental_analysis: Vec::new(),
        };
    }

    let mut bond_orders: HashMap<usize, f64> = HashMap::new();
    for b in &mol.bonds {
        let order = match b.bond_type {
            crate::model::BondType::Single
            | crate::model::BondType::Wedge
            | crate::model::BondType::HollowWedge
            | crate::model::BondType::Hash
            | crate::model::BondType::HashParallel
            | crate::model::BondType::HashedLine
            | crate::model::BondType::Dotted
            | crate::model::BondType::Bold
            | crate::model::BondType::Wavy
            | crate::model::BondType::Dative
            | crate::model::BondType::Any
            | crate::model::BondType::SingleOrDouble
            | crate::model::BondType::SingleOrAromatic => 1.0,
            crate::model::BondType::Double
            | crate::model::BondType::DoubleEither
            | crate::model::BondType::BoldDouble
            | crate::model::BondType::DashedDouble
            | crate::model::BondType::DoubleDashed
            | crate::model::BondType::DoubleOrAromatic => 2.0,
            crate::model::BondType::Triple => 3.0,
            crate::model::BondType::Quadruple => 4.0,
            crate::model::BondType::Aromatic => 1.5,
        };
        *bond_orders.entry(b.source).or_insert(0.0) += order;
        *bond_orders.entry(b.target).or_insert(0.0) += order;
    }

    let mut element_counts: BTreeMap<String, usize> = BTreeMap::new();
    let mut heavy_atom_count = 0;

    for atom in &mol.atoms {
        let effective_label = atom.custom_label.as_deref().unwrap_or(&atom.element);

        if let Some(decomp) = decompose_group_label(effective_label) {
            for (elem, cnt) in decomp {
                if elem != "H" {
                    heavy_atom_count += cnt;
                }
                *element_counts.entry(elem).or_insert(0) += cnt;
            }
        } else {
            let elem = if get_element_data(effective_label).is_some() {
                effective_label
            } else {
                atom.element.as_str()
            };

            if elem != "H" {
                heavy_atom_count += 1;
            }
            *element_counts.entry(elem.to_string()).or_insert(0) += 1;

            let order_sum = bond_orders.get(&atom.id).copied().unwrap_or(0.0);
            let charge = atom.charge as f64;
            let implicit_h = match elem {
                "C" => {
                    let capacity = if charge == 0.0 { 4.0 } else { 3.0 };
                    (capacity - order_sum).max(0.0).round() as usize
                }
                "N" => {
                    let capacity = if charge > 0.0 { 4.0 } else { 3.0 };
                    (capacity - order_sum).max(0.0).round() as usize
                }
                "O" => {
                    let capacity = if charge > 0.0 { 3.0 } else if charge < 0.0 { 1.0 } else { 2.0 };
                    (capacity - order_sum).max(0.0).round() as usize
                }
                "S" => {
                    if order_sum <= 2.0 {
                        (2.0 - order_sum).max(0.0).round() as usize
                    } else if order_sum <= 4.0 {
                        (4.0 - order_sum).max(0.0).round() as usize
                    } else {
                        (6.0 - order_sum).max(0.0).round() as usize
                    }
                }
                "P" => {
                    if order_sum <= 3.0 {
                        (3.0 - order_sum).max(0.0).round() as usize
                    } else {
                        (5.0 - order_sum).max(0.0).round() as usize
                    }
                }
                "F" | "Cl" | "Br" | "I" => (1.0 - order_sum).max(0.0).round() as usize,
                _ => 0,
            };

            if implicit_h > 0 {
                *element_counts.entry("H".to_string()).or_insert(0) += implicit_h;
            }
        }
    }

    let mut formula = String::new();
    let has_carbon = element_counts.contains_key("C");

    if has_carbon {
        let c_cnt = element_counts["C"];
        formula.push_str("C");
        if c_cnt > 1 {
            formula.push_str(&c_cnt.to_string());
        }

        if let Some(&h_cnt) = element_counts.get("H") {
            formula.push_str("H");
            if h_cnt > 1 {
                formula.push_str(&h_cnt.to_string());
            }
        }

        for (elem, &cnt) in &element_counts {
            if elem == "C" || elem == "H" {
                continue;
            }
            formula.push_str(elem);
            if cnt > 1 {
                formula.push_str(&cnt.to_string());
            }
        }
    } else {
        for (elem, &cnt) in &element_counts {
            formula.push_str(elem);
            if cnt > 1 {
                formula.push_str(&cnt.to_string());
            }
        }
    }

    let mut total_mw = 0.0;
    let mut total_exact_mass = 0.0;
    let mut total_atoms = 0;

    for (elem, &cnt) in &element_counts {
        total_atoms += cnt;
        if let Some(data) = get_element_data(elem) {
            total_mw += cnt as f64 * data.standard_weight;
            total_exact_mass += cnt as f64 * data.monoisotopic_mass;
        } else {
            total_mw += cnt as f64 * 12.0;
            total_exact_mass += cnt as f64 * 12.0;
        }
    }

    let mut elemental_analysis = Vec::new();
    if total_mw > 0.0001 {
        for (elem, &cnt) in &element_counts {
            if let Some(data) = get_element_data(elem) {
                let pct = (cnt as f64 * data.standard_weight / total_mw) * 100.0;
                elemental_analysis.push((elem.clone(), (pct * 100.0).round() / 100.0));
            }
        }
    }

    ChemicalProperties {
        formula,
        molecular_weight: (total_mw * 100.0).round() / 100.0,
        exact_mass: (total_exact_mass * 10000.0).round() / 10000.0,
        atom_count: total_atoms,
        heavy_atom_count,
        bond_count: mol.bonds.len(),
        elemental_analysis,
    }
}

