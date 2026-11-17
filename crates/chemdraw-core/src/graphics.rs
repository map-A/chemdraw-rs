use serde::{Deserialize, Serialize};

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

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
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

