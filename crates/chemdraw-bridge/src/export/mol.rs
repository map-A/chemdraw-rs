//! PNG raster export and clipping utilities for ChemDraw vector models

use crate::error::BridgeError;
use crate::model::{ChemicalStyle, Molecule};
use crate::render::VectorPrimitive;
use crate::render::components::bond::compute_bond_render_primitives;
use tiny_skia::{Color, LineCap, Paint, PathBuilder, Pixmap, Stroke, Transform};

pub fn export_to_png_native(
    mol: &Molecule,
    dpi: u32,
    transparent: bool,
) -> Result<Vec<u8>, BridgeError> {
    let cdxml = crate::core_bridge::to_cdxml_core(mol)?;
    let scale = (dpi as f64) / 72.0;
    crate::core_bridge::render_cdxml_to_png(&cdxml, scale, transparent)
}

pub fn export_to_png(
    mol: &Molecule,
    style: &ChemicalStyle,
    dpi: u32,
    transparent: bool,
) -> Result<Vec<u8>, BridgeError> {
    if mol.atoms.is_empty() {
        return Err(BridgeError::CleanUpFailed("Empty molecule".to_string()));
    }

    let (min_x, min_y, max_x, max_y) = if let Some(bbox) = mol.bounding_box {
        (bbox[0], bbox[1], bbox[2], bbox[3])
    } else {
        let mut min_x = f32::MAX;
        let mut min_y = f32::MAX;
        let mut max_x = f32::MIN;
        let mut max_y = f32::MIN;

        for atom in &mol.atoms {
            min_x = min_x.min(atom.pos[0]);
            min_y = min_y.min(atom.pos[1]);
            max_x = max_x.max(atom.pos[0]);
            max_y = max_y.max(atom.pos[1]);

            if let Some(bbox) = atom.label_bbox {
                min_x = min_x.min(bbox[0]);
                min_y = min_y.min(bbox[1]);
                max_x = max_x.max(bbox[2]);
                max_y = max_y.max(bbox[3]);
            }
        }
        (min_x, min_y, max_x, max_y)
    };

    let padding = style.bond_length * 0.8;
    let width_pt = (max_x - min_x).max(10.0) + padding * 2.0;
    let height_pt = (max_y - min_y).max(10.0) + padding * 2.0;

    let scale = (dpi as f32) / 72.0;
    let width_px = (width_pt * scale).ceil().max(64.0) as u32;
    let height_px = (height_pt * scale).ceil().max(64.0) as u32;

    let mut pixmap = Pixmap::new(width_px, height_px).ok_or_else(|| {
        BridgeError::CleanUpFailed("Failed to allocate tiny-skia Pixmap".to_string())
    })?;

    if !transparent {
        pixmap.fill(Color::WHITE);
    }

    let offset_x = padding - min_x;
    let offset_y = padding - min_y;

    let mut stroke_paint = Paint::default();
    stroke_paint.set_color_rgba8(30, 41, 59, 255);
    stroke_paint.anti_alias = true;

    let computed_bonds = compute_bond_render_primitives(mol, style, &[]);
    for b in &computed_bonds {
        for prim in &b.primitives {
            match prim {
                VectorPrimitive::Line {
                    start,
                    end,
                    stroke_width,
                    ..
                } => {
                    let mut pb = PathBuilder::new();
                    pb.move_to((start[0] + offset_x) * scale, (start[1] + offset_y) * scale);
                    pb.line_to((end[0] + offset_x) * scale, (end[1] + offset_y) * scale);
                    if let Some(path) = pb.finish() {
                        let stroke = Stroke {
                            width: stroke_width * scale,
                            line_cap: LineCap::Round,
                            ..Default::default()
                        };
                        pixmap.stroke_path(
                            &path,
                            &stroke_paint,
                            &stroke,
                            Transform::identity(),
                            None,
                        );
                    }
                }
                VectorPrimitive::Polygon { points, filled, .. } => {
                    if let Some(first) = points.first() {
                        let mut pb = PathBuilder::new();
                        pb.move_to((first[0] + offset_x) * scale, (first[1] + offset_y) * scale);
                        for pt in &points[1..] {
                            pb.line_to((pt[0] + offset_x) * scale, (pt[1] + offset_y) * scale);
                        }
                        pb.close();
                        if let Some(path) = pb.finish() {
                            if *filled {
                                pixmap.fill_path(
                                    &path,
                                    &stroke_paint,
                                    tiny_skia::FillRule::Winding,
                                    Transform::identity(),
                                    None,
                                );
                            } else {
                                let stroke = Stroke {
                                    width: 1.0 * scale,
                                    ..Default::default()
                                };
                                pixmap.stroke_path(
                                    &path,
                                    &stroke_paint,
                                    &stroke,
                                    Transform::identity(),
                                    None,
                                );
                            }
                        }
                    }
                }
                VectorPrimitive::Circle {
                    center,
                    radius,
                    stroke_width,
                    filled,
                    ..
                } => {
                    let mut pb = PathBuilder::new();
                    let cx = (center[0] + offset_x) * scale;
                    let cy = (center[1] + offset_y) * scale;
                    let r = radius * scale;
                    let steps = 32;
                    for i in 0..steps {
                        let angle = (i as f32) * 2.0 * std::f32::consts::PI / (steps as f32);
                        let px_val = cx + r * angle.cos();
                        let py_val = cy + r * angle.sin();
                        if i == 0 {
                            pb.move_to(px_val, py_val);
                        } else {
                            pb.line_to(px_val, py_val);
                        }
                    }
                    pb.close();
                    if let Some(path) = pb.finish() {
                        if *filled {
                            pixmap.fill_path(
                                &path,
                                &stroke_paint,
                                tiny_skia::FillRule::Winding,
                                Transform::identity(),
                                None,
                            );
                        } else {
                            let stroke = Stroke {
                                width: stroke_width * scale,
                                ..Default::default()
                            };
                            pixmap.stroke_path(
                                &path,
                                &stroke_paint,
                                &stroke,
                                Transform::identity(),
                                None,
                            );
                        }
                    }
                }
            }
        }
    }

    for atom in &mol.atoms {
        let label_text = atom
            .custom_label
            .as_deref()
            .unwrap_or(atom.element.as_str());
        if label_text != "C" || atom.custom_label.is_some() {
            let cx = (atom.pos[0] + offset_x) * scale;
            let cy = (atom.pos[1] + offset_y) * scale;
            let font_size = style.atom_font_size * scale;
            let (w, _, _) = crate::render::typography::measure_text(
                label_text, "Arial", font_size, false, false,
            );
            let tx = cx - w * 0.5;
            let ty = cy + font_size * 0.35;
            let col = atom.color.unwrap_or([0.0, 0.0, 0.0]);
            let rgba = [
                (col[0] * 255.0) as u8,
                (col[1] * 255.0) as u8,
                (col[2] * 255.0) as u8,
                255,
            ];
            crate::render::typography::draw_text(
                pixmap.data_mut(),
                width_px as i32,
                height_px as i32,
                label_text,
                "Arial",
                font_size,
                tx,
                ty,
                rgba,
                false,
                false,
            );
        }
    }

    pixmap
        .encode_png()
        .map_err(|e| BridgeError::CleanUpFailed(format!("PNG encode error: {}", e)))
}

pub fn render_to_rgba_image(
    mol: &Molecule,
    style: &ChemicalStyle,
    dpi: u32,
    transparent: bool,
) -> Result<image::RgbaImage, String> {
    let png_bytes = export_to_png(mol, style, dpi, transparent)
        .or_else(|_| export_to_png_native(mol, dpi, transparent))
        .map_err(|e| e.to_string())?;
    let img =
        image::load_from_memory(&png_bytes).map_err(|e| format!("Failed to decode PNG: {}", e))?;
    Ok(img.to_rgba8())
}
