use crate::model::{Bond, BondType, Element, Molecule};
use std::collections::{HashMap, HashSet};

/// Simple SMILES generator for standard molecules
pub fn molecule_to_smiles(mol: &Molecule) -> String {
    if mol.atoms.is_empty() {
        return String::new();
    }

    let mut visited_atoms = HashSet::new();
    let mut visited_bonds = HashSet::new();
    let mut ring_closures: HashMap<(usize, usize), usize> = HashMap::new();
    let mut next_ring_digit = 1;

    // Detect rings and assign closure digits
    let mut open_rings: HashMap<usize, usize> = HashMap::new(); // atom_id -> ring_digit

    let mut smiles_parts = Vec::new();

    // Iterate over disconnected components
    for start_atom in &mol.atoms {
        if visited_atoms.contains(&start_atom.id) {
            continue;
        }

        let mut part = String::new();
        dfs_write_smiles(
            mol,
            start_atom.id,
            None,
            &mut visited_atoms,
            &mut visited_bonds,
            &mut ring_closures,
            &mut open_rings,
            &mut next_ring_digit,
            &mut part,
        );
        if !part.is_empty() {
            smiles_parts.push(part);
        }
    }

    smiles_parts.join(".")
}

fn is_aromatic_atom(mol: &Molecule, atom_id: usize) -> bool {
    mol.bonds
        .iter()
        .any(|b| b.contains_atom(atom_id) && b.bond_type == BondType::Aromatic)
}

#[allow(clippy::too_many_arguments, clippy::only_used_in_recursion)]
fn dfs_write_smiles(
    mol: &Molecule,
    current_atom_id: usize,
    parent_atom_id: Option<usize>,
    visited_atoms: &mut HashSet<usize>,
    visited_bonds: &mut HashSet<usize>,
    ring_closures: &mut HashMap<(usize, usize), usize>,
    open_rings: &mut HashMap<usize, usize>,
    next_ring_digit: &mut usize,
    output: &mut String,
) {
    visited_atoms.insert(current_atom_id);

    let atom = match mol.get_atom(current_atom_id) {
        Some(a) => a,
        None => return,
    };

    // Output atom symbol (organic subset or bracketed; lowercase for aromatic atoms)
    let raw_sym = atom.custom_label.as_deref().unwrap_or(&atom.element);
    let is_arom = is_aromatic_atom(mol, current_atom_id);
    let sym = if is_arom {
        match raw_sym {
            "C" => "c",
            "N" => "n",
            "O" => "o",
            "S" => "s",
            "P" => "p",
            other => other,
        }
    } else {
        raw_sym
    };

    if atom.charge != 0 {
        let chg_str = if atom.charge > 0 {
            format!("+{}", atom.charge)
        } else {
            format!("{}", atom.charge)
        };
        output.push_str(&format!("[{}{}]", sym, chg_str));
    } else {
        output.push_str(sym);
    }

    // Find all incident bonds
    let neighbor_bonds: Vec<&Bond> = mol
        .bonds
        .iter()
        .filter(|b| b.contains_atom(current_atom_id))
        .collect();

    // Process ring closures for already visited neighbors first
    for bond in &neighbor_bonds {
        if visited_bonds.contains(&bond.id) {
            continue;
        }
        let Some(other_id) = bond.other_atom(current_atom_id) else {
            continue;
        };
        if Some(other_id) == parent_atom_id {
            continue;
        }

        if visited_atoms.contains(&other_id) {
            // It is a ring closure!
            visited_bonds.insert(bond.id);
            let digit = *next_ring_digit;
            *next_ring_digit += 1;
            ring_closures.insert((current_atom_id, other_id), digit);
            ring_closures.insert((other_id, current_atom_id), digit);

            let bond_char = bond_symbol(bond.bond_type);
            output.push_str(bond_char);
            if digit < 10 {
                output.push_str(&digit.to_string());
            } else {
                output.push_str(&format!("%{}", digit));
            }
        }
    }

    // Unvisited child neighbors
    let mut children: Vec<(usize, &Bond)> = Vec::new();
    for bond in neighbor_bonds {
        if visited_bonds.contains(&bond.id) {
            continue;
        }
        let Some(other_id) = bond.other_atom(current_atom_id) else {
            continue;
        };
        if !visited_atoms.contains(&other_id) {
            children.push((other_id, bond));
        }
    }

    let child_count = children.len();
    for (i, (child_id, bond)) in children.into_iter().enumerate() {
        visited_bonds.insert(bond.id);
        let bond_sym = bond_symbol(bond.bond_type);

        let is_branch = i < child_count - 1;
        if is_branch {
            output.push('(');
            output.push_str(bond_sym);
            dfs_write_smiles(
                mol,
                child_id,
                Some(current_atom_id),
                visited_atoms,
                visited_bonds,
                ring_closures,
                open_rings,
                next_ring_digit,
                output,
            );
            output.push(')');
        } else {
            output.push_str(bond_sym);
            dfs_write_smiles(
                mol,
                child_id,
                Some(current_atom_id),
                visited_atoms,
                visited_bonds,
                ring_closures,
                open_rings,
                next_ring_digit,
                output,
            );
        }
    }
}

fn bond_symbol(bt: BondType) -> &'static str {
    match bt {
        BondType::Single
        | BondType::Wedge
        | BondType::Hash
        | BondType::HashParallel
        | BondType::HashedLine
        | BondType::Dotted
        | BondType::Bold
        | BondType::Wavy
        | BondType::Dative
        | BondType::HollowWedge
        | BondType::Any
        | BondType::SingleOrDouble
        | BondType::SingleOrAromatic => "",
        BondType::Double
        | BondType::DoubleEither
        | BondType::BoldDouble
        | BondType::DashedDouble
        | BondType::DoubleDashed
        | BondType::DoubleOrAromatic => "=",
        BondType::Triple | BondType::Quadruple => "#",
        BondType::Aromatic => "",
    }
}

/// Simple SMILES Parser: parses basic SMILES and generates 2D coordinates for visual display
pub fn smiles_to_molecule(smiles: &str, start_pos: [f32; 2]) -> Result<Molecule, String> {
    let mut mol = Molecule::new();
    if smiles.trim().is_empty() {
        return Ok(mol);
    }

    let chars: Vec<char> = smiles.chars().collect();
    let mut idx = 0;

    let mut current_atom_id: Option<usize> = None;
    let mut branch_stack: Vec<(usize, [f32; 2], f32)> = Vec::new(); // (atom_id, pos, angle)
    let mut ring_map: HashMap<usize, (usize, BondType)> = HashMap::new(); // ring_digit -> (atom_id, bond_type)
    let mut aromatic_atoms: HashSet<usize> = HashSet::new();

    let mut current_pos = start_pos;
    let mut current_angle: f32 = 0.0;
    let bond_length = 42.0;

    let mut pending_bond_type = BondType::Single;

    while idx < chars.len() {
        let ch = chars[idx];

        match ch {
            '(' => {
                if let Some(curr_id) = current_atom_id {
                    branch_stack.push((curr_id, current_pos, current_angle));
                    // Deviate angle for branch (turn 60 deg up)
                    current_angle += std::f32::consts::FRAC_PI_3;
                }
                idx += 1;
            }
            ')' => {
                if let Some((prev_id, prev_pos, prev_angle)) = branch_stack.pop() {
                    current_atom_id = Some(prev_id);
                    current_pos = prev_pos;
                    // Branch finished, turn 60 deg down from original
                    current_angle = prev_angle - std::f32::consts::FRAC_PI_3;
                }
                idx += 1;
            }
            '=' => {
                pending_bond_type = BondType::Double;
                idx += 1;
            }
            '#' => {
                pending_bond_type = BondType::Triple;
                idx += 1;
            }
            '-' => {
                pending_bond_type = BondType::Single;
                idx += 1;
            }
            ':' => {
                pending_bond_type = BondType::Aromatic;
                idx += 1;
            }
            '.' => {
                // Disconnected fragment
                current_atom_id = None;
                current_pos[0] += 80.0;
                current_angle = 0.0;
                pending_bond_type = BondType::Single;
                idx += 1;
            }
            '1'..='9' => {
                let ring_num = (ch as u8 - b'0') as usize;
                if let Some(curr_id) = current_atom_id {
                    if let Some((first_atom_id, prev_bond_type)) = ring_map.remove(&ring_num) {
                        let final_bt = if pending_bond_type != BondType::Single {
                            pending_bond_type
                        } else if prev_bond_type != BondType::Single {
                            prev_bond_type
                        } else if aromatic_atoms.contains(&first_atom_id)
                            && aromatic_atoms.contains(&curr_id)
                        {
                            BondType::Aromatic
                        } else {
                            BondType::Single
                        };
                        mol.add_bond(first_atom_id, curr_id, final_bt);
                        pending_bond_type = BondType::Single;
                    } else {
                        ring_map.insert(ring_num, (curr_id, pending_bond_type));
                        pending_bond_type = BondType::Single;
                    }
                }
                idx += 1;
            }
            '[' => {
                // Bracketed atom like [NH4+], [O-]
                let mut bracket_content = String::new();
                idx += 1;
                while idx < chars.len() && chars[idx] != ']' {
                    bracket_content.push(chars[idx]);
                    idx += 1;
                }
                if idx < chars.len() {
                    idx += 1; // skip ']'
                }

                let (element, charge) = parse_bracket_atom(&bracket_content)?;
                let next_pos = if current_atom_id.is_some() {
                    [
                        current_pos[0] + bond_length * current_angle.cos(),
                        current_pos[1] + bond_length * current_angle.sin(),
                    ]
                } else {
                    current_pos
                };

                let new_atom_id = mol.add_atom(element, next_pos);
                if let Some(atom_mut) = mol.get_atom_mut(new_atom_id) {
                    atom_mut.charge = charge;
                }

                if let Some(prev_id) = current_atom_id {
                    mol.add_bond(prev_id, new_atom_id, pending_bond_type);
                    pending_bond_type = BondType::Single;
                }

                current_atom_id = Some(new_atom_id);
                current_pos = next_pos;
                // Alternate zigzag angle (+60, -60)
                current_angle = if current_angle > 0.0 {
                    -std::f32::consts::FRAC_PI_6
                } else {
                    std::f32::consts::FRAC_PI_6
                };
            }
            _ => {
                // Organic subset or 2-letter element (Cl, Br)
                let (elem, is_aromatic, next_idx) = parse_organic_symbol(&chars, idx)?;
                idx = next_idx;

                let next_pos = if current_atom_id.is_some() {
                    [
                        current_pos[0] + bond_length * current_angle.cos(),
                        current_pos[1] + bond_length * current_angle.sin(),
                    ]
                } else {
                    current_pos
                };

                let new_atom_id = mol.add_atom(elem, next_pos);
                if is_aromatic {
                    aromatic_atoms.insert(new_atom_id);
                }

                if let Some(prev_id) = current_atom_id {
                    let bt = if pending_bond_type != BondType::Single {
                        pending_bond_type
                    } else if aromatic_atoms.contains(&prev_id) && is_aromatic {
                        BondType::Aromatic
                    } else {
                        BondType::Single
                    };
                    mol.add_bond(prev_id, new_atom_id, bt);
                    pending_bond_type = BondType::Single;
                }

                current_atom_id = Some(new_atom_id);
                current_pos = next_pos;

                // Alternate zigzag angle (+30, -30)
                current_angle = if current_angle > 0.0 {
                    -std::f32::consts::FRAC_PI_6
                } else {
                    std::f32::consts::FRAC_PI_6
                };
            }
        }
    }

    Ok(mol)
}

fn parse_organic_symbol(chars: &[char], idx: usize) -> Result<(Element, bool, usize), String> {
    if idx + 1 < chars.len() {
        let two_char = format!("{}{}", chars[idx], chars[idx + 1]);
        if two_char == "Cl" {
            return Ok((Element::Cl, false, idx + 2));
        } else if two_char == "Br" {
            return Ok((Element::Br, false, idx + 2));
        } else if two_char == "Si" {
            return Ok((Element::Si, false, idx + 2));
        }
    }

    let ch = chars[idx];
    let is_aromatic = ch.is_ascii_lowercase();
    let elem = match ch {
        'C' | 'c' => Element::C,
        'N' | 'n' => Element::N,
        'O' | 'o' => Element::O,
        'S' | 's' => Element::S,
        'P' | 'p' => Element::P,
        'F' => Element::F,
        'I' => Element::I,
        'B' => Element::B,
        'H' => Element::H,
        _ => return Err(format!("Unknown atom symbol '{}' at character {}", ch, idx)),
    };
    Ok((elem, is_aromatic, idx + 1))
}

fn parse_bracket_atom(content: &str) -> Result<(Element, i8), String> {
    let mut sym = String::new();
    let mut charge: i8 = 0;

    let chars: Vec<char> = content.chars().collect();
    let mut i = 0;

    while i < chars.len() && chars[i].is_alphabetic() {
        sym.push(chars[i]);
        i += 1;
    }

    let elem = match sym.as_str() {
        "H" => Element::H,
        "C" => Element::C,
        "N" => Element::N,
        "O" => Element::O,
        "F" => Element::F,
        "P" => Element::P,
        "S" => Element::S,
        "Cl" => Element::Cl,
        "Br" => Element::Br,
        "I" => Element::I,
        "B" => Element::B,
        "Si" => Element::Si,
        _ => Element::C,
    };

    while i < chars.len() {
        if chars[i] == '+' {
            charge += 1;
        } else if chars[i] == '-' {
            charge -= 1;
        }
        i += 1;
    }

    Ok((elem, charge))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_smiles_roundtrip_ethanol() {
        // Ethanol: CCO
        let mol = smiles_to_molecule("CCO", [0.0, 0.0]).unwrap();
        assert_eq!(mol.atoms.len(), 3);
        assert_eq!(mol.bonds.len(), 2);
        assert_eq!(mol.compute_formula(), "C2H6O");
        let generated_smiles = molecule_to_smiles(&mol);
        assert_eq!(generated_smiles, "CCO");
    }

    #[test]
    fn test_smiles_roundtrip_acetone() {
        // Acetone: CC(=O)C
        let mol = smiles_to_molecule("CC(=O)C", [0.0, 0.0]).unwrap();
        assert_eq!(mol.atoms.len(), 4);
        assert_eq!(mol.bonds.len(), 3);
        assert_eq!(mol.compute_formula(), "C3H6O");
    }

    #[test]
    fn test_smiles_benzene() {
        // Benzene: C1=CC=CC=C1
        let mol = smiles_to_molecule("C1=CC=CC=C1", [0.0, 0.0]).unwrap();
        assert_eq!(mol.atoms.len(), 6);
        assert_eq!(mol.bonds.len(), 6);
        assert_eq!(mol.compute_formula(), "C6H6");
    }
}
