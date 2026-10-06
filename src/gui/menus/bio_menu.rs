use crate::gui::app::ChemDrawApp;
use eframe::egui;

/// Renders the ChemDraw standard Bio (生物与大分子) menu
pub fn render_bio_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui) {
    let lang = app.language;
    ui.menu_button(lang.menu_bio(), |ui| {
        if ui.button("多肽与氨基酸序列 (Amino Acids)").clicked() {
            ui.close();
        }
        if ui.button("DNA / RNA 寡核苷酸链 (Oligos)").clicked() {
            ui.close();
        }
        if ui.button("聚合物中括号标注 (Polymer Brackets)").clicked() {
            ui.close();
        }
        ui.separator();
        if ui.button("细胞膜双分子层 (Lipid Bilayer)").clicked() {
            ui.close();
        }
        if ui.button("抗体药物偶联物 (ADC)").clicked() {
            ui.close();
        }
    });
}
