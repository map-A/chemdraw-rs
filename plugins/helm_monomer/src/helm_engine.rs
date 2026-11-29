use chemdraw_bridge::{smiles_to_molecule, Molecule};

/// Standard amino acid sidechain SMILES fragments (for backbone N[C@@H](sidechain)C(=O))
const AA_SIDECHAINS: &[(&str, &str, &str)] = &[
    ("A", "ALA", "C"),                                    // Ala: -CH3
    ("R", "ARG", "CCCNC(=N)N"),                          // Arg: -(CH2)3-NH-C(=NH)NH2
    ("N", "ASN", "CC(=O)N"),                             // Asn: -CH2-CONH2
    ("D", "ASP", "CC(=O)O"),                             // Asp: -CH2-COOH
    ("C", "CYS", "CS"),                                  // Cys: -CH2-SH
    ("E", "GLU", "CCC(=O)O"),                            // Glu: -(CH2)2-COOH
    ("Q", "GLN", "CCC(=O)N"),                            // Gln: -(CH2)2-CONH2
    ("G", "GLY", ""),                                    // Gly: -H
    ("H", "HIS", "Cc1c[nH]cn1"),                         // His: -CH2-imidazole
    ("I", "ILE", "C(C)CC"),                              // Ile: -CH(CH3)CH2CH3
    ("L", "LEU", "CC(C)C"),                              // Leu: -CH2-CH(CH3)2
    ("K", "LYS", "CCCCN"),                               // Lys: -(CH2)4-NH2
    ("M", "MET", "CCSC"),                                // Met: -(CH2)2-S-CH3
    ("F", "PHE", "Cc1ccccc1"),                           // Phe: -CH2-Ph
    ("P", "PRO", "SPECIAL_PRO"),                         // Pro: cyclic pyrrolidine
    ("S", "SER", "CO"),                                  // Ser: -CH2-OH
    ("T", "THR", "C(C)O"),                               // Thr: -CH(OH)CH3
    ("W", "TRP", "Cc1c[nH]c2ccccc12"),                   // Trp: -CH2-indole
    ("Y", "TYR", "Cc1ccc(O)cc1"),                        // Tyr: -CH2-Ph-OH
    ("V", "VAL", "C(C)C"),                               // Val: -CH(CH3)2
];

fn find_sidechain(code: &str) -> Option<&'static str> {
    let upper = code.to_uppercase();
    for (one, three, sc) in AA_SIDECHAINS {
        if *one == upper || *three == upper {
            return Some(sc);
        }
    }
    None
}

/// Builds a true polymerized polypeptide molecule from amino acid residue sequence
pub fn build_peptide_molecule(residues: &[String], origin: [f32; 2]) -> Result<Molecule, String> {
    if residues.is_empty() {
        return Err("序列不能为空".to_string());
    }

    let mut smiles_parts = Vec::new();

    for (i, res) in residues.iter().enumerate() {
        let sc = find_sidechain(res).ok_or_else(|| format!("未知的多肽残基单体: {}", res))?;
        let is_last = i == residues.len() - 1;

        if sc == "SPECIAL_PRO" {
            // Proline residue
            if is_last {
                smiles_parts.push("N1CCC[C@H]1C(=O)O".to_string());
            } else {
                smiles_parts.push("N1CCC[C@H]1C(=O)".to_string());
            }
        } else if sc.is_empty() {
            // Glycine (no chiral center)
            if is_last {
                smiles_parts.push("NCC(=O)O".to_string());
            } else {
                smiles_parts.push("NCC(=O)".to_string());
            }
        } else {
            // Standard chiral amino acid
            if is_last {
                smiles_parts.push(format!("N[C@@H]({})C(=O)O", sc));
            } else {
                smiles_parts.push(format!("N[C@@H]({})C(=O)", sc));
            }
        }
    }

    // Join into complete linear polypeptide SMILES
    let peptide_smiles = smiles_parts.join("");
    smiles_to_molecule(&peptide_smiles, origin)
        .map_err(|e| format!("肽链 SMILES 解析构建失败: {}", e))
}

/// Builds a polymerized RNA/DNA oligonucleotide chain
pub fn build_nucleic_molecule(bases: &[String], is_dna: bool, origin: [f32; 2]) -> Result<Molecule, String> {
    if bases.is_empty() {
        return Err("核酸序列不能为空".to_string());
    }

    let mut smiles_parts = Vec::new();
    for (i, b) in bases.iter().enumerate() {
        let base_upper = b.to_uppercase();
        let base_smiles = match base_upper.as_str() {
            "A" | "ADE" => "n1cnc2c1ncnc2N",
            "C" | "CYT" => "n1ccc(N)nc1=O",
            "G" | "GUA" => "n1c(N)nc2c1nc(=O)[nH]c2=O",
            "T" | "THY" => "n1cc(C)c(=O)[nH]c1=O",
            "U" | "URA" => "n1ccc(=O)[nH]c1=O",
            _ => return Err(format!("未知的核酸碱基: {}", b)),
        };

        let is_last = i == bases.len() - 1;
        // Sugar: Ribose or Deoxyribose
        let sugar_part = if is_dna {
            // 2'-deoxyribose
            format!("O[C@H]1C[C@@H](O)[C@H](C{})O1", base_smiles)
        } else {
            // Ribose
            format!("O[C@H]1[C@@H](O)[C@@H](O)[C@H](C{})O1", base_smiles)
        };

        if is_last {
            smiles_parts.push(sugar_part);
        } else {
            smiles_parts.push(format!("{}OP(=O)(O)", sugar_part));
        }
    }

    let oligo_smiles = smiles_parts.join("");
    smiles_to_molecule(&oligo_smiles, origin)
        .map_err(|e| format!("核酸链 SMILES 解析构建失败: {}", e))
}

/// Parses HELM 1.0 notation into a Molecule
pub fn parse_helm_notation(helm_str: &str, origin: [f32; 2]) -> Result<Molecule, String> {
    let clean = helm_str.trim();
    if clean.is_empty() {
        return Err("HELM 表达式不能为空".to_string());
    }

    // Check if it's full HELM 1.0 format (e.g. PEPTIDE1{A.C.D}$$$$ or RNA1{...}$$$$)
    if clean.starts_with("PEPTIDE") || clean.starts_with("RNA") || clean.contains('{') {
        let first_block = clean.split('$').next().unwrap_or(clean);

        if let Some(start_brace) = first_block.find('{') {
            if let Some(end_brace) = first_block.find('}') {
                let polymer_def = &first_block[..start_brace];
                let inner = &first_block[start_brace + 1..end_brace];

                let tokens: Vec<String> = inner
                    .split('.')
                    .map(|s| s.trim().to_string())
                    .filter(|s| !s.is_empty())
                    .collect();

                if polymer_def.contains("PEPTIDE") {
                    return build_peptide_molecule(&tokens, origin);
                } else if polymer_def.contains("RNA") {
                    // Extract bases from R(A)P.R(C)P or pure base letters
                    let mut bases = Vec::new();
                    for t in tokens {
                        if t.contains('(') && t.contains(')') {
                            let b = t.split('(').nth(1).unwrap().split(')').next().unwrap();
                            bases.push(b.to_string());
                        } else {
                            bases.push(t);
                        }
                    }
                    return build_nucleic_molecule(&bases, false, origin);
                }
            }
        }
    }

    // Fallback: Check if it's hyphenated sequence: "Ala-Gly-Val" or "A-C-G-U"
    if clean.contains('-') {
        let parts: Vec<String> = clean
            .split('-')
            .map(|s| s.trim().to_string())
            .filter(|s| !s.is_empty())
            .collect();
        // Try peptide first
        if let Ok(mol) = build_peptide_molecule(&parts, origin) {
            return Ok(mol);
        }
        // Try RNA next
        return build_nucleic_molecule(&parts, false, origin);
    }

    // Fallback: Check if it's continuous single-letter sequence (e.g. "ACDEFG" or "AUCG")
    let chars: Vec<String> = clean.chars().map(|c| c.to_string()).collect();
    if let Ok(mol) = build_peptide_molecule(&chars, origin) {
        return Ok(mol);
    }

    Err(format!("无法识别的 HELM 或多聚体序列格式: {}", helm_str))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_peptide_molecule_builder() {
        let seq = vec!["Ala".to_string(), "Gly".to_string(), "Val".to_string()];
        let mol = build_peptide_molecule(&seq, [0.0f32, 0.0f32]).expect("Build peptide");
        assert!(mol.atoms.len() > 10);
        assert!(mol.bonds.len() > 10);
    }

    #[test]
    fn test_helm_notation_parsing() {
        let helm = "PEPTIDE1{A.G.V}$$$$";
        let mol = parse_helm_notation(helm, [100.0f32, 100.0f32]).expect("Parse HELM notation");
        assert!(mol.atoms.len() > 10);
    }
}
