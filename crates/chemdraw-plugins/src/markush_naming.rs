use chemdraw_algorithms::smiles_to_molecule;
use chemdraw_codecs::{XcdxFormatKind, export_xcdx_to_bytes, import_bytes_to_xcdx};
use chemdraw_render::render_xcdx_document_to_svg;
use chemdraw_xcdx::{Molecule, XcdxDocument};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RGroupInputDto {
    pub label: String,
    pub substituents: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct RLogicRuleDto {
    pub r_group: String,
    pub occurrence: String,
    pub rest_h: bool,
    pub if_then: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarkushEnumeratedItemDto {
    pub index: usize,
    pub smiles: String,
    pub formula: String,
    pub molecular_weight: f64,
    pub labels_summary: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarkushLibraryDto {
    pub items: Vec<MarkushEnumeratedItemDto>,
    pub sdf_content: String,
}

/// Enumerates a Markush scaffold without R-Logic filters.
pub fn enumerate_markush_library(
    scaffold_smiles: &str,
    r_groups: &[RGroupInputDto],
) -> MarkushLibraryDto {
    enumerate_markush_with_r_logic(scaffold_smiles, r_groups, &[])
}

/// Combinatorially enumerates a Markush scaffold while enforcing patent R-Logic constraints
/// (`rest_h`, `occurrence`, and conditional `IF R1 [!= H] [THEN R2 != H]` rules) and builds V2000 SDF.
pub fn enumerate_markush_with_r_logic(
    scaffold_smiles: &str,
    r_groups: &[RGroupInputDto],
    r_logic_rules: &[RLogicRuleDto],
) -> MarkushLibraryDto {
    let rules_by_group: HashMap<String, &RLogicRuleDto> = r_logic_rules
        .iter()
        .map(|r| (r.r_group.trim().to_ascii_uppercase(), r))
        .collect();

    let mut active_groups: Vec<(String, Vec<String>)> = Vec::new();
    for g in r_groups {
        let lbl = g.label.trim().to_string();
        if lbl.is_empty() {
            continue;
        }
        let mut subs: Vec<String> = g
            .substituents
            .iter()
            .map(|s| s.trim().to_string())
            .filter(|s| !s.is_empty())
            .collect();

        if let Some(rule) = rules_by_group.get(&lbl.to_ascii_uppercase()) {
            let occ = rule.occurrence.trim();
            // Occurrence "0" forces H only; "0, 1" or rest_h ensures H is permitted; ">0" / "1" without rest_h strips H
            if occ == "0" {
                subs = vec!["H".to_string()];
            } else {
                let allows_zero = occ.split(',').any(|p| p.trim() == "0") || rule.rest_h;
                if allows_zero && !subs.iter().any(|s| s.eq_ignore_ascii_case("H")) {
                    subs.insert(0, "H".to_string());
                } else if !rule.rest_h && (occ == "1" || occ == ">0") {
                    let non_h: Vec<String> = subs
                        .iter()
                        .filter(|s| !s.eq_ignore_ascii_case("H"))
                        .cloned()
                        .collect();
                    if !non_h.is_empty() {
                        subs = non_h;
                    }
                }
            }
        }

        if !subs.is_empty() {
            active_groups.push((lbl, subs));
        }
    }

    let mut combinations: Vec<Vec<(String, String)>> = vec![Vec::new()];
    for (lbl, subs) in &active_groups {
        let mut next = Vec::new();
        for existing in &combinations {
            for sub in subs {
                if next.len() >= 128 {
                    break;
                }
                let mut row = existing.clone();
                row.push((lbl.clone(), sub.clone()));
                next.push(row);
            }
        }
        combinations = next;
    }

    let base = if scaffold_smiles.trim().is_empty() {
        "c1ccc([R1])cc1"
    } else {
        scaffold_smiles.trim()
    };

    let mut items = Vec::new();
    let mut sdf_blocks = Vec::new();

    for combo in combinations {
        if !passes_r_logic_conditions(&combo, r_logic_rules) {
            continue;
        }

        let mut smi = base.to_string();
        let mut summary_parts = Vec::with_capacity(combo.len());
        for (lbl, sub) in &combo {
            let bracketed = format!("[{}]", lbl);
            let paren_bracketed = format!("([{}])", lbl);
            let is_h = sub.eq_ignore_ascii_case("H");
            if is_h && smi.contains(&paren_bracketed) {
                smi = smi.replace(&paren_bracketed, "");
            } else {
                let repl = if is_h { "" } else { sub.as_str() };
                if smi.contains(&bracketed) {
                    smi = smi.replace(&bracketed, repl);
                } else if smi.contains(lbl.as_str()) {
                    smi = smi.replace(lbl.as_str(), repl);
                } else if !repl.is_empty() {
                    smi.push_str(repl);
                }
            }
            summary_parts.push(format!("{}={}", lbl, sub));
        }

        let mol = smiles_to_molecule(&smi, [200.0, 200.0]).unwrap_or_default();
        let formula = mol.compute_formula();
        let mw = mol.compute_molecular_weight();
        let summary = summary_parts.join(", ");
        let item_idx = items.len() + 1;
        let mol_title = format!("Markush_{:03}", item_idx);

        let mut sub_xdoc = XcdxDocument::new_blank();
        sub_xdoc.document.title = mol_title.clone();
        if !mol.atoms.is_empty() {
            sub_xdoc.insert_isolated_fragment(mol);
        }
        let mol_block = export_xcdx_to_bytes(&sub_xdoc, XcdxFormatKind::MolfileV2000)
            .ok()
            .and_then(|bytes| String::from_utf8(bytes).ok())
            .unwrap_or_else(|| {
                format!(
                    "{}\n  ChemDraw-RS\n\n  0  0  0  0  0  0            999 V2000\nM  END",
                    mol_title
                )
            });

        sdf_blocks.push(format!(
            "{}\n>  <ID>\n{}\n\n>  <SMILES>\n{}\n\n>  <R_GROUPS>\n{}\n\n$$$$",
            mol_block.trim_end(),
            mol_title,
            smi,
            summary
        ));

        items.push(MarkushEnumeratedItemDto {
            index: item_idx,
            smiles: smi,
            formula,
            molecular_weight: mw,
            labels_summary: summary,
        });
    }

    MarkushLibraryDto {
        items,
        sdf_content: sdf_blocks.join("\n"),
    }
}

fn passes_r_logic_conditions(combo: &[(String, String)], rules: &[RLogicRuleDto]) -> bool {
    if rules.is_empty() {
        return true;
    }
    let val_map: HashMap<String, &str> = combo
        .iter()
        .map(|(k, v)| (k.to_ascii_uppercase(), v.as_str()))
        .collect();

    for rule in rules {
        let cond = rule.if_then.trim().to_ascii_uppercase();
        if cond.is_empty() {
            continue;
        }
        // ChemDraw R-Logic shorthand: On row `R2`, `IF R1` (or `IF R1 THEN R2`) means:
        // If `R2` is non-H (present), `R1` must also be non-H (or vice versa for `IF R1 THEN R2`).
        let stripped = cond.strip_prefix("IF ").unwrap_or(&cond).trim();
        if let Some((ant, cons)) = stripped.split_once("THEN") {
            let ant_key = ant.trim();
            let cons_key = cons.trim();
            let ant_non_h = val_map
                .get(ant_key)
                .is_some_and(|v| !v.eq_ignore_ascii_case("H"));
            let cons_non_h = val_map
                .get(cons_key)
                .is_some_and(|v| !v.eq_ignore_ascii_case("H"));
            if ant_non_h && !cons_non_h {
                return false;
            }
        } else {
            // Row-level `IF R1` on row `rule.r_group`: `rule.r_group` can only be substituted if `R1` is substituted
            let target_group = rule.r_group.trim().to_ascii_uppercase();
            let dep_group = stripped;
            let self_non_h = val_map
                .get(&target_group)
                .is_some_and(|v| !v.eq_ignore_ascii_case("H"));
            if let Some(dep_val) = val_map.get(dep_group) {
                let dep_non_h = !dep_val.eq_ignore_ascii_case("H");
                if self_non_h && !dep_non_h {
                    return false;
                }
            }
        }
    }
    true
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ResolvedChemicalDto {
    pub query: String,
    pub matched_name: String,
    pub smiles: String,
    pub formula: String,
    pub molecular_weight: f64,
    pub molecule: Molecule,
}

pub(crate) const BUILTIN_CHEMICAL_NAMES: &[(&str, &str, &str)] = &[
    ("aspirin", "阿司匹林", "CC(=O)Oc1ccccc1C(=O)O"),
    (
        "acetylsalicylic acid",
        "乙酰水杨酸",
        "CC(=O)Oc1ccccc1C(=O)O",
    ),
    ("acetaminophen", "对乙酰氨基酚", "CC(=O)Nc1ccc(O)cc1"),
    ("paracetamol", "扑热息痛", "CC(=O)Nc1ccc(O)cc1"),
    ("ibuprofen", "布洛芬", "CC(C)Cc1ccc(C(C)C(=O)O)cc1"),
    ("caffeine", "咖啡因", "Cn1cnc2c1c(=O)n(C)c(=O)n2C"),
    ("benzene", "苯", "c1ccccc1"),
    ("toluene", "甲苯", "Cc1ccccc1"),
    ("phenol", "苯酚", "Oc1ccccc1"),
    ("aniline", "苯胺", "Nc1ccccc1"),
    ("benzoic acid", "苯甲酸", "OC(=O)c1ccccc1"),
    ("benzaldehyde", "苯甲醛", "O=Cc1ccccc1"),
    ("pyridine", "吡啶", "c1ccncc1"),
    ("indole", "吲哚", "c1ccc2[nH]ccc2c1"),
    ("quinoline", "喹啉", "c1ccc2ncccc2c1"),
    ("furan", "呋喃", "c1ccoc1"),
    ("thiophene", "噻吩", "c1ccsc1"),
    ("naphthalene", "萘", "c1ccc2ccccc2c1"),
    ("anthracene", "蒽", "c1ccc2cc3ccccc3cc2c1"),
    ("ethanol", "乙醇", "CCO"),
    ("methanol", "甲醇", "CO"),
    ("acetic acid", "乙酸", "CC(=O)O"),
    ("acetone", "丙酮", "CC(=O)C"),
    ("dmso", "二甲基亚砜", "CS(=O)C"),
    ("dmf", "N,N-二甲基甲酰胺", "CN(C)C=O"),
    ("thf", "四氢呋喃", "C1CCOC1"),
    ("vanillin", "香兰素", "COc1cc(C=O)ccc1O"),
    (
        "glucose",
        "葡萄糖",
        "OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O",
    ),
    (
        "cholesterol",
        "胆固醇",
        "CC(C)CCCC(C)C1CCC2C1(CCC3C2CC=C4C3(CCC(C4)O)C)C",
    ),
    ("dopamine", "多巴胺", "NCCc1ccc(O)c(O)c1"),
    ("serotonin", "血清素", "NCCc1c[nH]c2ccc(O)cc12"),
    ("adrenaline", "肾上腺素", "CNC[C@H](O)c1ccc(O)c(O)c1"),
    (
        "penicillin g",
        "青霉素 G",
        "CC1(C)S[C@@H]2[C@H](NC(=O)Cc3ccccc3)C(=O)N2[C@H]1C(=O)O",
    ),
];

/// Resolves an English/Chinese chemical name, user nickname, or SMILES string into a `Molecule`.
pub fn resolve_chemical_identifier(
    query: &str,
    custom_nicknames: &[(String, String)],
) -> Result<ResolvedChemicalDto, String> {
    let trimmed = query.trim();
    if trimmed.is_empty() {
        return Err("Empty chemical identifier".to_string());
    }
    let lower = trimmed.to_lowercase();

    for (en, zh, smi) in BUILTIN_CHEMICAL_NAMES {
        if lower == *en || trimmed == *zh {
            let mol = smiles_to_molecule(smi, [320.0, 240.0]).map_err(|e| e.to_string())?;
            return Ok(ResolvedChemicalDto {
                query: trimmed.to_string(),
                matched_name: (*en).to_string(),
                smiles: (*smi).to_string(),
                formula: mol.compute_formula(),
                molecular_weight: mol.compute_molecular_weight(),
                molecule: mol,
            });
        }
    }

    for (abbr, smi) in custom_nicknames {
        if abbr.eq_ignore_ascii_case(trimmed) {
            let mol = smiles_to_molecule(smi, [320.0, 240.0]).map_err(|e| e.to_string())?;
            return Ok(ResolvedChemicalDto {
                query: trimmed.to_string(),
                matched_name: abbr.clone(),
                smiles: smi.clone(),
                formula: mol.compute_formula(),
                molecular_weight: mol.compute_molecular_weight(),
                molecule: mol,
            });
        }
    }

    let mol = smiles_to_molecule(trimmed, [320.0, 240.0])
        .map_err(|e| format!("Unrecognized IUPAC name or SMILES '{}': {}", trimmed, e))?;
    Ok(ResolvedChemicalDto {
        query: trimmed.to_string(),
        matched_name: trimmed.to_string(),
        smiles: trimmed.to_string(),
        formula: mol.compute_formula(),
        molecular_weight: mol.compute_molecular_weight(),
        molecule: mol,
    })
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ClipboardPreviewDto {
    pub detected_format: String,
    pub valid: bool,
    pub atom_count: usize,
    pub bond_count: usize,
    pub formula: String,
    pub molecular_weight: f64,
    pub preview_svg: Option<String>,
}

/// Inspects clipboard text (XCDX JSON, Molfile V2000/V3000, CDXML, or SMILES) natively via `XcdxDocument`
/// and renders a live vector SVG preview directly from `&XcdxDocument`.
pub fn preview_clipboard_content(text: &str) -> ClipboardPreviewDto {
    let trimmed = text.trim();
    if trimmed.is_empty() {
        return ClipboardPreviewDto {
            detected_format: "Empty".to_string(),
            valid: false,
            atom_count: 0,
            bond_count: 0,
            formula: String::new(),
            molecular_weight: 0.0,
            preview_svg: None,
        };
    }

    let hint = if trimmed.contains("<CDXML") {
        Some(XcdxFormatKind::Cdxml)
    } else if trimmed.contains("V2000") || trimmed.contains("V3000") || trimmed.contains("M  END") {
        Some(XcdxFormatKind::MolfileV2000)
    } else if trimmed.starts_with('{') && trimmed.contains("\"fragments\"") {
        Some(XcdxFormatKind::Json)
    } else if !trimmed.contains(char::is_whitespace) && trimmed.len() <= 512 {
        Some(XcdxFormatKind::Smiles)
    } else {
        None
    };

    if hint == Some(XcdxFormatKind::Smiles)
        && let Ok(mol) = smiles_to_molecule(trimmed, [180.0, 140.0])
        && !mol.atoms.is_empty()
    {
        let mut xdoc = chemdraw_xcdx::XcdxDocument::new_blank();
        let atom_count = mol.atoms.len();
        let bond_count = mol.bonds.len();
        let formula = mol.compute_formula();
        let molecular_weight = mol.compute_molecular_weight();
        xdoc.insert_isolated_fragment(mol);
        let svg = render_xcdx_document_to_svg(&xdoc, true);
        return ClipboardPreviewDto {
            detected_format: XcdxFormatKind::Smiles.display_name().to_string(),
            valid: true,
            atom_count,
            bond_count,
            formula,
            molecular_weight,
            preview_svg: Some(svg),
        };
    }

    if let Some(fmt_hint) = hint
        && let Ok((xdoc, fmt)) = import_bytes_to_xcdx(trimmed.as_bytes(), Some(fmt_hint), None)
    {
        let atom_count = xdoc.topology.total_atom_count();
        let bond_count = xdoc.topology.total_bond_count();
        let has_graphics = !xdoc.graphics.nodes.is_empty() || !xdoc.graphics.text_boxes.is_empty();
        if atom_count > 0 || has_graphics {
            let merged = crate::extract_target_molecule(&xdoc, None);
            let svg = render_xcdx_document_to_svg(&xdoc, true);
            return ClipboardPreviewDto {
                detected_format: fmt.display_name().to_string(),
                valid: true,
                atom_count,
                bond_count,
                formula: merged.compute_formula(),
                molecular_weight: merged.compute_molecular_weight(),
                preview_svg: Some(svg),
            };
        }
    }

    ClipboardPreviewDto {
        detected_format: "PlainText".to_string(),
        valid: false,
        atom_count: 0,
        bond_count: 0,
        formula: String::new(),
        molecular_weight: 0.0,
        preview_svg: None,
    }
}
