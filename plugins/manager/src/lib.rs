pub mod backend;

pub use backend::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
    use extism_pdk::*;

    #[plugin_fn]
    pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
        Ok(Json(PluginManifest {
            id: "chemdraw.plugin.plugins".to_string(),
            name: "插件生态与扩展中心管理器 (Plugin Ecosystem)".to_string(),
            version: "1.0.0".to_string(),
            description: "基于 Rust 原生内核的 Wasm 插件沙箱运行时管理、市场发现、热加载与权限控制".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            MenuContribution::new(&["Plugins"], "plugin.open_manager", "🧩 打开插件扩展中心 (Plugin Manager)...", 10),
            MenuContribution::new(&["Plugins"], "plugin.reload_all", "🔄 重新载入全部 Wasm 插件模块", 11),
            MenuContribution::separator(&["Plugins"], 15),
            MenuContribution::new(&["Plugins"], "plugin.install_local", "📥 从本地安装插件包 (.cdp / .wasm)...", 20),
            MenuContribution::new(&["Plugins"], "plugin.export_manifest", "📤 导出当前插件清单规范 (Schema)...", 21),
            MenuContribution::separator(&["Plugins"], 25),
            MenuContribution::new(&["Plugins"], "plugin.open_devtools", "🛠️ 打开插件开发者控制台 (Wasm DevTools)...", 30),
        ];
        Ok(Json(menus))
    }

    #[plugin_fn]
    pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
        match ctx.command_id.as_str() {
            "plugin.open_manager" => {
                Ok(Json(CommandResult::ok().with_toast("正在调起插件管理器视窗")))
            }
            "plugin.reload_all" => {
                Ok(Json(CommandResult::ok().with_toast("✨ 全部 Wasm 插件已成功热重载")))
            }
            "plugin.install_local" => {
                Ok(Json(CommandResult::ok().with_toast("正在唤起本地插件包选择对话框")))
            }
            "plugin.export_manifest" => {
                Ok(Json(CommandResult::ok().with_toast("已导出插件规范文档")))
            }
            "plugin.open_devtools" => {
                let info = "【Wasm 插件开发者控制台 (DevTools)】\n\n\
                    沙箱运行时: Extism (WebAssembly WASI/Wasm32)\n\
                    通信协议: JSON-RPC over Memory Buffer\n\
                    隔离级别: 内存独立沙箱，零未受控系统调用权限。";
                Ok(Json(CommandResult::ok().with_modal_window("Wasm 开发者控制台", info)))
            }
            _ => Ok(Json(CommandResult::ok().with_toast("插件管理指令已执行"))),
        }
    }
}
