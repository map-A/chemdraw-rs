//! High-fidelity CDXML Document Raster Rendering Engine
//!
//! Replicates ChemDraw CoreChemistry rendering 1:1 with unified `Z`-ordered
//! graphics/bond/bead compositing, justification/stacked-NH atom labels, and CoreText typography.

use crate::cdxml::tags::tag_color::generic_rgb_to_rgba8;
use crate::error::BridgeError;
use crate::model::CdxmlDocument;
use crate::render::rasterizer::render_scene_to_pixmap;
use crate::render::resolve_cdxml_color;
use crate::render::scene::build_render_scene;
use tiny_skia::{Color, Pixmap};

/// Export CDXML document directly to PNG via pure-Rust `RenderScene` + `tiny-skia`.
pub fn export_cdxml_to_png(
    doc: &CdxmlDocument,
    dpi: u32,
    transparent: bool,
) -> Result<Vec<u8>, BridgeError> {
    let pixmap = render_cdxml_document(doc, dpi, transparent)?;
    pixmap
        .encode_png()
        .map_err(|e| BridgeError::CleanUpFailed(format!("PNG encode error: {}", e)))
}

/// Export CDXML directly to SVG via the pure-Rust `RenderScene` vector SVG emitter.
pub fn export_cdxml_to_svg(
    doc: &CdxmlDocument,
    _dpi: u32,
    transparent: bool,
) -> Result<String, BridgeError> {
    Ok(crate::render::svg_emitter::render_cdxml_document_to_svg(
        doc,
        transparent,
    ))
}

/// Export CDXML directly to PDF via the pure-Rust `RenderScene` vector PDF 1.4 emitter.
pub fn export_cdxml_to_pdf(
    doc: &CdxmlDocument,
    _dpi: u32,
    transparent: bool,
) -> Result<Vec<u8>, BridgeError> {
    Ok(crate::render::pdf_emitter::render_cdxml_document_to_pdf(
        doc,
        transparent,
    ))
}

/// Compute the ink bounding box `[min_x, min_y, max_x, max_y]` of all rendered nodes
/// in a `RenderScene`, matching ChemDraw's `CdSelection::GetObjectsInkBounds()`
/// (`ChemDrawBase+0x081688`, invoked by `-[CDImageGenerator destImageRectForObjects:]`).
pub fn compute_scene_ink_bounds(
    scene: &crate::render::scene::RenderScene,
    doc: &CdxmlDocument,
) -> [f32; 4] {
    use crate::render::components::curve::segments_tight_bounds;
    use crate::render::scene::{PathSegment, PositionedText, SceneNodeKind, TextAlign};
    use crate::render::typography::{measure_text, measure_text_ink_bounds};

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
                    if let Some(cl) = clip {
                        if !cl.even_odd {
                            if let Some(cb) = segments_tight_bounds(&cl.segments) {
                                b[0] = b[0].max(cb[0]);
                                b[1] = b[1].max(cb[1]);
                                b[2] = b[2].min(cb[2]);
                                b[3] = b[3].min(cb[3]);
                            }
                        }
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
        if let Some(bb) = doc.settings.as_ref().and_then(|s| s.bounding_box) {
            return [
                bb[0].min(bb[2]),
                bb[1].min(bb[3]),
                bb[0].max(bb[2]),
                bb[1].max(bb[3]),
            ];
        }
        return [
            doc.page.bounds[0].min(doc.page.bounds[2]),
            doc.page.bounds[1].min(doc.page.bounds[3]),
            doc.page.bounds[0].max(doc.page.bounds[2]),
            doc.page.bounds[1].max(doc.page.bounds[3]),
        ];
    }

    [min_x, min_y, max_x, max_y]
}

/// Compute the logical/ink bounding box `[min_x, min_y, max_x, max_y]` of all live visible objects
/// in the CDXML document, following ChemDraw's `CdSelection::GetObjectsInkBounds()`.
pub fn compute_document_logical_bounds(doc: &CdxmlDocument) -> [f32; 4] {
    let scene = build_render_scene(doc, &[]);
    compute_scene_ink_bounds(&scene, doc)
}

pub fn render_cdxml_document_with_bounds(
    doc: &CdxmlDocument,
    dpi: u32,
    transparent: bool,
) -> Result<(Pixmap, [f32; 4]), BridgeError> {
    let scale = dpi as f32 / 72.0;

    let scene = build_render_scene(doc, &[]);
    let [min_x, min_y, max_x, max_y] = compute_scene_ink_bounds(&scene, doc);

    // ChemDraw standard graphics output border is 40 internal units (twips) = 2.0 pt.
    // Atom label MarginWidth is for label bond clearance, not canvas padding.
    let border = 2.0f32;
    let min_x_pt = min_x - border;
    let min_y_pt = min_y - border;
    let max_x_pt = max_x + border;
    let max_y_pt = max_y + border;

    // Closed-form quantization with ChemDraw's exact DocScale::InternToCurRect ±0.01 epsilon
    let min_x_px = ((min_x_pt * scale) + 0.01).floor() as i32;
    let min_y_px = ((min_y_pt * scale) + 0.01).floor() as i32;
    let max_x_px = ((max_x_pt * scale) - 0.01).ceil() as i32;
    let max_y_px = ((max_y_pt * scale) - 0.01).ceil() as i32;

    let width_px = (max_x_px - min_x_px).max(16) as u32;
    let height_px = (max_y_px - min_y_px).max(16) as u32;

    let mut pixmap = Pixmap::new(width_px, height_px).ok_or_else(|| {
        BridgeError::CleanUpFailed("Failed to allocate tiny-skia Pixmap".to_string())
    })?;

    let bg_rgb = doc
        .settings
        .as_ref()
        .and_then(|s| resolve_cdxml_color(Some(s.bgcolor), &doc.color_table))
        .unwrap_or([1.0, 1.0, 1.0]);
    let bg_rgba = generic_rgb_to_rgba8(bg_rgb, 255);
    let bg_color = Color::from_rgba8(bg_rgba[0], bg_rgba[1], bg_rgba[2], 255);

    if !transparent {
        pixmap.fill(bg_color);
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

pub fn render_cdxml_document(
    doc: &CdxmlDocument,
    dpi: u32,
    transparent: bool,
) -> Result<Pixmap, BridgeError> {
    render_cdxml_document_with_bounds(doc, dpi, transparent).map(|(p, _)| p)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::cdxml::parse_cdxml_document;

    #[test]
    fn test_step1_pure_rust_closed_form_geometry_export() {
        let xml = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML BoundingBox="10 10 110 60" MarginWidth="2.0">
<colortable><color r="0" g="0" b="0"/></colortable>
<page id="1" BoundingBox="0 0 200 200">
  <graphic id="2" BoundingBox="10 10 110 60" GraphicType="Rectangle" FillType="None" LineWidth="1.0"/>
</page></CDXML>"#;
        let doc = parse_cdxml_document(xml).expect("parse rect cdxml");
        let pixmap = render_cdxml_document(&doc, 300, true).expect("render pure rust");
        assert_eq!((pixmap.width(), pixmap.height()), (434, 226));
    }
}
