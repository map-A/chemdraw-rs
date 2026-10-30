use chemdraw_core::element::Element;
use chemdraw_core::molecule::Molecule;
use std::collections::BTreeMap;

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChemicalPropertyReport {
    pub formula: String,
    pub molecular_weight: f64,
    pub exact_mass: f64,
    pub elemental_analysis: Vec<(String, f64)>,
    pub valence_warnings: Vec<(usize, String)>,
}

/// Calculate high-precision molecular properties and elemental analysis
pub fn analyze_structure(mol: &Molecule) -> ChemicalPropertyReport {
    let formula = mol.compute_formula();
    let mw = mol.compute_molecular_weight();

    // High precision monoisotopic mass calculation
    let mut exact_mass = 0.0;
    let mut elem_counts: BTreeMap<&'static str, usize> = BTreeMap::new();
    let mut total_implicit_h = 0;

    let valence_map = mol.compute_valence_map();
    let mut warnings = Vec::new();

    for atom in &mol.atoms {
        let sym = atom.element.symbol();
        *elem_counts.entry(sym).or_insert(0) += 1;
        exact_mass += atom.element.monoisotopic_mass();

        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        if mol.is_valence_exceeded_cached(atom, val) {
            warnings.push((
                atom.id,
                format!("原子 #{}: {} 元素当前占用价态 {}，超过其标称标准价态 {}", atom.id, sym, val, atom.element.standard_valence()),
            ));
        }

        let imp_h = mol.implicit_hydrogens_cached(atom, val);
        total_implicit_h += imp_h as usize;
    }

    if total_implicit_h > 0 {
        *elem_counts.entry("H").or_insert(0) += total_implicit_h;
        exact_mass += (total_implicit_h as f64) * Element::H.monoisotopic_mass();
    }

    // Elemental Analysis mass percentages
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
        molecular_weight: mw,
        exact_mass,
        elemental_analysis,
        valence_warnings: warnings,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_structure_analysis() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::O, [45.0, 0.0]);
        mol.add_bond(a1, a2, chemdraw_core::BondType::Single);

        let report = analyze_structure(&mol);
        assert_eq!(report.formula, "CH4O"); // Methanol
        assert!((report.exact_mass - 32.026).abs() < 0.01);
        assert_eq!(report.valence_warnings.len(), 0);
    }
}
