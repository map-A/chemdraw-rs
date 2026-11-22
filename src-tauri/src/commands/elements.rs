#[tauri::command]
pub fn elements_list_all() -> Result<Vec<chemdraw_storage::db::ElementRecord>, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.list_elements()
}

#[tauri::command]
pub fn elements_list_favorites() -> Result<Vec<chemdraw_storage::db::ElementRecord>, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.list_favorite_elements()
}

#[tauri::command]
pub fn elements_toggle_favorite(atomic_number: u32) -> Result<bool, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.toggle_element_favorite(atomic_number)
}

#[tauri::command]
pub fn nickname_list_all() -> Result<Vec<chemdraw_storage::db::NicknameRecord>, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.list_nicknames()
}

#[tauri::command]
pub fn nickname_query_page(
    search: Option<String>,
    category: Option<String>,
    page: usize,
    page_size: usize,
) -> Result<chemdraw_storage::db::NicknamePageResult, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.query_nicknames_page(search.as_deref(), category.as_deref(), page, page_size)
}

#[tauri::command]
pub fn nickname_list_categories() -> Result<Vec<String>, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.list_nickname_categories()
}

#[tauri::command]
pub fn nickname_save(record: chemdraw_storage::db::NicknameRecord) -> Result<(), String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.save_nickname(&record)
}

#[tauri::command]
pub fn nickname_delete(id: String) -> Result<bool, String> {
    let db = chemdraw_storage::db::Database::open_default()?;
    db.delete_nickname(&id)
}

#[tauri::command]
pub fn nickname_get_preview(id: String) -> Result<String, String> {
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
