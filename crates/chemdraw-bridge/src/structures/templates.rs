//! ChemDraw authentic template library registry and geometry generator.
//! Provides canonical topologies and vector graphics for ChemDraw template families
//! (Aromatics, Bicyclics, BioDraw, Anatomy, Animals, Labware Clipware, Functional Groups, etc.).

use super::canonical::StructurePrimitive;
use crate::export::svg::export_to_svg;
use crate::model::{BondType, ChemicalStyle, Molecule};
use crate::structures::assembly::PlacedStructureResult;
use flate2::read::DeflateDecoder;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::io::Read;
use std::sync::OnceLock;

fn default_grid_columns() -> usize {
    4
}

/// Represents a single native ChemDraw template (either chemical molecule or vector graphics figure).
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct TemplateItem {
    pub id: String,            // e.g. "aromatics/10", "amino_acids/1"
    pub name: String,          // e.g. "DNA (1)" or "L-Alanine"
    pub category: String,      // e.g. "Advanced BioDraw"
    pub category_slug: String, // e.g. "advanced_biodraw"
    pub item_index: usize,     // 1-based index within category
    #[serde(default = "default_grid_columns")]
    pub grid_columns: usize, // Native .ctp <templategrid NumColumns>
    #[serde(default)]
    pub aliases: Vec<String>, // e.g. ["benzene", "ph"]
    #[serde(default)]
    pub cdxml: String, // Lossless single-page CDXML source of truth
    #[serde(default)]
    pub preview_svg: String, // Pure-Rust RenderScene high-fidelity vector SVG
    #[serde(default)]
    pub is_figure: bool, // True if template contains vector/CAD graphics beyond pure atoms/bonds
    #[serde(default)]
    pub graphic_count: usize, // Count of CDXML graphic/text entities
    pub molecule: Molecule,    // Centered chemical Molecule (atoms & bonds)
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct TemplateCategory {
    pub slug: String,
    pub name: String,
    pub count: usize,
    #[serde(default = "default_grid_columns")]
    pub grid_columns: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TemplateSummary {
    pub id: String,
    pub name: String,
    pub category: String,
    pub category_slug: String,
    pub grid_columns: usize,
    pub atom_count: usize,
    pub bond_count: usize,
    pub shape_count: usize,
    pub is_chemical: bool,
    pub is_figure: bool,
}

impl TemplateItem {
    pub fn atom_count(&self) -> usize {
        self.molecule.atoms.len()
    }

    pub fn bond_count(&self) -> usize {
        self.molecule.bonds.len()
    }

    pub fn shape_count(&self) -> usize {
        if self.graphic_count > 0 {
            self.graphic_count
        } else {
            self.molecule.shapes.len()
        }
    }

    pub fn is_chemical(&self) -> bool {
        !self.molecule.atoms.is_empty()
    }

    pub fn summary(&self) -> TemplateSummary {
        TemplateSummary {
            id: self.id.clone(),
            name: self.name.clone(),
            category: self.category.clone(),
            category_slug: self.category_slug.clone(),
            grid_columns: self.grid_columns,
            atom_count: self.atom_count(),
            bond_count: self.bond_count(),
            shape_count: self.shape_count(),
            is_chemical: self.is_chemical(),
            is_figure: self.is_figure,
        }
    }

    /// Renders dynamic SVG using pure-Rust `RenderScene` CDXML vector emitter (or Molecule fallback).
    pub fn to_svg(&self, style: Option<&ChemicalStyle>) -> String {
        if style.is_none() && !self.preview_svg.is_empty() {
            return self.preview_svg.clone();
        }
        if !self.cdxml.is_empty() {
            if let Ok(doc) = crate::cdxml::parse_cdxml_document(&self.cdxml) {
                return crate::render::render_cdxml_document_to_svg(&doc, true);
            }
        }
        let default_style = ChemicalStyle::default();
        let s = style.unwrap_or(&default_style);
        export_to_svg(&self.molecule, s)
    }

    /// Convert to StructurePrimitive for backwards-compatible 2-primitive placement
    pub fn to_structure_primitive(&self, bond_length: f32) -> Option<StructurePrimitive> {
        if !self.is_chemical() {
            return None;
        }
        let rel: Vec<[f32; 2]> = self.molecule.atoms.iter().map(|a| a.pos).collect();
        let id_map: HashMap<usize, usize> = self
            .molecule
            .atoms
            .iter()
            .enumerate()
            .map(|(i, a)| (a.id, i))
            .collect();
        let bonds: Vec<(usize, usize, BondType, Option<String>)> = self
            .molecule
            .bonds
            .iter()
            .filter_map(|b| {
                let s = id_map.get(&b.source)?;
                let t = id_map.get(&b.target)?;
                Some((*s, *t, b.bond_type, b.double_position.clone()))
            })
            .collect();

        // Calculate scale factor using median bond length (robust against long dative/bridge bonds)
        let scale = if !self.molecule.bonds.is_empty() {
            let med = compute_molecule_median_bond_length(&self.molecule);
            if med > 1e-3 { bond_length / med } else { 1.0 }
        } else {
            1.0
        };

        let scaled_rel: Vec<[f32; 2]> = rel
            .into_iter()
            .map(|p| [p[0] * scale, p[1] * scale])
            .collect();

        // Choose attachment atom: ExternalConnectionPoint first, else peripheral atom (degree <= 2), else 0
        let mut degrees = vec![0usize; self.molecule.atoms.len()];
        for (s, t, _, _) in &bonds {
            degrees[*s] += 1;
            degrees[*t] += 1;
        }
        let attach_idx = self
            .molecule
            .atoms
            .iter()
            .position(|a| {
                a.node_type.as_deref() == Some("ExternalConnectionPoint")
                    || a.external_connection_num.is_some()
            })
            .or_else(|| {
                (0..self.molecule.atoms.len())
                    .filter(|&i| degrees[i] <= 2)
                    .min_by_key(|&i| {
                        let is_hetero = if self.molecule.atoms[i].element != "C"
                            || self.molecule.atoms[i].custom_label.is_some()
                        {
                            1usize
                        } else {
                            0usize
                        };
                        (degrees[i], is_hetero)
                    })
            })
            .unwrap_or(0);

        Some(StructurePrimitive {
            id: self.id.clone(),
            name: self.name.clone(),
            category: self.category.clone(),
            relative_positions: scaled_rel,
            bonds,
            default_attach_idx: Some(attach_idx),
        })
    }
}

/// Computes the median bond length of a molecule, ignoring ultra-short or non-covalent outliers.
pub fn compute_molecule_median_bond_length(mol: &Molecule) -> f32 {
    let id_map: HashMap<usize, [f32; 2]> = mol.atoms.iter().map(|a| (a.id, a.pos)).collect();
    let mut lengths: Vec<f32> = mol
        .bonds
        .iter()
        .filter(|b| !matches!(b.bond_type, BondType::Dative | BondType::Dotted))
        .filter_map(|b| {
            let p1 = id_map.get(&b.source)?;
            let p2 = id_map.get(&b.target)?;
            let d = (p2[0] - p1[0]).hypot(p2[1] - p1[1]);
            if d > 1.0 { Some(d) } else { None }
        })
        .collect();
    if lengths.is_empty() {
        lengths = mol
            .bonds
            .iter()
            .filter_map(|b| {
                let p1 = id_map.get(&b.source)?;
                let p2 = id_map.get(&b.target)?;
                let d = (p2[0] - p1[0]).hypot(p2[1] - p1[1]);
                if d > 1.0 { Some(d) } else { None }
            })
            .collect();
    }
    if lengths.is_empty() {
        return 0.0;
    }
    lengths.sort_by(|a, b| a.partial_cmp(b).unwrap_or(std::cmp::Ordering::Equal));
    lengths[lengths.len() / 2]
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct StampedCdxmlResult {
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
    pub added_graphic_ids: Vec<usize>,
    pub added_text_ids: Vec<usize>,
    pub group_id: Option<usize>,
}

pub fn set_graphic_id(g: &mut crate::model::GraphicEntity, new_id: usize) {
    use crate::model::GraphicEntity::*;
    match g {
        Line { id, .. }
        | Arrow { id, .. }
        | Bracket { id, .. }
        | TextBox { id, .. }
        | Circle { id, .. }
        | Oval { id, .. }
        | Rectangle { id, .. }
        | Arc { id, .. }
        | PlasmidMap { id, .. }
        | Curve { id, .. }
        | Polygon { id, .. }
        | Lobe { id, .. }
        | Image { id, .. }
        | Table { id, .. }
        | Path { id, .. } => *id = new_id,
    }
}

pub fn remap_graphic_colors(
    g: &mut crate::model::GraphicEntity,
    mut remap: impl FnMut(Option<usize>) -> Option<usize>,
) {
    use crate::model::GraphicEntity::*;
    match g {
        Line { color_idx, .. }
        | Arc { color_idx, .. }
        | Polygon { color_idx, .. }
        | Lobe { color_idx, .. }
        | Table { color_idx, .. }
        | Bracket { color_idx, .. } => {
            *color_idx = remap(*color_idx);
        }
        Arrow {
            color_idx,
            fill_color_idx,
            ..
        }
        | Circle {
            color_idx,
            fill_color_idx,
            ..
        }
        | Oval {
            color_idx,
            fill_color_idx,
            ..
        }
        | Rectangle {
            color_idx,
            fill_color_idx,
            ..
        }
        | Curve {
            color_idx,
            fill_color_idx,
            ..
        }
        | Path {
            color_idx,
            fill_color_idx,
            ..
        } => {
            *color_idx = remap(*color_idx);
            *fill_color_idx = remap(*fill_color_idx);
        }
        TextBox { spans, .. } => {
            for sp in spans {
                sp.color_idx = remap(sp.color_idx);
            }
        }
        PlasmidMap { .. } | Image { .. } => {}
    }
}

/// Transforms any `GraphicEntity` in-place around `origin` to `target_center` with `scale` and `angle_rad`.
pub fn transform_graphic_entity_in_place(
    g: &mut crate::model::GraphicEntity,
    origin: [f32; 2],
    target_center: [f32; 2],
    angle_rad: f32,
    scale: f32,
) {
    use crate::model::GraphicEntity;
    let s = if scale.is_finite() && scale > 0.01 {
        scale
    } else {
        1.0
    };
    let (sin_a, cos_a) = angle_rad.sin_cos();
    let xform = |p: [f32; 2]| -> [f32; 2] {
        let dx = (p[0] - origin[0]) * s;
        let dy = (p[1] - origin[1]) * s;
        [
            target_center[0] + dx * cos_a - dy * sin_a,
            target_center[1] + dx * sin_a + dy * cos_a,
        ]
    };
    let xform_box = |b: [f32; 4]| -> [f32; 4] {
        let c = [
            xform([b[0], b[1]]),
            xform([b[2], b[1]]),
            xform([b[2], b[3]]),
            xform([b[0], b[3]]),
        ];
        let min_x = c.iter().map(|p| p[0]).fold(f32::INFINITY, f32::min);
        let min_y = c.iter().map(|p| p[1]).fold(f32::INFINITY, f32::min);
        let max_x = c.iter().map(|p| p[0]).fold(f32::NEG_INFINITY, f32::max);
        let max_y = c.iter().map(|p| p[1]).fold(f32::NEG_INFINITY, f32::max);
        [min_x, min_y, max_x, max_y]
    };

    match g {
        GraphicEntity::Line {
            start,
            end,
            stroke_width,
            ..
        } => {
            *start = xform(*start);
            *end = xform(*end);
            *stroke_width *= s;
        }
        GraphicEntity::Arrow {
            start,
            end,
            head_size,
            stroke_width,
            shaft_spacing,
            head_width,
            head_center_size,
            center,
            ..
        } => {
            *start = xform(*start);
            *end = xform(*end);
            *head_size *= s;
            *stroke_width *= s;
            if let Some(v) = shaft_spacing {
                *v *= s;
            }
            if let Some(v) = head_width {
                *v *= s;
            }
            if let Some(v) = head_center_size {
                *v *= s;
            }
            if let Some(c) = center {
                *c = xform(*c);
            }
        }
        GraphicEntity::Bracket {
            bounds, lip_size, ..
        } => {
            *bounds = xform_box(*bounds);
            if let Some(v) = lip_size {
                *v *= s;
            }
        }
        GraphicEntity::TextBox {
            pos,
            spans,
            bounding_box,
            rotation_deg,
            line_height_pt,
            max_width,
            ..
        } => {
            *pos = xform(*pos);
            for sp in spans {
                sp.font_size *= s;
            }
            if let Some(bb) = bounding_box {
                *bb = xform_box(*bb);
            }
            *rotation_deg += angle_rad.to_degrees();
            if let Some(lh) = line_height_pt {
                *lh *= s;
            }
            if let Some(mw) = max_width {
                *mw *= s;
            }
        }
        GraphicEntity::Circle {
            center,
            radius,
            stroke_width,
            ..
        } => {
            *center = xform(*center);
            *radius *= s;
            *stroke_width *= s;
        }
        GraphicEntity::Oval {
            center,
            radius_x,
            radius_y,
            stroke_width,
            rotation,
            basis_u,
            basis_v,
            ..
        } => {
            *center = xform(*center);
            *stroke_width *= s;
            if let (Some(u), Some(v)) = (basis_u.as_mut(), basis_v.as_mut()) {
                let ux = u[0] * s;
                let uy = u[1] * s;
                *u = [ux * cos_a - uy * sin_a, ux * sin_a + uy * cos_a];
                let vx = v[0] * s;
                let vy = v[1] * s;
                *v = [vx * cos_a - vy * sin_a, vx * sin_a + vy * cos_a];
                *radius_x = (u[0] * u[0] + u[1] * u[1]).sqrt();
                *radius_y = (v[0] * v[0] + v[1] * v[1]).sqrt();
            } else {
                *radius_x *= s;
                *radius_y *= s;
            }
            *rotation += angle_rad;
        }
        GraphicEntity::Rectangle {
            id,
            bounds,
            stroke_width,
            filled,
            shaded,
            color_idx,
            fill_color_idx,
            corner_radius,
            shadow_size,
            ..
        } => {
            if angle_rad.abs() > 1e-4 && corner_radius.unwrap_or(0.0) <= 0.1 {
                let b = *bounds;
                let pts = vec![
                    xform([b[0], b[1]]),
                    xform([b[2], b[1]]),
                    xform([b[2], b[3]]),
                    xform([b[0], b[3]]),
                ];
                *g = GraphicEntity::Polygon {
                    id: *id,
                    points: pts,
                    stroke_width: *stroke_width * s,
                    filled: *filled,
                    shaded: *shaded,
                    color_idx: fill_color_idx.or(*color_idx),
                };
            } else {
                *bounds = xform_box(*bounds);
                *stroke_width *= s;
                if let Some(cr) = corner_radius {
                    *cr *= s;
                }
                if let Some(ss) = shadow_size {
                    *ss *= s;
                }
            }
        }
        GraphicEntity::Arc {
            center,
            radius,
            start_angle,
            end_angle,
            stroke_width,
            ..
        } => {
            *center = xform(*center);
            *radius *= s;
            *stroke_width *= s;
            *start_angle += angle_rad;
            *end_angle += angle_rad;
        }
        GraphicEntity::PlasmidMap { center, radius, .. } => {
            *center = xform(*center);
            *radius *= s;
        }
        GraphicEntity::Curve {
            points,
            stroke_width,
            ..
        } => {
            for pt in points {
                *pt = xform(*pt);
            }
            *stroke_width *= s;
        }
        GraphicEntity::Polygon {
            points,
            stroke_width,
            ..
        } => {
            for pt in points {
                *pt = xform(*pt);
            }
            *stroke_width *= s;
        }
        GraphicEntity::Lobe {
            base,
            tip,
            stroke_width,
            ..
        } => {
            *base = xform(*base);
            *tip = xform(*tip);
            *stroke_width *= s;
        }
        GraphicEntity::Image { bounds, .. } => {
            *bounds = xform_box(*bounds);
        }
        GraphicEntity::Table {
            bounds,
            stroke_width,
            ..
        } => {
            *bounds = xform_box(*bounds);
            *stroke_width *= s;
        }
        GraphicEntity::Path {
            d,
            bounds,
            offset,
            stroke_width,
            ..
        } => {
            let orig_min_x = bounds[0].min(bounds[2]);
            let orig_min_y = bounds[1].min(bounds[3]);
            // Shift path relative to template origin before rotating/scaling
            let (new_d, new_start, new_end) = transform_svg_path_rust(
                d,
                s,
                angle_rad,
                orig_min_x - origin[0],
                orig_min_y - origin[1],
                target_center,
            );
            *d = new_d;
            *bounds = [new_start[0], new_start[1], new_end[0], new_end[1]];
            *offset = [new_start[0], new_start[1]];
            *stroke_width *= s;
        }
    }
}

/// Reflects any `GraphicEntity` in-place across `center[0]` (`flip_x`) and/or `center[1]` (`flip_y`).
pub fn flip_graphic_entity_in_place(
    g: &mut crate::model::GraphicEntity,
    center: [f32; 2],
    flip_x: bool,
    flip_y: bool,
) {
    use crate::model::{ArrowType, GraphicEntity};
    if !flip_x && !flip_y {
        return;
    }
    let sx = if flip_x { -1.0 } else { 1.0 };
    let sy = if flip_y { -1.0 } else { 1.0 };
    let reflect = |p: [f32; 2]| -> [f32; 2] {
        [
            center[0] + (p[0] - center[0]) * sx,
            center[1] + (p[1] - center[1]) * sy,
        ]
    };
    let reflect_box = |b: [f32; 4]| -> [f32; 4] {
        let p0 = reflect([b[0], b[1]]);
        let p1 = reflect([b[2], b[3]]);
        [
            p0[0].min(p1[0]),
            p0[1].min(p1[1]),
            p0[0].max(p1[0]),
            p0[1].max(p1[1]),
        ]
    };
    let mirrored_handedness = flip_x ^ flip_y;

    match g {
        GraphicEntity::Line { start, end, .. } => {
            *start = reflect(*start);
            *end = reflect(*end);
        }
        GraphicEntity::Arrow {
            start,
            end,
            center: arc_center,
            arrow_type,
            ..
        } => {
            *start = reflect(*start);
            *end = reflect(*end);
            if let Some(c) = arc_center {
                *c = reflect(*c);
            }
            if mirrored_handedness {
                *arrow_type = match *arrow_type {
                    ArrowType::HalfLeft => ArrowType::HalfRight,
                    ArrowType::HalfRight => ArrowType::HalfLeft,
                    other => other,
                };
            }
        }
        GraphicEntity::Bracket { bounds, .. } => {
            *bounds = reflect_box(*bounds);
        }
        GraphicEntity::TextBox {
            pos,
            bounding_box,
            rotation_deg,
            ..
        } => {
            *pos = reflect(*pos);
            if let Some(bb) = bounding_box {
                *bb = reflect_box(*bb);
            }
            if mirrored_handedness {
                *rotation_deg = -*rotation_deg;
            }
        }
        GraphicEntity::Circle { center: c, .. } | GraphicEntity::PlasmidMap { center: c, .. } => {
            *c = reflect(*c);
        }
        GraphicEntity::Oval {
            center: c,
            rotation,
            basis_u,
            basis_v,
            ..
        } => {
            *c = reflect(*c);
            if let Some(u) = basis_u.as_mut() {
                *u = [u[0] * sx, u[1] * sy];
            }
            if let Some(v) = basis_v.as_mut() {
                *v = [v[0] * sx, v[1] * sy];
            }
            if mirrored_handedness {
                *rotation = -*rotation;
            }
        }
        GraphicEntity::Rectangle {
            bounds, shadow_dir, ..
        } => {
            *bounds = reflect_box(*bounds);
            if let Some(sd) = shadow_dir.as_mut() {
                *sd = [sd[0] * sx, sd[1] * sy];
            }
        }
        GraphicEntity::Arc {
            center: c,
            start_angle,
            end_angle,
            ..
        } => {
            *c = reflect(*c);
            let reflect_angle = |mut a: f32| -> f32 {
                if flip_x {
                    a = std::f32::consts::PI - a;
                }
                if flip_y {
                    a = -a;
                }
                a
            };
            let s = reflect_angle(*start_angle);
            let e = reflect_angle(*end_angle);
            if mirrored_handedness {
                *start_angle = e;
                *end_angle = s;
            } else {
                *start_angle = s;
                *end_angle = e;
            }
        }
        GraphicEntity::Curve { points, .. } | GraphicEntity::Polygon { points, .. } => {
            for pt in points {
                *pt = reflect(*pt);
            }
        }
        GraphicEntity::Lobe { base, tip, .. } => {
            *base = reflect(*base);
            *tip = reflect(*tip);
        }
        GraphicEntity::Image { bounds, .. } | GraphicEntity::Table { bounds, .. } => {
            *bounds = reflect_box(*bounds);
        }
        GraphicEntity::Path { bounds, offset, .. } => {
            let nb = reflect_box(*bounds);
            *bounds = nb;
            *offset = [nb[0], nb[1]];
        }
    }
}

/// Stamps a lossless single-page `CDXML` template into `target_doc` and syncs `target_mol`,
/// remapping `<colortable>` indices cleanly, preserving 3D `Shaded`/`FadePercent` gradients and `Z`-order,
/// and optionally grouping all stamped entities into a cohesive `ElementGroup`.
pub fn stamp_cdxml_into_document(
    target_doc: &mut crate::model::CdxmlDocument,
    target_mol: &mut Molecule,
    template_cdxml: &str,
    center: [f32; 2],
    angle_rad: f32,
    scale: f32,
    target_bond_length: Option<f32>,
    create_group: bool,
) -> Result<StampedCdxmlResult, String> {
    use crate::selection::Selectable;
    let src_doc = crate::cdxml::parse_cdxml_document(template_cdxml)
        .map_err(|e| format!("Failed to parse template CDXML: {}", e))?;

    let [b0, b1, b2, b3] = crate::export::cdxml::compute_document_logical_bounds(&src_doc);
    let origin = [(b0 + b2) * 0.5, (b1 + b3) * 0.5];

    let mut eff_scale = if scale.is_finite() && scale > 0.01 {
        scale
    } else {
        1.0
    };
    if let Some(tbl) = target_bond_length {
        if src_doc.graphics.is_empty() && !src_doc.molecules.is_empty() {
            let merged_src = src_doc.merged_molecule();
            let med = compute_molecule_median_bond_length(&merged_src);
            if med > 1.0 {
                eff_scale *= tbl / med;
            }
        }
    }

    // 1. Merge color_table and build slot remapper (Slot 0=Black, 1=White, >=2 -> color_table[slot-2])
    let mut slot_map: Vec<usize> = Vec::with_capacity(src_doc.color_table.len());
    for col in &src_doc.color_table {
        if let Some(existing_idx) = target_doc.color_table.iter().position(|c| {
            (c[0] - col[0]).abs() < 1e-4
                && (c[1] - col[1]).abs() < 1e-4
                && (c[2] - col[2]).abs() < 1e-4
        }) {
            slot_map.push(existing_idx + 2);
        } else {
            target_doc.color_table.push(*col);
            slot_map.push(target_doc.color_table.len() - 1 + 2);
        }
    }
    let remap_slot = |idx_opt: Option<usize>| -> Option<usize> {
        let idx = idx_opt?;
        if idx < 2 {
            Some(idx)
        } else {
            slot_map.get(idx - 2).copied().or(Some(idx))
        }
    };

    for (k, v) in &src_doc.font_table {
        target_doc
            .font_table
            .entry(k.clone())
            .or_insert_with(|| v.clone());
    }

    // 2. Compute unique base IDs and monotonic Z order above existing document items
    let mut next_entity_id = 1usize;
    for g in &target_doc.graphics {
        next_entity_id = next_entity_id.max(g.entity_id() + 1);
    }
    for tb in &target_doc.text_boxes {
        next_entity_id = next_entity_id.max(tb.entity_id() + 1);
    }
    for s in &target_mol.shapes {
        next_entity_id = next_entity_id.max(s.id + 1);
    }
    for a in &target_mol.arrows {
        next_entity_id = next_entity_id.max(a.id + 1);
    }
    for b in &target_mol.brackets {
        next_entity_id = next_entity_id.max(b.id + 1);
    }
    for t in &target_mol.texts {
        next_entity_id = next_entity_id.max(t.id + 1);
    }

    let mut next_atom_id = target_mol
        .atoms
        .iter()
        .map(|a| a.id)
        .chain(
            target_doc
                .molecules
                .iter()
                .flat_map(|m| m.atoms.iter().map(|a| a.id)),
        )
        .max()
        .unwrap_or(0)
        + 1;
    let mut next_bond_id = target_mol
        .bonds
        .iter()
        .map(|b| b.id)
        .chain(
            target_doc
                .molecules
                .iter()
                .flat_map(|m| m.bonds.iter().map(|b| b.id)),
        )
        .max()
        .unwrap_or(0)
        + 1;
    let next_z = target_doc
        .graphic_zs
        .iter()
        .copied()
        .chain(
            target_doc
                .molecules
                .iter()
                .flat_map(|m| m.atoms.iter().map(|a| a.z)),
        )
        .chain(
            target_doc
                .molecules
                .iter()
                .flat_map(|m| m.bonds.iter().map(|b| b.z)),
        )
        .max()
        .unwrap_or(10)
        + 10;

    let min_src_z = src_doc
        .graphic_zs
        .iter()
        .copied()
        .chain(
            src_doc
                .molecules
                .iter()
                .flat_map(|m| m.atoms.iter().map(|a| a.z)),
        )
        .chain(
            src_doc
                .molecules
                .iter()
                .flat_map(|m| m.bonds.iter().map(|b| b.z)),
        )
        .min()
        .unwrap_or(0);

    let mut res = StampedCdxmlResult::default();
    let (sin_a, cos_a) = angle_rad.sin_cos();
    let xform_pt = |p: [f32; 2]| -> [f32; 2] {
        let dx = (p[0] - origin[0]) * eff_scale;
        let dy = (p[1] - origin[1]) * eff_scale;
        [
            center[0] + dx * cos_a - dy * sin_a,
            center[1] + dx * sin_a + dy * cos_a,
        ]
    };

    // 3. Transform and append molecules into target_doc.molecules[0]
    let mut max_added_z = next_z;
    if !src_doc.molecules.is_empty() {
        if target_doc.molecules.is_empty() {
            target_doc.molecules.push(Molecule::new());
        }
        let dst_mol = &mut target_doc.molecules[0];
        for sm in &src_doc.molecules {
            let mut atom_id_map = HashMap::new();
            for a in &sm.atoms {
                if !a.visible {
                    continue;
                }
                let aid = next_atom_id;
                next_atom_id += 1;
                atom_id_map.insert(a.id, aid);
                let mut ca = a.clone();
                ca.id = aid;
                ca.pos = xform_pt(a.pos);
                ca.label_pos = None;
                ca.label_bbox = None;
                if let Some(ls) = &mut ca.label_size {
                    *ls *= eff_scale;
                }
                for sp in &mut ca.formatted_spans {
                    sp.font_size *= eff_scale;
                    sp.color_idx = remap_slot(sp.color_idx);
                }
                ca.z = next_z + a.z.saturating_sub(min_src_z);
                max_added_z = max_added_z.max(ca.z);
                dst_mol.atoms.push(ca);
                res.added_atom_ids.push(aid);
            }
            for b in &sm.bonds {
                if let (Some(&ns), Some(&nt)) =
                    (atom_id_map.get(&b.source), atom_id_map.get(&b.target))
                {
                    let bid = next_bond_id;
                    next_bond_id += 1;
                    let mut cb = b.clone();
                    cb.id = bid;
                    cb.source = ns;
                    cb.target = nt;
                    cb.crossing_bond_ids.clear();
                    if let Some(lw) = &mut cb.line_width {
                        *lw *= eff_scale;
                    }
                    if let Some(bw) = &mut cb.bold_width {
                        *bw *= eff_scale;
                    }
                    cb.z = next_z + b.z.saturating_sub(min_src_z);
                    max_added_z = max_added_z.max(cb.z);
                    dst_mol.bonds.push(cb);
                    res.added_bond_ids.push(bid);
                }
            }
        }
        dst_mol.next_atom_id = next_atom_id;
        dst_mol.next_bond_id = next_bond_id;
    }

    // 4. Transform and append graphics in exact relative Z-order
    let mut group_arrow_ids = Vec::new();
    let mut group_bracket_ids = Vec::new();
    let mut group_shape_ids = Vec::new();

    for (idx, g_src) in src_doc.graphics.iter().enumerate() {
        let mut g = g_src.clone();
        let gid = next_entity_id;
        next_entity_id += 1;
        set_graphic_id(&mut g, gid);
        remap_graphic_colors(&mut g, remap_slot);
        transform_graphic_entity_in_place(&mut g, origin, center, angle_rad, eff_scale);

        let src_z = src_doc
            .graphic_zs
            .get(idx)
            .copied()
            .unwrap_or(min_src_z + idx);
        let gz = next_z + src_z.saturating_sub(min_src_z);
        max_added_z = max_added_z.max(gz);

        match &g {
            crate::model::GraphicEntity::Arrow { .. } => group_arrow_ids.push(gid),
            crate::model::GraphicEntity::Bracket { .. } => group_bracket_ids.push(gid),
            crate::model::GraphicEntity::TextBox { .. } => res.added_text_ids.push(gid),
            _ => group_shape_ids.push(gid),
        }
        if !matches!(&g, crate::model::GraphicEntity::TextBox { .. }) {
            res.added_graphic_ids.push(gid);
        }
        target_doc.graphics.push(g);
        target_doc.graphic_zs.push(gz);
    }

    // 5. Transform and append standalone text_boxes
    for tb_src in &src_doc.text_boxes {
        let mut tb = tb_src.clone();
        let tid = next_entity_id;
        next_entity_id += 1;
        set_graphic_id(&mut tb, tid);
        remap_graphic_colors(&mut tb, remap_slot);
        transform_graphic_entity_in_place(&mut tb, origin, center, angle_rad, eff_scale);
        target_doc.text_boxes.push(tb);
        res.added_text_ids.push(tid);
    }

    let _ = max_added_z;
    target_doc.raw_xml = None;

    // 6. Rebuild merged_molecule while preserving existing groups and adding cohesive ElementGroup
    let mut existing_groups = target_mol.groups.clone();
    let total_added =
        res.added_atom_ids.len() + res.added_graphic_ids.len() + res.added_text_ids.len();
    if create_group && total_added > 1 {
        let next_gid = existing_groups.iter().map(|g| g.id).max().unwrap_or(0) + 1;
        existing_groups.push(crate::model::ElementGroup {
            id: next_gid,
            atom_ids: res.added_atom_ids.clone(),
            bond_ids: res.added_bond_ids.clone(),
            arrow_ids: group_arrow_ids,
            bracket_ids: group_bracket_ids,
            text_ids: res.added_text_ids.clone(),
            shape_ids: group_shape_ids,
        });
        res.group_id = Some(next_gid);
    }

    let mut next_merged = target_doc.merged_molecule();
    next_merged.groups = existing_groups;
    *target_mol = next_merged;

    Ok(res)
}

pub(crate) fn transform_svg_path_rust(
    d: &str,
    scale: f32,
    angle: f32,
    orig_min_x: f32,
    orig_min_y: f32,
    anchor: [f32; 2],
) -> (String, [f32; 2], [f32; 2]) {
    let cos_a = angle.cos();
    let sin_a = angle.sin();
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    let mut tokens = Vec::new();
    let mut cur_num = String::new();
    let mut cur_cmd = None;
    let mut cmd_pts: Vec<(char, Vec<f32>)> = Vec::new();

    for ch in d.chars() {
        if ch.is_ascii_alphabetic() {
            if let Some(cmd) = cur_cmd {
                if !cur_num.is_empty() {
                    if let Ok(n) = cur_num.trim().parse::<f32>() {
                        tokens.push(n);
                    }
                    cur_num.clear();
                }
                cmd_pts.push((cmd, std::mem::take(&mut tokens)));
            }
            cur_cmd = Some(ch);
        } else if ch == ',' || ch.is_whitespace() {
            if !cur_num.is_empty() {
                if let Ok(n) = cur_num.trim().parse::<f32>() {
                    tokens.push(n);
                }
                cur_num.clear();
            }
        } else if ch == '-' {
            if !cur_num.is_empty() {
                if let Ok(n) = cur_num.trim().parse::<f32>() {
                    tokens.push(n);
                }
                cur_num.clear();
            }
            cur_num.push(ch);
        } else {
            cur_num.push(ch);
        }
    }
    if let Some(cmd) = cur_cmd {
        if !cur_num.is_empty() {
            if let Ok(n) = cur_num.trim().parse::<f32>() {
                tokens.push(n);
            }
        }
        cmd_pts.push((cmd, tokens));
    }

    let mut transformed_cmds: Vec<(char, Vec<[f32; 2]>)> = Vec::new();
    for (cmd, nums) in cmd_pts {
        let mut pts = Vec::new();
        let mut i = 0;
        while i + 1 < nums.len() {
            let x = nums[i];
            let y = nums[i + 1];
            let tx = orig_min_x + x;
            let ty = orig_min_y + y;
            let sx = tx * scale;
            let sy = ty * scale;
            let rx = sx * cos_a - sy * sin_a;
            let ry = sx * sin_a + sy * cos_a;
            let wx = anchor[0] + rx;
            let wy = anchor[1] + ry;
            min_x = min_x.min(wx);
            max_x = max_x.max(wx);
            min_y = min_y.min(wy);
            max_y = max_y.max(wy);
            pts.push([wx, wy]);
            i += 2;
        }
        transformed_cmds.push((cmd, pts));
    }

    if min_x.is_infinite() {
        min_x = anchor[0];
        max_x = anchor[0];
        min_y = anchor[1];
        max_y = anchor[1];
    }

    let mut out_d = String::new();
    for (cmd, pts) in transformed_cmds {
        out_d.push(cmd);
        out_d.push(' ');
        for (idx, pt) in pts.iter().enumerate() {
            if idx > 0 {
                out_d.push_str(", ");
            }
            let lx = pt[0] - min_x;
            let ly = pt[1] - min_y;
            out_d.push_str(&format!("{:.2} {:.2}", lx, ly));
        }
        out_d.push(' ');
    }

    (out_d.trim().to_string(), [min_x, min_y], [max_x, max_y])
}

/// Stamps a template independently into target molecule at coordinates `at`, with optional rotation `angle_rad` and `scale`.
/// Guarantees that target molecule's existing topology is untouched (non-destructive independent fragment).
pub fn stamp_template_to_molecule(
    mol: &mut Molecule,
    template: &TemplateItem,
    at: [f32; 2],
    angle_rad: f32,
    scale: f32,
) -> PlacedStructureResult {
    let cos_a = angle_rad.cos();
    let sin_a = angle_rad.sin();
    let s = if scale <= 0.0 { 1.0 } else { scale };

    let mut id_map = HashMap::new();
    let mut new_atom_ids = Vec::with_capacity(template.molecule.atoms.len());
    let mut new_bond_ids = Vec::with_capacity(template.molecule.bonds.len());

    // 1. Transform and insert atoms
    for atom in &template.molecule.atoms {
        let sx = atom.pos[0] * s;
        let sy = atom.pos[1] * s;
        let rx = sx * cos_a - sy * sin_a;
        let ry = sx * sin_a + sy * cos_a;
        let final_pos = [at[0] + rx, at[1] + ry];

        let new_id = mol.add_atom(atom.element.clone(), final_pos);
        if let Some(target_atom) = mol.get_atom_mut(new_id) {
            target_atom.charge = atom.charge;
            target_atom.custom_label = atom.custom_label.clone();
            target_atom.explicit_hydrogens = atom.explicit_hydrogens;
        }
        id_map.insert(atom.id, new_id);
        new_atom_ids.push(new_id);
    }

    // 2. Transform and insert bonds
    for bond in &template.molecule.bonds {
        if let (Some(&new_src), Some(&new_tgt)) =
            (id_map.get(&bond.source), id_map.get(&bond.target))
        {
            let new_bid = mol.add_bond(new_src, new_tgt, bond.bond_type);
            if let Some(target_bond) = mol.get_bond_mut(new_bid) {
                target_bond.double_position = bond.double_position.clone();
                target_bond.color = bond.color;
            }
            new_bond_ids.push(new_bid);
        }
    }

    // 3. Transform and insert vector shapes, arrows, brackets, and texts (from molecule or extracted on-demand from lossless cdxml)
    let fallback_mol = if template.molecule.shapes.is_empty()
        && template.molecule.arrows.is_empty()
        && template.molecule.brackets.is_empty()
        && !template.cdxml.is_empty()
        && template.graphic_count > 0
    {
        if let Ok(doc) = crate::cdxml::parse_cdxml_document(&template.cdxml) {
            let mut merged = doc.merged_molecule();
            let [b0, b1, b2, b3] = crate::export::cdxml::compute_document_logical_bounds(&doc);
            let cx = (b0 + b2) * 0.5;
            let cy = (b1 + b3) * 0.5;
            for sh in &mut merged.shapes {
                sh.start_pos[0] -= cx;
                sh.start_pos[1] -= cy;
                sh.end_pos[0] -= cx;
                sh.end_pos[1] -= cy;
            }
            for arr in &mut merged.arrows {
                arr.start_pos[0] -= cx;
                arr.start_pos[1] -= cy;
                arr.end_pos[0] -= cx;
                arr.end_pos[1] -= cy;
            }
            for br in &mut merged.brackets {
                br.start_pos[0] -= cx;
                br.start_pos[1] -= cy;
                br.end_pos[0] -= cx;
                br.end_pos[1] -= cy;
            }
            for t in &mut merged.texts {
                t.pos[0] -= cx;
                t.pos[1] -= cy;
            }
            for col in &doc.color_table {
                if !mol.color_table.iter().any(|c| {
                    (c[0] - col[0]).abs() < 1e-3
                        && (c[1] - col[1]).abs() < 1e-3
                        && (c[2] - col[2]).abs() < 1e-3
                }) {
                    mol.color_table.push(*col);
                }
            }
            Some(merged)
        } else {
            None
        }
    } else {
        None
    };

    let src_mol = fallback_mol.as_ref().unwrap_or(&template.molecule);

    for shape in &src_mol.shapes {
        let mut new_shape = shape.clone();
        new_shape.id = mol.shapes.len() + 1;

        if let Some(ref d) = shape.svg_path {
            let orig_min_x = shape.start_pos[0].min(shape.end_pos[0]);
            let orig_min_y = shape.start_pos[1].min(shape.end_pos[1]);
            let (new_d, new_start, new_end) =
                transform_svg_path_rust(d, s, angle_rad, orig_min_x, orig_min_y, at);
            new_shape.start_pos = new_start;
            new_shape.end_pos = new_end;
            new_shape.svg_path = Some(new_d);
        } else {
            let s1x = shape.start_pos[0] * s;
            let s1y = shape.start_pos[1] * s;
            let r1x = s1x * cos_a - s1y * sin_a;
            let r1y = s1x * sin_a + s1y * cos_a;
            new_shape.start_pos = [at[0] + r1x, at[1] + r1y];

            let s2x = shape.end_pos[0] * s;
            let s2y = shape.end_pos[1] * s;
            let r2x = s2x * cos_a - s2y * sin_a;
            let r2y = s2x * sin_a + s2y * cos_a;
            new_shape.end_pos = [at[0] + r2x, at[1] + r2y];
        }

        mol.shapes.push(new_shape);
    }

    for arr in &src_mol.arrows {
        let mut new_arr = arr.clone();
        new_arr.id = mol.arrows.len() + 1;
        let s1x = arr.start_pos[0] * s;
        let s1y = arr.start_pos[1] * s;
        new_arr.start_pos = [
            at[0] + s1x * cos_a - s1y * sin_a,
            at[1] + s1x * sin_a + s1y * cos_a,
        ];
        let s2x = arr.end_pos[0] * s;
        let s2y = arr.end_pos[1] * s;
        new_arr.end_pos = [
            at[0] + s2x * cos_a - s2y * sin_a,
            at[1] + s2x * sin_a + s2y * cos_a,
        ];
        mol.arrows.push(new_arr);
    }

    for br in &src_mol.brackets {
        let mut new_br = br.clone();
        new_br.id = mol.brackets.len() + 1;
        let s1x = br.start_pos[0] * s;
        let s1y = br.start_pos[1] * s;
        new_br.start_pos = [
            at[0] + s1x * cos_a - s1y * sin_a,
            at[1] + s1x * sin_a + s1y * cos_a,
        ];
        let s2x = br.end_pos[0] * s;
        let s2y = br.end_pos[1] * s;
        new_br.end_pos = [
            at[0] + s2x * cos_a - s2y * sin_a,
            at[1] + s2x * sin_a + s2y * cos_a,
        ];
        mol.brackets.push(new_br);
    }

    // 4. Transform and insert texts
    for text in &src_mol.texts {
        let mut new_text = text.clone();
        new_text.id = mol.texts.len() + 1;
        let tx = text.pos[0] * s;
        let ty = text.pos[1] * s;
        let rtx = tx * cos_a - ty * sin_a;
        let rty = tx * sin_a + ty * cos_a;
        new_text.pos = [at[0] + rtx, at[1] + rty];
        mol.texts.push(new_text);
    }

    // 5. Merge color table
    for col in &template.molecule.color_table {
        if !mol.color_table.iter().any(|c| {
            (c[0] - col[0]).abs() < 1e-3
                && (c[1] - col[1]).abs() < 1e-3
                && (c[2] - col[2]).abs() < 1e-3
        }) {
            mol.color_table.push(*col);
        }
    }

    PlacedStructureResult {
        new_atom_ids,
        new_bond_ids,
        modified_bond_ids: Vec::new(),
    }
}

// Built-in binary templates registry storage
struct TemplateRegistry {
    templates: Vec<TemplateItem>,
    categories: Vec<TemplateCategory>,
    id_map: HashMap<String, usize>,
}

static REGISTRY: OnceLock<TemplateRegistry> = OnceLock::new();

fn get_registry() -> &'static TemplateRegistry {
    REGISTRY.get_or_init(|| {
        const BIN_BYTES: &[u8] = include_bytes!("../../resources/builtin_templates.bin");
        if BIN_BYTES.is_empty() {
            return TemplateRegistry {
                templates: Vec::new(),
                categories: Vec::new(),
                id_map: HashMap::new(),
            };
        }
        let mut decoder = DeflateDecoder::new(BIN_BYTES);
        let mut decompressed = Vec::new();
        decoder
            .read_to_end(&mut decompressed)
            .expect("Failed to decompress builtin_templates.bin");
        let templates: Vec<TemplateItem> = serde_json::from_slice(&decompressed)
            .expect("Failed to deserialize builtin_templates.bin");

        let mut id_map = HashMap::new();
        let mut cat_map: HashMap<String, (String, usize, usize)> = HashMap::new();

        for (idx, tmpl) in templates.iter().enumerate() {
            id_map.entry(tmpl.id.to_lowercase()).or_insert(idx);
            id_map
                .entry(tmpl.id.replace('/', ":").to_lowercase())
                .or_insert(idx);
            id_map
                .entry(format!("template_{}", tmpl.id.replace('/', "_")).to_lowercase())
                .or_insert(idx);
            id_map.entry(tmpl.name.to_lowercase()).or_insert(idx);

            for alias in &tmpl.aliases {
                id_map.entry(alias.to_lowercase()).or_insert(idx);
                id_map
                    .entry(format!("template_{}", alias).to_lowercase())
                    .or_insert(idx);
            }

            let entry = cat_map
                .entry(tmpl.category_slug.clone())
                .or_insert_with(|| (tmpl.category.clone(), 0, tmpl.grid_columns.max(1)));
            entry.1 += 1;
        }

        let mut categories = Vec::new();
        for (slug, (name, count, grid_columns)) in cat_map {
            categories.push(TemplateCategory {
                slug,
                name,
                count,
                grid_columns,
            });
        }
        categories.sort_by(|a, b| a.slug.cmp(&b.slug));

        TemplateRegistry {
            templates,
            categories,
            id_map,
        }
    })
}

/// Retrieves a template item by ID, alias, or human-readable name.
pub fn get_template(id_or_alias: &str) -> Option<&'static TemplateItem> {
    let reg = get_registry();
    let key = id_or_alias.trim().to_lowercase();
    let stripped = key.strip_prefix("template_").unwrap_or(&key);

    if let Some(&idx) = reg.id_map.get(&key) {
        return reg.templates.get(idx);
    }
    if let Some(&idx) = reg.id_map.get(stripped) {
        return reg.templates.get(idx);
    }
    None
}

/// Lists all template categories.
pub fn list_template_categories() -> Vec<TemplateCategory> {
    get_registry().categories.clone()
}

/// Lists available template category name strings.
pub fn list_template_category_names() -> Vec<String> {
    list_template_categories()
        .into_iter()
        .map(|c| c.name)
        .collect()
}

/// Lists all templates, optionally filtered by category slug.
pub fn list_templates_in_category(category_slug: Option<&str>) -> Vec<&'static TemplateItem> {
    let reg = get_registry();
    match category_slug {
        Some(slug) => {
            let s = slug.trim().to_lowercase();
            reg.templates
                .iter()
                .filter(|t| t.category_slug == s || t.category.to_lowercase() == s)
                .collect()
        }
        None => reg.templates.iter().collect(),
    }
}

/// Searches templates matching keyword in id, name, or aliases.
pub fn search_templates(query: &str) -> Vec<&'static TemplateItem> {
    let reg = get_registry();
    let q = query.trim().to_lowercase();
    if q.is_empty() {
        return reg.templates.iter().collect();
    }
    reg.templates
        .iter()
        .filter(|t| {
            t.id.to_lowercase().contains(&q)
                || t.name.to_lowercase().contains(&q)
                || t.category.to_lowercase().contains(&q)
                || t.aliases.iter().any(|a| a.to_lowercase().contains(&q))
        })
        .collect()
}

/// Retrieves a registered template primitive by identifier.
/// First checks fast-path canonical primitives, then falls back to full built-in registry.
pub fn get_template_primitive(id: &str, bond_length: f32) -> Option<StructurePrimitive> {
    let key = id.trim().to_lowercase();
    let key = key.strip_prefix("template_").unwrap_or(&key);

    match key {
        // --- Functional Groups & Common Substituents ---
        "phenyl" | "ph" => {
            let mut prim = super::canonical::generate_canonical_ring(
                super::canonical::RingToolKind::Benzene,
                bond_length,
            );
            prim.id = "template_phenyl".to_string();
            prim.name = "Phenyl (-Ph)".to_string();
            prim.category = "Functional Groups".to_string();
            prim.default_attach_idx = Some(0);
            Some(prim)
        }
        "tertbutyl" | "tbu" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],
                [0.0, -bond_length],
                [bond_length * cos30, bond_length * sin30],
                [-bond_length * cos30, bond_length * sin30],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
                (0, 3, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_tertbutyl".to_string(),
                name: "tert-Butyl (-tBu)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "isopropyl" | "ipr" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],
                [bond_length * cos30, -bond_length * sin30],
                [-bond_length * cos30, -bond_length * sin30],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_isopropyl".to_string(),
                name: "Isopropyl (-iPr)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "acetyl" | "ac" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],                                  // C(=O)
                [-bond_length * cos30, bond_length * sin30], // =O
                [bond_length * cos30, bond_length * sin30],  // -CH3
            ];
            let bonds = vec![
                (0, 1, BondType::Double, Some("Right".to_string())),
                (0, 2, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_acetyl".to_string(),
                name: "Acetyl (-Ac)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "adamantane" => {
            let d = bond_length * 0.7;
            let rel = vec![
                [0.0, -d * 1.5],
                [-d, -d * 0.7],
                [d, -d * 0.7],
                [0.0, 0.0],
                [-d * 1.4, d * 0.4],
                [d * 1.4, d * 0.4],
                [-d * 0.7, d * 1.4],
                [d * 0.7, d * 1.4],
                [0.0, d * 0.8],
                [0.0, -d * 0.5],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
                (0, 9, BondType::Single, None),
                (1, 4, BondType::Single, None),
                (2, 5, BondType::Single, None),
                (3, 4, BondType::Single, None),
                (3, 5, BondType::Single, None),
                (3, 8, BondType::Single, None),
                (4, 6, BondType::Single, None),
                (5, 7, BondType::Single, None),
                (6, 8, BondType::Single, None),
                (7, 8, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_adamantane".to_string(),
                name: "Adamantane".to_string(),
                category: "Bicyclics".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "cubane" => get_template("polyhedra/9")
            .and_then(|t| t.to_structure_primitive(bond_length))
            .map(|mut p| {
                p.id = "template_cubane".to_string();
                p.name = "Cubane".to_string();
                p
            }),
        "norbornane" => get_template("bicyclics/18")
            .and_then(|t| t.to_structure_primitive(bond_length))
            .map(|mut p| {
                p.id = "template_norbornane".to_string();
                p.name = "Norbornane".to_string();
                p
            }),
        "ferrocene" => get_template("metallocenes/1")
            .and_then(|t| t.to_structure_primitive(bond_length))
            .map(|mut p| {
                p.id = "template_ferrocene".to_string();
                p.name = "Ferrocene".to_string();
                p
            }),
        "fullerene_c20" | "c20" => {
            let r = bond_length * 1.4;
            let mut rel = Vec::with_capacity(20);
            for i in 0..5 {
                let th =
                    (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 0.45 * th.cos(), r * 0.45 * th.sin()]);
            }
            for i in 0..5 {
                let th =
                    (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 0.8 * th.cos(), r * 0.8 * th.sin()]);
            }
            for i in 0..5 {
                let th = (i as f32 + 0.5) * (2.0 * std::f32::consts::PI / 5.0)
                    - std::f32::consts::FRAC_PI_2;
                rel.push([r * 1.15 * th.cos(), r * 1.15 * th.sin()]);
            }
            for i in 0..5 {
                let th = (i as f32 + 0.5) * (2.0 * std::f32::consts::PI / 5.0)
                    - std::f32::consts::FRAC_PI_2;
                rel.push([r * 1.45 * th.cos(), r * 1.45 * th.sin()]);
            }
            let mut bonds = Vec::new();
            for i in 0..5 {
                bonds.push((i, (i + 1) % 5, BondType::Single, None));
                bonds.push((i, i + 5, BondType::Single, None));
                bonds.push((i + 5, i + 10, BondType::Single, None));
                bonds.push((i + 10, (i + 1) % 5 + 5, BondType::Single, None));
                bonds.push((i + 10, i + 15, BondType::Single, None));
                bonds.push((i + 15, (i + 1) % 5 + 15, BondType::Single, None));
            }
            Some(StructurePrimitive {
                id: "template_fullerene_c20".to_string(),
                name: "Fullerene C20 Cage".to_string(),
                category: "Supramolecules".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        // Dynamic registry fallback for any of the 868 ChemDraw native templates
        _ => get_template(key).and_then(|t| t.to_structure_primitive(bond_length)),
    }
}
