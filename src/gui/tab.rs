use crate::chem::Molecule;
use crate::gui::canvas::CanvasState;
use crate::gui::history::HistoryManager;

/// Represents an individual canvas tab (document) in Photoshop/VSCode-style multi-tab layout
pub struct CanvasTab {
    pub id: usize,
    pub title: String,
    pub file_path: Option<String>,
    pub is_dirty: bool,
    pub molecule: Molecule,
    pub history: HistoryManager,
    pub canvas_state: CanvasState,
    pub page_setup: crate::features::PageSetup,
}

impl CanvasTab {
    pub fn new(id: usize, title: String) -> Self {
        Self {
            id,
            title,
            file_path: None,
            is_dirty: false,
            molecule: Molecule::new(),
            history: HistoryManager::new(100_000),
            canvas_state: CanvasState::default(),
            page_setup: crate::features::PageSetup::default(),
        }
    }

    pub fn with_molecule(id: usize, title: String, molecule: Molecule) -> Self {
        let mut tab = Self::new(id, title);
        tab.molecule = molecule;
        tab
    }

    pub fn push_undo(&mut self) {
        self.history.push_state(self.molecule.clone());
        self.is_dirty = true;
        self.canvas_state.invalidate_cache();
    }

    pub fn push_delta(&mut self, delta: crate::gui::history::DeltaEdit) {
        self.history.push_delta(delta);
        self.is_dirty = true;
        self.canvas_state.invalidate_cache();
    }

    pub fn undo(&mut self) -> bool {
        if self.history.undo(&mut self.molecule) {
            self.is_dirty = true;
            self.canvas_state.invalidate_cache();
            true
        } else {
            false
        }
    }

    pub fn redo(&mut self) -> bool {
        if self.history.redo(&mut self.molecule) {
            self.is_dirty = true;
            self.canvas_state.invalidate_cache();
            true
        } else {
            false
        }
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::chem::{BondType, Element};

    #[test]
    fn test_canvas_tab_lifecycle_and_history() {
        let mut tab = CanvasTab::new(1, "Untitled-1".to_string());
        assert_eq!(tab.title, "Untitled-1");
        assert!(!tab.is_dirty);
        assert_eq!(tab.molecule.atoms.len(), 0);

        // Add atom and push undo
        tab.push_undo();
        let a1 = tab.molecule.add_atom(Element::C, [0.0, 0.0]);
        assert_eq!(tab.molecule.atoms.len(), 1);
        assert!(tab.is_dirty);

        // Add another atom
        tab.push_undo();
        let a2 = tab.molecule.add_atom(Element::O, [1.5, 0.0]);
        tab.molecule.add_bond(a1, a2, BondType::Single);
        assert_eq!(tab.molecule.atoms.len(), 2);
        assert_eq!(tab.molecule.bonds.len(), 1);

        // Undo
        assert!(tab.undo());
        assert_eq!(tab.molecule.atoms.len(), 1);

        // Redo
        assert!(tab.redo());
        assert_eq!(tab.molecule.atoms.len(), 2);
    }

    #[test]
    fn test_cross_tab_subgraph_transfer() {
        // Tab 1 with 2 bonded atoms
        let mut tab1 = CanvasTab::new(1, "Tab1".to_string());
        let a0 = tab1.molecule.add_atom(Element::C, [10.0, 10.0]);
        let a1 = tab1.molecule.add_atom(Element::C, [20.0, 10.0]);
        let b0 = tab1.molecule.add_bond(a0, a1, BondType::Single).unwrap();

        // Tab 2 empty
        let mut tab2 = CanvasTab::new(2, "Tab2".to_string());
        assert_eq!(tab2.molecule.atoms.len(), 0);

        // Extract from Tab 1
        let extracted = tab1.molecule.extract_subgraph(&[a0, a1], &[b0]);
        assert_eq!(extracted.atoms.len(), 2);
        assert_eq!(extracted.bonds.len(), 1);

        // Drag/Paste into Tab 2 with offset [100.0, 50.0]
        tab2.push_undo();
        let (new_atoms, new_bonds) = tab2.molecule.merge_subgraph(&extracted, [100.0, 50.0]);
        assert_eq!(new_atoms.len(), 2);
        assert_eq!(new_bonds.len(), 1);
        let mut positions: Vec<[f32; 2]> = new_atoms.iter().map(|&id| tab2.molecule.get_atom(id).unwrap().pos).collect();
        positions.sort_by(|a, b| a[0].partial_cmp(&b[0]).unwrap());
        assert_eq!(positions[0], [110.0, 60.0]);
        assert_eq!(positions[1], [120.0, 60.0]);
        let bond = tab2.molecule.get_bond(new_bonds[0]).unwrap();
        assert!(new_atoms.contains(&bond.source));
        assert!(new_atoms.contains(&bond.target));

        // Verify Tab 2 undo returns to empty
        assert!(tab2.undo());
        assert_eq!(tab2.molecule.atoms.len(), 0);
    }
}
