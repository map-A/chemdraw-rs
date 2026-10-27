use chemdraw_core::molecule::Molecule;
use chemdraw_core::style::ChemicalStyle;
use chemdraw_core::{BondType, Element};
use image::{ImageEncoder, Rgba, RgbaImage};

/// Export Molecule to high-resolution publication-quality PNG buffer
pub fn export_to_png(
    mol: &Molecule,
    style: &ChemicalStyle,
    dpi: u32,
    transparent: bool,
) -> Result<Vec<u8>, String> {
    // 1. Calculate inclusive bounding box across all primitives
    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    for a in &mol.atoms {
        min_x = min_x.min(a.pos[0]);
        max_x = max_x.max(a.pos[0]);
        min_y = min_y.min(a.pos[1]);
        max_y = max_y.max(a.pos[1]);
    }
    for arr in &mol.arrows {
        for pt in &[arr.start_pos, arr.end_pos] {
            min_x = min_x.min(pt[0]);
            max_x = max_x.max(pt[0]);
            min_y = min_y.min(pt[1]);
            max_y = max_y.max(pt[1]);
        }
    }
    for s in &mol.shapes {
        for pt in &[s.start_pos, s.end_pos] {
            min_x = min_x.min(pt[0]);
            max_x = max_x.max(pt[0]);
            min_y = min_y.min(pt[1]);
            max_y = max_y.max(pt[1]);
        }
    }
    for b in &mol.brackets {
        for pt in &[b.start_pos, b.end_pos] {
            min_x = min_x.min(pt[0]);
            max_x = max_x.max(pt[0]);
            min_y = min_y.min(pt[1]);
            max_y = max_y.max(pt[1]);
        }
    }
    for t in &mol.texts {
        if let Some(bb) = t.bounding_box {
            min_x = min_x.min(bb[0].min(bb[2]));
            max_x = max_x.max(bb[0].max(bb[2]));
            min_y = min_y.min(bb[1].min(bb[3]));
            max_y = max_y.max(bb[1].max(bb[3]));
        } else {
            let max_line_len = t.text.lines().map(|l| l.len()).max().unwrap_or(0);
            let approx_w = (max_line_len as f32 * t.font_size.unwrap_or(12.0) * 0.6).max(30.0);
            let approx_h = (t.text.lines().count().max(1) as f32) * t.font_size.unwrap_or(12.0) * 1.3;
            min_x = min_x.min(t.pos[0]);
            max_x = max_x.max(t.pos[0] + approx_w);
            min_y = min_y.min(t.pos[1]);
            max_y = max_y.max(t.pos[1] + approx_h);
        }
    }

    if !min_x.is_finite() || !max_x.is_finite() || !min_y.is_finite() || !max_y.is_finite() {
        let img = if transparent {
            RgbaImage::from_pixel(100, 100, Rgba([0, 0, 0, 0]))
        } else {
            RgbaImage::from_pixel(100, 100, Rgba([255, 255, 255, 255]))
        };
        return encode_png(&img);
    }

    let scale = (dpi as f32 / 72.0).clamp(1.0, 8.0);
    let padding = (1.5 * scale).max(4.0);

    let width_px = (((max_x - min_x) * scale + padding * 2.0).max(120.0).round()) as u32;
    let height_px = (((max_y - min_y) * scale + padding * 2.0).max(120.0).round()) as u32;

    let offset_x = padding - min_x * scale;
    let offset_y = padding - min_y * scale;

    let bg_color = if transparent {
        Rgba([0, 0, 0, 0])
    } else {
        Rgba([255, 255, 255, 255])
    };

    let mut img = RgbaImage::from_pixel(width_px, height_px, bg_color);
    let stroke_radius = ((style.bond_stroke_width * scale * 0.5).max(1.0)).round() as i32;

    let to_px = |pos: [f32; 2]| -> (f32, f32) {
        (pos[0] * scale + offset_x, pos[1] * scale + offset_y)
    };

    // 2. Render Shapes (rectangles, ovals, paths, bioshapes)
    for s in &mol.shapes {
        let (x1, y1) = to_px(s.start_pos);
        let (x2, y2) = to_px(s.end_pos);
        let min_sx = x1.min(x2).round() as i32;
        let max_sx = x1.max(x2).round() as i32;
        let min_sy = y1.min(y2).round() as i32;
        let max_sy = y1.max(y2).round() as i32;

        let stroke_c = s.stroke_color.as_deref().and_then(parse_hex_color);
        let border_r = (s.line_width.unwrap_or(1.5) * scale * 0.5).max(1.0).round() as i32;
        let fill_col = s.fill_color.as_deref().and_then(parse_hex_color);

        match s.shape_type.as_str() {
            "oval" => {
                let cx = (min_sx + max_sx) / 2;
                let cy = (min_sy + max_sy) / 2;
                let rx = (max_sx - min_sx) / 2;
                let ry = (max_sy - min_sy) / 2;
                if let Some(col) = fill_col {
                    draw_filled_ellipse(&mut img, cx, cy, rx, ry, col);
                }
                if let Some(sc) = stroke_c {
                    draw_ellipse_outline(&mut img, cx, cy, rx, ry, border_r, sc);
                }
            }
            "line" => {
                let sc = stroke_c.unwrap_or(Rgba([0, 0, 0, 255]));
                draw_thick_line(&mut img, x1, y1, x2, y2, border_r, sc);
            }
            "path" | "bioshape" | "polygon" => {
                if let Some(ref path_d) = s.svg_path {
                    render_path_on_image(&mut img, path_d, scale, offset_x, offset_y, stroke_c, fill_col, border_r);
                }
            }
            _ => {
                if let Some(col) = fill_col {
                    draw_filled_rect(&mut img, min_sx, min_sy, max_sx, max_sy, col);
                }
                if let Some(sc) = stroke_c {
                    draw_rect_outline(&mut img, min_sx, min_sy, max_sx, max_sy, border_r, sc);
                }
            }
        }
    }

    // 3. Render Bonds
    for bond in &mol.bonds {
        let a = match mol.get_atom(bond.source) {
            Some(a) => a,
            None => continue,
        };
        let b = match mol.get_atom(bond.target) {
            Some(b) => b,
            None => continue,
        };

        let (x1, y1) = to_px(a.pos);
        let (x2, y2) = to_px(b.pos);

        let dx = x2 - x1;
        let dy = y2 - y1;
        let len = (dx * dx + dy * dy).sqrt().max(0.001);
        let perp_x = -dy / len;
        let perp_y = dx / len;

        let bond_color = bond.color.as_deref().and_then(parse_hex_color).unwrap_or(Rgba([0, 0, 0, 255]));

        match bond.bond_type {
            BondType::Single => {
                draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
            }
            BondType::Double => {
                let spacing = style.double_bond_spacing * scale;
                match bond.double_position.as_deref() {
                    Some("Left") => {
                        draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
                        let ox = perp_x * spacing;
                        let oy = perp_y * spacing;
                        let trim = 0.08;
                        let sx = x1 + ox + dx * trim;
                        let sy = y1 + oy + dy * trim;
                        let ex = x2 + ox - dx * trim;
                        let ey = y2 + oy - dy * trim;
                        draw_thick_line(&mut img, sx, sy, ex, ey, stroke_radius, bond_color);
                    }
                    Some("Right") => {
                        draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
                        let ox = -perp_x * spacing;
                        let oy = -perp_y * spacing;
                        let trim = 0.08;
                        let sx = x1 + ox + dx * trim;
                        let sy = y1 + oy + dy * trim;
                        let ex = x2 + ox - dx * trim;
                        let ey = y2 + oy - dy * trim;
                        draw_thick_line(&mut img, sx, sy, ex, ey, stroke_radius, bond_color);
                    }
                    _ => {
                        let off = spacing * 0.5;
                        let ox = perp_x * off;
                        let oy = perp_y * off;
                        draw_thick_line(&mut img, x1 + ox, y1 + oy, x2 + ox, y2 + oy, stroke_radius, bond_color);
                        draw_thick_line(&mut img, x1 - ox, y1 - oy, x2 - ox, y2 - oy, stroke_radius, bond_color);
                    }
                }
            }
            BondType::Triple => {
                let off = style.double_bond_spacing * 0.8 * scale;
                let ox = perp_x * off;
                let oy = perp_y * off;
                draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
                draw_thick_line(&mut img, x1 + ox, y1 + oy, x2 + ox, y2 + oy, stroke_radius, bond_color);
                draw_thick_line(&mut img, x1 - ox, y1 - oy, x2 - ox, y2 - oy, stroke_radius, bond_color);
            }
            BondType::Wedge => {
                let half_w = (style.bold_width * 0.5 * scale).max(2.0);
                let pts = [
                    [x1, y1],
                    [x2 + perp_x * half_w, y2 + perp_y * half_w],
                    [x2 - perp_x * half_w, y2 - perp_y * half_w],
                ];
                draw_filled_polygon(&mut img, &pts, bond_color);
                draw_thick_line(&mut img, x1, y1, x2 + perp_x * half_w, y2 + perp_y * half_w, stroke_radius, bond_color);
                draw_thick_line(&mut img, x1, y1, x2 - perp_x * half_w, y2 - perp_y * half_w, stroke_radius, bond_color);
                draw_thick_line(&mut img, x2 - perp_x * half_w, y2 - perp_y * half_w, x2 + perp_x * half_w, y2 + perp_y * half_w, stroke_radius, bond_color);
            }
            BondType::Hash => {
                let half_w = (style.bold_width * 0.5 * scale).max(2.0);
                let num_rungs = 8;
                for i in 1..=num_rungs {
                    let t = i as f32 / (num_rungs as f32 + 0.5);
                    let rx = x1 + dx * t;
                    let ry = y1 + dy * t;
                    let hw = half_w * t;
                    draw_thick_line(
                        &mut img,
                        rx - perp_x * hw,
                        ry - perp_y * hw,
                        rx + perp_x * hw,
                        ry + perp_y * hw,
                        stroke_radius,
                        bond_color,
                    );
                }
            }
            BondType::Aromatic => {
                let spacing = style.double_bond_spacing * scale;
                draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
                let off_dir = if bond.double_position.as_deref() == Some("Right") { -1.0 } else { 1.0 };
                let ox = perp_x * spacing * off_dir;
                let oy = perp_y * spacing * off_dir;
                let num_dashes = 5;
                for i in 0..num_dashes {
                    let t_start = (i as f32 + 0.15) / (num_dashes as f32);
                    let t_end = (i as f32 + 0.85) / (num_dashes as f32);
                    let sx = x1 + ox + dx * t_start;
                    let sy = y1 + oy + dy * t_start;
                    let ex = x1 + ox + dx * t_end;
                    let ey = y1 + oy + dy * t_end;
                    draw_thick_line(&mut img, sx, sy, ex, ey, stroke_radius, bond_color);
                }
            }
        }
    }

    // 2.5 Render Brackets
    let bracket_radius = (1.2 * scale).max(1.0).round() as i32;
    for b in &mol.brackets {
        let bracket_color = b.color.as_deref().and_then(parse_hex_color).unwrap_or(Rgba([0, 0, 0, 255]));
        let (x1, y1) = to_px(b.start_pos);
        let (x2, y2) = to_px(b.end_pos);
        let min_x = x1.min(x2);
        let max_x = x1.max(x2);
        let min_y = y1.min(y2);
        let max_y = y1.max(y2);
        let lip = 8.0 * scale;

        if (max_x - min_x).abs() > 10.0 * scale {
            draw_thick_line(&mut img, min_x + lip, min_y, min_x, min_y, bracket_radius, bracket_color);
            draw_thick_line(&mut img, min_x, min_y, min_x, max_y, bracket_radius, bracket_color);
            draw_thick_line(&mut img, min_x, max_y, min_x + lip, max_y, bracket_radius, bracket_color);

            draw_thick_line(&mut img, max_x - lip, min_y, max_x, min_y, bracket_radius, bracket_color);
            draw_thick_line(&mut img, max_x, min_y, max_x, max_y, bracket_radius, bracket_color);
            draw_thick_line(&mut img, max_x, max_y, max_x - lip, max_y, bracket_radius, bracket_color);
        } else {
            draw_thick_line(&mut img, min_x + lip, min_y, min_x, min_y, bracket_radius, bracket_color);
            draw_thick_line(&mut img, min_x, min_y, min_x, max_y, bracket_radius, bracket_color);
            draw_thick_line(&mut img, min_x, max_y, min_x + lip, max_y, bracket_radius, bracket_color);
        }
    }

    // 4. Render Atoms (Text labels with bond knockout mask)
    let valence_map = mol.compute_valence_map();
    let atom_font_size_px = style.atom_font_size * scale;
    let mask_pad = 2.5 * scale;
    {
        let mut font_reg = crate::fonts::FontRegistry::global().write().unwrap();
        for atom in &mol.atoms {
            let is_carbon = atom.element == Element::C;
            let valence_used = valence_map.get(&atom.id).copied().unwrap_or(0);

            if is_carbon && valence_used > 0 && atom.custom_label.is_none() && atom.charge == 0 && !style.show_terminal_carbons {
                continue; // standard line-angle skeletal carbon omission
            }

            let label = if let Some(ref clbl) = atom.custom_label {
                clbl.clone()
            } else {
                let implicit_h = mol.implicit_hydrogens_cached(atom, valence_used);
                let mut s = atom.element.symbol().to_string();
                if implicit_h > 1 {
                    s.push_str(&format!("H{}", implicit_h));
                } else if implicit_h == 1 {
                    s.push('H');
                }
                if atom.charge == 1 {
                    s.push('+');
                } else if atom.charge == -1 {
                    s.push('-');
                } else if atom.charge > 1 {
                    s.push_str(&format!("+{}", atom.charge));
                } else if atom.charge < -1 {
                    s.push_str(&format!("-{}", atom.charge.abs()));
                }
                s
            };

            let (ax, ay) = to_px(atom.pos);
            let atom_col = atom.color.as_deref().and_then(parse_hex_color).unwrap_or(Rgba([0, 0, 0, 255]));
            let baseline_y = ay + atom_font_size_px * 0.35;

            font_reg.draw_text(
                &mut img,
                &label,
                "Arial",
                false,
                false,
                ax,
                baseline_y,
                atom_font_size_px,
                atom_col,
                "center",
                Some(mask_pad),
                Some(bg_color),
            );
        }

        // 5. Render Reaction Arrows
                let arrow_radius = (1.1 * scale).max(1.0).round() as i32;
        for arr in &mol.arrows {
            let arrow_color = arr.color.as_deref().and_then(parse_hex_color).unwrap_or(Rgba([0, 0, 0, 255]));
            let (x1, y1) = to_px(arr.start_pos);
            let (x2, y2) = to_px(arr.end_pos);

            let dx = x2 - x1;
            let dy = y2 - y1;
            let _len = (dx * dx + dy * dy).sqrt().max(1.0);
            let head_len = 10.0 * scale;

            if arr.arrow_type == "curved" || arr.arrow_type == "curved_half" {
                let mid_x = (x1 + x2) * 0.5 - dy * 0.35;
                let mid_y = (y1 + y2) * 0.5 + dx * 0.35;
                let steps = 16;
                let mut prev_x = x1;
                let mut prev_y = y1;
                for s in 1..=steps {
                    let t = s as f32 / steps as f32;
                    let it = 1.0 - t;
                    let x = it * it * x1 + 2.0 * it * t * mid_x + t * t * x2;
                    let y = it * it * y1 + 2.0 * it * t * mid_y + t * t * y2;
                    draw_thick_line(&mut img, prev_x, prev_y, x, y, arrow_radius, arrow_color);
                    prev_x = x;
                    prev_y = y;
                }
                let end_angle = (y2 - mid_y).atan2(x2 - mid_x);
                let a1_x = x2 - head_len * (end_angle - std::f32::consts::FRAC_PI_6).cos();
                let a1_y = y2 - head_len * (end_angle - std::f32::consts::FRAC_PI_6).sin();
                draw_thick_line(&mut img, x2, y2, a1_x, a1_y, arrow_radius, arrow_color);
                if arr.arrow_type == "curved" {
                    let a2_x = x2 - head_len * (end_angle + std::f32::consts::FRAC_PI_6).cos();
                    let a2_y = y2 - head_len * (end_angle + std::f32::consts::FRAC_PI_6).sin();
                    draw_thick_line(&mut img, x2, y2, a2_x, a2_y, arrow_radius, arrow_color);
                }
            } else {
                draw_thick_line(&mut img, x1, y1, x2, y2, arrow_radius, arrow_color);
                let angle = dy.atan2(dx);
                let a1_x = x2 - head_len * (angle - std::f32::consts::FRAC_PI_6).cos();
                let a1_y = y2 - head_len * (angle - std::f32::consts::FRAC_PI_6).sin();
                let a2_x = x2 - head_len * (angle + std::f32::consts::FRAC_PI_6).cos();
                let a2_y = y2 - head_len * (angle + std::f32::consts::FRAC_PI_6).sin();
                draw_thick_line(&mut img, x2, y2, a1_x, a1_y, arrow_radius, arrow_color);
                draw_thick_line(&mut img, x2, y2, a2_x, a2_y, arrow_radius, arrow_color);
            }
        }

        // 6. Render Standalone Text Annotations
        for t in &mol.texts {
            let (tx, ty) = to_px(t.pos);
            let font_size_px = t.font_size.unwrap_or(10.0) * scale;
            let bold = t.bold.unwrap_or(false);
            let italic = t.italic.unwrap_or(false);
            let family = t.font_family.as_deref().unwrap_or("Arial");
            let alignment = t.alignment.as_deref().unwrap_or("left");
            let text_color = t.color.as_deref().and_then(parse_hex_color).unwrap_or(Rgba([0, 0, 0, 255]));

            let line_height = font_size_px * 1.25;
            let mut cur_baseline = ty;

            for line in t.text.lines() {
                font_reg.draw_text(
                    &mut img,
                    line,
                    family,
                    bold,
                    italic,
                    tx,
                    cur_baseline,
                    font_size_px,
                    text_color,
                    alignment,
                    None,
                    None,
                );
                cur_baseline += line_height;
            }
        }
    }

    encode_png(&img)
}

#[inline]
fn blend_pixel(img: &mut RgbaImage, x: u32, y: u32, src: Rgba<u8>) {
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
        let r = ((src.0[0] as f32 * src_a + dst.0[0] as f32 * dst_a * (1.0 - src_a)) / out_a).round() as u8;
        let g = ((src.0[1] as f32 * src_a + dst.0[1] as f32 * dst_a * (1.0 - src_a)) / out_a).round() as u8;
        let b = ((src.0[2] as f32 * src_a + dst.0[2] as f32 * dst_a * (1.0 - src_a)) / out_a).round() as u8;
        let a = (out_a * 255.0).round().min(255.0) as u8;
        img.put_pixel(x, y, Rgba([r, g, b, a]));
    }
}

fn parse_hex_color(s: &str) -> Option<Rgba<u8>> {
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

fn draw_filled_rect(img: &mut RgbaImage, x1: i32, y1: i32, x2: i32, y2: i32, color: Rgba<u8>) {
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

fn draw_rect_outline(img: &mut RgbaImage, x1: i32, y1: i32, x2: i32, y2: i32, radius: i32, color: Rgba<u8>) {
    draw_thick_line(img, x1 as f32, y1 as f32, x2 as f32, y1 as f32, radius, color);
    draw_thick_line(img, x2 as f32, y1 as f32, x2 as f32, y2 as f32, radius, color);
    draw_thick_line(img, x2 as f32, y2 as f32, x1 as f32, y2 as f32, radius, color);
    draw_thick_line(img, x1 as f32, y2 as f32, x1 as f32, y1 as f32, radius, color);
}

fn draw_ellipse_outline(img: &mut RgbaImage, cx: i32, cy: i32, rx: i32, ry: i32, radius: i32, color: Rgba<u8>) {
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

fn draw_filled_circle(img: &mut RgbaImage, cx: i32, cy: i32, radius: i32, color: Rgba<u8>) {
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

fn draw_thick_line(img: &mut RgbaImage, x1: f32, y1: f32, x2: f32, y2: f32, radius: i32, color: Rgba<u8>) {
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


fn draw_filled_ellipse(img: &mut RgbaImage, cx: i32, cy: i32, rx: i32, ry: i32, color: Rgba<u8>) {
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

fn draw_filled_polygon(img: &mut RgbaImage, pts: &[[f32; 2]], color: Rgba<u8>) {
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

fn render_path_on_image(
    img: &mut RgbaImage,
    path_d: &str,
    scale: f32,
    offset_x: f32,
    offset_y: f32,
    stroke_color: Option<Rgba<u8>>,
    fill_color: Option<Rgba<u8>>,
    stroke_radius: i32,
) {
    let to_px = |p: [f32; 2]| -> [f32; 2] {
        [p[0] * scale + offset_x, p[1] * scale + offset_y]
    };

    let mut contours: Vec<Vec<[f32; 2]>> = Vec::new();
    let mut current_contour: Vec<[f32; 2]> = Vec::new();
    let mut cur_pt = [0.0f32, 0.0f32];
    let mut start_pt = [0.0f32, 0.0f32];

    let commands = parse_svg_path_commands(path_d);
    for (cmd, args) in commands {
        match cmd {
            'M' => {
                if !current_contour.is_empty() {
                    contours.push(std::mem::take(&mut current_contour));
                }
                if args.len() >= 2 {
                    cur_pt = [args[0], args[1]];
                    start_pt = cur_pt;
                    current_contour.push(to_px(cur_pt));
                }
            }
            'L' => {
                for chunk in args.chunks_exact(2) {
                    cur_pt = [chunk[0], chunk[1]];
                    current_contour.push(to_px(cur_pt));
                }
            }
            'C' => {
                for chunk in args.chunks_exact(6) {
                    let p0 = cur_pt;
                    let p1 = [chunk[0], chunk[1]];
                    let p2 = [chunk[2], chunk[3]];
                    let p3 = [chunk[4], chunk[5]];
                    for step in 1..=16 {
                        let t = step as f32 / 16.0;
                        let it = 1.0 - t;
                        let x = it * it * it * p0[0]
                            + 3.0 * it * it * t * p1[0]
                            + 3.0 * it * t * t * p2[0]
                            + t * t * t * p3[0];
                        let y = it * it * it * p0[1]
                            + 3.0 * it * it * t * p1[1]
                            + 3.0 * it * t * t * p2[1]
                            + t * t * t * p3[1];
                        current_contour.push(to_px([x, y]));
                    }
                    cur_pt = p3;
                }
            }
            'Z' | 'z' => {
                if !current_contour.is_empty() {
                    current_contour.push(to_px(start_pt));
                    contours.push(std::mem::take(&mut current_contour));
                }
                cur_pt = start_pt;
            }
            _ => {}
        }
    }
    if !current_contour.is_empty() {
        contours.push(current_contour);
    }

    if let Some(fc) = fill_color {
        for c in &contours {
            if c.len() >= 3 {
                draw_filled_polygon(img, c, fc);
            }
        }
    }

    if let Some(sc) = stroke_color {
        for c in &contours {
            for i in 0..c.len().saturating_sub(1) {
                draw_thick_line(img, c[i][0], c[i][1], c[i + 1][0], c[i + 1][1], stroke_radius, sc);
            }
        }
    }
}

fn parse_svg_path_commands(d: &str) -> Vec<(char, Vec<f32>)> {
    let mut result = Vec::new();
    let mut current_cmd = ' ';
    let mut current_numbers = Vec::new();
    let mut num_buf = String::new();

    let flush_num = |buf: &mut String, nums: &mut Vec<f32>| {
        if !buf.is_empty() {
            if let Ok(v) = buf.parse::<f32>() {
                nums.push(v);
            }
            buf.clear();
        }
    };

    let flush_cmd = |cmd: &mut char, nums: &mut Vec<f32>, res: &mut Vec<(char, Vec<f32>)>| {
        if *cmd != ' ' {
            res.push((*cmd, std::mem::take(nums)));
            *cmd = ' ';
        }
    };

    for ch in d.chars() {
        if ch.is_ascii_alphabetic() && ch != 'e' && ch != 'E' {
            flush_num(&mut num_buf, &mut current_numbers);
            flush_cmd(&mut current_cmd, &mut current_numbers, &mut result);
            current_cmd = ch;
        } else if ch == ',' || ch.is_whitespace() {
            flush_num(&mut num_buf, &mut current_numbers);
        } else if ch == '-' {
            flush_num(&mut num_buf, &mut current_numbers);
            num_buf.push(ch);
        } else {
            num_buf.push(ch);
        }
    }
    flush_num(&mut num_buf, &mut current_numbers);
    flush_cmd(&mut current_cmd, &mut current_numbers, &mut result);

    result
}

fn encode_png(img: &RgbaImage) -> Result<Vec<u8>, String> {
    let mut bytes = Vec::new();
    let encoder = image::codecs::png::PngEncoder::new(&mut bytes);
    encoder
        .write_image(
            img.as_raw(),
            img.width(),
            img.height(),
            image::ExtendedColorType::Rgba8,
        )
        .map_err(|e| format!("PNG 编码失败: {}", e))?;
    Ok(bytes)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_export_png_basic() {
        let mut mol = Molecule::new();
        let a = mol.add_atom(Element::O, [10.0, 10.0]);
        let b = mol.add_atom(Element::H, [30.0, 10.0]);
        mol.add_bond(a, b, BondType::Single);

        let style = ChemicalStyle::default();
        let png = export_to_png(&mol, &style, 150, false).expect("PNG encode should succeed");
        assert!(png.starts_with(b"\x89PNG\r\n\x1a\n"));
    }

    #[test]
    fn test_export_png_zero_atoms() {
        let mut mol = Molecule::new();
        mol.shapes.push(chemdraw_core::DrawingShape {
            id: 1,
            shape_type: "oval".to_string(),
            start_pos: [20.0, 20.0],
            end_pos: [100.0, 80.0],
            stroke_color: Some("#ff0000".to_string()),
            fill_color: None,
            line_width: Some(2.0),
            line_style: None,
            svg_path: None,
            z_order: None,
        });

        let style = ChemicalStyle::default();
        let png = export_to_png(&mol, &style, 150, false).expect("PNG encode should succeed");
        assert!(png.starts_with(b"\x89PNG\r\n\x1a\n"));
    }
}
