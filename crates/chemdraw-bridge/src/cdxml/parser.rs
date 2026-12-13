//! ChemDraw CDXML Document Parser

use super::element_parser::traverse_cdxml_elements;
use super::graphics_parser::traverse_cdxml_graphics;
use super::tags::tag_color::parse_colortable;
use super::tags::tag_font::parse_fonttable;
use super::tags::tag_page::parse_page_node;
use super::tree::{find_descendant, parse_xml_to_tree};
use crate::error::BridgeError;
use crate::model::{CdxmlDocument, Molecule};
use std::collections::HashMap;

pub fn parse_cdxml_document(xml_content: &str) -> Result<CdxmlDocument, BridgeError> {
    let tree = parse_xml_to_tree(xml_content)
        .map_err(|e| BridgeError::CleanUpFailed(format!("Invalid CDXML structure: {}", e)))?;

    let mut doc = CdxmlDocument::new();
    doc.raw_xml = Some(xml_content.to_string());
    let mut mol = Molecule::new();

    // 0. Extract <colortable> colors via tag_color
    if let Some(ct) = find_descendant(&tree, "colortable") {
        parse_colortable(ct, &mut doc.color_table);
    }

    // 1. Extract <fonttable> via tag_font
    let mut font_table: HashMap<String, String> = HashMap::new();
    if let Some(ft) = find_descendant(&tree, "fonttable") {
        parse_fonttable(ft, &mut font_table);
    }
    doc.font_table = font_table.clone();

    // 2. Extract document-level style attributes from <CDXML ...>
    if let Some(cdxml_node) = find_descendant(&tree, "CDXML") {
        let settings =
            super::settings::parse_cdxml_document_settings(cdxml_node, &font_table);
        settings.apply_to_style(&mut doc.style);
        if let Some(pm) = settings.print_margins {
            doc.page.print_margins = pm;
        }
        // Resolve document foreground/background colors from color_table
        if let Some(bg_hex) = resolve_cdxml_color_hex(settings.bgcolor, &doc.color_table, "#ffffff")
        {
            doc.style.bg_color = bg_hex;
        }
        if let Some(fg_hex) = resolve_cdxml_color_hex(settings.color, &doc.color_table, "#0f172a") {
            doc.style.fg_color = fg_hex;
        }
        if let Some(bbox) = settings.bounding_box {
            mol.bounding_box = Some(bbox);
        }
        doc.settings = Some(settings);
    }

    // 3. Extract <page ...> bounds via tag_page
    if let Some(page_node) = find_descendant(&tree, "page") {
        parse_page_node(page_node, &mut doc.page);
    }

    // 4. Traverse chemical hierarchy: molecules, atoms, bonds
    let mut id_map = HashMap::new();
    traverse_cdxml_elements(&tree, &mut mol, &mut doc, &font_table, &mut id_map);

    // 5. Traverse vector graphics, arrows, curves, bioshapes, embedded images, tables, text boxes
    let doc_bgcolor = doc.settings.as_ref().map(|s| s.bgcolor).unwrap_or(1);
    let doc_caption_size = doc
        .settings
        .as_ref()
        .map(|s| s.caption_size)
        .unwrap_or(10.0);
    let show_atom_stereo = doc
        .settings
        .as_ref()
        .map_or(true, |s| s.display_flags.show_atom_stereo);
    let show_atom_enhanced_stereo = doc
        .settings
        .as_ref()
        .map_or(true, |s| s.display_flags.show_atom_enhanced_stereo);
    let doc_line_width = doc.style.bond_stroke_width;
    let doc_bold_width = doc.style.bold_width;
    let mut next_graphic_id = mol
        .atoms
        .iter()
        .map(|a| a.id)
        .chain(mol.bonds.iter().map(|b| b.id))
        .max()
        .unwrap_or(0)
        + 1;
    let mut raw_graphics = Vec::new();
    let mut raw_text_boxes = Vec::new();
    traverse_cdxml_graphics(
        &tree,
        &font_table,
        &mut doc.color_table,
        [0.0, 0.0],
        0,
        doc_bgcolor,
        doc_caption_size,
        doc_line_width,
        doc_bold_width,
        show_atom_stereo,
        show_atom_enhanced_stereo,
        &mut next_graphic_id,
        &mut raw_graphics,
        &mut raw_text_boxes,
    );
    raw_graphics.sort_by_key(|(z, _)| *z);
    raw_text_boxes.sort_by_key(|(z, _)| *z);
    doc.graphic_zs = raw_graphics.iter().map(|(z, _)| *z).collect();
    doc.graphics = raw_graphics.into_iter().map(|(_, g)| g).collect();
    doc.text_box_zs = raw_text_boxes.iter().map(|(z, _)| *z).collect();
    doc.text_boxes = raw_text_boxes.into_iter().map(|(_, t)| t).collect();

    doc.molecules.push(mol);
    Ok(doc)
}

/// Resolve a CDXML color slot (0 = foreground black, 1 = background white, >=2 = color_table[slot - 2])
fn resolve_cdxml_color_hex(
    slot: usize,
    color_table: &[[f32; 3]],
    default_hex: &str,
) -> Option<String> {
    if slot == 0 {
        return Some("#000000".to_string());
    }
    if slot == 1 {
        return Some("#ffffff".to_string());
    }
    let idx = slot.checked_sub(2)?;
    if let Some([r, g, b]) = color_table.get(idx) {
        let ri = (r.clamp(0.0, 1.0) * 255.0).round() as u8;
        let gi = (g.clamp(0.0, 1.0) * 255.0).round() as u8;
        let bi = (b.clamp(0.0, 1.0) * 255.0).round() as u8;
        Some(format!("#{:02x}{:02x}{:02x}", ri, gi, bi))
    } else {
        Some(default_hex.to_string())
    }
}

pub fn parse_cdxml(xml_content: &str) -> Result<Molecule, BridgeError> {
    let doc = parse_cdxml_document(xml_content)?;
    Ok(doc.merged_molecule())
}
