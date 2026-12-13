//! CDXML `<CDXML ...>` Root Settings XML Parser
//!
//! Re-exports canonical settings structs from `chemdraw_xcdx::model::settings`
//! and parses XML root attributes into `CdxmlDocumentSettings`.

pub use chemdraw_xcdx::model::settings::{
    CdxmlBioSettings, CdxmlDisplayFlags, CdxmlDocumentSettings, CdxmlReactionSettings,
};

use super::tree::XmlNode;
use std::collections::HashMap;

pub fn parse_cdxml_document_settings(
    node: &XmlNode,
    font_table: &HashMap<String, String>,
) -> CdxmlDocumentSettings {
    let mut s = CdxmlDocumentSettings::default();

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
            "color" => {
                if let Ok(val) = v.parse::<usize>() {
                    s.color = val;
                }
            }
            "bgcolor" => {
                if let Ok(val) = v.parse::<usize>() {
                    s.bgcolor = val;
                }
            }
            "BondLength" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.bond_length = val;
                }
            }
            "LineWidth" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.line_width = val;
                }
            }
            "BoldWidth" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.bold_width = val;
                }
            }
            "BondSpacing" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.bond_spacing = val;
                }
            }
            "BondSpacingAbs" => s.bond_spacing_abs = v.parse::<f32>().ok(),
            "HashSpacing" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.hash_spacing = val;
                }
            }
            "MarginWidth" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.margin_width = val;
                }
            }
            "ChainAngle" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.chain_angle = val;
                }
            }
            "LabelFont" => {
                s.label_font = Some(v.to_string());
                s.label_font_name = font_table.get(*v).cloned().or(s.label_font_name);
            }
            "LabelSize" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.label_size = val;
                }
            }
            "LabelFace" => {
                if let Ok(val) = v.parse::<u32>() {
                    s.label_face = val;
                }
            }
            "LabelJustification" => s.label_justification = v.to_string(),
            "CaptionFont" => {
                s.caption_font = Some(v.to_string());
                s.caption_font_name = font_table.get(*v).cloned().or(s.caption_font_name);
            }
            "CaptionSize" => {
                if let Ok(val) = v.parse::<f32>() {
                    s.caption_size = val;
                }
            }
            "CaptionFace" => {
                if let Ok(val) = v.parse::<u32>() {
                    s.caption_face = val;
                }
            }
            "CaptionJustification" => s.caption_justification = v.to_string(),
            "FractionalWidths" => s.fractional_widths = parse_bool(v),
            "InterpretChemically" => s.interpret_chemically = parse_bool(v),
            "ShowAtomQuery" => s.display_flags.show_atom_query = parse_bool(v),
            "ShowAtomStereo" => s.display_flags.show_atom_stereo = parse_bool(v),
            "ShowAtomEnhancedStereo" => s.display_flags.show_atom_enhanced_stereo = parse_bool(v),
            "ShowAtomNumber" => s.display_flags.show_atom_number = parse_bool(v),
            "ShowBondQuery" => s.display_flags.show_bond_query = parse_bool(v),
            "ShowBondRxn" => s.display_flags.show_bond_rxn = parse_bool(v),
            "ShowBondStereo" => s.display_flags.show_bond_stereo = parse_bool(v),
            "ShowTerminalCarbonLabels" => {
                s.display_flags.show_terminal_carbon_labels = parse_bool(v)
            }
            "ShowNonTerminalCarbonLabels" => {
                s.display_flags.show_non_terminal_carbon_labels = parse_bool(v)
            }
            "HideImplicitHydrogens" => s.display_flags.hide_implicit_hydrogens = parse_bool(v),
            "ShowPrimeLabels" => s.display_flags.show_prime_labels = parse_bool(v),
            "AminoAcidTermini" => s.bio_settings.amino_acid_termini = Some(v.to_string()),
            "ShowSequenceTermini" => s.bio_settings.show_sequence_termini = parse_bool(v),
            "ShowSequenceBonds" => s.bio_settings.show_sequence_bonds = parse_bool(v),
            "ShowSequenceUnlinkedBranches" => {
                s.bio_settings.show_sequence_unlinked_branches = parse_bool(v)
            }
            "ShowResidueID" => s.bio_settings.show_residue_id = parse_bool(v),
            "ResidueWrapCount" => {
                if let Ok(val) = v.parse::<u32>() {
                    s.bio_settings.residue_wrap_count = val;
                }
            }
            "ResidueBlockCount" => {
                if let Ok(val) = v.parse::<u32>() {
                    s.bio_settings.residue_block_count = val;
                }
            }
            "NumberResidueBlocks" => s.bio_settings.number_residue_blocks = parse_bool(v),
            "ResidueZigZag" => s.bio_settings.residue_zigzag = parse_bool(v),
            "RxnAutonumberStart" => s.reaction_settings.rxn_autonumber_start = Some(v.to_string()),
            "RxnAutonumberConditions" => {
                s.reaction_settings.rxn_autonumber_conditions = parse_bool(v)
            }
            "RxnAutonumberStyle" => s.reaction_settings.rxn_autonumber_style = Some(v.to_string()),
            "RxnAutonumberFormat" => {
                s.reaction_settings.rxn_autonumber_format = Some(v.to_string())
            }
            key if key.starts_with("ChemProp") => {
                s.chem_props.insert(key.to_string(), v.to_string());
            }
            _ => {
                s.extra_attributes.insert(k.to_string(), v.to_string());
            }
        }
    }

    s
}

fn parse_bool(s: &str) -> bool {
    let lower = s.trim().to_ascii_lowercase();
    lower == "yes" || lower == "true" || lower == "1"
}

fn parse_vec2(s: &str) -> Option<[f32; 2]> {
    let parts: Vec<f32> = s
        .split_whitespace()
        .filter_map(|p| p.parse().ok())
        .collect();
    if parts.len() >= 2 {
        Some([parts[0], parts[1]])
    } else {
        None
    }
}

fn parse_vec4(s: &str) -> Option<[f32; 4]> {
    let parts: Vec<f32> = s
        .split_whitespace()
        .filter_map(|p| p.parse().ok())
        .collect();
    if parts.len() >= 4 {
        Some([
            parts[0].min(parts[2]),
            parts[1].min(parts[3]),
            parts[0].max(parts[2]),
            parts[1].max(parts[3]),
        ])
    } else {
        None
    }
}
