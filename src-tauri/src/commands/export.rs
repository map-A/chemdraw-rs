use chemdraw_rs::chem::Molecule;

pub type CdxmlRenderOutput = chemdraw_bridge::history::DocumentRasterDto;

#[tauri::command]
pub fn export_binary_format(mol: Molecule, format: String) -> Result<Vec<u8>, String> {
    match format.to_lowercase().as_str() {
        "cdx" | "xcdx" => Err(format!("格式 {} 已弃用，请使用 CDXML 或 Molfile 导出", format)),
        "png" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            chemdraw_rs::features::export_to_png(&mol, &style, 300, true).map_err(|e| e.to_string())
        }
        "pdf" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            let page = chemdraw_rs::features::PageSetup::default();
            chemdraw_rs::features::export_to_pdf(&mol, &style, &page)
        }
        _ => Err(format!("不支持的二进制导出格式: {}", format)),
    }
}

#[tauri::command]
pub fn import_binary_format(_bytes: Vec<u8>, format: String) -> Result<Molecule, String> {
    match format.to_lowercase().as_str() {
        "cdx" | "xcdx" => Err(format!("格式 {} 已弃用，请使用 CDXML 或 Molfile 导入", format)),
        _ => Err(format!("不支持的二进制导入格式: {}", format)),
    }
}

#[tauri::command]
pub fn render_cdxml_native_image(xml: String, dpi: Option<u32>) -> Result<CdxmlRenderOutput, String> {
    let mut doc = chemdraw_bridge::cdxml::parser::parse_cdxml_document(&xml)
        .map_err(|e| format!("解析 CDXML 失败: {:?}", e))?;
    doc.raw_xml = Some(xml.clone());
    let bounds = chemdraw_bridge::export::cdxml::compute_document_logical_bounds(&doc);
    let page_bounds = doc.page.bounds;
    let dpi_val = dpi.unwrap_or(144);
    let png_bytes = chemdraw_bridge::render::export_cdxml_to_png(&doc, dpi_val, true)
        .map_err(|e| format!("CDXML 渲染失败: {:?}", e))?;

    let scale = if dpi_val > 0 { dpi_val as f32 / 72.0 } else { 2.0 };
    let (png_w, png_h) = if png_bytes.len() >= 24 && &png_bytes[12..16] == b"IHDR" {
        let w = u32::from_be_bytes([png_bytes[16], png_bytes[17], png_bytes[18], png_bytes[19]]) as f32;
        let h = u32::from_be_bytes([png_bytes[20], png_bytes[21], png_bytes[22], png_bytes[23]]) as f32;
        (w, h)
    } else {
        let w = (bounds[2] - bounds[0]).max(1.0) * scale;
        let h = (bounds[3] - bounds[1]).max(1.0) * scale;
        (w, h)
    };
    let img_w_pt = png_w / scale;
    let img_h_pt = png_h / scale;
    let center_x = (bounds[0] + bounds[2]) * 0.5;
    let center_y = (bounds[1] + bounds[3]) * 0.5;
    let rendered_bounds = [
        center_x - img_w_pt * 0.5,
        center_y - img_h_pt * 0.5,
        center_x + img_w_pt * 0.5,
        center_y + img_h_pt * 0.5,
    ];

    Ok(CdxmlRenderOutput {
        png_bytes,
        bounds: rendered_bounds,
        page_bounds,
        cdxml: Some(xml),
    })
}

#[tauri::command]
pub fn render_molecule_native_image(molecule: chemdraw_bridge::Molecule, dpi: Option<u32>) -> Result<CdxmlRenderOutput, String> {
    if molecule.atoms.is_empty()
        && molecule.shapes.is_empty()
        && molecule.texts.is_empty()
        && molecule.arrows.is_empty()
        && molecule.brackets.is_empty()
    {
        return Err("Empty molecule".to_string());
    }
    let xml = chemdraw_bridge::molecule_to_cdxml(&molecule);
    render_cdxml_native_image(xml, dpi)
}

#[tauri::command]
pub fn render_cdxml_native_svg(xml: String) -> Result<String, String> {
    let mut doc = chemdraw_bridge::cdxml::parser::parse_cdxml_document(&xml)
        .map_err(|e| format!("解析 CDXML 失败: {:?}", e))?;
    doc.raw_xml = Some(xml.clone());
    chemdraw_bridge::render::export_cdxml_to_svg(&doc, 72, true)
        .or_else(|_| {
            let mol = chemdraw_bridge::cdxml_to_molecule(&xml)?;
            chemdraw_bridge::export_to_svg_native(&mol)
                .or_else(|_| Ok::<String, chemdraw_bridge::BridgeError>(chemdraw_bridge::export_to_svg(&mol, &chemdraw_bridge::ChemicalStyle::default())))
        })
        .map_err(|e: chemdraw_bridge::BridgeError| format!("CDXML SVG 导出失败: {:?}", e))
}

#[tauri::command]
pub fn parse_cdxml_structure(xml: String) -> Result<Molecule, String> {
    chemdraw_bridge::cdxml_to_molecule(&xml)
        .map_err(|e| format!("解析 CDXML 结构失败: {}", e))
}

#[tauri::command]
pub fn convert_format_to_xcdx(_bytes: Vec<u8>, _from_format: String) -> Result<Vec<u8>, String> {
    Err("XCDX 格式已弃用，请使用 CDXML 或 Molfile".to_string())
}

#[tauri::command]
pub fn convert_xcdx_to_format(_xcdx_bytes: Vec<u8>, _to_format: String) -> Result<Vec<u8>, String> {
    Err("XCDX 格式已弃用，请使用 CDXML 或 Molfile".to_string())
}

#[tauri::command]
pub fn unpack_plugin_zip(zip_bytes: Vec<u8>) -> Result<chemdraw_rs::features::PluginPackage, String> {
    chemdraw_rs::features::unpack_plugin_package(&zip_bytes)
}

#[tauri::command]
pub fn import_plugin_zip_dialog() -> Result<Option<chemdraw_rs::features::PluginPackage>, String> {
    let file = rfd::FileDialog::new()
        .add_filter("ChemDraw 插件扩展包 (*.zip, *.cdxpkg)", &["zip", "cdxpkg"])
        .pick_file();

    match file {
        Some(path) => {
            let bytes = std::fs::read(&path)
                .map_err(|e| format!("读取插件文件失败: {}", e))?;
            let package = chemdraw_rs::features::unpack_plugin_package(&bytes)?;
            Ok(Some(package))
        }
        None => Ok(None),
    }
}

#[tauri::command]
pub fn generate_sample_peptide_plugin_zip() -> Result<Vec<u8>, String> {
    let manifest = r#"{
  "id": "chemdraw.plugin.polymorph_monomers",
  "name": "多肽与多态单体库 (Peptide & Polymorph Monomers)",
  "version": "1.0.0",
  "description": "20 种天然氨基酸单体、D-对映多态构型单体与非天然氨基酸快速构建工具栏",
  "author": "ChemDraw-RS Community",
  "type": "toolbar",
  "toolbar": {
    "id": "polymorph_monomers",
    "title": "多肽/多态单体库",
    "category": "standard",
    "dock": "floating",
    "pos": { "x": 260, "y": 140 }
  },
  "monomers": [
    { "id": "Ala", "name": "L-丙氨酸 (Alanine)", "code": "A", "type": "natural", "color": "bg-emerald-50 text-emerald-700 border-emerald-300", "smiles": "CC(C(=O)O)N" },
    { "id": "Cys", "name": "L-半胱氨酸 (Cysteine)", "code": "C", "type": "natural", "color": "bg-amber-50 text-amber-700 border-amber-300", "smiles": "C(C(C(=O)O)N)S" },
    { "id": "Asp", "name": "L-天冬氨酸 (Aspartate)", "code": "D", "type": "natural", "color": "bg-red-50 text-red-700 border-red-300", "smiles": "C(C(C(=O)O)N)C(=O)O" },
    { "id": "Glu", "name": "L-谷氨酸 (Glutamate)", "code": "E", "type": "natural", "color": "bg-rose-50 text-rose-700 border-rose-300", "smiles": "C(CC(=O)O)C(C(=O)O)N" },
    { "id": "Phe", "name": "L-苯丙氨酸 (Phenylalanine)", "code": "F", "type": "natural", "color": "bg-blue-50 text-blue-700 border-blue-300", "smiles": "C1=CC=C(C=C1)CC(C(=O)O)N" },
    { "id": "Gly", "name": "甘氨酸 (Glycine)", "code": "G", "type": "natural", "color": "bg-slate-50 text-slate-700 border-slate-300", "smiles": "C(C(=O)O)N" },
    { "id": "His", "name": "L-组氨酸 (Histidine)", "code": "H", "type": "natural", "color": "bg-purple-50 text-purple-700 border-purple-300", "smiles": "C1=C(NC=N1)CC(C(=O)O)N" },
    { "id": "Ile", "name": "L-异亮氨酸 (Isoleucine)", "code": "I", "type": "natural", "color": "bg-teal-50 text-teal-700 border-teal-300", "smiles": "CCC(C)C(C(=O)O)N" },
    { "id": "Lys", "name": "L-赖氨酸 (Lysine)", "code": "K", "type": "natural", "color": "bg-sky-50 text-sky-700 border-sky-300", "smiles": "C(CCN)CC(C(=O)O)N" },
    { "id": "Leu", "name": "L-亮氨酸 (Leucine)", "code": "L", "type": "natural", "color": "bg-cyan-50 text-cyan-700 border-cyan-300", "smiles": "CC(C)CC(C(=O)O)N" },
    { "id": "Met", "name": "L-甲硫氨酸 (Methionine)", "code": "M", "type": "natural", "color": "bg-orange-50 text-orange-700 border-orange-300", "smiles": "CSCCC(C(=O)O)N" },
    { "id": "Asn", "name": "L-天冬酰胺 (Asparagine)", "code": "N", "type": "natural", "color": "bg-pink-50 text-pink-700 border-pink-300", "smiles": "C(C(C(=O)O)N)C(=O)N" },
    { "id": "Pro", "name": "L-脯氨酸 (Proline)", "code": "P", "type": "natural", "color": "bg-violet-50 text-violet-700 border-violet-300", "smiles": "C1CC(NC1)C(=O)O" },
    { "id": "Gln", "name": "L-谷氨酰胺 (Glutamine)", "code": "Q", "type": "natural", "color": "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-300", "smiles": "C(CC(=O)N)C(C(=O)O)N" },
    { "id": "Arg", "name": "L-精氨酸 (Arginine)", "code": "R", "type": "natural", "color": "bg-indigo-50 text-indigo-700 border-indigo-300", "smiles": "C(CC(C(=O)O)N)CN=C(N)N" },
    { "id": "Ser", "name": "L-丝氨酸 (Serine)", "code": "S", "type": "natural", "color": "bg-lime-50 text-lime-700 border-lime-300", "smiles": "C(C(C(=O)O)N)O" },
    { "id": "Thr", "name": "L-苏氨酸 (Threonine)", "code": "T", "type": "natural", "color": "bg-emerald-50 text-emerald-700 border-emerald-300", "smiles": "CC(C(C(=O)O)N)O" },
    { "id": "Val", "name": "L-缬氨酸 (Valine)", "code": "V", "type": "natural", "color": "bg-yellow-50 text-yellow-700 border-yellow-300", "smiles": "CC(C)C(C(=O)O)N" },
    { "id": "Trp", "name": "L-色氨酸 (Tryptophan)", "code": "W", "type": "natural", "color": "bg-stone-50 text-stone-700 border-stone-300", "smiles": "C1=CC=C2C(=C1)C(=CN2)CC(C(=O)O)N" },
    { "id": "Tyr", "name": "L-酪氨酸 (Tyrosine)", "code": "Y", "type": "natural", "color": "bg-amber-50 text-amber-700 border-amber-300", "smiles": "C1=CC(=CC=C1CC(C(=O)O)N)O" },
    { "id": "D-Ala", "name": "D-丙氨酸 (D-Alanine 对映异构)", "code": "d-A", "type": "polymorph", "color": "bg-purple-100 text-purple-800 border-purple-400 font-bold", "smiles": "C[C@@H](C(=O)O)N" },
    { "id": "D-Phe", "name": "D-苯丙氨酸 (D-Phenylalanine 对映异构)", "code": "d-F", "type": "polymorph", "color": "bg-purple-100 text-purple-800 border-purple-400 font-bold", "smiles": "C1=CC=C(C=C1)C[C@@H](C(=O)O)N" },
    { "id": "D-Ser", "name": "D-丝氨酸 (D-Serine 对映异构)", "code": "d-S", "type": "polymorph", "color": "bg-purple-100 text-purple-800 border-purple-400 font-bold", "smiles": "C([C@@H](C(=O)O)N)O" },
    { "id": "D-Leu", "name": "D-亮氨酸 (D-Leucine 对映异构)", "code": "d-L", "type": "polymorph", "color": "bg-purple-100 text-purple-800 border-purple-400 font-bold", "smiles": "CC(C)C[C@@H](C(=O)O)N" },
    { "id": "Aib", "name": "2-氨基异丁酸 (Aib 非天然)", "code": "Aib", "type": "unnatural", "color": "bg-indigo-100 text-indigo-800 border-indigo-400 font-bold", "smiles": "CC(C)(C(=O)O)N" },
    { "id": "Nle", "name": "正亮氨酸 (Norleucine 非天然)", "code": "Nle", "type": "unnatural", "color": "bg-sky-100 text-sky-800 border-sky-400 font-bold", "smiles": "CCCCC(C(=O)O)N" },
    { "id": "b-Ala", "name": "β-丙氨酸 (Beta-Alanine)", "code": "βA", "type": "unnatural", "color": "bg-teal-100 text-teal-800 border-teal-400 font-bold", "smiles": "NCCC(=O)O" },
    { "id": "GABA", "name": "γ-氨基丁酸 (GABA)", "code": "GABA", "type": "unnatural", "color": "bg-rose-100 text-rose-800 border-rose-400 font-bold", "smiles": "NCCCC(=O)O" },
    { "id": "Orn", "name": "鸟氨酸 (Ornithine)", "code": "Orn", "type": "unnatural", "color": "bg-amber-100 text-amber-800 border-amber-400 font-bold", "smiles": "C(CCN)C(C(=O)O)N" }
  ]
}"#;

    let mut files = std::collections::HashMap::new();
    files.insert(
        "README.md".to_string(),
        "# 多肽与多态单体库插件\n此插件包含了 20 种天然氨基酸、D-构型多态对映异构体与非天然氨基酸单体。".to_string(),
    );

    chemdraw_rs::features::pack_plugin_package(manifest, &files)
}
