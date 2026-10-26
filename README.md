# ChemDraw-RS (WebAssembly 微内核沙箱与双层插件生态)

高保真专业级化学结构绘图与 CAD 建模桌面套件，采用 **Tauri 2.0 + WebAssembly (Wasm) 组件沙箱微内核架构**。

---

## 🏛 核心架构理念与插件双层分工

为了避免概念与功能混乱，系统将“插件化”严格区分为两个不同维度的职责：

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        ChemDraw-RS 宿主外壳                            │
│           (React 19 + Tailwind + Dockview 视窗布局 + wgpu 渲染核)        │
└───────────────────────┬────────────────────────┬───────────────────────┘
                        │                        │
       【A. 核心功能菜单沙箱 (Wasm 微内核)】        【B. 扩展生态插件体系 (Extensions)】
           (wasm_plugins/ -> plugins_wasm/)                 (plugins/ 目录)
                        │                        │
        ┌───────────────┴───────────────┐        ├─ 16+ 生态插件 (ZIP / Manifest)
        ▼                               ▼        ├─ HELM 单体库 / BioDraw 生物绘制
   File (文件/模板/导出)       Structure (美化/校验) ├─ TLC 色谱板 / 原子轨道基元
   Edit (撤销/剪贴板/智能粘贴)   Spectroscopy (NMR/计量)├─ Python ChemScript REPL 终端
   View (缩放/网格/3D投影)     Object (几何对齐/括号) ├─ ELN 电子实验记录本 / 逆合成路线树
                                                 └─ 插件管理中心 (Plugin Manager Modal)
```

1. **核心菜单微内核沙箱 (`wasm_plugins/` -> `plugins_wasm/`)**：
   - 响应“核心主体只提供渲染层和菜单接入”的要求，将 ChemDraw 的 6 大原生菜单核心能力（File、Edit、View、Object、Structure、Spectroscopy）编译为独立的 `.wasm` 沙箱组件，杜绝核心业务与宿主界面层强耦合。
2. **外部扩展生态插件系统 (`plugins/`)**：
   - 维持原项目成熟的扩展插件体系，通过 `pluginRegistry` 与 `PluginManagerModal` 支持第三方 ZIP 包安装、单体导入、底部控制台（ChemScript）以及悬浮专业工具栏扩展，二者互不冲突、职责分明。

---

## 📁 目录组织结构说明

```text
chemdraw-rs/
├── crates/                         # 核心 Rust 公共 Crate
│   ├── chem-render/                # WebGPU / Wasm 原生分子与化学键渲染引擎
│   └── chemdraw-plugin-api/        # 统一 Wasm 沙箱 ABI 契约定义 (Manifest, Menus, Context, Result)
│
├── wasm_plugins/                   # 6 大核心菜单业务模块的 Wasm 插件源码 (Rust)
│   ├── plugin_file/                # File 系统：新建/打开/保存/导出 (SMILES/CDXML/MOL/SVG/PNG) 与预设分子
│   ├── plugin_edit/                # Edit 系统：撤销重做、剪切复制粘贴、多格式导出剪贴板、清空画布
│   ├── plugin_view/                # View 系统：画布平移缩放、自适应全屏、3D球棍投影、CAD网格与吸附
│   ├── plugin_object/              # Object 系统：几何对齐 (上下左右居中)、等间距分布、聚合括号、翻转旋转
│   ├── plugin_structure/           # Structure 系统：2D力导向美化算法、化学校验、IUPAC名双向互转、官能团收缩展开
│   └── plugin_spectroscopy/        # Spectroscopy 系统：¹H/¹³C-NMR波谱预测、化学计量学投料产率计算、元素周期表
│
├── plugins_wasm/                   # 编译后直接被沙箱装载的核心二进制插件产物 (*.wasm)
│   ├── chemdraw_plugin_file.wasm
│   ├── chemdraw_plugin_edit.wasm
│   ├── chemdraw_plugin_view.wasm
│   ├── chemdraw_plugin_object.wasm
│   ├── chemdraw_plugin_structure.wasm
│   └── chemdraw_plugin_spectroscopy.wasm
│
├── plugins/                        # 原项目 16 个生态扩展插件包 (含 plugin.json 与 *.zip)
│   ├── accessories/                # 实验仪器配件与常用溶剂
│   ├── biodraw/                    # BioDraw 细胞与生物图元
│   ├── biomacromolecules/          # 生物大分子结构视窗
│   ├── chem_library/               # 经典化合物与砌块库
│   ├── chemscript/                 # Python 3 交互脚本控制台
│   ├── chromatography/             # TLC 薄层色谱板工具
│   ├── crystal_cell/               # 晶胞晶体结构分析视窗
│   ├── dft_monitor/                # 量子化学计算日志监控
│   ├── eln/                        # ELN 电子实验记录本
│   ├── helm_monomer/               # HELM 寡聚多肽/核酸单体库
│   ├── markush_query/              # Markush 专利结构通式检索
│   ├── orbitals/                   # 原子轨道图元 (s/p/d/dz²)
│   ├── polymorph_monomers/         # 多肽/多态天然产物库
│   ├── query_tools/                # 化学数据库检索标记
│   ├── retrosynthesis/             # 逆合成多步路线树
│   └── template_library/           # ChemDraw 经典模板图元库
│
├── src-tauri/                      # Tauri 2.0 桌面端入口与 Extism WasmPluginHost 微内核宿主
├── src/                            # 底层分子拓扑拓扑、格式解析与化学力学算法库 (chemdraw-rs)
├── frontend/                       # React 19 + TypeScript + Tailwind + Dockview 现代前端
│   ├── src/api/chemApi.ts          # Tauri IPC 接口与 Wasm 插件调用封装
│   ├── src/plugin/wasmDispatcher.ts# Wasm 沙箱命令调度与分子拓扑应用中心
│   ├── src/components/layout/      # 动态 Wasm 插件驱动的菜单栏 (PluginMenuBar) 与工具箱
│   └── src/canvas/                 # 画布与交互图元渲染器
│
├── doc/                            # 规范文档、架构设计与历史记录
│   ├── architecture_design.md
│   ├── prd.md
│   ├── structure_design.md
│   ├── object_design.md
│   ├── text_and_color.md
│   └── record.md
│
├── scripts/                        # 自动化脚本
│   └── build_wasm_plugins.sh       # 批量编译 6 个 Wasm 插件并同步至 plugins_wasm/
│
└── package.json                    # 工作区构建与启动脚本
```

---

## 🛠 开发与构建指南

### 1. 编译 Wasm 沙箱插件
当修改了 `wasm_plugins/` 中的核心插件代码时，执行一键全量编译：
```bash
./scripts/build_wasm_plugins.sh
```

### 2. 运行微内核自动化测试
验证 Extism WasmPluginHost 是否正确装载 6 个核心插件并正常执行沙箱调度：
```bash
cargo test --manifest-path src-tauri/Cargo.toml test_wasm_plugin_host_loads_all_6_core_plugins -- --nocapture
```

### 3. 前端构建与热重载
```bash
# 构建前端生产资源
pnpm build

# 启动前端本地开发服务器
pnpm dev
```

### 4. 启动完整桌面端应用
```bash
cargo tauri dev
```
