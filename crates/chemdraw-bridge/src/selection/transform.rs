//! In-Place Coordinate Translation on CDXML Document and Molecules

use super::traits::Selectable;
use crate::model::{CdxmlDocument, GraphicEntity, Molecule};
use std::collections::HashSet;

/// Translates selected atoms, graphic elements, and text boxes directly in-place inside `CdxmlDocument`.
///
/// **CRITICAL INVARIANT**: Mutates coordinates directly in the in-memory CDXML document tree.
/// Never calls `to_cdxml` or reconstructs the document. Preserves 100% of `<page>`, `<colortable>`,
/// document settings, fonts, unselected reaction steps, and CAD shapes.
pub fn translate_selection(
    doc: &mut CdxmlDocument,
    atom_ids: &[usize],
    graphic_ids: &[usize],
    text_ids: &[usize],
    dx: f32,
    dy: f32,
) -> bool {
    if !dx.is_finite()
        || !dy.is_finite()
        || (dx == 0.0 && dy == 0.0)
        || (atom_ids.is_empty() && graphic_ids.is_empty() && text_ids.is_empty())
    {
        return false;
    }

    let atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
    let graphic_set: HashSet<usize> = graphic_ids.iter().copied().collect();
    let text_set: HashSet<usize> = text_ids.iter().copied().collect();
    let mut moved_any = false;

    // 1. Move chemical atoms and embedded entities in molecules
    for mol in &mut doc.molecules {
        let mut any_atom_moved = false;
        let mut all_atoms_moved = !mol.atoms.is_empty();
        for atom in &mut mol.atoms {
            if atom_set.contains(&atom.id) {
                atom.translate(dx, dy);
                if let Some(ref mut lp) = atom.label_pos {
                    lp[0] += dx;
                    lp[1] += dy;
                }
                if let Some(ref mut lb) = atom.label_bbox {
                    lb[0] += dx;
                    lb[1] += dy;
                    lb[2] += dx;
                    lb[3] += dy;
                }
                any_atom_moved = true;
                moved_any = true;
            } else {
                all_atoms_moved = false;
            }
        }

        // Update molecule bounding box if any atoms moved
        if any_atom_moved {
            if let Some(ref mut bb) = mol.bounding_box {
                if all_atoms_moved {
                    bb[0] += dx;
                    bb[1] += dy;
                    bb[2] += dx;
                    bb[3] += dy;
                } else {
                    let mut min_x = f32::INFINITY;
                    let mut min_y = f32::INFINITY;
                    let mut max_x = f32::NEG_INFINITY;
                    let mut max_y = f32::NEG_INFINITY;
                    for a in &mol.atoms {
                        min_x = min_x.min(a.pos[0]);
                        max_x = max_x.max(a.pos[0]);
                        min_y = min_y.min(a.pos[1]);
                        max_y = max_y.max(a.pos[1]);
                        if let Some(lb) = a.label_bbox {
                            min_x = min_x.min(lb[0]);
                            min_y = min_y.min(lb[1]);
                            max_x = max_x.max(lb[2]);
                            max_y = max_y.max(lb[3]);
                        }
                    }
                    if min_x <= max_x && min_y <= max_y {
                        *bb = [min_x, min_y, max_x, max_y];
                    }
                }
            }
        }

        // Translate shapes, arrows, brackets, and texts stored inside Molecule
        for s in &mut mol.shapes {
            if graphic_set.contains(&s.entity_id()) {
                s.translate(dx, dy);
                moved_any = true;
            }
        }
        for a in &mut mol.arrows {
            if graphic_set.contains(&a.entity_id()) {
                a.translate(dx, dy);
                moved_any = true;
            }
        }
        for b in &mut mol.brackets {
            if graphic_set.contains(&b.entity_id()) {
                b.translate(dx, dy);
                moved_any = true;
            }
        }
        for t in &mut mol.texts {
            if text_set.contains(&t.entity_id()) || graphic_set.contains(&t.entity_id()) {
                t.translate(dx, dy);
                moved_any = true;
            }
        }
    }

    // 2. Move CAD graphic entities in-place using Selectable trait
    for g in &mut doc.graphics {
        let gid = g.entity_id();
        let is_text = matches!(g, GraphicEntity::TextBox { .. });
        if graphic_set.contains(&gid) || (is_text && text_set.contains(&gid)) {
            g.translate(dx, dy);
            moved_any = true;
        }
    }

    // 3. Move document text boxes in-place
    for tb in &mut doc.text_boxes {
        let tid = tb.entity_id();
        if text_set.contains(&tid) || graphic_set.contains(&tid) {
            tb.translate(dx, dy);
            moved_any = true;
        }
    }

    if moved_any {
        doc.raw_xml = None;
        if let Some(ref mut s) = doc.settings {
            s.bounding_box = None;
        }
    }

    moved_any
}

/// In-place translate selected atoms and CAD shapes inside a single `Molecule`.
pub fn translate_selection_in_molecule(
    mol: &mut Molecule,
    atom_ids: &[usize],
    graphic_ids: &[usize],
    text_ids: &[usize],
    dx: f32,
    dy: f32,
) -> bool {
    if !dx.is_finite()
        || !dy.is_finite()
        || (dx == 0.0 && dy == 0.0)
        || (atom_ids.is_empty() && graphic_ids.is_empty() && text_ids.is_empty())
    {
        return false;
    }

    let atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
    let graphic_set: HashSet<usize> = graphic_ids.iter().copied().collect();
    let text_set: HashSet<usize> = text_ids.iter().copied().collect();
    let mut moved_any = false;
    let mut any_atom_moved = false;
    let mut all_atoms_moved = !mol.atoms.is_empty();

    for atom in &mut mol.atoms {
        if atom_set.contains(&atom.id) {
            atom.translate(dx, dy);
            if let Some(ref mut lp) = atom.label_pos {
                lp[0] += dx;
                lp[1] += dy;
            }
            if let Some(ref mut lb) = atom.label_bbox {
                lb[0] += dx;
                lb[1] += dy;
                lb[2] += dx;
                lb[3] += dy;
            }
            any_atom_moved = true;
            moved_any = true;
        } else {
            all_atoms_moved = false;
        }
    }

    if any_atom_moved {
        if let Some(ref mut bb) = mol.bounding_box {
            if all_atoms_moved {
                bb[0] += dx;
                bb[1] += dy;
                bb[2] += dx;
                bb[3] += dy;
            } else {
                let mut min_x = f32::INFINITY;
                let mut min_y = f32::INFINITY;
                let mut max_x = f32::NEG_INFINITY;
                let mut max_y = f32::NEG_INFINITY;
                for a in &mol.atoms {
                    min_x = min_x.min(a.pos[0]);
                    max_x = max_x.max(a.pos[0]);
                    min_y = min_y.min(a.pos[1]);
                    max_y = max_y.max(a.pos[1]);
                    if let Some(lb) = a.label_bbox {
                        min_x = min_x.min(lb[0]);
                        min_y = min_y.min(lb[1]);
                        max_x = max_x.max(lb[2]);
                        max_y = max_y.max(lb[3]);
                    }
                }
                if min_x <= max_x && min_y <= max_y {
                    *bb = [min_x, min_y, max_x, max_y];
                }
            }
        }
    }

    for s in &mut mol.shapes {
        if graphic_set.contains(&s.entity_id()) {
            s.translate(dx, dy);
            moved_any = true;
        }
    }
    for a in &mut mol.arrows {
        if graphic_set.contains(&a.entity_id()) {
            a.translate(dx, dy);
            moved_any = true;
        }
    }
    for b in &mut mol.brackets {
        if graphic_set.contains(&b.entity_id()) {
            b.translate(dx, dy);
            moved_any = true;
        }
    }
    for t in &mut mol.texts {
        if text_set.contains(&t.entity_id()) || graphic_set.contains(&t.entity_id()) {
            t.translate(dx, dy);
            moved_any = true;
        }
    }

    moved_any
}
