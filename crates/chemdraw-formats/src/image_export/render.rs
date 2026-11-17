use chemdraw_core::molecule::Molecule;
use chemdraw_core::style::ChemicalStyle;
use chemdraw_core::{BondType, Element};
use image::{ImageEncoder, Rgba, RgbaImage};

use super::drawing::*;
use super::geometry::*;

fn draw_skia_line(
    pixmap: &mut tiny_skia::Pixmap,
    x1: f32,
    y1: f32,
    x2: f32,
    y2: f32,
    width: f32,
    color: Rgba<u8>,
    cap: tiny_skia::LineCap,
) {
    let mut pb = tiny_skia::PathBuilder::new();
    pb.move_to(x1, y1);
    pb.line_to(x2, y2);
    if let Some(path) = pb.finish() {
        let mut paint = tiny_skia::Paint::default();
        paint.set_color_rgba8(color[0], color[1], color[2], color[3]);
        paint.anti_alias = true;
        let mut stroke = tiny_skia::Stroke::default();
        stroke.width = width;
        stroke.line_cap = cap;
        stroke.line_join = tiny_skia::LineJoin::Miter;
        pixmap.stroke_path(&path, &paint, &stroke, tiny_skia::Transform::identity(), None);
    }
}

fn draw_skia_polygon(
    pixmap: &mut tiny_skia::Pixmap,
    points: &[[f32; 2]],
    color: Rgba<u8>,
) {
    if points.len() < 3 {
        return;
    }
    let mut pb = tiny_skia::PathBuilder::new();
    pb.move_to(points[0][0], points[0][1]);
    for p in &points[1..] {
        pb.line_to(p[0], p[1]);
    }
    pb.close();
    if let Some(path) = pb.finish() {
        let mut paint = tiny_skia::Paint::default();
        paint.set_color_rgba8(color[0], color[1], color[2], color[3]);
        paint.anti_alias = true;
        pixmap.fill_path(
            &path,
            &paint,
            tiny_skia::FillRule::Winding,
            tiny_skia::Transform::identity(),
            None,
        );
    }
}

fn find_ring_inward_normal(
    mol: &Molecule,
    a_id: usize,
    b_id: usize,
    a_pos: [f32; 2],
    b_pos: [f32; 2],
) -> Option<[f32; 2]> {
    let dx = b_pos[0] - a_pos[0];
    let dy = b_pos[1] - a_pos[1];
    let len = (dx * dx + dy * dy).sqrt();
    if len < 0.001 {
        return None;
    }
    // Unit vector along the bond from a to b
    let ux = dx / len;
    let uy = dy / len;
    // Right perpendicular: rotated 90 deg clockwise (-uy, ux)
    let perp_r = [-uy, ux];

    // BFS to find the shortest cycle containing edge (a_id, b_id)
    let mut queue = std::collections::VecDeque::new();
    let mut visited = std::collections::HashSet::new();
    queue.push_back(vec![b_id]);
    visited.insert(b_id);

    let mut found_cycle = None;
    while let Some(path) = queue.pop_front() {
        if path.len() > 8 {
            break;
        }
        let curr = match path.last() {
            Some(&c) => c,
            None => break,
        };
        for bond in &mol.bonds {
            let nbr = if bond.source == curr {
                bond.target
            } else if bond.target == curr {
                bond.source
            } else {
                continue;
            };

            // Avoid immediate backtrack along edge (a_id, b_id)
            if (curr == b_id && nbr == a_id) || (curr == a_id && nbr == b_id) {
                continue;
            }

            if nbr == a_id {
                let mut full_cycle = path.clone();
                full_cycle.push(a_id);
                found_cycle = Some(full_cycle);
                break;
            }

            if visited.insert(nbr) {
                let mut next_path = path.clone();
                next_path.push(nbr);
                queue.push_back(next_path);
            }
        }
        if found_cycle.is_some() {
            break;
        }
    }

    let cycle = found_cycle?;
    if cycle.len() < 3 {
        return None;
    }

    // Centroid of cycle vertices
    let mut cx = 0.0f32;
    let mut cy = 0.0f32;
    let mut count = 0;
    for &node_id in &cycle {
        if let Some(atom) = mol.get_atom(node_id) {
            cx += atom.pos[0];
            cy += atom.pos[1];
            count += 1;
        }
    }
    if count == 0 {
        return None;
    }
    cx /= count as f32;
    cy /= count as f32;

    let mid_x = (a_pos[0] + b_pos[0]) * 0.5;
    let mid_y = (a_pos[1] + b_pos[1]) * 0.5;

    let to_center_x = cx - mid_x;
    let to_center_y = cy - mid_y;

    let dot = perp_r[0] * to_center_x + perp_r[1] * to_center_y;
    if dot >= 0.0 {
        Some(perp_r)
    } else {
        Some([-perp_r[0], -perp_r[1]])
    }
}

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
    let border_pt = 2.0f32; // ChemDraw preference "graphicsOutputBorder" = 2.0 pt

    let (bbox_min_x, bbox_min_y, bbox_max_x, bbox_max_y) = if let Some(bb) = mol.bounding_box {
        if bb[0] <= 1.0 && bb[2] >= 500.0 {
            (min_x - 0.5, min_y - 0.5, max_x + 0.5, max_y + 0.5)
        } else {
            (bb[0].min(bb[2]), bb[1].min(bb[3]), bb[0].max(bb[2]), bb[1].max(bb[3]))
        }
    } else {
        (min_x - 0.5, min_y - 0.5, max_x + 0.5, max_y + 0.5)
    };

    let w_pt = bbox_max_x - bbox_min_x;
    let h_pt = bbox_max_y - bbox_min_y;

    let width_px = ((w_pt + border_pt * 2.0) * scale).round() as u32;
    let height_px = ((h_pt + border_pt * 2.0) * scale).round() as u32;
    let offset_x = border_pt * scale - bbox_min_x * scale;
    let offset_y = border_pt * scale - bbox_min_y * scale;

    let mut pixmap = tiny_skia::Pixmap::new(width_px.max(1), height_px.max(1))
        .ok_or_else(|| "Failed to allocate pixmap".to_string())?;

    if !transparent {
        pixmap.fill(tiny_skia::Color::WHITE);
    }

    let line_width_pt = mol.line_width.unwrap_or_else(|| {
        if style.bond_stroke_width > 1.0 {
            style.bond_stroke_width / 3.0 // convert canvas pixels (1.8) to points (0.6 pt)
        } else {
            style.bond_stroke_width
        }
    });
    let stroke_width_px = (line_width_pt * scale).max(1.0);

    let bold_width_pt = mol.bold_width.unwrap_or_else(|| {
        if style.bold_width > 2.0 {
            style.bold_width / 2.75 // convert canvas pixels (5.5) to points (2.0 pt)
        } else {
            style.bold_width
        }
    });
    let bold_width_px = (bold_width_pt * scale).max(2.0);

    let double_spacing_pt = if let (Some(spacing_pct), Some(bl)) = (mol.bond_spacing, mol.bond_length) {
        if spacing_pct > 0.0 && spacing_pct < 100.0 {
            bl * (spacing_pct / 100.0)
        } else {
            spacing_pct
        }
    } else {
        mol.bond_spacing.unwrap_or(3.6)
    };
    let double_spacing_px = (double_spacing_pt * scale).max(3.0);

    let margin_pt = mol.margin_width.unwrap_or(2.0);
    let margin = (margin_pt * scale).max(1.0);

    let to_px =
        |pos: [f32; 2]| -> (f32, f32) { (pos[0] * scale + offset_x, pos[1] * scale + offset_y) };

    // 2. Render Bonds with tiny-skia
    let valence_map = mol.compute_valence_map();

    // Precompute symmetric double bond miter connections at unlabeled vertices (e.g. carbonyl Y-junctions).
    // As disassembled in ChemDrawBase `CalculateDoubleBondVertices` and `SymmetricalEnd` (0x0bcecc, 0x0bda18):
    // Single bonds meeting a symmetric double bond do not stop at the atom center; they intersect with
    // the offset parallel line of the double bond on their respective side, eliminating gaps.
    let mut double_miter_override: std::collections::HashMap<
        (usize, bool),
        ((f32, f32), (f32, f32)),
    > = std::collections::HashMap::new();

    let half_double_spacing = double_spacing_px * 0.5;

    for atom in &mol.atoms {
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        if atom_has_label(atom, val, style)
            || atom.node_type.as_deref() == Some("ExternalConnectionPoint")
        {
            continue;
        }

        let connected_bonds: Vec<(usize, &chemdraw_core::Bond, bool)> = mol
            .bonds
            .iter()
            .enumerate()
            .filter_map(|(b_idx, b)| {
                if b.source == atom.id {
                    Some((b_idx, b, true))
                } else if b.target == atom.id {
                    Some((b_idx, b, false))
                } else {
                    None
                }
            })
            .collect();

        for &(d_idx, d_bond, d_is_source) in &connected_bonds {
            if d_bond.bond_type != BondType::Double {
                continue;
            }
            let other_atom_id = if d_is_source {
                d_bond.target
            } else {
                d_bond.source
            };
            let Some(other_atom) = mol.get_atom(other_atom_id) else {
                continue;
            };

            let is_explicit_center = d_bond.double_position.as_deref() == Some("Center");
            let is_explicit_left = d_bond.double_position.as_deref() == Some("Left");
            let is_explicit_right = d_bond.double_position.as_deref() == Some("Right");
            let ring_norm = if is_explicit_center {
                None
            } else {
                find_ring_inward_normal(mol, d_bond.source, d_bond.target, atom.pos, other_atom.pos)
            };
            let is_ring_bond = !is_explicit_center
                && (is_explicit_left || is_explicit_right || ring_norm.is_some());

            if is_ring_bond || is_explicit_left || is_explicit_right {
                continue;
            }

            let (cx, cy) = to_px(atom.pos);
            let (tx, ty) = to_px(other_atom.pos);
            let dx = tx - cx;
            let dy = ty - cy;
            let len = (dx * dx + dy * dy).sqrt();
            if len < 1e-4 {
                continue;
            }
            let ux = dx / len;
            let uy = dy / len;
            let perp_x = -uy;
            let perp_y = ux;

            let mut left_pt = (cx + perp_x * half_double_spacing, cy + perp_y * half_double_spacing);
            let mut right_pt = (cx - perp_x * half_double_spacing, cy - perp_y * half_double_spacing);

            for &(app_idx, app_bond, app_is_source) in &connected_bonds {
                if app_idx == d_idx {
                    continue;
                }
                let app_other_id = if app_is_source {
                    app_bond.target
                } else {
                    app_bond.source
                };
                let Some(app_other) = mol.get_atom(app_other_id) else {
                    continue;
                };
                let (ax, ay) = to_px(app_other.pos);
                let vx = ax - cx;
                let vy = ay - cy;
                let vlen = (vx * vx + vy * vy).sqrt();
                if vlen < 1e-4 {
                    continue;
                }
                let (vx_norm, vy_norm) = (vx / vlen, vy / vlen);

                let dot = vx_norm * perp_x + vy_norm * perp_y;
                if dot > 0.05 {
                    let s = (half_double_spacing / dot).min(half_double_spacing * 2.0);
                    let p = (cx + vx_norm * s, cy + vy_norm * s);
                    left_pt = p;
                } else if dot < -0.05 {
                    let s = (half_double_spacing / (-dot)).min(half_double_spacing * 2.0);
                    let p = (cx + vx_norm * s, cy + vy_norm * s);
                    right_pt = p;
                }
            }

            double_miter_override.insert((d_idx, d_is_source), (left_pt, right_pt));
        }
    }

    for (bond_idx, bond) in mol.bonds.iter().enumerate() {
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

        let diamond_r = 5.0 * scale;
        if a.node_type.as_deref() == Some("ExternalConnectionPoint") {
            let dx = x2 - x1;
            let dy = y2 - y1;
            let d_len = (dx * dx + dy * dy).sqrt().max(0.001);
            x1 += (dx / d_len) * diamond_r;
            y1 += (dy / d_len) * diamond_r;
        } else if atom_has_label(a, valence_a, style) {
            let (bx1, by1, bx2, by2) = atom_label_box(a, scale, offset_x, offset_y, style);
            let has_multiple_runs = a.label_runs.as_ref().map_or(0, |r| r.len()) > 1;
            let num_chars = a
                .custom_label
                .as_ref()
                .map(|s| s.chars().count())
                .unwrap_or(1);
            let is_single_char = !has_multiple_runs && num_chars <= 1;

            if is_single_char {
                let dx = x2 - x1;
                let dy = y2 - y1;
                let len = (dx * dx + dy * dy).sqrt().max(1e-4);
                let ux = dx / len;
                let uy = dy / len;

                let semi_w = ((bx2 - bx1) * 0.5).max(1.0);
                let semi_h = ((by2 - by1) * 0.5).max(1.0);
                let denom = ((semi_h * ux).powi(2) + (semi_w * uy).powi(2)).sqrt().max(1e-4);
                let radial_glyph = (semi_w * semi_h) / denom;
                let total_dist = radial_glyph + margin;

                x1 += ux * total_dist;
                y1 += uy * total_dist;
            } else {
                let mut sx = x2;
                let mut sy = y2;
                let d_x = x1 - x2;
                let d_y = y1 - y2;
                if d_x.abs() > 1e-4 && (d_y / d_x).abs() < 0.175 {
                    sy = y1;
                } else if d_y.abs() > 1e-4 && (d_x / d_y).abs() < 0.175 {
                    sx = x1;
                }
                let (nx1, ny1) = clip_line_to_rect(
                    sx,
                    sy,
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

        if b.node_type.as_deref() == Some("ExternalConnectionPoint") {
            let dx = x1 - x2;
            let dy = y1 - y2;
            let d_len = (dx * dx + dy * dy).sqrt().max(0.001);
            x2 += (dx / d_len) * diamond_r;
            y2 += (dy / d_len) * diamond_r;
        } else if atom_has_label(b, valence_b, style) {
            let (bx1, by1, bx2, by2) = atom_label_box(b, scale, offset_x, offset_y, style);
            let has_multiple_runs = b.label_runs.as_ref().map_or(0, |r| r.len()) > 1;
            let num_chars = b
                .custom_label
                .as_ref()
                .map(|s| s.chars().count())
                .unwrap_or(1);
            let is_single_char = !has_multiple_runs && num_chars <= 1;

            if is_single_char {
                let dx = x1 - x2;
                let dy = y1 - y2;
                let len = (dx * dx + dy * dy).sqrt().max(1e-4);
                let ux = dx / len;
                let uy = dy / len;

                let semi_w = ((bx2 - bx1) * 0.5).max(1.0);
                let semi_h = ((by2 - by1) * 0.5).max(1.0);
                let denom = ((semi_h * ux).powi(2) + (semi_w * uy).powi(2)).sqrt().max(1e-4);
                let radial_glyph = (semi_w * semi_h) / denom;
                let total_dist = radial_glyph + margin;

                x2 += ux * total_dist;
                y2 += uy * total_dist;
            } else {
                let mut sx = x1;
                let mut sy = y1;
                let d_x = x2 - x1;
                let d_y = y2 - y1;
                if d_x.abs() > 1e-4 && (d_y / d_x).abs() < 0.175 {
                    sy = y2;
                } else if d_y.abs() > 1e-4 && (d_x / d_y).abs() < 0.175 {
                    sx = x2;
                }
                let (nx2, ny2) = clip_line_to_rect(
                    sx,
                    sy,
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
                let w = if bond.bond_type == BondType::Bold {
                    bold_width_px
                } else {
                    stroke_width_px
                };
                draw_skia_line(
                    &mut pixmap,
                    x1,
                    y1,
                    x2,
                    y2,
                    w,
                    bond_color,
                    tiny_skia::LineCap::Butt,
                );
            }
            BondType::Double => {
                let is_explicit_center = bond.double_position.as_deref() == Some("Center");
                let is_explicit_left = bond.double_position.as_deref() == Some("Left");
                let is_explicit_right = bond.double_position.as_deref() == Some("Right");

                let ring_norm = if is_explicit_center {
                    None
                } else {
                    find_ring_inward_normal(mol, bond.source, bond.target, a.pos, b.pos)
                };

                let is_ring_bond = !is_explicit_center
                    && (is_explicit_left || is_explicit_right || ring_norm.is_some());

                if is_ring_bond {
                    // ChemDraw BondDrawerCyclic: outer line along the atomic vertices
                    draw_skia_line(
                        &mut pixmap,
                        x1,
                        y1,
                        x2,
                        y2,
                        stroke_width_px,
                        bond_color,
                        tiny_skia::LineCap::Butt,
                    );

                    let in_dir = if let Some(n) = ring_norm {
                        n
                    } else if is_explicit_left {
                        [-perp_x, -perp_y]
                    } else {
                        [perp_x, perp_y]
                    };

                    let ox = in_dir[0] * double_spacing_px;
                    let oy = in_dir[1] * double_spacing_px;

                    // ChemDraw BondDrawerCyclic: trim inner line by angle-bisector miter ONLY at unlabeled ring vertices.
                    // If an endpoint has an atom label or external connection, the inner line stops flush at the label margin.
                    let trim_dist = double_spacing_px * 0.57735;
                    let trim_ratio = (trim_dist / len).min(0.35);

                    let trim_start = if atom_has_label(a, valence_a, style)
                        || a.node_type.as_deref() == Some("ExternalConnectionPoint")
                    {
                        0.0
                    } else {
                        trim_ratio
                    };
                    let trim_end = if atom_has_label(b, valence_b, style)
                        || b.node_type.as_deref() == Some("ExternalConnectionPoint")
                    {
                        0.0
                    } else {
                        trim_ratio
                    };

                    let sx = x1 + ox + dx * trim_start;
                    let sy = y1 + oy + dy * trim_start;
                    let ex = x2 + ox - dx * trim_end;
                    let ey = y2 + oy - dy * trim_end;

                    draw_skia_line(
                        &mut pixmap,
                        sx,
                        sy,
                        ex,
                        ey,
                        stroke_width_px,
                        bond_color,
                        tiny_skia::LineCap::Butt,
                    );
                } else {
                    // Symmetric double bond
                    let off = double_spacing_px * 0.5;
                    let ox = perp_x * off;
                    let oy = perp_y * off;

                    let (s_left, s_right) = double_miter_override
                        .get(&(bond_idx, true))
                        .copied()
                        .unwrap_or(((x1 + ox, y1 + oy), (x1 - ox, y1 - oy)));

                    let (e_left, e_right) = double_miter_override
                        .get(&(bond_idx, false))
                        .copied()
                        .unwrap_or(((x2 + ox, y2 + oy), (x2 - ox, y2 - oy)));

                    draw_skia_line(
                        &mut pixmap,
                        s_left.0,
                        s_left.1,
                        e_left.0,
                        e_left.1,
                        stroke_width_px,
                        bond_color,
                        tiny_skia::LineCap::Butt,
                    );
                    draw_skia_line(
                        &mut pixmap,
                        s_right.0,
                        s_right.1,
                        e_right.0,
                        e_right.1,
                        stroke_width_px,
                        bond_color,
                        tiny_skia::LineCap::Butt,
                    );
                }
            }
            BondType::Triple | BondType::Quadruple => {
                let off = double_spacing_px * 0.8;
                let ox = perp_x * off;
                let oy = perp_y * off;
                draw_skia_line(
                    &mut pixmap,
                    x1,
                    y1,
                    x2,
                    y2,
                    stroke_width_px,
                    bond_color,
                    tiny_skia::LineCap::Butt,
                );
                draw_skia_line(
                    &mut pixmap,
                    x1 + ox,
                    y1 + oy,
                    x2 + ox,
                    y2 + oy,
                    stroke_width_px,
                    bond_color,
                    tiny_skia::LineCap::Butt,
                );
                draw_skia_line(
                    &mut pixmap,
                    x1 - ox,
                    y1 - oy,
                    x2 - ox,
                    y2 - oy,
                    stroke_width_px,
                    bond_color,
                    tiny_skia::LineCap::Butt,
                );
            }
            BondType::Wedge | BondType::HollowWedge => {
                // ChemDraw CDBond::RecalculateBondWidths (0x2a8ba0):
                // BaseWidth = BoldWidth * 1.5, TipWidth = LineWidth
                let half_base_w = bold_width_px * 0.75;
                let half_tip_w = stroke_width_px * 0.5;
                let pts = [
                    [x1 + perp_x * half_tip_w, y1 + perp_y * half_tip_w],
                    [x2 + perp_x * half_base_w, y2 + perp_y * half_base_w],
                    [x2 - perp_x * half_base_w, y2 - perp_y * half_base_w],
                    [x1 - perp_x * half_tip_w, y1 - perp_y * half_tip_w],
                ];
                draw_skia_polygon(&mut pixmap, &pts, bond_color);
            }
            BondType::Hash => {
                let half_base_w = bold_width_px * 0.75;
                let half_tip_w = stroke_width_px * 0.5;
                let hash_spacing_pt = mol.hash_spacing.unwrap_or(2.5);
                let hash_spacing_px = (hash_spacing_pt * scale).max(2.0);
                let num_rungs = ((len / hash_spacing_px).round() as usize).max(4);
                for i in 1..=num_rungs {
                    let t = i as f32 / (num_rungs as f32 + 0.5);
                    let rx = x1 + dx * t;
                    let ry = y1 + dy * t;
                    let hw = half_tip_w + (half_base_w - half_tip_w) * t;
                    draw_skia_line(
                        &mut pixmap,
                        rx - perp_x * hw,
                        ry - perp_y * hw,
                        rx + perp_x * hw,
                        ry + perp_y * hw,
                        stroke_width_px,
                        bond_color,
                        tiny_skia::LineCap::Butt,
                    );
                }
            }
            BondType::Aromatic => {
                draw_skia_line(
                    &mut pixmap,
                    x1,
                    y1,
                    x2,
                    y2,
                    stroke_width_px,
                    bond_color,
                    tiny_skia::LineCap::Butt,
                );

                let in_dir = if let Some(n) = find_ring_inward_normal(mol, bond.source, bond.target, a.pos, b.pos) {
                    n
                } else if bond.double_position.as_deref() == Some("Right") {
                    [-perp_x, -perp_y]
                } else {
                    [perp_x, perp_y]
                };

                let ox = in_dir[0] * double_spacing_px;
                let oy = in_dir[1] * double_spacing_px;
                let num_dashes = 5;
                for i in 0..num_dashes {
                    let t_start = (i as f32 + 0.15) / (num_dashes as f32);
                    let t_end = (i as f32 + 0.85) / (num_dashes as f32);
                    let sx = x1 + ox + dx * t_start;
                    let sy = y1 + oy + dy * t_start;
                    let ex = x1 + ox + dx * t_end;
                    let ey = y1 + oy + dy * t_end;
                    draw_skia_line(
                        &mut pixmap,
                        sx,
                        sy,
                        ex,
                        ey,
                        stroke_width_px,
                        bond_color,
                        tiny_skia::LineCap::Butt,
                    );
                }
            }
        }
    }

    // 2b. Render External Connection Point Diamonds (5.0 pt diamond in ChemDraw ClipBondToDiamond)
    for atom in &mol.atoms {
        if atom.node_type.as_deref() == Some("ExternalConnectionPoint") {
            let (cx, cy) = to_px(atom.pos);
            let r = 5.0 * scale;
            let diamond_color = atom
                .color
                .as_deref()
                .and_then(parse_hex_color)
                .unwrap_or(Rgba([0, 0, 0, 255]));
            let pts = [
                [cx - r, cy],
                [cx, cy - r],
                [cx + r, cy],
                [cx, cy + r],
            ];
            draw_skia_polygon(&mut pixmap, &pts, diamond_color);
        }
    }

    // Convert pixmap to straight RGBA RgbaImage
    let mut rgba_data = pixmap.take();
    for chunk in rgba_data.chunks_exact_mut(4) {
        let a = chunk[3] as u32;
        if a > 0 && a < 255 {
            chunk[0] = ((chunk[0] as u32 * 255 + a / 2) / a).min(255) as u8;
            chunk[1] = ((chunk[1] as u32 * 255 + a / 2) / a).min(255) as u8;
            chunk[2] = ((chunk[2] as u32 * 255 + a / 2) / a).min(255) as u8;
        }
    }
    let mut img = RgbaImage::from_raw(width_px.max(1), height_px.max(1), rgba_data)
        .ok_or_else(|| "Failed to construct RgbaImage from pixmap".to_string())?;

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
            if atom.node_type.as_deref() == Some("ExternalConnectionPoint") {
                let (cx, cy) = to_px(atom.pos);
                let rank_num = atom.external_connection_num.unwrap_or(1);
                let rank_str = rank_num.to_string();
                let rank_font_size_px = (style.atom_font_size * 0.75 * scale).max(6.0);
                let baseline_y = cy + rank_font_size_px * 0.35;
                font_reg.draw_text(
                    &mut img,
                    &rank_str,
                    "Arial",
                    false,
                    false,
                    cx,
                    baseline_y,
                    rank_font_size_px,
                    Rgba([255, 255, 255, 255]),
                    "center",
                    None,
                    None,
                    None,
                );
                continue;
            }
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
                let (ax, ay) = if let Some(bb) = atom.label_bounding_box {
                    let left_x = bb[0] * scale + offset_x;
                    let top_y = bb[1] * scale + offset_y;
                    (left_x, top_y + default_font_size_px * 0.72)
                } else if let Some(lpos) = atom.label_pos {
                    to_px(lpos)
                } else {
                    let (px, py) = to_px(atom.pos);
                    (px, py + default_font_size_px * 0.35)
                };
                let alignment = if atom.label_bounding_box.is_some() {
                    "left"
                } else {
                    atom.label_alignment.as_deref().unwrap_or("center")
                };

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

/// Export Molecule to high-fidelity PNG using ChemDraw native SDK
pub fn export_to_png_native(
    mol: &Molecule,
    dpi: u32,
    transparent: bool,
) -> Result<Vec<u8>, chemdraw_bridge::BridgeError> {
    let cdxml = chemdraw_bridge::to_cdxml_core(mol)?;
    let scale = (dpi as f64) / 72.0;
    chemdraw_bridge::render_cdxml_to_png(&cdxml, scale, transparent)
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
