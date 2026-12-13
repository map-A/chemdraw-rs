//! Exact Reversible `XcdxDiff` Algebra & Incremental `SceneDiff` Compiler
//!
//! Guarantees mathematical invertibility (`apply(invert(diff)) == identity`) with zero
//! full-document cloning on localized edits, plus `tx_group_id` gesture coalescing.

use chemdraw_render::{RenderScene, SceneNode, compile_fragment_scene_nodes};
use chemdraw_xcdx::{
    ElementGroup, GraphicEntity, HitIndex, Selectable, XcdxDocument, XcdxDocumentConfig,
    XcdxFragment, XcdxGraphicNode,
};
use serde::{Deserialize, Serialize};
use std::collections::BTreeSet;

/// Pure coordinate delta (`invert()` negates `(dx, dy)` in $O(1)$ without cloning topologies).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct TranslationDelta {
    pub atom_ids: Vec<usize>,
    pub graphic_ids: Vec<usize>,
    pub text_ids: Vec<usize>,
    pub dx: f32,
    pub dy: f32,
}

impl TranslationDelta {
    pub fn invert(&self) -> Self {
        Self {
            atom_ids: self.atom_ids.clone(),
            graphic_ids: self.graphic_ids.clone(),
            text_ids: self.text_ids.clone(),
            dx: -self.dx,
            dy: -self.dy,
        }
    }
}

/// Per-fragment structural patch (touches ONLY modified connected components).
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum FragmentMutation {
    Added {
        index: usize,
        fragment: XcdxFragment,
    },
    Removed {
        index: usize,
        fragment: XcdxFragment,
    },
    Updated {
        fragment_id: usize,
        before: XcdxFragment,
        after: XcdxFragment,
    },
}

impl FragmentMutation {
    pub fn invert(&self) -> Self {
        match self {
            Self::Added { index, fragment } => Self::Removed {
                index: *index,
                fragment: fragment.clone(),
            },
            Self::Removed { index, fragment } => Self::Added {
                index: *index,
                fragment: fragment.clone(),
            },
            Self::Updated {
                fragment_id,
                before,
                after,
            } => Self::Updated {
                fragment_id: *fragment_id,
                before: after.clone(),
                after: before.clone(),
            },
        }
    }
}

/// Fine-grained CAD graphic / text annotation / group patch.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub enum GraphicMutation {
    AddedNode {
        index: usize,
        node: XcdxGraphicNode,
    },
    RemovedNode {
        index: usize,
        node: XcdxGraphicNode,
    },
    UpdatedNode {
        id: usize,
        before: XcdxGraphicNode,
        after: XcdxGraphicNode,
    },
    AddedTextBox {
        index: usize,
        entity: GraphicEntity,
        z: Option<usize>,
    },
    RemovedTextBox {
        index: usize,
        entity: GraphicEntity,
        z: Option<usize>,
    },
    UpdatedTextBox {
        index: usize,
        before: GraphicEntity,
        after: GraphicEntity,
    },
    UpdatedTextBoxZ {
        index: usize,
        before: usize,
        after: usize,
    },
    GroupsChanged {
        before: Vec<ElementGroup>,
        after: Vec<ElementGroup>,
    },
}

impl GraphicMutation {
    pub fn invert(&self) -> Self {
        match self {
            Self::AddedNode { index, node } => Self::RemovedNode {
                index: *index,
                node: node.clone(),
            },
            Self::RemovedNode { index, node } => Self::AddedNode {
                index: *index,
                node: node.clone(),
            },
            Self::UpdatedNode { id, before, after } => Self::UpdatedNode {
                id: *id,
                before: after.clone(),
                after: before.clone(),
            },
            Self::AddedTextBox { index, entity, z } => Self::RemovedTextBox {
                index: *index,
                entity: entity.clone(),
                z: *z,
            },
            Self::RemovedTextBox { index, entity, z } => Self::AddedTextBox {
                index: *index,
                entity: entity.clone(),
                z: *z,
            },
            Self::UpdatedTextBox {
                index,
                before,
                after,
            } => Self::UpdatedTextBox {
                index: *index,
                before: after.clone(),
                after: before.clone(),
            },
            Self::UpdatedTextBoxZ {
                index,
                before,
                after,
            } => Self::UpdatedTextBoxZ {
                index: *index,
                before: *after,
                after: *before,
            },
            Self::GroupsChanged { before, after } => Self::GroupsChanged {
                before: after.clone(),
                after: before.clone(),
            },
        }
    }
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct DocConfigMutation {
    pub before: Box<XcdxDocumentConfig>,
    pub after: Box<XcdxDocumentConfig>,
}

impl DocConfigMutation {
    pub fn invert(&self) -> Self {
        Self {
            before: self.after.clone(),
            after: self.before.clone(),
        }
    }
}

/// Atomic, reversible structural diff over `XcdxDocument`.
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct XcdxDiff {
    pub label: String,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub tx_group_id: Option<String>,
    #[serde(default)]
    pub fragments: Vec<FragmentMutation>,
    #[serde(default)]
    pub graphics: Vec<GraphicMutation>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub translation: Option<TranslationDelta>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub doc_config: Option<DocConfigMutation>,
    pub prev_next_entity_id: usize,
    pub after_next_entity_id: usize,
    pub prev_next_z_index: usize,
    pub after_next_z_index: usize,
}

impl XcdxDiff {
    pub fn empty(doc: &XcdxDocument, label: impl Into<String>) -> Self {
        Self {
            label: label.into(),
            tx_group_id: None,
            fragments: Vec::new(),
            graphics: Vec::new(),
            translation: None,
            doc_config: None,
            prev_next_entity_id: doc.next_entity_id,
            after_next_entity_id: doc.next_entity_id,
            prev_next_z_index: doc.next_z_index,
            after_next_z_index: doc.next_z_index,
        }
    }

    pub fn is_noop(&self) -> bool {
        self.fragments.is_empty()
            && self.graphics.is_empty()
            && self.translation.is_none()
            && self.doc_config.is_none()
    }

    /// Construct the exact mathematical inverse diff.
    pub fn invert(&self) -> Self {
        let fragments = self.fragments.iter().rev().map(|m| m.invert()).collect();
        let graphics = self.graphics.iter().rev().map(|m| m.invert()).collect();
        Self {
            label: self.label.clone(),
            tx_group_id: self.tx_group_id.clone(),
            fragments,
            graphics,
            translation: self.translation.as_ref().map(|t| t.invert()),
            doc_config: self.doc_config.as_ref().map(|c| c.invert()),
            prev_next_entity_id: self.after_next_entity_id,
            after_next_entity_id: self.prev_next_entity_id,
            prev_next_z_index: self.after_next_z_index,
            after_next_z_index: self.prev_next_z_index,
        }
    }

    /// Coalesce consecutive interactive drag frames sharing the same `tx_group_id` into 1 Undo step.
    pub fn try_coalesce(&mut self, newer: Self) -> Result<(), Self> {
        let Some(ref gid) = self.tx_group_id else {
            return Err(newer);
        };
        if newer.tx_group_id.as_ref() != Some(gid) {
            return Err(newer);
        }

        // Case 1: Pure coordinate translation drag coalescing
        if self.fragments.is_empty()
            && self.graphics.is_empty()
            && self.doc_config.is_none()
            && newer.fragments.is_empty()
            && newer.graphics.is_empty()
            && newer.doc_config.is_none()
            && let (Some(t1), Some(t2)) = (&mut self.translation, &newer.translation)
            && t1.atom_ids == t2.atom_ids
            && t1.graphic_ids == t2.graphic_ids
            && t1.text_ids == t2.text_ids
        {
            t1.dx += t2.dx;
            t1.dy += t2.dy;
            self.after_next_entity_id = newer.after_next_entity_id;
            self.after_next_z_index = newer.after_next_z_index;
            return Ok(());
        }

        // Case 2: Continuous fragment transform / 3D rotation on identical fragment IDs
        if self.translation.is_none()
            && newer.translation.is_none()
            && self.graphics.is_empty()
            && newer.graphics.is_empty()
            && self.doc_config.is_none()
            && newer.doc_config.is_none()
            && self.fragments.len() == newer.fragments.len()
        {
            let mut merged_frags = Vec::with_capacity(self.fragments.len());
            let mut all_match = true;
            for (m1, m2) in self.fragments.iter().zip(newer.fragments.iter()) {
                if let (
                    FragmentMutation::Updated {
                        fragment_id: f1,
                        before,
                        ..
                    },
                    FragmentMutation::Updated {
                        fragment_id: f2,
                        after,
                        ..
                    },
                ) = (m1, m2)
                    && f1 == f2
                {
                    merged_frags.push(FragmentMutation::Updated {
                        fragment_id: *f1,
                        before: before.clone(),
                        after: after.clone(),
                    });
                } else {
                    all_match = false;
                    break;
                }
            }
            if all_match {
                self.fragments = merged_frags;
                self.after_next_entity_id = newer.after_next_entity_id;
                self.after_next_z_index = newer.after_next_z_index;
                return Ok(());
            }
        }

        // Case 3: Explicit batched composite command (`batch:` prefix)
        if let Some(gid) = self.tx_group_id.as_deref()
            && gid.starts_with("batch:")
            && self.translation.is_none()
            && newer.translation.is_none()
            && self.doc_config.is_none()
            && newer.doc_config.is_none()
        {
            self.fragments.extend(newer.fragments);
            self.graphics.extend(newer.graphics);
            self.after_next_entity_id = newer.after_next_entity_id;
            self.after_next_z_index = newer.after_next_z_index;
            return Ok(());
        }

        Err(newer)
    }

    /// Apply this diff forward onto `doc` (used by `redo` and `undo` via `diff.invert()`).
    pub fn apply_to(&self, doc: &mut XcdxDocument) {
        if let Some(ref cfg) = self.doc_config {
            doc.document = (*cfg.after).clone();
        }
        if let Some(ref tr) = self.translation {
            doc.translate_entities(&tr.atom_ids, &tr.graphic_ids, &tr.text_ids, tr.dx, tr.dy);
        }
        for fm in &self.fragments {
            match fm {
                FragmentMutation::Added { index, fragment } => {
                    let pos = (*index).min(doc.topology.fragments.len());
                    doc.topology.fragments.insert(pos, fragment.clone());
                }
                FragmentMutation::Removed { fragment, .. } => {
                    doc.topology
                        .fragments
                        .retain(|f| f.fragment_id != fragment.fragment_id);
                }
                FragmentMutation::Updated {
                    fragment_id, after, ..
                } => {
                    if let Some(slot) = doc.topology.find_fragment_by_id_mut(*fragment_id) {
                        *slot = after.clone();
                    }
                }
            }
        }
        for (i, frag) in doc.topology.fragments.iter_mut().enumerate() {
            frag.fragment_index = i;
        }

        for gm in &self.graphics {
            match gm {
                GraphicMutation::AddedNode { index, node } => {
                    let pos = (*index).min(doc.graphics.nodes.len());
                    doc.graphics.nodes.insert(pos, node.clone());
                }
                GraphicMutation::RemovedNode { node, .. } => {
                    doc.graphics.nodes.retain(|n| n.id != node.id);
                }
                GraphicMutation::UpdatedNode { id, after, .. } => {
                    if let Some(slot) = doc.graphics.nodes.iter_mut().find(|n| n.id == *id) {
                        *slot = after.clone();
                    }
                }
                GraphicMutation::AddedTextBox { index, entity, z } => {
                    let pos = (*index).min(doc.graphics.text_boxes.len());
                    doc.graphics.text_boxes.insert(pos, entity.clone());
                    if z.is_some() || !doc.graphics.text_box_zs.is_empty() {
                        while doc.graphics.text_box_zs.len() + 1 < doc.graphics.text_boxes.len() {
                            doc.graphics.text_box_zs.push(0);
                        }
                        let z_pos = pos.min(doc.graphics.text_box_zs.len());
                        doc.graphics.text_box_zs.insert(z_pos, z.unwrap_or(0));
                    }
                }
                GraphicMutation::RemovedTextBox { entity, .. } => {
                    let tid = entity.entity_id();
                    if let Some(pos) = doc
                        .graphics
                        .text_boxes
                        .iter()
                        .position(|t| t.entity_id() == tid)
                    {
                        doc.graphics.text_boxes.remove(pos);
                        if pos < doc.graphics.text_box_zs.len() {
                            doc.graphics.text_box_zs.remove(pos);
                        }
                    }
                }
                GraphicMutation::UpdatedTextBox { index, after, .. } => {
                    if let Some(slot) = doc.graphics.text_boxes.get_mut(*index) {
                        *slot = after.clone();
                    }
                }
                GraphicMutation::UpdatedTextBoxZ { index, after, .. } => {
                    if *index < doc.graphics.text_boxes.len() {
                        if doc.graphics.text_box_zs.len() < doc.graphics.text_boxes.len() {
                            doc.graphics
                                .text_box_zs
                                .resize(doc.graphics.text_boxes.len(), 0);
                        }
                        doc.graphics.text_box_zs[*index] = *after;
                    }
                }
                GraphicMutation::GroupsChanged { after, .. } => {
                    doc.graphics.groups = after.clone();
                }
            }
        }

        doc.next_entity_id = self.after_next_entity_id;
        doc.next_z_index = self.after_next_z_index;
        chemdraw_algorithms::refresh_xcdx_derived_metadata(doc);
    }
}

/// Pre-compiled vector scene nodes for a single molecular `fragment_id`
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct FragmentSceneBucket {
    pub fragment_id: usize,
    pub bbox: [f32; 4],
    pub nodes: Vec<SceneNode>,
}

/// Incremental `SceneDiff` returned by `CommandCenter` in $O(|\text{dirty\_fragments}|)$
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SceneDiff {
    pub is_full_replace: bool,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub full_scene: Option<RenderScene>,
    #[serde(default)]
    pub upserted_fragments: Vec<FragmentSceneBucket>,
    #[serde(default)]
    pub removed_fragment_ids: Vec<usize>,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub graphics_nodes: Option<Vec<SceneNode>>,
    pub bounds: [f32; 4],
    pub bg_color: [f32; 3],
    pub default_color: [f32; 3],
    pub hit_index: HitIndex,
}

/// Compute the union bounding box across all fragments, graphics, and text boxes.
pub fn compute_document_bounds(doc: &XcdxDocument) -> [f32; 4] {
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    let mut expand = |b: [f32; 4]| {
        if b[0].is_finite() && b[1].is_finite() && b[2].is_finite() && b[3].is_finite() {
            min_x = min_x.min(b[0]).min(b[2]);
            min_y = min_y.min(b[1]).min(b[3]);
            max_x = max_x.max(b[0]).max(b[2]);
            max_y = max_y.max(b[1]).max(b[3]);
        }
    };
    for frag in &doc.topology.fragments {
        if !frag.molecule.atoms.is_empty() {
            expand(frag.bbox);
        }
    }
    for node in &doc.graphics.nodes {
        expand(node.bbox);
    }
    for tb in &doc.graphics.text_boxes {
        expand(tb.bounding_box());
    }
    if min_x.is_finite() && min_y.is_finite() && max_x.is_finite() && max_y.is_finite() {
        [min_x, min_y, max_x, max_y]
    } else {
        doc.document.page.bounds
    }
}

/// Compile ONLY the non-fragment CAD graphic + standalone text box `SceneNode`s of `doc`.
pub fn compile_graphics_only_nodes(doc: &XcdxDocument) -> Vec<SceneNode> {
    let g_doc = XcdxDocument {
        manifest: doc.manifest.clone(),
        document: doc.document.clone(),
        topology: Default::default(),
        graphics: doc.graphics.clone(),
        reactions: Default::default(),
        properties: Default::default(),
        image_assets: doc.image_assets.clone(),
        extra_entries: Default::default(),
        next_entity_id: doc.next_entity_id,
        next_z_index: doc.next_z_index,
    };
    chemdraw_render::build_render_scene(&g_doc, &[]).nodes
}

/// Build a full `SceneDiff` in a single pass (used on `open` or global style/theme change).
pub fn build_full_scene_diff(doc: &XcdxDocument) -> SceneDiff {
    let mut buckets = Vec::with_capacity(doc.topology.fragments.len());
    for frag in &doc.topology.fragments {
        buckets.push(FragmentSceneBucket {
            fragment_id: frag.fragment_id,
            bbox: frag.bbox,
            nodes: compile_fragment_scene_nodes(doc, frag.fragment_id, &[]),
        });
    }
    let graphics_nodes = Some(compile_graphics_only_nodes(doc));
    SceneDiff {
        is_full_replace: true,
        bounds: compute_document_bounds(doc),
        bg_color: doc.document.theme.bg_rgb,
        default_color: doc.document.theme.fg_rgb,
        full_scene: None,
        upserted_fragments: buckets,
        removed_fragment_ids: Vec::new(),
        graphics_nodes,
        hit_index: doc.build_hit_index(),
    }
}

/// Build an incremental `O(|dirty_fragments|)` `SceneDiff` from an applied `XcdxDiff`!
pub fn build_incremental_scene_diff(doc: &XcdxDocument, diff: &XcdxDiff) -> SceneDiff {
    if diff.doc_config.is_some() {
        return build_full_scene_diff(doc);
    }

    let mut dirty_frag_ids = BTreeSet::new();
    let mut removed_frag_ids = BTreeSet::new();
    let mut graphics_dirty = !diff.graphics.is_empty();

    if let Some(ref tr) = diff.translation {
        for &aid in &tr.atom_ids {
            if let Some(fidx) = doc.topology.find_atom_fragment_index(aid) {
                dirty_frag_ids.insert(doc.topology.fragments[fidx].fragment_id);
            }
        }
        if !tr.graphic_ids.is_empty() || !tr.text_ids.is_empty() {
            graphics_dirty = true;
        }
    }

    for fm in &diff.fragments {
        match fm {
            FragmentMutation::Added { fragment, .. } => {
                dirty_frag_ids.insert(fragment.fragment_id);
                removed_frag_ids.remove(&fragment.fragment_id);
            }
            FragmentMutation::Removed { fragment, .. } => {
                dirty_frag_ids.remove(&fragment.fragment_id);
                removed_frag_ids.insert(fragment.fragment_id);
            }
            FragmentMutation::Updated { fragment_id, .. } => {
                dirty_frag_ids.insert(*fragment_id);
            }
        }
    }

    let mut upserted_fragments = Vec::with_capacity(dirty_frag_ids.len());
    for fid in dirty_frag_ids {
        if let Some(frag) = doc.topology.find_fragment_by_id(fid) {
            upserted_fragments.push(FragmentSceneBucket {
                fragment_id: fid,
                bbox: frag.bbox,
                nodes: compile_fragment_scene_nodes(doc, fid, &[]),
            });
        }
    }

    let graphics_nodes = if graphics_dirty {
        Some(compile_graphics_only_nodes(doc))
    } else {
        None
    };

    let bounds = compute_document_bounds(doc);

    SceneDiff {
        is_full_replace: false,
        full_scene: None,
        upserted_fragments,
        removed_fragment_ids: removed_frag_ids.into_iter().collect(),
        graphics_nodes,
        bounds,
        bg_color: doc.document.theme.bg_rgb,
        default_color: doc.document.theme.fg_rgb,
        hit_index: doc.build_hit_index(),
    }
}
