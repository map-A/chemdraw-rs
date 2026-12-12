//! Pure Stateless `GhostPreview` Engine (`0` Document Mutation)
//!
//! Computes exact placement geometry (`points`, `bonds`, `is_fused`, `is_spiro`, `snap_anchor`)
//! over `&XcdxDocument` using the exact same mathematical kernels as `CommandCenter::dispatch`,
//! ensuring 100% preview-to-commit alignment!

use crate::command::XcdxCommand;
use chemdraw_bridge::chemistry::{preview_chain_points, snap_bond_endpoint};
use chemdraw_bridge::structures::{StructureTarget, compute_structure_preview};
use chemdraw_xcdx::{BondType, Molecule, XcdxDocument};
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GhostPreviewBond {
    pub source_idx: usize,
    pub target_idx: usize,
    pub bond_type: BondType,
}

#[derive(Debug, Clone, Default, Serialize, Deserialize)]
pub struct GhostPreviewDto {
    pub points: Vec<[f32; 2]>,
    pub bonds: Vec<(usize, usize, String, Option<String>)>,
    pub is_fused: bool,
    pub is_spiro: bool,
    pub target_id: Option<usize>,
    pub bond_length: f32,
    pub line_width: f32,
    pub bond_spacing: f32,
    pub anchor_pos: Option<[f32; 2]>,
    pub anchor_bond_ends: Option<[[f32; 2]; 2]>,
    pub snap_anchor: Option<[f32; 2]>,
}

/// Evaluate a pure ghost preview for `cmd` on `doc` without mutating `doc` or pushing Undo history.
pub fn preview_command(doc: &XcdxDocument, cmd: &XcdxCommand) -> Result<GhostPreviewDto, String> {
    let bl = doc.effective_bond_length();
    match cmd {
        XcdxCommand::PlaceStructure {
            tool_id,
            target,
            rotation_rad,
            scale,
        } => {
            let empty_mol = Molecule::new();
            let ref_mol: &Molecule = match target {
                StructureTarget::BlankSpace(_) => &empty_mol,
                StructureTarget::Atom(aid) | StructureTarget::AtomSubstituent(aid) => doc
                    .topology
                    .find_atom_fragment_index(*aid)
                    .map(|idx| &doc.topology.fragments[idx].molecule)
                    .unwrap_or(&empty_mol),
                StructureTarget::Bond(bid) => doc
                    .topology
                    .find_bond_fragment_index(*bid)
                    .map(|idx| &doc.topology.fragments[idx].molecule)
                    .unwrap_or(&empty_mol),
            };
            let prev =
                compute_structure_preview(ref_mol, tool_id, *target, bl, *rotation_rad, *scale)?;
            Ok(GhostPreviewDto {
                points: prev.points,
                bonds: prev.bonds,
                is_fused: prev.is_fused,
                is_spiro: prev.is_spiro,
                target_id: prev.target_id,
                bond_length: prev.bond_length,
                line_width: prev.line_width,
                bond_spacing: prev.bond_spacing,
                anchor_pos: prev.anchor_pos,
                anchor_bond_ends: prev.anchor_bond_ends,
                snap_anchor: None,
            })
        }
        XcdxCommand::AddOrCycleBond {
            start_atom_id,
            start_pos,
            end_atom_id,
            end_pos,
            bond_type,
        } => {
            let p0 = start_atom_id
                .and_then(|aid| {
                    doc.topology
                        .find_atom_fragment_index(aid)
                        .and_then(|fi| doc.topology.fragments[fi].molecule.get_atom(aid))
                        .map(|a| a.pos)
                })
                .unwrap_or(*start_pos);
            let p1 = end_atom_id
                .and_then(|aid| {
                    doc.topology
                        .find_atom_fragment_index(aid)
                        .and_then(|fi| doc.topology.fragments[fi].molecule.get_atom(aid))
                        .map(|a| a.pos)
                })
                .unwrap_or_else(|| snap_bond_endpoint(p0, *end_pos, Some(15.0), Some(1.0), bl));
            Ok(GhostPreviewDto {
                points: vec![p0, p1],
                bonds: vec![(0, 1, format!("{:?}", bond_type).to_lowercase(), None)],
                is_fused: false,
                is_spiro: start_atom_id.is_some(),
                target_id: *start_atom_id,
                bond_length: bl,
                line_width: doc.document.style.bond_stroke_width,
                bond_spacing: doc.document.style.double_bond_spacing,
                anchor_pos: Some(p0),
                anchor_bond_ends: None,
                snap_anchor: Some(p1),
            })
        }
        XcdxCommand::GrowChain {
            chain_type,
            start_pos,
            cursor_pos,
            attach_atom_id,
        } => {
            let p0 = attach_atom_id
                .and_then(|aid| {
                    doc.topology
                        .find_atom_fragment_index(aid)
                        .and_then(|fi| doc.topology.fragments[fi].molecule.get_atom(aid))
                        .map(|a| a.pos)
                })
                .unwrap_or(*start_pos);
            let pts = preview_chain_points(chain_type, p0, *cursor_pos, bl);
            let mut bonds = Vec::with_capacity(pts.len().saturating_sub(1));
            for i in 0..pts.len().saturating_sub(1) {
                bonds.push((i, i + 1, "single".to_string(), None));
            }
            Ok(GhostPreviewDto {
                points: pts,
                bonds,
                is_fused: false,
                is_spiro: attach_atom_id.is_some(),
                target_id: *attach_atom_id,
                bond_length: bl,
                line_width: doc.document.style.bond_stroke_width,
                bond_spacing: doc.document.style.double_bond_spacing,
                anchor_pos: Some(p0),
                anchor_bond_ends: None,
                snap_anchor: None,
            })
        }
        _ => Ok(GhostPreviewDto::default()),
    }
}
