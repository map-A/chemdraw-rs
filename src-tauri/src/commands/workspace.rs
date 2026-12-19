use crate::storage::index_file_in_db;
use base64::Engine as _;
use chemdraw_bridge::Molecule;
use notify::{RecursiveMode, Watcher};
use std::collections::HashSet;
use std::io::Read as _;
use std::sync::Mutex;
use tauri::Emitter;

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
    #[serde(default)]
    pub modified_ms: Option<u64>,
    #[serde(default)]
    pub is_hidden: bool,
    #[serde(default)]
    pub has_children: Option<bool>,
    pub children: Option<Vec<WorkspaceNode>>,
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct WorkspaceSearchMatch {
    pub id: String,
    pub name: String,
    pub path: String,
    pub relative_path: String,
    #[serde(rename = "type")]
    pub node_type: String,
    pub format: Option<String>,
    pub size: Option<u64>,
    pub modified_ms: Option<u64>,
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct WorkspaceFilePreview {
    pub file_path: String,
    pub file_name: String,
    /// "image" | "text" | "binary"
    pub kind: String,
    pub mime_type: String,
    pub language: Option<String>,
    pub size: u64,
    pub modified_ms: Option<u64>,
    pub text_content: Option<String>,
    pub data_base64: Option<String>,
    pub line_count: Option<usize>,
    pub truncated: bool,
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct WorkspaceFsChangedPayload {
    pub root_path: String,
    pub changed_dirs: Vec<String>,
}

struct ActiveWorkspaceWatcher {
    root_path: String,
    _watcher: notify::RecommendedWatcher,
}

static WORKSPACE_WATCHER: Mutex<Option<ActiveWorkspaceWatcher>> = Mutex::new(None);

fn fnv1a64(bytes: &[u8]) -> u64 {
    let mut hash: u64 = 0xcbf29ce484222325;
    for &b in bytes {
        hash ^= u64::from(b);
        hash = hash.wrapping_mul(0x100000001b3);
    }
    hash
}

fn workspace_node_id(full_path: &str) -> String {
    format!("ws_{:016x}", fnv1a64(full_path.as_bytes()))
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

fn validate_relative_item_name(raw: &str) -> Result<std::path::PathBuf, String> {
    let trimmed = raw.trim();
    if trimmed.is_empty() || trimmed.contains('\0') {
        return Err("文件名不能为空".to_string());
    }
    let rel = std::path::Path::new(trimmed);
    if rel.is_absolute() {
        return Err("新建条目名称不能为绝对路径".to_string());
    }
    let mut has_normal = false;
    for comp in rel.components() {
        match comp {
            std::path::Component::Normal(seg) => {
                let s = seg.to_string_lossy();
                if s.trim().is_empty() || s == "." || s == ".." {
                    return Err("非法文件名段".to_string());
                }
                has_normal = true;
            }
            _ => return Err("文件名包含非法路径片段".to_string()),
        }
    }
    if !has_normal {
        return Err("非法文件名".to_string());
    }
    Ok(rel.to_path_buf())
}

fn is_always_ignored_os_entry(name: &str) -> bool {
    matches!(name, ".DS_Store" | "Thumbs.db")
}

fn is_heavy_ignored_dir(name: &str) -> bool {
    matches!(
        name,
        "node_modules" | "target" | "dist" | ".git" | ".gemini" | "__pycache__"
    )
}

fn should_skip_entry(name: &str, include_hidden: bool) -> bool {
    if is_always_ignored_os_entry(name) {
        return true;
    }
    if !include_hidden && (name.starts_with('.') || is_heavy_ignored_dir(name)) {
        return true;
    }
    false
}

fn extract_modified_ms(meta: &std::fs::Metadata) -> Option<u64> {
    meta.modified()
        .ok()
        .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
        .map(|d| d.as_millis() as u64)
}

fn detect_file_format(path: &std::path::Path) -> Option<String> {
    let ext = path.extension().map(|e| e.to_string_lossy().to_lowercase());
    match ext.as_deref() {
        Some("cdxml") => Some("cdxml".to_string()),
        Some("cdx") => Some("cdx".to_string()),
        Some("xcdx") => Some("xcdx".to_string()),
        Some("cds") => Some("cds".to_string()),
        Some("mol") => Some("mol".to_string()),
        Some("sdf") => Some("sdf".to_string()),
        Some("smi") | Some("smiles") => Some("smiles".to_string()),
        Some("md") | Some("markdown") => Some("markdown".to_string()),
        Some("py") => Some("py".to_string()),
        Some("ipynb") => Some("ipynb".to_string()),
        Some("json") => Some("json".to_string()),
        Some("svg") => Some("svg".to_string()),
        Some("png") => Some("png".to_string()),
        Some("jpg") | Some("jpeg") => Some("jpg".to_string()),
        Some("gif") => Some("gif".to_string()),
        Some("webp") => Some("webp".to_string()),
        Some("pdf") => Some("pdf".to_string()),
        Some(other) => Some(other.to_string()),
        None => None,
    }
}

fn list_sorted_visible_entries(
    dir: &std::path::Path,
    include_hidden: bool,
) -> Vec<std::path::PathBuf> {
    let Ok(entries) = std::fs::read_dir(dir) else {
        return Vec::new();
    };
    let mut list: Vec<std::path::PathBuf> = entries
        .filter_map(|e| e.ok().map(|ent| ent.path()))
        .filter(|p| {
            p.file_name()
                .map(|n| !should_skip_entry(&n.to_string_lossy(), include_hidden))
                .unwrap_or(false)
        })
        .collect();

    list.sort_by(|a, b| {
        let a_is_dir = a.is_dir();
        let b_is_dir = b.is_dir();
        if a_is_dir != b_is_dir {
            b_is_dir.cmp(&a_is_dir)
        } else {
            let an = a
                .file_name()
                .map(|s| s.to_string_lossy().to_lowercase())
                .unwrap_or_default();
            let bn = b
                .file_name()
                .map(|s| s.to_string_lossy().to_lowercase())
                .unwrap_or_default();
            an.cmp(&bn).then_with(|| a.file_name().cmp(&b.file_name()))
        }
    });
    list
}

fn build_file_node(path: &std::path::Path, parent_id: Option<String>) -> Option<WorkspaceNode> {
    let name = path.file_name()?.to_string_lossy().to_string();
    let full_path = path.to_string_lossy().to_string();
    let id = workspace_node_id(&full_path);
    let is_hidden = name.starts_with('.');
    let meta = path.metadata().ok();
    let size = meta.as_ref().map(|m| m.len());
    let modified_ms = meta.as_ref().and_then(extract_modified_ms);

    Some(WorkspaceNode {
        id,
        name,
        path: full_path,
        node_type: "file".to_string(),
        parent_id,
        format: detect_file_format(path),
        size,
        modified_ms,
        is_hidden,
        has_children: None,
        children: None,
    })
}

fn build_dir_node_smart(
    path: &std::path::Path,
    depth: usize,
    max_depth: usize,
    include_hidden: bool,
    expanded_set: Option<&HashSet<String>>,
    compact_hops_left: usize,
    parent_id: Option<String>,
) -> Option<WorkspaceNode> {
    let name = path.file_name()?.to_string_lossy().to_string();
    if depth > 0 && should_skip_entry(&name, include_hidden) {
        return None;
    }
    if !path.is_dir() {
        return build_file_node(path, parent_id);
    }

    let full_path = path.to_string_lossy().to_string();
    let id = workspace_node_id(&full_path);
    let is_hidden = name.starts_with('.');
    let meta = path.metadata().ok();
    let modified_ms = meta.as_ref().and_then(extract_modified_ms);

    let visible_entries = list_sorted_visible_entries(path, include_hidden);
    let has_children = !visible_entries.is_empty();

    let should_expand = if depth == 0 {
        true
    } else if let Some(exp) = expanded_set {
        exp.contains(&full_path)
    } else {
        depth < max_depth
    };

    let is_single_subdir =
        visible_entries.len() == 1 && visible_entries[0].is_dir() && compact_hops_left > 0;

    let children = if should_expand || is_single_subdir {
        let next_compact = if should_expand {
            6
        } else {
            compact_hops_left.saturating_sub(1)
        };
        let mut child_nodes = Vec::with_capacity(visible_entries.len());
        for entry_path in visible_entries {
            if let Some(child) = build_dir_node_smart(
                &entry_path,
                depth + 1,
                max_depth,
                include_hidden,
                expanded_set,
                next_compact,
                Some(id.clone()),
            ) {
                child_nodes.push(child);
            }
        }
        Some(child_nodes)
    } else {
        None
    };

    Some(WorkspaceNode {
        id,
        name,
        path: full_path,
        node_type: "folder".to_string(),
        parent_id,
        format: None,
        size: None,
        modified_ms,
        is_hidden,
        has_children: Some(has_children),
        children,
    })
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
        .add_filter("ChemDraw Binary (*.cdx)", &["cdx"])
        .add_filter("MDL Molfile / SDFile (*.mol, *.sdf)", &["mol", "sdf"])
        .add_filter("SMILES (*.smi, *.smiles)", &["smi", "smiles"])
        .add_filter(
            "所有支持格式",
            &[
                "xcdx", "cdxml", "cdx", "mol", "sdf", "smi", "svg", "png", "pdf",
            ],
        );

    let res = dialog.save_file();
    Ok(res.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
pub fn read_workspace_directory(
    dir_path: String,
    max_depth: Option<usize>,
    include_hidden: Option<bool>,
    expanded_paths: Option<Vec<String>>,
) -> Result<WorkspaceNode, String> {
    let p = validate_workspace_path(&dir_path)?;
    if !p.exists() || !p.is_dir() {
        return Err(format!("目录不存在或不是有效文件夹: {}", dir_path));
    }
    let show_hidden = include_hidden.unwrap_or(false);
    let exp_set = expanded_paths.map(|v| v.into_iter().collect::<HashSet<String>>());
    let limit = max_depth.unwrap_or(if exp_set.is_some() { 1 } else { 2 });
    build_dir_node_smart(&p, 0, limit, show_hidden, exp_set.as_ref(), 6, None)
        .ok_or_else(|| "读取目录失败".to_string())
}

#[tauri::command]
pub fn read_workspace_children(
    dir_path: String,
    include_hidden: Option<bool>,
) -> Result<Vec<WorkspaceNode>, String> {
    let p = validate_workspace_path(&dir_path)?;
    if !p.exists() || !p.is_dir() {
        return Err(format!("目录不存在或不是有效文件夹: {}", dir_path));
    }
    let show_hidden = include_hidden.unwrap_or(false);
    let parent_id = workspace_node_id(&p.to_string_lossy());
    let entries = list_sorted_visible_entries(&p, show_hidden);
    let mut children = Vec::with_capacity(entries.len());
    for entry_path in entries {
        if let Some(node) = build_dir_node_smart(
            &entry_path,
            1,
            1,
            show_hidden,
            None,
            6,
            Some(parent_id.clone()),
        ) {
            children.push(node);
        }
    }
    Ok(children)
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

fn generate_initial_file_bytes(path: &std::path::Path) -> Result<Vec<u8>, String> {
    let ext = path
        .extension()
        .map(|e| e.to_string_lossy().to_lowercase())
        .unwrap_or_default();
    let stem = path
        .file_stem()
        .map(|s| s.to_string_lossy().to_string())
        .unwrap_or_else(|| "Untitled".to_string());

    match ext.as_str() {
        "xcdx" => {
            let mut xdoc = chemdraw_xcdx::XcdxDocument::new_blank();
            xdoc.document.title = stem;
            chemdraw_codecs::export_xcdx_to_bytes(&xdoc, chemdraw_codecs::XcdxFormatKind::Xcdx)
                .map_err(|e| format!("初始化 XCDX 文档失败: {}", e))
        }
        "cdxml" => Ok(chemdraw_bridge::to_cdxml(&Molecule::default()).into_bytes()),
        "cdx" => {
            let xdoc = chemdraw_xcdx::XcdxDocument::new_blank();
            chemdraw_codecs::export_xcdx_to_bytes(&xdoc, chemdraw_codecs::XcdxFormatKind::Cdx)
                .map_err(|e| format!("初始化 CDX 文档失败: {}", e))
        }
        "mol" | "sdf" => {
            let xdoc = chemdraw_xcdx::XcdxDocument::new_blank();
            if let Some(fmt) = chemdraw_codecs::XcdxFormatKind::from_extension(&ext) {
                if let Ok(bytes) = chemdraw_codecs::export_xcdx_to_bytes(&xdoc, fmt) {
                    return Ok(bytes);
                }
            }
            Ok(format!(
                "{}\n  ChemDraw-RS\n\n  0  0  0  0  0  0  0  0  0  0999 V2000\nM  END\n",
                stem
            )
            .into_bytes())
        }
        "md" | "markdown" => Ok(format!("# {}\n\n", stem).into_bytes()),
        "json" => Ok(b"{\n}\n".to_vec()),
        _ => Ok(Vec::new()),
    }
}

#[tauri::command]
pub fn create_workspace_item(
    parent_path: String,
    name: String,
    is_dir: bool,
) -> Result<WorkspaceNode, String> {
    let base = validate_workspace_path(&parent_path)?;
    if !base.exists() || !base.is_dir() {
        return Err(format!("父级目录不存在: {}", parent_path));
    }
    let rel = validate_relative_item_name(&name)?;
    let p = base.join(&rel);
    if p.exists() {
        return Err(format!("目标已存在: {}", rel.to_string_lossy()));
    }
    if is_dir {
        std::fs::create_dir_all(&p).map_err(|e| format!("创建目录失败: {}", e))?;
    } else {
        if let Some(parent) = p.parent() {
            std::fs::create_dir_all(parent).map_err(|e| format!("创建父级目录失败: {}", e))?;
        }
        let initial_bytes = generate_initial_file_bytes(&p)?;
        std::fs::write(&p, &initial_bytes).map_err(|e| format!("创建文件失败: {}", e))?;
    }
    let actual_parent = p
        .parent()
        .map(|pp| workspace_node_id(&pp.to_string_lossy()))
        .unwrap_or_else(|| workspace_node_id(&parent_path));
    build_dir_node_smart(&p, 0, 1, true, None, 0, Some(actual_parent))
        .ok_or_else(|| "生成新建条目失败".to_string())
}

fn ensure_not_protected_path(canonical: &std::path::Path) -> Result<(), String> {
    if canonical.parent().is_none()
        || std::env::var("HOME")
            .ok()
            .and_then(|h| std::fs::canonicalize(h).ok())
            .as_deref()
            == Some(canonical)
        || canonical.file_name().and_then(|n| n.to_str()) == Some(".git")
    {
        return Err("拒绝删除受保护的系统或仓库目录".to_string());
    }
    Ok(())
}

#[tauri::command]
pub fn delete_workspace_items(
    paths: Vec<String>,
    permanent: Option<bool>,
) -> Result<Vec<String>, String> {
    let is_permanent = permanent.unwrap_or(false);
    let mut deleted = Vec::with_capacity(paths.len());

    for raw_path in paths {
        let p = validate_workspace_path(&raw_path)?;
        if !p.exists() {
            continue;
        }
        let canonical =
            std::fs::canonicalize(&p).map_err(|e| format!("无效目标路径 ({}): {}", raw_path, e))?;
        ensure_not_protected_path(&canonical)?;

        if is_permanent {
            if canonical.is_dir() {
                std::fs::remove_dir_all(&canonical)
                    .map_err(|e| format!("彻底删除目录失败: {}", e))?;
            } else {
                std::fs::remove_file(&canonical).map_err(|e| format!("彻底删除文件失败: {}", e))?;
            }
        } else {
            trash::delete(&canonical).map_err(|e| format!("移入系统废纸篓失败: {}", e))?;
        }

        if let Ok(db) = crate::storage::get_db() {
            let _ = db.delete_document(&raw_path);
        }
        deleted.push(raw_path);
    }

    Ok(deleted)
}

#[tauri::command]
pub fn delete_workspace_item(path: String) -> Result<(), String> {
    delete_workspace_items(vec![path], Some(false)).map(|_| ())
}

#[tauri::command]
pub fn rename_workspace_item(old_path: String, new_path: String) -> Result<String, String> {
    let old_p = validate_workspace_path(&old_path)?;
    let new_p = validate_workspace_path(&new_path)?;
    if !old_p.exists() {
        return Err("源文件或目录不存在".to_string());
    }
    if old_p == new_p {
        return Ok(new_path);
    }
    if new_p.exists() {
        let same_inode = match (std::fs::canonicalize(&old_p), std::fs::canonicalize(&new_p)) {
            (Ok(a), Ok(b)) => a == b,
            _ => false,
        };
        if !same_inode {
            return Err("目标路径已存在同名文件或目录".to_string());
        }
    }
    std::fs::rename(&old_p, &new_p).map_err(|e| format!("重命名失败: {}", e))?;
    Ok(new_path)
}

fn next_available_copy_path(
    target_dir: &std::path::Path,
    original_name: &str,
    is_dir: bool,
) -> std::path::PathBuf {
    let direct = target_dir.join(original_name);
    if !direct.exists() {
        return direct;
    }

    let (stem, ext_opt) = if is_dir {
        (original_name.to_string(), None)
    } else {
        let p = std::path::Path::new(original_name);
        let ext = p.extension().map(|e| e.to_string_lossy().to_string());
        let st = p
            .file_stem()
            .map(|s| s.to_string_lossy().to_string())
            .unwrap_or_else(|| original_name.to_string());
        if st.is_empty() {
            (original_name.to_string(), None)
        } else {
            (st, ext)
        }
    };

    for idx in 1..10_000usize {
        let suffix = if idx == 1 {
            " copy".to_string()
        } else {
            format!(" copy {}", idx)
        };
        let candidate_name = match &ext_opt {
            Some(ext) if !ext.is_empty() => format!("{}{}.{}", stem, suffix, ext),
            _ => format!("{}{}", stem, suffix),
        };
        let candidate = target_dir.join(candidate_name);
        if !candidate.exists() {
            return candidate;
        }
    }
    target_dir.join(format!(
        "{}_{}",
        original_name,
        fnv1a64(original_name.as_bytes()) & 0xffff
    ))
}

fn copy_path_recursive(src: &std::path::Path, dst: &std::path::Path) -> Result<(), String> {
    if src.is_dir() {
        std::fs::create_dir_all(dst).map_err(|e| format!("创建目标目录失败: {}", e))?;
        let entries = std::fs::read_dir(src).map_err(|e| format!("读取源目录失败: {}", e))?;
        for entry_res in entries {
            let entry = entry_res.map_err(|e| format!("读取目录项失败: {}", e))?;
            let child_src = entry.path();
            let child_dst = dst.join(entry.file_name());
            copy_path_recursive(&child_src, &child_dst)?;
        }
    } else {
        if let Some(parent) = dst.parent() {
            std::fs::create_dir_all(parent).map_err(|e| format!("创建父目录失败: {}", e))?;
        }
        std::fs::copy(src, dst).map_err(|e| format!("复制文件失败: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
pub fn copy_or_move_workspace_items(
    sources: Vec<String>,
    target_dir: String,
    is_move: bool,
) -> Result<Vec<String>, String> {
    let dst_dir = validate_workspace_path(&target_dir)?;
    if !dst_dir.exists() || !dst_dir.is_dir() {
        return Err(format!("目标目录无效: {}", target_dir));
    }
    let dst_canonical =
        std::fs::canonicalize(&dst_dir).map_err(|e| format!("解析目标目录失败: {}", e))?;

    let mut resulting_paths = Vec::with_capacity(sources.len());

    for raw_src in sources {
        let src = validate_workspace_path(&raw_src)?;
        if !src.exists() {
            return Err(format!("源路径不存在: {}", raw_src));
        }
        let src_canonical =
            std::fs::canonicalize(&src).map_err(|e| format!("解析源路径失败: {}", e))?;
        let file_name = src
            .file_name()
            .ok_or_else(|| "无法提取文件名".to_string())?
            .to_string_lossy()
            .to_string();

        if src_canonical.is_dir() && dst_canonical.starts_with(&src_canonical) {
            return Err(format!("不能将文件夹“{}”移动或复制到其自身内部", file_name));
        }

        if is_move {
            if src_canonical.parent() == Some(dst_canonical.as_path()) {
                resulting_paths.push(src.to_string_lossy().to_string());
                continue;
            }
            let target_path = dst_dir.join(&file_name);
            if target_path.exists() {
                return Err(format!("目标目录已存在同名项: {}", file_name));
            }
            match std::fs::rename(&src, &target_path) {
                Ok(()) => {}
                Err(_) => {
                    copy_path_recursive(&src, &target_path)?;
                    if src.is_dir() {
                        std::fs::remove_dir_all(&src)
                            .map_err(|e| format!("跨卷移动清理源目录失败: {}", e))?;
                    } else {
                        std::fs::remove_file(&src)
                            .map_err(|e| format!("跨卷移动清理源文件失败: {}", e))?;
                    }
                }
            }
            resulting_paths.push(target_path.to_string_lossy().to_string());
        } else {
            let target_path = next_available_copy_path(&dst_dir, &file_name, src.is_dir());
            copy_path_recursive(&src, &target_path)?;
            resulting_paths.push(target_path.to_string_lossy().to_string());
        }
    }

    Ok(resulting_paths)
}

#[tauri::command]
pub fn duplicate_workspace_items(paths: Vec<String>) -> Result<Vec<String>, String> {
    let mut created = Vec::with_capacity(paths.len());
    for raw in paths {
        let src = validate_workspace_path(&raw)?;
        if !src.exists() {
            return Err(format!("源路径不存在: {}", raw));
        }
        let parent = src
            .parent()
            .ok_or_else(|| "无法在根目录创建副本".to_string())?;
        let file_name = src
            .file_name()
            .ok_or_else(|| "无法提取文件名".to_string())?
            .to_string_lossy()
            .to_string();
        let dst = next_available_copy_path(parent, &file_name, src.is_dir());
        copy_path_recursive(&src, &dst)?;
        created.push(dst.to_string_lossy().to_string());
    }
    Ok(created)
}

#[tauri::command]
pub fn search_workspace_files(
    root_path: String,
    query: String,
    include_hidden: Option<bool>,
    limit: Option<usize>,
) -> Result<Vec<WorkspaceSearchMatch>, String> {
    let root = validate_workspace_path(&root_path)?;
    if !root.exists() || !root.is_dir() {
        return Err(format!("无效工作区目录: {}", root_path));
    }
    let q = query.trim().to_lowercase();
    if q.is_empty() {
        return Ok(Vec::new());
    }
    let show_hidden = include_hidden.unwrap_or(false);
    let max_results = limit.unwrap_or(200).clamp(1, 1000);
    let mut scored: Vec<(u8, WorkspaceSearchMatch)> = Vec::new();
    let mut visited = 0usize;

    let walker = walkdir::WalkDir::new(&root)
        .min_depth(1)
        .max_depth(16)
        .follow_links(false)
        .into_iter()
        .filter_entry(|entry| {
            let name = entry.file_name().to_string_lossy();
            !should_skip_entry(&name, show_hidden)
        });

    for entry_res in walker {
        if visited >= 25_000 {
            break;
        }
        let Ok(entry) = entry_res else {
            continue;
        };
        visited += 1;
        let path = entry.path();
        let name = entry.file_name().to_string_lossy().to_string();
        let rel = path
            .strip_prefix(&root)
            .map(|p| p.to_string_lossy().replace('\\', "/"))
            .unwrap_or_else(|_| name.clone());
        let name_lower = name.to_lowercase();
        let rel_lower = rel.to_lowercase();

        let score = if name_lower == q {
            0
        } else if name_lower.starts_with(&q) {
            1
        } else if name_lower.contains(&q) {
            2
        } else if rel_lower.contains(&q) {
            3
        } else {
            continue;
        };

        let is_dir = entry.file_type().is_dir();
        let meta = entry.metadata().ok();
        let full_path = path.to_string_lossy().to_string();
        scored.push((
            score,
            WorkspaceSearchMatch {
                id: workspace_node_id(&full_path),
                name,
                path: full_path,
                relative_path: rel,
                node_type: if is_dir {
                    "folder".to_string()
                } else {
                    "file".to_string()
                },
                format: if is_dir {
                    None
                } else {
                    detect_file_format(path)
                },
                size: if is_dir {
                    None
                } else {
                    meta.as_ref().map(|m| m.len())
                },
                modified_ms: meta.as_ref().and_then(extract_modified_ms),
            },
        ));

        if scored.len() >= max_results * 4 {
            break;
        }
    }

    scored.sort_by(|a, b| {
        a.0.cmp(&b.0)
            .then_with(|| a.1.relative_path.len().cmp(&b.1.relative_path.len()))
            .then_with(|| a.1.name.to_lowercase().cmp(&b.1.name.to_lowercase()))
    });
    scored.truncate(max_results);

    Ok(scored.into_iter().map(|(_, item)| item).collect())
}

#[tauri::command]
pub fn preview_workspace_file(
    file_path: String,
    max_bytes: Option<usize>,
) -> Result<WorkspaceFilePreview, String> {
    let path = validate_workspace_path(&file_path)?;
    if !path.exists() || !path.is_file() {
        return Err(format!("文件不存在: {}", file_path));
    }
    let meta = path
        .metadata()
        .map_err(|e| format!("读取文件元数据失败: {}", e))?;
    let size = meta.len();
    let modified_ms = extract_modified_ms(&meta);
    let file_name = path
        .file_name()
        .map(|n| n.to_string_lossy().to_string())
        .unwrap_or_else(|| "unnamed".to_string());
    let ext = path
        .extension()
        .map(|e| e.to_string_lossy().to_lowercase())
        .unwrap_or_default();

    let image_mime = match ext.as_str() {
        "png" => Some("image/png"),
        "jpg" | "jpeg" => Some("image/jpeg"),
        "gif" => Some("image/gif"),
        "webp" => Some("image/webp"),
        "svg" => Some("image/svg+xml"),
        "bmp" => Some("image/bmp"),
        "ico" => Some("image/x-icon"),
        _ => None,
    };

    if let Some(mime) = image_mime {
        if size <= 15 * 1024 * 1024 {
            let bytes = std::fs::read(&path).map_err(|e| format!("读取图片失败: {}", e))?;
            let encoded = base64::engine::general_purpose::STANDARD.encode(&bytes);
            return Ok(WorkspaceFilePreview {
                file_path,
                file_name,
                kind: "image".to_string(),
                mime_type: mime.to_string(),
                language: None,
                size,
                modified_ms,
                text_content: None,
                data_base64: Some(encoded),
                line_count: None,
                truncated: false,
            });
        }
        return Ok(WorkspaceFilePreview {
            file_path,
            file_name,
            kind: "binary".to_string(),
            mime_type: mime.to_string(),
            language: None,
            size,
            modified_ms,
            text_content: None,
            data_base64: None,
            line_count: None,
            truncated: true,
        });
    }

    let known_binary = matches!(
        ext.as_str(),
        "pdf"
            | "zip"
            | "gz"
            | "tar"
            | "7z"
            | "rar"
            | "cdx"
            | "xcdx"
            | "exe"
            | "dll"
            | "dylib"
            | "so"
            | "wasm"
            | "sqlite"
            | "db"
            | "docx"
            | "xlsx"
            | "pptx"
    );
    if known_binary {
        let mime = if ext == "pdf" {
            "application/pdf"
        } else {
            "application/octet-stream"
        };
        return Ok(WorkspaceFilePreview {
            file_path,
            file_name,
            kind: "binary".to_string(),
            mime_type: mime.to_string(),
            language: None,
            size,
            modified_ms,
            text_content: None,
            data_base64: None,
            line_count: None,
            truncated: false,
        });
    }

    let cap = max_bytes.unwrap_or(262_144).clamp(4096, 2 * 1024 * 1024);
    let mut file = std::fs::File::open(&path).map_err(|e| format!("打开文件失败: {}", e))?;
    let to_read = (size as usize).min(cap);
    let mut buf = vec![0u8; to_read];
    let n = file
        .read(&mut buf)
        .map_err(|e| format!("读取文件内容失败: {}", e))?;
    buf.truncate(n);

    let probe_len = buf.len().min(8192);
    if buf[..probe_len].contains(&0) {
        return Ok(WorkspaceFilePreview {
            file_path,
            file_name,
            kind: "binary".to_string(),
            mime_type: "application/octet-stream".to_string(),
            language: None,
            size,
            modified_ms,
            text_content: None,
            data_base64: None,
            line_count: None,
            truncated: false,
        });
    }

    let truncated = (size as usize) > buf.len();
    let text = match String::from_utf8(buf) {
        Ok(s) => s,
        Err(err) => {
            let valid_up_to = err.utf8_error().valid_up_to();
            let bytes = err.into_bytes();
            if truncated && bytes.len().saturating_sub(valid_up_to) <= 4 {
                String::from_utf8_lossy(&bytes[..valid_up_to]).into_owned()
            } else {
                String::from_utf8_lossy(&bytes).into_owned()
            }
        }
    };
    let line_count = if text.is_empty() {
        0
    } else {
        text.lines().count()
    };
    let language = if ext.is_empty() { None } else { Some(ext) };

    Ok(WorkspaceFilePreview {
        file_path,
        file_name,
        kind: "text".to_string(),
        mime_type: "text/plain".to_string(),
        language,
        size,
        modified_ms,
        text_content: Some(text),
        data_base64: None,
        line_count: Some(line_count),
        truncated,
    })
}

#[tauri::command]
pub fn reveal_in_file_manager(path: String) -> Result<(), String> {
    let p = validate_workspace_path(&path)?;
    if !p.exists() {
        return Err(format!("路径不存在: {}", path));
    }

    #[cfg(target_os = "macos")]
    {
        std::process::Command::new("open")
            .arg("-R")
            .arg(&p)
            .spawn()
            .map_err(|e| format!("在 Finder 中显示失败: {}", e))?;
    }
    #[cfg(target_os = "windows")]
    {
        std::process::Command::new("explorer")
            .arg(format!("/select,{}", p.to_string_lossy()))
            .spawn()
            .map_err(|e| format!("在资源管理器中显示失败: {}", e))?;
    }
    #[cfg(target_os = "linux")]
    {
        let dir = if p.is_dir() {
            p.as_path()
        } else {
            p.parent().unwrap_or(p.as_path())
        };
        std::process::Command::new("xdg-open")
            .arg(dir)
            .spawn()
            .map_err(|e| format!("打开文件管理器失败: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
pub fn open_with_system_app(path: String) -> Result<(), String> {
    let p = validate_workspace_path(&path)?;
    if !p.exists() {
        return Err(format!("路径不存在: {}", path));
    }

    #[cfg(target_os = "macos")]
    {
        std::process::Command::new("open")
            .arg(&p)
            .spawn()
            .map_err(|e| format!("调用系统应用失败: {}", e))?;
    }
    #[cfg(target_os = "windows")]
    {
        std::process::Command::new("cmd")
            .args(["/C", "start", ""])
            .arg(&p)
            .spawn()
            .map_err(|e| format!("调用系统应用失败: {}", e))?;
    }
    #[cfg(target_os = "linux")]
    {
        std::process::Command::new("xdg-open")
            .arg(&p)
            .spawn()
            .map_err(|e| format!("调用系统应用失败: {}", e))?;
    }
    Ok(())
}

fn is_ignored_watcher_path(path: &std::path::Path) -> bool {
    for comp in path.components() {
        if let std::path::Component::Normal(seg) = comp {
            let s = seg.to_string_lossy();
            if is_always_ignored_os_entry(&s) || is_heavy_ignored_dir(&s) {
                return true;
            }
        }
    }
    false
}

fn record_fs_event(changed_dirs: &mut HashSet<String>, ev_res: notify::Result<notify::Event>) {
    let Ok(ev) = ev_res else {
        return;
    };
    if matches!(ev.kind, notify::EventKind::Access(_)) {
        return;
    }
    for p in ev.paths {
        if is_ignored_watcher_path(&p) {
            continue;
        }
        let dir = if p.is_dir() {
            p
        } else if let Some(parent) = p.parent() {
            parent.to_path_buf()
        } else {
            p
        };
        changed_dirs.insert(dir.to_string_lossy().to_string());
    }
}

#[tauri::command]
pub fn watch_workspace_directory(app: tauri::AppHandle, dir_path: String) -> Result<(), String> {
    let root = validate_workspace_path(&dir_path)?;
    if !root.exists() || !root.is_dir() {
        return Err(format!("监听目录不存在: {}", dir_path));
    }
    let root_str = root.to_string_lossy().to_string();

    {
        let guard = WORKSPACE_WATCHER
            .lock()
            .map_err(|_| "获取文件监听锁失败".to_string())?;
        if let Some(existing) = guard.as_ref() {
            if existing.root_path == root_str {
                return Ok(());
            }
        }
    }

    let (tx, rx) = std::sync::mpsc::channel::<notify::Result<notify::Event>>();
    let mut watcher = notify::recommended_watcher(move |res| {
        let _ = tx.send(res);
    })
    .map_err(|e| format!("创建目录监听器失败: {}", e))?;

    watcher
        .watch(&root, RecursiveMode::Recursive)
        .map_err(|e| format!("启动目录监听失败: {}", e))?;

    let emit_root = root_str.clone();
    std::thread::spawn(move || {
        let debounce = std::time::Duration::from_millis(240);
        while let Ok(first) = rx.recv() {
            let mut changed_dirs = HashSet::new();
            record_fs_event(&mut changed_dirs, first);
            while let Ok(next) = rx.recv_timeout(debounce) {
                record_fs_event(&mut changed_dirs, next);
                if changed_dirs.len() >= 64 {
                    break;
                }
            }

            if !changed_dirs.is_empty() {
                let payload = WorkspaceFsChangedPayload {
                    root_path: emit_root.clone(),
                    changed_dirs: changed_dirs.into_iter().collect(),
                };
                let _ = app.emit("workspace-fs-changed", &payload);
            }
        }
    });

    let mut guard = WORKSPACE_WATCHER
        .lock()
        .map_err(|_| "获取文件监听锁失败".to_string())?;
    *guard = Some(ActiveWorkspaceWatcher {
        root_path: root_str,
        _watcher: watcher,
    });

    Ok(())
}

#[tauri::command]
pub fn unwatch_workspace_directory() -> Result<(), String> {
    let mut guard = WORKSPACE_WATCHER
        .lock()
        .map_err(|_| "获取文件监听锁失败".to_string())?;
    *guard = None;
    Ok(())
}

#[tauri::command]
pub fn get_system_fonts() -> Result<Vec<String>, String> {
    Ok(chemdraw_bridge::list_system_font_families())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_workspace_crud_copy_duplicate_search_and_preview() {
        let temp_root = std::env::temp_dir().join(format!(
            "chemdraw_ws_test_{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        std::fs::create_dir_all(&temp_root).unwrap();
        let root_str = temp_root.to_string_lossy().to_string();

        // 1. Create valid .xcdx and nested .md file
        let created_xcdx =
            create_workspace_item(root_str.clone(), "aspirin.xcdx".to_string(), false).unwrap();
        assert_eq!(created_xcdx.name, "aspirin.xcdx");
        assert!(std::fs::metadata(&created_xcdx.path).unwrap().len() > 0);

        let created_md =
            create_workspace_item(root_str.clone(), "notes/exp1.md".to_string(), false).unwrap();
        assert_eq!(created_md.name, "exp1.md");

        // 2. Duplicate creates conflict-free "aspirin copy.xcdx"
        let dup = duplicate_workspace_items(vec![created_xcdx.path.clone()]).unwrap();
        assert_eq!(dup.len(), 1);
        assert!(dup[0].ends_with("aspirin copy.xcdx"));

        // 3. Search penetrates unexpanded subdirectory "notes"
        let hits =
            search_workspace_files(root_str.clone(), "exp1".to_string(), Some(false), Some(20))
                .unwrap();
        assert_eq!(hits.len(), 1);
        assert_eq!(hits[0].relative_path, "notes/exp1.md");

        // 4. Preview text file
        let preview = preview_workspace_file(created_md.path.clone(), None).unwrap();
        assert_eq!(preview.kind, "text");
        assert!(preview.text_content.unwrap().contains("# exp1"));

        // 5. Move file into subfolder
        let notes_dir = temp_root.join("notes").to_string_lossy().to_string();
        let moved = copy_or_move_workspace_items(vec![dup[0].clone()], notes_dir, true).unwrap();
        assert!(moved[0].ends_with("notes/aspirin copy.xcdx"));

        // Cleanup permanently
        delete_workspace_items(vec![root_str], Some(true)).unwrap();
    }
}
