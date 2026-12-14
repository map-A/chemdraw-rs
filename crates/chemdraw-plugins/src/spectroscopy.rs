use crate::extract_target_molecule;
use chemdraw_xcdx::{BondType, Element, Molecule, XcdxDocument};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NmrPeak {
    pub shift_ppm: f32,
    pub intensity: f32,
    pub splitting: String,
    pub assignment: String,
    #[serde(default)]
    pub atom_ids: Vec<usize>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NmrSpectrumResult {
    pub nucleus: String,
    pub frequency_mhz: f32,
    pub peaks: Vec<NmrPeak>,
    pub summary: String,
}

/// Predicts ¹H or ¹³C NMR directly over an `XcdxDocument` (scoped to selected atoms when provided).
pub fn predict_nmr_on_xcdx(
    xdoc: &XcdxDocument,
    nucleus: &str,
    selected_atom_ids: Option<&[usize]>,
) -> NmrSpectrumResult {
    let target_mol = extract_target_molecule(xdoc, selected_atom_ids);
    if nucleus.to_ascii_uppercase().contains("13C") {
        predict_13c_nmr(&target_mol)
    } else {
        predict_1h_nmr(&target_mol)
    }
}

/// Simulate ¹H-NMR spectrum based on functional-group chemical environments and neighbor coupling.
pub fn predict_1h_nmr(mol: &Molecule) -> NmrSpectrumResult {
    let mut peaks = Vec::new();
    let valence_map = mol.compute_valence_map();

    for atom in &mol.atoms {
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let h_count = mol.implicit_hydrogens_cached(atom, val);
        if h_count == 0 {
            continue;
        }

        let (shift, desc): (f32, &str);

        let mut connected_to_oxygen = false;
        let mut connected_to_nitrogen = false;
        let mut connected_to_halogen = false;
        let mut connected_to_carbonyl = false;
        let mut connected_to_aromatic = false;
        let mut connected_to_alkene = false;
        let mut vicinal_h: u32 = 0;

        for bond in &mol.bonds {
            let neighbor_id = if bond.source == atom.id {
                Some(bond.target)
            } else if bond.target == atom.id {
                Some(bond.source)
            } else {
                None
            };

            if let Some(nid) = neighbor_id
                && let Some(neighbor) = mol.get_atom(nid)
            {
                let nelem = neighbor.element_enum();
                if nelem == Element::O {
                    connected_to_oxygen = true;
                } else if nelem == Element::N {
                    connected_to_nitrogen = true;
                } else if matches!(nelem, Element::F | Element::Cl | Element::Br | Element::I) {
                    connected_to_halogen = true;
                }
                if bond.bond_type == BondType::Double && nelem == Element::O {
                    connected_to_carbonyl = true;
                }
                if bond.bond_type == BondType::Double && nelem == Element::C {
                    connected_to_alkene = true;
                }
                if bond.bond_type == BondType::Aromatic {
                    connected_to_aromatic = true;
                }
                // Check if neighbor is a carbonyl carbon
                if nelem == Element::C {
                    let n_val = valence_map.get(&neighbor.id).copied().unwrap_or(0);
                    vicinal_h += u32::from(mol.implicit_hydrogens_cached(neighbor, n_val));
                    let neighbor_is_carbonyl = mol.bonds.iter().any(|nb| {
                        nb.bond_type == BondType::Double && nb.contains_atom(neighbor.id) && {
                            let oid = if nb.source == neighbor.id {
                                nb.target
                            } else {
                                nb.source
                            };
                            mol.get_atom(oid)
                                .is_some_and(|oa| oa.element_enum() == Element::O)
                        }
                    });
                    if neighbor_is_carbonyl {
                        connected_to_carbonyl = true;
                    }
                }
            }
        }

        if atom.element_enum() == Element::O {
            shift = if connected_to_carbonyl { 11.2 } else { 2.4 };
            desc = if connected_to_carbonyl {
                "Carboxylic Acid (-COOH)"
            } else {
                "Hydroxyl (-OH)"
            };
        } else if atom.element_enum() == Element::N {
            shift = 4.2;
            desc = "Amine / Amide (-NHn)";
        } else if connected_to_carbonyl
            && atom.element_enum() == Element::C
            && h_count == 1
            && connected_to_oxygen
        {
            shift = 8.1;
            desc = "Formate (-O-CH=O)";
        } else if connected_to_aromatic {
            shift = 7.28;
            desc = "Aromatic (Ar-H)";
        } else if connected_to_alkene {
            shift = 5.45;
            desc = "Vinylic (=CH-)";
        } else if connected_to_oxygen {
            shift = 3.68;
            desc = "Alkoxy / Alcohol α-H (-CHn-O-)";
        } else if connected_to_halogen {
            shift = 3.45;
            desc = "Halomethyl / α-Halo (-CHn-X)";
        } else if connected_to_nitrogen {
            shift = 2.75;
            desc = "α-Amino (-CHn-N)";
        } else if connected_to_carbonyl {
            shift = 2.22;
            desc = "α-Carbonyl (-CHn-C=O)";
        } else if h_count == 3 {
            shift = 0.92;
            desc = "Methyl (-CH3)";
        } else if h_count == 2 {
            shift = 1.32;
            desc = "Methylene (-CH2-)";
        } else {
            shift = 1.62;
            desc = "Methine (-CH-)";
        }

        let splitting = if atom.element_enum() != Element::C {
            "br s"
        } else {
            match vicinal_h {
                0 => "s",
                1 => "d",
                2 => "t",
                3 => "q",
                _ => "m",
            }
        };

        peaks.push(NmrPeak {
            shift_ppm: shift,
            intensity: f32::from(h_count) * 10.0,
            splitting: splitting.to_string(),
            assignment: format!("{} (#{}, {}H)", desc, atom.id, h_count),
            atom_ids: vec![atom.id],
        });
    }

    peaks.sort_by(|a, b| {
        b.shift_ppm
            .partial_cmp(&a.shift_ppm)
            .unwrap_or(std::cmp::Ordering::Equal)
    });

    NmrSpectrumResult {
        nucleus: "1H-NMR".to_string(),
        frequency_mhz: 400.0,
        summary: format!(
            "Predicted 400 MHz ¹H-NMR: {} multiplet signal(s)",
            peaks.len()
        ),
        peaks,
    }
}

/// Simulate ¹³C-NMR spectrum (proton-decoupled).
pub fn predict_13c_nmr(mol: &Molecule) -> NmrSpectrumResult {
    let mut peaks = Vec::new();

    for atom in &mol.atoms {
        if atom.element_enum() != Element::C {
            continue;
        }

        let mut shift = 28.0f32;
        let mut desc = "Aliphatic sp³-C";

        for bond in &mol.bonds {
            if bond.contains_atom(atom.id) {
                let other_id = if bond.source == atom.id {
                    bond.target
                } else {
                    bond.source
                };
                let other_elem = mol.get_atom(other_id).map(|a| a.element_enum());

                match bond.bond_type {
                    BondType::Aromatic => {
                        if matches!(other_elem, Some(Element::O | Element::N)) {
                            shift = 154.0;
                            desc = "Hetero-substituted Aromatic C";
                        } else if shift < 120.0 {
                            shift = 128.5;
                            desc = "Aromatic C";
                        }
                    }
                    BondType::Double => {
                        if other_elem == Some(Element::O) {
                            shift = 172.5;
                            desc = "Carbonyl C (C=O)";
                        } else if other_elem == Some(Element::N) {
                            shift = 161.0;
                            desc = "Imine C (C=N)";
                        } else if shift < 130.0 {
                            shift = 134.5;
                            desc = "Olefinic sp²-C";
                        }
                    }
                    BondType::Triple => {
                        if other_elem == Some(Element::N) {
                            shift = 117.5;
                            desc = "Nitrile C (C≡N)";
                        } else {
                            shift = 81.5;
                            desc = "Alkyne sp-C";
                        }
                    }
                    BondType::Single => {
                        if shift < 90.0 {
                            if other_elem == Some(Element::O) {
                                shift = 62.5;
                                desc = "C-O Aliphatic Carbon";
                            } else if other_elem == Some(Element::N) {
                                shift = 46.0;
                                desc = "C-N Aliphatic Carbon";
                            }
                        }
                    }
                    _ => {}
                }
            }
        }

        peaks.push(NmrPeak {
            shift_ppm: shift,
            intensity: 30.0,
            splitting: "s".to_string(),
            assignment: format!("{} (#{})", desc, atom.id),
            atom_ids: vec![atom.id],
        });
    }

    peaks.sort_by(|a, b| {
        b.shift_ppm
            .partial_cmp(&a.shift_ppm)
            .unwrap_or(std::cmp::Ordering::Equal)
    });

    NmrSpectrumResult {
        nucleus: "13C-NMR".to_string(),
        frequency_mhz: 100.6,
        summary: format!(
            "Predicted 100.6 MHz ¹³C-NMR (¹H-decoupled): {} carbon signal(s)",
            peaks.len()
        ),
        peaks,
    }
}
