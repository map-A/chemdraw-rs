//! XCDX v2.0 Core Data Schema Definitions
//!
//! Maps 1:1 to the sub-documents stored inside a `.xcdx` Zip archive:
//! - `manifest.json` -> `XcdxManifest`
//! - `document.json` -> `XcdxDocumentConfig`
//! - `chemistry/topology.json` (or `topology.chunk`) -> `XcdxTopology`
//! - `scene/graphics.json` -> `XcdxSceneGraphics`
//! - `scene/cdxml_compat.json` -> `XcdxCdxmlCompat`
//! - `chemistry/reactions.json` -> `XcdxReactions`
//! - `analytics/properties.json` -> `XcdxProperties`

use chemdraw_bridge::{
    CdxmlDocumentSettings, CdxmlPage, ChemicalStyle, ElementGroup, GraphicEntity, Molecule,
};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap};

pub const XCDX_SCHEMA_VERSION: &str = "2.0.0";
pub const XCDX_GENERATOR: &str = "ChemDraw-RS chemdraw-xcdx/0.1.0";
/// Threshold above which `chemistry/topology.chunk` binary payload is used automatically
pub const ADAPTIVE_CHUNK_ATOM_THRESHOLD: usize = 5_000;

/// `manifest.json` — Package version, feature flags, and unknown extension passthrough
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxManifest {
    pub schema_version: String,
    pub generator: String,
    pub created_at: u64,
    pub updated_at: u64,
    #[serde(default)]
    pub features_used: Vec<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub source_format: Option<String>,
    #[serde(default)]
    pub extensions: BTreeMap<String, serde_json::Value>,
    #[serde(flatten)]
    pub extra: BTreeMap<String, serde_json::Value>,
}

impl Default for XcdxManifest {
    fn default() -> Self {
        Self {
            schema_version: XCDX_SCHEMA_VERSION.to_string(),
            generator: XCDX_GENERATOR.to_string(),
            created_at: 0,
            updated_at: 0,
            features_used: vec![
                "2d_chemistry".to_string(),
                "cad_graphics".to_string(),
                "reaction_semantics".to_string(),
            ],
            source_format: None,
            extensions: BTreeMap::new(),
            extra: BTreeMap::new(),
        }
    }
}

/// `document.json` — Authoritative page geometry & dereferenced global drawing style
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxDocumentConfig {
    #[serde(default)]
    pub title: String,
    pub page: CdxmlPage,
    pub style: ChemicalStyle,
    #[serde(flatten)]
    pub extra: BTreeMap<String, serde_json::Value>,
}

impl Default for XcdxDocumentConfig {
    fn default() -> Self {
        Self {
            title: "Untitled".to_string(),
            page: CdxmlPage::default(),
            style: ChemicalStyle::default(),
            extra: BTreeMap::new(),
        }
    }
}

/// Normalized chemical fragment in `chemistry/topology.json` with precomputed bounding box
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxFragment {
    pub fragment_index: usize,
    pub bbox: [f32; 4],
    pub molecule: Molecule,
}

/// `chemistry/topology.json` (or `chemistry/topology.chunk` when atom count > 5000)
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct XcdxTopology {
    pub fragments: Vec<XcdxFragment>,
}

impl XcdxTopology {
    pub fn total_atom_count(&self) -> usize {
        self.fragments.iter().map(|f| f.molecule.atoms.len()).sum()
    }

    pub fn total_bond_count(&self) -> usize {
        self.fragments.iter().map(|f| f.molecule.bonds.len()).sum()
    }
}

/// Single CAD/BioDraw graphic node in `scene/graphics.json` with explicit Z-order, bbox & resolved colors
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxGraphicNode {
    pub id: usize,
    pub z_index: usize,
    pub bbox: [f32; 4],
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub resolved_stroke_hex: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub resolved_fill_hex: Option<String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub asset_path: Option<String>,
    pub entity: GraphicEntity,
}

/// `scene/graphics.json` — Unified CAD/BioDraw entities, standalone text boxes, and groups
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct XcdxSceneGraphics {
    pub nodes: Vec<XcdxGraphicNode>,
    pub text_boxes: Vec<GraphicEntity>,
    #[serde(default)]
    pub groups: Vec<ElementGroup>,
}

/// `scene/cdxml_compat.json` — Optional lossless CDXML round-trip metadata
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct XcdxCdxmlCompat {
    #[serde(default)]
    pub color_table: Vec<[f32; 3]>,
    #[serde(default)]
    pub font_table: HashMap<String, String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub settings: Option<CdxmlDocumentSettings>,
    /// Optional preserved raw CDXML when ZERO structural/coordinate edits have occurred
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub pristine_cdxml: Option<String>,
}

/// Coordinate-free molecule entry for declarative AI authoring (`layout_mode == "declarative"`)
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct DeclarativeMoleculeSpec {
    pub key: String,
    pub smiles: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub label: Option<String>,
}

/// Coordinate-free reaction step for declarative AI authoring
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct DeclarativeReactionStepSpec {
    pub reactants: Vec<String>,
    pub products: Vec<String>,
    #[serde(default)]
    pub reagents_above: Vec<String>,
    #[serde(default)]
    pub conditions_below: Vec<String>,
}

/// Explicit AI-ready reaction step inferred from or authored into the document
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxReactionStep {
    pub id: usize,
    pub arrow_id: usize,
    pub reactant_fragment_indices: Vec<usize>,
    pub product_fragment_indices: Vec<usize>,
    #[serde(default)]
    pub reactant_smiles: Vec<String>,
    #[serde(default)]
    pub product_smiles: Vec<String>,
    #[serde(default)]
    pub reagent_text_ids: Vec<usize>,
    #[serde(default)]
    pub reagent_labels: Vec<String>,
    #[serde(default)]
    pub cofactor_curve_ids: Vec<usize>,
}

/// `chemistry/reactions.json` — AI-native reaction graph & declarative authoring spec
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxReactions {
    /// `"resolved"` when 2D coordinates are populated; `"declarative"` when AI provides SMILES-only specs
    pub layout_mode: String,
    #[serde(default)]
    pub steps: Vec<XcdxReactionStep>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub declarative_molecules: Vec<DeclarativeMoleculeSpec>,
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub declarative_steps: Vec<DeclarativeReactionStepSpec>,
}

impl Default for XcdxReactions {
    fn default() -> Self {
        Self {
            layout_mode: "resolved".to_string(),
            steps: Vec::new(),
            declarative_molecules: Vec::new(),
            declarative_steps: Vec::new(),
        }
    }
}

/// Precomputed chemical descriptors per fragment in `analytics/properties.json`
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct FragmentPropertySummary {
    pub fragment_index: usize,
    pub smiles: String,
    pub formula: String,
    pub molecular_weight: f64,
    pub monoisotopic_mass: f64,
    pub atom_count: usize,
    pub bond_count: usize,
}

/// `analytics/properties.json` — Cached chemical descriptors for instant AI & DB indexing
#[derive(Debug, Clone, Default, PartialEq, Serialize, Deserialize)]
pub struct XcdxProperties {
    pub fragments: Vec<FragmentPropertySummary>,
}

/// Packed 3D conformer coordinate entry stored in `chemistry/conformers_3d.bin`
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct AtomConformer3D {
    pub atom_id: usize,
    pub pos_3d: [f32; 3],
}

/// Complete in-memory XCDX v2.0 Document (Single Authoritative Runtime & Persistence Model)
#[derive(Debug, Clone, Default, PartialEq)]
pub struct XcdxDocument {
    pub manifest: XcdxManifest,
    pub document: XcdxDocumentConfig,
    pub topology: XcdxTopology,
    pub graphics: XcdxSceneGraphics,
    pub reactions: XcdxReactions,
    pub properties: XcdxProperties,
    pub cdxml_compat: Option<XcdxCdxmlCompat>,
    /// Binary PNG assets keyed by zip path (e.g. `"assets/image_42.png"`)
    pub image_assets: BTreeMap<String, Vec<u8>>,
    /// Unknown/extra files inside `.xcdx` zip (e.g. `analytics/spectra_1h_nmr.jdx`) preserved verbatim
    pub extra_entries: BTreeMap<String, Vec<u8>>,
}
