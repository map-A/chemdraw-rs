use super::atom::Atom;
use super::bond::{Bond, BondType};
use super::element::Element;
use super::gpu_types::{PackedAtomGpu, PackedBondGpu};
use super::graphics::{DrawingBracket, DrawingShape, ElementGroup, EmbeddedGraphic, ReactionArrow, TextAnnotation};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap, HashSet};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct Molecule {
    pub atoms: Vec<Atom>,
    pub bonds: Vec<Bond>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub arrows: Vec<ReactionArrow>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub brackets: Vec<DrawingBracket>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub texts: Vec<TextAnnotation>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub shapes: Vec<DrawingShape>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub embedded_graphics: Vec<EmbeddedGraphic>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub groups: Vec<ElementGroup>,
    #[serde(rename = "boundingBox", default, skip_serializing_if = "Option::is_none")]
    pub bounding_box: Option<[f32; 4]>,
    #[serde(rename = "lineWidth", default, skip_serializing_if = "Option::is_none")]
    pub line_width: Option<f32>,
    #[serde(rename = "boldWidth", default, skip_serializing_if = "Option::is_none")]
    pub bold_width: Option<f32>,
    #[serde(rename = "bondLength", default, skip_serializing_if = "Option::is_none")]
    pub bond_length: Option<f32>,
    #[serde(rename = "bondSpacing", default, skip_serializing_if = "Option::is_none")]
    pub bond_spacing: Option<f32>,
    #[serde(rename = "marginWidth", default, skip_serializing_if = "Option::is_none")]
    pub margin_width: Option<f32>,
    #[serde(rename = "hashSpacing", default, skip_serializing_if = "Option::is_none")]
    pub hash_spacing: Option<f32>,
    #[serde(default = "default_next_id")]
    next_atom_id: usize,
    #[serde(default = "default_next_id")]
    next_bond_id: usize,
}

fn default_next_id() -> usize {
    1
}

impl Default for Molecule {
    fn default() -> Self {
        Self::new()
    }
}

impl Molecule {
    pub fn new() -> Self {
        Self {
            atoms: Vec::new(),
            bonds: Vec::new(),
            arrows: Vec::new(),
            brackets: Vec::new(),
            texts: Vec::new(),
            shapes: Vec::new(),
            embedded_graphics: Vec::new(),
            groups: Vec::new(),
            bounding_box: None,
            line_width: None,
            bold_width: None,
            bond_length: None,
            bond_spacing: None,
            margin_width: None,
            hash_spacing: None,
            next_atom_id: 1,
            next_bond_id: 1,
        }
    }

    pub fn clear(&mut self) {
        self.atoms.clear();
        self.bonds.clear();
        self.arrows.clear();
        self.brackets.clear();
        self.texts.clear();
        self.shapes.clear();
        self.embedded_graphics.clear();
        self.groups.clear();
        self.next_atom_id = 1;
        self.next_bond_id = 1;
    }

    pub fn add_atom(&mut self, element: Element, pos: [f32; 2]) -> usize {
        let id = self.next_atom_id;
        self.next_atom_id += 1;
        self.atoms.push(Atom::new(id, element, pos));
        id
    }

    #[inline(always)]
    pub fn get_atom(&self, id: usize) -> Option<&Atom> {
        if id < self.atoms.len() && self.atoms[id].id == id {
            return Some(&self.atoms[id]);
        }
        if id > 0 && id - 1 < self.atoms.len() && self.atoms[id - 1].id == id {
            return Some(&self.atoms[id - 1]);
        }
        self.atoms.iter().find(|a| a.id == id)
    }

    #[inline(always)]
    pub fn get_atom_mut(&mut self, id: usize) -> Option<&mut Atom> {
        if id < self.atoms.len() && self.atoms[id].id == id {
            return Some(&mut self.atoms[id]);
        }
        if id > 0 && id - 1 < self.atoms.len() && self.atoms[id - 1].id == id {
            return Some(&mut self.atoms[id - 1]);
        }
        self.atoms.iter_mut().find(|a| a.id == id)
    }

    pub fn remove_atom(&mut self, id: usize) {
        self.atoms.retain(|a| a.id != id);
        self.bonds.retain(|b| !b.contains_atom(id));
    }

    pub fn add_bond(&mut self, source: usize, target: usize, bond_type: BondType) -> Option<usize> {
        if source == target {
            return None;
        }
        if self.get_atom(source).is_none() || self.get_atom(target).is_none() {
            return None;
        }

        // If bond already exists, update bond type or cycle it
        if let Some(existing_bond) = self.bonds.iter_mut().find(|b| b.connects(source, target)) {
            existing_bond.bond_type = bond_type;
            return Some(existing_bond.id);
        }

        let id = self.next_bond_id;
        self.next_bond_id += 1;
        self.bonds.push(Bond::new(id, source, target, bond_type));
        Some(id)
    }

    pub fn find_bond_between(&self, a: usize, b: usize) -> Option<&Bond> {
        self.bonds.iter().find(|bond| bond.connects(a, b))
    }

    #[inline(always)]
    pub fn get_bond(&self, id: usize) -> Option<&Bond> {
        if id < self.bonds.len() && self.bonds[id].id == id {
            return Some(&self.bonds[id]);
        }
        if id > 0 && id - 1 < self.bonds.len() && self.bonds[id - 1].id == id {
            return Some(&self.bonds[id - 1]);
        }
        self.bonds.iter().find(|b| b.id == id)
    }

    #[inline(always)]
    pub fn get_bond_mut(&mut self, id: usize) -> Option<&mut Bond> {
        if id < self.bonds.len() && self.bonds[id].id == id {
            return Some(&mut self.bonds[id]);
        }
        if id > 0 && id - 1 < self.bonds.len() && self.bonds[id - 1].id == id {
            return Some(&mut self.bonds[id - 1]);
        }
        self.bonds.iter_mut().find(|b| b.id == id)
    }

    pub fn restore_atom(&mut self, atom: Atom) {
        if self.next_atom_id <= atom.id {
            self.next_atom_id = atom.id + 1;
        }
        self.atoms.push(atom);
    }

    pub fn restore_bond(&mut self, bond: Bond) {
        if self.next_bond_id <= bond.id {
            self.next_bond_id = bond.id + 1;
        }
        self.bonds.push(bond);
    }

    pub fn remove_bond(&mut self, id: usize) {
        self.bonds.retain(|b| b.id != id);
    }

    pub fn find_atom_at(&self, pos: [f32; 2], radius: f32) -> Option<usize> {
        let r_sq = radius * radius;
        self.atoms.iter().find_map(|atom| {
            let dx = atom.pos[0] - pos[0];
            let dy = atom.pos[1] - pos[1];
            if dx * dx + dy * dy <= r_sq {
                Some(atom.id)
            } else {
                None
            }
        })
    }

    pub fn find_bond_at(&self, pos: [f32; 2], threshold: f32) -> Option<usize> {
        for bond in &self.bonds {
            let a = match self.get_atom(bond.source) {
                Some(a) => a,
                None => continue,
            };
            let b = match self.get_atom(bond.target) {
                Some(b) => b,
                None => continue,
            };

            let dist = dist_to_segment(pos, a.pos, b.pos);
            if dist <= threshold {
                return Some(bond.id);
            }
        }
        None
    }

    /// Add a regular ring (e.g. 5 = Cyclopentyl, 6 = Benzene/Cyclohexyl)
    pub fn add_ring(
        &mut self,
        center: [f32; 2],
        num_vertices: usize,
        is_benzene: bool,
        radius: f32,
    ) -> Vec<usize> {
        let mut atom_ids = Vec::with_capacity(num_vertices);
        let angle_step = std::f32::consts::TAU / (num_vertices as f32);
        // Start from -PI/2 (top) so symmetric orientation
        let start_angle = -std::f32::consts::FRAC_PI_2;

        for i in 0..num_vertices {
            let angle = start_angle + (i as f32) * angle_step;
            let x = center[0] + radius * angle.cos();
            let y = center[1] + radius * angle.sin();
            let id = self.add_atom(Element::C, [x, y]);
            atom_ids.push(id);
        }

        for i in 0..num_vertices {
            let next_i = (i + 1) % num_vertices;
            let bond_type = if is_benzene {
                if i % 2 == 0 {
                    BondType::Double
                } else {
                    BondType::Single
                }
            } else {
                BondType::Single
            };
            self.add_bond(atom_ids[i], atom_ids[next_i], bond_type);
        }

        atom_ids
    }

    /// Compute bond order sum for all atoms in a single O(B) pass
    pub fn compute_valence_map(&self) -> std::collections::HashMap<usize, u8> {
        let mut map = std::collections::HashMap::with_capacity(self.atoms.len());
        for bond in &self.bonds {
            let order = bond.bond_type.order();
            *map.entry(bond.source).or_insert(0) += order;
            *map.entry(bond.target).or_insert(0) += order;
        }
        map
    }

    /// Calculate connected bond order sum for an atom
    pub fn atom_valence_used(&self, atom_id: usize) -> u8 {
        self.bonds
            .iter()
            .filter(|b| b.contains_atom(atom_id))
            .map(|b| b.bond_type.order())
            .sum()
    }

    /// Calculate implicit hydrogens for standard neutral elements using precomputed valence
    pub fn implicit_hydrogens_cached(&self, atom: &Atom, used_valence: u8) -> u8 {
        if let Some(explicit) = atom.explicit_hydrogens {
            return explicit;
        }
        if atom.element == Element::H {
            return 0;
        }
        let std_val = atom.element.standard_valence();
        std_val.saturating_sub(used_valence)
    }

    /// Calculate implicit hydrogens for standard neutral elements
    pub fn implicit_hydrogens(&self, atom: &Atom) -> u8 {
        self.implicit_hydrogens_cached(atom, self.atom_valence_used(atom.id))
    }

    /// Check if an atom exceeds its standard valence with precomputed valence
    pub fn is_valence_exceeded_cached(&self, atom: &Atom, used_valence: u8) -> bool {
        used_valence > atom.element.standard_valence()
    }

    /// Check if an atom exceeds its standard valence ("Texas carbon" or valence violation)
    pub fn is_valence_exceeded(&self, atom_id: usize) -> bool {
        if let Some(atom) = self.get_atom(atom_id) {
            let used = self.atom_valence_used(atom_id);
            self.is_valence_exceeded_cached(atom, used)
        } else {
            false
        }
    }

    /// Count number of valence exceeded atoms in a single O(N + B) pass
    pub fn compute_valence_warnings_count(&self) -> usize {
        let valence_map = self.compute_valence_map();
        self.atoms
            .iter()
            .filter(|a| {
                let used = valence_map.get(&a.id).copied().unwrap_or(0);
                self.is_valence_exceeded_cached(a, used)
            })
            .count()
    }

    /// Compute molecular formula using Hill system (C first, then H, then alphabetical) in O(N + B)
    pub fn compute_formula(&self) -> String {
        if self.atoms.is_empty() {
            return "Empty".to_string();
        }

        let valence_map = self.compute_valence_map();
        let mut counts: BTreeMap<&'static str, usize> = BTreeMap::new();
        let mut total_implicit_h = 0;

        for atom in &self.atoms {
            *counts.entry(atom.element.symbol()).or_insert(0) += 1;
            let used = valence_map.get(&atom.id).copied().unwrap_or(0);
            total_implicit_h += self.implicit_hydrogens_cached(atom, used) as usize;
        }

        if total_implicit_h > 0 {
            *counts.entry("H").or_insert(0) += total_implicit_h;
        }

        let mut result = String::new();
        // Hill notation: C first
        if let Some(&c_count) = counts.get("C") {
            result.push('C');
            if c_count > 1 {
                result.push_str(&c_count.to_string());
            }
            // Followed by H if C is present
            if let Some(&h_count) = counts.get("H") {
                result.push('H');
                if h_count > 1 {
                    result.push_str(&h_count.to_string());
                }
            }
        } else if let Some(&h_count) = counts.get("H") {
            // H without C
            result.push('H');
            if h_count > 1 {
                result.push_str(&h_count.to_string());
            }
        }

        // Remaining elements alphabetically
        for (&sym, &count) in &counts {
            if sym == "C" || (sym == "H" && counts.contains_key("C")) {
                continue;
            }
            if sym == "H" && !counts.contains_key("C") {
                continue;
            }
            result.push_str(sym);
            if count > 1 {
                result.push_str(&count.to_string());
            }
        }

        result
    }

    /// Compute molecular weight in g/mol in O(N + B)
    pub fn compute_molecular_weight(&self) -> f64 {
        let valence_map = self.compute_valence_map();
        let mut mw = 0.0;
        let h_weight = Element::H.atomic_weight();
        for atom in &self.atoms {
            mw += atom.element.atomic_weight();
            let used = valence_map.get(&atom.id).copied().unwrap_or(0);
            let h_count = self.implicit_hydrogens_cached(atom, used);
            mw += (h_count as f64) * h_weight;
        }
        mw
    }

    /// Compute monoisotopic exact mass in Da in O(N + B)
    pub fn compute_monoisotopic_mass(&self) -> f64 {
        let valence_map = self.compute_valence_map();
        let mut mass = 0.0;
        let h_mass = Element::H.monoisotopic_mass();
        for atom in &self.atoms {
            mass += atom.element.monoisotopic_mass();
            let used = valence_map.get(&atom.id).copied().unwrap_or(0);
            let h_count = self.implicit_hydrogens_cached(atom, used);
            mass += (h_count as f64) * h_mass;
        }
        mass
    }

    /// Calculate centroid of given atoms (or all atoms if empty)
    pub fn centroid(&self, atom_ids: &[usize]) -> Option<[f32; 2]> {
        let target_atoms: Vec<&Atom> = if atom_ids.is_empty() {
            self.atoms.iter().collect()
        } else {
            self.atoms.iter().filter(|a| atom_ids.contains(&a.id)).collect()
        };

        if target_atoms.is_empty() {
            return None;
        }

        let mut sum_x = 0.0;
        let mut sum_y = 0.0;
        for a in &target_atoms {
            sum_x += a.pos[0];
            sum_y += a.pos[1];
        }
        let count = target_atoms.len() as f32;
        Some([sum_x / count, sum_y / count])
    }

    /// Translate atoms by delta (dx, dy)
    pub fn translate_atoms(&mut self, atom_ids: &[usize], delta: [f32; 2]) {
        for atom in &mut self.atoms {
            if atom_ids.is_empty() || atom_ids.contains(&atom.id) {
                atom.pos[0] += delta[0];
                atom.pos[1] += delta[1];
            }
        }
    }

    /// Rotate specified atoms around center by angle_rad
    pub fn rotate_atoms(&mut self, atom_ids: &[usize], center: [f32; 2], angle_rad: f32) {
        let cos_a = angle_rad.cos();
        let sin_a = angle_rad.sin();

        for atom in &mut self.atoms {
            if atom_ids.is_empty() || atom_ids.contains(&atom.id) {
                let dx = atom.pos[0] - center[0];
                let dy = atom.pos[1] - center[1];
                atom.pos[0] = center[0] + dx * cos_a - dy * sin_a;
                atom.pos[1] = center[1] + dx * sin_a + dy * cos_a;
            }
        }
    }

    /// Flip specified atoms horizontally around center_x
    pub fn flip_atoms_horizontal(&mut self, atom_ids: &[usize], center_x: f32) {
        for atom in &mut self.atoms {
            if atom_ids.is_empty() || atom_ids.contains(&atom.id) {
                atom.pos[0] = 2.0 * center_x - atom.pos[0];
            }
        }
    }

    /// Flip specified atoms vertically around center_y
    pub fn flip_atoms_vertical(&mut self, atom_ids: &[usize], center_y: f32) {
        for atom in &mut self.atoms {
            if atom_ids.is_empty() || atom_ids.contains(&atom.id) {
                atom.pos[1] = 2.0 * center_y - atom.pos[1];
            }
        }
    }

    /// Scale specified atoms (or all atoms) relative to center by scale_factor
    pub fn scale_atoms(&mut self, atom_ids: &[usize], center: [f32; 2], scale_factor: f32) {
        for atom in &mut self.atoms {
            if atom_ids.is_empty() || atom_ids.contains(&atom.id) {
                let dx = atom.pos[0] - center[0];
                let dy = atom.pos[1] - center[1];
                atom.pos[0] = center[0] + dx * scale_factor;
                atom.pos[1] = center[1] + dy * scale_factor;
            }
        }
    }

    /// Center specified atoms (or all atoms) to target position
    pub fn center_atoms(&mut self, atom_ids: &[usize], target_center: [f32; 2]) {
        let targets: Vec<&Atom> = if atom_ids.is_empty() {
            self.atoms.iter().collect()
        } else {
            self.atoms.iter().filter(|a| atom_ids.contains(&a.id)).collect()
        };
        if targets.is_empty() {
            return;
        }
        let sum_x: f32 = targets.iter().map(|a| a.pos[0]).sum();
        let sum_y: f32 = targets.iter().map(|a| a.pos[1]).sum();
        let cx = sum_x / targets.len() as f32;
        let cy = sum_y / targets.len() as f32;

        let dx = target_center[0] - cx;
        let dy = target_center[1] - cy;

        for atom in &mut self.atoms {
            if atom_ids.is_empty() || atom_ids.contains(&atom.id) {
                atom.pos[0] += dx;
                atom.pos[1] += dy;
            }
        }
    }

    /// ChemDraw Join (⌘J): Fuses selected overlapping atoms or merges two selected atoms.
    /// Returns the primary joined atom ID and the count of merged atoms.
    pub fn join_atoms(&mut self, selected_atom_ids: &[usize], tolerance: f32) -> (Option<usize>, usize) {
        let targets: Vec<usize> = if selected_atom_ids.is_empty() {
            self.atoms.iter().map(|a| a.id).collect()
        } else {
            selected_atom_ids.to_vec()
        };

        if targets.len() < 2 {
            return (None, 0);
        }

        // If exactly two atoms are selected, join them unconditionally at midpoint.
        if targets.len() == 2 {
            let id_a = targets[0];
            let id_b = targets[1];
            if id_a == id_b {
                return (Some(id_a), 0);
            }

            let pos_a = self.atoms.iter().find(|a| a.id == id_a).map(|a| a.pos);
            let pos_b = self.atoms.iter().find(|a| a.id == id_b).map(|a| a.pos);

            if let (Some(pa), Some(pb)) = (pos_a, pos_b) {
                let mid = [(pa[0] + pb[0]) * 0.5, (pa[1] + pb[1]) * 0.5];
                let elem_b = self.atoms.iter().find(|a| a.id == id_b).map(|a| a.element);

                if let Some(atom_a) = self.atoms.iter_mut().find(|a| a.id == id_a) {
                    atom_a.pos = mid;
                    if atom_a.element.symbol() == "C" {
                        if let Some(eb) = elem_b {
                            if eb.symbol() != "C" {
                                atom_a.element = eb;
                            }
                        }
                    }
                }

                // Re-route bonds
                self.bonds.retain_mut(|b| {
                    if (b.source == id_a && b.target == id_b) || (b.source == id_b && b.target == id_a) {
                        return false;
                    }
                    if b.source == id_b {
                        b.source = id_a;
                    }
                    if b.target == id_b {
                        b.target = id_a;
                    }
                    true
                });

                // Deduplicate bonds on id_a
                let mut seen_neighbors = std::collections::HashSet::new();
                self.bonds.retain(|b| {
                    let other = if b.source == id_a {
                        Some(b.target)
                    } else if b.target == id_a {
                        Some(b.source)
                    } else {
                        None
                    };
                    if let Some(nbr) = other {
                        seen_neighbors.insert(nbr)
                    } else {
                        true
                    }
                });

                // Remove atom b
                self.atoms.retain(|a| a.id != id_b);
                return (Some(id_a), 1);
            }
            return (None, 0);
        }

        // More than 2 atoms: find pairs within tolerance and merge
        let mut remap: std::collections::HashMap<usize, usize> = std::collections::HashMap::new();
        let tol_sq = tolerance * tolerance;

        for i in 0..targets.len() {
            let id_i = targets[i];
            let pos_i = match self.atoms.iter().find(|a| a.id == id_i) {
                Some(a) => a.pos,
                None => continue,
            };

            for j in (i + 1)..targets.len() {
                let id_j = targets[j];
                let pos_j = match self.atoms.iter().find(|a| a.id == id_j) {
                    Some(a) => a.pos,
                    None => continue,
                };

                let dx = pos_i[0] - pos_j[0];
                let dy = pos_i[1] - pos_j[1];
                if dx * dx + dy * dy <= tol_sq {
                    let root_i = *remap.get(&id_i).unwrap_or(&id_i);
                    remap.insert(id_j, root_i);
                }
            }
        }

        if remap.is_empty() {
            return (None, 0);
        }

        let merged_count = remap.len();
        // Update positions
        for (&from_id, &to_id) in &remap {
            let pos_from = self.atoms.iter().find(|a| a.id == from_id).map(|a| a.pos);
            if let Some(pf) = pos_from {
                if let Some(atom_to) = self.atoms.iter_mut().find(|a| a.id == to_id) {
                    atom_to.pos[0] = (atom_to.pos[0] + pf[0]) * 0.5;
                    atom_to.pos[1] = (atom_to.pos[1] + pf[1]) * 0.5;
                }
            }
        }

        // Re-route bonds
        self.bonds.retain_mut(|b| {
            if let Some(&new_src) = remap.get(&b.source) {
                b.source = new_src;
            }
            if let Some(&new_tgt) = remap.get(&b.target) {
                b.target = new_tgt;
            }
            b.source != b.target
        });

        // Deduplicate bonds
        let mut seen_bonds = std::collections::HashSet::new();
        self.bonds.retain(|b| {
            let pair = if b.source < b.target { (b.source, b.target) } else { (b.target, b.source) };
            seen_bonds.insert(pair)
        });

        // Remove merged atoms
        self.atoms.retain(|a| !remap.contains_key(&a.id));

        (remap.values().next().copied(), merged_count)
    }

    /// Find all atom IDs within bounding box [min, max]
    pub fn find_atoms_in_rect(&self, min: [f32; 2], max: [f32; 2]) -> Vec<usize> {
        let x_min = min[0].min(max[0]);
        let x_max = min[0].max(max[0]);
        let y_min = min[1].min(max[1]);
        let y_max = min[1].max(max[1]);

        self.atoms
            .iter()
            .filter(|a| {
                a.pos[0] >= x_min && a.pos[0] <= x_max && a.pos[1] >= y_min && a.pos[1] <= y_max
            })
            .map(|a| a.id)
            .collect()
    }

    /// Find all bond IDs whose both endpoints are in the atom set
    pub fn find_bonds_for_atoms(&self, atom_ids: &[usize]) -> Vec<usize> {
        self.bonds
            .iter()
            .filter(|b| atom_ids.contains(&b.source) && atom_ids.contains(&b.target))
            .map(|b| b.id)
            .collect()
    }

    /// Extract selected atoms and their connecting bonds into an isolated sub-molecule
    pub fn extract_subgraph(&self, atom_ids: &[usize], bond_ids: &[usize]) -> Molecule {
        let mut sub = Molecule::new();
        if atom_ids.is_empty() {
            return sub;
        }

        let mut id_map = HashMap::new();
        for &orig_id in atom_ids {
            if let Some(atom) = self.get_atom(orig_id) {
                let new_id = sub.add_atom(atom.element, atom.pos);
                if let Some(new_atom) = sub.get_atom_mut(new_id) {
                    new_atom.charge = atom.charge;
                    new_atom.explicit_hydrogens = atom.explicit_hydrogens;
                    new_atom.custom_label = atom.custom_label.clone();
                    new_atom.color = atom.color.clone();
                }
                id_map.insert(orig_id, new_id);
            }
        }

        // Include explicitly selected bonds or bonds connecting selected atoms
        let selected_bonds_set: HashSet<usize> = bond_ids.iter().copied().collect();
        for bond in &self.bonds {
            if (selected_bonds_set.contains(&bond.id)
                || (atom_ids.contains(&bond.source) && atom_ids.contains(&bond.target)))
                && let (Some(&new_src), Some(&new_tgt)) = (id_map.get(&bond.source), id_map.get(&bond.target)) {
                    if let Some(new_bond_id) = sub.add_bond(new_src, new_tgt, bond.bond_type) {
                        if let Some(new_b) = sub.get_bond_mut(new_bond_id) {
                            new_b.color = bond.color.clone();
                            new_b.double_position = bond.double_position.clone();
                        }
                    }
                }
        }

        sub
    }

    /// Extract a subgraph and automatically determine the attachment point (atom index in sub)
    /// based on bonds that crossed the boundary from the selection to unselected atoms.
    /// Returns (sub_molecule, attachment_atom_id_in_sub).
    pub fn extract_fragment_with_attachment(&self, atom_ids: &[usize]) -> (Molecule, Option<usize>) {
        let sub = self.extract_subgraph(atom_ids, &[]);
        if atom_ids.is_empty() {
            return (sub, None);
        }

        let selected_set: HashSet<usize> = atom_ids.iter().copied().collect();
        // Find bonds where exactly one end is in selected_set
        let mut border_counts: HashMap<usize, usize> = HashMap::new();
        for bond in &self.bonds {
            let src_in = selected_set.contains(&bond.source);
            let tgt_in = selected_set.contains(&bond.target);
            if src_in && !tgt_in {
                *border_counts.entry(bond.source).or_insert(0) += 1;
            } else if !src_in && tgt_in {
                *border_counts.entry(bond.target).or_insert(0) += 1;
            }
        }

        // The candidate attachment atom is the one with the highest border bond count,
        // or the first atom in the selection if none found
        let best_orig_id = border_counts
            .into_iter()
            .max_by_key(|&(_, count)| count)
            .map(|(id, _)| id)
            .unwrap_or(atom_ids[0]);

        // Map best_orig_id to sub's atom ID (matching element and pos)
        let sub_attach_id = self.get_atom(best_orig_id).and_then(|orig_atom| {
            sub.atoms
                .iter()
                .find(|a| (a.pos[0] - orig_atom.pos[0]).abs() < 1e-3 && (a.pos[1] - orig_atom.pos[1]).abs() < 1e-3)
                .map(|a| a.id)
        });

        (sub, sub_attach_id)
    }

    /// Merge another sub-molecule into this molecule with an optional position offset.
    /// Returns the new atom IDs and bond IDs added to this molecule.
    pub fn merge_subgraph(&mut self, other: &Molecule, offset: [f32; 2]) -> (Vec<usize>, Vec<usize>) {
        let mut new_atoms = Vec::with_capacity(other.atoms.len());
        let mut new_bonds = Vec::with_capacity(other.bonds.len());
        let mut id_map = HashMap::new();

        for atom in &other.atoms {
            let pos = [atom.pos[0] + offset[0], atom.pos[1] + offset[1]];
            let new_id = self.add_atom(atom.element, pos);
            if let Some(new_atom) = self.get_atom_mut(new_id) {
                new_atom.charge = atom.charge;
                new_atom.explicit_hydrogens = atom.explicit_hydrogens;
                new_atom.custom_label = atom.custom_label.clone();
                new_atom.color = atom.color.clone();
            }
            id_map.insert(atom.id, new_id);
            new_atoms.push(new_id);
        }

        for bond in &other.bonds {
            if let (Some(&new_src), Some(&new_tgt)) = (id_map.get(&bond.source), id_map.get(&bond.target))
                && let Some(new_b_id) = self.add_bond(new_src, new_tgt, bond.bond_type) {
                    if let Some(new_b) = self.get_bond_mut(new_b_id) {
                        new_b.color = bond.color.clone();
                        new_b.double_position = bond.double_position.clone();
                    }
                    new_bonds.push(new_b_id);
                }
        }

        (new_atoms, new_bonds)
    }

    /// Batch delete specified atoms and bonds
    pub fn delete_selected(&mut self, atom_ids: &[usize], bond_ids: &[usize]) {
        self.atoms.retain(|a| !atom_ids.contains(&a.id));
        self.bonds.retain(|b| {
            !bond_ids.contains(&b.id)
                && !atom_ids.contains(&b.source)
                && !atom_ids.contains(&b.target)
        });
    }

    /// Pack atoms into 16-byte aligned WGPU instance buffer entries
    pub fn pack_gpu_atoms(&self) -> Vec<PackedAtomGpu> {
        self.atoms
            .iter()
            .map(|a| {
                let elem_id = a.element.atomic_number();
                let (r, g, b) = a.element.cpk_color();
                let color = ((r as u32) << 24) | ((g as u32) << 16) | ((b as u32) << 8) | 0xFF;
                PackedAtomGpu {
                    position: a.pos,
                    element_id: elem_id,
                    flags: if a.charge != 0 { 4 } else { 0 },
                    cluster_id: 0,
                    packed_color: color,
                }
            })
            .collect()
    }

    /// Pack bonds into 16-byte aligned WGPU instance buffer entries
    pub fn pack_gpu_bonds(&self) -> Vec<PackedBondGpu> {
        self.bonds
            .iter()
            .map(|b| {
                let b_type = match b.bond_type {
                    BondType::Single => 1,
                    BondType::Double => 2,
                    BondType::Triple => 3,
                    BondType::Quadruple => 3,
                    BondType::Wedge => 4,
                    BondType::Hash => 5,
                    BondType::Aromatic => 6,
                    BondType::HashedLine => 5,
                    BondType::Bold => 1,
                    BondType::Wavy => 1,
                    BondType::Dative => 1,
                    BondType::HollowWedge => 4,
                };
                PackedBondGpu {
                    source_id: b.source as u32,
                    target_id: b.target as u32,
                    bond_type: b_type,
                    flags: 0,
                    _padding: 0,
                    packed_color: 0x1E293BFF,
                }
            })
            .collect()
    }
}

/// Helper function to calculate distance from point P to line segment AB
fn dist_to_segment(p: [f32; 2], a: [f32; 2], b: [f32; 2]) -> f32 {
    let dx = b[0] - a[0];
    let dy = b[1] - a[1];
    let len_sq = dx * dx + dy * dy;
    if len_sq == 0.0 {
        let px = p[0] - a[0];
        let py = p[1] - a[1];
        return (px * px + py * py).sqrt();
    }

    // Projection parameter t
    let t = (((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len_sq).clamp(0.0, 1.0);
    let proj_x = a[0] + t * dx;
    let proj_y = a[1] + t * dy;

    let rx = p[0] - proj_x;
    let ry = p[1] - proj_y;
    (rx * rx + ry * ry).sqrt()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_benzene_formula_and_mw() {
        let mut mol = Molecule::new();
        mol.add_ring([0.0, 0.0], 6, true, 30.0);
        assert_eq!(mol.compute_formula(), "C6H6");
        let mw = mol.compute_molecular_weight();
        // C6H6: 6*12.011 + 6*1.008 = 78.114
        assert!((mw - 78.114).abs() < 0.05);
    }

    #[test]
    fn test_ethanol_formula() {
        let mut mol = Molecule::new();
        let c1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let c2 = mol.add_atom(Element::C, [1.0, 0.0]);
        let o3 = mol.add_atom(Element::O, [2.0, 0.0]);
        mol.add_bond(c1, c2, BondType::Single);
        mol.add_bond(c2, o3, BondType::Single);
        assert_eq!(mol.compute_formula(), "C2H6O");
    }

    #[test]
    fn test_geometry_transforms() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::C, [10.0, 0.0]);

        // Centroid
        let c = mol.centroid(&[a1, a2]).unwrap();
        assert!((c[0] - 5.0).abs() < 1e-4);
        assert!((c[1] - 0.0).abs() < 1e-4);

        // Translate
        mol.translate_atoms(&[a1, a2], [5.0, 5.0]);
        assert_eq!(mol.get_atom(a1).unwrap().pos, [5.0, 5.0]);
        assert_eq!(mol.get_atom(a2).unwrap().pos, [15.0, 5.0]);

        // Rotate 90 deg around centroid [10.0, 5.0]
        let center = mol.centroid(&[a1, a2]).unwrap();
        mol.rotate_atoms(&[a1, a2], center, std::f32::consts::FRAC_PI_2);
        let p1 = mol.get_atom(a1).unwrap().pos;
        let p2 = mol.get_atom(a2).unwrap().pos;
        assert!((p1[0] - 10.0).abs() < 1e-4 && (p1[1] - 0.0).abs() < 1e-4);
        assert!((p2[0] - 10.0).abs() < 1e-4 && (p2[1] - 10.0).abs() < 1e-4);

        // Flip horizontal around center_x = 10.0
        mol.flip_atoms_horizontal(&[a1, a2], 10.0);
        let p1_flipped = mol.get_atom(a1).unwrap().pos;
        assert!((p1_flipped[0] - 10.0).abs() < 1e-4);
    }

    #[test]
    fn test_subgraph_extract_and_merge() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::O, [10.0, 0.0]);
        let _b1 = mol.add_bond(a1, a2, BondType::Double);

        // Extract subgraph
        let sub = mol.extract_subgraph(&[a1, a2], &[]);
        assert_eq!(sub.atoms.len(), 2);
        assert_eq!(sub.bonds.len(), 1);
        assert_eq!(sub.bonds[0].bond_type, BondType::Double);

        // Merge into new canvas with offset [50.0, 50.0]
        let mut canvas2 = Molecule::new();
        let (new_atoms, new_bonds) = canvas2.merge_subgraph(&sub, [50.0, 50.0]);
        assert_eq!(new_atoms.len(), 2);
        assert_eq!(new_bonds.len(), 1);
        assert_eq!(canvas2.get_atom(new_atoms[0]).unwrap().pos, [50.0, 50.0]);
        assert_eq!(canvas2.get_atom(new_atoms[1]).unwrap().pos, [60.0, 50.0]);
    }
}

