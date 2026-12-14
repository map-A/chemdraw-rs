//! ChemDraw Bridge Core Data Models
//!
//! Self-contained, lightweight chemical representation designed for zero-copy
//! CAD manipulation and dynamic FFI engine communication.

pub mod element;
pub mod graphics;
pub mod settings;
pub mod style;
use bytemuck::{Pod, Zeroable};
pub use element::*;
pub use graphics::*;
use serde::{Deserialize, Serialize};
pub use settings::*;
use std::collections::{HashMap, HashSet, VecDeque};
pub use style::*;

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

    /// Bond order in half-valence units (`2 * order`), representing `BondType::Aromatic` as `3` (1.5).
    pub fn half_order(&self) -> u8 {
        match self {
            BondType::Aromatic => 3,
            _ => self.order() * 2,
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

/// Canonical XCDX page setup alias
pub type XcdxPage = CdxmlPage;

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
    #[serde(default)]
    pub custom_label: Option<String>,
    #[serde(default)]
    pub label_bbox: Option<[f32; 4]>, // [min_x, min_y, max_x, max_y]
    #[serde(default)]
    pub label_pos: Option<[f32; 2]>,
    #[serde(default)]
    pub formatted_spans: Vec<TextSpan>,
    #[serde(default, with = "opt_rgb_serde")]
    pub color: Option<[f32; 3]>,
    #[serde(default, with = "opt_rgb_serde")]
    pub highlight_color: Option<[f32; 3]>,
    #[serde(default)]
    pub node_type: Option<String>,
    #[serde(default)]
    pub external_connection_type: Option<String>,
    #[serde(default)]
    pub label_size: Option<f32>,
    #[serde(default)]
    pub label_alignment: Option<String>,
    #[serde(default)]
    pub label_rotation_deg: f32,
    #[serde(default)]
    pub z: usize,
    #[serde(default = "default_true_bool")]
    pub visible: bool,
    #[serde(default)]
    pub has_radical: bool,
    #[serde(default)]
    pub has_lone_pair: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub partial_charge: Option<String>,
    #[serde(rename = "labelRuns", default, skip_serializing_if = "Option::is_none")]
    pub label_runs: Option<Vec<TextRun>>,
    #[serde(
        rename = "externalConnectionNum",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub external_connection_num: Option<u8>,
    #[serde(
        rename = "posZ",
        alias = "pos_z",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub pos_z: Option<f32>,
    #[serde(
        rename = "showPerspective",
        alias = "show_perspective",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub show_perspective: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub isotope: Option<u16>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub enhanced_stereo: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stereo_group: Option<u32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stereo: Option<String>,
    #[serde(
        rename = "fontFamily",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub font_family: Option<String>,
    #[serde(rename = "fontSize", default, skip_serializing_if = "Option::is_none")]
    pub font_size: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub substituents: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub free_sites: Option<u8>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub ring_bond_count: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub unsaturation: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub abnormal_valence: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub reaction_change: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub reaction_stereo: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub translation: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub isotopic_abundance: Option<String>,
}

fn default_true_bool() -> bool {
    true
}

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
    #[serde(default)]
    pub z: usize,
    #[serde(default)]
    pub cdxml_id: usize,
    #[serde(default)]
    pub display: Option<String>,
    #[serde(default)]
    pub double_position: Option<String>,
    #[serde(default)]
    pub connectivity: Option<String>,
    #[serde(default)]
    pub hash_spacing: Option<f32>,
    #[serde(default)]
    pub double_spacing: Option<f32>,
    #[serde(default)]
    pub line_width: Option<f32>,
    #[serde(default)]
    pub bold_width: Option<f32>,
    #[serde(default)]
    pub order_value: f32,
    #[serde(default, with = "opt_rgb_serde")]
    pub color: Option<[f32; 3]>,
    #[serde(default, with = "opt_rgb_serde")]
    pub highlight_color: Option<[f32; 3]>,
    #[serde(default)]
    pub crossing_bond_ids: Vec<usize>,
    #[serde(
        rename = "showPerspective",
        alias = "show_perspective",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub show_perspective: Option<bool>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub stereo: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub topology: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub reaction_center: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub position: Option<String>,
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
    #[serde(
        rename = "boundingBox",
        default,
        skip_serializing_if = "Option::is_none"
    )]
    pub bounding_box: Option<[f32; 4]>, // [min_x, min_y, max_x, max_y]
    #[serde(default = "default_next_id")]
    pub next_atom_id: usize,
    #[serde(default = "default_next_id")]
    pub next_bond_id: usize,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub cdxml_settings: Option<CdxmlDocumentSettings>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub cdxml_style: Option<ChemicalStyle>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub color_table: Vec<[f32; 3]>,
    #[serde(default, skip_serializing_if = "HashMap::is_empty")]
    pub font_table: HashMap<String, String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub page: Option<CdxmlPage>,
}

fn default_next_id() -> usize {
    1
}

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
        let id = if self.next_atom_id == 0 {
            1
        } else {
            self.next_atom_id
        };
        self.next_atom_id = id + 1;
        self.atoms.push(Atom::new(id, element, pos));
        id
    }

    pub fn add_bond(&mut self, source: usize, target: usize, bond_type: BondType) -> usize {
        let id = if self.next_bond_id == 0 {
            1
        } else {
            self.next_bond_id
        };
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

    pub fn add_table(
        &mut self,
        bounds: [f32; 4],
        rows: usize,
        cols: usize,
        stroke_width: f32,
    ) -> usize {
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

            let dist = crate::spatial::geometry::dist_to_segment(pos, a.pos, b.pos);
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
                    BondType::Hash
                    | BondType::HashParallel
                    | BondType::HashedLine
                    | BondType::Dotted => 5,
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

    pub fn find_atom(&self, id: usize) -> Option<&Atom> {
        self.get_atom(id)
    }
    pub fn find_atom_mut(&mut self, id: usize) -> Option<&mut Atom> {
        self.get_atom_mut(id)
    }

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

    pub fn merge_subgraph(
        &mut self,
        other: &Molecule,
        offset: [f32; 2],
    ) -> (Vec<usize>, Vec<usize>) {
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
            if let (Some(&new_src), Some(&new_tgt)) =
                (id_map.get(&bond.source), id_map.get(&bond.target))
            {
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
        let mut half_map: HashMap<usize, u16> = HashMap::new();
        for b in &self.bonds {
            let ho = b.bond_type.half_order() as u16;
            *half_map.entry(b.source).or_insert(0) += ho;
            *half_map.entry(b.target).or_insert(0) += ho;
        }
        half_map
            .into_iter()
            .map(|(k, v)| (k, (v / 2) as u8))
            .collect()
    }

    pub fn atom_valence_used(&self, atom_id: usize) -> u8 {
        let half_sum: u16 = self
            .bonds
            .iter()
            .filter(|b| b.contains_atom(atom_id))
            .map(|b| b.bond_type.half_order() as u16)
            .sum();
        (half_sum / 2) as u8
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
        let mut counts: std::collections::BTreeMap<&'static str, usize> =
            std::collections::BTreeMap::new();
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
            if bond_set.contains(&b.id)
                || (atom_set.contains(&b.source) && atom_set.contains(&b.target))
            {
                sub.bonds.push(b.clone());
            }
        }
        sub
    }

    pub fn extract_fragment_with_attachment(
        &self,
        atom_ids: &[usize],
    ) -> (Molecule, Option<usize>) {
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
