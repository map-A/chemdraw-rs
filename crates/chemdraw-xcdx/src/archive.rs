//! Open Packaging `.xcdx` Zip Archive Reader & Writer (Zero External Format Dependencies)

use crate::XcdxError;
use crate::model::GraphicEntity;
use crate::schema::{
    ADAPTIVE_CHUNK_ATOM_THRESHOLD, AtomConformer3D, XcdxDocument, XcdxDocumentConfig, XcdxManifest,
    XcdxProperties, XcdxReactions, XcdxSceneGraphics, XcdxTopology,
};
use std::collections::{BTreeMap, HashMap};
use std::io::{Cursor, Read, Write};
use zip::write::SimpleFileOptions;
use zip::{CompressionMethod, ZipArchive, ZipWriter};

impl XcdxDocument {
    /// Check if raw bytes begin with a standard PK Zip header (`PK\x03\x04`)
    pub fn is_xcdx_zip(bytes: &[u8]) -> bool {
        bytes.len() >= 4 && &bytes[0..4] == b"PK\x03\x04"
    }

    /// Pack the complete `XcdxDocument` into an `.xcdx` Open Packaging Zip archive
    pub fn encode_zip(&self) -> Result<Vec<u8>, XcdxError> {
        self.encode_zip_with_thumbnail(None)
    }

    /// Pack the complete `XcdxDocument` into an `.xcdx` archive with an optional pre-rendered thumbnail PNG.
    pub fn encode_zip_with_thumbnail(
        &self,
        thumbnail_png: Option<&[u8]>,
    ) -> Result<Vec<u8>, XcdxError> {
        let mut buffer = Vec::new();
        {
            let mut zip = ZipWriter::new(Cursor::new(&mut buffer));
            let opts =
                SimpleFileOptions::default().compression_method(CompressionMethod::Deflated);
            let stored_opts =
                SimpleFileOptions::default().compression_method(CompressionMethod::Stored);

            // 1. manifest.json
            let manifest_bytes = serde_json::to_vec_pretty(&self.manifest)?;
            zip.start_file("manifest.json", opts)?;
            zip.write_all(&manifest_bytes)?;

            // 2. thumbnail.png (optional 72 DPI quick preview supplied by render/storage layer)
            if let Some(thumb_png) = thumbnail_png
                && !thumb_png.is_empty()
            {
                zip.start_file("thumbnail.png", stored_opts)?;
                zip.write_all(thumb_png)?;
            }

            // 3. document.json (includes native XcdxRenderTheme, page, and ChemicalStyle)
            let doc_bytes = serde_json::to_vec_pretty(&self.document)?;
            zip.start_file("document.json", opts)?;
            zip.write_all(&doc_bytes)?;

            // 4. scene/graphics.json (strip transient decoded RGBA from JSON; PNGs live in assets/)
            let mut clean_graphics = self.graphics.clone();
            for node in &mut clean_graphics.nodes {
                if let GraphicEntity::Image { rgba, .. } = &mut node.entity {
                    rgba.clear();
                }
            }
            let graphics_bytes = serde_json::to_vec_pretty(&clean_graphics)?;
            zip.start_file("scene/graphics.json", opts)?;
            zip.write_all(&graphics_bytes)?;

            // 5. chemistry/topology.json OR chemistry/topology.chunk (adaptive payload)
            if self.topology.total_atom_count() > ADAPTIVE_CHUNK_ATOM_THRESHOLD {
                let chunk_bytes = bincode::serialize(&self.topology)
                    .map_err(|e| XcdxError::Serialization(e.to_string()))?;
                zip.start_file("chemistry/topology.chunk", opts)?;
                zip.write_all(&chunk_bytes)?;
            } else {
                let topo_bytes = serde_json::to_vec_pretty(&self.topology)?;
                zip.start_file("chemistry/topology.json", opts)?;
                zip.write_all(&topo_bytes)?;
            }

            // 6. chemistry/conformers_3d.bin (when any atom carries non-zero Z / 3D coordinates)
            let mut conformers: Vec<AtomConformer3D> = Vec::new();
            for frag in &self.topology.fragments {
                for a in &frag.molecule.atoms {
                    if let Some(pz) = a.pos_z
                        && pz.abs() > 1e-6
                    {
                        conformers.push(AtomConformer3D {
                            atom_id: a.id,
                            pos_3d: [a.pos[0], a.pos[1], pz],
                        });
                    }
                }
            }
            if !conformers.is_empty() {
                let conf_bytes = bincode::serialize(&conformers)
                    .map_err(|e| XcdxError::Serialization(e.to_string()))?;
                zip.start_file("chemistry/conformers_3d.bin", opts)?;
                zip.write_all(&conf_bytes)?;
            }

            // 7. chemistry/reactions.json
            let rxn_bytes = serde_json::to_vec_pretty(&self.reactions)?;
            zip.start_file("chemistry/reactions.json", opts)?;
            zip.write_all(&rxn_bytes)?;

            // 8. analytics/properties.json
            let prop_bytes = serde_json::to_vec_pretty(&self.properties)?;
            zip.start_file("analytics/properties.json", opts)?;
            zip.write_all(&prop_bytes)?;

            // 9. Embedded PNG image assets
            for (rel_path, png_bytes) in &self.image_assets {
                zip.start_file(rel_path, stored_opts)?;
                zip.write_all(png_bytes)?;
            }

            // 10. Verbatim passthrough of unknown/extra entries (e.g. analytics/spectra_1h_nmr.jdx)
            for (rel_path, raw) in &self.extra_entries {
                zip.start_file(rel_path, opts)?;
                zip.write_all(raw)?;
            }

            zip.finish()?;
        }
        Ok(buffer)
    }

    /// Unpack an `.xcdx` Zip archive into an `XcdxDocument` (backward-compatible with v2.0 archives)
    pub fn decode_zip(bytes: &[u8]) -> Result<Self, XcdxError> {
        let mut archive = ZipArchive::new(Cursor::new(bytes))?;

        let mut manifest: Option<XcdxManifest> = None;
        let mut document: Option<XcdxDocumentConfig> = None;
        let mut topology: Option<XcdxTopology> = None;
        let mut graphics: Option<XcdxSceneGraphics> = None;
        let mut reactions: Option<XcdxReactions> = None;
        let mut properties: Option<XcdxProperties> = None;
        let mut legacy_compat_json: Option<serde_json::Value> = None;
        let mut conformers: Vec<AtomConformer3D> = Vec::new();
        let mut image_assets: BTreeMap<String, Vec<u8>> = BTreeMap::new();
        let mut extra_entries: BTreeMap<String, Vec<u8>> = BTreeMap::new();

        for i in 0..archive.len() {
            let mut entry = archive.by_index(i)?;
            if entry.is_dir() {
                continue;
            }
            let name = entry.name()?.replace('\\', "/");
            let mut buf = Vec::with_capacity(entry.size() as usize);
            entry.read_to_end(&mut buf)?;

            match name.as_str() {
                "manifest.json" => {
                    manifest = Some(serde_json::from_slice(&buf)?);
                }
                "thumbnail.png" => {}
                "document.json" => {
                    document = Some(serde_json::from_slice(&buf)?);
                }
                "scene/graphics.json" => {
                    graphics = Some(serde_json::from_slice(&buf)?);
                }
                "scene/cdxml_compat.json" => {
                    // Upgrade legacy v2.0 `cdxml_compat.json` fields into native `XcdxRenderTheme` on load
                    legacy_compat_json = serde_json::from_slice(&buf).ok();
                }
                "chemistry/topology.json" => {
                    topology = Some(serde_json::from_slice(&buf)?);
                }
                "chemistry/topology.chunk" => {
                    let decoded: XcdxTopology = bincode::deserialize(&buf)
                        .map_err(|e| XcdxError::Serialization(e.to_string()))?;
                    topology = Some(decoded);
                }
                "chemistry/conformers_3d.bin" => {
                    conformers = bincode::deserialize(&buf)
                        .map_err(|e| XcdxError::Serialization(e.to_string()))?;
                }
                "chemistry/reactions.json" => {
                    reactions = Some(serde_json::from_slice(&buf)?);
                }
                "analytics/properties.json" => {
                    properties = Some(serde_json::from_slice(&buf)?);
                }
                p if p.starts_with("assets/") => {
                    image_assets.insert(name, buf);
                }
                _ => {
                    extra_entries.insert(name, buf);
                }
            }
        }

        let manifest = manifest.unwrap_or_default();
        let mut doc_cfg = document.unwrap_or_default();
        if let Some(compat) = legacy_compat_json {
            if doc_cfg.theme.color_palette.is_empty()
                && let Some(ct) = compat.get("color_table")
                && let Ok(parsed) = serde_json::from_value::<Vec<[f32; 3]>>(ct.clone())
            {
                doc_cfg.theme.color_palette = parsed;
            }
            if doc_cfg.theme.font_map.is_empty()
                && let Some(ft) = compat.get("font_table")
                && let Ok(parsed) = serde_json::from_value::<HashMap<String, String>>(ft.clone())
            {
                doc_cfg.theme.font_map = parsed;
            }
        }

        let mut topo = topology.unwrap_or_default();
        if !conformers.is_empty() {
            let z_map: HashMap<usize, f32> = conformers
                .into_iter()
                .map(|c| (c.atom_id, c.pos_3d[2]))
                .collect();
            for frag in &mut topo.fragments {
                for a in &mut frag.molecule.atoms {
                    if let Some(&pz) = z_map.get(&a.id) {
                        a.pos_z = Some(pz);
                    }
                }
            }
        }

        let mut gfx = graphics.unwrap_or_default();
        for node in &mut gfx.nodes {
            if let GraphicEntity::Image { rgba, .. } = &mut node.entity
                && rgba.is_empty()
                && let Some(ref rel) = node.asset_path
                && let Some(png_bytes) = image_assets.get(rel)
                && let Ok(decoded) = image::load_from_memory(png_bytes)
            {
                *rgba = decoded.to_rgba8().into_raw();
            }
        }

        let mut xdoc = Self {
            manifest,
            document: doc_cfg,
            topology: topo,
            graphics: gfx,
            reactions: reactions.unwrap_or_default(),
            properties: properties.unwrap_or_default(),
            image_assets,
            extra_entries,
            next_entity_id: 1,
            next_z_index: 1,
        };
        xdoc.sync_id_counters();

        Ok(xdoc)
    }
}
