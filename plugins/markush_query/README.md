# Markush 通式与专利检索工具插件 (Markush & Query Plugin)

此插件为 ChemDraw-RS 的专业化学信息学扩展，为药物化学、专利申请和高通量虚拟筛选场景提供高级工具：

## 包含核心能力
1. **通式结构枚举 (Expand Generic Structure)**：根据分子中定义的 R1、R2 等可变取代基库，自动化排列组合生成所有衍生物。
2. **SDF 批量文库导出 (Expand to SDF)**：将枚举产生的大规模化合物批量导出为标准 SD 文件 (`*.sdf`)。
3. **R-Logic 检索约束 (R-Logic Query)**：支持设定 R 基团之间的相互逻辑依赖（如 "若 R1 为 H，则 R2 必须为 Br"）。
4. **多中心配位基元 (Multi-Center Attachment)**：用于茂环（如二茂铁）、芳香烃面与过渡金属离子的 $\eta^5/\eta^6$ 多中心络合键连接。
5. **可变取代位点基元 (Variable Attachment)**：用于专利权利要求中芳环任意可能取代位点的跨环单键标记。

## 安装与使用
- 在 ChemDraw-RS **插件管理器 (Plugin Manager, ⇧⌘X)** 中导入 `markush_query_plugin.zip`，或通过视图菜单勾选打开浮动工具箱。
