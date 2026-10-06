use crate::gui::app::ChemDrawApp;
use crate::gui::i18n::Language;
use crate::gui::menus::{
    bio_menu::render_bio_menu,
    colors_menu::render_colors_menu,
    curves_menu::render_curves_menu,
    edit_menu::render_edit_tab,
    file_menu::render_file_tab,
    help_menu::render_help_menu,
    object_menu::render_object_menu,
    other_menu::render_other_tab,
    structure_menu::render_structure_menu,
    text_menu::render_text_menu,
    view_menu::render_view_menu,
    window_menu::render_window_menu,
};
use eframe::egui::{self, Color32, Context, RichText};

/// Renders the complete, top-level ChemDraw Professional menu bar
/// fully split and modularized by individual menu tabs.
pub fn render_menu_bar(app: &mut ChemDrawApp, ui: &mut egui::Ui, ctx: &Context) {
    ui.horizontal(|ui| {
        // 1. File Menu
        render_file_tab(app, ui);

        // 2. Edit Menu
        render_edit_tab(app, ui, ctx);

        // 3. View Menu
        render_view_menu(app, ui, ctx);

        // 4. Object Menu
        render_object_menu(app, ui);

        // 5. Structure Menu
        render_structure_menu(app, ui);

        // 6. Text Menu
        render_text_menu(app, ui);

        // 7. Curves Menu
        render_curves_menu(app, ui);

        // 8. Colors Menu
        render_colors_menu(app, ui);

        // 9. Bio Menu
        render_bio_menu(app, ui);

        // 10. Window Menu
        render_window_menu(app, ui, ctx);

        // 11. Help Menu
        render_help_menu(app, ui);

        // 12. Other / Auxiliary Menu (Dev/Benchmarks)
        render_other_tab(app, ui, ctx);

        // 13. Top-Right Mode Switch & Language Quick Toggle
        render_top_right_controls(app, ui, ctx);
    });
}

/// Renders the right-aligned quick mode toggle and language switcher
fn render_top_right_controls(app: &mut ChemDrawApp, ui: &mut egui::Ui, ctx: &Context) {
    ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
        let lang_btn_text = match app.language {
            Language::English => "🇨🇳 中文",
            Language::ChineseSimplified => "🇬🇧 EN",
        };
        if ui
            .button(RichText::new(lang_btn_text).small().strong())
            .on_hover_text("Switch UI Language / 切换语言")
            .clicked()
        {
            app.language = match app.language {
                Language::English => Language::ChineseSimplified,
                Language::ChineseSimplified => Language::English,
            };
        }

        let mode_text = if app.view_mode_3d {
            "🎨 切换到 2D 绘图"
        } else {
            "🌐 切换到 3D 视角"
        };
        let mode_btn = egui::Button::new(RichText::new(mode_text).small().strong()).fill(
            if app.view_mode_3d {
                Color32::from_rgb(50, 90, 160)
            } else {
                Color32::from_rgb(60, 140, 70)
            },
        );
        if ui.add(mode_btn).clicked() {
            app.view_mode_3d = !app.view_mode_3d;
            if app.view_mode_3d {
                let active = app.active_tab_index().min(app.tabs_len().saturating_sub(1));
                let mol = &app.tabs[active].molecule;
                app.view_3d_state.fit_to_view(mol, ctx.content_rect());
            }
            app.status_message = if app.view_mode_3d {
                "已切换至三维球棍立体视图 (3D Model Mode)。".to_string()
            } else {
                "已切回二维平面分子结构编辑器 (2D Sketch Mode)。".to_string()
            };
        }

        ui.label(RichText::new("ChemDraw-RS v0.2").small().weak());
    });
}
