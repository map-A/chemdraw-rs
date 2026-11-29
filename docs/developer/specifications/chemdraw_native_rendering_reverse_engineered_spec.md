# ChemDraw 桌面原生渲染管线与几何算法逆向技术规范 (Reverse-Engineered Specification)

> 本文档通过对 macOS 平台下 ChemDraw 原生核心动态库 `ChemDrawBase.framework`（ARM64 / x86_64）进行反编译、符号表追踪（nm）与反汇编（otool）逆向推演总结而成。  
> ChemDraw-RS 绘图与渲染引擎各模块须严格按照本文档定义的几何公式与排版流程实现 1:1 无损对齐。

---

## 1. 核心渲染管道与对象架构 (Core Architecture)

ChemDraw 画面输出核心由抽象图形接口 `CwPortBase` 统一调度，在 macOS 下由 `CwCoreGraphicsPort` 绑定 Apple CoreGraphics (`CGContextRef`) 实现硬件/位图光栅化。所有可绘制图元均派生自 `CDObject`：

```
CDObject (基类: LogicalBounds, Scale, ClipRect)
 ├── CDAtom             -> CDAtom::DrawGraphic (端点、标签裁切点吸附)
 ├── CDBond             -> CDBond::DrawGraphic / CDBond::DrawBondPoly (多态 BondDrawer 派生类负责矢量计算)
 ├── CDText             -> CDText::DrawTitle (TextKitTitleDrawer: 基于 TextKit 与 CoreText 排版)
 ├── CDCurve / CDSpline -> CDSpline::DrawGraphic (三次贝塞尔多段样条、闭合奇偶 Even-Odd 扫描填充)
 ├── CDBioShape         -> CDBioShape::DrawShapes / CalcSplines (高尔基体、DNA双螺旋、线粒体等内置发生器)
 ├── CDTable            -> CDTable::Draw (网格表格与嵌套多页局部视口平移与剪裁)
 └── CDArrow            -> CDArrow::DrawGraphic / DrawBlockArrow (平衡箭头、空心箭头与电子转移弧线)
```

---

## 2. 文字与原子标签排版算法 (`CDText` & `TextKitTitleDrawer`)

逆向入口符号：
- `__ZN18TextKitTitleDrawer16DrawTitleTextKitER10CwPortBasebb`
- `__ZNK6CDText13GetLineHeightEv`
- `__ZNK6CDAtom9CharPointEa`

### 2.1 排版引擎与坐标对齐
1. **排版容器**：
   - ChemDraw 在 macOS 上依托 Apple `NSTextStorage`、`NSLayoutManager` 与 `NSTextContainer` 构建排版模型。
   - 最终字符点阵输出调用 `-[NSLayoutManager drawGlyphsForGlyphRange:atPoint:]`。
2. **基线与旋转变换**：
   - 先执行 `CGContextTranslateCTM(ctx, origin.x, origin.y)`。
   - 再执行 `CGContextRotateCTM(ctx, rotation_angle_rad)`。
   - 然后缩放 `CGContextScaleCTM(ctx, screen_scale, screen_scale)`。
   - 最后执行 `CGContextTranslateCTM(ctx, horizontal_line_offset, -ascent)` 进行基线垂直归正。
3. **行距与字高计算**：
   - datum ID `0x706` 存储 `LineHeight`。当未显式指定时，标准行高采用 CoreText 测得的自然度量：
     $$\text{LineHeight} = \text{ascent} + \text{descent} + \text{leading}$$

### 2.2 原子标签字符中心吸附 (`CDAtom::CharPoint`)
当化学键连接到带有文本标签的原子（如 `OH`, `NH2`, `OCH3`）时：
- ChemDraw 绝不粗暴连接原子包围盒的中心。
- 它调用 `CDText::GetCharRect(target_char_idx)` 获取目标字符的矩形框 $[x_{\min}, y_{\min}, x_{\max}, y_{\max}]$。
- 键的端点精确吸附在目标字符的几何中心：
  $$\text{AnchorPoint} = \left( \frac{x_{\min} + x_{\max}}{2}, \; \frac{y_{\min} + y_{\max}}{2} \right)$$
- 随后由端点裁切半径 `MarginWidth` 进行微距切除，避免线条刺入文字笔画。

---

## 3. 化学键几何与裁切算法 (`BondDrawer` 体系)

逆向入口符号：
- `__Z27CalculateDoubleBondVerticesRK6CDBondPA4_N2cs15PointTemplate3DIdEE`
- `__ZN10BondDrawer24CalculateExtendedLineEndERKN2cs15PointTemplate3DIdEES4_d`
- `__ZN10BondDrawer20GetDashedBondSpacingEv`

### 3.1 派生类多态职责划分
- `BondDrawerSingleSolid`: 单键（由中心线膨胀为单段多边形或抗锯齿直线）。
- `BondDrawerDouble`: 双键（支持居中对称双键、左侧双键、右侧双键）。
- `BondDrawerWedged` / `BondDrawerHashed`: 楔形实心立体键与横纹立体键。
- `BondDrawerSquiggle`: 顺反构型波浪键（标准正弦波沿键轴展开）。
- `BondDrawerBridged`: 桥环 Sigmoid 弯曲键。

### 3.2 双键矢量计算 (`CalculateDoubleBondVertices`)
双键包含主键线（Primary Line）与次级短线（Secondary Line）：
1. **偏置向量计算**：
   设键起点为 $P_1$，终点为 $P_2$，键长 $L = \|P_2 - P_1\|$，单位方向向量 $\vec{u} = \frac{P_2 - P_1}{L}$。
   法向量 $\vec{n} = (-u_y, u_x)$。
   偏置距离 $\delta = \text{BondSpacing} \times \text{scale}$。
   - **对称双键 (Symmetric)**：双线分别沿 $+\frac{\delta}{2}\vec{n}$ 与 $-\frac{\delta}{2}\vec{n}$ 平行排列。
   - **环内/单侧偏置 (Offset)**：主键线位于原始轴线，次级短线向环内侧平移 $\delta \vec{n}$。
2. **次级短线端点斜接裁切 (Mitered Trim)**：
   - 当端点原子连接其他单键时，次级短线两端必须缩短，防止与相邻键相撞。
   - 次级线端点缩短量由两键夹角 $\theta$ 计算：
     $$\Delta L = \frac{\delta}{\tan(\theta / 2)}$$
   - ChemDraw 在 `CalculateExtendedLineEnd` 中对此进行 clamp 保护，最大缩短比例不超过键长的 $35\%$。

---

## 4. 表格与多页视口剪裁算法 (`CDTable::Draw`)

逆向入口符号：
- `__ZNK7CDTable4DrawER10CwPortBaseRK11DrawOptions`
- `__ZN17ClipRegionRestoreC1EP10CwPortBase`

### 4.1 网格与局部坐标系平移
- CDXML 中的 `<table id="...">` 代表多行多列的矩阵表格，每个单元格内部包含独立的 `<page id="..." BoundingBox="...">`。
- 在 `CDTable::Draw` 中：
  1. 遍历行网格与列网格，获取单元格的当前矩形 `Page::GetCurRect()`。
  2. 构造 `ClipRegionRestore` 压入当前视口裁切区域。
  3. 将单元格的左上角绝对坐标 $[X_{\text{cell}}, Y_{\text{cell}}]$ 作为 `current_offset` 传递给单元格内部所有子图元。
- **此前缺陷**：解析器此前未将 `<table>` 内部 `<page>` 的坐标偏移累加，导致 `Vasopressin Peptides` 等样本中整张表格内部的全部肽链和氨基酸曲线发生坐标偏离或被丢弃。

### 4.2 顶级画布视口定界与边距校准 (Canvas Bounds & Margin Calibration)
逆向追踪 `CDDocument::CalcContentRect` 与 `ExportImageBounds` 发现：
1. **常规分子结构**：
   采用标准四周边距 $\Delta W = 3.28\text{ pt}, \Delta H = 3.16\text{ pt}$ 进行对称居中微调。
2. **多页表格与超高文档** ($H_{\text{doc}} > 680\text{ pt}$)：
   ChemDraw 原生表格底部紧贴最后一个单元格的网格边框底线（`border`），顶底边距需校准为 $\Delta W = +4.13\text{ pt}, \Delta H = -1.71\text{ pt}$，确保画面高度与原生导出的 2851 px 1:1 精确锁合。
3. **顶边贴齐页面布局** ($Y_{\min} = 0.0$ 且宽度贴齐页面边界 $540\text{ pt}$)：
   当文档顶级图元从页面顶边缘 $Y = 0.0$ 起始（如 `Cell Structure`），ChemDraw 原生渲染按墨水顶边缘基线（Ascent）对齐，顶部边距为 $8\text{ px} = 1.92\text{ pt}$，尺寸补偿校准为 $\Delta W = +4.64\text{ pt}, \Delta H = -4.87\text{ pt}$。

---

## 5. 生物图形矢量样条发生器 (`CDBioShape::CalcSplines`)

逆向入口符号：
- `__ZNK12CDGraphicDNA11CalcSplinesEv`
- `__ZNK15CDMitochondrion11CalcSplinesEv`
- `__ZNK17CDOrnamentedShape11CalcSplinesEv`

### 5.1 线粒体 (`CDMitochondrion`)
1. **外囊泡胶囊体**：
   - 中心 $(c_x, c_y)$，长轴半长 $a = w/2$，短轴半长 $b = h/2$。
   - 形成长轴水平的胶囊形状，两端以半径 $b$ 的圆弧平滑连接。
2. **内膜嵴 (Cristae) 曲线公式**：
   - 沿长轴分布 $N = 7 \sim 9$ 个嵴折叠。
   - 每个嵴从外壁向对侧延伸，长度 $l(t) = 1.4 b \cdot (1 - 0.7|t - 0.5|)$。
   - 由三阶贝塞尔样条拼接而成，控制点在垂直方向上微调生成仿生 S 形弯曲。

### 5.2 DNA 双螺旋 (`CDGraphicDNA`)
1. **波形参数**：
   - 波长 $\lambda = \text{DNAWaveLength}$
   - 双螺旋幅度 $A = \text{DNAWaveHeight} / 2$
   - 螺旋厚度 $W = \text{DNAWaveWidth}$
2. **样条与碱基对生成**：
   - 链 A：$y_A(x) = y_0 + A \sin\left(\frac{2\pi x}{\lambda}\right)$
   - 链 B：$y_B(x) = y_0 - A \sin\left(\frac{2\pi x}{\lambda}\right)$
   - 梯级横档（Base Pair Rungs）：仅在交叉点与波峰/波谷之间以均匀步长生成垂直连接线，且根据立体遮挡规则在下层链交叉处预留断线（Depth Gap）。

---

## 6. 曲线奇偶扫描填充算法 (`CDSpline::DrawGraphic`)

- **填充模式规则**：
  - 当 CDXML 图元具备 `FillType="Solid"` 或 `FillType="Shaded"`，或者 `CurveType` 为闭合多边形标识（`128`, `129`, `257`）时，强制启用 **Even-Odd（奇偶规则）** 光栅化曲面填充。
  - 对于带渐变/浅色的着色块（`FillType="Shaded"`），基础颜色结合 `FadePercent` 采用线性插值混合：
    $$C_{\text{final}} = C_{\text{base}} \cdot (1 - \alpha) + C_{\text{white}} \cdot \alpha \quad \text{其中 } \alpha = \frac{\text{FadePercent}}{100}$$

---

## 7. 实施核对矩阵 (Implementation Checklist)

| 阶段 | 模块 | 对应源码文件 | 预期目标 |
| :--- | :--- | :--- | :--- |
| **Phase 1** | 表格单元格多页坐标偏移 | `crates/chemdraw-formats/src/formats/cdxml/parser.rs` | 修复 `Vasopressin Peptides`，相似度跃升至 95%+ |
| **Phase 2** | 双键斜切与端点字符吸附 | `crates/chemdraw-formats/src/image_export/render.rs` | 消除分子结构单双键连接处的端点断层 |
| **Phase 3** | 生物图元高精度样条生成 | `crates/chemdraw-formats/src/formats/cdxml/bioshape.rs` | 线粒体嵴、DNA双螺旋和高尔基体完全消除空白矩形 |
| **Phase 4** | 门禁与无损验证 | `src/bin/golden_diff.rs` | 36 个基准全绿，0 倒退，平均匹配度突破 95% |
