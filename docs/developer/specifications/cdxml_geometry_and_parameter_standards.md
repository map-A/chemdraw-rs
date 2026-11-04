# ChemDraw CDXML/CDX 几何与参数计算标准手册 (Geometry & Parameter Specification)

> 本文档基于 ChemDraw 官方 CDX 规范、Octet-Draw 逆向事实及 ChemDraw-RS 实测对齐数据编写。  
> 旨在从根源消除启发式“魔数微调”，为后续所有 CDXML 解析与图元渲染提供确定性的数学依据。

---

## 1. 基础单位体系与坐标换算 (Coordinate & Units)

| 物理量 | CDXML 内部表示 | 换算为点 (pt) | 换算为像素 (300 DPI 导出) |
| :--- | :--- | :--- | :--- |
| **坐标点 (Point2D / Point3D)** | `x y` (浮点数) | `x`, `y` pt | $px = (x - \text{min\_x} + \text{pad}) \times \frac{300}{72}$ |
| **线宽属性 (LineWidth)** | 绝对 pt，缺省时继承自文档设置（通常 1.0 pt 或 0.6 pt） | `LineWidth` pt | $px = \text{line\_w} \times \frac{300}{72}$ |
| **箭头尺寸属性 (HeadSize)** | 百分之一点（Hundredths of a point），即 `val / 100` | $L = \text{HeadSize} / 100$ pt | $px = L \times \text{scale}$ |
| **箭头凹槽尺寸 (ArrowheadCenterSize)** | 百分之一点 | $C = \text{ArrowheadCenterSize} / 100$ pt | 缺省时 $C = L \times 0.875$ (7/8 处) |
| **箭头翼宽 (ArrowheadWidth)** | 百分之一点 | $W = \text{ArrowheadWidth} / 100$ pt | 缺省时 $W = L \times 0.25$ (1/4 处) |
| **双向箭头间距 (ArrowShaftSpacing)** | 百分之一点 | $S = \text{ArrowShaftSpacing} / 100$ pt | 缺省时 $S = L$ |
| **旋转角度 (RotationAngle / AngularSize)** | 十进制度数 (deg) | 逆时针为负，顺时针为正 | 弧度 $\theta = \text{deg} \times \frac{\pi}{180}$ |

---

## 2. 反应箭头几何计算标准 (Reaction Arrow Geometry)

ChemDraw 标准反应箭头三要素计算公式：

$$\text{notch} = L \times 0.875, \quad \text{half\_width} = L \times 0.25$$

### 2.1 调色板预设尺寸对照表 (ChemDraw Palette Presets)
- **Large Arrow (大号箭头)**：`HeadSize = 2250` ($22.5\times$ 线宽)
- **Medium Arrow (中号箭头)**：`HeadSize = 1500` ($15.0\times$ 线宽)
- **Small Arrow (小号箭头 / 弧线箭头)**：`HeadSize = 1000` 或 `800` ($8\sim 10\times$ 线宽)
- **粗箭头 (Bold Arrow)**：上述预设长度与宽度均乘 $2.0$。

### 2.2 箭头多边形闭合顶点 (Arrowhead Polygon Vertices)
设箭头终点为 $\mathbf{P}_2$，单位前进方向为 $\mathbf{u} = (\cos\alpha, \sin\alpha)$，法向量为 $\mathbf{v} = (-\sin\alpha, \cos\alpha)$：
1. **尖端 (Tip)**：$\mathbf{P}_{\text{tip}} = \mathbf{P}_2$
2. **左翼倒钩 (Left Barb)**：$\mathbf{P}_{\text{b1}} = \mathbf{P}_2 - L \cdot \mathbf{u} + W \cdot \mathbf{v}$
3. **中央凹槽 (Notch)**：$\mathbf{P}_{\text{notch}} = \mathbf{P}_2 - C \cdot \mathbf{u}$ （平底箭头时 $C = L$）
4. **右翼倒钩 (Right Barb)**：$\mathbf{P}_{\text{b2}} = \mathbf{P}_2 - L \cdot \mathbf{u} - W \cdot \mathbf{v}$

---

## 3. 质粒环形图几何规范 (Plasmid Map & Regions)

### 3.1 角度裁决优先级 (Angle Determination Priority)
ChemDraw CDXML 中存在两套相互映射但精度不同的参数：
1. **第一优先级（高精度几何，权威来源）**：`<plasmidregion Head3D="..." Tail3D="..." Center3D="...">`
   $$\theta_0 = \text{atan2}(H_y - C_y, H_x - C_x), \quad \theta_1 = \text{atan2}(T_y - C_y, T_x - C_x)$$
2. **第二优先级（碱基对比例，降级备用）**：当缺少 3D 属性时：
   $$\theta_0 = -\frac{\pi}{2} + \frac{\text{RegionStart}}{\text{TotalBP}} \cdot 2\pi, \quad \theta_1 = -\frac{\pi}{2} + \frac{\text{RegionEnd}}{\text{TotalBP}} \cdot 2\pi$$

### 3.2 质粒箭头部倒钩与环带半径 (Plasmid Arrowhead Radii)
设质粒环半径为 $R$，环带宽度为 $S = \text{ArrowShaftSpacing} / 100$：
- **内环半径**：$R_{\text{in}} = R - S / 2$
- **外环半径**：$R_{\text{out}} = R + S / 2$
- **倒钩外突半径**：$R_{\text{barb\_out}} = R_{\text{out}} + W_{\text{barb}}$
- **倒钩内缩半径**：$R_{\text{barb\_in}} = R_{\text{in}} - W_{\text{barb}}$
- **倒钩角跨度**：$d\theta = \frac{L_{\text{head}}}{R}$

---

## 4. 颜色与文字排版规范 (Colors & Typography)

### 4.1 调色板映射 (Palette Lookup)
- 索引 `0`：背景色（默认纯白 `#ffffff`，在导出透明 PNG 时 alpha=0）
- 索引 `1`：前景色（默认纯黑 `#000000`）
- 索引 $2 \sim N$：对应 `<colortable>` 中的 `<color r="..." g="..." b="..."/>`。
- 未标注 `color` 属性的图形、文本或轮廓，统一默认为索引 `1`（`#000000` 纯黑），**严禁**回退至任意灰阶或深蓝色。

### 4.2 文字基线与字距追踪 (Text Baseline & Tracking)
- **基线位置**：ChemDraw CDXML 中 `<t p="x y">` 的 $y$ 为文字的 Baseline 纵坐标。
- **字距微调 (Tracking)**：若 `<t>` 提供 `BoundingBox`，当目标排版宽度与本地字形库自然排版宽度存在亚像素偏差（$< 1.35\times$）时，按多字符均匀分配 Tracking：
  $$\Delta x = \frac{W_{\text{target}} - W_{\text{raw}}}{\text{char\_count} - 1}$$
