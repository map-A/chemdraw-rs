//! ChemDraw XML (CDXML) Format Reader & Writer
//!
//! Provides bidirectional lossless serialization between ChemDraw-RS `Molecule`
//! and ChemDraw's standard `.cdxml` interchange format.

use crate::chem::{BondType, Element, Molecule};
use std::collections::HashMap;

/// Serialize a `Molecule` into ChemDraw standard CDXML string
pub fn molecule_to_cdxml(mol: &Molecule) -> String {
    let mut out = String::with_capacity(4096);
    out.push_str("<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\n");
    out.push_str("<!DOCTYPE CDXML SYSTEM \"http://www.cambridgesoft.com/dtd/cdxml.dtd\" >\n");
    out.push_str("<CDXML CreationProgram=\"ChemDraw-RS\" Version=\"0.10\" BoundingBox=\"0 0 800 600\">\n");
    out.push_str("  <colortable>\n");
    out.push_str("    <color r=\"0\" g=\"0\" b=\"0\"/>\n");
    out.push_str("    <color r=\"1\" g=\"1\" b=\"1\"/>\n");
    out.push_str("    <color r=\"1\" g=\"0\" b=\"0\"/>\n");
    out.push_str("    <color r=\"0\" g=\"0\" b=\"1\"/>\n");
    out.push_str("  </colortable>\n");
    out.push_str("  <fonttable>\n");
    out.push_str("    <font id=\"1\" charset=\"utf-8\" name=\"Arial\"/>\n");
    out.push_str("  </fonttable>\n");
    out.push_str("  <page id=\"1\" Width=\"595.20\" Height=\"841.90\">\n");
    out.push_str("    <fragment id=\"2\">\n");

    for atom in &mol.atoms {
        let elem_num = atom.element.atomic_number();
        let charge_attr = if atom.charge != 0 {
            format!(" Charge=\"{}\"", atom.charge)
        } else {
            String::new()
        };
        let h_attr = if let Some(h) = atom.explicit_hydrogens {
            format!(" NumHydrogens=\"{}\"", h)
        } else {
            String::new()
        };
        out.push_str(&format!(
            "      <n id=\"{}\" Element=\"{}\" p=\"{:.2} {:.2}\"{}{}/>\n",
            atom.id, elem_num, atom.pos[0], atom.pos[1], charge_attr, h_attr
        ));
    }

    for bond in &mol.bonds {
        let (order_str, display_str) = match bond.bond_type {
            BondType::Single => ("1", "Solid"),
            BondType::Double => ("2", "Solid"),
            BondType::Triple => ("3", "Solid"),
            BondType::Wedge => ("1", "WedgedSolidBegin"),
            BondType::Hash => ("1", "WedgedHashBegin"),
            BondType::Aromatic => ("1.5", "Dash"),
        };
        out.push_str(&format!(
            "      <b id=\"{}\" B=\"{}\" E=\"{}\" Order=\"{}\" Display=\"{}\"/>\n",
            bond.id, bond.source, bond.target, order_str, display_str
        ));
    }

    out.push_str("    </fragment>\n");
    out.push_str("  </page>\n");
    out.push_str("</CDXML>\n");

    out
}

/// Parse standard ChemDraw CDXML XML into a `Molecule`
pub fn cdxml_to_molecule(xml: &str) -> Result<Molecule, String> {
    let mut mol = Molecule::new();
    let mut id_map: HashMap<usize, usize> = HashMap::new();

    // Fast and robust token scanner for <n ... /> and <b ... /> tags
    let mut pos = 0;
    let bytes = xml.as_bytes();
    let len = bytes.len();

    while pos < len {
        // Find next tag start '<'
        while pos < len && bytes[pos] != b'<' {
            pos += 1;
        }
        if pos >= len {
            break;
        }
        pos += 1; // skip '<'

        // Skip comments and declarations
        if pos < len && (bytes[pos] == b'?' || bytes[pos] == b'!') {
            while pos < len && bytes[pos] != b'>' {
                pos += 1;
            }
            if pos < len {
                pos += 1;
            }
            continue;
        }

        // Read tag name
        let tag_start = pos;
        while pos < len && !bytes[pos].is_ascii_whitespace() && bytes[pos] != b'>' && bytes[pos] != b'/' {
            pos += 1;
        }
        let tag_name = std::str::from_utf8(&bytes[tag_start..pos]).unwrap_or("");

        // Read attributes until '>'
        let mut attr_str = String::new();
        while pos < len && bytes[pos] != b'>' {
            attr_str.push(bytes[pos] as char);
            pos += 1;
        }
        if pos < len && bytes[pos] == b'>' {
            pos += 1;
        }

        let attrs = parse_xml_attributes(&attr_str);

        match tag_name {
            "n" => {
                // Node (Atom)
                if let Some(id_str) = attrs.get("id") {
                    let old_id = id_str.parse::<usize>().unwrap_or(0);
                    let element = if let Some(elem_str) = attrs.get("Element") {
                        if let Ok(num) = elem_str.parse::<u8>() {
                            Element::from_atomic_number(num).unwrap_or(Element::C)
                        } else {
                            Element::from_symbol(elem_str).unwrap_or(Element::C)
                        }
                    } else if let Some(nodetype) = attrs.get("NodeType") {
                        if nodetype == "GenericNickname" || nodetype == "Fragment" {
                            Element::C
                        } else {
                            Element::C
                        }
                    } else {
                        Element::C
                    };

                    let p = if let Some(p_str) = attrs.get("p") {
                        let parts: Vec<&str> = p_str.split_whitespace().collect();
                        if parts.len() >= 2 {
                            let x = parts[0].parse::<f32>().unwrap_or(0.0);
                            let y = parts[1].parse::<f32>().unwrap_or(0.0);
                            [x, y]
                        } else {
                            [0.0, 0.0]
                        }
                    } else {
                        [0.0, 0.0]
                    };

                    let charge = attrs
                        .get("Charge")
                        .and_then(|c| c.parse::<i8>().ok())
                        .unwrap_or(0);

                    let explicit_h = attrs
                        .get("NumHydrogens")
                        .and_then(|h| h.parse::<u8>().ok());

                    let new_id = mol.add_atom(element, p);
                    if let Some(atom) = mol.get_atom_mut(new_id) {
                        atom.charge = charge;
                        atom.explicit_hydrogens = explicit_h;
                    }
                    id_map.insert(old_id, new_id);
                }
            }
            "b" => {
                // Bond
                if let (Some(b_str), Some(e_str)) = (attrs.get("B"), attrs.get("E")) {
                    if let (Ok(old_b), Ok(old_e)) = (b_str.parse::<usize>(), e_str.parse::<usize>()) {
                        if let (Some(&src), Some(&tgt)) = (id_map.get(&old_b), id_map.get(&old_e)) {
                            let order_val = attrs.get("Order").map(|s| s.as_str()).unwrap_or("1");
                            let display_val = attrs.get("Display").map(|s| s.as_str()).unwrap_or("Solid");

                            let bond_type = match display_val {
                                "WedgedSolidBegin" | "WedgedSolid" => BondType::Wedge,
                                "WedgedHashBegin" | "WedgedHash" | "Hash" => BondType::Hash,
                                _ => match order_val {
                                    "2" => BondType::Double,
                                    "3" => BondType::Triple,
                                    "1.5" | "4" => BondType::Aromatic,
                                    _ => BondType::Single,
                                },
                            };

                            mol.add_bond(src, tgt, bond_type);
                        }
                    }
                }
            }
            _ => {}
        }
    }

    if mol.atoms.is_empty() {
        return Err("CDXML 文件中未检测到有效原子节点 (No atoms found)".to_string());
    }

    Ok(mol)
}

/// Helper function to parse XML attribute key-value pairs
fn parse_xml_attributes(s: &str) -> HashMap<String, String> {
    let mut map = HashMap::new();
    let chars: Vec<char> = s.chars().collect();
    let len = chars.len();
    let mut i = 0;

    while i < len {
        // Skip whitespace and '/'
        while i < len && (chars[i].is_whitespace() || chars[i] == '/') {
            i += 1;
        }
        if i >= len {
            break;
        }

        // Read attribute key
        let key_start = i;
        while i < len && chars[i] != '=' && !chars[i].is_whitespace() && chars[i] != '>' && chars[i] != '/' {
            i += 1;
        }
        let key: String = chars[key_start..i].iter().collect();

        // Skip until '='
        while i < len && chars[i] != '=' && chars[i] != '>' {
            i += 1;
        }
        if i >= len || chars[i] != '=' {
            break;
        }
        i += 1; // skip '='

        // Skip whitespace until quote
        while i < len && (chars[i].is_whitespace() || (chars[i] != '"' && chars[i] != '\'')) {
            i += 1;
        }
        if i >= len {
            break;
        }

        let quote = chars[i];
        if quote != '"' && quote != '\'' {
            continue;
        }
        i += 1; // skip quote

        let val_start = i;
        while i < len && chars[i] != quote {
            i += 1;
        }
        let val: String = chars[val_start..i].iter().collect();
        if i < len {
            i += 1; // skip closing quote
        }

        if !key.is_empty() {
            map.insert(key, val);
        }
    }

    map
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_cdxml_roundtrip() {
        let mut mol = Molecule::new();
        let a1 = mol.add_atom(Element::C, [100.0, 150.0]);
        let a2 = mol.add_atom(Element::C, [140.0, 150.0]);
        let a3 = mol.add_atom(Element::O, [160.0, 190.0]);
        mol.add_bond(a1, a2, BondType::Single);
        mol.add_bond(a2, a3, BondType::Double);

        let cdxml = molecule_to_cdxml(&mol);
        assert!(cdxml.contains("<CDXML"));
        assert!(cdxml.contains("Element=\"6\""));
        assert!(cdxml.contains("Element=\"8\""));
        assert!(cdxml.contains("Order=\"2\""));

        let parsed = cdxml_to_molecule(&cdxml).expect("Failed to parse generated CDXML");
        assert_eq!(parsed.atoms.len(), 3);
        assert_eq!(parsed.bonds.len(), 2);
        assert_eq!(parsed.atoms[0].element, Element::C);
        assert_eq!(parsed.atoms[2].element, Element::O);
        assert_eq!(parsed.bonds[1].bond_type, BondType::Double);
    }

    #[test]
    fn test_cdxml_real_sample() {
        let sample = r#"<?xml version="1.0" encoding="UTF-8" ?>
<CDXML CreationProgram="ChemDraw 22.0">
  <page id="1">
    <fragment id="2">
      <n id="10" Element="7" p="50.0 50.0" Charge="1"/>
      <n id="11" Element="6" p="80.0 50.0"/>
      <b id="12" B="10" E="11" Order="1" Display="WedgedSolidBegin"/>
    </fragment>
  </page>
</CDXML>"#;
        let mol = cdxml_to_molecule(sample).expect("Should parse sample");
        assert_eq!(mol.atoms.len(), 2);
        assert_eq!(mol.atoms[0].element, Element::N);
        assert_eq!(mol.atoms[0].charge, 1);
        assert_eq!(mol.bonds[0].bond_type, BondType::Wedge);
    }
}
