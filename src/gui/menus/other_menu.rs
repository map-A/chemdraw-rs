use eframe::egui;

/// Renders the Other / Auxiliary menu containing benchmark testbeds, experimental items,
/// and items moved from File and Edit menus for future consolidation.
pub fn render_other_menu<F1, F2, F3>(
    ui: &mut egui::Ui,
    mut on_load_graphene: F1,
    mut on_load_nanolattice: F2,
    mut on_open_style_dialog: F3,
) where
    F1: FnMut(),
    F2: FnMut(),
    F3: FnMut(),
{
    ui.menu_button("其他 (Other)", |ui| {
        ui.label(egui::RichText::new("📁 归档与性能基准用例 (Benchmarks)").small().weak());
        if ui.button("⚡ 加载 10,000+ 原子石墨烯纳米片 (Graphene)").clicked() {
            on_load_graphene();
            ui.close();
        }
        if ui.button("🚀 加载 50,000+ 极限原子纳米网格 (50k Nanolattice)").clicked() {
            on_load_nanolattice();
            ui.close();
        }

        ui.separator();

        ui.label(egui::RichText::new("🎨 出版社期刊预设 (Journal Styles)").small().weak());
        if ui.button("期刊样式模板管理 (ACS, Nature, Wiley, RSC)...").clicked() {
            on_open_style_dialog();
            ui.close();
        }
    });
}

/// Helper that integrates the Other menu tab directly with ChemDrawApp
pub fn render_other_tab(app: &mut crate::gui::app::ChemDrawApp, ui: &mut egui::Ui, ctx: &egui::Context) {
    let mut load_graphene = false;
    let mut load_nanolattice = false;
    let mut open_style = false;

    render_other_menu(
        ui,
        || { load_graphene = true; },
        || { load_nanolattice = true; },
        || { open_style = true; },
    );

    if load_graphene {
        if let Err(e) = app.load_molecule_from_file("test/ultra_large_graphene_nanosheet.json") {
            app.file_import_error = Some(e);
        } else {
            let tab = app.current_tab_mut();
            tab.canvas_state.fit_to_view(&tab.molecule, ctx.content_rect());
        }
    }
    if load_nanolattice {
        if let Err(e) = app.load_molecule_from_file("test/extreme_50k_nanolattice.json") {
            app.file_import_error = Some(e);
        } else {
            let tab = app.current_tab_mut();
            tab.canvas_state.fit_to_view(&tab.molecule, ctx.content_rect());
        }
    }
    if open_style {
        app.style_dialog = true;
    }
}
