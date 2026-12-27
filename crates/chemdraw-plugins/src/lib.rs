//! `chemdraw-plugins` — Unified Native XCDX Scientific & Domain Plugin Algorithms (Layer 3c)
//!
//! Consolidates all scientific and CAD plugin algorithms directly over canonical `XcdxDocument` v3.0:
//! - `spectroscopy`: ¹H / ¹³C NMR shift & multiplicity prediction with atom-level assignment
//! - `stoichiometry`: Reaction arrow partitioning, limiting-reagent stoichiometry, auto-numbering & atom mapping
//! - `biopolymers`: Polypeptide / DNA / RNA builders, HELM 1.0 parser, pI / ε280 sequence analytics
//! - `structure_analysis`: Exact mass, elemental %, valence validation, and Structure-to-Name resolution
//! - `retrosynthesis`: Functional-group disconnection tree & synthon precursor suggestions
//! - `quantum_crystal`: ORCA / Gaussian / XYZ DFT input deck generation & crystallographic unit cell CIF
//! - `markush_naming`: Markush R-group enumeration with R-Logic rule filtering, Name-to-Structure & clipboard preview
//! - `graphics_stamps`: TLC chromatography plate & molecular orbital subgraph builders

pub mod biopolymers;
pub mod graphics_stamps;
pub mod markush_naming;
pub mod quantum_crystal;
pub mod rdkit_engine;
pub mod retrosynthesis;
pub mod spectroscopy;
pub mod stoichiometry;
pub mod structure_analysis;
pub mod structure_ops;

pub use biopolymers::{
    BioSequenceStatsDto, BiopolymerClipboardResolution, analyze_biopolymer_sequence,
    build_biopolymer_from_input, build_nucleic_molecule, build_peptide_molecule,
    parse_helm_notation, resolve_biopolymer_clipboard,
};
pub use graphics_stamps::{TlcSpotInputDto, build_orbital_subgraph, build_tlc_plate_subgraph};
pub use markush_naming::{
    ClipboardPreviewDto, MarkushEnumeratedItemDto, MarkushLibraryDto, RGroupInputDto,
    RLogicRuleDto, ResolvedChemicalDto, enumerate_markush_library, enumerate_markush_with_r_logic,
    preview_clipboard_content, resolve_chemical_identifier, resolve_chemical_name_strict,
};
pub use quantum_crystal::{
    CrystalCellMetricsDto, calculate_crystal_cell, calculate_crystal_cell_on_xcdx,
    generate_dft_deck_on_xcdx, generate_dft_input_deck,
};
pub use rdkit_engine::{
    compute_inchi_and_key, find_embedded_python_path, inchi_to_2d_molblock,
    rdkit_depict_molecule_2d, rdkit_expand_functional_group, rdkit_map_reaction_mcs,
    rdkit_match_substituent_abbreviation, rdkit_toggle_aromatic, try_lookup_iupac_smiles,
};
pub use retrosynthesis::{
    RetroDisconnectDto, RetroPrecursorDto, RetroRouteNodeDto, analyze_retrosynthesis_on_xcdx,
    analyze_retrosynthesis_tree,
};
pub use spectroscopy::{
    NmrPeak, NmrSpectrumResult, predict_1h_nmr, predict_13c_nmr, predict_nmr_on_xcdx,
    predict_nmr_on_xcdx_with_options,
};
pub use stoichiometry::{
    ChemicalComponent, ReactionNumberLabel, StoichiometryReport, analyze_stoichiometry,
    analyze_stoichiometry_on_xcdx, compute_reaction_atom_mapping, compute_reaction_number_labels,
};
pub use structure_analysis::{
    ChemicalPropertyReport, StructureToNameDto, analyze_structure, analyze_structure_on_xcdx,
    structure_to_iupac_or_common_name,
};
pub use structure_ops::{
    BUILTIN_FUNCTIONAL_GROUP_NICKNAMES, Geometry3DMeasurementDto, StructureDiagnosticDto,
    StructureValidationReportDto, contract_labels_on_molecule, expand_labels_on_molecule,
    lookup_functional_group_smiles, measure_3d_geometry_on_xcdx, validate_structure_on_xcdx,
};

use chemdraw_xcdx::{Molecule, XcdxDocument};
use std::collections::HashSet;

/// Extracts a selection-scoped `Molecule` directly from `XcdxDocument` fragments in `O(|F_sel|)`.
/// If `selected_atom_ids` is empty or `None`, merges only the chemical topology fragments (without CDXML roundtrip).
pub fn extract_target_molecule(
    xdoc: &XcdxDocument,
    selected_atom_ids: Option<&[usize]>,
) -> Molecule {
    if let Some(sel) = selected_atom_ids
        && !sel.is_empty()
    {
        let sel_set: HashSet<usize> = sel.iter().copied().collect();
        let mut out = Molecule::new();
        for frag in &xdoc.topology.fragments {
            let matching_atoms: Vec<usize> = frag
                .molecule
                .atoms
                .iter()
                .filter(|a| sel_set.contains(&a.id))
                .map(|a| a.id)
                .collect();
            if matching_atoms.is_empty() {
                continue;
            }
            // If all or part of a fragment is selected, extract the exact induced subgraph
            let matching_bonds: Vec<usize> = frag
                .molecule
                .bonds
                .iter()
                .filter(|b| sel_set.contains(&b.source) && sel_set.contains(&b.target))
                .map(|b| b.id)
                .collect();
            let sub = frag
                .molecule
                .extract_subgraph(&matching_atoms, &matching_bonds);
            out.atoms.extend(sub.atoms);
            out.bonds.extend(sub.bonds);
        }
        return out;
    }

    let mut merged = Molecule::new();
    for frag in &xdoc.topology.fragments {
        merged.atoms.extend(frag.molecule.atoms.iter().cloned());
        merged.bonds.extend(frag.molecule.bonds.iter().cloned());
    }
    merged
}

/// Converts a plain ASCII formula (`C8H9NO2`) into Unicode subscript form (`C₈H₉NO₂`).
pub fn format_subscript_formula(raw: &str) -> String {
    if raw.is_empty() || raw == "—" {
        return "—".to_string();
    }
    raw.chars()
        .map(|c| match c {
            '0' => '₀',
            '1' => '₁',
            '2' => '₂',
            '3' => '₃',
            '4' => '₄',
            '5' => '₅',
            '6' => '₆',
            '7' => '₇',
            '8' => '₈',
            '9' => '₉',
            other => other,
        })
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    use chemdraw_algorithms::smiles_to_molecule;
    use chemdraw_xcdx::{ArrowType, BracketType, GraphicEntity, XcdxGraphicNode};

    #[test]
    fn test_xcdx_selection_scoped_nmr_props_and_structure_to_name() {
        let mut xdoc = XcdxDocument::new_blank();
        let ethanol = smiles_to_molecule("CCO", [100.0, 120.0]).expect("ethanol");
        let aspirin = smiles_to_molecule("CC(=O)Oc1ccccc1C(=O)O", [360.0, 120.0]).expect("aspirin");

        let (_f1, ethanol_atoms, _) = xdoc.insert_isolated_fragment(ethanol);
        let (_f2, aspirin_atoms, _) = xdoc.insert_isolated_fragment(aspirin);

        let eth_props = analyze_structure_on_xcdx(&xdoc, Some(&ethanol_atoms));
        assert_eq!(eth_props.formula, "C2H6O");
        assert!(eth_props.valence_warnings.is_empty());

        let asp_props = analyze_structure_on_xcdx(&xdoc, Some(&aspirin_atoms));
        assert_eq!(asp_props.formula, "C9H8O4");

        let eth_name =
            structure_to_iupac_or_common_name(&xdoc, Some(&ethanol_atoms), &[]).expect("name");
        assert_eq!(eth_name.preferred_name, "Ethanol");

        let asp_name =
            structure_to_iupac_or_common_name(&xdoc, Some(&aspirin_atoms), &[]).expect("name");
        assert_eq!(asp_name.preferred_name, "Aspirin");

        let nmr_1h = predict_nmr_on_xcdx(&xdoc, "1H", Some(&ethanol_atoms));
        assert!(!nmr_1h.peaks.is_empty());
        assert!(nmr_1h.peaks.iter().all(|p| !p.atom_ids.is_empty()));

        let nmr_13c = predict_nmr_on_xcdx(&xdoc, "13C", Some(&aspirin_atoms));
        assert_eq!(nmr_13c.peaks.len(), 9);
    }

    #[test]
    fn test_xcdx_arrow_stoichiometry_autonumber_and_atom_mapping() {
        let mut xdoc = XcdxDocument::new_blank();
        let reactant = smiles_to_molecule("CCO", [80.0, 160.0]).expect("reactant");
        let reagent = smiles_to_molecule("O", [240.0, 110.0]).expect("reagent above arrow");
        let product = smiles_to_molecule("CC=O", [400.0, 160.0]).expect("product");

        xdoc.insert_isolated_fragment(reactant);
        xdoc.insert_isolated_fragment(reagent);
        xdoc.insert_isolated_fragment(product);
        xdoc.graphics.nodes.push(XcdxGraphicNode {
            id: 900,
            z_index: 1,
            bbox: [180.0, 156.0, 300.0, 164.0],
            resolved_stroke_hex: None,
            resolved_fill_hex: None,
            asset_path: None,
            entity: GraphicEntity::Arrow {
                id: 900,
                start: [180.0, 160.0],
                end: [300.0, 160.0],
                arrow_type: ArrowType::Full,
                head_size: 8.0,
                stroke_width: 1.2,
                dashed: false,
                color_idx: None,
                fill_color_idx: None,
                shaft_spacing: None,
                head_width: None,
                head_center_size: None,
                center: None,
                angular_size: None,
            },
        });

        let report = analyze_stoichiometry_on_xcdx(&xdoc, Some(100.0), Some(70.0)).expect("stoich");
        assert_eq!(report.components.len(), 3);
        assert_eq!(report.components[0].role, "reactant");
        assert_eq!(report.components[1].role, "reagent");
        assert_eq!(report.components[2].role, "product");

        let labels = compute_reaction_number_labels(&xdoc);
        assert_eq!(labels.len(), 2);
        assert_eq!(labels[0].label, "1");
        assert_eq!(labels[1].label, "2");

        let atom_map = compute_reaction_atom_mapping(&xdoc);
        assert!(!atom_map.is_empty());
        let _ = BracketType::Square;
    }

    #[test]
    fn test_markush_r_logic_helm_dft_crystal_and_clipboard_svg() {
        let r_groups = vec![
            RGroupInputDto {
                label: "R1".to_string(),
                substituents: vec!["H".to_string(), "Cl".to_string()],
            },
            RGroupInputDto {
                label: "R2".to_string(),
                substituents: vec!["H".to_string(), "F".to_string()],
            },
        ];
        // Rule: R2 allowed only IF R1 is non-H (`IF R1` on row R2) -> excludes `(R1=H, R2=F)`!
        let rules = vec![RLogicRuleDto {
            r_group: "R2".to_string(),
            occurrence: "0, 1".to_string(),
            rest_h: true,
            if_then: "IF R1".to_string(),
        }];
        let lib = enumerate_markush_with_r_logic("c1c([R1])ccc([R2])c1", &r_groups, &rules);
        assert_eq!(lib.items.len(), 3);
        assert!(!lib.items.iter().any(|it| it.labels_summary == "R1=H, R2=F"));
        assert!(lib.sdf_content.contains("$$$$"));

        let helm_mol = parse_helm_notation("PEPTIDE1{A.G.V}$$$$", [100.0, 100.0]).expect("helm");
        assert!(helm_mol.atoms.len() > 10);

        let mut xdoc = XcdxDocument::new_blank();
        xdoc.insert_isolated_fragment(helm_mol);
        let deck = generate_dft_deck_on_xcdx(&xdoc, None, "orca", "B3LYP", "def2-SVP", "SP", 0, 1)
            .expect("dft");
        assert!(deck.contains("TightSCF"));

        let cell = calculate_crystal_cell_on_xcdx(
            &xdoc, None, "P2₁/c", 10.0, 8.0, 12.0, 90.0, 100.0, 90.0, 4,
        );
        assert!(cell.volume_a3 > 900.0);
        assert!(cell.cif_content.contains("_cell_volume"));

        let clip = preview_clipboard_content("c1ccccc1");
        assert!(clip.valid);
        assert_eq!(clip.formula, "C6H6");
        assert!(clip.preview_svg.as_deref().unwrap_or("").contains("<svg"));
    }

    #[test]
    fn test_strict_chemical_name_and_biopolymer_clipboard_resolution() {
        let iupac = resolve_chemical_name_strict("4-chlorobenzoic acid", &[])
            .expect("4-chlorobenzoic acid");
        assert_eq!(iupac.formula, "C7H5ClO2");

        let reagent = resolve_chemical_name_strict("dmap", &[]).expect("DMAP");
        assert_eq!(reagent.formula, "C7H10N2");

        assert!(resolve_chemical_name_strict("meeting at 3pm tomorrow", &[]).is_err());

        // FASTA peptide with header strips header and builds polypeptide directly
        let fasta_res = resolve_biopolymer_clipboard(">sp|P01308|Peptide\nACDEF", [100.0, 100.0])
            .expect("fasta");
        assert!(matches!(
            fasta_res,
            BiopolymerClipboardResolution::Resolved { detected_kind, .. } if detected_kind == "peptide"
        ));

        // Raw A/C/G/T without header triggers Ambiguous resolution for modal disambiguation
        let ambig = resolve_biopolymer_clipboard("ATCGGA", [100.0, 100.0]).expect("ambiguous");
        assert!(matches!(
            ambig,
            BiopolymerClipboardResolution::Ambiguous { clean_sequence, suggested_type }
            if clean_sequence == "ATCGGA" && suggested_type == "dna"
        ));
    }
}
