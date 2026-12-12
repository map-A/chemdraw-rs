//! `chemdraw-render` — Native Vector & Raster Rendering Engine over `XcdxDocument` (Layer 3a)
//!
//! Consumes `&XcdxDocument` directly with zero `CdxmlDocument` intermediate representation:
//! - `scene`: Z-ordered vector/text/image `RenderScene` + incremental `compile_fragment_scene_nodes`
//! - `typography`: macOS `CoreText` + cross-platform `fontdb`/`ab_glyph` vector outlines
//! - `rasterizer`: `tiny-skia` software rasterizer
//! - `svg_emitter` & `pdf_emitter`: Pure-Rust Vector SVG & PDF 1.4 emitters
//! - `xcdx_export`: Ink-bounds computation & PNG/SVG/PDF export directly from `&XcdxDocument`

pub(crate) use chemdraw_xcdx::model;
pub(crate) use chemdraw_xcdx::spatial as selection;

pub mod color;
pub mod components;
pub mod depth;
pub mod generic_graph;
pub mod pdf_emitter;
pub mod rasterizer;
pub mod scene;
pub mod svg_emitter;
pub mod typography;
pub mod xcdx_export;

pub use color::{
    calibrated_to_srgb, generic_rgb_to_rgba8, generic_rgb_to_srgb, lookup_standard_palette_color,
    resolve_cdxml_color,
};
pub use components::arrow_geom::{build_curved_arrow, build_straight_arrow};
pub use components::bond::{
    compute_bond_render_primitives, compute_culled_bond_render_primitives,
};
pub use components::bond_geom::{clip_line_to_rect, split_segment_for_crossings};
pub use depth::{DepthRange, calculate_depth_faded_rgb, compute_depth_range};
pub use generic_graph::{Generic2DEdge, Generic2DNode, GenericEdgeLineStyle, emit_generic_graph};
pub use pdf_emitter::{render_scene_to_pdf, render_xcdx_document_to_pdf};
pub use rasterizer::{rasterize_positioned_text_node, render_scene_to_pixmap};
pub use scene::{
    PathSegment, PositionedText, RenderScene, SceneClip, SceneColor, SceneEntityKind, SceneFill,
    SceneHitBox, SceneNode, SceneNodeKind, SceneSpan, SceneStroke, SceneTextLine, TextAlign,
    build_render_scene, build_render_scene_with_molecule, compile_fragment_scene_nodes,
};
pub use svg_emitter::{render_scene_to_svg, render_xcdx_document_to_svg};
pub use typography::{draw_text, measure_text, measure_text_ink_bounds};
pub use xcdx_export::{
    SplitSelectionRenderOutput, compute_document_logical_bounds, compute_scene_ink_bounds,
    export_xcdx_to_pdf, export_xcdx_to_png, export_xcdx_to_svg, render_xcdx_document,
    render_xcdx_document_with_bounds, render_xcdx_split_selection_layers,
};

#[derive(Debug, thiserror::Error)]
pub enum RenderError {
    #[error("Rasterization error: {0}")]
    Raster(String),
}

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

/// Discover available system font families for typography menus
pub fn list_system_font_families() -> Vec<String> {
    let mut db = fontdb::Database::new();
    db.load_system_fonts();
    let mut families: Vec<String> = db
        .faces()
        .flat_map(|f| f.families.iter().map(|(name, _)| name.clone()))
        .collect();
    families.sort();
    families.dedup();
    if families.is_empty() {
        families = vec![
            "Arial".to_string(),
            "Helvetica".to_string(),
            "Times New Roman".to_string(),
            "Symbol".to_string(),
            "Courier New".to_string(),
        ];
    }
    families
}
