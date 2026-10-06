# ChemDraw-RS 研发任务有向图 (DAG) 与进度跟踪

本文档用于追踪 `ChemDraw-RS` 的研发推进。严格按照**有向无环图 (DAG) 前置依赖规则**逐步实施。每完成一个步骤，立即在此更新状态与验证记录，杜绝重复开发与无序推进。

---

## 一、任务依赖有向图 (Task Dependency DAG)

```mermaid
flowchart TD
    %% Milestone 1: 核心基础与图模型 (已完成)
    M1_1["[x] 1.1 分子图数据结构 (Atom/Bond/Element)"] --> M1_2["[x] 1.2 画布交互与键角吸附 (30°/120°)"]
    M1_1 --> M1_3["[x] 1.3 化学常数、分子式(Hill)与分子量计算"]
    M1_2 --> M1_4["[x] 1.4 状态快照撤销/重做 (Undo/Redo)"]
    M1_2 --> M1_5["[x] 1.5 异常价态检测与德州碳红圈警示"]

    %% Milestone 2: 几何操作与格式互通 (当前阶段)
    M1_2 --> M2_1["[x] 2.1 框选/多选系统 (Box Selection)"]
    M2_1 --> M2_2["[x] 2.2 多原子几何变换 (围绕质心旋转 / 水平垂直镜像)"]
    M1_1 --> M2_3["[x] 2.3 SMILES 序列化器与解析器 (SMILES Codec)"]
    M2_3 --> M2_4["[ ] 2.4 MDL Molfile (V2000) 格式互导"]

    %% Milestone 3: 矢量渲染与出版级输出
    M1_2 --> M3_1["[ ] 3.1 渲染抽象 Trait (Renderer Trait)"]
    M3_1 --> M3_2["[ ] 3.2 高保真 SVG 矢量图导出 (Export SVG)"]
    M1_2 --> M3_3["[x] 3.3 ACS 1996 等期刊标准样式模版与双层字体系统"]
    M0_1["[x] 0.2 纯矢量化工具箱图标 (Vector SVG Icons)"] --> M1_2

    %% Milestone 4: 图论与化学智能
    M1_1 --> M4_1["[ ] 4.1 最小基环集算法 (SSSR Ring Perception)"]
    M4_1 --> M4_2["[ ] 4.2 Hückel 芳香性检测与共轭体系识别"]
    M4_1 --> M4_3["[ ] 4.3 2D 力导向结构美化 (Clean Up Structure)"]
    M2_3 --> M4_3

    %% Milestone 5: 反应机理与高阶图表
    M3_1 --> M5_1["[ ] 5.1 反应箭头与条件排版 (Reaction Arrows)"]
    M5_1 --> M5_2["[ ] 5.2 电子转移弯曲箭头 (Curly Arrows)"]
```

---

## 二、功能推进状态明细表

| 任务 ID | 前置依赖 ID | 模块定位 | 任务简述 | 当前状态 | 单元测试/验证记录 |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **T-0.1** | 无 | `chemdraw-gui` | **全菜单栏 (11大Tab)、ChemDraw经典双列工具栏、i18n中英文切换、Chem3D三维球棍视角** | **已完成** | 字体加载、中英文动态切换、Chem3D球棍光泽着色与交互旋转实装 |
| **T-0.2** | 无 | `chemdraw-gui` | **独立 SVG 矢量图标资产体系 (Modular SVG Assets)** | **已完成** | 彻底摒弃代码内硬编码绘制，全套 29 个 ChemDraw 工具图标全部解耦为独立的 `assets/icons/*.svg` 文件，支持 Illustrator/Figma/VSCode 直接修改与动态颜色着色 (Tinting) |
| **T-0.3** | 无 | `chemdraw-gui` | **无限画布平移缩放相机 (Pan & Zoom)、居中对齐最佳视图 (Fit to View) 与 VS Code 级可停靠/浮动窗口布局** | **已完成** | 支持中键/空格+左键拖拽平移、滚轮平滑缩放、快捷键 `Ctrl+0`/`F` 一键居中、画布右下角 HUD 控制器、工具箱/属性检查器双态自由停靠与浮动拖拽 |
| **T-1.1** | 无 | `chemdraw-core` | 分子拓扑图基础模型 (Atom, Bond, Element, Molecule) | **已完成** | 核心数据结构与 CPK 字典已就绪 |
| **T-1.2** | T-1.1 | `chemdraw-gui` | 2D 交互画布、骨架碳规则、30°/120° 磁吸、环模板盖章 | **已完成** | 支持单/双/三/楔/虚线键及苯环环己烷 |
| **T-1.3** | T-1.1 | `chemdraw-core` | Hill 分子式自动归纳、精确分子量累加 | **已完成** | 单元测试通过 (`test_benzene`, `test_ethanol`) |
| **T-1.4** | T-1.2 | `chemdraw-gui` | 命令历史栈、无限步 Undo / Redo、快捷键响应 | **已完成** | `Ctrl+Z` / `Ctrl+Y` 全功能测试通过 |
| **T-1.5** | T-1.1, T-1.2 | `chemdraw-core` | 标称价态校验引擎与超价德州碳高亮警示 | **已完成** | 德州碳红圈光晕警示实装 |
| **T-2.1** | T-1.2 | `chemdraw-gui` | **画布框选 (Box/Marquee Select) 与多选原子/键高亮** | **已完成** | 支持拖拽框选、Shift/Ctrl加选减选与蓝色高亮 |
| **T-2.2** | T-2.1 | `chemdraw-gui` | **选区整体平移、围绕分子中心旋转、水平/垂直镜像** | **已完成** | 单元测试通过 (`test_geometry_transforms`)，界面按钮与快捷键联动 |
| **T-2.3** | T-1.1 | `chemdraw-io` | **SMILES 编解码器（双向：结构生成与代码导出）** | **已完成** | 单元测试通过 (`roundtrip_ethanol`, `roundtrip_acetone`, `benzene`)，界面实时复制与弹窗导入联动 |
| **T-2.4** | T-1.1 | `chemdraw-io` | **MDL Molfile (V2000) 导入与导出** | 待推进 | 依赖 T-1.1 |
| **T-3.1** | T-1.2 | `chemdraw-render`| **抽象 Renderer Trait 解耦 GUI 与外部绘图** | 待推进 | 依赖 T-1.2 |
| **T-3.2** | T-3.1 | `chemdraw-render`| **无损矢量 SVG 文件导出引擎** | 待推进 | 依赖 T-3.1 |
| **T-3.3** | T-1.2 | `chemdraw-style` | **学术期刊排版标准预设 (ACS 1996 / RSC / Wiley) 与双层字体排版系统** | **已完成** | 支持 ACS 1996、RSC、Wiley、Nature 一键预设，解耦软件 UI 字号与化学式科学排版参数 |
| **T-4.1** | T-1.1 | `chemdraw-algo` | **SSSR 最小基环集图遍历算法** | 待推进 | 依赖 T-1.1 |
| **T-4.3** | T-4.1, T-2.3 | `chemdraw-algo` | **2D 坐标力导向结构美化 (Clean Up Structure)** | 待推进 | 依赖 T-4.1 |

---

## 三、更新规则与规范
1. 每次仅实施一个明确步骤，遵循 DAG 拓扑顺序；
2. 每完成一步，必须通过编译检查 (`cargo check`) 并通过自动化测试 (`cargo test`)；
3. 更新本文档中的对应状态为 `[x] 已完成`，并记录验证指标，随后再向下一节点推进一步。
