use super::helpers::{fade_color, lookup_color, parse_3d_point, parse_bbox};
use super::tree::XmlNode;
use chemdraw_core::{DrawingShape, Molecule};

pub fn parse_bioshape(
    node: &XmlNode,
    color_table: &[String],
    current_offset: [f32; 2],
    next_shape_id: &mut usize,
    mol: &mut Molecule,
) {
    let btype = node.attr("BioShapeType").unwrap_or("");
    if btype.starts_with("Membrane") {
        parse_membrane_bioshape(node, color_table, current_offset, next_shape_id, mol);
        return;
    }

    let bb_str = node.attr("BoundingBox").unwrap_or("0 0 0 0");
    let bb = parse_bbox(bb_str);
    let min_x = bb[0].min(bb[2]) + current_offset[0];
    let max_x = bb[0].max(bb[2]) + current_offset[0];
    let min_y = bb[1].min(bb[3]) + current_offset[1];
    let max_y = bb[1].max(bb[3]) + current_offset[1];

    let shape_type = if btype.contains("Arc")
        || btype.contains("Ellipse")
        || btype.contains("Micelle")
        || btype.contains("Cloud")
    {
        "oval"
    } else {
        "rectangle"
    };

    let col = lookup_color(node.attr("color"), color_table);
    let fade_pct = node.attr("FadePercent").and_then(|v| v.parse::<f32>().ok());
    let fill_type = node.attr("FillType").unwrap_or("None");
    let is_shaded = fill_type == "Shaded";
    let is_solid = fill_type == "Solid";

    let (stroke_color, fill_color) = if is_shaded {
        let base_c = col.clone().unwrap_or_else(|| "#64748b".to_string());
        let faded = fade_color(&base_c, fade_pct);
        (col.or_else(|| Some("#64748b".to_string())), Some(faded))
    } else if is_solid {
        (col.clone(), col)
    } else {
        (col.or_else(|| Some("#64748b".to_string())), None)
    };

    let id = *next_shape_id;
    *next_shape_id += 1;
    mol.shapes.push(DrawingShape {
        id,
        shape_type: shape_type.to_string(),
        start_pos: [min_x, min_y],
        end_pos: [max_x, max_y],
        stroke_color,
        fill_color,
        line_width: Some(1.5),
        line_style: Some("solid".to_string()),
        svg_path: None,
        z_order: node.attr("Z").and_then(|v| v.parse::<i32>().ok()),
        corner_radius: None,
        fill_type: if is_shaded {
            Some("shaded".to_string())
        } else if is_solid {
            Some("solid".to_string())
        } else {
            None
        },
    });
}

pub fn parse_membrane_bioshape(
    node: &XmlNode,
    color_table: &[String],
    current_offset: [f32; 2],
    next_shape_id: &mut usize,
    mol: &mut Molecule,
) {
    let btype = node.attr("BioShapeType").unwrap_or("");
    let bb_str = node.attr("BoundingBox").unwrap_or("0 0 0 0");
    let bb = parse_bbox(bb_str);
    let min_x = bb[0].min(bb[2]) + current_offset[0];
    let max_x = bb[0].max(bb[2]) + current_offset[0];
    let min_y = bb[1].min(bb[3]) + current_offset[1];
    let max_y = bb[1].max(bb[3]) + current_offset[1];

    let center = node
        .attr("xyz")
        .map(parse_3d_point)
        .unwrap_or([(min_x + max_x) * 0.5, (min_y + max_y) * 0.5]);
    let cx = center[0] + current_offset[0];
    let cy = center[1] + current_offset[1];

    let major_end = node
        .attr("MajorAxisEnd3D")
        .map(parse_3d_point)
        .unwrap_or([max_x, cy]);
    let mx = major_end[0] + current_offset[0];
    let my = major_end[1] + current_offset[1];

    let minor_end = node
        .attr("MinorAxisEnd3D")
        .map(parse_3d_point)
        .unwrap_or([cx, min_y]);
    let nx = minor_end[0] + current_offset[0];
    let ny = minor_end[1] + current_offset[1];

    let ux = mx - cx;
    let uy = my - cy;
    let a = (ux * ux + uy * uy).sqrt().max(1.0);
    let phi = uy.atan2(ux);

    let vx = nx - cx;
    let vy = ny - cy;
    let b = (vx * vx + vy * vy).sqrt().max(1.0);

    let element_size = node
        .attr("MembraneElementSize")
        .and_then(|v| v.parse::<f32>().ok())
        .unwrap_or(10.0)
        .max(2.0);
    let fade_pct = node
        .attr("FadePercent")
        .and_then(|v| v.parse::<f32>().ok())
        .unwrap_or(300.0);

    let col = lookup_color(node.attr("color"), color_table);
    let stroke_col = col.or_else(|| Some("#0220b0".to_string()));
    let fill_col = Some(fade_color(
        stroke_col.as_deref().unwrap_or("#0220b0"),
        Some(fade_pct),
    ));
    let z = node.attr("Z").and_then(|v| v.parse::<i32>().ok());

    let r = 0.5 * element_size;
    let tail_offset = 0.25 * r;

    if btype == "MembraneLine" {
        let dx = mx - cx;
        let dy = my - cy;
        let len = (dx * dx + dy * dy).sqrt().max(1.0);
        let ux = dx / len;
        let uy = dy / len;
        let norm_x = -uy;
        let norm_y = ux;
        let n = ((len / element_size).round() as usize).max(2);

        for i in 0..n {
            let frac = if n > 1 {
                i as f32 / ((n - 1) as f32)
            } else {
                0.0
            };
            let px = cx + frac * dx;
            let py = cy + frac * dy;

            let outer_cx = px + element_size * norm_x;
            let outer_cy = py + element_size * norm_y;
            let inner_cx = px - element_size * norm_x;
            let inner_cy = py - element_size * norm_y;

            for sign in [-1.0f32, 1.0f32] {
                let ox = sign * tail_offset * ux;
                let oy = sign * tail_offset * uy;

                let q1_x = outer_cx - r * norm_x + ox;
                let q1_y = outer_cy - r * norm_y + oy;
                let q2_x = inner_cx + r * norm_x + ox;
                let q2_y = inner_cy + r * norm_y + oy;

                let mid1_x = q1_x + 0.45 * (q2_x - q1_x);
                let mid1_y = q1_y + 0.45 * (q2_y - q1_y);
                let mid2_x = q1_x + 0.55 * (q2_x - q1_x);
                let mid2_y = q1_y + 0.55 * (q2_y - q1_y);

                let id1 = *next_shape_id;
                *next_shape_id += 1;
                mol.shapes.push(DrawingShape {
                    id: id1,
                    shape_type: "line".to_string(),
                    start_pos: [q1_x, q1_y],
                    end_pos: [mid1_x, mid1_y],
                    stroke_color: stroke_col.clone(),
                    fill_color: None,
                    line_width: Some(1.0),
                    line_style: Some("solid".to_string()),
                    svg_path: None,
                    z_order: z,
                    corner_radius: None,
                    fill_type: None,
                });

                let id2 = *next_shape_id;
                *next_shape_id += 1;
                mol.shapes.push(DrawingShape {
                    id: id2,
                    shape_type: "line".to_string(),
                    start_pos: [mid2_x, mid2_y],
                    end_pos: [q2_x, q2_y],
                    stroke_color: stroke_col.clone(),
                    fill_color: None,
                    line_width: Some(1.0),
                    line_style: Some("solid".to_string()),
                    svg_path: None,
                    z_order: z,
                    corner_radius: None,
                    fill_type: None,
                });
            }

            let id_out = *next_shape_id;
            *next_shape_id += 1;
            mol.shapes.push(DrawingShape {
                id: id_out,
                shape_type: "oval".to_string(),
                start_pos: [outer_cx - r, outer_cy - r],
                end_pos: [outer_cx + r, outer_cy + r],
                stroke_color: stroke_col.clone(),
                fill_color: fill_col.clone(),
                line_width: Some(1.2),
                line_style: Some("solid".to_string()),
                svg_path: None,
                z_order: z,
                corner_radius: None,
                fill_type: Some("solid".to_string()),
            });

            let id_in = *next_shape_id;
            *next_shape_id += 1;
            mol.shapes.push(DrawingShape {
                id: id_in,
                shape_type: "oval".to_string(),
                start_pos: [inner_cx - r, inner_cy - r],
                end_pos: [inner_cx + r, inner_cy + r],
                stroke_color: stroke_col.clone(),
                fill_color: fill_col.clone(),
                line_width: Some(1.2),
                line_style: Some("solid".to_string()),
                svg_path: None,
                z_order: z,
                corner_radius: None,
                fill_type: Some("solid".to_string()),
            });
        }
        return;
    }

    let (start_angle_rad, end_angle_rad, is_closed) = if btype == "MembraneArc" {
        let s_deg = node
            .attr("MembraneStartAngle")
            .and_then(|v| v.parse::<f32>().ok())
            .unwrap_or(0.0);
        let e_deg = node
            .attr("MembraneEndAngle")
            .and_then(|v| v.parse::<f32>().ok())
            .unwrap_or(360.0);
        (s_deg.to_radians(), e_deg.to_radians(), false)
    } else {
        (0.0f32, std::f32::consts::TAU, true)
    };

    let h = ((a - b) / (a + b)).powi(2);
    let full_p = std::f32::consts::PI
        * (a + b)
        * (1.0 + (3.0 * h) / (10.0 + (4.0 - 3.0 * h).max(0.0).sqrt()));
    let arc_len = if is_closed {
        full_p
    } else {
        full_p * ((end_angle_rad - start_angle_rad).abs() / std::f32::consts::TAU)
    };

    let n = if is_closed {
        ((arc_len / element_size).round() as usize).max(4)
    } else {
        ((arc_len / element_size).round() as usize).max(2)
    };

    let cos_phi = phi.cos();
    let sin_phi = phi.sin();

    // 1. Generate tails first
    for i in 0..n {
        let t = if is_closed {
            start_angle_rad + (end_angle_rad - start_angle_rad) * (i as f32) / (n as f32)
        } else {
            start_angle_rad + (end_angle_rad - start_angle_rad) * (i as f32) / ((n - 1) as f32)
        };
        let cos_t = t.cos();
        let sin_t = t.sin();

        let lx = a * cos_t;
        let ly = b * sin_t;
        let tx = -a * sin_t;
        let ty = b * cos_t;
        let t_len = (tx * tx + ty * ty).sqrt().max(1e-6);
        let ux_loc = tx / t_len;
        let uy_loc = ty / t_len;
        let nx_loc = uy_loc;
        let ny_loc = -ux_loc;

        let px = cx + lx * cos_phi - ly * sin_phi;
        let py = cy + lx * sin_phi + ly * cos_phi;
        let tan_x = ux_loc * cos_phi - uy_loc * sin_phi;
        let tan_y = ux_loc * sin_phi + uy_loc * cos_phi;
        let norm_x = nx_loc * cos_phi - ny_loc * sin_phi;
        let norm_y = nx_loc * sin_phi + ny_loc * cos_phi;

        let outer_cx = px + element_size * norm_x;
        let outer_cy = py + element_size * norm_y;
        let inner_cx = px - element_size * norm_x;
        let inner_cy = py - element_size * norm_y;

        for sign in [-1.0f32, 1.0f32] {
            let ox = sign * tail_offset * tan_x;
            let oy = sign * tail_offset * tan_y;

            let q1_x = outer_cx - r * norm_x + ox;
            let q1_y = outer_cy - r * norm_y + oy;
            let q2_x = inner_cx + r * norm_x + ox;
            let q2_y = inner_cy + r * norm_y + oy;

            let mid1_x = q1_x + 0.45 * (q2_x - q1_x);
            let mid1_y = q1_y + 0.45 * (q2_y - q1_y);
            let mid2_x = q1_x + 0.55 * (q2_x - q1_x);
            let mid2_y = q1_y + 0.55 * (q2_y - q1_y);

            let id1 = *next_shape_id;
            *next_shape_id += 1;
            mol.shapes.push(DrawingShape {
                id: id1,
                shape_type: "line".to_string(),
                start_pos: [q1_x, q1_y],
                end_pos: [mid1_x, mid1_y],
                stroke_color: stroke_col.clone(),
                fill_color: None,
                line_width: Some(1.0),
                line_style: Some("solid".to_string()),
                svg_path: None,
                z_order: z,
                corner_radius: None,
                fill_type: None,
            });

            let id2 = *next_shape_id;
            *next_shape_id += 1;
            mol.shapes.push(DrawingShape {
                id: id2,
                shape_type: "line".to_string(),
                start_pos: [mid2_x, mid2_y],
                end_pos: [q2_x, q2_y],
                stroke_color: stroke_col.clone(),
                fill_color: None,
                line_width: Some(1.0),
                line_style: Some("solid".to_string()),
                svg_path: None,
                z_order: z,
                corner_radius: None,
                fill_type: None,
            });
        }
    }

    // 2. Generate beads
    for i in 0..n {
        let t = if is_closed {
            start_angle_rad + (end_angle_rad - start_angle_rad) * (i as f32) / (n as f32)
        } else {
            start_angle_rad + (end_angle_rad - start_angle_rad) * (i as f32) / ((n - 1) as f32)
        };
        let cos_t = t.cos();
        let sin_t = t.sin();

        let lx = a * cos_t;
        let ly = b * sin_t;
        let tx = -a * sin_t;
        let ty = b * cos_t;
        let t_len = (tx * tx + ty * ty).sqrt().max(1e-6);
        let ux_loc = tx / t_len;
        let uy_loc = ty / t_len;
        let nx_loc = uy_loc;
        let ny_loc = -ux_loc;

        let px = cx + lx * cos_phi - ly * sin_phi;
        let py = cy + lx * sin_phi + ly * cos_phi;
        let norm_x = nx_loc * cos_phi - ny_loc * sin_phi;
        let norm_y = nx_loc * sin_phi + ny_loc * cos_phi;

        let outer_cx = px + element_size * norm_x;
        let outer_cy = py + element_size * norm_y;
        let inner_cx = px - element_size * norm_x;
        let inner_cy = py - element_size * norm_y;

        let id_out = *next_shape_id;
        *next_shape_id += 1;
        mol.shapes.push(DrawingShape {
            id: id_out,
            shape_type: "oval".to_string(),
            start_pos: [outer_cx - r, outer_cy - r],
            end_pos: [outer_cx + r, outer_cy + r],
            stroke_color: stroke_col.clone(),
            fill_color: fill_col.clone(),
            line_width: Some(1.2),
            line_style: Some("solid".to_string()),
            svg_path: None,
            z_order: z,
            corner_radius: None,
            fill_type: Some("solid".to_string()),
        });

        let id_in = *next_shape_id;
        *next_shape_id += 1;
        mol.shapes.push(DrawingShape {
            id: id_in,
            shape_type: "oval".to_string(),
            start_pos: [inner_cx - r, inner_cy - r],
            end_pos: [inner_cx + r, inner_cy + r],
            stroke_color: stroke_col.clone(),
            fill_color: fill_col.clone(),
            line_width: Some(1.2),
            line_style: Some("solid".to_string()),
            svg_path: None,
            z_order: z,
            corner_radius: None,
            fill_type: Some("solid".to_string()),
        });
    }
}
