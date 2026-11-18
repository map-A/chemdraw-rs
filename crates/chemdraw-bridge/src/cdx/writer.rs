//! ChemDraw Binary (CDX) Format Reader & Writer
//!
//! Implements ChemDraw's binary TLV protocol (`VjCD0100`) for seamless interoperability
//! with native `.cdx` files produced by ChemDraw 16~23.

use crate::model::{BondType, Element, Molecule};
use std::collections::HashMap;

pub const CDX_MAGIC: &[u8; 8] = b"VjCD0100";

// CDX Object Tags (High bit 0x8000 set)
pub const CDX_OBJ_DOCUMENT: u16 = 0x8000;
pub const CDX_OBJ_PAGE: u16 = 0x8001;
pub const CDX_OBJ_FRAGMENT: u16 = 0x8003;
pub const CDX_OBJ_NODE: u16 = 0x8004;
pub const CDX_OBJ_BOND: u16 = 0x8005;
pub const CDX_TAG_END_OBJECT: u16 = 0x0000;

// CDX Property Tags (High bit not set)
pub const CDX_PROP_2D_POSITION: u16 = 0x0200;
pub const CDX_PROP_NODE_ELEMENT: u16 = 0x0400;
pub const CDX_PROP_NODE_CHARGE: u16 = 0x0401;
pub const CDX_PROP_NODE_NUM_HYDROGENS: u16 = 0x0402;
pub const CDX_PROP_BOND_ORDER: u16 = 0x0600;
pub const CDX_PROP_BOND_DISPLAY: u16 = 0x0601;
pub const CDX_PROP_BOND_BEGIN: u16 = 0x0604;
pub const CDX_PROP_BOND_END: u16 = 0x0605;

/// Check if buffer starts with official ChemDraw binary magic header
pub fn is_cdx_binary(bytes: &[u8]) -> bool {
    bytes.len() >= 8 && &bytes[0..8] == CDX_MAGIC
}

/// Serialize a `Molecule` into official ChemDraw binary CDX format
pub fn molecule_to_cdx(mol: &Molecule) -> Vec<u8> {
    let mut out = Vec::with_capacity(1024 + mol.atoms.len() * 32 + mol.bonds.len() * 32);

    // 1. Magic Header (8 bytes)
    out.extend_from_slice(CDX_MAGIC);

    // 2. Reserved header (16 zero bytes / file flags)
    out.extend_from_slice(&[0u8; 16]);

    // 3. Document Object
    write_obj_start(&mut out, CDX_OBJ_DOCUMENT, 1);

    // 4. Page Object
    write_obj_start(&mut out, CDX_OBJ_PAGE, 2);

    // 5. Fragment Object
    write_obj_start(&mut out, CDX_OBJ_FRAGMENT, 3);

    // 6. Nodes (Atoms)
    for atom in &mol.atoms {
        let node_id = atom.id as u32;
        write_obj_start(&mut out, CDX_OBJ_NODE, node_id);

        // 2D Position: (y: i32, x: i32) in 16.16 fixed point (pt * 65536)
        let fx = (atom.pos[0] * 65536.0) as i32;
        let fy = (atom.pos[1] * 65536.0) as i32;
        let mut pos_bytes = [0u8; 8];
        pos_bytes[0..4].copy_from_slice(&fy.to_le_bytes());
        pos_bytes[4..8].copy_from_slice(&fx.to_le_bytes());
        write_property(&mut out, CDX_PROP_2D_POSITION, &pos_bytes);

        // Element: u16 atomic number
        let elem_num = atom.element_enum().atomic_number() as u16;
        write_property(&mut out, CDX_PROP_NODE_ELEMENT, &elem_num.to_le_bytes());

        // Charge (if non-zero)
        if atom.charge != 0 {
            write_property(&mut out, CDX_PROP_NODE_CHARGE, &[atom.charge as u8]);
        }

        // Explicit Hydrogens
        if let Some(h) = atom.explicit_hydrogens {
            let h_val = h as u16;
            write_property(&mut out, CDX_PROP_NODE_NUM_HYDROGENS, &h_val.to_le_bytes());
        }

        write_obj_end(&mut out);
    }

    // 7. Bonds
    for bond in &mol.bonds {
        let bond_id = bond.id as u32;
        write_obj_start(&mut out, CDX_OBJ_BOND, bond_id);

        // Begin & End node IDs (u32)
        let src_id = bond.source as u32;
        let tgt_id = bond.target as u32;
        write_property(&mut out, CDX_PROP_BOND_BEGIN, &src_id.to_le_bytes());
        write_property(&mut out, CDX_PROP_BOND_END, &tgt_id.to_le_bytes());

        // Order & Display
        let (order, display): (u16, u16) = match bond.bond_type {
            BondType::Single | BondType::Bold | BondType::Wavy | BondType::Dative => (1, 0),
            BondType::Double | BondType::DoubleEither => (2, 0),
            BondType::Triple => (3, 0),
            BondType::Quadruple => (4, 0),
            BondType::Wedge | BondType::HollowWedge => (1, 3),
            BondType::Hash | BondType::HashParallel | BondType::HashedLine => (1, 4),
            BondType::Aromatic => (4, 1),
        };
        write_property(&mut out, CDX_PROP_BOND_ORDER, &order.to_le_bytes());
        if display != 0 {
            write_property(&mut out, CDX_PROP_BOND_DISPLAY, &display.to_le_bytes());
        }

        write_obj_end(&mut out);
    }

    // Close Fragment, Page, Document
    write_obj_end(&mut out); // Fragment
    write_obj_end(&mut out); // Page
    write_obj_end(&mut out); // Document

    out
}

#[inline(always)]
fn write_obj_start(buf: &mut Vec<u8>, tag: u16, id: u32) {
    buf.extend_from_slice(&tag.to_le_bytes());
    buf.extend_from_slice(&id.to_le_bytes());
}

#[inline(always)]
fn write_property(buf: &mut Vec<u8>, tag: u16, val: &[u8]) {
    buf.extend_from_slice(&tag.to_le_bytes());
    let len = val.len() as u16;
    buf.extend_from_slice(&len.to_le_bytes());
    buf.extend_from_slice(val);
}

#[inline(always)]
fn write_obj_end(buf: &mut Vec<u8>) {
    buf.extend_from_slice(&CDX_TAG_END_OBJECT.to_le_bytes());
}

/// Parse ChemDraw binary CDX bytes into a `Molecule`
pub fn cdx_to_molecule(bytes: &[u8]) -> Result<Molecule, String> {
    if !is_cdx_binary(bytes) {
        return Err("Not a valid ChemDraw CDX binary file (Missing VjCD0100 magic)".to_string());
    }

    let mut mol = Molecule::new();
    let mut id_map: HashMap<u32, usize> = HashMap::new();

    let mut cursor = 24; // skip 8-byte magic + 16-byte header
    let len = bytes.len();

    // Structs to hold pending nodes and bonds
    struct ParsedNode {
        id: u32,
        element: Element,
        pos: [f32; 2],
        charge: i8,
        explicit_h: Option<u8>,
    }

    struct ParsedBond {
        begin: u32,
        end: u32,
        order: u16,
        display: u16,
    }

    let mut nodes: Vec<ParsedNode> = Vec::new();
    let mut bonds: Vec<ParsedBond> = Vec::new();

    while cursor + 2 <= len {
        let tag = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]);
        cursor += 2;

        if tag == CDX_TAG_END_OBJECT {
            continue;
        }

        if tag >= 0x8000 {
            // Object start: next 4 bytes are object ID
            if cursor + 4 > len {
                break;
            }
            let obj_id = u32::from_le_bytes([
                bytes[cursor],
                bytes[cursor + 1],
                bytes[cursor + 2],
                bytes[cursor + 3],
            ]);
            cursor += 4;

            match tag {
                CDX_OBJ_NODE => {
                    let mut node = ParsedNode {
                        id: obj_id,
                        element: Element::C,
                        pos: [0.0, 0.0],
                        charge: 0,
                        explicit_h: None,
                    };

                    // Read properties until END_OBJECT (0x0000)
                    while cursor + 2 <= len {
                        let prop_tag = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]);
                        cursor += 2;
                        if prop_tag == CDX_TAG_END_OBJECT {
                            break;
                        }
                        if prop_tag >= 0x8000 {
                            cursor -= 2;
                            break;
                        }
                        if cursor + 2 > len {
                            break;
                        }
                        let prop_len = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]) as usize;
                        cursor += 2;
                        if cursor + prop_len > len {
                            break;
                        }
                        let val = &bytes[cursor..cursor + prop_len];
                        cursor += prop_len;

                        match prop_tag {
                            CDX_PROP_2D_POSITION if val.len() >= 8 => {
                                let fy = i32::from_le_bytes([val[0], val[1], val[2], val[3]]);
                                let fx = i32::from_le_bytes([val[4], val[5], val[6], val[7]]);
                                node.pos = [fx as f32 / 65536.0, fy as f32 / 65536.0];
                            }
                            CDX_PROP_NODE_ELEMENT if val.len() >= 2 => {
                                let elem_num = u16::from_le_bytes([val[0], val[1]]) as u8;
                                node.element = Element::from_atomic_number(elem_num).unwrap_or(Element::C);
                            }
                            CDX_PROP_NODE_CHARGE if !val.is_empty() => {
                                node.charge = val[0] as i8;
                            }
                            CDX_PROP_NODE_NUM_HYDROGENS if val.len() >= 2 => {
                                node.explicit_h = Some(val[0]);
                            }
                            _ => {}
                        }
                    }
                    nodes.push(node);
                }
                CDX_OBJ_BOND => {
                    let mut bond = ParsedBond {
                        begin: 0,
                        end: 0,
                        order: 1,
                        display: 0,
                    };

                    while cursor + 2 <= len {
                        let prop_tag = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]);
                        cursor += 2;
                        if prop_tag == CDX_TAG_END_OBJECT {
                            break;
                        }
                        if prop_tag >= 0x8000 {
                            cursor -= 2;
                            break;
                        }
                        if cursor + 2 > len {
                            break;
                        }
                        let prop_len = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]) as usize;
                        cursor += 2;
                        if cursor + prop_len > len {
                            break;
                        }
                        let val = &bytes[cursor..cursor + prop_len];
                        cursor += prop_len;

                        match prop_tag {
                            CDX_PROP_BOND_BEGIN if val.len() >= 4 => {
                                bond.begin = u32::from_le_bytes([val[0], val[1], val[2], val[3]]);
                            }
                            CDX_PROP_BOND_END if val.len() >= 4 => {
                                bond.end = u32::from_le_bytes([val[0], val[1], val[2], val[3]]);
                            }
                            CDX_PROP_BOND_ORDER if val.len() >= 2 => {
                                bond.order = u16::from_le_bytes([val[0], val[1]]);
                            }
                            CDX_PROP_BOND_DISPLAY if val.len() >= 2 => {
                                bond.display = u16::from_le_bytes([val[0], val[1]]);
                            }
                            _ => {}
                        }
                    }
                    bonds.push(bond);
                }
                _ => {}
            }
        } else {
            // General property of current object, skip
            if cursor + 2 > len {
                break;
            }
            let prop_len = u16::from_le_bytes([bytes[cursor], bytes[cursor + 1]]) as usize;
            cursor += 2 + prop_len;
        }
    }

    if nodes.is_empty() {
        return Err("CDX 二进制流中未解析出任何原子节点".to_string());
    }

    // Build Molecule
    for n in nodes {
        let new_id = mol.add_atom(n.element, n.pos);
        if let Some(atom) = mol.get_atom_mut(new_id) {
            atom.charge = n.charge;
            atom.explicit_hydrogens = n.explicit_h;
        }
        id_map.insert(n.id, new_id);
    }

    for b in bonds {
        if let (Some(&src), Some(&tgt)) = (id_map.get(&b.begin), id_map.get(&b.end)) {
            let b_type = match b.display {
                3 => BondType::Wedge,
                4 | 2 => BondType::Hash,
                _ => match b.order {
                    2 => BondType::Double,
                    3 => BondType::Triple,
                    4 => BondType::Aromatic,
                    _ => BondType::Single,
                },
            };
            mol.add_bond(src, tgt, b_type);
        }
    }

    Ok(mol)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_cdx_roundtrip() {
        let mut mol = Molecule::new();
        let c1 = mol.add_atom(Element::C, [50.0, 75.0]);
        let c2 = mol.add_atom(Element::C, [90.0, 75.0]);
        let o3 = mol.add_atom(Element::O, [110.0, 110.0]);
        mol.add_bond(c1, c2, BondType::Single);
        mol.add_bond(c2, o3, BondType::Double);

        let cdx_bytes = molecule_to_cdx(&mol);
        assert!(is_cdx_binary(&cdx_bytes));
        assert!(cdx_bytes.len() > 32);

        let parsed = cdx_to_molecule(&cdx_bytes).expect("Failed to parse generated CDX binary");
        assert_eq!(parsed.atoms.len(), 3);
        assert_eq!(parsed.bonds.len(), 2);
        assert_eq!(parsed.atoms[0].element_enum(), Element::C);
        assert_eq!(parsed.atoms[2].element_enum(), Element::O);
        assert_eq!(parsed.bonds[1].bond_type, BondType::Double);
        assert!((parsed.atoms[0].pos[0] - 50.0).abs() < 0.05);
    }
}
