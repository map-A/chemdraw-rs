//! SQLite Embedded Relational and Metadata Store
//!
//! Provides transactional ACID persistence for:
//! - Document indexing (fast search by formula, MW, InChIKey, SMILES, without reading whole files)
//! - Editor session state & crash recovery drafts (WAL snapshots)
//! - User custom templates and chemical fragment snippets
//! - High-cost analytical calculation caches (NMR spectra, exact mass, elemental analysis)

use serde::{Deserialize, Serialize};
use std::path::{Path, PathBuf};
use std::sync::Mutex;
use rusqlite::{params, Connection, OptionalExtension};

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

/// Unsaved draft / editor session for crash recovery
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct SessionDraftRecord {
    pub doc_id: String,
    pub tab_index: i32,
    pub file_path: Option<String>,
    pub is_dirty: bool,
    pub wal_log_bytes: Option<Vec<u8>>,
    pub snapshot_xcdx: Option<Vec<u8>>,
    pub last_active_at: u64,
}

/// User custom reusable chemical template
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct CustomTemplateRecord {
    pub id: String,
    pub category: String,
    pub name: String,
    pub molecule_json: String,
    pub shortcut_key: Option<String>,
    pub usage_count: u32,
    pub created_at: u64,
}

/// Thread-safe SQLite database manager
pub struct Database {
    conn: Mutex<Connection>,
    db_path: PathBuf,
}

impl Database {
    /// Open SQLite database at given path, initializing schema
    pub fn open(path: impl AsRef<Path>) -> Result<Self, String> {
        let p = path.as_ref();
        if let Some(parent) = p.parent() {
            let _ = std::fs::create_dir_all(parent);
        }

        let conn = Connection::open(p).map_err(|e| format!("Failed to open SQLite database: {}", e))?;

        // Enable WAL mode for high concurrent throughput & crash-safe writes
        conn.execute_batch(
            "PRAGMA journal_mode = WAL;
             PRAGMA synchronous = NORMAL;
             PRAGMA foreign_keys = ON;
             PRAGMA busy_timeout = 5000;"
        ).map_err(|e| format!("Failed to set SQLite PRAGMAs: {}", e))?;

        let db = Self {
            conn: Mutex::new(conn),
            db_path: p.to_path_buf(),
        };

        db.init_schema()?;
        Ok(db)
    }

    /// Open in default user location (~/.chemdraw/chemdraw.db)
    pub fn open_default() -> Result<Self, String> {
        let home = std::env::var("HOME")
            .or_else(|_| std::env::var("USERPROFILE"))
            .unwrap_or_else(|_| ".".to_string());
        let db_dir = PathBuf::from(home).join(".chemdraw");
        let db_file = db_dir.join("chemdraw.db");
        Self::open(db_file)
    }

    /// Open an in-memory database (ideal for tests)
    pub fn open_in_memory() -> Result<Self, String> {
        let conn = Connection::open_in_memory().map_err(|e| e.to_string())?;
        let db = Self {
            conn: Mutex::new(conn),
            db_path: PathBuf::from(":memory:"),
        };
        db.init_schema()?;
        Ok(db)
    }

    /// Initialize SQL tables if not exists
    fn init_schema(&self) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        conn.execute_batch(
            r#"
            -- 1. Document Index Table
            CREATE TABLE IF NOT EXISTS document_index (
                id TEXT PRIMARY KEY,
                file_path TEXT UNIQUE NOT NULL,
                file_name TEXT NOT NULL,
                file_format TEXT NOT NULL,
                file_hash TEXT NOT NULL,
                formula TEXT,
                molecular_weight REAL,
                smiles TEXT,
                inchikey TEXT,
                atom_count INTEGER NOT NULL DEFAULT 0,
                bond_count INTEGER NOT NULL DEFAULT 0,
                thumbnail_png BLOB,
                updated_at INTEGER NOT NULL
            );

            CREATE INDEX IF NOT EXISTS idx_doc_formula ON document_index(formula);
            CREATE INDEX IF NOT EXISTS idx_doc_mw ON document_index(molecular_weight);
            CREATE INDEX IF NOT EXISTS idx_doc_inchikey ON document_index(inchikey);
            CREATE INDEX IF NOT EXISTS idx_doc_updated ON document_index(updated_at DESC);

            -- 2. Editor Sessions & Crash Recovery Drafts
            CREATE TABLE IF NOT EXISTS editor_sessions (
                doc_id TEXT PRIMARY KEY,
                tab_index INTEGER NOT NULL DEFAULT 0,
                file_path TEXT,
                is_dirty INTEGER NOT NULL DEFAULT 0,
                wal_log_bytes BLOB,
                snapshot_xcdx BLOB,
                last_active_at INTEGER NOT NULL
            );

            -- 3. Custom User Chemical Templates & Fragments
            CREATE TABLE IF NOT EXISTS custom_templates (
                id TEXT PRIMARY KEY,
                category TEXT NOT NULL,
                name TEXT NOT NULL,
                molecule_json TEXT NOT NULL,
                shortcut_key TEXT,
                usage_count INTEGER NOT NULL DEFAULT 0,
                created_at INTEGER NOT NULL
            );

            CREATE INDEX IF NOT EXISTS idx_template_cat ON custom_templates(category);
            CREATE INDEX IF NOT EXISTS idx_template_usage ON custom_templates(usage_count DESC);

            -- 4. Analytical Calculations & NMR Spectra Cache
            CREATE TABLE IF NOT EXISTS analysis_cache (
                inchikey TEXT PRIMARY KEY,
                report_json TEXT,
                nmr_1h_json TEXT,
                nmr_13c_json TEXT,
                updated_at INTEGER NOT NULL
            );
            "#
        ).map_err(|e| format!("Failed to create schema: {}", e))?;

        Ok(())
    }

    pub fn path(&self) -> &Path {
        &self.db_path
    }

    // ==========================================
    // 1. Document Index Operations
    // ==========================================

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
                id = excluded.id,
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
        ).map_err(|e| format!("Upsert document failed: {}", e))?;

        Ok(())
    }

    pub fn get_document_by_path(&self, file_path: &str) -> Result<Option<DocumentIndexRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn.prepare(
            "SELECT id, file_path, file_name, file_format, file_hash, formula, molecular_weight, smiles, inchikey, atom_count, bond_count, thumbnail_png, updated_at
             FROM document_index WHERE file_path = ?1"
        ).map_err(|e| e.to_string())?;

        let res = stmt.query_row(params![file_path], |row| {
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
        }).optional().map_err(|e| e.to_string())?;

        Ok(res)
    }

    pub fn search_documents(
        &self,
        query: &str,
        min_mw: Option<f64>,
        max_mw: Option<f64>,
        limit: usize,
    ) -> Result<Vec<DocumentIndexRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let q_pattern = format!("%{}%", query.trim());
        let min_w = min_mw.unwrap_or(0.0);
        let max_w = max_mw.unwrap_or(100_000.0);

        let mut stmt = conn.prepare(
            r#"
            SELECT id, file_path, file_name, file_format, file_hash, formula, molecular_weight, smiles, inchikey, atom_count, bond_count, thumbnail_png, updated_at
            FROM document_index
            WHERE (file_name LIKE ?1 OR formula LIKE ?1 OR smiles LIKE ?1)
              AND (molecular_weight IS NULL OR (molecular_weight >= ?2 AND molecular_weight <= ?3))
            ORDER BY updated_at DESC
            LIMIT ?4
            "#
        ).map_err(|e| e.to_string())?;

        let rows = stmt.query_map(params![q_pattern, min_w, max_w, limit as i64], |row| {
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

    pub fn list_recent_documents(&self, limit: usize) -> Result<Vec<DocumentIndexRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn.prepare(
            "SELECT id, file_path, file_name, file_format, file_hash, formula, molecular_weight, smiles, inchikey, atom_count, bond_count, thumbnail_png, updated_at
             FROM document_index ORDER BY updated_at DESC LIMIT ?1"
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

    pub fn delete_document(&self, file_path: &str) -> Result<bool, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let changed = conn.execute("DELETE FROM document_index WHERE file_path = ?1", params![file_path])
            .map_err(|e| e.to_string())?;
        Ok(changed > 0)
    }

    pub fn clear_all_documents(&self) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        conn.execute("DELETE FROM document_index", [])
            .map_err(|e| e.to_string())?;
        Ok(())
    }

    // ==========================================
    // 2. Editor Sessions & Recovery Drafts
    // ==========================================

    pub fn save_session_draft(&self, draft: &SessionDraftRecord) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        conn.execute(
            r#"
            INSERT INTO editor_sessions (doc_id, tab_index, file_path, is_dirty, wal_log_bytes, snapshot_xcdx, last_active_at)
            VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
            ON CONFLICT(doc_id) DO UPDATE SET
                tab_index = excluded.tab_index,
                file_path = excluded.file_path,
                is_dirty = excluded.is_dirty,
                wal_log_bytes = excluded.wal_log_bytes,
                snapshot_xcdx = excluded.snapshot_xcdx,
                last_active_at = excluded.last_active_at;
            "#,
            params![
                draft.doc_id,
                draft.tab_index,
                draft.file_path,
                if draft.is_dirty { 1 } else { 0 },
                draft.wal_log_bytes,
                draft.snapshot_xcdx,
                draft.last_active_at as i64,
            ],
        ).map_err(|e| format!("Save session draft failed: {}", e))?;

        Ok(())
    }

    pub fn list_session_drafts(&self) -> Result<Vec<SessionDraftRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn.prepare(
            "SELECT doc_id, tab_index, file_path, is_dirty, wal_log_bytes, snapshot_xcdx, last_active_at
             FROM editor_sessions ORDER BY tab_index ASC"
        ).map_err(|e| e.to_string())?;

        let rows = stmt.query_map([], |row| {
            Ok(SessionDraftRecord {
                doc_id: row.get(0)?,
                tab_index: row.get(1)?,
                file_path: row.get(2)?,
                is_dirty: row.get::<_, i32>(3)? != 0,
                wal_log_bytes: row.get(4)?,
                snapshot_xcdx: row.get(5)?,
                last_active_at: row.get::<_, i64>(6)? as u64,
            })
        }).map_err(|e| e.to_string())?;

        let mut drafts = Vec::new();
        for r in rows {
            drafts.push(r.map_err(|e| e.to_string())?);
        }
        Ok(drafts)
    }

    pub fn remove_session_draft(&self, doc_id: &str) -> Result<bool, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let changed = conn.execute("DELETE FROM editor_sessions WHERE doc_id = ?1", params![doc_id])
            .map_err(|e| e.to_string())?;
        Ok(changed > 0)
    }

    pub fn clear_all_session_drafts(&self) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        conn.execute("DELETE FROM editor_sessions", []).map_err(|e| e.to_string())?;
        Ok(())
    }

    // ==========================================
    // 3. User Custom Templates
    // ==========================================

    pub fn save_custom_template(&self, tpl: &CustomTemplateRecord) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        conn.execute(
            r#"
            INSERT INTO custom_templates (id, category, name, molecule_json, shortcut_key, usage_count, created_at)
            VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
            ON CONFLICT(id) DO UPDATE SET
                category = excluded.category,
                name = excluded.name,
                molecule_json = excluded.molecule_json,
                shortcut_key = excluded.shortcut_key,
                usage_count = excluded.usage_count;
            "#,
            params![
                tpl.id,
                tpl.category,
                tpl.name,
                tpl.molecule_json,
                tpl.shortcut_key,
                tpl.usage_count,
                tpl.created_at as i64,
            ],
        ).map_err(|e| format!("Save template failed: {}", e))?;

        Ok(())
    }

    pub fn list_custom_templates(&self, category: Option<&str>) -> Result<Vec<CustomTemplateRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        let mut results = Vec::new();
        if let Some(cat) = category {
            let mut stmt = conn.prepare(
                "SELECT id, category, name, molecule_json, shortcut_key, usage_count, created_at
                 FROM custom_templates WHERE category = ?1 ORDER BY usage_count DESC, created_at DESC"
            ).map_err(|e| e.to_string())?;

            let rows = stmt.query_map(params![cat], |row| {
                Ok(CustomTemplateRecord {
                    id: row.get(0)?,
                    category: row.get(1)?,
                    name: row.get(2)?,
                    molecule_json: row.get(3)?,
                    shortcut_key: row.get(4)?,
                    usage_count: row.get(5)?,
                    created_at: row.get::<_, i64>(6)? as u64,
                })
            }).map_err(|e| e.to_string())?;

            for r in rows {
                results.push(r.map_err(|e| e.to_string())?);
            }
        } else {
            let mut stmt = conn.prepare(
                "SELECT id, category, name, molecule_json, shortcut_key, usage_count, created_at
                 FROM custom_templates ORDER BY usage_count DESC, created_at DESC"
            ).map_err(|e| e.to_string())?;

            let rows = stmt.query_map([], |row| {
                Ok(CustomTemplateRecord {
                    id: row.get(0)?,
                    category: row.get(1)?,
                    name: row.get(2)?,
                    molecule_json: row.get(3)?,
                    shortcut_key: row.get(4)?,
                    usage_count: row.get(5)?,
                    created_at: row.get::<_, i64>(6)? as u64,
                })
            }).map_err(|e| e.to_string())?;

            for r in rows {
                results.push(r.map_err(|e| e.to_string())?);
            }
        }

        Ok(results)
    }

    pub fn delete_custom_template(&self, id: &str) -> Result<bool, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let changed = conn.execute("DELETE FROM custom_templates WHERE id = ?1", params![id])
            .map_err(|e| e.to_string())?;
        Ok(changed > 0)
    }

    // ==========================================
    // 4. Analysis Cache
    // ==========================================

    pub fn get_analysis_cache(&self, inchikey: &str) -> Result<Option<(String, Option<String>, Option<String>)>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn.prepare(
            "SELECT report_json, nmr_1h_json, nmr_13c_json FROM analysis_cache WHERE inchikey = ?1"
        ).map_err(|e| e.to_string())?;

        let res = stmt.query_row(params![inchikey], |row| {
            Ok((row.get(0)?, row.get(1)?, row.get(2)?))
        }).optional().map_err(|e| e.to_string())?;

        Ok(res)
    }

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
        ).map_err(|e| e.to_string())?;

        Ok(())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_document_index_crud() {
        let db = Database::open_in_memory().expect("In-memory DB creation failed");

        let doc = DocumentIndexRecord {
            id: "doc-1".to_string(),
            file_path: "/workspace/benzene.cdxml".to_string(),
            file_name: "benzene.cdxml".to_string(),
            file_format: "cdxml".to_string(),
            file_hash: "hash123".to_string(),
            formula: Some("C6H6".to_string()),
            molecular_weight: Some(78.11),
            smiles: Some("c1ccccc1".to_string()),
            inchikey: Some("UHOVQNZJYSORNB-UHFFFAOYSA-N".to_string()),
            atom_count: 6,
            bond_count: 6,
            thumbnail_png: None,
            updated_at: 1000,
        };

        db.upsert_document(&doc).expect("Upsert doc failed");

        let fetched = db.get_document_by_path("/workspace/benzene.cdxml").expect("Get failed").expect("Doc should exist");
        assert_eq!(fetched.formula.as_deref(), Some("C6H6"));
        assert_eq!(fetched.atom_count, 6);

        // Search test
        let search_res = db.search_documents("benzene", Some(50.0), Some(100.0), 10).expect("Search failed");
        assert_eq!(search_res.len(), 1);
        assert_eq!(search_res[0].file_name, "benzene.cdxml");

        // Delete test
        let deleted = db.delete_document("/workspace/benzene.cdxml").expect("Delete failed");
        assert!(deleted);
        assert!(db.get_document_by_path("/workspace/benzene.cdxml").expect("Get failed").is_none());
    }

    #[test]
    fn test_session_draft_recovery() {
        let db = Database::open_in_memory().expect("In-memory DB creation failed");

        let draft = SessionDraftRecord {
            doc_id: "tab-uuid-1".to_string(),
            tab_index: 0,
            file_path: Some("/tmp/draft.xcdx".to_string()),
            is_dirty: true,
            wal_log_bytes: Some(vec![1, 2, 3, 4]),
            snapshot_xcdx: Some(vec![5, 6, 7, 8]),
            last_active_at: 2000,
        };

        db.save_session_draft(&draft).expect("Save draft failed");
        let list = db.list_session_drafts().expect("List drafts failed");
        assert_eq!(list.len(), 1);
        assert!(list[0].is_dirty);
        assert_eq!(list[0].wal_log_bytes, Some(vec![1, 2, 3, 4]));

        db.remove_session_draft("tab-uuid-1").expect("Remove draft failed");
        let list_after = db.list_session_drafts().expect("List drafts failed");
        assert!(list_after.is_empty());
    }
}
