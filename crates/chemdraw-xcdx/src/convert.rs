//! Bidirectional Compiler between Legacy `CdxmlDocument` and Normalized `XcdxDocument`

use crate::XcdxError;
use crate::reactions::infer_reactions_from_scene;
use crate::schema::{
    FragmentPropertySummary, XcdxCdxmlCompat, XcdxDocument, XcdxDocumentConfig, XcdxFragment,
    XcdxGraphicNode, XcdxManifest, XcdxProperties, XcdxSceneGraphics, XcdxTopology,
};
use chemdraw_bridge::{
    CdxmlDocument, GraphicEntity, Molecule, Selectable, calculate_chemical_properties,
    molecule_to_smiles, parse_cdxml_document, to_cdxml,
};
use image::{ImageFormat, RgbaImage};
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
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;
    for a in &mol.atoms {
        min_x = min_x.min(a.pos[0]);
        min_y = min_y.min(a.pos[1]);
        max_x = max_x.max(a.pos[0]);
        max_y = max_y.max(a.pos[1]);
        if let Some(lb) = a.label_bbox {
            min_x = min_x.min(lb[0]);
            min_y = min_y.min(lb[1]);
            max_x = max_x.max(lb[2]);
            max_y = max_y.max(lb[3]);
        }
    }
    if min_x <= max_x && min_y <= max_y {
        [min_x, min_y, max_x, max_y]
    } else {
        [0.0, 0.0, 0.0, 0.0]
    }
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

impl XcdxDocument {
    /// Compile a CDXML string into a normalized, self-contained `XcdxDocument`
    pub fn from_cdxml_str(xml: &str) -> Result<Self, XcdxError> {
        let mut cdxml =
            parse_cdxml_document(xml).map_err(|e| XcdxError::Conversion(e.to_string()))?;
        cdxml.raw_xml = Some(xml.to_string());
        Ok(Self::from_cdxml_document(&cdxml))
    }

    /// Compile an in-memory `CdxmlDocument` into a normalized `XcdxDocument`,
    /// dereferencing color/font indirections, extracting PNG image assets,
    /// computing chemical properties, and inferring AI reaction graphs.
    pub fn from_cdxml_document(doc: &CdxmlDocument) -> Self {
        let mut image_assets = BTreeMap::new();
        let mut fragments = Vec::with_capacity(doc.molecules.len());
        let mut prop_summaries = Vec::with_capacity(doc.molecules.len());
        let mut all_groups = Vec::new();

        for (idx, mol) in doc.molecules.iter().enumerate() {
            for g in &mol.groups {
                if !all_groups
                    .iter()
                    .any(|existing: &chemdraw_bridge::ElementGroup| existing.id == g.id)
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
            prop_summaries.push(FragmentPropertySummary {
                fragment_index: idx,
                smiles,
                formula: props.formula,
                molecular_weight: props.molecular_weight,
                monoisotopic_mass: props.exact_mass,
                atom_count: mol.atoms.len(),
                bond_count: mol.bonds.len(),
            });

            fragments.push(XcdxFragment {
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
            let (resolved_stroke_hex, resolved_fill_hex) =
                extract_graphic_colors(g, &doc.color_table);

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
            source_format: Some("cdxml".to_string()),
            ..XcdxManifest::default()
        };

        let document = XcdxDocumentConfig {
            title: "ChemDraw Document".to_string(),
            page: doc.page.clone(),
            style: doc.style.clone(),
            extra: BTreeMap::new(),
        };

        let cdxml_compat = Some(XcdxCdxmlCompat {
            color_table: doc.color_table.clone(),
            font_table: doc.font_table.clone(),
            settings: doc.settings.clone(),
            pristine_cdxml: None,
        });

        Self {
            manifest,
            document,
            topology,
            graphics,
            reactions,
            properties,
            cdxml_compat,
            image_assets,
            extra_entries: BTreeMap::new(),
        }
    }

    /// Reconstruct an exact `CdxmlDocument` for pure-Rust Skia rendering or `.cdxml` export
    pub fn to_cdxml_document(&self) -> CdxmlDocument {
        let mut graphics = Vec::with_capacity(self.graphics.nodes.len());
        let mut graphic_zs = Vec::with_capacity(self.graphics.nodes.len());

        for node in &self.graphics.nodes {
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
                        if let Some(png_bytes) = self.image_assets.get(rel) {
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

        let molecules: Vec<Molecule> = self
            .topology
            .fragments
            .iter()
            .map(|f| f.molecule.clone())
            .collect();

        let (color_table, font_table, settings) = if let Some(ref compat) = self.cdxml_compat {
            (
                compat.color_table.clone(),
                compat.font_table.clone(),
                compat.settings.clone(),
            )
        } else {
            (Vec::new(), std::collections::HashMap::new(), None)
        };

        CdxmlDocument {
            page: self.document.page.clone(),
            style: self.document.style.clone(),
            molecules,
            graphics,
            graphic_zs,
            text_boxes: self.graphics.text_boxes.clone(),
            color_table,
            font_table,
            settings,
            raw_xml: None,
        }
    }

    /// Export `XcdxDocument` back to standard multi-fragment rich CDXML XML string
    pub fn to_cdxml_string(&self) -> String {
        let cdxml_doc = self.to_cdxml_document();
        if let Ok(bytes) = chemdraw_bridge::codec::encode_document(
            &cdxml_doc,
            chemdraw_bridge::codec::FormatKind::Cdxml,
        ) && let Ok(xml) = String::from_utf8(bytes)
        {
            return xml;
        }
        let mut merged = cdxml_doc.merged_molecule();
        merged.page = Some(self.document.page.clone());
        to_cdxml(&merged)
    }

    /// Recompute fragment bboxes, chemical properties, and AI reaction graph after structural edits
    pub fn refresh_derived_metadata(&mut self) {
        let mut summaries = Vec::with_capacity(self.topology.fragments.len());
        for (idx, frag) in self.topology.fragments.iter_mut().enumerate() {
            frag.fragment_index = idx;
            frag.bbox = compute_molecule_bbox(&frag.molecule);
            let smiles = if !frag.molecule.atoms.is_empty() {
                molecule_to_smiles(&frag.molecule)
            } else {
                String::new()
            };
            let props = calculate_chemical_properties(&frag.molecule);
            summaries.push(FragmentPropertySummary {
                fragment_index: idx,
                smiles,
                formula: props.formula,
                molecular_weight: props.molecular_weight,
                monoisotopic_mass: props.exact_mass,
                atom_count: frag.molecule.atoms.len(),
                bond_count: frag.molecule.bonds.len(),
            });
        }
        for node in &mut self.graphics.nodes {
            node.bbox = node.entity.bounding_box();
        }
        self.properties = XcdxProperties {
            fragments: summaries,
        };
        self.reactions =
            infer_reactions_from_scene(&self.topology, &self.graphics, &self.properties);
    }
}
