# ChemDraw CDXML 权威渲染解释器工程规格说明书 (CDXML Rendering Engine Specification)

> **版本**: 1.0.0-AUTHORITATIVE  
> **逆向工程依据**: PerkinElmer ChemDraw (macOS) `ChemDrawBase.framework`, `CoreChemistry.framework` 逆向符号分析，对标其内部 `CwPortBase::RenderPrimitives`、`CwFontMeasurer` 与 `GraphicPrimitive` 架构体系。  
> **设计目标**: 实现 100% 像素级对齐 ChemDraw 官方图形输出，彻底解决文字下标基线错位、键端留白裁剪偏差与非分子富图元几何失真的核心问题。

---

## 一、 系统架构：从 CDXML DOM 到 Render IR

```mermaid
flowchart TD
    CDXML["CDXML 标记输入 (XML DOM)"] --> Parser["CDXML Parser (保留全量样式/魔数/属性)"]
    Parser --> AST["CDXML DOM Tree<br/>(<page>, <fragment>, <n>, <b>, <t>, <arrow>, <graphic>)"]
    
    subgraph CoreEngine["CDXML 权威排版解释器 (CDXML Layout Engine)"]
        DrawSettings["GetDrawSettings 级联上下文<br/>(LineWidth, BoldWidth, MarginWidth, BondSpacing, FontTable)"]
        AST --> DrawSettings
        
        FontMeasurer["CwFontMeasurer (字形度量器)<br/>- CapHeight, Baseline, Descent<br/>- <s> Subscript/Superscript 缩放升降<br/>- Atom Text Margin Box"]
        BondGeometry["Bond Layout (化学键微几何裁切)<br/>- BeginMargin / EndMargin 动态计算<br/>- DoublePosition (Left/Right/Center) 对齐<br/>- Wedge/Hash 梯形与齿形分布"]
        VectorGeometry["Vector Layout (非分子几何图元)<br/>- ArrowHead (Solid, Hollow, Fishhook, Retro)<br/>- Arc / Spline 贝塞尔控制点平滑<br/>- Bracket 括号边缘几何"]
        
        DrawSettings --> FontMeasurer
        DrawSettings --> BondGeometry
        DrawSettings --> VectorGeometry
        
        FontMeasurer --> Builder["Render IR 生成器"]
        BondGeometry --> Builder
        VectorGeometry --> Builder
        
        Builder --> IR["GraphicPrimitive 统一渲染中间表示 (Render IR)"]
    end
    
    IR --> SVG["SVG / PNG Export Engine (tests/golden)"]
    IR --> Canvas["Canvas2D / WebGPU 实时视口"]
```

---

## 二、 核心绘图参数级联规范 (Drawing Settings Cascade)

ChemDraw 内部通过 `GetDrawSettings` 收集从文档根节点、页面、片段到独立图元的继承样式：

| 属性名称 (CDXML Attribute) | 默认标准值 (ACS 1996) | 几何意义与渲染计算规则 |
| :--- | :--- | :--- |
| `LineWidth` | `0.6 pt` (`0.8 px`) | 单键、细线、文本边框的画笔宽度 |
| `BoldWidth` | `2.0 pt` (`2.67 px`) | 粗键、加粗线段与双键重叠描边宽度 |
| `BondLength` | `14.4 pt` (`19.2 px`) | 标准单键参考长度 |
| `BondSpacing` | `18%` of BondLength | 双键与三键之间的平行线段间距 (Offset distance) |
| `MarginWidth` | `1.6 pt` (`2.13 px`) | 原子字符与化学键端点之间的最小安全留白 (Atom Margin) |
| `HashSpacing` | `2.5 pt` (`3.33 px`) | 虚线键与立体 Hash 键的齿痕间隔 |
| `ChainAngle` | `120.0°` | 链状分子的默认折线夹角 |

---

## 三、 文字与富文本内联排版引擎 (`<t>`, `<s>`)

逆向证实，ChemDraw 文本渲染由 `CwFontMeasurerMac`（基于 macOS CoreText / FreeType）驱动，严格遵循以下基线度量：

### 3.1 化学分子式上下标升降算法
在 `<t>` 内部的 `<s>`（Style Run）标签中：
- **普通文本 (Normal)**：
  - 字号：$S$（默认 10 pt）
  - 基线偏移：$Y_{\text{base}} = 0$
- **下标 (Subscript, `face="96"`)**：
  - 缩放字号：$S_{\text{sub}} = S \times 0.80$
  - 基线下降：$\Delta Y_{\text{sub}} = + (S \times 0.25 \sim 0.33)$
- **上标 (Superscript, `face="48"`)**：
  - 缩放字号：$S_{\text{sup}} = S \times 0.80$
  - 基线上升：$\Delta Y_{\text{sup}} = - (S \times 0.38 \sim 0.42)$

### 3.2 原子文字包围盒与留白裁切 (Text Clipping Margin Box)
当化学键连接到带有文本标签的原子（如 `OH`, `COOH`, `NH2`）时：
1. 计算文本在原子中心位置的真实包围盒 $R_{\text{text}} = [x_{\min}, y_{\min}, x_{\max}, y_{\max}]$；
2. 依据 `MarginWidth` 将包围盒向四周膨胀：
   $$R_{\text{margin}} = \text{inflate}(R_{\text{text}}, \text{MarginWidth})$$
3. 化学键端点不得落在原子坐标点上，必须与 $R_{\text{margin}}$ 矩形求交，截断在包围盒边缘外侧。

---

## 四、 化学键微几何与端点裁切规范 (`<b>`)

### 4.1 键端留白裁剪公式
每个键具有起始原子 $A$（坐标 $P_A$）和终止原子 $B$（坐标 $P_B$）：
- 键向量：$\vec{v} = P_B - P_A$，单位方向向量 $\vec{u} = \frac{\vec{v}}{\|\vec{v}\|}$；
- 起点修正：$P'_A = P_A + \vec{u} \times \text{BeginMargin}$；
- 终点修正：$P'_B = P_B - \vec{u} \times \text{EndMargin}$；
- 若原子是空原子（隐式碳原子且无文本标签），则对应 Margin 设为 $0$。

### 4.2 双键与三键对齐 (`DoublePosition`)
- `DoublePosition="Center"`：关于主轴对称偏移，两条线段分别位于 $\pm \frac{\text{BondSpacing}}{2}$；
- `DoublePosition="Right"` / `"Left"`：主线段保持在原子中心连线上，附属线段向指定侧偏移 $\text{BondSpacing}$，且附属线段两端向内各缩进 $\text{LineWidth} \times 1.5$。

### 4.3 楔形与虚线立体键
- **实心楔形键 (WedgeBegin / WedgeEnd)**：从尖端（宽度 $\text{LineWidth}$）渐变展开为底端（宽度 $\text{BoldWidth} \times 1.6$）的对称多边形。
- **虚线立体键 (Hash)**：沿轴向生成垂直于轴线的小短横线，齿线宽度从 $\text{LineWidth}$ 随距离线性展开至底端宽度，短线间距固定为 `HashSpacing`。

---

## 五、 反应图元与几何曲线解释规范 (`<arrow>`, `<graphic>`, `<bracket>`)

### 5.1 反应箭头几何 (`CDArrow`)
- **箭头类型**：
  - `Solid`（普通实心箭头）：等腰三角形，底宽 $W = \text{HeadSize} \times 0.6$，高 $H = \text{HeadSize}$；
  - `Hollow`（空心大箭头）：由多边形轮廓构成的描边箭头；
  - `Equilibrium` / `Resonance`（平衡与共振双向箭头）：双线并行，两端各带有半边鱼钩尖端（Half-Head）；
  - `Retrosynthetic`（逆合成双线开阔箭头）：空心双线矩形 + 大张角三角形。
- **弧线箭头 (Curved Arrow)**：CDXML 使用 3 点或 4 点贝塞尔曲线（`CurvePoints`），箭头端点根据切线方向计算旋转角 $\theta = \arctan2(dy, dx)$。

### 5.2 聚合物与电荷括号 (`<bracket>`)
- 包含 `Square`（方括号）、`Round`（圆括号）、`Curly`（花括号）；
- 必须支持内嵌文本标注（如聚合度标号 $n$、电荷 $+2$），标号基线自动吸附于右下角端点旁侧。

---

## 六、 渲染中间表示 (Render IR) 数据结构定义

在 Rust 中实现专用的纯渲染图元 IR，彻底与 `Molecule` 解耦：

```rust
pub enum GraphicPrimitive {
    /// 直线线段 (单键、多重键分段、括号主轴)
    Line {
        start: [f32; 2],
        end: [f32; 2],
        width: f32,
        color: String,
        cap: LineCap, // Round | Square | Flat
    },
    /// 填充多边形 (楔形键、实心箭头、闭合环多边形)
    Polygon {
        points: Vec<[f32; 2]>,
        fill_color: String,
    },
    /// 连续贝塞尔曲线 (圆弧箭头、波浪键、柔性曲线)
    BezierCurve {
        points: Vec<[f32; 2]>,
        width: f32,
        color: String,
        is_closed: bool,
    },
    /// 精确字形富文本段 (原子标签、注释、分子式)
    TextRun {
        text: String,
        origin: [f32; 2],
        font_family: String,
        font_size: f32,
        color: String,
        bold: bool,
        italic: bool,
        baseline_offset: f32, // 用于精准控制上下标升降
    },
}
```

---

## 七、 实施与回归验证路线

1. **Phase 1: Render IR 模块建立**：在 `crates/chemdraw-formats` 中实现 `GraphicPrimitive` 与微几何排版计算模块。
2. **Phase 2: 优先攻克文字下标与原子留白**：替换现有粗糙的文字宽度估算，运行 `pnpm test:golden` 监控文字密集型图纸（如 `Codon Triplets`, `Peptides`）的相似度跃升。
3. **Phase 3: 双键与多重键对齐修正**：全面纠正双键长短与重叠偏移。
4. **Phase 4: 水位线持续拉升**：每完成一个模块优化，触发 `pnpm test:golden:update` 锁死新高水准，直至全量图纸达成 95%+ 像素级还原！
