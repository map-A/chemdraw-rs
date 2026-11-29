/**
 * ChemDraw Official 36 Samples (.cdxml) Metadata Catalog
 * 
 * Synchronized 1:1 with ChemDraw desktop distribution assets located in:
 * /Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Samples/
 */

export interface ChemicalSampleMetadata {
  id: string;
  commandId: string;
  name: string;
  enName: string;
  fileName: string;
  category: string;
  description: string;
  defaultAtoms: number;
  defaultBonds: number;
}

export const OFFICIAL_SAMPLE_CATEGORIES = [
  '有机化学反应机理',
  '结构与立体化学',
  '生化代谢与多肽',
  '细胞生物与信号通路',
  '官方热键与速查手册',
] as const;

export const OFFICIAL_CHEMICAL_SAMPLES: ChemicalSampleMetadata[] = [
  {
    "id": "alkenes",
    "commandId": "file.sample_alkenes",
    "name": "烯烃反应机理全景 (Alkenes Reactions)",
    "enName": "Alkenes",
    "fileName": "Alkenes.cdxml",
    "category": "有机化学反应机理",
    "description": "亲电加成、卤化、环氧化、硼氢化-氧化与羟汞化-脱汞等经典烯烃官能团转化反应网络。",
    "defaultAtoms": 298,
    "defaultBonds": 228
  },
  {
    "id": "alkynes_internal",
    "commandId": "file.sample_alkynes_internal",
    "name": "内部炔烃反应全集 (Alkynes Internal)",
    "enName": "Alkynes Internal",
    "fileName": "Alkynes Internal.cdxml",
    "category": "有机化学反应机理",
    "description": "非末端炔烃的部分加氢(Lindlar/Na-NH3)、水化、卤化及立体选择性反式/顺式产物转化图谱。",
    "defaultAtoms": 238,
    "defaultBonds": 151
  },
  {
    "id": "alkynes_terminal",
    "commandId": "file.sample_alkynes_terminal",
    "name": "末端炔烃反应全集 (Alkynes Terminal)",
    "enName": "Alkynes Terminal",
    "fileName": "Alkynes Terminal.cdxml",
    "category": "有机化学反应机理",
    "description": "乙炔基碳负离子形成、Sonogashira 偶联、点击化学环加成及末端炔烃亲电反应。",
    "defaultAtoms": 335,
    "defaultBonds": 271
  },
  {
    "id": "condensation",
    "commandId": "file.sample_condensation",
    "name": "缩合反应机理集锦 (Condensation Reactions)",
    "enName": "Condensation",
    "fileName": "Condensation.cdxml",
    "category": "有机化学反应机理",
    "description": "Aldol 羟醛缩合、Claisen 酯缩合、Dieckmann 环化与 Michael 加成反应分步电子转移机理。",
    "defaultAtoms": 346,
    "defaultBonds": 282
  },
  {
    "id": "grignard_cc",
    "commandId": "file.sample_grignard_cc",
    "name": "格氏试剂 C-C 键构建 (Grignard C-C Couplings)",
    "enName": "Grignard C-C",
    "fileName": "Grignard C-C.cdxml",
    "category": "有机化学反应机理",
    "description": "烃基溴化镁对醛、酮、酯、酸酐及二氧化碳的亲核加成反应与立体选择性产物。",
    "defaultAtoms": 239,
    "defaultBonds": 169
  },
  {
    "id": "grignard_cx",
    "commandId": "file.sample_grignard_cx",
    "name": "格氏试剂制备与官能团转化 (Grignard C-X)",
    "enName": "Grignard C-X",
    "fileName": "Grignard C-X.cdxml",
    "category": "有机化学反应机理",
    "description": "卤代烃与金属镁在无水乙醚中的自由基氧化加成机理及活性淬灭保护途径。",
    "defaultAtoms": 229,
    "defaultBonds": 111
  },
  {
    "id": "sn2_substitution",
    "commandId": "file.sample_sn2_substitution",
    "name": "亲核取代反应 Sn2 立体反转 (Nucleophilic Substitution Sn2)",
    "enName": "Nucleophilic Substitution Sn2",
    "fileName": "Nucleophilic Substitution Sn2.cdxml",
    "category": "有机化学反应机理",
    "description": "背面亲核进攻五配位双锥过渡态、Walden 构型反转机理及离去基团效应对比。",
    "defaultAtoms": 336,
    "defaultBonds": 208
  },
  {
    "id": "spps_peptide",
    "commandId": "file.sample_spps_peptide",
    "name": "Merrifield 固相多肽合成 (SPPS)",
    "enName": "Solid-phase Peptide Synthesis",
    "fileName": "Solid-phase Peptide Synthesis.cdxml",
    "category": "有机化学反应机理",
    "description": "Fmoc/Boc 保护基策略、树脂偶联、脱保护、缩合剂(HBTU/DCC)活化循环及最终树脂裂解机理。",
    "defaultAtoms": 124,
    "defaultBonds": 134
  },
  {
    "id": "carbon_hybridization",
    "commandId": "file.sample_carbon_hybridization",
    "name": "碳轨道杂化与立体几何 (Carbon Hybridization)",
    "enName": "Carbon Hybridization",
    "fileName": "Carbon Hybridization.cdxml",
    "category": "结构与立体化学",
    "description": "sp/sp2/sp3 杂化轨道空间构型、σ键与π键电子云重叠及成键夹角对比图解。",
    "defaultAtoms": 267,
    "defaultBonds": 205
  },
  {
    "id": "constitutional_isomerism",
    "commandId": "file.sample_constitutional_isomerism",
    "name": "构造异构体图谱 (Constitutional Isomerism)",
    "enName": "Constitutional Isomerism",
    "fileName": "Constitutional Isomerism.cdxml",
    "category": "结构与立体化学",
    "description": "碳链异构、位置异构、官能团异构及互变异构(酮-烯醇)的典型化学结构对比体系。",
    "defaultAtoms": 280,
    "defaultBonds": 261
  },
  {
    "id": "stereoisomerism",
    "commandId": "file.sample_stereoisomerism",
    "name": "立体异构全解析 (Stereoisomerism)",
    "enName": "Stereoisomerism",
    "fileName": "Stereoisomerism.cdxml",
    "category": "结构与立体化学",
    "description": "手性碳、手性轴、对映异构体(R/S)、非对映异构体、内消旋体与费歇尔投影式对比。",
    "defaultAtoms": 501,
    "defaultBonds": 430
  },
  {
    "id": "beta_cypermethrin",
    "commandId": "file.sample_beta_cypermethrin",
    "name": "高效氯氰菊酯立体构型 (β-Cypermethrin)",
    "enName": "b-Cypermethrin (stereochemistry)",
    "fileName": "b-Cypermethrin (stereochemistry).cdxml",
    "category": "结构与立体化学",
    "description": "拟除虫菊酯杀虫剂中环丙烷二氯乙烯基、手性氰醇酯八对对映异构体立体手性解析。",
    "defaultAtoms": 140,
    "defaultBonds": 150
  },
  {
    "id": "alcohol_metabolism",
    "commandId": "file.sample_alcohol_metabolism",
    "name": "乙醇代谢全通路 (Alcohol Metabolism)",
    "enName": "Alcohol Metabolism",
    "fileName": "Alcohol Metabolism.cdxml",
    "category": "生化代谢与多肽",
    "description": "乙醇经乙醇脱氢酶(ADH)与乙醛脱氢酶(ALDH)催化氧化为乙酸与乙酰辅酶A的完整生化通路及能量代谢级联。",
    "defaultAtoms": 80,
    "defaultBonds": 69
  },
  {
    "id": "catecholamines",
    "commandId": "file.sample_catecholamines",
    "name": "儿茶酚胺神经递质合成 (Catecholamines)",
    "enName": "Catecholamines",
    "fileName": "Catecholamines.cdxml",
    "category": "生化代谢与多肽",
    "description": "L-酪氨酸生成左旋多巴(L-DOPA)、多巴胺、去甲肾上腺素与肾上腺素的神经生化级联通路。",
    "defaultAtoms": 67,
    "defaultBonds": 65
  },
  {
    "id": "citric_acid_cycle",
    "commandId": "file.sample_citric_acid_cycle",
    "name": "柠檬酸循环 / 三羧酸循环 (Citric Acid Cycle)",
    "enName": "Citric Acid Cycle",
    "fileName": "Citric Acid Cycle.cdxml",
    "category": "生化代谢与多肽",
    "description": "草酰乙酸与乙酰辅酶A缩合启动 TCA 循环的八步酶促反应方程式、NADH/FADH2 能量生成标注。",
    "defaultAtoms": 315,
    "defaultBonds": 300
  },
  {
    "id": "creatine_synthesis",
    "commandId": "file.sample_creatine_synthesis",
    "name": "肌酸生物合成途径 (Creatine Synthesis)",
    "enName": "Creatine Synthesis",
    "fileName": "Creatine Synthesis.cdxml",
    "category": "生化代谢与多肽",
    "description": "精氨酸与甘氨酸转脒基生成胍乙酸，经 SAM 甲基化合成磷酸肌酸的能量储存途径。",
    "defaultAtoms": 55,
    "defaultBonds": 50
  },
  {
    "id": "cyclic_peptide",
    "commandId": "file.sample_cyclic_peptide",
    "name": "环肽立体骨架与侧链 (Cyclic Peptide)",
    "enName": "Cyclic Peptide",
    "fileName": "Cyclic Peptide.cdxml",
    "category": "生化代谢与多肽",
    "description": "大环环肽拓扑结构、D/L-构型交替残基与非天然氨基酸侧链氢键立体排列。",
    "defaultAtoms": 208,
    "defaultBonds": 224
  },
  {
    "id": "human_insulin",
    "commandId": "file.sample_human_insulin",
    "name": "人胰岛素二硫键完整结构 (Human Insulin)",
    "enName": "Human Insulin",
    "fileName": "Human Insulin.cdxml",
    "category": "生化代谢与多肽",
    "description": "A链(21残基)与B链(30残基)精确氨基酸序列、分子内/分子间三对共价二硫键网络。",
    "defaultAtoms": 614,
    "defaultBonds": 569
  },
  {
    "id": "pituitary_hormones",
    "commandId": "file.sample_pituitary_hormones",
    "name": "垂体激素化学结构全图 (Pituitary Hormones)",
    "enName": "Pituitary Hormones",
    "fileName": "Pituitary Hormones.cdxml",
    "category": "生化代谢与多肽",
    "description": "催产素(Oxytocin)、加压素、生长抑素等垂体分泌神经肽一级序列与环状骨架结构。",
    "defaultAtoms": 354,
    "defaultBonds": 338
  },
  {
    "id": "vasopressin_peptides",
    "commandId": "file.sample_vasopressin_peptides",
    "name": "血管加压素类似物家族 (Vasopressin Peptides)",
    "enName": "Vasopressin Peptides",
    "fileName": "Vasopressin Peptides.cdxml",
    "category": "生化代谢与多肽",
    "description": "精氨酸加压素(AVP)、赖氨酸加压素、特利加压素等同源九肽系列三维侧链排布对比。",
    "defaultAtoms": 1720,
    "defaultBonds": 1606
  },
  {
    "id": "antigen_pathway",
    "commandId": "file.sample_antigen_pathway",
    "name": "抗原提呈信号通路 (Antigen Pathway)",
    "enName": "Antigen Pathway",
    "fileName": "Antigen Pathway.cdxml",
    "category": "细胞生物与信号通路",
    "description": "MHC-I/II 分子抗原加工、转运蛋白 TAP 介导递呈及 T 细胞受体识别免疫级联。",
    "defaultAtoms": 9,
    "defaultBonds": 5
  },
  {
    "id": "cell_structure",
    "commandId": "file.sample_cell_structure",
    "name": "真核细胞超微结构图 (Cell Structure)",
    "enName": "Cell Structure",
    "fileName": "Cell Structure.cdxml",
    "category": "细胞生物与信号通路",
    "description": "细胞核、线粒体、内质网、高尔基体、溶酶体与细胞骨架的高精度生物示意图元。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "codon_triplets",
    "commandId": "file.sample_codon_triplets",
    "name": "遗传密码子三联体速查 (Codon Triplets)",
    "enName": "Codon Triplets",
    "fileName": "Codon Triplets.cdxml",
    "category": "细胞生物与信号通路",
    "description": "64 个标准 mRNA 密码子三联体与 20 种天然氨基酸及起始/终止密码子全对照图表。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "endocrine_system",
    "commandId": "file.sample_endocrine_system",
    "name": "人体内分泌系统与激素调控 (Endocrine System)",
    "enName": "Endocrine System",
    "fileName": "Endocrine System.cdxml",
    "category": "细胞生物与信号通路",
    "description": "下丘脑-垂体-靶腺轴、甲状腺、胰岛、肾上腺等主要内分泌器官及激素反馈调节全景。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "gpcr_pathway",
    "commandId": "file.sample_gpcr_pathway",
    "name": "G蛋白偶联受体信号网络 (GPCR Pathway)",
    "enName": "GPCR Pathway",
    "fileName": "GPCR Pathway.cdxml",
    "category": "细胞生物与信号通路",
    "description": "七次跨膜受体活化、异三聚体 G 蛋白解离、cAMP/PKA 及 PLC/IP3-DAG 第二信使信号放大通路。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "hiv_infections",
    "commandId": "file.sample_hiv_infections",
    "name": "HIV 病毒侵染与生命周期 (HIV Infection Cycle)",
    "enName": "HIV Infections",
    "fileName": "HIV Infections.cdxml",
    "category": "细胞生物与信号通路",
    "description": "病毒包膜 gp120/CD4 结合、膜融合逆转录、整合酶整合入宿主基因组及出芽成熟机理全图。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "jak_stat_pathway",
    "commandId": "file.sample_jak_stat_pathway",
    "name": "JAK-STAT 细胞因子信号传导 (JAK-STAT Pathway)",
    "enName": "JAK STAT Pathway",
    "fileName": "JAK STAT Pathway.cdxml",
    "category": "细胞生物与信号通路",
    "description": "细胞因子结合受体诱导二聚化、Janus 激酶自磷酸化及 STAT 蛋白转录激活通路。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "pten_pathway",
    "commandId": "file.sample_pten_pathway",
    "name": "PTEN 抑癌通路调控网络 (PTEN Pathway)",
    "enName": "PTEN Pathway",
    "fileName": "PTEN Pathway.cdxml",
    "category": "细胞生物与信号通路",
    "description": "磷酸酶 PTEN 去磷酸化 PIP3 为 PIP2，拮抗 PI3K-Akt 生存信号及细胞周期阻滞调控。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "rtk_ras_pathway",
    "commandId": "file.sample_rtk_ras_pathway",
    "name": "RTK-Ras-MAPK 信号传导通路 (RTK-RAS Pathway)",
    "enName": "RTKRAS Pathway",
    "fileName": "RTKRAS Pathway.cdxml",
    "category": "细胞生物与信号通路",
    "description": "受体酪氨酸激酶自身磷酸化结合 Grb2-SOS、激活原癌基因 Ras 及三级 Raf-MEK-ERK 级联。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "mtor_signalling",
    "commandId": "file.sample_mtor_signalling",
    "name": "mTOR 营养代谢感应通路 (mTOR Signalling)",
    "enName": "mTor Signalling",
    "fileName": "mTor Signalling.cdxml",
    "category": "细胞生物与信号通路",
    "description": "mTORC1 与 mTORC2 复合体对氨基酸、生长因子及能量状态(AMPK)响应调控网络。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "p53_pathway",
    "commandId": "file.sample_p53_pathway",
    "name": "p53 DNA 损伤修复与凋亡通路 (p53 Pathway)",
    "enName": "p53 Pathway",
    "fileName": "p53 Pathway.cdxml",
    "category": "细胞生物与信号通路",
    "description": "ATM/ATR 激酶活化 p53、p21 细胞周期阻滞及促凋亡基因 Bax/PUMA 转录诱导网络。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "pbi_plasmid",
    "commandId": "file.sample_pbi_plasmid",
    "name": "pBI 质粒表达载体物理图谱 (pBI Plasmid)",
    "enName": "pBI Plasmid",
    "fileName": "pBI Plasmid.cdxml",
    "category": "细胞生物与信号通路",
    "description": "GUS 报告基因、CaMV 35S 启动子、NOS 终止子及卡那霉素抗性基因环状质粒限制性酶切图谱。",
    "defaultAtoms": 0,
    "defaultBonds": 0
  },
  {
    "id": "hotkeys_macos",
    "commandId": "file.sample_hotkeys_macos",
    "name": "ChemDraw macOS 热键全图速查 (Hotkeys macOS)",
    "enName": "Hotkeys Cheat Sheet for macOS",
    "fileName": "Hotkeys Cheat Sheet for macOS.cdxml",
    "category": "官方热键与速查手册",
    "description": "针对苹果键盘 Command/Option/Control 优化的单键原子标记与快捷键键位全景速查大图。",
    "defaultAtoms": 473,
    "defaultBonds": 397
  },
  {
    "id": "hotkeys",
    "commandId": "file.sample_hotkeys",
    "name": "ChemDraw 键盘热键全图速查 (Hotkeys Cheat Sheet)",
    "enName": "Hotkeys Cheat Sheet",
    "fileName": "Hotkeys Cheat Sheet.cdxml",
    "category": "官方热键与速查手册",
    "description": "元素周期表快捷键、杂化形式、常用保护基与反应箭头单键触发映射表。",
    "defaultAtoms": 473,
    "defaultBonds": 397
  },
  {
    "id": "shortcuts_macos",
    "commandId": "file.sample_shortcuts_macos",
    "name": "macOS 快捷键速查表 (Shortcuts macOS)",
    "enName": "Shortcuts Cheat Sheet for macOS",
    "fileName": "Shortcuts Cheat Sheet for macOS.cdxml",
    "category": "官方热键与速查手册",
    "description": "绘图工具切换、格式排版、手性标注与多文档视图管理的苹果平台快捷键大卡。",
    "defaultAtoms": 481,
    "defaultBonds": 479
  },
  {
    "id": "shortcuts",
    "commandId": "file.sample_shortcuts",
    "name": "常用快捷键全图速查表 (Shortcuts Cheat Sheet)",
    "enName": "Shortcuts Cheat Sheet",
    "fileName": "Shortcuts Cheat Sheet.cdxml",
    "category": "官方热键与速查手册",
    "description": "绘图效率工具快捷键、结构清理 Clean Up、手性计算与三维构象查看全量键位表。",
    "defaultAtoms": 481,
    "defaultBonds": 479
  }
];

export function getChemicalSampleById(id: string): ChemicalSampleMetadata | undefined {
  if (!id) return undefined;
  const norm = id.trim().toLowerCase().replace(/^file\.sample_/, '').replace(/^sample_/, '');
  // Backward compatibility alias map for legacy demo ids
  const ALIAS_MAP: Record<string, string> = {
    aspirin_synthesis: 'condensation',
    penicillin_g: 'cyclic_peptide',
    paclitaxel: 'stereoisomerism',
    caffeine: 'catecholamines',
    cholesterol: 'carbon_hybridization',
    graphene: 'constitutional_isomerism',
    glucose: 'citric_acid_cycle',
    quinine: 'sn2_substitution',
  };
  const targetId = ALIAS_MAP[norm] || norm;
  return OFFICIAL_CHEMICAL_SAMPLES.find(
    s => s.id === targetId ||
         s.commandId === id ||
         s.fileName.toLowerCase() === norm ||
         s.enName.toLowerCase() === norm
  );
}

export function getSampleFileNameById(id: string): string | undefined {
  return getChemicalSampleById(id)?.fileName;
}

import { i18nManager } from '../../i18n';

export function getSampleDisplayName(sample: ChemicalSampleMetadata): string {
  const loc = i18nManager.getLocale();
  if (loc === 'zh-CN') {
    return sample.name;
  }
  return sample.enName ? `${sample.enName} (${sample.name.split(' (')[0]})` : sample.name;
}
