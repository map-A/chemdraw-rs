# ChemDraw 26 (macOS) Edit 菜单全景逆向规范文档

本规范文档基于从 macOS 本机安装的 **ChemDraw Professional v26.0.0.6599 (`com.revvity.ChemDraw`)** 静态逆向提取的 XML 菜单配置、命令描述、C++/Objective-C 动态库符号及 Cocoa NIB 资源编写。

---

## 1. 目标系统与逆向基准

- **应用程序路径**：`/Applications/ChemDraw.app`
- **主二进制与核心框架**：
  - `ChemDraw` (Mach-O 64-bit arm64/x86_64, 引导入口)
  - `ChemDrawBase.framework` (C++ 图元模型、拓扑引擎、剪贴板多态转换 `CdScrapDataList`)
  - `ChemDrawUI.framework` (Cocoa 渲染桥接、`ClipboardServiceMac.mm`、`ClipboardWindowController.nib`)
  - `CoreChemistry.framework` (底层分子图论、SMILES/InChI/Name=Struct 解析核、`ClipboardMolecule`)
- **配置与元数据源**：
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/XML/Menus/Menus.xml`
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/XML/Commands/CommandDefinitions.xml`
  - `/Applications/ChemDraw.app/Contents/Frameworks/ChemDrawUI.framework/Versions/A/Resources/ClipboardWindowController.nib`

---

## 2. Edit 菜单全景层次结构

在 ChemDraw GUI 声明中，`EditMenuID` 聚合了基础编辑、选区反转、操作重放、多态复制、格式特指粘贴、模板表格行/列操作以及平台专有的剪贴板监视器。

```
Edit (编辑) [EditMenuID]
├── Undo [MenuItem_Undo] (Cmd+Z)
├── Redo [MenuItem_Redo_Mac] (Cmd+Y / Shift+Cmd+Z)
├── ---------------------------------------- [Separator]
├── Cut [MenuItem_Cut] (Cmd+X)
├── Copy [MenuItem_Copy] (Cmd+C)
├── Paste [MenuItem_Paste] (Cmd+V)
├── Clear [MenuItem_Clear] (Backspace / Delete)
├── Select All [MenuItem_SelectAll] (Cmd+A)
├── Invert Selection [MenuItem_InvertSelection] (Shift+Cmd+I)
├── Repeat Last Action [MenuItem_Repeat] (Cmd+Y)
├── ---------------------------------------- [Separator]
├── Copy As ▶ [MenuItem_Edit_CopyAs -> CopyAsMenuID]
│   ├── SMILES (Option+Cmd+C)
│   ├── SLN (Sybyl Line Notation)
│   ├── InChI
│   ├── InChI Key
│   ├── CDXML Text (Cmd+D)
│   ├── MOL Text (V3000) (Option+Cmd+O)
│   ├── MOL V2000 Text (Option+Shift+Cmd+O)
│   ├── HELM (Option+Cmd+E)
│   ├── FASTA
│   ├── 3MF (Ball and Stick)
│   ├── 3MF (Stick)
│   └── PNG
├── Paste Special ▶ [MenuItem_Edit_PasteSpecial -> PasteSpecialMenuID]
│   ├── SMILES (Option+Cmd+P)
│   ├── Name as Structure
│   ├── InChI
│   ├── MOL/CDXML Text (Option+Shift+Cmd+P)
│   ├── Biopolymer (Sequence)
│   ├── FASTA Peptide
│   ├── FASTA DNA
│   ├── FASTA RNA
│   └── HELM (Shift+Cmd+E)
├── ---------------------------------------- [Separator]
├── Insert File... [MenuItem_InsertFile]
├── [Windows OLE Operations (Windows Only)]
├── ---------------------------------------- [Separator]
├── Add Row Before [MenuItem_AddRowBeforeTemplate]
├── Add Row After [MenuItem_AddRowAfterTemplate]
├── Add Column Before [MenuItem_AddColumnBeforeTemplate]
├── Add Column After [MenuItem_AddColumnAfterTemplate]
├── Delete Row [MenuItem_DeleteRowTemplate]
├── Delete Column [MenuItem_DeleteColumnTemplate]
├── ---------------------------------------- [Separator] (Mac Only)
└── Show Clipboard [MenuItem_ShowClipboard] (Mac Only)
```

---

## 3. 指令与快捷键详细参数规范表

以下为逆向提取自 `CommandDefinitions.xml` 的完整编辑指令矩阵：

| 菜单项标签 | 唯一标识 (sharedMenuItem) | 内部 Command | 核心 Handler | 快捷键 (macOS) | 数据定义 (Data Payload) |
|---|---|---|---|---|---|
| **Undo** | `MenuItem_Undo` | `undo` | `undoHandler` | `Cmd+Z` | 动态标题：`undoMenuItemTitle` |
| **Redo** | `MenuItem_Redo_Mac` | `redo` | `redoHandler` | `Cmd+Y` | 动态标题：`redoMenuItemTitle` |
| **Cut** | `MenuItem_Cut` | `cut` | `cutHandler` | `Cmd+X` | 打包多态剪贴板并从画布抹除 |
| **Copy** | `MenuItem_Copy` | `copy` | `copyHandler` | `Cmd+C` | 生成 CDX/CDXML/PDF/PNG/MOL/SMILES 多格式剪贴板包 |
| **Paste** | `MenuItem_Paste` | `paste` | `pasteHandler` | `Cmd+V` | 自动格式优先级智能探测与拓扑融合 |
| **Clear** | `MenuItem_Clear` | `clear` | `delete` | `Delete / Backspace` | 仅删除选中图元，不污染剪贴板 |
| **Select All** | `MenuItem_SelectAll` | `selectAll` | `selectAllHandler` | `Cmd+A` | 选中当前页面全部原子、键、文本、图元 |
| **Invert Selection** | `MenuItem_InvertSelection` | `invertSelection` | `invertSelectionHandler` | `Shift+Cmd+I` | 当前画布所有未选对象设为选中，已选反设 |
| **Repeat Last Action** | `MenuItem_Repeat` | `repeatLastAction` | `redoHandler` | `Cmd+Y` | 重放上一操作指令（如新建键、着色） |
| **Copy As SMILES** | `MenuItem_CopyAs_Smiles` | `copyAsSMILES` | `copyAsHandler` | `Option+Cmd+C` | `<CopyAsDefinition targetType="SMILES"/>` |
| **Copy As SLN** | `MenuItem_CopyAs_SLN` | `copyAsSLN` | `copyAsHandler` | 无 | `<CopyAsDefinition targetType="SLN"/>` |
| **Copy As InChI** | `MenuItem_CopyAs_InChi` | `copyAsInChI` | `copyAsHandler` | 无 | `<CopyAsDefinition targetType="InChi"/>` |
| **Copy As InChI Key** | `MenuItem_CopyAs_InChiKey` | `copyAsInChIKey` | `copyAsHandler` | 无 | `<CopyAsDefinition targetType="InChiKey"/>` |
| **Copy As CDXML Text** | `MenuItem_CopyAs_Cdxml` | `copyAsCdxml` | `copyAsHandler` | `Cmd+D` | `<CopyAsDefinition targetType="CDXML"/>` |
| **Copy As MOL (V3000)** | `MenuItem_CopyAs_MolV3000` | `copyAsMolV3000` | `copyAsHandler` | `Option+Cmd+O` | `<CopyAsDefinition targetType="MOLV3000"/>` |
| **Copy As MOL V2000** | `MenuItem_CopyAs_Mol` | `copyAsMol` | `copyAsHandler` | `Option+Shift+Cmd+O` | `<CopyAsDefinition targetType="MOL"/>` |
| **Copy As HELM** | `MenuItem_CopyAs_HELM` | `copyAsHELM` | `copyAsHandler` | `Option+Cmd+E` | `<CopyAsDefinition targetType="HELM"/>` |
| **Copy As FASTA** | `MenuItem_CopyAs_FASTA` | `copyAsFASTA` | `copyAsHandler` | 无 | `<CopyAsDefinition targetType="FASTA"/>` |
| **Copy As 3MF (Ball&Stick)** | `MenuItem_CopyAs_3MF` | `copyAs3MF` | `copyAsHandler` | 无 | `<CopyAsDefinition targetType="3MF"/>` |
| **Copy As 3MF (Stick)** | `MenuItem_CopyAs_3MF_StickOnly` | `copyAs3MFStickOnly` | `copyAsHandler` | 无 | `<CopyAsDefinition targetType="3MF"/>` |
| **Copy As PNG** | `MenuItem_CopyAs_PNG` | `copyAsPNG` | `copyAsHandler` | 无 | `<CopyAsDefinition targetType="PNG"/>` (直接向剪贴板塞入位图) |
| **Paste Special SMILES** | `MenuItem_PasteSpecial_Smiles` | `pasteAsSMILES` | `pasteSpecialHandler` | `Option+Cmd+P` | `<PasteAsDefinition targetType="SMILES"/>` |
| **Paste Special Name as Structure**| `MenuItem_PasteSpecial_NameAsStructure` | `pasteAsStructureToName` | `pasteSpecialHandler` | 无 | `<PasteAsDefinition targetType="NAME"/>` (调用 Name=Struct 引擎) |
| **Paste Special InChI** | `MenuItem_PasteSpecial_InChi` | `pasteAsInChi` | `pasteSpecialHandler` | 无 | `<PasteAsDefinition targetType="InChi"/>` |
| **Paste Special MOL/CDXML**| `MenuItem_PasteSpecial_Mol` | `pasteAsMol` | `pasteSpecialHandler` | `Option+Shift+Cmd+P`| `<PasteAsDefinition targetType="MOL"/>` (兼容 MDL 与 CDXML) |
| **Paste Special Biopolymer**| `MenuItem_PasteSpecial_Sequence` | `pasteAsSequence`| `pasteSpecialHandler` | 无 | `<PasteAsDefinition targetType="Biopolymer"/>` |
| **Paste Special FASTA Peptide**| `MenuItem_PasteSpecial_Peptide` | `pasteAsPeptide` | `pasteSpecialHandler` | 无 | `<PasteAsDefinition targetType="Peptide"/>` |
| **Paste Special FASTA DNA** | `MenuItem_PasteSpecial_DNA` | `pasteAsDNA` | `pasteSpecialHandler` | 无 | `<PasteAsDefinition targetType="DNA"/>` |
| **Paste Special FASTA RNA** | `MenuItem_PasteSpecial_RNA` | `pasteAsRNA` | `pasteSpecialHandler` | 无 | `<PasteAsDefinition targetType="RNA"/>` |
| **Paste Special HELM** | `MenuItem_PasteSpecial_HELM` | `pasteAsHELM` | `pasteSpecialHandler` | `Shift+Cmd+E` | `<PasteAsDefinition targetType="HELM"/>` |
| **Insert File...** | `MenuItem_InsertFile` | `askForFileToInsert` | `askForFileToInsertHandler` | 无 | 调起文件选择面板，将矢量/结构插入文档 |
| **Add Row Before** | `MenuItem_AddRowBeforeTemplate` | `addTemplateRowBefore` | `modifyTemplateHandler` | 无 | 在多孔板/点板/表格上方插入行 |
| **Add Row After** | `MenuItem_AddRowAfterTemplate` | `addTemplateRowAfter` | `modifyTemplateHandler` | 无 | 在多孔板/点板/表格下方插入行 |
| **Add Column Before** | `MenuItem_AddColumnBeforeTemplate` | `addTemplateColumnBefore` | `modifyTemplateHandler` | 无 | 在表格左侧插入列 |
| **Add Column After** | `MenuItem_AddColumnAfterTemplate` | `addTemplateColumnAfter` | `modifyTemplateHandler` | 无 | 在表格右侧插入列 |
| **Delete Row** | `MenuItem_DeleteRowTemplate` | `deleteTemplateRow` | `modifyTemplateHandler` | 无 | 删除光标所在行 |
| **Delete Column** | `MenuItem_DeleteColumnTemplate` | `deleteTemplateColumn` | `modifyTemplateHandler` | 无 | 删除光标所在列 |
| **Show Clipboard** | `MenuItem_ShowClipboard` | `showClipboardWindow` | `toggleWindow` | 无 | 打开 macOS 原生剪贴板浮动窗口 (NIB) |

---

## 4. 多态剪贴板服务架构逆向分析 (`ClipboardServiceMac`)

在 ChemDraw 的 C++ 符号表及源码路径中，剪贴板服务由 `ClipboardServiceMac.mm` 实现，继承自 `ClipboardService` 并注册为单例。

### 4.1 写入机制：`copy` 与 `CdCopyScrapFormats`
当用户按下 `Cmd+C` 触发 `copyHandler` 时，ChemDraw 依次打包以下格式至系统 `NSPasteboard`：
1. **`com.revvity.chemdraw.cdx-clipboard`** (及旧版兼容 `com.perkinelmer.chemdraw.cdx-clipboard`)：
   - 包含图元的完整紧凑二进制表示，保留 ACS 样式、双键偏置、颜色表、字体属性、未解析的附加属性。
2. **`chemical/x-cdxml`**：
   - 完整的标准 CDXML XML 文本，包含 `<!DOCTYPE CDXML SYSTEM "https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd">`。
3. **`Apple PDF pasteboard type` (`com.adobe.pdf`)**：
   - 使用 Quartz 2D (CoreGraphics) 将当前选区渲染为高质量独立 PDF 页面流，支持直接粘贴进入 Microsoft Word、PowerPoint、Apple Keynote、Pages 等排版软件，保持无损缩放。
4. **`Apple PNG pasteboard type` (`public.png`)**：
   - 300 DPI 带有透明 alpha 通道的位图，以便在不支持矢量 PDF 的普通聊天软件（Slack、微信、网页富文本编辑器）中获得最佳粘贴效果。
5. **`chemical/x-mdl-molfile`**：
   - 标准 V2000 格式连接表，供第三方化学软件（如 MestReNova、PyMOL、Origin）识别。
6. **`public.utf8-plain-text` (`NSStringPboardType`)**：
   - 默认放入选区的规范化 SMILES 字符串或 Molfile 文本，保证在纯文本编辑器中也能粘贴有效化学描述。

### 4.2 读取机制：`paste` 与 `CdPasteScrapFormatsDesktop`
当用户按下 `Cmd+V` 触发 `pasteHandler` 时，`CdScrapDataList::PasteFromClipboard` 按照严格的受体优先级探测剪贴板内容：
1. **优先匹配** `com.revvity.chemdraw.cdx-clipboard` -> 直接无损恢复内部图元。
2. **次级匹配** `chemical/x-cdxml` -> 解析 CDXML DOM 并将其几何与样式映射到当前文档。
3. **文本嗅探** (`public.utf8-plain-text`)：
   - 若文本开头符合 `$$$$` 或包含 `M  END`，触发 Molfile (V2000/V3000) 转换；
   - 若符合 `<CDXML`，直接按 CDXML 解析；
   - 若包含 `InChI=`，调用 InChI 库还原拓扑坐标；
   - 若符合 SMILES 语法，调用 OpenEye/Daylight 拓扑布局生成 2D 坐标；
   - 若为大分子序列（如多肽/DNA），触发 Biopolymer 转换。
4. **图像回退** (`Apple PNG / TIFF / PDF`)：
   - 若剪贴板无化学拓扑语义，作为普通嵌入图像图元置于画布中央。

---

## 5. macOS 原生剪贴板监视器 (`ClipboardWindowController.nib`) 深度逆向

通过逆向分析 `ClipboardWindowController.nib` 及 `ChemDrawUI` 二进制，揭示了该原生监视器的实现细节：

1. **窗口外形与特性**：
   - 采用标准 macOS `NSPanel` (浮动半透明/工具窗级别)，默认尺寸 `494 x 360` (最小约束 `300 x 200`)。
   - 窗口标题固定为 `Clipboard`。
2. **实时轮询机制 (`pollPasteboardForChange:`)**：
   - 控制器挂接定时器监测 `[NSPasteboard generalPasteboard].changeCount`。一旦系统剪贴板发生变动，自动刷新面板内容，无需用户重开。
3. **UI 控件与数据绑定**：
   - **`mimeLabel` (`NSTextField`)**：位于顶部状态区，显示诸如 `Clipboard contents: chemical/x-cdxml` 或 `Clipboard contents: Apple PNG pasteboard type`。
   - **`tabView` (`NSTabView`)**：双标签切换：
     - **`Image` 选项卡**：内嵌 `NSImageView` (`imageView`)，显示当前剪贴板中的 PDF 矢量光栅化图或 PNG/TIFF 位图预览，支持高 DPI 视网膜缩放。
     - **`Text` 选项卡**：内嵌带滚条的 `NSTextView` (`textView`)，显示剪贴板中的纯文本、SMILES、InChI、Molfile 连接表或 CDXML 原始源码。

---

## 6. 特殊化学转换特性逆向

1. **Name as Structure (`pasteAsStructureToName`)**：
   - ChemDraw 内部集成了专有的 **Name=Struct** 词法分析器与命名转换引擎。
   - 剪贴板中的英文通用名（如 `"aspirin"`, `"4-chlorobenzoic acid"`, `"2-(4-isobutylphenyl)propanoic acid"`）经系统解析后，直接在后台生成拓扑图元并自动排版坐标插入画布。
2. **生物大分子多态支持 (HELM & FASTA)**：
   - `copyAsHELM` 与 `pasteAsHELM`：支持 Hierarchical Editing Language for Macromolecules，用于抗体偶联药物 (ADC)、复杂非天然修饰肽的无缝交换。
   - `pasteAsPeptide` / `pasteAsDNA` / `pasteAsRNA`：直接解析单字母或三字母序列，并按照 Alpha 螺旋、Beta 折叠或线性格子排列单体。
3. **3D 打印支持 (3MF)**：
   - `copyAs3MF` (球棍模型) 与 `copyAs3MFStickOnly` (棍状模型)：将二维分子根据力场计算推演出的 3D 网格模型打包写入剪贴板，支持直接粘贴进入 3D 打印切片软件或 Windows 3D Viewer。
