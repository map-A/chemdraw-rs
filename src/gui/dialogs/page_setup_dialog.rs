use crate::features::page_setup::{PageOrientation, PageSetup, PaperSize};
use eframe::egui::{self, Color32, Context, RichText};

/// Render ChemDraw standard Page Setup dialog
pub fn render_page_setup_dialog(
    ctx: &Context,
    open: &mut bool,
    page_setup: &mut PageSetup,
    status_message: &mut String,
) {
    if !*open {
        return;
    }

    egui::Window::new("页面设置 (Page Setup)")
        .collapsible(false)
        .resizable(false)
        .default_size([460.0, 420.0])
        .show(ctx, |ui| {
            ui.label(RichText::new("📄 纸张与打印排版规格 (Paper & Printing Layout)").strong().size(14.0));
            ui.add_space(8.0);

            // 1. Paper Size
            ui.group(|ui| {
                ui.label(RichText::new("纸张规格 (Paper Size):").strong());
                let current_size = page_setup.paper_size;
                egui::ComboBox::from_id_salt("paper_size_combo")
                    .selected_text(current_size.name())
                    .show_ui(ui, |ui| {
                        ui.selectable_value(&mut page_setup.paper_size, PaperSize::A4, PaperSize::A4.name());
                        ui.selectable_value(&mut page_setup.paper_size, PaperSize::A3, PaperSize::A3.name());
                        ui.selectable_value(&mut page_setup.paper_size, PaperSize::Letter, PaperSize::Letter.name());
                        ui.selectable_value(&mut page_setup.paper_size, PaperSize::Legal, PaperSize::Legal.name());
                        ui.selectable_value(&mut page_setup.paper_size, PaperSize::B5, PaperSize::B5.name());
                    });

                let mm = page_setup.dimensions_mm();
                let pt = page_setup.dimensions_pt();
                ui.label(
                    RichText::new(format!(
                        "尺寸: {:.1} × {:.1} mm ({:.0} × {:.0} pt)",
                        mm[0], mm[1], pt[0], pt[1]
                    ))
                    .size(11.0)
                    .color(Color32::from_rgb(140, 150, 165)),
                );
            });

            ui.add_space(4.0);

            // 2. Orientation
            ui.group(|ui| {
                ui.label(RichText::new("纸张方向 (Orientation):").strong());
                ui.horizontal(|ui| {
                    ui.radio_value(
                        &mut page_setup.orientation,
                        PageOrientation::Portrait,
                        "纵向 (Portrait)",
                    );
                    ui.add_space(16.0);
                    ui.radio_value(
                        &mut page_setup.orientation,
                        PageOrientation::Landscape,
                        "横向 (Landscape)",
                    );
                });
            });

            ui.add_space(4.0);

            // 3. Margins
            ui.group(|ui| {
                ui.label(RichText::new("页边距 (Margins - mm):").strong());
                ui.columns(2, |cols| {
                    cols[0].horizontal(|ui| {
                        ui.label("上 (Top):");
                        ui.add(egui::DragValue::new(&mut page_setup.margins.top_mm).speed(1.0).range(0.0..=100.0).suffix(" mm"));
                    });
                    cols[0].horizontal(|ui| {
                        ui.label("下 (Bottom):");
                        ui.add(egui::DragValue::new(&mut page_setup.margins.bottom_mm).speed(1.0).range(0.0..=100.0).suffix(" mm"));
                    });
                    cols[1].horizontal(|ui| {
                        ui.label("左 (Left):");
                        ui.add(egui::DragValue::new(&mut page_setup.margins.left_mm).speed(1.0).range(0.0..=100.0).suffix(" mm"));
                    });
                    cols[1].horizontal(|ui| {
                        ui.label("右 (Right):");
                        ui.add(egui::DragValue::new(&mut page_setup.margins.right_mm).speed(1.0).range(0.0..=100.0).suffix(" mm"));
                    });
                });
            });

            ui.add_space(4.0);

            // 4. Print Scale & Display Options
            ui.group(|ui| {
                ui.label(RichText::new("打印缩放与辅助显示 (Scale & Layout):").strong());
                ui.horizontal(|ui| {
                    ui.label("排版缩放 (Scale):");
                    ui.add(
                        egui::Slider::new(&mut page_setup.scale_percent, 25.0..=200.0)
                            .suffix("%")
                            .step_by(5.0),
                    );
                });
                ui.checkbox(&mut page_setup.show_page_boundary, "在画布上显示页面打印边界线 (Show Page Boundary)");
                ui.checkbox(&mut page_setup.print_document_title, "在输出页眉附带文档标题与出版注释 (Print Header)");
            });

            ui.add_space(8.0);
            ui.separator();
            ui.horizontal(|ui| {
                if ui.button("确定 (OK)").clicked() {
                    *status_message = format!(
                        "页面设置已更新: {} {}, 缩放 {:.0}%",
                        page_setup.paper_size.name(),
                        page_setup.orientation.name(),
                        page_setup.scale_percent
                    );
                    *open = false;
                }
                if ui.button("重置为 A4 标准 (Reset)").clicked() {
                    *page_setup = PageSetup::default();
                }
                if ui.button("关闭").clicked() {
                    *open = false;
                }
            });
        });
}
