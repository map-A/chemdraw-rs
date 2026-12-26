//! Authoritative `XcdxCommand` Algebraic Sum Type & Execution Kernel
//!
//! Every creation, topology modification, CAD graphic addition, spatial transform,
//! 2D clean-up, and document style mutation over `XcdxDocument` executes here and
//! emits a minimal, reversible `XcdxDiff` (`O(|dirty_fragments|)`).

use crate::diff::{
    DocConfigMutation, FragmentMutation, GraphicMutation, TranslationDelta, XcdxDiff,
    compute_document_bounds,
};
use chemdraw_algorithms::{
    CleanUpOptions, cleanup_molecule_2d, generate_3d_coordinates, refresh_xcdx_derived_metadata,
};
use chemdraw_bridge::chemistry::{rotate_atoms_3d_deltas, snap_bond_endpoint};
use chemdraw_bridge::editor::tools::{ChemToolPayload, TextOperationPayload, apply_chem_tool};
use chemdraw_bridge::history::TransactionOp;
use chemdraw_bridge::selection::{AlignmentMode, DistributionMode};
use chemdraw_bridge::structures::{
    StructureTarget, apply_structure_to_molecule, calculate_optimal_sprout_angle,
    flip_graphic_entity_in_place, remap_graphic_colors, set_graphic_id, stamp_cdxml_into_document,
    transform_graphic_entity_in_place,
};
use chemdraw_codecs::{
    XcdxFormatKind, compile_cdxml_doc_to_xcdx, compile_xcdx_to_cdxml_doc, import_bytes_to_xcdx,
};
use chemdraw_render::color::resolve_cdxml_color;
use chemdraw_xcdx::{
    ArrowType, Atom, Bond, BondType, BracketType, ChemicalStyle, DrawingBracket, DrawingShape,
    ElementGroup, GraphicEntity, Molecule, PageSetup, ReactionArrow, Selectable, TextAnnotation,
    TextRun, TextSpan, XcdxDocument, XcdxFragment, XcdxGraphicNode, XcdxRenderTheme,
    compute_molecule_tight_bbox, parse_formula_to_text_spans,
};
use serde::{Deserialize, Serialize};
use std::collections::{BTreeSet, HashMap, HashSet};

/// Unified authoritative editing & creation command contract over `XcdxDocument`.
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "cmd", content = "args")]
pub enum XcdxCommand {
    // --- 1. Chemical Topology ---
    AddAtom {
        element: String,
        pos: [f32; 2],
        #[serde(default)]
        charge: i8,
        #[serde(default)]
        isotope: Option<u16>,
    },
    SetAtomProps {
        atom_id: usize,
        #[serde(default)]
        element: Option<String>,
        #[serde(default)]
        charge: Option<i8>,
        #[serde(default)]
        isotope: Option<Option<u16>>,
        #[serde(default)]
        radical: Option<bool>,
        #[serde(default)]
        custom_label: Option<Option<String>>,
    },
    ApplyAtomSymbol {
        atom_id: usize,
        symbol: String,
    },
    AddOrCycleBond {
        #[serde(default)]
        start_atom_id: Option<usize>,
        start_pos: [f32; 2],
        #[serde(default)]
        end_atom_id: Option<usize>,
        end_pos: [f32; 2],
        #[serde(default = "default_single_bond")]
        bond_type: BondType,
    },
    ModifyBond {
        bond_id: usize,
        bond_type: BondType,
        #[serde(default)]
        swap_direction: bool,
    },
    SproutBond {
        atom_id: usize,
        #[serde(default = "default_single_bond")]
        bond_type: BondType,
        #[serde(default = "default_carbon")]
        element: String,
        #[serde(default)]
        angle_rad: Option<f32>,
    },
    PlaceStructure {
        tool_id: String,
        target: StructureTarget,
        #[serde(default)]
        rotation_rad: Option<f32>,
        #[serde(default)]
        scale: Option<f32>,
    },
    GrowChain {
        chain_type: String,
        start_pos: [f32; 2],
        cursor_pos: [f32; 2],
        #[serde(default)]
        attach_atom_id: Option<usize>,
    },
    ApplyChemTool {
        payload: ChemToolPayload,
    },
    StampCdxmlTemplate {
        cdxml: String,
        center: [f32; 2],
        #[serde(default)]
        angle_rad: f32,
        #[serde(default = "default_scale_one")]
        scale: f32,
        #[serde(default)]
        normalize_bond_length: bool,
        #[serde(default = "default_true_bool")]
        create_group: bool,
    },
    PasteContent {
        content: String,
        #[serde(default)]
        target_pos: Option<[f32; 2]>,
    },
    JoinAtoms {
        atom_a: usize,
        atom_b: usize,
    },
    RemoveEntities {
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        bond_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
    },

    // --- 2. CAD Graphics & Typography ---
    AddGraphic {
        entity: GraphicEntity,
        #[serde(default)]
        z_index: Option<usize>,
        #[serde(default)]
        stroke_color: Option<String>,
        #[serde(default)]
        fill_color: Option<String>,
    },
    UpdateGraphic {
        id: usize,
        entity: GraphicEntity,
    },
    UpsertTextBox {
        #[serde(default)]
        id: Option<usize>,
        pos: [f32; 2],
        text: String,
        #[serde(default)]
        font_family: Option<String>,
        #[serde(default)]
        font_size: Option<f32>,
        #[serde(default)]
        bold: bool,
        #[serde(default)]
        italic: bool,
        #[serde(default)]
        underline: bool,
        #[serde(default)]
        subscript: bool,
        #[serde(default)]
        superscript: bool,
        #[serde(default)]
        formula_mode: bool,
        #[serde(default)]
        justification: Option<String>,
        #[serde(default)]
        color: Option<String>,
        #[serde(default)]
        line_height_pt: Option<f32>,
        #[serde(default)]
        max_width: Option<f32>,
        #[serde(default)]
        rotation_deg: Option<f32>,
        #[serde(default)]
        runs: Option<Vec<TextRun>>,
    },
    GroupEntities {
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        bond_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        arrow_ids: Vec<usize>,
        #[serde(default)]
        bracket_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
        #[serde(default)]
        group_type: Option<String>,
    },
    UngroupEntities {
        group_ids: Vec<usize>,
    },
    ReorderZ {
        entity_ids: Vec<usize>,
        bring_to_front: bool,
    },

    // --- 3. Spatial Transforms & 2D Clean-Up ---
    TranslateEntities {
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        bond_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
        dx: f32,
        dy: f32,
    },
    TransformEntities {
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        bond_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
        angle_rad: f32,
        scale: f32,
        #[serde(default)]
        flip_x: bool,
        #[serde(default)]
        flip_y: bool,
    },
    RotateAtoms3D {
        selected_atom_ids: Vec<usize>,
        yaw_rad: f32,
        pitch_rad: f32,
    },
    AlignEntities {
        mode: String,
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
    },
    DistributeEntities {
        mode: String,
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
    },
    CenterOnPage {
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        bond_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
    },
    ClearDocument,
    AddFrame {
        frame_type: String,
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        bond_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
        #[serde(default)]
        color: Option<String>,
    },
    FlattenEntities {
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
    },
    PatchSelectionStyle {
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        bond_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
        #[serde(default)]
        text_ids: Vec<usize>,
        #[serde(default)]
        color: Option<String>,
        #[serde(default)]
        fill_color: Option<String>,
        #[serde(default)]
        font_family: Option<String>,
        #[serde(default)]
        font_size: Option<f32>,
        #[serde(default)]
        bold: Option<bool>,
        #[serde(default)]
        italic: Option<bool>,
        #[serde(default)]
        underline: Option<bool>,
        #[serde(default)]
        subscript: Option<bool>,
        #[serde(default)]
        superscript: Option<bool>,
        #[serde(default)]
        alignment: Option<String>,
        #[serde(default)]
        line_height_pt: Option<f32>,
        #[serde(default)]
        max_width: Option<f32>,
        #[serde(default)]
        rotation_deg: Option<f32>,
        #[serde(default)]
        stroke_style: Option<String>,
        #[serde(default)]
        arrowhead_end: Option<String>,
        #[serde(default)]
        fill_style: Option<String>,
        #[serde(default)]
        line_width: Option<f32>,
    },
    CleanUp2D {
        #[serde(default)]
        fragment_ids: Option<Vec<usize>>,
        #[serde(default)]
        target_bond_length: Option<f32>,
    },

    // --- 4. Document & Style Settings ---
    SetPageSetup {
        page_setup: PageSetup,
    },
    ApplyStyle {
        style: ChemicalStyle,
        #[serde(default)]
        theme: Option<XcdxRenderTheme>,
    },
    ApplyStructureAction {
        action: String,
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        bond_ids: Vec<usize>,
        #[serde(default)]
        extra: Option<String>,
    },
    SetAtomExtendedProps {
        atom_id: usize,
        #[serde(default)]
        element: Option<String>,
        #[serde(default)]
        charge: Option<i8>,
        #[serde(default)]
        isotope: Option<Option<u16>>,
        #[serde(default)]
        radical: Option<bool>,
        #[serde(default)]
        explicit_hydrogens: Option<Option<u8>>,
        #[serde(default)]
        custom_label: Option<Option<String>>,
        #[serde(default)]
        substituents: Option<Option<String>>,
        #[serde(default)]
        free_sites: Option<Option<u8>>,
        #[serde(default)]
        ring_bond_count: Option<Option<String>>,
        #[serde(default)]
        unsaturation: Option<Option<String>>,
        #[serde(default)]
        abnormal_valence: Option<bool>,
        #[serde(default)]
        enhanced_stereo: Option<Option<String>>,
        #[serde(default)]
        stereo_group: Option<Option<u32>>,
        #[serde(default)]
        reaction_change: Option<Option<String>>,
        #[serde(default)]
        reaction_stereo: Option<Option<String>>,
        #[serde(default)]
        isotopic_abundance: Option<Option<String>>,
        #[serde(default)]
        color: Option<String>,
    },
    SetBondProps {
        bond_id: usize,
        #[serde(default)]
        bond_type: Option<BondType>,
        #[serde(default)]
        swap_direction: bool,
        #[serde(default)]
        stereo: Option<Option<String>>,
        #[serde(default)]
        topology: Option<Option<String>>,
        #[serde(default)]
        reaction_center: Option<Option<String>>,
        #[serde(default)]
        double_position: Option<Option<String>>,
        #[serde(default)]
        line_width: Option<f32>,
        #[serde(default)]
        color: Option<String>,
    },
    UpdateBracketProps {
        id: usize,
        #[serde(default)]
        bracket_type: Option<String>,
        #[serde(default)]
        subscript: Option<Option<String>>,
        #[serde(default)]
        usage: Option<String>,
        #[serde(default)]
        repeat_pattern: Option<String>,
        #[serde(default)]
        flip_type: Option<String>,
        #[serde(default)]
        color: Option<String>,
    },
    UpdateArrowProps {
        id: usize,
        #[serde(default)]
        arrow_type: Option<String>,
        #[serde(default)]
        stroke_width: Option<f32>,
        #[serde(default)]
        dashed: Option<bool>,
        #[serde(default)]
        head_size: Option<f32>,
        #[serde(default)]
        head_width: Option<f32>,
        #[serde(default)]
        angular_size: Option<Option<f32>>,
        #[serde(default)]
        color: Option<String>,
    },
    UpdateShapeProps {
        id: usize,
        #[serde(default)]
        stroke_color: Option<String>,
        #[serde(default)]
        fill_color: Option<String>,
        #[serde(default)]
        line_width: Option<f32>,
        #[serde(default)]
        dashed: Option<bool>,
        #[serde(default)]
        corner_radius: Option<Option<f32>>,
    },
    SetDocumentExtra {
        key: String,
        #[serde(default)]
        value: Option<serde_json::Value>,
    },

    // --- 5. Scoped Legacy TransactionOp Bridge ---
    LegacyTransactionOp {
        op: TransactionOp,
    },
}

fn default_carbon() -> String {
    "C".to_string()
}

fn default_single_bond() -> BondType {
    BondType::Single
}

fn default_scale_one() -> f32 {
    1.0
}

fn default_true_bool() -> bool {
    true
}

#[derive(Debug, Clone, Default)]
pub struct CommandEffectMeta {
    pub added_atom_ids: Vec<usize>,
    pub added_bond_ids: Vec<usize>,
    pub modified_atom_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
    pub added_graphic_ids: Vec<usize>,
    pub modified_graphic_ids: Vec<usize>,
    pub added_text_ids: Vec<usize>,
    pub modified_text_ids: Vec<usize>,
    pub changed_count: usize,
}

fn parse_color_rgb(raw: &str) -> Option<[f32; 3]> {
    let s = raw.trim();
    if s.is_empty() || s.eq_ignore_ascii_case("none") || s.eq_ignore_ascii_case("transparent") {
        return None;
    }
    if let Some(hex) = s.strip_prefix('#') {
        let b = hex.as_bytes();
        let (r, g, bl) = match b.len() {
            3 => (
                u8::from_str_radix(&hex[0..1].repeat(2), 16).ok()?,
                u8::from_str_radix(&hex[1..2].repeat(2), 16).ok()?,
                u8::from_str_radix(&hex[2..3].repeat(2), 16).ok()?,
            ),
            6 | 8 => {
                if b.len() == 8 && u8::from_str_radix(&hex[6..8], 16).ok()? == 0 {
                    return None;
                }
                (
                    u8::from_str_radix(&hex[0..2], 16).ok()?,
                    u8::from_str_radix(&hex[2..4], 16).ok()?,
                    u8::from_str_radix(&hex[4..6], 16).ok()?,
                )
            }
            _ => return None,
        };
        return Some([r as f32 / 255.0, g as f32 / 255.0, bl as f32 / 255.0]);
    }
    if let Some(inner) = s
        .strip_prefix("rgba(")
        .or_else(|| s.strip_prefix("rgb("))
        .and_then(|rest| rest.strip_suffix(')'))
    {
        let parts: Vec<f32> = inner
            .split(',')
            .filter_map(|p| p.trim().parse::<f32>().ok())
            .collect();
        if parts.len() >= 3 {
            if parts.len() >= 4 && parts[3] <= 0.01 {
                return None;
            }
            return Some([
                (parts[0] / 255.0).clamp(0.0, 1.0),
                (parts[1] / 255.0).clamp(0.0, 1.0),
                (parts[2] / 255.0).clamp(0.0, 1.0),
            ]);
        }
    }
    None
}

fn rgb_to_hex(rgb: [f32; 3]) -> String {
    let r = (rgb[0].clamp(0.0, 1.0) * 255.0).round() as u8;
    let g = (rgb[1].clamp(0.0, 1.0) * 255.0).round() as u8;
    let b = (rgb[2].clamp(0.0, 1.0) * 255.0).round() as u8;
    format!("#{:02x}{:02x}{:02x}", r, g, b)
}

fn ensure_palette_color_idx(palette: &mut Vec<[f32; 3]>, color_str: &str) -> Option<usize> {
    let rgb = parse_color_rgb(color_str)?;
    ensure_palette_rgb_idx(palette, rgb)
}

fn ensure_palette_rgb_idx(palette: &mut Vec<[f32; 3]>, rgb: [f32; 3]) -> Option<usize> {
    if rgb[0] < 1e-3 && rgb[1] < 1e-3 && rgb[2] < 1e-3 {
        return Some(0);
    }
    if rgb[0] > 0.999 && rgb[1] > 0.999 && rgb[2] > 0.999 {
        return Some(1);
    }
    if let Some(pos) = palette.iter().position(|c| {
        (c[0] - rgb[0]).abs() < 4e-3 && (c[1] - rgb[1]).abs() < 4e-3 && (c[2] - rgb[2]).abs() < 4e-3
    }) {
        return Some(pos + 2);
    }
    palette.push(rgb);
    Some(palette.len() + 1)
}

fn resolve_entity_stroke_fill_hexes(
    entity: &GraphicEntity,
    palette: &[[f32; 3]],
) -> (Option<String>, Option<String>) {
    let (c_idx, f_idx) = match entity {
        GraphicEntity::Line { color_idx, .. }
        | GraphicEntity::Arc { color_idx, .. }
        | GraphicEntity::Polygon { color_idx, .. }
        | GraphicEntity::Lobe { color_idx, .. }
        | GraphicEntity::Table { color_idx, .. }
        | GraphicEntity::Bracket { color_idx, .. } => (*color_idx, None),
        GraphicEntity::Arrow {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Circle {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Oval {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Rectangle {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Curve {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Path {
            color_idx,
            fill_color_idx,
            ..
        } => (*color_idx, *fill_color_idx),
        GraphicEntity::TextBox { spans, .. } => (spans.first().and_then(|s| s.color_idx), None),
        GraphicEntity::PlasmidMap { .. } | GraphicEntity::Image { .. } => (None, None),
    };
    let stroke = resolve_cdxml_color(c_idx, palette)
        .map(rgb_to_hex)
        .or_else(|| Some("#000000".to_string()));
    let fill = resolve_cdxml_color(f_idx, palette).map(rgb_to_hex);
    (stroke, fill)
}

fn selection_bounds_in_doc(
    doc: &XcdxDocument,
    atom_ids: &[usize],
    bond_ids: &[usize],
    graphic_ids: &[usize],
    text_ids: &[usize],
) -> Option<[f32; 4]> {
    let mut atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
    if !bond_ids.is_empty() {
        let bset: HashSet<usize> = bond_ids.iter().copied().collect();
        for frag in &doc.topology.fragments {
            for b in &frag.molecule.bonds {
                if bset.contains(&b.id) {
                    atom_set.insert(b.source);
                    atom_set.insert(b.target);
                }
            }
        }
    }
    let gset: HashSet<usize> = graphic_ids.iter().copied().collect();
    let tset: HashSet<usize> = text_ids.iter().copied().collect();

    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    let mut expand = |b: [f32; 4]| {
        if b[0].is_finite() && b[1].is_finite() && b[2].is_finite() && b[3].is_finite() {
            min_x = min_x.min(b[0]).min(b[2]);
            min_y = min_y.min(b[1]).min(b[3]);
            max_x = max_x.max(b[0]).max(b[2]);
            max_y = max_y.max(b[1]).max(b[3]);
        }
    };
    for frag in &doc.topology.fragments {
        for a in &frag.molecule.atoms {
            if atom_set.contains(&a.id) {
                expand([a.pos[0], a.pos[1], a.pos[0], a.pos[1]]);
            }
        }
    }
    for node in &doc.graphics.nodes {
        if gset.contains(&node.id) {
            expand(node.bbox);
        }
    }
    for tb in &doc.graphics.text_boxes {
        if tset.contains(&tb.entity_id()) {
            expand(tb.bounding_box());
        }
    }
    if min_x.is_finite() && max_x.is_finite() {
        Some([min_x, min_y, max_x, max_y])
    } else {
        None
    }
}

/// Convert legacy `ReactionArrow` directly to `GraphicEntity::Arrow` without XML roundtrip.
fn arrow_to_graphic_entity(id: usize, a: &ReactionArrow) -> GraphicEntity {
    let arrow_type = match a.arrow_type.to_ascii_lowercase().as_str() {
        "equilibrium" => ArrowType::Equilibrium,
        "resonance" => ArrowType::Resonance,
        "retrosynthetic" | "retro" => ArrowType::Retrosynthetic,
        "hollow" => ArrowType::Hollow,
        "half_left" | "fishhook_left" => ArrowType::HalfLeft,
        "half_right" | "fishhook_right" => ArrowType::HalfRight,
        "no_head" | "line" => ArrowType::NoHead,
        _ => ArrowType::Full,
    };
    GraphicEntity::Arrow {
        id,
        start: a.start_pos,
        end: a.end_pos,
        arrow_type,
        head_size: a.head_size.unwrap_or(1000.0),
        stroke_width: a.line_width.unwrap_or(1.0),
        dashed: a.stroke_style.as_deref() == Some("dashed"),
        color_idx: Some(0),
        fill_color_idx: None,
        shaft_spacing: None,
        head_width: a.head_width.or(Some(250.0)),
        head_center_size: a.head_center_size.or(Some(875.0)),
        center: None,
        angular_size: None,
    }
}

fn bracket_to_graphic_entity(id: usize, b: &DrawingBracket) -> GraphicEntity {
    let bracket_type = match b.bracket_type.to_ascii_lowercase().as_str() {
        "round" | "parenthesis" | "parentheses" => BracketType::Round,
        "curly" | "brace" | "braces" => BracketType::Curly,
        _ => BracketType::Square,
    };
    let bounds = [
        b.start_pos[0].min(b.end_pos[0]),
        b.start_pos[1].min(b.end_pos[1]),
        b.start_pos[0].max(b.end_pos[0]),
        b.start_pos[1].max(b.end_pos[1]),
    ];
    GraphicEntity::Bracket {
        id,
        bounds,
        bracket_type,
        charge_label: b.subscript.clone(),
        color_idx: Some(0),
        lip_size: None,
        single_sided: false,
    }
}

fn shape_to_graphic_entity(
    id: usize,
    s: &DrawingShape,
    palette: &mut Vec<[f32; 3]>,
) -> GraphicEntity {
    let min_x = s.start_pos[0].min(s.end_pos[0]);
    let min_y = s.start_pos[1].min(s.end_pos[1]);
    let max_x = s.start_pos[0].max(s.end_pos[0]);
    let max_y = s.start_pos[1].max(s.end_pos[1]);
    let dashed = s.line_style.as_deref() == Some("dashed");
    let sw = s.line_width.unwrap_or(1.0).max(0.8);
    let stroke_idx = s
        .stroke_color
        .as_deref()
        .and_then(|c| ensure_palette_color_idx(palette, c))
        .or(Some(0));
    let fill_idx = s
        .fill_color
        .as_deref()
        .and_then(|c| ensure_palette_color_idx(palette, c));
    let filled = fill_idx.is_some();
    match s.shape_type.to_ascii_lowercase().as_str() {
        "line" => GraphicEntity::Line {
            id,
            start: s.start_pos,
            end: s.end_pos,
            stroke_width: sw,
            dashed,
            color_idx: stroke_idx,
        },
        "circle" => {
            let cx = (min_x + max_x) * 0.5;
            let cy = (min_y + max_y) * 0.5;
            let r = ((max_x - min_x).hypot(max_y - min_y) * 0.5).max(2.0);
            GraphicEntity::Circle {
                id,
                center: [cx, cy],
                radius: r,
                stroke_width: sw,
                filled,
                dashed,
                color_idx: stroke_idx,
                fill_color_idx: fill_idx,
            }
        }
        "oval" | "ellipse" => GraphicEntity::Oval {
            id,
            center: [(min_x + max_x) * 0.5, (min_y + max_y) * 0.5],
            radius_x: ((max_x - min_x) * 0.5).max(2.0),
            radius_y: ((max_y - min_y) * 0.5).max(2.0),
            stroke_width: sw,
            filled,
            dashed,
            color_idx: stroke_idx,
            fill_color_idx: fill_idx,
            shaded: s.fill_type.as_deref() == Some("shaded"),
            rotation: 0.0,
            basis_u: None,
            basis_v: None,
        },
        _ => GraphicEntity::Rectangle {
            id,
            bounds: [min_x, min_y, max_x, max_y],
            stroke_width: sw,
            filled,
            dashed,
            color_idx: stroke_idx,
            fill_color_idx: fill_idx,
            corner_radius: s.corner_radius.or_else(|| {
                if s.shape_type.contains("round") {
                    Some(6.0)
                } else {
                    None
                }
            }),
            shaded: s.fill_type.as_deref() == Some("shaded"),
            shadow_size: None,
            shadow_dir: None,
        },
    }
}

#[allow(clippy::too_many_arguments)]
fn build_textbox_spans(
    text: &str,
    runs: Option<&[TextRun]>,
    font_family: Option<&str>,
    default_size: f32,
    bold: bool,
    italic: bool,
    underline: bool,
    subscript: bool,
    superscript: bool,
    formula_mode: bool,
    default_color_idx: Option<usize>,
    palette: &mut Vec<[f32; 3]>,
) -> Vec<TextSpan> {
    if let Some(rich) = runs
        && !rich.is_empty()
    {
        return rich
            .iter()
            .map(|r| TextSpan {
                text: r.text.clone(),
                font_family: r
                    .font_family
                    .clone()
                    .or_else(|| font_family.map(|s| s.to_string()))
                    .or_else(|| Some("Arial".to_string())),
                font_size: r.font_size.unwrap_or(default_size),
                is_subscript: r.subscript.unwrap_or(false),
                is_superscript: r.superscript.unwrap_or(false),
                is_bold: r.bold.unwrap_or(bold),
                is_italic: r.italic.unwrap_or(italic),
                is_underline: r.underline.unwrap_or(underline),
                color_idx: r
                    .color
                    .as_deref()
                    .and_then(|c| ensure_palette_color_idx(palette, c))
                    .or(default_color_idx),
            })
            .collect();
    }
    if formula_mode {
        return parse_formula_to_text_spans(
            text,
            Some(font_family.unwrap_or("Arial").to_string()),
            default_size,
            bold,
            italic,
            underline,
            default_color_idx,
        );
    }
    vec![TextSpan {
        text: text.to_string(),
        font_family: Some(font_family.unwrap_or("Arial").to_string()),
        font_size: default_size,
        is_subscript: subscript,
        is_superscript: superscript,
        is_bold: bold,
        is_italic: italic,
        is_underline: underline,
        color_idx: default_color_idx,
    }]
}

fn text_annotation_to_textbox(
    id: usize,
    t: &TextAnnotation,
    default_size: f32,
    palette: &mut Vec<[f32; 3]>,
) -> GraphicEntity {
    let color_idx = t
        .color
        .as_deref()
        .and_then(|c| ensure_palette_color_idx(palette, c))
        .or(Some(0));
    let fsz = t.font_size.unwrap_or(default_size);
    let spans = build_textbox_spans(
        &t.text,
        t.runs.as_deref(),
        t.font_family.as_deref(),
        fsz,
        t.bold.unwrap_or(false),
        t.italic.unwrap_or(false),
        false,
        false,
        false,
        t.format.as_deref() == Some("formula"),
        color_idx,
        palette,
    );
    GraphicEntity::TextBox {
        id,
        pos: t.pos,
        spans,
        bounding_box: t.bounding_box,
        justification: t.alignment.clone(),
        rotation_deg: t.rotation_angle.unwrap_or(0.0),
        line_height_pt: t.line_spacing.map(|ls| (ls * fsz).max(4.0)),
        max_width: t.max_width,
    }
}

fn refresh_atom_label_spans(atom: &mut Atom, font_size: f32) {
    let sym = atom
        .custom_label
        .clone()
        .unwrap_or_else(|| atom.element_enum().symbol().to_string());
    if sym == "C"
        && atom.charge == 0
        && atom.isotope.is_none()
        && !atom.has_radical
        && atom.custom_label.is_none()
    {
        if atom.external_connection_type.as_deref() != Some("Terminus") {
            atom.visible = true;
        }
        atom.formatted_spans.clear();
        atom.label_bbox = None;
        return;
    }
    atom.visible = true;
    let mut spans = Vec::new();
    if let Some(iso) = atom.isotope {
        spans.push(TextSpan {
            text: iso.to_string(),
            font_family: Some("Arial".to_string()),
            font_size,
            is_subscript: false,
            is_superscript: true,
            is_bold: false,
            is_italic: false,
            is_underline: false,
            color_idx: Some(0),
        });
    }
    spans.push(TextSpan {
        text: sym,
        font_family: Some("Arial".to_string()),
        font_size,
        is_subscript: false,
        is_superscript: false,
        is_bold: false,
        is_italic: false,
        is_underline: false,
        color_idx: Some(0),
    });
    if atom.charge != 0 {
        let ch_txt = match atom.charge {
            1 => "+".to_string(),
            -1 => "−".to_string(),
            c if c > 1 => format!("{}+", c),
            c => format!("{}−", c.abs()),
        };
        spans.push(TextSpan {
            text: ch_txt,
            font_family: Some("Arial".to_string()),
            font_size,
            is_subscript: false,
            is_superscript: true,
            is_bold: false,
            is_italic: false,
            is_underline: false,
            color_idx: Some(0),
        });
    }
    atom.formatted_spans = spans;
    atom.label_pos = Some([atom.pos[0] - 3.5, atom.pos[1] + 3.5]);
    atom.label_bbox = Some([
        atom.pos[0] - 6.0,
        atom.pos[1] - 6.0,
        atom.pos[0] + 8.0,
        atom.pos[1] + 6.0,
    ]);
}

/// Snapshot diff helper for multi-fragment operations (computes minimal Added/Removed/Updated mutations).
fn diff_fragments(
    before: &[chemdraw_xcdx::XcdxFragment],
    after: &[chemdraw_xcdx::XcdxFragment],
) -> Vec<FragmentMutation> {
    let before_map: HashMap<usize, (usize, &chemdraw_xcdx::XcdxFragment)> = before
        .iter()
        .enumerate()
        .map(|(i, f)| (f.fragment_id, (i, f)))
        .collect();
    let after_map: HashMap<usize, (usize, &chemdraw_xcdx::XcdxFragment)> = after
        .iter()
        .enumerate()
        .map(|(i, f)| (f.fragment_id, (i, f)))
        .collect();

    let mut mutations = Vec::new();
    for (idx, bfrag) in before.iter().enumerate() {
        if !after_map.contains_key(&bfrag.fragment_id) {
            mutations.push(FragmentMutation::Removed {
                index: idx,
                fragment: bfrag.clone(),
            });
        }
    }
    for (idx, afrag) in after.iter().enumerate() {
        match before_map.get(&afrag.fragment_id) {
            None => {
                mutations.push(FragmentMutation::Added {
                    index: idx,
                    fragment: afrag.clone(),
                });
            }
            Some((_, bfrag)) => {
                if *bfrag != afrag {
                    mutations.push(FragmentMutation::Updated {
                        fragment_id: afrag.fragment_id,
                        before: (*bfrag).clone(),
                        after: afrag.clone(),
                    });
                }
            }
        }
    }
    mutations
}

/// Execute `cmd` authoritatively on `doc`, returning `(XcdxDiff, CommandEffectMeta)`.
pub fn execute_command(
    doc: &mut XcdxDocument,
    cmd: XcdxCommand,
    tx_group_id: Option<String>,
) -> Result<(XcdxDiff, CommandEffectMeta), String> {
    doc.sync_id_counters();
    let prev_next_id = doc.next_entity_id;
    let prev_next_z = doc.next_z_index;
    let bl = doc.effective_bond_length();
    let font_size = doc.document.style.atom_font_size.max(8.0);

    let mut diff = XcdxDiff::empty(doc, "command");
    diff.tx_group_id = tx_group_id;
    let mut meta = CommandEffectMeta::default();

    match cmd {
        XcdxCommand::AddAtom {
            element,
            pos,
            charge,
            isotope,
        } => {
            diff.label = "AddAtom".to_string();
            let mut mol = Molecule::new();
            let aid = mol.add_atom(element.as_str(), pos);
            if let Some(atom) = mol.get_atom_mut(aid) {
                atom.charge = charge;
                atom.isotope = isotope;
                refresh_atom_label_spans(atom, font_size);
            }
            let (_, new_atoms, _) = doc.insert_isolated_fragment(mol);
            let idx = doc.topology.fragments.len() - 1;
            diff.fragments.push(FragmentMutation::Added {
                index: idx,
                fragment: doc.topology.fragments[idx].clone(),
            });
            meta.added_atom_ids = new_atoms;
        }

        XcdxCommand::SetAtomProps {
            atom_id,
            element,
            charge,
            isotope,
            radical,
            custom_label,
        } => {
            diff.label = "SetAtomProps".to_string();
            let fidx = doc
                .topology
                .find_atom_fragment_index(atom_id)
                .ok_or_else(|| format!("Atom {} not found", atom_id))?;
            let before = doc.topology.fragments[fidx].clone();
            if let Some(atom) = doc.topology.fragments[fidx].molecule.get_atom_mut(atom_id) {
                if let Some(el) = element {
                    atom.element = el;
                }
                if let Some(ch) = charge {
                    atom.charge = ch;
                }
                if let Some(iso) = isotope {
                    atom.isotope = iso;
                }
                if let Some(rad) = radical {
                    atom.has_radical = rad;
                }
                if let Some(lbl) = custom_label {
                    atom.custom_label = lbl;
                }
                refresh_atom_label_spans(atom, font_size);
            }
            doc.topology.fragments[fidx].recompute_bbox();
            let after = doc.topology.fragments[fidx].clone();
            diff.fragments.push(FragmentMutation::Updated {
                fragment_id: after.fragment_id,
                before,
                after,
            });
            meta.modified_atom_ids.push(atom_id);
        }

        XcdxCommand::ApplyAtomSymbol { atom_id, symbol } => {
            diff.label = "ApplyAtomSymbol".to_string();
            let fidx = doc
                .topology
                .find_atom_fragment_index(atom_id)
                .ok_or_else(|| format!("Atom {} not found", atom_id))?;
            let before = doc.topology.fragments[fidx].clone();
            let res = apply_chem_tool(
                &mut doc.topology.fragments[fidx].molecule,
                ChemToolPayload::ApplySymbol { atom_id, symbol },
                bl,
            )?;
            doc.topology.fragments[fidx].recompute_bbox();
            let after = doc.topology.fragments[fidx].clone();
            diff.fragments.push(FragmentMutation::Updated {
                fragment_id: after.fragment_id,
                before,
                after,
            });
            meta.modified_atom_ids = res.modified_atom_ids;
        }

        XcdxCommand::AddOrCycleBond {
            start_atom_id,
            start_pos,
            end_atom_id,
            end_pos,
            bond_type,
        } => {
            diff.label = "AddOrCycleBond".to_string();
            match (start_atom_id, end_atom_id) {
                (Some(a1), Some(a2)) if a1 != a2 => {
                    // Check if bond already exists in same fragment -> cycle order
                    if let Some(fi) = doc.topology.find_atom_fragment_index(a1)
                        && doc.topology.find_atom_fragment_index(a2) == Some(fi)
                        && let Some(existing_bid) = doc.topology.fragments[fi]
                            .molecule
                            .bonds
                            .iter()
                            .find(|b| {
                                (b.source == a1 && b.target == a2)
                                    || (b.source == a2 && b.target == a1)
                            })
                            .map(|b| b.id)
                    {
                        let before = doc.topology.fragments[fi].clone();
                        if let Some(b) = doc.topology.fragments[fi]
                            .molecule
                            .get_bond_mut(existing_bid)
                        {
                            b.bond_type = match b.bond_type {
                                BondType::Single => BondType::Double,
                                BondType::Double => BondType::Triple,
                                _ => BondType::Single,
                            };
                        }
                        let after = doc.topology.fragments[fi].clone();
                        diff.fragments.push(FragmentMutation::Updated {
                            fragment_id: after.fragment_id,
                            before,
                            after,
                        });
                        meta.modified_bond_ids.push(existing_bid);
                    } else {
                        let before_frags = doc.topology.fragments.clone();
                        if let Some((_, bid, _)) = doc.connect_atoms(a1, a2, bond_type) {
                            meta.added_bond_ids.push(bid);
                        }
                        diff.fragments = diff_fragments(&before_frags, &doc.topology.fragments);
                    }
                }
                (Some(a1), None) => {
                    let fidx = doc
                        .topology
                        .find_atom_fragment_index(a1)
                        .ok_or_else(|| format!("Start atom {} not found", a1))?;
                    let before = doc.topology.fragments[fidx].clone();
                    let p0 = before
                        .molecule
                        .get_atom(a1)
                        .map(|a| a.pos)
                        .unwrap_or(start_pos);
                    let p1 = snap_bond_endpoint(p0, end_pos, Some(15.0), Some(1.0), bl);
                    let new_aid = doc.alloc_id();
                    let new_az = doc.alloc_z();
                    let new_bid = doc.alloc_id();
                    let new_bz = doc.alloc_z();
                    let mut new_atom = Atom::new(new_aid, "C", p1);
                    new_atom.z = new_az;
                    let mut new_bond = Bond::new(new_bid, a1, new_aid, bond_type);
                    new_bond.z = new_bz;
                    let mol = &mut doc.topology.fragments[fidx].molecule;
                    mol.atoms.push(new_atom);
                    mol.bonds.push(new_bond);
                    mol.next_atom_id = doc.next_entity_id;
                    mol.next_bond_id = doc.next_entity_id;
                    doc.topology.fragments[fidx].recompute_bbox();
                    let after = doc.topology.fragments[fidx].clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                    meta.added_atom_ids.push(new_aid);
                    meta.added_bond_ids.push(new_bid);
                }
                (None, Some(a2)) => {
                    let fidx = doc
                        .topology
                        .find_atom_fragment_index(a2)
                        .ok_or_else(|| format!("Target atom {} not found", a2))?;
                    let before = doc.topology.fragments[fidx].clone();
                    let new_aid = doc.alloc_id();
                    let new_az = doc.alloc_z();
                    let new_bid = doc.alloc_id();
                    let new_bz = doc.alloc_z();
                    let mut new_atom = Atom::new(new_aid, "C", start_pos);
                    new_atom.z = new_az;
                    let mut new_bond = Bond::new(new_bid, new_aid, a2, bond_type);
                    new_bond.z = new_bz;
                    let mol = &mut doc.topology.fragments[fidx].molecule;
                    mol.atoms.push(new_atom);
                    mol.bonds.push(new_bond);
                    mol.next_atom_id = doc.next_entity_id;
                    mol.next_bond_id = doc.next_entity_id;
                    doc.topology.fragments[fidx].recompute_bbox();
                    let after = doc.topology.fragments[fidx].clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                    meta.added_atom_ids.push(new_aid);
                    meta.added_bond_ids.push(new_bid);
                }
                _ => {
                    let p1 = if (end_pos[0] - start_pos[0]).hypot(end_pos[1] - start_pos[1]) < 4.0 {
                        let rad = -30.0f32.to_radians();
                        [start_pos[0] + bl * rad.cos(), start_pos[1] + bl * rad.sin()]
                    } else {
                        snap_bond_endpoint(start_pos, end_pos, Some(15.0), Some(1.0), bl)
                    };
                    let mut mol = Molecule::new();
                    let a1 = mol.add_atom("C", start_pos);
                    let a2 = mol.add_atom("C", p1);
                    mol.add_bond(a1, a2, bond_type);
                    let (_, new_atoms, new_bonds) = doc.insert_isolated_fragment(mol);
                    let idx = doc.topology.fragments.len() - 1;
                    diff.fragments.push(FragmentMutation::Added {
                        index: idx,
                        fragment: doc.topology.fragments[idx].clone(),
                    });
                    meta.added_atom_ids = new_atoms;
                    meta.added_bond_ids = new_bonds;
                }
            }
        }

        XcdxCommand::ModifyBond {
            bond_id,
            bond_type,
            swap_direction,
        } => {
            diff.label = "ModifyBond".to_string();
            let fidx = doc
                .topology
                .find_bond_fragment_index(bond_id)
                .ok_or_else(|| format!("Bond {} not found", bond_id))?;
            let before = doc.topology.fragments[fidx].clone();
            if let Some(b) = doc.topology.fragments[fidx].molecule.get_bond_mut(bond_id) {
                b.bond_type = bond_type;
                if swap_direction {
                    std::mem::swap(&mut b.source, &mut b.target);
                }
            }
            let after = doc.topology.fragments[fidx].clone();
            diff.fragments.push(FragmentMutation::Updated {
                fragment_id: after.fragment_id,
                before,
                after,
            });
            meta.modified_bond_ids.push(bond_id);
        }

        XcdxCommand::SproutBond {
            atom_id,
            bond_type,
            element,
            angle_rad,
        } => {
            diff.label = "SproutBond".to_string();
            let fidx = doc
                .topology
                .find_atom_fragment_index(atom_id)
                .ok_or_else(|| format!("Atom {} not found", atom_id))?;
            let before = doc.topology.fragments[fidx].clone();
            let anchor_pos = before
                .molecule
                .get_atom(atom_id)
                .map(|a| a.pos)
                .ok_or_else(|| "Missing anchor atom".to_string())?;
            let theta = angle_rad
                .unwrap_or_else(|| calculate_optimal_sprout_angle(&before.molecule, atom_id));
            let p1 = [
                anchor_pos[0] + bl * theta.cos(),
                anchor_pos[1] + bl * theta.sin(),
            ];
            let new_aid = doc.alloc_id();
            let new_az = doc.alloc_z();
            let new_bid = doc.alloc_id();
            let new_bz = doc.alloc_z();
            let mut atom = Atom::new(new_aid, element.as_str(), p1);
            atom.z = new_az;
            refresh_atom_label_spans(&mut atom, font_size);
            let mut bond = Bond::new(new_bid, atom_id, new_aid, bond_type);
            bond.z = new_bz;
            let mol = &mut doc.topology.fragments[fidx].molecule;
            mol.atoms.push(atom);
            mol.bonds.push(bond);
            mol.next_atom_id = doc.next_entity_id;
            mol.next_bond_id = doc.next_entity_id;
            doc.topology.fragments[fidx].recompute_bbox();
            let after = doc.topology.fragments[fidx].clone();
            diff.fragments.push(FragmentMutation::Updated {
                fragment_id: after.fragment_id,
                before,
                after,
            });
            meta.added_atom_ids.push(new_aid);
            meta.added_bond_ids.push(new_bid);
        }

        XcdxCommand::PlaceStructure {
            tool_id,
            target,
            rotation_rad,
            scale,
        } => {
            diff.label = format!("PlaceStructure({})", tool_id);
            match target {
                StructureTarget::BlankSpace(_) => {
                    // Strict Fragment Orthogonality: blank-space placement NEVER touches existing fragments!
                    let mut isolated_mol = Molecule::new();
                    apply_structure_to_molecule(
                        &mut isolated_mol,
                        &tool_id,
                        target,
                        bl,
                        rotation_rad,
                        scale,
                    )?;
                    let (_, new_atoms, new_bonds) = doc.insert_isolated_fragment(isolated_mol);
                    let idx = doc.topology.fragments.len() - 1;
                    diff.fragments.push(FragmentMutation::Added {
                        index: idx,
                        fragment: doc.topology.fragments[idx].clone(),
                    });
                    meta.added_atom_ids = new_atoms;
                    meta.added_bond_ids = new_bonds;
                }
                StructureTarget::Atom(aid) | StructureTarget::AtomSubstituent(aid) => {
                    let fidx = doc
                        .topology
                        .find_atom_fragment_index(aid)
                        .ok_or_else(|| format!("Target atom {} not found", aid))?;
                    let before = doc.topology.fragments[fidx].clone();
                    let mol = &mut doc.topology.fragments[fidx].molecule;
                    mol.next_atom_id = doc.next_entity_id;
                    mol.next_bond_id = doc.next_entity_id;
                    let placed = apply_structure_to_molecule(
                        mol,
                        &tool_id,
                        target,
                        bl,
                        rotation_rad,
                        scale,
                    )?;
                    for &nid in &placed.new_atom_ids {
                        let nz = doc.alloc_z();
                        if let Some(a) = doc.topology.fragments[fidx].molecule.get_atom_mut(nid) {
                            a.z = nz;
                        }
                    }
                    for &nbid in &placed.new_bond_ids {
                        let nz = doc.alloc_z();
                        if let Some(b) = doc.topology.fragments[fidx].molecule.get_bond_mut(nbid) {
                            b.z = nz;
                        }
                    }
                    doc.next_entity_id = doc
                        .next_entity_id
                        .max(doc.topology.fragments[fidx].molecule.next_atom_id)
                        .max(doc.topology.fragments[fidx].molecule.next_bond_id);
                    doc.topology.fragments[fidx].recompute_bbox();
                    let after = doc.topology.fragments[fidx].clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                    meta.added_atom_ids = placed.new_atom_ids;
                    meta.added_bond_ids = placed.new_bond_ids;
                    meta.modified_bond_ids = placed.modified_bond_ids;
                }
                StructureTarget::Bond(bid) => {
                    let fidx = doc
                        .topology
                        .find_bond_fragment_index(bid)
                        .ok_or_else(|| format!("Target bond {} not found", bid))?;
                    let before = doc.topology.fragments[fidx].clone();
                    let mol = &mut doc.topology.fragments[fidx].molecule;
                    mol.next_atom_id = doc.next_entity_id;
                    mol.next_bond_id = doc.next_entity_id;
                    let placed = apply_structure_to_molecule(
                        mol,
                        &tool_id,
                        target,
                        bl,
                        rotation_rad,
                        scale,
                    )?;
                    for &nid in &placed.new_atom_ids {
                        let nz = doc.alloc_z();
                        if let Some(a) = doc.topology.fragments[fidx].molecule.get_atom_mut(nid) {
                            a.z = nz;
                        }
                    }
                    for &nbid in &placed.new_bond_ids {
                        let nz = doc.alloc_z();
                        if let Some(b) = doc.topology.fragments[fidx].molecule.get_bond_mut(nbid) {
                            b.z = nz;
                        }
                    }
                    doc.next_entity_id = doc
                        .next_entity_id
                        .max(doc.topology.fragments[fidx].molecule.next_atom_id)
                        .max(doc.topology.fragments[fidx].molecule.next_bond_id);
                    doc.topology.fragments[fidx].recompute_bbox();
                    let after = doc.topology.fragments[fidx].clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                    meta.added_atom_ids = placed.new_atom_ids;
                    meta.added_bond_ids = placed.new_bond_ids;
                    meta.modified_bond_ids = placed.modified_bond_ids;
                }
            }
        }

        XcdxCommand::GrowChain {
            chain_type,
            start_pos,
            cursor_pos,
            attach_atom_id,
        } => {
            let pts = chemdraw_bridge::chemistry::preview_chain_points(
                &chain_type,
                start_pos,
                cursor_pos,
                bl,
            );
            return execute_command(
                doc,
                XcdxCommand::ApplyChemTool {
                    payload: ChemToolPayload::ChainPoints {
                        points: pts,
                        attach_atom_id,
                    },
                },
                diff.tx_group_id,
            );
        }

        XcdxCommand::ApplyChemTool { payload } => {
            diff.label = "ApplyChemTool".to_string();
            match payload {
                ChemToolPayload::AddTable {
                    bounds,
                    rows,
                    cols,
                    stroke_width,
                } => {
                    let gid = doc.alloc_id();
                    let gz = doc.alloc_z();
                    let entity = GraphicEntity::Table {
                        id: gid,
                        bounds,
                        rows: rows.max(1),
                        cols: cols.max(1),
                        stroke_width: stroke_width.max(0.6),
                        color_idx: Some(0),
                    };
                    let node = XcdxGraphicNode {
                        id: gid,
                        z_index: gz,
                        bbox: entity.bounding_box(),
                        resolved_stroke_hex: Some("#000000".to_string()),
                        resolved_fill_hex: None,
                        asset_path: None,
                        entity,
                    };
                    let idx = doc.graphics.nodes.len();
                    doc.graphics.nodes.push(node.clone());
                    diff.graphics
                        .push(GraphicMutation::AddedNode { index: idx, node });
                    meta.added_graphic_ids.push(gid);
                }
                ChemToolPayload::TextOperation { op } => match op {
                    TextOperationPayload::InsertText {
                        pos,
                        text,
                        font_family,
                        font_size: fsz,
                        color,
                        bold,
                        italic,
                        alignment,
                    } => {
                        return execute_command(
                            doc,
                            XcdxCommand::UpsertTextBox {
                                id: None,
                                pos,
                                text,
                                font_family,
                                font_size: fsz,
                                bold: bold.unwrap_or(false),
                                italic: italic.unwrap_or(false),
                                underline: false,
                                subscript: false,
                                superscript: false,
                                formula_mode: false,
                                justification: alignment,
                                color,
                                line_height_pt: None,
                                max_width: None,
                                rotation_deg: None,
                                runs: None,
                            },
                            diff.tx_group_id,
                        );
                    }
                    TextOperationPayload::UpdateText {
                        id,
                        text,
                        font_family,
                        font_size: fsz,
                        color,
                        bold,
                        italic,
                        alignment,
                    } => {
                        if let Some(pos_idx) = doc
                            .graphics
                            .text_boxes
                            .iter()
                            .position(|t| t.entity_id() == id)
                        {
                            let new_color_idx = color.as_deref().and_then(|c| {
                                ensure_palette_color_idx(&mut doc.document.theme.color_palette, c)
                            });
                            let before = doc.graphics.text_boxes[pos_idx].clone();
                            if let GraphicEntity::TextBox {
                                spans,
                                justification,
                                bounding_box,
                                ..
                            } = &mut doc.graphics.text_boxes[pos_idx]
                            {
                                if let Some(just) = alignment {
                                    *justification = Some(just);
                                }
                                let base = spans
                                    .first()
                                    .cloned()
                                    .unwrap_or_else(|| TextSpan::plain(""));
                                if let Some(new_txt) = text {
                                    *spans = vec![TextSpan {
                                        text: new_txt,
                                        font_family: font_family.or(base.font_family),
                                        font_size: fsz.unwrap_or(base.font_size),
                                        is_bold: bold.unwrap_or(base.is_bold),
                                        is_italic: italic.unwrap_or(base.is_italic),
                                        color_idx: new_color_idx.or(base.color_idx),
                                        ..base
                                    }];
                                    *bounding_box = None;
                                } else {
                                    for sp in spans.iter_mut() {
                                        if let Some(ref ff) = font_family {
                                            sp.font_family = Some(ff.clone());
                                        }
                                        if let Some(sz) = fsz {
                                            sp.font_size = sz;
                                        }
                                        if let Some(b) = bold {
                                            sp.is_bold = b;
                                        }
                                        if let Some(it) = italic {
                                            sp.is_italic = it;
                                        }
                                        if let Some(ci) = new_color_idx {
                                            sp.color_idx = Some(ci);
                                        }
                                    }
                                    *bounding_box = None;
                                }
                            }
                            let after = doc.graphics.text_boxes[pos_idx].clone();
                            diff.graphics.push(GraphicMutation::UpdatedTextBox {
                                index: pos_idx,
                                before,
                                after,
                            });
                            meta.modified_text_ids.push(id);
                        }
                    }
                    TextOperationPayload::FormatFormula { text_id, atom_id } => {
                        if let Some(tid) = text_id
                            && let Some(pos_idx) = doc
                                .graphics
                                .text_boxes
                                .iter()
                                .position(|t| t.entity_id() == tid)
                        {
                            let before = doc.graphics.text_boxes[pos_idx].clone();
                            if let GraphicEntity::TextBox {
                                spans,
                                bounding_box,
                                ..
                            } = &mut doc.graphics.text_boxes[pos_idx]
                            {
                                let joined: String =
                                    spans.iter().map(|s| s.text.as_str()).collect();
                                let first = spans
                                    .first()
                                    .cloned()
                                    .unwrap_or_else(|| TextSpan::plain(""));
                                *spans = parse_formula_to_text_spans(
                                    &joined,
                                    first.font_family.or_else(|| Some("Arial".to_string())),
                                    if first.font_size > 0.5 {
                                        first.font_size
                                    } else {
                                        font_size
                                    },
                                    first.is_bold,
                                    first.is_italic,
                                    first.is_underline,
                                    first.color_idx.or(Some(0)),
                                );
                                *bounding_box = None;
                            }
                            let after = doc.graphics.text_boxes[pos_idx].clone();
                            diff.graphics.push(GraphicMutation::UpdatedTextBox {
                                index: pos_idx,
                                before,
                                after,
                            });
                            meta.modified_text_ids.push(tid);
                        }
                        if let Some(aid) = atom_id
                            && let Some(fidx) = doc.topology.find_atom_fragment_index(aid)
                        {
                            let before = doc.topology.fragments[fidx].clone();
                            if let Some(a) = doc.topology.fragments[fidx].molecule.get_atom_mut(aid)
                            {
                                let label = a.custom_label.clone().unwrap_or_else(|| {
                                    if !a.formatted_spans.is_empty() {
                                        a.formatted_spans.iter().map(|s| s.text.as_str()).collect()
                                    } else {
                                        a.element_enum().symbol().to_string()
                                    }
                                });
                                let first_sp = a.formatted_spans.first().cloned();
                                let fsz = a
                                    .font_size
                                    .or_else(|| first_sp.as_ref().map(|s| s.font_size))
                                    .unwrap_or(font_size);
                                a.formatted_spans = parse_formula_to_text_spans(
                                    &label,
                                    a.font_family
                                        .clone()
                                        .or_else(|| {
                                            first_sp.as_ref().and_then(|s| s.font_family.clone())
                                        })
                                        .or_else(|| Some("Arial".to_string())),
                                    fsz,
                                    first_sp.as_ref().is_some_and(|s| s.is_bold),
                                    first_sp.as_ref().is_some_and(|s| s.is_italic),
                                    first_sp.as_ref().is_some_and(|s| s.is_underline),
                                    first_sp.as_ref().and_then(|s| s.color_idx).or(Some(0)),
                                );
                                a.visible = true;
                            }
                            doc.topology.fragments[fidx].recompute_bbox();
                            let after = doc.topology.fragments[fidx].clone();
                            diff.fragments.push(FragmentMutation::Updated {
                                fragment_id: after.fragment_id,
                                before,
                                after,
                            });
                            meta.modified_atom_ids.push(aid);
                        }
                    }
                },
                ChemToolPayload::StampTemplate {
                    template_id,
                    target_pos,
                    angle_rad,
                    scale,
                } => {
                    if let Some(tpl) = chemdraw_bridge::structures::get_template(&template_id) {
                        return execute_command(
                            doc,
                            XcdxCommand::StampCdxmlTemplate {
                                cdxml: tpl.cdxml.clone(),
                                center: target_pos,
                                angle_rad: angle_rad.unwrap_or(0.0),
                                scale: scale.unwrap_or(1.0),
                                normalize_bond_length: true,
                                create_group: true,
                            },
                            diff.tx_group_id,
                        );
                    }
                }
                other_payload => {
                    // Determine whether this payload targets an existing atom/bond or blank space
                    let target_fidx = match &other_payload {
                        ChemToolPayload::Chain { attach_atom_id, .. }
                        | ChemToolPayload::StampFragment { attach_atom_id, .. }
                        | ChemToolPayload::StampSuperatom { attach_atom_id, .. }
                        | ChemToolPayload::ChainPoints { attach_atom_id, .. } => attach_atom_id
                            .and_then(|aid| doc.topology.find_atom_fragment_index(aid)),
                        ChemToolPayload::ModifyBond { bond_id, .. } => {
                            doc.topology.find_bond_fragment_index(*bond_id)
                        }
                        ChemToolPayload::ApplySymbol { atom_id, .. } => {
                            doc.topology.find_atom_fragment_index(*atom_id)
                        }
                        _ => None,
                    };

                    if let Some(fidx) = target_fidx {
                        let before = doc.topology.fragments[fidx].clone();
                        let mol = &mut doc.topology.fragments[fidx].molecule;
                        mol.next_atom_id = doc.next_entity_id;
                        mol.next_bond_id = doc.next_entity_id;
                        let res = apply_chem_tool(mol, other_payload, bl)?;
                        for &aid in &res.new_atom_ids {
                            let nz = doc.alloc_z();
                            if let Some(a) = doc.topology.fragments[fidx].molecule.get_atom_mut(aid)
                            {
                                a.z = nz;
                            }
                        }
                        for &bid in &res.new_bond_ids {
                            let nz = doc.alloc_z();
                            if let Some(b) = doc.topology.fragments[fidx].molecule.get_bond_mut(bid)
                            {
                                b.z = nz;
                            }
                        }
                        doc.next_entity_id = doc
                            .next_entity_id
                            .max(doc.topology.fragments[fidx].molecule.next_atom_id)
                            .max(doc.topology.fragments[fidx].molecule.next_bond_id);
                        doc.topology.fragments[fidx].recompute_bbox();
                        let after = doc.topology.fragments[fidx].clone();
                        diff.fragments.push(FragmentMutation::Updated {
                            fragment_id: after.fragment_id,
                            before,
                            after,
                        });
                        meta.added_atom_ids = res.new_atom_ids;
                        meta.added_bond_ids = res.new_bond_ids;
                        meta.modified_atom_ids = res.modified_atom_ids;
                        meta.modified_bond_ids = res.modified_bond_ids;
                    } else {
                        // Blank-space ChemTool -> new isolated fragment!
                        let mut isolated = Molecule::new();
                        let res = apply_chem_tool(&mut isolated, other_payload, bl)?;
                        if !isolated.atoms.is_empty() || !isolated.bonds.is_empty() {
                            let (_, new_atoms, new_bonds) = doc.insert_isolated_fragment(isolated);
                            let idx = doc.topology.fragments.len() - 1;
                            diff.fragments.push(FragmentMutation::Added {
                                index: idx,
                                fragment: doc.topology.fragments[idx].clone(),
                            });
                            meta.added_atom_ids = new_atoms;
                            meta.added_bond_ids = new_bonds;
                        } else {
                            meta.modified_atom_ids = res.modified_atom_ids;
                            meta.modified_bond_ids = res.modified_bond_ids;
                        }
                    }
                }
            }
        }

        XcdxCommand::StampCdxmlTemplate {
            cdxml,
            center,
            angle_rad,
            scale,
            normalize_bond_length,
            create_group,
        } => {
            diff.label = "StampCdxmlTemplate".to_string();
            let before_frags = doc.topology.fragments.clone();
            let before_nodes = doc.graphics.nodes.clone();
            let before_tbs = doc.graphics.text_boxes.clone();
            let before_groups = doc.graphics.groups.clone();

            let mut cdxml_doc = compile_xcdx_to_cdxml_doc(doc);
            let mut merged_mol = doc.merged_molecule();
            let target_bl = if normalize_bond_length {
                Some(bl)
            } else {
                None
            };
            let stamped = stamp_cdxml_into_document(
                &mut cdxml_doc,
                &mut merged_mol,
                &cdxml,
                center,
                angle_rad,
                scale,
                target_bl,
                create_group,
            )?;
            let next_xdoc =
                compile_cdxml_doc_to_xcdx(&cdxml_doc, doc.manifest.source_format.as_deref());
            // Preserve existing `fragment_id`s on untouched leading fragments!
            let existing_len = before_frags.len();
            doc.topology.fragments = next_xdoc
                .topology
                .fragments
                .into_iter()
                .enumerate()
                .map(|(i, mut f)| {
                    if i < existing_len {
                        f.fragment_id = before_frags[i].fragment_id;
                    } else {
                        f.fragment_id = doc.alloc_id();
                    }
                    f
                })
                .collect();
            doc.graphics = next_xdoc.graphics;
            doc.document.theme.color_palette = next_xdoc.document.theme.color_palette;
            doc.sync_id_counters();

            diff.fragments = diff_fragments(&before_frags, &doc.topology.fragments);
            for (i, node) in doc
                .graphics
                .nodes
                .iter()
                .enumerate()
                .skip(before_nodes.len())
            {
                diff.graphics.push(GraphicMutation::AddedNode {
                    index: i,
                    node: node.clone(),
                });
                meta.added_graphic_ids.push(node.id);
            }
            for (i, tb) in doc
                .graphics
                .text_boxes
                .iter()
                .enumerate()
                .skip(before_tbs.len())
            {
                diff.graphics.push(GraphicMutation::AddedTextBox {
                    index: i,
                    entity: tb.clone(),
                    z: None,
                });
                meta.added_text_ids.push(tb.entity_id());
            }
            if doc.graphics.groups != before_groups {
                diff.graphics.push(GraphicMutation::GroupsChanged {
                    before: before_groups,
                    after: doc.graphics.groups.clone(),
                });
            }
            meta.added_atom_ids = stamped.added_atom_ids;
            meta.added_bond_ids = stamped.added_bond_ids;
        }

        XcdxCommand::PasteContent {
            content,
            target_pos,
        } => {
            diff.label = "PasteContent".to_string();
            let trimmed = content.trim();
            if trimmed.is_empty() {
                return Err("Clipboard content is empty".to_string());
            }
            let (imported_xdoc, _) =
                import_bytes_to_xcdx(trimmed.as_bytes(), None, None).map_err(|e| e.to_string())?;
            if imported_xdoc.topology.fragments.is_empty()
                && imported_xdoc.graphics.nodes.is_empty()
                && imported_xdoc.graphics.text_boxes.is_empty()
            {
                return Err(
                    "Pasted content contains no valid chemical or graphic entities".to_string(),
                );
            }

            let src_bounds = compute_document_bounds(&imported_xdoc);
            let (cx, cy) = if imported_xdoc.topology.fragments.is_empty()
                && imported_xdoc.graphics.nodes.is_empty()
                && imported_xdoc.graphics.text_boxes.is_empty()
            {
                (0.0, 0.0)
            } else {
                (
                    (src_bounds[0] + src_bounds[2]) * 0.5,
                    (src_bounds[1] + src_bounds[3]) * 0.5,
                )
            };
            let dest = target_pos.unwrap_or([360.0, 280.0]);
            let dx = dest[0] - cx;
            let dy = dest[1] - cy;

            let palette_len_before = doc.document.theme.color_palette.len();
            let before_cfg = doc.document.clone();
            let src_palette = &imported_xdoc.document.theme.color_palette;
            let mut color_remap: HashMap<usize, usize> = HashMap::new();

            let mut id_remap: HashMap<usize, usize> = HashMap::new();
            for frag in imported_xdoc.topology.fragments {
                let mut m = frag.molecule;
                let old_atom_ids: Vec<usize> = m.atoms.iter().map(|a| a.id).collect();
                let old_bond_ids: Vec<usize> = m.bonds.iter().map(|b| b.id).collect();
                for a in &mut m.atoms {
                    a.pos[0] += dx;
                    a.pos[1] += dy;
                    if let Some(ref mut lp) = a.label_pos {
                        lp[0] += dx;
                        lp[1] += dy;
                    }
                    if let Some(ref mut lb) = a.label_bbox {
                        lb[0] += dx;
                        lb[1] += dy;
                        lb[2] += dx;
                        lb[3] += dy;
                    }
                    if let Some(rgb) = a.color {
                        let _ = ensure_palette_rgb_idx(&mut doc.document.theme.color_palette, rgb);
                    }
                }
                let (_, na, nb) = doc.insert_isolated_fragment(m);
                for (oid, &nid) in old_atom_ids.into_iter().zip(na.iter()) {
                    id_remap.insert(oid, nid);
                }
                for (oid, &nid) in old_bond_ids.into_iter().zip(nb.iter()) {
                    id_remap.insert(oid, nid);
                }
                let idx = doc.topology.fragments.len() - 1;
                diff.fragments.push(FragmentMutation::Added {
                    index: idx,
                    fragment: doc.topology.fragments[idx].clone(),
                });
                meta.added_atom_ids.extend(na);
                meta.added_bond_ids.extend(nb);
            }

            let remap_entity_colors =
                |entity: &mut GraphicEntity,
                 palette: &mut Vec<[f32; 3]>,
                 cmap: &mut HashMap<usize, usize>| {
                    remap_graphic_colors(entity, |c_opt| {
                        let idx = c_opt?;
                        if idx <= 1 {
                            return Some(idx);
                        }
                        if let Some(&mapped) = cmap.get(&idx) {
                            return Some(mapped);
                        }
                        if let Some(rgb) = resolve_cdxml_color(Some(idx), src_palette)
                            && let Some(mapped) = ensure_palette_rgb_idx(palette, rgb)
                        {
                            cmap.insert(idx, mapped);
                            return Some(mapped);
                        }
                        Some(idx)
                    });
                };

            for mut node in imported_xdoc.graphics.nodes {
                let old_id = node.id;
                let new_id = doc.alloc_id();
                id_remap.insert(old_id, new_id);
                node.id = new_id;
                node.z_index = doc.alloc_z();
                set_graphic_id(&mut node.entity, new_id);
                remap_entity_colors(
                    &mut node.entity,
                    &mut doc.document.theme.color_palette,
                    &mut color_remap,
                );
                node.entity.translate(dx, dy);
                node.bbox = node.entity.bounding_box();
                let (stroke_hex, fill_hex) = resolve_entity_stroke_fill_hexes(
                    &node.entity,
                    &doc.document.theme.color_palette,
                );
                if node.resolved_stroke_hex.is_none() {
                    node.resolved_stroke_hex = stroke_hex;
                }
                if node.resolved_fill_hex.is_none() {
                    node.resolved_fill_hex = fill_hex;
                }
                let idx = doc.graphics.nodes.len();
                doc.graphics.nodes.push(node.clone());
                diff.graphics
                    .push(GraphicMutation::AddedNode { index: idx, node });
                meta.added_graphic_ids.push(new_id);
            }

            for mut tb in imported_xdoc.graphics.text_boxes.into_iter() {
                let old_id = tb.entity_id();
                let new_id = doc.alloc_id();
                id_remap.insert(old_id, new_id);
                set_graphic_id(&mut tb, new_id);
                remap_entity_colors(
                    &mut tb,
                    &mut doc.document.theme.color_palette,
                    &mut color_remap,
                );
                tb.translate(dx, dy);
                let new_z = doc.alloc_z();
                while doc.graphics.text_box_zs.len() < doc.graphics.text_boxes.len() {
                    doc.graphics.text_box_zs.push(0);
                }
                let idx = doc.graphics.text_boxes.len();
                doc.graphics.text_boxes.push(tb.clone());
                doc.graphics.text_box_zs.push(new_z);
                diff.graphics.push(GraphicMutation::AddedTextBox {
                    index: idx,
                    entity: tb,
                    z: Some(new_z),
                });
                meta.added_text_ids.push(new_id);
            }

            if !imported_xdoc.graphics.groups.is_empty() {
                let before_groups = doc.graphics.groups.clone();
                for grp in imported_xdoc.graphics.groups {
                    let gid = doc.alloc_id();
                    let remap_vec = |ids: Vec<usize>| -> Vec<usize> {
                        ids.into_iter()
                            .filter_map(|old| id_remap.get(&old).copied())
                            .collect()
                    };
                    doc.graphics.groups.push(ElementGroup {
                        id: gid,
                        atom_ids: remap_vec(grp.atom_ids),
                        bond_ids: remap_vec(grp.bond_ids),
                        arrow_ids: remap_vec(grp.arrow_ids),
                        bracket_ids: remap_vec(grp.bracket_ids),
                        text_ids: remap_vec(grp.text_ids),
                        shape_ids: remap_vec(grp.shape_ids),
                    });
                }
                diff.graphics.push(GraphicMutation::GroupsChanged {
                    before: before_groups,
                    after: doc.graphics.groups.clone(),
                });
            }

            if doc.document.theme.color_palette.len() != palette_len_before {
                diff.doc_config = Some(DocConfigMutation {
                    before: Box::new(before_cfg),
                    after: Box::new(doc.document.clone()),
                });
            }
        }

        XcdxCommand::JoinAtoms { atom_a, atom_b } => {
            diff.label = "JoinAtoms".to_string();
            let before_frags = doc.topology.fragments.clone();
            if let Some((_, bid, _)) = doc.connect_atoms(atom_a, atom_b, BondType::Single) {
                meta.added_bond_ids.push(bid);
            }
            diff.fragments = diff_fragments(&before_frags, &doc.topology.fragments);
        }

        XcdxCommand::RemoveEntities {
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
        } => {
            diff.label = "RemoveEntities".to_string();
            let atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
            let bond_set: HashSet<usize> = bond_ids.iter().copied().collect();
            let graphic_set: HashSet<usize> = graphic_ids.iter().copied().collect();
            let text_set: HashSet<usize> = text_ids.iter().copied().collect();

            if !atom_set.is_empty() || !bond_set.is_empty() {
                let before_frags = doc.topology.fragments.clone();
                let mut touched_frag_ids = Vec::new();
                for frag in &mut doc.topology.fragments {
                    let had_atom = frag.molecule.atoms.iter().any(|a| atom_set.contains(&a.id));
                    let had_bond = frag.molecule.bonds.iter().any(|b| bond_set.contains(&b.id));
                    if had_atom || had_bond {
                        frag.molecule.atoms.retain(|a| !atom_set.contains(&a.id));
                        frag.molecule.bonds.retain(|b| {
                            !bond_set.contains(&b.id)
                                && !atom_set.contains(&b.source)
                                && !atom_set.contains(&b.target)
                        });
                        frag.recompute_bbox();
                        touched_frag_ids.push(frag.fragment_id);
                    }
                }
                if !touched_frag_ids.is_empty() {
                    doc.split_disconnected_fragments();
                }
                diff.fragments = diff_fragments(&before_frags, &doc.topology.fragments);
            }

            if !graphic_set.is_empty() {
                let mut i = 0;
                while i < doc.graphics.nodes.len() {
                    if graphic_set.contains(&doc.graphics.nodes[i].id) {
                        let removed = doc.graphics.nodes.remove(i);
                        diff.graphics.push(GraphicMutation::RemovedNode {
                            index: i,
                            node: removed,
                        });
                    } else {
                        i += 1;
                    }
                }
            }

            if !text_set.is_empty() || !graphic_set.is_empty() {
                let mut i = 0;
                while i < doc.graphics.text_boxes.len() {
                    let tid = doc.graphics.text_boxes[i].entity_id();
                    if text_set.contains(&tid) || graphic_set.contains(&tid) {
                        let removed = doc.graphics.text_boxes.remove(i);
                        let z = if i < doc.graphics.text_box_zs.len() {
                            Some(doc.graphics.text_box_zs.remove(i))
                        } else {
                            None
                        };
                        diff.graphics.push(GraphicMutation::RemovedTextBox {
                            index: i,
                            entity: removed,
                            z,
                        });
                    } else {
                        i += 1;
                    }
                }
            }
        }

        XcdxCommand::AddGraphic {
            mut entity,
            z_index,
            stroke_color,
            fill_color,
        } => {
            diff.label = "AddGraphic".to_string();
            let mut gid = entity.entity_id();
            if gid == 0 {
                gid = doc.alloc_id();
                set_graphic_id(&mut entity, gid);
            } else {
                doc.next_entity_id = doc.next_entity_id.max(gid + 1);
            }
            if stroke_color.is_some() || fill_color.is_some() {
                let before_cfg = doc.document.clone();
                let palette_len_before = doc.document.theme.color_palette.len();
                let stroke_idx = stroke_color.as_deref().and_then(|c| {
                    ensure_palette_color_idx(&mut doc.document.theme.color_palette, c)
                });
                let fill_clear = fill_color.as_deref().is_some_and(|s| {
                    s.trim().eq_ignore_ascii_case("none")
                        || s.trim().eq_ignore_ascii_case("transparent")
                });
                let fill_idx = fill_color.as_deref().and_then(|c| {
                    ensure_palette_color_idx(&mut doc.document.theme.color_palette, c)
                });
                patch_graphic_node_style(
                    &mut entity,
                    stroke_idx,
                    fill_idx,
                    fill_clear,
                    None,
                    None,
                    None,
                    None,
                );
                if doc.document.theme.color_palette.len() != palette_len_before {
                    diff.doc_config = Some(DocConfigMutation {
                        before: Box::new(before_cfg),
                        after: Box::new(doc.document.clone()),
                    });
                }
            }
            let z = z_index.unwrap_or_else(|| doc.alloc_z());
            doc.next_z_index = doc.next_z_index.max(z + 1);

            if matches!(entity, GraphicEntity::TextBox { .. }) {
                while doc.graphics.text_box_zs.len() < doc.graphics.text_boxes.len() {
                    doc.graphics.text_box_zs.push(0);
                }
                let idx = doc.graphics.text_boxes.len();
                doc.graphics.text_boxes.push(entity.clone());
                doc.graphics.text_box_zs.push(z);
                diff.graphics.push(GraphicMutation::AddedTextBox {
                    index: idx,
                    entity,
                    z: Some(z),
                });
                meta.added_text_ids.push(gid);
            } else {
                let (stroke_hex, fill_hex) =
                    resolve_entity_stroke_fill_hexes(&entity, &doc.document.theme.color_palette);
                let node = XcdxGraphicNode {
                    id: gid,
                    z_index: z,
                    bbox: entity.bounding_box(),
                    resolved_stroke_hex: stroke_hex,
                    resolved_fill_hex: fill_hex,
                    asset_path: None,
                    entity,
                };
                let idx = doc.graphics.nodes.len();
                doc.graphics.nodes.push(node.clone());
                diff.graphics
                    .push(GraphicMutation::AddedNode { index: idx, node });
                meta.added_graphic_ids.push(gid);
            }
        }

        XcdxCommand::UpdateGraphic { id, entity } => {
            diff.label = "UpdateGraphic".to_string();
            if let Some(node) = doc.graphics.nodes.iter_mut().find(|n| n.id == id) {
                let before = node.clone();
                let (stroke_hex, fill_hex) =
                    resolve_entity_stroke_fill_hexes(&entity, &doc.document.theme.color_palette);
                node.bbox = entity.bounding_box();
                node.resolved_stroke_hex = stroke_hex;
                node.resolved_fill_hex = fill_hex;
                node.entity = entity;
                let after = node.clone();
                diff.graphics
                    .push(GraphicMutation::UpdatedNode { id, before, after });
                meta.modified_graphic_ids.push(id);
            } else if let Some(idx) = doc
                .graphics
                .text_boxes
                .iter()
                .position(|t| t.entity_id() == id)
            {
                let before = doc.graphics.text_boxes[idx].clone();
                doc.graphics.text_boxes[idx] = entity.clone();
                diff.graphics.push(GraphicMutation::UpdatedTextBox {
                    index: idx,
                    before,
                    after: entity,
                });
                meta.modified_text_ids.push(id);
            }
        }

        XcdxCommand::UpsertTextBox {
            id,
            pos,
            text,
            font_family,
            font_size: fsz,
            bold,
            italic,
            underline,
            subscript,
            superscript,
            formula_mode,
            justification,
            color,
            line_height_pt,
            max_width,
            rotation_deg,
            runs,
        } => {
            diff.label = "UpsertTextBox".to_string();
            let before_cfg = doc.document.clone();
            let palette_len_before = doc.document.theme.color_palette.len();
            let color_idx = color
                .as_deref()
                .and_then(|c| ensure_palette_color_idx(&mut doc.document.theme.color_palette, c))
                .or(Some(0));
            let built_spans = build_textbox_spans(
                &text,
                runs.as_deref(),
                font_family.as_deref(),
                fsz.unwrap_or(font_size),
                bold,
                italic,
                underline,
                subscript,
                superscript,
                formula_mode,
                color_idx,
                &mut doc.document.theme.color_palette,
            );
            if doc.document.theme.color_palette.len() != palette_len_before {
                diff.doc_config = Some(DocConfigMutation {
                    before: Box::new(before_cfg),
                    after: Box::new(doc.document.clone()),
                });
            }
            if let Some(existing_id) = id
                && let Some(idx) = doc
                    .graphics
                    .text_boxes
                    .iter()
                    .position(|t| t.entity_id() == existing_id)
            {
                let before = doc.graphics.text_boxes[idx].clone();
                let (prev_rot, prev_lh, prev_mw) = match &before {
                    GraphicEntity::TextBox {
                        rotation_deg: r,
                        line_height_pt: lh,
                        max_width: mw,
                        ..
                    } => (*r, *lh, *mw),
                    _ => (0.0, None, None),
                };
                let after = GraphicEntity::TextBox {
                    id: existing_id,
                    pos,
                    spans: built_spans,
                    bounding_box: None,
                    justification,
                    rotation_deg: rotation_deg.unwrap_or(prev_rot),
                    line_height_pt: line_height_pt.or(prev_lh),
                    max_width: max_width.or(prev_mw),
                };
                doc.graphics.text_boxes[idx] = after.clone();
                diff.graphics.push(GraphicMutation::UpdatedTextBox {
                    index: idx,
                    before,
                    after,
                });
                meta.modified_text_ids.push(existing_id);
            } else {
                let tid = id.unwrap_or_else(|| doc.alloc_id());
                doc.next_entity_id = doc.next_entity_id.max(tid + 1);
                let entity = GraphicEntity::TextBox {
                    id: tid,
                    pos,
                    spans: built_spans,
                    bounding_box: None,
                    justification,
                    rotation_deg: rotation_deg.unwrap_or(0.0),
                    line_height_pt,
                    max_width,
                };
                while doc.graphics.text_box_zs.len() < doc.graphics.text_boxes.len() {
                    doc.graphics.text_box_zs.push(0);
                }
                let idx = doc.graphics.text_boxes.len();
                let z = doc.alloc_z();
                doc.graphics.text_boxes.push(entity.clone());
                doc.graphics.text_box_zs.push(z);
                diff.graphics.push(GraphicMutation::AddedTextBox {
                    index: idx,
                    entity,
                    z: Some(z),
                });
                meta.added_text_ids.push(tid);
            }
        }

        XcdxCommand::GroupEntities {
            atom_ids,
            bond_ids,
            graphic_ids,
            arrow_ids,
            bracket_ids,
            text_ids,
            group_type: _,
        } => {
            diff.label = "GroupEntities".to_string();
            let before = doc.graphics.groups.clone();
            let gid = doc.alloc_id();
            let mut auto_arrows = arrow_ids;
            let mut auto_brackets = bracket_ids;
            let mut auto_shapes = Vec::new();
            for id in graphic_ids {
                match doc.graphics.nodes.iter().find(|n| n.id == id) {
                    Some(n) if matches!(n.entity, GraphicEntity::Arrow { .. }) => {
                        if !auto_arrows.contains(&id) {
                            auto_arrows.push(id);
                        }
                    }
                    Some(n) if matches!(n.entity, GraphicEntity::Bracket { .. }) => {
                        if !auto_brackets.contains(&id) {
                            auto_brackets.push(id);
                        }
                    }
                    _ => auto_shapes.push(id),
                }
            }
            doc.graphics.groups.push(ElementGroup {
                id: gid,
                atom_ids,
                bond_ids,
                shape_ids: auto_shapes,
                arrow_ids: auto_arrows,
                text_ids,
                bracket_ids: auto_brackets,
            });
            diff.graphics.push(GraphicMutation::GroupsChanged {
                before,
                after: doc.graphics.groups.clone(),
            });
        }

        XcdxCommand::UngroupEntities { group_ids } => {
            diff.label = "UngroupEntities".to_string();
            let before = doc.graphics.groups.clone();
            let gset: HashSet<usize> = group_ids.into_iter().collect();
            doc.graphics.groups.retain(|g| !gset.contains(&g.id));
            diff.graphics.push(GraphicMutation::GroupsChanged {
                before,
                after: doc.graphics.groups.clone(),
            });
        }

        XcdxCommand::ReorderZ {
            entity_ids,
            bring_to_front,
        } => {
            diff.label = "ReorderZ".to_string();
            let eset: HashSet<usize> = entity_ids.into_iter().collect();
            if !eset.is_empty() {
                if doc.graphics.text_box_zs.len() < doc.graphics.text_boxes.len() {
                    doc.graphics
                        .text_box_zs
                        .resize(doc.graphics.text_boxes.len(), 0);
                }
                if bring_to_front {
                    for i in 0..doc.graphics.nodes.len() {
                        if eset.contains(&doc.graphics.nodes[i].id) {
                            let before = doc.graphics.nodes[i].clone();
                            let new_z = doc.alloc_z();
                            doc.graphics.nodes[i].z_index = new_z;
                            let after = doc.graphics.nodes[i].clone();
                            diff.graphics.push(GraphicMutation::UpdatedNode {
                                id: after.id,
                                before,
                                after,
                            });
                        }
                    }
                    for idx in 0..doc.graphics.text_boxes.len() {
                        let tid = doc.graphics.text_boxes[idx].entity_id();
                        if eset.contains(&tid) {
                            let before_z = doc.graphics.text_box_zs[idx];
                            let after_z = doc.alloc_z();
                            doc.graphics.text_box_zs[idx] = after_z;
                            diff.graphics.push(GraphicMutation::UpdatedTextBoxZ {
                                index: idx,
                                before: before_z,
                                after: after_z,
                            });
                        }
                    }
                } else {
                    // Send to back cleanly: push unselected items with z <= 1 up so target z = 1 is strictly lowest
                    for node in &mut doc.graphics.nodes {
                        let before = node.clone();
                        if eset.contains(&node.id) {
                            node.z_index = 1;
                        } else if node.z_index <= 1 {
                            node.z_index += 1;
                            doc.next_z_index = doc.next_z_index.max(node.z_index + 1);
                        }
                        if node.z_index != before.z_index {
                            let after = node.clone();
                            diff.graphics.push(GraphicMutation::UpdatedNode {
                                id: node.id,
                                before,
                                after,
                            });
                        }
                    }
                    for (idx, tb) in doc.graphics.text_boxes.iter().enumerate() {
                        let before_z = doc.graphics.text_box_zs[idx];
                        let after_z = if eset.contains(&tb.entity_id()) {
                            1
                        } else if before_z <= 1 {
                            let bumped = before_z + 1;
                            doc.next_z_index = doc.next_z_index.max(bumped + 1);
                            bumped
                        } else {
                            before_z
                        };
                        if after_z != before_z {
                            doc.graphics.text_box_zs[idx] = after_z;
                            diff.graphics.push(GraphicMutation::UpdatedTextBoxZ {
                                index: idx,
                                before: before_z,
                                after: after_z,
                            });
                        }
                    }
                }
            }
        }

        XcdxCommand::TranslateEntities {
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
            dx,
            dy,
        } => {
            diff.label = "TranslateEntities".to_string();
            let mut expanded_atoms: BTreeSet<usize> = atom_ids.into_iter().collect();
            if !bond_ids.is_empty() {
                let bset: HashSet<usize> = bond_ids.into_iter().collect();
                for frag in &doc.topology.fragments {
                    for b in &frag.molecule.bonds {
                        if bset.contains(&b.id) {
                            expanded_atoms.insert(b.source);
                            expanded_atoms.insert(b.target);
                        }
                    }
                }
            }
            let final_atoms: Vec<usize> = expanded_atoms.into_iter().collect();
            doc.translate_entities(&final_atoms, &graphic_ids, &text_ids, dx, dy);
            diff.translation = Some(TranslationDelta {
                atom_ids: final_atoms,
                graphic_ids,
                text_ids,
                dx,
                dy,
            });
        }

        XcdxCommand::TransformEntities {
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
            angle_rad,
            scale,
            flip_x,
            flip_y,
        } => {
            diff.label = "TransformEntities".to_string();
            let mut atom_set: HashSet<usize> = atom_ids.into_iter().collect();
            if !bond_ids.is_empty() {
                let bset: HashSet<usize> = bond_ids.into_iter().collect();
                for frag in &doc.topology.fragments {
                    for b in &frag.molecule.bonds {
                        if bset.contains(&b.id) {
                            atom_set.insert(b.source);
                            atom_set.insert(b.target);
                        }
                    }
                }
            }
            let gset: HashSet<usize> = graphic_ids.into_iter().collect();
            let tset: HashSet<usize> = text_ids.into_iter().collect();

            let mut min_x = f32::INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            for frag in &doc.topology.fragments {
                for a in &frag.molecule.atoms {
                    if atom_set.contains(&a.id) {
                        min_x = min_x.min(a.pos[0]);
                        min_y = min_y.min(a.pos[1]);
                        max_x = max_x.max(a.pos[0]);
                        max_y = max_y.max(a.pos[1]);
                    }
                }
            }
            for node in &doc.graphics.nodes {
                if gset.contains(&node.id) {
                    min_x = min_x.min(node.bbox[0]);
                    min_y = min_y.min(node.bbox[1]);
                    max_x = max_x.max(node.bbox[2]);
                    max_y = max_y.max(node.bbox[3]);
                }
            }
            for tb in &doc.graphics.text_boxes {
                if tset.contains(&tb.entity_id()) {
                    let b = tb.bounding_box();
                    min_x = min_x.min(b[0]);
                    min_y = min_y.min(b[1]);
                    max_x = max_x.max(b[2]);
                    max_y = max_y.max(b[3]);
                }
            }
            if min_x <= max_x {
                let cx = (min_x + max_x) * 0.5;
                let cy = (min_y + max_y) * 0.5;
                let (sin_a, cos_a) = angle_rad.sin_cos();
                let sx = if flip_x { -scale } else { scale };
                let sy = if flip_y { -scale } else { scale };

                for frag in &mut doc.topology.fragments {
                    if frag.molecule.atoms.iter().any(|a| atom_set.contains(&a.id)) {
                        let before = frag.clone();
                        for a in &mut frag.molecule.atoms {
                            if atom_set.contains(&a.id) {
                                let rx = (a.pos[0] - cx) * sx;
                                let ry = (a.pos[1] - cy) * sy;
                                let nx = cx + rx * cos_a - ry * sin_a;
                                let ny = cy + rx * sin_a + ry * cos_a;
                                let ddx = nx - a.pos[0];
                                let ddy = ny - a.pos[1];
                                a.pos = [nx, ny];
                                if let Some(ref mut lp) = a.label_pos {
                                    lp[0] += ddx;
                                    lp[1] += ddy;
                                }
                                if let Some(ref mut lb) = a.label_bbox {
                                    lb[0] += ddx;
                                    lb[1] += ddy;
                                    lb[2] += ddx;
                                    lb[3] += ddy;
                                }
                            }
                        }
                        frag.recompute_bbox();
                        let after = frag.clone();
                        diff.fragments.push(FragmentMutation::Updated {
                            fragment_id: after.fragment_id,
                            before,
                            after,
                        });
                    }
                }
                for node in &mut doc.graphics.nodes {
                    if gset.contains(&node.id) {
                        let before = node.clone();
                        if flip_x || flip_y {
                            flip_graphic_entity_in_place(
                                &mut node.entity,
                                [cx, cy],
                                flip_x,
                                flip_y,
                            );
                        }
                        if angle_rad.abs() > 1e-6 || (scale - 1.0).abs() > 1e-6 {
                            transform_graphic_entity_in_place(
                                &mut node.entity,
                                [cx, cy],
                                [cx, cy],
                                angle_rad,
                                scale,
                            );
                        }
                        node.bbox = node.entity.bounding_box();
                        let after = node.clone();
                        diff.graphics.push(GraphicMutation::UpdatedNode {
                            id: node.id,
                            before,
                            after,
                        });
                    }
                }
                for (idx, tb) in doc.graphics.text_boxes.iter_mut().enumerate() {
                    if tset.contains(&tb.entity_id()) {
                        let before = tb.clone();
                        if flip_x || flip_y {
                            flip_graphic_entity_in_place(tb, [cx, cy], flip_x, flip_y);
                        }
                        if angle_rad.abs() > 1e-6 || (scale - 1.0).abs() > 1e-6 {
                            transform_graphic_entity_in_place(
                                tb,
                                [cx, cy],
                                [cx, cy],
                                angle_rad,
                                scale,
                            );
                        }
                        let after = tb.clone();
                        diff.graphics.push(GraphicMutation::UpdatedTextBox {
                            index: idx,
                            before,
                            after,
                        });
                    }
                }
            }
        }

        XcdxCommand::RotateAtoms3D {
            selected_atom_ids,
            yaw_rad,
            pitch_rad,
        } => {
            diff.label = "RotateAtoms3D".to_string();
            let sel_set: HashSet<usize> = selected_atom_ids.iter().copied().collect();
            for frag in &mut doc.topology.fragments {
                if sel_set.is_empty() || frag.molecule.atoms.iter().any(|a| sel_set.contains(&a.id))
                {
                    let deltas = rotate_atoms_3d_deltas(
                        &frag.molecule,
                        &selected_atom_ids,
                        yaw_rad,
                        pitch_rad,
                    );
                    if !deltas.is_empty() {
                        let before = frag.clone();
                        for (aid, _, next_3d) in deltas {
                            if let Some(a) = frag.molecule.get_atom_mut(aid) {
                                let ddx = next_3d[0] - a.pos[0];
                                let ddy = next_3d[1] - a.pos[1];
                                a.pos = [next_3d[0], next_3d[1]];
                                a.pos_z = Some(next_3d[2]);
                                if let Some(ref mut lp) = a.label_pos {
                                    lp[0] += ddx;
                                    lp[1] += ddy;
                                }
                                if let Some(ref mut lb) = a.label_bbox {
                                    lb[0] += ddx;
                                    lb[1] += ddy;
                                    lb[2] += ddx;
                                    lb[3] += ddy;
                                }
                            }
                        }
                        frag.recompute_bbox();
                        let after = frag.clone();
                        diff.fragments.push(FragmentMutation::Updated {
                            fragment_id: after.fragment_id,
                            before,
                            after,
                        });
                    }
                }
            }
        }

        XcdxCommand::AlignEntities {
            mode,
            atom_ids,
            graphic_ids,
            text_ids,
        } => {
            diff.label = "AlignEntities".to_string();
            let align_mode = match mode.to_ascii_lowercase().as_str() {
                "left" => AlignmentMode::Left,
                "right" => AlignmentMode::Right,
                "top" => AlignmentMode::Top,
                "bottom" => AlignmentMode::Bottom,
                "center_x" => AlignmentMode::CenterX,
                "center_y" => AlignmentMode::CenterY,
                _ => return Err(format!("Unknown alignment mode: {}", mode)),
            };
            apply_align_or_distribute(
                doc,
                &mut diff,
                &atom_ids,
                &graphic_ids,
                &text_ids,
                Ok(align_mode),
            );
        }

        XcdxCommand::DistributeEntities {
            mode,
            atom_ids,
            graphic_ids,
            text_ids,
        } => {
            diff.label = "DistributeEntities".to_string();
            let dist_mode = match mode.to_ascii_lowercase().as_str() {
                "horizontal" | "h" => DistributionMode::Horizontal,
                "vertical" | "v" => DistributionMode::Vertical,
                _ => return Err(format!("Unknown distribution mode: {}", mode)),
            };
            apply_align_or_distribute(
                doc,
                &mut diff,
                &atom_ids,
                &graphic_ids,
                &text_ids,
                Err(dist_mode),
            );
        }

        XcdxCommand::CenterOnPage {
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
        } => {
            diff.label = "CenterOnPage".to_string();
            let mut atom_set: BTreeSet<usize> = atom_ids.into_iter().collect();
            let mut graphic_set: BTreeSet<usize> = graphic_ids.into_iter().collect();
            let mut text_set: BTreeSet<usize> = text_ids.into_iter().collect();
            if !bond_ids.is_empty() {
                let bset: HashSet<usize> = bond_ids.into_iter().collect();
                for frag in &doc.topology.fragments {
                    for b in &frag.molecule.bonds {
                        if bset.contains(&b.id) {
                            atom_set.insert(b.source);
                            atom_set.insert(b.target);
                        }
                    }
                }
            }
            let has_explicit =
                !atom_set.is_empty() || !graphic_set.is_empty() || !text_set.is_empty();
            if !has_explicit {
                for frag in &doc.topology.fragments {
                    for a in &frag.molecule.atoms {
                        atom_set.insert(a.id);
                    }
                }
                for n in &doc.graphics.nodes {
                    graphic_set.insert(n.id);
                }
                for tb in &doc.graphics.text_boxes {
                    text_set.insert(tb.entity_id());
                }
            }
            let a_vec: Vec<usize> = atom_set.into_iter().collect();
            let g_vec: Vec<usize> = graphic_set.into_iter().collect();
            let t_vec: Vec<usize> = text_set.into_iter().collect();
            if let Some(sel_bounds) = selection_bounds_in_doc(doc, &a_vec, &[], &g_vec, &t_vec) {
                let pb = doc.document.page.bounds;
                let page_cx = (pb[0] + pb[2]) * 0.5;
                let page_cy = (pb[1] + pb[3]) * 0.5;
                let sel_cx = (sel_bounds[0] + sel_bounds[2]) * 0.5;
                let sel_cy = (sel_bounds[1] + sel_bounds[3]) * 0.5;
                let dx = page_cx - sel_cx;
                let dy = page_cy - sel_cy;
                if dx.abs() > 1e-4 || dy.abs() > 1e-4 {
                    doc.translate_entities(&a_vec, &g_vec, &t_vec, dx, dy);
                    diff.translation = Some(TranslationDelta {
                        atom_ids: a_vec,
                        graphic_ids: g_vec,
                        text_ids: t_vec,
                        dx,
                        dy,
                    });
                }
            }
        }

        XcdxCommand::ClearDocument => {
            diff.label = "ClearDocument".to_string();
            let before_frags = doc.topology.fragments.clone();
            doc.topology.fragments.clear();
            diff.fragments
                .extend(diff_fragments(&before_frags, &doc.topology.fragments));

            while !doc.graphics.nodes.is_empty() {
                let removed = doc.graphics.nodes.remove(0);
                diff.graphics.push(GraphicMutation::RemovedNode {
                    index: 0,
                    node: removed,
                });
            }
            while !doc.graphics.text_boxes.is_empty() {
                let removed = doc.graphics.text_boxes.remove(0);
                let z = if !doc.graphics.text_box_zs.is_empty() {
                    Some(doc.graphics.text_box_zs.remove(0))
                } else {
                    None
                };
                diff.graphics.push(GraphicMutation::RemovedTextBox {
                    index: 0,
                    entity: removed,
                    z,
                });
            }
            doc.graphics.text_box_zs.clear();
            if !doc.graphics.groups.is_empty() {
                let before_groups = doc.graphics.groups.clone();
                doc.graphics.groups.clear();
                diff.graphics.push(GraphicMutation::GroupsChanged {
                    before: before_groups,
                    after: Vec::new(),
                });
            }
        }

        XcdxCommand::AddFrame {
            frame_type,
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
            color,
        } => {
            diff.label = "AddFrame".to_string();
            let raw_bounds = if atom_ids.is_empty()
                && bond_ids.is_empty()
                && graphic_ids.is_empty()
                && text_ids.is_empty()
            {
                if doc.topology.fragments.is_empty()
                    && doc.graphics.nodes.is_empty()
                    && doc.graphics.text_boxes.is_empty()
                {
                    [200.0, 180.0, 420.0, 320.0]
                } else {
                    compute_document_bounds(doc)
                }
            } else {
                selection_bounds_in_doc(doc, &atom_ids, &bond_ids, &graphic_ids, &text_ids)
                    .unwrap_or([200.0, 180.0, 420.0, 320.0])
            };
            let pad = 16.0;
            let bounds = [
                raw_bounds[0] - pad,
                raw_bounds[1] - pad,
                raw_bounds[2] + pad,
                raw_bounds[3] + pad,
            ];
            let color_idx = color
                .as_deref()
                .and_then(|c| ensure_palette_color_idx(&mut doc.document.theme.color_palette, c))
                .or(Some(0));
            let sw = doc.document.style.bond_stroke_width.max(1.0);
            let gid = doc.alloc_id();
            let entity = match frame_type.to_ascii_lowercase().as_str() {
                "brackets" | "square" => GraphicEntity::Bracket {
                    id: gid,
                    bounds,
                    bracket_type: BracketType::Square,
                    charge_label: None,
                    color_idx,
                    lip_size: Some(6.0),
                    single_sided: false,
                },
                "parentheses" | "round" => GraphicEntity::Bracket {
                    id: gid,
                    bounds,
                    bracket_type: BracketType::Round,
                    charge_label: None,
                    color_idx,
                    lip_size: Some(6.0),
                    single_sided: false,
                },
                "braces" | "curly" => GraphicEntity::Bracket {
                    id: gid,
                    bounds,
                    bracket_type: BracketType::Curly,
                    charge_label: None,
                    color_idx,
                    lip_size: Some(6.0),
                    single_sided: false,
                },
                "round_rect" => GraphicEntity::Rectangle {
                    id: gid,
                    bounds,
                    stroke_width: sw,
                    filled: false,
                    dashed: false,
                    color_idx,
                    fill_color_idx: None,
                    corner_radius: Some(8.0),
                    shaded: false,
                    shadow_size: None,
                    shadow_dir: None,
                },
                "rect_shadow" => GraphicEntity::Rectangle {
                    id: gid,
                    bounds,
                    stroke_width: sw,
                    filled: false,
                    dashed: false,
                    color_idx,
                    fill_color_idx: None,
                    corner_radius: None,
                    shaded: false,
                    shadow_size: Some(4.0),
                    shadow_dir: Some([3.0, 3.0]),
                },
                "round_rect_shadow" => GraphicEntity::Rectangle {
                    id: gid,
                    bounds,
                    stroke_width: sw,
                    filled: false,
                    dashed: false,
                    color_idx,
                    fill_color_idx: None,
                    corner_radius: Some(8.0),
                    shaded: false,
                    shadow_size: Some(4.0),
                    shadow_dir: Some([3.0, 3.0]),
                },
                _ => GraphicEntity::Rectangle {
                    id: gid,
                    bounds,
                    stroke_width: sw,
                    filled: false,
                    dashed: false,
                    color_idx,
                    fill_color_idx: None,
                    corner_radius: None,
                    shaded: false,
                    shadow_size: None,
                    shadow_dir: None,
                },
            };
            let (sub_diff, sub_meta) = execute_command(
                doc,
                XcdxCommand::AddGraphic {
                    entity,
                    z_index: None,
                    stroke_color: None,
                    fill_color: None,
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
            meta.added_graphic_ids.extend(sub_meta.added_graphic_ids);
        }

        XcdxCommand::FlattenEntities {
            atom_ids,
            graphic_ids,
            text_ids,
        } => {
            diff.label = "FlattenEntities".to_string();
            let aset: HashSet<usize> = atom_ids.into_iter().collect();
            let gset: HashSet<usize> = graphic_ids.into_iter().collect();
            let tset: HashSet<usize> = text_ids.into_iter().collect();
            let apply_all = aset.is_empty() && gset.is_empty() && tset.is_empty();

            for frag in &mut doc.topology.fragments {
                let mut touched = false;
                let before = frag.clone();
                for a in &mut frag.molecule.atoms {
                    if (apply_all || aset.contains(&a.id))
                        && (a.pos_z.is_some() || a.show_perspective == Some(true))
                    {
                        a.pos_z = None;
                        a.show_perspective = Some(false);
                        touched = true;
                        meta.modified_atom_ids.push(a.id);
                    }
                }
                if touched {
                    frag.recompute_bbox();
                    let after = frag.clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                }
            }

            if !doc.graphics.groups.is_empty() {
                let before_groups = doc.graphics.groups.clone();
                if apply_all {
                    doc.graphics.groups.clear();
                } else {
                    doc.graphics.groups.retain(|grp| {
                        let hits = grp.atom_ids.iter().any(|id| aset.contains(id))
                            || grp.shape_ids.iter().any(|id| gset.contains(id))
                            || grp.arrow_ids.iter().any(|id| gset.contains(id))
                            || grp.bracket_ids.iter().any(|id| gset.contains(id))
                            || grp.text_ids.iter().any(|id| tset.contains(id));
                        !hits
                    });
                }
                if doc.graphics.groups != before_groups {
                    diff.graphics.push(GraphicMutation::GroupsChanged {
                        before: before_groups,
                        after: doc.graphics.groups.clone(),
                    });
                }
            }
        }

        XcdxCommand::PatchSelectionStyle {
            atom_ids,
            bond_ids,
            graphic_ids,
            text_ids,
            color,
            fill_color,
            font_family,
            font_size: new_font_size,
            bold,
            italic,
            underline,
            subscript,
            superscript,
            alignment,
            line_height_pt,
            max_width,
            rotation_deg: next_rotation_deg,
            stroke_style,
            arrowhead_end,
            fill_style,
            line_width,
        } => {
            diff.label = "PatchSelectionStyle".to_string();
            let before_cfg = Box::new(doc.document.clone());
            let palette_len_before = doc.document.theme.color_palette.len();
            let stroke_rgb = color.as_deref().and_then(parse_color_rgb);
            let stroke_idx = stroke_rgb
                .and_then(|rgb| ensure_palette_rgb_idx(&mut doc.document.theme.color_palette, rgb));
            let fill_clear = fill_color.as_deref().is_some_and(|s| {
                let t = s.trim();
                t.eq_ignore_ascii_case("none") || t.eq_ignore_ascii_case("transparent")
            });
            let fill_rgb = fill_color.as_deref().and_then(parse_color_rgb);
            let fill_idx = fill_rgb
                .and_then(|rgb| ensure_palette_rgb_idx(&mut doc.document.theme.color_palette, rgb));

            let aset: HashSet<usize> = atom_ids.into_iter().collect();
            let bset: HashSet<usize> = bond_ids.into_iter().collect();
            let gset: HashSet<usize> = graphic_ids.into_iter().collect();
            let tset: HashSet<usize> = text_ids.into_iter().collect();

            if !aset.is_empty() || !bset.is_empty() {
                for frag in &mut doc.topology.fragments {
                    let before = frag.clone();
                    let mut touched = false;
                    for a in &mut frag.molecule.atoms {
                        if aset.contains(&a.id) {
                            let mut atom_touched = false;
                            if let Some(rgb) = stroke_rgb {
                                a.color = Some(rgb);
                                ensure_palette_rgb_idx(&mut frag.molecule.color_table, rgb);
                                atom_touched = true;
                            }
                            if let Some(ref ff) = font_family {
                                a.font_family = Some(ff.clone());
                                atom_touched = true;
                            }
                            if let Some(fsz) = new_font_size {
                                a.font_size = Some(fsz);
                                atom_touched = true;
                            }
                            let span_touch = font_family.is_some()
                                || new_font_size.is_some()
                                || bold.is_some()
                                || italic.is_some()
                                || underline.is_some()
                                || stroke_idx.is_some();
                            if span_touch {
                                if a.formatted_spans.is_empty() {
                                    refresh_atom_label_spans(a, new_font_size.unwrap_or(font_size));
                                }
                                for sp in &mut a.formatted_spans {
                                    if let Some(ref ff) = font_family {
                                        sp.font_family = Some(ff.clone());
                                    }
                                    if let Some(fsz) = new_font_size {
                                        sp.font_size = fsz;
                                    }
                                    if let Some(b) = bold {
                                        sp.is_bold = b;
                                    }
                                    if let Some(it) = italic {
                                        sp.is_italic = it;
                                    }
                                    if let Some(ul) = underline {
                                        sp.is_underline = ul;
                                    }
                                    if let Some(ci) = stroke_idx {
                                        sp.color_idx = Some(ci);
                                    }
                                }
                                atom_touched = true;
                            }
                            if atom_touched {
                                touched = true;
                                meta.modified_atom_ids.push(a.id);
                            }
                        }
                    }
                    for b in &mut frag.molecule.bonds {
                        if bset.contains(&b.id) {
                            if let Some(rgb) = stroke_rgb {
                                b.color = Some(rgb);
                                ensure_palette_rgb_idx(&mut frag.molecule.color_table, rgb);
                                touched = true;
                                meta.modified_bond_ids.push(b.id);
                            }
                            if let Some(lw) = line_width {
                                b.line_width = Some(lw);
                                touched = true;
                                meta.modified_bond_ids.push(b.id);
                            }
                        }
                    }
                    if touched {
                        frag.recompute_bbox();
                        let after = frag.clone();
                        diff.fragments.push(FragmentMutation::Updated {
                            fragment_id: after.fragment_id,
                            before,
                            after,
                        });
                    }
                }
            }

            for node in &mut doc.graphics.nodes {
                if gset.contains(&node.id) {
                    let before = node.clone();
                    patch_graphic_node_style(
                        &mut node.entity,
                        stroke_idx,
                        fill_idx,
                        fill_clear,
                        line_width,
                        stroke_style.as_deref(),
                        arrowhead_end.as_deref(),
                        fill_style.as_deref(),
                    );
                    let (sh, fh) = resolve_entity_stroke_fill_hexes(
                        &node.entity,
                        &doc.document.theme.color_palette,
                    );
                    node.resolved_stroke_hex = sh;
                    node.resolved_fill_hex = fh;
                    node.bbox = node.entity.bounding_box();
                    let after = node.clone();
                    if after != before {
                        diff.graphics.push(GraphicMutation::UpdatedNode {
                            id: node.id,
                            before,
                            after,
                        });
                        meta.modified_graphic_ids.push(node.id);
                    }
                }
            }

            for (idx, tb) in doc.graphics.text_boxes.iter_mut().enumerate() {
                let tid = tb.entity_id();
                if tset.contains(&tid) || gset.contains(&tid) {
                    let before = tb.clone();
                    if let GraphicEntity::TextBox {
                        spans,
                        justification,
                        line_height_pt: lhp,
                        max_width: mw,
                        rotation_deg: rdeg,
                        bounding_box,
                        ..
                    } = tb
                    {
                        for sp in spans.iter_mut() {
                            if let Some(ref ff) = font_family {
                                sp.font_family = Some(ff.clone());
                            }
                            if let Some(fsz) = new_font_size {
                                sp.font_size = fsz;
                            }
                            if let Some(b) = bold {
                                sp.is_bold = b;
                            }
                            if let Some(it) = italic {
                                sp.is_italic = it;
                            }
                            if let Some(ul) = underline {
                                sp.is_underline = ul;
                            }
                            if let Some(sub) = subscript {
                                sp.is_subscript = sub;
                            }
                            if let Some(sup) = superscript {
                                sp.is_superscript = sup;
                            }
                            if let Some(ci) = stroke_idx {
                                sp.color_idx = Some(ci);
                            }
                        }
                        if let Some(ref align) = alignment {
                            *justification = Some(align.clone());
                        }
                        if let Some(lh) = line_height_pt {
                            *lhp = Some(lh);
                        }
                        if let Some(w) = max_width {
                            *mw = if w > 8.0 { Some(w) } else { None };
                        }
                        if let Some(deg) = next_rotation_deg {
                            *rdeg = deg;
                        }
                        *bounding_box = None;
                    }
                    let after = tb.clone();
                    if after != before {
                        diff.graphics.push(GraphicMutation::UpdatedTextBox {
                            index: idx,
                            before,
                            after,
                        });
                        meta.modified_text_ids.push(tid);
                    }
                }
            }

            if doc.document.theme.color_palette.len() != palette_len_before {
                diff.doc_config = Some(DocConfigMutation {
                    before: before_cfg,
                    after: Box::new(doc.document.clone()),
                });
            }
        }

        XcdxCommand::CleanUp2D {
            fragment_ids,
            target_bond_length,
        } => {
            diff.label = "CleanUp2D".to_string();
            let opts = CleanUpOptions {
                target_bond_length: target_bond_length.unwrap_or(bl) as f64,
                ..Default::default()
            };
            let filter_set: Option<HashSet<usize>> =
                fragment_ids.map(|ids| ids.into_iter().collect());
            for frag in &mut doc.topology.fragments {
                if filter_set
                    .as_ref()
                    .is_none_or(|s| s.contains(&frag.fragment_id))
                    && !frag.molecule.atoms.is_empty()
                {
                    let before = frag.clone();
                    let _ = cleanup_molecule_2d(&mut frag.molecule, &opts);
                    frag.recompute_bbox();
                    let after = frag.clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                }
            }
        }

        XcdxCommand::SetPageSetup { page_setup } => {
            diff.label = "SetPageSetup".to_string();
            let before = Box::new(doc.document.clone());
            doc.document.page = page_setup.to_cdxml_page();
            let after = Box::new(doc.document.clone());
            diff.doc_config = Some(DocConfigMutation { before, after });
        }

        XcdxCommand::ApplyStyle { style, theme } => {
            diff.label = "ApplyStyle".to_string();
            let before = Box::new(doc.document.clone());
            doc.document.style = style;
            if let Some(t) = theme {
                doc.document.theme = t;
            }
            let after = Box::new(doc.document.clone());
            diff.doc_config = Some(DocConfigMutation { before, after });
        }

        XcdxCommand::ApplyStructureAction {
            action,
            atom_ids,
            bond_ids,
            extra,
        } => {
            diff.label = format!("ApplyStructureAction:{}", action);
            let aset: HashSet<usize> = atom_ids.into_iter().collect();
            let bset: HashSet<usize> = bond_ids.into_iter().collect();
            let select_all = aset.is_empty() && bset.is_empty();

            match action.as_str() {
                "clear_annotations" => {
                    let count = doc.graphics.text_boxes.len();
                    for idx in (0..count).rev() {
                        let entity = doc.graphics.text_boxes.remove(idx);
                        let z = if idx < doc.graphics.text_box_zs.len() {
                            Some(doc.graphics.text_box_zs.remove(idx))
                        } else {
                            None
                        };
                        diff.graphics.push(GraphicMutation::RemovedTextBox {
                            index: idx,
                            entity,
                            z,
                        });
                    }
                    meta.changed_count = count;
                }
                "autonumber_reaction" => {
                    let before_cfg = doc.document.clone();
                    if let Some(serde_json::Value::Array(prev_ids)) =
                        doc.document.extra.remove("reaction_number_ids")
                    {
                        let remove_set: HashSet<usize> = prev_ids
                            .iter()
                            .filter_map(|v| v.as_u64().map(|n| n as usize))
                            .collect();
                        for idx in (0..doc.graphics.text_boxes.len()).rev() {
                            if remove_set.contains(&doc.graphics.text_boxes[idx].entity_id()) {
                                let entity = doc.graphics.text_boxes.remove(idx);
                                let z = if idx < doc.graphics.text_box_zs.len() {
                                    Some(doc.graphics.text_box_zs.remove(idx))
                                } else {
                                    None
                                };
                                diff.graphics.push(GraphicMutation::RemovedTextBox {
                                    index: idx,
                                    entity,
                                    z,
                                });
                            }
                        }
                    }

                    let labels = chemdraw_plugins::compute_reaction_number_labels(doc);
                    let mut new_ids = Vec::with_capacity(labels.len());
                    for item in labels {
                        let tid = doc.alloc_id();
                        let z = doc.alloc_z();
                        let entity = GraphicEntity::TextBox {
                            id: tid,
                            pos: item.pos,
                            spans: vec![TextSpan {
                                text: item.label,
                                font_family: Some("Arial".to_string()),
                                font_size: font_size.max(11.0),
                                is_subscript: false,
                                is_superscript: false,
                                is_bold: true,
                                is_italic: false,
                                is_underline: false,
                                color_idx: Some(0),
                            }],
                            bounding_box: None,
                            justification: Some("center".to_string()),
                            rotation_deg: 0.0,
                            line_height_pt: None,
                            max_width: None,
                        };
                        let idx = doc.graphics.text_boxes.len();
                        doc.graphics.text_boxes.push(entity.clone());
                        doc.graphics.text_box_zs.push(z);
                        diff.graphics.push(GraphicMutation::AddedTextBox {
                            index: idx,
                            entity,
                            z: Some(z),
                        });
                        meta.added_text_ids.push(tid);
                        new_ids.push(serde_json::Value::from(tid as u64));
                    }
                    doc.document.extra.insert(
                        "reaction_number_ids".to_string(),
                        serde_json::Value::Array(new_ids.clone()),
                    );
                    if doc.document != before_cfg {
                        diff.doc_config = Some(DocConfigMutation {
                            before: Box::new(before_cfg),
                            after: Box::new(doc.document.clone()),
                        });
                    }
                    meta.changed_count = new_ids.len();
                }
                "clear_reaction_numbers" => {
                    let before_cfg = doc.document.clone();
                    let tracked_ids: HashSet<usize> = doc
                        .document
                        .extra
                        .remove("reaction_number_ids")
                        .and_then(|v| v.as_array().cloned())
                        .unwrap_or_default()
                        .into_iter()
                        .filter_map(|v| v.as_u64().map(|n| n as usize))
                        .collect();
                    let mut removed = 0usize;
                    for idx in (0..doc.graphics.text_boxes.len()).rev() {
                        let should_remove = if !tracked_ids.is_empty() {
                            tracked_ids.contains(&doc.graphics.text_boxes[idx].entity_id())
                        } else if let GraphicEntity::TextBox { spans, .. } =
                            &doc.graphics.text_boxes[idx]
                        {
                            let txt: String = spans.iter().map(|s| s.text.as_str()).collect();
                            let t = txt.trim();
                            !t.is_empty()
                                && t.len() <= 3
                                && t.chars().next().is_some_and(|c| c.is_ascii_digit())
                        } else {
                            false
                        };
                        if should_remove {
                            let entity = doc.graphics.text_boxes.remove(idx);
                            let z = if idx < doc.graphics.text_box_zs.len() {
                                Some(doc.graphics.text_box_zs.remove(idx))
                            } else {
                                None
                            };
                            diff.graphics.push(GraphicMutation::RemovedTextBox {
                                index: idx,
                                entity,
                                z,
                            });
                            removed += 1;
                        }
                    }
                    if doc.document != before_cfg {
                        diff.doc_config = Some(DocConfigMutation {
                            before: Box::new(before_cfg),
                            after: Box::new(doc.document.clone()),
                        });
                    }
                    meta.changed_count = removed;
                }
                "map_reaction" => {
                    let pairs = chemdraw_plugins::compute_reaction_atom_mapping(doc);
                    if !pairs.is_empty() {
                        let map_lookup: HashMap<usize, usize> = pairs.into_iter().collect();
                        let mut changed = 0usize;
                        for frag in &mut doc.topology.fragments {
                            let before = frag.clone();
                            let mut frag_touched = false;
                            for a in &mut frag.molecule.atoms {
                                if let Some(&mnum) = map_lookup.get(&a.id) {
                                    a.custom_label = Some(format!("{}:{}", a.element, mnum));
                                    refresh_atom_label_spans(a, font_size);
                                    frag_touched = true;
                                    changed += 1;
                                }
                            }
                            if frag_touched {
                                frag.recompute_bbox();
                                let after = frag.clone();
                                diff.fragments.push(FragmentMutation::Updated {
                                    fragment_id: after.fragment_id,
                                    before,
                                    after,
                                });
                            }
                        }
                        meta.changed_count = changed;
                    } else {
                        let mut counter = 1usize;
                        for frag in &mut doc.topology.fragments {
                            let before = frag.clone();
                            let mut frag_touched = false;
                            for a in &mut frag.molecule.atoms {
                                if (select_all || aset.contains(&a.id)) && a.element != "H" {
                                    a.custom_label = Some(format!("{}:{}", a.element, counter));
                                    refresh_atom_label_spans(a, font_size);
                                    counter += 1;
                                    frag_touched = true;
                                }
                            }
                            if frag_touched {
                                frag.recompute_bbox();
                                let after = frag.clone();
                                diff.fragments.push(FragmentMutation::Updated {
                                    fragment_id: after.fragment_id,
                                    before,
                                    after,
                                });
                            }
                        }
                        meta.changed_count = counter.saturating_sub(1);
                    }
                }
                "conformer_3d" | "cleanup_3d" => {
                    let mut total_changed = 0usize;
                    for frag in &mut doc.topology.fragments {
                        let matches_frag =
                            select_all || frag.molecule.atoms.iter().any(|a| aset.contains(&a.id));
                        if !matches_frag || frag.molecule.atoms.is_empty() {
                            continue;
                        }
                        if let Ok(mol3d) = generate_3d_coordinates(&frag.molecule) {
                            let before = frag.clone();
                            let mut cx = 0.0f32;
                            let mut cy = 0.0f32;
                            for a in &frag.molecule.atoms {
                                cx += a.pos[0];
                                cy += a.pos[1];
                            }
                            let n = frag.molecule.atoms.len() as f32;
                            cx /= n;
                            cy /= n;

                            let map3d: HashMap<usize, [f32; 3]> =
                                mol3d.atoms.into_iter().map(|a| (a.id, a.pos)).collect();
                            for a in &mut frag.molecule.atoms {
                                if let Some(p3) = map3d.get(&a.id) {
                                    a.pos = [cx + p3[0] * 22.0, cy - p3[1] * 22.0];
                                    a.pos_z = Some(p3[2] * 22.0);
                                    a.show_perspective = Some(true);
                                    total_changed += 1;
                                }
                            }
                            for b in &mut frag.molecule.bonds {
                                b.show_perspective = Some(true);
                            }
                            frag.recompute_bbox();
                            let after = frag.clone();
                            diff.fragments.push(FragmentMutation::Updated {
                                fragment_id: after.fragment_id,
                                before,
                                after,
                            });
                        }
                    }
                    meta.changed_count = total_changed;
                }
                "toggle_aromatic" => {
                    let mut total_changed = 0usize;
                    for frag in &mut doc.topology.fragments {
                        let frag_bonds: Vec<usize> = frag
                            .molecule
                            .bonds
                            .iter()
                            .filter(|b| {
                                select_all
                                    || bset.contains(&b.id)
                                    || (bset.is_empty()
                                        && (aset.contains(&b.source) || aset.contains(&b.target)))
                            })
                            .map(|b| b.id)
                            .collect();
                        if !select_all && frag_bonds.is_empty() {
                            continue;
                        }
                        let before = frag.clone();
                        let scoped_bonds = if select_all {
                            Vec::new()
                        } else {
                            frag_bonds.clone()
                        };
                        let mut changed = if chemdraw_plugins::find_embedded_python_path().is_some()
                        {
                            chemdraw_plugins::rdkit_toggle_aromatic(
                                &mut frag.molecule,
                                &scoped_bonds,
                            )
                            .unwrap_or(0)
                        } else {
                            0
                        };
                        if changed == 0 {
                            changed = chemdraw_bridge::chemistry::apply_structure_action(
                                &mut frag.molecule,
                                "toggle_aromatic",
                                &[],
                                &scoped_bonds,
                                None,
                            )?;
                        }
                        if changed > 0 {
                            total_changed += changed;
                            frag.recompute_bbox();
                            let after = frag.clone();
                            diff.fragments.push(FragmentMutation::Updated {
                                fragment_id: after.fragment_id,
                                before,
                                after,
                            });
                        }
                    }
                    meta.changed_count = total_changed;
                }
                "expand_labels" => {
                    let custom_pairs: Vec<(String, String)> = extra
                        .as_deref()
                        .and_then(|raw| serde_json::from_str::<Vec<(String, String)>>(raw).ok())
                        .unwrap_or_default();
                    let bond_len = doc.document.style.bond_length.max(24.0);
                    let mut next_id = doc.alloc_id();
                    let mut total_changed = 0usize;

                    for frag in &mut doc.topology.fragments {
                        let frag_atoms: Vec<usize> = frag
                            .molecule
                            .atoms
                            .iter()
                            .filter(|a| select_all || aset.contains(&a.id))
                            .map(|a| a.id)
                            .collect();
                        if frag_atoms.is_empty() {
                            continue;
                        }
                        let before = frag.clone();
                        let expanded = chemdraw_plugins::expand_labels_on_molecule(
                            &mut frag.molecule,
                            &frag_atoms,
                            &custom_pairs,
                            bond_len,
                            || {
                                let id = next_id;
                                next_id += 1;
                                id
                            },
                        )?;
                        if expanded > 0 {
                            for a in &mut frag.molecule.atoms {
                                refresh_atom_label_spans(a, font_size);
                            }
                            total_changed += expanded;
                            frag.recompute_bbox();
                            let after = frag.clone();
                            diff.fragments.push(FragmentMutation::Updated {
                                fragment_id: after.fragment_id,
                                before,
                                after,
                            });
                        }
                    }
                    doc.sync_id_counters();
                    meta.changed_count = total_changed;
                }
                "contract_labels" => {
                    #[derive(Deserialize, Default)]
                    struct ContractExtraPayload {
                        #[serde(default)]
                        label: Option<String>,
                        #[serde(default)]
                        custom_nicknames: Vec<(String, String)>,
                    }
                    let parsed_extra: ContractExtraPayload = extra
                        .as_deref()
                        .and_then(|raw| {
                            if raw.trim_start().starts_with('{') {
                                serde_json::from_str::<ContractExtraPayload>(raw).ok()
                            } else {
                                Some(ContractExtraPayload {
                                    label: Some(raw.to_string()),
                                    custom_nicknames: Vec::new(),
                                })
                            }
                        })
                        .unwrap_or_default();

                    if aset.is_empty() {
                        return Err("Select substituent atoms to contract into a label".to_string());
                    }
                    let mut total_changed = 0usize;
                    for frag in &mut doc.topology.fragments {
                        let frag_sel: Vec<usize> = frag
                            .molecule
                            .atoms
                            .iter()
                            .filter(|a| aset.contains(&a.id))
                            .map(|a| a.id)
                            .collect();
                        if frag_sel.is_empty() {
                            continue;
                        }
                        let before = frag.clone();
                        let (contracted_n, _) = chemdraw_plugins::contract_labels_on_molecule(
                            &mut frag.molecule,
                            &frag_sel,
                            parsed_extra.label.as_deref(),
                            &parsed_extra.custom_nicknames,
                        )?;
                        if contracted_n > 0 {
                            for a in &mut frag.molecule.atoms {
                                refresh_atom_label_spans(a, font_size);
                            }
                            total_changed += 1;
                            frag.recompute_bbox();
                            let after = frag.clone();
                            diff.fragments.push(FragmentMutation::Updated {
                                fragment_id: after.fragment_id,
                                before,
                                after,
                            });
                        }
                    }
                    meta.changed_count = total_changed;
                }
                "clean_biopolymer" => {
                    let bond_len = doc.document.style.bond_length.max(24.0);
                    let mut total_changed = 0usize;
                    for frag in &mut doc.topology.fragments {
                        let matches_frag =
                            select_all || frag.molecule.atoms.iter().any(|a| aset.contains(&a.id));
                        if !matches_frag || frag.molecule.atoms.is_empty() {
                            continue;
                        }
                        let before = frag.clone();
                        let changed = if chemdraw_plugins::find_embedded_python_path().is_some() {
                            chemdraw_plugins::rdkit_depict_molecule_2d(
                                &mut frag.molecule,
                                bond_len,
                                true,
                            )
                            .unwrap_or_else(|_| {
                                let _ = cleanup_molecule_2d(
                                    &mut frag.molecule,
                                    &CleanUpOptions {
                                        target_bond_length: bond_len as f64,
                                        ..CleanUpOptions::default()
                                    },
                                );
                                frag.molecule.atoms.len()
                            })
                        } else {
                            let _ = cleanup_molecule_2d(
                                &mut frag.molecule,
                                &CleanUpOptions {
                                    target_bond_length: bond_len as f64,
                                    ..CleanUpOptions::default()
                                },
                            );
                            frag.molecule.atoms.len()
                        };
                        if changed > 0 {
                            for a in &mut frag.molecule.atoms {
                                refresh_atom_label_spans(a, font_size);
                            }
                            frag.recompute_bbox();
                            let after = frag.clone();
                            diff.fragments.push(FragmentMutation::Updated {
                                fragment_id: after.fragment_id,
                                before,
                                after,
                            });
                            total_changed += changed;
                        }
                    }
                    meta.changed_count = total_changed;
                }
                "cleanup_reaction" | "augmented_cleanup_reaction" => {
                    let augmented = action == "augmented_cleanup_reaction";
                    let bond_len = doc.document.style.bond_length.max(24.0);
                    let mut total_changed = 0usize;

                    // Step 1: 2D clean up every chemical fragment first
                    for frag in &mut doc.topology.fragments {
                        if frag.molecule.atoms.is_empty() {
                            continue;
                        }
                        let before = frag.clone();
                        let _ = cleanup_molecule_2d(
                            &mut frag.molecule,
                            &CleanUpOptions {
                                target_bond_length: bond_len as f64,
                                ..CleanUpOptions::default()
                            },
                        );
                        frag.recompute_bbox();
                        if frag.molecule != before.molecule {
                            let after = frag.clone();
                            diff.fragments.push(FragmentMutation::Updated {
                                fragment_id: after.fragment_id,
                                before,
                                after,
                            });
                            total_changed += 1;
                        }
                    }

                    // Step 2: Locate primary reaction arrow and align reactants / arrow / products on horizontal baseline
                    let arrow_node_idx = doc
                        .graphics
                        .nodes
                        .iter()
                        .enumerate()
                        .filter_map(|(idx, n)| match &n.entity {
                            GraphicEntity::Arrow { start, end, .. } => {
                                Some((idx, (end[0] - start[0]).hypot(end[1] - start[1])))
                            }
                            _ => None,
                        })
                        .max_by(|a, b| a.1.partial_cmp(&b.1).unwrap_or(std::cmp::Ordering::Equal))
                        .map(|(idx, _)| idx);

                    let baseline_y = if let Some(aidx) = arrow_node_idx
                        && let GraphicEntity::Arrow { start, end, .. } =
                            &doc.graphics.nodes[aidx].entity
                    {
                        (start[1] + end[1]) * 0.5
                    } else if !doc.topology.fragments.is_empty() {
                        let sum_y: f32 = doc
                            .topology
                            .fragments
                            .iter()
                            .map(|f| (f.bbox[1] + f.bbox[3]) * 0.5)
                            .sum();
                        sum_y / (doc.topology.fragments.len() as f32)
                    } else {
                        220.0
                    };

                    if let Ok(report) =
                        chemdraw_plugins::analyze_stoichiometry_on_xcdx(doc, None, None)
                    {
                        let mut reactant_fidxs = Vec::new();
                        let mut reagent_fidxs = Vec::new();
                        let mut product_fidxs = Vec::new();

                        for comp in &report.components {
                            let Some(&first_aid) = comp.atom_ids.first() else {
                                continue;
                            };
                            if let Some(fidx) = doc.topology.find_atom_fragment_index(first_aid) {
                                match comp.role.as_str() {
                                    "reactant" => {
                                        if !reactant_fidxs.contains(&fidx) {
                                            reactant_fidxs.push(fidx);
                                        }
                                    }
                                    "reagent" => {
                                        if !reagent_fidxs.contains(&fidx) {
                                            reagent_fidxs.push(fidx);
                                        }
                                    }
                                    _ => {
                                        if !product_fidxs.contains(&fidx) {
                                            product_fidxs.push(fidx);
                                        }
                                    }
                                }
                            }
                        }

                        let start_x = doc
                            .topology
                            .fragments
                            .iter()
                            .map(|f| f.bbox[0])
                            .fold(f32::INFINITY, f32::min);
                        let mut cursor_x = if start_x.is_finite() {
                            start_x.max(60.0)
                        } else {
                            80.0
                        };
                        let inter_species_gap = 44.0f32;

                        for &fidx in &reactant_fidxs {
                            let before = doc.topology.fragments[fidx].clone();
                            let w = (before.bbox[2] - before.bbox[0]).max(20.0);
                            let cy = (before.bbox[1] + before.bbox[3]) * 0.5;
                            let dx = cursor_x - before.bbox[0];
                            let dy = baseline_y - cy;
                            if dx.abs() > 0.5 || dy.abs() > 0.5 {
                                for a in &mut doc.topology.fragments[fidx].molecule.atoms {
                                    a.pos[0] += dx;
                                    a.pos[1] += dy;
                                }
                                doc.topology.fragments[fidx].recompute_bbox();
                                let after = doc.topology.fragments[fidx].clone();
                                diff.fragments.push(FragmentMutation::Updated {
                                    fragment_id: after.fragment_id,
                                    before,
                                    after,
                                });
                                total_changed += 1;
                            }
                            cursor_x += w + inter_species_gap;
                        }

                        let arrow_start_x = cursor_x;
                        let mut arrow_end_x = cursor_x + 96.0;
                        if let Some(aidx) = arrow_node_idx {
                            let before_node = doc.graphics.nodes[aidx].clone();
                            if let GraphicEntity::Arrow { start, end, .. } =
                                &mut doc.graphics.nodes[aidx].entity
                            {
                                let orig_len =
                                    (end[0] - start[0]).hypot(end[1] - start[1]).max(78.0);
                                start[0] = arrow_start_x;
                                start[1] = baseline_y;
                                end[0] = arrow_start_x + orig_len;
                                end[1] = baseline_y;
                                arrow_end_x = end[0];
                            }
                            doc.graphics.nodes[aidx].bbox =
                                doc.graphics.nodes[aidx].entity.bounding_box();
                            let after_node = doc.graphics.nodes[aidx].clone();
                            if after_node != before_node {
                                diff.graphics.push(GraphicMutation::UpdatedNode {
                                    id: after_node.id,
                                    before: before_node,
                                    after: after_node,
                                });
                                total_changed += 1;
                            }
                        }

                        let arrow_mid_x = (arrow_start_x + arrow_end_x) * 0.5;
                        for (r_ord, &fidx) in reagent_fidxs.iter().enumerate() {
                            let before = doc.topology.fragments[fidx].clone();
                            let cx = (before.bbox[0] + before.bbox[2]) * 0.5;
                            let cy = (before.bbox[1] + before.bbox[3]) * 0.5;
                            let target_y = if r_ord % 2 == 0 {
                                baseline_y - 42.0
                            } else {
                                baseline_y + 42.0
                            };
                            let dx = arrow_mid_x - cx;
                            let dy = target_y - cy;
                            if dx.abs() > 0.5 || dy.abs() > 0.5 {
                                for a in &mut doc.topology.fragments[fidx].molecule.atoms {
                                    a.pos[0] += dx;
                                    a.pos[1] += dy;
                                }
                                doc.topology.fragments[fidx].recompute_bbox();
                                let after = doc.topology.fragments[fidx].clone();
                                diff.fragments.push(FragmentMutation::Updated {
                                    fragment_id: after.fragment_id,
                                    before,
                                    after,
                                });
                                total_changed += 1;
                            }
                        }

                        cursor_x = arrow_end_x + inter_species_gap;
                        for &fidx in &product_fidxs {
                            let before = doc.topology.fragments[fidx].clone();
                            let w = (before.bbox[2] - before.bbox[0]).max(20.0);
                            let cy = (before.bbox[1] + before.bbox[3]) * 0.5;
                            let dx = cursor_x - before.bbox[0];
                            let dy = baseline_y - cy;
                            if dx.abs() > 0.5 || dy.abs() > 0.5 {
                                for a in &mut doc.topology.fragments[fidx].molecule.atoms {
                                    a.pos[0] += dx;
                                    a.pos[1] += dy;
                                }
                                doc.topology.fragments[fidx].recompute_bbox();
                                let after = doc.topology.fragments[fidx].clone();
                                diff.fragments.push(FragmentMutation::Updated {
                                    fragment_id: after.fragment_id,
                                    before,
                                    after,
                                });
                                total_changed += 1;
                            }
                            cursor_x += w + inter_species_gap;
                        }

                        // Augmented mode: snap nearby condition/reagent TextBoxes neatly above/below arrow shaft
                        if augmented {
                            let mut above_slot = 0usize;
                            let mut below_slot = 0usize;
                            for tidx in 0..doc.graphics.text_boxes.len() {
                                let tb_bbox = doc.graphics.text_boxes[tidx].bounding_box();
                                let tcx = (tb_bbox[0] + tb_bbox[2]) * 0.5;
                                let tcy = (tb_bbox[1] + tb_bbox[3]) * 0.5;
                                if tcx >= arrow_start_x - 50.0
                                    && tcx <= arrow_end_x + 50.0
                                    && (tcy - baseline_y).abs() <= 95.0
                                {
                                    let before_tb = doc.graphics.text_boxes[tidx].clone();
                                    let is_above = tcy <= baseline_y;
                                    let next_y = if is_above {
                                        above_slot += 1;
                                        baseline_y - 18.0 * (above_slot as f32)
                                    } else {
                                        below_slot += 1;
                                        baseline_y + 22.0 * (below_slot as f32)
                                    };
                                    if let GraphicEntity::TextBox {
                                        pos,
                                        justification,
                                        bounding_box,
                                        ..
                                    } = &mut doc.graphics.text_boxes[tidx]
                                    {
                                        pos[0] = arrow_mid_x;
                                        pos[1] = next_y;
                                        *justification = Some("center".to_string());
                                        *bounding_box = None;
                                    }
                                    let after_tb = doc.graphics.text_boxes[tidx].clone();
                                    if after_tb != before_tb {
                                        diff.graphics.push(GraphicMutation::UpdatedTextBox {
                                            index: tidx,
                                            before: before_tb,
                                            after: after_tb,
                                        });
                                        total_changed += 1;
                                    }
                                }
                            }
                        }
                    }
                    meta.changed_count = total_changed.max(1);
                }
                "structure_to_name_caption" => {
                    let custom_pairs: Vec<(String, String)> = extra
                        .as_deref()
                        .and_then(|raw| serde_json::from_str::<Vec<(String, String)>>(raw).ok())
                        .unwrap_or_default();
                    let sel_vec: Vec<usize> = aset.iter().copied().collect();
                    let sel_slice = if sel_vec.is_empty() {
                        None
                    } else {
                        Some(sel_vec.as_slice())
                    };
                    let named = chemdraw_plugins::structure_to_iupac_or_common_name(
                        doc,
                        sel_slice,
                        &custom_pairs,
                    )?;
                    let mut min_x = f32::INFINITY;
                    let mut max_x = f32::NEG_INFINITY;
                    let mut max_y = f32::NEG_INFINITY;
                    for frag in &doc.topology.fragments {
                        for a in &frag.molecule.atoms {
                            if select_all || aset.contains(&a.id) {
                                min_x = min_x.min(a.pos[0]);
                                max_x = max_x.max(a.pos[0]);
                                max_y = max_y.max(a.pos[1]);
                            }
                        }
                    }
                    if min_x.is_finite() && max_y.is_finite() {
                        let tid = doc.alloc_id();
                        let z = doc.alloc_z();
                        let entity = GraphicEntity::TextBox {
                            id: tid,
                            pos: [(min_x + max_x) * 0.5, max_y + 24.0],
                            spans: vec![TextSpan {
                                text: named.preferred_name,
                                font_family: Some("Arial".to_string()),
                                font_size: font_size.max(10.5),
                                is_subscript: false,
                                is_superscript: false,
                                is_bold: false,
                                is_italic: false,
                                is_underline: false,
                                color_idx: Some(0),
                            }],
                            bounding_box: None,
                            justification: Some("center".to_string()),
                            rotation_deg: 0.0,
                            line_height_pt: None,
                            max_width: None,
                        };
                        let idx = doc.graphics.text_boxes.len();
                        doc.graphics.text_boxes.push(entity.clone());
                        doc.graphics.text_box_zs.push(z);
                        diff.graphics.push(GraphicMutation::AddedTextBox {
                            index: idx,
                            entity,
                            z: Some(z),
                        });
                        meta.added_text_ids.push(tid);
                        meta.changed_count = 1;
                    }
                }
                "add_multicenter" | "add_variable" => {
                    let is_multicenter = action == "add_multicenter";
                    let bond_len = doc.document.style.bond_length.max(26.0);
                    let mut next_id = doc.alloc_id();
                    let mut alloc = || {
                        let id = next_id;
                        next_id += 1;
                        id
                    };

                    let target_fidx = doc
                        .topology
                        .fragments
                        .iter()
                        .position(|f| {
                            if !aset.is_empty() {
                                f.molecule.atoms.iter().any(|a| aset.contains(&a.id))
                            } else {
                                f.molecule.atoms.len() >= 3
                            }
                        })
                        .ok_or_else(|| {
                            "Select at least 2 ring/ligand atoms to attach coordination or variable bond"
                                .to_string()
                        })?;

                    let ring_atoms: Vec<[f32; 2]> = doc.topology.fragments[target_fidx]
                        .molecule
                        .atoms
                        .iter()
                        .filter(|a| aset.is_empty() || aset.contains(&a.id))
                        .map(|a| a.pos)
                        .collect();
                    let ring_ids: Vec<usize> = doc.topology.fragments[target_fidx]
                        .molecule
                        .atoms
                        .iter()
                        .filter(|a| aset.is_empty() || aset.contains(&a.id))
                        .map(|a| a.id)
                        .collect();
                    if ring_atoms.len() < 2 {
                        return Err(
                            "Select at least 2 atoms to compute attachment centroid".to_string()
                        );
                    }

                    let before = doc.topology.fragments[target_fidx].clone();
                    let n = ring_atoms.len() as f32;
                    let cx = ring_atoms.iter().map(|p| p[0]).sum::<f32>() / n;
                    let cy = ring_atoms.iter().map(|p| p[1]).sum::<f32>() / n;

                    let center_id = alloc();
                    let mut center_atom = Atom::new(center_id, "*", [cx, cy]);
                    if is_multicenter {
                        center_atom.custom_label = Some("η".to_string());
                        center_atom.node_type = Some("MultiCenter".to_string());
                        doc.topology.fragments[target_fidx]
                            .molecule
                            .atoms
                            .push(center_atom);
                        for &rid in &ring_ids {
                            let bid = alloc();
                            doc.topology.fragments[target_fidx]
                                .molecule
                                .bonds
                                .push(Bond::new(bid, center_id, rid, BondType::Dotted));
                        }
                        // Sprout metal coordination target below centroid
                        let metal_id = alloc();
                        let metal_label = extra
                            .as_deref()
                            .map(str::trim)
                            .filter(|s| !s.is_empty())
                            .unwrap_or("Fe");
                        let metal_atom =
                            Atom::new(metal_id, metal_label, [cx, cy + bond_len * 1.25]);
                        doc.topology.fragments[target_fidx]
                            .molecule
                            .atoms
                            .push(metal_atom);
                        let mbid = alloc();
                        doc.topology.fragments[target_fidx]
                            .molecule
                            .bonds
                            .push(Bond::new(mbid, center_id, metal_id, BondType::Dative));
                        meta.added_atom_ids.extend([center_id, metal_id]);
                    } else {
                        center_atom.custom_label = Some("*".to_string());
                        center_atom.node_type = Some("VariableAttachment".to_string());
                        doc.topology.fragments[target_fidx]
                            .molecule
                            .atoms
                            .push(center_atom);
                        let sub_id = alloc();
                        let sub_label = extra
                            .as_deref()
                            .map(str::trim)
                            .filter(|s| !s.is_empty())
                            .unwrap_or("R");
                        let mut sub_atom = Atom::new(sub_id, "C", [cx + bond_len * 1.35, cy]);
                        sub_atom.custom_label = Some(sub_label.to_string());
                        doc.topology.fragments[target_fidx]
                            .molecule
                            .atoms
                            .push(sub_atom);
                        let vbid = alloc();
                        doc.topology.fragments[target_fidx]
                            .molecule
                            .bonds
                            .push(Bond::new(
                                vbid,
                                center_id,
                                sub_id,
                                BondType::SingleOrAromatic,
                            ));
                        meta.added_atom_ids.extend([center_id, sub_id]);
                    }

                    for a in &mut doc.topology.fragments[target_fidx].molecule.atoms {
                        refresh_atom_label_spans(a, font_size);
                    }
                    doc.topology.fragments[target_fidx].recompute_bbox();
                    let after = doc.topology.fragments[target_fidx].clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                    doc.sync_id_counters();
                    meta.changed_count = 1;
                }
                "expand_generic_canvas" => {
                    #[derive(Deserialize)]
                    struct ExpandGenericPayload {
                        scaffold_smiles: String,
                        r_groups: Vec<chemdraw_plugins::RGroupInputDto>,
                        #[serde(default)]
                        r_logic_rules: Vec<chemdraw_plugins::RLogicRuleDto>,
                    }
                    let payload: ExpandGenericPayload = if let Some(raw) = extra.as_deref()
                        && !raw.trim().is_empty()
                    {
                        serde_json::from_str(raw)
                            .map_err(|e| format!("Invalid Markush payload: {}", e))?
                    } else {
                        let base_mol = doc.merged_molecule();
                        let smi = if base_mol.atoms.is_empty() {
                            "c1c([R1])ccc([R2])c1".to_string()
                        } else {
                            chemdraw_algorithms::molecule_to_smiles(&base_mol)
                        };
                        let saved_rules = doc
                            .document
                            .extra
                            .get("r_logic_rules")
                            .and_then(|v| {
                                serde_json::from_value::<Vec<chemdraw_plugins::RLogicRuleDto>>(
                                    v.clone(),
                                )
                                .ok()
                            })
                            .unwrap_or_default();
                        ExpandGenericPayload {
                            scaffold_smiles: smi,
                            r_groups: vec![
                                chemdraw_plugins::RGroupInputDto {
                                    label: "R1".to_string(),
                                    substituents: vec![
                                        "H".to_string(),
                                        "C".to_string(),
                                        "Cl".to_string(),
                                    ],
                                },
                                chemdraw_plugins::RGroupInputDto {
                                    label: "R2".to_string(),
                                    substituents: vec!["H".to_string(), "F".to_string()],
                                },
                            ],
                            r_logic_rules: saved_rules,
                        }
                    };

                    let lib = chemdraw_plugins::enumerate_markush_with_r_logic(
                        &payload.scaffold_smiles,
                        &payload.r_groups,
                        &payload.r_logic_rules,
                    );
                    let max_existing_y = doc
                        .topology
                        .fragments
                        .iter()
                        .map(|f| f.bbox[3])
                        .fold(80.0f32, f32::max);
                    let start_y = max_existing_y + 90.0;
                    let cols = 4usize;
                    let cell_w = 170.0f32;
                    let cell_h = 145.0f32;
                    let bond_len = doc.document.style.bond_length.max(24.0);
                    let mut stamped = 0usize;

                    for (idx, item) in lib.items.iter().take(16).enumerate() {
                        let col = idx % cols;
                        let row = idx / cols;
                        let cx = 110.0 + (col as f32) * cell_w;
                        let cy = start_y + (row as f32) * cell_h;
                        if let Ok(mut mol) =
                            chemdraw_algorithms::smiles_to_molecule(&item.smiles, [cx, cy])
                        {
                            if chemdraw_plugins::find_embedded_python_path().is_some() {
                                let _ = chemdraw_plugins::rdkit_depict_molecule_2d(
                                    &mut mol, bond_len, false,
                                );
                            }
                            let (_, new_aids, new_bids) = doc.insert_isolated_fragment(mol);
                            let frag_pos = doc.topology.fragments.len() - 1;
                            let added_frag = doc.topology.fragments[frag_pos].clone();
                            diff.fragments.push(FragmentMutation::Added {
                                index: frag_pos,
                                fragment: added_frag.clone(),
                            });
                            meta.added_atom_ids.extend(new_aids);
                            meta.added_bond_ids.extend(new_bids);

                            let tid = doc.alloc_id();
                            let z = doc.alloc_z();
                            let caption = GraphicEntity::TextBox {
                                id: tid,
                                pos: [cx, added_frag.bbox[3] + 18.0],
                                spans: vec![TextSpan {
                                    text: format!("#{} {}", item.index, item.labels_summary),
                                    font_family: Some("Arial".to_string()),
                                    font_size: 9.5,
                                    is_subscript: false,
                                    is_superscript: false,
                                    is_bold: false,
                                    is_italic: false,
                                    is_underline: false,
                                    color_idx: Some(0),
                                }],
                                bounding_box: None,
                                justification: Some("center".to_string()),
                                rotation_deg: 0.0,
                                line_height_pt: None,
                                max_width: None,
                            };
                            let tb_idx = doc.graphics.text_boxes.len();
                            doc.graphics.text_boxes.push(caption.clone());
                            doc.graphics.text_box_zs.push(z);
                            diff.graphics.push(GraphicMutation::AddedTextBox {
                                index: tb_idx,
                                entity: caption,
                                z: Some(z),
                            });
                            meta.added_text_ids.push(tid);
                            stamped += 1;
                        }
                    }
                    meta.changed_count = stamped;
                }
                "stamp_3d_property" => {
                    let prop_type = extra.as_deref().unwrap_or("distance").trim();
                    let sel_vec: Vec<usize> = aset.iter().copied().collect();
                    let m =
                        chemdraw_plugins::measure_3d_geometry_on_xcdx(doc, &sel_vec, prop_type)?;

                    // Insert dashed CAD guide graphic + measurement TextBox
                    if m.anchor_2d_points.len() >= 2 {
                        for seg in m.anchor_2d_points.windows(2) {
                            let gid = doc.alloc_id();
                            let gz = doc.alloc_z();
                            let entity = GraphicEntity::Line {
                                id: gid,
                                start: seg[0],
                                end: seg[1],
                                stroke_width: 1.0,
                                dashed: true,
                                color_idx: None,
                            };
                            let gnode = XcdxGraphicNode {
                                id: gid,
                                z_index: gz,
                                bbox: entity.bounding_box(),
                                resolved_stroke_hex: Some("#0284c7".to_string()),
                                resolved_fill_hex: None,
                                asset_path: None,
                                entity,
                            };
                            let gidx = doc.graphics.nodes.len();
                            doc.graphics.nodes.push(gnode.clone());
                            diff.graphics.push(GraphicMutation::AddedNode {
                                index: gidx,
                                node: gnode,
                            });
                            meta.added_graphic_ids.push(gid);
                        }
                    } else {
                        let gid = doc.alloc_id();
                        let gz = doc.alloc_z();
                        let entity = GraphicEntity::Circle {
                            id: gid,
                            center: m.label_pos_2d,
                            radius: 5.5,
                            stroke_width: 1.2,
                            filled: false,
                            dashed: true,
                            color_idx: None,
                            fill_color_idx: None,
                        };
                        let gnode = XcdxGraphicNode {
                            id: gid,
                            z_index: gz,
                            bbox: entity.bounding_box(),
                            resolved_stroke_hex: Some("#0284c7".to_string()),
                            resolved_fill_hex: None,
                            asset_path: None,
                            entity,
                        };
                        let gidx = doc.graphics.nodes.len();
                        doc.graphics.nodes.push(gnode.clone());
                        diff.graphics.push(GraphicMutation::AddedNode {
                            index: gidx,
                            node: gnode,
                        });
                        meta.added_graphic_ids.push(gid);
                    }

                    let tid = doc.alloc_id();
                    let tz = doc.alloc_z();
                    let label_box = GraphicEntity::TextBox {
                        id: tid,
                        pos: [m.label_pos_2d[0], m.label_pos_2d[1] - 14.0],
                        spans: vec![TextSpan {
                            text: m.formatted_label,
                            font_family: Some("Arial".to_string()),
                            font_size: 10.0,
                            is_subscript: false,
                            is_superscript: false,
                            is_bold: true,
                            is_italic: false,
                            is_underline: false,
                            color_idx: None,
                        }],
                        bounding_box: None,
                        justification: Some("center".to_string()),
                        rotation_deg: 0.0,
                        line_height_pt: None,
                        max_width: None,
                    };
                    let tidx = doc.graphics.text_boxes.len();
                    doc.graphics.text_boxes.push(label_box.clone());
                    doc.graphics.text_box_zs.push(tz);
                    diff.graphics.push(GraphicMutation::AddedTextBox {
                        index: tidx,
                        entity: label_box,
                        z: Some(tz),
                    });
                    meta.added_text_ids.push(tid);
                    meta.changed_count = 1;
                }
                "assign_spectrum_peaks" => {
                    let nucleus = extra.as_deref().unwrap_or("1H");
                    let sel_vec: Vec<usize> = aset.iter().copied().collect();
                    let sel_slice = if sel_vec.is_empty() {
                        None
                    } else {
                        Some(sel_vec.as_slice())
                    };
                    let nmr = chemdraw_plugins::predict_nmr_on_xcdx(doc, nucleus, sel_slice);
                    let before_cfg = doc.document.clone();
                    let mut assignments_map = serde_json::Map::new();
                    let mut atom_shift_lookup: HashMap<usize, String> = HashMap::new();

                    for pk in &nmr.peaks {
                        for &aid in &pk.atom_ids {
                            let tag = format!("δ {:.2}", pk.shift_ppm);
                            atom_shift_lookup.insert(aid, tag.clone());
                            assignments_map.insert(aid.to_string(), serde_json::Value::String(tag));
                        }
                    }

                    let mut assigned = 0usize;
                    for frag in &mut doc.topology.fragments {
                        let touches = frag
                            .molecule
                            .atoms
                            .iter()
                            .any(|a| atom_shift_lookup.contains_key(&a.id));
                        if !touches {
                            continue;
                        }
                        let before = frag.clone();
                        for a in &mut frag.molecule.atoms {
                            if let Some(shift_lbl) = atom_shift_lookup.get(&a.id) {
                                a.partial_charge = Some(shift_lbl.clone());
                                assigned += 1;
                            }
                        }
                        frag.recompute_bbox();
                        let after = frag.clone();
                        diff.fragments.push(FragmentMutation::Updated {
                            fragment_id: after.fragment_id,
                            before,
                            after,
                        });
                    }

                    doc.document.extra.insert(
                        "spectrum_assignments".to_string(),
                        serde_json::Value::Object(assignments_map),
                    );
                    if doc.document != before_cfg {
                        diff.doc_config = Some(DocConfigMutation {
                            before: Box::new(before_cfg),
                            after: Box::new(doc.document.clone()),
                        });
                    }
                    meta.changed_count = assigned;
                }
                "clear_spectrum_peaks" => {
                    let before_cfg = doc.document.clone();
                    doc.document.extra.remove("spectrum_assignments");
                    if doc.document != before_cfg {
                        diff.doc_config = Some(DocConfigMutation {
                            before: Box::new(before_cfg),
                            after: Box::new(doc.document.clone()),
                        });
                    }
                    let mut cleared = 0usize;
                    for frag in &mut doc.topology.fragments {
                        let has_spec = frag.molecule.atoms.iter().any(|a| {
                            (select_all || aset.contains(&a.id))
                                && a.partial_charge
                                    .as_deref()
                                    .is_some_and(|s| s.starts_with("δ"))
                        });
                        if !has_spec {
                            continue;
                        }
                        let before = frag.clone();
                        for a in &mut frag.molecule.atoms {
                            if (select_all || aset.contains(&a.id))
                                && a.partial_charge
                                    .as_deref()
                                    .is_some_and(|s| s.starts_with("δ"))
                            {
                                a.partial_charge = None;
                                cleared += 1;
                            }
                        }
                        frag.recompute_bbox();
                        let after = frag.clone();
                        diff.fragments.push(FragmentMutation::Updated {
                            fragment_id: after.fragment_id,
                            before,
                            after,
                        });
                    }
                    meta.changed_count = cleared;
                }
                _ => {
                    let mut total_changed = 0usize;
                    for frag in &mut doc.topology.fragments {
                        let frag_atoms: Vec<usize> = frag
                            .molecule
                            .atoms
                            .iter()
                            .filter(|a| select_all || aset.contains(&a.id))
                            .map(|a| a.id)
                            .collect();
                        let frag_bonds: Vec<usize> = frag
                            .molecule
                            .bonds
                            .iter()
                            .filter(|b| select_all || bset.contains(&b.id))
                            .map(|b| b.id)
                            .collect();
                        let has_target = if select_all {
                            !frag.molecule.atoms.is_empty() || !frag.molecule.bonds.is_empty()
                        } else {
                            !frag_atoms.is_empty() || !frag_bonds.is_empty()
                        };
                        if !has_target {
                            continue;
                        }
                        let before = frag.clone();
                        let changed = chemdraw_bridge::chemistry::apply_structure_action(
                            &mut frag.molecule,
                            &action,
                            &frag_atoms,
                            &frag_bonds,
                            extra.as_deref(),
                        )?;
                        if changed > 0 {
                            for a in &mut frag.molecule.atoms {
                                refresh_atom_label_spans(a, font_size);
                            }
                            total_changed += changed;
                            frag.recompute_bbox();
                            let after = frag.clone();
                            diff.fragments.push(FragmentMutation::Updated {
                                fragment_id: after.fragment_id,
                                before,
                                after,
                            });
                        }
                    }
                    meta.changed_count = total_changed;
                }
            }
        }

        XcdxCommand::SetAtomExtendedProps {
            atom_id,
            element,
            charge,
            isotope,
            radical,
            explicit_hydrogens,
            custom_label,
            substituents,
            free_sites,
            ring_bond_count,
            unsaturation,
            abnormal_valence,
            enhanced_stereo,
            stereo_group,
            reaction_change,
            reaction_stereo,
            isotopic_abundance,
            color,
        } => {
            diff.label = "SetAtomExtendedProps".to_string();
            let fidx = doc
                .topology
                .find_atom_fragment_index(atom_id)
                .ok_or_else(|| format!("Atom {} not found", atom_id))?;
            let before = doc.topology.fragments[fidx].clone();
            let parsed_rgb = color.as_deref().and_then(parse_color_rgb);
            if let Some(atom) = doc.topology.fragments[fidx].molecule.get_atom_mut(atom_id) {
                if let Some(el) = element {
                    atom.element = el;
                }
                if let Some(ch) = charge {
                    atom.charge = ch;
                }
                if let Some(iso) = isotope {
                    atom.isotope = iso;
                }
                if let Some(rad) = radical {
                    atom.has_radical = rad;
                }
                if let Some(eh) = explicit_hydrogens {
                    atom.explicit_hydrogens = eh;
                }
                if let Some(lbl) = custom_label {
                    atom.custom_label = lbl;
                }
                if let Some(sub) = substituents {
                    atom.substituents = sub;
                }
                if let Some(fs) = free_sites {
                    atom.free_sites = fs;
                }
                if let Some(rbc) = ring_bond_count {
                    atom.ring_bond_count = rbc;
                }
                if let Some(unsat) = unsaturation {
                    atom.unsaturation = unsat;
                }
                if let Some(abn) = abnormal_valence {
                    atom.abnormal_valence = Some(abn);
                }
                if let Some(est) = enhanced_stereo {
                    atom.enhanced_stereo = est;
                }
                if let Some(sg) = stereo_group {
                    atom.stereo_group = sg;
                }
                if let Some(rc) = reaction_change {
                    atom.reaction_change = rc;
                }
                if let Some(rs) = reaction_stereo {
                    atom.reaction_stereo = rs;
                }
                if let Some(ia) = isotopic_abundance {
                    atom.isotopic_abundance = ia;
                }
                if let Some(rgb) = parsed_rgb {
                    atom.color = Some(rgb);
                }
                refresh_atom_label_spans(atom, font_size);
            }
            doc.topology.fragments[fidx].recompute_bbox();
            let after = doc.topology.fragments[fidx].clone();
            if after != before {
                diff.fragments.push(FragmentMutation::Updated {
                    fragment_id: after.fragment_id,
                    before,
                    after,
                });
                meta.modified_atom_ids.push(atom_id);
                meta.changed_count = 1;
            }
        }

        XcdxCommand::SetBondProps {
            bond_id,
            bond_type,
            swap_direction,
            stereo,
            topology,
            reaction_center,
            double_position,
            line_width,
            color,
        } => {
            diff.label = "SetBondProps".to_string();
            let fidx = doc
                .topology
                .find_bond_fragment_index(bond_id)
                .ok_or_else(|| format!("Bond {} not found", bond_id))?;
            let before = doc.topology.fragments[fidx].clone();
            let parsed_rgb = color.as_deref().and_then(parse_color_rgb);
            if let Some(b) = doc.topology.fragments[fidx].molecule.get_bond_mut(bond_id) {
                if let Some(bt) = bond_type {
                    b.bond_type = bt;
                }
                if swap_direction {
                    std::mem::swap(&mut b.source, &mut b.target);
                }
                if let Some(st) = stereo {
                    b.stereo = st;
                }
                if let Some(top) = topology {
                    b.topology = top;
                }
                if let Some(rc) = reaction_center {
                    b.reaction_center = rc;
                }
                if let Some(dp) = double_position {
                    b.double_position = dp;
                    b.position = b.double_position.clone();
                }
                if let Some(lw) = line_width {
                    b.line_width = Some(lw);
                }
                if let Some(rgb) = parsed_rgb {
                    b.color = Some(rgb);
                }
            }
            let after = doc.topology.fragments[fidx].clone();
            if after != before {
                diff.fragments.push(FragmentMutation::Updated {
                    fragment_id: after.fragment_id,
                    before,
                    after,
                });
                meta.modified_bond_ids.push(bond_id);
                meta.changed_count = 1;
            }
        }

        XcdxCommand::UpdateBracketProps {
            id,
            bracket_type,
            subscript,
            usage,
            repeat_pattern,
            flip_type,
            color,
        } => {
            diff.label = "UpdateBracketProps".to_string();
            let before_cfg = doc.document.clone();
            let new_cidx = color
                .as_deref()
                .and_then(|c| ensure_palette_color_idx(&mut doc.document.theme.color_palette, c));

            if let Some(node_idx) = doc.graphics.nodes.iter().position(|n| n.id == id) {
                let before_node = doc.graphics.nodes[node_idx].clone();
                if let GraphicEntity::Bracket {
                    bracket_type: bt,
                    charge_label,
                    color_idx,
                    ..
                } = &mut doc.graphics.nodes[node_idx].entity
                {
                    if let Some(ref kind) = bracket_type {
                        *bt = match kind.to_ascii_lowercase().as_str() {
                            "round" | "curve" | "parentheses" => BracketType::Round,
                            "curly" | "brace" | "braces" => BracketType::Curly,
                            _ => BracketType::Square,
                        };
                    }
                    if let Some(sub) = subscript {
                        *charge_label = sub;
                    }
                    if let Some(ci) = new_cidx {
                        *color_idx = Some(ci);
                    }
                }
                if let Some(ref c) = color {
                    doc.graphics.nodes[node_idx].resolved_stroke_hex = Some(c.clone());
                }
                doc.graphics.nodes[node_idx].bbox =
                    doc.graphics.nodes[node_idx].entity.bounding_box();
                let after_node = doc.graphics.nodes[node_idx].clone();
                if after_node != before_node {
                    diff.graphics.push(GraphicMutation::UpdatedNode {
                        id,
                        before: before_node,
                        after: after_node,
                    });
                    meta.modified_graphic_ids.push(id);
                }
            }

            if usage.is_some() || repeat_pattern.is_some() || flip_type.is_some() {
                let map_val = doc
                    .document
                    .extra
                    .entry("bracket_props".to_string())
                    .or_insert_with(|| serde_json::Value::Object(serde_json::Map::new()));
                if let serde_json::Value::Object(bmap) = map_val {
                    let entry = bmap
                        .entry(id.to_string())
                        .or_insert_with(|| serde_json::Value::Object(serde_json::Map::new()));
                    if let serde_json::Value::Object(obj) = entry {
                        if let Some(u) = usage {
                            obj.insert("usage".to_string(), serde_json::Value::String(u));
                        }
                        if let Some(rp) = repeat_pattern {
                            obj.insert("repeat_pattern".to_string(), serde_json::Value::String(rp));
                        }
                        if let Some(ft) = flip_type {
                            obj.insert("flip_type".to_string(), serde_json::Value::String(ft));
                        }
                    }
                }
            }

            if doc.document != before_cfg {
                diff.doc_config = Some(DocConfigMutation {
                    before: Box::new(before_cfg),
                    after: Box::new(doc.document.clone()),
                });
            }
            meta.changed_count = 1;
        }

        XcdxCommand::UpdateArrowProps {
            id,
            arrow_type,
            stroke_width,
            dashed,
            head_size,
            head_width,
            angular_size,
            color,
        } => {
            diff.label = "UpdateArrowProps".to_string();
            let before_cfg = doc.document.clone();
            let new_cidx = color
                .as_deref()
                .and_then(|c| ensure_palette_color_idx(&mut doc.document.theme.color_palette, c));

            if let Some(node_idx) = doc.graphics.nodes.iter().position(|n| n.id == id) {
                let before_node = doc.graphics.nodes[node_idx].clone();
                if let GraphicEntity::Arrow {
                    arrow_type: at,
                    head_size: hs,
                    stroke_width: sw,
                    dashed: is_dashed,
                    color_idx,
                    head_width: hw,
                    angular_size: ang,
                    ..
                } = &mut doc.graphics.nodes[node_idx].entity
                {
                    if let Some(ref kind) = arrow_type {
                        *at = match kind.to_ascii_lowercase().as_str() {
                            "equilibrium" => ArrowType::Equilibrium,
                            "resonance" => ArrowType::Resonance,
                            "retrosynthetic" | "retro" => ArrowType::Retrosynthetic,
                            "hollow" => ArrowType::Hollow,
                            "no_head" | "nohead" | "line" => ArrowType::NoHead,
                            "half_left" | "halfleft" => ArrowType::HalfLeft,
                            "half_right" | "halfright" => ArrowType::HalfRight,
                            _ => ArrowType::Full,
                        };
                    }
                    if let Some(w) = stroke_width {
                        *sw = w.clamp(0.4, 12.0);
                    }
                    if let Some(d) = dashed {
                        *is_dashed = d;
                    }
                    if let Some(hsz) = head_size {
                        *hs = hsz.clamp(3.0, 40.0);
                    }
                    if let Some(hw_val) = head_width {
                        *hw = Some(hw_val.clamp(2.0, 30.0));
                    }
                    if let Some(ang_val) = angular_size {
                        *ang = ang_val;
                    }
                    if let Some(ci) = new_cidx {
                        *color_idx = Some(ci);
                    }
                }
                if let Some(ref c) = color {
                    doc.graphics.nodes[node_idx].resolved_stroke_hex = Some(c.clone());
                }
                doc.graphics.nodes[node_idx].bbox =
                    doc.graphics.nodes[node_idx].entity.bounding_box();
                let after_node = doc.graphics.nodes[node_idx].clone();
                if after_node != before_node {
                    diff.graphics.push(GraphicMutation::UpdatedNode {
                        id,
                        before: before_node,
                        after: after_node,
                    });
                    meta.modified_graphic_ids.push(id);
                    meta.changed_count = 1;
                }
            }
            if doc.document != before_cfg {
                diff.doc_config = Some(DocConfigMutation {
                    before: Box::new(before_cfg),
                    after: Box::new(doc.document.clone()),
                });
            }
        }

        XcdxCommand::UpdateShapeProps {
            id,
            stroke_color,
            fill_color,
            line_width,
            dashed,
            corner_radius,
        } => {
            diff.label = "UpdateShapeProps".to_string();
            let before_cfg = doc.document.clone();
            let stroke_cidx = stroke_color
                .as_deref()
                .and_then(|c| ensure_palette_color_idx(&mut doc.document.theme.color_palette, c));
            let clear_fill = fill_color.as_deref().is_some_and(|f| {
                f.is_empty()
                    || f.eq_ignore_ascii_case("none")
                    || f.eq_ignore_ascii_case("transparent")
            });
            let fill_cidx = if clear_fill {
                None
            } else {
                fill_color.as_deref().and_then(|c| {
                    ensure_palette_color_idx(&mut doc.document.theme.color_palette, c)
                })
            };

            if let Some(node_idx) = doc.graphics.nodes.iter().position(|n| n.id == id) {
                let before_node = doc.graphics.nodes[node_idx].clone();
                match &mut doc.graphics.nodes[node_idx].entity {
                    GraphicEntity::Rectangle {
                        stroke_width,
                        filled,
                        dashed: is_dashed,
                        color_idx,
                        fill_color_idx,
                        corner_radius: cr,
                        ..
                    } => {
                        if let Some(w) = line_width {
                            *stroke_width = w.clamp(0.4, 16.0);
                        }
                        if let Some(d) = dashed {
                            *is_dashed = d;
                        }
                        if let Some(ci) = stroke_cidx {
                            *color_idx = Some(ci);
                        }
                        if clear_fill {
                            *filled = false;
                            *fill_color_idx = None;
                        } else if let Some(fci) = fill_cidx {
                            *filled = true;
                            *fill_color_idx = Some(fci);
                        }
                        if let Some(radius) = corner_radius {
                            *cr = radius;
                        }
                    }
                    GraphicEntity::Oval {
                        stroke_width,
                        filled,
                        dashed: is_dashed,
                        color_idx,
                        fill_color_idx,
                        ..
                    }
                    | GraphicEntity::Circle {
                        stroke_width,
                        filled,
                        dashed: is_dashed,
                        color_idx,
                        fill_color_idx,
                        ..
                    } => {
                        if let Some(w) = line_width {
                            *stroke_width = w.clamp(0.4, 16.0);
                        }
                        if let Some(d) = dashed {
                            *is_dashed = d;
                        }
                        if let Some(ci) = stroke_cidx {
                            *color_idx = Some(ci);
                        }
                        if clear_fill {
                            *filled = false;
                            *fill_color_idx = None;
                        } else if let Some(fci) = fill_cidx {
                            *filled = true;
                            *fill_color_idx = Some(fci);
                        }
                    }
                    GraphicEntity::Line {
                        stroke_width,
                        dashed: is_dashed,
                        color_idx,
                        ..
                    } => {
                        if let Some(w) = line_width {
                            *stroke_width = w.clamp(0.4, 16.0);
                        }
                        if let Some(d) = dashed {
                            *is_dashed = d;
                        }
                        if let Some(ci) = stroke_cidx {
                            *color_idx = Some(ci);
                        }
                    }
                    GraphicEntity::Path {
                        stroke_width,
                        filled,
                        color_idx,
                        fill_color_idx,
                        ..
                    } => {
                        if let Some(w) = line_width {
                            *stroke_width = w.clamp(0.4, 16.0);
                        }
                        if let Some(ci) = stroke_cidx {
                            *color_idx = Some(ci);
                        }
                        if clear_fill {
                            *filled = false;
                            *fill_color_idx = None;
                        } else if let Some(fci) = fill_cidx {
                            *filled = true;
                            *fill_color_idx = Some(fci);
                        }
                    }
                    GraphicEntity::Curve {
                        stroke_width,
                        filled,
                        dashed: is_dashed,
                        color_idx,
                        fill_color_idx,
                        ..
                    } => {
                        if let Some(w) = line_width {
                            *stroke_width = w.clamp(0.4, 16.0);
                        }
                        if let Some(d) = dashed {
                            *is_dashed = d;
                        }
                        if let Some(ci) = stroke_cidx {
                            *color_idx = Some(ci);
                        }
                        if clear_fill {
                            *filled = false;
                            *fill_color_idx = None;
                        } else if let Some(fci) = fill_cidx {
                            *filled = true;
                            *fill_color_idx = Some(fci);
                        }
                    }
                    _ => {}
                }
                if let Some(ref sc) = stroke_color {
                    doc.graphics.nodes[node_idx].resolved_stroke_hex = Some(sc.clone());
                }
                if clear_fill {
                    doc.graphics.nodes[node_idx].resolved_fill_hex = None;
                } else if let Some(ref fc) = fill_color {
                    doc.graphics.nodes[node_idx].resolved_fill_hex = Some(fc.clone());
                }
                doc.graphics.nodes[node_idx].bbox =
                    doc.graphics.nodes[node_idx].entity.bounding_box();
                let after_node = doc.graphics.nodes[node_idx].clone();
                if after_node != before_node {
                    diff.graphics.push(GraphicMutation::UpdatedNode {
                        id,
                        before: before_node,
                        after: after_node,
                    });
                    meta.modified_graphic_ids.push(id);
                    meta.changed_count = 1;
                }
            }
            if doc.document != before_cfg {
                diff.doc_config = Some(DocConfigMutation {
                    before: Box::new(before_cfg),
                    after: Box::new(doc.document.clone()),
                });
            }
        }

        XcdxCommand::SetDocumentExtra { key, value } => {
            diff.label = format!("SetDocumentExtra:{}", key);
            let before_cfg = doc.document.clone();
            match value {
                Some(v) => {
                    doc.document.extra.insert(key, v);
                }
                None => {
                    doc.document.extra.remove(&key);
                }
            }
            if doc.document != before_cfg {
                diff.doc_config = Some(DocConfigMutation {
                    before: Box::new(before_cfg),
                    after: Box::new(doc.document.clone()),
                });
                meta.changed_count = 1;
            }
        }

        XcdxCommand::LegacyTransactionOp { op } => {
            diff.label = "TransactionOp".to_string();
            apply_legacy_transaction_op(doc, op, &mut diff, &mut meta, font_size)?;
        }
    }

    diff.prev_next_entity_id = prev_next_id;
    diff.prev_next_z_index = prev_next_z;
    diff.after_next_entity_id = doc.next_entity_id;
    diff.after_next_z_index = doc.next_z_index;
    refresh_xcdx_derived_metadata(doc);

    Ok((diff, meta))
}

fn apply_legacy_transaction_op(
    doc: &mut XcdxDocument,
    op: TransactionOp,
    diff: &mut XcdxDiff,
    meta: &mut CommandEffectMeta,
    font_size: f32,
) -> Result<(), String> {
    match op {
        TransactionOp::AddAtom(mut atom) => {
            if atom.id == 0 {
                atom.id = doc.alloc_id();
            } else {
                doc.next_entity_id = doc.next_entity_id.max(atom.id + 1);
            }
            if atom.z == 0 {
                atom.z = doc.alloc_z();
            }
            refresh_atom_label_spans(&mut atom, font_size);
            let aid = atom.id;
            let mut mol = Molecule::new();
            mol.atoms.push(atom);
            mol.next_atom_id = doc.next_entity_id;
            mol.next_bond_id = doc.next_entity_id;
            let bbox = compute_molecule_tight_bbox(&mol);
            mol.bounding_box = Some(bbox);
            let fid = doc.alloc_id();
            let idx = doc.topology.fragments.len();
            let frag = chemdraw_xcdx::XcdxFragment {
                fragment_id: fid,
                fragment_index: idx,
                bbox,
                molecule: mol,
            };
            doc.topology.fragments.push(frag.clone());
            diff.fragments.push(FragmentMutation::Added {
                index: idx,
                fragment: frag,
            });
            meta.added_atom_ids.push(aid);
        }
        TransactionOp::RemoveAtom { atom, .. } => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::RemoveEntities {
                    atom_ids: vec![atom.id],
                    bond_ids: Vec::new(),
                    graphic_ids: Vec::new(),
                    text_ids: Vec::new(),
                },
                None,
            )?;
            diff.fragments.extend(sub_diff.fragments);
        }
        TransactionOp::MoveAtoms { deltas } => {
            let before_frags = doc.topology.fragments.clone();
            let delta_map: HashMap<usize, (f32, f32)> = deltas
                .into_iter()
                .map(|(id, dx, dy)| (id, (dx, dy)))
                .collect();
            for frag in &mut doc.topology.fragments {
                let mut touched = false;
                for a in &mut frag.molecule.atoms {
                    if let Some(&(dx, dy)) = delta_map.get(&a.id) {
                        a.pos[0] += dx;
                        a.pos[1] += dy;
                        if let Some(ref mut lp) = a.label_pos {
                            lp[0] += dx;
                            lp[1] += dy;
                        }
                        if let Some(ref mut lb) = a.label_bbox {
                            lb[0] += dx;
                            lb[1] += dy;
                            lb[2] += dx;
                            lb[3] += dy;
                        }
                        touched = true;
                    }
                }
                if touched {
                    frag.recompute_bbox();
                }
            }
            diff.fragments
                .extend(diff_fragments(&before_frags, &doc.topology.fragments));
        }
        TransactionOp::SetAtomElement { id, next, .. } => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::SetAtomProps {
                    atom_id: id,
                    element: Some(next),
                    charge: None,
                    isotope: None,
                    radical: None,
                    custom_label: None,
                },
                None,
            )?;
            diff.fragments.extend(sub_diff.fragments);
        }
        TransactionOp::SetAtomCharge { id, next, .. } => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::SetAtomProps {
                    atom_id: id,
                    element: None,
                    charge: Some(next),
                    isotope: None,
                    radical: None,
                    custom_label: None,
                },
                None,
            )?;
            diff.fragments.extend(sub_diff.fragments);
        }
        TransactionOp::SetAtomPos { id, next, .. } => {
            if let Some(fidx) = doc.topology.find_atom_fragment_index(id) {
                let before = doc.topology.fragments[fidx].clone();
                if let Some(a) = doc.topology.fragments[fidx].molecule.get_atom_mut(id) {
                    let dx = next[0] - a.pos[0];
                    let dy = next[1] - a.pos[1];
                    a.pos = next;
                    if let Some(ref mut lp) = a.label_pos {
                        lp[0] += dx;
                        lp[1] += dy;
                    }
                    if let Some(ref mut lb) = a.label_bbox {
                        lb[0] += dx;
                        lb[1] += dy;
                        lb[2] += dx;
                        lb[3] += dy;
                    }
                }
                doc.topology.fragments[fidx].recompute_bbox();
                let after = doc.topology.fragments[fidx].clone();
                diff.fragments.push(FragmentMutation::Updated {
                    fragment_id: after.fragment_id,
                    before,
                    after,
                });
            }
        }
        TransactionOp::UpdateAtom { next, .. } => {
            if let Some(fidx) = doc.topology.find_atom_fragment_index(next.id) {
                let before = doc.topology.fragments[fidx].clone();
                if let Some(slot) = doc.topology.fragments[fidx].molecule.get_atom_mut(next.id) {
                    *slot = next;
                    refresh_atom_label_spans(slot, font_size);
                }
                doc.topology.fragments[fidx].recompute_bbox();
                let after = doc.topology.fragments[fidx].clone();
                diff.fragments.push(FragmentMutation::Updated {
                    fragment_id: after.fragment_id,
                    before,
                    after,
                });
            }
        }
        TransactionOp::AddBond(bond) => {
            let before_frags = doc.topology.fragments.clone();
            if let Some((_, bid, _)) = doc.connect_atoms(bond.source, bond.target, bond.bond_type) {
                meta.added_bond_ids.push(bid);
            }
            diff.fragments
                .extend(diff_fragments(&before_frags, &doc.topology.fragments));
        }
        TransactionOp::RemoveBond(bond) => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::RemoveEntities {
                    atom_ids: Vec::new(),
                    bond_ids: vec![bond.id],
                    graphic_ids: Vec::new(),
                    text_ids: Vec::new(),
                },
                None,
            )?;
            diff.fragments.extend(sub_diff.fragments);
        }
        TransactionOp::SetBondType { id, next, .. } => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::ModifyBond {
                    bond_id: id,
                    bond_type: next,
                    swap_direction: false,
                },
                None,
            )?;
            diff.fragments.extend(sub_diff.fragments);
        }
        TransactionOp::UpdateBond { next, .. } => {
            if let Some(fidx) = doc.topology.find_bond_fragment_index(next.id) {
                let before = doc.topology.fragments[fidx].clone();
                if let Some(slot) = doc.topology.fragments[fidx].molecule.get_bond_mut(next.id) {
                    *slot = next;
                }
                let after = doc.topology.fragments[fidx].clone();
                diff.fragments.push(FragmentMutation::Updated {
                    fragment_id: after.fragment_id,
                    before,
                    after,
                });
            }
        }
        TransactionOp::AddArrow(arrow) => {
            let gid = if arrow.id == 0 {
                doc.alloc_id()
            } else {
                arrow.id
            };
            let entity = arrow_to_graphic_entity(gid, &arrow);
            let (sub_diff, sub_meta) = execute_command(
                doc,
                XcdxCommand::AddGraphic {
                    entity,
                    z_index: None,
                    stroke_color: None,
                    fill_color: None,
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
            meta.added_graphic_ids.extend(sub_meta.added_graphic_ids);
        }
        TransactionOp::RemoveArrow(arrow) => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::RemoveEntities {
                    atom_ids: Vec::new(),
                    bond_ids: Vec::new(),
                    graphic_ids: vec![arrow.id],
                    text_ids: Vec::new(),
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
        }
        TransactionOp::UpdateArrow { next, .. } => {
            let entity = arrow_to_graphic_entity(next.id, &next);
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::UpdateGraphic {
                    id: next.id,
                    entity,
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
        }
        TransactionOp::AddBracket(bracket) => {
            let gid = if bracket.id == 0 {
                doc.alloc_id()
            } else {
                bracket.id
            };
            let entity = bracket_to_graphic_entity(gid, &bracket);
            let (sub_diff, sub_meta) = execute_command(
                doc,
                XcdxCommand::AddGraphic {
                    entity,
                    z_index: None,
                    stroke_color: None,
                    fill_color: None,
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
            meta.added_graphic_ids.extend(sub_meta.added_graphic_ids);
        }
        TransactionOp::RemoveBracket(bracket) => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::RemoveEntities {
                    atom_ids: Vec::new(),
                    bond_ids: Vec::new(),
                    graphic_ids: vec![bracket.id],
                    text_ids: Vec::new(),
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
        }
        TransactionOp::UpdateBracket { next, .. } => {
            let entity = bracket_to_graphic_entity(next.id, &next);
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::UpdateGraphic {
                    id: next.id,
                    entity,
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
        }
        TransactionOp::AddShape(shape) => {
            let gid = if shape.id == 0 {
                doc.alloc_id()
            } else {
                shape.id
            };
            let entity =
                shape_to_graphic_entity(gid, &shape, &mut doc.document.theme.color_palette);
            let (sub_diff, sub_meta) = execute_command(
                doc,
                XcdxCommand::AddGraphic {
                    entity,
                    z_index: None,
                    stroke_color: None,
                    fill_color: None,
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
            meta.added_graphic_ids.extend(sub_meta.added_graphic_ids);
        }
        TransactionOp::RemoveShape(shape) => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::RemoveEntities {
                    atom_ids: Vec::new(),
                    bond_ids: Vec::new(),
                    graphic_ids: vec![shape.id],
                    text_ids: Vec::new(),
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
        }
        TransactionOp::UpdateShape { next, .. } => {
            let entity =
                shape_to_graphic_entity(next.id, &next, &mut doc.document.theme.color_palette);
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::UpdateGraphic {
                    id: next.id,
                    entity,
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
        }
        TransactionOp::MoveShapes { deltas } => {
            for (gid, dx, dy) in deltas {
                if let Some(node) = doc.graphics.nodes.iter_mut().find(|n| n.id == gid) {
                    let before = node.clone();
                    node.entity.translate(dx, dy);
                    node.bbox = node.entity.bounding_box();
                    let after = node.clone();
                    diff.graphics.push(GraphicMutation::UpdatedNode {
                        id: gid,
                        before,
                        after,
                    });
                }
            }
        }
        TransactionOp::AddText(text) => {
            let tid = if text.id == 0 {
                doc.alloc_id()
            } else {
                text.id
            };
            let entity = text_annotation_to_textbox(
                tid,
                &text,
                font_size,
                &mut doc.document.theme.color_palette,
            );
            let (sub_diff, sub_meta) = execute_command(
                doc,
                XcdxCommand::AddGraphic {
                    entity,
                    z_index: None,
                    stroke_color: None,
                    fill_color: None,
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
            meta.added_text_ids.extend(sub_meta.added_text_ids);
        }
        TransactionOp::RemoveText(text) => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::RemoveEntities {
                    atom_ids: Vec::new(),
                    bond_ids: Vec::new(),
                    graphic_ids: Vec::new(),
                    text_ids: vec![text.id],
                },
                None,
            )?;
            diff.graphics.extend(sub_diff.graphics);
        }
        TransactionOp::UpdateText { next, .. } => {
            if let Some(idx) = doc
                .graphics
                .text_boxes
                .iter()
                .position(|t| t.entity_id() == next.id)
            {
                let before = doc.graphics.text_boxes[idx].clone();
                let after = text_annotation_to_textbox(
                    next.id,
                    &next,
                    font_size,
                    &mut doc.document.theme.color_palette,
                );
                doc.graphics.text_boxes[idx] = after.clone();
                diff.graphics.push(GraphicMutation::UpdatedTextBox {
                    index: idx,
                    before,
                    after,
                });
            }
        }
        TransactionOp::MoveTexts { deltas } => {
            for (tid, dx, dy) in deltas {
                if let Some(idx) = doc
                    .graphics
                    .text_boxes
                    .iter()
                    .position(|t| t.entity_id() == tid)
                {
                    let before = doc.graphics.text_boxes[idx].clone();
                    doc.graphics.text_boxes[idx].translate(dx, dy);
                    let after = doc.graphics.text_boxes[idx].clone();
                    diff.graphics.push(GraphicMutation::UpdatedTextBox {
                        index: idx,
                        before,
                        after,
                    });
                }
            }
        }
        TransactionOp::TranslateSelection {
            atom_ids,
            graphic_ids,
            text_ids,
            dx,
            dy,
        } => {
            let (sub_diff, _) = execute_command(
                doc,
                XcdxCommand::TranslateEntities {
                    atom_ids,
                    bond_ids: Vec::new(),
                    graphic_ids,
                    text_ids,
                    dx,
                    dy,
                },
                None,
            )?;
            diff.translation = sub_diff.translation;
        }
        TransactionOp::RotateAtoms3D { deltas } => {
            let before_frags = doc.topology.fragments.clone();
            let dmap: HashMap<usize, [f32; 3]> =
                deltas.into_iter().map(|(id, _, n)| (id, n)).collect();
            for frag in &mut doc.topology.fragments {
                let mut touched = false;
                for a in &mut frag.molecule.atoms {
                    if let Some(&n3) = dmap.get(&a.id) {
                        let ddx = n3[0] - a.pos[0];
                        let ddy = n3[1] - a.pos[1];
                        a.pos = [n3[0], n3[1]];
                        a.pos_z = Some(n3[2]);
                        if let Some(ref mut lp) = a.label_pos {
                            lp[0] += ddx;
                            lp[1] += ddy;
                        }
                        if let Some(ref mut lb) = a.label_bbox {
                            lb[0] += ddx;
                            lb[1] += ddy;
                            lb[2] += ddx;
                            lb[3] += ddy;
                        }
                        touched = true;
                    }
                }
                if touched {
                    frag.recompute_bbox();
                }
            }
            diff.fragments
                .extend(diff_fragments(&before_frags, &doc.topology.fragments));
        }
        TransactionOp::AddGroup(group) => {
            let before = doc.graphics.groups.clone();
            doc.graphics.groups.push(group);
            diff.graphics.push(GraphicMutation::GroupsChanged {
                before,
                after: doc.graphics.groups.clone(),
            });
        }
        TransactionOp::RemoveGroup(group) => {
            let before = doc.graphics.groups.clone();
            doc.graphics.groups.retain(|g| g.id != group.id);
            diff.graphics.push(GraphicMutation::GroupsChanged {
                before,
                after: doc.graphics.groups.clone(),
            });
        }
        TransactionOp::SetFullMolecule { next, .. } => {
            let before_frags = doc.topology.fragments.clone();
            doc.topology.fragments.clear();
            if !next.atoms.is_empty() || !next.bonds.is_empty() {
                doc.insert_isolated_fragment(*next);
            }
            diff.fragments
                .extend(diff_fragments(&before_frags, &doc.topology.fragments));
        }
        TransactionOp::ReplaceCdxmlAndMolecule { next_doc, .. } => {
            let before_frags = doc.topology.fragments.clone();
            let next_xdoc =
                compile_cdxml_doc_to_xcdx(&next_doc, doc.manifest.source_format.as_deref());
            doc.topology = next_xdoc.topology;
            doc.graphics = next_xdoc.graphics;
            doc.sync_id_counters();
            diff.fragments
                .extend(diff_fragments(&before_frags, &doc.topology.fragments));
        }
        TransactionOp::Batch(ops) => {
            for sub in ops {
                apply_legacy_transaction_op(doc, sub, diff, meta, font_size)?;
            }
        }
        TransactionOp::SetPerspective {
            atom_ids,
            bond_ids,
            next_show,
            ..
        } => {
            let aset: HashSet<usize> = atom_ids.into_iter().collect();
            let bset: HashSet<usize> = bond_ids.into_iter().collect();
            for frag in &mut doc.topology.fragments {
                let mut touched = false;
                let before = frag.clone();
                for a in &mut frag.molecule.atoms {
                    if aset.is_empty() || aset.contains(&a.id) {
                        a.show_perspective = Some(next_show);
                        touched = true;
                        meta.modified_atom_ids.push(a.id);
                    }
                }
                for b in &mut frag.molecule.bonds {
                    if bset.is_empty() || bset.contains(&b.id) {
                        b.show_perspective = Some(next_show);
                        touched = true;
                        meta.modified_bond_ids.push(b.id);
                    }
                }
                if touched {
                    frag.recompute_bbox();
                    let after = frag.clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                }
            }
        }
        TransactionOp::FlattenAtoms { atoms } => {
            let pos_map: HashMap<usize, [f32; 2]> = atoms
                .into_iter()
                .map(|(id, _, next2d)| (id, next2d))
                .collect();
            for frag in &mut doc.topology.fragments {
                let mut touched = false;
                let before = frag.clone();
                for a in &mut frag.molecule.atoms {
                    if let Some(&next2d) = pos_map.get(&a.id) {
                        a.pos = next2d;
                        a.pos_z = None;
                        a.show_perspective = Some(false);
                        touched = true;
                        meta.modified_atom_ids.push(a.id);
                    }
                }
                if touched {
                    frag.recompute_bbox();
                    let after = frag.clone();
                    diff.fragments.push(FragmentMutation::Updated {
                        fragment_id: after.fragment_id,
                        before,
                        after,
                    });
                }
            }
        }
        TransactionOp::ReorderShapes { next_shapes, .. } => {
            for (order, shape) in next_shapes.iter().enumerate() {
                if let Some(node) = doc.graphics.nodes.iter_mut().find(|n| n.id == shape.id) {
                    let before = node.clone();
                    let target_z = shape
                        .z_order
                        .map(|z| z.max(1) as usize)
                        .unwrap_or(order + 1);
                    if node.z_index != target_z {
                        node.z_index = target_z;
                        doc.next_z_index = doc.next_z_index.max(target_z + 1);
                        let after = node.clone();
                        diff.graphics.push(GraphicMutation::UpdatedNode {
                            id: node.id,
                            before,
                            after,
                        });
                    }
                }
            }
        }
    }
    Ok(())
}

#[allow(clippy::too_many_arguments)]
fn patch_graphic_node_style(
    entity: &mut GraphicEntity,
    stroke_idx: Option<usize>,
    fill_idx: Option<usize>,
    fill_clear: bool,
    line_width: Option<f32>,
    stroke_style: Option<&str>,
    arrowhead_end: Option<&str>,
    fill_style: Option<&str>,
) {
    let apply_stroke_color = |ci: &mut Option<usize>| {
        if let Some(s) = stroke_idx {
            *ci = Some(s);
        }
    };
    let apply_fill_color = |fci: &mut Option<usize>, filled: Option<&mut bool>| {
        if fill_clear {
            *fci = None;
            if let Some(fl) = filled {
                *fl = false;
            }
        } else if let Some(fi) = fill_idx {
            *fci = Some(fi);
            if let Some(fl) = filled {
                *fl = true;
            }
        }
    };
    let apply_stroke_style = |sw: &mut f32, dashed: &mut bool| {
        if let Some(w) = line_width {
            *sw = w.max(0.4);
        }
        if let Some(st) = stroke_style {
            match st {
                "dashed" => {
                    *dashed = true;
                }
                "bold" => {
                    *dashed = false;
                    if line_width.is_none() {
                        *sw = (*sw).max(2.2);
                    }
                }
                "plain" | "solid" | "doubled" => {
                    *dashed = false;
                    if st == "plain" && line_width.is_none() && *sw > 1.8 {
                        *sw = 1.0;
                    }
                }
                _ => {}
            }
        }
    };

    match entity {
        GraphicEntity::Line {
            stroke_width,
            dashed,
            color_idx,
            ..
        } => {
            apply_stroke_color(color_idx);
            apply_stroke_style(stroke_width, dashed);
        }
        GraphicEntity::Arrow {
            arrow_type,
            stroke_width,
            dashed,
            color_idx,
            fill_color_idx,
            ..
        } => {
            apply_stroke_color(color_idx);
            apply_fill_color(fill_color_idx, None);
            apply_stroke_style(stroke_width, dashed);
            if stroke_style == Some("doubled") {
                *arrow_type = ArrowType::Equilibrium;
            }
            if let Some(ah) = arrowhead_end {
                *arrow_type = match ah {
                    "full" => ArrowType::Full,
                    "half_left" => ArrowType::HalfLeft,
                    "half_right" => ArrowType::HalfRight,
                    "none" => ArrowType::NoHead,
                    _ => *arrow_type,
                };
            }
            if let Some(fs) = fill_style {
                if fs == "hollow" || fs == "closed" || fs == "plain" {
                    *arrow_type = ArrowType::Hollow;
                } else if (fs == "solid" || fs == "filled" || fs == "shaded" || fs == "faded")
                    && *arrow_type == ArrowType::Hollow
                {
                    *arrow_type = ArrowType::Full;
                }
            }
        }
        GraphicEntity::Bracket { color_idx, .. } => {
            apply_stroke_color(color_idx);
        }
        GraphicEntity::Circle {
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Oval {
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Rectangle {
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Curve {
            stroke_width,
            filled,
            dashed,
            color_idx,
            fill_color_idx,
            ..
        } => {
            apply_stroke_color(color_idx);
            apply_fill_color(fill_color_idx, Some(filled));
            apply_stroke_style(stroke_width, dashed);
            if let Some(fs) = fill_style {
                match fs {
                    "hollow" | "none" => *filled = false,
                    "solid" => *filled = true,
                    _ => {}
                }
            }
        }
        GraphicEntity::Path {
            stroke_width,
            color_idx,
            fill_color_idx,
            filled,
            ..
        } => {
            apply_stroke_color(color_idx);
            apply_fill_color(fill_color_idx, Some(filled));
            if let Some(w) = line_width {
                *stroke_width = w.max(0.4);
            }
        }
        GraphicEntity::Arc {
            stroke_width,
            color_idx,
            ..
        }
        | GraphicEntity::Polygon {
            stroke_width,
            color_idx,
            ..
        }
        | GraphicEntity::Lobe {
            stroke_width,
            color_idx,
            ..
        }
        | GraphicEntity::Table {
            stroke_width,
            color_idx,
            ..
        } => {
            apply_stroke_color(color_idx);
            if let Some(w) = line_width {
                *stroke_width = w.max(0.4);
            }
        }
        GraphicEntity::PlasmidMap { .. }
        | GraphicEntity::Image { .. }
        | GraphicEntity::TextBox { .. } => {}
    }
}

fn translate_atom_in_frag(frag: &mut XcdxFragment, atom_idx: usize, dx: f32, dy: f32) {
    let a = &mut frag.molecule.atoms[atom_idx];
    a.pos[0] += dx;
    a.pos[1] += dy;
    if let Some(ref mut lp) = a.label_pos {
        lp[0] += dx;
        lp[1] += dy;
    }
    if let Some(ref mut lb) = a.label_bbox {
        lb[0] += dx;
        lb[1] += dy;
        lb[2] += dx;
        lb[3] += dy;
    }
}

fn apply_align_or_distribute(
    doc: &mut XcdxDocument,
    diff: &mut XcdxDiff,
    atom_ids: &[usize],
    graphic_ids: &[usize],
    text_ids: &[usize],
    op: Result<AlignmentMode, DistributionMode>,
) {
    #[derive(Clone)]
    enum LayoutTarget {
        AtomPoint {
            frag_idx: usize,
            atom_idx: usize,
            bbox: [f32; 4],
        },
        AtomGroup {
            frag_idx: usize,
            atom_indices: Vec<usize>,
            bbox: [f32; 4],
        },
        Node {
            node_idx: usize,
            bbox: [f32; 4],
        },
        TextBox {
            tb_idx: usize,
            bbox: [f32; 4],
        },
    }

    impl LayoutTarget {
        fn bbox(&self) -> [f32; 4] {
            match self {
                Self::AtomPoint { bbox, .. }
                | Self::AtomGroup { bbox, .. }
                | Self::Node { bbox, .. }
                | Self::TextBox { bbox, .. } => *bbox,
            }
        }
    }

    let aset: HashSet<usize> = atom_ids.iter().copied().collect();
    let gset: HashSet<usize> = graphic_ids.iter().copied().collect();
    let tset: HashSet<usize> = text_ids.iter().copied().collect();

    let mut atom_components: Vec<(usize, Vec<usize>, [f32; 4])> = Vec::new();
    for (fidx, frag) in doc.topology.fragments.iter().enumerate() {
        let mut id_to_idx = HashMap::new();
        for (aidx, a) in frag.molecule.atoms.iter().enumerate() {
            if aset.contains(&a.id) {
                id_to_idx.insert(a.id, aidx);
            }
        }
        if id_to_idx.is_empty() {
            continue;
        }
        let mut adj: HashMap<usize, Vec<usize>> = HashMap::new();
        for &aid in id_to_idx.keys() {
            adj.entry(aid).or_default();
        }
        for b in &frag.molecule.bonds {
            if id_to_idx.contains_key(&b.source) && id_to_idx.contains_key(&b.target) {
                adj.entry(b.source).or_default().push(b.target);
                adj.entry(b.target).or_default().push(b.source);
            }
        }
        let mut visited: HashSet<usize> = HashSet::new();
        for a in &frag.molecule.atoms {
            if !id_to_idx.contains_key(&a.id) || !visited.insert(a.id) {
                continue;
            }
            let mut stack = vec![a.id];
            let mut indices = Vec::new();
            let mut min_x = f32::INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            while let Some(cur) = stack.pop() {
                if let Some(&aidx) = id_to_idx.get(&cur) {
                    indices.push(aidx);
                    let pos = frag.molecule.atoms[aidx].pos;
                    min_x = min_x.min(pos[0]);
                    min_y = min_y.min(pos[1]);
                    max_x = max_x.max(pos[0]);
                    max_y = max_y.max(pos[1]);
                }
                if let Some(nbrs) = adj.get(&cur) {
                    for &nb in nbrs {
                        if visited.insert(nb) {
                            stack.push(nb);
                        }
                    }
                }
            }
            if min_x.is_finite() {
                atom_components.push((fidx, indices, [min_x, min_y, max_x, max_y]));
            }
        }
    }

    let mut targets: Vec<LayoutTarget> = Vec::new();
    let single_atom_cluster_only = atom_components.len() == 1 && gset.is_empty() && tset.is_empty();
    if single_atom_cluster_only {
        let (fidx, indices, _) = &atom_components[0];
        let frag = &doc.topology.fragments[*fidx];
        for &aidx in indices {
            let p = frag.molecule.atoms[aidx].pos;
            targets.push(LayoutTarget::AtomPoint {
                frag_idx: *fidx,
                atom_idx: aidx,
                bbox: [p[0], p[1], p[0], p[1]],
            });
        }
    } else {
        for (fidx, indices, bbox) in atom_components {
            targets.push(LayoutTarget::AtomGroup {
                frag_idx: fidx,
                atom_indices: indices,
                bbox,
            });
        }
    }

    for (node_idx, node) in doc.graphics.nodes.iter().enumerate() {
        if gset.contains(&node.id) {
            targets.push(LayoutTarget::Node {
                node_idx,
                bbox: node.bbox,
            });
        }
    }
    for (tb_idx, tb) in doc.graphics.text_boxes.iter().enumerate() {
        let tid = tb.entity_id();
        if tset.contains(&tid) || gset.contains(&tid) {
            targets.push(LayoutTarget::TextBox {
                tb_idx,
                bbox: tb.bounding_box(),
            });
        }
    }

    let deltas: Vec<(LayoutTarget, f32, f32)> = match op {
        Ok(align_mode) => {
            if targets.len() < 2 {
                return;
            }
            let mut min_x = f32::INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            for tgt in &targets {
                let b = tgt.bbox();
                min_x = min_x.min(b[0]);
                min_y = min_y.min(b[1]);
                max_x = max_x.max(b[2]);
                max_y = max_y.max(b[3]);
            }
            targets
                .into_iter()
                .map(|tgt| {
                    let b = tgt.bbox();
                    let (dx, dy) = match align_mode {
                        AlignmentMode::Left => (min_x - b[0], 0.0),
                        AlignmentMode::Right => (max_x - b[2], 0.0),
                        AlignmentMode::CenterX => {
                            ((min_x + max_x) * 0.5 - (b[0] + b[2]) * 0.5, 0.0)
                        }
                        AlignmentMode::Top => (0.0, min_y - b[1]),
                        AlignmentMode::Bottom => (0.0, max_y - b[3]),
                        AlignmentMode::CenterY => {
                            (0.0, (min_y + max_y) * 0.5 - (b[1] + b[3]) * 0.5)
                        }
                    };
                    (tgt, dx, dy)
                })
                .collect()
        }
        Err(dist_mode) => {
            if targets.len() < 3 {
                return;
            }
            let center_of = |b: [f32; 4]| match dist_mode {
                DistributionMode::Horizontal => (b[0] + b[2]) * 0.5,
                DistributionMode::Vertical => (b[1] + b[3]) * 0.5,
            };
            targets.sort_by(|a, b| {
                center_of(a.bbox())
                    .partial_cmp(&center_of(b.bbox()))
                    .unwrap_or(std::cmp::Ordering::Equal)
            });
            let first_c = center_of(targets[0].bbox());
            let last_c = center_of(targets[targets.len() - 1].bbox());
            let step = (last_c - first_c) / (targets.len() - 1) as f32;
            targets
                .into_iter()
                .enumerate()
                .map(|(order, tgt)| {
                    let cur_c = center_of(tgt.bbox());
                    let delta = first_c + (order as f32) * step - cur_c;
                    match dist_mode {
                        DistributionMode::Horizontal => (tgt, delta, 0.0),
                        DistributionMode::Vertical => (tgt, 0.0, delta),
                    }
                })
                .collect()
        }
    };

    let mut before_frags: HashMap<usize, XcdxFragment> = HashMap::new();
    let mut touched_frags: BTreeSet<usize> = BTreeSet::new();

    for (tgt, dx, dy) in deltas {
        if dx.abs() <= 1e-5 && dy.abs() <= 1e-5 {
            continue;
        }
        match tgt {
            LayoutTarget::AtomPoint {
                frag_idx, atom_idx, ..
            } => {
                before_frags
                    .entry(frag_idx)
                    .or_insert_with(|| doc.topology.fragments[frag_idx].clone());
                translate_atom_in_frag(&mut doc.topology.fragments[frag_idx], atom_idx, dx, dy);
                touched_frags.insert(frag_idx);
            }
            LayoutTarget::AtomGroup {
                frag_idx,
                atom_indices,
                ..
            } => {
                before_frags
                    .entry(frag_idx)
                    .or_insert_with(|| doc.topology.fragments[frag_idx].clone());
                for aidx in atom_indices {
                    translate_atom_in_frag(&mut doc.topology.fragments[frag_idx], aidx, dx, dy);
                }
                touched_frags.insert(frag_idx);
            }
            LayoutTarget::Node { node_idx, .. } => {
                let node = &mut doc.graphics.nodes[node_idx];
                let before = node.clone();
                node.entity.translate(dx, dy);
                node.bbox = node.entity.bounding_box();
                let after = node.clone();
                diff.graphics.push(GraphicMutation::UpdatedNode {
                    id: node.id,
                    before,
                    after,
                });
            }
            LayoutTarget::TextBox { tb_idx, .. } => {
                let tb = &mut doc.graphics.text_boxes[tb_idx];
                let before = tb.clone();
                tb.translate(dx, dy);
                let after = tb.clone();
                diff.graphics.push(GraphicMutation::UpdatedTextBox {
                    index: tb_idx,
                    before,
                    after,
                });
            }
        }
    }

    for fidx in touched_frags {
        doc.topology.fragments[fidx].recompute_bbox();
        if let Some(before) = before_frags.get(&fidx) {
            let after = doc.topology.fragments[fidx].clone();
            diff.fragments.push(FragmentMutation::Updated {
                fragment_id: after.fragment_id,
                before: before.clone(),
                after,
            });
        }
    }
}

#[allow(dead_code)]
const _: XcdxFormatKind = XcdxFormatKind::Xcdx;
