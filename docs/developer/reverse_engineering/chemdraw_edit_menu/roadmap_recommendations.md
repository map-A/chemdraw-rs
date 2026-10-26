# ChemDraw-RS Edit 菜单架构演进路线图与功能落地建议

基于对 ChemDraw 26 原生 `Edit` 菜单与多态剪贴板管道的逆向工程分析，为保持 ChemDraw-RS 在现代 Rust + Web 技术栈下的极致专业度与架构解耦，特制定以下分阶段演进方案。

---

## 1. 架构设计原则

1. **Wasm 插件化承载业务**：
   所有新增的编辑指令（如 `edit.invert_selection`、`edit.copy_inchikey`、`edit.copy_mol_v3000`、`edit.paste_name`、`edit.show_clipboard` 等）均在 `plugins/edit/` 微内核中注册菜单贡献与指令分发，不侵入前端 CAD 画布基础架构。
2. **多态格式解耦**：
   化学格式转换（SMILES、CDXML、Molfile V2000/V3000、InChI/InChIKey、SVG、PNG）统一依托 `chem-core` 与 `chemdraw-plugin-file` 纯 Rust 算法库，保证在 Wasm 沙箱与本地桌面端双向一致。
3. **原生剪贴板能力桥接**：
   对于单次复制同时写入 `PNG + PDF + CDXML + SMILES` 的操作系统级能力，通过 Tauri 原生命令与 macOS `NSPasteboard` 桥接落地，Web 端自动降级为标准 Clipboard API。

---

## 2. 分阶段实施路线图

### 阶段一：核心高频缺失功能补全 (立即落地)

1. **挂载 Invert Selection (反向选择)**：
   - 在 `plugins/edit/src/lib.rs` 增加 `edit.invert_selection` 菜单项，绑定快捷键 `Shift+Cmd+I`。
   - 在 `frontend/src/plugin/wasmDispatcher.ts` 中拦截 `edit.invert_selection`，直接调用 `documentStore.invertSelection()`。
2. **纠正 Clear 语义与分离 Clear Canvas**：
   - ChemDraw 中的 `Clear` (快捷键 Delete) 为删除选中图元 (`documentStore.deleteSelected()`)。
   - 保留原有的 `Clear Canvas` (清空全部画布) 作为独立辅助命令，避免用户误将局部删除点成全局清空。
3. **扩充 Copy As 矩阵**：
   - **`edit.copy_mol_v3000`**：支持导出 MDL Molfile V3000 规范连接表。
   - **`edit.copy_inchikey`**：增加 InChIKey 哈希计算并复制到剪贴板。
   - **`edit.copy_png`**：将当前选区渲染为 300 DPI PNG 数据并写入剪贴板。
4. **引入 Repeat Last Action (操作重放器)**：
   - 在 `documentStore.ts` 中缓存上一次执行的拓扑或绘制操作类型（如添加特定原子/键、清理结构）。
   - 响应 `Cmd+Y` (Mac) / `Ctrl+Y` (Win) 执行重放。

### 阶段二：macOS 原生级剪贴板监视器 (`Show Clipboard`)

严格对照逆向得到的 `ClipboardWindowController.nib` 设计并开发现代化的 `ClipboardModal.tsx`：
1. **顶部状态区 (`mimeLabel`)**：
   - 自动检测并显示当前剪贴板中检测到的主格式（如 `chemical/x-cdxml`, `image/png`, `text/plain (SMILES)`）。
2. **双标签查看器 (`tabView`)**：
   - **`Image` 选项卡**：使用 Canvas/SVG 视网膜渲染当前剪贴板中图元的高清预览图（支持透明棋盘格背景与缩放）。
   - **`Text` 选项卡**：展示纯文本源码，支持语法高亮（SMILES、Molfile 文本、CDXML XML 树），提供“复制源码”与“作为新图元插入画布”按钮。
3. **实时刷新**：
   - 提供“从系统剪贴板重新读取”按钮及快捷键。

### 阶段三：Paste Special (高级多态粘贴) 增强

1. **`Paste Special ▶ Name as Structure`**：
   - 集成化学品英文名智能解析（本地内置常用化学品字典如 aspirin, caffeine, ibuprofen, benzene, ferrocene, paracetamol 等 + 联网/API 回退）。
   - 剪贴板中包含品名文本时，一键转换为 2D 坐标图元插入画布。
2. **`Paste Special ▶ InChI / MOL / CDXML`**：
   - 显式指定解析器，避免自动探测可能产生的误判。
3. **`Paste Special ▶ Sequences (Peptide / DNA / RNA)`**：
   - 解析单字母序列字符串（如 `ACDEFGHIKLMNPQRSTVWY`），根据多肽骨架几何自动生成肽键连接链。

### 阶段四：系统级多态剪贴板 (Native Multi-Flavored Pasteboard)

1. 在 `src-tauri` 中引入系统原生剪贴板写入命令：
   - 当调用 `copy` 时，在 Rust 后端同时将选区编译为：
     - `public.png` (位图)
     - `com.adobe.pdf` (矢量)
     - `com.revvity.chemdraw.cdx-clipboard` (二进制)
     - `chemical/x-cdxml` (XML)
     - `public.utf8-plain-text` (SMILES)
   - 一次 `Cmd+C`，粘贴到 Word 是高清无损矢量 PDF，粘贴到微信是 300 DPI 透明图，粘贴到记事本是 SMILES，粘贴回 ChemDraw-RS 是 100% 样式还原的分子。
