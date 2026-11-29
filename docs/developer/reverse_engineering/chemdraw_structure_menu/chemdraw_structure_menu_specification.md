# ChemDraw 26 Structure (结构) 菜单逆向工程与技术规范

本规范基于商业旗舰化学绘图软件 **ChemDraw Professional (v26.0.0.6599, macOS Universal)** 的核心二进制库与资源文件（`/Applications/ChemDraw.app`、`ChemDrawBase.framework`、`ChemDrawUI.framework`、`Menus.xml`、`CommandDefinitions.xml` 及 Cocoa NIB）提取的原始事实，对 `Structure` (结构) 菜单体系进行全景逆向解析与技术规范归档。

---

## 1. Structure 菜单完整拓扑层级 (Architecture Topology)

ChemDraw 的 `Structure` 菜单由 **29 项一级操作** 与 **2 大核心二级级联子菜单**（共计 **42 项功能与命令**）构成：

```
Structure (结构菜单) [StructureMenuID]
├── Atom Properties... (原子物理/化学与查询属性对话框) [MenuItem_AtomProperties] ──▶ showAtomPropertiesDialog
├── Bond Properties... (化学键几何类型与查询属性对话框) [MenuItem_BondProperties] ──▶ showBondPropertiesDialog
├── Bracket Properties... (聚合物/片段括号属性对话框) [MenuItem_BracketProperties] ──▶ showBracketPropertiesDialog
├── ---------------------------------------- [Separator]
├── Check Structure (化学结构合法性与价态规范检查) [MenuItem_CheckStructure] (⇧⌘K) ──▶ checkStructure
├── Clean Up Structure (2D 分子坐标正交化与力导向整理) [MenuItem_CleanUpStructure] (⌘K) ──▶ cleanStructure
├── Clean Up Reaction (化学反应式方程式对齐与排版整理) [MenuItem_CleanUpReaction] (⇧⌘X) ──▶ cleanReaction
├── Augmented Clean Up Reaction (增强型反应式与配平整理) [MenuItem_Structure_AugmentedCleanupReaction] ──▶ augmentedCleanReaction
├── Clean Up Biopolymer (生物大分子/多肽/核酸残基链排版整理) [MenuItem_CleanUpSequence] ──▶ cleanBiopolymer
├── 3D Clean Up (三维力场优化与几何构象计算) [MenuItem_2DTo3D] (⇧⌘D) ──▶ 2DTo3D
├── Expand Label (展开官能团与通用标签为显式原子骨架) [MenuItem_ExpandLabel] ──▶ expandLabel
├── Contract Label (将显式子结构收缩缩写为官能团文本) [MenuItem_ContractLabel] ──▶ contractLabel
├── Expand Generic Structure (展开 Markush 通用结构为具体分子列举) [MenuItem_ExpandGenericStructure] ──▶ expandGenericStructure
├── Expand Generic Structure to SDF... (将 Markush 结构枚举批量导出为 SD 文件) [MenuItem_ExpandGenericStructureToSD] ──▶ expandGenericStructureToSD
├── Toggle Aromatic Display (切换芳香环 Kekulé 凯库勒式 / 离域圆圈显示) [MenuItem_ToggleKekulization] (⌥k) ──▶ toggleKekulization
├── Toggle Hydrogen Display (切换骨架显式碳氢与隐式氢显示) [MenuItem_ToggleHydrogenDisplay] ──▶ toggleHydrogenDisplay
├── Structure Perspective (空间立体三维透视投影深度效果) [MenuItem_ToggleStructurePerspective] (⌥s) ──▶ toggleStructurePerspective
├── ---------------------------------------- [Separator]
├── Add Multi-Center Attachment (添加金属有机多中心配位结合点) [MenuItem_AddMultiCenterAttachment] ──▶ addMultiCenterAttachment
├── Add Variable Attachment (添加可变位置 Markush 取代位点) [MenuItem_AddVariableAttachment] ──▶ addVariableAttachment
├── R-Logic Query... (Markush R-基团发生逻辑与出现次数约束) [MenuItem_RLogicQuery] ──▶ showRLogicQueryDialog
├── Add 3D Property (添加三维空间几何测量属性) ▶ [Add3DPropertyMenuID]
│   ├── Angle (三原子夹角约束) [MenuItem_Add3DProperty_Angle]
│   ├── Dihedral (四原子二面角扭转角约束) [MenuItem_Add3DProperty_Dihedral]
│   ├── Distance (双原子欧氏几何距离) [MenuItem_Add3DProperty_Distance]
│   ├── Line (参考准线) [MenuItem_Add3DProperty_Line]
│   ├── Plane (三点参考基准平面) [MenuItem_Add3DProperty_Plane]
│   ├── Exclusion Sphere (空间排除球位阻约束) [MenuItem_Add3DProperty_ExclusionSphere]
│   ├── Normal (参考平面法向量) [MenuItem_Add3DProperty_Normal]
│   ├── Point (三维特征点) [MenuItem_Add3DProperty_Point]
│   └── Centroid (多原子环几何质心) [MenuItem_Add3DProperty_Centroid]
├── Enhanced Stereochemistry (扩展手性与高级立体化学标记) ▶ [EnhancedStereochemistryMenuID]
│   ├── Clear All (清除选中中心的所有增强手性标记) [MenuItem_EnhancedStereochemistry_ClearAll]
│   ├── Mark as Absolute (标记为单一已知绝对构型 ABS) [MenuItem_EnhancedStereochemistry_MarkAsAbsolute]
│   ├── Create Or Group (创建相对手性组 or1, or2...) [MenuItem_EnhancedStereochemistry_CreateOrGroup]
│   └── Create And Group (创建外消旋/等比混合手性组 &1, &2...) [MenuItem_EnhancedStereochemistry_CreateAndGroup]
├── ---------------------------------------- [Separator]
├── Map Reaction Atoms (反应物-产物原子守恒编号自动示踪 AAM) [MenuItem_MapReactionAtoms] ──▶ mapReactionAtoms
├── Clear Reaction Map (清除全部原子映射标号) [MenuItem_ClearReactionMap] ──▶ clearReactionMap
├── Analyze Stoichiometry (反应摩尔质量与化学计量比平衡报表) [MenuItem_AnalyzeStoichiometry] ──▶ analyzeStoichiometry
├── Autonumber Reaction (对反应物、试剂与产物进行自动化编号) [MenuItem_AutoNumberReaction] ──▶ autoNumberReaction
├── Clear Reaction Numbers (清除反应方程式中的序号标记) [MenuItem_AutoNumberReactionClear] ──▶ clearReactionNumbers
├── ---------------------------------------- [Separator]
├── Predict ¹H-NMR Shifts (基于数据库与拓扑的核磁共振质子谱预测) [MenuItem_Predict1HNMR] ──▶ predict1HNMR
├── Predict ¹³C-NMR Shifts (核磁共振碳谱化学位移预测) [MenuItem_Predict13CNMR] ──▶ predict13CNMR
├── Make Spectrum-Structure Assignment (将实验谱峰与分子原子建立关联) [MenuItem_MakeSpectrumStructureAssignment] ──▶ makeAssignment
├── Clear Spectrum-Structure Assignment (清除谱图谱峰与分子结构的关联) [MenuItem_ClearSpectrumStructureAssignment] ──▶ clearAssignment
├── ---------------------------------------- [Separator]
├── Add Structure to Dictionary... (将当前分子登记至用户自定义化学词典) [MenuItem_AddStructToDictionary] ──▶ addStructureToDictionary
├── Define Nickname... (定义分子片段/保护基缩写代码) [MenuItem_DefineNickname] ──▶ defineNickname
├── Convert Name to Structure (根据 IUPAC/常用化学品英文名构建结构) [MenuItem_ConvertNameToStructure] (⇧⌘N) ──▶ nameToStructure
└── Convert Structure to Name (将选中分子解析生成 IUPAC 系统命名) [MenuItem_ConvertStructureToName] (⌥⌘N) ──▶ structureToName
```

---

## 2. 核心底层机理与算法模型 (Deep Technical Analysis)

### 2.1 2D 坐标美化与力导向拓扑整理 (Clean Up Structure)
- **底层入口**：`cleanStructure` (快捷键：`⌘K` / ChemDraw 传统键位 `⇧⌘K`)。
- **算法模型**：
  1. **环系刚体模板匹配**：先将标准稠环（如萘、蒽、甾体、金刚烷）匹配到内置平面多边形模板；
  2. **力导向松弛 (Spring-Electrical Model)**：对于非环脂肪链与取代基，将化学键建模为胡克弹性弹簧（平衡长度为 $L_0 = \text{standard\_bond\_length}$，标准角度 $120^\circ$ 或 $108^\circ$），非键合原子之间施加静电斥力模型，防止原子与化学键交叉；
  3. **立体构型维持**：在力导向迭代求解过程中，计算原子顺时针/逆时针旋向性，确保手性中心（$R/S$）与双键几何异构（$E/Z$）不发生翻转。

### 2.2 化学名称与结构双向互转 (Name <-> Structure)
- **Name to Structure (⇧⌘N)**：
  - 基于 Lexer/Parser 语法解析器，将 IUPAC 命名（如 `2-acetoxybenzoic acid`）拆解为主链（`benzoic acid`）、取代基（`acetoxy`）、位次（`2-`），生成分子图节点并赋予标准键长构型。
- **Structure to Name (⌥⌘N)**：
  - 从分子图拓扑提取最大连续碳链、官能团最高优先级评定（酸 > 酯 > 酰胺 > 腈 > 醛 > 酮 > 醇 > 胺 > 烯 > 炔 > 烷），自动生成符合 IUPAC Blue Book 规范的命名。

### 2.3 扩展立体化学标记 (Enhanced Stereochemistry)
- 遵循 IUPAC 与 MDL Enhanced Stereochemistry 标准规范：
  - **ABS (Absolute)**：该手性中心构型严格已知且为单一立体异构体；
  - **OR Group (or1, or2...)**：相对手性已知（若此中心为 R，则另一个指定中心必为 S），但未确定绝对构型；
  - **AND Group (&1, &2...)**：外消旋混合物或已知比例对映异构体混合物。

### 2.4 反应式原子自动示踪与配平 (Reaction Mapping & Stoichiometry)
- **Map Reaction Atoms (AAM)**：
  - 采用最大公共边缘子图同构算法（MCES），追踪反应物到产物化学键断裂与生成的最小能量重排路径，将保留的反应物原子与其对应的产物原子标注唯一映射编号（如 `:1`, `:2`）。

---

## 3. Rust Crate 架构实施规划建议

为保证高性能、多线程与交叉编译能力，所有复杂的化学拓扑与图计算统一放在核心 crate (`chemdraw-core` / `chemdraw-chem`) 中：
1. **`chemdraw-graph`**：图同构、广度/深度遍历、环检测（SSSR, Smallest Set of Smallest Rings）；
2. **`chemdraw-layout`**：力导向坐标整理 (Clean Up)、模板吸附与正交排版；
3. **`chemdraw-stereo`**：CIP (Cahn-Ingold-Prelog) 规则求解与增强手性 group 编码；
4. **`chemdraw-reaction`**：反应物-产物图匹配、原子示踪 AAM 与反应配平。
