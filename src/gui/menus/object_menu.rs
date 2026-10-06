use crate::gui::app::ChemDrawApp;
use eframe::egui;

/// Renders the ChemDraw standard Object (对象) menu
pub fn render_object_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui) {
    let lang = app.language;
    ui.menu_button(lang.menu_object(), |ui| {
        let has_sel = app.current_tab().canvas_state.has_selection();
        if ui.add_enabled(has_sel, egui::Button::new(lang.obj_rotate_cw())).clicked() {
            app.rotate_selected(std::f32::consts::FRAC_PI_2);
            ui.close();
        }
        if ui.add_enabled(has_sel, egui::Button::new(lang.obj_rotate_ccw())).clicked() {
            app.rotate_selected(-std::f32::consts::FRAC_PI_2);
            ui.close();
        }
        if ui.add_enabled(has_sel, egui::Button::new(lang.obj_flip_h())).clicked() {
            app.flip_selected_horizontal();
            ui.close();
        }
        if ui.add_enabled(has_sel, egui::Button::new(lang.obj_flip_v())).clicked() {
            app.flip_selected_vertical();
            ui.close();
        }
        ui.separator();

        let selected_atom_ids = app.get_selected_atom_ids();
        let can_align = selected_atom_ids.len() >= 2;
        let can_dist = selected_atom_ids.len() >= 3;

        if ui.add_enabled(can_align, egui::Button::new("⬅ 左对齐 (Align Left)")).clicked() {
            app.push_undo();
            crate::features::align_atoms(&mut app.current_tab_mut().molecule.atoms, &selected_atom_ids, crate::features::AlignmentMode::Left);
            app.status_message = "已左对齐选中原子。".to_string();
            ui.close();
        }
        if ui.add_enabled(can_align, egui::Button::new("➡ 右对齐 (Align Right)")).clicked() {
            app.push_undo();
            crate::features::align_atoms(&mut app.current_tab_mut().molecule.atoms, &selected_atom_ids, crate::features::AlignmentMode::Right);
            app.status_message = "已右对齐选中原子。".to_string();
            ui.close();
        }
        if ui.add_enabled(can_align, egui::Button::new("⬆ 顶端对齐 (Align Top)")).clicked() {
            app.push_undo();
            crate::features::align_atoms(&mut app.current_tab_mut().molecule.atoms, &selected_atom_ids, crate::features::AlignmentMode::Top);
            app.status_message = "已顶端对齐选中原子。".to_string();
            ui.close();
        }
        if ui.add_enabled(can_align, egui::Button::new("⬇ 底端对齐 (Align Bottom)")).clicked() {
            app.push_undo();
            crate::features::align_atoms(&mut app.current_tab_mut().molecule.atoms, &selected_atom_ids, crate::features::AlignmentMode::Bottom);
            app.status_message = "已底端对齐选中原子。".to_string();
            ui.close();
        }
        if ui.add_enabled(can_align, egui::Button::new("⬌ 水平居中对齐 (Center X)")).clicked() {
            app.push_undo();
            crate::features::align_atoms(&mut app.current_tab_mut().molecule.atoms, &selected_atom_ids, crate::features::AlignmentMode::CenterX);
            app.status_message = "已水平居中对齐选中原子。".to_string();
            ui.close();
        }
        if ui.add_enabled(can_align, egui::Button::new("⬍ 垂直居中对齐 (Center Y)")).clicked() {
            app.push_undo();
            crate::features::align_atoms(&mut app.current_tab_mut().molecule.atoms, &selected_atom_ids, crate::features::AlignmentMode::CenterY);
            app.status_message = "已垂直居中对齐选中原子。".to_string();
            ui.close();
        }
        ui.separator();
        if ui.add_enabled(can_dist, egui::Button::new("⋯ 水平等距分布 (Distribute H)")).clicked() {
            app.push_undo();
            crate::features::distribute_atoms(&mut app.current_tab_mut().molecule.atoms, &selected_atom_ids, crate::features::DistributionMode::Horizontal);
            app.status_message = "已水平等距分布选中原子。".to_string();
            ui.close();
        }
        if ui.add_enabled(can_dist, egui::Button::new("⋮ 垂直等距分布 (Distribute V)")).clicked() {
            app.push_undo();
            crate::features::distribute_atoms(&mut app.current_tab_mut().molecule.atoms, &selected_atom_ids, crate::features::DistributionMode::Vertical);
            app.status_message = "已垂直等距分布选中原子。".to_string();
            ui.close();
        }
    });
}
