//! Bidirectional Stateless Compiler ($\pi_{\text{in}} / \pi_{\text{out}}$) between
//! External Formats (`CDXML`, `CDX`, `CDS`, `MOL`, `SDF`, `SMILES`, `JSON`) and `XcdxDocument`

use crate::{CodecError, PngParityReport, XcdxFormatKind};
use chemdraw_algorithms::{
    calculate_chemical_properties, compose_from_declarative, infer_reactions_from_scene,
    molecule_to_smiles, refresh_xcdx_derived_metadata,
};
use chemdraw_bridge::{
    CdxmlDocument, CdxmlDocumentSettings, ElementGroup, GraphicEntity, Molecule, Selectable,
    export_cdxml_to_png, export_molfile_v2000, export_molfile_v3000, import_molfile_auto,
    parse_cds_document, parse_cdxml_document, to_cdxml,
};
use chemdraw_render::{export_xcdx_to_png, resolve_cdxml_color};
use chemdraw_xcdx::{
    DeclarativeMoleculeSpec, DeclarativeReactionStepSpec, FragmentPropertySummary, XcdxDocument,
    XcdxDocumentConfig, XcdxFragment, XcdxGraphicNode, XcdxManifest, XcdxProperties,
    XcdxRenderTheme, XcdxSceneGraphics, XcdxTopology, compute_molecule_tight_bbox,
};
use image::{ImageFormat, RgbaImage};
use serde::{Deserialize, Serialize};
use std::collections::BTreeMap;
use std::io::Cursor;

/// Resolve a CDXML color slot (`0`=black, `1`=white, `>=2`=color_table[slot-2]) to `#rrggbb`
pub fn resolve_slot_hex(slot: Option<usize>, color_table: &[[f32; 3]]) -> Option<String> {
    let s = slot?;
    match s {
        0 => Some("#000000".to_string()),
        1 => Some("#ffffff".to_string()),
        idx => {
            let [r, g, b] = color_table.get(idx - 2)?;
            Some(format!(
                "#{:02x}{:02x}{:02x}",
                (r.clamp(0.0, 1.0) * 255.0).round() as u8,
                (g.clamp(0.0, 1.0) * 255.0).round() as u8,
                (b.clamp(0.0, 1.0) * 255.0).round() as u8,
            ))
        }
    }
}

fn compute_molecule_bbox(mol: &Molecule) -> [f32; 4] {
    if let Some(bb) = mol.bounding_box {
        return [
            bb[0].min(bb[2]),
            bb[1].min(bb[3]),
            bb[0].max(bb[2]),
            bb[1].max(bb[3]),
        ];
    }
    compute_molecule_tight_bbox(mol)
}

fn extract_graphic_colors(
    entity: &GraphicEntity,
    ct: &[[f32; 3]],
) -> (Option<String>, Option<String>) {
    match entity {
        GraphicEntity::Line { color_idx, .. }
        | GraphicEntity::Bracket { color_idx, .. }
        | GraphicEntity::Arc { color_idx, .. }
        | GraphicEntity::Polygon { color_idx, .. }
        | GraphicEntity::Lobe { color_idx, .. }
        | GraphicEntity::Table { color_idx, .. } => (resolve_slot_hex(*color_idx, ct), None),
        GraphicEntity::Arrow {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Circle {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Oval {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Rectangle {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Curve {
            color_idx,
            fill_color_idx,
            ..
        }
        | GraphicEntity::Path {
            color_idx,
            fill_color_idx,
            ..
        } => (
            resolve_slot_hex(*color_idx, ct),
            resolve_slot_hex(*fill_color_idx, ct),
        ),
        _ => (None, None),
    }
}

fn find_rgb_slot(rgb: [f32; 3], palette: &[[f32; 3]], default_slot: usize) -> usize {
    if (rgb[0] - 0.0).abs() < 1e-3 && (rgb[1] - 0.0).abs() < 1e-3 && (rgb[2] - 0.0).abs() < 1e-3 {
        return 0;
    }
    if (rgb[0] - 1.0).abs() < 1e-3 && (rgb[1] - 1.0).abs() < 1e-3 && (rgb[2] - 1.0).abs() < 1e-3 {
        return 1;
    }
    for (idx, c) in palette.iter().enumerate() {
        if (c[0] - rgb[0]).abs() < 1e-2
            && (c[1] - rgb[1]).abs() < 1e-2
            && (c[2] - rgb[2]).abs() < 1e-2
        {
            return idx + 2;
        }
    }
    default_slot
}

/// Compile an XML string (`CDXML`) into a normalized, self-contained `XcdxDocument` v3.0.
pub fn compile_cdxml_str_to_xcdx(xml: &str) -> Result<XcdxDocument, CodecError> {
    let cdxml = parse_cdxml_document(xml).map_err(|e| CodecError::Decode(e.to_string()))?;
    Ok(compile_cdxml_doc_to_xcdx(&cdxml, Some("cdxml")))
}

/// Compile an in-memory `CdxmlDocument` into a canonical `XcdxDocument` v3.0,
/// dereferencing all color/font tables and settings directly into `XcdxRenderTheme`.
pub fn compile_cdxml_doc_to_xcdx(doc: &CdxmlDocument, source_format: Option<&str>) -> XcdxDocument {
    let mut image_assets = BTreeMap::new();
    let mut fragments = Vec::with_capacity(doc.molecules.len());
    let mut prop_summaries = Vec::with_capacity(doc.molecules.len());
    let mut all_groups = Vec::new();

    for (idx, mol) in doc.molecules.iter().enumerate() {
        for g in &mol.groups {
            if !all_groups
                .iter()
                .any(|existing: &ElementGroup| existing.id == g.id)
            {
                all_groups.push(g.clone());
            }
        }
        let bbox = compute_molecule_bbox(mol);
        let smiles = if !mol.atoms.is_empty() {
            molecule_to_smiles(mol)
        } else {
            String::new()
        };
        let props = calculate_chemical_properties(mol);
        let fragment_id = idx + 1;
        prop_summaries.push(FragmentPropertySummary {
            fragment_id,
            fragment_index: idx,
            smiles,
            formula: props.formula,
            molecular_weight: props.molecular_weight,
            monoisotopic_mass: props.exact_mass,
            atom_count: mol.atoms.len(),
            bond_count: mol.bonds.len(),
        });

        fragments.push(XcdxFragment {
            fragment_id,
            fragment_index: idx,
            bbox,
            molecule: mol.clone(),
        });
    }

    let mut graphic_nodes = Vec::with_capacity(doc.graphics.len());
    for (idx, g) in doc.graphics.iter().enumerate() {
        let z_index = doc.graphic_zs.get(idx).copied().unwrap_or(0);
        let bbox = g.bounding_box();
        let id = g.entity_id();
        let (resolved_stroke_hex, resolved_fill_hex) = extract_graphic_colors(g, &doc.color_table);

        let mut asset_path = None;
        let stored_entity = match g {
            GraphicEntity::Image {
                id,
                bounds,
                width,
                height,
                rgba,
            } => {
                if !rgba.is_empty()
                    && *width > 0
                    && *height > 0
                    && let Some(img) = RgbaImage::from_raw(*width, *height, rgba.clone())
                {
                    let mut png_buf = Vec::new();
                    if img
                        .write_to(&mut Cursor::new(&mut png_buf), ImageFormat::Png)
                        .is_ok()
                    {
                        let rel = format!("assets/image_{}.png", id);
                        image_assets.insert(rel.clone(), png_buf);
                        asset_path = Some(rel);
                    }
                }
                GraphicEntity::Image {
                    id: *id,
                    bounds: *bounds,
                    width: *width,
                    height: *height,
                    rgba: rgba.clone(),
                }
            }
            other => other.clone(),
        };

        graphic_nodes.push(XcdxGraphicNode {
            id,
            z_index,
            bbox,
            resolved_stroke_hex,
            resolved_fill_hex,
            asset_path,
            entity: stored_entity,
        });
    }

    let topology = XcdxTopology { fragments };
    let graphics = XcdxSceneGraphics {
        nodes: graphic_nodes,
        text_boxes: doc.text_boxes.clone(),
        text_box_zs: doc.text_box_zs.clone(),
        groups: all_groups,
    };
    let properties = XcdxProperties {
        fragments: prop_summaries,
    };
    let reactions = infer_reactions_from_scene(&topology, &graphics, &properties);

    let mut features_used = vec!["2d_chemistry".to_string()];
    if !graphics.nodes.is_empty() || !graphics.text_boxes.is_empty() {
        features_used.push("cad_graphics".to_string());
    }
    if !reactions.steps.is_empty() {
        features_used.push("reaction_semantics".to_string());
    }
    if !image_assets.is_empty() {
        features_used.push("embedded_images".to_string());
    }

    let manifest = XcdxManifest {
        features_used,
        source_format: source_format.map(|s| s.to_string()),
        ..XcdxManifest::default()
    };

    let bg_rgb = doc
        .settings
        .as_ref()
        .and_then(|s| resolve_cdxml_color(Some(s.bgcolor), &doc.color_table))
        .unwrap_or([1.0, 1.0, 1.0]);
    let fg_rgb = doc
        .settings
        .as_ref()
        .and_then(|s| resolve_cdxml_color(Some(s.color), &doc.color_table))
        .unwrap_or([0.0, 0.0, 0.0]);

    let theme = if let Some(ref s) = doc.settings {
        XcdxRenderTheme {
            bg_rgb,
            fg_rgb,
            color_palette: doc.color_table.clone(),
            font_map: doc.font_table.clone(),
            bond_length: Some(s.bond_length),
            bond_spacing_pct: Some(s.bond_spacing),
            hash_spacing: Some(s.hash_spacing),
            margin_width: Some(s.margin_width),
            line_width: Some(s.line_width),
            bold_width: Some(s.bold_width),
            chain_angle: Some(s.chain_angle),
            label_font_size: Some(s.label_size),
            label_font_face: Some(s.label_face),
            caption_font_size: Some(s.caption_size),
            document_bbox: s.bounding_box,
            show_atom_stereo: s.display_flags.show_atom_stereo,
            show_bond_stereo: s.display_flags.show_bond_stereo,
            show_residue_id: s.bio_settings.show_residue_id,
            show_sequence_termini: s.bio_settings.show_sequence_termini,
            show_sequence_bonds: s.bio_settings.show_sequence_bonds,
        }
    } else {
        XcdxRenderTheme {
            bg_rgb,
            fg_rgb,
            color_palette: doc.color_table.clone(),
            font_map: doc.font_table.clone(),
            ..XcdxRenderTheme::default()
        }
    };

    let title = doc
        .settings
        .as_ref()
        .and_then(|s| s.name.clone())
        .unwrap_or_else(|| "ChemDraw Document".to_string());

    let document = XcdxDocumentConfig {
        title,
        page: doc.page.clone(),
        style: doc.style.clone(),
        theme,
        extra: BTreeMap::new(),
    };

    let mut xdoc = XcdxDocument {
        manifest,
        document,
        topology,
        graphics,
        reactions,
        properties,
        image_assets,
        extra_entries: BTreeMap::new(),
        next_entity_id: 1,
        next_z_index: 1,
    };
    xdoc.split_disconnected_fragments();
    refresh_xcdx_derived_metadata(&mut xdoc);
    if !xdoc.reactions.steps.is_empty()
        && !xdoc
            .manifest
            .features_used
            .iter()
            .any(|f| f == "reaction_semantics")
    {
        xdoc.manifest
            .features_used
            .push("reaction_semantics".to_string());
    }
    xdoc.sync_id_counters();
    xdoc
}

/// Compile a canonical `XcdxDocument` out to `CdxmlDocument` ($\pi_{\text{out}}$ for CDXML/CDX export).
pub fn compile_xcdx_to_cdxml_doc(xdoc: &XcdxDocument) -> CdxmlDocument {
    let mut graphics = Vec::with_capacity(xdoc.graphics.nodes.len());
    let mut graphic_zs = Vec::with_capacity(xdoc.graphics.nodes.len());

    for node in &xdoc.graphics.nodes {
        graphic_zs.push(node.z_index);
        match &node.entity {
            GraphicEntity::Image {
                id,
                bounds,
                width,
                height,
                rgba,
            } => {
                let restored_rgba = if !rgba.is_empty() {
                    rgba.clone()
                } else if let Some(ref rel) = node.asset_path {
                    if let Some(png_bytes) = xdoc.image_assets.get(rel) {
                        image::load_from_memory(png_bytes)
                            .map(|img| img.to_rgba8().into_raw())
                            .unwrap_or_default()
                    } else {
                        Vec::new()
                    }
                } else {
                    Vec::new()
                };
                graphics.push(GraphicEntity::Image {
                    id: *id,
                    bounds: *bounds,
                    width: *width,
                    height: *height,
                    rgba: restored_rgba,
                });
            }
            other => graphics.push(other.clone()),
        }
    }

    let molecules: Vec<Molecule> = xdoc
        .topology
        .fragments
        .iter()
        .map(|f| f.molecule.clone())
        .collect();

    let theme = &xdoc.document.theme;
    let mut settings = CdxmlDocumentSettings {
        name: Some(xdoc.document.title.clone()),
        bounding_box: theme.document_bbox,
        bgcolor: find_rgb_slot(theme.bg_rgb, &theme.color_palette, 1),
        color: find_rgb_slot(theme.fg_rgb, &theme.color_palette, 0),
        bond_length: theme.bond_length.unwrap_or(xdoc.document.style.bond_length),
        line_width: theme
            .line_width
            .unwrap_or(xdoc.document.style.bond_stroke_width),
        bold_width: theme.bold_width.unwrap_or(xdoc.document.style.bold_width),
        bond_spacing: theme.bond_spacing_pct.unwrap_or_else(|| {
            let bl = xdoc.document.style.bond_length.max(1.0);
            (xdoc.document.style.double_bond_spacing / bl) * 100.0
        }),
        hash_spacing: theme
            .hash_spacing
            .unwrap_or(xdoc.document.style.hash_spacing),
        margin_width: theme.margin_width.unwrap_or(1.6),
        chain_angle: theme.chain_angle.unwrap_or(120.0),
        label_size: theme
            .label_font_size
            .unwrap_or(xdoc.document.style.atom_font_size),
        label_face: theme.label_font_face.unwrap_or(96),
        caption_size: theme
            .caption_font_size
            .unwrap_or(xdoc.document.style.atom_font_size),
        ..CdxmlDocumentSettings::default()
    };
    settings.display_flags.show_atom_stereo = theme.show_atom_stereo;
    settings.display_flags.show_bond_stereo = theme.show_bond_stereo;
    settings.bio_settings.show_residue_id = theme.show_residue_id;
    settings.bio_settings.show_sequence_termini = theme.show_sequence_termini;
    settings.bio_settings.show_sequence_bonds = theme.show_sequence_bonds;

    CdxmlDocument {
        page: xdoc.document.page.clone(),
        style: xdoc.document.style.clone(),
        molecules,
        graphics,
        graphic_zs,
        text_boxes: xdoc.graphics.text_boxes.clone(),
        text_box_zs: xdoc.graphics.text_box_zs.clone(),
        color_table: theme.color_palette.clone(),
        font_table: theme.font_map.clone(),
        settings: Some(settings),
        raw_xml: None,
    }
}

/// Export an `XcdxDocument` to standard multi-fragment rich CDXML XML string.
pub fn compile_xcdx_to_cdxml_string(xdoc: &XcdxDocument) -> String {
    let cdxml_doc = compile_xcdx_to_cdxml_doc(xdoc);
    if let Ok(bytes) = chemdraw_bridge::codec::encode_document(
        &cdxml_doc,
        chemdraw_bridge::codec::FormatKind::Cdxml,
    ) && let Ok(xml) = String::from_utf8(bytes)
    {
        return xml;
    }
    let mut merged = cdxml_doc.merged_molecule();
    merged.page = Some(xdoc.document.page.clone());
    to_cdxml(&merged)
}

#[derive(Debug, Deserialize, Serialize)]
struct DeclarativeJsonSpec {
    #[serde(default)]
    molecules: Vec<DeclarativeMoleculeSpec>,
    #[serde(default)]
    steps: Vec<DeclarativeReactionStepSpec>,
}

/// Import any supported external byte stream into a canonical `XcdxDocument` v3.0 ($\pi_{\text{in}}$).
pub fn import_bytes_to_xcdx(
    bytes: &[u8],
    format_hint: Option<XcdxFormatKind>,
    ext_hint: Option<&str>,
) -> Result<(XcdxDocument, XcdxFormatKind), CodecError> {
    let kind = format_hint.unwrap_or_else(|| crate::detect_xcdx_format(bytes, ext_hint));

    let mut xdoc = match kind {
        XcdxFormatKind::Xcdx => {
            XcdxDocument::decode_zip(bytes).map_err(|e| CodecError::Decode(e.to_string()))?
        }
        XcdxFormatKind::Cdxml => {
            let xml = std::str::from_utf8(bytes)
                .map_err(|e| CodecError::Decode(format!("Invalid UTF-8 in CDXML: {}", e)))?;
            compile_cdxml_str_to_xcdx(xml)?
        }
        XcdxFormatKind::Cdx => {
            let (cdxml_doc, _, _) = chemdraw_bridge::codec::decode_document(
                bytes,
                Some(chemdraw_bridge::codec::FormatKind::Cdx),
            )
            .map_err(|e| CodecError::Decode(e.to_string()))?;
            compile_cdxml_doc_to_xcdx(&cdxml_doc, Some("cdx"))
        }
        XcdxFormatKind::Cds => {
            let cdxml_doc =
                parse_cds_document(bytes).map_err(|e| CodecError::Decode(e.to_string()))?;
            compile_cdxml_doc_to_xcdx(&cdxml_doc, Some("cds"))
        }
        XcdxFormatKind::MolfileV2000 | XcdxFormatKind::MolfileV3000 => {
            let text = std::str::from_utf8(bytes)
                .map_err(|e| CodecError::Decode(format!("Invalid UTF-8 in Molfile: {}", e)))?;
            let mol = import_molfile_auto(text).map_err(|e| CodecError::Decode(e.to_string()))?;
            let mut doc = XcdxDocument::new_blank();
            doc.manifest.source_format = Some(kind.as_str().to_string());
            if !mol.atoms.is_empty() {
                doc.insert_isolated_fragment(mol);
            }
            refresh_xcdx_derived_metadata(&mut doc);
            doc
        }
        XcdxFormatKind::Sdf => {
            let text = std::str::from_utf8(bytes)
                .map_err(|e| CodecError::Decode(format!("Invalid UTF-8 in SDF: {}", e)))?;
            let mut doc = XcdxDocument::new_blank();
            doc.manifest.source_format = Some("sdf".to_string());
            let mut col = 0usize;
            let mut row = 0usize;
            for block in text.split("$$$$") {
                let trimmed = block.trim();
                if trimmed.is_empty() {
                    continue;
                }
                if let Ok(mut mol) = import_molfile_auto(block)
                    && !mol.atoms.is_empty()
                {
                    let bb = compute_molecule_tight_bbox(&mol);
                    let target_x = 80.0 + (col as f32) * 180.0;
                    let target_y = 80.0 + (row as f32) * 150.0;
                    let dx = target_x - bb[0];
                    let dy = target_y - bb[1];
                    for a in &mut mol.atoms {
                        a.pos[0] += dx;
                        a.pos[1] += dy;
                    }
                    doc.insert_isolated_fragment(mol);
                    col += 1;
                    if col >= 3 {
                        col = 0;
                        row += 1;
                    }
                }
            }
            refresh_xcdx_derived_metadata(&mut doc);
            doc
        }
        XcdxFormatKind::Smiles => {
            let (cdxml_doc, _, _) = chemdraw_bridge::codec::decode_document(
                bytes,
                Some(chemdraw_bridge::codec::FormatKind::Smiles),
            )
            .map_err(|e| CodecError::Decode(e.to_string()))?;
            compile_cdxml_doc_to_xcdx(&cdxml_doc, Some(kind.as_str()))
        }
        XcdxFormatKind::Helm => {
            let helm_str = std::str::from_utf8(bytes)
                .map_err(|e| CodecError::Decode(format!("Invalid UTF-8 in HELM: {}", e)))?
                .trim();
            if helm_str.is_empty() {
                return Err(CodecError::Decode(
                    "HELM notation cannot be empty".to_string(),
                ));
            }
            // Extract inline SMILES (`[...]` in CHEM{...}) or monomer sequence if HELM 1.0 format
            let smiles_payload = if let (Some(lbrace), Some(rbrace)) =
                (helm_str.find('{'), helm_str.find('}'))
                && lbrace < rbrace
            {
                let body = helm_str[lbrace + 1..rbrace].trim();
                let mut frags = Vec::new();
                for monomer in body.split('.') {
                    let m = monomer.trim();
                    if m.starts_with('[') && m.ends_with(']') && m.len() >= 2 {
                        frags.push(m[1..m.len() - 1].to_string());
                    } else if !m.is_empty() {
                        frags.push(m.to_string());
                    }
                }
                if frags.is_empty() {
                    return Err(CodecError::Decode(
                        "HELM polymer block contains no monomers".to_string(),
                    ));
                }
                frags.join(".")
            } else {
                helm_str.to_string()
            };
            let (cdxml_doc, _, _) = chemdraw_bridge::codec::decode_document(
                smiles_payload.as_bytes(),
                Some(chemdraw_bridge::codec::FormatKind::Smiles),
            )
            .map_err(|e| {
                CodecError::Decode(format!("Invalid HELM notation '{}': {}", helm_str, e))
            })?;
            compile_cdxml_doc_to_xcdx(&cdxml_doc, Some("helm"))
        }
        XcdxFormatKind::Rxn => {
            let (cdxml_doc, _, _) = chemdraw_bridge::codec::decode_document(
                bytes,
                Some(chemdraw_bridge::codec::FormatKind::Rxn),
            )
            .map_err(|e| CodecError::Decode(e.to_string()))?;
            compile_cdxml_doc_to_xcdx(&cdxml_doc, Some("rxn"))
        }
        XcdxFormatKind::Json => {
            if let Ok(spec) = serde_json::from_slice::<DeclarativeJsonSpec>(bytes)
                && !spec.molecules.is_empty()
            {
                compose_from_declarative(
                    "Declarative Reaction Scheme",
                    &spec.molecules,
                    &spec.steps,
                )
                .map_err(|e| CodecError::Decode(e.to_string()))?
            } else {
                let (cdxml_doc, _, _) = chemdraw_bridge::codec::decode_document(
                    bytes,
                    Some(chemdraw_bridge::codec::FormatKind::Json),
                )
                .map_err(|e| CodecError::Decode(e.to_string()))?;
                compile_cdxml_doc_to_xcdx(&cdxml_doc, Some("json"))
            }
        }
    };

    xdoc.sync_id_counters();
    Ok((xdoc, kind))
}

/// Export a canonical `XcdxDocument` to the requested external file format ($\pi_{\text{out}}$).
pub fn export_xcdx_to_bytes(
    doc: &XcdxDocument,
    format: XcdxFormatKind,
) -> Result<Vec<u8>, CodecError> {
    match format {
        XcdxFormatKind::Xcdx => doc
            .encode_zip()
            .map_err(|e| CodecError::Encode(e.to_string())),
        XcdxFormatKind::Cdxml => Ok(compile_xcdx_to_cdxml_string(doc).into_bytes()),
        XcdxFormatKind::Cdx | XcdxFormatKind::Cds => {
            let cdxml_doc = compile_xcdx_to_cdxml_doc(doc);
            chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::Cdx,
            )
            .map_err(|e| CodecError::Encode(e.to_string()))
        }
        XcdxFormatKind::MolfileV2000 => {
            let merged = doc.merged_molecule();
            Ok(export_molfile_v2000(&merged, &doc.document.title).into_bytes())
        }
        XcdxFormatKind::MolfileV3000 => {
            let merged = doc.merged_molecule();
            Ok(export_molfile_v3000(&merged, &doc.document.title).into_bytes())
        }
        XcdxFormatKind::Sdf => {
            let mut out = String::new();
            for (idx, frag) in doc.topology.fragments.iter().enumerate() {
                let name = format!("{}_frag_{}", doc.document.title, idx + 1);
                out.push_str(&export_molfile_v2000(&frag.molecule, &name));
                if !out.ends_with('\n') {
                    out.push('\n');
                }
                out.push_str("$$$$\n");
            }
            Ok(out.into_bytes())
        }
        XcdxFormatKind::Smiles => {
            let parts: Vec<String> = doc
                .topology
                .fragments
                .iter()
                .filter(|f| !f.molecule.atoms.is_empty())
                .map(|f| molecule_to_smiles(&f.molecule))
                .filter(|s| !s.is_empty())
                .collect();
            Ok(parts.join(".").into_bytes())
        }
        XcdxFormatKind::Helm => {
            let parts: Vec<String> = doc
                .topology
                .fragments
                .iter()
                .filter(|f| !f.molecule.atoms.is_empty())
                .map(|f| molecule_to_smiles(&f.molecule))
                .filter(|s| !s.is_empty())
                .enumerate()
                .map(|(i, smi)| format!("CHEM{}{{[{}]}}", i + 1, smi))
                .collect();
            if parts.is_empty() {
                Ok(b"CHEM1{}$$$$V2.0".to_vec())
            } else {
                Ok(format!("{}$$$$V2.0", parts.join("|")).into_bytes())
            }
        }
        XcdxFormatKind::Rxn => {
            let cdxml_doc = compile_xcdx_to_cdxml_doc(doc);
            chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::Rxn,
            )
            .map_err(|e| CodecError::Encode(e.to_string()))
        }
        XcdxFormatKind::Json => {
            let cdxml_doc = compile_xcdx_to_cdxml_doc(doc);
            chemdraw_bridge::codec::encode_document(
                &cdxml_doc,
                chemdraw_bridge::codec::FormatKind::Json,
            )
            .map_err(|e| CodecError::Encode(e.to_string()))
        }
    }
}

/// Verify mathematical rendering commutativity:
/// $\mathcal{R}_{\text{xcdx}}(\text{decode\_zip}(\text{encode\_zip}(\pi_{\text{in}}(d_{\text{cdxml}})))) \equiv \mathcal{R}_{\text{cdxml}}(d_{\text{cdxml}})$
/// with zero `CdxmlDocument` conversion during `XcdxDocument` rendering!
pub fn verify_cdxml_xcdx_png_parity(
    cdxml_str: &str,
    dpi: u32,
) -> Result<PngParityReport, CodecError> {
    let cdxml_doc =
        parse_cdxml_document(cdxml_str).map_err(|e| CodecError::Decode(e.to_string()))?;
    let expected_png = export_cdxml_to_png(&cdxml_doc, dpi, false)
        .map_err(|e| CodecError::Render(e.to_string()))?;

    let xdoc = compile_cdxml_str_to_xcdx(cdxml_str)?;
    let zip_bytes = xdoc
        .encode_zip()
        .map_err(|e| CodecError::Encode(e.to_string()))?;
    let reloaded =
        XcdxDocument::decode_zip(&zip_bytes).map_err(|e| CodecError::Decode(e.to_string()))?;
    let actual_png =
        export_xcdx_to_png(&reloaded, dpi, false).map_err(|e| CodecError::Render(e.to_string()))?;

    let img_a = image::load_from_memory(&expected_png)
        .map_err(|e| CodecError::Render(e.to_string()))?
        .to_rgba8();
    let img_b = image::load_from_memory(&actual_png)
        .map_err(|e| CodecError::Render(e.to_string()))?
        .to_rgba8();

    if img_a.dimensions() != img_b.dimensions() {
        return Err(CodecError::Render(format!(
            "PNG dimension mismatch: expected {:?}, got {:?}",
            img_a.dimensions(),
            img_b.dimensions()
        )));
    }

    let (width, height) = img_a.dimensions();
    let total_pixels = (width as usize) * (height as usize);
    let mut diff_pixels = 0usize;
    let mut max_channel_diff = 0u8;
    let mut sq_err_sum = 0.0f64;

    for (pa, pb) in img_a.pixels().zip(img_b.pixels()) {
        let mut pix_diff = false;
        for c in 0..4 {
            let d = pa[c].abs_diff(pb[c]);
            if d > 0 {
                pix_diff = true;
                max_channel_diff = max_channel_diff.max(d);
                sq_err_sum += (d as f64) * (d as f64);
            }
        }
        if pix_diff {
            diff_pixels += 1;
        }
    }

    let rmse = if total_pixels > 0 {
        (sq_err_sum / ((total_pixels * 4) as f64)).sqrt()
    } else {
        0.0
    };

    Ok(PngParityReport {
        width,
        height,
        total_pixels,
        diff_pixels,
        max_channel_diff,
        rmse,
    })
}
