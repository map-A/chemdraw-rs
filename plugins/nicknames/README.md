# 化学常用缩写与片段字典系统设计与规范 (Nicknames & Chemical Dictionary)

> 本文档规范了 ChemDraw-RS 中化学基团缩写（Nicknames）与化学词典（Chemical Dictionary）的全新架构与交互设计，旨在解决传统 ChemDraw 菜单割裂、无法画布选区捕获、无法便捷反向插入画布等体验缺陷，并严格遵循 Rust 权威后端架构（Backend-Authoritative Architecture）。

---

## 1. 核心设计痛点与优化对比

| 维度 | ChemDraw 传统实现 | ChemDraw-RS 全新设计 |
| :--- | :--- | :--- |
| **菜单入口** | 割裂在两个顶级菜单：<br>• `File -> List Nicknames...`<br>• `Structure -> Define Nickname / Add to Dictionary` | **完全收敛至单一入口**：<br>统一置于 `Structure ▶ 常用缩写与词典 (Nicknames & Dictionary)`，包含列表查看、搜索与新建定义。 |
| **片段捕获与新建** | 体验繁琐，纯文本对话框配置，无法可视化确定连接位点 | **画布选区直观捕获**：<br>选中文档中任意子图元 $\rightarrow$ 打开定义面板可视化预览片段 $\rightarrow$ 交互式点击指定连接位点（Attachment Point） $\rightarrow$ 命名并一键保存。 |
| **词典结构回插画布** | 缺乏结构浏览回插能力，大多只能手动打文本标签 | **双模式插入**：<br>1. **作为缩写文本标签**（Label / Superatom，如 `-Boc`、`-OTf`，支持双击/快捷键 Expand/Contract）。<br>2. **作为全展开骨架图元**（Full Structure，随光标吸附放置至现有原子或空白区域）。 |
| **架构与持久化** | 桌面端隐藏文件配置 | **Rust 权威后端架构**：<br>内置核心基团表 + 本地 SQLite 统一持久化，图元插入通过 `docSessionApi.applyOp` 提交事务操作，完全支持 Undo/Redo。 |

---

## 2. 交互流程设计

```mermaid
flowchart TD
    subgraph 捕获流程[1. 画布片段定义为 Nickname]
        A[在画布中框选/点选目标化学结构片段] --> B[点击 Structure -> Define Nickname 或 右键菜单]
        B --> C[打开 Nickname 定义弹窗: 渲染选区片段结构预览]
        C --> D[交互指定 Attachment Point 默认高亮边界断键原子]
        D --> E[输入缩写名 如 Boc、全名、分类]
        E --> F[点击保存 -> 写入 Rust 字典数据库]
    end

    subgraph 使用与插入流程[2. 字典结构插入画布]
        G[打开 Structure -> Nicknames & Dictionary 字典面板] --> H[按分类/拼音/SMILES 搜索或挑选目标基团]
        H --> I{选择插入模式}
        I -->|模式 A: 文本缩写| J[生成 Superatom/Label 缩写图元，支持 Expand/Contract]
        I -->|模式 B: 展开骨架| K[提取片段坐标与连接点，光标随动吸附放置并与现有原子自动键合]
    end
```

---

## 3. 分层架构与职责划分

严格遵守项目根目录 [AGENTS.md](../../AGENTS.md) 核心铁律：

### 3.1 Rust 核心与数据层 (`crates/chemdraw-core`, `crates/chemdraw-storage`)
- **片段拓扑提取与连接点管理**：
  - 从当前文档选区提取子图元（Atoms & Bonds），识别选区向外延伸的断键（Attachment Bonds）并标记对应的附着原子（Attachment Point）。
- **内置基团与持久化库**：
  - 维护系统内置常用保护基、芳基、官能团（Ph, Ac, Bn, Ts, Boc, Fmoc, TBDMS, OTf 等）数据。
  - 用户自定义基团通过 SQLite 数据库实现持久化存储。
- **事务操作支持 (`TransactionOp`)**：
  - 插入操作产生标准事务：支持缩写文本图元插入及全原子骨架插入，保证全链路 Undo/Redo 正确回滚。

### 3.2 架构接口层 (`src-tauri/`, `frontend/src/api/`)
- 提供安全强类型 IPC 接口：
  - `doc_get_selected_fragment`: 获取当前选区提取出的化学片段结构及建议连接点。
  - `nickname_list_all`: 获取内置与用户自定义缩写列表。
  - `nickname_save`: 保存自定义 Nickname 片段。
  - `nickname_delete`: 删除用户自定义基团。
  - `doc_insert_nickname_fragment`: 提交插入基团至画布的操作事务（支持缩写文本或展开骨架）。

### 3.3 前端展示层 (`frontend/`, `plugins/nicknames/`)
- **纯化展示与手势收集**：
  - 渲染化学缩写词典弹窗与捕获面板。
  - 画布上点选指定连接位点。
  - 所有结构变动均严格通过 IPC 调用后端，严禁在前端直接篡改化学状态或维护本地撤销栈。

---

## 4. 桌面端自适应弹窗与视口工程设计规范 (Desktop Responsive Modal Engineering Standard)

> 💡 **核心指导思想**：桌面 CAD 应用程序的模态弹窗绝不能简单使用固定物理像素（如固定 680px 或 300px 高度），也不能盲目使用撑满整个屏幕的全局百分比。弹窗必须始终随主程序窗口大小**优雅居中、比例协调、视口自适应**，无论数据量是 10 条还是 50 条，弹窗尺寸必须保持稳固恒定，溢出内容必须在局部列表内滚动浏览。

### 4.1 弹窗尺寸自适应黄金比例与上下限防御 (Modal Viewport Sizing & Clamp Rules)

弹窗外框应同时设置视口百分比与最大/最小像素边界，推荐使用内联样式进行防御性保障，避免因 CSS 加载顺序或 purge 导致尺寸塌陷：

```tsx
<div
  style={{
    width: '74vw',          // 宽度占主软件视口的 74%
    minWidth: '600px',       // 最小宽度保障表单与表格各列不拥挤
    maxWidth: '880px',       // 最大宽度防止超宽带鱼屏上弹窗被拉伸得过于扁平
    height: '66vh',         // 高度占主软件视口的 66%，四周保留适度呼吸空间
    minHeight: '380px',      // 保证在小屏幕/笔记本上依然能展示核心控件
    maxHeight: '620px',      // 锁定上限，防止从 20 条切到 50/100 条时弹窗被撑大膨胀
  }}
  className="bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col text-slate-800 text-xs"
>
```

### 4.2 Tailwind v4 跨目录与插件扫描机制 (`@source` Directive)

当 React 组件放置在 `plugins/` 或 `standalone_plugins/` 等位于 `frontend/` 外层的目录时，Tailwind v4 默认仅扫描 `frontend/src/`，导致外部插件中编写的任意值工具类（如 `max-h-[620px]`、`w-[74vw]`）无法被生成到产物 CSS 中。

**必须在 `frontend/src/index.css` 头部显式配置 `@source` 向上关联**：

```css
@import "tailwindcss";
@source "../../plugins";
@source "../../standalone_plugins";
```

### 4.3 Flexbox 纵向视口继承与局部内部滚动规则 (Flexbox Viewport Bounded Containment)

在 Flex 布局中，为避免大量数据（如 50 行表格）直接将弹窗高度撑破，必须严格遵循以下约束链条：

1. **不可滥用 `h-full`**：在非最外层子 Flex 容器中严禁随意添加 `h-full`，否则会引发相对于父容器高度的二次叠加计算，使内容溢出并挤压页脚。
2. **全链路声明 `minHeight: 0` 与 `flex: 1 1 0%`**：
   - 外部 Body 容器：`style={{ minHeight: 0, flex: '1 1 0%' }}`
   - Tab 列表容器：`style={{ minHeight: 0, flex: '1 1 0%' }}`
   - 表格滚动容器：`style={{ minHeight: 0, flex: '1 1 0%' }} className="overflow-y-auto"`
3. **固定周边组件 `shrink-0`**：
   - 弹窗顶部 Header、Tab 栏、搜索过滤条、底部分页栏、Footer 均须标记 `shrink-0`，确保其永远不会被表格压缩或推到视口之外。

### 4.4 服务端分页与轻量元数据按需拉取 (Backend Server-Side Pagination)

严禁在打开弹窗时将数据库（SQLite）全表数据（包含大量厚重的 CDXML/BLOB）一次性读取到前端内存：
- **按需分批分页**：后端通过 `query_nicknames_page(search, category, page, page_size)` 执行 SQLite `LIMIT ? OFFSET ?` 和 `COUNT(*)`，只返回当前页所需的轻量元数据；
- **独立分类索引**：分类选项通过 `SELECT DISTINCT category` 轻量接口获取；
- **防抖检索**：前端检索输入框加入 300ms 防抖，检索或分类变更时重置回第 1 页。

### 4.5 列表行高亮选中与浮动 Popover 图元结构预览标准 (Row Selection & Floating Popover)

在密集列表的桌面 CAD 交互中，行选中状态与结构预览规范如下：

```mermaid
flowchart LR
    A[用户鼠标悬浮或点击某一基团行] --> B[行高亮反馈: 亮蓝指示条 + 浅天蓝底色 + 浅蓝内描边]
    A --> C[200ms 防抖定位]
    C --> D[浮动 Popover 气泡在行右侧弹出]
    D --> E[轻量拉取/读取前端 LRU 缓存的 SVG 矢量结构]
    D --> F[展示高清分子图元结构、SMILES、连接位点与分类]
    G[鼠标移开] --> H[浮窗平滑淡出]
```

1. **选中行高亮规范**：
   - 必须有清晰的行指示条：`border-l-4 border-sky-600`（或第一列左侧带有亮蓝实心指示条）；
   - 浅天蓝背景与内描边：`bg-sky-50/90 text-sky-950 font-semibold ring-1 ring-inset ring-sky-300 shadow-2xs`；
   - 缩写名称加粗高亮，与未选中行形成强烈且舒适的视觉反差。
2. **结构预览气泡浮窗 (Popover Tooltip)**：
   - **不挤占弹窗横向宽度**：采用浮动 Popover 形式，根据当前行的 Client Rect 动态定位在行右侧（若靠屏幕边缘则自动反转至左侧）；
   - **矢量 SVG 渲染**：后端通过 `nickname_get_preview` 将 CDXML/SMILES 实时解析并导出矢量 SVG，前端提供内存缓存 Map，实现 0ms 瞬间二次悬停响应；
   - **操作事件防冒泡**：行内的“缩写”和“展开骨架”按钮点击事件必须执行 `e.stopPropagation()`，防止操作按钮误触行选择或弹出多余状态。
