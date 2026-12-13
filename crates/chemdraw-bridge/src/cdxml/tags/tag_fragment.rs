//! Tag Handler for `<fragment>` and `<group>`
//!
//! Manages hierarchical logical groupings, coordinate offsets (`BoundsInParent`),
//! sequence types (peptides, DNA, RNA), and Z-ordering layers.

use crate::cdxml::tree::XmlNode;

/// Context state accumulated when traversing hierarchical `<fragment>` or `<group>` trees
#[derive(Debug, Clone, Copy, PartialEq)]
pub struct ContainerContext {
    pub offset: [f32; 2],
    pub z_order: usize,
    pub is_integral: bool,
}

impl Default for ContainerContext {
    fn default() -> Self {
        Self {
            offset: [0.0, 0.0],
            z_order: 0,
            is_integral: false,
        }
    }
}

/// Update container context when entering a `<fragment>` or `<group>` node
pub fn update_container_context(node: &XmlNode, current: ContainerContext) -> ContainerContext {
    let mut updated = current;

    if let Some(bip) = node.attr("BoundsInParent") {
        let parts: Vec<f32> = bip
            .split_whitespace()
            .filter_map(|x| x.parse().ok())
            .collect();
        if parts.len() >= 2 {
            updated.offset[0] += parts[0];
            updated.offset[1] += parts[1];
        }
    }

    if let Some(z) = node.attr("Z").and_then(|s| s.parse::<usize>().ok()) {
        updated.z_order = z;
    }

    if node.tag == "group" && node.attr("Integral") == Some("yes") {
        updated.is_integral = true;
    }

    updated
}
