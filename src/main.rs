use chemdraw_rs::gui::ChemDrawApp;
use eframe::egui;

fn main() -> eframe::Result {
    let options = eframe::NativeOptions {
        viewport: egui::ViewportBuilder::default()
            .with_inner_size([1180.0, 780.0])
            .with_title("ChemDraw-RS - Chemical Structure Editor (wgpu Powered)"),
        wgpu_options: eframe::egui_wgpu::WgpuConfiguration::default(),
        ..Default::default()
    };

    eframe::run_native(
        "ChemDraw-RS",
        options,
        Box::new(|cc| Ok(Box::new(ChemDrawApp::new(cc)))),
    )
}
