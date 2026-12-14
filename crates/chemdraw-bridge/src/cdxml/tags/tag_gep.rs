//! Tag Handler for `<gepplate>`, `<geplane>`, `<gepband>`, and `<marker>`
//!
//! Generates gel electrophoresis slab backgrounds, lane sample wells, logarithmic migration bands,
//! right-aligned `Tail3D` band coordinates, and calibrated logarithmic scale axes.

use super::tag_arrow::parse_single_arrow;
use super::tag_text::parse_standalone_text;
use crate::cdxml::tree::XmlNode;
use crate::model::GraphicEntity;
use std::collections::HashMap;

/// Parse `<gepplate>` along with child `<geplane>`, `<gepband>`, and `<marker>` nodes
#[allow(clippy::too_many_arguments)]
pub fn parse_gep_plate(
    node: &XmlNode,
    font_table: &HashMap<String, String>,
    color_table: &mut Vec<[f32; 3]>,
    offset: [f32; 2],
    z: usize,
    doc_bgcolor: usize,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
    text_boxes: &mut Vec<(usize, GraphicEntity)>,
) {
    let parse_pt = |attr: Option<&str>| -> Option<[f32; 2]> {
        attr.and_then(|s| {
            let parts: Vec<f32> = s
                .split_whitespace()
                .filter_map(|v| v.parse().ok())
                .collect();
            if parts.len() >= 2 {
                Some([parts[0] + offset[0], parts[1] + offset[1]])
            } else {
                None
            }
        })
    };

    let tl = parse_pt(node.attr("TopLeft")).unwrap_or([offset[0] + 145.25, offset[1] + 352.5]);
    let tr = parse_pt(node.attr("TopRight")).unwrap_or([offset[0] + 411.0, offset[1] + 352.5]);
    let br = parse_pt(node.attr("BottomRight")).unwrap_or([offset[0] + 411.0, offset[1] + 669.0]);
    let bl = parse_pt(node.attr("BottomLeft")).unwrap_or([offset[0] + 145.25, offset[1] + 669.0]);

    let x0 = tl[0].min(bl[0]);
    let x1 = tr[0].max(br[0]);
    let y0 = tl[1].min(tr[1]);
    let y1 = bl[1].max(br[1]);
    let plate_w = (x1 - x0).abs().max(10.0);
    let plate_h = (y1 - y0).abs().max(10.0);

    // 1. Gel slab background (use doc_bgcolor when customized, otherwise ivory)
    let bg_color_idx = if doc_bgcolor != 1 {
        Some(doc_bgcolor)
    } else {
        color_table.push([247.0 / 255.0, 246.0 / 255.0, 219.0 / 255.0]);
        Some(color_table.len() - 1 + 2)
    };
    graphics.push((
        z,
        GraphicEntity::Rectangle {
            id: *next_id,
            bounds: [x0, y0, x1, y1],
            stroke_width: 0.0,
            filled: true,
            dashed: false,
            color_idx: bg_color_idx,
            fill_color_idx: bg_color_idx,
            corner_radius: None,
            shaded: false,
            shadow_size: None,
            shadow_dir: None,
        },
    ));
    *next_id += 1;

    let color_idx = node.attr("color").and_then(|s| s.parse::<usize>().ok());
    let lanes: Vec<&XmlNode> = node
        .children
        .iter()
        .filter(|c| c.tag == "geplane")
        .collect();
    let num_lanes = lanes.len().max(1);
    let border_margin = 41.0f32;
    let lane_delta = (plate_w - 2.0 * border_margin).max(10.0) / (num_lanes as f32);

    // 2. Plate borders and sample loading wells at top edge
    if node.attr("ShowBorders").map_or(true, |s| s == "yes") {
        let edges = [
            ([x0, y0], [x0, y1]),
            ([x1, y0], [x1, y1]),
            ([x0, y1], [x1, y1]),
        ];
        for (start, end) in edges {
            graphics.push((
                z + 1,
                GraphicEntity::Line {
                    id: *next_id,
                    start,
                    end,
                    stroke_width: 1.0,
                    dashed: false,
                    color_idx,
                },
            ));
            *next_id += 1;
        }
        let well_h = 7.0f32;
        let well_w = 24.0f32;
        let mut cursor_x = x0;
        for lane_idx in 0..num_lanes {
            let lcx = x0 + border_margin + lane_delta * (lane_idx as f32 + 0.5);
            let wl = (lcx - well_w * 0.5).max(cursor_x + 2.0);
            let wr = (lcx + well_w * 0.5).min(x1 - 2.0);
            graphics.push((
                z + 1,
                GraphicEntity::Line {
                    id: *next_id,
                    start: [cursor_x, y0],
                    end: [wl, y0],
                    stroke_width: 1.0,
                    dashed: false,
                    color_idx,
                },
            ));
            *next_id += 1;
            graphics.push((
                z + 1,
                GraphicEntity::Line {
                    id: *next_id,
                    start: [wl, y0],
                    end: [wl, y0 + well_h],
                    stroke_width: 1.0,
                    dashed: false,
                    color_idx,
                },
            ));
            *next_id += 1;
            graphics.push((
                z + 1,
                GraphicEntity::Line {
                    id: *next_id,
                    start: [wl, y0 + well_h],
                    end: [wr, y0 + well_h],
                    stroke_width: 1.0,
                    dashed: false,
                    color_idx,
                },
            ));
            *next_id += 1;
            graphics.push((
                z + 1,
                GraphicEntity::Line {
                    id: *next_id,
                    start: [wr, y0 + well_h],
                    end: [wr, y0],
                    stroke_width: 1.0,
                    dashed: false,
                    color_idx,
                },
            ));
            *next_id += 1;
            cursor_x = wr;
        }
        graphics.push((
            z + 1,
            GraphicEntity::Line {
                id: *next_id,
                start: [cursor_x, y0],
                end: [x1, y0],
                stroke_width: 1.0,
                dashed: false,
                color_idx,
            },
        ));
        *next_id += 1;
    }

    // 3. Migration logarithmic scaling
    let start_range = node
        .attr("StartRange")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(5.0);
    let end_range = node
        .attr("EndRange")
        .and_then(|s| s.parse::<f32>().ok())
        .unwrap_or(300.0);
    let log_ratio = |val: f32| -> f32 {
        let num = (end_range / val.max(0.1)).log10();
        let den = (end_range / start_range.max(0.1)).log10();
        if den.abs() > 1e-4 {
            (num / den).clamp(0.0, 1.0)
        } else {
            0.5
        }
    };

    // 4. Lanes, bands, and marker annotations
    for (lane_idx, lane) in lanes.iter().enumerate() {
        let default_lane_x = x0 + border_margin + lane_delta * (lane_idx as f32 + 0.5);
        for child in &lane.children {
            if child.tag != "gepband" {
                continue;
            }
            let band_val = child
                .attr("BandValue")
                .and_then(|s| s.parse::<f32>().ok())
                .unwrap_or(50.0);
            let band_color = child
                .attr("color")
                .and_then(|s| s.parse::<usize>().ok())
                .or(color_idx);
            let w = child
                .attr("Width")
                .and_then(|s| s.parse::<f32>().ok())
                .map(|v| v / 65536.0)
                .unwrap_or(30.0);
            let h = child
                .attr("Height")
                .and_then(|s| s.parse::<f32>().ok())
                .map(|v| v / 65536.0)
                .unwrap_or(2.5)
                .max(2.0);

            // Marker arrow Tail3D points to the RIGHT edge of the labeled ladder band
            let exact_pos = find_marker_tail(child, offset);
            let (cx, cy) = if let Some(p) = exact_pos {
                (p[0] - w * 0.5, p[1])
            } else {
                (default_lane_x, y0 + plate_h * log_ratio(band_val))
            };

            let bounds = [cx - w * 0.5, cy - h * 0.5, cx + w * 0.5, cy + h * 0.5];
            graphics.push((
                z + 2,
                GraphicEntity::Rectangle {
                    id: *next_id,
                    bounds,
                    stroke_width: 0.0,
                    filled: true,
                    dashed: false,
                    color_idx: band_color,
                    fill_color_idx: band_color,
                    corner_radius: Some((h * 0.5).min(4.0)),
                    shaded: false,
                    shadow_size: None,
                    shadow_dir: None,
                },
            ));
            *next_id += 1;

            for marker in &child.children {
                if marker.tag == "marker" {
                    for mc in &marker.children {
                        if mc.tag == "t" {
                            parse_standalone_text(
                                mc,
                                offset,
                                font_table,
                                z + 3,
                                10.0,
                                next_id,
                                text_boxes,
                            );
                        } else if mc.tag == "arrow" && arrow_len(mc) >= 3.0 {
                            parse_single_arrow(
                                mc,
                                offset,
                                z + 3,
                                1.0,
                                2.0,
                                color_table,
                                next_id,
                                graphics,
                            );
                        }
                    }
                }
            }
        }
    }

    // 5. Calibrated logarithmic scale axis
    if node.attr("ShowScale").map_or(false, |s| s == "yes") {
        let axis_x = x0;
        let ticks: &[(f32, bool, Option<&str>)] = &[
            (5.0, false, None),
            (6.0, false, None),
            (7.0, false, None),
            (8.0, false, None),
            (9.0, false, None),
            (10.0, true, Some("10")),
            (20.0, false, None),
            (32.0, true, Some("32")),
            (50.0, false, None),
            (70.0, false, None),
            (100.0, true, Some("100")),
            (200.0, false, None),
            (300.0, false, None),
        ];
        for &(val, is_major, lbl_opt) in ticks {
            if val >= start_range && val <= end_range {
                let ty = y0 + plate_h * log_ratio(val);
                let tick_len = if is_major { 4.5 } else { 2.5 };
                graphics.push((
                    z + 1,
                    GraphicEntity::Line {
                        id: *next_id,
                        start: [axis_x - tick_len, ty],
                        end: [axis_x, ty],
                        stroke_width: 0.9,
                        dashed: false,
                        color_idx,
                    },
                ));
                *next_id += 1;

                if let Some(lbl) = lbl_opt {
                    let mut span = crate::model::TextSpan::plain(lbl);
                    span.font_size = 11.0;
                    span.color_idx = color_idx;
                    text_boxes.push((
                        z + 2,
                        GraphicEntity::TextBox {
                            id: *next_id,
                            pos: [axis_x - 5.5, ty + 4.0],
                            spans: vec![span],
                            bounding_box: Some([axis_x - 28.0, ty - 6.0, axis_x - 5.5, ty + 5.0]),
                            justification: Some("Right".to_string()),
                            rotation_deg: 0.0,
                            line_height_pt: None,
                            max_width: None,
                        },
                    ));
                    *next_id += 1;
                }
            }
        }
    }
}

fn find_marker_tail(band: &XmlNode, offset: [f32; 2]) -> Option<[f32; 2]> {
    for gc in &band.children {
        if gc.tag == "marker" {
            for mc in &gc.children {
                if mc.tag == "arrow" {
                    if let Some(t_str) = mc.attr("Tail3D") {
                        let pts: Vec<f32> = t_str
                            .split_whitespace()
                            .filter_map(|s| s.parse().ok())
                            .collect();
                        if pts.len() >= 2 {
                            return Some([pts[0] + offset[0], pts[1] + offset[1]]);
                        }
                    }
                }
            }
        }
    }
    None
}

fn arrow_len(arrow: &XmlNode) -> f32 {
    let parse2 = |a: Option<&str>| -> Option<[f32; 2]> {
        let p: Vec<f32> = a?
            .split_whitespace()
            .filter_map(|s| s.parse().ok())
            .collect();
        if p.len() >= 2 {
            Some([p[0], p[1]])
        } else {
            None
        }
    };
    if let (Some(h), Some(t)) = (parse2(arrow.attr("Head3D")), parse2(arrow.attr("Tail3D"))) {
        ((h[0] - t[0]).powi(2) + (h[1] - t[1]).powi(2)).sqrt()
    } else {
        0.0
    }
}
