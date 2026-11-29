# 04. 桌面画布实时协同与 IPC 协议

除了纯内存计算外，ChemDraw-RS Python SDK 提供了强大的桌面应用实时交互能力。通过连接运行中的桌面实例，Python 脚本可以直接操作画布图形，监听与提交用户动作。

---

## 1. 建立桌面连接 (`chemdraw.connect`)

```python
import chemdraw

# 默认连接本地桌面应用 IPC 端点
client = chemdraw.connect()

# 获取当前前台活跃的文档会话
doc = client.active_document
print("已连接到活跃桌面文档:", doc.name)
```

---

## 2. 实时画布绘图与拓扑修改

通过 `doc` 对象调用的所有修改，都会实时向桌面应用广播并无缝更新前端画布渲染：

### 插入分子或 SMILES 结构
```python
# 将纯内存 Molecule 盖印至桌面画布
mol = chemdraw.Molecule.from_smiles("CC(=O)Oc1ccccc1C(=O)O")
doc.add_molecule(mol)

# 或直接通过 SMILES 字符串快速粘贴
doc.add_smiles("c1ccccc1")
```

### 两阶段原语实时放置
```python
frag = chemdraw.generate_structure("template_ferrocene") # 二茂铁模板
doc.place_structure(frag, at=(400.0, 300.0))
```

### 清空画布
```python
doc.clear()
```

---

## 3. 历史记录与事务回滚 (Undo / Redo / Transaction)

所有通过 Python API 对 `doc` 进行的修改，均会自动注册至 Rust 全局事务历史栈，与用户在桌面界面点击 `Cmd+Z` / `Cmd+Shift+Z` 完全互通：

```python
# 撤销最近一次 Python 或用户画布操作
doc.undo()

# 重做
doc.redo()

# 使用上下文管理器开启原子复合事务
with doc.transaction("AI 生成多环复合物"):
    doc.add_ring("benzene", center=(200.0, 200.0))
    doc.add_ring("cyclohexane", center=(260.0, 200.0))
    # 若中间发生异常，桌面画布可整体一键回滚
```

---

## 4. `__CHEMDRAW_CANVAS_ACTION__` 协议规范

当 Python SDK 在桌面内嵌 Jupyter 或子进程中运行时，它通过 `stdout` 发送标准 JSON 指令与 Tauri 前端通信：

| Action 类型 | 负载字段 (Payload) | 作用 |
| :--- | :--- | :--- |
| `apply_structure` | `tool_id`, `target`, `rotation`, `scale`, `molecule` | 0ms 乐观提交结构，更新画布矢量与选区 |
| `stamp_molecule` | `molecule`, `smiles` | 将完整 Molecule 拓扑置换入画布 |
| `paste_smiles` | `smiles`, `molecule` | 在视口中央粘贴指定化学结构的几何坐标 |
| `clear` | 无 | 清空当前文档画布所有图元 |

前端的 `pythonRuntime.ts` 会自动拦截该协议行，并直接调用 `documentStore` 调度渲染，无感知实现秒级联动。
