use crate::gui::i18n::Language;
use eframe::egui::{self, Button};

pub struct FileMenuActions<'a> {
    pub on_new: Box<dyn FnMut() + 'a>,
    pub on_clear_canvas: Box<dyn FnMut() + 'a>,
    pub on_open: Box<dyn FnMut() + 'a>,
    pub on_close: Box<dyn FnMut() + 'a>,
    pub on_save: Box<dyn FnMut() + 'a>,
    pub on_save_as: Box<dyn FnMut() + 'a>,
    pub on_import_smiles: Box<dyn FnMut() + 'a>,
    pub on_import_file: Box<dyn FnMut() + 'a>,
    pub on_export_hub: Box<dyn FnMut() + 'a>,
    pub on_export_svg: Box<dyn FnMut() + 'a>,
    pub on_export_png: Box<dyn FnMut() + 'a>,
    pub on_export_pdf: Box<dyn FnMut() + 'a>,
    pub on_export_cdxml: Box<dyn FnMut() + 'a>,
    pub on_export_cdx: Box<dyn FnMut() + 'a>,
    pub on_export_xcdx: Box<dyn FnMut() + 'a>,
    pub on_page_setup: Box<dyn FnMut() + 'a>,
    pub on_print: Box<dyn FnMut() + 'a>,
}

/// Renders the ChemDraw standard File menu
pub fn render_file_menu(ui: &mut egui::Ui, lang: Language, mut actions: FileMenuActions) {
    ui.menu_button(lang.menu_file(), |ui| {
        // 1. New Document
        if ui.add(Button::new("新建绘图文档 (New)").shortcut_text("Ctrl+N")).clicked() {
            (actions.on_new)();
            ui.close();
        }

        // Clear Canvas
        if ui.button("清空当前画布 (Clear Canvas)").clicked() {
            (actions.on_clear_canvas)();
            ui.close();
        }

        ui.separator();

        // 2. Open Existing File
        if ui.add(Button::new("打开已有文件 (Open)...").shortcut_text("Ctrl+O")).clicked() {
            (actions.on_open)();
            ui.close();
        }

        // 3. Close Document
        if ui.add(Button::new("关闭当前文档 (Close)").shortcut_text("Ctrl+W")).clicked() {
            (actions.on_close)();
            ui.close();
        }

        ui.separator();

        // 4. Save
        if ui.add(Button::new("保存当前文件 (Save)").shortcut_text("Ctrl+S")).clicked() {
            (actions.on_save)();
            ui.close();
        }

        // 5. Save As
        if ui.add(Button::new("另存为 (Save As)...").shortcut_text("Ctrl+Shift+S")).clicked() {
            (actions.on_save_as)();
            ui.close();
        }

        ui.separator();

        // 6. Import / Open Supported Formats
        ui.menu_button("导入兼容文件 (Import)...", |ui| {
            if ui.button("打开化学结构文件 (JSON / CDX / CDXML / XCDX / MOL)...").clicked() {
                (actions.on_import_file)();
                ui.close();
            }
            if ui.button("导入 SMILES 文本表达式...").clicked() {
                (actions.on_import_smiles)();
                ui.close();
            }
        });

        // 7. Export Hub and Specific Formats
        ui.menu_button("导出文件或图像 (Export)...", |ui| {
            if ui.button("打开导出综合中心 (Export Hub)...").clicked() {
                (actions.on_export_hub)();
                ui.close();
            }
            ui.separator();
            if ui.button("导出矢量图 SVG...").clicked() {
                (actions.on_export_svg)();
                ui.close();
            }
            if ui.button("导出高分辨率位图 PNG (300/600 DPI)...").clicked() {
                (actions.on_export_png)();
                ui.close();
            }
            if ui.button("导出出版级矢量排版 PDF...").clicked() {
                (actions.on_export_pdf)();
                ui.close();
            }
            ui.separator();
            if ui.button("导出 ChemDraw CDXML 文本...").clicked() {
                (actions.on_export_cdxml)();
                ui.close();
            }
            if ui.button("导出 ChemDraw 二进制 (.cdx)...").clicked() {
                (actions.on_export_cdx)();
                ui.close();
            }
            if ui.button("导出 XCDX 科学工程压缩包 (.xcdx)...").clicked() {
                (actions.on_export_xcdx)();
                ui.close();
            }
        });

        ui.separator();

        // 8. Page Setup
        if ui.button("页面设置 (Page Setup)...").clicked() {
            (actions.on_page_setup)();
            ui.close();
        }

        // 9. Print
        if ui.add(Button::new("打印 (Print)...").shortcut_text("Ctrl+P")).clicked() {
            (actions.on_print)();
            ui.close();
        }
    });
}

/// Helper that integrates the File menu tab directly with ChemDrawApp
pub fn render_file_tab(app: &mut crate::gui::app::ChemDrawApp, ui: &mut egui::Ui) {
    let lang = app.language;
    let mut action_new = false;
    let mut action_clear = false;
    let mut action_open = false;
    let mut action_close = false;
    let mut action_save = false;
    let mut action_save_as = false;
    let mut action_import_smiles = false;
    let mut action_import_file = false;
    let mut action_export_hub = false;
    let mut action_export_svg = false;
    let mut action_export_png = false;
    let mut action_export_pdf = false;
    let mut action_export_cdxml = false;
    let mut action_export_cdx = false;
    let mut action_export_xcdx = false;
    let mut action_page_setup = false;
    let mut action_print = false;

    render_file_menu(
        ui,
        lang,
        FileMenuActions {
            on_new: Box::new(|| action_new = true),
            on_clear_canvas: Box::new(|| action_clear = true),
            on_open: Box::new(|| action_open = true),
            on_close: Box::new(|| action_close = true),
            on_save: Box::new(|| action_save = true),
            on_save_as: Box::new(|| action_save_as = true),
            on_import_smiles: Box::new(|| action_import_smiles = true),
            on_import_file: Box::new(|| action_import_file = true),
            on_export_hub: Box::new(|| action_export_hub = true),
            on_export_svg: Box::new(|| action_export_svg = true),
            on_export_png: Box::new(|| action_export_png = true),
            on_export_pdf: Box::new(|| action_export_pdf = true),
            on_export_cdxml: Box::new(|| action_export_cdxml = true),
            on_export_cdx: Box::new(|| action_export_cdx = true),
            on_export_xcdx: Box::new(|| action_export_xcdx = true),
            on_page_setup: Box::new(|| action_page_setup = true),
            on_print: Box::new(|| action_print = true),
        },
    );

    if action_new {
        app.new_tab(None);
    }
    if action_clear {
        app.push_undo();
        app.current_tab_mut().molecule.clear();
        app.current_tab_mut().canvas_state.clear_selection();
    }
    if action_open {
        app.file_import_dialog = true;
        app.file_import_error = None;
    }
    if action_close {
        app.close_tab(app.active_tab_index());
    }
    if action_save {
        app.save_current_file();
    }
    if action_save_as {
        app.save_as_dialog_state.open = true;
    }
    if action_import_smiles {
        app.smiles_import_dialog = true;
        app.smiles_error = None;
    }
    if action_import_file {
        app.file_import_dialog = true;
        app.file_import_error = None;
    }
    if action_export_hub {
        app.export_dialog_state.open = true;
    }
    if action_export_svg {
        app.exported_svg = crate::features::export_to_svg(&app.current_tab().molecule, app.chemical_style());
        app.svg_export_dialog = true;
    }
    if action_export_png {
        app.export_dialog_state.format = crate::gui::ExportFormat::Png;
        app.export_dialog_state.open = true;
    }
    if action_export_pdf {
        app.export_dialog_state.format = crate::gui::ExportFormat::Pdf;
        app.export_dialog_state.open = true;
    }
    if action_export_cdxml {
        app.exported_cdxml = crate::features::molecule_to_cdxml(&app.current_tab().molecule);
        app.cdxml_export_dialog = true;
    }
    if action_export_cdx {
        let bytes = crate::features::molecule_to_cdx(&app.current_tab().molecule);
        if let Ok(mut f) = std::fs::File::create("test/exported_molecule.cdx") {
            use std::io::Write;
            let _ = f.write_all(&bytes);
            app.status_message = format!("已成功导出 ChemDraw 二进制文件 ({} 字节) 至 test/exported_molecule.cdx", bytes.len());
        }
    }
    if action_export_xcdx {
        let pkg = crate::features::XcdxPackage::from_molecule(app.current_tab().molecule.clone());
        match crate::features::write_xcdx_package(&pkg) {
            Ok(bytes) => {
                if let Ok(mut f) = std::fs::File::create("test/exported_package.xcdx") {
                    use std::io::Write;
                    let _ = f.write_all(&bytes);
                    app.status_message = format!("已成功导出 XCDX 科学工程包 ({} 字节) 至 test/exported_package.xcdx", bytes.len());
                }
            }
            Err(e) => {
                app.status_message = format!("导出 XCDX 失败: {}", e);
            }
        }
    }
    if action_page_setup {
        app.page_setup_dialog = true;
    }
    if action_print {
        app.print_dialog_state.open = true;
    }
}
