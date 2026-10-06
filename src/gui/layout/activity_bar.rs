use super::docking::{ActivityTab, DockingLayout};
use crate::gui::theme::{ColorTokens, StyleWidgets};
use eframe::egui::{self, RichText, Stroke, Ui};

/// Renders the VS Code Activity Bar (leftmost 48px vertical strip)
pub fn render_activity_bar(
    ui: &mut Ui,
    layout: &mut DockingLayout,
    colors: &ColorTokens,
    open_settings: &mut bool,
) {
    let frame = egui::Frame::new()
        .fill(colors.bg_activity_bar)
        .stroke(Stroke::new(1.0, colors.border_subtle));

    frame.show(ui, |ui| {
        ui.set_width(48.0);
        ui.vertical_centered(|ui| {
            ui.add_space(6.0);

            // 1. Chemical Tools
            let is_tools = layout.sidebar_visible && layout.active_activity_tab == Some(ActivityTab::Tools);
            if StyleWidgets::activity_bar_button(ui, colors, "🧪", "化学绘图工具箱 (Chem Tools)", is_tools).clicked() {
                layout.select_activity_tab(ActivityTab::Tools);
            }

            // 2. Document & Structure Explorer
            let is_explorer = layout.sidebar_visible && layout.active_activity_tab == Some(ActivityTab::Explorer);
            if StyleWidgets::activity_bar_button(ui, colors, "📁", "工作区与画布管理 (Workspace Explorer)", is_explorer).clicked() {
                layout.select_activity_tab(ActivityTab::Explorer);
            }

            // 3. Search & Find
            let is_search = layout.sidebar_visible && layout.active_activity_tab == Some(ActivityTab::Search);
            if StyleWidgets::activity_bar_button(ui, colors, "🔍", "化学结构查找与替换 (Search & Replace)", is_search).clicked() {
                layout.select_activity_tab(ActivityTab::Search);
            }

            // 4. Structure Inspector
            let is_inspector = layout.sidebar_visible && layout.active_activity_tab == Some(ActivityTab::Inspector);
            if StyleWidgets::activity_bar_button(ui, colors, "📊", "化学理化性质检查器 (Structure Inspector)", is_inspector).clicked() {
                layout.select_activity_tab(ActivityTab::Inspector);
            }

            // 5. NMR Spectroscopy
            let is_spec = layout.sidebar_visible && layout.active_activity_tab == Some(ActivityTab::Spectroscopy);
            if StyleWidgets::activity_bar_button(ui, colors, "📈", "核磁共振波谱仪 (1H / 13C NMR Spectroscopy)", is_spec).clicked() {
                layout.select_activity_tab(ActivityTab::Spectroscopy);
            }

            // Spacer pushing settings to bottom
            ui.with_layout(egui::Layout::bottom_up(egui::Align::Center), |ui| {
                ui.add_space(6.0);

                // Settings gear button
                if ui
                    .add(egui::Button::new(RichText::new("⚙").size(20.0).color(colors.text_secondary)).frame(false))
                    .on_hover_text("首选项与出版物排版样式 (Settings & Presets)")
                    .clicked()
                {
                    *open_settings = true;
                }

                ui.add_space(6.0);

                // Bottom Panel Toggle shortcut icon
                let bottom_tip = if layout.bottom_panel_visible {
                    "隐藏底部控制面板 (Hide Bottom Panel, Ctrl+J)"
                } else {
                    "展开底部控制面板 (Show Bottom Panel, Ctrl+J)"
                };
                let bottom_icon = if layout.bottom_panel_visible { "⊟" } else { "⊞" };
                if ui
                    .add(egui::Button::new(RichText::new(bottom_icon).size(16.0).color(colors.text_muted)).frame(false))
                    .on_hover_text(bottom_tip)
                    .clicked()
                {
                    layout.bottom_panel_visible = !layout.bottom_panel_visible;
                }
            });
        });
    });
}
