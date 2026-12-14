//! Pure-Rust Vector SVG Emitter Backend for `RenderScene`
//!
//! Shares 100% of the Z-ordered `RenderScene` IR with `tiny_skia` (`rasterizer.rs`),
//! including radial/linear shaded gradients, even-odd/winding clip paths, Bézier curves,
//! stacked/rotated typography, and embedded RGBA images—with zero ChemDrawSDK dependency.

use super::scene::{
    PathSegment, PositionedText, RenderScene, SceneColor, SceneFill, SceneNodeKind, SceneSpan,
    TextAlign, build_render_scene, justify_line_space_advance,
};
use super::typography::measure_text;
use crate::color::generic_rgb_to_rgba8;
use crate::xcdx_export::compute_document_logical_bounds;
use chemdraw_xcdx::XcdxDocument;
use std::fmt::Write;

#[inline]
fn svg_hex_and_alpha(c: SceneColor) -> (String, f32) {
    let [r, g, b, a] = generic_rgb_to_rgba8(c.rgb, c.alpha);
    (format!("#{:02x}{:02x}{:02x}", r, g, b), (a as f32) / 255.0)
}

#[inline]
fn rgb_to_hex(rgb: [f32; 3]) -> String {
    let [r, g, b, _] = generic_rgb_to_rgba8(rgb, 255);
    format!("#{:02x}{:02x}{:02x}", r, g, b)
}

fn xml_escape(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for ch in s.chars() {
        match ch {
            '&' => out.push_str("&amp;"),
            '<' => out.push_str("&lt;"),
            '>' => out.push_str("&gt;"),
            '"' => out.push_str("&quot;"),
            '\'' => out.push_str("&apos;"),
            _ => out.push(ch),
        }
    }
    out
}

fn build_svg_path_d(segs: &[PathSegment], off_x: f32, off_y: f32) -> String {
    let mut d = String::with_capacity(segs.len() * 18);
    for seg in segs {
        if !d.is_empty() {
            d.push(' ');
        }
        match *seg {
            PathSegment::MoveTo(p) => {
                let _ = write!(d, "M{:.2} {:.2}", p[0] + off_x, p[1] + off_y);
            }
            PathSegment::LineTo(p) => {
                let _ = write!(d, "L{:.2} {:.2}", p[0] + off_x, p[1] + off_y);
            }
            PathSegment::CubicTo(c1, c2, e) => {
                let _ = write!(
                    d,
                    "C{:.2} {:.2} {:.2} {:.2} {:.2} {:.2}",
                    c1[0] + off_x,
                    c1[1] + off_y,
                    c2[0] + off_x,
                    c2[1] + off_y,
                    e[0] + off_x,
                    e[1] + off_y
                );
            }
            PathSegment::Close => d.push('Z'),
        }
    }
    d
}

fn span_metrics(span: &SceneSpan) -> (&str, f32, f32) {
    let font = span.font_family.as_str();
    let font_size = span.font_size;
    if span.is_subscript {
        (font, font_size * 0.75, font_size * 0.212)
    } else if span.is_superscript {
        (font, font_size * 0.75, -font_size * 0.358)
    } else {
        (font, font_size, 0.0)
    }
}

fn measure_span_pt(span: &SceneSpan, eff_size: f32) -> f32 {
    let (sw, _, _) = measure_text(
        &span.text,
        &span.font_family,
        eff_size,
        span.is_bold,
        span.is_italic,
    );
    if sw > 0.05 {
        sw
    } else {
        let factor = if span.is_bold { 0.62 } else { 0.56 };
        (span.text.chars().count() as f32) * eff_size * factor
    }
}

fn emit_svg_text(tb: &PositionedText, body: &mut String, off_x: f32, off_y: f32) {
    let px = tb.anchor[0] + off_x;
    let py = tb.anchor[1] + off_y;

    let mut dy = 0.0f32;
    if tb.rotation_deg.abs() > 0.05 {
        let _ = writeln!(
            body,
            "<g transform=\"rotate({:.2} {:.2} {:.2})\">",
            tb.rotation_deg, px, py
        );
    }

    for (i, line) in tb.lines.iter().enumerate() {
        if i > 0 {
            dy += line.max_font_size * tb.line_height_ratio;
        }
        let mut total_w = 0.0f32;
        let mut widths = Vec::with_capacity(line.spans.len());
        let mut space_cnt = 0usize;
        for sp in &line.spans {
            let (_, eff_size, _) = span_metrics(sp);
            let w = measure_span_pt(sp, eff_size);
            widths.push(w);
            total_w += w;
            space_cnt += sp.text.matches(' ').count();
        }
        let extra_adv = justify_line_space_advance(tb, i, total_w, space_cnt, 1.0);
        let eff_total_w = total_w + extra_adv * (space_cnt as f32);
        let mut curr_x = px
            + match tb.align {
                TextAlign::Center => -eff_total_w * 0.5,
                TextAlign::Right => -eff_total_w,
                TextAlign::Left | TextAlign::Justify => 0.0,
            };
        let base_y = py + dy;

        for (sp, sw) in line.spans.iter().zip(widths.into_iter()) {
            let sp_spaces = sp.text.matches(' ').count();
            let sp_extra = extra_adv * (sp_spaces as f32);
            if !sp.text.is_empty() {
                let (font, eff_size, y_shift) = span_metrics(sp);
                let col_hex = rgb_to_hex(sp.color);
                let weight = if sp.is_bold {
                    " font-weight=\"bold\""
                } else {
                    ""
                };
                let style = if sp.is_italic {
                    " font-style=\"italic\""
                } else {
                    ""
                };
                let deco = if sp.is_underline {
                    " text-decoration=\"underline\""
                } else {
                    ""
                };
                let word_sp = if extra_adv > 0.05 && sp_spaces > 0 {
                    format!(" word-spacing=\"{:.2}px\"", extra_adv)
                } else {
                    String::new()
                };
                let _ = writeln!(
                    body,
                    "<text x=\"{:.2}\" y=\"{:.2}\" font-family=\"{}, Arial, Helvetica, sans-serif\" font-size=\"{:.2}\" fill=\"{}\"{}{}{}{} xml:space=\"preserve\">{}</text>",
                    curr_x,
                    base_y + y_shift,
                    xml_escape(font),
                    eff_size,
                    col_hex,
                    weight,
                    style,
                    deco,
                    word_sp,
                    xml_escape(&sp.text)
                );
            }
            curr_x += sw + sp_extra;
        }
    }

    if tb.rotation_deg.abs() > 0.05 {
        body.push_str("</g>\n");
    }
}

fn base64_encode(bytes: &[u8]) -> String {
    const TABLE: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    let mut out = String::with_capacity((bytes.len() + 2) / 3 * 4);
    for chunk in bytes.chunks(3) {
        let b0 = chunk[0] as u32;
        let b1 = if chunk.len() > 1 { chunk[1] as u32 } else { 0 };
        let b2 = if chunk.len() > 2 { chunk[2] as u32 } else { 0 };
        let triple = (b0 << 16) | (b1 << 8) | b2;
        out.push(TABLE[((triple >> 18) & 0x3F) as usize] as char);
        out.push(TABLE[((triple >> 12) & 0x3F) as usize] as char);
        if chunk.len() > 1 {
            out.push(TABLE[((triple >> 6) & 0x3F) as usize] as char);
        } else {
            out.push('=');
        }
        if chunk.len() > 2 {
            out.push(TABLE[(triple & 0x3F) as usize] as char);
        } else {
            out.push('=');
        }
    }
    out
}

/// Emit a pure-Rust vector SVG string directly from a unified `RenderScene`.
pub fn render_scene_to_svg(
    scene: &RenderScene,
    width_pt: f32,
    height_pt: f32,
    off_x: f32,
    off_y: f32,
    transparent: bool,
) -> String {
    let mut defs = String::new();
    let mut body = String::with_capacity(scene.nodes.len() * 96);
    let mut grad_id = 0usize;
    let mut clip_id = 0usize;

    if !transparent {
        let bg_hex = rgb_to_hex(scene.bg_color);
        let _ = writeln!(
            body,
            "<rect width=\"{:.2}\" height=\"{:.2}\" fill=\"{}\"/>",
            width_pt, height_pt, bg_hex
        );
    }

    for node in &scene.nodes {
        match &node.kind {
            SceneNodeKind::Path {
                segments,
                fill,
                stroke,
                clip,
            } => {
                if segments.is_empty() {
                    continue;
                }
                let d = build_svg_path_d(segments, off_x, off_y);
                if d.is_empty() {
                    continue;
                }

                let clip_attr = if let Some(c) = clip {
                    clip_id += 1;
                    let cid = format!("cp{}", clip_id);
                    let cd = build_svg_path_d(&c.segments, off_x, off_y);
                    let rule = if c.even_odd { "evenodd" } else { "nonzero" };
                    let _ = writeln!(
                        defs,
                        "<clipPath id=\"{}\"><path d=\"{}\" clip-rule=\"{}\"/></clipPath>",
                        cid, cd, rule
                    );
                    format!(" clip-path=\"url(#{})\"", cid)
                } else {
                    String::new()
                };

                let mut fill_attr = " fill=\"none\"".to_string();
                if let Some(f) = fill {
                    match f {
                        SceneFill::Solid(c) => {
                            let (hex, a) = svg_hex_and_alpha(*c);
                            if a < 0.999 {
                                fill_attr = format!(" fill=\"{}\" fill-opacity=\"{:.3}\"", hex, a);
                            } else {
                                fill_attr = format!(" fill=\"{}\"", hex);
                            }
                        }
                        SceneFill::Radial {
                            center,
                            radius,
                            inner,
                            outer,
                        } => {
                            grad_id += 1;
                            let gid = format!("rg{}", grad_id);
                            let mid_rgb = [
                                (inner.rgb[0] + outer.rgb[0]) * 0.5,
                                (inner.rgb[1] + outer.rgb[1]) * 0.5,
                                (inner.rgb[2] + outer.rgb[2]) * 0.5,
                            ];
                            let (h_in, a_in) = svg_hex_and_alpha(*inner);
                            let (h_mid, a_mid) =
                                svg_hex_and_alpha(SceneColor::new(mid_rgb, inner.alpha));
                            let (h_out, a_out) = svg_hex_and_alpha(*outer);
                            let _ = writeln!(
                                defs,
                                "<radialGradient id=\"{}\" gradientUnits=\"userSpaceOnUse\" cx=\"{:.2}\" cy=\"{:.2}\" r=\"{:.2}\"><stop offset=\"0%\" stop-color=\"{}\" stop-opacity=\"{:.3}\"/><stop offset=\"45%\" stop-color=\"{}\" stop-opacity=\"{:.3}\"/><stop offset=\"100%\" stop-color=\"{}\" stop-opacity=\"{:.3}\"/></radialGradient>",
                                gid,
                                center[0] + off_x,
                                center[1] + off_y,
                                radius.max(0.5),
                                h_in,
                                a_in,
                                h_mid,
                                a_mid,
                                h_out,
                                a_out
                            );
                            fill_attr = format!(" fill=\"url(#{})\"", gid);
                        }
                        SceneFill::Linear {
                            start,
                            end,
                            start_color,
                            end_color,
                        } => {
                            grad_id += 1;
                            let gid = format!("lg{}", grad_id);
                            let (h_s, a_s) = svg_hex_and_alpha(*start_color);
                            let (h_e, a_e) = svg_hex_and_alpha(*end_color);
                            let _ = writeln!(
                                defs,
                                "<linearGradient id=\"{}\" gradientUnits=\"userSpaceOnUse\" x1=\"{:.2}\" y1=\"{:.2}\" x2=\"{:.2}\" y2=\"{:.2}\"><stop offset=\"0%\" stop-color=\"{}\" stop-opacity=\"{:.3}\"/><stop offset=\"100%\" stop-color=\"{}\" stop-opacity=\"{:.3}\"/></linearGradient>",
                                gid,
                                start[0] + off_x,
                                start[1] + off_y,
                                end[0] + off_x,
                                end[1] + off_y,
                                h_s,
                                a_s,
                                h_e,
                                a_e
                            );
                            fill_attr = format!(" fill=\"url(#{})\"", gid);
                        }
                    }
                }

                let stroke_attr = if let Some(st) = stroke {
                    let (hex, a) = svg_hex_and_alpha(st.color);
                    let mut sa = format!(
                        " stroke=\"{}\" stroke-width=\"{:.2}\"",
                        hex,
                        st.width.max(0.05)
                    );
                    if a < 0.999 {
                        let _ = write!(sa, " stroke-opacity=\"{:.3}\"", a);
                    }
                    if st.round_cap {
                        sa.push_str(" stroke-linecap=\"round\" stroke-linejoin=\"round\"");
                    } else {
                        sa.push_str(" stroke-linecap=\"butt\" stroke-linejoin=\"miter\"");
                    }
                    if let Some(dsh) = st.dash {
                        let _ = write!(
                            sa,
                            " stroke-dasharray=\"{:.2},{:.2}\"",
                            dsh[0].max(1.0),
                            dsh[1].max(1.0)
                        );
                    }
                    sa
                } else {
                    String::new()
                };

                let _ = writeln!(
                    body,
                    "<path d=\"{}\"{}{}{}/>",
                    d, fill_attr, stroke_attr, clip_attr
                );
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
                if let Some(img) = image::RgbaImage::from_raw(*width, *height, rgba.clone()) {
                    let mut png_buf = Vec::new();
                    let enc = image::codecs::png::PngEncoder::new(&mut png_buf);
                    if image::ImageEncoder::write_image(
                        enc,
                        img.as_raw(),
                        *width,
                        *height,
                        image::ExtendedColorType::Rgba8,
                    )
                    .is_ok()
                    {
                        let b64 = base64_encode(&png_buf);
                        let _ = writeln!(
                            body,
                            "<image x=\"{:.2}\" y=\"{:.2}\" width=\"{:.2}\" height=\"{:.2}\" href=\"data:image/png;base64,{}\"/>",
                            bounds[0] + off_x,
                            bounds[1] + off_y,
                            (bounds[2] - bounds[0]).max(1.0),
                            (bounds[3] - bounds[1]).max(1.0),
                            b64
                        );
                    }
                }
            }
            SceneNodeKind::Text(tb) => emit_svg_text(tb, &mut body, off_x, off_y),
        }
    }

    let mut out = String::with_capacity(defs.len() + body.len() + 180);
    let _ = writeln!(
        out,
        "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 {:.2} {:.2}\" width=\"100%\" height=\"100%\" style=\"max-width:100%;max-height:100%;display:block;\">",
        width_pt, height_pt
    );
    if !defs.is_empty() {
        out.push_str("<defs>\n");
        out.push_str(&defs);
        out.push_str("</defs>\n");
    }
    out.push_str(&body);
    out.push_str("</svg>");
    out
}

/// Pure-Rust high-fidelity XCDX document to vector SVG renderer.
pub fn render_xcdx_document_to_svg(doc: &XcdxDocument, transparent: bool) -> String {
    let [min_x, min_y, max_x, max_y] = compute_document_logical_bounds(doc);
    let border = 2.0f32;
    let min_x_pt = min_x - border;
    let min_y_pt = min_y - border;
    let max_x_pt = max_x + border;
    let max_y_pt = max_y + border;

    let width_pt = (max_x_pt - min_x_pt).max(8.0);
    let height_pt = (max_y_pt - min_y_pt).max(8.0);
    let off_x = -min_x_pt;
    let off_y = -min_y_pt;

    let mut scene = build_render_scene(doc, &[]);
    scene.bg_color = doc.document.theme.bg_rgb;

    render_scene_to_svg(&scene, width_pt, height_pt, off_x, off_y, transparent)
}
