# 02. 两阶段原语与 AI 驱动架构

传统的化学绘图软件往往将“几何生成”与“画布图元放置”强耦合在同一事件循环中，导致 AI 模型难以介入，也很难进行离线无副作用的拓扑计算。

ChemDraw-RS 创新性地提出了**两阶段原语架构 (Two-Primitive Decoupled Architecture)**：

```
[AI 结构驱动引擎 / LLM / 工具代码]
                 │
                 ▼
     Primitive 1: generate_structure(tool_id) / generate_bond(...)
                 │
                 ▼
        StructureFragment (独立、离散、纯内存拓扑片段)
                 │
                 ▼
     Primitive 2: place_structure(fragment, target)
                 │
                 ▼
        [融合到 Molecule 或 Live Canvas 画布]
```

---

## 1. Primitive 1: 离散生成原语 (`generate_structure`)

### 核心特性
- **无副作用 (Side-effect free)**：不修改任何现有分子或画布图元。
- **纯内存轻量对象**：产出 `chemdraw.StructureFragment`，微秒级实例化。
- **AI 友好的数据协议**：支持直接序列化为标准 JSON 或从 JSON 反序列化。

### 代码范例
```python
import chemdraw

# 1. 规则驱动生成
frag = chemdraw.generate_structure("ring_benzene", bond_length=42.0)
print(f"片段 ID: {frag.id}, 原子数: {frag.atom_count}, 键数: {frag.bond_count}")

# 2. 生成单个实键片段
single_bond_frag = chemdraw.generate_bond(bond_type="single", length=42.0)

# 3. 序列化为 JSON 传递给 AI 模型或网络服务
json_data = frag.to_json()
print("JSON 片段传输格式:\n", json_data)

# 4. 从 AI 模型生成的 JSON 重建片段
ai_frag = chemdraw.StructureFragment.from_json(json_data)
```

---

## 2. Primitive 2: 画布融合原语 (`place_structure`)

### 核心特性
- **目标感知吸附 (Target-Aware Snapping)**：
  - `at=(x, y)`：在空白区域以指定锚点与旋转角度安放。
  - `on_atom=atom_id`：自动计算空间最优价键开阔角，执行分支生长或螺环接枝（Spiro Fusion）。
  - `on_bond=bond_id`：自动重编号、坐标缩放并完成化学键稠环并环（Fused Ring）。
- **碰撞检测与芳香性保持**：自动处理公共键的键级升级（例如单键升级为双键）。

### 代码范例：三环连续拼接（蒽分子合成）

```python
import chemdraw

mol = chemdraw.Molecule()

# 步骤 1: 离散生成一个苯环片段
benzene_frag = chemdraw.generate_structure("ring_benzene")

# 步骤 2: 放置基底环 (环 1)
r1 = mol.place_structure(benzene_frag, at=(300.0, 300.0))
print(f"环 1 放置耗时: {r1['elapsed_us']:.2f} µs")

# 步骤 3: 选定外侧键，并入第二个苯环 (萘)
outer_bond_1 = r1["new_bond_ids"][1]
r2 = mol.place_structure(benzene_frag, on_bond=outer_bond_1)
print(f"环 2 并环耗时: {r2['elapsed_us']:.2f} µs")

# 步骤 4: 选定萘的外侧键，并入第三个苯环 (蒽)
outer_bond_2 = r2["new_bond_ids"][-1]
r3 = mol.place_structure(benzene_frag, on_bond=outer_bond_2)
print(f"环 3 并环耗时: {r3['elapsed_us']:.2f} µs")

print("最终产物 SMILES:", mol.to_smiles())
# 输出: C(=C(=C(=CC=C1)C=CC=C=2C=CC=C3)(=C)C)C
```

---

## 3. 对接大模型 AI 智能生成的标准流程

在大模型驱动化学结构自动生成的典型场景中：

```python
# 伪代码：AI Agent 生成结构流水线
async def ai_draw_substituent(user_prompt: str, target_atom_id: int):
    # 1. LLM 决定生成何种基团片段或给出结构拓扑 JSON
    ai_response = await call_llm(user_prompt) 
    # 例如 LLM 选择生成 "template_tertbutyl" 或直接生成自定义 JSON

    if ai_response.is_preset_tool:
        frag = chemdraw.generate_structure(ai_response.tool_id)
    else:
        frag = chemdraw.StructureFragment.from_json(ai_response.fragment_json)

    # 2. 画布融合原语自动完成精准空间角度对齐与拓扑缝合
    client = chemdraw.connect()
    doc = client.active_document
    doc.place_structure(frag, on_atom=target_atom_id)
```
此架构使得 AI 模型无需计算复杂的 2D 画布投影坐标，仅需关注化学拓扑逻辑本身，大幅提升了 AI 驱动生成的可靠性与精准度。
