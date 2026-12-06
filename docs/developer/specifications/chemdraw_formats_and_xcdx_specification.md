# ChemDraw 原生格式互通与下一代 AI 原生 XCDX v2.0 规范架构设计书

**文档版本**：v2.0.0  
**制定日期**：2026-12-01  
**状态**：正式实施规范 (Approved Specification)

---

## 一、核心愿景与设计目标

传统 ChemDraw 原生格式 **CDX（二进制 TLV 流）** 与 **CDXML（1990 年代 XML 树）** 存在颜色/字体槽位间接引用、几何启发式规则高度耦合、分子与富图形混杂、缺乏反应级高层语义等历史包袱。直接以 `CDXML` 作为编辑器运行时模型，会导致命中测试复杂、局部拖拽缺乏实时反馈、以及编辑前后渲染管线切换引发视觉跳变。

**XCDX v2.0** 将历史兼容复杂性严格隔离在转换边界（`CDXML <-> XCDX`），使渲染引擎、交互画布与 AI 工具链完全运行在规范化、自包含的现代化学场景图之上，达成四大核心目标：

1. **100% 像素级渲染一致性（Zero-Pixel-Diff Parity）**：通过“语义参数 + 预解算几何缓存”双存机制，纯 Rust Skia 引擎渲染 `.xcdx` 导出的 PNG 与渲染原 `.cdxml` 导出的 PNG 达到 **0 像素误差（RMSE = 0.0）**，彻底摆脱对闭源 ChemDraw SDK 动态库的运行时依赖。
2. **极简稳定的交互与 60fps 丝滑平移**：所有可视元素（分子片段、原子、化学键、箭头、贝塞尔曲线、BioDraw 生物图元、富文本框、表格、编组）共享统一的 `EntityId + z_index + bbox + translate(dx, dy)` 契约。框选、点选与平移仅为纯坐标偏移，绝不改变任何渲染样式；配合“未选中静态底图 + 选中动态前景层”双位图合成实现 60fps 实时拖拽。
3. **双向 AI 原生友好（Bidirectional AI-Native）**：
   - **AI 读（高信噪比理解）**：自动预计算全图分子的规范化 `SMILES`、`InChIKey`、分子式与精确分子量，并在 `chemistry/reactions.json` 中显式构建反应步骤知识图谱（底物、产物、箭头上下方酶/试剂/条件、电子转移弯箭头映射）。
   - **AI 写（无坐标声明式生成）**：支持大模型/Agent 仅输入 `SMILES` 与反应拓扑关系（省略 2D 原子坐标），由引擎自动完成 2D 结构排布、反应式对齐及几何缓存固化。
4. **无损双向互通与独立工具链**：提供独立 `crates/chemdraw-xcdx` 库与 `xcdx` CLI（`convert` / `inspect` / `verify-parity` / `compose`），支持 `.cdxml <-> .xcdx` 无损往返及批量自动化校验。

---

## 二、XCDX v2.0 开放容器物理结构（Open Packaging Zip Archive）

`.xcdx` 采用标准 Zip 容器（Deflate 压缩），兼顾操作系统缩略图秒开、多模态科学附件按需懒加载与 JSON 子文件的自省可读性：

```text
pathway.xcdx (Zip Archive)
├── manifest.json            # 规范版本("2.0.0")、生成器信息、特性标记、未知扩展透传字典
├── thumbnail.png            # 预渲染缩略图 (供文件管理器 / 工作区侧边栏零解析秒开预览)
├── document.json            # 页面几何(pt/PrintMargins/WidthPages/HeightPages/Poster) + 全局显式样式表
├── scene/
│   ├── graphics.json        # 规范化 CAD/BioDraw 图元、富文本框、Group 编组层次与全局 Z-order
│   └── cdxml_compat.json    # [可选] CDXML 专属属性与原始调色板/字体槽位映射，保障 CDXML <-> XCDX 无损往返
├── assets/
│   └── image_<id>.png       # [可选] 内嵌位图资产(如电泳胶图)，避免 JSON Base64 膨胀与像素丢失
├── chemistry/
│   ├── topology.json        # 分子片段列表(原子/键/立体化学/超原子子树 + 预解算 label_bbox 与双键偏移侧)
│   ├── topology.chunk       # [可选, >5k 原子] 与 topology.json 1:1 同构的紧凑二进制载荷 (bincode)
│   ├── conformers_3d.bin    # [可选] 3D 构象坐标与晶格基向量 (PBC)
│   └── reactions.json       # AI 原生反应机理与代谢通路语义图谱 (底物/产物/催化剂/电子弯箭头)
└── analytics/
    ├── properties.json      # 每个分子片段的 SMILES、InChIKey、分子式、分子量与精确质量缓存
    └── spectra_*.jdx        # [可选] 1H/13C-NMR、MS、IR 实验或模拟谱图 (JCAMP-DX)
```

---

## 三、核心子文件 Schema 规范

### 1. `manifest.json` — 容器清单与演进契约
```json
{
  "schema_version": "2.0.0",
  "generator": "ChemDraw-RS chemdraw-xcdx/0.1.0",
  "created_at": 1796131200,
  "updated_at": 1796131200,
  "features_used": ["2d_chemistry", "cad_graphics", "reaction_semantics"],
  "source_format": "cdxml",
  "extensions": {}
}
```
- **未知字段透传（Unknown Field Passthrough）**：各 JSON 对象均支持 `#[serde(flatten)] extra` 透传未知扩展属性，未知 Zip 条目原样保留在内存 `extra_entries` 中，写回时不丢失高版本数据。

### 2. `document.json` — 页面几何与显式全局样式
```json
{
  "title": "Alcohol Metabolism",
  "page": {
    "id": 4071,
    "bounds": [0.0, 0.0, 540.0, 720.0],
    "width": 540.0,
    "height": 720.0,
    "print_margins": [36.0, 36.0, 36.0, 36.0],
    "width_pages": 1,
    "height_pages": 1,
    "is_poster": false,
    "header_position": 36.0,
    "footer_position": 36.0,
    "print_trim_marks": true
  },
  "style": {
    "bond_length": 30.0,
    "bond_stroke_width": 1.0,
    "bold_width": 4.0,
    "double_bond_spacing": 3.6,
    "hash_spacing": 2.7,
    "atom_label_margin": 2.0,
    "chain_angle_deg": 120.0,
    "atom_font_family": "Arial",
    "atom_font_size": 6.0,
    "caption_font_family": "Arial",
    "caption_font_size": 12.0,
    "fg_color": "#000000",
    "bg_color": "#ffffff"
  }
}
```

### 3. `chemistry/topology.json` — 语义 + 预解算几何分子拓扑
- 每个 `XcdxFragment` 代表一个连通分子图（或复合片段），携带预计算包围盒 `bbox: [min_x, min_y, max_x, max_y]`：
  - **原子（Atom）**：包含 `id`、`element`、`pos: [x, y]`、`pos_z`、`charge`、`isotope`、`explicit_hydrogens`、`radical`、`stereo`、`node_type`（支持 `Fragment`/`Nickname` 超原子缩写）、以及**预解算排版字段** `label_pos`、`label_bbox`、`formatted_spans`（颜色已解引用为 `[r, g, b]` / `#rrggbb`，字体已解引用为显式字族与上下标布尔值）。
  - **化学键（Bond）**：包含 `id`、`source`、`target`、`bond_type`（含立体楔形/虚楔形/波浪键/芳香键）、`z`、以及**预解算几何字段** `double_bond_offset`（Left/Right/Center 偏移方向固化，平移时绝不翻转）。

### 4. `scene/graphics.json` — 统一场景图元与编组（Groups & Z-Order）
- 将所有非分子图元规范化为带显式 `z` 层级与预计算 `bbox` 的 `XcdxGraphicNode`：
  - 支持 `Line`、`Arrow`（直箭头/弧形箭头/平衡箭头/逆合成箭头）、`Curve`（三次贝塞尔曲线/闭合阴影轨道/BioDraw 曲线）、`Bracket`、`Oval`/`Circle`/`Rectangle`（含 `Shaded` 径向/线性渐变与阴影参数）、`Polygon`、`Lobe`、`Table`、`Path`、`PlasmidMap`、`Image`（引用 `assets/image_<id>.png`）以及独立 `TextBox`。
  - 包含 `groups: Vec<ElementGroup>`，记录 `<group>` 复合编组的成员 ID 集合（`atom_ids`、`shape_ids`、`arrow_ids`、`bracket_ids`、`text_ids`），支持一键整体点选与框选。

### 5. `chemistry/reactions.json` — AI 原生反应图谱与声明式输入
```json
{
  "layout_mode": "resolved",
  "steps": [
    {
      "id": 1,
      "arrow_id": 3412,
      "reactant_fragment_ids": [0],
      "product_fragment_ids": [1],
      "reagent_text_ids": [3415],
      "reagent_labels": ["Alcohol Dehydrogenase (ADH)"],
      "cofactor_curves": [3420],
      "electron_pushing": []
    }
  ],
  "declarative_molecules": []
}
```
- **无坐标声明式输入（`"layout_mode": "declarative"`）**：当外部 AI / Agent 生成 `XCDX` 时，可仅填写 `declarative_molecules: [{ "temp_id": "m1", "smiles": "CCO", "label": "Ethanol" }, ...]` 与 `steps`，省略 `topology.json` 的 2D 坐标；引擎加载时自动生成标准键长（30pt）2D 分子坐标、反应箭头与文本排版，并升级为 `"resolved"` 状态。

### 6. `analytics/properties.json` — 预计算化学属性索引
- 为每个 `fragment_id` 缓存 `smiles`、`formula`、`molecular_weight`、`monoisotopic_mass`、`atom_count`、`heavy_atom_count`，供 AI 检索与本地 SQLite / LanceDB 秒级建索引。

---

## 四、运行时架构与选择/平移不变量

1. **入口统一编译（Transmute on Open）**：
   - 打开 `.xcdx` 直接解包为 `XcdxDocument`；
   - 打开 `.cdxml` / `.cdx` / `.mol` / `.smi` 在入口立即通过 `XcdxDocument::from_cdxml_document` 转化为内存 `XcdxDocument`。
2. **零跳变渲染不变量（Single Authoritative Rasterizer）**：
   - 文件首次打开、框选/点选、拖拽平移、撤销/重做与导出 PNG 全部走同一条 `XcdxDocument -> RenderScene -> tiny_skia` 纯 Rust 渲染管线，彻底杜绝因 SDK/Skia 管线切换或 `bounds` 居中重算引起的画面跳变。
3. **双位图 60fps 实时选中拖拽（Dual-Layer Live Drag）**：
   - 当存在局部选区并开始拖拽时，渲染器按选区 ID 将场景拆分为**静态背景层（未选中图元）**与**动态前景层（选中图元）**两张位图缓存；鼠标移动期间前端仅以 `(dx, dy)` 60fps 硬件加速合成前景位图与统一选区外框，松手时调用后端 `translate_selection` 原地平移坐标并提交事务历史。
