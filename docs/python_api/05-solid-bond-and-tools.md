# 05. 实键 (Solid Bond) 与多重键 (Multiple Bonds) 工具套件

## 1. Solid Bond（实键工具）工业级交互规范

ChemDraw-RS 严格遵照 PerkinElmer ChemDraw 26 的黄金交互标准实现了 Solid Bond（单键/实键）工具：

```
                    Solid Bond 交互决策树
                             │
            ┌────────────────┼────────────────┐
            ▼                ▼                ▼
       点击空白空间       点击已有原子       点击已有化学键
            │                │                │
            ▼                ▼                ▼
     生成 42px C-C 键   计算空间最优开阔角   循环切换键型
                       生长新键与端基原子  Single -> Double -> Triple
```

### 1. 点击空白空间 (Click BlankSpace)
以鼠标点击点为第一原子 $A_0(x, y)$，沿标准绘图角度生成相距 $42.0 \text{ px}$ 的第二原子 $A_1$，并建立 Single 单键。

### 2. 点击已有原子 (Click Atom: Sprout Bond)
根据相连现有化学键的几何夹角，自动运用 **sp2/sp3 最优开阔角预测算法**：
- **0 键 (孤立原子)**：向右上方 $30^\circ$ 生长。
- **1 键 (端基)**：沿锯齿交替方向以 $120^\circ$ 夹角生长。
- **2 键 (折线顶点)**：沿两键夹角的外侧平分线向外对称生长。
- **3 键或以上**：寻找最大空间角间隙并沿角平分线生长。

### 3. 拖拽拉伸绘制 (Drag with Angle & Length Snap)
- **15° 标尺角度吸附**：靠近 $0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ, 120^\circ$ 等标准角度时自动平滑吸附。
- **42px 键长吸附**：拉伸距离在 $42.0 \pm 8.0 \text{ px}$ 范围时自动吸附至标准键长。

---

## 2. Multiple Bonds（多重键工具套件：12 种化学键）

ChemTool 的多重键工具直接逆向对齐 ChemDraw 经典 3×4 矩阵布局：

```
+--------------------+--------------------+--------------------+--------------------+
| 1. Double Bond     | 2. Dashed Double   | 3. Double Either   | 4. Triple Bond     |
|    双键            |    虚线双键        |    顺反未知双键    |    三键            |
+--------------------+--------------------+--------------------+--------------------+
| 5. Bold Double     | 6. Double Dashed   | 7. Dative Bond     | 8. Quadruple Bond  |
|    加粗双键        |    互变异构双键    |    配位配体键      |    四键            |
+--------------------+--------------------+--------------------+--------------------+
| 9. Any Bond        | 10. Single/Double  | 11. Single/Aromat  | 12. Double/Aromat  |
|    任意查询键      |    单键或双键      |    单键或芳香键    |    双键或芳香键    |
+--------------------+--------------------+--------------------+--------------------+
```

### 12 种多重键工具规格表

| 序号 | 工具 ID | 官方名称 | CDXML Order | CDXML Display | 说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `bond_double` | Double Bond | `2` | *(None)* | 标准共价双键，支持居中与单侧偏移切换 |
| 2 | `bond_dashed_double` | Dashed Double Bond | `2` | `Dash` | 虚线双键，单侧或主辅线呈虚线 |
| 3 | `bond_double_either` | Double Either Bond | `2` | `DoubleEither` | 顺反未知双键 (交叉或波浪双键) |
| 4 | `bond_triple` | Triple Bond | `3` | *(None)* | 标准三键 (炔烃或氰基) |
| 5 | `bond_bold_double` | Bold Double Bond | `2` | `Bold` | 加粗笔触双键 |
| 6 | `bond_double_dashed` | Double Dashed Bond | `2` | `DoubleDashed` | 双虚线键 (互变异构体) |
| 7 | `bond_dative` | Dative Bond | `1` | `Dative` | 配位键 (带方向指示箭头) |
| 8 | `bond_quadruple` | Quadruple Bond | `4` | *(None)* | 金属-金属四重共价键 |
| 9 | `bond_any` | Any Bond | `any` | `Any` | 查询用任意键 |
| 10 | `bond_single_or_double` | Single or Double | `single or double` | *(None)* | 查询键：单键或双键 |
| 11 | `bond_single_or_aromatic` | Single or Aromatic | `single or aromatic`| *(None)* | 查询键：单键或芳香键 |
| 12 | `bond_double_or_aromatic` | Double or Aromatic | `double or aromatic`| *(None)* | 查询键：双键或芳香键 |

### 交互特性
1. **左键点击主工具展开 3×4 矩阵**：点击主工具图标立即弹出 3 行 4 列浮动菜单，选择任一工具后主按钮图标更新为该工具的 SVG 矢量图标。
2. **点击已有化学键 (Click Existing Bond)**：
   - 若原键与所选键型不同，直接将其转换为选中的多重键（如将单键升级为三键或加粗双键）。
   - 若原键已为双键且再次点击，自动循环切换双键侧向位置：`居中 (Center) -> 右偏 (Right) -> 左偏 (Left) -> 恢复默认`。
3. **点击原子生长 (Sprout Multiple Bond)**：沿化学开阔角向外生长指定多重键与末端碳原子。

---

## 3. Dotted & Dashed Bonds（点线氢键与虚线键套件：1×2 矩阵）

ChemTool 的点线氢键与虚线键工具直接逆向对齐 ChemDraw `DottedDashedToolBarID` 的 1×2 水平矩阵布局：

```
+------------------------------------+------------------------------------+
| 1. Dotted Bond (Hydrogen Bond)     | 2. Dashed Bond                     |
|    点线氢键 (`Main_Dotted_Bond`)   |    普通虚线键 (`Main_Dashed_Bond`) |
+------------------------------------+------------------------------------+
```

### 两种化学键规格表

| 序号 | 工具 ID | 官方名称 | CDXML 属性 | 说明 |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `bond_dotted` | Dotted Hydrogen Bond | `Order="1" Display="Dash" Display2="Dot"` (或 `Display="Dot"`) | 氢键点线，沿两原子连线均匀渲染圆形点阵 |
| 2 | `bond_dashed` | Dashed Bond | `Order="1" Display="Dash"` | 普通单虚线键 (配向未知或部分键合) |

### 交互特性
1. **左键点击主工具展开 1×2 矩阵**：点击主工具图标立即弹出 1 行 2 列的紧凑浮动菜单，选择任一工具后主按钮图标更新为该工具的 SVG 矢量图标。
2. **点击已有化学键 (Click Existing Bond)**：直接将原键转换为所选的点线氢键或普通虚线键。
3. **点击原子生长 (Sprout Bond)**：沿化学开阔角向外生长点线键或虚线键及末端碳原子。
4. **空白拖拽拉伸 (Drag Placement)**：在空白画布拖拽支持 15° 极坐标标尺吸附与标准 42px 键长吸附。

## 4. Hashed Bonds & Hashed Wedged Bonds（平行动力虚线键与立体楔形虚键）

ChemTool 的虚线化学键独立工具直接逆向对齐 ChemDraw 主工具栏的第 6 列与第 7 列独立按钮规范：

```
+------------------------------------------+------------------------------------------+
| Col 6 Row 1: HashedBond_ButtonID         | Col 7 Row 1: HashedWedgedBond_ButtonID   |
| Hashed Bond (平行动力虚线键)            | Hashed Wedged Bond (背向立体楔形虚键)     |
| 快捷键: [Shift+H]                        | 快捷键: [H] 或 [Shift+W]                 |
| CDXML: Display="Hash"                    | CDXML: Display="WedgedHashBegin/End"     |
+------------------------------------------+------------------------------------------+
```

### 两种化学键规格表

| 序号 | 工具 ID | 官方名称 | 快捷键 | CDXML 属性 | 说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `bond_hashed` | Hashed Bond (Parallel) | `Shift+H` | `Order="1" Display="Hash"` | 平行动力虚线键，沿键轴渲染互相平行的等长短横杠 |
| 2 | `bond_hashed_wedged` | Hashed Wedged Bond | `H` 或 `Shift+W` | `Order="1" Display="WedgedHashBegin"` (反向为 `WedgedHashEnd`) | 背向立体楔形虚键，沿键轴渲染由窄至宽梯形短横杠，表示背向纸面下方的立体共价键 |

### 交互特性
1. **独立主按钮**：第 6 列与第 7 列均为顶级独立按钮，与 ChemDraw 原生工具栏布局 100% 对齐。
2. **立体朝向翻转 (Click to Flip)**：使用 `bond_hashed_wedged` 再次点击已有该立体虚键时，自动触发宽窄朝向翻转（`WedgedHashBegin` ↔ `WedgedHashEnd`）。
3. **原生悬停热键 (Hover Hotkeys)**：鼠标悬停在画布任意化学键上方时，按 `[Shift+H]` 即时转换为平行虚线键；按 `[H]` 或 `[Shift+W]` 即时转换为立体楔形虚键（重复按翻转宽窄方向）。
4. **空白拖拽拉伸 (Drag Placement)**：按下点为窄端起点，拖拽释放点为宽端终点，支持 15° 极坐标标尺吸附与标准 42px 键长吸附。

---

## 5. Bold Bonds & Wedged Bonds（加粗共价键与朝向立体楔形键）

ChemTool 的加粗共价键与朝向立体楔形键独立工具直接逆向对齐 ChemDraw 主工具栏的第 8 列与第 9 列独立按钮规范：

```
+------------------------------------------+------------------------------------------+
| Col 8 Row 1: BoldBond_ButtonID           | Col 9 Row 1: WedgedBond_ButtonID         |
| Bold Bond (加粗共价键)                   | Wedged Bond (朝向立体楔形键)             |
| 快捷键: [B]                              | 快捷键: [W]                              |
| CDXML: Order="1" Display="Bold"          | CDXML: Order="1" Display="WedgeBegin"    |
+------------------------------------------+------------------------------------------+
```

### 两种化学键规格表

| 序号 | 工具 ID | 官方名称 | 快捷键 | CDXML 属性 | 说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `bond_bold` | Bold Bond | `B` | `Order="1" Display="Bold"` | 加粗笔触共价单键，用于突出特定主链或展示空间骨架立体层次 |
| 2 | `bond_wedged` | Wedged Bond | `W` | `Order="1" Display="WedgeBegin"` (反向为 `WedgeEnd`) | 朝向立体楔形键，由实心填充三角形构成，表示伸出纸面向前的立体共价键 |

### 交互特性
1. **独立主按钮**：第 8 列与第 9 列均为顶级独立按钮，与 ChemDraw 原生工具栏布局 100% 对齐。
2. **立体朝向翻转 (Click to Flip)**：使用 `bond_wedged` 再次点击已有朝向立体楔形键时，自动触发宽窄朝向翻转（`WedgeBegin` ↔ `WedgeEnd`）。
3. **原生悬停热键 (Hover Hotkeys)**：鼠标悬停在画布任意化学键上方时，按 `[B]` 即时转换为加粗共价键；按 `[W]` 即时转换为朝向立体楔形键（重复按 `[W]` 翻转朝向）。
4. **空白拖拽拉伸 (Drag Placement)**：按下点为窄端起点，拖拽释放点为宽端终点，支持 15° 极坐标标尺吸附与标准 42px 键长吸附。

---

## 6. Hollow Wedged Bonds & Wavy Bonds（空心楔形键与波浪键）

ChemTool 的空心楔形键与波浪键独立工具直接逆向对齐 ChemDraw 主工具栏的第 10 列与第 11 列独立按钮规范：

```
+------------------------------------------+------------------------------------------+
| Col 10 Row 1: HollowWedgedBond_ButtonID  | Col 11 Row 1: WavyBond_ButtonID          |
| Hollow Wedged Bond (空心楔形键)          | Wavy Bond (波浪键 / 立体未定未知键)      |
| 快捷键: 无默认单键 (工具箱点击切换)       | 快捷键: [Y]                              |
| CDXML: Order="1" Display="HollowWedgeBegin" | CDXML: Order="1" Display="Wavy"        |
+------------------------------------------+------------------------------------------+
```

### 两种化学键规格表

| 序号 | 工具 ID | 官方名称 | 快捷键 | CDXML 属性 | 说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `bond_hollow_wedge` | Hollow Wedged Bond | 无默认 | `Order="1" Display="HollowWedgeBegin"` (反向为 `HollowWedgeEnd`) | 空心楔形立体键，用于指示特定相对立体化学（空心三角形轮廓） |
| 2 | `bond_wavy` | Wavy Bond | `Y` | `Order="1" Display="Wavy"` | 波浪共价键，表示立体构型未定、顺反异构混合物或无极性共价键 |

### 交互特性
1. **独立主按钮**：第 10 列与第 11 列均为顶级独立按钮，与 ChemDraw 原生工具栏布局 100% 对齐。
2. **立体朝向翻转 (Click to Flip)**：使用 `bond_hollow_wedge` 再次点击已有空心楔形键时，自动触发宽窄朝向翻转（`HollowWedgeBegin` ↔ `HollowWedgeEnd`）。
3. **波浪键幂等保持 (Idempotent)**：使用 `bond_wavy` 点击已有波浪键时保持为波浪键，点击其他键型转换为波浪键。
4. **原生悬停热键 (Hover Hotkeys)**：鼠标悬停在画布任意化学键上方时，按 `[Y]` 即时转换为波浪键。
5. **空白拖拽拉伸 (Drag Placement)**：按下点为窄端起点，拖拽释放点为宽端终点，支持 15° 极坐标标尺吸附与标准 42px 键长吸附。

---

## 7. Python 双原语调用示例

### 原语 1：离散生成不挂载画布的化学键片段
```python
import chemdraw

# 生成氢键点线片段 (Primitive 1)
dotted_frag = chemdraw.generate_bond("dotted", length=42.0)
print(dotted_frag)  # <chemdraw.StructureFragment id='bond_dotted' atoms=2 bonds=1>

# 生成平行动力虚线键片段
hash_frag = chemdraw.generate_bond("hashed", length=42.0)
print(hash_frag)  # <chemdraw.StructureFragment id='bond_hashed' atoms=2 bonds=1>

# 生成背向立体楔形虚键片段（默认起点为窄端）
wedged_hash_frag = chemdraw.generate_bond("hashed_wedged", length=42.0, reverse=False)

# 生成加粗共价单键片段
bold_frag = chemdraw.generate_bond("bold", length=42.0)
print(bold_frag)  # <chemdraw.StructureFragment id='bond_bold' atoms=2 bonds=1>

# 生成朝向立体楔形键片段（默认起点为窄端）
wedged_frag = chemdraw.generate_bond("wedged", length=42.0, reverse=False)

# 生成反向朝向立体楔形键片段（起点为宽端）
rev_wedged_frag = chemdraw.generate_bond("wedged", length=42.0, reverse=True)

# 生成空心楔形键片段（默认起点为窄端）
hollow_wedge_frag = chemdraw.generate_bond("hollow_wedge", length=42.0, reverse=False)

# 生成反向空心楔形键片段（起点为宽端）
rev_hollow_wedge_frag = chemdraw.generate_bond("hollow_wedge", length=42.0, reverse=True)

# 生成波浪键片段
wavy_frag = chemdraw.generate_bond("wavy", length=42.0)
print(wavy_frag)  # <chemdraw.StructureFragment id='bond_wavy' atoms=2 bonds=1>
```

### 原语 2：将片段放置或融合到分子/桌面画布
```python
import chemdraw

# 方式 A：纯内存分子操作
mol = chemdraw.Molecule()
res1 = mol.place_structure(hollow_wedge_frag, at=(200.0, 200.0))
bond_id = res1['new_bond_ids'][0]

# 翻转立体化学朝向
mol.flip_bond(bond_id)

# 方式 B：桌面画布实时联动
client = chemdraw.connect()
doc = client.active_document

# 在画布空白处放置空心楔形键
doc.place_structure(hollow_wedge_frag, at=(350.0, 250.0))

# 翻转画布上指定键的立体朝向
doc.flip_bond(bond_id)

# 点击已有化学键转换为波浪键
doc.apply_structure("bond_wavy", on_bond=bond_id)
```

---

## 7. 数据表格与碳链工具 (Table & Chain Tools)

### 7.1 功能与逆向规范对齐
按照 ChemDraw 官方规范（参考 `Main_Toolbar.xml`、`Chain_Toolbar.xml` 与 `Tables.htm`）：
1. **Table Tool (数据与物料表格绘制, Col 12 Row 1)**：
   - ChemDraw 独立图元工具（`Table_ButtonID`）。
   - 单击模式：弹出轻量级交互框设置行数与列数（默认 2×2，支持 Enter 确认、Esc 取消）。
   - 拖拽模式：按住鼠标左键拖拽即时绘制网格边界虚线框，释放后按比例生成单元格边框线。
   - 原生序列化：输出符合 ChemDraw 原生规范的 `<table><page BoundsInParent="..."><border Side="top|bottom|left|right" LineWidth="0.60"/>...</page></table>` 结构。
2. **Chain Tools (碳链工具套件, Col 13 Row 1)**：
   - ChemDraw 1×2 水平子工具栏（`ChainToolBarID`），包含：
     - `chain_acyclic` (无环烷烃锯齿链，快捷键 `Shift+X`，ACS 120° 锯齿链角 ±30° 交替)。
     - `chain_snaking` (蛇形弯曲长链，每 6 个碳原子作 120° U 型弯折)。
   - 双模交互：单击空白处或原子弹出 Popover 输入碳原子数（默认 6）；拖拽时以 42px 键长和 15° 步长连续动态延伸链键。

### 7.2 Python API 使用范例

#### 1. 创建物料与反应数据表格
```python
import chemdraw

# 纯内存分子模式
mol = chemdraw.Molecule()
table_id = mol.add_table(bounds=(50.0, 50.0, 250.0, 150.0), rows=3, cols=4, stroke_width=1.0)
print(f"创建表格 ID: {table_id}")

# 导出为包含 ChemDraw <table> 的标准 CDXML
cdxml = mol.to_cdxml()
# 导出为高分辨率 SVG 预览
svg = mol.to_svg()

# 桌面画布联动模式
client = chemdraw.connect()
doc = client.active_document
doc.add_table(bounds=(100.0, 100.0, 340.0, 220.0), rows=4, cols=3)
```

#### 2. 生成饱和烷烃与蛇形长链 (Two-Primitive 架构)
```python
import chemdraw

# 原语 1：离散生成任意长度碳链片段
acyclic_6 = chemdraw.generate_structure("chain_acyclic", bond_length=42.0)
print(acyclic_6)  # <chemdraw.StructureFragment id='chain_acyclic' atoms=6 bonds=5>

acyclic_10 = chemdraw.generate_structure("chain_acyclic:10", bond_length=42.0)
print(acyclic_10.atom_count)  # 10 个碳原子

snaking_12 = chemdraw.generate_structure("chain_snaking:12", bond_length=42.0)
print(snaking_12.atom_count)  # 12 个碳原子（蛇形 U-Turn 排布）

# 原语 2：在空白处或原子接枝放置碳链
mol = chemdraw.Molecule()
# 空白处放置己烷
res = mol.place_structure(acyclic_6, at=(150.0, 200.0))
first_atom = res['new_atom_ids'][0]

# 将蛇形长链接枝在分子指定原子上
mol.apply_structure("chain_snaking:12", on_atom=first_atom)

# 桌面画布实时操作
doc = chemdraw.connect().active_document
doc.apply_structure("chain_acyclic:8", at=(300.0, 300.0))
```

---

## 8. 全量结构与模板工具汇总表 (53 种)

通过 `chemdraw.list_structure_tools()` 查询：

### 1. 实键、点线键、虚线键、加粗键、立体键与多重键 (21 种)
- `bond_solid`: 单键 / 实键
- `bond_dotted`: 点线氢键 (Hydrogen Bond)
- `bond_dashed`: 普通虚线键 (Dashed Bond)
- `bond_hashed`: 平行动力虚线键 (Hashed Bond Parallel)
- `bond_hashed_wedged`: 背向立体楔形虚键 (Hashed Wedged Bond)
- `bond_bold`: 加粗共价键 (Bold Bond)
- `bond_wedged`: 朝向立体楔形键 (Wedged Bond)
- `bond_hollow_wedge`: 空心楔形键 (Hollow Wedged Bond)
- `bond_wavy`: 波浪键 / 立体未定键 (Wavy Bond)
- `bond_double`: 双键
- `bond_dashed_double`: 虚线双键
- `bond_double_either`: 顺反未知双键
- `bond_triple`: 三键
- `bond_bold_double`: 加粗双键
- `bond_double_dashed`: 互变异构双虚线键
- `bond_dative`: 配位配体键
- `bond_quadruple`: 四键
- `bond_any`: 任意查询键
- `bond_single_or_double`: 单键或双键查询键
- `bond_single_or_aromatic`: 单键或芳香键查询键
- `bond_double_or_aromatic`: 双键或芳香键查询键

### 2. 规范环系统 (10 种)
- `ring_cyclopropane` ~ `ring_cyclooctane`, `ring_chair_1`, `ring_chair_2`, `ring_cyclopentadiene`, `ring_benzene`

### 3. 饱和碳链与蛇形长链工具 (9 种)
- `chain_acyclic`: 无环烷烃锯齿链 (快捷键 `Shift+X`)
- `chain_zigzag`: 锯齿烷烃链别名
- `chain_snaking`: 蛇形弯曲长链 (每 6 碳 U 型转向)
- `chain_4` ~ `chain_16`: 预制长度饱和碳链

### 4. 复杂多环与生物分子模板 (13 种)
- `template_phenyl`, `template_tertbutyl`, `template_acetyl`, `template_methoxy`, `template_adamantane`, `template_cubane`, `template_norbornane`, `template_steroid_chair`, `template_steroid_flat`, `template_ferrocene`, `template_alanine`, `template_glucose_pyranose`, `template_fullerene_c20`
