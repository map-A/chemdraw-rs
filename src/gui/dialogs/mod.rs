pub mod export_dialog;
pub mod find_dialog;
pub mod page_setup_dialog;
pub mod paste_special_dialog;
pub mod preferences_dialog;
pub mod print_dialog;
pub mod save_as_dialog;

pub use export_dialog::{render_export_dialog, ExportDialogState, ExportFormat};
pub use find_dialog::{execute_find_next, render_find_dialog, FindDialogState, FindMode};
pub use page_setup_dialog::render_page_setup_dialog;
pub use paste_special_dialog::{render_paste_special_dialog, PasteSpecialDialogState};
pub use preferences_dialog::{render_preferences_dialog, PreferencesState};
pub use print_dialog::{render_print_dialog, PrintDialogState};
pub use save_as_dialog::{render_save_as_dialog, save_molecule_to_disk, SaveAsDialogState, SaveFormat};

use crate::gui::app::ChemDrawApp;
use eframe::egui::{self, Color32, Context, RichText};

/// Master coordinator that renders all active modal dialogs
pub fn render_all_dialogs(app: &mut ChemDrawApp, ctx: &Context) {
    let active_idx = app.active_tab_index().min(app.tabs_len().saturating_sub(1));

    // 1. SMILES Import Dialog
    if app.smiles_import_dialog {
        egui::Window::new("导入分子结构 (SMILES)")
            .collapsible(false)
            .resizable(false)
            .default_size([400.0, 160.0])
            .show(ctx, |ui| {
                ui.label("输入标准 SMILES 字符 (如: CCO, c1ccccc1, CC(=O)C):");
                ui.add(egui::TextEdit::singleline(&mut app.smiles_input).desired_width(380.0));

                if let Some(err) = &app.smiles_error {
                    ui.label(RichText::new(err).color(Color32::from_rgb(235, 87, 87)).small());
                }

                ui.add_space(8.0);
                ui.horizontal(|ui| {
                    if ui.button("导入并铺设到画布").clicked() {
                        match crate::chem::smiles_to_molecule(&app.smiles_input, [300.0, 300.0]) {
                            Ok(new_mol) => {
                                app.push_undo();
                                let tab = app.current_tab_mut();
                                tab.molecule = new_mol;
                                tab.canvas_state.clear_selection();
                                app.status_message = format!("已成功导入 SMILES: {}", app.smiles_input);
                                app.smiles_import_dialog = false;
                                app.smiles_error = None;
                            }
                            Err(e) => {
                                app.smiles_error = Some(e);
                            }
                        }
                    }
                    if ui.button("取消").clicked() {
                        app.smiles_import_dialog = false;
                        app.smiles_error = None;
                    }
                });
            });
    }

    // 2. File Import Dialog
    if app.file_import_dialog {
        egui::Window::new("打开与导入分子文件 (Open / Import Molecular Case)")
            .collapsible(false)
            .resizable(false)
            .default_size([500.0, 300.0])
            .show(ctx, |ui| {
                ui.label(RichText::new("直接载入本地分子拓扑图或超大规模测试用例:").strong());
                ui.add_space(6.0);

                ui.label(RichText::new("⚡ 预置超大规模真实工业用例 (直接一键载入):").size(12.0).strong());
                ui.horizontal_wrapped(|ui| {
                    if ui.button("⚡ 载入实际超大案例 (1.2万原子掺杂石墨烯)").clicked() {
                        if let Err(e) = app.load_molecule_from_file("test/ultra_large_graphene_nanosheet.json") {
                            app.file_import_error = Some(e);
                        } else {
                            let tab = app.current_tab_mut();
                            tab.canvas_state.fit_to_view(&tab.molecule, ctx.content_rect());
                            app.file_import_dialog = false;
                        }
                    }
                    if ui.button("🔥 载入极限测试 (5万原子纳米网格)").clicked() {
                        if let Err(e) = app.load_molecule_from_file("test/extreme_50k_nanolattice.json") {
                            app.file_import_error = Some(e);
                        } else {
                            let tab = app.current_tab_mut();
                            tab.canvas_state.fit_to_view(&tab.molecule, ctx.content_rect());
                            app.file_import_dialog = false;
                        }
                    }
                });

                ui.separator();
                ui.add_space(4.0);
                ui.label("自定义本地文件路径 (.xcdx, .cdxml, .cdx, .json, .mol):");
                ui.horizontal(|ui| {
                    ui.text_edit_singleline(&mut app.file_import_path);
                    if ui.button("从路径载入").clicked() {
                        let path = app.file_import_path.clone();
                        if let Err(e) = app.load_molecule_from_file(&path) {
                            app.file_import_error = Some(e);
                        } else {
                            let tab = app.current_tab_mut();
                            tab.canvas_state.fit_to_view(&tab.molecule, ctx.content_rect());
                            app.file_import_dialog = false;
                        }
                    }
                });

                if let Some(err) = &app.file_import_error {
                    ui.label(RichText::new(format!("⚠️ {}", err)).color(Color32::from_rgb(235, 87, 87)));
                }

                ui.add_space(8.0);
                if ui.button("关闭").clicked() {
                    app.file_import_dialog = false;
                    app.file_import_error = None;
                }
            });
    }

    // 3. JSON Export Dialog
    if app.json_export_dialog {
        egui::Window::new("导出分子结构 (JSON)")
            .collapsible(false)
            .resizable(true)
            .default_size([500.0, 360.0])
            .show(ctx, |ui| {
                ui.label("已生成的 ChemDraw-RS JSON 结构数据 (可复制或保存):");
                ui.add(
                    egui::TextEdit::multiline(&mut app.exported_json)
                        .desired_width(ui.available_width())
                        .desired_rows(12)
                        .font(egui::TextStyle::Monospace),
                );
                ui.add_space(6.0);
                ui.horizontal(|ui| {
                    if ui.button("复制到系统剪贴板").clicked() {
                        ctx.copy_text(app.exported_json.clone());
                        app.status_message = "已成功复制 JSON 至剪贴板。".to_string();
                    }
                    if ui.button("关闭").clicked() {
                        app.json_export_dialog = false;
                    }
                });
            });
    }

    // 4. SVG Export Dialog
    if app.svg_export_dialog {
        egui::Window::new("导出高保真矢量图 (ACS 1996 SVG)")
            .collapsible(false)
            .resizable(true)
            .default_size([540.0, 380.0])
            .show(ctx, |ui| {
                ui.label("已生成符合 ACS Document 1996 学术标准的 SVG 源码:");
                ui.add(
                    egui::TextEdit::multiline(&mut app.exported_svg)
                        .desired_width(ui.available_width())
                        .desired_rows(12)
                        .font(egui::TextStyle::Monospace),
                );
                ui.add_space(6.0);
                ui.horizontal(|ui| {
                    if ui.button("复制 SVG 源码到剪贴板").clicked() {
                        ctx.copy_text(app.exported_svg.clone());
                        app.status_message = "已成功复制 ACS 矢量 SVG 文本至剪贴板。".to_string();
                    }
                    if ui.button("保存至 test/exported_molecule.svg").clicked() {
                        if let Ok(mut f) = std::fs::File::create("test/exported_molecule.svg") {
                            use std::io::Write;
                            let _ = f.write_all(app.exported_svg.as_bytes());
                            app.status_message = "已成功保存矢量图至 test/exported_molecule.svg".to_string();
                        }
                    }
                    if ui.button("关闭").clicked() {
                        app.svg_export_dialog = false;
                    }
                });
            });
    }

    // 5. Molfile Export Dialog
    if app.molfile_export_dialog {
        egui::Window::new("导出 MDL Molfile (V2000)")
            .collapsible(false)
            .resizable(true)
            .default_size([500.0, 380.0])
            .show(ctx, |ui| {
                ui.label("已生成的 MDL Molfile (V2000) 文本:");
                ui.add(
                    egui::TextEdit::multiline(&mut app.exported_molfile)
                        .desired_width(ui.available_width())
                        .desired_rows(12)
                        .font(egui::TextStyle::Monospace),
                );
                ui.add_space(6.0);
                ui.horizontal(|ui| {
                    if ui.button("复制 Molfile 到剪贴板").clicked() {
                        ctx.copy_text(app.exported_molfile.clone());
                        app.status_message = "已成功复制 MDL Molfile 至剪贴板。".to_string();
                    }
                    if ui.button("保存至 test/exported_molecule.mol").clicked() {
                        if let Ok(mut f) = std::fs::File::create("test/exported_molecule.mol") {
                            use std::io::Write;
                            let _ = f.write_all(app.exported_molfile.as_bytes());
                            app.status_message = "已成功保存 Molfile 至 test/exported_molecule.mol".to_string();
                        }
                    }
                    if ui.button("关闭").clicked() {
                        app.molfile_export_dialog = false;
                    }
                });
            });
    }

    // 6. CDXML Export Dialog
    if app.cdxml_export_dialog {
        egui::Window::new("导出 ChemDraw XML (.cdxml)")
            .collapsible(false)
            .resizable(true)
            .default_size([540.0, 380.0])
            .show(ctx, |ui| {
                ui.label("已生成的 ChemDraw XML (CDXML) 结构数据:");
                ui.add(
                    egui::TextEdit::multiline(&mut app.exported_cdxml)
                        .desired_width(ui.available_width())
                        .desired_rows(12)
                        .font(egui::TextStyle::Monospace),
                );
                ui.add_space(6.0);
                ui.horizontal(|ui| {
                    if ui.button("复制 CDXML 源码到剪贴板").clicked() {
                        ctx.copy_text(app.exported_cdxml.clone());
                        app.status_message = "已复制 CDXML 源码至系统剪贴板。".to_string();
                    }
                    if ui.button("保存至 test/exported_molecule.cdxml").clicked() {
                        if let Ok(mut f) = std::fs::File::create("test/exported_molecule.cdxml") {
                            use std::io::Write;
                            let _ = f.write_all(app.exported_cdxml.as_bytes());
                            app.status_message = "已成功保存 ChemDraw XML 至 test/exported_molecule.cdxml".to_string();
                        }
                    }
                    if ui.button("关闭").clicked() {
                        app.cdxml_export_dialog = false;
                    }
                });
            });
    }

    // 7. Property Report Dialog
    if app.property_report_dialog {
        if let Some(report) = &app.current_property_report {
            egui::Window::new("化学结构分析与物性报告 (Chemical Report)")
                .collapsible(false)
                .resizable(true)
                .default_size([460.0, 420.0])
                .show(ctx, |ui| {
                    ui.heading("分子结构与化学计量学基础分析");
                    ui.add_space(6.0);
                    ui.label(format!("• 分子式 (Formula): {}", report.formula));
                    ui.label(format!("• 分子量 (Molecular Weight): {:.4} g/mol", report.molecular_weight));
                    ui.label(format!("• 精确单同位素质量 (Monoisotopic Mass): {:.4} Da", report.exact_mass));

                    ui.separator();
                    ui.label(RichText::new("元素分析比例 (Elemental Analysis):").strong());
                    for (elem, pct) in &report.elemental_analysis {
                        ui.label(format!("  {} : {:.2}%", elem, pct));
                    }

                    if !report.valence_warnings.is_empty() {
                        ui.separator();
                        ui.label(RichText::new("⚠️ 化合价超限报警清单:").color(Color32::from_rgb(235, 87, 87)).strong());
                        for (atom_id, warn) in &report.valence_warnings {
                            ui.label(RichText::new(format!("  - 原子 #{}: {}", atom_id, warn)).color(Color32::from_rgb(235, 87, 87)));
                        }
                    }

                    ui.add_space(8.0);
                    if ui.button("关闭").clicked() {
                        app.property_report_dialog = false;
                    }
                });
        }
    }

    // 8. NMR Spectrum Dialog
    if app.nmr_dialog {
        if let Some(spec) = &app.current_nmr_spectrum {
            egui::Window::new(format!("实验波谱模拟器 ({})", app.nmr_type))
                .collapsible(false)
                .resizable(true)
                .default_size([520.0, 420.0])
                .show(ctx, |ui| {
                    ui.heading(format!("{} 核磁共振化学位移预测与模拟图谱", app.nmr_type));
                    ui.add_space(4.0);
                    ui.label(RichText::new("基于官能团经验加成模型与拓扑环境计算 (Chemical Shift & Multiplicity)").weak().size(11.0));
                    ui.add_space(6.0);

                    // Draw simple spectral visualizer
                    let (rect, _) = ui.allocate_exact_size(egui::Vec2::new(ui.available_width(), 160.0), egui::Sense::hover());
                    let painter = ui.painter();
                    painter.rect_filled(rect, 4.0, Color32::from_rgb(20, 24, 30));

                    // Base line
                    let base_y = rect.bottom() - 25.0;
                    painter.line_segment(
                        [egui::Pos2::new(rect.left() + 10.0, base_y), egui::Pos2::new(rect.right() - 10.0, base_y)],
                        egui::Stroke::new(1.0, Color32::from_rgb(80, 90, 110)),
                    );

                    // Peak lines
                    let max_shift = 12.0_f32;
                    let usable_w = rect.width() - 40.0;
                    for peak in &spec.peaks {
                        let shift = peak.shift_ppm as f32;
                        let x = rect.right() - 20.0 - (shift / max_shift) * usable_w;
                        let peak_h = (peak.intensity as f32 * 30.0).clamp(20.0, 110.0);
                        let top_y = base_y - peak_h;
                        painter.line_segment(
                            [egui::Pos2::new(x, base_y), egui::Pos2::new(x, top_y)],
                            egui::Stroke::new(1.5, Color32::from_rgb(0, 220, 180)),
                        );
                        painter.text(
                            egui::Pos2::new(x, top_y - 8.0),
                            egui::Align2::CENTER_BOTTOM,
                            format!("{:.1}", shift),
                            egui::FontId::proportional(9.0),
                            Color32::from_rgb(170, 190, 210),
                        );
                    }

                    ui.add_space(8.0);
                    ui.label(RichText::new("共振峰详细清单 (Peak List):").strong());
                    egui::ScrollArea::vertical().max_height(120.0).show(ui, |ui| {
                        for peak in &spec.peaks {
                            ui.label(format!(
                                "δ {:.2} ppm | 峰型: {} | 相对积分面积: {:.1}H | 归属: {}",
                                peak.shift_ppm, peak.splitting, peak.intensity, peak.assignment
                            ));
                        }
                    });

                    ui.add_space(8.0);
                    if ui.button("关闭").clicked() {
                        app.nmr_dialog = false;
                    }
                });
        }
    }

    // 9. About Dialog
    if app.about_dialog {
        egui::Window::new("关于 ChemDraw-RS")
            .collapsible(false)
            .resizable(false)
            .default_size([400.0, 280.0])
            .show(ctx, |ui| {
                ui.heading("ChemDraw-RS v0.2.0 Professional");
                ui.label(RichText::new("纯 Rust 开发的高性能跨平台专业化学结构绘图软件").strong());
                ui.add_space(6.0);
                ui.label("• 遵循 ACS Document 1996、RSC、Wiley、Nature 学术期刊排版规范");
                ui.label("• 支持 ChemDraw 二进制 (.cdx)、XML (.cdxml)、MDL Molfile 及 Next-Gen XCDX");
                ui.label("• 支持千万级原子空间索引视锥剔除与高性能三维球棍模型互转");
                ui.label("• Photoshop 风格多标签工作区、跨画布分子拖拽、化学保真剪贴板");
                ui.add_space(8.0);
                ui.label(RichText::new("作者: ChemDraw-RS Open Source Team").weak().small());
                ui.add_space(10.0);
                if ui.button("确定").clicked() {
                    app.about_dialog = false;
                }
            });
    }

    // 10. Style Dialog
    if app.style_dialog {
        egui::Window::new("文档设置与排版样式 (Document Settings)")
            .collapsible(false)
            .resizable(false)
            .default_size([480.0, 400.0])
            .show(ctx, |ui| {
                ui.label(RichText::new("期刊学术排版预设 (Journal Style Presets)").strong());
                ui.label(RichText::new("自动配置化学键长、原子字号、线宽等满足顶级期刊发表要求。").weak().size(11.0));
                ui.add_space(4.0);

                ui.horizontal_wrapped(|ui| {
                    let presets = [
                        (crate::chem::JournalPreset::ACS1996, "ACS 1996 (JACS/ACS)"),
                        (crate::chem::JournalPreset::RSC, "RSC (ChemComm/CS)"),
                        (crate::chem::JournalPreset::Wiley, "Wiley (Angewandte)"),
                        (crate::chem::JournalPreset::Nature, "Nature Chemistry"),
                        (crate::chem::JournalPreset::Custom, "自定义 (Custom)"),
                    ];
                    for (preset, label) in presets {
                        let is_current = app.chemical_style.preset == preset;
                        if ui.selectable_label(is_current, label).clicked() {
                            app.chemical_style.apply_preset(preset);
                            app.status_message = format!("已应用排版标准: {}", label);
                        }
                    }
                });

                ui.separator();
                ui.add_space(4.0);
                ui.label(RichText::new("排版几何与字体精细微调 (Geometry & Typography)").strong());

                ui.horizontal(|ui| {
                    ui.label("标准键长 (Bond Length):");
                    ui.add(egui::Slider::new(&mut app.chemical_style.bond_length, 25.0..=75.0).suffix(" px"));
                });
                ui.horizontal(|ui| {
                    ui.label("单键线宽 (Stroke Width):");
                    ui.add(egui::Slider::new(&mut app.chemical_style.bond_stroke_width, 0.8..=4.0).suffix(" px"));
                });
                ui.horizontal(|ui| {
                    ui.label("粗键/楔形键底宽 (Bold Width):");
                    ui.add(egui::Slider::new(&mut app.chemical_style.bold_width, 2.0..=10.0).suffix(" px"));
                });
                ui.horizontal(|ui| {
                    ui.label("双键间距 (Bond Spacing):");
                    ui.add(egui::Slider::new(&mut app.chemical_style.double_bond_spacing, 4.0..=16.0).suffix(" px"));
                });
                ui.horizontal(|ui| {
                    ui.label("原子标签字号 (Atom Font Size):");
                    ui.add(egui::Slider::new(&mut app.chemical_style.atom_font_size, 8.0..=24.0).suffix(" pt"));
                });

                ui.separator();
                let mut font_scale = app.ui_font_size;
                ui.horizontal(|ui| {
                    ui.label("UI 字体字号 (UI Font Size):");
                    if ui.add(egui::Slider::new(&mut font_scale, 10.0..=20.0).suffix(" pt")).changed() {
                        app.ui_font_size = font_scale;
                        crate::gui::font::apply_ui_font_size(ctx, app.ui_font_size);
                    }
                });

                ui.add_space(10.0);
                ui.horizontal(|ui| {
                    if ui.button("恢复 ACS 1996 默认值").clicked() {
                        app.chemical_style.apply_preset(crate::chem::JournalPreset::ACS1996);
                        app.ui_font_size = 13.0;
                        crate::gui::font::apply_ui_font_size(ctx, app.ui_font_size);
                        app.status_message = "已恢复为 ACS 1996 默认学术排版样式。".to_string();
                    }
                    if ui.button("确定").clicked() {
                        app.style_dialog = false;
                    }
                });
            });
    }

    // 11. Save As Dialog
    crate::gui::render_save_as_dialog(
        ctx,
        &mut app.save_as_dialog_state,
        &mut app.tabs[active_idx],
        &mut app.status_message,
    );

    // 12. Export Hub Dialog
    let mol_clone = app.tabs[active_idx].molecule.clone();
    let page_setup_clone = app.tabs[active_idx].page_setup.clone();
    crate::gui::render_export_dialog(
        ctx,
        &mut app.export_dialog_state,
        &mol_clone,
        &app.chemical_style,
        &page_setup_clone,
        &mut app.status_message,
    );

    // 13. Print & Preview Dialog
    let mut page_setup_opened = false;
    let mut tab_page_setup = app.tabs[active_idx].page_setup.clone();
    crate::gui::render_print_dialog(
        ctx,
        &mut app.print_dialog_state,
        &mol_clone,
        &app.chemical_style,
        &mut tab_page_setup,
        &mut page_setup_opened,
        &mut app.status_message,
    );
    if page_setup_opened {
        app.page_setup_dialog = true;
    }

    // 14. Page Setup Dialog
    crate::gui::render_page_setup_dialog(
        ctx,
        &mut app.page_setup_dialog,
        &mut tab_page_setup,
        &mut app.status_message,
    );
    let cur_tab = &mut app.tabs[active_idx];
    cur_tab.page_setup = tab_page_setup.clone();
    cur_tab.canvas_state.page_bounds = Some(tab_page_setup.dimensions_pt());
    cur_tab.canvas_state.show_page_boundary = tab_page_setup.show_page_boundary;

    // 15. Find Dialog
    render_find_dialog(ctx, &mut app.find_dialog_state, &mut app.tabs[active_idx]);

    // 16. Paste Special Dialog
    render_paste_special_dialog(
        ctx,
        &mut app.paste_special_dialog_state,
        &mut app.tabs[active_idx],
        &mut app.status_message,
    );

    // 17. Preferences Dialog
    render_preferences_dialog(ctx, &mut app.preferences_state, &mut app.status_message);
}
