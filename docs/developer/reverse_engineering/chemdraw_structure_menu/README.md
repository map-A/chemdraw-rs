# ChemDraw 26 (macOS) Structure 菜单及二级子菜单逆向工程与 ChemDraw-RS 对比分析

本目录基于 `$reverse-engineer-anything` 逆向工程方法论，对 macOS 本机商业专业化学绘图旗舰软件 **ChemDraw Professional (v26.0.0.6599)** 的 `Structure` (结构) 菜单、全部直属二级子菜单 (`Add 3D Property ▶`, `Enhanced Stereochemistry ▶`)、化学查询/微观属性级联子菜单 (`Substituents`, `Bond Variations`, `Bracket Usage`)、底层化学图论/拓扑算法库 (`ChemDrawBase.framework`, `CoreChemistry.framework`) 以及关联的 Cocoa 对话框控制器 (`ChemDrawUI.framework`) 进行了深入的静态逆向、符号萃取与架构分析，并与本项目 **ChemDraw-RS** 当前的结构引擎 (`plugins/structure/`, `plugins/spectroscopy/`, `crates/chemdraw-core/`) 进行了全维度的横向与纵向对比。

---

## 目录结构说明

```
docs/developer/reverse_engineering/chemdraw_structure_menu/
├── README.md                              # 本索引与概览文档
├── chemdraw_structure_menu_specification.md # Structure 菜单及二级子菜单全景逆向规范文档
├── comparative_analysis.md                # ChemDraw 与 ChemDraw-RS 全维度对比分析 (含二级子菜单矩阵)
├── roadmap_recommendations.md             # 架构演进路线图与功能落地建议
└── raw_evidence/                          # 从目标 App 中静态提取的原始证据文件
    ├── chemdraw_structure_menu_xml.xml    # Menus.xml 中的 Structure 菜单与全部子菜单定义
    ├── chemdraw_structure_submenus_complete.xml # 29 个相关子菜单与 184 项共享菜单条目的完整 XML 提取
    ├── chemdraw_structure_commands.xml    # CommandDefinitions.xml 中全部 46 个结构指令与快捷键定义
    ├── chemdraw_structure_symbols.txt     # ChemDrawBase/ChemDrawUI/CoreChemistry 结构符号表
    ├── chemdraw_structure_dialogs_list.txt # Cocoa NIB 对话框控制器字符串提取清单
    └── chemdraw_enhanced_stereo_specification.json # ChemDraw 高级立体化学 (ABS/OR/AND) 规范
```

---

## 核心逆向发现：Structure 菜单与其二级子菜单双层体系

ChemDraw 的 `Structure` 菜单不仅仅是单一层级的命令列表，而是构筑了“**顶层主功能菜单**”与“**微观图元/化学查询级联二级/三级子菜单**”的完整层次：

### 1. 顶层主菜单直属二级子菜单 (Direct Submenus)
- **`Add 3D Property ▶` (添加三维几何属性与约束，9 项)**：
  - `Angle` (键角约束 / 3点)
  - `Dihedral` (二面角约束 / 4点)
  - `Distance` (空间距离约束 / 2点)
  - `Line` (空间参考线)
  - `Plane` (空间拟合参考平面)
  - `Exclusion Sphere` (空间位阻排斥球)
  - `Normal` (法向量)
  - `Point` (三维自由参考点)
  - `Centroid` (多原子几何质心)
- **`Enhanced Stereochemistry ▶` (扩展手性立体化学群组，4 项)**：
  - `Clear All` (清除所有手性标记)
  - `Mark as Absolute` (标记为单一对映异构体已知绝对构型: `ABS`)
  - `Create Or Group` (创建相对手性组: `or1`, `or2`...，相对顺反已知，绝对手性未知)
  - `Create And Group` (创建外消旋/等比混合组: `&1`, `&2`...，对映体混合物)

### 2. 微观图元属性与化学查询级联二级子菜单 (Query & Variation Submenus)
通过 `Atom Properties...`、`Bond Properties...`、`Bracket Properties...` 以及画布右键上下文菜单调起：
- **原子查询与微观属性**：
  - `Substituents ▶`：`Unspecified`、`Free Sites: 0~4`、`Up To: 0~4`、`Exactly: 0~4` (弹窗支持 0~15)
  - `Implicit Hydrogens ▶`：`Allowed`、`Not Allowed`
  - `Ring Bond Count ▶`：`Any`、`No Ring Bonds`、`As Drawn`、`Simple Ring`、`Fusion`、`Spiro or Higher`
  - `Unsaturation ▶`：`Unspecified`、`Must Be Absent`、`Must Be Present`
  - `Reaction Change ▶`：`May Be Anything`、`Must Be As Specified`
  - `Reaction Stereo ▶`：`Any`、`Inversion`、`Retention`
  - `Translation ▶`：`Equal`、`Broad`、`Narrow`、`Any`
  - `Isotopic Abundance ▶`：`Natural`、`Enriched`、`Deficient`、`Nonnatural`
  - `Abnormal Valence ▶`：`Not Allowed`、`Allowed`
  - `Insert Generic Label ▶`：通配符基团 `A`, `Q`, `M`, `X`, `Ar`, `Cy`, `Hal`, `Het`, `Alk`
- **化学键变体与拓扑查询**：
  - `Single ▶`：9 种变体 (Plain, Dashed, Hashed, Hashed Wedged, Bold, Bold Wedged, Hollow Wedged, Dative, Wavy)
  - `Double ▶`：5 种变体 (Plain, Bold, Double Either 顺反交叉, Tautomeric, Aromatic)
  - `Triple & Quadruple ▶`：标准三键与金属四重键
  - `Query Bonds ▶`：`Any`, `S/D`, `S/A`, `D/A`
  - `Bond Position ▶`：`Automatic`, `Left/Top`, `Centered`, `Right/Bottom`
  - `Topology ▶`：`Unspecified`, `Ring`, `Chain`, `Ring or Chain`
  - `Reaction Center ▶`：`Center`, `Make/Break`, `Change`, `Make and Change`, `Not Center`, `Not Modified`, `Unmapped`
- **聚合物与括号属性**：
  - `Bracket Usage ▶`：17 种类型 (`SRU`, `Mer`, `Monomer`, `Copolymer` 4种, `Crosslink`, `Component` 等)
  - `Repeat Pattern ▶`：`Head-to-Tail`, `Head-to-Head`, `Either/Unknown`
  - `Flip Type ▶`：`Unspecified`, `No Flip`, `Flip`

---

## 文档索引

- [1. ChemDraw Structure 菜单及二级子菜单全景逆向规范](./chemdraw_structure_menu_specification.md)
- [2. ChemDraw vs ChemDraw-RS 深度对比分析 (含二级子菜单矩阵)](./comparative_analysis.md)
- [3. ChemDraw-RS 功能演进与落地建议](./roadmap_recommendations.md)
