pub fn atom_has_label(
    atom: &chemdraw_core::Atom,
    valence: u8,
    style: &chemdraw_core::ChemicalStyle,
) -> bool {
    let is_carbon = atom.element == chemdraw_core::Element::C;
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

pub fn atom_label_box(
    atom: &chemdraw_core::Atom,
    scale: f32,
    offset_x: f32,
    offset_y: f32,
    style: &chemdraw_core::ChemicalStyle,
) -> (f32, f32, f32, f32) {
    let has_multiple_runs = atom.label_runs.as_ref().map_or(0, |r| r.len()) > 1;
    let is_vertical = has_multiple_runs && matches!(
        atom.label_alignment.as_deref(),
        Some("Above") | Some("Below") | Some("above") | Some("below")
    );
    if let Some(bb) = atom.label_bounding_box {
        if !is_vertical {
            return (
                bb[0] * scale + offset_x,
                bb[1] * scale + offset_y,
                bb[2] * scale + offset_x,
                bb[3] * scale + offset_y,
            );
        }
    }
    let (cx, cy) = (
        atom.pos[0] * scale + offset_x,
        atom.pos[1] * scale + offset_y,
    );
    let num_chars = if is_vertical {
        1.0
    } else {
        atom.custom_label
            .as_ref()
            .map(|s| s.len())
            .unwrap_or(1)
            .max(1) as f32
    };
    let half_h = (style.atom_font_size * 0.45 * scale).max(4.0 * scale);
    let half_w = if is_vertical || num_chars <= 1.0 {
        style.atom_font_size * 0.36 * scale
    } else {
        (style.atom_font_size * 0.35 * scale * num_chars).max(half_h)
    };
    (cx - half_w, cy - half_h, cx + half_w, cy + half_h)
}

pub fn clip_line_to_rect(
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
