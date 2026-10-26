# ChemDraw 26 与 ChemDraw-RS Edit 菜单全维度对比分析

本分析报告全面对照 macOS 商业旗舰化学绘图软件 **ChemDraw Professional (v26.0.0.6599)** 与开源现代化重构项目 **ChemDraw-RS** 的 Edit (编辑) 菜单功能、剪贴板多态管道、操作历史追溯与选区机制。

---

## 1. 核心功能全景对照矩阵

| 功能项 / 菜单项 | ChemDraw 26 (macOS Native) | ChemDraw-RS 当前状态 | 支持状态 | 关键差距与实现差异 |
|---|---|---|---|---|
| **Undo (撤销)** | `Cmd+Z`, 支持动态标题 `Undo [Action]`，支持原子级细粒度撤销 | `CmdOrCtrl+Z`, 支持 `ChemOp` 操作树与全图快照双轨撤销 | **90% 覆盖** | 仅差菜单栏文字未随上一步操作动态变化 |
| **Redo (重做)** | `Cmd+Y` / `Shift+Cmd+Z`, 动态标题 `Redo [Action]` | `CmdOrCtrl+Shift+Z`, 支持 `ChemOp` 逆操作重做 | **90% 覆盖** | 仅差动态菜单标题联动 |
| **Cut (剪切)** | `Cmd+X`, 同时写 CDX/CDXML/PDF/PNG/SMILES 多格式剪贴板并抹除选区 | 仅执行选区删除，剪贴板写入未同步多态数据 | **40% 覆盖** | 缺少原生剪贴板多格式同步打包 |
| **Copy (复制)** | `Cmd+C`, `CdCopyScrapFormats` 自动写入 6 种 OS 级格式 | 支持单一格式或文本写入剪贴板 | **35% 覆盖** | 缺少系统级多 MIME/UTI 聚合写入管道 |
| **Paste (粘贴)** | `Cmd+V`, 多格式自动探测 (CDX > CDXML > Mol > SMILES > InChI > Image) | `documentStore.paste()` 仅解析文本 SMILES 或基础内部格式 | **45% 覆盖** | 缺少智能多态文本嗅探器与图片粘贴回退 |
| **Clear (清除选区)** | `Delete/Backspace`, 仅删除选区图元，不污染剪贴板 | `edit.clear_canvas` 会清动画布所有内容；有 `deleteSelected()` | **60% 差异** | ChemDraw 的 Clear 对应删除所选，清空画布为单独动作 |
| **Select All (全选)** | `Cmd+A`, 全选所有化学图元、轨道、注释、大分子 | `documentStore.selectAll()`, 全选原子、键、箭头、括号、文本、图形 | **100% 覆盖** | 功能完备且覆盖非化学拓扑图元 |
| **Invert Selection (反向选择)** | `Shift+Cmd+I`, 翻转画布全部对象的选中状态 | `documentStore.invertSelection()` 已写好，但未接入 Wasm/菜单 | **70% 覆盖** | 核心算法完备，缺少菜单与快捷键桥接 |
| **Repeat Last Action (重放操作)** | `Cmd+Y`, 重复上一绘图或修改动作（如连续画同类键） | 未实现 | **0% 缺失** | 缺少动作复现记录器 (Action Replayer) |
| **Copy As SMILES** | `Option+Cmd+C`, 导出 Daylight SMILES | 支持 `edit.copy_smiles`, 导出标准 SMILES 文本 | **100% 覆盖** | 格式与拓扑一致 |
| **Copy As CDXML** | `Cmd+D`, 导出带标准 DTD 的 XML 文本 | 支持 `edit.copy_cdxml`, 导出 CDXML 规范文本 | **95% 覆盖** | 基本一致，ChemDraw 包含更多私有样式属性 |
| **Copy As MOL (V2000)** | `Option+Shift+Cmd+O`, 导出 MDL Molfile V2000 | 支持 `edit.copy_mol`, 导出标准 V2000 文本 | **100% 覆盖** | 格式规范与换行处理正确 |
| **Copy As MOL (V3000)** | `Option+Cmd+O`, 导出 MDL Molfile V3000 | 仅在 File 导出支持，Edit 菜单未暴露 | **50% 缺失** | 需增加 `edit.copy_mol_v3000` 菜单与分发 |
| **Copy As InChI** | 导出 IUPAC InChI 规范字符串 | 支持 `edit.copy_inchi`, 导出 InChI 字符串 | **80% 覆盖** | 需补全标准立体化学层 |
| **Copy As InChIKey** | 导出 27 字符标准 InChIKey 哈希 | 未实现 | **0% 缺失** | 需引入 InChIKey 哈希算法 |
| **Copy As SLN** | 导出 Sybyl Line Notation 字符串 | 未实现 | **0% 缺失** | 属于 Tripos 历史遗产格式，现代需求较低 |
| **Copy As HELM** | `Option+Cmd+E`, 导出大分子 HELM 文本 | 未实现 | **0% 缺失** | 生物大分子模块待扩展 |
| **Copy As FASTA** | 导出 FASTA 序列文本 | 未实现 | **0% 缺失** | 生物大分子多肽/核酸待扩展 |
| **Copy As 3MF** | 导出 3MF 3D 打印网格数据 | 未实现 | **0% 缺失** | 属于三维网格拓展需求 |
| **Copy As PNG** | 直接将所选分子高清光栅化为 PNG 塞入剪贴板 | 仅支持保存 PNG 文件，不能直接拷贝图像二进制 | **30% 缺失** | 需通过 Tauri 剪贴板插件或 Canvas Blob 拷贝图片 |
| **Paste Special SMILES** | `Option+Cmd+P`, 解析剪贴板文本为 SMILES 并排版 | 支持 `edit.paste_smiles`, 生成坐标插入画布 | **90% 覆盖** | 已支持基础自动排版 |
| **Paste Special Name as Struct**| 智能将英文商品名/IUPAC名转换为结构图元 | 未实现 (待接入 OPSIN / PubChem / 本地词典) | **0% 缺失** | 关键高频科研功能，需补充命名转结构解析 |
| **Paste Special InChI** | 强制按 InChI 解析剪贴板内容并生成坐标 | 未实现 | **20% 缺失** | 需增加 `paste_inchi` 指令 |
| **Paste Special MOL/CDXML** | `Option+Shift+Cmd+P`, 解析 Molfile/CDXML 文本 | 未实现专用指令 | **30% 缺失** | 需增加 `paste_mol` 与 `paste_cdxml` 指令 |
| **Paste Special Sequences** | 支持 Sequence, FASTA Peptide, DNA, RNA, HELM | 未实现 | **0% 缺失** | 生物大分子待扩展 |
| **Insert File...** | 调起对话框将外部矢量/图像文件插入当前文档 | File 菜单有 Import，Edit 菜单未设插入入口 | **50% 覆盖** | 需在 Edit 菜单补充 `edit.insert_file` 对接 |
| **Plate/Template Grid 行列增删**| 6 个操作：在表格前后增删行列 | 未接入 Edit 菜单 | **20% 缺失** | 需对接微孔板与计量表格图元 |
| **Show Clipboard (剪贴板查看器)**| macOS 原生浮动面板 (`ClipboardWindowController.nib`) | 未实现 | **0% 缺失** | 缺乏剪贴板内容类型显示、图片预览与文本源码查看面板 |

---

## 2. 核心架构差距剖析

### 2.1 剪贴板管道差异：单一文本 vs 多态内容协商
- **ChemDraw 工业水准做法**：
  ChemDraw 在 macOS 上直接操控 `NSPasteboard`。一次普通的 `Cmd+C`，它会同时为当前选区生成 **PDF 矢量流**（保证插入 Word/Keynote 为高清可编辑矢量）、**PNG 位图流**（保证插入即时通讯软件为 300 DPI 透明图）、**CDX/CDXML 流**（保证粘贴回 ChemDraw 时 100% 还原样式、键长、字号）、**SMILES/Molfile 流**（保证插入纯文本编辑器有化学结构）。
- **ChemDraw-RS 现状与瓶颈**：
  受限于 Web 前端 `navigator.clipboard` 的原生限制（浏览器通常只允许写入 `text/plain` 或单个 `image/png`），无法天然多格式并发写入。
  - **解决方案**：在 Tauri 后端通过原生 Rust 库（如 `arboard` 或 macOS Cocoa 原生 API `NSPasteboard`）实现原生多格式并发写入；在 Web 端提供多态降级方案。

### 2.2 粘贴智能嗅探与格式多态解析
- **ChemDraw 工业水准做法**：
  用户无论从网页复制了一段 SMILES、从文献复制了一个 InChI、从数据库导出了 Molfile 文本、还是从另一个 ChemDraw 窗口复制了图元，直接按 `Cmd+V` 即可自动识别内容类型并正确还原。
- **ChemDraw-RS 现状与瓶颈**：
  目前各种粘贴动作相对割裂，主要依赖 `edit.paste_smiles`。如果剪贴板中是 CDXML 或 Molfile，用户直接粘贴无法识别。
  - **解决方案**：实现通用剪贴板文本嗅探引擎（`ClipboardSniffer`），根据内容特征依次探测 CDXML -> Molfile -> InChI -> SMILES -> 英文品名，并执行自动化几何排版。

### 2.3 剪贴板查看器 (`ClipboardWindowController`) 缺失
- **ChemDraw 工业水准做法**：
  在 macOS 上提供了专用的 `Show Clipboard` 工具窗，科研人员和开发者可以随时监视剪贴板中的真实数据（是图片还是文字、具体是哪个 MIME 类型、查看 CDXML 结构与位图外观）。
- **ChemDraw-RS 现状**：
  完全缺失该可视化辅助工具。
  - **解决方案**：设计一个通用的 `ClipboardModal.tsx`，展示当前剪贴板的 MIME 类型，提供 Image 视网膜渲染预览和 Text 文本查看器，支持一键载入画布。

---

## 3. 功能对齐度统计

- **已完全对齐 (100% Parity)**：Select All、Copy As SMILES、Copy As MOL V2000。
- **高对齐度 (80% - 95%)**：Undo、Redo、Copy As CDXML、Copy As InChI、Paste Special SMILES。
- **部分支持需接入 (30% - 70%)**：Invert Selection (算法已有未挂载)、Clear (选区清除语义纠正)、Copy As MOL V3000、Insert File。
- **关键缺失功能 (0%)**：
  1. `Invert Selection` 菜单项与快捷键挂载 (`Shift+Cmd+I`)
  2. `Repeat Last Action` 操作重放器 (`Cmd+Y`)
  3. `Copy As PNG` (直接将选区作为高清位图写入剪贴板)
  4. `Copy As InChIKey` (27 位标准哈希)
  5. `Paste Special ▶ Name as Structure` (化学品英文名转结构)
  6. `Paste Special ▶ InChI / MOL / CDXML` 多态特指粘贴
  7. `Show Clipboard` 剪贴板监视器弹窗
  8. 模板表格/微孔板行与列动态增删指令
