# ChemDraw 26 (macOS) File 菜单逆向工程与 ChemDraw-RS 对比分析

本目录基于 `$reverse-engineer-anything` 逆向工程方法论，对 macOS 本机安装的商业专业化学绘图软件 **ChemDraw Professional (v26.0.0.6599)** 的 `File` (文件) 菜单及底层文档管理架构进行了深入的静态提取与分析，并与本项目 **ChemDraw-RS** 当前的文件与格式系统进行了全维度的横向与纵向对比。

---

## 目录结构说明

```
docs/developer/reverse_engineering/chemdraw_file_menu/
├── README.md                              # 本索引与概览文档
├── chemdraw_file_menu_specification.md    # ChemDraw File 菜单全景逆向规范文档
├── comparative_analysis.md                # ChemDraw 与 ChemDraw-RS 全维度对比分析
├── roadmap_recommendations.md             # 架构演进路线图与功能落地建议
└── raw_evidence/                          # 从目标 App 中静态提取的原始证据文件
    ├── chemdraw_document_types.json       # 35 种注册文档类型与 MIME/UTI 规范
    ├── chemdraw_file_menu_xml.xml         # Menus.xml 中的 File 菜单与子菜单定义
    ├── chemdraw_file_commands.xml         # CommandDefinitions.xml 文件指令
    ├── chemdraw_importers_exporters.txt   # C++ / ObjC 导入导出服务与格式类符号
    ├── chemdraw_installed_assets.json     # 预装 Stationery、Templates 与 Samples 列表
    └── chemdraw_document_settings_bindings.txt # Document Settings 对话框 Nib 绑定属性
```

---

## 核心逆向发现概述

1. **菜单层次结构与双核模型**：
   - ChemDraw 在 macOS 上采用 `CDMenuManager` 动态解析 XML 界面描述文件 (`Menus.xml`) 与命令描述文件 (`CommandDefinitions.xml`)。
   - File 菜单并非单纯的“打开/保存”，而是深度集成了 **“样式表驱动新建 (Stationery)”**、**“模板/示例直通 (Templates & Samples)”**、**“云端电子实验记录本联动 (Signals Notebook)”** 以及 **“文档级绘图规范控制 (Document Settings)”** 的完整中枢。

2. **庞大的格式互通生态 (35+ 格式)**：
   - 核心专有格式：`.cdx` (高密度二进制)、`.cdxml` (结构化 XML)、`.cds` (Stationery 样式表)、`.ctp` (绘图模板)。
   - 工业级化学交换：MDL Molfile (V2000/V3000), SDfile (`.sdf`), RDfile (`.rdf`), Reaction (`.rxn`), SMD 4.2, CIF (晶体学), CML, FASTA (DNA/RNA/Peptide), HELM (生物大分子), InChI / InChIKey。
   - 出版与渲染：PDF (矢量保留), EPS, SVG, TIFF (300/600 DPI 出版图), PNG, BMP, GIF, 以及面向 3D 打印与显示的 3MF (`.3mf`, `.3mfp`)。

3. **文档与绘图规范分离 (Document Settings)**：
   - 真正的专业化学排版核心在于 **ACS、Nature、RSC 等期刊规范不是写死在全局，而是由 Document Settings 随文件存储**。
   - 逆向出的 `DocumentSettingsDialogMac.nib` 明确展示了 7 大属性分组（版面布局、页眉页脚、键几何参数、原子标签与立体化学标号、调色板、分析文本标签、物理测量单位），这是 ChemDraw 能成为出版标准的根基。

---

## 文档索引

- [1. ChemDraw File 菜单全景逆向规范](./chemdraw_file_menu_specification.md)
- [2. ChemDraw vs ChemDraw-RS 深度对比分析](./comparative_analysis.md)
- [3. ChemDraw-RS 功能演进与落地建议](./roadmap_recommendations.md)
