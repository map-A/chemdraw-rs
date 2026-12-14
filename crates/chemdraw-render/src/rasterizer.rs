//! Pure `tiny_skia` Rasterizer Backend for `RenderScene`

use super::scene::{
    PathSegment, PositionedText, RenderScene, SceneColor, SceneFill, SceneNodeKind, SceneSpan,
    TextAlign, justify_line_space_advance,
};
use super::typography::{draw_text, measure_text};
use crate::color::generic_rgb_to_rgba8;
use tiny_skia::{
    Color, FillRule, FilterQuality, GradientStop, LineCap, LinearGradient, Mask, Paint, Path,
    PathBuilder, Pixmap, PixmapPaint, PixmapRef, Point, RadialGradient, Shader, SpreadMode, Stroke,
    StrokeDash, Transform,
};

#[inline]
fn to_skia_color(c: SceneColor) -> Color {
    let [r, g, b, a] = generic_rgb_to_rgba8(c.rgb, c.alpha);
    Color::from_rgba8(r, g, b, a)
}

fn build_skia_path(segs: &[PathSegment], scale: f32, off_x: f32, off_y: f32) -> Option<Path> {
    let mut pb = PathBuilder::new();
    let tx = |p: [f32; 2]| -> (f32, f32) { ((p[0] + off_x) * scale, (p[1] + off_y) * scale) };
    for seg in segs {
        match *seg {
            PathSegment::MoveTo(p) => {
                let (x, y) = tx(p);
                pb.move_to(x, y);
            }
            PathSegment::LineTo(p) => {
                let (x, y) = tx(p);
                pb.line_to(x, y);
            }
            PathSegment::CubicTo(c1, c2, e) => {
                let (c1x, c1y) = tx(c1);
                let (c2x, c2y) = tx(c2);
                let (ex, ey) = tx(e);
                pb.cubic_to(c1x, c1y, c2x, c2y, ex, ey);
            }
            PathSegment::Close => pb.close(),
        }
    }
    pb.finish()
}

fn span_metrics(span: &SceneSpan, scale: f32) -> (&str, f32, f32) {
    let font = span.font_family.as_str();
    let font_size = span.font_size * scale;
    if span.is_subscript {
        (font, font_size * 0.75, font_size * 0.212)
    } else if span.is_superscript {
        (font, font_size * 0.75, -font_size * 0.358)
    } else {
        (font, font_size, 0.0)
    }
}

fn draw_span_row(
    spans: &[&SceneSpan],
    mut curr_x: f32,
    base_y: f32,
    scale: f32,
    extra_space_adv: f32,
    pixmap: &mut Pixmap,
) {
    let w = pixmap.width() as i32;
    let h = pixmap.height() as i32;
    for &span in spans {
        let (font, eff_size, y_shift) = span_metrics(span, scale);
        let rgba = generic_rgb_to_rgba8(span.color, 255);
        if extra_space_adv > 0.05 && span.text.contains(' ') {
            let parts: Vec<&str> = span.text.split(' ').collect();
            let (space_w, _, _) = measure_text(" ", font, eff_size, span.is_bold, span.is_italic);
            let start_x = curr_x;
            for (pi, part) in parts.iter().enumerate() {
                if !part.is_empty() {
                    draw_text(
                        pixmap.data_mut(),
                        w,
                        h,
                        part,
                        font,
                        eff_size,
                        curr_x,
                        base_y + y_shift,
                        rgba,
                        span.is_bold,
                        span.is_italic,
                    );
                    let (pw, _, _) =
                        measure_text(part, font, eff_size, span.is_bold, span.is_italic);
                    curr_x += pw;
                }
                if pi + 1 < parts.len() {
                    curr_x += space_w + extra_space_adv;
                }
            }
            if span.is_underline && (curr_x - start_x) > 0.5 && !span.text.trim().is_empty() {
                let uy = base_y + y_shift + 0.14 * eff_size;
                let mut pb = PathBuilder::new();
                pb.move_to(start_x, uy);
                pb.line_to(curr_x, uy);
                if let Some(path) = pb.finish() {
                    let mut paint = Paint {
                        anti_alias: true,
                        ..Default::default()
                    };
                    paint.set_color_rgba8(rgba[0], rgba[1], rgba[2], rgba[3]);
                    let stroke = Stroke {
                        width: (0.07 * eff_size).max(1.0),
                        ..Default::default()
                    };
                    pixmap.stroke_path(&path, &paint, &stroke, Transform::identity(), None);
                }
            }
            continue;
        }
        draw_text(
            pixmap.data_mut(),
            w,
            h,
            &span.text,
            font,
            eff_size,
            curr_x,
            base_y + y_shift,
            rgba,
            span.is_bold,
            span.is_italic,
        );
        let (sw, _, _) = measure_text(&span.text, font, eff_size, span.is_bold, span.is_italic);
        if span.is_underline && sw > 0.5 && !span.text.trim().is_empty() {
            let uy = base_y + y_shift + 0.14 * eff_size;
            let mut pb = PathBuilder::new();
            pb.move_to(curr_x, uy);
            pb.line_to(curr_x + sw, uy);
            if let Some(path) = pb.finish() {
                let mut paint = Paint {
                    anti_alias: true,
                    ..Default::default()
                };
                paint.set_color_rgba8(rgba[0], rgba[1], rgba[2], rgba[3]);
                let stroke = Stroke {
                    width: (0.07 * eff_size).max(1.0),
                    ..Default::default()
                };
                pixmap.stroke_path(&path, &paint, &stroke, Transform::identity(), None);
            }
        }
        curr_x += sw;
    }
}

fn render_positioned_text(
    tb: &PositionedText,
    pixmap: &mut Pixmap,
    scale: f32,
    off_x: f32,
    off_y: f32,
) {
    let px = (tb.anchor[0] + off_x) * scale;
    let py = (tb.anchor[1] + off_y) * scale;
    struct Row<'a> {
        spans: Vec<&'a SceneSpan>,
        lx: f32,
        ly: f32,
        w: f32,
        top: f32,
        bot: f32,
        extra_space: f32,
    }
    let mut rows = Vec::with_capacity(tb.lines.len());
    let mut dy = 0.0f32;
    for (i, line) in tb.lines.iter().enumerate() {
        if i > 0 {
            dy += line.max_font_size * tb.line_height_ratio * scale;
        }
        let mut total_w = 0.0f32;
        let mut top_ext = 2.0f32;
        let mut bot_ext = 2.0f32;
        let mut space_cnt = 0usize;
        let refs: Vec<&SceneSpan> = line.spans.iter().collect();
        for &sp in &refs {
            let (font, eff_size, y_shift) = span_metrics(sp, scale);
            let (sw, asc, desc) = measure_text(&sp.text, font, eff_size, sp.is_bold, sp.is_italic);
            total_w += sw;
            space_cnt += sp.text.matches(' ').count();
            top_ext = top_ext.max(asc - y_shift);
            let ul = if sp.is_underline {
                0.22 * eff_size
            } else {
                0.0
            };
            bot_ext = bot_ext.max((desc + y_shift).max(ul + y_shift));
        }
        let extra_space = justify_line_space_advance(tb, i, total_w, space_cnt, scale);
        let eff_w = total_w + extra_space * (space_cnt as f32);
        let lx = match tb.align {
            TextAlign::Center => -eff_w * 0.5,
            TextAlign::Right => -eff_w,
            TextAlign::Left | TextAlign::Justify => 0.0,
        };
        rows.push(Row {
            spans: refs,
            lx,
            ly: dy,
            w: eff_w,
            top: top_ext,
            bot: bot_ext,
            extra_space,
        });
    }

    if tb.rotation_deg.abs() <= 0.05 {
        for r in &rows {
            draw_span_row(&r.spans, px + r.lx, py + r.ly, scale, r.extra_space, pixmap);
        }
        return;
    }

    let (mut min_x, mut max_x, mut min_y, mut max_y) = (f32::MAX, f32::MIN, f32::MAX, f32::MIN);
    for r in &rows {
        min_x = min_x.min(r.lx);
        max_x = max_x.max(r.lx + r.w);
        min_y = min_y.min(r.ly - r.top);
        max_y = max_y.max(r.ly + r.bot);
    }
    if max_x <= min_x || max_y <= min_y {
        return;
    }
    let pad = 4.0f32;
    min_x -= pad;
    max_x += pad;
    min_y -= pad;
    max_y += pad;
    let ss = 2.0f32;
    let sw = ((max_x - min_x) * ss).ceil().clamp(4.0, 8192.0) as u32;
    let sh = ((max_y - min_y) * ss).ceil().clamp(4.0, 8192.0) as u32;
    let Some(mut scratch) = Pixmap::new(sw, sh) else {
        return;
    };
    let (piv_lx, piv_ly) = (-min_x, -min_y);
    for r in &rows {
        draw_span_row(
            &r.spans,
            (piv_lx + r.lx) * ss,
            (piv_ly + r.ly) * ss,
            scale * ss,
            r.extra_space * ss,
            &mut scratch,
        );
    }
    let xform = Transform::from_scale(1.0 / ss, 1.0 / ss)
        .post_translate(-piv_lx, -piv_ly)
        .post_rotate(tb.rotation_deg)
        .post_translate(px, py);
    let paint = PixmapPaint {
        quality: FilterQuality::Bilinear,
        ..Default::default()
    };
    pixmap.draw_pixmap(0, 0, scratch.as_ref(), &paint, xform, None);
}

/// Rasterize a positioned text node into an isolated RGBA pixel buffer and its world bounds
pub fn rasterize_positioned_text_node(
    tb: &PositionedText,
    scale: f32,
) -> Option<(Vec<u8>, u32, u32, [f32; 4])> {
    struct Row<'a> {
        spans: Vec<&'a SceneSpan>,
        lx: f32,
        ly: f32,
        w: f32,
        top: f32,
        bot: f32,
    }
    let mut rows = Vec::with_capacity(tb.lines.len());
    let mut dy = 0.0f32;
    for (i, line) in tb.lines.iter().enumerate() {
        if i > 0 {
            dy += line.max_font_size * tb.line_height_ratio * scale;
        }
        let mut total_w = 0.0f32;
        let mut top_ext = 2.0f32;
        let mut bot_ext = 2.0f32;
        let refs: Vec<&SceneSpan> = line.spans.iter().collect();
        for &sp in &refs {
            let (font, eff_size, y_shift) = span_metrics(sp, scale);
            let (sw, asc, desc) = measure_text(&sp.text, font, eff_size, sp.is_bold, sp.is_italic);
            total_w += sw;
            top_ext = top_ext.max(asc - y_shift);
            let ul = if sp.is_underline {
                0.22 * eff_size
            } else {
                0.0
            };
            bot_ext = bot_ext.max((desc + y_shift).max(ul + y_shift));
        }
        let lx = match tb.align {
            TextAlign::Center => -total_w * 0.5,
            TextAlign::Right => -total_w,
            TextAlign::Left | TextAlign::Justify => 0.0,
        };
        rows.push(Row {
            spans: refs,
            lx,
            ly: dy,
            w: total_w,
            top: top_ext,
            bot: bot_ext,
        });
    }

    let (mut min_x, mut max_x, mut min_y, mut max_y) = (f32::MAX, f32::MIN, f32::MAX, f32::MIN);
    for r in &rows {
        min_x = min_x.min(r.lx);
        max_x = max_x.max(r.lx + r.w);
        min_y = min_y.min(r.ly - r.top);
        max_y = max_y.max(r.ly + r.bot);
    }
    if max_x <= min_x || max_y <= min_y {
        return None;
    }

    let pad = 4.0f32;
    min_x -= pad;
    max_x += pad;
    min_y -= pad;
    max_y += pad;

    // Direct single-surface pipeline for horizontal text (eliminates scratch Pixmap, 2x supersampling, and blit)
    if tb.rotation_deg.abs() <= 0.05 {
        let dw = (max_x - min_x).ceil().clamp(4.0, 8192.0) as u32;
        let dh = (max_y - min_y).ceil().clamp(4.0, 8192.0) as u32;
        let mut dest = Pixmap::new(dw, dh)?;
        let (piv_lx, piv_ly) = (-min_x, -min_y);
        for r in &rows {
            draw_span_row(
                &r.spans,
                piv_lx + r.lx,
                piv_ly + r.ly,
                scale,
                0.0,
                &mut dest,
            );
        }
        let world_bounds = [
            tb.anchor[0] + min_x / scale,
            tb.anchor[1] + min_y / scale,
            tb.anchor[0] + max_x / scale,
            tb.anchor[1] + max_y / scale,
        ];
        let mut rgba = dest.take();
        for px in rgba.chunks_exact_mut(4) {
            let a = px[3] as f32;
            if a > 0.0 && a < 255.0 {
                let inv_a = 255.0 / a;
                px[0] = ((px[0] as f32 * inv_a).round() as u8).min(255);
                px[1] = ((px[1] as f32 * inv_a).round() as u8).min(255);
                px[2] = ((px[2] as f32 * inv_a).round() as u8).min(255);
            }
        }
        return Some((rgba, dw, dh, world_bounds));
    }

    let ss = 2.0f32;
    let sw = ((max_x - min_x) * ss).ceil().clamp(4.0, 8192.0) as u32;
    let sh = ((max_y - min_y) * ss).ceil().clamp(4.0, 8192.0) as u32;
    let mut scratch = Pixmap::new(sw, sh)?;
    let (piv_lx, piv_ly) = (-min_x, -min_y);
    for r in &rows {
        draw_span_row(
            &r.spans,
            (piv_lx + r.lx) * ss,
            (piv_ly + r.ly) * ss,
            scale * ss,
            0.0,
            &mut scratch,
        );
    }

    let rad = tb.rotation_deg.to_radians();
    let cos_a = rad.cos();
    let sin_a = rad.sin();
    let corners = [
        [min_x, min_y],
        [max_x, min_y],
        [max_x, max_y],
        [min_x, max_y],
    ];
    let (mut rot_min_x, mut rot_max_x, mut rot_min_y, mut rot_max_y) =
        (f32::MAX, f32::MIN, f32::MAX, f32::MIN);
    for &[cx, cy] in &corners {
        let rx = cx * cos_a - cy * sin_a;
        let ry = cx * sin_a + cy * cos_a;
        rot_min_x = rot_min_x.min(rx);
        rot_max_x = rot_max_x.max(rx);
        rot_min_y = rot_min_y.min(ry);
        rot_max_y = rot_max_y.max(ry);
    }

    let dw = (rot_max_x - rot_min_x).ceil().clamp(4.0, 8192.0) as u32;
    let dh = (rot_max_y - rot_min_y).ceil().clamp(4.0, 8192.0) as u32;
    let mut dest = Pixmap::new(dw, dh)?;
    let xform = Transform::from_scale(1.0 / ss, 1.0 / ss)
        .post_translate(-piv_lx, -piv_ly)
        .post_rotate(tb.rotation_deg)
        .post_translate(-rot_min_x, -rot_min_y);
    let paint = PixmapPaint {
        quality: FilterQuality::Bilinear,
        ..Default::default()
    };
    dest.draw_pixmap(0, 0, scratch.as_ref(), &paint, xform, None);

    let world_bounds = [
        tb.anchor[0] + rot_min_x / scale,
        tb.anchor[1] + rot_min_y / scale,
        tb.anchor[0] + rot_max_x / scale,
        tb.anchor[1] + rot_max_y / scale,
    ];

    let mut rgba = dest.take();
    for px in rgba.chunks_exact_mut(4) {
        let a = px[3] as f32;
        if a > 0.0 && a < 255.0 {
            let inv_a = 255.0 / a;
            px[0] = ((px[0] as f32 * inv_a).round() as u8).min(255);
            px[1] = ((px[1] as f32 * inv_a).round() as u8).min(255);
            px[2] = ((px[2] as f32 * inv_a).round() as u8).min(255);
        }
    }

    Some((rgba, dw, dh, world_bounds))
}

/// Rasterize a unified `RenderScene` into a `tiny_skia::Pixmap`.
pub fn render_scene_to_pixmap(
    scene: &RenderScene,
    pixmap: &mut Pixmap,
    scale: f32,
    off_x: f32,
    off_y: f32,
) {
    let mut fill_paint = Paint {
        anti_alias: true,
        ..Default::default()
    };
    let mut stroke_paint = Paint {
        anti_alias: true,
        ..Default::default()
    };

    for node in &scene.nodes {
        match &node.kind {
            SceneNodeKind::Path {
                segments,
                fill,
                stroke,
                clip,
            } => {
                let Some(path) = build_skia_path(segments, scale, off_x, off_y) else {
                    continue;
                };
                let mask_opt = clip.as_ref().and_then(|c| {
                    let clip_path = build_skia_path(&c.segments, scale, off_x, off_y)?;
                    let mut mask = Mask::new(pixmap.width(), pixmap.height())?;
                    let rule = if c.even_odd {
                        FillRule::EvenOdd
                    } else {
                        FillRule::Winding
                    };
                    mask.fill_path(&clip_path, rule, true, Transform::identity());
                    Some(mask)
                });
                let mask_ref = mask_opt.as_ref();
                if let Some(f) = fill {
                    match f {
                        SceneFill::Solid(c) => {
                            fill_paint.shader = Shader::SolidColor(to_skia_color(*c));
                        }
                        SceneFill::Radial {
                            center,
                            radius,
                            inner,
                            outer,
                        } => {
                            let c_px = Point::from_xy(
                                (center[0] + off_x) * scale,
                                (center[1] + off_y) * scale,
                            );
                            let mid_rgb = [
                                (inner.rgb[0] + outer.rgb[0]) * 0.5,
                                (inner.rgb[1] + outer.rgb[1]) * 0.5,
                                (inner.rgb[2] + outer.rgb[2]) * 0.5,
                            ];
                            let stops = vec![
                                GradientStop::new(0.0, to_skia_color(*inner)),
                                GradientStop::new(
                                    0.45,
                                    to_skia_color(SceneColor::new(mid_rgb, inner.alpha)),
                                ),
                                GradientStop::new(1.0, to_skia_color(*outer)),
                            ];
                            if let Some(sh) = RadialGradient::new(
                                c_px,
                                0.0,
                                c_px,
                                (radius * scale).max(1.0),
                                stops,
                                SpreadMode::Pad,
                                Transform::identity(),
                            ) {
                                fill_paint.shader = sh;
                            } else {
                                fill_paint.shader = Shader::SolidColor(to_skia_color(*outer));
                            }
                        }
                        SceneFill::Linear {
                            start,
                            end,
                            start_color,
                            end_color,
                        } => {
                            let p0 = Point::from_xy(
                                (start[0] + off_x) * scale,
                                (start[1] + off_y) * scale,
                            );
                            let p1 =
                                Point::from_xy((end[0] + off_x) * scale, (end[1] + off_y) * scale);
                            let stops = vec![
                                GradientStop::new(0.0, to_skia_color(*start_color)),
                                GradientStop::new(1.0, to_skia_color(*end_color)),
                            ];
                            if let Some(sh) = LinearGradient::new(
                                p0,
                                p1,
                                stops,
                                SpreadMode::Pad,
                                Transform::identity(),
                            ) {
                                fill_paint.shader = sh;
                            } else {
                                fill_paint.shader = Shader::SolidColor(to_skia_color(*start_color));
                            }
                        }
                    }
                    pixmap.fill_path(
                        &path,
                        &fill_paint,
                        FillRule::Winding,
                        Transform::identity(),
                        mask_ref,
                    );
                }
                if let Some(st) = stroke {
                    stroke_paint.shader = Shader::SolidColor(to_skia_color(st.color));
                    let dash = st.dash.and_then(|d| {
                        StrokeDash::new(vec![(d[0] * scale).max(2.0), (d[1] * scale).max(2.0)], 0.0)
                    });
                    let sk = Stroke {
                        width: (st.width * scale).max(0.01),
                        line_cap: if st.round_cap {
                            LineCap::Round
                        } else {
                            LineCap::Butt
                        },
                        dash,
                        ..Default::default()
                    };
                    pixmap.stroke_path(&path, &stroke_paint, &sk, Transform::identity(), mask_ref);
                }
            }
            SceneNodeKind::Image {
                bounds,
                width,
                height,
                rgba,
            } => {
                if *width == 0
                    || *height == 0
                    || rgba.len() < (*width as usize * *height as usize * 4)
                {
                    continue;
                }
                let mut premul = Vec::with_capacity(rgba.len());
                for px in rgba.chunks_exact(4) {
                    let a = px[3] as u16;
                    premul.push(((px[0] as u16 * a) / 255) as u8);
                    premul.push(((px[1] as u16 * a) / 255) as u8);
                    premul.push(((px[2] as u16 * a) / 255) as u8);
                    premul.push(px[3]);
                }
                if let Some(src) = PixmapRef::from_bytes(&premul, *width, *height) {
                    let xform = Transform::from_scale(
                        ((bounds[2] - bounds[0]) * scale) / (*width as f32).max(1.0),
                        ((bounds[3] - bounds[1]) * scale) / (*height as f32).max(1.0),
                    )
                    .post_translate((bounds[0] + off_x) * scale, (bounds[1] + off_y) * scale);
                    let paint = PixmapPaint {
                        quality: FilterQuality::Bilinear,
                        ..Default::default()
                    };
                    pixmap.draw_pixmap(0, 0, src, &paint, xform, None);
                }
            }
            SceneNodeKind::Text(tb) => render_positioned_text(tb, pixmap, scale, off_x, off_y),
        }
    }
}
