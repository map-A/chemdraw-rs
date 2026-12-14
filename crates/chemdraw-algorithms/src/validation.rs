use crate::model::{BondType, Element, Molecule};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ChemicalWarningDetail {
    pub atom_id: Option<usize>,
    pub bond_id: Option<usize>,
    pub severity: String, // "error" | "warning" | "info"
    pub code: String,
    pub message: String,
    pub suggestion: Option<String>,
    pub pos: Option<[f32; 2]>,
}

/// Run chemical structure validation and return prioritized warnings
pub fn validate_structure_detailed(mol: &Molecule) -> Vec<ChemicalWarningDetail> {
    let mut warnings = Vec::new();
    if mol.atoms.is_empty() {
        return warnings;
    }

    let valence_map = mol.compute_valence_map();

    // 1. Check atom valences and electronic states
    for atom in &mol.atoms {
        let sym = atom.element_enum().symbol();
        let val = valence_map.get(&atom.id).copied().unwrap_or(0);
        let std_val = atom.element_enum().standard_valence();

        // 1a. Valence Overflow
        if mol.is_valence_exceeded_cached(atom, val) {
            warnings.push(ChemicalWarningDetail {
                atom_id: Some(atom.id),
                bond_id: None,
                severity: "error".to_string(),
                code: "VALENCE_EXCEEDED".to_string(),
                message: format!(
                    "原子 #{}: 元素 {} 当前占用价键 {}，已超出最大允许化合价 {}",
                    atom.id, sym, val, std_val
                ),
                suggestion: Some("请删除多余化学键，或调整原子形式电荷".to_string()),
                pos: Some(atom.pos),
            });
        }

        // 1b. Halogen multi-bond check
        if matches!(
            atom.element_enum(),
            Element::F | Element::Cl | Element::Br | Element::I
        ) {
            if val > 1 && atom.charge == 0 {
                warnings.push(ChemicalWarningDetail {
                    atom_id: Some(atom.id),
                    bond_id: None,
                    severity: "warning".to_string(),
                    code: "HALOGEN_HYPERVALENT".to_string(),
                    message: format!(
                        "卤素原子 #{}: {} 连接了 {} 个化学键，常规中性卤素通常仅形成单键",
                        atom.id, sym, val
                    ),
                    suggestion: Some("检查是否存在误画连键或多重键".to_string()),
                    pos: Some(atom.pos),
                });
            }
        }

        // 1c. Subvalent carbon radical check (neutral carbon with valence < 4 and degree > 0)
        let degree = mol
            .bonds
            .iter()
            .filter(|b| b.contains_atom(atom.id))
            .count();
        if atom.element_enum() == Element::C && atom.charge == 0 && val < 4 && degree > 0 {
            let _missing_h = 4 - val;
        }

        // 1d. Isolated non-hydrogen heavy atom without bonds
        if degree == 0 && atom.element_enum() != Element::H {
            warnings.push(ChemicalWarningDetail {
                atom_id: Some(atom.id),
                bond_id: None,
                severity: "info".to_string(),
                code: "ISOLATED_ATOM".to_string(),
                message: format!(
                    "游离孤立原子 #{}: {} 未与任何其它原子形成化学键",
                    atom.id, sym
                ),
                suggestion: Some("可连接至相邻碳链，或用作反离子/溶剂分子".to_string()),
                pos: Some(atom.pos),
            });
        }
    }

    // 2. Check bond lengths (unusually short or unusually long bonds in 2D layout)
    for bond in &mol.bonds {
        if let (Some(a1), Some(a2)) = (mol.get_atom(bond.source), mol.get_atom(bond.target)) {
            let dx = a1.pos[0] - a2.pos[0];
            let dy = a1.pos[1] - a2.pos[1];
            let len = (dx * dx + dy * dy).sqrt();

            if len < 14.0 {
                warnings.push(ChemicalWarningDetail {
                    atom_id: Some(bond.source),
                    bond_id: Some(bond.id),
                    severity: "warning".to_string(),
                    code: "BOND_TOO_SHORT".to_string(),
                    message: format!("化学键 #{}: 键长异常过短 ({:.1} px)", bond.id, len),
                    suggestion: Some("按 ⌘K 启动力导向 2D 美化以恢复标准键长 (40 px)".to_string()),
                    pos: Some([(a1.pos[0] + a2.pos[0]) * 0.5, (a1.pos[1] + a2.pos[1]) * 0.5]),
                });
            } else if len > 110.0 {
                warnings.push(ChemicalWarningDetail {
                    atom_id: Some(bond.source),
                    bond_id: Some(bond.id),
                    severity: "warning".to_string(),
                    code: "BOND_TOO_LONG".to_string(),
                    message: format!("化学键 #{}: 键长异常拉伸 ({:.1} px)", bond.id, len),
                    suggestion: Some("按 ⌘K 自动规范化键长至学术出版标准".to_string()),
                    pos: Some([(a1.pos[0] + a2.pos[0]) * 0.5, (a1.pos[1] + a2.pos[1]) * 0.5]),
                });
            }

            // 2b. Adjacent formal charges of identical sign (+/+) or (-/-)
            if a1.charge != 0 && a2.charge != 0 && (a1.charge > 0) == (a2.charge > 0) {
                warnings.push(ChemicalWarningDetail {
                    atom_id: Some(a1.id),
                    bond_id: Some(bond.id),
                    severity: "error".to_string(),
                    code: "ADJACENT_CHARGES".to_string(),
                    message: format!(
                        "相邻电荷排斥警告: 原子 #{} ({}) 与原子 #{} ({}) 均带有相同极性形式电荷",
                        a1.id, a1.charge, a2.id, a2.charge
                    ),
                    suggestion: Some("检查共振论结构式或路易斯八隅体排布".to_string()),
                    pos: Some([(a1.pos[0] + a2.pos[0]) * 0.5, (a1.pos[1] + a2.pos[1]) * 0.5]),
                });
            }
        }
    }

    // 3. Steric clash: check for non-bonded atom pairs placed too close (< 20 px)
    for i in 0..mol.atoms.len() {
        for j in (i + 1)..mol.atoms.len() {
            let a1 = &mol.atoms[i];
            let a2 = &mol.atoms[j];

            let is_bonded = mol.bonds.iter().any(|b| b.connects(a1.id, a2.id));
            if is_bonded {
                continue;
            }

            let dx = a1.pos[0] - a2.pos[0];
            let dy = a1.pos[1] - a2.pos[1];
            let dist = (dx * dx + dy * dy).sqrt();

            if dist < 18.0 {
                warnings.push(ChemicalWarningDetail {
                    atom_id: Some(a1.id),
                    bond_id: None,
                    severity: "error".to_string(),
                    code: "STERIC_CLASH".to_string(),
                    message: format!(
                        "原子重叠/空间位阻冲突: 原子 #{} 与原子 #{} 间距仅 {:.1} px，疑似误画重叠",
                        a1.id, a2.id, dist
                    ),
                    suggestion: Some("拖拽拉开间距，或按 ⌘J 进行两原子熔合拼接".to_string()),
                    pos: Some([(a1.pos[0] + a2.pos[0]) * 0.5, (a1.pos[1] + a2.pos[1]) * 0.5]),
                });
            }
        }
    }

    warnings
}

/// Perform chemical structure integrity verification directly on `Molecule`.
pub fn check_structure_core(mol: &Molecule) -> Vec<String> {
    let mut warnings = Vec::new();
    let n = mol.atoms.len();
    for i in 0..n {
        for j in (i + 1)..n {
            let p1 = mol.atoms[i].pos;
            let p2 = mol.atoms[j].pos;
            let dist_sq = (p1[0] - p2[0]).powi(2) + (p1[1] - p2[1]).powi(2);
            if dist_sq < 0.01 {
                warnings.push(format!(
                    "Atom #{} and #{} are overlapping at ({:.1}, {:.1})",
                    mol.atoms[i].id, mol.atoms[j].id, p1[0], p1[1]
                ));
            }
        }
    }

    let mut atom_bonds = HashMap::new();
    for bond in &mol.bonds {
        let order = match bond.bond_type {
            BondType::Triple | BondType::Quadruple => 3,
            BondType::Double
            | BondType::DoubleEither
            | BondType::BoldDouble
            | BondType::DashedDouble
            | BondType::DoubleDashed
            | BondType::DoubleOrAromatic
            | BondType::Aromatic => 2,
            _ => 1,
        };
        *atom_bonds.entry(bond.source).or_insert(0) += order;
        *atom_bonds.entry(bond.target).or_insert(0) += order;
    }

    for atom in &mol.atoms {
        let total_order = *atom_bonds.get(&atom.id).unwrap_or(&0);
        let max_valence = match atom.element_enum().symbol() {
            "H" => 1,
            "C" => 4,
            "N" => 4,
            "O" => 2,
            "F" | "Cl" | "Br" | "I" => 1,
            _ => 8,
        };
        if total_order > max_valence {
            warnings.push(format!(
                "Atom #{}: {} exceeds standard valence (bond order sum {} > max {})",
                atom.id,
                atom.element_enum().symbol(),
                total_order,
                max_valence
            ));
        }
    }

    warnings
}

/// Run structure check algorithm directly on `Molecule`.
pub fn check_structure_native(mol: &Molecule) -> Vec<String> {
    check_structure_core(mol)
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::model::BondType;

    #[test]
    fn test_hypervalent_carbon_warning() {
        let mut mol = Molecule::new();
        let c = mol.add_atom(Element::C, [100.0, 100.0]);
        for i in 0..5 {
            let h = mol.add_atom(Element::H, [100.0 + 30.0 * (i as f32), 100.0 + 30.0]);
            mol.add_bond(c, h, BondType::Single);
        }

        let warnings = validate_structure_detailed(&mol);
        assert!(warnings.iter().any(|w| w.code == "VALENCE_EXCEEDED"));
    }

    #[test]
    fn test_steric_clash_warning() {
        let mut mol = Molecule::new();
        mol.add_atom(Element::C, [100.0, 100.0]);
        mol.add_atom(Element::O, [105.0, 102.0]);

        let warnings = validate_structure_detailed(&mol);
        assert!(warnings.iter().any(|w| w.code == "STERIC_CLASH"));
    }
}
