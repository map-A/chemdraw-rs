use chemdraw_core::molecule::Molecule;
use chemdraw_core::style::ChemicalStyle;
use chemdraw_core::{BondType, Element};

/// Export Molecule to high-resolution publication-quality SVG string (ACS 1996 compliant)
pub fn export_to_svg(mol: &Molecule, style: &ChemicalStyle) -> String {
    if mol.atoms.is_empty() {
        return "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"200\" height=\"200\"></svg>".to_string();
    }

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

    let padding = 40.0;
    let width = (max_x - min_x + padding * 2.0).max(100.0);
    let height = (max_y - min_y + padding * 2.0).max(100.0);
    let offset_x = padding - min_x;
    let offset_y = padding - min_y;

    let mut svg = format!(
        "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 {:.1} {:.1}\" width=\"{:.1}\" height=\"{:.1}\">\n",
        width, height, width, height
    );
    svg.push_str("  <defs>\n    <style>\n");
    svg.push_str("      .chem-bond { stroke: #1a1a1a; stroke-linecap: round; stroke-linejoin: round; }\n");
    svg.push_str("      .chem-label { font-family: Helvetica, Arial, sans-serif; font-weight: 500; text-anchor: middle; dominant-baseline: central; }\n");
    svg.push_str("    </style>\n  </defs>\n");
    svg.push_str("  <rect width=\"100%\" height=\"100%\" fill=\"#ffffff\"/>\n");

    let stroke_w = style.bond_stroke_width;

    // 1. Render Bonds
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

        match bond.bond_type {
            BondType::Single => {
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, stroke_w
                ));
            }
            BondType::Double => {
                let off = style.double_bond_spacing * 0.5;
                let ox = perp_x * off;
                let oy = perp_y * off;
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke-width=\"{:.1}\"/>\n",
                    x1 + ox, y1 + oy, x2 + ox, y2 + oy, stroke_w
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke-width=\"{:.1}\"/>\n",
                    x1 - ox, y1 - oy, x2 - ox, y2 - oy, stroke_w
                ));
            }
            BondType::Triple => {
                let off = style.double_bond_spacing * 0.8;
                let ox = perp_x * off;
                let oy = perp_y * off;
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, stroke_w
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke-width=\"{:.1}\"/>\n",
                    x1 + ox, y1 + oy, x2 + ox, y2 + oy, stroke_w * 0.9
                ));
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke-width=\"{:.1}\"/>\n",
                    x1 - ox, y1 - oy, x2 - ox, y2 - oy, stroke_w * 0.9
                ));
            }
            BondType::Wedge => {
                let w = style.bold_width * 0.8;
                let w1_x = x2 + perp_x * w;
                let w1_y = y2 + perp_y * w;
                let w2_x = x2 - perp_x * w;
                let w2_y = y2 - perp_y * w;
                svg.push_str(&format!(
                    "  <polygon points=\"{:.1},{:.1} {:.1},{:.1} {:.1},{:.1}\" fill=\"#1a1a1a\"/>\n",
                    x1, y1, w1_x, w1_y, w2_x, w2_y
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
                        "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke-width=\"{:.1}\"/>\n",
                        mx + perp_x * hw, my + perp_y * hw, mx - perp_x * hw, my - perp_y * hw, stroke_w
                    ));
                }
            }
            _ => {
                svg.push_str(&format!(
                    "  <line x1=\"{:.1}\" y1=\"{:.1}\" x2=\"{:.1}\" y2=\"{:.1}\" class=\"chem-bond\" stroke-width=\"{:.1}\"/>\n",
                    x1, y1, x2, y2, stroke_w
                ));
            }
        }
    }

    // 2. Render Atoms
    let valence_map = mol.compute_valence_map();
    for atom in &mol.atoms {
        let x = atom.pos[0] + offset_x;
        let y = atom.pos[1] + offset_y;
        let is_carbon = atom.element == Element::C;
        let valence_used = valence_map.get(&atom.id).copied().unwrap_or(0);

        if is_carbon && valence_used > 0 && !style.show_terminal_carbons {
            continue; // standard line-angle carbon omission
        }

        // White cutout disc behind heteroatoms
        let margin = style.atom_label_margin;
        svg.push_str(&format!(
            "  <circle cx=\"{:.1}\" cy=\"{:.1}\" r=\"{:.1}\" fill=\"#ffffff\"/>\n",
            x, y, margin
        ));

        let (r, g, b) = atom.element.cpk_color();
        let color_hex = format!("#{:02x}{:02x}{:02x}", r, g, b);
        let implicit_h = mol.implicit_hydrogens_cached(atom, valence_used);

        let label = if implicit_h > 1 {
            format!("{}<tspan dy=\"3\" font-size=\"{:.1}\">H{}</tspan>", atom.element.symbol(), style.atom_font_size * 0.8, implicit_h)
        } else if implicit_h == 1 {
            format!("{}H", atom.element.symbol())
        } else {
            atom.element.symbol().to_string()
        };

        svg.push_str(&format!(
            "  <text x=\"{:.1}\" y=\"{:.1}\" class=\"chem-label\" font-size=\"{:.1}\" fill=\"{}\">{}</text>\n",
            x, y, style.atom_font_size, color_hex, label
        ));
    }

    svg.push_str("</svg>\n");
    svg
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
}
