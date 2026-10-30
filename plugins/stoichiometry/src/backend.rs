use chemdraw_core::molecule::Molecule;
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashSet, VecDeque};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChemicalComponent {
    pub id: usize,
    pub role: String, // "reactant" | "reagent" | "product"
    pub formula: String,
    pub molecular_weight: f64,
    pub exact_mass: f64,
    pub mass_mg: f64,
    pub mmol: f64,
    pub equivalents: f64,
    pub is_limiting: bool,
    pub atom_count: usize,
    pub bond_count: usize,
    pub atom_ids: Vec<usize>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StoichiometryReport {
    pub components: Vec<ChemicalComponent>,
    pub limiting_reactant_id: Option<usize>,
    pub theoretical_yield_mg: f64,
    pub theoretical_yield_mmol: f64,
    pub isolated_yield_percent: f64,
    pub atom_economy_percent: f64,
    pub is_balanced: bool,
    pub reaction_equation_str: String,
}

/// Identifies connected subgraphs (molecules) and runs reaction stoichiometry calculations
pub fn analyze_stoichiometry(
    mol: &Molecule,
    limiting_scale_mg: Option<f64>,
    isolated_mg: Option<f64>,
) -> Result<StoichiometryReport, String> {
    if mol.atoms.is_empty() {
        return Ok(StoichiometryReport {
            components: Vec::new(),
            limiting_reactant_id: None,
            theoretical_yield_mg: 0.0,
            theoretical_yield_mmol: 0.0,
            isolated_yield_percent: 0.0,
            atom_economy_percent: 0.0,
            is_balanced: false,
            reaction_equation_str: "未在画布上检测到化学分子".to_string(),
        });
    }

    // 1. Find connected components using BFS
    let mut visited: HashSet<usize> = HashSet::new();
    let mut fragments: Vec<Vec<usize>> = Vec::new();

    for atom in &mol.atoms {
        if visited.contains(&atom.id) {
            continue;
        }
        let mut comp = Vec::new();
        let mut queue = VecDeque::new();
        queue.push_back(atom.id);
        visited.insert(atom.id);

        while let Some(curr) = queue.pop_front() {
            comp.push(curr);
            for bond in &mol.bonds {
                if bond.source == curr && !visited.contains(&bond.target) {
                    visited.insert(bond.target);
                    queue.push_back(bond.target);
                } else if bond.target == curr && !visited.contains(&bond.source) {
                    visited.insert(bond.source);
                    queue.push_back(bond.source);
                }
            }
        }
        fragments.push(comp);
    }

    // Sort fragments by average X coordinate (left-to-right reaction flow: Reactants -> Reagents -> Products)
    fragments.sort_by(|a, b| {
        let avg_x_a: f32 = a
            .iter()
            .filter_map(|&id| mol.get_atom(id))
            .map(|at| at.pos[0])
            .sum::<f32>()
            / a.len().max(1) as f32;
        let avg_x_b: f32 = b
            .iter()
            .filter_map(|&id| mol.get_atom(id))
            .map(|at| at.pos[0])
            .sum::<f32>()
            / b.len().max(1) as f32;
        avg_x_a.partial_cmp(&avg_x_b).unwrap_or(std::cmp::Ordering::Equal)
    });

    let default_scale = limiting_scale_mg.unwrap_or(100.0);
    let default_isolated = isolated_mg.unwrap_or(85.0);

    let num_frags = fragments.len();
    let mut components = Vec::new();

    // 2. Compute properties for each fragment
    for (idx, atom_ids) in fragments.iter().enumerate() {
        let sub_bonds: Vec<usize> = mol
            .bonds
            .iter()
            .filter(|b| atom_ids.contains(&b.source) && atom_ids.contains(&b.target))
            .map(|b| b.id)
            .collect();

        let sub_mol = mol.extract_subgraph(atom_ids, &sub_bonds);
        let formula = sub_mol.compute_formula();
        let mw = sub_mol.compute_molecular_weight();

        // Assign role based on position: single fragment is reactant/product, multiple: first is reactant, last is product, middle reagents
        let role = if num_frags == 1 {
            "reactant".to_string()
        } else if idx == 0 {
            "reactant".to_string()
        } else if idx == num_frags - 1 {
            "product".to_string()
        } else {
            "reagent".to_string()
        };

        components.push(ChemicalComponent {
            id: idx + 1,
            role,
            formula,
            molecular_weight: mw,
            exact_mass: sub_mol.compute_monoisotopic_mass(),
            mass_mg: 0.0,
            mmol: 0.0,
            equivalents: 1.0,
            is_limiting: idx == 0,
            atom_count: sub_mol.atoms.len(),
            bond_count: sub_mol.bonds.len(),
            atom_ids: atom_ids.clone(),
        });
    }

    // 3. Stoichiometry calculation with limiting reactant (first reactant)
    let limiting_idx = 0;
    let limiting_mw = components[limiting_idx].molecular_weight;
    let limiting_mmol = if limiting_mw > 0.0 {
        default_scale / limiting_mw
    } else {
        1.0
    };

    components[limiting_idx].mass_mg = default_scale;
    components[limiting_idx].mmol = limiting_mmol;
    components[limiting_idx].equivalents = 1.0;
    components[limiting_idx].is_limiting = true;

    // Fill in reagents and products
    for c in components.iter_mut().skip(1) {
        if c.role == "product" {
            c.mass_mg = default_isolated;
            c.mmol = if c.molecular_weight > 0.0 {
                default_isolated / c.molecular_weight
            } else {
                0.0
            };
            c.equivalents = if limiting_mmol > 0.0 {
                c.mmol / limiting_mmol
            } else {
                1.0
            };
        } else {
            // Reagents: assume 1.2 equivalents default
            let eq = 1.2;
            c.equivalents = eq;
            c.mmol = limiting_mmol * eq;
            c.mass_mg = c.mmol * c.molecular_weight;
        }
    }

    // 4. Yield and Atom Economy
    let product_component = components.iter().find(|c| c.role == "product").or_else(|| components.last());
    let theoretical_yield_mmol = limiting_mmol;
    let theoretical_yield_mg = if let Some(prod) = product_component {
        limiting_mmol * prod.molecular_weight
    } else {
        default_scale
    };

    let isolated_yield_percent = if theoretical_yield_mg > 0.0 {
        ((default_isolated / theoretical_yield_mg) * 100.0).clamp(0.0, 100.0)
    } else {
        0.0
    };

    // Atom Economy = MW(Product) / Sum(MW(Reactants)) * 100%
    let reactants_total_mw: f64 = components
        .iter()
        .filter(|c| c.role == "reactant" || c.role == "reagent")
        .map(|c| c.molecular_weight)
        .sum();
    let product_mw = product_component.map(|p| p.molecular_weight).unwrap_or(0.0);

    let atom_economy_percent = if reactants_total_mw > 0.0 {
        ((product_mw / reactants_total_mw) * 100.0).clamp(0.0, 100.0)
    } else {
        100.0
    };

    // Reaction equation string formatting
    let reactants_str = components
        .iter()
        .filter(|c| c.role == "reactant")
        .map(|c| c.formula.as_str())
        .collect::<Vec<_>>()
        .join(" + ");
    let reagents_str = components
        .iter()
        .filter(|c| c.role == "reagent")
        .map(|c| c.formula.as_str())
        .collect::<Vec<_>>()
        .join(", ");
    let products_str = components
        .iter()
        .filter(|c| c.role == "product")
        .map(|c| c.formula.as_str())
        .collect::<Vec<_>>()
        .join(" + ");

    let reaction_equation_str = if !reagents_str.is_empty() {
        format!("{}  ——[{}]——>  {}", reactants_str, reagents_str, products_str)
    } else if !products_str.is_empty() {
        format!("{}  ───>  {}", reactants_str, products_str)
    } else {
        reactants_str
    };

    // Mass balance check
    let mut reactants_elem_counts: BTreeMap<String, usize> = BTreeMap::new();
    let mut products_elem_counts: BTreeMap<String, usize> = BTreeMap::new();

    for c in &components {
        let is_prod = c.role == "product";
        let target_map = if is_prod {
            &mut products_elem_counts
        } else {
            &mut reactants_elem_counts
        };
        // Simple formula parser for element counts
        parse_formula_elements(&c.formula, target_map);
    }

    let is_balanced = !components.is_empty()
        && num_frags >= 2
        && reactants_elem_counts == products_elem_counts;

    Ok(StoichiometryReport {
        components,
        limiting_reactant_id: Some(1),
        theoretical_yield_mg,
        theoretical_yield_mmol,
        isolated_yield_percent,
        atom_economy_percent,
        is_balanced,
        reaction_equation_str,
    })
}

fn parse_formula_elements(formula: &str, out: &mut BTreeMap<String, usize>) {
    let mut chars = formula.chars().peekable();
    while let Some(ch) = chars.next() {
        if ch.is_ascii_uppercase() {
            let mut elem = ch.to_string();
            if let Some(&next_ch) = chars.peek() {
                if next_ch.is_ascii_lowercase() {
                    elem.push(chars.next().unwrap());
                }
            }
            let mut count_str = String::new();
            while let Some(&next_ch) = chars.peek() {
                if next_ch.is_ascii_digit() {
                    count_str.push(chars.next().unwrap());
                } else {
                    break;
                }
            }
            let count = if count_str.is_empty() {
                1
            } else {
                count_str.parse::<usize>().unwrap_or(1)
            };
            *out.entry(elem).or_insert(0) += count;
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use chemdraw_core::{BondType, Element};

    #[test]
    fn test_single_component_stoichiometry() {
        let mut mol = Molecule::new();
        let c = mol.add_atom(Element::C, [100.0, 100.0]);
        let o = mol.add_atom(Element::O, [140.0, 100.0]);
        mol.add_bond(c, o, BondType::Double);

        let report = analyze_stoichiometry(&mol, Some(100.0), Some(80.0)).expect("Stoichiometry failed");
        assert_eq!(report.components.len(), 1);
        assert_eq!(report.components[0].formula, "CH2O");
        assert!(report.theoretical_yield_mg > 0.0);
    }

    #[test]
    fn test_two_components_reaction_stoichiometry() {
        let mut mol = Molecule::new();
        // Reactant at X = 100
        let r1 = mol.add_atom(Element::C, [100.0, 100.0]);
        let r2 = mol.add_atom(Element::O, [130.0, 100.0]);
        mol.add_bond(r1, r2, BondType::Single);

        // Product at X = 300
        let p1 = mol.add_atom(Element::C, [300.0, 100.0]);
        let p2 = mol.add_atom(Element::O, [330.0, 100.0]);
        mol.add_bond(p1, p2, BondType::Double);

        let report = analyze_stoichiometry(&mol, Some(100.0), Some(85.0)).expect("Stoichiometry failed");
        assert_eq!(report.components.len(), 2);
        assert_eq!(report.components[0].role, "reactant");
        assert_eq!(report.components[1].role, "product");
        assert!(report.atom_economy_percent > 0.0);
    }
}
