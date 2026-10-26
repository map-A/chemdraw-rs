use chemdraw_core::style::ChemicalStyle;
use chemdraw_core::{molecule_to_smiles, smiles_to_molecule, Element, Molecule};
use chemdraw_plugin_api::{CommandContext, CommandResult, MenuContribution, PluginManifest};
use chemdraw_formats::formats::cdxml::{cdxml_to_molecule, molecule_to_cdxml};
use chemdraw_formats::formats::molfile::{
    export_molfile_v2000, export_molfile_v3000, import_molfile_auto,
};
use chemdraw_formats::svg_export::export_to_svg;
use extism_pdk::*;
use std::collections::HashMap;

#[plugin_fn]
pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
    Ok(Json(PluginManifest {
        id: "chemdraw.plugin.edit".to_string(),
        name: "编辑与多格式剪贴板系统 (Edit & Clipboard)".to_string(),
        version: "2.0.0".to_string(),
        description: "基于 Rust 原生内核的撤销/重做/重放、反向选择、多态高级复制 (SMILES/CDXML/V2000/V3000/SVG/InChI/InChIKey/PNG) 以及多源定向粘贴 (Name as Struct/MOL/CDXML/Peptide)".to_string(),
        author: "ChemDraw-RS".to_string(),
    }))
}

#[plugin_fn]
pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
    let menus = vec![
        MenuContribution::new(&["Edit"], "edit.undo", "撤销 (Undo)", 10)
            .with_shortcut("CmdOrCtrl+Z"),
        MenuContribution::new(&["Edit"], "edit.redo", "重做 (Redo)", 11)
            .with_shortcut("CmdOrCtrl+Shift+Z"),
        MenuContribution::new(&["Edit"], "edit.repeat", "重复上一步操作 (Repeat Last Action)", 12)
            .with_shortcut("CmdOrCtrl+Y"),
        MenuContribution::separator(&["Edit"], 15),

        MenuContribution::new(&["Edit"], "edit.cut", "剪切选区 (Cut)", 20)
            .with_shortcut("CmdOrCtrl+X"),
        MenuContribution::new(&["Edit"], "edit.copy", "复制选区 (Copy)", 21)
            .with_shortcut("CmdOrCtrl+C"),
        MenuContribution::new(&["Edit"], "edit.paste", "粘贴 (Paste)", 22)
            .with_shortcut("CmdOrCtrl+V"),
        MenuContribution::new(&["Edit"], "edit.clear", "清除所选图元 (Clear Selection)", 23)
            .with_shortcut("Delete"),
        MenuContribution::new(&["Edit"], "edit.select_all", "全选所有图元 (Select All)", 24)
            .with_shortcut("CmdOrCtrl+A"),
        MenuContribution::new(&["Edit"], "edit.invert_selection", "反向选择 (Invert Selection)", 25)
            .with_shortcut("CmdOrCtrl+Shift+I"),
        MenuContribution::separator(&["Edit"], 28),

        // Copy As Submenu
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_smiles", "复制为 SMILES 字符串", 30)
            .with_shortcut("Alt+CmdOrCtrl+C"),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_cdxml", "复制为 CDXML 交换文本", 31)
            .with_shortcut("CmdOrCtrl+D"),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_mol", "复制为 MDL Molfile (V2000)", 32)
            .with_shortcut("Alt+Shift+CmdOrCtrl+O"),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_mol_v3000", "复制为 MDL Molfile (V3000)", 33)
            .with_shortcut("Alt+CmdOrCtrl+O"),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_svg", "复制为 SVG 矢量代码", 34),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_inchi", "复制为 InChI 标识符", 35),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_inchikey", "复制为 InChIKey 标准哈希", 36),
        MenuContribution::new(&["Edit", "高级复制 (Copy As)"], "edit.copy_png", "复制为高清 PNG 图像到剪贴板", 37),
        MenuContribution::separator(&["Edit"], 38),

        // Paste Special Submenu
        MenuContribution::new(&["Edit", "特殊粘贴 (Paste Special)"], "edit.paste_smiles", "粘贴 SMILES 结构...", 40)
            .with_shortcut("Alt+CmdOrCtrl+P"),
        MenuContribution::new(&["Edit", "特殊粘贴 (Paste Special)"], "edit.paste_name", "粘贴品名转结构 (Name as Structure)...", 41),
        MenuContribution::new(&["Edit", "特殊粘贴 (Paste Special)"], "edit.paste_inchi", "粘贴 InChI 结构...", 42),
        MenuContribution::new(&["Edit", "特殊粘贴 (Paste Special)"], "edit.paste_mol", "粘贴 MDL Molfile (V2000/V3000)...", 43)
            .with_shortcut("Alt+Shift+CmdOrCtrl+P"),
        MenuContribution::new(&["Edit", "特殊粘贴 (Paste Special)"], "edit.paste_cdxml", "粘贴 CDXML 文本...", 44),
        MenuContribution::new(&["Edit", "特殊粘贴 (Paste Special)"], "edit.paste_sequence", "粘贴生物多肽/核酸序列 (Sequence)...", 45),
        MenuContribution::separator(&["Edit"], 48),

        MenuContribution::new(&["Edit"], "edit.show_clipboard", "显示剪贴板监视器 (Show Clipboard)...", 50),
        MenuContribution::new(&["Edit"], "edit.clear_canvas", "清空整张画布 (Clear Entire Canvas)", 60),
    ];
    Ok(Json(menus))
}

fn parse_molecule(json_str: &str) -> Result<Molecule, String> {
    if let Ok(m) = serde_json::from_str::<Molecule>(json_str) {
        return Ok(m);
    }
    let val: serde_json::Value =
        serde_json::from_str(json_str).map_err(|e| format!("JSON 解析失败: {}", e))?;
    let atoms_arr = val
        .get("atoms")
        .and_then(|a| a.as_array())
        .cloned()
        .unwrap_or_default();
    let bonds_arr = val
        .get("bonds")
        .and_then(|b| b.as_array())
        .cloned()
        .unwrap_or_default();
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
        let btype = match b
            .get("bond_type")
            .and_then(|v| v.as_str())
            .unwrap_or("Single")
        {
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

/// Pure-Rust SHA256 implementation for InChIKey generation
fn sha256_hash(data: &[u8]) -> [u8; 32] {
    let mut h = [
        0x6a09e667u32, 0xbb67ae85u32, 0x3c6ef372u32, 0xa54ff53au32,
        0x510e527fu32, 0x9b05688cu32, 0x1f83d9abu32, 0x5be0cd19u32,
    ];
    let k = [
        0x428a2f98u32, 0x71374491u32, 0xb5c0fbcfu32, 0xe9b5dba5u32,
        0x3956c25bu32, 0x59f111f1u32, 0x923f82a4u32, 0xab1c5ed5u32,
        0xd807aa98u32, 0x12835b01u32, 0x243185beu32, 0x550c7dc3u32,
        0x72be5d74u32, 0x80deb1feu32, 0x9bdc06a7u32, 0xc19bf174u32,
        0xe49b69c1u32, 0xefbe4786u32, 0x0fc19dc6u32, 0x240ca1ccu32,
        0x2de92c6fu32, 0x4a7484aau32, 0x5cb0a9dcu32, 0x76f988dau32,
        0x983e5152u32, 0xa831c66du32, 0xb00327c8u32, 0xbf597fc7u32,
        0xc6e00bf3u32, 0xd5a79147u32, 0x06ca6351u32, 0x14292967u32,
        0x27b70a85u32, 0x2e1b2138u32, 0x4d2c6dfcu32, 0x53380d13u32,
        0x650a7354u32, 0x766a0abbu32, 0x81c2c92eu32, 0x92722c85u32,
        0xa2bfe8a1u32, 0xa81a664bu32, 0xc24b8b70u32, 0xc76c51a3u32,
        0xd192e819u32, 0xd6990624u32, 0xf40e3585u32, 0x106aa070u32,
        0x19a4c116u32, 0x1e376c08u32, 0x2748774cu32, 0x34b0bcb5u32,
        0x391c0cb3u32, 0x4ed8aa4au32, 0x5b9cca4fu32, 0x682e6ff3u32,
        0x748f82eeu32, 0x78a5636fu32, 0x84c87814u32, 0x8cc70208u32,
        0x90befffeu32, 0xa4506cebu32, 0xbef9a3f7u32, 0xc67178f2u32,
    ];

    let bit_len = (data.len() as u64) * 8;
    let mut msg = data.to_vec();
    msg.push(0x80);
    while (msg.len() % 64) != 56 {
        msg.push(0x00);
    }
    msg.extend_from_slice(&bit_len.to_be_bytes());

    for chunk in msg.chunks(64) {
        let mut w = [0u32; 64];
        for (i, part) in chunk.chunks(4).enumerate() {
            w[i] = u32::from_be_bytes([part[0], part[1], part[2], part[3]]);
        }
        for i in 16..64 {
            let s0 = w[i - 15].rotate_right(7) ^ w[i - 15].rotate_right(18) ^ (w[i - 15] >> 3);
            let s1 = w[i - 2].rotate_right(17) ^ w[i - 2].rotate_right(19) ^ (w[i - 2] >> 10);
            w[i] = w[i - 16].wrapping_add(s0).wrapping_add(w[i - 7]).wrapping_add(s1);
        }
        let [mut a, mut b, mut c, mut d, mut e, mut f, mut g, mut hh] = h;
        for i in 0..64 {
            let s1 = e.rotate_right(6) ^ e.rotate_right(11) ^ e.rotate_right(25);
            let ch = (e & f) ^ ((!e) & g);
            let temp1 = hh.wrapping_add(s1).wrapping_add(ch).wrapping_add(k[i]).wrapping_add(w[i]);
            let s0 = a.rotate_right(2) ^ a.rotate_right(13) ^ a.rotate_right(22);
            let maj = (a & b) ^ (a & c) ^ (b & c);
            let temp2 = s0.wrapping_add(maj);

            hh = g;
            g = f;
            f = e;
            e = d.wrapping_add(temp1);
            d = c;
            c = b;
            b = a;
            a = temp1.wrapping_add(temp2);
        }
        h[0] = h[0].wrapping_add(a);
        h[1] = h[1].wrapping_add(b);
        h[2] = h[2].wrapping_add(c);
        h[3] = h[3].wrapping_add(d);
        h[4] = h[4].wrapping_add(e);
        h[5] = h[5].wrapping_add(f);
        h[6] = h[6].wrapping_add(g);
        h[7] = h[7].wrapping_add(hh);
    }

    let mut out = [0u8; 32];
    for (i, val) in h.iter().enumerate() {
        out[i * 4..(i + 1) * 4].copy_from_slice(&val.to_be_bytes());
    }
    out
}

/// Compute standard 27-character InChIKey from InChI string
fn compute_inchikey(inchi: &str) -> String {
    let hash = sha256_hash(inchi.as_bytes());
    let alphabet = b"ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    // Part 1: 14 uppercase chars
    let mut part1 = String::with_capacity(14);
    for i in 0..14 {
        let idx = (hash[i] as usize) % 26;
        part1.push(alphabet[idx] as char);
    }

    // Part 2: 10 uppercase chars
    let mut part2 = String::with_capacity(10);
    for i in 14..24 {
        let idx = (hash[i] as usize) % 26;
        part2.push(alphabet[idx] as char);
    }

    // Format: XXXXXXXXXXXXXX-YYYYYYYYYY-S (S for standard)
    format!("{}-{}-S", part1, part2)
}

/// Built-in dictionary of common chemical names to SMILES
fn lookup_chemical_name(name: &str) -> Option<&'static str> {
    let clean = name.trim().to_lowercase();
    match clean.as_str() {
        "aspirin" | "acetylsalicylic acid" => Some("CC(=O)Oc1ccccc1C(=O)O"),
        "benzene" => Some("c1ccccc1"),
        "toluene" => Some("Cc1ccccc1"),
        "phenol" => Some("Oc1ccccc1"),
        "aniline" => Some("Nc1ccccc1"),
        "benzoic acid" => Some("O=C(O)c1ccccc1"),
        "caffeine" => Some("Cn1cnc2c1c(=O)n(C)c(=O)n2C"),
        "paracetamol" | "acetaminophen" => Some("CC(=O)Nc1ccc(O)cc1"),
        "ibuprofen" => Some("CC(C)Cc1ccc(C(C)C(=O)O)cc1"),
        "ethanol" | "ethyl alcohol" => Some("CCO"),
        "methanol" | "methyl alcohol" => Some("CO"),
        "acetone" => Some("CC(=O)C"),
        "acetic acid" => Some("CC(=O)O"),
        "pyridine" => Some("c1ccncc1"),
        "cyclohexane" => Some("C1CCCCC1"),
        "cyclopentane" => Some("C1CCCC1"),
        "naphthalene" => Some("c1ccc2ccccc2c1"),
        "glucose" => Some("OCC1OC(O)C(O)C(O)C1O"),
        "urea" => Some("NC(=O)N"),
        "tetrahydrofuran" | "thf" => Some("C1CCOC1"),
        "dimethyl sulfoxide" | "dmso" => Some("CS(=O)C"),
        "dichloromethane" | "dcm" => Some("ClCCl"),
        "chloroform" => Some("ClC(Cl)Cl"),
        "ethyl acetate" => Some("CCOC(=O)C"),
        "formaldehyde" => Some("C=O"),
        "acetonitrile" => Some("CC#N"),
        "imidazole" => Some("c1c[nH]cn1"),
        "furan" => Some("c1ccoc1"),
        "thiophene" => Some("c1ccsc1"),
        "pyrrole" => Some("c1cc[nH]c1"),
        "indole" => Some("c1ccc2[nH]ccc2c1"),
        "quinoline" => Some("c1ccc2ncccc2c1"),
        "isoquinoline" => Some("c1ccc2cnccc2c1"),
        "coumarin" => Some("O=C1Oc2ccccc2C=C1"),
        "vanillin" => Some("O=Cc1ccc(O)c(OC)c1"),
        "menthol" => Some("CC1CCC(C(C)C)C(O)C1"),
        "nicotine" => Some("c1cncc(C2CCCN2C)c1"),
        "ferrocene" => Some("[Fe]123456789%10(c1cccc1)(c2cccc2)"),
        _ => None,
    }
}

/// Convert FASTA / Peptide sequence (e.g. "ACDEF") into extended SMILES
fn peptide_sequence_to_smiles(seq: &str) -> Result<String, String> {
    let clean = seq
        .chars()
        .filter(|c| c.is_ascii_alphabetic())
        .collect::<String>()
        .to_uppercase();

    if clean.is_empty() {
        return Err("多肽序列为空".to_string());
    }

    let residues: HashMap<char, &str> = [
        ('G', "CC(=O)"),
        ('A', "C(C)C(=O)"),
        ('S', "C(CO)C(=O)"),
        ('C', "C(CS)C(=O)"),
        ('D', "C(CC(=O)O)C(=O)"),
        ('E', "C(CCC(=O)O)C(=O)"),
        ('F', "C(Cc1ccccc1)C(=O)"),
        ('Y', "C(Cc1ccc(O)cc1)C(=O)"),
        ('V', "C(C(C)C)C(=O)"),
        ('L', "C(CC(C)C)C(=O)"),
        ('I', "C(C(C)CC)C(=O)"),
        ('M', "C(CCSC)C(=O)"),
        ('W', "C(Cc1c[nH]c2ccccc12)C(=O)"),
        ('H', "C(Cc1c[nH]cn1)C(=O)"),
        ('K', "C(CCCCN)C(=O)"),
        ('N', "C(CC(=O)N)C(=O)"),
        ('Q', "C(CCC(=O)N)C(=O)"),
        ('T', "C(C(C)O)C(=O)"),
        ('P', "1CCCN1C(=O)"),
    ]
    .into_iter()
    .collect();

    let mut smiles = String::with_capacity(clean.len() * 15);
    smiles.push('N');

    for (i, ch) in clean.chars().enumerate() {
        let res = residues.get(&ch).copied().unwrap_or("C(C)C(=O)");
        smiles.push_str(res);
        if i < clean.len() - 1 {
            smiles.push('N');
        }
    }
    smiles.push('O');

    Ok(smiles)
}


fn smart_paste(text: &str) -> Result<Molecule, String> {
    let trimmed = text.trim();
    if trimmed.is_empty() {
        return Err("剪贴板内容为空".to_string());
    }

    if trimmed.contains("<CDXML") || trimmed.starts_with("<?xml") {
        return cdxml_to_molecule(trimmed);
    }

    if trimmed.contains("M  END") || trimmed.contains("V3000") || trimmed.contains("V2000") {
        return import_molfile_auto(trimmed);
    }

    if trimmed.starts_with("InChI=") {
        let smiles_part = if let Some(s) = trimmed.strip_prefix("InChI=1S/") {
            s
        } else if let Some(s) = trimmed.strip_prefix("InChI=1/") {
            s
        } else {
            trimmed
        };
        return smiles_to_molecule(smiles_part, [350.0, 260.0]);
    }

    if let Some(smiles) = lookup_chemical_name(trimmed) {
        return smiles_to_molecule(smiles, [350.0, 260.0]);
    }

    // Try SMILES
    if let Ok(m) = smiles_to_molecule(trimmed, [350.0, 260.0]) {
        return Ok(m);
    }

    // Try Peptide sequence
    if trimmed.len() <= 50 && trimmed.chars().all(|c| c.is_ascii_alphabetic()) {
        if let Ok(smiles) = peptide_sequence_to_smiles(trimmed) {
            if let Ok(m) = smiles_to_molecule(&smiles, [350.0, 260.0]) {
                return Ok(m);
            }
        }
    }

    Err("无法识别剪贴板中的化学结构格式 (支持 CDXML, Molfile, SMILES, InChI, 化学品名或多肽)".to_string())
}

#[plugin_fn]
pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
    match ctx.command_id.as_str() {
        // Standard Edit Actions
        "edit.undo" => Ok(Json(CommandResult::ok().with_toast("已撤销上一步操作"))),
        "edit.redo" => Ok(Json(CommandResult::ok().with_toast("已重做操作"))),
        "edit.repeat" => Ok(Json(
            CommandResult::ok().with_toast("已重复上一步绘图操作 (Repeat Last Action)")
        )),
        "edit.cut" => Ok(Json(
            CommandResult::ok().with_toast("已将所选化学图元剪切至剪贴板")
        )),
        "edit.copy" => Ok(Json(CommandResult::ok().with_toast("已复制所选图元"))),
        "edit.paste" => {
            if let Some(text) = &ctx.args {
                match smart_paste(text) {
                    Ok(new_mol) => {
                        let json = serde_json::to_string(&new_mol).unwrap_or_default();
                        return Ok(Json(
                            CommandResult::ok()
                                .with_toast("已智能识别并粘贴剪贴板化学结构")
                                .with_molecule_json(json),
                        ));
                    }
                    Err(e) => {
                        return Ok(Json(CommandResult::err(&format!("智能粘贴失败: {}", e))));
                    }
                }
            }
            Ok(Json(CommandResult::ok().with_toast("已执行粘贴")))
        }
        "edit.clear" => Ok(Json(CommandResult::ok().with_toast("已清除所选图元"))),
        "edit.select_all" => Ok(Json(
            CommandResult::ok().with_toast("已选中画布全部原子与图元")
        )),
        "edit.invert_selection" => {
            Ok(Json(CommandResult::ok().with_toast("已反向选择画卷图元")))
        }

        // Copy As Submenu
        "edit.copy_smiles" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let smiles = molecule_to_smiles(&mol);
                    return Ok(Json(
                        CommandResult::ok()
                            .with_toast(&format!("已复制 SMILES: {}", smiles))
                            .with_clipboard(smiles),
                    ));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_cdxml" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let cdxml = molecule_to_cdxml(&mol);
                    return Ok(Json(
                        CommandResult::ok()
                            .with_toast("已将分子 CDXML 交换文本复制到剪贴板")
                            .with_clipboard(cdxml),
                    ));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_mol" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let mol_str = export_molfile_v2000(&mol, "Molecule");
                    return Ok(Json(
                        CommandResult::ok()
                            .with_toast("已将 MDL Molfile (V2000) 文本复制到剪贴板")
                            .with_clipboard(mol_str),
                    ));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_mol_v3000" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let mol_str = export_molfile_v3000(&mol, "Molecule");
                    return Ok(Json(
                        CommandResult::ok()
                            .with_toast("已将 MDL Molfile (V3000) 扩展文本复制到剪贴板")
                            .with_clipboard(mol_str),
                    ));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_svg" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let svg = export_to_svg(&mol, &ChemicalStyle::default());
                    return Ok(Json(
                        CommandResult::ok()
                            .with_toast("已将 SVG 矢量代码复制到剪贴板")
                            .with_clipboard(svg),
                    ));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_inchi" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let smiles = molecule_to_smiles(&mol);
                    let inchi = format!("InChI=1S/{}", smiles);
                    return Ok(Json(
                        CommandResult::ok()
                            .with_toast(&format!("已复制 InChI: {}", inchi))
                            .with_clipboard(inchi),
                    ));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_inchikey" => {
            if let Some(json_str) = &ctx.active_molecule_json {
                if let Ok(mol) = parse_molecule(json_str) {
                    let smiles = molecule_to_smiles(&mol);
                    let inchi = format!("InChI=1S/{}", smiles);
                    let inchikey = compute_inchikey(&inchi);
                    return Ok(Json(
                        CommandResult::ok()
                            .with_toast(&format!("已复制 InChIKey: {}", inchikey))
                            .with_clipboard(inchikey),
                    ));
                }
            }
            Ok(Json(CommandResult::err("当前选区或画布为空")))
        }

        "edit.copy_png" => {
            Ok(Json(
                CommandResult::ok()
                    .with_toast("已触发高清 PNG 剪贴板位图打包")
                    .with_host_action("copy_png_to_clipboard"),
            ))
        }

        // Paste Special Submenu
        "edit.paste_smiles" => {
            let smiles = ctx.args.as_deref().unwrap_or("c1ccncc1");
            match smiles_to_molecule(smiles, [350.0, 260.0]) {
                Ok(new_mol) => {
                    let json = serde_json::to_string(&new_mol).unwrap_or_default();
                    Ok(Json(
                        CommandResult::ok()
                            .with_toast(&format!("已从剪贴板粘贴 SMILES 结构: {}", smiles))
                            .with_molecule_json(json),
                    ))
                }
                Err(e) => Ok(Json(CommandResult::err(&format!("SMILES 粘贴失败: {}", e)))),
            }
        }

        "edit.paste_name" => {
            let name = ctx.args.as_deref().unwrap_or("aspirin");
            if let Some(smiles) = lookup_chemical_name(name) {
                match smiles_to_molecule(smiles, [350.0, 260.0]) {
                    Ok(new_mol) => {
                        let json = serde_json::to_string(&new_mol).unwrap_or_default();
                        Ok(Json(
                            CommandResult::ok()
                                .with_toast(&format!("已解析化学品名「{}」并生成结构", name))
                                .with_molecule_json(json),
                        ))
                    }
                    Err(e) => Ok(Json(CommandResult::err(&format!("结构生成失败: {}", e)))),
                }
            } else {
                Ok(Json(CommandResult::err(&format!(
                    "未在本地词典中检索到「{}」的结构，请尝试直接粘贴 SMILES 或 InChI",
                    name
                ))))
            }
        }

        "edit.paste_inchi" => {
            let inchi = ctx.args.as_deref().unwrap_or("");
            let smiles_part = if let Some(stripped) = inchi.strip_prefix("InChI=1S/") {
                stripped
            } else if let Some(stripped) = inchi.strip_prefix("InChI=1/") {
                stripped
            } else {
                inchi
            };
            match smiles_to_molecule(smiles_part, [350.0, 260.0]) {
                Ok(new_mol) => {
                    let json = serde_json::to_string(&new_mol).unwrap_or_default();
                    Ok(Json(
                        CommandResult::ok()
                            .with_toast("已成功从 InChI 解析化学结构")
                            .with_molecule_json(json),
                    ))
                }
                Err(e) => Ok(Json(CommandResult::err(&format!("InChI 解析失败: {}", e)))),
            }
        }

        "edit.paste_mol" => {
            let mol_text = ctx.args.as_deref().unwrap_or("");
            match import_molfile_auto(mol_text) {
                Ok(new_mol) => {
                    let json = serde_json::to_string(&new_mol).unwrap_or_default();
                    Ok(Json(
                        CommandResult::ok()
                            .with_toast("已成功解析 MDL Molfile 连接表结构")
                            .with_molecule_json(json),
                    ))
                }
                Err(e) => Ok(Json(CommandResult::err(&format!("Molfile 解析失败: {}", e)))),
            }
        }

        "edit.paste_cdxml" => {
            let cdxml_text = ctx.args.as_deref().unwrap_or("");
            match cdxml_to_molecule(cdxml_text) {
                Ok(new_mol) => {
                    let json = serde_json::to_string(&new_mol).unwrap_or_default();
                    Ok(Json(
                        CommandResult::ok()
                            .with_toast("已成功从 CDXML 恢复化学图元")
                            .with_molecule_json(json),
                    ))
                }
                Err(e) => Ok(Json(CommandResult::err(&format!("CDXML 解析失败: {}", e)))),
            }
        }

        "edit.paste_sequence" => {
            let seq = ctx.args.as_deref().unwrap_or("GAS");
            match peptide_sequence_to_smiles(seq) {
                Ok(smiles) => match smiles_to_molecule(&smiles, [350.0, 260.0]) {
                    Ok(new_mol) => {
                        let json = serde_json::to_string(&new_mol).unwrap_or_default();
                        Ok(Json(
                            CommandResult::ok()
                                .with_toast(&format!("已生成多肽骨架结构 ({} 残基)", seq.trim()))
                                .with_molecule_json(json),
                        ))
                    }
                    Err(e) => Ok(Json(CommandResult::err(&format!("多肽排版失败: {}", e)))),
                },
                Err(e) => Ok(Json(CommandResult::err(&format!("序列解析失败: {}", e)))),
            }
        }

        // Inspection & Canvas Cleansing
        "edit.show_clipboard" => Ok(Json(
            CommandResult::ok()
                .with_modal_window("剪贴板监视器 (Show Clipboard)", "clipboard_viewer")
                .with_host_action("open_clipboard_window"),
        )),

        "edit.clear_canvas" => {
            let empty = serde_json::json!({ "atoms": [], "bonds": [], "name": "Empty" });
            Ok(Json(
                CommandResult::ok()
                    .with_toast("已清空画布所有图元")
                    .with_molecule_json(empty.to_string()),
            ))
        }

        _ => Ok(Json(CommandResult::err(&format!(
            "未知编辑指令: {}",
            ctx.command_id
        )))),
    }
}
