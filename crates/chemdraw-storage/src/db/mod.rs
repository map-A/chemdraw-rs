//! ChemDraw-RS SQLite database persistence module
//!
//! Organized into domain submodules:
//! - `documents`: Document index, search, and metadata cache
//! - `sessions`: Active tab recovery, crash drafts, and WAL logs
//! - `templates`: Custom chemical templates and fragments
//! - `nicknames`: Chemical nicknames, abbreviations dictionary, and CDXML previews
//! - `elements`: Periodic table elements (1-118) and user favorite elements workbench

pub mod documents;
pub mod elements;
pub mod nicknames;
pub mod sessions;
pub mod templates;

pub use documents::*;
pub use elements::*;
pub use nicknames::*;
pub use sessions::*;
pub use templates::*;

use rusqlite::Connection;
use std::path::{Path, PathBuf};
use std::sync::Mutex;

/// Thread-safe SQLite database manager
pub struct Database {
    pub(crate) conn: Mutex<Connection>,
    pub(crate) db_path: PathBuf,
}

impl Database {
    /// Open SQLite database at given path, initializing schema
    pub fn open(path: impl AsRef<Path>) -> Result<Self, String> {
        let p = path.as_ref();
        if let Some(parent) = p.parent() {
            let _ = std::fs::create_dir_all(parent);
        }

        let conn =
            Connection::open(p).map_err(|e| format!("Failed to open SQLite database: {}", e))?;

        // Enable WAL mode for high concurrent throughput & crash-safe writes
        conn.execute_batch(
            "PRAGMA journal_mode = WAL;
             PRAGMA synchronous = NORMAL;
             PRAGMA foreign_keys = ON;
             PRAGMA busy_timeout = 5000;",
        )
        .map_err(|e| format!("Failed to set SQLite PRAGMAs: {}", e))?;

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

            -- 1b. Fine-Grained Document Fragments Index (XCDX Connected Components)
            CREATE TABLE IF NOT EXISTS document_fragments (
                doc_id TEXT NOT NULL,
                fragment_id INTEGER NOT NULL,
                fragment_index INTEGER NOT NULL,
                formula TEXT NOT NULL,
                molecular_weight REAL NOT NULL,
                monoisotopic_mass REAL NOT NULL,
                smiles TEXT NOT NULL,
                atom_count INTEGER NOT NULL DEFAULT 0,
                bond_count INTEGER NOT NULL DEFAULT 0,
                bbox_json TEXT NOT NULL,
                PRIMARY KEY (doc_id, fragment_index)
            );
            CREATE INDEX IF NOT EXISTS idx_doc_frag_formula ON document_fragments(formula);
            CREATE INDEX IF NOT EXISTS idx_doc_frag_mw ON document_fragments(molecular_weight);
            CREATE INDEX IF NOT EXISTS idx_doc_frag_smiles ON document_fragments(smiles);

            -- 1c. Fine-Grained Document Reaction Steps Index (XCDX Reaction Semantics)
            CREATE TABLE IF NOT EXISTS document_reactions (
                doc_id TEXT NOT NULL,
                step_id INTEGER NOT NULL,
                arrow_id INTEGER NOT NULL,
                reactant_smiles_json TEXT NOT NULL,
                product_smiles_json TEXT NOT NULL,
                reagent_labels_json TEXT NOT NULL,
                PRIMARY KEY (doc_id, step_id)
            );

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
                xcdx_fragment_json TEXT,
                shortcut_key TEXT,
                usage_count INTEGER NOT NULL DEFAULT 0,
                created_at INTEGER NOT NULL
            );

            CREATE INDEX IF NOT EXISTS idx_template_cat ON custom_templates(category);
            CREATE INDEX IF NOT EXISTS idx_template_usage ON custom_templates(usage_count DESC);

            -- 4. Analytical Property & NMR Spectrum Cache
            CREATE TABLE IF NOT EXISTS analysis_cache (
                inchikey TEXT PRIMARY KEY,
                report_json TEXT NOT NULL,
                nmr_1h_json TEXT,
                nmr_13c_json TEXT,
                updated_at INTEGER NOT NULL
            );

            -- 5. Chemical Nicknames & Abbreviations Dictionary
            CREATE TABLE IF NOT EXISTS nicknames_dictionary (
                id TEXT PRIMARY KEY,
                name TEXT UNIQUE NOT NULL,
                category TEXT NOT NULL,
                formula TEXT,
                smiles TEXT,
                cdxml TEXT,
                xcdx_fragment_json TEXT,
                attachment_atom_id INTEGER,
                is_builtin INTEGER NOT NULL DEFAULT 0,
                updated_at INTEGER NOT NULL
            );

            CREATE INDEX IF NOT EXISTS idx_nickname_name ON nicknames_dictionary(name);
            CREATE INDEX IF NOT EXISTS idx_nickname_cat ON nicknames_dictionary(category);

            -- 5. Periodic Table Elements
            CREATE TABLE IF NOT EXISTS elements (
                atomic_number INTEGER PRIMARY KEY,
                symbol TEXT NOT NULL,
                name_en TEXT NOT NULL,
                name_zh TEXT NOT NULL,
                period INTEGER NOT NULL,
                group_num INTEGER NOT NULL,
                category TEXT NOT NULL,
                atomic_weight REAL NOT NULL,
                monoisotopic_mass REAL NOT NULL,
                standard_valence INTEGER NOT NULL,
                electronegativity REAL,
                cpk_hex TEXT NOT NULL,
                electron_configuration TEXT NOT NULL
            );

            CREATE INDEX IF NOT EXISTS idx_elements_symbol ON elements(symbol);
            CREATE INDEX IF NOT EXISTS idx_elements_category ON elements(category);

            -- 6. User Common/Favorite Elements
            CREATE TABLE IF NOT EXISTS element_favorites (
                atomic_number INTEGER PRIMARY KEY,
                pinned_at INTEGER NOT NULL
            );
            "#,
        )
        .map_err(|e| format!("Failed to create schema: {}", e))?;

        // Smooth forward migrations for existing databases
        let _ = conn.execute(
            "ALTER TABLE custom_templates ADD COLUMN xcdx_fragment_json TEXT",
            [],
        );
        let _ = conn.execute(
            "ALTER TABLE nicknames_dictionary ADD COLUMN xcdx_fragment_json TEXT",
            [],
        );

        Ok(())
    }

    pub fn path(&self) -> &Path {
        &self.db_path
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

        let fetched = db
            .get_document_by_path("/workspace/benzene.cdxml")
            .expect("Get failed")
            .expect("Doc should exist");
        assert_eq!(fetched.formula.as_deref(), Some("C6H6"));
        assert_eq!(fetched.atom_count, 6);

        // Search test
        let search_res = db
            .search_documents("benzene", Some(50.0), Some(100.0), 10)
            .expect("Search failed");
        assert_eq!(search_res.len(), 1);
        assert_eq!(search_res[0].file_name, "benzene.cdxml");

        // Delete test
        let deleted = db
            .delete_document("/workspace/benzene.cdxml")
            .expect("Delete failed");
        assert!(deleted);
        assert!(
            db.get_document_by_path("/workspace/benzene.cdxml")
                .expect("Get failed")
                .is_none()
        );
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

        db.remove_session_draft("tab-uuid-1")
            .expect("Remove draft failed");
        let list_after = db.list_session_drafts().expect("List drafts failed");
        assert!(list_after.is_empty());
    }

    #[test]
    fn test_nicknames_pagination_and_search() {
        let db = Database::open_in_memory().expect("In-memory DB creation failed");

        // 1. Initial query should trigger seed and load builtins
        let page_result = db
            .query_nicknames_page(None, None, 1, 20)
            .expect("Query page failed");
        assert!(page_result.total > 0);
        assert_eq!(page_result.items.len(), 20.min(page_result.total));
        assert_eq!(page_result.page, 1);
        assert_eq!(page_result.page_size, 20);

        // 2. Category list
        let cats = db
            .list_nickname_categories()
            .expect("List categories failed");
        assert!(!cats.is_empty());

        // 3. Filter by category
        let first_cat = &cats[0];
        let cat_page = db
            .query_nicknames_page(None, Some(first_cat), 1, 10)
            .expect("Filter category failed");
        assert!(cat_page.total > 0);
        for item in &cat_page.items {
            assert_eq!(&item.category, first_cat);
        }

        // 4. Save custom nickname
        let custom = NicknameRecord {
            id: "custom_test_1".to_string(),
            name: "MyCustomGroup".to_string(),
            category: "CustomTestCategory".to_string(),
            formula: Some("C10H20".to_string()),
            smiles: Some("CCCC".to_string()),
            cdxml: None,
            xcdx_fragment_json: None,
            attachment_atom_id: Some(1),
            is_builtin: false,
            updated_at: 123456,
        };
        db.save_nickname(&custom).expect("Save nickname failed");

        // 5. Search for custom nickname
        let search_res = db
            .query_nicknames_page(Some("MyCustomGroup"), None, 1, 20)
            .expect("Search custom failed");
        assert_eq!(search_res.total, 1);
        assert_eq!(search_res.items[0].name, "MyCustomGroup");

        // 6. Delete custom nickname
        let deleted = db
            .delete_nickname("custom_test_1")
            .expect("Delete custom failed");
        assert!(deleted);
        let search_after = db
            .query_nicknames_page(Some("MyCustomGroup"), None, 1, 20)
            .expect("Search after delete failed");
        assert_eq!(search_after.total, 0);
    }

    #[test]
    fn test_elements_table_seeding_and_query() {
        let db = Database::open_in_memory().expect("In-memory DB creation failed");
        let elements = db.list_elements().expect("Failed to list elements");
        assert_eq!(
            elements.len(),
            118,
            "Expected all 118 elements to be seeded"
        );

        let carbon = db
            .get_element_by_atomic_number(6)
            .expect("Failed to get element")
            .expect("Carbon element not found");
        assert_eq!(carbon.symbol, "C");
        assert_eq!(carbon.name_en, "Carbon");
        assert_eq!(carbon.name_zh, "碳");
        assert_eq!(carbon.period, 2);
        assert_eq!(carbon.group_num, 14);
        assert_eq!(carbon.standard_valence, 4);
        assert!(carbon.is_favorite);

        // Test favorites listing
        let favorites = db
            .list_favorite_elements()
            .expect("Failed to list favorite elements");
        assert_eq!(favorites.len(), 20, "Expected 20 default favorite elements");
        assert!(favorites.iter().any(|e| e.symbol == "C"));
        assert!(favorites.iter().any(|e| e.symbol == "Pd"));

        // Test toggle favorite off (unpin Carbon)
        let toggled = db
            .toggle_element_favorite(6)
            .expect("Failed to toggle element favorite");
        assert!(!toggled, "Carbon should now be unfavorited");
        let carbon_after = db
            .get_element_by_atomic_number(6)
            .expect("Query failed")
            .expect("C should exist");
        assert!(!carbon_after.is_favorite);

        // Test toggle favorite on (pin Carbon back)
        let toggled_back = db
            .toggle_element_favorite(6)
            .expect("Failed to toggle element favorite back");
        assert!(toggled_back, "Carbon should now be favorited again");
        let carbon_restored = db
            .get_element_by_atomic_number(6)
            .expect("Query failed")
            .expect("C should exist");
        assert!(carbon_restored.is_favorite);
    }
}
