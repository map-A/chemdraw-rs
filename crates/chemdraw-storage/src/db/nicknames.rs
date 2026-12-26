use super::Database;
use rusqlite::{OptionalExtension, params};
use serde::{Deserialize, Serialize};

/// Chemical Nickname / Abbreviation Record
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NicknameRecord {
    pub id: String,
    pub name: String,
    pub category: String,
    pub formula: Option<String>,
    pub smiles: Option<String>,
    pub cdxml: Option<String>,
    #[serde(default)]
    pub xcdx_fragment_json: Option<String>,
    pub attachment_atom_id: Option<i64>,
    pub is_builtin: bool,
    pub updated_at: u64,
}

/// Paginated Nickname Result
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct NicknamePageResult {
    pub items: Vec<NicknameRecord>,
    pub total: usize,
    pub page: usize,
    pub page_size: usize,
    pub total_pages: usize,
}

impl Database {
    /// Seed built-in ChemDraw nicknames from embedded resources if table is empty
    pub fn seed_builtin_nicknames_if_needed(&self) -> Result<usize, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let count: i64 = conn
            .query_row("SELECT count(*) FROM nicknames_dictionary", [], |r| {
                r.get(0)
            })
            .unwrap_or(0);

        if count > 0 {
            return Ok(count as usize);
        }

        const BUILTIN_NICKNAMES_RAW: &str = include_str!("../../resources/builtin_nicknames.json");
        #[derive(Deserialize)]
        struct RawNickname {
            name: String,
            category: String,
            cdxml: String,
        }

        let raw_items: Vec<RawNickname> = serde_json::from_str(BUILTIN_NICKNAMES_RAW)
            .map_err(|e| format!("Failed to parse builtin_nicknames.json: {}", e))?;

        let now = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);

        let tx = conn.unchecked_transaction().map_err(|e| e.to_string())?;
        {
            let mut stmt = tx
                .prepare(
                    r#"
                    INSERT OR IGNORE INTO nicknames_dictionary
                    (id, name, category, formula, smiles, cdxml, attachment_atom_id, is_builtin, updated_at)
                    VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, 1, ?8)
                    "#,
                )
                .map_err(|e| e.to_string())?;

            for item in &raw_items {
                let id = format!("builtin_{}", item.name);
                stmt.execute(params![
                    id,
                    item.name,
                    item.category,
                    Option::<String>::None,
                    Option::<String>::None,
                    item.cdxml,
                    Option::<i64>::None,
                    now as i64,
                ])
                .map_err(|e| e.to_string())?;
            }
        }
        tx.commit().map_err(|e| e.to_string())?;

        Ok(raw_items.len())
    }

    /// List all nicknames ordered by name
    pub fn list_nicknames(&self) -> Result<Vec<NicknameRecord>, String> {
        let _ = self.seed_builtin_nicknames_if_needed();
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare(
                r#"
                SELECT id, name, category, formula, smiles, cdxml, xcdx_fragment_json, attachment_atom_id, is_builtin, updated_at
                FROM nicknames_dictionary
                ORDER BY is_builtin DESC, name ASC;
                "#,
            )
            .map_err(|e| e.to_string())?;

        let rows = stmt
            .query_map([], |row| {
                Ok(NicknameRecord {
                    id: row.get(0)?,
                    name: row.get(1)?,
                    category: row.get(2)?,
                    formula: row.get(3)?,
                    smiles: row.get(4)?,
                    cdxml: row.get(5)?,
                    xcdx_fragment_json: row.get(6)?,
                    attachment_atom_id: row.get(7)?,
                    is_builtin: row.get::<_, i32>(8)? != 0,
                    updated_at: row.get::<_, i64>(9)? as u64,
                })
            })
            .map_err(|e| e.to_string())?;

        let mut list = Vec::new();
        for r in rows {
            list.push(r.map_err(|e| e.to_string())?);
        }
        Ok(list)
    }

    /// High performance server-side paginated & filtered nicknames query
    pub fn query_nicknames_page(
        &self,
        search: Option<&str>,
        category: Option<&str>,
        page: usize,
        page_size: usize,
    ) -> Result<NicknamePageResult, String> {
        let _ = self.seed_builtin_nicknames_if_needed();
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        let page = page.max(1);
        let page_size = page_size.clamp(1, 100);
        let offset = (page - 1) * page_size;

        let mut conditions = Vec::new();
        let mut param_values: Vec<Box<dyn rusqlite::ToSql>> = Vec::new();

        if let Some(s) = search.map(|x| x.trim()).filter(|x| !x.is_empty()) {
            let pat = format!("%{}%", s);
            conditions.push("(name LIKE ? OR category LIKE ? OR formula LIKE ? OR smiles LIKE ?)");
            param_values.push(Box::new(pat.clone()));
            param_values.push(Box::new(pat.clone()));
            param_values.push(Box::new(pat.clone()));
            param_values.push(Box::new(pat));
        }

        if let Some(cat) = category.map(|x| x.trim()).filter(|x| !x.is_empty()) {
            conditions.push("category = ?");
            param_values.push(Box::new(cat.to_string()));
        }

        let where_clause = if conditions.is_empty() {
            String::new()
        } else {
            format!("WHERE {}", conditions.join(" AND "))
        };

        let count_sql = format!("SELECT COUNT(*) FROM nicknames_dictionary {}", where_clause);
        let mut count_stmt = conn.prepare(&count_sql).map_err(|e| e.to_string())?;
        let rusqlite_params = rusqlite::params_from_iter(param_values.iter().map(|p| p.as_ref()));
        let total: usize = count_stmt
            .query_row(rusqlite_params, |r| r.get::<_, i64>(0))
            .map_err(|e| e.to_string())? as usize;

        let total_pages = if total == 0 {
            1
        } else {
            (total + page_size - 1) / page_size
        };

        let query_sql = format!(
            r#"
            SELECT id, name, category, formula, smiles, cdxml, xcdx_fragment_json, attachment_atom_id, is_builtin, updated_at
            FROM nicknames_dictionary
            {}
            ORDER BY is_builtin DESC, name ASC
            LIMIT ? OFFSET ?;
            "#,
            where_clause
        );

        let mut query_params = param_values;
        query_params.push(Box::new(page_size as i64));
        query_params.push(Box::new(offset as i64));

        let mut stmt = conn.prepare(&query_sql).map_err(|e| e.to_string())?;
        let rusqlite_query_params =
            rusqlite::params_from_iter(query_params.iter().map(|p| p.as_ref()));
        let rows = stmt
            .query_map(rusqlite_query_params, |row| {
                Ok(NicknameRecord {
                    id: row.get(0)?,
                    name: row.get(1)?,
                    category: row.get(2)?,
                    formula: row.get(3)?,
                    smiles: row.get(4)?,
                    cdxml: row.get(5)?,
                    xcdx_fragment_json: row.get(6)?,
                    attachment_atom_id: row.get(7)?,
                    is_builtin: row.get::<_, i32>(8)? != 0,
                    updated_at: row.get::<_, i64>(9)? as u64,
                })
            })
            .map_err(|e| e.to_string())?;

        let mut items = Vec::new();
        for r in rows {
            items.push(r.map_err(|e| e.to_string())?);
        }

        Ok(NicknamePageResult {
            items,
            total,
            page,
            page_size,
            total_pages,
        })
    }

    /// Retrieve all distinct categories in the nicknames dictionary
    pub fn list_nickname_categories(&self) -> Result<Vec<String>, String> {
        let _ = self.seed_builtin_nicknames_if_needed();
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare("SELECT DISTINCT category FROM nicknames_dictionary WHERE category IS NOT NULL AND category != '' ORDER BY category ASC")
            .map_err(|e| e.to_string())?;
        let rows = stmt
            .query_map([], |row| row.get::<_, String>(0))
            .map_err(|e| e.to_string())?;

        let mut cats = Vec::new();
        for r in rows {
            cats.push(r.map_err(|e| e.to_string())?);
        }
        Ok(cats)
    }

    /// Fetch CDXML for a specific nickname by ID or name
    pub fn get_nickname_cdxml(&self, id_or_name: &str) -> Result<Option<String>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare("SELECT cdxml FROM nicknames_dictionary WHERE id = ?1 OR name = ?1 LIMIT 1")
            .map_err(|e| e.to_string())?;
        let res = stmt
            .query_row(params![id_or_name], |row| row.get(0))
            .optional()
            .map_err(|e| e.to_string())?;
        Ok(res)
    }

    /// Fetch CDXML and SMILES structure sources for preview rendering
    pub fn get_nickname_structure_source(
        &self,
        id_or_name: &str,
    ) -> Result<Option<(Option<String>, Option<String>)>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare(
                "SELECT cdxml, smiles FROM nicknames_dictionary WHERE id = ?1 OR name = ?1 LIMIT 1",
            )
            .map_err(|e| e.to_string())?;
        let res = stmt
            .query_row(params![id_or_name], |row| Ok((row.get(0)?, row.get(1)?)))
            .optional()
            .map_err(|e| e.to_string())?;
        Ok(res)
    }

    /// Save or update a user custom nickname
    pub fn save_nickname(&self, item: &NicknameRecord) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let now = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);

        conn.execute(
            r#"
            INSERT INTO nicknames_dictionary
            (id, name, category, formula, smiles, cdxml, xcdx_fragment_json, attachment_atom_id, is_builtin, updated_at)
            VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)
            ON CONFLICT(id) DO UPDATE SET
                name = excluded.name,
                category = excluded.category,
                formula = excluded.formula,
                smiles = excluded.smiles,
                cdxml = excluded.cdxml,
                xcdx_fragment_json = excluded.xcdx_fragment_json,
                attachment_atom_id = excluded.attachment_atom_id,
                updated_at = excluded.updated_at;
            "#,
            params![
                item.id,
                item.name,
                item.category,
                item.formula,
                item.smiles,
                item.cdxml,
                item.xcdx_fragment_json,
                item.attachment_atom_id,
                if item.is_builtin { 1 } else { 0 },
                now as i64,
            ],
        )
        .map_err(|e| format!("Failed to save nickname {}: {}", item.name, e))?;

        Ok(())
    }

    /// Delete a custom nickname (builtins cannot be deleted)
    pub fn delete_nickname(&self, id: &str) -> Result<bool, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let affected = conn
            .execute(
                "DELETE FROM nicknames_dictionary WHERE id = ?1 AND is_builtin = 0",
                params![id],
            )
            .map_err(|e| e.to_string())?;

        Ok(affected > 0)
    }
}
