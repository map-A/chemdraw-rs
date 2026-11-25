//! ChemDraw authentic template library registry and geometry generator.
//! Provides canonical topologies and vector graphics for ChemDraw template families
//! (Aromatics, Bicyclics, BioDraw, Anatomy, Animals, Labware Clipware, Functional Groups, etc.).

use super::canonical::StructurePrimitive;
use crate::export::svg::export_to_svg;
use crate::model::{BondType, ChemicalStyle, Molecule};
use crate::structures::assembly::PlacedStructureResult;
use flate2::read::DeflateDecoder;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::io::Read;
use std::sync::OnceLock;

/// Represents a single native ChemDraw template (either chemical molecule or vector graphics figure).
#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct TemplateItem {
    pub id: String,                 // e.g. "aromatics/1", "amino_acids/alanine"
    pub name: String,               // e.g. "Aromatics #1" or "L-Alanine"
    pub category: String,           // e.g. "Aromatics"
    pub category_slug: String,      // e.g. "aromatics"
    pub item_index: usize,          // 1-based index within category
    #[serde(default)]
    pub aliases: Vec<String>,       // e.g. ["benzene", "ph"]
    pub molecule: Molecule,         // Real Molecule with atoms, bonds, shapes
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub struct TemplateCategory {
    pub slug: String,
    pub name: String,
    pub count: usize,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct TemplateSummary {
    pub id: String,
    pub name: String,
    pub category: String,
    pub category_slug: String,
    pub atom_count: usize,
    pub bond_count: usize,
    pub shape_count: usize,
    pub is_chemical: bool,
}

impl TemplateItem {
    pub fn atom_count(&self) -> usize {
        self.molecule.atoms.len()
    }

    pub fn bond_count(&self) -> usize {
        self.molecule.bonds.len()
    }

    pub fn shape_count(&self) -> usize {
        self.molecule.shapes.len()
    }

    pub fn is_chemical(&self) -> bool {
        !self.molecule.atoms.is_empty()
    }

    pub fn summary(&self) -> TemplateSummary {
        TemplateSummary {
            id: self.id.clone(),
            name: self.name.clone(),
            category: self.category.clone(),
            category_slug: self.category_slug.clone(),
            atom_count: self.atom_count(),
            bond_count: self.bond_count(),
            shape_count: self.shape_count(),
            is_chemical: self.is_chemical(),
        }
    }

    /// Renders dynamic SVG using ChemDraw Bridge SVG engine
    pub fn to_svg(&self, style: Option<&ChemicalStyle>) -> String {
        let default_style = ChemicalStyle::default();
        let s = style.unwrap_or(&default_style);
        export_to_svg(&self.molecule, s)
    }

    /// Convert to StructurePrimitive for backwards-compatible 2-primitive placement
    pub fn to_structure_primitive(&self, bond_length: f32) -> Option<StructurePrimitive> {
        if !self.is_chemical() {
            return None;
        }
        let rel: Vec<[f32; 2]> = self.molecule.atoms.iter().map(|a| a.pos).collect();
        let id_map: HashMap<usize, usize> = self.molecule.atoms.iter().enumerate().map(|(i, a)| (a.id, i)).collect();
        let bonds: Vec<(usize, usize, BondType, Option<String>)> = self.molecule.bonds.iter().filter_map(|b| {
            let s = id_map.get(&b.source)?;
            let t = id_map.get(&b.target)?;
            Some((*s, *t, b.bond_type, b.double_position.clone()))
        }).collect();

        // Calculate scale factor if template bond length differs from target bond_length
        let scale = if !self.molecule.bonds.is_empty() {
            let mut total_len = 0.0f32;
            let mut count = 0usize;
            for b in &self.molecule.bonds {
                if let (Some(&si), Some(&ti)) = (id_map.get(&b.source), id_map.get(&b.target)) {
                    let p1 = rel[si];
                    let p2 = rel[ti];
                    let dx = p2[0] - p1[0];
                    let dy = p2[1] - p1[1];
                    let d = (dx * dx + dy * dy).sqrt();
                    if d > 1e-3 {
                        total_len += d;
                        count += 1;
                    }
                }
            }
            if count > 0 {
                let avg = total_len / (count as f32);
                bond_length / avg
            } else {
                1.0
            }
        } else {
            1.0
        };

        let scaled_rel = rel.into_iter().map(|p| [p[0] * scale, p[1] * scale]).collect();

        Some(StructurePrimitive {
            id: format!("template_{}", self.id.replace('/', "_")),
            name: self.name.clone(),
            category: self.category.clone(),
            relative_positions: scaled_rel,
            bonds,
            default_attach_idx: Some(0),
        })
    }
}

/// Stamps a template independently into target molecule at coordinates `at`, with optional rotation `angle_rad` and `scale`.
/// Guarantees that target molecule's existing topology is untouched (non-destructive independent fragment).
pub fn stamp_template_to_molecule(
    mol: &mut Molecule,
    template: &TemplateItem,
    at: [f32; 2],
    angle_rad: f32,
    scale: f32,
) -> PlacedStructureResult {
    let cos_a = angle_rad.cos();
    let sin_a = angle_rad.sin();
    let s = if scale <= 0.0 { 1.0 } else { scale };

    let mut id_map = HashMap::new();
    let mut new_atom_ids = Vec::with_capacity(template.molecule.atoms.len());
    let mut new_bond_ids = Vec::with_capacity(template.molecule.bonds.len());

    // 1. Transform and insert atoms
    for atom in &template.molecule.atoms {
        let sx = atom.pos[0] * s;
        let sy = atom.pos[1] * s;
        let rx = sx * cos_a - sy * sin_a;
        let ry = sx * sin_a + sy * cos_a;
        let final_pos = [at[0] + rx, at[1] + ry];

        let new_id = mol.add_atom(atom.element.clone(), final_pos);
        if let Some(target_atom) = mol.get_atom_mut(new_id) {
            target_atom.charge = atom.charge;
            target_atom.custom_label = atom.custom_label.clone();
            target_atom.explicit_hydrogens = atom.explicit_hydrogens;
        }
        id_map.insert(atom.id, new_id);
        new_atom_ids.push(new_id);
    }

    // 2. Transform and insert bonds
    for bond in &template.molecule.bonds {
        if let (Some(&new_src), Some(&new_tgt)) = (id_map.get(&bond.source), id_map.get(&bond.target)) {
            let new_bid = mol.add_bond(new_src, new_tgt, bond.bond_type);
            if let Some(target_bond) = mol.get_bond_mut(new_bid) {
                target_bond.double_position = bond.double_position.clone();
                target_bond.color = bond.color;
            }
            new_bond_ids.push(new_bid);
        }
    }

fn transform_svg_path_rust(
    d: &str,
    scale: f32,
    angle: f32,
    orig_min_x: f32,
    orig_min_y: f32,
    anchor: [f32; 2],
) -> (String, [f32; 2], [f32; 2]) {
    let cos_a = angle.cos();
    let sin_a = angle.sin();
    let mut min_x = f32::INFINITY;
    let mut min_y = f32::INFINITY;
    let mut max_x = f32::NEG_INFINITY;
    let mut max_y = f32::NEG_INFINITY;

    let mut tokens = Vec::new();
    let mut cur_num = String::new();
    let mut cur_cmd = None;
    let mut cmd_pts: Vec<(char, Vec<f32>)> = Vec::new();

    for ch in d.chars() {
        if ch.is_ascii_alphabetic() {
            if let Some(cmd) = cur_cmd {
                if !cur_num.is_empty() {
                    if let Ok(n) = cur_num.trim().parse::<f32>() {
                        tokens.push(n);
                    }
                    cur_num.clear();
                }
                cmd_pts.push((cmd, std::mem::take(&mut tokens)));
            }
            cur_cmd = Some(ch);
        } else if ch == ',' || ch.is_whitespace() {
            if !cur_num.is_empty() {
                if let Ok(n) = cur_num.trim().parse::<f32>() {
                    tokens.push(n);
                }
                cur_num.clear();
            }
        } else if ch == '-' {
            if !cur_num.is_empty() {
                if let Ok(n) = cur_num.trim().parse::<f32>() {
                    tokens.push(n);
                }
                cur_num.clear();
            }
            cur_num.push(ch);
        } else {
            cur_num.push(ch);
        }
    }
    if let Some(cmd) = cur_cmd {
        if !cur_num.is_empty() {
            if let Ok(n) = cur_num.trim().parse::<f32>() {
                tokens.push(n);
            }
        }
        cmd_pts.push((cmd, tokens));
    }

    let mut transformed_cmds: Vec<(char, Vec<[f32; 2]>)> = Vec::new();
    for (cmd, nums) in cmd_pts {
        let mut pts = Vec::new();
        let mut i = 0;
        while i + 1 < nums.len() {
            let x = nums[i];
            let y = nums[i + 1];
            let tx = orig_min_x + x;
            let ty = orig_min_y + y;
            let sx = tx * scale;
            let sy = ty * scale;
            let rx = sx * cos_a - sy * sin_a;
            let ry = sx * sin_a + sy * cos_a;
            let wx = anchor[0] + rx;
            let wy = anchor[1] + ry;
            min_x = min_x.min(wx);
            max_x = max_x.max(wx);
            min_y = min_y.min(wy);
            max_y = max_y.max(wy);
            pts.push([wx, wy]);
            i += 2;
        }
        transformed_cmds.push((cmd, pts));
    }

    if min_x.is_infinite() {
        min_x = anchor[0]; max_x = anchor[0];
        min_y = anchor[1]; max_y = anchor[1];
    }

    let mut out_d = String::new();
    for (cmd, pts) in transformed_cmds {
        out_d.push(cmd);
        out_d.push(' ');
        for (idx, pt) in pts.iter().enumerate() {
            if idx > 0 {
                out_d.push_str(", ");
            }
            let lx = pt[0] - min_x;
            let ly = pt[1] - min_y;
            out_d.push_str(&format!("{:.2} {:.2}", lx, ly));
        }
        out_d.push(' ');
    }

    (out_d.trim().to_string(), [min_x, min_y], [max_x, max_y])
}

    // 3. Transform and insert vector shapes
    for shape in &template.molecule.shapes {
        let mut new_shape = shape.clone();
        new_shape.id = mol.shapes.len() + 1;

        if let Some(ref d) = shape.svg_path {
            let orig_min_x = shape.start_pos[0].min(shape.end_pos[0]);
            let orig_min_y = shape.start_pos[1].min(shape.end_pos[1]);
            let (new_d, new_start, new_end) = transform_svg_path_rust(d, s, angle_rad, orig_min_x, orig_min_y, at);
            new_shape.start_pos = new_start;
            new_shape.end_pos = new_end;
            new_shape.svg_path = Some(new_d);
        } else {
            let s1x = shape.start_pos[0] * s;
            let s1y = shape.start_pos[1] * s;
            let r1x = s1x * cos_a - s1y * sin_a;
            let r1y = s1x * sin_a + s1y * cos_a;
            new_shape.start_pos = [at[0] + r1x, at[1] + r1y];

            let s2x = shape.end_pos[0] * s;
            let s2y = shape.end_pos[1] * s;
            let r2x = s2x * cos_a - s2y * sin_a;
            let r2y = s2x * sin_a + s2y * cos_a;
            new_shape.end_pos = [at[0] + r2x, at[1] + r2y];
        }

        mol.shapes.push(new_shape);
    }

    // 4. Transform and insert texts
    for text in &template.molecule.texts {
        let mut new_text = text.clone();
        new_text.id = mol.texts.len() + 1;
        let tx = text.pos[0] * s;
        let ty = text.pos[1] * s;
        let rtx = tx * cos_a - ty * sin_a;
        let rty = tx * sin_a + ty * cos_a;
        new_text.pos = [at[0] + rtx, at[1] + rty];
        mol.texts.push(new_text);
    }

    // 5. Merge color table
    for col in &template.molecule.color_table {
        if !mol.color_table.iter().any(|c| (c[0] - col[0]).abs() < 1e-3 && (c[1] - col[1]).abs() < 1e-3 && (c[2] - col[2]).abs() < 1e-3) {
            mol.color_table.push(*col);
        }
    }

    PlacedStructureResult {
        new_atom_ids,
        new_bond_ids,
        modified_bond_ids: Vec::new(),
    }
}

// Built-in binary templates registry storage
struct TemplateRegistry {
    templates: Vec<TemplateItem>,
    categories: Vec<TemplateCategory>,
    id_map: HashMap<String, usize>,
}

static REGISTRY: OnceLock<TemplateRegistry> = OnceLock::new();

fn get_registry() -> &'static TemplateRegistry {
    REGISTRY.get_or_init(|| {
        const BIN_BYTES: &[u8] = include_bytes!("../../resources/builtin_templates.bin");
        if BIN_BYTES.is_empty() {
            return TemplateRegistry {
                templates: Vec::new(),
                categories: Vec::new(),
                id_map: HashMap::new(),
            };
        }
        let mut decoder = DeflateDecoder::new(BIN_BYTES);
        let mut decompressed = Vec::new();
        decoder.read_to_end(&mut decompressed).expect("Failed to decompress builtin_templates.bin");
        let templates: Vec<TemplateItem> = serde_json::from_slice(&decompressed).expect("Failed to deserialize builtin_templates.bin");

        let mut id_map = HashMap::new();
        let mut cat_map: HashMap<String, (String, usize)> = HashMap::new();

        for (idx, tmpl) in templates.iter().enumerate() {
            id_map.entry(tmpl.id.to_lowercase()).or_insert(idx);
            id_map.entry(tmpl.id.replace('/', ":").to_lowercase()).or_insert(idx);
            id_map.entry(format!("template_{}", tmpl.id.replace('/', "_")).to_lowercase()).or_insert(idx);
            id_map.entry(tmpl.name.to_lowercase()).or_insert(idx);

            for alias in &tmpl.aliases {
                id_map.entry(alias.to_lowercase()).or_insert(idx);
                id_map.entry(format!("template_{}", alias).to_lowercase()).or_insert(idx);
            }

            let entry = cat_map.entry(tmpl.category_slug.clone()).or_insert_with(|| (tmpl.category.clone(), 0));
            entry.1 += 1;
        }

        let mut categories = Vec::new();
        for (slug, (name, count)) in cat_map {
            categories.push(TemplateCategory { slug, name, count });
        }
        categories.sort_by(|a, b| a.slug.cmp(&b.slug));

        TemplateRegistry {
            templates,
            categories,
            id_map,
        }
    })
}

/// Retrieves a template item by ID, alias, or human-readable name.
pub fn get_template(id_or_alias: &str) -> Option<&'static TemplateItem> {
    let reg = get_registry();
    let key = id_or_alias.trim().to_lowercase();
    let stripped = key.strip_prefix("template_").unwrap_or(&key);

    if let Some(&idx) = reg.id_map.get(&key) {
        return reg.templates.get(idx);
    }
    if let Some(&idx) = reg.id_map.get(stripped) {
        return reg.templates.get(idx);
    }
    None
}

/// Lists all template categories.
pub fn list_template_categories() -> Vec<TemplateCategory> {
    let reg = get_registry();
    if reg.categories.is_empty() {
        // Fallback default list if binary not yet compiled
        return vec![
            TemplateCategory { slug: "aromatics".into(), name: "Aromatics".into(), count: 42 },
            TemplateCategory { slug: "bicyclics".into(), name: "Bicyclics".into(), count: 25 },
            TemplateCategory { slug: "amino_acids".into(), name: "Amino Acids".into(), count: 20 },
            TemplateCategory { slug: "cycloalkanes".into(), name: "Cycloalkanes".into(), count: 24 },
            TemplateCategory { slug: "functional_groups".into(), name: "Functional Groups".into(), count: 30 },
            TemplateCategory { slug: "hexoses".into(), name: "Hexoses".into(), count: 54 },
            TemplateCategory { slug: "metallocenes".into(), name: "Metallocenes".into(), count: 10 },
            TemplateCategory { slug: "supramolecules".into(), name: "Supramolecules".into(), count: 30 },
            TemplateCategory { slug: "clipware_part_1".into(), name: "Clipware, part 1".into(), count: 45 },
            TemplateCategory { slug: "shapes".into(), name: "Shapes".into(), count: 35 },
        ];
    }
    reg.categories.clone()
}

/// Lists available template category name strings.
pub fn list_template_category_names() -> Vec<String> {
    list_template_categories().into_iter().map(|c| c.name).collect()
}

/// Lists all templates, optionally filtered by category slug.
pub fn list_templates_in_category(category_slug: Option<&str>) -> Vec<&'static TemplateItem> {
    let reg = get_registry();
    match category_slug {
        Some(slug) => {
            let s = slug.trim().to_lowercase();
            reg.templates.iter().filter(|t| t.category_slug == s || t.category.to_lowercase() == s).collect()
        }
        None => reg.templates.iter().collect(),
    }
}

/// Searches templates matching keyword in id, name, or aliases.
pub fn search_templates(query: &str) -> Vec<&'static TemplateItem> {
    let reg = get_registry();
    let q = query.trim().to_lowercase();
    if q.is_empty() {
        return reg.templates.iter().collect();
    }
    reg.templates.iter().filter(|t| {
        t.id.to_lowercase().contains(&q)
            || t.name.to_lowercase().contains(&q)
            || t.category.to_lowercase().contains(&q)
            || t.aliases.iter().any(|a| a.to_lowercase().contains(&q))
    }).collect()
}

/// Retrieves a registered template primitive by identifier.
/// First checks fast-path canonical primitives, then falls back to full built-in registry.
pub fn get_template_primitive(id: &str, bond_length: f32) -> Option<StructurePrimitive> {
    let key = id.trim().to_lowercase();
    let key = key.strip_prefix("template_").unwrap_or(&key);

    match key {
        // --- Functional Groups & Common Substituents ---
        "phenyl" | "ph" => {
            let mut prim = super::canonical::generate_canonical_ring(
                super::canonical::RingToolKind::Benzene,
                bond_length,
            );
            prim.id = "template_phenyl".to_string();
            prim.name = "Phenyl (-Ph)".to_string();
            prim.category = "Functional Groups".to_string();
            prim.default_attach_idx = Some(0);
            Some(prim)
        }
        "tertbutyl" | "tbu" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],
                [0.0, -bond_length],
                [bond_length * cos30, bond_length * sin30],
                [-bond_length * cos30, bond_length * sin30],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
                (0, 3, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_tertbutyl".to_string(),
                name: "tert-Butyl (-tBu)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "isopropyl" | "ipr" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],
                [bond_length * cos30, -bond_length * sin30],
                [-bond_length * cos30, -bond_length * sin30],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_isopropyl".to_string(),
                name: "Isopropyl (-iPr)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "acetyl" | "ac" => {
            let cos30 = (std::f32::consts::PI / 6.0).cos();
            let sin30 = (std::f32::consts::PI / 6.0).sin();
            let rel = vec![
                [0.0, 0.0],                                  // C(=O)
                [-bond_length * cos30, bond_length * sin30], // =O
                [bond_length * cos30, bond_length * sin30],  // -CH3
            ];
            let bonds = vec![
                (0, 1, BondType::Double, Some("Right".to_string())),
                (0, 2, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_acetyl".to_string(),
                name: "Acetyl (-Ac)".to_string(),
                category: "Functional Groups".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "adamantane" => {
            let d = bond_length * 0.7;
            let rel = vec![
                [0.0, -d * 1.5],          // 0: top bridgehead
                [-d, -d * 0.7],           // 1
                [d, -d * 0.7],            // 2
                [0.0, 0.0],               // 3: center bridgehead
                [-d * 1.4, d * 0.4],      // 4
                [d * 1.4, d * 0.4],       // 5
                [-d * 0.7, d * 1.4],      // 6
                [d * 0.7, d * 1.4],       // 7
                [0.0, d * 0.8],           // 8: bottom bridgehead
                [0.0, -d * 0.5],          // 9
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (0, 2, BondType::Single, None),
                (0, 9, BondType::Single, None),
                (1, 4, BondType::Single, None),
                (2, 5, BondType::Single, None),
                (3, 4, BondType::Single, None),
                (3, 5, BondType::Single, None),
                (3, 8, BondType::Single, None),
                (4, 6, BondType::Single, None),
                (5, 7, BondType::Single, None),
                (6, 8, BondType::Single, None),
                (7, 8, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_adamantane".to_string(),
                name: "Adamantane".to_string(),
                category: "Bicyclics".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "cubane" => {
            let d = bond_length * 0.7;
            let rel = vec![
                [-d, -d], [d, -d], [d, d], [-d, d],
                [-d * 0.5, -d * 1.4], [d * 1.4, -d * 0.5], [d * 0.5, d * 1.4], [-d * 1.4, d * 0.5],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (1, 2, BondType::Single, None),
                (2, 3, BondType::Single, None),
                (3, 0, BondType::Single, None),
                (4, 5, BondType::Single, None),
                (5, 6, BondType::Single, None),
                (6, 7, BondType::Single, None),
                (7, 4, BondType::Single, None),
                (0, 4, BondType::Single, None),
                (1, 5, BondType::Single, None),
                (2, 6, BondType::Single, None),
                (3, 7, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_cubane".to_string(),
                name: "Cubane".to_string(),
                category: "Bicyclics".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "norbornane" => {
            let d = bond_length * 0.7;
            let rel = vec![
                [-d, 0.0], [0.0, -d * 0.8], [d, 0.0],
                [d * 0.6, d * 0.8], [-d * 0.6, d * 0.8],
                [0.0, 0.3 * d], [0.0, 0.9 * d],
            ];
            let bonds = vec![
                (0, 1, BondType::Single, None),
                (1, 2, BondType::Single, None),
                (2, 3, BondType::Single, None),
                (3, 4, BondType::Single, None),
                (4, 0, BondType::Single, None),
                (0, 5, BondType::Single, None),
                (2, 5, BondType::Single, None),
            ];
            Some(StructurePrimitive {
                id: "template_norbornane".to_string(),
                name: "Norbornane".to_string(),
                category: "Bicyclics".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "ferrocene" => {
            let r = bond_length * 0.7;
            let mut rel = Vec::with_capacity(11);
            rel.push([0.0, 0.0]); // Fe metal center (atom 0)
            for i in 0..5 {
                let th = (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * th.cos(), r * th.sin() - bond_length * 0.4]);
            }
            for i in 0..5 {
                let th = (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * th.cos(), r * th.sin() + bond_length * 0.4]);
            }
            let mut bonds = Vec::new();
            for i in 1..=5 {
                let next = if i == 5 { 1 } else { i + 1 };
                bonds.push((i, next, BondType::Single, None));
                bonds.push((0, i, BondType::Dative, None));
            }
            for i in 6..=10 {
                let next = if i == 10 { 6 } else { i + 1 };
                bonds.push((i, next, BondType::Single, None));
                bonds.push((0, i, BondType::Dative, None));
            }
            Some(StructurePrimitive {
                id: "template_ferrocene".to_string(),
                name: "Ferrocene".to_string(),
                category: "Metallocenes".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        "fullerene_c20" | "c20" => {
            let r = bond_length * 1.4;
            let mut rel = Vec::with_capacity(20);
            for i in 0..5 {
                let th = (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 0.45 * th.cos(), r * 0.45 * th.sin()]);
            }
            for i in 0..5 {
                let th = (i as f32) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 0.8 * th.cos(), r * 0.8 * th.sin()]);
            }
            for i in 0..5 {
                let th = (i as f32 + 0.5) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 1.15 * th.cos(), r * 1.15 * th.sin()]);
            }
            for i in 0..5 {
                let th = (i as f32 + 0.5) * (2.0 * std::f32::consts::PI / 5.0) - std::f32::consts::FRAC_PI_2;
                rel.push([r * 1.45 * th.cos(), r * 1.45 * th.sin()]);
            }
            let mut bonds = Vec::new();
            for i in 0..5 {
                bonds.push((i, (i + 1) % 5, BondType::Single, None));
                bonds.push((i, i + 5, BondType::Single, None));
                bonds.push((i + 5, i + 10, BondType::Single, None));
                bonds.push((i + 10, (i + 1) % 5 + 5, BondType::Single, None));
                bonds.push((i + 10, i + 15, BondType::Single, None));
                bonds.push((i + 15, (i + 1) % 5 + 15, BondType::Single, None));
            }
            Some(StructurePrimitive {
                id: "template_fullerene_c20".to_string(),
                name: "Fullerene C20 Cage".to_string(),
                category: "Supramolecules".to_string(),
                relative_positions: rel,
                bonds,
                default_attach_idx: Some(0),
            })
        }
        // Dynamic registry fallback for any of the 868 ChemDraw native templates
        _ => {
            get_template(key).and_then(|t| t.to_structure_primitive(bond_length))
        }
    }
}
