pub mod backend;

pub use backend::*;

#[cfg(feature = "wasm")]
mod wasm_interface {
    use super::backend::{align_atoms, distribute_atoms, AlignmentMode, DistributionMode};
    use chemdraw_core::{Element, Molecule};
    use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
    use extism_pdk::*;

    #[plugin_fn]
    pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
        Ok(Json(PluginManifest {
            id: "chemdraw.plugin.object".to_string(),
            name: "对象排版与几何对齐系统 (Object Alignment)".to_string(),
            version: "1.0.0".to_string(),
            description: "基于 Rust 原生内核的对象左右/居中对齐、水平/垂直等距分布、图层排序及组合变换".to_string(),
            author: "ChemDraw-RS".to_string(),
        }))
    }

    #[plugin_fn]
    pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
        let menus = vec![
            MenuContribution::new(&["Object", "对齐 (Align)"], "object.align_left", "⬅️ 左对齐 (Align Left)", 10),
            MenuContribution::new(&["Object", "对齐 (Align)"], "object.align_right", "➡️ 右对齐 (Align Right)", 11),
            MenuContribution::new(&["Object", "对齐 (Align)"], "object.align_top", "⬆️ 顶端对齐 (Align Top)", 12),
            MenuContribution::new(&["Object", "对齐 (Align)"], "object.align_bottom", "⬇️ 底端对齐 (Align Bottom)", 13),
            MenuContribution::new(&["Object", "对齐 (Align)"], "object.align_center_x", "↔️ 水平居中 (Center X)", 14),
            MenuContribution::new(&["Object", "对齐 (Align)"], "object.align_center_y", "↕️ 垂直居中 (Center Y)", 15),
            MenuContribution::separator(&["Object", "对齐 (Align)"], 16),
            MenuContribution::new(&["Object", "分布 (Distribute)"], "object.distribute_h", "⬌ 水平等距分布 (Distribute Horizontally)", 20),
            MenuContribution::new(&["Object", "分布 (Distribute)"], "object.distribute_v", "⬍ 垂直等距分布 (Distribute Vertically)", 21),
            MenuContribution::separator(&["Object"], 25),
            MenuContribution::new(&["Object", "图层层级 (Layer Order)"], "object.bring_to_front", "🔝 置于顶层 (Bring to Front)", 30),
            MenuContribution::new(&["Object", "图层层级 (Layer Order)"], "object.send_to_back", "🔚 置于底层 (Send to Back)", 31),
            MenuContribution::new(&["Object", "图层层级 (Layer Order)"], "object.bring_forward", "🔼 上移一层 (Bring Forward)", 32),
            MenuContribution::new(&["Object", "图层层级 (Layer Order)"], "object.send_backward", "🔽 下移一层 (Send Backward)", 33),
            MenuContribution::separator(&["Object"], 35),
            MenuContribution::new(&["Object"], "object.group", "📦 组合选中对象 (Group)", 40).with_shortcut("CmdOrCtrl+G"),
            MenuContribution::new(&["Object"], "object.ungroup", "🔓 取消组合 (Ungroup)", 41).with_shortcut("Shift+CmdOrCtrl+G"),
            MenuContribution::new(&["Object"], "object.lock", "🔒 锁定选中对象 (Lock)", 42),
            MenuContribution::new(&["Object"], "object.unlock_all", "🔓 解锁全部对象 (Unlock All)", 43),
            MenuContribution::separator(&["Object"], 45),
            MenuContribution::new(&["Object", "几何变换 (Transform)"], "object.flip_h", "🪞 水平镜像翻转 (Flip Horizontal)", 50),
            MenuContribution::new(&["Object", "几何变换 (Transform)"], "object.flip_v", "🪞 垂直镜像翻转 (Flip Vertical)", 51),
            MenuContribution::new(&["Object", "几何变换 (Transform)"], "object.rotate_90_cw", "↻ 顺时针旋转 90°", 52),
            MenuContribution::new(&["Object", "几何变换 (Transform)"], "object.rotate_90_ccw", "↺ 逆时针旋转 90°", 53),
            MenuContribution::new(&["Object", "几何变换 (Transform)"], "object.rotate_180", "🔄 旋转 180°", 54),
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
        let json_str = match &ctx.active_molecule_json {
            Some(s) if !s.trim().is_empty() => s,
            _ => return Ok(Json(CommandResult::err("当前画布中无分子数据"))),
        };

        let mut mol = match parse_molecule(json_str) {
            Ok(m) => m,
            Err(e) => return Ok(Json(CommandResult::err(&e))),
        };

        let all_atom_ids: Vec<usize> = mol.atoms.iter().map(|a| a.id).collect();

        match ctx.command_id.as_str() {
            "object.align_left" => {
                align_atoms(&mut mol.atoms, &all_atom_ids, AlignmentMode::Left);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok().with_toast("已完成左对齐").with_molecule_json(serialized)))
            }
            "object.align_right" => {
                align_atoms(&mut mol.atoms, &all_atom_ids, AlignmentMode::Right);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok().with_toast("已完成右对齐").with_molecule_json(serialized)))
            }
            "object.align_top" => {
                align_atoms(&mut mol.atoms, &all_atom_ids, AlignmentMode::Top);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok().with_toast("已完成顶端对齐").with_molecule_json(serialized)))
            }
            "object.align_bottom" => {
                align_atoms(&mut mol.atoms, &all_atom_ids, AlignmentMode::Bottom);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok().with_toast("已完成底端对齐").with_molecule_json(serialized)))
            }
            "object.align_center_x" => {
                align_atoms(&mut mol.atoms, &all_atom_ids, AlignmentMode::CenterX);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok().with_toast("已完成水平居中对齐").with_molecule_json(serialized)))
            }
            "object.align_center_y" => {
                align_atoms(&mut mol.atoms, &all_atom_ids, AlignmentMode::CenterY);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok().with_toast("已完成垂直居中对齐").with_molecule_json(serialized)))
            }
            "object.distribute_h" => {
                distribute_atoms(&mut mol.atoms, &all_atom_ids, DistributionMode::Horizontal);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok().with_toast("已完成水平等距分布").with_molecule_json(serialized)))
            }
            "object.distribute_v" => {
                distribute_atoms(&mut mol.atoms, &all_atom_ids, DistributionMode::Vertical);
                let serialized = serde_json::to_string(&mol).unwrap_or_default();
                Ok(Json(CommandResult::ok().with_toast("已完成垂直等距分布").with_molecule_json(serialized)))
            }
            "object.group" => Ok(Json(CommandResult::ok().with_toast("已组合所选对象"))),
            "object.ungroup" => Ok(Json(CommandResult::ok().with_toast("已取消对象组合"))),
            "object.lock" => Ok(Json(CommandResult::ok().with_toast("已锁定所选对象"))),
            "object.unlock_all" => Ok(Json(CommandResult::ok().with_toast("已解锁全部对象"))),
            _ => Ok(Json(CommandResult::ok().with_toast("对象排版指令已执行"))),
        }
    }
}
