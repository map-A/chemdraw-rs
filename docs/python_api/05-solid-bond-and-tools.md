# 05. 实键 (Solid Bond) 与 36 种标准结构工具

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

## 2. 36 种标准结构与模板工具清单

通过 `chemdraw.list_structure_tools()` 可查询所有注册的工具标识：

### 1. 实键与标准键工具
- `bond_solid` / `bond_single`: 单键 / 实键（支持并环与分支生长）

### 2. 规范环系统 (Canonical Rings)
- `ring_cyclopropane`: 环丙烷 (3元环)
- `ring_cyclobutane`: 环丁烷 (4元环)
- `ring_cyclopentyl`: 环戊烷 (5元环)
- `ring_cyclohexane`: 环己烷 (6元环)
- `ring_cycloheptane`: 环庚烷 (7元环)
- `ring_cyclooctane`: 环辛烷 (8元环)
- `ring_chair_1`: 优势椅式环己烷构象 1
- `ring_chair_2`: 优势椅式环己烷构象 2
- `ring_cyclopentadiene`: 环戊二烯
- `ring_benzene`: 芳香苯环

### 3. 饱和碳链工具 (Chains)
- `chain_zigzag`: 标准 6 碳锯齿链
- `chain_snaking`: 蛇形回折碳链
- `chain_4`, `chain_6`, `chain_8`, `chain_10`, `chain_12`, `chain_16`: 指定碳原子数的直链

### 4. 复杂多环与生物分子模板 (Templates)
- `template_phenyl`: 苯基 (-Ph)
- `template_tertbutyl`: 叔丁基 (-tBu)
- `template_acetyl`: 乙酰基 (-Ac)
- `template_methoxy`: 甲氧基 (-OMe)
- `template_adamantane`: 金刚烷（金刚石晶格笼）
- `template_cubane`: 立方烷多面体
- `template_norbornane`: 降冰片烷 (双环[2.2.1]庚烷)
- `template_steroid_chair`: 类固醇母核（椅式构象 ABCD 环）
- `template_steroid_flat`: 类固醇母核（平面投影构象）
- `template_ferrocene`: 二茂铁（三明治金属有机复合物）
- `template_alanine`: 丙氨酸氨基酸模板
- `template_glucose_pyranose`: D-吡喃葡萄糖
- `template_fullerene_c20`: C20 富勒烯笼
