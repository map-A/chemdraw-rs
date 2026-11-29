# ChemDraw-RS 纯原生交互与绞杀者演进架构白皮书 (Architecture Blueprint)

> **核心指导思想**：  
> **“自研顶级原生 UI 交互，底层借力官方算法与知识库，打造端到端完整产品，随后以纯 Rust 逐个重写替换”**。

---

## 一、 顶层四层解耦架构 (Four-Tier Decoupled Architecture)

为了保证“未来重写算法时不改动任何 UI 交互代码”，整个系统必须在架构上实行严格的**防腐层隔离 (Anti-Corruption Layer)**：

```mermaid
flowchart TD
    subgraph UI_Layer["1. 自研原生展示与交互层 (Own Presentation & UI)"]
        GPUI_App["chemdraw-gpui (纯 Rust 原生桌面)"]
        Canvas_GPU["原生 120fps GPU 视口 (Metal / D3D / Vulkan)"]
        Docking_UI["CAD 级自由浮动停靠面板 / 工具栏 / 快捷盘"]
        Rich_Text["CoreText / DirectWrite 亚像素级化学排版"]
    end

    subgraph Domain_Layer["2. 权威领域状态机 (Rust-Authoritative Domain Model)"]
        TxManager["TransactionManager (事务级 Undo / Redo)"]
        MolGraph["Molecule 拓扑图 (原子 / 键 / 芳香 / 立体)"]
        ViewportState["CAD 空间几何变换 (Pan / Zoom / Grid / Snap)"]
    end

    subgraph Bridge_Layer["3. 解耦隔离网关与引擎契约 (Engine Bridge & Seam)"]
        BridgeTrait["trait ChemicalEngineBridge (标准化纯 Rust 契约)"]
        EngineRouter["EngineRouter (运行时动态路由探针)"]
    end

    subgraph Provider_Layer["4. 双轨提供者 (Engine Providers)"]
        subgraph ChemDraw_Native["阶段 A: ChemDraw 原生借力提供者"]
            ChemDraw_Bridge["ChemDrawNativeBridge"]
            CD_CoreChem["CoreChemistry.framework (SDG Clean-Up, CIP 立体)"]
            CD_RDKit["libRDKitcoordgen.dylib (2D 力导向排版)"]
            CD_Base["ChemDrawBase.framework (几何规约)"]
        end

        subgraph Pure_Rust["阶段 B: 纯 Rust 自研演进提供者 (目标态)"]
            Rust_SDG["chemdraw-structure::sdg (依据 rea_chemdraw 规范)"]
            Rust_Stereo["chemdraw-structure::perception (CIP / 拓扑)"]
            Rust_CoordGen["chemdraw-structure::coordgen (环模板力导向)"]
        end

        subgraph Storage_Layer["官方知识库与素材持久化 (chemdraw-storage)"]
            SQLite_DB["SQLite 资产数据库"]
            Assets_Nicknames["521 个官方 Nicknames (CDXML)"]
            Assets_Templates["30 个官方 Templates (CDXML/CTP)"]
            Assets_Stationery["23 套期刊样式 (ACS 1996, Nature...)"]
            Assets_NMR["19 个 ChemNMR 谱图位移经验表"]
        end
    end

    UI_Layer <-->|"零序列化内存引用 (Arc / Entity)"| Domain_Layer
    Domain_Layer <-->|"发起算法计算请求"| Bridge_Layer
    Bridge_Layer -->|"自适应路由"| Provider_Layer
    UI_Layer -->|"加载模板 / 缩写 / 样式"| Storage_Layer
```

---

## 二、 关键设计原则与隔离契约

### 2.1 契约防腐隔离 (The Anti-Corruption Seam)
UI 层和 `Domain` 状态机**绝对禁止直接调用 ChemDraw 动态库的任何具体类型**。所有化学算法交互统一通过 `trait ChemicalEngineBridge` 抽象：

```rust
pub trait ChemicalEngineBridge: Send + Sync {
    /// 2D 坐标生成与排版优化 (Clean-Up 2D)
    fn cleanup_2d(&self, mol: &mut Molecule, options: &CleanUpOptions) -> Result<(), BridgeError>;

    /// 立体化学感知 (CIP R/S, E/Z 构型判定)
    fn perceive_stereochemistry(&self, mol: &mut Molecule) -> Result<StereoPerceptionResult, BridgeError>;

    /// 芳香性感知与 Kekule 转化
    fn perceive_aromaticity(&self, mol: &mut Molecule) -> Result<(), BridgeError>;

    /// 结构转 SMILES / InChI
    fn molecule_to_smiles(&self, mol: &Molecule) -> Result<String, BridgeError>;

    /// 结构转 CDXML / 从 CDXML 解析
    fn parse_cdxml(&self, cdxml: &str) -> Result<Molecule, BridgeError>;
}
```

### 2.2 绞杀者无缝拔管机制 (Zero-Cost Strangler Swapping)
* **前期（当前阶段）**：`EngineRouter` 自动将请求分发给 `ChemDrawNativeBridge`，通过极轻量的 C Shim 调用 ChemDraw 宿主中的 `SDG_CleanUp`、`Coordgen` 和 `CoreChemistry`。产品功能从第一天起就具备 **100% ChemDraw 官方排版精度**。
* **后期（算法替换阶段）**：当我们在 `chemdraw-structure` 中对照 `rea_chemdraw/` 规范完成某一纯 Rust 模块（例如自研的环系识别算法），只需在 Router 中将该算法分支切换为 `PureRustEngine`。
* **最终态**：当所有算法均在纯 Rust 中实现并通过 Golden 测试后，直接拔掉 `ChemDrawNativeBridge`，系统成为跨平台（macOS/Win/Linux/Wasm）完全独立的商业级 CAD！

---

## 三、 自研 UI 交互层方案选型：为何 GPUI 是最佳形态？

| 核心维度 | 现有 Webview / Tauri | 工业级 Qt 6 (QML) | **自研 Rust GPU (GPUI)** ⭐ |
| :--- | :--- | :--- | :--- |
| **语言与生态** | TS/React + Rust (跨边界) | C++ / QML + Rust 胶水 | **100% 纯 Rust (全栈同构)** |
| **画布渲染性能** | Webview Canvas 间接渲染 (60fps) | Metal / Vulkan 纹理集成 | **Metal / Direct3D 原生 120fps GPU 锁帧** |
| **内存与冷启动** | 启动 ~500ms，常驻内存 250MB+ | 启动 ~300ms，常驻内存 80MB | **启动 < 100ms，常驻内存 30~50MB** |
| **与状态机通信** | JSON IPC 序列化（拖拽原子有开销） | C++ FFI 对象传递 | **同进程内存零拷贝引用（绝对顺滑）** |
| **视觉质感** | 依赖 CSS/Web 引擎（文本易发虚） | QML 自定义着色器 | **CoreText/DirectWrite 亚像素级超清质感** |
| **系统级剪贴板** | 受限浏览器剪贴板沙箱 | 原生剪贴板 | **直接原生控制 macOS/Windows 私有剪贴板** |

---

## 四、 整体演进路线图 (The 5-Phase Master Plan)

```mermaid
flowchart LR
    P1["阶段 1: 算法桥接与 C Shim 打通"] --> P2["阶段 2: 原生 UI 骨架 (GPUI 原型)"]
    P2 --> P3["阶段 3: 官方资产全面集成"]
    P3 --> P4["阶段 4: 端到端产品功能闭环"]
    P4 --> P5["阶段 5: 逐模块纯 Rust 替换拔管"]
```

### 阶段 1：打通 `chemdraw-bridge` 动态链接库与 C Shim（当下攻坚点）
1. 编写微型 C++ 胶水库 `chemdraw_c_shim`，包裹 ChemDraw 的 `SDG_CleanUp`、`Avoid` 碰撞规避与 `CoordGen` 接口，导出纯 C 符号。
2. 在 Rust 端构建 `crates/chemdraw-bridge`，实现动态加载与 `ChemicalEngineBridge` Trait。
3. 单元测试验收：给定一个无坐标或杂乱的化学分子，调用 bridge 后自动输出 ChemDraw 官方标准的完美 2D 坐标。

### 阶段 2：建立自研原生 UI 骨架 (`chemdraw-gpui`)
1. 初始化 `crates/chemdraw-gpui`，启动原生 Metal/D3D 窗口。
2. 搭建极简 CAD 视口（平移、缩放、网格辅助线）。
3. 接入 `BondDrawer` 几何矢量渲染：在 GPU 原生画布上画出化学键、双键、立体楔形键和清晰原子文字。
4. 验证原子拖拽与键长吸附手势的 120fps 极速响应。

### 阶段 3：官方数据资产与知识库接入
1. 将已收拢的 521 个 Nicknames、30 个 Templates、23 套期刊样式在 `chemdraw-storage` 中提供高并发纯 Rust 读取接口。
2. 在 UI 中建立侧边栏模板抽屉（Templates Palette）和基团缩写自动提示（Autocomplete & Expansion）。

### 阶段 4：端到端化学 CAD 完整产品闭环
1. 实现完整的化学工具箱交互：单键/双键/三键、立体键、环工具（苯环、环己烷、五元环）、电荷/自由基标记。
2. 接入“一键 Clean Up 2D”（快捷键 `Cmd+K` / `Ctrl+K`），直接驱动 Bridge 优化全图排版。
3. 接入 CDXML / Molfile 导入导出与高保真矢量 PDF / PNG 导出。

### 阶段 5：纯 Rust 算法逐模块替换（绞杀者收官）
1. 建立以 1,000+ CDXML 为基准的 Golden 自动化测试矩阵。
2. 依据 `rea_chemdraw/` 逆向规范，在 `chemdraw-structure` 中逐一用纯 Rust 实现：
   - 环系拓扑查找与芳香性判定
   - CIP 立体化学构型分析
   - 力导向与环模板 2D 坐标生成引擎
3. 当纯 Rust 引擎在测试集中与官方输出达到 99.9% 几何吻合度后，彻底移除 ChemDraw 动态库桥接，达成 100% 自主可控、全平台可分发的纯 Rust 商业级 CAD。
