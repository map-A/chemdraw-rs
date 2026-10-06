use crate::gui::app::ChemDrawApp;
use crate::gui::i18n::Language;
use eframe::egui::{self, Context};

/// Renders the ChemDraw standard View (视图) menu
pub fn render_view_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui, ctx: &Context) {
    let lang = app.language;
    ui.menu_button(lang.menu_view(), |ui| {
        if ui.button("⛶ 居中对齐至最佳视图 (Fit to View, Ctrl+0 / F)").clicked() {
            let tab = app.current_tab_mut();
            tab.canvas_state.fit_to_view(&tab.molecule, ctx.content_rect());
            ui.close();
        }
        if ui.button("＋ 放大画布视图 (Zoom In, Ctrl++)").clicked() {
            app.current_tab_mut().canvas_state.zoom_at(1.18, ctx.content_rect().center(), ctx.content_rect());
            ui.close();
        }
        if ui.button("－ 缩小画布视图 (Zoom Out, Ctrl+-)").clicked() {
            app.current_tab_mut().canvas_state.zoom_at(0.85, ctx.content_rect().center(), ctx.content_rect());
            ui.close();
        }
        if ui.button("↺ 重置视图比例 100% (Ctrl+1)").clicked() {
            let tab = app.current_tab_mut();
            tab.canvas_state.zoom_at(1.0 / tab.canvas_state.zoom, ctx.content_rect().center(), ctx.content_rect());
            ui.close();
        }
        ui.separator();
        if ui.selectable_label(!app.view_mode_3d, lang.mode_2d_sketch()).clicked() {
            app.view_mode_3d = false;
            ui.close();
        }
        if ui.selectable_label(app.view_mode_3d, lang.mode_3d_viewer()).clicked() {
            app.view_mode_3d = true;
            let active = app.active_tab_index().min(app.tabs_len().saturating_sub(1));
            let mol = &app.tabs[active].molecule;
            app.view_3d_state.fit_to_view(mol, ctx.content_rect());
            ui.close();
        }
        ui.separator();
        ui.checkbox(&mut app.current_tab_mut().canvas_state.show_grid, "显示化学坐标标尺与网格 (Grid)");
        ui.checkbox(&mut app.current_tab_mut().canvas_state.snap_to_angle, "标准键角磁力吸附 30°/120° (Snap)");
        ui.separator();
        ui.checkbox(&mut app.toolbar_visible, "显示左侧绘图工具箱 (Toolbar)");
        ui.checkbox(&mut app.toolbar_docked, "工具箱停靠左侧 (Docked)");
        ui.separator();
        ui.checkbox(&mut app.inspector_visible, "显示分子属性检查器 (Inspector, Ctrl+B)");
        ui.checkbox(&mut app.inspector_docked, "属性检查器停靠右侧 (Docked)");
        ui.separator();
        ui.menu_button("界面语言 (Language)", |ui| {
            if ui.selectable_label(app.language == Language::ChineseSimplified, "简体中文 (Chinese)").clicked() {
                app.language = Language::ChineseSimplified;
                ui.close();
            }
            if ui.selectable_label(app.language == Language::English, "English (US)").clicked() {
                app.language = Language::English;
                ui.close();
            }
        });
    });
}
