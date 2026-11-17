//! Graphic entity and arrow/bracket types shared across ChemDraw models and renderers.

use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct TextSpan {
    pub text: String,
    pub font_family: Option<String>,
    pub font_size: f32,
    pub is_subscript: bool,
    pub is_superscript: bool,
    pub is_bold: bool,
    pub is_italic: bool,
    #[serde(default)] pub is_underline: bool,
    pub color_idx: Option<usize>,
}

impl TextSpan {
    pub fn plain(text: impl Into<String>) -> Self {
        Self {
            text: text.into(),
            font_family: None,
            font_size: 10.0,
            is_subscript: false,
            is_superscript: false,
            is_bold: false,
            is_italic: false,
            is_underline: false,
            color_idx: None,
        }
    }
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum ArrowType {
    Full,
    HalfLeft,
    HalfRight,
    Resonance,
    Equilibrium,
    Retrosynthetic,
    Hollow,
    NoHead,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum BracketType {
    Square,
    Round,
    Curly,
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum GraphicEntity {
    Line {
        id: usize,
        start: [f32; 2],
        end: [f32; 2],
        stroke_width: f32,
        #[serde(default)] dashed: bool,
        #[serde(default)] color_idx: Option<usize>,
    },
    Arrow {
        id: usize,
        start: [f32; 2],
        end: [f32; 2],
        arrow_type: ArrowType,
        head_size: f32,
        stroke_width: f32,
        #[serde(default)] dashed: bool,
        #[serde(default)] color_idx: Option<usize>,
        #[serde(default)] fill_color_idx: Option<usize>,
        #[serde(default)] shaft_spacing: Option<f32>,
        #[serde(default)] head_width: Option<f32>,
        #[serde(default)] head_center_size: Option<f32>,
        #[serde(default)] center: Option<[f32; 2]>,
        #[serde(default)] angular_size: Option<f32>,
    },
    Bracket {
        id: usize,
        bounds: [f32; 4],
        bracket_type: BracketType,
        charge_label: Option<String>,
        #[serde(default)] color_idx: Option<usize>,
        #[serde(default)] lip_size: Option<f32>,
        #[serde(default)] single_sided: bool,
    },
    TextBox {
        id: usize,
        pos: [f32; 2],
        spans: Vec<TextSpan>,
        bounding_box: Option<[f32; 4]>,
        #[serde(default)] justification: Option<String>,
        #[serde(default)] rotation_deg: f32,
        #[serde(default)] line_height_pt: Option<f32>,
    },
    Circle {
        id: usize,
        center: [f32; 2],
        radius: f32,
        stroke_width: f32,
        filled: bool,
        #[serde(default)] dashed: bool,
        #[serde(default)] color_idx: Option<usize>,
        #[serde(default)] fill_color_idx: Option<usize>,
    },
    Oval {
        id: usize,
        center: [f32; 2],
        radius_x: f32,
        radius_y: f32,
        stroke_width: f32,
        filled: bool,
        #[serde(default)] dashed: bool,
        #[serde(default)] color_idx: Option<usize>,
        #[serde(default)] fill_color_idx: Option<usize>,
        #[serde(default)] shaded: bool,
        #[serde(default)] rotation: f32,
        #[serde(default)] basis_u: Option<[f32; 2]>,
        #[serde(default)] basis_v: Option<[f32; 2]>,
    },
    Rectangle {
        id: usize,
        bounds: [f32; 4],
        stroke_width: f32,
        filled: bool,
        #[serde(default)] dashed: bool,
        #[serde(default)] color_idx: Option<usize>,
        #[serde(default)] fill_color_idx: Option<usize>,
        #[serde(default)] corner_radius: Option<f32>,
        #[serde(default)] shaded: bool,
        #[serde(default)] shadow_size: Option<f32>,
        #[serde(default)] shadow_dir: Option<[f32; 2]>,
    },
    Arc {
        id: usize,
        center: [f32; 2],
        radius: f32,
        start_angle: f32,
        end_angle: f32,
        stroke_width: f32,
        #[serde(default)] color_idx: Option<usize>,
    },
    PlasmidMap {
        id: usize,
        center: [f32; 2],
        radius: f32,
        num_base_pairs: usize,
    },
    Curve {
        id: usize,
        points: Vec<[f32; 2]>,
        arrow_head: bool,
        stroke_width: f32,
        #[serde(default)] filled: bool,
        #[serde(default)] shaded: bool,
        #[serde(default)] closed: bool,
        #[serde(default)] dashed: bool,
        #[serde(default)] color_idx: Option<usize>,
        #[serde(default)] fill_color_idx: Option<usize>,
    },
    Polygon {
        id: usize,
        points: Vec<[f32; 2]>,
        stroke_width: f32,
        filled: bool,
        #[serde(default)] shaded: bool,
        #[serde(default)] color_idx: Option<usize>,
    },
    Lobe {
        id: usize,
        base: [f32; 2],
        tip: [f32; 2],
        stroke_width: f32,
        filled: bool,
        shaded: bool,
        #[serde(default)] dashed: bool,
        #[serde(default)] color_idx: Option<usize>,
    },
    Image {
        id: usize,
        bounds: [f32; 4],
        width: u32,
        height: u32,
        #[serde(skip)] rgba: Vec<u8>,
    },
}
