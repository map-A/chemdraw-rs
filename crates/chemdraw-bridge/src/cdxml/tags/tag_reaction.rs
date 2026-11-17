//! Tag Handler for `<scheme>` and `<step>`
//!
//! Parses multi-step chemical reaction schemes, reactants, products, reagents, and reaction arrows.

use crate::cdxml::tree::XmlNode;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct ReactionStepInfo {
    pub id: usize,
    pub reactants: Vec<usize>,
    pub products: Vec<usize>,
    pub arrows: Vec<usize>,
    pub objects_above_arrow: Vec<usize>,
    pub objects_below_arrow: Vec<usize>,
}

#[derive(Debug, Clone, Default, PartialEq, Eq, Serialize, Deserialize)]
pub struct ReactionSchemeInfo {
    pub id: usize,
    pub steps: Vec<ReactionStepInfo>,
}

fn parse_id_list(attr: Option<&str>) -> Vec<usize> {
    attr.unwrap_or("")
        .split_whitespace()
        .filter_map(|s| s.parse::<usize>().ok())
        .collect()
}

/// Parse a `<step ...>` node into structured reaction participant IDs
pub fn parse_reaction_step(node: &XmlNode) -> ReactionStepInfo {
    ReactionStepInfo {
        id: node.attr("id").and_then(|s| s.parse().ok()).unwrap_or(0),
        reactants: parse_id_list(node.attr("ReactionStepReactants")),
        products: parse_id_list(node.attr("ReactionStepProducts")),
        arrows: parse_id_list(node.attr("ReactionStepArrows")),
        objects_above_arrow: parse_id_list(node.attr("ReactionStepObjectsAboveArrow")),
        objects_below_arrow: parse_id_list(node.attr("ReactionStepObjectsBelowArrow")),
    }
}

/// Parse all `<scheme>` and `<step>` children inside a CDXML document tree
pub fn collect_reaction_schemes<'a>(root: &'a XmlNode<'a>) -> Vec<ReactionSchemeInfo> {
    let mut out = Vec::new();
    collect_recursive(root, &mut out);
    out
}

fn collect_recursive<'a>(node: &'a XmlNode<'a>, out: &mut Vec<ReactionSchemeInfo>) {
    if node.tag == "scheme" {
        let id = node.attr("id").and_then(|s| s.parse().ok()).unwrap_or(0);
        let steps = node
            .children
            .iter()
            .filter(|c| c.tag == "step")
            .map(parse_reaction_step)
            .collect();
        out.push(ReactionSchemeInfo { id, steps });
    } else {
        for child in &node.children {
            collect_recursive(child, out);
        }
    }
}
