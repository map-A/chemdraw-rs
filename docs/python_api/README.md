# ChemDraw-RS Python SDK 官方技术文档

欢迎使用 **ChemDraw-RS Python SDK**。本项目提供面向下一代计算化学与桌面化学结构编辑的高性能 Python 绑定系统。

---

## 核心设计哲学

1. **零开销原生绑定 (Zero-Overhead PyO3 FFI)**：
   直接基于 CPython C-API 实现，消除所有中间序列化损耗，单分子操作进入微秒级（0.5 ~ 2 µs）。
2. **两阶段原语架构 (Two-Primitive Decoupled Architecture)**：
   将化学结构绘制彻底解耦为：
   - **Primitive 1：离散生成 (`generate_structure` / `generate_bond`)**：输出不依赖画布状态的轻量拓扑几何片段 `StructureFragment`，是未来大模型（LLM）与扩散模型进行 AI 化学结构生成的标准输出协议。
   - **Primitive 2：画布融合 (`place_structure`)**：接收片段与目标锚点（空白空间/原子螺环/化学键并环），负责碰撞规避、最优几何旋转与拓扑重编号融合。
3. **双轨运行环境 (In-Memory & Desktop Live Sync)**：
   - **纯内存离线计算**：在 Jupyter Notebook、自动化脚本或批处理流水线中独立进行拓扑构建、SMILES 转换与 ECFP4 分子指纹计算。
   - **桌面实时协同**：通过 `chemdraw.connect()` 即可秒级连接运行中的 ChemDraw 桌面应用，实时驱动画布矢量更新。

---

## 文档目录索引

- [01. 快速上手与环境配置](./01-getting-started.md)
  内嵌 Python 运行时、Jupyter Notebook 集成与首个分子程序。
- [02. 两阶段原语与 AI 驱动架构](./02-two-primitive-architecture.md)
  `StructureFragment` 数据契约、离散生成原语与画布融合原语深度解析。
- [03. 纯内存分子操作指南](./03-molecule-in-memory.md)
  `chemdraw.Molecule` 类、原子/键编辑、2D 坐标生成、SMILES 互转与化学属性计算。
- [04. 桌面画布实时协同与 IPC 协议](./04-desktop-canvas-sync.md)
  `chemdraw.connect()`、`Document` 会话管理、事务回滚与 `__CHEMDRAW_CANVAS_ACTION__` 通信协议。
- [05. 实键 (Solid Bond) 与 36 种标准结构工具](./05-solid-bond-and-tools.md)
  ChemDraw 26 工业级 Solid Bond 交互规范、芳香环、脂肪环与复杂多环模板库速查。
- [06. 全量 API 速查手册](./06-api-reference.md)
  类、方法、函数、参数类型与返回值完整速查表。
- [07. 模板库与原生图元 (Templates & Native Figures)](./07-templates-and-figures.md)
  30 大原生领域分类、868 种原装矢量图元、两阶段独立盖印原语与微秒级检索基准。
