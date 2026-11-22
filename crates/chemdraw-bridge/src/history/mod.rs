//! ChemDraw CAD Document Transaction Engine & History Manager
//!
//! Provides atomic reversible operations (TransactionOp), undo/redo stacks,
//! and thread-safe multi-document session management directly on `chemdraw_bridge::model::Molecule`.

use crate::cdxml::SelectionResult;
use crate::model::{
    Atom, Bond, BondType, CdxmlDocument, DrawingBracket, DrawingShape, ElementGroup, Molecule, ReactionArrow,
    TextAnnotation,
};
use serde::{Deserialize, Serialize};
use std::collections::{HashMap, HashSet};
use std::sync::{LazyLock, Mutex};

/// Atomic transaction operation on a chemical CAD document.
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
#[serde(tag = "type", content = "payload")]
pub enum TransactionOp {
    AddAtom(Atom),
    RemoveAtom {
        atom: Atom,
        removed_bonds: Vec<Bond>,
    },
    MoveAtoms {
        /// Vector of (atom_id, dx, dy)
        deltas: Vec<(usize, f32, f32)>,
    },
    SetAtomElement {
        id: usize,
        prev: String,
        next: String,
    },
    SetAtomPos {
        id: usize,
        prev: [f32; 2],
        next: [f32; 2],
    },
    SetAtomCharge {
        id: usize,
        prev: i8,
        next: i8,
    },
    AddBond(Bond),
    RemoveBond(Bond),
    SetBondType {
        id: usize,
        prev: BondType,
        next: BondType,
    },
    AddArrow(ReactionArrow),
    RemoveArrow(ReactionArrow),
    AddBracket(DrawingBracket),
    RemoveBracket(DrawingBracket),
    AddText(TextAnnotation),
    RemoveText(TextAnnotation),
    MoveTexts {
        deltas: Vec<(usize, f32, f32)>,
    },
    AddShape(DrawingShape),
    RemoveShape(DrawingShape),
    MoveShapes {
        deltas: Vec<(usize, f32, f32)>,
    },
    AddGroup(ElementGroup),
    RemoveGroup(ElementGroup),
    SetFullMolecule {
        prev: Box<Molecule>,
        next: Box<Molecule>,
    },
    RotateAtoms3D {
        /// Vector of (atom_id, prev_pos3d [x, y, z], next_pos3d [x, y, z])
        deltas: Vec<(usize, [f32; 3], [f32; 3])>,
    },
    SetPerspective {
        atom_ids: Vec<usize>,
        bond_ids: Vec<usize>,
        prev_show: bool,
        next_show: bool,
    },
    FlattenAtoms {
        /// Vector of (atom_id, prev_pos3d [x, y, z], next_pos2d [x, y])
        atoms: Vec<(usize, [f32; 3], [f32; 2])>,
    },
    TranslateSelection {
        atom_ids: Vec<usize>,
        graphic_ids: Vec<usize>,
        text_ids: Vec<usize>,
        dx: f32,
        dy: f32,
    },
    Batch(Vec<TransactionOp>),
}

impl TransactionOp {
    /// Creates a RemoveAtom operation by capturing the existing atom and all its connected bonds.
    pub fn remove_atom_with_bonds(atom_id: usize, mol: &Molecule) -> Option<Self> {
        let atom = mol.get_atom(atom_id)?.clone();
        let removed_bonds: Vec<Bond> = mol
            .bonds
            .iter()
            .filter(|b| b.contains_atom(atom_id))
            .cloned()
            .collect();
        Some(Self::RemoveAtom { atom, removed_bonds })
    }

    /// Applies this operation mutating the target molecule.
    pub fn apply(&self, mol: &mut Molecule) {
        match self {
            Self::AddAtom(atom) => {
                if let Some(pos) = mol.atoms.iter().position(|a| a.id == atom.id) {
                    mol.atoms[pos] = atom.clone();
                } else {
                    mol.restore_atom(atom.clone());
                }
            }
            Self::RemoveAtom { atom, .. } => {
                mol.remove_atom(atom.id);
            }
            Self::MoveAtoms { deltas } => {
                for (id, dx, dy) in deltas {
                    if let Some(a) = mol.get_atom_mut(*id) {
                        a.pos[0] += dx;
                        a.pos[1] += dy;
                    }
                }
            }
            Self::SetAtomElement { id, next, .. } => {
                if let Some(a) = mol.get_atom_mut(*id) {
                    a.element = next.clone();
                }
            }
            Self::SetAtomPos { id, next, .. } => {
                if let Some(a) = mol.get_atom_mut(*id) {
                    a.pos = *next;
                }
            }
            Self::SetAtomCharge { id, next, .. } => {
                if let Some(a) = mol.get_atom_mut(*id) {
                    a.charge = *next;
                }
            }
            Self::AddBond(bond) => {
                if let Some(pos) = mol.bonds.iter().position(|b| b.id == bond.id) {
                    mol.bonds[pos] = bond.clone();
                } else {
                    mol.restore_bond(bond.clone());
                }
            }
            Self::RemoveBond(bond) => {
                mol.remove_bond(bond.id);
            }
            Self::SetBondType { id, next, .. } => {
                if let Some(b) = mol.get_bond_mut(*id) {
                    b.bond_type = *next;
                }
            }
            Self::AddArrow(arrow) => {
                if let Some(pos) = mol.arrows.iter().position(|a| a.id == arrow.id) {
                    mol.arrows[pos] = arrow.clone();
                } else {
                    mol.arrows.push(arrow.clone());
                }
            }
            Self::RemoveArrow(arrow) => {
                mol.arrows.retain(|a| a.id != arrow.id);
            }
            Self::AddBracket(bracket) => {
                if let Some(pos) = mol.brackets.iter().position(|b| b.id == bracket.id) {
                    mol.brackets[pos] = bracket.clone();
                } else {
                    mol.brackets.push(bracket.clone());
                }
            }
            Self::RemoveBracket(bracket) => {
                mol.brackets.retain(|b| b.id != bracket.id);
            }
            Self::AddText(text) => {
                if let Some(pos) = mol.texts.iter().position(|t| t.id == text.id) {
                    mol.texts[pos] = text.clone();
                } else {
                    mol.texts.push(text.clone());
                }
            }
            Self::RemoveText(text) => {
                mol.texts.retain(|t| t.id != text.id);
            }
            Self::MoveTexts { deltas } => {
                for (id, dx, dy) in deltas {
                    if let Some(t) = mol.texts.iter_mut().find(|t| t.id == *id) {
                        t.pos[0] += dx;
                        t.pos[1] += dy;
                    }
                }
            }
            Self::AddShape(shape) => {
                if let Some(pos) = mol.shapes.iter().position(|s| s.id == shape.id) {
                    mol.shapes[pos] = shape.clone();
                } else {
                    mol.shapes.push(shape.clone());
                }
            }
            Self::RemoveShape(shape) => {
                mol.shapes.retain(|s| s.id != shape.id);
            }
            Self::MoveShapes { deltas } => {
                for (id, dx, dy) in deltas {
                    if let Some(s) = mol.shapes.iter_mut().find(|s| s.id == *id) {
                        s.start_pos[0] += dx;
                        s.start_pos[1] += dy;
                        s.end_pos[0] += dx;
                        s.end_pos[1] += dy;
                    }
                }
            }
            Self::AddGroup(group) => {
                if let Some(pos) = mol.groups.iter().position(|g| g.id == group.id) {
                    mol.groups[pos] = group.clone();
                } else {
                    mol.groups.push(group.clone());
                }
            }
            Self::RemoveGroup(group) => {
                mol.groups.retain(|g| g.id != group.id);
            }
            Self::SetFullMolecule { next, .. } => {
                *mol = (**next).clone();
            }
            Self::RotateAtoms3D { deltas } => {
                for (id, _prev, next) in deltas {
                    if let Some(a) = mol.get_atom_mut(*id) {
                        a.pos = [next[0], next[1]];
                        a.pos_z = Some(next[2]);
                        a.show_perspective = Some(true);
                    }
                }
            }
            Self::SetPerspective {
                atom_ids,
                bond_ids,
                next_show,
                ..
            } => {
                for id in atom_ids {
                    if let Some(a) = mol.get_atom_mut(*id) {
                        a.show_perspective = Some(*next_show);
                    }
                }
                for id in bond_ids {
                    if let Some(b) = mol.get_bond_mut(*id) {
                        b.show_perspective = Some(*next_show);
                    }
                }
            }
            Self::FlattenAtoms { atoms } => {
                for (id, _prev, next2d) in atoms {
                    if let Some(a) = mol.get_atom_mut(*id) {
                        a.pos = *next2d;
                        a.pos_z = None;
                    }
                }
            }
            Self::TranslateSelection {
                atom_ids,
                graphic_ids,
                text_ids,
                dx,
                dy,
            } => {
                crate::selection::translate_selection_in_molecule(
                    mol,
                    atom_ids,
                    graphic_ids,
                    text_ids,
                    *dx,
                    *dy,
                );
            }
            Self::Batch(ops) => {
                for op in ops {
                    op.apply(mol);
                }
            }
        }
    }

    /// Computes the exact mathematical inverse of this operation.
    pub fn inverse(&self) -> Self {
        match self {
            Self::AddAtom(atom) => Self::RemoveAtom {
                atom: atom.clone(),
                removed_bonds: Vec::new(),
            },
            Self::RemoveAtom { atom, removed_bonds } => {
                let mut ops = vec![Self::AddAtom(atom.clone())];
                for b in removed_bonds {
                    ops.push(Self::AddBond(b.clone()));
                }
                Self::Batch(ops)
            }
            Self::MoveAtoms { deltas } => Self::MoveAtoms {
                deltas: deltas.iter().map(|(id, dx, dy)| (*id, -dx, -dy)).collect(),
            },
            Self::SetAtomElement { id, prev, next } => Self::SetAtomElement {
                id: *id,
                prev: next.clone(),
                next: prev.clone(),
            },
            Self::SetAtomPos { id, prev, next } => Self::SetAtomPos {
                id: *id,
                prev: *next,
                next: *prev,
            },
            Self::SetAtomCharge { id, prev, next } => Self::SetAtomCharge {
                id: *id,
                prev: *next,
                next: *prev,
            },
            Self::AddBond(bond) => Self::RemoveBond(bond.clone()),
            Self::RemoveBond(bond) => Self::AddBond(bond.clone()),
            Self::SetBondType { id, prev, next } => Self::SetBondType {
                id: *id,
                prev: *next,
                next: *prev,
            },
            Self::AddArrow(arrow) => Self::RemoveArrow(arrow.clone()),
            Self::RemoveArrow(arrow) => Self::AddArrow(arrow.clone()),
            Self::AddBracket(bracket) => Self::RemoveBracket(bracket.clone()),
            Self::RemoveBracket(bracket) => Self::AddBracket(bracket.clone()),
            Self::AddText(text) => Self::RemoveText(text.clone()),
            Self::RemoveText(text) => Self::AddText(text.clone()),
            Self::MoveTexts { deltas } => Self::MoveTexts {
                deltas: deltas.iter().map(|(id, dx, dy)| (*id, -dx, -dy)).collect(),
            },
            Self::AddShape(shape) => Self::RemoveShape(shape.clone()),
            Self::RemoveShape(shape) => Self::AddShape(shape.clone()),
            Self::MoveShapes { deltas } => Self::MoveShapes {
                deltas: deltas.iter().map(|(id, dx, dy)| (*id, -dx, -dy)).collect(),
            },
            Self::AddGroup(group) => Self::RemoveGroup(group.clone()),
            Self::RemoveGroup(group) => Self::AddGroup(group.clone()),
            Self::SetFullMolecule { prev, next } => Self::SetFullMolecule {
                prev: next.clone(),
                next: prev.clone(),
            },
            Self::RotateAtoms3D { deltas } => Self::RotateAtoms3D {
                deltas: deltas
                    .iter()
                    .map(|(id, prev, next)| (*id, *next, *prev))
                    .collect(),
            },
            Self::SetPerspective {
                atom_ids,
                bond_ids,
                prev_show,
                next_show,
            } => Self::SetPerspective {
                atom_ids: atom_ids.clone(),
                bond_ids: bond_ids.clone(),
                prev_show: *next_show,
                next_show: *prev_show,
            },
            Self::FlattenAtoms { atoms } => {
                let deltas = atoms
                    .iter()
                    .map(|(id, prev3d, next2d)| (*id, [next2d[0], next2d[1], 0.0], *prev3d))
                    .collect();
                Self::RotateAtoms3D { deltas }
            }
            Self::TranslateSelection {
                atom_ids,
                graphic_ids,
                text_ids,
                dx,
                dy,
            } => Self::TranslateSelection {
                atom_ids: atom_ids.clone(),
                graphic_ids: graphic_ids.clone(),
                text_ids: text_ids.clone(),
                dx: -*dx,
                dy: -*dy,
            },
            Self::Batch(ops) => Self::Batch(ops.iter().rev().map(|op| op.inverse()).collect()),
        }
    }

    /// Verifies if this operation is allowed under the current document's capability constraint.
    pub fn is_allowed_under_capability(&self, cap: crate::codec::DocumentCapability) -> bool {
        match cap {
            crate::codec::DocumentCapability::CadFull => true,
            crate::codec::DocumentCapability::ReactionOnly => !matches!(
                self,
                TransactionOp::AddBracket(_)
                    | TransactionOp::AddShape(_)
                    | TransactionOp::AddGroup(_)
            ),
            crate::codec::DocumentCapability::MoleculeOnly => !matches!(
                self,
                TransactionOp::AddArrow(_)
                    | TransactionOp::AddBracket(_)
                    | TransactionOp::AddText(_)
                    | TransactionOp::AddShape(_)
                    | TransactionOp::AddGroup(_)
            ),
        }
    }
}

const DEFAULT_MAX_HISTORY_DEPTH: usize = 1000;

/// High-performance transaction history stack for a single document.
#[derive(Debug, Clone)]
pub struct TransactionManager {
    undo_stack: Vec<TransactionOp>,
    redo_stack: Vec<TransactionOp>,
    max_depth: usize,
}

impl Default for TransactionManager {
    fn default() -> Self {
        Self::new()
    }
}

impl TransactionManager {
    pub fn new() -> Self {
        Self::with_capacity(DEFAULT_MAX_HISTORY_DEPTH)
    }

    pub fn with_capacity(max_depth: usize) -> Self {
        Self {
            undo_stack: Vec::new(),
            redo_stack: Vec::new(),
            max_depth,
        }
    }

    #[inline]
    pub fn can_undo(&self) -> bool {
        !self.undo_stack.is_empty()
    }

    #[inline]
    pub fn can_redo(&self) -> bool {
        !self.redo_stack.is_empty()
    }

    #[inline]
    pub fn undo_count(&self) -> usize {
        self.undo_stack.len()
    }

    #[inline]
    pub fn redo_count(&self) -> usize {
        self.redo_stack.len()
    }

    /// Pushes an operation onto the undo stack and clears redo history.
    pub fn push(&mut self, op: TransactionOp) {
        self.undo_stack.push(op);
        if self.undo_stack.len() > self.max_depth {
            self.undo_stack.remove(0);
        }
        self.redo_stack.clear();
    }

    /// Records a full molecule snapshot delta if previous and next states differ.
    pub fn push_snapshot(&mut self, prev: &Molecule, next: &Molecule) -> bool {
        if prev == next {
            return false;
        }
        self.push(TransactionOp::SetFullMolecule {
            prev: Box::new(prev.clone()),
            next: Box::new(next.clone()),
        });
        true
    }

    /// Reverts the top transaction on the undo stack and moves it to the redo stack.
    pub fn undo(&mut self, mol: &mut Molecule) -> bool {
        let op = match self.undo_stack.pop() {
            Some(o) => o,
            None => return false,
        };
        let inv = op.inverse();
        inv.apply(mol);
        self.redo_stack.push(op);
        true
    }

    /// Reapplies the top transaction on the redo stack and moves it to the undo stack.
    pub fn redo(&mut self, mol: &mut Molecule) -> bool {
        let op = match self.redo_stack.pop() {
            Some(o) => o,
            None => return false,
        };
        op.apply(mol);
        self.undo_stack.push(op);
        true
    }

    /// Clears both undo and redo stacks.
    pub fn clear(&mut self) {
        self.undo_stack.clear();
        self.redo_stack.clear();
    }
}

/// DTO representing the Skia rasterized bitmap and coordinate bounds of a document.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DocumentRasterDto {
    pub png_bytes: Vec<u8>,
    pub bounds: [f32; 4],
    pub page_bounds: [f32; 4],
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub cdxml: Option<String>,
}

/// DTO representing document state returned to Tauri IPC / frontend.
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DocumentStateDto {
    pub molecule: Molecule,
    pub can_undo: bool,
    pub can_redo: bool,
    pub undo_count: usize,
    pub redo_count: usize,
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub raster: Option<DocumentRasterDto>,
    #[serde(default)]
    pub capability: Option<crate::codec::DocumentCapability>,
    #[serde(default)]
    pub format: Option<crate::codec::FormatKind>,
}

/// Thread-safe central document transaction registry for multi-document workflows.
#[derive(Debug, Default)]
pub struct DocumentHistoryRegistry {
    histories: HashMap<String, TransactionManager>,
    molecules: HashMap<String, Molecule>,
    cdxml_documents: HashMap<String, CdxmlDocument>,
    capabilities: HashMap<String, crate::codec::DocumentCapability>,
    formats: HashMap<String, crate::codec::FormatKind>,
}

impl DocumentHistoryRegistry {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn open_document(&mut self, doc_id: &str, initial: Option<Molecule>) -> DocumentStateDto {
        let mol = initial.unwrap_or_default();
        let doc = if !mol.atoms.is_empty()
            || !mol.bonds.is_empty()
            || !mol.arrows.is_empty()
            || !mol.brackets.is_empty()
            || !mol.shapes.is_empty()
            || !mol.texts.is_empty()
        {
            let xml = crate::to_cdxml(&mol);
            crate::cdxml::parser::parse_cdxml_document(&xml).unwrap_or_else(|_| CdxmlDocument::new_blank())
        } else {
            CdxmlDocument::new_blank()
        };
        self.molecules.insert(doc_id.to_string(), mol);
        self.cdxml_documents.insert(doc_id.to_string(), doc);
        self.histories.insert(doc_id.to_string(), TransactionManager::new());
        self.get_document_state(doc_id)
            .expect("document session must be present immediately after insert")
    }

    pub fn open_cdxml_document(&mut self, doc_id: &str, doc: CdxmlDocument) -> DocumentStateDto {
        self.open_encoded_document(
            doc_id,
            doc,
            crate::codec::FormatKind::Cdxml,
            crate::codec::DocumentCapability::CadFull,
        )
    }

    pub fn open_encoded_document(
        &mut self,
        doc_id: &str,
        doc: CdxmlDocument,
        format: crate::codec::FormatKind,
        capability: crate::codec::DocumentCapability,
    ) -> DocumentStateDto {
        let mol = doc.merged_molecule();
        self.molecules.insert(doc_id.to_string(), mol);
        self.cdxml_documents.insert(doc_id.to_string(), doc);
        self.histories.insert(doc_id.to_string(), TransactionManager::new());
        self.formats.insert(doc_id.to_string(), format);
        self.capabilities.insert(doc_id.to_string(), capability);
        self.get_document_state(doc_id)
            .expect("document session must be present immediately after insert")
    }

    pub fn promote_to_cad(&mut self, doc_id: &str) -> Option<DocumentStateDto> {
        if self.molecules.contains_key(doc_id) {
            self.capabilities.insert(doc_id.to_string(), crate::codec::DocumentCapability::CadFull);
            self.formats.insert(doc_id.to_string(), crate::codec::FormatKind::Cdxml);
            return self.get_document_state(doc_id);
        }
        None
    }

    pub fn close_document(&mut self, doc_id: &str) {
        self.molecules.remove(doc_id);
        self.cdxml_documents.remove(doc_id);
        self.histories.remove(doc_id);
        self.capabilities.remove(doc_id);
        self.formats.remove(doc_id);
    }

    pub fn get_molecule(&self, doc_id: &str) -> Option<&Molecule> {
        self.molecules.get(doc_id)
    }

    pub fn get_molecule_mut(&mut self, doc_id: &str) -> Option<&mut Molecule> {
        self.molecules.get_mut(doc_id)
    }

    pub fn get_cdxml_document(&self, doc_id: &str) -> Option<&CdxmlDocument> {
        self.cdxml_documents.get(doc_id)
    }

    pub fn get_cdxml_document_mut(&mut self, doc_id: &str) -> Option<&mut CdxmlDocument> {
        self.cdxml_documents.get_mut(doc_id)
    }

    pub fn ensure_molecule_mut(&mut self, doc_id: &str) -> &mut Molecule {
        if !self.molecules.contains_key(doc_id) {
            let mol = Molecule::default();
            self.molecules.insert(doc_id.to_string(), mol);
            self.cdxml_documents.insert(doc_id.to_string(), CdxmlDocument::new_blank());
            self.histories.insert(doc_id.to_string(), TransactionManager::new());
        }
        self.molecules
            .get_mut(doc_id)
            .expect("document molecule must exist after ensure check")
    }

    pub fn sync_molecule_to_cdxml(&mut self, doc_id: &str) {
        let mol = match self.molecules.get(doc_id) {
            Some(m) => m,
            None => return,
        };

        let cdxml_doc = self
            .cdxml_documents
            .entry(doc_id.to_string())
            .or_insert_with(CdxmlDocument::new_blank);

        let has_complex_graphics = !mol.shapes.is_empty()
            || !mol.arrows.is_empty()
            || !mol.brackets.is_empty()
            || !mol.texts.is_empty();

        if has_complex_graphics || cdxml_doc.molecules.is_empty() {
            let xml = crate::to_cdxml(mol);
            if let Ok(mut parsed_doc) = crate::cdxml::parser::parse_cdxml_document(&xml) {
                // Preserve non-molecule graphic entities from original cdxml_doc (e.g. PlasmidMap, Image, Lobe, Polygon)
                for g in &cdxml_doc.graphics {
                    match g {
                        crate::model::GraphicEntity::PlasmidMap { .. }
                        | crate::model::GraphicEntity::Image { .. }
                        | crate::model::GraphicEntity::Lobe { .. }
                        | crate::model::GraphicEntity::Polygon { .. } => {
                            parsed_doc.graphics.push(g.clone());
                        }
                        _ => {}
                    }
                }
                if !cdxml_doc.color_table.is_empty() && parsed_doc.color_table.is_empty() {
                    parsed_doc.color_table = cdxml_doc.color_table.clone();
                }
                if !cdxml_doc.font_table.is_empty() && parsed_doc.font_table.is_empty() {
                    parsed_doc.font_table = cdxml_doc.font_table.clone();
                }
                if cdxml_doc.settings.is_some() && parsed_doc.settings.is_none() {
                    parsed_doc.settings = cdxml_doc.settings.clone();
                }
                parsed_doc.raw_xml = Some(xml);
                *cdxml_doc = parsed_doc;
                return;
            }
        }

        // Pure atom/bond edit on an existing CDXML document:
        let mol_fragment = Molecule {
            atoms: mol.atoms.clone(),
            bonds: mol.bonds.clone(),
            ..Default::default()
        };
        cdxml_doc.molecules = vec![mol_fragment];
    }

    /// Renders the authoritative CdxmlDocument directly using native Skia rasterization.
    pub fn render_raster(&self, doc_id: &str, dpi: u32) -> Result<DocumentRasterDto, crate::BridgeError> {
        let mol = self.molecules.get(doc_id);
        if let Some(m) = mol {
            if m.atoms.is_empty()
                && m.shapes.is_empty()
                && m.texts.is_empty()
                && m.arrows.is_empty()
                && m.brackets.is_empty()
            {
                return Err(crate::BridgeError::CleanUpFailed("Empty molecule".to_string()));
            }
        }

        let cdxml_doc = match self.cdxml_documents.get(doc_id) {
            Some(d) => d,
            None => {
                return Err(crate::BridgeError::CleanUpFailed(format!(
                    "Document session '{}' not found in cdxml registry",
                    doc_id
                )));
            }
        };

        let page_bounds = cdxml_doc.page.bounds;
        let (pixmap, rendered_bounds) = crate::export::cdxml::render_cdxml_document_with_bounds(cdxml_doc, dpi, true)?;
        let png_bytes = pixmap.encode_png().map_err(|e| crate::BridgeError::CleanUpFailed(e.to_string()))?;

        Ok(DocumentRasterDto {
            png_bytes,
            bounds: rendered_bounds,
            page_bounds,
            cdxml: cdxml_doc.raw_xml.clone(),
        })
    }

    pub fn get_document_state(&self, doc_id: &str) -> Option<DocumentStateDto> {
        let mol = self.molecules.get(doc_id)?;
        let (can_undo, can_redo, undo_count, redo_count) = match self.histories.get(doc_id) {
            Some(h) => (h.can_undo(), h.can_redo(), h.undo_count(), h.redo_count()),
            None => (false, false, 0, 0),
        };
        let raster = self.render_raster(doc_id, 144).ok();
        let capability = self.capabilities.get(doc_id).copied();
        let format = self.formats.get(doc_id).copied();
        Some(DocumentStateDto {
            molecule: mol.clone(),
            can_undo,
            can_redo,
            undo_count,
            redo_count,
            raster,
            capability,
            format,
        })
    }

    pub fn apply_op(&mut self, doc_id: &str, op: TransactionOp) -> Option<DocumentStateDto> {
        let cap = self.capabilities.get(doc_id).copied().unwrap_or(crate::codec::DocumentCapability::CadFull);
        if !op.is_allowed_under_capability(cap) {
            return None;
        }
        let mol = self.molecules.entry(doc_id.to_string()).or_default();
        op.apply(mol);
        let history = self.histories.entry(doc_id.to_string()).or_default();
        history.push(op);
        self.sync_molecule_to_cdxml(doc_id);
        self.get_document_state(doc_id)
    }

    pub fn set_molecule(&mut self, doc_id: &str, next: Molecule, commit_history: bool) -> DocumentStateDto {
        let mol = self.molecules.entry(doc_id.to_string()).or_default();
        let prev = mol.clone();
        *mol = next;
        if commit_history {
            let history = self.histories.entry(doc_id.to_string()).or_default();
            history.push_snapshot(&prev, mol);
        }
        self.sync_molecule_to_cdxml(doc_id);
        self.get_document_state(doc_id)
            .expect("document session must be present when replacing state")
    }

    pub fn set_cdxml_document(&mut self, doc_id: &str, doc: CdxmlDocument, commit_history: bool) -> DocumentStateDto {
        let mol = doc.merged_molecule();
        let prev = self.molecules.entry(doc_id.to_string()).or_default().clone();
        self.molecules.insert(doc_id.to_string(), mol);
        self.cdxml_documents.insert(doc_id.to_string(), doc);
        if commit_history {
            let next = self.molecules.get(doc_id).unwrap();
            let history = self.histories.entry(doc_id.to_string()).or_default();
            history.push_snapshot(&prev, next);
        }
        self.get_document_state(doc_id)
            .expect("document session must be present when replacing state")
    }

    pub fn get_or_create(&mut self, doc_id: &str) -> &mut TransactionManager {
        self.histories.entry(doc_id.to_string()).or_default()
    }

    pub fn push_op(&mut self, doc_id: &str, op: TransactionOp) {
        self.get_or_create(doc_id).push(op);
        self.sync_molecule_to_cdxml(doc_id);
    }

    pub fn commit_snapshot(&mut self, doc_id: &str, prev: &Molecule, next: &Molecule) -> bool {
        self.molecules.insert(doc_id.to_string(), next.clone());
        self.sync_molecule_to_cdxml(doc_id);
        self.get_or_create(doc_id).push_snapshot(prev, next)
    }

    pub fn undo(&mut self, doc_id: &str, mol: &mut Molecule) -> bool {
        let history = self.get_or_create(doc_id);
        let op = match history.undo_stack.pop() {
            Some(o) => o,
            None => return false,
        };
        let inv = op.inverse();
        inv.apply(mol);
        history.redo_stack.push(op);
        self.molecules.insert(doc_id.to_string(), mol.clone());
        if let TransactionOp::TranslateSelection { atom_ids, graphic_ids, text_ids, dx, dy } = inv {
            if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
                crate::selection::translate_selection(cdxml_doc, &atom_ids, &graphic_ids, &text_ids, dx, dy);
            }
        } else {
            self.sync_molecule_to_cdxml(doc_id);
        }
        true
    }

    pub fn redo(&mut self, doc_id: &str, mol: &mut Molecule) -> bool {
        let history = self.get_or_create(doc_id);
        let op = match history.redo_stack.pop() {
            Some(o) => o,
            None => return false,
        };
        op.apply(mol);
        history.undo_stack.push(op.clone());
        self.molecules.insert(doc_id.to_string(), mol.clone());
        if let TransactionOp::TranslateSelection { atom_ids, graphic_ids, text_ids, dx, dy } = op {
            if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
                crate::selection::translate_selection(cdxml_doc, &atom_ids, &graphic_ids, &text_ids, dx, dy);
            }
        } else {
            self.sync_molecule_to_cdxml(doc_id);
        }
        true
    }

    pub fn undo_session(&mut self, doc_id: &str) -> Option<DocumentStateDto> {
        let (success, undone_op) = {
            let history = self.histories.get_mut(doc_id)?;
            let op = history.undo_stack.pop()?;
            let inv = op.inverse();
            if let Some(mol) = self.molecules.get_mut(doc_id) {
                inv.apply(mol);
            }
            history.redo_stack.push(op);
            (true, Some(inv))
        };
        if success {
            if let Some(TransactionOp::TranslateSelection { atom_ids, graphic_ids, text_ids, dx, dy }) = undone_op {
                if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
                    crate::selection::translate_selection(cdxml_doc, &atom_ids, &graphic_ids, &text_ids, dx, dy);
                }
            } else {
                self.sync_molecule_to_cdxml(doc_id);
            }
            self.get_document_state(doc_id)
        } else {
            None
        }
    }

    pub fn redo_session(&mut self, doc_id: &str) -> Option<DocumentStateDto> {
        let (success, redone_op) = {
            let history = self.histories.get_mut(doc_id)?;
            let op = history.redo_stack.pop()?;
            if let Some(mol) = self.molecules.get_mut(doc_id) {
                op.apply(mol);
            }
            history.undo_stack.push(op.clone());
            (true, Some(op))
        };
        if success {
            if let Some(TransactionOp::TranslateSelection { atom_ids, graphic_ids, text_ids, dx, dy }) = redone_op {
                if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
                    crate::selection::translate_selection(cdxml_doc, &atom_ids, &graphic_ids, &text_ids, dx, dy);
                }
            } else {
                self.sync_molecule_to_cdxml(doc_id);
            }
            self.get_document_state(doc_id)
        } else {
            None
        }
    }

    /// Point-click hit-testing for the specified document session.
    pub fn select_at_point(&self, doc_id: &str, x: f32, y: f32, tolerance: f32) -> SelectionResult {
        if let Some(cdxml_doc) = self.cdxml_documents.get(doc_id) {
            crate::selection::select_at_point(cdxml_doc, x, y, tolerance)
        } else if let Some(mol) = self.molecules.get(doc_id) {
            let mut doc = CdxmlDocument::new();
            doc.molecules.push(mol.clone());
            crate::selection::select_at_point(&doc, x, y, tolerance)
        } else {
            SelectionResult::default()
        }
    }

    /// Marquee box selection for the specified document session.
    pub fn select_in_rect(&self, doc_id: &str, rect: [f32; 4]) -> SelectionResult {
        if let Some(cdxml_doc) = self.cdxml_documents.get(doc_id) {
            crate::selection::select_in_rect(cdxml_doc, rect)
        } else if let Some(mol) = self.molecules.get(doc_id) {
            let mut doc = CdxmlDocument::new();
            doc.molecules.push(mol.clone());
            crate::selection::select_in_rect(&doc, rect)
        } else {
            SelectionResult::default()
        }
    }

    /// Lasso polygonal selection for the specified document session.
    pub fn select_in_polygon(&self, doc_id: &str, polygon: &[[f32; 2]]) -> SelectionResult {
        if let Some(cdxml_doc) = self.cdxml_documents.get(doc_id) {
            crate::selection::select_in_polygon(cdxml_doc, polygon)
        } else if let Some(mol) = self.molecules.get(doc_id) {
            let mut doc = CdxmlDocument::new();
            doc.molecules.push(mol.clone());
            crate::selection::select_in_polygon(&doc, polygon)
        } else {
            SelectionResult::default()
        }
    }

    /// Translates selected atoms, graphic elements, and text boxes directly in-place inside the session's `CdxmlDocument`.
    ///
    /// Preserves 100% of the document tree structure, page bounds, color table, styles, and unselected entities.
    /// Pushes the delta to session undo/redo history, and re-rasterizes the latest Skia bitmap.
    pub fn translate_selection(
        &mut self,
        doc_id: &str,
        atom_ids: &[usize],
        bond_ids: &[usize],
        graphic_ids: &[usize],
        text_ids: &[usize],
        dx: f32,
        dy: f32,
    ) -> Result<DocumentStateDto, crate::BridgeError> {
        if !self.cdxml_documents.contains_key(doc_id) && !self.molecules.contains_key(doc_id) {
            return Err(crate::BridgeError::CleanUpFailed(format!(
                "Document session '{}' not found",
                doc_id
            )));
        }

        // Union atom_ids with the endpoints of bond_ids
        let mut effective_atom_ids: Vec<usize> = atom_ids.to_vec();
        if !bond_ids.is_empty() {
            let bond_set: HashSet<usize> = bond_ids.iter().copied().collect();
            if let Some(cdxml_doc) = self.cdxml_documents.get(doc_id) {
                for mol in &cdxml_doc.molecules {
                    for b in &mol.bonds {
                        if bond_set.contains(&b.id) {
                            effective_atom_ids.push(b.source);
                            effective_atom_ids.push(b.target);
                        }
                    }
                }
            } else if let Some(mol) = self.molecules.get(doc_id) {
                for b in &mol.bonds {
                    if bond_set.contains(&b.id) {
                        effective_atom_ids.push(b.source);
                        effective_atom_ids.push(b.target);
                    }
                }
            }
        }
        effective_atom_ids.sort_unstable();
        effective_atom_ids.dedup();

        // 1. In-place translate cdxml_doc (WITHOUT to_cdxml!)
        if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
            crate::selection::translate_selection(
                cdxml_doc,
                &effective_atom_ids,
                graphic_ids,
                text_ids,
                dx,
                dy,
            );
        }

        // 2. In-place translate molecule
        if let Some(mol) = self.molecules.get_mut(doc_id) {
            crate::selection::translate_selection_in_molecule(
                mol,
                &effective_atom_ids,
                graphic_ids,
                text_ids,
                dx,
                dy,
            );
        }

        // 3. Push to undo stack
        let op = TransactionOp::TranslateSelection {
            atom_ids: effective_atom_ids,
            graphic_ids: graphic_ids.to_vec(),
            text_ids: text_ids.to_vec(),
            dx,
            dy,
        };
        let history = self.histories.entry(doc_id.to_string()).or_default();
        history.push(op);

        // 4. Return latest DocumentStateDto (with freshly rendered Skia raster)
        self.get_document_state(doc_id)
            .ok_or_else(|| crate::BridgeError::CleanUpFailed("Failed to get document state after translation".to_string()))
    }

    pub fn can_undo(&self, doc_id: &str) -> bool {
        self.histories.get(doc_id).map_or(false, |h| h.can_undo())
    }

    pub fn can_redo(&self, doc_id: &str) -> bool {
        self.histories.get(doc_id).map_or(false, |h| h.can_redo())
    }

    pub fn clear(&mut self, doc_id: &str) {
        if let Some(h) = self.histories.get_mut(doc_id) {
            h.clear();
        }
    }
}

/// Global thread-safe singleton document history registry.
pub fn global_history() -> &'static Mutex<DocumentHistoryRegistry> {
    static REGISTRY: LazyLock<Mutex<DocumentHistoryRegistry>> =
        LazyLock::new(|| Mutex::new(DocumentHistoryRegistry::new()));
    &REGISTRY
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_push_undo_redo_snapshot() {
        let mut mgr = TransactionManager::new();
        let mut mol = Molecule::new();

        let atom1_id = mol.add_atom("C", [100.0, 100.0]);
        let mol1 = mol.clone();

        let atom2_id = mol.add_atom("O", [150.0, 100.0]);
        let bond_id = mol.add_bond(atom1_id, atom2_id, BondType::Single);
        let mol2 = mol.clone();

        assert!(mgr.push_snapshot(&mol1, &mol2));
        assert!(mgr.can_undo());
        assert!(!mgr.can_redo());
        assert_eq!(mol.atoms.len(), 2);
        assert_eq!(mol.bonds.len(), 1);

        // Undo
        assert!(mgr.undo(&mut mol));
        assert_eq!(mol.atoms.len(), 1);
        assert_eq!(mol.bonds.len(), 0);
        assert_eq!(mol.atoms[0].id, atom1_id);
        assert!(!mgr.can_undo());
        assert!(mgr.can_redo());

        // Redo
        assert!(mgr.redo(&mut mol));
        assert_eq!(mol.atoms.len(), 2);
        assert_eq!(mol.bonds.len(), 1);
        assert_eq!(mol.bonds[0].id, bond_id);
        assert!(mgr.can_undo());
        assert!(!mgr.can_redo());
    }

    #[test]
    fn test_remove_atom_cascading_bonds_restored() {
        let mut mgr = TransactionManager::new();
        let mut mol = Molecule::new();

        let a1 = mol.add_atom("C", [0.0, 0.0]);
        let a2 = mol.add_atom("N", [50.0, 0.0]);
        let b1 = mol.add_bond(a1, a2, BondType::Single);

        let op = TransactionOp::remove_atom_with_bonds(a1, &mol).expect("op must be created");
        op.apply(&mut mol);
        mgr.push(op);

        assert_eq!(mol.atoms.len(), 1);
        assert_eq!(mol.atoms[0].id, a2);
        assert_eq!(mol.bonds.len(), 0);

        // Undo
        assert!(mgr.undo(&mut mol));
        assert_eq!(mol.atoms.len(), 2);
        assert_eq!(mol.bonds.len(), 1);
        assert_eq!(mol.bonds[0].id, b1);
    }

    #[test]
    fn test_registry_cdxml_document_authority_and_raster() {
        let mut registry = DocumentHistoryRegistry::new();
        let doc_id = "test_doc_cdxml";

        let mut cdxml_doc = CdxmlDocument::new_blank();
        let mut mol = Molecule::new();
        let a1 = mol.add_atom("C", [50.0, 50.0]);
        let a2 = mol.add_atom("O", [90.0, 50.0]);
        mol.add_bond(a1, a2, BondType::Double);
        cdxml_doc.molecules = vec![mol.clone()];

        let state = registry.open_cdxml_document(doc_id, cdxml_doc);
        assert_eq!(state.molecule.atoms.len(), 2);
        assert!(state.raster.is_some());
        let raster = state.raster.unwrap();
        assert!(!raster.png_bytes.is_empty());

        // Perform edit operation through registry
        let mut next_mol = state.molecule.clone();
        let a3 = next_mol.add_atom("N", [130.0, 50.0]);
        next_mol.add_bond(a2, a3, BondType::Single);

        let new_state = registry.set_molecule(doc_id, next_mol, true);
        assert_eq!(new_state.molecule.atoms.len(), 3);
        assert!(new_state.can_undo);
        assert!(new_state.raster.is_some());
        assert!(!new_state.raster.unwrap().png_bytes.is_empty());

        // Test undo restores previous state and regenerates Skia raster
        let undo_state = registry.undo_session(doc_id).expect("undo must succeed");
        assert_eq!(undo_state.molecule.atoms.len(), 2);
        assert!(undo_state.can_redo);
        assert!(undo_state.raster.is_some());
    }

    #[test]
    fn test_registry_multi_fragment_cdxml_preserves_bounds_without_duplication() {
        let mut doc = CdxmlDocument::new_blank();
        let mut m1 = Molecule::new();
        let a1 = m1.add_atom("C", [50.0, 50.0]);
        let a2 = m1.add_atom("C", [80.0, 50.0]);
        m1.add_bond(a1, a2, BondType::Single);

        let mut m2 = Molecule::new();
        let a3 = m2.add_atom("O", [150.0, 50.0]);
        let a4 = m2.add_atom("O", [180.0, 50.0]);
        m2.add_bond(a3, a4, BondType::Double);

        doc.molecules = vec![m1, m2];

        let mut registry = DocumentHistoryRegistry::new();
        let doc_id = "test_multi_fragment";
        let state = registry.open_cdxml_document(doc_id, doc);

        assert_eq!(state.molecule.atoms.len(), 4, "Merged molecule must contain atoms from all fragments");
        assert_eq!(state.molecule.bonds.len(), 2, "Merged molecule must contain bonds from all fragments");

        let cdxml_doc = registry.get_cdxml_document(doc_id).expect("doc must exist");
        assert_eq!(cdxml_doc.molecules.len(), 2, "Original fragments must be preserved on open");

        assert!(state.raster.is_some());
        let raster = state.raster.unwrap();
        assert!(!raster.png_bytes.is_empty());

        // Perform edit through registry
        let mut next_mol = state.molecule.clone();
        let a5 = next_mol.add_atom("N", [220.0, 50.0]);
        next_mol.add_bond(4, a5, BondType::Single);

        let new_state = registry.set_molecule(doc_id, next_mol, true);
        assert_eq!(new_state.molecule.atoms.len(), 5);

        let updated_cdxml = registry.get_cdxml_document(doc_id).expect("doc must exist");
        assert_eq!(updated_cdxml.molecules.len(), 1, "Consolidated into single fragment without phantom duplicates");
        assert_eq!(updated_cdxml.molecules[0].atoms.len(), 5);
    }

    #[test]
    fn test_registry_raster_with_arrows_shapes_brackets_and_texts() {
        let mut registry = DocumentHistoryRegistry::new();
        let doc_id = "test_rich";

        let mut mol = Molecule::new();
        let a1 = mol.add_atom("C", [100.0, 100.0]);
        let a2 = mol.add_atom("O", [140.0, 100.0]);
        mol.add_bond(a1, a2, BondType::Double);

        mol.arrows.push(ReactionArrow {
            id: 1,
            start_pos: [150.0, 100.0],
            end_pos: [220.0, 100.0],
            arrow_type: "reaction".to_string(),
            stroke_style: Some("solid".to_string()),
            arrowhead_start: None,
            arrowhead_end: None,
            fill_style: None,
            color: None,
            line_width: Some(1.5),
            head_size: None,
            head_center_size: None,
            head_width: None,
        });

        mol.shapes.push(DrawingShape {
            id: 2,
            shape_type: "rectangle".to_string(),
            start_pos: [50.0, 50.0],
            end_pos: [250.0, 150.0],
            stroke_color: None,
            fill_color: None,
            line_width: Some(1.2),
            line_style: Some("solid".to_string()),
            svg_path: None,
            z_order: None,
            corner_radius: Some(2.0),
            fill_type: Some("solid".to_string()),
            rows: None,
            cols: None,
        });

        mol.brackets.push(DrawingBracket {
            id: 3,
            start_pos: [40.0, 40.0],
            end_pos: [260.0, 160.0],
            bracket_type: "square".to_string(),
            subscript: Some("n".to_string()),
            usage: None,
            repeat_pattern: None,
            flip_type: None,
            color: None,
        });

        mol.texts.push(TextAnnotation {
            id: 4,
            pos: [100.0, 180.0],
            text: "Rich Annotation".to_string(),
            format: None,
            font_family: Some("Arial".to_string()),
            font_size: Some(12.0),
            bold: Some(true),
            italic: None,
            color: None,
            alignment: Some("center".to_string()),
            bounding_box: Some([100.0, 180.0, 200.0, 200.0]),
            rotation_angle: None,
            runs: None,
        });

        let state = registry.open_document(doc_id, Some(mol.clone()));
        assert!(state.raster.is_some(), "Raster must be generated for rich molecule");
        let raster = state.raster.unwrap();
        assert!(!raster.png_bytes.is_empty());
        // Verify raster bounds cover the shapes/brackets/texts spanning [40, 40, 260, 180]
        let [min_x, min_y, max_x, max_y] = raster.bounds;
        assert!(min_x <= 50.0, "Expected min_x <= 50, got {}", min_x);
        assert!(min_y <= 50.0, "Expected min_y <= 50, got {}", min_y);
        assert!(max_x >= 250.0, "Expected max_x >= 250, got {}", max_x);
        assert!(max_y >= 170.0, "Expected max_y >= 170, got {}", max_y);

        // Test editing: remove shape and arrow
        let mut edited_mol = mol.clone();
        edited_mol.arrows.clear();
        edited_mol.shapes.clear();
        let new_state = registry.set_molecule(doc_id, edited_mol, true);
        assert!(new_state.can_undo);
        assert!(new_state.raster.is_some());

        // Test undo restores rich state with arrows and shapes
        let undo_state = registry.undo_session(doc_id).expect("undo must succeed");
        assert!(undo_state.can_redo);
        assert!(undo_state.raster.is_some());
        let undo_raster = undo_state.raster.unwrap();
        let [u_min_x, _u_min_y, u_max_x, _u_max_y] = undo_raster.bounds;
        assert!(u_min_x <= 50.0);
        assert!(u_max_x >= 250.0);
    }

    #[test]
    fn test_document_capability_enforcement_and_promotion() {
        let mut registry = DocumentHistoryRegistry::new();
        let doc_id = "mol_test_session";
        let doc = CdxmlDocument::new_blank();

        let state = registry.open_encoded_document(
            doc_id,
            doc,
            crate::codec::FormatKind::MolfileV2000,
            crate::codec::DocumentCapability::MoleculeOnly,
        );
        assert_eq!(state.capability, Some(crate::codec::DocumentCapability::MoleculeOnly));
        assert_eq!(state.format, Some(crate::codec::FormatKind::MolfileV2000));

        // 1. Molecule editing allowed
        let op_add_atom = TransactionOp::AddAtom(Atom::new(1, "C", [100.0, 100.0]));
        let res = registry.apply_op(doc_id, op_add_atom);
        assert!(res.is_some(), "Atom edit must succeed under MoleculeOnly");

        // 2. CAD graphic editing rejected
        let arrow_op = TransactionOp::AddArrow(ReactionArrow {
            id: 10,
            start_pos: [50.0, 50.0],
            end_pos: [150.0, 50.0],
            arrow_type: "reaction".to_string(),
            stroke_style: None,
            arrowhead_start: None,
            arrowhead_end: None,
            fill_style: None,
            color: None,
            line_width: None,
            head_size: None,
            head_center_size: None,
            head_width: None,
        });
        let res_cad = registry.apply_op(doc_id, arrow_op.clone());
        assert!(res_cad.is_none(), "Arrow edit must be rejected under MoleculeOnly");

        // 3. Promote to CAD allows full CAD operations
        let promoted = registry.promote_to_cad(doc_id).expect("Promotion must succeed");
        assert_eq!(promoted.capability, Some(crate::codec::DocumentCapability::CadFull));
        assert_eq!(promoted.format, Some(crate::codec::FormatKind::Cdxml));

        let res_cad_after = registry.apply_op(doc_id, arrow_op);
        assert!(res_cad_after.is_some(), "Arrow edit must succeed after promotion to CadFull");
    }
}
