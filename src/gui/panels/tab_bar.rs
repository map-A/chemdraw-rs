use crate::gui::tab::CanvasTab;
use eframe::egui::{self, Color32, CornerRadius, RichText, Stroke};

pub struct TabBarResponse {
    pub switch_to_tab: Option<usize>,
    pub close_tab: Option<usize>,
    pub add_tab: bool,
    pub rename_tab: Option<(usize, String)>,
    pub duplicate_tab: Option<usize>,
    pub close_others: Option<usize>,
    pub close_to_right: Option<usize>,
    pub save_tab: Option<usize>,
}

/// Renders the Photoshop/VSCode-style multi-document tab bar with full right-click context menu support
pub fn render_tab_bar(
    ui: &mut egui::Ui,
    tabs: &[CanvasTab],
    active_tab_index: usize,
    dragged_tab_source: Option<(usize, &crate::chem::Molecule)>,
) -> TabBarResponse {
    let mut resp = TabBarResponse {
        switch_to_tab: None,
        close_tab: None,
        add_tab: false,
        rename_tab: None,
        duplicate_tab: None,
        close_others: None,
        close_to_right: None,
        save_tab: None,
    };

    let frame = egui::Frame::new()
        .fill(Color32::from_rgb(18, 22, 28))
        .inner_margin(egui::Margin { left: 6, right: 6, top: 4, bottom: 2 })
        .stroke(Stroke::new(1.0, Color32::from_rgb(36, 42, 54)));

    frame.show(ui, |ui| {
        ui.horizontal(|ui| {
            for (i, tab) in tabs.iter().enumerate() {
                let is_active = i == active_tab_index;
                let dirty_mark = if tab.is_dirty { " •" } else { "" };
                let title = format!("{}{}", tab.title, dirty_mark);

                let bg_color = if is_active {
                    Color32::from_rgb(35, 42, 54)
                } else {
                    Color32::from_rgb(24, 28, 36)
                };
                let text_color = if is_active {
                    Color32::from_rgb(245, 250, 255)
                } else {
                    Color32::from_rgb(160, 172, 190)
                };

                let tab_frame = egui::Frame::new()
                    .fill(bg_color)
                    .corner_radius(CornerRadius { nw: 4, ne: 4, sw: 0, se: 0 })
                    .inner_margin(egui::Margin::symmetric(10, 5))
                    .stroke(if is_active {
                        Stroke::new(1.2, Color32::from_rgb(60, 130, 246))
                    } else {
                        Stroke::new(0.5, Color32::from_rgb(38, 45, 58))
                    });

                let mut close_clicked = false;
                let tab_response = tab_frame.show(ui, |ui| {
                    ui.horizontal(|ui| {
                        ui.label(RichText::new(&title).color(text_color).strong());
                        if ui.add(egui::Button::new(RichText::new("×").size(12.0).weak()).frame(false)).clicked() {
                            close_clicked = true;
                        }
                    });
                });

                let tab_id = ui.make_persistent_id(format!("canvas_tab_header_item_{}", tab.id));
                let tab_interact = ui.interact(
                    tab_response.response.rect,
                    tab_id,
                    egui::Sense::click(),
                );

                if tab_interact.hovered() {
                    ui.ctx().set_cursor_icon(egui::CursorIcon::PointingHand);
                }

                if close_clicked {
                    resp.close_tab = Some(i);
                } else if tab_interact.clicked() {
                    resp.switch_to_tab = Some(i);
                } else if tab_interact.middle_clicked() {
                    resp.close_tab = Some(i);
                }

                // Right-Click Context Menu on Tab
                tab_interact.context_menu(|ui| {
                    ui.label(RichText::new("📑 画布标签页操作 (Layout Options)").strong());
                    ui.separator();

                    // 1. Rename tab
                    let rename_id = ui.make_persistent_id(format!("tab_rename_input_{}", tab.id));
                    let mut current_rename = ui.data_mut(|d| {
                        d.get_temp::<String>(rename_id).unwrap_or_else(|| tab.title.clone())
                    });

                    ui.horizontal(|ui| {
                        ui.label("✏️ 重命名:");
                        let text_edit = ui.text_edit_singleline(&mut current_rename);
                        if text_edit.changed() {
                            ui.data_mut(|d| d.insert_temp(rename_id, current_rename.clone()));
                        }
                        if ui.button("应用").clicked()
                            || (text_edit.lost_focus() && ui.input(|i| i.key_pressed(egui::Key::Enter)))
                        {
                            let final_name = current_rename.trim().to_string();
                            if !final_name.is_empty() {
                                resp.rename_tab = Some((i, final_name));
                            }
                            ui.data_mut(|d| d.remove_temp::<String>(rename_id));
                            ui.close();
                        }
                    });

                    ui.separator();

                    if ui.button("➕ 新建空白画布 (New Layout, Ctrl+N)").clicked() {
                        resp.add_tab = true;
                        ui.close();
                    }

                    if ui.button("📋 复制此画布 (Duplicate Layout)").clicked() {
                        resp.duplicate_tab = Some(i);
                        ui.close();
                    }

                    if ui.button("💾 保存当前画布 (Save, Ctrl+S)").clicked() {
                        resp.save_tab = Some(i);
                        ui.close();
                    }

                    ui.separator();

                    if ui.button("❌ 关闭当前画布 (Close, Ctrl+W)").clicked() {
                        resp.close_tab = Some(i);
                        ui.close();
                    }

                    if tabs.len() > 1 {
                        if ui.button("🚫 关闭其他画布 (Close Other Tabs)").clicked() {
                            resp.close_others = Some(i);
                            ui.close();
                        }

                        if i + 1 < tabs.len() {
                            if ui.button("➡️ 关闭右侧所有画布 (Close Tabs to the Right)").clicked() {
                                resp.close_to_right = Some(i);
                                ui.close();
                            }
                        }
                    }
                });

                // Cross-Tab Drag-and-Drop auto-switch
                if let Some((src_idx, _)) = dragged_tab_source {
                    if src_idx != i && tab_interact.hovered() {
                        resp.switch_to_tab = Some(i);
                    }
                }
            }

            if ui
                .button(RichText::new("➕").size(12.0))
                .on_hover_text("新建画布 (New Document, Ctrl+T / Ctrl+N)")
                .clicked()
            {
                resp.add_tab = true;
            }
        });
    });

    resp
}
