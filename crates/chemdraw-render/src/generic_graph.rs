//! Generic 2D CAD Graph Primitive Renderers
//!
//! Completely decoupled from chemistry domain logic: accepts abstract Nodes and Edges,
//! compiling them directly into `RenderScene` vector nodes for Skia rasterization.

use super::scene::{PathSegment, RenderScene, SceneColor, SceneFill, SceneStroke};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Generic2DNode {
    pub id: usize,
    pub pos: [f32; 2],
    pub radius: f32,
    pub label: Option<String>,
    pub sub_label: Option<String>,
    pub color: Option<[f32; 3]>,
    pub text_color: Option<[f32; 3]>,
    pub is_selected: bool,
    pub is_hovered: bool,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum GenericEdgeLineStyle {
    Solid,
    Double,
    Triple,
    Quadruple,
    Wedge,
    Hash,
    HashedLine,
    Bold,
    Wavy,
    Dative,
    HollowWedge,
    Aromatic,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Generic2DEdge {
    pub id: usize,
    pub p1: [f32; 2],
    pub p2: [f32; 2],
    pub style: GenericEdgeLineStyle,
    pub width: Option<f32>,
    pub double_spacing: Option<f32>,
    pub color: Option<[f32; 3]>,
    pub is_selected: bool,
    pub is_hovered: bool,
}

/// Appends generic nodes and edges to a `RenderScene`.
pub fn emit_generic_graph(
    scene: &mut RenderScene,
    nodes: &[Generic2DNode],
    edges: &[Generic2DEdge],
) {
    // 1. Emit Edges
    for edge in edges {
        let [x1, y1] = edge.p1;
        let [x2, y2] = edge.p2;
        let dx = x2 - x1;
        let dy = y2 - y1;
        let len = (dx * dx + dy * dy).sqrt();
        if len <= 1e-4 {
            continue;
        }

        let ux = dx / len;
        let uy = dy / len;
        let px = -uy;
        let py = ux;

        let stroke_color = if edge.is_selected {
            SceneColor::new([2.0 / 255.0, 132.0 / 255.0, 199.0 / 255.0], 255)
        } else if edge.is_hovered {
            SceneColor::new([56.0 / 255.0, 189.0 / 255.0, 248.0 / 255.0], 255)
        } else {
            edge.color
                .map(|rgb| SceneColor::new(rgb, 255))
                .unwrap_or_else(|| SceneColor::new([15.0 / 255.0, 23.0 / 255.0, 42.0 / 255.0], 255))
        };

        let stroke_width = edge.width.unwrap_or(1.8);
        let spacing = edge.double_spacing.unwrap_or_else(|| 5.5f32.max(len * 0.18));

        match edge.style {
            GenericEdgeLineStyle::Solid => {
                scene.push_path(
                    1,
                    0,
                    vec![
                        PathSegment::MoveTo([x1, y1]),
                        PathSegment::LineTo([x2, y2]),
                    ],
                    None,
                    Some(SceneStroke {
                        color: stroke_color,
                        width: stroke_width,
                        round_cap: true,
                        dash: None,
                    }),
                );
            }
            GenericEdgeLineStyle::Double => {
                let h = spacing * 0.5;
                scene.push_path(
                    1,
                    0,
                    vec![
                        PathSegment::MoveTo([x1 + px * h, y1 + py * h]),
                        PathSegment::LineTo([x2 + px * h, y2 + py * h]),
                        PathSegment::MoveTo([x1 - px * h, y1 - py * h]),
                        PathSegment::LineTo([x2 - px * h, y2 - py * h]),
                    ],
                    None,
                    Some(SceneStroke {
                        color: stroke_color,
                        width: stroke_width,
                        round_cap: true,
                        dash: None,
                    }),
                );
            }
            GenericEdgeLineStyle::Triple => {
                scene.push_path(
                    1,
                    0,
                    vec![
                        PathSegment::MoveTo([x1, y1]),
                        PathSegment::LineTo([x2, y2]),
                        PathSegment::MoveTo([x1 + px * spacing, y1 + py * spacing]),
                        PathSegment::LineTo([x2 + px * spacing, y2 + py * spacing]),
                        PathSegment::MoveTo([x1 - px * spacing, y1 - py * spacing]),
                        PathSegment::LineTo([x2 - px * spacing, y2 - py * spacing]),
                    ],
                    None,
                    Some(SceneStroke {
                        color: stroke_color,
                        width: stroke_width,
                        round_cap: true,
                        dash: None,
                    }),
                );
            }
            GenericEdgeLineStyle::HashedLine => {
                scene.push_path(
                    1,
                    0,
                    vec![
                        PathSegment::MoveTo([x1, y1]),
                        PathSegment::LineTo([x2, y2]),
                    ],
                    None,
                    Some(SceneStroke {
                        color: stroke_color,
                        width: stroke_width,
                        round_cap: true,
                        dash: Some([4.0, 4.0]),
                    }),
                );
            }
            GenericEdgeLineStyle::Bold => {
                scene.push_path(
                    1,
                    0,
                    vec![
                        PathSegment::MoveTo([x1, y1]),
                        PathSegment::LineTo([x2, y2]),
                    ],
                    None,
                    Some(SceneStroke {
                        color: stroke_color,
                        width: stroke_width * 2.0,
                        round_cap: true,
                        dash: None,
                    }),
                );
            }
            GenericEdgeLineStyle::Wedge => {
                let base_w = 5.2;
                scene.push_path(
                    1,
                    0,
                    vec![
                        PathSegment::MoveTo([x1, y1]),
                        PathSegment::LineTo([x2 + px * base_w, y2 + py * base_w]),
                        PathSegment::LineTo([x2 - px * base_w, y2 - py * base_w]),
                        PathSegment::Close,
                    ],
                    Some(SceneFill::Solid(stroke_color)),
                    None,
                );
            }
            _ => {
                scene.push_path(
                    1,
                    0,
                    vec![
                        PathSegment::MoveTo([x1, y1]),
                        PathSegment::LineTo([x2, y2]),
                    ],
                    None,
                    Some(SceneStroke {
                        color: stroke_color,
                        width: stroke_width,
                        round_cap: true,
                        dash: None,
                    }),
                );
            }
        }
    }

    // 2. Emit Nodes
    for node in nodes {
        let [x, y] = node.pos;
        if node.radius > 0.0 {
            let fill_color = node
                .color
                .map(|rgb| SceneColor::new(rgb, 255))
                .unwrap_or_else(|| SceneColor::new([56.0 / 255.0, 189.0 / 255.0, 248.0 / 255.0], 255));

            let stroke = if node.is_selected {
                Some(SceneStroke {
                    color: SceneColor::new([2.0 / 255.0, 132.0 / 255.0, 199.0 / 255.0], 255),
                    width: 2.0,
                    round_cap: true,
                    dash: None,
                })
            } else {
                None
            };

            // Circle represented as a 4-bezier or polygon path approximation
            let r = node.radius;
            let k = 0.5522847498 * r;
            let segments = vec![
                PathSegment::MoveTo([x, y - r]),
                PathSegment::CubicTo([x + k, y - r], [x + r, y - k], [x + r, y]),
                PathSegment::CubicTo([x + r, y + k], [x + k, y + r], [x, y + r]),
                PathSegment::CubicTo([x - k, y + r], [x - r, y + k], [x - r, y]),
                PathSegment::CubicTo([x - r, y - k], [x - k, y - r], [x, y - r]),
                PathSegment::Close,
            ];

            scene.push_path(2, 0, segments, Some(SceneFill::Solid(fill_color)), stroke);
        }
    }
}
