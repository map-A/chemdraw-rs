use chemdraw_rs::chem::{BondType, Molecule};
use chemdraw_rs::storage::{
    CustomTemplateRecord, Database, DocumentIndexRecord, LanceVectorStore, SessionDraftRecord,
    VectorHit, VectorMetadata, VectorStore,
};
use std::sync::{Arc, Mutex};

static DB_INSTANCE: Mutex<Option<Arc<Database>>> = Mutex::new(None);
static LANCE_INSTANCE: tokio::sync::Mutex<Option<Arc<LanceVectorStore>>> =
    tokio::sync::Mutex::const_new(None);

pub fn get_db() -> Result<Arc<Database>, String> {
    let mut lock = DB_INSTANCE.lock().map_err(|e| e.to_string())?;
    if let Some(ref db) = *lock {
        return Ok(db.clone());
    }
    let db = Database::open_default().map_err(|e| format!("初始化 SQLite 数据库失败: {}", e))?;
    let arc = Arc::new(db);
    *lock = Some(arc.clone());
    Ok(arc)
}

pub async fn get_lance() -> Result<Arc<LanceVectorStore>, String> {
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

pub fn compute_chemical_embedding(mol: &Molecule) -> Vec<f32> {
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
            BondType::Double
            | BondType::DoubleEither
            | BondType::BoldDouble
            | BondType::DashedDouble
            | BondType::DoubleDashed
            | BondType::DoubleOrAromatic => 2,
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
            BondType::Any => 13,
            BondType::SingleOrDouble => 14,
            BondType::SingleOrAromatic => 15,
            BondType::Dotted => 16,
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

pub fn index_file_in_db(path: &str, name: &str, format: &str, mol: &Molecule) {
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
pub fn db_search_documents(
    query: String,
    min_mw: Option<f64>,
    max_mw: Option<f64>,
    limit: Option<usize>,
) -> Result<Vec<DocumentIndexRecord>, String> {
    let db = get_db()?;
    db.search_documents(&query, min_mw, max_mw, limit.unwrap_or(50))
}

#[tauri::command]
pub fn db_list_recent_documents(limit: Option<usize>) -> Result<Vec<DocumentIndexRecord>, String> {
    let db = get_db()?;
    db.list_recent_documents(limit.unwrap_or(20))
}

#[tauri::command]
pub fn db_delete_document(file_path: String) -> Result<bool, String> {
    let db = get_db()?;
    db.delete_document(&file_path)
}

#[tauri::command]
pub fn db_clear_recent_documents() -> Result<(), String> {
    let db = get_db()?;
    db.clear_all_documents()
}

#[tauri::command]
pub fn db_save_session_draft(draft: SessionDraftRecord) -> Result<(), String> {
    let db = get_db()?;
    db.save_session_draft(&draft)
}

#[tauri::command]
pub fn db_list_session_drafts() -> Result<Vec<SessionDraftRecord>, String> {
    let db = get_db()?;
    db.list_session_drafts()
}

#[tauri::command]
pub fn db_remove_session_draft(doc_id: String) -> Result<bool, String> {
    let db = get_db()?;
    db.remove_session_draft(&doc_id)
}

#[tauri::command]
pub fn db_save_custom_template(template: CustomTemplateRecord) -> Result<(), String> {
    let db = get_db()?;
    db.save_custom_template(&template)
}

#[tauri::command]
pub fn db_list_custom_templates(category: Option<String>) -> Result<Vec<CustomTemplateRecord>, String> {
    let db = get_db()?;
    db.list_custom_templates(category.as_deref())
}

#[tauri::command]
pub fn db_delete_custom_template(id: String) -> Result<bool, String> {
    let db = get_db()?;
    db.delete_custom_template(&id)
}

#[tauri::command]
pub async fn vector_upsert_molecule(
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
pub async fn vector_search_similar(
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
pub async fn vector_delete(id: String) -> Result<(), String> {
    let lance = get_lance().await?;
    lance.delete(&id).await
}

#[tauri::command]
pub fn compute_molecule_embedding(mol: Molecule) -> Vec<f32> {
    compute_chemical_embedding(&mol)
}
