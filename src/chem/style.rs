use serde::{Deserialize, Serialize};

/// Standard Chemical Publication Journal Styles
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, Default)]
pub enum JournalPreset {
    #[default]
    ACS1996,  // ACS Document 1996 (JACS, JOC, Org. Lett., Biochemistry)
    RSC,      // Royal Society of Chemistry (Chem. Sci., Chem. Commun.)
    Wiley,    // Wiley-VCH (Angewandte Chemie, Chem. Eur. J.)
    Nature,   // Nature Chemistry / Nature Portfolio
    Custom,   // User customized parameters
}

impl JournalPreset {
    pub fn name(&self) -> &'static str {
        match self {
            JournalPreset::ACS1996 => "ACS Document 1996 (JACS)",
            JournalPreset::RSC => "RSC Journals (Chem. Sci.)",
            JournalPreset::Wiley => "Wiley (Angewandte Chemie)",
            JournalPreset::Nature => "Nature Chemistry",
            JournalPreset::Custom => "Custom Settings (自定义)",
        }
    }
}

/// Chemical Structure Layout & Typography Style Settings
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ChemicalStyle {
    pub preset: JournalPreset,
    /// Atom label font size in points (e.g. 10.0 pt for ACS)
    pub atom_font_size: f32,
    /// Standard bond length in canvas pixels (e.g. 42.0 px for ACS 14.4 pt)
    pub bond_length: f32,
    /// Normal bond stroke width in pixels (e.g. 1.8 px for ACS 0.6 pt)
    pub bond_stroke_width: f32,
    /// Bold / Wedge bond width in pixels (e.g. 5.5 px for ACS 2.0 pt)
    pub bold_width: f32,
    /// Distance offset between parallel double bonds
    pub double_bond_spacing: f32,
    /// Hash rung spacing for stereo hash bonds
    pub hash_spacing: f32,
    /// Atom text label background white cutout padding
    pub atom_label_margin: f32,
    /// Show carbon labels on terminal carbons (e.g. CH3)
    pub show_terminal_carbons: bool,
}

impl Default for ChemicalStyle {
    fn default() -> Self {
        Self::acs_1996()
    }
}

impl ChemicalStyle {
    /// ACS Document 1996 Standard:
    /// - Font: Arial / Helvetica 10 pt
    /// - Chain angle: 120 deg
    /// - Bond length: 14.4 pt (5.08 mm, ~42 px)
    /// - Bond width: 0.6 pt (~1.8 px)
    /// - Bold width: 2.0 pt (~5.5 px)
    /// - Double bond spacing: 18% of bond length (~4.8 px)
    /// - Margin width: 1.6 pt (~4.5 px)
    pub fn acs_1996() -> Self {
        Self {
            preset: JournalPreset::ACS1996,
            atom_font_size: 11.5,
            bond_length: 42.0,
            bond_stroke_width: 1.8,
            bold_width: 5.5,
            double_bond_spacing: 4.8,
            hash_spacing: 3.0,
            atom_label_margin: 9.5,
            show_terminal_carbons: false,
        }
    }

    /// RSC Standard:
    /// - Font: Arial 9 pt
    /// - Bond length: 18 pt (~50 px)
    /// - Bond width: 0.6 pt (~1.8 px)
    pub fn rsc() -> Self {
        Self {
            preset: JournalPreset::RSC,
            atom_font_size: 10.0,
            bond_length: 50.0,
            bond_stroke_width: 1.8,
            bold_width: 5.5,
            double_bond_spacing: 5.2,
            hash_spacing: 3.2,
            atom_label_margin: 8.5,
            show_terminal_carbons: false,
        }
    }

    /// Wiley (Angewandte Chemie) Standard:
    /// - Font: Arial 10 pt
    /// - Bond length: 17 pt (~48 px)
    /// - Bond width: 0.6 pt (~1.8 px)
    pub fn wiley() -> Self {
        Self {
            preset: JournalPreset::Wiley,
            atom_font_size: 11.0,
            bond_length: 48.0,
            bond_stroke_width: 1.8,
            bold_width: 5.5,
            double_bond_spacing: 5.0,
            hash_spacing: 3.0,
            atom_label_margin: 9.0,
            show_terminal_carbons: false,
        }
    }

    /// Nature Chemistry Standard:
    /// - Font: Helvetica 8.5 pt
    /// - Bond length: 15 pt (~44 px)
    pub fn nature() -> Self {
        Self {
            preset: JournalPreset::Nature,
            atom_font_size: 9.5,
            bond_length: 44.0,
            bond_stroke_width: 1.6,
            bold_width: 5.0,
            double_bond_spacing: 4.5,
            hash_spacing: 2.8,
            atom_label_margin: 8.0,
            show_terminal_carbons: false,
        }
    }

    pub fn apply_preset(&mut self, preset: JournalPreset) {
        match preset {
            JournalPreset::ACS1996 => *self = Self::acs_1996(),
            JournalPreset::RSC => *self = Self::rsc(),
            JournalPreset::Wiley => *self = Self::wiley(),
            JournalPreset::Nature => *self = Self::nature(),
            JournalPreset::Custom => self.preset = JournalPreset::Custom,
        }
    }
}
