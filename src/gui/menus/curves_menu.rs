use crate::gui::app::ChemDrawApp;
use eframe::egui;

/// Renders the ChemDraw standard Curves (曲线与图元) menu
pub fn render_curves_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui) {
    let lang = app.language;
    ui.menu_button(lang.menu_curves(), |ui| {
        if ui.button("自由手绘曲线 (Freehand)").clicked() {
            ui.close();
        }
        if ui.button("平滑贝塞尔样条 (Spline)").clicked() {
            ui.close();
        }
        if ui.button("长方形 / 正方形 (Rectangle)").clicked() {
            ui.close();
        }
        if ui.button("椭圆 / 正圆 (Ellipse)").clicked() {
            ui.close();
        }
        if ui.button("圆弧 (Arc)").clicked() {
            ui.close();
        }
    });
}
