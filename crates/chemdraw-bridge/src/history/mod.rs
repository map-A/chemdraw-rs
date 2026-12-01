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
    ReplaceCdxmlAndMolecule {
        prev_doc: Box<CdxmlDocument>,
        prev_mol: Box<Molecule>,
        next_doc: Box<CdxmlDocument>,
        next_mol: Box<Molecule>,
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
    UpdateAtom {
        prev: Atom,
        next: Atom,
    },
    UpdateBond {
        prev: Bond,
        next: Bond,
    },
    UpdateBracket {
        prev: DrawingBracket,
        next: DrawingBracket,
    },
    UpdateArrow {
        prev: ReactionArrow,
        next: ReactionArrow,
    },
    UpdateShape {
        prev: DrawingShape,
        next: DrawingShape,
    },
    UpdateText {
        prev: TextAnnotation,
        next: TextAnnotation,
    },
    ReorderShapes {
        prev_shapes: Vec<DrawingShape>,
        next_shapes: Vec<DrawingShape>,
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
            Self::ReplaceCdxmlAndMolecule { next_mol, .. } => {
                *mol = (**next_mol).clone();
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
            Self::UpdateAtom { next, .. } => {
                if let Some(a) = mol.atoms.iter_mut().find(|a| a.id == next.id) {
                    *a = next.clone();
                }
            }
            Self::UpdateBond { next, .. } => {
                if let Some(b) = mol.bonds.iter_mut().find(|b| b.id == next.id) {
                    *b = next.clone();
                }
            }
            Self::UpdateBracket { next, .. } => {
                if let Some(br) = mol.brackets.iter_mut().find(|br| br.id == next.id) {
                    *br = next.clone();
                }
            }
            Self::UpdateArrow { next, .. } => {
                if let Some(ar) = mol.arrows.iter_mut().find(|ar| ar.id == next.id) {
                    *ar = next.clone();
                }
            }
            Self::UpdateShape { next, .. } => {
                if let Some(sh) = mol.shapes.iter_mut().find(|sh| sh.id == next.id) {
                    *sh = next.clone();
                }
            }
            Self::UpdateText { next, .. } => {
                if let Some(tx) = mol.texts.iter_mut().find(|tx| tx.id == next.id) {
                    *tx = next.clone();
                }
            }
            Self::ReorderShapes { next_shapes, .. } => {
                mol.shapes = next_shapes.clone();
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
            Self::ReplaceCdxmlAndMolecule {
                prev_doc,
                prev_mol,
                next_doc,
                next_mol,
            } => Self::ReplaceCdxmlAndMolecule {
                prev_doc: next_doc.clone(),
                prev_mol: next_mol.clone(),
                next_doc: prev_doc.clone(),
                next_mol: prev_mol.clone(),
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
            Self::UpdateAtom { prev, next } => Self::UpdateAtom {
                prev: next.clone(),
                next: prev.clone(),
            },
            Self::UpdateBond { prev, next } => Self::UpdateBond {
                prev: next.clone(),
                next: prev.clone(),
            },
            Self::UpdateBracket { prev, next } => Self::UpdateBracket {
                prev: next.clone(),
                next: prev.clone(),
            },
            Self::UpdateArrow { prev, next } => Self::UpdateArrow {
                prev: next.clone(),
                next: prev.clone(),
            },
            Self::UpdateShape { prev, next } => Self::UpdateShape {
                prev: next.clone(),
                next: prev.clone(),
            },
            Self::UpdateText { prev, next } => Self::UpdateText {
                prev: next.clone(),
                next: prev.clone(),
            },
            Self::ReorderShapes {
                prev_shapes,
                next_shapes,
            } => Self::ReorderShapes {
                prev_shapes: next_shapes.clone(),
                next_shapes: prev_shapes.clone(),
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

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct StampCdxmlResultDto {
    pub document_state: DocumentStateDto,
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
    pub added_graphic_ids: Vec<usize>,
    pub added_text_ids: Vec<usize>,
    pub group_id: Option<usize>,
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

    pub fn set_page_setup(&mut self, doc_id: &str, page_setup: &crate::page_setup::PageSetup) {
        let page = page_setup.to_cdxml_page();
        if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
            cdxml_doc.page = page.clone();
            cdxml_doc.raw_xml = None;
        }
        if let Some(mol) = self.molecules.get_mut(doc_id) {
            mol.page = Some(page);
        }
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
        use crate::selection::Selectable;
        let mol = match self.molecules.get(doc_id) {
            Some(m) => m,
            None => return,
        };

        let cdxml_doc = self
            .cdxml_documents
            .entry(doc_id.to_string())
            .or_insert_with(CdxmlDocument::new_blank);

        // Merge any new custom colors from mol into cdxml_doc.color_table
        for col in &mol.color_table {
            if !cdxml_doc.color_table.iter().any(|c| {
                (c[0] - col[0]).abs() < 1e-4
                    && (c[1] - col[1]).abs() < 1e-4
                    && (c[2] - col[2]).abs() < 1e-4
            }) {
                cdxml_doc.color_table.push(*col);
            }
        }

        // If cdxml_doc ALREADY holds rich CAD graphics/text_boxes, preserve them in-place
        // (updating deletions & translations without destroying Shaded/FadePercent/Curve/Oval/Z-order via to_cdxml!)
        if !cdxml_doc.graphics.is_empty() || !cdxml_doc.text_boxes.is_empty() {
            let live_shapes: HashMap<usize, &DrawingShape> =
                mol.shapes.iter().map(|s| (s.id, s)).collect();
            let live_arrows: HashMap<usize, &ReactionArrow> =
                mol.arrows.iter().map(|a| (a.id, a)).collect();
            let live_brackets: HashMap<usize, &DrawingBracket> =
                mol.brackets.iter().map(|b| (b.id, b)).collect();
            let live_texts: HashMap<usize, &TextAnnotation> =
                mol.texts.iter().map(|t| (t.id, t)).collect();

            let mut kept_graphic_ids = HashSet::new();
            let mut next_graphics = Vec::with_capacity(cdxml_doc.graphics.len());
            let mut next_zs = Vec::with_capacity(cdxml_doc.graphic_zs.len());

            for (idx, mut g) in cdxml_doc.graphics.drain(..).enumerate() {
                let gz = cdxml_doc.graphic_zs.get(idx).copied().unwrap_or(10 + idx);
                let gid = g.entity_id();
                let keep = match &mut g {
                    crate::model::GraphicEntity::PlasmidMap { .. }
                    | crate::model::GraphicEntity::Image { .. } => true,
                    crate::model::GraphicEntity::Arrow { start, .. } => {
                        if let Some(arr) = live_arrows.get(&gid) {
                            let dx = arr.start_pos[0] - start[0];
                            let dy = arr.start_pos[1] - start[1];
                            if dx.abs() > 1e-3 || dy.abs() > 1e-3 {
                                g.translate(dx, dy);
                            }
                            true
                        } else {
                            false
                        }
                    }
                    crate::model::GraphicEntity::Bracket { bounds, .. } => {
                        if let Some(br) = live_brackets.get(&gid) {
                            let dx = br.start_pos[0].min(br.end_pos[0]) - bounds[0].min(bounds[2]);
                            let dy = br.start_pos[1].min(br.end_pos[1]) - bounds[1].min(bounds[3]);
                            if dx.abs() > 1e-3 || dy.abs() > 1e-3 {
                                g.translate(dx, dy);
                            }
                            true
                        } else {
                            false
                        }
                    }
                    crate::model::GraphicEntity::TextBox { pos, spans, bounding_box, .. } => {
                        if let Some(t) = live_texts.get(&gid) {
                            let dx = t.pos[0] - pos[0];
                            let dy = t.pos[1] - pos[1];
                            if dx.abs() > 1e-3 || dy.abs() > 1e-3 {
                                pos[0] += dx;
                                pos[1] += dy;
                                if let Some(bb) = bounding_box {
                                    bb[0] += dx;
                                    bb[1] += dy;
                                    bb[2] += dx;
                                    bb[3] += dy;
                                }
                            }
                            let cur_str: String = spans.iter().map(|s| s.text.as_str()).collect();
                            if cur_str != t.text && !spans.is_empty() {
                                let mut first = spans[0].clone();
                                first.text = t.text.clone();
                                *spans = vec![first];
                            }
                            true
                        } else {
                            false
                        }
                    }
                    _ => {
                        if let Some(sh) = live_shapes.get(&gid) {
                            let bb = g.bounding_box();
                            let sh_min_x = sh.start_pos[0].min(sh.end_pos[0]);
                            let sh_min_y = sh.start_pos[1].min(sh.end_pos[1]);
                            let dx = sh_min_x - bb[0];
                            let dy = sh_min_y - bb[1];
                            if dx.abs() > 1e-2 || dy.abs() > 1e-2 {
                                g.translate(dx, dy);
                            }
                            true
                        } else {
                            false
                        }
                    }
                };
                if keep {
                    kept_graphic_ids.insert(gid);
                    next_graphics.push(g);
                    next_zs.push(gz);
                }
            }
            cdxml_doc.graphics = next_graphics;
            cdxml_doc.graphic_zs = next_zs;

            let mut kept_text_ids = HashSet::new();
            let mut next_tbs = Vec::with_capacity(cdxml_doc.text_boxes.len());
            for mut tb in cdxml_doc.text_boxes.drain(..) {
                let tid = tb.entity_id();
                if let Some(t) = live_texts.get(&tid) {
                    if let crate::model::GraphicEntity::TextBox { pos, spans, .. } = &mut tb {
                        let dx = t.pos[0] - pos[0];
                        let dy = t.pos[1] - pos[1];
                        if dx.abs() > 1e-3 || dy.abs() > 1e-3 {
                            tb.translate(dx, dy);
                        } else {
                            let cur_str: String = spans.iter().map(|s| s.text.as_str()).collect();
                            if cur_str != t.text && !spans.is_empty() {
                                let mut first = spans[0].clone();
                                first.text = t.text.clone();
                                *spans = vec![first];
                            }
                        }
                    }
                    kept_text_ids.insert(tid);
                    next_tbs.push(tb);
                }
            }
            cdxml_doc.text_boxes = next_tbs;

            // Append any brand-new shapes/arrows/brackets/texts created on the frontend
            let new_shapes: Vec<DrawingShape> = mol
                .shapes
                .iter()
                .filter(|s| !kept_graphic_ids.contains(&s.id))
                .cloned()
                .collect();
            let new_arrows: Vec<ReactionArrow> = mol
                .arrows
                .iter()
                .filter(|a| !kept_graphic_ids.contains(&a.id))
                .cloned()
                .collect();
            let new_brackets: Vec<DrawingBracket> = mol
                .brackets
                .iter()
                .filter(|b| !kept_graphic_ids.contains(&b.id))
                .cloned()
                .collect();
            let new_texts: Vec<TextAnnotation> = mol
                .texts
                .iter()
                .filter(|t| !kept_text_ids.contains(&t.id) && !kept_graphic_ids.contains(&t.id))
                .cloned()
                .collect();

            if !new_shapes.is_empty()
                || !new_arrows.is_empty()
                || !new_brackets.is_empty()
                || !new_texts.is_empty()
            {
                let delta_mol = Molecule {
                    shapes: new_shapes,
                    arrows: new_arrows,
                    brackets: new_brackets,
                    texts: new_texts,
                    color_table: cdxml_doc.color_table.clone(),
                    font_table: cdxml_doc.font_table.clone(),
                    ..Default::default()
                };
                let delta_xml = crate::to_cdxml(&delta_mol);
                if let Ok(parsed_delta) = crate::cdxml::parser::parse_cdxml_document(&delta_xml) {
                    let mut slot_map: Vec<usize> = Vec::with_capacity(parsed_delta.color_table.len());
                    for col in &parsed_delta.color_table {
                        if let Some(existing_idx) = cdxml_doc.color_table.iter().position(|c| {
                            (c[0] - col[0]).abs() < 1e-4
                                && (c[1] - col[1]).abs() < 1e-4
                                && (c[2] - col[2]).abs() < 1e-4
                        }) {
                            slot_map.push(existing_idx + 2);
                        } else {
                            cdxml_doc.color_table.push(*col);
                            slot_map.push(cdxml_doc.color_table.len() - 1 + 2);
                        }
                    }
                    let remap_slot = |idx_opt: Option<usize>| -> Option<usize> {
                        let idx = idx_opt?;
                        if idx < 2 {
                            Some(idx)
                        } else {
                            slot_map.get(idx - 2).copied().or(Some(idx))
                        }
                    };
                    let base_z = cdxml_doc.graphic_zs.iter().copied().max().unwrap_or(20) + 10;
                    for (i, mut g) in parsed_delta.graphics.into_iter().enumerate() {
                        crate::structures::templates::remap_graphic_colors(&mut g, remap_slot);
                        let gz = parsed_delta.graphic_zs.get(i).copied().unwrap_or(base_z + i);
                        cdxml_doc.graphics.push(g);
                        cdxml_doc.graphic_zs.push(gz.max(base_z + i));
                    }
                    for mut tb in parsed_delta.text_boxes {
                        crate::structures::templates::remap_graphic_colors(&mut tb, remap_slot);
                        cdxml_doc.text_boxes.push(tb);
                    }
                }
            }

            cdxml_doc.molecules = if mol.atoms.is_empty() && mol.bonds.is_empty() {
                Vec::new()
            } else {
                vec![Molecule {
                    atoms: mol.atoms.clone(),
                    bonds: mol.bonds.clone(),
                    next_atom_id: mol.next_atom_id,
                    next_bond_id: mol.next_bond_id,
                    ..Default::default()
                }]
            };
            cdxml_doc.raw_xml = None;
            return;
        }

        let has_complex_graphics = !mol.shapes.is_empty()
            || !mol.arrows.is_empty()
            || !mol.brackets.is_empty()
            || !mol.texts.is_empty();

        if has_complex_graphics || cdxml_doc.molecules.is_empty() {
            let xml = crate::to_cdxml(mol);
            if let Ok(mut parsed_doc) = crate::cdxml::parser::parse_cdxml_document(&xml) {
                if !cdxml_doc.color_table.is_empty() && parsed_doc.color_table.is_empty() {
                    parsed_doc.color_table = cdxml_doc.color_table.clone();
                }
                if !cdxml_doc.font_table.is_empty() && parsed_doc.font_table.is_empty() {
                    parsed_doc.font_table = cdxml_doc.font_table.clone();
                }
                if cdxml_doc.settings.is_some() && parsed_doc.settings.is_none() {
                    parsed_doc.settings = cdxml_doc.settings.clone();
                }
                parsed_doc.raw_xml = None;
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
        cdxml_doc.raw_xml = None;
    }

    /// Renders the authoritative CdxmlDocument directly using native Skia rasterization.
    pub fn render_raster(&self, doc_id: &str, dpi: u32) -> Result<DocumentRasterDto, crate::BridgeError> {
        let mol = self.molecules.get(doc_id);
        let cdxml_doc = match self.cdxml_documents.get(doc_id) {
            Some(d) => d,
            None => {
                return Err(crate::BridgeError::CleanUpFailed(format!(
                    "Document session '{}' not found in cdxml registry",
                    doc_id
                )));
            }
        };

        if let Some(m) = mol {
            if m.atoms.is_empty()
                && m.shapes.is_empty()
                && m.texts.is_empty()
                && m.arrows.is_empty()
                && m.brackets.is_empty()
                && cdxml_doc.graphics.is_empty()
                && cdxml_doc.text_boxes.is_empty()
            {
                return Err(crate::BridgeError::CleanUpFailed("Empty molecule".to_string()));
            }
        }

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
        match inv {
            TransactionOp::TranslateSelection { atom_ids, graphic_ids, text_ids, dx, dy } => {
                if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
                    crate::selection::translate_selection(cdxml_doc, &atom_ids, &graphic_ids, &text_ids, dx, dy);
                }
            }
            TransactionOp::ReplaceCdxmlAndMolecule { next_doc, .. } => {
                self.cdxml_documents.insert(doc_id.to_string(), *next_doc);
            }
            _ => {
                self.sync_molecule_to_cdxml(doc_id);
            }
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
        match op {
            TransactionOp::TranslateSelection { atom_ids, graphic_ids, text_ids, dx, dy } => {
                if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
                    crate::selection::translate_selection(cdxml_doc, &atom_ids, &graphic_ids, &text_ids, dx, dy);
                }
            }
            TransactionOp::ReplaceCdxmlAndMolecule { next_doc, .. } => {
                self.cdxml_documents.insert(doc_id.to_string(), *next_doc);
            }
            _ => {
                self.sync_molecule_to_cdxml(doc_id);
            }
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
            match undone_op {
                Some(TransactionOp::TranslateSelection { atom_ids, graphic_ids, text_ids, dx, dy }) => {
                    if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
                        crate::selection::translate_selection(cdxml_doc, &atom_ids, &graphic_ids, &text_ids, dx, dy);
                    }
                }
                Some(TransactionOp::ReplaceCdxmlAndMolecule { next_doc, .. }) => {
                    self.cdxml_documents.insert(doc_id.to_string(), *next_doc);
                }
                _ => {
                    self.sync_molecule_to_cdxml(doc_id);
                }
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
            match redone_op {
                Some(TransactionOp::TranslateSelection { atom_ids, graphic_ids, text_ids, dx, dy }) => {
                    if let Some(cdxml_doc) = self.cdxml_documents.get_mut(doc_id) {
                        crate::selection::translate_selection(cdxml_doc, &atom_ids, &graphic_ids, &text_ids, dx, dy);
                    }
                }
                Some(TransactionOp::ReplaceCdxmlAndMolecule { next_doc, .. }) => {
                    self.cdxml_documents.insert(doc_id.to_string(), *next_doc);
                }
                _ => {
                    self.sync_molecule_to_cdxml(doc_id);
                }
            }
            self.get_document_state(doc_id)
        } else {
            None
        }
    }

    /// Stamps a lossless single-page `CDXML` template onto the session's `CdxmlDocument` & `Molecule`,
    /// preserving all `<colortable>` entries, `Shaded`/`FadePercent` gradients, `Z`-orders, and grouping,
    /// and committing an atomic `ReplaceCdxmlAndMolecule` undo/redo snapshot.
    pub fn stamp_cdxml_template(
        &mut self,
        doc_id: &str,
        template_cdxml: &str,
        center: [f32; 2],
        angle_rad: f32,
        scale: f32,
        target_bond_length: Option<f32>,
        create_group: bool,
    ) -> Result<StampCdxmlResultDto, String> {
        let _ = self.ensure_molecule_mut(doc_id);
        self.capabilities
            .insert(doc_id.to_string(), crate::codec::DocumentCapability::CadFull);
        self.formats
            .insert(doc_id.to_string(), crate::codec::FormatKind::Cdxml);

        let prev_doc = self
            .cdxml_documents
            .get(doc_id)
            .cloned()
            .unwrap_or_else(CdxmlDocument::new_blank);
        let prev_mol = self.molecules.get(doc_id).cloned().unwrap_or_default();

        let mut next_doc = prev_doc.clone();
        let mut next_mol = prev_mol.clone();

        let stamped = crate::structures::stamp_cdxml_into_document(
            &mut next_doc,
            &mut next_mol,
            template_cdxml,
            center,
            angle_rad,
            scale,
            target_bond_length,
            create_group,
        )?;

        self.cdxml_documents.insert(doc_id.to_string(), next_doc.clone());
        self.molecules.insert(doc_id.to_string(), next_mol.clone());

        let history = self.histories.entry(doc_id.to_string()).or_default();
        history.push(TransactionOp::ReplaceCdxmlAndMolecule {
            prev_doc: Box::new(prev_doc),
            prev_mol: Box::new(prev_mol),
            next_doc: Box::new(next_doc),
            next_mol: Box::new(next_mol),
        });

        let state = self
            .get_document_state(doc_id)
            .ok_or_else(|| "Failed to retrieve document state after stamping CDXML template".to_string())?;

        Ok(StampCdxmlResultDto {
            document_state: state,
            added_atom_ids: stamped.added_atom_ids,
            added_bond_ids: stamped.added_bond_ids,
            added_graphic_ids: stamped.added_graphic_ids,
            added_text_ids: stamped.added_text_ids,
            group_id: stamped.group_id,
        })
    }

    /// Rotates and/or scales selected atoms, graphics, and text boxes in-place around their joint bounding-box center.
    pub fn transform_selection(
        &mut self,
        doc_id: &str,
        atom_ids: &[usize],
        bond_ids: &[usize],
        graphic_ids: &[usize],
        text_ids: &[usize],
        angle_rad: f32,
        scale: f32,
    ) -> Result<DocumentStateDto, String> {
        use crate::selection::Selectable;
        if !self.cdxml_documents.contains_key(doc_id) && !self.molecules.contains_key(doc_id) {
            return Err(format!("Document session '{}' not found", doc_id));
        }
        let s = if scale.is_finite() && scale > 0.01 { scale } else { 1.0 };
        if angle_rad.abs() < 1e-6 && (s - 1.0).abs() < 1e-6 {
            return self
                .get_document_state(doc_id)
                .ok_or_else(|| "Document state missing".to_string());
        }

        let prev_doc = self
            .cdxml_documents
            .get(doc_id)
            .cloned()
            .unwrap_or_else(CdxmlDocument::new_blank);
        let prev_mol = self.molecules.get(doc_id).cloned().unwrap_or_default();

        let mut atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let bond_set: HashSet<usize> = bond_ids.iter().copied().collect();
        for b in &prev_mol.bonds {
            if bond_set.contains(&b.id) {
                atom_set.insert(b.source);
                atom_set.insert(b.target);
            }
        }
        let graphic_set: HashSet<usize> = graphic_ids.iter().copied().collect();
        let text_set: HashSet<usize> = text_ids.iter().copied().collect();

        let select_all = atom_set.is_empty() && graphic_set.is_empty() && text_set.is_empty();

        // Compute joint bounding box center of target entities
        let mut min_x = f32::INFINITY;
        let mut min_y = f32::INFINITY;
        let mut max_x = f32::NEG_INFINITY;
        let mut max_y = f32::NEG_INFINITY;
        let mut upd_bb = |bb: [f32; 4]| {
            min_x = min_x.min(bb[0].min(bb[2]));
            min_y = min_y.min(bb[1].min(bb[3]));
            max_x = max_x.max(bb[0].max(bb[2]));
            max_y = max_y.max(bb[1].max(bb[3]));
        };

        let mut next_doc = prev_doc.clone();
        for m in &next_doc.molecules {
            for a in &m.atoms {
                if select_all || atom_set.contains(&a.id) {
                    upd_bb([a.pos[0], a.pos[1], a.pos[0], a.pos[1]]);
                }
            }
        }
        for g in &next_doc.graphics {
            let gid = g.entity_id();
            let is_tb = matches!(g, crate::model::GraphicEntity::TextBox { .. });
            if select_all || graphic_set.contains(&gid) || (is_tb && text_set.contains(&gid)) {
                upd_bb(g.bounding_box());
            }
        }
        for tb in &next_doc.text_boxes {
            let tid = tb.entity_id();
            if select_all || text_set.contains(&tid) || graphic_set.contains(&tid) {
                upd_bb(tb.bounding_box());
            }
        }
        if !min_x.is_finite() {
            return self
                .get_document_state(doc_id)
                .ok_or_else(|| "No selectable elements to transform".to_string());
        }
        let pivot = [(min_x + max_x) * 0.5, (min_y + max_y) * 0.5];
        let (sin_a, cos_a) = angle_rad.sin_cos();

        for m in &mut next_doc.molecules {
            for a in &mut m.atoms {
                if select_all || atom_set.contains(&a.id) {
                    let dx = (a.pos[0] - pivot[0]) * s;
                    let dy = (a.pos[1] - pivot[1]) * s;
                    a.pos = [pivot[0] + dx * cos_a - dy * sin_a, pivot[1] + dx * sin_a + dy * cos_a];
                    a.label_pos = None;
                    a.label_bbox = None;
                }
            }
        }
        for g in &mut next_doc.graphics {
            let gid = g.entity_id();
            let is_tb = matches!(g, crate::model::GraphicEntity::TextBox { .. });
            if select_all || graphic_set.contains(&gid) || (is_tb && text_set.contains(&gid)) {
                crate::structures::transform_graphic_entity_in_place(g, pivot, pivot, angle_rad, s);
            }
        }
        for tb in &mut next_doc.text_boxes {
            let tid = tb.entity_id();
            if select_all || text_set.contains(&tid) || graphic_set.contains(&tid) {
                crate::structures::transform_graphic_entity_in_place(tb, pivot, pivot, angle_rad, s);
            }
        }
        next_doc.raw_xml = None;

        let mut next_mol = next_doc.merged_molecule();
        next_mol.groups = prev_mol.groups.clone();

        self.cdxml_documents.insert(doc_id.to_string(), next_doc.clone());
        self.molecules.insert(doc_id.to_string(), next_mol.clone());

        let history = self.histories.entry(doc_id.to_string()).or_default();
        history.push(TransactionOp::ReplaceCdxmlAndMolecule {
            prev_doc: Box::new(prev_doc),
            prev_mol: Box::new(prev_mol),
            next_doc: Box::new(next_doc),
            next_mol: Box::new(next_mol),
        });

        self.get_document_state(doc_id)
            .ok_or_else(|| "Failed to get document state after transform".to_string())
    }

    /// Point-click hit-testing for the specified document session.
    pub fn select_at_point(&self, doc_id: &str, x: f32, y: f32, tolerance: f32) -> SelectionResult {
        let mut sel = if let Some(cdxml_doc) = self.cdxml_documents.get(doc_id) {
            crate::selection::select_at_point(cdxml_doc, x, y, tolerance)
        } else if let Some(mol) = self.molecules.get(doc_id) {
            let mut doc = CdxmlDocument::new();
            doc.molecules.push(mol.clone());
            crate::selection::select_at_point(&doc, x, y, tolerance)
        } else {
            SelectionResult::default()
        };
        if let Some(mol) = self.molecules.get(doc_id) {
            crate::chemistry::expand_selection_groups(mol, &mut sel);
        }
        sel
    }

    /// Marquee box selection for the specified document session.
    pub fn select_in_rect(&self, doc_id: &str, rect: [f32; 4]) -> SelectionResult {
        let mut sel = if let Some(cdxml_doc) = self.cdxml_documents.get(doc_id) {
            crate::selection::select_in_rect(cdxml_doc, rect)
        } else if let Some(mol) = self.molecules.get(doc_id) {
            let mut doc = CdxmlDocument::new();
            doc.molecules.push(mol.clone());
            crate::selection::select_in_rect(&doc, rect)
        } else {
            SelectionResult::default()
        };
        if let Some(mol) = self.molecules.get(doc_id) {
            crate::chemistry::expand_selection_groups(mol, &mut sel);
        }
        sel
    }

    /// Lasso polygonal selection for the specified document session.
    pub fn select_in_polygon(&self, doc_id: &str, polygon: &[[f32; 2]]) -> SelectionResult {
        let mut sel = if let Some(cdxml_doc) = self.cdxml_documents.get(doc_id) {
            crate::selection::select_in_polygon(cdxml_doc, polygon)
        } else if let Some(mol) = self.molecules.get(doc_id) {
            let mut doc = CdxmlDocument::new();
            doc.molecules.push(mol.clone());
            crate::selection::select_in_polygon(&doc, polygon)
        } else {
            SelectionResult::default()
        };
        if let Some(mol) = self.molecules.get(doc_id) {
            crate::chemistry::expand_selection_groups(mol, &mut sel);
        }
        sel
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

    pub fn apply_batch_ops(
        &mut self,
        doc_id: &str,
        ops: Vec<TransactionOp>,
    ) -> Option<DocumentStateDto> {
        if ops.is_empty() {
            return self.get_document_state(doc_id);
        }
        self.apply_op(doc_id, TransactionOp::Batch(ops))
    }

    /// Deletes selected atoms (with cascading bond cleanup), bonds, arrows, brackets, texts, and shapes.
    pub fn delete_selection(
        &mut self,
        doc_id: &str,
        atom_ids: &[usize],
        bond_ids: &[usize],
        arrow_ids: &[usize],
        bracket_ids: &[usize],
        text_ids: &[usize],
        shape_ids: &[usize],
    ) -> Option<DocumentStateDto> {
        let mol = self.molecules.entry(doc_id.to_string()).or_default();
        let atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let bond_set: HashSet<usize> = bond_ids.iter().copied().collect();
        let arrow_set: HashSet<usize> = arrow_ids.iter().copied().collect();
        let bracket_set: HashSet<usize> = bracket_ids.iter().copied().collect();
        let text_set: HashSet<usize> = text_ids.iter().copied().collect();
        let shape_set: HashSet<usize> = shape_ids.iter().copied().collect();

        let mut ops = Vec::new();
        for b in &mol.bonds {
            if bond_set.contains(&b.id)
                && !atom_set.contains(&b.source)
                && !atom_set.contains(&b.target)
            {
                ops.push(TransactionOp::RemoveBond(b.clone()));
            }
        }
        for a in &mol.atoms {
            if atom_set.contains(&a.id)
                && let Some(op) = TransactionOp::remove_atom_with_bonds(a.id, mol)
            {
                ops.push(op);
            }
        }
        for ar in &mol.arrows {
            if arrow_set.contains(&ar.id) {
                ops.push(TransactionOp::RemoveArrow(ar.clone()));
            }
        }
        for br in &mol.brackets {
            if bracket_set.contains(&br.id) {
                ops.push(TransactionOp::RemoveBracket(br.clone()));
            }
        }
        for tx in &mol.texts {
            if text_set.contains(&tx.id) {
                ops.push(TransactionOp::RemoveText(tx.clone()));
            }
        }
        for sh in &mol.shapes {
            if shape_set.contains(&sh.id) {
                ops.push(TransactionOp::RemoveShape(sh.clone()));
            }
        }

        if ops.is_empty() {
            return self.get_document_state(doc_id);
        }
        self.apply_op(doc_id, TransactionOp::Batch(ops))
    }

    pub fn group_selection(
        &mut self,
        doc_id: &str,
        atom_ids: Vec<usize>,
        bond_ids: Vec<usize>,
        arrow_ids: Vec<usize>,
        bracket_ids: Vec<usize>,
        text_ids: Vec<usize>,
        shape_ids: Vec<usize>,
    ) -> Option<(usize, DocumentStateDto)> {
        let next_id = {
            let mol = self.molecules.entry(doc_id.to_string()).or_default();
            mol.groups.iter().map(|g| g.id).max().unwrap_or(0) + 1
        };
        let group = ElementGroup {
            id: next_id,
            atom_ids,
            bond_ids,
            arrow_ids,
            bracket_ids,
            text_ids,
            shape_ids,
        };
        let state = self.apply_op(doc_id, TransactionOp::AddGroup(group))?;
        Some((next_id, state))
    }

    pub fn ungroup_selection(
        &mut self,
        doc_id: &str,
        atom_ids: &[usize],
        bond_ids: &[usize],
        arrow_ids: &[usize],
        bracket_ids: &[usize],
        text_ids: &[usize],
        shape_ids: &[usize],
    ) -> Option<DocumentStateDto> {
        let a_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let b_set: HashSet<usize> = bond_ids.iter().copied().collect();
        let ar_set: HashSet<usize> = arrow_ids.iter().copied().collect();
        let br_set: HashSet<usize> = bracket_ids.iter().copied().collect();
        let tx_set: HashSet<usize> = text_ids.iter().copied().collect();
        let sh_set: HashSet<usize> = shape_ids.iter().copied().collect();

        let ops: Vec<TransactionOp> = {
            let mol = self.molecules.entry(doc_id.to_string()).or_default();
            mol.groups
                .iter()
                .filter(|g| {
                    g.atom_ids.iter().any(|id| a_set.contains(id))
                        || g.bond_ids.iter().any(|id| b_set.contains(id))
                        || g.arrow_ids.iter().any(|id| ar_set.contains(id))
                        || g.bracket_ids.iter().any(|id| br_set.contains(id))
                        || g.text_ids.iter().any(|id| tx_set.contains(id))
                        || g.shape_ids.iter().any(|id| sh_set.contains(id))
                })
                .cloned()
                .map(TransactionOp::RemoveGroup)
                .collect()
        };
        if ops.is_empty() {
            return self.get_document_state(doc_id);
        }
        self.apply_op(doc_id, TransactionOp::Batch(ops))
    }

    pub fn reorder_shapes(
        &mut self,
        doc_id: &str,
        shape_ids: &[usize],
        to_front: bool,
    ) -> Option<DocumentStateDto> {
        let sel: HashSet<usize> = shape_ids.iter().copied().collect();
        let (prev_shapes, next_shapes) = {
            let mol = self.molecules.entry(doc_id.to_string()).or_default();
            if mol.shapes.is_empty() || sel.is_empty() {
                return self.get_document_state(doc_id);
            }
            let prev = mol.shapes.clone();
            let (selected, unselected): (Vec<DrawingShape>, Vec<DrawingShape>) =
                mol.shapes.iter().cloned().partition(|s| sel.contains(&s.id));
            let next = if to_front {
                let mut v = unselected;
                v.extend(selected);
                v
            } else {
                let mut v = selected;
                v.extend(unselected);
                v
            };
            (prev, next)
        };
        self.apply_op(
            doc_id,
            TransactionOp::ReorderShapes {
                prev_shapes,
                next_shapes,
            },
        )
    }

    /// Merges selected atoms within `tolerance` distance, rewiring bonds and preserving all CAD graphics.
    pub fn join_selected_atoms(
        &mut self,
        doc_id: &str,
        atom_ids: &[usize],
        tolerance: f32,
    ) -> Result<(usize, DocumentStateDto), String> {
        let mut next_mol = self
            .molecules
            .get(doc_id)
            .cloned()
            .unwrap_or_default();
        let prev_mol = next_mol.clone();

        let sel_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let target_atoms: Vec<Atom> = next_mol
            .atoms
            .iter()
            .filter(|a| sel_set.contains(&a.id))
            .cloned()
            .collect();

        let mut merged_count = 0usize;
        let mut id_map: HashMap<usize, usize> = HashMap::new();
        let mut to_remove: HashSet<usize> = HashSet::new();

        for i in 0..target_atoms.len() {
            let a1 = &target_atoms[i];
            if to_remove.contains(&a1.id) {
                continue;
            }
            for a2 in target_atoms.iter().skip(i + 1) {
                if to_remove.contains(&a2.id) {
                    continue;
                }
                let dx = a1.pos[0] - a2.pos[0];
                let dy = a1.pos[1] - a2.pos[1];
                if (dx * dx + dy * dy).sqrt() <= tolerance {
                    id_map.insert(a2.id, a1.id);
                    to_remove.insert(a2.id);
                    merged_count += 1;
                }
            }
        }

        if merged_count == 0 {
            let st = self
                .get_document_state(doc_id)
                .ok_or_else(|| "Document session not found".to_string())?;
            return Ok((0, st));
        }

        next_mol.atoms.retain(|a| !to_remove.contains(&a.id));
        let mut dedup_bonds: Vec<Bond> = Vec::with_capacity(next_mol.bonds.len());
        for mut b in next_mol.bonds {
            b.source = id_map.get(&b.source).copied().unwrap_or(b.source);
            b.target = id_map.get(&b.target).copied().unwrap_or(b.target);
            if b.source == b.target {
                continue;
            }
            if !dedup_bonds.iter().any(|eb| eb.connects(b.source, b.target)) {
                dedup_bonds.push(b);
            }
        }
        next_mol.bonds = dedup_bonds;

        let st = self
            .apply_op(
                doc_id,
                TransactionOp::SetFullMolecule {
                    prev: Box::new(prev_mol),
                    next: Box::new(next_mol),
                },
            )
            .ok_or_else(|| "Join operation blocked by capability".to_string())?;
        Ok((merged_count, st))
    }

    /// Sprouts a new atom+bond or connects two atoms from interactive bond drag/click.
    pub fn sprout_or_connect_bond(
        &mut self,
        doc_id: &str,
        source_atom_id: Option<usize>,
        start_pos: [f32; 2],
        end_pos: [f32; 2],
        target_atom_id: Option<usize>,
        bond_type: BondType,
        element: &str,
    ) -> Result<(Vec<usize>, Vec<usize>, DocumentStateDto), String> {
        let mut next_mol = self.molecules.entry(doc_id.to_string()).or_default().clone();
        let prev_mol = next_mol.clone();
        let mut new_atoms = Vec::new();
        let mut new_bonds = Vec::new();

        let src_id = if let Some(sid) = source_atom_id
            && next_mol.get_atom(sid).is_some()
        {
            sid
        } else {
            let aid = next_mol.add_atom("C", start_pos);
            new_atoms.push(aid);
            aid
        };

        let tgt_id = if let Some(tid) = target_atom_id
            && tid != src_id
            && next_mol.get_atom(tid).is_some()
        {
            tid
        } else {
            let aid = next_mol.add_atom(element, end_pos);
            new_atoms.push(aid);
            aid
        };

        if let Some(existing) = next_mol.find_bond_between_mut(src_id, tgt_id) {
            existing.bond_type = bond_type;
            new_bonds.push(existing.id);
        } else {
            let bid = next_mol.add_bond(src_id, tgt_id, bond_type);
            new_bonds.push(bid);
        }

        let st = self
            .apply_op(
                doc_id,
                TransactionOp::SetFullMolecule {
                    prev: Box::new(prev_mol),
                    next: Box::new(next_mol),
                },
            )
            .ok_or_else(|| "Bond operation failed".to_string())?;
        Ok((new_atoms, new_bonds, st))
    }

    /// Stamps/merges an incoming `Molecule` subgraph (atoms, bonds, shapes, arrows, brackets, texts)
    /// with optional center translation, rotation, and scale — replacing JS `stampMolecule` + `transformSvgPath`.
    pub fn merge_molecule_subgraph(
        &mut self,
        doc_id: &str,
        incoming: Molecule,
        center: Option<[f32; 2]>,
        angle_rad: Option<f32>,
        scale: Option<f32>,
    ) -> Result<StampCdxmlResultDto, String> {
        let mut next_mol = self.molecules.entry(doc_id.to_string()).or_default().clone();
        let prev_mol = next_mol.clone();

        let mut min_x = f32::INFINITY;
        let mut min_y = f32::INFINITY;
        let mut max_x = f32::NEG_INFINITY;
        let mut max_y = f32::NEG_INFINITY;

        for a in &incoming.atoms {
            min_x = min_x.min(a.pos[0]);
            min_y = min_y.min(a.pos[1]);
            max_x = max_x.max(a.pos[0]);
            max_y = max_y.max(a.pos[1]);
        }
        for s in &incoming.shapes {
            min_x = min_x.min(s.start_pos[0].min(s.end_pos[0]));
            min_y = min_y.min(s.start_pos[1].min(s.end_pos[1]));
            max_x = max_x.max(s.start_pos[0].max(s.end_pos[0]));
            max_y = max_y.max(s.start_pos[1].max(s.end_pos[1]));
        }
        for ar in &incoming.arrows {
            min_x = min_x.min(ar.start_pos[0].min(ar.end_pos[0]));
            min_y = min_y.min(ar.start_pos[1].min(ar.end_pos[1]));
            max_x = max_x.max(ar.start_pos[0].max(ar.end_pos[0]));
            max_y = max_y.max(ar.start_pos[1].max(ar.end_pos[1]));
        }
        for br in &incoming.brackets {
            min_x = min_x.min(br.start_pos[0].min(br.end_pos[0]));
            min_y = min_y.min(br.start_pos[1].min(br.end_pos[1]));
            max_x = max_x.max(br.start_pos[0].max(br.end_pos[0]));
            max_y = max_y.max(br.start_pos[1].max(br.end_pos[1]));
        }
        for tx in &incoming.texts {
            min_x = min_x.min(tx.pos[0]);
            min_y = min_y.min(tx.pos[1]);
            max_x = max_x.max(tx.pos[0] + 24.0);
            max_y = max_y.max(tx.pos[1] + 14.0);
        }

        let (src_cx, src_cy) = if min_x.is_finite() && min_y.is_finite() {
            ((min_x + max_x) * 0.5, (min_y + max_y) * 0.5)
        } else {
            (0.0, 0.0)
        };
        let anchor = center.unwrap_or([src_cx, src_cy]);
        let theta = angle_rad.unwrap_or(0.0);
        let sc = scale.unwrap_or(1.0).max(0.05);
        let (cos_t, sin_t) = (theta.cos(), theta.sin());

        let xform_pt = |p: [f32; 2]| -> [f32; 2] {
            let dx = (p[0] - src_cx) * sc;
            let dy = (p[1] - src_cy) * sc;
            [
                anchor[0] + dx * cos_t - dy * sin_t,
                anchor[1] + dx * sin_t + dy * cos_t,
            ]
        };

        let mut atom_id_map: HashMap<usize, usize> = HashMap::new();
        let mut added_atom_ids = Vec::new();
        let mut added_bond_ids = Vec::new();
        let mut added_graphic_ids = Vec::new();
        let mut added_text_ids = Vec::new();

        for mut a in incoming.atoms {
            let old_id = a.id;
            let new_id = next_mol.next_atom_id.max(
                next_mol.atoms.iter().map(|x| x.id).max().unwrap_or(0) + 1,
            );
            next_mol.next_atom_id = new_id + 1;
            a.id = new_id;
            a.pos = xform_pt(a.pos);
            atom_id_map.insert(old_id, new_id);
            added_atom_ids.push(new_id);
            next_mol.atoms.push(a);
        }

        for mut b in incoming.bonds {
            if let (Some(&ns), Some(&nt)) = (atom_id_map.get(&b.source), atom_id_map.get(&b.target))
            {
                let new_id = next_mol.next_bond_id.max(
                    next_mol.bonds.iter().map(|x| x.id).max().unwrap_or(0) + 1,
                );
                next_mol.next_bond_id = new_id + 1;
                b.id = new_id;
                b.source = ns;
                b.target = nt;
                added_bond_ids.push(new_id);
                next_mol.bonds.push(b);
            }
        }

        let mut next_gid = next_mol
            .shapes
            .iter()
            .map(|s| s.id)
            .chain(next_mol.arrows.iter().map(|a| a.id))
            .chain(next_mol.brackets.iter().map(|b| b.id))
            .max()
            .unwrap_or(0)
            + 1;

        let mut added_shape_ids = Vec::new();
        let mut added_arrow_ids = Vec::new();
        let mut added_bracket_ids = Vec::new();

        for mut s in incoming.shapes {
            s.id = next_gid;
            next_gid += 1;
            if let Some(ref d) = s.svg_path {
                let s_min_x = s.start_pos[0].min(s.end_pos[0]);
                let s_min_y = s.start_pos[1].min(s.end_pos[1]);
                let (new_d, new_start, new_end) = crate::structures::templates::transform_svg_path_rust(
                    d,
                    sc,
                    theta,
                    s_min_x - src_cx,
                    s_min_y - src_cy,
                    anchor,
                );
                s.svg_path = Some(new_d);
                s.start_pos = new_start;
                s.end_pos = new_end;
            } else {
                s.start_pos = xform_pt(s.start_pos);
                s.end_pos = xform_pt(s.end_pos);
            }
            added_shape_ids.push(s.id);
            added_graphic_ids.push(s.id);
            next_mol.shapes.push(s);
        }

        for mut ar in incoming.arrows {
            ar.id = next_gid;
            next_gid += 1;
            ar.start_pos = xform_pt(ar.start_pos);
            ar.end_pos = xform_pt(ar.end_pos);
            added_arrow_ids.push(ar.id);
            added_graphic_ids.push(ar.id);
            next_mol.arrows.push(ar);
        }

        for mut br in incoming.brackets {
            br.id = next_gid;
            next_gid += 1;
            br.start_pos = xform_pt(br.start_pos);
            br.end_pos = xform_pt(br.end_pos);
            added_bracket_ids.push(br.id);
            added_graphic_ids.push(br.id);
            next_mol.brackets.push(br);
        }

        let mut next_tid = next_mol.texts.iter().map(|t| t.id).max().unwrap_or(0) + 1;
        for mut tx in incoming.texts {
            tx.id = next_tid;
            next_tid += 1;
            tx.pos = xform_pt(tx.pos);
            added_text_ids.push(tx.id);
            next_mol.texts.push(tx);
        }

        for col in incoming.color_table {
            if !next_mol.color_table.iter().any(|c| {
                (c[0] - col[0]).abs() < 1e-4
                    && (c[1] - col[1]).abs() < 1e-4
                    && (c[2] - col[2]).abs() < 1e-4
            }) {
                next_mol.color_table.push(col);
            }
        }

        let total_entities = added_atom_ids.len() + added_graphic_ids.len() + added_text_ids.len();
        let group_id = if added_atom_ids.is_empty() && total_entities > 1 {
            let gid = next_mol.groups.iter().map(|g| g.id).max().unwrap_or(0) + 1;
            next_mol.groups.push(ElementGroup {
                id: gid,
                atom_ids: Vec::new(),
                bond_ids: Vec::new(),
                arrow_ids: added_arrow_ids,
                bracket_ids: added_bracket_ids,
                text_ids: added_text_ids.clone(),
                shape_ids: added_shape_ids,
            });
            Some(gid)
        } else {
            None
        };

        let document_state = self
            .apply_op(
                doc_id,
                TransactionOp::SetFullMolecule {
                    prev: Box::new(prev_mol),
                    next: Box::new(next_mol),
                },
            )
            .ok_or_else(|| "Merge molecule subgraph failed".to_string())?;

        Ok(StampCdxmlResultDto {
            document_state,
            added_atom_ids,
            added_bond_ids,
            added_graphic_ids,
            added_text_ids,
            group_id,
        })
    }

    /// Applies color / fill / typography updates to selected entities in a single reversible transaction.
    #[allow(clippy::too_many_arguments)]
    pub fn apply_style_patch(
        &mut self,
        doc_id: &str,
        atom_ids: &[usize],
        bond_ids: &[usize],
        shape_ids: &[usize],
        text_ids: &[usize],
        color: Option<String>,
        fill_color: Option<String>,
        font_family: Option<String>,
        font_size: Option<f32>,
        bold: Option<bool>,
        italic: Option<bool>,
        alignment: Option<String>,
    ) -> Option<DocumentStateDto> {
        let a_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let b_set: HashSet<usize> = bond_ids.iter().copied().collect();
        let s_set: HashSet<usize> = shape_ids.iter().copied().collect();
        let t_set: HashSet<usize> = text_ids.iter().copied().collect();

        let mut ops = Vec::new();
        let rgb_opt = color.as_deref().and_then(crate::model::parse_hex_rgb);

        {
            let mol = self.molecules.entry(doc_id.to_string()).or_default();
            if let Some(rgb) = rgb_opt
                && !mol.color_table.iter().any(|c| {
                    (c[0] - rgb[0]).abs() < 1e-4
                        && (c[1] - rgb[1]).abs() < 1e-4
                        && (c[2] - rgb[2]).abs() < 1e-4
                })
            {
                mol.color_table.push(rgb);
            }

            for a in &mol.atoms {
                if !a_set.contains(&a.id) {
                    continue;
                }
                let mut next = a.clone();
                if let Some(rgb) = rgb_opt {
                    next.color = Some(rgb);
                }
                if let Some(ref ff) = font_family {
                    next.font_family = Some(ff.clone());
                }
                if let Some(fs) = font_size {
                    next.font_size = Some(fs);
                }
                if next != *a {
                    ops.push(TransactionOp::UpdateAtom {
                        prev: a.clone(),
                        next,
                    });
                }
            }

            for b in &mol.bonds {
                if !b_set.contains(&b.id) {
                    continue;
                }
                let mut next = b.clone();
                if let Some(rgb) = rgb_opt {
                    next.color = Some(rgb);
                }
                if next != *b {
                    ops.push(TransactionOp::UpdateBond {
                        prev: b.clone(),
                        next,
                    });
                }
            }

            for s in &mol.shapes {
                if !s_set.contains(&s.id) {
                    continue;
                }
                let mut next = s.clone();
                if let Some(ref c) = color {
                    next.stroke_color = Some(c.clone());
                }
                if let Some(ref fc) = fill_color {
                    next.fill_color = Some(fc.clone());
                }
                if next != *s {
                    ops.push(TransactionOp::UpdateShape {
                        prev: s.clone(),
                        next,
                    });
                }
            }

            for t in &mol.texts {
                if !t_set.contains(&t.id) {
                    continue;
                }
                let mut next = t.clone();
                if let Some(ref c) = color {
                    next.color = Some(c.clone());
                }
                if let Some(ref ff) = font_family {
                    next.font_family = Some(ff.clone());
                }
                if let Some(fs) = font_size {
                    next.font_size = Some(fs);
                }
                if let Some(b_val) = bold {
                    next.bold = Some(b_val);
                }
                if let Some(i_val) = italic {
                    next.italic = Some(i_val);
                }
                if let Some(ref al) = alignment {
                    next.alignment = Some(al.clone());
                }
                if next != *t {
                    ops.push(TransactionOp::UpdateText {
                        prev: t.clone(),
                        next,
                    });
                }
            }
        }

        if ops.is_empty() {
            return self.get_document_state(doc_id);
        }
        self.apply_op(doc_id, TransactionOp::Batch(ops))
    }

    /// Uniformly scales all coordinates in a document when applying a journal bond-length preset.
    pub fn scale_document_coordinates(
        &mut self,
        doc_id: &str,
        ratio: f32,
    ) -> Option<DocumentStateDto> {
        if !ratio.is_finite() || (ratio - 1.0).abs() < 1e-4 {
            return self.get_document_state(doc_id);
        }
        let mut next = self.molecules.get(doc_id)?.clone();
        let prev = next.clone();
        for a in &mut next.atoms {
            a.pos[0] *= ratio;
            a.pos[1] *= ratio;
        }
        for ar in &mut next.arrows {
            ar.start_pos[0] *= ratio;
            ar.start_pos[1] *= ratio;
            ar.end_pos[0] *= ratio;
            ar.end_pos[1] *= ratio;
        }
        for br in &mut next.brackets {
            br.start_pos[0] *= ratio;
            br.start_pos[1] *= ratio;
            br.end_pos[0] *= ratio;
            br.end_pos[1] *= ratio;
        }
        for s in &mut next.shapes {
            s.start_pos[0] *= ratio;
            s.start_pos[1] *= ratio;
            s.end_pos[0] *= ratio;
            s.end_pos[1] *= ratio;
        }
        for t in &mut next.texts {
            t.pos[0] *= ratio;
            t.pos[1] *= ratio;
        }
        self.apply_op(
            doc_id,
            TransactionOp::SetFullMolecule {
                prev: Box::new(prev),
                next: Box::new(next),
            },
        )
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

    #[test]
    fn test_stamp_cdxml_figure_and_chemical_preservation_e2e() {
        let mut registry = DocumentHistoryRegistry::new();
        let doc_id = "ctp_e2e_session";
        registry.open_document(doc_id, None);

        // 1. Stamp a shaded BioDraw figure ("organelles/1")
        let tmpl_fig = crate::structures::get_template("organelles/1").expect("organelles/1 must exist");
        assert!(tmpl_fig.is_figure);
        let stamp_res = registry
            .stamp_cdxml_template(doc_id, &tmpl_fig.cdxml, [300.0, 260.0], 0.0, 1.0, None, true)
            .expect("stamp_cdxml_template must succeed");
        assert!(!stamp_res.added_graphic_ids.is_empty());
        assert!(stamp_res.group_id.is_some());
        assert!(stamp_res.document_state.raster.is_some());

        let shaded_count_before = registry
            .get_cdxml_document(doc_id)
            .unwrap()
            .graphics
            .iter()
            .filter(|g| matches!(
                g,
                crate::model::GraphicEntity::Curve { shaded: true, .. }
                    | crate::model::GraphicEntity::Oval { shaded: true, .. }
            ))
            .count();

        // 2. Stamp a normalized chemical structure ("hexoses/1") on the same canvas
        let tmpl_hex = crate::structures::get_template("hexoses/1").expect("hexoses/1 must exist");
        assert!(!tmpl_hex.is_figure);
        let stamp_chem = registry
            .stamp_cdxml_template(doc_id, &tmpl_hex.cdxml, [560.0, 260.0], 0.0, 1.0, Some(42.0), false)
            .expect("chemical stamp must succeed");
        assert!(!stamp_chem.added_atom_ids.is_empty());

        // 3. Perform a chemical edit (add atom/bond via apply_op) and verify shaded BioDraw graphics survive intact!
        let new_aid = registry.apply_op(doc_id, TransactionOp::AddAtom(Atom::new(9999, "O", [650.0, 260.0])));
        assert!(new_aid.is_some());
        let shaded_count_after = registry
            .get_cdxml_document(doc_id)
            .unwrap()
            .graphics
            .iter()
            .filter(|g| matches!(
                g,
                crate::model::GraphicEntity::Curve { shaded: true, .. }
                    | crate::model::GraphicEntity::Oval { shaded: true, .. }
            ))
            .count();
        assert_eq!(
            shaded_count_before, shaded_count_after,
            "Shaded CDXML graphics must survive subsequent chemical edits without loss"
        );

        // 4. Transform (rotate + scale) the figure group in-place, then undo & redo
        let xformed = registry
            .transform_selection(
                doc_id,
                &[],
                &[],
                &stamp_res.added_graphic_ids,
                &stamp_res.added_text_ids,
                0.4,
                1.25,
            )
            .expect("transform_selection must succeed");
        assert!(xformed.raster.is_some());

        let undone = registry.undo_session(doc_id).expect("undo transform must succeed");
        assert!(undone.raster.is_some());
        let redone = registry.redo_session(doc_id).expect("redo transform must succeed");
        assert!(redone.raster.is_some());
    }
}
