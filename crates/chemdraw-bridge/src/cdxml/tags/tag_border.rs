//! Tag Handler for `<border>`
//!
//! Parses per-side cell border lines (`<border Side="left|top|bottom|right" LineWidth="...">`)
//! inside table cell `<page>` containers.

use crate::cdxml::tree::XmlNode;
use crate::model::GraphicEntity;

/// Parse `<border>` lines within a table cell `<page>` using the cell's parent-space bounding box
pub fn parse_cell_borders(
    cell_page_node: &XmlNode,
    table_offset: [f32; 2],
    table_color_idx: Option<usize>,
    z: usize,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let bounds_str = cell_page_node
        .attr("BoundsInParent")
        .or_else(|| cell_page_node.attr("BoundingBox"));

    let parts: Vec<f32> = bounds_str
        .unwrap_or("")
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    if parts.len() < 4 {
        return;
    }

    let min_x = parts[0].min(parts[2]) + table_offset[0];
    let min_y = parts[1].min(parts[3]) + table_offset[1];
    let max_x = parts[0].max(parts[2]) + table_offset[0];
    let max_y = parts[1].max(parts[3]) + table_offset[1];

    for child in &cell_page_node.children {
        if child.tag == "border" {
            let line_width = child
                .attr("LineWidth")
                .and_then(|s| s.parse::<f32>().ok())
                .unwrap_or(1.0);
            if line_width <= 0.0 {
                continue;
            }
            let color_idx = child
                .attr("color")
                .and_then(|s| s.parse::<usize>().ok())
                .or(table_color_idx);
            let border_z = child
                .attr("Z")
                .and_then(|s| s.parse::<usize>().ok())
                .unwrap_or(z);

            let side = child.attr("Side").unwrap_or("").trim().to_ascii_lowercase();
            let (start, end) = match side.as_str() {
                "left" => ([min_x, min_y], [min_x, max_y]),
                "right" => ([max_x, min_y], [max_x, max_y]),
                "top" => ([min_x, min_y], [max_x, min_y]),
                "bottom" => ([min_x, max_y], [max_x, max_y]),
                _ => continue,
            };

            let dashed = child
                .attr("LineType")
                .map_or(false, |lt| lt.contains("Dashed"));
            graphics.push((
                border_z,
                GraphicEntity::Line {
                    id: *next_id,
                    start,
                    end,
                    stroke_width: line_width,
                    dashed,
                    color_idx,
                },
            ));
            *next_id += 1;
        }
    }
}
