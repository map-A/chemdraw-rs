# ChemDraw-RS 核心需求体系与产品路线图规范
> 基于 ChemDraw Professional 体系深度分析与现代科研/云端工业场景规划  
> 文档归档：`doc/chemdraw_professional_requirements_and_roadmap.md`

---

## 一、需求背景与愿景

ChemDraw 是全球化学信息学和科学绘图领域的黄金标准。根据对 **ChemDraw Professional 桌面版与 Signals ChemDraw 核心功能体系** 的深入调研，现代科研人员与工业级用户对下一代跨平台化学绘图工作站提出了更高的要求：
1. **Photoshop 级多文档选项卡（Multi-Tab Canvas Workstation）**：支持多画布并行编辑，支持跨标签拖拽、复制剪切与粘贴（`Ctrl+C / Ctrl+V`）；
2. **极速高保真几何交互引擎**：支持微秒级原子/键级连续推导、ACS 1996 矢量排版规范、十万级超大分子与纳米晶格无卡顿渲染；
3. **化学智能（Chemical Intelligence）**：包含 Clean Up Structure、Check Structure（价键/电荷检查）、Name ↔ Structure（名称与结构双向转换）、立体化学（R/S, E/Z）推导；
4. **仪器谱图与专业分析（Spectroscopy & Chemical Properties）**：内建 1H/13C NMR 谱图模拟、元素分析表、高精度单同位素质量、极性表面积等计算；
5. **完整工业级互通生态**：ChemDraw 原生 `.cdxml` / `.cdx`、MDL `.mol` / `.sdf`、SMILES/SMARTS、矢量 `.svg` 及下一代 `.xcdx` 科学工程包。

---

## 二、十三大核心业务模块拆解

```
                               ChemDraw-RS 体系架构
    ┌───────────────────────────────────┬───────────────────────────────────┐
    │          UI 交互与多工作区层        │          化学核心与智能计算层        │
    ├───────────────────────────────────┼───────────────────────────────────┤
    │ 1. Multi-Tab 画布选项卡与跨文档拖拽 │ 6. Clean Up 键长键角优化算法       │
    │ 2. Tools 绘图工具箱 (键/环/电荷/箭头)│ 7. 化学式校验与原子价态规则库      │
    │ 3. 仿 Photoshop 自由浮动/停靠窗口   │ 8. 双向 SMILES ↔ 拓扑解析引擎    │
    │ 4. 2D 平面绘制 ↔ 3D 真实构象孪生   │ 9. 1H / 13C NMR 核磁波谱模拟器   │
    │ 5. 出版级矢量排版 (ACS/RSC/Wiley)  │ 10. 全生态 I/O (CDXML/CDX/XCDX)   │
    └───────────────────────────────────┴───────────────────────────────────┘
```

### 1. 多画布文档管理（File & Tabs）
- **多选项卡栏（Tab Bar）**：支持类似 Photoshop/VSCode 的选项卡管理，每个标签显示文档名称、脏标记（`*`）、关闭按钮（`×`）、新建标签按钮（`+`）。
- **跨标签拖拽（Cross-Tab Drag & Drop）**：
  - 用户在 Tab 1 选中分子或图元，按住拖拽至 Tab 2 标签上方，自动激活 Tab 2 并将图元注入至鼠标释放坐标。
- **系统剪贴板互通（Clipboard & Copy-Paste）**：
  - `Ctrl+C` / `Cmd+C`：复制选中的分子子图（支持内部内存交换及标准 SMILES/Molfile 文本写入操作系统剪贴板）；
  - `Ctrl+X` / `Cmd+X`：剪切选区；
  - `Ctrl+V` / `Cmd+V`：在当前活动画布粘贴，鼠标悬停位置或中心位置自动偏移（+20, +20）防止图元完全重叠。

### 2. 交互绘图工具栏（Tools Subsystem）
- **选择类**：矩形框选（Marquee）、自由套索（Lasso）、移动抓手（Pan Hand）。
- **化学键类**：标准单键（Single）、双键（Double）、三键（Triple）、楔形实线键（Up Wedge）、楔形虚线键（Down Hash）、加粗单键（Bold）、波浪立体混合键（Wavy）、配位配体键（Dative）。
- **环与预设模板类**：环丙烷（3）、环丁烷（4）、环戊烷（5）、环己烷（6）、环庚烷（7）、环辛烷（8）、芳香苯环（Benzene）、环戊二烯（Cp）。
- **化学符号与电荷类**：正电荷（+）、负电荷（-）、孤对电子对（Lone Pair）、自由基单电子（Radical）。
- **箭头与反应机理工具**：标准单向反应箭头、共振双向箭头、平衡可逆箭头、弯曲单电子/双电子机理转移箭头。
- **括号与聚合物标记**：方括号、圆括号、高分子重复单元标注（Polymer Brackets）。

### 3. 编辑与操作流（Edit & Operations）
- 历史栈（Undo / Redo，支持 50 步以上撤销重做）。
- 批量顺时针/逆时针 90° 旋转、指定角度旋转。
- 水平镜像翻转（Flip Horizontal）、垂直镜像翻转（Flip Vertical）。
- 图元对齐与均分（Align Left/Center/Right, Distribute Horizontally/Vertically）。

### 4. 结构专业分析与化学智能（Structure & Intelligence）
- **Clean Up Structure**：基于能量优化与几何约束的键长标准化（标准键长如 50px）、键角 120°/109.5° 几何重整、侧链交替排布优化。
- **Check Structure（结构语法检查）**：检测德州碳（超价碳）、氮氧电荷不守恒、不合理化合价警告。
- **SMILES ↔ Structure**：支持任意 SMILES 字符串快速生成拓扑图，并支持拓扑图导出规范 SMILES。
- **化学性质计算面板（Show Analysis & Properties）**：
  - 分子式（Hill 系统）、平均分子量（MW）、精确单同位素质量（Exact Mass）；
  - 元素组成比例（Elemental Analysis C, H, O, N %）；
  - 预估 LogP、极性表面积（tPSA）。

### 5. 仪器分析与谱图模拟（Spectroscopy & ChemNMR）
- 1H-NMR 核磁共振氢谱模拟：化学位移（ppm）、裂分峰形（s, d, t, q, m）、积分面积显示。
- 13C-NMR 核磁共振碳谱模拟：全解耦碳化学位移分布。
- JCAMP-DX 谱图导出，并内嵌至 `.xcdx` 工程包中。

### 6. 文档排版与期刊标准（Document & Journal Standards）
- 内置四大国际顶级期刊学术规范预设：
  - **ACS 1996**（JACS, Org. Lett.）
  - **RSC**（Chem. Commun.）
  - **Wiley**（Angewandte Chemie）
  - **Nature Chemistry**
- 严格控制原子标签字号、化学键线宽、双键间距、原子周围留白边距（Margin Cutout）。

---

## 三、工程实施路线图（Phased Implementation Plan）

| 阶段 | 核心任务 | 交付标志与验证 |
| :--- | :--- | :--- |
| **阶段 1（当前）** | **多选项卡画布架构 + 跨标签拖拽 + Ctrl+C/V 剪贴板** | 多 Tab 自由新建与切换；Tab 间图元无缝拖拽；快捷键复制粘贴；单元测试与集成测试通过。 |
| **阶段 2** | **Edit 增强与反应机理工具链（箭头/电荷/括号交互）** | 工具栏无缝扩充弯箭头与电荷交互；支持反应物-箭头-产物路线语义关联。 |
| **阶段 3** | **Structure 菜单深度进阶（Clean Up 键角优化、名称转换）** | 升级 Clean Up 为力导向与角度吸附双引擎；丰富常见药物分子官能团库。 |
| **阶段 4** | **分析与性质面板升级（Analysis & Chemical Properties Window）** | 独立浮动性质分析窗口，实时响应结构变化并计算元素百分比与精准同位素质量。 |
| **阶段 5** | **多模态与出版导出完善** | 高清矢量 SVG、ChemDraw 原生格式、XCDX 完整全要素双向互通。 |
