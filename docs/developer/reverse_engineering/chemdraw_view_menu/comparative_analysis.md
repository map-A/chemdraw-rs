# ChemDraw 26 与 ChemDraw-RS View 菜单及二级子菜单全维度对比分析

本分析报告全面对照 macOS 商业旗舰化学绘图软件 **ChemDraw Professional (v26.0.0.6599)** 与开源现代化纯 Rust/Wasm 微内核重构项目 **ChemDraw-RS** 的 View (视图) 菜单体系、二级子菜单层级、辅助分析视窗、CAD 几何度量与视口控制系统。

---

## 1. 核心功能全景对照矩阵 (一级 33 项功能)

| 功能项 / 菜单项 | ChemDraw 26 (macOS Native) | ChemDraw-RS 当前状态 | 对齐度 | 关键实现差异与技术差距 |
|---|---|---|---|---|
| **Show Crosshair** | `⌥X`, 全局 CAD 正交十字虚线，辅助对齐旋转中心 | `view.toggle_crosshair`, 前端 Canvas 覆盖层具备十字准星 | **90% 覆盖** | 核心机制一致，快捷键绑定不同 (ChemDraw 使用 Option+X) |
| **Show Rulers** | `;`, 画布顶部与左侧动态毫米/英寸标尺与投影光标 | `view.toggle_rulers`, 原生支持 CAD 标尺渲染与投影 | **90% 覆盖** | 基本一致，ChemDraw 支持多种物理单位单位切换 |
| **Show Main Toolbar** | `F5`, 开启/关闭主化学图元绘制工具栏 | `toggle_toolbar_main`, 侧边/浮动 Main ChemTools | **95% 覆盖** | 具备相同核心工具箱与快捷切换 |
| **Show HELM Monomer Toolbar** | 独立浮动窗口，大分子与多肽单体序列管理 | `toggle_toolbar_helm`, `plugins/biopolymer` 工具栏 | **85% 覆盖** | 已提供单体快速插入，缺少完整的单体库编辑器弹窗 |
| **Show BioDraw Toolbar** | 生物图元工具箱（膜结构、受体、抗体、DNA） | `toggle_toolbar_biodraw`, BioDraw 绘图工具栏 | **80% 覆盖** | 已支持基础生物图元，待扩充复杂细胞器模板 |
| **Show General Toolbar** | 标准文件操作与通用命令工具栏 | `toggle_toolbar_quick`, CAD Quick Toolbar | **90% 覆盖** | 均提供常用高频工具快捷访问 |
| **Show Style Toolbar** | `F7`, 字体族、字号、上下标、段落排版浮动栏 | `toggle_toolbar_style`, 样式与排版工具栏 | **85% 覆盖** | 基本功能完备，需增强富文本原子上下标快速切换 |
| **Show Object Toolbar** | 图元几何对齐、空间分布、前后图层排序栏 | `toggle_toolbar_object`, Object Toolbar | **90% 覆盖** | 均支持左/右/中对齐与等间距分布 |
| **Show Structure Toolbar**| 结构美化、价态检查、加氢、芳香环切换工具栏 | `toggle_toolbar_structure`, Structure Toolbar | **90% 覆盖** | 核心结构操作快捷集成完备 |
| **Highlight Colors** | 反应中心与手性标记的高亮颜色拾取工具栏 | `toggle_toolbar_highlight_color`, 高亮调色板 | **85% 覆盖** | 支持颜色选择与多重着色 |
| **Ring Fill Colors** | 芳香环与共轭体系半透明内部色彩填充工具栏 | `toggle_toolbar_ring_fill`, 环填充调色板 | **80% 覆盖** | 已支持环着色，需增强半透明度与渐变填充 |
| **Show Add-ins Toolbar** | 动态呈现基于 Web/JS 的扩展插件图标 | `toggle_toolbar_plugins`, Wasm 插件动态图标 | **90% 覆盖** | ChemDraw-RS 采用更现代的 Wasm 微内核沙箱架构 |
| **Database Hotlink** | 实时探测选中分子并在 SciFinder/Reaxys 检索 | 未实现直接外挂数据库联动视窗 | **15% 缺失** | 需补充外部数据库 API 联动配置与浮动面板 |
| **Analysis Window** | 实时浮窗计算 Formula, MW, Exact Mass, m/z, EA | `plugins/spectroscopy` 具备分析面板，无独立 CAD 浮窗 | **70% 覆盖** | 算法完备，缺少一键粘贴分析文本入画布功能 |
| **Chemical Properties** | 独立浮窗预测 LogP, CLogP, BP, MP, 生成热，可导文本 | 属性检查器具备部分物化属性，无独立 ChemProp 视窗 | **60% 覆盖** | 需补充独立的 `ChemicalPropertiesWindow` 与报告导出 |
| **Info Window** | 实时显示光标 X/Y 坐标、选择框 W/H、夹角、键长 | `view.geometry_info`, 纯 Rust `geometry_metrics.rs` 计算 | **80% 覆盖** | 几何计算完备，需常驻跟随鼠标移动的实时小悬窗 |
| **Periodic Table Window**| 交互式元素周期表浮窗，点击即时切换输入元素 | `toggle_toolbar_periodic_table_window`, 浮动周期表 | **85% 覆盖** | 界面现代化，待丰富同位素与物理参数展开详情 |
| **Character Map Window** | 特殊化学与排版字符映射表（希腊字母、手性标记） | `toggle_toolbar_character_map_window` | **75% 覆盖** | 具备特殊字符快捷选择，待扩充全量排版字符集 |
| **Chem3D HotLink Window**| 实时联动 Chem3D 引擎展示 3D 分子立体模型 | `Chem3DHotLinkWindow.tsx` + `conformer_3d.rs` | **95% 覆盖** | ChemDraw-RS 纯原生集成 Three.js + 距离几何力场优化 |
| **Other Toolbars ▶** | 级联子菜单：16 个专业图元绘制工具栏 | 顶层 View 菜单中内嵌 `常用化学图元工具箱` 二级菜单 | **90% 覆盖** | 覆盖 Arrows, Brackets, Chains, Symbols, Curves 等 |
| **Templates ▶** | 动态载入 30 个 `.ctp` 模板库并弹出工具箱 | `plugins/template_library` 载入 JSON 模板库 | **75% 覆盖** | 模板数据已解析，待在顶层 View 菜单直接暴露 30 个类别 |
| **Show Chemical Warnings**| 实时检测原子异常价态并在异常处画红框波浪线 | `struct.check_structure`, 后台校验并 Toast 提示 | **70% 覆盖** | 需在前端画布渲染层增加类似 Word 拼写错误的红框标记 |
| **Reaction Interpretation**| 自动识别反应式中反应物、产物、条件并半透明着色 | 基础反应语义分析就绪，未在画布呈现分块色彩 | **50% 覆盖** | 需增加反应组分彩色色块半透明高亮功能 |
| **Actual Size (100%)** | `\`, 重置视口缩放为 100% 物理尺寸 | `view.zoom_actual` (`Cmd+0`), 恢复 100% | **95% 覆盖** | 核心功能一致，快捷键习惯略有不同 |
| **Show Document** | `/`, 缩放画布至整页适应当前主视窗 | `view.fit_screen` (`Cmd+9`), 自动计算分子包围盒自适应 | **90% 覆盖** | 基本一致，支持平移与缩放居中自适应 |
| **Magnify** | `⇧>`, 按预设步长阶梯放大当前视口 | `view.zoom_in` (`Cmd+=`), 放大视口比例 | **95% 覆盖** | 核心功能一致 |
| **Reduce** | `⇧<`, 按预设步长阶梯缩小当前视口 | `view.zoom_out` (`Cmd+-`), 缩小视口比例 | **95% 覆盖** | 核心功能一致 |
| **Add Splitter** | `⇧⌥S`, 视口分割条，上下/左右独立切分滚动视窗 | 依赖 `dockview-react` 分屏，无画布内原生十字切分条 | **60% 覆盖** | Dockview 支持分屏，需增加化学绘图单文档双联滚动 |

---

## 2. 二级子菜单深度对比矩阵 (Secondary Submenus)

### 2.1 `Other Toolbars ▶` (16 个专业化学工具箱) 对照

| ChemDraw 工具栏 | ChemDraw-RS 对应模块 | 实现方式与对齐度 |
|---|---|---|
| **Accessories** | `toggle_toolbar_accessories` | 实验仪器组件，支持烧瓶、冷凝管等 (**85%**) |
| **Arrows** | `toggle_toolbar_arrows` | 反应机理与电子转移箭头工具箱 (**95%**) |
| **Brackets** | `toggle_toolbar_brackets` | 聚合物方括号与重复单元标记 (**90%**) |
| **Chains** | `toggle_toolbar_chains` | 锯齿烷基碳链自由延伸工具箱 (**95%**) |
| **Chemical Symbols** | `toggle_toolbar_chemical_symbols` | 自由基、孤对电子、正负电荷符号 (**90%**) |
| **Chromatography Tools** | `toggle_toolbar_chromatography` | 薄层色谱 TLC 板与凝胶电泳条带 (**85%**) |
| **Colors** | `toggle_toolbar_colors` | 标准化学调色板 (**95%**) |
| **Curves** | `toggle_toolbar_curves` | 贝塞尔样条与自由曲线 (**90%**) |
| **Dotted/Dashed Bonds** | `toggle_toolbar_dotted_bonds` | 虚线、配位键与部分成键状态 (**90%**) |
| **Drawing Elements** | `toggle_toolbar_drawing_elements` | 矩形、椭圆、几何标注图元 (**90%**) |
| **Fragmentation Tools** | `toggle_toolbar_fragments` | 质谱碎片切断线与基团工具 (**85%**) |
| **Multiple Bonds** | `toggle_toolbar_multiple_bonds` | 双键、三键、四重键工具箱 (**95%**) |
| **Orbitals** | `toggle_toolbar_orbitals` | s, p, d 杂化原子与分子轨道基元 (**85%**) |
| **Pen Tools** | `toggle_toolbar_pen_tools` | 矢量贝塞尔钢笔绘制工具 (**80%**) |
| **Query Tools** | `toggle_toolbar_query_tools` | 马库什专利检索与通用原子约束 (**80%**) |
| **Windows** | `dockview` 视窗多标签管理 | 现代化 Dockview 标签页管理 (**90%**) |

---

### 2.2 `Templates ▶` (30 个专业模板库) 对照

| ChemDraw 模板库类别 | ChemDraw-RS 现状 | 演进建议 |
|---|---|---|
| **30 个 `.ctp` 模板库**<br>(Advanced BioDraw, Amino Acids, Anatomy, Aromatics, Bicyclics, Clipware, Conformers, DNA, Hexoses, Nanotubes, Polyhedra, RNA, Supramolecules 等) | `plugins/template_library/assets/chemdraw-templates.json`<br>已通过逆向完成提取并转换为 JSON 结构，内嵌于模板库插件中 | **在顶层 View 菜单与侧边栏中直接暴露 30 个模板分类子菜单**，点击即可调出对应的浮动调色板，化学家双击即可快速复用。 |

---

### 2.3 `Zoom ▶` (14 阶完整缩放层级与自定义弹窗) 对照

| ChemDraw 缩放层级 | ChemDraw-RS 现状 | 差距与优化方案 |
|---|---|---|
| **固定阶梯**：12%, 25%, 50%, 75%, 100%, 150%, 200%, 400%, 600%, 800% | 支持滑块自由缩放与快捷键缩放，未在菜单中列出离散百分比 | 建议在 View 菜单的 `缩放 (Zoom) ▶` 子菜单中加入 12%~800% 常用档位，点击直达。 |
| **Other...** (`OtherMagDialogController.nib`) | 无专用自定义缩放输入弹窗 | 补充 `CustomZoomModal` 弹窗，支持用户直接键盘键入指定缩放比（如 `133%`）。 |
| **Show Document** (`zoomToFit`) | `view.fit_screen` 已就绪 | 统一快捷键与操作入口。 |

---

## 3. 辅助分析视窗与浮动检查器深度对比

### 3.1 化学分析窗口 (Analysis Window) 对比
- **ChemDraw 机制**：`CDAnalysisToolbarController`，常驻轻量级浮窗，随选择变化瞬时计算 Formula, MW, Exact Mass, m/z, Elemental Analysis，并支持 `CanPaste()` 将文本插入当前画布。
- **ChemDraw-RS 现状**：在底部面板或光谱插件中展示，尚未提供一键 Paste 分析结果富文本标注至画布的快捷交互。

### 3.2 几何度量窗口 (Info Window) 对比
- **ChemDraw 机制**：`CDInfoToolbarTrackingListener` 实时捕获鼠标轨迹，动态反馈选框中心、外接宽高、两原子间键长（精确到 0.001 Å）与键角（精确到 0.1°）。
- **ChemDraw-RS 现状**：后端已具备纯 Rust `geometry_metrics.rs`（支持包围盒、质心、回转半径、主轴夹角、平均键长），需将该数据无缝绑定至前端浮动小窗或状态栏。

### 3.3 元素周期表 (Periodic Table Window) 对比
- **ChemDraw 机制**：`PeriodicTableMac_MGH.nib`，经典 118 号元素标准周期律排列表，点击元素直接设为活动原子工具，右下角展示同位素、电负性、共价半径等物理常数。
- **ChemDraw-RS 现状**：已具备现代化的周期表组件，外观更契合现代 UI，需确保元素点击能即时生效到当前活动笔刷。

---

## 4. 关键架构差异与演进优势总结

1. **界面渲染与布局架构**：
   - **ChemDraw**：传统的 Cocoa / Win32 多文档界面 (MDI)，依赖 NIB 资源与 OS 窗口系统。
   - **ChemDraw-RS**：现代化 React + Dockview + Canvas2D/WebGL 渲染管线，支持分屏停靠、自由浮动面板及多主题自适应，具备更高的跨平台通用性。
2. **内核扩展架构**：
   - **ChemDraw**：C++ 静态链接与旧式 JS Web 扩展插件。
   - **ChemDraw-RS**：WebAssembly (Wasm) 组件沙箱微内核，插件动态注册菜单项与快捷键，崩溃隔离且内存安全。
