//! CDXML Gel Electrophoresis (GEP Plate) Parser Facade
//!
//! Delegates `<gepplate>`, `<geplane>`, and `<gepband>` parsing to `cdxml/tags/tag_gep`.

pub use super::tags::tag_gep::parse_gep_plate;
