//! ChemDraw Bridge Core Data Models
//!
//! Self-contained, lightweight chemical representation designed for zero-copy
//! CAD manipulation and dynamic FFI engine communication.

pub mod graphics;
use serde::{Deserialize, Serialize};
pub use graphics::*;

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum BondType {
    Single,
    Double,
    Triple,
    Wedge,
    HollowWedge,
    Hash,
    HashParallel,
    HashedLine,
    Bold,
    Wavy,
    Aromatic,
    Dative,
    DoubleEither,
}

impl BondType {
    pub fn order(&self) -> u8 {
        match self {
            BondType::Single
            | BondType::Wedge
            | BondType::HollowWedge
            | BondType::Hash
            | BondType::HashParallel
            | BondType::HashedLine
            | BondType::Bold
            | BondType::Wavy
            | BondType::Dative => 1,
            BondType::Double | BondType::Aromatic | BondType::DoubleEither => 2,
            BondType::Triple => 3,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct CdxmlPage {
    pub id: usize,
    pub bounds: [f32; 4], // [min_x, min_y, max_x, max_y]
    pub print_margins: [f32; 4], // [top, left, bottom, right]
    pub width: f32,
    pub height: f32,
}

impl Default for CdxmlPage {
    fn default() -> Self {
        Self {
            id: 1,
            bounds: [0.0, 0.0, 540.0, 720.0],
            print_margins: [36.0, 36.0, 36.0, 36.0],
            width: 540.0,
            height: 720.0,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Atom {
    pub id: usize,
    pub element: String,
    pub pos: [f32; 2],
    pub charge: i8,
    pub custom_label: Option<String>,
    pub label_bbox: Option<[f32; 4]>, // [min_x, min_y, max_x, max_y]
    #[serde(default)] pub label_pos: Option<[f32; 2]>,
    #[serde(default)] pub formatted_spans: Vec<TextSpan>,
    #[serde(default)] pub color: Option<[f32; 3]>,
    #[serde(default)] pub highlight_color: Option<[f32; 3]>,
    #[serde(default)] pub node_type: Option<String>,
    #[serde(default)] pub external_connection_type: Option<String>,
    #[serde(default)] pub label_size: Option<f32>,
    #[serde(default)] pub label_alignment: Option<String>,
    #[serde(default)] pub label_rotation_deg: f32,
    #[serde(default)] pub z: usize,
    #[serde(default = "default_true_bool")] pub visible: bool,
}

fn default_true_bool() -> bool { true }

impl Atom {
    pub fn new(id: usize, element: impl Into<String>, pos: [f32; 2]) -> Self {
        Self {
            id,
            element: element.into(),
            pos,
            charge: 0,
            custom_label: None,
            label_bbox: None,
            label_pos: None,
            formatted_spans: Vec::new(),
            color: None,
            highlight_color: None,
            node_type: None,
            external_connection_type: None,
            label_size: None,
            label_alignment: None,
            label_rotation_deg: 0.0,
            z: 0,
            visible: true,
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Bond {
    pub id: usize,
    pub source: usize,
    pub target: usize,
    pub bond_type: BondType,
    #[serde(default)] pub z: usize,
    #[serde(default)] pub cdxml_id: usize,
    #[serde(default)] pub display: Option<String>,
    #[serde(default)] pub double_position: Option<String>,
    #[serde(default)] pub connectivity: Option<String>,
    #[serde(default)] pub hash_spacing: Option<f32>,
    #[serde(default)] pub double_spacing: Option<f32>,
    #[serde(default)] pub line_width: Option<f32>,
    #[serde(default)] pub bold_width: Option<f32>,
    #[serde(default)] pub order_value: f32,
    #[serde(default)] pub color: Option<[f32; 3]>,
    #[serde(default)] pub highlight_color: Option<[f32; 3]>,
    #[serde(default)] pub crossing_bond_ids: Vec<usize>,
}

impl Bond {
    pub fn new(id: usize, source: usize, target: usize, bond_type: BondType) -> Self {
        Self {
            id,
            source,
            target,
            bond_type,
            z: 0,
            cdxml_id: 0,
            display: None,
            double_position: None,
            connectivity: None,
            hash_spacing: None,
            double_spacing: None,
            line_width: None,
            bold_width: None,
            order_value: bond_type.order() as f32,
            color: None,
            highlight_color: None,
            crossing_bond_ids: Vec::new(),
        }
    }
}

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct Molecule {
    pub atoms: Vec<Atom>,
    pub bonds: Vec<Bond>,
    pub bounding_box: Option<[f32; 4]>, // [min_x, min_y, max_x, max_y]
    next_atom_id: usize,
    next_bond_id: usize,
}

impl Molecule {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn add_atom(&mut self, element: impl Into<String>, pos: [f32; 2]) -> usize {
        self.next_atom_id += 1;
        let id = self.next_atom_id;
        self.atoms.push(Atom::new(id, element, pos));
        id
    }

    pub fn add_bond(&mut self, source: usize, target: usize, bond_type: BondType) -> usize {
        self.next_bond_id += 1;
        let id = self.next_bond_id;
        self.bonds.push(Bond::new(id, source, target, bond_type));
        id
    }

    pub fn get_atom(&self, id: usize) -> Option<&Atom> {
        if id > 0 && id <= self.atoms.len() && self.atoms[id - 1].id == id {
            return Some(&self.atoms[id - 1]);
        }
        self.atoms.iter().find(|a| a.id == id)
    }

    pub fn get_atom_mut(&mut self, id: usize) -> Option<&mut Atom> {
        if id > 0 && id <= self.atoms.len() && self.atoms[id - 1].id == id {
            return Some(&mut self.atoms[id - 1]);
        }
        self.atoms.iter_mut().find(|a| a.id == id)
    }

    pub fn find_atom(&self, id: usize) -> Option<&Atom> { self.get_atom(id) }
    pub fn find_atom_mut(&mut self, id: usize) -> Option<&mut Atom> { self.get_atom_mut(id) }

    pub fn clear(&mut self) {
        self.atoms.clear();
        self.bonds.clear();
        self.bounding_box = None;
        self.next_atom_id = 0;
        self.next_bond_id = 0;
    }

    pub fn bounds(&self) -> Option<[f32; 4]> {
        if self.atoms.is_empty() {
            return None;
        }
        let mut min_x = f32::MAX;
        let mut min_y = f32::MAX;
        let mut max_x = f32::MIN;
        let mut max_y = f32::MIN;

        for atom in &self.atoms {
            min_x = min_x.min(atom.pos[0]);
            min_y = min_y.min(atom.pos[1]);
            max_x = max_x.max(atom.pos[0]);
            max_y = max_y.max(atom.pos[1]);
        }
        Some([min_x, min_y, max_x, max_y])
    }

    pub fn center(&mut self) {
        if let Some([min_x, min_y, max_x, max_y]) = self.bounds() {
            let cx = (min_x + max_x) / 2.0;
            let cy = (min_y + max_y) / 2.0;
            for atom in &mut self.atoms {
                atom.pos[0] -= cx;
                atom.pos[1] -= cy;
            }
        }
    }

    pub fn flip_horizontal(&mut self) {
        if let Some([min_x, _, max_x, _]) = self.bounds() {
            let cx = (min_x + max_x) / 2.0;
            for atom in &mut self.atoms {
                atom.pos[0] = 2.0 * cx - atom.pos[0];
            }
        }
    }

    pub fn flip_vertical(&mut self) {
        if let Some([_, min_y, _, max_y]) = self.bounds() {
            let cy = (min_y + max_y) / 2.0;
            for atom in &mut self.atoms {
                atom.pos[1] = 2.0 * cy - atom.pos[1];
            }
        }
    }

    pub fn rotate_180(&mut self) {
        if let Some([min_x, min_y, max_x, max_y]) = self.bounds() {
            let cx = (min_x + max_x) / 2.0;
            let cy = (min_y + max_y) / 2.0;
            for atom in &mut self.atoms {
                atom.pos[0] = 2.0 * cx - atom.pos[0];
                atom.pos[1] = 2.0 * cy - atom.pos[1];
            }
        }
    }
}

/// Chemical CAD styling parameters matching ChemDraw Document Settings
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct ChemicalStyle {
    pub bond_length: f32,
    pub bond_stroke_width: f32,
    pub bold_width: f32,
    pub double_bond_spacing: f32,
    pub hash_spacing: f32,
    pub atom_label_margin: f32,
    pub atom_font_size: f32,
}

impl Default for ChemicalStyle {
    fn default() -> Self {
        Self {
            bond_length: 30.0,
            bond_stroke_width: 1.0,
            bold_width: 4.0,
            double_bond_spacing: 3.6,
            hash_spacing: 2.7,
            atom_label_margin: 2.0,
            atom_font_size: 10.0,
        }
    }
}

/// Comprehensive ChemDraw CDXML document model
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct CdxmlDocument {
    pub page: CdxmlPage,
    pub style: ChemicalStyle,
    pub molecules: Vec<Molecule>,
    pub graphics: Vec<GraphicEntity>,
    #[serde(default)]
    pub graphic_zs: Vec<usize>,
    pub text_boxes: Vec<GraphicEntity>,
    #[serde(default)]
    pub color_table: Vec<[f32; 3]>,
    #[serde(default)]
    pub settings: Option<crate::cdxml::settings::CdxmlDocumentSettings>,
    #[serde(default, skip_serializing)]
    pub raw_xml: Option<String>,
}

impl CdxmlDocument {
    pub fn new() -> Self {
        Self::default()
    }

    /// Construct a clean, empty CAD document canvas with standard page bounds and styling
    pub fn new_blank() -> Self {
        Self {
            page: CdxmlPage {
                id: 1,
                bounds: [0.0, 0.0, 540.0, 720.0],
                width: 540.0,
                height: 720.0,
                print_margins: [36.0, 36.0, 36.0, 36.0],
            },
            style: ChemicalStyle::default(),
            molecules: Vec::new(),
            graphics: Vec::new(),
            graphic_zs: Vec::new(),
            text_boxes: Vec::new(),
            color_table: Vec::new(),
            settings: Some(crate::cdxml::settings::CdxmlDocumentSettings::default()),
            raw_xml: None,
        }
    }

    pub fn merged_molecule(&self) -> Molecule {
        if self.molecules.is_empty() {
            return Molecule::new();
        }
        let mut merged = self.molecules[0].clone();
        for other in &self.molecules[1..] {
            let base_atom_id = merged.atoms.len();
            let mut id_map = std::collections::HashMap::new();
            for a in &other.atoms {
                let new_id = base_atom_id + a.id;
                id_map.insert(a.id, new_id);
                let mut copy = a.clone();
                copy.id = new_id;
                merged.atoms.push(copy);
            }
            for b in &other.bonds {
                let mut copy = b.clone();
                copy.id = merged.bonds.len() + 1;
                if let Some(&src) = id_map.get(&b.source) {
                    copy.source = src;
                }
                if let Some(&tgt) = id_map.get(&b.target) {
                    copy.target = tgt;
                }
                merged.bonds.push(copy);
            }
        }
        if merged.bounding_box.is_none() {
            merged.bounding_box = Some(self.page.bounds);
        }
        merged
    }
}
