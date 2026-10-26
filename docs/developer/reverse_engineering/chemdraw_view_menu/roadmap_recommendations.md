# ChemDraw-RS View (视图) 菜单与视觉交互系统演进路线与实施方案

本指南基于 **ChemDraw 26 View 菜单逆向规范** 与 **ChemDraw vs ChemDraw-RS 对比矩阵**，为 ChemDraw-RS 制定精准的工程落地与功能补齐路线图。

---

## 1. 演进原则与核心设计理念

1. **忠实还原经典交互，兼顾现代化体验**：
   - 保留 ChemDraw 经过数十年化学界验证的快捷键肌肉记忆（如 `⌥X` 切换十字准星，`;` 切换物理标尺，`\` 恢复 100% 实际大小，`/` 适应文档大小）。
   - 利用现代 Web / React / Dockview 架构升级旧式 Cocoa 浮窗，支持智能吸附停靠与响应式分屏。
2. **纯 Rust / Wasm 微内核驱动**：
   - 几何度量、物化性质推算、化学警告识别全部交由 Rust 底层算法库（`plugins/view`、`crates/chem-core`）负责，前端只负责纯粹的 CAD 渲染与视觉标注。
3. **无历史包袱的插件化解耦**：
   - 视图相关的每一个分析浮窗（化学分析窗口、物化性质窗口、几何度量窗口）均作为独立的微模块维护。

---

## 2. 三阶段落地实施路线图

### Phase 1: 顶层菜单体系重构与缩放系统补齐 (立即落地)
- **目标**：在 macOS/Desktop 顶层菜单栏以及 Wasm 插件中建立与 ChemDraw 对齐的 View 菜单体系。
- **具体任务**：
  1. **重构 `src-tauri/src/lib.rs` 原生 View 菜单**：
     - 将 View 菜单结构梳理为四大清晰逻辑段落：
       - **辅助定位层**：`Show Crosshair` (⌥X), `Show Rulers` (;)
       - **浮动工具箱层**：聚合主工具栏、样式栏、生物绘制栏、结构栏及 `Other Toolbars ▶` (16 个专业工具箱)
       - **专项分析视窗层**：`Analysis Window`, `Chemical Properties Window`, `Info Window`, `Periodic Table Window`, `Character Map`, `Chem3D HotLink`
       - **缩放与视口层**：`Actual Size` (\), `Show Document` (/), `Magnify` (⇧>), `Reduce` (⇧<), `Zoom ▶` (12%~800% 阶梯), `Other...` (调出自定义缩放弹窗), `Add Splitter` (⇧⌥S)
  2. **实现 `CustomZoomModal` (自定义缩放比例弹窗)**：
     - 对标 ChemDraw `OtherMagDialogController.nib`，允许用户键盘输入 12% ~ 800% 的任意缩放比，点击确定平滑缩放画布。
  3. **增强 `plugins/view/src/lib.rs`**：
     - 在 Wasm 插件中增加 `view.zoom_set`、`view.custom_zoom`、`view.toggle_splitter` 等命令。

---

### Phase 2: 核心辅助分析浮窗与实时 CAD 度量落地 (高优先级)
- **目标**：实现 ChemDraw 广受好评的常驻分析视窗，支持化学物化参数即时反馈与一键插入。
- **具体任务**：
  1. **构建 `AnalysisFloatingWindow` (化学分析窗口)**：
     - 对标 `CDAnalysisToolbarController.nib`。
     - 实时联动计算当前选中分子的 Formula, Molecular Weight, Exact Mass, m/z, Elemental Analysis。
     - **核心特性**：增加 `Paste to Canvas` 按钮，一键将分析数据生成富文本字符串放置在画布分子下方。
  2. **构建 `ChemicalPropertiesFloatingWindow` (理化属性预测窗口)**：
     - 对标 `CDChemicalPropertiesToolbarController.nib`。
     - 呈现 LogP, CLogP, 沸点 (BP), 熔点 (MP), 摩尔折射率等。
     - 提供 `Export Report` 按钮，导出类似 ChemDraw 的 `ChemProp Report.txt`。
  3. **实时 CAD `InfoFloatingWindow` (几何尺寸测量浮窗)**：
     - 对标 `CDInfoToolbarController.nib`。
     - 鼠标在画布框选或移动图元时，即时反馈选框坐标、物理尺寸、键长（Å）与键角（°）。

---

### Phase 3: 视觉覆盖增强与视口分割器系统 (高级特性)
- **目标**：完善专业级化学绘图的视觉辅助与多视口排版系统。
- **具体任务**：
  1. **实现 `Chemical Warnings` 画布红框预警覆盖层**：
     - 当后台检测到五价碳、未带电荷的四价氮等化学价态异常时，在前端 Canvas 异常图元四周绘制红色虚线波浪矩形框，鼠标悬停时弹出异常原因解释气泡。
  2. **实现 `Reaction Interpretation` 反应机理半透明分色高亮**：
     - 根据反应图论识别出的反应物（Reactants）、产物（Products）、试剂条件（Reagents），在对应结构周围绘制半透明背景色块（紫/绿/黄），清晰标识反应角色。
  3. **实现 `Add Splitter` 画布视口双联分割器**：
     - 利用 Dockview 的 SplitView 或 Canvas 视口切分技术，支持在单一文档内水平/垂直切分出两个可独立平移、缩放与滚动的子视窗，便于长路线合成对比。
