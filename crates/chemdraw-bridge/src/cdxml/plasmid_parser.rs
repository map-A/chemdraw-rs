//! CDXML Plasmid Map and Region Parser Facade
//!
//! Delegates plasmid tag parsing to `cdxml/tags/tag_plasmid`.

pub use super::tags::tag_plasmid::{parse_plasmid_marker, parse_plasmid_region};
