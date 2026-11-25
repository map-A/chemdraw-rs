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
    Table {
        id: usize,
        bounds: [f32; 4],
        rows: usize,
        cols: usize,
        stroke_width: f32,
        #[serde(default)] color_idx: Option<usize>,
    },
    Path {
        id: usize,
        d: String,
        bounds: [f32; 4],
        offset: [f32; 2],
        stroke_width: f32,
        #[serde(default)] color_idx: Option<usize>,
        #[serde(default)] fill_color_idx: Option<usize>,
        #[serde(default)] filled: bool,
    },
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct TextRun {
    pub text: String,
    #[serde(rename = "fontFamily", default, skip_serializing_if = "Option::is_none")]
    pub font_family: Option<String>,
    #[serde(rename = "fontSize", default, skip_serializing_if = "Option::is_none")]
    pub font_size: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bold: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub italic: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub subscript: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub superscript: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct ReactionArrow {
    pub id: usize,
    pub start_pos: [f32; 2],
    pub end_pos: [f32; 2],
    pub arrow_type: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stroke_style: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub arrowhead_start: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub arrowhead_end: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub fill_style: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
    #[serde(rename = "lineWidth", default, skip_serializing_if = "Option::is_none")]
    pub line_width: Option<f32>,
    #[serde(rename = "headSize", default, skip_serializing_if = "Option::is_none")]
    pub head_size: Option<f32>,
    #[serde(rename = "headCenterSize", default, skip_serializing_if = "Option::is_none")]
    pub head_center_size: Option<f32>,
    #[serde(rename = "headWidth", default, skip_serializing_if = "Option::is_none")]
    pub head_width: Option<f32>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct DrawingBracket {
    pub id: usize,
    pub start_pos: [f32; 2],
    pub end_pos: [f32; 2],
    pub bracket_type: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub subscript: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub usage: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub repeat_pattern: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub flip_type: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct TextAnnotation {
    pub id: usize,
    pub pos: [f32; 2],
    pub text: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub format: Option<String>,
    #[serde(rename = "fontFamily", default, skip_serializing_if = "Option::is_none")]
    pub font_family: Option<String>,
    #[serde(rename = "fontSize", default, skip_serializing_if = "Option::is_none")]
    pub font_size: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bold: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub italic: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub alignment: Option<String>,
    #[serde(rename = "boundingBox", default, skip_serializing_if = "Option::is_none")]
    pub bounding_box: Option<[f32; 4]>,
    #[serde(rename = "rotationAngle", default, skip_serializing_if = "Option::is_none")]
    pub rotation_angle: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub runs: Option<Vec<TextRun>>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct EmbeddedGraphic {
    pub id: usize,
    pub bounding_box: [f32; 4],
    pub image_data: Vec<u8>,
    pub format: String,
    #[serde(rename = "zOrder", default, skip_serializing_if = "Option::is_none")]
    pub z_order: Option<i32>,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize, PartialEq)]
pub struct DrawingShape {
    pub id: usize,
    pub shape_type: String,
    pub start_pos: [f32; 2],
    pub end_pos: [f32; 2],
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stroke_color: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub fill_color: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub line_width: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub line_style: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub svg_path: Option<String>,
    #[serde(rename = "zOrder", default, skip_serializing_if = "Option::is_none")]
    pub z_order: Option<i32>,
    #[serde(rename = "cornerRadius", default, skip_serializing_if = "Option::is_none")]
    pub corner_radius: Option<f32>,
    #[serde(rename = "fillType", default, skip_serializing_if = "Option::is_none")]
    pub fill_type: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub rows: Option<usize>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub cols: Option<usize>,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct ElementGroup {
    pub id: usize,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub atom_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub bond_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub arrow_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub bracket_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub text_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub shape_ids: Vec<usize>,
}

