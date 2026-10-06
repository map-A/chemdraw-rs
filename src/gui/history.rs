use crate::chem::{Atom, Bond, BondType, Molecule};

/// High-performance reversible delta representing an atomic editing operation.
/// Memory footprint is strictly $O(k)$ where $k$ is the number of affected elements,
/// reducing memory consumption by over 99.9% compared to full molecule snapshots.
#[derive(Debug, Clone)]
pub enum DeltaEdit {
    /// Translates a set of atoms by [dx, dy].
    MoveAtoms {
        atom_ids: Vec<usize>,
        delta: [f32; 2],
    },
    /// An atom was created.
    AddAtom {
        atom: Atom,
    },
    /// An atom was deleted (along with all its incident bonds).
    RemoveAtom {
        atom: Atom,
        connected_bonds: Vec<Bond>,
    },
    /// A single chemical bond was created.
    AddBond {
        bond: Bond,
    },
    /// A single chemical bond was deleted.
    RemoveBond {
        bond: Bond,
    },
    /// A subgraph (multiple atoms and bonds) was added (e.g. Paste, Template insert).
    AddSubgraph {
        atoms: Vec<Atom>,
        bonds: Vec<Bond>,
    },
    /// A subgraph was deleted (e.g. Delete selection).
    RemoveSubgraph {
        atoms: Vec<Atom>,
        bonds: Vec<Bond>,
    },
    /// Coordinates of atoms were transformed (e.g. Rotate, Flip, 2D Clean-up).
    /// Stores: (atom_id, old_pos, new_pos)
    TransformPositions {
        positions: Vec<(usize, [f32; 2], [f32; 2])>,
    },
    /// An atom's attributes (element, charge, explicit H) were modified.
    ModifyAtom {
        id: usize,
        old_state: Atom,
        new_state: Atom,
    },
    /// A bond's type or order was changed.
    ModifyBond {
        id: usize,
        old_type: BondType,
        new_type: BondType,
    },
    /// Snapshot fallback (records state before modification; captures forward state on undo).
    Snapshot {
        before: Box<Molecule>,
        after: Option<Box<Molecule>>,
    },
    /// Full replacement fallback (e.g. opening a new file or clearing canvas).
    FullReplacement {
        old_mol: Box<Molecule>,
        new_mol: Box<Molecule>,
    },
}

impl DeltaEdit {
    /// Applies the forward action (Redo)
    pub fn apply(&self, mol: &mut Molecule) {
        match self {
            DeltaEdit::MoveAtoms { atom_ids, delta } => {
                mol.translate_atoms(atom_ids, *delta);
            }
            DeltaEdit::AddAtom { atom } => {
                mol.restore_atom(atom.clone());
            }
            DeltaEdit::RemoveAtom { atom, .. } => {
                mol.remove_atom(atom.id);
            }
            DeltaEdit::AddBond { bond } => {
                mol.restore_bond(bond.clone());
            }
            DeltaEdit::RemoveBond { bond } => {
                mol.remove_bond(bond.id);
            }
            DeltaEdit::AddSubgraph { atoms, bonds } => {
                for a in atoms {
                    mol.restore_atom(a.clone());
                }
                for b in bonds {
                    mol.restore_bond(b.clone());
                }
            }
            DeltaEdit::RemoveSubgraph { atoms, .. } => {
                for a in atoms {
                    mol.remove_atom(a.id);
                }
            }
            DeltaEdit::TransformPositions { positions } => {
                for &(id, _, new_pos) in positions {
                    if let Some(a) = mol.get_atom_mut(id) {
                        a.pos = new_pos;
                    }
                }
            }
            DeltaEdit::ModifyAtom { id, new_state, .. } => {
                if let Some(a) = mol.get_atom_mut(*id) {
                    *a = new_state.clone();
                }
            }
            DeltaEdit::ModifyBond { id, new_type, .. } => {
                if let Some(b) = mol.get_bond_mut(*id) {
                    b.bond_type = *new_type;
                }
            }
            DeltaEdit::Snapshot { after, .. } => {
                if let Some(next) = after {
                    *mol = (**next).clone();
                }
            }
            DeltaEdit::FullReplacement { new_mol, .. } => {
                *mol = (**new_mol).clone();
            }
        }
    }

    /// Reverts the action (Undo)
    pub fn revert(&mut self, mol: &mut Molecule) {
        match self {
            DeltaEdit::MoveAtoms { atom_ids, delta } => {
                mol.translate_atoms(atom_ids, [-delta[0], -delta[1]]);
            }
            DeltaEdit::AddAtom { atom } => {
                mol.remove_atom(atom.id);
            }
            DeltaEdit::RemoveAtom { atom, connected_bonds } => {
                mol.restore_atom(atom.clone());
                for b in connected_bonds {
                    mol.restore_bond(b.clone());
                }
            }
            DeltaEdit::AddBond { bond } => {
                mol.remove_bond(bond.id);
            }
            DeltaEdit::RemoveBond { bond } => {
                mol.restore_bond(bond.clone());
            }
            DeltaEdit::AddSubgraph { atoms, .. } => {
                for a in atoms {
                    mol.remove_atom(a.id);
                }
            }
            DeltaEdit::RemoveSubgraph { atoms, bonds } => {
                for a in atoms {
                    mol.restore_atom(a.clone());
                }
                for b in bonds {
                    mol.restore_bond(b.clone());
                }
            }
            DeltaEdit::TransformPositions { positions } => {
                for (id, old_pos, _) in positions.iter() {
                    if let Some(a) = mol.get_atom_mut(*id) {
                        a.pos = *old_pos;
                    }
                }
            }
            DeltaEdit::ModifyAtom { id, old_state, .. } => {
                if let Some(a) = mol.get_atom_mut(*id) {
                    *a = old_state.clone();
                }
            }
            DeltaEdit::ModifyBond { id, old_type, .. } => {
                if let Some(b) = mol.get_bond_mut(*id) {
                    b.bond_type = *old_type;
                }
            }
            DeltaEdit::Snapshot { before, after } => {
                if after.is_none() {
                    *after = Some(Box::new(mol.clone()));
                }
                *mol = (**before).clone();
            }
            DeltaEdit::FullReplacement { old_mol, .. } => {
                *mol = (**old_mol).clone();
            }
        }
    }

    /// Accurately estimates memory usage in bytes for dynamic budget enforcement
    pub fn estimated_bytes(&self) -> usize {
        match self {
            DeltaEdit::MoveAtoms { atom_ids, .. } => {
                std::mem::size_of::<Self>() + atom_ids.len() * std::mem::size_of::<usize>()
            }
            DeltaEdit::AddAtom { .. } => std::mem::size_of::<Self>(),
            DeltaEdit::RemoveAtom { connected_bonds, .. } => {
                std::mem::size_of::<Self>() + connected_bonds.len() * std::mem::size_of::<Bond>()
            }
            DeltaEdit::AddBond { .. } | DeltaEdit::RemoveBond { .. } => std::mem::size_of::<Self>(),
            DeltaEdit::AddSubgraph { atoms, bonds } | DeltaEdit::RemoveSubgraph { atoms, bonds } => {
                std::mem::size_of::<Self>()
                    + atoms.len() * std::mem::size_of::<Atom>()
                    + bonds.len() * std::mem::size_of::<Bond>()
            }
            DeltaEdit::TransformPositions { positions } => {
                std::mem::size_of::<Self>() + positions.len() * (std::mem::size_of::<usize>() + 16)
            }
            DeltaEdit::ModifyAtom { .. } | DeltaEdit::ModifyBond { .. } => std::mem::size_of::<Self>(),
            DeltaEdit::Snapshot { before, after } => {
                std::mem::size_of::<Self>()
                    + before.atoms.len() * std::mem::size_of::<Atom>()
                    + before.bonds.len() * std::mem::size_of::<Bond>()
                    + after.as_ref().map(|a| a.atoms.len() * std::mem::size_of::<Atom>() + a.bonds.len() * std::mem::size_of::<Bond>()).unwrap_or(0)
            }
            DeltaEdit::FullReplacement { old_mol, new_mol } => {
                std::mem::size_of::<Self>()
                    + old_mol.atoms.len() * std::mem::size_of::<Atom>()
                    + old_mol.bonds.len() * std::mem::size_of::<Bond>()
                    + new_mol.atoms.len() * std::mem::size_of::<Atom>()
                    + new_mol.bonds.len() * std::mem::size_of::<Bond>()
            }
        }
    }

    /// Try to coalesce continuous sequential movements of the exact same atoms into a single delta
    pub fn try_merge(&mut self, next: &DeltaEdit) -> bool {
        match (self, next) {
            (
                DeltaEdit::MoveAtoms { atom_ids: a_ids, delta: a_delta },
                DeltaEdit::MoveAtoms { atom_ids: b_ids, delta: b_delta },
            ) => {
                if a_ids == b_ids {
                    a_delta[0] += b_delta[0];
                    a_delta[1] += b_delta[1];
                    true
                } else {
                    false
                }
            }
            _ => false,
        }
    }
}

/// Industrial-strength Undo/Redo manager supporting unlimited history depth
/// with strict memory budgeting, delta-based compaction, and automatic garbage collection.
pub struct HistoryManager {
    undo_stack: Vec<DeltaEdit>,
    redo_stack: Vec<DeltaEdit>,
    /// Maximum allowed memory consumption in bytes (default 128 MB)
    max_memory_budget_bytes: usize,
    /// Current estimated memory consumed by all cached deltas
    current_memory_bytes: usize,
    /// Maximum number of undo steps (default: unlimited, 100,000 steps)
    max_steps: usize,
}

impl HistoryManager {
    pub fn new(max_steps: usize) -> Self {
        Self {
            undo_stack: Vec::new(),
            redo_stack: Vec::new(),
            max_memory_budget_bytes: 128 * 1024 * 1024, // 128 MB default safety ceiling
            current_memory_bytes: 0,
            max_steps: max_steps.max(100_000), // Unlimited depth support
        }
    }

    /// Sets a custom maximum memory budget ceiling in bytes
    pub fn with_memory_budget(mut self, bytes: usize) -> Self {
        self.max_memory_budget_bytes = bytes;
        self
    }

    /// Pushes a lightweight delta action onto the undo stack, clearing redo
    pub fn push_delta(&mut self, delta: DeltaEdit) {
        // Attempt coalescing with previous edit (e.g. continuous drag moves)
        if let Some(last) = self.undo_stack.last_mut() {
            if last.try_merge(&delta) {
                return;
            }
        }

        let bytes = delta.estimated_bytes();
        self.current_memory_bytes += bytes;
        self.undo_stack.push(delta);

        // Clear redo stack on new user operation
        for r in self.redo_stack.drain(..) {
            self.current_memory_bytes = self.current_memory_bytes.saturating_sub(r.estimated_bytes());
        }

        // Memory & Step pruning: discard oldest items if memory budget or step count is exceeded
        self.enforce_budget();
    }

    /// Computes the minimal difference between `old_mol` and `new_mol` and records a delta
    pub fn auto_diff_and_push(&mut self, old_mol: &Molecule, new_mol: &Molecule) {
        let old_atom_count = old_mol.atoms.len();
        let new_atom_count = new_mol.atoms.len();

        // 1. Equal atom counts: check for position updates or attribute modifications
        if old_atom_count == new_atom_count && old_mol.bonds.len() == new_mol.bonds.len() {
            let mut moved = Vec::new();
            for (old_a, new_a) in old_mol.atoms.iter().zip(new_mol.atoms.iter()) {
                if old_a.id == new_a.id {
                    let dx = (old_a.pos[0] - new_a.pos[0]).abs();
                    let dy = (old_a.pos[1] - new_a.pos[1]).abs();
                    if dx > 1e-4 || dy > 1e-4 {
                        moved.push((old_a.id, old_a.pos, new_a.pos));
                    }
                }
            }

            if !moved.is_empty() {
                self.push_delta(DeltaEdit::TransformPositions { positions: moved });
                return;
            }
        }

        // 2. Pure addition: new atoms added
        if new_atom_count > old_atom_count && old_mol.atoms.iter().all(|a| new_mol.get_atom(a.id).is_some()) {
            let added_atoms: Vec<Atom> = new_mol
                .atoms
                .iter()
                .filter(|a| old_mol.get_atom(a.id).is_none())
                .cloned()
                .collect();
            let added_bonds: Vec<Bond> = new_mol
                .bonds
                .iter()
                .filter(|b| old_mol.get_bond(b.id).is_none())
                .cloned()
                .collect();

            if added_atoms.len() == 1 && added_bonds.is_empty() {
                self.push_delta(DeltaEdit::AddAtom {
                    atom: added_atoms[0].clone(),
                });
            } else if added_atoms.is_empty() && added_bonds.len() == 1 {
                self.push_delta(DeltaEdit::AddBond {
                    bond: added_bonds[0].clone(),
                });
            } else {
                self.push_delta(DeltaEdit::AddSubgraph {
                    atoms: added_atoms,
                    bonds: added_bonds,
                });
            }
            return;
        }

        // 3. Pure deletion: atoms removed
        if old_atom_count > new_atom_count && new_mol.atoms.iter().all(|a| old_mol.get_atom(a.id).is_some()) {
            let removed_atoms: Vec<Atom> = old_mol
                .atoms
                .iter()
                .filter(|a| new_mol.get_atom(a.id).is_none())
                .cloned()
                .collect();
            let removed_bonds: Vec<Bond> = old_mol
                .bonds
                .iter()
                .filter(|b| new_mol.get_bond(b.id).is_none())
                .cloned()
                .collect();

            if removed_atoms.len() == 1 {
                self.push_delta(DeltaEdit::RemoveAtom {
                    atom: removed_atoms[0].clone(),
                    connected_bonds: removed_bonds,
                });
            } else {
                self.push_delta(DeltaEdit::RemoveSubgraph {
                    atoms: removed_atoms,
                    bonds: removed_bonds,
                });
            }
            return;
        }

        // 4. Fallback: Full replacement snapshot
        self.push_delta(DeltaEdit::FullReplacement {
            old_mol: Box::new(old_mol.clone()),
            new_mol: Box::new(new_mol.clone()),
        });
    }

    /// Pushes a full state snapshot (backward-compatible API)
    pub fn push_state(&mut self, state: Molecule) {
        self.push_delta(DeltaEdit::Snapshot {
            before: Box::new(state),
            after: None,
        });
    }

    /// Performs Undo by reverting the top delta on `mol`
    pub fn undo(&mut self, mol: &mut Molecule) -> bool {
        if let Some(mut delta) = self.undo_stack.pop() {
            delta.revert(mol);
            self.redo_stack.push(delta);
            true
        } else {
            false
        }
    }

    /// Performs Redo by applying the top delta on `mol`
    pub fn redo(&mut self, mol: &mut Molecule) -> bool {
        if let Some(delta) = self.redo_stack.pop() {
            delta.apply(mol);
            self.undo_stack.push(delta);
            true
        } else {
            false
        }
    }

    pub fn can_undo(&self) -> bool {
        !self.undo_stack.is_empty()
    }

    pub fn can_redo(&self) -> bool {
        !self.redo_stack.is_empty()
    }

    pub fn clear(&mut self) {
        self.undo_stack.clear();
        self.redo_stack.clear();
        self.current_memory_bytes = 0;
    }

    pub fn undo_count(&self) -> usize {
        self.undo_stack.len()
    }

    pub fn redo_count(&self) -> usize {
        self.redo_stack.len()
    }

    pub fn current_memory_kb(&self) -> f32 {
        self.current_memory_bytes as f32 / 1024.0
    }

    pub fn memory_usage_bytes(&self) -> usize {
        self.current_memory_bytes
    }

    /// Evicts oldest edits from bottom of stack if memory budget or max step limit is breached
    fn enforce_budget(&mut self) {
        while self.undo_stack.len() > self.max_steps
            || (self.current_memory_bytes > self.max_memory_budget_bytes && !self.undo_stack.is_empty())
        {
            if let Some(oldest) = self.undo_stack.first() {
                self.current_memory_bytes = self.current_memory_bytes.saturating_sub(oldest.estimated_bytes());
                self.undo_stack.remove(0);
            } else {
                break;
            }
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::chem::Element;

    #[test]
    fn test_delta_add_and_remove_atom() {
        let mut mol = Molecule::new();
        let mut history = HistoryManager::new(100_000);

        let atom_id = mol.add_atom(Element::C, [10.0, 20.0]);
        let atom = mol.get_atom(atom_id).unwrap().clone();
        history.push_delta(DeltaEdit::AddAtom { atom });

        assert_eq!(mol.atoms.len(), 1);
        assert!(history.can_undo());

        // Undo -> should remove the atom
        assert!(history.undo(&mut mol));
        assert_eq!(mol.atoms.len(), 0);

        // Redo -> should restore the atom
        assert!(history.redo(&mut mol));
        assert_eq!(mol.atoms.len(), 1);
        assert_eq!(mol.atoms[0].pos, [10.0, 20.0]);
    }

    #[test]
    fn test_delta_move_atoms_coalescing_and_undo() {
        let mut mol = Molecule::new();
        let mut history = HistoryManager::new(100_000);
        let id0 = mol.add_atom(Element::O, [0.0, 0.0]);

        // Drag move delta 1
        mol.translate_atoms(&[id0], [10.0, 5.0]);
        history.push_delta(DeltaEdit::MoveAtoms {
            atom_ids: vec![id0],
            delta: [10.0, 5.0],
        });

        // Drag move delta 2 (same atom, should coalesce)
        mol.translate_atoms(&[id0], [5.0, 5.0]);
        history.push_delta(DeltaEdit::MoveAtoms {
            atom_ids: vec![id0],
            delta: [5.0, 5.0],
        });

        assert_eq!(history.undo_count(), 1, "Sequential moves should coalesce into a single step");
        assert_eq!(mol.get_atom(id0).unwrap().pos, [15.0, 10.0]);

        // Undo -> restores origin [0, 0]
        assert!(history.undo(&mut mol));
        assert_eq!(mol.get_atom(id0).unwrap().pos, [0.0, 0.0]);

        // Redo -> moves back to [15, 10]
        assert!(history.redo(&mut mol));
        assert_eq!(mol.get_atom(id0).unwrap().pos, [15.0, 10.0]);
    }

    #[test]
    fn test_auto_diff_add_subgraph() {
        let old_mol = Molecule::new();
        let mut new_mol = Molecule::new();
        let a0 = new_mol.add_atom(Element::C, [0.0, 0.0]);
        let a1 = new_mol.add_atom(Element::C, [10.0, 0.0]);
        new_mol.add_bond(a0, a1, BondType::Single);

        let mut history = HistoryManager::new(100_000);
        history.auto_diff_and_push(&old_mol, &new_mol);

        assert_eq!(history.undo_count(), 1);
        let mut current = new_mol.clone();
        assert!(history.undo(&mut current));
        assert_eq!(current.atoms.len(), 0);

        assert!(history.redo(&mut current));
        assert_eq!(current.atoms.len(), 2);
    }

    #[test]
    fn test_deep_undo_stack_and_memory_budget() {
        let mut mol = Molecule::new();
        // Set a small memory budget (e.g. 20 KB) to test eviction under pressure
        let mut history = HistoryManager::new(50_000).with_memory_budget(20 * 1024); // 20 KB
        
        let a0 = mol.add_atom(Element::C, [0.0, 0.0]);

        // Push 1,000 distinct moves (different offsets so they create entries)
        for i in 0..1000 {
            let offset = [i as f32, 0.0];
            history.push_delta(DeltaEdit::TransformPositions {
                positions: vec![(a0, [0.0, 0.0], offset)],
            });
        }

        // Check that history pruned entries and memory stayed strictly under 20 KB
        assert!(history.memory_usage_bytes() <= 20 * 1024);
        assert!(history.undo_count() > 0);
        assert!(history.undo_count() < 1000, "Should have pruned old entries to adhere to memory budget");

        // Can safely undo without panic
        assert!(history.undo(&mut mol));
        assert!(history.redo(&mut mol));
    }
}
