use chemdraw_core::molecule::Molecule;
use chemdraw_core::{BondType, Element};
use std::collections::HashMap;

/// Export Molecule to standard MDL Molfile (V2000) format
pub fn export_molfile_v2000(mol: &Molecule, name: &str) -> String {
    let mut out = String::new();

    // 1. Header Block
    out.push_str(if name.is_empty() { "Untitled" } else { name });
    out.push('\n');
    out.push_str("  ChemDraw-RS 2D\n\n");

    // 2. Counts Block (V2000)
    let atom_count = mol.atoms.len();
    let bond_count = mol.bonds.len();
    out.push_str(&format!(
        "{:>3}{:>3}  0  0  0  0  0  0  0  0999 V2000\n",
        atom_count, bond_count
    ));

    // Map 1-based internal atom id to sequential 1-based Molfile index
    let mut id_to_index: HashMap<usize, usize> = HashMap::with_capacity(atom_count);

    // 3. Atom Block
    for (idx, atom) in mol.atoms.iter().enumerate() {
        let seq = idx + 1;
        id_to_index.insert(atom.id, seq);
        // Molfile Y is typically inverted relative to screen coordinates
        let x = atom.pos[0] * 0.05;
        let y = -atom.pos[1] * 0.05;
        let z = 0.0;
        let symbol = atom.element.symbol();

        out.push_str(&format!(
            "{:>10.4}{:>10.4}{:>10.4} {:<3} 0  0  0  0  0  0  0  0  0  0  0  0\n",
            x, y, z, symbol
        ));
    }

    // 4. Bond Block
    for bond in &mol.bonds {
        if let (Some(&src), Some(&tgt)) = (id_to_index.get(&bond.source), id_to_index.get(&bond.target)) {
            let b_type = match bond.bond_type {
                BondType::Single
                | BondType::Bold
                | BondType::Wavy
                | BondType::Dative
                | BondType::HashedLine
                | BondType::HollowWedge => 1,
                BondType::Double => 2,
                BondType::Triple | BondType::Quadruple => 3,
                BondType::Aromatic => 4,
                BondType::Wedge | BondType::Hash => 1,
            };
            let stereo = match bond.bond_type {
                BondType::Wedge => 1,
                BondType::Hash => 6,
                _ => 0,
            };
            out.push_str(&format!("{:>3}{:>3}{:>3}{:>3}  0  0  0\n", src, tgt, b_type, stereo));
        }
    }

    // 5. Termination Block
    out.push_str("M  END\n");
    out
}

/// Import Molecule from MDL Molfile (V2000) format
pub fn import_molfile_v2000(content: &str) -> Result<Molecule, String> {
    let lines: Vec<&str> = content.lines().collect();
    if lines.len() < 4 {
        return Err("Molfile 格式错误: 行数少于 4 行".to_string());
    }

    let counts_line = lines[3];
    if counts_line.len() < 6 {
        return Err("Molfile 格式错误: 计数行无效".to_string());
    }

    let atom_count: usize = counts_line[0..3]
        .trim()
        .parse()
        .map_err(|e| format!("解析原子数量失败: {}", e))?;
    let bond_count: usize = counts_line[3..6]
        .trim()
        .parse()
        .map_err(|e| format!("解析化学键数量失败: {}", e))?;

    let mut mol = Molecule::new();
    let mut seq_to_id: Vec<usize> = Vec::with_capacity(atom_count + 1);
    seq_to_id.push(0); // 1-indexed

    let atom_start = 4;
    let bond_start = atom_start + atom_count;

    if lines.len() < bond_start + bond_count {
        return Err("Molfile 内容被截断，未能找到全部原子与键行".to_string());
    }

    // Parse Atoms
    for i in 0..atom_count {
        let line = lines[atom_start + i];
        let parts: Vec<&str> = line.split_whitespace().collect();
        if parts.len() < 4 {
            continue;
        }
        let x: f32 = parts[0].parse().unwrap_or(0.0) * 20.0 + 300.0;
        let y: f32 = -parts[1].parse().unwrap_or(0.0) * 20.0 + 300.0;
        let sym = parts[3];
        let elem = Element::from_symbol(sym).unwrap_or(Element::C);

        let id = mol.add_atom(elem, [x, y]);
        seq_to_id.push(id);
    }

    // Parse Bonds
    for i in 0..bond_count {
        let line = lines[bond_start + i];
        let parts: Vec<&str> = line.split_whitespace().collect();
        if parts.len() < 3 {
            continue;
        }
        let src_seq: usize = parts[0].parse().unwrap_or(0);
        let tgt_seq: usize = parts[1].parse().unwrap_or(0);
        let b_code: usize = parts[2].parse().unwrap_or(1);
        let stereo: usize = parts.get(3).and_then(|s| s.parse().ok()).unwrap_or(0);

        if src_seq > 0 && src_seq < seq_to_id.len() && tgt_seq > 0 && tgt_seq < seq_to_id.len() {
            let b_type = match (b_code, stereo) {
                (1, 1) => BondType::Wedge,
                (1, 6) => BondType::Hash,
                (2, _) => BondType::Double,
                (3, _) => BondType::Triple,
                (4, _) => BondType::Aromatic,
                _ => BondType::Single,
            };
            mol.add_bond(seq_to_id[src_seq], seq_to_id[tgt_seq], b_type);
        }
    }

    Ok(mol)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_molfile_v2000_roundtrip() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [100.0, 100.0]);
        let a2 = mol.add_atom(Element::O, [145.0, 100.0]);
        mol.add_bond(a1, a2, BondType::Double);

        let mol_str = export_molfile_v2000(&mol, "Formaldehyde");
        assert!(mol_str.contains("V2000"));
        assert!(mol_str.contains("M  END"));

        let imported = import_molfile_v2000(&mol_str).expect("Failed to import generated molfile");
        assert_eq!(imported.atoms.len(), 2);
        assert_eq!(imported.bonds.len(), 1);
        assert_eq!(imported.bonds[0].bond_type, BondType::Double);
    }
}

/// Export Molecule to standard MDL Molfile (V3000) format
pub fn export_molfile_v3000(mol: &Molecule, name: &str) -> String {
    let mut out = String::new();

    // 1. Header Block
    out.push_str(if name.is_empty() { "Untitled" } else { name });
    out.push('\n');
    out.push_str("  ChemDraw-RS 2D V3000\n\n");

    // 2. V3000 Flag Line
    out.push_str("  0  0  0  0  0  0            999 V3000\n");

    // 3. CTAB Block
    out.push_str("M  V30 BEGIN CTAB\n");
    let atom_count = mol.atoms.len();
    let bond_count = mol.bonds.len();
    out.push_str(&format!("M  V30 COUNTS {} {} 0 0 0\n", atom_count, bond_count));

    // Atom Block
    out.push_str("M  V30 BEGIN ATOM\n");
    let mut id_to_index: HashMap<usize, usize> = HashMap::with_capacity(atom_count);
    for (idx, atom) in mol.atoms.iter().enumerate() {
        let seq = idx + 1;
        id_to_index.insert(atom.id, seq);
        let x = atom.pos[0] * 0.05;
        let y = -atom.pos[1] * 0.05;
        let z = 0.0;
        let symbol = atom.element.symbol();
        let chg_attr = if atom.charge != 0 {
            format!(" CHG={}", atom.charge)
        } else {
            String::new()
        };
        out.push_str(&format!(
            "M  V30 {} {} {:.4} {:.4} {:.4} 0{}\n",
            seq, symbol, x, y, z, chg_attr
        ));
    }
    out.push_str("M  V30 END ATOM\n");

    // Bond Block
    out.push_str("M  V30 BEGIN BOND\n");
    for (idx, bond) in mol.bonds.iter().enumerate() {
        let b_seq = idx + 1;
        if let (Some(&src), Some(&tgt)) = (id_to_index.get(&bond.source), id_to_index.get(&bond.target)) {
            let b_type = match bond.bond_type {
                BondType::Single
                | BondType::Bold
                | BondType::Wavy
                | BondType::Dative
                | BondType::HashedLine
                | BondType::HollowWedge => 1,
                BondType::Double => 2,
                BondType::Triple | BondType::Quadruple => 3,
                BondType::Aromatic => 4,
                BondType::Wedge | BondType::Hash => 1,
            };
            let cfg_attr = match bond.bond_type {
                BondType::Wedge => " CFG=1",
                BondType::Hash => " CFG=3",
                _ => "",
            };
            out.push_str(&format!("M  V30 {} {} {} {}{}\n", b_seq, b_type, src, tgt, cfg_attr));
        }
    }
    out.push_str("M  V30 END BOND\n");

    out.push_str("M  V30 END CTAB\n");
    out.push_str("M  END\n");
    out
}

/// Import Molecule from MDL Molfile (V3000) format
pub fn import_molfile_v3000(content: &str) -> Result<Molecule, String> {
    let mut mol = Molecule::new();
    let mut seq_to_id: HashMap<usize, usize> = HashMap::new();

    let mut in_atom_block = false;
    let mut in_bond_block = false;

    for line in content.lines() {
        let trimmed = line.trim();
        if trimmed.starts_with("M  V30 BEGIN ATOM") {
            in_atom_block = true;
            continue;
        }
        if trimmed.starts_with("M  V30 END ATOM") {
            in_atom_block = false;
            continue;
        }
        if trimmed.starts_with("M  V30 BEGIN BOND") {
            in_bond_block = true;
            continue;
        }
        if trimmed.starts_with("M  V30 END BOND") {
            in_bond_block = false;
            continue;
        }

        if in_atom_block && trimmed.starts_with("M  V30 ") {
            let parts: Vec<&str> = trimmed[7..].split_whitespace().collect();
            if parts.len() >= 5 {
                let seq: usize = parts[0].parse().unwrap_or(0);
                let symbol = parts[1];
                let x: f32 = parts[2].parse().unwrap_or(0.0) * 20.0 + 300.0;
                let y: f32 = -parts[3].parse().unwrap_or(0.0) * 20.0 + 300.0;

                let elem = Element::from_symbol(symbol).unwrap_or(Element::C);
                let id = mol.add_atom(elem, [x, y]);
                seq_to_id.insert(seq, id);

                for p in parts.iter().skip(5) {
                    if let Some(chg_str) = p.strip_prefix("CHG=") {
                        if let Ok(chg) = chg_str.parse::<i8>() {
                            if let Some(a) = mol.get_atom_mut(id) {
                                a.charge = chg;
                            }
                        }
                    }
                }
            }
        }

        if in_bond_block && trimmed.starts_with("M  V30 ") {
            let parts: Vec<&str> = trimmed[7..].split_whitespace().collect();
            if parts.len() >= 4 {
                let b_type_code: usize = parts[1].parse().unwrap_or(1);
                let src_seq: usize = parts[2].parse().unwrap_or(0);
                let tgt_seq: usize = parts[3].parse().unwrap_or(0);

                let is_wedge = parts.iter().any(|&p| p == "CFG=1");
                let is_hash = parts.iter().any(|&p| p == "CFG=3");

                let b_type = if is_wedge {
                    BondType::Wedge
                } else if is_hash {
                    BondType::Hash
                } else {
                    match b_type_code {
                        2 => BondType::Double,
                        3 => BondType::Triple,
                        4 => BondType::Aromatic,
                        _ => BondType::Single,
                    }
                };

                if let (Some(&src), Some(&tgt)) = (seq_to_id.get(&src_seq), seq_to_id.get(&tgt_seq)) {
                    mol.add_bond(src, tgt, b_type);
                }
            }
        }
    }

    if mol.atoms.is_empty() {
        return Err("Molfile V3000 中未解析到有效原子".to_string());
    }

    Ok(mol)
}

/// Universal Molfile Importer (Auto-detects V2000 vs V3000)
pub fn import_molfile_auto(content: &str) -> Result<Molecule, String> {
    if content.contains("V3000") || content.contains("M  V30") {
        import_molfile_v3000(content)
    } else {
        import_molfile_v2000(content)
    }
}

#[test]
fn test_molfile_v3000_roundtrip() {
    let mut mol = Molecule::new();
    let a1 = mol.add_atom(Element::C, [100.0, 100.0]);
    let a2 = mol.add_atom(Element::N, [150.0, 100.0]);
    mol.add_bond(a1, a2, BondType::Triple);

    let v3000 = export_molfile_v3000(&mol, "Acetonitrile");
    assert!(v3000.contains("V3000"));
    assert!(v3000.contains("M  V30 BEGIN CTAB"));
    assert!(v3000.contains("M  V30 END CTAB"));

    let imported = import_molfile_v3000(&v3000).expect("Failed to import V3000");
    assert_eq!(imported.atoms.len(), 2);
    assert_eq!(imported.bonds.len(), 1);
    assert_eq!(imported.bonds[0].bond_type, BondType::Triple);
}
