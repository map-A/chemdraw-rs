# ChemDraw-RS AI Agent 权威工程与协作规范 (AGENTS.md)

> 本文件是 ChemDraw-RS 项目中所有 AI 编程助理（Antigravity、Claude Code 等）的最高权威工作准则。  
> 任何代码变更均须严格遵守本规范，违背本规范的代码将被 Git 本地守卫脚本及 CI 阻断。

---

## 1. 核心铁律 (Core Non-Negotiable Invariants)

### 1.1 最小化变更原则 (Minimal Scope Diff)
- **禁止连带格式化**：严禁在未受影响的代码区域执行全局格式化、重排导入或顺手重命名变量。
- **改动聚焦**：每次修改只触及与当前需求直接相关的文件与函数，严禁“借修 Bug 之名做无关重构”。
- **保留注释**：严禁无故删除原有注释、TODO 标记或架构说明文档。

### 1.2 权威后端架构红线 (Rust-Authoritative CAD Architecture)
参考文档：`docs/developer/architecture/backend_authoritative_architecture.md`
- **前端纯化 (Pure Presentation Layer)**：前端（`frontend/`）只负责视口渲染（Canvas/WebGPU）与用户交互手势识别，**绝对不是**化学状态的真实来源。
- **严禁前端篡改化学状态**：
  - 严禁在前端直接增删改 `Molecule` 的原子、化学键、拓扑关系或文本图元。
  - 严禁在前端维护历史操作栈（Undo/Redo Stack）。
- **强制使用事务契约 (TransactionOp)**：
  - 前端对图纸的一切操作意图，必须通过 Tauri IPC 管道发送 `doc_apply_op` / `doc_batch_ops`。
  - 所有操作逆操作由 Rust 后端 `TransactionManager` 计算维护，前端仅作为只读镜像订阅回执。

### 1.3 代码卫生与错误处理红线 (Hygiene & Reliability)
- **禁止残留调试输出**：提交的代码中严禁包含 `console.log`、`console.debug`、`dbg!`、`println!`、`eprintln!`。
- **禁止静默崩溃与未完成标记**：
  - Rust 代码中严禁使用盲目的 `.unwrap()`（非测试用例中需用 `expect("clear reason")` 或 `?` 妥善冒泡错误）。
  - 严禁提交带有未实现的 `todo!()`、`unimplemented!()` 或无说明的占位 mock。
  - TypeScript 代码中严禁滥用 `any` 绕过类型检查。

### 1.4 文档与规范优先原则 (Spec-First)
- 在处理化学算法（拓扑计算、芳香性、立体化学、Clean Up）、格式导入导出（CDXML/CDX/MOL）、或工具行为时，**必须优先阅读** `docs/developer/` 下对应规范。
- 严禁凭空臆造或猜测化学领域规则。

---

## 2. 跨边界变更约束与专属子规范 (Cross-Boundary Guard & Standards)

为了防止 AI 产生“散弹式修改”破坏系统稳定性，修改范围划分为以下独立子域：

| 子系统 | 涵盖目录 | 对应专属子规范 | 允许联动的范围 |
| :--- | :--- | :--- | :--- |
| **A. 前端展示层** | `frontend/src/` (除 api 外) | [frontend/CODING_STANDARDS.md](file:///Users/mm/Documents/chemdraw-rs/frontend/CODING_STANDARDS.md) | 仅允许修改前端 UI、渲染器、手势处理器 |
| **B. 架构接口层** | `src-tauri/`, `frontend/src/api/` | [backend_authoritative_architecture.md](file:///Users/mm/Documents/chemdraw-rs/docs/developer/architecture/backend_authoritative_architecture.md) | 当新增/修改 IPC 接口时，允许前后端契约联动 |
| **C. Rust 核心计算** | `crates/chemdraw-core`, `crates/chemdraw-structure` | [crates/CODING_STANDARDS.md](file:///Users/mm/Documents/chemdraw-rs/crates/CODING_STANDARDS.md) | 严禁与前端 UI 混在同一次无 IPC 关联的提交中 |
| **D. 格式与存储** | `crates/chemdraw-formats`, `crates/chemdraw-storage` | [crates/CODING_STANDARDS.md](file:///Users/mm/Documents/chemdraw-rs/crates/CODING_STANDARDS.md) | 专注格式编解码与数据库/持久化 |
| **E. 文档与配置** | `docs/`, `package.json`, `Cargo.toml`, `.github/` | 根目录规范 | 严禁夹带业务逻辑代码 |

> [!CAUTION]
> 任何纯前端 UI 调整（如修改按钮样式、调整快捷键、优化 Canvas 选框渲染），**绝对禁止**修改 Rust `crates/` 内部代码。
> 涉及前端或后端深入开发时，**必须先行阅读**对应目录下的 `CODING_STANDARDS.md`。

---

## 3. 标准开发工作流模版 (Standard Workflows)

### 3.1 新增/修改化学绘图工具流程
1. **定义契约**：在 `crates/chemdraw-core/src/history.rs` 评估或扩充 `TransactionOp`。
2. **后端裁决**：在 Rust 内核中实现原子合并、拓扑闭环、坐标计算与逆操作。
3. **暴露 IPC**：若有新接口，在 `src-tauri/src/lib.rs` 注册并在 `frontend/src/api/` 封装。
4. **前端交互**：在 `frontend/src/canvas/tools/` 编写手势收集器，最终通过 `docSessionApi.applyOp` 提交意图。

### 3.2 代码修改后强制自检步骤 (Mandatory Verification)
AI 在完成代码编写后，**必须在终端执行以下检查**，确认无报错后方可结束：
- **测试与冗余规范**：参考 [testing_and_dead_code_elimination.md](file:///Users/mm/Documents/chemdraw-rs/docs/developer/architecture/testing_and_dead_code_elimination.md)。
- **前端变动时**：`pnpm -C frontend lint` 以及针对性 TypeScript 类型检查。
- **Rust 变动时**：`cargo check --workspace` 与 `cargo fmt --check`。

---

## 4. 强制交付自检核对清单 (Mandatory Self-Review Checklist)

AI 在每次完成任务并向用户汇报时，**必须在回复末尾附带以下自检卡片**：

```markdown
### 📋 AI 变更自检核对清单 (Self-Review Checklist)
- [ ] **[Scope] 变更边界**：本次修改涉及文件均为需求直接相关，无散弹式修改，无无关文件格式化。
- [ ] **[Architecture] 架构契约**：严格遵循后端权威架构，未在前端直接突变化学数据或自建撤销栈。
- [ ] **[Hygiene] 代码卫生**：已清理全部 `console.log`、`dbg!`、`println!`、未完成的 `todo!()`。
- [ ] **[Verification] 本地校验**：已在本地运行静态检查/构建命令，状态为 PASS。
```
