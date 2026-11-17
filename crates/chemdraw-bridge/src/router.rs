//! Engine Router: dynamically detects ChemDraw installation and routes requests

use crate::error::BridgeError;
use crate::fallback::PureRustFallbackBridge;
use crate::model::Molecule;
use crate::native_bridge::ChemDrawNativeBridge;
use crate::traits::{ChemicalEngineBridge, CleanUpOptions, StereoPerceptionResult};
use std::sync::Arc;

pub struct EngineRouter {
    active_bridge: Arc<dyn ChemicalEngineBridge>,
    is_native: bool,
}

impl EngineRouter {
    pub fn new() -> Self {
        if let Ok(native) = ChemDrawNativeBridge::new() {
            if native.is_available() {
                return Self {
                    active_bridge: Arc::new(native),
                    is_native: true,
                };
            }
        }

        Self {
            active_bridge: Arc::new(PureRustFallbackBridge::new()),
            is_native: false,
        }
    }

    pub fn is_native_bound(&self) -> bool {
        self.is_native
    }

    pub fn engine_name(&self) -> &'static str {
        self.active_bridge.engine_name()
    }
}

impl Default for EngineRouter {
    fn default() -> Self {
        Self::new()
    }
}

impl ChemicalEngineBridge for EngineRouter {
    fn engine_name(&self) -> &'static str {
        self.active_bridge.engine_name()
    }

    fn is_available(&self) -> bool {
        self.active_bridge.is_available()
    }

    fn cleanup_2d(&self, mol: &mut Molecule, options: &CleanUpOptions) -> Result<(), BridgeError> {
        self.active_bridge.cleanup_2d(mol, options)
    }

    fn perceive_stereochemistry(&self, mol: &Molecule) -> Result<StereoPerceptionResult, BridgeError> {
        self.active_bridge.perceive_stereochemistry(mol)
    }

    fn perceive_aromaticity(&self, mol: &mut Molecule) -> Result<(), BridgeError> {
        self.active_bridge.perceive_aromaticity(mol)
    }

    fn calculate_properties(&self, mol: &Molecule) -> Result<crate::chemistry::ChemicalProperties, BridgeError> {
        self.active_bridge.calculate_properties(mol)
    }
}
