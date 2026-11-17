use super::element::Element;
use super::graphics::TextRun;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct Atom {
    pub id: usize,
    pub element: Element,
    pub pos: [f32; 2],
    pub charge: i8,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub explicit_hydrogens: Option<u8>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub custom_label: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
    #[serde(default)]
    pub has_radical: bool,
    #[serde(default)]
    pub has_lone_pair: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub partial_charge: Option<String>, // "delta_plus" | "delta_minus"
    #[serde(rename = "labelPos", default, skip_serializing_if = "Option::is_none")]
    pub label_pos: Option<[f32; 2]>,
    #[serde(rename = "labelAlignment", default, skip_serializing_if = "Option::is_none")]
    pub label_alignment: Option<String>,
    #[serde(rename = "labelRuns", default, skip_serializing_if = "Option::is_none")]
    pub label_runs: Option<Vec<TextRun>>,
    #[serde(rename = "labelBoundingBox", default, skip_serializing_if = "Option::is_none")]
    pub label_bounding_box: Option<[f32; 4]>,
    #[serde(rename = "nodeType", default, skip_serializing_if = "Option::is_none")]
    pub node_type: Option<String>,
    #[serde(rename = "externalConnectionNum", default, skip_serializing_if = "Option::is_none")]
    pub external_connection_num: Option<u8>,
    #[serde(rename = "posZ", default, skip_serializing_if = "Option::is_none")]
    pub pos_z: Option<f32>,
    #[serde(rename = "showPerspective", default, skip_serializing_if = "Option::is_none")]
    pub show_perspective: Option<bool>,
}

impl Atom {
    pub fn new(id: usize, element: Element, pos: [f32; 2]) -> Self {
        Self {
            id,
            element,
            pos,
            charge: 0,
            explicit_hydrogens: None,
            custom_label: None,
            color: None,
            has_radical: false,
            has_lone_pair: false,
            partial_charge: None,
            label_pos: None,
            label_alignment: None,
            label_runs: None,
            label_bounding_box: None,
            node_type: None,
            external_connection_num: None,
            pos_z: None,
            show_perspective: None,
        }
    }

    /// Returns the 3D position [x, y, z] defaulting z to 0.0 if not set.
    pub fn pos_3d(&self) -> [f32; 3] {
        [self.pos[0], self.pos[1], self.pos_z.unwrap_or(0.0)]
    }
}
