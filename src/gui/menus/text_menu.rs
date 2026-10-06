use crate::gui::app::ChemDrawApp;
use eframe::egui;

/// Renders the ChemDraw standard Text (文本与排版) menu
pub fn render_text_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui) {
    let lang = app.language;
    ui.menu_button(lang.menu_text(), |ui| {
        if ui.button("期刊排版与原子字体规范 (ACS/RSC/Wiley)...").clicked() {
            app.style_dialog = true;
            ui.close();
        }
        if ui.button("软件界面字号与缩放设置...").clicked() {
            app.style_dialog = true;
            ui.close();
        }
        ui.separator();
        if ui.button("上标 (Superscript Ctrl++)").clicked() {
            ui.close();
        }
        if ui.button("下标 (Subscript Ctrl+-)").clicked() {
            ui.close();
        }
        if ui.button("化学分子式智能格式化").clicked() {
            ui.close();
        }
    });
}
