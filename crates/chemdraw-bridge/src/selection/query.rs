//! Selection Queries (Point, Rect/Marquee, Polygon/Lasso) across all CDXML Visible Entities

use super::geometry::*;
use super::traits::Selectable;
use crate::model::{CdxmlDocument, GraphicEntity};
use serde::{Deserialize, Serialize};
use std::collections::HashSet;

/// Unified selection query result containing IDs of all selected chemical and CAD entities.
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct SelectionResult {
    pub atom_ids: Vec<usize>,
    pub bond_ids: Vec<usize>,
    pub graphic_ids: Vec<usize>,
    pub text_ids: Vec<usize>,
}

impl SelectionResult {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn is_empty(&self) -> bool {
        self.atom_ids.is_empty()
            && self.bond_ids.is_empty()
            && self.graphic_ids.is_empty()
            && self.text_ids.is_empty()
    }

    pub fn total_count(&self) -> usize {
        self.atom_ids.len() + self.bond_ids.len() + self.graphic_ids.len() + self.text_ids.len()
    }

    pub fn deduplicate(&mut self) {
        self.atom_ids.sort_unstable();
        self.atom_ids.dedup();
        self.bond_ids.sort_unstable();
        self.bond_ids.dedup();
        self.graphic_ids.sort_unstable();
        self.graphic_ids.dedup();
        self.text_ids.sort_unstable();
        self.text_ids.dedup();
    }
}

/// Point-click hit-testing across all chemical and CAD entities in the document.
///
/// Finds the closest atom, bond, text box, graphic, arrow, or bracket within `tolerance`.
pub fn select_at_point(doc: &CdxmlDocument, x: f32, y: f32, tolerance: f32) -> SelectionResult {
    if !x.is_finite() || !y.is_finite() || !tolerance.is_finite() || tolerance <= 0.0 {
        return SelectionResult::new();
    }
    let p = [x, y];
    let mut result = SelectionResult::new();

    // 1. Closest atom search
    let mut closest_atom: Option<(usize, f32)> = None;
    for mol in &doc.molecules {
        for atom in &mol.atoms {
            if atom.hit_test_point(p, tolerance) {
                let dist = (atom.pos[0] - x).hypot(atom.pos[1] - y);
                match closest_atom {
                    Some((_, d)) if dist < d => closest_atom = Some((atom.id, dist)),
                    None => closest_atom = Some((atom.id, dist)),
                    _ => {}
                }
            }
        }
    }

    // If an atom is closely hit (within 80% tolerance), prefer atom directly
    if let Some((atom_id, d)) = closest_atom {
        if d <= tolerance * 0.8 {
            result.atom_ids.push(atom_id);
            return result;
        }
    }

    // 2. Closest bond search
    let mut closest_bond: Option<(usize, f32)> = None;
    for mol in &doc.molecules {
        for bond in &mol.bonds {
            if let (Some(a1), Some(a2)) = (mol.get_atom(bond.source), mol.get_atom(bond.target)) {
                let dist = dist_to_segment(p, a1.pos, a2.pos);
                if dist <= tolerance {
                    match closest_bond {
                        Some((_, d)) if dist < d => closest_bond = Some((bond.id, dist)),
                        None => closest_bond = Some((bond.id, dist)),
                        _ => {}
                    }
                }
            }
        }
    }

    // 3. Closest text box search
    let mut closest_text: Option<(usize, f32)> = None;
    let mut check_text = |id: usize, selectable: &dyn Selectable| {
        if selectable.hit_test_point(p, tolerance) {
            let bb = selectable.bounding_box();
            let dist = dist_to_rect(p, bb);
            match closest_text {
                Some((_, d)) if dist < d => closest_text = Some((id, dist)),
                None => closest_text = Some((id, dist)),
                _ => {}
            }
        }
    };

    for tb in &doc.text_boxes {
        check_text(tb.entity_id(), tb);
    }
    for g in &doc.graphics {
        if let GraphicEntity::TextBox { .. } = g {
            check_text(g.entity_id(), g);
        }
    }
    for mol in &doc.molecules {
        for t in &mol.texts {
            check_text(t.entity_id(), t);
        }
    }

    // 4. Closest CAD graphic/shape/arrow/bracket search via Selectable
    let mut closest_graphic: Option<(usize, f32)> = None;
    let mut check_graphic = |id: usize, selectable: &dyn Selectable| {
        if selectable.hit_test_point(p, tolerance) {
            let bb = selectable.bounding_box();
            let dist = dist_to_rect_boundary(p, bb).min(dist_to_rect(p, bb));
            match closest_graphic {
                Some((_, d)) if dist < d => closest_graphic = Some((id, dist)),
                None => closest_graphic = Some((id, dist)),
                _ => {}
            }
        }
    };

    for g in &doc.graphics {
        if !matches!(g, GraphicEntity::TextBox { .. }) {
            check_graphic(g.entity_id(), g);
        }
    }
    for mol in &doc.molecules {
        for s in &mol.shapes {
            check_graphic(s.entity_id(), s);
        }
        for arr in &mol.arrows {
            check_graphic(arr.entity_id(), arr);
        }
        for br in &mol.brackets {
            check_graphic(br.entity_id(), br);
        }
    }

    // Pick closest overall entity
    let mut candidates: Vec<(&str, usize, f32)> = Vec::new();
    if let Some((id, d)) = closest_atom {
        candidates.push(("atom", id, d));
    }
    if let Some((id, d)) = closest_bond {
        candidates.push(("bond", id, d));
    }
    if let Some((id, d)) = closest_text {
        candidates.push(("text", id, d));
    }
    if let Some((id, d)) = closest_graphic {
        candidates.push(("graphic", id, d));
    }

    candidates.sort_by(|a, b| a.2.partial_cmp(&b.2).unwrap_or(std::cmp::Ordering::Equal));

    if let Some(&(kind, id, _)) = candidates.first() {
        match kind {
            "atom" => result.atom_ids.push(id),
            "bond" => result.bond_ids.push(id),
            "text" => result.text_ids.push(id),
            "graphic" => result.graphic_ids.push(id),
            _ => {}
        }
    }

    result.deduplicate();
    result
}

/// Marquee rectangular bounding box selection.
///
/// Selects all atoms within `rect`, all fully-connected bonds whose endpoints are both selected,
/// and all CAD graphic entities/text boxes that intersect or lie inside `rect`.
pub fn select_in_rect(doc: &CdxmlDocument, rect: [f32; 4]) -> SelectionResult {
    if rect.iter().any(|v| !v.is_finite()) {
        return SelectionResult::new();
    }
    let min_x = rect[0].min(rect[2]);
    let max_x = rect[0].max(rect[2]);
    let min_y = rect[1].min(rect[3]);
    let max_y = rect[1].max(rect[3]);
    let norm_rect = [min_x, min_y, max_x, max_y];

    let mut result = SelectionResult::new();

    // 1. Atoms inside rect
    let mut selected_atoms = HashSet::new();
    for mol in &doc.molecules {
        for atom in &mol.atoms {
            if atom.hit_test_rect(norm_rect) {
                selected_atoms.insert(atom.id);
                result.atom_ids.push(atom.id);
            }
        }
    }

    // 2. Fully-connected chemical bonds
    for mol in &doc.molecules {
        for bond in &mol.bonds {
            if selected_atoms.contains(&bond.source) && selected_atoms.contains(&bond.target) {
                result.bond_ids.push(bond.id);
            }
        }
    }

    // 3. Text boxes
    for tb in &doc.text_boxes {
        if tb.hit_test_rect(norm_rect) {
            result.text_ids.push(tb.entity_id());
        }
    }
    for g in &doc.graphics {
        if let GraphicEntity::TextBox { .. } = g {
            if g.hit_test_rect(norm_rect) {
                result.text_ids.push(g.entity_id());
            }
        }
    }
    for mol in &doc.molecules {
        for t in &mol.texts {
            if t.hit_test_rect(norm_rect) {
                result.text_ids.push(t.entity_id());
            }
        }
    }

    // 4. Graphics (lines, arrows, brackets, shapes) via Selectable
    for g in &doc.graphics {
        if !matches!(g, GraphicEntity::TextBox { .. }) && g.hit_test_rect(norm_rect) {
            result.graphic_ids.push(g.entity_id());
        }
    }
    for mol in &doc.molecules {
        for s in &mol.shapes {
            if s.hit_test_rect(norm_rect) {
                result.graphic_ids.push(s.entity_id());
            }
        }
        for arr in &mol.arrows {
            if arr.hit_test_rect(norm_rect) {
                result.graphic_ids.push(arr.entity_id());
            }
        }
        for br in &mol.brackets {
            if br.hit_test_rect(norm_rect) {
                result.graphic_ids.push(br.entity_id());
            }
        }
    }

    result.deduplicate();
    result
}

/// Polygonal lasso selection.
///
/// Selects all atoms whose positions fall inside `polygon`, all fully-connected bonds,
/// and all CAD graphics / text boxes that intersect or lie inside `polygon`.
pub fn select_in_polygon(doc: &CdxmlDocument, polygon: &[[f32; 2]]) -> SelectionResult {
    if polygon.len() < 3 {
        return SelectionResult::new();
    }
    for pt in polygon {
        if !pt[0].is_finite() || !pt[1].is_finite() {
            return SelectionResult::new();
        }
    }

    let mut result = SelectionResult::new();

    // 1. Atoms inside polygon
    let mut selected_atoms = HashSet::new();
    for mol in &doc.molecules {
        for atom in &mol.atoms {
            if atom.hit_test_polygon(polygon) {
                selected_atoms.insert(atom.id);
                result.atom_ids.push(atom.id);
            }
        }
    }

    // 2. Fully-connected chemical bonds
    for mol in &doc.molecules {
        for bond in &mol.bonds {
            if selected_atoms.contains(&bond.source) && selected_atoms.contains(&bond.target) {
                result.bond_ids.push(bond.id);
            }
        }
    }

    // 3. Text boxes
    for tb in &doc.text_boxes {
        if tb.hit_test_polygon(polygon) {
            result.text_ids.push(tb.entity_id());
        }
    }
    for g in &doc.graphics {
        if let GraphicEntity::TextBox { .. } = g {
            if g.hit_test_polygon(polygon) {
                result.text_ids.push(g.entity_id());
            }
        }
    }
    for mol in &doc.molecules {
        for t in &mol.texts {
            if t.hit_test_polygon(polygon) {
                result.text_ids.push(t.entity_id());
            }
        }
    }

    // 4. Graphics via Selectable
    for g in &doc.graphics {
        if !matches!(g, GraphicEntity::TextBox { .. }) && g.hit_test_polygon(polygon) {
            result.graphic_ids.push(g.entity_id());
        }
    }
    for mol in &doc.molecules {
        for s in &mol.shapes {
            if s.hit_test_polygon(polygon) {
                result.graphic_ids.push(s.entity_id());
            }
        }
        for arr in &mol.arrows {
            if arr.hit_test_polygon(polygon) {
                result.graphic_ids.push(arr.entity_id());
            }
        }
        for br in &mol.brackets {
            if br.hit_test_polygon(polygon) {
                result.graphic_ids.push(br.entity_id());
            }
        }
    }

    result.deduplicate();
    result
}
