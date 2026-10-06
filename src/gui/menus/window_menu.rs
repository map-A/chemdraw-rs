use crate::gui::app::ChemDrawApp;
use eframe::egui::{self, Context};

/// Renders the ChemDraw standard Window (窗口布局) menu
pub fn render_window_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui, ctx: &Context) {
    let lang = app.language;
    ui.menu_button(lang.menu_window(), |ui| {
        if ui.button("标准二维绘图画布 (2D Canvas)").clicked() {
            app.view_mode_3d = false;
            ui.close();
        }
        if ui.button("三维球棍模型视图 (Chem3D Window)").clicked() {
            app.view_mode_3d = true;
            let active = app.active_tab_index().min(app.tabs_len().saturating_sub(1));
            let mol = app.tabs[active].molecule.clone();
            app.view_3d_state.fit_to_view(&mol, ctx.content_rect());
            ui.close();
        }
        ui.separator();
        if ui.button(if app.toolbar_docked { "将绘图工具箱切换为浮动窗口 (Float Tools)" } else { "将绘图工具箱停靠至左侧 (Dock Tools)" }).clicked() {
            app.toolbar_visible = true;
            app.toolbar_docked = !app.toolbar_docked;
            ui.close();
        }
        if ui.button(if app.inspector_docked { "将属性检查器切换为浮动窗口 (Float Inspector)" } else { "将属性检查器停靠至右侧 (Dock Inspector)" }).clicked() {
            app.inspector_visible = true;
            app.inspector_docked = !app.inspector_docked;
            ui.close();
        }
    });
}
