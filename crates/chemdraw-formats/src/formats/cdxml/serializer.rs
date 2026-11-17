use super::tree::escape_xml;
use chemdraw_core::{BondType, Molecule};

pub fn molecule_to_cdxml(mol: &Molecule) -> String {
    if let Ok(xml) = chemdraw_bridge::to_cdxml_core(mol) {
        return xml;
    }
    let mut out = String::with_capacity(8192);
    out.push_str("<?xml version=\"1.0\" encoding=\"UTF-8\" ?>\n");
    out.push_str("<!DOCTYPE CDXML SYSTEM \"http://www.cambridgesoft.com/dtd/cdxml.dtd\" >\n");
    out.push_str(
        "<CDXML CreationProgram=\"ChemDraw-RS\" Version=\"0.10\" BoundingBox=\"0 0 800 600\">\n",
    );
    out.push_str("  <colortable>\n");
    out.push_str("    <color r=\"1\" g=\"1\" b=\"1\"/>\n");
    out.push_str("    <color r=\"0\" g=\"0\" b=\"0\"/>\n");
    out.push_str("    <color r=\"1\" g=\"0\" b=\"0\"/>\n");
    out.push_str("    <color r=\"1\" g=\"1\" b=\"0\"/>\n");
    out.push_str("    <color r=\"0\" g=\"1\" b=\"0\"/>\n");
    out.push_str("    <color r=\"0\" g=\"1\" b=\"1\"/>\n");
    out.push_str("    <color r=\"0\" g=\"0\" b=\"1\"/>\n");
    out.push_str("    <color r=\"1\" g=\"0\" b=\"1\"/>\n");
    out.push_str("  </colortable>\n");
    out.push_str("  <fonttable>\n");
    out.push_str("    <font id=\"1\" charset=\"utf-8\" name=\"Arial\"/>\n");
    out.push_str("  </fonttable>\n");
    out.push_str("  <page id=\"1\" Width=\"595.20\" Height=\"841.90\">\n");

    if !mol.atoms.is_empty() || !mol.bonds.is_empty() {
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

            if let Some(ref lbl) = atom.custom_label {
                out.push_str(&format!(
                    "      <n id=\"{}\" Element=\"{}\" p=\"{:.2} {:.2}\"{}{}>\n",
                    atom.id, elem_num, atom.pos[0], atom.pos[1], charge_attr, h_attr
                ));
                out.push_str(&format!(
                    "        <t><s font=\"1\" size=\"10\">{}</s></t>\n",
                    escape_xml(lbl)
                ));
                out.push_str("      </n>\n");
            } else {
                out.push_str(&format!(
                    "      <n id=\"{}\" Element=\"{}\" p=\"{:.2} {:.2}\"{}{}/>\n",
                    atom.id, elem_num, atom.pos[0], atom.pos[1], charge_attr, h_attr
                ));
            }
        }

        for bond in &mol.bonds {
            let (order_str, display_str) = match bond.bond_type {
                BondType::Single | BondType::Bold | BondType::Wavy | BondType::Dative => {
                    ("1", "Solid")
                }
                BondType::Double => ("2", "Solid"),
                BondType::Triple | BondType::Quadruple => ("3", "Solid"),
                BondType::Wedge | BondType::HollowWedge => ("1", "WedgedSolidBegin"),
                BondType::Hash | BondType::HashedLine => ("1", "WedgedHashBegin"),
                BondType::Aromatic => ("1.5", "Dash"),
            };
            out.push_str(&format!(
                "      <b id=\"{}\" B=\"{}\" E=\"{}\" Order=\"{}\" Display=\"{}\"/>\n",
                bond.id, bond.source, bond.target, order_str, display_str
            ));
        }

        out.push_str("    </fragment>\n");
    }

    // Reaction Arrows
    for arrow in &mol.arrows {
        let angular = if arrow.arrow_type == "curved" || arrow.arrow_type == "curved_half" {
            " AngularSize=\"90\""
        } else {
            ""
        };
        let head_type = if arrow.arrow_type == "curved_half" {
            " ArrowheadHead=\"HalfLeft\""
        } else {
            " ArrowheadHead=\"Full\""
        };
        out.push_str(&format!(
            "    <arrow id=\"{}\" Tail3D=\"{:.2} {:.2} 0\" Head3D=\"{:.2} {:.2} 0\"{}{}/>\n",
            arrow.id,
            arrow.start_pos[0],
            arrow.start_pos[1],
            arrow.end_pos[0],
            arrow.end_pos[1],
            angular,
            head_type
        ));
    }

    // Standalone Text Annotations
    for text in &mol.texts {
        let size = text.font_size.unwrap_or(12.0);
        out.push_str(&format!(
            "    <t id=\"{}\" p=\"{:.2} {:.2}\"><s font=\"1\" size=\"{:.1}\">{}</s></t>\n",
            text.id,
            text.pos[0],
            text.pos[1],
            size,
            escape_xml(&text.text)
        ));
    }

    // Graphical Shapes
    for shape in &mol.shapes {
        let gtype = match shape.shape_type.as_str() {
            "oval" => "Oval",
            "line" => "Line",
            _ => "Rectangle",
        };
        out.push_str(&format!(
            "    <graphic id=\"{}\" GraphicType=\"{}\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"/>\n",
            shape.id,
            gtype,
            shape.start_pos[0],
            shape.start_pos[1],
            shape.end_pos[0],
            shape.end_pos[1]
        ));
    }

    // Brackets
    for bracket in &mol.brackets {
        out.push_str(&format!(
            "    <graphic id=\"{}\" GraphicType=\"Bracket\" BoundingBox=\"{:.2} {:.2} {:.2} {:.2}\"/>\n",
            bracket.id, bracket.start_pos[0], bracket.start_pos[1], bracket.end_pos[0], bracket.end_pos[1]
        ));
    }

    out.push_str("  </page>\n");
    out.push_str("</CDXML>\n");

    out
}
