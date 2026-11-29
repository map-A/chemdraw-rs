# ChemDraw-RS 权威后端架构规范 (Rust-Authoritative CAD Architecture)

> **版本**: 2.0.0-AUTHORITATIVE  
> **核心原则**: **前端纯化 (Pure Presentation Layer)** —— 前端只负责视口渲染与交互手势收集；所有核心计算、状态管理、拓扑检验、数据持久化及图形生成完全由 Rust 后端裁决并驱动。

---

## 一、 系统拓扑与数据流 (System Topology & Data Flow)

```mermaid
flowchart TD
    subgraph Frontend["前端 (Presentation Layer)"]
        UI["UI / 工具栏 / 菜单栏"]
        Gestures["手势识别 / 碰撞框收集"]
        DocStore["DocumentStore (只读响应式状态镜像)"]
        Renderer["画布渲染器 (WebGPU / Canvas2D)"]
    end

    subgraph IPC["Tauri IPC 管道 (Command Channel)"]
        ApplyOp["doc_apply_op / doc_batch_ops"]
        UndoRedo["doc_undo / doc_redo"]
        DocLife["doc_open / doc_close / doc_get"]
    end

    subgraph Backend["Rust 后端 (Authoritative Domain Engine)"]
        SessionMgr["DocumentSessionManager (多文档会话管理器)"]
        History["TransactionManager (可逆 Delta 操作栈)"]
        CoreModel["chemdraw-core (Molecule 拓扑与原子价态)"]
        StructureEngine["chemdraw-structure (Clean Up / 3D / 计算)"]
        StorageEngine["chemdraw-storage (SQLite / LanceDB / 会话草稿)"]
    end

    Gestures -->|发送交互意图 (Op)| ApplyOp
    UI -->|菜单操作 / 撤销重做| UndoRedo
    ApplyOp --> SessionMgr
    UndoRedo --> SessionMgr
    DocLife --> SessionMgr

    SessionMgr --> CoreModel
    SessionMgr --> History
    SessionMgr --> StructureEngine
    SessionMgr --> StorageEngine

    SessionMgr -->|回传权威 Molecule + can_undo/redo| DocStore
    DocStore --> Renderer
```

---

## 二、 核心权责边界 (Boundary of Responsibilities)

| 模块 | 前端职责 (React / TS) | Rust 后端职责 (crates/* & src-tauri) |
| :--- | :--- | :--- |
| **文档状态** | 只读镜像，订阅并显示最新 Molecule 状态 | **唯一真实来源 (Single Source of Truth)**，维护各文档原子、键、图元实体 |
| **撤销/重做** | 触发 `doc_undo` / `doc_redo` 指令，渲染 UI 禁用态 | **事务管理**：计算数学逆操作 (`invertOp`)，维护深度历史栈，执行原子性回滚 |
| **绘图交互** | 计算屏幕坐标到世界坐标转换，发射 `AddAtom`, `AddBond`, `MoveAtoms` 等 Op | **拓扑裁决**：分配全局自增 ID，合法性校验，检测环闭合，合并邻近原子 |
| **化学计算** | 展示计算报告、警告气泡、图表弹窗 | **核心算法**：Clean Up 2D 布局、芳香性判定、立体化学推断、分子量/性质计算 |
| **数据持久化** | 触发打开/保存文件对话框 | **格式与存储**：CDXML/CDX/MOL 原生解析、向量检索、本地 SQLite 会话快照 |

---

## 三、 事务操作契约 (Transaction Op Contract)

所有对文档的修改必须封装为原子化操作 (`TransactionOp`)，确保操作是严格可逆的：

```rust
pub enum TransactionOp {
    AddAtom(Atom),
    RemoveAtom { atom: Atom, removed_bonds: Vec<Bond> },
    MoveAtoms { deltas: Vec<(usize, f32, f32)> },
    SetAtomElement { id: usize, prev: Element, next: Element },
    SetAtomPos { id: usize, prev: [f32; 2], next: [f32; 2] },
    SetAtomCharge { id: usize, prev: i8, next: i8 },
    AddBond(Bond),
    RemoveBond(Bond),
    SetBondType { id: usize, prev: BondType, next: BondType },
    AddArrow(ReactionArrow),
    RemoveArrow(ReactionArrow),
    AddBracket(DrawingBracket),
    RemoveBracket(DrawingBracket),
    AddText(TextAnnotation),
    RemoveText(TextAnnotation),
    MoveTexts { deltas: Vec<(usize, f32, f32)> },
    AddShape(DrawingShape),
    RemoveShape(DrawingShape),
    MoveShapes { deltas: Vec<(usize, f32, f32)> },
    SetFullMolecule { prev: Box<Molecule>, next: Box<Molecule> },
    Batch(Vec<TransactionOp>),
}
```

---

## 四、 实施路径与演进路线 (Roadmap)

1. **Phase 1: Rust 权威文档会话建立**
   - 实现 `DocumentSessionManager`，托管多文档真实 `Molecule` 与 `TransactionManager`。
   - 暴露 `doc_open`, `doc_close`, `doc_apply_op`, `doc_undo`, `doc_redo`, `doc_get` IPC 接口。
   - 改造前端 `documentStore.ts`，彻底移除前端的历史栈与手动数据篡改代码，改为基于 IPC 回执的单向驱动。

2. **Phase 2: 绘图工具全量 Op 标准化**
   - 改造 `chemToolHandler`, `selectHandler`, `shapeHandler` 等，手势完成直接发射 Op。
   - 拓扑合并与元素生成交由 Rust 后端统一处理。

3. **Phase 3: 结构与几何计算下沉**
   - 将现有前端 `structureActions.ts` 迁移对接 `chemdraw-structure` 的原生算法实现（Clean Up、芳香环检测、立体构型标注、结构验证）。
