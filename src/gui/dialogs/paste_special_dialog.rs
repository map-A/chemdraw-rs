use crate::gui::actions::{apply_text_as_molecule, PasteSpecialFormat};
use crate::gui::tab::CanvasTab;
use eframe::egui::{self, Color32, Context, RichText};

pub struct PasteSpecialDialogState {
    pub open: bool,
    pub input_text: String,
    pub format: PasteSpecialFormat,
    pub error_msg: Option<String>,
}

impl Default for PasteSpecialDialogState {
    fn default() -> Self {
        Self {
            open: false,
            input_text: String::new(),
            format: PasteSpecialFormat::CdxmlText,
            error_msg: None,
        }
    }
}

/// Render Paste Special Dialog allowing manual pasting and format selection
pub fn render_paste_special_dialog(
    ctx: &Context,
    state: &mut PasteSpecialDialogState,
    tab: &mut CanvasTab,
    status_message: &mut String,
) {
    if !state.open {
        return;
    }

    egui::Window::new("特殊格式粘贴 (Paste Special)")
        .collapsible(false)
        .resizable(true)
        .default_size([540.0, 380.0])
        .show(ctx, |ui| {
            ui.label(RichText::new("📋 解析化学结构文本并插入当前画布").strong());
            ui.label(RichText::new("支持从论文、第三方软件复制的 CDXML Text、MDL Molfile 或 SMILES 文本").size(11.0).weak());
            ui.add_space(6.0);

            ui.horizontal(|ui| {
                ui.label("解析格式:");
                ui.radio_value(&mut state.format, PasteSpecialFormat::CdxmlText, "CDXML Text");
                ui.radio_value(&mut state.format, PasteSpecialFormat::MdlMolfile, "MDL Text");
                ui.radio_value(&mut state.format, PasteSpecialFormat::Smiles, "SMILES");
            });

            ui.add_space(4.0);
            ui.label("在此粘贴文本内容 (Ctrl+V):");
            ui.add(
                egui::TextEdit::multiline(&mut state.input_text)
                    .desired_width(ui.available_width())
                    .desired_rows(10)
                    .font(egui::TextStyle::Monospace),
            );

            if let Some(err) = &state.error_msg {
                ui.label(RichText::new(format!("⚠️ {}", err)).color(Color32::from_rgb(230, 80, 80)));
            }

            ui.add_space(8.0);
            ui.separator();

            ui.horizontal(|ui| {
                if ui.button(RichText::new("解析并插入画布 (Paste)").strong()).clicked() {
                    match apply_text_as_molecule(tab, &state.input_text, state.format, [200.0, 200.0]) {
                        Ok(msg) => {
                            *status_message = msg;
                            state.open = false;
                            state.error_msg = None;
                            state.input_text.clear();
                        }
                        Err(e) => {
                            state.error_msg = Some(e);
                        }
                    }
                }
                if ui.button("清空内容").clicked() {
                    state.input_text.clear();
                    state.error_msg = None;
                }
                if ui.button("关闭").clicked() {
                    state.open = false;
                    state.error_msg = None;
                }
            });
        });
}
