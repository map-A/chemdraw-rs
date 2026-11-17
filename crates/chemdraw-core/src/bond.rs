use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum BondType {
    Single,
    Double,
    Triple,
    Quadruple,
    Wedge,       // Up stereo bond
    Hash,        // Down stereo bond
    HashedLine,  // Dashed bond / hydrogen bond
    Bold,        // Bold line bond
    Wavy,        // Unknown / wavy bond
    Dative,      // Coordinate dative bond
    HollowWedge, // Hollow wedge
    Aromatic,    // Resonance / Aromatic bond
}

impl BondType {
    pub fn order(&self) -> u8 {
        match self {
            BondType::Single
            | BondType::Wedge
            | BondType::Hash
            | BondType::HashedLine
            | BondType::Bold
            | BondType::Wavy
            | BondType::Dative
            | BondType::HollowWedge => 1,
            BondType::Double => 2,
            BondType::Triple => 3,
            BondType::Quadruple => 4,
            BondType::Aromatic => 1, // simplified representation
        }
    }

    pub fn display_name(&self) -> &'static str {
        match self {
            BondType::Single => "Single Bond",
            BondType::Double => "Double Bond",
            BondType::Triple => "Triple Bond",
            BondType::Quadruple => "Quadruple Bond",
            BondType::Wedge => "Wedge (Up)",
            BondType::Hash => "Hash (Down)",
            BondType::HashedLine => "Hashed Line",
            BondType::Bold => "Bold Bond",
            BondType::Wavy => "Wavy Bond",
            BondType::Dative => "Dative Bond",
            BondType::HollowWedge => "Hollow Wedge",
            BondType::Aromatic => "Aromatic",
        }
    }
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct Bond {
    pub id: usize,
    pub source: usize, // Atom id
    pub target: usize, // Atom id
    pub bond_type: BondType,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub color: Option<String>,
    #[serde(rename = "doublePosition", default, skip_serializing_if = "Option::is_none")]
    pub double_position: Option<String>,
    #[serde(rename = "showPerspective", default, skip_serializing_if = "Option::is_none")]
    pub show_perspective: Option<bool>,
}

impl Bond {
    pub fn new(id: usize, source: usize, target: usize, bond_type: BondType) -> Self {
        Self {
            id,
            source,
            target,
            bond_type,
            color: None,
            double_position: None,
            show_perspective: None,
        }
    }

    pub fn connects(&self, atom_a: usize, atom_b: usize) -> bool {
        (self.source == atom_a && self.target == atom_b)
            || (self.source == atom_b && self.target == atom_a)
    }

    pub fn contains_atom(&self, atom_id: usize) -> bool {
        self.source == atom_id || self.target == atom_id
    }

    pub fn other_atom(&self, atom_id: usize) -> Option<usize> {
        if self.source == atom_id {
            Some(self.target)
        } else if self.target == atom_id {
            Some(self.source)
        } else {
            None
        }
    }
}
