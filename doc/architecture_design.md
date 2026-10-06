# ChemDraw-RS 整体架构设计方案 (Architecture Design)

## 一、设计哲学与架构目标

`ChemDraw-RS` 的设计基于现代 Rust 语言工程实践，旨在解决传统科学绘图软件代码臃肿、跨端困难及性能低下的痛点。系统追求以下核心目标：

1. **核心逻辑解耦 (Core Independence)**：化学信息学模型、图拓扑算法完全不依赖特定 GUI 库或操作系统 API，可作为纯净无依赖的 Library 复用。
2. **多端统一 (Cross-Platform & WASM Ready)**：同一套核心与渲染逻辑能够原生运行于 macOS / Windows / Linux 桌面端，并能一键编译至 WebAssembly 嵌入现代浏览器。
3. **确定性状态管理 (Deterministic State Management)**：基于命令模式与图快照，实现安全可逆的无限步撤销/重做与历史回放。
4. **渲染抽象隔离 (Pluggable Rendering Pipeline)**：界面实时渲染与出版级静态导出（SVG / PDF）共享相同的高层矢量图元描述。

---

## 二、系统架构总览

系统采用分层松耦合架构，数据流向自底向上单向依赖：

```mermaid
flowchart TD
    subgraph Layer5 ["表现层 / 交互应用 (chemdraw-gui)"]
        Canvas["画布交互系统 (Canvas & Snapping)"]
        ToolManager["工具栏状态机 (Tools & Element Palette)"]
        HistoryManager["撤销重做栈 (Command History)"]
        Panels["属性面板与统计栏 (Property Inspector)"]
    end

    subgraph Layer4 ["渲染抽象层 (chemdraw-render)"]
        RenderTrait["Renderer Trait (统一绘制抽象)"]
        EguiBackend["eframe / egui 实时画布驱动"]
        SvgBackend["SVG 矢量文件生成器"]
        PdfBackend["PDF 矢量打印输出器"]
    end

    subgraph Layer3 ["化学算法层 (chemdraw-algo)"]
        LayoutEngine["2D 力导向坐标优化 / 结构美化 (Clean Up)"]
        AromaticityEngine["最小基环 (SSSR) 与芳香性检测"]
        ValenceEngine["价态守恒与超价报警引擎"]
        CIPEngine["Cahn-Ingold-Prelog (CIP) 手性构型推导"]
    end

    subgraph Layer2 ["格式互通层 (chemdraw-io)"]
        SmilesCodec["SMILES 语法编解码器"]
        MolfileCodec["MDL Molfile (V2000/V3000) 转换器"]
        CdxmlCodec["ChemDraw CDXML / CDX 解析器"]
        JsonCodec["原生 JSON 序列化器"]
    end

    subgraph Layer1 ["领域核心层 (chemdraw-core)"]
        MoleculeModel["Molecule 拓扑图数据结构"]
        AtomEntity["Atom 节点 (坐标/元素/电荷/同位素)"]
        BondRelation["Bond 边关系 (键级/立体取向)"]
        ElementDictionary["元素周期表静态元数据 (权重/价态/CPK配色)"]
    end

    Layer5 --> Layer4
    Layer5 --> Layer1
    Layer5 --> Layer2
    Layer3 --> Layer1
    Layer2 --> Layer1
    Layer4 --> Layer1
```

---

## 三、核心模块与子系统职责

### 1. `chemdraw-core` (领域核心层)
负责维护分子的纯数学图拓扑与基础化学属性：
- **`Molecule`**：作为图的容器，管理顶点集合 (`Vec<Atom>`) 与连接边集合 (`Vec<Bond>`)。提供增删节点、边检测、包围盒计算等基础图论操作。
- **`Atom`**：定义原子状态，包含唯一 ID、二维物理坐标 `[f32; 2]`、所属元素枚举、形式电荷、显式/隐式氢标识。
- **`Bond`**：定义化学键关系，包含源原子 ID、目标原子 ID、键型枚举（单键、双键、三键、实线楔形、虚线楔形、配位键、芳香键）。
- **`Element`**：包含全元素周期表常数，内建标称原子量、共价价态表、标准 CPK 渲染色彩规范。
- **化学特征计算**：内置基于 Hill 命名法则的标准分子式自动生成器及精确摩尔质量 (MW) 汇总器。

### 2. `chemdraw-render` (渲染抽象层)
为了让同一套分子结构能无损导出为不同媒介，定义高层渲染特征：
```rust
pub trait MoleculeRenderer {
    fn draw_line(&mut self, p1: [f32; 2], p2: [f32; 2], width: f32, color: Color);
    fn draw_polygon(&mut self, points: &[[f32; 2]], fill_color: Color);
    fn draw_text(&mut self, pos: [f32; 2], text: &str, font_size: f32, color: Color);
    fn draw_circle(&mut self, center: [f32; 2], radius: f32, fill: Option<Color>, stroke: Option<(f32, Color)>);
}
```
- **GUI 后端**：基于 `eframe::egui::Painter` 实现实时交互图元绘制。
- **矢量文件后端**：基于标准 XML 构建 SVG 字符串或集成 `printpdf`/`typst` 输出矢量 PDF。

### 3. `chemdraw-algo` (化学算法与图布局)
- **2D 坐标美化 (Structure Clean Up)**：
  - 基于弹簧质点力导向模型 (Spring-Electrical Model) 或模板拼接法。
  - 将无规手绘的键长归一化为基准距离（如 45px），键角吸附至最优对称角（如 $120^\circ$ sp2 / $109.5^\circ$ sp3 二维投影）。
- **环系拓扑分析 (SSSR - Smallest Set of Smallest Rings)**：
  - 采用 Paton 算法或广度优先搜索 (BFS) 构建环基。
  - 计算共轭环内的离域 $\pi$ 电子数，依据 $4n+2$ 规则判断芳香体系。
- **立体化学规则 (CIP System)**：
  - 依据原子序数向外逐层对比配体优先级，计算立体碳原子的 $R/S$ 空间排布及烯烃的 $E/Z$ 几何异构。

### 4. `chemdraw-io` (格式交换与互操作)
- **SMILES**：实现规范化前缀/括号图遍历序列化与反序列化生成拓扑。
- **MDL Molfile**：解析标准 Connection Table 块，处理 2D/3D 原子坐标与键连接矩阵。
- **CDXML / CDX**：支持 ChemDraw 原生 XML 树解析，精准映射 ChemDraw 专有的样式标签。

### 5. `chemdraw-gui` (交互表现层)
- **画布状态机 (Canvas State Machine)**：
  - 管理鼠标事件：点击、拖拽拉键、悬停探针 (Hit Testing)、框选。
  - **智能吸附导引 (Snapping System)**：将手绘键矢量投影并量化至 $30^\circ$ 整数倍，自动吸附到周围临近原子。
  - **骨架碳简化显示**：内部碳顶点不渲染文字，仅保留交点；杂原子和末端碳渲染元素符号与隐式氢（如 `-OH`）。
- **撤销重做 (History System)**：
  - 采用命令模式结合轻量级分子快照栈，提供低内存开销、高响应度的无限步 Undo / Redo。

---

## 四、项目工程结构对应关系

```text
chemdraw-rs/
├── Cargo.toml                  # 依赖配置清单 (eframe, serde, serde_json 等)
├── doc/                        # 项目核心设计与规范文档
│   ├── prd_feature_matrix.md   # 产品经理定位：功能全景矩阵
│   └── architecture_design.md  # 整体技术架构与模块划分规范
├── src/
│   ├── main.rs                 # 应用程序入口与原生视口生命周期管理
│   ├── chem/                   # 领域核心模型与化学计算 (chemdraw-core)
│   │   ├── mod.rs              # 模块导出定义
│   │   ├── element.rs          # 元素周期表、原子量与 CPK 配色字典
│   │   ├── atom.rs             # 原子数据模型
│   │   ├── bond.rs             # 化学键类型与拓扑关系
│   │   └── molecule.rs         # 分子拓扑图、分子式与分子量统计、超价校验
│   └── gui/                    # 交互层与应用框架 (chemdraw-gui)
│       ├── mod.rs              # 模块导出定义
│       ├── tools.rs            # 工具栏枚举定义 (选择、各类键、环、橡皮擦)
│       ├── history.rs          # 撤销/重做状态栈管理器
│       ├── canvas.rs           # 画布网格、键角吸附、骨架渲染与交互事件
│       └── app.rs              # 主界面布局、菜单栏、元素面板、属性检查器
```

---

## 五、未来扩展规范 (Extension Guidelines)

1. **新增一种化学键类型**：
   - 在 `chem/bond.rs` 中的 `BondType` 枚举增加新变体（例如 `Coordination` 配位键）。
   - 在 `gui/canvas.rs` 的 `draw_bond` 函数中补齐几何矢量绘制分支。
2. **新增一种工业格式导出器**：
   - 在 `chem/` 下建立格式转换器模块，实现 `From<&Molecule>` 或 `To<Molecule>` 的解析转换逻辑。
   - 在 `gui/app.rs` 菜单的 `File` 下挂载对应的导出触发按钮与文件对话框。
---

## 六、全平台 WGPU 底层渲染架构设计 (WGPU Rendering Pipeline)

### 1. 现状与技术底座
当前 `chemdraw-rs` 默认即采用 **`wgpu` (v30.0+) 作为底层图形硬件加速后端**。
在 `eframe` 的体系中：
- 在 **macOS** 上：`wgpu` 自动映射到 Apple 原生 **Metal API**，提供 120 FPS ProMotion 低功耗高刷支持；
- 在 **Windows** 上：`wgpu` 自动优先映射到 **DirectX 12**，兼顾 **Vulkan**；
- 在 **Linux** 上：`wgpu` 映射到 **Vulkan / Wayland / X11**；
- 在 **Web 浏览器** 上：`wgpu` 直接无缝编译为 WebAssembly，调用浏览器标准的 **WebGPU API**（并在旧设备上回退至 WebGL2）。

### 2. 全平台支持架构拓扑

```mermaid
flowchart TD
    App["ChemDraw Core & App State"] --> RenderAbstraction["Render Abstraction Layer"]
    
    subgraph WgpuBackend ["wgpu 图形驱动硬件抽象层 (wgpu-core / wgpu-hal)"]
        Metal["macOS / iOS (Apple Metal)"]
        DX12["Windows (DirectX 12)"]
        Vulkan["Linux / Android (Vulkan)"]
        WebGPU["Web 浏览器 (WebAssembly + WebGPU API)"]
    end

    RenderAbstraction --> WgpuBackend
```

### 3. WGPU 渲染管线的两条演化路线

针对未来的复杂化学可视化需求（例如万级原子聚合物超大规模渲染、3D 球棍模型、GPU 贝塞尔曲线反走样），架构提供两条平滑演进路径：

#### 方案 A：混合渲染架构 (Hybrid WGPU Pipeline - 强烈推荐)
- **GUI 交互控件**：按钮、菜单、参数输入框使用已有的 UI 树（底层由 `wgpu` 批处理绘制）。
- **中心化学画布**：通过 `eframe::egui_wgpu::Callback` 直接获取底层 `wgpu::Device`、`wgpu::Queue` 与 `wgpu::RenderPass`。
- **自定义 WGSL 着色器**：将原子坐标传入 GPU Storage Buffer，化学键线段与粗细由顶点着色器和片段着色器计算抗锯齿（SDF - Signed Distance Fields）实时光栅化。
- **优点**：既保留了专业复杂桌面应用完备的窗口/控件交互生态，又拥有对核心画布毫秒级原生 GPU 调度的极致性能。

#### 方案 B：纯粹独立 WGPU 引擎 (Pure WGPU + Winit Mode)
- 完全脱离任何即时模式 GUI 库，基于 `winit` 建立事件循环，基于 `wgpu` 自主管理 SwapChain、RenderPipeline 与 Buffer 资源。
- 矢量几何网格由 `lyon` (GPU 路径三角化) 或 `vello` (基于 WebGPU Compute Shader 的次世代矢量渲染器) 输出。
- **优点**：零冗余依赖，图元绘制管线绝对自主可控。

### 4. 跨平台与 WebAssembly (WebGPU) 编译指南

本项目无需修改核心逻辑，只需通过 Rust 目标平台交叉编译即可完成全平台发布：

```bash
# 1. 桌面原生运行 (自动调用本机 Metal/DirectX/Vulkan)
cargo run --release

# 2. 编译为 WebAssembly (通过浏览器 WebGPU 运行)
rustup target add wasm32-unknown-unknown
cargo install trunk
trunk serve --release
```

