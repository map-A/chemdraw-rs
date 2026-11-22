mod wasm_host;
pub mod python_runtime;
use chemdraw_rs::chem::{BondType, Molecule};
use chemdraw_rs::storage::{
    CustomTemplateRecord, Database, DocumentIndexRecord, LanceVectorStore, SessionDraftRecord,
    VectorHit, VectorMetadata, VectorStore,
};
use std::sync::{Arc, Mutex};
use tauri::Emitter;

static DB_INSTANCE: Mutex<Option<Arc<Database>>> = Mutex::new(None);
static LANCE_INSTANCE: tokio::sync::Mutex<Option<Arc<LanceVectorStore>>> =
    tokio::sync::Mutex::const_new(None);

fn get_db() -> Result<Arc<Database>, String> {
    let mut lock = DB_INSTANCE.lock().map_err(|e| e.to_string())?;
    if let Some(ref db) = *lock {
        return Ok(db.clone());
    }
    let db = Database::open_default().map_err(|e| format!("初始化 SQLite 数据库失败: {}", e))?;
    let arc = Arc::new(db);
    *lock = Some(arc.clone());
    Ok(arc)
}

async fn get_lance() -> Result<Arc<LanceVectorStore>, String> {
    let mut lock = LANCE_INSTANCE.lock().await;
    if let Some(ref lance) = *lock {
        return Ok(lance.clone());
    }
    let lance = LanceVectorStore::open_default()
        .await
        .map_err(|e| format!("初始化 LanceDB 向量库失败: {}", e))?;
    let arc = Arc::new(lance);
    *lock = Some(arc.clone());
    Ok(arc)
}

fn compute_chemical_embedding(mol: &Molecule) -> Vec<f32> {
    let mut vec = vec![0.0f32; 768];
    if mol.atoms.is_empty() {
        return vec;
    }
    for atom in &mol.atoms {
        let h1 = ((atom.element_enum().atomic_number() as usize) * 31) % 768;
        vec[h1] += 1.0;
        let h2 = ((atom.element_enum().symbol().as_bytes().iter().map(|&b| b as usize).sum::<usize>()) * 59) % 768;
        vec[h2] += 0.5;
    }
    for bond in &mol.bonds {
        let btype_val = match bond.bond_type {
            BondType::Single => 1,
            BondType::Double | BondType::DoubleEither => 2,
            BondType::Triple => 3,
            BondType::Aromatic => 4,
            BondType::Wedge => 5,
            BondType::Hash | BondType::HashParallel => 6,
            BondType::Quadruple => 7,
            BondType::HashedLine => 8,
            BondType::Bold => 9,
            BondType::Wavy => 10,
            BondType::Dative => 11,
            BondType::HollowWedge => 12,
        };
        let h = (bond.source * 17 + bond.target * 37 + btype_val * 73) % 768;
        vec[h] += 1.0;
    }
    let norm_sq: f32 = vec.iter().map(|&x| x * x).sum();
    if norm_sq > 0.0 {
        let norm = norm_sq.sqrt();
        for x in &mut vec {
            *x /= norm;
        }
    }
    vec
}

#[tauri::command]
fn export_binary_format(mol: Molecule, format: String) -> Result<Vec<u8>, String> {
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
fn import_binary_format(_bytes: Vec<u8>, format: String) -> Result<Molecule, String> {
    match format.to_lowercase().as_str() {
        "cdx" | "xcdx" => Err(format!("格式 {} 已弃用，请使用 CDXML 或 Molfile 导入", format)),
        _ => Err(format!("不支持的二进制导入格式: {}", format)),
    }
}

pub type CdxmlRenderOutput = chemdraw_bridge::history::DocumentRasterDto;

#[tauri::command]
fn render_cdxml_native_image(xml: String, dpi: Option<u32>) -> Result<CdxmlRenderOutput, String> {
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
fn render_molecule_native_image(molecule: chemdraw_bridge::Molecule, dpi: Option<u32>) -> Result<CdxmlRenderOutput, String> {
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
fn render_cdxml_native_svg(xml: String) -> Result<String, String> {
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
fn parse_cdxml_structure(xml: String) -> Result<Molecule, String> {
    chemdraw_bridge::cdxml_to_molecule(&xml)
        .map_err(|e| format!("解析 CDXML 结构失败: {}", e))
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct WorkspaceNode {
    pub id: String,
    pub name: String,
    pub path: String,
    #[serde(rename = "type")]
    pub node_type: String,
    pub parent_id: Option<String>,
    pub format: Option<String>,
    pub size: Option<u64>,
    pub children: Option<Vec<WorkspaceNode>>,
}

fn scan_dir_recursive(
    path: &std::path::Path,
    depth: usize,
    max_depth: usize,
    parent_id: Option<String>,
) -> Option<WorkspaceNode> {
    let name = path.file_name()?.to_string_lossy().to_string();
    if name.starts_with('.') || name == "node_modules" || name == "target" || name == "dist" || name == ".gemini" {
        return None;
    }
    let full_path = path.to_string_lossy().to_string();
    let id = format!("ws_{}", full_path.replace(['/', '\\', ' ', '.'], "_"));

    if path.is_dir() {
        let mut children = Vec::new();
        if depth < max_depth {
            if let Ok(entries) = std::fs::read_dir(path) {
                let mut dir_entries: Vec<std::path::PathBuf> = entries
                    .filter_map(|e| e.ok().map(|ent| ent.path()))
                    .collect();

                dir_entries.sort_by(|a, b| {
                    let a_is_dir = a.is_dir();
                    let b_is_dir = b.is_dir();
                    if a_is_dir != b_is_dir {
                        b_is_dir.cmp(&a_is_dir)
                    } else {
                        a.file_name().cmp(&b.file_name())
                    }
                });

                for entry_path in dir_entries {
                    if let Some(child_node) =
                        scan_dir_recursive(&entry_path, depth + 1, max_depth, Some(id.clone()))
                    {
                        children.push(child_node);
                    }
                }
            }
        }
        Some(WorkspaceNode {
            id,
            name,
            path: full_path,
            node_type: "folder".to_string(),
            parent_id,
            format: None,
            size: None,
            children: Some(children),
        })
    } else {
        let ext = path.extension().map(|e| e.to_string_lossy().to_lowercase());
        let format = match ext.as_deref() {
            Some("cdxml") => Some("cdxml".to_string()),
            Some("cdx") => Some("cdx".to_string()),
            Some("xcdx") => Some("xcdx".to_string()),
            Some("mol") | Some("sdf") => Some("mol".to_string()),
            Some("smi") | Some("smiles") => Some("smiles".to_string()),
            Some("json") => Some("json".to_string()),
            Some("svg") => Some("svg".to_string()),
            Some("png") | Some("jpg") | Some("jpeg") => Some("png".to_string()),
            Some(other) => Some(other.to_string()),
            None => None,
        };
        let size = path.metadata().ok().map(|m| m.len());

        Some(WorkspaceNode {
            id,
            name,
            path: full_path,
            node_type: "file".to_string(),
            parent_id,
            format,
            size,
            children: None,
        })
    }
}

#[tauri::command]
fn open_folder_dialog() -> Result<Option<String>, String> {
    let folder = rfd::FileDialog::new()
        .set_title("选择工作区目录")
        .pick_folder();
    Ok(folder.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
fn open_file_dialog() -> Result<Option<String>, String> {
    let file = rfd::FileDialog::new()
        .set_title("选择化学绘图文件")
        .add_filter("化学文件 (*.cdxml, *.cdx, *.xcdx, *.mol, *.smi, *.json)", &["cdxml", "cdx", "xcdx", "mol", "smi", "json"])
        .add_filter("所有文件 (*.*)", &["*"])
        .pick_file();
    Ok(file.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
fn open_stationery_dialog() -> Result<Option<String>, String> {
    let file = rfd::FileDialog::new()
        .set_title("选择期刊规范样式表 (Stationery)")
        .add_filter("样式表文件 (*.cds, *.cdxml, *.json)", &["cds", "cdxml", "json"])
        .add_filter("ChemDraw 样式表 (*.cds)", &["cds"])
        .add_filter("ChemDraw XML (*.cdxml)", &["cdxml"])
        .add_filter("JSON 规范 (*.json)", &["json"])
        .add_filter("所有文件 (*.*)", &["*"])
        .pick_file();
    Ok(file.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
fn scan_stationery_directories(
    custom_paths: Option<Vec<String>>,
) -> Result<Vec<chemdraw_rs::formats::StationerySummary>, String> {
    let mut scan_dirs = Vec::new();

    if let Some(paths) = custom_paths {
        for p in paths {
            scan_dirs.push(std::path::PathBuf::from(p));
        }
    }

    let home_dir = std::env::var("HOME")
        .or_else(|_| std::env::var("USERPROFILE"))
        .unwrap_or_else(|_| ".".to_string());
    let home = std::path::PathBuf::from(home_dir);

    // 1. User document directory: ~/Documents/chemdraw-rs/stationery/
    let user_stationery = home.join("Documents").join("chemdraw-rs").join("stationery");
    let _ = std::fs::create_dir_all(&user_stationery);
    scan_dirs.push(user_stationery);

    let dot_stationery = home.join(".chemdraw").join("stationery");
    if dot_stationery.exists() {
        scan_dirs.push(dot_stationery);
    }

    // 2. Project local stationery directory
    let local_stationery = std::path::PathBuf::from("stationery");
    if local_stationery.exists() {
        scan_dirs.push(local_stationery);
    }

    // 3. Official ChemDraw installation directories on macOS
    #[cfg(target_os = "macos")]
    {
        let mac_paths = [
            "/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Stationery/",
            "/Applications/ChemDraw 26.app/Contents/Resources/SpecialPurpose/Stationery/",
            "/Applications/ChemDraw 25.app/Contents/Resources/SpecialPurpose/Stationery/",
            "/Applications/ChemDraw 23.app/Contents/Resources/SpecialPurpose/Stationery/",
            "/Applications/ChemDraw 22.app/Contents/Resources/SpecialPurpose/Stationery/",
            "/Applications/ChemDraw 21.app/Contents/Resources/SpecialPurpose/Stationery/",
            "/Applications/ChemDraw 20.app/Contents/Resources/SpecialPurpose/Stationery/",
        ];
        for mp in mac_paths {
            let pb = std::path::PathBuf::from(mp);
            if pb.exists() {
                scan_dirs.push(pb);
            }
        }
    }

    Ok(chemdraw_rs::formats::scan_stationery_in_dirs(&scan_dirs))
}

#[tauri::command]
fn load_stationery_file(
    file_path: String,
) -> Result<chemdraw_rs::formats::StationeryFileResult, String> {
    chemdraw_rs::formats::load_stationery_from_disk(std::path::Path::new(&file_path))
}

#[tauri::command]
fn open_stationery_folder() -> Result<String, String> {
    let home_dir = std::env::var("HOME")
        .or_else(|_| std::env::var("USERPROFILE"))
        .unwrap_or_else(|_| ".".to_string());
    let folder = std::path::PathBuf::from(home_dir).join("Documents").join("chemdraw-rs").join("stationery");
    let _ = std::fs::create_dir_all(&folder);
    let folder_str = folder.to_string_lossy().to_string();

    #[cfg(target_os = "macos")]
    {
        let _ = std::process::Command::new("open").arg(&folder_str).spawn();
    }
    #[cfg(target_os = "windows")]
    {
        let _ = std::process::Command::new("explorer").arg(&folder_str).spawn();
    }
    #[cfg(target_os = "linux")]
    {
        let _ = std::process::Command::new("xdg-open").arg(&folder_str).spawn();
    }

    Ok(folder_str)
}

#[derive(Debug, Clone, PartialEq, serde::Serialize, serde::Deserialize)]
pub struct SampleSummary {
    pub id: String,
    pub command_id: String,
    pub name: String,
    pub en_name: String,
    pub file_name: String,
    pub file_path: String,
    pub category: String,
    pub description: String,
    pub atom_count: usize,
    pub bond_count: usize,
    pub file_size: u64,
}

#[tauri::command]
fn scan_sample_files(
    custom_paths: Option<Vec<String>>,
) -> Result<Vec<SampleSummary>, String> {
    let mut scan_dirs = Vec::new();

    if let Some(paths) = custom_paths {
        for p in paths {
            scan_dirs.push(std::path::PathBuf::from(p));
        }
    }

    let home_dir = std::env::var("HOME")
        .or_else(|_| std::env::var("USERPROFILE"))
        .unwrap_or_else(|_| ".".to_string());
    let home = std::path::PathBuf::from(home_dir);

    // 1. User document directory: ~/Documents/chemdraw-rs/samples/
    let user_samples = home.join("Documents").join("chemdraw-rs").join("samples");
    let _ = std::fs::create_dir_all(&user_samples);
    scan_dirs.push(user_samples);

    let dot_samples = home.join(".chemdraw").join("samples");
    if dot_samples.exists() {
        scan_dirs.push(dot_samples);
    }

    // 2. Project local samples directory
    let local_samples = std::path::PathBuf::from("samples");
    if local_samples.exists() {
        scan_dirs.push(local_samples);
    }
    let assets_samples = std::path::PathBuf::from("assets/samples");
    if assets_samples.exists() {
        scan_dirs.push(assets_samples);
    }

    // 3. Official ChemDraw installation directories on macOS
    #[cfg(target_os = "macos")]
    {
        let mac_paths = [
            "/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Samples/",
            "/Applications/ChemDraw 26.app/Contents/Resources/SpecialPurpose/Samples/",
            "/Applications/ChemDraw 25.app/Contents/Resources/SpecialPurpose/Samples/",
            "/Applications/ChemDraw 23.app/Contents/Resources/SpecialPurpose/Samples/",
            "/Applications/ChemDraw 22.app/Contents/Resources/SpecialPurpose/Samples/",
            "/Applications/ChemDraw 21.app/Contents/Resources/SpecialPurpose/Samples/",
            "/Applications/ChemDraw 20.app/Contents/Resources/SpecialPurpose/Samples/",
        ];
        for mp in mac_paths {
            let pb = std::path::PathBuf::from(mp);
            if pb.exists() {
                scan_dirs.push(pb);
            }
        }
    }

    let mut results = Vec::new();
    let mut seen_paths = std::collections::HashSet::new();

    for dir in &scan_dirs {
        if let Ok(entries) = std::fs::read_dir(dir) {
            for entry in entries.flatten() {
                let path = entry.path();
                if path.extension().and_then(|e| e.to_str()) == Some("cdxml") {
                    let file_path = path.to_string_lossy().to_string();
                    if !seen_paths.insert(file_path.clone()) {
                        continue;
                    }
                    let file_name = path.file_name().and_then(|n| n.to_str()).unwrap_or("").to_string();
                    let metadata = entry.metadata().ok();
                    let file_size = metadata.map(|m| m.len()).unwrap_or(0);
                    let stem = path.file_stem().and_then(|s| s.to_str()).unwrap_or("").to_string();
                    let id = stem.to_lowercase().replace(' ', "_");
                    results.push(SampleSummary {
                        command_id: format!("sample.{}", id),
                        id,
                        name: stem.clone(),
                        en_name: stem,
                        file_name,
                        file_path,
                        category: "Samples".to_string(),
                        description: String::new(),
                        atom_count: 0,
                        bond_count: 0,
                        file_size,
                    });
                }
            }
        }
    }

    Ok(results)
}

#[tauri::command]
fn open_samples_folder() -> Result<String, String> {
    let home_dir = std::env::var("HOME")
        .or_else(|_| std::env::var("USERPROFILE"))
        .unwrap_or_else(|_| ".".to_string());
    let folder = std::path::PathBuf::from(home_dir).join("Documents").join("chemdraw-rs").join("samples");
    let _ = std::fs::create_dir_all(&folder);
    let folder_str = folder.to_string_lossy().to_string();

    #[cfg(target_os = "macos")]
    {
        let _ = std::process::Command::new("open").arg(&folder_str).spawn();
    }
    #[cfg(target_os = "windows")]
    {
        let _ = std::process::Command::new("explorer").arg(&folder_str).spawn();
    }
    #[cfg(target_os = "linux")]
    {
        let _ = std::process::Command::new("xdg-open").arg(&folder_str).spawn();
    }

    Ok(folder_str)
}

#[tauri::command]
fn save_file_dialog(default_name: Option<String>) -> Result<Option<String>, String> {
    let def_name = default_name.unwrap_or_else(|| "untitled.cdxml".to_string());
    let mut dialog = rfd::FileDialog::new()
        .set_title("另存为化学文件")
        .set_file_name(&def_name);

    if def_name.ends_with(".cdxml") {
        dialog = dialog.add_filter("ChemDraw CDXML (*.cdxml)", &["cdxml"]);
    } else if def_name.ends_with(".cdx") {
        dialog = dialog.add_filter("ChemDraw CDX (*.cdx)", &["cdx"]);
    } else if def_name.ends_with(".xcdx") {
        dialog = dialog.add_filter("ChemDraw XCDX (*.xcdx)", &["xcdx"]);
    } else if def_name.ends_with(".mol") {
        dialog = dialog.add_filter("MDL Molfile (*.mol)", &["mol"]);
    }
    dialog = dialog.add_filter("所有化学文件", &["cdxml", "cdx", "xcdx", "mol", "svg", "png", "pdf", "json"]);

    let res = dialog.save_file();
    Ok(res.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
fn read_workspace_directory(dir_path: String, max_depth: Option<usize>) -> Result<WorkspaceNode, String> {
    let p = std::path::Path::new(&dir_path);
    if !p.exists() || !p.is_dir() {
        return Err(format!("目录不存在或不是有效文件夹: {}", dir_path));
    }
    let limit = max_depth.unwrap_or(6);
    scan_dir_recursive(p, 0, limit, None).ok_or_else(|| "读取目录失败".to_string())
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct LoadedChemicalFile {
    pub file_path: String,
    pub file_name: String,
    pub format: String,
    pub original_format: Option<String>,
    #[serde(default)]
    pub capability: Option<String>,
    pub molecule: Molecule,
    pub atom_count: usize,
    pub bond_count: usize,
    pub is_transmuted_to_xcdx: bool,
    #[serde(default)]
    pub raw_content: Option<String>,
}

#[tauri::command]
fn read_chemical_file(file_path: String) -> Result<LoadedChemicalFile, String> {
    let path = std::path::Path::new(&file_path);
    if !path.exists() {
        return Err(format!("文件不存在: {}", file_path));
    }
    let file_name = path
        .file_name()
        .map(|f| f.to_string_lossy().to_string())
        .unwrap_or_else(|| "unnamed".to_string());
    let ext = path
        .extension()
        .map(|e| e.to_string_lossy().to_lowercase())
        .unwrap_or_default();

    if ext == "md" || ext == "markdown" {
        let content =
            std::fs::read_to_string(path).map_err(|e| format!("读取 Markdown 失败: {}", e))?;
        return Ok(LoadedChemicalFile {
            file_path,
            file_name,
            format: "markdown".to_string(),
            original_format: None,
            capability: None,
            molecule: Molecule::default(),
            atom_count: 0,
            bond_count: 0,
            is_transmuted_to_xcdx: false,
            raw_content: Some(content),
        });
    }

    let raw_bytes = std::fs::read(path).map_err(|e| format!("读取文件失败: {}", e))?;
    let guessed_format = chemdraw_bridge::codec::detect_format_from_extension(&ext);
    let (cdxml_doc, format_kind, capability) = chemdraw_bridge::codec::decode_document(&raw_bytes, guessed_format)
        .map_err(|e| format!("解析化学文件失败 ({}): {}", ext, e))?;

    let mol = cdxml_doc.merged_molecule();
    let atom_count = mol.atoms.len();
    let bond_count = mol.bonds.len();
    let fmt_str = match format_kind {
        chemdraw_bridge::codec::FormatKind::Cdxml => "cdxml",
        chemdraw_bridge::codec::FormatKind::Cdx => "cdx",
        chemdraw_bridge::codec::FormatKind::MolfileV2000 | chemdraw_bridge::codec::FormatKind::MolfileV3000 => "mol",
        chemdraw_bridge::codec::FormatKind::Smiles => "smiles",
        chemdraw_bridge::codec::FormatKind::Json => "json",
        chemdraw_bridge::codec::FormatKind::Rxn => "rxn",
        _ => "cdxml",
    }.to_string();

    let raw_content = String::from_utf8(raw_bytes).ok();

    if !mol.atoms.is_empty() {
        index_file_in_db(&file_path, &file_name, &fmt_str, &mol);
    }

    Ok(LoadedChemicalFile {
        file_path,
        file_name,
        format: fmt_str.clone(),
        original_format: Some(fmt_str),
        capability: Some(capability.as_str().to_string()),
        molecule: mol,
        atom_count,
        bond_count,
        is_transmuted_to_xcdx: false,
        raw_content,
    })
}

#[tauri::command]
fn save_text_file(file_path: String, content: String) -> Result<usize, String> {
    let path = std::path::Path::new(&file_path);
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    std::fs::write(path, content.as_bytes()).map_err(|e| format!("写入文件失败: {}", e))?;
    Ok(content.len())
}

fn index_file_in_db(path: &str, name: &str, format: &str, mol: &Molecule) {
    let now = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|d| d.as_secs())
        .unwrap_or(0);

    let id = format!("doc_{}", path.replace(['/', '\\', ' ', '.'], "_"));
    let hash = format!("{:x}", (path.len() as u64) ^ (now << 8));

    let record = DocumentIndexRecord {
        id,
        file_path: path.to_string(),
        file_name: name.to_string(),
        file_format: format.to_string(),
        file_hash: hash,
        formula: Some(mol.compute_formula()),
        molecular_weight: Some(mol.compute_molecular_weight()),
        smiles: if mol.atoms.len() > 3000 {
            None
        } else {
            Some(chemdraw_rs::chem::molecule_to_smiles(mol))
        },
        inchikey: None,
        atom_count: mol.atoms.len(),
        bond_count: mol.bonds.len(),
        thumbnail_png: None,
        updated_at: now,
    };

    if let Ok(db) = get_db() {
        let _ = db.upsert_document(&record);
    }
}

#[tauri::command]
fn save_chemical_file(
    file_path: String,
    mol: Molecule,
    format: String,
    doc_id: Option<String>,
) -> Result<usize, String> {
    let mut path = std::path::PathBuf::from(&file_path);
    let effective_format = if let Some(ext) = path.extension().and_then(|e| e.to_str()) {
        ext.to_lowercase()
    } else {
        let fmt = format.trim_start_matches('.').to_lowercase();
        path.set_extension(&fmt);
        fmt
    };
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }

    let fname = path
        .file_name()
        .map(|f| f.to_string_lossy().to_string())
        .unwrap_or_else(|| "unnamed".to_string());

    let final_path_str = path.to_string_lossy().to_string();
    index_file_in_db(&final_path_str, &fname, &effective_format, &mol);

    let maybe_cdxml_doc = if let Some(ref did) = doc_id {
        if let Ok(history) = chemdraw_bridge::history::global_history().lock() {
            history.get_cdxml_document(did).cloned()
        } else {
            None
        }
    } else {
        None
    };

    let cdxml_doc = maybe_cdxml_doc.unwrap_or_else(|| {
        let xml = chemdraw_bridge::to_cdxml(&mol);
        chemdraw_bridge::cdxml::parser::parse_cdxml_document(&xml)
            .unwrap_or_else(|_| chemdraw_bridge::model::CdxmlDocument::new_blank())
    });

    let written_len = match effective_format.as_str() {
        "cdxml" => {
            let bytes = chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::Cdxml,
            )
            .map_err(|e| format!("编码 CDXML 失败: {}", e))?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 CDXML 失败: {}", e))?;
            bytes.len()
        }
        "mol" | "molfile" => {
            let bytes = chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::MolfileV2000,
            )
            .map_err(|e| format!("编码 Molfile 失败: {}", e))?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 Molfile 失败: {}", e))?;
            bytes.len()
        }
        "mol_v3000" => {
            let bytes = chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::MolfileV3000,
            )
            .map_err(|e| format!("编码 Molfile V3000 失败: {}", e))?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 Molfile V3000 失败: {}", e))?;
            bytes.len()
        }
        "cdx" => {
            let bytes = chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::Cdx,
            )
            .map_err(|e| format!("编码 CDX 失败: {}", e))?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 CDX 失败: {}", e))?;
            bytes.len()
        }
        "svg" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            let svg = chemdraw_rs::features::export_to_svg(&mol, &style);
            std::fs::write(&path, svg.as_bytes()).map_err(|e| format!("写入 SVG 失败: {}", e))?;
            svg.len()
        }
        "png" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            let bytes = chemdraw_rs::features::export_to_png(&mol, &style, 300, true)
                .map_err(|e| e.to_string())?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 PNG 失败: {}", e))?;
            bytes.len()
        }
        "pdf" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            let page = chemdraw_rs::features::PageSetup::default();
            let bytes = chemdraw_rs::features::export_to_pdf(&mol, &style, &page)?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 PDF 失败: {}", e))?;
            bytes.len()
        }
        "smiles" | "smi" => {
            let bytes = chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::Smiles,
            )
            .map_err(|e| format!("编码 SMILES 失败: {}", e))?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 SMILES 失败: {}", e))?;
            bytes.len()
        }
        "json" => {
            let bytes = chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::Json,
            )
            .map_err(|e| format!("编码 JSON 失败: {}", e))?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 JSON 失败: {}", e))?;
            bytes.len()
        }
        _ => return Err(format!("不支持的保存格式: {}", format)),
    };

    Ok(written_len)
}

// -------------------------------------------------------------
// Database & Vector Storage Tauri Commands
// -------------------------------------------------------------

#[tauri::command]
fn db_search_documents(
    query: String,
    min_mw: Option<f64>,
    max_mw: Option<f64>,
    limit: Option<usize>,
) -> Result<Vec<DocumentIndexRecord>, String> {
    let db = get_db()?;
    db.search_documents(&query, min_mw, max_mw, limit.unwrap_or(50))
}

#[tauri::command]
fn db_list_recent_documents(limit: Option<usize>) -> Result<Vec<DocumentIndexRecord>, String> {
    let db = get_db()?;
    db.list_recent_documents(limit.unwrap_or(20))
}

#[tauri::command]
fn db_delete_document(file_path: String) -> Result<bool, String> {
    let db = get_db()?;
    db.delete_document(&file_path)
}

#[tauri::command]
fn db_clear_recent_documents() -> Result<(), String> {
    let db = get_db()?;
    db.clear_all_documents()
}

#[tauri::command]
fn db_save_session_draft(draft: SessionDraftRecord) -> Result<(), String> {
    let db = get_db()?;
    db.save_session_draft(&draft)
}

#[tauri::command]
fn db_list_session_drafts() -> Result<Vec<SessionDraftRecord>, String> {
    let db = get_db()?;
    db.list_session_drafts()
}

#[tauri::command]
fn db_remove_session_draft(doc_id: String) -> Result<bool, String> {
    let db = get_db()?;
    db.remove_session_draft(&doc_id)
}

#[tauri::command]
fn db_save_custom_template(template: CustomTemplateRecord) -> Result<(), String> {
    let db = get_db()?;
    db.save_custom_template(&template)
}

#[tauri::command]
fn db_list_custom_templates(category: Option<String>) -> Result<Vec<CustomTemplateRecord>, String> {
    let db = get_db()?;
    db.list_custom_templates(category.as_deref())
}

#[tauri::command]
fn db_delete_custom_template(id: String) -> Result<bool, String> {
    let db = get_db()?;
    db.delete_custom_template(&id)
}

#[tauri::command]
async fn vector_upsert_molecule(
    id: String,
    smiles: String,
    formula: String,
    title: String,
    vector: Option<Vec<f32>>,
) -> Result<(), String> {
    let lance = get_lance().await?;
    let emb = match vector {
        Some(v) => v,
        None => {
            if let Ok(mol) = chemdraw_rs::chem::smiles_to_molecule(&smiles, [0.0, 0.0]) {
                compute_chemical_embedding(&mol)
            } else {
                vec![0.0f32; 768]
            }
        }
    };
    let meta = VectorMetadata {
        smiles,
        formula,
        title,
    };
    lance.upsert(&id, &emb, meta).await
}

#[tauri::command]
async fn vector_search_similar(
    query_vector: Option<Vec<f32>>,
    query_smiles: Option<String>,
    limit: Option<usize>,
) -> Result<Vec<VectorHit>, String> {
    let lance = get_lance().await?;
    let vec = match query_vector {
        Some(v) => v,
        None => {
            if let Some(smi) = query_smiles {
                if let Ok(mol) = chemdraw_rs::chem::smiles_to_molecule(&smi, [0.0, 0.0]) {
                    compute_chemical_embedding(&mol)
                } else {
                    return Err("无法从 SMILES 生成搜索向量".to_string());
                }
            } else {
                return Err("必须提供 query_vector 或 query_smiles".to_string());
            }
        }
    };
    lance.search(&vec, limit.unwrap_or(10)).await
}

#[tauri::command]
async fn vector_delete(id: String) -> Result<(), String> {
    let lance = get_lance().await?;
    lance.delete(&id).await
}

#[tauri::command]
fn compute_molecule_embedding(mol: Molecule) -> Vec<f32> {
    compute_chemical_embedding(&mol)
}

#[tauri::command]
fn convert_format_to_xcdx(_bytes: Vec<u8>, _from_format: String) -> Result<Vec<u8>, String> {
    Err("XCDX 格式已弃用，请使用 CDXML 或 Molfile".to_string())
}

#[tauri::command]
fn convert_xcdx_to_format(_xcdx_bytes: Vec<u8>, _to_format: String) -> Result<Vec<u8>, String> {
    Err("XCDX 格式已弃用，请使用 CDXML 或 Molfile".to_string())
}

#[tauri::command]
fn create_workspace_item(parent_path: String, name: String, is_dir: bool) -> Result<WorkspaceNode, String> {
    let p = std::path::Path::new(&parent_path).join(&name);
    if is_dir {
        std::fs::create_dir_all(&p).map_err(|e| format!("创建目录失败: {}", e))?;
    } else {
        if !p.exists() {
            std::fs::write(&p, b"").map_err(|e| format!("创建文件失败: {}", e))?;
        }
    }
    let parent_id = format!("ws_{}", parent_path.replace(['/', '\\', ' ', '.'], "_"));
    scan_dir_recursive(&p, 0, 1, Some(parent_id)).ok_or_else(|| "生成新建条目失败".to_string())
}

#[tauri::command]
fn delete_workspace_item(path: String) -> Result<(), String> {
    let p = std::path::Path::new(&path);
    if p.is_dir() {
        std::fs::remove_dir_all(p).map_err(|e| format!("删除目录失败: {}", e))?;
    } else if p.is_file() {
        std::fs::remove_file(p).map_err(|e| format!("删除文件失败: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
fn unpack_plugin_zip(zip_bytes: Vec<u8>) -> Result<chemdraw_rs::features::PluginPackage, String> {
    chemdraw_rs::features::unpack_plugin_package(&zip_bytes)
}

#[tauri::command]
fn import_plugin_zip_dialog() -> Result<Option<chemdraw_rs::features::PluginPackage>, String> {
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
fn generate_sample_peptide_plugin_zip() -> Result<Vec<u8>, String> {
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

#[tauri::command]
fn rename_workspace_item(old_path: String, new_path: String) -> Result<String, String> {
    std::fs::rename(&old_path, &new_path).map_err(|e| format!("重命名失败: {}", e))?;
    Ok(new_path)
}

fn find_menu_item<R: tauri::Runtime>(
    menu: &tauri::menu::Menu<R>,
    id: &str,
) -> Option<tauri::menu::MenuItemKind<R>> {
    fn search_items<R: tauri::Runtime>(
        items: Vec<tauri::menu::MenuItemKind<R>>,
        id: &str,
    ) -> Option<tauri::menu::MenuItemKind<R>> {
        for item in items {
            if item.id().0 == id {
                return Some(item);
            }
            if let Some(sub) = item.as_submenu() {
                if let Ok(sub_items) = sub.items() {
                    if let Some(found) = search_items(sub_items, id) {
                        return Some(found);
                    }
                }
            }
        }
        None
    }
    menu.items().ok().and_then(|items| search_items(items, id))
}

#[tauri::command]
fn sync_menu_item_checked(app: tauri::AppHandle, id: String, checked: bool) -> Result<(), String> {
    if let Some(menu) = app.menu() {
        if let Some(item) = find_menu_item(&menu, &id) {
            if let Some(check_item) = item.as_check_menuitem() {
                let _ = check_item.set_checked(checked);
            }
        }
    }
    Ok(())
}

// ==========================================
// Wasm 沙箱插件微内核接口
// ==========================================
#[tauri::command]
fn list_wasm_plugins() -> Result<Vec<chemdraw_plugin_api::PluginManifest>, String> {
    let host = wasm_host::get_global_host().lock().map_err(|e| e.to_string())?;
    Ok(host.get_manifests())
}

#[tauri::command]
fn get_wasm_plugin_menus() -> Result<Vec<chemdraw_plugin_api::MenuContribution>, String> {
    let host = wasm_host::get_global_host().lock().map_err(|e| e.to_string())?;
    Ok(host.get_all_menus())
}

#[tauri::command]
fn dispatch_wasm_plugin_command(
    plugin_id: String,
    context: chemdraw_plugin_api::CommandContext,
) -> Result<chemdraw_plugin_api::CommandResult, String> {
    let mut host = wasm_host::get_global_host().lock().map_err(|e| e.to_string())?;
    host.dispatch(&plugin_id, context)
}

#[tauri::command]
fn reload_wasm_plugins() -> Result<usize, String> {
    let mut host = wasm_host::get_global_host().lock().map_err(|e| e.to_string())?;
    host.reload();
    Ok(host.plugins.len())
}


// ========================================================
// Authoritative Document Session & Transaction Engine
// ========================================================

#[tauri::command]
fn doc_open(
    doc_id: String,
    initial_mol: Option<chemdraw_bridge::Molecule>,
    cdxml_content: Option<String>,
    format: Option<String>,
    capability: Option<String>,
) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;

    if let Some(ref raw) = cdxml_content {
        if !raw.trim().is_empty() {
            let fmt_hint = format
                .as_deref()
                .and_then(chemdraw_bridge::codec::detect_format_from_extension);

            if let Ok((cdxml_doc, resolved_fmt, default_cap)) =
                chemdraw_bridge::codec::decode_document(raw.as_bytes(), fmt_hint)
            {
                let cap = capability
                    .as_deref()
                    .and_then(|c| match c {
                        "CadFull" => Some(chemdraw_bridge::codec::DocumentCapability::CadFull),
                        "MoleculeOnly" => {
                            Some(chemdraw_bridge::codec::DocumentCapability::MoleculeOnly)
                        }
                        "ReactionOnly" => {
                            Some(chemdraw_bridge::codec::DocumentCapability::ReactionOnly)
                        }
                        _ => None,
                    })
                    .unwrap_or(default_cap);

                return Ok(history.open_encoded_document(&doc_id, cdxml_doc, resolved_fmt, cap));
            }
        }
    }

    Ok(history.open_document(&doc_id, initial_mol))
}

#[tauri::command]
fn doc_promote_to_cad(doc_id: String) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history
        .promote_to_cad(&doc_id)
        .ok_or_else(|| format!("Document session not found: {}", doc_id))
}

#[tauri::command]
fn doc_render_raster(doc_id: String, dpi: Option<u32>) -> Result<CdxmlRenderOutput, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history
        .render_raster(&doc_id, dpi.unwrap_or(144))
        .map_err(|e| e.to_string())
}

#[tauri::command]
fn doc_close(doc_id: String) -> Result<(), String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history.close_document(&doc_id);
    Ok(())
}

#[tauri::command]
fn doc_get(doc_id: String) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.get_document_state(&doc_id))
}

#[tauri::command]
fn doc_apply_op(doc_id: String, op: chemdraw_bridge::history::TransactionOp) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history
        .apply_op(&doc_id, op)
        .ok_or_else(|| format!("Document session not found: {}", doc_id))
}

#[tauri::command]
fn doc_set_molecule(doc_id: String, next: chemdraw_bridge::Molecule, commit_history: bool) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.set_molecule(&doc_id, next, commit_history))
}

#[tauri::command]
fn doc_undo_session(doc_id: String) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.undo_session(&doc_id))
}

#[tauri::command]
fn doc_redo_session(doc_id: String) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.redo_session(&doc_id))
}

#[tauri::command]
fn doc_select_at_point(
    doc_id: String,
    x: f32,
    y: f32,
    tolerance: Option<f32>,
) -> Result<chemdraw_bridge::cdxml::SelectionResult, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.select_at_point(&doc_id, x, y, tolerance.unwrap_or(8.0)))
}

#[tauri::command]
fn doc_select_in_rect(
    doc_id: String,
    rect: [f32; 4],
) -> Result<chemdraw_bridge::cdxml::SelectionResult, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.select_in_rect(&doc_id, rect))
}

#[tauri::command]
fn doc_select_in_polygon(
    doc_id: String,
    polygon: Vec<[f32; 2]>,
) -> Result<chemdraw_bridge::cdxml::SelectionResult, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.select_in_polygon(&doc_id, &polygon))
}

#[tauri::command]
fn doc_translate_selection(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
    graphic_ids: Vec<usize>,
    text_ids: Vec<usize>,
    dx: f32,
    dy: f32,
) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history
        .translate_selection(&doc_id, &atom_ids, &bond_ids, &graphic_ids, &text_ids, dx, dy)
        .map_err(|e| e.to_string())
}

#[tauri::command]
fn doc_clean_up(doc_id: String, target_bond_len: Option<f32>, _iterations: Option<usize>) -> Result<chemdraw_bridge::history::DocumentStateDto, String> {
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule_mut(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    let prev = mol.clone();
    let bond_len = target_bond_len.unwrap_or(40.0);
    let options = chemdraw_bridge::CleanUpOptions {
        target_bond_length: bond_len as f64,
        ..Default::default()
    };
    let _ = chemdraw_bridge::cleanup_2d_core(mol, &options);
    let next = mol.clone();
    history.push_op(&doc_id, chemdraw_bridge::history::TransactionOp::SetFullMolecule {
        prev: Box::new(prev),
        next: Box::new(next),
    });
    history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to retrieve document state".to_string())
}

#[tauri::command]
fn doc_align_selected(doc_id: String, mode: String, atom_ids: Vec<usize>) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let align_mode = match mode.to_lowercase().as_str() {
        "left" => chemdraw_bridge::selection::AlignmentMode::Left,
        "right" => chemdraw_bridge::selection::AlignmentMode::Right,
        "top" => chemdraw_bridge::selection::AlignmentMode::Top,
        "bottom" => chemdraw_bridge::selection::AlignmentMode::Bottom,
        "center_x" => chemdraw_bridge::selection::AlignmentMode::CenterX,
        "center_y" => chemdraw_bridge::selection::AlignmentMode::CenterY,
        _ => return Err(format!("Unknown alignment mode: {}", mode)),
    };
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = match history.get_molecule_mut(&doc_id) {
        Some(m) => m,
        None => return Ok(None),
    };
    let prev = mol.clone();
    chemdraw_bridge::selection::align_atoms(&mut mol.atoms, &atom_ids, align_mode);
    let next = mol.clone();
    history.push_op(&doc_id, chemdraw_bridge::history::TransactionOp::SetFullMolecule {
        prev: Box::new(prev),
        next: Box::new(next),
    });
    Ok(history.get_document_state(&doc_id))
}

#[tauri::command]
fn doc_distribute_selected(doc_id: String, mode: String, atom_ids: Vec<usize>) -> Result<Option<chemdraw_bridge::history::DocumentStateDto>, String> {
    let dist_mode = match mode.to_lowercase().as_str() {
        "horizontal" | "h" => chemdraw_bridge::selection::DistributionMode::Horizontal,
        "vertical" | "v" => chemdraw_bridge::selection::DistributionMode::Vertical,
        _ => return Err(format!("Unknown distribution mode: {}", mode)),
    };
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = match history.get_molecule_mut(&doc_id) {
        Some(m) => m,
        None => return Ok(None),
    };
    let prev = mol.clone();
    chemdraw_bridge::selection::distribute_atoms(&mut mol.atoms, &atom_ids, dist_mode);
    let next = mol.clone();
    history.push_op(&doc_id, chemdraw_bridge::history::TransactionOp::SetFullMolecule {
        prev: Box::new(prev),
        next: Box::new(next),
    });
    Ok(history.get_document_state(&doc_id))
}

#[tauri::command]
fn doc_calculate_properties(doc_id: String) -> Result<chemdraw_bridge::chemistry::ChemicalAnalysisData, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    Ok(chemdraw_bridge::chemistry::compute_chemical_analysis(mol))
}

#[tauri::command]
fn doc_calculate_physical_props(doc_id: String) -> Result<chemdraw_bridge::chemistry::PhysicalPropertiesData, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    Ok(chemdraw_bridge::chemistry::compute_physical_properties(mol))
}

#[tauri::command]
fn doc_validate_structure(doc_id: String) -> Result<Vec<chemdraw_bridge::chemistry::ChemicalWarningDetail>, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    Ok(chemdraw_bridge::chemistry::validate_structure_detailed(mol))
}

#[derive(serde::Serialize)]
struct SelectedFragmentDto {
    molecule: chemdraw_bridge::Molecule,
    smiles: String,
    suggested_attachment_atom_id: Option<usize>,
    svg_preview: String,
}

#[tauri::command]
fn elements_list_all() -> Result<Vec<chemdraw_storage::db::ElementRecord>, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.list_elements()
}

#[tauri::command]
fn elements_list_favorites() -> Result<Vec<chemdraw_storage::db::ElementRecord>, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.list_favorite_elements()
}

#[tauri::command]
fn elements_toggle_favorite(atomic_number: u32) -> Result<bool, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.toggle_element_favorite(atomic_number)
}

#[tauri::command]
fn nickname_list_all() -> Result<Vec<chemdraw_storage::db::NicknameRecord>, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.list_nicknames()
}

#[tauri::command]
fn nickname_query_page(
    search: Option<String>,
    category: Option<String>,
    page: usize,
    page_size: usize,
) -> Result<chemdraw_storage::db::NicknamePageResult, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.query_nicknames_page(search.as_deref(), category.as_deref(), page, page_size)
}

#[tauri::command]
fn nickname_list_categories() -> Result<Vec<String>, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.list_nickname_categories()
}

#[tauri::command]
fn nickname_save(record: chemdraw_storage::db::NicknameRecord) -> Result<(), String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.save_nickname(&record)
}

#[tauri::command]
fn nickname_delete(id: String) -> Result<bool, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.delete_nickname(&id)
}

#[tauri::command]
fn nickname_get_preview(id: String) -> Result<String, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    let (cdxml_opt, smiles_opt) = db
        .get_nickname_structure_source(&id)?
        .ok_or_else(|| format!("Nickname not found: {}", id))?;

    let mol = if let Some(cdxml) = cdxml_opt.filter(|s| !s.trim().is_empty()) {
        chemdraw_bridge::cdxml_to_molecule(&cdxml)
            .map_err(|e| format!("Failed to parse CDXML: {}", e))?
    } else if let Some(smiles) = smiles_opt.filter(|s| !s.trim().is_empty()) {
        chemdraw_bridge::smiles_to_molecule(&smiles, [0.0, 0.0])
            .map_err(|e| format!("Failed to parse SMILES: {}", e))?
    } else {
        return Err("No structure definition (CDXML or SMILES) available".to_string());
    };

    let style = chemdraw_bridge::ChemicalStyle::default();
    let svg = chemdraw_bridge::export_to_svg(&mol, &style);
    Ok(svg)
}

#[tauri::command]
fn doc_extract_selected_fragment(
    doc_id: String,
    atom_ids: Vec<usize>,
) -> Result<SelectedFragmentDto, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;

    if atom_ids.is_empty() {
        return Err("No atoms selected".to_string());
    }

    let (sub_mol, suggested_attach) = mol.extract_fragment_with_attachment(&atom_ids);
    let smiles = chemdraw_bridge::molecule_to_smiles(&sub_mol);
    let style = chemdraw_bridge::ChemicalStyle::default();
    let svg_preview = chemdraw_bridge::export_to_svg(&sub_mol, &style);

    Ok(SelectedFragmentDto {
        molecule: sub_mol,
        smiles,
        suggested_attachment_atom_id: suggested_attach,
        svg_preview,
    })
}

#[derive(serde::Serialize)]
struct ClipboardExportPayload {
    cdxml: String,
    smiles: String,
    molfile: String,
    png_base64: Option<String>,
}

#[derive(serde::Serialize)]
struct PasteResultDto {
    document_state: chemdraw_bridge::history::DocumentStateDto,
    added_atom_ids: Vec<usize>,
    added_bond_ids: Vec<usize>,
}

#[tauri::command]
fn doc_export_selection_clipboard(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
) -> Result<ClipboardExportPayload, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;

    if atom_ids.is_empty() && bond_ids.is_empty() {
        return Err("No selection to copy".to_string());
    }

    let sub_mol = mol.extract_subgraph(&atom_ids, &bond_ids);
    let cdxml = chemdraw_bridge::molecule_to_cdxml(&sub_mol);
    let smiles = chemdraw_bridge::molecule_to_smiles(&sub_mol);
    let molfile = chemdraw_bridge::export_molfile_v2000(&sub_mol, "ChemDrawSelection");

    let style = chemdraw_bridge::ChemicalStyle::default();
    let png_base64 = chemdraw_bridge::export_to_png(&sub_mol, &style, 300, true)
        .ok()
        .map(|bytes| {
            const BASE64_ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            let mut result = String::with_capacity((bytes.len() + 2) / 3 * 4);
            for chunk in bytes.chunks(3) {
                let b0 = chunk[0] as usize;
                let b1 = if chunk.len() > 1 { chunk[1] as usize } else { 0 };
                let b2 = if chunk.len() > 2 { chunk[2] as usize } else { 0 };

                let triple = (b0 << 16) | (b1 << 8) | b2;

                result.push(BASE64_ALPHABET[(triple >> 18) & 0x3F] as char);
                result.push(BASE64_ALPHABET[(triple >> 12) & 0x3F] as char);

                if chunk.len() > 1 {
                    result.push(BASE64_ALPHABET[(triple >> 6) & 0x3F] as char);
                } else {
                    result.push('=');
                }

                if chunk.len() > 2 {
                    result.push(BASE64_ALPHABET[triple & 0x3F] as char);
                } else {
                    result.push('=');
                }
            }
            result
        });

    Ok(ClipboardExportPayload {
        cdxml,
        smiles,
        molfile,
        png_base64,
    })
}

#[tauri::command]
fn doc_cut_selected(
    doc_id: String,
    atom_ids: Vec<usize>,
    bond_ids: Vec<usize>,
) -> Result<ClipboardExportPayload, String> {
    if atom_ids.is_empty() && bond_ids.is_empty() {
        return Err("No selection to cut".to_string());
    }

    let export_payload = doc_export_selection_clipboard(doc_id.clone(), atom_ids.clone(), bond_ids.clone())?;

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule_mut(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;

    let mut ops = Vec::new();
    for &aid in &atom_ids {
        if let Some(op) = chemdraw_bridge::history::TransactionOp::remove_atom_with_bonds(aid, mol) {
            ops.push(op);
        }
    }
    for &bid in &bond_ids {
        if let Some(b) = mol.get_bond(bid) {
            ops.push(chemdraw_bridge::history::TransactionOp::RemoveBond(b.clone()));
        }
    }

    let batch_op = chemdraw_bridge::history::TransactionOp::Batch(ops);
    batch_op.apply(mol);
    history.push_op(&doc_id, batch_op);

    Ok(export_payload)
}

#[tauri::command]
fn doc_paste_text(
    doc_id: String,
    text: String,
    target_pos: Option<[f32; 2]>,
) -> Result<PasteResultDto, String> {
    let trimmed = text.trim();
    if trimmed.is_empty() {
        return Err("Clipboard text is empty".to_string());
    }

    // 1. Sniff format priority: CDXML -> Molfile -> SMILES
    let imported_mol = if trimmed.starts_with("<?xml") || trimmed.contains("<CDXML") {
        chemdraw_bridge::cdxml_to_molecule(trimmed).map_err(|e| format!("Failed to parse CDXML: {}", e))?
    } else if trimmed.contains("M  END") || trimmed.starts_with("$$$$") {
        chemdraw_bridge::import_molfile_auto(trimmed).map_err(|e| format!("Failed to parse Molfile: {}", e))?
    } else {
        // Fallback to SMILES
        chemdraw_bridge::smiles_to_molecule(trimmed, [0.0, 0.0])
            .map_err(|e| format!("Unable to parse clipboard as SMILES or chemical format: {}", e))?
    };

    if imported_mol.atoms.is_empty() && imported_mol.bonds.is_empty() && imported_mol.texts.is_empty() {
        return Err("Parsed structure contains no atoms or elements".to_string());
    }

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule_mut(&doc_id)
        .ok_or_else(|| format!("Document session '{}' not found in history registry", doc_id))?;

    // Calculate source bounding box center
    let mut min_x = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    for a in &imported_mol.atoms {
        min_x = min_x.min(a.pos[0]);
        max_x = max_x.max(a.pos[0]);
        min_y = min_y.min(a.pos[1]);
        max_y = max_y.max(a.pos[1]);
    }

    let (src_cx, src_cy) = if min_x.is_finite() && max_x.is_finite() {
        ((min_x + max_x) * 0.5, (min_y + max_y) * 0.5)
    } else {
        (0.0, 0.0)
    };

    let offset = match target_pos {
        Some(t) => [t[0] - src_cx, t[1] - src_cy],
        None => [400.0 - src_cx, 300.0 - src_cy], // Default to center of canvas
    };

    let (new_atom_ids, new_bond_ids) = mol.merge_subgraph(&imported_mol, offset);

    // Build atomic transaction batch for undo/redo
    let mut ops = Vec::new();
    for &aid in &new_atom_ids {
        if let Some(atom) = mol.get_atom(aid) {
            ops.push(chemdraw_bridge::history::TransactionOp::AddAtom(atom.clone()));
        }
    }
    for &bid in &new_bond_ids {
        if let Some(bond) = mol.get_bond(bid) {
            ops.push(chemdraw_bridge::history::TransactionOp::AddBond(bond.clone()));
        }
    }

    let batch_op = chemdraw_bridge::history::TransactionOp::Batch(ops);
    history.push_op(&doc_id, batch_op);

    let state = history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to get document state after paste".to_string())?;

    Ok(PasteResultDto {
        document_state: state,
        added_atom_ids: new_atom_ids,
        added_bond_ids: new_bond_ids,
    })
}

#[tauri::command]
fn smiles_to_molecule(smiles: String, start_pos: Option<[f32; 2]>) -> Result<chemdraw_bridge::Molecule, String> {
    let trimmed = smiles.trim();
    if trimmed.is_empty() {
        return Ok(chemdraw_bridge::Molecule::default());
    }
    let pos = start_pos.unwrap_or([0.0, 0.0]);
    chemdraw_bridge::smiles_to_molecule(trimmed, pos)
        .map_err(|e| format!("Failed to parse SMILES: {}", e))
}

#[tauri::command]
fn molecule_to_smiles(mol: chemdraw_bridge::Molecule) -> Result<String, String> {
    Ok(chemdraw_bridge::molecule_to_smiles(&mol))
}

#[tauri::command]
fn doc_generate_3d(doc_id: String) -> Result<chemdraw_bridge::chemistry::Molecule3D, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document not found: {}", doc_id))?;
    chemdraw_bridge::chemistry::generate_3d_coordinates(mol)
}

#[derive(serde::Serialize)]
struct ApplyRingResultDto {
    document_state: chemdraw_bridge::history::DocumentStateDto,
    new_atom_ids: Vec<usize>,
    new_bond_ids: Vec<usize>,
    modified_bond_ids: Vec<usize>,
}

#[derive(serde::Serialize)]
struct ApplyChemToolResultDto {
    document_state: chemdraw_bridge::history::DocumentStateDto,
    new_atom_ids: Vec<usize>,
    new_bond_ids: Vec<usize>,
    modified_atom_ids: Vec<usize>,
    modified_bond_ids: Vec<usize>,
    new_text_ids: Vec<usize>,
    modified_text_ids: Vec<usize>,
}

#[tauri::command]
fn doc_apply_chem_tool(
    doc_id: String,
    payload: chemdraw_bridge::editor::tools::ChemToolPayload,
) -> Result<ApplyChemToolResultDto, String> {
    let prev_mol;
    let next_mol;
    let tool_res;
    {
        let mut history = chemdraw_bridge::history::global_history()
            .lock()
            .map_err(|e| e.to_string())?;
        let mol = history
            .get_molecule_mut(&doc_id)
            .ok_or_else(|| {
                format!(
                    "Document session '{}' not found in history registry. Document must be opened before applying chem tools.",
                    doc_id
                )
            })?;

        prev_mol = mol.clone();
        let bond_length = 42.0f32; // ChemDraw canonical bond length (14.4 pt)
        tool_res = chemdraw_bridge::editor::tools::apply_chem_tool(mol, payload, bond_length)?;
        next_mol = mol.clone();
    }

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history.push_op(
        &doc_id,
        chemdraw_bridge::history::TransactionOp::SetFullMolecule {
            prev: Box::new(prev_mol),
            next: Box::new(next_mol),
        },
    );

    let doc_state = history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to get document state".to_string())?;

    Ok(ApplyChemToolResultDto {
        document_state: doc_state,
        new_atom_ids: tool_res.new_atom_ids,
        new_bond_ids: tool_res.new_bond_ids,
        modified_atom_ids: tool_res.modified_atom_ids,
        modified_bond_ids: tool_res.modified_bond_ids,
        new_text_ids: tool_res.new_text_ids,
        modified_text_ids: tool_res.modified_text_ids,
    })
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct ApplyStructureResultDto {
    pub document_state: chemdraw_bridge::history::DocumentStateDto,
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
}

#[tauri::command]
fn doc_get_structure_preview(
    doc_id: String,
    tool_id: String,
    target: chemdraw_bridge::structures::StructureTarget,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<chemdraw_bridge::structures::StructurePreviewDto, String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    let mol = history
        .get_molecule(&doc_id)
        .ok_or_else(|| format!("Document session '{}' not found", doc_id))?;
    let bond_length = 42.0f32;
    chemdraw_bridge::structures::compute_structure_preview(
        mol,
        &tool_id,
        target,
        bond_length,
        custom_rotation,
        custom_scale,
    )
}

#[tauri::command]
fn doc_apply_structure_tool(
    doc_id: String,
    tool_id: String,
    target: chemdraw_bridge::structures::StructureTarget,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<ApplyStructureResultDto, String> {
    let prev_mol;
    let next_mol;
    let placed_res;
    {
        let mut history = chemdraw_bridge::history::global_history()
            .lock()
            .map_err(|e| e.to_string())?;
        let mol = history
            .get_molecule_mut(&doc_id)
            .ok_or_else(|| {
                format!(
                    "Document session '{}' not found in history registry.",
                    doc_id
                )
            })?;

        prev_mol = mol.clone();
        let bond_length = 42.0f32;
        placed_res = chemdraw_bridge::structures::apply_structure_to_molecule(
            mol,
            &tool_id,
            target,
            bond_length,
            custom_rotation,
            custom_scale,
        )?;
        next_mol = mol.clone();
    }

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    history.push_op(
        &doc_id,
        chemdraw_bridge::history::TransactionOp::SetFullMolecule {
            prev: Box::new(prev_mol),
            next: Box::new(next_mol),
        },
    );

    let doc_state = history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to get document state".to_string())?;

    Ok(ApplyStructureResultDto {
        document_state: doc_state,
        new_atom_ids: placed_res.new_atom_ids,
        new_bond_ids: placed_res.new_bond_ids,
        modified_bond_ids: placed_res.modified_bond_ids,
    })
}

#[tauri::command]
fn doc_apply_ring_tool(
    doc_id: String,
    ring_type: String,
    target: chemdraw_bridge::rings::RingTarget,
    custom_rotation: Option<f32>,
    custom_scale: Option<f32>,
) -> Result<ApplyRingResultDto, String> {
    let kind = chemdraw_bridge::rings::RingToolKind::from_str_id(&ring_type)
        .ok_or_else(|| format!("Unsupported ring type: {}", ring_type))?;

    let prev_mol;
    let next_mol;
    let ring_res;
    {
        let mut history = chemdraw_bridge::history::global_history()
            .lock()
            .map_err(|e| e.to_string())?;
        let mol = history
            .get_molecule_mut(&doc_id)
            .ok_or_else(|| {
                format!(
                    "Document session '{}' not found in history registry. Document must be opened before applying ring tools.",
                    doc_id
                )
            })?;

        prev_mol = mol.clone();
        let bond_length = 42.0f32; // ChemDraw canonical bond length (14.4 pt)
        ring_res = chemdraw_bridge::rings::apply_ring_tool(
            mol,
            kind,
            target,
            bond_length,
            custom_rotation,
            custom_scale,
        )?;
        next_mol = mol.clone();
    }

    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    // Commit snapshot to history registry for undo/redo
    history.push_op(
        &doc_id,
        chemdraw_bridge::history::TransactionOp::SetFullMolecule {
            prev: Box::new(prev_mol),
            next: Box::new(next_mol),
        },
    );

    let doc_state = history
        .get_document_state(&doc_id)
        .ok_or_else(|| "Failed to get document state".to_string())?;

    Ok(ApplyRingResultDto {
        document_state: doc_state,
        new_atom_ids: ring_res.new_atom_ids,
        new_bond_ids: ring_res.new_bond_ids,
        modified_bond_ids: ring_res.modified_bond_ids,
    })
}

#[tauri::command]
fn doc_commit_snapshot(doc_id: String, prev_json: String, next_json: String) -> Result<bool, String> {
    let prev: chemdraw_bridge::Molecule = serde_json::from_str(&prev_json).map_err(|e| e.to_string())?;
    let next: chemdraw_bridge::Molecule = serde_json::from_str(&next_json).map_err(|e| e.to_string())?;
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok(history.commit_snapshot(&doc_id, &prev, &next))
}

#[tauri::command]
fn doc_undo(doc_id: String, current_json: String) -> Result<Option<String>, String> {
    let mut mol: chemdraw_bridge::Molecule = serde_json::from_str(&current_json).map_err(|e| e.to_string())?;
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    if history.undo(&doc_id, &mut mol) {
        let json = serde_json::to_string(&mol).map_err(|e| e.to_string())?;
        Ok(Some(json))
    } else {
        Ok(None)
    }
}

#[tauri::command]
fn doc_redo(doc_id: String, current_json: String) -> Result<Option<String>, String> {
    let mut mol: chemdraw_bridge::Molecule = serde_json::from_str(&current_json).map_err(|e| e.to_string())?;
    let mut history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    if history.redo(&doc_id, &mut mol) {
        let json = serde_json::to_string(&mol).map_err(|e| e.to_string())?;
        Ok(Some(json))
    } else {
        Ok(None)
    }
}

#[tauri::command]
fn doc_can_undo_redo(doc_id: String) -> Result<(bool, bool), String> {
    let history = chemdraw_bridge::history::global_history()
        .lock()
        .map_err(|e| e.to_string())?;
    Ok((history.can_undo(&doc_id), history.can_redo(&doc_id)))
}


#[derive(Debug, Clone, serde::Deserialize, serde::Serialize)]
pub struct FrontendMenuItemNode {
    pub id: String,
    pub label: String,
    #[serde(alias = "commandId", alias = "command_id", default)]
    pub command_id: Option<String>,
    pub shortcut: Option<String>,
    pub order: Option<f64>,
    #[serde(rename = "type", default)]
    pub item_type: Option<String>,
    pub checked: Option<bool>,
    pub disabled: Option<bool>,
    pub children: Option<Vec<FrontendMenuItemNode>>,
}

#[derive(Debug, Clone, serde::Deserialize)]
struct RawJsonMenuItem {
    pub slot: String,
    #[serde(default)]
    pub path: Option<Vec<String>>,
    pub id: String,
    #[serde(alias = "commandId", default)]
    pub command_id: Option<String>,
    pub label: String,
    pub shortcut: Option<String>,
    pub order: Option<f64>,
    #[serde(rename = "type", default)]
    pub item_type: Option<String>,
}

fn load_bundled_menu_nodes() -> Vec<FrontendMenuItemNode> {
    const FILE_JSON: &str = include_str!("../../frontend/src/menus/data/fileMenu.json");
    const EDIT_JSON: &str = include_str!("../../frontend/src/menus/data/editMenu.json");
    const VIEW_JSON: &str = include_str!("../../frontend/src/menus/data/viewMenu.json");
    const OBJECT_JSON: &str = include_str!("../../frontend/src/menus/data/objectMenu.json");
    const STRUCT_JSON: &str = include_str!("../../frontend/src/menus/data/structureMenu.json");
    const HELP_JSON: &str = include_str!("../../frontend/src/menus/data/helpMenu.json");

    let mut raw_items: Vec<RawJsonMenuItem> = Vec::new();
    for content in [FILE_JSON, EDIT_JSON, VIEW_JSON, OBJECT_JSON, STRUCT_JSON, HELP_JSON] {
        if let Ok(items) = serde_json::from_str::<Vec<RawJsonMenuItem>>(content) {
            raw_items.extend(items);
        }
    }

    fn format_label(raw: &str) -> String {
        if raw.starts_with("menu.") {
            let part = raw.split('.').last().unwrap_or(raw);
            let mut words = Vec::new();
            for seg in part.split('_') {
                if !seg.is_empty() {
                    let mut chars = seg.chars();
                    if let Some(ch) = chars.next() {
                        let first = ch.to_uppercase().to_string();
                        words.push(format!("{}{}", first, chars.as_str()));
                    }
                }
            }
            words.join(" ")
        } else {
            raw.to_string()
        }
    }

    let slot_definitions = [
        ("File", "文件 (File)", 10.0),
        ("Edit", "编辑 (Edit)", 20.0),
        ("View", "视图 (View)", 30.0),
        ("Object", "对象 (Object)", 40.0),
        ("Structure", "结构 (Structure)", 50.0),
        ("Help", "帮助 (Help)", 70.0),
    ];

    let mut root_nodes: Vec<FrontendMenuItemNode> = Vec::new();

    for (slot_id, slot_label, slot_order) in slot_definitions {
        let slot_items: Vec<&RawJsonMenuItem> = raw_items
            .iter()
            .filter(|it| it.slot.eq_ignore_ascii_case(slot_id))
            .collect();

        let mut children: Vec<FrontendMenuItemNode> = Vec::new();
        let mut submenus: std::collections::BTreeMap<String, Vec<FrontendMenuItemNode>> =
            std::collections::BTreeMap::new();

        for item in slot_items {
            let node = FrontendMenuItemNode {
                id: item.id.clone(),
                label: format_label(&item.label),
                command_id: item.command_id.clone().or_else(|| Some(item.id.clone())),
                shortcut: item.shortcut.clone(),
                order: item.order,
                item_type: item.item_type.clone(),
                checked: None,
                disabled: None,
                children: None,
            };

            if let Some(ref path) = item.path {
                if let Some(first_sub) = path.first() {
                    let sub_name = format_label(first_sub);
                    submenus.entry(sub_name).or_default().push(node);
                    continue;
                }
            }
            children.push(node);
        }

        for (sub_name, mut sub_items) in submenus {
            sub_items.sort_by(|a, b| {
                a.order
                    .unwrap_or(50.0)
                    .partial_cmp(&b.order.unwrap_or(50.0))
                    .unwrap_or(std::cmp::Ordering::Equal)
            });
            children.push(FrontendMenuItemNode {
                id: format!("{}.{}", slot_id, sub_name.to_lowercase().replace(' ', "_")),
                label: sub_name,
                command_id: None,
                shortcut: None,
                order: Some(30.0),
                item_type: Some("normal".to_string()),
                checked: None,
                disabled: None,
                children: Some(sub_items),
            });
        }

        children.sort_by(|a, b| {
            a.order
                .unwrap_or(50.0)
                .partial_cmp(&b.order.unwrap_or(50.0))
                .unwrap_or(std::cmp::Ordering::Equal)
        });

        root_nodes.push(FrontendMenuItemNode {
            id: slot_id.to_string(),
            label: slot_label.to_string(),
            command_id: None,
            shortcut: None,
            order: Some(slot_order),
            item_type: Some("normal".to_string()),
            checked: None,
            disabled: None,
            children: Some(children),
        });
    }

    root_nodes
}

fn build_submenu_recursive<R: tauri::Runtime>(
    handle: &tauri::AppHandle<R>,
    node: &FrontendMenuItemNode,
    used_ids: &mut std::collections::HashSet<String>,
) -> Result<tauri::menu::Submenu<R>, tauri::Error> {
    use tauri::menu::{CheckMenuItemBuilder, MenuItemBuilder, SubmenuBuilder};
    let mut builder = SubmenuBuilder::new(handle, &node.label);
    if let Some(children) = &node.children {
        for child in children {
            if child.item_type.as_deref() == Some("separator") || child.label.trim().is_empty() {
                builder = builder.separator();
                continue;
            }

            if let Some(sub_children) = &child.children {
                if !sub_children.is_empty() {
                    match build_submenu_recursive(handle, child, used_ids) {
                        Ok(sub) => {
                            builder = builder.item(&sub);
                        }
                        Err(err) => {
                            log::warn!("跳过构建子菜单 [{}]: {}", child.label, err);
                        }
                    }
                    continue;
                }
            }

            // Deduplicate ID across the menu hierarchy to prevent muda::Error::AlreadyExists
            let raw_id = if child.id.is_empty() {
                child
                    .command_id
                    .clone()
                    .unwrap_or_else(|| format!("menu_item_{}", used_ids.len()))
            } else {
                child.id.clone()
            };

            let mut effective_id = raw_id.clone();
            if used_ids.contains(&effective_id) {
                let mut counter = 2;
                while used_ids.contains(&format!("{}__{}", effective_id, counter)) {
                    counter += 1;
                }
                effective_id = format!("{}__{}", effective_id, counter);
                log::warn!("菜单项 ID 重复，已自动去重: '{}' -> '{}'", raw_id, effective_id);
            }
            used_ids.insert(effective_id.clone());

            let clean_shortcut = child.shortcut.as_ref().and_then(|sc| {
                let s = sc.trim();
                if !s.is_empty() && !s.ends_with('+') {
                    Some(s.to_string())
                } else {
                    None
                }
            });

            if child.item_type.as_deref() == Some("checkbox") {
                let mut b = CheckMenuItemBuilder::with_id(&effective_id, &child.label);
                if let Some(sc) = &clean_shortcut {
                    b = b.accelerator(sc);
                }
                b = b.checked(child.checked.unwrap_or(false));
                if child.disabled == Some(true) {
                    b = b.enabled(false);
                }
                match b.build(handle) {
                    Ok(item) => {
                        builder = builder.item(&item);
                    }
                    Err(err) => {
                        log::warn!(
                            "构建勾选菜单项 [{}] 失败: {}，尝试降级无快捷键构建",
                            effective_id,
                            err
                        );
                        let mut fallback = CheckMenuItemBuilder::with_id(&effective_id, &child.label);
                        fallback = fallback.checked(child.checked.unwrap_or(false));
                        if child.disabled == Some(true) {
                            fallback = fallback.enabled(false);
                        }
                        if let Ok(item) = fallback.build(handle) {
                            builder = builder.item(&item);
                        }
                    }
                }
            } else {
                let mut b = MenuItemBuilder::with_id(&effective_id, &child.label);
                if let Some(sc) = &clean_shortcut {
                    b = b.accelerator(sc);
                }
                if child.disabled == Some(true) {
                    b = b.enabled(false);
                }
                match b.build(handle) {
                    Ok(item) => {
                        builder = builder.item(&item);
                    }
                    Err(err) => {
                        log::warn!(
                            "构建普通菜单项 [{}] 失败: {}，尝试降级无快捷键构建",
                            effective_id,
                            err
                        );
                        let mut fallback = MenuItemBuilder::with_id(&effective_id, &child.label);
                        if child.disabled == Some(true) {
                            fallback = fallback.enabled(false);
                        }
                        if let Ok(item) = fallback.build(handle) {
                            builder = builder.item(&item);
                        }
                    }
                }
            }
        }
    }
    builder.build()
}

#[tauri::command]
fn get_system_fonts() -> Result<Vec<String>, String> {
    Ok(chemdraw_bridge::list_system_font_families())
}

#[tauri::command]
fn sync_native_menu(
    app: tauri::AppHandle,
    menu_nodes: Vec<FrontendMenuItemNode>,
) -> Result<(), String> {
    use tauri::menu::{MenuBuilder, MenuItemBuilder, SubmenuBuilder};
    let mut menu_builder = MenuBuilder::new(&app);
    let mut used_ids = std::collections::HashSet::new();

    #[cfg(target_os = "macos")]
    {
        used_ids.insert("about".to_string());
        used_ids.insert("settings".to_string());
        if let Ok(app_sub) = SubmenuBuilder::new(&app, "ChemDraw-RS")
            .item(
                &MenuItemBuilder::with_id("about", "关于 ChemDraw-RS (About)...")
                    .build(&app)
                    .map_err(|e| e.to_string())?,
            )
            .separator()
            .item(
                &MenuItemBuilder::with_id("settings", "首选项与设置 (Settings)...")
                    .accelerator("CmdOrCtrl+,")
                    .build(&app)
                    .map_err(|e| e.to_string())?,
            )
            .separator()
            .services()
            .separator()
            .hide()
            .hide_others()
            .show_all()
            .separator()
            .quit()
            .build()
        {
            menu_builder = menu_builder.item(&app_sub);
        }
    }

    for slot_node in &menu_nodes {
        match build_submenu_recursive(&app, slot_node, &mut used_ids) {
            Ok(sub) => {
                menu_builder = menu_builder.item(&sub);
            }
            Err(e) => {
                log::error!("构建原生顶级槽位 [{}] 失败: {}", slot_node.label, e);
            }
        }
    }

    let menu = menu_builder.build().map_err(|e| format!("构建原生主菜单树失败: {}", e))?;
    app.set_menu(menu).map_err(|e| format!("应用原生菜单到窗口失败: {}", e))?;
    log::info!("原生菜单树同步成功，顶级槽位数: {}", menu_nodes.len());
    Ok(())
}

#[tauri::command]
fn py_get_runtime_info() -> Result<python_runtime::PythonRuntimeInfo, String> {
    python_runtime::inspect_python_runtime()
}

#[tauri::command]
fn py_exec_code(code: String) -> Result<python_runtime::PythonExecResult, String> {
    python_runtime::run_python_code(&code)
}

#[tauri::command]
fn py_exec_cell(session_id: String, code: String) -> Result<python_runtime::PythonExecResult, String> {
    python_runtime::run_interactive_cell(&session_id, &code)
}

#[tauri::command]
fn py_reset_session(session_id: String) -> Result<(), String> {
    python_runtime::reset_interactive_session(&session_id)
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]

pub fn run() {
    tauri::Builder::default()
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }

            // Menu Slot Architecture: Load bundled full menu nodes at startup to guarantee complete native menu
            use tauri::menu::{MenuBuilder, MenuItemBuilder, SubmenuBuilder};
            let handle = app.handle();
            let mut used_ids = std::collections::HashSet::new();
            let mut menu_builder = MenuBuilder::new(handle);

            #[cfg(target_os = "macos")]
            {
                used_ids.insert("about".to_string());
                used_ids.insert("settings".to_string());
                if let Ok(app_sub) = SubmenuBuilder::new(handle, "ChemDraw-RS")
                    .item(&MenuItemBuilder::with_id("about", "关于 ChemDraw-RS (About)...").build(handle)?)
                    .separator()
                    .item(&MenuItemBuilder::with_id("settings", "首选项与设置 (Settings)...").accelerator("CmdOrCtrl+,").build(handle)?)
                    .separator()
                    .services()
                    .separator()
                    .hide()
                    .hide_others()
                    .show_all()
                    .separator()
                    .quit()
                    .build()
                {
                    menu_builder = menu_builder.item(&app_sub);
                }
            }

            let initial_nodes = load_bundled_menu_nodes();
            for root_node in &initial_nodes {
                if let Ok(sub) = build_submenu_recursive(handle, root_node, &mut used_ids) {
                    menu_builder = menu_builder.item(&sub);
                }
            }

            let initial_menu = menu_builder.build()?;
            app.set_menu(initial_menu)?;

            Ok(())
        })
        .on_menu_event(|app, event| {
            let id = event.id().0.clone();
            let _ = app.emit("menu-event", &id);
        })
        .invoke_handler(tauri::generate_handler![
            // Workspace & Native File System
            open_folder_dialog,
            open_file_dialog,
            open_stationery_dialog,
            scan_stationery_directories,
            load_stationery_file,
            open_stationery_folder,
            scan_sample_files,
            open_samples_folder,
            save_file_dialog,
            read_workspace_directory,
            read_chemical_file,
            save_chemical_file,
            save_text_file,
            create_workspace_item,
            delete_workspace_item,
            rename_workspace_item,
            sync_menu_item_checked,

            // Storage Subsystem (SQLite & LanceDB Vector Store)
            db_search_documents,
            db_list_recent_documents,
            db_delete_document,
            db_clear_recent_documents,
            db_save_session_draft,
            db_list_session_drafts,
            db_remove_session_draft,
            db_save_custom_template,
            db_list_custom_templates,
            db_delete_custom_template,
            vector_upsert_molecule,
            vector_search_similar,
            vector_delete,
            compute_molecule_embedding,

            // Binary Container & Plugin Packaging
            export_binary_format,
            import_binary_format,
            render_cdxml_native_image,
            render_molecule_native_image,
            render_cdxml_native_svg,
            parse_cdxml_structure,
            convert_format_to_xcdx,
            convert_xcdx_to_format,
            unpack_plugin_zip,
            import_plugin_zip_dialog,
            generate_sample_peptide_plugin_zip,

            // Wasm Microkernel Plugin Sandbox
            list_wasm_plugins,
            get_wasm_plugin_menus,
            dispatch_wasm_plugin_command,
            reload_wasm_plugins,

            // Core Transaction Engine
            doc_open,
            doc_promote_to_cad,
            doc_close,
            doc_get,
            doc_render_raster,
            doc_apply_op,
            doc_set_molecule,
            doc_undo_session,
            doc_redo_session,
            doc_select_at_point,
            doc_select_in_rect,
            doc_select_in_polygon,
            doc_translate_selection,
            doc_clean_up,
            doc_align_selected,
            doc_distribute_selected,
            doc_calculate_properties,
            doc_calculate_physical_props,
            doc_validate_structure,
            doc_generate_3d,
            doc_get_structure_preview,
            doc_apply_structure_tool,
            doc_apply_ring_tool,
            doc_apply_chem_tool,
            doc_extract_selected_fragment,
            elements_list_all,
            elements_list_favorites,
            elements_toggle_favorite,
            nickname_list_all,
            nickname_query_page,
            nickname_list_categories,
            nickname_save,
            nickname_delete,
            nickname_get_preview,
            doc_export_selection_clipboard,
            doc_cut_selected,
            doc_paste_text,
            smiles_to_molecule,
            molecule_to_smiles,
            doc_commit_snapshot,
            doc_undo,
            doc_redo,
            doc_can_undo_redo,
            get_system_fonts,
            sync_native_menu,

            // Embedded Python & Jupyter Kernel Subsystem
            py_get_runtime_info,
            py_exec_code,
            py_exec_cell,
            py_reset_session,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

#[cfg(test)]
mod menu_tests {
    use super::*;

    #[test]
    fn test_load_bundled_menu_nodes_success() {
        let nodes = load_bundled_menu_nodes();
        assert_eq!(nodes.len(), 6, "必须成功构建全部 6 个内置顶级槽位");

        let slot_ids: Vec<&str> = nodes.iter().map(|n| n.id.as_str()).collect();
        assert!(slot_ids.contains(&"File"));
        assert!(slot_ids.contains(&"Edit"));
        assert!(slot_ids.contains(&"View"));
        assert!(slot_ids.contains(&"Object"));
        assert!(slot_ids.contains(&"Structure"));
        assert!(slot_ids.contains(&"Help"));

        for node in &nodes {
            let child_count = node.children.as_ref().map(|c| c.len()).unwrap_or(0);
            assert!(
                child_count > 0,
                "槽位 {} 不能为空，当前子项数: {}",
                node.id,
                child_count
            );
        }
    }
}
