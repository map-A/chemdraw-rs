use chemdraw_core::molecule::Molecule;
use chemdraw_core::{BondType, Element};

#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum FunctionalGroup {
    Phenyl,
    TertButyl,
    Carboxyl,
    Nitro,
    SulfonicAcid,
    Trifluoromethyl,
    Acetyl,
    // Rings
    Cyclopropane,
    Cyclobutane,
    Cyclopentane,
    Cyclopentadiene,
    Cyclohexane,
    Chair,
    Cycloheptane,
    Cyclooctane,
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
            Self::Cyclopropane => "环丙烷 (Cyclopropane 3-Ring)",
            Self::Cyclobutane => "环丁烷 (Cyclobutane 4-Ring)",
            Self::Cyclopentane => "环戊烷 (Cyclopentane 5-Ring)",
            Self::Cyclopentadiene => "环戊二烯 (Cyclopentadiene)",
            Self::Cyclohexane => "环己烷 (Cyclohexane 6-Ring)",
            Self::Chair => "椅式环己烷 (Chair Conformation)",
            Self::Cycloheptane => "环庚烷 (Cycloheptane 7-Ring)",
            Self::Cyclooctane => "环辛烷 (Cyclooctane 8-Ring)",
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
            Self::Cyclopropane => {
                ids = mol.add_ring(pos, 3, false, bond_length * 0.7);
            }
            Self::Cyclobutane => {
                ids = mol.add_ring(pos, 4, false, bond_length * 0.8);
            }
            Self::Cyclopentane => {
                ids = mol.add_ring(pos, 5, false, bond_length * 0.95);
            }
            Self::Cyclopentadiene => {
                ids = mol.add_ring(pos, 5, false, bond_length * 0.95);
                if ids.len() == 5 {
                    if let Some(b) = mol.find_bond_between(ids[0], ids[1]).map(|b| b.id) {
                        if let Some(bond) = mol.get_bond_mut(b) { bond.bond_type = BondType::Double; }
                    }
                    if let Some(b) = mol.find_bond_between(ids[2], ids[3]).map(|b| b.id) {
                        if let Some(bond) = mol.get_bond_mut(b) { bond.bond_type = BondType::Double; }
                    }
                }
            }
            Self::Cyclohexane => {
                ids = mol.add_ring(pos, 6, false, bond_length);
            }
            Self::Chair => {
                // Chair cyclohexane conformation geometry
                let dx = bond_length * 0.866;
                let dy = bond_length * 0.5;
                let a0 = mol.add_atom(Element::C, [pos[0] - dx, pos[1] - dy * 0.5]);
                let a1 = mol.add_atom(Element::C, [pos[0] - dx * 0.4, pos[1] - dy * 1.5]);
                let a2 = mol.add_atom(Element::C, [pos[0] + dx * 0.6, pos[1] - dy * 1.2]);
                let a3 = mol.add_atom(Element::C, [pos[0] + dx, pos[1] + dy * 0.5]);
                let a4 = mol.add_atom(Element::C, [pos[0] + dx * 0.4, pos[1] + dy * 1.5]);
                let a5 = mol.add_atom(Element::C, [pos[0] - dx * 0.6, pos[1] + dy * 1.2]);
                mol.add_bond(a0, a1, BondType::Single);
                mol.add_bond(a1, a2, BondType::Single);
                mol.add_bond(a2, a3, BondType::Single);
                mol.add_bond(a3, a4, BondType::Single);
                mol.add_bond(a4, a5, BondType::Single);
                mol.add_bond(a5, a0, BondType::Single);
                ids.extend([a0, a1, a2, a3, a4, a5]);
            }
            Self::Cycloheptane => {
                ids = mol.add_ring(pos, 7, false, bond_length * 1.1);
            }
            Self::Cyclooctane => {
                ids = mol.add_ring(pos, 8, false, bond_length * 1.2);
            }
        }
        ids
    }
}
