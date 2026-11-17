use image::{Rgba, RgbaImage};

pub fn blend_pixel(img: &mut RgbaImage, x: u32, y: u32, src: Rgba<u8>) {
    if src.0[3] == 0 {
        return;
    }
    if src.0[3] == 255 {
        img.put_pixel(x, y, src);
        return;
    }
    let dst = img.get_pixel(x, y);
    if dst.0[3] == 0 {
        img.put_pixel(x, y, src);
        return;
    }
    let src_a = src.0[3] as f32 / 255.0;
    let dst_a = dst.0[3] as f32 / 255.0;
    let out_a = src_a + dst_a * (1.0 - src_a);
    if out_a > 0.0 {
        let r = ((src.0[0] as f32 * src_a + dst.0[0] as f32 * dst_a * (1.0 - src_a)) / out_a)
            .round() as u8;
        let g = ((src.0[1] as f32 * src_a + dst.0[1] as f32 * dst_a * (1.0 - src_a)) / out_a)
            .round() as u8;
        let b = ((src.0[2] as f32 * src_a + dst.0[2] as f32 * dst_a * (1.0 - src_a)) / out_a)
            .round() as u8;
        let a = (out_a * 255.0).round().min(255.0) as u8;
        img.put_pixel(x, y, Rgba([r, g, b, a]));
    }
}

pub fn parse_hex_color(s: &str) -> Option<Rgba<u8>> {
    let s = s.trim_start_matches('#');
    if s.len() == 6 {
        let r = u8::from_str_radix(&s[0..2], 16).ok()?;
        let g = u8::from_str_radix(&s[2..4], 16).ok()?;
        let b = u8::from_str_radix(&s[4..6], 16).ok()?;
        Some(Rgba([r, g, b, 255]))
    } else if s.len() == 8 {
        let r = u8::from_str_radix(&s[0..2], 16).ok()?;
        let g = u8::from_str_radix(&s[2..4], 16).ok()?;
        let b = u8::from_str_radix(&s[4..6], 16).ok()?;
        let a = u8::from_str_radix(&s[6..8], 16).ok()?;
        Some(Rgba([r, g, b, a]))
    } else {
        None
    }
}

pub fn draw_shaded_rect(
    img: &mut RgbaImage,
    min_x: i32,
    min_y: i32,
    max_x: i32,
    max_y: i32,
    corner_radius: f32,
    base_color: Rgba<u8>,
) {
    let (img_w, img_h) = img.dimensions();
    let r_i32 = corner_radius.round() as i32;

    let width = (max_x - min_x) as f32;
    let height = (max_y - min_y) as f32;
    let min_dim = width.min(height);

    let is_tall_backdrop = height > 1.2 * width && height > 400.0;
    let cx_backdrop = (min_x + max_x) as f32 * 0.5;
    let cy_backdrop = (min_y + max_y) as f32 * 0.5;

    let fade_len = if is_tall_backdrop {
        (width * 0.12).clamp(16.0, 240.0)
    } else {
        (min_dim * 0.25).clamp(8.0, 160.0)
    };

    let center_color = if is_tall_backdrop {
        [255.0f32, 255.0f32, 255.0f32]
    } else {
        [
            255.0 * 0.85 + base_color[0] as f32 * 0.15,
            255.0 * 0.85 + base_color[1] as f32 * 0.15,
            255.0 * 0.85 + base_color[2] as f32 * 0.15,
        ]
    };

    let clamp_y_start = min_y.max(0);
    let clamp_y_end = max_y.min(img_h as i32 - 1);
    let clamp_x_start = min_x.max(0);
    let clamp_x_end = max_x.min(img_w as i32 - 1);

    for py in clamp_y_start..=clamp_y_end {
        let dy_top = py - min_y;
        let dy_bottom = max_y - py;

        for px in clamp_x_start..=clamp_x_end {
            let dx_left = px - min_x;
            let dx_right = max_x - px;

            let in_corner = if r_i32 > 0 && dx_left < r_i32 && dy_top < r_i32 {
                let cx = (min_x + r_i32) as f32;
                let cy = (min_y + r_i32) as f32;
                let d = ((px as f32 - cx).powi(2) + (py as f32 - cy).powi(2)).sqrt();
                if d > corner_radius {
                    continue;
                }
                Some(corner_radius - d)
            } else if r_i32 > 0 && dx_right < r_i32 && dy_top < r_i32 {
                let cx = (max_x - r_i32) as f32;
                let cy = (min_y + r_i32) as f32;
                let d = ((px as f32 - cx).powi(2) + (py as f32 - cy).powi(2)).sqrt();
                if d > corner_radius {
                    continue;
                }
                Some(corner_radius - d)
            } else if r_i32 > 0 && dx_left < r_i32 && dy_bottom < r_i32 {
                let cx = (min_x + r_i32) as f32;
                let cy = (max_y - r_i32) as f32;
                let d = ((px as f32 - cx).powi(2) + (py as f32 - cy).powi(2)).sqrt();
                if d > corner_radius {
                    continue;
                }
                Some(corner_radius - d)
            } else if r_i32 > 0 && dx_right < r_i32 && dy_bottom < r_i32 {
                let cx = (max_x - r_i32) as f32;
                let cy = (max_y - r_i32) as f32;
                let d = ((px as f32 - cx).powi(2) + (py as f32 - cy).powi(2)).sqrt();
                if d > corner_radius {
                    continue;
                }
                Some(corner_radius - d)
            } else {
                None
            };

            let t = if is_tall_backdrop {
                let px_f = px as f32;
                let py_f = py as f32;

                let t_x = if px_f < cx_backdrop {
                    if let Some(cd) = in_corner {
                        (cd / fade_len).clamp(0.0, 1.0)
                    } else {
                        (dx_left as f32 / fade_len).clamp(0.0, 1.0)
                    }
                } else {
                    if let Some(cd) = in_corner {
                        (cd / fade_len).clamp(0.0, 1.0)
                    } else {
                        let s_x =
                            ((px_f - cx_backdrop) / (max_x as f32 - cx_backdrop)).clamp(0.0, 1.0);
                        (1.0 - s_x.powf(1.15)).max(0.0)
                    }
                };

                let t_y = if py_f < cy_backdrop {
                    if let Some(cd) = in_corner {
                        (cd / fade_len).clamp(0.0, 1.0)
                    } else {
                        (dy_top as f32 / fade_len).clamp(0.0, 1.0)
                    }
                } else {
                    if let Some(cd) = in_corner {
                        (cd / fade_len).clamp(0.0, 1.0)
                    } else {
                        let s_y =
                            ((py_f - cy_backdrop) / (max_y as f32 - cy_backdrop)).clamp(0.0, 1.0);
                        (1.0 - s_y.powf(1.3)).max(0.0)
                    }
                };
                t_x.min(t_y)
            } else {
                let dist_from_border = if let Some(cd) = in_corner {
                    cd
                } else {
                    (dx_left.min(dx_right) as f32).min(dy_top.min(dy_bottom) as f32)
                };
                (dist_from_border / fade_len).clamp(0.0, 1.0)
            };

            let r = ((1.0 - t) * base_color[0] as f32 + t * center_color[0]).round() as u8;
            let g = ((1.0 - t) * base_color[1] as f32 + t * center_color[1]).round() as u8;
            let b = ((1.0 - t) * base_color[2] as f32 + t * center_color[2]).round() as u8;
            let a = base_color[3];

            blend_pixel(img, px as u32, py as u32, Rgba([r, g, b, a]));
        }
    }
}

pub fn draw_shaded_ellipse(
    img: &mut RgbaImage,
    cx: i32,
    cy: i32,
    rx: i32,
    ry: i32,
    base_color: Rgba<u8>,
) {
    if rx <= 0 || ry <= 0 {
        return;
    }
    let (img_w, img_h) = img.dimensions();
    let rx_f = rx as f32;
    let ry_f = ry as f32;

    let center_color = [
        (255.0 * 0.85 + base_color[0] as f32 * 0.15).round() as u8,
        (255.0 * 0.85 + base_color[1] as f32 * 0.15).round() as u8,
        (255.0 * 0.85 + base_color[2] as f32 * 0.15).round() as u8,
        base_color[3],
    ];

    let min_y = (cy - ry).max(0);
    let max_y = (cy + ry).min(img_h as i32 - 1);

    for py in min_y..=max_y {
        let dy = (py - cy) as f32 / ry_f;
        let dy_sq = dy * dy;
        if dy_sq > 1.0 {
            continue;
        }
        let max_dx = (1.0 - dy_sq).sqrt() * rx_f;
        let min_x = ((cx as f32 - max_dx).round() as i32).max(0);
        let max_x = ((cx as f32 + max_dx).round() as i32).min(img_w as i32 - 1);

        for px in min_x..=max_x {
            let dx = (px - cx) as f32 / rx_f;
            let dist_norm = (dx * dx + dy_sq).sqrt();
            if dist_norm > 1.0 {
                continue;
            }
            let t = ((1.0 - dist_norm) / 0.5).clamp(0.0, 1.0);
            let r = ((1.0 - t) * base_color[0] as f32 + t * center_color[0] as f32).round() as u8;
            let g = ((1.0 - t) * base_color[1] as f32 + t * center_color[1] as f32).round() as u8;
            let b = ((1.0 - t) * base_color[2] as f32 + t * center_color[2] as f32).round() as u8;
            let a = base_color[3];

            blend_pixel(img, px as u32, py as u32, Rgba([r, g, b, a]));
        }
    }
}

pub fn draw_filled_rect(img: &mut RgbaImage, x1: i32, y1: i32, x2: i32, y2: i32, color: Rgba<u8>) {
    let (w, h) = img.dimensions();
    let min_x = x1.clamp(0, w as i32 - 1);
    let max_x = x2.clamp(0, w as i32 - 1);
    let min_y = y1.clamp(0, h as i32 - 1);
    let max_y = y2.clamp(0, h as i32 - 1);

    for y in min_y..=max_y {
        for x in min_x..=max_x {
            blend_pixel(img, x as u32, y as u32, color);
        }
    }
}

pub fn draw_rect_outline(
    img: &mut RgbaImage,
    x1: i32,
    y1: i32,
    x2: i32,
    y2: i32,
    radius: i32,
    color: Rgba<u8>,
) {
    draw_thick_line(
        img, x1 as f32, y1 as f32, x2 as f32, y1 as f32, radius, color,
    );
    draw_thick_line(
        img, x2 as f32, y1 as f32, x2 as f32, y2 as f32, radius, color,
    );
    draw_thick_line(
        img, x2 as f32, y2 as f32, x1 as f32, y2 as f32, radius, color,
    );
    draw_thick_line(
        img, x1 as f32, y2 as f32, x1 as f32, y1 as f32, radius, color,
    );
}

pub fn draw_ellipse_outline(
    img: &mut RgbaImage,
    cx: i32,
    cy: i32,
    rx: i32,
    ry: i32,
    radius: i32,
    color: Rgba<u8>,
) {
    let steps = ((rx.max(ry) as f32) * 3.14).max(36.0) as i32;
    for i in 0..steps {
        let theta1 = (i as f32 / steps as f32) * std::f32::consts::PI * 2.0;
        let theta2 = ((i + 1) as f32 / steps as f32) * std::f32::consts::PI * 2.0;
        let x1 = cx as f32 + rx as f32 * theta1.cos();
        let y1 = cy as f32 + ry as f32 * theta1.sin();
        let x2 = cx as f32 + rx as f32 * theta2.cos();
        let y2 = cy as f32 + ry as f32 * theta2.sin();
        draw_thick_line(img, x1, y1, x2, y2, radius, color);
    }
}

pub fn draw_filled_circle(img: &mut RgbaImage, cx: i32, cy: i32, radius: i32, color: Rgba<u8>) {
    let (w, h) = img.dimensions();
    let r_sq = radius * radius;
    for dy in -radius..=radius {
        let py = cy + dy;
        if py < 0 || py >= h as i32 {
            continue;
        }
        for dx in -radius..=radius {
            let px = cx + dx;
            if px < 0 || px >= w as i32 {
                continue;
            }
            if dx * dx + dy * dy <= r_sq {
                blend_pixel(img, px as u32, py as u32, color);
            }
        }
    }
}

pub fn draw_thick_line(
    img: &mut RgbaImage,
    x1: f32,
    y1: f32,
    x2: f32,
    y2: f32,
    radius: i32,
    color: Rgba<u8>,
) {
    let dx = x2 - x1;
    let dy = y2 - y1;
    let steps = (dx.abs().max(dy.abs()) * 2.0).round() as i32;
    if steps <= 0 {
        draw_filled_circle(img, x1.round() as i32, y1.round() as i32, radius, color);
        return;
    }

    for i in 0..=steps {
        let t = i as f32 / steps as f32;
        let cx = (x1 + dx * t).round() as i32;
        let cy = (y1 + dy * t).round() as i32;
        draw_filled_circle(img, cx, cy, radius, color);
    }
}

pub fn draw_filled_ellipse(
    img: &mut RgbaImage,
    cx: i32,
    cy: i32,
    rx: i32,
    ry: i32,
    color: Rgba<u8>,
) {
    if rx <= 0 || ry <= 0 {
        return;
    }
    let (w, h) = img.dimensions();
    for dy in -ry..=ry {
        let py = cy + dy;
        if py < 0 || py >= h as i32 {
            continue;
        }
        let norm_y = dy as f32 / ry as f32;
        let rem_x = ((1.0 - norm_y * norm_y).max(0.0).sqrt() * rx as f32).round() as i32;
        let x1 = (cx - rem_x).clamp(0, w as i32 - 1);
        let x2 = (cx + rem_x).clamp(0, w as i32 - 1);
        for px in x1..=x2 {
            blend_pixel(img, px as u32, py as u32, color);
        }
    }
}

pub fn draw_filled_polygon(img: &mut RgbaImage, pts: &[[f32; 2]], color: Rgba<u8>) {
    if pts.len() < 3 {
        return;
    }
    let (w, h) = img.dimensions();
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    for p in pts {
        min_y = min_y.min(p[1]);
        max_y = max_y.max(p[1]);
    }
    let start_y = (min_y.floor() as i32).clamp(0, h as i32 - 1);
    let end_y = (max_y.ceil() as i32).clamp(0, h as i32 - 1);

    let mut nodes = Vec::new();
    let n = pts.len();
    for y_i in start_y..=end_y {
        let y = y_i as f32 + 0.5;
        nodes.clear();
        for i in 0..n {
            let j = if i == 0 { n - 1 } else { i - 1 };
            let p_i = pts[i];
            let p_j = pts[j];
            if (p_i[1] < y && p_j[1] >= y) || (p_j[1] < y && p_i[1] >= y) {
                let dy = p_j[1] - p_i[1];
                if dy.abs() > 1e-4 {
                    let x = p_i[0] + (y - p_i[1]) / dy * (p_j[0] - p_i[0]);
                    nodes.push(x);
                }
            }
        }
        nodes.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
        for chunk in nodes.chunks_exact(2) {
            let x1 = (chunk[0].floor() as i32).clamp(0, w as i32 - 1);
            let x2 = (chunk[1].ceil() as i32).clamp(0, w as i32 - 1);
            for x in x1..=x2 {
                blend_pixel(img, x as u32, y_i as u32, color);
            }
        }
    }
}
