//! CDXML Text Parser Compatibility Facade
//!
//! Delegates to dedicated modular tag handlers (`tags::tag_text`, `tags::tag_color`).

pub use super::tags::tag_color::calibrated_to_srgb;
pub use super::tags::tag_text::{
    atomic_number_to_symbol, infer_element_from_label, parse_text_spans_from_node,
    swap_right_justified_label,
};
