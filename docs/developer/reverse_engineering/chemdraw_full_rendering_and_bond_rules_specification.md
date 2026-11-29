# ChemDraw 完整渲染引擎与几何规则反汇编权威规范
(ChemDraw Complete Rendering Engine, Geometry & Bond Rules Authoritative Specification)

> **文档性质**：最高架构与算法权威技术规范 (Authoritative Specification)  
> **逆向目标**：`/Applications/ChemDraw.app/Contents/Frameworks/ChemDrawBase.framework/ChemDrawBase` (Apple Silicon ARM64 & x86_64 Universal)  
> **适用范围**：ChemDraw-RS 全局渲染器 (`chemdraw-formats`)、矢量导出器 (`svg_export`, `pdf_export`)、画布呈现与手势工具

---

## 1. 体系概述 (System Architecture)

通过对 ChemDraw 核心渲染动态库 `ChemDrawBase` 的全量符号逆向分析，ChemDraw 的渲染管线分为以下四个核心阶段：
1. **拓扑与环境分析 (Topology & Environment Analysis)**：
   - 环圈搜索 (`RingFinder::GetRingsForBond`, `IsFusionBondBetweenTwoRings`)
   - 键附属分支分类 (`FindAppendages`：以键为基准将相邻键严格划分为 Left / Right Appendages)
   - 双键对称性裁决 (`CDBond::CalculateDoubleBondFlags`：Balanced Appendages vs Unbalanced)
2. **逻辑宽度与几何尺寸计算 (Widths & Metric Resolution)**：
   - 线宽与粗线宽 (`GetPropLineWid`, `GetPropBoldWid`)
   - 楔形键梯形比例 (`BondDrawerWedged`：$\text{BaseWidth} = \text{BoldWidth} \times 1.5$, $\text{TipWidth} = \text{LineWidth}$)
   - 间距计算 (`double_spacing`, `hash_spacing`)
3. **端点修剪与空间连接点求交 (Bond End Trimming & Miter Junction)**：
   - 单字符与多字符原子文字径向光线裁剪 (`CompBondEnd` & `RasterImageMac::GetMaxClipMargin`)
   - 环内双键角平分线修剪 (`BondDrawerCyclic::GenerateBondPartsSelfEbb`，受 `CDAtom::IsLabeled()` 门控)
   - 对称双键与相邻单键 2D 光线无缝求交 (`SymmetricalEnd`：消除羰基 Y 形分叉空洞)
4. **图元装配与光栅化 (Primitive Assembly & Rasterization)**：
   - 梯形/四边形图元装配 (`GenerateQuadrilateralPart`)
   - 单双键光栅化与端点抗锯齿对齐

---

## 2. 键分支分类与双键对称性裁决法则 (`CalculateDoubleBondFlags`)

反汇编地址：`0x2a9180` ~ `0x2a970c`。

### 2.1 分支分类器 (`FindAppendages`, 0x0bcc58)
针对任意键 $\vec{u} = \frac{B - A}{\|B - A\|}$，其法向向量为 $\vec{u}_\perp = (-u_y, u_x)$。
对原子 $A$（或 $B$）上的每一个相连键 $A \to V_i$（方向单位向量 $\vec{v}_i$）：
- 计算投影符号：$\text{proj} = \vec{v}_i \cdot \vec{u}_\perp$
- 若 $\text{proj} > 0.05$：判定为 **Left Appendage**（左侧分支）
- 若 $\text{proj} < -0.05$：判定为 **Right Appendage**（右侧分支）
- 统计两端原子的左右分支总数：$N_{\text{left}}$ 与 $N_{\text{right}}$。

### 2.2 对称性判决状态机
- **规则 1：环内双键优先 (`IsInRing()`)**：
  若双键属于环骨架，严格判定为**偏置双键 (Offset / Asymmetric)**，第二条线偏向环质心法向 $\vec{n}_{\text{in}}$。
- **规则 2：开链平衡分支 (`N_left == N_right`)**：
  若左右两侧分支数量相等（如标准的羰基 $R_1 - C(=O) - R_2$，左侧有 $R_1$，右侧有 $R_2$）：
  $$\text{DoubleBondFlags} = 2 \quad (\text{Symmetric / 居中对称双键})$$
  两条平行线分别向左右两侧偏置 $\pm \frac{1}{2} \text{spacing}$。
- **规则 3：开链不平衡分支 (`N_left != N_right`)**：
  若两侧分支不对称（例如一侧有 2 个分支而另一侧为 0，或单取代端基烯烃）：
  $$\text{DoubleBondFlags} \in \{0, 1\} \quad (\text{Asymmetric / 偏置双键})$$
  第一条基准线严格连接两个原子中心，第二条附线偏向分支密集的一侧（内角侧）。

---

## 3. 对称双键与单键无缝平齐求交 (`SymmetricalEnd`)

反汇编地址：`0x0bda18`。

当未标记碳原子 $C$ 同时连接对称双键（指向 $W$）与单键（指向 $U_i$）时，若简单将单键画至 $C$ 中心而双键偏移开始，会在连接处留下明显的“断裂空洞 (V-notch gap)”。

### 3.1 闭式光线求交公式
双键的两条平行线为：
$$\text{Line}_L(t) = C - \frac{1}{2}\text{spacing} \cdot \vec{u}_\perp + t \cdot \vec{u}$$
$$\text{Line}_R(t) = C + \frac{1}{2}\text{spacing} \cdot \vec{u}_\perp + t \cdot \vec{u}$$
单键射线为：
$$\text{Ray}_i(s) = C + s \cdot \vec{v}_i$$

联立求交点：
$$s \cdot (\vec{v}_i \cdot \vec{u}_\perp) = \pm \frac{1}{2}\text{spacing}$$
$$s_i = \frac{\frac{1}{2}\text{spacing}}{|\vec{v}_i \cdot \vec{u}_\perp|}$$
为防止平行共线导致奇异，ChemDraw 施加截断：$s_i \le \text{spacing} \times 1.0$（即最大夹角允许）。

求得交点：
$$P_{\text{miter}} = C + s_i \cdot \vec{v}_i$$

### 3.2 几何端点同步规则
- **单键保持完整**：单键始终延伸至原子几何中心 $C$（当未标记时），不人为截断单键，保证顶点处由单键形成连续的实体人字形 (Inverted V)。
- **双键平行线求交平齐**：
  - 双键左侧平行线 $\text{Line}_L$：在 $C$ 端的起点重写为交点 $P_{\text{left}}$！
  - 双键右侧平行线 $\text{Line}_R$：在 $C$ 端的起点重写为交点 $P_{\text{right}}$！
- **结果**：单键与双键平行线在像素级完全交汇，消除任何由于端点截断造成的断开空洞 (V-notch gap)。

---

## 4. 立体化学键与楔形键规范 (`BondDrawerWedged` & `BondDrawerHashed`)

反汇编地址：`0x0c19d0`、`0x2a8b90`、`0x0a0c44`、`0x2ba050`。

### 4.1 几何尺寸黄金比例
- **底边宽度 (Base Width)**：
  ChemDraw 绝非简单使用 `BoldWidth`，而是乘以 $1.5$：
  $$\text{Width}_{\text{base}} = \text{BoldWidth} \times 1.5$$
  半宽：$\text{half\_w}_{\text{base}} = \text{BoldWidth} \times 0.75$。
- **尖端宽度 (Tip Width)**：
  楔形尖端绝非 0 宽度的针尖，而是保留标准单键线宽 `LineWidth`：
  $$\text{Width}_{\text{tip}} = \text{LineWidth}$$
  半宽：$\text{half\_w}_{\text{tip}} = \text{LineWidth} \times 0.5$。
- **梯形图元装配**：
  装配为标准的等腰梯形四边形 (Isosceles Trapezoid)：
  $$P_1 = \vec{x}_1 + \vec{u}_\perp \cdot \text{half\_w}_{\text{tip}}$$
  $$P_2 = \vec{x}_2 + \vec{u}_\perp \cdot \text{half\_w}_{\text{base}}$$
  $$P_3 = \vec{x}_2 - \vec{u}_\perp \cdot \text{half\_w}_{\text{base}}$$
  $$P_4 = \vec{x}_1 - \vec{u}_\perp \cdot \text{half\_w}_{\text{tip}}$$

### 4.2 端点指向裁决
- `WedgeBegin` / `HashBegin`：窄端 (Tip) 在 `B`，宽底 (Base) 在 `E`。
- `WedgeEnd` / `HashEnd`：宽底 (Base) 在 `B`，窄端 (Tip) 在 `E`。

### 4.3 斜接端帽生成 (`GenerateMiteredEndcap` & `FindDeltas`)
反汇编地址：`0x0a08e8` (`GenerateMiteredStartEndcap`), `0x0a0cc0` (`GenerateMiteredEndEndcap`), `0x2ba050` (`FindDeltas`)。
- 当楔形键的宽底连接未标记原子上的相邻单键时，ChemDraw 调用 `FindNearEnds` 查找相邻单键方向。
- 通过 `FindDeltas` 计算相邻单键边缘与楔形侧边的交点，在底端生成斜切端帽（Mitered Bevel），使楔形侧边与单键外缘无缝贴合。

---

## 5. 原子标签径向光线裁剪规范 (`CompBondEnd`)

反汇编地址：`0x2bb954` ~ `0x2bbbc0`、`0x4287f8`。

- **禁止对单字符原子进行 AABB 矩形裁剪**：对于 `C`, `O`, `N`, `S`, `F` 等单字符，AABB 求交会在 $30^\circ \sim 60^\circ$ 斜角下过度裁剪 $6 \sim 9\text{ px}$。
- **径向投影公式**：
  设字形半宽为 $a$，半高为 $b$。沿键单位方向 $\vec{u} = (u_x, u_y)$：
  $$d_{\text{ink}}(\vec{u}) = \frac{a \cdot b}{\sqrt{(b \cdot u_x)^2 + (a \cdot u_y)^2}}$$
  $$\vec{P}_{\text{connection}} = \vec{P}_{\text{atom}} + \vec{u} \cdot \left(d_{\text{ink}}(\vec{u}) + \text{MarginWidth}\right)$$
- **环内双键有标签原子齐平**：
  当环顶点存在字符标签时，`trim = 0.0`，内侧附属键与外侧主键在标签间隙处齐平截止。
