//! Pure-Rust 2D Structure Clean-Up (SDG & Steric Minimizer)
//!
//! Clean-room Rust implementation matching the architecture of ChemDraw's
//! `CoreChemistry` SDG & `sketcherMinimizer::runGenerateCoordinates`:
//! 1. Connected-component partitioning & optional `selection_only` anchor constraints
//! 2. SSSR ring perception (`3..=24` members) and Ring System assembly
//!    (monocyclic, edge-fused polycyclic, vertex-spiro, and bridged ring systems)
//! 3. Hybridization-aware acyclic chain & substituent layout (`180°` linear `sp`,
//!    `90°` tetrahedral cross, `120°` trans-zigzag `sp2`/`sp3`, outward ring bisectors)
//! 4. Rotatable-bond `180°` flip search + damped harmonic stretch/bend/clash refinement
//! 5. Best-fit rigid alignment to non-degenerate input coordinates & multi-fragment packing

use crate::AlgoError;
use crate::model::{BondType, Molecule};
use chemdraw_xcdx::XcdxDocument;
use std::collections::{HashMap, HashSet, VecDeque};
use std::f64::consts::{FRAC_PI_2, PI, TAU};

/// CleanUp 2D options matching ChemDraw SDG & CoordGen parameters
#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct CleanUpOptions {
    /// Preferred standard bond length in screen points (default: 14.4 pt = ACS 1996)
    pub target_bond_length: f64,
    /// Whether to only clean up currently selected sub-fragments
    pub selection_only: bool,
    /// Atom IDs to constrain/cleanup if selection_only is true
    pub selected_atom_ids: Vec<usize>,
    /// Avoid steric collisions with existing unselected molecules
    pub avoid_clashes: bool,
}

impl Default for CleanUpOptions {
    fn default() -> Self {
        Self {
            target_bond_length: 14.4,
            selection_only: false,
            selected_atom_ids: Vec::new(),
            avoid_clashes: true,
        }
    }
}

/// Clean up an `XcdxDocument` in-place (touching ONLY selected fragments when `selection_only` is true,
/// or all fragments otherwise), returning the list of modified `fragment_id`s.
pub fn cleanup_xcdx_document(
    doc: &mut XcdxDocument,
    options: &CleanUpOptions,
) -> Result<Vec<usize>, AlgoError> {
    let sel_set: HashSet<usize> = options.selected_atom_ids.iter().copied().collect();
    let default_len = if options.target_bond_length > 1.0 {
        options.target_bond_length
    } else {
        doc.effective_bond_length() as f64
    };
    let mut dirty_fragments = Vec::new();

    for frag in &mut doc.topology.fragments {
        if options.selection_only
            && !sel_set.is_empty()
            && !frag.molecule.atoms.iter().any(|a| sel_set.contains(&a.id))
        {
            continue;
        }
        let local_opts = CleanUpOptions {
            target_bond_length: default_len,
            selection_only: options.selection_only,
            selected_atom_ids: options.selected_atom_ids.clone(),
            avoid_clashes: options.avoid_clashes,
        };
        cleanup_molecule_2d(&mut frag.molecule, &local_opts)?;
        for a in &mut frag.molecule.atoms {
            if let Some(bb) = a.label_bbox.as_mut() {
                let w = bb[2] - bb[0];
                let h = bb[3] - bb[1];
                bb[0] = a.pos[0] - w * 0.5;
                bb[1] = a.pos[1] - h * 0.5;
                bb[2] = a.pos[0] + w * 0.5;
                bb[3] = a.pos[1] + h * 0.5;
            }
            if a.label_pos.is_some() {
                a.label_pos = Some([a.pos[0] - 3.5, a.pos[1] + 3.6]);
            }
        }
        frag.recompute_bbox();
        dirty_fragments.push(frag.fragment_id);
    }

    if !dirty_fragments.is_empty() {
        doc.document.theme.document_bbox = None;
    }
    Ok(dirty_fragments)
}

#[derive(Clone, Copy, Debug)]
struct AdjEdge {
    to: usize,
    bond_idx: usize,
    order: u8,
}

#[derive(Clone, Debug)]
struct RingCycle {
    atoms: Vec<usize>,
    edges: HashSet<usize>,
}

/// Clean up 2D atomic coordinates of `mol` in place using pure-Rust SDG + steric minimization.
pub fn cleanup_molecule_2d(
    mol: &mut Molecule,
    options: &CleanUpOptions,
) -> Result<(), AlgoError> {
    let n = mol.atoms.len();
    if n <= 1 {
        return Ok(());
    }

    let target_len = if options.target_bond_length.is_finite() && options.target_bond_length > 1.0 {
        options.target_bond_length
    } else {
        14.4
    };

    let mut id_to_idx = HashMap::with_capacity(n);
    for (idx, atom) in mol.atoms.iter().enumerate() {
        id_to_idx.insert(atom.id, idx);
    }

    let mut adj: Vec<Vec<AdjEdge>> = vec![Vec::new(); n];
    let mut valid_bonds: Vec<(usize, usize, u8)> = Vec::with_capacity(mol.bonds.len());

    for bond in &mol.bonds {
        if let (Some(&u), Some(&v)) = (id_to_idx.get(&bond.source), id_to_idx.get(&bond.target)) {
            if u == v {
                continue;
            }
            if adj[u].iter().any(|e| e.to == v) {
                continue;
            }
            let b_idx = valid_bonds.len();
            let order = bond_order_code(bond.bond_type);
            valid_bonds.push((u, v, order));
            adj[u].push(AdjEdge {
                to: v,
                bond_idx: b_idx,
                order,
            });
            adj[v].push(AdjEdge {
                to: u,
                bond_idx: b_idx,
                order,
            });
        }
    }

    // Sort adjacency lists deterministically (heavy/higher-degree & higher-order bonds first).
    let atomic_nums: Vec<u8> = mol
        .atoms
        .iter()
        .map(|a| a.element_enum().atomic_number())
        .collect();
    for neighbors in &mut adj {
        neighbors.sort_by(|a, b| {
            b.order
                .cmp(&a.order)
                .then_with(|| atomic_nums[b.to].cmp(&atomic_nums[a.to]))
                .then_with(|| a.to.cmp(&b.to))
        });
    }

    let orig_coords: Vec<[f64; 2]> = mol
        .atoms
        .iter()
        .map(|a| [a.pos[0] as f64, a.pos[1] as f64])
        .collect();

    let selected_mask: Vec<bool> =
        if options.selection_only && !options.selected_atom_ids.is_empty() {
            let sel_set: HashSet<usize> = options.selected_atom_ids.iter().copied().collect();
            mol.atoms.iter().map(|a| sel_set.contains(&a.id)).collect()
        } else {
            vec![true; n]
        };

    if !selected_mask.iter().any(|&s| s) {
        return Ok(());
    }

    let mut final_coords = orig_coords.clone();
    let components = connected_components(n, &adj);
    let mut free_components: Vec<(Vec<usize>, [f64; 2], bool)> = Vec::new();

    for comp in components {
        let any_selected = comp.iter().any(|&u| selected_mask[u]);
        if !any_selected {
            continue;
        }
        let all_selected = comp.iter().all(|&u| selected_mask[u]);
        if all_selected {
            let had_valid_geom = has_non_degenerate_geometry(&comp, &orig_coords);
            let orig_center = centroid_of(&comp, &orig_coords);
            let comp_coords = layout_full_component(
                &comp,
                &adj,
                &valid_bonds,
                &orig_coords,
                had_valid_geom,
                target_len,
                options.avoid_clashes,
            );
            for (&u, &pos) in comp.iter().zip(comp_coords.iter()) {
                final_coords[u] = pos;
            }
            free_components.push((comp, orig_center, had_valid_geom));
        } else {
            layout_partial_selected_component(
                &comp,
                &selected_mask,
                &adj,
                &valid_bonds,
                &mut final_coords,
                target_len,
                options.avoid_clashes,
            );
        }
    }

    // Arrange multiple free components if they overlap (e.g., salts or zero-initialized fragments).
    if free_components.len() > 1 {
        arrange_multiple_components(
            &free_components,
            &selected_mask,
            &mut final_coords,
            target_len,
        );
    }

    for (idx, atom) in mol.atoms.iter_mut().enumerate() {
        if selected_mask[idx] {
            let x = if final_coords[idx][0].is_finite() {
                final_coords[idx][0] as f32
            } else {
                0.0
            };
            let y = if final_coords[idx][1].is_finite() {
                final_coords[idx][1] as f32
            } else {
                0.0
            };
            atom.pos = [x, y];
        }
    }

    Ok(())
}

fn bond_order_code(bt: BondType) -> u8 {
    match bt {
        BondType::Triple | BondType::Quadruple => 3,
        BondType::Double
        | BondType::DoubleEither
        | BondType::BoldDouble
        | BondType::DashedDouble
        | BondType::DoubleDashed
        | BondType::DoubleOrAromatic
        | BondType::Aromatic => 2,
        _ => 1,
    }
}

fn connected_components(n: usize, adj: &[Vec<AdjEdge>]) -> Vec<Vec<usize>> {
    let mut visited = vec![false; n];
    let mut comps = Vec::new();
    for start in 0..n {
        if visited[start] {
            continue;
        }
        let mut comp = Vec::new();
        let mut q = VecDeque::new();
        visited[start] = true;
        q.push_back(start);
        while let Some(u) = q.pop_front() {
            comp.push(u);
            for e in &adj[u] {
                if !visited[e.to] {
                    visited[e.to] = true;
                    q.push_back(e.to);
                }
            }
        }
        comps.push(comp);
    }
    comps
}

fn has_non_degenerate_geometry(comp: &[usize], coords: &[[f64; 2]]) -> bool {
    if comp.len() <= 1 {
        return true;
    }
    let mut min_x = f64::INFINITY;
    let mut max_x = f64::NEG_INFINITY;
    let mut min_y = f64::INFINITY;
    let mut max_y = f64::NEG_INFINITY;
    for &u in comp {
        let p = coords[u];
        min_x = min_x.min(p[0]);
        max_x = max_x.max(p[0]);
        min_y = min_y.min(p[1]);
        max_y = max_y.max(p[1]);
    }
    let span = (max_x - min_x).hypot(max_y - min_y);
    if !span.is_finite() || span < 1.0 {
        return false;
    }
    // Check that at least half the atom pairs aren't collapsed onto identical coordinates.
    let mut distinct = 0usize;
    let first = coords[comp[0]];
    for &u in &comp[1..] {
        if dist(first, coords[u]) > 0.5 {
            distinct += 1;
        }
    }
    distinct * 2 >= comp.len() - 1
}

fn centroid_of(atoms: &[usize], coords: &[[f64; 2]]) -> [f64; 2] {
    if atoms.is_empty() {
        return [0.0, 0.0];
    }
    let mut sx = 0.0;
    let mut sy = 0.0;
    for &u in atoms {
        sx += coords[u][0];
        sy += coords[u][1];
    }
    let inv = 1.0 / (atoms.len() as f64);
    [sx * inv, sy * inv]
}

fn dist(a: [f64; 2], b: [f64; 2]) -> f64 {
    (a[0] - b[0]).hypot(a[1] - b[1])
}

fn normalize_angle(mut a: f64) -> f64 {
    while a <= -PI {
        a += TAU;
    }
    while a > PI {
        a -= TAU;
    }
    a
}

fn is_linear_center(u: usize, adj: &[Vec<AdjEdge>]) -> bool {
    if adj[u].len() != 2 {
        return false;
    }
    let o1 = adj[u][0].order;
    let o2 = adj[u][1].order;
    // sp centers: -C#C-, -C#N, =C= (allene / ketene / CO2 / carbodiimide / azide)
    o1 >= 3 || o2 >= 3 || (o1 == 2 && o2 == 2)
}

/// Perceive Smallest Set of Smallest Rings (SSSR) within `comp` (`3..=24` members).
fn perceive_sssr(
    comp: &[usize],
    adj: &[Vec<AdjEdge>],
    valid_bonds: &[(usize, usize, u8)],
) -> Vec<RingCycle> {
    let comp_set: HashSet<usize> = comp.iter().copied().collect();
    let mut comp_bond_indices = Vec::new();
    let mut seen_bonds = HashSet::new();
    for &u in comp {
        for e in &adj[u] {
            if comp_set.contains(&e.to) && seen_bonds.insert(e.bond_idx) {
                comp_bond_indices.push(e.bond_idx);
            }
        }
    }

    let v_count = comp.len();
    let e_count = comp_bond_indices.len();
    if e_count < v_count {
        return Vec::new();
    }
    let cyclomatic = e_count - v_count + 1;
    if cyclomatic == 0 {
        return Vec::new();
    }

    let mut candidates: Vec<RingCycle> = Vec::new();
    let mut seen_edge_sets: HashSet<Vec<usize>> = HashSet::new();

    for &b_idx in &comp_bond_indices {
        let (src, dst, _) = valid_bonds[b_idx];
        if let Some(cycle) = shortest_cycle_across_edge(src, dst, b_idx, &comp_set, adj, 24) {
            let mut sorted_edges: Vec<usize> = cycle.edges.iter().copied().collect();
            sorted_edges.sort_unstable();
            if seen_edge_sets.insert(sorted_edges) {
                candidates.push(cycle);
            }
        }
    }

    candidates.sort_by_key(|a| a.atoms.len());

    // Select linearly independent ring basis (GF(2) row-echelon over bond indices).
    let bond_to_bit: HashMap<usize, usize> = comp_bond_indices
        .iter()
        .copied()
        .enumerate()
        .map(|(i, b)| (b, i))
        .collect();
    let word_len = e_count.div_ceil(64);
    let mut basis_rows: Vec<(usize, Vec<u64>)> = Vec::with_capacity(cyclomatic);
    let mut sssr = Vec::with_capacity(cyclomatic);

    for cycle in candidates {
        if sssr.len() >= cyclomatic {
            break;
        }
        let mut vec_bits = vec![0u64; word_len];
        for &b in &cycle.edges {
            if let Some(&bit) = bond_to_bit.get(&b) {
                vec_bits[bit / 64] |= 1u64 << (bit % 64);
            }
        }
        for (pivot, row) in &basis_rows {
            if (vec_bits[pivot / 64] & (1u64 << (pivot % 64))) != 0 {
                for (w, &rw) in vec_bits.iter_mut().zip(row.iter()) {
                    *w ^= rw;
                }
            }
        }
        if let Some(new_pivot) = first_set_bit(&vec_bits) {
            basis_rows.push((new_pivot, vec_bits));
            basis_rows.sort_by_key(|(p, _)| *p);
            sssr.push(cycle);
        }
    }

    sssr
}

fn first_set_bit(words: &[u64]) -> Option<usize> {
    for (wi, &w) in words.iter().enumerate() {
        if w != 0 {
            return Some(wi * 64 + w.trailing_zeros() as usize);
        }
    }
    None
}

fn shortest_cycle_across_edge(
    src: usize,
    dst: usize,
    excluded_bond: usize,
    allowed_atoms: &HashSet<usize>,
    adj: &[Vec<AdjEdge>],
    max_ring_size: usize,
) -> Option<RingCycle> {
    let mut prev: HashMap<usize, (usize, usize)> = HashMap::new();
    let mut depth: HashMap<usize, usize> = HashMap::new();
    let mut q = VecDeque::new();
    depth.insert(src, 1);
    q.push_back(src);

    while let Some(u) = q.pop_front() {
        let d = *depth.get(&u).unwrap_or(&1);
        if d >= max_ring_size {
            continue;
        }
        for e in &adj[u] {
            if e.bond_idx == excluded_bond || !allowed_atoms.contains(&e.to) {
                continue;
            }
            if e.to == dst {
                let mut atoms = Vec::with_capacity(d + 1);
                let mut edges = HashSet::with_capacity(d + 1);
                edges.insert(excluded_bond);
                edges.insert(e.bond_idx);
                atoms.push(dst);
                let mut cur = u;
                atoms.push(cur);
                while cur != src {
                    if let Some(&(p, pb)) = prev.get(&cur) {
                        edges.insert(pb);
                        cur = p;
                        atoms.push(cur);
                    } else {
                        break;
                    }
                }
                if atoms.len() >= 3 {
                    return Some(RingCycle { atoms, edges });
                }
            }
            if let std::collections::hash_map::Entry::Vacant(vac) = depth.entry(e.to) {
                vac.insert(d + 1);
                prev.insert(e.to, (u, e.bond_idx));
                q.push_back(e.to);
            }
        }
    }
    None
}

/// Group rings that share at least one atom into connected Ring Systems.
fn group_ring_systems(rings: &[RingCycle]) -> Vec<Vec<usize>> {
    let r_len = rings.len();
    if r_len == 0 {
        return Vec::new();
    }
    let atom_sets: Vec<HashSet<usize>> = rings
        .iter()
        .map(|r| r.atoms.iter().copied().collect())
        .collect();
    let mut visited = vec![false; r_len];
    let mut systems = Vec::new();

    for i in 0..r_len {
        if visited[i] {
            continue;
        }
        let mut sys = Vec::new();
        let mut q = VecDeque::new();
        visited[i] = true;
        q.push_back(i);
        while let Some(ri) = q.pop_front() {
            sys.push(ri);
            for rj in 0..r_len {
                if !visited[rj] && !atom_sets[ri].is_disjoint(&atom_sets[rj]) {
                    visited[rj] = true;
                    q.push_back(rj);
                }
            }
        }
        // Prefer 6-membered rings first as primary template anchor, then 5-membered, then larger.
        sys.sort_by_key(|&idx| ring_priority(rings[idx].atoms.len()));
        systems.push(sys);
    }
    systems
}

fn ring_priority(len: usize) -> usize {
    match len {
        6 => 0,
        5 => 1,
        7 => 2,
        8 => 3,
        4 => 4,
        3 => 5,
        _ => 6 + len,
    }
}

fn layout_full_component(
    comp: &[usize],
    adj: &[Vec<AdjEdge>],
    valid_bonds: &[(usize, usize, u8)],
    orig_coords: &[[f64; 2]],
    had_valid_geom: bool,
    target_len: f64,
    avoid_clashes: bool,
) -> Vec<[f64; 2]> {
    let n_total = adj.len();
    let mut coords = vec![[0.0, 0.0]; n_total];
    let mut placed = vec![false; n_total];
    let comp_set: HashSet<usize> = comp.iter().copied().collect();

    let sssr = perceive_sssr(comp, adj, valid_bonds);
    let ring_systems = group_ring_systems(&sssr);

    let mut atom_ring_membership = vec![false; n_total];
    let mut bond_in_ring = HashSet::new();
    for r in &sssr {
        for &a in &r.atoms {
            atom_ring_membership[a] = true;
        }
        for &b in &r.edges {
            bond_in_ring.insert(b);
        }
    }

    let mut ring_sys_by_atom: HashMap<usize, usize> = HashMap::new();
    for (sys_idx, sys) in ring_systems.iter().enumerate() {
        for &ri in sys {
            for &a in &sssr[ri].atoms {
                ring_sys_by_atom.entry(a).or_insert(sys_idx);
            }
        }
    }

    // Seed with the primary ring system if cyclic, or central chain root if acyclic.
    if let Some(first_sys) = ring_systems.first() {
        place_ring_system(
            first_sys,
            &sssr,
            adj,
            target_len,
            [0.0, 0.0],
            None,
            &mut coords,
            &mut placed,
        );
    } else {
        let root = choose_acyclic_root(comp, adj);
        coords[root] = [0.0, 0.0];
        placed[root] = true;
    }

    // BFS expansion across remaining acyclic substituents and secondary ring systems.
    expand_from_placed(
        &comp_set,
        &sssr,
        &ring_systems,
        &ring_sys_by_atom,
        &atom_ring_membership,
        adj,
        target_len,
        &mut coords,
        &mut placed,
    );

    if avoid_clashes && comp.len() >= 4 {
        let pinned = vec![false; n_total];
        resolve_rotatable_bond_clashes(
            comp,
            &comp_set,
            &bond_in_ring,
            adj,
            target_len,
            &mut coords,
        );
        relax_component_geometry(
            comp,
            &comp_set,
            &sssr,
            &pinned,
            adj,
            target_len,
            &mut coords,
        );
    }

    // Align to original centroid & orientation if input had meaningful 2D coordinates;
    // otherwise orient canonically (horizontal principal axis) centered at original centroid.
    let orig_center = centroid_of(comp, orig_coords);
    if had_valid_geom {
        align_to_reference_orientation(comp, orig_coords, orig_center, &mut coords);
    } else {
        let cur_center = centroid_of(comp, &coords);
        for &u in comp {
            coords[u][0] += orig_center[0] - cur_center[0];
            coords[u][1] += orig_center[1] - cur_center[1];
        }
    }

    comp.iter().map(|&u| coords[u]).collect()
}

fn choose_acyclic_root(comp: &[usize], adj: &[Vec<AdjEdge>]) -> usize {
    // Pick terminal atom of longest chain so standard alkane chains lay out cleanly at +/-30 deg horizontal!
    if comp.len() <= 2 {
        return comp[0];
    }
    let comp_set: HashSet<usize> = comp.iter().copied().collect();
    let far1 = farthest_node(comp[0], &comp_set, adj);
    farthest_node(far1, &comp_set, adj)
}

fn farthest_node(start: usize, allowed: &HashSet<usize>, adj: &[Vec<AdjEdge>]) -> usize {
    let mut visited = HashSet::new();
    let mut q = VecDeque::new();
    visited.insert(start);
    q.push_back(start);
    let mut last = start;
    while let Some(u) = q.pop_front() {
        last = u;
        for e in &adj[u] {
            if allowed.contains(&e.to) && visited.insert(e.to) {
                q.push_back(e.to);
            }
        }
    }
    last
}

/// Place a connected Ring System (monocycle, fused, spiro, or bridged).
#[allow(clippy::too_many_arguments)]
fn place_ring_system(
    sys_ring_indices: &[usize],
    sssr: &[RingCycle],
    adj: &[Vec<AdjEdge>],
    bond_len: f64,
    origin: [f64; 2],
    anchor_constraint: Option<(usize, [f64; 2], f64)>, // (ring_atom, target_pos, outward_dir)
    coords: &mut [[f64; 2]],
    placed: &mut [bool],
) {
    if sys_ring_indices.is_empty() {
        return;
    }
    let mut sys_atoms_all = Vec::new();
    let mut sys_atom_set = HashSet::new();
    let mut local_placed_rings = vec![false; sys_ring_indices.len()];

    // 1. Place primary ring as regular polygon at (0, 0).
    let r0 = &sssr[sys_ring_indices[0]];
    place_regular_polygon(&r0.atoms, [0.0, 0.0], bond_len, coords, placed);
    for &a in &r0.atoms {
        if sys_atom_set.insert(a) {
            sys_atoms_all.push(a);
        }
    }
    local_placed_rings[0] = true;

    // 2. Iteratively attach remaining rings: prefer edge-fused (2 shared placed atoms),
    // then bridged (>=3 shared placed atoms), then spiro (1 shared placed atom).
    loop {
        let mut best_next: Option<(usize, usize)> = None; // (pos_in_sys, shared_count_score)
        for (idx_in_sys, &ri) in sys_ring_indices.iter().enumerate() {
            if local_placed_rings[idx_in_sys] {
                continue;
            }
            let shared_placed = sssr[ri].atoms.iter().filter(|&&a| placed[a]).count();
            if shared_placed > 0 {
                // Score: 2 shared (clean fused bond) > >=3 shared (bridged) > 1 shared (spiro)
                let score = match shared_placed {
                    2 => 100,
                    n if n >= 3 => 50 + n,
                    1 => 10,
                    _ => 0,
                };
                if best_next.is_none_or(|(_, bs)| score > bs) {
                    best_next = Some((idx_in_sys, score));
                }
            }
        }

        let Some((next_pos, _)) = best_next else {
            break;
        };
        local_placed_rings[next_pos] = true;
        let ring = &sssr[sys_ring_indices[next_pos]];
        let shared: Vec<usize> = ring.atoms.iter().copied().filter(|&a| placed[a]).collect();

        if shared.len() == 2 && are_adjacent_in_cycle(&ring.atoms, shared[0], shared[1]) {
            place_fused_ring(
                &ring.atoms,
                shared[0],
                shared[1],
                &sys_atoms_all,
                bond_len,
                coords,
                placed,
            );
        } else if shared.len() == 1 {
            place_spiro_ring(&ring.atoms, shared[0], adj, bond_len, coords, placed);
        } else {
            place_bridged_ring(&ring.atoms, &sys_atoms_all, bond_len, coords, placed);
        }

        for &a in &ring.atoms {
            if sys_atom_set.insert(a) {
                sys_atoms_all.push(a);
            }
        }
    }

    // If any bridged rings (>=3 shared atoms) existed, run a quick local ring-system spring polish.
    if sys_ring_indices.len() > 1 {
        let local_rings: Vec<RingCycle> =
            sys_ring_indices.iter().map(|&i| sssr[i].clone()).collect();
        let has_bridged = local_rings.iter().any(|r| {
            // Check if any atom in ring has >=3 ring neighbors inside this system.
            r.atoms.iter().any(|&u| {
                adj[u]
                    .iter()
                    .filter(|e| sys_atom_set.contains(&e.to))
                    .count()
                    >= 3
            })
        });
        // Only relax non-planar bridged cages (when rings share >=3 atoms); pure fused/spiro keep exact polygon angles!
        let shares_three = {
            let mut found = false;
            for i in 0..local_rings.len() {
                for j in (i + 1)..local_rings.len() {
                    let s_i: HashSet<usize> = local_rings[i].atoms.iter().copied().collect();
                    let overlap = local_rings[j]
                        .atoms
                        .iter()
                        .filter(|a| s_i.contains(a))
                        .count();
                    if overlap >= 3 {
                        found = true;
                        break;
                    }
                }
            }
            found
        };
        if has_bridged && shares_three {
            let pinned = vec![false; adj.len()];
            relax_component_geometry(
                &sys_atoms_all,
                &sys_atom_set,
                &local_rings,
                &pinned,
                adj,
                bond_len,
                coords,
            );
        }
    }

    // 3. Apply anchor constraint (if attached to an already-placed chain atom) or translate to `origin`.
    if let Some((anchor_atom, target_pos, desired_outward_angle)) = anchor_constraint {
        let cur_anchor = coords[anchor_atom];
        // Compute current outward bisector of ring bonds at `anchor_atom`, so the ring points away from incoming bond!
        let ring_nbrs: Vec<[f64; 2]> = adj[anchor_atom]
            .iter()
            .filter(|e| sys_atom_set.contains(&e.to))
            .map(|e| coords[e.to])
            .collect();
        let cur_ring_interior_dir = if !ring_nbrs.is_empty() {
            let mut vx = 0.0;
            let mut vy = 0.0;
            for np in ring_nbrs {
                vx += np[0] - cur_anchor[0];
                vy += np[1] - cur_anchor[1];
            }
            if vx.hypot(vy) > 1e-6 {
                vy.atan2(vx)
            } else {
                let c = centroid_of(&sys_atoms_all, coords);
                (c[1] - cur_anchor[1]).atan2(c[0] - cur_anchor[0])
            }
        } else {
            0.0
        };
        let rot = desired_outward_angle - cur_ring_interior_dir;
        let (sin_r, cos_r) = rot.sin_cos();
        for &a in &sys_atoms_all {
            let dx = coords[a][0] - cur_anchor[0];
            let dy = coords[a][1] - cur_anchor[1];
            coords[a] = [
                target_pos[0] + dx * cos_r - dy * sin_r,
                target_pos[1] + dx * sin_r + dy * cos_r,
            ];
        }
    } else {
        let cur_center = centroid_of(&sys_atoms_all, coords);
        for &a in &sys_atoms_all {
            coords[a][0] += origin[0] - cur_center[0];
            coords[a][1] += origin[1] - cur_center[1];
        }
    }
}

fn place_regular_polygon(
    atoms: &[usize],
    center: [f64; 2],
    bond_len: f64,
    coords: &mut [[f64; 2]],
    placed: &mut [bool],
) {
    let n = atoms.len();
    let step = TAU / (n as f64);
    let radius = bond_len / (2.0 * (PI / (n as f64)).sin());
    // ChemDraw standard: even rings (6, 4, 8) have vertical left/right bonds; odd rings have top apex (-PI/2).
    let start_angle = if n.is_multiple_of(2) {
        -FRAC_PI_2 + step * 0.5
    } else {
        -FRAC_PI_2
    };
    for (i, &a) in atoms.iter().enumerate() {
        let theta = start_angle + (i as f64) * step;
        coords[a] = [
            center[0] + radius * theta.cos(),
            center[1] + radius * theta.sin(),
        ];
        placed[a] = true;
    }
}

fn are_adjacent_in_cycle(cycle: &[usize], u: usize, v: usize) -> bool {
    let n = cycle.len();
    for i in 0..n {
        let a = cycle[i];
        let b = cycle[(i + 1) % n];
        if (a == u && b == v) || (a == v && b == u) {
            return true;
        }
    }
    false
}

fn place_fused_ring(
    cycle: &[usize],
    u: usize,
    v: usize,
    placed_sys_atoms: &[usize],
    bond_len: f64,
    coords: &mut [[f64; 2]],
    placed: &mut [bool],
) {
    let n = cycle.len();
    // Order `ordered` as `[u, v, w2, ..., w_{n-1}]` around `cycle`.
    let Some(pos_u) = cycle.iter().position(|&x| x == u) else {
        return;
    };
    let next_is_v = cycle[(pos_u + 1) % n] == v;
    let mut ordered = Vec::with_capacity(n);
    for step in 0..n {
        let idx = if next_is_v {
            (pos_u + step) % n
        } else {
            (pos_u + n - step) % n
        };
        ordered.push(cycle[idx]);
    }

    let pu = coords[u];
    let pv = coords[v];
    let mid = [(pu[0] + pv[0]) * 0.5, (pu[1] + pv[1]) * 0.5];
    let chord_dx = pv[0] - pu[0];
    let chord_dy = pv[1] - pu[1];
    let chord_len = chord_dx.hypot(chord_dy).max(1e-6);
    let ux = chord_dx / chord_len;
    let uy = chord_dy / chord_len;

    // Two unit normals to shared bond `(u, v)`; pick the one pointing AWAY from already-placed parent ring atoms.
    let n1 = [-uy, ux];
    let n2 = [uy, -ux];
    let parent_centroid = centroid_of(placed_sys_atoms, coords);
    let to_parent = [parent_centroid[0] - mid[0], parent_centroid[1] - mid[1]];
    let outward = if n1[0] * to_parent[0] + n1[1] * to_parent[1]
        <= n2[0] * to_parent[0] + n2[1] * to_parent[1]
    {
        n1
    } else {
        n2
    };

    let radius = bond_len / (2.0 * (PI / (n as f64)).sin());
    let apothem = radius * (PI / (n as f64)).cos();
    let center = [mid[0] + outward[0] * apothem, mid[1] + outward[1] * apothem];

    let ang_u = (pu[1] - center[1]).atan2(pu[0] - center[0]);
    let ang_v = (pv[1] - center[1]).atan2(pv[0] - center[0]);
    let step_dir = if normalize_angle(ang_v - ang_u) >= 0.0 {
        1.0
    } else {
        -1.0
    };
    let step_angle = step_dir * (TAU / (n as f64));

    for (k, &atom_idx) in ordered.iter().enumerate().skip(2) {
        if !placed[atom_idx] {
            let theta = ang_u + (k as f64) * step_angle;
            coords[atom_idx] = [
                center[0] + radius * theta.cos(),
                center[1] + radius * theta.sin(),
            ];
            placed[atom_idx] = true;
        }
    }
}

fn place_spiro_ring(
    cycle: &[usize],
    spiro_atom: usize,
    adj: &[Vec<AdjEdge>],
    bond_len: f64,
    coords: &mut [[f64; 2]],
    placed: &mut [bool],
) {
    let n = cycle.len();
    let Some(pos_s) = cycle.iter().position(|&x| x == spiro_atom) else {
        return;
    };
    let ps = coords[spiro_atom];

    // Outward direction = opposite of average vector to already-placed neighbors of `spiro_atom`.
    let mut vx = 0.0;
    let mut vy = 0.0;
    for e in &adj[spiro_atom] {
        if placed[e.to] {
            vx += coords[e.to][0] - ps[0];
            vy += coords[e.to][1] - ps[1];
        }
    }
    let outward_angle = if vx.hypot(vy) > 1e-6 {
        (-vy).atan2(-vx)
    } else {
        0.0
    };

    let radius = bond_len / (2.0 * (PI / (n as f64)).sin());
    let center = [
        ps[0] + radius * outward_angle.cos(),
        ps[1] + radius * outward_angle.sin(),
    ];
    let ang_s = (ps[1] - center[1]).atan2(ps[0] - center[0]);
    let step = TAU / (n as f64);

    for offset in 1..n {
        let a = cycle[(pos_s + offset) % n];
        if !placed[a] {
            let theta = ang_s + (offset as f64) * step;
            coords[a] = [
                center[0] + radius * theta.cos(),
                center[1] + radius * theta.sin(),
            ];
            placed[a] = true;
        }
    }
}

fn place_bridged_ring(
    cycle: &[usize],
    placed_sys_atoms: &[usize],
    bond_len: f64,
    coords: &mut [[f64; 2]],
    placed: &mut [bool],
) {
    let n = cycle.len();
    // Walk around `cycle` and interpolate any contiguous run of unplaced bridge atoms between placed bridgeheads.
    let Some(first_placed) = cycle.iter().position(|&a| placed[a]) else {
        return;
    };
    let sys_center = centroid_of(placed_sys_atoms, coords);
    let mut i = 0;
    while i < n {
        let idx = (first_placed + i) % n;
        if placed[cycle[idx]] {
            i += 1;
            continue;
        }
        let start_bh = cycle[(first_placed + i + n - 1) % n];
        let mut unplaced_run = Vec::new();
        while i < n && !placed[cycle[(first_placed + i) % n]] {
            unplaced_run.push(cycle[(first_placed + i) % n]);
            i += 1;
        }
        let end_bh = cycle[(first_placed + i) % n];
        let p_start = coords[start_bh];
        let p_end = coords[end_bh];
        let mid = [(p_start[0] + p_end[0]) * 0.5, (p_start[1] + p_end[1]) * 0.5];
        let dx = p_end[0] - p_start[0];
        let dy = p_end[1] - p_start[1];
        let len = dx.hypot(dy).max(1e-6);
        let n1 = [-dy / len, dx / len];
        let n2 = [dy / len, -dx / len];
        // Arch slightly toward or offset from center so bridged atoms don't lie collinearly on existing bonds.
        let to_c = [mid[0] - sys_center[0], mid[1] - sys_center[1]];
        let arch_dir = if n1[0] * to_c[0] + n1[1] * to_c[1] >= 0.0 {
            n1
        } else {
            n2
        };
        let k_len = unplaced_run.len();
        let arch_height = bond_len * 0.65;
        for (j, &bridge_atom) in unplaced_run.iter().enumerate() {
            let t = ((j + 1) as f64) / ((k_len + 1) as f64);
            let hump = (PI * t).sin() * arch_height;
            coords[bridge_atom] = [
                p_start[0] + dx * t + arch_dir[0] * hump,
                p_start[1] + dy * t + arch_dir[1] * hump,
            ];
            placed[bridge_atom] = true;
        }
    }
}

/// BFS outward placement of acyclic chains, substituents, and secondary ring systems.
#[allow(clippy::too_many_arguments)]
fn expand_from_placed(
    comp_set: &HashSet<usize>,
    sssr: &[RingCycle],
    ring_systems: &[Vec<usize>],
    ring_sys_by_atom: &HashMap<usize, usize>,
    atom_ring_membership: &[bool],
    adj: &[Vec<AdjEdge>],
    bond_len: f64,
    coords: &mut [[f64; 2]],
    placed: &mut [bool],
) {
    // Track incoming parent and zigzag turn sign (+1 or -1) for smooth 120° trans chains.
    let n = adj.len();
    let mut parent_of: Vec<Option<usize>> = vec![None; n];
    let mut chain_turn_sign: Vec<f64> = vec![1.0; n];

    let mut q = VecDeque::new();
    for &u in comp_set {
        if placed[u] {
            q.push_back(u);
        }
    }

    // Precompute subtree sizes for acyclic longest-chain priority.
    let subtree_weight = compute_acyclic_reach(comp_set, adj);

    while let Some(u) = q.pop_front() {
        let mut unplaced_nbrs: Vec<AdjEdge> = adj[u]
            .iter()
            .copied()
            .filter(|e| comp_set.contains(&e.to) && !placed[e.to])
            .collect();
        if unplaced_nbrs.is_empty() {
            continue;
        }

        // Sort so longest/heaviest substituent gets the primary trans continuation slot!
        unplaced_nbrs.sort_by(|a, b| {
            b.order
                .cmp(&a.order)
                .then_with(|| subtree_weight[b.to].cmp(&subtree_weight[a.to]))
                .then_with(|| a.to.cmp(&b.to))
        });

        let placed_nbrs: Vec<usize> = adj[u]
            .iter()
            .map(|e| e.to)
            .filter(|&v| comp_set.contains(&v) && placed[v])
            .collect();

        let target_angles = compute_outgoing_angles(
            u,
            &placed_nbrs,
            unplaced_nbrs.len(),
            atom_ring_membership[u],
            parent_of[u],
            chain_turn_sign[u],
            adj,
            coords,
        );

        for (slot_idx, edge) in unplaced_nbrs.iter().enumerate() {
            let v = edge.to;
            if placed[v] {
                continue;
            }
            let theta = target_angles[slot_idx];
            let target_pos = [
                coords[u][0] + bond_len * theta.cos(),
                coords[u][1] + bond_len * theta.sin(),
            ];

            if let Some(&sys_idx) = ring_sys_by_atom.get(&v) {
                let sys = &ring_systems[sys_idx];
                place_ring_system(
                    sys,
                    sssr,
                    adj,
                    bond_len,
                    target_pos,
                    Some((v, target_pos, theta)),
                    coords,
                    placed,
                );
                parent_of[v] = Some(u);
                for &ri in sys {
                    for &ra in &sssr[ri].atoms {
                        if placed[ra] {
                            q.push_back(ra);
                        }
                    }
                }
            } else {
                coords[v] = target_pos;
                placed[v] = true;
                parent_of[v] = Some(u);
                // Alternate zigzag sign along the main chain (`slot_idx == 0`).
                chain_turn_sign[v] = if slot_idx == 0 {
                    -chain_turn_sign[u]
                } else {
                    1.0
                };
                q.push_back(v);
            }
        }
    }
}

fn compute_acyclic_reach(comp_set: &HashSet<usize>, adj: &[Vec<AdjEdge>]) -> Vec<usize> {
    let mut weights = vec![1usize; adj.len()];
    for &u in comp_set {
        // Depth-limited 6-hop neighborhood count as fast topological bulkiness proxy.
        let mut seen = HashSet::new();
        let mut q = VecDeque::new();
        seen.insert(u);
        q.push_back((u, 0usize));
        while let Some((cur, d)) = q.pop_front() {
            if d >= 6 {
                continue;
            }
            for e in &adj[cur] {
                if comp_set.contains(&e.to) && seen.insert(e.to) {
                    q.push_back((e.to, d + 1));
                }
            }
        }
        weights[u] = seen.len();
    }
    weights
}

#[allow(clippy::too_many_arguments)]
fn compute_outgoing_angles(
    u: usize,
    placed_nbrs: &[usize],
    unplaced_count: usize,
    is_ring_atom: bool,
    parent: Option<usize>,
    turn_sign: f64,
    adj: &[Vec<AdjEdge>],
    coords: &[[f64; 2]],
) -> Vec<f64> {
    let pu = coords[u];

    // Case A: Root atom (`placed_nbrs.is_empty()`).
    if placed_nbrs.is_empty() {
        return match unplaced_count {
            1 => vec![PI / 6.0], // +30° standard ACS alkane start
            2 => {
                if is_linear_center(u, adj) {
                    vec![0.0, PI]
                } else {
                    vec![PI / 6.0, 5.0 * PI / 6.0]
                }
            }
            3 => vec![-FRAC_PI_2, PI / 6.0, 5.0 * PI / 6.0],
            4 => vec![0.0, FRAC_PI_2, PI, -FRAC_PI_2],
            k => (0..k).map(|i| (i as f64) * TAU / (k as f64)).collect(),
        };
    }

    // Case B: Ring atom with already-placed ring neighbors -> sprout outward along bisector!
    if is_ring_atom && placed_nbrs.len() >= 2 {
        let mut vx = 0.0;
        let mut vy = 0.0;
        for &nb in placed_nbrs {
            let dx = coords[nb][0] - pu[0];
            let dy = coords[nb][1] - pu[1];
            let len = dx.hypot(dy).max(1e-6);
            vx += dx / len;
            vy += dy / len;
        }
        let outward = if vx.hypot(vy) > 1e-5 {
            (-vy).atan2(-vx)
        } else {
            let ang0 = (coords[placed_nbrs[0]][1] - pu[1]).atan2(coords[placed_nbrs[0]][0] - pu[0]);
            ang0 + FRAC_PI_2
        };

        return if unplaced_count == 1 {
            vec![outward]
        } else if unplaced_count == 2 {
            let spread = PI / 6.0; // +/-30° (60° geminal angle outside ring, matching ChemDraw)
            vec![outward - spread, outward + spread]
        } else {
            (0..unplaced_count)
                .map(|i| {
                    let offset = ((i as f64) - ((unplaced_count - 1) as f64) * 0.5) * (PI / 4.0);
                    outward + offset
                })
                .collect()
        };
    }

    // Case C: Single placed neighbor (typical chain growth!).
    if placed_nbrs.len() == 1 {
        let p_in = coords[placed_nbrs[0]];
        // `forward` points along `p_in -> u` (`180°` away from bond back to `p_in`).
        let forward = (pu[1] - p_in[1]).atan2(pu[0] - p_in[0]);

        if unplaced_count == 1 {
            if is_linear_center(u, adj) {
                return vec![forward];
            }
            // Choose trans-zigzag (+60° or -60° from `forward`, i.e., 120° C-C-C bond angle!).
            let sign = if let Some(par) = parent {
                // If `par` itself has a grandparent, pick exact trans continuation opposite grandparent!
                let gp_opt = adj[par]
                    .iter()
                    .map(|e| e.to)
                    .find(|&w| w != u && dist(coords[w], coords[par]) > 1e-4);
                if let Some(gp) = gp_opt {
                    let v1 = [pu[0] - coords[par][0], pu[1] - coords[par][1]];
                    let v0 = [
                        coords[par][0] - coords[gp][0],
                        coords[par][1] - coords[gp][1],
                    ];
                    let cross = v0[0] * v1[1] - v0[1] * v1[0];
                    if cross.abs() > 1e-4 {
                        if cross > 0.0 { -1.0 } else { 1.0 }
                    } else {
                        turn_sign
                    }
                } else {
                    turn_sign
                }
            } else {
                turn_sign
            };
            return vec![forward + sign * (PI / 3.0)];
        }

        if unplaced_count == 2 {
            // Trigonal / branched center (e.g. -C(=O)OH, -NO2, isopropyl): symmetric +/-60° from forward (= 120° angles).
            return vec![
                forward + turn_sign * (PI / 3.0),
                forward - turn_sign * (PI / 3.0),
            ];
        }

        if unplaced_count == 3 {
            // Tetrahedral 4-valent center (-SO2-R, -PO3, t-Bu): forward (trans/continuation) + +/-90° cross!
            return vec![forward, forward + FRAC_PI_2, forward - FRAC_PI_2];
        }
    }

    // Case D: Fallback — distribute into largest angular gap among already-placed neighbors.
    let mut existing: Vec<f64> = placed_nbrs
        .iter()
        .map(|&nb| normalize_angle((coords[nb][1] - pu[1]).atan2(coords[nb][0] - pu[0])))
        .collect();
    existing.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));

    let mut best_gap = -1.0;
    let mut best_start = 0.0;
    for i in 0..existing.len() {
        let a1 = existing[i];
        let a2 = if i + 1 < existing.len() {
            existing[i + 1]
        } else {
            existing[0] + TAU
        };
        let gap = a2 - a1;
        if gap > best_gap {
            best_gap = gap;
            best_start = a1;
        }
    }
    let step = best_gap / ((unplaced_count + 1) as f64);
    (1..=unplaced_count)
        .map(|k| normalize_angle(best_start + (k as f64) * step))
        .collect()
}

/// Flip rotatable acyclic single bonds by 180° when doing so relieves non-bonded steric clashes.
fn resolve_rotatable_bond_clashes(
    comp: &[usize],
    comp_set: &HashSet<usize>,
    bond_in_ring: &HashSet<usize>,
    adj: &[Vec<AdjEdge>],
    bond_len: f64,
    coords: &mut [[f64; 2]],
) {
    let mut rotatable: Vec<(usize, usize)> = Vec::new();
    let mut seen = HashSet::new();
    for &u in comp {
        if adj[u].len() < 2 || is_linear_center(u, adj) {
            continue;
        }
        for e in &adj[u] {
            let v = e.to;
            if !comp_set.contains(&v)
                || e.order != 1
                || bond_in_ring.contains(&e.bond_idx)
                || adj[v].len() < 2
                || is_linear_center(v, adj)
            {
                continue;
            }
            if seen.insert(e.bond_idx) {
                rotatable.push((u, v));
            }
        }
    }

    if rotatable.is_empty() {
        return;
    }

    let clash_cutoff = bond_len * 0.82;
    let bonded_pairs: HashSet<(usize, usize)> = {
        let mut s = HashSet::new();
        for &u in comp {
            for e in &adj[u] {
                s.insert((u.min(e.to), u.max(e.to)));
            }
        }
        s
    };

    for _pass in 0..2 {
        let mut improved = false;
        for &(u, v) in &rotatable {
            let cur_score = steric_clash_energy(comp, &bonded_pairs, clash_cutoff, coords);
            if cur_score <= 1e-6 {
                return;
            }
            let sub = collect_side_of_cut_edge(v, u, comp_set, adj);
            if sub.is_empty() || sub.contains(&u) {
                continue;
            }
            let sub_to_flip = if sub.len() * 2 <= comp.len() {
                sub
            } else {
                collect_side_of_cut_edge(u, v, comp_set, adj)
            };
            reflect_atoms_across_line(&sub_to_flip, coords[u], coords[v], coords);
            let flipped_score = steric_clash_energy(comp, &bonded_pairs, clash_cutoff, coords);
            if flipped_score + 1e-4 < cur_score {
                improved = true;
            } else {
                // Revert reflection.
                reflect_atoms_across_line(&sub_to_flip, coords[u], coords[v], coords);
            }
        }
        if !improved {
            break;
        }
    }
}

fn collect_side_of_cut_edge(
    start: usize,
    blocked: usize,
    comp_set: &HashSet<usize>,
    adj: &[Vec<AdjEdge>],
) -> Vec<usize> {
    let mut visited = HashSet::new();
    let mut q = VecDeque::new();
    visited.insert(start);
    q.push_back(start);
    let mut out = Vec::new();
    while let Some(u) = q.pop_front() {
        out.push(u);
        for e in &adj[u] {
            if e.to == blocked || !comp_set.contains(&e.to) {
                continue;
            }
            if visited.insert(e.to) {
                q.push_back(e.to);
            }
        }
    }
    out
}

fn reflect_atoms_across_line(atoms: &[usize], p1: [f64; 2], p2: [f64; 2], coords: &mut [[f64; 2]]) {
    let dx = p2[0] - p1[0];
    let dy = p2[1] - p1[1];
    let len = dx.hypot(dy);
    if len < 1e-6 {
        return;
    }
    let ux = dx / len;
    let uy = dy / len;
    for &a in atoms {
        if coords[a] == p1 || coords[a] == p2 {
            continue;
        }
        let vx = coords[a][0] - p1[0];
        let vy = coords[a][1] - p1[1];
        let proj = vx * ux + vy * uy;
        let px = p1[0] + proj * ux;
        let py = p1[1] + proj * uy;
        coords[a] = [2.0 * px - coords[a][0], 2.0 * py - coords[a][1]];
    }
}

fn steric_clash_energy(
    comp: &[usize],
    bonded_pairs: &HashSet<(usize, usize)>,
    cutoff: f64,
    coords: &[[f64; 2]],
) -> f64 {
    let mut energy = 0.0;
    for i in 0..comp.len() {
        let u = comp[i];
        for &v in &comp[(i + 1)..] {
            if bonded_pairs.contains(&(u.min(v), u.max(v))) {
                continue;
            }
            let d = dist(coords[u], coords[v]);
            if d < cutoff {
                let pen = cutoff - d;
                energy += pen * pen;
            }
        }
    }
    energy
}

/// Damped harmonic stretch + 1-3 geminal distance + non-bonded clash relaxation.
/// Triggered only when non-bonded clashes or bridged bond-length distortions are actually present,
/// so clean template polygons & 120° chains keep exact analytic precision!
fn relax_component_geometry(
    comp: &[usize],
    comp_set: &HashSet<usize>,
    sssr: &[RingCycle],
    pinned: &[bool],
    adj: &[Vec<AdjEdge>],
    bond_len: f64,
    coords: &mut [[f64; 2]],
) {
    let mut bonds_local: Vec<(usize, usize)> = Vec::new();
    let mut bonded_set: HashSet<(usize, usize)> = HashSet::new();
    for &u in comp {
        for e in &adj[u] {
            if comp_set.contains(&e.to) && u < e.to {
                bonds_local.push((u, e.to));
                bonded_set.insert((u, e.to));
            }
        }
    }

    let clash_cutoff = bond_len * 0.72;
    let has_bond_distortion = bonds_local
        .iter()
        .any(|&(u, v)| (dist(coords[u], coords[v]) - bond_len).abs() > bond_len * 0.04);
    let has_clash = steric_clash_energy(comp, &bonded_set, clash_cutoff, coords) > 1e-4;
    if !has_bond_distortion && !has_clash {
        return;
    }

    // Build ideal 1-3 geminal target distances so bond angles stay clean during relaxation.
    let mut ring_interior_cos: HashMap<(usize, usize, usize), f64> = HashMap::new();
    for r in sssr {
        let rn = r.atoms.len();
        let theta = PI * ((rn - 2) as f64) / (rn as f64);
        let c = theta.cos();
        for i in 0..rn {
            let prev = r.atoms[(i + rn - 1) % rn];
            let mid = r.atoms[i];
            let next = r.atoms[(i + 1) % rn];
            ring_interior_cos.insert((prev.min(next), mid, prev.max(next)), c);
        }
    }

    let mut geminal_targets: Vec<(usize, usize, f64)> = Vec::new();
    for &mid in comp {
        let nbrs: Vec<usize> = adj[mid]
            .iter()
            .map(|e| e.to)
            .filter(|v| comp_set.contains(v))
            .collect();
        let linear = is_linear_center(mid, adj);
        for i in 0..nbrs.len() {
            for j in (i + 1)..nbrs.len() {
                let a = nbrs[i].min(nbrs[j]);
                let b = nbrs[i].max(nbrs[j]);
                if bonded_set.contains(&(a, b)) {
                    continue; // 3-membered ring edge already constrained by `bonds_local`
                }
                let ideal_d = if linear {
                    2.0 * bond_len
                } else if let Some(&cos_t) = ring_interior_cos.get(&(a, mid, b)) {
                    bond_len * (2.0 - 2.0 * cos_t).max(0.1).sqrt()
                } else if nbrs.len() == 4 {
                    // Preserve current cis (90°) vs trans (180°) tetrahedral cross slot.
                    let cur_d = dist(coords[a], coords[b]);
                    if cur_d > bond_len * 1.65 {
                        2.0 * bond_len
                    } else {
                        bond_len * std::f64::consts::SQRT_2
                    }
                } else {
                    bond_len * 3.0_f64.sqrt() // 120° ideal 1-3 distance
                };
                geminal_targets.push((a, b, ideal_d));
            }
        }
    }

    let mut grad = vec![[0.0, 0.0]; adj.len()];
    let max_step = bond_len * 0.12;

    for iter in 0..64 {
        for &u in comp {
            grad[u] = [0.0, 0.0];
        }
        let damp = 1.0 - (iter as f64) / 80.0;

        // 1. Bond-stretch spring (strongest).
        for &(u, v) in &bonds_local {
            apply_pair_spring(u, v, bond_len, 0.42 * damp, coords, &mut grad);
        }
        // 2. Geminal 1-3 angle-preserving spring.
        for &(a, b, target_d) in &geminal_targets {
            apply_pair_spring(a, b, target_d, 0.16 * damp, coords, &mut grad);
        }
        // 3. Non-bonded steric repulsion.
        for i in 0..comp.len() {
            let u = comp[i];
            for &v in &comp[(i + 1)..] {
                let key = (u.min(v), u.max(v));
                if bonded_set.contains(&key) {
                    continue;
                }
                let dx = coords[v][0] - coords[u][0];
                let dy = coords[v][1] - coords[u][1];
                let d = dx.hypot(dy);
                if d < clash_cutoff {
                    let push = (clash_cutoff - d) * 0.22 * damp;
                    let (ux, uy) = if d > 1e-5 {
                        (dx / d, dy / d)
                    } else {
                        let angle = ((u * 7 + v * 13) as f64) * 0.618;
                        (angle.cos(), angle.sin())
                    };
                    grad[u][0] -= ux * push;
                    grad[u][1] -= uy * push;
                    grad[v][0] += ux * push;
                    grad[v][1] += uy * push;
                }
            }
        }

        for &u in comp {
            if pinned[u] {
                continue;
            }
            let step_len = grad[u][0].hypot(grad[u][1]);
            if step_len > max_step {
                let s = max_step / step_len;
                coords[u][0] += grad[u][0] * s;
                coords[u][1] += grad[u][1] * s;
            } else {
                coords[u][0] += grad[u][0];
                coords[u][1] += grad[u][1];
            }
        }
    }
}

fn apply_pair_spring(
    u: usize,
    v: usize,
    target_d: f64,
    stiffness: f64,
    coords: &[[f64; 2]],
    grad: &mut [[f64; 2]],
) {
    let dx = coords[v][0] - coords[u][0];
    let dy = coords[v][1] - coords[u][1];
    let d = dx.hypot(dy).max(1e-5);
    let delta = (d - target_d) * stiffness;
    let ux = dx / d;
    let uy = dy / d;
    grad[u][0] += ux * delta;
    grad[u][1] += uy * delta;
    grad[v][0] -= ux * delta;
    grad[v][1] -= uy * delta;
}

/// Align generated coordinates via 2D Kabsch proper rotation (no reflection, preserving chirality/wedges!)
/// to best match the user's input orientation and centroid.
fn align_to_reference_orientation(
    comp: &[usize],
    ref_coords: &[[f64; 2]],
    ref_center: [f64; 2],
    coords: &mut [[f64; 2]],
) {
    let cur_center = centroid_of(comp, coords);
    let mut num = 0.0;
    let mut den = 0.0;
    for &u in comp {
        let cx = coords[u][0] - cur_center[0];
        let cy = coords[u][1] - cur_center[1];
        let rx = ref_coords[u][0] - ref_center[0];
        let ry = ref_coords[u][1] - ref_center[1];
        num += cx * ry - cy * rx;
        den += cx * rx + cy * ry;
    }
    let theta = if num.hypot(den) > 1e-5 {
        num.atan2(den)
    } else {
        0.0
    };
    let (sin_t, cos_t) = theta.sin_cos();
    for &u in comp {
        let cx = coords[u][0] - cur_center[0];
        let cy = coords[u][1] - cur_center[1];
        coords[u] = [
            ref_center[0] + cx * cos_t - cy * sin_t,
            ref_center[1] + cx * sin_t + cy * cos_t,
        ];
    }
}

/// Partial Clean-Up (`options.selection_only == true`): keep unselected atoms anchored and clean up selected subgraphs!
fn layout_partial_selected_component(
    comp: &[usize],
    selected_mask: &[bool],
    adj: &[Vec<AdjEdge>],
    valid_bonds: &[(usize, usize, u8)],
    coords: &mut [[f64; 2]],
    target_len: f64,
    avoid_clashes: bool,
) {
    let n_total = adj.len();
    let mut placed = vec![false; n_total];
    let mut pinned = vec![false; n_total];
    let comp_set: HashSet<usize> = comp.iter().copied().collect();

    for &u in comp {
        if !selected_mask[u] {
            placed[u] = true;
            pinned[u] = true;
        }
    }

    let sssr = perceive_sssr(comp, adj, valid_bonds);
    let ring_systems = group_ring_systems(&sssr);
    let mut atom_ring_membership = vec![false; n_total];
    for r in &sssr {
        for &a in &r.atoms {
            atom_ring_membership[a] = true;
        }
    }

    let mut ring_sys_by_atom: HashMap<usize, usize> = HashMap::new();
    for (sys_idx, sys) in ring_systems.iter().enumerate() {
        // Only allow `expand_from_placed` to freshly template ring systems that have zero anchored atoms;
        // rings partially anchored are handled atom-by-atom + relaxed against pinned anchors!
        let has_pinned = sys
            .iter()
            .any(|&ri| sssr[ri].atoms.iter().any(|&a| pinned[a]));
        if !has_pinned {
            for &ri in sys {
                for &a in &sssr[ri].atoms {
                    ring_sys_by_atom.entry(a).or_insert(sys_idx);
                }
            }
        }
    }

    expand_from_placed(
        &comp_set,
        &sssr,
        &ring_systems,
        &ring_sys_by_atom,
        &atom_ring_membership,
        adj,
        target_len,
        coords,
        &mut placed,
    );

    if avoid_clashes || sssr.iter().any(|r| r.atoms.iter().any(|&a| pinned[a])) {
        relax_component_geometry(comp, &comp_set, &sssr, &pinned, adj, target_len, coords);
    }
}

/// Arrange multiple disconnected components left-to-right if their bounding boxes overlap.
fn arrange_multiple_components(
    free_components: &[(Vec<usize>, [f64; 2], bool)],
    selected_mask: &[bool],
    coords: &mut [[f64; 2]],
    bond_len: f64,
) {
    let margin = bond_len * 0.9;
    let bboxes: Vec<[f64; 4]> = free_components
        .iter()
        .map(|(comp, _, _)| bbox_of(comp, coords))
        .collect();

    let mut any_overlap = false;
    for i in 0..bboxes.len() {
        for j in (i + 1)..bboxes.len() {
            let a = bboxes[i];
            let b = bboxes[j];
            if a[0] - margin < b[2]
                && a[2] + margin > b[0]
                && a[1] - margin < b[3]
                && a[3] + margin > b[1]
            {
                any_overlap = true;
                break;
            }
        }
    }
    if !any_overlap {
        return;
    }

    // Pack components horizontally with `1.8 * bond_len` spacing centered around overall mean centroid.
    let gap = bond_len * 1.8;
    let total_width: f64 = bboxes
        .iter()
        .map(|b| (b[2] - b[0]).max(bond_len * 0.5))
        .sum::<f64>()
        + gap * ((bboxes.len() - 1) as f64);

    let mean_cx =
        free_components.iter().map(|(_, c, _)| c[0]).sum::<f64>() / (free_components.len() as f64);
    let mean_cy =
        free_components.iter().map(|(_, c, _)| c[1]).sum::<f64>() / (free_components.len() as f64);

    let mut cursor_x = mean_cx - total_width * 0.5;
    for ((comp, _, _), bb) in free_components.iter().zip(bboxes.iter()) {
        let w = (bb[2] - bb[0]).max(bond_len * 0.5);
        let target_cx = cursor_x + w * 0.5;
        let cur_cx = (bb[0] + bb[2]) * 0.5;
        let cur_cy = (bb[1] + bb[3]) * 0.5;
        let dx = target_cx - cur_cx;
        let dy = mean_cy - cur_cy;
        for &u in comp {
            if selected_mask[u] {
                coords[u][0] += dx;
                coords[u][1] += dy;
            }
        }
        cursor_x += w + gap;
    }
}

fn bbox_of(atoms: &[usize], coords: &[[f64; 2]]) -> [f64; 4] {
    let mut min_x = f64::INFINITY;
    let mut min_y = f64::INFINITY;
    let mut max_x = f64::NEG_INFINITY;
    let mut max_y = f64::NEG_INFINITY;
    for &u in atoms {
        min_x = min_x.min(coords[u][0]);
        min_y = min_y.min(coords[u][1]);
        max_x = max_x.max(coords[u][0]);
        max_y = max_y.max(coords[u][1]);
    }
    [min_x, min_y, max_x, max_y]
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::smiles::smiles_to_molecule;

    fn assert_clean_bonds(mol: &Molecule, expected_len: f32, tol: f32) {
        for bond in &mol.bonds {
            let a = mol.get_atom(bond.source).expect("source atom");
            let b = mol.get_atom(bond.target).expect("target atom");
            let d = ((a.pos[0] - b.pos[0]).powi(2) + (a.pos[1] - b.pos[1]).powi(2)).sqrt();
            assert!(
                (d - expected_len).abs() <= tol,
                "Bond {} ({}-{}) length {:.3} deviated from {:.3} (tol {:.3})",
                bond.id,
                bond.source,
                bond.target,
                d,
                expected_len,
                tol
            );
        }
    }

    fn assert_no_overlapping_atoms(mol: &Molecule, min_dist: f32) {
        for i in 0..mol.atoms.len() {
            for j in (i + 1)..mol.atoms.len() {
                let p1 = mol.atoms[i].pos;
                let p2 = mol.atoms[j].pos;
                let d = ((p1[0] - p2[0]).powi(2) + (p1[1] - p2[1]).powi(2)).sqrt();
                assert!(
                    d >= min_dist,
                    "Atoms {} and {} overlap: dist {:.3} < {:.3}",
                    mol.atoms[i].id,
                    mol.atoms[j].id,
                    d,
                    min_dist
                );
            }
        }
    }

    #[test]
    fn test_cleanup_collapsed_benzene_and_naphthalene() {
        // 1. Collapsed 6-membered benzene ring -> exact regular hexagon with 14.4 pt bonds!
        let mut benzene = smiles_to_molecule("c1ccccc1", [0.0, 0.0]).expect("parse benzene");
        for atom in &mut benzene.atoms {
            atom.pos = [0.0, 0.0];
        }
        cleanup_molecule_2d(&mut benzene, &CleanUpOptions::default()).expect("cleanup benzene");
        assert_clean_bonds(&benzene, 14.4, 0.05);
        assert_no_overlapping_atoms(&benzene, 14.0);

        // 2. Collapsed fused naphthalene -> exact fused bicyclic aromatic system!
        let mut naph = smiles_to_molecule("c1ccc2ccccc2c1", [0.0, 0.0]).expect("parse naphthalene");
        for atom in &mut naph.atoms {
            atom.pos = [10.0, 20.0];
        }
        cleanup_molecule_2d(&mut naph, &CleanUpOptions::default()).expect("cleanup naphthalene");
        assert_clean_bonds(&naph, 14.4, 0.1);
        assert_no_overlapping_atoms(&naph, 13.5);
    }

    #[test]
    fn test_cleanup_spiro_bridged_and_linear_sp_geometries() {
        // Spiro[4.5]decane
        let mut spiro = smiles_to_molecule("C1CCC2(C1)CCCCC2", [0.0, 0.0]).expect("parse spiro");
        for atom in &mut spiro.atoms {
            atom.pos = [0.0, 0.0];
        }
        cleanup_molecule_2d(&mut spiro, &CleanUpOptions::default()).expect("cleanup spiro");
        assert_clean_bonds(&spiro, 14.4, 0.5);
        assert_no_overlapping_atoms(&spiro, 8.0);

        // Bridged norbornane (bicyclo[2.2.1]heptane)
        let mut norbornane =
            smiles_to_molecule("C1CC2CCC1C2", [0.0, 0.0]).expect("parse norbornane");
        for atom in &mut norbornane.atoms {
            atom.pos = [0.0, 0.0];
        }
        cleanup_molecule_2d(&mut norbornane, &CleanUpOptions::default())
            .expect("cleanup norbornane");
        assert_no_overlapping_atoms(&norbornane, 6.0);

        // Linear nitrile (CC#N): C-C#N angle must be 180 deg!
        let mut mecn = smiles_to_molecule("CC#N", [0.0, 0.0]).expect("parse acetonitrile");
        for atom in &mut mecn.atoms {
            atom.pos = [0.0, 0.0];
        }
        cleanup_molecule_2d(&mut mecn, &CleanUpOptions::default()).expect("cleanup acetonitrile");
        assert_clean_bonds(&mecn, 14.4, 0.05);
        let p0 = mecn.atoms[0].pos;
        let p2 = mecn.atoms[2].pos;
        let end_to_end = ((p2[0] - p0[0]).powi(2) + (p2[1] - p0[1]).powi(2)).sqrt();
        assert!(
            (end_to_end - 28.8).abs() < 0.1,
            "Expected collinear 28.8 pt C-C#N span, got {:.3}",
            end_to_end
        );
    }

    #[test]
    fn test_cleanup_selection_only_preserves_unselected_anchors() {
        let mut mol = smiles_to_molecule("CCCCCC", [0.0, 0.0]).expect("parse hexane");
        cleanup_molecule_2d(&mut mol, &CleanUpOptions::default()).expect("initial cleanup");

        let anchor0 = mol.atoms[0].pos;
        let anchor1 = mol.atoms[1].pos;
        let anchor2 = mol.atoms[2].pos;

        // Scramble only the last 3 atoms and run partial `selection_only` Clean-Up!
        let selected_ids = vec![mol.atoms[3].id, mol.atoms[4].id, mol.atoms[5].id];
        mol.atoms[3].pos = [999.0, -500.0];
        mol.atoms[4].pos = [999.0, -500.0];
        mol.atoms[5].pos = [999.0, -500.0];

        let opts = CleanUpOptions {
            target_bond_length: 14.4,
            selection_only: true,
            selected_atom_ids: selected_ids,
            avoid_clashes: true,
        };
        cleanup_molecule_2d(&mut mol, &opts).expect("partial cleanup");

        assert_eq!(mol.atoms[0].pos, anchor0);
        assert_eq!(mol.atoms[1].pos, anchor1);
        assert_eq!(mol.atoms[2].pos, anchor2);
        assert_clean_bonds(&mol, 14.4, 0.25);
        assert_no_overlapping_atoms(&mol, 12.0);
    }

    #[test]
    fn test_cleanup_multi_fragment_xcdx_orthogonality() {
        let mut xdoc = XcdxDocument::new_blank();
        let m1 = smiles_to_molecule("c1ccccc1", [100.0, 100.0]).expect("m1");
        let mut m2 = smiles_to_molecule("Cn1cnc2c1c(=O)n(C)c(=O)n2C", [0.0, 0.0]).expect("m2");
        for a in &mut m2.atoms {
            a.pos = [300.0, 100.0];
        }
        let (_f1_id, _, _) = xdoc.insert_isolated_fragment(m1);
        let snap_f1 = xdoc.topology.fragments[0].clone();
        let (f2_id, f2_atoms, _) = xdoc.insert_isolated_fragment(m2);

        let dirty = cleanup_xcdx_document(
            &mut xdoc,
            &CleanUpOptions {
                target_bond_length: 14.4,
                selection_only: true,
                selected_atom_ids: f2_atoms,
                avoid_clashes: true,
            },
        )
        .expect("cleanup xdoc");
        assert_eq!(dirty, vec![f2_id]);
        assert_eq!(xdoc.topology.fragments[0], snap_f1);
        assert_no_overlapping_atoms(&xdoc.topology.fragments[1].molecule, 10.0);
    }
}
