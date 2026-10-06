use crate::gui::actions::{CopyAsFormat, PasteSpecialFormat};
use crate::gui::i18n::Language;
use eframe::egui::{self, Color32, RichText};

pub struct EditMenuActions<'a> {
    pub can_undo: bool,
    pub can_redo: bool,
    pub has_selection: bool,
    pub has_clipboard: bool,

    pub on_undo: Box<dyn FnMut() + 'a>,
    pub on_redo: Box<dyn FnMut() + 'a>,
    pub on_cut: Box<dyn FnMut() + 'a>,
    pub on_copy: Box<dyn FnMut() + 'a>,
    pub on_paste: Box<dyn FnMut() + 'a>,
    pub on_delete: Box<dyn FnMut() + 'a>,
    pub on_clear: Box<dyn FnMut() + 'a>,
    pub on_select_all: Box<dyn FnMut() + 'a>,
    pub on_find: Box<dyn FnMut() + 'a>,
    pub on_find_next: Box<dyn FnMut() + 'a>,
    pub on_copy_as: Box<dyn FnMut(CopyAsFormat) + 'a>,
    pub on_paste_special: Box<dyn FnMut(PasteSpecialFormat) + 'a>,
    pub on_open_paste_special_dialog: Box<dyn FnMut() + 'a>,
    pub on_preferences: Box<dyn FnMut() + 'a>,
}

/// Renders the ChemDraw standard Edit menu
pub fn render_edit_menu(
    ui: &mut egui::Ui,
    lang: Language,
    mut actions: EditMenuActions,
) {
    ui.menu_button(lang.menu_edit(), |ui| {
        // --- 1. Undo / Redo ---
        if ui.add_enabled(actions.can_undo, egui::Button::new(format!("{} (Undo, Ctrl+Z)", lang.action_undo()))).clicked() {
            (actions.on_undo)();
            ui.close();
        }
        if ui.add_enabled(actions.can_redo, egui::Button::new(format!("{} (Redo, Ctrl+Y)", lang.action_redo()))).clicked() {
            (actions.on_redo)();
            ui.close();
        }

        ui.separator();

        // --- 2. Cut / Copy / Paste ---
        if ui.add_enabled(actions.has_selection, egui::Button::new("✂ 剪切 (Cut, Ctrl+X)")).clicked() {
            (actions.on_cut)();
            ui.close();
        }
        if ui.add_enabled(actions.has_selection, egui::Button::new("📄 复制 (Copy, Ctrl+C)")).clicked() {
            (actions.on_copy)();
            ui.close();
        }
        if ui.add_enabled(actions.has_clipboard, egui::Button::new("📋 粘贴 (Paste, Ctrl+V)")).clicked() {
            (actions.on_paste)();
            ui.close();
        }

        ui.separator();

        // --- 3. Copy As (化学结构多格式复制) ---
        ui.menu_button("📄 特殊格式复制 (Copy As)...", |ui| {
            ui.label(RichText::new("保留完整化学拓扑语义与科学规范:").size(11.0).color(Color32::from_rgb(140, 150, 170)));
            ui.separator();

            if ui.add_enabled(actions.has_selection, egui::Button::new("🧬 复制为 SMILES 线性分子式")).clicked() {
                (actions.on_copy_as)(CopyAsFormat::Smiles);
                ui.close();
            }
            if ui.add_enabled(actions.has_selection, egui::Button::new("📄 复制为 ChemDraw XML (CDXML Text)")).clicked() {
                (actions.on_copy_as)(CopyAsFormat::CdxmlText);
                ui.close();
            }
            if ui.add_enabled(actions.has_selection, egui::Button::new("🧪 复制为 MDL Molfile (V2000 Text)")).clicked() {
                (actions.on_copy_as)(CopyAsFormat::MdlMolfile);
                ui.close();
            }
            if ui.add_enabled(actions.has_selection, egui::Button::new("🖼️ 复制为矢量图代码 (SVG XML)")).clicked() {
                (actions.on_copy_as)(CopyAsFormat::Svg);
                ui.close();
            }
            if ui.add_enabled(actions.has_selection, egui::Button::new("🏷️ 复制为 InChI 标识符")).clicked() {
                (actions.on_copy_as)(CopyAsFormat::Inchi);
                ui.close();
            }
        });

        // --- 4. Paste Special (ChemDraw 26.1 规范) ---
        ui.menu_button("📋 特殊格式粘贴 (Paste Special)...", |ui| {
            ui.label(RichText::new("从文本剪贴板识别并构建化学结构:").size(11.0).color(Color32::from_rgb(140, 150, 170)));
            ui.separator();

            if ui.button("🧬 粘贴为 SMILES 分子结构 (Paste as SMILES)").clicked() {
                (actions.on_paste_special)(PasteSpecialFormat::Smiles);
                ui.close();
            }
            if ui.button("📄 粘贴为 ChemDraw XML 结构 (Paste as CDXML Text)").clicked() {
                (actions.on_paste_special)(PasteSpecialFormat::CdxmlText);
                ui.close();
            }
            if ui.button("🧪 粘贴为 MDL Molfile 结构 (Paste as MDL Text)").clicked() {
                (actions.on_paste_special)(PasteSpecialFormat::MdlMolfile);
                ui.close();
            }
            ui.separator();
            if ui.button("📥 手动粘贴文本解析窗口 (Paste Special Dialog)...").clicked() {
                (actions.on_open_paste_special_dialog)();
                ui.close();
            }
        });

        ui.separator();

        // --- 5. Delete / Clear ---
        if ui.add_enabled(actions.has_selection, egui::Button::new("🗑 删除所选对象 (Delete / Del)")).clicked() {
            (actions.on_delete)();
            ui.close();
        }
        if ui.button("🧹 清除选区 (Clear Selection)").clicked() {
            (actions.on_clear)();
            ui.close();
        }

        ui.separator();

        // --- 6. Select All ---
        if ui.button(format!("{} (Ctrl+A)", lang.action_select_all())).clicked() {
            (actions.on_select_all)();
            ui.close();
        }

        ui.separator();

        // --- 7. Find / Find Next ---
        if ui.button("🔍 查找结构或原子 (Find... Ctrl+F)").clicked() {
            (actions.on_find)();
            ui.close();
        }
        if ui.button("⏭ 查找下一个 (Find Next, F3)").clicked() {
            (actions.on_find_next)();
            ui.close();
        }

        ui.separator();

        // --- 8. Preferences / Settings ---
        if ui.button("⚙ 偏好设置 (Preferences / Settings...)").clicked() {
            (actions.on_preferences)();
            ui.close();
        }
    });
}

/// Helper that integrates the Edit menu tab directly with ChemDrawApp
pub fn render_edit_tab(app: &mut crate::gui::app::ChemDrawApp, ui: &mut egui::Ui, ctx: &egui::Context) {
    let lang = app.language;
    let can_undo = app.current_tab().history.can_undo();
    let can_redo = app.current_tab().history.can_redo();
    let has_sel = app.current_tab().canvas_state.has_selection();
    let has_clip = app.has_clipboard();

    let mut act_undo = false;
    let mut act_redo = false;
    let mut act_cut = false;
    let mut act_copy = false;
    let mut act_paste = false;
    let mut act_delete = false;
    let mut act_clear = false;
    let mut act_select_all = false;
    let mut act_find = false;
    let mut act_find_next = false;
    let mut act_copy_as = None;
    let mut act_paste_special = None;
    let mut act_open_paste_special_dialog = false;
    let mut act_preferences = false;

    render_edit_menu(
        ui,
        lang,
        EditMenuActions {
            can_undo,
            can_redo,
            has_selection: has_sel,
            has_clipboard: has_clip,
            on_undo: Box::new(|| act_undo = true),
            on_redo: Box::new(|| act_redo = true),
            on_cut: Box::new(|| act_cut = true),
            on_copy: Box::new(|| act_copy = true),
            on_paste: Box::new(|| act_paste = true),
            on_delete: Box::new(|| act_delete = true),
            on_clear: Box::new(|| act_clear = true),
            on_select_all: Box::new(|| act_select_all = true),
            on_find: Box::new(|| act_find = true),
            on_find_next: Box::new(|| act_find_next = true),
            on_copy_as: Box::new(|fmt| act_copy_as = Some(fmt)),
            on_paste_special: Box::new(|fmt| act_paste_special = Some(fmt)),
            on_open_paste_special_dialog: Box::new(|| act_open_paste_special_dialog = true),
            on_preferences: Box::new(|| act_preferences = true),
        },
    );

    if act_undo {
        app.undo();
    }
    if act_redo {
        app.redo();
    }
    if act_cut {
        app.cut_selection(ctx);
    }
    if act_copy {
        app.copy_selection(ctx);
    }
    if act_paste {
        app.paste_clipboard();
    }
    if act_delete {
        app.delete_selected();
    }
    if act_clear {
        app.current_tab_mut().canvas_state.clear_selection();
    }
    if act_select_all {
        let tab = app.current_tab_mut();
        let mol = tab.molecule.clone();
        tab.canvas_state.select_all(&mol);
        app.status_message = "已全选所有原子与化学键 (Ctrl+A)".to_string();
    }
    if act_find {
        app.find_dialog_state.open = true;
    }
    if act_find_next {
        let active = app.active_tab_index().min(app.tabs_len().saturating_sub(1));
        crate::gui::dialogs::execute_find_next(&mut app.find_dialog_state, &mut app.tabs[active]);
    }
    if let Some(fmt) = act_copy_as {
        let active = app.active_tab_index().min(app.tabs_len().saturating_sub(1));
        let tab = &app.tabs[active];
        let selected_atoms: Vec<usize> = tab.canvas_state.selected_atoms.iter().copied().collect();
        let selected_bonds: Vec<usize> = tab.canvas_state.selected_bonds.iter().copied().collect();
        match crate::gui::actions::copy_as_format(&tab.molecule, &selected_atoms, &selected_bonds, fmt, ctx, app.chemical_style()) {
            Ok(_) => {
                app.status_message = format!("已按格式复制至系统剪贴板: {}", fmt.name());
            }
            Err(e) => {
                app.status_message = format!("复制失败: {}", e);
            }
        }
    }
    if let Some(fmt) = act_paste_special {
        let active = app.active_tab_index().min(app.tabs_len().saturating_sub(1));
        match crate::gui::actions::paste_special_format(&mut app.tabs[active], fmt, ctx, [250.0, 250.0]) {
            Ok(msg) => {
                app.status_message = msg;
            }
            Err(e) => {
                app.status_message = e;
                app.paste_special_dialog_state.format = fmt;
                app.paste_special_dialog_state.open = true;
            }
        }
    }
    if act_open_paste_special_dialog {
        app.paste_special_dialog_state.open = true;
    }
    if act_preferences {
        app.preferences_state.open = true;
    }
}
