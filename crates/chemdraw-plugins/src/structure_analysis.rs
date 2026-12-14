use crate::markush_naming::BUILTIN_CHEMICAL_NAMES;
use crate::{extract_target_molecule, format_subscript_formula};
use chemdraw_algorithms::{compute_physical_properties, molecule_to_smiles, smiles_to_molecule};
use chemdraw_xcdx::{BondType, Element, Molecule, XcdxDocument};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChemicalPropertyReport {
    pub formula: String,
    pub subscript_formula: String,
    pub molecular_weight: f64,
    pub exact_mass: f64,
    pub log_p: f64,
    pub tpsa: f64,
    pub hbd: usize,
    pub hba: usize,
    pub smiles: String,
    pub elemental_analysis: Vec<(String, f64)>,
    pub valence_warnings: Vec<(usize, String)>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StructureToNameDto {
    pub preferred_name: String,
    pub systematic_name: String,
    pub formula: String,
    pub smiles: String,
    pub molecular_weight: f64,
}

/// Analyzes high-precision properties, physical descriptors, elemental %, and valence warnings
/// directly on an `XcdxDocument` (scoped to selected atoms when provided).
pub fn analyze_structure_on_xcdx(
    xdoc: &XcdxDocument,
    selected_atom_ids: Option<&[usize]>,
) -> ChemicalPropertyReport {
    let target = extract_target_molecule(xdoc, selected_atom_ids);
    analyze_structure(&target)
}

/// Computes molecular properties, LogP/TPSA, elemental analysis, and valence warnings on a `Molecule`.
pub fn analyze_structure(mol: &Molecule) -> ChemicalPropertyReport {
    if mol.atoms.is_empty() {
        return ChemicalPropertyReport {
            formula: String::new(),
            subscript_formula: "—".to_string(),
            molecular_weight: 0.0,
            exact_mass: 0.0,
            log_p: 0.0,
            tpsa: 0.0,
            hbd: 0,
            hba: 0,
            smiles: String::new(),
            elemental_analysis: Vec::new(),
            valence_warnings: Vec::new(),
        };
    }

    let formula = mol.compute_formula();
    let subscript_formula = format_subscript_formula(&formula);
    let mw = mol.compute_molecular_weight();
    let phys = compute_physical_properties(mol);
    let smiles = molecule_to_smiles(mol);

    let mut exact_mass = 0.0;
    let mut elem_counts: BTreeMap<&'static str, usize> = BTreeMap::new();
    let mut total_implicit_h = 0usize;

    let valence_map = mol.compute_valence_map();
    let mut warnings = Vec::new();

    let mut hbd = 0usize;
    let mut hba = 0usize;
    for atom in &mol.atoms {
        let sym = atom.element_enum().symbol();
        *elem_counts.entry(sym).or_insert(0) += 1;
        exact_mass += atom.element_enum().monoisotopic_mass();

        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        if mol.is_valence_exceeded_cached(atom, val) {
            warnings.push((
                atom.id,
                format!(
                    "Atom #{}: {} occupied valence {} exceeds standard valence {}",
                    atom.id,
                    sym,
                    val,
                    atom.element_enum().standard_valence()
                ),
            ));
        }

        let imp_h = mol.implicit_hydrogens_cached(atom, val);
        total_implicit_h += usize::from(imp_h);
        if matches!(sym, "O" | "N") {
            hba += 1;
            if imp_h > 0 {
                hbd += 1;
            }
        }
    }

    if total_implicit_h > 0 {
        *elem_counts.entry("H").or_insert(0) += total_implicit_h;
        exact_mass += (total_implicit_h as f64) * Element::H.monoisotopic_mass();
    }

    let mut elemental_analysis = Vec::new();
    if mw > 0.0 {
        for (&sym, &count) in &elem_counts {
            let elem_weight = Element::from_symbol(sym)
                .map(|e| e.atomic_weight())
                .unwrap_or_else(|| Element::H.atomic_weight());
            let percentage = ((count as f64 * elem_weight) / mw) * 100.0;
            elemental_analysis.push((sym.to_string(), percentage));
        }
    }

    ChemicalPropertyReport {
        formula,
        subscript_formula,
        molecular_weight: mw,
        exact_mass,
        log_p: phys.clog_p,
        tpsa: phys.tpsa,
        hbd,
        hba,
        smiles,
        elemental_analysis,
        valence_warnings: warnings,
    }
}

/// Converts the selected fragment (or full `XcdxDocument`) into a recognized chemical / IUPAC systematic name.
pub fn structure_to_iupac_or_common_name(
    xdoc: &XcdxDocument,
    selected_atom_ids: Option<&[usize]>,
    custom_nicknames: &[(String, String)],
) -> Result<StructureToNameDto, String> {
    let target = extract_target_molecule(xdoc, selected_atom_ids);
    if target.atoms.is_empty() {
        return Err("No chemical structure available to name".to_string());
    }

    let formula = target.compute_formula();
    let mw = target.compute_molecular_weight();
    let smiles = molecule_to_smiles(&target);

    // 1. Check user custom dictionary by exact SMILES or matching parsed formula + atom count
    for (abbr, smi) in custom_nicknames {
        if smi.eq_ignore_ascii_case(&smiles) {
            return Ok(StructureToNameDto {
                preferred_name: abbr.clone(),
                systematic_name: synthesize_systematic_name(&target, &formula),
                formula,
                smiles,
                molecular_weight: mw,
            });
        }
        if let Ok(ref_mol) = smiles_to_molecule(smi, [0.0, 0.0])
            && ref_mol.atoms.len() == target.atoms.len()
            && ref_mol.bonds.len() == target.bonds.len()
            && ref_mol.compute_formula() == formula
        {
            return Ok(StructureToNameDto {
                preferred_name: abbr.clone(),
                systematic_name: synthesize_systematic_name(&target, &formula),
                formula,
                smiles,
                molecular_weight: mw,
            });
        }
    }

    // 2. Check built-in chemical reference library
    for (en, _zh, smi) in BUILTIN_CHEMICAL_NAMES {
        if smi.eq_ignore_ascii_case(&smiles) {
            let titled = title_case_chemical(en);
            return Ok(StructureToNameDto {
                preferred_name: titled.clone(),
                systematic_name: synthesize_systematic_name(&target, &formula),
                formula,
                smiles,
                molecular_weight: mw,
            });
        }
        if let Ok(ref_mol) = smiles_to_molecule(smi, [0.0, 0.0])
            && ref_mol.atoms.len() == target.atoms.len()
            && ref_mol.bonds.len() == target.bonds.len()
            && ref_mol.compute_formula() == formula
        {
            return Ok(StructureToNameDto {
                preferred_name: title_case_chemical(en),
                systematic_name: synthesize_systematic_name(&target, &formula),
                formula,
                smiles,
                molecular_weight: mw,
            });
        }
    }

    // 3. Construct IUPAC-style systematic name from carbon chain, rings, and principal functional group
    let systematic = synthesize_systematic_name(&target, &formula);
    Ok(StructureToNameDto {
        preferred_name: systematic.clone(),
        systematic_name: systematic,
        formula,
        smiles,
        molecular_weight: mw,
    })
}

fn title_case_chemical(name: &str) -> String {
    let mut chars = name.chars();
    match chars.next() {
        Some(first) => first.to_uppercase().collect::<String>() + chars.as_str(),
        None => String::new(),
    }
}

fn alkane_stem(c_count: usize) -> Option<&'static str> {
    match c_count {
        1 => Some("meth"),
        2 => Some("eth"),
        3 => Some("prop"),
        4 => Some("but"),
        5 => Some("pent"),
        6 => Some("hex"),
        7 => Some("hept"),
        8 => Some("oct"),
        9 => Some("non"),
        10 => Some("dec"),
        11 => Some("undec"),
        12 => Some("dodec"),
        _ => None,
    }
}

fn synthesize_systematic_name(mol: &Molecule, formula: &str) -> String {
    let c_count = mol.atoms.iter().filter(|a| a.element == "C").count();
    let o_count = mol.atoms.iter().filter(|a| a.element == "O").count();
    let n_count = mol.atoms.iter().filter(|a| a.element == "N").count();
    let hal_count = mol
        .atoms
        .iter()
        .filter(|a| matches!(a.element.as_str(), "F" | "Cl" | "Br" | "I"))
        .count();

    let has_aromatic = mol.bonds.iter().any(|b| b.bond_type == BondType::Aromatic);
    let has_double_cc = mol.bonds.iter().any(|b| {
        b.bond_type == BondType::Double
            && mol.get_atom(b.source).is_some_and(|a| a.element == "C")
            && mol.get_atom(b.target).is_some_and(|a| a.element == "C")
    });
    let has_triple_cc = mol.bonds.iter().any(|b| {
        b.bond_type == BondType::Triple
            && mol.get_atom(b.source).is_some_and(|a| a.element == "C")
            && mol.get_atom(b.target).is_some_and(|a| a.element == "C")
    });
    let has_carbonyl = mol.bonds.iter().any(|b| {
        b.bond_type == BondType::Double
            && ((mol.get_atom(b.source).is_some_and(|a| a.element == "C")
                && mol.get_atom(b.target).is_some_and(|a| a.element == "O"))
                || (mol.get_atom(b.source).is_some_and(|a| a.element == "O")
                    && mol.get_atom(b.target).is_some_and(|a| a.element == "C")))
    });

    // Simple hydrocarbon / single-group IUPAC stems
    let is_cyclic = mol.bonds.len() >= mol.atoms.len() && !mol.atoms.is_empty();
    if let Some(stem) = alkane_stem(c_count)
        && n_count == 0
        && hal_count == 0
        && !has_aromatic
    {
        let cyclo = if is_cyclic && c_count >= 3 {
            "cyclo"
        } else {
            ""
        };
        if o_count == 0 {
            let suffix = if has_triple_cc {
                "yne"
            } else if has_double_cc {
                "ene"
            } else {
                "ane"
            };
            return title_case_chemical(&format!("{}{}{}", cyclo, stem, suffix));
        } else if o_count == 1 && !has_carbonyl && !has_double_cc && !has_triple_cc {
            return title_case_chemical(&format!("{}{}anol", cyclo, stem));
        } else if o_count == 2 && has_carbonyl && !is_cyclic {
            return title_case_chemical(&format!("{}anoic acid", stem));
        }
    }

    if has_aromatic {
        if c_count == 6 && o_count == 0 && n_count == 0 && hal_count == 0 {
            return "Benzene".to_string();
        }
        return format!("Substituted Aromatic Compound ({})", formula);
    }
    if is_cyclic {
        return format!("Cyclic Organic Compound ({})", formula);
    }
    format!("Organic Structure ({})", formula)
}
