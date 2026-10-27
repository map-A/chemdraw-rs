use chemdraw_core::molecule::Molecule;
use chemdraw_core::style::ChemicalStyle;
use chemdraw_core::{BondType, Element};

/// Export Molecule to high-resolution publication-quality SVG string (ACS 1996 compliant)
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
            let approx_h = (t.text.lines().count().max(1) as f32) * t.font_size.unwrap_or(12.0) * 1.3;
            min_x = min_x.min(t.pos[0]);
            max_x = max_x.max(t.pos[0] + approx_w);
            min_y = min_y.min(t.pos[1]);
            max_y = max_y.max(t.pos[1] + approx_h);
        }
    }

    if !min_x.is_finite() || !max_x.is_finite() || !min_y.is_finite() || !max_y.is_finite() {
        return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"></svg>".to_string();
    }

    let padding = 2.0;
    let width = (max_x - min_x + padding * 2.0).max(120.0);
    let height = (max_y - min_y + padding * 2.0).max(120.0);
    let offset_x = padding - min_x;
    let offset_y = padding - min_y;

    let mut svg = format!(
        "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 {:.1} {:.1}\" width=\"{:.1}\" height=\"{:.1}\">\n",
        width, height, width, height
    );
    svg.push_str("  <defs>\n    <style>\n");
    svg.push_str("      .chem-bond { stroke-linecap: round; stroke-linejoin: round; }\n");
    svg.push_str("      .chem-label { font-family: Arial, Helvetica, sans-serif; font-weight: 600; text-anchor: middle; dominant-baseline: central; }\n");
    svg.push_str("      .chem-annot { font-family: Arial, Helvetica, sans-serif; dominant-baseline: text-before-edge; }\n");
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

        let stroke_c = s.stroke_color.as_deref().unwrap_or("none");
        let fill_c = s.fill_color.as_deref().unwrap_or("none");
        let lw = s.line_width.unwrap_or(1.5);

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
                if let Some(ref d) = s.svg_path {
                    svg.push_str(&format!(
                        "  <g transform=\"translate({:.2}, {:.2})\"><path d=\"{}\" fill=\"{}\" stroke=\"{}\" stroke-width=\"{:.1}\"/></g>\n",
                        offset_x, offset_y, d, fill_c, stroke_c, lw
                    ));
                }
            }
            _ => {
                svg.push_str(&format!(
                    "  <rect x=\"{:.1}\" y=\"{:.1}\" width=\"{:.1}\" height=\"{:.1}\" rx=\"6\" fill=\"{}\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    min_sx, min_sy, sw, sh, fill_c, stroke_c, lw
                ));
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

        let x1 = a.pos[0] + offset_x;
        let y1 = a.pos[1] + offset_y;
        let x2 = b.pos[0] + offset_x;
        let y2 = b.pos[1] + offset_y;

        let dx = x2 - x1;
        let dy = y2 - y1;
        let len = (dx * dx + dy * dy).sqrt().max(0.1);
        let perp_x = -dy / len;
        let perp_y = dx / len;

        let b_color = bond.color.as_deref().unwrap_or("#1a1a1a");

        match bond.bond_type {
            BondType::Single => {
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke=\"{}\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, b_color, stroke_w
                ));
            }
            BondType::Double => {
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
                let w = style.bold_width * 0.8;
                let w1_x = x2 + perp_x * w;
                let w1_y = y2 + perp_y * w;
                let w2_x = x2 - perp_x * w;
                let w2_y = y2 - perp_y * w;
                svg.push_str(&format!(
                    "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"{}\"/>\n",
                    x1, y1, w1_x, w1_y, w2_x, w2_y, b_color
                ));
            }
            BondType::Hash => {
                let steps = 8;
                for s in 1..=steps {
                    let t = s as f32 / steps as f32;
                    let mx = x1 + dx * t;
                    let my = y1 + dy * t;
                    let hw = t * style.bold_width * 0.8;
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
        }
    }

    // 5. Render Atoms
    let valence_map = mol.compute_valence_map();
    for atom in &mol.atoms {
        let x = atom.pos[0] + offset_x;
        let y = atom.pos[1] + offset_y;
        let is_carbon = atom.element == Element::C;
        let valence_used = valence_map.get(&atom.id).copied().unwrap_or(0);

        if is_carbon && valence_used > 0 && atom.custom_label.is_none() && atom.charge == 0 && !style.show_terminal_carbons {
            continue; // standard line-angle carbon omission
        }

        let label = if let Some(ref clbl) = atom.custom_label {
            clbl.clone()
        } else {
            let implicit_h = mol.implicit_hydrogens_cached(atom, valence_used);
            let mut s = atom.element.symbol().to_string();
            if implicit_h > 1 {
                s.push_str(&format!("<tspan dy=\"3\" font-size=\"{:.1}\">H{}</tspan>", style.atom_font_size * 0.8, implicit_h));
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

        // White cutout disc / rect behind atom text
        let margin = style.atom_label_margin.max(10.0);
        svg.push_str(&format!(
            "  <circle cx=\"{:.1}\" cy=\"{:.1}\" r=\"{:.1}\" fill=\"#ffffff\"/>\n",
            x, y, margin
        ));

        let color_hex = atom.color.clone().unwrap_or_else(|| {
            let (r, g, b) = atom.element.cpk_color();
            format!("#{:02x}{:02x}{:02x}", r, g, b)
        });

        svg.push_str(&format!(
            "  <text x=\"{:.1}\" y=\"{:.1}\" class=\"chem-label\" font-size=\"{:.1}\" fill=\"{}\">{}</text>\n",
            x, y, style.atom_font_size, color_hex, label
        ));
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
        let angle = dy.atan2(dx);
        let head_len = 12.0f32;

        if arr.arrow_type == "curved" || arr.arrow_type == "curved_half" {
            // Mechanism curved arrow (quadratic bezier)
            let mid_x = (x1 + x2) * 0.5 - dy * 0.35;
            let mid_y = (y1 + y2) * 0.5 + dx * 0.35;
            let end_angle = (y2 - mid_y).atan2(x2 - mid_x);

            svg.push_str(&format!(
                "  <path d=\"M {:.1} {:.1} Q {:.1} {:.1} {:.1} {:.1}\" fill=\"none\" stroke=\"{arr_color}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n",
                x1, y1, mid_x, mid_y, x2, y2
            ));

            let a1_x = x2 - head_len * (end_angle - std::f32::consts::FRAC_PI_6).cos();
            let a1_y = y2 - head_len * (end_angle - std::f32::consts::FRAC_PI_6).sin();
            if arr.arrow_type == "curved" {
                let a2_x = x2 - head_len * (end_angle + std::f32::consts::FRAC_PI_6).cos();
                let a2_y = y2 - head_len * (end_angle + std::f32::consts::FRAC_PI_6).sin();
                svg.push_str(&format!(
                    "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"{arr_color}\"/>\n",
                    x2, y2, a1_x, a1_y, a2_x, a2_y
                ));
            } else {
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" stroke=\"{arr_color}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n",
                    x2, y2, a1_x, a1_y
                ));
            }
        } else {
            // Standard reaction arrow
            svg.push_str(&format!(
                "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" stroke=\"{arr_color}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n",
                x1, y1, x2, y2
            ));
            let a1_x = x2 - head_len * (angle - std::f32::consts::FRAC_PI_6).cos();
            let a1_y = y2 - head_len * (angle - std::f32::consts::FRAC_PI_6).sin();
            let a2_x = x2 - head_len * (angle + std::f32::consts::FRAC_PI_6).cos();
            let a2_y = y2 - head_len * (angle + std::f32::consts::FRAC_PI_6).sin();
            svg.push_str(&format!(
                "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"{arr_color}\"/>\n",
                x2, y2, a1_x, a1_y, a2_x, a2_y
            ));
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
        let font_weight = if t.bold.unwrap_or(false) { "bold" } else { "normal" };
        let font_style = if t.italic.unwrap_or(false) { "italic" } else { "normal" };

        let lines: Vec<&str> = t.text.split('\n').collect();
        svg.push_str(&format!(
            "  <text x=\"{:.1}\" y=\"{:.1}\" class=\"chem-annot\" font-size=\"{:.1}\" font-weight=\"{}\" font-style=\"{}\" text-anchor=\"{}\" fill=\"{}\">\n",
            x, y, size, font_weight, font_style, anchor, color
        ));
        for (idx, line) in lines.iter().enumerate() {
            let dy = if idx == 0 { "0" } else { "1.3em" };
            svg.push_str(&format!(
                "    <tspan x=\"{:.1}\" dy=\"{}\">{}</tspan>\n",
                x, dy, escape_svg_text(line)
            ));
        }
        svg.push_str("  </text>\n");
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
        mol.shapes.push(chemdraw_core::DrawingShape {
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
        });
        mol.texts.push(chemdraw_core::TextAnnotation {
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
            bounding_box: None,
        });

        let svg = export_to_svg(&mol, &ChemicalStyle::default());
        assert!(svg.contains("<rect"));
        assert!(svg.contains("Cell Membrane"));
    }
}
