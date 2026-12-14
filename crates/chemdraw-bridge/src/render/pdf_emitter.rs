//! Pure-Rust Vector PDF 1.4 Emitter Backend for `RenderScene`
//!
//! Shares the exact Z-ordered `RenderScene` intermediate representation with `rasterizer.rs`
//! and `svg_emitter.rs`, emitting publication-grade vector paths, even-odd/winding clip masks,
//! shaded gradients, alpha graphics states, Flate-compressed RGBA images, and crisp typography
//! with zero `ChemDrawSDK` dependency.

use super::rasterizer::rasterize_positioned_text_node;
use super::scene::{
    PathSegment, PositionedText, RenderScene, SceneColor, SceneFill, SceneNodeKind, SceneSpan,
    SceneStroke, TextAlign, build_render_scene,
};
use super::typography::measure_text;
use crate::cdxml::tags::tag_color::generic_rgb_to_rgba8;
use crate::export::cdxml::compute_document_logical_bounds;
use crate::model::CdxmlDocument;
use crate::render::resolve_cdxml_color;
use flate2::Compression;
use flate2::write::ZlibEncoder;
use std::collections::HashMap;
use std::fmt::Write as FmtWrite;
use std::io::Write as IoWrite;

struct PdfImageAsset {
    name: String,
    width: u32,
    height: u32,
    rgb_zlib: Vec<u8>,
    alpha_zlib: Option<Vec<u8>>,
}

#[inline]
fn srgb_floats_and_alpha(c: SceneColor) -> ([f32; 3], u8) {
    let [r, g, b, a] = generic_rgb_to_rgba8(c.rgb, c.alpha);
    (
        [
            f32::from(r) / 255.0,
            f32::from(g) / 255.0,
            f32::from(b) / 255.0,
        ],
        a,
    )
}

#[inline]
fn generic_rgb_to_pdf_srgb(rgb: [f32; 3]) -> [f32; 3] {
    let [r, g, b, _] = generic_rgb_to_rgba8(rgb, 255);
    [
        f32::from(r) / 255.0,
        f32::from(g) / 255.0,
        f32::from(b) / 255.0,
    ]
}

fn zlib_compress(raw: &[u8]) -> Vec<u8> {
    let mut enc = ZlibEncoder::new(Vec::new(), Compression::default());
    let _ = enc.write_all(raw);
    enc.finish().unwrap_or_default()
}

fn register_rgba_image(
    images: &mut Vec<PdfImageAsset>,
    width: u32,
    height: u32,
    rgba: &[u8],
) -> Option<String> {
    let px_count = (width as usize).saturating_mul(height as usize);
    if width == 0 || height == 0 || rgba.len() < px_count.saturating_mul(4) {
        return None;
    }
    let mut rgb = Vec::with_capacity(px_count * 3);
    let mut alpha = Vec::with_capacity(px_count);
    let mut has_transparency = false;
    for px in rgba[..px_count * 4].as_chunks::<4>().0 {
        rgb.push(px[0]);
        rgb.push(px[1]);
        rgb.push(px[2]);
        alpha.push(px[3]);
        if px[3] < 255 {
            has_transparency = true;
        }
    }
    let name = format!("Im{}", images.len() + 1);
    images.push(PdfImageAsset {
        name: name.clone(),
        width,
        height,
        rgb_zlib: zlib_compress(&rgb),
        alpha_zlib: if has_transparency {
            Some(zlib_compress(&alpha))
        } else {
            None
        },
    });
    Some(name)
}

fn get_or_register_gs(
    gs_map: &mut HashMap<(u8, u8), String>,
    gs_list: &mut Vec<(String, f32, f32)>,
    fill_alpha: u8,
    stroke_alpha: u8,
) -> String {
    if let Some(existing) = gs_map.get(&(fill_alpha, stroke_alpha)) {
        return existing.clone();
    }
    let name = format!("GS{}", gs_list.len() + 1);
    gs_list.push((
        name.clone(),
        f32::from(fill_alpha) / 255.0,
        f32::from(stroke_alpha) / 255.0,
    ));
    gs_map.insert((fill_alpha, stroke_alpha), name.clone());
    name
}

fn emit_pdf_path_ops(
    segs: &[PathSegment],
    off_x: f32,
    off_y: f32,
    page_h: f32,
    out: &mut String,
) -> [f32; 4] {
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    let mut track = |x: f32, y: f32| {
        min_x = min_x.min(x);
        min_y = min_y.min(y);
        max_x = max_x.max(x);
        max_y = max_y.max(y);
    };
    let tx = |p: [f32; 2]| -> (f32, f32) { (p[0] + off_x, page_h - (p[1] + off_y)) };

    for seg in segs {
        match *seg {
            PathSegment::MoveTo(p) => {
                track(p[0], p[1]);
                let (x, y) = tx(p);
                let _ = writeln!(out, "{:.3} {:.3} m", x, y);
            }
            PathSegment::LineTo(p) => {
                track(p[0], p[1]);
                let (x, y) = tx(p);
                let _ = writeln!(out, "{:.3} {:.3} l", x, y);
            }
            PathSegment::CubicTo(c1, c2, e) => {
                track(c1[0], c1[1]);
                track(c2[0], c2[1]);
                track(e[0], e[1]);
                let (c1x, c1y) = tx(c1);
                let (c2x, c2y) = tx(c2);
                let (ex, ey) = tx(e);
                let _ = writeln!(
                    out,
                    "{:.3} {:.3} {:.3} {:.3} {:.3} {:.3} c",
                    c1x, c1y, c2x, c2y, ex, ey
                );
            }
            PathSegment::Close => {
                out.push_str("h\n");
            }
        }
    }
    if !min_x.is_finite() {
        [0.0, 0.0, 0.0, 0.0]
    } else {
        [min_x, min_y, max_x, max_y]
    }
}

fn lerp_scene_color(c0: SceneColor, c1: SceneColor, t: f32) -> ([f32; 3], u8) {
    let u = t.clamp(0.0, 1.0);
    let (rgb0, a0) = srgb_floats_and_alpha(c0);
    let (rgb1, a1) = srgb_floats_and_alpha(c1);
    let rgb = [
        rgb0[0] + (rgb1[0] - rgb0[0]) * u,
        rgb0[1] + (rgb1[1] - rgb0[1]) * u,
        rgb0[2] + (rgb1[2] - rgb0[2]) * u,
    ];
    let a = (f32::from(a0) + (f32::from(a1) - f32::from(a0)) * u)
        .round()
        .clamp(0.0, 255.0) as u8;
    (rgb, a)
}

fn emit_stroke_style(stroke: &SceneStroke, out: &mut String) {
    let ([r, g, b], _) = srgb_floats_and_alpha(stroke.color);
    let cap = if stroke.round_cap { 1 } else { 0 };
    let join = if stroke.round_cap { 1 } else { 0 };
    let _ = writeln!(
        out,
        "{:.4} {:.4} {:.4} RG {:.3} w {} J {} j 4.00 M",
        r,
        g,
        b,
        stroke.width.max(0.05),
        cap,
        join
    );
    if let Some([on, off]) = stroke.dash {
        let _ = writeln!(out, "[{:.2} {:.2}] 0 d", on, off);
    } else {
        out.push_str("[] 0 d\n");
    }
}

fn select_pdf_font_resource(family: &str, bold: bool, italic: bool) -> &'static str {
    let lower = family.to_ascii_lowercase();
    if lower.contains("symbol") {
        "/F7"
    } else if lower.contains("courier") || lower.contains("mono") {
        "/F6"
    } else if lower.contains("times") || lower.contains("serif") {
        "/F5"
    } else {
        match (bold, italic) {
            (true, true) => "/F4",
            (false, true) => "/F3",
            (true, false) => "/F2",
            (false, false) => "/F1",
        }
    }
}

fn escape_pdf_literal(s: &str) -> String {
    let mut out = String::with_capacity(s.len() + 4);
    for ch in s.chars() {
        match ch {
            '(' => out.push_str("\\("),
            ')' => out.push_str("\\)"),
            '\\' => out.push_str("\\\\"),
            c if c.is_ascii() && !c.is_ascii_control() => out.push(c),
            _ => out.push('?'),
        }
    }
    out
}

fn text_is_pure_ascii_printable(tb: &PositionedText) -> bool {
    tb.lines.iter().all(|line| {
        line.spans.iter().all(|sp| {
            !sp.font_family.eq_ignore_ascii_case("Symbol")
                && sp
                    .text
                    .chars()
                    .all(|c| c.is_ascii() && !c.is_ascii_control())
        })
    })
}

fn span_metrics_pt(span: &SceneSpan) -> (&str, f32, f32) {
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

fn emit_pdf_text_node(
    tb: &PositionedText,
    off_x: f32,
    off_y: f32,
    page_h: f32,
    images: &mut Vec<PdfImageAsset>,
    out: &mut String,
) {
    if !text_is_pure_ascii_printable(tb) {
        if let Some((rgba, w, h, bounds)) = rasterize_positioned_text_node(tb, 4.0)
            && let Some(im_name) = register_rgba_image(images, w, h, &rgba)
        {
            let bw = (bounds[2] - bounds[0]).max(0.1);
            let bh = (bounds[3] - bounds[1]).max(0.1);
            let x = bounds[0] + off_x;
            let y = page_h - (bounds[3] + off_y);
            let _ = writeln!(
                out,
                "q {:.3} 0 0 {:.3} {:.3} {:.3} cm /{} Do Q",
                bw, bh, x, y, im_name
            );
        }
        return;
    }

    let anchor_x = tb.anchor[0] + off_x;
    let anchor_y = page_h - (tb.anchor[1] + off_y);

    out.push_str("q\n");
    if tb.rotation_deg.abs() > 0.05 {
        // Canvas clockwise rotation `theta` maps to counter-clockwise `-theta` in Y-up PDF space
        let rad = (-tb.rotation_deg).to_radians();
        let (sin_t, cos_t) = rad.sin_cos();
        let _ = writeln!(
            out,
            "1 0 0 1 {:.3} {:.3} cm {:.5} {:.5} {:.5} {:.5} 0 0 cm",
            anchor_x, anchor_y, cos_t, sin_t, -sin_t, cos_t
        );
    } else {
        let _ = writeln!(out, "1 0 0 1 {:.3} {:.3} cm", anchor_x, anchor_y);
    }

    let mut dy_down = 0.0f32;
    for (i, line) in tb.lines.iter().enumerate() {
        if i > 0 {
            dy_down += line.max_font_size * tb.line_height_ratio;
        }
        let mut total_w = 0.0f32;
        let mut widths = Vec::with_capacity(line.spans.len());
        for sp in &line.spans {
            let (font, eff_size, _) = span_metrics_pt(sp);
            let (mut sw, _, _) = measure_text(&sp.text, font, eff_size, sp.is_bold, sp.is_italic);
            if sw <= 0.05 && !sp.text.is_empty() {
                let factor = if sp.is_bold { 0.62 } else { 0.56 };
                sw = (sp.text.chars().count() as f32) * eff_size * factor;
            }
            widths.push(sw);
            total_w += sw;
        }

        let mut curr_x = match tb.align {
            TextAlign::Center => -total_w * 0.5,
            TextAlign::Right => -total_w,
            TextAlign::Left | TextAlign::Justify => 0.0,
        };
        let base_y = -dy_down;

        for (sp, sw) in line.spans.iter().zip(widths) {
            if !sp.text.is_empty() {
                let (font, eff_size, y_shift_down) = span_metrics_pt(sp);
                let [r, g, b] = generic_rgb_to_pdf_srgb(sp.color);
                let font_res = select_pdf_font_resource(font, sp.is_bold, sp.is_italic);
                let py = base_y - y_shift_down;
                let escaped = escape_pdf_literal(&sp.text);
                let _ = writeln!(
                    out,
                    "BT {} {:.2} Tf {:.4} {:.4} {:.4} rg 1 0 0 1 {:.3} {:.3} Tm ({}) Tj ET",
                    font_res, eff_size, r, g, b, curr_x, py, escaped
                );
                if sp.is_underline && sw > 0.5 && !sp.text.trim().is_empty() {
                    let uy = py - 0.14 * eff_size;
                    let uw = (0.07 * eff_size).max(0.5);
                    let _ = writeln!(
                        out,
                        "{:.4} {:.4} {:.4} RG {:.2} w {:.3} {:.3} m {:.3} {:.3} l S",
                        r,
                        g,
                        b,
                        uw,
                        curr_x,
                        uy,
                        curr_x + sw,
                        uy
                    );
                }
            }
            curr_x += sw;
        }
    }
    out.push_str("Q\n");
}

/// Render a pre-built `RenderScene` into publication-quality PDF 1.4 bytes.
pub fn render_scene_to_pdf(
    scene: &RenderScene,
    width_pt: f32,
    height_pt: f32,
    off_x: f32,
    off_y: f32,
    bg_rgb: Option<[f32; 3]>,
) -> Vec<u8> {
    let page_w = width_pt.max(16.0);
    let page_h = height_pt.max(16.0);
    let mut content = String::with_capacity(8192);
    let mut images: Vec<PdfImageAsset> = Vec::new();
    let mut gs_map: HashMap<(u8, u8), String> = HashMap::new();
    let mut gs_list: Vec<(String, f32, f32)> = Vec::new();

    if let Some(bg) = bg_rgb {
        let [r, g, b] = generic_rgb_to_pdf_srgb(bg);
        let _ = writeln!(
            content,
            "q {:.4} {:.4} {:.4} rg 0 0 {:.3} {:.3} re f Q",
            r, g, b, page_w, page_h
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
                if segments.is_empty() || (fill.is_none() && stroke.is_none()) {
                    continue;
                }
                content.push_str("q\n");
                if let Some(cl) = clip
                    && !cl.segments.is_empty()
                {
                    let _ = emit_pdf_path_ops(&cl.segments, off_x, off_y, page_h, &mut content);
                    if cl.even_odd {
                        content.push_str("W* n\n");
                    } else {
                        content.push_str("W n\n");
                    }
                }

                if let Some(fill_style) = fill {
                    match fill_style {
                        SceneFill::Solid(color) => {
                            let ([r, g, b], a) = srgb_floats_and_alpha(*color);
                            if a > 0 {
                                content.push_str("q\n");
                                if a < 255 {
                                    let gs = get_or_register_gs(&mut gs_map, &mut gs_list, a, 255);
                                    let _ = writeln!(content, "/{} gs", gs);
                                }
                                let _ = writeln!(content, "{:.4} {:.4} {:.4} rg", r, g, b);
                                let _ =
                                    emit_pdf_path_ops(segments, off_x, off_y, page_h, &mut content);
                                content.push_str("f\nQ\n");
                            }
                        }
                        SceneFill::Linear {
                            start,
                            end,
                            start_color,
                            end_color,
                        } => {
                            content.push_str("q\n");
                            let _ = emit_pdf_path_ops(segments, off_x, off_y, page_h, &mut content);
                            content.push_str("W n\n");
                            let sx = start[0] + off_x;
                            let sy = page_h - (start[1] + off_y);
                            let ex = end[0] + off_x;
                            let ey = page_h - (end[1] + off_y);
                            let dx = ex - sx;
                            let dy = ey - sy;
                            let len = dx.hypot(dy).max(0.5);
                            let nx = -dy / len;
                            let ny = dx / len;
                            let span_ext = page_w.max(page_h) * 2.0;
                            let bands = 40usize;
                            for bi in 0..bands {
                                let t0 = (bi as f32) / (bands as f32);
                                let t1 = ((bi + 1) as f32) / (bands as f32);
                                let (rgb, a) =
                                    lerp_scene_color(*start_color, *end_color, (t0 + t1) * 0.5);
                                if a == 0 {
                                    continue;
                                }
                                if a < 255 {
                                    let gs = get_or_register_gs(&mut gs_map, &mut gs_list, a, 255);
                                    let _ = writeln!(content, "/{} gs", gs);
                                }
                                let p0x = sx + dx * (t0 - 0.005);
                                let p0y = sy + dy * (t0 - 0.005);
                                let p1x = sx + dx * (t1 + 0.005);
                                let p1y = sy + dy * (t1 + 0.005);
                                let _ = writeln!(
                                    content,
                                    "{:.4} {:.4} {:.4} rg {:.2} {:.2} m {:.2} {:.2} l {:.2} {:.2} l {:.2} {:.2} l h f",
                                    rgb[0],
                                    rgb[1],
                                    rgb[2],
                                    p0x - nx * span_ext,
                                    p0y - ny * span_ext,
                                    p1x - nx * span_ext,
                                    p1y - ny * span_ext,
                                    p1x + nx * span_ext,
                                    p1y + ny * span_ext,
                                    p0x + nx * span_ext,
                                    p0y + ny * span_ext
                                );
                            }
                            content.push_str("Q\n");
                        }
                        SceneFill::Radial {
                            center,
                            radius,
                            inner,
                            outer,
                        } => {
                            content.push_str("q\n");
                            let _ = emit_pdf_path_ops(segments, off_x, off_y, page_h, &mut content);
                            content.push_str("W n\n");
                            let cx = center[0] + off_x;
                            let cy = page_h - (center[1] + off_y);
                            let rad = radius.max(0.5);
                            let rings = 36usize;
                            let (outer_rgb, outer_a) = srgb_floats_and_alpha(*outer);
                            if outer_a > 0 {
                                if outer_a < 255 {
                                    let gs =
                                        get_or_register_gs(&mut gs_map, &mut gs_list, outer_a, 255);
                                    let _ = writeln!(content, "/{} gs", gs);
                                }
                                let _ = writeln!(
                                    content,
                                    "{:.4} {:.4} {:.4} rg 0 0 {:.2} {:.2} re f",
                                    outer_rgb[0], outer_rgb[1], outer_rgb[2], page_w, page_h
                                );
                            }
                            let k = 0.552_284_8f32;
                            for ri in (0..rings).rev() {
                                let t = ((ri as f32) + 0.5) / (rings as f32);
                                let r_cur = rad * ((ri + 1) as f32) / (rings as f32);
                                let (rgb, a) = lerp_scene_color(*inner, *outer, t);
                                if a == 0 {
                                    continue;
                                }
                                if a < 255 {
                                    let gs = get_or_register_gs(&mut gs_map, &mut gs_list, a, 255);
                                    let _ = writeln!(content, "/{} gs", gs);
                                }
                                let c = r_cur * k;
                                let _ = writeln!(
                                    content,
                                    "{:.4} {:.4} {:.4} rg {:.2} {:.2} m {:.2} {:.2} {:.2} {:.2} {:.2} {:.2} c {:.2} {:.2} {:.2} {:.2} {:.2} {:.2} c {:.2} {:.2} {:.2} {:.2} {:.2} {:.2} c {:.2} {:.2} {:.2} {:.2} {:.2} {:.2} c h f",
                                    rgb[0],
                                    rgb[1],
                                    rgb[2],
                                    cx + r_cur,
                                    cy,
                                    cx + r_cur,
                                    cy + c,
                                    cx + c,
                                    cy + r_cur,
                                    cx,
                                    cy + r_cur,
                                    cx - c,
                                    cy + r_cur,
                                    cx - r_cur,
                                    cy + c,
                                    cx - r_cur,
                                    cy,
                                    cx - r_cur,
                                    cy - c,
                                    cx - c,
                                    cy - r_cur,
                                    cx,
                                    cy - r_cur,
                                    cx + c,
                                    cy - r_cur,
                                    cx + r_cur,
                                    cy - c,
                                    cx + r_cur,
                                    cy
                                );
                            }
                            content.push_str("Q\n");
                        }
                    }
                }

                if let Some(st) = stroke
                    && st.color.alpha > 0
                    && st.width > 0.0
                {
                    content.push_str("q\n");
                    if st.color.alpha < 255 {
                        let gs = get_or_register_gs(&mut gs_map, &mut gs_list, 255, st.color.alpha);
                        let _ = writeln!(content, "/{} gs", gs);
                    }
                    emit_stroke_style(st, &mut content);
                    let _ = emit_pdf_path_ops(segments, off_x, off_y, page_h, &mut content);
                    content.push_str("S\nQ\n");
                }

                content.push_str("Q\n");
            }
            SceneNodeKind::Image {
                bounds,
                width,
                height,
                rgba,
            } => {
                if let Some(im_name) = register_rgba_image(&mut images, *width, *height, rgba) {
                    let bw = (bounds[2] - bounds[0]).max(0.1);
                    let bh = (bounds[3] - bounds[1]).max(0.1);
                    let x = bounds[0] + off_x;
                    let y = page_h - (bounds[3] + off_y);
                    let _ = writeln!(
                        content,
                        "q {:.3} 0 0 {:.3} {:.3} {:.3} cm /{} Do Q",
                        bw, bh, x, y, im_name
                    );
                }
            }
            SceneNodeKind::Text(tb) => {
                emit_pdf_text_node(tb, off_x, off_y, page_h, &mut images, &mut content);
            }
        }
    }

    assemble_pdf_file(page_w, page_h, content.as_bytes(), &images, &gs_list)
}

fn assemble_pdf_file(
    page_w: f32,
    page_h: f32,
    content_raw: &[u8],
    images: &[PdfImageAsset],
    gs_list: &[(String, f32, f32)],
) -> Vec<u8> {
    let content_zlib = zlib_compress(content_raw);

    // Object numbering:
    // 1: Catalog
    // 2: Pages
    // 3: Page
    // 4..=10: Standard Type1 Fonts (/F1..=/F7)
    // 11: Page Content Stream
    // 12..: ExtGState objects + Image (+ optional SMask) objects
    let mut objects: Vec<Vec<u8>> = Vec::new();
    objects.push(b"<< /Type /Catalog /Pages 2 0 R >>".to_vec()); // 1
    objects.push(b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>".to_vec()); // 2
    objects.push(Vec::new()); // 3 placeholder for Page

    let font_names = [
        "Helvetica",
        "Helvetica-Bold",
        "Helvetica-Oblique",
        "Helvetica-BoldOblique",
        "Times-Roman",
        "Courier",
        "Symbol",
    ];
    for fname in &font_names {
        let dict = if *fname == "Symbol" {
            format!("<< /Type /Font /Subtype /Type1 /BaseFont /{} >>", fname)
        } else {
            format!(
                "<< /Type /Font /Subtype /Type1 /BaseFont /{} /Encoding /WinAnsiEncoding >>",
                fname
            )
        };
        objects.push(dict.into_bytes());
    }

    // Object 11: Compressed content stream
    let mut content_obj = format!(
        "<< /Length {} /Filter /FlateDecode >>\nstream\n",
        content_zlib.len()
    )
    .into_bytes();
    content_obj.extend_from_slice(&content_zlib);
    content_obj.extend_from_slice(b"\nendstream");
    objects.push(content_obj);

    let mut gs_refs: Vec<(String, usize)> = Vec::new();
    for (name, fill_a, stroke_a) in gs_list {
        let obj_id = objects.len() + 1;
        objects.push(
            format!(
                "<< /Type /ExtGState /ca {:.4} /CA {:.4} >>",
                fill_a, stroke_a
            )
            .into_bytes(),
        );
        gs_refs.push((name.clone(), obj_id));
    }

    let mut im_refs: Vec<(String, usize)> = Vec::new();
    for im in images {
        let smask_id = if let Some(ref alpha_z) = im.alpha_zlib {
            let sid = objects.len() + 1;
            let mut sm_obj = format!(
                "<< /Type /XObject /Subtype /Image /Width {} /Height {} /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter /FlateDecode /Length {} >>\nstream\n",
                im.width,
                im.height,
                alpha_z.len()
            )
            .into_bytes();
            sm_obj.extend_from_slice(alpha_z);
            sm_obj.extend_from_slice(b"\nendstream");
            objects.push(sm_obj);
            Some(sid)
        } else {
            None
        };

        let im_id = objects.len() + 1;
        let smask_clause = smask_id
            .map(|sid| format!(" /SMask {} 0 R", sid))
            .unwrap_or_default();
        let mut im_obj = format!(
            "<< /Type /XObject /Subtype /Image /Width {} /Height {} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode{} /Length {} >>\nstream\n",
            im.width,
            im.height,
            smask_clause,
            im.rgb_zlib.len()
        )
        .into_bytes();
        im_obj.extend_from_slice(&im.rgb_zlib);
        im_obj.extend_from_slice(b"\nendstream");
        objects.push(im_obj);
        im_refs.push((im.name.clone(), im_id));
    }

    // Build Resource dictionary for Page (Object 3)
    let mut res = String::from(
        "<< /Font << /F1 4 0 R /F2 5 0 R /F3 6 0 R /F4 7 0 R /F5 8 0 R /F6 9 0 R /F7 10 0 R >>",
    );
    if !gs_refs.is_empty() {
        res.push_str(" /ExtGState <<");
        for (name, oid) in &gs_refs {
            let _ = write!(res, " /{} {} 0 R", name, oid);
        }
        res.push_str(" >>");
    }
    if !im_refs.is_empty() {
        res.push_str(" /XObject <<");
        for (name, oid) in &im_refs {
            let _ = write!(res, " /{} {} 0 R", name, oid);
        }
        res.push_str(" >>");
    }
    res.push_str(" >>");

    objects[2] = format!(
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {:.2} {:.2}] /Resources {} /Contents 11 0 R >>",
        page_w, page_h, res
    )
    .into_bytes();

    let mut pdf = Vec::with_capacity(content_zlib.len() + 2048);
    pdf.extend_from_slice(b"%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");

    let mut offsets = Vec::with_capacity(objects.len() + 1);
    offsets.push(0usize);
    for (idx, body) in objects.iter().enumerate() {
        offsets.push(pdf.len());
        let _ = IoWrite::write_fmt(&mut pdf, format_args!("{} 0 obj\n", idx + 1));
        pdf.extend_from_slice(body);
        pdf.extend_from_slice(b"\nendobj\n");
    }

    let xref_offset = pdf.len();
    let total_objs = objects.len() + 1;
    let _ = IoWrite::write_fmt(&mut pdf, format_args!("xref\n0 {}\n", total_objs));
    pdf.extend_from_slice(b"0000000000 65535 f \n");
    for &off in &offsets[1..] {
        let _ = IoWrite::write_fmt(&mut pdf, format_args!("{:010} 00000 n \n", off));
    }
    let _ = IoWrite::write_fmt(
        &mut pdf,
        format_args!(
            "trailer\n<< /Size {} /Root 1 0 R >>\nstartxref\n{}\n%%EOF\n",
            total_objs, xref_offset
        ),
    );
    pdf
}

/// Export an entire `CdxmlDocument` directly to publication-quality Vector PDF 1.4 bytes.
pub fn render_cdxml_document_to_pdf(doc: &CdxmlDocument, transparent: bool) -> Vec<u8> {
    let [min_x, min_y, max_x, max_y] = compute_document_logical_bounds(doc);
    let border = 2.0f32;
    let min_x_pt = min_x - border;
    let min_y_pt = min_y - border;
    let max_x_pt = max_x + border;
    let max_y_pt = max_y + border;

    let width_pt = (max_x_pt - min_x_pt).max(16.0);
    let height_pt = (max_y_pt - min_y_pt).max(16.0);

    let bg_rgb = if transparent {
        None
    } else {
        Some(
            doc.settings
                .as_ref()
                .and_then(|s| resolve_cdxml_color(Some(s.bgcolor), &doc.color_table))
                .unwrap_or([1.0, 1.0, 1.0]),
        )
    };

    let scene = build_render_scene(doc, &[]);
    render_scene_to_pdf(&scene, width_pt, height_pt, -min_x_pt, -min_y_pt, bg_rgb)
}
