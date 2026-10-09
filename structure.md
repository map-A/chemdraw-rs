# ChemDraw Structure 菜单功能调研与现代化架构设计报告

本文档针对 ChemDraw 原生 `Structure` 菜单下的 32 项功能进行深度功能解析、使用频次评估，并剖析 ChemDraw 传统交互的硬伤，最后给出 ChemDraw-RS 的现代化重组与架构设计方案。

---

## 一、32 项功能作用速查与使用频次评估

| 序号 | 菜单功能项 | 功能简要说明 | 常用度评级 | 建议交互形态 |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Clean Up Structure** | 2D 坐标力导向力场美化（标准化键长与 120°/109.5° 键角） | ★★★★★ (每日必用) | 菜单顶层快捷键 (⌘K) + 快捷工具栏 |
| 2 | **Convert Name to Structure** | 输入 IUPAC 英文名/商品名自动构建化学分子图 | ★★★★★ (极高频) | 菜单核心 (⇧⌘N) + 命令面板 (⌘P) |
| 3 | **Convert Structure to Name** | 根据选区分子拓扑算法反向生成标准 IUPAC 英文名称 | ★★★★★ (极高频) | 菜单核心 (⌥⌘N) + 属性栏一键复制 |
| 4 | **Check Structure** | 化学校验：检查化合价超限、孤立电荷、异常配位等错误 | ★★★★☆ (高频) | 菜单 + 画布实时红色下划线警告 |
| 5 | **Expand Label** | 展开官能团缩写（如 `-OBz` 展开为 `-O-C(=O)-Ph`） | ★★★★☆ (高频) | 菜单 + 右键上下文菜单 |
| 6 | **Contract Label** | 收缩化学片段为通用缩写代码（如将苯甲酰氧基收拢为 `-OBz`） | ★★★★☆ (高频) | 菜单 + 右键上下文菜单 |
| 7 | **Predict ¹H-NMR Shifts** | 经验参数法预测核磁共振氢谱化学位移、耦合裂分峰 | ★★★★☆ (高频分析) | 视图联动分析窗口 (NMR Window) |
| 8 | **Predict ¹³C-NMR Shifts** | 经验参数法预测核磁共振碳谱化学位移 | ★★★★☆ (高频分析) | 视图联动分析窗口 (NMR Window) |
| 9 | **Clean Up Reaction** | 规范化反应式：对齐反应物、反应箭头与产物的水平基准线与间距 | ★★★☆☆ (中频) | 菜单子菜单 + 反应工具栏 |
| 10 | **Map Reaction Atoms** | 反应原子映射（AAM）：标注反应前后原子的 1:1 追踪编号 | ★★★☆☆ (机理研究) | 反应子菜单 / 右键上下文 |
| 11 | **Clear Reaction Map** | 清除当前反应式的所有原子映射编号标记 | ★★★☆☆ (中频) | 反应子菜单 |
| 12 | **Toggle Aromatic Display** | 在 Kekulé 式（交替单双键）与芳香环式（内嵌圆圈）之间切换 | ★★★☆☆ (中频) | 菜单 + 右侧属性检查器 |
| 13 | **Toggle Hydrogen Display** | 显式氢（Explicit H）与隐式氢（Implicit H）显隐切换 | ★★★☆☆ (中频) | 菜单 + 右侧属性检查器 |
| 14 | **Enhanced Stereochemistry** | 高级手性立体化学描述（标记 AND / OR / Absolute 相对与绝对构型） | ★★★☆☆ (药企专利) | 立体化学属性面板 |
| 15 | **Analyze Stoichiometry** | 化学计量学计算：自动计算反应物与产物的摩尔质量、投料量与理论产率 | ★★★☆☆ (实验制备) | 独立分析视窗 / 导出表格 |
| 16 | **Autonumber Reaction** | 自动为反应物和产物按路线图编注序号（如 **1a**, **1b**, **2**） | ★★☆☆☆ (出版排版) | 反应排版工具 |
| 17 | **Clear Reaction Numbers** | 清除反应序号编注 | ★★☆☆☆ (低频) | 反应排版工具 |
| 18 | **Add Multi-Center Attachment** | 多中心配位键连接（如二茂铁茂环中心连接、η⁵/η⁶ 金属络合物） | ★★☆☆☆ (无机/配位) | 键工具栏长按扩展 |
| 19 | **Add Variable Attachment** | 可变取代位点（如取代基连接在苯环任意可取代碳上，显示为跨环单键） | ★★☆☆☆ (专利Markush) | 查询工具箱 (Query Tools) |
| 20 | **Add Structure to Dictionary...**| 将当前结构加入用户自定义常用化学字典 | ★★☆☆☆ (个性化) | 首选项/字典管理 |
| 21 | **Define Nickname...** | 为特定分子片段定义新的缩写代码（如自定义保护基） | ★★☆☆☆ (个性化) | 首选项/字典管理 |
| 22 | **Expand Generic Structure** | 枚举 Markush 结构的通式化合物衍生列表 | ★★☆☆☆ (虚拟筛选) | 插件扩展 (Markush Plugin) |
| 23 | **Expand Generic Structure to SDF...** | 将 Markush 通式化合物全部衍生结构批量导出为 `.sdf` 文件 | ★★☆☆☆ (化学信息学) | 插件扩展 (Markush Plugin) |
| 24 | **R-Logic Query...** | 数据库检索 R 基团依赖逻辑约束（如 "若 R1=H 则 R2 必为 Br"） | ★☆☆☆☆ (专利检索) | 查询检索工具箱插件 |
| 25 | **Atom Properties...** | 弹出原子参数配置框（设置电荷、同位素、拓扑约束等） | ★★★☆☆ (设计落后) | **应废除弹窗，融入右侧 Inspector** |
| 26 | **Bond Properties...** | 弹出化学键参数配置框（设置键级、立体构型、查询拓扑） | ★★★☆☆ (设计落后) | **应废除弹窗，融入右侧 Inspector** |
| 27 | **Bracket Properties...** | 弹出括号属性配置框（聚合物重复单元重复度、取向） | ★★☆☆☆ (设计落后) | **应废除弹窗，融入右侧 Inspector** |
| 28 | **3D Clean Up** | MM2 粗糙力场构建分子 3D 球棍空间构象 | ★★☆☆☆ (体验差) | 3D 视窗 / 专业 3D 工具承载 |
| 29 | **Structure Perspective** | 结构透视效果投射（伪 3D 轴侧投射） | ★☆☆☆☆ (极低频) | 视窗视图控制 |
| 30 | **Add 3D Property** | 为 2D 图元附加空间限制属性（如指定二面角） | ★☆☆☆☆ (极低频) | 3D 检查器 |
| 31 | **Clean Up Biopolymer** | 生物大分子（多肽、单链 DNA/RNA）标准折叠拓扑排版 | ★★☆☆☆ (生物专精) | HELM/BioDraw 工具栏 |
| 32 | **Make Spectrum-Structure Assignment** | 手工将核磁谱峰与分子原子建立关联高亮映射 | ★☆☆☆☆ (反人类交互) | NMR 实时分析交互面板 |

---

## 二、ChemDraw 现有功能集成的核心痛点

1. **扁平堆砌无层级（Flat List Hell）**：
   - 32 个功能没有任何层级或逻辑折叠，直接垂直拉满整个屏幕。用户要在原子属性、核磁预测、反应编号、Markush 专利枚举中费力寻找。
2. **“模态弹窗”严重打断工作流（Modal Dialog Hell）**：
   - `Atom Properties`、`Bond Properties`、`Bracket Properties` 依赖 90 年代的老旧对话框，点开、输入数值、确定关闭，无法实时所见即所得。
3. **“静态输出”违背现代响应式原则**：
   - ChemDraw 的核磁预测、化学计量学分析结果都是“死”的（生成静态文本贴在画布上），一旦画布分子被修改，生成的数据立即过期失效，用户必须手动删除重新生成。
4. **化学信息学与画图排版职责混杂**：
   - 将专利药学专用（Markush 库枚举、SDF 导出、R-Logic Query）与普通学生/科研人员的高频绘图美化强行混在同一菜单中。

---

## 三、ChemDraw-RS 现代化重构与设计方案

借鉴现代专业生产力工具（Figma、VS Code、Blender）的成熟设计，我们建议将这 32 项功能按照**“高频进菜单、属性入右栏、分析进视窗、专精做插件”**的四维模式进行彻底解耦重构：

### 1. 结构菜单精简分层（瘦身为 5 个高内聚子分组）

```text
Structure (结构菜单)
├── 结构美化与整理 (Clean Up)
│   ├── ✨ 结构力导向 2D 美化 (Clean Up 2D)         [⌘K]
│   ├── 反应路线美化 (Clean Up Reaction)
│   └── 生物大分子折叠美化 (Clean Up Biopolymer)
├── 命名与智能转换 (Convert & Labels)
│   ├── 化学品名称转结构 (Name to Structure)...     [⇧⌘N]
│   ├── 结构生成 IUPAC 名称 (Structure to Name)      [⌥⌘N]
│   ├──────────────────────────────
│   ├── 展开官能团缩写 (Expand Label)
│   └── 收缩为缩写基团 (Contract Label)
├── 反应路线与映射 (Reaction Tools)
│   ├── 原子示踪映射 (Map Reaction Atoms)
│   ├── 清除原子映射 (Clear Reaction Map)
│   ├── 反应组分自动编号 (Autonumber Reaction)
│   └── 化学计量学分析 (Analyze Stoichiometry)...
├── 校验与高级显示 (Validation & Display)
│   ├── 🔍 化学校验与价态检查 (Check Structure)     [⇧⌘K]
│   ├── 切换芳香环显示 (Toggle Aromatic Display)
│   ├── 切换显式氢显示 (Toggle Hydrogen Display)
│   └── 高级手性立体化学 (Enhanced Stereochemistry)
└── 核心波谱预测 (Spectroscopy)
    ├── 📈 预测 ¹H-NMR 氢谱图与位移
    └── 📈 预测 ¹³C-NMR 碳谱图与位移
```

### 2. 彻底废除三大 Properties 弹窗 ➔ 融入右侧属性检查器 (Inspector)
- 选中**原子**时：右侧 Inspector 实时显示原子电荷、同位素、价态、保护基、显示样式，即改即显。
- 选中**化学键**时：Inspector 显示键级（单/双/三/配位）、立体构型（楔形/虚线）、键长数值。
- 选中**括号/聚合物**时：Inspector 显示聚合度 $n$、支化类型、重复单元连接朝向。

### 3. 分析功能全面响应式化 ➔ 辅助分析视窗 (Dockable Windows)
- **核磁预测 (NMR Window)**：直接由底层 Rust 引擎基于实时分子拓扑进行增量预测，当画布原子修改时，谱峰动态微调，鼠标悬浮峰位即可高亮对应原子。
- **化学计量学 (Stoichiometry Window)**：反应物/产物实时计算分子量和摩尔比，无需手动重新计算。

### 4. 专利与专精检索功能 ➔ 外置插件化 (Plugin Packages)
- 将 `Expand Generic Structure to SDF`、`R-Logic Query`、`Add Variable Attachment` 等极少数人在专利与高通量筛选中才用到的功能打包为 **`markush_query_plugin.zip`**，需要时一键安装，保持核心软件的极简与高效。