//! ChemDraw-RS Hybrid Storage Engine
//!
//! Provides dual-engine persistence:
//! 1. SQLite (`rusqlite`) for ACID metadata indexing, session recovery, user templates, and caches.
//! 2. LanceDB for embedded, serverless, high-performance multi-modal chemical vector retrieval.

pub mod db;
pub mod vector;

pub use db::{
    CustomTemplateRecord, Database, DocumentIndexRecord, ElementRecord, NicknamePageResult,
    NicknameRecord, SessionDraftRecord,
};
pub use vector::{LanceVectorStore, VectorHit, VectorMetadata, VectorStore};
