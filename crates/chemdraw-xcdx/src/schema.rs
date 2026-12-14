//! XCDX v3.0 Canonical Data Schema & Connected-Component Scene Graph
//!
//! Single authoritative in-memory and persistence representation for ChemDraw-RS.
//! Every external format (`CDXML`, `CDX`, `MOL`, `SDF`, `SMILES`, `HELM`) compiles into
//! `XcdxDocument` at the boundary; rendering, algorithms, `CommandCenter`, and `chemdraw-storage`
//! operate directly on `XcdxDocument` with zero legacy `CdxmlDocument` or `CdxmlCompat` state.

use crate::model::{CdxmlPage, ChemicalStyle, ElementGroup, GraphicEntity, Molecule};
use crate::spatial::{
    AtomHitEntry, BondHitEntry, GraphicHitEntry, HitEntityKind, HitIndex, Selectable,
    SelectionHitSet, dist_to_segment, is_point_in_polygon, line_intersects_polygon,
    line_intersects_rect,
};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeMap, HashMap, HashSet};

pub const XCDX_SCHEMA_VERSION: &str = "3.0.0";
pub const XCDX_GENERATOR: &str = "ChemDraw-RS chemdraw-xcdx/0.2.0";
/// Threshold above which `chemistry/topology.chunk` binary payload is used automatically
pub const ADAPTIVE_CHUNK_ATOM_THRESHOLD: usize = 5_000;

fn default_bg_rgb() -> [f32; 3] {
    [1.0, 1.0, 1.0]
}

fn default_fg_rgb() -> [f32; 3] {
    [0.0, 0.0, 0.0]
}

fn default_true() -> bool {
    true
}

/// First-class dereferenced rendering & typographic theme parameters native to `XcdxDocument`.
/// Eliminates any need for legacy `CdxmlCompat` or `CdxmlDocumentSettings` at render time.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxRenderTheme {
    #[serde(default = "default_bg_rgb")]
    pub bg_rgb: [f32; 3],
    #[serde(default = "default_fg_rgb")]
    pub fg_rgb: [f32; 3],
    #[serde(default)]
    pub color_palette: Vec<[f32; 3]>,
    #[serde(default)]
    pub font_map: HashMap<String, String>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bond_length: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bond_spacing_pct: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub hash_spacing: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub margin_width: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub line_width: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub bold_width: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub chain_angle: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub label_font_size: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub label_font_face: Option<u32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub caption_font_size: Option<f32>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub document_bbox: Option<[f32; 4]>,
    #[serde(default)]
    pub show_atom_stereo: bool,
    #[serde(default)]
    pub show_bond_stereo: bool,
    #[serde(default)]
    pub show_residue_id: bool,
    #[serde(default = "default_true")]
    pub show_sequence_termini: bool,
    #[serde(default = "default_true")]
    pub show_sequence_bonds: bool,
}

impl Default for XcdxRenderTheme {
    fn default() -> Self {
        Self {
            bg_rgb: [1.0, 1.0, 1.0],
            fg_rgb: [0.0, 0.0, 0.0],
            color_palette: Vec::new(),
            font_map: HashMap::new(),
            bond_length: None,
            bond_spacing_pct: None,
            hash_spacing: None,
            margin_width: None,
            line_width: None,
            bold_width: None,
            chain_angle: None,
            label_font_size: None,
            label_font_face: None,
            caption_font_size: None,
            document_bbox: None,
            show_atom_stereo: false,
            show_bond_stereo: false,
            show_residue_id: false,
            show_sequence_termini: true,
            show_sequence_bonds: true,
        }
    }
}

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

/// `document.json` — Authoritative page geometry, drawing style & native render theme
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxDocumentConfig {
    #[serde(default)]
    pub title: String,
    pub page: CdxmlPage,
    pub style: ChemicalStyle,
    #[serde(default)]
    pub theme: XcdxRenderTheme,
    #[serde(flatten)]
    pub extra: BTreeMap<String, serde_json::Value>,
}

impl Default for XcdxDocumentConfig {
    fn default() -> Self {
        Self {
            title: "Untitled".to_string(),
            page: CdxmlPage::default(),
            style: ChemicalStyle::default(),
            theme: XcdxRenderTheme::default(),
            extra: BTreeMap::new(),
        }
    }
}

fn default_fragment_id() -> usize {
    1
}

/// Isolated connected chemical fragment in `chemistry/topology.json` with stable `fragment_id` & `bbox`
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxFragment {
    #[serde(default = "default_fragment_id")]
    pub fragment_id: usize,
    pub fragment_index: usize,
    pub bbox: [f32; 4],
    pub molecule: Molecule,
}

impl XcdxFragment {
    pub fn recompute_bbox(&mut self) {
        self.bbox = compute_molecule_tight_bbox(&self.molecule);
        self.molecule.bounding_box = Some(self.bbox);
    }
}

pub fn compute_molecule_tight_bbox(mol: &Molecule) -> [f32; 4] {
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    for a in &mol.atoms {
        min_x = min_x.min(a.pos[0]);
        min_y = min_y.min(a.pos[1]);
        max_x = max_x.max(a.pos[0]);
        max_y = max_y.max(a.pos[1]);
        if let Some(lb) = a.label_bbox {
            min_x = min_x.min(lb[0].min(lb[2]));
            min_y = min_y.min(lb[1].min(lb[3]));
            max_x = max_x.max(lb[0].max(lb[2]));
            max_y = max_y.max(lb[1].max(lb[3]));
        }
    }
    if min_x <= max_x && min_y <= max_y {
        [min_x, min_y, max_x, max_y]
    } else if let Some(bb) = mol.bounding_box {
        [
            bb[0].min(bb[2]),
            bb[1].min(bb[3]),
            bb[0].max(bb[2]),
            bb[1].max(bb[3]),
        ]
    } else {
        [0.0, 0.0, 0.0, 0.0]
    }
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

    pub fn find_fragment_by_id(&self, fragment_id: usize) -> Option<&XcdxFragment> {
        self.fragments.iter().find(|f| f.fragment_id == fragment_id)
    }

    pub fn find_fragment_by_id_mut(&mut self, fragment_id: usize) -> Option<&mut XcdxFragment> {
        self.fragments
            .iter_mut()
            .find(|f| f.fragment_id == fragment_id)
    }

    pub fn find_atom_fragment_index(&self, atom_id: usize) -> Option<usize> {
        self.fragments
            .iter()
            .position(|f| f.molecule.atoms.iter().any(|a| a.id == atom_id))
    }

    pub fn find_bond_fragment_index(&self, bond_id: usize) -> Option<usize> {
        self.fragments
            .iter()
            .position(|f| f.molecule.bonds.iter().any(|b| b.id == bond_id))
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
    #[serde(default, skip_serializing_if = "Vec::is_empty")]
    pub text_box_zs: Vec<usize>,
    #[serde(default)]
    pub groups: Vec<ElementGroup>,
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
    #[serde(default)]
    pub fragment_id: usize,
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

/// Complete in-memory XCDX v3.0 Document (Single Authoritative Runtime & Persistence Model)
#[derive(Debug, Clone, PartialEq)]
pub struct XcdxDocument {
    pub manifest: XcdxManifest,
    pub document: XcdxDocumentConfig,
    pub topology: XcdxTopology,
    pub graphics: XcdxSceneGraphics,
    pub reactions: XcdxReactions,
    pub properties: XcdxProperties,
    /// Binary PNG assets keyed by zip path (e.g. `"assets/image_42.png"`)
    pub image_assets: BTreeMap<String, Vec<u8>>,
    /// Unknown/extra files inside `.xcdx` zip (e.g. `analytics/spectra_1h_nmr.jdx`) preserved verbatim
    pub extra_entries: BTreeMap<String, Vec<u8>>,
    /// Monotonically increasing document-wide unique `EntityId` allocator
    pub next_entity_id: usize,
    /// Monotonically increasing global `z_index` allocator
    pub next_z_index: usize,
}

impl Default for XcdxDocument {
    fn default() -> Self {
        Self {
            manifest: XcdxManifest::default(),
            document: XcdxDocumentConfig::default(),
            topology: XcdxTopology::default(),
            graphics: XcdxSceneGraphics::default(),
            reactions: XcdxReactions::default(),
            properties: XcdxProperties::default(),
            image_assets: BTreeMap::new(),
            extra_entries: BTreeMap::new(),
            next_entity_id: 1,
            next_z_index: 1,
        }
    }
}

impl XcdxDocument {
    pub fn new_blank() -> Self {
        Self::default()
    }

    /// Allocate a globally unique `EntityId` across all fragments, atoms, bonds, graphics, and texts.
    pub fn alloc_id(&mut self) -> usize {
        if self.next_entity_id == 0 {
            self.sync_id_counters();
        }
        let id = self.next_entity_id;
        self.next_entity_id += 1;
        id
    }

    /// Allocate a globally monotonic `z_index`.
    pub fn alloc_z(&mut self) -> usize {
        if self.next_z_index == 0 {
            self.sync_id_counters();
        }
        let z = self.next_z_index;
        self.next_z_index += 1;
        z
    }

    /// Ensure `next_entity_id` and `next_z_index` strictly exceed all existing entities in the document,
    /// and assign unique `fragment_id`s where unset.
    pub fn sync_id_counters(&mut self) {
        let mut max_id = 0usize;
        let mut max_z = 0usize;
        let mut seen_frag_ids = HashSet::new();

        for frag in &self.topology.fragments {
            if frag.fragment_id > 0 {
                max_id = max_id.max(frag.fragment_id);
            }
            for a in &frag.molecule.atoms {
                max_id = max_id.max(a.id);
                max_z = max_z.max(a.z);
            }
            for b in &frag.molecule.bonds {
                max_id = max_id.max(b.id);
                max_z = max_z.max(b.z);
            }
        }
        for g in &self.graphics.nodes {
            max_id = max_id.max(g.id).max(g.entity.entity_id());
            max_z = max_z.max(g.z_index);
        }
        for (i, tb) in self.graphics.text_boxes.iter().enumerate() {
            max_id = max_id.max(tb.entity_id());
            if let Some(&tz) = self.graphics.text_box_zs.get(i) {
                max_z = max_z.max(tz);
            }
        }
        for grp in &self.graphics.groups {
            max_id = max_id.max(grp.id);
        }
        for step in &self.reactions.steps {
            max_id = max_id.max(step.id);
        }

        let mut next_id = self.next_entity_id.max(max_id + 1);
        for (idx, frag) in self.topology.fragments.iter_mut().enumerate() {
            if frag.fragment_index != idx {
                frag.fragment_index = idx;
            }
            if frag.fragment_id == 0 || !seen_frag_ids.insert(frag.fragment_id) {
                frag.fragment_id = next_id;
                seen_frag_ids.insert(next_id);
                next_id += 1;
            }
        }
        self.next_entity_id = next_id;
        self.next_z_index = self.next_z_index.max(max_z + 1);
    }

    /// Effective bond length in PostScript points (`theme.bond_length` -> `style.bond_length` -> `14.4`).
    pub fn effective_bond_length(&self) -> f32 {
        self.document
            .theme
            .bond_length
            .unwrap_or(self.document.style.bond_length)
            .max(4.0)
    }

    /// Build a combined single `Molecule` view across all fragments (strictly for legacy CTfile/SMILES export).
    pub fn merged_molecule(&self) -> Molecule {
        let mut merged = Molecule::new();
        merged.page = Some(self.document.page.clone());
        for frag in &self.topology.fragments {
            for atom in &frag.molecule.atoms {
                merged.atoms.push(atom.clone());
            }
            for bond in &frag.molecule.bonds {
                merged.bonds.push(bond.clone());
            }
            for grp in &frag.molecule.groups {
                if !merged.groups.iter().any(|g| g.id == grp.id) {
                    merged.groups.push(grp.clone());
                }
            }
        }
        for g in &self.graphics.groups {
            if !merged.groups.iter().any(|eg| eg.id == g.id) {
                merged.groups.push(g.clone());
            }
        }
        for node in &self.graphics.nodes {
            let prev_arrows = merged.arrows.len();
            let prev_brackets = merged.brackets.len();
            let prev_shapes = merged.shapes.len();
            crate::model::project_graphic_entity_into_molecule(
                &node.entity,
                None,
                &self.document.theme.color_palette,
                &mut merged,
            );
            if merged.arrows.len() > prev_arrows
                && let Some(arr) = merged.arrows.last_mut()
                && arr.color.is_none()
            {
                arr.color = node.resolved_stroke_hex.clone();
            }
            if merged.brackets.len() > prev_brackets
                && let Some(brk) = merged.brackets.last_mut()
                && brk.color.is_none()
            {
                brk.color = node.resolved_stroke_hex.clone();
            }
            if merged.shapes.len() > prev_shapes
                && let Some(sh) = merged.shapes.last_mut()
            {
                if sh.stroke_color.is_none() {
                    sh.stroke_color = node.resolved_stroke_hex.clone();
                }
                if sh.fill_color.is_none() {
                    sh.fill_color = node.resolved_fill_hex.clone();
                }
            }
        }
        if let Some(serde_json::Value::Object(bmap)) = self.document.extra.get("bracket_props") {
            for brk in &mut merged.brackets {
                if let Some(serde_json::Value::Object(entry)) = bmap.get(&brk.id.to_string()) {
                    if let Some(u) = entry.get("usage").and_then(|v| v.as_str()) {
                        brk.usage = Some(u.to_string());
                    }
                    if let Some(rp) = entry.get("repeat_pattern").and_then(|v| v.as_str()) {
                        brk.repeat_pattern = Some(rp.to_string());
                    }
                    if let Some(ft) = entry.get("flip_type").and_then(|v| v.as_str()) {
                        brk.flip_type = Some(ft.to_string());
                    }
                }
            }
        }
        for tb in &self.graphics.text_boxes {
            crate::model::project_graphic_entity_into_molecule(
                tb,
                Some(tb.bounding_box()),
                &self.document.theme.color_palette,
                &mut merged,
            );
        }
        merged.color_table = self.document.theme.color_palette.clone();
        merged.next_atom_id = self.next_entity_id.max(1);
        merged.next_bond_id = self.next_entity_id.max(1);
        merged
    }

    /// Insert a new isolated connected molecule fragment (assigning fresh globally unique IDs),
    /// leaving all existing fragments 100% untouched (Fragment Orthogonality).
    /// Returns `(fragment_id, new_atom_ids, new_bond_ids)`.
    pub fn insert_isolated_fragment(
        &mut self,
        mut mol: Molecule,
    ) -> (usize, Vec<usize>, Vec<usize>) {
        self.sync_id_counters();
        let mut id_map = HashMap::with_capacity(mol.atoms.len());
        let mut new_atom_ids = Vec::with_capacity(mol.atoms.len());
        let mut new_bond_ids = Vec::with_capacity(mol.bonds.len());

        for atom in &mut mol.atoms {
            let old = atom.id;
            let nid = self.alloc_id();
            atom.id = nid;
            if atom.z == 0 {
                atom.z = self.alloc_z();
            }
            id_map.insert(old, nid);
            new_atom_ids.push(nid);
        }

        for bond in &mut mol.bonds {
            if let (Some(&ns), Some(&nt)) = (id_map.get(&bond.source), id_map.get(&bond.target)) {
                bond.source = ns;
                bond.target = nt;
            }
            let bid = self.alloc_id();
            bond.id = bid;
            if bond.z == 0 {
                bond.z = self.alloc_z();
            }
            new_bond_ids.push(bid);
        }

        mol.next_atom_id = self.next_entity_id;
        mol.next_bond_id = self.next_entity_id;
        let bbox = compute_molecule_tight_bbox(&mol);
        mol.bounding_box = Some(bbox);
        let frag_id = self.alloc_id();
        let frag_index = self.topology.fragments.len();
        self.topology.fragments.push(XcdxFragment {
            fragment_id: frag_id,
            fragment_index: frag_index,
            bbox,
            molecule: mol,
        });

        // Clear stale cached root bbox so export recomputes tight ink bounds
        self.document.theme.document_bbox = None;
        (frag_id, new_atom_ids, new_bond_ids)
    }

    /// Connect two existing atoms with a bond. If the two atoms reside in two distinct
    /// `XcdxFragment`s, atomically merges those two fragments into one connected `XcdxFragment`
    /// without touching any other fragment in the document!
    /// Returns `Some((surviving_fragment_id, bond_id, removed_fragment_id_opt))`.
    pub fn connect_atoms(
        &mut self,
        src_atom_id: usize,
        tgt_atom_id: usize,
        bond_type: crate::model::BondType,
    ) -> Option<(usize, usize, Option<usize>)> {
        if src_atom_id == tgt_atom_id {
            return None;
        }
        self.sync_id_counters();
        let idx_a = self.topology.find_atom_fragment_index(src_atom_id)?;
        let idx_b = self.topology.find_atom_fragment_index(tgt_atom_id)?;

        if idx_a == idx_b {
            let frag = &mut self.topology.fragments[idx_a];
            if let Some(existing) = frag
                .molecule
                .find_bond_between_mut(src_atom_id, tgt_atom_id)
            {
                existing.bond_type = bond_type;
                let bid = existing.id;
                let fid = frag.fragment_id;
                frag.recompute_bbox();
                self.document.theme.document_bbox = None;
                return Some((fid, bid, None));
            }
            let bid = self.alloc_id();
            let bz = self.alloc_z();
            let frag = &mut self.topology.fragments[idx_a];
            let mut b = crate::model::Bond::new(bid, src_atom_id, tgt_atom_id, bond_type);
            b.z = bz;
            frag.molecule.bonds.push(b);
            let fid = frag.fragment_id;
            frag.recompute_bbox();
            self.document.theme.document_bbox = None;
            return Some((fid, bid, None));
        }

        // Cross-fragment bond: merge fragment `hi` into fragment `lo`
        let (lo, hi) = if idx_a < idx_b {
            (idx_a, idx_b)
        } else {
            (idx_b, idx_a)
        };
        let removed_frag = self.topology.fragments.remove(hi);
        let bid = self.alloc_id();
        let bz = self.alloc_z();
        let target_frag = &mut self.topology.fragments[lo];
        target_frag
            .molecule
            .atoms
            .extend(removed_frag.molecule.atoms);
        target_frag
            .molecule
            .bonds
            .extend(removed_frag.molecule.bonds);
        let mut new_bond = crate::model::Bond::new(bid, src_atom_id, tgt_atom_id, bond_type);
        new_bond.z = bz;
        target_frag.molecule.bonds.push(new_bond);
        target_frag.recompute_bbox();
        let surviving_fid = target_frag.fragment_id;

        for (i, f) in self.topology.fragments.iter_mut().enumerate() {
            f.fragment_index = i;
        }
        self.document.theme.document_bbox = None;
        Some((surviving_fid, bid, Some(removed_frag.fragment_id)))
    }

    /// Split any fragment whose internal graph has become disconnected (e.g. after deleting a bridge bond)
    /// into separate connected `XcdxFragment`s, touching ONLY disconnected fragments!
    /// Returns IDs of all newly created or modified fragments.
    pub fn split_disconnected_fragments(&mut self) -> Vec<usize> {
        self.sync_id_counters();
        let mut dirty_frag_ids = Vec::new();
        let mut out_fragments = Vec::with_capacity(self.topology.fragments.len());

        let old_fragments = std::mem::take(&mut self.topology.fragments);
        for mut frag in old_fragments {
            if frag.molecule.atoms.is_empty() {
                dirty_frag_ids.push(frag.fragment_id);
                continue;
            }
            let mut adj: HashMap<usize, Vec<usize>> = HashMap::new();
            for a in &frag.molecule.atoms {
                adj.entry(a.id).or_default();
            }
            let mut bond_rep_atom: HashMap<usize, usize> = HashMap::new();
            for b in &frag.molecule.bonds {
                adj.entry(b.source).or_default().push(b.target);
                adj.entry(b.target).or_default().push(b.source);
                bond_rep_atom.insert(b.id, b.source);
                if b.cdxml_id > 0 {
                    bond_rep_atom.insert(b.cdxml_id, b.source);
                }
            }
            // Keep interlocked/crossing-bond components coupled so crossing gaps render identically
            for b in &frag.molecule.bonds {
                for &cid in &b.crossing_bond_ids {
                    if let Some(&other_atom) = bond_rep_atom.get(&cid) {
                        adj.entry(b.source).or_default().push(other_atom);
                        adj.entry(other_atom).or_default().push(b.source);
                    }
                }
            }

            let mut visited: HashSet<usize> = HashSet::new();
            let mut components: Vec<(Vec<usize>, Vec<usize>)> = Vec::new();
            for atom in &frag.molecule.atoms {
                if !visited.insert(atom.id) {
                    continue;
                }
                let mut stack = vec![atom.id];
                let mut comp_set = HashSet::new();
                comp_set.insert(atom.id);
                while let Some(cur) = stack.pop() {
                    if let Some(nbrs) = adj.get(&cur) {
                        for &nb in nbrs {
                            if visited.insert(nb) {
                                comp_set.insert(nb);
                                stack.push(nb);
                            }
                        }
                    }
                }
                let c_atoms: Vec<usize> = frag
                    .molecule
                    .atoms
                    .iter()
                    .filter(|a| comp_set.contains(&a.id))
                    .map(|a| a.id)
                    .collect();
                let c_bonds: Vec<usize> = frag
                    .molecule
                    .bonds
                    .iter()
                    .filter(|b| comp_set.contains(&b.source) && comp_set.contains(&b.target))
                    .map(|b| b.id)
                    .collect();
                components.push((c_atoms, c_bonds));
            }

            if components.len() <= 1 {
                frag.fragment_index = out_fragments.len();
                out_fragments.push(frag);
            } else {
                for (ci, (c_atoms, c_bonds)) in components.into_iter().enumerate() {
                    let mut sub = frag.molecule.extract_subgraph(&c_atoms, &c_bonds);
                    sub.color_table = frag.molecule.color_table.clone();
                    let bbox = compute_molecule_tight_bbox(&sub);
                    sub.bounding_box = Some(bbox);
                    let fid = if ci == 0 {
                        frag.fragment_id
                    } else {
                        self.alloc_id()
                    };
                    dirty_frag_ids.push(fid);
                    out_fragments.push(XcdxFragment {
                        fragment_id: fid,
                        fragment_index: out_fragments.len(),
                        bbox,
                        molecule: sub,
                    });
                }
            }
        }

        self.topology.fragments = out_fragments;
        dirty_frag_ids
    }

    /// Translate selected atoms, graphics, and text boxes in-place, updating `label_pos`/`label_bbox`
    /// and returning the list of affected `fragment_id`s (untouched fragments remain 100% unchanged!).
    pub fn translate_entities(
        &mut self,
        atom_ids: &[usize],
        graphic_ids: &[usize],
        text_ids: &[usize],
        dx: f32,
        dy: f32,
    ) -> Vec<usize> {
        let atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let graphic_set: HashSet<usize> = graphic_ids.iter().copied().collect();
        let text_set: HashSet<usize> = text_ids.iter().copied().collect();
        let mut dirty_fragments = Vec::new();

        if !atom_set.is_empty() {
            for frag in &mut self.topology.fragments {
                let mut touched = false;
                for atom in &mut frag.molecule.atoms {
                    if atom_set.contains(&atom.id) {
                        atom.pos[0] += dx;
                        atom.pos[1] += dy;
                        if let Some(lp) = atom.label_pos.as_mut() {
                            lp[0] += dx;
                            lp[1] += dy;
                        }
                        if let Some(bb) = atom.label_bbox.as_mut() {
                            bb[0] += dx;
                            bb[1] += dy;
                            bb[2] += dx;
                            bb[3] += dy;
                        }
                        touched = true;
                    }
                }
                if touched {
                    frag.recompute_bbox();
                    dirty_fragments.push(frag.fragment_id);
                }
            }
        }

        for node in &mut self.graphics.nodes {
            if graphic_set.contains(&node.id) || text_set.contains(&node.id) {
                node.entity.translate(dx, dy);
                node.bbox = node.entity.bounding_box();
            }
        }

        for tb in &mut self.graphics.text_boxes {
            let tid = tb.entity_id();
            if text_set.contains(&tid) || graphic_set.contains(&tid) {
                tb.translate(dx, dy);
            }
        }

        if !dirty_fragments.is_empty() || !graphic_set.is_empty() || !text_set.is_empty() {
            self.document.theme.document_bbox = None;
        }
        dirty_fragments
    }

    /// Build a compact `HitIndex` for 0ms frontend hover/snap/marquee interaction.
    pub fn build_hit_index(&self) -> HitIndex {
        let mut atoms = Vec::with_capacity(self.topology.total_atom_count());
        let mut bonds = Vec::with_capacity(self.topology.total_bond_count());
        let mut graphics =
            Vec::with_capacity(self.graphics.nodes.len() + self.graphics.text_boxes.len());

        for frag in &self.topology.fragments {
            let fid = frag.fragment_id;
            let mut pos_by_id = HashMap::with_capacity(frag.molecule.atoms.len());
            for a in &frag.molecule.atoms {
                if !a.visible {
                    continue;
                }
                pos_by_id.insert(a.id, a.pos);
                let bounds = a.label_bbox.unwrap_or([
                    a.pos[0] - 5.5,
                    a.pos[1] - 5.5,
                    a.pos[0] + 5.5,
                    a.pos[1] + 5.5,
                ]);
                atoms.push(AtomHitEntry {
                    id: a.id,
                    fragment_id: fid,
                    pos: a.pos,
                    element: a.element.clone(),
                    bounds,
                });
            }
            for b in &frag.molecule.bonds {
                if let (Some(&p1), Some(&p2)) = (pos_by_id.get(&b.source), pos_by_id.get(&b.target))
                {
                    bonds.push(BondHitEntry {
                        id: b.id,
                        fragment_id: fid,
                        source: b.source,
                        target: b.target,
                        p1,
                        p2,
                        order: b.bond_type.order(),
                    });
                }
            }
        }

        for node in &self.graphics.nodes {
            graphics.push(GraphicHitEntry {
                id: node.id,
                kind: HitEntityKind::Graphic,
                z_index: node.z_index,
                bounds: node.bbox,
            });
        }
        for (i, tb) in self.graphics.text_boxes.iter().enumerate() {
            let z = self.graphics.text_box_zs.get(i).copied().unwrap_or(0);
            graphics.push(GraphicHitEntry {
                id: tb.entity_id(),
                kind: HitEntityKind::TextBox,
                z_index: z,
                bounds: tb.bounding_box(),
            });
        }

        HitIndex {
            atoms,
            bonds,
            graphics,
        }
    }

    /// Point hit-test directly on `XcdxDocument` (priority: Atom -> Bond -> TextBox -> Graphic).
    pub fn select_at_point(&self, x: f32, y: f32, tolerance: f32) -> SelectionHitSet {
        let pt = [x, y];
        let mut out = SelectionHitSet::default();

        // 1. Atoms (closest within tolerance)
        let mut best_atom: Option<(f32, usize)> = None;
        for frag in &self.topology.fragments {
            for a in &frag.molecule.atoms {
                if !a.visible {
                    continue;
                }
                let d = (a.pos[0] - x).hypot(a.pos[1] - y);
                if d <= tolerance && best_atom.is_none_or(|(bd, _)| d < bd) {
                    best_atom = Some((d, a.id));
                } else if let Some(bb) = a.label_bbox
                    && x >= bb[0] - 1.5
                    && x <= bb[2] + 1.5
                    && y >= bb[1] - 1.5
                    && y <= bb[3] + 1.5
                    && best_atom.is_none_or(|(bd, _)| d < bd)
                {
                    best_atom = Some((d, a.id));
                }
            }
        }
        if let Some((_, aid)) = best_atom {
            out.atom_ids.push(aid);
            return out;
        }

        // 2. Bonds
        let mut best_bond: Option<(f32, usize)> = None;
        for frag in &self.topology.fragments {
            let mut pos_by_id = HashMap::with_capacity(frag.molecule.atoms.len());
            for a in &frag.molecule.atoms {
                pos_by_id.insert(a.id, a.pos);
            }
            for b in &frag.molecule.bonds {
                if let (Some(&p1), Some(&p2)) = (pos_by_id.get(&b.source), pos_by_id.get(&b.target))
                {
                    let d = dist_to_segment(pt, p1, p2);
                    if d <= tolerance && best_bond.is_none_or(|(bd, _)| d < bd) {
                        best_bond = Some((d, b.id));
                    }
                }
            }
        }
        if let Some((_, bid)) = best_bond {
            out.bond_ids.push(bid);
            return out;
        }

        // 3. Standalone text boxes (reverse order = top-most first)
        for tb in self.graphics.text_boxes.iter().rev() {
            if tb.hit_test_point(pt, tolerance) {
                out.text_ids.push(tb.entity_id());
                return out;
            }
        }

        // 4. CAD / BioDraw graphics (highest Z first, hollow bracket/rect boundaries respected)
        let mut best_gfx: Option<(usize, usize)> = None;
        for node in &self.graphics.nodes {
            if node.entity.hit_test_point(pt, tolerance)
                && best_gfx.is_none_or(|(bz, _)| node.z_index >= bz)
            {
                best_gfx = Some((node.z_index, node.id));
            }
        }
        if let Some((_, gid)) = best_gfx {
            out.graphic_ids.push(gid);
        }
        out
    }

    /// Rectangular marquee selection directly on `XcdxDocument`.
    pub fn select_in_rect(
        &self,
        min_x: f32,
        min_y: f32,
        max_x: f32,
        max_y: f32,
    ) -> SelectionHitSet {
        let rect = [
            min_x.min(max_x),
            min_y.min(max_y),
            min_x.max(max_x),
            min_y.max(max_y),
        ];
        let mut out = SelectionHitSet::default();
        for frag in &self.topology.fragments {
            let mut pos_by_id = HashMap::with_capacity(frag.molecule.atoms.len());
            for a in &frag.molecule.atoms {
                pos_by_id.insert(a.id, a.pos);
                if a.visible && a.hit_test_rect(rect) {
                    out.atom_ids.push(a.id);
                }
            }
            for b in &frag.molecule.bonds {
                if let (Some(&p1), Some(&p2)) = (pos_by_id.get(&b.source), pos_by_id.get(&b.target))
                    && line_intersects_rect(p1, p2, rect)
                {
                    out.bond_ids.push(b.id);
                }
            }
        }
        for node in &self.graphics.nodes {
            if node.entity.hit_test_rect(rect) {
                out.graphic_ids.push(node.id);
            }
        }
        for tb in &self.graphics.text_boxes {
            if tb.hit_test_rect(rect) {
                out.text_ids.push(tb.entity_id());
            }
        }
        out
    }

    /// Polygonal lasso selection directly on `XcdxDocument`.
    pub fn select_in_polygon(&self, polygon: &[[f32; 2]]) -> SelectionHitSet {
        let mut out = SelectionHitSet::default();
        if polygon.len() < 3 {
            return out;
        }
        for frag in &self.topology.fragments {
            let mut pos_by_id = HashMap::with_capacity(frag.molecule.atoms.len());
            for a in &frag.molecule.atoms {
                pos_by_id.insert(a.id, a.pos);
                if a.visible && is_point_in_polygon(a.pos, polygon) {
                    out.atom_ids.push(a.id);
                }
            }
            for b in &frag.molecule.bonds {
                if let (Some(&p1), Some(&p2)) = (pos_by_id.get(&b.source), pos_by_id.get(&b.target))
                    && line_intersects_polygon(p1, p2, polygon)
                {
                    out.bond_ids.push(b.id);
                }
            }
        }
        for node in &self.graphics.nodes {
            if node.entity.hit_test_polygon(polygon) {
                out.graphic_ids.push(node.id);
            }
        }
        for tb in &self.graphics.text_boxes {
            if tb.hit_test_polygon(polygon) {
                out.text_ids.push(tb.entity_id());
            }
        }
        out
    }
}
