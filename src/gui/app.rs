use crate::chem::{
    molecule_to_smiles, BondType, ChemicalStyle, Element, Molecule,
};
use crate::gui::canvas::render_canvas;
use crate::gui::font::setup_custom_fonts;
use crate::gui::i18n::Language;
use crate::gui::panels::{
    render_inspector_content, render_tab_bar,
    InspectorActions, InspectorData,
};
use crate::gui::tab::CanvasTab;
use crate::gui::tools::Tool;
use crate::gui::view3d::{render_3d_viewer, View3DState};
use crate::gui::{
    ExportDialogState, FindDialogState, PasteSpecialDialogState, PreferencesState,
    PrintDialogState, SaveAsDialogState, SaveFormat,
};
use eframe::egui::{self, RichText};

/// Core Application Controller for ChemDraw-RS
pub struct ChemDrawApp {
    pub tabs: Vec<CanvasTab>,
    pub active_tab_index: usize,
    pub next_tab_id: usize,
    pub clipboard_subgraph: Option<Molecule>,
    pub dragged_tab_source: Option<(usize, Molecule)>,
    pub current_tool: Tool,
    pub chemical_style: ChemicalStyle,
    pub ui_font_size: f32,
    pub style_dialog: bool,
    pub toolbar_docked: bool,
    pub toolbar_visible: bool,
    pub inspector_docked: bool,
    pub inspector_visible: bool,
    pub language: Language,
    pub view_mode_3d: bool,
    pub view_3d_state: View3DState,
    pub status_message: String,
    pub export_dialog_state: ExportDialogState,
    pub save_as_dialog_state: SaveAsDialogState,
    pub print_dialog_state: PrintDialogState,
    pub page_setup_dialog: bool,
    pub find_dialog_state: FindDialogState,
    pub paste_special_dialog_state: PasteSpecialDialogState,
    pub preferences_state: PreferencesState,
    pub json_export_dialog: bool,
    pub exported_json: String,
    pub smiles_import_dialog: bool,
    pub smiles_input: String,
    pub smiles_error: Option<String>,
    pub file_import_dialog: bool,
    pub file_import_path: String,
    pub file_import_error: Option<String>,
    pub svg_export_dialog: bool,
    pub exported_svg: String,
    pub molfile_export_dialog: bool,
    pub exported_molfile: String,
    pub property_report_dialog: bool,
    pub current_property_report: Option<crate::features::structure_analysis::ChemicalPropertyReport>,
    pub cdxml_export_dialog: bool,
    pub exported_cdxml: String,
    pub nmr_dialog: bool,
    pub nmr_type: &'static str,
    pub current_nmr_spectrum: Option<crate::features::spectroscopy::NmrSpectrumResult>,
    pub about_dialog: bool,
    pub cached_formula: String,
    pub cached_mw: f64,
    pub cached_smiles: String,
    pub cached_valence_warnings: usize,
    pub properties_dirty: bool,
    pub theme: crate::gui::theme::Theme,
    pub docking_layout: crate::gui::layout::DockingLayout,
}

impl ChemDrawApp {
    pub fn new(cc: &eframe::CreationContext<'_>) -> Self {
        egui_extras::install_image_loaders(&cc.egui_ctx);
        let initial_ui_font_size = 13.0;
        setup_custom_fonts(&cc.egui_ctx, initial_ui_font_size);

        let initial_tab = CanvasTab::new(1, "Untitled-1".to_string());

        Self {
            tabs: vec![initial_tab],
            active_tab_index: 0,
            next_tab_id: 2,
            clipboard_subgraph: None,
            dragged_tab_source: None,
            current_tool: Tool::MarqueeSelect,
            chemical_style: ChemicalStyle::default(),
            ui_font_size: initial_ui_font_size,
            style_dialog: false,
            toolbar_docked: true,
            toolbar_visible: true,
            inspector_docked: true,
            inspector_visible: true,
            language: Language::ChineseSimplified,
            view_mode_3d: false,
            view_3d_state: View3DState::default(),
            status_message: "就绪。遵循 ACS Document 1996 科学排版标准。".to_string(),
            export_dialog_state: ExportDialogState::default(),
            save_as_dialog_state: SaveAsDialogState::default(),
            print_dialog_state: PrintDialogState::default(),
            page_setup_dialog: false,
            find_dialog_state: FindDialogState::default(),
            paste_special_dialog_state: PasteSpecialDialogState::default(),
            preferences_state: PreferencesState::default(),
            json_export_dialog: false,
            exported_json: String::new(),
            smiles_import_dialog: false,
            smiles_input: "CC(=O)Oc1ccccc1C(=O)O".to_string(),
            smiles_error: None,
            file_import_dialog: false,
            file_import_path: "test/ultra_large_graphene_nanosheet.json".to_string(),
            file_import_error: None,
            svg_export_dialog: false,
            exported_svg: String::new(),
            molfile_export_dialog: false,
            exported_molfile: String::new(),
            property_report_dialog: false,
            current_property_report: None,
            cdxml_export_dialog: false,
            exported_cdxml: String::new(),
            nmr_dialog: false,
            nmr_type: "1H-NMR",
            current_nmr_spectrum: None,
            about_dialog: false,
            cached_formula: String::new(),
            cached_mw: 0.0,
            cached_smiles: String::new(),
            cached_valence_warnings: 0,
            properties_dirty: true,
            theme: crate::gui::theme::Theme::default(),
            docking_layout: crate::gui::layout::DockingLayout::default(),
        }
    }

    #[inline(always)]
    pub fn active_tab_index(&self) -> usize {
        self.active_tab_index
    }

    #[inline(always)]
    pub fn tabs_len(&self) -> usize {
        self.tabs.len()
    }

    #[inline(always)]
    pub fn chemical_style(&self) -> &ChemicalStyle {
        &self.chemical_style
    }

    #[inline(always)]
    pub fn has_clipboard(&self) -> bool {
        self.clipboard_subgraph.is_some()
    }

    #[inline(always)]
    pub fn current_tab(&self) -> &CanvasTab {
        let idx = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
        &self.tabs[idx]
    }

    #[inline(always)]
    pub fn current_tab_mut(&mut self) -> &mut CanvasTab {
        let idx = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
        &mut self.tabs[idx]
    }

    pub fn new_tab(&mut self, title: Option<String>) {
        let id = self.next_tab_id;
        self.next_tab_id += 1;
        let tab_title = title.unwrap_or_else(|| format!("Untitled-{}", id));
        let tab = CanvasTab::new(id, tab_title);
        self.tabs.push(tab);
        self.active_tab_index = self.tabs.len() - 1;
        self.mark_properties_dirty();
        self.status_message = format!("已创建新画布标签页: {}", self.current_tab().title);
    }

    pub fn close_tab(&mut self, index: usize) {
        if self.tabs.len() <= 1 {
            self.tabs[0].molecule.clear();
            self.tabs[0].canvas_state.clear_selection();
            self.tabs[0].title = "Untitled-1".to_string();
            self.tabs[0].file_path = None;
            self.tabs[0].is_dirty = false;
            self.mark_properties_dirty();
            self.status_message = "已重置为空白画布。".to_string();
            return;
        }

        if index < self.tabs.len() {
            let closed_title = self.tabs[index].title.clone();
            self.tabs.remove(index);
            if self.active_tab_index >= self.tabs.len() {
                self.active_tab_index = self.tabs.len().saturating_sub(1);
            }
            self.mark_properties_dirty();
            self.status_message = format!("已关闭画布: {}", closed_title);
        }
    }

    pub fn mark_properties_dirty(&mut self) {
        self.properties_dirty = true;
        self.current_tab_mut().canvas_state.invalidate_cache();
        self.view_3d_state.invalidate_cache();
    }

    pub fn update_cached_properties_if_needed(&mut self) {
        if !self.properties_dirty {
            return;
        }
        let (formula, mw, valence_warnings, smiles) = {
            let mol = &self.current_tab().molecule;
            let f = mol.compute_formula();
            let m = mol.compute_molecular_weight();
            let v = mol.compute_valence_warnings_count();
            let s = if mol.atoms.len() <= 1000 {
                molecule_to_smiles(mol)
            } else {
                format!("[超大规模体系: {} 原子, 略去自动生成]", mol.atoms.len())
            };
            (f, m, v, s)
        };
        self.cached_formula = formula;
        self.cached_mw = mw;
        self.cached_valence_warnings = valence_warnings;
        self.cached_smiles = smiles;
        self.properties_dirty = false;
    }

    pub fn push_undo(&mut self) {
        self.current_tab_mut().push_undo();
        self.mark_properties_dirty();
    }

    pub fn save_current_file(&mut self) {
        let tab = self.current_tab_mut();
        if let Some(path) = tab.file_path.clone() {
            let lower = path.to_lowercase();
            let format = if lower.ends_with(".cdxml") {
                SaveFormat::Cdxml
            } else if lower.ends_with(".cdx") {
                SaveFormat::Cdx
            } else if lower.ends_with(".mol") || lower.ends_with(".sdf") {
                SaveFormat::Molfile
            } else if lower.ends_with(".json") {
                SaveFormat::Json
            } else {
                SaveFormat::Xcdx
            };
            match crate::gui::save_molecule_to_disk(&tab.molecule, &path, format) {
                Ok(()) => {
                    tab.is_dirty = false;
                    self.status_message = format!("已成功保存当前文档: {}", path);
                }
                Err(e) => {
                    self.status_message = format!("保存失败: {}", e);
                }
            }
        } else {
            self.save_as_dialog_state.open = true;
        }
    }

    pub fn undo(&mut self) {
        if self.current_tab_mut().undo() {
            self.mark_properties_dirty();
            self.status_message = match self.language {
                Language::English => "Undo performed.".to_string(),
                Language::ChineseSimplified => "已撤销上一步操作。".to_string(),
            };
        }
    }

    pub fn redo(&mut self) {
        if self.current_tab_mut().redo() {
            self.mark_properties_dirty();
            self.status_message = match self.language {
                Language::English => "Redo performed.".to_string(),
                Language::ChineseSimplified => "已重做上一步操作。".to_string(),
            };
        }
    }

    pub fn get_selected_atom_ids(&self) -> Vec<usize> {
        self.current_tab().canvas_state.selected_atoms.iter().copied().collect()
    }

    pub fn rotate_selected(&mut self, angle_rad: f32) {
        let atom_ids = self.get_selected_atom_ids();
        if atom_ids.is_empty() {
            return;
        }
        self.push_undo();
        let tab = self.current_tab_mut();
        if let Some(center) = tab.molecule.centroid(&atom_ids) {
            tab.molecule.rotate_atoms(&atom_ids, center, angle_rad);
            let deg = (angle_rad.to_degrees()).round();
            self.status_message = format!("旋转选区 {}°", deg);
        }
    }

    pub fn load_molecule_from_file(&mut self, path: &str) -> Result<(), String> {
        let bytes = std::fs::read(path)
            .map_err(|e| format!("无法打开文件 '{}': {}", path, e))?;

        let lower = path.to_lowercase();
        let mol: Molecule = if lower.ends_with(".xcdx") {
            let pkg = crate::features::read_xcdx_package(&bytes)
                .map_err(|e| format!("解析 XCDX 科学工程包失败: {}", e))?;
            pkg.molecule
        } else if lower.ends_with(".cdxml") || (bytes.starts_with(b"<?xml") && String::from_utf8_lossy(&bytes[..bytes.len().min(500)]).contains("<CDXML")) {
            let xml_str = String::from_utf8(bytes)
                .map_err(|e| format!("CDXML 不是有效的 UTF-8 编码: {}", e))?;
            crate::features::cdxml_to_molecule(&xml_str)
                .map_err(|e| format!("解析 ChemDraw XML 失败: {}", e))?
        } else if lower.ends_with(".cdx") || crate::features::is_cdx_binary(&bytes) {
            crate::features::cdx_to_molecule(&bytes)
                .map_err(|e| format!("解析 ChemDraw Binary (.cdx) 失败: {}", e))?
        } else if lower.ends_with(".mol") || lower.ends_with(".sdf") {
            let mol_str = String::from_utf8(bytes)
                .map_err(|e| format!("Molfile 不是有效的 UTF-8 编码: {}", e))?;
            crate::features::import_molfile_v2000(&mol_str)
                .map_err(|e| format!("解析 MDL Molfile 失败: {}", e))?
        } else {
            let reader = std::io::BufReader::with_capacity(512 * 1024, std::io::Cursor::new(bytes));
            serde_json::from_reader(reader)
                .map_err(|e| format!("解析 JSON 分子结构失败: {}", e))?
        };

        let file_name = std::path::Path::new(path)
            .file_name()
            .and_then(|n| n.to_str())
            .unwrap_or(path)
            .to_string();

        let tab = self.current_tab_mut();
        tab.push_undo();
        tab.molecule = mol;
        tab.title = file_name;
        tab.file_path = Some(path.to_string());
        tab.canvas_state.clear_selection();
        self.mark_properties_dirty();
        self.update_cached_properties_if_needed();
        self.status_message = format!(
            "已成功载入分子: {} (原子: {}, 化学键: {})",
            path,
            self.current_tab().molecule.atoms.len(),
            self.current_tab().molecule.bonds.len()
        );
        Ok(())
    }

    pub fn copy_selection(&mut self, ctx: &egui::Context) {
        let tab = self.current_tab();
        let selected_atoms: Vec<usize> = tab.canvas_state.selected_atoms.iter().copied().collect();
        let selected_bonds: Vec<usize> = tab.canvas_state.selected_bonds.iter().copied().collect();
        if selected_atoms.is_empty() {
            return;
        }

        let sub = tab.molecule.extract_subgraph(&selected_atoms, &selected_bonds);
        let smiles = molecule_to_smiles(&sub);
        ctx.copy_text(smiles.clone());
        self.clipboard_subgraph = Some(sub);
        self.status_message = format!("已复制选中化学结构到剪贴板 (SMILES: {})", smiles);
    }

    pub fn cut_selection(&mut self, ctx: &egui::Context) {
        self.copy_selection(ctx);
        self.delete_selected();
        self.status_message = "已剪切选区到剪贴板。".to_string();
    }

    pub fn paste_clipboard(&mut self) {
        if let Some(sub) = self.clipboard_subgraph.clone() {
            self.push_undo();
            let tab = self.current_tab_mut();
            let offset = [35.0, 35.0];
            let (new_atoms, new_bonds) = tab.molecule.merge_subgraph(&sub, offset);
            tab.canvas_state.clear_selection();
            for a in new_atoms {
                tab.canvas_state.selected_atoms.insert(a);
            }
            for b in new_bonds {
                tab.canvas_state.selected_bonds.insert(b);
            }
            self.status_message = "已粘贴化学结构 (附带智能防重叠偏移)。".to_string();
        }
    }

    pub fn flip_selected_horizontal(&mut self) {
        let atom_ids = self.get_selected_atom_ids();
        if atom_ids.is_empty() {
            return;
        }
        self.push_undo();
        let tab = self.current_tab_mut();
        if let Some(center) = tab.molecule.centroid(&atom_ids) {
            tab.molecule.flip_atoms_horizontal(&atom_ids, center[0]);
            self.status_message = "已水平镜像翻转选区".to_string();
        }
    }

    pub fn flip_selected_vertical(&mut self) {
        let atom_ids = self.get_selected_atom_ids();
        if atom_ids.is_empty() {
            return;
        }
        self.push_undo();
        let tab = self.current_tab_mut();
        if let Some(center) = tab.molecule.centroid(&atom_ids) {
            tab.molecule.flip_atoms_vertical(&atom_ids, center[1]);
            self.status_message = "已垂直镜像翻转选区".to_string();
        }
    }

    pub fn delete_selected(&mut self) {
        if !self.current_tab().canvas_state.has_selection() {
            return;
        }
        self.push_undo();
        let tab = self.current_tab_mut();
        let atom_ids: Vec<usize> = tab.canvas_state.selected_atoms.iter().copied().collect();
        let bond_ids: Vec<usize> = tab.canvas_state.selected_bonds.iter().copied().collect();
        tab.molecule.delete_selected(&atom_ids, &bond_ids);
        tab.canvas_state.clear_selection();
        self.status_message = "已删除选中元素".to_string();
    }

    pub fn load_preset_ethanol(&mut self) {
        self.push_undo();
        let tab = self.current_tab_mut();
        tab.molecule.clear();
        tab.canvas_state.clear_selection();
        let c1 = tab.molecule.add_atom(Element::C, [260.0, 300.0]);
        let c2 = tab.molecule.add_atom(Element::C, [305.0, 325.0]);
        let o3 = tab.molecule.add_atom(Element::O, [350.0, 300.0]);
        tab.molecule.add_bond(c1, c2, BondType::Single);
        tab.molecule.add_bond(c2, o3, BondType::Single);
        self.status_message = "已加载预设: 乙醇 Ethanol (C2H5OH)".to_string();
    }

    pub fn load_preset_benzene(&mut self) {
        self.push_undo();
        let tab = self.current_tab_mut();
        tab.molecule.clear();
        tab.canvas_state.clear_selection();
        tab.molecule.add_ring([320.0, 300.0], 6, true, 42.0);
        self.status_message = "已加载预设: 苯环 Benzene (C6H6)".to_string();
    }

    pub fn load_preset_aspirin(&mut self) {
        self.push_undo();
        let tab = self.current_tab_mut();
        tab.molecule.clear();
        tab.canvas_state.clear_selection();
        let ring = tab.molecule.add_ring([300.0, 300.0], 6, true, 40.0);
        let c_acid = tab.molecule.add_atom(Element::C, [300.0, 220.0]);
        let o_double = tab.molecule.add_atom(Element::O, [260.0, 195.0]);
        let o_single = tab.molecule.add_atom(Element::O, [340.0, 195.0]);
        tab.molecule.add_bond(ring[0], c_acid, BondType::Single);
        tab.molecule.add_bond(c_acid, o_double, BondType::Double);
        tab.molecule.add_bond(c_acid, o_single, BondType::Single);

        let o_ester = tab.molecule.add_atom(Element::O, [370.0, 260.0]);
        let c_ester = tab.molecule.add_atom(Element::C, [410.0, 280.0]);
        let o_ester_d = tab.molecule.add_atom(Element::O, [410.0, 330.0]);
        let c_methyl = tab.molecule.add_atom(Element::C, [455.0, 255.0]);
        tab.molecule.add_bond(ring[1], o_ester, BondType::Single);
        tab.molecule.add_bond(o_ester, c_ester, BondType::Single);
        tab.molecule.add_bond(c_ester, o_ester_d, BondType::Double);
        tab.molecule.add_bond(c_ester, c_methyl, BondType::Single);

        self.status_message = "已加载预设: 阿司匹林 Aspirin (Acetylsalicylic acid)".to_string();
    }

    pub fn handle_shortcuts(&mut self, ctx: &egui::Context) {
        if ctx.input(|i| i.modifiers.command || i.modifiers.ctrl) {
            if ctx.input(|i| i.key_pressed(egui::Key::Z)) {
                if ctx.input(|i| i.modifiers.shift) {
                    self.redo();
                } else {
                    self.undo();
                }
            } else if ctx.input(|i| i.key_pressed(egui::Key::Y)) {
                self.redo();
            } else if ctx.input(|i| i.key_pressed(egui::Key::C)) {
                self.copy_selection(ctx);
            } else if ctx.input(|i| i.key_pressed(egui::Key::X)) {
                self.cut_selection(ctx);
            } else if ctx.input(|i| i.key_pressed(egui::Key::V)) {
                self.paste_clipboard();
            } else if ctx.input(|i| i.key_pressed(egui::Key::T) || i.key_pressed(egui::Key::N)) {
                self.new_tab(None);
            } else if ctx.input(|i| i.key_pressed(egui::Key::O)) {
                self.file_import_dialog = true;
                self.file_import_error = None;
            } else if ctx.input(|i| i.key_pressed(egui::Key::S)) {
                if ctx.input(|i| i.modifiers.shift) {
                    self.save_as_dialog_state.open = true;
                } else {
                    self.save_current_file();
                }
            } else if ctx.input(|i| i.key_pressed(egui::Key::P)) {
                self.print_dialog_state.open = true;
            } else if ctx.input(|i| i.key_pressed(egui::Key::F)) {
                self.find_dialog_state.open = true;
            } else if ctx.input(|i| i.key_pressed(egui::Key::W)) {
                self.close_tab(self.active_tab_index);
            } else if ctx.input(|i| i.key_pressed(egui::Key::A)) {
                let tab = self.current_tab_mut();
                let mol = tab.molecule.clone();
                tab.canvas_state.select_all(&mol);
                self.status_message = "已全选所有原子与化学键 (Ctrl+A)".to_string();
            } else if ctx.input(|i| i.key_pressed(egui::Key::Num0)) {
                let tab = self.current_tab_mut();
                tab.canvas_state.fit_to_view(&tab.molecule, ctx.content_rect());
                self.status_message = "已居中对齐至分子最佳视图 (Ctrl+0)".to_string();
            } else if ctx.input(|i| i.key_pressed(egui::Key::Equals)) {
                self.current_tab_mut().canvas_state.zoom_at(1.18, ctx.content_rect().center(), ctx.content_rect());
            } else if ctx.input(|i| i.key_pressed(egui::Key::Minus)) {
                self.current_tab_mut().canvas_state.zoom_at(0.85, ctx.content_rect().center(), ctx.content_rect());
            } else if ctx.input(|i| i.key_pressed(egui::Key::Num1)) {
                let tab = self.current_tab_mut();
                tab.canvas_state.zoom_at(1.0 / tab.canvas_state.zoom, ctx.content_rect().center(), ctx.content_rect());
            } else if ctx.input(|i| i.key_pressed(egui::Key::B)) {
                self.inspector_visible = !self.inspector_visible;
                self.status_message = if self.inspector_visible {
                    "已显示属性检查器".to_string()
                } else {
                    "已隐藏属性检查器 (Ctrl+B 可重新打开)".to_string()
                };
            }
        }
        if ctx.input(|i| i.key_pressed(egui::Key::F3)) {
            let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
            crate::gui::dialogs::execute_find_next(&mut self.find_dialog_state, &mut self.tabs[active]);
        }
        if ctx.input(|i| i.key_pressed(egui::Key::F) && !i.modifiers.command && !i.modifiers.ctrl) && !ctx.egui_wants_keyboard_input() {
            let tab = self.current_tab_mut();
            tab.canvas_state.fit_to_view(&tab.molecule, ctx.content_rect());
            self.status_message = "已居中对齐至分子最佳视图 (快捷键 F)".to_string();
        }
        if ctx.input(|i| i.key_pressed(egui::Key::Delete) || i.key_pressed(egui::Key::Backspace)) {
            self.delete_selected();
        }
    }

    pub fn render_inspector_wrapper(&mut self, ui: &mut egui::Ui, lang: Language) {
        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
        let mut act_rot_cw = false;
        let mut act_rot_ccw = false;
        let mut act_flip_h = false;
        let mut act_flip_v = false;
        let mut act_delete = false;
        let mut act_load_ethanol = false;
        let mut act_load_benzene = false;
        let mut act_load_aspirin = false;

        let actions = InspectorActions {
            on_rotate_cw: Box::new(|| act_rot_cw = true),
            on_rotate_ccw: Box::new(|| act_rot_ccw = true),
            on_flip_h: Box::new(|| act_flip_h = true),
            on_flip_v: Box::new(|| act_flip_v = true),
            on_delete: Box::new(|| act_delete = true),
            on_load_ethanol: Box::new(|| act_load_ethanol = true),
            on_load_benzene: Box::new(|| act_load_benzene = true),
            on_load_aspirin: Box::new(|| act_load_aspirin = true),
        };

        let data = InspectorData {
            view_mode_3d: self.view_mode_3d,
            formula: &self.cached_formula,
            mw: self.cached_mw,
            smiles: &self.cached_smiles,
            status_message: &mut self.status_message,
        };

        render_inspector_content(
            ui,
            lang,
            &self.tabs[active],
            &mut self.view_3d_state,
            data,
            actions,
        );

        if act_rot_cw { self.rotate_selected(std::f32::consts::FRAC_PI_2); }
        if act_rot_ccw { self.rotate_selected(-std::f32::consts::FRAC_PI_2); }
        if act_flip_h { self.flip_selected_horizontal(); }
        if act_flip_v { self.flip_selected_vertical(); }
        if act_delete { self.delete_selected(); }
        if act_load_ethanol { self.load_preset_ethanol(); }
        if act_load_benzene { self.load_preset_benzene(); }
        if act_load_aspirin { self.load_preset_aspirin(); }
    }

    pub fn render_workspace(&mut self, ui: &mut egui::Ui, ctx: &egui::Context) {
        // Multi-Tab Header Bar
        let dragged_info = self.dragged_tab_source.as_ref().map(|(idx, m)| (*idx, m));
        let tab_resp = render_tab_bar(ui, &self.tabs, self.active_tab_index, dragged_info);

        if let Some(idx) = tab_resp.switch_to_tab {
            self.active_tab_index = idx;
            self.mark_properties_dirty();
        }
        if let Some(idx) = tab_resp.close_tab {
            self.close_tab(idx);
        }
        if tab_resp.add_tab {
            self.new_tab(None);
        }
        if let Some((idx, new_title)) = tab_resp.rename_tab {
            if idx < self.tabs.len() {
                self.tabs[idx].title = new_title;
                self.status_message = format!("已重命名画布标签页为: {}", self.tabs[idx].title);
            }
        }
        if let Some(idx) = tab_resp.duplicate_tab {
            if idx < self.tabs.len() {
                let id = self.next_tab_id;
                self.next_tab_id += 1;
                let title = format!("{} (副本)", self.tabs[idx].title);
                let mol = self.tabs[idx].molecule.clone();
                let new_tab = CanvasTab::with_molecule(id, title, mol);
                self.tabs.push(new_tab);
                self.active_tab_index = self.tabs.len() - 1;
                self.mark_properties_dirty();
                self.status_message = format!("已复制画布至新标签页: {}", self.current_tab().title);
            }
        }
        if let Some(idx) = tab_resp.save_tab {
            self.active_tab_index = idx;
            self.save_current_file();
        }
        if let Some(idx) = tab_resp.close_others {
            if idx < self.tabs.len() {
                let kept = self.tabs.remove(idx);
                self.tabs = vec![kept];
                self.active_tab_index = 0;
                self.mark_properties_dirty();
                self.status_message = "已关闭其他所有画布标签页。".to_string();
            }
        }
        if let Some(idx) = tab_resp.close_to_right {
            if idx + 1 < self.tabs.len() {
                self.tabs.truncate(idx + 1);
                if self.active_tab_index >= self.tabs.len() {
                    self.active_tab_index = self.tabs.len() - 1;
                }
                self.mark_properties_dirty();
                self.status_message = "已关闭右侧所有画布标签页。".to_string();
            }
        }

        // Viewport: 3D Model vs 2D Sketch
        if self.view_mode_3d {
            let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
            let mol = &self.tabs[active].molecule;
            render_3d_viewer(ui, mol, &mut self.view_3d_state);
        } else {
            let mut changed = false;
            let active_idx = self.active_tab_index.min(self.tabs.len().saturating_sub(1));

            // Cross-tab drag initiation check
            if self.tabs[active_idx].canvas_state.is_dragging_selection && self.dragged_tab_source.is_none() {
                let atom_ids: Vec<usize> = self.tabs[active_idx].canvas_state.selected_atoms.iter().copied().collect();
                let bond_ids: Vec<usize> = self.tabs[active_idx].canvas_state.selected_bonds.iter().copied().collect();
                if !atom_ids.is_empty() {
                    let sub = self.tabs[active_idx].molecule.extract_subgraph(&atom_ids, &bond_ids);
                    self.dragged_tab_source = Some((active_idx, sub));
                }
            }

            // Render Canvas with isolated mutable borrow
            let canvas_resp = {
                let current_tool = self.current_tool;
                let chemical_style = self.chemical_style.clone();
                let tab = &mut self.tabs[active_idx];
                let history = &mut tab.history;
                let is_dirty = &mut tab.is_dirty;
                let mut on_edit = |delta: crate::gui::history::DeltaEdit| {
                    history.push_delta(delta);
                    *is_dirty = true;
                    changed = true;
                };

                render_canvas(
                    ui,
                    &mut tab.molecule,
                    &mut tab.canvas_state,
                    current_tool,
                    &chemical_style,
                    &mut on_edit,
                )
            };

            // Canvas Right-Click Context Actions
            if let Some(act) = canvas_resp.context_action {
                match act {
                    crate::gui::canvas::CanvasContextAction::Cut => self.cut_selection(ctx),
                    crate::gui::canvas::CanvasContextAction::Copy => self.copy_selection(ctx),
                    crate::gui::canvas::CanvasContextAction::CopyAsSmiles => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let t = &self.tabs[active];
                        let a_ids: Vec<usize> = t.canvas_state.selected_atoms.iter().copied().collect();
                        let b_ids: Vec<usize> = t.canvas_state.selected_bonds.iter().copied().collect();
                        let _ = crate::gui::actions::copy_as_format(&t.molecule, &a_ids, &b_ids, crate::gui::actions::CopyAsFormat::Smiles, ctx, self.chemical_style());
                    }
                    crate::gui::canvas::CanvasContextAction::CopyAsCdxml => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let t = &self.tabs[active];
                        let a_ids: Vec<usize> = t.canvas_state.selected_atoms.iter().copied().collect();
                        let b_ids: Vec<usize> = t.canvas_state.selected_bonds.iter().copied().collect();
                        let _ = crate::gui::actions::copy_as_format(&t.molecule, &a_ids, &b_ids, crate::gui::actions::CopyAsFormat::CdxmlText, ctx, self.chemical_style());
                    }
                    crate::gui::canvas::CanvasContextAction::CopyAsMdl => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let t = &self.tabs[active];
                        let a_ids: Vec<usize> = t.canvas_state.selected_atoms.iter().copied().collect();
                        let b_ids: Vec<usize> = t.canvas_state.selected_bonds.iter().copied().collect();
                        let _ = crate::gui::actions::copy_as_format(&t.molecule, &a_ids, &b_ids, crate::gui::actions::CopyAsFormat::MdlMolfile, ctx, self.chemical_style());
                    }
                    crate::gui::canvas::CanvasContextAction::CopyAsSvg => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let t = &self.tabs[active];
                        let a_ids: Vec<usize> = t.canvas_state.selected_atoms.iter().copied().collect();
                        let b_ids: Vec<usize> = t.canvas_state.selected_bonds.iter().copied().collect();
                        let _ = crate::gui::actions::copy_as_format(&t.molecule, &a_ids, &b_ids, crate::gui::actions::CopyAsFormat::Svg, ctx, self.chemical_style());
                    }
                    crate::gui::canvas::CanvasContextAction::Paste => self.paste_clipboard(),
                    crate::gui::canvas::CanvasContextAction::PasteSpecialCdxml => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let _ = crate::gui::actions::paste_special_format(&mut self.tabs[active], crate::gui::actions::PasteSpecialFormat::CdxmlText, ctx, [250.0, 250.0]);
                    }
                    crate::gui::canvas::CanvasContextAction::PasteSpecialMdl => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let _ = crate::gui::actions::paste_special_format(&mut self.tabs[active], crate::gui::actions::PasteSpecialFormat::MdlMolfile, ctx, [250.0, 250.0]);
                    }
                    crate::gui::canvas::CanvasContextAction::PasteSpecialSmiles => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let _ = crate::gui::actions::paste_special_format(&mut self.tabs[active], crate::gui::actions::PasteSpecialFormat::Smiles, ctx, [250.0, 250.0]);
                    }
                    crate::gui::canvas::CanvasContextAction::Delete => self.delete_selected(),
                    crate::gui::canvas::CanvasContextAction::SelectAll => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let mol = self.tabs[active].molecule.clone();
                        self.tabs[active].canvas_state.select_all(&mol);
                    }
                    crate::gui::canvas::CanvasContextAction::ZoomToFit => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let t = &mut self.tabs[active];
                        t.canvas_state.fit_to_view(&t.molecule, canvas_resp.response.rect);
                    }
                    crate::gui::canvas::CanvasContextAction::RotateClockwise => self.rotate_selected(std::f32::consts::FRAC_PI_2),
                    crate::gui::canvas::CanvasContextAction::RotateCounterClockwise => self.rotate_selected(-std::f32::consts::FRAC_PI_2),
                    crate::gui::canvas::CanvasContextAction::FlipHorizontal => self.flip_selected_horizontal(),
                    crate::gui::canvas::CanvasContextAction::FlipVertical => self.flip_selected_vertical(),
                    crate::gui::canvas::CanvasContextAction::CleanUp2D => {
                        let bond_len = self.chemical_style.bond_length;
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let t = &mut self.tabs[active];
                        t.push_undo();
                        crate::features::clean_up_structure(&mut t.molecule, bond_len, 80);
                        t.canvas_state.invalidate_cache();
                        self.mark_properties_dirty();
                    }
                    crate::gui::canvas::CanvasContextAction::InsertBenzene => self.load_preset_benzene(),
                    crate::gui::canvas::CanvasContextAction::InsertEthanol => self.load_preset_ethanol(),
                    crate::gui::canvas::CanvasContextAction::InsertAspirin => self.load_preset_aspirin(),
                    crate::gui::canvas::CanvasContextAction::ViewProperties => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let rep = crate::features::analyze_structure(&self.tabs[active].molecule);
                        self.current_property_report = Some(rep);
                        self.property_report_dialog = true;
                    }
                    crate::gui::canvas::CanvasContextAction::ClearCanvas => {
                        let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                        let t = &mut self.tabs[active];
                        t.push_undo();
                        t.molecule.clear();
                        t.canvas_state.clear_selection();
                        self.mark_properties_dirty();
                    }
                }
            }

            // Cross-tab drop handling
            if let Some((src_idx, dragged_mol)) = self.dragged_tab_source.clone() {
                if src_idx != active_idx && ui.input(|i| i.pointer.any_released()) {
                    let pointer_pos = canvas_resp.response.hover_pos().unwrap_or_else(|| canvas_resp.response.rect.center());
                    let tab = &mut self.tabs[active_idx];
                    let world_p = tab.canvas_state.screen_to_world(pointer_pos, canvas_resp.response.rect);

                    tab.push_undo();
                    let centroid = dragged_mol.centroid(&[]).unwrap_or([0.0, 0.0]);
                    let offset = [world_p.x - centroid[0], world_p.y - centroid[1]];
                    let (new_atoms, new_bonds) = tab.molecule.merge_subgraph(&dragged_mol, offset);

                    tab.canvas_state.clear_selection();
                    for a in new_atoms {
                        tab.canvas_state.selected_atoms.insert(a);
                    }
                    for b in new_bonds {
                        tab.canvas_state.selected_bonds.insert(b);
                    }

                    self.dragged_tab_source = None;
                    changed = true;
                    self.status_message = "已完成跨画布拖拽放置分子图元。".to_string();
                }
            }

            if ui.input(|i| i.pointer.any_released()) && self.dragged_tab_source.is_some() {
                self.dragged_tab_source = None;
            }

            if changed {
                self.mark_properties_dirty();
            }
        }
    }
}

impl eframe::App for ChemDrawApp {
    fn ui(&mut self, ui: &mut egui::Ui, _frame: &mut eframe::Frame) {
        self.update_cached_properties_if_needed();
        let ctx = ui.ctx().clone();
        let lang = self.language;
        let colors = self.theme.colors;

        // 1. Keyboard Shortcuts
        self.handle_shortcuts(&ctx);

        // 2. Top Menu Bar (Styled with dark theme surface)
        egui::Panel::top("top_panel")
            .frame(egui::Frame::new().fill(colors.bg_sidebar).stroke(egui::Stroke::new(1.0, colors.border_subtle)))
            .show(ui, |ui| {
                crate::gui::menus::render_menu_bar(self, ui, &ctx);
            });

        // 3. Bottom Status Bar (VS Code signature bottom bar)
        egui::Panel::bottom("status_panel")
            .frame(egui::Frame::new().fill(colors.bg_status_bar))
            .show(ui, |ui| {
                let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                let tab = &self.tabs[active];
                let valence_errs = self.cached_valence_warnings;

                ui.horizontal(|ui| {
                    // Left: Problems toggle, NMR toggle, Properties toggle, Status message
                    let prob_btn_text = if valence_errs > 0 {
                        format!("⚠ {} 处价态警告", valence_errs)
                    } else {
                        "✓ 结构合法".to_string()
                    };
                    let prob_btn = egui::Button::new(RichText::new(prob_btn_text).small().strong()).frame(false);
                    if ui.add(prob_btn).on_hover_text("切换底部化学校验面板 (Problems Panel)").clicked() {
                        self.docking_layout.bottom_panel_visible = !self.docking_layout.bottom_panel_visible;
                        self.docking_layout.active_bottom_tab = crate::gui::layout::BottomPanelTab::ValenceProblems;
                    }

                    ui.separator();

                    let nmr_btn = egui::Button::new(RichText::new("📈 NMR 波谱").small()).frame(false);
                    if ui.add(nmr_btn).on_hover_text("展开底部核磁共振波谱抽屉").clicked() {
                        self.docking_layout.bottom_panel_visible = true;
                        self.docking_layout.active_bottom_tab = crate::gui::layout::BottomPanelTab::SpectroscopyNmr;
                    }

                    let prop_btn = egui::Button::new(RichText::new("🔬 理化性质").small()).frame(false);
                    if ui.add(prop_btn).on_hover_text("展开底部理化性质分析抽屉").clicked() {
                        self.docking_layout.bottom_panel_visible = true;
                        self.docking_layout.active_bottom_tab = crate::gui::layout::BottomPanelTab::PropertiesAnalysis;
                    }

                    ui.separator();
                    ui.label(RichText::new(&self.status_message).small().color(colors.text_on_accent));

                    // Right: Molecule stats, zoom, snap, theme toggle
                    ui.with_layout(egui::Layout::right_to_left(egui::Align::Center), |ui| {
                        // Theme toggle button
                        let theme_icon = match self.theme.mode {
                            crate::gui::theme::ThemeMode::DarkModern => "🌙 深色",
                            crate::gui::theme::ThemeMode::LightModern => "☀ 浅色",
                        };
                        if ui.button(RichText::new(theme_icon).small()).on_hover_text("切换软件色彩主题 (Dark / Light Modern)").clicked() {
                            let next_mode = match self.theme.mode {
                                crate::gui::theme::ThemeMode::DarkModern => crate::gui::theme::ThemeMode::LightModern,
                                crate::gui::theme::ThemeMode::LightModern => crate::gui::theme::ThemeMode::DarkModern,
                            };
                            self.theme.set_mode(next_mode);
                        }

                        ui.separator();
                        ui.label(RichText::new(format!("缩放: {:.0}%", tab.canvas_state.zoom * 100.0)).small());
                        ui.separator();
                        ui.label(RichText::new(format!("原子: {} | 键: {}", tab.molecule.atoms.len(), tab.molecule.bonds.len())).small());
                        if !self.cached_formula.is_empty() {
                            ui.separator();
                            ui.label(RichText::new(&self.cached_formula).small().strong());
                        }
                    });
                });
            });

        // 4. Activity Bar (Leftmost 48px vertical icon strip)
        egui::Panel::left("activity_bar")
            .frame(egui::Frame::new().fill(colors.bg_activity_bar).stroke(egui::Stroke::new(1.0, colors.border_subtle)))
            .exact_size(48.0)
            .show(ui, |ui| {
                crate::gui::layout::render_activity_bar(ui, &mut self.docking_layout, &colors, &mut self.preferences_state.open);
            });

        // 5. Primary Side Bar (Collapsible / Resizable)
        if self.docking_layout.sidebar_visible && self.docking_layout.active_activity_tab.is_some() {
            egui::Panel::left("primary_sidebar")
                .frame(egui::Frame::new().fill(colors.bg_sidebar).stroke(egui::Stroke::new(1.0, colors.border_subtle)))
                .resizable(true)
                .min_size(180.0)
                .max_size(460.0)
                .default_size(self.docking_layout.sidebar_width)
                .show(ui, |ui| {
                    let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                    let tabs_summary: Vec<(usize, &str, bool)> = self
                        .tabs
                        .iter()
                        .enumerate()
                        .map(|(i, t)| (i, t.title.as_str(), t.is_dirty))
                        .collect();

                    let atom_cnt = self.tabs[active].molecule.atoms.len();
                    let bond_cnt = self.tabs[active].molecule.bonds.len();
                    let active_elem = self.tabs[active].canvas_state.active_element;

                    let mut selected_tool = None;
                    let mut switch_tab = None;
                    let mut create_tab = false;

                    crate::gui::layout::render_sidebar_content(
                        ui,
                        &mut self.docking_layout,
                        &colors,
                        lang,
                        self.current_tool,
                        active_elem,
                        &tabs_summary,
                        active,
                        atom_cnt,
                        bond_cnt,
                        &mut |t| selected_tool = Some(t),
                        &mut |idx| switch_tab = Some(idx),
                        &mut || create_tab = true,
                    );

                    if let Some(tool) = selected_tool {
                        self.current_tool = tool;
                        self.status_message = format!("当前工具: {}", tool.name(lang));
                    }
                    if let Some(idx) = switch_tab {
                        self.active_tab_index = idx;
                        self.mark_properties_dirty();
                    }
                    if create_tab {
                        self.new_tab(None);
                    }
                });
        }

        // 6. Secondary Side Bar (Right Inspector)
        if self.docking_layout.right_bar_visible && self.docking_layout.right_bar_docked {
            egui::Panel::right("secondary_sidebar")
                .frame(egui::Frame::new().fill(colors.bg_sidebar).stroke(egui::Stroke::new(1.0, colors.border_subtle)))
                .resizable(true)
                .min_size(200.0)
                .max_size(420.0)
                .default_size(self.docking_layout.right_bar_width)
                .show(ui, |ui| {
                    crate::gui::theme::StyleWidgets::panel_header(
                        ui,
                        &colors,
                        "📊",
                        lang.panel_info_title(),
                        self.docking_layout.right_bar_docked,
                        || {
                            self.docking_layout.right_bar_docked = false;
                        },
                        Some(|| {
                            self.docking_layout.right_bar_visible = false;
                        }),
                    );
                    ui.separator();
                    egui::ScrollArea::vertical().show(ui, |ui| {
                        self.render_inspector_wrapper(ui, lang);
                    });
                });
        }

        // 7. Bottom Drawer Panel (Problems, NMR, Properties, Output/Delta Log)
        if self.docking_layout.bottom_panel_visible {
            egui::Panel::bottom("bottom_drawer")
                .frame(egui::Frame::new().fill(colors.bg_bottom_panel).stroke(egui::Stroke::new(1.0, colors.border_subtle)))
                .resizable(true)
                .min_size(120.0)
                .max_size(480.0)
                .default_size(self.docking_layout.bottom_panel_height)
                .show(ui, |ui| {
                    let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                    let mol = &self.tabs[active].molecule;
                    let undo_cnt = self.tabs[active].history.undo_count();
                    let redo_cnt = self.tabs[active].history.redo_count();
                    let mem_kb = self.tabs[active].history.current_memory_kb();

                    let mut select_atom_id = None;
                    crate::gui::layout::render_bottom_panel(
                        ui,
                        &mut self.docking_layout,
                        &colors,
                        mol,
                        &self.current_property_report,
                        undo_cnt,
                        redo_cnt,
                        mem_kb,
                        &mut |id| select_atom_id = Some(id),
                    );

                    if let Some(id) = select_atom_id {
                        self.tabs[active].canvas_state.clear_selection();
                        self.tabs[active].canvas_state.selected_atoms.insert(id);
                        self.tabs[active].canvas_state.invalidate_cache();
                    }
                });
        }

        // 8. Central Workspace (Multi-Tab + Infinite Canvas / 3D Model)
        egui::CentralPanel::default()
            .frame(egui::Frame::new().fill(colors.bg_editor_canvas))
            .show(ui, |ui| {
                self.render_workspace(ui, &ctx);
            });

        // 9. Floating Windows (Detached / Drag-and-Drop Floating Modules)
        if self.docking_layout.toolbar_dock_location == crate::gui::layout::DockLocation::Floating {
            egui::Window::new("🧪 绘图工具箱 (Tools)")
                .default_pos(self.docking_layout.toolbar_float_pos)
                .default_size([98.0, 480.0])
                .show(&ctx, |ui| {
                    ui.horizontal(|ui| {
                        if ui.button("⤡ 嵌入停靠至侧边栏").clicked() {
                            self.docking_layout.toolbar_dock_location = crate::gui::layout::DockLocation::SideBar;
                        }
                    });
                    ui.separator();
                    let active = self.active_tab_index.min(self.tabs.len().saturating_sub(1));
                    let resp = crate::gui::panels::render_toolbar_content(
                        ui,
                        lang,
                        self.current_tool,
                        self.tabs[active].canvas_state.active_element,
                    );
                    if let Some(tool) = resp.selected_tool {
                        self.current_tool = tool;
                        self.status_message = format!("当前工具: {}", tool.name(lang));
                    }
                    if let Some(elem) = resp.selected_element {
                        self.tabs[active].canvas_state.active_element = elem;
                        self.status_message = format!("当前元素: {}", elem.name());
                    }
                });
        }

        if !self.docking_layout.right_bar_docked {
            egui::Window::new(format!("📊 {}", lang.panel_info_title()))
                .default_pos(self.docking_layout.inspector_float_pos)
                .default_size([240.0, 420.0])
                .show(&ctx, |ui| {
                    ui.horizontal(|ui| {
                        if ui.button("⤡ 嵌入停靠至右侧栏").clicked() {
                            self.docking_layout.right_bar_docked = true;
                            self.docking_layout.right_bar_visible = true;
                        }
                    });
                    ui.separator();
                    self.render_inspector_wrapper(ui, lang);
                });
        }

        // 10. Modal Dialogs (Delegated to dialogs module)
        crate::gui::dialogs::render_all_dialogs(self, &ctx);
    }
}
