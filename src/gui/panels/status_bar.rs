use crate::gui::tab::CanvasTab;
use eframe::egui::{self, Color32, RichText};

/// Renders the bottom status bar with valence warnings, coordinates, and selection statistics
pub fn render_status_bar(
    ui: &mut egui::Ui,
    status_message: &str,
    valence_warnings: usize,
    tab: &CanvasTab,
) {
    ui.horizontal(|ui| {
        ui.label(RichText::new(status_message).small());
        ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
            if valence_warnings > 0 {
                ui.label(
                    RichText::new(format!("⚠️ {} 处价态异常警告", valence_warnings))
                        .color(Color32::from_rgb(235, 87, 87))
                        .small(),
                );
            }
            let sel_info = if tab.canvas_state.has_selection() {
                format!(
                    " | 选中: {} 原子, {} 键",
                    tab.canvas_state.selected_atoms.len(),
                    tab.canvas_state.selected_bonds.len()
                )
            } else {
                String::new()
            };
            ui.label(
                RichText::new(format!(
                    "视口: {}/{} 原子, {}/{} 键 | 缩放: {:.0}%{}",
                    tab.canvas_state.visible_atoms,
                    tab.molecule.atoms.len(),
                    tab.canvas_state.visible_bonds,
                    tab.molecule.bonds.len(),
                    tab.canvas_state.zoom * 100.0,
                    sel_info
                ))
                .weak()
                .small(),
            );
        });
    });
}
