# ChemDraw 官方《Document Settings》期刊出版规范与渲染实现规范

> **来源说明**：本文档严格逆向并提取自 ChemDraw 官方内置技术规格指南（`ChemDraw Help: Document Settings / Publishing Documents`）及 `ACS Document 1996.cds` 权威二进制属性定义，作为 chemdraw-rs 渲染管线、拓扑引擎与样式预设的官方对照基准。

---

## 一、官方期刊样式预设矩阵 (Journal Presets Specification)

ChemDraw 针对全球主流化学学术出版物内置了权威的度量衡参数矩阵。所有长度和线宽均定义于 PostScript Points（$1\text{ pt} = \frac{1}{72}\text{ inch}$）：

| 期刊 / 预设模板 | 固定键长 (Bond Length) | 线宽 (Line Width) | 粗键宽 (Bold Width) | 边距/文字留白 (Margin Width) | 虚键间距 (Hash Spacing) | 链夹角 (Chain Angle) | 双键间距 (Bond Spacing) | 原子标签字体 / 字号 | 标题注释字体 / 字号 | 页面尺寸 / 印刷版心 (Drawing Area) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **ACS Document 1996 (JACS 标准)** | **$14.4\text{ pt}$** | **$0.6\text{ pt}$** | **$2.0\text{ pt}$** | **$1.6\text{ pt}$** | **$2.5\text{ pt}$** | **$120^\circ$** | **$18\%$ of length** | Arial, $10\text{ pt}$ | Arial, $10\text{ pt}$ | US Letter, $540 \times 720\text{ pt}$ |
| **Adv. Synth. Catal.** | $17.0\text{ pt}$ | $1.0\text{ pt}$ | $2.0\text{ pt}$ | $1.6\text{ pt}$ | $2.5\text{ pt}$ | $120^\circ$ | $18\%$ of length | Arial, $10\text{ pt}$ | Times New Roman, $12\text{ pt}$ | US Letter, $540 \times 720\text{ pt}$ |
| **J. Chin. Chem. Soc.** | $18.0\text{ pt}$ | $1.0\text{ pt}$ | $2.5\text{ pt}$ | $2.0\text{ pt}$ | $2.5\text{ pt}$ | $120^\circ$ | $20\%$ of length | Arial, $12\text{ pt}$ | Arial, $12\text{ pt}$ | US Letter, $693 \times 918\text{ pt}$ (80% 缩放) |
| **J. Mol. Mod. (1-Col / 2-Col)** | $14.4\text{ pt}$ | $0.6\text{ pt}$ | $2.0\text{ pt}$ | $1.6\text{ pt}$ | $2.5\text{ pt}$ | $120^\circ$ | $18\%$ of length | Times New Roman, $10\text{ pt}$ | Times New Roman, $10\text{ pt}$ | US Letter, $8.5 \times 25.4\text{ cm}$ (1-col) |
| **New Document (ChemDraw 默认标准)** | $30.0\text{ pt}$ | $1.0\text{ pt}$ | $2.0\text{ pt}$ | $2.0\text{ pt}$ | $2.7\text{ pt}$ | $120^\circ$ | $12\%$ of length | Helvetica, $10\text{ pt}$ | Helvetica, $12\text{ pt}$ | US Letter / A4, $7.5 \times 10\text{ in}$ |
| **New Slide (学术汇报幻灯片)** | $30.0\text{ pt}$ | $1.6\text{ pt}$ | $4.0\text{ pt}$ | $2.0\text{ pt}$ | $2.7\text{ pt}$ | $120^\circ$ | $15\%$ of length | Helvetica, $12\text{ pt}$ | Helvetica, $16\text{ pt}$ | US Letter, $7.5 \times 10\text{ in}$ |
| **Phytomedicine** | $20.0\text{ pt}$ | $1.0\text{ pt}$ | $1.33\text{ pt}$ | $1.25\text{ pt}$ | $3.0\text{ pt}$ | $120^\circ$ | $8\%$ of length | Arial, $12\text{ pt}$ | Arial, $12\text{ pt}$ | US Letter, $540 \times 720\text{ pt}$ |
| **RSC (Royal Society of Chem.)** | $0.43\text{ cm}$ ($12.2\text{ pt}$) | $0.016\text{ cm}$ ($0.45\text{ pt}$) | $0.056\text{ cm}$ ($1.59\text{ pt}$) | $0.044\text{ cm}$ ($1.25\text{ pt}$) | $0.062\text{ cm}$ ($1.76\text{ pt}$) | $120^\circ$ | $20\%$ of length | Helvetica, $7\text{ pt}$ | Helvetica, $7\text{ pt}$ | US Letter, $8.9 \times 25.4\text{ cm}$ (单栏) |
| **Science of Synthesis** | $17.0\text{ pt}$ | $0.8\text{ pt}$ | $2.0\text{ pt}$ | $2.25\text{ pt}$ | $2.5\text{ pt}$ | $120^\circ$ | $18\%$ of length | Arial, $10\text{ pt}$ | Arial, $10\text{ pt}$ | A4, $19.79 \times 27.15\text{ cm}$ |
| **SYNTHESIS / SYNLETT** | $17.0\text{ pt}$ | $0.8\text{ pt}$ | $2.0\text{ pt}$ | $1.3\text{ pt}$ | $2.5\text{ pt}$ | $120^\circ$ | $18\%$ of length | Helvetica, $10\text{ pt}$ | Helvetica, $10\text{ pt}$ | A4, $12 \times 26.7\text{ cm}$ |
| **Verlag Helvetica Chimica Acta** | $17.0\text{ pt}$ | $0.54\text{ pt}$ | $2.9\text{ pt}$ | $2.0\text{ pt}$ | $2.0\text{ pt}$ | $120^\circ$ | $14\%$ of length | Helvetica, $10\text{ pt}$ | Helvetica, $12\text{ pt}$ | US Letter, $368 \times 720\text{ pt}$ |
| **Wiley Document** | $17.0\text{ pt}$ | $0.75\text{ pt}$ | $2.6\text{ pt}$ | $2.0\text{ pt}$ | $2.6\text{ pt}$ | $120^\circ$ | $18\%$ of length | Arial, $12\text{ pt}$ | Arial, $12\text{ pt}$ | A4, $19.79 \times 27.15\text{ cm}$ |
| **Dark Mode (深色高反差)** | $0.2\text{ in}$ ($14.4\text{ pt}$) | $0.0223\text{ in}$ ($1.6\text{ pt}$) | $0.0378\text{ in}$ ($2.7\text{ pt}$) | $0.222\text{ in}$ ($16\text{ pt}$) | $0.347\text{ in}$ ($25\text{ pt}$) | $120^\circ$ | $18\%$ of length | Arial, $10\text{ pt}$ | Arial, $10\text{ pt}$ | Letter, $15 \times 20\text{ in}$ |

---

## 二、屏幕显示比例换算 (Screen Pixel Conversion)

在项目渲染引擎中，画布内部采用屏幕物理像素 $\text{px}$ 作为几何基准。为保证在 $100\%$ 缩放下与 ChemDraw 呈现完全一致的物理尺寸，采用 ChemDraw 标准 ACS Document 比例常数：

$$\text{Scale Ratio} = \frac{42.0\text{ px}}{14.4\text{ pt}} \approx 2.9167\text{ px / pt}$$

依据该黄金比例，核心期刊样式的绝对像素换算矩阵如下：

| 参数项 | ACS 1996 理论计算值 | chemdraw-rs 权威标准 | 允许微调公差 |
| :--- | :--- | :--- | :--- |
| **固定单键键长 (Fixed Bond Length)** | $14.4\text{ pt} \times 2.9167 = 42.0\text{ px}$ | **$42.0\text{ px}$** | $\pm 0.0\text{ px}$ |
| **常规线条粗细 (Line Width)** | $0.6\text{ pt} \times 2.9167 = 1.75\text{ px}$ | **$1.8\text{ px}$** | $\pm 0.1\text{ px}$ |
| **粗键宽度 (Bold / Wedge Base)** | $2.0\text{ pt} \times 2.9167 = 5.83\text{ px}$ | **$5.5 \sim 5.8\text{ px}$** | $\pm 0.3\text{ px}$ |
| **双键间距 (Bond Spacing)** | $42.0\text{ px} \times 18\% = 7.56\text{ px}$ | **$18\%$ 键长（最小 $5.5\text{ px}$）** | $\pm 0.2\text{ px}$ |
| **副键端部缩进 (Double Bond Trim)** | 消除端角重合与尖锐刺出 | **$9\%$ 缩进（端部留白）** | $\pm 1\%$ |
| **原子标签字号 (Atom Label)** | $10\text{ pt} \times 1.333 \approx 13.3\text{ px}$ | **$13 \sim 14\text{ px}$ Arial** | $\pm 1\text{ px}$ |

---

## 三、ChemDraw 视觉规范三大黄金定律

### 1. 骨架碳绝对隐形原则 (Zero Vertex Dot for Skeletal Carbons)
- **ChemDraw 行为**：在任何化学环（苯环、环己烷等）或碳链骨架中，**末端或交汇的碳原子顶点绝不存在任何实心圆点、标记或圆盘**。顶点完全由单键/双键的笔触自然相交构成。
- **违规表现**：在每个碳原子处渲染 $3.5\text{ px}$ 黑点，会导致化学分子结构图退化为“网络图论（Graph Theory）节点拓扑图”，引发严重的视觉失真。
- **选中与悬停规范**：只有在用户鼠标移动至原子近旁或框选时，才呈现半透明的外发光 Halo 光圈；常态下碳原子节点半径必须严格为 `0`。

### 2. 双键不对称内侧偏置与端部缩进 (Inward Asymmetric Offset & Trimming)
- **ChemDraw 行为**：
  1. **主键连接**：外侧主键（Main Line）始终严格连接环的两个几何顶点（$p_1 \to p_2$）；
  2. **副键内偏**：副键严格平行且仅向环的中心一侧偏移 $18\%$ 间距（`Left` 或 `Right`，由法向点积向心确定）；
  3. **端部缩进**：副键两端向内各缩进 $9\%$ 键长（Trim），使得副键完全内嵌在环内，两端不与外侧相邻化学键发生穿插、粘连或刺出。
- **违规表现**：居中对称绘制双键（$\pm \text{spacing} / 2$），导致主键离开顶点、副键突出到环外。

### 3. 十大环系统初始基准取向 (Canonical Ring Orientation Table)

通过逆向分析 ChemDraw 26 安装包 `Themes/ChemDraw/Images/Small/` 图标像素级阵列及帮助手册，直接点击画布放置的基准角必须严格遵循：

| 环工具种类 | 顶点数 | ChemDraw 官方几何基准角 | 官方视觉特征 |
| :--- | :--- | :--- | :--- |
| **环丙烷 (Cyclopropane)** | 3 | `base_angle = 0.0 rad` | 顶点正指正东（右侧），左侧垂直边 |
| **环丁烷 (Cyclobutane)** | 4 | `base_angle = -3*PI/4` | 四边与屏幕坐标轴严格水平/垂直正方 |
| **环戊烷 (Cyclopentane)** | 5 | `base_angle = 0.0 rad` | 顶点正指正东（右侧），左侧边严格垂直 |
| **环己烷 (Cyclohexane)** | 6 | `base_angle = -PI/2 rad` | 顶点正指正北（上）与正南（下），左右侧边严格垂直 |
| **环庚烷 (Cycloheptane)** | 7 | `base_angle = -PI/2 rad` | 顶点正指正北（上），底边水平 |
| **环辛烷 (Cyclooctane)** | 8 | `base_angle = PI/8 rad` | 顶边底边水平，左右两边垂直 |
| **环戊二烯 (Cyclopentadiene)** | 5 | `base_angle = -PI/2 rad` | $sp^3$ 饱和亚甲基碳正指正北（上），底边水平，左右两斜边为共轭双键 |
| **苯环 (Benzene)** | 6 | `base_angle = -PI/2 rad` | 顶南顶北顶点，左垂直边与右上、右下三根双键，且全向内侧偏置 |
| **椅式构象 1 (Chair 1)** | 6 | $C_i$ 反演中心点对称 | 严格 $2:1$ 长宽比，3 对严格平行键（左前、前底、右后） |
| **椅式构象 2 (Chair 2)** | 6 | $C_i$ 反演中心点对称 | Chair 1 的严格水平镜像反转（$x \to -x$） |

---

## 四、渲染架构与践行实施指南

在本项目中践行上述期刊规范时，前端与后端严格按照以下职责边界划分：

1. **Rust 后端权威拓扑引擎 (`crates/chemdraw-core/src/ring.rs`)**：
   - 必须全量遵循上述初始基准角及 $C_i$ 反演公式，双键通过计算内侧法向点积自动赋予 `double_position: Some("Left")` 或 `Some("Right")`。
2. **出版级 2D 渲染管线 (`frontend/src/canvas/renderers/renderGenericGraph.ts`)**：
   - 默认采用 ACS Document 1996 参数：线宽 $1.8\text{ px}$，双键间距 $18\%$（`Math.max(5.5, len * 0.18)`），缩进 $9\%$；
   - 骨架碳原子必须不绘制任何几何实体圆盘（`radius: 0`）。
3. **分级渲染策略 (`frontend/src/canvas/InfiniteCanvas.tsx`)**：
   - 日常化学结构绘制与编辑（$\le 1500$ 原子）**强制走专业 2D 出版管线**，确保 ACS 矢量线条与文字剪切留白达标；
   - 仅在超大分子、蛋白质骨架（$> 1500$ 原子）时启用 WebGPU 进行大场景视口加速。
