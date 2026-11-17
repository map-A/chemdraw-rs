//! Tag Handler for `<fonttable>` and `<font>`
//!
//! Parses document-level font table mappings (id -> font family name)
//! with fallbacks to standard CAD fonts (Arial, Helvetica, Times New Roman, Symbol).

use crate::cdxml::tree::XmlNode;
use std::collections::HashMap;

/// Parse all `<font>` children inside `<fonttable>` node
pub fn parse_fonttable(ft_node: &XmlNode, font_table: &mut HashMap<String, String>) {
    for child in &ft_node.children {
        if child.tag == "font" {
            if let (Some(id), Some(name)) = (child.attr("id"), child.attr("name")) {
                font_table.insert(id.to_string(), name.to_string());
            }
        }
    }
}

/// Resolve font family name given an optional font id reference
pub fn resolve_font_name<'a>(
    font_id: Option<&str>,
    font_table: &'a HashMap<String, String>,
    default_font: &'a str,
) -> &'a str {
    if let Some(fid) = font_id {
        if let Some(name) = font_table.get(fid) {
            return name.as_str();
        }
    }
    default_font
}
