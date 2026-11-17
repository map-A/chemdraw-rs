# ChemDraw-RS 多模态工作面蓝图与防重构扩展接缝规范 (Blueprint & Extension Seams)

> **版本**：v1.0.0 (草案 / 未提交)  
> **状态**：架构预留中 (In-Preparation)  
> **指导思想**：**场景蓝图统揽全局，扩展接缝先行埋设；当前死磕商业基座，杜绝未来推翻重构。**

---

## 一、战略背景与问题意识 (Context & Motivation)

### 1.1 为什么单纯复刻 ChemDraw 不是终点？
ChemDraw 问世近 40 年，已经彻底解决了“如何在电脑上绘制二维化学拓扑结构式”的问题。但今天化学家的真实科研工作流中，依然存在严重的断层与痛苦：
- **图文断层**：画图 5 分钟，截图贴到 Word/PPT 调整格式、编号、缩放半小时；一旦分子结构发生微调，整篇报告所有图片重新截、重新编序号。
- **维度断层**：分子是三维立体的、动态运动的，而 ChemDraw 永远只是一张扁平纸；Chem3D 体验割裂陈旧，无法在绘图主视口中就地感知空间位阻与静电势。
- **数据断层**：画出来的结构是孤立图元，无法与仪器打出的实际数据（NMR/MS/IR 谱图）建立原子级双向索引；反应式无法自动核算投料比与级联总产率。
- **尺度断层**：现代药物研发涵盖小分子、多肽、寡核苷酸及抗体偶联物 (ADC)，传统二维绘图板在面对宏观反应流程网络和微观序列结构时力不从心。

### 1.2 核心愿景：从“静态绘图纸”到“化学实体工作面 (Chemical Operating Surface)”
软件的核心是主工作区（Layout 区域，当前由 Wgpu 驱动渲染）。我们的目标不仅是将 2D 绘图性能和保真度做到商业级，更要让 Layout 具备**被外部独立插件 (`standalone_plugins`) 驱动与重塑形态的能力**。

---

## 二、多模态工作面蓝图矩阵 (The 4 Workspace Archetypes)

通过对 15 个科研高价值场景的提炼，我们归纳出未来主 Layout 区域的四大工作面形态：

```mermaid
flowchart TD
    subgraph Core["底层事实来源：Authoritative Chemical Graph (原子/键/反应/事务总线)"]
    end

    Core --> Lens1["📄 1. 叙事与出版工作面 (Narrative & Publishing)"]
    Core --> Lens2["🕸️ 2. 拓扑与反应网络工作面 (Reaction Network & Graph)"]
    Core --> Lens3["🔬 3. 谱图联动分析工作面 (Spectra & Lab Analysis)"]
    Core --> Lens4["⚡ 4. 动态机理与物理空间工作面 (Dynamics & 3D Spatial)"]

    Lens1 -.-> P1["Markdown 活文档 / ACS 顶刊整页图组自动对齐排版"]
    Lens2 -.-> P2["全合成路线树 / 逆合成多分支探索 / 原料供应链图"]
    Lens3 -.-> P3["NMR/MS 谱峰与分子原子双向映射 / 筛选数据看板"]
    Lens4 -.-> P4["弯箭头电子转移中间体推演 / 2D-3D 就地构象沙盒"]
```

### 2.1 四大工作面细分技术需求矩阵

| 工作面形态 | 代表场景 (插件模式) | 核心数据模型诉求 | Wgpu 渲染管线诉求 | 交互与工具手势诉求 |
| :--- | :--- | :--- | :--- | :--- |
| **1. 叙事与出版** | Markdown 实验本、ACS 论文整页图组排版、白板 OCR 恢复 | 文档流、段落块、表格、嵌入式活分子引用 (`BlockId`) | GPU 文本字形栅格 (SDF/Atlas)、版面多列遮罩、行内分子内嵌视口 | 光标定位、富文本输入/选择、行内化学块点击原位激活绘图 |
| **2. 反应网络** | 全合成路线拓扑、AI 逆合成推导分支树、反应条件矩阵 | 节点流图 (`ReactionGraph`)、分支条件、产率级联累乘表 | 贝塞尔流线 (Instanced Bézier)、自适应 LOD、节点容器视口 | 画布平移/缩放、节点拖拽连线、分支展开/折叠、产率调节 |
| **3. 谱图分析** | 1D/2D NMR、LC-MS、红外特征峰对照 | JCAMP-DX 原始波形、峰列表、原子-峰双向映射表 (`PeakAssignment`) | 连续波形折线 (Waveform Strip)、2D 等高线热图 (Heatmap Texture) | 谱峰区间框选缩放、峰基线校正、原子悬停联动高亮 |
| **4. 动态机理与 3D** | 弯箭头电子转移推演、2D/3D 构象空间、分子对接 | 3D 原子空间坐标 (`[f32; 3]`)、动力学力场参数、反应时序帧 | 深度缓冲 (Depth Stencil)、球棍 PBR 着色、分子表面 Mesh | 3D 轨迹球轨道旋转 (Orbit)、二面角旋转、时间轴播放单步步进 |

---

## 三、发展规划与推进节奏：稳健基座优先 (Staged Roadmap)

```mermaid
flowchart LR
    subgraph Phase1["第一阶段：商业级 2D 基座 (当前绝对主线)"]
        direction TB
        P1A["2D 工具链 100% 闭环"] --> P1B["黄金样本集 (1000+ CDXML) 99.5%+ 无损 Roundtrip"]
        P1B --> P1C["工业级排版与顶刊样式对齐"]
        P1C --> P1D["完成 5 大防重构扩展接缝埋设"]
    end

    subgraph Phase2["第二阶段：多模态工作面超越 (四大梯队)"]
        direction TB
        T1["梯队 1：活文档与整页出版 (Markdown 插件)"] --> T2["梯队 2：反应网络与逆合成发现"]
        T2 --> T3["梯队 3：谱图联动与实验分析看板"]
        T3 --> T4["梯队 4：动态机理沙盒与 3D 物理空间"]
    end

    Phase1 ==>|"黄金测试验收通过"| Phase2
```

1. **第一阶段：商业级 2D 基座（当前开发重心）**
   - **底线要求**：在 2D 绘图工具、键型、聚合物括号、Clean Up 规整、顶刊样式、CDXML/Office 互通上，达到商业替代标准。
   - **验收铁门槛**：基于 1000+ 工业级复杂天然产物与反应式样本的 Golden Test Suite，达成 **99.5%+ 拓扑与坐标零畸变**。
2. **第二阶段：多模态工作面超越（四梯队推进）**
   - 梯队 1：活文档与整页出版（解决最日常高频的报告与论文痛点）。
   - 梯队 2：反应网络与逆合成（解决有机全合成多步路线规划痛点）。
   - 梯队 3：谱图联动与分析看板（打通仪器真实测试数据）。
   - 梯队 4：动态机理与 3D 空间（升维至物理模拟与立体空间）。

---

## 四、核心防重构设计：5 大架构扩展接缝 (The 5 Extension Seams)

为确保当前代码库在进入第二阶段时无需大规模推翻核心，我们在现有代码中定义并预留以下 **5 个零开销扩展接缝**：

```mermaid
flowchart TD
    subgraph Seam1["接缝 1：多模态数据块 (chemdraw-core)"]
        DH["DocumentHistory"] --> Mol["molecule: Molecule (核心基座)"]
        DH --> Blocks["blocks: HashMap<String, serde_json::Value> (插件多模态挂载点)"]
    end

    subgraph Seam2["接缝 2：通用事务扩展 (history.rs)"]
        Top["TransactionOp"] --> ChemOps["原有 2D CAD 原子操作..."]
        Top --> ExtOp["SetExtensionBlock { plugin_id, block_id, prev, next }"]
    end

    subgraph Seam3["接缝 3：可插拔渲染 Pass (chem-render)"]
        CR["ChemRenderer"] --> PrePasses["custom_pre_passes: Vec<Box<dyn RenderPassPlugin>>"]
        CR --> Core2DPass["Core 2D CAD Pass (Grid + Bonds + Atoms)"]
        CR --> PostPasses["custom_post_passes: Vec<Box<dyn RenderPassPlugin>>"]
    end

    subgraph Seam4["接缝 4：自定义工具荷载 (tools.rs)"]
        CTP["ChemToolPayload"] --> StdTools["Chain / Ring / Stamp..."]
        CTP --> CustomTool["Custom { tool_id: String, payload: serde_json::Value }"]
    end

    subgraph Seam5["接缝 5：工作面路由与透镜 (documentStore.ts)"]
        DI["DocumentItem"] --> SM["surfaceMode: '2d_cad' | 'markdown' | 'reaction_network' | ..."]
    end
```

### 4.1 接缝 1 (数据层)：`DocumentHistory` 挂载通用 Block 存储
- **位置**：`crates/chemdraw-core/src/history.rs`
- **设计**：
  ```rust
  pub struct DocumentHistory {
      pub molecule: Molecule,
      /// 多模态扩展数据块存储槽位 (Markdown文本、谱图、反应网络等)
      #[serde(default)]
      pub blocks: HashMap<String, serde_json::Value>,
      undo_stack: Vec<TransactionOp>,
      redo_stack: Vec<TransactionOp>,
      // ...
  }
  ```
- **价值**：主文档结构不再死绑定单一分子，插件可随时存储自己的领域模型，第一阶段 2D 绘图不受任何影响。

### 4.2 接缝 2 (事务层)：`TransactionOp::SetExtensionBlock`
- **位置**：`crates/chemdraw-core/src/history.rs`
- **设计**：
  ```rust
  pub enum TransactionOp {
      // 原有 2D CAD 操作 ...
      AddAtom(Atom),
      AddBond(Bond),
      // 通用插件多模态数据事务操作
      SetExtensionBlock {
          plugin_id: String,
          block_id: String,
          prev: Option<serde_json::Value>,
          next: Option<serde_json::Value>,
      },
  }
  ```
- **价值**：未来任何插件的数据修改，直接利用 Rust 后端权威事务历史栈进行 Undo/Redo，彻底杜绝前端违规自建撤销栈。

### 4.3 接缝 3 (渲染层)：`RenderPassPlugin` 特征与插槽
- **位置**：`crates/chem-render/src/pipeline.rs` 与 `types.rs`
- **设计**：
  ```rust
  pub trait RenderPassPlugin: Send + Sync {
      fn name(&self) -> &str;
      fn render(
          &self,
          device: &wgpu::Device,
          queue: &wgpu::Queue,
          view: &wgpu::TextureView,
          uniforms: &GpuUniforms,
      );
  }
  ```
- `ChemRenderer` 预留挂载槽：
  ```rust
  pub struct ChemRenderer {
      // 核心 2D 管线 ...
      pub grid_pipeline: wgpu::RenderPipeline,
      pub bond_pipeline: wgpu::RenderPipeline,
      pub atom_pipeline: wgpu::RenderPipeline,
      // 预留前置/后置渲染 Pass 挂载点
      pub custom_pre_passes: Vec<Box<dyn RenderPassPlugin>>,
      pub custom_post_passes: Vec<Box<dyn RenderPassPlugin>>,
  }
  ```
- **价值**：接入 GPU 文本排版或谱图曲线渲染时，仅需注册对应 Pass，无需重写或破坏现有的 `render_to_view` 帧循环。

### 4.4 接缝 4 (工具层)：`ChemToolPayload::Custom`
- **位置**：`crates/chemdraw-core/src/tools.rs`
- **设计**：
  ```rust
  #[derive(Debug, Clone, PartialEq, Serialize, Deserialize)]
  #[serde(tag = "action", content = "payload")]
  pub enum ChemToolPayload {
      // 原有化学绘图工具 ...
      Chain { ... },
      Ring { ... },
      // 预留通用插件工具扩展
      Custom {
          tool_id: String,
          payload: serde_json::Value,
      },
  }
  ```
- **价值**：谱图框选、文本光标等非分子图元工具可通过全局 CAD 状态机统一分发，无需频繁改动底层枚举定义。

### 4.5 接缝 5 (前端视口层)：`DocumentItem` 增加 `surfaceMode` 路由
- **位置**：`frontend/src/store/documentStore.ts`
- **设计**：
  ```typescript
  export interface DocumentItem {
    id: string;
    name: string;
    molecule: Molecule;
    // 预留工作面透镜模式
    surfaceMode?: '2d_cad' | 'markdown' | 'reaction_network' | 'spectra' | 'dynamics_3d';
    pluginData?: Record<string, unknown>;
    // ...
  }
  ```
- **价值**：前端布局解除了与单张画布的死绑定，随时支持分屏与多工作面切换。

---

## 五、开发纪律与防腐策略 (Governance & Boundary Protection)

在第一阶段的持续开发中，严守以下防腐原则：
1. **零成本抽象**：上述 5 个接缝仅作为类型声明与接口插槽存在，**严禁在第一阶段借机过度开发具体插件业务逻辑**。
2. **测试零破坏**：接缝引入后，现有全部单元测试、集成测试与 Golden CDXML 必须保持 100% PASS。
3. **主航道专注**：所有日常工程任务严格围绕 2D ChemDraw 核心工具链的完备性与工业级排版推进。
