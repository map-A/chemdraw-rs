# ChemDraw-RS 测试用例矩阵与代码冗余治理规范 (Testing & Dead Code Elimination)

> **版本**: 1.0.0-QUALITY  
> **核心目标**: 通过四维严密用例体系保障工业级可靠性，通过静态扫描机制实现持续代码瘦身与去冗余。

---

## 一、 四维测试用例矩阵 (Test Case Matrix)

```mermaid
flowchart TD
    subgraph TestMatrix["ChemDraw-RS 全量测试用例体系"]
        L1["L1. Rust 核心化学与事务测试<br/>(crates/chemdraw-core, structure)"]
        L2["L2. 多格式批量 Roundtrip 回环无损测试<br/>(crates/chemdraw-formats + samples/ 35+ 个真实图纸)"]
        L3["L3. 前端逻辑与契约集成测试<br/>(frontend + Vitest: documentStore / IPC / 手势换算)"]
        L4["L4. 像素金标回归测试<br/>(tests/golden/ 30+ 张 ChemDraw 对标图自动化 diff 比对)"]
    end

    L1 -->|保证基础运算| L2
    L2 -->|保证格式兼容| L4
    L1 -->|事务 Op 契约| L3
```

### 1.1 L1 - Rust 核心化学与事务对称性测试
- **测试范围**：`crates/chemdraw-core`, `crates/chemdraw-structure`
- **核心用例要求**：
  1. **拓扑与环结构**：包含 10 种环体系（环丙烷至环辛烷、苯环、环戊二烯、椅式环己烷等）从空白放置、原子吸附到化学键融合的闭环计算用例。
  2. **事务逆操作对称性 (`invertOp`)**：每个 `TransactionOp`（`AddAtom`, `RemoveAtom`, `AddBond`, `RemoveBond`, `MoveAtoms`, `Batch` 等）必须执行 `Op -> invertOp -> redoOp`，断言图纸数据完全恢复，消除内存泄漏与历史错位。
  3. **元素与价态推断**：针对隐式氢、芳香性、电荷和 SMILES 序列化进行极限分支覆盖。

### 1.2 L2 - 多格式批量 Roundtrip 回环无损测试
- **测试范围**：`crates/chemdraw-formats`, `tests/roundtrip_samples.rs`
- **核心用例要求**：
  1. 自动化遍历 `samples/*.cdxml`（涵盖 Citric Acid Cycle、p53 Pathway、Solid-phase Peptide 等 35+ 真实复杂图纸）。
  2. 执行 `CDXML -> Molecule -> CDXML -> Molecule` 回环。
  3. **零丢失断言**：原子数、化学键数、立体手性标记、自定义文本、反应箭头和样式属性在回环前后必须保证 100% 结构一致。

### 1.3 L3 - 前端逻辑与状态镜像测试 (Vitest)
- **测试范围**：`frontend/src/store/`, `frontend/src/canvas/tools/`
- **核心用例要求**：
  1. **响应式状态镜像**：测试 `documentStore` 接收后端推送的 `DocumentStateDto` 时，多文档切换、脏标记变更及撤销/重做可用状态派发。
  2. **坐标与手势换算**：测试屏幕坐标（Screen Pixel）、世界坐标（World Canvas）、缩放因子（Zoom/Pan）在多平台多分辨率下的换算精度。
  3. **IPC 契约序列化**：验证前端发送给 Tauri 后端的 `applyOp` 载荷与 Rust 后端枚举完全匹配。

### 1.4 L4 - 视觉金标自动化回归门禁 (Golden Diff Regression)
- **测试范围**：`tests/golden/`
- **核心用例要求**：
  1. 定期将样本图纸通过 `chem-render` / SVG 导出引擎渲染为位图。
  2. 与官方 ChemDraw 生成的黄金切片图执行逐像素差异比对（Pixel Diff）。
  3. 差异率超过阈值时触发报警，杜绝画布渲染引擎退化。

---

## 二、 持续代码瘦身与冗余剔除 (Dead Code Elimination)

### 2.1 Rust 后端冗余治理
- **编译期死代码严查**：在 Workspace 级别强制 `#![warn(dead_code, unused_imports, unused_variables)]`。
- **无用依赖剔除**：定期通过依赖分析清理 `Cargo.toml` 中从未被引用的 crate 与无用 feature。
- **内存冗余消除**：检测多余的 `.clone()` 与未使用的结构体字段。

### 2.2 前端孤岛与废弃代码治理
- **未引用代码检测**：引入 `knip` 工具，自动化静态分析前端所有文件，揪出：
  - 未被任何组件或页面 import 的废弃 TSX 文件与样式。
  - `documentStore` 或 `utils` 中无人调用的幽灵函数。
  - 未使用的 npm 包依赖与开发依赖。
- **代码卫生门禁**：通过 `oxlint` 和 Git Hook 阻断无用导出的新增。

---

## 三、 执行命令速查

```bash
# 1. 运行 Rust 核心单元与事务测试
cargo test --workspace --lib

# 2. 运行格式回环无损测试
cargo test --test roundtrip_samples

# 3. 运行前端逻辑单元测试 (Vitest)
pnpm -C frontend test

# 4. 前端死代码与无用依赖深度扫描
pnpm deadcode:check

# 5. Rust 冗余代码扫描
cargo clippy --workspace --all-targets -- -D warnings
```
