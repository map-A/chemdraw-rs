//! Tag Handler for `<table>`
//!
//! Parses ChemDraw multi-cell tables (`<table>`), fills table background when
//! document `bgcolor` is non-white (`!= 1`), and delegates cell borders to `tag_border`.

use super::tag_border::parse_cell_borders;
use super::tag_graphic::parse_bbox;
use crate::cdxml::tree::XmlNode;
use crate::model::GraphicEntity;

/// Extract table background (when `doc_bgcolor != 1`) and cell borders inside a `<table>` node
pub fn parse_table_borders(
    table_node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    doc_bgcolor: usize,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let table_color_idx = table_node
        .attr("color")
        .and_then(|s| s.parse::<usize>().ok());
    let table_z = table_node
        .attr("Z")
        .and_then(|s| s.parse::<usize>().ok())
        .unwrap_or(z);

    if doc_bgcolor != 1 && table_node.attr("BoundingBox").is_some() {
        let bounds = parse_bbox(table_node.attr("BoundingBox"), offset);
        graphics.push((
            0,
            GraphicEntity::Rectangle {
                id: *next_id,
                bounds,
                stroke_width: 0.0,
                filled: true,
                dashed: false,
                color_idx: Some(doc_bgcolor),
                fill_color_idx: Some(doc_bgcolor),
                corner_radius: None,
                shaded: false,
                shadow_size: None,
                shadow_dir: None,
            },
        ));
        *next_id += 1;
    }

    for child in &table_node.children {
        if child.tag == "page" {
            parse_cell_borders(child, offset, table_color_idx, table_z, next_id, graphics);
        }
    }
}
