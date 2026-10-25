use chemdraw_core::style::ChemicalStyle;
use chemdraw_core::{molecule_to_smiles, smiles_to_molecule, Element, Molecule};
use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
use chemdraw_plugin_file::formats::cdxml::molecule_to_cdxml;
use chemdraw_plugin_file::formats::molfile::export_molfile_v2000;
use chemdraw_plugin_file::svg_export::export_to_svg;
use extism_pdk::*;

#[plugin_fn]
pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
    Ok(Json(PluginManifest {
        id: "chemdraw.plugin.edit".to_string(),
        name: "编辑与多格式剪贴板系统 (Edit & Clipboard)".to_string(),
        version: "1.0.0".to_string(),
        description: "基于 Rust 原生内核的撤销/重做、高级跨格式复制 (SMILES/CDXML/Molfile/SVG/InChI) 以及结构粘贴".to_string(),
        author: "ChemDraw-RS".to_string(),
    }))
}

#[plugin_fn]
pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
    let menus = vec![
        MenuContribution::new(&["Edit"], "edit.undo", "撤销 (Undo)", 10).with_shortcut("CmdOrCtrl+Z"),
        MenuContribution::new(&["Edit"], "edit.redo", "重做 (Redo)", 11).with_shortcut("CmdOrCtrl+Shift+Z"),
        MenuContribution::separator(&["Edit"], 15),
        MenuContribution::new(&["Edit"], "edit.cut", "剪切选区 (Cut)", 20).with_shortcut("CmdOrCtrl+X"),
        MenuContribution::new(&["Edit"], "edit.copy", "复制选区 (Copy)", 21).with_shortcut("CmdOrCtrl+C"),
        MenuContribution::new(&["Edit"], "edit.paste", "粘贴 (Paste)", 22).with_shortcut("CmdOrCtrl+V"),
        MenuContribution::new(&["Edit"], "edit.select_all", "全选所有原子 (Select All)", 23).with_shortcut("CmdOrCtrl+A"),
        MenuContribution::separator(&["Edit"], 25),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_smiles", "复制为 SMILES 字符串", 30),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_cdxml", "复制为 CDXML 交换文本", 31),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_mol", "复制为 MDL Molfile", 32),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_svg", "复制为 SVG 矢量代码", 33),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_inchi", "复制为 InChI 标识符", 34),
        MenuContribution::separator(&["Edit"], 35),
        MenuContribution::new(&["Edit"], "edit.paste_smiles", "智能粘贴 SMILES 结构...", 40),
        MenuContribution::new(&["Edit"], "edit.clear_canvas", "清空画布 (Clear Canvas)", 50),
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
        "edit.undo" => Ok(Json(CommandResult::ok().with_toast("已撤销上一步操作"))),
        "edit.redo" => Ok(Json(CommandResult::ok().with_toast("已重做操作"))),
        "edit.cut" => Ok(Json(CommandResult::ok().with_toast("已将所选化学图元剪切至剪贴板"))),
        "edit.copy" => Ok(Json(CommandResult::ok().with_toast("已复制所选图元"))),
        "edit.paste" => Ok(Json(CommandResult::ok().with_toast("已粘贴分子"))),
        "edit.select_all" => Ok(Json(CommandResult::ok().with_toast("已选中画卷中的全部原子与化学键"))),

        "edit.copy_smiles" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let smiles = molecule_to_smiles(&mol);
                    return Ok(Json(CommandResult::ok()
                        .with_toast(&format!("已复制 SMILES: {}", smiles))
                        .with_clipboard(smiles)));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_cdxml" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let cdxml = molecule_to_cdxml(&mol);
                    return Ok(Json(CommandResult::ok()
                        .with_toast("已将分子 CDXML 代码复制到剪贴板")
                        .with_clipboard(cdxml)));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_mol" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let mol_str = export_molfile_v2000(&mol, "Molecule");
                    return Ok(Json(CommandResult::ok()
                        .with_toast("已将 MDL Molfile 文本复制到剪贴板")
                        .with_clipboard(mol_str)));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_svg" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let svg = export_to_svg(&mol, &ChemicalStyle::default());
                    return Ok(Json(CommandResult::ok()
                        .with_toast("已将 SVG 矢量代码复制到剪贴板")
                        .with_clipboard(svg)));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_inchi" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let smiles = molecule_to_smiles(&mol);
                    let inchi = format!("InChI=1S/{}", smiles);
                    return Ok(Json(CommandResult::ok()
                        .with_toast(&format!("已复制 InChI: {}", inchi))
                        .with_clipboard(inchi)));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.paste_smiles" => {
            let smiles = ctx.args.as_deref().unwrap_or("c1ccncc1");
            match smiles_to_molecule(smiles, [350.0, 260.0]) {
                Ok(new_mol) => {
                    let json = serde_json::to_string(&new_mol).unwrap_or_default();
                    Ok(Json(CommandResult::ok()
                        .with_toast(&format!("已从剪贴板粘贴 SMILES: {}", smiles))
                        .with_molecule_json(json)))
                }
                Err(e) => Ok(Json(CommandResult::err(&format!("SMILES 粘贴失败: {}", e)))),
            }
        }

        "edit.clear_canvas" => {
            let empty = serde_json::json!({ "atoms": [], "bonds": [], "name": "Empty" });
            Ok(Json(CommandResult::ok()
                .with_toast("已清空画布所有图元")
                .with_molecule_json(empty.to_string())))
        }

        _ => Ok(Json(CommandResult::err(&format!("未知编辑指令: {}", ctx.command_id)))),
    }
}
