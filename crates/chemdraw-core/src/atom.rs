use super::element::Element;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct Atom {
    pub id: usize,
    pub element: Element,
    pub pos: [f32; 2],
    pub charge: i8,
    pub explicit_hydrogens: Option<u8>,
}

impl Atom {
    pub fn new(id: usize, element: Element, pos: [f32; 2]) -> Self {
        Self {
            id,
            element,
            pos,
            charge: 0,
            explicit_hydrogens: None,
        }
    }
}
