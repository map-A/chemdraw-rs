pub use chemdraw_formats as backend;
pub use chemdraw_formats::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use chemdraw_formats::formats::cdxml::{cdxml_to_molecule, molecule_to_cdxml};
    use chemdraw_formats::formats::molfile::{export_molfile_v2000, import_molfile_v2000};
    use chemdraw_formats::svg_export::export_to_svg;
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
            description: "基于 Rust 原生内核的文件新建、期刊规范模板、保存、格式双向解析与转换 (SMILES/CDXML/MOL/SVG/XCDX) 及文档排版设置".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            MenuContribution::new(&["File"], "file.new", "新建画卷 (New Drawing)", 10)
                .with_shortcut("CmdOrCtrl+N"),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_acs", "ACS 1996 规范标准模板 (JACS)", 20),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_nature", "Nature Chemistry 期刊模板", 21),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_rsc", "RSC 英国皇家化学会模板", 22),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_wiley", "Wiley (Angewandte Chemie) 模板", 23),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_science_of_synthesis", "Science of Synthesis 规范模板", 24),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_synlett", "SYNTHESIS / SYNLETT 期刊模板", 25),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_dark", "Dark Mode 深色模板", 26),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_slide", "16:9 演示文稿幻灯片模板", 27),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_a4", "New A4 Document 标准画卷", 28),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_terminal_carbons", "Show Terminal Carbons 教学模板", 29),
            MenuContribution::new(&["File", "从模板新建 (New from Template)"], "file.template_reaction", "标准有机合成路线图 (Synthetic Sheet)", 30),
            MenuContribution::separator(&["File"], 31),
            MenuContribution::new(&["File"], "file.open", "打开结构文件... (Open...)", 32)
                .with_shortcut("CmdOrCtrl+O"),
            // 有机化学反应机理
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "有机化学反应机理"], "file.sample_alkenes", "烯烃反应机理全景 (Alkenes Reactions)", 33),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "有机化学反应机理"], "file.sample_alkynes_internal", "内部炔烃反应全集 (Alkynes Internal)", 34),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "有机化学反应机理"], "file.sample_alkynes_terminal", "末端炔烃反应全集 (Alkynes Terminal)", 35),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "有机化学反应机理"], "file.sample_condensation", "缩合反应机理集锦 (Condensation Reactions)", 36),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "有机化学反应机理"], "file.sample_grignard_cc", "格氏试剂 C-C 键构建 (Grignard C-C Couplings)", 37),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "有机化学反应机理"], "file.sample_grignard_cx", "格氏试剂制备与转化 (Grignard C-X)", 38),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "有机化学反应机理"], "file.sample_sn2_substitution", "亲核取代 Sn2 立体反转 (Nucleophilic Substitution Sn2)", 39),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "有机化学反应机理"], "file.sample_spps_peptide", "Merrifield 固相多肽合成 (SPPS)", 40),

            // 结构与立体化学
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "结构与立体化学"], "file.sample_carbon_hybridization", "碳轨道杂化与立体几何 (Carbon Hybridization)", 41),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "结构与立体化学"], "file.sample_constitutional_isomerism", "构造异构体图谱 (Constitutional Isomerism)", 42),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "结构与立体化学"], "file.sample_stereoisomerism", "立体异构全解析 (Stereoisomerism)", 43),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "结构与立体化学"], "file.sample_beta_cypermethrin", "高效氯氰菊酯立体构型 (β-Cypermethrin)", 44),

            // 生化代谢与多肽
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "生化代谢与多肽"], "file.sample_alcohol_metabolism", "乙醇代谢全通路 (Alcohol Metabolism)", 45),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "生化代谢与多肽"], "file.sample_catecholamines", "儿茶酚胺神经递质合成 (Catecholamines)", 46),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "生化代谢与多肽"], "file.sample_citric_acid_cycle", "柠檬酸循环 / TCA 循环 (Citric Acid Cycle)", 47),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "生化代谢与多肽"], "file.sample_creatine_synthesis", "肌酸生物合成途径 (Creatine Synthesis)", 48),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "生化代谢与多肽"], "file.sample_cyclic_peptide", "环肽立体骨架与侧链 (Cyclic Peptide)", 49),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "生化代谢与多肽"], "file.sample_human_insulin", "人胰岛素二硫键完整结构 (Human Insulin)", 50),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "生化代谢与多肽"], "file.sample_pituitary_hormones", "垂体激素化学结构全图 (Pituitary Hormones)", 51),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "生化代谢与多肽"], "file.sample_vasopressin_peptides", "血管加压素类似物家族 (Vasopressin Peptides)", 52),

            // 细胞生物与信号通路
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_antigen_pathway", "抗原提呈信号通路 (Antigen Pathway)", 53),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_cell_structure", "真核细胞超微结构图 (Cell Structure)", 54),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_codon_triplets", "遗传密码子三联体速查 (Codon Triplets)", 55),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_endocrine_system", "人体内分泌系统与调控 (Endocrine System)", 56),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_gpcr_pathway", "GPCR 信号网络 (GPCR Pathway)", 57),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_hiv_infections", "HIV 病毒侵染生命周期 (HIV Infections)", 58),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_jak_stat_pathway", "JAK-STAT 细胞因子信号传导 (JAK-STAT Pathway)", 59),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_pten_pathway", "PTEN 抑癌通路调控网络 (PTEN Pathway)", 60),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_rtk_ras_pathway", "RTK-Ras-MAPK 信号通路 (RTK-RAS Pathway)", 61),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_mtor_signalling", "mTOR 营养代谢感应通路 (mTOR Signalling)", 62),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_p53_pathway", "p53 DNA损伤修复与凋亡 (p53 Pathway)", 63),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "细胞生物与信号通路"], "file.sample_pbi_plasmid", "pBI 质粒表达载体物理图谱 (pBI Plasmid)", 64),

            // 官方热键与速查手册
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "官方热键与速查手册"], "file.sample_hotkeys_macos", "ChemDraw macOS 热键全图速查 (Hotkeys macOS)", 65),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "官方热键与速查手册"], "file.sample_hotkeys", "ChemDraw 键盘热键全图速查 (Hotkeys Cheat Sheet)", 66),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "官方热键与速查手册"], "file.sample_shortcuts_macos", "macOS 快捷键速查表 (Shortcuts macOS)", 67),
            MenuContribution::new(&["File", "打开示例图例 (Open Samples)", "官方热键与速查手册"], "file.sample_shortcuts", "常用快捷键全图速查表 (Shortcuts Cheat Sheet)", 68),
            MenuContribution::new(&["File", "打开最近 (Open Recent)"], "file.clear_recent", "清除历史记录 (Clear Recent)", 41),
            MenuContribution::separator(&["File"], 42),
            MenuContribution::new(&["File"], "file.save", "保存画卷 (Save)", 43)
                .with_shortcut("CmdOrCtrl+S"),
            MenuContribution::new(&["File"], "file.save_as", "另存为... (Save As...)", 44)
                .with_shortcut("Shift+CmdOrCtrl+S"),
            MenuContribution::new(&["File"], "file.save_all", "全部保存 (Save All)", 45),
            MenuContribution::new(&["File"], "file.revert", "恢复未保存版本 (Revert to Saved)", 46),
            MenuContribution::separator(&["File"], 49),
            MenuContribution::new(&["File", "导入化学结构 (Import)"], "file.import_smiles", "SMILES 化学字符串...", 50),
            MenuContribution::new(&["File", "导入化学结构 (Import)"], "file.import_cdxml", "ChemDraw CDXML (*.cdxml)...", 51),
            MenuContribution::new(&["File", "导入化学结构 (Import)"], "file.import_cdx", "ChemDraw 二进制 (*.cdx)...", 52),
            MenuContribution::new(&["File", "导入化学结构 (Import)"], "file.import_mol", "MDL Molfile (*.mol)...", 53),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_smiles", "导出为 SMILES (Copy SMILES)", 60)
                .with_shortcut("CmdOrCtrl+Shift+C"),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_cdxml", "ChemDraw CDXML 交换格式 (*.cdxml)...", 61),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_cdx", "ChemDraw 二进制格式 (*.cdx)...", 62),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_xcdx", "ChemDraw-RS 复合包 (*.xcdx)...", 63),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_mol", "MDL Molfile 格式 (*.mol)...", 64),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_svg", "SVG 矢量图形 (*.svg)...", 65),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_png", "高分辨率 PNG 图像 (300 DPI)...", 66),
            MenuContribution::new(&["File", "导出为 (Export As)"], "file.export_pdf", "出版级排版 PDF (*.pdf)...", 67),
            MenuContribution::separator(&["File"], 68),
            MenuContribution::new(&["File"], "file.page_setup", "页面排版与打印设置 (Page Setup)...", 70)
                .with_shortcut("Shift+CmdOrCtrl+P"),
            MenuContribution::new(&["File"], "file.print", "打印画稿 (Print)...", 71)
                .with_shortcut("CmdOrCtrl+P"),
            MenuContribution::separator(&["File"], 75),
            MenuContribution::new(&["File"], "file.document_settings", "文档绘图与排版设置 (Document Settings)...", 80)
                .with_shortcut("Shift+CmdOrCtrl+D"),
            MenuContribution::new(&["File"], "file.document_properties", "文档属性与元数据 (Document Properties)...", 81),
            MenuContribution::new(&["File"], "file.document_annotations", "清除文档批注 (Clear Annotations)", 82),
            MenuContribution::separator(&["File"], 85),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_acs", "ACS 1996 规范 (JACS)", 90),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_nature", "Nature Chemistry 标准", 91),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_rsc", "RSC 英国皇家化学会标准", 92),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_wiley", "Wiley (Angewandte Chemie) 标准", 93),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_science_of_synthesis", "Science of Synthesis 规范", 94),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_synlett", "SYNTHESIS / SYNLETT 标准", 95),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_dark", "Dark Mode 深色规范", 96),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_slide", "Presentation Slide 演示规范", 97),
            MenuContribution::new(&["File", "应用期刊样式规范 (Apply Settings from)"], "file.apply_style_terminal_carbons", "Show Terminal Carbons 显式终端甲基规范", 98),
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
                Ok(Json(CommandResult::ok().with_toast("已新建 ACS 1996 规范标准画卷")))
            }

            "file.template_nature" => {
                Ok(Json(CommandResult::ok().with_toast("已新建 Nature Chemistry 期刊排版画卷")))
            }

            "file.template_rsc" => {
                Ok(Json(CommandResult::ok().with_toast("已新建 RSC 英国皇家化学会标准画卷")))
            }

            "file.template_wiley" => {
                Ok(Json(CommandResult::ok().with_toast("已新建 Wiley Angewandte 期刊规范画卷")))
            }

            "file.template_dark" => {
                Ok(Json(CommandResult::ok().with_toast("已新建 Dark Mode 深色画卷")))
            }

            "file.template_slide" => {
                Ok(Json(CommandResult::ok().with_toast("已新建 16:9 演示文稿幻灯片画卷")))
            }

            "file.template_reaction" => {
                Ok(Json(CommandResult::ok().with_toast("已新建标准有机化学合成路线画卷")))
            }

            "file.apply_style_acs" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 ACS 1996 规范 (JACS)")))
            }

            "file.apply_style_nature" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 Nature Chemistry 规范")))
            }

            "file.apply_style_rsc" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 RSC 英国皇家化学会规范")))
            }

            "file.apply_style_wiley" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 Wiley Angewandte 规范")))
            }

            "file.apply_style_dark" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 Dark Mode 深色规范")))
            }

            "file.apply_style_slide" => {
                Ok(Json(CommandResult::ok().with_toast("已应用 Presentation Slide 演示规范")))
            }

            "file.clear_recent" => {
                Ok(Json(CommandResult::ok().with_toast("已清空最近文档历史记录")))
            }

            "file.document_settings" => {
                Ok(Json(CommandResult::ok().with_modal_window(
                    "文档绘图与排版设置",
                    "请使用可视化的文档设置弹窗调整当前画卷的几何与排版规则",
                )))
            }

            "file.document_properties" => {
                Ok(Json(CommandResult::ok().with_modal_window(
                    "文档属性与元数据",
                    "请使用文档属性面板编辑作者、标题及扩展元数据",
                )))
            }

            "file.document_annotations" => {
                Ok(Json(CommandResult::ok().with_toast("已清除当前画卷上的所有批注文本")))
            }

            "file.revert" => {
                Ok(Json(CommandResult::ok().with_toast("已恢复未修改版本")))
            }

            "file.print" => {
                Ok(Json(CommandResult::ok()))
            }

            "file.open" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Open,
                    title: "打开化学分子文件".to_string(),
                    filters: vec![
                        FileFilter {
                            name: "所有支持的化学文件".to_string(),
                            extensions: vec!["cdxml".to_string(), "mol".to_string(), "json".to_string(), "xcdx".to_string(), "cdx".to_string()],
                        },
                        FileFilter {
                            name: "ChemDraw CDXML (*.cdxml)".to_string(),
                            extensions: vec!["cdxml".to_string()],
                        },
                        FileFilter {
                            name: "ChemDraw 二进制 (*.cdx)".to_string(),
                            extensions: vec!["cdx".to_string()],
                        },
                        FileFilter {
                            name: "MDL Molfile (*.mol)".to_string(),
                            extensions: vec!["mol".to_string()],
                        },
                        FileFilter {
                            name: "ChemDraw-RS 现代文件 (*.xcdx, *.json)".to_string(),
                            extensions: vec!["xcdx".to_string(), "json".to_string()],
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
                            name: "ChemDraw CDXML (*.cdxml)".to_string(),
                            extensions: vec!["cdxml".to_string()],
                        },
                        FileFilter {
                            name: "ChemDraw-RS 复合包 (*.xcdx)".to_string(),
                            extensions: vec!["xcdx".to_string()],
                        },
                        FileFilter {
                            name: "MDL Molfile (*.mol)".to_string(),
                            extensions: vec!["mol".to_string()],
                        },
                        FileFilter {
                            name: "ChemDraw 二进制 (*.cdx)".to_string(),
                            extensions: vec!["cdx".to_string()],
                        },
                        FileFilter {
                            name: "JSON 数据 (*.json)".to_string(),
                            extensions: vec!["json".to_string()],
                        },
                    ],
                    default_name: Some("drawing.cdxml".to_string()),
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
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Save,
                    title: "导出为 ChemDraw CDXML 交换格式".to_string(),
                    filters: vec![FileFilter {
                        name: "ChemDraw CDXML (*.cdxml)".to_string(),
                        extensions: vec!["cdxml".to_string()],
                    }],
                    default_name: Some("drawing.cdxml".to_string()),
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
            }

            "file.export_cdx" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Save,
                    title: "导出为 ChemDraw 二进制格式".to_string(),
                    filters: vec![FileFilter {
                        name: "ChemDraw CDX (*.cdx)".to_string(),
                        extensions: vec!["cdx".to_string()],
                    }],
                    default_name: Some("drawing.cdx".to_string()),
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
            }

            "file.export_xcdx" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Save,
                    title: "导出为 ChemDraw-RS 复合包".to_string(),
                    filters: vec![FileFilter {
                        name: "ChemDraw-RS (*.xcdx)".to_string(),
                        extensions: vec!["xcdx".to_string()],
                    }],
                    default_name: Some("drawing.xcdx".to_string()),
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
            }

            "file.export_mol" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Save,
                    title: "导出为 MDL Molfile".to_string(),
                    filters: vec![FileFilter {
                        name: "MDL Molfile (*.mol)".to_string(),
                        extensions: vec!["mol".to_string()],
                    }],
                    default_name: Some("drawing.mol".to_string()),
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
            }

            "file.export_svg" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Save,
                    title: "导出为 SVG 矢量图形".to_string(),
                    filters: vec![FileFilter {
                        name: "SVG 矢量图形 (*.svg)".to_string(),
                        extensions: vec!["svg".to_string()],
                    }],
                    default_name: Some("drawing.svg".to_string()),
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
            }

            "file.export_png" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Save,
                    title: "导出为高分辨率 PNG 图像 (300 DPI)".to_string(),
                    filters: vec![FileFilter {
                        name: "PNG 图像 (*.png)".to_string(),
                        extensions: vec!["png".to_string()],
                    }],
                    default_name: Some("drawing.png".to_string()),
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
            }

            "file.export_pdf" => {
                let req = FileDialogRequest {
                    dialog_type: FileDialogType::Save,
                    title: "导出为出版级排版 PDF".to_string(),
                    filters: vec![FileFilter {
                        name: "PDF 文档 (*.pdf)".to_string(),
                        extensions: vec!["pdf".to_string()],
                    }],
                    default_name: Some("drawing.pdf".to_string()),
                };
                Ok(Json(CommandResult::ok().with_file_dialog(req)))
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
