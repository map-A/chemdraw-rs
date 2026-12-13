//! Tag Handler for `<graphic>`
//!
//! Parses standard geometric primitives (Line, Rectangle, Oval, Circle, Bracket,
//! Orbital lobes/shells, and Chemical Symbols) along with conjugate axes,
//! rounded corners, shaded gradients, drop shadows, and FadePercent color tinting.

use super::tag_bracket::parse_bracket_graphic;
use super::tag_color::resolve_fade_color;
use crate::cdxml::tree::XmlNode;
use crate::model::{ArrowType, GraphicEntity};

/// Parse a `<graphic ...>` XML element into one or more `GraphicEntity` items
#[allow(clippy::too_many_arguments)]
pub fn parse_single_graphic(
    node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    default_line_width: f32,
    default_bold_width: f32,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let graphic_type = node.attr("GraphicType").unwrap_or("Rectangle");
    let arrow_type_str = node.attr("ArrowType");
    let raw_color_idx = node.attr("color").and_then(|s| s.parse::<usize>().ok());
    let line_type = node.attr("LineType").unwrap_or("");
    let rect_type = node.attr("RectangleType").unwrap_or("");
    let is_bold = line_type.contains("Bold") || rect_type.contains("Bold");
    let is_dashed = line_type.contains("Dashed") || rect_type.contains("Dashed");
    let stroke_width = if is_bold {
        node.attr("BoldWidth")
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(default_bold_width)
    } else {
        node.attr("LineWidth")
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(default_line_width)
    };

    if graphic_type == "Bracket" {
        graphics.push((
            z,
            parse_bracket_graphic(node, offset, raw_color_idx, *next_id),
        ));
        *next_id += 1;
    } else if graphic_type == "Symbol" {
        parse_symbol_graphic(
            node,
            offset,
            z,
            stroke_width,
            raw_color_idx,
            next_id,
            graphics,
        );
    } else if let Some(at_str) = arrow_type_str {
        let (start, end) = parse_2d_endpoints(node.attr("p"), offset);
        let arrow_type = match at_str {
            "HalfLeft" => ArrowType::HalfLeft,
            "HalfRight" => ArrowType::HalfRight,
            "Resonance" => ArrowType::Resonance,
            "Equilibrium" => ArrowType::Equilibrium,
            "RetroSynthetic" | "Retrosynthetic" => ArrowType::Retrosynthetic,
            "Hollow" => ArrowType::Hollow,
            _ => ArrowType::Full,
        };
        let raw_hs = node
            .attr("HeadSize")
            .and_then(|s| s.parse::<f32>().ok())
            .unwrap_or(10.0);
        let head_size = if raw_hs > 50.0 {
            (raw_hs / 100.0) * stroke_width
        } else {
            raw_hs
        };
        graphics.push((
            z,
            GraphicEntity::Arrow {
                id: *next_id,
                start,
                end,
                arrow_type,
                head_size,
                stroke_width,
                dashed: is_dashed,
                color_idx: raw_color_idx,
                fill_color_idx: None,
                shaft_spacing: None,
                head_width: None,
                head_center_size: None,
                center: None,
                angular_size: None,
            },
        ));
        *next_id += 1;
    } else if graphic_type == "Orbital"
        && node
            .attr("OrbitalType")
            .map_or(false, |ot| ot.contains("lobe"))
    {
        parse_lobe_orbital(
            node,
            offset,
            z,
            stroke_width,
            raw_color_idx,
            next_id,
            graphics,
        );
    } else if graphic_type == "Oval" || graphic_type == "Circle" || graphic_type == "Orbital" {
        parse_oval_or_orbital(
            node,
            graphic_type,
            offset,
            z,
            stroke_width,
            is_dashed,
            raw_color_idx,
            color_table,
            next_id,
            graphics,
        );
    } else if graphic_type == "Rectangle" {
        let fade_opt = node.attr("FadePercent");
        let (bounds, corner_radius, shaded, shadow_size, shadow_dir, filled) =
            parse_rectangle_geometry(node, offset, default_line_width);
        let fill_color_idx = if shaded || fade_opt.is_some() {
            resolve_fade_color(raw_color_idx, fade_opt, color_table)
        } else if filled {
            raw_color_idx
        } else {
            None
        };
        let border_color_idx = if shaded {
            fill_color_idx
        } else {
            raw_color_idx
        };
        if let Some(pts) = (!shaded && shadow_size.is_none() && corner_radius.is_none())
            .then(|| parse_rotated_rect_corners(node, offset))
            .flatten()
        {
            if filled {
                graphics.push((
                    z,
                    GraphicEntity::Polygon {
                        id: *next_id,
                        points: pts.clone(),
                        stroke_width: 0.0,
                        filled: true,
                        shaded: false,
                        color_idx: fill_color_idx,
                    },
                ));
                *next_id += 1;
            }
            if !filled || (fill_color_idx != border_color_idx && stroke_width > 0.05) {
                graphics.push((
                    z,
                    GraphicEntity::Polygon {
                        id: *next_id,
                        points: pts,
                        stroke_width,
                        filled: false,
                        shaded: false,
                        color_idx: border_color_idx,
                    },
                ));
                *next_id += 1;
            }
        } else {
            graphics.push((
                z,
                GraphicEntity::Rectangle {
                    id: *next_id,
                    bounds,
                    stroke_width,
                    filled,
                    dashed: is_dashed,
                    color_idx: border_color_idx,
                    fill_color_idx,
                    corner_radius,
                    shaded,
                    shadow_size,
                    shadow_dir,
                },
            ));
            *next_id += 1;
        }
    } else if graphic_type == "Line" {
        let (start, end) = if node.attr("p").is_some() {
            parse_2d_endpoints(node.attr("p"), offset)
        } else {
            parse_2d_endpoints(node.attr("BoundingBox"), offset)
        };
        graphics.push((
            z,
            GraphicEntity::Line {
                id: *next_id,
                start,
                end,
                stroke_width,
                dashed: is_dashed,
                color_idx: raw_color_idx,
            },
        ));
        *next_id += 1;
    } else if graphic_type == "Path" {
        let bounds = parse_bbox(node.attr("BoundingBox"), offset);
        let d = node
            .children
            .iter()
            .find(|c| c.tag == "path")
            .and_then(|c| c.attr("data"))
            .or_else(|| node.attr("data"))
            .unwrap_or("")
            .to_string();
        let ft = node.attr("FillType").unwrap_or("");
        let filled = ft == "Solid" || ft == "Shaded" || node.attr("FillColor").is_some();
        let fill_color_idx = node
            .attr("FillColor")
            .and_then(|s| s.parse::<usize>().ok())
            .or(if filled { raw_color_idx } else { None });
        graphics.push((
            z,
            GraphicEntity::Path {
                id: *next_id,
                d,
                bounds,
                offset: [bounds[0], bounds[1]],
                stroke_width,
                color_idx: raw_color_idx,
                fill_color_idx,
                filled,
            },
        ));
        *next_id += 1;
    }
}

fn parse_lobe_orbital(
    node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    stroke_width: f32,
    raw_color_idx: Option<usize>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let ot = node.attr("OrbitalType").unwrap_or("");
    let ft = node.attr("FillType").unwrap_or("");
    let shaded = ot.contains("Shaded") || ft == "Shaded";
    let filled = shaded || ot.contains("Filled") || ft == "Solid";
    let dashed = node
        .attr("LineType")
        .map_or(false, |lt| lt.contains("Dashed"))
        || (!filled && !shaded && ot == "lobe");

    // Directed lobes without Center3D store raw un-normalized BoundingBox as (tip_x, tip_y, base_x, base_y)
    let (base, tip) =
        if let (Some(c_str), Some(m_str)) = (node.attr("Center3D"), node.attr("MajorAxisEnd3D")) {
            let cp: Vec<f32> = c_str
                .split_whitespace()
                .filter_map(|s| s.parse().ok())
                .collect();
            let mp: Vec<f32> = m_str
                .split_whitespace()
                .filter_map(|s| s.parse().ok())
                .collect();
            if cp.len() >= 2 && mp.len() >= 2 {
                (
                    [cp[0] + offset[0], cp[1] + offset[1]],
                    [mp[0] + offset[0], mp[1] + offset[1]],
                )
            } else {
                let (p_tip, p_base) = parse_2d_endpoints(node.attr("BoundingBox"), offset);
                (p_base, p_tip)
            }
        } else {
            let (p_tip, p_base) = parse_2d_endpoints(node.attr("BoundingBox"), offset);
            (p_base, p_tip)
        };

    graphics.push((
        z,
        GraphicEntity::Lobe {
            id: *next_id,
            base,
            tip,
            stroke_width,
            filled,
            shaded,
            dashed,
            color_idx: raw_color_idx,
        },
    ));
    *next_id += 1;
}

#[allow(clippy::too_many_arguments)]
fn parse_oval_or_orbital(
    node: &XmlNode,
    graphic_type: &str,
    offset: [f32; 2],
    z: usize,
    sw: f32,
    dashed: bool,
    raw_color_idx: Option<usize>,
    color_table: &mut Vec<[f32; 3]>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let geom = parse_oval_geometry(node, offset);
    let oval_type = node.attr("OvalType").unwrap_or("");
    let orbital_type = node.attr("OrbitalType").unwrap_or("");
    let fill_type = node.attr("FillType");

    let shaded = oval_type.contains("Shaded")
        || orbital_type.contains("Shaded")
        || fill_type == Some("Shaded");
    let is_solid_fill = fill_type == Some("Solid")
        || oval_type.contains("Filled")
        || orbital_type.contains("Filled");
    let has_fade = node.attr("FadePercent").is_some();
    let faded_color = resolve_fade_color(raw_color_idx, node.attr("FadePercent"), color_table);

    let (filled, fill_color_idx, color_idx, stroke_width) = if shaded {
        (true, faded_color, faded_color, 0.0)
    } else if is_solid_fill {
        let outline_sw = if graphic_type == "Orbital" && geom.rx.min(geom.ry) >= 2.0 {
            sw
        } else {
            0.0
        };
        (true, faded_color, faded_color, outline_sw)
    } else if graphic_type == "Orbital" {
        if has_fade && fill_type != Some("None") && orbital_type != "oval" {
            // Hybrid s / orbital shell with FadePercent fill + darker outline
            (true, faded_color, raw_color_idx, sw)
        } else {
            // Oval orbital or Newman projection white knockout circle + outline
            (true, Some(1), raw_color_idx, sw)
        }
    } else if has_fade && fill_type != Some("None") {
        // Plain Oval / Circle with FadePercent: pale tinted interior + full-color outline
        (true, faded_color, raw_color_idx, sw)
    } else {
        // Plain Oval / Circle without FillType: transparent interior + stroked outline
        (false, None, raw_color_idx, sw)
    };

    if !geom.has_basis && (geom.rx - geom.ry).abs() < 0.5 && geom.rotation.abs() < 1e-4 && !shaded {
        graphics.push((
            z,
            GraphicEntity::Circle {
                id: *next_id,
                center: geom.center,
                radius: geom.rx,
                stroke_width,
                filled,
                dashed,
                color_idx,
                fill_color_idx,
            },
        ));
    } else {
        graphics.push((
            z,
            GraphicEntity::Oval {
                id: *next_id,
                center: geom.center,
                radius_x: geom.rx,
                radius_y: geom.ry,
                stroke_width,
                filled,
                dashed,
                color_idx,
                fill_color_idx,
                shaded,
                rotation: geom.rotation,
                basis_u: geom.basis_u,
                basis_v: geom.basis_v,
            },
        ));
    }
    *next_id += 1;
}

fn parse_symbol_graphic(
    node: &XmlNode,
    offset: [f32; 2],
    z: usize,
    sw: f32,
    color_idx: Option<usize>,
    next_id: &mut usize,
    graphics: &mut Vec<(usize, GraphicEntity)>,
) {
    let sym = node.attr("SymbolType").unwrap_or("");
    let (p0, p1) = parse_2d_endpoints(node.attr("BoundingBox"), offset);
    let span = ((p1[0] - p0[0]).powi(2) + (p1[1] - p0[1]).powi(2)).sqrt();
    let sym_sw = (sw * 0.8).max(0.35);

    match sym {
        "LonePair" => {
            let dot_r = (span * (2.0 / 9.0)).max(0.4);
            for pt in [p0, p1] {
                graphics.push((
                    z,
                    GraphicEntity::Circle {
                        id: *next_id,
                        center: pt,
                        radius: dot_r,
                        stroke_width: 0.0,
                        filled: true,
                        dashed: false,
                        color_idx,
                        fill_color_idx: color_idx,
                    },
                ));
                *next_id += 1;
            }
        }
        "Electron" => {
            graphics.push((
                z,
                GraphicEntity::Circle {
                    id: *next_id,
                    center: p0,
                    radius: (span / 9.0).max(0.5),
                    stroke_width: 0.0,
                    filled: true,
                    dashed: false,
                    color_idx,
                    fill_color_idx: color_idx,
                },
            ));
            *next_id += 1;
        }
        "CirclePlus" | "CircleMinus" => {
            let r = (span * 0.445 + 0.5 * sym_sw).max(2.6);
            graphics.push((
                z,
                GraphicEntity::Circle {
                    id: *next_id,
                    center: p0,
                    radius: r,
                    stroke_width: sym_sw,
                    filled: false,
                    dashed: false,
                    color_idx,
                    fill_color_idx: None,
                },
            ));
            *next_id += 1;
            let bar = (span * 0.23 + 0.5 * sym_sw).max(1.5);
            graphics.push((
                z,
                GraphicEntity::Line {
                    id: *next_id,
                    start: [p0[0] - bar, p0[1]],
                    end: [p0[0] + bar, p0[1]],
                    stroke_width: sym_sw,
                    dashed: false,
                    color_idx,
                },
            ));
            *next_id += 1;
            if sym == "CirclePlus" {
                graphics.push((
                    z,
                    GraphicEntity::Line {
                        id: *next_id,
                        start: [p0[0], p0[1] - bar],
                        end: [p0[0], p0[1] + bar],
                        stroke_width: sym_sw,
                        dashed: false,
                        color_idx,
                    },
                ));
                *next_id += 1;
            }
        }
        "Plus" | "Minus" => {
            let bar = (span * 0.23 + 0.5 * sym_sw).max(1.5);
            graphics.push((
                z,
                GraphicEntity::Line {
                    id: *next_id,
                    start: [p0[0] - bar, p0[1]],
                    end: [p0[0] + bar, p0[1]],
                    stroke_width: sym_sw,
                    dashed: false,
                    color_idx,
                },
            ));
            *next_id += 1;
            if sym == "Plus" {
                graphics.push((
                    z,
                    GraphicEntity::Line {
                        id: *next_id,
                        start: [p0[0], p0[1] - bar],
                        end: [p0[0], p0[1] + bar],
                        stroke_width: sym_sw,
                        dashed: false,
                        color_idx,
                    },
                ));
                *next_id += 1;
            }
        }
        _ => {}
    }
}

struct OvalGeom {
    center: [f32; 2],
    rx: f32,
    ry: f32,
    rotation: f32,
    basis_u: Option<[f32; 2]>,
    basis_v: Option<[f32; 2]>,
    has_basis: bool,
}

fn pt2(attr: Option<&str>) -> Option<[f32; 2]> {
    let mut it = attr?
        .split_whitespace()
        .filter_map(|s| s.parse::<f32>().ok());
    Some([it.next()?, it.next()?])
}

fn parse_rotated_rect_corners(node: &XmlNode, offset: [f32; 2]) -> Option<Vec<[f32; 2]>> {
    let cp = pt2(node.attr("Center3D"))?;
    let maj = pt2(node.attr("MajorAxisEnd3D"))?;
    let min = pt2(node.attr("MinorAxisEnd3D"))?;
    let (ux, uy) = (maj[0] - cp[0], maj[1] - cp[1]);
    let (vx, vy) = (min[0] - cp[0], min[1] - cp[1]);
    if (ux.abs() > 0.05 && uy.abs() > 0.05) || (vx.abs() > 0.05 && vy.abs() > 0.05) {
        let (cx, cy) = (cp[0] + offset[0], cp[1] + offset[1]);
        Some(vec![
            [cx - ux - vx, cy - uy - vy],
            [cx + ux - vx, cy + uy - vy],
            [cx + ux + vx, cy + uy + vy],
            [cx - ux + vx, cy - uy + vy],
        ])
    } else {
        None
    }
}

fn parse_oval_geometry(node: &XmlNode, offset: [f32; 2]) -> OvalGeom {
    if let (Some(cp), Some(maj)) = (pt2(node.attr("Center3D")), pt2(node.attr("MajorAxisEnd3D"))) {
        let (cx, cy) = (cp[0] + offset[0], cp[1] + offset[1]);
        let u = [maj[0] - cp[0], maj[1] - cp[1]];
        let rx = (u[0] * u[0] + u[1] * u[1]).sqrt();
        let rotation = u[1].atan2(u[0]);
        if let Some(min) = pt2(node.attr("MinorAxisEnd3D")) {
            let v = [min[0] - cp[0], min[1] - cp[1]];
            let ry = (v[0] * v[0] + v[1] * v[1]).sqrt();
            let skewed = (u[0] * v[0] + u[1] * v[1]).abs() > 0.01 * rx * ry;
            return OvalGeom {
                center: [cx, cy],
                rx,
                ry,
                rotation,
                basis_u: Some(u),
                basis_v: Some(v),
                has_basis: skewed,
            };
        }
        return OvalGeom {
            center: [cx, cy],
            rx,
            ry: rx,
            rotation,
            basis_u: None,
            basis_v: None,
            has_basis: false,
        };
    }
    let bbox = parse_bbox(node.attr("BoundingBox"), offset);
    OvalGeom {
        center: [(bbox[0] + bbox[2]) * 0.5, (bbox[1] + bbox[3]) * 0.5],
        rx: (bbox[2] - bbox[0]).abs() * 0.5,
        ry: (bbox[3] - bbox[1]).abs() * 0.5,
        rotation: 0.0,
        basis_u: None,
        basis_v: None,
        has_basis: false,
    }
}

fn parse_rectangle_geometry(
    node: &XmlNode,
    offset: [f32; 2],
    default_line_width: f32,
) -> (
    [f32; 4],
    Option<f32>,
    bool,
    Option<f32>,
    Option<[f32; 2]>,
    bool,
) {
    let mut shadow_dir = None;
    let bounds = if let (Some(cp), Some(maj), Some(min)) = (
        pt2(node.attr("Center3D")),
        pt2(node.attr("MajorAxisEnd3D")),
        pt2(node.attr("MinorAxisEnd3D")),
    ) {
        let sx = if maj[0] < cp[0] { -1.0 } else { 1.0 };
        let sy = if min[1] < cp[1] { -1.0 } else { 1.0 };
        shadow_dir = Some([sx, sy]);
        // Axis-sum avoids 90-degree swap when MajorAxisEnd3D is vertical and MinorAxisEnd3D is horizontal
        let half_x = (maj[0] - cp[0]).abs() + (min[0] - cp[0]).abs();
        let half_y = (maj[1] - cp[1]).abs() + (min[1] - cp[1]).abs();
        let (cx, cy) = (cp[0] + offset[0], cp[1] + offset[1]);
        [cx - half_x, cy - half_y, cx + half_x, cy + half_y]
    } else {
        parse_bbox(node.attr("BoundingBox"), offset)
    };

    let rect_type = node.attr("RectangleType").unwrap_or("");
    let shaded = rect_type.contains("Shaded") || node.attr("FillType") == Some("Shaded");
    let filled = shaded
        || rect_type.contains("Filled")
        || node.attr("FadePercent").is_some()
        || node
            .attr("FillType")
            .map(|ft| ft != "None")
            .unwrap_or(false);

    let lw = default_line_width.max(0.1);
    let shadow_size = if rect_type.contains("Shadow") {
        node.attr("ShadowSize")
            .and_then(|s| s.parse::<f32>().ok())
            .map(|s| (s / 100.0) * lw)
            .or(Some(4.0 * lw))
    } else {
        None
    };

    let corner_radius = node
        .attr("CornerRadius")
        .and_then(|s| s.parse::<f32>().ok())
        .map(|r| (r / 100.0) * lw)
        .or_else(|| {
            if rect_type.contains("RoundEdge") {
                Some(6.0 * lw)
            } else {
                None
            }
        });

    (
        bounds,
        corner_radius,
        shaded,
        shadow_size,
        shadow_dir,
        filled,
    )
}

pub fn parse_bbox(attr: Option<&str>, offset: [f32; 2]) -> [f32; 4] {
    let parts: Vec<f32> = attr
        .unwrap_or("0 0 50 50")
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    if parts.len() >= 4 {
        [
            parts[0].min(parts[2]) + offset[0],
            parts[1].min(parts[3]) + offset[1],
            parts[0].max(parts[2]) + offset[0],
            parts[1].max(parts[3]) + offset[1],
        ]
    } else {
        [offset[0], offset[1], offset[0] + 50.0, offset[1] + 50.0]
    }
}

pub fn parse_2d_endpoints(attr: Option<&str>, offset: [f32; 2]) -> ([f32; 2], [f32; 2]) {
    let parts: Vec<f32> = attr
        .unwrap_or("0 0 50 0")
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    if parts.len() >= 4 {
        (
            [parts[0] + offset[0], parts[1] + offset[1]],
            [parts[2] + offset[0], parts[3] + offset[1]],
        )
    } else {
        ([offset[0], offset[1]], [offset[0] + 50.0, offset[1]])
    }
}
