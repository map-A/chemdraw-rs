//! Tag Handler for `CrossingBonds` / `<crossingbond>`
//!
//! Parses crossing bond IDs on `<b>` elements and computes clean segment gaps
//! so stereochemically occluded lower-Z bonds break smoothly beneath foreground bonds.

use crate::model::{Bond, Molecule};

/// Parse whitespace-separated CDXML bond IDs from `CrossingBonds="..."`
pub fn parse_crossing_bonds(attr: Option<&str>) -> Vec<usize> {
    attr.unwrap_or("")
        .split_whitespace()
        .filter_map(|s| s.parse::<usize>().ok())
        .collect()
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
