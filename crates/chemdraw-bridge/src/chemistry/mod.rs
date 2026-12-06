//! Chemical Engine Algorithms & Properties
//!
//! Provides authoritative chemical calculations matching ChemDraw:
//! 1. Hill system formula formatting
//! 2. Accurate molecular weight and monoisotopic exact mass
//! 3. Elemental analysis percentage
//! 4. Implicit hydrogen perception based on valence & formal charge
//! 5. Ring creation & outward ring fusion geometry
//! 6. ACS 120-degree acyclic chain generation
//! 7. Bond type modification & cycling
//! 8. Hexagonal lattice stress testing

pub mod analysis;
pub mod cleanup_2d;
pub mod conformer_3d;
pub mod domain_ops;
pub mod fingerprint;
pub mod geometry_metrics;
pub mod properties;
pub mod rings;
pub mod smiles;
pub mod validation;

pub use analysis::{
    compute_chemical_analysis, compute_physical_properties, ChemicalAnalysisData,
    ElementalPercentage, PhysicalPropertiesData,
};
pub use cleanup_2d::cleanup_molecule_2d;
pub use conformer_3d::{generate_3d_coordinates, Atom3D, Bond3D, Molecule3D};
pub use domain_ops::*;
pub use fingerprint::{calculate_ecfp4, MorganFingerprint};
pub use geometry_metrics::*;
pub use properties::{calculate_chemical_properties, ChemicalProperties};
pub use rings::{
    apply_atom_charge, fuse_ring_to_atom, fuse_ring_to_bond, generate_acyclic_chain,
    modify_or_cycle_bond, stamp_ring, RingKind,
};
pub use smiles::{molecule_to_smiles, smiles_to_molecule};
pub use validation::{check_structure_native, validate_structure_detailed, ChemicalWarningDetail};

use crate::model::{BondType, Molecule};

/// Generate a regular 2D hexagonal lattice of benzene rings for massive CAD stress testing.
pub fn generate_benzene_lattice(mol: &mut Molecule, target_rings: usize) {
    mol.atoms.clear();
    mol.bonds.clear();

    if target_rings == 0 {
        return;
    }

    let cols = (target_rings as f32).sqrt().ceil() as usize;
    let rows = (target_rings + cols - 1) / cols;

    mol.atoms.reserve(target_rings * 6);
    mol.bonds.reserve(target_rings * 6);

    let bond_length = 30.0f32;
    let dx = 80.0f32;
    let dy = 70.0f32;
    let start_x = -((cols as f32) * dx) * 0.5;
    let start_y = -((rows as f32) * dy) * 0.5;

    let angle_step = std::f32::consts::PI / 3.0;
    let radius = bond_length;
    let start_angle = -std::f32::consts::FRAC_PI_2 + angle_step * 0.5;

    let mut generated = 0;
    for r in 0..rows {
        let row_y = start_y + r as f32 * dy;
        let x_stagger = if r % 2 == 1 { dx * 0.5 } else { 0.0 };

        for c in 0..cols {
            if generated >= target_rings {
                break;
            }
            let center_x = start_x + c as f32 * dx + x_stagger;
            let center_y = row_y;

            let base_atom_id = mol.atoms.len() + 1;
            for i in 0..6 {
                let theta = start_angle + i as f32 * angle_step;
                let x = center_x + radius * theta.cos();
                let y = center_y + radius * theta.sin();
                mol.add_atom("C", [x, y]);
            }

            for i in 0..6 {
                let a1 = base_atom_id + i;
                let a2 = base_atom_id + (i + 1) % 6;
                let b_type = if i % 2 == 0 { BondType::Double } else { BondType::Single };
                mol.add_bond(a1, a2, b_type);
            }

            generated += 1;
        }
    }
}

