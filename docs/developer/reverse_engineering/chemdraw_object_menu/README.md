# ChemDraw 26 Object (对象) 菜单逆向工程与技术规范归档

本目录完整归档了对商业专业化学绘图旗舰软件 **ChemDraw Professional (v26.0.0.6599, macOS Universal 架构)** 之 **Object (对象) 菜单及其全部二级子菜单、几何变换引擎、外框包裹算法与底层 C++/Cocoa 机理** 进行的深度逆向工程勘测结果、提取的原始证据文件与全景技术规范。

---

## 1. 目录结构与成果索引

```
docs/developer/reverse_engineering/chemdraw_object_menu/
├── README.md                                    # 本文档：逆向工程概览与导航索引
├── chemdraw_object_menu_specification.md        # 全景技术规范：24 项一级操作、四大二级子菜单与底层 C++/Cocoa 机理
├── comparative_analysis.md                      # ChemDraw vs ChemDraw-RS 全维度对比矩阵与差距分析 (48% 对齐度)
├── roadmap_recommendations.md                   # ChemDraw-RS 演进路线图与落地实施建议 (P0/P1/P2 阶段)
└── raw_evidence/                                # 原始逆向工程提取证据库
    ├── chemdraw_object_menu_xml.xml             # Menus.xml 中 ObjectMenuID 及全部子菜单原始定义
    └── chemdraw_object_commands.xml             # CommandDefinitions.xml 中对应的 35 个核心对象指令与快捷键定义
```

---

## 2. 核心逆向发现概述

1. **顶层架构体系 (24 项核心命令 + 4 大子菜单)**：
   - **样式与约束控制**：`Object Settings...`, `Apply Object Settings from ▶`, `Fixed Lengths (⌘L)`, `Fixed Angles (⌘E)`, `Show Stereochemistry`；
   - **元数据与版面**：`Attach Data...`, `Annotate...`, `Center on Page`；
   - **空间编排与对齐分布**：
     - `Align ▶` (6 维极点与质心对齐，快捷键 `⌥⇧⌘ + L/C/R/T/M/B`)；
     - `Distribute ▶` (水平/垂直等间距分布，快捷键 `⌥⇧⌘ + H/V`)；
     - `Add Frame ▶` (为化学图元包裹方括号、圆括号、花括号、矩形、圆角矩形及投影框)；
   - **图元成组与图层管理**：`Group (⌘G)`, `Ungroup (⇧⌘G)`, `Join (⌘J)`, `Bring to Front (⌘[)`, `Send to Back (⌘])`, `Flatten`；
   - **空间变换与尺度缩放**：`Flip Horizontal`, `Flip Vertical`, `Rotate 180° Horizontal (⇧⌘H)`, `Rotate 180° Vertical (⇧⌘V)`, `Rotate... (⌘R)`, `Scale... (⌘K)`。

2. **三大底层 C++ / Cocoa 核心算法机理**：
   - **边界盒与质心分布算法 (`Page::AlignObjects`, `CdSelection`)**：
     计算选区凸包/外接盒，在保持极值图元相对位置的前提下均分中间空隙，对齐中心严格以复合图元几何质心为基准。
   - **手性保持空间翻转 (`Flip(CdSelection, unsigned int)`)**：
     普通平面镜像会颠倒手性；ChemDraw 区分了二维平面的纯几何镜像与化学三维旋转 180°（翻转同时置换楔形键，保持分子真实手性绝对构型）。
   - **双模态缩放算法 (`ScaleDialogController.nib`)**：
     不仅支持百分比几何缩放，还具备标杆性的**固定目标中位数键长标准化算法**（使得复杂分子结构图在出版时键长与已有文献严格一致）。
