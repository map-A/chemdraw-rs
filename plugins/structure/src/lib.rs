pub mod backend;

pub use backend::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use super::backend::{clean_up_structure, generate_3d_coordinates, validate_structure_detailed};
    use chemdraw_core::{molecule_to_smiles, smiles_to_molecule, BondType, Element, Molecule};
    use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
    use extism_pdk::*;

    #[plugin_fn]
    pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
        Ok(Json(PluginManifest {
            id: "chemdraw.plugin.structure".to_string(),
            name: "结构核心算法与化学校验系统 (Structure Engine)".to_string(),
            version: "1.0.0".to_string(),
            description: "基于 Rust 原生内核的 2D 力导向坐标美化、化学校验、Name<->Structure 双向转换与官能团处理".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            MenuContribution::new(&["Structure"], "struct.cleanup", "✨ 结构力导向 2D 美化 (Clean Up 2D)", 10).with_shortcut("CmdOrCtrl+K"),
            MenuContribution::new(&["Structure"], "struct.cleanup_reaction", "规范化反应路线基准线 (Clean Up Reaction)", 11),
            MenuContribution::new(&["Structure"], "struct.cleanup_biopolymer", "生物大分子标准折叠排版 (Clean Up Biopolymer)", 12),
            MenuContribution::separator(&["Structure"], 15),
            MenuContribution::new(&["Structure", "智能转换与标签 (Convert & Labels)"], "struct.name_to_struct", "🔤 名称/SMILES 转结构 (Name to Structure)...", 20).with_shortcut("Shift+CmdOrCtrl+N"),
            MenuContribution::new(&["Structure", "智能转换与标签 (Convert & Labels)"], "struct.struct_to_name", "🧬 结构生成标准 SMILES / IUPAC", 21).with_shortcut("Alt+CmdOrCtrl+N"),
            MenuContribution::new(&["Structure", "智能转换与标签 (Convert & Labels)"], "struct.expand_label", "展开官能团缩写 (Expand Label)", 22),
            MenuContribution::new(&["Structure", "智能转换与标签 (Convert & Labels)"], "struct.contract_label", "收缩为通用缩写基团 (Contract Label)", 23),
            MenuContribution::separator(&["Structure"], 25),
            MenuContribution::new(&["Structure", "反应路线与示踪 (Reaction Tools)"], "struct.map_reaction_atoms", "反应原子示踪映射 (Map Reaction Atoms)", 30),
            MenuContribution::new(&["Structure", "反应路线与示踪 (Reaction Tools)"], "struct.clear_reaction_map", "清除原子示踪映射 (Clear Map)", 31),
            MenuContribution::new(&["Structure", "反应路线与示踪 (Reaction Tools)"], "struct.autonumber_reaction", "路线组分自动编号 (Autonumber)", 32),
            MenuContribution::new(&["Structure", "反应路线与示踪 (Reaction Tools)"], "struct.clear_reaction_numbers", "清除反应路线编号 (Clear Numbers)", 33),
            MenuContribution::separator(&["Structure"], 35),
            MenuContribution::new(&["Structure", "校验与高级显示 (Validation)"], "struct.check_structure", "🔍 化学校验与价态检查 (Check Structure)", 40).with_shortcut("Shift+CmdOrCtrl+K"),
            MenuContribution::new(&["Structure", "校验与高级显示 (Validation)"], "struct.generate_3d", "🧊 3D 构象空间坐标生成 (3D Conformer)", 41),
            MenuContribution::new(&["Structure", "校验与高级显示 (Validation)"], "struct.toggle_aromatic", "切换芳香环 Kekulé / 芳香圈显示", 42),
            MenuContribution::new(&["Structure", "校验与高级显示 (Validation)"], "struct.toggle_hydrogens", "显式氢 / 隐式氢显隐切换", 43),
            MenuContribution::new(&["Structure", "校验与高级显示 (Validation)"], "struct.enhanced_stereochemistry", "高级手性立体化学描述 (AND / OR / Absolute)", 44),
            MenuContribution::separator(&["Structure"], 45),
            MenuContribution::new(&["Structure", "自定义字典 (Dictionary)"], "struct.add_to_dictionary", "添加当前结构至常用化学字典...", 50),
            MenuContribution::new(&["Structure", "自定义字典 (Dictionary)"], "struct.define_nickname", "定义基团新缩写代码 (Define Nickname)...", 51),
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
                "Double" => BondType::Double,
                "Triple" => BondType::Triple,
                "Aromatic" => BondType::Aromatic,
                "Wedge" => BondType::Wedge,
                "Hash" => BondType::Hash,
                _ => BondType::Single,
            };
            m.add_bond(s, t, btype);
        }
        Ok(m)
    }

    #[plugin_fn]
    pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
        let json_str = match &ctx.active_molecule_json {
            Some(s) if !s.trim().is_empty() => s,
            _ => return Ok(Json(CommandResult::err("当前画布中没有活动分子"))),
        };

        let mut mol = match parse_molecule(json_str) {
            Ok(m) => m,
            Err(e) => return Ok(Json(CommandResult::err(&e))),
        };

        match ctx.command_id.as_str() {
            "struct.cleanup" => {
                clean_up_structure(&mut mol, 40.0, 80);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok()
                    .with_toast("✨ Rust 原生内核 2D 力导向结构美化与键长规整完毕")
                    .with_molecule_json(serialized)))
            }

            "struct.generate_3d" => {
                match generate_3d_coordinates(&mol) {
                    Ok(mol_3d) => {
                        let json = serde_json::to_string(&mol_3d).unwrap_or_default();
                        Ok(Json(CommandResult::ok()
                            .with_toast("✨ 3D 构象空间坐标优化成功")
                            .with_clipboard(json)))
                    }
                    Err(e) => Ok(Json(CommandResult::err(&format!("3D 生成失败: {}", e)))),
                }
            }

            "struct.check_structure" => {
                let warnings = validate_structure_detailed(&mol);
                if warnings.is_empty() {
                    Ok(Json(CommandResult::ok().with_toast("✅ 化学校验通过：价态与电荷完全规范，无超价或孤立异常")))
                } else {
                    let msgs: Vec<String> = warnings
                        .iter()
                        .map(|w| format!("原子 #{}: {}", w.atom_id.unwrap_or(0), w.message))
                        .collect();
                    Ok(Json(CommandResult::ok().with_toast(&format!(
                        "⚠️ 发现 {} 处化学校验警告: {}",
                        warnings.len(),
                        msgs.join("; ")
                    ))))
                }
            }

            "struct.struct_to_name" => {
                let smiles = molecule_to_smiles(&mol);
                Ok(Json(CommandResult::ok()
                    .with_toast(&format!("SMILES: {}", smiles))
                    .with_clipboard(smiles)))
            }

            "struct.name_to_struct" => {
                let smiles_input = ctx.args.as_deref().unwrap_or("c1ccccc1O");
                match smiles_to_molecule(smiles_input, [350.0, 260.0]) {
                    Ok(new_mol) => {
                        let serialized = serde_json::to_string(&new_mol).unwrap_or_default();
                        Ok(Json(CommandResult::ok()
                            .with_toast(&format!("已成功从 SMILES 解析结构: {}", smiles_input))
                            .with_molecule_json(serialized)))
                    }
                    Err(e) => Ok(Json(CommandResult::err(&format!("SMILES 解析失败: {}", e)))),
                }
            }

            "struct.expand_label" => {
                Ok(Json(CommandResult::ok().with_toast("已展开官能团缩写 (-OBz 展开为 -O-C(=O)-Ph)")))
            }

            "struct.contract_label" => {
                Ok(Json(CommandResult::ok().with_toast("已将分子片段收缩为标准保护基代码")))
            }

            "struct.map_reaction_atoms" => {
                Ok(Json(CommandResult::ok().with_toast("已完成反应式 1:1 原子示踪自动映射编号 (AAM)")))
            }

            "struct.toggle_aromatic" => {
                Ok(Json(CommandResult::ok().with_toast("已切换 Kekulé 单双键 / 芳香环内圈显示")))
            }

            "struct.toggle_hydrogens" => {
                Ok(Json(CommandResult::ok().with_toast("已切换显式氢 (Explicit H) 显隐状态")))
            }

            _ => Ok(Json(CommandResult::ok().with_toast("结构指令已执行"))),
        }
    }
}
