use rusqlite::params;
use serde::{Deserialize, Serialize};
use std::time::{SystemTime, UNIX_EPOCH};

use super::Database;

/// Default core chemical element atomic numbers pinned as favorites
/// (Organic core: C, H, N, O, P, S; Halogens: F, Cl, Br, I; Common bases/metals: Li, Na, K, Mg, Ca; Metalloids & Catalysts: B, Si, Fe, Cu, Pd)
pub const DEFAULT_FAVORITE_ATOMIC_NUMBERS: &[u32] = &[
    1,  // H
    6,  // C
    7,  // N
    8,  // O
    9,  // F
    15, // P
    16, // S
    17, // Cl
    35, // Br
    53, // I
    5,  // B
    14, // Si
    3,  // Li
    11, // Na
    19, // K
    12, // Mg
    20, // Ca
    26, // Fe
    29, // Cu
    46, // Pd
];

/// Periodic table element entity
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ElementRecord {
    pub atomic_number: u32,
    pub symbol: String,
    pub name_en: String,
    pub name_zh: String,
    pub period: u32,
    pub group_num: u32,
    pub category: String,
    pub atomic_weight: f64,
    pub monoisotopic_mass: f64,
    pub standard_valence: i32,
    pub electronegativity: Option<f64>,
    pub cpk_hex: String,
    pub electron_configuration: String,
    #[serde(default)]
    pub is_favorite: bool,
}

impl Database {
    /// Seed built-in 118 elements and default favorites if tables are empty
    pub fn seed_builtin_elements_if_needed(&self) -> Result<usize, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let count: i64 = conn
            .query_row("SELECT count(*) FROM elements", [], |r| r.get(0))
            .unwrap_or(0);

        if count > 0 {
            // Also ensure default favorites are seeded if favorite table is empty
            let fav_count: i64 = conn
                .query_row("SELECT count(*) FROM element_favorites", [], |r| r.get(0))
                .unwrap_or(0);
            if fav_count == 0 {
                let now = SystemTime::now()
                    .duration_since(UNIX_EPOCH)
                    .unwrap_or_default()
                    .as_secs() as i64;
                for (idx, &num) in DEFAULT_FAVORITE_ATOMIC_NUMBERS.iter().enumerate() {
                    let _ = conn.execute(
                        "INSERT OR IGNORE INTO element_favorites (atomic_number, pinned_at) VALUES (?1, ?2)",
                        params![num, now + idx as i64],
                    );
                }
            }
            return Ok(count as usize);
        }

        const BUILTIN_ELEMENTS_RAW: &str = include_str!("../../resources/builtin_elements.json");
        let raw_items: Vec<ElementRecord> = serde_json::from_str(BUILTIN_ELEMENTS_RAW)
            .map_err(|e| format!("Failed to parse builtin_elements.json: {}", e))?;

        let tx = conn.unchecked_transaction().map_err(|e| e.to_string())?;
        {
            let mut stmt = tx
                .prepare(
                    r#"
                    INSERT OR IGNORE INTO elements
                    (atomic_number, symbol, name_en, name_zh, period, group_num, category, atomic_weight, monoisotopic_mass, standard_valence, electronegativity, cpk_hex, electron_configuration)
                    VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13)
                    "#,
                )
                .map_err(|e| e.to_string())?;

            for item in &raw_items {
                stmt.execute(params![
                    item.atomic_number,
                    item.symbol,
                    item.name_en,
                    item.name_zh,
                    item.period,
                    item.group_num,
                    item.category,
                    item.atomic_weight,
                    item.monoisotopic_mass,
                    item.standard_valence,
                    item.electronegativity,
                    item.cpk_hex,
                    item.electron_configuration,
                ])
                .map_err(|e| e.to_string())?;
            }

            // Seed default favorites
            let now = SystemTime::now()
                .duration_since(UNIX_EPOCH)
                .unwrap_or_default()
                .as_secs() as i64;
            for (idx, &num) in DEFAULT_FAVORITE_ATOMIC_NUMBERS.iter().enumerate() {
                let _ = tx.execute(
                    "INSERT OR IGNORE INTO element_favorites (atomic_number, pinned_at) VALUES (?1, ?2)",
                    params![num, now + idx as i64],
                );
            }
        }
        tx.commit().map_err(|e| e.to_string())?;
        Ok(raw_items.len())
    }

    /// List all 118 periodic table elements ordered by atomic number
    pub fn list_elements(&self) -> Result<Vec<ElementRecord>, String> {
        let _ = self.seed_builtin_elements_if_needed();
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare(
                r#"
                SELECT e.atomic_number, e.symbol, e.name_en, e.name_zh, e.period, e.group_num, e.category,
                       e.atomic_weight, e.monoisotopic_mass, e.standard_valence, e.electronegativity,
                       e.cpk_hex, e.electron_configuration,
                       (f.atomic_number IS NOT NULL) AS is_favorite
                FROM elements e
                LEFT JOIN element_favorites f ON e.atomic_number = f.atomic_number
                ORDER BY e.atomic_number ASC
                "#,
            )
            .map_err(|e| e.to_string())?;

        let rows = stmt
            .query_map([], |row| {
                Ok(ElementRecord {
                    atomic_number: row.get(0)?,
                    symbol: row.get(1)?,
                    name_en: row.get(2)?,
                    name_zh: row.get(3)?,
                    period: row.get(4)?,
                    group_num: row.get(5)?,
                    category: row.get(6)?,
                    atomic_weight: row.get(7)?,
                    monoisotopic_mass: row.get(8)?,
                    standard_valence: row.get(9)?,
                    electronegativity: row.get(10)?,
                    cpk_hex: row.get(11)?,
                    electron_configuration: row.get(12)?,
                    is_favorite: row.get::<_, i64>(13)? > 0,
                })
            })
            .map_err(|e| e.to_string())?;

        let mut list = Vec::new();
        for r in rows {
            list.push(r.map_err(|e| e.to_string())?);
        }
        Ok(list)
    }

    /// Get element by atomic number
    pub fn get_element_by_atomic_number(
        &self,
        atomic_number: u32,
    ) -> Result<Option<ElementRecord>, String> {
        let _ = self.seed_builtin_elements_if_needed();
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare(
                r#"
                SELECT e.atomic_number, e.symbol, e.name_en, e.name_zh, e.period, e.group_num, e.category,
                       e.atomic_weight, e.monoisotopic_mass, e.standard_valence, e.electronegativity,
                       e.cpk_hex, e.electron_configuration,
                       (f.atomic_number IS NOT NULL) AS is_favorite
                FROM elements e
                LEFT JOIN element_favorites f ON e.atomic_number = f.atomic_number
                WHERE e.atomic_number = ?1
                LIMIT 1
                "#,
            )
            .map_err(|e| e.to_string())?;

        let mut rows = stmt
            .query_map(params![atomic_number], |row| {
                Ok(ElementRecord {
                    atomic_number: row.get(0)?,
                    symbol: row.get(1)?,
                    name_en: row.get(2)?,
                    name_zh: row.get(3)?,
                    period: row.get(4)?,
                    group_num: row.get(5)?,
                    category: row.get(6)?,
                    atomic_weight: row.get(7)?,
                    monoisotopic_mass: row.get(8)?,
                    standard_valence: row.get(9)?,
                    electronegativity: row.get(10)?,
                    cpk_hex: row.get(11)?,
                    electron_configuration: row.get(12)?,
                    is_favorite: row.get::<_, i64>(13)? > 0,
                })
            })
            .map_err(|e| e.to_string())?;

        if let Some(first) = rows.next() {
            Ok(Some(first.map_err(|e| e.to_string())?))
        } else {
            Ok(None)
        }
    }

    /// List user favorite/pinned elements ordered by pinned_at ASC
    pub fn list_favorite_elements(&self) -> Result<Vec<ElementRecord>, String> {
        let _ = self.seed_builtin_elements_if_needed();
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare(
                r#"
                SELECT e.atomic_number, e.symbol, e.name_en, e.name_zh, e.period, e.group_num, e.category,
                       e.atomic_weight, e.monoisotopic_mass, e.standard_valence, e.electronegativity,
                       e.cpk_hex, e.electron_configuration, 1 AS is_favorite
                FROM elements e
                INNER JOIN element_favorites f ON e.atomic_number = f.atomic_number
                ORDER BY f.pinned_at ASC
                "#,
            )
            .map_err(|e| e.to_string())?;

        let rows = stmt
            .query_map([], |row| {
                Ok(ElementRecord {
                    atomic_number: row.get(0)?,
                    symbol: row.get(1)?,
                    name_en: row.get(2)?,
                    name_zh: row.get(3)?,
                    period: row.get(4)?,
                    group_num: row.get(5)?,
                    category: row.get(6)?,
                    atomic_weight: row.get(7)?,
                    monoisotopic_mass: row.get(8)?,
                    standard_valence: row.get(9)?,
                    electronegativity: row.get(10)?,
                    cpk_hex: row.get(11)?,
                    electron_configuration: row.get(12)?,
                    is_favorite: true,
                })
            })
            .map_err(|e| e.to_string())?;

        let mut list = Vec::new();
        for r in rows {
            list.push(r.map_err(|e| e.to_string())?);
        }
        Ok(list)
    }

    /// Toggle element favorite state. Returns `true` if now favorite, `false` if unfavorited.
    pub fn toggle_element_favorite(&self, atomic_number: u32) -> Result<bool, String> {
        let _ = self.seed_builtin_elements_if_needed();
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let exists: i64 = conn
            .query_row(
                "SELECT count(*) FROM element_favorites WHERE atomic_number = ?1",
                params![atomic_number],
                |r| r.get(0),
            )
            .unwrap_or(0);

        if exists > 0 {
            conn.execute(
                "DELETE FROM element_favorites WHERE atomic_number = ?1",
                params![atomic_number],
            )
            .map_err(|e| e.to_string())?;
            Ok(false)
        } else {
            let now = SystemTime::now()
                .duration_since(UNIX_EPOCH)
                .unwrap_or_default()
                .as_secs() as i64;
            conn.execute(
                "INSERT OR REPLACE INTO element_favorites (atomic_number, pinned_at) VALUES (?1, ?2)",
                params![atomic_number, now],
            )
            .map_err(|e| e.to_string())?;
            Ok(true)
        }
    }
}
