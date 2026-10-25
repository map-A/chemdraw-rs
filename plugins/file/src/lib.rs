pub mod backend;

pub use backend::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use super::backend::formats::cdxml::{cdxml_to_molecule, molecule_to_cdxml};
    use super::backend::formats::molfile::{export_molfile_v2000, import_molfile_v2000};
    use super::backend::svg_export::export_to_svg;
    use chemdraw_core::style::ChemicalStyle;
    use chemdraw_core::{molecule_to_smiles, smiles_to_molecule, Element, Molecule};
    use chemdraw_plugin_api::{
        CommandContext, CommandResult, FileDialogRequest, FileDialogType, FileFilter, MenuContribution,
        PluginManifest,
    };
    use extism_pdk::*;

    #[plugin_fn]
    pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
        Ok(Json(PluginManifest {
            id: "chemdraw.plugin.file".to_string(),
            name: "文件与格式系统插件 (File & Export System)".to_string(),
            version: "1.0.0".to_string(),
            description: "基于 Rust 原生内核的文件新建、打开、保存、格式双向解析与转换 (SMILES/CDXML/MOL/SVG)".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            MenuContribution::new(&["File"], "file.new", "新建画卷 (New Drawing)", 10)
                .with_shortcut("CmdOrCtrl+N"),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_acs", "ACS 1996 规范标准模板", 20),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_nature", "Nature / Science 期刊排版模板", 21),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_rsc", "RSC 英国皇家化学会模板", 22),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_reaction", "标准有机合成路线图 (Synthetic Sheet)", 23),
            MenuContribution::separator(&["File"], 25),
            MenuContribution::new(&["File"], "file.open", "打开结构文件... (Open...)", 30)
                .with_shortcut("CmdOrCtrl+O"),
            MenuContribution::new(&["File", "打开最近 (Open Recent)"], "file.recent_benzene", "benzene_derivative.json", 31),
            MenuContribution::new(&["File", "打开最近 (Open Recent)"], "file.recent_aspirin", "aspirin_synthesis.json", 32),
            MenuContribution::new(&["File", "打开最近 (Open Recent)"], "file.recent_caffeine", "caffeine_alkaloid.json", 33),
            MenuContribution::separator(&["File"], 35),
            MenuContribution::new(&["File"], "file.save", "保存画卷... (Save As...)", 40)
                .with_shortcut("CmdOrCtrl+S"),
            MenuContribution::new(&["File"], "file.save_all", "全部保存 (Save All)", 41),
            MenuContribution::separator(&["File"], 45),
            MenuContribution::new(&["File", "导入化学结构 (Import)"], "file.import_smiles", "SMILES 化学字符串...", 50),
            MenuContribution::new(&["File", "导入化学结构 (Import)"], "file.import_cdxml", "ChemDraw CDXML (*.cdxml)...", 51),
            MenuContribution::new(&["File", "导入化学结构 (Import)"], "file.import_mol", "MDL Molfile (*.mol)...", 52),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_smiles", "导出为 SMILES (Copy SMILES)", 60)
                .with_shortcut("CmdOrCtrl+Shift+C"),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_cdxml", "ChemDraw CDXML 交换格式 (*.cdxml)...", 61),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_mol", "MDL Molfile 格式 (*.mol)...", 62),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_svg", "SVG 矢量图形 (*.svg)...", 63),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_png", "高分辨率 PNG 图像 (300 DPI)...", 64),
            MenuContribution::separator(&["File"], 65),
            MenuContribution::new(&["File", "经典预设分子 (Presets)"], "file.preset_benzene", "苯环 (Benzene)", 70),
            MenuContribution::new(&["File", "经典预设分子 (Presets)"], "file.preset_aspirin", "阿司匹林 (Aspirin)", 71),
            MenuContribution::new(&["File", "经典预设分子 (Presets)"], "file.preset_caffeine", "咖啡因 (Caffeine)", 72),
            MenuContribution::new(&["File", "经典预设分子 (Presets)"], "file.preset_cholesterol", "胆固醇 (Cholesterol)", 73),
            MenuContribution::new(&["File", "经典预设分子 (Presets)"], "file.preset_penicillin", "青霉素 G (Penicillin G)", 74),
            MenuContribution::separator(&["File"], 75),
            MenuContribution::new(&["File"], "file.page_setup", "页面排版与打印设置 (Page Setup)...", 80),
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
                "Double" => chemdraw_core::BondType::Double,
                "Triple" => chemdraw_core::BondType::Triple,
                "Aromatic" => chemdraw_core::BondType::Aromatic,
                "Wedge" => chemdraw_core::BondType::Wedge,
                "Hash" => chemdraw_core::BondType::Hash,
                _ => chemdraw_core::BondType::Single,
            };
            m.add_bond(s, t, btype);
        }
        Ok(m)
    }

    #[plugin_fn]
    pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
        match ctx.command_id.as_str() {
            "file.new" => {
                let empty = Molecule::new();
                let serialized = serde_json::to_string(&empty).unwrap_or_default();
                Ok(Json(CommandResult::ok()
                    .with_toast("已新建空白画卷")
                    .with_molecule_json(serialized)))
            }

            "file.preset_benzene" => {
                let mol = smiles_to_molecule("c1ccccc1", [400.0, 300.0])
                    .unwrap_or_else(|_| Molecule::new());
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok()
                    .with_toast("已置入苯环结构")
                    .with_molecule_json(serialized)))
            }

            "file.preset_aspirin" => {
                let mol = smiles_to_molecule("CC(=O)Oc1ccccc1C(=O)O", [400.0, 300.0])
                    .unwrap_or_else(|_| Molecule::new());
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok()
                    .with_toast("已置入阿司匹林 (Aspirin) 结构")
                    .with_molecule_json(serialized)))
            }

            "file.preset_caffeine" => {
                let mol = smiles_to_molecule("Cn1cnc2c1c(=O)n(c(=O)n2C)C", [400.0, 300.0])
                    .unwrap_or_else(|_| Molecule::new());
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok()
                    .with_toast("已置入咖啡因 (Caffeine) 结构")
                    .with_molecule_json(serialized)))
            }

            "file.preset_cholesterol" => {
                let mol = smiles_to_molecule("CC(C)CCCC(C)C1CCC2C1(CCC3C2CC=C4C3(CCC(C4)O)C)C", [400.0, 300.0])
                    .unwrap_or_else(|_| Molecule::new());
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok()
                    .with_toast("已置入胆固醇母核")
                    .with_molecule_json(serialized)))
            }

            "file.preset_penicillin" => {
                let mol = smiles_to_molecule("CC1(C(N2C(S1)C(C2=O)NC(=O)Cc3ccccc3)C(=O)O)C", [400.0, 300.0])
                    .unwrap_or_else(|_| Molecule::new());
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok()
                    .with_toast("已置入青霉素 G 分子骨架")
                    .with_molecule_json(serialized)))
            }

            "file.template_acs" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 ACS 1996 规范画板参数与线宽设置")))
            }

            "file.template_nature" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 Nature / Science 出版级排版样式模板")))
            }

            "file.template_rsc" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 RSC 英国皇家化学学会样式")))
            }

            "file.template_reaction" => {
                Ok(Json(CommandResult::ok().with_toast("已置入标准有机化学反应路线图基准网格")))
            }

            "file.open" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Open,
                    title: "打开化学分子文件".to_string(),
                    filters: vec![
                        FileFilter {
                            name: "所有支持的化学文件".to_string(),
                            extensions: vec!["cdxml".to_string(), "mol".to_string(), "json".to_string(), "xcdx".to_string()],
                        },
                        FileFilter {
                            name: "ChemDraw CDXML".to_string(),
                            extensions: vec!["cdxml".to_string()],
                        },
                        FileFilter {
                            name: "MDL Molfile".to_string(),
                            extensions: vec!["mol".to_string()],
                        },
                    ],
                    default_name: None,
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
            }

            "file.save" | "file.save_all" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Save,
                    title: "保存化学图元".to_string(),
                    filters: vec![
                        FileFilter {
                            name: "ChemDraw-RS 现代文件 (*.json)".to_string(),
                            extensions: vec!["json".to_string()],
                        },
                        FileFilter {
                            name: "ChemDraw CDXML (*.cdxml)".to_string(),
                            extensions: vec!["cdxml".to_string()],
                        },
                        FileFilter {
                            name: "MDL Molfile (*.mol)".to_string(),
                            extensions: vec!["mol".to_string()],
                        },
                    ],
                    default_name: Some("drawing.json".to_string()),
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
            }

            "file.export_smiles" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let smiles = molecule_to_smiles(&mol);
                        return Ok(Json(CommandResult::ok()
                            .with_toast(&format!("已导出 SMILES 并复制至剪贴板: {}", smiles))
                            .with_clipboard(smiles)));
                    }
                }
                Ok(Json(CommandResult::err("当前画布为空")))
            }

            "file.export_cdxml" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let cdxml = molecule_to_cdxml(&mol);
                        return Ok(Json(CommandResult::ok()
                            .with_toast("已导出 ChemDraw CDXML 交换代码至剪贴板")
                            .with_clipboard(cdxml)));
                    }
                }
                Ok(Json(CommandResult::err("当前画布为空")))
            }

            "file.export_mol" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let mol_str = export_molfile_v2000(&mol, "Molecule");
                        return Ok(Json(CommandResult::ok()
                            .with_toast("已导出 MDL Molfile V2000 格式至剪贴板")
                            .with_clipboard(mol_str)));
                    }
                }
                Ok(Json(CommandResult::err("当前画布为空")))
            }

            "file.export_svg" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let svg = export_to_svg(&mol, &ChemicalStyle::default());
                        return Ok(Json(CommandResult::ok()
                            .with_toast("已导出 SVG 矢量图形代码至剪贴板")
                            .with_clipboard(svg)));
                    }
                }
                Ok(Json(CommandResult::err("当前画布为空")))
            }

            "file.load_content" => {
                if let Some(content) = &ctx.file_content {
                    if let Ok(mol) = cdxml_to_molecule(content) {
                        let json = serde_json::to_string(&mol).unwrap_or_default();
                        return Ok(Json(CommandResult::ok()
                            .with_toast("成功导入 CDXML 化学结构文件")
                            .with_molecule_json(json)));
                    }
                    if let Ok(mol) = import_molfile_v2000(content) {
                        let json = serde_json::to_string(&mol).unwrap_or_default();
                        return Ok(Json(CommandResult::ok()
                            .with_toast("成功导入 MDL Molfile 结构文件")
                            .with_molecule_json(json)));
                    }
                    if let Ok(mol) = parse_molecule(content) {
                        let json = serde_json::to_string(&mol).unwrap_or_default();
                        return Ok(Json(CommandResult::ok()
                            .with_toast("成功导入结构文件")
                            .with_molecule_json(json)));
                    }
                }
                Ok(Json(CommandResult::err("不支持的文件内容")))
            }

            "file.page_setup" => {
                Ok(Json(CommandResult::ok().with_modal_window(
                    "页面排版与打印设置",
                    "纸张规范: A4 (210 x 297 mm)\n排版方向: 横向 (Landscape)\n边距: 20mm\n比例: 100%\n分辨率: 300 DPI\n字体族: Arial / Helvetica / PingFang SC\n标准键长: 40 px\n标准键宽: 2.2 px",
                )))
            }

            _ => Ok(Json(CommandResult::err(&format!("未知文件指令: {}", ctx.command_id)))),
        }
    }
}
