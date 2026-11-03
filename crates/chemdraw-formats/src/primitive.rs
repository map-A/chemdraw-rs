/// Unified Graphic Primitive intermediate representation for ChemDraw-RS.
/// Aligned with ChemDraw's internal `std::vector<GraphicPrimitive>` and `CwPortBase::RenderPrimitives`.
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum LineCap {
    Round,
    Square,
    Flat,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum GraphicPrimitive {
    /// Vector Line segment (single bond, multi-bond split lines, brackets, axis)
    Line {
        start: [f32; 2],
        end: [f32; 2],
        width: f32,
        color: String,
        cap: LineCap,
    },
    /// Filled polygon (wedges, arrowheads, solid ring shapes)
    Polygon {
        points: Vec<[f32; 2]>,
        fill_color: String,
    },
    /// Open or closed Bezier curve (curved arrows, splines)
    BezierCurve {
        points: Vec<[f32; 2]>,
        width: f32,
        color: String,
        is_closed: bool,
    },
    /// Exact text glyph run with sub/superscript baseline offset
    TextRun {
        text: String,
        origin: [f32; 2],
        font_family: String,
        font_size: f32,
        color: String,
        bold: bool,
        italic: bool,
        baseline_offset: f32,
    },
}

impl GraphicPrimitive {
    pub fn bounding_box(&self) -> Option<[f32; 4]> {
        match self {
            Self::Line { start, end, width, .. } => {
                let half = width * 0.5;
                Some([
                    start[0].min(end[0]) - half,
                    start[1].min(end[1]) - half,
                    start[0].max(end[0]) + half,
                    start[1].max(end[1]) + half,
                ])
            }
            Self::Polygon { points, .. } => {
                if points.is_empty() {
                    return None;
                }
                let mut min_x = f32::INFINITY;
                let mut min_y = f32::INFINITY;
                let mut max_x = f32::NEG_INFINITY;
                let mut max_y = f32::NEG_INFINITY;
                for p in points {
                    min_x = min_x.min(p[0]);
                    min_y = min_y.min(p[1]);
                    max_x = max_x.max(p[0]);
                    max_y = max_y.max(p[1]);
                }
                Some([min_x, min_y, max_x, max_y])
            }
            Self::BezierCurve { points, width, .. } => {
                if points.is_empty() {
                    return None;
                }
                let half = width * 0.5;
                let mut min_x = f32::INFINITY;
                let mut min_y = f32::INFINITY;
                let mut max_x = f32::NEG_INFINITY;
                let mut max_y = f32::NEG_INFINITY;
                for p in points {
                    min_x = min_x.min(p[0]);
                    min_y = min_y.min(p[1]);
                    max_x = max_x.max(p[0]);
                    max_y = max_y.max(p[1]);
                }
                Some([min_x - half, min_y - half, max_x + half, max_y + half])
            }
            Self::TextRun { origin, font_size, text, .. } => {
                let est_width = text.len() as f32 * font_size * 0.6;
                Some([
                    origin[0],
                    origin[1] - font_size * 0.8,
                    origin[0] + est_width,
                    origin[1] + font_size * 0.2,
                ])
            }
        }
    }
}
