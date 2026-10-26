pub mod helm_engine;

pub use helm_engine::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use super::helm_engine::parse_helm_notation;
    use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
    use extism_pdk::*;

    #[plugin_fn]
    pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
        Ok(Json(PluginManifest {
            id: "chemdraw.plugin.helm_monomer".to_string(),
            name: "HELM 大分子单体与多聚体构建器 (HELM Monomer & Polymer Builder)".to_string(),
            version: "1.0.0".to_string(),
            description: "基于 Pistoia Alliance HELM 1.0/2.0 标准规范的大分子单体库、多肽与寡核苷酸全自动脱水聚合及空间结构排版引擎".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            MenuContribution::new(&["View", "工具栏 (Toolbars)"], "toggle_toolbar_helm", "HELM 单体工具栏 (HELM Monomers)", 30),
            MenuContribution::new(&["Structure", "生物大分子 (Biopolymers)"], "helm.open_sequence_builder", "HELM 序列与多聚体构建器 (HELM Builder)...", 20),
        ];
        Ok(Json(menus))
    }

    #[plugin_fn]
    pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
        let cmd = ctx.command_id.as_str();

        match cmd {
            "helm.build_sequence" | "helm.parse_notation" => {
                let input = ctx.args.unwrap_or_default();
                if input.trim().is_empty() {
                    return Ok(Json(CommandResult::err("序列内容不能为空")));
                }

                match parse_helm_notation(&input, [200.0f32, 150.0f32]) {
                    Ok(mol) => {
                        let json = match serde_json::to_string(&mol) {
                            Ok(j) => j,
                            Err(e) => return Ok(Json(CommandResult::err(&format!("序列化分子失败: {}", e)))),
                        };
                        Ok(Json(
                            CommandResult::ok()
                                .with_molecule_json(json)
                                .with_toast(&format!("✓ 成功构建并置入 HELM 多聚体结构 (包含 {} 个原子)", mol.atoms.len())),
                        ))
                    }
                    Err(e) => Ok(Json(CommandResult::err(&format!("HELM 序列构建失败: {}", e)))),
                }
            }

            "helm.open_sequence_builder" => {
                Ok(Json(
                    CommandResult::ok()
                        .with_host_action("open_helm_sequence_builder")
                        .with_toast("已开启 HELM 序列构建器"),
                ))
            }

            _ => Ok(Json(CommandResult::err(&format!("未知 HELM 指令: {}", cmd)))),
        }
    }
}
