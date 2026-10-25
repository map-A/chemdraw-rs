//! # ChemDraw-RS 垂直自包含插件开发参考 (Template Feature Plugin)
//!
//! 新功能开发者须知：
//! 1. 业务算法直接在此文件（或本 crate 的子 module）中编写，不需要跳出本文件夹。
//! 2. 导出 3 个标准函数给 Wasm 宿主：`get_manifest`, `register_menus`, `execute_command`。
//! 3. 执行 `./scripts/build_wasm_plugins.sh` 即可自动将本模块编译为 Wasm 并在宿主运行。

use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
use chemdraw_rs::chem::{Element, Molecule};
use extism_pdk::*;

/// 导出插件元信息
#[plugin_fn]
pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
    Ok(Json(PluginManifest {
        id: "chemdraw.plugin.template".to_string(),
        name: "新特性模板插件 (Feature Plugin Template)".to_string(),
        version: "1.0.0".to_string(),
        description: "垂直自包含新功能引入范式样例，包含纯 Rust 计算与专属 React UI".to_string(),
        author: "ChemDraw-RS Developer".to_string(),
    }))
}

/// 注册菜单项与快捷键（宿主自动装配至原生菜单与 ⌘K 命令中心）
#[plugin_fn]
pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
    let menus = vec![
        MenuContribution::new(
            &["Tools", "模板功能示范"],
            "template.action_demo",
            "🚀 运行模板分析演示 (Run Template Demo)",
            10,
        )
        .with_shortcut("CmdOrCtrl+Shift+T"),
    ];
    Ok(Json(menus))
}

/// 处理前端或快捷键触发的插件命令
#[plugin_fn]
pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
    match ctx.command_id.as_str() {
        "template.action_demo" => {
            // 1. 获取当前画布分子数据
            let atom_count = if let Some(ref json) = ctx.active_molecule_json {
                if let Ok(val) = serde_json::from_str::<serde_json::Value>(json) {
                    val.get("atoms").and_then(|a| a.as_array()).map(|a| a.len()).unwrap_or(0)
                } else {
                    0
                }
            } else {
                0
            };

            // 2. 执行本插件专有计算业务逻辑
            let report = format!(
                "【新功能模板执行成功】\n\n\
                • 画布原子数: {}\n\
                • 插件调用状态: 运行在 Extism Wasm 隔离沙箱中\n\
                • 说明: 开发者可在此直接引入任意 Rust 原生科学计算算法。",
                atom_count
            );

            // 3. 返回执行结果给前端宿主（包含弹窗报告或 Toast）
            Ok(Json(
                CommandResult::ok()
                    .with_toast("✨ 模板命令执行成功")
                    .with_modal_window("模板功能执行报告", &report),
            ))
        }

        _ => Ok(Json(CommandResult::err("未知模板指令"))),
    }
}
