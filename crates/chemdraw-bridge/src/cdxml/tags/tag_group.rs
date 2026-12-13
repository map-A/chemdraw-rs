//! Tag Handler for `<group>`
//!
//! Manages logical CAD object groups (`<group id="..." BoundingBox="..." Integral="yes|no" Z="...">`),
//! propagating relative coordinate offsets and group Z-layer ordering during traversal.

use super::tag_fragment::{ContainerContext, update_container_context};
use crate::cdxml::tree::XmlNode;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct GroupInfo {
    pub id: usize,
    pub integral: bool,
    pub z_order: usize,
    pub offset: [f32; 2],
}

/// Extract `<group>` metadata and updated hierarchy context
pub fn parse_group_node(
    node: &XmlNode,
    current: ContainerContext,
) -> (GroupInfo, ContainerContext) {
    let updated = update_container_context(node, current);
    let id = node
        .attr("id")
        .and_then(|s| s.parse::<usize>().ok())
        .unwrap_or(0);
    let info = GroupInfo {
        id,
        integral: updated.is_integral,
        z_order: updated.z_order,
        offset: updated.offset,
    };
    (info, updated)
}
