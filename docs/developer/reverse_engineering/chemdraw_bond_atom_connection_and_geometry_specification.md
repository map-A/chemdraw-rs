# ChemDraw 键长、键位与原子连接几何学反汇编研究规范
(ChemDraw Bond Length, Position & Atom Connection Geometry Specification)

> **文档状态**：权威规范 (Authoritative Specification)  
> **反汇编目标**：`/Applications/ChemDraw.app/Contents/Frameworks/ChemDrawBase.framework/ChemDrawBase` (Apple Silicon ARM64 & x86_64 Universal)  
> **研究对象**：原子标签连接点计算、键端裁剪、双键/环键几何排列、CDXML 样式参数还原

---

## 1. 概述与核心问题定位 (Executive Summary)

在对比 ChemDraw 原厂导出的 156 个黄金样本（Golden CDXML/PNG）与 ChemDraw-RS 的导出结果时，发现存在以下几何与渲染偏差：
1. **原子连接处键长过长/过短**：带有基团标签（如 `-OMe`、`-AcO`、`-COOCH3`、`-tBu`）的原子，键不是连接在整个标签的外包围盒边界，也不是直接连接在原子的标称坐标 $(x, y)$，导致多字符基团连接严重错位。
2. **裁剪间隙 (Margin) 不一致**：ChemDraw 键端与文字墨迹边缘之间保留严格恒定的空间，而不是简单采用粗糙的矩形 AABB 光线求交。
3. **键粗细、双键间距失真**：ChemDraw 的 CDXML 模板自带全局图形属性（例如 `LineWidth="1"`, `BoldWidth="4"`, `BondSpacing="12"`, `MarginWidth="2"`），以往渲染器使用了硬编码的默认值（`0.6 pt` / `2.0 pt`），导致线宽与间距相差将近一倍。
4. **双键平齐与内缩偏置**：苯环及环内双键的内侧附键未按 $120^\circ$ 夹角的角平分线做修剪（Miter Inset），出现突刺或与相邻键重叠。

通过对 ChemDraw 核心二进制 `ChemDrawBase` 进行深度反汇编与符号调用链路逆向追踪，本规范还原出 ChemDraw 的完整数学模型与算法规则。

---

## 2. 反汇编符号调用链路与寄存器分析 (Disassembly Trace)

### 2.1 核心调用栈拓扑 (Call Graph)

```
CDBond::RecalculateBondEnds() (0x2aae40)
  │
  ├── CDAtom::GetConnectionPointForBond(CDBond const&) (0x24831c)
  │     │
  │     ├── CDAtom::GetBondEndPosition(signed char attachIndex) (0x2484a4)
  │     │     └── CDText::GetCharRect(int charIndex) (0x24855c)
  │     │           └── 计算选中字符 Glyph Bounding Box 的中心 P_attach
  │     │
  │     └── CompBondEnd(...) (0x2bb954)
  │           ├── 10° 正交吸附检查 (|dy/dx| < 0.175 或 |dx/dy| < 0.175)
  │           ├── CDObject::GetPropClipMarginEv() (0x2bbb6c) -> 属性 0x808 (MarginWidth = 2.0 pt)
  │           └── RasterImageMac::GetMaxClipMargin(...) (0x4287f8)
  │                 └── 基于字体点阵 Alpha 通道的圆柱扫掠光线投射 (Capsule Raycast)
  │
  └── CalculateDoubleBondVertices(CDBond const&, ...) (0x0bcecc)
        ├── FindAppendages(...) -> 获取邻接键及环内法向量
        ├── SymmetricalEnd(...) (0xbd264) -> 对称双键计算
        └── FindOneDelta(...) (0x2b9c90) -> 环内双键内缩角平分线修剪 (Miter Trim)
```

---

## 3. 数学模型与算法推导 (Mathematical Formulations)

### 3.1 原子连接点确定 (Attachment Point Resolution: `GetBondEndPosition`)

当原子包含文本标签（如 `OH`、`COOCH3`、`OMe`）时：
1. **连接字符索引判定** (`isValidAtomLabelAttachmentCharacter`):
   - ChemDraw 过滤掉所有数字（`0-9`）、电荷符号（`+`, `-`）、括号（`(`、`)`）以及上标/下标字符。
   - 提取合法元素字符集（Inverted Set of Punctuation & Digits）。
   - 从键来向扫描，命中首个合法字符在富文本中的索引 `attachIndex`。
2. **字符中心定位** (`CDText::GetCharRect`):
   - 设该字符的字形矩形为 $(\text{left}, \text{top}, \text{right}, \text{bottom})$。
   - 键的目标基准点 $\vec{P}_{\text{attach}}$ 位于**该字符的外接矩形几何中心**：
     $$\vec{P}_{\text{attach}} = \left( \frac{\text{left} + \text{right}}{2}, \; \frac{\text{top} + \text{bottom}}{2} \right)$$
   - 若原子无标签，则 $\vec{P}_{\text{attach}} = (x_{\text{atom}}, y_{\text{atom}})$。

### 3.2 10度正交方向吸附 (Orthogonal Snapping Threshold)

在 `CompBondEnd` (地址 `0x2bba5c - 0x2bbaa4`) 中：
常量地址 `0x595688` 存储的双精度浮点数为：
$$\tan(\theta_{\text{snap}}) = 0.175 \quad \Longrightarrow \quad \theta_{\text{snap}} \approx 9.926^\circ \approx 10^\circ$$

- 若 $\left|\frac{dx}{dy}\right| < 0.175$，判定为**纯垂直键**：强制将计算向量的 $dx$ 置为 $0$。
- 若 $\left|\frac{dy}{dx}\right| < 0.175$，判定为**纯水平键**：强制将计算向量的 $dy$ 置为 $0$。
- 否则保留实际斜向向量 $(dx, dy)$。

### 3.3 点阵圆柱扫掠光线投射 (Capsule Raycast: `GetMaxClipMargin`)

在 `RasterImageMac::GetMaxClipMargin` (地址 `0x4287f8`) 中：
- 扫掠半径为：
  $$R_{\text{sweep}} = \text{MarginWidth} + 0.5 \times \text{LineWidth}$$
  其中 `MarginWidth` 默认值为 `2.0 pt`。
- 遍历文字位图的所有像素 $(p_x, p_y)$：
  1. 读取 Alpha 字节：若 $\alpha == 0$ 则跳过。
  2. 计算像素点到键轴线的垂直垂直距离平方：
     $$\text{dist}_{\perp}^2 = \frac{((p_x - a_x) \cdot dy - (p_y - a_y) \cdot dx)^2}{dx^2 + dy^2}$$
  3. 若 $\text{dist}_{\perp}^2 \le R_{\text{sweep}}^2$，计算沿键方向的投影长度：
     $$\text{proj} = \frac{(p_x - a_x) \cdot dx + (p_y - a_y) \cdot dy}{\sqrt{dx^2 + dy^2}}$$
  4. 维护最大投影值：
     $$\text{max\_proj} = \max(\text{max\_proj}, \text{proj})$$

### 3.4 最终端点定位公式 (Final Bond End Formula)

返回到 `CompBondEnd` (地址 `0x2bbba8 - 0x2bbbe0`)：
1. 最小安全距离钳位：
   $$\text{d}_1 = \max(\text{max\_proj}, \; 2.0 \times \text{scale})$$
2. 累加外间隙：
   $$\text{dist}_{\text{final}} = \text{d}_1 + \text{MarginWidth}$$
3. 计算最终裁剪端点：
   $$\vec{P}_{\text{end}} = \vec{P}_{\text{attach}} + \frac{\vec{u}}{\|\vec{u}\|} \times \text{dist}_{\text{final}}$$

---

## 4. 双键与环内键几何修剪 (Double Bond & Ring Geometry)

### 4.1 双键间距与线宽定义 (Document Style Properties)

在 CDXML 标准中，所有黄金样例均包含下列全局属性：
- `LineWidth="1"`: 单键线宽为 $1.0\text{ pt}$（在 300 DPI 下为 $1.0 \times \frac{300}{72} = 4.167\text{ px}$）。
- `BoldWidth="4"`: 粗键线宽为 $4.0\text{ pt}$（在 300 DPI 下为 $16.667\text{ px}$）。
- `BondLength="30"`: 标称键长为 $30.0\text{ pt}$（在 300 DPI 下为 $125.0\text{ px}$）。
- `BondSpacing="12"`: 双键两线中心距为键长的 $12\%$：
  $$\text{spacing} = 30.0\text{ pt} \times 12\% = 3.6\text{ pt} \quad (15.0\text{ px at } 300\text{ DPI})$$
- `MarginWidth="2"`: 键与原子标签间隙为 $2.0\text{ pt}$（$8.333\text{ px}$）。
- `HashSpacing="2.7"`: 虚键线段间距为 $2.7\text{ pt}$（$11.25\text{ px}$）。

### 4.2 双键分类反汇编解析 (`CDBond::CalculateDoubleBondFlags` & `CalculateDoubleBondVertices`)

在 `ChemDrawBase` (源码文件 `CompDouble.cpp`) 反汇编分析中（`0x2a9180` 与 `0x0bcecc`）：
ChemDraw 将双键分为两大几何形态：
1. **对称双键 (Symmetric / Centered Double Bond, flag = 2)**:
   - 包含两条相对于化学键轴线对称偏移的平行线段，各自偏移 $\pm 0.5 \times \text{spacing}$。
   - 两端由 `(anonymous namespace)::SymmetricalEnd` (`0xbda18`) 与连接原子标签的外包围盒边界求交裁剪。
   - **判定条件**：
     - 若 CDXML 显式标记 `DoublePosition="Center"`，强制使用对称双键；
     - 若双键为**开链无环双键 (Acyclic Bond)**，即 `CDBond::IsInRing() == false` 且无显式 `Left`/`Right`，ChemDraw 强制将其归类为对称双键（例如羰基 $C=O$、亚胺 $C=N$ 等）。
2. **不对称/环内双键 (Asymmetric / Cyclic Double Bond, flag = 1)**:
   - 外侧基准线严格沿原子中心连接轴线绘制（并由外接文字框裁剪）。
   - 内侧附属线向**环内法向**偏移 $1.0 \times \text{spacing}$，并在两端进行内缩角平分线修剪。

### 4.3 环内法向量与环多边形质心判定 (Cycle Inward Normal vs Centroid)

#### 历史缺陷与错因分析 (如 `2-6DCZ.cdxml`)
在先前的版本中，环内法向采用简单的“全部相邻原子位置平均”启发式：
$$\vec{N}_{\text{avg}} = \sum_{v \in \text{neighbors}} (P_v - P_{\text{mid}})$$
对于 `2-6DCZ.cdxml` 中的节点 1592-1602（苯环右侧垂直双键）：
- 环内节点 1594、1600 位于左侧 ($x = 70.19 < 96.17$)，水平位移为 $-25.98$；
- 环外取代基（苄基碳 1590 与氯原子 1604）位于右侧 ($x = 122.15 > 96.17$)，水平位移为 $+25.98$；
- 环外与环内的邻居原子水平分量正好相互抵消：
  $$\Delta x = -25.98 - 25.98 + 25.98 + 25.98 = 0.0$$
浮点误差和 tie-break 导致法向量直接反向偏向右侧（环外），从而把双键错误地画在了苯环外侧！同时，开链的羰基 $C=O$（节点 1584-1586）也因为碳原子连接了酯氧与菱形标记，被错误地赋予了假法向量，误当成环内双键处理。

#### 权威算法规则 (BFS Smallest Cycle & Centroid Projection)
ChemDraw 内部在 `BondDrawerCyclic::GenerateBondPartsSelf` (`0x3c8d8c`) 与 `RingFinder::IsBondInRing` 中严格隔离了环骨架与环外取代基：
1. **最小环圈拓扑搜索 (BFS Cycle Detection)**:
   - 针对键 $(u, v)$，在化学拓扑图中屏蔽直接边 $(u, v)$，使用广度优先搜索 (BFS) 寻找从 $v$ 回到 $u$ 的最短路径 $[v, p_1, p_2, \dots, p_k, u]$。
   - 若不存在路径（如 $C=O$），则该键为开链键（Acyclic），严格按对称双键渲染。
   - 若存在路径且环大小 $N \in [3, 8]$，则提取该环多边形的所有环顶点。
2. **多边形质心计算 (Cycle Polygon Centroid)**:
   - 环质心严格由环顶点计算，彻底屏蔽所有环外取代基：
     $$\vec{C}_{\text{cycle}} = \frac{1}{N} \sum_{i=1}^N \vec{P}_{i}$$
3. **向正交法向投影 (Perpendicular Projection)**:
   - 设键向量为 $\vec{u} = \frac{P_v - P_u}{\|P_v - P_u\|}$，顺时针右侧法向量为 $\vec{n}_{\text{right}} = (-u_y, u_x)$。
   - 键中点至环质心向量为 $\vec{V}_{\text{in}} = \vec{C}_{\text{cycle}} - \frac{P_u + P_v}{2}$。
   - 内侧法向量为：
     $$\vec{n}_{\text{in}} = \begin{cases} \vec{n}_{\text{right}}, & \text{若 } \vec{n}_{\text{right}} \cdot \vec{V}_{\text{in}} \ge 0 \\ -\vec{n}_{\text{right}}, & \text{若 } \vec{n}_{\text{right}} \cdot \vec{V}_{\text{in}} < 0 \end{cases}$$

### 4.4 环内双键内缩与角平分线平齐 (Miter Angle Trimming: `FindOneDelta`)

在苯环及六元环体系中，环内双键由一条**外侧基准键**与一条**内侧附属键**构成：
1. **外侧键**：精确连接两个原子的实际端点 $\vec{P}_{\text{end1}} \to \vec{P}_{\text{end2}}$。
2. **内侧键**：向环内法向偏移 $\vec{n} \times \text{spacing}$。
3. **角平分线内缩量**：
   对于标准正六边形（内角 $120^\circ$，半角 $\alpha = 60^\circ$）：
   $$\Delta_{\text{trim}} = \frac{\text{spacing}}{\tan(60^\circ)} = \frac{\text{spacing}}{\sqrt{3}} \approx \text{spacing} \times 0.57735$$
   内侧键两端各缩短 $\Delta_{\text{trim}}$，从而与相邻的单键形成完美的内角平分齐平线，彻底消除悬空与重叠。

### 4.5 环内双键有标签原子端点平齐规则 (`BondDrawerCyclic::GenerateBondPartsSelfEbb`)

反汇编 `BondDrawerCyclic::GenerateBondPartsSelfEbb` (`0x3c8d8c` ~ `0x3c9368`)：
- **无标签骨架顶点**：当环顶点为无文字标签的隐式碳且与相邻环键交汇时，应用角平分线内缩 $\Delta_{\text{trim}}$。
- **有标签原子与外部连接点**：若端点原子存在字符标签（`CDAtom::IsLabeled()` 为真，如 `1-Naph.cdxml` 中苯环内部的 `C` 节点 2958）或属于 `ExternalConnectionPoint`，则该端点**严禁应用修剪**（`trim = 0.0`）。内侧键端点与外侧键一样，在标签边界处齐平截止。
- **效果**：在 `1-Naph` 中，旧算法因误将角平分线修剪作用于带有 `C` 标签的端点，导致内侧双键提前 $9.6\text{ px}$ 截断（只有 104px）；修复为 `trim_end = 0.0` 后，内侧双键延伸至 112px，与 ChemDraw 原厂导出的 113px 完全吻合。

### 4.6 单字符原子径向光线裁剪与斜键长度修复 (`CompBondEnd` & `RasterImageMac::GetMaxClipMargin`)

反汇编 `CompBondEnd` (`0x2bb954` ~ `0x2bbbc0`) 与 `RasterImageMac::GetMaxClipMargin` (`0x4287f8`)：
- **轴对齐矩形 (AABB) 裁剪缺陷**：
  若简单使用文字矩形边界做光线求交，对于 $30^\circ, 45^\circ, 60^\circ$ 的斜向键，射线会交于矩形拐角，使裁剪距离放大约 $1/\cos\theta$（$30^\circ$ 下放大 $1.155$ 倍，$45^\circ$ 下放大 $1.414$ 倍），导致斜向键两端被过度切削 $6\sim 9\text{ px}$（如 `2BZ.cdxml` 中的碳氧单键）。
- **ChemDraw 径向光线裁剪模型**：
  ChemDraw 针对单字符原子字形（`C`, `O`, `N`, `S`, `F` 等近圆形/椭圆字符），直接沿键单位向量 $\vec{u}$ 投射：
  $$d_{\text{ink}}(\vec{u}) = \frac{a \cdot b}{\sqrt{(b \cdot u_x)^2 + (a \cdot u_y)^2}}$$
  $$\vec{P}_{\text{connection}} = \vec{P}_{\text{atom}} + \vec{u} \cdot \left(d_{\text{ink}}(\vec{u}) + \text{MarginWidth}\right)$$
  其中 $a, b$ 为字形半宽与半高。在各向同性情况下退化为圆，各向距离恒等于 $R_{\text{glyph}} + \text{MarginWidth}$。
- **效果**：在 `2BZ` 中，斜向 $30^\circ$ 的 C-O 单键长度从过短的 59px 恢复至 75px（ChemDraw 原厂为 78px），与原厂效果高度一致。

---

## 5. ChemDraw-RS 对齐实现规范 (Implementation Rules)

在 `crates/chemdraw-formats/src/image_export/render.rs` 与 `svg_export.rs` 中：
1. **优先读取文档全局样式**：
   从 `Molecule` 或 CDXML 根节点提取 `LineWidth`、`BoldWidth`、`BondSpacing`、`MarginWidth`。若未指定，采用文档默认值（`1.0 pt` 线宽，`3.6 pt` 双键间距，`2.0 pt` 间隙）。
2. **多字符原子标签连接点校准**：
   针对带有基团标签的原子，通过字形或字母相对偏移定位连接字符中心，而不是直接使用多字符文字框的外包围盒中心。
3. **单字符原子使用径向椭圆/圆周光线裁剪**：
   对于单字符原子（`C`, `O`, `N`, `S` 等），沿键方向投射计算径向字形边界并加上恒定的 `MarginWidth`，避免 AABB 拐角将斜键过度切短。
4. **环内双键内缩条件化**：
   角平分线修剪仅应用于无标签的环内碳顶点；遇到有文字标签的原子或外部连接点时，修剪量置 0，保证内侧键与外侧键齐平截止。
5. **最小环圈拓扑质心法**：
   使用广度优先搜索识别最小环多边形并计算其质心，消除环外取代基对环内法向判定的干扰；无环双键严格默认为对称居中双键。
