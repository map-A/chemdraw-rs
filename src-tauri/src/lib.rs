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
        "json" => serde_json::from_str::<Molecule>(&content).map_err(|e| format!("JSON 解析失败: {}", e)),
        _ => Err(format!("不支持的文本解析格式: {}", format)),
    }
}

#[tauri::command]
fn export_format(mol: Molecule, format: String) -> Result<String, String> {
    match format.to_lowercase().as_str() {
        "smiles" => Ok(chemdraw_rs::chem::molecule_to_smiles(&mol)),
        "cdxml" => Ok(chemdraw_rs::features::molecule_to_cdxml(&mol)),
        "mol" | "molfile" => Ok(chemdraw_rs::features::export_molfile_v2000(&mol, "Molecule")),
        "json" => serde_json::to_string_pretty(&mol).map_err(|e| format!("JSON 序列化失败: {}", e)),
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
        "json" => serde_json::to_string_pretty(&target_mol).map_err(|e| format!("JSON 序列化失败: {}", e)),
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

#[derive(serde::Serialize)]
pub struct JoinAtomsResult {
    pub molecule: Molecule,
    pub joined_atom_id: Option<usize>,
    pub merged_count: usize,
}

#[tauri::command]
fn join_molecule_atoms(
    mut mol: Molecule,
    atom_ids: Option<Vec<usize>>,
    tolerance: Option<f32>,
) -> JoinAtomsResult {
    let ids = atom_ids.unwrap_or_default();
    let tol = tolerance.unwrap_or(25.0);
    let (joined_id, count) = mol.join_atoms(&ids, tol);
    JoinAtomsResult {
        molecule: mol,
        joined_atom_id: joined_id,
        merged_count: count,
    }
}

#[tauri::command]
fn scale_molecule_atoms(
    mut mol: Molecule,
    atom_ids: Option<Vec<usize>>,
    scale_factor: f32,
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
    mol.scale_atoms(&ids, ctr, scale_factor);
    mol
}

#[tauri::command]
fn center_molecule_on_page(
    mut mol: Molecule,
    atom_ids: Option<Vec<usize>>,
    page_center: Option<[f32; 2]>,
) -> Molecule {
    let ids = atom_ids.unwrap_or_default();
    let target = page_center.unwrap_or([300.0, 300.0]);
    mol.center_atoms(&ids, target);
    mol
}

#[tauri::command]
fn generate_3d_coordinates(mol: Molecule) -> Result<chemdraw_rs::features::Molecule3D, String> {
    chemdraw_rs::features::generate_3d_coordinates(&mol)
}

#[tauri::command]
fn calculate_stoichiometry(
    mol: Molecule,
    limiting_scale_mg: Option<f64>,
    isolated_mg: Option<f64>,
) -> Result<chemdraw_rs::features::StoichiometryReport, String> {
    chemdraw_rs::features::analyze_stoichiometry(&mol, limiting_scale_mg, isolated_mg)
}

#[tauri::command]
fn validate_structure_detailed(mol: Molecule) -> Vec<chemdraw_rs::features::ChemicalWarningDetail> {
    chemdraw_rs::features::validate_structure_detailed(&mol)
}

#[tauri::command]
fn compute_cad_geometry(
    mol: Molecule,
    selected_atoms: Option<Vec<usize>>,
) -> Result<chemdraw_rs::features::CadGeometryMetrics, String> {
    chemdraw_rs::features::compute_cad_geometry(&mol, selected_atoms.as_deref())
}

#[tauri::command]
fn fit_viewport_to_screen(
    mol: Molecule,
    viewport_width: f32,
    viewport_height: f32,
    padding: Option<f32>,
) -> chemdraw_rs::features::ViewportFitResult {
    chemdraw_rs::features::fit_viewport_to_screen(&mol, viewport_width, viewport_height, padding)
}

#[tauri::command]
fn calculate_cad_snapping(
    cursor_pos: [f32; 2],
    anchor_pos: Option<[f32; 2]>,
    grid_size: f32,
    bond_length: f32,
) -> chemdraw_rs::features::SnapResult {
    chemdraw_rs::features::calculate_cad_snapping(cursor_pos, anchor_pos, grid_size, bond_length)
}

#[tauri::command]
fn apply_chem_tool_action(
    mut mol: Molecule,
    tool: String,
    pos: [f32; 2],
    target_atom_id: Option<usize>,
    target_bond_id: Option<usize>,
    bond_source_atom_id: Option<usize>,
) -> Result<Molecule, String> {
    if tool.starts_with("ring_") {
        let (num_vertices, is_benzene, radius) = match tool.as_str() {
            "ring_cyclopropane" => (3, false, 28.0),
            "ring_cyclobutane" => (4, false, 32.0),
            "ring_cyclopentane" => (5, false, 38.0),
            "ring_cyclopentadiene" => (5, false, 38.0),
            "ring_cyclohexane" => (6, false, 42.0),
            "ring_benzene" => (6, true, 42.0),
            "ring_chair" => {
                let dx = 42.0 * 0.866;
                let dy = 42.0 * 0.5;
                let a0 = mol.add_atom(Element::C, [pos[0] - dx, pos[1] - dy * 0.5]);
                let a1 = mol.add_atom(Element::C, [pos[0] - dx * 0.4, pos[1] - dy * 1.5]);
                let a2 = mol.add_atom(Element::C, [pos[0] + dx * 0.6, pos[1] - dy * 1.2]);
                let a3 = mol.add_atom(Element::C, [pos[0] + dx, pos[1] + dy * 0.5]);
                let a4 = mol.add_atom(Element::C, [pos[0] + dx * 0.4, pos[1] + dy * 1.5]);
                let a5 = mol.add_atom(Element::C, [pos[0] - dx * 0.6, pos[1] + dy * 1.2]);
                mol.add_bond(a0, a1, BondType::Single);
                mol.add_bond(a1, a2, BondType::Single);
                mol.add_bond(a2, a3, BondType::Single);
                mol.add_bond(a3, a4, BondType::Single);
                mol.add_bond(a4, a5, BondType::Single);
                mol.add_bond(a5, a0, BondType::Single);
                return Ok(mol);
            }
            "ring_cycloheptane" => (7, false, 45.0),
            "ring_cyclooctane" => (8, false, 48.0),
            _ => (6, false, 42.0),
        };
        let ids = mol.add_ring(pos, num_vertices, is_benzene, radius);
        if tool == "ring_cyclopentadiene" && ids.len() == 5 {
            if let Some(b) = mol.find_bond_between(ids[0], ids[1]).map(|b| b.id) {
                if let Some(bond) = mol.get_bond_mut(b) { bond.bond_type = BondType::Double; }
            }
            if let Some(b) = mol.find_bond_between(ids[2], ids[3]).map(|b| b.id) {
                if let Some(bond) = mol.get_bond_mut(b) { bond.bond_type = BondType::Double; }
            }
        }
        return Ok(mol);
    }

    if tool.starts_with("atom_") {
        let sym = tool.trim_start_matches("atom_");
        let elem = Element::from_symbol(sym)
            .or_else(|| Element::from_symbol(&sym.to_uppercase()))
            .unwrap_or(Element::C);
        if let Some(aid) = target_atom_id {
            if let Some(atom) = mol.get_atom_mut(aid) {
                atom.element = elem;
            }
        } else {
            mol.add_atom(elem, pos);
        }
        return Ok(mol);
    }

    if tool.starts_with("bond_") {
        let bkey = tool.trim_start_matches("bond_");
        let btype = match bkey {
            "double" => BondType::Double,
            "triple" => BondType::Triple,
            "wedge" => BondType::Wedge,
            "hash" => BondType::Hash,
            _ => BondType::Single,
        };
        if let Some(bid) = target_bond_id {
            if let Some(bond) = mol.get_bond_mut(bid) {
                bond.bond_type = btype;
            }
        } else if let Some(src_id) = bond_source_atom_id {
            if let Some(dst_id) = target_atom_id {
                if src_id != dst_id {
                    mol.add_bond(src_id, dst_id, btype);
                }
            } else {
                let new_aid = mol.add_atom(Element::C, pos);
                mol.add_bond(src_id, new_aid, btype);
            }
        } else if let Some(aid) = target_atom_id {
            let offset_pos = [pos[0] + 35.0, pos[1] - 20.0];
            let new_aid = mol.add_atom(Element::C, offset_pos);
            mol.add_bond(aid, new_aid, btype);
        } else {
            let new_aid = mol.add_atom(Element::C, pos);
            let offset_pos = [pos[0] + 35.0, pos[1] - 20.0];
            let new_aid2 = mol.add_atom(Element::C, offset_pos);
            mol.add_bond(new_aid, new_aid2, btype);
        }
        return Ok(mol);
    }

    if tool == "eraser" {
        if let Some(aid) = target_atom_id {
            mol.remove_atom(aid);
        } else if let Some(bid) = target_bond_id {
            mol.remove_bond(bid);
        }
        return Ok(mol);
    }

    if let Some(aid) = target_atom_id {
        if let Some(atom) = mol.get_atom_mut(aid) {
            match tool.as_str() {
                "charge_plus" => { atom.charge = atom.charge.saturating_add(1); }
                "charge_minus" => { atom.charge = atom.charge.saturating_sub(1); }
                _ => {}
            }
        }
    }

    Ok(mol)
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
        "phenyl" | "ring_benzene" | "benzene" => chemdraw_rs::features::FunctionalGroup::Phenyl,
        "cyclopropane" | "ring_cyclopropane" => chemdraw_rs::features::FunctionalGroup::Cyclopropane,
        "cyclobutane" | "ring_cyclobutane" => chemdraw_rs::features::FunctionalGroup::Cyclobutane,
        "cyclopentane" | "ring_cyclopentane" => chemdraw_rs::features::FunctionalGroup::Cyclopentane,
        "cyclopentadiene" | "ring_cyclopentadiene" => chemdraw_rs::features::FunctionalGroup::Cyclopentadiene,
        "cyclohexane" | "ring_cyclohexane" => chemdraw_rs::features::FunctionalGroup::Cyclohexane,
        "chair" | "ring_chair" => chemdraw_rs::features::FunctionalGroup::Chair,
        "cycloheptane" | "ring_cycloheptane" => chemdraw_rs::features::FunctionalGroup::Cycloheptane,
        "cyclooctane" | "ring_cyclooctane" => chemdraw_rs::features::FunctionalGroup::Cyclooctane,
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

            let other_toolbars_sub = SubmenuBuilder::new(handle, "常用化学图元工具箱 (Chemical Graphic Toolbars)")
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_arrows", "反应与机理箭头 (Arrows)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_brackets", "括号与聚合物标记 (Brackets)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_chains", "碳链与侧链生成工具 (Chains)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_chemical_symbols", "化学符号与孤对电子 (Chemical Symbols)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_colors", "标准化学调色板 (Colors)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_curves", "自由曲线与样条 (Curves)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_dotted_bonds", "虚线与配位键 (Dotted/Dashed Bonds)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_drawing_elements", "图形绘图基元 (Drawing Elements)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_fragments", "常用化学基团 (Fragments)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_multiple_bonds", "多重重键工具 (Multiple Bonds)").checked(false).build(handle)?)
                .item(&CheckMenuItemBuilder::with_id("toggle_toolbar_pen_tools", "贝塞尔钢笔 (Pen Tools)").checked(false).build(handle)?)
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

            let view_sub = SubmenuBuilder::new(handle, "View")
                .item(&appearance_sub)
                .item(&toolbars_sub)
                .item(&windows_sub)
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
                .text("toggle_crosshair", "十字准星 (Crosshair)")
                .text("toggle_ruler", "CAD 标尺 (Ruler)")
                .text("toggle_warnings", "化学价态检查与警告 (Chemical Warnings)")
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

            let cleanup_sub = SubmenuBuilder::new(handle, "结构美化与整理 (Clean Up)")
                .text("clean_up", "✨ 结构力导向 2D 美化 (Clean Up 2D, ⌘K)")
                .text("clean_up_reaction", "反应路线基准线规范化 (Clean Up Reaction)")
                .text("clean_up_biopolymer", "生物大分子折叠美化 (Clean Up Biopolymer)")
                .build()?;

            let convert_sub = SubmenuBuilder::new(handle, "命名与智能转换 (Convert & Labels)")
                .text("name_to_struct", "🔤 化学品名称转结构 (Name to Structure, ⇧⌘N)...")
                .text("struct_to_name", "🧬 结构生成 IUPAC 名称 (Structure to Name, ⌥⌘N)")
                .separator()
                .text("expand_label", "展开官能团缩写 (Expand Label)")
                .text("contract_label", "收缩为缩写基团 (Contract Label)")
                .build()?;

            let reaction_sub = SubmenuBuilder::new(handle, "反应路线与映射 (Reaction Tools)")
                .text("map_reaction_atoms", "反应原子示踪映射 (Map Reaction Atoms)")
                .text("clear_reaction_map", "清除原子示踪映射 (Clear Reaction Map)")
                .separator()
                .text("autonumber_reaction", "反应路线组分自动编号 (Autonumber)")
                .text("clear_reaction_numbers", "清除反应路线编号 (Clear Numbers)")
                .separator()
                .text("toggle_toolbar_stoichiometry_window", "📊 打开化学计量分析窗口 (Analyze Stoichiometry)...")
                .build()?;

            let validation_sub = SubmenuBuilder::new(handle, "校验与高级显示 (Validation & Display)")
                .text("check_structure", "🔍 化学校验与价态检查 (Check Structure, ⇧⌘K)")
                .separator()
                .text("toggle_aromatic", "切换芳香环显示 (Toggle Aromatic Display)")
                .text("toggle_hydrogens", "切换显式氢显示 (Toggle Hydrogen Display)")
                .text("enhanced_stereochemistry", "高级手性立体化学描述 (Enhanced Stereochemistry)")
                .build()?;

            let spectroscopy_sub = SubmenuBuilder::new(handle, "核心波谱预测 (Spectroscopy)")
                .text("predict_1h_nmr", "📈 预测 ¹H-NMR 核磁共振氢谱")
                .text("predict_13c_nmr", "📈 预测 ¹³C-NMR 核磁共振碳谱")
                .build()?;

            let dictionary_sub = SubmenuBuilder::new(handle, "自定义字典与缩写 (Dictionary)")
                .text("add_to_dictionary", "添加当前结构至字典 (Add Structure to Dictionary)...")
                .text("define_nickname", "定义片段新缩写 (Define Nickname)...")
                .build()?;

            let struct_sub = SubmenuBuilder::new(handle, "Structure")
                .item(&cleanup_sub)
                .item(&convert_sub)
                .item(&reaction_sub)
                .item(&validation_sub)
                .item(&spectroscopy_sub)
                .separator()
                .item(&dictionary_sub)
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
            scale_molecule_atoms,
            join_molecule_atoms,
            center_molecule_on_page,
            stamp_functional_group,
            apply_chem_tool_action,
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
            convert_format_to_xcdx,
            convert_xcdx_to_format,
            unpack_plugin_zip,
            import_plugin_zip_dialog,
            generate_sample_peptide_plugin_zip,
            generate_3d_coordinates,
            calculate_stoichiometry,
            validate_structure_detailed,
            compute_cad_geometry,
            fit_viewport_to_screen,
            calculate_cad_snapping,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
