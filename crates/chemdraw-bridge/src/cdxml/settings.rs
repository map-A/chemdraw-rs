//! CDXML Document Settings, Header Attributes, and Environment Defaults
//!
//! Strongly-typed representation of the `<CDXML ...>` root element, capturing
//! all 76+ document-level settings, style metrics, flags, and color slots.

use super::tree::XmlNode;
use crate::model::ChemicalStyle;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

/// Stereochemistry, Query, and Structure display flags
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

/// Biopolymer, Sequence, and Residue display settings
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

/// Reaction autonumbering parameters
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

/// Complete document settings parsed from `<CDXML ...>`
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct CdxmlDocumentSettings {
    // Document identification & editor view state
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

    // Color slots
    pub color: usize,
    pub bgcolor: usize,

    // Chemical CAD Drawing metrics
    pub bond_length: f32,
    pub line_width: f32,
    pub bold_width: f32,
    pub bond_spacing: f32,
    pub bond_spacing_abs: Option<f32>,
    pub hash_spacing: f32,
    pub margin_width: f32,
    pub chain_angle: f32,

    // Font & Typography defaults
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

    // Stereochemistry, bio, and reaction configurations
    pub display_flags: CdxmlDisplayFlags,
    pub bio_settings: CdxmlBioSettings,
    pub reaction_settings: CdxmlReactionSettings,

    // Chemical property format templates
    pub chem_props: HashMap<String, String>,

    // Vendor / Custom extensions
    pub extra_attributes: HashMap<String, String>,
}

fn default_true() -> bool { true }
fn default_wrap_count() -> u32 { 40 }
fn default_block_count() -> u32 { 10 }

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
    /// Extract all attributes from the `<CDXML ...>` root element
    pub fn from_xml_node(node: &XmlNode, font_table: &HashMap<String, String>) -> Self {
        let mut s = Self::default();

        for (k, v) in &node.attrs {
            match *k {
                "CreationProgram" => s.creation_program = Some(v.to_string()),
                "Name" => s.name = Some(v.to_string()),
                "BoundingBox" => s.bounding_box = parse_vec4(v),
                "WindowPosition" => s.window_position = parse_vec2(v),
                "WindowSize" => s.window_size = parse_vec2(v),
                "WindowIsZoomed" => s.window_is_zoomed = parse_bool(v),
                "Magnification" => s.magnification = v.parse::<f32>().ok(),
                "PrintMargins" => s.print_margins = parse_vec4(v),
                "MacPrintInfo" => s.mac_print_info = Some(v.to_string()),
                "FixInPlaceExtent" => s.fix_in_place_extent = parse_vec2(v),

                "color" => if let Ok(val) = v.parse::<usize>() { s.color = val; },
                "bgcolor" => if let Ok(val) = v.parse::<usize>() { s.bgcolor = val; },

                "BondLength" => if let Ok(val) = v.parse::<f32>() { s.bond_length = val; },
                "LineWidth" => if let Ok(val) = v.parse::<f32>() { s.line_width = val; },
                "BoldWidth" => if let Ok(val) = v.parse::<f32>() { s.bold_width = val; },
                "BondSpacing" => if let Ok(val) = v.parse::<f32>() { s.bond_spacing = val; },
                "BondSpacingAbs" => s.bond_spacing_abs = v.parse::<f32>().ok(),
                "HashSpacing" => if let Ok(val) = v.parse::<f32>() { s.hash_spacing = val; },
                "MarginWidth" => if let Ok(val) = v.parse::<f32>() { s.margin_width = val; },
                "ChainAngle" => if let Ok(val) = v.parse::<f32>() { s.chain_angle = val; },

                "LabelFont" => {
                    s.label_font = Some(v.to_string());
                    s.label_font_name = font_table.get(*v).cloned().or(s.label_font_name);
                }
                "LabelSize" => if let Ok(val) = v.parse::<f32>() { s.label_size = val; },
                "LabelFace" => if let Ok(val) = v.parse::<u32>() { s.label_face = val; },
                "LabelJustification" => s.label_justification = v.to_string(),

                "CaptionFont" => {
                    s.caption_font = Some(v.to_string());
                    s.caption_font_name = font_table.get(*v).cloned().or(s.caption_font_name);
                }
                "CaptionSize" => if let Ok(val) = v.parse::<f32>() { s.caption_size = val; },
                "CaptionFace" => if let Ok(val) = v.parse::<u32>() { s.caption_face = val; },
                "CaptionJustification" => s.caption_justification = v.to_string(),

                "FractionalWidths" => s.fractional_widths = parse_bool(v),
                "InterpretChemically" => s.interpret_chemically = parse_bool(v),

                // Display flags
                "ShowAtomQuery" => s.display_flags.show_atom_query = parse_bool(v),
                "ShowAtomStereo" => s.display_flags.show_atom_stereo = parse_bool(v),
                "ShowAtomEnhancedStereo" => s.display_flags.show_atom_enhanced_stereo = parse_bool(v),
                "ShowAtomNumber" => s.display_flags.show_atom_number = parse_bool(v),
                "ShowBondQuery" => s.display_flags.show_bond_query = parse_bool(v),
                "ShowBondRxn" => s.display_flags.show_bond_rxn = parse_bool(v),
                "ShowBondStereo" => s.display_flags.show_bond_stereo = parse_bool(v),
                "ShowTerminalCarbonLabels" => s.display_flags.show_terminal_carbon_labels = parse_bool(v),
                "ShowNonTerminalCarbonLabels" => s.display_flags.show_non_terminal_carbon_labels = parse_bool(v),
                "HideImplicitHydrogens" => s.display_flags.hide_implicit_hydrogens = parse_bool(v),
                "ShowPrimeLabels" => s.display_flags.show_prime_labels = parse_bool(v),

                // Bio & Sequence settings
                "AminoAcidTermini" => s.bio_settings.amino_acid_termini = Some(v.to_string()),
                "ShowSequenceTermini" => s.bio_settings.show_sequence_termini = parse_bool(v),
                "ShowSequenceBonds" => s.bio_settings.show_sequence_bonds = parse_bool(v),
                "ShowSequenceUnlinkedBranches" => s.bio_settings.show_sequence_unlinked_branches = parse_bool(v),
                "ShowResidueID" => s.bio_settings.show_residue_id = parse_bool(v),
                "ResidueWrapCount" => if let Ok(val) = v.parse::<u32>() { s.bio_settings.residue_wrap_count = val; },
                "ResidueBlockCount" => if let Ok(val) = v.parse::<u32>() { s.bio_settings.residue_block_count = val; },
                "NumberResidueBlocks" => s.bio_settings.number_residue_blocks = parse_bool(v),
                "ResidueZigZag" => s.bio_settings.residue_zigzag = parse_bool(v),

                // Reaction settings
                "RxnAutonumberStart" => s.reaction_settings.rxn_autonumber_start = Some(v.to_string()),
                "RxnAutonumberConditions" => s.reaction_settings.rxn_autonumber_conditions = parse_bool(v),
                "RxnAutonumberStyle" => s.reaction_settings.rxn_autonumber_style = Some(v.to_string()),
                "RxnAutonumberFormat" => s.reaction_settings.rxn_autonumber_format = Some(v.to_string()),

                // Chemical Properties formatting
                key if key.starts_with("ChemProp") => {
                    s.chem_props.insert(key.to_string(), v.to_string());
                }

                // Vendor / extension attributes
                _ => {
                    s.extra_attributes.insert(k.to_string(), v.to_string());
                }
            }
        }

        s
    }

    /// Propagate CAD metrics into `ChemicalStyle`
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

fn parse_bool(s: &str) -> bool {
    let lower = s.trim().to_ascii_lowercase();
    lower == "yes" || lower == "true" || lower == "1"
}

fn parse_vec2(s: &str) -> Option<[f32; 2]> {
    let parts: Vec<f32> = s.split_whitespace().filter_map(|p| p.parse().ok()).collect();
    if parts.len() >= 2 {
        Some([parts[0], parts[1]])
    } else {
        None
    }
}

fn parse_vec4(s: &str) -> Option<[f32; 4]> {
    let parts: Vec<f32> = s.split_whitespace().filter_map(|p| p.parse().ok()).collect();
    if parts.len() >= 4 {
        Some([parts[0].min(parts[2]), parts[1].min(parts[3]), parts[0].max(parts[2]), parts[1].max(parts[3])])
    } else {
        None
    }
}
