# ChemDraw Professional 36 Main Tools & SubToolbars 逆向工程分析报告

## 1. 概述与逆向目标
- **逆向目标**：ChemDraw Professional 官方主快捷工具栏（Main Toolbar）及二级弹出工具栏（SubToolbars）的结构与功能完整映射。
- **证据源 (Ground Truth Evidence)**：
  - 应用路径：`/Applications/ChemDraw.app`
  - 主工具栏定义文件：`/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/ChemDraw Professional/Themes/ChemDraw/XML/Toolbars/Main_Toolbar.xml`
  - 子工具栏定义文件集合：`/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/XML/Toolbars/*.xml`
  - 动态库符号：`/Applications/ChemDraw.app/Contents/Frameworks/ChemDrawUI.framework/Versions/Current/ChemDrawUI`

---

## 2. ChemDraw 官方主快捷工具栏（36 个快捷工具槽位完整布局）

官方主快捷工具栏采用 2 列 × 18 行（`columns="18" rows="2" defaultOrientation="vertical"`）的经典网格，共计 **36 个工具槽位**：

| 槽位 | 坐标 (Col, Row) | 按钮 ID | 按钮类型 | 绑定命令 (Command) | 关联子工具栏 (SubToolbar) | 官方图标键名 (SharedGraphic) |
|---|---|---|---|---|---|---|
| **01** | Col 1, Row 1 | `Lasso_ButtonID` | `toggle` | `chooseSelectionTool_Lasso` | - | `Main_Lasso` (套索选择) |
| **02** | Col 1, Row 2 | `Marquee_ButtonID` | `toggle` | `chooseSelectionTool_Marquee` | - | `Main_Marquee` (框选/矩形选择) |
| **03** | Col 2, Row 1 | `StructurePerspective_ButtonID` | `toggle` | `chooseStructurePerspectiveTool` | - | `Main_Structure_Perspective` (3D结构透视旋转) |
| **04** | Col 2, Row 2 | `Fragmentation_ButtonID` | `subToolbar` | `chooseFragmentationTool_Current` | `FragmentationToolBarID` (质谱碎裂线/离子裂解) | 默认上次选择 |
| **05** | Col 3, Row 1 | `SolidBond_ButtonID` | `toggle` | `chooseBondTool_Solid` | - | `Main_Solid_Bond` (单键/实线键) |
| **06** | Col 3, Row 2 | `Eraser_ButtonID` | `toggle` | `chooseEdittingTool_Eraser` | - | `Main_Eraser` (橡皮擦) |
| **07** | Col 4, Row 1 | `MultipBonds_ButtonID` | `subToolbar` | `chooseMultipleBondTool_Current` | `MultipleBondsToolBarID` (多重键工具栏) | 默认上次选择 |
| **08** | Col 4, Row 2 | `Text_ButtonID` | `toggle` | `chooseEdittingTool_Text` | - | `Main_Text` (文本/原子标签) |
| **09** | Col 5, Row 1 | `DottedDashed_ButtonID` | `subToolbar` | `chooseDottedDashedBondTool_Current` | `DottedDashedToolBarID` (虚线/点线键) | 默认上次选择 |
| **10** | Col 5, Row 2 | `Pen_ButtonID` | `subToolbar` | `choosePenTool_Current` | `PenToolBarID` (钢笔/贝塞尔曲线) | 默认上次选择 |
| **11** | Col 6, Row 1 | `HashedBond_ButtonID` | `toggle` | `chooseBondTool_Hashed` | - | `Main_Hashed_Bond` (虚线单键) |
| **12** | Col 6, Row 2 | `Arrow_ButtonID` | `subToolbar` | `chooseArrowTool_Current` | `ArrowToolBarID` (反应箭头集) | 默认上次选择 |
| **13** | Col 7, Row 1 | `HashedWedgedBond_ButtonID` | `toggle` | `chooseBondTool_Hashed_Wedged` | - | `Main_Hashed_Wedged_Bond` (虚楔形键/向后键) |
| **14** | Col 7, Row 2 | `Orbitals_ButtonID` | `subToolbar` | `chooseOrbitalTool_Current` | `OrbitalsToolBarID` (轨道工具集) | 默认上次选择 |
| **15** | Col 8, Row 1 | `BoldBond_ButtonID` | `toggle` | `chooseBondTool_Bold` | - | `Main_Bold_Bond` (加粗实线键) |
| **16** | Col 8, Row 2 | `Drawing_ButtonID` | `subToolbar` | `chooseDrawingTool_Current` | `DrawingToolBarID` (图形绘制/几何图形) | 默认上次选择 |
| **17** | Col 9, Row 1 | `WedgedBond_ButtonID` | `toggle` | `chooseBondTool_Wedged` | - | `Main_Wedged_Bond` (实楔形键/向前键) |
| **18** | Col 9, Row 2 | `Bracket_ButtonID` | `subToolbar` | `chooseBracketTool_Current` | `BracketToolBarID` (括号/聚合物括号) | 默认上次选择 |
| **19** | Col 10, Row 1 | `HollowWedgedBond_ButtonID` | `toggle` | `chooseBondTool_Hollow_Wedged` | - | `Main_Hollow_Wedged_Bond` (空心楔形键) |
| **20** | Col 10, Row 2 | `ChemicalSymbols_ButtonID` | `subToolbar` | `chooseChemicalSymbolTool_Current` | `ChemicalSymbolsToolBarID` (电荷与化学符号) | 默认上次选择 |
| **21** | Col 11, Row 1 | `WavyBond_ButtonID` | `toggle` | `chooseBondTool_Wavy` | - | `Main_Wavy_Bond` (波浪键/立体异构未知键) |
| **22** | Col 11, Row 2 | `Query_ButtonID` | `subToolbar` | `chooseQueryTool_Current` | `QueryToolBarID` (查询结构工具栏) | 默认上次选择 |
| **23** | Col 12, Row 1 | `Table_ButtonID` | `toggle` | `chooseTableTool` | - | `TableTool` (表格工具) |
| **24** | Col 12, Row 2 | `ChromatographyToolsButtonID`| `subToolbar` | `chooseChromatographyTool_Current` | `ChromatographyToolBarID` (色谱工具：TLC板与凝胶电泳GEP) | 默认上次选择 |
| **25** | Col 13, Row 1 | `Chain_ButtonID` | `subToolbar` | `chooseChainTool_Current` | `ChainToolBarID` (无环脂肪链/环戊二烯基链) | 默认上次选择 |
| **26** | Col 13, Row 2 | `Templates_ButtonID` | `subToolbar` | `chooseTemplateTool` | `TemplatesToolBarID` (结构模板库) | `Main_Templates` |
| **27** | Col 14, Row 1 | `Cyclopropane_ButtonID` | `toggle` | `chooseRingTool_Cyclopropane` | - | `Main_Cyclopropane` (环丙烷) |
| **28** | Col 14, Row 2 | `Cyclobutane_ButtonID` | `toggle` | `chooseRingTool_Cyclobutane` | - | `Main_Cyclobutane` (环丁烷) |
| **29** | Col 15, Row 1 | `Cyclopentane_ButtonID` | `toggle` | `chooseRingTool_Cyclopentane` | - | `Main_Cyclopentane` (环戊烷) |
| **30** | Col 15, Row 2 | `Cyclohexane_ButtonID` | `toggle` | `chooseRingTool_Cyclohexane` | - | `Main_Cyclohexane` (环己烷) |
| **31** | Col 16, Row 1 | `Cycloheptane_ButtonID` | `toggle` | `chooseRingTool_Cycloheptane` | - | `Main_Cycloheptane` (环庚烷) |
| **32** | Col 16, Row 2 | `Cyclooctane_ButtonID` | `toggle` | `chooseRingTool_Cyclooctane` | - | `Main_Cyclooctane` (环辛烷) |
| **33** | Col 17, Row 1 | `ChairCyclohexane1_ButtonID` | `toggle` | `chooseRingTool_Chair_Cyclohexane1` | - | `Main_Chair_Cyclohexane1` (椅式构象1) |
| **34** | Col 17, Row 2 | `ChairCyclohexane2_ButtonID` | `toggle` | `chooseRingTool_Chair_Cyclohexane2` | - | `Main_Chair_Cyclohexane2` (椅式构象2) |
| **35** | Col 18, Row 1 | `Cyclopentadiene_ButtonID` | `toggle` | `chooseRingTool_Cyclopentadiene` | - | `Main_Cyclopentadiene` (环戊二烯) |
| **36** | Col 18, Row 2 | `Benzene_ButtonID` | `toggle` | `chooseRingTool_Benzene` | - | `Main_Benzene` (苯环) |

---

## 3. 各子工具栏（SubToolbars）功能细节逆向

主工具栏上的 `subToolbar` 拥有二级展开能力。以下为对应的子面板详情：

### 1) MultipleBondsToolBarID (多重键，12 项)
- 双键 (Double Bond)
- 顺式/反式双键
- 三键 (Triple Bond)
- 四重键 (Quadruple Bond)
- 配位键/配体单键 (Dative Bond)
- 双重配位键 (Double Dative)
- 半键 / 芳香半单键

### 2) DottedDashedToolBarID (虚线/点线键，2 项)
- 点线键 (Dotted Bond)
- 短虚线键 (Dashed Bond)

### 3) PenToolBarID (钢笔曲线，2 项)
- 绘制贝塞尔平滑曲线 (Draw Curve)
- 编辑曲线锚点 (Edit Curve)

### 4) ArrowToolBarID (反应箭头集，56 项)
- 正向全箭头、平衡箭头、逆合成双线箭头、弯曲电子转移单/双翼箭头、共振双向箭头等。

### 5) OrbitalsToolBarID (分子与原子轨道，21 项)
- s轨道、p轨道、杂化sp/sp2/sp3轨道、d/dz2轨道（带正负极性相位阴影）。

### 6) DrawingToolBarID (绘图元素，32 项)
- 矩形、椭圆、圆弧、多边形、立体圆柱体、三棱锥等基本画元。

### 7) BracketToolBarID (括号/聚合物标注，8 项)
- 方括号 `[]`、圆括号 `()`、花括号 `{}`、聚合物交联标注括号。

### 8) ChemicalSymbolsToolBarID (化学符号，16 项)
- 正电荷 `(+)`、负电荷 `(-)`、自由基单点 `(•)`、双自由基/孤对电子 `(••)`、部分正电荷 `δ+`、部分负电荷 `δ-` 等。

### 9) QueryToolBarID (化学查询特征，6 项)
- 自由度约束、取代位点、环连接约束等查询标记。

### 10) ChromatographyToolBarID (色谱分析，2 项)
- TLC 薄层色谱板 (TLC Plate Tool)
- GEP 凝胶电泳图谱 (GEP Plate Tool)

### 11) ChainToolBarID (碳链工具，2 项)
- 无环脂肪烃链工具 (Acyclic Chain Tool)
- 环戊二烯基金属配位环链

---

## 4. chemdraw-rs `chem_tools` 当前现状与对齐方案

### 差距分析：
1. **主栏排列非 ChemDraw 官方 36 槽位**：原代码槽位顺序混乱，缺少部分标志性二级工具。
2. **缺失关键槽位**：
   - `StructurePerspective` (3D 结构透视旋转)
   - `Chromatography` (TLC 薄层色谱板 / 凝胶电泳)
   - `Orbitals` (轨道工具)
   - `Query` (结构检索工具)
   - `Table` (表格绘制工具)
3. **按钮对齐要求**：
   - 必须保持 18 列 × 2 行（或折行纵向 2 列 × 18 行）的官方 36 个槽位精确顺序。
   - 每个具有二级工具栏的按钮，支持长按或点击角标展开 ChemDraw 风格的浮动子工具栏。
