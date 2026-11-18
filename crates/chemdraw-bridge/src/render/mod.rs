//! ChemDraw Unified Vector & Typography Rendering Architecture
//!
//! 3-layer design shared by `tiny_skia` PNG export and `chemdraw-gpui` live canvas:
//! 1. `scene`: Z-ordered vector/text/image intermediate representation (`RenderScene`)
//! 2. `components`: 1:1 per-entity CDXML emitters (`bond`, `arrow`, `label_text`, `symbol`, `shape`, `curve`, `bracket`)
//! 3. `backend`: Raster & document exporters (`skia`, `cdxml_export`, `mol_export`)

pub mod backend;
pub mod components;
pub mod scene;

pub use crate::cdxml::tags::tag_color::resolve_cdxml_color;
pub use backend::cdxml_export::{
    export_cdxml_to_pdf, export_cdxml_to_png, export_cdxml_to_svg, render_cdxml_document,
};
pub use backend::mol_export::{export_to_png, export_to_png_native, render_to_rgba_image};
pub use backend::pdf_export::{export_to_pdf, export_to_pdf_native};
pub use backend::svg_export::{export_to_svg, export_to_svg_native};
pub use backend::skia::{rasterize_positioned_text_node, render_scene_to_pixmap};
pub use components::arrow_geom::{build_curved_arrow, build_straight_arrow};
pub use components::bond::{compute_bond_render_primitives, compute_culled_bond_render_primitives};
pub use components::bond_geom::clip_line_to_rect;
pub use scene::{
    build_render_scene, build_render_scene_with_molecule, PathSegment, PositionedText,
    RenderScene, SceneClip, SceneColor, SceneFill, SceneNode, SceneNodeKind, SceneSpan,
    SceneStroke, SceneTextLine, TextAlign,
};

#[derive(Debug, Clone, PartialEq)]
pub enum VectorPrimitive {
    Line {
        start: [f32; 2],
        end: [f32; 2],
        stroke_width: f32,
        color: Option<[f32; 3]>,
    },
    Polygon {
        points: Vec<[f32; 2]>,
        filled: bool,
        color: Option<[f32; 3]>,
    },
    Circle {
        center: [f32; 2],
        radius: f32,
        stroke_width: f32,
        filled: bool,
        color: Option<[f32; 3]>,
    },
}

#[derive(Debug, Clone, PartialEq)]
pub struct ComputedBondRender {
    pub bond_idx: usize,
    pub bond_id: usize,
    pub is_selected: bool,
    pub primitives: Vec<VectorPrimitive>,
}
