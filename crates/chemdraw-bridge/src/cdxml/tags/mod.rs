//! Modular Per-Tag CDXML Parsers and Render Adaptors
//!
//! Each CDXML tag resides in its own dedicated, cohesive file (<= 500 lines),
//! mapping 1:1 with the ChemDraw CDXML specification.

pub mod tag_arrow;
pub mod tag_bioshape;
pub mod tag_bond;
pub mod tag_border;
pub mod tag_bracket;
pub mod tag_color;
pub mod tag_crossing_bond;
pub mod tag_curve;
pub mod tag_embedded;
pub mod tag_font;
pub mod tag_fragment;
pub mod tag_gep;
pub mod tag_graphic;
pub mod tag_group;
pub mod tag_metadata;
pub mod tag_molecular_area;
pub mod tag_node;
pub mod tag_page;
pub mod tag_plasmid;
pub mod tag_reaction;
pub mod tag_span;
pub mod tag_table;
pub mod tag_text;
