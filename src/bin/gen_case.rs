use chemdraw_rs::chem::{BondType, Element, Molecule};
use std::fs::File;
use std::io::Write;

fn generate_realistic_nanosheet(target_atoms: usize, dope: bool) -> Molecule {
    let mut mol = Molecule::new();
    let bond_len: f32 = 42.0;
    let dx = bond_len * 1.5;
    let dy = bond_len * 3.0f32.sqrt();

    let cols = ((target_atoms as f32).sqrt() * 1.15).ceil() as usize;
    let rows = (target_atoms / cols) + 2;

    for r in 0..rows {
        for c in 0..cols {
            if mol.atoms.len() >= target_atoms {
                break;
            }
            let base_x = (c as f32) * dx;
            let base_y = (r as f32) * dy + if c % 2 == 1 { dy * 0.5 } else { 0.0 };

            let offsets = [
                (0.0, 0.0),
                (bond_len * 0.5, dy * 0.5 * 0.33),
                (bond_len * 0.5, dy * 0.5 * 0.67),
                (0.0, dy * 0.5),
                (-bond_len * 0.5, dy * 0.5 * 0.67),
                (-bond_len * 0.5, dy * 0.5 * 0.33),
            ];

            let mut ring_atom_ids = Vec::with_capacity(6);
            for &(ox, oy) in &offsets {
                if mol.atoms.len() >= target_atoms {
                    break;
                }
                // Doped heteroatoms at edge/defect positions
                let elem = if dope && (mol.atoms.len() % 37 == 0) {
                    Element::N
                } else if dope && (mol.atoms.len() % 83 == 0) {
                    Element::O
                } else if dope && (mol.atoms.len() % 149 == 0) {
                    Element::S
                } else {
                    Element::C
                };
                let id = mol.add_atom(elem, [base_x + ox, base_y + oy]);
                ring_atom_ids.push(id);
            }

            for i in 0..ring_atom_ids.len() {
                let next = (i + 1) % ring_atom_ids.len();
                let b_type = if i % 2 == 0 {
                    BondType::Double
                } else {
                    BondType::Single
                };
                mol.add_bond(ring_atom_ids[i], ring_atom_ids[next], b_type);
            }
        }
        if mol.atoms.len() >= target_atoms {
            break;
        }
    }

    mol
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    println!("Generating realistic ultra-large test cases...");

    // Case 1: Ultra-large Graphene Nanosheet (12,000 atoms)
    let mol1 = generate_realistic_nanosheet(12000, true);
    let json1 = serde_json::to_string_pretty(&mol1)?;
    let mut file1 = File::create("test/ultra_large_graphene_nanosheet.json")?;
    file1.write_all(json1.as_bytes())?;
    println!(
        "Created test/ultra_large_graphene_nanosheet.json (Atoms: {}, Bonds: {}, Size: {:.2} MB)",
        mol1.atoms.len(),
        mol1.bonds.len(),
        json1.len() as f64 / (1024.0 * 1024.0)
    );

    // Case 2: Extreme Stress Test Nanolattice (50,000 atoms)
    let mol2 = generate_realistic_nanosheet(50000, true);
    let json2 = serde_json::to_string_pretty(&mol2)?;
    let mut file2 = File::create("test/extreme_50k_nanolattice.json")?;
    file2.write_all(json2.as_bytes())?;
    println!(
        "Created test/extreme_50k_nanolattice.json (Atoms: {}, Bonds: {}, Size: {:.2} MB)",
        mol2.atoms.len(),
        mol2.bonds.len(),
        json2.len() as f64 / (1024.0 * 1024.0)
    );

    Ok(())
}
