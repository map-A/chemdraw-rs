use serde::{Deserialize, Serialize};

/// Standard Chemical Publication Journal Styles matching ChemDraw Stationery
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, Default)]
pub enum JournalPreset {
    #[default]
    ACS1996,  // ACS Document 1996 (JACS, JOC, Org. Lett., Biochemistry)
    RSC,      // Royal Society of Chemistry (Chem. Sci., Chem. Commun.)
    Wiley,    // Wiley-VCH (Angewandte Chemie, Chem. Eur. J.)
    Nature,   // Nature Chemistry / Nature Portfolio
    DarkMode, // Dark Mode (high-contrast for dark canvases)
    Slide,    // Presentation Slide (heavy lines & large fonts for PPT)
    Custom,   // User customized parameters
}

impl JournalPreset {
    pub fn name(&self) -> &'static str {
        match self {
            JournalPreset::ACS1996 => "ACS Document 1996 (JACS)",
            JournalPreset::RSC => "RSC Journals (Chem. Sci.)",
            JournalPreset::Wiley => "Wiley (Angewandte Chemie)",
            JournalPreset::Nature => "Nature Chemistry",
            JournalPreset::DarkMode => "Dark Mode (深色模式)",
            JournalPreset::Slide => "Presentation Slide (演示文稿)",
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
    /// Standard chain angle in degrees (usually 120.0)
    #[serde(default = "default_chain_angle")]
    pub chain_angle_deg: f32,
    /// Show carbon labels on terminal carbons (e.g. CH3)
    #[serde(default)]
    pub show_terminal_carbons: bool,
    /// Show atom topology / NMR sequence numbers
    #[serde(default)]
    pub show_atom_numbers: bool,
    /// Show CIP (R/S) and double bond (E/Z) stereochemical descriptors
    #[serde(default = "default_true")]
    pub show_stereochemistry: bool,
    /// Canvas background color
    #[serde(default = "default_bg_color")]
    pub bg_color: String,
    /// Canvas default foreground stroke color
    #[serde(default = "default_fg_color")]
    pub fg_color: String,
}

fn default_chain_angle() -> f32 {
    120.0
}
fn default_true() -> bool {
    true
}
fn default_bg_color() -> String {
    "#ffffff".to_string()
}
fn default_fg_color() -> String {
    "#0f172a".to_string()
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
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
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
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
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
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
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
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
        }
    }

    /// Presentation Slide Standard (thicker strokes for projected presentation)
    pub fn slide() -> Self {
        Self {
            preset: JournalPreset::Slide,
            atom_font_size: 14.0,
            bond_length: 56.0,
            bond_stroke_width: 2.8,
            bold_width: 7.5,
            double_bond_spacing: 6.5,
            hash_spacing: 4.0,
            atom_label_margin: 12.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
        }
    }

    /// Dark Mode Standard
    pub fn dark_mode() -> Self {
        Self {
            preset: JournalPreset::DarkMode,
            atom_font_size: 11.5,
            bond_length: 42.0,
            bond_stroke_width: 1.8,
            bold_width: 5.5,
            double_bond_spacing: 4.8,
            hash_spacing: 3.0,
            atom_label_margin: 9.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#1e293b".to_string(),
            fg_color: "#f8fafc".to_string(),
        }
    }

    pub fn apply_preset(&mut self, preset: JournalPreset) {
        match preset {
            JournalPreset::ACS1996 => *self = Self::acs_1996(),
            JournalPreset::RSC => *self = Self::rsc(),
            JournalPreset::Wiley => *self = Self::wiley(),
            JournalPreset::Nature => *self = Self::nature(),
            JournalPreset::Slide => *self = Self::slide(),
            JournalPreset::DarkMode => *self = Self::dark_mode(),
            JournalPreset::Custom => self.preset = JournalPreset::Custom,
        }
    }
}
