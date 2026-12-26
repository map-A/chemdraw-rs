//! LanceDB Vector Storage Implementation
//!
//! Provides embedded, serverless, high-performance vector retrieval for:
//! - Multi-modal chemical structural embeddings (ChemBERTa, Uni-Mol, Mol2Vec)
//! - Natural language queries and semantic search (Text-to-Molecule RAG)
//! - Fast nearest-neighbor similarity search

use lancedb::Table;
use lancedb::arrow::arrow_array::{
    FixedSizeListArray, Float32Array, RecordBatch, RecordBatchIterator, StringArray,
};
use lancedb::arrow::arrow_schema::{DataType, Field, Schema};
use lancedb::query::{ExecutableQuery, QueryBase};
use serde::{Deserialize, Serialize};
use std::path::PathBuf;
use std::sync::Arc;

/// Metadata associated with a vector entry
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct VectorMetadata {
    pub smiles: String,
    pub formula: String,
    pub title: String,
}

/// Hit result from a vector nearest-neighbor search
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct VectorHit {
    pub id: String,
    pub distance: f32,
    pub smiles: String,
    pub formula: String,
    pub title: String,
}

/// Abstract Trait for Vector Storage (allowing seamless migration if ever needed)
pub trait VectorStore: Send + Sync {
    fn upsert(
        &self,
        id: &str,
        vector: &[f32],
        meta: VectorMetadata,
    ) -> impl std::future::Future<Output = Result<(), String>> + Send;

    fn search(
        &self,
        query_vector: &[f32],
        limit: usize,
    ) -> impl std::future::Future<Output = Result<Vec<VectorHit>, String>> + Send;

    fn delete(&self, id: &str) -> impl std::future::Future<Output = Result<(), String>> + Send;
}

/// LanceDB in-process vector store
pub struct LanceVectorStore {
    table: Table,
    dimension: usize,
    schema: Arc<Schema>,
}

impl LanceVectorStore {
    pub const TABLE_NAME: &'static str = "chemical_embeddings";
    pub const DEFAULT_DIM: usize = 768;
    pub const FINGERPRINT_TABLE_NAME: &'static str = "chemical_fingerprints";
    pub const FINGERPRINT_DIM: usize = 2048;

    /// Open or create LanceDB database at local URI with specific table name and dimension
    pub async fn open_table(
        uri: impl AsRef<str>,
        table_name: &str,
        dimension: usize,
    ) -> Result<Self, String> {
        let uri_str = uri.as_ref();
        let db = lancedb::connect(uri_str)
            .execute()
            .await
            .map_err(|e| format!("Failed to connect to LanceDB at {}: {}", uri_str, e))?;

        let schema = Arc::new(Schema::new(vec![
            Field::new("id", DataType::Utf8, false),
            Field::new(
                "vector",
                DataType::FixedSizeList(
                    Arc::new(Field::new("item", DataType::Float32, true)),
                    dimension as i32,
                ),
                false,
            ),
            Field::new("smiles", DataType::Utf8, true),
            Field::new("formula", DataType::Utf8, true),
            Field::new("title", DataType::Utf8, true),
        ]));

        let table_names = db
            .table_names()
            .execute()
            .await
            .map_err(|e| e.to_string())?;

        let table = if table_names.iter().any(|t| t == table_name) {
            db.open_table(table_name).execute().await.map_err(|e| {
                format!(
                    "Failed to open existing LanceDB table '{}': {}",
                    table_name, e
                )
            })?
        } else {
            // Create table with empty initial batch
            let empty_batch = RecordBatch::new_empty(schema.clone());
            let batches = RecordBatchIterator::new(vec![Ok(empty_batch)], schema.clone());
            let reader: Box<dyn lancedb::arrow::arrow_array::RecordBatchReader + Send> =
                Box::new(batches);
            db.create_table(table_name, reader)
                .execute()
                .await
                .map_err(|e| format!("Failed to create LanceDB table '{}': {}", table_name, e))?
        };

        Ok(Self {
            table,
            dimension,
            schema,
        })
    }

    /// Open or create LanceDB database at local URI with default embeddings table
    pub async fn open(uri: impl AsRef<str>, dimension: usize) -> Result<Self, String> {
        Self::open_table(uri, Self::TABLE_NAME, dimension).await
    }

    /// Open or create LanceDB molecular fingerprints table (2048-dim ECFP4)
    pub async fn open_fingerprints(uri: impl AsRef<str>) -> Result<Self, String> {
        Self::open_table(uri, Self::FINGERPRINT_TABLE_NAME, Self::FINGERPRINT_DIM).await
    }

    /// Open LanceDB in default user directory (~/.chemdraw/lancedb)
    pub async fn open_default() -> Result<Self, String> {
        let home = std::env::var("HOME")
            .or_else(|_| std::env::var("USERPROFILE"))
            .unwrap_or_else(|_| ".".to_string());
        let lancedb_dir = PathBuf::from(home).join(".chemdraw").join("lancedb");
        let uri = lancedb_dir.to_string_lossy().to_string();
        Self::open(&uri, Self::DEFAULT_DIM).await
    }

    /// Open molecular fingerprints store in default user directory (~/.chemdraw/lancedb)
    pub async fn open_default_fingerprints() -> Result<Self, String> {
        let home = std::env::var("HOME")
            .or_else(|_| std::env::var("USERPROFILE"))
            .unwrap_or_else(|_| ".".to_string());
        let lancedb_dir = PathBuf::from(home).join(".chemdraw").join("lancedb");
        let uri = lancedb_dir.to_string_lossy().to_string();
        Self::open_fingerprints(&uri).await
    }

    /// Compute 2048-bit ECFP4 fingerprint from Molecule and upsert into LanceDB
    pub async fn upsert_molecule(
        &self,
        id: &str,
        mol: &chemdraw_xcdx::Molecule,
        title: &str,
    ) -> Result<(), String> {
        let smiles = chemdraw_algorithms::molecule_to_smiles(mol);
        let props = chemdraw_algorithms::calculate_chemical_properties(mol);
        let vector = if self.dimension == Self::DEFAULT_DIM {
            chemdraw_algorithms::compute_fragment_embedding_768(mol)
        } else {
            chemdraw_algorithms::calculate_ecfp4(mol).to_vector_f32()
        };
        let meta = VectorMetadata {
            smiles,
            formula: props.formula,
            title: title.to_string(),
        };
        self.upsert(id, &vector, meta).await
    }

    /// Index all molecular fragments of an `XcdxDocument` into LanceDB (2048d ECFP4 or 768d embedding).
    pub async fn index_xcdx_document_fragments(
        &self,
        doc_id: &str,
        xdoc: &chemdraw_xcdx::XcdxDocument,
    ) -> Result<usize, String> {
        let mut count = 0usize;
        for frag in &xdoc.topology.fragments {
            if frag.molecule.atoms.is_empty() {
                continue;
            }
            let entry_id = format!("{}#frag_{}", doc_id, frag.fragment_id);
            let title = format!(
                "{} (Fragment #{})",
                xdoc.document.title,
                frag.fragment_index + 1
            );
            self.upsert_molecule(&entry_id, &frag.molecule, &title)
                .await?;
            count += 1;
        }
        Ok(count)
    }

    /// Search for nearest structural neighbors using a query molecule's ECFP4 fingerprint or 768d embedding
    pub async fn search_similar_molecules(
        &self,
        query_mol: &chemdraw_xcdx::Molecule,
        limit: usize,
    ) -> Result<Vec<VectorHit>, String> {
        let query_vec = if self.dimension == Self::DEFAULT_DIM {
            chemdraw_algorithms::compute_fragment_embedding_768(query_mol)
        } else {
            chemdraw_algorithms::calculate_ecfp4(query_mol).to_vector_f32()
        };
        self.search(&query_vec, limit).await
    }
}

impl VectorStore for LanceVectorStore {
    async fn upsert(&self, id: &str, vector: &[f32], meta: VectorMetadata) -> Result<(), String> {
        if vector.len() != self.dimension {
            return Err(format!(
                "Vector dimension mismatch: expected {}, got {}",
                self.dimension,
                vector.len()
            ));
        }

        // Delete previous entry if exists
        let escaped_id = id.replace('\'', "''");
        let _ = self.table.delete(&format!("id = '{}'", escaped_id)).await;

        let id_array = Arc::new(StringArray::from(vec![id]));
        let values = Arc::new(Float32Array::from(vector.to_vec()));
        let list_array = Arc::new(FixedSizeListArray::new(
            Arc::new(Field::new("item", DataType::Float32, true)),
            self.dimension as i32,
            values,
            None,
        ));
        let smiles_array = Arc::new(StringArray::from(vec![meta.smiles.as_str()]));
        let formula_array = Arc::new(StringArray::from(vec![meta.formula.as_str()]));
        let title_array = Arc::new(StringArray::from(vec![meta.title.as_str()]));

        let batch = RecordBatch::try_new(
            self.schema.clone(),
            vec![
                id_array,
                list_array,
                smiles_array,
                formula_array,
                title_array,
            ],
        )
        .map_err(|e| format!("RecordBatch error: {}", e))?;

        let batches = RecordBatchIterator::new(vec![Ok(batch)], self.schema.clone());
        let reader: Box<dyn lancedb::arrow::arrow_array::RecordBatchReader + Send> =
            Box::new(batches);
        self.table
            .add(reader)
            .execute()
            .await
            .map_err(|e| format!("Failed to add vector to LanceDB: {}", e))?;

        Ok(())
    }

    async fn search(&self, query_vector: &[f32], limit: usize) -> Result<Vec<VectorHit>, String> {
        if query_vector.len() != self.dimension {
            return Err(format!(
                "Query vector dimension mismatch: expected {}, got {}",
                self.dimension,
                query_vector.len()
            ));
        }

        let query = self
            .table
            .vector_search(query_vector)
            .map_err(|e| format!("Search vector query error: {}", e))?
            .limit(limit);

        let mut stream = query
            .execute()
            .await
            .map_err(|e| format!("Execute vector search error: {}", e))?;

        let mut hits = Vec::new();

        use futures::StreamExt;
        use lancedb::arrow::arrow_array::cast::AsArray;

        while let Some(batch_res) = stream.next().await {
            let batch = batch_res.map_err(|e| e.to_string())?;
            let num_rows = batch.num_rows();
            if num_rows == 0 {
                continue;
            }

            let id_col = batch
                .column_by_name("id")
                .ok_or("Missing id column")?
                .as_string::<i32>();
            let dist_col = batch.column_by_name("_distance").and_then(|c| {
                c.as_primitive_opt::<lancedb::arrow::arrow_array::types::Float32Type>()
            });
            let smiles_col = batch.column_by_name("smiles").map(|c| c.as_string::<i32>());
            let formula_col = batch
                .column_by_name("formula")
                .map(|c| c.as_string::<i32>());
            let title_col = batch.column_by_name("title").map(|c| c.as_string::<i32>());

            for i in 0..num_rows {
                let id = id_col.value(i).to_string();
                let distance = dist_col.map(|c| c.value(i)).unwrap_or(0.0);
                let smiles = smiles_col
                    .map(|c| c.value(i).to_string())
                    .unwrap_or_default();
                let formula = formula_col
                    .map(|c| c.value(i).to_string())
                    .unwrap_or_default();
                let title = title_col
                    .map(|c| c.value(i).to_string())
                    .unwrap_or_default();

                hits.push(VectorHit {
                    id,
                    distance,
                    smiles,
                    formula,
                    title,
                });
            }
        }

        Ok(hits)
    }

    async fn delete(&self, id: &str) -> Result<(), String> {
        let escaped_id = id.replace('\'', "''");
        self.table
            .delete(&format!("id = '{}'", escaped_id))
            .await
            .map_err(|e| format!("Failed to delete vector from LanceDB: {}", e))?;
        Ok(())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[tokio::test]
    async fn test_lance_vector_store_crud() {
        let temp_dir = std::env::temp_dir().join(format!(
            "test_lancedb_{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let uri = temp_dir.to_string_lossy().to_string();

        let dim = 8; // Small dimension for unit test
        let store = LanceVectorStore::open(&uri, dim)
            .await
            .expect("Failed to open LanceDB");

        let vec1 = vec![0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8];
        let meta1 = VectorMetadata {
            smiles: "c1ccccc1".to_string(),
            formula: "C6H6".to_string(),
            title: "Benzene".to_string(),
        };

        store
            .upsert("mol-1", &vec1, meta1)
            .await
            .expect("Upsert failed");

        let query = vec![0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8];
        let hits = store.search(&query, 5).await.expect("Search failed");

        assert_eq!(hits.len(), 1);
        assert_eq!(hits[0].id, "mol-1");
        assert_eq!(hits[0].smiles, "c1ccccc1");
        assert!(hits[0].distance < 0.001);

        // Delete test
        store.delete("mol-1").await.expect("Delete failed");
        let hits_after = store.search(&query, 5).await.expect("Search failed");
        assert!(hits_after.is_empty());

        let _ = std::fs::remove_dir_all(&temp_dir);
    }

    #[tokio::test]
    async fn test_molecular_fingerprint_search() {
        let temp_dir = std::env::temp_dir().join(format!(
            "test_fp_lancedb_{}",
            std::time::SystemTime::now()
                .duration_since(std::time::UNIX_EPOCH)
                .unwrap()
                .as_nanos()
        ));
        let uri = temp_dir.to_string_lossy().to_string();

        let store = LanceVectorStore::open_fingerprints(&uri)
            .await
            .expect("Failed to open fingerprint store");

        // Molecule 1: Ethanol (C-C-O)
        let mut mol1 = chemdraw_xcdx::Molecule::new();
        let a1 = mol1.add_atom("C", [0.0, 0.0]);
        let a2 = mol1.add_atom("C", [1.0, 0.0]);
        let a3 = mol1.add_atom("O", [2.0, 0.0]);
        mol1.add_bond(a1, a2, chemdraw_xcdx::BondType::Single);
        mol1.add_bond(a2, a3, chemdraw_xcdx::BondType::Single);

        store
            .upsert_molecule("mol-ethanol", &mol1, "Ethanol")
            .await
            .expect("Upsert ethanol failed");

        // Molecule 2: Benzene (6-membered ring)
        let mut mol2 = chemdraw_xcdx::Molecule::new();
        chemdraw_algorithms::stamp_ring(
            &mut mol2,
            [0.0, 0.0],
            chemdraw_algorithms::RingKind::Benzene,
            30.0,
        );
        store
            .upsert_molecule("mol-benzene", &mol2, "Benzene")
            .await
            .expect("Upsert benzene failed");

        // Query with Ethanol: should find Ethanol as top hit with minimum distance
        let hits = store
            .search_similar_molecules(&mol1, 5)
            .await
            .expect("Search failed");
        assert!(!hits.is_empty());
        assert_eq!(hits[0].id, "mol-ethanol");
        assert!(hits[0].distance < 0.001);

        let _ = std::fs::remove_dir_all(&temp_dir);
    }
}
