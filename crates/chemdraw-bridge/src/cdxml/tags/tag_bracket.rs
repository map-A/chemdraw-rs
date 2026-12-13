//! Tag Handler & Vector Renderer for `<bracketedgroup>`, `<bracketattachment>`, and Bracket Graphics
//!
//! Handles single-sided directed polymer/moiety brackets (`Square`, `Round`, `Curly`),
//! `LipSize` scaling, `BoundingBox` spine orientation (`(-dy, dx)` inward normal),
//! and `tiny_skia` Bezier / polyline rendering.

use crate::cdxml::tree::XmlNode;
use crate::model::{BracketType, GraphicEntity};
use serde::{Deserialize, Serialize};
use tiny_skia::{Paint, PathBuilder, Pixmap, Stroke, Transform};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct BracketedGroupInfo {
    pub id: usize,
    pub bracketed_object_ids: Vec<usize>,
    pub attachment_graphic_ids: Vec<usize>,
}

/// Parse `<bracketedgroup ...>` and its child `<bracketattachment ...>` elements
pub fn parse_bracketed_group(node: &XmlNode) -> Option<BracketedGroupInfo> {
    let id = node
        .attr("id")
        .and_then(|s| s.parse::<usize>().ok())
        .unwrap_or(0);
    let bracketed_object_ids: Vec<usize> = node
        .attr("BracketedObjectIDs")
        .unwrap_or("")
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();

    let mut attachment_graphic_ids = Vec::new();
    for child in &node.children {
        if child.tag == "bracketattachment" {
            if let Some(gid) = child
                .attr("GraphicID")
                .and_then(|s| s.parse::<usize>().ok())
            {
                attachment_graphic_ids.push(gid);
            }
        }
    }

    Some(BracketedGroupInfo {
        id,
        bracketed_object_ids,
        attachment_graphic_ids,
    })
}

/// Parse a `<graphic GraphicType="Bracket" ...>` preserving spine direction when single-sided
pub fn parse_bracket_graphic(
    node: &XmlNode,
    offset: [f32; 2],
    color_idx: Option<usize>,
    id: usize,
) -> GraphicEntity {
    let parts: Vec<f32> = node
        .attr("BoundingBox")
        .unwrap_or("0 0 50 50")
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();

    let (bounds, single_sided) = if parts.len() >= 4 {
        let x1 = parts[0] + offset[0];
        let y1 = parts[1] + offset[1];
        let x2 = parts[2] + offset[0];
        let y2 = parts[3] + offset[1];
        let is_single = (x1 - x2).abs() < 0.5 || (y1 - y2).abs() < 0.5;
        if is_single {
            ([x1, y1, x2, y2], true)
        } else {
            ([x1.min(x2), y1.min(y2), x1.max(x2), y1.max(y2)], false)
        }
    } else {
        (
            [offset[0], offset[1], offset[0] + 50.0, offset[1] + 50.0],
            false,
        )
    };

    let b_type = match node.attr("BracketType").unwrap_or("Square") {
        "Round" => BracketType::Round,
        "Curly" => BracketType::Curly,
        _ => BracketType::Square,
    };

    let lip_size = node
        .attr("LipSize")
        .and_then(|s| s.parse::<f32>().ok())
        .map(|l| l * 0.24); // ChemDraw LipSize=60 corresponds to 14.4 pt lip width

    GraphicEntity::Bracket {
        id,
        bounds,
        bracket_type: b_type,
        charge_label: None,
        color_idx,
        lip_size,
        single_sided,
    }
}

/// Draw `GraphicEntity::Bracket` onto `tiny_skia::Pixmap`
pub fn render_bracket_entity(
    pixmap: &mut Pixmap,
    bounds: [f32; 4],
    bracket_type: BracketType,
    lip_size: Option<f32>,
    single_sided: bool,
    rgb: [f32; 3],
    stroke_width: f32,
    scale: f32,
    off_x: f32,
    off_y: f32,
) {
    let mut paint = Paint::default();
    paint.anti_alias = true;
    paint.set_color_rgba8(
        (rgb[0] * 255.0) as u8,
        (rgb[1] * 255.0) as u8,
        (rgb[2] * 255.0) as u8,
        255,
    );
    let stroke = Stroke {
        width: stroke_width.max(1.0) * scale,
        ..Default::default()
    };

    if single_sided {
        let p1 = [(bounds[0] + off_x) * scale, (bounds[1] + off_y) * scale];
        let p2 = [(bounds[2] + off_x) * scale, (bounds[3] + off_y) * scale];
        let lip_px = lip_size.unwrap_or(14.4) * scale;
        draw_single_bracket_spine(pixmap, p1, p2, bracket_type, lip_px, &paint, &stroke);
    } else {
        let min_x = (bounds[0] + off_x) * scale;
        let min_y = (bounds[1] + off_y) * scale;
        let max_x = (bounds[2] + off_x) * scale;
        let max_y = (bounds[3] + off_y) * scale;
        let lip_px = lip_size
            .map(|l| l * scale)
            .unwrap_or_else(|| ((max_x - min_x) * 0.15).clamp(4.0 * scale, 15.0 * scale));
        // Left side spine bottom->top gives inward normal +X; right side top->bottom gives -X
        draw_single_bracket_spine(
            pixmap,
            [min_x, max_y],
            [min_x, min_y],
            bracket_type,
            lip_px,
            &paint,
            &stroke,
        );
        draw_single_bracket_spine(
            pixmap,
            [max_x, min_y],
            [max_x, max_y],
            bracket_type,
            lip_px,
            &paint,
            &stroke,
        );
    }
}

fn draw_single_bracket_spine(
    pixmap: &mut Pixmap,
    p1: [f32; 2],
    p2: [f32; 2],
    bracket_type: BracketType,
    lip: f32,
    paint: &Paint,
    stroke: &Stroke,
) {
    let dx = p2[0] - p1[0];
    let dy = p2[1] - p1[1];
    let len = dx.hypot(dy);
    if len < 1e-3 {
        return;
    }
    let ux = dx / len;
    let uy = dy / len;
    // Inward normal (-dy, dx) matches ChemDraw's directed bracket BoundingBox convention
    let nx = -uy;
    let ny = ux;

    let mut pb = PathBuilder::new();
    match bracket_type {
        BracketType::Square => {
            pb.move_to(p1[0] + nx * lip, p1[1] + ny * lip);
            pb.line_to(p1[0], p1[1]);
            pb.line_to(p2[0], p2[1]);
            pb.line_to(p2[0] + nx * lip, p2[1] + ny * lip);
        }
        BracketType::Round => {
            let s1 = [p1[0] + nx * lip, p1[1] + ny * lip];
            let s2 = [p2[0] + nx * lip, p2[1] + ny * lip];
            let mid_x = (p1[0] + p2[0]) * 0.5;
            let mid_y = (p1[1] + p2[1]) * 0.5;
            let ctrl_out = -lip * 0.35;
            pb.move_to(s1[0], s1[1]);
            pb.cubic_to(
                p1[0] + nx * ctrl_out + ux * (len * 0.25),
                p1[1] + ny * ctrl_out + uy * (len * 0.25),
                mid_x + nx * ctrl_out - ux * (len * 0.25),
                mid_y + ny * ctrl_out - uy * (len * 0.25),
                s2[0],
                s2[1],
            );
        }
        BracketType::Curly => {
            let mid_x = (p1[0] + p2[0]) * 0.5;
            let mid_y = (p1[1] + p2[1]) * 0.5;
            let end_in = lip * 0.45;
            let cusp_out = -lip * 0.65;
            let start = [p1[0] + nx * end_in, p1[1] + ny * end_in];
            let end = [p2[0] + nx * end_in, p2[1] + ny * end_in];
            let cusp = [mid_x + nx * cusp_out, mid_y + ny * cusp_out];

            let arm_len = len * 0.25;
            pb.move_to(start[0], start[1]);
            pb.cubic_to(
                p1[0] + ux * arm_len,
                p1[1] + ny * 0.0 + uy * arm_len,
                mid_x - ux * (len * 0.08),
                mid_y - uy * (len * 0.08),
                cusp[0],
                cusp[1],
            );
            pb.cubic_to(
                mid_x + ux * (len * 0.08),
                mid_y + uy * (len * 0.08),
                p2[0] - ux * arm_len,
                p2[1] - uy * arm_len,
                end[0],
                end[1],
            );
        }
    }

    if let Some(path) = pb.finish() {
        pixmap.stroke_path(&path, paint, stroke, Transform::identity(), None);
    }
}
