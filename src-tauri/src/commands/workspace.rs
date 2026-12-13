use crate::storage::index_file_in_db;
use chemdraw_bridge::Molecule;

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

fn fnv1a64(bytes: &[u8]) -> u64 {
    let mut hash: u64 = 0xcbf29ce484222325;
    for &b in bytes {
        hash ^= u64::from(b);
        hash = hash.wrapping_mul(0x100000001b3);
    }
    hash
}

fn validate_workspace_path(raw: &str) -> Result<std::path::PathBuf, String> {
    if raw.trim().is_empty() || raw.contains('\0') {
        return Err("无效的文件路径".to_string());
    }
    let path = std::path::Path::new(raw);
    for comp in path.components() {
        if matches!(comp, std::path::Component::ParentDir) {
            return Err("路径包含非法上溯段 (..)".to_string());
        }
    }
    Ok(path.to_path_buf())
}

fn scan_dir_recursive(
    path: &std::path::Path,
    depth: usize,
    max_depth: usize,
    parent_id: Option<String>,
) -> Option<WorkspaceNode> {
    let name = path.file_name()?.to_string_lossy().to_string();
    if name.starts_with('.')
        || name == "node_modules"
        || name == "target"
        || name == "dist"
        || name == ".gemini"
    {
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
pub fn open_folder_dialog() -> Result<Option<String>, String> {
    let folder = rfd::FileDialog::new()
        .set_title("选择工作区目录")
        .pick_folder();
    Ok(folder.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
pub fn open_file_dialog() -> Result<Option<String>, String> {
    let file = rfd::FileDialog::new()
        .set_title("选择化学绘图文件")
        .add_filter(
            "化学文件 (*.cdxml, *.cdx, *.xcdx, *.mol, *.smi, *.json)",
            &["cdxml", "cdx", "xcdx", "mol", "smi", "json"],
        )
        .add_filter("所有文件 (*.*)", &["*"])
        .pick_file();
    Ok(file.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
pub fn open_stationery_dialog() -> Result<Option<String>, String> {
    let file = rfd::FileDialog::new()
        .set_title("选择期刊规范样式表 (Stationery)")
        .add_filter(
            "样式表文件 (*.cds, *.cdxml, *.json)",
            &["cds", "cdxml", "json"],
        )
        .add_filter("ChemDraw 样式表 (*.cds)", &["cds"])
        .add_filter("ChemDraw XML (*.cdxml)", &["cdxml"])
        .add_filter("JSON 规范 (*.json)", &["json"])
        .add_filter("所有文件 (*.*)", &["*"])
        .pick_file();
    Ok(file.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
pub fn scan_stationery_directories(
    custom_paths: Option<Vec<String>>,
) -> Result<Vec<chemdraw_bridge::StationerySummary>, String> {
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

    // 1. User document directory: ~/.chemdraw/stationery/ & optional ~/Documents/chemdraw-rs/stationery/ (read-only scan)
    let dot_stationery = home.join(".chemdraw").join("stationery");
    if dot_stationery.exists() {
        scan_dirs.push(dot_stationery);
    }
    let user_stationery = home
        .join("Documents")
        .join("chemdraw-rs")
        .join("stationery");
    if user_stationery.exists() {
        scan_dirs.push(user_stationery);
    }

    // 2. Project local stationery directories
    for rel in ["assets/stationery", "../assets/stationery", "stationery"] {
        let pb = std::path::PathBuf::from(rel);
        if pb.exists() {
            scan_dirs.push(pb);
        }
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

    Ok(chemdraw_bridge::scan_stationery_in_dirs(&scan_dirs))
}

#[tauri::command]
pub fn load_stationery_file(
    file_path: String,
) -> Result<chemdraw_bridge::StationeryFileResult, String> {
    chemdraw_bridge::load_stationery_from_disk(std::path::Path::new(&file_path))
}

#[tauri::command]
pub fn open_stationery_folder() -> Result<String, String> {
    let home_dir = std::env::var("HOME")
        .or_else(|_| std::env::var("USERPROFILE"))
        .unwrap_or_else(|_| ".".to_string());
    let folder = std::path::PathBuf::from(home_dir)
        .join(".chemdraw")
        .join("stationery");
    let _ = std::fs::create_dir_all(&folder);
    let folder_str = folder.to_string_lossy().to_string();

    #[cfg(target_os = "macos")]
    {
        let _ = std::process::Command::new("open").arg(&folder_str).spawn();
    }
    #[cfg(target_os = "windows")]
    {
        let _ = std::process::Command::new("explorer")
            .arg(&folder_str)
            .spawn();
    }
    #[cfg(target_os = "linux")]
    {
        let _ = std::process::Command::new("xdg-open")
            .arg(&folder_str)
            .spawn();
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
pub fn scan_sample_files(custom_paths: Option<Vec<String>>) -> Result<Vec<SampleSummary>, String> {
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

    // 1. User document directory: ~/.chemdraw/samples/ & optional ~/Documents/chemdraw-rs/samples/ (read-only scan)
    let dot_samples = home.join(".chemdraw").join("samples");
    if dot_samples.exists() {
        scan_dirs.push(dot_samples);
    }
    let user_samples = home.join("Documents").join("chemdraw-rs").join("samples");
    if user_samples.exists() {
        scan_dirs.push(user_samples);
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
                if path
                    .extension()
                    .and_then(|e| e.to_str())
                    .is_some_and(|ext| ext.eq_ignore_ascii_case("cdxml"))
                {
                    let file_path = path.to_string_lossy().to_string();
                    if !seen_paths.insert(file_path.clone()) {
                        continue;
                    }
                    let file_name = path
                        .file_name()
                        .and_then(|n| n.to_str())
                        .unwrap_or("")
                        .to_string();
                    let metadata = entry.metadata().ok();
                    let file_size = metadata.map(|m| m.len()).unwrap_or(0);
                    let stem = path
                        .file_stem()
                        .and_then(|s| s.to_str())
                        .unwrap_or("")
                        .to_string();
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
pub fn open_samples_folder() -> Result<String, String> {
    let home_dir = std::env::var("HOME")
        .or_else(|_| std::env::var("USERPROFILE"))
        .unwrap_or_else(|_| ".".to_string());
    let folder = std::path::PathBuf::from(home_dir)
        .join(".chemdraw")
        .join("samples");
    let _ = std::fs::create_dir_all(&folder);
    let folder_str = folder.to_string_lossy().to_string();

    #[cfg(target_os = "macos")]
    {
        let _ = std::process::Command::new("open").arg(&folder_str).spawn();
    }
    #[cfg(target_os = "windows")]
    {
        let _ = std::process::Command::new("explorer")
            .arg(&folder_str)
            .spawn();
    }
    #[cfg(target_os = "linux")]
    {
        let _ = std::process::Command::new("xdg-open")
            .arg(&folder_str)
            .spawn();
    }

    Ok(folder_str)
}

#[tauri::command]
pub fn save_file_dialog(default_name: Option<String>) -> Result<Option<String>, String> {
    let def_name = default_name.unwrap_or_else(|| "untitled.xcdx".to_string());
    let mut dialog = rfd::FileDialog::new()
        .set_title("另存为化学文件")
        .set_file_name(&def_name);

    let lower = def_name.to_lowercase();
    if lower.ends_with(".png") {
        dialog = dialog.add_filter("PNG Image (*.png)", &["png"]);
    } else if lower.ends_with(".svg") {
        dialog = dialog.add_filter("SVG Vector (*.svg)", &["svg"]);
    } else if lower.ends_with(".pdf") {
        dialog = dialog.add_filter("PDF Document (*.pdf)", &["pdf"]);
    } else if lower.ends_with(".mol") {
        dialog = dialog.add_filter("MDL Molfile (*.mol)", &["mol"]);
    } else if lower.ends_with(".md") || lower.ends_with(".markdown") {
        dialog = dialog.add_filter("Markdown (*.md)", &["md", "markdown"]);
    }

    dialog = dialog
        .add_filter("XCDX Document (*.xcdx)", &["xcdx"])
        .add_filter("ChemDraw XML (*.cdxml)", &["cdxml"])
        .add_filter("MDL Molfile (*.mol)", &["mol"])
        .add_filter(
            "所有支持格式",
            &["xcdx", "cdxml", "cdx", "mol", "svg", "png", "pdf"],
        );

    let res = dialog.save_file();
    Ok(res.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
pub fn read_workspace_directory(
    dir_path: String,
    max_depth: Option<usize>,
) -> Result<WorkspaceNode, String> {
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
    #[serde(default)]
    pub page_setup: Option<chemdraw_bridge::PageSetup>,
    #[serde(default)]
    pub style: Option<chemdraw_bridge::ChemicalStyle>,
}

#[tauri::command]
pub fn read_chemical_file(file_path: String) -> Result<LoadedChemicalFile, String> {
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
            page_setup: None,
            style: None,
        });
    }

    let raw_bytes = std::fs::read(path).map_err(|e| format!("读取文件失败: {}", e))?;
    let (xdoc, format_kind) = chemdraw_codecs::import_bytes_to_xcdx(&raw_bytes, None, Some(&ext))
        .map_err(|e| format!("解析化学文件失败 ({}): {}", ext, e))?;

    let mol = xdoc.merged_molecule();
    let atom_count = xdoc.topology.total_atom_count();
    let bond_count = xdoc.topology.total_bond_count();
    let fmt_str = format_kind.as_str().to_string();

    if let Ok(db) = crate::storage::get_db() {
        let doc_key = format!("doc_{:016x}", fnv1a64(file_path.as_bytes()));
        let hash = format!("{:016x}", fnv1a64(&raw_bytes));
        let thumb = if raw_bytes.len() <= 2_000_000 {
            chemdraw_render::export_xcdx_to_png(&xdoc, 72, false).ok()
        } else {
            None
        };
        let _ = db.index_xcdx_document(
            &doc_key, &file_path, &file_name, &fmt_str, &hash, &xdoc, thumb,
        );
    }

    let page_setup = Some(chemdraw_xcdx::PageSetup::from_cdxml_page(
        &xdoc.document.page,
    ));
    let style = Some(xdoc.document.style.clone());

    Ok(LoadedChemicalFile {
        file_path,
        file_name,
        format: fmt_str.clone(),
        original_format: Some(fmt_str),
        capability: Some("CadFull".to_string()),
        molecule: mol,
        atom_count,
        bond_count,
        is_transmuted_to_xcdx: true,
        raw_content: None,
        page_setup,
        style,
    })
}

#[tauri::command]
pub fn save_text_file(file_path: String, content: String) -> Result<usize, String> {
    let path = validate_workspace_path(&file_path)?;
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    std::fs::write(&path, content.as_bytes()).map_err(|e| format!("写入文件失败: {}", e))?;
    Ok(content.len())
}

#[tauri::command]
pub fn save_chemical_file(
    file_path: String,
    mol: Molecule,
    format: String,
    doc_id: Option<String>,
) -> Result<usize, String> {
    let mut path = validate_workspace_path(&file_path)?;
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

    // Prefer the authoritative live XcdxDocument in CommandCenter!
    if let Some(ref did) = doc_id {
        if let Ok(mut center) = chemdraw_command::global_command_center().lock() {
            if center.get_xdoc(did).is_some() {
                match effective_format.as_str() {
                    "png" | "svg" | "pdf" => {
                        let transparent = effective_format == "png";
                        let bytes =
                            center.export_session(did, &effective_format, 300, transparent)?;
                        std::fs::write(&path, &bytes)
                            .map_err(|e| format!("写入导出文件失败: {}", e))?;
                        return Ok(bytes.len());
                    }
                    other => {
                        let fmt = chemdraw_codecs::XcdxFormatKind::from_extension(other);
                        let db = crate::storage::get_db().ok();
                        let _ = center.save_to_disk(did, &path, fmt, db.as_deref())?;
                        let len = std::fs::metadata(&path)
                            .map(|m| m.len() as usize)
                            .unwrap_or(0);
                        return Ok(len);
                    }
                }
            }
        }
    }

    // Fallback when no active doc_id session was passed
    let xml = chemdraw_bridge::to_cdxml(&mol);
    let xdoc = chemdraw_codecs::compile_cdxml_str_to_xcdx(&xml)
        .map_err(|e| format!("构建 XCDX 失败: {}", e))?;

    let bytes = match effective_format.as_str() {
        "png" => chemdraw_render::export_xcdx_to_png(&xdoc, 300, true)
            .map_err(|e| format!("渲染 PNG 失败: {}", e))?,
        "svg" => chemdraw_render::export_xcdx_to_svg(&xdoc, false).into_bytes(),
        "pdf" => chemdraw_render::export_xcdx_to_pdf(&xdoc, false),
        other => {
            let fmt = chemdraw_codecs::XcdxFormatKind::from_extension(other)
                .ok_or_else(|| format!("不支持的保存格式: {}", other))?;
            chemdraw_codecs::export_xcdx_to_bytes(&xdoc, fmt)
                .map_err(|e| format!("编码 {} 失败: {}", other, e))?
        }
    };

    std::fs::write(&path, &bytes).map_err(|e| format!("写入文件失败: {}", e))?;
    let fname = path
        .file_name()
        .map(|f| f.to_string_lossy().to_string())
        .unwrap_or_else(|| "unnamed".to_string());
    index_file_in_db(&path.to_string_lossy(), &fname, &effective_format, &mol);
    Ok(bytes.len())
}

#[tauri::command]
pub fn create_workspace_item(
    parent_path: String,
    name: String,
    is_dir: bool,
) -> Result<WorkspaceNode, String> {
    let base = validate_workspace_path(&parent_path)?;
    if name.trim().is_empty()
        || name.contains('/')
        || name.contains('\\')
        || name == "."
        || name == ".."
    {
        return Err("非法文件名".to_string());
    }
    let p = base.join(&name);
    if is_dir {
        std::fs::create_dir_all(&p).map_err(|e| format!("创建目录失败: {}", e))?;
    } else if !p.exists() {
        std::fs::write(&p, b"").map_err(|e| format!("创建文件失败: {}", e))?;
    }
    let parent_id = format!("ws_{:016x}", fnv1a64(parent_path.as_bytes()));
    scan_dir_recursive(&p, 0, 1, Some(parent_id)).ok_or_else(|| "生成新建条目失败".to_string())
}

#[tauri::command]
pub fn delete_workspace_item(path: String) -> Result<(), String> {
    let p = validate_workspace_path(&path)?;
    let canonical = std::fs::canonicalize(&p).map_err(|e| format!("无效目标路径: {}", e))?;
    if canonical.parent().is_none()
        || std::env::var("HOME")
            .ok()
            .and_then(|h| std::fs::canonicalize(h).ok())
            .as_ref()
            == Some(&canonical)
        || canonical.file_name().and_then(|n| n.to_str()) == Some(".git")
    {
        return Err("拒绝删除受保护的系统或仓库目录".to_string());
    }
    if canonical.is_dir() {
        std::fs::remove_dir_all(&canonical).map_err(|e| format!("删除目录失败: {}", e))?;
    } else if canonical.is_file() {
        std::fs::remove_file(&canonical).map_err(|e| format!("删除文件失败: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
pub fn rename_workspace_item(old_path: String, new_path: String) -> Result<String, String> {
    let old_p = validate_workspace_path(&old_path)?;
    let new_p = validate_workspace_path(&new_path)?;
    std::fs::rename(old_p, new_p).map_err(|e| format!("重命名失败: {}", e))?;
    Ok(new_path)
}

#[tauri::command]
pub fn get_system_fonts() -> Result<Vec<String>, String> {
    Ok(chemdraw_bridge::list_system_font_families())
}
