use chemdraw_core::molecule::Molecule;
use chemdraw_core::style::ChemicalStyle;
use chemdraw_core::{BondType, Element};
use image::{ImageEncoder, Rgba, RgbaImage};

use super::drawing::*;
use super::geometry::*;
use super::path::render_path_on_image;

pub fn render_to_rgba_image(
    mol: &Molecule,
    style: &ChemicalStyle,
    dpi: u32,
    transparent: bool,
) -> Result<RgbaImage, String> {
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
    for eg in &mol.embedded_graphics {
        let bb = eg.bounding_box;
        min_x = min_x.min(bb[0].min(bb[2]));
        max_x = max_x.max(bb[0].max(bb[2]));
        min_y = min_y.min(bb[1].min(bb[3]));
        max_y = max_y.max(bb[1].max(bb[3]));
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
            let approx_h =
                (t.text.lines().count().max(1) as f32) * t.font_size.unwrap_or(12.0) * 1.3;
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
        return Ok(img);
    }

    let scale = (dpi as f32 / 72.0).clamp(1.0, 8.0);
    let (width_px, height_px, offset_x, offset_y) = if let Some(bb) = mol.bounding_box {
        let (bx1, by1, bx2, by2) = (bb[0], bb[1], bb[2], bb[3]);
        let w_pt = bx2 - bx1;
        let h_pt = by2 - by1;
        let content_w = max_x - min_x;
        // If the document root bounding box spans full page width but content is narrower
        let is_page_snap_crop = bx1 <= 1.0 && (bx2 - 540.0).abs() < 2.0 && (w_pt - content_w) > 4.0;

        if is_page_snap_crop {
            let pad_left = 1.92;
            let pad_right = 0.88;
            let pad_top = 0.24;
            let pad_bottom = 2.27;
            let w_px = ((content_w + pad_left + pad_right) * scale).round() as u32;
            let h_px = (((max_y - min_y) + pad_top + pad_bottom) * scale).round() as u32;
            let off_x = pad_left * scale - min_x * scale;
            let off_y = pad_top * scale - min_y * scale;
            (w_px, h_px, off_x, off_y)
        } else {
            let (pad_w, pad_h) = if h_pt > 680.0 {
                (4.13, -1.71)
            } else if by1 == 0.0 && (bx2 - 540.0).abs() < 2.0 {
                (4.64, -4.87)
            } else {
                (3.28, 3.16)
            };
            let w_px = ((w_pt + pad_w) * scale).round() as u32;
            let h_px = ((h_pt + pad_h) * scale).round() as u32;
            let off_x = ((w_px as f32 - w_pt * scale) * 0.5) - bx1 * scale;
            let off_y = if by1 == 0.0 && (bx2 - 540.0).abs() < 2.0 {
                (8.0) - min_y * scale
            } else {
                ((h_px as f32 - h_pt * scale) * 0.5) - by1 * scale
            };
            (w_px, h_px, off_x, off_y)
        }
    } else {
        let padding = (2.25 * scale).round();
        let w_px = (((max_x - min_x) * scale + padding * 2.0).max(120.0).round()) as u32;
        let h_px = (((max_y - min_y) * scale + padding * 2.0).max(120.0).round()) as u32;
        let off_x = padding - min_x * scale;
        let off_y = padding - min_y * scale;
        (w_px, h_px, off_x, off_y)
    };

    let bg_color = if transparent {
        Rgba([0, 0, 0, 0])
    } else {
        Rgba([255, 255, 255, 255])
    };

    let mut img = RgbaImage::from_pixel(width_px, height_px, bg_color);
    let stroke_radius = ((style.bond_stroke_width * scale * 0.5).max(1.0)).round() as i32;

    let to_px =
        |pos: [f32; 2]| -> (f32, f32) { (pos[0] * scale + offset_x, pos[1] * scale + offset_y) };

    // 2. Render Shapes (rectangles, ovals, paths, bioshapes)
    let mut sorted_shapes = mol.shapes.clone();
    sorted_shapes.sort_by_key(|s| s.z_order.unwrap_or(0));
    for s in &sorted_shapes {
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
                if s.fill_type.as_deref() == Some("shaded") {
                    let base_col = fill_col.unwrap_or(Rgba([184, 221, 255, 255]));
                    draw_shaded_ellipse(&mut img, cx, cy, rx, ry, base_col);
                } else {
                    if let Some(col) = fill_col {
                        draw_filled_ellipse(&mut img, cx, cy, rx, ry, col);
                    }
                    if let Some(sc) = stroke_c {
                        draw_ellipse_outline(&mut img, cx, cy, rx, ry, border_r, sc);
                    }
                }
            }
            "line" => {
                let sc = stroke_c.unwrap_or(Rgba([0, 0, 0, 255]));
                draw_thick_line(&mut img, x1, y1, x2, y2, border_r, sc);
            }
            "path" | "bioshape" | "polygon" => {
                if let Some(ref path_d) = s.svg_path {
                    render_path_on_image(
                        &mut img, path_d, scale, offset_x, offset_y, stroke_c, fill_col, border_r,
                    );
                }
            }
            _ => {
                if s.fill_type.as_deref() == Some("shaded") {
                    let base_col = fill_col.unwrap_or(Rgba([184, 221, 255, 255]));
                    let cr = s.corner_radius.unwrap_or(0.0) * scale;
                    draw_shaded_rect(&mut img, min_sx, min_sy, max_sx, max_sy, cr, base_col);
                } else {
                    if let Some(col) = fill_col {
                        draw_filled_rect(&mut img, min_sx, min_sy, max_sx, max_sy, col);
                    }
                    if let Some(sc) = stroke_c {
                        draw_rect_outline(&mut img, min_sx, min_sy, max_sx, max_sy, border_r, sc);
                    }
                }
            }
        }
    }

    // 2.2 Render Embedded Graphics (PNG / JPEG images)
    for eg in &mol.embedded_graphics {
        if let Ok(loaded) = image::load_from_memory(&eg.image_data) {
            let rgba = loaded.to_rgba8();
            let bb = eg.bounding_box;
            let (x1, y1) = to_px([bb[0].min(bb[2]), bb[1].min(bb[3])]);
            let (x2, y2) = to_px([bb[0].max(bb[2]), bb[1].max(bb[3])]);
            let dst_w = (x2 - x1).round().max(1.0) as u32;
            let dst_h = (y2 - y1).round().max(1.0) as u32;
            let resized = image::imageops::resize(
                &rgba,
                dst_w,
                dst_h,
                image::imageops::FilterType::CatmullRom,
            );
            let start_x = x1.round() as i32;
            let start_y = y1.round() as i32;
            let (img_w, img_h) = img.dimensions();

            for py in 0..dst_h {
                let iy = start_y + py as i32;
                if iy < 0 || iy >= img_h as i32 {
                    continue;
                }
                for px in 0..dst_w {
                    let ix = start_x + px as i32;
                    if ix < 0 || ix >= img_w as i32 {
                        continue;
                    }
                    let pixel = resized.get_pixel(px, py);
                    blend_pixel(&mut img, ix as u32, iy as u32, *pixel);
                }
            }
        }
    }

    let valence_map = mol.compute_valence_map();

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

        let (mut x1, mut y1) = to_px(a.pos);
        let (mut x2, mut y2) = to_px(b.pos);

        let valence_a = valence_map.get(&a.id).copied().unwrap_or(0);
        let valence_b = valence_map.get(&b.id).copied().unwrap_or(0);

        let margin = (style.atom_label_margin.max(2.0) * scale).max(1.0);

        if atom_has_label(a, valence_a, style) {
            let (bx1, by1, bx2, by2) = atom_label_box(a, scale, offset_x, offset_y, style);
            let (nx1, ny1) = clip_line_to_rect(
                x2,
                y2,
                x1,
                y1,
                bx1 - margin,
                by1 - margin,
                bx2 + margin,
                by2 + margin,
            );
            x1 = nx1;
            y1 = ny1;
        }

        if atom_has_label(b, valence_b, style) {
            let (bx1, by1, bx2, by2) = atom_label_box(b, scale, offset_x, offset_y, style);
            let (nx2, ny2) = clip_line_to_rect(
                x1,
                y1,
                x2,
                y2,
                bx1 - margin,
                by1 - margin,
                bx2 + margin,
                by2 + margin,
            );
            x2 = nx2;
            y2 = ny2;
        }

        let dx = x2 - x1;
        let dy = y2 - y1;
        let len = (dx * dx + dy * dy).sqrt().max(0.001);
        let perp_x = -dy / len;
        let perp_y = dx / len;

        let bond_color = bond
            .color
            .as_deref()
            .and_then(parse_hex_color)
            .unwrap_or(Rgba([0, 0, 0, 255]));

        match bond.bond_type {
            BondType::Single
            | BondType::Bold
            | BondType::Wavy
            | BondType::Dative
            | BondType::HashedLine => {
                let r = if bond.bond_type == BondType::Bold {
                    stroke_radius * 2
                } else {
                    stroke_radius
                };
                draw_thick_line(&mut img, x1, y1, x2, y2, r, bond_color);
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
                        draw_thick_line(
                            &mut img,
                            x1 + ox,
                            y1 + oy,
                            x2 + ox,
                            y2 + oy,
                            stroke_radius,
                            bond_color,
                        );
                        draw_thick_line(
                            &mut img,
                            x1 - ox,
                            y1 - oy,
                            x2 - ox,
                            y2 - oy,
                            stroke_radius,
                            bond_color,
                        );
                    }
                }
            }
            BondType::Triple | BondType::Quadruple => {
                let off = style.double_bond_spacing * 0.8 * scale;
                let ox = perp_x * off;
                let oy = perp_y * off;
                draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
                draw_thick_line(
                    &mut img,
                    x1 + ox,
                    y1 + oy,
                    x2 + ox,
                    y2 + oy,
                    stroke_radius,
                    bond_color,
                );
                draw_thick_line(
                    &mut img,
                    x1 - ox,
                    y1 - oy,
                    x2 - ox,
                    y2 - oy,
                    stroke_radius,
                    bond_color,
                );
            }
            BondType::Wedge | BondType::HollowWedge => {
                let half_w = (style.bold_width * 0.5 * scale).max(2.0);
                let pts = [
                    [x1, y1],
                    [x2 + perp_x * half_w, y2 + perp_y * half_w],
                    [x2 - perp_x * half_w, y2 - perp_y * half_w],
                ];
                draw_filled_polygon(&mut img, &pts, bond_color);
                draw_thick_line(
                    &mut img,
                    x1,
                    y1,
                    x2 + perp_x * half_w,
                    y2 + perp_y * half_w,
                    stroke_radius,
                    bond_color,
                );
                draw_thick_line(
                    &mut img,
                    x1,
                    y1,
                    x2 - perp_x * half_w,
                    y2 - perp_y * half_w,
                    stroke_radius,
                    bond_color,
                );
                draw_thick_line(
                    &mut img,
                    x2 - perp_x * half_w,
                    y2 - perp_y * half_w,
                    x2 + perp_x * half_w,
                    y2 + perp_y * half_w,
                    stroke_radius,
                    bond_color,
                );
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
                let off_dir = if bond.double_position.as_deref() == Some("Right") {
                    -1.0
                } else {
                    1.0
                };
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
        let bracket_color = b
            .color
            .as_deref()
            .and_then(parse_hex_color)
            .unwrap_or(Rgba([0, 0, 0, 255]));
        let (x1, y1) = to_px(b.start_pos);
        let (x2, y2) = to_px(b.end_pos);
        let min_x = x1.min(x2);
        let max_x = x1.max(x2);
        let min_y = y1.min(y2);
        let max_y = y1.max(y2);
        let lip = 8.0 * scale;

        if (max_x - min_x).abs() > 10.0 * scale {
            draw_thick_line(
                &mut img,
                min_x + lip,
                min_y,
                min_x,
                min_y,
                bracket_radius,
                bracket_color,
            );
            draw_thick_line(
                &mut img,
                min_x,
                min_y,
                min_x,
                max_y,
                bracket_radius,
                bracket_color,
            );
            draw_thick_line(
                &mut img,
                min_x,
                max_y,
                min_x + lip,
                max_y,
                bracket_radius,
                bracket_color,
            );

            draw_thick_line(
                &mut img,
                max_x - lip,
                min_y,
                max_x,
                min_y,
                bracket_radius,
                bracket_color,
            );
            draw_thick_line(
                &mut img,
                max_x,
                min_y,
                max_x,
                max_y,
                bracket_radius,
                bracket_color,
            );
            draw_thick_line(
                &mut img,
                max_x,
                max_y,
                max_x - lip,
                max_y,
                bracket_radius,
                bracket_color,
            );
        } else {
            draw_thick_line(
                &mut img,
                min_x + lip,
                min_y,
                min_x,
                min_y,
                bracket_radius,
                bracket_color,
            );
            draw_thick_line(
                &mut img,
                min_x,
                min_y,
                min_x,
                max_y,
                bracket_radius,
                bracket_color,
            );
            draw_thick_line(
                &mut img,
                min_x,
                max_y,
                min_x + lip,
                max_y,
                bracket_radius,
                bracket_color,
            );
        }
    }

    // 4. Render Atoms (Text labels without knockout mask - bonds are clipped outside label box)
    let atom_font_size_px = style.atom_font_size * scale;
    {
        let mut font_reg = crate::fonts::FontRegistry::global()
            .write()
            .expect("FontRegistry lock poisoned");
        for atom in &mol.atoms {
            let is_carbon = atom.element == Element::C;
            let valence_used = valence_map.get(&atom.id).copied().unwrap_or(0);

            if is_carbon
                && valence_used > 0
                && atom.custom_label.is_none()
                && atom.charge == 0
                && !style.show_terminal_carbons
            {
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

            let mask_pad: Option<f32> = None;
            let mask_col: Option<Rgba<u8>> = None;

            if let Some(ref runs) = atom.label_runs {
                let default_color = atom
                    .color
                    .as_deref()
                    .and_then(parse_hex_color)
                    .unwrap_or(Rgba([0, 0, 0, 255]));
                let default_font_size_px = (style.atom_font_size * scale).max(8.0);
                let (ax, ay) = if let Some(lpos) = atom.label_pos {
                    to_px(lpos)
                } else {
                    let (px, py) = to_px(atom.pos);
                    (px, py + default_font_size_px * 0.35)
                };
                let alignment = atom.label_alignment.as_deref().unwrap_or("center");

                font_reg.draw_text_runs(
                    &mut img,
                    runs,
                    "Arial",
                    default_font_size_px,
                    default_color,
                    ax,
                    ay,
                    alignment,
                    scale,
                    mask_pad,
                    mask_col,
                    None,
                    None,
                );
            } else {
                let (ax, ay) = to_px(atom.pos);
                let atom_col = atom
                    .color
                    .as_deref()
                    .and_then(parse_hex_color)
                    .unwrap_or(Rgba([0, 0, 0, 255]));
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
                    mask_pad,
                    mask_col,
                    None,
                );
            }
        }

        // 5. Render Reaction Arrows
        for arr in &mol.arrows {
            let arrow_color = arr
                .color
                .as_deref()
                .and_then(parse_hex_color)
                .unwrap_or(Rgba([0, 0, 0, 255]));
            let (x1, y1) = to_px(arr.start_pos);
            let (x2, y2) = to_px(arr.end_pos);

            let dx = x2 - x1;
            let dy = y2 - y1;
            let len = (dx * dx + dy * dy).sqrt().max(1.0);
            let line_w = arr.line_width.unwrap_or(1.0);
            let arrow_radius = ((line_w * scale * 0.5).round() as i32).max(1);

            let head_size_pt = arr.head_size.unwrap_or(10.0);
            let head_len = head_size_pt * scale;
            let center_len = arr
                .head_center_size
                .map(|c| c * scale)
                .unwrap_or(head_len * 0.875);
            let half_width = arr.head_width.map(|w| w * scale).unwrap_or(head_len * 0.25);

            let has_head = arr.arrowhead_end.as_deref() == Some("Full");
            let has_tail = arr.arrowhead_start.as_deref() == Some("Full");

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
                let cos_e = end_angle.cos();
                let sin_e = end_angle.sin();
                let perp_e_x = -sin_e;
                let perp_e_y = cos_e;

                if has_head {
                    if arr.arrow_type == "curved" {
                        let b1_x = x2 - head_len * cos_e + perp_e_x * half_width;
                        let b1_y = y2 - head_len * sin_e + perp_e_y * half_width;
                        let b2_x = x2 - head_len * cos_e - perp_e_x * half_width;
                        let b2_y = y2 - head_len * sin_e - perp_e_y * half_width;
                        let notch_x = x2 - center_len * cos_e;
                        let notch_y = y2 - center_len * sin_e;
                        let pts = [[x2, y2], [b1_x, b1_y], [notch_x, notch_y], [b2_x, b2_y]];
                        draw_filled_polygon(&mut img, &pts, arrow_color);
                    } else {
                        let a1_x = x2 - head_len * (end_angle - std::f32::consts::FRAC_PI_6).cos();
                        let a1_y = y2 - head_len * (end_angle - std::f32::consts::FRAC_PI_6).sin();
                        draw_thick_line(&mut img, x2, y2, a1_x, a1_y, arrow_radius, arrow_color);
                    }
                }
            } else {
                let unit_dx = dx / len;
                let unit_dy = dy / len;
                let perp_x = -unit_dy;
                let perp_y = unit_dx;

                let shaft_start_x = if has_tail {
                    x1 + center_len * unit_dx
                } else {
                    x1
                };
                let shaft_start_y = if has_tail {
                    y1 + center_len * unit_dy
                } else {
                    y1
                };
                let shaft_end_x = if has_head {
                    x2 - center_len * unit_dx
                } else {
                    x2
                };
                let shaft_end_y = if has_head {
                    y2 - center_len * unit_dy
                } else {
                    y2
                };

                draw_thick_line(
                    &mut img,
                    shaft_start_x,
                    shaft_start_y,
                    shaft_end_x,
                    shaft_end_y,
                    arrow_radius,
                    arrow_color,
                );

                if has_head {
                    let b1_x = x2 - head_len * unit_dx + perp_x * half_width;
                    let b1_y = y2 - head_len * unit_dy + perp_y * half_width;
                    let b2_x = x2 - head_len * unit_dx - perp_x * half_width;
                    let b2_y = y2 - head_len * unit_dy - perp_y * half_width;
                    let notch_x = x2 - center_len * unit_dx;
                    let notch_y = y2 - center_len * unit_dy;

                    let pts = [[x2, y2], [b1_x, b1_y], [notch_x, notch_y], [b2_x, b2_y]];
                    draw_filled_polygon(&mut img, &pts, arrow_color);
                }

                if has_tail {
                    let b1_x = x1 + head_len * unit_dx + perp_x * half_width;
                    let b1_y = y1 + head_len * unit_dy + perp_y * half_width;
                    let b2_x = x1 + head_len * unit_dx - perp_x * half_width;
                    let b2_y = y1 + head_len * unit_dy - perp_y * half_width;
                    let notch_x = x1 + center_len * unit_dx;
                    let notch_y = y1 + center_len * unit_dy;

                    let pts = [[x1, y1], [b1_x, b1_y], [notch_x, notch_y], [b2_x, b2_y]];
                    draw_filled_polygon(&mut img, &pts, arrow_color);
                }
            }
        }

        // 6. Render Standalone Text Annotations
        for t in &mol.texts {
            let (tx, ty) = to_px(t.pos);
            let font_size_px = t.font_size.unwrap_or(10.0) * scale;
            let alignment = t.alignment.as_deref().unwrap_or("left");
            let text_color = t
                .color
                .as_deref()
                .and_then(parse_hex_color)
                .unwrap_or(Rgba([0, 0, 0, 255]));

            let target_w_px = t.bounding_box.map(|bb| (bb[2] - bb[0]).abs() * scale);
            if let Some(ref runs) = t.runs {
                font_reg.draw_text_runs(
                    &mut img,
                    runs,
                    t.font_family.as_deref().unwrap_or("Arial"),
                    font_size_px,
                    text_color,
                    tx,
                    ty,
                    alignment,
                    scale,
                    None,
                    None,
                    t.rotation_angle,
                    target_w_px,
                );
            } else {
                let bold = t.bold.unwrap_or(false);
                let italic = t.italic.unwrap_or(false);
                let family = t.font_family.as_deref().unwrap_or("Arial");
                let line_height = font_size_px * 1.15;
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
                        t.rotation_angle,
                    );
                    cur_baseline += line_height;
                }
            }
        }
    }

    Ok(img)
}

pub fn export_to_png(
    mol: &Molecule,
    style: &ChemicalStyle,
    dpi: u32,
    transparent: bool,
) -> Result<Vec<u8>, String> {
    let img = render_to_rgba_image(mol, style, dpi, transparent)?;
    encode_png(&img)
}

#[inline]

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
            corner_radius: None,
            fill_type: None,
        });

        let style = ChemicalStyle::default();
        let png = export_to_png(&mol, &style, 150, false).expect("PNG encode should succeed");
        assert!(png.starts_with(b"\x89PNG\r\n\x1a\n"));
    }
}
