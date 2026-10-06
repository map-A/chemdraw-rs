use crate::gui::app::ChemDrawApp;
use eframe::egui;

/// Renders the ChemDraw standard Help (帮助) menu
pub fn render_help_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui) {
    let lang = app.language;
    ui.menu_button(lang.menu_help(), |ui| {
        if ui.button("快捷键大全 (Shortcuts)").clicked() {
            app.status_message = "快捷键: Ctrl+Z 撤销, Ctrl+Y 重做, Ctrl+A 全选, Delete 删除, Ctrl+S 保存, Ctrl+F 查找, Ctrl+N 新建画布".to_string();
            ui.close();
        }
        if ui.button("关于 ChemDraw-RS").clicked() {
            app.about_dialog = true;
            ui.close();
        }
    });
}
