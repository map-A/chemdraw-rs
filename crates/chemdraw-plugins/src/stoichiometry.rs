use chemdraw_xcdx::{GraphicEntity, Molecule, XcdxDocument};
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

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ReactionNumberLabel {
    pub fragment_id: usize,
    pub label: String,
    pub pos: [f32; 2],
    pub role: String,
}

/// Native `XcdxDocument` reaction stoichiometry analyzer.
/// Uses `xdoc.topology.fragments` directly and classifies each fragment relative to any drawn
/// `GraphicEntity::Arrow` (left -> reactant, over/under shaft -> reagent, right -> product).
pub fn analyze_stoichiometry_on_xcdx(
    xdoc: &XcdxDocument,
    limiting_scale_mg: Option<f64>,
    isolated_mg: Option<f64>,
) -> Result<StoichiometryReport, String> {
    if xdoc.topology.fragments.is_empty() {
        return Ok(empty_stoichiometry_report());
    }

    // Locate primary reaction arrow (widest horizontal span) if present
    let primary_arrow: Option<([f32; 2], [f32; 2])> = xdoc
        .graphics
        .nodes
        .iter()
        .filter_map(|n| match &n.entity {
            GraphicEntity::Arrow { start, end, .. } => Some((*start, *end)),
            _ => None,
        })
        .max_by(|a, b| {
            let len_a = (a.1[0] - a.0[0]).hypot(a.1[1] - a.0[1]);
            let len_b = (b.1[0] - b.0[0]).hypot(b.1[1] - b.0[1]);
            len_a
                .partial_cmp(&len_b)
                .unwrap_or(std::cmp::Ordering::Equal)
        });

    struct FragEntry {
        mol: Molecule,
        atom_ids: Vec<usize>,
        center: [f32; 2],
        bbox: [f32; 4],
    }

    let mut entries: Vec<FragEntry> = xdoc
        .topology
        .fragments
        .iter()
        .filter(|f| !f.molecule.atoms.is_empty())
        .map(|f| {
            let mut min_x = f32::INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            let mut sx = 0.0f32;
            let mut sy = 0.0f32;
            let mut atom_ids = Vec::with_capacity(f.molecule.atoms.len());
            for a in &f.molecule.atoms {
                min_x = min_x.min(a.pos[0]);
                min_y = min_y.min(a.pos[1]);
                max_x = max_x.max(a.pos[0]);
                max_y = max_y.max(a.pos[1]);
                sx += a.pos[0];
                sy += a.pos[1];
                atom_ids.push(a.id);
            }
            let n = f.molecule.atoms.len() as f32;
            FragEntry {
                mol: f.molecule.clone(),
                atom_ids,
                center: [sx / n, sy / n],
                bbox: [min_x, min_y, max_x, max_y],
            }
        })
        .collect();

    if entries.is_empty() {
        return Ok(empty_stoichiometry_report());
    }

    entries.sort_by(|a, b| {
        a.center[0]
            .partial_cmp(&b.center[0])
            .unwrap_or(std::cmp::Ordering::Equal)
    });

    let num_frags = entries.len();
    let mut components = Vec::with_capacity(num_frags);

    for (idx, entry) in entries.iter().enumerate() {
        let role = if let Some((start, end)) = primary_arrow {
            let arrow_min_x = start[0].min(end[0]);
            let arrow_max_x = start[0].max(end[0]);
            let arrow_mid_y = (start[1] + end[1]) * 0.5;
            let cx = entry.center[0];
            let cy = entry.center[1];
            if cx >= arrow_min_x - 8.0
                && cx <= arrow_max_x + 8.0
                && (cy - arrow_mid_y).abs() < 110.0
            {
                "reagent".to_string()
            } else if entry.bbox[2] <= arrow_max_x && cx < (arrow_min_x + arrow_max_x) * 0.5 {
                "reactant".to_string()
            } else {
                "product".to_string()
            }
        } else if num_frags == 1 || idx == 0 {
            "reactant".to_string()
        } else if idx == num_frags - 1 {
            "product".to_string()
        } else {
            "reagent".to_string()
        };

        components.push(ChemicalComponent {
            id: idx + 1,
            role,
            formula: entry.mol.compute_formula(),
            molecular_weight: entry.mol.compute_molecular_weight(),
            exact_mass: entry.mol.compute_monoisotopic_mass(),
            mass_mg: 0.0,
            mmol: 0.0,
            equivalents: 1.0,
            is_limiting: false,
            atom_count: entry.mol.atoms.len(),
            bond_count: entry.mol.bonds.len(),
            atom_ids: entry.atom_ids.clone(),
        });
    }

    finalize_stoichiometry_report(components, limiting_scale_mg, isolated_mg)
}

/// Molecule-level entry point preserved for standalone callers and tests.
pub fn analyze_stoichiometry(
    mol: &Molecule,
    limiting_scale_mg: Option<f64>,
    isolated_mg: Option<f64>,
) -> Result<StoichiometryReport, String> {
    if mol.atoms.is_empty() {
        return Ok(empty_stoichiometry_report());
    }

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
        avg_x_a
            .partial_cmp(&avg_x_b)
            .unwrap_or(std::cmp::Ordering::Equal)
    });

    let num_frags = fragments.len();
    let mut components = Vec::with_capacity(num_frags);

    for (idx, atom_ids) in fragments.iter().enumerate() {
        let sub_bonds: Vec<usize> = mol
            .bonds
            .iter()
            .filter(|b| atom_ids.contains(&b.source) && atom_ids.contains(&b.target))
            .map(|b| b.id)
            .collect();
        let sub_mol = mol.extract_subgraph(atom_ids, &sub_bonds);
        let role = if num_frags == 1 || idx == 0 {
            "reactant".to_string()
        } else if idx == num_frags - 1 {
            "product".to_string()
        } else {
            "reagent".to_string()
        };

        components.push(ChemicalComponent {
            id: idx + 1,
            role,
            formula: sub_mol.compute_formula(),
            molecular_weight: sub_mol.compute_molecular_weight(),
            exact_mass: sub_mol.compute_monoisotopic_mass(),
            mass_mg: 0.0,
            mmol: 0.0,
            equivalents: 1.0,
            is_limiting: false,
            atom_count: sub_mol.atoms.len(),
            bond_count: sub_mol.bonds.len(),
            atom_ids: atom_ids.clone(),
        });
    }

    finalize_stoichiometry_report(components, limiting_scale_mg, isolated_mg)
}

/// Computes sequential compound number positions (`1`, `2`, `3`...) below reactants and products.
pub fn compute_reaction_number_labels(xdoc: &XcdxDocument) -> Vec<ReactionNumberLabel> {
    let Ok(report) = analyze_stoichiometry_on_xcdx(xdoc, None, None) else {
        return Vec::new();
    };
    let mut labels = Vec::new();
    let mut seq = 1usize;

    for comp in &report.components {
        if comp.role == "reagent" && report.components.len() > 2 {
            continue;
        }
        let atom_set: HashSet<usize> = comp.atom_ids.iter().copied().collect();
        let mut min_x = f32::INFINITY;
        let mut max_x = f32::NEG_INFINITY;
        let mut max_y = f32::NEG_INFINITY;
        let mut frag_id = 0usize;

        for frag in &xdoc.topology.fragments {
            for a in &frag.molecule.atoms {
                if atom_set.contains(&a.id) {
                    frag_id = frag.fragment_id;
                    min_x = min_x.min(a.pos[0]);
                    max_x = max_x.max(a.pos[0]);
                    max_y = max_y.max(a.pos[1]);
                }
            }
        }

        if min_x.is_finite() && max_y.is_finite() {
            labels.push(ReactionNumberLabel {
                fragment_id: frag_id,
                label: format!("{}", seq),
                pos: [(min_x + max_x) * 0.5, max_y + 24.0],
                role: comp.role.clone(),
            });
            seq += 1;
        }
    }

    labels
}

/// Computes reaction atom-to-atom mapping pairs `(atom_id, map_index)` matching heavy atoms
/// between reactant fragments and product fragments by element & local bond degree signature.
pub fn compute_reaction_atom_mapping(xdoc: &XcdxDocument) -> Vec<(usize, usize)> {
    let Ok(report) = analyze_stoichiometry_on_xcdx(xdoc, None, None) else {
        return Vec::new();
    };

    let reactant_atom_set: HashSet<usize> = report
        .components
        .iter()
        .filter(|c| c.role == "reactant")
        .flat_map(|c| c.atom_ids.iter().copied())
        .collect();
    let product_atom_set: HashSet<usize> = report
        .components
        .iter()
        .filter(|c| c.role == "product")
        .flat_map(|c| c.atom_ids.iter().copied())
        .collect();

    if reactant_atom_set.is_empty() || product_atom_set.is_empty() {
        return Vec::new();
    }

    // Prefer RDKit Maximum Common Substructure (`rdFMCS.FindMCS`) atom-to-atom mapping when available
    if crate::rdkit_engine::find_embedded_python_path().is_some() {
        let mut r_mols = Vec::new();
        let mut p_mols = Vec::new();
        for frag in &xdoc.topology.fragments {
            if frag.molecule.atoms.is_empty() {
                continue;
            }
            let first_id = frag.molecule.atoms[0].id;
            if reactant_atom_set.contains(&first_id) {
                r_mols.push(frag.molecule.clone());
            } else if product_atom_set.contains(&first_id) {
                p_mols.push(frag.molecule.clone());
            }
        }
        if let Some(mcs_pairs) = crate::rdkit_engine::rdkit_map_reaction_mcs(&r_mols, &p_mols)
            && !mcs_pairs.is_empty()
        {
            return mcs_pairs;
        }
    }

    #[derive(Clone)]
    struct AtomSig {
        id: usize,
        element: String,
        degree: usize,
    }

    let mut reactants = Vec::new();
    let mut products = Vec::new();

    for frag in &xdoc.topology.fragments {
        for atom in &frag.molecule.atoms {
            if atom.element == "H" {
                continue;
            }
            let degree = frag
                .molecule
                .bonds
                .iter()
                .filter(|b| b.contains_atom(atom.id))
                .count();
            let sig = AtomSig {
                id: atom.id,
                element: atom.element.clone(),
                degree,
            };
            if reactant_atom_set.contains(&atom.id) {
                reactants.push(sig);
            } else if product_atom_set.contains(&atom.id) {
                products.push(sig);
            }
        }
    }

    let mut used_products = HashSet::new();
    let mut mapping = Vec::new();
    let mut next_map_num = 1usize;

    for r in &reactants {
        let best = products
            .iter()
            .filter(|p| !used_products.contains(&p.id) && p.element == r.element)
            .min_by_key(|p| p.degree.abs_diff(r.degree));
        if let Some(prod) = best {
            used_products.insert(prod.id);
            mapping.push((r.id, next_map_num));
            mapping.push((prod.id, next_map_num));
            next_map_num += 1;
        }
    }

    mapping
}

fn empty_stoichiometry_report() -> StoichiometryReport {
    StoichiometryReport {
        components: Vec::new(),
        limiting_reactant_id: None,
        theoretical_yield_mg: 0.0,
        theoretical_yield_mmol: 0.0,
        isolated_yield_percent: 0.0,
        atom_economy_percent: 0.0,
        is_balanced: false,
        reaction_equation_str: "No chemical structure on canvas".to_string(),
    }
}

fn finalize_stoichiometry_report(
    mut components: Vec<ChemicalComponent>,
    limiting_scale_mg: Option<f64>,
    isolated_mg: Option<f64>,
) -> Result<StoichiometryReport, String> {
    if components.is_empty() {
        return Ok(empty_stoichiometry_report());
    }

    let default_scale = limiting_scale_mg.unwrap_or(100.0);
    let default_isolated = isolated_mg.unwrap_or(85.0);
    let num_frags = components.len();

    let limiting_idx = components
        .iter()
        .position(|c| c.role == "reactant")
        .unwrap_or(0);
    let limiting_mw = components[limiting_idx].molecular_weight;
    let limiting_mmol = if limiting_mw > 0.0 {
        default_scale / limiting_mw
    } else {
        1.0
    };
    let limiting_id = components[limiting_idx].id;

    for (i, c) in components.iter_mut().enumerate() {
        if i == limiting_idx {
            c.mass_mg = default_scale;
            c.mmol = limiting_mmol;
            c.equivalents = 1.0;
            c.is_limiting = true;
        } else if c.role == "product" {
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
        } else if c.role == "reactant" {
            c.equivalents = 1.0;
            c.mmol = limiting_mmol;
            c.mass_mg = c.mmol * c.molecular_weight;
        } else {
            let eq = 1.2;
            c.equivalents = eq;
            c.mmol = limiting_mmol * eq;
            c.mass_mg = c.mmol * c.molecular_weight;
        }
    }

    let product_component = components
        .iter()
        .find(|c| c.role == "product")
        .or_else(|| components.last());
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

    let reaction_equation_str = if !reagents_str.is_empty() && !products_str.is_empty() {
        format!(
            "{}  ──[{}]──>  {}",
            reactants_str, reagents_str, products_str
        )
    } else if !products_str.is_empty() {
        format!("{}  ───>  {}", reactants_str, products_str)
    } else {
        reactants_str
    };

    let mut reactants_elem_counts: BTreeMap<String, usize> = BTreeMap::new();
    let mut products_elem_counts: BTreeMap<String, usize> = BTreeMap::new();
    for c in &components {
        let target_map = if c.role == "product" {
            &mut products_elem_counts
        } else {
            &mut reactants_elem_counts
        };
        parse_formula_elements(&c.formula, target_map);
    }

    let is_balanced = !components.is_empty()
        && num_frags >= 2
        && !products_elem_counts.is_empty()
        && reactants_elem_counts == products_elem_counts;

    Ok(StoichiometryReport {
        components,
        limiting_reactant_id: Some(limiting_id),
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
            if let Some(&next_ch) = chars.peek()
                && next_ch.is_ascii_lowercase()
            {
                if let Some(low) = chars.next() {
                    elem.push(low);
                }
            }
            let mut count_str = String::new();
            while let Some(&next_ch) = chars.peek() {
                if next_ch.is_ascii_digit() {
                    if let Some(d) = chars.next() {
                        count_str.push(d);
                    }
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
