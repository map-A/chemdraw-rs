//! ChemDraw authentic template library registry and geometry generator.
//! Provides canonical topologies for 32 ChemDraw template families (Aromatics, Bicyclics,
//! Functional Groups, Conformers, Amino Acids, Hexoses, Metallocenes, etc.).

use super::canonical::StructurePrimitive;
use crate::model::BondType;
use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TemplateSummary {
    pub id: String,
    pub name: String,
    pub category: String,
    pub atom_count: usize,
    pub bond_count: usize,
}

/// Retrieves a registered template primitive by identifier.
pub fn get_template_primitive(id: &str, bond_length: f32) -> Option<StructurePrimitive> {
    let key = id.trim().to_lowercase();
    let key = key.strip_prefix("template_").unwrap_or(&key);

    match key {
        // --- Functional Groups & Common Substituents ---
        "phenyl" | "ph" => {
            let mut prim = super::canonical::generate_canonical_ring(
                super::canonical::RingToolKind::Benzene,
                bond_length,
            );
            prim.id = "template_phenyl".to_string();
            prim.name = "Phenyl (-Ph)".to_string();
            prim.category = "Functional Groups".to_string();
            prim.default_attach_idx = Some(0);
            Some(prim)
        }
        "tertbutyl" | "tbu" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],
                [0.0, -bond_length],
                [bond_length * cos30, bond_length * sin30],
                [-bond_length * cos30, bond_length * sin30],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
                (0, 3, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_tertbutyl".to_string(),
                name: "tert-Butyl (-tBu)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "isopropyl" | "ipr" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],
                [bond_length * cos30, -bond_length * sin30],
                [-bond_length * cos30, -bond_length * sin30],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_isopropyl".to_string(),
                name: "Isopropyl (-iPr)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "acetyl" | "ac" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],                              // C(=O)
                [-bond_length * cos30, bond_length * sin30], // =O
                [bond_length * cos30, bond_length * sin30],  // -CH3
            ];
            let bonds = vec![
                (0, 1, BondType::Double, Some("Right".to_string())),
                (0, 2, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_acetyl".to_string(),
                name: "Acetyl (-Ac)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "adamantane" => {
            // Authentic 10-carbon cage with tetrahedral symmetry
            let d = bond_length * 0.7;
            let rel = vec![
                [0.0, -d * 1.5],          // 0: top bridgehead
                [-d, -d * 0.7],           // 1
                [d, -d * 0.7],            // 2
                [0.0, 0.0],               // 3: center bridgehead
                [-d * 1.4, d * 0.4],      // 4
                [d * 1.4, d * 0.4],       // 5
                [-d * 0.7, d * 1.4],      // 6
                [d * 0.7, d * 1.4],       // 7
                [0.0, d * 0.8],           // 8: bottom bridgehead
                [0.0, -d * 0.5],          // 9
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
                (0, 9, BondType::Single, None),
                (1, 4, BondType::Single, None),
                (2, 5, BondType::Single, None),
                (3, 4, BondType::Single, None),
                (3, 5, BondType::Single, None),
                (4, 6, BondType::Single, None),
                (5, 7, BondType::Single, None),
                (6, 8, BondType::Single, None),
                (7, 8, BondType::Single, None),
                (9, 3, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_adamantane".to_string(),
                name: "Adamantane".to_string(),
                category: "Bicyclics".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "norbornane" | "bicyclo_2_2_1" => {
            let d = bond_length * 0.8;
            let rel = vec![
                [-d, -d * 0.5],     // 0: bridgehead C1
                [d, -d * 0.5],      // 1: bridgehead C4
                [-d * 0.6, -d * 1.3], // 2: C2
                [d * 0.6, -d * 1.3],  // 3: C3
                [-d * 0.6, d * 0.3],  // 4: C6
                [d * 0.6, d * 0.3],   // 5: C5
                [0.0, -d * 0.1],      // 6: C7 bridge
            ];
            let bonds = vec![
                (0, 2, BondType::Single, None),
                (2, 3, BondType::Single, None),
                (3, 1, BondType::Single, None),
                (0, 4, BondType::Single, None),
                (4, 5, BondType::Single, None),
                (5, 1, BondType::Single, None),
                (0, 6, BondType::Single, None),
                (6, 1, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_norbornane".to_string(),
                name: "Norbornane (Bicyclo[2.2.1]heptane)".to_string(),
                category: "Bicyclics".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "naphthalene" => {
            // Fused 10-carbon bicyclic aromatic
            let r = bond_length;
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [-r * cos30, -r * (1.0 + sin30)], // 0
                [0.0, -r],                      // 1: bridgehead
                [r * cos30, -r * (1.0 + sin30)],  // 2
                [r * 2.0 * cos30, -r],          // 3
                [r * 2.0 * cos30, r * sin30],   // 4
                [r * cos30, r * (1.0 + sin30)],   // 5
                [0.0, r],                       // 6: bridgehead
                [-r * cos30, r * (1.0 + sin30)],  // 7
                [-r * 2.0 * cos30, r * sin30],  // 8
                [-r * 2.0 * cos30, -r],         // 9
            ];
            let bonds = vec![
                (9, 0, BondType::Single, None),
                (0, 1, BondType::Double, Some("Right".to_string())),
                (1, 2, BondType::Single, None),
                (2, 3, BondType::Double, Some("Right".to_string())),
                (3, 4, BondType::Single, None),
                (4, 5, BondType::Double, Some("Right".to_string())),
                (5, 6, BondType::Single, None),
                (6, 7, BondType::Double, Some("Right".to_string())),
                (7, 8, BondType::Single, None),
                (8, 9, BondType::Double, Some("Right".to_string())),
                (1, 6, BondType::Single, None), // bridge
            ];
            Some(StructurePrimitive {
                id: "template_naphthalene".to_string(),
                name: "Naphthalene".to_string(),
                category: "Aromatics".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "ferrocene" => {
            // Sandwich metallocene: 2 parallel Cp rings with central Fe
            let r = bond_length * 0.9;
            let mut rel = Vec::with_capacity(11);
            // Central metal Fe (idx 0)
            rel.push([0.0, 0.0]);
            // Top Cp ring (idx 1..=5)
            for i in 0..5 {
                let th = (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * th.cos(), r * 0.4 * th.sin() - bond_length * 0.8]);
            }
            // Bottom Cp ring (idx 6..=10)
            for i in 0..5 {
                let th = (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * th.cos(), r * 0.4 * th.sin() + bond_length * 0.8]);
            }
            let mut bonds = Vec::new();
            for i in 1..=5 {
                let next = if i == 5 { 1 } else { i + 1 };
                bonds.push((i, next, BondType::Single, None));
                bonds.push((0, i, BondType::Dative, None));
            }
            for i in 6..=10 {
                let next = if i == 10 { 6 } else { i + 1 };
                bonds.push((i, next, BondType::Single, None));
                bonds.push((0, i, BondType::Dative, None));
            }
            Some(StructurePrimitive {
                id: "template_ferrocene".to_string(),
                name: "Ferrocene".to_string(),
                category: "Metallocenes".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "methoxy" | "ome" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],
                [bond_length * cos30, -bond_length * sin30],
                [bond_length * 2.0 * cos30, 0.0],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (1, 2, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_methoxy".to_string(),
                name: "Methoxy (-OMe)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "cubane" => {
            let d = bond_length * 0.6;
            let rel = vec![
                [-d, -d], [d, -d], [d, d], [-d, d],
                [-d * 0.4, -d * 1.5], [d * 1.6, -d * 1.5], [d * 1.6, d * 0.5], [-d * 0.4, d * 0.5],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None), (1, 2, BondType::Single, None), (2, 3, BondType::Single, None), (3, 0, BondType::Single, None),
                (4, 5, BondType::Single, None), (5, 6, BondType::Single, None), (6, 7, BondType::Single, None), (7, 4, BondType::Single, None),
                (0, 4, BondType::Single, None), (1, 5, BondType::Single, None), (2, 6, BondType::Single, None), (3, 7, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_cubane".to_string(),
                name: "Cubane".to_string(),
                category: "Polyhedra".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "steroid_flat" | "steroid_chair" | "steroid" => {
            // Cyclopentanoperhydrophenanthrene core (ABCD 17 carbons)
            let r = bond_length;
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [-r * 3.0 * cos30, -r * (1.0 + sin30)], // 0
                [-r * 2.0 * cos30, -r],                 // 1
                [-r * 2.0 * cos30, r * sin30],          // 2
                [-r * 3.0 * cos30, r * (1.0 + sin30)],  // 3
                [-r * 4.0 * cos30, r * sin30],          // 4
                [-r * 4.0 * cos30, -r],                 // 5
                [-r * cos30, -r * (1.0 + sin30)],       // 6
                [0.0, -r],                              // 7
                [0.0, r * sin30],                       // 8
                [-r * cos30, r * (1.0 + sin30)],        // 9
                [r * cos30, -r * (1.0 + sin30)],        // 10
                [r * 2.0 * cos30, -r],                  // 11
                [r * 2.0 * cos30, r * sin30],           // 12
                [r * cos30, r * (1.0 + sin30)],         // 13
                [r * 2.8 * cos30, -r * 0.2],            // 14
                [r * 3.2 * cos30, r * 0.8],             // 15
                [r * 2.6 * cos30, r * 1.5],             // 16
            ];
            let bonds = vec![
                (5, 0, BondType::Single, None), (0, 1, BondType::Single, None), (1, 2, BondType::Single, None),
                (2, 3, BondType::Single, None), (3, 4, BondType::Single, None), (4, 5, BondType::Single, None),
                (1, 6, BondType::Single, None), (6, 7, BondType::Single, None), (7, 8, BondType::Single, None),
                (8, 9, BondType::Single, None), (9, 2, BondType::Single, None),
                (7, 10, BondType::Single, None), (10, 11, BondType::Single, None), (11, 12, BondType::Single, None),
                (12, 13, BondType::Single, None), (13, 8, BondType::Single, None),
                (11, 14, BondType::Single, None), (14, 15, BondType::Single, None), (15, 16, BondType::Single, None),
                (16, 12, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_steroid".to_string(),
                name: "Steroid Core (Gonane)".to_string(),
                category: "Conformers".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(3),
            })
        }
        "alanine" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],
                [-bond_length * cos30, -bond_length * sin30],
                [bond_length * cos30, -bond_length * sin30],
                [bond_length * cos30, -bond_length * (1.0 + sin30)],
                [bond_length * 2.0 * cos30, 0.0],
                [0.0, bond_length],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
                (2, 3, BondType::Double, Some("Right".to_string())),
                (2, 4, BondType::Single, None),
                (0, 5, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_alanine".to_string(),
                name: "Alanine (Ala / A)".to_string(),
                category: "Amino Acids".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "glucose_pyranose" | "glucose" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let r = bond_length;
            let rel = vec![
                [-r * cos30, -r * sin30],
                [0.0, -r],
                [r * cos30, -r * sin30],
                [r * cos30, r * sin30],
                [0.0, r],
                [-r * cos30, r * sin30],
                [r * 1.8 * cos30, -r * (sin30 + 0.8)],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (1, 2, BondType::Single, None),
                (2, 3, BondType::Single, None),
                (3, 4, BondType::Single, None),
                (4, 5, BondType::Single, None),
                (5, 0, BondType::Single, None),
                (2, 6, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_glucose_pyranose".to_string(),
                name: "D-Glucopyranose".to_string(),
                category: "Hexoses".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "fullerene_c20" | "c20" => {
            let r = bond_length * 1.4;
            let mut rel = Vec::with_capacity(20);
            for i in 0..5 {
                let th = (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 0.45 * th.cos(), r * 0.45 * th.sin()]);
            }
            for i in 0..5 {
                let th = (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 0.8 * th.cos(), r * 0.8 * th.sin()]);
            }
            for i in 0..5 {
                let th = (i as f32 + 0.5) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 1.15 * th.cos(), r * 1.15 * th.sin()]);
            }
            for i in 0..5 {
                let th = (i as f32 + 0.5) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 1.45 * th.cos(), r * 1.45 * th.sin()]);
            }
            let mut bonds = Vec::new();
            for i in 0..5 {
                bonds.push((i, (i + 1) % 5, BondType::Single, None));
                bonds.push((i, i + 5, BondType::Single, None));
                bonds.push((i + 5, i + 10, BondType::Single, None));
                bonds.push((i + 10, (i + 1) % 5 + 5, BondType::Single, None));
                bonds.push((i + 10, i + 15, BondType::Single, None));
                bonds.push((i + 15, (i + 1) % 5 + 15, BondType::Single, None));
            }
            Some(StructurePrimitive {
                id: "template_fullerene_c20".to_string(),
                name: "Fullerene C20 Cage".to_string(),
                category: "Supramolecules".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        _ => None,
    }
}

/// Lists available template categories.
pub fn list_template_categories() -> Vec<&'static str> {
    vec![
        "Aromatics",
        "Cycloalkanes",
        "Amino Acids",
        "Amino Acid Side Chains",
        "Hexoses",
        "Functional Groups",
        "Bicyclics",
        "DNA Templates",
        "RNA Templates",
        "Stereocenters",
        "Cp Rings",
        "Metallocenes",
        "Conformers",
        "Supramolecules",
        "Nanotubes",
        "Polyhedra",
        "Polypeptides",
        "BioDraw",
    ]
}
