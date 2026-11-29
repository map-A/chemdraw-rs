# ChemDraw 颜色体系设计与规范说明书 (Color System Specification)

## 1. 调色板与索引模型 (Palette & Index Model)

### 1.1 内部颜色槽位分配 (Color Slots)
在 ChemDraw 核心模块 `CoreChemistry` 的 `CDXColorTable` 中，颜色表是动态扩展的 `std::vector<CDXColor>`，每个 `CDXColor` 为 6 字节结构（包含 16 位 Red, Green, Blue）：

| 槽位索引 (Slot Index) | 语义名称 (Semantic Name) | 默认 RGBA 标量 | 16-bit 原始值 | 说明 |
|:---|:---|:---|:---|:---|
| **0** | `Pen / Foreground` | `#000000` (黑) | `0x0000, 0x0000, 0x0000` | 绘图笔刷色，默认前景色 |
| **1** | `Background` | `#ffffff` (白) | `0xffff, 0xffff, 0xffff` | 页面背景色 |
| **2** | `Palette[0]` | 自定义色 1 | 对应 `<color>` #1 | CDXML `<colortable>` 的首个颜色 |
| **3** | `Palette[1]` | 自定义色 2 | 对应 `<color>` #2 | CDXML `<colortable>` 的第 2 个颜色 |
| **k (k ≥ 2)** | `Palette[k-2]` | 自定义色 k-1 | 对应 `<color>` #(k-1) | CDXML `<colortable>` 的第 k-1 个颜色 |

### 1.2 缺省内置调色板 (Default Fallback Palette)
当 CDXML 缺省 `<colortable>` 节点时，ChemDraw 采用标准化学绘图调色板：
- `Slot 0`: `#000000` (Pen/Black)
- `Slot 1`: `#ffffff` (Background/White)
- `Slot 2`: `#ffffff` (White)
- `Slot 3`: `#000000` (Black)
- `Slot 4`: `#ff0000` (Red, 氧原子/高亮)
- `Slot 5`: `#ffff00` (Yellow, 硫原子)
- `Slot 6`: `#00ff00` (Green, 氯原子/芳香族高亮)
- `Slot 7`: `#00ffff` (Cyan)
- `Slot 8`: `#0000ff` (Blue, 氮原子)
- `Slot 9`: `#ff00ff` (Magenta)

---

## 2. CDXML 颜色属性映射规则 (Attribute Mapping Rules)

### 2.1 顶级 CDXML 与 Page 属性
- `<CDXML color="0" bgcolor="1">`：
  - `color`: 全文档默认前景色索引（缺省为 0 / Black）；
  - `bgcolor`: 全文档默认背景色索引（缺省为 1 / White）；若为自定义颜色则索引 $\ge 2$。

### 2.2 图元着色继承与优先级
1. **原子标签 (`<n>`)**：
   - 优先取 `<n color="...">`；
   - 次优先取 `<n highlightColor="...">`（若处于高亮状态）；
   - 再次优先取 `<t color="...">` 或 `<s>` 中的颜色；
   - 缺省时继承前景色 `#000000`。
2. **化学键 (`<b>`)**：
   - 优先取 `highlightColor`；
   - 次优先取 `color`；
   - 缺省时继承前景色 `#000000`。
3. **文本与标题 (`<t>`, `<s>`)**：
   - `<t color="...">` 定义整段基底颜色；
   - `<s color="...">` 定义局部富文本样式跨度的颜色。
4. **几何图形 (`<graphic>`)**：
   - `RectangleType="Plain"` / `OvalType="Circle"`：外框描边为 `color`，无填充；
   - `Filled`：填充色为 `color`，外框描边为 `color`；
   - `Shaded`：外框描边为 `color`，填充色为淡化色 `Fade(color, FadePercent)`。
5. **贝塞尔曲线与生化图形 (`<curve>`, `<bioshape>`)**：
   - `FillType="Solid"`：实体填充 `color`；
   - `FillType="Shaded"`：阴影淡化填充 `Fade(color, FadePercent)`；
   - 闭合囊泡/激酶/受体等生化图形在含有 `FadePercent` 属性时自动应用淡化填充。
6. **环结构高亮 (`ColoredMolecularArea`)**：
   - 由 `BasisObjects` 指定的环化学键构成闭合多边形；
   - 内部按 `bgcolor` 属性填充对应的调色板颜色。

---

## 3. 颜色淡化算法 (Fade & Shading Algorithm)

对于给定 24-bit RGB 颜色 $(R, G, B)$ 及淡化参数 $P$（以千分比或百分比表示，ChemDraw 典型值为 300，即 30%）：

$$t = \text{clamp}\left(\frac{P}{1200.0}, 0.05, 1.0\right)$$

$$R_{\text{fade}} = \text{round}\left(R \times t + 255.0 \times (1.0 - t)\right)$$
$$G_{\text{fade}} = \text{round}\left(G \times t + 255.0 \times (1.0 - t)\right)$$
$$B_{\text{fade}} = \text{round}\left(B \times t + 255.0 \times (1.0 - t)\right)$$

### 典型色彩淡化对照表 ($P = 300$)：
| 原始颜色 (Base Color) | 原始 Hex | 淡化 Hex | 渲染效果 |
|:---|:---|:---|:---|
| 纯蓝 (Blue) | `#0000ff` | `#bfc7ff` | 柔和浅淡蓝（激酶/受体） |
| 纯红 (Red) | `#ff0000` | `#ffbfbf` | 柔和浅粉红（抗原/抑制剂） |
| 纯绿 (Green) | `#00ff00` | `#bfffbf` | 柔和薄荷浅绿 |
| 紫色 (Purple) | `#8a45fa` | `#e2d1fe` | 浅淡丁香紫（DNA/信号转导） |
