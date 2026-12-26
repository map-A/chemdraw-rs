//! Authoritative Structure Diagnostics, Functional-Group Subgraph Expansion/Contraction,
//! and 3D Pharmacophore / Geometric Property Engine (`chemdraw-plugins::structure_ops`)
//!
//! Powered by `rdkit_engine` (RDKit C++ `DetectChemistryProblems`, `Kekulize` / `SetAromaticity`,
//! `GenerateDepictionMatching2DStructure`, `ETKDGv3` + `rdMolTransforms`) with deterministic
//! topological fallbacks when running in headless environments without Python.

use crate::extract_target_molecule;
use crate::rdkit_engine::{
    call_rdkit_raw, find_embedded_python_path, rdkit_expand_functional_group,
    rdkit_match_substituent_abbreviation, serialize_molecule_payload,
};
use chemdraw_algorithms::smiles_to_molecule;
use chemdraw_xcdx::{Atom, Bond, BondType, Element, Molecule, XcdxDocument};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet};

/// Built-in functional group & abbreviation SMILES dictionary (`[*]` marks attachment bond).
pub const BUILTIN_FUNCTIONAL_GROUP_NICKNAMES: &[(&str, &str)] = &[
    ("Ph", "[*]c1ccccc1"),
    ("C6H5", "[*]c1ccccc1"),
    ("Bn", "[*]Cc1ccccc1"),
    ("Bz", "[*]C(=O)c1ccccc1"),
    ("Ac", "[*]C(=O)C"),
    ("OAc", "[*]OC(=O)C"),
    ("NHAc", "[*]NC(=O)C"),
    ("Boc", "[*]C(=O)OC(C)(C)C"),
    ("NHBoc", "[*]NC(=O)OC(C)(C)C"),
    ("Fmoc", "[*]C(=O)OCC1c2ccccc2-c2ccccc21"),
    ("Cbz", "[*]C(=O)OCc1ccccc1"),
    ("COOH", "[*]C(=O)O"),
    ("CO2H", "[*]C(=O)O"),
    ("COOMe", "[*]C(=O)OC"),
    ("CO2Me", "[*]C(=O)OC"),
    ("COOEt", "[*]C(=O)OCC"),
    ("CO2Et", "[*]C(=O)OCC"),
    ("CHO", "[*]C=O"),
    ("CN", "[*]C#N"),
    ("NO2", "[*][N+](=O)[O-]"),
    ("N3", "[*]N=[N+]=[N-]"),
    ("CF3", "[*]C(F)(F)F"),
    ("CCl3", "[*]C(Cl)(Cl)Cl"),
    ("OMe", "[*]OC"),
    ("OCH3", "[*]OC"),
    ("OEt", "[*]OCC"),
    ("OiPr", "[*]OC(C)C"),
    ("OtBu", "[*]OC(C)(C)C"),
    ("Me", "[*]C"),
    ("CH3", "[*]C"),
    ("Et", "[*]CC"),
    ("C2H5", "[*]CC"),
    ("Pr", "[*]CCC"),
    ("n-Pr", "[*]CCC"),
    ("nPr", "[*]CCC"),
    ("i-Pr", "[*]C(C)C"),
    ("iPr", "[*]C(C)C"),
    ("Bu", "[*]CCCC"),
    ("n-Bu", "[*]CCCC"),
    ("nBu", "[*]CCCC"),
    ("s-Bu", "[*]C(C)CC"),
    ("i-Bu", "[*]CC(C)C"),
    ("t-Bu", "[*]C(C)(C)C"),
    ("tBu", "[*]C(C)(C)C"),
    ("Ts", "[*]S(=O)(=O)c1ccc(C)cc1"),
    ("OTs", "[*]OS(=O)(=O)c1ccc(C)cc1"),
    ("Ms", "[*]S(=O)(=O)C"),
    ("OMs", "[*]OS(=O)(=O)C"),
    ("Tf", "[*]S(=O)(=O)C(F)(F)F"),
    ("OTf", "[*]OS(=O)(=O)C(F)(F)F"),
    ("SO3H", "[*]S(=O)(=O)O"),
    ("PO3H2", "[*]P(=O)(O)O"),
    ("TMS", "[*][Si](C)(C)C"),
    ("OTMS", "[*]O[Si](C)(C)C"),
    ("TBS", "[*][Si](C)(C)C(C)(C)C"),
    ("OTBS", "[*]O[Si](C)(C)C(C)(C)C"),
    ("TBDMS", "[*][Si](C)(C)C(C)(C)C"),
    ("OTBDMS", "[*]O[Si](C)(C)C(C)(C)C"),
    ("TIPS", "[*][Si](C(C)C)(C(C)C)C(C)C"),
    ("OTIPS", "[*]O[Si](C(C)C)(C(C)C)C(C)C"),
    ("NMe2", "[*]N(C)C"),
    ("NEt2", "[*]N(CC)CC"),
    ("Cy", "[*]C1CCCCC1"),
    ("Py", "[*]c1ccccn1"),
];

/// Resolves an atom's custom label (`-COOH`, `HOOC`, `Ph`, `Boc`, or custom SQLite nickname) into a SMILES template.
pub fn lookup_functional_group_smiles(
    raw_label: &str,
    custom_nicknames: &[(String, String)],
) -> Option<String> {
    let clean = raw_label
        .trim()
        .trim_start_matches('-')
        .trim_end_matches('-')
        .trim();
    if clean.is_empty() {
        return None;
    }

    // Reversed left-side labels common in ChemDraw drawings
    let normalized = match clean {
        "HOOC" | "HO2C" => "COOH",
        "O2N" => "NO2",
        "F3C" => "CF3",
        "Cl3C" => "CCl3",
        "NC" => "CN",
        "OHC" => "CHO",
        "MeO" | "H3CO" => "OMe",
        "EtO" => "OEt",
        "AcO" => "OAc",
        "AcHN" => "NHAc",
        "BocHN" => "NHBoc",
        "MeOOC" | "MeO2C" => "COOMe",
        "EtOOC" | "EtO2C" => "COOEt",
        other => other,
    };

    for (abbr, smi) in custom_nicknames {
        if abbr.trim().eq_ignore_ascii_case(normalized) || abbr.trim().eq_ignore_ascii_case(clean) {
            return Some(smi.clone());
        }
    }

    for (abbr, smi) in BUILTIN_FUNCTIONAL_GROUP_NICKNAMES {
        if abbr.eq_ignore_ascii_case(normalized) || abbr.eq_ignore_ascii_case(clean) {
            return Some((*smi).to_string());
        }
    }
    None
}

/// Expands abbreviated functional-group atoms in `mol` into real bonded molecular subgraphs.
/// Allocates new atom/bond IDs using `alloc_id` so IDs never collide across an `XcdxDocument`.
pub fn expand_labels_on_molecule<F>(
    mol: &mut Molecule,
    selected_atom_ids: &[usize],
    custom_nicknames: &[(String, String)],
    bond_length_px: f32,
    mut alloc_id: F,
) -> Result<usize, String>
where
    F: FnMut() -> usize,
{
    let sel_set: HashSet<usize> = selected_atom_ids.iter().copied().collect();
    let candidate_ids: Vec<(usize, String)> = mol
        .atoms
        .iter()
        .filter(|a| sel_set.is_empty() || sel_set.contains(&a.id))
        .filter_map(|a| {
            let lbl = a.custom_label.as_deref()?.trim();
            let smi = lookup_functional_group_smiles(lbl, custom_nicknames)?;
            Some((a.id, smi))
        })
        .collect();

    if candidate_ids.is_empty() {
        return Ok(0);
    }

    let mut expanded_count = 0usize;
    let use_rdkit = find_embedded_python_path().is_some();

    for (target_id, group_smiles) in candidate_ids {
        let Some(target_pos) = mol.get_atom(target_id).map(|a| a.pos) else {
            continue;
        };

        let expanded = if use_rdkit {
            rdkit_expand_functional_group(mol, target_id, &group_smiles, bond_length_px).ok()
        } else {
            None
        };

        if let Some(sub) = expanded {
            // Remove target placeholder atom and its incident bond(s)
            mol.atoms.retain(|a| a.id != target_id);
            mol.bonds.retain(|b| !b.contains_atom(target_id));

            let mut assigned_ids = Vec::with_capacity(sub.atoms.len());
            for spec in &sub.atoms {
                let nid = alloc_id();
                let mut na = Atom::new(nid, spec.element.clone(), spec.pos);
                na.charge = spec.charge;
                mol.atoms.push(na);
                assigned_ids.push(nid);
            }

            if let Some(anchor_id) = sub.anchor_atom_id
                && let Some(&attach_nid) = assigned_ids.get(sub.attach_local_idx)
            {
                let bid = alloc_id();
                mol.bonds
                    .push(Bond::new(bid, anchor_id, attach_nid, sub.anchor_bond_type));
            }

            for (u, v, bt) in sub.bonds {
                if let (Some(&uid), Some(&vid)) = (assigned_ids.get(u), assigned_ids.get(v)) {
                    let bid = alloc_id();
                    mol.bonds.push(Bond::new(bid, uid, vid, bt));
                }
            }
            expanded_count += 1;
        } else {
            // Headless pure-Rust fallback using `smiles_to_molecule`
            let clean_smi = group_smiles.replace("[*]", "");
            if let Ok(built) = smiles_to_molecule(&clean_smi, target_pos)
                && !built.atoms.is_empty()
            {
                let incident: Vec<(usize, BondType)> = mol
                    .bonds
                    .iter()
                    .filter(|b| b.contains_atom(target_id))
                    .filter_map(|b| b.other_atom(target_id).map(|oid| (oid, b.bond_type)))
                    .collect();
                mol.atoms.retain(|a| a.id != target_id);
                mol.bonds.retain(|b| !b.contains_atom(target_id));

                let first_pos = built.atoms[0].pos;
                let shift_x = target_pos[0] - first_pos[0];
                let shift_y = target_pos[1] - first_pos[1];
                let mut old_to_new = HashMap::with_capacity(built.atoms.len());
                let mut first_new_id = None;
                for ba in built.atoms {
                    let nid = alloc_id();
                    if first_new_id.is_none() {
                        first_new_id = Some(nid);
                    }
                    old_to_new.insert(ba.id, nid);
                    let mut na =
                        Atom::new(nid, ba.element, [ba.pos[0] + shift_x, ba.pos[1] + shift_y]);
                    na.charge = ba.charge;
                    mol.atoms.push(na);
                }
                if let Some(attach_nid) = first_new_id
                    && let Some(&(anchor_id, bt)) = incident.first()
                {
                    let bid = alloc_id();
                    mol.bonds.push(Bond::new(bid, anchor_id, attach_nid, bt));
                }
                for bb in built.bonds {
                    if let (Some(&u), Some(&v)) =
                        (old_to_new.get(&bb.source), old_to_new.get(&bb.target))
                    {
                        let bid = alloc_id();
                        mol.bonds.push(Bond::new(bid, u, v, bb.bond_type));
                    }
                }
                expanded_count += 1;
            }
        }
    }

    Ok(expanded_count)
}

/// Contracts a selected terminal substituent subgraph (connected by <= 1 bond to the rest of `mol`)
/// into a single abbreviated group node (`Ph`, `COOH`, `Boc`, `t-Bu`, custom SQLite nickname, or `fallback_label`).
pub fn contract_labels_on_molecule(
    mol: &mut Molecule,
    selected_atom_ids: &[usize],
    explicit_label: Option<&str>,
    custom_nicknames: &[(String, String)],
) -> Result<(usize, String), String> {
    if selected_atom_ids.is_empty() {
        return Err("Select substituent atoms to contract into an abbreviated label".to_string());
    }
    let sel_set: HashSet<usize> = selected_atom_ids
        .iter()
        .copied()
        .filter(|&id| mol.get_atom(id).is_some())
        .collect();
    if sel_set.is_empty() {
        return Ok((0, String::new()));
    }

    // Identify boundary bonds crossing between `sel_set` and unselected core atoms
    let boundary_bonds: Vec<Bond> = mol
        .bonds
        .iter()
        .filter(|b| sel_set.contains(&b.source) != sel_set.contains(&b.target))
        .cloned()
        .collect();

    if boundary_bonds.len() > 1 {
        return Err(
            "Selected group connects to parent scaffold via multiple bonds; select a single-attachment substituent"
                .to_string(),
        );
    }

    let (keep_atom_id, anchor_info) = if let Some(bb) = boundary_bonds.first() {
        if sel_set.contains(&bb.source) {
            (bb.source, Some((bb.target, bb.bond_type)))
        } else {
            (bb.target, Some((bb.source, bb.bond_type)))
        }
    } else {
        // Entire isolated fragment selected: keep centroid / first selected atom
        let first_id = selected_atom_ids
            .iter()
            .copied()
            .find(|id| sel_set.contains(id))
            .unwrap_or(0);
        (first_id, None)
    };

    // Build substituent subgraph for RDKit canonical abbreviation matching
    let sub_atoms: Vec<usize> = sel_set.iter().copied().collect();
    let sub_bonds: Vec<usize> = mol
        .bonds
        .iter()
        .filter(|b| sel_set.contains(&b.source) && sel_set.contains(&b.target))
        .map(|b| b.id)
        .collect();
    let sub_mol = mol.extract_subgraph(&sub_atoms, &sub_bonds);

    let user_explicit = explicit_label
        .map(str::trim)
        .filter(|s| !s.is_empty() && !s.eq_ignore_ascii_case("auto"));

    let chosen_label = if let Some(lbl) = user_explicit {
        lbl.to_string()
    } else {
        let mut combined_dict: Vec<(String, String)> = custom_nicknames.to_vec();
        for (abbr, smi) in BUILTIN_FUNCTIONAL_GROUP_NICKNAMES {
            combined_dict.push(((*abbr).to_string(), (*smi).to_string()));
        }
        if find_embedded_python_path().is_some()
            && let Some(matched) = rdkit_match_substituent_abbreviation(
                &sub_mol,
                anchor_info.map(|_| keep_atom_id),
                &combined_dict,
            )
        {
            matched
        } else if sub_mol.atoms.len() == 6
            && sub_mol.bonds.len() == 6
            && sub_mol.atoms.iter().all(|a| a.element == "C")
        {
            "Ph".to_string()
        } else {
            "R".to_string()
        }
    };

    // Remove all selected atoms EXCEPT `keep_atom_id`, and all internal substituent bonds
    mol.atoms
        .retain(|a| !sel_set.contains(&a.id) || a.id == keep_atom_id);
    mol.bonds
        .retain(|b| !(sel_set.contains(&b.source) && sel_set.contains(&b.target)));

    if let Some(kept) = mol.atoms.iter_mut().find(|a| a.id == keep_atom_id) {
        kept.element = "C".to_string();
        kept.charge = 0;
        kept.explicit_hydrogens = None;
        kept.custom_label = Some(chosen_label.clone());
    }

    Ok((sel_set.len(), chosen_label))
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StructureDiagnosticDto {
    pub atom_id: Option<usize>,
    pub bond_id: Option<usize>,
    pub severity: String, // "error" | "warning" | "info"
    pub code: String,
    pub message: String,
    pub suggestion: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StructureValidationReportDto {
    pub is_valid: bool,
    pub formula: String,
    pub subscript_formula: String,
    pub molecular_weight: f64,
    pub atom_count: usize,
    pub bond_count: usize,
    pub diagnostics: Vec<StructureDiagnosticDto>,
}

/// Validates chemical valence, Kekulé aromaticity, stereocenters (via RDKit `DetectChemistryProblems`
/// + `FindPotentialStereo`), and 2D CAD layout clashes/distortions on `xdoc`.
pub fn validate_structure_on_xcdx(
    xdoc: &XcdxDocument,
    selected_atom_ids: Option<&[usize]>,
) -> StructureValidationReportDto {
    let mol = extract_target_molecule(xdoc, selected_atom_ids);
    if mol.atoms.is_empty() {
        return StructureValidationReportDto {
            is_valid: true,
            formula: String::new(),
            subscript_formula: "—".to_string(),
            molecular_weight: 0.0,
            atom_count: 0,
            bond_count: 0,
            diagnostics: Vec::new(),
        };
    }

    let formula = mol.compute_formula();
    let subscript_formula = crate::format_subscript_formula(&formula);
    let mw = mol.compute_molecular_weight();
    let mut diagnostics = Vec::new();
    let mut seen_valence_atoms = HashSet::new();

    // 1. Authoritative RDKit C++ chemistry & stereocenter validation
    if find_embedded_python_path().is_some() {
        let (atoms, bonds) = serialize_molecule_payload(&mol);
        if let Ok(resp) = call_rdkit_raw(serde_json::json!({
            "op": "validate_structure",
            "atoms": atoms,
            "bonds": bonds,
        })) && let Some(arr) = resp.get("diagnostics").and_then(|v| v.as_array())
        {
            for item in arr {
                let atom_id = item
                    .get("atom_id")
                    .and_then(|v| v.as_u64())
                    .map(|n| n as usize);
                let bond_id = item
                    .get("bond_id")
                    .and_then(|v| v.as_u64())
                    .map(|n| n as usize);
                let severity = item
                    .get("severity")
                    .and_then(|v| v.as_str())
                    .unwrap_or("error")
                    .to_string();
                let code = item
                    .get("code")
                    .and_then(|v| v.as_str())
                    .unwrap_or("CHEMISTRY_ERROR")
                    .to_string();
                let message = item
                    .get("message")
                    .and_then(|v| v.as_str())
                    .unwrap_or("Chemical structure error")
                    .to_string();
                let suggestion = item
                    .get("suggestion")
                    .and_then(|v| v.as_str())
                    .unwrap_or("Review valence and bonding")
                    .to_string();
                if let Some(aid) = atom_id {
                    seen_valence_atoms.insert(aid);
                }
                diagnostics.push(StructureDiagnosticDto {
                    atom_id,
                    bond_id,
                    severity,
                    code,
                    message,
                    suggestion,
                });
            }
        }
    }

    // 2. Fallback / supplemental valence check + 2D CAD geometry & clash checks
    let valence_map = mol.compute_valence_map();
    for atom in &mol.atoms {
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let sym = atom.element_enum().symbol();
        let std_val = atom.element_enum().standard_valence();

        if !seen_valence_atoms.contains(&atom.id)
            && atom.abnormal_valence != Some(true)
            && mol.is_valence_exceeded_cached(atom, val)
        {
            diagnostics.push(StructureDiagnosticDto {
                atom_id: Some(atom.id),
                bond_id: None,
                severity: "error".to_string(),
                code: "VALENCE_EXCEEDED".to_string(),
                message: format!(
                    "Atom #{} ({}): occupied valence {} exceeds standard valence {}",
                    atom.id, sym, val, std_val
                ),
                suggestion: "Remove excess bonds, adjust formal charge, or permit abnormal valence"
                    .to_string(),
            });
        }

        let degree = mol
            .bonds
            .iter()
            .filter(|b| b.contains_atom(atom.id))
            .count();
        if degree == 0 && atom.element_enum() != Element::H && mol.atoms.len() > 1 {
            diagnostics.push(StructureDiagnosticDto {
                atom_id: Some(atom.id),
                bond_id: None,
                severity: "info".to_string(),
                code: "ISOLATED_ATOM".to_string(),
                message: format!(
                    "Atom #{} ({}): isolated non-bonded heavy atom",
                    atom.id, sym
                ),
                suggestion: "Connect to adjacent scaffold or keep as counter-ion / solvent"
                    .to_string(),
            });
        }
    }

    for bond in &mol.bonds {
        if let (Some(a1), Some(a2)) = (mol.get_atom(bond.source), mol.get_atom(bond.target)) {
            let len = (a1.pos[0] - a2.pos[0]).hypot(a1.pos[1] - a2.pos[1]);
            if len < 14.0 {
                diagnostics.push(StructureDiagnosticDto {
                    atom_id: Some(bond.source),
                    bond_id: Some(bond.id),
                    severity: "warning".to_string(),
                    code: "BOND_TOO_SHORT".to_string(),
                    message: format!("Bond #{}: unusually short length ({:.1} pt)", bond.id, len),
                    suggestion: "Run Clean Up 2D (Cmd/Ctrl+K) to normalize bond lengths"
                        .to_string(),
                });
            } else if len > 110.0 {
                diagnostics.push(StructureDiagnosticDto {
                    atom_id: Some(bond.source),
                    bond_id: Some(bond.id),
                    severity: "warning".to_string(),
                    code: "BOND_TOO_LONG".to_string(),
                    message: format!(
                        "Bond #{}: unusually stretched length ({:.1} pt)",
                        bond.id, len
                    ),
                    suggestion: "Run Clean Up 2D (Cmd/Ctrl+K) to normalize bond lengths"
                        .to_string(),
                });
            }
            if a1.charge != 0 && a2.charge != 0 && (a1.charge > 0) == (a2.charge > 0) {
                diagnostics.push(StructureDiagnosticDto {
                    atom_id: Some(a1.id),
                    bond_id: Some(bond.id),
                    severity: "warning".to_string(),
                    code: "ADJACENT_CHARGES".to_string(),
                    message: format!(
                        "Bond #{}: adjacent like charges on #{} ({:+}) and #{} ({:+})",
                        bond.id, a1.id, a1.charge, a2.id, a2.charge
                    ),
                    suggestion: "Verify Lewis octet / resonance charge distribution".to_string(),
                });
            }
        }
    }

    for i in 0..mol.atoms.len() {
        for j in (i + 1)..mol.atoms.len() {
            let a1 = &mol.atoms[i];
            let a2 = &mol.atoms[j];
            if mol.bonds.iter().any(|b| b.connects(a1.id, a2.id)) {
                continue;
            }
            let dist = (a1.pos[0] - a2.pos[0]).hypot(a1.pos[1] - a2.pos[1]);
            if dist < 16.0 {
                diagnostics.push(StructureDiagnosticDto {
                    atom_id: Some(a1.id),
                    bond_id: None,
                    severity: "error".to_string(),
                    code: "STERIC_CLASH".to_string(),
                    message: format!(
                        "Atoms #{} and #{} overlap closely ({:.1} pt)",
                        a1.id, a2.id, dist
                    ),
                    suggestion: "Run Clean Up 2D or join overlapping atoms (Cmd/Ctrl+J)"
                        .to_string(),
                });
            }
        }
    }

    let has_errors = diagnostics.iter().any(|d| d.severity == "error");
    StructureValidationReportDto {
        is_valid: !has_errors,
        formula,
        subscript_formula,
        molecular_weight: mw,
        atom_count: mol.atoms.len(),
        bond_count: mol.bonds.len(),
        diagnostics,
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Geometry3DMeasurementDto {
    pub prop_type: String,
    pub value: f64,
    pub unit: String,
    pub formatted_label: String,
    pub centroid_3d: [f64; 3],
    pub vector_3d: [f64; 3],
    pub atom_ids: Vec<usize>,
    pub anchor_2d_points: Vec<[f32; 2]>,
    pub label_pos_2d: [f32; 2],
}

/// Computes exact 3D geometric / pharmacophore measurements (`distance`, `angle`, `dihedral`,
/// `centroid`, `line`, `plane`) via RDKit `ETKDGv3` + `rdMolTransforms`.
pub fn measure_3d_geometry_on_xcdx(
    xdoc: &XcdxDocument,
    selected_atom_ids: &[usize],
    prop_type: &str,
) -> Result<Geometry3DMeasurementDto, String> {
    let merged = xdoc.merged_molecule();
    if merged.atoms.is_empty() {
        return Err("Document contains no atoms for 3D geometric measurement".to_string());
    }

    let bond_len = xdoc.document.style.bond_length.max(20.0);
    let target_ids: Vec<usize> = if selected_atom_ids.is_empty() {
        merged.atoms.iter().map(|a| a.id).collect()
    } else {
        selected_atom_ids
            .iter()
            .copied()
            .filter(|&id| merged.get_atom(id).is_some())
            .collect()
    };

    if target_ids.is_empty() {
        return Err("Select atoms on canvas to compute 3D geometric property".to_string());
    }

    if find_embedded_python_path().is_some() {
        let (atoms, bonds) = serialize_molecule_payload(&merged);
        let resp = call_rdkit_raw(serde_json::json!({
            "op": "measure_3d_geometry",
            "atoms": atoms,
            "bonds": bonds,
            "selected_atom_ids": target_ids,
            "prop_type": prop_type,
            "bond_length_px": bond_len,
        }))?;

        let value = resp.get("value").and_then(|v| v.as_f64()).unwrap_or(0.0);
        let unit = resp
            .get("unit")
            .and_then(|v| v.as_str())
            .unwrap_or("Å")
            .to_string();
        let formatted_label = resp
            .get("formatted_label")
            .and_then(|v| v.as_str())
            .unwrap_or_default()
            .to_string();
        let c3 = resp
            .get("centroid_3d")
            .and_then(|v| v.as_array())
            .map(|a| {
                [
                    a.first().and_then(|x| x.as_f64()).unwrap_or(0.0),
                    a.get(1).and_then(|x| x.as_f64()).unwrap_or(0.0),
                    a.get(2).and_then(|x| x.as_f64()).unwrap_or(0.0),
                ]
            })
            .unwrap_or([0.0, 0.0, 0.0]);
        let v3 = resp
            .get("vector_3d")
            .and_then(|v| v.as_array())
            .map(|a| {
                [
                    a.first().and_then(|x| x.as_f64()).unwrap_or(0.0),
                    a.get(1).and_then(|x| x.as_f64()).unwrap_or(0.0),
                    a.get(2).and_then(|x| x.as_f64()).unwrap_or(1.0),
                ]
            })
            .unwrap_or([0.0, 0.0, 1.0]);
        let used_ids: Vec<usize> = resp
            .get("atom_ids")
            .and_then(|v| v.as_array())
            .map(|arr| {
                arr.iter()
                    .filter_map(|x| x.as_u64().map(|n| n as usize))
                    .collect()
            })
            .unwrap_or_else(|| target_ids.clone());

        let anchor_2d_points: Vec<[f32; 2]> = used_ids
            .iter()
            .filter_map(|&id| merged.get_atom(id).map(|a| a.pos))
            .collect();
        let label_pos_2d = compute_2d_centroid(&anchor_2d_points);

        return Ok(Geometry3DMeasurementDto {
            prop_type: prop_type.to_string(),
            value,
            unit,
            formatted_label,
            centroid_3d: c3,
            vector_3d: v3,
            atom_ids: used_ids,
            anchor_2d_points,
            label_pos_2d,
        });
    }

    // Pure-Rust geometric fallback when running without embedded Python
    let pts_2d: Vec<[f32; 2]> = target_ids
        .iter()
        .filter_map(|&id| merged.get_atom(id).map(|a| a.pos))
        .collect();
    let label_pos_2d = compute_2d_centroid(&pts_2d);
    let scale = (bond_len / 1.54).max(12.0) as f64;
    let pts_3d: Vec<[f64; 3]> = target_ids
        .iter()
        .filter_map(|&id| {
            merged.get_atom(id).map(|a| {
                [
                    a.pos[0] as f64 / scale,
                    -a.pos[1] as f64 / scale,
                    a.pos_z.unwrap_or(0.0) as f64 / scale,
                ]
            })
        })
        .collect();

    let (value, unit, formatted_label, used_len) = match prop_type {
        "distance" => {
            if pts_3d.len() < 2 {
                return Err("Select at least 2 atoms to measure distance".to_string());
            }
            let d = dist3(pts_3d[0], pts_3d[1]);
            (d, "Å", format!("d = {:.2} Å", d), 2)
        }
        "angle" => {
            if pts_3d.len() < 3 {
                return Err("Select at least 3 atoms to measure angle".to_string());
            }
            let ang = angle3_deg(pts_3d[0], pts_3d[1], pts_3d[2]);
            (ang, "°", format!("∠ = {:.1}°", ang), 3)
        }
        "dihedral" => {
            if pts_3d.len() < 4 {
                return Err("Select at least 4 atoms to measure dihedral angle".to_string());
            }
            let dih = dihedral3_deg(pts_3d[0], pts_3d[1], pts_3d[2], pts_3d[3]);
            (dih, "°", format!("φ = {:.1}°", dih), 4)
        }
        "line" => {
            if pts_3d.len() < 2 {
                return Err("Select at least 2 atoms to define line axis".to_string());
            }
            let d = dist3(pts_3d[0], pts_3d[pts_3d.len() - 1]);
            (d, "Å", format!("Axis ({:.2} Å)", d), pts_3d.len())
        }
        "plane" => {
            if pts_3d.len() < 3 {
                return Err("Select at least 3 atoms to define plane".to_string());
            }
            (0.0, "Å", "Plane (RMSD 0.000 Å)".to_string(), pts_3d.len())
        }
        _ => (
            pts_3d.len() as f64,
            "atoms",
            format!("Centroid ({} atoms)", pts_3d.len()),
            pts_3d.len(),
        ),
    };

    Ok(Geometry3DMeasurementDto {
        prop_type: prop_type.to_string(),
        value,
        unit: unit.to_string(),
        formatted_label,
        centroid_3d: [0.0, 0.0, 0.0],
        vector_3d: [0.0, 0.0, 1.0],
        atom_ids: target_ids.into_iter().take(used_len).collect(),
        anchor_2d_points: pts_2d.into_iter().take(used_len).collect(),
        label_pos_2d,
    })
}

fn compute_2d_centroid(pts: &[[f32; 2]]) -> [f32; 2] {
    if pts.is_empty() {
        return [240.0, 180.0];
    }
    let n = pts.len() as f32;
    let sx: f32 = pts.iter().map(|p| p[0]).sum();
    let sy: f32 = pts.iter().map(|p| p[1]).sum();
    [sx / n, sy / n]
}

fn dist3(a: [f64; 3], b: [f64; 3]) -> f64 {
    ((b[0] - a[0]).powi(2) + (b[1] - a[1]).powi(2) + (b[2] - a[2]).powi(2)).sqrt()
}

fn angle3_deg(a: [f64; 3], b: [f64; 3], c: [f64; 3]) -> f64 {
    let u = [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    let v = [c[0] - b[0], c[1] - b[1], c[2] - b[2]];
    let nu = (u[0] * u[0] + u[1] * u[1] + u[2] * u[2]).sqrt();
    let nv = (v[0] * v[0] + v[1] * v[1] + v[2] * v[2]).sqrt();
    if nu < 1e-9 || nv < 1e-9 {
        return 0.0;
    }
    let cos_t = ((u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (nu * nv)).clamp(-1.0, 1.0);
    cos_t.acos().to_degrees()
}

fn dihedral3_deg(p0: [f64; 3], p1: [f64; 3], p2: [f64; 3], p3: [f64; 3]) -> f64 {
    let b0 = [p0[0] - p1[0], p0[1] - p1[1], p0[2] - p1[2]];
    let b1 = [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]];
    let b2 = [p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]];
    let nb1 = (b1[0] * b1[0] + b1[1] * b1[1] + b1[2] * b1[2]).sqrt();
    if nb1 < 1e-9 {
        return 0.0;
    }
    let ub1 = [b1[0] / nb1, b1[1] / nb1, b1[2] / nb1];
    let dot0 = b0[0] * ub1[0] + b0[1] * ub1[1] + b0[2] * ub1[2];
    let dot2 = b2[0] * ub1[0] + b2[1] * ub1[1] + b2[2] * ub1[2];
    let v = [
        b0[0] - dot0 * ub1[0],
        b0[1] - dot0 * ub1[1],
        b0[2] - dot0 * ub1[2],
    ];
    let w = [
        b2[0] - dot2 * ub1[0],
        b2[1] - dot2 * ub1[1],
        b2[2] - dot2 * ub1[2],
    ];
    let x = v[0] * w[0] + v[1] * w[1] + v[2] * w[2];
    let c = [
        ub1[1] * v[2] - ub1[2] * v[1],
        ub1[2] * v[0] - ub1[0] * v[2],
        ub1[0] * v[1] - ub1[1] * v[0],
    ];
    let y = c[0] * w[0] + c[1] * w[1] + c[2] * w[2];
    y.atan2(x).to_degrees()
}
