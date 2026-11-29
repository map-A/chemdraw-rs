# ChemDraw 文本垂直排版与连接点菱形序号逆向工程权威规范

> 本文基于对 macOS 版 ChemDraw 核心动态库 `ChemDrawBase.framework` 的反汇编逆向分析，详细记录了 ChemDraw 在处理原子标签多行垂直排版（`LabelAlignment="Above"` / `"Below"`）以及外部连接点（`NodeType="ExternalConnectionPoint"`）内部序号渲染的底层规则与计算公式。

---

## 1. 外部连接点（Attachment Rank Indicator）逆向分析

### 1.1 关键反汇编函数
- **`CDAtom::DrawAttachNonGraphic(CwPortBase&)`** (`0x233984`)
- **`CDAtom::DrawRankIndicatorNonGraphic`** (`0x241ffc`)
- **`CDAtom::GetAttachmentRank() const`** (`0x236fa4`)
- **`CdAttachmentOrder::GetOrder(CDAtom const*) const`** (`0x166380`)
- **`CdAttachmentOrder::Rebuild(CDGroupLikeThing*) const`** (`0x16118`)

### 1.2 序号获取逻辑
1. ChemDraw 首先检查配置偏好 `showAttachRank`（默认开启）。
2. 调用 `CDAtom::GetAttachmentRank()`：
   - 若 CDXML 中明确指定 `ExternalConnectionNum="N"`，则直接使用该数字。
   - 若未显式指定，ChemDraw 在 `CdAttachmentOrder::Rebuild` 中遍历当前 Fragment/Group 内部的所有连接点节点，自增分配序号：`1, 2, 3...`。
3. 将序号格式化为纯文本字符串（如 `"1"`、`"2"`）。

### 1.3 渲染参数与颜色反相
- **几何形状**：首先在连接点坐标绘制对角线半径为 $r = 5.0\text{ pt} \times \text{scale}$ 的黑色菱形多边形。
- **文字尺寸**：字体大小按原子文字字号缩放：
  $$\text{fontSize}_{\text{rank}} = \text{fontSize}_{\text{atom}} \times 0.75$$
  （默认 $10\text{ pt} \times 0.75 = 7.5\text{ pt}$）。
- **文字颜色**：反相模式（`DrawRankInvert = 1`），以纯白色（`#FFFFFF`）绘制在黑色菱形内部。
- **坐标居中对齐**：
  $$\text{baseline}_y = c_y + \text{fontSize}_{\text{rank}} \times 0.35$$
  水平方向以 $c_x$ 为中心（`center` 对齐），精准位于菱形几何中心。

---

## 2. 原子标签垂直堆叠排版（Vertical Stacking）逆向分析

以 `2-6Clb.cdxml`（`Node 1334`：`CH2`，`LabelAlignment="Above"`，`LineStarts="3 4"`）为典型案例。

### 2.1 关键反汇编函数
- **`Label_SetEltAndHCounts`** (`0x2be5c`)
- **`TextKitTitleDrawer::CalcTitle`** (`0x1bf3bc`)
- **`TextKitTitleDrawer::UpdateAtomLabelPosition`** (`0x1c0cc8`)
- **`TextKitTitleDrawer::CharacterIndexForAtomAttachment`** (`0x1c22dc`)
- **`CDAtom::GetBondEndPosition`** (`0x231d60`)

### 2.2 垂直排版判定与行分配机制
当 CDXML 包含 `LabelAlignment="Above"` 或 `LabelAlignment="Below"` 且存在隐式氢原子（如 `CH2`、`CH`、`NH`、`NH2`）时，ChemDraw 将标签重构为双行文本：

1. **`LabelAlignment="Above"`（氢在上，重原子在下）**：
   - **Line 0（上行）**：氢原子部分（如 `H2`，其中数字 `2` 设为下标 `subscript`），行尾以换行符 `\n` 结尾。
   - **Line 1（下行）**：骨架重原子（如 `C` 或 `N`）。
   - **基准线计算**：`<t p="x y">` 中的 $y$ 对应 Line 0 的基线；Line 1 的基线位于 $y + \text{line\_height}$。

2. **`LabelAlignment="Below"`（重原子在上，氢在下）**：
   - **Line 0（上行）**：骨架重原子（如 `C` 或 `N`），行尾以换行符 `\n` 结尾。
   - **Line 1（下行）**：氢原子部分（如 `H2`，数字为下标）。
   - **基准线计算**：Line 0 的基线为 $y$，Line 1 的基线位于 $y + \text{line\_height}$。

### 2.3 化学键与骨架连接规则
通过反汇编 `TextKitTitleDrawer::CharacterIndexForAtomAttachment` 发现：
- 当 `LabelAlignment == 3`（`Above`）时，系统调用 `objc_msgSend$characterRangeForLineIndex:` 查询**最后一行**（`numberOfLines - 1`，即重原子 `C` / `N`）的字符边界框。
- 当 `LabelAlignment` 为其他时，查询**第一行**（`0`，即重原子）的字符边界框。
- **裁切判定**：连接至该节点的化学键端点**必须且只能对齐裁切至骨架重原子字符边界框**（加 `MarginWidth = 2.0 pt`），绝对不能裁切至外层的氢原子字符或整体多行 BoundingBox，从而确保化学骨架键连拓扑的精确性。
- **单字符/垂直原子标签半宽（Half Width）**：单字符重原子或垂直标签的有效半宽为 $\text{fontSize} \times 0.36$，不再被垂直字高 $\text{fontSize} \times 0.45$ 强行撑宽，从而避免化学键端点过度裁切缩短。

### 2.4 行高与行间距（Line Height & Inter-line Advance）紧凑排版机制
反汇编 `TitleDrawer::CalculateLineHeights` (`0x16d2f4`) 与 `TitleDrawer::GetFormulaHeightAscent` (`0x16ce60`)：
1. **自动行高判断**：当 `GetLineHeight() == 0`（默认自动行高）时，ChemDraw 并不采用普通段落正文的松散行高（`fontSize * 1.15`），而是针对化学式/原子标签应用紧密堆叠模型。
2. **基线间距推进公式**：
   $$\text{advance} = \text{descent}_{\text{prev}} + \text{gap} + \text{ascent}_{\text{cur}}$$
   - **字间距（gap）**：$\approx \text{fontSize} \times 0.12$（在 10 pt / 300 DPI 下为 $5\sim 6\text{ px}$ / $1.2\text{ pt}$）。
   - **当前行上伸部（ascent）**：$\approx \text{fontSize} \times 0.72$（$30\text{ px}$）。
   - **前行下伸部（descent）**：
     - 普通大写字符（如 `NH` 中的 `N`）：$\text{descent} = 0.0$，两行基线距离为 $0.84 \times \text{fontSize}$（$35\text{ px}$），字符间净间距仅 $5\sim 6\text{ px}$。
     - 带有下标字符（如 `H2\nC` 中的下标 `2`）：下标延伸至基线下方约 $0.20 \times \text{fontSize}$，因此两行基线距离扩大至 $1.04 \times \text{fontSize}$（$43\text{ px}$），确保重原子与下标数字之间维持恒定的 $5\sim 6\text{ px}$ 间隙而不发生碰撞。

---

## 3. ChemDraw-RS 落地实现

1. **核心模型扩展 (`chemdraw-core::Atom`)**：
   - 新增 `external_connection_num: Option<u8>`，序列化/反序列化映射至 `externalConnectionNum`。
2. **CDXML 解析器适配 (`cdxml::parser`)**：
   - 提取 `child.attr("LabelAlignment")`。
   - 针对 `Above` / `Below` 调用 `format_vertical_label_runs` 构建分行 `TextRun`。
   - 自动遍历分配 `ExternalConnectionPoint` 序号。
3. **化学式紧凑行距算法 (`fonts::draw_text_runs`)**：
   - 在多行渲染时根据每行字符长度与是否存在下标，动态计算紧凑行基线间距（无下标 $0.84\times$，有下标 $1.04\times$）。
4. **化学键裁切几何计算 (`image_export::geometry`)**：
   - `atom_label_box` 针对多行垂直标签与单字符原子，采用精准字符宽度（$\text{fontSize} \times 0.36$）以 `atom.pos` 为中心进行裁切，杜绝化学键过度裁切。
5. **渲染导出管线 (`image_export::render`)**：
   - 在已光栅化的连接点黑色菱形上，叠加绘制纯白色反相字号文本（`font_size = atom_font_size * 0.75`）。
