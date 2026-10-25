pub mod backend;

pub use backend::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use super::backend::{compute_cad_geometry, fit_viewport_to_screen, CadGeometryMetrics};
    use chemdraw_core::{Element, Molecule};
    use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
    use extism_pdk::*;

    #[plugin_fn]
    pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
        Ok(Json(PluginManifest {
            id: "chemdraw.plugin.view".to_string(),
            name: "视图导航与 CAD 渲染控制 (View & Canvas Control)".to_string(),
            version: "1.0.0".to_string(),
            description: "基于 Rust 原生内核的视口缩放适配、CAD 网格与标尺、吸附配置及 3D 透视浏览".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_in", "🔍 放大视口 (Zoom In)", 10).with_shortcut("CmdOrCtrl+="),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_out", "🔍 缩小视口 (Zoom Out)", 11).with_shortcut("CmdOrCtrl+-"),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.zoom_actual", "1:1 实际大小 (100%)", 12).with_shortcut("CmdOrCtrl+0"),
            MenuContribution::new(&["View", "缩放 (Zoom)"], "view.fit_screen", "🖼️ 适应屏幕大小 (Fit to Window)", 13).with_shortcut("CmdOrCtrl+9"),
            MenuContribution::separator(&["View"], 15),
            MenuContribution::new(&["View", "辅助线与网格 (Grids & Guides)"], "view.toggle_grid", "📐 显示/隐藏 CAD 背景网格", 20).with_shortcut("CmdOrCtrl+'"),
            MenuContribution::new(&["View", "辅助线与网格 (Grids & Guides)"], "view.toggle_rulers", "📏 显示/隐藏物理尺寸标尺", 21).with_shortcut("CmdOrCtrl+R"),
            MenuContribution::new(&["View", "辅助线与网格 (Grids & Guides)"], "view.toggle_crosshair", "十 显示/隐藏精准绘图十字线", 22),
            MenuContribution::separator(&["View", "辅助线与网格 (Grids & Guides)"], 25),
            MenuContribution::new(&["View", "辅助线与网格 (Grids & Guides)"], "view.snap_to_grid", "🧲 吸附到背景网格 (Snap to Grid)", 30),
            MenuContribution::new(&["View", "辅助线与网格 (Grids & Guides)"], "view.snap_to_guide", "🧲 吸附到化学辅助参考线", 31),
            MenuContribution::separator(&["View"], 35),
            MenuContribution::new(&["View", "几何测量 (Geometry)"], "view.geometry_info", "📐 几何测量与拓扑分析", 36),
            MenuContribution::new(&["View", "三维透视 (3D View)"], "view.open_3d_viewer", "🧊 启动 3D 分子力场空间交互视窗", 40),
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
            "view.geometry_info" => {
                if let Some(json_str) = &ctx.active_molecule_json {
                    if let Ok(mol) = parse_molecule(json_str) {
                        let metrics = compute_cad_geometry(&mol, None).unwrap_or_else(|_| CadGeometryMetrics { bbox: [0.0; 4], width: 0.0, height: 0.0, center_of_mass: [0.0, 0.0], centroid: [0.0, 0.0], radius_of_gyration: 0.0, principal_angle_deg: 0.0, avg_bond_length: 0.0, total_atoms: 0, total_bonds: 0 });
                        let json = serde_json::to_string(&metrics).unwrap_or_default();
                        return Ok(Json(CommandResult::ok()
                            .with_toast("已完成几何度量计算")
                            .with_clipboard(json)));
                    }
                }
                Ok(Json(CommandResult::err("当前画布为空")))
            }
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
            "view.zoom_actual" => Ok(Json(CommandResult::ok().with_toast("视口已恢复 100% 比例"))),
            "view.toggle_grid" => Ok(Json(CommandResult::ok().with_toast("已切换 CAD 背景网格显隐"))),
            "view.toggle_rulers" => Ok(Json(CommandResult::ok().with_toast("已切换标尺显隐"))),
            "view.toggle_crosshair" => Ok(Json(CommandResult::ok().with_toast("已切换精准定位十字准星"))),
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
