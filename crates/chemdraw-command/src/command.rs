//! Authoritative `XcdxCommand` Algebraic Sum Type & Execution Kernel
//!
//! Every creation, topology modification, CAD graphic addition, spatial transform,
//! 2D clean-up, and document style mutation over `XcdxDocument` executes here and
//! emits a minimal, reversible `XcdxDiff` (`O(|dirty_fragments|)`).

use crate::diff::{
    DocConfigMutation, FragmentMutation, GraphicMutation, TranslationDelta, XcdxDiff,
};
use chemdraw_algorithms::{CleanUpOptions, cleanup_molecule_2d, refresh_xcdx_derived_metadata};
use chemdraw_bridge::chemistry::{rotate_atoms_3d_deltas, snap_bond_endpoint};
use chemdraw_bridge::editor::tools::{ChemToolPayload, TextOperationPayload, apply_chem_tool};
use chemdraw_bridge::history::TransactionOp;
use chemdraw_bridge::selection::{AlignmentMode, DistributionMode};
use chemdraw_bridge::structures::{
    StructureTarget, apply_structure_to_molecule, calculate_optimal_sprout_angle,
    stamp_cdxml_into_document,
};
use chemdraw_codecs::{
    XcdxFormatKind, compile_cdxml_doc_to_xcdx, compile_xcdx_to_cdxml_doc, import_bytes_to_xcdx,
};
use chemdraw_xcdx::{
    ArrowType, Atom, Bond, BondType, BracketType, ChemicalStyle, DrawingBracket, DrawingShape,
    ElementGroup, GraphicEntity, Molecule, PageSetup, ReactionArrow, Selectable, TextAnnotation,
    TextSpan, XcdxDocument, XcdxFragment, XcdxGraphicNode, XcdxRenderTheme,
    compute_molecule_tight_bbox,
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
        justification: Option<String>,
    },
    GroupEntities {
        #[serde(default)]
        atom_ids: Vec<usize>,
        #[serde(default)]
        graphic_ids: Vec<usize>,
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
        atom_ids: Vec<usize>,
    },
    DistributeEntities {
        mode: String,
        atom_ids: Vec<usize>,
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
    pub added_text_ids: Vec<usize>,
    pub modified_text_ids: Vec<usize>,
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
        "round" | "parenthesis" => BracketType::Round,
        "curly" | "brace" => BracketType::Curly,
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

fn shape_to_graphic_entity(id: usize, s: &DrawingShape) -> GraphicEntity {
    let min_x = s.start_pos[0].min(s.end_pos[0]);
    let min_y = s.start_pos[1].min(s.end_pos[1]);
    let max_x = s.start_pos[0].max(s.end_pos[0]);
    let max_y = s.start_pos[1].max(s.end_pos[1]);
    let dashed = s.line_style.as_deref() == Some("dashed");
    let sw = s.line_width.unwrap_or(1.0).max(0.8);
    let filled = s.fill_color.is_some();
    match s.shape_type.to_ascii_lowercase().as_str() {
        "line" => GraphicEntity::Line {
            id,
            start: s.start_pos,
            end: s.end_pos,
            stroke_width: sw,
            dashed,
            color_idx: Some(0),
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
                color_idx: Some(0),
                fill_color_idx: if filled { Some(0) } else { None },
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
            color_idx: Some(0),
            fill_color_idx: if filled { Some(0) } else { None },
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
            color_idx: Some(0),
            fill_color_idx: if filled { Some(0) } else { None },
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

fn text_annotation_to_textbox(id: usize, t: &TextAnnotation, default_size: f32) -> GraphicEntity {
    GraphicEntity::TextBox {
        id,
        pos: t.pos,
        spans: vec![TextSpan {
            text: t.text.clone(),
            font_family: t.font_family.clone().or_else(|| Some("Arial".to_string())),
            font_size: t.font_size.unwrap_or(default_size),
            is_subscript: false,
            is_superscript: false,
            is_bold: t.bold.unwrap_or(false),
            is_italic: t.italic.unwrap_or(false),
            is_underline: false,
            color_idx: Some(0),
        }],
        bounding_box: None,
        justification: t.alignment.clone(),
        rotation_deg: 0.0,
        line_height_pt: None,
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
                        bold,
                        italic,
                        alignment,
                        ..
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
                                justification: alignment,
                            },
                            diff.tx_group_id,
                        );
                    }
                    TextOperationPayload::UpdateText {
                        id,
                        text,
                        font_family,
                        font_size: fsz,
                        bold,
                        italic,
                        alignment,
                        ..
                    } => {
                        if let Some(pos_idx) = doc
                            .graphics
                            .text_boxes
                            .iter()
                            .position(|t| t.entity_id() == id)
                        {
                            let before = doc.graphics.text_boxes[pos_idx].clone();
                            if let GraphicEntity::TextBox {
                                spans,
                                justification,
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
                                let updated = TextSpan {
                                    text: text.unwrap_or(base.text),
                                    font_family: font_family.or(base.font_family),
                                    font_size: fsz.unwrap_or(base.font_size),
                                    is_bold: bold.unwrap_or(base.is_bold),
                                    is_italic: italic.unwrap_or(base.is_italic),
                                    ..base
                                };
                                *spans = vec![updated];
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
                    TextOperationPayload::FormatFormula { atom_id, .. } => {
                        if let Some(aid) = atom_id
                            && let Some(fidx) = doc.topology.find_atom_fragment_index(aid)
                        {
                            let before = doc.topology.fragments[fidx].clone();
                            let _ = apply_chem_tool(
                                &mut doc.topology.fragments[fidx].molecule,
                                ChemToolPayload::TextOperation {
                                    op: TextOperationPayload::FormatFormula {
                                        text_id: None,
                                        atom_id: Some(aid),
                                    },
                                },
                                bl,
                            );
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

            let mut min_x = f32::INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            for f in &imported_xdoc.topology.fragments {
                min_x = min_x.min(f.bbox[0]);
                min_y = min_y.min(f.bbox[1]);
                max_x = max_x.max(f.bbox[2]);
                max_y = max_y.max(f.bbox[3]);
            }
            let (cx, cy) = if min_x <= max_x {
                ((min_x + max_x) * 0.5, (min_y + max_y) * 0.5)
            } else {
                (0.0, 0.0)
            };
            let dest = target_pos.unwrap_or([360.0, 280.0]);
            let dx = dest[0] - cx;
            let dy = dest[1] - cy;

            for frag in imported_xdoc.topology.fragments {
                let mut m = frag.molecule;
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
                }
                let (_, na, nb) = doc.insert_isolated_fragment(m);
                let idx = doc.topology.fragments.len() - 1;
                diff.fragments.push(FragmentMutation::Added {
                    index: idx,
                    fragment: doc.topology.fragments[idx].clone(),
                });
                meta.added_atom_ids.extend(na);
                meta.added_bond_ids.extend(nb);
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
        } => {
            diff.label = "AddGraphic".to_string();
            let mut gid = entity.entity_id();
            if gid == 0 {
                gid = doc.alloc_id();
                match &mut entity {
                    GraphicEntity::Line { id, .. }
                    | GraphicEntity::Arrow { id, .. }
                    | GraphicEntity::Bracket { id, .. }
                    | GraphicEntity::Arc { id, .. }
                    | GraphicEntity::Circle { id, .. }
                    | GraphicEntity::Oval { id, .. }
                    | GraphicEntity::Rectangle { id, .. }
                    | GraphicEntity::Curve { id, .. }
                    | GraphicEntity::Polygon { id, .. }
                    | GraphicEntity::Path { id, .. }
                    | GraphicEntity::Lobe { id, .. }
                    | GraphicEntity::Table { id, .. }
                    | GraphicEntity::Image { id, .. }
                    | GraphicEntity::TextBox { id, .. }
                    | GraphicEntity::PlasmidMap { id, .. } => *id = gid,
                }
            } else {
                doc.next_entity_id = doc.next_entity_id.max(gid + 1);
            }
            let z = z_index.unwrap_or_else(|| doc.alloc_z());
            doc.next_z_index = doc.next_z_index.max(z + 1);

            if matches!(entity, GraphicEntity::TextBox { .. }) {
                let idx = doc.graphics.text_boxes.len();
                doc.graphics.text_boxes.push(entity.clone());
                diff.graphics.push(GraphicMutation::AddedTextBox {
                    index: idx,
                    entity,
                    z: None,
                });
                meta.added_text_ids.push(gid);
            } else {
                let node = XcdxGraphicNode {
                    id: gid,
                    z_index: z,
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
        }

        XcdxCommand::UpdateGraphic { id, entity } => {
            diff.label = "UpdateGraphic".to_string();
            if let Some(node) = doc.graphics.nodes.iter_mut().find(|n| n.id == id) {
                let before = node.clone();
                node.bbox = entity.bounding_box();
                node.entity = entity;
                let after = node.clone();
                diff.graphics
                    .push(GraphicMutation::UpdatedNode { id, before, after });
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
            justification,
        } => {
            diff.label = "UpsertTextBox".to_string();
            if let Some(existing_id) = id
                && let Some(idx) = doc
                    .graphics
                    .text_boxes
                    .iter()
                    .position(|t| t.entity_id() == existing_id)
            {
                let before = doc.graphics.text_boxes[idx].clone();
                let after = GraphicEntity::TextBox {
                    id: existing_id,
                    pos,
                    spans: vec![TextSpan {
                        text,
                        font_family: font_family.or_else(|| Some("Arial".to_string())),
                        font_size: fsz.unwrap_or(font_size),
                        is_subscript: false,
                        is_superscript: false,
                        is_bold: bold,
                        is_italic: italic,
                        is_underline: false,
                        color_idx: Some(0),
                    }],
                    bounding_box: None,
                    justification,
                    rotation_deg: 0.0,
                    line_height_pt: None,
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
                    spans: vec![TextSpan {
                        text,
                        font_family: font_family.or_else(|| Some("Arial".to_string())),
                        font_size: fsz.unwrap_or(font_size),
                        is_subscript: false,
                        is_superscript: false,
                        is_bold: bold,
                        is_italic: italic,
                        is_underline: false,
                        color_idx: Some(0),
                    }],
                    bounding_box: None,
                    justification,
                    rotation_deg: 0.0,
                    line_height_pt: None,
                };
                let idx = doc.graphics.text_boxes.len();
                doc.graphics.text_boxes.push(entity.clone());
                diff.graphics.push(GraphicMutation::AddedTextBox {
                    index: idx,
                    entity,
                    z: None,
                });
                meta.added_text_ids.push(tid);
            }
        }

        XcdxCommand::GroupEntities {
            atom_ids,
            graphic_ids,
            group_type: _,
        } => {
            diff.label = "GroupEntities".to_string();
            let before = doc.graphics.groups.clone();
            let gid = doc.alloc_id();
            doc.graphics.groups.push(ElementGroup {
                id: gid,
                atom_ids,
                bond_ids: Vec::new(),
                shape_ids: graphic_ids,
                arrow_ids: Vec::new(),
                text_ids: Vec::new(),
                bracket_ids: Vec::new(),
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
            for node in &mut doc.graphics.nodes {
                if eset.contains(&node.id) {
                    let before = node.clone();
                    node.z_index = if bring_to_front {
                        doc.next_z_index += 1;
                        doc.next_z_index
                    } else {
                        1
                    };
                    let after = node.clone();
                    diff.graphics.push(GraphicMutation::UpdatedNode {
                        id: node.id,
                        before,
                        after,
                    });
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
                        chemdraw_bridge::structures::transform_graphic_entity_in_place(
                            &mut node.entity,
                            [cx, cy],
                            [cx, cy],
                            angle_rad,
                            scale,
                        );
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
                        chemdraw_bridge::structures::transform_graphic_entity_in_place(
                            tb,
                            [cx, cy],
                            [cx, cy],
                            angle_rad,
                            scale,
                        );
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

        XcdxCommand::AlignEntities { mode, atom_ids } => {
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
            let aset: HashSet<usize> = atom_ids.iter().copied().collect();
            let mut min_x = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            let mut match_count = 0usize;
            for frag in &doc.topology.fragments {
                for a in &frag.molecule.atoms {
                    if aset.contains(&a.id) {
                        min_x = min_x.min(a.pos[0]);
                        max_x = max_x.max(a.pos[0]);
                        min_y = min_y.min(a.pos[1]);
                        max_y = max_y.max(a.pos[1]);
                        match_count += 1;
                    }
                }
            }
            if match_count >= 2 && min_x.is_finite() {
                let target_val = match align_mode {
                    AlignmentMode::Left => min_x,
                    AlignmentMode::Right => max_x,
                    AlignmentMode::Top => min_y,
                    AlignmentMode::Bottom => max_y,
                    AlignmentMode::CenterX => (min_x + max_x) * 0.5,
                    AlignmentMode::CenterY => (min_y + max_y) * 0.5,
                };
                for frag in &mut doc.topology.fragments {
                    if frag.molecule.atoms.iter().any(|a| aset.contains(&a.id)) {
                        let before = frag.clone();
                        for a in &mut frag.molecule.atoms {
                            if aset.contains(&a.id) {
                                match align_mode {
                                    AlignmentMode::Left
                                    | AlignmentMode::Right
                                    | AlignmentMode::CenterX => {
                                        let ddx = target_val - a.pos[0];
                                        a.pos[0] = target_val;
                                        if let Some(ref mut lp) = a.label_pos {
                                            lp[0] += ddx;
                                        }
                                        if let Some(ref mut lb) = a.label_bbox {
                                            lb[0] += ddx;
                                            lb[2] += ddx;
                                        }
                                    }
                                    AlignmentMode::Top
                                    | AlignmentMode::Bottom
                                    | AlignmentMode::CenterY => {
                                        let ddy = target_val - a.pos[1];
                                        a.pos[1] = target_val;
                                        if let Some(ref mut lp) = a.label_pos {
                                            lp[1] += ddy;
                                        }
                                        if let Some(ref mut lb) = a.label_bbox {
                                            lb[1] += ddy;
                                            lb[3] += ddy;
                                        }
                                    }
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

        XcdxCommand::DistributeEntities { mode, atom_ids } => {
            diff.label = "DistributeEntities".to_string();
            let dist_mode = match mode.to_ascii_lowercase().as_str() {
                "horizontal" | "h" => DistributionMode::Horizontal,
                "vertical" | "v" => DistributionMode::Vertical,
                _ => return Err(format!("Unknown distribution mode: {}", mode)),
            };
            let aset: HashSet<usize> = atom_ids.iter().copied().collect();
            let mut entries: Vec<(usize, usize, f32)> = Vec::new();
            for (fidx, frag) in doc.topology.fragments.iter().enumerate() {
                for (aidx, a) in frag.molecule.atoms.iter().enumerate() {
                    if aset.contains(&a.id) {
                        let coord = match dist_mode {
                            DistributionMode::Horizontal => a.pos[0],
                            DistributionMode::Vertical => a.pos[1],
                        };
                        entries.push((fidx, aidx, coord));
                    }
                }
            }
            if entries.len() >= 3 {
                entries.sort_by(|a, b| a.2.partial_cmp(&b.2).unwrap_or(std::cmp::Ordering::Equal));
                let first_coord = entries[0].2;
                let last_coord = entries[entries.len() - 1].2;
                let step = (last_coord - first_coord) / (entries.len() - 1) as f32;
                let mut touched_frags: BTreeSet<usize> = BTreeSet::new();
                let before_frags: HashMap<usize, XcdxFragment> = entries
                    .iter()
                    .map(|&(fidx, _, _)| (fidx, doc.topology.fragments[fidx].clone()))
                    .collect();
                for (order, (fidx, aidx, _)) in entries.into_iter().enumerate() {
                    let new_coord = first_coord + (order as f32) * step;
                    let a = &mut doc.topology.fragments[fidx].molecule.atoms[aidx];
                    match dist_mode {
                        DistributionMode::Horizontal => {
                            let ddx = new_coord - a.pos[0];
                            a.pos[0] = new_coord;
                            if let Some(ref mut lp) = a.label_pos {
                                lp[0] += ddx;
                            }
                            if let Some(ref mut lb) = a.label_bbox {
                                lb[0] += ddx;
                                lb[2] += ddx;
                            }
                        }
                        DistributionMode::Vertical => {
                            let ddy = new_coord - a.pos[1];
                            a.pos[1] = new_coord;
                            if let Some(ref mut lp) = a.label_pos {
                                lp[1] += ddy;
                            }
                            if let Some(ref mut lb) = a.label_bbox {
                                lb[1] += ddy;
                                lb[3] += ddy;
                            }
                        }
                    }
                    touched_frags.insert(fidx);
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
            let entity = shape_to_graphic_entity(gid, &shape);
            let (sub_diff, sub_meta) = execute_command(
                doc,
                XcdxCommand::AddGraphic {
                    entity,
                    z_index: None,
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
            let entity = shape_to_graphic_entity(next.id, &next);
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
            let entity = text_annotation_to_textbox(tid, &text, font_size);
            let (sub_diff, sub_meta) = execute_command(
                doc,
                XcdxCommand::AddGraphic {
                    entity,
                    z_index: None,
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
                let after = text_annotation_to_textbox(next.id, &next, font_size);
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
        TransactionOp::SetPerspective { .. }
        | TransactionOp::FlattenAtoms { .. }
        | TransactionOp::ReorderShapes { .. } => {}
    }
    Ok(())
}

#[allow(dead_code)]
const _: XcdxFormatKind = XcdxFormatKind::Xcdx;
