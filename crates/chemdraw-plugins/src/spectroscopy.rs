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
    #[serde(default)]
    pub nuclei_count: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NmrSpectrumResult {
    pub nucleus: String,
    pub frequency_mhz: f32,
    #[serde(default)]
    pub solvent: String,
    pub peaks: Vec<NmrPeak>,
    pub summary: String,
    #[serde(default)]
    pub acs_report_text: String,
}

/// Predicts ¹H or ¹³C NMR directly over an `XcdxDocument` with default 400 MHz / CDCl₃ settings.
pub fn predict_nmr_on_xcdx(
    xdoc: &XcdxDocument,
    nucleus: &str,
    selected_atom_ids: Option<&[usize]>,
) -> NmrSpectrumResult {
    predict_nmr_on_xcdx_with_options(xdoc, nucleus, selected_atom_ids, None, None)
}

/// Predicts ¹H or ¹³C NMR with explicit spectrometer frequency (MHz) and deuterated solvent,
/// formatting an authoritative ACS / JOC experimental NMR report string in Rust.
pub fn predict_nmr_on_xcdx_with_options(
    xdoc: &XcdxDocument,
    nucleus: &str,
    selected_atom_ids: Option<&[usize]>,
    frequency_mhz: Option<f32>,
    solvent: Option<&str>,
) -> NmrSpectrumResult {
    let target_mol = extract_target_molecule(xdoc, selected_atom_ids);
    let base_freq = frequency_mhz.unwrap_or(400.0).clamp(60.0, 1200.0);
    let solv = solvent
        .map(str::trim)
        .filter(|s| !s.is_empty())
        .unwrap_or("CDCl3");

    if nucleus.to_ascii_uppercase().contains("13C") {
        predict_13c_nmr_with_options(&target_mol, base_freq, solv)
    } else {
        predict_1h_nmr_with_options(&target_mol, base_freq, solv)
    }
}

/// Simulate ¹H-NMR spectrum with default 400 MHz / CDCl₃ settings.
pub fn predict_1h_nmr(mol: &Molecule) -> NmrSpectrumResult {
    predict_1h_nmr_with_options(mol, 400.0, "CDCl3")
}

fn predict_1h_nmr_with_options(mol: &Molecule, freq_mhz: f32, solvent: &str) -> NmrSpectrumResult {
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

        let mut adj_shift = shift;
        if matches!(atom.element_enum(), Element::O | Element::N) {
            if solvent.eq_ignore_ascii_case("DMSO-d6") {
                adj_shift += 1.45;
            } else if solvent.eq_ignore_ascii_case("D2O") {
                adj_shift = 4.79;
            }
        }

        peaks.push(NmrPeak {
            shift_ppm: adj_shift,
            intensity: f32::from(h_count) * 10.0,
            splitting: splitting.to_string(),
            assignment: format!("{} (#{}, {}H)", desc, atom.id, h_count),
            atom_ids: vec![atom.id],
            nuclei_count: usize::from(h_count),
        });
    }

    peaks.sort_by(|a, b| {
        b.shift_ppm
            .partial_cmp(&a.shift_ppm)
            .unwrap_or(std::cmp::Ordering::Equal)
    });

    let acs_report_text = format_acs_1h_report(&peaks, freq_mhz, solvent);

    NmrSpectrumResult {
        nucleus: "1H-NMR".to_string(),
        frequency_mhz: freq_mhz,
        solvent: solvent.to_string(),
        summary: format!(
            "Predicted {:.0} MHz ¹H-NMR ({}): {} multiplet signal(s)",
            freq_mhz,
            solvent,
            peaks.len()
        ),
        acs_report_text,
        peaks,
    }
}

/// Simulate ¹³C-NMR spectrum (proton-decoupled) with default 400 MHz (100.6 MHz ¹³C) / CDCl₃ settings.
pub fn predict_13c_nmr(mol: &Molecule) -> NmrSpectrumResult {
    predict_13c_nmr_with_options(mol, 400.0, "CDCl3")
}

fn predict_13c_nmr_with_options(
    mol: &Molecule,
    proton_freq_mhz: f32,
    solvent: &str,
) -> NmrSpectrumResult {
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
            nuclei_count: 1,
        });
    }

    peaks.sort_by(|a, b| {
        b.shift_ppm
            .partial_cmp(&a.shift_ppm)
            .unwrap_or(std::cmp::Ordering::Equal)
    });

    let c13_freq = (proton_freq_mhz * 0.2515 * 10.0).round() / 10.0;
    let acs_report_text = format_acs_13c_report(&peaks, c13_freq, solvent);

    NmrSpectrumResult {
        nucleus: "13C-NMR".to_string(),
        frequency_mhz: c13_freq,
        solvent: solvent.to_string(),
        summary: format!(
            "Predicted {:.1} MHz ¹³C-NMR ({}, ¹H-decoupled): {} carbon signal(s)",
            c13_freq,
            solvent,
            peaks.len()
        ),
        acs_report_text,
        peaks,
    }
}

fn format_solvent_acs(solvent: &str) -> &'static str {
    if solvent.eq_ignore_ascii_case("DMSO-d6") {
        "DMSO-d6"
    } else if solvent.eq_ignore_ascii_case("CD3OD") {
        "CD3OD"
    } else if solvent.eq_ignore_ascii_case("D2O") {
        "D2O"
    } else {
        "CDCl3"
    }
}

fn format_acs_1h_report(peaks: &[NmrPeak], freq_mhz: f32, solvent: &str) -> String {
    if peaks.is_empty() {
        return String::new();
    }
    // Merge chemically equivalent / isochronous protons within 0.02 ppm with identical multiplicity
    let mut grouped: Vec<(f32, String, usize)> = Vec::new();
    for pk in peaks {
        let h_n = pk.nuclei_count.max(1);
        if let Some(last) = grouped.last_mut()
            && (last.0 - pk.shift_ppm).abs() <= 0.02
            && last.1 == pk.splitting
        {
            last.2 += h_n;
            continue;
        }
        grouped.push((pk.shift_ppm, pk.splitting.clone(), h_n));
    }

    let entries: Vec<String> = grouped
        .into_iter()
        .map(|(ppm, mult, h_total)| format!("{:.2} ({}, {}H)", ppm, mult, h_total))
        .collect();
    format!(
        "1H NMR ({:.0} MHz, {}) δ {}.",
        freq_mhz,
        format_solvent_acs(solvent),
        entries.join(", ")
    )
}

fn format_acs_13c_report(peaks: &[NmrPeak], c13_freq_mhz: f32, solvent: &str) -> String {
    if peaks.is_empty() {
        return String::new();
    }
    let mut unique_shifts: Vec<f32> = Vec::new();
    for pk in peaks {
        if unique_shifts
            .last()
            .is_some_and(|prev| (*prev - pk.shift_ppm).abs() <= 0.05)
        {
            continue;
        }
        unique_shifts.push(pk.shift_ppm);
    }
    let entries: Vec<String> = unique_shifts
        .into_iter()
        .map(|ppm| format!("{:.1}", ppm))
        .collect();
    format!(
        "13C NMR ({:.0} MHz, {}) δ {}.",
        c13_freq_mhz,
        format_solvent_acs(solvent),
        entries.join(", ")
    )
}
