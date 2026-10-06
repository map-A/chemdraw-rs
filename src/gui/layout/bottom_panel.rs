use super::docking::{BottomPanelTab, DockingLayout};
use crate::chem::Molecule;
use crate::features::structure_analysis::ChemicalPropertyReport;
use crate::gui::theme::{ColorTokens, StyleWidgets};
use eframe::egui::{self, Margin, RichText, Stroke, Ui};

/// Renders the VS Code Bottom Drawer Panel (Problems, NMR, Properties, Delta History)
pub fn render_bottom_panel(
    ui: &mut Ui,
    layout: &mut DockingLayout,
    colors: &ColorTokens,
    molecule: &Molecule,
    prop_report: &Option<ChemicalPropertyReport>,
    history_undo_count: usize,
    history_redo_count: usize,
    history_memory_kb: f32,
    on_select_atom: &mut impl FnMut(usize),
) {
    let frame = egui::Frame::new()
        .fill(colors.bg_bottom_panel)
        .stroke(Stroke::new(1.0, colors.border_subtle))
        .inner_margin(Margin::same(6));

    frame.show(ui, |ui| {
        // --- 1. Tab Bar Header ---
        ui.horizontal(|ui| {
            let valence_count = prop_report
                .as_ref()
                .map(|r| r.valence_warnings.len())
                .unwrap_or(0);

            // Tab 1: Problems / Valence Warnings
            let problems_label = if valence_count > 0 {
                format!("⚠ 化学校验报警 ({})", valence_count)
            } else {
                "✓ 化学校验 (0 错误)".to_string()
            };
            if ui
                .selectable_label(
                    layout.active_bottom_tab == BottomPanelTab::ValenceProblems,
                    RichText::new(&problems_label).strong(),
                )
                .clicked()
            {
                layout.active_bottom_tab = BottomPanelTab::ValenceProblems;
            }

            // Tab 2: Spectroscopy NMR
            if ui
                .selectable_label(
                    layout.active_bottom_tab == BottomPanelTab::SpectroscopyNmr,
                    RichText::new("📈 1H / 13C 核磁共振谱图").strong(),
                )
                .clicked()
            {
                layout.active_bottom_tab = BottomPanelTab::SpectroscopyNmr;
            }

            // Tab 3: Properties & Analysis
            if ui
                .selectable_label(
                    layout.active_bottom_tab == BottomPanelTab::PropertiesAnalysis,
                    RichText::new("🔬 理化性质与元素分析").strong(),
                )
                .clicked()
            {
                layout.active_bottom_tab = BottomPanelTab::PropertiesAnalysis;
            }

            // Tab 4: History & Output Log
            if ui
                .selectable_label(
                    layout.active_bottom_tab == BottomPanelTab::OutputHistory,
                    RichText::new("📜 操作流与差分内存监控").strong(),
                )
                .clicked()
            {
                layout.active_bottom_tab = BottomPanelTab::OutputHistory;
            }

            // Right-aligned close button
            ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                if ui
                    .add(egui::Button::new(RichText::new("✕").size(12.0).color(colors.text_muted)).frame(false))
                    .on_hover_text("关闭底部面板 (Close Panel, Ctrl+J)")
                    .clicked()
                {
                    layout.bottom_panel_visible = false;
                }
            });
        });

        ui.separator();

        // --- 2. Active Tab Content ---
        egui::ScrollArea::vertical().show(ui, |ui| {
            match layout.active_bottom_tab {
                BottomPanelTab::ValenceProblems => {
                    render_valence_problems_tab(ui, colors, prop_report, on_select_atom);
                }
                BottomPanelTab::SpectroscopyNmr => {
                    render_spectroscopy_tab(ui, colors, molecule);
                }
                BottomPanelTab::PropertiesAnalysis => {
                    render_properties_tab(ui, colors, prop_report);
                }
                BottomPanelTab::OutputHistory => {
                    render_history_output_tab(
                        ui,
                        colors,
                        history_undo_count,
                        history_redo_count,
                        history_memory_kb,
                    );
                }
            }
        });
    });
}

fn render_valence_problems_tab(
    ui: &mut Ui,
    colors: &ColorTokens,
    prop_report: &Option<ChemicalPropertyReport>,
    on_select_atom: &mut impl FnMut(usize),
) {
    if let Some(rep) = prop_report {
        if rep.valence_warnings.is_empty() {
            ui.horizontal(|ui| {
                ui.label(RichText::new("✔ 所有化学键与原子价态完全合法，未发现异常。").color(colors.accent_success));
            });
        } else {
            ui.label(RichText::new(format!("共检测到 {} 处化学异常/价态警告：", rep.valence_warnings.len())).color(colors.accent_danger).strong());
            ui.add_space(4.0);

            for (idx, (atom_id, msg)) in rep.valence_warnings.iter().enumerate() {
                ui.horizontal(|ui| {
                    ui.label(RichText::new(format!("#{}:", idx + 1)).weak());
                    ui.label(RichText::new(msg).color(colors.accent_warning));
                    let aid = *atom_id;
                    if ui.small_button("🔍 定位").clicked() {
                        on_select_atom(aid);
                    }
                });
            }
        }
    } else {
        ui.label(RichText::new("暂无化学校验数据 (请绘制分子后自动分析)").weak());
    }
}

fn render_spectroscopy_tab(ui: &mut Ui, colors: &ColorTokens, molecule: &Molecule) {
    if molecule.atoms.is_empty() {
        ui.label(RichText::new("当前画布为空，请绘制结构后查看预测核磁谱图。").weak());
        return;
    }

    let spec_1h = crate::features::predict_1h_nmr(molecule);
    let spec_13c = crate::features::predict_13c_nmr(molecule);

    ui.horizontal(|ui| {
        ui.vertical(|ui| {
            ui.label(RichText::new("📊 1H-NMR 质子谱峰预测 (δ / ppm):").strong().color(colors.accent_primary));
            for p in &spec_1h.peaks {
                ui.label(format!("  • δ {:.2} ppm ({}H, {})", p.shift_ppm, p.intensity, p.splitting));
            }
        });

        ui.add_space(20.0);
        ui.separator();
        ui.add_space(20.0);

        ui.vertical(|ui| {
            ui.label(RichText::new("📊 13C-NMR 碳谱峰预测 (δ / ppm):").strong().color(colors.accent_purple));
            for p in &spec_13c.peaks {
                ui.label(format!("  • δ {:.1} ppm (强度: {:.1})", p.shift_ppm, p.intensity));
            }
        });
    });
}

fn render_properties_tab(ui: &mut Ui, colors: &ColorTokens, prop_report: &Option<ChemicalPropertyReport>) {
    if let Some(rep) = prop_report {
        ui.horizontal(|ui| {
            StyleWidgets::card(ui, colors, |ui| {
                ui.vertical(|ui| {
                    ui.label(RichText::new("分子式 (Formula)").weak().size(11.0));
                    ui.label(RichText::new(&rep.formula).size(16.0).strong().color(colors.accent_primary));
                });
            });

            StyleWidgets::card(ui, colors, |ui| {
                ui.vertical(|ui| {
                    ui.label(RichText::new("分子量 (MW)").weak().size(11.0));
                    ui.label(RichText::new(format!("{:.3} g/mol", rep.molecular_weight)).size(16.0).strong().color(colors.accent_success));
                });
            });

            StyleWidgets::card(ui, colors, |ui| {
                ui.vertical(|ui| {
                    ui.label(RichText::new("精确质量 (Exact Mass)").weak().size(11.0));
                    ui.label(RichText::new(format!("{:.5} Da", rep.exact_mass)).size(16.0).strong().color(colors.text_primary));
                });
            });

            StyleWidgets::card(ui, colors, |ui| {
                ui.vertical(|ui| {
                    ui.label(RichText::new("元素分析 (Analysis)").weak().size(11.0));
                    let elem_str = rep
                        .elemental_analysis
                        .iter()
                        .map(|(sym, pct)| format!("{}: {:.1}%", sym, pct))
                        .collect::<Vec<_>>()
                        .join(" | ");
                    ui.label(RichText::new(elem_str).size(13.0).monospace());
                });
            });
        });
    } else {
        ui.label(RichText::new("请绘制分子结构以实时计算化学性质。").weak());
    }
}

fn render_history_output_tab(
    ui: &mut Ui,
    colors: &ColorTokens,
    undo_count: usize,
    redo_count: usize,
    memory_kb: f32,
) {
    ui.horizontal(|ui| {
        ui.label(RichText::new("🔄 可撤销步数 (Undo):").strong());
        ui.label(format!("{}", undo_count));
        ui.add_space(16.0);

        ui.label(RichText::new("🔁 可重做步数 (Redo):").strong());
        ui.label(format!("{}", redo_count));
        ui.add_space(16.0);

        ui.label(RichText::new("💾 差分引擎内存占用:").strong());
        let mem_color = if memory_kb > 10240.0 {
            colors.accent_warning
        } else {
            colors.accent_success
        };
        ui.label(RichText::new(format!("{:.2} KB / 128 MB 预算上限", memory_kb)).color(mem_color).monospace());
    });

    ui.add_space(6.0);
    ui.label(RichText::new("引擎状态: 增量差分 (Delta-Based Reversible Engine) 正常运转中，微操作自动合并，内存防爆炸保护已生效。").size(11.0).weak());
}
