//! `chemdraw-algorithms` — Pure-Rust Chemical & Geometric Engine over `chemdraw-xcdx` (Layer 2)
//!
//! Operates directly on canonical `chemdraw-xcdx` types (`XcdxDocument`, `XcdxFragment`, `Molecule`)
//! with zero GUI, database, or external file-format dependencies.

pub(crate) use chemdraw_xcdx::model;

pub mod analysis;
pub mod cleanup_2d;
pub mod conformer_3d;
pub mod fingerprint;
pub mod geometry_metrics;
pub mod properties;
pub mod reactions;
pub mod rings;
pub mod smiles;
pub mod validation;

pub use analysis::{
    ChemicalAnalysisData, ElementalPercentage, PhysicalPropertiesData, compute_chemical_analysis,
    compute_physical_properties,
};
pub use cleanup_2d::{CleanUpOptions, cleanup_molecule_2d, cleanup_xcdx_document};
pub use conformer_3d::{Atom3D, Bond3D, Molecule3D, generate_3d_coordinates};
pub use fingerprint::{MorganFingerprint, calculate_ecfp4};
pub use geometry_metrics::*;
pub use properties::{
    ChemicalProperties, calculate_chemical_properties, calculate_chemical_properties_precise,
};
pub use reactions::{
    compose_from_declarative, infer_reactions_from_scene, refresh_xcdx_derived_metadata,
};
pub use rings::{
    RingKind, apply_atom_charge, fuse_ring_to_atom, fuse_ring_to_bond, generate_acyclic_chain,
    modify_or_cycle_bond, stamp_ring,
};
pub use smiles::{molecule_to_smiles, smiles_to_molecule};
pub use validation::{
    ChemicalWarningDetail, check_structure_core, check_structure_native,
    validate_structure_detailed,
};

use chemdraw_xcdx::{BondType, Molecule};

#[derive(Debug, thiserror::Error)]
pub enum AlgoError {
    #[error("2D Clean-Up failed: {0}")]
    CleanUpFailed(String),
    #[error("SMILES / topology error: {0}")]
    Topology(String),
}

/// Generate a regular 2D hexagonal lattice of benzene rings for massive CAD stress testing.
pub fn generate_benzene_lattice(mol: &mut Molecule, target_rings: usize) {
    mol.atoms.clear();
    mol.bonds.clear();

    if target_rings == 0 {
        return;
    }

    let cols = (target_rings as f32).sqrt().ceil() as usize;
    let rows = target_rings.div_ceil(cols);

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
                let b_type = if i % 2 == 0 {
                    BondType::Double
                } else {
                    BondType::Single
                };
                mol.add_bond(a1, a2, b_type);
            }

            generated += 1;
        }
    }
}

/// Compute a normalized 768-dimensional structural embedding vector for LanceDB semantic search.
pub fn compute_fragment_embedding_768(mol: &Molecule) -> Vec<f32> {
    let mut vec = vec![0.0f32; 768];
    if mol.atoms.is_empty() {
        return vec;
    }
    for atom in &mol.atoms {
        let h1 = ((atom.element_enum().atomic_number() as usize) * 31) % 768;
        vec[h1] += 1.0;
        let sym_sum: usize = atom
            .element_enum()
            .symbol()
            .as_bytes()
            .iter()
            .map(|&b| b as usize)
            .sum();
        let h2 = (sym_sum * 59) % 768;
        vec[h2] += 0.5;
    }
    for bond in &mol.bonds {
        let btype_val = bond.bond_type.order() as usize;
        let h = (bond.source * 17 + bond.target * 37 + btype_val * 73) % 768;
        vec[h] += 1.0;
    }
    let norm_sq: f32 = vec.iter().map(|&x| x * x).sum();
    if norm_sq > 0.0 {
        let norm = norm_sq.sqrt();
        for x in &mut vec {
            *x /= norm;
        }
    }
    vec
}
