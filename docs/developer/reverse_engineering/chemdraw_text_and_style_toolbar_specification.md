# ChemDraw 文本系统与样式排版工具联动设计规范 (Text & Style Architecture Specification)

## 1. 概述与设计背景
ChemDraw Professional 的文本系统不仅仅是普通绘图文本，而是化学结构图与科研出版物的关键组成部分。它具有双重属性：
1. **化学原子标签 (Atom Label)**：例如 `CH3`、`COOH`、`OMe`，直接参与分子的拓扑图分析、化学价态计算与化学式推导；
2. **自由文本注释 (Text Annotation)**：例如反应条件 `r.t., 12 h`、产率 `85% yield`、分子量标注、化学命名等。

本文档遵循 [`docs/developer/architecture/backend_authoritative_architecture.md`](../architecture/backend_authoritative_architecture.md)，确立文本系统在后端权威架构下的实现标准，并规定**【样式工具箱 (StyleToolbar)】**与**【排版工具箱 (TextToolbar/ObjectToolbar)】**之间的双向同步与联动规范。

---

## 2. 核心架构原则 (Core Architectural Principles)

### 2.1 后端权威状态机 (Backend Authoritative)
- 所有文本实体的创建、修改、样式格式化均通过 Rust 后端（`chemdraw-core::tools`）权威处理。
- 前端只负责 UI 事件收集（输入法合成、键盘事件、选区边界拾取）与 Canvas 渲染，不直接自写分子图状态。
- 文本操作全生命周期纳入 `chemdraw_core::history::TransactionOp`，完整支持撤销（Undo）与重做（Redo）。

### 2.2 绝对静默交互规范 (Silent Operation Constraint)
- 插入文字、修改字号、切换字体族、变色、加粗、对齐等所有常规用户操作**绝对严禁调用通知服务**。
- 仅在非法格式输入或后端返回 `Err` 时，才允许使用 `notificationService.warn`。

---

## 3. 后端权威层设计 (`chemdraw-core::tools`)

### 3.1 载荷扩展 (`ChemToolPayload::TextOperation`)
在 `crates/chemdraw-core/src/tools.rs` 中新增文本权威工具枚举：
```rust
#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(tag = "action", content = "payload")]
pub enum TextToolPayload {
    /// 在指定位置插入新文本注释
    InsertText {
        pos: [f32; 2],
        text: String,
        font_family: Option<String>,
        font_size: Option<f32>,
        color: Option<String>,
        bold: Option<bool>,
        italic: Option<bool>,
        alignment: Option<String>,
    },
    /// 更新已有文本注释属性
    UpdateText {
        id: usize,
        text: Option<String>,
        font_family: Option<String>,
        font_size: Option<f32>,
        color: Option<String>,
        bold: Option<bool>,
        italic: Option<bool>,
        alignment: Option<String>,
    },
    /// 自动格式化化学式为上下标（例如 H2O -> H₂O, Fe3+ -> Fe³⁺）
    FormatFormula {
        text_id: Option<usize>,
        atom_id: Option<usize>,
    },
}
```

### 3.2 历史事务事务对齐
文本插入、编辑与样式调整提交原子事务：
- `TransactionOp::AddText(TextAnnotation)` / `TransactionOp::RemoveText(TextAnnotation)`
- `TransactionOp::MoveTexts { deltas }`
- 当修改原子自定义标签时提交 `TransactionOp::SetAtomLabel`

---

## 4. 前端画布交互设计 (Canvas Interaction Design)

### 4.1 文本拾取检测 (`findTextNear`)
在 `InfiniteCanvas` 与 `spatialIndex` 中引入文本注释包围盒拾取：
- 依据文本行数、字体字号与 Canvas `measureText` 计算实际 BoundingBox：
  $$\text{Box} = [x + \text{alignOffset}, y, x + \text{alignOffset} + w, y + h]$$
- 命中判定精度与阈值适配当前视口缩放比例 $\text{zoom}$。

### 4.2 内联就地编辑 (`CanvasInlineEditor`)
1. **激活 Text 工具**：光标变为 `cursor-text`；
2. **点击已有原子**：载入该原子 `custom_label` 或 `element`，就地编辑原子标签；
3. **点击已有文本注释**：载入该文本注释内容，就地编辑文字与换行；
4. **点击空白画布**：在点击位置就地创建半透明编辑框；
5. **快捷键控制**：
   - `Enter`（单行/确认）或点击画布其他区域：提交后端权威保存；
   - `Escape`：放弃当前编辑，若为新建则不生成空文本对象。

---

## 5. 【样式工具箱】与【排版工具箱】双向同步模型

```mermaid
flowchart TD
    subgraph UI_Toolbars ["工具箱交互层"]
        StyleBar["【样式工具箱】StyleToolbar (13项官方标准)"]
        TextBar["【排版工具箱】TextToolbar / ObjectToolbar"]
    end

    subgraph Store_State ["前端统一状态仓 documentStore"]
        CurrentFont["currentFont (字体/字号/粗斜/对齐/上下标)"]
        CurrentColor["currentColor (前景色)"]
        Selection["选区 (selectedTextIds / selectedAtomIds)"]
    end

    subgraph Backend ["Rust 权威后端 (chemdraw-core)"]
        IPC["Tauri IPC: doc_apply_chem_tool"]
        History["Transaction History (Undo/Redo)"]
        MoleculeGraph["权威分子拓扑与文本向量"]
    end

    StyleBar -->|修改字体/字号/颜色/对齐| Store_State
    TextBar -->|修改字体/字号/颜色/对齐| Store_State

    Store_State -->|双向响应式派发| StyleBar
    Store_State -->|双向响应式派发| TextBar

    Store_State -->|若存在选中文本/原子| IPC
    IPC --> Backend
    MoleculeGraph -->|更新通知| Store_State
```

### 5.1 同步规则表
| 操作源 | 当前选区状态 | 动作行为 |
|---|---|---|
| StyleToolbar / TextToolbar 修改字体 (FontFace) | 存在选中文本或原子 | 立即调用后端权威更新选中图元字体，同时更新 `currentFont.family` |
| StyleToolbar / TextToolbar 修改字号 (FontSize) | 存在选中文本或原子 | 立即调用后端权威更新选中图元字号，同时更新 `currentFont.size` |
| StyleToolbar / TextToolbar 修改文字颜色 (Color) | 存在选中文本或原子 | 立即调用后端权威更新选中图元颜色，同时更新 `currentColor` |
| StyleToolbar / TextToolbar 切换加粗/斜体/对齐 | 存在选中文本或原子 | 立即调用后端权威更新选中图元样式，同时更新 `currentFont` |
| StyleToolbar / TextToolbar 任何调整 | 画布无选中任何元素 | 仅更新 `documentStore` 默认字体/颜色状态，后续新建文本继承该状态 |

---

## 6. ChemDraw 官方 Style (Text_Styles) 13 项功能对齐清单

| 槽位 | 官方 ID | 绑定命令 | 控件类型 | 说明与规范 |
|---|---|---|---|---|
| 01 | `FontFaceMenuID` | `chooseFontFace` | 下拉菜单 | Arial, Helvetica, Times New Roman, Courier New 等 |
| 02 | `FontSizeMenuID` | `chooseFontSize` | 下拉菜单 | 8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 36 pt |
| 03 | `AlignTextLeftID` | `textAlignLeft` | 按钮 | 文本左对齐 |
| 04 | `AlignTextCenterID` | `textAlignCenter` | 按钮 | 文本水平居中 |
| 05 | `AlignTextRightID` | `textAlignRight` | 按钮 | 文本右对齐 |
| 06 | `AlignTextJustifiedID` | `textAlignFull` | 按钮 | 文本两端分散对齐 |
| 07 | `TextFaceBoldButtonID` | `textStyleBold` | 开关按钮 | 粗体切换 (⌘B) |
| 08 | `TextFaceItalicButtonID` | `textStyleItal` | 开关按钮 | 斜体切换 (⌘I) |
| 09 | `TextFaceUnderlinedButtonID` | `textStyleUnderline` | 开关按钮 | 下划线切换 (⌘U) |
| 10 | `TextStyleFormulaButtonID` | `textStyleFormula` | 触发按钮 | 化学式自动格式化（自动将数字识别转为下标） |
| 11 | `TextStyleSubcriptButtonID` | `textStyleSubscript` | 开关按钮 | 下标模式 ($X_2$) |
| 12 | `TextStyleSuperScriptButtonID` | `textStyleSuperscript` | 开关按钮 | 上标模式 ($X^2$) |
| 13 | `FontColorMenu` | `showColorPopup` | 颜色拾取 | 官方前景色调色盘 |
