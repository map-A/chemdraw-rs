//! ChemDraw authoritative chemical tools engine.
//! Follows backend authoritative architecture (docs/developer/architecture/backend_authoritative_architecture.md).
//! Implements:
//! 1. Chain Generator (Acyclic zigzag chain & Snaking chain, ACS 120-deg chain angle)
//! 2. Bond Modifier (Single, Double, Triple, Quadruple, Dative, Bold, Hash, Wedge, HollowWedge, Wavy)
//! 3. Chemical Symbols & Charges (Positive charge, Negative charge, Radical dot, Lone pair, Partial charges)
//! 4. Fragment Stamping (Phenyl, Tert-butyl, Isopropyl, Acetyl, Nitro, Hydroxyl, Carboxyl, Amino)
//! 5. Silent operation with undo/redo snapshot commitment.

use crate::model::{Bond, BondType, Element, Molecule, TextAnnotation, TextRun};
use crate::rings::{RingTarget, RingToolKind, apply_ring_tool};
use serde::{Deserialize, Serialize};

fn default_tool_pos() -> [f32; 2] {
    [350.0, 300.0]
}

fn default_table_stroke() -> f32 {
    1.0
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "action", content = "payload")]
pub enum ChemToolPayload {
    /// Generate acyclic or snaking alkane chain of `length` carbons
    Chain {
        chain_type: String, // "acyclic" | "snaking"
        length: usize,      // number of carbons (e.g. 4, 6, 8, ...)
        #[serde(default = "default_tool_pos", alias = "pos")]
        start_pos: [f32; 2],
        angle_rad: Option<f32>,
        attach_atom_id: Option<usize>,
    },
    /// Modify bond type and properties on an existing bond
    ModifyBond {
        bond_id: usize,
        new_bond_type: String, // "single", "double", "triple", "quadruple", "dative", "bold", "hash", "wedge", "hollow_wedge", "wavy"
    },
    /// Apply chemical charge or electron symbol to an atom
    ApplySymbol {
        atom_id: usize,
        symbol: String, // "charge_plus", "charge_minus", "radical", "lone_pair", "delta_plus", "delta_minus"
    },
    /// Stamp a functional group fragment onto target (BlankSpace or Attachment Atom)
    StampFragment {
        #[serde(alias = "fragment_type")]
        fragment_id: String, // "phenyl", "tertbutyl", "isopropyl", "acetyl", "nitro", "hydroxyl", "carboxyl", "amino", "boc", "fmoc", "cbz", "tbdms", "ts", "otf", "benzyl"
        #[serde(default = "default_tool_pos", alias = "pos")]
        target_pos: [f32; 2],
        attach_atom_id: Option<usize>,
    },
    /// Stamp an abbreviation text superatom (e.g. -Boc, -Ph, -OTf) onto an atom or blank space
    StampSuperatom {
        label: String,
        #[serde(default = "default_tool_pos", alias = "pos")]
        target_pos: [f32; 2],
        attach_atom_id: Option<usize>,
    },
    /// Authoritative text operations (Insert, Update, Format Formula)
    TextOperation { op: TextOperationPayload },
    /// Add Table graphic grid
    AddTable {
        bounds: [f32; 4],
        rows: usize,
        cols: usize,
        #[serde(default = "default_table_stroke")]
        stroke_width: f32,
    },
    /// Stamp an authentic ChemDraw template (chemical molecule or vector graphics figure)
    StampTemplate {
        template_id: String,
        #[serde(default = "default_tool_pos", alias = "pos")]
        target_pos: [f32; 2],
        #[serde(default)]
        angle_rad: Option<f32>,
        #[serde(default)]
        scale: Option<f32>,
    },
    /// Commit an exact polyline of chain carbon coordinates (preserving drag direction and snaking bends)
    ChainPoints {
        points: Vec<[f32; 2]>,
        #[serde(default)]
        attach_atom_id: Option<usize>,
    },
}

#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
#[serde(tag = "type", content = "payload")]
pub enum TextOperationPayload {
    InsertText {
        pos: [f32; 2],
        text: String,
        font_family: Option<String>,
        font_size: Option<f32>,
        color: Option<String>,
        bold: Option<bool>,
        italic: Option<bool>,
        alignment: Option<String>,
    },
    UpdateText {
        id: usize,
        text: Option<String>,
        font_family: Option<String>,
        font_size: Option<f32>,
        color: Option<String>,
        bold: Option<bool>,
        italic: Option<bool>,
        alignment: Option<String>,
    },
    FormatFormula {
        text_id: Option<usize>,
        atom_id: Option<usize>,
    },
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChemToolResult {
    pub success: bool,
    pub new_atom_ids: Vec<usize>,
    pub new_bond_ids: Vec<usize>,
    pub modified_atom_ids: Vec<usize>,
    pub modified_bond_ids: Vec<usize>,
    pub new_text_ids: Vec<usize>,
    pub modified_text_ids: Vec<usize>,
    pub message: Option<String>,
}

/// Applies a chemical tool authoritatively to a mutable Molecule reference.
pub fn apply_chem_tool(
    mol: &mut Molecule,
    payload: ChemToolPayload,
    bond_length: f32, // standard ACS ~42.0 px
) -> Result<ChemToolResult, String> {
    match payload {
        ChemToolPayload::Chain {
            chain_type: _,
            length,
            start_pos,
            angle_rad,
            attach_atom_id,
        } => {
            if length == 0 {
                return Err("Chain length must be at least 1".to_string());
            }

            let mut new_atom_ids = Vec::with_capacity(length);
            let mut new_bond_ids = Vec::with_capacity(length);

            // Determine starting point and base angle
            let mut current_pos = start_pos;
            let mut current_angle = angle_rad.unwrap_or(0.0);
            let mut prev_atom_id = attach_atom_id;

            // If attaching to existing atom, use its position
            if let Some(att_id) = attach_atom_id {
                if let Some(att_atom) = mol.atoms.iter().find(|a| a.id == att_id) {
                    current_pos = att_atom.pos;
                    // Compute free outward angle if not explicitly provided
                    if angle_rad.is_none() {
                        let connected_bonds: Vec<&Bond> = mol
                            .bonds
                            .iter()
                            .filter(|b| b.source == att_id || b.target == att_id)
                            .collect();
                        if !connected_bonds.is_empty() {
                            let mut sum_dx = 0.0f32;
                            let mut sum_dy = 0.0f32;
                            for b in &connected_bonds {
                                let other_id = if b.source == att_id {
                                    b.target
                                } else {
                                    b.source
                                };
                                if let Some(other_atom) =
                                    mol.atoms.iter().find(|a| a.id == other_id)
                                {
                                    sum_dx += other_atom.pos[0] - current_pos[0];
                                    sum_dy += other_atom.pos[1] - current_pos[1];
                                }
                            }
                            let opp_angle = (-sum_dy).atan2(-sum_dx);
                            current_angle = opp_angle;
                        }
                    }
                }
            }

            // ACS standard 120-degree chain zigzag: alternating +/- 30 degrees (PI / 6)
            let half_chain_angle = std::f32::consts::FRAC_PI_6; // 30 deg
            let mut zigzag_sign = 1.0f32;

            // If starting fresh in blank space, first atom is at start_pos
            if prev_atom_id.is_none() {
                let first_id = mol.add_atom(Element::C, current_pos);
                new_atom_ids.push(first_id);
                prev_atom_id = Some(first_id);
            }

            let needed_carbons = if attach_atom_id.is_some() {
                length
            } else {
                length - 1
            };

            for _ in 0..needed_carbons {
                let step_angle = current_angle + zigzag_sign * half_chain_angle;
                let next_x = current_pos[0] + bond_length * step_angle.cos();
                let next_y = current_pos[1] + bond_length * step_angle.sin();
                current_pos = [next_x, next_y];

                let next_id = mol.add_atom(Element::C, current_pos);
                new_atom_ids.push(next_id);

                if let Some(p_id) = prev_atom_id {
                    let b_id = mol.add_bond(p_id, next_id, BondType::Single);
                    new_bond_ids.push(b_id);
                }

                prev_atom_id = Some(next_id);
                zigzag_sign = -zigzag_sign;
            }

            Ok(ChemToolResult {
                success: true,
                new_atom_ids,
                new_bond_ids,
                modified_atom_ids: vec![],
                modified_bond_ids: vec![],
                new_text_ids: vec![],
                modified_text_ids: vec![],
                message: None,
            })
        }

        ChemToolPayload::ModifyBond {
            bond_id,
            new_bond_type,
        } => {
            let normalized = new_bond_type.to_lowercase().replace('_', "");
            let bond = mol
                .bonds
                .iter_mut()
                .find(|b| b.id == bond_id)
                .ok_or_else(|| format!("Bond not found: {}", bond_id))?;

            if normalized == "flip" {
                std::mem::swap(&mut bond.source, &mut bond.target);
                return Ok(ChemToolResult {
                    success: true,
                    new_atom_ids: vec![],
                    new_bond_ids: vec![],
                    modified_atom_ids: vec![],
                    modified_bond_ids: vec![bond_id],
                    new_text_ids: vec![],
                    modified_text_ids: vec![],
                    message: None,
                });
            }

            if normalized == "hash" || normalized == "hashedwedged" || normalized == "wedgedhash" {
                if bond.bond_type == BondType::Hash {
                    // Clicking an existing Hashed Wedged bond flips its stereochemical direction
                    std::mem::swap(&mut bond.source, &mut bond.target);
                } else {
                    bond.bond_type = BondType::Hash;
                }
                return Ok(ChemToolResult {
                    success: true,
                    new_atom_ids: vec![],
                    new_bond_ids: vec![],
                    modified_atom_ids: vec![],
                    modified_bond_ids: vec![bond_id],
                    new_text_ids: vec![],
                    modified_text_ids: vec![],
                    message: None,
                });
            }

            if normalized == "wedge" || normalized == "wedged" {
                if bond.bond_type == BondType::Wedge {
                    std::mem::swap(&mut bond.source, &mut bond.target);
                } else {
                    bond.bond_type = BondType::Wedge;
                }
                return Ok(ChemToolResult {
                    success: true,
                    new_atom_ids: vec![],
                    new_bond_ids: vec![],
                    modified_atom_ids: vec![],
                    modified_bond_ids: vec![bond_id],
                    new_text_ids: vec![],
                    modified_text_ids: vec![],
                    message: None,
                });
            }

            if normalized == "hollowwedge" || normalized == "hollowwedged" {
                if bond.bond_type == BondType::HollowWedge {
                    std::mem::swap(&mut bond.source, &mut bond.target);
                } else {
                    bond.bond_type = BondType::HollowWedge;
                }
                return Ok(ChemToolResult {
                    success: true,
                    new_atom_ids: vec![],
                    new_bond_ids: vec![],
                    modified_atom_ids: vec![],
                    modified_bond_ids: vec![bond_id],
                    new_text_ids: vec![],
                    modified_text_ids: vec![],
                    message: None,
                });
            }

            let btype = match normalized.as_str() {
                "double" => BondType::Double,
                "bolddouble" => BondType::BoldDouble,
                "dasheddouble" => BondType::DashedDouble,
                "doubledashed" => BondType::DoubleDashed,
                "doubleeither" => BondType::DoubleEither,
                "triple" => BondType::Triple,
                "quadruple" => BondType::Quadruple,
                "dative" => BondType::Dative,
                "any" => BondType::Any,
                "singleordouble" => BondType::SingleOrDouble,
                "singleoraromatic" => BondType::SingleOrAromatic,
                "doubleoraromatic" => BondType::DoubleOrAromatic,
                "bold" => BondType::Bold,
                "hollowwedge" | "hollowwedged" => BondType::HollowWedge,
                "wavy" | "wave" => BondType::Wavy,
                "dotted" | "hydrogen" | "dottedhydrogen" => BondType::Dotted,
                "dashed" | "hashedline" => BondType::HashedLine,
                "hashed" | "hashparallel" | "parallelhash" => BondType::HashParallel,
                "aromatic" => BondType::Aromatic,
                _ => BondType::Single,
            };

            bond.bond_type = btype;

            Ok(ChemToolResult {
                success: true,
                new_atom_ids: vec![],
                new_bond_ids: vec![],
                modified_atom_ids: vec![],
                modified_bond_ids: vec![bond_id],
                new_text_ids: vec![],
                modified_text_ids: vec![],
                message: None,
            })
        }

        ChemToolPayload::ApplySymbol { atom_id, symbol } => {
            let atom = mol
                .atoms
                .iter_mut()
                .find(|a| a.id == atom_id)
                .ok_or_else(|| format!("Atom not found: {}", atom_id))?;

            match symbol.as_str() {
                "charge_plus" => {
                    atom.charge += 1;
                }
                "charge_minus" => {
                    atom.charge -= 1;
                }
                "radical" => {
                    atom.has_radical = !atom.has_radical;
                }
                "lone_pair" => {
                    atom.has_lone_pair = !atom.has_lone_pair;
                }
                "delta_plus" => {
                    atom.partial_charge = if atom.partial_charge.as_deref() == Some("delta_plus") {
                        None
                    } else {
                        Some("delta_plus".to_string())
                    };
                }
                "delta_minus" => {
                    atom.partial_charge = if atom.partial_charge.as_deref() == Some("delta_minus") {
                        None
                    } else {
                        Some("delta_minus".to_string())
                    };
                }
                _ => return Err(format!("Unknown chemical symbol: {}", symbol)),
            }

            Ok(ChemToolResult {
                success: true,
                new_atom_ids: vec![],
                new_bond_ids: vec![],
                modified_atom_ids: vec![atom_id],
                modified_bond_ids: vec![],
                new_text_ids: vec![],
                modified_text_ids: vec![],
                message: None,
            })
        }

        ChemToolPayload::StampFragment {
            fragment_id,
            target_pos,
            attach_atom_id,
        } => {
            let mut new_atom_ids = Vec::new();
            let mut new_bond_ids = Vec::new();

            // Determine root attachment coordinate
            let root_pos = if let Some(att_id) = attach_atom_id {
                mol.atoms
                    .iter()
                    .find(|a| a.id == att_id)
                    .map(|a| a.pos)
                    .unwrap_or(target_pos)
            } else {
                target_pos
            };

            // Compute outward orientation vector
            let mut outward_angle = -std::f32::consts::FRAC_PI_2; // default pointing up
            if let Some(att_id) = attach_atom_id {
                let connected_bonds: Vec<&Bond> = mol
                    .bonds
                    .iter()
                    .filter(|b| b.source == att_id || b.target == att_id)
                    .collect();
                if !connected_bonds.is_empty() {
                    let mut sum_dx = 0.0f32;
                    let mut sum_dy = 0.0f32;
                    for b in &connected_bonds {
                        let other_id = if b.source == att_id {
                            b.target
                        } else {
                            b.source
                        };
                        if let Some(other) = mol.atoms.iter().find(|a| a.id == other_id) {
                            sum_dx += other.pos[0] - root_pos[0];
                            sum_dy += other.pos[1] - root_pos[1];
                        }
                    }
                    outward_angle = (-sum_dy).atan2(-sum_dx);
                }
            }

            let _rotate_pt = |dx: f32, dy: f32, angle: f32| -> [f32; 2] {
                let cos = angle.cos();
                let sin = angle.sin();
                [
                    root_pos[0] + dx * cos - dy * sin,
                    root_pos[1] + dx * sin + dy * cos,
                ]
            };

            match fragment_id.to_lowercase().as_str() {
                "phenyl" | "ph" => {
                    // Phenyl ring attached along outward_angle
                    // Center of phenyl ring is at root_pos + outward_dir * (bond_length + radius)
                    let radius = bond_length / (2.0 * (std::f32::consts::PI / 6.0).sin());
                    let dist = if attach_atom_id.is_some() {
                        bond_length + radius
                    } else {
                        radius
                    };
                    let center_x = root_pos[0] + dist * outward_angle.cos();
                    let center_y = root_pos[1] + dist * outward_angle.sin();

                    let ring_res = apply_ring_tool(
                        mol,
                        RingToolKind::Benzene,
                        RingTarget::BlankSpace([center_x, center_y]),
                        bond_length,
                        Some(outward_angle + std::f32::consts::FRAC_PI_2),
                        Some(1.0),
                    )?;

                    new_atom_ids.extend(ring_res.new_atom_ids.iter().cloned());
                    new_bond_ids.extend(ring_res.new_bond_ids.iter().cloned());

                    // If attached to existing atom, link closest ring atom to attach_atom_id
                    if let Some(att_id) = attach_atom_id {
                        if let Some(&closest_id) = ring_res.new_atom_ids.first() {
                            let b_id = mol.add_bond(att_id, closest_id, BondType::Single);
                            new_bond_ids.push(b_id);
                        }
                    }
                }

                "tertbutyl" | "tbu" => {
                    // Central carbon + 3 methyl carbons at 120 degrees
                    let c_center_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };

                    let c_id = mol.add_atom(Element::C, c_center_pos);
                    new_atom_ids.push(c_id);

                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, c_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }

                    // 3 methyls branching outward
                    let branch_offsets = if attach_atom_id.is_some() {
                        [
                            0.0f32,
                            std::f32::consts::FRAC_PI_3,
                            -std::f32::consts::FRAC_PI_3,
                        ]
                    } else {
                        [
                            0.0f32,
                            2.0 * std::f32::consts::PI / 3.0,
                            4.0 * std::f32::consts::PI / 3.0,
                        ]
                    };
                    for offset in branch_offsets {
                        let branch_ang = outward_angle + offset;
                        let m_pos = [
                            c_center_pos[0] + bond_length * branch_ang.cos(),
                            c_center_pos[1] + bond_length * branch_ang.sin(),
                        ];
                        let m_id = mol.add_atom(Element::C, m_pos);
                        new_atom_ids.push(m_id);

                        let b_id = mol.add_bond(c_id, m_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }
                }

                "isopropyl" | "ipr" => {
                    let c_center_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };

                    let c_id = mol.add_atom(Element::C, c_center_pos);
                    new_atom_ids.push(c_id);

                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, c_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }

                    for &offset_ang in &[std::f32::consts::FRAC_PI_3, -std::f32::consts::FRAC_PI_3]
                    {
                        let m_pos = [
                            c_center_pos[0] + bond_length * (outward_angle + offset_ang).cos(),
                            c_center_pos[1] + bond_length * (outward_angle + offset_ang).sin(),
                        ];
                        let m_id = mol.add_atom(Element::C, m_pos);
                        new_atom_ids.push(m_id);

                        let b_id = mol.add_bond(c_id, m_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }
                }

                "acetyl" | "ac" => {
                    // -C(=O)CH3
                    let carbonyl_c_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };

                    let c_id = mol.add_atom(Element::C, carbonyl_c_pos);
                    new_atom_ids.push(c_id);

                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, c_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }

                    // Oxygen double bond at +60 deg
                    let o_pos = [
                        carbonyl_c_pos[0]
                            + bond_length * (outward_angle + std::f32::consts::FRAC_PI_3).cos(),
                        carbonyl_c_pos[1]
                            + bond_length * (outward_angle + std::f32::consts::FRAC_PI_3).sin(),
                    ];
                    let o_id = mol.add_atom(Element::O, o_pos);
                    new_atom_ids.push(o_id);

                    let b_o_id = mol.add_bond(c_id, o_id, BondType::Double);
                    new_bond_ids.push(b_o_id);

                    // Methyl carbon at -60 deg
                    let me_pos = [
                        carbonyl_c_pos[0]
                            + bond_length * (outward_angle - std::f32::consts::FRAC_PI_3).cos(),
                        carbonyl_c_pos[1]
                            + bond_length * (outward_angle - std::f32::consts::FRAC_PI_3).sin(),
                    ];
                    let me_id = mol.add_atom(Element::C, me_pos);
                    new_atom_ids.push(me_id);

                    let b_me_id = mol.add_bond(c_id, me_id, BondType::Single);
                    new_bond_ids.push(b_me_id);
                }

                "nitro" | "no2" => {
                    let n_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };

                    let n_id = mol.add_atom(Element::N, n_pos);
                    if let Some(n_atom) = mol.get_atom_mut(n_id) {
                        n_atom.charge = 1;
                    }
                    new_atom_ids.push(n_id);

                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, n_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }

                    // Oxygen 1 (Double bond)
                    let o1_pos = [
                        n_pos[0]
                            + bond_length * (outward_angle + std::f32::consts::FRAC_PI_3).cos(),
                        n_pos[1]
                            + bond_length * (outward_angle + std::f32::consts::FRAC_PI_3).sin(),
                    ];
                    let o1_id = mol.add_atom(Element::O, o1_pos);
                    new_atom_ids.push(o1_id);

                    let b1_id = mol.add_bond(n_id, o1_id, BondType::Double);
                    new_bond_ids.push(b1_id);

                    // Oxygen 2 (Negative single bond)
                    let o2_pos = [
                        n_pos[0]
                            + bond_length * (outward_angle - std::f32::consts::FRAC_PI_3).cos(),
                        n_pos[1]
                            + bond_length * (outward_angle - std::f32::consts::FRAC_PI_3).sin(),
                    ];
                    let o2_id = mol.add_atom(Element::O, o2_pos);
                    if let Some(o2_atom) = mol.get_atom_mut(o2_id) {
                        o2_atom.charge = -1;
                    }
                    new_atom_ids.push(o2_id);

                    let b2_id = mol.add_bond(n_id, o2_id, BondType::Single);
                    new_bond_ids.push(b2_id);
                }

                "hydroxyl" | "oh" => {
                    let o_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };

                    let o_id = mol.add_atom(Element::O, o_pos);
                    new_atom_ids.push(o_id);

                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, o_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }
                }

                "carboxyl" | "cooh" => {
                    let c_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };

                    let c_id = mol.add_atom(Element::C, c_pos);
                    new_atom_ids.push(c_id);

                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, c_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }

                    // =O
                    let o_pos = [
                        c_pos[0]
                            + bond_length * (outward_angle + std::f32::consts::FRAC_PI_3).cos(),
                        c_pos[1]
                            + bond_length * (outward_angle + std::f32::consts::FRAC_PI_3).sin(),
                    ];
                    let o_id = mol.add_atom(Element::O, o_pos);
                    new_atom_ids.push(o_id);

                    let b1_id = mol.add_bond(c_id, o_id, BondType::Double);
                    new_bond_ids.push(b1_id);

                    // -OH
                    let oh_pos = [
                        c_pos[0]
                            + bond_length * (outward_angle - std::f32::consts::FRAC_PI_3).cos(),
                        c_pos[1]
                            + bond_length * (outward_angle - std::f32::consts::FRAC_PI_3).sin(),
                    ];
                    let oh_id = mol.add_atom(Element::O, oh_pos);
                    new_atom_ids.push(oh_id);

                    let b2_id = mol.add_bond(c_id, oh_id, BondType::Single);
                    new_bond_ids.push(b2_id);
                }

                "amino" | "nh2" => {
                    let n_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };

                    let n_id = mol.add_atom(Element::N, n_pos);
                    new_atom_ids.push(n_id);

                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, n_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }
                }

                "benzyl" | "bn" => {
                    // -CH2-Ph
                    let ch2_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };
                    let ch2_id = mol.add_atom(Element::C, ch2_pos);
                    new_atom_ids.push(ch2_id);

                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, ch2_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }

                    // Phenyl attached to ch2
                    let radius = bond_length / (2.0 * (std::f32::consts::PI / 6.0).sin());
                    let dist = bond_length + radius;
                    let center_x = ch2_pos[0] + dist * outward_angle.cos();
                    let center_y = ch2_pos[1] + dist * outward_angle.sin();

                    let ring_res = apply_ring_tool(
                        mol,
                        RingToolKind::Benzene,
                        RingTarget::BlankSpace([center_x, center_y]),
                        bond_length,
                        Some(outward_angle + std::f32::consts::FRAC_PI_2),
                        Some(1.0),
                    )?;

                    new_atom_ids.extend(ring_res.new_atom_ids.iter().cloned());
                    new_bond_ids.extend(ring_res.new_bond_ids.iter().cloned());

                    let mut closest_ring_atom = None;
                    let mut min_d = f32::MAX;
                    for &rid in &ring_res.new_atom_ids {
                        if let Some(ra) = mol.atoms.iter().find(|a| a.id == rid) {
                            let d = (ra.pos[0] - ch2_pos[0]).hypot(ra.pos[1] - ch2_pos[1]);
                            if d < min_d {
                                min_d = d;
                                closest_ring_atom = Some(rid);
                            }
                        }
                    }
                    if let Some(c_ring_id) = closest_ring_atom {
                        let b_id = mol.add_bond(ch2_id, c_ring_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }
                }

                "boc" => {
                    // -C(=O)OC(CH3)3
                    // 1. Carbonyl C
                    let c_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };
                    let c_id = mol.add_atom(Element::C, c_pos);
                    new_atom_ids.push(c_id);
                    if let Some(att_id) = attach_atom_id {
                        let b = mol.add_bond(att_id, c_id, BondType::Single);
                        new_bond_ids.push(b);
                    }

                    // 2. Carbonyl =O at +60 deg
                    let o_pos = [
                        c_pos[0]
                            + bond_length * (outward_angle + std::f32::consts::FRAC_PI_3).cos(),
                        c_pos[1]
                            + bond_length * (outward_angle + std::f32::consts::FRAC_PI_3).sin(),
                    ];
                    let o_id = mol.add_atom(Element::O, o_pos);
                    new_atom_ids.push(o_id);
                    let b = mol.add_bond(c_id, o_id, BondType::Double);
                    new_bond_ids.push(b);

                    // 3. Ester Oxygen at -60 deg
                    let o_ester_pos = [
                        c_pos[0]
                            + bond_length * (outward_angle - std::f32::consts::FRAC_PI_3).cos(),
                        c_pos[1]
                            + bond_length * (outward_angle - std::f32::consts::FRAC_PI_3).sin(),
                    ];
                    let o_ester_id = mol.add_atom(Element::O, o_ester_pos);
                    new_atom_ids.push(o_ester_id);
                    let b = mol.add_bond(c_id, o_ester_id, BondType::Single);
                    new_bond_ids.push(b);

                    // 4. Tert-butyl attached to ester oxygen
                    let tbu_c_pos = [
                        o_ester_pos[0] + bond_length * outward_angle.cos(),
                        o_ester_pos[1] + bond_length * outward_angle.sin(),
                    ];
                    let tbu_c_id = mol.add_atom(Element::C, tbu_c_pos);
                    new_atom_ids.push(tbu_c_id);
                    let b = mol.add_bond(o_ester_id, tbu_c_id, BondType::Single);
                    new_bond_ids.push(b);
                    for &ang in &[
                        0.0f32,
                        std::f32::consts::FRAC_PI_3,
                        -std::f32::consts::FRAC_PI_3,
                    ] {
                        let me_pos = [
                            tbu_c_pos[0] + bond_length * (outward_angle + ang).cos(),
                            tbu_c_pos[1] + bond_length * (outward_angle + ang).sin(),
                        ];
                        let me_id = mol.add_atom(Element::C, me_pos);
                        new_atom_ids.push(me_id);
                        let b = mol.add_bond(tbu_c_id, me_id, BondType::Single);
                        new_bond_ids.push(b);
                    }
                }

                _ => {
                    // Fallback: stamp as custom superatom abbreviation label so any nickname fragment can be placed
                    let superatom_pos = if attach_atom_id.is_some() {
                        [
                            root_pos[0] + bond_length * outward_angle.cos(),
                            root_pos[1] + bond_length * outward_angle.sin(),
                        ]
                    } else {
                        root_pos
                    };
                    let a_id = mol.add_atom(Element::C, superatom_pos);
                    if let Some(atom) = mol.get_atom_mut(a_id) {
                        atom.custom_label = Some(fragment_id.clone());
                    }
                    new_atom_ids.push(a_id);
                    if let Some(att_id) = attach_atom_id {
                        let b_id = mol.add_bond(att_id, a_id, BondType::Single);
                        new_bond_ids.push(b_id);
                    }
                }
            }

            Ok(ChemToolResult {
                success: true,
                new_atom_ids,
                new_bond_ids,
                modified_atom_ids: vec![],
                modified_bond_ids: vec![],
                new_text_ids: vec![],
                modified_text_ids: vec![],
                message: None,
            })
        }

        ChemToolPayload::StampSuperatom {
            label,
            target_pos,
            attach_atom_id,
        } => {
            let mut new_atom_ids = Vec::new();
            let mut new_bond_ids = Vec::new();

            let root_pos = if let Some(att_id) = attach_atom_id {
                mol.atoms
                    .iter()
                    .find(|a| a.id == att_id)
                    .map(|a| a.pos)
                    .unwrap_or(target_pos)
            } else {
                target_pos
            };

            let mut outward_angle = -std::f32::consts::FRAC_PI_2;
            if let Some(att_id) = attach_atom_id {
                let connected_bonds: Vec<&Bond> = mol
                    .bonds
                    .iter()
                    .filter(|b| b.source == att_id || b.target == att_id)
                    .collect();
                if !connected_bonds.is_empty() {
                    let mut sum_dx = 0.0f32;
                    let mut sum_dy = 0.0f32;
                    for b in &connected_bonds {
                        let other_id = if b.source == att_id {
                            b.target
                        } else {
                            b.source
                        };
                        if let Some(other) = mol.atoms.iter().find(|a| a.id == other_id) {
                            sum_dx += other.pos[0] - root_pos[0];
                            sum_dy += other.pos[1] - root_pos[1];
                        }
                    }
                    outward_angle = (-sum_dy).atan2(-sum_dx);
                }
            }

            let superatom_pos = if attach_atom_id.is_some() {
                [
                    root_pos[0] + bond_length * outward_angle.cos(),
                    root_pos[1] + bond_length * outward_angle.sin(),
                ]
            } else {
                root_pos
            };

            // Create Atom with C pseudo-element and custom_label set to abbreviation
            let a_id = mol.add_atom(Element::C, superatom_pos);
            if let Some(atom) = mol.get_atom_mut(a_id) {
                atom.custom_label = Some(label.clone());
            }
            new_atom_ids.push(a_id);

            if let Some(att_id) = attach_atom_id {
                let b_id = mol.add_bond(att_id, a_id, BondType::Single);
                new_bond_ids.push(b_id);
            }

            Ok(ChemToolResult {
                success: true,
                new_atom_ids,
                new_bond_ids,
                modified_atom_ids: vec![],
                modified_bond_ids: vec![],
                new_text_ids: vec![],
                modified_text_ids: vec![],
                message: None,
            })
        }

        ChemToolPayload::TextOperation { op } => match op {
            TextOperationPayload::InsertText {
                pos,
                text,
                font_family,
                font_size,
                color,
                bold,
                italic,
                alignment,
            } => {
                let next_id = mol.texts.iter().map(|t| t.id).max().unwrap_or(0) + 1;

                let annot = TextAnnotation {
                    id: next_id,
                    pos,
                    text,
                    format: Some("plain".to_string()),
                    font_family,
                    font_size,
                    bold,
                    italic,
                    color,
                    alignment,
                    bounding_box: None,
                    rotation_angle: None,
                    runs: None,
                    line_spacing: None,
                    max_width: None,
                };
                mol.texts.push(annot);

                Ok(ChemToolResult {
                    success: true,
                    new_atom_ids: vec![],
                    new_bond_ids: vec![],
                    modified_atom_ids: vec![],
                    modified_bond_ids: vec![],
                    new_text_ids: vec![next_id],
                    modified_text_ids: vec![],
                    message: None,
                })
            }

            TextOperationPayload::UpdateText {
                id,
                text,
                font_family,
                font_size,
                color,
                bold,
                italic,
                alignment,
            } => {
                let annot = mol
                    .texts
                    .iter_mut()
                    .find(|t| t.id == id)
                    .ok_or_else(|| format!("Text annotation not found: {}", id))?;

                if let Some(t) = text {
                    annot.text = t;
                }
                if font_family.is_some() {
                    annot.font_family = font_family;
                }
                if font_size.is_some() {
                    annot.font_size = font_size;
                }
                if color.is_some() {
                    annot.color = color;
                }
                if bold.is_some() {
                    annot.bold = bold;
                }
                if italic.is_some() {
                    annot.italic = italic;
                }
                if alignment.is_some() {
                    annot.alignment = alignment;
                }

                Ok(ChemToolResult {
                    success: true,
                    new_atom_ids: vec![],
                    new_bond_ids: vec![],
                    modified_atom_ids: vec![],
                    modified_bond_ids: vec![],
                    new_text_ids: vec![],
                    modified_text_ids: vec![id],
                    message: None,
                })
            }

            TextOperationPayload::FormatFormula { text_id, atom_id } => {
                let mut modified_text_ids = Vec::new();
                let mut modified_atom_ids = Vec::new();

                if let Some(tid) = text_id {
                    if let Some(annot) = mol.texts.iter_mut().find(|t| t.id == tid) {
                        annot.runs = Some(parse_formula_runs(
                            &annot.text,
                            &annot.font_family,
                            annot.font_size,
                            &annot.color,
                        ));
                        annot.format = Some("formula".to_string());
                        modified_text_ids.push(tid);
                    }
                }

                if let Some(aid) = atom_id {
                    if let Some(atom) = mol.atoms.iter_mut().find(|a| a.id == aid) {
                        let label = atom
                            .custom_label
                            .clone()
                            .unwrap_or_else(|| atom.element.clone());
                        let color_str = atom.color.map(|c| {
                            format!(
                                "#{:02x}{:02x}{:02x}",
                                (c[0] * 255.0) as u8,
                                (c[1] * 255.0) as u8,
                                (c[2] * 255.0) as u8
                            )
                        });
                        atom.label_runs = Some(parse_formula_runs(&label, &None, None, &color_str));
                        modified_atom_ids.push(aid);
                    }
                }

                Ok(ChemToolResult {
                    success: true,
                    new_atom_ids: vec![],
                    new_bond_ids: vec![],
                    modified_atom_ids,
                    modified_bond_ids: vec![],
                    new_text_ids: vec![],
                    modified_text_ids,
                    message: None,
                })
            }
        },
        ChemToolPayload::AddTable {
            bounds,
            rows,
            cols,
            stroke_width,
        } => {
            let id = mol.add_table(bounds, rows, cols, stroke_width);
            Ok(ChemToolResult {
                success: true,
                new_atom_ids: vec![],
                new_bond_ids: vec![],
                modified_atom_ids: vec![],
                modified_bond_ids: vec![],
                new_text_ids: vec![],
                modified_text_ids: vec![],
                message: Some(format!("Added table id={id}")),
            })
        }
        ChemToolPayload::StampTemplate {
            template_id,
            target_pos,
            angle_rad,
            scale,
        } => {
            let tmpl = crate::structures::get_template(&template_id)
                .ok_or_else(|| format!("Unknown template ID or alias: '{}'", template_id))?;
            let angle = angle_rad.unwrap_or(0.0);
            let s = scale.unwrap_or(1.0);
            let placed =
                crate::structures::stamp_template_to_molecule(mol, tmpl, target_pos, angle, s);
            Ok(ChemToolResult {
                success: true,
                new_atom_ids: placed.new_atom_ids,
                new_bond_ids: placed.new_bond_ids,
                modified_atom_ids: vec![],
                modified_bond_ids: placed.modified_bond_ids,
                new_text_ids: vec![],
                modified_text_ids: vec![],
                message: Some(format!("Stamped template '{}'", tmpl.name)),
            })
        }
        ChemToolPayload::ChainPoints {
            points,
            attach_atom_id,
        } => {
            if points.is_empty() {
                return Err("Chain points cannot be empty".to_string());
            }
            let mut new_atom_ids = Vec::with_capacity(points.len());
            let mut new_bond_ids = Vec::with_capacity(points.len());
            let mut prev_id = None;
            let start_idx = if let Some(att_id) = attach_atom_id
                && mol.get_atom(att_id).is_some()
            {
                prev_id = Some(att_id);
                1usize
            } else {
                0usize
            };

            for pt in points.iter().skip(start_idx) {
                let aid = mol.add_atom(Element::C, *pt);
                new_atom_ids.push(aid);
                if let Some(pid) = prev_id {
                    let bid = mol.add_bond(pid, aid, BondType::Single);
                    new_bond_ids.push(bid);
                }
                prev_id = Some(aid);
            }

            Ok(ChemToolResult {
                success: true,
                new_atom_ids,
                new_bond_ids,
                modified_atom_ids: attach_atom_id.into_iter().collect(),
                modified_bond_ids: vec![],
                new_text_ids: vec![],
                modified_text_ids: vec![],
                message: None,
            })
        }
    }
}

/// Helper function to parse plain text into ACS style chemical formula TextRun segments.
/// Subscripts numbers immediately following letters or closing brackets, and superscripts charge symbols.
/// Delegates to native CDXML formula tokenization engine.
pub fn parse_formula_runs(
    text: &str,
    font_family: &Option<String>,
    font_size: Option<f32>,
    color: &Option<String>,
) -> Vec<TextRun> {
    let mut spans = Vec::new();
    crate::cdxml::tags::tag_span::tokenize_formula_text(
        text,
        font_family.clone(),
        font_size.unwrap_or(10.0),
        false,
        false,
        false,
        None,
        &mut spans,
    );
    spans
        .into_iter()
        .map(|s| TextRun {
            text: s.text,
            font_family: s.font_family,
            font_size,
            bold: if s.is_bold { Some(true) } else { None },
            italic: if s.is_italic { Some(true) } else { None },
            underline: if s.is_underline { Some(true) } else { None },
            subscript: if s.is_subscript { Some(true) } else { None },
            superscript: if s.is_superscript { Some(true) } else { None },
            color: color.clone(),
        })
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::Element;

    #[test]
    fn test_chain_generation_blank_and_attachment() {
        let mut mol = Molecule::new();
        // 1. Generate C6 chain from blank space
        let res = apply_chem_tool(
            &mut mol,
            ChemToolPayload::Chain {
                chain_type: "acyclic".to_string(),
                length: 6,
                start_pos: [100.0, 100.0],
                angle_rad: None,
                attach_atom_id: None,
            },
            42.0,
        )
        .unwrap();

        assert_eq!(res.new_atom_ids.len(), 6);
        assert_eq!(res.new_bond_ids.len(), 5);
        assert_eq!(mol.atoms.len(), 6);
        assert_eq!(mol.bonds.len(), 5);

        // 2. Attach C4 chain onto atom #6
        let last_atom = *res.new_atom_ids.last().unwrap();
        let res2 = apply_chem_tool(
            &mut mol,
            ChemToolPayload::Chain {
                chain_type: "acyclic".to_string(),
                length: 4,
                start_pos: [0.0, 0.0],
                angle_rad: None,
                attach_atom_id: Some(last_atom),
            },
            42.0,
        )
        .unwrap();

        assert_eq!(res2.new_atom_ids.len(), 4);
        assert_eq!(res2.new_bond_ids.len(), 4);
        assert_eq!(mol.atoms.len(), 10);
    }

    #[test]
    fn test_modify_bond_and_apply_symbol() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [0.0, 0.0]);
        let a2 = mol.add_atom(Element::C, [42.0, 0.0]);
        let b1 = mol.add_bond(a1, a2, BondType::Single);

        // Convert to double bond
        let res = apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "double".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(res.modified_bond_ids, vec![b1]);
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::Double);

        // Convert to hash_parallel bond
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "hash_parallel".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::HashParallel);

        // Convert to hashed_wedged bond (Hash)
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "hashed_wedged".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::Hash);
        assert_eq!(mol.get_bond(b1).unwrap().source, a1);
        assert_eq!(mol.get_bond(b1).unwrap().target, a2);

        // Click again on hashed_wedged bond: stereochemical direction flips!
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "hashed_wedged".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::Hash);
        assert_eq!(mol.get_bond(b1).unwrap().source, a2);
        assert_eq!(mol.get_bond(b1).unwrap().target, a1);

        // Direct flip command flips it back
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "flip".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().source, a1);
        assert_eq!(mol.get_bond(b1).unwrap().target, a2);

        // Convert to double_either bond
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "double_either".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::DoubleEither);

        // Convert to aromatic bond
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "aromatic".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::Aromatic);

        // Convert to bold bond
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "bold".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::Bold);

        // Convert to wedged bond (Wedge)
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "wedged".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::Wedge);
        assert_eq!(mol.get_bond(b1).unwrap().source, a1);
        assert_eq!(mol.get_bond(b1).unwrap().target, a2);

        // Click again on wedged bond: stereochemical direction flips!
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "wedge".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::Wedge);
        assert_eq!(mol.get_bond(b1).unwrap().source, a2);
        assert_eq!(mol.get_bond(b1).unwrap().target, a1);

        // Convert to hollow_wedge bond
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "hollow_wedge".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::HollowWedge);
        assert_eq!(mol.get_bond(b1).unwrap().source, a2);
        assert_eq!(mol.get_bond(b1).unwrap().target, a1);

        // Click again on hollow_wedge bond: stereochemical direction flips!
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "hollow_wedge".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::HollowWedge);
        assert_eq!(mol.get_bond(b1).unwrap().source, a1);
        assert_eq!(mol.get_bond(b1).unwrap().target, a2);

        // Convert to wavy bond
        apply_chem_tool(
            &mut mol,
            ChemToolPayload::ModifyBond {
                bond_id: b1,
                new_bond_type: "wavy".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(mol.get_bond(b1).unwrap().bond_type, BondType::Wavy);

        // Apply positive charge
        let res_sym = apply_chem_tool(
            &mut mol,
            ChemToolPayload::ApplySymbol {
                atom_id: a1,
                symbol: "charge_plus".to_string(),
            },
            42.0,
        )
        .unwrap();
        assert_eq!(res_sym.modified_atom_ids, vec![a1]);
        assert_eq!(mol.get_atom(a1).unwrap().charge, 1);
    }

    #[test]
    fn test_stamp_fragment_tertbutyl_and_acetyl() {
        let mut mol = Molecule::new();
        let res_tbu = apply_chem_tool(
            &mut mol,
            ChemToolPayload::StampFragment {
                fragment_id: "tertbutyl".to_string(),
                target_pos: [200.0, 200.0],
                attach_atom_id: None,
            },
            42.0,
        )
        .unwrap();

        // Tert-butyl: 1 center + 3 methyls = 4 carbons, 3 bonds
        assert_eq!(res_tbu.new_atom_ids.len(), 4);
        assert_eq!(res_tbu.new_bond_ids.len(), 3);

        // Acetyl: C(=O)CH3: 3 atoms (2 C, 1 O), 2 bonds (1 double, 1 single)
        let res_ac = apply_chem_tool(
            &mut mol,
            ChemToolPayload::StampFragment {
                fragment_id: "acetyl".to_string(),
                target_pos: [400.0, 200.0],
                attach_atom_id: None,
            },
            42.0,
        )
        .unwrap();
        assert_eq!(res_ac.new_atom_ids.len(), 3);
        assert_eq!(res_ac.new_bond_ids.len(), 2);

        // Test Superatom Stamp (e.g. -Boc abbreviation)
        let res_super = apply_chem_tool(
            &mut mol,
            ChemToolPayload::StampSuperatom {
                label: "Boc".to_string(),
                target_pos: [500.0, 200.0],
                attach_atom_id: None,
            },
            42.0,
        )
        .expect("Failed to stamp superatom");
        assert_eq!(res_super.new_atom_ids.len(), 1);
        let super_atom = mol
            .get_atom(res_super.new_atom_ids[0])
            .expect("Expected superatom to exist");
        assert_eq!(super_atom.custom_label.as_deref(), Some("Boc"));
    }

    #[test]
    fn test_text_operations_insert_update_and_formula_format() {
        let mut mol = Molecule::new();

        // 1. Insert Text
        let res_ins = apply_chem_tool(
            &mut mol,
            ChemToolPayload::TextOperation {
                op: TextOperationPayload::InsertText {
                    pos: [150.0, 150.0],
                    text: "CH3COOH 85%".to_string(),
                    font_family: Some("Helvetica".to_string()),
                    font_size: Some(10.0),
                    color: Some("#0f172a".to_string()),
                    bold: Some(true),
                    italic: None,
                    alignment: Some("left".to_string()),
                },
            },
            42.0,
        )
        .unwrap();

        assert_eq!(res_ins.new_text_ids.len(), 1);
        let text_id = res_ins.new_text_ids[0];
        assert_eq!(mol.texts.len(), 1);
        assert_eq!(mol.texts[0].font_family.as_deref(), Some("Helvetica"));

        // 2. Update Text font size & alignment
        let res_upd = apply_chem_tool(
            &mut mol,
            ChemToolPayload::TextOperation {
                op: TextOperationPayload::UpdateText {
                    id: text_id,
                    text: None,
                    font_family: None,
                    font_size: Some(14.0),
                    color: None,
                    bold: None,
                    italic: None,
                    alignment: Some("center".to_string()),
                },
            },
            42.0,
        )
        .unwrap();

        assert_eq!(res_upd.modified_text_ids, vec![text_id]);
        assert_eq!(mol.texts[0].font_size, Some(14.0));
        assert_eq!(mol.texts[0].alignment.as_deref(), Some("center"));

        // 3. Format Formula runs (CH3COOH should have 3 subscripted)
        let res_fmt = apply_chem_tool(
            &mut mol,
            ChemToolPayload::TextOperation {
                op: TextOperationPayload::FormatFormula {
                    text_id: Some(text_id),
                    atom_id: None,
                },
            },
            42.0,
        )
        .unwrap();

        assert_eq!(res_fmt.modified_text_ids, vec![text_id]);
        let runs = mol.texts[0].runs.as_ref().unwrap();
        assert!(
            runs.iter()
                .any(|r| r.text == "3" && r.subscript == Some(true))
        );

        // 4. Multi-digit chemical formula tokenization (C12H22O11)
        let multi_runs = parse_formula_runs("C12H22O11", &None, None, &None);
        assert_eq!(multi_runs.len(), 6);
        assert_eq!(multi_runs[0].text, "C");
        assert_eq!(multi_runs[1].text, "12");
        assert_eq!(multi_runs[1].subscript, Some(true));
        assert_eq!(multi_runs[2].text, "H");
        assert_eq!(multi_runs[3].text, "22");
        assert_eq!(multi_runs[3].subscript, Some(true));
        assert_eq!(multi_runs[4].text, "O");
        assert_eq!(multi_runs[5].text, "11");
        assert_eq!(multi_runs[5].subscript, Some(true));
    }
}
