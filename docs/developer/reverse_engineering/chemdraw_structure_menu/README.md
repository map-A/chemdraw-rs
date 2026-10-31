# ChemDraw Structure 菜单逆向工程调查报告

本目录收录了关于商业专业化学绘图软件 **ChemDraw Professional (v26.0.0.6599)** 的 `Structure` (结构) 菜单体系的逆向工程提取产物、技术规范与对比分析。

## 目录索引

1. [技术规范与架构拓扑 (chemdraw_structure_menu_specification.md)](./chemdraw_structure_menu_specification.md)
   - 29 项一级操作与 2 大级联子菜单（42 项总命令）；
   - 2D 力导向坐标整理 (Clean Up)、Name <-> Structure 语法机理、CIP 增强手性编码、AAM 原子示踪算法详解；
   - Rust 核心 Crate 模块划分规划。

2. [对比分析矩阵 (comparative_analysis.md)](./comparative_analysis.md)
   - ChemDraw 与 ChemDraw-RS 在快捷键、实现状态与对应 Crate 模块的逐项映射。

3. [原始证据 (raw_evidence/)](./raw_evidence/)
   - `chemdraw_structure_menu_xml.xml`：从 ChemDraw.app 二进制资源中解构的原始 XML 菜单拓扑。
   - `chemdraw_structure_menu_items.xml`：46 项命令节点与属性映射。
