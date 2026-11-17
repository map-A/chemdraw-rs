use crate::atom::Atom;
use crate::bond::{Bond, BondType};
use crate::element::Element;
use crate::graphics::{DrawingBracket, DrawingShape, ElementGroup, ReactionArrow, TextAnnotation};
use crate::molecule::Molecule;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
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
        prev: Element,
        next: Element,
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
                    a.element = *next;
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
                prev: *next,
                next: *prev,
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
            Self::Batch(ops) => Self::Batch(ops.iter().rev().map(|op| op.inverse()).collect()),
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

/// Thread-safe central document transaction registry for multi-document workflows.
#[derive(Debug, Default)]
pub struct DocumentHistoryRegistry {
    histories: HashMap<String, TransactionManager>,
    molecules: HashMap<String, Molecule>,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DocumentStateDto {
    pub molecule: Molecule,
    pub can_undo: bool,
    pub can_redo: bool,
    pub undo_count: usize,
    pub redo_count: usize,
}

impl DocumentHistoryRegistry {
    pub fn new() -> Self {
        Self::default()
    }

    pub fn open_document(&mut self, doc_id: &str, initial: Option<Molecule>) -> DocumentStateDto {
        let mol = initial.unwrap_or_default();
        self.molecules.insert(doc_id.to_string(), mol);
        self.histories.insert(doc_id.to_string(), TransactionManager::new());
        self.get_document_state(doc_id)
            .expect("document session must be present immediately after insert")
    }

    pub fn close_document(&mut self, doc_id: &str) {
        self.molecules.remove(doc_id);
        self.histories.remove(doc_id);
    }

    pub fn get_molecule(&self, doc_id: &str) -> Option<&Molecule> {
        self.molecules.get(doc_id)
    }

    pub fn get_molecule_mut(&mut self, doc_id: &str) -> Option<&mut Molecule> {
        self.molecules.get_mut(doc_id)
    }

    pub fn ensure_molecule_mut(&mut self, doc_id: &str) -> &mut Molecule {
        if !self.molecules.contains_key(doc_id) {
            self.molecules.insert(doc_id.to_string(), Molecule::default());
            self.histories.insert(doc_id.to_string(), TransactionManager::new());
        }
        self.molecules.get_mut(doc_id)
            .expect("document molecule must exist after ensure check")
    }

    pub fn get_document_state(&self, doc_id: &str) -> Option<DocumentStateDto> {
        let mol = self.molecules.get(doc_id)?;
        let (can_undo, can_redo, undo_count, redo_count) = match self.histories.get(doc_id) {
            Some(h) => (h.can_undo(), h.can_redo(), h.undo_count(), h.redo_count()),
            None => (false, false, 0, 0),
        };
        Some(DocumentStateDto {
            molecule: mol.clone(),
            can_undo,
            can_redo,
            undo_count,
            redo_count,
        })
    }

    pub fn apply_op(&mut self, doc_id: &str, op: TransactionOp) -> Option<DocumentStateDto> {
        let mol = self.molecules.entry(doc_id.to_string()).or_default();
        op.apply(mol);
        let history = self.histories.entry(doc_id.to_string()).or_default();
        history.push(op);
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
        self.get_document_state(doc_id)
            .expect("document session must be present when replacing state")
    }

    pub fn get_or_create(&mut self, doc_id: &str) -> &mut TransactionManager {
        self.histories.entry(doc_id.to_string()).or_default()
    }

    pub fn push_op(&mut self, doc_id: &str, op: TransactionOp) {
        self.get_or_create(doc_id).push(op);
    }

    pub fn commit_snapshot(&mut self, doc_id: &str, prev: &Molecule, next: &Molecule) -> bool {
        self.molecules.insert(doc_id.to_string(), next.clone());
        self.get_or_create(doc_id).push_snapshot(prev, next)
    }

    pub fn undo(&mut self, doc_id: &str, mol: &mut Molecule) -> bool {
        let res = self.get_or_create(doc_id).undo(mol);
        if res {
            self.molecules.insert(doc_id.to_string(), mol.clone());
        }
        res
    }

    pub fn redo(&mut self, doc_id: &str, mol: &mut Molecule) -> bool {
        let res = self.get_or_create(doc_id).redo(mol);
        if res {
            self.molecules.insert(doc_id.to_string(), mol.clone());
        }
        res
    }

    pub fn undo_session(&mut self, doc_id: &str) -> Option<DocumentStateDto> {
        let mol = self.molecules.get_mut(doc_id)?;
        let history = self.histories.get_mut(doc_id)?;
        if history.undo(mol) {
            self.get_document_state(doc_id)
        } else {
            None
        }
    }

    pub fn redo_session(&mut self, doc_id: &str) -> Option<DocumentStateDto> {
        let mol = self.molecules.get_mut(doc_id)?;
        let history = self.histories.get_mut(doc_id)?;
        if history.redo(mol) {
            self.get_document_state(doc_id)
        } else {
            None
        }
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
    use crate::element::Element;

    #[test]
    fn test_push_undo_redo_snapshot() {
        let mut mgr = TransactionManager::new();
        let mut mol = Molecule::new();

        let atom1_id = mol.add_atom(Element::C, [100.0, 100.0]);
        let mol1 = mol.clone();

        let atom2_id = mol.add_atom(Element::O, [150.0, 100.0]);
        let bond_id = mol.add_bond(atom1_id, atom2_id, BondType::Single).unwrap();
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

        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::N, [50.0, 0.0]);
        let b1 = mol.add_bond(a1, a2, BondType::Single).unwrap();

        let op = TransactionOp::remove_atom_with_bonds(a1, &mol).unwrap();
        op.apply(&mut mol);
        mgr.push(op);

        assert_eq!(mol.atoms.len(), 1);
        assert_eq!(mol.bonds.len(), 0);

        // Undo delete: both atom and the connected bond must be restored!
        assert!(mgr.undo(&mut mol));
        assert_eq!(mol.atoms.len(), 2);
        assert_eq!(mol.bonds.len(), 1);
        assert_eq!(mol.bonds[0].id, b1);
        assert_eq!(mol.bonds[0].source, a1);
        assert_eq!(mol.bonds[0].target, a2);

        // Redo delete
        assert!(mgr.redo(&mut mol));
        assert_eq!(mol.atoms.len(), 1);
        assert_eq!(mol.bonds.len(), 0);
    }

    #[test]
    fn test_move_atoms_undo_redo() {
        let mut mgr = TransactionManager::new();
        let mut mol = Molecule::new();

        let a1 = mol.add_atom(Element::C, [10.0, 20.0]);
        let op = TransactionOp::MoveAtoms {
            deltas: vec![(a1, 15.0, -5.0)],
        };
        op.apply(&mut mol);
        mgr.push(op);

        assert_eq!(mol.atoms[0].pos, [25.0, 15.0]);

        // Undo move
        assert!(mgr.undo(&mut mol));
        assert_eq!(mol.atoms[0].pos, [10.0, 20.0]);

        // Redo move
        assert!(mgr.redo(&mut mol));
        assert_eq!(mol.atoms[0].pos, [25.0, 15.0]);
    }

    #[test]
    fn test_branching_history_clears_redo() {
        let mut mgr = TransactionManager::new();
        let mut mol = Molecule::new();

        let mol0 = mol.clone();
        mol.add_atom(Element::C, [0.0, 0.0]);
        let mol1 = mol.clone();
        mgr.push_snapshot(&mol0, &mol1);

        mol.add_atom(Element::O, [50.0, 0.0]);
        let mol2 = mol.clone();
        mgr.push_snapshot(&mol1, &mol2);

        assert_eq!(mgr.undo_count(), 2);

        // Undo once
        mgr.undo(&mut mol);
        assert_eq!(mgr.undo_count(), 1);
        assert_eq!(mgr.redo_count(), 1);

        // Make new action (branch)
        mol.add_atom(Element::N, [100.0, 0.0]);
        let mol3 = mol.clone();
        mgr.push_snapshot(&mol1, &mol3);

        // Redo stack must be cleared
        assert_eq!(mgr.redo_count(), 0);
        assert_eq!(mgr.undo_count(), 2);
    }

    #[test]
    fn test_rotate_atoms_3d_and_depth_fading() {
        let mut mgr = TransactionManager::new();
        let mut mol = Molecule::new();

        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::O, [50.0, 0.0]);
        let _b1 = mol.add_bond(a1, a2, BondType::Single).unwrap();

        let op = TransactionOp::RotateAtoms3D {
            deltas: vec![
                (a1, [0.0, 0.0, 0.0], [0.0, 0.0, 20.0]),
                (a2, [50.0, 0.0, 0.0], [50.0, 0.0, -20.0]),
            ],
        };
        op.apply(&mut mol);
        mgr.push(op);

        assert_eq!(mol.get_atom(a1).unwrap().pos_z, Some(20.0));
        assert_eq!(mol.get_atom(a2).unwrap().pos_z, Some(-20.0));
        assert_eq!(mol.get_atom(a1).unwrap().show_perspective, Some(true));

        // Test depth fading calculation
        let black = [0u8, 0u8, 0u8, 255u8];
        let faded_front = crate::style::calculate_depth_faded_color(black, 20.0, -20.0, 20.0);
        let faded_back = crate::style::calculate_depth_faded_color(black, -20.0, -20.0, 20.0);

        // Closest object (z=20.0) retains darker color than furthest object (z=-20.0)
        assert!(faded_front[0] < faded_back[0]);

        // Undo restores original 2D / 3D position
        assert!(mgr.undo(&mut mol));
        assert_eq!(mol.get_atom(a1).unwrap().pos_z, Some(0.0));
        assert_eq!(mol.get_atom(a2).unwrap().pos_z, Some(0.0));
    }
}
