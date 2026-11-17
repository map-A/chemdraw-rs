use ab_glyph::{Font, FontArc, FontVec, PxScale, ScaleFont};
use chemdraw_core::TextRun;
use fontdb::{Database, Family, Query, Style, Weight};
use std::collections::HashMap;
use std::sync::{OnceLock, RwLock};

pub struct FontRegistry {
    db: Database,
    cache: HashMap<String, Option<FontArc>>,
}

impl FontRegistry {
    pub fn new() -> Self {
        let mut db = Database::new();
        db.load_system_fonts();
        Self {
            db,
            cache: HashMap::new(),
        }
    }

    pub fn global() -> &'static RwLock<FontRegistry> {
        static INSTANCE: OnceLock<RwLock<FontRegistry>> = OnceLock::new();
        INSTANCE.get_or_init(|| RwLock::new(FontRegistry::new()))
    }

    pub fn load_font_data(&mut self, data: Vec<u8>) {
        self.db.load_font_data(data);
        self.cache.clear();
    }

    pub fn get_font(&mut self, family: &str, bold: bool, italic: bool) -> Option<FontArc> {
        let key = format!("{}:{}:{}", family, bold, italic);
        if let Some(cached) = self.cache.get(&key) {
            return cached.clone();
        }

        // Build fallback list based on family
        let families: Vec<Family> = match family.to_lowercase().as_str() {
            "arial" => vec![
                Family::Name("Arial"),
                Family::Name("Helvetica"),
                Family::Name("Liberation Sans"),
                Family::SansSerif,
            ],
            "times" | "times new roman" => vec![
                Family::Name("Times New Roman"),
                Family::Name("Times"),
                Family::Name("Liberation Serif"),
                Family::Serif,
            ],
            "symbol" => vec![
                Family::Name("Symbol"),
                Family::Name("Apple Symbols"),
                Family::Name("Segoe UI Symbol"),
                Family::SansSerif,
            ],
            _ => vec![
                Family::Name(family),
                Family::Name("Arial"),
                Family::Name("Helvetica"),
                Family::SansSerif,
            ],
        };

        let query = Query {
            families: &families,
            weight: if bold { Weight::BOLD } else { Weight::NORMAL },
            style: if italic { Style::Italic } else { Style::Normal },
            stretch: fontdb::Stretch::Normal,
        };

        let face_id = self.db.query(&query).or_else(|| {
            // Fallback to sans-serif or first available face
            self.db.query(&Query {
                families: &[Family::SansSerif],
                weight: Weight::NORMAL,
                style: Style::Normal,
                stretch: fontdb::Stretch::Normal,
            }).or_else(|| self.db.faces().next().map(|f| f.id))
        });

        let font_arc = face_id.and_then(|id| {
            self.db.with_face_data(id, |font_data, face_index| {
                FontVec::try_from_vec_and_index(font_data.to_vec(), face_index).ok().map(FontArc::new)
            }).flatten()
        });

        self.cache.insert(key, font_arc.clone());
        font_arc
    }

    /// List all unique font family names available on the host system, sorted alphabetically.
    pub fn list_font_families(&self) -> Vec<String> {
        let mut families = std::collections::BTreeSet::new();
        for face in self.db.faces() {
            for (fam, _) in &face.families {
                families.insert(fam.clone());
            }
        }
        families.into_iter().collect()
    }
}

#[inline]
fn blend_glyph_pixel(
    img: &mut image::RgbaImage,
    px: i32,
    py: i32,
    cov: f32,
    color: image::Rgba<u8>,
) {
    let (w, h) = img.dimensions();
    if px >= 0 && px < w as i32 && py >= 0 && py < h as i32 {
        if cov > 0.005 {
            // Apply macOS CoreText-style font smoothing / gamma compensation & stem contrast
            let smoothed_cov = (cov * 1.30).min(1.0).powf(0.55);
            let bg = img.get_pixel(px as u32, py as u32);
            let alpha_cov = (smoothed_cov * (color.0[3] as f32 / 255.0)).clamp(0.0, 1.0);
            if bg.0[3] == 0 {
                let a = (alpha_cov * 255.0).round().min(255.0) as u8;
                img.put_pixel(px as u32, py as u32, image::Rgba([color.0[0], color.0[1], color.0[2], a]));
            } else {
                let bg_a = bg.0[3] as f32 / 255.0;
                let out_a = alpha_cov + bg_a * (1.0 - alpha_cov);
                if out_a > 0.0 {
                    let r = ((color.0[0] as f32 * alpha_cov + bg.0[0] as f32 * bg_a * (1.0 - alpha_cov)) / out_a).round() as u8;
                    let g = ((color.0[1] as f32 * alpha_cov + bg.0[1] as f32 * bg_a * (1.0 - alpha_cov)) / out_a).round() as u8;
                    let b = ((color.0[2] as f32 * alpha_cov + bg.0[2] as f32 * bg_a * (1.0 - alpha_cov)) / out_a).round() as u8;
                    let a = (out_a * 255.0).round().min(255.0) as u8;
                    img.put_pixel(px as u32, py as u32, image::Rgba([r, g, b, a]));
                }
            }
        }
    }
}

impl FontRegistry {
    pub fn draw_text(
        &mut self,
        img: &mut image::RgbaImage,
        text: &str,
        family: &str,
        bold: bool,
        italic: bool,
        x: f32,
        baseline_y: f32,
        font_size_px: f32,
        color: image::Rgba<u8>,
        alignment: &str,
        mask_padding: Option<f32>,
        mask_color: Option<image::Rgba<u8>>,
        rotation_angle_deg: Option<f32>,
    ) -> (f32, f32) {
        let font = match self.get_font(family, bold, italic) {
            Some(f) => f,
            None => return (0.0, 0.0),
        };

        let scale = PxScale::from(font_size_px);
        let scaled_font = font.as_scaled(scale);

        let mut total_width = 0.0f32;
        let mut prev_glyph_id = None;
        for ch in text.chars() {
            let glyph_id = scaled_font.glyph_id(ch);
            if let Some(prev) = prev_glyph_id {
                total_width += scaled_font.kern(prev, glyph_id);
            }
            total_width += scaled_font.h_advance(glyph_id);
            prev_glyph_id = Some(glyph_id);
        }

        let start_x = match alignment {
            "center" | "middle" => x - total_width * 0.5,
            "right" | "end" => x - total_width,
            _ => x,
        };

        let rot = rotation_angle_deg.filter(|r| r.abs() > 0.001);
        let (cos_r, sin_r) = if let Some(deg) = rot {
            let rad = deg.to_radians();
            (rad.cos(), rad.sin())
        } else {
            (1.0, 0.0)
        };

        if let Some(pad) = mask_padding {
            let m_col = mask_color.unwrap_or(image::Rgba([255, 255, 255, 255]));
            let ascent = scaled_font.ascent();
            let descent = scaled_font.descent();
            let top = (baseline_y - ascent.abs() - pad).round() as i32;
            let bottom = (baseline_y + descent.abs() + pad).round() as i32;
            let left = (start_x - pad).round() as i32;
            let right = (start_x + total_width + pad).round() as i32;
            let (img_w, img_h) = img.dimensions();
            for py in top..=bottom {
                if py < 0 || py >= img_h as i32 {
                    continue;
                }
                for px in left..=right {
                    if px < 0 || px >= img_w as i32 {
                        continue;
                    }
                    if rot.is_some() {
                        let dx = px as f32 - x;
                        let dy = py as f32 - baseline_y;
                        let rx = (x + dx * cos_r - dy * sin_r).round() as i32;
                        let ry = (baseline_y + dx * sin_r + dy * cos_r).round() as i32;
                        if rx >= 0 && rx < img_w as i32 && ry >= 0 && ry < img_h as i32 {
                            img.put_pixel(rx as u32, ry as u32, m_col);
                        }
                    } else {
                        img.put_pixel(px as u32, py as u32, m_col);
                    }
                }
            }
        }

        let mut cur_x = start_x;
        prev_glyph_id = None;
        for ch in text.chars() {
            let glyph_id = scaled_font.glyph_id(ch);
            if let Some(prev) = prev_glyph_id {
                cur_x += scaled_font.kern(prev, glyph_id);
            }
            let glyph = glyph_id.with_scale_and_position(scale, ab_glyph::point(cur_x, baseline_y));
            if let Some(outlined) = font.outline_glyph(glyph) {
                let bounds = outlined.px_bounds();
                outlined.draw(|gx, gy, c| {
                    let px = bounds.min.x as i32 + gx as i32;
                    let py = bounds.min.y as i32 + gy as i32;
                    if rot.is_some() {
                        let dx = px as f32 - x;
                        let dy = py as f32 - baseline_y;
                        let rx = (x + dx * cos_r - dy * sin_r).round() as i32;
                        let ry = (baseline_y + dx * sin_r + dy * cos_r).round() as i32;
                        blend_glyph_pixel(img, rx, ry, c, color);
                    } else {
                        blend_glyph_pixel(img, px, py, c, color);
                        if c > 0.10 {
                            blend_glyph_pixel(img, px + 1, py, (c * 0.95).min(1.0), color);
                        }
                        if c > 0.35 {
                            blend_glyph_pixel(img, px, py + 1, (c * 0.45).min(1.0), color);
                        }
                    }
                });
            }
            cur_x += scaled_font.h_advance(glyph_id);
            prev_glyph_id = Some(glyph_id);
        }

        let height = scaled_font.ascent() - scaled_font.descent();
        (total_width, height)
    }

    pub fn draw_text_runs(
        &mut self,
        img: &mut image::RgbaImage,
        runs: &[TextRun],
        default_family: &str,
        default_font_size_px: f32,
        default_color: image::Rgba<u8>,
        x: f32,
        baseline_y: f32,
        alignment: &str,
        scale: f32,
        mask_padding: Option<f32>,
        mask_color: Option<image::Rgba<u8>>,
        rotation_angle_deg: Option<f32>,
        target_width_px: Option<f32>,
    ) -> (f32, f32) {
        if runs.is_empty() {
            return (0.0, 0.0);
        }

        let mut lines: Vec<Vec<TextRun>> = vec![Vec::new()];
        for run in runs {
            if run.text.contains('\n') {
                let parts: Vec<&str> = run.text.split('\n').collect();
                for (i, part) in parts.iter().enumerate() {
                    if i > 0 {
                        lines.push(Vec::new());
                    }
                    if !part.is_empty() {
                        let mut r = run.clone();
                        r.text = part.to_string();
                        lines.last_mut().unwrap().push(r);
                    }
                }
            } else {
                lines.last_mut().unwrap().push(run.clone());
            }
        }

        let mut max_width = 0.0f32;
        let mut line_baselines = Vec::with_capacity(lines.len());
        let mut cur_y = baseline_y;
        for (idx, line_runs) in lines.iter().enumerate() {
            if idx == 0 {
                line_baselines.push(cur_y);
            } else {
                let prev_runs = &lines[idx - 1];
                let prev_has_subscript = prev_runs.iter().any(|r| r.subscript == Some(true));
                let is_short_line = line_runs.iter().map(|r| r.text.chars().count()).sum::<usize>() <= 4
                    && prev_runs.iter().map(|r| r.text.chars().count()).sum::<usize>() <= 4;

                if is_short_line {
                    let descent_prev = if prev_has_subscript {
                        default_font_size_px * 0.20
                    } else {
                        0.0
                    };
                    let gap = default_font_size_px * 0.12;
                    let ascent_cur = default_font_size_px * 0.72;
                    cur_y += descent_prev + gap + ascent_cur;
                } else {
                    cur_y += default_font_size_px * 1.15;
                }
                line_baselines.push(cur_y);
            }
        }
        let total_height = if lines.is_empty() {
            0.0
        } else {
            *line_baselines.last().unwrap() - baseline_y + default_font_size_px
        };

        let rot = rotation_angle_deg.filter(|r| r.abs() > 0.001);
        let (cos_r, sin_r) = if let Some(deg) = rot {
            let rad = deg.to_radians();
            (rad.cos(), rad.sin())
        } else {
            (1.0, 0.0)
        };

        for (line_idx, line_runs) in lines.iter().enumerate() {
            let cur_baseline = line_baselines[line_idx];

            let mut line_total_width = 0.0f32;
            let mut run_layouts = Vec::new();

            for run in line_runs {
                let base_size = run.font_size.map(|s| s * scale).unwrap_or(default_font_size_px);
                let (font_sz, y_offset) = if run.subscript == Some(true) {
                    (base_size * 0.80, base_size * 0.28)
                } else if run.superscript == Some(true) {
                    (base_size * 0.80, -base_size * 0.40)
                } else {
                    (base_size, 0.0)
                };

                let family = run.font_family.as_deref().unwrap_or(default_family);
                let bold = run.bold.unwrap_or(false);
                let italic = run.italic.unwrap_or(false);
                let run_col = run.color.as_deref().and_then(parse_color_str).unwrap_or(default_color);

                let font = match self.get_font(family, bold, italic) {
                    Some(f) => f,
                    None => continue,
                };

                let px_scale = PxScale::from(font_sz);
                let scaled_font = font.as_scaled(px_scale);

                let mut run_w = 0.0f32;
                let mut prev_glyph_id = None;
                for ch in run.text.chars() {
                    let glyph_id = scaled_font.glyph_id(ch);
                    if let Some(prev) = prev_glyph_id {
                        run_w += scaled_font.kern(prev, glyph_id);
                    }
                    run_w += scaled_font.h_advance(glyph_id);
                    prev_glyph_id = Some(glyph_id);
                }

                line_total_width += run_w;
                run_layouts.push((run, font, px_scale, y_offset, run_col, run_w));
            }

            let char_count: usize = line_runs.iter().map(|r| r.text.chars().count()).sum();
            let tracking = if let Some(tw) = target_width_px {
                if tw > line_total_width && char_count > 1 && (tw / line_total_width.max(1.0)) < 1.35 {
                    let extra = (tw - line_total_width) / (char_count - 1) as f32;
                    line_total_width = tw;
                    extra
                } else {
                    0.0
                }
            } else {
                0.0
            };

            max_width = max_width.max(line_total_width);

            let start_x = match alignment {
                "center" | "middle" => x - line_total_width * 0.5,
                "right" | "end" => x - line_total_width,
                _ => x,
            };

            if let Some(pad) = mask_padding {
                let m_col = mask_color.unwrap_or(image::Rgba([255, 255, 255, 255]));
                let top = (cur_baseline - default_font_size_px * 0.8 - pad).round() as i32;
                let bottom = (cur_baseline + default_font_size_px * 0.3 + pad).round() as i32;
                let left = (start_x - pad).round() as i32;
                let right = (start_x + line_total_width + pad).round() as i32;
                let (img_w, img_h) = img.dimensions();
                for py in top..=bottom {
                    if py < 0 || py >= img_h as i32 {
                        continue;
                    }
                    for px in left..=right {
                        if px < 0 || px >= img_w as i32 {
                            continue;
                        }
                        if rot.is_some() {
                            let dx = px as f32 - x;
                            let dy = py as f32 - baseline_y;
                            let rx = (x + dx * cos_r - dy * sin_r).round() as i32;
                            let ry = (baseline_y + dx * sin_r + dy * cos_r).round() as i32;
                            if rx >= 0 && rx < img_w as i32 && ry >= 0 && ry < img_h as i32 {
                                img.put_pixel(rx as u32, ry as u32, m_col);
                            }
                        } else {
                            img.put_pixel(px as u32, py as u32, m_col);
                        }
                    }
                }
            }

            let mut cur_x = start_x;
            for (run, font, px_scale, y_offset, run_col, _run_w) in run_layouts {
                let scaled_font = font.as_scaled(px_scale);
                let glyph_baseline = cur_baseline + y_offset;
                let mut prev_glyph_id = None;

                for ch in run.text.chars() {
                    let glyph_id = scaled_font.glyph_id(ch);
                    if let Some(prev) = prev_glyph_id {
                        cur_x += scaled_font.kern(prev, glyph_id);
                    }
                    let glyph = glyph_id.with_scale_and_position(px_scale, ab_glyph::point(cur_x, glyph_baseline));
                    if let Some(outlined) = font.outline_glyph(glyph) {
                        let bounds = outlined.px_bounds();
                        outlined.draw(|gx, gy, c| {
                            let px = bounds.min.x as i32 + gx as i32;
                            let py = bounds.min.y as i32 + gy as i32;
                            if rot.is_some() {
                                let dx = px as f32 - x;
                                let dy = py as f32 - baseline_y;
                                let rx = (x + dx * cos_r - dy * sin_r).round() as i32;
                                let ry = (baseline_y + dx * sin_r + dy * cos_r).round() as i32;
                                blend_glyph_pixel(img, rx, ry, c, run_col);
                            } else {
                                blend_glyph_pixel(img, px, py, c, run_col);
                                if c > 0.10 {
                                    blend_glyph_pixel(img, px + 1, py, (c * 0.95).min(1.0), run_col);
                                }
                                if c > 0.35 {
                                    blend_glyph_pixel(img, px, py + 1, (c * 0.45).min(1.0), run_col);
                                }
                            }
                        });
                    }
                    cur_x += scaled_font.h_advance(glyph_id) + tracking;
                    prev_glyph_id = Some(glyph_id);
                }
            }
        }

        (max_width, total_height)
    }
}
fn parse_color_str(s: &str) -> Option<image::Rgba<u8>> {
    let s = s.trim().trim_start_matches('#');
    if s.len() == 6 {
        let r = u8::from_str_radix(&s[0..2], 16).ok()?;
        let g = u8::from_str_radix(&s[2..4], 16).ok()?;
        let b = u8::from_str_radix(&s[4..6], 16).ok()?;
        Some(image::Rgba([r, g, b, 255]))
    } else {
        None
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_font_registry_load_and_query() {
        let mut reg = FontRegistry::new();
        let font = reg.get_font("Arial", false, false);
        assert!(font.is_some(), "Should find Arial or Helvetica system font");
    }

    #[test]
    fn test_font_registry_draw_text() {
        let mut reg = FontRegistry::new();
        let mut img = image::RgbaImage::from_pixel(200, 100, image::Rgba([255, 255, 255, 255]));
        let (w, h) = reg.draw_text(
            &mut img,
            "H2O",
            "Arial",
            true,
            false,
            20.0,
            50.0,
            24.0,
            image::Rgba([0, 0, 0, 255]),
            "left",
            Some(4.0),
            None,
            None,
        );
        assert!(w > 0.0);
        assert!(h > 0.0);
        let non_white = img.pixels().filter(|p| p.0 != [255, 255, 255, 255]).count();
        assert!(non_white > 0, "Some text pixels should be drawn");
    }
}
