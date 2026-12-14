//! AI-Native Reaction Semantics Inference & Coordinate-Free Declarative Pathway Layout

use crate::properties::calculate_chemical_properties_precise;
use crate::smiles::{molecule_to_smiles, smiles_to_molecule};
use chemdraw_xcdx::{
    ArrowType, DeclarativeMoleculeSpec, DeclarativeReactionStepSpec, FragmentPropertySummary,
    GraphicEntity, Selectable, TextSpan, XcdxDocument, XcdxError, XcdxFragment, XcdxGraphicNode,
    XcdxProperties, XcdxReactionStep, XcdxReactions, XcdxSceneGraphics, XcdxTopology,
    compute_molecule_tight_bbox,
};
use std::collections::{HashMap, HashSet};

fn extract_textbox_plain_text(tb: &GraphicEntity) -> String {
    if let GraphicEntity::TextBox { spans, .. } = tb {
        spans
            .iter()
            .map(|s| s.text.as_str())
            .collect::<Vec<_>>()
            .join("")
    } else {
        String::new()
    }
}

/// Automatically infer reaction steps (`reactants -> [reagents/enzymes] -> products`)
/// from spatial relationships between `GraphicEntity::Arrow`, `XcdxFragment`s, `TextBox`es, and `Curve`s.
pub fn infer_reactions_from_scene(
    topology: &XcdxTopology,
    graphics: &XcdxSceneGraphics,
    _properties: &XcdxProperties,
) -> XcdxReactions {
    let mut steps = Vec::new();
    let mut step_counter = 1usize;

    struct SpeciesEntry {
        frag_idx: usize,
        center: [f32; 2],
        smiles: String,
    }
    let mut species_list: Vec<SpeciesEntry> = Vec::new();
    for frag in &topology.fragments {
        let mol = &frag.molecule;
        let mut visited: HashSet<usize> = HashSet::new();
        for atom in &mol.atoms {
            if !visited.insert(atom.id) {
                continue;
            }
            let (comp_atoms, comp_bonds) = mol.get_connected_fragment(Some(atom.id), None);
            for &aid in &comp_atoms {
                visited.insert(aid);
            }
            let sub = mol.extract_subgraph(&comp_atoms, &comp_bonds);
            if sub.atoms.is_empty() {
                continue;
            }
            let mut min_x = f32::INFINITY;
            let mut min_y = f32::INFINITY;
            let mut max_x = f32::NEG_INFINITY;
            let mut max_y = f32::NEG_INFINITY;
            for a in &sub.atoms {
                min_x = min_x.min(a.pos[0]);
                min_y = min_y.min(a.pos[1]);
                max_x = max_x.max(a.pos[0]);
                max_y = max_y.max(a.pos[1]);
            }
            let smiles = molecule_to_smiles(&sub);
            species_list.push(SpeciesEntry {
                frag_idx: frag.fragment_index,
                center: [(min_x + max_x) * 0.5, (min_y + max_y) * 0.5],
                smiles,
            });
        }
    }

    for node in &graphics.nodes {
        let (arrow_id, start, end) = match &node.entity {
            GraphicEntity::Arrow { id, start, end, .. } => (*id, *start, *end),
            _ => continue,
        };

        let vx = end[0] - start[0];
        let vy = end[1] - start[1];
        let arrow_len = vx.hypot(vy);
        if arrow_len < 6.0 {
            continue;
        }
        let ux = vx / arrow_len;
        let uy = vy / arrow_len;
        let nx = -uy;
        let ny = ux;

        let search_reach = (arrow_len * 1.8).max(140.0);
        let lateral_tol = (arrow_len * 0.95).max(85.0);

        let mut reactant_candidates: Vec<(f32, usize)> = Vec::new();
        let mut product_candidates: Vec<(f32, usize)> = Vec::new();

        for (sidx, sp) in species_list.iter().enumerate() {
            let rel_s_x = sp.center[0] - start[0];
            let rel_s_y = sp.center[1] - start[1];
            let along_from_start = rel_s_x * ux + rel_s_y * uy;
            let perp = (rel_s_x * nx + rel_s_y * ny).abs();

            if perp > lateral_tol {
                continue;
            }

            if along_from_start <= arrow_len * 0.25 && along_from_start >= -search_reach {
                let dist = (sp.center[0] - start[0]).hypot(sp.center[1] - start[1]);
                reactant_candidates.push((dist, sidx));
            } else if along_from_start >= arrow_len * 0.75
                && (along_from_start - arrow_len) <= search_reach
            {
                let dist = (sp.center[0] - end[0]).hypot(sp.center[1] - end[1]);
                product_candidates.push((dist, sidx));
            }
        }

        reactant_candidates.sort_by(|a, b| a.0.total_cmp(&b.0));
        product_candidates.sort_by(|a, b| a.0.total_cmp(&b.0));

        let filter_cluster = |cands: &[(f32, usize)]| -> Vec<usize> {
            let Some(&(best_d, _)) = cands.first() else {
                return Vec::new();
            };
            let cutoff = (best_d + 55.0).min(search_reach);
            cands
                .iter()
                .filter(|&&(d, _)| d <= cutoff)
                .map(|&(_, idx)| idx)
                .collect()
        };

        let r_species = filter_cluster(&reactant_candidates);
        let p_species = filter_cluster(&product_candidates);

        let mut reactant_fragment_indices: Vec<usize> = r_species
            .iter()
            .map(|&si| species_list[si].frag_idx)
            .collect();
        reactant_fragment_indices.sort_unstable();
        reactant_fragment_indices.dedup();

        let mut product_fragment_indices: Vec<usize> = p_species
            .iter()
            .map(|&si| species_list[si].frag_idx)
            .collect();
        product_fragment_indices.sort_unstable();
        product_fragment_indices.dedup();

        let reactant_smiles: Vec<String> = r_species
            .iter()
            .map(|&si| species_list[si].smiles.clone())
            .filter(|s| !s.is_empty())
            .collect();
        let product_smiles: Vec<String> = p_species
            .iter()
            .map(|&si| species_list[si].smiles.clone())
            .filter(|s| !s.is_empty())
            .collect();

        // Associate nearby reagent / enzyme text boxes positioned along the arrow shaft
        let mut reagent_text_ids = Vec::new();
        let mut reagent_labels = Vec::new();
        for tb in &graphics.text_boxes {
            let b = tb.bounding_box();
            let tc = [(b[0] + b[2]) * 0.5, (b[1] + b[3]) * 0.5];
            let rx = tc[0] - start[0];
            let ry = tc[1] - start[1];
            let along = rx * ux + ry * uy;
            let perp = (rx * nx + ry * ny).abs();
            if along >= -20.0 && along <= arrow_len + 20.0 && perp <= 68.0 {
                let txt = extract_textbox_plain_text(tb).trim().to_string();
                if !txt.is_empty() {
                    reagent_text_ids.push(tb.entity_id());
                    reagent_labels.push(txt);
                }
            }
        }

        // Associate cofactor / electron-pushing curved arrows near the reaction shaft
        let mut cofactor_curve_ids = Vec::new();
        for gnode in &graphics.nodes {
            if let GraphicEntity::Curve { id, arrow_head, .. } = &gnode.entity {
                if !arrow_head {
                    continue;
                }
                let b = gnode.bbox;
                let cc = [(b[0] + b[2]) * 0.5, (b[1] + b[3]) * 0.5];
                let rx = cc[0] - start[0];
                let ry = cc[1] - start[1];
                let along = rx * ux + ry * uy;
                let perp = (rx * nx + ry * ny).abs();
                if along >= -30.0 && along <= arrow_len + 30.0 && perp <= 80.0 {
                    cofactor_curve_ids.push(*id);
                }
            }
        }

        steps.push(XcdxReactionStep {
            id: step_counter,
            arrow_id,
            reactant_fragment_indices,
            product_fragment_indices,
            reactant_smiles,
            product_smiles,
            reagent_text_ids,
            reagent_labels,
            cofactor_curve_ids,
        });
        step_counter += 1;
    }

    XcdxReactions {
        layout_mode: "resolved".to_string(),
        steps,
        declarative_molecules: Vec::new(),
        declarative_steps: Vec::new(),
    }
}

/// Build a complete, laid-out `XcdxDocument` from coordinate-free AI declarative SMILES & reaction steps!
pub fn compose_from_declarative(
    title: &str,
    molecules: &[DeclarativeMoleculeSpec],
    steps: &[DeclarativeReactionStepSpec],
) -> Result<XcdxDocument, XcdxError> {
    let mut doc = XcdxDocument::default();
    doc.document.title = title.to_string();

    let mut key_to_frag_idx: HashMap<String, usize> = HashMap::new();
    let mut next_entity_id: usize = 1000;

    let mut cursor_x = 64.0f32;
    let base_y = 220.0f32;

    // Helper to ensure a molecule is placed and return its fragment index & right-most x
    let mut placed_bounds: HashMap<String, [f32; 4]> = HashMap::new();
    let mol_lookup: HashMap<&str, &DeclarativeMoleculeSpec> =
        molecules.iter().map(|m| (m.key.as_str(), m)).collect();

    let mut place_mol_at = |key: &str,
                            x: f32,
                            y: f32,
                            doc: &mut XcdxDocument,
                            next_id: &mut usize|
     -> Result<(usize, [f32; 4]), XcdxError> {
        if let Some(&idx) = key_to_frag_idx.get(key) {
            let b = doc.topology.fragments[idx].bbox;
            return Ok((idx, b));
        }
        let spec = mol_lookup.get(key).ok_or_else(|| {
            XcdxError::Conversion(format!("Unknown declarative molecule key: '{}'", key))
        })?;
        let mut mol = smiles_to_molecule(&spec.smiles, [x, y]).map_err(|e| {
            XcdxError::Conversion(format!("Invalid SMILES '{}': {}", spec.smiles, e))
        })?;

        // Reassign unique IDs across fragments
        let mut id_map = HashMap::new();
        for atom in &mut mol.atoms {
            let old = atom.id;
            atom.id = *next_id;
            *next_id += 1;
            id_map.insert(old, atom.id);
        }
        for bond in &mut mol.bonds {
            bond.id = *next_id;
            *next_id += 1;
            if let Some(&ns) = id_map.get(&bond.source) {
                bond.source = ns;
            }
            if let Some(&nt) = id_map.get(&bond.target) {
                bond.target = nt;
            }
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
        }
        if !min_x.is_finite() {
            min_x = x;
            max_x = x + 30.0;
            min_y = y;
            max_y = y + 20.0;
        }
        // Align left edge to `x` and vertical center to `y`
        let dx = x - min_x;
        let dy = y - (min_y + max_y) * 0.5;
        for a in &mut mol.atoms {
            a.pos[0] += dx;
            a.pos[1] += dy;
        }
        let bbox = [min_x + dx, min_y + dy, max_x + dx, max_y + dy];

        if let Some(ref label_txt) = spec.label {
            let tb_id = *next_id;
            *next_id += 1;
            let cx = (bbox[0] + bbox[2]) * 0.5;
            let ty = bbox[3] + 18.0;
            doc.graphics.text_boxes.push(GraphicEntity::TextBox {
                id: tb_id,
                pos: [cx, ty],
                spans: vec![TextSpan {
                    text: label_txt.clone(),
                    font_family: Some("Arial".to_string()),
                    font_size: 10.0,
                    is_subscript: false,
                    is_superscript: false,
                    is_bold: true,
                    is_italic: false,
                    is_underline: false,
                    color_idx: Some(0),
                }],
                bounding_box: Some([cx - 30.0, ty - 8.0, cx + 30.0, ty + 6.0]),
                justification: Some("Center".to_string()),
                rotation_deg: 0.0,
                line_height_pt: None,
                max_width: None,
            });
        }

        let idx = doc.topology.fragments.len();
        let frag_id = *next_id;
        *next_id += 1;
        doc.topology.fragments.push(XcdxFragment {
            fragment_id: frag_id,
            fragment_index: idx,
            bbox,
            molecule: mol,
        });
        key_to_frag_idx.insert(key.to_string(), idx);
        placed_bounds.insert(key.to_string(), bbox);
        Ok((idx, bbox))
    };

    if steps.is_empty() {
        for m in molecules {
            let (_, bbox) = place_mol_at(&m.key, cursor_x, base_y, &mut doc, &mut next_entity_id)?;
            cursor_x = bbox[2] + 60.0;
        }
    } else {
        for step in steps {
            let mut right_edge = cursor_x;
            for rkey in &step.reactants {
                let (_, bbox) =
                    place_mol_at(rkey, right_edge, base_y, &mut doc, &mut next_entity_id)?;
                right_edge = right_edge.max(bbox[2]) + 28.0;
            }

            let arrow_start_x = right_edge + 8.0;
            let arrow_len = 84.0f32;
            let arrow_end_x = arrow_start_x + arrow_len;
            let arrow_id = next_entity_id;
            next_entity_id += 1;

            let arrow_entity = GraphicEntity::Arrow {
                id: arrow_id,
                start: [arrow_start_x, base_y],
                end: [arrow_end_x, base_y],
                arrow_type: ArrowType::Full,
                head_size: 8.0,
                stroke_width: 1.0,
                dashed: false,
                color_idx: Some(0),
                fill_color_idx: Some(0),
                shaft_spacing: None,
                head_width: None,
                head_center_size: None,
                center: None,
                angular_size: None,
            };
            doc.graphics.nodes.push(XcdxGraphicNode {
                id: arrow_id,
                z_index: next_entity_id,
                bbox: arrow_entity.bounding_box(),
                resolved_stroke_hex: Some("#000000".to_string()),
                resolved_fill_hex: Some("#000000".to_string()),
                asset_path: None,
                entity: arrow_entity,
            });

            if !step.reagents_above.is_empty() {
                let tb_id = next_entity_id;
                next_entity_id += 1;
                let mid_x = (arrow_start_x + arrow_end_x) * 0.5;
                let txt = step.reagents_above.join(", ");
                doc.graphics.text_boxes.push(GraphicEntity::TextBox {
                    id: tb_id,
                    pos: [mid_x, base_y - 12.0],
                    spans: vec![TextSpan::plain(txt)],
                    bounding_box: Some([arrow_start_x, base_y - 24.0, arrow_end_x, base_y - 6.0]),
                    justification: Some("Center".to_string()),
                    rotation_deg: 0.0,
                    line_height_pt: None,
                    max_width: None,
                });
            }

            if !step.conditions_below.is_empty() {
                let tb_id = next_entity_id;
                next_entity_id += 1;
                let mid_x = (arrow_start_x + arrow_end_x) * 0.5;
                let txt = step.conditions_below.join(", ");
                doc.graphics.text_boxes.push(GraphicEntity::TextBox {
                    id: tb_id,
                    pos: [mid_x, base_y + 16.0],
                    spans: vec![TextSpan::plain(txt)],
                    bounding_box: Some([arrow_start_x, base_y + 6.0, arrow_end_x, base_y + 24.0]),
                    justification: Some("Center".to_string()),
                    rotation_deg: 0.0,
                    line_height_pt: None,
                    max_width: None,
                });
            }

            cursor_x = arrow_end_x + 32.0;
            for pkey in &step.products {
                let (_, bbox) =
                    place_mol_at(pkey, cursor_x, base_y, &mut doc, &mut next_entity_id)?;
                cursor_x = cursor_x.max(bbox[2]) + 36.0;
            }
        }
    }

    // Expand page width automatically if pathway exceeds default 540 pt
    if cursor_x + 40.0 > doc.document.page.width {
        let w = (cursor_x + 40.0).ceil();
        doc.document.page.width = w;
        doc.document.page.bounds[2] = w;
    }

    doc.sync_id_counters();
    refresh_xcdx_derived_metadata(&mut doc);
    Ok(doc)
}

/// Recompute fragment tight bboxes, exact IUPAC chemical properties, SMILES, and AI reaction steps on `XcdxDocument`.
pub fn refresh_xcdx_derived_metadata(doc: &mut XcdxDocument) {
    let mut summaries = Vec::with_capacity(doc.topology.fragments.len());
    for (idx, frag) in doc.topology.fragments.iter_mut().enumerate() {
        frag.fragment_index = idx;
        frag.bbox = compute_molecule_tight_bbox(&frag.molecule);
        frag.molecule.bounding_box = Some(frag.bbox);
        let smiles = if !frag.molecule.atoms.is_empty() {
            molecule_to_smiles(&frag.molecule)
        } else {
            String::new()
        };
        let props = calculate_chemical_properties_precise(&frag.molecule);
        summaries.push(FragmentPropertySummary {
            fragment_id: frag.fragment_id,
            fragment_index: idx,
            smiles,
            formula: props.formula,
            molecular_weight: props.molecular_weight,
            monoisotopic_mass: props.exact_mass,
            atom_count: frag.molecule.atoms.len(),
            bond_count: frag.molecule.bonds.len(),
        });
    }
    for node in &mut doc.graphics.nodes {
        node.bbox = node.entity.bounding_box();
    }
    doc.properties = XcdxProperties {
        fragments: summaries,
    };
    doc.reactions = infer_reactions_from_scene(&doc.topology, &doc.graphics, &doc.properties);
}
