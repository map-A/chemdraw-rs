use std::f32::consts::PI;

pub fn generate_plasmid_region_path(
    cx: f32,
    cy: f32,
    r: f32,
    s_bp: f32,
    e_bp: f32,
    total_bp: f32,
    shaft_pt: f32,
    has_tail: bool,
    has_head: bool,
    head_size_pt: f32,
    head_width_pt: f32,
    explicit_angles: Option<(f32, f32)>,
) -> Option<(String, [f32; 2], [f32; 2])> {
    if total_bp <= 0.0 || r <= 0.0 {
        return None;
    }
    let (t0, mut t1) = if let Some((a0, a1)) = explicit_angles {
        (a0, a1)
    } else {
        let a0 = -PI * 0.5 + (s_bp / total_bp) * 2.0 * PI;
        let a1 = -PI * 0.5 + (e_bp / total_bp) * 2.0 * PI;
        (a0, a1)
    };
    if t1 < t0 {
        t1 += 2.0 * PI;
    }
    let arc_len = t1 - t0;
    if arc_len <= 1e-4 {
        return None;
    }

    let half_shaft = shaft_pt * 0.5;
    let r_outer = r + half_shaft;
    let r_inner = (r - half_shaft).max(1.0);

    let d_theta_tail = if has_tail {
        (head_size_pt / r).min(arc_len * 0.8)
    } else {
        0.0
    };
    let d_theta_head = if has_head {
        (head_size_pt / r).min(arc_len * 0.8)
    } else {
        0.0
    };

    let t_outer_start = t0 + d_theta_head;
    let t_outer_end = t1 - d_theta_tail;

    let mut pts: Vec<[f32; 2]> = Vec::new();
    let steps = ((t_outer_end - t_outer_start).to_degrees().abs() / 5.0)
        .round()
        .max(4.0) as usize;

    // 1. Outer Arc (from t_outer_start to t_outer_end)
    for i in 0..=steps {
        let t = t_outer_start + (t_outer_end - t_outer_start) * (i as f32 / steps as f32);
        pts.push([cx + r_outer * t.cos(), cy + r_outer * t.sin()]);
    }

    // 2. Arrowhead at tail (clockwise end)
    if has_tail {
        let barb_out_r = r_outer + head_width_pt;
        let barb_in_r = (r_inner - head_width_pt).max(1.0);
        pts.push([
            cx + barb_out_r * t_outer_end.cos(),
            cy + barb_out_r * t_outer_end.sin(),
        ]);
        pts.push([cx + r * t1.cos(), cy + r * t1.sin()]);
        pts.push([
            cx + barb_in_r * t_outer_end.cos(),
            cy + barb_in_r * t_outer_end.sin(),
        ]);
    }

    // 3. Inner Arc (from t_outer_end back to t_outer_start)
    for i in (0..=steps).rev() {
        let t = t_outer_start + (t_outer_end - t_outer_start) * (i as f32 / steps as f32);
        pts.push([cx + r_inner * t.cos(), cy + r_inner * t.sin()]);
    }

    // 4. Arrowhead at head (counter-clockwise end)
    if has_head {
        let barb_out_r = r_outer + head_width_pt;
        let barb_in_r = (r_inner - head_width_pt).max(1.0);
        pts.push([
            cx + barb_in_r * t_outer_start.cos(),
            cy + barb_in_r * t_outer_start.sin(),
        ]);
        pts.push([cx + r * t0.cos(), cy + r * t0.sin()]);
        pts.push([
            cx + barb_out_r * t_outer_start.cos(),
            cy + barb_out_r * t_outer_start.sin(),
        ]);
    }

    if pts.is_empty() {
        return None;
    }

    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    let mut svg_d = format!("M {:.2} {:.2}", pts[0][0], pts[0][1]);
    for p in &pts {
        min_x = min_x.min(p[0]);
        min_y = min_y.min(p[1]);
        max_x = max_x.max(p[0]);
        max_y = max_y.max(p[1]);
    }
    for p in &pts[1..] {
        svg_d.push_str(&format!(" L {:.2} {:.2}", p[0], p[1]));
    }
    svg_d.push_str(" Z");

    Some((svg_d, [min_x, min_y], [max_x, max_y]))
}
