//! Template Grid Layout Engine for ChemDraw CTP Template Libraries

use super::types::ParsedRawPage;
use crate::model::{BondType, CdxmlDocument, CdxmlPage, GraphicEntity, Molecule, TextSpan};
use std::collections::HashMap;

/// Arranges multiple CDX pages into an authentic ChemDraw template palette matrix
pub fn layout_template_grid(
    pages: &[ParsedRawPage],
    grid_cols: usize,
    grid_rows: usize,
    doc: &mut CdxmlDocument,
) {
    let total_templates = pages.len();
    let cols = if grid_cols > 0 {
        grid_cols
    } else {
        (total_templates as f32).sqrt().ceil().max(1.0) as usize
    };
    let rows = if grid_rows > 0 {
        grid_rows
    } else {
        (total_templates + cols - 1) / cols
    };

    let cell_w = 96.0f32;
    let cell_h = 96.0f32;
    let margin = 32.0f32;
    let gap = 12.0f32;

    let total_w = margin * 2.0 + (cols as f32) * cell_w + ((cols.saturating_sub(1)) as f32) * gap;
    let total_h = margin * 2.0 + (rows as f32) * cell_h + ((rows.saturating_sub(1)) as f32) * gap;
    doc.page = CdxmlPage {
        id: 1,
        bounds: [0.0, 0.0, total_w, total_h],
        print_margins: [margin, margin, margin, margin],
        width: total_w,
        height: total_h,
    };

    let mut merged_mol = Molecule::new();
    let mut next_graphic_id = 1;

    for (idx, page) in pages.iter().enumerate() {
        let col = idx % cols;
        let row = idx / cols;

        let cell_min_x = margin + (col as f32) * (cell_w + gap);
        let cell_min_y = margin + (row as f32) * (cell_h + gap);
        let cell_max_x = cell_min_x + cell_w;
        let cell_max_y = cell_min_y + cell_h;
        let cell_cx = (cell_min_x + cell_max_x) * 0.5;
        let cell_cy = (cell_min_y + cell_max_y) * 0.5;

        doc.graphics.push(GraphicEntity::Rectangle {
            id: next_graphic_id,
            bounds: [cell_min_x, cell_min_y, cell_max_x, cell_max_y],
            stroke_width: 0.5,
            filled: false,
            dashed: false,
            color_idx: None,
            fill_color_idx: None,
            corner_radius: None,
            shaded: false,
            shadow_size: None,
            shadow_dir: None,
        });
        next_graphic_id += 1;

        let mut min_x = f32::MAX;
        let mut min_y = f32::MAX;
        let mut max_x = f32::MIN;
        let mut max_y = f32::MIN;

        for node in page.nodes.values() {
            min_x = min_x.min(node.pos[0]);
            min_y = min_y.min(node.pos[1]);
            max_x = max_x.max(node.pos[0]);
            max_y = max_y.max(node.pos[1]);
        }
        for c in &page.curves {
            if let GraphicEntity::Curve { points, .. } = c {
                for pt in points {
                    min_x = min_x.min(pt[0]);
                    min_y = min_y.min(pt[1]);
                    max_x = max_x.max(pt[0]);
                    max_y = max_y.max(pt[1]);
                }
            }
        }
        for g in &page.graphics {
            if let GraphicEntity::Rectangle { bounds, .. } = g {
                min_x = min_x.min(bounds[0]);
                min_y = min_y.min(bounds[1]);
                max_x = max_x.max(bounds[2]);
                max_y = max_y.max(bounds[3]);
            }
        }
        for (_, pos, _) in &page.texts {
            min_x = min_x.min(pos[0]);
            min_y = min_y.min(pos[1]);
            max_x = max_x.max(pos[0] + 20.0);
            max_y = max_y.max(pos[1] + 10.0);
        }

        if min_x >= max_x || min_y >= max_y {
            continue;
        }

        let orig_cx = (min_x + max_x) * 0.5;
        let orig_cy = (min_y + max_y) * 0.5;
        let orig_w = (max_x - min_x).max(1.0);
        let orig_h = (max_y - min_y).max(1.0);
        let scale = (cell_w * 0.70 / orig_w).min(cell_h * 0.70 / orig_h).min(1.0);

        let mut id_map: HashMap<u32, usize> = HashMap::new();
        for (&raw_id, raw_node) in &page.nodes {
            let rel_x = (raw_node.pos[0] - orig_cx) * scale;
            let rel_y = (raw_node.pos[1] - orig_cy) * scale;
            let new_pos = [cell_cx + rel_x, cell_cy + rel_y];

            let atom_id = merged_mol.add_atom(raw_node.element.as_str(), new_pos);
            if let Some(atom) = merged_mol.atoms.iter_mut().find(|a| a.id == atom_id) {
                atom.charge = raw_node.charge;
                atom.custom_label = raw_node.label.clone();
            }
            id_map.insert(raw_id, atom_id);
        }

        for raw_bond in &page.bonds {
            if let (Some(&src), Some(&tgt)) = (id_map.get(&raw_bond.begin), id_map.get(&raw_bond.end)) {
                let bond_type = match (raw_bond.order, raw_bond.display) {
                    (2, _) => BondType::Double,
                    (4, _) => BondType::Triple,
                    (8, _) => BondType::Aromatic,
                    (_, 4) => BondType::Wedge,
                    (_, 2) | (_, 3) => BondType::Hash,
                    _ => BondType::Single,
                };
                merged_mol.add_bond(src, tgt, bond_type);
            }
        }

        for c in &page.curves {
            if let GraphicEntity::Curve { points, arrow_head, stroke_width, filled, shaded, closed, dashed, color_idx, fill_color_idx, .. } = c {
                let scaled_pts: Vec<[f32; 2]> = points
                    .iter()
                    .map(|pt| [cell_cx + (pt[0] - orig_cx) * scale, cell_cy + (pt[1] - orig_cy) * scale])
                    .collect();
                doc.graphics.push(GraphicEntity::Curve {
                    id: next_graphic_id,
                    points: scaled_pts,
                    arrow_head: *arrow_head,
                    stroke_width: *stroke_width,
                    filled: *filled,
                    shaded: *shaded,
                    closed: *closed,
                    dashed: *dashed,
                    color_idx: *color_idx,
                    fill_color_idx: *fill_color_idx,
                });
                next_graphic_id += 1;
            }
        }

        for (tid, tpos, ttext) in &page.texts {
            let scaled_pos = [cell_cx + (tpos[0] - orig_cx) * scale, cell_cy + (tpos[1] - orig_cy) * scale];
            doc.text_boxes.push(GraphicEntity::TextBox {
                id: *tid as usize,
                pos: scaled_pos,
                spans: vec![TextSpan {
                    text: ttext.clone(),
                    font_family: None,
                    font_size: (9.0 * scale).clamp(7.0, 14.0),
                    is_subscript: false,
                    is_superscript: false,
                    is_bold: false,
                    is_italic: false,
                    is_underline: false,
                    color_idx: None,
                }],
                bounding_box: None,
                justification: None,
                rotation_deg: 0.0,
                line_height_pt: None,
            });
        }
    }

    doc.molecules.push(merged_mol);
}

