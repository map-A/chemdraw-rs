//! Tag Handler for `<curve>`
//!
//! Parses cubic Bezier splines (`CurvePoints`), closed polygons/ribbons,
//! filled shapes, FadePercent shading/tint fill + stroke, dashed/bold styles, and terminal arrowheads.

use super::tag_color::resolve_fade_color;
use crate::cdxml::tree::XmlNode;
use crate::model::GraphicEntity;

/// Parse `<curve ...>` XML element into `GraphicEntity::Curve`
#[allow(clippy::too_many_arguments)]
pub fn parse_single_curve(
    node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    default_line_width: f32,
    default_bold_width: f32,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let pts_str = match node.attr("CurvePoints") {
        Some(s) => s,
        None => return,
    };
    let coords: Vec<f32> = pts_str
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    if coords.len() < 4 {
        return;
    }

    let raw_color_idx = node.attr("color").and_then(|s| s.parse::<usize>().ok());
    let fill_type = node.attr("FillType");
    let curve_bits = node
        .attr("CurveType")
        .and_then(|ct| ct.parse::<u32>().ok())
        .unwrap_or(0);
    let line_type = node.attr("LineType").unwrap_or("");

    let closed = node.attr("Closed") == Some("yes") || (curve_bits & 1) != 0;
    let dashed = line_type.contains("Dashed") || (curve_bits & 2) != 0;
    let bold = line_type.contains("Bold") || (curve_bits & 4) != 0;
    let shaded = fill_type == Some("Shaded") || (curve_bits & 256) != 0;
    let explicit_fill = shaded || fill_type == Some("Solid") || (curve_bits & 128) != 0;
    let has_fade = node.attr("FadePercent").is_some();

    let (filled, fill_color_idx, color_idx) = if explicit_fill {
        let col = if has_fade {
            resolve_fade_color(raw_color_idx, node.attr("FadePercent"), color_table)
        } else {
            raw_color_idx
        };
        (true, col, col)
    } else if closed && has_fade && fill_type != Some("None") {
        // Closed + FadePercent without explicit FillType: faded tint interior + full-color outline
        let f_col = resolve_fade_color(raw_color_idx, node.attr("FadePercent"), color_table);
        (true, f_col, raw_color_idx)
    } else {
        // Open curves (even with FadePercent or FillType present) render as full-color stroked lines
        (false, None, raw_color_idx)
    };

    let points: Vec<[f32; 2]> = coords
        .chunks_exact(2)
        .map(|c| [c[0] + offset[0], c[1] + offset[1]])
        .collect();

    let stroke_width = if bold {
        node.attr("BoldWidth")
            .or_else(|| node.attr("LineWidth"))
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(default_bold_width)
    } else {
        node.attr("LineWidth")
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(default_line_width)
    };

    let head_mod = node.attr("ArrowheadHead").unwrap_or("");
    let tail_mod = node.attr("ArrowheadTail").unwrap_or("");
    let arrow_head = node.attr("Head3D").is_some()
        || (!head_mod.is_empty() && head_mod != "None")
        || (!tail_mod.is_empty() && tail_mod != "None")
        || (curve_bits & 8) != 0
        || (curve_bits & 16) != 0;

    graphics.push((
        z,
        GraphicEntity::Curve {
            id: *next_id,
            points,
            arrow_head,
            stroke_width,
            filled,
            shaded,
            closed,
            dashed,
            color_idx,
            fill_color_idx,
        },
    ));
    *next_id += 1;
}
