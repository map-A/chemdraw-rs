//! Ring Detection and Double Bond Layout Geometry
//!
//! Computes smallest rings (sizes 3..=8) via BFS and determines ChemDraw's
//! exact double bond placement (`Centered`, `Left`, `Right`, or ring-inward)
//! along with unlabeled-endpoint inner-line trimming.

use crate::model::{Atom, Bond, Molecule};
use std::collections::{HashMap, VecDeque};

#[derive(Debug, Clone, Copy, PartialEq)]
pub enum DoubleBondLayout {
    Centered,
    Offset {
        sign: f32,
        trim_src: bool,
        trim_tgt: bool,
    },
}

pub fn clip_line_to_rect(
    x1: f32,
    y1: f32,
    x2: f32,
    y2: f32,
    min_x: f32,
    min_y: f32,
    max_x: f32,
    max_y: f32,
) -> (f32, f32) {
    let dx = x2 - x1;
    let dy = y2 - y1;
    let mut t0 = 0.0f32;
    let mut t1 = 1.0f32;
    let p = [-dx, dx, -dy, dy];
    let q = [x1 - min_x, max_x - x1, y1 - min_y, max_y - y1];
    for i in 0..4 {
        if p[i].abs() < 1e-6 {
            if q[i] < 0.0 {
                return (x1, y1);
            }
        } else {
            let t = q[i] / p[i];
            if p[i] < 0.0 {
                if t > t1 {
                    return (x1, y1);
                }
                if t > t0 {
                    t0 = t;
                }
            } else {
                if t < t0 {
                    return (x1, y1);
                }
                if t < t1 {
                    t1 = t;
                }
            }
        }
    }
    let is_inside_start =
        x1 >= min_x - 1e-3 && x1 <= max_x + 1e-3 && y1 >= min_y - 1e-3 && y1 <= max_y + 1e-3;
    if is_inside_start {
        if t1 > 0.0 && t1 <= 1.0 {
            (x1 + t1 * dx, y1 + t1 * dy)
        } else {
            (x1, y1)
        }
    } else if t0 > 0.0 && t0 <= 1.0 {
        (x1 + t0 * dx, y1 + t0 * dy)
    } else {
        (x1, y1)
    }
}

/// Precomputed molecular adjacency & atom lookup index for O(1) degree, atom & crossing lookups
pub struct MolTopology<'a> {
    mol: &'a Molecule,
    atoms: HashMap<usize, &'a Atom>,
    adj: HashMap<usize, Vec<usize>>,
    pub has_crossings: bool,
    incoming_crossings: HashMap<usize, Vec<&'a Bond>>,
}

impl<'a> MolTopology<'a> {
    pub fn build(mol: &'a Molecule) -> Self {
        let mut atoms = HashMap::with_capacity(mol.atoms.len());
        for a in &mol.atoms {
            atoms.insert(a.id, a);
        }
        let mut adj: HashMap<usize, Vec<usize>> = HashMap::with_capacity(mol.atoms.len());
        let mut has_crossings = false;
        let mut incoming_crossings: HashMap<usize, Vec<&'a Bond>> = HashMap::new();
        for b in &mol.bonds {
            adj.entry(b.source).or_default().push(b.target);
            adj.entry(b.target).or_default().push(b.source);
            if !b.crossing_bond_ids.is_empty() {
                has_crossings = true;
                for &cid in &b.crossing_bond_ids {
                    if cid > 0 {
                        incoming_crossings.entry(cid).or_default().push(b);
                    }
                }
            }
        }
        Self {
            mol,
            atoms,
            adj,
            has_crossings,
            incoming_crossings,
        }
    }

    pub fn get_atom(&self, atom_id: usize) -> Option<&'a Atom> {
        self.atoms.get(&atom_id).copied()
    }

    pub fn degree(&self, atom_id: usize) -> usize {
        self.adj.get(&atom_id).map_or(0, Vec::len)
    }

    /// Find centroid of the smallest simple ring containing `(src, tgt)` up to length 8
    pub fn smallest_ring_centroid(&self, src: usize, tgt: usize) -> Option<[f32; 2]> {
        let mut queue = VecDeque::new();
        let mut parent: HashMap<usize, usize> = HashMap::new();
        let mut depth: HashMap<usize, usize> = HashMap::new();

        queue.push_back(src);
        depth.insert(src, 0);

        while let Some(curr) = queue.pop_front() {
            let d = depth[&curr];
            if d >= 7 {
                continue;
            }
            if let Some(nbrs) = self.adj.get(&curr) {
                for &nxt in nbrs {
                    // Ignore the direct bond (src, tgt) on step 0
                    if curr == src && nxt == tgt {
                        continue;
                    }
                    if !depth.contains_key(&nxt) {
                        depth.insert(nxt, d + 1);
                        parent.insert(nxt, curr);
                        if nxt == tgt {
                            let mut sum = [0.0f32, 0.0f32];
                            let mut count = 0usize;
                            let mut walk = Some(tgt);
                            while let Some(aid) = walk {
                                if let Some(a) = self.get_atom(aid) {
                                    sum[0] += a.pos[0];
                                    sum[1] += a.pos[1];
                                    count += 1;
                                }
                                if aid == src {
                                    break;
                                }
                                walk = parent.get(&aid).copied();
                            }
                            if count >= 3 {
                                return Some([sum[0] / count as f32, sum[1] / count as f32]);
                            }
                            return None;
                        }
                        queue.push_back(nxt);
                    }
                }
            }
        }
        None
    }

    /// Resolve ChemDraw double bond layout (Centered vs Offset + per-end trim flags)
    pub fn compute_double_bond_layout(
        &self,
        bond: &Bond,
        src: &Atom,
        tgt: &Atom,
        x1: f32,
        y1: f32,
        x2: f32,
        y2: f32,
    ) -> DoubleBondLayout {
        let dx = x2 - x1;
        let dy = y2 - y1;
        let len = (dx * dx + dy * dy).sqrt().max(1e-4);
        let ux = dx / len;
        let uy = dy / len;
        let perp_x = -uy;
        let perp_y = ux;
        let deg_s = self.degree(src.id);
        let deg_t = self.degree(tgt.id);
        let trim_src = src.label_bbox.is_none() && deg_s > 1;
        let trim_tgt = tgt.label_bbox.is_none() && deg_t > 1;

        match bond.double_position.as_deref() {
            Some("Center") => return DoubleBondLayout::Centered,
            Some("Right") => {
                return DoubleBondLayout::Offset {
                    sign: -1.0,
                    trim_src,
                    trim_tgt,
                };
            }
            Some("Left") => {
                return DoubleBondLayout::Offset {
                    sign: 1.0,
                    trim_src,
                    trim_tgt,
                };
            }
            _ => {}
        }

        // 1. Ring double bond: offset inward toward smallest cycle centroid
        if let Some(cent) = self.smallest_ring_centroid(src.id, tgt.id) {
            let mx = (src.pos[0] + tgt.pos[0]) * 0.5;
            let my = (src.pos[1] + tgt.pos[1]) * 0.5;
            let dot = (cent[0] - mx) * perp_x + (cent[1] - my) * perp_y;
            let sign = if dot >= 0.0 { 1.0 } else { -1.0 };
            return DoubleBondLayout::Offset {
                sign,
                trim_src,
                trim_tgt,
            };
        }

        // 2. Acyclic double bonds: terminal =O/=S, diatomic, and linear cumulated bonds center
        if (deg_s == 1 && deg_t == 1)
            || (deg_s == 1 && matches!(src.element.as_str(), "O" | "S"))
            || (deg_t == 1 && matches!(tgt.element.as_str(), "O" | "S"))
        {
            return DoubleBondLayout::Centered;
        }

        // Check collinear neighbors (allene =C=, ketene, CO2) and net substituent side
        let mut dot_sum = 0.0f32;
        if let Some(nbrs) = self.adj.get(&src.id) {
            for &nid in nbrs {
                if nid == tgt.id {
                    continue;
                }
                if let Some(na) = self.get_atom(nid) {
                    let vx = na.pos[0] - src.pos[0];
                    let vy = na.pos[1] - src.pos[1];
                    let vl = (vx * vx + vy * vy).sqrt().max(1e-4);
                    if deg_s == 2 && ((vx / vl) * perp_x + (vy / vl) * perp_y).abs() < 0.2 {
                        return DoubleBondLayout::Centered;
                    }
                    dot_sum += (vx / vl) * perp_x + (vy / vl) * perp_y;
                }
            }
        }
        if let Some(nbrs) = self.adj.get(&tgt.id) {
            for &nid in nbrs {
                if nid == src.id {
                    continue;
                }
                if let Some(na) = self.get_atom(nid) {
                    let vx = na.pos[0] - tgt.pos[0];
                    let vy = na.pos[1] - tgt.pos[1];
                    let vl = (vx * vx + vy * vy).sqrt().max(1e-4);
                    if deg_t == 2 && ((vx / vl) * perp_x + (vy / vl) * perp_y).abs() < 0.2 {
                        return DoubleBondLayout::Centered;
                    }
                    dot_sum += (vx / vl) * perp_x + (vy / vl) * perp_y;
                }
            }
        }

        if dot_sum.abs() < 0.20 {
            DoubleBondLayout::Centered
        } else {
            DoubleBondLayout::Offset {
                sign: dot_sum.signum(),
                trim_src,
                trim_tgt,
            }
        }
    }
}
/// Fast path: split `[p1, p2]` around crossing bonds using precomputed `MolTopology` ($O(1)$ when absent).
pub fn split_segment_for_crossings_with_topo(
    p1: [f32; 2],
    p2: [f32; 2],
    bond: &Bond,
    topo: &MolTopology<'_>,
    half_gap: f32,
) -> Vec<([f32; 2], [f32; 2])> {
    if !topo.has_crossings {
        return vec![(p1, p2)];
    }
    let incoming = topo.incoming_crossings.get(&bond.cdxml_id);
    if bond.crossing_bond_ids.is_empty() && incoming.is_none() {
        return vec![(p1, p2)];
    }
    split_segment_for_crossings(p1, p2, bond, topo.mol, half_gap)
}

/// Split a single line segment `[p1, p2]` around any foreground crossing bonds
pub fn split_segment_for_crossings(
    p1: [f32; 2],
    p2: [f32; 2],
    bond: &Bond,
    mol: &Molecule,
    half_gap: f32,
) -> Vec<([f32; 2], [f32; 2])> {
    if bond.crossing_bond_ids.is_empty()
        && mol
            .bonds
            .iter()
            .all(|o| !o.crossing_bond_ids.contains(&bond.cdxml_id))
    {
        return vec![(p1, p2)];
    }

    let dx = p2[0] - p1[0];
    let dy = p2[1] - p1[1];
    let seg_len = (dx * dx + dy * dy).sqrt();
    if seg_len < 1e-3 {
        return vec![(p1, p2)];
    }

    let mut cut_intervals: Vec<(f32, f32)> = Vec::new();
    for other in &mol.bonds {
        if other.id == bond.id {
            continue;
        }
        let is_listed = (other.cdxml_id > 0 && bond.crossing_bond_ids.contains(&other.cdxml_id))
            || (bond.cdxml_id > 0 && other.crossing_bond_ids.contains(&bond.cdxml_id));
        if !is_listed {
            continue;
        }
        // Lower-Z bond yields to higher-Z foreground bond (tie-break by cdxml_id)
        let yields = (bond.z, bond.cdxml_id) < (other.z, other.cdxml_id);
        if !yields {
            continue;
        }

        let (Some(oa), Some(ob)) = (mol.get_atom(other.source), mol.get_atom(other.target)) else {
            continue;
        };
        if !oa.visible || !ob.visible {
            continue;
        }

        if let Some(t) = segment_intersection_t(p1, p2, oa.pos, ob.pos) {
            let gap_t = half_gap / seg_len;
            let t0 = (t - gap_t).clamp(0.0, 1.0);
            let t1 = (t + gap_t).clamp(0.0, 1.0);
            if t1 > t0 {
                cut_intervals.push((t0, t1));
            }
        }
    }

    if cut_intervals.is_empty() {
        return vec![(p1, p2)];
    }

    cut_intervals.sort_by(|a, b| a.0.total_cmp(&b.0));
    let mut out = Vec::new();
    let mut cur_t = 0.0f32;
    for (c0, c1) in cut_intervals {
        if c0 > cur_t + 1e-4 {
            out.push((
                [p1[0] + dx * cur_t, p1[1] + dy * cur_t],
                [p1[0] + dx * c0, p1[1] + dy * c0],
            ));
        }
        cur_t = cur_t.max(c1);
    }
    if cur_t < 1.0 - 1e-4 {
        out.push(([p1[0] + dx * cur_t, p1[1] + dy * cur_t], p2));
    }
    out
}

fn segment_intersection_t(a1: [f32; 2], a2: [f32; 2], b1: [f32; 2], b2: [f32; 2]) -> Option<f32> {
    let dax = a2[0] - a1[0];
    let day = a2[1] - a1[1];
    let dbx = b2[0] - b1[0];
    let dby = b2[1] - b1[1];
    let denom = dax * dby - day * dbx;
    if denom.abs() < 1e-5 {
        return None;
    }
    let rx = b1[0] - a1[0];
    let ry = b1[1] - a1[1];
    let t = (rx * dby - ry * dbx) / denom;
    let u = (rx * day - ry * dax) / denom;
    if (0.02..=0.98).contains(&t) && (0.0..=1.0).contains(&u) {
        Some(t)
    } else {
        None
    }
}
