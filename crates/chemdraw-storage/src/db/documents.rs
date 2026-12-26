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

/// Per-fragment chemical descriptor entry indexed from `XcdxDocument`
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DocumentFragmentRecord {
    pub doc_id: String,
    pub fragment_id: usize,
    pub fragment_index: usize,
    pub formula: String,
    pub molecular_weight: f64,
    pub monoisotopic_mass: f64,
    pub smiles: String,
    pub atom_count: usize,
    pub bond_count: usize,
    pub bbox: [f32; 4],
}

/// Per-reaction step entry indexed from `XcdxDocument`
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DocumentReactionRecord {
    pub doc_id: String,
    pub step_id: usize,
    pub arrow_id: usize,
    pub reactant_smiles: Vec<String>,
    pub product_smiles: Vec<String>,
    pub reagent_labels: Vec<String>,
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
        )
        .map_err(|e| format!("Failed to upsert document: {}", e))?;

        Ok(())
    }

    /// Retrieve document metadata by its absolute or relative path
    pub fn get_document_by_path(
        &self,
        file_path: &str,
    ) -> Result<Option<DocumentIndexRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        let mut stmt = conn
            .prepare(
                r#"
            SELECT id, file_path, file_name, file_format, file_hash,
                   formula, molecular_weight, smiles, inchikey,
                   atom_count, bond_count, thumbnail_png, updated_at
            FROM document_index
            WHERE file_path = ?1
            LIMIT 1;
            "#,
            )
            .map_err(|e| e.to_string())?;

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
            "#,
        );

        if min_mw.is_some() {
            sql.push_str(" AND molecular_weight >= ?2");
        }
        if max_mw.is_some() {
            sql.push_str(" AND molecular_weight <= ?3");
        }
        sql.push_str(" ORDER BY updated_at DESC LIMIT ?4;");

        let mut stmt = conn.prepare(&sql).map_err(|e| e.to_string())?;
        let rows = stmt
            .query_map(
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
                },
            )
            .map_err(|e| e.to_string())?;

        let mut results = Vec::new();
        for r in rows {
            results.push(r.map_err(|e| e.to_string())?);
        }
        Ok(results)
    }

    /// Retrieve the most recently modified or opened documents
    pub fn list_recent_documents(&self, limit: usize) -> Result<Vec<DocumentIndexRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;

        let mut stmt = conn
            .prepare(
                r#"
            SELECT id, file_path, file_name, file_format, file_hash,
                   formula, molecular_weight, smiles, inchikey,
                   atom_count, bond_count, thumbnail_png, updated_at
            FROM document_index
            ORDER BY updated_at DESC
            LIMIT ?1;
            "#,
            )
            .map_err(|e| e.to_string())?;

        let rows = stmt
            .query_map(params![limit as i64], |row| {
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
            })
            .map_err(|e| e.to_string())?;

        let mut results = Vec::new();
        for r in rows {
            results.push(r.map_err(|e| e.to_string())?);
        }
        Ok(results)
    }

    /// Delete document metadata by path
    pub fn delete_document(&self, file_path: &str) -> Result<bool, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let doc_id_opt: Option<String> = conn
            .query_row(
                "SELECT id FROM document_index WHERE file_path = ?1",
                params![file_path],
                |r| r.get(0),
            )
            .ok();
        if let Some(ref did) = doc_id_opt {
            let _ = conn.execute(
                "DELETE FROM document_fragments WHERE doc_id = ?1",
                params![did],
            );
            let _ = conn.execute(
                "DELETE FROM document_reactions WHERE doc_id = ?1",
                params![did],
            );
        }
        let affected = conn
            .execute(
                "DELETE FROM document_index WHERE file_path = ?1",
                params![file_path],
            )
            .map_err(|e| e.to_string())?;
        Ok(affected > 0)
    }

    /// Clear all recent document records
    pub fn clear_all_documents(&self) -> Result<(), String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let _ = conn.execute("DELETE FROM document_fragments", []);
        let _ = conn.execute("DELETE FROM document_reactions", []);
        conn.execute("DELETE FROM document_index", [])
            .map_err(|e| e.to_string())?;
        Ok(())
    }

    /// Atomically index a canonical `XcdxDocument` across all 3 tiers (`document_index` + `document_fragments` + `document_reactions`).
    #[allow(clippy::too_many_arguments)]
    pub fn index_xcdx_document(
        &self,
        doc_id: &str,
        file_path: &str,
        file_name: &str,
        file_format: &str,
        file_hash: &str,
        xdoc: &chemdraw_xcdx::XcdxDocument,
        thumbnail_png: Option<Vec<u8>>,
    ) -> Result<(), String> {
        let now = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_secs())
            .unwrap_or(0);

        let merged = xdoc.merged_molecule();
        let summary_props = chemdraw_algorithms::calculate_chemical_properties(&merged);
        let all_smiles: Vec<&str> = xdoc
            .properties
            .fragments
            .iter()
            .map(|f| f.smiles.as_str())
            .filter(|s| !s.is_empty())
            .collect();
        let joined_smiles = if all_smiles.is_empty() {
            None
        } else {
            Some(all_smiles.join("."))
        };

        let doc_record = DocumentIndexRecord {
            id: doc_id.to_string(),
            file_path: file_path.to_string(),
            file_name: file_name.to_string(),
            file_format: file_format.to_string(),
            file_hash: file_hash.to_string(),
            formula: if summary_props.formula.is_empty() {
                None
            } else {
                Some(summary_props.formula)
            },
            molecular_weight: if summary_props.molecular_weight > 0.0 {
                Some(summary_props.molecular_weight)
            } else {
                None
            },
            smiles: joined_smiles,
            inchikey: None,
            atom_count: xdoc.topology.total_atom_count(),
            bond_count: xdoc.topology.total_bond_count(),
            thumbnail_png,
            updated_at: now,
        };
        self.upsert_document(&doc_record)?;

        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let tx = conn.unchecked_transaction().map_err(|e| e.to_string())?;
        tx.execute(
            "DELETE FROM document_fragments WHERE doc_id = ?1",
            params![doc_id],
        )
        .map_err(|e| e.to_string())?;
        tx.execute(
            "DELETE FROM document_reactions WHERE doc_id = ?1",
            params![doc_id],
        )
        .map_err(|e| e.to_string())?;

        for (idx, frag) in xdoc.topology.fragments.iter().enumerate() {
            let prop_opt = xdoc.properties.fragments.get(idx);
            let (formula, mw, exact, smiles) = if let Some(p) = prop_opt {
                (
                    p.formula.clone(),
                    p.molecular_weight,
                    p.monoisotopic_mass,
                    p.smiles.clone(),
                )
            } else {
                let cp = chemdraw_algorithms::calculate_chemical_properties(&frag.molecule);
                let sm = chemdraw_algorithms::molecule_to_smiles(&frag.molecule);
                (cp.formula, cp.molecular_weight, cp.exact_mass, sm)
            };
            let bbox_json =
                serde_json::to_string(&frag.bbox).unwrap_or_else(|_| "[0,0,0,0]".to_string());
            tx.execute(
                r#"
                INSERT INTO document_fragments (
                    doc_id, fragment_id, fragment_index, formula,
                    molecular_weight, monoisotopic_mass, smiles,
                    atom_count, bond_count, bbox_json
                ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)
                "#,
                params![
                    doc_id,
                    frag.fragment_id as i64,
                    idx as i64,
                    formula,
                    mw,
                    exact,
                    smiles,
                    frag.molecule.atoms.len() as i64,
                    frag.molecule.bonds.len() as i64,
                    bbox_json,
                ],
            )
            .map_err(|e| e.to_string())?;
        }

        for step in &xdoc.reactions.steps {
            let r_json =
                serde_json::to_string(&step.reactant_smiles).unwrap_or_else(|_| "[]".to_string());
            let p_json =
                serde_json::to_string(&step.product_smiles).unwrap_or_else(|_| "[]".to_string());
            let lbl_json =
                serde_json::to_string(&step.reagent_labels).unwrap_or_else(|_| "[]".to_string());
            tx.execute(
                r#"
                INSERT INTO document_reactions (
                    doc_id, step_id, arrow_id, reactant_smiles_json,
                    product_smiles_json, reagent_labels_json
                ) VALUES (?1, ?2, ?3, ?4, ?5, ?6)
                "#,
                params![
                    doc_id,
                    step.id as i64,
                    step.arrow_id as i64,
                    r_json,
                    p_json,
                    lbl_json,
                ],
            )
            .map_err(|e| e.to_string())?;
        }

        tx.commit().map_err(|e| e.to_string())?;
        Ok(())
    }

    /// Search individual molecular fragments across all indexed XCDX documents
    pub fn search_document_fragments(
        &self,
        query: &str,
        min_mw: Option<f64>,
        max_mw: Option<f64>,
        limit: usize,
    ) -> Result<Vec<DocumentFragmentRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let pattern = format!("%{}%", query.trim());
        let mut stmt = conn
            .prepare(
                r#"
                SELECT doc_id, fragment_id, fragment_index, formula,
                       molecular_weight, monoisotopic_mass, smiles,
                       atom_count, bond_count, bbox_json
                FROM document_fragments
                WHERE (formula LIKE ?1 OR smiles LIKE ?1)
                  AND molecular_weight >= ?2
                  AND molecular_weight <= ?3
                ORDER BY molecular_weight ASC
                LIMIT ?4;
                "#,
            )
            .map_err(|e| e.to_string())?;
        let rows = stmt
            .query_map(
                params![
                    pattern,
                    min_mw.unwrap_or(0.0),
                    max_mw.unwrap_or(1_000_000.0),
                    limit as i64
                ],
                |row| {
                    let bbox_str: String = row.get(9)?;
                    let bbox: [f32; 4] =
                        serde_json::from_str(&bbox_str).unwrap_or([0.0, 0.0, 0.0, 0.0]);
                    Ok(DocumentFragmentRecord {
                        doc_id: row.get(0)?,
                        fragment_id: row.get::<_, i64>(1)? as usize,
                        fragment_index: row.get::<_, i64>(2)? as usize,
                        formula: row.get(3)?,
                        molecular_weight: row.get(4)?,
                        monoisotopic_mass: row.get(5)?,
                        smiles: row.get(6)?,
                        atom_count: row.get::<_, i64>(7)? as usize,
                        bond_count: row.get::<_, i64>(8)? as usize,
                        bbox,
                    })
                },
            )
            .map_err(|e| e.to_string())?;
        let mut out = Vec::new();
        for r in rows {
            out.push(r.map_err(|e| e.to_string())?);
        }
        Ok(out)
    }

    /// List reaction steps indexed for a document
    pub fn list_document_reactions(
        &self,
        doc_id: &str,
    ) -> Result<Vec<DocumentReactionRecord>, String> {
        let conn = self.conn.lock().map_err(|e| e.to_string())?;
        let mut stmt = conn
            .prepare(
                r#"
                SELECT doc_id, step_id, arrow_id, reactant_smiles_json,
                       product_smiles_json, reagent_labels_json
                FROM document_reactions
                WHERE doc_id = ?1
                ORDER BY step_id ASC;
                "#,
            )
            .map_err(|e| e.to_string())?;
        let rows = stmt
            .query_map(params![doc_id], |row| {
                let r_str: String = row.get(3)?;
                let p_str: String = row.get(4)?;
                let l_str: String = row.get(5)?;
                Ok(DocumentReactionRecord {
                    doc_id: row.get(0)?,
                    step_id: row.get::<_, i64>(1)? as usize,
                    arrow_id: row.get::<_, i64>(2)? as usize,
                    reactant_smiles: serde_json::from_str(&r_str).unwrap_or_default(),
                    product_smiles: serde_json::from_str(&p_str).unwrap_or_default(),
                    reagent_labels: serde_json::from_str(&l_str).unwrap_or_default(),
                })
            })
            .map_err(|e| e.to_string())?;
        let mut out = Vec::new();
        for r in rows {
            out.push(r.map_err(|e| e.to_string())?);
        }
        Ok(out)
    }
}
