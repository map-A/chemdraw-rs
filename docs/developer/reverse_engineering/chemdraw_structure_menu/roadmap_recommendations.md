# ChemDraw-RS Structure 菜单及二级子菜单架构演进路线图与落地建议

基于对 ChemDraw 26 原生 `Structure` 菜单、全部直属二级子菜单 (`Add 3D Property ▶`, `Enhanced Stereochemistry ▶`)、化学查询级联子菜单 (`Substituents`, `Bond Variations`, `Bracket Usage`) 以及 Cocoa NIB 对话框的深度逆向工程分析，特制定 ChemDraw-RS 演进路线图。

---

## 1. 架构设计原则

1. **化学图论算法收拢在 Rust 算子层**：
   所有化学拓扑操作（2D 力导向、3D 空间坐标、价态校验、Kekulé 芳香环双向转换、原子映射与手性标签计算、马库什枚举）统一依托 `chemdraw-core` 与 `plugins/structure/src/backend/`，保证沙箱环境下的确定性与零内存泄漏。
2. **两级菜单机制与微内核契约扩展**：
   - **顶层 Structure 菜单**：补齐 `Add 3D Property ▶` 与 `Enhanced Stereochemistry ▶` 二级菜单。
   - **右键上下文菜单 (`CanvasContextMenu`)**：引入面向 Atom、Bond、Bracket 的多级级联二级子菜单（如单键9种变体、双键5种变体、聚合物17种用途）。
   - **微观图元属性弹窗**：`AtomPropertiesModal`、`BondPropertiesModal`、`BracketPropertiesModal` 统一作为 `plugins/structure/ui/` 的独立组件，通过 `featureRegistry` 动态注入宿主。
3. **渲染层与业务完全解耦**：
   前端画布仅负责根据图元属性模型（`atom.enhanced_stereo`、`atom.isotope`、`atom.query`、`bond.variation`、`bracket.usage`）渲染对应视网膜图元与角标，不硬编码化学业务规则。

---

## 2. 分阶段实施路线图

### 阶段一：Structure 顶层直属二级子菜单与交互弹窗落地 (首期落地)

1. **扩展手性 (Enhanced Stereochemistry ▶) 级联子菜单落地**：
   - 在 `src-tauri/src/lib.rs` 与 `plugins/structure/src/lib.rs` 中完整接入 4 项二级子菜单：
     - `struct.stereo_clear_all`：清除全部扩展手性标注。
     - `struct.stereo_mark_absolute`：标记为绝对构型 (`ABS`)。
     - `struct.stereo_create_or`：创建相对手性组 (`or1`, `or2`...)。
     - `struct.stereo_create_and`：创建外消旋/非对映混合组 (`&1`, `&2`...)。
   - 在 `frontend/src/types/chem.ts` 的 `Atom` 接口中完善 `enhanced_stereo?: { type: 'ABS' | 'Or' | 'And'; group: number }`，并在画布上手性中心右上角渲染标准角标。

2. **三维几何属性 (Add 3D Property ▶) 级联子菜单暴露**：
   - 在顶层 Structure 菜单增加 `Add 3D Property ▶` 子菜单：
     - `Angle` (键角)、`Dihedral` (二面角)、`Distance` (距离)、`Line` (参考线)、`Plane` (参考面)、`Exclusion Sphere` (排斥球)、`Normal` (法向量)、`Point` (参考点)、`Centroid` (几何质心)。
   - 联动 `conformer_3d.rs` 与 3D 浮动视窗，支持在 2D/3D 画卷中直观显示空间约束。

3. **化学品名转结构交互弹窗 (`NameToStructureModal.tsx`)**：
   - 对应 ChemDraw 的 `Shift+Cmd+N`。
   - 提供现代化输入弹窗，支持用户输入化学品英文名（如 `aspirin`, `caffeine`, `ferrocene`）、CAS 号或 SMILES，支持实时检索预览并一键插入画卷中央。

4. **三大核心微观图元属性设置弹窗 (`AtomPropertiesModal`, `BondPropertiesModal`, `BracketPropertiesModal`)**：
   - 对应 ChemDraw 经典的 `/` 快捷键或双击图元。
   - 提供可视化对话框，支持设置取代位点、隐式氢、环键数、单双键变体、聚合物使用类型与重复取向。

---

### 阶段二：画布右键多级查询二级子菜单对齐 (Context Menu Query Submenus)

1. **原子右键上下文二级菜单**：
   - `Substituents ▶`: Unspecified, Free Sites 0~4, Up To 0~4, Exactly 0~4。
   - `Ring Bond Count ▶`: Any, No Ring Bonds, Simple Ring, Fusion, Spiro。
   - `Implicit Hydrogens ▶`: Allowed, Not Allowed。
   - `Insert Generic Label ▶`: A, Q, M, X, Ar, Cy, Hal, Het, Alk。

2. **化学键右键上下文二级菜单**：
   - `Single ▶`: Plain, Dashed, Hashed, Hashed Wedged, Bold, Bold Wedged, Hollow Wedged, Dative, Wavy。
   - `Double ▶`: Plain, Bold, Double Either (交叉顺反未知), Tautomeric, Aromatic。
   - `Triple & Quadruple ▶`: Plain。
   - `Query Bonds ▶`: Any, S/D, S/A, D/A。
   - `Reaction Center ▶`: Center, Make/Break, Change, Make and Change, Not Center, Not Modified。

3. **聚合物括号右键上下文二级菜单**：
   - `Bracket Usage ▶`: 17 种标准聚合物类型 (SRU, Mer, Monomer, Copolymer 4种, Crosslink 等)。
   - `Repeat Pattern ▶`: Head-to-Tail, Head-to-Head, Either。
   - `Flip Type ▶`: No Flip, Flip。

---

### 阶段三：化学校验与画卷红框悬浮标记 (Validation Highlights)

1. **`Check Structure` 视觉增强**：
   - 触发 `struct.check_structure` (`Shift+Cmd+K`) 时，不仅通过 Toast 汇报“发现 1 处价态异常”，同时将异常原子 ID 列表存入 `documentStore.validationWarnings`。
   - 在画布渲染循环中，对异常原子绘制经典的红色波浪下划线或红色警告外框，点击或悬浮时提示“碳原子价态超过 4 价”或“未指定手性键的立体中心”。

---

### 阶段四：专利马库什结构与组合化学扩展 (Markush Virtual Screening)

1. **`Expand Generic Structure to SD...`**：
   - 实现专利 R-基团替换表的组合展开引擎。
   - 支持将含有 R1 与 R2 的母核分子在后台进行笛卡尔积组合枚举，一键打包导出包含全部衍生物的 `.sdf` 数据库，助力高通量计算机辅助药物设计 (CADD)。
