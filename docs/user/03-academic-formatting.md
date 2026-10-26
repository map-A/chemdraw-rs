---
id: academic-formatting
title: 学术期刊出版排版规范
category: 期刊出版
order: 3
readTime: 5 分钟
summary: ACS 1996、Nature、RSC 出版规范与微观对齐排版。
---

# 学术期刊出版排版规范

顶级学术出版物对化学结构图纸的线宽、键长、字体及字符间距有严格的出版标准。

---

## 1. 经典期刊样式预设一览

通过顶部菜单 `Object -> 应用对象样式规范` 可一键将当前图纸套用为对应学术期刊规范：

| 期刊规范 | 标准键长 (pt / mm) | 线宽 (pt) | 默认字体与大小 | 适用领域 |
| :--- | :--- | :--- | :--- | :--- |
| **ACS Document 1996** | 14.4 pt (5.08 mm) | 0.6 pt | Arial / Helvetica 10 pt | JACS, Org. Lett., JOC |
| **Nature Research** | 12.0 pt (4.23 mm) | 0.55 pt | Arial 9 pt | Nature, Nature Chem. |
| **RSC 1 Column** | 14.0 pt (4.94 mm) | 0.6 pt | Arial 9 pt | Chem. Sci., Chem. Comm. |
| **Wiley Document** | 14.4 pt (5.08 mm) | 0.6 pt | Helvetica 10 pt | Angew. Chem., Chem. Eur. J. |
| **SYNLETT / SYNTHESIS** | 14.4 pt (5.08 mm) | 0.65 pt | Arial 10 pt | Thieme 期刊群 |

---

## 2. 固定约束模式 (Fixed Constraints)

在绘制高质量文献图纸时，强烈建议开启两个核心约束：

1. **固定键长约束 (Fixed Lengths)**：确保画出的所有化学键严格保持 14.4 pt，杜绝长短不一。
2. **固定键角约束 (Fixed Angles)**：拖拽化学键时以 15° 为步长吸附，默认维持标准的 120° 正六边形或反式锯齿构型。

---

## 3. 结构对齐与等距分布

选区框选多个反应底物与产物分子后：
- 在右侧 **属性检查器 (Inspector Panel)** 中，点击 **水平居中对齐** 或 **顶部对齐**，确保反应方程式的所有分子基准线严格水平。
- 点击 **水平等距分布**，自动按均等间距排列各反应步骤化合物。

---

## 4. 化学式智能格式化 (⇧⌘F)

在输入文本注释或实验步骤文本（如 `Pd(PPh3)4 (5 mol%), K2CO3 (2.0 equiv), DMF, 80 °C`）后：
- 选中该文本，按下快捷键 `⇧⌘F` (Shift+Cmd+F)；
- 系统内置的化学分析解析器将自动识别化学元素符号后面的数字，并将其一键转换为专业排版下标！
