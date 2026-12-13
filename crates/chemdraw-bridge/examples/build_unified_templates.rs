//! Builds the unified lossless `CDXML` + pure-Rust `preview_svg` template assets for both:
//! 1. `crates/chemdraw-bridge/resources/builtin_templates.bin` (Rust & Python single source of truth)
//! 2. `plugins/{template_library,biodraw,accessories}/assets/templates/*.json`
//!    and `categories_index.json` (with native `<templategrid>` column counts and table header/spacer cells).
//!
//! Runs strictly with `CHEMDRAW_DISABLE_NATIVE_SDK=1` so every `preview_svg` and `Molecule`
//! is generated 100% by `chemdraw-bridge`'s pure-Rust algorithms.

use chemdraw_bridge::cdxml::parse_cdxml_document;
use chemdraw_bridge::model::Molecule;
use chemdraw_bridge::render::render_cdxml_document_to_svg;
use chemdraw_bridge::structures::TemplateItem;
use flate2::Compression;
use flate2::write::DeflateEncoder;
use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::io::Write;
use std::path::PathBuf;

#[derive(Debug, Deserialize)]
struct GoldenCatManifest {
    category: String,
    slug: String,
    num_columns: usize,
    #[allow(dead_code)]
    num_rows: usize,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct FrontendTemplateCell {
    #[serde(skip_serializing_if = "Option::is_none")]
    id: Option<String>,
    name: String,
    category: String,
    #[serde(skip_serializing_if = "Option::is_none")]
    cell_type: Option<String>, // "header" | "spacer" | None (normal template)
    #[serde(default)]
    is_figure: bool,
    #[serde(default)]
    atom_count: usize,
    #[serde(default)]
    bond_count: usize,
    #[serde(default)]
    shape_count: usize,
    #[serde(skip_serializing_if = "String::is_empty")]
    preview_svg: String,
    #[serde(skip_serializing_if = "String::is_empty")]
    cdxml: String,
    molecule: Molecule,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
struct CategoryIndexEntry {
    category: String,
    slug: String,
    domain: String,
    count: usize,
    grid_columns: usize,
    file: String,
}

fn domain_for_slug(slug: &str) -> &'static str {
    match slug {
        "advanced_biodraw"
        | "amino_acid_side_chains"
        | "amino_acids"
        | "anatomy"
        | "animals"
        | "bioart"
        | "bugs"
        | "dna_templates"
        | "microorganisms"
        | "organelles"
        | "polypeptides"
        | "rna_templates" => "biodraw",
        "bio_instruments" | "clipware_part_1" | "clipware_part_2" | "shapes" | "solvents" => {
            "accessories"
        }
        _ => "template_library",
    }
}

fn custom_aliases_map() -> HashMap<&'static str, Vec<&'static str>> {
    HashMap::from([
        ("aromatics/10", vec!["benzene", "ph", "phenyl"]),
        ("aromatics/1", vec!["cyclopropene"]),
        ("aromatics/2", vec!["cyclobutadiene"]),
        ("aromatics/3", vec!["cyclopentadiene"]),
        ("aromatics/4", vec!["fulvene"]),
        ("aromatics/5", vec!["tropylium"]),
        ("aromatics/18", vec!["naphthalene"]),
        ("aromatics/21", vec!["anthracene"]),
        ("aromatics/22", vec!["phenanthrene"]),
        ("aromatics/26", vec!["pyrene"]),
        ("aromatics/24", vec!["chrysene"]),
        ("aromatics/28", vec!["coronene"]),
        ("aromatics/39", vec!["fullerene_c60", "c60"]),
        ("bicyclics/1", vec!["norbornane"]),
        ("bicyclics/2", vec!["norbornene"]),
        ("bicyclics/3", vec!["norbornadiene"]),
        ("bicyclics/4", vec!["cubane"]),
        ("bicyclics/5", vec!["adamantane"]),
        ("bicyclics/6", vec!["bicyclo_2_2_2_octane"]),
        ("bicyclics/7", vec!["bicyclo_3_3_1_nonane"]),
        ("bicyclics/8", vec!["decalin"]),
        ("functional_groups/1", vec!["phenyl_fg", "ph_fg"]),
        ("functional_groups/2", vec!["tertbutyl", "tbu"]),
        ("functional_groups/3", vec!["isopropyl", "ipr"]),
        ("functional_groups/4", vec!["acetyl", "ac"]),
        ("functional_groups/5", vec!["carboxyl", "cooh"]),
        ("functional_groups/6", vec!["nitro", "no2"]),
        ("functional_groups/7", vec!["amino", "nh2"]),
        ("functional_groups/8", vec!["hydroxyl", "oh"]),
        ("functional_groups/9", vec!["methoxy", "ome"]),
        ("functional_groups/10", vec!["boc"]),
        ("functional_groups/11", vec!["fmoc"]),
        ("functional_groups/12", vec!["cbz"]),
        ("functional_groups/13", vec!["benzyl", "bn"]),
        ("functional_groups/14", vec!["tosyl", "ts"]),
        ("functional_groups/15", vec!["mesyl", "ms"]),
        ("functional_groups/16", vec!["triflyl", "otf"]),
        ("functional_groups/17", vec!["tbdms", "tbs"]),
        ("metallocenes/1", vec!["ferrocene"]),
        ("metallocenes/2", vec!["ruthenocene"]),
        ("metallocenes/3", vec!["osmocene"]),
        ("metallocenes/4", vec!["nickelocene"]),
        ("metallocenes/5", vec!["cobaltocene"]),
        ("amino_acids/1", vec!["alanine", "ala"]),
        ("amino_acids/2", vec!["arginine", "arg"]),
        ("amino_acids/3", vec!["asparagine", "asn"]),
        ("amino_acids/4", vec!["aspartic_acid", "asp"]),
        ("amino_acids/5", vec!["cysteine", "cys"]),
        ("amino_acids/6", vec!["glutamine", "gln"]),
        ("amino_acids/7", vec!["glutamic_acid", "glu"]),
        ("amino_acids/8", vec!["glycine", "gly"]),
        ("amino_acids/9", vec!["histidine", "his"]),
        ("amino_acids/10", vec!["isoleucine", "ile"]),
        ("amino_acids/11", vec!["leucine", "leu"]),
        ("amino_acids/12", vec!["lysine", "lys"]),
        ("amino_acids/13", vec!["methionine", "met"]),
        ("amino_acids/14", vec!["phenylalanine", "phe"]),
        ("amino_acids/15", vec!["proline", "pro"]),
        ("amino_acids/16", vec!["serine", "ser"]),
        ("amino_acids/17", vec!["threonine", "thr"]),
        ("amino_acids/18", vec!["tryptophan", "trp"]),
        ("amino_acids/19", vec!["tyrosine", "tyr"]),
        ("amino_acids/20", vec!["valine", "val"]),
        (
            "supramolecules/1",
            vec!["crown_ether_12_crown_4", "12_crown_4"],
        ),
        (
            "supramolecules/2",
            vec!["crown_ether_15_crown_5", "15_crown_5"],
        ),
        (
            "supramolecules/3",
            vec!["crown_ether_18_crown_6", "18_crown_6"],
        ),
        ("supramolecules/4", vec!["cryptand_222", "cryptand"]),
        ("supramolecules/8", vec!["fullerene_c60", "c60"]),
        ("supramolecules/9", vec!["fullerene_c70", "c70"]),
    ])
}

/// Strip print/boilerplate `<CDXML>` attributes (`MacPrintInfo`, `ChemProp*`, `DOCTYPE`) and `SupersededBy`
/// legacy fallback graphics so each embedded single-page `CDXML` is compact and 100% lossless.
fn compact_cdxml(header_prefix: &str, page_block: &str) -> String {
    let mut clean_header = String::with_capacity(header_prefix.len());
    for line in header_prefix.lines() {
        let trimmed = line.trim();
        if trimmed.starts_with("<!DOCTYPE")
            || trimmed.starts_with("MacPrintInfo=")
            || trimmed.starts_with("PrintMargins=")
            || trimmed.starts_with("WindowPosition=")
            || trimmed.starts_with("WindowSize=")
            || trimmed.starts_with("CreationProgram=")
            || trimmed.starts_with("ChemProp")
            || trimmed.starts_with("RxnAutonumber")
        {
            continue;
        }
        clean_header.push_str(line);
        clean_header.push('\n');
    }

    // Remove `<graphic ... SupersededBy="..." .../>` blocks from page_block to save hundreds of KB
    let mut clean_page = String::with_capacity(page_block.len());
    let mut cursor = 0usize;
    while let Some(rel) = page_block[cursor..].find("<graphic") {
        let g_start = cursor + rel;
        clean_page.push_str(&page_block[cursor..g_start]);
        if let Some(end_rel) = page_block[g_start..].find("/>") {
            let g_end = g_start + end_rel + 2;
            let tag_slice = &page_block[g_start..g_end];
            if !tag_slice.contains("SupersededBy=\"") {
                clean_page.push_str(tag_slice);
            }
            cursor = g_end;
        } else {
            clean_page.push_str(&page_block[g_start..]);
            cursor = page_block.len();
            break;
        }
    }
    if cursor < page_block.len() {
        clean_page.push_str(&page_block[cursor..]);
    }

    format!("{}{}</CDXML>", clean_header, clean_page)
}

fn split_full_cdxml_into_pages(full_cdxml: &str) -> (String, Vec<String>) {
    let first_page = full_cdxml.find("<page").unwrap_or(full_cdxml.len());
    let mut header = full_cdxml[..first_page].to_string();
    if let Some(tg_start) = header.find("<templategrid") {
        if let Some(tg_end_rel) = header[tg_start..].find("/>") {
            let tg_end = tg_start + tg_end_rel + 2;
            header.replace_range(tg_start..tg_end, "");
        }
    }

    let mut pages = Vec::new();
    let mut pos = first_page;
    while let Some(rel_start) = full_cdxml[pos..].find("<page") {
        let p_start = pos + rel_start;
        // Note: top-level <page> in .ctp never nests another <page> except inside <table>; handle depth safely:
        let mut search = p_start + 5;
        let mut depth = 1i32;
        let mut p_end = full_cdxml.len();
        while search < full_cdxml.len() {
            let next_open = full_cdxml[search..].find("<page");
            let next_close = full_cdxml[search..].find("</page>");
            match (next_open, next_close) {
                (Some(o), Some(c)) if o < c => {
                    // Verify `<page` is followed by whitespace or `>`
                    let after = full_cdxml
                        .as_bytes()
                        .get(search + o + 5)
                        .copied()
                        .unwrap_or(b' ');
                    if after.is_ascii_whitespace() || after == b'>' {
                        depth += 1;
                    }
                    search += o + 5;
                }
                (_, Some(c)) => {
                    depth -= 1;
                    search += c + 7;
                    if depth == 0 {
                        p_end = search;
                        break;
                    }
                }
                _ => break,
            }
        }
        pages.push(full_cdxml[p_start..p_end].to_string());
        pos = p_end;
    }
    (header, pages)
}

fn extract_attr<'a>(tag_str: &'a str, attr: &str) -> Option<&'a str> {
    let pat = format!("{}=\"", attr);
    let idx = tag_str.find(&pat)?;
    let rest = &tag_str[idx + pat.len()..];
    let end = rest.find('"')?;
    Some(&rest[..end])
}

fn extract_name_or_text(page_xml: &str) -> Option<String> {
    let mut from = 0usize;
    while let Some(rel) = page_xml[from..].find("<annotation") {
        let s = from + rel;
        let rest = &page_xml[s..];
        let Some(e) = rest.find('>') else { break };
        let tag = &rest[..e];
        if extract_attr(tag, "Keyword") == Some("Name") {
            if let Some(v) = extract_attr(tag, "Content") {
                let t = v.trim();
                if !t.is_empty() {
                    return Some(
                        t.replace("&amp;", "&")
                            .replace("&lt;", "<")
                            .replace("&gt;", ">")
                            .replace("&quot;", "\"")
                            .replace("&apos;", "'"),
                    );
                }
            }
        }
        from = s + e + 1;
    }
    None
}

fn extract_centered_chemical_molecule(doc: &chemdraw_bridge::model::CdxmlDocument) -> Molecule {
    let mut out = Molecule::new();
    let mut all_atoms = Vec::new();
    let mut all_bonds = Vec::new();
    let mut atom_offset = 0usize;

    for m in &doc.molecules {
        let mut local_map = HashMap::new();
        for a in &m.atoms {
            if !a.visible {
                continue;
            }
            atom_offset += 1;
            let new_id = atom_offset;
            local_map.insert(a.id, new_id);
            let mut ca = a.clone();
            ca.id = new_id;
            all_atoms.push(ca);
        }
        for b in &m.bonds {
            if let (Some(&ns), Some(&nt)) = (local_map.get(&b.source), local_map.get(&b.target)) {
                let mut cb = b.clone();
                cb.id = all_bonds.len() + 1;
                cb.source = ns;
                cb.target = nt;
                all_bonds.push(cb);
            }
        }
    }

    if !all_atoms.is_empty() {
        let mut min_x = f32::INFINITY;
        let mut max_x = f32::NEG_INFINITY;
        let mut min_y = f32::INFINITY;
        let mut max_y = f32::NEG_INFINITY;
        for a in &all_atoms {
            min_x = min_x.min(a.pos[0]);
            max_x = max_x.max(a.pos[0]);
            min_y = min_y.min(a.pos[1]);
            max_y = max_y.max(a.pos[1]);
        }
        let cx = (min_x + max_x) * 0.5;
        let cy = (min_y + max_y) * 0.5;
        for a in &mut all_atoms {
            a.pos = [
                ((a.pos[0] - cx) * 100.0).round() / 100.0,
                ((a.pos[1] - cy) * 100.0).round() / 100.0,
            ];
            a.label_bbox = None;
            a.label_pos = None;
        }
    }

    out.atoms = all_atoms;
    out.bonds = all_bonds;
    out.color_table = doc.color_table.clone();
    out
}

fn main() {
    unsafe {
        std::env::set_var("CHEMDRAW_DISABLE_NATIVE_SDK", "1");
    }

    let root_dir = PathBuf::from(env!("CARGO_MANIFEST_DIR")).join("../..");
    let cache_dir = root_dir.join("target/ctp_golden_cache");
    let index_bytes = fs::read(cache_dir.join("index.json")).expect("read index.json");
    let golden_cats: Vec<GoldenCatManifest> =
        serde_json::from_slice(&index_bytes).expect("parse index.json");

    let aliases_map = custom_aliases_map();
    let mut builtin_templates: Vec<TemplateItem> = Vec::new();
    let mut cat_index_entries: Vec<CategoryIndexEntry> = Vec::new();

    for gcat in &golden_cats {
        let full_path = cache_dir
            .join("cdxml")
            .join(format!("{}_full.cdxml", gcat.slug));
        let full_cdxml = fs::read_to_string(&full_path).expect("read _full.cdxml");
        let (header, raw_pages) = split_full_cdxml_into_pages(&full_cdxml);

        let is_table_header_cat = matches!(
            gcat.slug.as_str(),
            "hexoses" | "dna_templates" | "rna_templates"
        );

        let mut frontend_cells: Vec<FrontendTemplateCell> = Vec::new();
        let mut item_counter = 0usize;

        for page_xml in &raw_pages {
            let has_fragment = page_xml.contains("<fragment");
            let has_curve = page_xml.contains("<curve");
            let has_bioshape = page_xml.contains("<bioshape");
            let has_arrow = page_xml.contains("<arrow");
            let has_bracket = page_xml.contains("<bracket");
            let has_graphic = page_xml.contains("<graphic");
            let has_text = page_xml.contains("<t") && page_xml.contains("<s");

            let is_empty = !has_fragment
                && !has_curve
                && !has_bioshape
                && !has_arrow
                && !has_bracket
                && !has_graphic
                && !has_text;

            if is_empty {
                frontend_cells.push(FrontendTemplateCell {
                    id: None,
                    name: String::new(),
                    category: gcat.category.clone(),
                    cell_type: Some("spacer".to_string()),
                    is_figure: false,
                    atom_count: 0,
                    bond_count: 0,
                    shape_count: 0,
                    preview_svg: String::new(),
                    cdxml: String::new(),
                    molecule: Molecule::new(),
                });
                continue;
            }

            // Detect row/column header cells in Hexoses / DNA Templates / RNA Templates:
            // They have `<t>` (and optionally a plain rectangle box) with NO `<fragment>`, `<curve>`, `<bioshape>`, `<arrow>`.
            let is_header_cell =
                is_table_header_cat && !has_fragment && !has_curve && !has_bioshape && !has_arrow;

            let single_cdxml = compact_cdxml(&header, page_xml);
            let Ok(doc) = parse_cdxml_document(&single_cdxml) else {
                continue;
            };
            let preview_svg = render_cdxml_document_to_svg(&doc, true);

            if is_header_cell {
                let header_label = doc
                    .text_boxes
                    .iter()
                    .filter_map(|tb| match tb {
                        chemdraw_bridge::model::GraphicEntity::TextBox { spans, .. } => Some(
                            spans
                                .iter()
                                .map(|s| s.text.replace('\n', " ").replace("- ", "-"))
                                .collect::<String>(),
                        ),
                        _ => None,
                    })
                    .collect::<Vec<_>>()
                    .join(" ")
                    .trim()
                    .to_string();

                frontend_cells.push(FrontendTemplateCell {
                    id: None,
                    name: header_label,
                    category: gcat.category.clone(),
                    cell_type: Some("header".to_string()),
                    is_figure: false,
                    atom_count: 0,
                    bond_count: 0,
                    shape_count: 0,
                    preview_svg,
                    cdxml: String::new(),
                    molecule: Molecule::new(),
                });
                continue;
            }

            // Also skip pure text-only non-drawable cells in other categories (if any)
            if !has_fragment
                && !has_curve
                && !has_bioshape
                && !has_arrow
                && !has_bracket
                && !has_graphic
            {
                frontend_cells.push(FrontendTemplateCell {
                    id: None,
                    name: String::new(),
                    category: gcat.category.clone(),
                    cell_type: Some("spacer".to_string()),
                    is_figure: false,
                    atom_count: 0,
                    bond_count: 0,
                    shape_count: 0,
                    preview_svg: String::new(),
                    cdxml: String::new(),
                    molecule: Molecule::new(),
                });
                continue;
            }

            item_counter += 1;
            let item_id = format!("{}/{}", gcat.slug, item_counter);
            let mut name = extract_name_or_text(page_xml).unwrap_or_else(|| {
                // If standalone text exists inside a labeled template (e.g. Nanotubes `(12,0) Zigzag`, Hexoses `D-Glucose`, Amino Acids)
                let txt = doc
                    .text_boxes
                    .iter()
                    .filter_map(|tb| match tb {
                        chemdraw_bridge::model::GraphicEntity::TextBox { spans, .. } => Some(
                            spans
                                .iter()
                                .map(|s| s.text.replace('\n', " "))
                                .collect::<String>(),
                        ),
                        _ => None,
                    })
                    .find(|s| {
                        let t = s.trim();
                        !t.is_empty()
                            && !t.starts_with("Chemical Formula")
                            && !t.starts_with("Molecular Weight")
                    });
                txt.map(|s| s.trim().to_string())
                    .unwrap_or_else(|| format!("{} #{}", gcat.category, item_counter))
            });
            if gcat.slug == "cycloalkanes" && name.chars().all(|c| c.is_ascii_digit()) {
                name = format!("Cycloalkane ({}-Ring)", name);
            }

            let mol = extract_centered_chemical_molecule(&doc);
            let graphic_count = doc.graphics.len() + doc.text_boxes.len();
            let is_figure = mol.atoms.is_empty() || !doc.graphics.is_empty();

            let aliases: Vec<String> = aliases_map
                .get(item_id.as_str())
                .map(|v| v.iter().map(|s| s.to_string()).collect())
                .unwrap_or_default();

            frontend_cells.push(FrontendTemplateCell {
                id: Some(item_id.clone()),
                name: name.clone(),
                category: gcat.category.clone(),
                cell_type: None,
                is_figure,
                atom_count: mol.atoms.len(),
                bond_count: mol.bonds.len(),
                shape_count: graphic_count,
                preview_svg: preview_svg.clone(),
                cdxml: single_cdxml.clone(),
                molecule: mol.clone(),
            });

            builtin_templates.push(TemplateItem {
                id: item_id,
                name,
                category: gcat.category.clone(),
                category_slug: gcat.slug.clone(),
                item_index: item_counter,
                grid_columns: gcat.num_columns.max(1),
                aliases,
                cdxml: single_cdxml,
                preview_svg,
                is_figure,
                graphic_count,
                molecule: mol,
            });
        }

        // Trim trailing spacer cells; for non-table-header categories where empty cells are just grid gaps
        // at the end of rows or end of palette, remove spacer cells unless internal alignment requires them.
        while frontend_cells
            .last()
            .is_some_and(|c| c.cell_type.as_deref() == Some("spacer"))
        {
            frontend_cells.pop();
        }
        if !is_table_header_cat {
            frontend_cells.retain(|c| c.cell_type.as_deref() != Some("spacer"));
        }

        let domain = domain_for_slug(&gcat.slug);
        let file_name = format!("{}.json", gcat.slug);
        let plugin_dir = root_dir
            .join("plugins")
            .join(domain)
            .join("assets/templates");
        fs::create_dir_all(&plugin_dir).unwrap();
        fs::write(
            plugin_dir.join(&file_name),
            serde_json::to_string(&frontend_cells).unwrap(),
        )
        .unwrap();

        cat_index_entries.push(CategoryIndexEntry {
            category: gcat.category.clone(),
            slug: gcat.slug.clone(),
            domain: domain.to_string(),
            count: item_counter,
            grid_columns: gcat.num_columns.max(1),
            file: file_name,
        });

        println!(
            "  Packed {:<24} -> {:>3} templates (cols={}, domain={})",
            gcat.category, item_counter, gcat.num_columns, domain
        );
    }

    // 30th category: Solvents (from accessories/assets/templates/solvents.json)
    let solvents_path = root_dir.join("plugins/accessories/assets/templates/solvents.json");
    if solvents_path.exists() {
        #[derive(Deserialize)]
        #[serde(rename_all = "camelCase")]
        struct RawSolvent {
            name: String,
            #[serde(default)]
            preview_svg: String,
            molecule: Molecule,
            #[serde(default)]
            keywords: Vec<String>,
        }
        let raw_solvents: Vec<RawSolvent> =
            serde_json::from_slice(&fs::read(&solvents_path).unwrap())
                .expect("parse solvents.json");
        let sol_count = raw_solvents.len();
        for (idx, s) in raw_solvents.into_iter().enumerate() {
            let item_index = idx + 1;
            let id = format!("solvents/{}", item_index);
            let cdxml = chemdraw_bridge::to_cdxml(&s.molecule);
            let svg = if let Ok(doc) = parse_cdxml_document(&cdxml) {
                render_cdxml_document_to_svg(&doc, true)
            } else {
                s.preview_svg
            };
            builtin_templates.push(TemplateItem {
                id,
                name: s.name,
                category: "Solvents".to_string(),
                category_slug: "solvents".to_string(),
                item_index,
                grid_columns: 5,
                aliases: s.keywords,
                cdxml,
                preview_svg: svg,
                is_figure: false,
                graphic_count: 0,
                molecule: s.molecule,
            });
        }
        cat_index_entries.push(CategoryIndexEntry {
            category: "常用溶剂 (Solvents)".to_string(),
            slug: "solvents".to_string(),
            domain: "accessories".to_string(),
            count: sol_count,
            grid_columns: 5,
            file: "solvents.json".to_string(),
        });
        println!(
            "  Packed {:<24} -> {:>3} templates (cols=5, domain=accessories)",
            "Solvents", sol_count
        );
    }

    // Write categories_index.json
    let cat_index_path = root_dir.join("plugins/template_library/assets/categories_index.json");
    fs::write(
        &cat_index_path,
        serde_json::to_string_pretty(&cat_index_entries).unwrap(),
    )
    .unwrap();

    // Write compressed builtin_templates.bin directly (no redundant uncompressed .json)
    let res_dir = root_dir.join("crates/chemdraw-bridge/resources");
    fs::create_dir_all(&res_dir).unwrap();
    let json_bytes = serde_json::to_vec(&builtin_templates).unwrap();

    let mut encoder = DeflateEncoder::new(Vec::new(), Compression::best());
    encoder.write_all(&json_bytes).unwrap();
    let compressed = encoder.finish().unwrap();
    fs::write(res_dir.join("builtin_templates.bin"), &compressed).unwrap();

    println!(
        "\nDONE! Total packed templates: {} across {} categories | Raw JSON={:.1} MB -> Deflate BIN={:.2} MB",
        builtin_templates.len(),
        cat_index_entries.len(),
        json_bytes.len() as f64 / (1024.0 * 1024.0),
        compressed.len() as f64 / (1024.0 * 1024.0),
    );
}
