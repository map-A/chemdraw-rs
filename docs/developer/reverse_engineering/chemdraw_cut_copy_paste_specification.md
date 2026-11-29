# ChemDraw 26 Cut / Copy / Paste 深度逆向工程与对齐实现规范

本文档基于对 macOS ChemDraw Professional v26.0 (`/Applications/ChemDraw.app`) 的 `Menus.xml`、`CommandDefinitions.xml`、`ClipboardWindowController.nib` 以及 `ClipboardServiceMac.mm` 动态库符号逆向分析编写，明确了 ChemDraw 剪切、复制、粘贴的底层机理、剪贴板格式优先级、行为边界与本项目对齐规范。

---

## 1. 剪贴板交互全景行为规范 (ChemDraw 26 对标)

### 1.1 复制 (Copy - `Cmd+C`)
- **前置条件**：当前画布必须存在已选择的图元集合（原子、化学键、反应箭头、文本、括号、图形等）。
  - 若**无选区**：严禁静默写入空白或无效数据；在交互层给予警告反馈，阻止无效剪贴板写入。
- **剪贴板多态写入 (Multi-Flavor Export)**：
  ChemDraw 在执行 `copyHandler` 时，通过 `CdScrapDataList::CopyToClipboard` 向系统剪贴板（macOS `NSPasteboard`）同时注册并写入多达 6 种数据格式（Flavor）：
  1. `com.revvity.chemdraw.cdx-clipboard` (二进制 CDX 数据包)
  2. `chemical/x-cdxml` (标准 CDXML XML 文本，包含 ACS 样式表)
  3. `Apple PDF pasteboard type` (`com.adobe.pdf` 矢量图形，用于 Word/Pages/Keynote 无损粘贴)
  4. `Apple PNG pasteboard type` (`public.png` 300 DPI 高清位图，带 Alpha 通道，用于常规聊天/文档软件)
  5. `chemical/x-mdl-molfile` (标准 MDL V2000 Molfile 文本)
  6. `public.utf8-plain-text` (`NSStringPboardType` 默认降级为规范化 SMILES 字符串或 Molfile 文本)
- **静默原则**：
  正常复制成功时，**绝对不弹出任何 Toast 或系统通知**，遵循原生操作系统及专业 CAD 工具的行为规范。

### 1.2 剪切 (Cut - `Cmd+X`)
- **原子语义**：`Cut = Copy + DeleteSelection`。
  1. 先将当前选区的子结构按照多态格式序列化并写入剪贴板。
  2. 随后在当前文档中触发删除操作（在后端单向权威状态机中生成 `Batch([RemoveAtom, RemoveBond, ...])` 原子操作），从画布中抹除选区图元。
- **错误与静默**：
  - 若无选区：提示警告通知（如“没有选中的图元进行剪切”），不变更剪贴板，不产生撤销步。
  - 若剪切成功：保持完全静默，只触发文档状态变更和重绘。

### 1.3 粘贴 (Paste - `Cmd+V`) 与智能格式嗅探
当用户在画布上触发粘贴时，ChemDraw 的 `pasteHandler` 按照严格的受体优先级对剪贴板数据进行嗅探：
1. **CDX / CDXML 优先**：若剪贴板包含 CDXML 或 CDX 标识（如以 `<?xml` 开头且包含 `<CDXML`），按 CDXML 格式导入全部图元，完整保留键长、字号和排版。
2. **MDL Molfile**：若文本中包含 `M  END` 或 `$$$$`，按 Molfile (V2000/V3000) 解析恢复拓扑与原子坐标。
3. **SMILES 拓扑**：若为纯文本且符合 SMILES 语法，调用拓扑布局生成 2D 坐标。
4. **ID 重映射与空间位移 (Collision Avoidance)**：
   - 粘贴的图元必须被重新分配唯一的连续 ID，严禁覆盖现有文档中的已有图元 ID。
   - 粘贴的新图元自动计算包围盒中心，向视口中心或指定坐标点偏移（避免与原图元完全重叠）。
   - 粘贴完成后，**自动将刚粘贴进来的图元设为唯一选中状态**，方便用户立即拖拽调整位置。
5. **错误与通知规范**：
   - 当剪贴板为空或内容无法被任何化学解析器识别时，给出警告通知（例如“剪贴板中未找到有效的化学结构或文本”）。
   - 粘贴成功时：保持静默，无任何 Toast 干扰。

---

## 2. 后端权威架构对齐设计 (`backend_authoritative_architecture.md`)

遵循本项目的权威架构原则：
1. **前端职责**：
   - 仅负责捕获键盘事件（`Cmd+C`, `Cmd+X`, `Cmd+V`）或菜单点击。
   - 读取或写入系统剪贴板（支持文本与图片）。
   - 在选区为空时，调用项目统一的 `notificationService.warn`。
2. **Rust 后端职责**：
   - 选区子图提取 (`extract_subgraph`)：依据选中的原子、键、文本等图元，在后端纯内存中构建隔离的子分子对象。
   - 多态导出生成：在后端统一生成 CDXML、SMILES、Molfile 等 Payload，供前端直接塞入剪贴板。
   - 智能粘贴与合并 (`doc_paste_text`)：
     - 接收剪贴板文本与视口中心参考点 `center_pos: [f32; 2]`。
     - 自动嗅探格式（CDXML -> Molfile -> SMILES）。
     - 分配全新递增 ID 并重平移到目标位置。
     - 将生成的一系列 `AddAtom`, `AddBond`, `AddText` 等包装为一个原子事务 `TransactionOp::Batch`。
     - 压入 `DocumentHistoryRegistry`，保证该粘贴操作支持单步无损 `Undo` / `Redo`。
     - 返回更新后的 `DocumentStateDto` 及新添加的图元 ID 集合（供前端设置当前选区）。

---

## 3. 统一通知行为矩阵

| 操作 | 场景 | 通知类型 | 文案 (zh-CN / en-US) |
|---|---|---|---|
| **Copy** | 选区为空 | `notificationService.warn` | 没有选中的图元进行复制 / No elements selected to copy |
| **Copy** | 复制成功 | **静默 (无通知)** | - |
| **Cut** | 选区为空 | `notificationService.warn` | 没有选中的图元进行剪切 / No elements selected to cut |
| **Cut** | 剪切成功 | **静默 (无通知)** | - |
| **Paste** | 剪贴板为空 | `notificationService.warn` | 剪贴板为空，无法粘贴 / Clipboard is empty |
| **Paste** | 非法化学文本/解析失败 | `notificationService.warn` | 剪贴板内容无法识别为化学结构 / Unable to parse clipboard content as chemical structure |
| **Paste** | 粘贴成功 | **静默 (无通知)** | - |
