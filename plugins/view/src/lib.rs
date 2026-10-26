pub mod backend;

pub use backend::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use super::backend::{
        compute_cad_geometry, compute_chemical_analysis, compute_physical_properties,
        fit_viewport_to_screen, CadGeometryMetrics,
    };
    use chemdraw_core::{Element, Molecule};
    use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
    use extism_pdk::*;

    #[plugin_fn]
    pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
        Ok(Json(PluginManifest {
            id: "chemdraw.plugin.view".to_string(),
            name: "视图导航与 CAD 渲染控制 (View & Canvas Control)".to_string(),
            version: "2.0.0".to_string(),
            description: "基于 Rust 原生内核的视口缩放适配、CAD 网格与标尺、吸附配置、实时化学分析浮窗及 3D 透视浏览".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            // 辅助线与网格 (Guides & Rulers)
            MenuContribution::new(&["View", "辅助线与标尺 (Guides & Rulers)"], "view.toggle_crosshair", "十 显示/隐藏精准绘图十字线 (Crosshair)", 1).with_shortcut("Alt+CmdOrCtrl+X"),
            MenuContribution::new(&["View", "辅助线与标尺 (Guides & Rulers)"], "view.toggle_rulers", "📏 显示/隐藏物理尺寸标尺 (Rulers)", 2).with_shortcut("Alt+CmdOrCtrl+R"),
            MenuContribution::new(&["View", "辅助线与标尺 (Guides & Rulers)"], "view.toggle_grid", "📐 显示/隐藏 CAD 背景网格 (Grid)", 3).with_shortcut("CmdOrCtrl+'"),
            MenuContribution::separator(&["View", "辅助线与标尺 (Guides & Rulers)"], 5),
            MenuContribution::new(&["View", "辅助线与标尺 (Guides & Rulers)"], "view.snap_to_grid", "🧲 吸附到背景网格 (Snap to Grid)", 6),
            MenuContribution::new(&["View", "辅助线与标尺 (Guides & Rulers)"], "view.snap_to_guide", "🧲 吸附到化学辅助参考线", 7),

            // 缩放 (Zoom)
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_actual", "1:1 实际物理尺寸 100% (Actual Size)", 10).with_shortcut("CmdOrCtrl+0"),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.fit_screen", "🖼️ 适应屏幕大小 (Show Document)", 11).with_shortcut("CmdOrCtrl+9"),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_in", "🔍 放大视口 (Magnify)", 12).with_shortcut("CmdOrCtrl+="),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_out", "🔍 缩小视口 (Reduce)", 13).with_shortcut("CmdOrCtrl+-"),
            MenuContribution::separator(&["View", "缩放 (Zoom)"], 15),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_12", "12%", 16),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_25", "25%", 17),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_50", "50%", 18),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_75", "75%", 19),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_100", "100%", 20),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_150", "150%", 21),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_200", "200%", 22),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_400", "400%", 23),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_600", "600%", 24),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_800", "800%", 25),
            MenuContribution::separator(&["View", "缩放 (Zoom)"], 26),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.custom_zoom", "自定义缩放比例 (Other...)...", 27),

            // 专项视窗与分析 (Windows & Analysis)
            MenuContribution::separator(&["View"], 30),
            MenuContribution::new(&["View", "分析与视窗 (Windows)"], "view.analysis_window", "🔬 化学分析窗口 (Analysis Window)...", 31),
            MenuContribution::new(&["View", "分析与视窗 (Windows)"], "view.properties_window", "📊 理化属性预测窗口 (Chemical Properties)...", 32),
            MenuContribution::new(&["View", "分析与视窗 (Windows)"], "view.info_window", "📐 几何测量与坐标 (Info Window)...", 33),
            MenuContribution::new(&["View", "分析与视窗 (Windows)"], "view.open_3d_viewer", "🧊 启动 3D 分子透视视窗 (Chem3D HotLink)", 34),

            // 视觉覆盖与分割 (Overlays & Splitter)
            MenuContribution::separator(&["View"], 40),
            MenuContribution::new(&["View", "视觉标记 (Overlays)"], "view.toggle_chemical_warnings", "⚠️ 化学价态检查与警告 (Chemical Warnings)", 41),
            MenuContribution::new(&["View", "视觉标记 (Overlays)"], "view.reaction_interpretation", "🎨 反应机理解析着色 (Reaction Interpretation)", 42),
            MenuContribution::separator(&["View"], 45),
            MenuContribution::new(&["View"], "view.toggle_splitter", "◫ 添加/切换双联视口分割 (Add Splitter)", 46).with_shortcut("Shift+Alt+CmdOrCtrl+S"),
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
            "view.analysis_window" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let analysis = compute_chemical_analysis(&mol);
                        let json = serde_json::to_string(&analysis).unwrap_or_default();
                        return Ok(Json(CommandResult::ok()
                            .with_toast("已就绪化学分析数据")
                            .with_clipboard(json)));
                    }
                }
                Ok(Json(CommandResult::ok().with_toast("已打开化学分析窗口")))
            }
            "view.properties_window" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let props = compute_physical_properties(&mol);
                        let json = serde_json::to_string(&props).unwrap_or_default();
                        return Ok(Json(CommandResult::ok()
                            .with_toast("已完成理化性质推算")
                            .with_clipboard(json)));
                    }
                }
                Ok(Json(CommandResult::ok().with_toast("已打开理化属性预测窗口")))
            }
            "view.geometry_info" | "view.info_window" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let metrics = compute_cad_geometry(&mol, None).unwrap_or_else(|_| CadGeometryMetrics {
                            bbox: [0.0; 4],
                            width: 0.0,
                            height: 0.0,
                            center_of_mass: [0.0, 0.0],
                            centroid: [0.0, 0.0],
                            radius_of_gyration: 0.0,
                            principal_angle_deg: 0.0,
                            avg_bond_length: 0.0,
                            total_atoms: 0,
                            total_bonds: 0,
                        });
                        let json = serde_json::to_string(&metrics).unwrap_or_default();
                        return Ok(Json(CommandResult::ok()
                            .with_toast("已刷新 CAD 几何度量")
                            .with_clipboard(json)));
                    }
                }
                Ok(Json(CommandResult::ok().with_toast("已开启几何测量窗口")))
            }
            "view.custom_zoom" => Ok(Json(CommandResult::ok().with_toast("打开自定义缩放比例窗口"))),
            "view.zoom_12" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 12%"))),
            "view.zoom_25" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 25%"))),
            "view.zoom_50" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 50%"))),
            "view.zoom_75" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 75%"))),
            "view.zoom_100" | "view.zoom_actual" => Ok(Json(CommandResult::ok().with_toast("视口已恢复 100% 实际比例"))),
            "view.zoom_150" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 150%"))),
            "view.zoom_200" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 200%"))),
            "view.zoom_400" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 400%"))),
            "view.zoom_600" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 600%"))),
            "view.zoom_800" => Ok(Json(CommandResult::ok().with_toast("视口比例设为 800%"))),
            "view.fit_screen" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let fit = fit_viewport_to_screen(&mol, 1200.0, 800.0, Some(60.0));
                        return Ok(Json(CommandResult::ok().with_toast(&format!(
                            "已最佳自适应缩放 (缩放: {:.1}%, 平移: [{:.0}, {:.0}])",
                            fit.zoom * 100.0,
                            fit.pan[0],
                            fit.pan[1]
                        ))));
                    }
                }
                Ok(Json(CommandResult::ok().with_toast("已重置视口到最佳适应")))
            }
            "view.zoom_in" => Ok(Json(CommandResult::ok().with_toast("视口放大 1.25x"))),
            "view.zoom_out" => Ok(Json(CommandResult::ok().with_toast("视口缩小 0.8x"))),
            "view.toggle_grid" => Ok(Json(CommandResult::ok().with_toast("已切换 CAD 背景网格"))),
            "view.toggle_rulers" => Ok(Json(CommandResult::ok().with_toast("已切换尺寸标尺显隐"))),
            "view.toggle_crosshair" => Ok(Json(CommandResult::ok().with_toast("已切换精准定位十字准星"))),
            "view.toggle_chemical_warnings" => Ok(Json(CommandResult::ok().with_toast("已切换化学价态警告标记"))),
            "view.reaction_interpretation" => Ok(Json(CommandResult::ok().with_toast("已切换反应机理解析分色"))),
            "view.toggle_splitter" => Ok(Json(CommandResult::ok().with_toast("已切换双联视口分割"))),
            "view.snap_to_grid" => Ok(Json(CommandResult::ok().with_toast("网格自动吸附已就绪"))),
            "view.snap_to_guide" => Ok(Json(CommandResult::ok().with_toast("辅助线对齐已开启"))),
            "view.open_3d_viewer" => {
                let info = "【3D 分子力场空间交互视窗】\n\n\
                    基于 Rust 3D 构象算法优化分子几何空间坐标。\n\
                    支持鼠标左键按住旋转观察，右键平移，滚轮缩放。\n\
                    包含 Ball & Stick 球棍模型、CPK 范德华空间填充模型。";
                Ok(Json(CommandResult::ok().with_modal_window("3D 分子透视观察器", info)))
            }
            _ => Ok(Json(CommandResult::ok().with_toast("视图指令已执行"))),
        }
    }
}
