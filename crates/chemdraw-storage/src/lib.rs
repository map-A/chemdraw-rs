//! ChemDraw-RS Hybrid Storage Engine over Canonical `XcdxDocument` (Layer 4b)
//!
//! Provides dual-engine persistence natively integrated with `chemdraw-xcdx`:
//! 1. SQLite (`rusqlite`) for 3-tier `document -> fragments -> reactions` indexing, `.xcdx` crash-recovery sessions, native XCDX templates/nicknames, and caches.
//! 2. LanceDB for embedded, serverless, high-performance multi-modal chemical vector retrieval (2048d ECFP4 & 768d embeddings).

pub mod db;
pub mod vector;

pub use db::{
    CustomTemplateRecord, Database, DocumentFragmentRecord, DocumentIndexRecord,
    DocumentReactionRecord, ElementRecord, NicknamePageResult, NicknameRecord, SessionDraftRecord,
};
pub use vector::{LanceVectorStore, VectorHit, VectorMetadata, VectorStore};
