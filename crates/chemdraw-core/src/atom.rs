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
    #[serde(rename = "labelPos", default, skip_serializing_if = "Option::is_none")]
    pub label_pos: Option<[f32; 2]>,
    #[serde(rename = "labelAlignment", default, skip_serializing_if = "Option::is_none")]
    pub label_alignment: Option<String>,
    #[serde(rename = "labelRuns", default, skip_serializing_if = "Option::is_none")]
    pub label_runs: Option<Vec<TextRun>>,
    #[serde(rename = "labelBoundingBox", default, skip_serializing_if = "Option::is_none")]
    pub label_bounding_box: Option<[f32; 4]>,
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
            label_pos: None,
            label_alignment: None,
            label_runs: None,
            label_bounding_box: None,
        }
    }
}
