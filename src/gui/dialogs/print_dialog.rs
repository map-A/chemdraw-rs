use crate::chem::molecule::Molecule;
use crate::chem::style::ChemicalStyle;
use crate::features::page_setup::PageSetup;
use crate::features::print_service::PrintService;
use eframe::egui::{self, Color32, Context, RichText, Stroke, Vec2};

pub struct PrintDialogState {
    pub open: bool,
    pub job_title: String,
    pub result_msg: Option<String>,
}

impl Default for PrintDialogState {
    fn default() -> Self {
        Self {
            open: false,
            job_title: "ChemDraw_Print_Job".to_string(),
            result_msg: None,
        }
    }
}

/// Render ChemDraw Print and Print Preview Dialog
pub fn render_print_dialog(
    ctx: &Context,
    state: &mut PrintDialogState,
    mol: &Molecule,
    style: &ChemicalStyle,
    page_setup: &mut PageSetup,
    open_page_setup: &mut bool,
    status_message: &mut String,
) {
    if !state.open {
        return;
    }

    egui::Window::new("打印与打印预览 (Print & Print Preview)")
        .collapsible(false)
        .resizable(false)
        .default_size([520.0, 460.0])
        .show(ctx, |ui| {
            ui.label(RichText::new("🖨️ 打印排版预览 (Print Preview)").strong().size(13.0));
            ui.add_space(6.0);

            let [page_w_mm, page_h_mm] = page_setup.dimensions_mm();

            // Preview Sheet Box
            ui.horizontal(|ui| {
                ui.group(|ui| {
                    ui.set_min_size(Vec2::new(200.0, 240.0));
                    let (rect, _response) = ui.allocate_exact_size(Vec2::new(180.0, 220.0), egui::Sense::hover());
                    let painter = ui.painter();

                    // Paper outline
                    painter.rect_filled(rect, 4.0, Color32::from_rgb(250, 250, 252));
                    painter.rect_stroke(rect, 4.0, Stroke::new(1.5, Color32::from_rgb(180, 190, 205)), egui::StrokeKind::Outside);

                    // Margins dashed box
                    let margin_scale_x = rect.width() / page_w_mm;
                    let margin_scale_y = rect.height() / page_h_mm;
                    let m_rect = egui::Rect::from_min_max(
                        rect.min + Vec2::new(page_setup.margins.left_mm * margin_scale_x, page_setup.margins.top_mm * margin_scale_y),
                        rect.max - Vec2::new(page_setup.margins.right_mm * margin_scale_x, page_setup.margins.bottom_mm * margin_scale_y),
                    );
                    painter.rect_stroke(m_rect, 0.0, Stroke::new(1.0, Color32::from_rgb(100, 150, 220)), egui::StrokeKind::Inside);

                    // Center schematic molecule
                    let center = m_rect.center();
                    painter.circle_filled(center, 12.0, Color32::from_rgb(220, 230, 245));
                    painter.text(
                        center,
                        egui::Align2::CENTER_CENTER,
                        format!("{} 原子\n{} 键", mol.atoms.len(), mol.bonds.len()),
                        egui::FontId::proportional(10.0),
                        Color32::from_rgb(60, 80, 120),
                    );
                });

                ui.vertical(|ui| {
                    ui.label(RichText::new("页面参数摘要:").strong());
                    ui.label(format!("• 纸张: {}", page_setup.paper_size.name()));
                    ui.label(format!("• 方向: {}", page_setup.orientation.name()));
                    ui.label(format!("• 规格: {:.1} × {:.1} mm", page_w_mm, page_h_mm));
                    ui.label(format!(
                        "• 边距: 上{:.0} / 下{:.0} / 左{:.0} / 右{:.0} mm",
                        page_setup.margins.top_mm,
                        page_setup.margins.bottom_mm,
                        page_setup.margins.left_mm,
                        page_setup.margins.right_mm
                    ));
                    ui.label(format!("• 排版缩放: {:.0}%", page_setup.scale_percent));
                    ui.add_space(8.0);

                    if ui.button("⚙️ 调整页面设置 (Page Setup...)").clicked() {
                        *open_page_setup = true;
                    }
                });
            });

            ui.add_space(8.0);

            ui.horizontal(|ui| {
                ui.label("打印作业标题:");
                ui.text_edit_singleline(&mut state.job_title);
            });

            if let Some(msg) = &state.result_msg {
                ui.label(RichText::new(msg).color(Color32::from_rgb(50, 160, 80)));
            }

            ui.add_space(8.0);
            ui.separator();

            ui.horizontal(|ui| {
                if ui.button(RichText::new("🖨️ 发送至系统打印 (Print)").strong()).clicked() {
                    match PrintService::execute_print(mol, style, page_setup, &state.job_title) {
                        Ok(msg) => {
                            *status_message = msg.clone();
                            state.result_msg = Some(msg);
                        }
                        Err(err) => {
                            state.result_msg = Some(format!("打印错误: {}", err));
                        }
                    }
                }

                if ui.button("📄 导出为出版打印 PDF...").clicked() {
                    let pdf_path = format!("test/{}.pdf", state.job_title);
                    match crate::features::export_to_pdf(mol, style, page_setup) {
                        Ok(bytes) => {
                            if let Ok(mut f) = std::fs::File::create(&pdf_path) {
                                use std::io::Write;
                                let _ = f.write_all(&bytes);
                                let ok_msg = format!("已成功生成打印 PDF: {}", pdf_path);
                                *status_message = ok_msg.clone();
                                state.result_msg = Some(ok_msg);
                            }
                        }
                        Err(e) => {
                            state.result_msg = Some(e);
                        }
                    }
                }

                if ui.button("关闭").clicked() {
                    state.open = false;
                    state.result_msg = None;
                }
            });
        });
}
