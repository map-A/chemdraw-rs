//! ChemDraw CDXML Format Subsystem
//!
//! Submodules:
//! - `tree`: Lightweight zero-allocation XML tokenizer & AST node tree
//! - `helpers`: Coordinate, BBox, color lookup and Bezier conversion utilities
//! - `plasmid`: Circular plasmid map geometry & arrowhead barb generation
//! - `bioshape`: Cell membrane, Golgi, micelle, and endoplasmic reticulum bioshapes
//! - `text_parser`: RichText runs, subscript/superscript, and element formula parser
//! - `serializer`: Molecule -> CDXML writer
//! - `parser`: CDXML -> Molecule reader and recursive element traverser

pub mod bioshape;
pub mod embedded;
pub mod helpers;
pub mod parser;
pub mod plasmid;
pub mod serializer;
pub mod text_parser;
pub mod tree;

// Re-exports for backwards compatibility
pub use helpers::fade_color;
pub use parser::cdxml_to_molecule;
pub use serializer::molecule_to_cdxml;
