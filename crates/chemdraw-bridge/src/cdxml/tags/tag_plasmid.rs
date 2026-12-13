//! Tag Handler for `<plasmidmap>`, `<plasmidregion>`, and `<plasmidmarker>`
//!
//! Generates authentic plasmid ring sectors, donut arcs, and radial marker ticks
//! replicating ChemDraw `CDPlasmidMap` and `CDPlasmidRegion`.

use super::tag_color::resolve_fade_color;
use crate::cdxml::tree::XmlNode;
use crate::model::GraphicEntity;
use std::f32::consts::PI;

/// Parse `<plasmidregion ...>` into filled/outlined donut arc sector polygons
pub fn parse_plasmid_region(
    node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let color_idx = node.attr("color").and_then(|s| s.parse::<usize>().ok());
    let stroke_width = node
        .attr("LineWidth")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(1.5);

    let (cx, cy) = if let Some(c_str) = node.attr("Center3D").or_else(|| node.attr("Center")) {
        let parts: Vec<f32> = c_str
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        if parts.len() >= 2 {
            (parts[0] + offset[0], parts[1] + offset[1])
        } else {
            (offset[0] + 250.0, offset[1] + 250.0)
        }
    } else {
        (offset[0] + 250.0, offset[1] + 250.0)
    };

    let r_out = if let Some(maj_str) = node.attr("MajorAxisEnd3D") {
        let parts: Vec<f32> = maj_str
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        if parts.len() >= 2 {
            let dx = parts[0] + offset[0] - cx;
            let dy = parts[1] + offset[1] - cy;
            (dx * dx + dy * dy).sqrt().max(10.0)
        } else {
            60.0
        }
    } else {
        node.attr("Radius")
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(60.0)
    };

    let is_concentric = node.attr("FadePercent").is_some()
        && (r_out <= 70.0
            || node
                .attr("RegionOffset")
                .map_or(false, |s| s != "0" && s != "0.0"));
    let (r_in, r_out) = if is_concentric {
        let off_val = node
            .attr("RegionOffset")
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(0.0);
        if off_val == 0.0 {
            (0.0, 88.0)
        } else if off_val < 4500.0 {
            (88.0, 147.5)
        } else {
            (147.5, 161.0)
        }
    } else {
        let r_in = if let Some(spacing) = node
            .attr("ArrowShaftSpacing")
            .and_then(|s| s.parse::<f32>().ok())
        {
            (r_out - spacing / 100.0).max(0.0)
        } else {
            (r_out - 15.0).max(0.0)
        };
        (r_in, r_out)
    };

    let (a0, a1) = if let (Some(h_str), Some(t_str)) = (node.attr("Head3D"), node.attr("Tail3D")) {
        let hp: Vec<f32> = h_str
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        let tp: Vec<f32> = t_str
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        if hp.len() >= 2 && tp.len() >= 2 {
            let th_head = (hp[1] + offset[1] - cy).atan2(hp[0] + offset[0] - cx);
            let th_tail = (tp[1] + offset[1] - cy).atan2(tp[0] + offset[0] - cx);
            let mut d_th = th_head - th_tail;
            while d_th > PI {
                d_th -= 2.0 * PI;
            }
            while d_th < -PI {
                d_th += 2.0 * PI;
            }
            let sweep = node
                .attr("AngularSize")
                .and_then(|s| s.parse::<f32>().ok())
                .map(|deg| deg.to_radians())
                .unwrap_or_else(|| d_th.abs());
            let a1 = if d_th >= 0.0 {
                th_tail + sweep
            } else {
                th_tail - sweep
            };
            (th_tail, a1)
        } else {
            (0.0, PI * 0.5)
        }
    } else {
        let s_bp = node
            .attr("RegionStart")
            .or_else(|| node.attr("StartBasePair"))
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(0.0);
        let e_bp = node
            .attr("RegionEnd")
            .or_else(|| node.attr("EndBasePair"))
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(16000.0);
        let total_bp = node
            .attr("TotalBasePairs")
            .or_else(|| node.attr("NumberBasePairs"))
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(64000.0);
        (
            -PI * 0.5 + (s_bp / total_bp) * 2.0 * PI,
            -PI * 0.5 + (e_bp / total_bp) * 2.0 * PI,
        )
    };

    let fill_color_idx = resolve_fade_color(color_idx, node.attr("FadePercent"), color_table);

    if is_concentric {
        let steps = ((a1 - a0).abs().to_degrees() / 4.0).round().max(4.0) as usize;
        let mut poly_pts = Vec::with_capacity(steps * 2 + 2);
        for i in 0..=steps {
            let t = a0 + (a1 - a0) * (i as f32 / steps as f32);
            poly_pts.push([cx + r_out * t.cos(), cy + r_out * t.sin()]);
        }
        if r_in > 1.0 {
            for i in (0..=steps).rev() {
                let t = a0 + (a1 - a0) * (i as f32 / steps as f32);
                poly_pts.push([cx + r_in * t.cos(), cy + r_in * t.sin()]);
            }
        } else {
            poly_pts.push([cx, cy]);
        }
        graphics.push((
            z,
            GraphicEntity::Polygon {
                id: *next_id,
                points: poly_pts.clone(),
                stroke_width: 0.0,
                filled: true,
                shaded: false,
                color_idx: fill_color_idx,
            },
        ));
        *next_id += 1;
        graphics.push((
            z + 1,
            GraphicEntity::Polygon {
                id: *next_id,
                points: poly_pts,
                stroke_width,
                filled: false,
                shaded: false,
                color_idx,
            },
        ));
        *next_id += 1;
    } else {
        let r = r_out;
        let shaft_pt = node
            .attr("ArrowShaftSpacing")
            .and_then(|s| s.parse::<f32>().ok())
            .map(|s| s / 100.0)
            .unwrap_or(12.0);
        let has_head = node.attr("ArrowheadType").map_or(false, |at| at != "None");
        let half_shaft = shaft_pt * 0.5;
        let r_outer = r + half_shaft;
        let r_inner = (r - half_shaft).max(1.0);
        let arc_len = (a1 - a0).abs();
        let head_size = 14.0f32;
        let d_theta = if has_head {
            (head_size / r).min(arc_len * 0.5)
        } else {
            0.0
        };
        let t_outer_start = a0;
        let t_outer_end = if a1 > a0 { a1 - d_theta } else { a1 + d_theta };
        let steps = ((t_outer_end - t_outer_start).to_degrees().abs() / 5.0)
            .round()
            .max(4.0) as usize;
        let mut pts = Vec::new();
        for i in 0..=steps {
            let t = t_outer_start + (t_outer_end - t_outer_start) * (i as f32 / steps as f32);
            pts.push([cx + r_outer * t.cos(), cy + r_outer * t.sin()]);
        }
        if has_head {
            let barb_out_r = r_outer + 4.0;
            let barb_in_r = (r_inner - 4.0).max(1.0);
            pts.push([
                cx + barb_out_r * t_outer_end.cos(),
                cy + barb_out_r * t_outer_end.sin(),
            ]);
            pts.push([cx + r * a1.cos(), cy + r * a1.sin()]);
            pts.push([
                cx + barb_in_r * t_outer_end.cos(),
                cy + barb_in_r * t_outer_end.sin(),
            ]);
        }
        for i in (0..=steps).rev() {
            let t = t_outer_start + (t_outer_end - t_outer_start) * (i as f32 / steps as f32);
            pts.push([cx + r_inner * t.cos(), cy + r_inner * t.sin()]);
        }
        graphics.push((
            z,
            GraphicEntity::Polygon {
                id: *next_id,
                points: pts,
                stroke_width: 1.0,
                filled: true,
                shaded: false,
                color_idx: fill_color_idx,
            },
        ));
        *next_id += 1;
    }
}

/// Parse `<plasmidmarker ...>` radial tick marks
pub fn parse_plasmid_marker(
    node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let color_idx = node.attr("color").and_then(|s| s.parse::<usize>().ok());
    let (cx, cy) = if let Some(c_str) = node.attr("Center3D").or_else(|| node.attr("Center")) {
        let parts: Vec<f32> = c_str
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        if parts.len() >= 2 {
            (parts[0] + offset[0], parts[1] + offset[1])
        } else {
            (offset[0] + 250.0, offset[1] + 250.0)
        }
    } else {
        (offset[0] + 250.0, offset[1] + 250.0)
    };
    let r = node
        .attr("Radius")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(106.0);
    let bp = node
        .attr("BasePair")
        .or_else(|| node.attr("MarkerPosition"))
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(0.0);
    let total_bp = node
        .attr("TotalBasePairs")
        .or_else(|| node.attr("NumberBasePairs"))
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(4400.0);
    let tick_len = node
        .attr("MarkerLength")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(8.0);

    let theta = -PI * 0.5 + (bp / total_bp) * 2.0 * PI;
    let start = [
        cx + (r - tick_len * 0.5) * theta.cos(),
        cy + (r - tick_len * 0.5) * theta.sin(),
    ];
    let end = [
        cx + (r + tick_len * 0.5) * theta.cos(),
        cy + (r + tick_len * 0.5) * theta.sin(),
    ];

    graphics.push((
        z,
        GraphicEntity::Line {
            id: *next_id,
            start,
            end,
            stroke_width: 1.2,
            dashed: false,
            color_idx,
        },
    ));
    *next_id += 1;
}
