use crate::chem::molecule_to_smiles;
use crate::gui::app::ChemDrawApp;
use eframe::egui;

/// Renders the ChemDraw standard Structure (结构) menu
pub fn render_structure_menu(app: &mut ChemDrawApp, ui: &mut egui::Ui) {
    let lang = app.language;
    ui.menu_button(lang.menu_structure(), |ui| {
        if ui.button("✨ 结构力导向自动美化与重排 (Clean Up 2D, Ctrl+K)").clicked() {
            app.push_undo();
            let bond_len = app.chemical_style().bond_length;
            crate::features::clean_up_structure(&mut app.current_tab_mut().molecule, bond_len, 80);
            app.status_message = "已完成分子结构 2D 坐标美化与键长均分。".to_string();
            ui.close();
        }
        if ui.button("🔍 化学校验与价态检查 (Check Structure)").clicked() {
            let report = crate::features::analyze_structure(&app.current_tab().molecule);
            app.status_message = if report.valence_warnings.is_empty() {
                "化学校验通过：所有原子价态与电荷完全合法。".to_string()
            } else {
                format!("化学校验报警：发现 {} 处异常价态！", report.valence_warnings.len())
            };
            app.current_property_report = Some(report);
            app.property_report_dialog = true;
            ui.close();
        }
        if ui.button("📊 计算化学分子属性与元素分析 (Properties)").clicked() {
            app.current_property_report = Some(crate::features::analyze_structure(&app.current_tab().molecule));
            app.property_report_dialog = true;
            ui.close();
        }
        ui.separator();
        if ui.button(lang.struct_predict_1h_nmr()).clicked() {
            app.current_nmr_spectrum = Some(crate::features::predict_1h_nmr(&app.current_tab().molecule));
            app.nmr_dialog = true;
            app.nmr_type = "1H-NMR";
            ui.close();
        }
        if ui.button(lang.struct_predict_13c_nmr()).clicked() {
            app.current_nmr_spectrum = Some(crate::features::predict_13c_nmr(&app.current_tab().molecule));
            app.nmr_dialog = true;
            app.nmr_type = "13C-NMR";
            ui.close();
        }
        ui.separator();
        ui.menu_button("🏷️ 插入常用化学官能团印章 (Templates)", |ui| {
            let groups = [
                crate::features::FunctionalGroup::Phenyl,
                crate::features::FunctionalGroup::TertButyl,
                crate::features::FunctionalGroup::Carboxyl,
                crate::features::FunctionalGroup::Nitro,
                crate::features::FunctionalGroup::SulfonicAcid,
                crate::features::FunctionalGroup::Trifluoromethyl,
                crate::features::FunctionalGroup::Acetyl,
            ];
            for g in groups {
                if ui.button(g.name()).clicked() {
                    app.push_undo();
                    let center = [300.0, 300.0];
                    let bond_len = app.chemical_style().bond_length;
                    g.stamp(&mut app.current_tab_mut().molecule, center, bond_len);
                    app.status_message = format!("已在画布插入官能团: {}", g.name());
                    ui.close();
                }
            }
        });
        ui.separator();
        if ui.button(lang.struct_name_to_struct()).clicked() {
            app.smiles_import_dialog = true;
            ui.close();
        }
        if ui.button(lang.struct_struct_to_name()).clicked() {
            let smiles = molecule_to_smiles(&app.current_tab().molecule);
            app.status_message = format!("当前分子 SMILES: {}", smiles);
            ui.close();
        }
    });
}
