//! Unified Z-Ordered Vector & Typography Scene IR
//!
//! Single source of truth shared by `tiny_skia` PNG export and `chemdraw-gpui` live canvas.
//! All coordinates are in CDXML document points (`pt`).

use super::components::bond::compute_bond_render_primitives;
use super::components::{
    emit_arrow_entity, emit_bracket_entity, emit_curve_entity, emit_external_connection_point,
    emit_highlight_halos, emit_lobe_entity, emit_shape_entity, emit_text_nodes,
};
use super::{VectorPrimitive, resolve_cdxml_color};
use crate::model::{CdxmlDocument, GraphicEntity};
use crate::selection::Selectable;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum SceneEntityKind {
    Atom,
    Bond,
    Graphic,
    TextBox,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SceneHitBox {
    pub kind: SceneEntityKind,
    pub id: usize,
    pub bounds: [f32; 4],
}

#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
pub enum PathSegment {
    MoveTo([f32; 2]),
    LineTo([f32; 2]),
    CubicTo([f32; 2], [f32; 2], [f32; 2]),
    Close,
}

#[derive(Debug, Clone, Copy, PartialEq, Serialize, Deserialize)]
pub struct SceneColor {
    pub rgb: [f32; 3],
    pub alpha: u8,
}

impl SceneColor {
    pub const fn new(rgb: [f32; 3], alpha: u8) -> Self {
        Self { rgb, alpha }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SceneStroke {
    pub width: f32,
    pub color: SceneColor,
    pub dash: Option<[f32; 2]>,
    pub round_cap: bool,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum SceneFill {
    Solid(SceneColor),
    Radial {
        center: [f32; 2],
        radius: f32,
        inner: SceneColor,
        outer: SceneColor,
    },
    Linear {
        start: [f32; 2],
        end: [f32; 2],
        start_color: SceneColor,
        end_color: SceneColor,
    },
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum TextAlign {
    Left,
    Center,
    Right,
    Justify,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SceneSpan {
    pub text: String,
    pub font_family: String,
    pub font_size: f32,
    pub color: [f32; 3],
    pub is_bold: bool,
    pub is_italic: bool,
    pub is_underline: bool,
    pub is_subscript: bool,
    pub is_superscript: bool,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SceneTextLine {
    pub spans: Vec<SceneSpan>,
    pub max_font_size: f32,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct PositionedText {
    pub anchor: [f32; 2],
    pub bbox: Option<[f32; 4]>,
    pub align: TextAlign,
    pub line_height_ratio: f32,
    pub rotation_deg: f32,
    pub is_stacked_center: bool,
    pub is_atom_label: bool,
    pub lines: Vec<SceneTextLine>,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SceneClip {
    pub segments: Vec<PathSegment>,
    pub even_odd: bool,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum SceneNodeKind {
    Path {
        segments: Vec<PathSegment>,
        fill: Option<SceneFill>,
        stroke: Option<SceneStroke>,
        clip: Option<SceneClip>,
    },
    Image {
        bounds: [f32; 4],
        width: u32,
        height: u32,
        rgba: Vec<u8>,
    },
    Text(PositionedText),
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SceneNode {
    pub z: usize,
    pub prio: u8,
    pub seq: usize,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub entity_kind: Option<SceneEntityKind>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub entity_id: Option<usize>,
    pub kind: SceneNodeKind,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RenderScene {
    pub bounds: [f32; 4],
    pub bg_color: [f32; 3],
    pub default_color: [f32; 3],
    pub nodes: Vec<SceneNode>,
    #[serde(default)]
    pub hit_boxes: Vec<SceneHitBox>,
    #[serde(skip)]
    current_entity: Option<(SceneEntityKind, usize)>,
}

impl RenderScene {
    pub fn new(bounds: [f32; 4], bg_color: [f32; 3], default_color: [f32; 3]) -> Self {
        Self {
            bounds,
            bg_color,
            default_color,
            nodes: Vec::new(),
            hit_boxes: Vec::new(),
            current_entity: None,
        }
    }

    pub fn set_current_entity(&mut self, entity: Option<(SceneEntityKind, usize)>) {
        self.current_entity = entity;
    }

    pub fn push_path(
        &mut self,
        z: usize,
        prio: u8,
        segments: Vec<PathSegment>,
        fill: Option<SceneFill>,
        stroke: Option<SceneStroke>,
    ) {
        if segments.is_empty() {
            return;
        }
        let seq = self.nodes.len();
        let (entity_kind, entity_id) = match self.current_entity {
            Some((k, id)) => (Some(k), Some(id)),
            None => (None, None),
        };
        self.nodes.push(SceneNode {
            z,
            prio,
            seq,
            entity_kind,
            entity_id,
            kind: SceneNodeKind::Path {
                segments,
                fill,
                stroke,
                clip: None,
            },
        });
    }

    pub fn push_clipped_path(
        &mut self,
        z: usize,
        prio: u8,
        segments: Vec<PathSegment>,
        clip: SceneClip,
        fill: Option<SceneFill>,
        stroke: Option<SceneStroke>,
    ) {
        if segments.is_empty() {
            return;
        }
        let seq = self.nodes.len();
        let (entity_kind, entity_id) = match self.current_entity {
            Some((k, id)) => (Some(k), Some(id)),
            None => (None, None),
        };
        self.nodes.push(SceneNode {
            z,
            prio,
            seq,
            entity_kind,
            entity_id,
            kind: SceneNodeKind::Path {
                segments,
                fill,
                stroke,
                clip: Some(clip),
            },
        });
    }

    pub fn push_node(&mut self, z: usize, prio: u8, kind: SceneNodeKind) {
        let seq = self.nodes.len();
        let (entity_kind, entity_id) = match self.current_entity {
            Some((k, id)) => (Some(k), Some(id)),
            None => (None, None),
        };
        self.nodes.push(SceneNode {
            z,
            prio,
            seq,
            entity_kind,
            entity_id,
            kind,
        });
    }
}

pub fn circle_segments(cx: f32, cy: f32, r: f32) -> Vec<PathSegment> {
    let k = 0.55228475 * r;
    vec![
        PathSegment::MoveTo([cx + r, cy]),
        PathSegment::CubicTo([cx + r, cy + k], [cx + k, cy + r], [cx, cy + r]),
        PathSegment::CubicTo([cx - k, cy + r], [cx - r, cy + k], [cx - r, cy]),
        PathSegment::CubicTo([cx - r, cy - k], [cx - k, cy - r], [cx, cy - r]),
        PathSegment::CubicTo([cx + k, cy - r], [cx + r, cy - k], [cx + r, cy]),
        PathSegment::Close,
    ]
}

fn emit_bond_primitives_for_mol(
    scene: &mut RenderScene,
    mol: &crate::model::Molecule,
    style: &crate::model::ChemicalStyle,
    selected_bonds: &[usize],
) {
    let computed = compute_bond_render_primitives(mol, style, selected_bonds);
    for cb in computed {
        let z = mol.bonds.get(cb.bond_idx).map(|b| b.z).unwrap_or(0);
        scene.set_current_entity(Some((SceneEntityKind::Bond, cb.bond_id)));
        for prim in cb.primitives {
            match prim {
                VectorPrimitive::Line {
                    start,
                    end,
                    stroke_width,
                    color,
                } => {
                    let col = color.unwrap_or(scene.default_color);
                    scene.push_path(
                        z,
                        1,
                        vec![PathSegment::MoveTo(start), PathSegment::LineTo(end)],
                        None,
                        Some(SceneStroke {
                            width: stroke_width.max(0.5),
                            color: SceneColor::new(col, 255),
                            dash: None,
                            round_cap: false,
                        }),
                    );
                }
                VectorPrimitive::Polygon {
                    points,
                    filled,
                    color,
                } => {
                    if let Some(first) = points.first() {
                        let col = color.unwrap_or(scene.default_color);
                        let mut segs = Vec::with_capacity(points.len() + 1);
                        segs.push(PathSegment::MoveTo(*first));
                        for pt in &points[1..] {
                            segs.push(PathSegment::LineTo(*pt));
                        }
                        segs.push(PathSegment::Close);
                        let (fill, stroke) = if filled {
                            (Some(SceneFill::Solid(SceneColor::new(col, 255))), None)
                        } else {
                            (
                                None,
                                Some(SceneStroke {
                                    width: style.bond_stroke_width.max(0.6),
                                    color: SceneColor::new(col, 255),
                                    dash: None,
                                    round_cap: false,
                                }),
                            )
                        };
                        scene.push_path(z, 1, segs, fill, stroke);
                    }
                }
                VectorPrimitive::Circle {
                    center,
                    radius,
                    stroke_width,
                    filled,
                    color,
                } => {
                    let col = color.unwrap_or(scene.default_color);
                    let (fill, stroke) = if filled {
                        (Some(SceneFill::Solid(SceneColor::new(col, 255))), None)
                    } else {
                        (
                            None,
                            Some(SceneStroke {
                                width: stroke_width.max(0.6),
                                color: SceneColor::new(col, 255),
                                dash: None,
                                round_cap: false,
                            }),
                        )
                    };
                    scene.push_path(
                        z,
                        1,
                        circle_segments(center[0], center[1], radius),
                        fill,
                        stroke,
                    );
                }
            }
        }
    }
    scene.set_current_entity(None);
}

/// Build a unified Z-ordered vector + typography `RenderScene` from `CdxmlDocument`,
/// optionally overriding molecules with an interactive edited `Molecule` (for GPUI).
pub fn build_render_scene_with_molecule(
    doc: &CdxmlDocument,
    mol_override: Option<&crate::model::Molecule>,
    selected_bonds: &[usize],
) -> RenderScene {
    let bounds = doc
        .molecules
        .first()
        .and_then(|m| m.bounding_box)
        .unwrap_or(doc.page.bounds);
    let bg_color = doc
        .settings
        .as_ref()
        .and_then(|s| resolve_cdxml_color(Some(s.bgcolor), &doc.color_table))
        .unwrap_or([1.0, 1.0, 1.0]);
    let default_color = doc
        .settings
        .as_ref()
        .and_then(|s| resolve_cdxml_color(Some(s.color), &doc.color_table))
        .unwrap_or([0.0, 0.0, 0.0]);

    let mut scene = RenderScene {
        bounds,
        bg_color,
        default_color,
        nodes: Vec::new(),
        hit_boxes: Vec::new(),
        current_entity: None,
    };

    emit_highlight_halos(&mut scene, doc);
    if let Some(mol) = mol_override {
        emit_bond_primitives_for_mol(&mut scene, mol, &doc.style, selected_bonds);
        for a in &mol.atoms {
            if a.visible {
                let bb = a.label_bbox.unwrap_or([
                    a.pos[0] - 5.0,
                    a.pos[1] - 5.0,
                    a.pos[0] + 5.0,
                    a.pos[1] + 5.0,
                ]);
                scene.hit_boxes.push(SceneHitBox {
                    kind: SceneEntityKind::Atom,
                    id: a.id,
                    bounds: bb,
                });
            }
        }
        for b in &mol.bonds {
            if let (Some(a1), Some(a2)) = (mol.get_atom(b.source), mol.get_atom(b.target)) {
                scene.hit_boxes.push(SceneHitBox {
                    kind: SceneEntityKind::Bond,
                    id: b.id,
                    bounds: [
                        a1.pos[0].min(a2.pos[0]),
                        a1.pos[1].min(a2.pos[1]),
                        a1.pos[0].max(a2.pos[0]),
                        a1.pos[1].max(a2.pos[1]),
                    ],
                });
            }
        }
    } else {
        for mol in &doc.molecules {
            emit_bond_primitives_for_mol(&mut scene, mol, &doc.style, selected_bonds);
            for a in &mol.atoms {
                if a.visible {
                    let bb = a.label_bbox.unwrap_or([
                        a.pos[0] - 5.0,
                        a.pos[1] - 5.0,
                        a.pos[0] + 5.0,
                        a.pos[1] + 5.0,
                    ]);
                    scene.hit_boxes.push(SceneHitBox {
                        kind: SceneEntityKind::Atom,
                        id: a.id,
                        bounds: bb,
                    });
                }
            }
            for b in &mol.bonds {
                if let (Some(a1), Some(a2)) = (mol.get_atom(b.source), mol.get_atom(b.target)) {
                    scene.hit_boxes.push(SceneHitBox {
                        kind: SceneEntityKind::Bond,
                        id: b.id,
                        bounds: [
                            a1.pos[0].min(a2.pos[0]),
                            a1.pos[1].min(a2.pos[1]),
                            a1.pos[0].max(a2.pos[0]),
                            a1.pos[1].max(a2.pos[1]),
                        ],
                    });
                }
            }
        }
    }

    for (idx, g) in doc.graphics.iter().enumerate() {
        let z = doc.graphic_zs.get(idx).copied().unwrap_or(0);
        let gid = g.entity_id();
        scene.hit_boxes.push(SceneHitBox {
            kind: SceneEntityKind::Graphic,
            id: gid,
            bounds: g.bounding_box(),
        });
        scene.set_current_entity(Some((SceneEntityKind::Graphic, gid)));
        match g {
            GraphicEntity::Image {
                bounds,
                width,
                height,
                rgba,
                ..
            } => {
                scene.push_node(
                    z,
                    0,
                    SceneNodeKind::Image {
                        bounds: *bounds,
                        width: *width,
                        height: *height,
                        rgba: rgba.clone(),
                    },
                );
            }
            GraphicEntity::Arrow { .. } => emit_arrow_entity(&mut scene, g, doc, z),
            GraphicEntity::Curve { .. } => emit_curve_entity(&mut scene, g, doc, z),
            GraphicEntity::Lobe { .. } => emit_lobe_entity(&mut scene, g, doc, z),
            GraphicEntity::Bracket { .. } => emit_bracket_entity(&mut scene, g, doc, z),
            GraphicEntity::Oval { .. }
            | GraphicEntity::Circle { .. }
            | GraphicEntity::Rectangle { .. }
            | GraphicEntity::Table { .. }
            | GraphicEntity::Polygon { .. }
            | GraphicEntity::Line { .. }
            | GraphicEntity::Path { .. }
            | GraphicEntity::Arc { .. } => emit_shape_entity(&mut scene, g, doc, z),
            _ => {}
        }
    }

    if let Some(mol) = mol_override {
        for atom in &mol.atoms {
            if atom.visible
                && (atom.external_connection_type.as_deref() == Some("PolymerBead")
                    || atom.node_type.as_deref() == Some("ExternalConnectionPoint"))
            {
                scene.set_current_entity(Some((SceneEntityKind::Atom, atom.id)));
                emit_external_connection_point(&mut scene, atom, mol, doc);
            }
        }
    } else {
        for mol in &doc.molecules {
            for atom in &mol.atoms {
                if atom.visible
                    && (atom.external_connection_type.as_deref() == Some("PolymerBead")
                        || atom.node_type.as_deref() == Some("ExternalConnectionPoint"))
                {
                    scene.set_current_entity(Some((SceneEntityKind::Atom, atom.id)));
                    emit_external_connection_point(&mut scene, atom, mol, doc);
                }
            }
        }
    }
    scene.set_current_entity(None);

    for tb in &doc.text_boxes {
        scene.hit_boxes.push(SceneHitBox {
            kind: SceneEntityKind::TextBox,
            id: tb.entity_id(),
            bounds: tb.bounding_box(),
        });
    }

    emit_text_nodes(&mut scene, doc);
    scene.set_current_entity(None);
    scene.nodes.sort_by_key(|n| (n.z, n.prio, n.seq));
    scene
}

/// Build a unified Z-ordered vector + typography `RenderScene` from `CdxmlDocument`.
pub fn build_render_scene(doc: &CdxmlDocument, selected_bonds: &[usize]) -> RenderScene {
    build_render_scene_with_molecule(doc, None, selected_bonds)
}
