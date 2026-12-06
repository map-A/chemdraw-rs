//! Open Packaging Zip Archive Reader/Writer, Pure-Rust Skia Renderer & Zero-Pixel-Diff Parity Verifier

use crate::XcdxError;
use crate::reactions::compose_from_declarative;
use crate::schema::{
    ADAPTIVE_CHUNK_ATOM_THRESHOLD, AtomConformer3D, XcdxCdxmlCompat, XcdxDocument,
    XcdxDocumentConfig, XcdxManifest, XcdxProperties, XcdxReactions, XcdxSceneGraphics,
    XcdxTopology,
};
use chemdraw_bridge::export::cdxml::{
    compute_document_logical_bounds, render_cdxml_document_with_bounds,
};
use chemdraw_bridge::{GraphicEntity, Selectable, build_render_scene, render_scene_to_pixmap};
use std::collections::{BTreeMap, HashSet};
use std::io::{Cursor, Read, Write};
use tiny_skia::{Color, Pixmap};
use zip::write::SimpleFileOptions;
use zip::{CompressionMethod, ZipArchive, ZipWriter};

/// Pixel comparison metrics between two rendered PNG images
#[derive(Debug, Clone, PartialEq)]
pub struct PngParityReport {
    pub width: u32,
    pub height: u32,
    pub total_pixels: usize,
    pub diff_pixels: usize,
    pub max_channel_diff: u8,
    pub rmse: f64,
}

impl PngParityReport {
    pub fn is_bit_identical(&self) -> bool {
        self.diff_pixels == 0 && self.max_channel_diff == 0
    }
}

/// Dual-bitmap output for 60fps live selection dragging (`unselected` static layer + `selected` moving layer)
#[derive(Debug, Clone)]
pub struct SplitSelectionRenderOutput {
    pub base_png_bytes: Vec<u8>,
    pub overlay_png_bytes: Vec<u8>,
    pub bounds: [f32; 4],
    pub selection_bounds: [f32; 4],
}

impl XcdxDocument {
    /// Check if raw bytes begin with a standard PK Zip header (`PK\x03\x04`)
    pub fn is_xcdx_zip(bytes: &[u8]) -> bool {
        bytes.len() >= 4 && &bytes[0..4] == b"PK\x03\x04"
    }

    /// Render this `XcdxDocument` to a lossless PNG buffer + world `[min_x, min_y, max_x, max_y]` bounds
    /// using the authoritative pure-Rust Skia engine.
    pub fn render_png(
        &self,
        dpi: u32,
        transparent: bool,
    ) -> Result<(Vec<u8>, [f32; 4]), XcdxError> {
        let cdxml_doc = self.to_cdxml_document();
        let (pixmap, bounds) = render_cdxml_document_with_bounds(&cdxml_doc, dpi, transparent)
            .map_err(|e| XcdxError::Render(e.to_string()))?;
        let png = pixmap
            .encode_png()
            .map_err(|e| XcdxError::Render(e.to_string()))?;
        Ok((png, bounds))
    }

    /// Partition the scene into (unselected static layer, selected live-moving layer) rendered on the
    /// exact same pixel grid so dragging ANY partial selection glides at 60fps with 0 style jump!
    pub fn render_split_selection_layers(
        &self,
        dpi: u32,
        atom_ids: &[usize],
        bond_ids: &[usize],
        graphic_ids: &[usize],
        text_ids: &[usize],
    ) -> Result<SplitSelectionRenderOutput, XcdxError> {
        let full_doc = self.to_cdxml_document();
        let scale = (dpi.max(36) as f32) / 72.0;
        let [min_x, min_y, max_x, max_y] = compute_document_logical_bounds(&full_doc);
        let border = 2.0f32;
        let min_x_px = (((min_x - border) * scale) + 0.01).floor() as i32;
        let min_y_px = (((min_y - border) * scale) + 0.01).floor() as i32;
        let max_x_px = (((max_x + border) * scale) - 0.01).ceil() as i32;
        let max_y_px = (((max_y + border) * scale) - 0.01).ceil() as i32;

        let width_px = (max_x_px - min_x_px).max(16) as u32;
        let height_px = (max_y_px - min_y_px).max(16) as u32;
        let offset_x = -(min_x_px as f32) / scale;
        let offset_y = -(min_y_px as f32) / scale;
        let rendered_bounds = [
            (min_x_px as f32) / scale,
            (min_y_px as f32) / scale,
            (max_x_px as f32) / scale,
            (max_y_px as f32) / scale,
        ];

        let mut atom_set: HashSet<usize> = atom_ids.iter().copied().collect();
        let bond_set: HashSet<usize> = bond_ids.iter().copied().collect();
        for mol in &full_doc.molecules {
            for b in &mol.bonds {
                if bond_set.contains(&b.id) {
                    atom_set.insert(b.source);
                    atom_set.insert(b.target);
                }
            }
        }
        let graphic_set: HashSet<usize> = graphic_ids.iter().copied().collect();
        let text_set: HashSet<usize> = text_ids.iter().copied().collect();

        let mut unsel_doc = full_doc.clone();
        let mut sel_doc = full_doc.clone();
        unsel_doc.molecules.clear();
        sel_doc.molecules.clear();
        unsel_doc.graphics.clear();
        unsel_doc.graphic_zs.clear();
        sel_doc.graphics.clear();
        sel_doc.graphic_zs.clear();
        unsel_doc.text_boxes.clear();
        sel_doc.text_boxes.clear();

        let mut sel_min_x = f32::INFINITY;
        let mut sel_min_y = f32::INFINITY;
        let mut sel_max_x = f32::NEG_INFINITY;
        let mut sel_max_y = f32::NEG_INFINITY;
        let mut expand_sel = |b: [f32; 4]| {
            sel_min_x = sel_min_x.min(b[0].min(b[2]));
            sel_min_y = sel_min_y.min(b[1].min(b[3]));
            sel_max_x = sel_max_x.max(b[0].max(b[2]));
            sel_max_y = sel_max_y.max(b[1].max(b[3]));
        };

        for mol in &full_doc.molecules {
            let mut u_mol = mol.clone();
            let mut s_mol = mol.clone();
            u_mol.atoms.retain(|a| !atom_set.contains(&a.id));
            s_mol.atoms.retain(|a| {
                let keep = atom_set.contains(&a.id);
                if keep {
                    let b = a.label_bbox.unwrap_or([
                        a.pos[0] - 6.0,
                        a.pos[1] - 6.0,
                        a.pos[0] + 6.0,
                        a.pos[1] + 6.0,
                    ]);
                    expand_sel(b);
                }
                keep
            });
            let u_atom_ids: HashSet<usize> = u_mol.atoms.iter().map(|a| a.id).collect();
            let s_atom_ids: HashSet<usize> = s_mol.atoms.iter().map(|a| a.id).collect();
            // Bonds where BOTH endpoints are selected move on the overlay; mixed/unselected stay on base
            s_mol
                .bonds
                .retain(|b| s_atom_ids.contains(&b.source) && s_atom_ids.contains(&b.target));
            u_mol.bonds.retain(|b| {
                !(s_atom_ids.contains(&b.source) && s_atom_ids.contains(&b.target))
                    && u_atom_ids.contains(&b.source)
                    && u_atom_ids.contains(&b.target)
            });

            if !u_mol.atoms.is_empty() || !u_mol.bonds.is_empty() {
                unsel_doc.molecules.push(u_mol);
            }
            if !s_mol.atoms.is_empty() || !s_mol.bonds.is_empty() {
                sel_doc.molecules.push(s_mol);
            }
        }

        for (idx, g) in full_doc.graphics.iter().enumerate() {
            let z = full_doc.graphic_zs.get(idx).copied().unwrap_or(0);
            let gid = g.entity_id();
            let is_sel = graphic_set.contains(&gid) || text_set.contains(&gid);
            if is_sel {
                expand_sel(g.bounding_box());
                sel_doc.graphics.push(g.clone());
                sel_doc.graphic_zs.push(z);
            } else {
                unsel_doc.graphics.push(g.clone());
                unsel_doc.graphic_zs.push(z);
            }
        }

        for tb in &full_doc.text_boxes {
            let tid = tb.entity_id();
            if text_set.contains(&tid) || graphic_set.contains(&tid) {
                expand_sel(tb.bounding_box());
                sel_doc.text_boxes.push(tb.clone());
            } else {
                unsel_doc.text_boxes.push(tb.clone());
            }
        }

        let render_layer =
            |doc_part: &chemdraw_bridge::CdxmlDocument| -> Result<Vec<u8>, XcdxError> {
                let mut pix = Pixmap::new(width_px, height_px).ok_or_else(|| {
                    XcdxError::Render("Failed to allocate layer Pixmap".to_string())
                })?;
                pix.fill(Color::TRANSPARENT);
                let scene = build_render_scene(doc_part, &[]);
                render_scene_to_pixmap(&scene, &mut pix, scale, offset_x, offset_y);
                pix.encode_png()
                    .map_err(|e| XcdxError::Render(e.to_string()))
            };

        let base_png_bytes = render_layer(&unsel_doc)?;
        let overlay_png_bytes = render_layer(&sel_doc)?;
        let selection_bounds = if sel_min_x <= sel_max_x && sel_min_y <= sel_max_y {
            [sel_min_x, sel_min_y, sel_max_x, sel_max_y]
        } else {
            rendered_bounds
        };

        Ok(SplitSelectionRenderOutput {
            base_png_bytes,
            overlay_png_bytes,
            bounds: rendered_bounds,
            selection_bounds,
        })
    }

    /// Pack the complete `XcdxDocument` into an `.xcdx` Open Packaging Zip archive
    pub fn encode_zip(&self) -> Result<Vec<u8>, XcdxError> {
        let mut buffer = Vec::new();
        {
            let mut zip = ZipWriter::new(Cursor::new(&mut buffer));
            let opts = SimpleFileOptions::default().compression_method(CompressionMethod::Deflated);
            let stored_opts =
                SimpleFileOptions::default().compression_method(CompressionMethod::Stored);

            // 1. manifest.json
            let manifest_bytes = serde_json::to_vec_pretty(&self.manifest)?;
            zip.start_file("manifest.json", opts)?;
            zip.write_all(&manifest_bytes)?;

            // 2. thumbnail.png (72 DPI quick preview)
            if let Ok((thumb_png, _)) = self.render_png(72, false) {
                zip.start_file("thumbnail.png", stored_opts)?;
                zip.write_all(&thumb_png)?;
            }

            // 3. document.json
            let doc_bytes = serde_json::to_vec_pretty(&self.document)?;
            zip.start_file("document.json", opts)?;
            zip.write_all(&doc_bytes)?;

            // 4. scene/graphics.json (strip transient rgba from JSON since stored in assets/)
            let mut clean_graphics = self.graphics.clone();
            for node in &mut clean_graphics.nodes {
                if let GraphicEntity::Image { rgba, .. } = &mut node.entity {
                    rgba.clear();
                }
            }
            let graphics_bytes = serde_json::to_vec_pretty(&clean_graphics)?;
            zip.start_file("scene/graphics.json", opts)?;
            zip.write_all(&graphics_bytes)?;

            // 5. scene/cdxml_compat.json (if present)
            if let Some(ref compat) = self.cdxml_compat {
                let compat_bytes = serde_json::to_vec_pretty(compat)?;
                zip.start_file("scene/cdxml_compat.json", opts)?;
                zip.write_all(&compat_bytes)?;
            }

            // 6. chemistry/topology.json OR chemistry/topology.chunk (adaptive payload)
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

            // 7. chemistry/conformers_3d.bin (when any atom carries non-zero Z / 3D coordinates)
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

            // 8. chemistry/reactions.json
            let rxn_bytes = serde_json::to_vec_pretty(&self.reactions)?;
            zip.start_file("chemistry/reactions.json", opts)?;
            zip.write_all(&rxn_bytes)?;

            // 9. analytics/properties.json
            let prop_bytes = serde_json::to_vec_pretty(&self.properties)?;
            zip.start_file("analytics/properties.json", opts)?;
            zip.write_all(&prop_bytes)?;

            // 10. Embedded PNG image assets
            for (rel_path, png_bytes) in &self.image_assets {
                zip.start_file(rel_path, stored_opts)?;
                zip.write_all(png_bytes)?;
            }

            // 11. Verbatim passthrough of unknown/extra entries (e.g. analytics/spectra_1h_nmr.jdx)
            for (rel_path, raw) in &self.extra_entries {
                zip.start_file(rel_path, opts)?;
                zip.write_all(raw)?;
            }

            zip.finish()?;
        }
        Ok(buffer)
    }

    /// Unpack an `.xcdx` Zip archive (or declarative JSON file) into an `XcdxDocument`
    pub fn decode_zip(bytes: &[u8]) -> Result<Self, XcdxError> {
        let mut archive = ZipArchive::new(Cursor::new(bytes))?;

        let mut manifest: Option<XcdxManifest> = None;
        let mut document: Option<XcdxDocumentConfig> = None;
        let mut topology: Option<XcdxTopology> = None;
        let mut graphics: Option<XcdxSceneGraphics> = None;
        let mut reactions: Option<XcdxReactions> = None;
        let mut properties: Option<XcdxProperties> = None;
        let mut cdxml_compat: Option<XcdxCdxmlCompat> = None;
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
                "thumbnail.png" => {
                    // Derived preview artifact; regenerated on save
                }
                "document.json" => {
                    document = Some(serde_json::from_slice(&buf)?);
                }
                "scene/graphics.json" => {
                    graphics = Some(serde_json::from_slice(&buf)?);
                }
                "scene/cdxml_compat.json" => {
                    cdxml_compat = Some(serde_json::from_slice(&buf)?);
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
        let doc_cfg = document.unwrap_or_default();
        let rxns = reactions.unwrap_or_default();

        // If authored in AI coordinate-free declarative mode, auto-layout into resolved 2D scene!
        if rxns.layout_mode == "declarative" && !rxns.declarative_molecules.is_empty() {
            let mut composed = compose_from_declarative(
                &doc_cfg.title,
                &rxns.declarative_molecules,
                &rxns.declarative_steps,
            )?;
            composed.manifest = manifest;
            composed.extra_entries = extra_entries;
            return Ok(composed);
        }

        let mut topo = topology.unwrap_or_default();
        if !conformers.is_empty() {
            let z_map: std::collections::HashMap<usize, f32> = conformers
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
        // Rehydrate RGBA buffers for embedded images from `assets/image_<id>.png`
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
            reactions: rxns,
            properties: properties.unwrap_or_default(),
            cdxml_compat,
            image_assets,
            extra_entries,
        };

        if xdoc.properties.fragments.is_empty() && !xdoc.topology.fragments.is_empty() {
            xdoc.refresh_derived_metadata();
        }

        Ok(xdoc)
    }
}

/// Verify pixel-by-pixel PNG parity between direct pure-Rust `CDXML -> PNG`
/// and full round-trip `CDXML -> XCDX (Zip encode -> Zip decode) -> PNG`!
pub fn verify_cdxml_xcdx_png_parity(
    cdxml_str: &str,
    dpi: u32,
) -> Result<PngParityReport, XcdxError> {
    let cdxml_doc = chemdraw_bridge::parse_cdxml_document(cdxml_str)
        .map_err(|e| XcdxError::Conversion(e.to_string()))?;
    let (ref_pix, ref_bounds) = render_cdxml_document_with_bounds(&cdxml_doc, dpi, false)
        .map_err(|e| XcdxError::Render(e.to_string()))?;

    let xdoc = XcdxDocument::from_cdxml_document(&cdxml_doc);
    let zip_bytes = xdoc.encode_zip()?;
    let roundtripped = XcdxDocument::decode_zip(&zip_bytes)?;
    let (xcdx_png, xcdx_bounds) = roundtripped.render_png(dpi, false)?;

    let decoded_xcdx = image::load_from_memory(&xcdx_png)
        .map_err(|e| XcdxError::Render(e.to_string()))?
        .to_rgba8();

    let w = ref_pix.width();
    let h = ref_pix.height();
    if decoded_xcdx.width() != w || decoded_xcdx.height() != h {
        return Err(XcdxError::Render(format!(
            "Dimension mismatch: CDXML {}x{} ({:?}) vs XCDX {}x{} ({:?})",
            w,
            h,
            ref_bounds,
            decoded_xcdx.width(),
            decoded_xcdx.height(),
            xcdx_bounds
        )));
    }

    // Encode ref_pix to PNG & decode with same `image` decoder so premultiplied alpha unpremultiply is identical
    let ref_png = ref_pix
        .encode_png()
        .map_err(|e| XcdxError::Render(e.to_string()))?;
    let decoded_ref = image::load_from_memory(&ref_png)
        .map_err(|e| XcdxError::Render(e.to_string()))?
        .to_rgba8();

    let raw_a = decoded_ref.as_raw();
    let raw_b = decoded_xcdx.as_raw();
    let total_pixels = (w as usize) * (h as usize);
    let mut diff_pixels = 0usize;
    let mut max_channel_diff = 0u8;
    let mut sq_err_sum = 0.0f64;

    let (chunks_a, _) = raw_a.as_chunks::<4>();
    let (chunks_b, _) = raw_b.as_chunks::<4>();
    for (pa, pb) in chunks_a.iter().zip(chunks_b.iter()) {
        let mut px_diff = false;
        for c in 0..4 {
            let d = pa[c].abs_diff(pb[c]);
            if d > 0 {
                px_diff = true;
                max_channel_diff = max_channel_diff.max(d);
                sq_err_sum += (d as f64) * (d as f64);
            }
        }
        if px_diff {
            diff_pixels += 1;
        }
    }

    let rmse = if total_pixels > 0 {
        (sq_err_sum / ((total_pixels * 4) as f64)).sqrt()
    } else {
        0.0
    };

    Ok(PngParityReport {
        width: w,
        height: h,
        total_pixels,
        diff_pixels,
        max_channel_diff,
        rmse,
    })
}
