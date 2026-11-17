use serde::{Deserialize, Serialize};

/// Standard Chemical Publication Journal Styles matching ChemDraw Stationery (21 official presets)
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize, Default)]
pub enum JournalPreset {
    #[default]
    #[serde(alias = "ACS", alias = "ACS 1996")]
    ACS1996,
    #[serde(alias = "Adv. Synth. Catal.")]
    AdvSynthCatal,
    #[serde(alias = "Dark")]
    DarkMode,
    #[serde(alias = "IDraw")]
    IDrawStyles,
    #[serde(alias = "J. Chin. Chem. Soc.")]
    JChinChemSoc,
    #[serde(alias = "J. Het. Chem.")]
    JHetChem,
    #[serde(alias = "JMolMod1Col", alias = "J. Mol. Mod. 1 Col")]
    JMolMod1Col,
    #[serde(alias = "JMolMod2Col", alias = "J. Mol. Mod. 2 Col")]
    JMolMod2Col,
    LabeledMonomers,
    #[serde(alias = "Nature")]
    NatureResearch,
    #[serde(alias = "A4")]
    NewA4,
    NewDocument,
    #[serde(alias = "Slide")]
    NewSlide,
    Phytomedicine,
    RSC1Col,
    #[serde(alias = "RSC")]
    RSC2Col,
    #[serde(alias = "Science of Synthesis")]
    ScienceOfSynthesis,
    #[serde(alias = "ShowTerminalCarbonLabels")]
    ShowTerminalCarbons,
    #[serde(alias = "SynthesisSynlett", alias = "Synthesis", alias = "Synlett")]
    SynthesisSynlett,
    #[serde(alias = "Verlag Helv. Chim. Acta")]
    VerlagHelvChimActa,
    Wiley,
    Custom,
}

impl JournalPreset {
    pub fn name(&self) -> &'static str {
        match self {
            JournalPreset::ACS1996 => "ACS Document 1996 (JACS)",
            JournalPreset::AdvSynthCatal => "Adv. Synth. Catal. Document",
            JournalPreset::DarkMode => "Dark Mode (深色模式)",
            JournalPreset::IDrawStyles => "I Draw Styles (现代极简)",
            JournalPreset::JChinChemSoc => "J. Chin. Chem. Soc. Doc (中国化学会志)",
            JournalPreset::JHetChem => "J. Het. Chem (杂环化学)",
            JournalPreset::JMolMod1Col => "J. Mol. Mod. (1 Column 单栏)",
            JournalPreset::JMolMod2Col => "J. Mol. Mod. (2 Column 双栏)",
            JournalPreset::LabeledMonomers => "Labeled Monomers (单体标签)",
            JournalPreset::NatureResearch => "Nature Research Document",
            JournalPreset::NewA4 => "New A4 Document (标准 A4)",
            JournalPreset::NewDocument => "New Document (标准空白画卷)",
            JournalPreset::NewSlide => "New Slide (演示幻灯片 16:9)",
            JournalPreset::Phytomedicine => "Phytomedicine Document (植物医学)",
            JournalPreset::RSC1Col => "RSC (1 Column) Document (英国皇家化学会单栏)",
            JournalPreset::RSC2Col => "RSC (2 Column) Document (英国皇家化学会双栏)",
            JournalPreset::ScienceOfSynthesis => "Science of Synthesis (Thieme 合成大典)",
            JournalPreset::ShowTerminalCarbons => "Show Terminal Carbon Labels (显式末端碳)",
            JournalPreset::SynthesisSynlett => "SYNTHESIS, SYNLETT Document",
            JournalPreset::VerlagHelvChimActa => "Verlag Helv. Chim. Acta Doc (瑞士化学会志)",
            JournalPreset::Wiley => "Wiley Document (Angewandte Chemie)",
            JournalPreset::Custom => "Custom Settings (自定义)",
        }
    }

    pub fn cds_filename(&self) -> Option<&'static str> {
        match self {
            JournalPreset::ACS1996 => Some("ACS Document 1996.cds"),
            JournalPreset::AdvSynthCatal => Some("Adv. Synth. Catal. Document.cds"),
            JournalPreset::DarkMode => Some("Dark Mode.cds"),
            JournalPreset::IDrawStyles => Some("I Draw Styles.cds"),
            JournalPreset::JChinChemSoc => Some("J. Chin. Chem. Soc. Doc.cds"),
            JournalPreset::JHetChem => Some("J. Het. Chem.cds"),
            JournalPreset::JMolMod1Col => Some("J. Mol. Mod. (1 Column).cds"),
            JournalPreset::JMolMod2Col => Some("J. Mol. Mod. (2 Column).cds"),
            JournalPreset::LabeledMonomers => Some("Labeled Monomers.cds"),
            JournalPreset::NatureResearch => Some("Nature Research Document.cds"),
            JournalPreset::NewA4 => Some("New A4 Document.cds"),
            JournalPreset::NewDocument => Some("New Document.cds"),
            JournalPreset::NewSlide => Some("New Slide.cds"),
            JournalPreset::Phytomedicine => Some("Phytomedicine Document.cds"),
            JournalPreset::RSC1Col => Some("RSC (1 Column) Document.cds"),
            JournalPreset::RSC2Col => Some("RSC (2 Column) Document.cds"),
            JournalPreset::ScienceOfSynthesis => Some("Science of Synthesis.cds"),
            JournalPreset::ShowTerminalCarbons => Some("Show Terminal Carbon Labels.cds"),
            JournalPreset::SynthesisSynlett => Some("SYNTHESIS, SYNLETT Document.cds"),
            JournalPreset::VerlagHelvChimActa => Some("Verlag Helv. Chim. Acta Doc.cds"),
            JournalPreset::Wiley => Some("Wiley Document.cds"),
            JournalPreset::Custom => None,
        }
    }

    pub fn all_official_presets() -> &'static [JournalPreset] {
        &[
            JournalPreset::ACS1996,
            JournalPreset::AdvSynthCatal,
            JournalPreset::DarkMode,
            JournalPreset::IDrawStyles,
            JournalPreset::JChinChemSoc,
            JournalPreset::JHetChem,
            JournalPreset::JMolMod1Col,
            JournalPreset::JMolMod2Col,
            JournalPreset::LabeledMonomers,
            JournalPreset::NatureResearch,
            JournalPreset::NewA4,
            JournalPreset::NewDocument,
            JournalPreset::NewSlide,
            JournalPreset::Phytomedicine,
            JournalPreset::RSC1Col,
            JournalPreset::RSC2Col,
            JournalPreset::ScienceOfSynthesis,
            JournalPreset::ShowTerminalCarbons,
            JournalPreset::SynthesisSynlett,
            JournalPreset::VerlagHelvChimActa,
            JournalPreset::Wiley,
        ]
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
    /// Atom label font family (e.g. "Arial", "Helvetica")
    #[serde(default)]
    pub atom_font_family: Option<String>,
    /// Caption font family (e.g. "Times New Roman", "Arial")
    #[serde(default)]
    pub caption_font_family: Option<String>,
    /// Caption font size in points
    #[serde(default)]
    pub caption_font_size: Option<f32>,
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
    /// ACS Document 1996 Standard: 14.4 pt (42.0 px), Line: 0.6 pt (1.8 px), Bold: 2.0 pt (5.5 px)
    pub fn acs_1996() -> Self {
        Self {
            preset: JournalPreset::ACS1996,
            atom_font_size: 10.0,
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
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(10.0),
        }
    }

    /// Adv. Synth. Catal. Document: 17.0 pt (49.6 px), Line: 0.99 pt (3.0 px)
    pub fn adv_synth_catal() -> Self {
        Self {
            preset: JournalPreset::AdvSynthCatal,
            atom_font_size: 10.0,
            bond_length: 49.6,
            bond_stroke_width: 3.0,
            bold_width: 5.5,
            double_bond_spacing: 5.4,
            hash_spacing: 3.0,
            atom_label_margin: 9.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    /// Dark Mode: 14.4 pt (42.0 px), High Contrast Canvas
    pub fn dark_mode() -> Self {
        Self {
            preset: JournalPreset::DarkMode,
            atom_font_size: 10.0,
            bond_length: 42.0,
            bond_stroke_width: 3.6,
            bold_width: 6.8,
            double_bond_spacing: 4.8,
            hash_spacing: 3.0,
            atom_label_margin: 9.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#1e293b".to_string(),
            fg_color: "#f8fafc".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(10.0),
        }
    }

    /// I Draw Styles: 30.0 pt (87.5 px), Explicit Terminal Carbons
    pub fn idraw_styles() -> Self {
        Self {
            preset: JournalPreset::IDrawStyles,
            atom_font_size: 10.0,
            bond_length: 87.5,
            bond_stroke_width: 3.0,
            bold_width: 10.9,
            double_bond_spacing: 6.0,
            hash_spacing: 3.2,
            atom_label_margin: 11.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: true,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    /// J. Chin. Chem. Soc. Doc: 18.0 pt (52.5 px), Line: 0.99 pt (3.0 px)
    pub fn j_chin_chem_soc() -> Self {
        Self {
            preset: JournalPreset::JChinChemSoc,
            atom_font_size: 12.0,
            bond_length: 52.5,
            bond_stroke_width: 3.0,
            bold_width: 6.8,
            double_bond_spacing: 6.5,
            hash_spacing: 3.0,
            atom_label_margin: 11.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    /// J. Het. Chem: 10.8 pt (31.5 px), Compact Times New Roman
    pub fn j_het_chem() -> Self {
        Self {
            preset: JournalPreset::JHetChem,
            atom_font_size: 7.0,
            bond_length: 31.5,
            bond_stroke_width: 1.8,
            bold_width: 5.6,
            double_bond_spacing: 3.6,
            hash_spacing: 1.8,
            atom_label_margin: 6.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Times New Roman".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(7.0),
        }
    }

    /// J. Mol. Mod. (1 Column): 14.4 pt (42.0 px)
    pub fn j_mol_mod_1col() -> Self {
        Self {
            preset: JournalPreset::JMolMod1Col,
            atom_font_size: 10.0,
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
            atom_font_family: Some("Times New Roman".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(10.0),
        }
    }

    /// J. Mol. Mod. (2 Column): 14.4 pt (42.0 px)
    pub fn j_mol_mod_2col() -> Self {
        Self {
            preset: JournalPreset::JMolMod2Col,
            atom_font_size: 10.0,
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
            atom_font_family: Some("Times New Roman".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(10.0),
        }
    }

    /// Labeled Monomers: 14.4 pt (42.0 px)
    pub fn labeled_monomers() -> Self {
        Self {
            preset: JournalPreset::LabeledMonomers,
            atom_font_size: 10.0,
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
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(10.0),
        }
    }

    /// Nature Research Document: 10.8 pt (31.5 px) / Nature Chemistry: 15 pt (44.0 px)
    pub fn nature() -> Self {
        Self {
            preset: JournalPreset::NatureResearch,
            atom_font_size: 8.0,
            bond_length: 44.0,
            bond_stroke_width: 1.6,
            bold_width: 4.5,
            double_bond_spacing: 4.0,
            hash_spacing: 2.4,
            atom_label_margin: 7.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Helvetica".to_string()),
            caption_font_family: Some("Helvetica".to_string()),
            caption_font_size: Some(8.0),
        }
    }

    /// New A4 Document: 30.0 pt (87.5 px)
    pub fn new_a4() -> Self {
        Self {
            preset: JournalPreset::NewA4,
            atom_font_size: 10.0,
            bond_length: 87.5,
            bond_stroke_width: 2.0,
            bold_width: 6.0,
            double_bond_spacing: 5.0,
            hash_spacing: 3.0,
            atom_label_margin: 9.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    /// New Document (Standard ChemDraw Default): 30.0 pt (87.5 px)
    pub fn new_document() -> Self {
        Self {
            preset: JournalPreset::NewDocument,
            atom_font_size: 10.0,
            bond_length: 87.5,
            bond_stroke_width: 2.0,
            bold_width: 6.0,
            double_bond_spacing: 5.0,
            hash_spacing: 3.0,
            atom_label_margin: 9.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    /// New Slide (16:9 Presentation): 30.0 pt (87.5 px), heavy strokes
    pub fn slide() -> Self {
        Self {
            preset: JournalPreset::NewSlide,
            atom_font_size: 12.0,
            bond_length: 87.5,
            bond_stroke_width: 3.2,
            bold_width: 8.0,
            double_bond_spacing: 7.0,
            hash_spacing: 4.0,
            atom_label_margin: 12.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(16.0),
        }
    }

    /// Phytomedicine Document: 20.0 pt (58.3 px)
    pub fn phytomedicine() -> Self {
        Self {
            preset: JournalPreset::Phytomedicine,
            atom_font_size: 12.0,
            bond_length: 58.3,
            bond_stroke_width: 2.97,
            bold_width: 3.8,
            double_bond_spacing: 3.5,
            hash_spacing: 3.6,
            atom_label_margin: 7.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    /// RSC (1 Column) Document: 12.19 pt (35.5 px)
    pub fn rsc_1col() -> Self {
        Self {
            preset: JournalPreset::RSC1Col,
            atom_font_size: 7.0,
            bond_length: 35.5,
            bond_stroke_width: 1.4,
            bold_width: 4.5,
            double_bond_spacing: 4.8,
            hash_spacing: 2.5,
            atom_label_margin: 7.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(7.0),
        }
    }

    /// RSC (2 Column) Document: 12.19 pt (35.5 px)
    pub fn rsc_2col() -> Self {
        Self {
            preset: JournalPreset::RSC2Col,
            atom_font_size: 7.0,
            bond_length: 35.5,
            bond_stroke_width: 1.4,
            bold_width: 4.5,
            double_bond_spacing: 4.8,
            hash_spacing: 2.5,
            atom_label_margin: 7.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(7.0),
        }
    }

    /// Science of Synthesis: 17.01 pt (49.6 px)
    pub fn science_of_synthesis() -> Self {
        Self {
            preset: JournalPreset::ScienceOfSynthesis,
            atom_font_size: 10.0,
            bond_length: 49.6,
            bond_stroke_width: 2.3,
            bold_width: 5.5,
            double_bond_spacing: 5.4,
            hash_spacing: 3.0,
            atom_label_margin: 12.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(10.0),
        }
    }

    /// Show Terminal Carbon Labels: 30.0 pt (87.5 px)
    pub fn show_terminal_carbons() -> Self {
        Self {
            preset: JournalPreset::ShowTerminalCarbons,
            atom_font_size: 10.0,
            bond_length: 87.5,
            bond_stroke_width: 2.0,
            bold_width: 6.0,
            double_bond_spacing: 5.0,
            hash_spacing: 3.0,
            atom_label_margin: 9.5,
            chain_angle_deg: 120.0,
            show_terminal_carbons: true,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Times New Roman".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    /// SYNTHESIS, SYNLETT Document: 17.01 pt (49.6 px)
    pub fn synthesis_synlett() -> Self {
        Self {
            preset: JournalPreset::SynthesisSynlett,
            atom_font_size: 10.0,
            bond_length: 49.6,
            bond_stroke_width: 2.3,
            bold_width: 5.5,
            double_bond_spacing: 5.4,
            hash_spacing: 3.0,
            atom_label_margin: 8.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(10.0),
        }
    }

    /// Verlag Helv. Chim. Acta Doc: 17.01 pt (49.6 px)
    pub fn verlag_helv_chim_acta() -> Self {
        Self {
            preset: JournalPreset::VerlagHelvChimActa,
            atom_font_size: 10.0,
            bond_length: 49.6,
            bond_stroke_width: 1.8,
            bold_width: 5.5,
            double_bond_spacing: 4.5,
            hash_spacing: 2.5,
            atom_label_margin: 11.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    /// Wiley Document (Angewandte Chemie): 17.01 pt (49.6 px)
    pub fn wiley() -> Self {
        Self {
            preset: JournalPreset::Wiley,
            atom_font_size: 12.0,
            bond_length: 49.6,
            bond_stroke_width: 2.2,
            bold_width: 6.5,
            double_bond_spacing: 5.4,
            hash_spacing: 3.2,
            atom_label_margin: 11.0,
            chain_angle_deg: 120.0,
            show_terminal_carbons: false,
            show_atom_numbers: false,
            show_stereochemistry: true,
            bg_color: "#ffffff".to_string(),
            fg_color: "#0f172a".to_string(),
            atom_font_family: Some("Arial".to_string()),
            caption_font_family: Some("Arial".to_string()),
            caption_font_size: Some(12.0),
        }
    }

    pub fn apply_preset(&mut self, preset: JournalPreset) {
        match preset {
            JournalPreset::ACS1996 => *self = Self::acs_1996(),
            JournalPreset::AdvSynthCatal => *self = Self::adv_synth_catal(),
            JournalPreset::DarkMode => *self = Self::dark_mode(),
            JournalPreset::IDrawStyles => *self = Self::idraw_styles(),
            JournalPreset::JChinChemSoc => *self = Self::j_chin_chem_soc(),
            JournalPreset::JHetChem => *self = Self::j_het_chem(),
            JournalPreset::JMolMod1Col => *self = Self::j_mol_mod_1col(),
            JournalPreset::JMolMod2Col => *self = Self::j_mol_mod_2col(),
            JournalPreset::LabeledMonomers => *self = Self::labeled_monomers(),
            JournalPreset::NatureResearch => *self = Self::nature(),
            JournalPreset::NewA4 => *self = Self::new_a4(),
            JournalPreset::NewDocument => *self = Self::new_document(),
            JournalPreset::NewSlide => *self = Self::slide(),
            JournalPreset::Phytomedicine => *self = Self::phytomedicine(),
            JournalPreset::RSC1Col => *self = Self::rsc_1col(),
            JournalPreset::RSC2Col => *self = Self::rsc_2col(),
            JournalPreset::ScienceOfSynthesis => *self = Self::science_of_synthesis(),
            JournalPreset::ShowTerminalCarbons => *self = Self::show_terminal_carbons(),
            JournalPreset::SynthesisSynlett => *self = Self::synthesis_synlett(),
            JournalPreset::VerlagHelvChimActa => *self = Self::verlag_helv_chim_acta(),
            JournalPreset::Wiley => *self = Self::wiley(),
            JournalPreset::Custom => self.preset = JournalPreset::Custom,
        }
    }
}

/// Calculates depth-faded color matching ChemDraw's Page::CalculateDepthFadedColour
/// and CDColor::Fade algorithm.
///
/// If z_range is 0 or less than 1e-4, returns base color unmodified.
/// Fades towards background white ([255, 255, 255]) with maximum 75% fade ratio.
pub fn calculate_depth_faded_color(
    base_color: [u8; 4],
    z: f32,
    min_z: f32,
    max_z: f32,
) -> [u8; 4] {
    let z_range = max_z - min_z;
    if z_range <= 1e-4 {
        return base_color;
    }

    let clamped_z = z.clamp(min_z, max_z);
    // Official ChemDraw constant: maximum fade attenuation factor = 0.75
    // Nearest object (max_z) has 0 attenuation (100% original color).
    // Furthest object (min_z) has 0.75 attenuation towards white.
    let attenuation = ((max_z - clamped_z) / z_range) * 0.75;

    let fade_ch = |c: u8| -> u8 {
        let faded = (c as f32) + (255.0 - c as f32) * attenuation;
        faded.round().clamp(0.0, 255.0) as u8
    };

    [
        fade_ch(base_color[0]),
        fade_ch(base_color[1]),
        fade_ch(base_color[2]),
        base_color[3],
    ]
}

/// Rotates a 3D point around a centroid by Euler pitch (angle_x) and yaw (angle_y) in radians.
pub fn rotate_point_3d(point: [f32; 3], center: [f32; 3], angle_x: f32, angle_y: f32) -> [f32; 3] {
    // Translate to origin
    let mut x = point[0] - center[0];
    let mut y = point[1] - center[1];
    let mut z = point[2] - center[2];

    // Rotate around Y axis (Yaw - horizontal mouse motion)
    let cos_y = angle_y.cos();
    let sin_y = angle_y.sin();
    let x_new = x * cos_y + z * sin_y;
    let z_temp = -x * sin_y + z * cos_y;
    x = x_new;
    z = z_temp;

    // Rotate around X axis (Pitch - vertical mouse motion)
    let cos_x = angle_x.cos();
    let sin_x = angle_x.sin();
    let y_new = y * cos_x - z * sin_x;
    let z_new = y * sin_x + z * cos_x;
    y = y_new;
    z = z_new;

    // Translate back
    [x + center[0], y + center[1], z + center[2]]
}
