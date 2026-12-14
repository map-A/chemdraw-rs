use crate::error::BridgeError;
use crate::model::{Atom, BondType, ChemicalStyle, Element, Molecule, TextRun};

fn atom_has_label(atom: &Atom, valence: u8, style: &ChemicalStyle) -> bool {
    let is_carbon = atom.element_enum() == Element::C;
    if is_carbon
        && valence > 0
        && atom.custom_label.is_none()
        && atom.charge == 0
        && !style.show_terminal_carbons
    {
        return false;
    }
    true
}

fn atom_label_box(
    atom: &Atom,
    offset_x: f32,
    offset_y: f32,
    style: &ChemicalStyle,
) -> (f32, f32, f32, f32) {
    if let Some(bb) = atom.label_bbox {
        (
            bb[0] + offset_x,
            bb[1] + offset_y,
            bb[2] + offset_x,
            bb[3] + offset_y,
        )
    } else {
        let (cx, cy) = (atom.pos[0] + offset_x, atom.pos[1] + offset_y);
        let num_chars = atom
            .custom_label
            .as_ref()
            .map(|s| s.len())
            .unwrap_or(1)
            .max(1) as f32;
        let half_h = (style.atom_font_size * 0.45).max(4.0);
        let half_w = (style.atom_font_size * 0.35 * num_chars).max(half_h);
        (cx - half_w, cy - half_h, cx + half_w, cy + half_h)
    }
}

fn clip_line_to_rect(
    x1: f32,
    y1: f32,
    x2: f32,
    y2: f32,
    rx1: f32,
    ry1: f32,
    rx2: f32,
    ry2: f32,
) -> (f32, f32) {
    let dx = x2 - x1;
    let dy = y2 - y1;
    let mut t_enter = 1.0f32;

    if dx > 1e-5 {
        let t = (rx1 - x1) / dx;
        if (0.0..=1.0).contains(&t) {
            let y = y1 + t * dy;
            if (ry1 - 1e-4..=ry2 + 1e-4).contains(&y) {
                t_enter = t_enter.min(t);
            }
        }
    } else if dx < -1e-5 {
        let t = (rx2 - x1) / dx;
        if (0.0..=1.0).contains(&t) {
            let y = y1 + t * dy;
            if (ry1 - 1e-4..=ry2 + 1e-4).contains(&y) {
                t_enter = t_enter.min(t);
            }
        }
    }

    if dy > 1e-5 {
        let t = (ry1 - y1) / dy;
        if (0.0..=1.0).contains(&t) {
            let x = x1 + t * dx;
            if (rx1 - 1e-4..=rx2 + 1e-4).contains(&x) {
                t_enter = t_enter.min(t);
            }
        }
    } else if dy < -1e-5 {
        let t = (ry2 - y1) / dy;
        if (0.0..=1.0).contains(&t) {
            let x = x1 + t * dx;
            if (rx1 - 1e-4..=rx2 + 1e-4).contains(&x) {
                t_enter = t_enter.min(t);
            }
        }
    }

    (x1 + t_enter * dx, y1 + t_enter * dy)
}

/// Export Molecule to high-resolution publication-quality SVG string (ACS 1996 compliant)
/// Supports full graphics hierarchy: atoms, bonds, reaction arrows, text annotations,
/// geometric shapes, and brackets.
/// Export Molecule to high-fidelity SVG using ChemDraw native SDK
pub fn export_to_svg_native(mol: &Molecule) -> Result<String, BridgeError> {
    let cdxml = crate::core_bridge::to_cdxml_core(mol)?;
    crate::core_bridge::render_cdxml_to_svg(&cdxml)
}

/// Supports full graphics hierarchy: atoms, bonds, reaction arrows, text annotations,
/// geometric shapes, and brackets.
pub fn export_to_svg(mol: &Molecule, style: &ChemicalStyle) -> String {
    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    // 1. Calculate inclusive bounding box across all primitives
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
            let approx_h =
                (t.text.lines().count().max(1) as f32) * t.font_size.unwrap_or(12.0) * 1.3;
            min_x = min_x.min(t.pos[0]);
            max_x = max_x.max(t.pos[0] + approx_w);
            min_y = min_y.min(t.pos[1]);
            max_y = max_y.max(t.pos[1] + approx_h);
        }
    }

    if !min_x.is_finite() || !max_x.is_finite() || !min_y.is_finite() || !max_y.is_finite() {
        return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"></svg>"
            .to_string();
    }

    let (width, height, offset_x, offset_y) = if let Some(bb) = mol.bounding_box {
        let (bx1, by1, bx2, by2) = (bb[0], bb[1], bb[2], bb[3]);
        let w_pt = bx2 - bx1;
        let h_pt = by2 - by1;
        let w = w_pt + 3.62;
        let h = h_pt + 4.07;
        let off_x = ((w - w_pt) * 0.5) - bx1;
        let off_y = ((h - h_pt) * 0.5) - by1;
        (w, h, off_x, off_y)
    } else {
        let padding = 2.0;
        let width = (max_x - min_x + padding * 2.0).max(120.0);
        let height = (max_y - min_y + padding * 2.0).max(120.0);
        let offset_x = padding - min_x;
        let offset_y = padding - min_y;
        (width, height, offset_x, offset_y)
    };

    let mut svg = format!(
        "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 {:.1} {:.1}\" width=\"{:.1}\" height=\"{:.1}\">\n",
        width, height, width, height
    );
    svg.push_str("  <defs>\n    <style>\n");
    svg.push_str("      .chem-bond { stroke-linecap: round; stroke-linejoin: round; }\n");
    svg.push_str("      .chem-label { font-family: Arial, Helvetica, sans-serif; font-weight: 600; text-anchor: middle; dominant-baseline: central; }\n");
    svg.push_str("      .chem-annot { font-family: Arial, Helvetica, sans-serif; dominant-baseline: alphabetic; }\n");
    svg.push_str("    </style>\n  </defs>\n");
    svg.push_str("  <rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/>\n");

    let stroke_w = style.bond_stroke_width;

    // 2. Render Background Shapes (drawn first so they sit under chemical bonds)
    for s in &mol.shapes {
        let x1 = s.start_pos[0] + offset_x;
        let y1 = s.start_pos[1] + offset_y;
        let x2 = s.end_pos[0] + offset_x;
        let y2 = s.end_pos[1] + offset_y;
        let min_sx = x1.min(x2);
        let min_sy = y1.min(y2);
        let sw = (x2 - x1).abs().max(1.0);
        let sh = (y2 - y1).abs().max(1.0);

        let fill_c = s.fill_color.as_deref().unwrap_or("none");
        let stroke_c =
            s.stroke_color
                .as_deref()
                .unwrap_or(if fill_c == "none" { "#000000" } else { "none" });
        let lw = s.line_width.unwrap_or(1.5);

        if let Some(ref d) = s.svg_path {
            svg.push_str(&format!(
                "  <g transform=\"translate({:.2}, {:.2})\"><path d=\"{}\" fill=\"{}\" stroke=\"{}\" stroke-width=\"{:.1}\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>\n",
                min_sx, min_sy, d, fill_c, stroke_c, lw
            ));
        } else {
            match s.shape_type.as_str() {
                "oval" => {
                    let cx = min_sx + sw * 0.5;
                    let cy = min_sy + sh * 0.5;
                    let rx = sw * 0.5;
                    let ry = sh * 0.5;
                    svg.push_str(&format!(
                        "  <ellipse cx=\"{:.1}\" cy=\"{:.1}\" rx=\"{:.1}\" ry=\"{:.1}\" fill=\"{}\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                        cx, cy, rx, ry, fill_c, stroke_c, lw
                    ));
                }
                "line" => {
                    svg.push_str(&format!(
                        "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                        x1, y1, x2, y2, stroke_c, lw
                    ));
                }
                "path" | "bioshape" | "polygon" => {
                    // Handled above in if let Some(ref d)
                }
                "table" => {
                    let rx_val = s.corner_radius.unwrap_or(0.0);
                    let stroke = if stroke_c == "none" {
                        "#000000"
                    } else {
                        stroke_c
                    };
                    svg.push_str(&format!(
                    "  <rect x=\"{:.1}\" y=\"{:.1}\" width=\"{:.1}\" height=\"{:.1}\" rx=\"{:.1}\" fill=\"{}\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    min_sx, min_sy, sw, sh, rx_val, fill_c, stroke, lw
                ));
                    let rows = s.rows.unwrap_or(2).max(1);
                    let cols = s.cols.unwrap_or(2).max(1);
                    let cell_w = sw / (cols as f32);
                    let cell_h = sh / (rows as f32);
                    for r in 1..rows {
                        let y = min_sy + (r as f32) * cell_h;
                        svg.push_str(&format!(
                        "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                        min_sx, y, min_sx + sw, y, stroke, lw
                    ));
                    }
                    for c in 1..cols {
                        let x = min_sx + (c as f32) * cell_w;
                        svg.push_str(&format!(
                        "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                        x, min_sy, x, min_sy + sh, stroke, lw
                    ));
                    }
                }
                _ => {
                    let rx_val = s.corner_radius.unwrap_or(0.0);
                    svg.push_str(&format!(
                    "  <rect x=\"{:.1}\" y=\"{:.1}\" width=\"{:.1}\" height=\"{:.1}\" rx=\"{:.1}\" fill=\"{}\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    min_sx, min_sy, sw, sh, rx_val, fill_c, stroke_c, lw
                ));
                }
            }
        }
    }

    // 3. Render Brackets
    for b in &mol.brackets {
        let b_color = b.color.as_deref().unwrap_or("#000000");
        let x1 = b.start_pos[0] + offset_x;
        let y1 = b.start_pos[1] + offset_y;
        let x2 = b.end_pos[0] + offset_x;
        let y2 = b.end_pos[1] + offset_y;
        let min_bx = x1.min(x2);
        let min_by = y1.min(y2);
        let max_by = y1.max(y2);
        let lip = 8.0;
        svg.push_str(&format!(
            "  <path d=\"M {:.1} {:.1} L {:.1} {:.1} L {:.1} {:.1}\" fill=\"none\" stroke=\"{b_color}\" stroke-width=\"1.8\"/>\n",
            min_bx + lip, min_by, min_bx, min_by, min_bx, max_by
        ));
        svg.push_str(&format!(
            "  <path d=\"M {:.1} {:.1} L {:.1} {:.1}\" fill=\"none\" stroke=\"{b_color}\" stroke-width=\"1.8\"/>\n",
            min_bx, max_by, min_bx + lip, max_by
        ));
    }

    let valence_map = mol.compute_valence_map();

    // 4. Render Bonds
    for bond in &mol.bonds {
        let a = match mol.get_atom(bond.source) {
            Some(a) => a,
            None => continue,
        };
        let b = match mol.get_atom(bond.target) {
            Some(b) => b,
            None => continue,
        };

        let mut x1 = a.pos[0] + offset_x;
        let mut y1 = a.pos[1] + offset_y;
        let mut x2 = b.pos[0] + offset_x;
        let mut y2 = b.pos[1] + offset_y;

        let valence_a = valence_map.get(&a.id).copied().unwrap_or(0);
        let valence_b = valence_map.get(&b.id).copied().unwrap_or(0);
        let margin = style.atom_label_margin.max(2.0);

        if atom_has_label(a, valence_a, style) {
            let (bx1, by1, bx2, by2) = atom_label_box(a, offset_x, offset_y, style);
            let num_chars = a
                .custom_label
                .as_ref()
                .map(|s| s.chars().count())
                .unwrap_or(1);
            let has_multiple_runs = a.label_runs.as_ref().map_or(0, |r| r.len()) > 1;
            let is_single_char = !has_multiple_runs && num_chars <= 1;

            if is_single_char {
                let dx = x2 - x1;
                let dy = y2 - y1;
                let len = (dx * dx + dy * dy).sqrt().max(1e-4);
                let ux = dx / len;
                let uy = dy / len;

                let semi_w = ((bx2 - bx1) * 0.5).max(1.0);
                let semi_h = ((by2 - by1) * 0.5).max(1.0);
                let denom = ((semi_h * ux).powi(2) + (semi_w * uy).powi(2))
                    .sqrt()
                    .max(1e-4);
                let radial_glyph = (semi_w * semi_h) / denom;
                let total_dist = radial_glyph + margin;

                x1 += ux * total_dist;
                y1 += uy * total_dist;
            } else {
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
        }

        if atom_has_label(b, valence_b, style) {
            let (bx1, by1, bx2, by2) = atom_label_box(b, offset_x, offset_y, style);
            let num_chars = b
                .custom_label
                .as_ref()
                .map(|s| s.chars().count())
                .unwrap_or(1);
            let has_multiple_runs = b.label_runs.as_ref().map_or(0, |r| r.len()) > 1;
            let is_single_char = !has_multiple_runs && num_chars <= 1;

            if is_single_char {
                let dx = x1 - x2;
                let dy = y1 - y2;
                let len = (dx * dx + dy * dy).sqrt().max(1e-4);
                let ux = dx / len;
                let uy = dy / len;

                let semi_w = ((bx2 - bx1) * 0.5).max(1.0);
                let semi_h = ((by2 - by1) * 0.5).max(1.0);
                let denom = ((semi_h * ux).powi(2) + (semi_w * uy).powi(2))
                    .sqrt()
                    .max(1e-4);
                let radial_glyph = (semi_w * semi_h) / denom;
                let total_dist = radial_glyph + margin;

                x2 += ux * total_dist;
                y2 += uy * total_dist;
            } else {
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
        }

        let dx = x2 - x1;
        let dy = y2 - y1;
        let len = (dx * dx + dy * dy).sqrt().max(0.1);
        let perp_x = -dy / len;
        let perp_y = dx / len;

        let b_color_string = bond.color.map(|c| {
            format!(
                "#{:02x}{:02x}{:02x}",
                (c[0] * 255.0) as u8,
                (c[1] * 255.0) as u8,
                (c[2] * 255.0) as u8
            )
        });
        let b_color = b_color_string.as_deref().unwrap_or("#1a1a1a");

        match bond.bond_type {
            BondType::Single | BondType::Any | BondType::Dotted => {
                let dash = if matches!(bond.bond_type, BondType::Dotted) {
                    " stroke-dasharray=\"1,3\" stroke-linecap=\"round\""
                } else if matches!(bond.bond_type, BondType::Any) {
                    " stroke-dasharray=\"3,3\""
                } else {
                    ""
                };
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"{}/>\n",
                    x1, y1, x2, y2, b_color, stroke_w, dash
                ));
            }
            BondType::Double | BondType::DoubleEither => {
                let off = style.double_bond_spacing * 0.5;
                let ox = perp_x * off;
                let oy = perp_y * off;
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1 + ox, y1 + oy, x2 + ox, y2 + oy, b_color, stroke_w
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1 - ox, y1 - oy, x2 - ox, y2 - oy, b_color, stroke_w
                ));
            }
            BondType::BoldDouble => {
                let off = style.double_bond_spacing * 0.5;
                let ox = perp_x * off;
                let oy = perp_y * off;
                let bold_w = style.bold_width.max(stroke_w * 2.0);
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1 + ox, y1 + oy, x2 + ox, y2 + oy, b_color, bold_w
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1 - ox, y1 - oy, x2 - ox, y2 - oy, b_color, bold_w
                ));
            }
            BondType::DashedDouble | BondType::SingleOrDouble | BondType::SingleOrAromatic => {
                let off = style.double_bond_spacing * 0.5;
                let ox = perp_x * off;
                let oy = perp_y * off;
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1 + ox, y1 + oy, x2 + ox, y2 + oy, b_color, stroke_w
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-dasharray=\"3,3\" stroke-width=\"{:.1}\"/>\n",
                    x1 - ox, y1 - oy, x2 - ox, y2 - oy, b_color, stroke_w
                ));
            }
            BondType::DoubleDashed | BondType::DoubleOrAromatic => {
                let off = style.double_bond_spacing * 0.5;
                let ox = perp_x * off;
                let oy = perp_y * off;
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-dasharray=\"3,3\" stroke-width=\"{:.1}\"/>\n",
                    x1 + ox, y1 + oy, x2 + ox, y2 + oy, b_color, stroke_w
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-dasharray=\"3,3\" stroke-width=\"{:.1}\"/>\n",
                    x1 - ox, y1 - oy, x2 - ox, y2 - oy, b_color, stroke_w
                ));
            }
            BondType::Triple => {
                let off = style.double_bond_spacing * 0.8;
                let ox = perp_x * off;
                let oy = perp_y * off;
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, b_color, stroke_w
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1 + ox, y1 + oy, x2 + ox, y2 + oy, b_color, stroke_w * 0.9
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1 - ox, y1 - oy, x2 - ox, y2 - oy, b_color, stroke_w * 0.9
                ));
            }
            BondType::Wedge => {
                let half_base_w = style.bold_width * 0.75;
                let half_tip_w = stroke_w * 0.5;
                let p1_x = x1 + perp_x * half_tip_w;
                let p1_y = y1 + perp_y * half_tip_w;
                let p2_x = x2 + perp_x * half_base_w;
                let p2_y = y2 + perp_y * half_base_w;
                let p3_x = x2 - perp_x * half_base_w;
                let p3_y = y2 - perp_y * half_base_w;
                let p4_x = x1 - perp_x * half_tip_w;
                let p4_y = y1 - perp_y * half_tip_w;
                svg.push_str(&format!(
                    "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"{}\"/>\n",
                    p1_x, p1_y, p2_x, p2_y, p3_x, p3_y, p4_x, p4_y, b_color
                ));
            }
            BondType::Hash | BondType::HashParallel => {
                let half_base_w = style.bold_width * 0.75;
                let half_tip_w = stroke_w * 0.5;
                let steps = 8;
                for s in 1..=steps {
                    let t = s as f32 / steps as f32;
                    let mx = x1 + dx * t;
                    let my = y1 + dy * t;
                    let hw = half_tip_w + (half_base_w - half_tip_w) * t;
                    svg.push_str(&format!(
                        "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                        mx + perp_x * hw, my + perp_y * hw, mx - perp_x * hw, my - perp_y * hw, b_color, stroke_w
                    ));
                }
            }
            BondType::Aromatic => {
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-dasharray=\"4,3\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, b_color, stroke_w
                ));
            }
            BondType::Quadruple => {
                let off = style.double_bond_spacing * 0.9;
                let step = (off * 2.0) / 3.0;
                for i in 0..4 {
                    let o = -off + i as f32 * step;
                    svg.push_str(&format!(
                        "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                        x1 + perp_x * o, y1 + perp_y * o, x2 + perp_x * o, y2 + perp_y * o, b_color, stroke_w * 0.8
                    ));
                }
            }
            BondType::HashedLine => {
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-dasharray=\"3,3\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, b_color, stroke_w
                ));
            }
            BondType::Bold => {
                let bold_w = style.bold_width.max(stroke_w * 2.5);
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, b_color, bold_w
                ));
            }
            BondType::Wavy => {
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-dasharray=\"2,2\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, b_color, stroke_w
                ));
            }
            BondType::Dative => {
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\" marker-end=\"url(#arrow)\"/>\n",
                    x1, y1, x2, y2, b_color, stroke_w
                ));
            }
            BondType::HollowWedge => {
                let w = style.bold_width * 0.8;
                let w1_x = x2 + perp_x * w;
                let w1_y = y2 + perp_y * w;
                let w2_x = x2 - perp_x * w;
                let w2_y = y2 - perp_y * w;
                svg.push_str(&format!(
                    "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"none\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, w1_x, w1_y, w2_x, w2_y, b_color, stroke_w
                ));
            }
        }
    }

    // 5. Render Atoms
    for atom in &mol.atoms {
        let x = atom.pos[0] + offset_x;
        let y = atom.pos[1] + offset_y;
        let is_carbon = atom.element_enum() == Element::C;
        let valence_used = valence_map.get(&atom.id).copied().unwrap_or(0);

        if is_carbon
            && valence_used > 0
            && atom.custom_label.is_none()
            && atom.charge == 0
            && !style.show_terminal_carbons
        {
            continue; // standard line-angle carbon omission
        }

        if let Some(ref runs) = atom.label_runs {
            let (lx, ly) = if let Some(lpos) = atom.label_pos {
                (lpos[0] + offset_x, lpos[1] + offset_y)
            } else {
                (x, y + style.atom_font_size * 0.35)
            };
            let anchor = match atom.label_alignment.as_deref().unwrap_or("center") {
                "left" => "start",
                "right" => "end",
                _ => "middle",
            };
            let color_hex = atom
                .color
                .map(|c| {
                    format!(
                        "#{:02x}{:02x}{:02x}",
                        (c[0] * 255.0) as u8,
                        (c[1] * 255.0) as u8,
                        (c[2] * 255.0) as u8
                    )
                })
                .unwrap_or_else(|| {
                    let (r, g, b) = atom.element_enum().cpk_color();
                    format!("#{:02x}{:02x}{:02x}", r, g, b)
                });

            svg.push_str(&format!(
                "  <text x=\"{:.1}\" y=\"{:.1}\" class=\"chem-annot\" text-anchor=\"{}\" fill=\"{}\">\n",
                lx, ly, anchor, color_hex
            ));
            svg.push_str(&format!("    <tspan x=\"{:.1}\">", lx));
            for r in runs {
                let r_weight = if r.bold.unwrap_or(false) {
                    " font-weight=\"bold\""
                } else {
                    ""
                };
                let r_style = if r.italic.unwrap_or(false) {
                    " font-style=\"italic\""
                } else {
                    ""
                };
                let r_color = if let Some(ref c) = r.color {
                    format!(" fill=\"{}\"", c)
                } else {
                    String::new()
                };
                let r_size = if let Some(sz) = r.font_size {
                    format!(" font-size=\"{:.1}\"", sz)
                } else {
                    format!(" font-size=\"{:.1}\"", style.atom_font_size)
                };
                if r.subscript == Some(true) {
                    svg.push_str(&format!(
                        "<tspan baseline-shift=\"-25%\" font-size=\"80%\"{}{}{}{}>{}</tspan>",
                        r_weight,
                        r_style,
                        r_color,
                        r_size,
                        escape_svg_text(&r.text)
                    ));
                } else if r.superscript == Some(true) {
                    svg.push_str(&format!(
                        "<tspan baseline-shift=\"40%\" font-size=\"80%\"{}{}{}{}>{}</tspan>",
                        r_weight,
                        r_style,
                        r_color,
                        r_size,
                        escape_svg_text(&r.text)
                    ));
                } else {
                    svg.push_str(&format!(
                        "<tspan{}{}{}{}>{}</tspan>",
                        r_weight,
                        r_style,
                        r_color,
                        r_size,
                        escape_svg_text(&r.text)
                    ));
                }
            }
            svg.push_str("</tspan>\n  </text>\n");
        } else {
            let label = if let Some(ref clbl) = atom.custom_label {
                clbl.clone()
            } else {
                let implicit_h = mol.implicit_hydrogens_cached(atom, valence_used);
                let mut s = atom.element_enum().symbol().to_string();
                if implicit_h > 1 {
                    s.push_str(&format!(
                        "<tspan dy=\"3\" font-size=\"{:.1}\">H{}</tspan>",
                        style.atom_font_size * 0.8,
                        implicit_h
                    ));
                } else if implicit_h == 1 {
                    s.push('H');
                }
                if atom.charge == 1 {
                    s.push('+');
                } else if atom.charge == -1 {
                    s.push('−');
                } else if atom.charge > 1 {
                    s.push_str(&format!("+{}", atom.charge));
                } else if atom.charge < -1 {
                    s.push_str(&format!("−{}", atom.charge.abs()));
                }
                s
            };

            let color_hex = atom
                .color
                .map(|c| {
                    format!(
                        "#{:02x}{:02x}{:02x}",
                        (c[0] * 255.0) as u8,
                        (c[1] * 255.0) as u8,
                        (c[2] * 255.0) as u8
                    )
                })
                .unwrap_or_else(|| {
                    let (r, g, b) = atom.element_enum().cpk_color();
                    format!("#{:02x}{:02x}{:02x}", r, g, b)
                });

            svg.push_str(&format!(
            "  <text x=\"{:.1}\" y=\"{:.1}\" class=\"chem-label\" font-size=\"{:.1}\" fill=\"{}\">{}</text>\n",
            x, y, style.atom_font_size, color_hex, label
        ));
        }
    }

    // 6. Render Reaction & Mechanism Arrows
    for arr in &mol.arrows {
        let arr_color = arr.color.as_deref().unwrap_or("#000000");
        let x1 = arr.start_pos[0] + offset_x;
        let y1 = arr.start_pos[1] + offset_y;
        let x2 = arr.end_pos[0] + offset_x;
        let y2 = arr.end_pos[1] + offset_y;

        let dx = x2 - x1;
        let dy = y2 - y1;
        let _len = (dx * dx + dy * dy).sqrt().max(1.0);
        let line_w = arr.line_width.unwrap_or(1.0);
        let head_size = arr.head_size.unwrap_or(10.0);
        let center_size = arr.head_center_size.unwrap_or(head_size * 0.875);
        let half_w = arr.head_width.unwrap_or(head_size * 0.25);

        let has_head = arr.arrowhead_end.as_deref() == Some("Full");
        let has_tail = arr.arrowhead_start.as_deref() == Some("Full");

        if arr.arrow_type == "curved" || arr.arrow_type == "curved_half" {
            // Mechanism curved arrow (quadratic bezier)
            let mid_x = (x1 + x2) * 0.5 - dy * 0.35;
            let mid_y = (y1 + y2) * 0.5 + dx * 0.35;
            let end_angle = (y2 - mid_y).atan2(x2 - mid_x);
            let cos_e = end_angle.cos();
            let sin_e = end_angle.sin();
            let perp_e_x = -sin_e;
            let perp_e_y = cos_e;

            svg.push_str(&format!(
                "  <path d=\"M {:.1} {:.1} Q {:.1} {:.1} {:.1} {:.1}\" fill=\"none\" stroke=\"{arr_color}\" stroke-width=\"{:.1}\" stroke-linecap=\"round\"/>\n",
                x1, y1, mid_x, mid_y, x2, y2, line_w
            ));

            if has_head {
                if arr.arrow_type == "curved" {
                    let b1_x = x2 - head_size * cos_e + perp_e_x * half_w;
                    let b1_y = y2 - head_size * sin_e + perp_e_y * half_w;
                    let b2_x = x2 - head_size * cos_e - perp_e_x * half_w;
                    let b2_y = y2 - head_size * sin_e - perp_e_y * half_w;
                    let notch_x = x2 - center_size * cos_e;
                    let notch_y = y2 - center_size * sin_e;
                    svg.push_str(&format!(
                        "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"{arr_color}\"/>\n",
                        x2, y2, b1_x, b1_y, notch_x, notch_y, b2_x, b2_y
                    ));
                } else {
                    let a1_x = x2 - head_size * (end_angle - std::f32::consts::FRAC_PI_6).cos();
                    let a1_y = y2 - head_size * (end_angle - std::f32::consts::FRAC_PI_6).sin();
                    svg.push_str(&format!(
                        "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" stroke=\"{arr_color}\" stroke-width=\"{:.1}\" stroke-linecap=\"round\"/>\n",
                        x2, y2, a1_x, a1_y, line_w
                    ));
                }
            }
        } else {
            // Standard reaction arrow or line segment
            let unit_dx = dx / _len;
            let unit_dy = dy / _len;
            let perp_x = -unit_dy;
            let perp_y = unit_dx;

            let shaft_start_x = if has_tail {
                x1 + center_size * unit_dx
            } else {
                x1
            };
            let shaft_start_y = if has_tail {
                y1 + center_size * unit_dy
            } else {
                y1
            };
            let shaft_end_x = if has_head {
                x2 - center_size * unit_dx
            } else {
                x2
            };
            let shaft_end_y = if has_head {
                y2 - center_size * unit_dy
            } else {
                y2
            };

            svg.push_str(&format!(
                "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" stroke=\"{arr_color}\" stroke-width=\"{:.1}\" stroke-linecap=\"round\"/>\n",
                shaft_start_x, shaft_start_y, shaft_end_x, shaft_end_y, line_w
            ));

            if has_head {
                let b1_x = x2 - head_size * unit_dx + perp_x * half_w;
                let b1_y = y2 - head_size * unit_dy + perp_y * half_w;
                let b2_x = x2 - head_size * unit_dx - perp_x * half_w;
                let b2_y = y2 - head_size * unit_dy - perp_y * half_w;
                let notch_x = x2 - center_size * unit_dx;
                let notch_y = y2 - center_size * unit_dy;
                svg.push_str(&format!(
                    "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"{arr_color}\"/>\n",
                    x2, y2, b1_x, b1_y, notch_x, notch_y, b2_x, b2_y
                ));
            }

            if has_tail {
                let b1_x = x1 + head_size * unit_dx + perp_x * half_w;
                let b1_y = y1 + head_size * unit_dy + perp_y * half_w;
                let b2_x = x1 + head_size * unit_dx - perp_x * half_w;
                let b2_y = y1 + head_size * unit_dy - perp_y * half_w;
                let notch_x = x1 + center_size * unit_dx;
                let notch_y = y1 + center_size * unit_dy;
                svg.push_str(&format!(
                    "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"{arr_color}\"/>\n",
                    x1, y1, b1_x, b1_y, notch_x, notch_y, b2_x, b2_y
                ));
            }
        }
    }

    // 7. Render Standalone Text Annotations
    for t in &mol.texts {
        let x = t.pos[0] + offset_x;
        let y = t.pos[1] + offset_y;
        let size = t.font_size.unwrap_or(12.0);
        let color = t.color.as_deref().unwrap_or("#0f172a");
        let anchor = match t.alignment.as_deref().unwrap_or("left") {
            "center" => "middle",
            "right" => "end",
            _ => "start",
        };
        let font_weight = if t.bold.unwrap_or(false) {
            "bold"
        } else {
            "normal"
        };
        let font_style = if t.italic.unwrap_or(false) {
            "italic"
        } else {
            "normal"
        };

        if let Some(ref runs) = t.runs {
            svg.push_str(&format!(
                "  <text x=\"{:.1}\" y=\"{:.1}\" class=\"chem-annot\" font-size=\"{:.1}\" font-weight=\"{}\" font-style=\"{}\" text-anchor=\"{}\" fill=\"{}\">\n",
                x, y, size, font_weight, font_style, anchor, color
            ));
            let mut lines: Vec<Vec<TextRun>> = vec![Vec::new()];
            for run in runs {
                if run.text.contains('\n') {
                    let parts: Vec<&str> = run.text.split('\n').collect();
                    for (i, part) in parts.iter().enumerate() {
                        if i > 0 {
                            lines.push(Vec::new());
                        }
                        if !part.is_empty() {
                            let mut r = run.clone();
                            r.text = part.to_string();
                            lines.last_mut().unwrap().push(r);
                        }
                    }
                } else {
                    lines.last_mut().unwrap().push(run.clone());
                }
            }

            for (idx, line_runs) in lines.iter().enumerate() {
                let dy = if idx == 0 { "0" } else { "1.15em" };
                svg.push_str(&format!("    <tspan x=\"{:.1}\" dy=\"{}\">", x, dy));
                for r in line_runs {
                    let r_weight = if r.bold.unwrap_or(false) {
                        " font-weight=\"bold\""
                    } else {
                        ""
                    };
                    let r_style = if r.italic.unwrap_or(false) {
                        " font-style=\"italic\""
                    } else {
                        ""
                    };
                    let r_color = if let Some(ref c) = r.color {
                        format!(" fill=\"{}\"", c)
                    } else {
                        String::new()
                    };
                    let r_size = if let Some(sz) = r.font_size {
                        format!(" font-size=\"{:.1}\"", sz)
                    } else {
                        String::new()
                    };
                    if r.subscript == Some(true) {
                        svg.push_str(&format!(
                            "<tspan baseline-shift=\"-25%\" font-size=\"80%\"{}{}{}{}>{}</tspan>",
                            r_weight,
                            r_style,
                            r_color,
                            r_size,
                            escape_svg_text(&r.text)
                        ));
                    } else if r.superscript == Some(true) {
                        svg.push_str(&format!(
                            "<tspan baseline-shift=\"40%\" font-size=\"80%\"{}{}{}{}>{}</tspan>",
                            r_weight,
                            r_style,
                            r_color,
                            r_size,
                            escape_svg_text(&r.text)
                        ));
                    } else {
                        svg.push_str(&format!(
                            "<tspan{}{}{}{}>{}</tspan>",
                            r_weight,
                            r_style,
                            r_color,
                            r_size,
                            escape_svg_text(&r.text)
                        ));
                    }
                }
                svg.push_str("</tspan>\n");
            }
            svg.push_str("  </text>\n");
        } else {
            let lines: Vec<&str> = t.text.split('\n').collect();
            svg.push_str(&format!(
            "  <text x=\"{:.1}\" y=\"{:.1}\" class=\"chem-annot\" font-size=\"{:.1}\" font-weight=\"{}\" font-style=\"{}\" text-anchor=\"{}\" fill=\"{}\">\n",
            x, y, size, font_weight, font_style, anchor, color
        ));
            for (idx, line) in lines.iter().enumerate() {
                let dy = if idx == 0 { "0" } else { "1.3em" };
                svg.push_str(&format!(
                    "    <tspan x=\"{:.1}\" dy=\"{}\">{}</tspan>\n",
                    x,
                    dy,
                    escape_svg_text(line)
                ));
            }
            svg.push_str("  </text>\n");
        }
    }

    svg.push_str("</svg>\n");
    svg
}

fn escape_svg_text(s: &str) -> String {
    s.replace('&', "&amp;")
        .replace('<', "&lt;")
        .replace('>', "&gt;")
        .replace('"', "&quot;")
        .replace('\'', "&apos;")
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::graphics::{DrawingShape, TextAnnotation};

    #[test]
    fn test_svg_export() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [50.0, 50.0]);
        let a2 = mol.add_atom(Element::O, [95.0, 50.0]);
        mol.add_bond(a1, a2, BondType::Double);

        let svg = export_to_svg(&mol, &ChemicalStyle::default());
        assert!(svg.contains("<svg"));
        assert!(svg.contains("</svg>"));
        assert!(svg.contains("class=\"chem-bond\""));
        assert!(svg.contains("class=\"chem-label\""));
    }

    #[test]
    fn test_svg_export_cell_structure_zero_atoms() {
        let mut mol = Molecule::new();
        mol.shapes.push(DrawingShape {
            id: 1,
            shape_type: "rectangle".to_string(),
            start_pos: [10.0, 10.0],
            end_pos: [200.0, 150.0],
            stroke_color: Some("#000000".to_string()),
            fill_color: Some("#ffffff".to_string()),
            line_width: Some(2.0),
            line_style: None,
            svg_path: None,
            z_order: None,
            corner_radius: None,
            fill_type: None,
            rows: None,
            cols: None,
        });
        mol.texts.push(TextAnnotation {
            id: 2,
            pos: [30.0, 30.0],
            text: "Cell Membrane".to_string(),
            format: None,
            font_family: None,
            font_size: Some(14.0),
            bold: Some(true),
            italic: None,
            color: None,
            alignment: Some("left".to_string()),
            line_spacing: None,
            max_width: None,
            bounding_box: None,
            rotation_angle: None,
            runs: None,
        });

        let svg = export_to_svg(&mol, &ChemicalStyle::default());
        assert!(svg.contains("<rect"));
        assert!(svg.contains("Cell Membrane"));
    }
}
