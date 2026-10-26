# ChemDraw 26 (macOS) File 菜单全景逆向工程规范

本文档基于对本机安装的 **ChemDraw Professional 26.0.0.6599 (Revvity / PerkinElmer)** 真实生产环境二进制、框架与资源包的逆向分析，详细记录其 `File` (文件) 菜单的完整体系、交互逻辑、底层服务、文件格式矩阵与文档设置规范。

---

## 1. 目标应用与架构概述

- **目标二进制**: `/Applications/ChemDraw.app`
- **应用版本**: `26.0.0.6599` (64-bit Universal Binary: `arm64` + `x86_64`)
- **核心动态库/框架**:
  - `ChemDrawBase.framework`: 包含核心文档模型 `CDDocument`、菜单管理器 `CDMenuManager`、文件导入服务 `FileImportingService`、文件导出服务 `FileExportingService` 等 C++/Cocoa 基础设施。
  - `ChemDrawUI.framework`: 包含 macOS Cocoa 对话框控制器（如 `DocumentSettingsDialogMac.nib`, `DocumentPropertiesDialog.nib`, `SignalsOpenDialogController.nib`）、菜单动态呈现逻辑以及桌面端导出具体实现 `FileExportingServiceDesktopMac`。
  - `CoreChemistry.framework`: 包含化学拓扑图、立体化学计算、环检测、价键规则等化学计算引擎。
- **界面驱动引擎**:
  - 区别于传统硬编码 Cocoa 菜单，ChemDraw 采用数据驱动的 XML 架构。
  - 核心配置位于 `Contents/Resources/SpecialPurpose/GUI/Common/XML/`：
    - `Menus/Menus.xml`: 定义全局与平台专用菜单树、子菜单挂载点与国际化键名。
    - `Commands/CommandDefinitions.xml`: 定义每一个命令标识符 (Command ID)、提示信息 (Tooltips)、底层处理器 (Handler) 与动态数据源 (Data)。

---

## 2. macOS 平台 File 菜单完整层级结构

通过逆向分析 `MainMenu.nib`、`en.lproj/Main.strings` 以及 `Menus.xml`，ChemDraw 在 macOS 上的 `File` 菜单完整结构如下：

| 菜单项 (UI 呈现名称) | 快捷键 | 对应内部指令 (Command ID) | 处理器 / 响应器方法 | 说明 / 动态行为 |
| :--- | :--- | :--- | :--- | :--- |
| **New Document** | `⌘N` | `newDocument` | `-[CDDocumentWindowController newDocument:]` | 创建空白画卷，默认加载标准样式表 |
| **New from Stationery ▶** | 无 | `openSpecialDocument` | 动态子菜单 (`OpenStyleSheetsMenuID`) | 展开列出所有已安装的期刊/标准样式模板 (`.cds`) |
| **Open...** | `⌘O` | `openDocument` | `-[NSDocumentController openDocument:]` | 弹出标准打开面板（挂载格式过滤器与预览） |
| **Open Templates ▶** | 无 | `openSpecialDocument` | 动态子菜单 (`OpenTemplatesMenuID`) | 展开列出预装模板库 (`.ctp`)，作为独立文档打开 |
| **Open Samples ▶** | 无 | `openSpecialDocument` | 动态子菜单 (`OpenSamplesMenuID`) | 展开列出预装示例反应/生物图谱 (`.cdxml`) |
| **Open Recent ▶** | 无 | `openRecentDocument` | 动态子菜单 (`recentDocuments`) | 系统级最近打开文件列表，末尾附有 `Clear Menu` |
| *(分割线 1)* | - | - | - | 逻辑分组隔离 |
| **Close** | `⌘W` | `closeDocument` | `-[CDDocument close]` | 关闭当前标签/窗口，若修改则触发未保存确认对话框 |
| **Save...** | `⌘S` | `saveDocument` | `-[CDDocument saveDocument:]` | 原地保存当前文件（支持无感自动保存及版本回溯） |
| **Save As...** | `⇧⌘S` | `saveDocumentAs` | `-[CDDocument saveDocumentAs:]` | 弹出系统保存面板，支持 30+ 种格式切换导出 |
| **Revert to Saved** | 无 | `revertDocument` | `-[CDDocument revertDocumentToSaved:]` | 撤销自上次保存以来的所有改动，恢复文件原始状态 |
| *(分割线 2)* | - | - | - | 逻辑分组隔离 |
| **Page Setup...** | `⇧⌘P` | `showPrintSetup` | `-[NSPrintOperation runPageLayout:]` | 配置物理纸张大小、横向/纵向、页边距与页面缩放 |
| **Print...** | `⌘P` | `print` | `-[NSPrintOperation runOperationModalForWindow:...]` | 弹出打印面板，支持打印选区、分块拼印 (Poster Tiling) |
| *(分割线 3)* | - | - | - | 逻辑分组隔离 |
| **Document Settings...** | 无 | `showDocumentSettings` | `-[DocumentSettingsDialogController showWindow:]` | 弹出 7 大维度的专业绘图排版与规范设置弹窗 |
| **Document Annotations...**| 无 | `showDocumentAnnotations`| `-[AnnotateDialogController showWindow:]` | 查看和批量删除文档中附加的批注与注释 |
| **Document Properties...** | 无 | `showDocumentProperties` | `-[DocumentPropertiesDialogController showWindow:]`| 键值对元数据编辑器（作者、项目、描述、自定义属性） |
| **Apply Document Settings from ▶** | 无 | `applyDocumentSettings` | 动态子菜单 (`ApplyDocumentSettingsFromMenuID`) | 将其他已打开文档或预置期刊样式的样式参数瞬间覆盖应用 |
| **List Nicknames...** | 无 | `showNicknamesList` | `-[ListNicknamesDialogController showWindow:]` | 查看当前文档及全局的化学别名与缩写基团映射 |
| *(分割线 4)* | - | - | - | 逻辑分组隔离 |
| **Signals Open...** *(Cloud)*| 无 | `signalsOpen` | `-[SignalsOpenDialogController showWindow:]` | 从 Revvity Signals 电子实验记录本 (ELN) 云端检索并打开 |
| **Signals Save...** *(Cloud)*| 无 | `signalsSave` | `-[SignalsSaveDialogController showWindow:]` | 保存当前实验路线/分子至 Signals 云端并更新版本 |
| **Open in ChemDraw+** | 无 | `openInChemDrawPlus` | 触发外部浏览器/Web 端协作服务跳转 | 唤起现代 Web 版 ChemDraw 进行在线协同 |

---

## 3. 核心子菜单与资产库逆向详单

### 3.1 New from Stationery (从样式表新建)
数据源绑定: `availableStationery`，扫描路径 `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Stationery/`。
预装 21 款出版级样式规范文件 (`.cds`)：
1. `ACS Document 1996.cds` (美国化学会出版物标准，全球最广泛使用的期刊格式)
2. `Nature Research Document.cds` (Nature 集团旗下期刊标准)
3. `RSC (1 Column) Document.cds` & `RSC (2 Column) Document.cds` (英国皇家化学会单栏/双栏标准)
4. `Science of Synthesis.cds` (Thieme 出版社有机合成大典规范)
5. `SYNTHESIS, SYNLETT Document.cds` (Thieme 旗下旗舰期刊)
6. `Wiley Document.cds` (Wiley-VCH / Angewandte Chemie 排版标准)
7. `Adv. Synth. Catal. Document.cds` (先进合成与催化)
8. `J. Mol. Mod. (1 Column).cds` & `(2 Column).cds` (分子建模期刊)
9. `Verlag Helv. Chim. Acta Doc.cds` (瑞士化学会志)
10. `J. Chin. Chem. Soc. Doc.cds` (中国化学会志)
11. `Dark Mode.cds` (专为暗色背景优化的化学键反色显示规范)
12. `New Slide.cds` (专为 16:9 / 4:3 投影 PPT 演示设计的粗线条与大字体规范)
13. `New A4 Document.cds` (国际标准 A4 纸张排版)
14. `Show Terminal Carbon Labels.cds` (强制显示末端甲基 -CH3 标签的特殊教学规范)

### 3.2 Open Templates (打开模板库)
数据源绑定: `availableTemplates`，扫描路径 `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Templates/`。
预装 30 套大类模板 (`.ctp`):
- 经典有机: `Cycloalkanes`, `Aromatics`, `Bicyclics`, `Cp Rings`, `Ph Rings`, `Functional Groups`, `Stereocenters`, `Conformers`
- 生物化学与医药: `Amino Acids`, `Amino Acid Side Chains`, `Hexoses`, `Polypeptides`, `DNA Templates`, `RNA Templates`
- 高级生物与医学绘图 (BioDraw): `Advanced BioDraw`, `BioArt`, `Bio Instruments`, `Anatomy`, `Animals`, `Bugs`, `Microorganisms`, `Organelles`
- 无机与超分子: `Metallocenes`, `Polyhedra`, `Nanotubes`, `Supramolecules`
- 仪器与图形组件: `Clipware, part 1 & 2`, `Shapes`

### 3.3 Open Samples (打开示例图稿)
数据源绑定: `availableSamples`，扫描路径 `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/Samples/`。
预装 36 个经典化学教学与工业反应图例 (`.cdxml`)：
- 经典反应: `Grignard C-C.cdxml`, `Grignard C-X.cdxml`, `Nucleophilic Substitution Sn2.cdxml`, `Condensation.cdxml`, `Solid-phase Peptide Synthesis.cdxml`
- 复杂天然产物与生化通路: `Human Insulin.cdxml`, `Citric Acid Cycle.cdxml`, `HIV Infections.cdxml`, `mTor Signalling.cdxml`, `p53 Pathway.cdxml`, `JAK STAT Pathway.cdxml`
- 官方快捷键备忘录: `Hotkeys Cheat Sheet for macOS.cdxml`, `Shortcuts Cheat Sheet for macOS.cdxml`

---

## 4. Document Settings (文档绘图设置) 逆向深度拆解

通过解析 `DocumentSettingsDialogMac.nib` 的 Cocoa 属性绑定，ChemDraw 将文档全局规范划分为 **7 大核心面板 (Tab Panels)**，其对应的完整数据项如下：

### 4.1 Layout (排版与分块)
- `document.DrawingSpace`: 绘图空间模式，可选 `Pages` (物理分页模式) 或 `Poster` (无界大图海报模式)。
- `document.WidthPages` / `document.HeightPages`: 海报模式下的虚拟页数矩阵 (例如 2 页宽 × 2 页高)。
- `document.PageOverlap`: 拼印时的重叠边缘距离 (用于打印后裁剪拼接)。
- `document.PrintMargins.Left` / `Right` / `Top` / `Bottom`: 纸张打印安全边距。
- `document.PrintTrimMarks`: 是否打印印刷裁切角标标记。

### 4.2 Header / Footer (页眉与页脚)
- `document.Header` / `document.Footer`: 字符串模板（支持动态变量如 `&d` 日期、`&t` 时间、`&p` 页码、`&f` 文件名）。
- `document.HeaderPosition` / `document.FooterPosition`: 距页面边缘的绝对距离（默认 0.5 inches）。

### 4.3 Drawing (化学键与线条几何规则)
- `document.BondLength`: 标准基础键长（如 ACS 规范为 14.4 pt / 5.08 mm）。
- `document.LineWidth`: 普通单键/骨架线宽（如 0.6 pt）。
- `document.BoldWidth`: 楔形键粗端宽度与粗线条宽度（如 2.0 pt）。
- `document.BondSpacingAbs` & `document.BondSpacing.inPercent`: 双键/三键线间距（以键长的百分比或绝对磅值计量，默认 18%）。
- `document.HashSpacing`: 虚线键与虚线楔形键的节段间隔（默认 2.5 pt）。
- `document.MarginWidth`: 原子标签文本周围的空白遮挡宽度（默认 1.6 pt）。
- `document.ChainAngle`: 链状烷烃自动绘制时的拐角角度（默认 120°）。

### 4.4 Atom Labels & Captions (文本与标签字体)
- `document.LabelFace` (Bold/Italic/Outline/Underline) & `document.LabelSize` (磅值): 原子符号文本样式（如 Arial 10 pt）。
- `document.CaptionFace` & `document.CaptionSize`: 说明文字/标题样式（如 Times New Roman 12 pt）。
- `document.FractionalWidths`: 是否开启排版级高精度浮点字宽微调。
- `document.LabelLineHeight` / `document.CaptionLineHeight`: 标签与文本的多行行距。

### 4.5 Indicators & Stereochemistry (指示符与立体化学标号)
- `document.ShowAtomNumber`: 是否显示原子序号（拓扑编号/NMR 编号）。
- `document.ShowAtomStereo`: 是否计算并标注 CIP (R/S) 立体中心。
- `document.ShowAtomEnhancedStereo`: 是否标注增强立体化学标记 (And/Or/Chiral 标志)。
- `document.ShowBondStereo`: 是否标注双键 (E/Z) 构型。
- `document.ShowBondQuery` / `document.ShowAtomQuery`: 是否渲染反应查询属性标记。
- `document.ShowTerminalCarbonLabels`: 是否强制显示末端碳原子（即显示为 CH3 而非空白折角）。
- `document.HideImplicitHydrogens`: 是否隐藏隐式氢原子。

### 4.6 Colors (文档调色板)
- `document.bgcolor`: 背景颜色 (默认为白色，Dark Mode 模板下为深灰/黑色)。
- `document.color`: 默认前景色 (默认为黑色)。
- `document.colors_0` ~ `document.colors_23`: 24 色文档预置调色板，可由用户自定义覆盖。

### 4.7 Display Units (显示单位)
- 界面标尺与数值框支持 5 种物理量纲：`Inches (in)`, `Centimeters (cm)`, `Millimeters (mm)`, `Points (pt)`, `Picas (pi)`。

---

## 5. 文件类型支持与导入导出生态矩阵 (35 种)

ChemDraw 注册并支持的完整文档格式矩阵如下（摘自 `Info.plist` 与 `FileExportingService` 符号表）：

| 序号 | 格式全称 | 扩展名 | 角色 | MIME Type / UTI | 支持的底层服务 |
| :---: | :--- | :--- | :---: | :--- | :--- |
| 1 | **ChemDraw XML** | `.cdxml` | Editor | `chemical/x-cdxml` | `CDXMLFileExporter` / `FileImportingService` |
| 2 | **ChemDraw Binary** | `.cdx` | Editor | `chemical/x-cdx` | `CDXFileExporter` / `FileImportingService` |
| 3 | **ChemDraw Template** | `.ctp` | Editor | `chemical/x-chemdraw` | 二进制模板文档解析 |
| 4 | **ChemDraw Template Stationery**| `.cts` | Editor | `chemical/x-chemdraw` | 模板样式母版 |
| 5 | **ChemDraw Stationery** | `.cds` | Editor | `chemical/x-chemdraw` | 样式规范母版 |
| 6 | **ChemDraw 3.x Legacy**| `.chm` | Editor | `chemical/x-chemdraw` | 极早期版本兼容 |
| 7 | **MDL Molfile (V2000/V3000)**| `.mol` | Editor | `chemical/x-mdl-molfile`| `MDLMolFileExporter` / `FileImportingService` |
| 8 | **MDL SDfile** | `.sdf`, `.sd` | Editor | `chemical/x-mdl-sdfile` | `MDLSDFileExporter` / `MDLSDFileImporter` |
| 9 | **Reaction Molfile (RXN)**| `.rxn` | Editor | `chemical/x-mdl-rxnfile`| `MDLRXNFileExporter` / `FileImportingService` |
| 10 | **MDL RDfile** | `.rdf`, `.rd` | Editor | `chemical/x-mdl-rdfile` | `RDFileExporter` / `RDFileImporter` |
| 11 | **ISIS/Sketch (SKC)** | `.skc` | Editor | `chemical/x-mdl-isis` | `MDLSketchFileExporter` / `FileImportingService` |
| 12 | **Transportable Graphics (TGF)**| `.tgf`| Editor | `chemical/x-mdl-isis` | ISIS 交换格式 |
| 13 | **Chemical Markup (CML)**| `.cml` | Editor | `chemical/x-cml` | XML 交换格式 |
| 14 | **Connection Table** | `.ct` | Editor | `chemical/x-ct` | 早期拓扑连接表 |
| 15 | **MSI ChemNote** | `.msm` | Editor | `chemical/x-msi-molfile`| MSI 早期格式 |
| 16 | **SMD 4.2 File** | `.smd` | Editor | `chemical/x-smd` | 标准分子数据格式 |
| 17 | **CIF (Crystallography)**| `.cif` | Viewer | `chemical/x-cif` | `CIFFileImporter` |
| 18 | **JCAMP-DX Spectra** | `.jdx`, `.dx` | Viewer | `chemical/x-jcamp-dx` | 红外/质谱/NMR 光谱导入 |
| 19 | **Galactic Spectra** | `.spc` | Viewer | `chemical/x-spectra` | 光谱仪原始数据导入 |
| 20 | **FASTA (Peptide/DNA/RNA)**| `.fasta` | Importer/Exporter | `text/plain` | 生物大分子序列导入导出 |
| 21 | **HELM (Hierarchical Macromolecule)**| - | Exporter | `text/plain` | `HELMFileExporter` |
| 22 | **InChI / InChIKey** | - | Exporter | `text/plain` | `InChIFileExporter` / `InChIKeyFileExporter` |
| 23 | **PDF Document** | `.pdf` | Editor | `application/pdf` | `PDFFileExporter` (保留矢量图元) |
| 24 | **Encapsulated PostScript**| `.eps` | Editor | `application/postscript`| `EPSFileExporter` |
| 25 | **Scalable Vector Graphics**| `.svg` | Editor | `image/svg+xml` | `SVGFileExporter` (W3C 规范) |
| 26 | **TIFF Image** | `.tiff`, `.tif`| Editor| `image/tiff` | `TIFFFileExporter` (支持出版级 600 DPI) |
| 27 | **PNG Image** | `.png` | Editor | `image/png` | `PNGFileExporter` (带 Alpha 透明通道) |
| 28 | **JPEG Image** | `.jpg`, `.jpeg`| Editor| `image/jpeg` | `JPEGFileExporter` |
| 29 | **GIF Image** | `.gif` | Editor | `image/gif` | `GIFFileExporter` |
| 30 | **BMP Image** | `.bmp` | Editor | `image/bmp` | `BMPFileExporter` |
| 31 | **Mac PICT** | `.pict`, `.pct`| Viewer| `image/pict` | 经典 Mac 剪贴板历史格式 |
| 32 | **3D Manufacturing (Display)**| `.3mf` | Editor | `vnd.ms-package.3dmodel`| `FileExporter3MF` (3D 分子立体渲染) |
| 33 | **3D Manufacturing (Print)**| `.3mfp` | Editor | `vnd.ms-printing.printticket`| `FileExporter3MF` (彩色 3D 打印切片模型) |
| 34 | **BILN Sequence** | - | Importer/Exporter | `text/plain` | `BILNFileImporter` / `BILNFileExporter` |
| 35 | **Nickname Sequence** | - | Importer | `text/plain` | `NicknameSequenceFileImporter` |

---

## 6. AppleScript 自动化支持 (`ChemDraw.sdef`)

ChemDraw 暴露了符合 macOS 工业标准的 AppleScript 脚本字典 (`ChemDraw.sdef`)，允许外部自动化流水线（如 Python `appscript`、Automator、JXA）直接调用其文件功能：
- `open files as file_type`: 静默或前台批量打开文件，支持传入格式转换器参数。
- `save document in file as file_type`: 将指定文档保存或转码为目标格式（如自动批量转换 10 万个 CDX 到 SVG 或 MOL）。
- `close document saving yes/no/ask`: 程控关闭文档。
- `print document`: 程控静默调用物理打印机或生成 PDF。
