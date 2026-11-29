pub mod backend;

pub use backend::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use super::backend::{analyze_structure, analyze_stoichiometry, predict_13c_nmr, predict_1h_nmr, StoichiometryReport};
    use chemdraw_bridge::{Element, Molecule};
    use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
    use extism_pdk::*;

    #[plugin_fn]
    pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
        Ok(Json(PluginManifest {
            id: "chemdraw.plugin.spectroscopy".to_string(),
            name: "核磁波谱与化学计量学系统 (Spectroscopy & Stoichiometry)".to_string(),
            version: "1.0.0".to_string(),
            description: "基于 Rust 原生化学内核的 1H/13C-NMR 核磁波谱预测、精确单同位素质量、元素分析与计量报表".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            MenuContribution::new(&["Spectroscopy"], "spec.predict_1h_nmr", "📈 预测 ¹H-NMR 核磁共振氢谱", 10),
            MenuContribution::new(&["Spectroscopy"], "spec.predict_13c_nmr", "📈 预测 ¹³C-NMR 核磁共振碳谱", 11),
            MenuContribution::separator(&["Spectroscopy"], 15),
            MenuContribution::new(&["Spectroscopy"], "spec.stoichiometry", "📊 化学计量分析视窗 (Stoichiometry)...", 20),
            MenuContribution::new(&["Spectroscopy"], "spec.properties", "🔬 物理化学特性全量报表 (Properties)...", 21),
            MenuContribution::new(&["Spectroscopy"], "spec.geometry_info", "📐 几何尺寸与坐标测量 (Info Window)...", 22),
            MenuContribution::separator(&["Spectroscopy"], 25),
            MenuContribution::new(&["Spectroscopy"], "spec.periodic_table", "⚛ 元素周期表浮动视窗 (Periodic Table)...", 30),
        ];
        Ok(Json(menus))
    }

    fn parse_molecule(json_str: &str) -> Result<Molecule, String> {
        if let Ok(m) = serde_json::from_str::<Molecule>(json_str) {
            return Ok(m);
        }
        let val: serde_json::Value = serde_json::from_str(json_str)
            .map_err(|e| format!("JSON 解析失败: {}", e))?;
        let atoms_arr = val.get("atoms").and_then(|a| a.as_array()).cloned().unwrap_or_default();
        let bonds_arr = val.get("bonds").and_then(|b| b.as_array()).cloned().unwrap_or_default();
        let mut m = Molecule::new();
        for a in atoms_arr {
            let sym = a.get("element").and_then(|v| v.as_str()).unwrap_or("C");
            let p = a.get("pos").and_then(|v| v.as_array());
            let (x, y) = if let Some(arr) = p {
                (
                    arr.get(0).and_then(|v| v.as_f64()).unwrap_or(0.0) as f32,
                    arr.get(1).and_then(|v| v.as_f64()).unwrap_or(0.0) as f32,
                )
            } else {
                (0.0, 0.0)
            };
            let elem = Element::from_symbol(sym).unwrap_or(Element::C);
            m.add_atom(elem, [x, y]);
        }
        for b in bonds_arr {
            let s = b.get("source").and_then(|v| v.as_u64()).unwrap_or(0) as usize;
            let t = b.get("target").and_then(|v| v.as_u64()).unwrap_or(0) as usize;
            let btype = match b.get("bond_type").and_then(|v| v.as_str()).unwrap_or("Single") {
                "Double" => chemdraw_bridge::BondType::Double,
                "Triple" => chemdraw_bridge::BondType::Triple,
                "Aromatic" => chemdraw_bridge::BondType::Aromatic,
                "Wedge" => chemdraw_bridge::BondType::Wedge,
                "Hash" => chemdraw_bridge::BondType::Hash,
                _ => chemdraw_bridge::BondType::Single,
            };
            m.add_bond(s, t, btype);
        }
        Ok(m)
    }

    #[plugin_fn]
    pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
        let json_str = match &ctx.active_molecule_json {
            Some(s) if !s.trim().is_empty() => s,
            _ => return Ok(Json(CommandResult::err("当前画布中无分子数据"))),
        };

        let mol = match parse_molecule(json_str) {
            Ok(m) => m,
            Err(e) => return Ok(Json(CommandResult::err(&e))),
        };

        match ctx.command_id.as_str() {
            "spec.predict_1h_nmr" => {
                let res = predict_1h_nmr(&mol);
                let mut report = format!("【¹H-NMR 核磁共振氢谱预测报告 (CDCl3, {} MHz)】\n\n", res.frequency_mhz);
                report.push_str(&format!("概括说明: {}\n\n特征峰位明细:\n", res.summary));
                for p in &res.peaks {
                    report.push_str(&format!(" • δ {:.2} ppm ({}, 相对积分 {:.2}): {}\n", p.shift_ppm, p.splitting, p.intensity, p.assignment));
                }
                Ok(Json(CommandResult::ok()
                    .with_toast("✨ 已完成 ¹H-NMR 氢谱预测计算")
                    .with_modal_window("¹H-NMR 核磁共振谱图分析", &report)))
            }

            "spec.predict_13c_nmr" => {
                let res = predict_13c_nmr(&mol);
                let mut report = format!("【¹³C-NMR 核磁共振碳谱预测报告 (CDCl3, {} MHz)】\n\n", res.frequency_mhz);
                report.push_str(&format!("概括说明: {}\n\n碳化学位移列表:\n", res.summary));
                for p in &res.peaks {
                    report.push_str(&format!(" • δ {:.1} ppm: {}\n", p.shift_ppm, p.assignment));
                }
                Ok(Json(CommandResult::ok()
                    .with_toast("✨ 已完成 ¹³C-NMR 碳谱位移预测")
                    .with_modal_window("¹³C-NMR 碳谱分析报告", &report)))
            }

            "spec.properties" => {
                let report_data = analyze_structure(&mol);
                let mut report = format!(
                    "【物理化学特性全量报表 (Rust 原生内核)】\n\n\
                    • 化学分子式: {}\n\
                    • 分子量 (MW): {:.4} g/mol\n\
                    • 单同位素精确质量 (Exact Mass): {:.4} Da\n\
                    • 原子总数: {}\n\
                    • 化学键数: {}\n\n元素分析 (Elemental Analysis):\n",
                    report_data.formula,
                    report_data.molecular_weight,
                    report_data.exact_mass,
                    mol.atoms.len(),
                    mol.bonds.len()
                );
                for (elem, pct) in &report_data.elemental_analysis {
                    report.push_str(&format!(" • {}: {:.2}%\n", elem, pct));
                }
                Ok(Json(CommandResult::ok()
                    .with_toast("✨ 已生成理化属性全量报表")
                    .with_modal_window("分子理化特性报告 (Properties)", &report)))
            }

            "spec.stoichiometry" => {
                let report_data = analyze_stoichiometry(&mol, None, None).unwrap_or_else(|_| StoichiometryReport { components: vec![], limiting_reactant_id: None, theoretical_yield_mg: 0.0, theoretical_yield_mmol: 0.0, isolated_yield_percent: 0.0, atom_economy_percent: 0.0, is_balanced: false, reaction_equation_str: String::new() });
                let json = serde_json::to_string(&report_data).unwrap_or_default();
                Ok(Json(CommandResult::ok()
                    .with_toast("✨ 已生成化学计量学投料报表")
                    .with_clipboard(json)))
            }

            "spec.periodic_table" => {
                let pt = "【化学元素周期表交互视窗】\n\n\
                    H (1.008)  He (4.003)\n\
                    Li (6.94)  Be (9.01)  B (10.81)  C (12.01)  N (14.01)  O (16.00)  F (19.00)  Ne (20.18)\n\
                    Na (22.99) Mg (24.31) Al (26.98) Si (28.09) P (30.97)  S (32.06)  Cl (35.45) Ar (39.95)\n\
                    K (39.10)  Ca (40.08) Sc (44.96) Ti (47.87) V (50.94)  Cr (52.00) Mn (54.94) Fe (55.85)\n\
                    Cu (63.55) Zn (65.38) Ga (69.72) Ge (72.63) As (74.92) Se (78.97) Br (79.90) Kr (83.80)\n\n\
                    点击元素符号即可置入原子绘图光标。";
                Ok(Json(CommandResult::ok().with_modal_window("元素周期表 (Periodic Table)", pt)))
            }

            _ => Ok(Json(CommandResult::ok().with_toast("波谱与分析指令已执行"))),
        }
    }
}
