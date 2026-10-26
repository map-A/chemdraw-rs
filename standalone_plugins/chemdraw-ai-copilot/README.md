# ChemDraw AI 智能对话助手 (AI Copilot Standalone Plugin)

> **基于 Codex 代码驱动范式 (Script-Driven ACI) 的 ChemDraw-RS 独立外挂智能交互插件**  
> 接入 Claude / OpenAI / DeepSeek / Ollama 等开放大模型，赋予化学 CAD 画布实时语义感知、自然语言对话，以及自主编写化学脚本控制底层画布的能力。

---

## 🌟 核心架构理念：从“硬编码 RPC”到“Codex 代码驱动”

在传统的插件设计中，往往为每一个具体操作（如旋转 50°、缩放、换原子）硬编码一个专有 Tool，这导致扩展性极差（化学有成百上千种操作）。

本插件参考 **OpenAI Codex 与 Claude Code 的 Agent-Computer Interface (ACI)** 架构原理，将大模型作为**“在受限沙箱中编写短脚本的程序员”**：

1. **统一文档与类型规范（Specification as Prompt）**：
   - 维护专门为 AI 准备的开发规范与 API 手册 [`docs/AGENT_API.md`](./docs/AGENT_API.md)；
   - 动态将画布 AST 数据模型、`chem` 全局 SDK 方法、几何数学库与 Few-shot 范例作为上下文注入给模型；
   - 模型读懂文档后，像程序员一样根据用户指令自行生成规范的短 JavaScript 代码。

2. **极简正交的通用元原语 (Universal Meta-Tools)**：
   宿主仅暴露两个通用的核心元工具：
   - `eval_chem_script(script, intent)`：在沙箱中执行由 AI 实时编写的操作代码；
   - `dispatch_host_command(command_id, args)`：触发宿主已有的原生命令（如 `struct.cleanup`、`file.export_png` 等）。

3. **单批次历史事务保障 (Undoable Batch Transaction)**：
   - 宿主在运行任何 AI 脚本前，自动开启事务快照，脚本执行后自动提交。
   - 无论脚本修改了 1 个原子还是 50 个原子，在宿主中都是**单一撤销点**，用户按 **`⌘Z`** 即可一秒无损撤销。

4. **报错自愈机制 (Self-Correction Loop)**：
   - 若 AI 编写的代码运行时抛出异常（例如找不到原子），错误日志与堆栈会自动回传给大模型，模型自动分析报错原因并修复代码重试（最多自愈 3 轮）。

5. **双原生模型协议兼备**：
   - 原生支持 **Anthropic Claude `/v1/messages`** 规范（包含 `tool_use` / `tool_result`，支持 Claude 3.5 Sonnet / Haiku / Claude 3.7）；
   - 原生支持 **OpenAI `/chat/completions`** 规范（兼容 GPT-4o、DeepSeek-V3/R1、Ollama 本地私有化模型以及各类中转反代网关）。

---

## 📐 架构与执行流程图

```text
+--------------------------------------------------------------------------+
| 用户自然语言指令: "帮我将苯环顺时针旋转50度"                              |
+------------------------------------+-------------------------------------+
                                     | 1. 注入画布选区感知与 Agent API 手册
                                     v
+--------------------------------------------------------------------------+
| 大模型 (Claude / OpenAI / DeepSeek / Ollama)                             |
|  - 查阅 docs/AGENT_API.md 规范与内置 chem.math 辅助库                    |
|  - 决策调用: eval_chem_script(script, intent)                            |
|  - 编写代码:                                                             |
|    const atoms = chem.getSelectedAtoms();                                |
|    const center = chem.math.centroid(atoms);                             |
|    for (const a of atoms) {                                              |
|      const p = chem.math.rotatePoint(a.pos, center, 50);                 |
|      chem.updateAtom(a.id, { pos: p });                                  |
|    }                                                                     |
|    return "已将选区绕质心顺时针旋转 50°";                                |
+------------------------------------+-------------------------------------+
                                     | 2. 在受限 AsyncFunction 沙箱中执行
                                     v
+--------------------------------------------------------------------------+
| 宿主执行引擎 (scriptSandbox & chemSdk)                                    |
|  - 记录单步撤销快照 (支持 ⌘Z 撤销)                                       |
|  - 注入 chem 对象，执行几何旋转运算并更新画布                             |
|  - 捕获异常: 若出错则将 error 喂回模型进入自愈重试                       |
+------------------------------------+-------------------------------------+
                                     | 3. 完成通知与代码卡片渲染
                                     v
+--------------------------------------------------------------------------+
| 对话界面 (AICopilotToolbar): 显示操作成功胶囊，支持展开查看执行的 JS 代码 |
+--------------------------------------------------------------------------+
```

---

## 🛠️ 注入沙箱的 `chem` 全局 SDK 概览

详细规范请参阅 [`docs/AGENT_API.md`](./docs/AGENT_API.md)。

| 模块分类 | 方法 / 属性 | 功能说明 |
| :--- | :--- | :--- |
| **选区与状态** | `chem.doc` | 当前画卷的分子 AST 数据快照 |
| | `chem.getSelectedAtoms()` | 获取选中的原子列表（未框选时默认返回全局原子） |
| | `chem.getSelectedBonds()` | 获取选区内两端相连的化学键列表 |
| **原子与键操作** | `chem.updateAtom(id, patch)` | 更新指定原子的属性（坐标 `pos`、元素 `element` 等） |
| | `chem.updateAtoms(ids, fn)` | 批量更新一组原子 |
| | `chem.addAtom({ element, pos })` | 新建原子并返回其分配的唯一 ID |
| | `chem.addBond({ source, target, bond_type })` | 新建化学键 |
| | `chem.deleteSelection()` | 删除当前选区内所有原子与连接键 |
| | `chem.insertMolecule(smiles, pos, label)` | 解析 SMILES 并在画布指定位置盖章置入新化合物 |
| **几何与数学库** | `chem.math.centroid(atoms)` | 计算原子簇的几何质心坐标 $[c_x, c_y]$ |
| | `chem.math.boundingBox(atoms)` | 计算外接矩形包围盒跨度与中心 |
| | `chem.math.rotatePoint(p, center, angleDeg)`| 围绕中心顺时针旋转指定度数（支持负数逆时针） |
| | `chem.math.scalePoint(p, center, factor)` | 围绕中心等比缩放指定倍数 |
| | `chem.math.translatePoint(p, [dx, dy])` | 平移指定偏移量 |
| **宿主原生命令** | `chem.commands.cleanUp2D()` | 调用宿主 2D 力导向力场美化与规整化 |
| | `chem.commands.undo()` / `redo()` | 历史撤销与重做 |
| | `chem.commands.selectAll()` | 全选画卷图元 |
| **通知交互** | `chem.notify(message, type)` | 向用户界面弹出操作完成 Toast 提示 |

---

## 📦 打包构建与安装说明

### 1. 独立一键打包
在终端进入该插件目录并执行：
```bash
cd standalone_plugins/chemdraw-ai-copilot
bash ./build.sh
```
执行后会在 `dist/` 目录下生成标准插件包：
```text
dist/chemdraw_ai_copilot.cdxpkg
```

### 2. 在 ChemDraw-RS 中加载
1. 启动 ChemDraw-RS 软件；
2. 点击顶部菜单栏 **「插件」->「插件市场与安装 (Plugin Manager)...」**；
3. 切换至 **「导入本地插件」**，拖入 `chemdraw_ai_copilot.cdxpkg`；
4. 点击悬浮面板右上角 **「⚙️ 设置」**，配置模型端点与 API Key，点击 **「测试连接」**；
5. 在画布上选择结构，即可通过自然语言对话式操作画布！

---

## 📂 项目结构全貌

```text
standalone_plugins/chemdraw-ai-copilot/
├── plugin.json                    # 遵循 v2 规范的独立插件清单
├── package.json                   # 独立模块包配置
├── tsconfig.json                  # 独立 TypeScript 配置
├── build.sh                       # 自动化 ZIP 打包脚本
├── README.md                      # 本手册 (架构与使用说明)
├── docs/
│   └── AGENT_API.md               # 核心：面向 AI 的 ChemSDK 接口规范与脚本手册
└── src/
    ├── index.ts                   # 插件入口导出与宿主桥接
    ├── types.ts                   # 消息流、Provider、选区感知上下文与 Tool 类型定义
    ├── api/
    │   ├── llmClient.ts           # 双原生协议请求引擎、动态提示词注入与自愈循环
    │   └── toolsDefinition.ts     # eval_chem_script & dispatch_host_command 元工具模式
    ├── engine/
    │   ├── chemSdk.ts             # 注入沙箱的 chem 全局 SDK 与几何数学库实现
    │   ├── scriptSandbox.ts       # 安全 AsyncFunction 沙箱与单批次撤销快照事务
    │   ├── contextExtractor.ts    # 选区拓扑、质心与环系判定引擎
    │   └── canvasToolExecutor.ts  # 通用工具路由与分发器
    └── ui/
        ├── AICopilotToolbar.tsx   # 对话浮动窗口、选区感应徽章与代码折叠查看卡片
        ├── CopilotSettingsModal.tsx# 多提供商 API Key/端点配置与连通性测试弹窗
        └── QuickActionChips.tsx   # 常用高频化学指令气泡
```
