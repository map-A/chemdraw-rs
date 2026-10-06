use crate::gui::tab::CanvasTab;
use eframe::egui::{self, Color32, Context, RichText};

pub struct FindDialogState {
    pub open: bool,
    pub query: String,
    pub search_mode: FindMode,
    pub current_match_idx: usize,
    pub last_matches_count: usize,
    pub status: Option<String>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum FindMode {
    Element,
    AtomId,
    Charge,
    ValenceWarning,
}

impl FindMode {
    pub fn name(&self) -> &'static str {
        match self {
            FindMode::Element => "按元素符号 (Element Symbol, 如: O, N, Cl)",
            FindMode::AtomId => "按原子编号 (Atom ID, 如: 1, 10)",
            FindMode::Charge => "查找带形式电荷的原子 (Charged Atoms)",
            FindMode::ValenceWarning => "查找异常化合价预警原子 (Valence Warnings)",
        }
    }
}

impl Default for FindDialogState {
    fn default() -> Self {
        Self {
            open: false,
            query: "O".to_string(),
            search_mode: FindMode::Element,
            current_match_idx: 0,
            last_matches_count: 0,
            status: None,
        }
    }
}

/// Execute find next matching atom and highlight it on canvas
pub fn execute_find_next(state: &mut FindDialogState, tab: &mut CanvasTab) {
    let matches: Vec<usize> = match state.search_mode {
        FindMode::Element => {
            let q = state.query.trim().to_lowercase();
            tab.molecule
                .atoms
                .iter()
                .filter(|a| a.element.symbol().to_lowercase() == q)
                .map(|a| a.id)
                .collect()
        }
        FindMode::AtomId => {
            if let Ok(id) = state.query.trim().parse::<usize>() {
                tab.molecule.atoms.iter().filter(|a| a.id == id).map(|a| a.id).collect()
            } else {
                Vec::new()
            }
        }
        FindMode::Charge => {
            tab.molecule
                .atoms
                .iter()
                .filter(|a| a.charge != 0)
                .map(|a| a.id)
                .collect()
        }
        FindMode::ValenceWarning => {
            let valence_map = tab.molecule.compute_valence_map();
            tab.molecule
                .atoms
                .iter()
                .filter(|a| {
                    let used = valence_map.get(&a.id).copied().unwrap_or(0);
                    tab.molecule.is_valence_exceeded_cached(a, used)
                })
                .map(|a| a.id)
                .collect()
        }
    };

    state.last_matches_count = matches.len();

    if matches.is_empty() {
        state.status = Some("未找到匹配的原子对象".to_string());
        return;
    }

    state.current_match_idx = (state.current_match_idx + 1) % matches.len();
    let hit_id = matches[state.current_match_idx];

    // Select this atom
    tab.canvas_state.clear_selection();
    tab.canvas_state.selected_atoms.insert(hit_id);

    // Center view on this atom
    if let Some(atom) = tab.molecule.get_atom(hit_id) {
        tab.canvas_state.pan = egui::Vec2::new(-atom.pos[0] * tab.canvas_state.zoom, -atom.pos[1] * tab.canvas_state.zoom);
    }

    state.status = Some(format!(
        "匹配 {}/{}：已选中原子 #{} ({})",
        state.current_match_idx + 1,
        matches.len(),
        hit_id,
        tab.molecule.get_atom(hit_id).map(|a| a.element.symbol()).unwrap_or("?")
    ));
}

/// Render Find Dialog
pub fn render_find_dialog(
    ctx: &Context,
    state: &mut FindDialogState,
    tab: &mut CanvasTab,
) {
    if !state.open {
        return;
    }

    egui::Window::new("查找对象与结构 (Find)")
        .collapsible(false)
        .resizable(false)
        .default_size([400.0, 260.0])
        .show(ctx, |ui| {
            ui.label(RichText::new("🔍 检索文档中的原子、基团或异常对象").strong());
            ui.add_space(6.0);

            ui.group(|ui| {
                ui.label(RichText::new("查找类型:").strong());
                let modes = [
                    FindMode::Element,
                    FindMode::AtomId,
                    FindMode::Charge,
                    FindMode::ValenceWarning,
                ];
                for m in modes {
                    ui.radio_value(&mut state.search_mode, m, m.name());
                }
            });

            if state.search_mode == FindMode::Element || state.search_mode == FindMode::AtomId {
                ui.horizontal(|ui| {
                    ui.label("关键词 / 元素代号:");
                    ui.text_edit_singleline(&mut state.query);
                });
            }

            if let Some(s) = &state.status {
                ui.label(RichText::new(s).color(Color32::from_rgb(0, 120, 240)).size(11.0));
            }

            ui.add_space(8.0);
            ui.separator();

            ui.horizontal(|ui| {
                if ui.button(RichText::new("⏭ 查找下一个 (Find Next, F3)").strong()).clicked() {
                    execute_find_next(state, tab);
                }
                if ui.button("关闭").clicked() {
                    state.open = false;
                }
            });
        });
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::chem::{Element, BondType};

    #[test]
    fn test_execute_find_next_element_and_id() {
        let mut tab = CanvasTab::new(1, "Test Canvas".to_string());
        let c0 = tab.molecule.add_atom(Element::C, [0.0, 0.0]);
        let o1 = tab.molecule.add_atom(Element::O, [10.0, 0.0]);
        let n2 = tab.molecule.add_atom(Element::N, [20.0, 0.0]);
        tab.molecule.add_bond(c0, o1, BondType::Single);
        tab.molecule.add_bond(o1, n2, BondType::Single);

        let mut state = FindDialogState::default();

        // 1. Search Element "O"
        state.search_mode = FindMode::Element;
        state.query = "O".to_string();
        execute_find_next(&mut state, &mut tab);
        assert_eq!(state.last_matches_count, 1);
        assert!(tab.canvas_state.selected_atoms.contains(&o1));

        // 2. Search Atom ID
        state.search_mode = FindMode::AtomId;
        state.query = n2.to_string();
        execute_find_next(&mut state, &mut tab);
        assert_eq!(state.last_matches_count, 1);
        assert!(tab.canvas_state.selected_atoms.contains(&n2));

        // 3. Search non-existent
        state.query = "9999".to_string();
        execute_find_next(&mut state, &mut tab);
        assert_eq!(state.last_matches_count, 0);
    }
}

