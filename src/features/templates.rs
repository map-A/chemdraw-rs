use crate::chem::molecule::Molecule;
use crate::chem::{BondType, Element};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum FunctionalGroup {
    Phenyl,
    TertButyl,
    Carboxyl,
    Nitro,
    SulfonicAcid,
    Trifluoromethyl,
    Acetyl,
}

impl FunctionalGroup {
    pub fn name(&self) -> &'static str {
        match self {
            Self::Phenyl => "苯基 (Phenyl, -Ph)",
            Self::TertButyl => "叔丁基 (tert-Butyl, -tBu)",
            Self::Carboxyl => "羧基 (Carboxyl, -COOH)",
            Self::Nitro => "硝基 (Nitro, -NO2)",
            Self::SulfonicAcid => "磺酸基 (Sulfonic, -SO3H)",
            Self::Trifluoromethyl => "三氟甲基 (Trifluoromethyl, -CF3)",
            Self::Acetyl => "乙酰基 (Acetyl, -Ac)",
        }
    }

    /// Stamp functional group onto canvas at specific position
    pub fn stamp(&self, mol: &mut Molecule, pos: [f32; 2], bond_length: f32) -> Vec<usize> {
        let mut ids = Vec::new();
        match self {
            Self::Phenyl => {
                ids = mol.add_ring(pos, 6, true, bond_length);
            }
            Self::TertButyl => {
                let c_center = mol.add_atom(Element::C, pos);
                let c1 = mol.add_atom(Element::C, [pos[0], pos[1] - bond_length]);
                let c2 = mol.add_atom(Element::C, [pos[0] - bond_length * 0.866, pos[1] + bond_length * 0.5]);
                let c3 = mol.add_atom(Element::C, [pos[0] + bond_length * 0.866, pos[1] + bond_length * 0.5]);
                mol.add_bond(c_center, c1, BondType::Single);
                mol.add_bond(c_center, c2, BondType::Single);
                mol.add_bond(c_center, c3, BondType::Single);
                ids.extend([c_center, c1, c2, c3]);
            }
            Self::Carboxyl => {
                let c = mol.add_atom(Element::C, pos);
                let o1 = mol.add_atom(Element::O, [pos[0] + bond_length * 0.866, pos[1] - bond_length * 0.5]);
                let o2 = mol.add_atom(Element::O, [pos[0] + bond_length * 0.866, pos[1] + bond_length * 0.5]);
                mol.add_bond(c, o1, BondType::Double);
                mol.add_bond(c, o2, BondType::Single);
                ids.extend([c, o1, o2]);
            }
            Self::Nitro => {
                let n = mol.add_atom(Element::N, pos);
                let o1 = mol.add_atom(Element::O, [pos[0] + bond_length * 0.866, pos[1] - bond_length * 0.5]);
                let o2 = mol.add_atom(Element::O, [pos[0] + bond_length * 0.866, pos[1] + bond_length * 0.5]);
                mol.add_bond(n, o1, BondType::Double);
                mol.add_bond(n, o2, BondType::Single);
                ids.extend([n, o1, o2]);
            }
            Self::SulfonicAcid => {
                let s = mol.add_atom(Element::S, pos);
                let o1 = mol.add_atom(Element::O, [pos[0], pos[1] - bond_length]);
                let o2 = mol.add_atom(Element::O, [pos[0], pos[1] + bond_length]);
                let o3 = mol.add_atom(Element::O, [pos[0] + bond_length, pos[1]]);
                mol.add_bond(s, o1, BondType::Double);
                mol.add_bond(s, o2, BondType::Double);
                mol.add_bond(s, o3, BondType::Single);
                ids.extend([s, o1, o2, o3]);
            }
            Self::Trifluoromethyl => {
                let c = mol.add_atom(Element::C, pos);
                let f1 = mol.add_atom(Element::F, [pos[0], pos[1] - bond_length]);
                let f2 = mol.add_atom(Element::F, [pos[0] - bond_length * 0.866, pos[1] + bond_length * 0.5]);
                let f3 = mol.add_atom(Element::F, [pos[0] + bond_length * 0.866, pos[1] + bond_length * 0.5]);
                mol.add_bond(c, f1, BondType::Single);
                mol.add_bond(c, f2, BondType::Single);
                mol.add_bond(c, f3, BondType::Single);
                ids.extend([c, f1, f2, f3]);
            }
            Self::Acetyl => {
                let c1 = mol.add_atom(Element::C, pos);
                let o = mol.add_atom(Element::O, [pos[0], pos[1] - bond_length]);
                let c2 = mol.add_atom(Element::C, [pos[0] + bond_length * 0.866, pos[1] + bond_length * 0.5]);
                mol.add_bond(c1, o, BondType::Double);
                mol.add_bond(c1, c2, BondType::Single);
                ids.extend([c1, o, c2]);
            }
        }
        ids
    }
}
