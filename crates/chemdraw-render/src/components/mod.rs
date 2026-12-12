//! Per-Component Render Emitters
//!
//! Each CDXML entity family emits `SceneNode`s directly into `RenderScene`
//! so `tiny_skia` PNG export and `chemdraw-gpui` share identical geometry.

pub mod arrow;
pub mod arrow_geom;
pub mod bond;
pub mod bond_geom;
pub mod bracket;
pub mod curve;
pub mod label_text;
pub mod shape;
pub mod symbol;

pub use arrow::emit_arrow_entity;
pub use bracket::emit_bracket_entity;
pub use curve::emit_curve_entity;
pub use label_text::{emit_fragment_atom_labels, emit_text_nodes};
pub use shape::emit_shape_entity;
pub use symbol::{
    emit_external_connection_point, emit_fragment_highlight_halos, emit_highlight_halos,
    emit_lobe_entity, emit_polymer_bead,
};
