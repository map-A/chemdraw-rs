use chemdraw_algorithms::smiles_to_molecule;
use chemdraw_codecs::{XcdxFormatKind, export_xcdx_to_bytes, import_bytes_to_xcdx};
use chemdraw_render::render_xcdx_document_to_svg;
use chemdraw_xcdx::{Molecule, XcdxDocument};
use serde::{Deserialize, Serialize};
use std::collections::HashMap;

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct RGroupInputDto {
    pub label: String,
    pub substituents: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct RLogicRuleDto {
    pub r_group: String,
    pub occurrence: String,
    pub rest_h: bool,
    pub if_then: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarkushEnumeratedItemDto {
    pub index: usize,
    pub smiles: String,
    pub formula: String,
    pub molecular_weight: f64,
    pub labels_summary: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct MarkushLibraryDto {
    pub items: Vec<MarkushEnumeratedItemDto>,
    pub sdf_content: String,
}

/// Enumerates a Markush scaffold without R-Logic filters.
pub fn enumerate_markush_library(
    scaffold_smiles: &str,
    r_groups: &[RGroupInputDto],
) -> MarkushLibraryDto {
    enumerate_markush_with_r_logic(scaffold_smiles, r_groups, &[])
}

/// Combinatorially enumerates a Markush scaffold while enforcing patent R-Logic constraints
/// (`rest_h`, `occurrence`, and conditional `IF R1 [!= H] [THEN R2 != H]` rules) and builds V2000 SDF.
pub fn enumerate_markush_with_r_logic(
    scaffold_smiles: &str,
    r_groups: &[RGroupInputDto],
    r_logic_rules: &[RLogicRuleDto],
) -> MarkushLibraryDto {
    let rules_by_group: HashMap<String, &RLogicRuleDto> = r_logic_rules
        .iter()
        .map(|r| (r.r_group.trim().to_ascii_uppercase(), r))
        .collect();

    let mut active_groups: Vec<(String, Vec<String>)> = Vec::new();
    for g in r_groups {
        let lbl = g.label.trim().to_string();
        if lbl.is_empty() {
            continue;
        }
        let mut subs: Vec<String> = g
            .substituents
            .iter()
            .map(|s| s.trim().to_string())
            .filter(|s| !s.is_empty())
            .collect();

        if let Some(rule) = rules_by_group.get(&lbl.to_ascii_uppercase()) {
            let occ = rule.occurrence.trim();
            // Occurrence "0" forces H only; "0, 1" or rest_h ensures H is permitted; ">0" / "1" without rest_h strips H
            if occ == "0" {
                subs = vec!["H".to_string()];
            } else {
                let allows_zero = occ.split(',').any(|p| p.trim() == "0") || rule.rest_h;
                if allows_zero && !subs.iter().any(|s| s.eq_ignore_ascii_case("H")) {
                    subs.insert(0, "H".to_string());
                } else if !rule.rest_h && (occ == "1" || occ == ">0") {
                    let non_h: Vec<String> = subs
                        .iter()
                        .filter(|s| !s.eq_ignore_ascii_case("H"))
                        .cloned()
                        .collect();
                    if !non_h.is_empty() {
                        subs = non_h;
                    }
                }
            }
        }

        if !subs.is_empty() {
            active_groups.push((lbl, subs));
        }
    }

    let mut combinations: Vec<Vec<(String, String)>> = vec![Vec::new()];
    for (lbl, subs) in &active_groups {
        let mut next = Vec::new();
        for existing in &combinations {
            for sub in subs {
                if next.len() >= 128 {
                    break;
                }
                let mut row = existing.clone();
                row.push((lbl.clone(), sub.clone()));
                next.push(row);
            }
        }
        combinations = next;
    }

    let base = if scaffold_smiles.trim().is_empty() {
        "c1ccc([R1])cc1"
    } else {
        scaffold_smiles.trim()
    };

    let mut items = Vec::new();
    let mut sdf_blocks = Vec::new();

    for combo in combinations {
        if !passes_r_logic_conditions(&combo, r_logic_rules) {
            continue;
        }

        let mut smi = base.to_string();
        let mut summary_parts = Vec::with_capacity(combo.len());
        for (lbl, sub) in &combo {
            let bracketed = format!("[{}]", lbl);
            let paren_bracketed = format!("([{}])", lbl);
            let is_h = sub.eq_ignore_ascii_case("H");
            if is_h && smi.contains(&paren_bracketed) {
                smi = smi.replace(&paren_bracketed, "");
            } else {
                let repl = if is_h { "" } else { sub.as_str() };
                if smi.contains(&bracketed) {
                    smi = smi.replace(&bracketed, repl);
                } else if smi.contains(lbl.as_str()) {
                    smi = smi.replace(lbl.as_str(), repl);
                } else if !repl.is_empty() {
                    smi.push_str(repl);
                }
            }
            summary_parts.push(format!("{}={}", lbl, sub));
        }

        let mol = smiles_to_molecule(&smi, [200.0, 200.0]).unwrap_or_default();
        let formula = mol.compute_formula();
        let mw = mol.compute_molecular_weight();
        let summary = summary_parts.join(", ");
        let item_idx = items.len() + 1;
        let mol_title = format!("Markush_{:03}", item_idx);

        let mut sub_xdoc = XcdxDocument::new_blank();
        sub_xdoc.document.title = mol_title.clone();
        if !mol.atoms.is_empty() {
            sub_xdoc.insert_isolated_fragment(mol);
        }
        let mol_block = export_xcdx_to_bytes(&sub_xdoc, XcdxFormatKind::MolfileV2000)
            .ok()
            .and_then(|bytes| String::from_utf8(bytes).ok())
            .unwrap_or_else(|| {
                format!(
                    "{}\n  ChemDraw-RS\n\n  0  0  0  0  0  0            999 V2000\nM  END",
                    mol_title
                )
            });

        sdf_blocks.push(format!(
            "{}\n>  <ID>\n{}\n\n>  <SMILES>\n{}\n\n>  <R_GROUPS>\n{}\n\n$$$$",
            mol_block.trim_end(),
            mol_title,
            smi,
            summary
        ));

        items.push(MarkushEnumeratedItemDto {
            index: item_idx,
            smiles: smi,
            formula,
            molecular_weight: mw,
            labels_summary: summary,
        });
    }

    MarkushLibraryDto {
        items,
        sdf_content: sdf_blocks.join("\n"),
    }
}

fn passes_r_logic_conditions(combo: &[(String, String)], rules: &[RLogicRuleDto]) -> bool {
    if rules.is_empty() {
        return true;
    }
    let val_map: HashMap<String, &str> = combo
        .iter()
        .map(|(k, v)| (k.to_ascii_uppercase(), v.as_str()))
        .collect();

    for rule in rules {
        let cond = rule.if_then.trim().to_ascii_uppercase();
        if cond.is_empty() {
            continue;
        }
        // ChemDraw R-Logic shorthand: On row `R2`, `IF R1` (or `IF R1 THEN R2`) means:
        // If `R2` is non-H (present), `R1` must also be non-H (or vice versa for `IF R1 THEN R2`).
        let stripped = cond.strip_prefix("IF ").unwrap_or(&cond).trim();
        if let Some((ant, cons)) = stripped.split_once("THEN") {
            let ant_key = ant.trim();
            let cons_key = cons.trim();
            let ant_non_h = val_map
                .get(ant_key)
                .is_some_and(|v| !v.eq_ignore_ascii_case("H"));
            let cons_non_h = val_map
                .get(cons_key)
                .is_some_and(|v| !v.eq_ignore_ascii_case("H"));
            if ant_non_h && !cons_non_h {
                return false;
            }
        } else {
            // Row-level `IF R1` on row `rule.r_group`: `rule.r_group` can only be substituted if `R1` is substituted
            let target_group = rule.r_group.trim().to_ascii_uppercase();
            let dep_group = stripped;
            let self_non_h = val_map
                .get(&target_group)
                .is_some_and(|v| !v.eq_ignore_ascii_case("H"));
            if let Some(dep_val) = val_map.get(dep_group) {
                let dep_non_h = !dep_val.eq_ignore_ascii_case("H");
                if self_non_h && !dep_non_h {
                    return false;
                }
            }
        }
    }
    true
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ResolvedChemicalDto {
    pub query: String,
    pub matched_name: String,
    pub smiles: String,
    pub formula: String,
    pub molecular_weight: f64,
    pub molecule: Molecule,
}

pub(crate) const BUILTIN_CHEMICAL_NAMES: &[(&str, &str, &str)] = &[
    ("aspirin", "阿司匹林", "CC(=O)Oc1ccccc1C(=O)O"),
    (
        "acetylsalicylic acid",
        "乙酰水杨酸",
        "CC(=O)Oc1ccccc1C(=O)O",
    ),
    ("acetaminophen", "对乙酰氨基酚", "CC(=O)Nc1ccc(O)cc1"),
    ("paracetamol", "扑热息痛", "CC(=O)Nc1ccc(O)cc1"),
    ("ibuprofen", "布洛芬", "CC(C)Cc1ccc(C(C)C(=O)O)cc1"),
    ("caffeine", "咖啡因", "Cn1cnc2c1c(=O)n(C)c(=O)n2C"),
    ("benzene", "苯", "c1ccccc1"),
    ("toluene", "甲苯", "Cc1ccccc1"),
    ("phenol", "苯酚", "Oc1ccccc1"),
    ("aniline", "苯胺", "Nc1ccccc1"),
    ("benzoic acid", "苯甲酸", "OC(=O)c1ccccc1"),
    ("benzaldehyde", "苯甲醛", "O=Cc1ccccc1"),
    ("pyridine", "吡啶", "c1ccncc1"),
    ("indole", "吲哚", "c1ccc2[nH]ccc2c1"),
    ("quinoline", "喹啉", "c1ccc2ncccc2c1"),
    ("furan", "呋喃", "c1ccoc1"),
    ("thiophene", "噻吩", "c1ccsc1"),
    ("naphthalene", "萘", "c1ccc2ccccc2c1"),
    ("anthracene", "蒽", "c1ccc2cc3ccccc3cc2c1"),
    ("ethanol", "乙醇", "CCO"),
    ("methanol", "甲醇", "CO"),
    ("acetic acid", "乙酸", "CC(=O)O"),
    ("acetone", "丙酮", "CC(=O)C"),
    ("dmso", "二甲基亚砜", "CS(=O)C"),
    ("dmf", "N,N-二甲基甲酰胺", "CN(C)C=O"),
    ("thf", "四氢呋喃", "C1CCOC1"),
    ("vanillin", "香兰素", "COc1cc(C=O)ccc1O"),
    (
        "glucose",
        "葡萄糖",
        "OC[C@H]1OC(O)[C@H](O)[C@@H](O)[C@@H]1O",
    ),
    (
        "cholesterol",
        "胆固醇",
        "CC(C)CCCC(C)C1CCC2C1(CCC3C2CC=C4C3(CCC(C4)O)C)C",
    ),
    ("dopamine", "多巴胺", "NCCc1ccc(O)c(O)c1"),
    ("serotonin", "血清素", "NCCc1c[nH]c2ccc(O)cc12"),
    ("adrenaline", "肾上腺素", "CNC[C@H](O)c1ccc(O)c(O)c1"),
    (
        "penicillin g",
        "青霉素 G",
        "CC1(C)S[C@@H]2[C@H](NC(=O)Cc3ccccc3)C(=O)N2[C@H]1C(=O)O",
    ),
    ("dichloromethane", "二氯甲烷", "ClCCl"),
    ("dcm", "二氯甲烷", "ClCCl"),
    ("chloroform", "氯仿", "ClC(Cl)Cl"),
    ("carbon tetrachloride", "四氯化碳", "ClC(Cl)(Cl)Cl"),
    ("ethyl acetate", "乙酸乙酯", "CCOC(=O)C"),
    ("etoac", "乙酸乙酯", "CCOC(=O)C"),
    ("etac", "乙酸乙酯", "CCOC(=O)C"),
    ("acetonitrile", "乙腈", "CC#N"),
    ("mecn", "乙腈", "CC#N"),
    ("acn", "乙腈", "CC#N"),
    ("diethyl ether", "乙醚", "CCOCC"),
    ("ether", "乙醚", "CCOCC"),
    ("1,4-dioxane", "1,4-二氧六环", "C1COCCO1"),
    ("dioxane", "二氧六环", "C1COCCO1"),
    ("isopropanol", "异丙醇", "CC(C)O"),
    ("2-propanol", "2-丙醇", "CC(C)O"),
    ("tert-butanol", "叔丁醇", "CC(C)(C)O"),
    ("1-butanol", "正丁醇", "CCCCO"),
    ("butanol", "丁醇", "CCCCO"),
    ("pentane", "戊烷", "CCCCC"),
    ("hexane", "己烷", "CCCCCC"),
    ("n-hexane", "正己烷", "CCCCCC"),
    ("heptane", "庚烷", "CCCCCCC"),
    ("octane", "辛烷", "CCCCCCCC"),
    ("cyclohexane", "环己烷", "C1CCCCC1"),
    ("cyclopentane", "环戊烷", "C1CCCC1"),
    ("cyclohexanone", "环己酮", "O=C1CCCCC1"),
    ("triethylamine", "三乙胺", "CCN(CC)CC"),
    ("tea", "三乙胺", "CCN(CC)CC"),
    ("et3n", "三乙胺", "CCN(CC)CC"),
    ("dipea", "N,N-二异丙基乙胺", "CCN(C(C)C)C(C)C"),
    ("dmap", "4-二甲氨基吡啶", "CN(C)c1ccncc1"),
    ("dabco", "三乙烯二胺", "C1CN2CCN1CC2"),
    ("dbu", "1,8-二氮杂二环十一碳-7-烯", "C1CCC2=NCCCN2CC1"),
    ("trifluoroacetic acid", "三氟乙酸", "OC(=O)C(F)(F)F"),
    ("tfa", "三氟乙酸", "OC(=O)C(F)(F)F"),
    ("formic acid", "甲酸", "OC=O"),
    ("propionic acid", "丙酸", "CCC(=O)O"),
    ("butyric acid", "丁酸", "CCCC(=O)O"),
    ("oxalic acid", "草酸", "OC(=O)C(=O)O"),
    ("lactic acid", "乳酸", "CC(O)C(=O)O"),
    ("citric acid", "柠檬酸", "OC(=O)CC(O)(C(=O)O)CC(=O)O"),
    ("salicylic acid", "水杨酸", "OC(=O)c1ccccc1O"),
    ("cinnamic acid", "肉桂酸", "OC(=O)/C=C/c1ccccc1"),
    (
        "p-toluenesulfonic acid",
        "对甲苯磺酸",
        "Cc1ccc(S(=O)(=O)O)cc1",
    ),
    ("methanesulfonic acid", "甲磺酸", "CS(=O)(=O)O"),
    ("acetic anhydride", "乙酸酐", "CC(=O)OC(=O)C"),
    ("maleic anhydride", "马来酸酐", "O=C1C=CC(=O)O1"),
    ("succinic anhydride", "丁二酸酐", "O=C1CCC(=O)O1"),
    ("phthalic anhydride", "邻苯二甲酸酐", "O=C1OC(=O)c2ccccc12"),
    (
        "boc anhydride",
        "二碳酸二叔丁酯",
        "CC(C)(C)OC(=O)OC(=O)OC(C)(C)C",
    ),
    ("n-bromosuccinimide", "N-溴代丁二酰亚胺", "O=C1CCC(=O)N1Br"),
    ("nbs", "N-溴代丁二酰亚胺", "O=C1CCC(=O)N1Br"),
    ("m-cpba", "间氯过氧苯甲酸", "OOc1cccc(Cl)c1"),
    ("mcpba", "间氯过氧苯甲酸", "OOc1cccc(Cl)c1"),
    ("tempo", "四甲基哌啶氧化物", "CC1(C)CCCC(C)(C)N1[O]"),
    ("aibn", "偶氮二异丁腈", "CC(C)(C#N)N=NC(C)(C)C#N"),
    ("urea", "尿素", "NC(=O)N"),
    ("thiourea", "硫脲", "NC(=S)N"),
    ("formaldehyde", "甲醛", "C=O"),
    ("acetaldehyde", "乙醛", "CC=O"),
    ("styrene", "苯乙烯", "C=Cc1ccccc1"),
    ("biphenyl", "联苯", "c1ccc(-c2ccccc2)cc1"),
    ("acetophenone", "苯乙酮", "CC(=O)c1ccccc1"),
    ("benzophenone", "二苯甲酮", "O=C(c1ccccc1)c2ccccc2"),
    ("chlorobenzene", "氯苯", "Clc1ccccc1"),
    ("bromobenzene", "溴苯", "Brc1ccccc1"),
    ("iodobenzene", "碘苯", "Ic1ccccc1"),
    ("fluorobenzene", "氟苯", "Fc1ccccc1"),
    ("nitrobenzene", "硝基苯", "[O-][N+](=O)c1ccccc1"),
    ("anisole", "苯甲醚", "COc1ccccc1"),
    ("o-xylene", "邻二甲苯", "Cc1ccccc1C"),
    ("m-xylene", "间二甲苯", "Cc1cccc(C)c1"),
    ("p-xylene", "对二甲苯", "Cc1ccc(C)cc1"),
    ("imidazole", "咪唑", "c1c[nH]cn1"),
    ("pyrazole", "吡唑", "c1cn[nH]c1"),
    ("oxazole", "噁唑", "c1cocn1"),
    ("thiazole", "噻唑", "c1cscn1"),
    ("pyrimidine", "嘧啶", "c1cncnc1"),
    ("pyrazine", "吡嗪", "c1cnccn1"),
    ("piperidine", "哌啶", "C1CCNCC1"),
    ("piperazine", "哌嗪", "C1CNCCN1"),
    ("morpholine", "吗啉", "C1COCCN1"),
    ("pyrrolidine", "吡咯烷", "C1CCNC1"),
    ("pyrrole", "吡咯", "c1cc[nH]c1"),
    ("glycine", "甘氨酸", "NCC(=O)O"),
    ("alanine", "丙氨酸", "C[C@H](N)C(=O)O"),
    ("valine", "缬氨酸", "CC(C)[C@H](N)C(=O)O"),
    ("leucine", "亮氨酸", "CC(C)C[C@H](N)C(=O)O"),
    ("isoleucine", "异亮氨酸", "CC[C@H](C)[C@H](N)C(=O)O"),
    ("proline", "脯氨酸", "O=C(O)[C@@H]1CCCN1"),
    ("phenylalanine", "苯丙氨酸", "N[C@@H](Cc1ccccc1)C(=O)O"),
    ("tyrosine", "酪氨酸", "N[C@@H](Cc1ccc(O)cc1)C(=O)O"),
    ("tryptophan", "色氨酸", "N[C@@H](Cc1c[nH]c2ccccc12)C(=O)O"),
    ("serine", "丝氨酸", "N[C@@H](CO)C(=O)O"),
    ("threonine", "苏氨酸", "C[C@@H](O)[C@H](N)C(=O)O"),
    ("cysteine", "半胱氨酸", "N[C@@H](CS)C(=O)O"),
    ("methionine", "甲硫氨酸", "CSCC[C@H](N)C(=O)O"),
    ("aspartic acid", "天冬氨酸", "N[C@@H](CC(=O)O)C(=O)O"),
    ("glutamic acid", "谷氨酸", "N[C@@H](CCC(=O)O)C(=O)O"),
    ("asparagine", "天冬酰胺", "NC(=O)C[C@H](N)C(=O)O"),
    ("glutamine", "谷氨酰胺", "NC(=O)CC[C@H](N)C(=O)O"),
    ("lysine", "赖氨酸", "NCCCC[C@H](N)C(=O)O"),
    ("arginine", "精氨酸", "NC(=N)NCCC[C@H](N)C(=O)O"),
    ("histidine", "组氨酸", "N[C@@H](Cc1c[nH]cn1)C(=O)O"),
    ("adenine", "腺嘌呤", "Nc1ncnc2[nH]cnc12"),
    ("guanine", "鸟嘌呤", "Nc1nc2[nH]cnc2c(=O)[nH]1"),
    ("cytosine", "胞嘧啶", "Nc1cc[nH]c(=O)n1"),
    ("thymine", "胸腺嘧啶", "Cc1c[nH]c(=O)[nH]c1=O"),
    ("uracil", "尿嘧啶", "O=c1cc[nH]c(=O)[nH]1"),
    ("nicotine", "尼古丁", "CN1CCC[C@H]1c2cccnc2"),
    ("melatonin", "褪黑素", "COc1ccc2[nH]cc(CCNC(=O)C)c2c1"),
    ("resveratrol", "白藜芦醇", "Oc1ccc(/C=C/c2cc(O)cc(O)c2)cc1"),
    ("lidocaine", "利多卡因", "CCN(CC)CC(=O)Nc1c(C)cccc1C"),
    ("metformin", "二甲双胍", "CN(C)C(=N)NC(=N)N"),
    (
        "warfarin",
        "华法林",
        "CC(=O)CC(c1ccccc1)c2c(O)c3ccccc3oc2=O",
    ),
];

fn try_parse_systematic_iupac_smiles(lower: &str) -> Option<String> {
    let alkane_roots = [
        ("meth", 1usize),
        ("eth", 2),
        ("prop", 3),
        ("but", 4),
        ("pent", 5),
        ("hex", 6),
        ("hept", 7),
        ("oct", 8),
        ("non", 9),
        ("dec", 10),
        ("undec", 11),
        ("dodec", 12),
    ];
    for (root, n) in alkane_roots {
        if lower == format!("{}ane", root) {
            return Some("C".repeat(n));
        }
        if lower == format!("{}anol", root) || lower == format!("1-{}anol", root) {
            return Some(format!("{}O", "C".repeat(n)));
        }
        if n >= 2 && lower == format!("{}anoic acid", root) {
            return Some(format!("{}C(=O)O", "C".repeat(n - 1)));
        }
        if n >= 3 && lower == format!("cyclo{}ane", root) {
            return Some(format!("C1{}1", "C".repeat(n - 1)));
        }
    }

    // Disubstituted / monosubstituted benzene & benzoic acid / phenol / aniline / benzaldehyde / toluene
    let (pos_kind, rest) = if let Some(r) = lower
        .strip_prefix("2-")
        .or_else(|| lower.strip_prefix("o-"))
        .or_else(|| lower.strip_prefix("ortho-"))
    {
        ("ortho", r)
    } else if let Some(r) = lower
        .strip_prefix("3-")
        .or_else(|| lower.strip_prefix("m-"))
        .or_else(|| lower.strip_prefix("meta-"))
    {
        ("meta", r)
    } else if let Some(r) = lower
        .strip_prefix("4-")
        .or_else(|| lower.strip_prefix("p-"))
        .or_else(|| lower.strip_prefix("para-"))
    {
        ("para", r)
    } else {
        ("", "")
    };

    if !pos_kind.is_empty() {
        let substituents = [
            ("chloro", "Cl"),
            ("bromo", "Br"),
            ("iodo", "I"),
            ("fluoro", "F"),
            ("nitro", "[N+](=O)[O-]"),
            ("amino", "N"),
            ("hydroxy", "O"),
            ("methyl", "C"),
            ("ethyl", "CC"),
            ("methoxy", "OC"),
            ("cyano", "C#N"),
            ("trifluoromethyl", "C(F)(F)F"),
        ];
        let cores = [
            ("benzoic acid", "C(=O)O"),
            ("benzaldehyde", "C=O"),
            ("phenol", "O"),
            ("aniline", "N"),
            ("toluene", "C"),
            ("anisole", "OC"),
            ("benzonitrile", "C#N"),
            ("acetophenone", "C(=O)C"),
        ];
        for (sub_name, sub_smi) in substituents {
            if let Some(core_name) = rest.strip_prefix(sub_name) {
                let core_trimmed = core_name.trim();
                for (cname, csmi) in cores {
                    if core_trimmed == cname {
                        let smi = match pos_kind {
                            "ortho" => format!("{}c1ccccc1{}", csmi, sub_smi),
                            "meta" => format!("{}c1cccc({})c1", csmi, sub_smi),
                            _ => format!("{}c1ccc({})cc1", csmi, sub_smi),
                        };
                        return Some(smi);
                    }
                }
            }
        }
    }
    None
}

/// Resolves strictly by chemical name, Chinese name, custom nickname, or systematic IUPAC name (does NOT accept raw SMILES).
pub fn resolve_chemical_name_strict(
    query: &str,
    custom_nicknames: &[(String, String)],
) -> Result<ResolvedChemicalDto, String> {
    let trimmed = query.trim();
    if trimmed.is_empty() {
        return Err("Empty chemical name".to_string());
    }
    let lower = trimmed.to_lowercase();

    for (en, zh, smi) in BUILTIN_CHEMICAL_NAMES {
        if lower == *en || trimmed == *zh {
            let mol = smiles_to_molecule(smi, [320.0, 240.0]).map_err(|e| e.to_string())?;
            return Ok(ResolvedChemicalDto {
                query: trimmed.to_string(),
                matched_name: (*en).to_string(),
                smiles: (*smi).to_string(),
                formula: mol.compute_formula(),
                molecular_weight: mol.compute_molecular_weight(),
                molecule: mol,
            });
        }
    }

    for (abbr, smi) in custom_nicknames {
        if abbr.eq_ignore_ascii_case(trimmed) {
            let mol = smiles_to_molecule(smi, [320.0, 240.0]).map_err(|e| e.to_string())?;
            return Ok(ResolvedChemicalDto {
                query: trimmed.to_string(),
                matched_name: abbr.clone(),
                smiles: smi.clone(),
                formula: mol.compute_formula(),
                molecular_weight: mol.compute_molecular_weight(),
                molecule: mol,
            });
        }
    }

    if let Some(smi) = try_parse_systematic_iupac_smiles(&lower) {
        let mol = smiles_to_molecule(&smi, [320.0, 240.0]).map_err(|e| e.to_string())?;
        return Ok(ResolvedChemicalDto {
            query: trimmed.to_string(),
            matched_name: trimmed.to_string(),
            smiles: smi,
            formula: mol.compute_formula(),
            molecular_weight: mol.compute_molecular_weight(),
            molecule: mol,
        });
    }

    Err(format!("Unrecognized chemical name: '{}'", trimmed))
}

/// Resolves an English/Chinese chemical name, user nickname, or SMILES string into a `Molecule`.
pub fn resolve_chemical_identifier(
    query: &str,
    custom_nicknames: &[(String, String)],
) -> Result<ResolvedChemicalDto, String> {
    let trimmed = query.trim();
    if trimmed.is_empty() {
        return Err("Empty chemical identifier".to_string());
    }

    if let Ok(resolved) = resolve_chemical_name_strict(trimmed, custom_nicknames) {
        return Ok(resolved);
    }

    let mol = smiles_to_molecule(trimmed, [320.0, 240.0])
        .map_err(|e| format!("Unrecognized IUPAC name or SMILES '{}': {}", trimmed, e))?;
    Ok(ResolvedChemicalDto {
        query: trimmed.to_string(),
        matched_name: trimmed.to_string(),
        smiles: trimmed.to_string(),
        formula: mol.compute_formula(),
        molecular_weight: mol.compute_molecular_weight(),
        molecule: mol,
    })
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ClipboardPreviewDto {
    pub detected_format: String,
    pub valid: bool,
    pub atom_count: usize,
    pub bond_count: usize,
    pub formula: String,
    pub molecular_weight: f64,
    pub preview_svg: Option<String>,
}

/// Inspects clipboard text (XCDX JSON, Molfile V2000/V3000, CDXML, or SMILES) natively via `XcdxDocument`
/// and renders a live vector SVG preview directly from `&XcdxDocument`.
pub fn preview_clipboard_content(text: &str) -> ClipboardPreviewDto {
    let trimmed = text.trim();
    if trimmed.is_empty() {
        return ClipboardPreviewDto {
            detected_format: "Empty".to_string(),
            valid: false,
            atom_count: 0,
            bond_count: 0,
            formula: String::new(),
            molecular_weight: 0.0,
            preview_svg: None,
        };
    }

    let hint = if trimmed.contains("<CDXML") {
        Some(XcdxFormatKind::Cdxml)
    } else if trimmed.contains("V2000") || trimmed.contains("V3000") || trimmed.contains("M  END") {
        Some(XcdxFormatKind::MolfileV2000)
    } else if trimmed.starts_with('{') && trimmed.contains("\"fragments\"") {
        Some(XcdxFormatKind::Json)
    } else if !trimmed.contains(char::is_whitespace) && trimmed.len() <= 512 {
        Some(XcdxFormatKind::Smiles)
    } else {
        None
    };

    if hint == Some(XcdxFormatKind::Smiles)
        && let Ok(mol) = smiles_to_molecule(trimmed, [180.0, 140.0])
        && !mol.atoms.is_empty()
    {
        let mut xdoc = chemdraw_xcdx::XcdxDocument::new_blank();
        let atom_count = mol.atoms.len();
        let bond_count = mol.bonds.len();
        let formula = mol.compute_formula();
        let molecular_weight = mol.compute_molecular_weight();
        xdoc.insert_isolated_fragment(mol);
        let svg = render_xcdx_document_to_svg(&xdoc, true);
        return ClipboardPreviewDto {
            detected_format: XcdxFormatKind::Smiles.display_name().to_string(),
            valid: true,
            atom_count,
            bond_count,
            formula,
            molecular_weight,
            preview_svg: Some(svg),
        };
    }

    if let Some(fmt_hint) = hint
        && let Ok((xdoc, fmt)) = import_bytes_to_xcdx(trimmed.as_bytes(), Some(fmt_hint), None)
    {
        let atom_count = xdoc.topology.total_atom_count();
        let bond_count = xdoc.topology.total_bond_count();
        let has_graphics = !xdoc.graphics.nodes.is_empty() || !xdoc.graphics.text_boxes.is_empty();
        if atom_count > 0 || has_graphics {
            let merged = crate::extract_target_molecule(&xdoc, None);
            let svg = render_xcdx_document_to_svg(&xdoc, true);
            return ClipboardPreviewDto {
                detected_format: fmt.display_name().to_string(),
                valid: true,
                atom_count,
                bond_count,
                formula: merged.compute_formula(),
                molecular_weight: merged.compute_molecular_weight(),
                preview_svg: Some(svg),
            };
        }
    }

    ClipboardPreviewDto {
        detected_format: "PlainText".to_string(),
        valid: false,
        atom_count: 0,
        bond_count: 0,
        formula: String::new(),
        molecular_weight: 0.0,
        preview_svg: None,
    }
}
