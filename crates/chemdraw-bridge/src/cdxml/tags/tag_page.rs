//! Tag Handler for `<page>`
//!
//! Parses CAD canvas page boundaries, page width/height, print margins, and multi-page layouts.

use crate::cdxml::tree::XmlNode;
use crate::model::CdxmlPage;

/// Parse attributes from `<page ...>` element into `CdxmlPage`
pub fn parse_page_node(page_node: &XmlNode, page: &mut CdxmlPage) {
    if let Some(id) = page_node.attr("id").and_then(|s| s.parse::<usize>().ok()) {
        page.id = id;
    }
    if let Some(bbox_str) = page_node.attr("BoundingBox") {
        let parts: Vec<f32> = bbox_str.split_whitespace().filter_map(|s| s.parse().ok()).collect();
        if parts.len() >= 4 {
            let min_x = parts[0].min(parts[2]);
            let min_y = parts[1].min(parts[3]);
            let max_x = parts[0].max(parts[2]);
            let max_y = parts[1].max(parts[3]);
            page.bounds = [min_x, min_y, max_x, max_y];
            page.width = (max_x - min_x).abs().max(100.0);
            page.height = (max_y - min_y).abs().max(100.0);
        }
    }
    if let Some(pm_str) = page_node.attr("PrintMargins") {
        let parts: Vec<f32> = pm_str.split_whitespace().filter_map(|s| s.parse().ok()).collect();
        if parts.len() >= 4 {
            page.print_margins = [parts[0], parts[1], parts[2], parts[3]];
        }
    }
    if let Some(w) = page_node.attr("Width").and_then(|s| s.parse::<f32>().ok()) {
        page.width = w;
    }
    if let Some(h) = page_node.attr("Height").and_then(|s| s.parse::<f32>().ok()) {
        page.height = h;
    }
}
