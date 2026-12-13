//! Tag Handler for `<b>` (Chemical Bonds)
//!
//! Parses bond connectivity (`B`, `E`, `Connectivity`), order (single/double/triple/aromatic),
//! stereochemistry display (`WedgeBegin`, `HashEnd`, `Wavy`, `Dative`, `Bold`),
//! double bond placement (`DoublePosition`), crossing bonds, highlights, and bond colors.

use super::tag_color::lookup_color;
use super::tag_crossing_bond::parse_crossing_bonds;
use crate::cdxml::tree::XmlNode;
use crate::model::{BondType, CdxmlDocument, Molecule};
use std::collections::HashMap;

/// Traverse all `<b>` chemical bond elements across the CDXML tree
pub fn traverse_cdxml_bonds<'a>(
    node: &'a XmlNode<'a>,
    mol: &mut Molecule,
    doc: &CdxmlDocument,
    in_contracted_n: bool,
    id_map: &HashMap<usize, usize>,
) {
    if node.tag == "b" {
        if in_contracted_n {
            return;
        }
        let cdxml_id = node
            .attr("id")
            .and_then(|s| s.parse::<usize>().ok())
            .unwrap_or(0);
        let z = node
            .attr("Z")
            .and_then(|s| s.parse::<usize>().ok())
            .unwrap_or(0);
        let sn = node.attr("B").and_then(|s| s.parse::<usize>().ok());
        let en = node.attr("E").and_then(|s| s.parse::<usize>().ok());
        let order_str = node.attr("Order").unwrap_or("1");
        let display_str = node.attr("Display").unwrap_or("");
        let display2_str = node.attr("Display2").unwrap_or("");
        let double_pos_str = node.attr("DoublePosition");
        let connectivity = node.attr("Connectivity").map(|s| s.to_string());
        let hash_spacing = node.attr("HashSpacing").and_then(|s| s.parse::<f32>().ok());
        let line_width = node.attr("LineWidth").and_then(|s| s.parse::<f32>().ok());
        let bold_width = node.attr("BoldWidth").and_then(|s| s.parse::<f32>().ok());

        let bond_len_local = node
            .attr("BondLength")
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(doc.style.bond_length);
        let double_spacing = node
            .attr("BondSpacingAbs")
            .and_then(|s| s.parse::<f32>().ok())
            .filter(|&v| v > 0.0)
            .or_else(|| {
                node.attr("BondSpacing")
                    .and_then(|s| s.parse::<f32>().ok())
                    .map(|pct| (bond_len_local * (pct / 100.0)).max(1.0))
            });

        let (bond_type, swap_endpoints) = match display_str {
            "WedgedSolidBegin" | "WedgeBegin" => (BondType::Wedge, false),
            "WedgedSolidEnd" | "WedgeEnd" => (BondType::Wedge, true),
            "HollowWedgeBegin" => (BondType::HollowWedge, false),
            "HollowWedgeEnd" => (BondType::HollowWedge, true),
            "WedgedHashBegin" | "HashBegin" => (BondType::Hash, false),
            "WedgedHashEnd" | "HashEnd" => (BondType::Hash, true),
            "Hash" => (BondType::HashParallel, false),
            "DoubleBold" => (BondType::BoldDouble, false),
            "DoubleDashed" => (BondType::DoubleDashed, false),
            "Bold" => {
                if order_str == "2" {
                    (BondType::BoldDouble, false)
                } else {
                    (BondType::Bold, false)
                }
            }
            "Dash" => {
                if order_str == "2" {
                    (BondType::DashedDouble, false)
                } else if display2_str == "Dot" {
                    (BondType::Dotted, false)
                } else {
                    (BondType::HashedLine, false)
                }
            }
            "Dot" | "Dotted" => (BondType::Dotted, false),
            "Wavy" => (BondType::Wavy, false),
            "Dative" => (BondType::Dative, false),
            "DoubleEither" => (BondType::DoubleEither, false),
            "Any" => (BondType::Any, false),
            _ => match order_str {
                "dative" | "Dative" | "coordinate" | "Coordinate" => (BondType::Dative, false),
                "2" => {
                    if display2_str == "Dash" {
                        (BondType::DashedDouble, false)
                    } else {
                        (BondType::Double, false)
                    }
                }
                "2.5" => {
                    if display2_str == "Dash" || display_str == "Dash" {
                        (BondType::Aromatic, false)
                    } else {
                        (BondType::Double, false)
                    }
                }
                "3" => (BondType::Triple, false),
                "4" => (BondType::Quadruple, false),
                "0.5" => (BondType::Aromatic, false),
                "any" | "Any" => (BondType::Any, false),
                "single or double" => (BondType::SingleOrDouble, false),
                "single or aromatic" => (BondType::SingleOrAromatic, false),
                "double or aromatic" => (BondType::DoubleOrAromatic, false),
                "1.5" => {
                    if display2_str == "Dash" || display_str == "Dash" {
                        (BondType::Aromatic, false)
                    } else {
                        (BondType::Single, false)
                    }
                }
                _ => (BondType::Single, false),
            },
        };

        let order_val = order_str.parse::<f32>().unwrap_or(bond_type.order() as f32);
        let bond_color = lookup_color(node.attr("color"), &doc.color_table);
        let highlight_color = lookup_color(node.attr("highlightColor"), &doc.color_table);
        let crossing_bond_ids = parse_crossing_bonds(node.attr("CrossingBonds"));

        if let (Some(s_id), Some(e_id)) = (sn, en) {
            if let (Some(&src), Some(&tgt)) = (id_map.get(&s_id), id_map.get(&e_id)) {
                let (b_src, b_tgt) = if swap_endpoints {
                    (tgt, src)
                } else {
                    (src, tgt)
                };
                let bond_id = mol.add_bond(b_src, b_tgt, bond_type);
                if let Some(b) = mol.bonds.iter_mut().find(|b| b.id == bond_id) {
                    b.z = z;
                    b.cdxml_id = cdxml_id;
                    if !display_str.is_empty() {
                        b.display = Some(display_str.to_string());
                    }
                    b.double_position = double_pos_str.map(|s| s.to_string());
                    b.connectivity = connectivity;
                    b.hash_spacing = hash_spacing;
                    b.double_spacing = double_spacing;
                    b.line_width = line_width;
                    b.bold_width = bold_width;
                    b.order_value = order_val;
                    b.color = bond_color;
                    b.highlight_color = highlight_color;
                    b.crossing_bond_ids = crossing_bond_ids;
                }
            }
        }
    } else if node.tag == "n" {
        for child in &node.children {
            traverse_cdxml_bonds(child, mol, doc, true, id_map);
        }
    } else {
        for child in &node.children {
            traverse_cdxml_bonds(child, mol, doc, in_contracted_n, id_map);
        }
    }
}
