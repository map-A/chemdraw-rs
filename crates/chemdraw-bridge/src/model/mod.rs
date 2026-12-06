//! ChemDraw Bridge Core Data Models
//!
//! Self-contained, lightweight chemical representation designed for zero-copy
//! CAD manipulation and dynamic FFI engine communication.

pub mod element;
pub mod graphics;
pub mod style;
use serde::{Deserialize, Serialize};
pub use element::*;
pub use graphics::*;
pub use style::*;
use std::collections::{HashMap, HashSet, VecDeque};
use bytemuck::{Pod, Zeroable};

/// GPU-packed 16-byte representation of an atom for direct instanced rendering.
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct PackedAtomGpu {
    /// 2D World Position (X, Y)
    pub position: [f32; 2],
    /// Standard Atomic Number (Element ID, 1=H, 6=C, etc.)
    pub element_id: u8,
    /// Chemical state flags (bit 0: selected, bit 1: hovered, bit 2: valence warning)
    pub flags: u8,
    /// Spatial Cluster Index (for GPU Hierarchical Occlusion / Frustum Culling)
    pub cluster_id: u16,
    /// Packed 32-bit RGBA color (sRGB)
    pub packed_color: u32,
}

/// GPU-packed 16-byte representation of a chemical bond.
#[repr(C)]
#[derive(Clone, Copy, Debug, Pod, Zeroable)]
pub struct PackedBondGpu {
    /// Source Atom Index
    pub source_id: u32,
    /// Target Atom Index
    pub target_id: u32,
    /// Bond Type: 1=Single, 2=Double, 3=Triple, 4=Wedge, 5=Hash, 6=Aromatic
    pub bond_type: u8,
    /// Bond flags (bit 0: selected, bit 1: hovered)
    pub flags: u8,
    /// Reserved alignment
    pub _padding: u16,
    /// Packed 32-bit RGBA color
    pub packed_color: u32,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
pub enum BondType {
    Single,
    Double,
    Triple,
    Quadruple,
    Wedge,
    HollowWedge,
    Hash,
    HashParallel,
    HashedLine,
    Dotted,
    Bold,
    Wavy,
    Aromatic,
    Dative,
    DoubleEither,
    BoldDouble,
    DashedDouble,
    DoubleDashed,
    Any,
    SingleOrDouble,
    SingleOrAromatic,
    DoubleOrAromatic,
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
            | BondType::Dotted
            | BondType::Bold
            | BondType::Wavy
            | BondType::Dative
            | BondType::Any
            | BondType::SingleOrDouble
            | BondType::SingleOrAromatic => 1,
            BondType::Double
            | BondType::Aromatic
            | BondType::DoubleEither
            | BondType::BoldDouble
            | BondType::DashedDouble
            | BondType::DoubleDashed
            | BondType::DoubleOrAromatic => 2,
            BondType::Triple => 3,
            BondType::Quadruple => 4,
        }
    }
}

fn default_page_count() -> u16 {
    1
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct CdxmlPage {
    pub id: usize,
    pub bounds: [f32; 4],        // [min_x, min_y, max_x, max_y]
    pub print_margins: [f32; 4], // [top, left, bottom, right]
    pub width: f32,
    pub height: f32,
    #[serde(default = "default_page_count")]
    pub width_pages: u16,
    #[serde(default = "default_page_count")]
    pub height_pages: u16,
    #[serde(default)]
    pub is_poster: bool,
    #[serde(default)]
    pub header_position: Option<f32>,
    #[serde(default)]
    pub footer_position: Option<f32>,
    #[serde(default)]
    pub print_trim_marks: bool,
}

impl Default for CdxmlPage {
    fn default() -> Self {
        Self {
            id: 1,
            bounds: [0.0, 0.0, 540.0, 720.0],
            print_margins: [36.0, 36.0, 36.0, 36.0],
            width: 540.0,
            height: 720.0,
            width_pages: 1,
            height_pages: 1,
            is_poster: false,
            header_position: Some(36.0),
            footer_position: Some(36.0),
            print_trim_marks: false,
        }
    }
}

/// Parses CSS `#rrggbb` or `#rgb` hex strings into normalized `[r, g, b]` floats in `0.0..=1.0`.
pub fn parse_hex_rgb(hex: &str) -> Option<[f32; 3]> {
    let s = hex.trim().trim_start_matches('#');
    if s.len() >= 6 {
        let r = u8::from_str_radix(&s[0..2], 16).ok()? as f32 / 255.0;
        let g = u8::from_str_radix(&s[2..4], 16).ok()? as f32 / 255.0;
        let b = u8::from_str_radix(&s[4..6], 16).ok()? as f32 / 255.0;
        Some([r, g, b])
    } else if s.len() == 3 {
        let r = u8::from_str_radix(&s[0..1].repeat(2), 16).ok()? as f32 / 255.0;
        let g = u8::from_str_radix(&s[1..2].repeat(2), 16).ok()? as f32 / 255.0;
        let b = u8::from_str_radix(&s[2..3].repeat(2), 16).ok()? as f32 / 255.0;
        Some([r, g, b])
    } else {
        None
    }
}

mod opt_rgb_serde {
    use super::parse_hex_rgb;
    use serde::{Deserialize, Deserializer, Serialize, Serializer};

    #[derive(Deserialize)]
    #[serde(untagged)]
    enum RgbInput {
        Arr([f32; 3]),
        Hex(String),
    }

    pub fn serialize<S>(val: &Option<[f32; 3]>, serializer: S) -> Result<S::Ok, S::Error>
    where
        S: Serializer,
    {
        val.serialize(serializer)
    }

    pub fn deserialize<'de, D>(deserializer: D) -> Result<Option<[f32; 3]>, D::Error>
    where
        D: Deserializer<'de>,
    {
        let opt = Option::<RgbInput>::deserialize(deserializer)?;
        Ok(match opt {
            None => None,
            Some(RgbInput::Arr(arr)) => Some(arr),
            Some(RgbInput::Hex(s)) => parse_hex_rgb(&s),
        })
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct Atom {
    pub id: usize,
    pub element: String,
    pub pos: [f32; 2],
    #[serde(default)]
    pub charge: i8,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub explicit_hydrogens: Option<u8>,
    #[serde(default)] pub custom_label: Option<String>,
    #[serde(default)] pub label_bbox: Option<[f32; 4]>, // [min_x, min_y, max_x, max_y]
    #[serde(default)] pub label_pos: Option<[f32; 2]>,
    #[serde(default)] pub formatted_spans: Vec<TextSpan>,
    #[serde(default, with = "opt_rgb_serde")] pub color: Option<[f32; 3]>,
    #[serde(default, with = "opt_rgb_serde")] pub highlight_color: Option<[f32; 3]>,
    #[serde(default)] pub node_type: Option<String>,
    #[serde(default)] pub external_connection_type: Option<String>,
    #[serde(default)] pub label_size: Option<f32>,
    #[serde(default)] pub label_alignment: Option<String>,
    #[serde(default)] pub label_rotation_deg: f32,
    #[serde(default)] pub z: usize,
    #[serde(default = "default_true_bool")] pub visible: bool,
    #[serde(default)] pub has_radical: bool,
    #[serde(default)] pub has_lone_pair: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub partial_charge: Option<String>,
    #[serde(rename = "labelRuns", default, skip_serializing_if = "Option::is_none")] pub label_runs: Option<Vec<TextRun>>,
    #[serde(rename = "externalConnectionNum", default, skip_serializing_if = "Option::is_none")] pub external_connection_num: Option<u8>,
    #[serde(rename = "posZ", alias = "pos_z", default, skip_serializing_if = "Option::is_none")] pub pos_z: Option<f32>,
    #[serde(rename = "showPerspective", alias = "show_perspective", default, skip_serializing_if = "Option::is_none")] pub show_perspective: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub isotope: Option<u16>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub enhanced_stereo: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub stereo_group: Option<u32>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub stereo: Option<String>,
    #[serde(rename = "fontFamily", default, skip_serializing_if = "Option::is_none")] pub font_family: Option<String>,
    #[serde(rename = "fontSize", default, skip_serializing_if = "Option::is_none")] pub font_size: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub substituents: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub free_sites: Option<u8>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub ring_bond_count: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub unsaturation: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub abnormal_valence: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub reaction_change: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub reaction_stereo: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub translation: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub isotopic_abundance: Option<String>,
}

fn default_true_bool() -> bool { true }

impl Atom {
    pub fn new(id: usize, element: impl Into<String>, pos: [f32; 2]) -> Self {
        Self {
            id,
            element: element.into(),
            pos,
            charge: 0,
            explicit_hydrogens: None,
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
            has_radical: false,
            has_lone_pair: false,
            partial_charge: None,
            label_runs: None,
            external_connection_num: None,
            pos_z: None,
            show_perspective: None,
            isotope: None,
            enhanced_stereo: None,
            stereo_group: None,
            stereo: None,
            font_family: None,
            font_size: None,
            substituents: None,
            free_sites: None,
            ring_bond_count: None,
            unsaturation: None,
            abnormal_valence: None,
            reaction_change: None,
            reaction_stereo: None,
            translation: None,
            isotopic_abundance: None,
        }
    }

    /// Returns the 3D position [x, y, z] defaulting z to 0.0 if not set.
    pub fn pos_3d(&self) -> [f32; 3] {
        [self.pos[0], self.pos[1], self.pos_z.unwrap_or(0.0)]
    }

    pub fn element_enum(&self) -> Element {
        Element::from_symbol(&self.element).unwrap_or(Element::C)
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
    #[serde(default, with = "opt_rgb_serde")] pub color: Option<[f32; 3]>,
    #[serde(default, with = "opt_rgb_serde")] pub highlight_color: Option<[f32; 3]>,
    #[serde(default)] pub crossing_bond_ids: Vec<usize>,
    #[serde(rename = "showPerspective", alias = "show_perspective", default, skip_serializing_if = "Option::is_none")] pub show_perspective: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub stereo: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub topology: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub reaction_center: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")] pub position: Option<String>,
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
            show_perspective: None,
            stereo: None,
            topology: None,
            reaction_center: None,
            position: None,
        }
    }

    pub fn contains_atom(&self, atom_id: usize) -> bool {
        self.source == atom_id || self.target == atom_id
    }

    pub fn connects(&self, a: usize, b: usize) -> bool {
        (self.source == a && self.target == b) || (self.source == b && self.target == a)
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

#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct Molecule {
    pub atoms: Vec<Atom>,
    pub bonds: Vec<Bond>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub arrows: Vec<ReactionArrow>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub brackets: Vec<DrawingBracket>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub texts: Vec<TextAnnotation>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub shapes: Vec<DrawingShape>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub embedded_graphics: Vec<EmbeddedGraphic>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub groups: Vec<ElementGroup>,
    #[serde(rename = "boundingBox", default, skip_serializing_if = "Option::is_none")]
    pub bounding_box: Option<[f32; 4]>, // [min_x, min_y, max_x, max_y]
    #[serde(default = "default_next_id")]
    pub next_atom_id: usize,
    #[serde(default = "default_next_id")]
    pub next_bond_id: usize,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub cdxml_settings: Option<crate::cdxml::settings::CdxmlDocumentSettings>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub cdxml_style: Option<ChemicalStyle>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub color_table: Vec<[f32; 3]>,
    #[serde(default, skip_serializing_if = "HashMap::is_empty")]
    pub font_table: HashMap<String, String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub page: Option<CdxmlPage>,
}

fn default_next_id() -> usize { 1 }

impl Molecule {
    pub fn new() -> Self {
        Self {
            atoms: Vec::new(),
            bonds: Vec::new(),
            arrows: Vec::new(),
            brackets: Vec::new(),
            texts: Vec::new(),
            shapes: Vec::new(),
            embedded_graphics: Vec::new(),
            groups: Vec::new(),
            bounding_box: None,
            next_atom_id: 1,
            next_bond_id: 1,
            cdxml_settings: None,
            cdxml_style: None,
            color_table: Vec::new(),
            font_table: HashMap::new(),
            page: None,
        }
    }

    pub fn add_atom(&mut self, element: impl Into<String>, pos: [f32; 2]) -> usize {
        let id = if self.next_atom_id == 0 { 1 } else { self.next_atom_id };
        self.next_atom_id = id + 1;
        self.atoms.push(Atom::new(id, element, pos));
        id
    }

    pub fn add_bond(&mut self, source: usize, target: usize, bond_type: BondType) -> usize {
        let id = if self.next_bond_id == 0 { 1 } else { self.next_bond_id };
        self.next_bond_id = id + 1;
        self.bonds.push(Bond::new(id, source, target, bond_type));
        id
    }

    pub fn find_bond_between(&self, a: usize, b: usize) -> Option<&Bond> {
        self.bonds.iter().find(|bond| bond.connects(a, b))
    }

    pub fn find_bond_between_mut(&mut self, a: usize, b: usize) -> Option<&mut Bond> {
        self.bonds.iter_mut().find(|bond| bond.connects(a, b))
    }

    pub fn add_ring(
        &mut self,
        center: [f32; 2],
        num_vertices: usize,
        is_benzene: bool,
        radius: f32,
    ) -> Vec<usize> {
        let mut atom_ids = Vec::with_capacity(num_vertices);
        let angle_step = std::f32::consts::TAU / (num_vertices as f32);
        let start_angle = if num_vertices == 6 {
            -std::f32::consts::FRAC_PI_2 + angle_step * 0.5
        } else {
            -std::f32::consts::FRAC_PI_2
        };

        for i in 0..num_vertices {
            let angle = start_angle + (i as f32) * angle_step;
            let x = center[0] + radius * angle.cos();
            let y = center[1] + radius * angle.sin();
            let id = self.add_atom(Element::C, [x, y]);
            atom_ids.push(id);
        }

        for i in 0..num_vertices {
            let next_i = (i + 1) % num_vertices;
            let bond_type = if is_benzene {
                if i % 2 == 0 {
                    BondType::Double
                } else {
                    BondType::Single
                }
            } else {
                BondType::Single
            };
            self.add_bond(atom_ids[i], atom_ids[next_i], bond_type);
        }

        atom_ids
    }

    pub fn add_table(&mut self, bounds: [f32; 4], rows: usize, cols: usize, stroke_width: f32) -> usize {
        let id = self.shapes.iter().map(|s| s.id).max().unwrap_or(0) + 1;
        let min_x = bounds[0].min(bounds[2]);
        let max_x = bounds[0].max(bounds[2]);
        let min_y = bounds[1].min(bounds[3]);
        let max_y = bounds[1].max(bounds[3]);
        self.shapes.push(DrawingShape {
            id,
            shape_type: "table".to_string(),
            start_pos: [min_x, min_y],
            end_pos: [max_x, max_y],
            stroke_color: Some("#000000".to_string()),
            fill_color: None,
            line_width: Some(stroke_width),
            line_style: Some("solid".to_string()),
            svg_path: None,
            z_order: None,
            corner_radius: None,
            fill_type: None,
            rows: Some(rows.max(1)),
            cols: Some(cols.max(1)),
        });
        id
    }

    pub fn find_atom_at(&self, pos: [f32; 2], radius: f32) -> Option<usize> {
        let r_sq = radius * radius;
        self.atoms.iter().find_map(|atom| {
            let dx = atom.pos[0] - pos[0];
            let dy = atom.pos[1] - pos[1];
            if dx * dx + dy * dy <= r_sq {
                Some(atom.id)
            } else {
                None
            }
        })
    }

    pub fn find_bond_at(&self, pos: [f32; 2], threshold: f32) -> Option<usize> {
        for bond in &self.bonds {
            let a = match self.get_atom(bond.source) {
                Some(a) => a,
                None => continue,
            };
            let b = match self.get_atom(bond.target) {
                Some(b) => b,
                None => continue,
            };

            let dist = crate::selection::geometry::dist_to_segment(pos, a.pos, b.pos);
            if dist <= threshold {
                return Some(bond.id);
            }
        }
        None
    }

    pub fn pack_gpu_atoms(&self) -> Vec<PackedAtomGpu> {
        self.atoms
            .iter()
            .map(|a| {
                let elem_id = a.element_enum().atomic_number();
                let (r, g, b) = a.element_enum().cpk_color();
                let color = ((r as u32) << 24) | ((g as u32) << 16) | ((b as u32) << 8) | 0xFF;
                PackedAtomGpu {
                    position: a.pos,
                    element_id: elem_id,
                    flags: if a.charge != 0 { 4 } else { 0 },
                    cluster_id: 0,
                    packed_color: color,
                }
            })
            .collect()
    }

    pub fn pack_gpu_bonds(&self) -> Vec<PackedBondGpu> {
        self.bonds
            .iter()
            .map(|b| {
                let b_type = match b.bond_type {
                    BondType::Single => 1,
                    BondType::Double
                    | BondType::DoubleEither
                    | BondType::BoldDouble
                    | BondType::DashedDouble
                    | BondType::DoubleDashed
                    | BondType::DoubleOrAromatic => 2,
                    BondType::Triple | BondType::Quadruple => 3,
                    BondType::Wedge => 4,
                    BondType::Hash | BondType::HashParallel | BondType::HashedLine | BondType::Dotted => 5,
                    BondType::Aromatic => 6,
                    BondType::Bold
                    | BondType::Wavy
                    | BondType::Dative
                    | BondType::Any
                    | BondType::SingleOrDouble
                    | BondType::SingleOrAromatic => 1,
                    BondType::HollowWedge => 4,
                };
                PackedBondGpu {
                    source_id: b.source as u32,
                    target_id: b.target as u32,
                    bond_type: b_type,
                    flags: 0,
                    _padding: 0,
                    packed_color: 0x1E293BFF,
                }
            })
            .collect()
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

    pub fn get_bond(&self, id: usize) -> Option<&Bond> {
        if id > 0 && id <= self.bonds.len() && self.bonds[id - 1].id == id {
            return Some(&self.bonds[id - 1]);
        }
        self.bonds.iter().find(|b| b.id == id)
    }

    pub fn get_bond_mut(&mut self, id: usize) -> Option<&mut Bond> {
        if id > 0 && id <= self.bonds.len() && self.bonds[id - 1].id == id {
            return Some(&mut self.bonds[id - 1]);
        }
        self.bonds.iter_mut().find(|b| b.id == id)
    }

    pub fn find_atom(&self, id: usize) -> Option<&Atom> { self.get_atom(id) }
    pub fn find_atom_mut(&mut self, id: usize) -> Option<&mut Atom> { self.get_atom_mut(id) }

    /// Flip stereochemical direction of a bond (swaps source and target endpoints)
    pub fn flip_bond(&mut self, id: usize) -> bool {
        if let Some(b) = self.get_bond_mut(id) {
            std::mem::swap(&mut b.source, &mut b.target);
            true
        } else {
            false
        }
    }

    pub fn delete_selected(&mut self, atom_ids: &[usize], bond_ids: &[usize]) {
        self.atoms.retain(|a| !atom_ids.contains(&a.id));
        self.bonds.retain(|b| {
            !bond_ids.contains(&b.id)
                && !atom_ids.contains(&b.source)
                && !atom_ids.contains(&b.target)
        });
    }

    pub fn merge_subgraph(&mut self, other: &Molecule, offset: [f32; 2]) -> (Vec<usize>, Vec<usize>) {
        let mut new_atoms = Vec::with_capacity(other.atoms.len());
        let mut new_bonds = Vec::with_capacity(other.bonds.len());
        let mut id_map = HashMap::new();

        for atom in &other.atoms {
            let pos = [atom.pos[0] + offset[0], atom.pos[1] + offset[1]];
            let new_id = self.add_atom(atom.element.clone(), pos);
            if let Some(new_atom) = self.get_atom_mut(new_id) {
                new_atom.charge = atom.charge;
                new_atom.explicit_hydrogens = atom.explicit_hydrogens;
                new_atom.custom_label = atom.custom_label.clone();
                new_atom.color = atom.color.clone();
            }
            id_map.insert(atom.id, new_id);
            new_atoms.push(new_id);
        }

        for bond in &other.bonds {
            if let (Some(&new_src), Some(&new_tgt)) = (id_map.get(&bond.source), id_map.get(&bond.target)) {
                let new_b_id = self.add_bond(new_src, new_tgt, bond.bond_type);
                if let Some(new_b) = self.get_bond_mut(new_b_id) {
                    new_b.color = bond.color.clone();
                    new_b.double_position = bond.double_position.clone();
                }
                new_bonds.push(new_b_id);
            }
        }

        (new_atoms, new_bonds)
    }

    pub fn remove_atom(&mut self, id: usize) {
        self.atoms.retain(|a| a.id != id);
        self.bonds.retain(|b| !b.contains_atom(id));
    }

    pub fn remove_bond(&mut self, id: usize) {
        self.bonds.retain(|b| b.id != id);
    }

    pub fn restore_atom(&mut self, atom: Atom) {
        if atom.id >= self.next_atom_id {
            self.next_atom_id = atom.id + 1;
        }
        self.atoms.push(atom);
    }

    pub fn restore_bond(&mut self, bond: Bond) {
        if bond.id >= self.next_bond_id {
            self.next_bond_id = bond.id + 1;
        }
        self.bonds.push(bond);
    }

    pub fn clear(&mut self) {
        self.atoms.clear();
        self.bonds.clear();
        self.arrows.clear();
        self.brackets.clear();
        self.texts.clear();
        self.shapes.clear();
        self.embedded_graphics.clear();
        self.groups.clear();
        self.bounding_box = None;
        self.next_atom_id = 1;
        self.next_bond_id = 1;
    }

    pub fn bounds(&self) -> Option<[f32; 4]> {
        if self.atoms.is_empty()
            && self.shapes.is_empty()
            && self.texts.is_empty()
            && self.arrows.is_empty()
            && self.brackets.is_empty()
        {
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
        for shape in &self.shapes {
            min_x = min_x.min(shape.start_pos[0].min(shape.end_pos[0]));
            max_x = max_x.max(shape.start_pos[0].max(shape.end_pos[0]));
            min_y = min_y.min(shape.start_pos[1].min(shape.end_pos[1]));
            max_y = max_y.max(shape.start_pos[1].max(shape.end_pos[1]));
        }
        for arrow in &self.arrows {
            min_x = min_x.min(arrow.start_pos[0].min(arrow.end_pos[0]));
            max_x = max_x.max(arrow.start_pos[0].max(arrow.end_pos[0]));
            min_y = min_y.min(arrow.start_pos[1].min(arrow.end_pos[1]));
            max_y = max_y.max(arrow.start_pos[1].max(arrow.end_pos[1]));
        }
        for bracket in &self.brackets {
            min_x = min_x.min(bracket.start_pos[0].min(bracket.end_pos[0]));
            max_x = max_x.max(bracket.start_pos[0].max(bracket.end_pos[0]));
            min_y = min_y.min(bracket.start_pos[1].min(bracket.end_pos[1]));
            max_y = max_y.max(bracket.start_pos[1].max(bracket.end_pos[1]));
        }
        for text in &self.texts {
            if let Some(bb) = text.bounding_box {
                min_x = min_x.min(bb[0].min(bb[2]));
                max_x = max_x.max(bb[0].max(bb[2]));
                min_y = min_y.min(bb[1].min(bb[3]));
                max_y = max_y.max(bb[1].max(bb[3]));
            } else {
                min_x = min_x.min(text.pos[0]);
                max_x = max_x.max(text.pos[0] + 40.0);
                min_y = min_y.min(text.pos[1]);
                max_y = max_y.max(text.pos[1] + 15.0);
            }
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

    pub fn compute_valence_map(&self) -> HashMap<usize, u8> {
        let mut map = HashMap::new();
        for b in &self.bonds {
            let order = b.bond_type.order();
            *map.entry(b.source).or_insert(0) += order;
            *map.entry(b.target).or_insert(0) += order;
        }
        map
    }

    pub fn atom_valence_used(&self, atom_id: usize) -> u8 {
        self.bonds
            .iter()
            .filter(|b| b.contains_atom(atom_id))
            .map(|b| b.bond_type.order())
            .sum()
    }

    pub fn implicit_hydrogens_cached(&self, atom: &Atom, used_valence: u8) -> u8 {
        if let Some(explicit) = atom.explicit_hydrogens {
            return explicit;
        }
        let elem = atom.element_enum();
        if elem == Element::H {
            return 0;
        }
        let std_val = elem.standard_valence();
        std_val.saturating_sub(used_valence)
    }

    pub fn implicit_hydrogens(&self, atom: &Atom) -> u8 {
        self.implicit_hydrogens_cached(atom, self.atom_valence_used(atom.id))
    }

    pub fn is_valence_exceeded_cached(&self, atom: &Atom, used_valence: u8) -> bool {
        used_valence > atom.element_enum().standard_valence()
    }

    pub fn is_valence_exceeded(&self, atom_id: usize) -> bool {
        if let Some(atom) = self.get_atom(atom_id) {
            let used = self.atom_valence_used(atom_id);
            self.is_valence_exceeded_cached(atom, used)
        } else {
            false
        }
    }

    pub fn compute_formula(&self) -> String {
        if self.atoms.is_empty() {
            return "Empty".to_string();
        }

        let valence_map = self.compute_valence_map();
        let mut counts: std::collections::BTreeMap<&'static str, usize> = std::collections::BTreeMap::new();
        let mut total_implicit_h = 0;

        for atom in &self.atoms {
            *counts.entry(atom.element_enum().symbol()).or_insert(0) += 1;
            let used = valence_map.get(&atom.id).copied().unwrap_or(0);
            total_implicit_h += self.implicit_hydrogens_cached(atom, used) as usize;
        }

        if total_implicit_h > 0 {
            *counts.entry("H").or_insert(0) += total_implicit_h;
        }

        let mut result = String::new();
        if let Some(&c_count) = counts.get("C") {
            result.push('C');
            if c_count > 1 {
                result.push_str(&c_count.to_string());
            }
            if let Some(&h_count) = counts.get("H") {
                result.push('H');
                if h_count > 1 {
                    result.push_str(&h_count.to_string());
                }
            }
        } else if let Some(&h_count) = counts.get("H") {
            result.push('H');
            if h_count > 1 {
                result.push_str(&h_count.to_string());
            }
        }

        for (&sym, &count) in &counts {
            if sym == "C" || (sym == "H" && counts.contains_key("C")) {
                continue;
            }
            if sym == "H" && !counts.contains_key("C") {
                continue;
            }
            result.push_str(sym);
            if count > 1 {
                result.push_str(&count.to_string());
            }
        }

        result
    }

    pub fn compute_molecular_weight(&self) -> f64 {
        let valence_map = self.compute_valence_map();
        let mut mw = 0.0;
        let h_weight = Element::H.atomic_weight();
        for atom in &self.atoms {
            mw += atom.element_enum().atomic_weight();
            let used = valence_map.get(&atom.id).copied().unwrap_or(0);
            let h_count = self.implicit_hydrogens_cached(atom, used);
            mw += (h_count as f64) * h_weight;
        }
        mw
    }

    pub fn compute_monoisotopic_mass(&self) -> f64 {
        let valence_map = self.compute_valence_map();
        let mut mass = 0.0;
        let h_mass = Element::H.monoisotopic_mass();
        for atom in &self.atoms {
            mass += atom.element_enum().monoisotopic_mass();
            let used = valence_map.get(&atom.id).copied().unwrap_or(0);
            let h_count = self.implicit_hydrogens_cached(atom, used);
            mass += (h_count as f64) * h_mass;
        }
        mass
    }

    pub fn extract_subgraph(&self, atom_ids: &[usize], bond_ids: &[usize]) -> Molecule {
        let atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let bond_set: HashSet<usize> = bond_ids.iter().copied().collect();

        let mut sub = Molecule::new();
        for a in &self.atoms {
            if atom_set.contains(&a.id) {
                sub.atoms.push(a.clone());
            }
        }
        for b in &self.bonds {
            if bond_set.contains(&b.id) || (atom_set.contains(&b.source) && atom_set.contains(&b.target)) {
                sub.bonds.push(b.clone());
            }
        }
        sub
    }

    pub fn extract_fragment_with_attachment(&self, atom_ids: &[usize]) -> (Molecule, Option<usize>) {
        let atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let mut sub = Molecule::new();
        for a in &self.atoms {
            if atom_set.contains(&a.id) {
                sub.atoms.push(a.clone());
            }
        }
        for b in &self.bonds {
            if atom_set.contains(&b.source) && atom_set.contains(&b.target) {
                sub.bonds.push(b.clone());
            }
        }
        let mut attach_id = None;
        for b in &self.bonds {
            let s_in = atom_set.contains(&b.source);
            let t_in = atom_set.contains(&b.target);
            if s_in && !t_in {
                attach_id = Some(b.source);
                break;
            } else if !s_in && t_in {
                attach_id = Some(b.target);
                break;
            }
        }
        (sub, attach_id)
    }

    /// ChemDraw structure auto-expansion:
    /// Finds the entire connected chemical component (all reachable atoms & bonds) starting from an atom or bond.
    pub fn get_connected_fragment(
        &self,
        start_atom: Option<usize>,
        start_bond: Option<usize>,
    ) -> (Vec<usize>, Vec<usize>) {
        let mut adj: HashMap<usize, HashSet<usize>> = HashMap::new();
        let mut atom_bonds: HashMap<usize, HashSet<usize>> = HashMap::new();

        for a in &self.atoms {
            adj.insert(a.id, HashSet::new());
            atom_bonds.insert(a.id, HashSet::new());
        }

        for b in &self.bonds {
            adj.entry(b.source).or_default().insert(b.target);
            adj.entry(b.target).or_default().insert(b.source);
            atom_bonds.entry(b.source).or_default().insert(b.id);
            atom_bonds.entry(b.target).or_default().insert(b.id);
        }

        let mut visited_atoms: HashSet<usize> = HashSet::new();
        let mut visited_bonds: HashSet<usize> = HashSet::new();
        let mut queue: VecDeque<usize> = VecDeque::new();

        if let Some(aid) = start_atom {
            if adj.contains_key(&aid) {
                visited_atoms.insert(aid);
                queue.push_back(aid);
            }
        } else if let Some(bid) = start_bond {
            if let Some(b) = self.bonds.iter().find(|x| x.id == bid) {
                visited_bonds.insert(b.id);
                visited_atoms.insert(b.source);
                visited_atoms.insert(b.target);
                queue.push_back(b.source);
                queue.push_back(b.target);
            }
        }

        while let Some(cur) = queue.pop_front() {
            if let Some(b_set) = atom_bonds.get(&cur) {
                for &bid in b_set {
                    visited_bonds.insert(bid);
                }
            }
            if let Some(nbrs) = adj.get(&cur) {
                for &n in nbrs {
                    if visited_atoms.insert(n) {
                        queue.push_back(n);
                    }
                }
            }
        }

        (
            visited_atoms.into_iter().collect(),
            visited_bonds.into_iter().collect(),
        )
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
    pub font_table: HashMap<String, String>,
    #[serde(default)]
    pub settings: Option<crate::cdxml::settings::CdxmlDocumentSettings>,
    #[serde(default, skip_serializing)]
    pub raw_xml: Option<String>,
}

fn resolve_color_hex(color_idx: Option<usize>, color_table: &[[f32; 3]]) -> Option<String> {
    let rgb = crate::cdxml::tags::tag_color::resolve_cdxml_color(color_idx, color_table)?;
    let r = (rgb[0].clamp(0.0, 1.0) * 255.0).round() as u8;
    let g = (rgb[1].clamp(0.0, 1.0) * 255.0).round() as u8;
    let b = (rgb[2].clamp(0.0, 1.0) * 255.0).round() as u8;
    Some(format!("#{:02x}{:02x}{:02x}", r, g, b))
}

fn resolve_fill_color_rgba(fill_color_idx: Option<usize>, color_table: &[[f32; 3]], alpha: f32) -> Option<String> {
    let rgb = crate::cdxml::tags::tag_color::resolve_cdxml_color(fill_color_idx, color_table)?;
    let r = (rgb[0].clamp(0.0, 1.0) * 255.0).round() as u8;
    let g = (rgb[1].clamp(0.0, 1.0) * 255.0).round() as u8;
    let b = (rgb[2].clamp(0.0, 1.0) * 255.0).round() as u8;
    Some(format!("rgba({}, {}, {}, {:.2})", r, g, b, alpha))
}

impl CdxmlDocument {
    pub fn new() -> Self {
        Self::default()
    }

    /// Construct a clean, empty CAD document canvas with standard page bounds and styling
    pub fn new_blank() -> Self {
        Self {
            page: CdxmlPage::default(),
            style: ChemicalStyle::default(),
            molecules: Vec::new(),
            graphics: Vec::new(),
            graphic_zs: Vec::new(),
            text_boxes: Vec::new(),
            color_table: Vec::new(),
            font_table: std::collections::HashMap::new(),
            settings: Some(crate::cdxml::settings::CdxmlDocumentSettings::default()),
            raw_xml: None,
        }
    }

    pub fn merged_molecule(&self) -> Molecule {
        let mut merged = if self.molecules.is_empty() {
            Molecule::new()
        } else {
            let mut m = self.molecules[0].clone();
            let mut used_atom_ids: std::collections::HashSet<usize> =
                m.atoms.iter().map(|a| a.id).collect();
            let mut max_atom_id = m.atoms.iter().map(|a| a.id).max().unwrap_or(0);
            let mut used_bond_ids: std::collections::HashSet<usize> =
                m.bonds.iter().map(|b| b.id).collect();
            let mut max_bond_id = m.bonds.iter().map(|b| b.id).max().unwrap_or(0);
            for other in &self.molecules[1..] {
                let mut id_map = std::collections::HashMap::new();
                for a in &other.atoms {
                    let new_id = if a.id > 0 && !used_atom_ids.contains(&a.id) {
                        a.id
                    } else {
                        max_atom_id + 1
                    };
                    used_atom_ids.insert(new_id);
                    max_atom_id = max_atom_id.max(new_id);
                    id_map.insert(a.id, new_id);
                    let mut copy = a.clone();
                    copy.id = new_id;
                    m.atoms.push(copy);
                }
                for b in &other.bonds {
                    let mut copy = b.clone();
                    let new_bid = if b.id > 0 && !used_bond_ids.contains(&b.id) {
                        b.id
                    } else {
                        max_bond_id + 1
                    };
                    used_bond_ids.insert(new_bid);
                    max_bond_id = max_bond_id.max(new_bid);
                    copy.id = new_bid;
                    if let Some(&src) = id_map.get(&b.source) {
                        copy.source = src;
                    }
                    if let Some(&tgt) = id_map.get(&b.target) {
                        copy.target = tgt;
                    }
                    m.bonds.push(copy);
                }
            }
            m.next_atom_id = max_atom_id + 1;
            m.next_bond_id = max_bond_id + 1;
            m
        };

        for g in &self.graphics {
            match g {
                GraphicEntity::Arrow { id, start, end, arrow_type, stroke_width, center, dashed, color_idx, .. } => {
                    let at_str = if center.is_some() {
                        match arrow_type {
                            ArrowType::HalfLeft | ArrowType::HalfRight => "curved_half",
                            _ => "curved",
                        }
                    } else {
                        match arrow_type {
                            ArrowType::Resonance => "resonance",
                            ArrowType::Equilibrium => "equilibrium",
                            ArrowType::Retrosynthetic => "retrosynthetic",
                            _ => "reaction",
                        }
                    };
                    merged.arrows.push(ReactionArrow {
                        id: *id,
                        start_pos: *start,
                        end_pos: *end,
                        arrow_type: at_str.to_string(),
                        stroke_style: if *dashed { Some("dashed".to_string()) } else { Some("solid".to_string()) },
                        arrowhead_start: None,
                        arrowhead_end: None,
                        fill_style: None,
                        color: resolve_color_hex(*color_idx, &self.color_table),
                        line_width: Some(*stroke_width),
                        head_size: None,
                        head_center_size: None,
                        head_width: None,
                    });
                }
                GraphicEntity::Bracket { id, bounds, bracket_type, color_idx, .. } => {
                    let bt_str = match bracket_type {
                        BracketType::Round => "curve",
                        BracketType::Curly => "curly",
                        _ => "square",
                    };
                    merged.brackets.push(DrawingBracket {
                        id: *id,
                        start_pos: [bounds[0], bounds[1]],
                        end_pos: [bounds[2], bounds[3]],
                        bracket_type: bt_str.to_string(),
                        subscript: None,
                        usage: None,
                        repeat_pattern: None,
                        flip_type: None,
                        color: resolve_color_hex(*color_idx, &self.color_table),
                    });
                }
                GraphicEntity::TextBox { id, pos, spans, bounding_box, justification, rotation_deg, .. } => {
                    let text = spans.iter().map(|s| s.text.as_str()).collect::<Vec<_>>().join("");
                    let runs = spans.iter().map(|s| TextRun {
                        text: s.text.clone(),
                        font_family: s.font_family.clone(),
                        font_size: Some(s.font_size),
                        bold: Some(s.is_bold),
                        italic: Some(s.is_italic),
                        subscript: Some(s.is_subscript),
                        superscript: Some(s.is_superscript),
                        color: resolve_color_hex(s.color_idx, &self.color_table),
                    }).collect();
                    merged.texts.push(TextAnnotation {
                        id: *id,
                        pos: *pos,
                        text,
                        format: None,
                        font_family: spans.first().and_then(|s| s.font_family.clone()),
                        font_size: spans.first().map(|s| s.font_size),
                        bold: spans.first().map(|s| s.is_bold),
                        italic: spans.first().map(|s| s.is_italic),
                        color: spans.first().and_then(|s| resolve_color_hex(s.color_idx, &self.color_table)),
                        alignment: justification.clone().map(|j| j.to_lowercase()),
                        bounding_box: *bounding_box,
                        rotation_angle: Some(*rotation_deg),
                        runs: Some(runs),
                    });
                }
                GraphicEntity::Line { id, start, end, stroke_width, dashed, color_idx, .. } => {
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "line".to_string(),
                        start_pos: *start,
                        end_pos: *end,
                        stroke_color: resolve_color_hex(*color_idx, &self.color_table),
                        fill_color: None,
                        line_width: Some(*stroke_width),
                        line_style: if *dashed { Some("dashed".to_string()) } else { Some("solid".to_string()) },
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: None,
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Rectangle { id, bounds, stroke_width, filled, dashed, corner_radius, color_idx, fill_color_idx, .. } => {
                    let min_x = bounds[0].min(bounds[2]);
                    let max_x = bounds[0].max(bounds[2]);
                    let min_y = bounds[1].min(bounds[3]);
                    let max_y = bounds[1].max(bounds[3]);
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_fill_color_rgba(fill_color_idx.or(*color_idx), &self.color_table, 0.15)
                            .or(Some("rgba(0,0,0,0.05)".to_string()))
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "rectangle".to_string(),
                        start_pos: [min_x, min_y],
                        end_pos: [max_x, max_y],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: if *dashed { Some("dashed".to_string()) } else { Some("solid".to_string()) },
                        svg_path: None,
                        z_order: None,
                        corner_radius: *corner_radius,
                        fill_type: if *filled { Some("solid".to_string()) } else { None },
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Circle { id, center, radius, stroke_width, filled, dashed, color_idx, fill_color_idx, .. } => {
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_fill_color_rgba(fill_color_idx.or(*color_idx), &self.color_table, 0.15)
                            .or(Some("rgba(0,0,0,0.05)".to_string()))
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "oval".to_string(),
                        start_pos: [center[0] - radius, center[1] - radius],
                        end_pos: [center[0] + radius, center[1] + radius],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: if *dashed { Some("dashed".to_string()) } else { Some("solid".to_string()) },
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: if *filled { Some("solid".to_string()) } else { None },
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Oval { id, center, radius_x, radius_y, stroke_width, filled, dashed, color_idx, fill_color_idx, .. } => {
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_fill_color_rgba(fill_color_idx.or(*color_idx), &self.color_table, 0.15)
                            .or(Some("rgba(0,0,0,0.05)".to_string()))
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "oval".to_string(),
                        start_pos: [center[0] - radius_x, center[1] - radius_y],
                        end_pos: [center[0] + radius_x, center[1] + radius_y],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: if *dashed { Some("dashed".to_string()) } else { Some("solid".to_string()) },
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: if *filled { Some("solid".to_string()) } else { None },
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Polygon { id, points, stroke_width, filled, color_idx, .. } => {
                    if points.len() >= 2 {
                        let mut min_x = f32::INFINITY;
                        let mut max_x = f32::NEG_INFINITY;
                        let mut min_y = f32::INFINITY;
                        let mut max_y = f32::NEG_INFINITY;
                        for p in points {
                            min_x = min_x.min(p[0]);
                            max_x = max_x.max(p[0]);
                            min_y = min_y.min(p[1]);
                            max_y = max_y.max(p[1]);
                        }
                        let mut path_str = String::new();
                        for (i, p) in points.iter().enumerate() {
                            let rel_x = p[0] - min_x;
                            let rel_y = p[1] - min_y;
                            if i == 0 {
                                path_str.push_str(&format!("M {:.2} {:.2}", rel_x, rel_y));
                            } else {
                                path_str.push_str(&format!(" L {:.2} {:.2}", rel_x, rel_y));
                            }
                        }
                        path_str.push_str(" Z");
                        let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                        let fill_color = if *filled {
                            resolve_fill_color_rgba(*color_idx, &self.color_table, 0.15)
                                .or(Some("rgba(0,0,0,0.08)".to_string()))
                        } else {
                            None
                        };
                        merged.shapes.push(DrawingShape {
                            id: *id,
                            shape_type: "path".to_string(),
                            start_pos: [min_x, min_y],
                            end_pos: [max_x, max_y],
                            stroke_color,
                            fill_color,
                            line_width: Some(*stroke_width),
                            line_style: Some("solid".to_string()),
                            svg_path: Some(path_str),
                            z_order: None,
                            corner_radius: None,
                            fill_type: if *filled { Some("solid".to_string()) } else { None },
                            rows: None,
                            cols: None,
                        });
                    }
                }
                GraphicEntity::Curve { id, points, stroke_width, filled, closed, dashed, color_idx, fill_color_idx, .. } => {
                    if points.len() >= 2 {
                        let mut min_x = f32::INFINITY;
                        let mut max_x = f32::NEG_INFINITY;
                        let mut min_y = f32::INFINITY;
                        let mut max_y = f32::NEG_INFINITY;
                        for p in points {
                            min_x = min_x.min(p[0]);
                            max_x = max_x.max(p[0]);
                            min_y = min_y.min(p[1]);
                            max_y = max_y.max(p[1]);
                        }
                        let mut path_str = String::new();
                        for (i, p) in points.iter().enumerate() {
                            let rel_x = p[0] - min_x;
                            let rel_y = p[1] - min_y;
                            if i == 0 {
                                path_str.push_str(&format!("M {:.2} {:.2}", rel_x, rel_y));
                            } else {
                                path_str.push_str(&format!(" L {:.2} {:.2}", rel_x, rel_y));
                            }
                        }
                        if *closed {
                            path_str.push_str(" Z");
                        }
                        let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                        let fill_color = if *filled {
                            resolve_fill_color_rgba(fill_color_idx.or(*color_idx), &self.color_table, 0.15)
                                .or(Some("rgba(0,0,0,0.08)".to_string()))
                        } else {
                            None
                        };
                        merged.shapes.push(DrawingShape {
                            id: *id,
                            shape_type: "path".to_string(),
                            start_pos: [min_x, min_y],
                            end_pos: [max_x, max_y],
                            stroke_color,
                            fill_color,
                            line_width: Some(*stroke_width),
                            line_style: if *dashed { Some("dashed".to_string()) } else { Some("solid".to_string()) },
                            svg_path: Some(path_str),
                            z_order: None,
                            corner_radius: None,
                            fill_type: if *filled { Some("solid".to_string()) } else { None },
                            rows: None,
                            cols: None,
                        });
                    }
                }
                GraphicEntity::Arc { id, center, radius, start_angle, end_angle, stroke_width, color_idx, .. } => {
                    let min_x = center[0] - radius;
                    let max_x = center[0] + radius;
                    let min_y = center[1] - radius;
                    let max_y = center[1] + radius;
                    let steps = 36usize;
                    let sweep = end_angle - start_angle;
                    let mut path_str = String::new();
                    for i in 0..=steps {
                        let th = start_angle + sweep * (i as f32 / steps as f32);
                        let pt_x = center[0] + radius * th.cos() - min_x;
                        let pt_y = center[1] + radius * th.sin() - min_y;
                        if i == 0 {
                            path_str.push_str(&format!("M {:.2} {:.2}", pt_x, pt_y));
                        } else {
                            path_str.push_str(&format!(" L {:.2} {:.2}", pt_x, pt_y));
                        }
                    }
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "path".to_string(),
                        start_pos: [min_x, min_y],
                        end_pos: [max_x, max_y],
                        stroke_color,
                        fill_color: None,
                        line_width: Some(*stroke_width),
                        line_style: Some("solid".to_string()),
                        svg_path: Some(path_str),
                        z_order: None,
                        corner_radius: None,
                        fill_type: None,
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Table { id, bounds, rows, cols, stroke_width, color_idx } => {
                    let min_x = bounds[0].min(bounds[2]);
                    let max_x = bounds[0].max(bounds[2]);
                    let min_y = bounds[1].min(bounds[3]);
                    let max_y = bounds[1].max(bounds[3]);
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "table".to_string(),
                        start_pos: [min_x, min_y],
                        end_pos: [max_x, max_y],
                        stroke_color,
                        fill_color: None,
                        line_width: Some(*stroke_width),
                        line_style: Some("solid".to_string()),
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: None,
                        rows: Some(*rows),
                        cols: Some(*cols),
                    });
                }
                GraphicEntity::Path { id, d, bounds, stroke_width, color_idx, fill_color_idx, filled, .. } => {
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_color_hex(fill_color_idx.or(*color_idx), &self.color_table)
                            .or(Some("#000000".to_string()))
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "path".to_string(),
                        start_pos: [bounds[0], bounds[1]],
                        end_pos: [bounds[2], bounds[3]],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: Some("solid".to_string()),
                        svg_path: Some(d.clone()),
                        z_order: None,
                        corner_radius: None,
                        fill_type: if *filled { Some("solid".to_string()) } else { None },
                        rows: None,
                        cols: None,
                    });
                }
                GraphicEntity::Lobe { id, base, tip, stroke_width, filled, color_idx, .. } => {
                    let dx = tip[0] - base[0];
                    let dy = tip[1] - base[1];
                    let len = (dx * dx + dy * dy).sqrt().max(1.0);
                    let half_w = len * 0.35;
                    let min_x = base[0].min(tip[0]) - half_w;
                    let max_x = base[0].max(tip[0]) + half_w;
                    let min_y = base[1].min(tip[1]) - half_w;
                    let max_y = base[1].max(tip[1]) + half_w;
                    let stroke_color = resolve_color_hex(*color_idx, &self.color_table);
                    let fill_color = if *filled {
                        resolve_fill_color_rgba(*color_idx, &self.color_table, 0.15)
                    } else {
                        None
                    };
                    merged.shapes.push(DrawingShape {
                        id: *id,
                        shape_type: "oval".to_string(),
                        start_pos: [min_x, min_y],
                        end_pos: [max_x, max_y],
                        stroke_color,
                        fill_color,
                        line_width: Some(*stroke_width),
                        line_style: Some("solid".to_string()),
                        svg_path: None,
                        z_order: None,
                        corner_radius: None,
                        fill_type: if *filled { Some("solid".to_string()) } else { None },
                        rows: None,
                        cols: None,
                    });
                }
                _ => {}
            }
        }

        for tb in &self.text_boxes {
            if let GraphicEntity::TextBox { id, pos, spans, bounding_box, justification, rotation_deg, .. } = tb {
                let text = spans.iter().map(|s| s.text.as_str()).collect::<Vec<_>>().join("");
                let runs = spans.iter().map(|s| TextRun {
                    text: s.text.clone(),
                    font_family: s.font_family.clone(),
                    font_size: Some(s.font_size),
                    bold: Some(s.is_bold),
                    italic: Some(s.is_italic),
                    subscript: Some(s.is_subscript),
                    superscript: Some(s.is_superscript),
                    color: resolve_color_hex(s.color_idx, &self.color_table),
                }).collect();
                merged.texts.push(TextAnnotation {
                    id: *id,
                    pos: *pos,
                    text,
                    format: None,
                    font_family: spans.first().and_then(|s| s.font_family.clone()),
                    font_size: spans.first().map(|s| s.font_size),
                    bold: spans.first().map(|s| s.is_bold),
                    italic: spans.first().map(|s| s.is_italic),
                    color: spans.first().and_then(|s| resolve_color_hex(s.color_idx, &self.color_table)),
                    alignment: justification.clone().map(|j| j.to_lowercase()),
                    bounding_box: *bounding_box,
                    rotation_angle: Some(*rotation_deg),
                    runs: Some(runs),
                });
            }
        }

        merged.cdxml_settings = self.settings.clone();
        merged.cdxml_style = Some(self.style.clone());
        merged.color_table = self.color_table.clone();
        merged.font_table = self.font_table.clone();
        merged.page = Some(self.page.clone());

        if merged.bounding_box.is_none() {
            merged.bounding_box = self.settings.as_ref().and_then(|s| s.bounding_box);
        }
        merged
    }

    /// Ensures all `Molecule` fragments in `self.molecules` have disjoint, positive atom and bond IDs
    /// matching `merged_molecule()` 1:1 so per-fragment scene edits never alias across fragments.
    pub fn ensure_unique_fragment_ids(&mut self) {
        if self.molecules.len() <= 1 {
            return;
        }
        let mut used_atom_ids: std::collections::HashSet<usize> = std::collections::HashSet::new();
        let mut used_bond_ids: std::collections::HashSet<usize> = std::collections::HashSet::new();
        let mut max_atom_id = 0usize;
        let mut max_bond_id = 0usize;

        for m in &self.molecules {
            for a in &m.atoms {
                max_atom_id = max_atom_id.max(a.id);
            }
            for b in &m.bonds {
                max_bond_id = max_bond_id.max(b.id);
            }
        }

        for m in &mut self.molecules {
            let mut id_map = std::collections::HashMap::new();
            for a in &mut m.atoms {
                let new_id = if a.id > 0 && !used_atom_ids.contains(&a.id) {
                    a.id
                } else {
                    max_atom_id += 1;
                    max_atom_id
                };
                used_atom_ids.insert(new_id);
                id_map.insert(a.id, new_id);
                a.id = new_id;
            }
            for b in &mut m.bonds {
                let new_bid = if b.id > 0 && !used_bond_ids.contains(&b.id) {
                    b.id
                } else {
                    max_bond_id += 1;
                    max_bond_id
                };
                used_bond_ids.insert(new_bid);
                b.id = new_bid;
                if let Some(&src) = id_map.get(&b.source) {
                    b.source = src;
                }
                if let Some(&tgt) = id_map.get(&b.target) {
                    b.target = tgt;
                }
            }
            m.next_atom_id = max_atom_id + 1;
            m.next_bond_id = max_bond_id + 1;
        }
    }

    /// Returns the maximum entity ID across page, molecules (atoms, bonds, groups, annotations),
    /// graphics, and text boxes so newly created entities never collide with existing IDs.
    pub fn max_entity_id(&self) -> usize {
        use crate::selection::Selectable;
        let mut max_id = self.page.id;
        for m in &self.molecules {
            for a in &m.atoms {
                max_id = max_id.max(a.id);
            }
            for b in &m.bonds {
                max_id = max_id.max(b.id);
            }
            for g in &m.groups {
                max_id = max_id.max(g.id);
            }
            for ar in &m.arrows {
                max_id = max_id.max(ar.id);
            }
            for br in &m.brackets {
                max_id = max_id.max(br.id);
            }
            for tx in &m.texts {
                max_id = max_id.max(tx.id);
            }
            for sh in &m.shapes {
                max_id = max_id.max(sh.id);
            }
        }
        for g in &self.graphics {
            max_id = max_id.max(g.entity_id());
        }
        for tb in &self.text_boxes {
            max_id = max_id.max(tb.entity_id());
        }
        max_id
    }

    /// Returns the maximum Z-order across all molecules and graphics.
    pub fn max_z_order(&self) -> usize {
        let mut max_z = self.graphic_zs.iter().copied().max().unwrap_or(10);
        for m in &self.molecules {
            for a in &m.atoms {
                max_z = max_z.max(a.z);
            }
            for b in &m.bonds {
                max_z = max_z.max(b.z);
            }
        }
        max_z
    }

    /// Returns the authoritative document bond length in world units.
    pub fn effective_bond_length(&self) -> f32 {
        if self.style.bond_length > 1.0 {
            self.style.bond_length
        } else if let Some(s) = &self.settings
            && s.bond_length > 1.0
        {
            s.bond_length
        } else {
            30.0
        }
    }

    /// Resolves adaptive ChemDraw bond length:
    /// - Fusing onto a bond uses that exact bond's geometric length.
    /// - Sprouting/spiro on an atom uses the connected fragment's average bond length (if >=1 bond).
    /// - Blank space falls back to the document's `effective_bond_length()`.
    pub fn local_or_document_bond_length(&self, atom_id: Option<usize>, bond_id: Option<usize>) -> f32 {
        if let Some(bid) = bond_id {
            for m in &self.molecules {
                if let Some(b) = m.get_bond(bid)
                    && let (Some(a1), Some(a2)) = (m.get_atom(b.source), m.get_atom(b.target))
                {
                    let len = (a2.pos[0] - a1.pos[0]).hypot(a2.pos[1] - a1.pos[1]);
                    if len > 2.0 {
                        return len;
                    }
                }
            }
        }
        if let Some(aid) = atom_id {
            for m in &self.molecules {
                if m.get_atom(aid).is_some() {
                    let (_, comp_bonds) = m.get_connected_fragment(Some(aid), None);
                    if !comp_bonds.is_empty() {
                        let mut sum = 0.0f32;
                        let mut cnt = 0usize;
                        for bid in comp_bonds {
                            if let Some(b) = m.get_bond(bid)
                                && let (Some(a1), Some(a2)) = (m.get_atom(b.source), m.get_atom(b.target))
                            {
                                let len = (a2.pos[0] - a1.pos[0]).hypot(a2.pos[1] - a1.pos[1]);
                                if len > 2.0 {
                                    sum += len;
                                    cnt += 1;
                                }
                            }
                        }
                        if cnt > 0 {
                            return sum / cnt as f32;
                        }
                    }
                    break;
                }
            }
        }
        self.effective_bond_length()
    }

    /// Monotonically expands the root CDXML `BoundingBox` for additive insertions so existing
    /// rendered bounds and subpixel origins never shift or clip untouched glyphs.
    pub fn expand_root_bounds_for_points(&mut self, pts: &[[f32; 2]], pad: f32) {
        if pts.is_empty() {
            return;
        }
        if let Some(ref mut s) = self.settings
            && let Some(ref mut bb) = s.bounding_box
        {
            let mut x0 = bb[0].min(bb[2]);
            let mut y0 = bb[1].min(bb[3]);
            let mut x1 = bb[0].max(bb[2]);
            let mut y1 = bb[1].max(bb[3]);
            for p in pts {
                x0 = x0.min(p[0] - pad);
                y0 = y0.min(p[1] - pad);
                x1 = x1.max(p[0] + pad);
                y1 = y1.max(p[1] + pad);
            }
            *bb = [x0, y0, x1, y1];
        }
    }

    /// Synthesizes formatted spans, alignment, and label bounding boxes ONLY for the specified
    /// newly created or modified `atom_ids` inside `self.molecules[frag_idx]`, leaving all
    /// untouched atoms in the document 100% bit-for-bit preserved.
    pub fn synthesize_atom_labels_in_fragment(&mut self, frag_idx: usize, atom_ids: &[usize]) {
        if frag_idx >= self.molecules.len() || atom_ids.is_empty() {
            return;
        }
        let font_family = self
            .settings
            .as_ref()
            .and_then(|s| s.label_font.clone())
            .unwrap_or_else(|| "Arial".to_string());
        let default_size = self
            .settings
            .as_ref()
            .map(|s| s.label_size)
            .unwrap_or(self.style.atom_font_size)
            .max(6.0);
        let is_bold = self
            .settings
            .as_ref()
            .map(|s| (s.label_face & 1) != 0)
            .unwrap_or(false);

        let mol = &mut self.molecules[frag_idx];
        let valence_map = mol.compute_valence_map();

        for &aid in atom_ids {
            let mut sum_dx = 0.0f32;
            let mut degree = 0usize;
            let atom_pos = match mol.get_atom(aid) {
                Some(a) => a.pos,
                None => continue,
            };
            for b in &mol.bonds {
                if let Some(other_id) = b.other_atom(aid)
                    && let Some(other) = mol.get_atom(other_id)
                {
                    sum_dx += other.pos[0] - atom_pos[0];
                    degree += 1;
                }
            }
            let used_val = valence_map.get(&aid).copied().unwrap_or(0);
            let Some(atom) = mol.get_atom_mut(aid) else {
                continue;
            };

            // Standard skeletal carbon with >= 1 bond and no custom label/charge/radical has no text label
            if atom.element == "C"
                && atom.custom_label.is_none()
                && atom.charge == 0
                && !atom.has_radical
                && degree > 0
            {
                atom.formatted_spans.clear();
                atom.label_bbox = None;
                atom.label_pos = None;
                atom.label_alignment = None;
                continue;
            }

            let font_size = atom.label_size.unwrap_or(default_size).max(6.0);
            let right_justified = atom.custom_label.is_none() && degree > 0 && (sum_dx / degree as f32) > 2.0;

            let formula_text = if let Some(ref custom) = atom.custom_label {
                custom.clone()
            } else {
                let elem = atom.element_enum();
                let num_h = if let Some(exp_h) = atom.explicit_hydrogens {
                    exp_h
                } else if elem == Element::H {
                    0
                } else {
                    elem.standard_valence().saturating_sub(used_val)
                };
                let h_part = match num_h {
                    0 => String::new(),
                    1 => "H".to_string(),
                    n => format!("H{}", n),
                };
                let charge_part = match atom.charge {
                    0 => String::new(),
                    1 => "+".to_string(),
                    -1 => "-".to_string(),
                    c if c > 1 => format!("{}+", c),
                    c => format!("{}-", -c),
                };
                if right_justified && !h_part.is_empty() && charge_part.is_empty() {
                    format!("{}{}", h_part, atom.element)
                } else {
                    format!("{}{}{}", atom.element, h_part, charge_part)
                }
            };

            let mut spans = Vec::new();
            crate::cdxml::tags::tag_span::tokenize_formula_text(
                &formula_text,
                Some(font_family.clone()),
                font_size,
                is_bold,
                false,
                false,
                None,
                &mut spans,
            );

            let char_w = font_size * 0.62;
            let est_w = (formula_text.chars().count().max(1) as f32) * char_w;
            let half_h = font_size * 0.44;
            let base_half = char_w * 0.5;

            if right_justified {
                let right_x = atom_pos[0] + base_half;
                atom.label_alignment = Some("right".to_string());
                atom.label_pos = Some([right_x, atom_pos[1] + font_size * 0.36]);
                atom.label_bbox = Some([
                    right_x - est_w,
                    atom_pos[1] - half_h,
                    right_x,
                    atom_pos[1] + half_h,
                ]);
            } else if degree == 0 && formula_text.chars().count() == 1 {
                atom.label_alignment = Some("center".to_string());
                atom.label_pos = Some([atom_pos[0], atom_pos[1] + font_size * 0.36]);
                atom.label_bbox = Some([
                    atom_pos[0] - base_half,
                    atom_pos[1] - half_h,
                    atom_pos[0] + base_half,
                    atom_pos[1] + half_h,
                ]);
            } else {
                let left_x = atom_pos[0] - base_half;
                atom.label_alignment = Some("left".to_string());
                atom.label_pos = Some([left_x, atom_pos[1] + font_size * 0.36]);
                atom.label_bbox = Some([
                    left_x,
                    atom_pos[1] - half_h,
                    left_x + est_w,
                    atom_pos[1] + half_h,
                ]);
            }
            atom.formatted_spans = spans;
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_merged_molecule_preserves_cad_graphics_and_text_styling() {
        let mut doc = CdxmlDocument::default();

        // 1. Line
        doc.graphics.push(GraphicEntity::Line {
            id: 101,
            start: [10.0, 20.0],
            end: [100.0, 20.0],
            stroke_width: 2.5,
            dashed: true,
            color_idx: None,
        });

        // 2. Rectangle
        doc.graphics.push(GraphicEntity::Rectangle {
            id: 102,
            bounds: [10.0, 10.0, 50.0, 40.0],
            stroke_width: 1.5,
            filled: true,
            dashed: false,
            color_idx: None,
            fill_color_idx: None,
            corner_radius: Some(4.0),
            shaded: false,
            shadow_size: None,
            shadow_dir: None,
        });

        // 3. Circle
        doc.graphics.push(GraphicEntity::Circle {
            id: 103,
            center: [200.0, 200.0],
            radius: 25.0,
            stroke_width: 2.0,
            filled: false,
            dashed: false,
            color_idx: None,
            fill_color_idx: None,
        });

        // 4. Curve
        doc.graphics.push(GraphicEntity::Curve {
            id: 104,
            points: vec![[10.0, 20.0], [60.0, 45.0], [110.0, 20.0]],
            arrow_head: false,
            stroke_width: 1.8,
            filled: false,
            shaded: false,
            closed: false,
            dashed: true,
            color_idx: None,
            fill_color_idx: None,
        });

        // 5. Arc
        doc.graphics.push(GraphicEntity::Arc {
            id: 105,
            center: [300.0, 300.0],
            radius: 30.0,
            start_angle: 0.0,
            end_angle: std::f32::consts::FRAC_PI_2,
            stroke_width: 1.2,
            color_idx: None,
        });

        // 6. Text with justification and rotation
        doc.text_boxes.push(GraphicEntity::TextBox {
            id: 201,
            pos: [50.0, 80.0],
            spans: vec![TextSpan {
                text: "Acetone (99.8%)".to_string(),
                font_family: Some("Helvetica".to_string()),
                font_size: 12.0,
                is_subscript: false,
                is_superscript: false,
                is_bold: true,
                is_italic: false,
                is_underline: false,
                color_idx: None,
            }],
            bounding_box: Some([50.0, 80.0, 150.0, 100.0]),
            justification: Some("Right".to_string()),
            rotation_deg: 45.0,
            line_height_pt: None,
        });

        let mol = doc.merged_molecule();

        // Verify CAD shapes in merged.shapes
        assert_eq!(mol.shapes.len(), 5);

        // Line
        let line_shape = mol.shapes.iter().find(|s| s.id == 101).expect("line shape");
        assert_eq!(line_shape.shape_type, "line");
        assert_eq!(line_shape.start_pos, [10.0, 20.0]);
        assert_eq!(line_shape.end_pos, [100.0, 20.0]);
        assert_eq!(line_shape.line_width, Some(2.5));
        assert_eq!(line_shape.line_style, Some("dashed".to_string()));

        // Rectangle
        let rect_shape = mol.shapes.iter().find(|s| s.id == 102).expect("rect shape");
        assert_eq!(rect_shape.shape_type, "rectangle");
        assert_eq!(rect_shape.corner_radius, Some(4.0));
        assert_eq!(rect_shape.fill_type, Some("solid".to_string()));

        // Circle / Oval
        let circle_shape = mol.shapes.iter().find(|s| s.id == 103).expect("circle shape");
        assert_eq!(circle_shape.shape_type, "oval");
        assert_eq!(circle_shape.start_pos, [175.0, 175.0]);
        assert_eq!(circle_shape.end_pos, [225.0, 225.0]);

        // Curve (path)
        let curve_shape = mol.shapes.iter().find(|s| s.id == 104).expect("curve shape");
        assert_eq!(curve_shape.shape_type, "path");
        assert_eq!(curve_shape.start_pos, [10.0, 20.0]);
        assert_eq!(curve_shape.end_pos, [110.0, 45.0]);
        assert!(curve_shape.svg_path.as_ref().unwrap().starts_with("M 0.00 0.00 L 50.00 25.00 L 100.00 0.00"));

        // Arc (path)
        let arc_shape = mol.shapes.iter().find(|s| s.id == 105).expect("arc shape");
        assert_eq!(arc_shape.shape_type, "path");
        assert_eq!(arc_shape.start_pos, [270.0, 270.0]);
        assert_eq!(arc_shape.end_pos, [330.0, 330.0]);
        assert!(arc_shape.svg_path.as_ref().unwrap().starts_with("M 60.00 30.00"));

        // Verify text annotation
        assert_eq!(mol.texts.len(), 1);
        let text_anno = &mol.texts[0];
        assert_eq!(text_anno.text, "Acetone (99.8%)");
        assert_eq!(text_anno.alignment, Some("right".to_string()));
        assert_eq!(text_anno.rotation_angle, Some(45.0));
        assert_eq!(text_anno.bold, Some(true));
    }
}
