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
    if mol.atoms.is_empty() {
        // Return 100x100 blank PNG
        let img = if transparent {
            RgbaImage::from_pixel(100, 100, Rgba([0, 0, 0, 0]))
        } else {
            RgbaImage::from_pixel(100, 100, Rgba([255, 255, 255, 255]))
        };
        return encode_png(&img);
    }

    // 1. Calculate bounding box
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

    let scale = (dpi as f32 / 72.0).clamp(1.0, 8.0);
    let padding = 40.0 * scale;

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

    // 2. Draw Bonds
    let bond_color = Rgba([20, 20, 20, 255]);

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

        match bond.bond_type {
            BondType::Single => {
                draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
            }
            BondType::Double => {
                let off = style.double_bond_spacing * 0.5 * scale;
                let ox = perp_x * off;
                let oy = perp_y * off;
                draw_thick_line(&mut img, x1 + ox, y1 + oy, x2 + ox, y2 + oy, stroke_radius, bond_color);
                draw_thick_line(&mut img, x1 - ox, y1 - oy, x2 - ox, y2 - oy, stroke_radius, bond_color);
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
                let half_w = style.bold_width * 0.5 * scale;
                draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
                draw_thick_line(&mut img, x1, y1, x2 + perp_x * half_w, y2 + perp_y * half_w, stroke_radius, bond_color);
                draw_thick_line(&mut img, x1, y1, x2 - perp_x * half_w, y2 - perp_y * half_w, stroke_radius, bond_color);
            }
            BondType::Hash | BondType::Aromatic => {
                draw_thick_line(&mut img, x1, y1, x2, y2, stroke_radius, bond_color);
            }
        }
    }

    // 3. Draw Atoms (CPK colored disks and contrast dot)
    let atom_radius = (style.atom_font_size * 0.35 * scale).max(3.0) as i32;
    for atom in &mol.atoms {
        if atom.element == Element::C && atom.charge == 0 && atom.explicit_hydrogens.is_none() {
            continue; // Skeletal carbon
        }

        let (ax, ay) = to_px(atom.pos);
        let cx = ax.round() as i32;
        let cy = ay.round() as i32;

        // Background mask circle to separate from bonds
        draw_filled_circle(&mut img, cx, cy, atom_radius + 2, bg_color);

        // CPK color circle
        let (cr, cg, cb) = atom.element.cpk_color();
        draw_filled_circle(&mut img, cx, cy, atom_radius, Rgba([cr, cg, cb, 255]));
    }

    encode_png(&img)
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
                img.put_pixel(px as u32, py as u32, color);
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
}
