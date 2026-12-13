//! Vector bond rendering primitives computation matching ACS / ChemDraw standard geometry

use super::super::{ComputedBondRender, VectorPrimitive};
use super::bond_geom::{DoubleBondLayout, MolTopology, clip_line_to_rect};
use crate::cdxml::tags::tag_crossing_bond::split_segment_for_crossings;
use crate::model::{Bond, BondType, ChemicalStyle, Molecule};

pub fn compute_bond_render_primitives(
    mol: &Molecule,
    style: &ChemicalStyle,
    selected_bonds: &[usize],
) -> Vec<ComputedBondRender> {
    compute_culled_bond_render_primitives(mol, style, selected_bonds, None, usize::MAX)
}

pub fn compute_culled_bond_render_primitives(
    mol: &Molecule,
    style: &ChemicalStyle,
    selected_bonds: &[usize],
    view_bounds: Option<[f32; 4]>,
    max_bonds: usize,
) -> Vec<ComputedBondRender> {
    let mut results = Vec::with_capacity(mol.bonds.len().min(max_bonds));
    let topo = MolTopology::build(mol);
    let margin = style.atom_label_margin;

    for (bond_idx, bond) in mol.bonds.iter().enumerate() {
        if results.len() >= max_bonds {
            break;
        }

        let is_selected = selected_bonds.contains(&bond.id);
        let (Some(atom_src), Some(atom_tgt)) =
            (mol.get_atom(bond.source), mol.get_atom(bond.target))
        else {
            continue;
        };
        if !atom_src.visible || !atom_tgt.visible {
            continue;
        }

        let mut x1 = atom_src.pos[0];
        let mut y1 = atom_src.pos[1];
        let mut x2 = atom_tgt.pos[0];
        let mut y2 = atom_tgt.pos[1];

        if let Some(vb) = view_bounds {
            let b_min_x = x1.min(x2) - 30.0;
            let b_max_x = x1.max(x2) + 30.0;
            let b_min_y = y1.min(y2) - 30.0;
            let b_max_y = y1.max(y2) + 30.0;
            if b_max_x < vb[0] || b_min_x > vb[2] || b_max_y < vb[1] || b_min_y > vb[3] {
                continue;
            }
        }

        let stroke_w = bond.line_width.unwrap_or(style.bond_stroke_width);
        let bold_w = bond.bold_width.unwrap_or(style.bold_width);
        let double_spacing = bond.double_spacing.unwrap_or(style.double_bond_spacing);
        let hash_spacing = bond.hash_spacing.unwrap_or(style.hash_spacing);
        let bond_color = bond.color;

        if bond.connectivity.as_deref() == Some("Bridged") {
            let mut prims = Vec::with_capacity(3);
            if (y1 - y2).abs() < 2.0 {
                let y_bar = y1.min(y2) - bond.hash_spacing.unwrap_or(15.0);
                let top_src = atom_src
                    .label_bbox
                    .map(|b| b[1] - margin * 0.5)
                    .unwrap_or(y1 - margin);
                let top_tgt = atom_tgt
                    .label_bbox
                    .map(|b| b[1] - margin * 0.5)
                    .unwrap_or(y2 - margin);
                push_crossing_line(
                    &mut prims,
                    [x1, top_src],
                    [x1, y_bar],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [x1, y_bar],
                    [x2, y_bar],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [x2, y_bar],
                    [x2, top_tgt],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
            } else {
                let (upper, lower) = if y1 <= y2 {
                    (atom_src, atom_tgt)
                } else {
                    (atom_tgt, atom_src)
                };
                let y_top = upper
                    .label_bbox
                    .map(|b| b[3] + margin * 0.5)
                    .unwrap_or(upper.pos[1] + margin);
                let y_bot = lower
                    .label_bbox
                    .map(|b| b[1] - margin * 0.5)
                    .unwrap_or(lower.pos[1] - margin);
                let y_mid = (y_top + y_bot) * 0.5;
                push_crossing_line(
                    &mut prims,
                    [upper.pos[0], y_top],
                    [upper.pos[0], y_mid],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [upper.pos[0], y_mid],
                    [lower.pos[0], y_mid],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [lower.pos[0], y_mid],
                    [lower.pos[0], y_bot],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
            }
            results.push(ComputedBondRender {
                bond_idx,
                bond_id: bond.id,
                is_selected,
                primitives: prims,
            });
            continue;
        }

        if let Some(bbox) = atom_src.label_bbox {
            let (cx1, cy1) = clip_line_to_rect(
                x1,
                y1,
                x2,
                y2,
                bbox[0] - margin,
                bbox[1] - margin,
                bbox[2] + margin,
                bbox[3] + margin,
            );
            x1 = cx1;
            y1 = cy1;
        }

        if let Some(bbox) = atom_tgt.label_bbox {
            let (cx2, cy2) = clip_line_to_rect(
                x2,
                y2,
                x1,
                y1,
                bbox[0] - margin,
                bbox[1] - margin,
                bbox[2] + margin,
                bbox[3] + margin,
            );
            x2 = cx2;
            y2 = cy2;
        }

        let dx = x2 - x1;
        let dy = y2 - y1;
        let len = (dx * dx + dy * dy).sqrt().max(1e-4);
        let ux = dx / len;
        let uy = dy / len;
        let mut prims = Vec::new();

        match bond.bond_type {
            BondType::Single => {
                push_crossing_line(
                    &mut prims,
                    [x1, y1],
                    [x2, y2],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
            }
            BondType::Double => {
                match topo.compute_double_bond_layout(bond, atom_src, atom_tgt, x1, y1, x2, y2) {
                    DoubleBondLayout::Centered => {
                        let px = -uy * (double_spacing * 0.5);
                        let py = ux * (double_spacing * 0.5);
                        push_crossing_line(
                            &mut prims,
                            [x1 + px, y1 + py],
                            [x2 + px, y2 + py],
                            bond,
                            mol,
                            stroke_w,
                            bond_color,
                        );
                        push_crossing_line(
                            &mut prims,
                            [x1 - px, y1 - py],
                            [x2 - px, y2 - py],
                            bond,
                            mol,
                            stroke_w,
                            bond_color,
                        );
                    }
                    DoubleBondLayout::Offset {
                        sign,
                        trim_src,
                        trim_tgt,
                    } => {
                        let ox = -uy * (double_spacing * sign);
                        let oy = ux * (double_spacing * sign);
                        push_crossing_line(
                            &mut prims,
                            [x1, y1],
                            [x2, y2],
                            bond,
                            mol,
                            stroke_w,
                            bond_color,
                        );
                        let trim = (len * 0.14).min(double_spacing * 1.6);
                        let s_trim = if trim_src { trim } else { 0.0 };
                        let t_trim = if trim_tgt { trim } else { 0.0 };
                        push_crossing_line(
                            &mut prims,
                            [x1 + ox + ux * s_trim, y1 + oy + uy * s_trim],
                            [x2 + ox - ux * t_trim, y2 + oy - uy * t_trim],
                            bond,
                            mol,
                            stroke_w,
                            bond_color,
                        );
                    }
                }
            }
            BondType::Triple => {
                let px = -uy * double_spacing;
                let py = ux * double_spacing;
                push_crossing_line(
                    &mut prims,
                    [x1, y1],
                    [x2, y2],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [x1 + px, y1 + py],
                    [x2 + px, y2 + py],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [x1 - px, y1 - py],
                    [x2 - px, y2 - py],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
            }
            BondType::Quadruple => {
                let px = -uy * (double_spacing * 0.5);
                let py = ux * (double_spacing * 0.5);
                let px2 = -uy * (double_spacing * 1.5);
                let py2 = ux * (double_spacing * 1.5);
                push_crossing_line(
                    &mut prims,
                    [x1 + px, y1 + py],
                    [x2 + px, y2 + py],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [x1 - px, y1 - py],
                    [x2 - px, y2 - py],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [x1 + px2, y1 + py2],
                    [x2 + px2, y2 + py2],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                push_crossing_line(
                    &mut prims,
                    [x1 - px2, y1 - py2],
                    [x2 - px2, y2 - py2],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
            }
            BondType::Wedge | BondType::HollowWedge => {
                let is_filled = matches!(bond.bond_type, BondType::Wedge);
                let ns = stroke_w * 0.5;
                let ws = bold_w * 0.75;
                let px = -uy;
                let py = ux;
                prims.push(VectorPrimitive::Polygon {
                    points: vec![
                        [x1 - px * ns, y1 - py * ns],
                        [x1 + px * ns, y1 + py * ns],
                        [x2 + px * ws, y2 + py * ws],
                        [x2 - px * ws, y2 - py * ws],
                    ],
                    filled: is_filled,
                    color: bond_color,
                });
            }
            BondType::Hash | BondType::HashParallel => {
                let parallel = matches!(bond.bond_type, BondType::HashParallel);
                let num_hashes =
                    (((len - stroke_w).max(0.0) / hash_spacing.max(0.8)).floor() as usize + 1)
                        .clamp(2, 64);
                let px = -uy;
                let py = ux;
                let inset = (stroke_w * 0.5).min(len * 0.15);
                let span = (len - 2.0 * inset).max(0.1);
                for i in 0..num_hashes {
                    let t = if num_hashes > 1 {
                        i as f32 / (num_hashes - 1) as f32
                    } else {
                        0.5
                    };
                    let dist = inset + span * t;
                    let cx = x1 + ux * dist;
                    let cy = y1 + uy * dist;
                    let hw = if parallel {
                        bold_w * 0.5
                    } else {
                        (stroke_w * 0.5) + (bold_w * 0.75 - stroke_w * 0.5) * t
                    };
                    push_crossing_line(
                        &mut prims,
                        [cx - px * hw, cy - py * hw],
                        [cx + px * hw, cy + py * hw],
                        bond,
                        mol,
                        stroke_w,
                        bond_color,
                    );
                }
            }
            BondType::HashedLine => {
                push_dashed_line(
                    &mut prims,
                    [x1, y1],
                    [x2, y2],
                    bond,
                    mol,
                    stroke_w,
                    hash_spacing,
                    bond_color,
                );
            }
            BondType::Dotted => {
                push_dotted_line(
                    &mut prims,
                    [x1, y1],
                    [x2, y2],
                    stroke_w,
                    hash_spacing,
                    bond_color,
                );
            }
            BondType::Bold => {
                push_crossing_line(
                    &mut prims,
                    [x1, y1],
                    [x2, y2],
                    bond,
                    mol,
                    bold_w,
                    bond_color,
                );
            }
            BondType::Wavy => {
                let half_wave = (hash_spacing * 1.5).max(1.5);
                let half_waves = ((len / half_wave).round() as usize).max(2);
                let amp = bold_w * 0.5;
                let px = -uy;
                let py = ux;
                let sub = 4usize;
                let total = half_waves * sub;
                let mut prev = [x1, y1];
                for s in 1..=total {
                    let t = s as f32 / total as f32;
                    let phase = t * (half_waves as f32) * std::f32::consts::PI;
                    let off = amp * phase.sin();
                    let pt = [x1 + dx * t + px * off, y1 + dy * t + py * off];
                    prims.push(VectorPrimitive::Line {
                        start: prev,
                        end: pt,
                        stroke_width: stroke_w,
                        color: bond_color,
                    });
                    prev = pt;
                }
            }
            BondType::Aromatic => {
                match topo.compute_double_bond_layout(bond, atom_src, atom_tgt, x1, y1, x2, y2) {
                    DoubleBondLayout::Centered => {
                        let px = -uy * (double_spacing * 0.5);
                        let py = ux * (double_spacing * 0.5);
                        push_crossing_line(
                            &mut prims,
                            [x1 + px, y1 + py],
                            [x2 + px, y2 + py],
                            bond,
                            mol,
                            stroke_w,
                            bond_color,
                        );
                        push_dashed_line(
                            &mut prims,
                            [x1 - px, y1 - py],
                            [x2 - px, y2 - py],
                            bond,
                            mol,
                            stroke_w * 0.85,
                            hash_spacing,
                            bond_color,
                        );
                    }
                    DoubleBondLayout::Offset {
                        sign,
                        trim_src,
                        trim_tgt,
                    } => {
                        let ox = -uy * (double_spacing * sign);
                        let oy = ux * (double_spacing * sign);
                        push_crossing_line(
                            &mut prims,
                            [x1, y1],
                            [x2, y2],
                            bond,
                            mol,
                            stroke_w,
                            bond_color,
                        );
                        let trim = (len * 0.14).min(double_spacing * 1.6);
                        let s_trim = if trim_src { trim } else { 0.0 };
                        let t_trim = if trim_tgt { trim } else { 0.0 };
                        push_dashed_line(
                            &mut prims,
                            [x1 + ox + ux * s_trim, y1 + oy + uy * s_trim],
                            [x2 + ox - ux * t_trim, y2 + oy - uy * t_trim],
                            bond,
                            mol,
                            stroke_w * 0.9,
                            hash_spacing,
                            bond_color,
                        );
                    }
                }
            }
            BondType::Dative => {
                let head_len = (10.0 * stroke_w).max(3.5).min(len * 0.55);
                let notch = head_len * 0.875;
                let hw = head_len * 0.2575;
                let px = -uy * hw;
                let py = ux * hw;
                push_crossing_line(
                    &mut prims,
                    [x1, y1],
                    [x2 - ux * notch, y2 - uy * notch],
                    bond,
                    mol,
                    stroke_w,
                    bond_color,
                );
                prims.push(VectorPrimitive::Polygon {
                    points: vec![
                        [x2, y2],
                        [x2 - ux * head_len + px, y2 - uy * head_len + py],
                        [x2 - ux * notch, y2 - uy * notch],
                        [x2 - ux * head_len - px, y2 - uy * head_len - py],
                    ],
                    filled: true,
                    color: bond_color,
                });
            }
            BondType::DoubleEither => {
                let px = -uy * (double_spacing * 0.5);
                let py = ux * (double_spacing * 0.5);
                prims.push(VectorPrimitive::Line {
                    start: [x1 + px, y1 + py],
                    end: [x2 - px, y2 - py],
                    stroke_width: stroke_w,
                    color: bond_color,
                });
                prims.push(VectorPrimitive::Line {
                    start: [x1 - px, y1 - py],
                    end: [x2 + px, y2 + py],
                    stroke_width: stroke_w,
                    color: bond_color,
                });
            }
            BondType::BoldDouble => {
                match topo.compute_double_bond_layout(bond, atom_src, atom_tgt, x1, y1, x2, y2) {
                    DoubleBondLayout::Centered => {
                        let px = -uy * (double_spacing * 0.5);
                        let py = ux * (double_spacing * 0.5);
                        push_crossing_line(
                            &mut prims,
                            [x1 + px, y1 + py],
                            [x2 + px, y2 + py],
                            bond,
                            mol,
                            bold_w,
                            bond_color,
                        );
                        push_crossing_line(
                            &mut prims,
                            [x1 - px, y1 - py],
                            [x2 - px, y2 - py],
                            bond,
                            mol,
                            bold_w,
                            bond_color,
                        );
                    }
                    DoubleBondLayout::Offset {
                        sign,
                        trim_src,
                        trim_tgt,
                    } => {
                        let ox = -uy * (double_spacing * sign);
                        let oy = ux * (double_spacing * sign);
                        push_crossing_line(
                            &mut prims,
                            [x1, y1],
                            [x2, y2],
                            bond,
                            mol,
                            bold_w,
                            bond_color,
                        );
                        let trim = (len * 0.14).min(double_spacing * 1.6);
                        let s_trim = if trim_src { trim } else { 0.0 };
                        let t_trim = if trim_tgt { trim } else { 0.0 };
                        push_crossing_line(
                            &mut prims,
                            [x1 + ox + ux * s_trim, y1 + oy + uy * s_trim],
                            [x2 + ox - ux * t_trim, y2 + oy - uy * t_trim],
                            bond,
                            mol,
                            bold_w,
                            bond_color,
                        );
                    }
                }
            }
            BondType::DashedDouble | BondType::SingleOrDouble | BondType::SingleOrAromatic => {
                match topo.compute_double_bond_layout(bond, atom_src, atom_tgt, x1, y1, x2, y2) {
                    DoubleBondLayout::Centered => {
                        let px = -uy * (double_spacing * 0.5);
                        let py = ux * (double_spacing * 0.5);
                        push_crossing_line(
                            &mut prims,
                            [x1 + px, y1 + py],
                            [x2 + px, y2 + py],
                            bond,
                            mol,
                            stroke_w,
                            bond_color,
                        );
                        push_dashed_line(
                            &mut prims,
                            [x1 - px, y1 - py],
                            [x2 - px, y2 - py],
                            bond,
                            mol,
                            stroke_w,
                            hash_spacing,
                            bond_color,
                        );
                    }
                    DoubleBondLayout::Offset {
                        sign,
                        trim_src,
                        trim_tgt,
                    } => {
                        let ox = -uy * (double_spacing * sign);
                        let oy = ux * (double_spacing * sign);
                        push_crossing_line(
                            &mut prims,
                            [x1, y1],
                            [x2, y2],
                            bond,
                            mol,
                            stroke_w,
                            bond_color,
                        );
                        let trim = (len * 0.14).min(double_spacing * 1.6);
                        let s_trim = if trim_src { trim } else { 0.0 };
                        let t_trim = if trim_tgt { trim } else { 0.0 };
                        push_dashed_line(
                            &mut prims,
                            [x1 + ox + ux * s_trim, y1 + oy + uy * s_trim],
                            [x2 + ox - ux * t_trim, y2 + oy - uy * t_trim],
                            bond,
                            mol,
                            stroke_w,
                            hash_spacing,
                            bond_color,
                        );
                    }
                }
            }
            BondType::DoubleDashed | BondType::DoubleOrAromatic => {
                match topo.compute_double_bond_layout(bond, atom_src, atom_tgt, x1, y1, x2, y2) {
                    DoubleBondLayout::Centered => {
                        let px = -uy * (double_spacing * 0.5);
                        let py = ux * (double_spacing * 0.5);
                        push_dashed_line(
                            &mut prims,
                            [x1 + px, y1 + py],
                            [x2 + px, y2 + py],
                            bond,
                            mol,
                            stroke_w,
                            hash_spacing,
                            bond_color,
                        );
                        push_dashed_line(
                            &mut prims,
                            [x1 - px, y1 - py],
                            [x2 - px, y2 - py],
                            bond,
                            mol,
                            stroke_w,
                            hash_spacing,
                            bond_color,
                        );
                    }
                    DoubleBondLayout::Offset {
                        sign,
                        trim_src,
                        trim_tgt,
                    } => {
                        let ox = -uy * (double_spacing * sign);
                        let oy = ux * (double_spacing * sign);
                        push_dashed_line(
                            &mut prims,
                            [x1, y1],
                            [x2, y2],
                            bond,
                            mol,
                            stroke_w,
                            hash_spacing,
                            bond_color,
                        );
                        let trim = (len * 0.14).min(double_spacing * 1.6);
                        let s_trim = if trim_src { trim } else { 0.0 };
                        let t_trim = if trim_tgt { trim } else { 0.0 };
                        push_dashed_line(
                            &mut prims,
                            [x1 + ox + ux * s_trim, y1 + oy + uy * s_trim],
                            [x2 + ox - ux * t_trim, y2 + oy - uy * t_trim],
                            bond,
                            mol,
                            stroke_w,
                            hash_spacing,
                            bond_color,
                        );
                    }
                }
            }
            BondType::Any => {
                push_dashed_line(
                    &mut prims,
                    [x1, y1],
                    [x2, y2],
                    bond,
                    mol,
                    stroke_w,
                    hash_spacing,
                    bond_color,
                );
            }
        }

        results.push(ComputedBondRender {
            bond_idx,
            bond_id: bond.id,
            is_selected,
            primitives: prims,
        });
    }

    results
}

fn push_crossing_line(
    prims: &mut Vec<VectorPrimitive>,
    p1: [f32; 2],
    p2: [f32; 2],
    bond: &Bond,
    mol: &Molecule,
    stroke_width: f32,
    color: Option<[f32; 3]>,
) {
    let half_gap = stroke_width * 3.0;
    for (s, e) in split_segment_for_crossings(p1, p2, bond, mol, half_gap) {
        prims.push(VectorPrimitive::Line {
            start: s,
            end: e,
            stroke_width,
            color,
        });
    }
}

#[allow(clippy::too_many_arguments)]
fn push_dashed_line(
    prims: &mut Vec<VectorPrimitive>,
    p1: [f32; 2],
    p2: [f32; 2],
    bond: &Bond,
    mol: &Molecule,
    stroke_width: f32,
    hash_spacing: f32,
    color: Option<[f32; 3]>,
) {
    let dx = p2[0] - p1[0];
    let dy = p2[1] - p1[1];
    let len = (dx * dx + dy * dy).sqrt();
    if len < 0.5 {
        return;
    }
    let period = (hash_spacing * 2.25).max(2.4);
    let n_dashes = ((len / period).round() as usize).clamp(2, 32);
    let denom = (2 * n_dashes - 1) as f32;
    for i in 0..n_dashes {
        let t0 = (2 * i) as f32 / denom;
        let t1 = (2 * i + 1) as f32 / denom;
        let s = [p1[0] + dx * t0, p1[1] + dy * t0];
        let e = [p1[0] + dx * t1, p1[1] + dy * t1];
        push_crossing_line(prims, s, e, bond, mol, stroke_width, color);
    }
}

fn push_dotted_line(
    prims: &mut Vec<VectorPrimitive>,
    p1: [f32; 2],
    p2: [f32; 2],
    stroke_width: f32,
    hash_spacing: f32,
    color: Option<[f32; 3]>,
) {
    let dx = p2[0] - p1[0];
    let dy = p2[1] - p1[1];
    let len = (dx * dx + dy * dy).sqrt();
    if len < 0.5 {
        return;
    }
    let period = (hash_spacing * 1.5).max(3.0);
    let n_dots = ((len / period).round() as usize).clamp(3, 36);
    let r = (stroke_width * 0.9).max(1.0);
    for i in 0..=n_dots {
        let t = i as f32 / n_dots as f32;
        let pt = [p1[0] + dx * t, p1[1] + dy * t];
        prims.push(VectorPrimitive::Circle {
            center: pt,
            radius: r,
            stroke_width: 0.0,
            filled: true,
            color,
        });
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::cdxml::parse_cdxml_document;

    #[test]
    fn test_wedge_end_hollow_wedge_parallel_hash_and_dative_bonds() {
        let xml = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML LineWidth="1.0" BoldWidth="4.0" HashSpacing="2.5">
<page><fragment>
  <n id="1" p="100 100"/><n id="2" p="130 100"/>
  <b id="3" B="1" E="2" Display="WedgeEnd"/>
  <b id="4" B="1" E="2" Display="HollowWedgeBegin"/>
  <b id="5" B="1" E="2" Display="Hash"/>
  <b id="6" B="1" E="2" Order="dative"/>
</fragment></page></CDXML>"#;
        let doc = parse_cdxml_document(xml).expect("parse bond details");
        let prims = compute_bond_render_primitives(&doc.molecules[0], &doc.style, &[]);
        // Bond 0 (WedgeEnd): wide end must sit at B=(100,100), not E=(130,100)
        if let VectorPrimitive::Polygon { points, filled, .. } = &prims[0].primitives[0] {
            assert!(*filled && points.len() == 4);
            let at_100: Vec<_> = points
                .iter()
                .filter(|p| (p[0] - 100.0).abs() < 1e-3)
                .collect();
            let span_100 = (at_100[0][1] - at_100[1][1]).abs();
            assert!(
                (span_100 - 6.0).abs() < 1e-2,
                "wide end 1.5*BoldWidth at B, got {}",
                span_100
            );
        } else {
            panic!("expected WedgeEnd polygon");
        }
        // Bond 1 (HollowWedgeBegin): unfilled 4-pt trapezoid
        assert!(
            matches!(&prims[1].primitives[0], VectorPrimitive::Polygon { points, filled: false, .. } if points.len() == 4)
        );
        // Bond 2 (Hash): 12 constant-width parallel bars starting at x=100
        assert_eq!(prims[2].primitives.len(), 12);
        // Bond 3 (dative): shaft + notched filled arrowhead
        assert_eq!(prims[3].primitives.len(), 2);
        assert!(
            matches!(&prims[3].primitives[1], VectorPrimitive::Polygon { points, filled: true, .. } if points.len() == 4)
        );
    }
}
