use chemdraw_rs::chem::{BondType, Element, Molecule};
use chemdraw_rs::features::{
    analyze_structure, clean_up_structure, predict_13c_nmr, predict_1h_nmr,
    ChemicalPropertyReport, NmrSpectrumResult,
};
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
fn analyze_molecule(mol: Molecule) -> ChemicalPropertyReport {
    analyze_structure(&mol)
}

#[tauri::command]
fn get_periodic_table() -> Vec<chemdraw_rs::chem::ElementInfo> {
    chemdraw_rs::chem::get_periodic_table()
}

#[derive(Debug, Clone, serde::Serialize, serde::Deserialize)]
pub struct ChemicalCalculationResult {
    pub raw_formula: String,
    pub subscript_formula: String,
    pub molecular_weight: f64,
    pub formatted_mw: String,
    pub is_selection: bool,
    pub atom_count: usize,
    pub bond_count: usize,
    pub element_counts: Vec<(String, usize)>,
    pub bond_type_counts: Vec<(String, usize)>,
}

#[tauri::command]
fn calculate_chem_stats(
    mol: Molecule,
    selected_atoms: Option<Vec<usize>>,
    selected_bonds: Option<Vec<usize>>,
) -> ChemicalCalculationResult {
    let atoms = selected_atoms.unwrap_or_default();
    let bonds = selected_bonds.unwrap_or_default();
    let is_selection = !atoms.is_empty();

    let target_mol = if is_selection {
        mol.extract_subgraph(&atoms, &bonds)
    } else {
        mol
    };

    if target_mol.atoms.is_empty() {
        return ChemicalCalculationResult {
            raw_formula: "—".to_string(),
            subscript_formula: "—".to_string(),
            molecular_weight: 0.0,
            formatted_mw: "—".to_string(),
            is_selection,
            atom_count: 0,
            bond_count: 0,
            element_counts: Vec::new(),
            bond_type_counts: Vec::new(),
        };
    }

    let raw = target_mol.compute_formula();
    let mw = target_mol.compute_molecular_weight();

    let mut subscript = String::new();
    for ch in raw.chars() {
        match ch {
            '0' => subscript.push('₀'),
            '1' => subscript.push('₁'),
            '2' => subscript.push('₂'),
            '3' => subscript.push('₃'),
            '4' => subscript.push('₄'),
            '5' => subscript.push('₅'),
            '6' => subscript.push('₆'),
            '7' => subscript.push('₇'),
            '8' => subscript.push('₈'),
            '9' => subscript.push('₉'),
            other => subscript.push(other),
        }
    }

    let formatted_mw = format!("{:.2} g/mol", mw);
    let atom_count = target_mol.atoms.len();
    let bond_count = target_mol.bonds.len();

    let mut elem_map: std::collections::BTreeMap<String, usize> = std::collections::BTreeMap::new();
    for a in &target_mol.atoms {
        *elem_map.entry(a.element.symbol().to_string()).or_insert(0) += 1;
    }
    let mut element_counts: Vec<(String, usize)> = elem_map.into_iter().collect();
    element_counts.sort_by(|a, b| b.1.cmp(&a.1));

    let mut bond_map: std::collections::BTreeMap<String, usize> = std::collections::BTreeMap::new();
    for b in &target_mol.bonds {
        let name = format!("{:?}", b.bond_type);
        *bond_map.entry(name).or_insert(0) += 1;
    }
    let bond_type_counts: Vec<(String, usize)> = bond_map.into_iter().collect();

    ChemicalCalculationResult {
        raw_formula: raw,
        subscript_formula: subscript,
        molecular_weight: mw,
        formatted_mw,
        is_selection,
        atom_count,
        bond_count,
        element_counts,
        bond_type_counts,
    }
}

#[tauri::command]
fn cleanup_molecule(mut mol: Molecule, bond_length: Option<f32>) -> Molecule {
    let len = bond_length.unwrap_or(40.0);
    clean_up_structure(&mut mol, len, 80);
    mol
}

#[tauri::command]
fn predict_1h_nmr_spectrum(mol: Molecule) -> NmrSpectrumResult {
    predict_1h_nmr(&mol)
}

#[tauri::command]
fn predict_13c_nmr_spectrum(mol: Molecule) -> NmrSpectrumResult {
    predict_13c_nmr(&mol)
}

#[tauri::command]
fn smiles_to_molecule(smiles: String, start_pos: Option<[f32; 2]>) -> Result<Molecule, String> {
    let pos = start_pos.unwrap_or([300.0, 300.0]);
    chemdraw_rs::chem::smiles_to_molecule(&smiles, pos)
}

#[tauri::command]
fn molecule_to_smiles(mol: Molecule) -> String {
    chemdraw_rs::chem::molecule_to_smiles(&mol)
}

#[tauri::command]
fn parse_format(content: String, format: String, start_pos: Option<[f32; 2]>) -> Result<Molecule, String> {
    let pos = start_pos.unwrap_or([300.0, 300.0]);
    match format.to_lowercase().as_str() {
        "smiles" => chemdraw_rs::chem::smiles_to_molecule(&content, pos),
        "cdxml" => chemdraw_rs::features::cdxml_to_molecule(&content),
        "mol" | "molfile" => chemdraw_rs::features::import_molfile_v2000(&content),
        _ => Err(format!("不支持的文本解析格式: {}", format)),
    }
}

#[tauri::command]
fn export_format(mol: Molecule, format: String) -> Result<String, String> {
    match format.to_lowercase().as_str() {
        "smiles" => Ok(chemdraw_rs::chem::molecule_to_smiles(&mol)),
        "cdxml" => Ok(chemdraw_rs::features::molecule_to_cdxml(&mol)),
        "mol" | "molfile" => Ok(chemdraw_rs::features::export_molfile_v2000(&mol, "Molecule")),
        "svg" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            Ok(chemdraw_rs::features::export_to_svg(&mol, &style))
        }
        "inchi" => Ok(format!("InChI=1S/{}", mol.compute_formula())),
        _ => Err(format!("不支持的导出格式: {}", format)),
    }
}

#[tauri::command]
fn copy_as_format(
    mol: Molecule,
    format: String,
    selected_atoms: Option<Vec<usize>>,
    selected_bonds: Option<Vec<usize>>,
) -> Result<String, String> {
    let atoms = selected_atoms.unwrap_or_default();
    let bonds = selected_bonds.unwrap_or_default();

    let target_mol = if !atoms.is_empty() {
        mol.extract_subgraph(&atoms, &bonds)
    } else {
        mol
    };

    if target_mol.atoms.is_empty() {
        return Err("选区为空，无可复制的分子结构".to_string());
    }

    match format.to_lowercase().as_str() {
        "smiles" => Ok(chemdraw_rs::chem::molecule_to_smiles(&target_mol)),
        "cdxml" => Ok(chemdraw_rs::features::molecule_to_cdxml(&target_mol)),
        "mol" | "molfile" => Ok(chemdraw_rs::features::export_molfile_v2000(&target_mol, "ChemDraw-RS")),
        "svg" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            Ok(chemdraw_rs::features::export_to_svg(&target_mol, &style))
        }
        "inchi" => Ok(format!("InChI=1S/{}", target_mol.compute_formula())),
        _ => Err(format!("未知复制格式: {}", format)),
    }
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

#[tauri::command]
fn load_preset(name: String) -> Result<Molecule, String> {
    match name.to_lowercase().as_str() {
        "benzene" => {
            let mut mol = Molecule::new();
            mol.add_ring([320.0, 300.0], 6, true, 42.0);
            Ok(mol)
        }
        "ethanol" => {
            let mut mol = Molecule::new();
            let c1 = mol.add_atom(Element::C, [270.0, 300.0]);
            let c2 = mol.add_atom(Element::C, [310.0, 275.0]);
            let o3 = mol.add_atom(Element::O, [350.0, 300.0]);
            mol.add_bond(c1, c2, BondType::Single);
            mol.add_bond(c2, o3, BondType::Single);
            Ok(mol)
        }
        "aspirin" => {
            chemdraw_rs::chem::smiles_to_molecule("CC(=O)Oc1ccccc1C(=O)O", [300.0, 300.0])
        }
        _ => Err(format!("未知预设分子: {}", name)),
    }
}

#[tauri::command]
fn align_molecule_atoms(
    mut mol: Molecule,
    atom_ids: Vec<usize>,
    mode: String,
) -> Result<Molecule, String> {
    let m = match mode.to_lowercase().as_str() {
        "left" => chemdraw_rs::features::AlignmentMode::Left,
        "right" => chemdraw_rs::features::AlignmentMode::Right,
        "top" => chemdraw_rs::features::AlignmentMode::Top,
        "bottom" => chemdraw_rs::features::AlignmentMode::Bottom,
        "center_x" | "centerx" => chemdraw_rs::features::AlignmentMode::CenterX,
        "center_y" | "centery" => chemdraw_rs::features::AlignmentMode::CenterY,
        _ => return Err(format!("未知对齐模式: {}", mode)),
    };
    chemdraw_rs::features::align_atoms(&mut mol.atoms, &atom_ids, m);
    Ok(mol)
}

#[tauri::command]
fn distribute_molecule_atoms(
    mut mol: Molecule,
    atom_ids: Vec<usize>,
    mode: String,
) -> Result<Molecule, String> {
    let m = match mode.to_lowercase().as_str() {
        "horizontal" | "h" => chemdraw_rs::features::DistributionMode::Horizontal,
        "vertical" | "v" => chemdraw_rs::features::DistributionMode::Vertical,
        _ => return Err(format!("未知分布模式: {}", mode)),
    };
    chemdraw_rs::features::distribute_atoms(&mut mol.atoms, &atom_ids, m);
    Ok(mol)
}

#[tauri::command]
fn rotate_molecule_atoms(
    mut mol: Molecule,
    atom_ids: Option<Vec<usize>>,
    angle_rad: f32,
    center: Option<[f32; 2]>,
) -> Molecule {
    let ids = atom_ids.unwrap_or_default();
    let ctr = center.unwrap_or_else(|| {
        let targets: Vec<&chemdraw_rs::chem::Atom> = if ids.is_empty() {
            mol.atoms.iter().collect()
        } else {
            mol.atoms.iter().filter(|a| ids.contains(&a.id)).collect()
        };
        if targets.is_empty() {
            [0.0, 0.0]
        } else {
            let sum_x: f32 = targets.iter().map(|a| a.pos[0]).sum();
            let sum_y: f32 = targets.iter().map(|a| a.pos[1]).sum();
            [sum_x / targets.len() as f32, sum_y / targets.len() as f32]
        }
    });
    mol.rotate_atoms(&ids, ctr, angle_rad);
    mol
}

#[tauri::command]
fn flip_molecule_atoms(
    mut mol: Molecule,
    atom_ids: Option<Vec<usize>>,
    horizontal: bool,
    center: Option<f32>,
) -> Molecule {
    let ids = atom_ids.unwrap_or_default();
    let targets: Vec<&chemdraw_rs::chem::Atom> = if ids.is_empty() {
        mol.atoms.iter().collect()
    } else {
        mol.atoms.iter().filter(|a| ids.contains(&a.id)).collect()
    };
    if targets.is_empty() {
        return mol;
    }
    if horizontal {
        let cx = center.unwrap_or_else(|| {
            let sum_x: f32 = targets.iter().map(|a| a.pos[0]).sum();
            sum_x / targets.len() as f32
        });
        mol.flip_atoms_horizontal(&ids, cx);
    } else {
        let cy = center.unwrap_or_else(|| {
            let sum_y: f32 = targets.iter().map(|a| a.pos[1]).sum();
            sum_y / targets.len() as f32
        });
        mol.flip_atoms_vertical(&ids, cy);
    }
    mol
}

#[tauri::command]
fn stamp_functional_group(
    mut mol: Molecule,
    group: String,
    center: Option<[f32; 2]>,
    bond_length: Option<f32>,
) -> Result<Molecule, String> {
    let pos = center.unwrap_or([300.0, 300.0]);
    let len = bond_length.unwrap_or(40.0);
    let fg = match group.to_lowercase().as_str() {
        "phenyl" => chemdraw_rs::features::FunctionalGroup::Phenyl,
        "tertbutyl" | "tbutyl" => chemdraw_rs::features::FunctionalGroup::TertButyl,
        "carboxyl" => chemdraw_rs::features::FunctionalGroup::Carboxyl,
        "nitro" => chemdraw_rs::features::FunctionalGroup::Nitro,
        "sulfonicacid" | "sulfonic" => chemdraw_rs::features::FunctionalGroup::SulfonicAcid,
        "trifluoromethyl" | "cf3" => chemdraw_rs::features::FunctionalGroup::Trifluoromethyl,
        "acetyl" => chemdraw_rs::features::FunctionalGroup::Acetyl,
        _ => return Err(format!("未知化学官能团: {}", group)),
    };
    fg.stamp(&mut mol, pos, len);
    Ok(mol)
}

#[tauri::command]
fn load_benchmark_dataset(name: String) -> Result<Molecule, String> {
    let fname = match name.to_lowercase().as_str() {
        "graphene" => "ultra_large_graphene_nanosheet.json",
        "nanolattice" => "extreme_50k_nanolattice.json",
        _ => return Err(format!("未知性能基准用例: {}", name)),
    };
    let path = format!("test/{}", fname);
    let fallback = format!("../test/{}", fname);
    let content = std::fs::read_to_string(&path)
        .or_else(|_| std::fs::read_to_string(&fallback))
        .map_err(|e| format!("无法读取基准测试数据 {}: {}", fname, e))?;
    serde_json::from_str(&content).map_err(|e| format!("解析基准 JSON 失败: {}", e))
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
    #[cfg(target_os = "macos")]
    {
        let output = std::process::Command::new("osascript")
            .arg("-e")
            .arg(
                r#"try
                    set folderPath to POSIX path of (choose folder with prompt "选择工作区工程目录:")
                    return folderPath
                on error
                    return ""
                end try"#,
            )
            .output()
            .map_err(|e| format!("启动文件夹选择器失败: {}", e))?;

        let res = String::from_utf8_lossy(&output.stdout).trim().to_string();
        if res.is_empty() {
            Ok(None)
        } else {
            let clean = res.trim_end_matches('/').to_string();
            Ok(Some(clean))
        }
    }
    #[cfg(not(target_os = "macos"))]
    {
        Ok(None)
    }
}

#[tauri::command]
fn open_file_dialog() -> Result<Option<String>, String> {
    #[cfg(target_os = "macos")]
    {
        let output = std::process::Command::new("osascript")
            .arg("-e")
            .arg(
                r#"try
                    set filePath to POSIX path of (choose file with prompt "选择化学绘图文件:")
                    return filePath
                on error
                    return ""
                end try"#,
            )
            .output()
            .map_err(|e| format!("启动文件选择器失败: {}", e))?;

        let res = String::from_utf8_lossy(&output.stdout).trim().to_string();
        if res.is_empty() {
            Ok(None)
        } else {
            Ok(Some(res))
        }
    }
    #[cfg(not(target_os = "macos"))]
    {
        Ok(None)
    }
}

#[tauri::command]
fn save_file_dialog(default_name: Option<String>) -> Result<Option<String>, String> {
    let def_name = default_name.unwrap_or_else(|| "untitled.cdxml".to_string());
    #[cfg(target_os = "macos")]
    {
        let script = format!(
            r#"try
                set filePath to POSIX path of (choose file name with prompt "另存为化学文件:" default name "{}")
                return filePath
            on error
                return ""
            end try"#,
            def_name
        );
        let output = std::process::Command::new("osascript")
            .arg("-e")
            .arg(&script)
            .output()
            .map_err(|e| format!("启动保存对话框失败: {}", e))?;

        let res = String::from_utf8_lossy(&output.stdout).trim().to_string();
        if res.is_empty() {
            Ok(None)
        } else {
            Ok(Some(res))
        }
    }
    #[cfg(not(target_os = "macos"))]
    {
        Ok(None)
    }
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
    pub molecule: Molecule,
    pub atom_count: usize,
    pub bond_count: usize,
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

    let (mol, fmt) = match ext.as_str() {
        "cdxml" => {
            let content =
                std::fs::read_to_string(path).map_err(|e| format!("读取 CDXML 文件失败: {}", e))?;
            let m = chemdraw_rs::features::cdxml_to_molecule(&content)?;
            (m, "cdxml".to_string())
        }
        "mol" | "sdf" => {
            let content =
                std::fs::read_to_string(path).map_err(|e| format!("读取 Molfile 失败: {}", e))?;
            let m = chemdraw_rs::features::import_molfile_v2000(&content)?;
            (m, "mol".to_string())
        }
        "cdx" => {
            let bytes =
                std::fs::read(path).map_err(|e| format!("读取 CDX 文件失败: {}", e))?;
            let m = chemdraw_rs::features::cdx_to_molecule(&bytes)?;
            (m, "cdx".to_string())
        }
        "xcdx" => {
            let bytes =
                std::fs::read(path).map_err(|e| format!("读取 XCDX 文件失败: {}", e))?;
            let pkg = chemdraw_rs::features::read_xcdx_package(&bytes)?;
            (pkg.molecule, "xcdx".to_string())
        }
        "json" => {
            let content =
                std::fs::read_to_string(path).map_err(|e| format!("读取 JSON 失败: {}", e))?;
            let m: Molecule = serde_json::from_str(&content)
                .map_err(|e| format!("反序列化分子数据失败: {}", e))?;
            (m, "json".to_string())
        }
        "smi" | "smiles" | "txt" => {
            let content =
                std::fs::read_to_string(path).map_err(|e| format!("读取 SMILES 失败: {}", e))?;
            let first_line = content.lines().next().unwrap_or("").trim();
            let m = chemdraw_rs::chem::smiles_to_molecule(first_line, [300.0, 300.0])?;
            (m, "smiles".to_string())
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
        molecule: mol,
        atom_count,
        bond_count,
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
        smiles: Some(chemdraw_rs::chem::molecule_to_smiles(mol)),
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
    let path = std::path::Path::new(&file_path);
    if let Some(parent) = path.parent() {
        let _ = std::fs::create_dir_all(parent);
    }

    let fname = path
        .file_name()
        .map(|f| f.to_string_lossy().to_string())
        .unwrap_or_else(|| "unnamed".to_string());
    index_file_in_db(&file_path, &fname, &format, &mol);

    match format.to_lowercase().as_str() {
        "cdxml" => {
            let xml = chemdraw_rs::features::molecule_to_cdxml(&mol);
            std::fs::write(path, xml.as_bytes()).map_err(|e| format!("写入 CDXML 失败: {}", e))?;
            Ok(xml.len())
        }
        "mol" | "molfile" => {
            let mol_text = chemdraw_rs::features::export_molfile_v2000(&mol, "ChemDraw-RS");
            std::fs::write(path, mol_text.as_bytes()).map_err(|e| format!("写入 Molfile 失败: {}", e))?;
            Ok(mol_text.len())
        }
        "cdx" => {
            let bytes = chemdraw_rs::features::molecule_to_cdx(&mol);
            std::fs::write(path, &bytes).map_err(|e| format!("写入 CDX 失败: {}", e))?;
            Ok(bytes.len())
        }
        "xcdx" => {
            let pkg = chemdraw_rs::features::XcdxPackage::from_molecule(mol);
            let bytes = chemdraw_rs::features::write_xcdx_package(&pkg)?;
            std::fs::write(path, &bytes).map_err(|e| format!("写入 XCDX 失败: {}", e))?;
            Ok(bytes.len())
        }
        "svg" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            let svg = chemdraw_rs::features::export_to_svg(&mol, &style);
            std::fs::write(path, svg.as_bytes()).map_err(|e| format!("写入 SVG 失败: {}", e))?;
            Ok(svg.len())
        }
        "png" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            let bytes = chemdraw_rs::features::export_to_png(&mol, &style, 300, true)?;
            std::fs::write(path, &bytes).map_err(|e| format!("写入 PNG 失败: {}", e))?;
            Ok(bytes.len())
        }
        "pdf" => {
            let style = chemdraw_rs::chem::ChemicalStyle::default();
            let page = chemdraw_rs::features::PageSetup::default();
            let bytes = chemdraw_rs::features::export_to_pdf(&mol, &style, &page)?;
            std::fs::write(path, &bytes).map_err(|e| format!("写入 PDF 失败: {}", e))?;
            Ok(bytes.len())
        }
        "smiles" | "smi" => {
            let smi = chemdraw_rs::chem::molecule_to_smiles(&mol);
            std::fs::write(path, smi.as_bytes()).map_err(|e| format!("写入 SMILES 失败: {}", e))?;
            Ok(smi.len())
        }
        "json" => {
            let json = serde_json::to_string_pretty(&mol).map_err(|e| format!("序列化 JSON 失败: {}", e))?;
            std::fs::write(path, json.as_bytes()).map_err(|e| format!("写入 JSON 失败: {}", e))?;
            Ok(json.len())
        }
        _ => Err(format!("不支持的保存格式: {}", format)),
    }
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

            let new_template_sub = SubmenuBuilder::new(handle, "从模板新建 (New from Template)")
                .text("template_acs", "ACS 1996 规范标准模板 (ACS Document)")
                .text("template_nature", "Nature / Science 期刊排版模板")
                .text("template_rsc", "RSC 英国皇家化学会模板")
                .text("template_reaction", "标准有机合成路线图 (Synthetic Sheet)")
                .build()?;

            let recent_sub = SubmenuBuilder::new(handle, "打开最近 (Open Recent)")
                .text("recent_benzene", "benzene_derivative.cdxml")
                .text("recent_aspirin", "aspirin_synthesis.mol")
                .text("recent_mechanism", "reaction_mechanism.cdxml")
                .text("recent_graphene", "ultra_large_graphene_10k.cdxml")
                .separator()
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
                .item(&new_template_sub)
                .separator()
                .item(&open_item)
                .item(&open_folder_item)
                .item(&recent_sub)
                .separator()
                .item(&save_item)
                .item(&save_as_item)
                .text("save_all", "全部保存 (Save All)")
                .separator()
                .item(&import_sub)
                .item(&export_sub)
                .separator()
                .text("page_setup", "页面排版与打印设置 (Page Setup)...")
                .item(&print_item)
                .separator()
                .item(&settings_item)
                .separator()
                .close_window()
                .build()?;

            let edit_sub = SubmenuBuilder::new(handle, "Edit")
                .undo()
                .redo()
                .separator()
                .cut()
                .copy()
                .paste()
                .separator()
                .text("copy_smiles", "复制为 SMILES 字符串")
                .text("copy_cdxml", "复制为 CDXML 文本")
                .text("copy_mol", "复制为 MDL Molfile")
                .text("copy_svg", "复制为 SVG 矢量代码")
                .text("copy_inchi", "复制为 InChI 标识符")
                .separator()
                .text("paste_smiles", "粘贴 SMILES 结构...")
                .text("clear_canvas", "清空画布 (Clear Canvas)")
                .separator()
                .select_all()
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

            let toggle_tools_item = CheckMenuItemBuilder::with_id("toggle_tools", "浮动化学工具箱 (Chem Tools)")
                .checked(true)
                .build(handle)?;

            let toggle_quick_toolbar_item = CheckMenuItemBuilder::with_id("toggle_quick_toolbar", "CAD 快捷工具栏 (Quick Toolbar)")
                .checked(true)
                .build(handle)?;

            let appearance_sub = SubmenuBuilder::new(handle, "外观 (Appearance)")
                .item(&toggle_sidebar_item)
                .item(&toggle_inspector_item)
                .item(&toggle_panel_item)
                .separator()
                .item(&toggle_activity_bar_item)
                .item(&toggle_status_bar_item)
                .item(&toggle_tools_item)
                .item(&toggle_quick_toolbar_item)
                .separator()
                .text("reset_layout", "重置窗口布局为出厂默认 (Reset Layout)")
                .build()?;

            let view_sub = SubmenuBuilder::new(handle, "View")
                .item(&appearance_sub)
                .separator()
                .item(
                    &MenuItemBuilder::with_id("zoom_in", "放大 (Zoom In)")
                        .accelerator("CmdOrCtrl+=")
                        .build(handle)?,
                )
                .item(
                    &MenuItemBuilder::with_id("zoom_out", "缩小 (Zoom Out)")
                        .accelerator("CmdOrCtrl+-")
                        .build(handle)?,
                )
                .item(
                    &MenuItemBuilder::with_id("actual_size", "实际大小 100% (Actual Size)")
                        .accelerator("CmdOrCtrl+0")
                        .build(handle)?,
                )
                .text("fit_screen", "缩放至适应窗口 (Fit to Screen)")
                .separator()
                .text("toggle_3d", "🌐 切换 3D 立体球棍模型视角")
                .text("toggle_grid", "显示 / 隐藏参考网格 (Grid)")
                .text("toggle_snapping", "开启 / 关闭角度吸附捕捉 (Snapping)")
                .build()?;

            let obj_sub = SubmenuBuilder::new(handle, "Object")
                .text("rotate_cw", "顺时针旋转 90° (Rotate CW)")
                .text("rotate_ccw", "逆时针旋转 90° (Rotate CCW)")
                .text("flip_h", "水平翻转 (Flip Horizontal)")
                .text("flip_v", "垂直翻转 (Flip Vertical)")
                .separator()
                .text("align_left", "⬅ 左对齐 (Align Left)")
                .text("align_right", "➡ 右对齐 (Align Right)")
                .text("align_top", "⬆ 顶端对齐 (Align Top)")
                .text("align_bottom", "⬇ 底端对齐 (Align Bottom)")
                .text("center_x", "⬌ 水平居中对齐 (Center X)")
                .text("center_y", "⬍ 垂直居中对齐 (Center Y)")
                .separator()
                .text("dist_h", "⋯ 水平等距分布 (Distribute H)")
                .text("dist_v", "⋮ 垂直等距分布 (Distribute V)")
                .build()?;

            let struct_sub = SubmenuBuilder::new(handle, "Structure")
                .text("clean_up", "✨ 结构力导向 2D 美化 (Clean Up 2D, ⌘K)")
                .text("check_structure", "🔍 化学校验与价态检查 (Check Structure)")
                .text("calc_properties", "📊 计算分子属性与元素分析 (Properties)")
                .text("periodic_table", "🧪 完整元素周期表 (Periodic Table 1-118)")
                .separator()
                .text("predict_1h_nmr", "📈 预测 ¹H-NMR 核磁共振谱图")
                .text("predict_13c_nmr", "📈 预测 ¹³C-NMR 核磁共振谱图")
                .separator()
                .text("stamp_phenyl", "苯基印章 (Phenyl, -Ph)")
                .text("stamp_tbutyl", "叔丁基印章 (tert-Butyl, -tBu)")
                .text("stamp_carboxyl", "羧基印章 (Carboxyl, -COOH)")
                .text("stamp_nitro", "硝基印章 (Nitro, -NO2)")
                .text("stamp_sulfonic", "磺酸基印章 (Sulfonic, -SO3H)")
                .text("stamp_cf3", "三氟甲基印章 (Trifluoromethyl, -CF3)")
                .text("stamp_acetyl", "乙酰基印章 (Acetyl, -Ac)")
                .separator()
                .text("name_to_struct", "🔤 分子名称/SMILES 转换为结构")
                .text("struct_to_name", "🧬 结构转换为 SMILES")
                .build()?;

            let text_sub = SubmenuBuilder::new(handle, "Text")
                .text("font_manager", "🔤 字体管理器 (Font Manager)...")
                .separator()
                .text("style_journal", "期刊排版与原子字体规范 (ACS/RSC/Wiley)...")
                .separator()
                .text("font_bold", "粗体 (Bold, ⌘B)")
                .text("font_italic", "斜体 (Italic, ⌘I)")
                .text("superscript", "上标 (Superscript)")
                .text("subscript", "下标 (Subscript)")
                .text("auto_formula", "化学分子式智能格式化")
                .build()?;

            let curves_sub = SubmenuBuilder::new(handle, "Curves")
                .text("curve_freehand", "自由手绘曲线 (Freehand)")
                .text("curve_spline", "平滑贝塞尔样条 (Spline)")
                .text("curve_rect", "长方形 / 正方形 (Rectangle)")
                .text("curve_ellipse", "椭圆 / 正圆 (Ellipse)")
                .text("curve_arc", "圆弧 (Arc)")
                .build()?;

            let colors_sub = SubmenuBuilder::new(handle, "Colors")
                .text("color_manager", "🎨 颜色管理器 (Color Manager)...")
                .separator()
                .text("color_black", "■ 经典黑色 (Black, #0f172a)")
                .text("color_red", "■ 鲜红色 (Red, 氧原子)")
                .text("color_blue", "■ 皇家蓝 (Blue, 氮原子)")
                .text("color_green", "■ 翠绿色 (Green, 卤素)")
                .text("color_orange", "■ 活力橙 (Orange, 磷原子)")
                .text("color_purple", "■ 晶紫色 (Purple, 碘原子)")
                .text("color_cyan", "■ 天蓝色 (Cyan)")
                .text("color_slate", "■ 石板灰 (Slate)")
                .separator()
                .text("apply_color_to_selection", "应用当前颜色至选区 (Apply to Selection)")
                .build()?;

            let bio_sub = SubmenuBuilder::new(handle, "Bio")
                .text("bio_amino_acids", "多肽与氨基酸序列 (Amino Acids)")
                .text("bio_oligos", "DNA / RNA 寡核苷酸链 (Oligos)")
                .text("bio_polymer", "聚合物中括号标注 (Polymer Brackets)")
                .separator()
                .text("bio_lipid", "细胞膜双分子层 (Lipid Bilayer)")
                .text("bio_adc", "抗体药物偶联物 (ADC)")
                .build()?;

            let window_sub = SubmenuBuilder::new(handle, "Window")
                .text("window_2d", "标准二维绘图画布 (2D Canvas)")
                .text("window_3d", "三维球棍模型视图 (Chem3D Window)")
                .separator()
                .text("reset_layout", "重置窗口布局为出厂默认 (Reset Layout)")
                .text("toggle_tools", "显示 / 隐藏化学工具箱 (Tools Panel)")
                .text("toggle_inspector", "显示 / 隐藏属性检查器 (Inspector)")
                .text("toggle_nmr", "显示 / 隐藏核磁波谱仪 (NMR Panel)")
                .build()?;

            let other_sub = SubmenuBuilder::new(handle, "Other")
                .text("load_graphene", "⚡ 压测用例: 加载 10,000+ 原子石墨烯纳米片")
                .text("load_nanolattice", "🚀 极限压测: 加载 50,000+ 原子纳米网格")
                .separator()
                .text("journal_presets", "🎨 出版社期刊预设模板 (ACS, Nature, Wiley, RSC)...")
                .build()?;

            let help_sub = SubmenuBuilder::new(handle, "Help")
                .text("help_shortcuts", "快捷键大全 (Shortcuts)")
                .text("help_guide", "化学绘图与操作指南 (User Guide)")
                .separator()
                .text("help_about", "关于 ChemDraw-RS (About)")
                .build()?;

            let menu = MenuBuilder::new(handle)
                .items(&[
                    &file_sub,
                    &edit_sub,
                    &view_sub,
                    &obj_sub,
                    &struct_sub,
                    &text_sub,
                    &curves_sub,
                    &colors_sub,
                    &bio_sub,
                    &window_sub,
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
            get_periodic_table,
            analyze_molecule,
            calculate_chem_stats,
            cleanup_molecule,
            predict_1h_nmr_spectrum,
            predict_13c_nmr_spectrum,
            smiles_to_molecule,
            molecule_to_smiles,
            parse_format,
            export_format,
            copy_as_format,
            export_binary_format,
            import_binary_format,
            load_preset,
            align_molecule_atoms,
            distribute_molecule_atoms,
            rotate_molecule_atoms,
            flip_molecule_atoms,
            stamp_functional_group,
            load_benchmark_dataset,
            open_folder_dialog,
            open_file_dialog,
            save_file_dialog,
            read_workspace_directory,
            read_chemical_file,
            save_chemical_file,
            create_workspace_item,
            delete_workspace_item,
            rename_workspace_item,
            sync_menu_item_checked,
            db_search_documents,
            db_list_recent_documents,
            db_delete_document,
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
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
