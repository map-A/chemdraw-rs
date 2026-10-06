use crate::gui::i18n::Language;
use crate::gui::tab::CanvasTab;
use crate::gui::view3d::View3DState;
use eframe::egui::{self, Color32, RichText};

pub struct InspectorActions<'a> {
    pub on_rotate_cw: Box<dyn FnMut() + 'a>,
    pub on_rotate_ccw: Box<dyn FnMut() + 'a>,
    pub on_flip_h: Box<dyn FnMut() + 'a>,
    pub on_flip_v: Box<dyn FnMut() + 'a>,
    pub on_delete: Box<dyn FnMut() + 'a>,
    pub on_load_ethanol: Box<dyn FnMut() + 'a>,
    pub on_load_benzene: Box<dyn FnMut() + 'a>,
    pub on_load_aspirin: Box<dyn FnMut() + 'a>,
}

pub struct InspectorData<'a> {
    pub view_mode_3d: bool,
    pub formula: &'a str,
    pub mw: f64,
    pub smiles: &'a str,
    pub status_message: &'a mut String,
}

/// Renders the ChemDraw properties and topological inspector panel
pub fn render_inspector_content(
    ui: &mut egui::Ui,
    lang: Language,
    tab: &CanvasTab,
    view_3d_state: &mut View3DState,
    data: InspectorData,
    mut actions: InspectorActions,
) {
    // 1. Multi-Selection Actions Card
    if tab.canvas_state.has_selection() {
        ui.group(|ui| {
            ui.label(RichText::new("选区几何变换 (Selection)").strong().color(Color32::from_rgb(0, 122, 255)));
            ui.label(format!(
                "{} 原子, {} 化学键",
                tab.canvas_state.selected_atoms.len(),
                tab.canvas_state.selected_bonds.len()
            ));
            ui.add_space(4.0);

            ui.horizontal(|ui| {
                if ui.button("🔄 顺旋90°").clicked() {
                    (actions.on_rotate_cw)();
                }
                if ui.button("🔄 逆旋90°").clicked() {
                    (actions.on_rotate_ccw)();
                }
            });

            ui.horizontal(|ui| {
                if ui.button("↔️ 水平镜像").clicked() {
                    (actions.on_flip_h)();
                }
                if ui.button("↕️ 垂直镜像").clicked() {
                    (actions.on_flip_v)();
                }
            });

            if ui.button("🗑️ 删除所选对象").clicked() {
                (actions.on_delete)();
            }
        });
        ui.add_space(6.0);
    }

    // 2. 3D View Controls Card
    if data.view_mode_3d {
        ui.group(|ui| {
            ui.label(RichText::new("Chem3D 视角控制器").strong().color(Color32::from_rgb(46, 204, 113)));
            ui.add_space(4.0);
            ui.checkbox(&mut view_3d_state.is_auto_rotating, "自转动态展示 (Spin)");
            if ui.button("重置摄像机视角 (Reset View)").clicked() {
                *view_3d_state = View3DState::default();
            }
            ui.label(format!("缩放倍率: {:.1}x", view_3d_state.zoom));
        });
        ui.add_space(6.0);
    }

    // 3. Chemical Basic Parameters Card
    ui.group(|ui| {
        ui.label(RichText::new("化学基础参数 (Properties)").strong());
        ui.add_space(4.0);

        ui.horizontal(|ui| {
            ui.label(RichText::new(lang.label_formula()).weak());
            ui.label(RichText::new(data.formula).strong());
        });

        ui.horizontal(|ui| {
            ui.label(RichText::new(lang.label_mw()).weak());
            ui.label(RichText::new(format!("{:.3} g/mol", data.mw)).strong());
        });

        ui.horizontal(|ui| {
            ui.label(RichText::new("SMILES:").weak());
            let smiles = data.smiles;
            let truncated = if smiles.len() > 14 {
                format!("{}…", &smiles[..13])
            } else if smiles.is_empty() {
                "-".to_string()
            } else {
                smiles.to_string()
            };
            if ui.button(RichText::new(truncated).monospace().size(11.0)).on_hover_text("点击复制完整 SMILES 编码").clicked() {
                ui.ctx().copy_text(smiles.to_string());
                *data.status_message = format!("已复制 SMILES 编码: {}", smiles);
            }
        });
    });

    ui.add_space(6.0);

    // 4. Graph Topology Statistics Card
    ui.group(|ui| {
        ui.label(RichText::new("图拓扑与统计 (Topology)").strong());
        ui.add_space(4.0);
        let mol = &tab.molecule;
        ui.label(format!("• 原子总数 (Atoms): {}", mol.atoms.len()));
        ui.label(format!("• 化学键数 (Bonds): {}", mol.bonds.len()));
        let rings = if mol.bonds.len() >= mol.atoms.len() && !mol.atoms.is_empty() {
            mol.bonds.len() - mol.atoms.len() + 1
        } else {
            0
        };
        ui.label(format!("• 环系统数 (Rings): {}", rings));
    });

    ui.add_space(6.0);

    // 5. Presets Card
    ui.group(|ui| {
        ui.label(RichText::new("标准分子预设 (Presets)").strong());
        ui.add_space(4.0);
        if ui.button("乙醇 Ethanol (C2H5OH)").clicked() {
            (actions.on_load_ethanol)();
        }
        if ui.button("苯环 Benzene (C6H6)").clicked() {
            (actions.on_load_benzene)();
        }
        if ui.button("阿司匹林 Aspirin").clicked() {
            (actions.on_load_aspirin)();
        }
    });
}
