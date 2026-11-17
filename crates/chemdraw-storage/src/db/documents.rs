use super::Database;
use rusqlite::params;
use serde::{Deserialize, Serialize};

/// Metadata entry for indexed documents
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DocumentIndexRecord {
    pub id: String,
    pub file_path: String,
    pub file_name: String,
    pub file_format: String,
    pub file_hash: String,
    pub formula: Option<String>,
    pub molecular_weight: Option<f64>,
    pub smiles: Option<String>,
    pub inchikey: Option<String>,
    pub atom_count: usize,
    pub bond_count: usize,
    pub thumbnail_png: Option<Vec<u8>>,
    pub updated_at: u64,
}

impl Database {
    /// Upsert a document record into the fast index
    pub fn upsert_document(&self, doc: &DocumentIndexRecord) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        conn.execute(
            r#"
            INSERT INTO document_index (
                id, file_path, file_name, file_format, file_hash,
                formula, molecular_weight, smiles, inchikey,
                atom_count, bond_count, thumbnail_png, updated_at
            ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)
            ON CONFLICT(file_path) DO UPDATE SET
                file_name = excluded.file_name,
                file_format = excluded.file_format,
                file_hash = excluded.file_hash,
                formula = excluded.formula,
                molecular_weight = excluded.molecular_weight,
                smiles = excluded.smiles,
                inchikey = excluded.inchikey,
                atom_count = excluded.atom_count,
                bond_count = excluded.bond_count,
                thumbnail_png = excluded.thumbnail_png,
                updated_at = excluded.updated_at;
            "#,
            params![
                doc.id,
                doc.file_path,
                doc.file_name,
                doc.file_format,
                doc.file_hash,
                doc.formula,
                doc.molecular_weight,
                doc.smiles,
                doc.inchikey,
                doc.atom_count as i64,
                doc.bond_count as i64,
                doc.thumbnail_png,
                doc.updated_at as i64,
            ],
        ).map_err(|e| format!("Failed to upsert document: {}", e))?;

        Ok(())
    }

    /// Retrieve document metadata by its absolute or relative path
    pub fn get_document_by_path(&self, file_path: &str) -> Result<Option<DocumentIndexRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        let mut stmt = conn.prepare(
            r#"
            SELECT id, file_path, file_name, file_format, file_hash,
                   formula, molecular_weight, smiles, inchikey,
                   atom_count, bond_count, thumbnail_png, updated_at
            FROM document_index
            WHERE file_path = ?1
            LIMIT 1;
            "#
        ).map_err(|e| e.to_string())?;

        let mut rows = stmt.query(params![file_path]).map_err(|e| e.to_string())?;
        if let Some(row) = rows.next().map_err(|e| e.to_string())? {
            Ok(Some(DocumentIndexRecord {
                id: row.get(0).map_err(|e| e.to_string())?,
                file_path: row.get(1).map_err(|e| e.to_string())?,
                file_name: row.get(2).map_err(|e| e.to_string())?,
                file_format: row.get(3).map_err(|e| e.to_string())?,
                file_hash: row.get(4).map_err(|e| e.to_string())?,
                formula: row.get(5).map_err(|e| e.to_string())?,
                molecular_weight: row.get(6).map_err(|e| e.to_string())?,
                smiles: row.get(7).map_err(|e| e.to_string())?,
                inchikey: row.get(8).map_err(|e| e.to_string())?,
                atom_count: row.get::<_, i64>(9).map_err(|e| e.to_string())? as usize,
                bond_count: row.get::<_, i64>(10).map_err(|e| e.to_string())? as usize,
                thumbnail_png: row.get(11).map_err(|e| e.to_string())?,
                updated_at: row.get::<_, i64>(12).map_err(|e| e.to_string())? as u64,
            }))
        } else {
            Ok(None)
        }
    }

    /// Search document index by formula, name, or chemical SMILES fragment
    pub fn search_documents(
        &self,
        query: &str,
        min_mw: Option<f64>,
        max_mw: Option<f64>,
        limit: usize,
    ) -> Result<Vec<DocumentIndexRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let pattern = format!("%{}%", query.trim());

        let mut sql = String::from(
            r#"
            SELECT id, file_path, file_name, file_format, file_hash,
                   formula, molecular_weight, smiles, inchikey,
                   atom_count, bond_count, thumbnail_png, updated_at
            FROM document_index
            WHERE (file_name LIKE ?1 OR formula LIKE ?1 OR smiles LIKE ?1)
            "#
        );

        if min_mw.is_some() {
            sql.push_str(" AND molecular_weight >= ?2");
        }
        if max_mw.is_some() {
            sql.push_str(" AND molecular_weight <= ?3");
        }
        sql.push_str(" ORDER BY updated_at DESC LIMIT ?4;");

        let mut stmt = conn.prepare(&sql).map_err(|e| e.to_string())?;
        let rows = stmt.query_map(
            params![
                pattern,
                min_mw.unwrap_or(0.0),
                max_mw.unwrap_or(100_000.0),
                limit as i64
            ],
            |row| {
                Ok(DocumentIndexRecord {
                    id: row.get(0)?,
                    file_path: row.get(1)?,
                    file_name: row.get(2)?,
                    file_format: row.get(3)?,
                    file_hash: row.get(4)?,
                    formula: row.get(5)?,
                    molecular_weight: row.get(6)?,
                    smiles: row.get(7)?,
                    inchikey: row.get(8)?,
                    atom_count: row.get::<_, i64>(9)? as usize,
                    bond_count: row.get::<_, i64>(10)? as usize,
                    thumbnail_png: row.get(11)?,
                    updated_at: row.get::<_, i64>(12)? as u64,
                })
            }
        ).map_err(|e| e.to_string())?;

        let mut results = Vec::new();
        for r in rows {
            results.push(r.map_err(|e| e.to_string())?);
        }
        Ok(results)
    }

    /// Retrieve the most recently modified or opened documents
    pub fn list_recent_documents(&self, limit: usize) -> Result<Vec<DocumentIndexRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        let mut stmt = conn.prepare(
            r#"
            SELECT id, file_path, file_name, file_format, file_hash,
                   formula, molecular_weight, smiles, inchikey,
                   atom_count, bond_count, thumbnail_png, updated_at
            FROM document_index
            ORDER BY updated_at DESC
            LIMIT ?1;
            "#
        ).map_err(|e| e.to_string())?;

        let rows = stmt.query_map(params![limit as i64], |row| {
            Ok(DocumentIndexRecord {
                id: row.get(0)?,
                file_path: row.get(1)?,
                file_name: row.get(2)?,
                file_format: row.get(3)?,
                file_hash: row.get(4)?,
                formula: row.get(5)?,
                molecular_weight: row.get(6)?,
                smiles: row.get(7)?,
                inchikey: row.get(8)?,
                atom_count: row.get::<_, i64>(9)? as usize,
                bond_count: row.get::<_, i64>(10)? as usize,
                thumbnail_png: row.get(11)?,
                updated_at: row.get::<_, i64>(12)? as u64,
            })
        }).map_err(|e| e.to_string())?;

        let mut results = Vec::new();
        for r in rows {
            results.push(r.map_err(|e| e.to_string())?);
        }
        Ok(results)
    }

    /// Delete document metadata by path
    pub fn delete_document(&self, file_path: &str) -> Result<bool, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let affected = conn.execute("DELETE FROM document_index WHERE file_path = ?1", params![file_path])
            .map_err(|e| e.to_string())?;
        Ok(affected > 0)
    }

    /// Clear all recent document records
    pub fn clear_all_documents(&self) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        conn.execute("DELETE FROM document_index", [])
            .map_err(|e| e.to_string())?;
        Ok(())
    }
}
