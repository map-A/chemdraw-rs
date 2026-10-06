use super::docking::{ActivityTab, DockingLayout};
use crate::chem::Element;
use crate::gui::i18n::Language;
use crate::gui::panels::render_toolbar_content;
use crate::gui::theme::{ColorTokens, StyleWidgets};
use crate::gui::tools::Tool;
use eframe::egui::{self, Margin, RichText, Stroke, Ui};

/// Renders the Primary Side Bar content based on the active ActivityTab
pub fn render_sidebar_content(
    ui: &mut Ui,
    layout: &mut DockingLayout,
    colors: &ColorTokens,
    lang: Language,
    current_tool: Tool,
    active_element: Element,
    tabs_summary: &[(usize, &str, bool)], // (index, title, is_dirty)
    active_tab_idx: usize,
    molecule_atom_count: usize,
    molecule_bond_count: usize,
    on_select_tool: &mut impl FnMut(Tool),
    on_switch_tab: &mut impl FnMut(usize),
    on_new_tab: &mut impl FnMut(),
) {
    let active_tab = match layout.active_activity_tab {
        Some(t) => t,
        None => return,
    };

    let frame = egui::Frame::new()
        .fill(colors.bg_sidebar)
        .stroke(Stroke::new(1.0, colors.border_subtle))
        .inner_margin(Margin::same(8));

    frame.show(ui, |ui| {
        match active_tab {
            ActivityTab::Tools => {
                StyleWidgets::panel_header(
                    ui,
                    colors,
                    "🧪",
                    "绘图工具箱 (Tools)",
                    layout.toolbar_dock_location != super::docking::DockLocation::Floating,
                    || {
                        layout.toolbar_dock_location = if layout.toolbar_dock_location == super::docking::DockLocation::Floating {
                            super::docking::DockLocation::SideBar
                        } else {
                            super::docking::DockLocation::Floating
                        };
                    },
                    Some(|| {
                        layout.sidebar_visible = false;
                    }),
                );
                ui.separator();

                egui::ScrollArea::vertical().show(ui, |ui| {
                    let resp = render_toolbar_content(ui, lang, current_tool, active_element);
                    if let Some(tool) = resp.selected_tool {
                        on_select_tool(tool);
                    }
                });
            }

            ActivityTab::Explorer => {
                StyleWidgets::panel_header(
                    ui,
                    colors,
                    "📁",
                    "工作区资源管理器 (Explorer)",
                    true,
                    || {},
                    Some(|| {
                        layout.sidebar_visible = false;
                    }),
                );
                ui.separator();

                egui::ScrollArea::vertical().show(ui, |ui| {
                    ui.label(RichText::new("📑 打开的画布文档 (Open Layouts):").size(11.5).color(colors.text_secondary));
                    ui.add_space(4.0);

                    for &(i, title, dirty) in tabs_summary {
                        let is_active = i == active_tab_idx;
                        let dirty_text = if dirty { " •" } else { "" };
                        let display_title = format!("{}{}", title, dirty_text);

                        let resp = ui.selectable_label(is_active, RichText::new(&display_title).strong());
                        if resp.clicked() {
                            on_switch_tab(i);
                        }
                    }

                    ui.add_space(6.0);
                    if ui.button("➕ 新建画布 (New Layout)").clicked() {
                        on_new_tab();
                    }

                    ui.add_space(12.0);
                    ui.separator();
                    ui.add_space(6.0);

                    ui.label(RichText::new("🔬 当前画布统计:").size(11.5).color(colors.text_secondary));
                    ui.label(format!("  • 原子总数: {} 个", molecule_atom_count));
                    ui.label(format!("  • 化学键总数: {} 个", molecule_bond_count));
                });
            }

            ActivityTab::Inspector => {
                StyleWidgets::panel_header(
                    ui,
                    colors,
                    "📊",
                    "理化性质检查器 (Inspector)",
                    true,
                    || {},
                    Some(|| {
                        layout.sidebar_visible = false;
                    }),
                );
                ui.separator();
                ui.label(RichText::new("实时分析当前画布分子的结构与理化属性：").weak());
                ui.label(format!("原子数: {} | 化学键数: {}", molecule_atom_count, molecule_bond_count));
            }

            ActivityTab::Spectroscopy => {
                StyleWidgets::panel_header(
                    ui,
                    colors,
                    "📈",
                    "核磁共振波谱 (Spectroscopy)",
                    true,
                    || {},
                    Some(|| {
                        layout.sidebar_visible = false;
                    }),
                );
                ui.separator();
                ui.label(RichText::new("1H 与 13C-NMR 波谱预测模块已就绪。").weak());
            }

            ActivityTab::Search => {
                StyleWidgets::panel_header(
                    ui,
                    colors,
                    "🔍",
                    "查找与替换 (Search)",
                    true,
                    || {},
                    Some(|| {
                        layout.sidebar_visible = false;
                    }),
                );
                ui.separator();
                ui.label(RichText::new("按元素类型或原子编号查找结构。").weak());
            }

            ActivityTab::Settings => {
                StyleWidgets::panel_header(
                    ui,
                    colors,
                    "⚙",
                    "偏好设置 (Settings)",
                    true,
                    || {},
                    Some(|| {
                        layout.sidebar_visible = false;
                    }),
                );
                ui.separator();
                ui.label(RichText::new("ACS / RSC / Wiley 期刊排版预设已启用。").weak());
            }
        }
    });
}
