//! ChemDraw Official Samples (.cdxml) Scanning & Catalog Subsystem
//!
//! Provides 100% bidirectional alignment with ChemDraw official CDXML sample files,
//! categorization into 5 core academic/biochemical domains, and dynamic directory scanning.

use serde::{Deserialize, Serialize};
use std::collections::HashMap;
use std::fs;
use std::path::PathBuf;

pub const OFFICIAL_SAMPLES_COUNT: usize = 36;

/// Descriptor for a ChemDraw sample file listed in UI menus and open dialogs
#[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
pub struct SampleSummary {
    pub id: String,
    pub command_id: String,
    pub name: String,
    pub en_name: String,
    pub file_name: String,
    pub file_path: String,
    pub category: String,
    pub description: String,
    pub atom_count: usize,
    pub bond_count: usize,
    pub file_size: u64,
}

#[derive(Debug, Clone)]
pub struct OfficialSampleDefinition {
    pub id: &'static str,
    pub name: &'static str,
    pub en_name: &'static str,
    pub file_name: &'static str,
    pub category: &'static str,
    pub description: &'static str,
    pub default_atoms: usize,
    pub default_bonds: usize,
}

pub const OFFICIAL_SAMPLES: &[OfficialSampleDefinition] = &[
    OfficialSampleDefinition {
        id: "alcohol_metabolism",
        name: "乙醇代谢全通路 (Alcohol Metabolism)",
        en_name: "Alcohol Metabolism",
        file_name: "Alcohol Metabolism.cdxml",
        category: "生化代谢与多肽",
        description: "乙醇经乙醇脱氢酶(ADH)与乙醛脱氢酶(ALDH)催化氧化为乙酸与乙酰辅酶A的完整生化通路及能量代谢级联。",
        default_atoms: 80,
        default_bonds: 69,
    },
    OfficialSampleDefinition {
        id: "alkenes",
        name: "烯烃反应机理全景 (Alkenes Reactions)",
        en_name: "Alkenes",
        file_name: "Alkenes.cdxml",
        category: "有机化学反应机理",
        description: "亲电加成、卤化、环氧化、硼氢化-氧化与羟汞化-脱汞等经典烯烃官能团转化反应网络。",
        default_atoms: 298,
        default_bonds: 228,
    },
    OfficialSampleDefinition {
        id: "alkynes_internal",
        name: "内部炔烃反应全集 (Alkynes Internal)",
        en_name: "Alkynes Internal",
        file_name: "Alkynes Internal.cdxml",
        category: "有机化学反应机理",
        description: "非末端炔烃的部分加氢(Lindlar/Na-NH3)、水化、卤化及立体选择性反式/顺式产物转化图谱。",
        default_atoms: 238,
        default_bonds: 151,
    },
    OfficialSampleDefinition {
        id: "alkynes_terminal",
        name: "末端炔烃反应全集 (Alkynes Terminal)",
        en_name: "Alkynes Terminal",
        file_name: "Alkynes Terminal.cdxml",
        category: "有机化学反应机理",
        description: "乙炔基碳负离子形成、Sonogashira 偶联、点击化学环加成及末端炔烃亲电反应。",
        default_atoms: 335,
        default_bonds: 271,
    },
    OfficialSampleDefinition {
        id: "antigen_pathway",
        name: "抗原提呈信号通路 (Antigen Pathway)",
        en_name: "Antigen Pathway",
        file_name: "Antigen Pathway.cdxml",
        category: "细胞生物与信号通路",
        description: "MHC-I/II 分子抗原加工、转运蛋白 TAP 介导递呈及 T 细胞受体识别免疫级联。",
        default_atoms: 9,
        default_bonds: 5,
    },
    OfficialSampleDefinition {
        id: "carbon_hybridization",
        name: "碳轨道杂化与立体几何 (Carbon Hybridization)",
        en_name: "Carbon Hybridization",
        file_name: "Carbon Hybridization.cdxml",
        category: "结构与立体化学",
        description: "sp/sp2/sp3 杂化轨道空间构型、σ键与π键电子云重叠及成键夹角对比图解。",
        default_atoms: 267,
        default_bonds: 205,
    },
    OfficialSampleDefinition {
        id: "catecholamines",
        name: "儿茶酚胺神经递质合成 (Catecholamines)",
        en_name: "Catecholamines",
        file_name: "Catecholamines.cdxml",
        category: "生化代谢与多肽",
        description: "L-酪氨酸生成左旋多巴(L-DOPA)、多巴胺、去甲肾上腺素与肾上腺素的神经生化级联通路。",
        default_atoms: 67,
        default_bonds: 65,
    },
    OfficialSampleDefinition {
        id: "cell_structure",
        name: "真核细胞超微结构图 (Cell Structure)",
        en_name: "Cell Structure",
        file_name: "Cell Structure.cdxml",
        category: "细胞生物与信号通路",
        description: "细胞核、线粒体、内质网、高尔基体、溶酶体与细胞骨架的高精度生物示意图元。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "citric_acid_cycle",
        name: "柠檬酸循环 / 三羧酸循环 (Citric Acid Cycle)",
        en_name: "Citric Acid Cycle",
        file_name: "Citric Acid Cycle.cdxml",
        category: "生化代谢与多肽",
        description: "草酰乙酸与乙酰辅酶A缩合启动 TCA 循环的八步酶促反应方程式、NADH/FADH2 能量生成标注。",
        default_atoms: 315,
        default_bonds: 300,
    },
    OfficialSampleDefinition {
        id: "codon_triplets",
        name: "遗传密码子三联体速查 (Codon Triplets)",
        en_name: "Codon Triplets",
        file_name: "Codon Triplets.cdxml",
        category: "细胞生物与信号通路",
        description: "64 个标准 mRNA 密码子三联体与 20 种天然氨基酸及起始/终止密码子全对照图表。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "condensation",
        name: "缩合反应机理集锦 (Condensation Reactions)",
        en_name: "Condensation",
        file_name: "Condensation.cdxml",
        category: "有机化学反应机理",
        description: "Aldol 羟醛缩合、Claisen 酯缩合、Dieckmann 环化与 Michael 加成反应分步电子转移机理。",
        default_atoms: 346,
        default_bonds: 282,
    },
    OfficialSampleDefinition {
        id: "constitutional_isomerism",
        name: "构造异构体图谱 (Constitutional Isomerism)",
        en_name: "Constitutional Isomerism",
        file_name: "Constitutional Isomerism.cdxml",
        category: "结构与立体化学",
        description: "碳链异构、位置异构、官能团异构及互变异构(酮-烯醇)的典型化学结构对比体系。",
        default_atoms: 280,
        default_bonds: 261,
    },
    OfficialSampleDefinition {
        id: "creatine_synthesis",
        name: "肌酸生物合成途径 (Creatine Synthesis)",
        en_name: "Creatine Synthesis",
        file_name: "Creatine Synthesis.cdxml",
        category: "生化代谢与多肽",
        description: "精氨酸与甘氨酸转脒基生成胍乙酸，经 SAM 甲基化合成磷酸肌酸的能量储存途径。",
        default_atoms: 55,
        default_bonds: 50,
    },
    OfficialSampleDefinition {
        id: "cyclic_peptide",
        name: "环肽立体骨架与侧链 (Cyclic Peptide)",
        en_name: "Cyclic Peptide",
        file_name: "Cyclic Peptide.cdxml",
        category: "生化代谢与多肽",
        description: "大环环肽拓扑结构、D/L-构型交替残基与非天然氨基酸侧链氢键立体排列。",
        default_atoms: 208,
        default_bonds: 224,
    },
    OfficialSampleDefinition {
        id: "endocrine_system",
        name: "人体内分泌系统与激素调控 (Endocrine System)",
        en_name: "Endocrine System",
        file_name: "Endocrine System.cdxml",
        category: "细胞生物与信号通路",
        description: "下丘脑-垂体-靶腺轴、甲状腺、胰岛、肾上腺等主要内分泌器官及激素反馈调节全景。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "gpcr_pathway",
        name: "G蛋白偶联受体信号网络 (GPCR Pathway)",
        en_name: "GPCR Pathway",
        file_name: "GPCR Pathway.cdxml",
        category: "细胞生物与信号通路",
        description: "七次跨膜受体活化、异三聚体 G 蛋白解离、cAMP/PKA 及 PLC/IP3-DAG 第二信使信号放大通路。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "grignard_cc",
        name: "格氏试剂 C-C 键构建 (Grignard C-C Couplings)",
        en_name: "Grignard C-C",
        file_name: "Grignard C-C.cdxml",
        category: "有机化学反应机理",
        description: "烃基溴化镁对醛、酮、酯、酸酐及二氧化碳的亲核加成反应与立体选择性产物。",
        default_atoms: 239,
        default_bonds: 169,
    },
    OfficialSampleDefinition {
        id: "grignard_cx",
        name: "格氏试剂制备与官能团转化 (Grignard C-X)",
        en_name: "Grignard C-X",
        file_name: "Grignard C-X.cdxml",
        category: "有机化学反应机理",
        description: "卤代烃与金属镁在无水乙醚中的自由基氧化加成机理及活性淬灭保护途径。",
        default_atoms: 229,
        default_bonds: 111,
    },
    OfficialSampleDefinition {
        id: "hiv_infections",
        name: "HIV 病毒侵染与生命周期 (HIV Infection Cycle)",
        en_name: "HIV Infections",
        file_name: "HIV Infections.cdxml",
        category: "细胞生物与信号通路",
        description: "病毒包膜 gp120/CD4 结合、膜融合逆转录、整合酶整合入宿主基因组及出芽成熟机理全图。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "hotkeys_macos",
        name: "ChemDraw macOS 热键全图速查 (Hotkeys macOS)",
        en_name: "Hotkeys Cheat Sheet for macOS",
        file_name: "Hotkeys Cheat Sheet for macOS.cdxml",
        category: "官方热键与速查手册",
        description: "针对苹果键盘 Command/Option/Control 优化的单键原子标记与快捷键键位全景速查大图。",
        default_atoms: 473,
        default_bonds: 397,
    },
    OfficialSampleDefinition {
        id: "hotkeys",
        name: "ChemDraw 键盘热键全图速查 (Hotkeys Cheat Sheet)",
        en_name: "Hotkeys Cheat Sheet",
        file_name: "Hotkeys Cheat Sheet.cdxml",
        category: "官方热键与速查手册",
        description: "元素周期表快捷键、杂化形式、常用保护基与反应箭头单键触发映射表。",
        default_atoms: 473,
        default_bonds: 397,
    },
    OfficialSampleDefinition {
        id: "human_insulin",
        name: "人胰岛素二硫键完整结构 (Human Insulin)",
        en_name: "Human Insulin",
        file_name: "Human Insulin.cdxml",
        category: "生化代谢与多肽",
        description: "A链(21残基)与B链(30残基)精确氨基酸序列、分子内/分子间三对共价二硫键网络。",
        default_atoms: 614,
        default_bonds: 569,
    },
    OfficialSampleDefinition {
        id: "jak_stat_pathway",
        name: "JAK-STAT 细胞因子信号传导 (JAK-STAT Pathway)",
        en_name: "JAK STAT Pathway",
        file_name: "JAK STAT Pathway.cdxml",
        category: "细胞生物与信号通路",
        description: "细胞因子结合受体诱导二聚化、Janus 激酶自磷酸化及 STAT 蛋白转录激活通路。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "sn2_substitution",
        name: "亲核取代反应 Sn2 立体反转 (Nucleophilic Substitution Sn2)",
        en_name: "Nucleophilic Substitution Sn2",
        file_name: "Nucleophilic Substitution Sn2.cdxml",
        category: "有机化学反应机理",
        description: "背面亲核进攻五配位双锥过渡态、Walden 构型反转机理及离去基团效应对比。",
        default_atoms: 336,
        default_bonds: 208,
    },
    OfficialSampleDefinition {
        id: "pten_pathway",
        name: "PTEN 抑癌通路调控网络 (PTEN Pathway)",
        en_name: "PTEN Pathway",
        file_name: "PTEN Pathway.cdxml",
        category: "细胞生物与信号通路",
        description: "磷酸酶 PTEN 去磷酸化 PIP3 为 PIP2，拮抗 PI3K-Akt 生存信号及细胞周期阻滞调控。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "pituitary_hormones",
        name: "垂体激素化学结构全图 (Pituitary Hormones)",
        en_name: "Pituitary Hormones",
        file_name: "Pituitary Hormones.cdxml",
        category: "生化代谢与多肽",
        description: "催产素(Oxytocin)、加压素、生长抑素等垂体分泌神经肽一级序列与环状骨架结构。",
        default_atoms: 354,
        default_bonds: 338,
    },
    OfficialSampleDefinition {
        id: "rtk_ras_pathway",
        name: "RTK-Ras-MAPK 信号传导通路 (RTK-RAS Pathway)",
        en_name: "RTKRAS Pathway",
        file_name: "RTKRAS Pathway.cdxml",
        category: "细胞生物与信号通路",
        description: "受体酪氨酸激酶自身磷酸化结合 Grb2-SOS、激活原癌基因 Ras 及三级 Raf-MEK-ERK 级联。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "shortcuts_macos",
        name: "macOS 快捷键速查表 (Shortcuts macOS)",
        en_name: "Shortcuts Cheat Sheet for macOS",
        file_name: "Shortcuts Cheat Sheet for macOS.cdxml",
        category: "官方热键与速查手册",
        description: "绘图工具切换、格式排版、手性标注与多文档视图管理的苹果平台快捷键大卡。",
        default_atoms: 481,
        default_bonds: 479,
    },
    OfficialSampleDefinition {
        id: "shortcuts",
        name: "常用快捷键全图速查表 (Shortcuts Cheat Sheet)",
        en_name: "Shortcuts Cheat Sheet",
        file_name: "Shortcuts Cheat Sheet.cdxml",
        category: "官方热键与速查手册",
        description: "绘图效率工具快捷键、结构清理 Clean Up、手性计算与三维构象查看全量键位表。",
        default_atoms: 481,
        default_bonds: 479,
    },
    OfficialSampleDefinition {
        id: "spps_peptide",
        name: "Merrifield 固相多肽合成 (SPPS)",
        en_name: "Solid-phase Peptide Synthesis",
        file_name: "Solid-phase Peptide Synthesis.cdxml",
        category: "有机化学反应机理",
        description: "Fmoc/Boc 保护基策略、树脂偶联、脱保护、缩合剂(HBTU/DCC)活化循环及最终树脂裂解机理。",
        default_atoms: 124,
        default_bonds: 134,
    },
    OfficialSampleDefinition {
        id: "stereoisomerism",
        name: "立体异构全解析 (Stereoisomerism)",
        en_name: "Stereoisomerism",
        file_name: "Stereoisomerism.cdxml",
        category: "结构与立体化学",
        description: "手性碳、手性轴、对映异构体(R/S)、非对映异构体、内消旋体与费歇尔投影式对比。",
        default_atoms: 501,
        default_bonds: 430,
    },
    OfficialSampleDefinition {
        id: "vasopressin_peptides",
        name: "血管加压素类似物家族 (Vasopressin Peptides)",
        en_name: "Vasopressin Peptides",
        file_name: "Vasopressin Peptides.cdxml",
        category: "生化代谢与多肽",
        description: "精氨酸加压素(AVP)、赖氨酸加压素、特利加压素等同源九肽系列三维侧链排布对比。",
        default_atoms: 1720,
        default_bonds: 1606,
    },
    OfficialSampleDefinition {
        id: "beta_cypermethrin",
        name: "高效氯氰菊酯立体构型 (β-Cypermethrin)",
        en_name: "b-Cypermethrin (stereochemistry)",
        file_name: "b-Cypermethrin (stereochemistry).cdxml",
        category: "结构与立体化学",
        description: "拟除虫菊酯杀虫剂中环丙烷二氯乙烯基、手性氰醇酯八对对映异构体立体手性解析。",
        default_atoms: 140,
        default_bonds: 150,
    },
    OfficialSampleDefinition {
        id: "mtor_signalling",
        name: "mTOR 营养代谢感应通路 (mTOR Signalling)",
        en_name: "mTor Signalling",
        file_name: "mTor Signalling.cdxml",
        category: "细胞生物与信号通路",
        description: "mTORC1 与 mTORC2 复合体对氨基酸、生长因子及能量状态(AMPK)响应调控网络。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "p53_pathway",
        name: "p53 DNA 损伤修复与凋亡通路 (p53 Pathway)",
        en_name: "p53 Pathway",
        file_name: "p53 Pathway.cdxml",
        category: "细胞生物与信号通路",
        description: "ATM/ATR 激酶活化 p53、p21 细胞周期阻滞及促凋亡基因 Bax/PUMA 转录诱导网络。",
        default_atoms: 0,
        default_bonds: 0,
    },
    OfficialSampleDefinition {
        id: "pbi_plasmid",
        name: "pBI 质粒表达载体物理图谱 (pBI Plasmid)",
        en_name: "pBI Plasmid",
        file_name: "pBI Plasmid.cdxml",
        category: "细胞生物与信号通路",
        description: "GUS 报告基因、CaMV 35S 启动子、NOS 终止子及卡那霉素抗性基因环状质粒限制性酶切图谱。",
        default_atoms: 0,
        default_bonds: 0,
    },
];

/// Scan directories for ChemDraw .cdxml sample files and return full metadata summaries
pub fn scan_samples_in_dirs(dirs: &[PathBuf]) -> Vec<SampleSummary> {
    let mut results: Vec<SampleSummary> = Vec::new();
    let mut seen_filenames: HashMap<String, usize> = HashMap::new();

    // Map definition by lowercase filename
    let mut def_map: HashMap<String, &OfficialSampleDefinition> = HashMap::new();
    for def in OFFICIAL_SAMPLES {
        def_map.insert(def.file_name.to_lowercase(), def);
    }

    for dir in dirs {
        if !dir.exists() || !dir.is_dir() {
            continue;
        }

        let entries = match fs::read_dir(dir) {
            Ok(e) => e,
            Err(_) => continue,
        };

        for entry in entries.flatten() {
            let p = entry.path();
            if !p.is_file() {
                continue;
            }

            let ext = p.extension().map(|e| e.to_string_lossy().to_lowercase()).unwrap_or_default();
            if ext != "cdxml" {
                continue;
            }

            let file_name = p.file_name().map(|n| n.to_string_lossy().to_string()).unwrap_or_default();
            let key = file_name.to_lowercase();
            if seen_filenames.contains_key(&key) {
                continue;
            }

            let metadata = fs::metadata(&p).ok();
            let file_size = metadata.map(|m| m.len()).unwrap_or(0);

            if let Some(def) = def_map.get(&key) {
                results.push(SampleSummary {
                    id: def.id.to_string(),
                    command_id: format!("file.sample_{}", def.id),
                    name: def.name.to_string(),
                    en_name: def.en_name.to_string(),
                    file_name: file_name.clone(),
                    file_path: p.canonicalize().unwrap_or_else(|_| p.clone()).to_string_lossy().to_string(),
                    category: def.category.to_string(),
                    description: def.description.to_string(),
                    atom_count: def.default_atoms,
                    bond_count: def.default_bonds,
                    file_size,
                });
            } else {
                let clean_name = file_name.strip_suffix(".cdxml").unwrap_or(&file_name).to_string();
                let clean_id = clean_name.to_lowercase().replace(' ', "_").replace('-', "_");
                results.push(SampleSummary {
                    id: clean_id.clone(),
                    command_id: format!("file.sample_{}", clean_id),
                    name: format!("{} (自定义)", clean_name),
                    en_name: clean_name,
                    file_name: file_name.clone(),
                    file_path: p.canonicalize().unwrap_or_else(|_| p.clone()).to_string_lossy().to_string(),
                    category: "用户自定义图例 (Custom Samples)".to_string(),
                    description: "用户本地自定义或新增的 ChemDraw CDXML 示例文件".to_string(),
                    atom_count: 0,
                    bond_count: 0,
                    file_size,
                });
            }

            seen_filenames.insert(key, results.len() - 1);
        }
    }

    results.sort_by(|a, b| {
        let cat_order = |cat: &str| match cat {
            "有机化学反应机理" => 1,
            "结构与立体化学" => 2,
            "生化代谢与多肽" => 3,
            "细胞生物与信号通路" => 4,
            "官方热键与速查手册" => 5,
            _ => 6,
        };
        let o_a = cat_order(&a.category);
        let o_b = cat_order(&b.category);
        if o_a != o_b {
            o_a.cmp(&o_b)
        } else {
            a.name.cmp(&b.name)
        }
    });

    results
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn test_official_samples_count() {
        assert_eq!(OFFICIAL_SAMPLES.len(), OFFICIAL_SAMPLES_COUNT);
    }

    #[test]
    fn test_scan_samples_in_project() {
        let candidates = [
            PathBuf::from("../../assets/samples"),
            PathBuf::from("assets/samples"),
            PathBuf::from("../../samples"),
            PathBuf::from("samples"),
            PathBuf::from("/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Samples"),
        ];
        let found_dir = candidates.iter().find(|p| p.exists() && std::fs::read_dir(p).map(|mut d| d.next().is_some()).unwrap_or(false));
        if let Some(dir) = found_dir {
            let scanned = scan_samples_in_dirs(&[dir.clone()]);
            assert_eq!(scanned.len(), 36, "Should find all 36 samples");
            for s in &scanned {
                assert!(s.file_size > 0);
                assert!(!s.file_path.is_empty());
                assert!(s.command_id.starts_with("file.sample_"));
            }
        }
    }
}
