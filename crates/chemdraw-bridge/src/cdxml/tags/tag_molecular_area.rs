//! Tag Handler for `<ColoredMolecularArea>`
//!
//! Parses highlighted ring/functional group shaded regions (`BasisObjects`, `bgcolor`),
//! reconstructing ordered cycle polygon vertices for under-bond filled polygon rendering.

use crate::cdxml::tree::XmlNode;
use crate::model::GraphicEntity;
use std::collections::HashMap;

/// Collect raw CDXML ID -> atom position and ID -> bond endpoint pairs across tree
pub fn index_topology_for_areas<'a>(
    node: &'a XmlNode<'a>,
    parent_offset: [f32; 2],
    atom_pos: &mut HashMap<usize, [f32; 2]>,
    bond_ends: &mut HashMap<usize, (usize, usize)>,
) {
    let mut offset = parent_offset;
    if let Some(bip) = node.attr("BoundsInParent") {
        let parts: Vec<f32> = bip
            .split_whitespace()
            .filter_map(|x| x.parse().ok())
            .collect();
        if parts.len() >= 2 {
            offset[0] += parts[0];
            offset[1] += parts[1];
        }
    }

    match node.tag {
        "n" => {
            if let (Some(id), Some(p_str)) = (
                node.attr("id").and_then(|s| s.parse::<usize>().ok()),
                node.attr("p"),
            ) {
                let parts: Vec<f32> = p_str
                    .split_whitespace()
                    .filter_map(|s| s.parse().ok())
                    .collect();
                if parts.len() >= 2 {
                    atom_pos.insert(id, [parts[0] + offset[0], parts[1] + offset[1]]);
                }
            }
            return; // Do not recurse into contracted exploded sub-atoms
        }
        "b" => {
            if let (Some(id), Some(b), Some(e)) = (
                node.attr("id").and_then(|s| s.parse::<usize>().ok()),
                node.attr("B").and_then(|s| s.parse::<usize>().ok()),
                node.attr("E").and_then(|s| s.parse::<usize>().ok()),
            ) {
                bond_ends.insert(id, (b, e));
            }
            return;
        }
        _ => {}
    }

    for child in &node.children {
        index_topology_for_areas(child, offset, atom_pos, bond_ends);
    }
}

/// Parse `<ColoredMolecularArea>` using indexed node/bond topology
pub fn parse_colored_molecular_area(
    node: &XmlNode,
    atom_pos: &HashMap<usize, [f32; 2]>,
    bond_ends: &HashMap<usize, (usize, usize)>,
    parent_z: usize,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let bgcolor_idx = node
        .attr("bgcolor")
        .or_else(|| node.attr("color"))
        .and_then(|s| s.parse::<usize>().ok());

    let basis_ids: Vec<usize> = node
        .attr("BasisObjects")
        .unwrap_or("")
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    if basis_ids.is_empty() {
        return;
    }

    let mut edges: Vec<(usize, usize)> = Vec::new();
    let mut loose_atoms: Vec<usize> = Vec::new();
    for id in basis_ids {
        if let Some(&edge) = bond_ends.get(&id) {
            edges.push(edge);
        } else if atom_pos.contains_key(&id) {
            loose_atoms.push(id);
        }
    }

    let mut ordered_coords: Vec<[f32; 2]> = Vec::new();
    if !edges.is_empty() {
        let mut used = vec![false; edges.len()];
        let mut curr = edges[0].1;
        if let Some(&p0) = atom_pos.get(&edges[0].0) {
            ordered_coords.push(p0);
        }
        if let Some(&p1) = atom_pos.get(&curr) {
            ordered_coords.push(p1);
        }
        used[0] = true;

        for _ in 1..edges.len() {
            let mut found_next = None;
            for (idx, &(u, v)) in edges.iter().enumerate() {
                if used[idx] {
                    continue;
                }
                if u == curr {
                    found_next = Some((idx, v));
                    break;
                } else if v == curr {
                    found_next = Some((idx, u));
                    break;
                }
            }
            if let Some((idx, next_atom)) = found_next {
                used[idx] = true;
                curr = next_atom;
                if let Some(&pt) = atom_pos.get(&curr) {
                    ordered_coords.push(pt);
                }
            } else {
                break;
            }
        }
    } else if loose_atoms.len() >= 3 {
        let mut pts: Vec<[f32; 2]> = loose_atoms
            .iter()
            .filter_map(|id| atom_pos.get(id).copied())
            .collect();
        let cx = pts.iter().map(|p| p[0]).sum::<f32>() / (pts.len() as f32);
        let cy = pts.iter().map(|p| p[1]).sum::<f32>() / (pts.len() as f32);
        pts.sort_by(|a, b| {
            let ang_a = (a[1] - cy).atan2(a[0] - cx);
            let ang_b = (b[1] - cy).atan2(b[0] - cx);
            ang_a
                .partial_cmp(&ang_b)
                .unwrap_or(std::cmp::Ordering::Equal)
        });
        ordered_coords = pts;
    }

    if ordered_coords.len() >= 3 {
        // Render molecular highlight underneath bonds & text in background graphics layer
        let z = node
            .attr("Z")
            .and_then(|s| s.parse::<usize>().ok())
            .unwrap_or(parent_z);
        graphics.push((
            z,
            GraphicEntity::Polygon {
                id: *next_id,
                points: ordered_coords,
                stroke_width: 0.0,
                filled: true,
                shaded: false,
                color_idx: bgcolor_idx,
            },
        ));
        *next_id += 1;
    }
}
