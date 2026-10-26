# ChemDraw-RS 长期可维护架构规范与原则性避坑指南 (Architecture Principles & Anti-Patterns)

> **Document Version**: 1.0.0  
> **Target Audience**: 全体核心架构师、后端与前端开发者  
> **核心宗旨**: 保证软件具有长期可维护性、高扩展性。在新增化学格式、分析算法、绘图工具、侧边栏面板时，严格遵循 **开闭原则 (Open-Closed Principle)**，无需修改已有核心引擎与画布框架代码。

---

## 目录
1. [代码仓库长期演化与扩展架构设计](#1-代码仓库长期演化与扩展架构设计)
2. [资产管理规范：统一矢量 Icon 维护原则](#2-资产管理规范统一矢量-icon-维护原则)
3. [原则性错误与反模式清单 (Principle Anti-Patterns)](#3-原则性错误与反模式清单-principle-anti-patterns)
4. [响应式 Docking 布局与前端最佳实践](#4-响应式-docking-布局与前端最佳实践)
5. [质量保证与审查清单 (Review Checklist)](#5-质量保证与审查清单-review-checklist)

---

## 1. 代码仓库长期演化与扩展架构设计

为了实现“**增加新功能时，不对现有核心框架产生破坏性改动**”，系统划分为四个正交层：

```
+-----------------------------------------------------------------------+
|  1. UI Presentation Layer (Frontend / React 19 + Dockview)           |
|     - Tool Registry (工具注册表)      - Panel Registry (面板注册表)    |
|     - ChemIcon Vector System          - Command / Action Dispatcher   |
+-----------------------------------------------------------------------+
                                  ▲ (Tauri IPC / Native Menus)
+-----------------------------------------------------------------------+
|  2. Desktop Shell Layer (src-tauri)                                   |
|     - macOS Global Native Menu Handler                                |
|     - Window Lifecycle & OS Dialog Bridging                           |
+-----------------------------------------------------------------------+
                                  ▲ (Rust Crate Dependency)
+-----------------------------------------------------------------------+
|  3. Modular Feature Layer (src/features)                              |
|     - FormatCodec Trait (CDX, CDXML, Molfile, SMILES, PDB, CIF)       |
|     - AnalysisPlugin Trait (NMR, Formula, Valence, Thermodynamics)    |
|     - ExportPlugin Trait (SVG, PDF, High-DPI PNG, XCDX)               |
+-----------------------------------------------------------------------+
                                  ▲ (Pure Headless Rust)
+-----------------------------------------------------------------------+
|  4. Core Chemical Engine Layer (src/chem)                             |
|     - Molecule, Atom, Bond, Element                                   |
|     - SpatialGrid2D (O(1) 空间网格拾取)                                |
|     - WGPU Packed Buffer Generator (PackedAtomGpu, PackedBondGpu)     |
+-----------------------------------------------------------------------+
```

### 1.1 后端扩展规范：Trait 驱动的插件式注册表
任何新的化学导入/导出格式或分析算法，**严禁在 `chemApi.ts` 或核心枚举中硬编码 `match` 分支**。
统一实现抽象 Trait：

```rust
// 格式扩展接口 (FormatCodec Trait)
pub trait FormatCodec: Send + Sync {
    fn format_id(&self) -> &'static str;
    fn display_name(&self) -> &'static str;
    fn extensions(&self) -> &'static [&'static str];
    fn decode(&self, input: &[u8]) -> Result<Molecule, ChemError>;
    fn encode(&self, mol: &Molecule) -> Result<Vec<u8>, ChemError>;
}

// 分析插件接口 (AnalysisPlugin Trait)
pub trait AnalysisPlugin: Send + Sync {
    fn plugin_id(&self) -> &'static str;
    fn compute(&self, mol: &Molecule) -> serde_json::Value;
}
```
新增格式（如 PDB/CIF/InChI）只需在 `src/features/<format>.rs` 中独立实现该 Trait 并注册到 `FormatRegistry`，**核心模块代码 0 行修改**。

### 1.2 前端扩展规范：ToolRegistry 与 PanelRegistry
在前端画布中，新增化学绘图工具（例如新型配体键、高分子卷曲链、立体手性环）**严禁** 在 `InfiniteCanvas.tsx` 的 `handleMouseDown` 中无休止堆砌 `else if (tool === '...')`。
采用注册表模式：
```ts
export interface ToolStrategy {
  id: ChemTool;
  cursor?: string;
  drawGhost?: (ctx: CanvasRenderingContext2D, pos: [number, number]) => void;
  onPointerDown: (ctx: ToolContext, e: CanvasPointerEvent) => void;
  onPointerMove?: (ctx: ToolContext, e: CanvasPointerEvent) => void;
  onPointerUp?: (ctx: ToolContext, e: CanvasPointerEvent) => void;
}
```
`InfiniteCanvas.tsx` 仅作为渲染和分发中枢，所有具体工具逻辑高内聚在对应的 ToolStrategy 中。

---

## 2. 资产管理规范：统一矢量 Icon 维护原则

项目在 `assets/icons/` 中维护了原生高质量矢量 SVG 图标。

### 2.1 铁律原则
1. **禁用 Emoji 与 Ad-hoc Unicode 字符替代绘图工具图标**：
   - 错误做法：使用 `⬡`、`▲`、`—`、`⌬` 等系统字体符号。不同操作系统（macOS / Windows / Linux）下字体渲染差异巨大，字体大小、基线、字重不一，极其粗糙。
   - 正确做法：必须使用 `assets/icons/*.svg` 矢量图标，统一 `viewBox="0 0 24 24"` 标准画布。
2. **所有图标路径必须使用 `currentColor`**：
   - 严禁将 SVG 颜色写死为 `#FFFFFF` 或 `#000000`。
   - 使用 `stroke="currentColor"` 和 `fill="currentColor"`，使图标能够随外层 CSS（激活态高亮、悬停态背景变色、亮色/暗色主题）自动自适应继承，无代码冗余。
3. **统一入口：`<ChemIcon name="..." size={16} />`**：
   - 所有 UI 组件通过统一封装组件 `ChemIcon` 引用图标，禁止在 UI 组件内部散落内联 SVG 代码。

---

## 3. 原则性错误与反模式清单 (Principle Anti-Patterns)

在本次架构演化与代码 Review 过程中，归纳出以下**7 项核心原则性错误**，后续开发中坚决禁止出现：

### ❌ 错误 1：骨架碳渲染策略导致孤立节点隐形 (Silent Invisibility)
- **现象**：用户在工具箱点击碳原子或放置单个原子时，画布完全无反应。
- **根因**：有机化学中通常隐去骨架碳（只画碳碳单双键折线）。代码直接依据 `atom.element === 'C'` 判定不绘制文本标签。然而当原子为**孤立原子**（连接键为 0）时，既无折线也无文字，导致元素完全不可见！
- **准则**：**状态展现永远不可对用户静默不可见**。孤立碳节点必须始终展示明确的元素符号 `C` 或原子质点。

### ❌ 错误 2：将高开销分析计算绑定到 60/120Hz 拖拽帧 (Dragging Choke)
- **现象**：鼠标拖拽原子移动时界面卡顿、丢帧。
- **根因**：在 `onMouseMove` 调用的 `setMolecule(mol, false)` 中，每次微小位移都同步调用了重度计算 `refreshAnalysis()`（包括 NMR 谱图预测、重度化学校验、分子量重算等 IPC 调用）。
- **准则**：**交互拖拽期必须保持极致轻量**。分析计算与持久历史仅在鼠标松开 (`commitHistory = true`) 时触发，或使用 250ms Debounce 防抖，绝不在每帧拖拽中触发后端 IPC。

### ❌ 错误 3：硬编码固定列数破坏响应式布局 (Rigid Layout)
- **现象**：侧边栏工具箱被拉宽后，仍然死板保持 2 列，按钮巨大稀疏、严重破坏桌面软件专业感。
- **根因**：写死了 Tailwind 的 `grid-cols-2`。
- **准则**：**任何可调整尺寸的面板必须使用自适应流式网格**。使用 `grid-cols-[repeat(auto-fill,minmax(28px,1fr))]`，面板窄时自动排为 2 列，拉宽时平滑延展为 3 列、4 列甚至工具条横条，紧凑美观。

### ❌ 错误 4：UI 状态依赖异步 React Tick 导致绘制延迟 (Rendering Disconnect)
- **现象**：点击放置苯环或原子后，必须晃动鼠标或缩放画布才显示出来。
- **根因**：Canvas 渲染回调被包装在依赖列表陈旧的 `useCallback` 中，或单纯依赖 React 组件状态重绘，而状态变更时 React 未立即提交该 Canvas 实例。
- **准则**：**专业高性能画布引擎必须支持事件驱动同步直绘**。在用户交互的 `onMouseDown`、`onMouseUp` 和底层 Store 变更通知中，立即同步调用底层 `render()`，实现 0ms 视觉即时响应。

### ❌ 错误 5：混淆动态导入导致打包冗余 (Ineffective Dynamic Import)
- **现象**：Vite 打包报出 `[INEFFECTIVE_DYNAMIC_IMPORT]` 告警，动态 `import()` 无法独立分包。
- **根因**：同一核心模块（如 `chemApi.ts`）在文件顶部被静态导入，但在函数内部又使用了 `await import('../api/chemApi')`。
- **准则**：核心数据管道统一静态导入，严禁对同一模块混合使用静态与局部动态加载。

### ❌ 错误 6：底层算法库强耦合 UI 渲染栈 (Coupling Core with UI)
- **现象**：底层 `chem` 库依赖 `egui`，导致在无头环境、测试环境或迁移至 WebGPU/Tauri 时引发大规模雪崩式改动。
- **准则**：**核心后端算法库必须 100% Headless（纯粹计算）**。仅输出数据与纯数学结构（顶点、拓扑、空间索引），渲染完全下放至外层独立驱动。

### ❌ 错误 7：空间检索降级为 O(N) 线性扫描 (Linear Scan Degradation)
- **现象**：当分子规模上升至 50,000+ 原平时，鼠标命中拾取与悬停延迟暴增至几十毫秒。
- **根因**：直接遍历 `atoms.iter().find(...)`。
- **准则**：交互拾取必须严格依赖 `SpatialGrid2D` 或 BVH 层次包围盒，确保无论数据规模是 100 还是 1,000,000，拾取延迟均稳定在 < 2 µs。

### ❌ 错误 8：侧边停靠面板内联弹出菜单被遮挡与裁剪 (Dockview Flyout Clipping)
- **现象**：工具箱中点击箭头或化学键小三角展开多选调色板时，弹出菜单被邻近的 layout 画布遮挡，或被工具箱自身 `overflow-y-auto` 裁切。
- **根因**：侧边停靠面板自身是一个独立 DOM 隔离容器（具备 `overflow: hidden` 或 `overflow-y-auto` 的局部层叠上下文）。内部子元素直接使用 `absolute` 必然会被容器边界硬裁剪，或层级低于同级的独立 Canvas DOM 容器。
- **准则**：**浮动调色板/下拉菜单必须挂载至顶层 Portal**。使用 `createPortal(..., document.body)` 配合 `getBoundingClientRect()` 获取触发按钮的屏幕绝对坐标，以 `fixed z-[99999]` 脱离局部层叠上下文，绝对不会被任何画布或面板遮挡。

### ❌ 错误 9：大图元场景下 O(N²) 暴力循环与盲目全量波谱预测 (Unbounded N² Loop & Full Spectrum Choke)
- **现象**：载入 50k 纳米晶格或大型石墨烯测试数据时，界面彻底假死卡顿几十秒，而在 egui 下曾很流畅。
- **根因**：
  1. 在渲染或拾取循环中，遍历 66,000 条键，并在内层循环调用 `mol.atoms.find(...)`；在 50,000 原子的内层查找中，单帧产生高达 **3,300,000,000 (33亿) 次** 遍历；
  2. 缺乏视口剔除 (Viewport Culling)，盲目对屏幕外 99% 的不可见图元执行绘制调用；
  3. 分子更新时盲目向后端发送 50,000 原子请求计算 1H-NMR 和 13C-NMR（大尺度纳米晶格或宏观片层并无小分子 NMR 特征峰，计算裂分导致后端阻塞）。
- **准则**：
  1. **构建 O(1) 哈希索引**：遍历前预构 `atomMap` 与 `atomDegreeMap`，内层查找必须为 O(1)；
  2. **视口边界剔除 (Frustum Culling)**：严格对屏幕世界坐标 `[viewMinX, viewMaxX, viewMinY, viewMaxY]` 进行包围盒快速拒绝，屏幕外图元 0ms 跳过；
### ❌ 错误 10：试图在跨平台 Webview 底层打洞嵌入原生窗口导致 Dockview/UI 被遮挡 (Native OS Subwindow Punch-Through Anti-Pattern)
- **现象**：在 macOS/Windows/Linux 上试图用 NSView/HWND/X11 原生子窗口强行嵌入在 Webview 窗口中充当画布。
- **根因**：原生 OS 窗口在操作系统视窗树中拥有独立图层。当用户在 Tauri 自由拖拽停靠 Dockview 面板、弹出工具箱下拉多选菜单（Flyout）、或者鼠标悬浮提示漂浮到画布上方时，原生窗口必然发生穿透裁剪、Z-index 紊乱或遮挡浮动 UI。此外三端平台（macOS NSView、Windows HWND、Linux X11/Wayland）需要编写三套不同的窗口打洞绑定，维护成本极高且极脆弱。
- **准则**：**统一采用由 `gfx-rs/wgpu` 纯 Rust 编写的统一图形渲染管线 (`crates/chem-render`)，双向适配 WASM (WebGPU/WebGL) 与 Native (Metal/Vulkan/DirectX 12)**。
  - 在桌面端交互界面中：编译至 WASM 的 `wgpu` 通过 WebGPU/WebGL 表面直接在 HTML `<canvas>` 上进行硬件实例化几何直绘（10,000+ 原子在 2.0ms 内完成渲染，帧率高达 500 FPS），与 Tauri 的 VS Code 式 Dockview、工具箱、调色板完美融合在同一合成器中，三端统一无任何遮挡与裁剪问题；
  - 在原生环境/批处理/高分辨率离线导出中：`chem-render` 编译为原生 Rust 库，直接通过 Metal (macOS) / DirectX 12 (Windows) / Vulkan (Linux) 驱动离线纹理与 8K 极速光栅化，兼备极高效率与可维护性。

---

## 4. 响应式 Docking 布局与前端最佳实践

### 4.1 自由拖拽与停靠 (Dockview)
- 画布是唯一的常驻主体（Editor 主体）。
- 所有功能面板（`ToolsPanel`、`ExplorerPanel`、`InspectorPanel`、`NmrPanel`、`ProblemsPanel`）均作为独立 Dock 面板。
- 支持浮动窗口、任意边缘停靠（左、右、底、甚至并排拆分）、标签页组合。

### 4.2 工具箱动态伸缩表现
| 容器宽度 (Width) | 排列布局 (Grid Layout) | 用户体验 (UX) |
| :--- | :--- | :--- |
| **60px ~ 80px** | 2 列紧凑排列 (28px 按钮) | 经典 ChemDraw 侧边工具栏 |
| **90px ~ 120px** | 3 列紧凑排列 | 中等侧边停靠，间距均匀 |
| **120px ~ 160px**| 4 列紧凑排列 | 展开面板，全景浏览 |
| **横向底部停靠** | 1 行或多行横向 Ribbon 工具条 | 类似 Office/Photoshop 顶部横向工具条 |

---

## 5. 质量保证与审查清单 (Review Checklist)

在每次提交 PR 或发布前，必须完整通过以下检查项：

- [ ] **无死代码与陈旧告警**：`cargo clippy --lib` 达到 **0 warning**；
- [ ] **单元测试全量通过**：`cargo test --lib` 核心化学运算测试 100% PASS；
- [ ] **前端构建零错误**：`pnpm --prefix frontend build` 干净打包通过，无循环导入与无用动态导入告警；
- [ ] **矢量图标一致性**：无任何 Unicode 字体符号冒充化学工具图标，统一使用 `ChemIcon`；
- [ ] **高频交互无卡顿**：拖拽移动原子、平移缩放画布稳定维持在 **60~120 FPS**，不触发耗时全部分析；
- [ ] **即时视觉反馈**：点击添加环或原子立即呈现，附带半透明虚线 Ghost 预览。
