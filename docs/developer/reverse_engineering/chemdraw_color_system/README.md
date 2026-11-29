# ChemDraw 颜色管理体系深度逆向研究与实现

## 1. 概述与研究背景
ChemDraw 作为化学绘图工业界事实上的黄金标准，其视觉表现不仅涵盖化学键与原子的拓扑排版，更建立在极其严谨、精密的颜色管理体系之上。
在 ChemDraw 官方 36 款图例 (.cdxml) 与原版 ChemDraw 导出的 Golden 基准图像对比回归测试中，发现多个样本（如 `mTor Signalling`, `Cell Structure`, `Antigen Pathway`, `Catecholamines`, `Shortcuts Cheat Sheet` 等）存在显著的色彩不匹配问题。

通过应用 `$reverse-engineer-anything` 对本机 `/Applications/ChemDraw.app` 核心框架（`CoreChemistry.framework` 与 `ChemDrawBase.framework`）进行深入的符号分析与 ARM64 / x86_64 汇编逆向工程，我们彻底解构了 ChemDraw 的颜色体系底层机理，并在 `ChemDraw-RS` 中实现全对齐。

---

## 2. 核心逆向发现摘要

1. **CDXColorTable 的双槽偏移（2-Slot Offset）真相**：
   - ChemDraw 在 `CDXColorTable::XMLRead` 时，预先为颜色向量分配 2 个槽位：
     - `Slot 0`: 前景色 / 笔刷黑（Pen/Foreground Black, `#000000`）；
     - `Slot 1`: 背景色 / 纯白（Background White, `#ffffff`）；
     - CDXML 中的 `<colortable>` 从 `Slot 2` 开始追加自定义调色板。
   - `CDXColorTable::XMLWrite` 在写出 XML 时，显式跳过前 2 个元素（`addq $0xc, %r15`），仅写出自定义颜色。
   - **重大 Bug 修复**：旧版 ChemDraw-RS 将 `<colortable>` 从 0 开始载入，导致所有引用的颜色索引整体偏移 2 位，且 `color="0"` 误读为调色板第 1 个颜色（浅蓝或米黄），引发全图黑线变彩线。

2. **渐变淡化算法（FadePercent）数学模型**：
   - ChemDraw 使用 `CDColor::Fade(int fade_percent)` 实现图形和生物形态的高保真阴影淡化（Shaded Fill）。
   - 逆向汇编证实其采用除以 1000 的定点乘法魔数 `0x51EB851F`，将原始颜色按照 `t = FadePercent / 1200` 混合白底：
     $$\text{Channel}_{\text{fade}} = \text{Channel} \times t + 255 \times (1 - t)$$
   - 标准 `FadePercent="300"` 产生 25% 饱和度 + 75% 纯白柔和粉彩（Pastel Tint），精准对齐 Golden 图像中激酶、受体与囊泡的颜色。

3. **图元着色层级与继承规范**：
   - `WriteColor` 逆向显示：当图元颜色等于页面默认前景色（0x301）时，不输出 `color` 属性；
   - 节点与化学键支持 `highlightColor` 优先覆盖；
   - 闭合环着色（`ColoredMolecularArea`）支持根据基底化学键（`BasisObjects`）填充 `bgcolor`；
   - 生物形状（`bioshape`）与贝塞尔曲线（`curve`）在 `FillType="Shaded"` 时启用淡化填充。

4. **Golden 基准透明通道与抗锯齿合成**：
   - ChemDraw 官方导出的 36 款 PNG 均为透明背景（Alpha=0），图元边缘带 Alpha 抗锯齿；
   - 修正透明背景下的 Alpha 混合与导出逻辑，消除白底抗锯齿污染。

---

## 3. 文档索引
- [`chemdraw_color_system_specification.md`](./chemdraw_color_system_specification.md): ChemDraw 颜色规范与完整映射机理定义。
- [`comparative_analysis.md`](./comparative_analysis.md): ChemDraw vs ChemDraw-RS 差异分析与修复对照表。
- [`disassembly_evidence.md`](./disassembly_evidence.md): Hopper / otool 反汇编代码证据与寄存器级推导记录。
