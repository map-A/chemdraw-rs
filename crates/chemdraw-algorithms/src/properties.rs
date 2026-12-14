//! Chemical Properties & Formula Calculations
//!
//! Provides Hill system formatting, molecular weight, exact mass, and elemental analysis.

use crate::model::{Element, Molecule};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap};

/// Official `CoreChemistry::csFormulaProperties` electron rest-mass delta per formal charge unit
/// (`CoreChemistry` arm64 slice constant at `0x967d38 = -0.00054858` Da).
const ELECTRON_MASS_DELTA_PER_CHARGE: f64 = -0.000_548_58;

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
        "D" => Some(ElementData {
            standard_weight: 2.014101778,
            monoisotopic_mass: 2.014101778,
        }),
        "T" => Some(ElementData {
            standard_weight: 3.016049281,
            monoisotopic_mass: 3.016049281,
        }),
        _ => Element::from_symbol(sym).map(|el| ElementData {
            standard_weight: el.atomic_weight(),
            monoisotopic_mass: el.monoisotopic_mass(),
        }),
    }
}

fn isotope_exact_mass(sym: &str, mass_num: u16) -> f64 {
    match (sym, mass_num) {
        ("H", 1) => 1.007825032,
        ("H", 2) | ("D", 2) => 2.014101778,
        ("H", 3) | ("T", 3) => 3.016049281,
        ("C", 12) => 12.000000000,
        ("C", 13) => 13.003354835,
        ("C", 14) => 14.003241988,
        ("N", 14) => 14.003074004,
        ("N", 15) => 15.000108899,
        ("O", 16) => 15.994914620,
        ("O", 17) => 16.999131757,
        ("O", 18) => 17.999159613,
        ("F", 19) => 18.998403163,
        ("P", 31) => 30.973761998,
        ("S", 32) => 31.972071174,
        ("S", 33) => 32.971458910,
        ("S", 34) => 33.96786701,
        ("Cl", 35) => 34.96885268,
        ("Cl", 37) => 36.96590259,
        ("Br", 79) => 78.9183376,
        ("Br", 81) => 80.9162897,
        ("I", 127) => 126.904473,
        _ => f64::from(mass_num),
    }
}

/// Decompose custom labels / superatoms into elementary formulas
fn decompose_group_label(label: &str) -> Option<HashMap<String, usize>> {
    let mut map = HashMap::new();
    match label {
        "OH" => {
            map.insert("O".to_string(), 1);
            map.insert("H".to_string(), 1);
        }
        "OMe" => {
            map.insert("C".to_string(), 1);
            map.insert("H".to_string(), 3);
            map.insert("O".to_string(), 1);
        }
        "OEt" => {
            map.insert("C".to_string(), 2);
            map.insert("H".to_string(), 5);
            map.insert("O".to_string(), 1);
        }
        "COOH" => {
            map.insert("C".to_string(), 1);
            map.insert("H".to_string(), 1);
            map.insert("O".to_string(), 2);
        }
        "CHO" => {
            map.insert("C".to_string(), 1);
            map.insert("H".to_string(), 1);
            map.insert("O".to_string(), 1);
        }
        "NO2" => {
            map.insert("N".to_string(), 1);
            map.insert("O".to_string(), 2);
        }
        "NH2" => {
            map.insert("N".to_string(), 1);
            map.insert("H".to_string(), 2);
        }
        "SO3H" => {
            map.insert("S".to_string(), 1);
            map.insert("O".to_string(), 3);
            map.insert("H".to_string(), 1);
        }
        "CN" => {
            map.insert("C".to_string(), 1);
            map.insert("N".to_string(), 1);
        }
        "Ph" => {
            map.insert("C".to_string(), 6);
            map.insert("H".to_string(), 5);
        }
        "Ac" => {
            map.insert("C".to_string(), 2);
            map.insert("H".to_string(), 3);
            map.insert("O".to_string(), 1);
        }
        "Me" => {
            map.insert("C".to_string(), 1);
            map.insert("H".to_string(), 3);
        }
        "Et" => {
            map.insert("C".to_string(), 2);
            map.insert("H".to_string(), 5);
        }
        "tBu" => {
            map.insert("C".to_string(), 4);
            map.insert("H".to_string(), 9);
        }
        "iPr" => {
            map.insert("C".to_string(), 3);
            map.insert("H".to_string(), 7);
        }
        "Boc" => {
            map.insert("C".to_string(), 5);
            map.insert("H".to_string(), 9);
            map.insert("O".to_string(), 2);
        }
        "Ts" => {
            map.insert("C".to_string(), 7);
            map.insert("H".to_string(), 7);
            map.insert("O".to_string(), 2);
            map.insert("S".to_string(), 1);
        }
        "OTf" => {
            map.insert("C".to_string(), 1);
            map.insert("F".to_string(), 3);
            map.insert("O".to_string(), 3);
            map.insert("S".to_string(), 1);
        }
        "Bn" => {
            map.insert("C".to_string(), 7);
            map.insert("H".to_string(), 7);
        }
        _ => return None,
    }
    Some(map)
}

fn calculate_chemical_properties_impl(mol: &Molecule, round_values: bool) -> ChemicalProperties {
    if mol.atoms.is_empty() {
        return ChemicalProperties {
            formula: if round_values {
                "Empty".to_string()
            } else {
                String::new()
            },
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
    let mut heavy_atom_count = 0usize;
    let mut net_charge = 0i32;
    let mut isotope_mass_delta_mw = 0.0f64;
    let mut isotope_mass_delta_exact = 0.0f64;

    for atom in &mol.atoms {
        net_charge += i32::from(atom.charge);
        let effective_label = atom.custom_label.as_deref().unwrap_or(&atom.element);

        if let Some(decomp) = decompose_group_label(effective_label) {
            for (elem, cnt) in decomp {
                if elem != "H" && elem != "D" && elem != "T" {
                    heavy_atom_count += cnt;
                }
                *element_counts.entry(elem).or_insert(0) += cnt;
            }
        } else {
            let raw_elem = if get_element_data(effective_label).is_some() {
                effective_label
            } else {
                atom.element.as_str()
            };
            let canonical_elem = match raw_elem {
                "D" | "T" => "H",
                other => Element::from_symbol(other)
                    .map(|e| e.symbol())
                    .unwrap_or(other),
            };

            if canonical_elem != "H" {
                heavy_atom_count += 1;
            }
            *element_counts
                .entry(canonical_elem.to_string())
                .or_insert(0) += 1;

            if raw_elem == "D" {
                if let (Some(d), Some(h)) = (get_element_data("D"), get_element_data("H")) {
                    isotope_mass_delta_mw += d.standard_weight - h.standard_weight;
                    isotope_mass_delta_exact += d.monoisotopic_mass - h.monoisotopic_mass;
                }
            } else if raw_elem == "T" {
                if let (Some(t), Some(h)) = (get_element_data("T"), get_element_data("H")) {
                    isotope_mass_delta_mw += t.standard_weight - h.standard_weight;
                    isotope_mass_delta_exact += t.monoisotopic_mass - h.monoisotopic_mass;
                }
            } else if let Some(iso) = atom.isotope {
                if let Some(base) = get_element_data(canonical_elem) {
                    let iso_m = isotope_exact_mass(canonical_elem, iso);
                    isotope_mass_delta_mw += iso_m - base.standard_weight;
                    isotope_mass_delta_exact += iso_m - base.monoisotopic_mass;
                }
            }

            let implicit_h = if let Some(exp_h) = atom.explicit_hydrogens {
                usize::from(exp_h)
            } else {
                let order_sum = bond_orders.get(&atom.id).copied().unwrap_or(0.0);
                let charge = f64::from(atom.charge);
                let radical_penalty = if atom.has_radical { 1.0 } else { 0.0 };
                match raw_elem {
                    "H" | "D" | "T" => 0,
                    "B" => {
                        let capacity = if charge < 0.0 { 4.0 } else { 3.0 };
                        (capacity - order_sum - radical_penalty).max(0.0).round() as usize
                    }
                    "C" | "Si" | "Ge" => {
                        let capacity = if charge == 0.0 { 4.0 } else { 3.0 };
                        (capacity - order_sum - radical_penalty).max(0.0).round() as usize
                    }
                    "N" | "As" => {
                        let capacity = if charge > 0.0 {
                            4.0
                        } else if charge < 0.0 {
                            2.0
                        } else {
                            3.0
                        };
                        (capacity - order_sum - radical_penalty).max(0.0).round() as usize
                    }
                    "O" => {
                        let capacity = if charge > 0.0 {
                            3.0
                        } else if charge < 0.0 {
                            1.0
                        } else {
                            2.0
                        };
                        (capacity - order_sum - radical_penalty).max(0.0).round() as usize
                    }
                    "S" | "Se" => {
                        let base = if charge > 0.0 {
                            3.0
                        } else if charge < 0.0 {
                            1.0
                        } else if order_sum <= 2.0 {
                            2.0
                        } else if order_sum <= 4.0 {
                            4.0
                        } else {
                            6.0
                        };
                        (base - order_sum - radical_penalty).max(0.0).round() as usize
                    }
                    "P" => {
                        let base = if charge > 0.0 {
                            4.0
                        } else if charge < 0.0 {
                            2.0
                        } else if order_sum <= 3.0 {
                            3.0
                        } else {
                            5.0
                        };
                        (base - order_sum - radical_penalty).max(0.0).round() as usize
                    }
                    "F" | "Cl" | "Br" | "I" | "At" => {
                        let capacity = if charge == 0.0 { 1.0 } else { 0.0 };
                        (capacity - order_sum - radical_penalty).max(0.0).round() as usize
                    }
                    _ => 0,
                }
            };

            if implicit_h > 0 {
                *element_counts.entry("H".to_string()).or_insert(0) += implicit_h;
            }
        }
    }

    // Hill system formula ordering (`CoreChemistry::AnalyzedElement::operator<` at `0x4f0e34`)
    let mut formula = String::new();
    let has_carbon = element_counts.contains_key("C");

    if has_carbon {
        let c_cnt = element_counts["C"];
        formula.push('C');
        if c_cnt > 1 {
            formula.push_str(&c_cnt.to_string());
        }

        if let Some(&h_cnt) = element_counts.get("H") {
            formula.push('H');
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

    let mut total_mw = isotope_mass_delta_mw;
    let mut total_exact_mass = isotope_mass_delta_exact;
    let mut total_atoms = 0usize;

    for (elem, &cnt) in &element_counts {
        total_atoms += cnt;
        if let Some(data) = get_element_data(elem) {
            total_mw += cnt as f64 * data.standard_weight;
            total_exact_mass += cnt as f64 * data.monoisotopic_mass;
        }
    }

    if net_charge != 0 {
        let e_corr = f64::from(net_charge) * ELECTRON_MASS_DELTA_PER_CHARGE;
        total_mw = (total_mw + e_corr).max(0.0);
        total_exact_mass = (total_exact_mass + e_corr).max(0.0);
    }

    let mut elemental_analysis = Vec::new();
    if total_mw > 0.0001 {
        for (elem, &cnt) in &element_counts {
            if let Some(data) = get_element_data(elem) {
                let pct = (cnt as f64 * data.standard_weight / total_mw) * 100.0;
                let val = if round_values {
                    (pct * 100.0).round() / 100.0
                } else {
                    pct
                };
                elemental_analysis.push((elem.clone(), val));
            }
        }
    }

    ChemicalProperties {
        formula,
        molecular_weight: if round_values {
            (total_mw * 100.0).round() / 100.0
        } else {
            total_mw
        },
        exact_mass: if round_values {
            (total_exact_mass * 10000.0).round() / 10000.0
        } else {
            total_exact_mass
        },
        atom_count: total_atoms,
        heavy_atom_count,
        bond_count: mol.bonds.len(),
        elemental_analysis,
    }
}

/// Calculate Hill system chemical properties (UI-formatted rounding)
pub fn calculate_chemical_properties(mol: &Molecule) -> ChemicalProperties {
    calculate_chemical_properties_impl(mol, true)
}

/// Calculate full-precision `f64` chemical properties matching `CoreChemistry::csFormulaProperties`
pub fn calculate_chemical_properties_precise(mol: &Molecule) -> ChemicalProperties {
    calculate_chemical_properties_impl(mol, false)
}
