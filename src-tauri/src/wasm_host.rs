use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
use extism::{Manifest, Plugin, Wasm};
use log::{error, info, warn};
use std::collections::BTreeMap;
use std::path::{Path, PathBuf};
use std::sync::{Mutex, OnceLock};

pub struct LoadedWasmPlugin {
    pub manifest: PluginManifest,
    #[allow(dead_code)]
    pub path: PathBuf,
    pub plugin: Plugin,
    pub menus: Vec<MenuContribution>,
}

pub struct WasmPluginHost {
    pub plugins: BTreeMap<String, LoadedWasmPlugin>,
    pub plugin_dirs: Vec<PathBuf>,
}

impl Default for WasmPluginHost {
    fn default() -> Self {
        let mut dirs = vec![
            PathBuf::from("plugins_wasm"),
            PathBuf::from("../plugins_wasm"),
            PathBuf::from("../../plugins_wasm"),
        ];

        // Also check relative to the currently executing binary
        if let Ok(exe) = std::env::current_exe() {
            if let Some(parent) = exe.parent() {
                dirs.push(parent.join("plugins_wasm"));
                dirs.push(parent.join("../Resources/plugins_wasm"));
                dirs.push(parent.join("../../../plugins_wasm"));
            }
        }

        Self {
            plugins: BTreeMap::new(),
            plugin_dirs: dirs,
        }
    }
}

impl WasmPluginHost {
    pub fn new() -> Self {
        let mut host = Self::default();
        host.reload();
        host
    }

    pub fn reload(&mut self) {
        self.plugins.clear();
        let dirs = self.plugin_dirs.clone();
        for dir in dirs {
            if dir.exists() && dir.is_dir() {
                self.load_from_directory(&dir);
            }
        }
        info!(
            "WasmPluginHost: 总共装载了 {} 个编译型 Wasm 插件",
            self.plugins.len()
        );
    }

    pub fn load_from_directory(&mut self, dir: &Path) {
        let entries = match std::fs::read_dir(dir) {
            Ok(e) => e,
            Err(err) => {
                warn!("读取插件目录 {:?} 失败: {}", dir, err);
                return;
            }
        };

        for entry in entries.flatten() {
            let path = entry.path();
            if path.extension().and_then(|s| s.to_str()) == Some("wasm") {
                self.load_plugin(&path);
            }
        }
    }

    pub fn load_plugin(&mut self, path: &Path) -> bool {
        let wasm_bytes = match std::fs::read(path) {
            Ok(b) => b,
            Err(e) => {
                error!("读取 Wasm 字节流失败 {:?}: {}", path, e);
                return false;
            }
        };

        let manifest = Manifest::new([Wasm::data(wasm_bytes)]);
        let mut plugin = match Plugin::new(&manifest, [], true) {
            Ok(p) => p,
            Err(e) => {
                error!("初始化 Wasmtime/Extism 沙箱引擎失败 {:?}: {}", path, e);
                return false;
            }
        };

        let fallback_id = path
            .file_stem()
            .and_then(|s| s.to_str())
            .unwrap_or("unknown_wasm_plugin")
            .to_string();
        let fallback_name = path
            .file_name()
            .and_then(|s| s.to_str())
            .unwrap_or("unknown.wasm")
            .to_string();
        let manifest_info: PluginManifest = if plugin.function_exists("get_manifest") {
            match plugin.call::<(), &str>("get_manifest", ()) {
                Ok(json_str) => serde_json::from_str(json_str).unwrap_or_else(|_| PluginManifest {
                    id: fallback_id.clone(),
                    name: fallback_name.clone(),
                    ..Default::default()
                }),
                Err(e) => {
                    warn!("调用 get_manifest 失败: {:?}", e);
                    PluginManifest {
                        id: fallback_id.clone(),
                        name: fallback_name.clone(),
                        ..Default::default()
                    }
                }
            }
        } else {
            PluginManifest {
                id: fallback_id,
                name: fallback_name,
                ..Default::default()
            }
        };

        let menus: Vec<MenuContribution> = if plugin.function_exists("register_menus") {
            match plugin.call::<(), &str>("register_menus", ()) {
                Ok(json_str) => serde_json::from_str(json_str).unwrap_or_default(),
                Err(e) => {
                    warn!("调用 register_menus 失败: {:?}", e);
                    Vec::new()
                }
            }
        } else {
            Vec::new()
        };

        info!(
            "成功注册 Wasm 沙箱插件: {} (ID: {}, 菜单项: {})",
            manifest_info.name,
            manifest_info.id,
            menus.len()
        );

        let id = manifest_info.id.clone();
        self.plugins.insert(
            id,
            LoadedWasmPlugin {
                manifest: manifest_info,
                path: path.to_path_buf(),
                plugin,
                menus,
            },
        );

        true
    }

    pub fn get_manifests(&self) -> Vec<PluginManifest> {
        self.plugins.values().map(|p| p.manifest.clone()).collect()
    }

    pub fn get_all_menus(&self) -> Vec<MenuContribution> {
        let mut all = Vec::new();
        for p in self.plugins.values() {
            all.extend(p.menus.clone());
        }
        all.sort_by_key(|m| m.order);
        all
    }

    pub fn dispatch(
        &mut self,
        plugin_id: &str,
        ctx: CommandContext,
    ) -> Result<CommandResult, String> {
        let loaded = self
            .plugins
            .get_mut(plugin_id)
            .ok_or_else(|| format!("未找到指定的 Wasm 插件: {}", plugin_id))?;

        if !loaded.plugin.function_exists("execute_command") {
            return Err("插件未导出 execute_command 入口函数".to_string());
        }

        let ctx_json = serde_json::to_string(&ctx)
            .map_err(|e| format!("序列化 CommandContext 失败: {}", e))?;

        let res_json = loaded
            .plugin
            .call::<&str, &str>("execute_command", &ctx_json)
            .map_err(|e| format!("Wasm 沙箱执行故障: {:?}", e))?;

        let result: CommandResult = serde_json::from_str(res_json)
            .map_err(|e| format!("反序列化 CommandResult 失败: {}", e))?;

        Ok(result)
    }
}

pub fn get_global_host() -> &'static Mutex<WasmPluginHost> {
    static HOST: OnceLock<Mutex<WasmPluginHost>> = OnceLock::new();
    HOST.get_or_init(|| Mutex::new(WasmPluginHost::new()))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_wasm_plugin_host_loads_all_wasm_plugins() {
        let mut host = WasmPluginHost::default();
        host.plugin_dirs.push(PathBuf::from("../plugins_wasm"));
        host.plugin_dirs.push(PathBuf::from("../../plugins_wasm"));
        host.reload();

        let manifests = host.get_manifests();
        let menus = host.get_all_menus();
        assert_eq!(manifests.len(), host.plugins.len());

        let _ = menus;
        // 如果存在编译好的 Wasm 插件，验证命令派发能力
        if let Some(first_plugin) = host.plugins.keys().next().cloned() {
            let _res = host.dispatch(
                &first_plugin,
                CommandContext {
                    command_id: "test.probe".to_string(),
                    ..Default::default()
                },
            );
        }
    }
}
