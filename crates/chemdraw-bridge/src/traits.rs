//! Chemical Engine Bridge Trait

use crate::error::BridgeError;
use crate::model::Molecule;
use serde::{Deserialize, Serialize};

/// CleanUp 2D options matching ChemDraw SDG & CoordGen parameters
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CleanUpOptions {
    /// Preferred standard bond length in screen points (default: 14.4 pt = ACS 1996)
    pub target_bond_length: f64,
    /// Whether to only clean up currently selected sub-fragments
    pub selection_only: bool,
    /// Atom IDs to constrain/cleanup if selection_only is true
    pub selected_atom_ids: Vec<usize>,
    /// Avoid steric collisions with existing unselected molecules
    pub avoid_clashes: bool,
}

impl Default for CleanUpOptions {
    fn default() -> Self {
        Self {
            target_bond_length: 14.4,
            selection_only: false,
            selected_atom_ids: Vec::new(),
            avoid_clashes: true,
        }
    }
}

/// CIP (Cahn-Ingold-Prelog) stereochemical perception result
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StereoPerceptionResult {
    /// Chiral centers: Map of Atom ID -> "R" / "S" / "None"
    pub chiral_centers: std::collections::HashMap<usize, String>,
    /// Double bond stereochemistry: Map of Bond ID -> "E" / "Z" / "None"
    pub double_bond_stereo: std::collections::HashMap<usize, String>,
}

/// Standardized chemical computation bridge interface
pub trait ChemicalEngineBridge: Send + Sync {
    /// Name and version description of this bridge engine
    fn engine_name(&self) -> &'static str;

    /// Is this engine actively operational and bound?
    fn is_available(&self) -> bool;

    /// 2D Structure Diagram Generation (Clean-Up 2D)
    fn cleanup_2d(&self, mol: &mut Molecule, options: &CleanUpOptions) -> Result<(), BridgeError>;

    /// CIP Stereochemistry perception (R/S and E/Z)
    fn perceive_stereochemistry(&self, mol: &Molecule) -> Result<StereoPerceptionResult, BridgeError>;

    /// Chemical perception (aromaticity detection, Kekule form normalization)
    fn perceive_aromaticity(&self, mol: &mut Molecule) -> Result<(), BridgeError>;

    /// Calculate molecular properties (formula, MW, exact mass)
    fn calculate_properties(&self, mol: &Molecule) -> Result<crate::chemistry::ChemicalProperties, BridgeError>;
}
