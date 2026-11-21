//! ChemDraw CDXML Format Parser & Serializer
//!
//! Fast, self-contained parser and serializer for ChemDraw CDXML document specifications,
//! color tables, graphic entities, reaction arrows, brackets, and authentic styles.

pub mod bioshape_organelles;
pub mod bioshape_parser;
pub mod bioshape_shapes;
pub mod element_parser;
pub mod gep_parser;
pub mod graphics_parser;
pub mod membrane;
pub mod molfile;
pub mod parser;
pub mod plasmid_parser;
pub mod settings;
pub mod tags;
pub mod text_parser;
pub mod tree;
pub mod xml_utils;

#[cfg(test)]
mod tests;

pub use molfile::{
    export_molfile_v2000, export_molfile_v3000, import_molfile_auto, import_molfile_v2000,
    import_molfile_v3000,
};
pub use parser::{parse_cdxml, parse_cdxml_document};
pub use crate::selection::{
    is_point_in_polygon, select_at_point, select_in_polygon, select_in_rect, translate_selection,
    translate_selection_in_molecule, SelectionResult,
};
pub use settings::{
    CdxmlBioSettings, CdxmlDisplayFlags, CdxmlDocumentSettings, CdxmlReactionSettings,
};
pub use crate::writer::{check_structure, to_cdxml, to_molfile};
pub use xml_utils::{extract_attr, find_tag_start, parse_text_spans_from_xml};
