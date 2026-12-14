//! Legacy CDXML Document Container + Re-exports of Canonical `chemdraw-xcdx::model`
pub use chemdraw_xcdx::model::*;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

/// Comprehensive ChemDraw CDXML document model (boundary codec representation)
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct CdxmlDocument {
    pub page: CdxmlPage,
    pub style: ChemicalStyle,
    pub molecules: Vec<Molecule>,
    pub graphics: Vec<GraphicEntity>,
    #[serde(default)]
    pub graphic_zs: Vec<usize>,
    pub text_boxes: Vec<GraphicEntity>,
    #[serde(default)]
    pub text_box_zs: Vec<usize>,
    #[serde(default)]
    pub color_table: Vec<[f32; 3]>,
    #[serde(default)]
    pub font_table: HashMap<String, String>,
    #[serde(default)]
    pub settings: Option<crate::cdxml::settings::CdxmlDocumentSettings>,
    #[serde(default, skip_serializing)]
    pub raw_xml: Option<String>,
}

fn resolve_color_hex(color_idx: Option<usize>, color_table: &[[f32; 3]]) -> Option<String> {
    let rgb = crate::cdxml::tags::tag_color::resolve_cdxml_color(color_idx, color_table)?;
    let r = (rgb[0].clamp(0.0, 1.0) * 255.0).round() as u8;
    let g = (rgb[1].clamp(0.0, 1.0) * 255.0).round() as u8;
    let b = (rgb[2].clamp(0.0, 1.0) * 255.0).round() as u8;
    Some(format!("#{:02x}{:02x}{:02x}", r, g, b))
}

fn resolve_fill_color_rgba(
    fill_color_idx: Option<usize>,
    color_table: &[[f32; 3]],
    alpha: f32,
) -> Option<String> {
    let rgb = crate::cdxml::tags::tag_color::resolve_cdxml_color(fill_color_idx, color_table)?;
    let r = (rgb[0].clamp(0.0, 1.0) * 255.0).round() as u8;
    let g = (rgb[1].clamp(0.0, 1.0) * 255.0).round() as u8;
    let b = (rgb[2].clamp(0.0, 1.0) * 255.0).round() as u8;
    Some(format!("rgba({}, {}, {}, {:.2})", r, g, b, alpha))
}

impl CdxmlDocument {
    pub fn new() -> Self {
        Self::default()
    }

    /// Construct a clean, empty CAD document canvas with standard page bounds and styling
    pub fn new_blank() -> Self {
        Self {
            page: CdxmlPage::default(),
            style: ChemicalStyle::default(),
            molecules: Vec::new(),
            graphics: Vec::new(),
            graphic_zs: Vec::new(),
            text_boxes: Vec::new(),
            text_box_zs: Vec::new(),
            color_table: Vec::new(),
            font_table: std::collections::HashMap::new(),
            settings: Some(crate::cdxml::settings::CdxmlDocumentSettings::default()),
            raw_xml: None,
        }
    }

    pub fn merged_molecule(&self) -> Molecule {
        let mut merged = if self.molecules.is_empty() {
            Molecule::new()
        } else {
            let mut m = self.molecules[0].clone();
            let mut used_atom_ids: std::collections::HashSet<usize> =
                m.atoms.iter().map(|a| a.id).collect();
            let mut max_atom_id = m.atoms.iter().map(|a| a.id).max().unwrap_or(0);
            let mut used_bond_ids: std::collections::HashSet<usize> =
                m.bonds.iter().map(|b| b.id).collect();
            let mut max_bond_id = m.bonds.iter().map(|b| b.id).max().unwrap_or(0);
            for other in &self.molecules[1..] {
                let mut id_map = std::collections::HashMap::new();
                for a in &other.atoms {
                    let new_id = if a.id > 0 && !used_atom_ids.contains(&a.id) {
                        a.id
                    } else {
                        max_atom_id + 1
                    };
                    used_atom_ids.insert(new_id);
                    max_atom_id = max_atom_id.max(new_id);
                    id_map.insert(a.id, new_id);
                    let mut copy = a.clone();
                    copy.id = new_id;
                    m.atoms.push(copy);
                }
                for b in &other.bonds {
                    let mut copy = b.clone();
                    let new_bid = if b.id > 0 && !used_bond_ids.contains(&b.id) {
                        b.id
                    } else {
                        max_bond_id + 1
                    };
                    used_bond_ids.insert(new_bid);
                    max_bond_id = max_bond_id.max(new_bid);
                    copy.id = new_bid;
                    if let Some(&src) = id_map.get(&b.source) {
                        copy.source = src;
                    }
                    if let Some(&tgt) = id_map.get(&b.target) {
                        copy.target = tgt;
                    }
                    m.bonds.push(copy);
                }
            }
            m.next_atom_id = max_atom_id + 1;
            m.next_bond_id = max_bond_id + 1;
            m
        };

        for g in &self.graphics {
            match g {
                GraphicEntity::Arrow {
                    id,
                    start,
                    end,
                    arrow_type,
                    stroke_width,
                    center,
                    dashed,
                    color_idx,
                    ..
                } => {
                    let at_str = if center.is_some() {
                        match arrow_type {
                            ArrowType::HalfLeft | ArrowType::HalfRight => "curved_half",
                            _ => "curved",
                        }
                    } else {
                        match arrow_type {
                            ArrowType::Resonance => "resonance",
                            ArrowType::Equilibrium => "equilibrium",
                            ArrowType::Retrosynthetic => "retrosynthetic",
                            _ => "reaction",
                        }
                    };
                    merged.arrows.push(ReactionArrow {
                        id: *id,
                        start_pos: *start,
                        end_pos: *end,
                        arrow_type: at_str.to_string(),
                        stroke_style: if *dashed {
                            Some("dashed".to_string())
                        } else {
                            Some("solid".to_string())
                        },
                        arrowhead_start: None,
                        arrowhead_end: None,
                        fill_style: None,
                        color: resolve_color_hex(*color_idx, &self.color_table),
                        line_width: Some(*stroke_width),
                        head_size: None,
                        head_center_size: None,
                        head_width: None,
                    });
                }
                GraphicEntity::Bracket {
                    id,
                    bounds,
                    bracket_type,
                    color_idx,
                    ..
                } => {
                    let bt_str = match bracket_type {
                        BracketType::Round => "curve",
                        BracketType::Curly => "curly",
                        _ => "square",
                    };
                    merged.brackets.push(DrawingBracket {
                        id: *id,
                        start_pos: [bounds[0], bounds[1]],
                        end_pos: [bounds[2], bounds[3]],
                        bracket_type: bt_str.to_string(),
                        subscript: None,
                        usage: None,
                        repeat_pattern: None,
                        flip_type: None,
                        color: resolve_color_hex(*color_idx, &self.color_table),
                    });
                }
                GraphicEntity::TextBox {
                    id,
                    pos,
                    spans,
                    bounding_box,
                    justification,
                    rotation_deg,
                    ..
                } => {
                    let text = spans
                        .iter()
                        .map(|s| s.text.as_str())
                        .collect::<Vec<_>>()
                        .join("");
                    let runs = spans
                        .iter()
                        .map(|s| TextRun {
                            text: s.text.clone(),
                            font_family: s.font_family.clone(),
                            font_size: Some(s.font_size),
                            bold: Some(s.is_bold),
                            italic: Some(s.is_italic),
                            underline: Some(s.is_underline),
                            subscript: Some(s.is_subscript),
                            superscript: Some(s.is_superscript),
                            color: resolve_color_hex(s.color_idx, &self.color_table),
                        })
                        .collect();
                    merged.texts.push(TextAnnotation {
                        id: *id,
                        pos: *pos,
                        text,
                        format: None,
                        font_family: spans.first().and_then(|s| s.font_family.clone()),
                        font_size: spans.first().map(|s| s.font_size),
                        bold: spans.first().map(|s| s.is_bold),
                        italic: spans.first().map(|s| s.is_italic),
                        color: spans
                            .first()
                            .and_then(|s| resolve_color_hex(s.color_idx, &self.color_table)),
                        alignment: justification.clone().map(|j| j.to_lowercase()),
                        bounding_box: *bounding_box,
                        rotation_angle: Some(*rotation_deg),
                        runs: Some(runs),
                        line_spacing: None,
                        max_width: None,
                    });
                }
                GraphicEntity::Line {
                    id,
                    start,
                    end,
                    stroke_width,
                    dashed,
                    color_idx,
                    ..
                } => {
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "line".to_string(),
                        start_pos: *start,
                        end_pos: *end,
                        stroke_color: resolve_color_hex(*color_idx, &self.color_table),
                        fill_color: None,
                        line_width: Some(*stroke_width),
                        line_style: if *dashed {
                            Some("dashed".to_string())
                        } else {
                            Some("solid".to_string())
                        },
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: None,
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Rectangle {
                    id,
                    bounds,
                    stroke_width,
                    filled,
                    dashed,
                    corner_radius,
                    color_idx,
                    fill_color_idx,
                    ..
                } => {
                    let min_x = bounds[0].min(bounds[2]);
                    let max_x = bounds[0].max(bounds[2]);
                    let min_y = bounds[1].min(bounds[3]);
                    let max_y = bounds[1].max(bounds[3]);
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_fill_color_rgba(
                            fill_color_idx.or(*color_idx),
                            &self.color_table,
                            0.15,
                        )
                        .or(Some("rgba(0,0,0,0.05)".to_string()))
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "rectangle".to_string(),
                        start_pos: [min_x, min_y],
                        end_pos: [max_x, max_y],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: if *dashed {
                            Some("dashed".to_string())
                        } else {
                            Some("solid".to_string())
                        },
                        svg_path: None,
                        z_order: None,
                        corner_radius: *corner_radius,
                        fill_type: if *filled {
                            Some("solid".to_string())
                        } else {
                            None
                        },
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Circle {
                    id,
                    center,
                    radius,
                    stroke_width,
                    filled,
                    dashed,
                    color_idx,
                    fill_color_idx,
                    ..
                } => {
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_fill_color_rgba(
                            fill_color_idx.or(*color_idx),
                            &self.color_table,
                            0.15,
                        )
                        .or(Some("rgba(0,0,0,0.05)".to_string()))
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "oval".to_string(),
                        start_pos: [center[0] - radius, center[1] - radius],
                        end_pos: [center[0] + radius, center[1] + radius],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: if *dashed {
                            Some("dashed".to_string())
                        } else {
                            Some("solid".to_string())
                        },
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: if *filled {
                            Some("solid".to_string())
                        } else {
                            None
                        },
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Oval {
                    id,
                    center,
                    radius_x,
                    radius_y,
                    stroke_width,
                    filled,
                    dashed,
                    color_idx,
                    fill_color_idx,
                    ..
                } => {
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_fill_color_rgba(
                            fill_color_idx.or(*color_idx),
                            &self.color_table,
                            0.15,
                        )
                        .or(Some("rgba(0,0,0,0.05)".to_string()))
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "oval".to_string(),
                        start_pos: [center[0] - radius_x, center[1] - radius_y],
                        end_pos: [center[0] + radius_x, center[1] + radius_y],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: if *dashed {
                            Some("dashed".to_string())
                        } else {
                            Some("solid".to_string())
                        },
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: if *filled {
                            Some("solid".to_string())
                        } else {
                            None
                        },
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Polygon {
                    id,
                    points,
                    stroke_width,
                    filled,
                    color_idx,
                    ..
                } => {
                    if points.len() >= 2 {
                        let mut min_x = f32::INFINITY;
                        let mut max_x = f32::NEG_INFINITY;
                        let mut min_y = f32::INFINITY;
                        let mut max_y = f32::NEG_INFINITY;
                        for p in points {
                            min_x = min_x.min(p[0]);
                            max_x = max_x.max(p[0]);
                            min_y = min_y.min(p[1]);
                            max_y = max_y.max(p[1]);
                        }
                        let mut path_str = String::new();
                        for (i, p) in points.iter().enumerate() {
                            let rel_x = p[0] - min_x;
                            let rel_y = p[1] - min_y;
                            if i == 0 {
                                path_str.push_str(&format!("M {:.2} {:.2}", rel_x, rel_y));
                            } else {
                                path_str.push_str(&format!(" L {:.2} {:.2}", rel_x, rel_y));
                            }
                        }
                        path_str.push_str(" Z");
                        let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                        let fill_color = if *filled {
                            resolve_fill_color_rgba(*color_idx, &self.color_table, 0.15)
                                .or(Some("rgba(0,0,0,0.08)".to_string()))
                        } else {
                            None
                        };
                        merged.shapes.push(DrawingShape {
                            id: *id,
                            shape_type: "path".to_string(),
                            start_pos: [min_x, min_y],
                            end_pos: [max_x, max_y],
                            stroke_color,
                            fill_color,
                            line_width: Some(*stroke_width),
                            line_style: Some("solid".to_string()),
                            svg_path: Some(path_str),
                            z_order: None,
                            corner_radius: None,
                            fill_type: if *filled {
                                Some("solid".to_string())
                            } else {
                                None
                            },
                            rows: None,
                            cols: None,
                        });
                    }
                }
                GraphicEntity::Curve {
                    id,
                    points,
                    stroke_width,
                    filled,
                    closed,
                    dashed,
                    color_idx,
                    fill_color_idx,
                    ..
                } => {
                    if points.len() >= 2 {
                        let mut min_x = f32::INFINITY;
                        let mut max_x = f32::NEG_INFINITY;
                        let mut min_y = f32::INFINITY;
                        let mut max_y = f32::NEG_INFINITY;
                        for p in points {
                            min_x = min_x.min(p[0]);
                            max_x = max_x.max(p[0]);
                            min_y = min_y.min(p[1]);
                            max_y = max_y.max(p[1]);
                        }
                        let mut path_str = String::new();
                        for (i, p) in points.iter().enumerate() {
                            let rel_x = p[0] - min_x;
                            let rel_y = p[1] - min_y;
                            if i == 0 {
                                path_str.push_str(&format!("M {:.2} {:.2}", rel_x, rel_y));
                            } else {
                                path_str.push_str(&format!(" L {:.2} {:.2}", rel_x, rel_y));
                            }
                        }
                        if *closed {
                            path_str.push_str(" Z");
                        }
                        let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                        let fill_color = if *filled {
                            resolve_fill_color_rgba(
                                fill_color_idx.or(*color_idx),
                                &self.color_table,
                                0.15,
                            )
                            .or(Some("rgba(0,0,0,0.08)".to_string()))
                        } else {
                            None
                        };
                        merged.shapes.push(DrawingShape {
                            id: *id,
                            shape_type: "path".to_string(),
                            start_pos: [min_x, min_y],
                            end_pos: [max_x, max_y],
                            stroke_color,
                            fill_color,
                            line_width: Some(*stroke_width),
                            line_style: if *dashed {
                                Some("dashed".to_string())
                            } else {
                                Some("solid".to_string())
                            },
                            svg_path: Some(path_str),
                            z_order: None,
                            corner_radius: None,
                            fill_type: if *filled {
                                Some("solid".to_string())
                            } else {
                                None
                            },
                            rows: None,
                            cols: None,
                        });
                    }
                }
                GraphicEntity::Arc {
                    id,
                    center,
                    radius,
                    start_angle,
                    end_angle,
                    stroke_width,
                    color_idx,
                    ..
                } => {
                    let min_x = center[0] - radius;
                    let max_x = center[0] + radius;
                    let min_y = center[1] - radius;
                    let max_y = center[1] + radius;
                    let steps = 36usize;
                    let sweep = end_angle - start_angle;
                    let mut path_str = String::new();
                    for i in 0..=steps {
                        let th = start_angle + sweep * (i as f32 / steps as f32);
                        let pt_x = center[0] + radius * th.cos() - min_x;
                        let pt_y = center[1] + radius * th.sin() - min_y;
                        if i == 0 {
                            path_str.push_str(&format!("M {:.2} {:.2}", pt_x, pt_y));
                        } else {
                            path_str.push_str(&format!(" L {:.2} {:.2}", pt_x, pt_y));
                        }
                    }
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "path".to_string(),
                        start_pos: [min_x, min_y],
                        end_pos: [max_x, max_y],
                        stroke_color,
                        fill_color: None,
                        line_width: Some(*stroke_width),
                        line_style: Some("solid".to_string()),
                        svg_path: Some(path_str),
                        z_order: None,
                        corner_radius: None,
                        fill_type: None,
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Table {
                    id,
                    bounds,
                    rows,
                    cols,
                    stroke_width,
                    color_idx,
                } => {
                    let min_x = bounds[0].min(bounds[2]);
                    let max_x = bounds[0].max(bounds[2]);
                    let min_y = bounds[1].min(bounds[3]);
                    let max_y = bounds[1].max(bounds[3]);
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "table".to_string(),
                        start_pos: [min_x, min_y],
                        end_pos: [max_x, max_y],
                        stroke_color,
                        fill_color: None,
                        line_width: Some(*stroke_width),
                        line_style: Some("solid".to_string()),
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: None,
                        rows: Some(*rows),
                        cols: Some(*cols),
                    });
                }
                GraphicEntity::Path {
                    id,
                    d,
                    bounds,
                    stroke_width,
                    color_idx,
                    fill_color_idx,
                    filled,
                    ..
                } => {
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_color_hex(fill_color_idx.or(*color_idx), &self.color_table)
                            .or(Some("#000000".to_string()))
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "path".to_string(),
                        start_pos: [bounds[0], bounds[1]],
                        end_pos: [bounds[2], bounds[3]],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: Some("solid".to_string()),
                        svg_path: Some(d.clone()),
                        z_order: None,
                        corner_radius: None,
                        fill_type: if *filled {
                            Some("solid".to_string())
                        } else {
                            None
                        },
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Lobe {
                    id,
                    base,
                    tip,
                    stroke_width,
                    filled,
                    color_idx,
                    ..
                } => {
                    let dx = tip[0] - base[0];
                    let dy = tip[1] - base[1];
                    let len = (dx * dx + dy * dy).sqrt().max(1.0);
                    let half_w = len * 0.35;
                    let min_x = base[0].min(tip[0]) - half_w;
                    let max_x = base[0].max(tip[0]) + half_w;
                    let min_y = base[1].min(tip[1]) - half_w;
                    let max_y = base[1].max(tip[1]) + half_w;
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_fill_color_rgba(*color_idx, &self.color_table, 0.15)
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "oval".to_string(),
                        start_pos: [min_x, min_y],
                        end_pos: [max_x, max_y],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: Some("solid".to_string()),
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: if *filled {
                            Some("solid".to_string())
                        } else {
                            None
                        },
                        rows: None,
                        cols: None,
                    });
                }
                _ => {}
            }
        }

        for tb in &self.text_boxes {
            if let GraphicEntity::TextBox {
                id,
                pos,
                spans,
                bounding_box,
                justification,
                rotation_deg,
                ..
            } = tb
            {
                let text = spans
                    .iter()
                    .map(|s| s.text.as_str())
                    .collect::<Vec<_>>()
                    .join("");
                let runs = spans
                    .iter()
                    .map(|s| TextRun {
                        text: s.text.clone(),
                        font_family: s.font_family.clone(),
                        font_size: Some(s.font_size),
                        bold: Some(s.is_bold),
                        italic: Some(s.is_italic),
                        underline: Some(s.is_underline),
                        subscript: Some(s.is_subscript),
                        superscript: Some(s.is_superscript),
                        color: resolve_color_hex(s.color_idx, &self.color_table),
                    })
                    .collect();
                merged.texts.push(TextAnnotation {
                    id: *id,
                    pos: *pos,
                    text,
                    format: None,
                    font_family: spans.first().and_then(|s| s.font_family.clone()),
                    font_size: spans.first().map(|s| s.font_size),
                    bold: spans.first().map(|s| s.is_bold),
                    italic: spans.first().map(|s| s.is_italic),
                    color: spans
                        .first()
                        .and_then(|s| resolve_color_hex(s.color_idx, &self.color_table)),
                    alignment: justification.clone().map(|j| j.to_lowercase()),
                    bounding_box: *bounding_box,
                    rotation_angle: Some(*rotation_deg),
                    runs: Some(runs),
                    line_spacing: None,
                    max_width: None,
                });
            }
        }

        merged.cdxml_settings = self.settings.clone();
        merged.cdxml_style = Some(self.style.clone());
        merged.color_table = self.color_table.clone();
        merged.font_table = self.font_table.clone();
        merged.page = Some(self.page.clone());

        if merged.bounding_box.is_none() {
            merged.bounding_box = self.settings.as_ref().and_then(|s| s.bounding_box);
        }
        merged
    }

    /// Ensures all `Molecule` fragments in `self.molecules` have disjoint, positive atom and bond IDs
    /// matching `merged_molecule()` 1:1 so per-fragment scene edits never alias across fragments.
    pub fn ensure_unique_fragment_ids(&mut self) {
        if self.molecules.len() <= 1 {
            return;
        }
        let mut used_atom_ids: std::collections::HashSet<usize> = std::collections::HashSet::new();
        let mut used_bond_ids: std::collections::HashSet<usize> = std::collections::HashSet::new();
        let mut max_atom_id = 0usize;
        let mut max_bond_id = 0usize;

        for m in &self.molecules {
            for a in &m.atoms {
                max_atom_id = max_atom_id.max(a.id);
            }
            for b in &m.bonds {
                max_bond_id = max_bond_id.max(b.id);
            }
        }

        for m in &mut self.molecules {
            let mut id_map = std::collections::HashMap::new();
            for a in &mut m.atoms {
                let new_id = if a.id > 0 && !used_atom_ids.contains(&a.id) {
                    a.id
                } else {
                    max_atom_id += 1;
                    max_atom_id
                };
                used_atom_ids.insert(new_id);
                id_map.insert(a.id, new_id);
                a.id = new_id;
            }
            for b in &mut m.bonds {
                let new_bid = if b.id > 0 && !used_bond_ids.contains(&b.id) {
                    b.id
                } else {
                    max_bond_id += 1;
                    max_bond_id
                };
                used_bond_ids.insert(new_bid);
                b.id = new_bid;
                if let Some(&src) = id_map.get(&b.source) {
                    b.source = src;
                }
                if let Some(&tgt) = id_map.get(&b.target) {
                    b.target = tgt;
                }
            }
            m.next_atom_id = max_atom_id + 1;
            m.next_bond_id = max_bond_id + 1;
        }
    }

    /// Returns the maximum entity ID across page, molecules (atoms, bonds, groups, annotations),
    /// graphics, and text boxes so newly created entities never collide with existing IDs.
    pub fn max_entity_id(&self) -> usize {
        use crate::selection::Selectable;
        let mut max_id = self.page.id;
        for m in &self.molecules {
            for a in &m.atoms {
                max_id = max_id.max(a.id);
            }
            for b in &m.bonds {
                max_id = max_id.max(b.id);
            }
            for g in &m.groups {
                max_id = max_id.max(g.id);
            }
            for ar in &m.arrows {
                max_id = max_id.max(ar.id);
            }
            for br in &m.brackets {
                max_id = max_id.max(br.id);
            }
            for tx in &m.texts {
                max_id = max_id.max(tx.id);
            }
            for sh in &m.shapes {
                max_id = max_id.max(sh.id);
            }
        }
        for g in &self.graphics {
            max_id = max_id.max(g.entity_id());
        }
        for tb in &self.text_boxes {
            max_id = max_id.max(tb.entity_id());
        }
        max_id
    }

    /// Returns the maximum Z-order across all molecules and graphics.
    pub fn max_z_order(&self) -> usize {
        let mut max_z = self.graphic_zs.iter().copied().max().unwrap_or(10);
        for m in &self.molecules {
            for a in &m.atoms {
                max_z = max_z.max(a.z);
            }
            for b in &m.bonds {
                max_z = max_z.max(b.z);
            }
        }
        max_z
    }

    /// Returns the authoritative document bond length in world units.
    pub fn effective_bond_length(&self) -> f32 {
        if self.style.bond_length > 1.0 {
            self.style.bond_length
        } else if let Some(s) = &self.settings
            && s.bond_length > 1.0
        {
            s.bond_length
        } else {
            30.0
        }
    }

    /// Resolves adaptive ChemDraw bond length:
    /// - Fusing onto a bond uses that exact bond's geometric length.
    /// - Sprouting/spiro on an atom uses the connected fragment's average bond length (if >=1 bond).
    /// - Blank space falls back to the document's `effective_bond_length()`.
    pub fn local_or_document_bond_length(
        &self,
        atom_id: Option<usize>,
        bond_id: Option<usize>,
    ) -> f32 {
        if let Some(bid) = bond_id {
            for m in &self.molecules {
                if let Some(b) = m.get_bond(bid)
                    && let (Some(a1), Some(a2)) = (m.get_atom(b.source), m.get_atom(b.target))
                {
                    let len = (a2.pos[0] - a1.pos[0]).hypot(a2.pos[1] - a1.pos[1]);
                    if len > 2.0 {
                        return len;
                    }
                }
            }
        }
        if let Some(aid) = atom_id {
            for m in &self.molecules {
                if m.get_atom(aid).is_some() {
                    let (_, comp_bonds) = m.get_connected_fragment(Some(aid), None);
                    if !comp_bonds.is_empty() {
                        let mut sum = 0.0f32;
                        let mut cnt = 0usize;
                        for bid in comp_bonds {
                            if let Some(b) = m.get_bond(bid)
                                && let (Some(a1), Some(a2)) =
                                    (m.get_atom(b.source), m.get_atom(b.target))
                            {
                                let len = (a2.pos[0] - a1.pos[0]).hypot(a2.pos[1] - a1.pos[1]);
                                if len > 2.0 {
                                    sum += len;
                                    cnt += 1;
                                }
                            }
                        }
                        if cnt > 0 {
                            return sum / cnt as f32;
                        }
                    }
                    break;
                }
            }
        }
        self.effective_bond_length()
    }

    /// Monotonically expands the root CDXML `BoundingBox` for additive insertions so existing
    /// rendered bounds and subpixel origins never shift or clip untouched glyphs.
    pub fn expand_root_bounds_for_points(&mut self, pts: &[[f32; 2]], pad: f32) {
        if pts.is_empty() {
            return;
        }
        if let Some(ref mut s) = self.settings
            && let Some(ref mut bb) = s.bounding_box
        {
            let mut x0 = bb[0].min(bb[2]);
            let mut y0 = bb[1].min(bb[3]);
            let mut x1 = bb[0].max(bb[2]);
            let mut y1 = bb[1].max(bb[3]);
            for p in pts {
                x0 = x0.min(p[0] - pad);
                y0 = y0.min(p[1] - pad);
                x1 = x1.max(p[0] + pad);
                y1 = y1.max(p[1] + pad);
            }
            *bb = [x0, y0, x1, y1];
        }
    }

    /// Synthesizes formatted spans, alignment, and label bounding boxes ONLY for the specified
    /// newly created or modified `atom_ids` inside `self.molecules[frag_idx]`, leaving all
    /// untouched atoms in the document 100% bit-for-bit preserved.
    pub fn synthesize_atom_labels_in_fragment(&mut self, frag_idx: usize, atom_ids: &[usize]) {
        if frag_idx >= self.molecules.len() || atom_ids.is_empty() {
            return;
        }
        let font_family = self
            .settings
            .as_ref()
            .and_then(|s| s.label_font.clone())
            .unwrap_or_else(|| "Arial".to_string());
        let default_size = self
            .settings
            .as_ref()
            .map(|s| s.label_size)
            .unwrap_or(self.style.atom_font_size)
            .max(6.0);
        let is_bold = self
            .settings
            .as_ref()
            .map(|s| (s.label_face & 1) != 0)
            .unwrap_or(false);

        let mol = &mut self.molecules[frag_idx];
        let valence_map = mol.compute_valence_map();

        for &aid in atom_ids {
            let mut sum_dx = 0.0f32;
            let mut degree = 0usize;
            let atom_pos = match mol.get_atom(aid) {
                Some(a) => a.pos,
                None => continue,
            };
            for b in &mol.bonds {
                if let Some(other_id) = b.other_atom(aid)
                    && let Some(other) = mol.get_atom(other_id)
                {
                    sum_dx += other.pos[0] - atom_pos[0];
                    degree += 1;
                }
            }
            let used_val = valence_map.get(&aid).copied().unwrap_or(0);
            let Some(atom) = mol.get_atom_mut(aid) else {
                continue;
            };

            // Standard skeletal carbon with >= 1 bond and no custom label/charge/radical has no text label
            if atom.element == "C"
                && atom.custom_label.is_none()
                && atom.charge == 0
                && !atom.has_radical
                && degree > 0
            {
                atom.formatted_spans.clear();
                atom.label_bbox = None;
                atom.label_pos = None;
                atom.label_alignment = None;
                continue;
            }

            let font_size = atom.label_size.unwrap_or(default_size).max(6.0);
            let right_justified =
                atom.custom_label.is_none() && degree > 0 && (sum_dx / degree as f32) > 2.0;

            let formula_text = if let Some(ref custom) = atom.custom_label {
                custom.clone()
            } else {
                let elem = atom.element_enum();
                let num_h = if let Some(exp_h) = atom.explicit_hydrogens {
                    exp_h
                } else if elem == Element::H {
                    0
                } else {
                    elem.standard_valence().saturating_sub(used_val)
                };
                let h_part = match num_h {
                    0 => String::new(),
                    1 => "H".to_string(),
                    n => format!("H{}", n),
                };
                let charge_part = match atom.charge {
                    0 => String::new(),
                    1 => "+".to_string(),
                    -1 => "-".to_string(),
                    c if c > 1 => format!("{}+", c),
                    c => format!("{}-", -c),
                };
                if right_justified && !h_part.is_empty() && charge_part.is_empty() {
                    format!("{}{}", h_part, atom.element)
                } else {
                    format!("{}{}{}", atom.element, h_part, charge_part)
                }
            };

            let mut spans = Vec::new();
            crate::cdxml::tags::tag_span::tokenize_formula_text(
                &formula_text,
                Some(font_family.clone()),
                font_size,
                is_bold,
                false,
                false,
                None,
                &mut spans,
            );

            let char_w = font_size * 0.62;
            let est_w = (formula_text.chars().count().max(1) as f32) * char_w;
            let half_h = font_size * 0.44;
            let base_half = char_w * 0.5;

            if right_justified {
                let right_x = atom_pos[0] + base_half;
                atom.label_alignment = Some("right".to_string());
                atom.label_pos = Some([right_x, atom_pos[1] + font_size * 0.36]);
                atom.label_bbox = Some([
                    right_x - est_w,
                    atom_pos[1] - half_h,
                    right_x,
                    atom_pos[1] + half_h,
                ]);
            } else if degree == 0 && formula_text.chars().count() == 1 {
                atom.label_alignment = Some("center".to_string());
                atom.label_pos = Some([atom_pos[0], atom_pos[1] + font_size * 0.36]);
                atom.label_bbox = Some([
                    atom_pos[0] - base_half,
                    atom_pos[1] - half_h,
                    atom_pos[0] + base_half,
                    atom_pos[1] + half_h,
                ]);
            } else {
                let left_x = atom_pos[0] - base_half;
                atom.label_alignment = Some("left".to_string());
                atom.label_pos = Some([left_x, atom_pos[1] + font_size * 0.36]);
                atom.label_bbox = Some([
                    left_x,
                    atom_pos[1] - half_h,
                    left_x + est_w,
                    atom_pos[1] + half_h,
                ]);
            }
            atom.formatted_spans = spans;
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_merged_molecule_preserves_cad_graphics_and_text_styling() {
        let mut doc = CdxmlDocument::default();

        // 1. Line
        doc.graphics.push(GraphicEntity::Line {
            id: 101,
            start: [10.0, 20.0],
            end: [100.0, 20.0],
            stroke_width: 2.5,
            dashed: true,
            color_idx: None,
        });

        // 2. Rectangle
        doc.graphics.push(GraphicEntity::Rectangle {
            id: 102,
            bounds: [10.0, 10.0, 50.0, 40.0],
            stroke_width: 1.5,
            filled: true,
            dashed: false,
            color_idx: None,
            fill_color_idx: None,
            corner_radius: Some(4.0),
            shaded: false,
            shadow_size: None,
            shadow_dir: None,
        });

        // 3. Circle
        doc.graphics.push(GraphicEntity::Circle {
            id: 103,
            center: [200.0, 200.0],
            radius: 25.0,
            stroke_width: 2.0,
            filled: false,
            dashed: false,
            color_idx: None,
            fill_color_idx: None,
        });

        // 4. Curve
        doc.graphics.push(GraphicEntity::Curve {
            id: 104,
            points: vec![[10.0, 20.0], [60.0, 45.0], [110.0, 20.0]],
            arrow_head: false,
            stroke_width: 1.8,
            filled: false,
            shaded: false,
            closed: false,
            dashed: true,
            color_idx: None,
            fill_color_idx: None,
        });

        // 5. Arc
        doc.graphics.push(GraphicEntity::Arc {
            id: 105,
            center: [300.0, 300.0],
            radius: 30.0,
            start_angle: 0.0,
            end_angle: std::f32::consts::FRAC_PI_2,
            stroke_width: 1.2,
            color_idx: None,
        });

        // 6. Text with justification and rotation
        doc.text_boxes.push(GraphicEntity::TextBox {
            id: 201,
            pos: [50.0, 80.0],
            spans: vec![TextSpan {
                text: "Acetone (99.8%)".to_string(),
                font_family: Some("Helvetica".to_string()),
                font_size: 12.0,
                is_subscript: false,
                is_superscript: false,
                is_bold: true,
                is_italic: false,
                is_underline: false,
                color_idx: None,
            }],
            bounding_box: Some([50.0, 80.0, 150.0, 100.0]),
            justification: Some("Right".to_string()),
            rotation_deg: 45.0,
            line_height_pt: None,
            max_width: None,
        });

        let mol = doc.merged_molecule();

        // Verify CAD shapes in merged.shapes
        assert_eq!(mol.shapes.len(), 5);

        // Line
        let line_shape = mol.shapes.iter().find(|s| s.id == 101).expect("line shape");
        assert_eq!(line_shape.shape_type, "line");
        assert_eq!(line_shape.start_pos, [10.0, 20.0]);
        assert_eq!(line_shape.end_pos, [100.0, 20.0]);
        assert_eq!(line_shape.line_width, Some(2.5));
        assert_eq!(line_shape.line_style, Some("dashed".to_string()));

        // Rectangle
        let rect_shape = mol.shapes.iter().find(|s| s.id == 102).expect("rect shape");
        assert_eq!(rect_shape.shape_type, "rectangle");
        assert_eq!(rect_shape.corner_radius, Some(4.0));
        assert_eq!(rect_shape.fill_type, Some("solid".to_string()));

        // Circle / Oval
        let circle_shape = mol
            .shapes
            .iter()
            .find(|s| s.id == 103)
            .expect("circle shape");
        assert_eq!(circle_shape.shape_type, "oval");
        assert_eq!(circle_shape.start_pos, [175.0, 175.0]);
        assert_eq!(circle_shape.end_pos, [225.0, 225.0]);

        // Curve (path)
        let curve_shape = mol
            .shapes
            .iter()
            .find(|s| s.id == 104)
            .expect("curve shape");
        assert_eq!(curve_shape.shape_type, "path");
        assert_eq!(curve_shape.start_pos, [10.0, 20.0]);
        assert_eq!(curve_shape.end_pos, [110.0, 45.0]);
        assert!(
            curve_shape
                .svg_path
                .as_ref()
                .unwrap()
                .starts_with("M 0.00 0.00 L 50.00 25.00 L 100.00 0.00")
        );

        // Arc (path)
        let arc_shape = mol.shapes.iter().find(|s| s.id == 105).expect("arc shape");
        assert_eq!(arc_shape.shape_type, "path");
        assert_eq!(arc_shape.start_pos, [270.0, 270.0]);
        assert_eq!(arc_shape.end_pos, [330.0, 330.0]);
        assert!(
            arc_shape
                .svg_path
                .as_ref()
                .unwrap()
                .starts_with("M 60.00 30.00")
        );

        // Verify text annotation
        assert_eq!(mol.texts.len(), 1);
        let text_anno = &mol.texts[0];
        assert_eq!(text_anno.text, "Acetone (99.8%)");
        assert_eq!(text_anno.alignment, Some("right".to_string()));
        assert_eq!(text_anno.rotation_angle, Some(45.0));
        assert_eq!(text_anno.bold, Some(true));
    }
}
