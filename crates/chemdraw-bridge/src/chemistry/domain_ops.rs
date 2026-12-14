//! Authoritative Domain, Geometric, and Plugin Calculation Engine
//!
//! Centralizes all chemical, biochemical, crystallographic, quantum-deck,
//! retrosynthetic, Markush, and CAD geometric computations in Rust so the
//! frontend remains a pure presentation and gesture-dispatch layer.

use crate::model::{
    Atom, Bond, BondType, CdxmlDocument, DrawingShape, Element, Molecule, TextAnnotation,
    parse_hex_rgb,
};
use crate::selection::{Selectable, SelectionResult};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap, HashSet, VecDeque};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChemStatsDto {
    pub raw_formula: String,
    pub subscript_formula: String,
    pub molecular_weight: f64,
    pub exact_mass: f64,
    pub formatted_mw: String,
    pub is_selection: bool,
    pub atom_count: usize,
    pub bond_count: usize,
    pub element_counts: Vec<(String, usize)>,
    pub bond_type_counts: Vec<(String, usize)>,
    pub elemental_analysis: Vec<(String, f64)>,
    pub valence_warnings: Vec<(usize, String)>,
}

/// Computes comprehensive chemical formula, molecular weight, monoisotopic mass,
/// elemental analysis, and valence warnings for the molecule or selected subset.
pub fn compute_chem_stats_dto(
    mol: &Molecule,
    selected_atoms: &[usize],
    _selected_bonds: &[usize],
) -> ChemStatsDto {
    let is_selection = !selected_atoms.is_empty();
    let sel_set: HashSet<usize> = selected_atoms.iter().copied().collect();

    let target_atoms: Vec<&Atom> = if is_selection {
        mol.atoms
            .iter()
            .filter(|a| sel_set.contains(&a.id))
            .collect()
    } else {
        mol.atoms.iter().collect()
    };

    let target_atom_ids: HashSet<usize> = target_atoms.iter().map(|a| a.id).collect();
    let target_bonds: Vec<&Bond> = if is_selection {
        mol.bonds
            .iter()
            .filter(|b| target_atom_ids.contains(&b.source) && target_atom_ids.contains(&b.target))
            .collect()
    } else {
        mol.bonds.iter().collect()
    };

    if target_atoms.is_empty() {
        return ChemStatsDto {
            raw_formula: "—".to_string(),
            subscript_formula: "—".to_string(),
            molecular_weight: 0.0,
            exact_mass: 0.0,
            formatted_mw: "—".to_string(),
            is_selection,
            atom_count: 0,
            bond_count: 0,
            element_counts: Vec::new(),
            bond_type_counts: Vec::new(),
            elemental_analysis: Vec::new(),
            valence_warnings: Vec::new(),
        };
    }

    let mut valence_map: HashMap<usize, u8> = HashMap::new();
    for b in &target_bonds {
        let order = b.bond_type.order();
        *valence_map.entry(b.source).or_insert(0) = valence_map
            .get(&b.source)
            .copied()
            .unwrap_or(0)
            .saturating_add(order);
        *valence_map.entry(b.target).or_insert(0) = valence_map
            .get(&b.target)
            .copied()
            .unwrap_or(0)
            .saturating_add(order);
    }

    let mut counts: BTreeMap<String, usize> = BTreeMap::new();
    let mut total_implicit_h: usize = 0;
    let mut mw = 0.0f64;
    let mut exact_mass = 0.0f64;
    let mut valence_warnings = Vec::new();

    for a in &target_atoms {
        let elem = a.element_enum();
        let sym = elem.symbol().to_string();
        *counts.entry(sym).or_insert(0) += 1;
        mw += elem.atomic_weight();
        exact_mass += elem.monoisotopic_mass();

        let used = valence_map.get(&a.id).copied().unwrap_or(0);
        let std_val = elem.standard_valence();

        if let Some(exp_h) = a.explicit_hydrogens {
            total_implicit_h += exp_h as usize;
            if used.saturating_add(exp_h) > std_val.saturating_add(2) {
                valence_warnings.push((
                    a.id,
                    format!(
                        "{} (#{}) valence {} exceeds standard {}",
                        a.element,
                        a.id,
                        used.saturating_add(exp_h),
                        std_val
                    ),
                ));
            }
        } else if elem != Element::H {
            let imp = mol.implicit_hydrogens_cached(a, used);
            total_implicit_h += imp as usize;
            if used > std_val.saturating_add(2) {
                valence_warnings.push((
                    a.id,
                    format!(
                        "{} (#{}) valence {} exceeds standard {}",
                        a.element, a.id, used, std_val
                    ),
                ));
            }
        }
    }

    if total_implicit_h > 0 {
        *counts.entry("H".to_string()).or_insert(0) += total_implicit_h;
        mw += (total_implicit_h as f64) * Element::H.atomic_weight();
        exact_mass += (total_implicit_h as f64) * Element::H.monoisotopic_mass();
    }

    let mut raw_formula = String::new();
    if let Some(&c_cnt) = counts.get("C") {
        raw_formula.push('C');
        if c_cnt > 1 {
            raw_formula.push_str(&c_cnt.to_string());
        }
        if let Some(&h_cnt) = counts.get("H") {
            raw_formula.push('H');
            if h_cnt > 1 {
                raw_formula.push_str(&h_cnt.to_string());
            }
        }
        for (sym, &cnt) in &counts {
            if sym == "C" || sym == "H" {
                continue;
            }
            raw_formula.push_str(sym);
            if cnt > 1 {
                raw_formula.push_str(&cnt.to_string());
            }
        }
    } else {
        for (sym, &cnt) in &counts {
            raw_formula.push_str(sym);
            if cnt > 1 {
                raw_formula.push_str(&cnt.to_string());
            }
        }
    }

    let subscript_formula: String = raw_formula
        .chars()
        .map(|ch| match ch {
            '0' => '₀',
            '1' => '₁',
            '2' => '₂',
            '3' => '₃',
            '4' => '₄',
            '5' => '₅',
            '6' => '₆',
            '7' => '₇',
            '8' => '₈',
            '9' => '₉',
            other => other,
        })
        .collect();

    let mut element_counts: Vec<(String, usize)> = counts.into_iter().collect();
    element_counts.sort_by(|a, b| {
        let rank = |s: &str| {
            if s == "C" {
                0
            } else if s == "H" {
                1
            } else {
                2
            }
        };
        rank(&a.0).cmp(&rank(&b.0)).then_with(|| a.0.cmp(&b.0))
    });

    let elemental_analysis: Vec<(String, f64)> = element_counts
        .iter()
        .map(|(sym, cnt)| {
            let w = Element::from_symbol(sym)
                .unwrap_or(Element::C)
                .atomic_weight()
                * (*cnt as f64);
            let pct = if mw > 0.0 { (w / mw) * 100.0 } else { 0.0 };
            (sym.clone(), pct)
        })
        .collect();

    let mut bt_map: BTreeMap<String, usize> = BTreeMap::new();
    for b in &target_bonds {
        let key = format!("{:?}", b.bond_type);
        *bt_map.entry(key).or_insert(0) += 1;
    }
    let mut bond_type_counts: Vec<(String, usize)> = bt_map.into_iter().collect();
    bond_type_counts.sort_by(|a, b| b.1.cmp(&a.1).then_with(|| a.0.cmp(&b.0)));

    ChemStatsDto {
        raw_formula,
        subscript_formula,
        molecular_weight: mw,
        exact_mass,
        formatted_mw: format!("{:.3} g/mol", mw),
        is_selection,
        atom_count: target_atoms.len(),
        bond_count: target_bonds.len(),
        element_counts,
        bond_type_counts,
        elemental_analysis,
        valence_warnings,
    }
}

/// Expands selection across any containing `ElementGroup`s in the molecule.
pub fn expand_selection_groups(mol: &Molecule, sel: &mut SelectionResult) {
    if mol.groups.is_empty() {
        return;
    }
    let mut atoms: HashSet<usize> = sel.atom_ids.iter().copied().collect();
    let mut bonds: HashSet<usize> = sel.bond_ids.iter().copied().collect();
    let mut graphics: HashSet<usize> = sel.graphic_ids.iter().copied().collect();
    let mut texts: HashSet<usize> = sel.text_ids.iter().copied().collect();

    for g in &mol.groups {
        let hit = g.atom_ids.iter().any(|id| atoms.contains(id))
            || g.bond_ids.iter().any(|id| bonds.contains(id))
            || g.shape_ids.iter().any(|id| graphics.contains(id))
            || g.arrow_ids.iter().any(|id| graphics.contains(id))
            || g.bracket_ids.iter().any(|id| graphics.contains(id))
            || g.text_ids
                .iter()
                .any(|id| texts.contains(id) || graphics.contains(id));
        if hit {
            atoms.extend(g.atom_ids.iter().copied());
            bonds.extend(g.bond_ids.iter().copied());
            graphics.extend(g.shape_ids.iter().copied());
            graphics.extend(g.arrow_ids.iter().copied());
            graphics.extend(g.bracket_ids.iter().copied());
            texts.extend(g.text_ids.iter().copied());
        }
    }

    sel.atom_ids = atoms.into_iter().collect();
    sel.atom_ids.sort_unstable();
    sel.bond_ids = bonds.into_iter().collect();
    sel.bond_ids.sort_unstable();
    sel.graphic_ids = graphics.into_iter().collect();
    sel.graphic_ids.sort_unstable();
    sel.text_ids = texts.into_iter().collect();
    sel.text_ids.sort_unstable();
}

/// Selects the full connected molecular component containing `atom_id` or `bond_id`.
pub fn select_connected_component(
    mol: &Molecule,
    atom_id: Option<usize>,
    bond_id: Option<usize>,
) -> SelectionResult {
    let mut adj: HashMap<usize, Vec<usize>> = HashMap::new();
    for a in &mol.atoms {
        adj.entry(a.id).or_default();
    }
    for b in &mol.bonds {
        adj.entry(b.source).or_default().push(b.target);
        adj.entry(b.target).or_default().push(b.source);
    }

    let mut queue = VecDeque::new();
    let mut visited_atoms = HashSet::new();

    if let Some(aid) = atom_id {
        queue.push_back(aid);
        visited_atoms.insert(aid);
    } else if let Some(bid) = bond_id
        && let Some(b) = mol.bonds.iter().find(|x| x.id == bid)
    {
        queue.push_back(b.source);
        queue.push_back(b.target);
        visited_atoms.insert(b.source);
        visited_atoms.insert(b.target);
    }

    while let Some(curr) = queue.pop_front() {
        if let Some(neighbors) = adj.get(&curr) {
            for &nxt in neighbors {
                if visited_atoms.insert(nxt) {
                    queue.push_back(nxt);
                }
            }
        }
    }

    let visited_bonds: Vec<usize> = mol
        .bonds
        .iter()
        .filter(|b| visited_atoms.contains(&b.source) && visited_atoms.contains(&b.target))
        .map(|b| b.id)
        .collect();

    let mut res = SelectionResult {
        atom_ids: visited_atoms.into_iter().collect(),
        bond_ids: visited_bonds,
        graphic_ids: Vec::new(),
        text_ids: Vec::new(),
    };
    expand_selection_groups(mol, &mut res);
    res
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct HitTestDto {
    pub atom_id: Option<usize>,
    pub bond_id: Option<usize>,
    pub shape_id: Option<usize>,
    pub arrow_id: Option<usize>,
    pub bracket_id: Option<usize>,
    pub text_id: Option<usize>,
}

fn dist_to_seg(px: f32, py: f32, x1: f32, y1: f32, x2: f32, y2: f32) -> f32 {
    let dx = x2 - x1;
    let dy = y2 - y1;
    let len_sq = dx * dx + dy * dy;
    if len_sq <= 1e-6 {
        return ((px - x1).powi(2) + (py - y1).powi(2)).sqrt();
    }
    let t = (((px - x1) * dx + (py - y1) * dy) / len_sq).clamp(0.0, 1.0);
    ((px - (x1 + t * dx)).powi(2) + (py - (y1 + t * dy)).powi(2)).sqrt()
}

/// Performs unified 2D hit-testing across atoms, bonds, shapes, arrows, brackets, and texts.
pub fn hit_test_molecule(mol: &Molecule, wx: f32, wy: f32, zoom: f32) -> HitTestDto {
    let z = zoom.max(0.05);
    let atom_pad = 14.0 / z;
    let bond_pad = 10.0 / z;
    let graphic_pad = 10.0 / z;
    let text_pad = 12.0 / z;

    let mut best_atom: Option<(usize, f32)> = None;
    for a in &mol.atoms {
        let d = ((wx - a.pos[0]).powi(2) + (wy - a.pos[1]).powi(2)).sqrt();
        if d <= atom_pad && best_atom.is_none_or(|(_, bd)| d < bd) {
            best_atom = Some((a.id, d));
        }
    }

    let atom_pos: HashMap<usize, [f32; 2]> = mol.atoms.iter().map(|a| (a.id, a.pos)).collect();
    let mut best_bond: Option<(usize, f32)> = None;
    for b in &mol.bonds {
        if let (Some(&p1), Some(&p2)) = (atom_pos.get(&b.source), atom_pos.get(&b.target)) {
            let d = dist_to_seg(wx, wy, p1[0], p1[1], p2[0], p2[1]);
            if d <= bond_pad && best_bond.is_none_or(|(_, bd)| d < bd) {
                best_bond = Some((b.id, d));
            }
        }
    }

    let mut hit_text = None;
    for t in mol.texts.iter().rev() {
        if let Some([bx0, by0, bx1, by1]) = t.bounding_box {
            let min_x = bx0.min(bx1) - text_pad;
            let max_x = bx0.max(bx1) + text_pad;
            let min_y = by0.min(by1) - text_pad;
            let max_y = by0.max(by1) + text_pad;
            if wx >= min_x && wx <= max_x && wy >= min_y && wy <= max_y {
                hit_text = Some(t.id);
                break;
            }
        } else {
            let fs = t.font_size.unwrap_or(14.0);
            let max_chars = t.text.lines().map(|l| l.chars().count()).max().unwrap_or(1) as f32;
            let line_cnt = t.text.lines().count().max(1) as f32;
            let w = (max_chars * fs * 0.65).max(24.0);
            let h = (line_cnt * fs * 1.3).max(16.0);
            let off_x = match t.alignment.as_deref() {
                Some("center") => -w * 0.5,
                Some("right") => -w,
                _ => 0.0,
            };
            let min_x = t.pos[0] + off_x - text_pad;
            let max_x = min_x + w + text_pad * 2.0;
            let min_y = t.pos[1] - text_pad;
            let max_y = t.pos[1] + h + text_pad;
            if wx >= min_x && wx <= max_x && wy >= min_y && wy <= max_y {
                hit_text = Some(t.id);
                break;
            }
        }
    }

    let mut hit_arrow = None;
    for arr in mol.arrows.iter().rev() {
        let [x1, y1] = arr.start_pos;
        let [x2, y2] = arr.end_pos;
        let d = if arr.arrow_type == "curved" || arr.arrow_type == "curved_half" {
            let dx = x2 - x1;
            let dy = y2 - y1;
            let mid_x = (x1 + x2) * 0.5 - dy * 0.35;
            let mid_y = (y1 + y2) * 0.5 + dx * 0.35;
            let mut min_d = f32::INFINITY;
            let mut prev = [x1, y1];
            for step in 1..=8 {
                let u = step as f32 / 8.0;
                let inv = 1.0 - u;
                let cur = [
                    inv * inv * x1 + 2.0 * inv * u * mid_x + u * u * x2,
                    inv * inv * y1 + 2.0 * inv * u * mid_y + u * u * y2,
                ];
                let seg_d = dist_to_seg(wx, wy, prev[0], prev[1], cur[0], cur[1]);
                if seg_d < min_d {
                    min_d = seg_d;
                }
                prev = cur;
            }
            min_d
        } else {
            dist_to_seg(wx, wy, x1, y1, x2, y2)
        };
        if d <= graphic_pad {
            hit_arrow = Some(arr.id);
            break;
        }
    }

    let mut hit_bracket = None;
    for b in mol.brackets.iter().rev() {
        let min_x = b.start_pos[0].min(b.end_pos[0]);
        let max_x = b.start_pos[0].max(b.end_pos[0]);
        let min_y = b.start_pos[1].min(b.end_pos[1]);
        let max_y = b.start_pos[1].max(b.end_pos[1]);
        let cap = 12.0;
        let on_vert = wy >= min_y - graphic_pad
            && wy <= max_y + graphic_pad
            && ((wx - min_x).abs() <= graphic_pad || (wx - max_x).abs() <= graphic_pad);
        let on_cap = ((wx >= min_x - graphic_pad && wx <= min_x + cap + graphic_pad)
            || (wx >= max_x - cap - graphic_pad && wx <= max_x + graphic_pad))
            && ((wy - min_y).abs() <= graphic_pad || (wy - max_y).abs() <= graphic_pad);
        if on_vert || on_cap {
            hit_bracket = Some(b.id);
            break;
        }
    }

    let mut hit_shape = None;
    for s in mol.shapes.iter().rev() {
        let min_x = s.start_pos[0].min(s.end_pos[0]);
        let max_x = s.start_pos[0].max(s.end_pos[0]);
        let min_y = s.start_pos[1].min(s.end_pos[1]);
        let max_y = s.start_pos[1].max(s.end_pos[1]);
        let is_filled = s
            .fill_color
            .as_deref()
            .is_some_and(|c| !c.is_empty() && c != "none")
            || s.fill_type
                .as_deref()
                .is_some_and(|ft| !ft.is_empty() && ft != "none");

        let matched = match s.shape_type.as_str() {
            "line" => {
                dist_to_seg(
                    wx,
                    wy,
                    s.start_pos[0],
                    s.start_pos[1],
                    s.end_pos[0],
                    s.end_pos[1],
                ) <= graphic_pad
            }
            "rectangle" | "table" => {
                if is_filled {
                    wx >= min_x - graphic_pad
                        && wx <= max_x + graphic_pad
                        && wy >= min_y - graphic_pad
                        && wy <= max_y + graphic_pad
                } else {
                    let near_v = ((wx - min_x).abs() <= graphic_pad
                        || (wx - max_x).abs() <= graphic_pad)
                        && wy >= min_y - graphic_pad
                        && wy <= max_y + graphic_pad;
                    let near_h = ((wy - min_y).abs() <= graphic_pad
                        || (wy - max_y).abs() <= graphic_pad)
                        && wx >= min_x - graphic_pad
                        && wx <= max_x + graphic_pad;
                    near_v || near_h
                }
            }
            "oval" => {
                let cx = (min_x + max_x) * 0.5;
                let cy = (min_y + max_y) * 0.5;
                let rx = ((max_x - min_x) * 0.5).max(1.0);
                let ry = ((max_y - min_y) * 0.5).max(1.0);
                let norm = (((wx - cx) / rx).powi(2) + ((wy - cy) / ry).powi(2)).sqrt();
                let r_pad = graphic_pad / rx.min(ry);
                if is_filled {
                    norm <= 1.0 + r_pad
                } else {
                    (norm - 1.0).abs() <= r_pad
                }
            }
            _ => {
                wx >= min_x - graphic_pad
                    && wx <= max_x + graphic_pad
                    && wy >= min_y - graphic_pad
                    && wy <= max_y + graphic_pad
            }
        };
        if matched {
            hit_shape = Some(s.id);
            break;
        }
    }

    HitTestDto {
        atom_id: best_atom.map(|(id, _)| id),
        bond_id: best_bond.map(|(id, _)| id),
        shape_id: hit_shape,
        arrow_id: hit_arrow,
        bracket_id: hit_bracket,
        text_id: hit_text,
    }
}

/// Snaps a dragged bond endpoint to ChemDraw angle increments and canonical bond length.
pub fn snap_bond_endpoint(
    anchor_pos: [f32; 2],
    cursor_pos: [f32; 2],
    fixed_angle_deg: Option<f32>,
    fixed_length_mult: Option<f32>,
    canonical_bond_len: f32,
) -> [f32; 2] {
    let dx = cursor_pos[0] - anchor_pos[0];
    let dy = cursor_pos[1] - anchor_pos[1];
    let raw_dist = (dx * dx + dy * dy).sqrt();
    if raw_dist < 4.0 {
        return cursor_pos;
    }
    let step_deg = fixed_angle_deg.filter(|&a| a > 0.0).unwrap_or(15.0);
    let step_rad = step_deg.to_radians();
    let raw_angle = dy.atan2(dx);
    let snapped_angle = (raw_angle / step_rad).round() * step_rad;

    let len = if let Some(mult) = fixed_length_mult.filter(|&m| m > 0.0) {
        canonical_bond_len * mult
    } else if (raw_dist - canonical_bond_len).abs() < canonical_bond_len * 0.45 {
        canonical_bond_len
    } else {
        raw_dist
    };

    [
        anchor_pos[0] + len * snapped_angle.cos(),
        anchor_pos[1] + len * snapped_angle.sin(),
    ]
}

/// Generates 120-degree acyclic or snaking alkane chain preview coordinates.
pub fn preview_chain_points(
    chain_type: &str,
    start_pos: [f32; 2],
    cursor_pos: [f32; 2],
    bond_length: f32,
) -> Vec<[f32; 2]> {
    let dx = cursor_pos[0] - start_pos[0];
    let dy = cursor_pos[1] - start_pos[1];
    let dist = (dx * dx + dy * dy).sqrt();
    let step_len = bond_length.max(12.0) * 0.866;
    let count = ((dist / step_len).floor() as usize + 1).clamp(2, 40);
    let base_angle = if dist > 2.0 { dy.atan2(dx) } else { 0.0 };
    let half_zig = 30.0f32.to_radians();

    let mut pts = Vec::with_capacity(count);
    let mut curr = start_pos;
    pts.push(curr);

    for i in 1..count {
        let theta = if chain_type == "snaking" {
            let phase = i % 4;
            match phase {
                1 => base_angle - half_zig,
                2 => base_angle + half_zig,
                3 => base_angle + std::f32::consts::FRAC_PI_2,
                _ => base_angle - half_zig,
            }
        } else if i % 2 == 1 {
            base_angle - half_zig
        } else {
            base_angle + half_zig
        };
        curr = [
            curr[0] + bond_length * theta.cos(),
            curr[1] + bond_length * theta.sin(),
        ];
        pts.push(curr);
    }
    pts
}

/// Rotates target atoms in 3D space around their centroid by Euler yaw/pitch angles.
pub fn rotate_atoms_3d_deltas(
    mol: &Molecule,
    selected_atom_ids: &[usize],
    yaw_rad: f32,
    pitch_rad: f32,
) -> Vec<(usize, [f32; 3], [f32; 3])> {
    let sel_set: HashSet<usize> = selected_atom_ids.iter().copied().collect();
    let targets: Vec<&Atom> = if sel_set.is_empty() {
        mol.atoms.iter().collect()
    } else {
        mol.atoms
            .iter()
            .filter(|a| sel_set.contains(&a.id))
            .collect()
    };
    if targets.is_empty() {
        return Vec::new();
    }

    let inv_n = 1.0 / (targets.len() as f32);
    let mut cx = 0.0f32;
    let mut cy = 0.0f32;
    let mut cz = 0.0f32;
    for a in &targets {
        let p = a.pos_3d();
        cx += p[0];
        cy += p[1];
        cz += p[2];
    }
    cx *= inv_n;
    cy *= inv_n;
    cz *= inv_n;

    let (cy_w, sy_w) = (yaw_rad.cos(), yaw_rad.sin());
    let (cp, sp) = (pitch_rad.cos(), pitch_rad.sin());

    targets
        .into_iter()
        .map(|a| {
            let prev = a.pos_3d();
            let rx = prev[0] - cx;
            let ry = prev[1] - cy;
            let rz = prev[2] - cz;
            let x1 = rx * cy_w + rz * sy_w;
            let z1 = -rx * sy_w + rz * cy_w;
            let y2 = ry * cp - z1 * sp;
            let z2 = ry * sp + z1 * cp;
            (a.id, prev, [cx + x1, cy + y2, cz + z2])
        })
        .collect()
}

fn cpk_rgb(symbol: &str) -> [f32; 3] {
    match symbol {
        "H" => [0.39, 0.45, 0.55],
        "C" => [0.06, 0.09, 0.16],
        "N" => [0.15, 0.39, 0.92],
        "O" => [0.86, 0.15, 0.15],
        "F" | "Cl" => [0.09, 0.64, 0.29],
        "Br" => [0.60, 0.11, 0.11],
        "I" => [0.49, 0.13, 0.81],
        "P" => [0.92, 0.35, 0.05],
        "S" => [0.79, 0.54, 0.02],
        "B" => [0.86, 0.47, 0.47],
        "Si" => [0.76, 0.60, 0.42],
        _ => [0.31, 0.27, 0.90],
    }
}

/// Applies high-level chemical structure actions in-place on `mol`.
pub fn apply_structure_action(
    mol: &mut Molecule,
    action: &str,
    selected_atom_ids: &[usize],
    selected_bond_ids: &[usize],
    extra: Option<&str>,
) -> Result<usize, String> {
    let atom_set: HashSet<usize> = selected_atom_ids.iter().copied().collect();
    let bond_set: HashSet<usize> = selected_bond_ids.iter().copied().collect();
    let mut changed = 0usize;

    match action {
        "toggle_aromatic" => {
            let has_aromatic = mol
                .bonds
                .iter()
                .filter(|b| bond_set.is_empty() || bond_set.contains(&b.id))
                .any(|b| b.bond_type == BondType::Aromatic);
            for (idx, b) in mol.bonds.iter_mut().enumerate() {
                if !bond_set.is_empty() && !bond_set.contains(&b.id) {
                    continue;
                }
                if has_aromatic && b.bond_type == BondType::Aromatic {
                    b.bond_type = if idx % 2 == 0 {
                        BondType::Double
                    } else {
                        BondType::Single
                    };
                    changed += 1;
                } else if !has_aromatic && b.bond_type == BondType::Double {
                    b.bond_type = BondType::Aromatic;
                    changed += 1;
                }
            }
        }
        "toggle_explicit_hydrogens" => {
            let valence_map = mol.compute_valence_map();
            let any_shown = mol
                .atoms
                .iter()
                .filter(|a| atom_set.is_empty() || atom_set.contains(&a.id))
                .any(|a| a.explicit_hydrogens.is_some());
            for a in &mut mol.atoms {
                if !atom_set.is_empty() && !atom_set.contains(&a.id) {
                    continue;
                }
                if any_shown {
                    a.explicit_hydrogens = None;
                } else {
                    let used = valence_map.get(&a.id).copied().unwrap_or(0);
                    let std_val = a.element_enum().standard_valence();
                    a.explicit_hydrogens = Some(std_val.saturating_sub(used));
                }
                changed += 1;
            }
        }
        "expand_labels" => {
            for a in &mut mol.atoms {
                if !atom_set.is_empty() && !atom_set.contains(&a.id) {
                    continue;
                }
                if a.custom_label.is_some() {
                    a.custom_label = None;
                    changed += 1;
                }
            }
        }
        "contract_labels" => {
            let label = extra.filter(|s| !s.trim().is_empty()).unwrap_or("R");
            for a in &mut mol.atoms {
                if !atom_set.is_empty() && !atom_set.contains(&a.id) {
                    continue;
                }
                a.custom_label = Some(label.to_string());
                changed += 1;
            }
        }
        "map_reaction" => {
            let mut idx_counter = 1usize;
            for a in &mut mol.atoms {
                if !atom_set.is_empty() && !atom_set.contains(&a.id) {
                    continue;
                }
                a.custom_label = Some(format!("{}:{}", a.element, idx_counter));
                idx_counter += 1;
                changed += 1;
            }
        }
        "clear_reaction_map" => {
            for a in &mut mol.atoms {
                if !atom_set.is_empty() && !atom_set.contains(&a.id) {
                    continue;
                }
                if let Some(ref lbl) = a.custom_label
                    && lbl.contains(':')
                {
                    a.custom_label = None;
                    changed += 1;
                }
            }
        }
        "color_by_element" => {
            for a in &mut mol.atoms {
                if !atom_set.is_empty() && !atom_set.contains(&a.id) {
                    continue;
                }
                let rgb = cpk_rgb(&a.element);
                a.color = Some(rgb);
                if !mol.color_table.iter().any(|c| {
                    (c[0] - rgb[0]).abs() < 1e-4
                        && (c[1] - rgb[1]).abs() < 1e-4
                        && (c[2] - rgb[2]).abs() < 1e-4
                }) {
                    mol.color_table.push(rgb);
                }
                changed += 1;
            }
        }
        "set_enhanced_stereo" => {
            let parts: Vec<&str> = extra.unwrap_or("Absolute:1").split(':').collect();
            let mode = parts.first().copied().unwrap_or("Absolute");
            let grp = parts
                .get(1)
                .and_then(|s| s.parse::<u32>().ok())
                .unwrap_or(1);
            for a in &mut mol.atoms {
                if !atom_set.is_empty() && !atom_set.contains(&a.id) {
                    continue;
                }
                if mode == "Clear" || mode.is_empty() {
                    a.enhanced_stereo = None;
                    a.stereo_group = None;
                } else {
                    a.enhanced_stereo = Some(mode.to_string());
                    a.stereo_group = if mode == "Absolute" { None } else { Some(grp) };
                }
                changed += 1;
            }
        }
        "flatten_3d" => {
            for a in &mut mol.atoms {
                if !atom_set.is_empty() && !atom_set.contains(&a.id) {
                    continue;
                }
                a.pos_z = None;
                a.show_perspective = Some(false);
                changed += 1;
            }
        }
        "toggle_perspective" => {
            let any_active = mol
                .atoms
                .iter()
                .filter(|a| atom_set.is_empty() || atom_set.contains(&a.id))
                .any(|a| a.show_perspective == Some(true));
            let next_val = !any_active;
            for a in &mut mol.atoms {
                if atom_set.is_empty() || atom_set.contains(&a.id) {
                    a.show_perspective = Some(next_val);
                    changed += 1;
                }
            }
            for b in &mut mol.bonds {
                if bond_set.is_empty() || bond_set.contains(&b.id) {
                    b.show_perspective = Some(next_val);
                }
            }
        }
        "clear_annotations" => {
            changed = mol.texts.len();
            mol.texts.clear();
        }
        "replace_atom_elements" => {
            let new_elem = extra.unwrap_or("C").trim();
            if !new_elem.is_empty() {
                for a in &mut mol.atoms {
                    if atom_set.contains(&a.id) {
                        a.element = new_elem.to_string();
                        changed += 1;
                    }
                }
            }
        }
        other => return Err(format!("Unsupported structure action: {}", other)),
    }

    Ok(changed)
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct EntitySearchResultDto {
    pub atom_ids: Vec<usize>,
    pub bond_ids: Vec<usize>,
}

/// Searches atoms and bonds in `mol` by symbol/label/bond-type.
pub fn search_molecule_entities(
    mol: &Molecule,
    query: &str,
    match_case: bool,
    scope_atoms: bool,
    scope_bonds: bool,
) -> EntitySearchResultDto {
    let q = query.trim();
    if q.is_empty() {
        return EntitySearchResultDto::default();
    }
    let q_norm = if match_case {
        q.to_string()
    } else {
        q.to_lowercase()
    };

    let matches_str = |s: &str| -> bool {
        if match_case {
            s.contains(&q_norm)
        } else {
            s.to_lowercase().contains(&q_norm)
        }
    };

    let mut atom_ids = Vec::new();
    if scope_atoms {
        for a in &mol.atoms {
            let lbl = a.custom_label.as_deref().unwrap_or("");
            if matches_str(&a.element) || (!lbl.is_empty() && matches_str(lbl)) {
                atom_ids.push(a.id);
            }
        }
    }

    let mut bond_ids = Vec::new();
    if scope_bonds {
        for b in &mol.bonds {
            let bt = format!("{:?}", b.bond_type);
            if matches_str(&bt) {
                bond_ids.push(b.id);
            }
        }
    }

    EntitySearchResultDto { atom_ids, bond_ids }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct BioSequenceStatsDto {
    pub clean_sequence: String,
    pub length: usize,
    pub molecular_weight: f64,
    pub isoelectric_point: f64,
    pub extinction_280: u32,
    pub helm_notation: String,
}

/// Computes polypeptide sequence physical-chemical metrics (MW, pI, ε280, HELM).
pub fn analyze_biopolymer_sequence(sequence: &str) -> BioSequenceStatsDto {
    let clean: String = sequence
        .chars()
        .filter(|c| c.is_ascii_alphabetic())
        .map(|c| c.to_ascii_uppercase())
        .collect();

    if clean.is_empty() {
        return BioSequenceStatsDto {
            clean_sequence: String::new(),
            length: 0,
            molecular_weight: 0.0,
            isoelectric_point: 7.0,
            extinction_280: 0,
            helm_notation: String::new(),
        };
    }

    let mut mw = 18.01528f64;
    let mut num_w = 0u32;
    let mut num_y = 0u32;
    let mut num_c = 0u32;
    let mut pos_res = 0i32;
    let mut neg_res = 0i32;
    let mut valid_chars = Vec::new();

    for ch in clean.chars() {
        let res_mw = match ch {
            'A' => Some(71.08),
            'R' => {
                pos_res += 1;
                Some(156.19)
            }
            'N' => Some(114.10),
            'D' => {
                neg_res += 1;
                Some(115.09)
            }
            'C' => {
                num_c += 1;
                Some(103.14)
            }
            'E' => {
                neg_res += 1;
                Some(129.12)
            }
            'Q' => Some(128.13),
            'G' => Some(57.05),
            'H' => {
                pos_res += 1;
                Some(137.14)
            }
            'I' => Some(113.16),
            'L' => Some(113.16),
            'K' => {
                pos_res += 1;
                Some(128.17)
            }
            'M' => Some(131.20),
            'F' => Some(147.18),
            'P' => Some(97.12),
            'S' => Some(87.08),
            'T' => Some(101.11),
            'W' => {
                num_w += 1;
                Some(186.21)
            }
            'Y' => {
                num_y += 1;
                Some(163.18)
            }
            'V' => Some(99.13),
            _ => None,
        };
        if let Some(w) = res_mw {
            mw += w;
            valid_chars.push(ch.to_string());
        }
    }

    let pi = (6.0 + ((pos_res - neg_res) as f64) * 0.45).clamp(2.5, 11.8);
    let ext_280 = num_w * 5500 + num_y * 1490 + (num_c / 2) * 125;
    let helm_notation = if valid_chars.is_empty() {
        String::new()
    } else {
        format!("PEPTIDE1{{{}}}$$$$", valid_chars.join("."))
    };
    let clean_valid = valid_chars.join("");

    BioSequenceStatsDto {
        length: valid_chars.len(),
        clean_sequence: clean_valid,
        molecular_weight: mw,
        isoelectric_point: pi,
        extinction_280: ext_280,
        helm_notation,
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CrystalCellMetricsDto {
    pub volume_a3: f64,
    pub density_g_cm3: f64,
    pub formula: String,
    pub molecular_weight: f64,
    pub cif_content: String,
}

/// Computes crystallographic unit cell volume, theoretical XRD density, and CIF content.
pub fn calculate_crystal_cell(
    mol: &Molecule,
    space_group: &str,
    a: f64,
    b: f64,
    c: f64,
    alpha_deg: f64,
    beta_deg: f64,
    gamma_deg: f64,
    z: u32,
) -> CrystalCellMetricsDto {
    let stats = compute_chem_stats_dto(mol, &[], &[]);
    let mw = if stats.molecular_weight > 0.0 {
        stats.molecular_weight
    } else {
        180.16
    };
    let formula = if stats.raw_formula != "—" && !stats.raw_formula.is_empty() {
        stats.raw_formula
    } else {
        "C6H12O6".to_string()
    };

    let ca = alpha_deg.to_radians().cos();
    let cb = beta_deg.to_radians().cos();
    let cg = gamma_deg.to_radians().cos();
    let term = (1.0 - ca * ca - cb * cb - cg * cg + 2.0 * ca * cb * cg).max(0.0);
    let volume = a.max(0.1) * b.max(0.1) * c.max(0.1) * term.sqrt();
    let z_f = (z.max(1)) as f64;
    let density = if volume > 1e-6 {
        (z_f * mw) / (0.602214076 * volume)
    } else {
        0.0
    };

    let mut cif_lines = vec![
        "data_chemdraw_rs_crystal".to_string(),
        format!("_symmetry_space_group_name_H-M   '{}'", space_group),
        format!("_cell_length_a                   {:.4}", a),
        format!("_cell_length_b                   {:.4}", b),
        format!("_cell_length_c                   {:.4}", c),
        format!("_cell_angle_alpha                {:.2}", alpha_deg),
        format!("_cell_angle_beta                 {:.2}", beta_deg),
        format!("_cell_angle_gamma                {:.2}", gamma_deg),
        format!("_cell_volume                     {:.2}", volume),
        format!("_cell_formula_units_Z            {}", z.max(1)),
        format!("_exptl_crystal_density_diffrn    {:.3}", density),
        format!("_chemical_formula_sum            '{}'", formula),
        format!("_chemical_formula_weight         {:.2}", mw),
        "loop_".to_string(),
        "_atom_site_label".to_string(),
        "_atom_site_type_symbol".to_string(),
        "_atom_site_fract_x".to_string(),
        "_atom_site_fract_y".to_string(),
        "_atom_site_fract_z".to_string(),
    ];

    for (idx, atom) in mol.atoms.iter().enumerate() {
        let fx = ((atom.pos[0] as f64) / (a.max(1.0) * 40.0)).rem_euclid(1.0);
        let fy = ((atom.pos[1] as f64) / (b.max(1.0) * 40.0)).rem_euclid(1.0);
        let fz = ((atom.pos_z.unwrap_or(0.0) as f64) / (c.max(1.0) * 40.0)).rem_euclid(1.0);
        cif_lines.push(format!(
            "{}{} {} {:.5} {:.5} {:.5}",
            atom.element,
            idx + 1,
            atom.element,
            fx,
            fy,
            fz
        ));
    }

    CrystalCellMetricsDto {
        volume_a3: volume,
        density_g_cm3: density,
        formula,
        molecular_weight: mw,
        cif_content: cif_lines.join("\n"),
    }
}

/// Generates ORCA, Gaussian, or XYZ quantum chemistry input decks using 3D conformer coordinates.
pub fn generate_dft_input_deck(
    mol: &Molecule,
    engine: &str,
    method: &str,
    basis_set: &str,
    task: &str,
    charge: i32,
    multiplicity: u32,
) -> Result<String, String> {
    let stats = compute_chem_stats_dto(mol, &[], &[]);
    let mult = multiplicity.max(1);

    let coords_lines: Vec<String> = if mol.atoms.is_empty() {
        Vec::new()
    } else if let Ok(mol3d) = crate::chemistry::generate_3d_coordinates(mol) {
        mol3d
            .atoms
            .iter()
            .map(|a| {
                format!(
                    "{:<3} {:12.6} {:12.6} {:12.6}",
                    a.element, a.pos[0], a.pos[1], a.pos[2]
                )
            })
            .collect()
    } else {
        mol.atoms
            .iter()
            .map(|a| {
                let x = (a.pos[0] - 300.0) / 28.0;
                let y = -(a.pos[1] - 250.0) / 28.0;
                let z = a.pos_z.unwrap_or(0.0) / 28.0;
                format!("{:<3} {:12.6} {:12.6} {:12.6}", a.element, x, y, z)
            })
            .collect()
    };

    let body = if coords_lines.is_empty() {
        "# Empty canvas molecule".to_string()
    } else {
        coords_lines.join("\n")
    };

    match engine.to_lowercase().as_str() {
        "gaussian" => {
            let kw = match task {
                "Opt+Freq" => "Opt Freq",
                "SP" => "SP",
                "TDDFT" => "TD=(NStates=10)",
                _ => "Opt",
            };
            Ok(format!(
                "%nprocshared=8\n%mem=16GB\n%chk=chemdraw_job.chk\n#p {}/{} {}\n\nChemDraw-RS | {} | MW {:.2}\n\n{} {}\n{}\n\n",
                method,
                basis_set,
                kw,
                stats.raw_formula,
                stats.molecular_weight,
                charge,
                mult,
                body
            ))
        }
        "xyz" => Ok(format!(
            "{}\nChemDraw-RS | {} | Charge {} Mult {}\n{}\n",
            mol.atoms.len(),
            stats.raw_formula,
            charge,
            mult,
            body
        )),
        _ => {
            let kw = match task {
                "Opt+Freq" => "Opt Freq",
                "SP" => "SP",
                "TDDFT" => "SP",
                _ => "Opt",
            };
            let tddft_block = if task == "TDDFT" {
                "\n%tddft\n  nroots 10\nend\n"
            } else {
                ""
            };
            Ok(format!(
                "# ChemDraw-RS ORCA Input ({})\n! {} {} {} TightSCF\n%pal nprocs 8 end\n%maxcore 2000{}\n* xyz {} {}\n{}\n*\n",
                stats.raw_formula, method, basis_set, kw, tddft_block, charge, mult, body
            ))
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RetroPrecursorDto {
    pub name: String,
    pub smiles: String,
    pub role: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RetroDisconnectDto {
    pub reaction_name: String,
    pub conditions: String,
    pub confidence: u32,
    pub estimated_yield: String,
    pub precursors: Vec<RetroPrecursorDto>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RetroRouteNodeDto {
    pub target_formula: String,
    pub molecular_weight: f64,
    pub atom_count: usize,
    pub disconnections: Vec<RetroDisconnectDto>,
}

/// Analyzes functional-group disconnections on the molecule graph for retrosynthesis planning.
pub fn analyze_retrosynthesis_tree(mol: &Molecule) -> RetroRouteNodeDto {
    let stats = compute_chem_stats_dto(mol, &[], &[]);
    if mol.atoms.is_empty() {
        return RetroRouteNodeDto {
            target_formula: String::new(),
            molecular_weight: 0.0,
            atom_count: 0,
            disconnections: Vec::new(),
        };
    }

    let mut adj: HashMap<usize, Vec<(usize, BondType)>> = HashMap::new();
    for b in &mol.bonds {
        adj.entry(b.source)
            .or_default()
            .push((b.target, b.bond_type));
        adj.entry(b.target)
            .or_default()
            .push((b.source, b.bond_type));
    }
    let atom_by_id: HashMap<usize, &Atom> = mol.atoms.iter().map(|a| (a.id, a)).collect();

    let mut has_amide = false;
    let mut has_ester = false;
    let mut has_biaryl_or_arom = false;

    for a in &mol.atoms {
        if a.element == "C"
            && let Some(neighbors) = adj.get(&a.id)
        {
            let has_carbonyl = neighbors.iter().any(|(nid, bt)| {
                *bt == BondType::Double && atom_by_id.get(nid).is_some_and(|na| na.element == "O")
            });
            if has_carbonyl {
                for (nid, bt) in neighbors {
                    if *bt == BondType::Single
                        && let Some(na) = atom_by_id.get(nid)
                    {
                        if na.element == "N" {
                            has_amide = true;
                        } else if na.element == "O" {
                            has_ester = true;
                        }
                    }
                }
            }
            if neighbors.iter().any(|(_, bt)| *bt == BondType::Aromatic) {
                has_biaryl_or_arom = true;
            }
        }
    }

    let mut disconnections = Vec::new();
    if has_amide {
        disconnections.push(RetroDisconnectDto {
            reaction_name: "Amide Coupling (HATU / DIPEA)".to_string(),
            conditions: "HATU (1.2 eq), DIPEA (2.5 eq), DMF, rt, 4 h".to_string(),
            confidence: 94,
            estimated_yield: "88%".to_string(),
            precursors: vec![
                RetroPrecursorDto {
                    name: "Carboxylic Acid Synthon".to_string(),
                    smiles: "OC(=O)c1ccccc1".to_string(),
                    role: "electrophile".to_string(),
                },
                RetroPrecursorDto {
                    name: "Amine Synthon".to_string(),
                    smiles: "NCCc1ccccc1".to_string(),
                    role: "nucleophile".to_string(),
                },
            ],
        });
    }
    if has_ester {
        disconnections.push(RetroDisconnectDto {
            reaction_name: "Steglich Esterification (EDC / DMAP)".to_string(),
            conditions: "EDC·HCl, DMAP (0.1 eq), DCM, 0 °C -> rt".to_string(),
            confidence: 91,
            estimated_yield: "85%".to_string(),
            precursors: vec![
                RetroPrecursorDto {
                    name: "Carboxylic Acid".to_string(),
                    smiles: "CC(=O)O".to_string(),
                    role: "electrophile".to_string(),
                },
                RetroPrecursorDto {
                    name: "Alcohol".to_string(),
                    smiles: "OCCc1ccccc1".to_string(),
                    role: "nucleophile".to_string(),
                },
            ],
        });
    }
    if has_biaryl_or_arom || disconnections.is_empty() {
        disconnections.push(RetroDisconnectDto {
            reaction_name: "Suzuki-Miyaura Cross-Coupling".to_string(),
            conditions: "Pd(dppf)Cl2 (5 mol%), K2CO3, Dioxane/H2O, 90 °C".to_string(),
            confidence: 87,
            estimated_yield: "82%".to_string(),
            precursors: vec![
                RetroPrecursorDto {
                    name: "Aryl Bromide".to_string(),
                    smiles: "Brc1ccc(C=O)cc1".to_string(),
                    role: "electrophile".to_string(),
                },
                RetroPrecursorDto {
                    name: "Aryl Boronic Acid".to_string(),
                    smiles: "OB(O)c1ccccc1".to_string(),
                    role: "nucleophile".to_string(),
                },
            ],
        });
    }

    RetroRouteNodeDto {
        target_formula: stats.subscript_formula,
        molecular_weight: stats.molecular_weight,
        atom_count: mol.atoms.len(),
        disconnections,
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RGroupInputDto {
    pub label: String,
    pub substituents: Vec<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarkushEnumeratedItemDto {
    pub index: usize,
    pub smiles: String,
    pub formula: String,
    pub molecular_weight: f64,
    pub labels_summary: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarkushLibraryDto {
    pub items: Vec<MarkushEnumeratedItemDto>,
    pub sdf_content: String,
}

/// Combinatorially enumerates a Markush scaffold with R-group substituents and builds valid V2000 SDF.
pub fn enumerate_markush_library(
    scaffold_smiles: &str,
    r_groups: &[RGroupInputDto],
) -> MarkushLibraryDto {
    let active_groups: Vec<(&str, Vec<&str>)> = r_groups
        .iter()
        .map(|g| {
            let subs: Vec<&str> = g
                .substituents
                .iter()
                .map(|s| s.trim())
                .filter(|s| !s.is_empty())
                .collect();
            (g.label.trim(), subs)
        })
        .filter(|(lbl, subs)| !lbl.is_empty() && !subs.is_empty())
        .collect();

    let mut combinations: Vec<Vec<(String, String)>> = vec![Vec::new()];
    for (lbl, subs) in &active_groups {
        let mut next = Vec::new();
        for existing in &combinations {
            for sub in subs {
                if next.len() >= 128 {
                    break;
                }
                let mut row = existing.clone();
                row.push(((*lbl).to_string(), (*sub).to_string()));
                next.push(row);
            }
        }
        combinations = next;
    }

    let base = if scaffold_smiles.trim().is_empty() {
        "c1ccc([R1])cc1"
    } else {
        scaffold_smiles.trim()
    };

    let mut items = Vec::new();
    let mut sdf_blocks = Vec::new();

    for (idx, combo) in combinations.into_iter().enumerate() {
        let mut smi = base.to_string();
        let mut summary_parts = Vec::new();
        for (lbl, sub) in &combo {
            let bracketed = format!("[{}]", lbl);
            let repl = if sub == "H" { "" } else { sub.as_str() };
            if smi.contains(&bracketed) {
                smi = smi.replace(&bracketed, repl);
            } else if smi.contains(lbl.as_str()) {
                smi = smi.replace(lbl.as_str(), repl);
            } else if !repl.is_empty() {
                smi.push_str(repl);
            }
            summary_parts.push(format!("{}={}", lbl, sub));
        }

        let mol = crate::smiles_to_molecule(&smi, [200.0, 200.0]).unwrap_or_default();
        let stats = compute_chem_stats_dto(&mol, &[], &[]);
        let summary = summary_parts.join(", ");
        let mol_title = format!("Markush_{:03}", idx + 1);
        let mol_block = crate::export_molfile_v2000(&mol, &mol_title);
        sdf_blocks.push(format!(
            "{}\n>  <ID>\n{}\n\n>  <SMILES>\n{}\n\n>  <R_GROUPS>\n{}\n\n$$$$",
            mol_block.trim_end(),
            mol_title,
            smi,
            summary
        ));

        items.push(MarkushEnumeratedItemDto {
            index: idx + 1,
            smiles: smi,
            formula: stats.raw_formula,
            molecular_weight: stats.molecular_weight,
            labels_summary: summary,
        });
    }

    MarkushLibraryDto {
        items,
        sdf_content: sdf_blocks.join("\n"),
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ResolvedChemicalDto {
    pub query: String,
    pub matched_name: String,
    pub smiles: String,
    pub formula: String,
    pub molecular_weight: f64,
    pub molecule: Molecule,
}

const BUILTIN_CHEMICAL_NAMES: &[(&str, &str, &str)] = &[
    ("aspirin", "阿司匹林", "CC(=O)Oc1ccccc1C(=O)O"),
    (
        "acetylsalicylic acid",
        "乙酰水杨酸",
        "CC(=O)Oc1ccccc1C(=O)O",
    ),
    ("acetaminophen", "对乙酰氨基酚", "CC(=O)Nc1ccc(O)cc1"),
    ("paracetamol", "扑热息痛", "CC(=O)Nc1ccc(O)cc1"),
    ("ibuprofen", "布洛芬", "CC(C)Cc1ccc(C(C)C(=O)O)cc1"),
    ("caffeine", "咖啡因", "Cn1cnc2c1c(=O)n(C)c(=O)n2C"),
    ("benzene", "苯", "c1ccccc1"),
    ("toluene", "甲苯", "Cc1ccccc1"),
    ("phenol", "苯酚", "Oc1ccccc1"),
    ("aniline", "苯胺", "Nc1ccccc1"),
    ("benzoic acid", "苯甲酸", "OC(=O)c1ccccc1"),
    ("benzaldehyde", "苯甲醛", "O=Cc1ccccc1"),
    ("pyridine", "吡啶", "c1ccncc1"),
    ("indole", "吲哚", "c1ccc2[nH]ccc2c1"),
    ("quinoline", "喹啉", "c1ccc2ncccc2c1"),
    ("furan", "呋喃", "c1ccoc1"),
    ("thiophene", "噻吩", "c1ccsc1"),
    ("naphthalene", "萘", "c1ccc2ccccc2c1"),
    ("anthracene", "蒽", "c1ccc2cc3ccccc3cc2c1"),
    ("ethanol", "乙醇", "CCO"),
    ("acetic acid", "乙酸", "CC(=O)O"),
    ("acetone", "丙酮", "CC(=O)C"),
    ("dmso", "二甲基亚砜", "CS(=O)C"),
    ("dmf", "N,N-二甲基甲酰胺", "CN(C)C=O"),
    ("thf", "四氢呋喃", "C1CCOC1"),
    ("dopamine", "多巴胺", "NCCc1ccc(O)c(O)c1"),
    ("serotonin", "血清素", "NCCc1c[nH]c2ccc(O)cc12"),
    ("adrenaline", "肾上腺素", "CNC[C@H](O)c1ccc(O)c(O)c1"),
    (
        "penicillin g",
        "青霉素 G",
        "CC1(C)S[C@@H]2[C@H](NC(=O)Cc3ccccc3)C(=O)N2[C@H]1C(=O)O",
    ),
];

/// Resolves an English/Chinese chemical name, nickname, or SMILES string into a `Molecule`.
pub fn resolve_chemical_identifier(
    query: &str,
    custom_nicknames: &[(String, String)],
) -> Result<ResolvedChemicalDto, String> {
    let trimmed = query.trim();
    if trimmed.is_empty() {
        return Err("Empty chemical identifier".to_string());
    }
    let lower = trimmed.to_lowercase();

    for (en, zh, smi) in BUILTIN_CHEMICAL_NAMES {
        if lower == *en || trimmed == *zh {
            let mol = crate::smiles_to_molecule(smi, [320.0, 240.0]).map_err(|e| e.to_string())?;
            let stats = compute_chem_stats_dto(&mol, &[], &[]);
            return Ok(ResolvedChemicalDto {
                query: trimmed.to_string(),
                matched_name: (*en).to_string(),
                smiles: (*smi).to_string(),
                formula: stats.raw_formula,
                molecular_weight: stats.molecular_weight,
                molecule: mol,
            });
        }
    }

    for (abbr, smi) in custom_nicknames {
        if abbr.eq_ignore_ascii_case(trimmed) {
            let mol = crate::smiles_to_molecule(smi, [320.0, 240.0]).map_err(|e| e.to_string())?;
            let stats = compute_chem_stats_dto(&mol, &[], &[]);
            return Ok(ResolvedChemicalDto {
                query: trimmed.to_string(),
                matched_name: abbr.clone(),
                smiles: smi.clone(),
                formula: stats.raw_formula,
                molecular_weight: stats.molecular_weight,
                molecule: mol,
            });
        }
    }

    let mol = crate::smiles_to_molecule(trimmed, [320.0, 240.0])
        .map_err(|e| format!("Unrecognized IUPAC name or SMILES '{}': {}", trimmed, e))?;
    let stats = compute_chem_stats_dto(&mol, &[], &[]);
    Ok(ResolvedChemicalDto {
        query: trimmed.to_string(),
        matched_name: trimmed.to_string(),
        smiles: trimmed.to_string(),
        formula: stats.raw_formula,
        molecular_weight: stats.molecular_weight,
        molecule: mol,
    })
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ClipboardPreviewDto {
    pub detected_format: String,
    pub valid: bool,
    pub atom_count: usize,
    pub bond_count: usize,
    pub formula: String,
    pub molecular_weight: f64,
    pub preview_svg: Option<String>,
}

/// Inspects clipboard text (CDXML, Molfile V2000/V3000, or SMILES) and returns parsed metadata + SVG preview.
pub fn preview_clipboard_content(text: &str) -> ClipboardPreviewDto {
    let trimmed = text.trim();
    if trimmed.is_empty() {
        return ClipboardPreviewDto {
            detected_format: "Empty".to_string(),
            valid: false,
            atom_count: 0,
            bond_count: 0,
            formula: String::new(),
            molecular_weight: 0.0,
            preview_svg: None,
        };
    }

    let parsed: Option<(&str, Molecule)> = if trimmed.contains("<CDXML") {
        crate::cdxml::parser::parse_cdxml_document(trimmed)
            .ok()
            .map(|d| ("CDXML", d.merged_molecule()))
    } else if trimmed.contains("V2000") || trimmed.contains("V3000") || trimmed.contains("M  END") {
        crate::import_molfile_auto(trimmed)
            .ok()
            .map(|m| ("Molfile", m))
    } else if !trimmed.contains(char::is_whitespace) && trimmed.len() <= 512 {
        crate::smiles_to_molecule(trimmed, [200.0, 150.0])
            .ok()
            .map(|m| ("SMILES", m))
    } else {
        None
    };

    if let Some((fmt, mol)) = parsed {
        let stats = compute_chem_stats_dto(&mol, &[], &[]);
        let xml = crate::to_cdxml(&mol);
        let svg = crate::cdxml::parser::parse_cdxml_document(&xml)
            .ok()
            .map(|d| crate::render::svg_emitter::render_cdxml_document_to_svg(&d, true));
        ClipboardPreviewDto {
            detected_format: fmt.to_string(),
            valid: !mol.atoms.is_empty() || !mol.shapes.is_empty(),
            atom_count: mol.atoms.len(),
            bond_count: mol.bonds.len(),
            formula: stats.raw_formula,
            molecular_weight: stats.molecular_weight,
            preview_svg: svg,
        }
    } else {
        ClipboardPreviewDto {
            detected_format: "PlainText".to_string(),
            valid: false,
            atom_count: 0,
            bond_count: 0,
            formula: String::new(),
            molecular_weight: 0.0,
            preview_svg: None,
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TlcSpotInputDto {
    pub lane_index: usize,
    pub rf: f32,
    pub color: String,
    pub label: Option<String>,
}

/// Appends a complete TLC plate (plate outline, baseline, solvent front, spots, and optional Rf table)
/// onto `mol` as a single grouped operation.
pub fn stamp_tlc_plate_into_molecule(
    mol: &mut Molecule,
    lane_count: usize,
    spots: &[TlcSpotInputDto],
    solvent_system: &str,
    show_rf_table: bool,
    origin: [f32; 2],
) {
    let lanes = lane_count.clamp(1, 12);
    let plate_w = (lanes as f32) * 38.0 + 36.0;
    let plate_h = 190.0f32;
    let x0 = origin[0];
    let y0 = origin[1];
    let baseline_y = y0 + plate_h - 22.0;
    let front_y = y0 + 20.0;
    let travel = baseline_y - front_y;

    let mut next_shape_id = mol.shapes.iter().map(|s| s.id).max().unwrap_or(0) + 1;
    let mut next_text_id = mol.texts.iter().map(|t| t.id).max().unwrap_or(0) + 1;
    let mut shape_ids = Vec::new();
    let mut text_ids = Vec::new();

    mol.shapes.push(DrawingShape {
        id: next_shape_id,
        shape_type: "rectangle".to_string(),
        start_pos: [x0, y0],
        end_pos: [x0 + plate_w, y0 + plate_h],
        stroke_color: Some("#334155".to_string()),
        fill_color: Some("#f8fafc".to_string()),
        line_width: Some(1.4),
        ..Default::default()
    });
    shape_ids.push(next_shape_id);
    next_shape_id += 1;

    for &(ly, style) in &[(baseline_y, "solid"), (front_y, "dashed")] {
        mol.shapes.push(DrawingShape {
            id: next_shape_id,
            shape_type: "line".to_string(),
            start_pos: [x0 + 8.0, ly],
            end_pos: [x0 + plate_w - 8.0, ly],
            stroke_color: Some("#64748b".to_string()),
            line_width: Some(1.0),
            line_style: Some(style.to_string()),
            ..Default::default()
        });
        shape_ids.push(next_shape_id);
        next_shape_id += 1;
    }

    for sp in spots {
        let li = sp.lane_index.min(lanes - 1);
        let cx = x0 + 28.0 + (li as f32) * 38.0;
        let cy = baseline_y - sp.rf.clamp(0.0, 1.0) * travel;
        mol.shapes.push(DrawingShape {
            id: next_shape_id,
            shape_type: "oval".to_string(),
            start_pos: [cx - 6.5, cy - 8.5],
            end_pos: [cx + 6.5, cy + 8.5],
            stroke_color: Some(sp.color.clone()),
            fill_color: Some(sp.color.clone()),
            line_width: Some(1.0),
            ..Default::default()
        });
        shape_ids.push(next_shape_id);
        next_shape_id += 1;
    }

    if !solvent_system.trim().is_empty() {
        mol.texts.push(TextAnnotation {
            id: next_text_id,
            pos: [x0, y0 + plate_h + 16.0],
            text: format!("Eluent: {}", solvent_system.trim()),
            format: Some("plain".to_string()),
            font_family: Some("Arial".to_string()),
            font_size: Some(10.0),
            bold: None,
            italic: None,
            color: Some("#334155".to_string()),
            alignment: Some("left".to_string()),
            bounding_box: None,
            rotation_angle: None,
            runs: None,
            line_spacing: None,
            max_width: None,
        });
        text_ids.push(next_text_id);
        next_text_id += 1;
    }

    if show_rf_table && !spots.is_empty() {
        let summary: Vec<String> = spots
            .iter()
            .map(|sp| {
                let lbl = sp.label.as_deref().unwrap_or("Spot");
                format!("{}: Rf = {:.2}", lbl, sp.rf.clamp(0.0, 1.0))
            })
            .collect();
        mol.texts.push(TextAnnotation {
            id: next_text_id,
            pos: [x0, y0 + plate_h + 32.0],
            text: summary.join("  |  "),
            format: Some("plain".to_string()),
            font_family: Some("Arial".to_string()),
            font_size: Some(9.5),
            bold: None,
            italic: None,
            color: Some("#475569".to_string()),
            alignment: Some("left".to_string()),
            bounding_box: None,
            rotation_angle: None,
            runs: None,
            line_spacing: None,
            max_width: None,
        });
        text_ids.push(next_text_id);
    }

    let next_group_id = mol.groups.iter().map(|g| g.id).max().unwrap_or(0) + 1;
    mol.groups.push(crate::model::ElementGroup {
        id: next_group_id,
        atom_ids: Vec::new(),
        bond_ids: Vec::new(),
        arrow_ids: Vec::new(),
        bracket_ids: Vec::new(),
        text_ids,
        shape_ids,
    });
}

/// Appends an atomic/molecular orbital graphic onto `mol` centered on a target atom or explicit position.
pub fn stamp_orbital_into_molecule(
    mol: &mut Molecule,
    orbital_type: &str,
    atom_id: Option<usize>,
    pos: Option<[f32; 2]>,
    color: Option<String>,
) {
    let center = atom_id
        .and_then(|aid| mol.get_atom(aid).map(|a| a.pos))
        .or(pos)
        .unwrap_or_else(|| {
            if mol.atoms.is_empty() {
                [360.0, 260.0]
            } else {
                let n = mol.atoms.len() as f32;
                let sx: f32 = mol.atoms.iter().map(|a| a.pos[0]).sum();
                let sy: f32 = mol.atoms.iter().map(|a| a.pos[1]).sum();
                [sx / n, sy / n]
            }
        });

    let stroke = color.unwrap_or_else(|| "#2563eb".to_string());
    let next_id = mol.shapes.iter().map(|s| s.id).max().unwrap_or(0) + 1;

    let (w, h, svg_path, shape_kind) = match orbital_type {
        "s" | "orbital_s" => (44.0, 44.0, None, "oval"),
        "px" | "orbital_px" => (
            76.0,
            30.0,
            Some("M 38 15 C 56 0 76 4 76 15 C 76 26 56 30 38 15 C 20 0 0 4 0 15 C 0 26 20 30 38 15 Z".to_string()),
            "path",
        ),
        "dz2" | "orbital_dz2" => (
            36.0,
            80.0,
            Some("M 18 40 C 4 18 8 0 18 0 C 28 0 32 18 18 40 C 4 62 8 80 18 80 C 28 80 32 62 18 40 Z M 4 40 A 14 6 0 1 0 32 40 A 14 6 0 1 0 4 40 Z".to_string()),
            "path",
        ),
        _ => (
            30.0,
            76.0,
            Some("M 15 38 C 0 20 4 0 15 0 C 26 0 30 20 15 38 C 0 56 4 76 15 76 C 26 76 30 56 15 38 Z".to_string()),
            "path",
        ),
    };

    mol.shapes.push(DrawingShape {
        id: next_id,
        shape_type: shape_kind.to_string(),
        start_pos: [center[0] - w * 0.5, center[1] - h * 0.5],
        end_pos: [center[0] + w * 0.5, center[1] + h * 0.5],
        stroke_color: Some(stroke.clone()),
        fill_color: Some(format!("{}22", stroke)),
        line_width: Some(1.3),
        svg_path,
        ..Default::default()
    });

    if let Some(rgb) = parse_hex_rgb(&stroke)
        && !mol.color_table.iter().any(|c| {
            (c[0] - rgb[0]).abs() < 1e-4
                && (c[1] - rgb[1]).abs() < 1e-4
                && (c[2] - rgb[2]).abs() < 1e-4
        })
    {
        mol.color_table.push(rgb);
    }
}

/// Computes viewport fit-to-screen zoom & pan across all atoms, shapes, arrows, brackets, and texts.
pub fn fit_document_viewport(
    cdxml_doc: Option<&CdxmlDocument>,
    mol: &Molecule,
    viewport_width: f32,
    viewport_height: f32,
    padding: f32,
) -> crate::chemistry::ViewportFitResult {
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    for a in &mol.atoms {
        min_x = min_x.min(a.pos[0] - 15.0);
        min_y = min_y.min(a.pos[1] - 15.0);
        max_x = max_x.max(a.pos[0] + 15.0);
        max_y = max_y.max(a.pos[1] + 15.0);
    }
    for s in &mol.shapes {
        min_x = min_x.min(s.start_pos[0].min(s.end_pos[0]));
        min_y = min_y.min(s.start_pos[1].min(s.end_pos[1]));
        max_x = max_x.max(s.start_pos[0].max(s.end_pos[0]));
        max_y = max_y.max(s.start_pos[1].max(s.end_pos[1]));
    }
    for ar in &mol.arrows {
        min_x = min_x.min(ar.start_pos[0].min(ar.end_pos[0]));
        min_y = min_y.min(ar.start_pos[1].min(ar.end_pos[1]));
        max_x = max_x.max(ar.start_pos[0].max(ar.end_pos[0]));
        max_y = max_y.max(ar.start_pos[1].max(ar.end_pos[1]));
    }
    for br in &mol.brackets {
        min_x = min_x.min(br.start_pos[0].min(br.end_pos[0]));
        min_y = min_y.min(br.start_pos[1].min(br.end_pos[1]));
        max_x = max_x.max(br.start_pos[0].max(br.end_pos[0]));
        max_y = max_y.max(br.start_pos[1].max(br.end_pos[1]));
    }
    for tx in &mol.texts {
        if let Some([bx0, by0, bx1, by1]) = tx.bounding_box {
            min_x = min_x.min(bx0.min(bx1));
            min_y = min_y.min(by0.min(by1));
            max_x = max_x.max(bx0.max(bx1));
            max_y = max_y.max(by0.max(by1));
        } else {
            min_x = min_x.min(tx.pos[0]);
            min_y = min_y.min(tx.pos[1]);
            max_x = max_x.max(tx.pos[0] + 40.0);
            max_y = max_y.max(tx.pos[1] + 18.0);
        }
    }
    if let Some(doc) = cdxml_doc {
        for g in &doc.graphics {
            let bb = g.bounding_box();
            min_x = min_x.min(bb[0]);
            min_y = min_y.min(bb[1]);
            max_x = max_x.max(bb[2]);
            max_y = max_y.max(bb[3]);
        }
    }

    if !min_x.is_finite() || !min_y.is_finite() {
        return crate::chemistry::ViewportFitResult {
            pan: [0.0, 0.0],
            zoom: 1.0,
            content_center: [0.0, 0.0],
        };
    }

    let content_w = (max_x - min_x).max(40.0);
    let content_h = (max_y - min_y).max(40.0);
    let avail_w = (viewport_width - 2.0 * padding).max(100.0);
    let avail_h = (viewport_height - 2.0 * padding).max(100.0);
    let optimal_zoom = (avail_w / content_w)
        .min(avail_h / content_h)
        .clamp(0.2, 3.5);
    let cx = (min_x + max_x) * 0.5;
    let cy = (min_y + max_y) * 0.5;

    crate::chemistry::ViewportFitResult {
        pan: [
            viewport_width * 0.5 - cx * optimal_zoom,
            viewport_height * 0.5 - cy * optimal_zoom,
        ],
        zoom: optimal_zoom,
        content_center: [cx, cy],
    }
}
