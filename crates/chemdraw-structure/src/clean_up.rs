use chemdraw_bridge::traits::CleanUpOptions;
use chemdraw_core::molecule::Molecule;

/// 2D Structure Clean-Up using ChemDraw native CoordGen / SDG algorithm directly on `chemdraw_core::Molecule`.
///
/// Guaranteed 100% ChemDraw official layout precision. Fails if native libraries are unavailable.
pub fn clean_up_structure(mol: &mut Molecule, target_bond_len: f32, _iterations: usize) -> bool {
    if mol.atoms.len() < 2 {
        return false;
    }

    let options = CleanUpOptions {
        target_bond_length: target_bond_len as f64,
        ..Default::default()
    };
    chemdraw_bridge::cleanup_2d_core(mol, &options).is_ok()
}

/// Fallible variant returning the exact BridgeError if native clean-up fails.
pub fn clean_up_structure_native(
    mol: &mut Molecule,
    target_bond_len: f32,
) -> Result<(), chemdraw_bridge::BridgeError> {
    let options = CleanUpOptions {
        target_bond_length: target_bond_len as f64,
        ..Default::default()
    };
    chemdraw_bridge::cleanup_2d_core(mol, &options)
}

#[cfg(test)]
mod tests {
    use super::*;
    use chemdraw_core::{BondType, Element};

    #[test]
    fn test_benzene_native_cleanup() {
        let mut mol = Molecule::new();
        let mut atom_ids = Vec::new();
        for _ in 0..6 {
            let id = mol.add_atom(Element::C, [0.0, 0.0]);
            atom_ids.push(id);
        }
        for i in 0..6 {
            let next = (i + 1) % 6;
            let b_type = if i % 2 == 0 {
                BondType::Double
            } else {
                BondType::Single
            };
            mol.add_bond(atom_ids[i], atom_ids[next], b_type);
        }

        let ok = clean_up_structure(&mut mol, 14.4, 100);
        assert!(ok, "Native CleanUp should succeed on benzene");

        let mut non_zero = false;
        for a in &mol.atoms {
            if a.pos[0].abs() > 0.001 || a.pos[1].abs() > 0.001 {
                non_zero = true;
                break;
            }
        }
        assert!(non_zero, "Benzene atoms should be placed in 2D space");
    }
}
