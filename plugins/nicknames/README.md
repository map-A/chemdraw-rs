# 化学常用缩写与片段字典系统设计与规范 (Nicknames & Chemical Dictionary)

> 本文档规范了 ChemDraw-RS 中化学基团缩写（Nicknames）与化学词典（Chemical Dictionary）的全新架构与交互设计，旨在解决传统 ChemDraw 菜单割裂、无法画布选区捕获、无法便捷反向插入画布等体验缺陷，并严格遵循 Rust 权威后端架构（Backend-Authoritative Architecture）。

---

## 1. 核心设计痛点与优化对比

| 维度 | ChemDraw 传统实现 | ChemDraw-RS 全新设计 |
| :--- | :--- | :--- |
| **菜单入口** | 割裂在两个顶级菜单：<br>• `File -> List Nicknames...`<br>• `Structure -> Define Nickname / Add to Dictionary` | **完全收敛至单一入口**：<br>统一置于 `Structure ▶ 常用缩写与词典 (Nicknames & Dictionary)`，包含列表查看、搜索与新建定义。 |
| **片段捕获与新建** | 体验繁琐，纯文本对话框配置，无法可视化确定连接位点 | **画布选区直观捕获**：<br>选中文档中任意子图元 $\rightarrow$ 打开定义面板可视化预览片段 $\rightarrow$ 交互式点击指定连接位点（Attachment Point） $\rightarrow$ 命名并一键保存。 |
| **词典结构回插画布** | 缺乏结构浏览回插能力，大多只能手动打文本标签 | **双模式插入**：<br>1. **作为缩写文本标签**（Label / Superatom，如 `-Boc`、`-OTf`，支持双击/快捷键 Expand/Contract）。<br>2. **作为全展开骨架图元**（Full Structure，随光标吸附放置至现有原子或空白区域）。 |
| **架构与持久化** | 桌面端隐藏文件配置 | **Rust 权威后端架构**：<br>内置核心基团表 + 本地 SQLite 统一持久化，图元插入通过 `docSessionApi.applyOp` 提交事务操作，完全支持 Undo/Redo。 |

---

## 2. 交互流程设计

```mermaid
flowchart TD
    subgraph 捕获流程[1. 画布片段定义为 Nickname]
        A[在画布中框选/点选目标化学结构片段] --> B[点击 Structure -> Define Nickname 或 右键菜单]
        B --> C[打开 Nickname 定义弹窗: 渲染选区片段结构预览]
        C --> D[交互指定 Attachment Point 默认高亮边界断键原子]
        D --> E[输入缩写名 如 Boc、全名、分类]
        E --> F[点击保存 -> 写入 Rust 字典数据库]
    end

    subgraph 使用与插入流程[2. 字典结构插入画布]
        G[打开 Structure -> Nicknames & Dictionary 字典面板] --> H[按分类/拼音/SMILES 搜索或挑选目标基团]
        H --> I{选择插入模式}
        I -->|模式 A: 文本缩写| J[生成 Superatom/Label 缩写图元，支持 Expand/Contract]
        I -->|模式 B: 展开骨架| K[提取片段坐标与连接点，光标随动吸附放置并与现有原子自动键合]
    end
```

---

## 3. 分层架构与职责划分

严格遵守项目根目录 [AGENTS.md](../../AGENTS.md) 核心铁律：

### 3.1 Rust 核心与数据层 (`crates/chemdraw-core`, `crates/chemdraw-storage`)
- **片段拓扑提取与连接点管理**：
  - 从当前文档选区提取子图元（Atoms & Bonds），识别选区向外延伸的断键（Attachment Bonds）并标记对应的附着原子（Attachment Point）。
- **内置基团与持久化库**：
  - 维护系统内置常用保护基、芳基、官能团（Ph, Ac, Bn, Ts, Boc, Fmoc, TBDMS, OTf 等）数据。
  - 用户自定义基团通过 SQLite 数据库实现持久化存储。
- **事务操作支持 (`TransactionOp`)**：
  - 插入操作产生标准事务：支持缩写文本图元插入及全原子骨架插入，保证全链路 Undo/Redo 正确回滚。

### 3.2 架构接口层 (`src-tauri/`, `frontend/src/api/`)
- 提供安全强类型 IPC 接口：
  - `doc_get_selected_fragment`: 获取当前选区提取出的化学片段结构及建议连接点。
  - `nickname_list_all`: 获取内置与用户自定义缩写列表。
  - `nickname_save`: 保存自定义 Nickname 片段。
  - `nickname_delete`: 删除用户自定义基团。
  - `doc_insert_nickname_fragment`: 提交插入基团至画布的操作事务（支持缩写文本或展开骨架）。

### 3.3 前端展示层 (`frontend/`, `plugins/nicknames/`)
- **纯化展示与手势收集**：
  - 渲染化学缩写词典弹窗与捕获面板。
  - 画布上点选指定连接位点。
  - 所有结构变动均严格通过 IPC 调用后端，严禁在前端直接篡改化学状态或维护本地撤销栈。
