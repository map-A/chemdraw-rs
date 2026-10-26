# ChemDraw 26 (macOS) Edit 菜单逆向工程与 ChemDraw-RS 对比分析

本目录基于 `$reverse-engineer-anything` 逆向工程方法论，对 macOS 本机安装的商业专业化学绘图旗舰软件 **ChemDraw Professional (v26.0.0.6599)** 的 `Edit` (编辑) 菜单、多态剪贴板管道 (`ClipboardServiceMac.mm`) 以及剪贴板查看器 (`ClipboardWindowController.nib`) 进行了深入的静态提取、符号逆向与架构分析，并与本项目 **ChemDraw-RS** 当前的编辑与剪贴板能力进行了全维度的横向与纵向对比。

---

## 目录结构说明

```
docs/developer/reverse_engineering/chemdraw_edit_menu/
├── README.md                              # 本索引与概览文档
├── chemdraw_edit_menu_specification.md    # ChemDraw Edit 菜单全景逆向规范文档
├── comparative_analysis.md                # ChemDraw 与 ChemDraw-RS 全维度对比分析
├── roadmap_recommendations.md             # 架构演进路线图与功能落地建议
└── raw_evidence/                          # 从目标 App 中静态提取的原始证据文件
    ├── chemdraw_edit_menu_xml.xml         # Menus.xml 中的 Edit 菜单、CopyAs、PasteSpecial 子菜单定义
    ├── chemdraw_edit_commands.xml         # CommandDefinitions.xml 中全部 38 个编辑指令与快捷键定义
    ├── chemdraw_clipboard_symbols.txt     # ChemDrawBase/ChemDrawUI/CoreChemistry 剪贴板符号表
    ├── chemdraw_pasteboard_flavors.json   # ChemDraw 注册的多格式 macOS 剪贴板类型 (UTI/MIME)
    └── chemdraw_clipboard_window_nib_strings.txt # ClipboardWindowController.nib 界面绑定属性
```

---

## 核心逆向发现概述

1. **多态剪贴板分发管道 (Multi-Flavored Pasteboard Pipeline)**：
   - ChemDraw 并非像普通文本编辑器一样只向剪贴板写入单一格式，而是在用户执行标准 `Copy` (Cmd+C) 时，由底层的 `CdCopyScrapFormats` 自动同时向 macOS `NSPasteboard` 打包塞入 **6 种不同类型的数据流**：
     - `com.revvity.chemdraw.cdx-clipboard` (私有二进制高精度 CDX 流，保留全部样式与化学语义)
     - `chemical/x-cdxml` (结构化 XML 交换文本)
     - `Apple PDF pasteboard type` / `com.adobe.pdf` (出版级矢量图形，粘贴至 Word、Pages、Keynote 时无限缩放不失真)
     - `Apple PNG pasteboard type` / `public.png` (300 DPI 高清透明位图，直接粘贴至 Slack、微信、网页编辑器)
     - `chemical/x-mdl-molfile` (MDL Molfile 化学连接表)
     - `public.utf8-plain-text` (SMILES 字符流)
   - 当外部程序请求数据时，系统根据目标软件的受体偏好（如 Office 优先吃 PDF，画图软件吃 PNG，文本编辑器吃 SMILES）自动完成多态内容协商。

2. **精细的双向多态复制与粘贴机制 (Copy As & Paste Special)**：
   - **Copy As (高级复制)**：支持显式导出 12 种特定工业标准，包括 `SMILES`、`SLN`、`InChI`、`InChIKey`、`CDXML Text`、`MOL V2000`、`MOL V3000`、`HELM` (生物大分子)、`FASTA`、`3MF (Ball & Stick)`、`3MF (Stick)` 以及 `PNG Image`。
   - **Paste Special (高级粘贴)**：提供针对剪贴板多态文本的定向解码器，包括 `SMILES`、`Name as Structure` (集成化学品英文命名转二维结构算法)、`InChI`、`MOL/CDXML Text`、`Biopolymer Sequence`、`FASTA (Peptide/DNA/RNA)`、`HELM`。

3. **macOS 原生剪贴板监视器 (Show Clipboard)**：
   - ChemDraw 在 macOS 上提供了一个专有的浮动面板 `ClipboardWindowController.nib`。
   - 该面板包含实时剪贴板轮询机制 (`pollPasteboardForChange:`)，在面板上清晰呈现当前剪贴板的 MIME 类型标签 (`mimeLabel`)，并通过标签页 (`tabView`) 分别提供图形位图/矢量渲染预览 (`imageView`) 与纯文本/CDXML/Molfile 源码查看 (`textView`)。

4. **绘图动作的重现与反向选择 (Repeat Last Action & Invert Selection)**：
   - ChemDraw 将撤销重做（Undo/Redo）与动作复现（`repeatLastAction`）深度结合，支持 `Cmd+Y` 快速重放上一绘图步骤（如快速绘制相同构型的立体键、连续赋予原子电荷或样式）。
   - 提供 `Shift+Cmd+I` 的反向选择（Invert Selection），便于在复杂大型分子或反应图景中隔离未选图元。

---

## 文档索引

- [1. ChemDraw Edit 菜单全景逆向规范](./chemdraw_edit_menu_specification.md)
- [2. ChemDraw vs ChemDraw-RS 深度对比分析](./comparative_analysis.md)
- [3. ChemDraw-RS 功能演进与落地建议](./roadmap_recommendations.md)
