//! Pure Rust Fallback Engine Provider

use crate::error::BridgeError;
use crate::model::Molecule;
use crate::traits::{ChemicalEngineBridge, CleanUpOptions, StereoPerceptionResult};
use std::collections::HashMap;

pub struct PureRustFallbackBridge;

impl PureRustFallbackBridge {
    pub fn new() -> Self {
        Self
    }
}

impl Default for PureRustFallbackBridge {
    fn default() -> Self {
        Self::new()
    }
}

impl ChemicalEngineBridge for PureRustFallbackBridge {
    fn engine_name(&self) -> &'static str {
        "PureRustFallbackEngine"
    }

    fn is_available(&self) -> bool {
        true
    }

    fn cleanup_2d(&self, mol: &mut Molecule, options: &CleanUpOptions) -> Result<(), BridgeError> {
        if mol.atoms.is_empty() {
            return Ok(());
        }

        if mol.atoms.len() == 2 && mol.bonds.len() == 1 {
            let target_len = options.target_bond_length;
            let a0_pos = mol.atoms[0].pos;
            mol.atoms[1].pos = [a0_pos[0] + target_len as f32, a0_pos[1]];
            return Ok(());
        }

        Ok(())
    }

    fn perceive_stereochemistry(&self, _mol: &Molecule) -> Result<StereoPerceptionResult, BridgeError> {
        Ok(StereoPerceptionResult {
            chiral_centers: HashMap::new(),
            double_bond_stereo: HashMap::new(),
        })
    }

    fn perceive_aromaticity(&self, _mol: &mut Molecule) -> Result<(), BridgeError> {
        Ok(())
    }

    fn calculate_properties(&self, mol: &Molecule) -> Result<crate::chemistry::ChemicalProperties, BridgeError> {
        Ok(crate::chemistry::calculate_chemical_properties(mol))
    }
}
