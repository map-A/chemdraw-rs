use super::colors::ColorTokens;
use eframe::egui::{self, Color32, CornerRadius, Margin, Response, RichText, Sense, Stroke, Ui, Vec2};

/// Modern UI Widget Styling Helpers for ChemDraw-RS
pub struct StyleWidgets;

impl StyleWidgets {
    /// Renders a modern container card with subtle border and inner margin
    pub fn card<R>(ui: &mut Ui, colors: &ColorTokens, add_contents: impl FnOnce(&mut Ui) -> R) -> egui::InnerResponse<R> {
        egui::Frame::new()
            .fill(colors.bg_card)
            .corner_radius(CornerRadius::same(6))
            .stroke(Stroke::new(1.0, colors.border_subtle))
            .inner_margin(Margin::same(10))
            .show(ui, add_contents)
    }

    /// Renders a VS Code-style panel title bar with title, icon, and window controls (Float/Dock/Close)
    pub fn panel_header(
        ui: &mut Ui,
        colors: &ColorTokens,
        icon: &str,
        title: &str,
        is_docked: bool,
        on_toggle_dock: impl FnOnce(),
        on_close: Option<impl FnOnce()>,
    ) {
        ui.horizontal(|ui| {
            ui.label(RichText::new(icon).size(13.0));
            ui.label(
                RichText::new(title)
                    .color(colors.text_primary)
                    .size(12.0)
                    .strong(),
            );

            ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                if let Some(close_fn) = on_close {
                    if ui
                        .add(egui::Button::new(RichText::new("✕").size(11.0).color(colors.text_muted)).frame(false))
                        .on_hover_text("关闭面板 (Close)")
                        .clicked()
                    {
                        close_fn();
                    }
                }

                let dock_icon = if is_docked { "⤢" } else { "⤡" };
                let dock_tip = if is_docked {
                    "弹出为自由浮动窗口 (Float Window / Drag to reposition)"
                } else {
                    "嵌入并停靠至主界面 (Dock into layout)"
                };

                if ui
                    .add(egui::Button::new(RichText::new(dock_icon).size(12.0).color(colors.text_secondary)).frame(false))
                    .on_hover_text(dock_tip)
                    .clicked()
                {
                    on_toggle_dock();
                }
            });
        });
        ui.add_space(2.0);
    }

    /// Renders an Activity Bar icon button with VS Code active indicator line
    pub fn activity_bar_button(
        ui: &mut Ui,
        colors: &ColorTokens,
        icon: &str,
        tooltip: &str,
        is_selected: bool,
    ) -> Response {
        let (rect, resp) = ui.allocate_exact_size(Vec2::new(48.0, 44.0), Sense::click());
        let is_hovered = resp.hovered();

        let painter = ui.painter();

        // 1. Hover/active background
        let bg_color = if is_selected {
            Color32::from_rgba_premultiplied(255, 255, 255, 18)
        } else if is_hovered {
            Color32::from_rgba_premultiplied(255, 255, 255, 10)
        } else {
            Color32::TRANSPARENT
        };
        painter.rect_filled(rect, CornerRadius::same(0), bg_color);

        // 2. Active blue indicator bar on the left edge
        if is_selected {
            let bar_rect = egui::Rect::from_min_size(rect.min, Vec2::new(2.5, rect.height()));
            painter.rect_filled(bar_rect, CornerRadius::same(1), colors.accent_primary);
        }

        // 3. Icon text
        let icon_color = if is_selected {
            colors.text_primary
        } else if is_hovered {
            colors.text_primary
        } else {
            colors.text_secondary
        };

        let galley = ui.painter().layout_no_wrap(
            icon.to_string(),
            egui::FontId::proportional(20.0),
            icon_color,
        );
        let icon_pos = rect.center() - galley.size() * 0.5;
        painter.galley(icon_pos, galley, icon_color);

        resp.on_hover_text(tooltip)
    }

    /// Renders a status badge/pill
    pub fn status_pill(
        ui: &mut Ui,
        text: &str,
        bg: Color32,
        fg: Color32,
    ) {
        let frame = egui::Frame::new()
            .fill(bg)
            .corner_radius(CornerRadius::same(4))
            .inner_margin(Margin::symmetric(6, 2));

        frame.show(ui, |ui| {
            ui.label(RichText::new(text).color(fg).size(10.5).strong());
        });
    }

    /// Draggable Splitter Divider between panels
    pub fn horizontal_splitter(ui: &mut Ui, colors: &ColorTokens, current_width: &mut f32, min_w: f32, max_w: f32) {
        let (rect, resp) = ui.allocate_exact_size(Vec2::new(4.0, ui.available_height()), Sense::click_and_drag());
        if resp.hovered() || resp.dragged() {
            ui.ctx().set_cursor_icon(egui::CursorIcon::ResizeHorizontal);
        }
        if resp.dragged() {
            let delta = resp.drag_delta().x;
            *current_width = (*current_width + delta).clamp(min_w, max_w);
        }
        let line_color = if resp.dragged() || resp.hovered() {
            colors.accent_primary
        } else {
            colors.border_splitter
        };
        ui.painter().vline(rect.center().x, rect.y_range(), Stroke::new(1.0, line_color));
    }
}
