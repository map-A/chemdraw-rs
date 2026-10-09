# ChemDraw-RS CAD 微内核与声明式扩展生态设计规范
**文档编号**: `RFC-2026-ARCH-002`  
**版本**: `1.0.0-PROD`  
**状态**: `APPROVED / IN IMPLEMENTATION`  
**核心定位**: 工业级化学 CAD 引擎、三层微内核架构、声明式扩展契约、不可变 Delta Patch 事务模型与现代 UX 资产体系

---

## 目录
1. [系统愿景与工业级 CAD 哲学](#一系统愿景与工业级-cad-哲学)
2. [三层微核架构 (Tri-Layer Microkernel Architecture)](#二三层微核架构-tri-layer-microkernel-architecture)
3. [第一阶段：可逆 Delta Patch 事务引擎规范](#三第一阶段可逆-delta-patch-事务引擎规范)
4. [第二阶段：现代 UX 范式（资产抽屉与 ⌘K 全局指令体系）](#四第二阶段现代-ux-范式资产抽屉与-k-全局指令体系)
5. [第三阶段：Rust BVH 空间索引与 WebWorker 增量图分析](#五第三阶段rust-bvh-空间索引与-webworker-增量图分析)
6. [第四阶段：声明式插件契约与已有功能迁移](#六第四阶段声明式插件契约与已有功能迁移)
7. [演进验证标准与质量指标](#七演进验证标准与质量指标)

---

## 一、 系统愿景与工业级 CAD 哲学

ChemDraw 历经数十年演进，其功能体系涵盖数十种专业工具栏、海量生物与化学图元模板、深度的谱图分析与反应推断。如果采用传统的 Web 应用开发思维，将所有逻辑平铺在 React 组件层与深层级联菜单中，系统会面临三大致命危机：
1. **渲染雪崩**：主线程全量遍历与 Canvas2D 叠加导致 50k+ 节点场景帧率跌破个位数；
2. **状态污染**：全量深拷贝历史记录导致 GC 抖动，缺少事务原子性导致插件异常后文档损坏；
3. **认知过载**：View 菜单膨胀至上百项，形成不可用的“死亡级联菜单”。

为此，本系统确立 **“现代工业级 CAD 三层微核架构”**：
- **微核化（Microkernel）**：宿主核心仅保留图拓扑基础模型、事务总线与统一渲染交换链，其余一切能力（包括 ChemTool、NMR、Properties、Templates）皆为插件。
- **声明式契约（Manifest-Driven）**：借鉴 VS Code `package.json` contributes 模型，功能通过静态清单按需声明、JIT 懒加载唤醒，杜绝冷启动卡顿。
- **现代化 UX（Fluid CAD Workspace）**：借鉴 Blender 与 Figma，使用资产抽屉（Asset Tray）、全局指令面板（Command Palette ⌘K）与工作区预设（Workspaces）解构海量功能。

---

## 二、 三层微核架构 (Tri-Layer Microkernel Architecture)

```mermaid
flowchart TB
    subgraph Layer3 ["Layer 3: 现代生产力 UI 外壳 (React / Dockview)"]
        CP["全局指令面板 Command Palette (⌘K)"]
        AssetTray["30+ 模板与生物资产抽屉 Asset Tray"]
        Workspaces["工作区预设 (有机合成 / 生物大分子 / 结构分析)"]
        DockPanels["停靠视窗容器 (Properties, NMR, Primitives Tree)"]
    end

    subgraph Layer2 ["Layer 2: 无头核心与事务总线 (Headless Core & Transaction Bus)"]
        TxEngine["Invertible Delta Patch 事务调度器"]
        PluginRuntime["Plugin Registry & Manifest 激活引擎"]
        WorkerBridge["WebWorker / Rayon 异步计算桥接器"]
    end

    subgraph Layer1 ["Layer 1: 高性能计算与渲染微核 (Rust / WebGPU)"]
        BVHIndex["Rust 2D BVH / R*-Tree 空间索引 (O(log N) 拾取)"]
        UnifiedPipeline["WebGPU Multi-Pass 统一渲染管线 (Scene / Overlays / MSDF)"]
        TopologyEngine["chemdraw-core 图拓扑核心与化合价增量校验"]
    end

    Layer3 -->|Commands & Intents| TxEngine
    TxEngine -->|Apply Delta & Invert| Layer2
    TxEngine -->|Sync Buffer| BVHIndex
    WorkerBridge -->|非阻塞分析事件| Layer3
    BVHIndex -->|顶点缓冲区| UnifiedPipeline
```

---

## 三、 第一阶段：可逆 Delta Patch 事务引擎规范

### 1. 废弃深拷贝与垃圾回收优化
- 严禁在每一次编辑时调用 `JSON.parse(JSON.stringify(mol))`。
- 在 `frontend/src/core/transaction.ts` 中实现细粒度的 **Operation Patches**：

```typescript
export type ChemOp =
  | { type: 'add_atom'; atom: Atom }
  | { type: 'remove_atom'; id: number; prevAtom: Atom }
  | { type: 'move_atoms'; deltas: Array<{ id: number; dx: number; dy: number }> }
  | { type: 'set_atom_prop'; id: number; field: string; prev: any; next: any }
  | { type: 'add_bond'; bond: Bond }
  | { type: 'remove_bond'; id: number; prevBond: Bond }
  | { type: 'set_bond_prop'; id: number; field: string; prev: any; next: any }
  | { type: 'add_arrow'; arrow: ReactionArrow }
  | { type: 'remove_arrow'; id: number; prevArrow: ReactionArrow }
  | { type: 'add_bracket'; bracket: DrawingBracket }
  | { type: 'remove_bracket'; id: number; prevBracket: DrawingBracket }
  | { type: 'batch'; ops: ChemOp[] };
```

### 2. 双阶事务生命周期 (Ephemeral vs Committed)
- **瞬态更新（Ephemeral Phase）**：在鼠标高频拖拽移动原子、旋转手柄、画线预览时，仅向底层 GPU 顶点缓冲区派发瞬态位移，不生成 Undo 记录，保证 0 GC 与 120fps 绝对流畅。
- **提交事务（Committed Phase）**：鼠标抬起时，将累计位移聚合为一个不可分割的 `Transaction`，自动计算逆操作（Inverse Op），推入 History 栈。
- **性能指标**：记录 10,000 步历史时内存开销低于 500 KB，彻底突破以往 3,000 原子丢弃历史的缺陷。

---

## 四、 第二阶段：现代 UX 范式（资产抽屉与 ⌘K 全局指令体系）

### 1. 资产抽屉 (Asset Tray) 收拢 30+ 模板
将用户提到的 30+ 种生物与化学预设资产彻底结构化为统一的资产库体系：
- **涵盖分类**：
  - **Biologics**: Advanced BioDraw, Bio Instruments, BioArt, Amino Acids, Amino Acid Side Chains, DNA Templates, RNA Templates, Polypeptides, Anatomy, Animals, Bugs, Microorganisms, Organelles.
  - **Organic & Rings**: Aromatics, Bicyclics, Conformers, Cp Rings, Cycloalkanes, Functional Groups, Hexoses, Metallocenes, Ph Rings, Nanotubes, Polyhedra, Supramolecules, Stereocenters, Shapes, Clipware 1 & 2.
- **交互方式**：
  - 点击左侧侧边栏或按快捷键唤出抽屉；
  - 缩略图卡片展示，支持关键字/化学家族实时过滤；
  - 支持 **拖拽入画板（Drag & Drop）** 与 **点击自动盖印（Stamp to Center）**。

### 2. 全局指令面板 (Command Palette ⌘K)
- 键盘流设计师与科研人员的核心入口，按 `⌘K`（或 `Ctrl+K`）即可唤起：
  - 支持模糊拼写搜索所有工具（如 `benzene`、`plasmid`、`ruler`、`crosshair`、`nmr`）；
  - 支持一键切换面板、执行对齐分布、格式转换与导出。

### 3. 三大工作区预设 (Workspace Presets)
- **有机合成工作区 (Organic Synthesis)**：主工具栏为经典化学键、芳香环、常用杂原子与反应箭头，右侧为分子式与属性检查器。
- **生物医药工作区 (Biologics & Polymers)**：默认激活 HELM 序列工具栏、BioDraw 工具箱与残基模板抽屉。
- **结构鉴定工作区 (Spectroscopy & Analysis)**：底部停靠 NMR 预测视窗，右侧常驻元素周期表与问题诊断面板。

---

## 五、 第三阶段：Rust BVH 空间索引与 WebWorker 增量图分析

### 1. 空间索引下沉 (Rust BVH 2D R*-Tree)
- 在 Rust 侧建立高动态更新的层次包围盒树（BVH）或 2D 空间分块网格。
- 将 `findAtomNear` 与 `findBondNear` 的命中查询复杂度从 $O(N)$ 降至 $O(\log N)$。
- 即使面对包含 50,000 原子的纳米管晶格或超大三维多面体，单次光标拾取耗时稳定在 **0.02ms** 以内。

### 2. WebWorker 异步增量图分析
- 将 Chemical Warnings（化合价错误红波浪线提示）、CIP 立体构型推断、反应中心匹配等重型图算法移至独立的 WebWorker 线程。
- 引入 **Dirty Region** 增量机制：编辑单个官能团时仅重算受影响的连通分量，计算完成后通过无阻断事件流回传视图层，彻底消灭输入卡顿。

---

## 六、 第四阶段：声明式插件契约与已有功能迁移

### 1. 插件 Manifest 规范 (`chemdraw-extension.json`)
```json
{
  "id": "chemdraw.builtin.properties",
  "name": "Chemical Properties Inspector",
  "version": "1.0.0",
  "activationEvents": ["onView:inspector_1", "onCommand:chemdraw.view.properties"],
  "contributes": {
    "views": [
      {
        "id": "inspector_1",
        "title": "📊 Properties",
        "location": "right-dock"
      }
    ],
    "commands": [
      {
        "id": "chemdraw.view.properties",
        "title": "Toggle Chemical Properties Panel"
      }
    ]
  }
}
```

### 2. 内置核心功能的标准插件化迁移
通过单例 `PluginRegistry`，将当前已有功能全部作为首批示范插件迁移：
- `ChemToolPlugin`（标准化学绘图工具箱）
- `PropertiesPlugin`（化学属性与分子量检查器）
- `NmrPlugin`（核磁共振氢谱/碳谱预测）
- `PrimitivesTreePlugin`（结构图元树）
- `StructureOverviewPlugin`（结构概述）
- `OverlayPlugin`（标尺与十字准星）
- `ChemicalWarningsPlugin`（化合价冲突诊断）

---

## 七、 演进验证标准与质量指标

| 指标项 | 验收目标 |
| :--- | :--- |
| **首屏启动耗时** | < 80ms（全部插件声明式静态索引，0 个非核心插件同步执行） |
| **50k 原子光标拾取延迟** | < 0.1ms（Rust BVH 空间索引驱动） |
| **高频交互帧率** | 稳定 60 FPS / 120 FPS（全量瞬态合并，0 主线程长任务） |
| **撤销/重做开销** | 单次 Delta 操作记录内存占用 < 100 bytes，支持 10,000+ 步无卡顿撤销 |
| **测试与构建套件** | `cargo test --workspace` 100% 通过，`pnpm build` 0 警告 0 报错 |
