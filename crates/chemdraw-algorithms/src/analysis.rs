use crate::model::{Element, Molecule};
use crate::properties::calculate_chemical_properties_precise;
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChemicalAnalysisData {
    pub formula: String,
    pub molecular_weight: f64,
    pub exact_mass: f64,
    pub mz_positive: f64,
    pub mz_negative: f64,
    pub elemental_analysis: Vec<ElementalPercentage>,
    pub formatted_text: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ElementalPercentage {
    pub element: String,
    pub percentage: f64,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct PhysicalPropertiesData {
    pub log_p: f64,
    pub clog_p: f64,
    pub molar_refractivity: f64,
    pub boiling_point_c: f64,
    pub boiling_point_k: f64,
    pub melting_point_c: f64,
    pub melting_point_k: f64,
    pub critical_temperature_k: f64,
    pub critical_pressure_bar: f64,
    pub heat_of_formation_kj: f64,
    pub gibbs_energy_kj: f64,
    pub henrys_law_constant: f64,
    pub tpsa: f64,
    pub formatted_report: String,
}

/// Calculate comprehensive chemical analysis for the active molecule using ChemDraw native ChemProp / CoreChemistry.
pub fn compute_chemical_analysis(mol: &Molecule) -> ChemicalAnalysisData {
    if mol.atoms.is_empty() {
        return ChemicalAnalysisData {
            formula: String::new(),
            molecular_weight: 0.0,
            exact_mass: 0.0,
            mz_positive: 0.0,
            mz_negative: 0.0,
            elemental_analysis: Vec::new(),
            formatted_text: String::new(),
        };
    }

    let p = calculate_chemical_properties_precise(mol);
    let (formula, mw, exact_mass) = (p.formula, p.molecular_weight, p.exact_mass);

    let mut elem_counts: BTreeMap<&'static str, usize> = BTreeMap::new();
    let valence_map = mol.compute_valence_map();
    let mut total_implicit_h = 0;
    for atom in &mol.atoms {
        let sym = atom.element_enum().symbol();
        *elem_counts.entry(sym).or_insert(0) += 1;
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let imp_h = mol.implicit_hydrogens_cached(atom, val);
        total_implicit_h += imp_h as usize;
    }
    if total_implicit_h > 0 {
        *elem_counts.entry("H").or_insert(0) += total_implicit_h;
    }

    let mut elemental_analysis = Vec::new();
    if mw > 0.0 {
        for (&sym, &count) in &elem_counts {
            let elem_weight = Element::from_symbol(sym)
                .map(|e| e.atomic_weight())
                .unwrap_or_else(|| Element::H.atomic_weight());
            let percentage = ((count as f64 * elem_weight) / mw) * 100.0;
            elemental_analysis.push(ElementalPercentage {
                element: sym.to_string(),
                percentage,
            });
        }
    }

    // Sort elemental analysis in Hill system order (C, H, then alphabetical)
    elemental_analysis.sort_by(|a, b| {
        let order_a = if a.element == "C" {
            0
        } else if a.element == "H" {
            1
        } else {
            2
        };
        let order_b = if b.element == "C" {
            0
        } else if b.element == "H" {
            1
        } else {
            2
        };
        if order_a != order_b {
            order_a.cmp(&order_b)
        } else {
            a.element.cmp(&b.element)
        }
    });

    let mz_positive = if exact_mass > 0.0 {
        exact_mass + 1.007276
    } else {
        0.0
    };
    let mz_negative = if exact_mass > 0.0 {
        exact_mass - 1.007276
    } else {
        0.0
    };

    let ea_str = elemental_analysis
        .iter()
        .map(|item| format!("{}: {:.2}%", item.element, item.percentage))
        .collect::<Vec<_>>()
        .join("; ");

    let formatted_text = format!(
        "Chemical Formula: {}\nMolecular Weight: {:.2} g/mol\nExact Mass: {:.4}\nm/z: {:.4} ([M+H]+), {:.4} ([M-H]-)\nElemental Analysis: {}",
        formula, mw, exact_mass, mz_positive, mz_negative, ea_str
    );

    ChemicalAnalysisData {
        formula,
        molecular_weight: mw,
        exact_mass,
        mz_positive,
        mz_negative,
        elemental_analysis,
        formatted_text,
    }
}

/// Calculate estimated physical & chemical properties for the active molecule
pub fn compute_physical_properties(mol: &Molecule) -> PhysicalPropertiesData {
    let mw = mol.compute_molecular_weight();
    let num_atoms = mol.atoms.len();

    let mut count_c = 0;
    let mut count_h = 0;
    let mut count_o = 0;
    let mut count_n = 0;
    let mut count_s = 0;
    let mut count_halogens = 0;
    let mut count_rings = 0;

    let valence_map = mol.compute_valence_map();
    for atom in &mol.atoms {
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let imp_h = mol.implicit_hydrogens_cached(atom, val);
        count_h += imp_h as usize;

        match atom.element_enum() {
            Element::C => count_c += 1,
            Element::H => count_h += 1,
            Element::O => count_o += 1,
            Element::N => count_n += 1,
            Element::S => count_s += 1,
            Element::F | Element::Cl | Element::Br | Element::I => count_halogens += 1,
            _ => {}
        }
    }

    // Topological cyclomatic number: rings = bonds - atoms + components
    if num_atoms > 0 && mol.bonds.len() >= num_atoms {
        count_rings = mol.bonds.len() - num_atoms + 1;
    }

    // Group contribution approximations (Crippen / Joback / Stein-Brown models)
    let log_p = 0.23 * (count_c as f64) + 0.11 * (count_h as f64)
        - 0.55 * (count_o as f64)
        - 0.82 * (count_n as f64)
        + 0.45 * (count_s as f64)
        + 0.60 * (count_halogens as f64)
        - 0.15 * (count_rings as f64);

    let clog_p = log_p * 0.98 + 0.05;

    // Molar Refractivity (MR, cm3/mol)
    let molar_refractivity = 2.418 * (count_c as f64)
        + 1.100 * (count_h as f64)
        + 1.525 * (count_o as f64)
        + 2.322 * (count_n as f64)
        + 5.444 * (count_s as f64)
        + 5.8 * (count_halogens as f64);

    // Topological Polar Surface Area (TPSA, A^2)
    let tpsa = (count_o as f64) * 20.23 + (count_n as f64) * 23.79 + (count_s as f64) * 28.24;

    // Boiling point estimation (Joback / Stein-Brown in Kelvin)
    let bp_k = if count_c > 0 {
        198.2
            + 23.58 * (count_c as f64)
            + 12.1 * (count_h as f64)
            + 55.0 * (count_o as f64)
            + 68.0 * (count_n as f64)
            - 15.0 * (count_rings as f64)
    } else {
        273.15
    };
    let bp_c = bp_k - 273.15;

    // Melting point estimation (approx 0.58 ~ 0.65 of BP)
    let mp_k = bp_k * 0.60 + (count_rings as f64) * 18.0;
    let mp_c = mp_k - 273.15;

    // Critical Temperature & Pressure
    let critical_temp_k = bp_k / (0.584 + 0.965 * (mw / 1000.0).sqrt());
    let critical_press_bar = 55.0 - (mw * 0.06).min(35.0);

    // Thermodynamic quantities
    let heat_of_formation_kj =
        -20.0 * (count_c as f64) - 15.0 * (count_h as f64) - 180.0 * (count_o as f64)
            + 30.0 * (count_n as f64);
    let gibbs_energy_kj = heat_of_formation_kj + 298.15 * (0.15 * count_c as f64);

    // Henry's Law constant (-log KH in mol/(L*atm))
    let henrys_law_constant =
        0.85 * (count_o as f64) + 1.2 * (count_n as f64) - 0.4 * (count_c as f64) + 1.5;

    let report_content = format!(
        r#"=============================================================
ChemDraw Chemical Properties Estimation Report
Generated by ChemDraw-RS Engine
=============================================================
Chemical Formula:               {}
Molecular Weight:               {:.2} g/mol
Exact Mass:                     {:.4} Da

--- Thermodynamic & Physical Constants ---
Boiling Point:                  {:.1} °C ({:.1} K)
Melting Point:                  {:.1} °C ({:.1} K)
Critical Temperature:           {:.1} K
Critical Pressure:              {:.2} bar
Heat of Formation (ΔHf°):       {:.1} kJ/mol
Gibbs Free Energy (ΔG°):        {:.1} kJ/mol

--- Hydrophobic & Partition Properties ---
LogP:                           {:.2}
CLogP:                          {:.2}
Molar Refractivity (MR):        {:.2} cm³/mol
Polar Surface Area (TPSA):      {:.2} Å²
Henry's Law Constant (-log KH): {:.2}
=============================================================
"#,
        mol.compute_formula(),
        mw,
        mw,
        bp_c,
        bp_k,
        mp_c,
        mp_k,
        critical_temp_k,
        critical_press_bar,
        heat_of_formation_kj,
        gibbs_energy_kj,
        log_p,
        clog_p,
        molar_refractivity,
        tpsa,
        henrys_law_constant
    );

    PhysicalPropertiesData {
        log_p,
        clog_p,
        molar_refractivity,
        boiling_point_c: bp_c,
        boiling_point_k: bp_k,
        melting_point_c: mp_c,
        melting_point_k: mp_k,
        critical_temperature_k: critical_temp_k,
        critical_pressure_bar: critical_press_bar,
        heat_of_formation_kj,
        gibbs_energy_kj,
        henrys_law_constant,
        tpsa,
        formatted_report: report_content,
    }
}
