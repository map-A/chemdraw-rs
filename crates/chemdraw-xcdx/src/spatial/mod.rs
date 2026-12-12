//! Spatial Geometry, `Selectable` Trait, and Lightweight Viewport `HitIndex`

pub mod geometry;
pub mod traits;

pub use geometry::{
    SpatialGrid2D, dist_to_rect, dist_to_rect_boundary, dist_to_segment, is_point_in_polygon,
    line_intersects_polygon, line_intersects_rect, rect_intersects_polygon, segments_intersect,
};
pub use traits::Selectable;

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash, Serialize, Deserialize)]
pub enum HitEntityKind {
    Atom,
    Bond,
    Graphic,
    TextBox,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct AtomHitEntry {
    pub id: usize,
    pub fragment_id: usize,
    pub pos: [f32; 2],
    pub element: String,
    pub bounds: [f32; 4],
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct BondHitEntry {
    pub id: usize,
    pub fragment_id: usize,
    pub source: usize,
    pub target: usize,
    pub p1: [f32; 2],
    pub p2: [f32; 2],
    pub order: u8,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct GraphicHitEntry {
    pub id: usize,
    pub kind: HitEntityKind,
    pub z_index: usize,
    pub bounds: [f32; 4],
}

/// Lightweight client/viewport hit-testing index replacing full frontend `Molecule` mirrors.
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct HitIndex {
    pub atoms: Vec<AtomHitEntry>,
    pub bonds: Vec<BondHitEntry>,
    pub graphics: Vec<GraphicHitEntry>,
}

/// Unified selection result across atoms, bonds, CAD graphics, and standalone text boxes.
#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct SelectionHitSet {
    pub atom_ids: Vec<usize>,
    pub bond_ids: Vec<usize>,
    pub graphic_ids: Vec<usize>,
    pub text_ids: Vec<usize>,
}

impl SelectionHitSet {
    pub fn is_empty(&self) -> bool {
        self.atom_ids.is_empty()
            && self.bond_ids.is_empty()
            && self.graphic_ids.is_empty()
            && self.text_ids.is_empty()
    }
}
