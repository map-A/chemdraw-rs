//! Tag Handler for `<arrow>`
//!
//! Parses reaction, mechanism, equilibrium, resonance, hollow block, headless,
//! and curved circular arrows with 3D head/tail endpoints, angular sweeps, and document LineWidth scaling.

use super::tag_color::resolve_fade_color;
use crate::cdxml::tree::XmlNode;
use crate::model::{ArrowType, GraphicEntity};

/// Parse `<arrow ...>` element into `GraphicEntity::Arrow`
#[allow(clippy::too_many_arguments)]
pub fn parse_single_arrow(
    node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    default_line_width: f32,
    default_bold_width: f32,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let raw_color_idx = node.attr("color").and_then(|s| s.parse::<usize>().ok());
    let has_fade = node.attr("FadePercent").is_some();
    let is_shaded = node.attr("FillType") == Some("Shaded");
    let color_idx = if is_shaded {
        resolve_fade_color(raw_color_idx, node.attr("FadePercent"), color_table)
    } else {
        raw_color_idx
    };
    let fill_color_idx = if has_fade && node.attr("FillType") != Some("Shaded") {
        resolve_fade_color(raw_color_idx, node.attr("FadePercent"), color_table)
    } else {
        None
    };

    let head_3d = node.attr("Head3D");
    let tail_3d = node.attr("Tail3D");
    let center_3d = node.attr("Center3D");
    let raw_angular_size = node.attr("AngularSize").and_then(|s| s.parse::<f32>().ok());

    let center = if let Some(c_str) = center_3d {
        let parts: Vec<f32> = c_str
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        if parts.len() >= 2 {
            Some([parts[0] + offset[0], parts[1] + offset[1]])
        } else {
            None
        }
    } else {
        None
    };

    let (Some(h_str), Some(t_str)) = (head_3d, tail_3d) else {
        return;
    };
    let h_parts: Vec<f32> = h_str
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    let t_parts: Vec<f32> = t_str
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    if h_parts.len() < 2 || t_parts.len() < 2 {
        return;
    }

    let raw_end = [h_parts[0] + offset[0], h_parts[1] + offset[1]];
    let raw_start = [t_parts[0] + offset[0], t_parts[1] + offset[1]];
    let line_type = node.attr("LineType").unwrap_or("");
    let is_bold = line_type.contains("Bold");
    let dashed = line_type.contains("Dashed");
    let base_lw = node
        .attr("LineWidth")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(default_line_width);
    let stroke_width = if is_bold {
        node.attr("BoldWidth")
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(default_bold_width)
    } else {
        base_lw
    };
    let lw_scale = base_lw.max(0.25);

    let arrow_type_str = node.attr("ArrowheadType").unwrap_or("Solid");
    let head_mod = node.attr("ArrowheadHead").unwrap_or("");
    let tail_mod = node.attr("ArrowheadTail").unwrap_or("");
    let has_head = !head_mod.is_empty() && head_mod != "None";
    let has_tail = !tail_mod.is_empty() && tail_mod != "None";

    let mut start = raw_start;
    let mut end = raw_end;
    let mut angular_size = raw_angular_size;

    let arrow_type = if arrow_type_str == "Hollow" {
        if has_tail && !has_head {
            std::mem::swap(&mut start, &mut end);
            angular_size = angular_size.map(|a| -a);
        }
        ArrowType::Hollow
    } else if arrow_type_str == "Equilibrium"
        || (head_mod.contains("Half") && tail_mod.contains("Half"))
    {
        ArrowType::Equilibrium
    } else if arrow_type_str == "Resonance" || (has_head && has_tail) {
        ArrowType::Resonance
    } else if arrow_type_str == "RetroSynthetic" || arrow_type_str == "Retrosynthetic" {
        ArrowType::Retrosynthetic
    } else if has_tail && !has_head {
        std::mem::swap(&mut start, &mut end);
        angular_size = angular_size.map(|a| -a);
        match tail_mod {
            "HalfLeft" => ArrowType::HalfLeft,
            "HalfRight" => ArrowType::HalfRight,
            _ => ArrowType::Full,
        }
    } else if has_head {
        match head_mod {
            "HalfLeft" => ArrowType::HalfLeft,
            "HalfRight" => ArrowType::HalfRight,
            _ => ArrowType::Full,
        }
    } else {
        ArrowType::NoHead
    };

    let parse_scaled = |attr_val: Option<&str>| -> Option<f32> {
        attr_val
            .and_then(|s| s.parse::<f32>().ok())
            .map(|v| if v > 50.0 { (v / 100.0) * lw_scale } else { v })
    };
    let head_size = parse_scaled(
        node.attr("HeadSize")
            .or_else(|| node.attr("ArrowheadHeadWidth")),
    )
    .unwrap_or(10.0 * lw_scale);
    let head_width = parse_scaled(node.attr("ArrowheadWidth"));
    let head_center_size = parse_scaled(node.attr("ArrowheadCenterSize"));
    let shaft_spacing = parse_scaled(node.attr("ArrowShaftSpacing"));

    graphics.push((
        z,
        GraphicEntity::Arrow {
            id: *next_id,
            start,
            end,
            arrow_type,
            head_size,
            stroke_width,
            dashed,
            color_idx,
            fill_color_idx,
            shaft_spacing,
            head_width,
            head_center_size,
            center,
            angular_size,
        },
    ));
    *next_id += 1;
}
