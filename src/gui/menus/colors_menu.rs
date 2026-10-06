use crate::gui::app::ChemDrawApp;
use eframe::egui::{self, Color32, RichText};

/// Renders the ChemDraw standard Colors (颜色) menu
pub fn render_colors_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui) {
    let lang = app.language;
    ui.menu_button(lang.menu_colors(), |ui| {
        ui.horizontal(|ui| {
            let colors = [
                (Color32::BLACK, "黑"),
                (Color32::from_rgb(220, 40, 40), "红"),
                (Color32::from_rgb(40, 90, 230), "蓝"),
                (Color32::from_rgb(40, 160, 60), "绿"),
                (Color32::from_rgb(230, 140, 20), "橙"),
                (Color32::from_rgb(140, 40, 200), "紫"),
            ];
            for (color, label) in colors {
                let btn = egui::Button::new(RichText::new("■").color(color).size(16.0))
                    .min_size(egui::Vec2::new(26.0, 24.0));
                if ui.add(btn).on_hover_text(label).clicked() {
                    app.status_message = format!("已选择画笔主色: {}", label);
                    ui.close();
                }
            }
        });
    });
}
