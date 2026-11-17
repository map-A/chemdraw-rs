# ChemDraw-RS Rust 后端与内核编码规范 (Backend Standards)

> **适用范围**: `crates/*`、`src-tauri/` 以及根目录 `src/` 下所有 Rust 代码。  
> **核心原则**: **权威领域引擎 (Authoritative Domain Engine)** —— 保证拓扑数学严谨、内存极速高效、运行时零 panic。

---

## 1. 健壮性与错误处理红线 (Reliability & Zero Panic)

### 1.1 零盲目 `unwrap` 准则 (No Blind unwrap)
- **生产与内核代码严禁使用 `.unwrap()`**：
  - 可能会发生缺失或失败的地方，必须使用 `Result<T, ChemError>` 向上冒泡（利用 `?` 操作符）。
  - 若为业务逻辑上“数学恒定非空”或不可恢复的致命状态，必须使用 `.expect("clear reason: why this cannot be None/Err")`，并在注释中写明原因。
- **单元测试除外**：测试用例（`#[test]`）或独立的集成基准脚本中允许使用 `unwrap()`。

### 1.2 完整的错误类型建模
- 优先为各 crate 统一错误枚举（如 `chemdraw_core::error::ChemError`），严禁静默吞掉底层解析或 IO 错误。

---

## 2. 权威事务契约实现准则 (Authoritative TransactionOp)

所有引起图纸数据变更的指令，必须严格实现对称的数学逆操作：

### 2.1 逆操作 (InvertOp) 对称性法则
在实现或扩充 `TransactionManager` 与 `TransactionOp` 时：
- `invertOp(AddAtom(a))` 必须是 `RemoveAtom(a)`。
- `invertOp(RemoveAtom(a, bonds))` 必须完整记录并恢复附带解开的化学键。
- `invertOp(MoveAtoms(deltas))` 必须生成负方向位移：`MoveAtoms(-dx, -dy)`。
- 严禁通过“备份全图快照”来充当局部撤销操作（性能与内存不可接受）。

### 2.2 幂等性与 ID 唯一分配
- 原子、化学键、文字、图元的 ID 分配必须由内核全局自增或会话分配器裁决，禁止前端或外部随意指定冲突 ID。

---

## 3. 内存与计算性能模式 (Zero-Cost & High Performance)

### 3.1 杜绝无意义的深拷贝 (Avoid Clone Abuse)
- 避免在循环、渲染数据打包（`gpuDataPacker`）或碰撞检测中肆意调用 `.clone()`。
- 函数传参尽量使用切片（`&[T]`）、字符串切片（`&str`）或引用，只有所有权发生转移或异步跨线程时才进行转移/克隆。

### 3.2 紧凑内存布局
- 涉及批量原子坐标、拓扑图结构与 GPU 顶点流的数据结构，必须利用 `#[repr(C)]` 与 `bytemuck`，确保内存连续紧凑。

---

## 4. Tauri IPC 边界设计规范 (Lightweight Tauri Commands)

- **`src-tauri/` 定位**：仅充当请求反序列化、路由转发与跨进程通信桥梁。
- **禁止在 `src-tauri` 中堆砌业务逻辑**：所有的分子拓扑计算、算法处理、文件导入导出、数据库存储全部下沉到专门的 `crates/*` 库中。
- **统一响应包装**：IPC 命令返回类型统一为 `Result<T, String>` 或统一序列化对象，保证前端获得标准的成功/异常回执。

---

## 5. 后端验证门禁命令 (Verification)

提交前必须在项目根目录下执行并通过：
```bash
# 1. 严格 Clippy 检查（开启零 unwrap 检测）
cargo clippy --workspace --all-targets -- -D clippy::unwrap_used -D warnings

# 2. Rust 代码格式化校验
cargo fmt --check

# 3. 核心单元测试
cargo test --workspace
```
