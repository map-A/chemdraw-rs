use crate::wasm_host;

#[tauri::command]
pub fn list_wasm_plugins() -> Result<Vec<chemdraw_plugin_api::PluginManifest>, String> {
    let host = wasm_host::get_global_host()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(host.get_manifests())
}

#[tauri::command]
pub fn get_wasm_plugin_menus() -> Result<Vec<chemdraw_plugin_api::MenuContribution>, String> {
    let host = wasm_host::get_global_host()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(host.get_all_menus())
}

#[tauri::command]
pub fn dispatch_wasm_plugin_command(
    plugin_id: String,
    context: chemdraw_plugin_api::CommandContext,
) -> Result<chemdraw_plugin_api::CommandResult, String> {
    let mut host = wasm_host::get_global_host()
        .lock()
        .map_err(|e| e.to_string())?;
    host.dispatch(&plugin_id, context)
}

#[tauri::command]
pub fn reload_wasm_plugins() -> Result<usize, String> {
    let mut host = wasm_host::get_global_host()
        .lock()
        .map_err(|e| e.to_string())?;
    host.reload();
    Ok(host.plugins.len())
}
