//! Document Display, Biopolymer, Reaction, and Metadata Settings

use crate::model::ChemicalStyle;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

fn default_true() -> bool {
    true
}
fn default_wrap_count() -> u32 {
    40
}
fn default_block_count() -> u32 {
    10
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CdxmlDisplayFlags {
    #[serde(default = "default_true")]
    pub show_atom_query: bool,
    #[serde(default = "default_true")]
    pub show_atom_stereo: bool,
    #[serde(default = "default_true")]
    pub show_atom_enhanced_stereo: bool,
    #[serde(default)]
    pub show_atom_number: bool,
    #[serde(default = "default_true")]
    pub show_bond_query: bool,
    #[serde(default = "default_true")]
    pub show_bond_rxn: bool,
    #[serde(default = "default_true")]
    pub show_bond_stereo: bool,
    #[serde(default)]
    pub show_terminal_carbon_labels: bool,
    #[serde(default)]
    pub show_non_terminal_carbon_labels: bool,
    #[serde(default)]
    pub hide_implicit_hydrogens: bool,
    #[serde(default)]
    pub show_prime_labels: bool,
}

impl Default for CdxmlDisplayFlags {
    fn default() -> Self {
        Self {
            show_atom_query: true,
            show_atom_stereo: true,
            show_atom_enhanced_stereo: true,
            show_atom_number: false,
            show_bond_query: true,
            show_bond_rxn: true,
            show_bond_stereo: true,
            show_terminal_carbon_labels: false,
            show_non_terminal_carbon_labels: false,
            hide_implicit_hydrogens: false,
            show_prime_labels: false,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CdxmlBioSettings {
    pub amino_acid_termini: Option<String>,
    #[serde(default = "default_true")]
    pub show_sequence_termini: bool,
    #[serde(default = "default_true")]
    pub show_sequence_bonds: bool,
    #[serde(default)]
    pub show_sequence_unlinked_branches: bool,
    #[serde(default)]
    pub show_residue_id: bool,
    #[serde(default = "default_wrap_count")]
    pub residue_wrap_count: u32,
    #[serde(default = "default_block_count")]
    pub residue_block_count: u32,
    #[serde(default)]
    pub number_residue_blocks: bool,
    #[serde(default = "default_true")]
    pub residue_zigzag: bool,
}

impl Default for CdxmlBioSettings {
    fn default() -> Self {
        Self {
            amino_acid_termini: Some("HOH".to_string()),
            show_sequence_termini: true,
            show_sequence_bonds: true,
            show_sequence_unlinked_branches: false,
            show_residue_id: false,
            residue_wrap_count: 40,
            residue_block_count: 10,
            number_residue_blocks: false,
            residue_zigzag: true,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct CdxmlReactionSettings {
    pub rxn_autonumber_start: Option<String>,
    #[serde(default)]
    pub rxn_autonumber_conditions: bool,
    pub rxn_autonumber_style: Option<String>,
    pub rxn_autonumber_format: Option<String>,
}

impl Default for CdxmlReactionSettings {
    fn default() -> Self {
        Self {
            rxn_autonumber_start: Some("1".to_string()),
            rxn_autonumber_conditions: false,
            rxn_autonumber_style: Some("Roman".to_string()),
            rxn_autonumber_format: Some("(#)".to_string()),
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct CdxmlDocumentSettings {
    pub creation_program: Option<String>,
    pub name: Option<String>,
    pub bounding_box: Option<[f32; 4]>,
    pub window_position: Option<[f32; 2]>,
    pub window_size: Option<[f32; 2]>,
    pub window_is_zoomed: bool,
    pub magnification: Option<f32>,
    pub print_margins: Option<[f32; 4]>,
    pub mac_print_info: Option<String>,
    pub fix_in_place_extent: Option<[f32; 2]>,
    pub color: usize,
    pub bgcolor: usize,
    pub bond_length: f32,
    pub line_width: f32,
    pub bold_width: f32,
    pub bond_spacing: f32,
    pub bond_spacing_abs: Option<f32>,
    pub hash_spacing: f32,
    pub margin_width: f32,
    pub chain_angle: f32,
    pub label_font: Option<String>,
    pub label_font_name: Option<String>,
    pub label_size: f32,
    pub label_face: u32,
    pub label_justification: String,
    pub caption_font: Option<String>,
    pub caption_font_name: Option<String>,
    pub caption_size: f32,
    pub caption_face: u32,
    pub caption_justification: String,
    pub fractional_widths: bool,
    pub interpret_chemically: bool,
    pub display_flags: CdxmlDisplayFlags,
    pub bio_settings: CdxmlBioSettings,
    pub reaction_settings: CdxmlReactionSettings,
    pub chem_props: HashMap<String, String>,
    pub extra_attributes: HashMap<String, String>,
}

impl Default for CdxmlDocumentSettings {
    fn default() -> Self {
        Self {
            creation_program: Some("ChemDraw-RS".to_string()),
            name: None,
            bounding_box: None,
            window_position: None,
            window_size: None,
            window_is_zoomed: false,
            magnification: Some(1000.0),
            print_margins: Some([36.0, 36.0, 36.0, 36.0]),
            mac_print_info: None,
            fix_in_place_extent: None,
            color: 0,
            bgcolor: 1,
            bond_length: 30.0,
            line_width: 1.0,
            bold_width: 4.0,
            bond_spacing: 12.0,
            bond_spacing_abs: None,
            hash_spacing: 2.7,
            margin_width: 2.0,
            chain_angle: 120.0,
            label_font: None,
            label_font_name: Some("Arial".to_string()),
            label_size: 10.0,
            label_face: 96,
            label_justification: "Auto".to_string(),
            caption_font: None,
            caption_font_name: Some("Arial".to_string()),
            caption_size: 10.0,
            caption_face: 0,
            caption_justification: "Left".to_string(),
            fractional_widths: true,
            interpret_chemically: true,
            display_flags: CdxmlDisplayFlags::default(),
            bio_settings: CdxmlBioSettings::default(),
            reaction_settings: CdxmlReactionSettings::default(),
            chem_props: HashMap::new(),
            extra_attributes: HashMap::new(),
        }
    }
}

impl CdxmlDocumentSettings {
    pub fn apply_to_style(&self, style: &mut ChemicalStyle) {
        style.bond_length = self.bond_length;
        style.bond_stroke_width = self.line_width;
        style.bold_width = self.bold_width;
        style.double_bond_spacing = match self.bond_spacing_abs {
            Some(v) if v > 0.0 => v,
            _ => (self.bond_length * (self.bond_spacing / 100.0)).max(1.0),
        };
        style.hash_spacing = self.hash_spacing;
        style.atom_label_margin = self.margin_width;
        style.atom_font_size = self.label_size;
    }
}
