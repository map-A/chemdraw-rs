# ChemDraw General Toolbar & Style (Text_Styles) Toolbar 逆向工程分析报告

## 1. 概述与证据源 (Ground Truth)
- **逆向分析对象**：ChemDraw 官方常用快捷栏中的两大核心功能栏：
  1. **General Toolbar**（通用基础操作工具栏）
  2. **Style (Text_Styles) Toolbar**（样式、字体、对齐与格式工具栏）
- **官方定义证据链**：
  - General Toolbar: `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw/XML/Toolbars/General_Toolbar.xml`
  - Style Toolbar: `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/XML/Toolbars/Text_Styles_Toolbar.xml`
  - 图标与图形资源: `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/Themes/ChemDraw/XML/Graphics/ToolbarIcons.xml`

---

## 2. General Toolbar (通用工具栏，16 项官方标准功能)

官方定义为横向优先工具栏（`columns="18" rows="1"`），包含 16 个功能按钮与 2 个功能分组分割线：

| 槽位 | 坐标 | 按钮 ID | 绑定命令 (Command) | 官方图标键名 (Graphic) | 功能释义与快捷键 |
|---|---|---|---|---|---|
| **01** | Col 1, Row 1 | `NewDocumentButton` | `newDocument` | `General_New_Document` | 新建空白化学文档 (⌘N) |
| **02** | Col 2, Row 1 | `OpenDocumentButton` | `openDocument` | `General_Open_Document` | 打开已有化学文件 (⌘O) |
| **03** | Col 3, Row 1 | `SaveDocumentButton` | `saveDocument` | `General_Save_Document` | 保存当前文档 (⌘S) |
| **04** | Col 4, Row 1 | `PrintDocumentButton` | `print` | `General_Print_Document` | 打印当前画稿 (⌘P) |
| **05** | Col 5, Row 1 | `OpenInChemDrawPlusButton` | `openInChemDrawPlus` | `OpenInChemDrawPlus` | 云端 / ChemDraw Plus 协作打开 |
| **06** | Col 6, Row 1 | `AppSwitcherButton` | `SignalsMenuID` | `AppSwitcher` | Revvity Signals 实验室应用切换器 |
| **07** | Col 7, Row 1 | `ShowHelpButton` | `showHelpContents` | `General_Help` | 帮助与用户手册文档 |
| - | **Separator 1** | 分割线 (文件系统 / 剪贴板历史) | - | - |
| **08** | Col 8, Row 1 | `UndoButton` | `undo` | `General_Undo` | 撤销上一步操作 (⌘Z) |
| **09** | Col 9, Row 1 | `RedoButton` | `redo` | `General_Redo` | 重做恢复操作 (⌘⇧Z / ⌘Y) |
| **10** | Col 10, Row 1 | `CutButton` | `cut` | `General_Cut` | 剪切所选分子/图形 (⌘X) |
| **11** | Col 11, Row 1 | `CopyButton` | `copy` | `General_Copy` | 复制所选分子/图形 (⌘C) |
| **12** | Col 12, Row 1 | `PasteButton` | `paste` | `General_Paste` | 粘贴剪贴板分子/图形 (⌘V) |
| - | **Separator 2** | 分割线 (剪贴板 / 视图缩放与导出) | - | - |
| **13** | Col 13, Row 1 | `ZoomMenu` | `chooseZoom` | `General_Choose_Zoom` | 缩放下拉菜单 (50%, 75%, 100%, 150%, 200%) |
| **14** | Col 16, Row 1 | `ZoomInButton` | `zoomIn` | `General_Zoom_In` | 视图放大 (Zoom In) |
| **15** | Col 17, Row 1 | `ZoomOutButton` | `zoomOut` | `General_Zoom_Out` | 视图缩小 (Zoom Out) |
| **16** | Col 18, Row 1 | `CopyAs3MFButton` | `copyAs3MF` | `General_CopyAs_3MF` | 导出/复制为 3D 打印 3MF 格式 |

---

## 3. Style (Text_Styles) Toolbar (样式工具栏，13 项官方标准功能)

官方定义为横向优先工具栏（`columns="17" rows="1"`），涵盖字体选择、字号大小、段落对齐、排版样式、上下标以及颜色调色盘：

| 槽位 | 坐标 | 按钮 ID | 绑定命令 (Command) | 官方图标键名 (Graphic) | 功能释义与快捷键 |
|---|---|---|---|---|---|
| **01** | Col 1, Row 1 (宽4) | `FontFaceMenuID` | `chooseFontFace` | `Text_FontFace` | 字体家族下拉选择 (Arial, Helvetica, Times 等) |
| **02** | Col 5, Row 1 (宽2) | `FontSizeMenuID` | `chooseFontSize` | `Text_Size` | 字号大小下拉选择 (8, 9, 10, 12, 14, 16, 18...) |
| - | **Separator 1** | 分割线 (字体设置 / 文本对齐) | - | - |
| **03** | Col 7, Row 1 | `AlignTextLeftID` | `textAlignLeft` | `Text_AlignLeft` | 文本左对齐 (Left Align) |
| **04** | Col 8, Row 1 | `AlignTextCenterID`| `textAlignCenter`| `Text_AlignCenter`| 文本居中对齐 (Center Align) |
| **05** | Col 9, Row 1 | `AlignTextRightID` | `textAlignRight` | `Text_AlignRight` | 文本右对齐 (Right Align) |
| **06** | Col 10, Row 1 | `AlignTextJustifiedID`| `textAlignFull` | `Text_AlignFull` | 文本两端分散对齐 (Justified) |
| - | **Separator 2** | 分割线 (对齐 / 字符格式化) | - | - |
| **07** | Col 11, Row 1 | `TextFaceBoldButtonID` | `textStyleBold` | `Text_StyleBold` | 粗体 (Bold, ⌘B) |
| **08** | Col 12, Row 1 | `TextFaceItalicButtonID` | `textStyleItal` | `Text_StyleItalic` | 斜体 (Italic, ⌘I) |
| **09** | Col 13, Row 1 | `TextFaceUnderlinedButtonID` | `textStyleUnderline` | `Text_StyleUnderlined` | 下划线 (Underline, ⌘U) |
| - | **Separator 3** | 分割线 (字符样式 / 化学式脚本) | - | - |
| **10** | Col 14, Row 1 | `TextStyleFormulaButtonID` | `textStyleFormula` | `Text_StyleFormula` | 化学式自动格式化 (Formula Auto-Format) |
| **11** | Col 15, Row 1 | `TextStyleSubcriptButtonID` | `textStyleSubscript`| `Text_StyleSubscript` | 下标 (Subscript, X₂) |
| **12** | Col 16, Row 1 | `TextStyleSuperScriptButtonID` | `textStyleSuperscript`| `Text_StyleSuperscript` | 上标 (Superscript, X²) |
| - | **Separator 4** | 分割线 (脚本 / 颜色拾取) | - | - |
| **13** | Col 17, Row 1 | `FontColorMenu` | `showColorPopup` | `Text_Default_Color_Block` | 字体与图元前景色调色板 (Color Picker) |

---

## 4. quick_toolbar 重构与对齐方案

### 当前问题诊断：
1. 原 `QuickToolbar.tsx` 是拼凑了翻转、保存、撤销、文本、对齐的杂合体，既不符合 ChemDraw 官方分类，也不利于多工具栏独立悬浮/停靠。
2. 原 `StyleToolbar.tsx` 只有粗体、斜体和 input type="color"，缺少字号、字体家族、对齐模式、下划线、化学式格式化。

### 重构策略：
1. **彻底解耦并对齐两套标准工具栏**：
   - 将通用操作重构为严格标准的 **`GeneralToolbar.tsx`**（对齐 `GeneralToolbarID_Ext` 的 16 个命令）。
   - 将文本与样式重构为严格标准的 **`StyleToolbar.tsx`**（对齐 `TextStylesToolBarID` 的 13 个命令）。
2. **全量 SVG 矢量化**：
   - 在 `ChemIcon.tsx` 中补全 `General_*` 和 `Text_*` 的标准矢量图标。
3. **自适应拖拽排版**：
   - 采用 `flex flex-wrap` 结合分组胶囊（Control Pill / Capsule），支持水平顶栏、底栏、以及垂直侧边栏（`isVertical`）自适应换行折叠。
