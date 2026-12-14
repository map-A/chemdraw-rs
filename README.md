# ChemDraw-RS

> [!NOTE]
> **项目维护状态说明**：本项目目前已完成核心功能向原生 `.xcdx` 后端权威架构的迁移与重构，**作者暂时不再继续高频迭代，后续将转为“有空更新”的低频维护状态**。代码仓库按当前可运行状态完整公开，欢迎化学信息学与 Rust/Tauri 开发者学习、参考或自行 Fork 扩展。

**ChemDraw-RS** 是一个基于 **Rust + Tauri 2.0 + React 19 / TypeScript** 构建的跨平台化学结构绘图与 2D 化学 CAD 套件，旨在以纯 Rust 内核实现高保真化学结构绘制、期刊级排版与常见化学科研辅助计算。

---

## 当前现状与核心特性

1. **Rust 后端权威的 `.xcdx` 文档内核**
   - 画布上的分子拓扑、反应箭头、聚合物括号（SRU）、几何图形及富文本标注均以原生 `XcdxDocument` 为唯一真实数据源，由后端 `CommandCenter` 统一裁决并维护可逆的 `XcdxDiff` 撤销/重做栈。
   - 前端仅负责交互手势采集与视图渲染，不直接篡改底层化学状态。
   - CDXML / CDX / MOL / SMILES / HELM 仅在编解码边界（`chemdraw-codecs`）完成导入导出。

2. **文字排版与期刊风格渲染**
   - 支持字符级富文本样式（字体、字号、粗体、斜体、下划线、上下标、颜色）、化学式一键上下标格式化、对齐方式（左/中/右/两端对齐）、行距、自动换行框宽与文本旋转。
   - 内置 ACS 1996、Nature、RSC、Wiley 等期刊预设样式，支持矢量 SVG、高分辨率 PNG 与 PDF 导出。

3. **统一科学计算与领域插件模块（`crates/chemdraw-plugins`）**
   - **波谱与结构性质**：`¹H` / `¹³C` NMR 化学位移预测与谱峰-原子归属高亮、精确质量、分子量、cLogP、TPSA、HBD/HBA、元素分析、化合价校验及 `Structure -> Name` 名称转换。
   - **反应分析**：基于反应箭头的反应物/试剂/产物自动划分、化学计量与产率换算、反应组分自动编号（`1..N`）及原子映射（AAM）。
   - **逆合成、量子化学与生物大分子**：常见官能团逆合成断键拆解、ORCA / Gaussian / XYZ 输入卡生成、晶胞密度与 CIF 计算、多肽/核酸及 HELM 序列构建、支持 `R-Logic` 规则的马库什枚举与 SDF 导出、TLC 薄层板与分子轨道图元。

4. **类 Microsoft PowerPoint 上下文右侧边栏**
   - 右侧属性与工具面板默认常驻展开，并根据画布当前选区自动切换为对应的专业工具集：
     - **选中文本**：富文本排版、化学式格式化、对齐/行距/框宽/旋转控制。
     - **选中分子/原子/化学键**：原子/键属性编辑、增强立体化学、结构性质与 NMR、3D/DFT 输入卡、逆合成与马库什工具。
     - **选中反应箭头 / 括号 / 图形**：箭头样式与反应计量表、聚合物 SRU 属性、描边/填充/图层与多选对齐分布。
     - **空白画布**：期刊样式预设、键长/键角约束、页面设置与名称/SMILES 转结构快捷入口。

---

## Workspace 目录结构

```text
chemdraw-rs/
├── crates/
│   ├── chemdraw-xcdx/        # 原生 .xcdx 文档模型、片段拓扑与空间索引
│   ├── chemdraw-command/     # 权威命令中心 (CommandCenter) 与可逆 XcdxDiff 撤销栈
│   ├── chemdraw-render/      # 共享 RenderScene 管线及 SVG / 光栅 / PDF 渲染导出
│   ├── chemdraw-algorithms/  # 2D Clean Up、3D 构象生成、SMILES 编解码与理化性质
│   ├── chemdraw-codecs/      # XCDX / CDXML / CDX / MOL / HELM / SMILES 格式互转
│   ├── chemdraw-plugins/     # 统一科学计算与领域插件算法库 (NMR/计量/逆合成/DFT/马库什等)
│   ├── chemdraw-bridge/      # 传统 CDXML 模型兼容桥接与往返测试
│   ├── chemdraw-storage/     # 本地会话草稿、用户词典与持久化存储
│   ├── chemdraw-plugin-api/  # 插件协议与数据结构契约
│   └── chemdraw-python/      # ChemScript Python 运行时集成
├── src-tauri/                # Tauri 2.0 桌面宿主与 IPC 命令接口
├── frontend/                 # React 19 + TypeScript 画布渲染与多标签工作台
├── plugins/                  # 各功能插件的前端面板与清单配置
└── scripts/                  # 黄金样本视觉回归脚本与代码守卫
```

---

## 本地开发与验证

### 环境依赖
- Rust Toolchain（支持 Rust 2024 edition）
- Node.js 与 `pnpm`
- Tauri 2.0 系统构建依赖（macOS / Linux / Windows）

### 常用命令

```bash
# 安装前端依赖
pnpm install
pnpm -C frontend install

# 启动桌面端开发环境
pnpm tauri:dev

# 运行后端单元测试与工作区检查
cargo check --workspace
pnpm test:backend

# 运行前端代码检查、类型检查、单元测试与构建
pnpm lint:fast
pnpm -C frontend exec tsc --noEmit
pnpm test:frontend
pnpm build
```

---

## 许可证

本项目采用 `MIT OR Apache-2.0` 双重许可，详见各 Crate 配置。
