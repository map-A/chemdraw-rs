use chemdraw_bridge::Molecule;
use crate::storage::index_file_in_db;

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
        .add_filter("化学文件 (*.cdxml, *.cdx, *.xcdx, *.mol, *.smi, *.json)", &["cdxml", "cdx", "xcdx", "mol", "smi", "json"])
        .add_filter("所有文件 (*.*)", &["*"])
        .pick_file();
    Ok(file.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
pub fn open_stationery_dialog() -> Result<Option<String>, String> {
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

    // 1. User document directory: ~/Documents/chemdraw-rs/stationery/
    let user_stationery = home.join("Documents").join("chemdraw-rs").join("stationery");
    let _ = std::fs::create_dir_all(&user_stationery);
    scan_dirs.push(user_stationery);

    let dot_stationery = home.join(".chemdraw").join("stationery");
    if dot_stationery.exists() {
        scan_dirs.push(dot_stationery);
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
pub fn scan_sample_files(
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
pub fn open_samples_folder() -> Result<String, String> {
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
        .add_filter("所有支持格式", &["xcdx", "cdxml", "cdx", "mol", "svg", "png", "pdf"]);

    let res = dialog.save_file();
    Ok(res.map(|p| p.to_string_lossy().to_string()))
}

#[tauri::command]
pub fn read_workspace_directory(dir_path: String, max_depth: Option<usize>) -> Result<WorkspaceNode, String> {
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

    // Native XCDX v2.0 Zip archive ingestion
    if ext == "xcdx" || chemdraw_xcdx::XcdxDocument::is_xcdx_zip(&raw_bytes) {
        let xdoc = chemdraw_xcdx::XcdxDocument::decode_zip(&raw_bytes)
            .map_err(|e| format!("解析 XCDX 文件失败: {}", e))?;
        let cdxml_doc = xdoc.to_cdxml_document();
        let mol = cdxml_doc.merged_molecule();
        let atom_count = mol.atoms.len();
        let bond_count = mol.bonds.len();
        if !mol.atoms.is_empty() {
            index_file_in_db(&file_path, &file_name, "xcdx", &mol);
        }
        let page_setup = Some(chemdraw_bridge::PageSetup::from_cdxml_page(&cdxml_doc.page));
        let style = Some(cdxml_doc.style.clone());
        return Ok(LoadedChemicalFile {
            file_path,
            file_name,
            format: "xcdx".to_string(),
            original_format: Some("xcdx".to_string()),
            capability: Some("CadFull".to_string()),
            molecule: mol,
            atom_count,
            bond_count,
            is_transmuted_to_xcdx: true,
            raw_content: None,
            page_setup,
            style,
        });
    }

    let guessed_format = chemdraw_bridge::codec::detect_format_from_extension(&ext);
    let (decoded_cdxml, format_kind, capability) = chemdraw_bridge::codec::decode_document(&raw_bytes, guessed_format)
        .map_err(|e| format!("解析化学文件失败 ({}): {}", ext, e))?;

    // Normalize all incoming formats through XcdxDocument at the ingestion boundary
    let xdoc = chemdraw_xcdx::XcdxDocument::from_cdxml_document(&decoded_cdxml);
    let cdxml_doc = xdoc.to_cdxml_document();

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

    if !mol.atoms.is_empty() {
        index_file_in_db(&file_path, &file_name, &fmt_str, &mol);
    }

    let page_setup = match format_kind {
        chemdraw_bridge::codec::FormatKind::Cdxml | chemdraw_bridge::codec::FormatKind::Cdx => {
            Some(chemdraw_bridge::PageSetup::from_cdxml_page(&cdxml_doc.page))
        }
        _ => None,
    };
    let style = match format_kind {
        chemdraw_bridge::codec::FormatKind::Cdxml | chemdraw_bridge::codec::FormatKind::Cdx => {
            Some(cdxml_doc.style.clone())
        }
        _ => None,
    };

    Ok(LoadedChemicalFile {
        file_path,
        file_name,
        format: fmt_str.clone(),
        original_format: Some(fmt_str),
        capability: Some(capability.as_str().to_string()),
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
    let path = std::path::Path::new(&file_path);
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }
    std::fs::write(path, content.as_bytes()).map_err(|e| format!("写入文件失败: {}", e))?;
    Ok(content.len())
}

#[tauri::command]
pub fn save_chemical_file(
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
        "xcdx" => {
            let xdoc = chemdraw_xcdx::XcdxDocument::from_cdxml_document(&cdxml_doc);
            let bytes = xdoc
                .encode_zip()
                .map_err(|e| format!("编码 XCDX 失败: {}", e))?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 XCDX 失败: {}", e))?;
            bytes.len()
        }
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
            let style = chemdraw_bridge::ChemicalStyle::default();
            let svg = chemdraw_bridge::export_to_svg(&mol, &style);
            std::fs::write(&path, svg.as_bytes()).map_err(|e| format!("写入 SVG 失败: {}", e))?;
            svg.len()
        }
        "png" => {
            let style = chemdraw_bridge::ChemicalStyle::default();
            let bytes = chemdraw_bridge::export_to_png(&mol, &style, 300, true)
                .map_err(|e| e.to_string())?;
            std::fs::write(&path, &bytes).map_err(|e| format!("写入 PNG 失败: {}", e))?;
            bytes.len()
        }
        "pdf" => {
            let style = cdxml_doc.style.clone();
            let page = chemdraw_bridge::PageSetup::from_cdxml_page(&cdxml_doc.page);
            let bytes = chemdraw_bridge::export_to_pdf(&mol, &style, &page)?;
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

#[tauri::command]
pub fn create_workspace_item(parent_path: String, name: String, is_dir: bool) -> Result<WorkspaceNode, String> {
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
pub fn delete_workspace_item(path: String) -> Result<(), String> {
    let p = std::path::Path::new(&path);
    if p.is_dir() {
        std::fs::remove_dir_all(p).map_err(|e| format!("删除目录失败: {}", e))?;
    } else if p.is_file() {
        std::fs::remove_file(p).map_err(|e| format!("删除文件失败: {}", e))?;
    }
    Ok(())
}

#[tauri::command]
pub fn rename_workspace_item(old_path: String, new_path: String) -> Result<String, String> {
    std::fs::rename(&old_path, &new_path).map_err(|e| format!("重命名失败: {}", e))?;
    Ok(new_path)
}

#[tauri::command]
pub fn get_system_fonts() -> Result<Vec<String>, String> {
    Ok(chemdraw_bridge::list_system_font_families())
}
