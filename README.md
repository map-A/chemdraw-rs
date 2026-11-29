# ChemDraw-RS 核心架构与开发者/Agent 前置知识库

> **面向新加入开发者与 AI Agent 的首要阅读文档**。在着手开发新功能或修复 Bug 之前，请完整阅读本指南，无需通读整个项目即可快速精准定位代码位置与开发规范。

---

## 目录
1. [项目定位与核心设计](#1-项目定位与核心设计)
2. [四层分层架构图](#2-四层分层架构图)
3. [目录与文件全景速查表 (Folder & File Dictionary)](#3-目录与文件全景速查表-folder--file-dictionary)
4. [核心数据模型与处理流水线 (Data Flow)](#4-核心数据模型与处理流水线-data-flow)
5. [Agent 极速实战指南：如何开发新功能与修 Bug](#5-agent-极速实战指南如何开发新功能与修-bug)
6. [视觉回归测试与 ChemDraw 对齐准则](#6-视觉回归测试与-chemdraw-对齐准则)
7. [避坑指南与研发红线 (Best Practices & Pitfalls)](#7-避坑指南与研发红线-best-practices--pitfalls)

---

## 1. 项目定位与核心设计

**ChemDraw-RS** 是一套旨在完全对齐官方 ChemDraw（PerkinElmer / CambridgeSoft）的高保真、跨平台现代化学结构绘图套件与 CAD 引擎：
- **微内核沙箱**：基于 **Tauri 2.0 + WebAssembly (Extism 沙箱)**，将 6 大核心菜单能力与宿主解耦。
- **纯 Rust 核心库**：无须依赖臃肿的 C++ 动态链接库，纯 Rust 实现化学图论拓扑、几何约束、格式解析（CDXML/CDX/MOL/XCDX）与矢量导出。
- **高保真视觉渲染**：全面对齐 ChemDraw 经典学术期刊排版（ACS 1996、Nature、RSC 等）、复杂生化图形（BioDraw 磷脂膜双层、DNA 双螺旋、酶受体）及专业富文本排版。

---

## 2. 四层分层架构图

系统采用自底向上的垂直解耦分层架构：

```text
┌────────────────────────────────────────────────────────────────────────┐
│                        1. 表现层 (Presentation Layer)                  │
│     React 19 + TypeScript + TailwindCSS + Dockview 窗口流 + WebGPU     │
│       frontend/src/canvas/ (画布)  |  frontend/src/plugin/ (微内核交互)  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Tauri IPC / Wasm ABI
┌───────────────────────────────────┴────────────────────────────────────┐
│                    2. 桌面与微内核宿主层 (Host & Runtime)                │
│       src-tauri/src/wasm_host.rs (Extism 沙箱加载器，运行 plugins_wasm/) │
│       plugins/ (16+ 个业务插件：BioDraw、ELN、TLC、ChemScript 控制台等)  │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Rust FFI / Direct Binding
┌───────────────────────────────────┴────────────────────────────────────┐
│                 3. 核心化学与计算引擎 (Core Crates: crates/)             │
│  chemdraw-core       : 分子拓扑、原子、键、几何图形、样式基础数据结构   │
│  chemdraw-formats    : CDXML / CDX / MOL / XCDX 解析与 PNG/SVG/PDF 导出 │
│  chemdraw-structure  : 2D 力导向坐标清洗 (Clean)、化学校验、芳香环计算  │
│  chemdraw-storage    : 撤销重做快照、本地持久化、缓存管理               │
│  chem-render         : 基于 wgpu 的硬件加速 Canvas 渲染引擎            │
│  chemdraw-plugin-api : Wasm 插件 ABI 契约定义与序列化载荷              │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Golden Reference Verification
┌───────────────────────────────────┴────────────────────────────────────┐
│                 4. 黄金参考系与回归闭环 (Verification Suite)            │
│  samples/ (36 个官方样例)    | tests/golden/chemdraw/ (ChemDraw 官方真值)│
│  scripts/run_golden_regression.py (像素级差异诊断与 SSIM/MAE 回归套件)  │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. 目录与文件全景速查表 (Folder & File Dictionary)

快速检索定位目标文件，杜绝全库盲搜：

### 核心 Crates (`crates/`)
| 模块路径 | 职责定位 | 核心文件及作用 |
| :--- | :--- | :--- |
| `crates/chemdraw-core` | 分子与图形的核心领域模型 | • `molecule.rs`: 分子对象 `Molecule`，维护 atoms, bonds, shapes, arrows, texts 等全部实体集合<br>• `atom.rs` / `bond.rs`: 原子与化学键拓扑定义<br>• `graphics.rs`: 通用图形 `DrawingShape`、反应箭头 `ReactionArrow`、文本标注 `TextAnnotation`、聚合括号 `DrawingBracket`<br>• `style.rs`: `ChemicalStyle`（线宽、键长、字体大小、期刊排版参数） |
| `crates/chemdraw-formats` | 全格式互转与离线导出引擎 | • `formats/cdxml.rs`: CDXML 官方格式解析器与生成器（**核心：处理各种 XML 标签与属性**）<br>• `formats/cdx.rs`: CDX 二进制格式解析<br>• `formats/molfile.rs`: V2000 / V3000 MDL 格式转换<br>• `image_export.rs`: 高清 PNG 像素级光栅化渲染器（**核心：各种图元的实际绘制、连线裁切、着色**）<br>• `svg_export.rs`: 矢量 SVG 导出渲染器<br>• `pdf_export.rs`: 矢量 PDF 导出引擎<br>• `fonts.rs`: 跨平台字体光栅化（支持 Arial / Times New Roman / Helvetica 及上下标排版） |
| `crates/chemdraw-structure` | 化学智能与几何算法 | • `clean.rs`: 2D 力导向分子美化与键角规整算法<br>• `valence.rs`: 价键校验与隐式氢计算<br>• `iupac.rs` / `smiles.rs`: SMILES 互转与化学名映射 |
| `crates/chem-render` | GPU 画布渲染器 | • `renderer.rs`: 基于 WebGPU (`wgpu`) 的现代高性能画布视窗图元批处理渲染 |
| `crates/chemdraw-plugin-api` | Wasm ABI 协议层 | • `lib.rs`: 导出插件清单 `PluginManifest`、菜单项与命令调度数据协议 |
| `crates/chemdraw-storage` | 存储与快照 | • `undo.rs`: 撤销重做状态机、命令快照与历史树持久化 |

### 辅助工具与可执行文件 (`src/bin/`)
| 二进制工具 | 运行命令 | 用途与应用场景 |
| :--- | :--- | :--- |
| `export_samples` | `cargo run --bin export_samples [filter]` | **最常用测试工具**：读取 `samples/*.cdxml` 批量渲染生成 `tests/golden/chemdraw_rs/*.png` 和 `.svg` |
| `test_formats` | `cargo run --bin test_formats` | 运行所有格式导入、序列化和反向往返测试 |
| `bench` | `cargo run --bin bench` | 压力测试：超大分子点阵与十万级基元渲染帧率基准 |

### 插件体系 (`plugins/`)
- 核心系统菜单 (`File`, `Edit`, `View`, `Object`, `Structure`): 已完全收敛为前端响应式插槽系统 (`frontend/src/menus/`)，底层算法分别并入 `crates/chemdraw-formats` 与 `crates/chemdraw-structure`；`plugins/` 专注第三方与领域扩展插件（如 `plugins/spectroscopy`, `plugins/biodraw`, `plugins/helm_monomer` 等）。
- `plugins/biodraw`: BioDraw 细胞与生物大分子工具。
- `plugins/helm_monomer`: HELM 单体库与多肽核酸聚合体。
- `plugins/template_library`: 预制经典化合物与官能团模板库。
- `plugins/chromatography`: TLC 薄层色谱板绘制与分析工具。
- `plugins/chemscript`: 内置 Python 3 自动化交互控制台。

### 前端与桌面外壳
- `frontend/src/canvas/`: Canvas 2D 绘图与交互事件捕获（选区、拖拽、套索、键创建）。
- `frontend/src/plugin/wasmDispatcher.ts`: 前端与 Wasm 插件沙箱的 IPC 分发器。
- `src-tauri/`: 桌面应用生命周期管理、本地文件读写权限与原生窗口。

### 黄金基准与脚本 (`tests/` & `scripts/`)
- `samples/`: 36 个官方标准样本文档（覆盖全功能点：反应机理、代谢通路、生物大分子、模板页）。
- `tests/golden/chemdraw/`: ChemDraw 导出的 PNG 黄金真值（像素对照基准）。
- `tests/golden/chemdraw_rs/`: 本项目渲染导出的对照产物。
- `tests/golden/diff/`: 差异热力图与诊断比对图像。
- `scripts/run_golden_regression.py`: 核心视觉回归测试脚本，一键生成 `tests/golden/golden_diff_report.html`。

---

## 4. 核心数据模型与处理流水线 (Data Flow)

作为 Agent，修改功能前必须清楚的核心链路：

```text
               ┌───────────────────────┐
               │    输入文件 (CDXML)    │
               └──────────┬────────────┘
                          │ 1. parse_xml_to_tree()
                          ▼
            crates/chemdraw-formats/src/formats/cdxml.rs
                          │ 2. 遍历 XML 节点构建领域模型
                          ▼
             crates/chemdraw-core/src/molecule.rs (Molecule)
              ├── atoms: Vec<Atom> (含 label_runs 富文本上下标)
              ├── bonds: Vec<Bond> (含 BondType 单/双/三/楔形键)
              ├── shapes: Vec<DrawingShape> (膜/云/酶/矩形/椭圆)
              ├── arrows: Vec<ReactionArrow> (共振/平衡/反应箭头)
              └── texts: Vec<TextAnnotation> (说明性文字)
                          │
         ┌────────────────┴────────────────┐
         │ 3. 光栅化与矢量导出              │ 3. 实时交互视窗
         ▼                                 ▼
crates/chemdraw-formats/          crates/chem-render/ (wgpu)
├── image_export.rs (PNG 像素渲染)        │
├── svg_export.rs   (SVG 矢量标签)        ▼
└── pdf_export.rs   (PDF 排版)      桌面客户端交互画布
```

---

## 5. Agent 极速实战指南：如何开发新功能与修 Bug

### 场景 A：修复化学渲染或视觉差异 Bug（字体、箭头、线宽、背景色、化合物文字对齐）
1. **定位原因**：
   - 查看差异样本（例如 `Alcohol Metabolism.png` 或 `p53 Pathway.png`），在 `tests/golden/diff/` 中查看差异热力图。
   - 判断是**解析阶段**漏读属性，还是**渲染阶段**坐标/算法有偏差：
     - 若 CDXML 中存在属性但未被读取（如颜色、FadePercent、端点角度）：修改 `crates/chemdraw-formats/src/formats/cdxml.rs`。
     - 若数据已有但渲染效果不对（如文字连线遮挡、背景圆角渐变、键端点裁剪、线宽比例）：修改 `crates/chemdraw-formats/src/image_export.rs` 与 `svg_export.rs`。
2. **快速导出验证单一样本**：
   ```bash
   cargo run --bin export_samples "Alcohol Metabolism"
   ```
3. **计算单样本差异率**：
   ```bash
   python3 -c 'from scripts.run_golden_regression import compute_diff; print(compute_diff("tests/golden/chemdraw/Alcohol Metabolism.png", "tests/golden/chemdraw_rs/Alcohol Metabolism.png", "tests/golden/diff/Alcohol Metabolism_diff.png"))'
   ```
4. **运行测试套件**：确保没有破坏既有测试：
   ```bash
   cargo test -p chemdraw-formats
   ```

### 场景 B：支持新的 CDXML 图元或 BioShape（如 DNA 双螺旋、受体、细胞器）
1. **查阅 CDXML 规范**：
   - 检查 `samples/*.cdxml` 中的节点与属性定义（如 `<bioshape BioShapeType="DNA" DNAWaveLength="39.6"...>`）。
   - 禁止凭空编造规则，遵循官方几何定义（长轴 `MajorAxisEnd3D`、短轴 `MinorAxisEnd3D`、中心 `xyz`）。
2. **在 `cdxml.rs` 中增加解析支持**：
   - 参考现有的 `parse_membrane_bioshape` 实现方式，根据几何参数生成对应的 `DrawingShape`（`shape_type: "line"` / `"oval"` / `"path"`），或者扩展核心图元。
3. **在导出器中对齐**：
   - 检查 `image_export.rs` 与 `svg_export.rs` 中对应的 `shape_type` 处理逻辑，保证光栅化与矢量一致。
4. **导出样本并验收比对**：
   ```bash
   cargo run --bin export_samples "Cell Structure"
   ```

### 场景 C：添加新的化学算法（如新增力导向规则、特殊环检测）
1. 进入 `crates/chemdraw-structure/src/`，编写纯函数算法模块。
2. 单元测试直接写在当前模块底部的 `#[cfg(test)] mod tests` 中，输入构造纯 `Molecule` 结构体进行断言。
3. 暴露给上层通过 `chemdraw-rs/src/features/` 转发。

---

## 6. 视觉回归测试与 ChemDraw 对齐准则

本项目将 **与 ChemDraw 官方输出一致性** 作为第一验收标准：
- **回归基准**：36 个全品类 CDXML 官方样本（涵盖有机合成、天然产物、代谢通路、排版样式单）。
- **运行全量回归**：
  ```bash
  python3 scripts/run_golden_regression.py
  ```
- **查看诊断报告**：
  用浏览器打开 `tests/golden/golden_diff_report.html`，报告包含每张图的相似度百分比（Similarity %）、平均色差（Mean Diff）及差异热力图。
- **达标线**：全套样本平均相似度必须保持在 **$\ge 90\%$**，关键化学样本达到 **$93\%\sim 96\%$**。

---

## 7. 避坑指南与研发红线 (Best Practices & Pitfalls)

1. ❌ **严禁随意撤销已有的代码优化**：
   - 既有的字体排版优化、化学键裁切对齐、右对齐基团翻转（`swap_right_justified_label`）都是经过全量回归检验的成果，绝不可轻易 revert。
2. ❌ **严禁硬编码单个文件的魔数坐标**：
   - 所有的偏移、角度、长短轴缩放必须源于 CDXML 中的实际数学参数（如 `MajorAxisEnd3D`、`MinorAxisEnd3D`、`BoundingBox`、`MembraneElementSize`），写出普适的几何数学公式。
3. ⚠️ **注意 ChemDraw 屏幕坐标系**：
   - ChemDraw 的纵坐标向下为正（Y-down），负角度代表逆时针/向画布上方旋转，在计算法向量和切向量时务必注意手性与象限。
4. ⚠️ **保持双导出器（PNG & SVG）同步**：
   - 任何在 `image_export.rs` 中新增或修改的渲染图元逻辑，必须同步在 `svg_export.rs` 中保持相同的几何与样式输出。
