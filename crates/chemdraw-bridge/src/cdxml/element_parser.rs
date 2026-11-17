//! CDXML Chemical Elements (Nodes & Bonds) Traversal and Topology Reconstruction
//!
//! Re-exports and orchestrates dedicated `<n>` (tag_node) and `<b>` (tag_bond) parsers.

use super::tags::tag_bond::traverse_cdxml_bonds;
use super::tags::tag_color::lookup_color as tag_lookup_color;
use super::tags::tag_node::traverse_cdxml_nodes;
pub use super::tags::tag_text::{
    atomic_number_to_symbol, infer_element_from_label, parse_text_spans_from_node,
    swap_right_justified_label,
};
use super::tree::XmlNode;
use crate::model::{CdxmlDocument, Molecule};
use std::collections::HashMap;

#[inline]
pub fn lookup_color(color_idx_str: Option<&str>, color_table: &[[f32; 3]]) -> Option<[f32; 3]> {
    tag_lookup_color(color_idx_str, color_table)
}

pub fn traverse_cdxml_elements<'a>(
    root: &'a XmlNode<'a>,
    mol: &mut Molecule,
    doc: &mut CdxmlDocument,
    font_table: &HashMap<String, String>,
    id_map: &mut HashMap<usize, usize>,
) {
    // Pass 1: Collect and position all atoms
    traverse_cdxml_nodes(root, mol, doc, font_table, false, [0.0, 0.0], id_map);

    // Pass 2: Connect all chemical bonds (guarantees both endpoints already exist in id_map)
    traverse_cdxml_bonds(root, mol, doc, false, id_map);
}
