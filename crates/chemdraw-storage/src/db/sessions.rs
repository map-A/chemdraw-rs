use super::Database;
use rusqlite::params;
use serde::{Deserialize, Serialize};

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

impl Database {
    /// Save an active editor session snapshot for crash protection
    pub fn save_session_draft(&self, draft: &SessionDraftRecord) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        conn.execute(
            r#"
            INSERT INTO editor_sessions (
                doc_id, tab_index, file_path, is_dirty,
                wal_log_bytes, snapshot_xcdx, last_active_at
            ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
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
        )
        .map_err(|e| format!("Failed to save session draft: {}", e))?;

        Ok(())
    }

    /// List all recoverable unsaved sessions
    pub fn list_session_drafts(&self) -> Result<Vec<SessionDraftRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        let mut stmt = conn
            .prepare(
                r#"
            SELECT doc_id, tab_index, file_path, is_dirty,
                   wal_log_bytes, snapshot_xcdx, last_active_at
            FROM editor_sessions
            ORDER BY tab_index ASC;
            "#,
            )
            .map_err(|e| e.to_string())?;

        let rows = stmt
            .query_map([], |row| {
                Ok(SessionDraftRecord {
                    doc_id: row.get(0)?,
                    tab_index: row.get(1)?,
                    file_path: row.get(2)?,
                    is_dirty: row.get::<_, i32>(3)? != 0,
                    wal_log_bytes: row.get(4)?,
                    snapshot_xcdx: row.get(5)?,
                    last_active_at: row.get::<_, i64>(6)? as u64,
                })
            })
            .map_err(|e| e.to_string())?;

        let mut drafts = Vec::new();
        for r in rows {
            drafts.push(r.map_err(|e| e.to_string())?);
        }
        Ok(drafts)
    }

    /// Remove a saved draft once a document is saved or closed normally
    pub fn remove_session_draft(&self, doc_id: &str) -> Result<bool, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let affected = conn
            .execute(
                "DELETE FROM editor_sessions WHERE doc_id = ?1",
                params![doc_id],
            )
            .map_err(|e| e.to_string())?;
        Ok(affected > 0)
    }

    /// Clear all session drafts
    pub fn clear_all_session_drafts(&self) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        conn.execute("DELETE FROM editor_sessions", [])
            .map_err(|e| e.to_string())?;
        Ok(())
    }
}
