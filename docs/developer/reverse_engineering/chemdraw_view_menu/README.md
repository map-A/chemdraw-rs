# ChemDraw 26 View (视图) 菜单逆向工程与技术规范归档

本目录完整归档了对商业专业化学绘图旗舰软件 **ChemDraw Professional (v26.0.0.6599, macOS Universal 架构)** 之 **View (视图) 菜单及其全部二级/多级子菜单、浮动工具箱与辅助分析视窗** 进行的深度逆向工程勘测结果、提取的原始证据文件与全景技术规范。

---

## 1. 目录结构与成果索引

```
docs/developer/reverse_engineering/chemdraw_view_menu/
├── README.md                                    # 本文档：逆向工程概览与导航索引
├── chemdraw_view_menu_specification.md          # 全景技术规范：33 项一级功能、三大二级子菜单与底层 C++/Cocoa 机理
├── comparative_analysis.md                      # ChemDraw vs ChemDraw-RS 全维度对比矩阵与差距分析
├── roadmap_recommendations.md                   # ChemDraw-RS 演进路线图与实施建议
└── raw_evidence/                                # 原始逆向工程提取证据库
    ├── chemdraw_view_menu_xml.xml               # Menus.xml 中 ViewMenuID 与 OleViewMenuID 原始定义
    ├── chemdraw_view_submenus.xml               # OtherToolbarsMenuID, TemplatesMenuID, ZoomMenuID 原始定义
    ├── chemdraw_view_commands.xml               # CommandDefinitions.xml 中视图相关全部 54 个命令定义
    ├── chemdraw_view_dialogs_controllers.txt    # 核心 Cocoa NIB、控制器与类属性静态反编译证据
    ├── chemdraw_templates_list.json             # 30 个内置 .ctp 专业化学模板库清单与文件元数据
    └── chemdraw_view_symbols.txt                # ChemDrawUI / ChemDrawBase 动态库导出的视图相关符号集
```

---

## 2. 核心逆向发现概述

1. **顶层架构高度复合 (33 项功能)**：
   - 包含 **2 项 CAD 辅助基准** (`Show Crosshair` ⌥X, `Show Rulers` ;)；
   - **10 大核心停靠/浮动工具栏**（Main, HELM Monomers, BioDraw, General, Style F7, Object, Structure, Highlight Colors, Ring Fill Colors, Add-ins）；
   - **6 大专项分析与几何视窗**（Analysis Window, Chemical Properties Window, Info Window, Periodic Table Window, Character Map, Chem3D HotLink）；
   - **2 大化学视觉覆盖层** (`Show Chemical Warnings` 价态红框警告, `Show Reaction Interpretation` 机理分色)；
   - **5 级视口缩放与自适应指令** (`Actual Size` \, `Show Document` /, `Magnify` ⇧>, `Reduce` ⇧<, `Add Splitter` ⇧⌥S)。

2. **三大二级子菜单深度系统**：
   - **`Other Toolbars ▶` (16 项专业工具栏)**：涵盖实验配件、反应箭头、括号聚合物、烷基碳链、电荷符号、TLC 色谱、曲线样条、虚线键、几何图元、质谱碎片、多重键、轨道、钢笔工具等全部专业绘图模块。
   - **`Templates ▶` (30 个专业模板库)**：动态挂载并提供浮动调色板，包含 Amino Acids, Anatomy, Aromatics, BioArt, Conformers, DNA, Hexoses, Nanotubes, Polyhedra, RNA, Supramolecules 等海量结构资产。
   - **`Zoom ▶` (14 阶完整缩放层级)**：包含 12% 至 800% 的常用阶梯比例，并由 `OtherMagDialogController.nib` 提供自定义任意百分比放大功能。

3. **底层 C++ / Cocoa 联动机制**：
   - `CDInfoToolbarTrackingListener` 实时捕获鼠标框选物理尺寸、角度与欧氏间距；
   - `AnalysisToolbarModel` 实时多线程计算并提供分子量、精确单同位素质量、质荷比 m/z 与元素分析数据，并支持 `CanPaste()` 一键贴入画卷；
   - `SplitterTrackerMac` 提供单文档视口双联分割与独立滚动平移能力。
