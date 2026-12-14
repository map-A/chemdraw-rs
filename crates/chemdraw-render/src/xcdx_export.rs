//! Direct `&XcdxDocument` Export Pipeline (PNG, SVG, PDF 1.4, Ink Bounds, and Split-Layer Selection)
//!
//! Operates 100% natively on `&XcdxDocument` with zero `CdxmlDocument` conversion.

use crate::RenderError;
use crate::color::generic_rgb_to_rgba8;
use crate::components::curve::segments_tight_bounds;
use crate::pdf_emitter::render_xcdx_document_to_pdf;
use crate::rasterizer::render_scene_to_pixmap;
use crate::scene::{
    PathSegment, PositionedText, RenderScene, SceneNodeKind, TextAlign, build_render_scene,
};
use crate::svg_emitter::render_xcdx_document_to_svg;
use crate::typography::{measure_text, measure_text_ink_bounds};
use chemdraw_xcdx::{Selectable, XcdxDocument};
use std::collections::HashSet;
use tiny_skia::{Color, Pixmap};

/// Dual-bitmap output for live selection dragging (`unselected` static layer + `selected` moving layer)
#[derive(Debug, Clone)]
pub struct SplitSelectionRenderOutput {
    pub base_png_bytes: Vec<u8>,
    pub overlay_png_bytes: Vec<u8>,
    pub bounds: [f32; 4],
    pub selection_bounds: [f32; 4],
}

/// Export an `XcdxDocument` directly to PNG bytes via pure-Rust `RenderScene` + `tiny-skia`.
pub fn export_xcdx_to_png(
    doc: &XcdxDocument,
    dpi: u32,
    transparent: bool,
) -> Result<Vec<u8>, RenderError> {
    let (pixmap, _) = render_xcdx_document_with_bounds(doc, dpi, transparent)?;
    pixmap
        .encode_png()
        .map_err(|e| RenderError::Raster(format!("PNG encode error: {}", e)))
}

/// Export an `XcdxDocument` directly to vector SVG string.
pub fn export_xcdx_to_svg(doc: &XcdxDocument, transparent: bool) -> String {
    render_xcdx_document_to_svg(doc, transparent)
}

/// Export an `XcdxDocument` directly to publication-quality Vector PDF 1.4 bytes.
pub fn export_xcdx_to_pdf(doc: &XcdxDocument, transparent: bool) -> Vec<u8> {
    render_xcdx_document_to_pdf(doc, transparent)
}

/// Compute tight ink bounding box `[min_x, min_y, max_x, max_y]` of a `RenderScene` over `XcdxDocument`,
/// matching `ChemDrawBase` `CdSelection::GetObjectsInkBounds()`.
pub fn compute_scene_ink_bounds(scene: &RenderScene, doc: &XcdxDocument) -> [f32; 4] {
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    let mut update_box = |x0: f32, y0: f32, x1: f32, y1: f32| {
        let (bx0, bx1) = if x0 <= x1 { (x0, x1) } else { (x1, x0) };
        let (by0, by1) = if y0 <= y1 { (y0, y1) } else { (y1, y0) };
        min_x = min_x.min(bx0);
        min_y = min_y.min(by0);
        max_x = max_x.max(bx1);
        max_y = max_y.max(by1);
    };

    fn is_axis_aligned_rect_path(segs: &[PathSegment]) -> bool {
        if segs.len() != 5 || !matches!(segs[4], PathSegment::Close) {
            return false;
        }
        let mut pts = [[0.0f32; 2]; 4];
        for (i, seg) in segs[..4].iter().enumerate() {
            match *seg {
                PathSegment::MoveTo(p) if i == 0 => pts[0] = p,
                PathSegment::LineTo(p) if i > 0 => pts[i] = p,
                _ => return false,
            }
        }
        (pts[0][1] - pts[1][1]).abs() < 1e-3
            && (pts[1][0] - pts[2][0]).abs() < 1e-3
            && (pts[2][1] - pts[3][1]).abs() < 1e-3
            && (pts[3][0] - pts[0][0]).abs() < 1e-3
    }

    fn measure_text_ink_box(tb: &PositionedText) -> Option<[f32; 4]> {
        let mut t_min_x = f32::INFINITY;
        let mut t_max_x = f32::NEG_INFINITY;
        let mut t_min_y = f32::INFINITY;
        let mut t_max_y = f32::NEG_INFINITY;
        let mut dy = 0.0f32;

        for (i, line) in tb.lines.iter().enumerate() {
            if i > 0 {
                dy += line.max_font_size * tb.line_height_ratio;
            }
            let mut total_w = 0.0f32;
            let mut spans_info = Vec::with_capacity(line.spans.len());
            for sp in &line.spans {
                let (eff_size, y_shift) = if sp.is_subscript {
                    (sp.font_size * 0.75, sp.font_size * 0.212)
                } else if sp.is_superscript {
                    (sp.font_size * 0.75, -sp.font_size * 0.358)
                } else {
                    (sp.font_size, 0.0)
                };
                let (sw, asc, _) = measure_text(
                    &sp.text,
                    &sp.font_family,
                    eff_size,
                    sp.is_bold,
                    sp.is_italic,
                );
                spans_info.push((sp, eff_size, y_shift, sw, asc));
                total_w += sw;
            }
            if total_w <= 0.0 {
                continue;
            }
            let mut curr_x = match tb.align {
                TextAlign::Center => -total_w * 0.5,
                TextAlign::Right => -total_w,
                TextAlign::Left | TextAlign::Justify => 0.0,
            };
            for (sp, eff_size, y_shift, sw, asc) in spans_info {
                if sp.is_superscript {
                    t_min_y = t_min_y.min(dy + y_shift - asc);
                }
                if let Some([ix0, iy0, ix1, iy1]) = measure_text_ink_bounds(
                    &sp.text,
                    &sp.font_family,
                    eff_size,
                    sp.is_bold,
                    sp.is_italic,
                ) {
                    t_min_x = t_min_x.min(curr_x + ix0);
                    t_max_x = t_max_x.max(curr_x + ix1);
                    t_min_y = t_min_y.min(dy + y_shift + iy0);
                    t_max_y = t_max_y.max(dy + y_shift + iy1);
                    if sp.is_underline {
                        t_max_y = t_max_y.max(dy + y_shift + 0.18 * eff_size);
                    }
                }
                curr_x += sw;
            }
        }
        if !t_min_x.is_finite() || t_max_x < t_min_x || t_max_y < t_min_y {
            return tb.bbox;
        }
        let rad = tb.rotation_deg.to_radians();
        let (sin_t, cos_t) = rad.sin_cos();
        let corners = [
            [t_min_x, t_min_y],
            [t_max_x, t_min_y],
            [t_max_x, t_max_y],
            [t_min_x, t_max_y],
        ];
        let mut rx0 = f32::INFINITY;
        let mut ry0 = f32::INFINITY;
        let mut rx1 = f32::NEG_INFINITY;
        let mut ry1 = f32::NEG_INFINITY;
        for [cx, cy] in corners {
            let wx = tb.anchor[0] + cx * cos_t - cy * sin_t;
            let wy = tb.anchor[1] + cx * sin_t + cy * cos_t;
            rx0 = rx0.min(wx);
            ry0 = ry0.min(wy);
            rx1 = rx1.max(wx);
            ry1 = ry1.max(wy);
        }
        Some([rx0, ry0, rx1, ry1])
    }

    for node in &scene.nodes {
        match &node.kind {
            SceneNodeKind::Path {
                segments,
                stroke,
                clip,
                ..
            } => {
                if let Some(mut b) = segments_tight_bounds(segments) {
                    if let Some(cl) = clip
                        && !cl.even_odd
                        && let Some(cb) = segments_tight_bounds(&cl.segments)
                    {
                        b[0] = b[0].max(cb[0]);
                        b[1] = b[1].max(cb[1]);
                        b[2] = b[2].min(cb[2]);
                        b[3] = b[3].min(cb[3]);
                    }
                    if b[0] <= b[2] && b[1] <= b[3] {
                        let pad = match stroke {
                            Some(st) if is_axis_aligned_rect_path(segments) => {
                                (st.width - 1.0).max(0.0) * 0.5
                            }
                            Some(st) => st.width * 0.5,
                            None => 0.0,
                        };
                        update_box(b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad);
                    }
                }
            }
            SceneNodeKind::Image { bounds, .. } => {
                update_box(bounds[0], bounds[1], bounds[2], bounds[3]);
            }
            SceneNodeKind::Text(tb) => {
                if let Some(b) = measure_text_ink_box(tb) {
                    update_box(b[0], b[1], b[2], b[3]);
                }
            }
        }
    }

    if min_x > max_x || min_y > max_y {
        if let Some(bb) = doc.document.theme.document_bbox {
            return [
                bb[0].min(bb[2]),
                bb[1].min(bb[3]),
                bb[0].max(bb[2]),
                bb[1].max(bb[3]),
            ];
        }
        let pb = doc.document.page.bounds;
        return [
            pb[0].min(pb[2]),
            pb[1].min(pb[3]),
            pb[0].max(pb[2]),
            pb[1].max(pb[3]),
        ];
    }

    [min_x, min_y, max_x, max_y]
}

/// Compute tight ink bounding box of an `XcdxDocument`.
pub fn compute_document_logical_bounds(doc: &XcdxDocument) -> [f32; 4] {
    let scene = build_render_scene(doc, &[]);
    compute_scene_ink_bounds(&scene, doc)
}

/// Render an `XcdxDocument` to a `tiny_skia::Pixmap` and its quantized world `[min_x, min_y, max_x, max_y]` bounds.
const MAX_RASTER_SIDE_PX: u32 = 16_384;
const MAX_RASTER_PIXELS: u64 = 100_000_000;

fn allocate_bounded_pixmap(width_px: u32, height_px: u32) -> Result<Pixmap, RenderError> {
    if width_px > MAX_RASTER_SIDE_PX
        || height_px > MAX_RASTER_SIDE_PX
        || (width_px as u64) * (height_px as u64) > MAX_RASTER_PIXELS
    {
        return Err(RenderError::Raster(format!(
            "Raster dimensions {}x{} exceed safe allocation limit",
            width_px, height_px
        )));
    }
    Pixmap::new(width_px, height_px)
        .ok_or_else(|| RenderError::Raster("Failed to allocate tiny-skia Pixmap".to_string()))
}

pub fn render_xcdx_document_with_bounds(
    doc: &XcdxDocument,
    dpi: u32,
    transparent: bool,
) -> Result<(Pixmap, [f32; 4]), RenderError> {
    let scale = dpi.clamp(18, 1200) as f32 / 72.0;
    let scene = build_render_scene(doc, &[]);
    let [min_x, min_y, max_x, max_y] = compute_scene_ink_bounds(&scene, doc);

    let border = 2.0f32;
    let min_x_px = (((min_x - border) * scale) + 0.01).floor() as i32;
    let min_y_px = (((min_y - border) * scale) + 0.01).floor() as i32;
    let max_x_px = (((max_x + border) * scale) - 0.01).ceil() as i32;
    let max_y_px = (((max_y + border) * scale) - 0.01).ceil() as i32;

    let width_px = (max_x_px - min_x_px).max(16) as u32;
    let height_px = (max_y_px - min_y_px).max(16) as u32;

    let mut pixmap = allocate_bounded_pixmap(width_px, height_px)?;

    if !transparent {
        let bg_rgba = generic_rgb_to_rgba8(doc.document.theme.bg_rgb, 255);
        pixmap.fill(Color::from_rgba8(bg_rgba[0], bg_rgba[1], bg_rgba[2], 255));
    }

    let offset_x = -(min_x_px as f32) / scale;
    let offset_y = -(min_y_px as f32) / scale;
    render_scene_to_pixmap(&scene, &mut pixmap, scale, offset_x, offset_y);

    let rendered_bounds = [
        min_x_px as f32 / scale,
        min_y_px as f32 / scale,
        max_x_px as f32 / scale,
        max_y_px as f32 / scale,
    ];
    Ok((pixmap, rendered_bounds))
}

pub fn render_xcdx_document(
    doc: &XcdxDocument,
    dpi: u32,
    transparent: bool,
) -> Result<Pixmap, RenderError> {
    render_xcdx_document_with_bounds(doc, dpi, transparent).map(|(p, _)| p)
}

/// Partition an `XcdxDocument` directly into `(unselected static layer, selected live-moving layer)`.
pub fn render_xcdx_split_selection_layers(
    doc: &XcdxDocument,
    dpi: u32,
    atom_ids: &[usize],
    bond_ids: &[usize],
    graphic_ids: &[usize],
    text_ids: &[usize],
) -> Result<SplitSelectionRenderOutput, RenderError> {
    let scale = (dpi.clamp(36, 1200) as f32) / 72.0;
    let [min_x, min_y, max_x, max_y] = compute_document_logical_bounds(doc);
    let border = 2.0f32;
    let min_x_px = (((min_x - border) * scale) + 0.01).floor() as i32;
    let min_y_px = (((min_y - border) * scale) + 0.01).floor() as i32;
    let max_x_px = (((max_x + border) * scale) - 0.01).ceil() as i32;
    let max_y_px = (((max_y + border) * scale) - 0.01).ceil() as i32;

    let width_px = (max_x_px - min_x_px).max(16) as u32;
    let height_px = (max_y_px - min_y_px).max(16) as u32;
    if width_px > MAX_RASTER_SIDE_PX
        || height_px > MAX_RASTER_SIDE_PX
        || (width_px as u64) * (height_px as u64) > MAX_RASTER_PIXELS
    {
        return Err(RenderError::Raster(format!(
            "Selection layer dimensions {}x{} exceed safe allocation limit",
            width_px, height_px
        )));
    }
    let offset_x = -(min_x_px as f32) / scale;
    let offset_y = -(min_y_px as f32) / scale;
    let rendered_bounds = [
        (min_x_px as f32) / scale,
        (min_y_px as f32) / scale,
        (max_x_px as f32) / scale,
        (max_y_px as f32) / scale,
    ];

    let mut atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
    let bond_set: HashSet<usize> = bond_ids.iter().copied().collect();
    for frag in &doc.topology.fragments {
        for b in &frag.molecule.bonds {
            if bond_set.contains(&b.id) {
                atom_set.insert(b.source);
                atom_set.insert(b.target);
            }
        }
    }
    let graphic_set: HashSet<usize> = graphic_ids.iter().copied().collect();
    let text_set: HashSet<usize> = text_ids.iter().copied().collect();

    let mut unsel_doc = XcdxDocument {
        manifest: doc.manifest.clone(),
        document: doc.document.clone(),
        image_assets: doc.image_assets.clone(),
        ..Default::default()
    };
    let mut sel_doc = XcdxDocument {
        manifest: doc.manifest.clone(),
        document: doc.document.clone(),
        image_assets: doc.image_assets.clone(),
        ..Default::default()
    };

    let mut sel_min_x = f32::INFINITY;
    let mut sel_min_y = f32::INFINITY;
    let mut sel_max_x = f32::NEG_INFINITY;
    let mut sel_max_y = f32::NEG_INFINITY;
    let mut expand_sel = |b: [f32; 4]| {
        sel_min_x = sel_min_x.min(b[0].min(b[2]));
        sel_min_y = sel_min_y.min(b[1].min(b[3]));
        sel_max_x = sel_max_x.max(b[0].max(b[2]));
        sel_max_y = sel_max_y.max(b[1].max(b[3]));
    };

    for frag in &doc.topology.fragments {
        let mut u_frag = frag.clone();
        let mut s_frag = frag.clone();
        u_frag.molecule.atoms.retain(|a| !atom_set.contains(&a.id));
        s_frag.molecule.atoms.retain(|a| {
            let keep = atom_set.contains(&a.id);
            if keep {
                let b = a.label_bbox.unwrap_or([
                    a.pos[0] - 6.0,
                    a.pos[1] - 6.0,
                    a.pos[0] + 6.0,
                    a.pos[1] + 6.0,
                ]);
                expand_sel(b);
            }
            keep
        });
        let u_ids: HashSet<usize> = u_frag.molecule.atoms.iter().map(|a| a.id).collect();
        let s_ids: HashSet<usize> = s_frag.molecule.atoms.iter().map(|a| a.id).collect();
        s_frag
            .molecule
            .bonds
            .retain(|b| s_ids.contains(&b.source) && s_ids.contains(&b.target));
        u_frag.molecule.bonds.retain(|b| {
            !(s_ids.contains(&b.source) && s_ids.contains(&b.target))
                && u_ids.contains(&b.source)
                && u_ids.contains(&b.target)
        });
        if !u_frag.molecule.atoms.is_empty() || !u_frag.molecule.bonds.is_empty() {
            unsel_doc.topology.fragments.push(u_frag);
        }
        if !s_frag.molecule.atoms.is_empty() || !s_frag.molecule.bonds.is_empty() {
            sel_doc.topology.fragments.push(s_frag);
        }
    }

    for node in &doc.graphics.nodes {
        if graphic_set.contains(&node.id) || text_set.contains(&node.id) {
            expand_sel(node.bbox);
            sel_doc.graphics.nodes.push(node.clone());
        } else {
            unsel_doc.graphics.nodes.push(node.clone());
        }
    }

    for (idx, tb) in doc.graphics.text_boxes.iter().enumerate() {
        let tid = tb.entity_id();
        let z = doc
            .graphics
            .text_box_zs
            .get(idx)
            .copied()
            .unwrap_or(100_000 + idx);
        if text_set.contains(&tid) || graphic_set.contains(&tid) {
            expand_sel(tb.bounding_box());
            sel_doc.graphics.text_boxes.push(tb.clone());
            sel_doc.graphics.text_box_zs.push(z);
        } else {
            unsel_doc.graphics.text_boxes.push(tb.clone());
            unsel_doc.graphics.text_box_zs.push(z);
        }
    }

    let render_layer = |part: &XcdxDocument| -> Result<Vec<u8>, RenderError> {
        let mut pix = Pixmap::new(width_px, height_px)
            .ok_or_else(|| RenderError::Raster("Failed to allocate layer Pixmap".to_string()))?;
        pix.fill(Color::TRANSPARENT);
        let scene = build_render_scene(part, &[]);
        render_scene_to_pixmap(&scene, &mut pix, scale, offset_x, offset_y);
        pix.encode_png()
            .map_err(|e| RenderError::Raster(e.to_string()))
    };

    let base_png_bytes = render_layer(&unsel_doc)?;
    let overlay_png_bytes = render_layer(&sel_doc)?;
    let selection_bounds = if sel_min_x <= sel_max_x && sel_min_y <= sel_max_y {
        [sel_min_x, sel_min_y, sel_max_x, sel_max_y]
    } else {
        rendered_bounds
    };

    Ok(SplitSelectionRenderOutput {
        base_png_bytes,
        overlay_png_bytes,
        bounds: rendered_bounds,
        selection_bounds,
    })
}
