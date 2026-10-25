# ChemDraw-RS 整体架构设计方案 (System Architecture Design)

## 一、 系统架构总览与设计哲学

`ChemDraw-RS` 是面向现代化桌面与云端的高性能化学专业绘图与分子计算系统。架构遵循 **“微内核驱动 (Microkernel-Driven)、垂直自包含插件切片 (Feature-First Plugins)、多层解耦 (Decoupled Crates)”** 的原则，彻底消除传统科学软件深层耦合、跨端困难与难以维护的问题。

### 现代化工程分层拓扑图

```text
┌────────────────────────────────────────────────────────────────────────┐
│ 1. 前端宿主与工作区外壳 (frontend/src/)                                 │
│    • 纯净布局外壳: ActivityBar, DockingHost, ToolbarHost, StatusBar   │
│    • 零业务侵入自动装配: featureRegistry (Glob 动态发现 @plugins/*/ui)  │
│    • 统一消息与分发: wasmDispatcher                                    │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ IPC / Extism PDK
┌───────────────────────────────────▼────────────────────────────────────┐
│ 2. 垂直自包含特性插件层 (plugins/<feature>/)                            │
│    • 包含算法 backend (Rust) + 前端交互 (React) + 清单 manifest.json   │
│    • 业务闭环: spectroscopy, structure, object, file, view, manager...  │
│    • 双模编译: Wasm (wasm32-unknown-unknown) / Native Crate (rlib)     │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ 3. 独立底层公共基础设施 (crates/)                                      │
│    • crates/chemdraw-core        : 原子/键/分子拓扑、SMILES 编解码器   │
│    • crates/chemdraw-plugin-api  : Wasm 沙箱通信契约与菜单视图清单规范 │
│    • crates/chemdraw-storage     : SQLite 元数据索引 + LanceDB 向量存储 │
│    • crates/chem-render          : WebGPU / WGPU 硬件加速渲染管线      │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
┌───────────────────────────────────▼────────────────────────────────────┐
│ 4. 桌面环境集成宿主 (src-tauri/)                                       │
│    • 原生菜单监听与系统级快捷键绑定                                    │
│    • WasmPluginHost: Extism 沙箱实例管理与安全调度                     │
│    • 系统原生文件对话框、打印机与剪贴板集成                           │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 二、 核心子系统与职责说明

### 1. 核心领域模型 (`crates/chemdraw-core`)
- **纯净无外部重型依赖**：提供 `Molecule`, `Atom`, `Bond`, `Element` 核心化学图拓扑结构。
- **化学计算与信息学**：
  - 基于 Hill 规则的标准分子式生成与高精度分子量计算；
  - 纯原生 SMILES 编解码引擎 (`smiles.rs`)；
  - 键角几何与二维空间变换运算 (`spatial.rs`)。

### 2. 插件通信契约 (`crates/chemdraw-plugin-api`)
- 统一定义插件元数据 `PluginManifest`、菜单扩展描述 `MenuContribution`、文件对话框请求与命令执行上下文 `CommandContext`。
- 保证宿主与 Wasm 沙箱之间的内存序列化通信协议（Extism JSON-RPC）强类型一致。

### 3. 持久化与向量检索 (`crates/chemdraw-storage`)
- **SQLite 事务引擎** (`rusqlite`)：处理文档索引、历史打开记录、未保存会话草稿崩溃恢复（Session Draft Recovery）。
- **LanceDB 向量数据库**：存储化学分子指纹高维向量，提供高效相似度计算与以图搜图索引。

### 4. 垂直插件生态体系 (`plugins/<feature>/`)
每个化学领域业务独立自包含在单一插件目录下，杜绝横向分散：
- **`plugins/spectroscopy`**：¹H/¹³C NMR 核磁位移预测、化学计量学、分子元素分析报表。
- **`plugins/structure`**：2D 弹簧力导向结构美化、3D 空间构象生成、化学校验与价态检查。
- **`plugins/object`**：原子/分子左右对齐、居中分布、图层排序与几何变换。
- **`plugins/file`**：CDXML, CDX, Molfile, XCDX, SVG, PNG, PDF 导出与打印排版。
- **`plugins/view`**：CAD 网格与标尺、视口自适应缩放（Fit to Screen）、吸附度量。
- **`plugins/manager`**：插件扩展中心 UI、Wasm 插件包打包与解包。
- **`plugins/template_library`**：芳香环、环烷烃等化学母核模板库。

---

## 三、 现代工作区与自动化装配范式

1. **前端 UI 动态装载**：
   - 宿主 `frontend/src/plugin/featureRegistry.ts` 使用 Vite `import.meta.glob('@plugins/*/ui/index.ts', { eager: true })` 动态加载各插件导出的 Views（Dockview 视窗）与 Toolbars（浮动工具条）。
   - 主程序布局 (`DockingHost`, `ToolbarHost`) 无需硬编码任何具体业务组件。
2. **Wasm 插件动态编译**：
   - `./scripts/build_wasm_plugins.sh` 自动检索所有 `plugins/*/Cargo.toml`，自动构建 Release 级别的 `wasm32-unknown-unknown` 二进制产物并汇总至 `plugins_wasm/`。
3. **安全沙箱隔离**：
   - 基于 Extism PDK 运行在 WebAssembly 内存沙箱内，插件崩溃不会影响主程序稳定性。
