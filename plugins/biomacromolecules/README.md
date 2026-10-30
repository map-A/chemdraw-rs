# 生物大分子与单体图元扩展 (Biomacromolecules & HELM Plugin)

本插件为 ChemDraw-RS 提供了全面的生物大分子（多肽、核酸、天然氨基酸、侧链基团）图元绘制、置入与用户自定义大分子图元库管理，并在检查器 (Inspector) 插槽中提供 HELM 大分子聚合物标识与理化参数 (MW、pI、消光系数等) 分析能力。

## 主要功能

1. **大分子图元工具栏 (Biomacromolecules Toolbar)**:
   - **多肽与二级结构 (Polypeptides & Secondary)**: 包含 α-螺旋环、β-折叠片、三肽/五肽/八肽等 15 种多肽骨架模板；
   - **天然氨基酸 (Amino Acids)**: 20 种天然 L-型标准氨基酸；
   - **侧链残基基团 (Side Chains)**: 20 种常用氨基酸侧链连接基团；
   - **DNA 脱氧核酸链 (DNA Templates)**: 16 种单链、双链及核苷酸骨架单元；
   - **RNA 核糖核酸链 (RNA Templates)**: 16 种单链、发卡环及核糖核苷酸单元；
   - **自定义大分子图元 (Custom Bio Figures)**: 支持从当前画板的选中区域或全部生物结构一键提取，自动居中并归一化坐标，生成高精度 SVG 缩略图，保存在本地并支持检索与删除。

2. **图元置入交互**:
   - **单击拾取**: 激活模板印章工具，光标移动到画板任意位置点击即可置入；
   - **双击直置**: 直接置入画板视图中心；
   - **即时检索**: 支持按名称、英文缩写、分子式及 SMILES 实时过滤。

3. **属性检查器 (Inspector)**:
   - 计算多肽序列的分子量 MW、等电点 pI、280 nm 摩尔消光系数；
   - 一键生成标准 HELM (Hierarchical Editing Language for Macromolecules) 聚合物标识字符串。
