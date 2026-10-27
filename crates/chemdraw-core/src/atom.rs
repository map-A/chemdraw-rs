use super::element::Element;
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
        }
    }
}
