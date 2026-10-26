use chemdraw_core::element::Element;
use chemdraw_core::molecule::Molecule;

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NmrPeak {
    pub shift_ppm: f32,
    pub intensity: f32,
    pub splitting: &'static str,
    pub assignment: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NmrSpectrumResult {
    pub nucleus: &'static str,
    pub frequency_mhz: f32,
    pub peaks: Vec<NmrPeak>,
    pub summary: String,
}

/// Simulate 1H-NMR spectrum based on functional group chemical environments
pub fn predict_1h_nmr(mol: &Molecule) -> NmrSpectrumResult {
    let mut peaks = Vec::new();
    let valence_map = mol.compute_valence_map();

    for atom in &mol.atoms {
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let h_count = mol.implicit_hydrogens_cached(atom, val);
        if h_count == 0 {
            continue;
        }

        let mut shift = 1.0;
        let mut desc = "脂肪族质子 (-CHn)";

        // Check neighboring environment
        let mut connected_to_oxygen = false;
        let mut connected_to_carbonyl = false;
        let mut connected_to_aromatic = false;

        for bond in &mol.bonds {
            let neighbor_id = if bond.source == atom.id {
                Some(bond.target)
            } else if bond.target == atom.id {
                Some(bond.source)
            } else {
                None
            };

            if let Some(nid) = neighbor_id
                && let Some(neighbor) = mol.get_atom(nid) {
                    if neighbor.element == Element::O {
                        connected_to_oxygen = true;
                    }
                    if bond.bond_type == chemdraw_core::BondType::Double && neighbor.element == Element::O {
                        connected_to_carbonyl = true;
                    }
                    if bond.bond_type == chemdraw_core::BondType::Aromatic {
                        connected_to_aromatic = true;
                    }
                }
        }

        if atom.element == Element::O {
            shift = 2.0;
            desc = "羟基质子 (-OH)";
        } else if connected_to_oxygen {
            shift = 3.6;
            desc = "醚/醇相邻质子 (-CHn-O-)";
        } else if connected_to_carbonyl {
            shift = 2.2;
            desc = "羰基相邻质子 (-CHn-C=O)";
        } else if connected_to_aromatic {
            shift = 7.3;
            desc = "芳香环质子 (Ar-H)";
        } else if h_count == 3 {
            shift = 0.9;
            desc = "末端甲基质子 (-CH3)";
        } else if h_count == 2 {
            shift = 1.3;
            desc = "亚甲基质子 (-CH2-)";
        }

        let splitting = match h_count {
            1 => "s (单峰)",
            2 => "d (双重峰)",
            3 => "t (三重峰)",
            _ => "m (多重峰)",
        };

        peaks.push(NmrPeak {
            shift_ppm: shift,
            intensity: h_count as f32 * 10.0,
            splitting,
            assignment: format!("{} ({})", desc, atom.element.symbol()),
        });
    }

    // Sort peaks by chemical shift (descending, standard NMR orientation)
    peaks.sort_by(|a, b| b.shift_ppm.partial_cmp(&a.shift_ppm).unwrap_or(std::cmp::Ordering::Equal));

    NmrSpectrumResult {
        nucleus: "1H-NMR",
        frequency_mhz: 400.0,
        summary: format!("预测 400 MHz 1H-NMR 共发现 {} 组特征化学位移峰", peaks.len()),
        peaks,
    }
}

/// Simulate 13C-NMR spectrum
pub fn predict_13c_nmr(mol: &Molecule) -> NmrSpectrumResult {
    let mut peaks = Vec::new();

    for atom in &mol.atoms {
        if atom.element != Element::C {
            continue;
        }

        let mut shift = 30.0;
        let mut desc = "脂肪族碳 (sp3-C)";

        // Check aromatic or double bonds
        for bond in &mol.bonds {
            if bond.contains_atom(atom.id) {
                match bond.bond_type {
                    chemdraw_core::BondType::Aromatic => {
                        shift = 128.5;
                        desc = "芳香环碳 (Aromatic C)";
                    }
                    chemdraw_core::BondType::Double => {
                        let other_id = if bond.source == atom.id { bond.target } else { bond.source };
                        if let Some(other) = mol.get_atom(other_id) {
                            if other.element == Element::O {
                                shift = 172.0;
                                desc = "羰基碳 (C=O / Carboxyl / Ester)";
                            } else {
                                shift = 135.0;
                                desc = "烯烃碳 (Olefinic sp2-C)";
                            }
                        }
                    }
                    chemdraw_core::BondType::Triple => {
                        shift = 82.0;
                        desc = "炔烃碳 (Alkyne sp-C)";
                    }
                    _ => {}
                }
            }
        }

        peaks.push(NmrPeak {
            shift_ppm: shift,
            intensity: 30.0,
            splitting: "s (完全去耦)",
            assignment: desc.to_string(),
        });
    }

    peaks.sort_by(|a, b| b.shift_ppm.partial_cmp(&a.shift_ppm).unwrap_or(std::cmp::Ordering::Equal));

    NmrSpectrumResult {
        nucleus: "13C-NMR",
        frequency_mhz: 100.6,
        summary: format!("预测 100 MHz 13C-NMR (完全质子去耦) 包含 {} 处碳谱峰", peaks.len()),
        peaks,
    }
}
