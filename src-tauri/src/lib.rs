mod wasm_host;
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
        let h1 = ((atom.element.atomic_number() as usize) * 31) % 768;
        vec[h1] += 1.0;
        let h2 = ((atom.element.symbol().as_bytes().iter().map(|&b| b as usize).sum::<usize>()) * 59) % 768;
        vec[h2] += 0.5;
    }
    for bond in &mol.bonds {
        let btype_val = match bond.bond_type {
            BondType::Single => 1,
            BondType::Double => 2,
            BondType::Triple => 3,
            BondType::Aromatic => 4,
            BondType::Wedge => 5,
            BondType::Hash => 6,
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
        "cdx" => Ok(chemdraw_rs::features::molecule_to_cdx(&mol)),
        "xcdx" => {
            let pkg = chemdraw_rs::features::XcdxPackage::from_molecule(mol);
            chemdraw_rs::features::write_xcdx_package(&pkg)
        }
        "png" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            chemdraw_rs::features::export_to_png(&mol, &style, 300, true)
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
fn import_binary_format(bytes: Vec<u8>, format: String) -> Result<Molecule, String> {
    match format.to_lowercase().as_str() {
        "cdx" => chemdraw_rs::features::cdx_to_molecule(&bytes),
        "xcdx" => {
            let pkg = chemdraw_rs::features::read_xcdx_package(&bytes)?;
            Ok(pkg.molecule)
        }
        _ => Err(format!("不支持的二进制导入格式: {}", format)),
    }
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

#[tauri::command]
fn scan_sample_files(
    custom_paths: Option<Vec<String>>,
) -> Result<Vec<chemdraw_rs::formats::SampleSummary>, String> {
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

    Ok(chemdraw_rs::formats::scan_samples_in_dirs(&scan_dirs))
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
    pub molecule: Molecule,
    pub atom_count: usize,
    pub bond_count: usize,
    pub is_transmuted_to_xcdx: bool,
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

    let (mol, fmt, orig_fmt, transmuted) = match ext.as_str() {
        "cdxml" => {
            let content =
                std::fs::read_to_string(path).map_err(|e| format!("读取 CDXML 文件失败: {}", e))?;
            let pkg = chemdraw_rs::features::XcdxPackage::from_cdxml(&content)?;
            (pkg.molecule, "xcdx".to_string(), Some("cdxml".to_string()), true)
        }
        "cdx" => {
            let bytes =
                std::fs::read(path).map_err(|e| format!("读取 CDX 文件失败: {}", e))?;
            let pkg = chemdraw_rs::features::XcdxPackage::from_cdx(&bytes)?;
            (pkg.molecule, "xcdx".to_string(), Some("cdx".to_string()), true)
        }
        "xcdx" => {
            let bytes =
                std::fs::read(path).map_err(|e| format!("读取 XCDX 文件失败: {}", e))?;
            let pkg = chemdraw_rs::features::read_xcdx_package(&bytes)?;
            (pkg.molecule, "xcdx".to_string(), None, false)
        }
        "mol" | "sdf" => {
            let content =
                std::fs::read_to_string(path).map_err(|e| format!("读取 Molfile 失败: {}", e))?;
            let m = chemdraw_rs::features::import_molfile_v2000(&content)?;
            (m, "mol".to_string(), None, false)
        }
        "json" => {
            let content =
                std::fs::read_to_string(path).map_err(|e| format!("读取 JSON 失败: {}", e))?;
            let m: Molecule = serde_json::from_str(&content)
                .map_err(|e| format!("反序列化分子数据失败: {}", e))?;
            (m, "json".to_string(), None, false)
        }
        "smi" | "smiles" | "txt" => {
            let content =
                std::fs::read_to_string(path).map_err(|e| format!("读取 SMILES 失败: {}", e))?;
            let first_line = content.lines().next().unwrap_or("").trim();
            let m = chemdraw_rs::chem::smiles_to_molecule(first_line, [300.0, 300.0])?;
            (m, "smiles".to_string(), None, false)
        }
        _ => return Err(format!("不支持的化学文件类型: .{}", ext)),
    };

    let atom_count = mol.atoms.len();
    let bond_count = mol.bonds.len();

    index_file_in_db(&file_path, &file_name, &fmt, &mol);

    Ok(LoadedChemicalFile {
        file_path,
        file_name,
        format: fmt,
        original_format: orig_fmt,
        molecule: mol,
        atom_count,
        bond_count,
        is_transmuted_to_xcdx: transmuted,
    })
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
fn save_chemical_file(file_path: String, mol: Molecule, format: String) -> Result<usize, String> {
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

    let written_len = match effective_format.as_str() {
        "cdxml" => {
            let xml = chemdraw_rs::features::molecule_to_cdxml(&mol);
            std::fs::write(&path, xml.as_bytes()).map_err(|e| format!("写入 CDXML 失败: {}", e))?;
            xml.len()
        }
        "mol" | "molfile" => {
            let mol_text = chemdraw_rs::features::export_molfile_v2000(&mol, "ChemDraw-RS");
            std::fs::write(&path, mol_text.as_bytes()).map_err(|e| format!("写入 Molfile 失败: {}", e))?;
            mol_text.len()
        }
        "cdx" => {
            let bytes = chemdraw_rs::features::molecule_to_cdx(&mol);
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 CDX 失败: {}", e))?;
            bytes.len()
        }
        "xcdx" => {
            let pkg = chemdraw_rs::features::XcdxPackage::from_molecule(mol.clone());
            let bytes = chemdraw_rs::features::write_xcdx_package(&pkg)?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 XCDX 失败: {}", e))?;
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
            let bytes = chemdraw_rs::features::export_to_png(&mol, &style, 300, true)?;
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
            let smi = chemdraw_rs::chem::molecule_to_smiles(&mol);
            std::fs::write(&path, smi.as_bytes()).map_err(|e| format!("写入 SMILES 失败: {}", e))?;
            smi.len()
        }
        "json" => {
            let json = serde_json::to_string_pretty(&mol).map_err(|e| format!("序列化 JSON 失败: {}", e))?;
            std::fs::write(&path, json.as_bytes()).map_err(|e| format!("写入 JSON 失败: {}", e))?;
            json.len()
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
fn convert_format_to_xcdx(bytes: Vec<u8>, from_format: String) -> Result<Vec<u8>, String> {
    match from_format.to_lowercase().as_str() {
        "cdxml" => {
            let xml = String::from_utf8(bytes).map_err(|e| format!("UTF-8 解析失败: {}", e))?;
            chemdraw_rs::features::convert_cdxml_to_xcdx(&xml)
        }
        "cdx" => chemdraw_rs::features::convert_cdx_to_xcdx(&bytes),
        _ => Err(format!("不支持转换为 XCDX 的格式: {}", from_format)),
    }
}

#[tauri::command]
fn convert_xcdx_to_format(xcdx_bytes: Vec<u8>, to_format: String) -> Result<Vec<u8>, String> {
    match to_format.to_lowercase().as_str() {
        "cdxml" => {
            let xml = chemdraw_rs::features::convert_xcdx_to_cdxml(&xcdx_bytes)?;
            Ok(xml.into_bytes())
        }
        "cdx" => chemdraw_rs::features::convert_xcdx_to_cdx(&xcdx_bytes),
        _ => Err(format!("不支持从 XCDX 导出的格式: {}", to_format)),
    }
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

            // macOS Native Top Menu Bar (Clean CAD / VSCode Hierarchy with native accelerators)
            use tauri::menu::{CheckMenuItemBuilder, MenuBuilder, MenuItemBuilder, SubmenuBuilder};
            let handle = app.handle();

            let settings_item = MenuItemBuilder::with_id("settings", "首选项与设置 (Settings)...")
                .accelerator("CmdOrCtrl+,")
                .build(handle)?;

            let new_item = MenuItemBuilder::with_id("new", "新建画稿 (New Document)")
                .accelerator("CmdOrCtrl+N")
                .build(handle)?;

            let open_item = MenuItemBuilder::with_id("open", "打开文件 (Open File)...")
                .accelerator("CmdOrCtrl+O")
                .build(handle)?;

            let open_folder_item = MenuItemBuilder::with_id("open_folder", "打开文件夹 (Open Folder)...")
                .accelerator("CmdOrCtrl+Shift+O")
                .build(handle)?;

            let save_item = MenuItemBuilder::with_id("save", "保存画稿 (Save)")
                .accelerator("CmdOrCtrl+S")
                .build(handle)?;

            let save_as_item = MenuItemBuilder::with_id("save_as", "另存为 (Save As)...")
                .accelerator("CmdOrCtrl+Shift+S")
                .build(handle)?;

            let print_item = MenuItemBuilder::with_id("print", "打印画稿 (Print)...")
                .accelerator("CmdOrCtrl+P")
                .build(handle)?;

            let new_stationery_sub = SubmenuBuilder::new(handle, "从样式表新建 (New from Stationery)")
                .text("template_acs", "ACS Document 1996 (JACS)")
                .text("template_adv_synth_catal", "Adv. Synth. Catal. Document")
                .text("template_dark", "Dark Mode (深色模式)")
                .text("template_idraw_styles", "I Draw Styles (现代极简)")
                .text("template_j_chin_chem_soc", "J. Chin. Chem. Soc. Doc (中国化学会志)")
                .text("template_j_het_chem", "J. Het. Chem (杂环化学)")
                .text("template_j_mol_mod_1col", "J. Mol. Mod. (1 Column 单栏)")
                .text("template_j_mol_mod_2col", "J. Mol. Mod. (2 Column 双栏)")
                .text("template_labeled_monomers", "Labeled Monomers (生物单体标签)")
                .text("template_nature", "Nature Research Document")
                .text("template_a4", "New A4 Document (国际标准 A4)")
                .text("template_new_document", "New Document (标准空白画卷)")
                .text("template_slide", "New Slide (演示幻灯片 16:9)")
                .text("template_phytomedicine", "Phytomedicine Document (植物医学)")
                .text("template_rsc_1col", "RSC (1 Column) Document (英国皇家化学会单栏)")
                .text("template_rsc", "RSC (2 Column) Document (英国皇家化学会双栏)")
                .text("template_science_of_synthesis", "Science of Synthesis (Thieme 合成大典)")
                .text("template_terminal_carbons", "Show Terminal Carbon Labels (显式末端碳)")
                .text("template_synlett", "SYNTHESIS, SYNLETT Document")
                .text("template_verlag_helv", "Verlag Helv. Chim. Acta Doc (瑞士化学会志)")
                .text("template_wiley", "Wiley Document (Angewandte Chemie)")
                .separator()
                .text("browse_stationery", "📂 浏览磁盘样式表... (Browse Stationery from Disk...)")
                .text("open_stationery_folder", "📁 打开样式表存储目录... (Open Stationery Folder)")
                .build()?;

            let organic_rxn_sub = SubmenuBuilder::new(handle, "有机化学反应机理 (Organic Reactions)")
                .text("sample_alkenes", "烯烃反应机理全景 (Alkenes Reactions)")
                .text("sample_alkynes_internal", "内部炔烃反应全集 (Alkynes Internal)")
                .text("sample_alkynes_terminal", "末端炔烃反应全集 (Alkynes Terminal)")
                .text("sample_condensation", "缩合反应机理集锦 (Condensation Reactions)")
                .text("sample_grignard_cc", "格氏试剂 C-C 键构建 (Grignard C-C Couplings)")
                .text("sample_grignard_cx", "格氏试剂制备与转化 (Grignard C-X)")
                .text("sample_sn2_substitution", "亲核取代 Sn2 立体反转 (Nucleophilic Substitution Sn2)")
                .text("sample_spps_peptide", "Merrifield 固相多肽合成 (SPPS)")
                .build()?;

            let structure_stereo_sub = SubmenuBuilder::new(handle, "结构与立体化学 (Structure & Stereochemistry)")
                .text("sample_carbon_hybridization", "碳轨道杂化与立体几何 (Carbon Hybridization)")
                .text("sample_constitutional_isomerism", "构造异构体图谱 (Constitutional Isomerism)")
                .text("sample_stereoisomerism", "立体异构全解析 (Stereoisomerism)")
                .text("sample_beta_cypermethrin", "高效氯氰菊酯立体构型 (β-Cypermethrin)")
                .build()?;

            let biochem_peptides_sub = SubmenuBuilder::new(handle, "生化代谢与多肽 (Biochemical & Peptides)")
                .text("sample_alcohol_metabolism", "乙醇代谢全通路 (Alcohol Metabolism)")
                .text("sample_catecholamines", "儿茶酚胺神经递质合成 (Catecholamines)")
                .text("sample_citric_acid_cycle", "柠檬酸循环 / TCA 循环 (Citric Acid Cycle)")
                .text("sample_creatine_synthesis", "肌酸生物合成途径 (Creatine Synthesis)")
                .text("sample_cyclic_peptide", "环肽立体骨架与侧链 (Cyclic Peptide)")
                .text("sample_human_insulin", "人胰岛素二硫键完整结构 (Human Insulin)")
                .text("sample_pituitary_hormones", "垂体激素化学结构全图 (Pituitary Hormones)")
                .text("sample_vasopressin_peptides", "血管加压素类似物家族 (Vasopressin Peptides)")
                .build()?;

            let cellular_pathways_sub = SubmenuBuilder::new(handle, "细胞生物与信号通路 (Cellular & Pathways)")
                .text("sample_antigen_pathway", "抗原提呈信号通路 (Antigen Pathway)")
                .text("sample_cell_structure", "真核细胞超微结构图 (Cell Structure)")
                .text("sample_codon_triplets", "遗传密码子三联体速查 (Codon Triplets)")
                .text("sample_endocrine_system", "人体内分泌系统与调控 (Endocrine System)")
                .text("sample_gpcr_pathway", "GPCR 信号网络 (GPCR Pathway)")
                .text("sample_hiv_infections", "HIV 病毒侵染生命周期 (HIV Infections)")
                .text("sample_jak_stat_pathway", "JAK-STAT 细胞因子信号传导 (JAK-STAT Pathway)")
                .text("sample_pten_pathway", "PTEN 抑癌通路调控网络 (PTEN Pathway)")
                .text("sample_rtk_ras_pathway", "RTK-Ras-MAPK 信号通路 (RTK-RAS Pathway)")
                .text("sample_mtor_signalling", "mTOR 营养代谢感应通路 (mTOR Signalling)")
                .text("sample_p53_pathway", "p53 DNA损伤修复与凋亡 (p53 Pathway)")
                .text("sample_pbi_plasmid", "pBI 质粒表达载体物理图谱 (pBI Plasmid)")
                .build()?;

            let hotkeys_guides_sub = SubmenuBuilder::new(handle, "官方热键与速查手册 (ChemDraw Hotkeys & Guides)")
                .text("sample_hotkeys_macos", "ChemDraw macOS 热键全图速查 (Hotkeys macOS)")
                .text("sample_hotkeys", "ChemDraw 键盘热键全图速查 (Hotkeys Cheat Sheet)")
                .text("sample_shortcuts_macos", "macOS 快捷键速查表 (Shortcuts macOS)")
                .text("sample_shortcuts", "常用快捷键全图速查表 (Shortcuts Cheat Sheet)")
                .build()?;

            let open_samples_sub = SubmenuBuilder::new(handle, "打开示例图例 (Open Samples)")
                .item(&organic_rxn_sub)
                .item(&structure_stereo_sub)
                .item(&biochem_peptides_sub)
                .item(&cellular_pathways_sub)
                .item(&hotkeys_guides_sub)
                .separator()
                .text("open_samples_folder", "📁 打开示例文件存储目录... (Open Samples Folder)")
                .build()?;

            let apply_settings_sub = SubmenuBuilder::new(handle, "应用期刊样式规范 (Apply Settings from)")
                .text("apply_style_acs", "ACS Document 1996 (JACS)")
                .text("apply_style_adv_synth_catal", "Adv. Synth. Catal. Document")
                .text("apply_style_dark", "Dark Mode (深色模式)")
                .text("apply_style_idraw_styles", "I Draw Styles (现代极简)")
                .text("apply_style_j_chin_chem_soc", "J. Chin. Chem. Soc. Doc (中国化学会志)")
                .text("apply_style_j_het_chem", "J. Het. Chem (杂环化学)")
                .text("apply_style_j_mol_mod_1col", "J. Mol. Mod. (1 Column 单栏)")
                .text("apply_style_j_mol_mod_2col", "J. Mol. Mod. (2 Column 双栏)")
                .text("apply_style_labeled_monomers", "Labeled Monomers (生物单体标签)")
                .text("apply_style_nature", "Nature Research Document")
                .text("apply_style_a4", "New A4 Document (国际标准 A4)")
                .text("apply_style_new_document", "New Document (标准空白画卷)")
                .text("apply_style_slide", "New Slide (演示幻灯片 16:9)")
                .text("apply_style_phytomedicine", "Phytomedicine Document (植物医学)")
                .text("apply_style_rsc_1col", "RSC (1 Column) Document (英国皇家化学会单栏)")
                .text("apply_style_rsc", "RSC (2 Column) Document (英国皇家化学会双栏)")
                .text("apply_style_science_of_synthesis", "Science of Synthesis (Thieme 合成大典)")
                .text("apply_style_terminal_carbons", "Show Terminal Carbon Labels (显式末端碳)")
                .text("apply_style_synlett", "SYNTHESIS, SYNLETT Document")
                .text("apply_style_verlag_helv", "Verlag Helv. Chim. Acta Doc (瑞士化学会志)")
                .text("apply_style_wiley", "Wiley Document (Angewandte Chemie)")
                .separator()
                .text("apply_stationery_browse", "📂 从磁盘样式表应用规范... (Apply from Disk Stationery...)")
                .build()?;

            let mut recent_builder = SubmenuBuilder::new(handle, "打开最近 (Open Recent)");
            if let Ok(db) = get_db() {
                if let Ok(recent_docs) = db.list_recent_documents(10) {
                    if !recent_docs.is_empty() {
                        for doc in recent_docs {
                            let label = format!("{} ({})", doc.file_name, doc.file_format.to_uppercase());
                            let id = format!("open_file:{}", doc.file_path);
                            recent_builder = recent_builder.text(&id, &label);
                        }
                        recent_builder = recent_builder.separator();
                    }
                }
            }
            let recent_sub = recent_builder
                .text("clear_recent", "清除记录 (Clear Recent)")
                .build()?;

            let import_sub = SubmenuBuilder::new(handle, "导入化学结构 (Import)")
                .text("import_smiles", "SMILES 化学字符串 (SMILES)...")
                .text("import_cdxml", "ChemDraw CDXML (*.cdxml)...")
                .text("import_cdx", "ChemDraw 二进制 (*.cdx)...")
                .text("import_mol", "MDL Molfile (*.mol)...")
                .build()?;

            let export_sub = SubmenuBuilder::new(handle, "导出为 (Export As)")
                .text("export_cdxml", "ChemDraw CDXML 交换格式 (*.cdxml)...")
                .text("export_cdx", "ChemDraw 二进制 (*.cdx)...")
                .text("export_xcdx", "ChemDraw Office 复合包 (*.xcdx)...")
                .text("export_mol", "MDL Molfile (*.mol)...")
                .separator()
                .text("export_svg", "SVG 矢量图形 (*.svg)...")
                .text("export_png", "高分辨率 PNG 图像 (300 DPI)...")
                .text("export_pdf", "出版级排版 PDF (*.pdf)...")
                .build()?;

            let file_sub = SubmenuBuilder::new(handle, "File")
                .item(&new_item)
                .item(&new_stationery_sub)
                .item(&open_samples_sub)
                .separator()
                .item(&open_item)
                .item(&open_folder_item)
                .item(&recent_sub)
                .separator()
                .item(&save_item)
                .item(&save_as_item)
                .text("save_all", "全部保存 (Save All)")
                .text("revert", "恢复未修改状态 (Revert to Saved)")
                .separator()
                .item(&import_sub)
                .item(&export_sub)
                .separator()
                .text("page_setup", "页面排版与打印设置 (Page Setup)...")
                .item(&print_item)
                .separator()
                .text("doc_settings", "文档设置 (Document Settings)...")
                .text("doc_properties", "文档属性与元数据 (Document Properties)...")
                .text("clear_annotations", "清除文档批注 (Clear Annotations)")
                .item(&apply_settings_sub)
                .separator()
                .item(&settings_item)
                .separator()
                .close_window()
                .build()?;

            let copy_as_sub = SubmenuBuilder::new(handle, "高级复制 (Copy As)")
                .item(&MenuItemBuilder::with_id("copy_smiles", "复制为 SMILES 字符串").accelerator("Alt+CmdOrCtrl+C").build(handle)?)
                .item(&MenuItemBuilder::with_id("copy_cdxml", "复制为 CDXML 交换文本").accelerator("CmdOrCtrl+D").build(handle)?)
                .item(&MenuItemBuilder::with_id("copy_mol", "复制为 MDL Molfile (V2000)").accelerator("Alt+Shift+CmdOrCtrl+O").build(handle)?)
                .item(&MenuItemBuilder::with_id("copy_mol_v3000", "复制为 MDL Molfile (V3000)").accelerator("Alt+CmdOrCtrl+O").build(handle)?)
                .text("copy_svg", "复制为 SVG 矢量代码")
                .text("copy_inchi", "复制为 InChI 标识符")
                .text("copy_inchikey", "复制为 InChIKey 标准哈希")
                .text("copy_png", "复制为高清 PNG 图像到剪贴板")
                .build()?;

            let paste_special_sub = SubmenuBuilder::new(handle, "特殊粘贴 (Paste Special)")
                .item(&MenuItemBuilder::with_id("paste_smiles", "粘贴 SMILES 结构...").accelerator("Alt+CmdOrCtrl+P").build(handle)?)
                .text("paste_name", "粘贴品名转结构 (Name as Structure)...")
                .text("paste_inchi", "粘贴 InChI 结构...")
                .item(&MenuItemBuilder::with_id("paste_mol", "粘贴 MDL Molfile (V2000/V3000)...").accelerator("Alt+Shift+CmdOrCtrl+P").build(handle)?)
                .text("paste_cdxml", "粘贴 CDXML 文本...")
                .text("paste_sequence", "粘贴生物多肽/核酸序列 (Sequence)...")
                .build()?;

            let edit_sub = SubmenuBuilder::new(handle, "Edit")
                .undo()
                .redo()
                .item(&MenuItemBuilder::with_id("repeat_last_action", "重复上一步操作 (Repeat Last Action)").accelerator("CmdOrCtrl+Y").build(handle)?)
                .separator()
                .cut()
                .copy()
                .paste()
                .item(&MenuItemBuilder::with_id("clear", "清除所选图元 (Clear Selection)").accelerator("Delete").build(handle)?)
                .select_all()
                .item(&MenuItemBuilder::with_id("invert_selection", "反向选择 (Invert Selection)").accelerator("CmdOrCtrl+Shift+I").build(handle)?)
                .separator()
                .item(&copy_as_sub)
                .item(&paste_special_sub)
                .separator()
                .item(&MenuItemBuilder::with_id("show_clipboard", "显示剪贴板监视器 (Show Clipboard)...").build(handle)?)
                .text("clear_canvas", "清空整张画布 (Clear Entire Canvas)")
                .build()?;

            let toggle_sidebar_item = CheckMenuItemBuilder::with_id("toggle_sidebar", "主侧边栏 (Primary Side Bar)")
                .accelerator("CmdOrCtrl+B")
                .checked(true)
                .build(handle)?;

            let toggle_inspector_item = CheckMenuItemBuilder::with_id("toggle_inspector", "辅助侧边栏 (Secondary Side Bar)")
                .accelerator("CmdOrCtrl+Alt+B")
                .checked(false)
                .build(handle)?;

            let toggle_panel_item = CheckMenuItemBuilder::with_id("toggle_panel", "底部面板 (Panel)")
                .accelerator("CmdOrCtrl+J")
                .checked(false)
                .build(handle)?;

            let toggle_activity_bar_item = CheckMenuItemBuilder::with_id("toggle_activity_bar", "活动栏 (Activity Bar)")
                .checked(true)
                .build(handle)?;

            let toggle_status_bar_item = CheckMenuItemBuilder::with_id("toggle_status_bar", "状态栏 (Status Bar)")
                .checked(true)
                .build(handle)?;

            let other_toolbars_sub = SubmenuBuilder::new(handle, "常用化学图元工具箱 (Chemical Graphic Toolbars)")
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_accessories", "实验仪器与配件 (Accessories)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_arrows", "反应与机理箭头 (Arrows)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_brackets", "括号与聚合物标记 (Brackets)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_chains", "碳链与侧链生成工具 (Chains)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_chemical_symbols", "化学符号与孤对电子 (Chemical Symbols)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_chromatography", "薄层色谱板图元 (Chromatography Tools)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_colors", "标准化学调色板 (Colors)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_curves", "自由曲线与样条 (Curves)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_dotted_bonds", "虚线与配位键 (Dotted/Dashed Bonds)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_drawing_elements", "图形绘图基元 (Drawing Elements)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_fragments", "常用化学基团 (Fragments)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_multiple_bonds", "多重重键工具 (Multiple Bonds)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_orbitals", "原子与杂化分子轨道 (Orbitals)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_pen_tools", "贝塞尔矢量钢笔 (Pen Tools)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_query_tools", "数据库检索标记 (Query Tools)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_helm", "HELM 单体工具栏 (HELM Monomers)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_biodraw", "BioDraw 生物绘制工具栏 (BioDraw)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_polymorph_monomers", "多肽/多态单体库 (Polymorph Monomers)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_markush_query", "Markush 专利检索工具 (Markush Query)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_ai_copilot", "AI 智能绘图助手 (Copilot)").checked(false).build(handle)?)
                .build()?;

            let templates_sub = SubmenuBuilder::new(handle, "模板库调色板 (Templates)")
                .item(&CheckMenuItemBuilder::with_id("template_aromatics", "Aromatics (芳香多环烃)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_amino_acids", "Amino Acids (天然氨基酸)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_anatomy", "Anatomy & BioArt (生物结构与器官)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_bicyclics", "Bicyclics (桥环体系)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_bio_instruments", "Bio Instruments (实验室仪器)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_conformers", "Conformers (椅式/纽曼投影构象)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_cycloalkanes", "Cycloalkanes (标准环烷烃)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_dna_rna", "DNA & RNA (核酸与碱基对)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_functional_groups", "Functional Groups (常用官能团与保护基)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_hexoses", "Hexoses (己糖吡喃糖椅式)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_nanotubes", "Nanotubes & Fullerenes (碳纳米管与富勒烯)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_polyhedra", "Polyhedra & Metallocenes (多面体与茂金属)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("template_supramolecules", "Supramolecules (冠醚与超分子)").checked(false).build(handle)?)
                .separator()
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_templates_plugin", "打开完整模板库浏览器 (All Templates)...").checked(false).build(handle)?)
                .build()?;

            let toolbars_sub = SubmenuBuilder::new(handle, "工具栏 (Toolbars)")
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_main", "主化学工具箱 (Main ChemTools)").checked(true).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_quick", "CAD 快捷工具栏 (Quick Toolbar)").checked(true).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_text", "文本排版工具箱 (Text Toolbar)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_object", "对象排版工具箱 (Object Toolbar)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_structure", "化学结构工具栏 (Structure Toolbar)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_style", "样式与字体工具栏 (Style Toolbar)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_highlight_color", "高亮颜色工具栏 (Highlight Color)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_ring_fill", "环填充颜色工具栏 (Ring Fill Colors)").checked(false).build(handle)?)
                .separator()
                .item(&other_toolbars_sub)
                .build()?;

            let windows_sub = SubmenuBuilder::new(handle, "辅助分析视窗 (Windows)")
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_analysis_window", "化学分析窗口 (Analysis Window)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_properties_window", "理化属性窗口 (Chemical Properties Window)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_stoichiometry_window", "化学计量分析窗口 (Stoichiometry Window)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_info_window", "几何坐标与尺寸窗口 (Info Window)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_periodic_table_window", "元素周期表浮动窗口 (Periodic Table Window)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_character_map_window", "特殊字符映射表窗口 (Character Map Window)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_chem3d_window", "Chem3D 实时联动视窗 (Chem3D HotLink Window)").checked(false).build(handle)?)
                .build()?;

            let appearance_sub = SubmenuBuilder::new(handle, "外观 (Appearance)")
                .item(&toggle_sidebar_item)
                .item(&toggle_inspector_item)
                .item(&toggle_panel_item)
                .separator()
                .item(&toggle_activity_bar_item)
                .item(&toggle_status_bar_item)
                .separator()
                .text("reset_layout", "重置窗口布局为出厂默认 (Reset Layout)")
                .build()?;

            let zoom_sub = SubmenuBuilder::new(handle, "缩放 (Zoom)")
                .item(&MenuItemBuilder::with_id("actual_size", "实际物理尺寸 100% (Actual Size)").accelerator("CmdOrCtrl+0").build(handle)?)
                .item(&MenuItemBuilder::with_id("fit_screen", "适应屏幕大小 (Show Document)").accelerator("CmdOrCtrl+9").build(handle)?)
                .item(&MenuItemBuilder::with_id("zoom_in", "放大视口 (Magnify)").accelerator("CmdOrCtrl+=").build(handle)?)
                .item(&MenuItemBuilder::with_id("zoom_out", "缩小视口 (Reduce)").accelerator("CmdOrCtrl+-").build(handle)?)
                .separator()
                .text("zoom_12", "12%")
                .text("zoom_25", "25%")
                .text("zoom_50", "50%")
                .text("zoom_75", "75%")
                .text("zoom_100", "100%")
                .text("zoom_150", "150%")
                .text("zoom_200", "200%")
                .text("zoom_400", "400%")
                .text("zoom_600", "600%")
                .text("zoom_800", "800%")
                .separator()
                .text("custom_zoom", "自定义缩放比例 (Other...)... ")
                .build()?;

            let view_sub = SubmenuBuilder::new(handle, "View")
                .item(&MenuItemBuilder::with_id("toggle_crosshair", "十字准星 (Show Crosshair)").accelerator("Alt+CmdOrCtrl+X").build(handle)?)
                .item(&MenuItemBuilder::with_id("toggle_ruler", "CAD 尺寸标尺 (Show Rulers)").accelerator("Alt+CmdOrCtrl+R").build(handle)?)
                .item(&MenuItemBuilder::with_id("toggle_grid", "显示 CAD 背景网格 (Grid)").accelerator("CmdOrCtrl+'").build(handle)?)
                .separator()
                .item(&appearance_sub)
                .item(&toolbars_sub)
                .item(&templates_sub)
                .item(&windows_sub)
                .separator()
                .text("toggle_warnings", "化学价态检查与警告 (Chemical Warnings)")
                .text("reaction_interpretation", "反应机理解析分色 (Reaction Interpretation)")
                .separator()
                .item(&zoom_sub)
                .separator()
                .item(&MenuItemBuilder::with_id("add_splitter", "添加/切换双联视口分割 (Add Splitter)").accelerator("Shift+Alt+CmdOrCtrl+S").build(handle)?)
                .text("toggle_3d", "🌐 切换 3D 立体球棍模型视角")
                .text("toggle_snapping", "开启 / 关闭角度吸附捕捉 (Snapping)")
                .build()?;

            let apply_settings_sub = SubmenuBuilder::new(handle, "应用对象样式规范 (Apply Object Settings from)")
                .text("apply_settings_other", "Other...")
                .text("apply_settings_current", "Current Document")
                .separator()
                .text("apply_settings_acs", "ACS Document 1996")
                .text("apply_settings_adv_synth", "Adv. Synth. Catal. Document")
                .text("apply_settings_dark", "Dark Mode")
                .text("apply_settings_idraw", "I Draw Styles")
                .text("apply_settings_j_chin_chem", "J. Chin. Chem. Soc. Document")
                .text("apply_settings_j_het_chem", "J. Het. Chem")
                .text("apply_settings_j_mol_mod_1", "J. Mol. Mod. (1 Column)")
                .text("apply_settings_j_mol_mod_2", "J. Mol. Mod. (2 Column)")
                .text("apply_settings_labeled_monomers", "Labeled Monomers")
                .text("apply_settings_nature", "Nature Research Document")
                .text("apply_settings_new_a4", "New A4 Document")
                .text("apply_settings_new_doc", "New Document")
                .text("apply_settings_new_slide", "New Slide")
                .text("apply_settings_phytomedicine", "Phytomedicine Document")
                .text("apply_settings_rsc_1", "RSC (1 Column) Document")
                .text("apply_settings_rsc_2", "RSC (2 Column) Document")
                .text("apply_settings_science_synthesis", "Science of Synthesis")
                .text("apply_settings_terminal_carbon", "Show Terminal Carbon Labels")
                .text("apply_settings_synthesis_synlett", "SYNTHESIS, SYNLETT Document")
                .text("apply_settings_verlag", "Verlag Helv. Chim. Acta Doc")
                .text("apply_settings_wiley", "Wiley Document")
                .build()?;

            let add_frame_sub = SubmenuBuilder::new(handle, "添加边框 (Add Frame)")
                .text("frame_brackets", "中括号 (Brackets [ ])")
                .text("frame_parentheses", "圆括号 (Parentheses ( ))")
                .text("frame_braces", "大括号 (Braces { })")
                .separator()
                .text("frame_rect", "矩形边框 (Rectangle)")
                .text("frame_round_rect", "圆角矩形 (Rounded Rectangle)")
                .build()?;

            let obj_sub = SubmenuBuilder::new(handle, "Object")
                .text("obj_settings", "对象属性设置 (Object Settings)...")
                .item(&apply_settings_sub)
                .separator()
                .item(&CheckMenuItemBuilder::with_id("fixed_lengths", "固定键长约束 (Fixed Lengths)").checked(true).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("fixed_angles", "固定键角约束 (Fixed Angles)").checked(true).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("show_stereochemistry", "显示手性立体化学 (Show Stereochemistry)").checked(true).build(handle)?)
                .separator()
                .item(&add_frame_sub)
                .text("attach_data", "附加化学数据 (Attach Data)...")
                .text("annotate", "对象文本注释 (Annotate)...")
                .separator()
                .text("bring_to_front", "置于顶层 (Bring to Front, F2)")
                .text("send_to_back", "置于底层 (Send to Back, F3)")
                .text("flatten_objects", "拼合图元 (Flatten)")
                .build()?;

            let add_3d_property_sub = SubmenuBuilder::new(handle, "添加三维几何属性 (Add 3D Property)")
                .text("3d_prop_angle", "键角量测约束 (Angle, 3点)")
                .text("3d_prop_dihedral", "二面角量测约束 (Dihedral, 4点)")
                .text("3d_prop_distance", "空间距离约束 (Distance, 2点)")
                .text("3d_prop_line", "空间参考轴线 (Line)")
                .text("3d_prop_plane", "空间拟合参考平面 (Plane, 3点)")
                .text("3d_prop_exclusion_sphere", "空间位阻排斥球 (Exclusion Sphere)")
                .text("3d_prop_normal", "平面法向量 (Normal Vector)")
                .text("3d_prop_point", "三维自由参考点 (Feature Point)")
                .text("3d_prop_centroid", "多原子环几何质心 (Centroid)")
                .build()?;

            let enhanced_stereo_sub = SubmenuBuilder::new(handle, "扩展手性立体化学 (Enhanced Stereochemistry)")
                .text("stereo_clear_all", "清除全部手性标记 (Clear All)")
                .text("stereo_mark_absolute", "标记为单一已知绝对构型 (Mark as Absolute, ABS)")
                .text("stereo_create_or", "创建相对手性组 (Create Or Group, or1, or2...)")
                .text("stereo_create_and", "创建外消旋/等比混合组 (Create And Group, &1, &2...)")
                .build()?;

            let struct_sub = SubmenuBuilder::new(handle, "Structure")
                .item(&MenuItemBuilder::with_id("atom_properties", "原子微观属性与查询设置 (Atom Properties)...").accelerator("/").build(handle)?)
                .item(&MenuItemBuilder::with_id("bond_properties", "化学键变体与拓扑属性 (Bond Properties)...").build(handle)?)
                .item(&MenuItemBuilder::with_id("bracket_properties", "聚合物与括号属性 (Bracket Properties)...").build(handle)?)
                .separator()
                .item(&MenuItemBuilder::with_id("check_structure", "🔍 化学校验与价态检查 (Check Structure)").accelerator("Shift+CmdOrCtrl+K").build(handle)?)
                .item(&MenuItemBuilder::with_id("clean_up", "✨ 结构力导向 2D 美化 (Clean Up 2D)").accelerator("CmdOrCtrl+K").build(handle)?)
                .item(&MenuItemBuilder::with_id("clean_up_reaction", "反应路线基准线规范化 (Clean Up Reaction)").accelerator("Shift+CmdOrCtrl+X").build(handle)?)
                .item(&MenuItemBuilder::with_id("augmented_clean_up_reaction", "高级智能反应排版 (Augmented Clean Up Reaction)").build(handle)?)
                .item(&MenuItemBuilder::with_id("clean_up_biopolymer", "生物大分子折叠排版 (Clean Up Biopolymer)").build(handle)?)
                .item(&MenuItemBuilder::with_id("helm.open_sequence_builder", "🧬 HELM 序列与多聚体构建器 (HELM Builder)...").build(handle)?)
                .item(&MenuItemBuilder::with_id("conformer_3d", "🧊 3D 构象空间坐标生成 (3D Clean Up)").accelerator("Shift+CmdOrCtrl+J").build(handle)?)
                .item(&MenuItemBuilder::with_id("expand_label", "展开官能团缩写 (Expand Label)").build(handle)?)
                .item(&MenuItemBuilder::with_id("contract_label", "收缩为缩写基团 (Contract Label)").build(handle)?)
                .item(&MenuItemBuilder::with_id("expand_generic_structure", "展开马库什通用结构 (Expand Generic Structure)").build(handle)?)
                .item(&MenuItemBuilder::with_id("expand_generic_to_sd", "批量导出马库什 SD 文件 (Expand Generic to SDF)...").build(handle)?)
                .item(&MenuItemBuilder::with_id("toggle_aromatic", "切换芳香环显示 (Toggle Aromatic Display)").accelerator("Alt+CmdOrCtrl+K").build(handle)?)
                .item(&MenuItemBuilder::with_id("toggle_hydrogens", "切换显式氢显示 (Toggle Hydrogen Display)").build(handle)?)
                .item(&MenuItemBuilder::with_id("toggle_structure_perspective", "3D 透视深度投影 (Structure Perspective)").accelerator("Alt+CmdOrCtrl+S").build(handle)?)
                .separator()
                .item(&MenuItemBuilder::with_id("add_multicenter_attachment", "添加多中心配位质心节点 (Add Multi-Center Attachment)").build(handle)?)
                .item(&MenuItemBuilder::with_id("add_variable_attachment", "添加可变异构体连接点 (Add Variable Attachment)").build(handle)?)
                .item(&MenuItemBuilder::with_id("r_logic_query", "马库什 R-基团逻辑设置 (R-Logic Query)...").build(handle)?)
                .item(&add_3d_property_sub)
                .item(&enhanced_stereo_sub)
                .separator()
                .item(&MenuItemBuilder::with_id("map_reaction_atoms", "反应原子示踪映射 (Map Reaction Atoms)").build(handle)?)
                .item(&MenuItemBuilder::with_id("clear_reaction_map", "清除原子示踪映射 (Clear Reaction Map)").build(handle)?)
                .item(&MenuItemBuilder::with_id("toggle_toolbar_stoichiometry_window", "📊 化学计量分析与物料平衡 (Analyze Stoichiometry)...").build(handle)?)
                .item(&MenuItemBuilder::with_id("autonumber_reaction", "反应路线组分自动编号 (Autonumber Reaction)").build(handle)?)
                .item(&MenuItemBuilder::with_id("clear_reaction_numbers", "清除反应路线编号 (Clear Reaction Numbers)").build(handle)?)
                .separator()
                .item(&MenuItemBuilder::with_id("predict_1h_nmr", "📈 预测 ¹H-NMR 核磁共振氢谱").build(handle)?)
                .item(&MenuItemBuilder::with_id("predict_13c_nmr", "📈 预测 ¹³C-NMR 核磁共振碳谱").build(handle)?)
                .item(&MenuItemBuilder::with_id("make_spectrum_assignment", "谱峰与结构原子交联绑定 (Make Assignment)").build(handle)?)
                .item(&MenuItemBuilder::with_id("clear_spectrum_assignment", "解除谱峰与原子交联 (Clear Assignment)").build(handle)?)
                .separator()
                .item(&MenuItemBuilder::with_id("add_to_dictionary", "添加当前结构至常用字典 (Add Structure to Dictionary)...").build(handle)?)
                .item(&MenuItemBuilder::with_id("define_nickname", "定义片段新缩写代码 (Define Nickname)...").build(handle)?)
                .item(&MenuItemBuilder::with_id("name_to_struct", "🔤 化学品名称转结构 (Name to Structure)...").accelerator("Shift+CmdOrCtrl+N").build(handle)?)
                .item(&MenuItemBuilder::with_id("struct_to_name", "🧬 结构生成规范 IUPAC / SMILES (Structure to Name)").accelerator("Alt+CmdOrCtrl+N").build(handle)?)
                .build()?;

            let other_sub = SubmenuBuilder::new(handle, "Other")
                .text("load_graphene", "⚡ 压测用例: 加载 10,000+ 原子石墨烯纳米片")
                .text("load_nanolattice", "🚀 极限压测: 加载 50,000+ 原子纳米网格")
                .separator()
                .text("journal_presets", "🎨 出版社期刊预设模板 (ACS, Nature, Wiley, RSC)...")
                .build()?;

            let help_sub = SubmenuBuilder::new(handle, "Help")
                .item(
                    &MenuItemBuilder::with_id("open_help_center", "📖 知识与帮助中心 (Knowledge & Help Center)...")
                        .accelerator("CmdOrCtrl+/")
                        .build(handle)?,
                )
                .separator()
                .item(
                    &MenuItemBuilder::with_id("open_about_dialog", "关于 ChemDraw-RS (About ChemDraw-RS)...")
                        .build(handle)?,
                )
                .build()?;

            let plugins_sub = SubmenuBuilder::new(handle, "Plugins")
                .item(
                    &MenuItemBuilder::with_id("open_plugin_manager", "🧩 插件管理中心 (Plugin Manager)...")
                        .accelerator("CmdOrCtrl+Shift+X")
                        .build(handle)?,
                )
                .separator()
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_helm", "HELM 单体工具栏 (HELM Monomers)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_biodraw", "BioDraw 生物绘制工具栏 (BioDraw)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_polymorph_monomers", "多肽/多态单体库 (Polymorph Monomers)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_templates_plugin", "ChemDraw 经典模板库 (Templates)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_markush_query", "Markush 专利检索工具 (Markush Query)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_chromatography", "薄层色谱板图元 (Chromatography)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_orbitals", "原子轨道基元 (Orbitals)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_query_tools", "数据库检索标记 (Query Tools)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_accessories", "实验仪器与配件 (Accessories)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_ai_copilot", "AI 智能绘图助手 (Copilot)").checked(false).build(handle)?)
                .build()?;

            let menu = MenuBuilder::new(handle)
                .items(&[
                    &file_sub,
                    &edit_sub,
                    &view_sub,
                    &obj_sub,
                    &struct_sub,
                    &plugins_sub,
                    &other_sub,
                    &help_sub,
                ])
                .build()?;

            app.set_menu(menu)?;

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
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
