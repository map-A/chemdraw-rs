//! ChemDraw Unified Vector & Typography Rendering Architecture
//!
//! 3-layer design shared by `tiny_skia` PNG export and `chemdraw-gpui` live canvas:
//! 1. `scene`: Z-ordered vector/text/image intermediate representation (`RenderScene`)
//! 2. `components`: 1:1 per-entity CDXML emitters (`bond`, `arrow`, `label_text`, `symbol`, `shape`, `curve`, `bracket`)
//! 3. `rasterizer`: Pixmap & tiny-skia software rasterizer

pub mod components;
pub mod depth;
pub mod generic_graph;
pub mod pdf_emitter;
pub mod rasterizer;
pub mod scene;
pub mod svg_emitter;
pub mod typography;

pub use crate::cdxml::tags::tag_color::resolve_cdxml_color;
pub use crate::export::{
    cdxml as cdxml_export, mol as mol_export, pdf as pdf_export, svg as svg_export,
    export_cdxml_to_pdf, export_cdxml_to_png, export_cdxml_to_svg, export_to_pdf,
    export_to_pdf_native, export_to_png, export_to_png_native, export_to_svg,
    export_to_svg_native, render_cdxml_document, render_to_rgba_image,
};
pub use pdf_emitter::{render_cdxml_document_to_pdf, render_scene_to_pdf};
pub use rasterizer::{rasterize_positioned_text_node, render_scene_to_pixmap};
pub use svg_emitter::{render_cdxml_document_to_svg, render_scene_to_svg};
pub use typography::{draw_text, measure_text};
pub use components::arrow_geom::{build_curved_arrow, build_straight_arrow};
pub use components::bond::{compute_bond_render_primitives, compute_culled_bond_render_primitives};
pub use components::bond_geom::clip_line_to_rect;
pub use depth::{calculate_depth_faded_rgb, compute_depth_range, DepthRange};
pub use generic_graph::{emit_generic_graph, Generic2DEdge, Generic2DNode, GenericEdgeLineStyle};
pub use scene::{
    build_render_scene, build_render_scene_with_molecule, PathSegment, PositionedText,
    RenderScene, SceneClip, SceneColor, SceneEntityKind, SceneFill, SceneHitBox, SceneNode,
    SceneNodeKind, SceneSpan, SceneStroke, SceneTextLine, TextAlign,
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
