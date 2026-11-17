//! Tag Handler for Metadata Tags (`<annotation>`, `<objecttag>`, `<represent>`, `<chemicalproperty>`, `<marker>`)
//!
//! Captures non-geometric metadata annotations, property bindings, and positioning hints
//! while keeping core geometry rendering decoupled.

use crate::cdxml::tree::XmlNode;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct AnnotationMeta {
    pub keyword: String,
    pub content: String,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ObjectTagMeta {
    pub name: String,
    pub tag_type: String,
    pub positioning_type: Option<String>,
    pub positioning_offset: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct RepresentMeta {
    pub attribute: String,
    pub object_id: Option<usize>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct ChemicalPropertyMeta {
    pub prop_type: String,
    pub basis_objects: Vec<usize>,
}

pub fn parse_annotation(node: &XmlNode) -> Option<AnnotationMeta> {
    Some(AnnotationMeta {
        keyword: node.attr("Keyword")?.to_string(),
        content: node.attr("Content").unwrap_or("").to_string(),
    })
}

pub fn parse_objecttag(node: &XmlNode) -> ObjectTagMeta {
    ObjectTagMeta {
        name: node.attr("Name").unwrap_or("").to_string(),
        tag_type: node.attr("TagType").unwrap_or("Unknown").to_string(),
        positioning_type: node.attr("PositioningType").map(|s| s.to_string()),
        positioning_offset: node.attr("PositioningOffset").map(|s| s.to_string()),
    }
}

pub fn parse_represent(node: &XmlNode) -> Option<RepresentMeta> {
    Some(RepresentMeta {
        attribute: node.attr("attribute")?.to_string(),
        object_id: node.attr("object").and_then(|s| s.parse().ok()),
    })
}

pub fn parse_chemical_property(node: &XmlNode) -> ChemicalPropertyMeta {
    let basis_objects = node
        .attr("BasisObjects")
        .unwrap_or("")
        .split_whitespace()
        .filter_map(|s| s.parse().ok())
        .collect();
    ChemicalPropertyMeta {
        prop_type: node.attr("ChemicalPropertyType").unwrap_or("").to_string(),
        basis_objects,
    }
}
