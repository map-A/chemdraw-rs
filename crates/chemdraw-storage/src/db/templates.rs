use super::Database;
use rusqlite::{OptionalExtension, params};
use serde::{Deserialize, Serialize};

/// User custom reusable chemical template
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CustomTemplateRecord {
    pub id: String,
    pub category: String,
    pub name: String,
    pub molecule_json: String,
    #[serde(default)]
    pub xcdx_fragment_json: Option<String>,
    pub shortcut_key: Option<String>,
    pub usage_count: u32,
    pub created_at: u64,
}

impl Database {
    /// Save a user custom chemical template
    pub fn save_custom_template(&self, tpl: &CustomTemplateRecord) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        conn.execute(
            r#"
            INSERT INTO custom_templates (
                id, category, name, molecule_json, xcdx_fragment_json, shortcut_key, usage_count, created_at
            ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8)
            ON CONFLICT(id) DO UPDATE SET
                category = excluded.category,
                name = excluded.name,
                molecule_json = excluded.molecule_json,
                xcdx_fragment_json = excluded.xcdx_fragment_json,
                shortcut_key = excluded.shortcut_key,
                usage_count = excluded.usage_count;
            "#,
            params![
                tpl.id,
                tpl.category,
                tpl.name,
                tpl.molecule_json,
                tpl.xcdx_fragment_json,
                tpl.shortcut_key,
                tpl.usage_count as i64,
                tpl.created_at as i64,
            ],
        )
        .map_err(|e| format!("Failed to save custom template: {}", e))?;

        Ok(())
    }

    /// List custom templates filtered by category
    pub fn list_custom_templates(
        &self,
        category: Option<&str>,
    ) -> Result<Vec<CustomTemplateRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        let (sql, params_vec): (String, Vec<Box<dyn rusqlite::ToSql>>) = match category {
            Some(cat) => (
                "SELECT id, category, name, molecule_json, xcdx_fragment_json, shortcut_key, usage_count, created_at \
                 FROM custom_templates WHERE category = ?1 ORDER BY usage_count DESC, created_at DESC;"
                    .to_string(),
                vec![Box::new(cat.to_string())],
            ),
            None => (
                "SELECT id, category, name, molecule_json, xcdx_fragment_json, shortcut_key, usage_count, created_at \
                 FROM custom_templates ORDER BY category ASC, usage_count DESC;"
                    .to_string(),
                vec![],
            ),
        };

        let mut stmt = conn.prepare(&sql).map_err(|e| e.to_string())?;
        let rusqlite_params = rusqlite::params_from_iter(params_vec.iter().map(|p| p.as_ref()));
        let rows = stmt
            .query_map(rusqlite_params, |row| {
                Ok(CustomTemplateRecord {
                    id: row.get(0)?,
                    category: row.get(1)?,
                    name: row.get(2)?,
                    molecule_json: row.get(3)?,
                    xcdx_fragment_json: row.get(4)?,
                    shortcut_key: row.get(5)?,
                    usage_count: row.get::<_, i64>(6)? as u32,
                    created_at: row.get::<_, i64>(7)? as u64,
                })
            })
            .map_err(|e| e.to_string())?;

        let mut templates = Vec::new();
        for r in rows {
            templates.push(r.map_err(|e| e.to_string())?);
        }
        Ok(templates)
    }

    /// Delete a custom template by ID
    pub fn delete_custom_template(&self, id: &str) -> Result<bool, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let affected = conn
            .execute("DELETE FROM custom_templates WHERE id = ?1", params![id])
            .map_err(|e| e.to_string())?;
        Ok(affected > 0)
    }

    /// Retrieve cached analysis property results by InChIKey
    pub fn get_analysis_cache(
        &self,
        inchikey: &str,
    ) -> Result<Option<(String, Option<String>, Option<String>)>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare("SELECT report_json, nmr_1h_json, nmr_13c_json FROM analysis_cache WHERE inchikey = ?1")
            .map_err(|e| e.to_string())?;

        let res = stmt
            .query_row(params![inchikey], |row| {
                Ok((row.get(0)?, row.get(1)?, row.get(2)?))
            })
            .optional()
            .map_err(|e| e.to_string())?;

        Ok(res)
    }

    /// Save analysis cache
    pub fn set_analysis_cache(
        &self,
        inchikey: &str,
        report_json: &str,
        nmr_1h_json: Option<&str>,
        nmr_13c_json: Option<&str>,
    ) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let now = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);

        conn.execute(
            r#"
            INSERT INTO analysis_cache (inchikey, report_json, nmr_1h_json, nmr_13c_json, updated_at)
            VALUES (?1, ?2, ?3, ?4, ?5)
            ON CONFLICT(inchikey) DO UPDATE SET
                report_json = excluded.report_json,
                nmr_1h_json = excluded.nmr_1h_json,
                nmr_13c_json = excluded.nmr_13c_json,
                updated_at = excluded.updated_at;
            "#,
            params![inchikey, report_json, nmr_1h_json, nmr_13c_json, now as i64],
        )
        .map_err(|e| e.to_string())?;

        Ok(())
    }
}
