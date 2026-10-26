# ChemDraw 26 (macOS) View (视图) 菜单及其二级子菜单全景逆向规范文档

本规范文档基于从 macOS 本机安装的商业专业化学绘图旗舰软件 **ChemDraw Professional v26.0.0.6599 (`com.revvity.ChemDraw`)** 静态逆向提取的 XML 菜单配置、命令描述、C++/Objective-C 动态库符号及 Cocoa NIB 资源编写。

---

## 1. 目标系统与逆向基准

- **应用程序路径**：`/Applications/ChemDraw.app`
- **核心二进制与计算引擎**：
  - `ChemDrawBase.framework` (C++ 图元拓扑模型、视口分割跟踪器 `SplitterTracker`、模板工具栏控制器 `CDTemplateToolbarController`、XML 工具栏视图控制器 `CDXMLToolbarViewController`)
  - `ChemDrawUI.framework` (Cocoa 界面与浮窗控制器、CAD 几何度量监听器 `CDInfoToolbarTrackingListener`、化学分析窗口 `CDAnalysisToolbarController`、理化性质计算窗口 `CDChemicalPropertiesToolbarController`、元素周期表 `CDPeriodicTableToolbarController`、自定义缩放弹窗 `OtherMagDialogController`)
  - `CoreChemistry.framework` (底层化学拓扑感知核、价态异常与化学警告标记核、化学反应组分拓扑分析核)
- **提取源配置文件与资源**：
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/XML/Menus/Menus.xml`
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/ChemDraw Professional/XML/Menus/Menus.xml`
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/XML/Commands/CommandDefinitions.xml`
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Templates/*.ctp` (30 个内置专业化学模板库)
  - `/Applications/ChemDraw.app/Contents/Frameworks/ChemDrawUI.framework/Versions/A/Resources/*.nib`

---

## 2. View 菜单全景与二级/多级子菜单树状层次

在 ChemDraw Professional GUI 体系中，`ViewMenuID` 聚合了 CAD 绘图辅助网格、浮动工具箱显隐控制、实时化学物化分析视窗、外挂数据库联动、实时化学有效性警告、多级视口比例缩放以及视口分割器等 **33 项顶层菜单项**，并内嵌多达 **3 大核心二级子菜单**（`Other Toolbars ▶`、`Templates ▶`、`Zoom ▶`）与右键工具栏上下文菜单（`ToolbarContextual`）。

```
View (视图菜单) [ViewMenuID]
├── Show Crosshair [MenuItem_ShowCrosshair] (快捷键: ⌥X / Win: H) ──▶ toggleCrosshairs
├── Show Rulers [MenuItem_ShowRulers] (快捷键: ; / Win: F11) ──▶ toggleRulers
├── ── [Separator] ──
├── Show Main Toolbar [MainToolBarID] (快捷键: F5) ──▶ toggleMainToolbar
├── Show HELM Monomer Toolbar [MonomerWindowID] ──▶ toggleMonomerWindow
├── Show BioDraw Toolbar [GenericShapeToolBarID / BioDrawToolBarID] ──▶ toggleBioDrawToolbar
├── Show General Toolbar [GeneralToolbarID_Ext] ──▶ toggleExtendedGeneralToolbar
├── Show Style Toolbar [TextStylesToolBarID] (快捷键: F7) ──▶ toggleTextStylesToolbar
├── Show Object Toolbar [ObjectToolBarID] ──▶ toggleObjectToolbar
├── Show Structure Toolbar [StructureToolBarID] ──▶ toggleStructureToolbar
├── Show Highlight Colors Toolbar [HighlightColorPickerToolbarID] ──▶ toggleHighlightColorToolbar
├── Show Ring Fill Colors Toolbar [RingFillColorPickerToolbarID] ──▶ toggleRingFillColorToolbar
├── Show Add-ins Toolbar [AddinsToolBarID] ──▶ toggleAddinsToolbar
├── DatabaseHotlinkID (SciFinder / Reaxys 数据库实时联动浮窗)
├── Show Analysis Window [AnalysisWindowID] ──▶ toggleAnalysisWindow ──▶ 调起 CDAnalysisToolbarController.nib
├── Show Chemical Properties Window [ChemicalPropertiesWindowID] ──▶ toggleChemicalPropertiesWindow ──▶ 调起 CDChemicalPropertiesToolbarController.nib
├── Show Info Window [InfoWindowID] ──▶ toggleInfoWindow ──▶ 调起 CDInfoToolbarController.nib
├── Show Periodic Table Window [PeriodicTableWindowID] ──▶ togglePeriodicTableWindow ──▶ 调起 CDPeriodicTableToolbarController.nib
├── Show Character Map Window [CharacterMapWindowID] ──▶ toggleCharacterMapWindow
├── Show Chem3D HotLink Window [Chem3DPreviewWindowID] ──▶ toggle3DWindow
├── Other Toolbars ▶ [MenuItem_View_OtherToolbars] ──▶ [OtherToolbarsMenuID] (16 个独立图元工具栏)
│   ├── Accessories (实验配件工具箱) [AccessoriesToolBarID] ──▶ toggleAccessoriesToolbar
│   ├── Arrows (反应与机理箭头) [ArrowToolBarID] ──▶ toggleArrowsToolbar
│   ├── Brackets (括号聚合物与重复单元) [BracketToolBarID] ──▶ toggleBracketsToolbar
│   ├── Chains (碳链与烷基链生成器) [ChainToolBarID] ──▶ toggleChainsToolbar
│   ├── Chemical Symbols (电荷与自由基符号) [ChemicalSymbolsToolBarID] ──▶ toggleChemicalSymbolsToolbar
│   ├── Chromatography Tools (薄层色谱 TLC 与凝胶电泳) [ChromatographyToolBarID] ──▶ toggleChromatographyToolbar
│   ├── Colors (标准调色板) [ColorPickerToolbarID] ──▶ toggleColorToolbar
│   ├── Curves (平滑曲线与样条) [CurvesToolBarID] ──▶ toggleCurvesToolbar
│   ├── Dotted/Dashed Bond Tools (虚线与配位键) [DottedDashedToolBarID] ──▶ toggleDottedDashedToolbar
│   ├── Drawing Elements (几何图形与图元) [DrawingToolBarID] ──▶ toggleDrawingElementsToolbar
│   ├── Fragmentation Tools (质谱裂解与切断工具) [FragmentationToolBarID] ──▶ toggleFragmentationToolbar
│   ├── Multiple Bonds (双键、三键、四重键) [MultipleBondsToolBarID] ──▶ toggleMultipleBondsToolbar
│   ├── Orbitals (原子与杂化分子轨道) [OrbitalsToolBarID] ──▶ toggleOrbitalsToolbar
│   ├── Pen Tools (贝塞尔矢量钢笔工具) [PenToolBarID] ──▶ togglePenToolbar
│   ├── Query Tools (数据库子结构检索标记) [QueryToolBarID] ──▶ toggleQueryToobar
│   └── Windows (浮动视窗管理与切换) [WindowsToolBarID] ──▶ toggleWindowsToolbar
├── Templates ▶ [MenuItem_View_Templates] ──▶ [TemplatesMenuID] (动态载入 30 个 .ctp 模板库)
│   ├── Advanced BioDraw.ctp
│   ├── Amino Acid Side Chains.ctp
│   ├── Amino Acids.ctp
│   ├── Anatomy.ctp
│   ├── Animals.ctp
│   ├── Aromatics.ctp
│   ├── Bicyclics.ctp
│   ├── Bio Instruments.ctp
│   ├── BioArt.ctp
│   ├── Bugs.ctp
│   ├── Clipware, part 1.ctp
│   ├── Clipware, part 2.ctp
│   ├── Conformers.ctp
│   ├── Cp Rings.ctp
│   ├── Cycloalkanes.ctp
│   ├── DNA Templates.ctp
│   ├── Functional Groups.ctp
│   ├── Hexoses.ctp
│   ├── Metallocenes.ctp
│   ├── Microorganisms.ctp
│   ├── Nanotubes.ctp
│   ├── New Templates.cts
│   ├── Organelles.ctp
│   ├── Ph Rings.ctp
│   ├── Polyhedra.ctp
│   ├── Polypeptides.ctp
│   ├── RNA Templates.ctp
│   ├── Shapes.ctp
│   ├── Stereocenters.ctp
│   └── Supramolecules.ctp
├── ── [Separator] ──
├── Show Chemical Warnings [MenuItem_ShowChemicalWarnings] ──▶ toggleChemicalWarnings
├── Show Reaction Interpretation [MenuItem_ShowReactionInterpretations] ──▶ toggleReactionInterpretation
├── ── [Separator] ──
├── Actual Size (100%) [MenuItem_ZoomToActualSize] (快捷键: \ / Win: F5) ──▶ zoomToActualSize
├── Show Document [MenuItem_ZoomToShowDocument] (快捷键: / / Win: F6) ──▶ zoomToFit
├── Magnify [MenuItem_ZoomToMagnify] (快捷键: ⇧> / Win: F7) ──▶ zoomIn
├── Reduce [MenuItem_ZoomToReduce] (快捷键: ⇧< / Win: F8) ──▶ zoomOut
├── ── [Separator] ──
└── Add Splitter [MenuItem_AddSplitter] (快捷键: ⇧⌥S) ──▶ addSplitter ──▶ 调起 SplitterTrackerMac
```

---

## 3. 顶层 33 项核心功能技术分解与命令映射

### 3.1 标尺与十字准星精准 CAD 定位系统

1. **`Show Crosshair` (显示十字准星)**
   - **唯一标识**：`MenuItem_ShowCrosshair`
   - **底层命令**：`toggleCrosshairs` (处理器: `toggleCrosshairsHandler`)
   - **快捷键**：macOS 为 `Option+X` (`optionDown="true" keyCharacter="X"`)；Windows 为 `H`
   - **业务机理**：在视口中央或鼠标光标处绘制覆盖全文档的 CAD 正交十字虚线，横纵坐标轴实时穿越画布原点 `(0, 0)`，辅助用户精准确定旋转中心与空间轴对齐。

2. **`Show Rulers` (显示尺寸标尺)**
   - **唯一标识**：`MenuItem_ShowRulers`
   - **底层命令**：`toggleRulers` (处理器: `toggleRulersHandler`)
   - **快捷键**：macOS 为 `;`；Windows 为 `F11`
   - **状态判断 C++ 符号**：`SelectIfShowingRulers(EnableVisitor*, unsigned int, EnableStatus)`
   - **业务机理**：在绘图视口的顶部（水平标尺）与左侧（垂直标尺）渲染物理刻度（支持厘米 cm、英寸 in、点 pt），当用户在画板移动鼠标或拖拽图元时，标尺内有动态投影线（Shadow Tracking Marker）随光标移动。

---

### 3.2 核心浮动工具箱显隐控制群 (10 大专业工具栏)

ChemDraw 将各种专业绘制功能解耦为独立的浮动工具条（Floating Toolbars），每个工具条均可通过 View 菜单独立开启/隐藏，且支持停靠（Dock）与浮动（Float）切换：

1. **`Show Main Toolbar` (主工具栏)**
   - **标识**：`MainToolBarID`，命令：`toggleMainToolbar` (`toggleXMLToolbarHandler`)
   - **功能**：包含选择套索、键工具、环工具、原子标签、橡皮擦等核心绘图工具（F5）。
2. **`Show HELM Monomer Toolbar` (HELM 单体工具栏)**
   - **标识**：`MonomerWindowID`，命令：`toggleMonomerWindow` (`toggleDialog`)
   - **功能**：管理多肽、核酸、化学修饰的高阶 HELM (Hierarchical Editing Language for Macromolecules) 单体库与大分子聚合物序列编辑视窗。
3. **`Show BioDraw Toolbar` (生物绘制工具栏)**
   - **标识**：`BioDrawToolBarID` / `GenericShapeToolBarID`，命令：`toggleBioDrawToolbar`
   - **功能**：膜结构、受体蛋白、质粒环、DNA 双螺旋、免疫球蛋白抗体、细胞器等生物图元绘制。
4. **`Show General Toolbar` (标准/通用工具栏)**
   - **标识**：`GeneralToolbarID_Ext`，命令：`toggleExtendedGeneralToolbar`
   - **功能**：新建、打开、保存、打印、剪切、复制、粘贴、撤销、重做、缩放比例下拉框。
5. **`Show Style Toolbar` (样式与字体工具栏)**
   - **标识**：`TextStylesToolBarID`，命令：`toggleTextStylesToolbar` (快捷键: F7)
   - **功能**：字体族选择、字号、加粗、倾斜、下划线、上标、下标、公式排版及对齐。
6. **`Show Object Toolbar` (对象排列工具栏)**
   - **标识**：`ObjectToolBarID`，命令：`toggleObjectToolbar`
   - **功能**：左对齐、居中、右对齐、顶端对齐、水平等距、垂直等距、前后图层置顶/置底。
7. **`Show Structure Toolbar` (结构工具栏)**
   - **标识**：`StructureToolBarID`，命令：`toggleStructureToolbar`
   - **功能**：Clean Up 结构美化、价态检查、加氢/去氢、芳香环切换、2D 转 3D 快速按钮。
8. **`Show Highlight Colors Toolbar` (高亮颜色工具栏)**
   - **标识**：`HighlightColorPickerToolbarID`，命令：`toggleHighlightColorToolbar`
   - **功能**：化学反应活性位点、手性中心、突变残基的彩色高亮轮廓标记。
9. **`Show Ring Fill Colors Toolbar` (环填充颜色工具栏)**
   - **标识**：`RingFillColorPickerToolbarID`，命令：`toggleRingFillColorToolbar`
   - **功能**：芳香环内部半透明色彩着色、共轭体系色彩渐变填充。
10. **`Show Add-ins Toolbar` (Add-ins 插件工具栏)**
    - **标识**：`AddinsToolBarID`，命令：`toggleAddinsToolbar`
    - **C++ 符号**：`AddInManager::SetUpAddInsToolbar()`、`AddInValidator::ValidateAddInToolbarProperties`
    - **功能**：动态载入由第三方基于 Web/JavaScript 开发的 ChemDraw Add-ins 扩展图标。

---

### 3.3 专项分析视窗与辅助计算系统 (6 大核心浮窗)

1. **`Show Analysis Window` (化学分析窗口)**
   - **标识**：`AnalysisWindowID`，命令：`toggleAnalysisWindow` (`toggleDialog`)
   - **Cocoa NIB**：`CDAnalysisToolbarController.nib`
   - **C++ 数据模型**：`AnalysisToolbarModel`
     - `SCreate()` / `UpdateValues()`: 实时监听分子图元变更
     - `ExtractValueForPath()` / `SetValueForPath()`
     - `SGetMOverZ(const MoleculeAnalyzer&, int)`: 计算并刷新质荷比
     - `CanPaste()`: 支持一键将分析文本图元插入到当前画布中
   - **实时分析字段**：
     - **Formula** (分子式，如 $C_{17}H_{21}NO_4$)
     - **Molecular Weight** (摩尔质量 MW，精确到小数点后配置的位数 `analyzeDecimals`)
     - **Exact Mass** (精确单同位素质量)
     - **m/z** (包含质子化峰 $[M+H]^+$, $[M-H]^-$, $[M+2H]^{2+}$)
     - **Elemental Analysis** (元素重量百分比组成，如 C: 67.31%; H: 6.98%; N: 4.62%; O: 21.09%)

2. **`Show Chemical Properties Window` (理化性质预测窗口)**
   - **标识**：`ChemicalPropertiesWindowID`，命令：`toggleChemicalPropertiesWindow` (`toggleDialog`)
   - **Cocoa NIB**：`CDChemicalPropertiesToolbarController.nib`
   - **通知机制**：`CDDocumentContentDidChangeNotification`, `CDDocumentSelectionDidChangeNotification`
   - **数据导出功能**：`saveDocumentSelectionsChemicalPropertyReport` ── 导出为 `ChemProp Report.txt`
   - **核心物理化学预测参数**：
     - **LogP** (疏水常数 / 辛醇-水分配系数)
     - **CLogP** (基于原子片段常数加和算法计算的 LogP)
     - **Boiling Point (BP)** (预测沸点，单位 Kelvin / ℃)
     - **Melting Point (MP)** (预测熔点)
     - **Critical Temperature / Pressure** (临界温度与临界压力)
     - **Gibbs Free Energy ($\Delta G$)** (吉布斯自由能)
     - **Heat of Formation ($\Delta H_f$)** (生成热)
     - **Molar Refractivity (MR)** (摩尔折射率)
     - **Henry's Law Constant** (亨利定律常数)

3. **`Show Info Window` (CAD 几何度量与坐标定位窗口)**
   - **标识**：`InfoWindowID`，命令：`toggleInfoWindow` (`toggleDialog`)
   - **Cocoa NIB**：`CDInfoToolbarController.nib`
   - **核心 C++ 监听器**：`CDInfoToolbarTrackingListener`
     - 绑定：`SetInfoToolbarController(CDInfoToolbarController*)`
     - 追踪回调：`HandleTrackingStatsChanged(const MouseSelectionTrackingStatistics*, const vector<string>&)`
   - **实时 CAD 测量指标**：
     - **Cursor X / Y**: 光标在文档页面中的精确笛卡尔物理坐标
     - **Selection Width (W) / Height (H)**: 选中结构包围盒的外接矩形宽高
     - **Angle ($\theta$)**: 选中化学键或双原子矢量的相对水平夹角（0° ~ 360°）
     - **Distance / Bond Length (L)**: 当前测量键长或原子间欧氏几何距离（以 Å 或 pt 为单位）
     - **$\Delta X$ / $\Delta Y$**: 移动过程中的瞬时位移分量

4. **`Show Periodic Table Window` (元素周期表浮动视窗)**
   - **标识**：`PeriodicTableWindowID`，命令：`togglePeriodicTableWindow` (`toggleDialog`)
   - **Cocoa NIB**：`CDPeriodicTableToolbarController.nib`, `PeriodicTableMac_MGH.nib`
   - **交互机制**：
     - 全交互式 IUPAC 1~18 族元素周期表网格。
     - 单击任一元素块即可将其设定为当前活动绘制原子（点击画布直接替换原子）。
     - 提供展开模式（`Expanded`），展示选定元素的物理参数：
       - `Atomic Weight` (原子量)
       - `Natural Isotopes` (天然同位素丰度)
       - `Common Valences` (常见化合价)
       - `Density (g/cc)` (密度)
       - `Electronegativity (Pauling)` (鲍林电负性)
       - `Ionization Potential (kJ/mol)` (电离能)
       - `Atomic Radius (pm)` (原子半径)
       - `Discoverer` (发现者与发现年代)

5. **`Show Character Map Window` (特殊字符映射表窗口)**
   - **标识**：`CharacterMapWindowID`，命令：`toggleCharacterMapWindow` (`toggleDialog`)
   - **功能**：针对化学论文排版，快速输入非 ASCII 特殊符号，包括希腊字母（$\alpha, \beta, \gamma, \delta, \lambda, \omega$）、立体化学构型符号（$(R), (S), (E), (Z)$）、度数符号（$^\circ\text{C}$）、顺反标记（*cis*, *trans*）及数学运算符号。

6. **`Show Chem3D HotLink Window` (Chem3D 实时联动 3D 构象视窗)**
   - **标识**：`Chem3DPreviewWindowID`，命令：`toggle3DWindow` (`toggleDialog`)
   - **功能**：与本机安装的 Chem3D 引擎通过 IPC / 进程间管道进行实时数据联动。当用户在 2D 画布中绘制或修改分子时，视窗内实时通过分子力学 MM2 / UFF 力场生成 3D 构象并支持 360° 空间旋转交互预览。

7. **`DatabaseHotlinkID` (SciFinder / Reaxys 数据库实时联动视窗)**
   - **功能**：化学专利与文献数据库实时探针。实时抓取当前画布选中分子的 SMILES / InChIKey，向 SciFinder-n 或 Reaxys API 发起后台检索，浮窗实时呈现已收录文献数量与市售供应商信息。

---

### 3.4 实时化学有效性与反应机理视觉覆盖层

1. **`Show Chemical Warnings` (化学价态红框警告)**
   - **标识**：`MenuItem_ShowChemicalWarnings`
   - **底层命令**：`toggleChemicalWarnings` (`toggleChemicalWarningsHandler`)
   - **业务机理**：实时调用化学拓扑内核校验原子化合价（Valence）。若碳出现 5 根键（五价碳）、氧出现 3 根中性共价键、氮未带正电荷却形成 4 根键时，系统在画布异常图元周围绘制红色的半透明警告波浪方框（Red Warning Box），悬浮提示化学异常原因。

2. **`Show Reaction Interpretation` (反应机理解析着色)**
   - **标识**：`MenuItem_ShowReactionInterpretations`
   - **底层命令**：`toggleReactionInterpretation` (`toggleReactionInterpretationHandler`)
   - **业务机理**：针对画布中的反应方程式进行图论语法分析，用不同的半透明色彩高亮标示反应各部分的角色：
     - **Reactants (反应物)**：蓝紫色背景高亮
     - **Products (产物)**：绿色背景高亮
     - **Reagents / Conditions (试剂与反应条件)**：黄色背景高亮

---

### 3.5 多级视口比例缩放与自适应系统

ChemDraw 的缩放引擎分为主菜单直接快捷动作与二级级联子菜单：

1. **`Actual Size` (100% 实际物理尺寸)**
   - **命令**：`zoomToActualSize` (`setZoomLevelHandler`)
   - **快捷键**：macOS 为 `\`；Windows 为 `F5`
   - **业务机理**：基于当前显示器 DPI 比例将视口缩放系数重置为 1.0 (100%)，使得屏幕显示的 1 厘米与物理尺完全吻合。
2. **`Show Document` (缩放至适应整个文档页面)**
   - **命令**：`zoomToFit` (`setZoomLevelHandler`)
   - **快捷键**：macOS 为 `/`；Windows 为 `F6`
   - **业务机理**：计算整个页面的尺寸与当前应用窗口客户区大小，自动设置缩放比并平移视口，使完整图纸居中呈现。
3. **`Magnify` (放大视口)**
   - **命令**：`zoomIn` (`setZoomLevelHandler`)
   - **快捷键**：macOS 为 `Shift+>`；Windows 为 `F7`
   - **业务机理**：按预定几何级数阶梯步进放大（如 100% ──▶ 150% ──▶ 200%）。
4. **`Reduce` (缩小视口)**
   - **命令**：`zoomOut` (`setZoomLevelHandler`)
   - **快捷键**：macOS 为 `Shift+<`；Windows 为 `F8`
   - **业务机理**：按预定几何级数阶梯步进缩小。

---

### 3.6 文档视口双联分割器系统 (`Add Splitter`)

- **唯一标识**：`MenuItem_AddSplitter`
- **底层命令**：`addSplitter` (处理器: `addSplitterHandler`)
- **快捷键**：`Shift+Option+S` (`shiftDown="true" optionDown="true" keyCharacter="S"`)
- **核心 C++ 追踪与视口切分模型**：
  - `TrackSplitter(Page*, const cs::PointTemplate3D<double>&, unsigned int, bool, bool, bool, bool)`
  - `SplitterTracker`: `SCreate`, `OnMouseMove`, `FinishTracking`
  - `SplitterTrackerMac`: `ChangeCursor()` 动态切换分屏拖拽鼠标光标
- **业务机理**：
  - 在当前主绘图视口中插入一条水平或垂直的分隔条（Split Bar）。
  - 将单一化学文档划分为两个独立滚动的视口视窗（Split Panes）。
  - **核心价值**：用于长达数十页的巨型化学文档或复杂全合成多步反应路线，使得化学家可以在上方视窗中固定观察原料起始物，在下方视窗中绘制第 20 步产物，而无需频繁上下滚动翻页。

---

## 4. 三大核心二级子菜单技术详析

### 4.1 二级子菜单一：`Other Toolbars ▶` (16 个独立图元工具栏)

`OtherToolbarsMenuID` 定义了 16 个功能专一的专业化学绘图浮动工具箱：

| 工具箱名称 | 唯一标识 (uniqueID) | 对应命令 (Command) | 功能职责与绘制图元 |
|---|---|---|---|
| **Accessories** | `AccessoriesToolBarID` | `toggleAccessoriesToolbar` | 烧瓶、冷凝管、试管、注射器、搅拌子等实验仪器配件 |
| **Arrows** | `ArrowToolBarID` | `toggleArrowsToolbar` | 单向箭头、平衡双箭头、电子转移共振单双弯箭头、逆合成空心箭头 |
| **Brackets** | `BracketToolBarID` | `toggleBracketsToolbar` | 方括号、圆括号、花括号、聚合物重复单元重复段标号 |
| **Chains** | `ChainToolBarID` | `toggleChainsToolbar` | 脂肪烷烃碳链自动延伸工具（支持按住拖拽生成任意长度锯齿链） |
| **Chemical Symbols** | `ChemicalSymbolsToolBarID` | `toggleChemicalSymbolsToolbar` | 孤对电子点对、自由基圆点、正负孤立电荷圆圈符号、离子对 |
| **Chromatography Tools** | `ChromatographyToolBarID` | `toggleChromatographyToolbar` | TLC 薄层色谱板生成、斑点色带添加、Rf 比值计算标尺、凝胶电泳条带 |
| **Colors** | `ColorPickerToolbarID` | `toggleColorToolbar` | 16 色与自定义 RGB/CMYK 颜色选取器，直接拾取图元填色 |
| **Curves** | `CurvesToolBarID` | `toggleCurvesToolbar` | 任意圆弧、样条曲线、折线与平滑闭合曲面 |
| **Dotted/Dashed Bonds** | `DottedDashedToolBarID` | `toggleDottedDashedToolbar` | 氢键点状虚线、偶极配位键、部分成键或断键状态虚线 |
| **Drawing Elements** | `DrawingToolBarID` | `toggleDrawingElementsToolbar` | 矩形框、圆角矩形、椭圆、多边形、阴影外框等 CAD 标注图形 |
| **Fragmentation Tools** | `FragmentationToolBarID` | `toggleFragmentationToolbar` | 质谱碎片切断线（剪刀标记、虚线切断波浪线）及分子量自动重算 |
| **Multiple Bonds** | `MultipleBondsToolBarID` | `toggleMultipleBondsToolbar` | 双键（同侧/异侧/居中）、三键、四重键、配位双键 |
| **Orbitals** | `OrbitalsToolBarID` | `toggleOrbitalsToolbar` | $s$ 球形轨道、$p$ 哑铃形哑铃轨道、$d$ 瓣状杂化轨道及阴阳相位填色 |
| **Pen Tools** | `PenToolBarID` | `togglePenToolbar` | 贝塞尔三次曲线自由绘制钢笔工具、锚点增删与曲率手柄调整 |
| **Query Tools** | `QueryToolBarID` | `toggleQueryToobar` | 专利/数据库检索约束标号（Any/Hetero、环元数约束、取代度标识） |
| **Windows** | `WindowsToolBarID` | `toggleWindowsToolbar` | 浮动视窗多文档快速排列、层叠与活动画稿焦点切换工具栏 |

---

### 4.2 二级子菜单二：`Templates ▶` (30 个动态专业化学模板库)

`TemplatesMenuID` 使用动态查询机制（`textSource="availableTemplateToolbars"`），启动时自动扫描 `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Templates/` 目录下的 30 个 `.ctp` (ChemDraw Template) 文件并构建出二级菜单项：

```
Templates (模板库) ▶
├── Advanced BioDraw (高级生物结构：双层脂质膜、跨膜受体通道、G蛋白)
├── Amino Acid Side Chains (20 种天然氨基酸侧链基团)
├── Amino Acids (天然标准氨基酸骨架图元)
├── Anatomy (解剖学组织、器官、心血管图元)
├── Animals (实验生物学常用动物图示：小鼠、大鼠、果蝇、斑马鱼)
├── Aromatics (常见芳香多环芳烃、稠环分子、薁、并五苯)
├── Bicyclics (桥环体系：降冰片烷、樟脑、金刚烷、双环[2.2.2]辛烷)
├── Bio Instruments (生物实验室仪器：微量移液枪、离心管、96孔板、PCR仪)
├── BioArt (生物艺术图谱：细胞器、病毒衣壳、细菌菌体)
├── Bugs (昆虫病理学模型)
├── Clipware, part 1 / 2 (化学仪器剪贴画：蒸馏装置、回流冷凝器、Schlenk线)
├── Conformers (典型构象：环己烷椅式/船式构象、纽曼投影式图元)
├── Cp Rings (茂金属环配位图元、二茂铁五元环配位基)
├── Cycloalkanes (环丙烷至环辛烷标准等边多边形骨架)
├── DNA Templates (DNA 双螺旋结构片段、碱基对氢键配对图元)
├── Functional Groups (常用有机合成官能团与保护基：Boc, Fmoc, Cbz, TBS)
├── Hexoses (六碳己糖：D-葡萄糖吡喃糖椅式投影、费歇尔投影式)
├── Metallocenes (夹心配合物与有机金属催化中心图元)
├── Microorganisms (微生物、大肠杆菌、噬菌体立体图元)
├── Nanotubes (碳纳米管、富勒烯 C60、石墨烯蜂窝晶格)
├── Organelles (内质网、高尔基体、线粒体双层膜模型)
├── Ph Rings (各种预置取代方位的苯环基团)
├── Polyhedra (无机配合物立体配位多面体：八面体、四面体、平面正方形)
├── Polypeptides (多肽骨架锯齿链与二级结构折叠)
├── RNA Templates (单链 RNA、tRNA 三叶草二级结构发夹环)
├── Shapes (化学示意立体圆柱、锥形漏斗、立体箭头)
├── Stereocenters (手性立体中心透视骨架)
└── Supramolecules (超分子化学：冠醚、环糊精、杯芳烃、柱芳烃)
```

**底层技术实现**：
- 点击任一模板库后，调起 `CDTemplateToolbarController` 与 `CDTemplateToolbarViewController`。
- 将模板窗口渲染为浮动的网格调色板，化学家点击其中任一预置图元即可复制到画布中。
- 提供模板编辑器（`CDTemplateEditorViewController.storyboardc`），允许用户新建 `.cts` 自定义模板并增删行与列（`addTemplateRowBefore`, `addTemplateColumnAfter`, `deleteTemplateRow` 等命令）。

---

### 4.3 二级子菜单三：`Zoom ▶` (14 阶完整缩放层级与自定义弹窗)

`ZoomMenuID` 在通用工具栏放大镜下拉菜单以及主菜单中提供精准数字比例缩放：

```
Zoom (缩放) ▶ [ZoomMenuID]
├── 12%  (setZoomLevel12)
├── 25%  (setZoomLevel25)
├── 50%  (setZoomLevel50)
├── 75%  (setZoomLevel75)
├── 100% (setZoomLevel100)
├── 150% (setZoomLevel150)
├── 200% (setZoomLevel200)
├── 400% (setZoomLevel400)
├── 600% (setZoomLevel600)
├── 800% (setZoomLevel800)
├── ── [Separator] ──
├── [当前缩放比例指示器] (CurrentZoomID, textSource="currentZoom")
├── Other... (chooseZoom) ──▶ 调起 OtherMagDialogController.nib
└── Show Document (zoomToFit)
```

**`OtherMagDialogController.nib` 逆向解析**：
- 弹出轻量级模态输入框，允许用户自由输入任意比例数字（如 `135%`, `275%`）。
- 范围约束：最小值 $12\%$，最大值 $800\%$。
- 确认后直接修改当前 Document View 的 `setZoomFactor` 并触发视口重新重绘。

---

## 5. Cocoa NIB 视窗与底层 C++ 核心引擎机制

### 5.1 CAD 几何度量与实时监听机制 (`CDInfoToolbarController`)

```
[鼠标在画布移动 / 框选图元]
          │
          ▼
 MouseSelectionTrackingStatistics
          │ (包含光标坐标、选中包围盒尺寸、夹角角度、原子间距)
          ▼
CDInfoToolbarTrackingListener::HandleTrackingStatsChanged()
          │ (通过 C++ 接口通知 Objective-C 控制器)
          ▼
CDInfoToolbarController (CDInfoToolbarController.nib)
          │
          ▼ 刷新 UI 文本框
┌───────────────────────────────────────┐
│ X: 142.5 pt      Y: 310.2 pt          │
│ W: 180.0 pt      H: 95.4 pt           │
│ Angle: 30.0°     Length: 1.54 Å       │
│ ΔX: +12.0 pt     ΔY: -5.0 pt          │
└───────────────────────────────────────┘
```

### 5.2 实时化学分析与物化属性推算引擎 (`CDAnalysisToolbarController` & `CDChemicalPropertiesToolbarController`)

```
[画布结构变化 CDDocumentContentDidChangeNotification]
          │
          ▼
   AnalysisToolbarModel::UpdateValues()
          ├── MoleculeAnalyzer 计算:
          │     ├── 元素计数 ──▶ Formula (如 C10H14N2)
          │     ├── 分子量加权 ──▶ Molecular Weight (162.23)
          │     ├── 同位素质量 ──▶ Exact Mass (162.1157)
          │     └── 质谱母离子 ──▶ m/z ([M+H]+ = 163.1230)
          └── 元素百分比推算 ──▶ Elemental Analysis
          │
          ▼
CDAnalysisToolbarController.nib 界面实时呈现
          │
          └── [Paste 按钮] ──▶ 将分析结果以富文本字符串粘贴入画布
```

---

## 6. 工具栏上下文交互与停靠规范 (`ToolbarContextual`)

当用户在任一工具栏上右键单击时，调起 `ToolbarContextual` 上下文菜单：
- 聚合了全部核心工具箱的勾选状态列表（勾选即显示，取消勾选即隐藏）。
- **`MenuItem_DockToolbar`**：
  - 动态文本切换：`MenuItem_DockToolbar_Dock` ("Dock Toolbar" 停靠工具栏) 与 `MenuItem_DockToolbar_Float` ("Float Toolbar" 浮动工具栏)。
  - 允许用户将工具栏吸附停靠在主窗口边框四周，或脱离为主屏幕上的自由拖拽浮动小窗。
