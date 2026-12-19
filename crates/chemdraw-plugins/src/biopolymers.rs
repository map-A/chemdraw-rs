use chemdraw_algorithms::smiles_to_molecule;
use chemdraw_xcdx::Molecule;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BioSequenceStatsDto {
    pub clean_sequence: String,
    pub length: usize,
    pub molecular_weight: f64,
    pub isoelectric_point: f64,
    pub extinction_280: u32,
    pub helm_notation: String,
}

const AA_SIDECHAINS: &[(&str, &str, &str)] = &[
    ("A", "ALA", "C"),
    ("R", "ARG", "CCCNC(=N)N"),
    ("N", "ASN", "CC(=O)N"),
    ("D", "ASP", "CC(=O)O"),
    ("C", "CYS", "CS"),
    ("E", "GLU", "CCC(=O)O"),
    ("Q", "GLN", "CCC(=O)N"),
    ("G", "GLY", ""),
    ("H", "HIS", "Cc1c[nH]cn1"),
    ("I", "ILE", "C(C)CC"),
    ("L", "LEU", "CC(C)C"),
    ("K", "LYS", "CCCCN"),
    ("M", "MET", "CCSC"),
    ("F", "PHE", "Cc1ccccc1"),
    ("P", "PRO", "SPECIAL_PRO"),
    ("S", "SER", "CO"),
    ("T", "THR", "C(C)O"),
    ("W", "TRP", "Cc1c[nH]c2ccccc12"),
    ("Y", "TYR", "Cc1ccc(O)cc1"),
    ("V", "VAL", "C(C)C"),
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

/// Computes polypeptide sequence physical-chemical metrics (MW, pI, ε280, HELM).
pub fn analyze_biopolymer_sequence(sequence: &str) -> BioSequenceStatsDto {
    let clean: String = sequence
        .chars()
        .filter(|c| c.is_ascii_alphabetic())
        .map(|c| c.to_ascii_uppercase())
        .collect();

    if clean.is_empty() {
        return BioSequenceStatsDto {
            clean_sequence: String::new(),
            length: 0,
            molecular_weight: 0.0,
            isoelectric_point: 7.0,
            extinction_280: 0,
            helm_notation: String::new(),
        };
    }

    let mut mw = 18.01528f64;
    let mut num_w = 0u32;
    let mut num_y = 0u32;
    let mut num_c = 0u32;
    let mut pos_res = 0i32;
    let mut neg_res = 0i32;
    let mut valid_chars = Vec::new();

    for ch in clean.chars() {
        let res_mw = match ch {
            'A' => Some(71.08),
            'R' => {
                pos_res += 1;
                Some(156.19)
            }
            'N' => Some(114.10),
            'D' => {
                neg_res += 1;
                Some(115.09)
            }
            'C' => {
                num_c += 1;
                Some(103.14)
            }
            'E' => {
                neg_res += 1;
                Some(129.12)
            }
            'Q' => Some(128.13),
            'G' => Some(57.05),
            'H' => {
                pos_res += 1;
                Some(137.14)
            }
            'I' | 'L' => Some(113.16),
            'K' => {
                pos_res += 1;
                Some(128.17)
            }
            'M' => Some(131.20),
            'F' => Some(147.18),
            'P' => Some(97.12),
            'S' => Some(87.08),
            'T' => Some(101.11),
            'W' => {
                num_w += 1;
                Some(186.21)
            }
            'Y' => {
                num_y += 1;
                Some(163.18)
            }
            'V' => Some(99.13),
            _ => None,
        };
        if let Some(w) = res_mw {
            mw += w;
            valid_chars.push(ch.to_string());
        }
    }

    let pi = (6.0 + ((pos_res - neg_res) as f64) * 0.45).clamp(2.5, 11.8);
    let ext_280 = num_w * 5500 + num_y * 1490 + (num_c / 2) * 125;
    let helm_notation = if valid_chars.is_empty() {
        String::new()
    } else {
        format!("PEPTIDE1{{{}}}$$$$", valid_chars.join("."))
    };

    BioSequenceStatsDto {
        length: valid_chars.len(),
        clean_sequence: valid_chars.join(""),
        molecular_weight: mw,
        isoelectric_point: pi,
        extinction_280: ext_280,
        helm_notation,
    }
}

/// Builds a polymerized polypeptide molecule from an amino acid residue sequence.
pub fn build_peptide_molecule(residues: &[String], origin: [f32; 2]) -> Result<Molecule, String> {
    if residues.is_empty() {
        return Err("Polypeptide sequence cannot be empty".to_string());
    }

    let mut smiles_parts = Vec::with_capacity(residues.len());
    for (i, res) in residues.iter().enumerate() {
        let sc = find_sidechain(res)
            .ok_or_else(|| format!("Unknown amino acid residue monomer: {}", res))?;
        let is_last = i + 1 == residues.len();

        if sc == "SPECIAL_PRO" {
            if is_last {
                smiles_parts.push("N1CCC[C@H]1C(=O)O".to_string());
            } else {
                smiles_parts.push("N1CCC[C@H]1C(=O)".to_string());
            }
        } else if sc.is_empty() {
            if is_last {
                smiles_parts.push("NCC(=O)O".to_string());
            } else {
                smiles_parts.push("NCC(=O)".to_string());
            }
        } else if is_last {
            smiles_parts.push(format!("N[C@@H]({})C(=O)O", sc));
        } else {
            smiles_parts.push(format!("N[C@@H]({})C(=O)", sc));
        }
    }

    let peptide_smiles = smiles_parts.join("");
    smiles_to_molecule(&peptide_smiles, origin)
        .map_err(|e| format!("Failed to construct polypeptide graph: {}", e))
}

/// Builds a polymerized RNA/DNA oligonucleotide chain.
pub fn build_nucleic_molecule(
    bases: &[String],
    is_dna: bool,
    origin: [f32; 2],
) -> Result<Molecule, String> {
    if bases.is_empty() {
        return Err("Nucleic acid sequence cannot be empty".to_string());
    }

    let mut smiles_parts = Vec::with_capacity(bases.len());
    for (i, b) in bases.iter().enumerate() {
        let base_upper = b.to_uppercase();
        let base_smiles = match base_upper.as_str() {
            "A" | "ADE" => "n1cnc2c1ncnc2N",
            "C" | "CYT" => "n1ccc(N)nc1=O",
            "G" | "GUA" => "n1c(N)nc2c1nc(=O)[nH]c2=O",
            "T" | "THY" => "n1cc(C)c(=O)[nH]c1=O",
            "U" | "URA" => "n1ccc(=O)[nH]c1=O",
            _ => return Err(format!("Unknown nucleic base: {}", b)),
        };

        let is_last = i + 1 == bases.len();
        let sugar_part = if is_dna {
            format!("O[C@H]1C[C@@H](O)[C@H](C{})O1", base_smiles)
        } else {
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
        .map_err(|e| format!("Failed to construct nucleic acid graph: {}", e))
}

/// Parses HELM 1.0 notation (`PEPTIDE1{A.C.D}$$$$`, `RNA1{R(A)P.R(C)P}$$$$`, `DNA1{...}`) into a `Molecule`.
pub fn parse_helm_notation(helm_str: &str, origin: [f32; 2]) -> Result<Molecule, String> {
    let clean = helm_str.trim();
    if clean.is_empty() {
        return Err("HELM expression cannot be empty".to_string());
    }

    if clean.starts_with("PEPTIDE")
        || clean.starts_with("RNA")
        || clean.starts_with("DNA")
        || clean.contains('{')
    {
        let first_block = clean.split('$').next().unwrap_or(clean);
        if let Some(start_brace) = first_block.find('{')
            && let Some(end_brace) = first_block.find('}')
            && end_brace > start_brace
        {
            let polymer_def = first_block[..start_brace].to_ascii_uppercase();
            let inner = &first_block[start_brace + 1..end_brace];
            let tokens: Vec<String> = inner
                .split('.')
                .map(|s| s.trim().to_string())
                .filter(|s| !s.is_empty())
                .collect();

            if polymer_def.contains("PEPTIDE") {
                return build_peptide_molecule(&tokens, origin);
            } else if polymer_def.contains("RNA") || polymer_def.contains("DNA") {
                let is_dna = polymer_def.contains("DNA");
                let mut bases = Vec::with_capacity(tokens.len());
                for token in tokens {
                    if let Some(lp) = token.find('(')
                        && let Some(rp) = token[lp + 1..].find(')')
                    {
                        bases.push(token[lp + 1..lp + 1 + rp].to_string());
                    } else {
                        bases.push(token);
                    }
                }
                return build_nucleic_molecule(&bases, is_dna, origin);
            }
        }
    }

    if clean.contains('-') {
        let parts: Vec<String> = clean
            .split('-')
            .map(|s| s.trim().to_string())
            .filter(|s| !s.is_empty())
            .collect();
        if let Ok(mol) = build_peptide_molecule(&parts, origin) {
            return Ok(mol);
        }
        return build_nucleic_molecule(&parts, false, origin);
    }

    let chars: Vec<String> = clean.chars().map(|c| c.to_string()).collect();
    if let Ok(mol) = build_peptide_molecule(&chars, origin) {
        return Ok(mol);
    }
    Err(format!(
        "Unrecognized HELM or biopolymer sequence: {}",
        helm_str
    ))
}

#[derive(Debug, Clone)]
pub enum BiopolymerClipboardResolution {
    Resolved {
        molecule: Molecule,
        detected_kind: String,
    },
    Ambiguous {
        clean_sequence: String,
        suggested_type: String,
    },
}

fn extract_fasta_header_and_body(input: &str) -> (Option<String>, String) {
    let mut header: Option<String> = None;
    let mut body_lines: Vec<&str> = Vec::new();
    for line in input.lines() {
        let t = line.trim();
        if t.is_empty() || t.starts_with(';') {
            continue;
        }
        if let Some(h) = t.strip_prefix('>') {
            if header.is_none() {
                header = Some(h.trim().to_string());
            } else {
                break;
            }
        } else {
            body_lines.push(t);
        }
    }
    let joined = if body_lines.is_empty() {
        input.trim().to_string()
    } else {
        body_lines.join("")
    };
    let stripped = joined
        .trim_start_matches("5'-")
        .trim_start_matches("5′-")
        .trim_end_matches("-3'")
        .trim_end_matches("-3′")
        .trim()
        .to_string();
    (header, stripped)
}

/// Resolves clipboard text as a biopolymer sequence (HELM 1.0, FASTA, 3-letter or 1-letter Peptide/DNA/RNA),
/// detecting `{A,C,G,T}` ambiguity when no header or monomer delimiter disambiguates DNA vs Peptide.
pub fn resolve_biopolymer_clipboard(
    input: &str,
    origin: [f32; 2],
) -> Result<BiopolymerClipboardResolution, String> {
    let trimmed = input.trim();
    if trimmed.is_empty() {
        return Err("Clipboard sequence is empty".to_string());
    }
    if trimmed.contains('{') && trimmed.contains('}') {
        let mol = parse_helm_notation(trimmed, origin)?;
        return Ok(BiopolymerClipboardResolution::Resolved {
            molecule: mol,
            detected_kind: "helm".to_string(),
        });
    }

    let had_prime_dir = trimmed.contains("5'-")
        || trimmed.contains("-3'")
        || trimmed.contains("5′-")
        || trimmed.contains("-3′");
    let (header, body) = extract_fasta_header_and_body(trimmed);
    if body.is_empty() {
        return Err("FASTA body contains no sequence monomers".to_string());
    }

    let header_lower = header.as_deref().unwrap_or("").to_ascii_lowercase();
    let explicit_hint = if header_lower.contains("rna") || header_lower.contains("mrna") {
        Some("rna")
    } else if had_prime_dir
        || header_lower.contains("dna")
        || header_lower.contains("oligo")
        || header_lower.contains("primer")
    {
        if body.chars().any(|c| c == 'U' || c == 'u') {
            Some("rna")
        } else {
            Some("dna")
        }
    } else if header_lower.contains("peptide")
        || header_lower.contains("protein")
        || header_lower.contains("chain")
    {
        Some("peptide")
    } else {
        None
    };

    if body.contains('-') || body.contains('.') {
        let tokens: Vec<String> = body
            .split(['-', '.', ' '])
            .filter(|s| !s.is_empty())
            .map(|s| s.to_string())
            .collect();
        if explicit_hint == Some("dna") {
            let mol = build_nucleic_molecule(&tokens, true, origin)?;
            return Ok(BiopolymerClipboardResolution::Resolved {
                molecule: mol,
                detected_kind: "dna".to_string(),
            });
        }
        if explicit_hint == Some("rna") {
            let mol = build_nucleic_molecule(&tokens, false, origin)?;
            return Ok(BiopolymerClipboardResolution::Resolved {
                molecule: mol,
                detected_kind: "rna".to_string(),
            });
        }
        let all_nucleic_3 = tokens.iter().all(|tk| {
            matches!(
                tk.to_ascii_uppercase().as_str(),
                "ADE" | "CYT" | "GUA" | "THY" | "URA"
            )
        });
        if all_nucleic_3 {
            let has_u = tokens
                .iter()
                .any(|tk| tk.eq_ignore_ascii_case("URA") || tk.eq_ignore_ascii_case("U"));
            let mol = build_nucleic_molecule(&tokens, !has_u, origin)?;
            return Ok(BiopolymerClipboardResolution::Resolved {
                molecule: mol,
                detected_kind: if has_u { "rna" } else { "dna" }.to_string(),
            });
        }
        let mol = build_peptide_molecule(&tokens, origin)?;
        return Ok(BiopolymerClipboardResolution::Resolved {
            molecule: mol,
            detected_kind: "peptide".to_string(),
        });
    }

    if body
        .chars()
        .any(|c| !c.is_ascii_alphabetic() && !c.is_ascii_digit() && !c.is_ascii_whitespace())
    {
        return Err("Clipboard text contains non-sequence punctuation".to_string());
    }
    let letters: String = body
        .chars()
        .filter(|c| c.is_ascii_alphabetic())
        .map(|c| c.to_ascii_uppercase())
        .collect();
    if letters.len() < 2 {
        return Err("Sequence must contain at least 2 monomer residues".to_string());
    }
    if letters.len() > 200 {
        return Err(
            "Sequence exceeds maximum 2D canvas condensation length (200 residues)".to_string(),
        );
    }

    if let Some(kind) = explicit_hint {
        let mol = build_biopolymer_from_input(&letters, Some(kind), origin)?;
        return Ok(BiopolymerClipboardResolution::Resolved {
            molecule: mol,
            detected_kind: kind.to_string(),
        });
    }

    let all_acgu = letters.chars().all(|c| matches!(c, 'A' | 'C' | 'G' | 'U'));
    if all_acgu && letters.contains('U') {
        let tokens: Vec<String> = letters.chars().map(|c| c.to_string()).collect();
        let mol = build_nucleic_molecule(&tokens, false, origin)?;
        return Ok(BiopolymerClipboardResolution::Resolved {
            molecule: mol,
            detected_kind: "rna".to_string(),
        });
    }

    let all_acgt = letters.chars().all(|c| matches!(c, 'A' | 'C' | 'G' | 'T'));
    if all_acgt && letters.len() >= 3 {
        return Ok(BiopolymerClipboardResolution::Ambiguous {
            clean_sequence: letters,
            suggested_type: "dna".to_string(),
        });
    }

    let tokens: Vec<String> = letters.chars().map(|c| c.to_string()).collect();
    let mol = build_peptide_molecule(&tokens, origin)?;
    Ok(BiopolymerClipboardResolution::Resolved {
        molecule: mol,
        detected_kind: "peptide".to_string(),
    })
}

/// High-level sequence builder handling FASTA, 3-letter peptide, DNA, RNA, or HELM 1.0 strings.
pub fn build_biopolymer_from_input(
    input: &str,
    seq_type: Option<&str>,
    origin: [f32; 2],
) -> Result<Molecule, String> {
    let trimmed = input.trim();
    if trimmed.is_empty() {
        return Err("Empty biopolymer sequence".to_string());
    }
    if trimmed.contains('{') && trimmed.contains('}') {
        return parse_helm_notation(trimmed, origin);
    }
    let (header, body) = extract_fasta_header_and_body(trimmed);
    let header_lower = header.as_deref().unwrap_or("").to_ascii_lowercase();
    let mode = match seq_type {
        Some(s) if !s.trim().is_empty() => s.to_ascii_lowercase(),
        _ if header_lower.contains("rna") => "rna".to_string(),
        _ if header_lower.contains("dna") => "dna".to_string(),
        _ => "peptide".to_string(),
    };
    let tokens: Vec<String> = if body.contains('-') || body.contains('.') {
        body.split(['-', '.', ' '])
            .filter(|s| !s.is_empty())
            .map(|s| s.to_string())
            .collect()
    } else {
        body.chars()
            .filter(|c| c.is_ascii_alphabetic())
            .map(|c| c.to_string())
            .collect()
    };
    match mode.as_str() {
        "dna" => build_nucleic_molecule(&tokens, true, origin),
        "rna" => build_nucleic_molecule(&tokens, false, origin),
        _ => build_peptide_molecule(&tokens, origin),
    }
}
