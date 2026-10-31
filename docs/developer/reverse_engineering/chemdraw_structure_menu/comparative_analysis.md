# ChemDraw vs ChemDraw-RS Structure (结构) 菜单全功能对比矩阵

| 序号 | 菜单功能项 | ChemDraw 快捷键 | ChemDraw-RS 当前状态 | 拟对接 Rust Crate 模块 |
|:---:|:---|:---:|:---:|:---|
| 1 | **Atom Properties...** | - | UI 对话框已具备 | `chemdraw-core::props` |
| 2 | **Bond Properties...** | - | UI 对话框已具备 | `chemdraw-core::props` |
| 3 | **Bracket Properties...** | - | UI 对话框已具备 | `chemdraw-core::props` |
| 4 | **Check Structure** | `⇧⌘K` | 前端路由具备 / 后端占位 | `chemdraw-chem::valency` |
| 5 | **Clean Up Structure** | `⌘K` | 力导向 2D 整理已具备 / 待 crate 加速 | `chemdraw-layout::spring_model` |
| 6 | **Clean Up Reaction** | `⇧⌘X` | 基础对齐占位 | `chemdraw-reaction::layout` |
| 7 | **Augmented Clean Up Reaction** | - | 规则占位 | `chemdraw-reaction::balancer` |
| 8 | **Clean Up Biopolymer** | - | 序列换行整理占位 | `chemdraw-biopolymer::layout` |
| 9 | **3D Clean Up** | `⇧⌘D` | 前端 3D 构象优化 | `chemdraw-3d::forcefield` |
| 10 | **Expand Label** | - | 前端缩写展开 | `chemdraw-chem::nicknames` |
| 11 | **Contract Label** | - | 基础算法占位 | `chemdraw-chem::subgraph` |
| 12 | **Expand Generic Structure** | - | Markush 枚举占位 | `chemdraw-markush::generator` |
| 13 | **Expand Generic Structure to SDF...** | - | 批量导出占位 | `chemdraw-io::sdf_writer` |
| 14 | **Toggle Aromatic Display** | `⌥k` | Kekulé / 离域圈切换已具备 | `chemdraw-chem::aromaticity` |
| 15 | **Toggle Hydrogen Display** | - | 显隐式氢切换已具备 | `chemdraw-chem::hydrogens` |
| 16 | **Structure Perspective** | `⌥s` | 3D 深度透视已具备 | `chemdraw-render::perspective` |
| 17 | **Add Multi-Center Attachment** | - | 配位键质心结合已具备 | `chemdraw-chem::haptic` |
| 18 | **Add Variable Attachment** | - | Markush 多点连接已具备 | `chemdraw-markush::attachment` |
| 19 | **R-Logic Query...** | - | 逻辑查询对话框已具备 | `chemdraw-markush::r_logic` |
| 20 | **Add 3D Property ▶ (9项)** | - | 角度、距离、法向等 9 项已映射 | `chemdraw-3d::measurements` |
| 21 | **Enhanced Stereochemistry ▶ (4项)**| - | ABS, OR, AND 完整实现 | `chemdraw-stereo::cip_labels` |
| 22 | **Map Reaction Atoms** | - | 自动化映射 AAM 占位 | `chemdraw-reaction::mces_mapper` |
| 23 | **Clear Reaction Map** | - | 清除映射编号已具备 | `chemdraw-reaction::mces_mapper` |
| 24 | **Analyze Stoichiometry** | - | 反应计量表格窗口已具备 | `chemdraw-reaction::stoichiometry` |
| 25 | **Autonumber Reaction** | - | 自动化标号占位 | `chemdraw-reaction::numbering` |
| 26 | **Clear Reaction Numbers** | - | 清除序号占位 | `chemdraw-reaction::numbering` |
| 27 | **Predict ¹H-NMR Shifts** | - | 波谱插件独立提供 | `chemdraw-nmr::proton` |
| 28 | **Predict ¹³C-NMR Shifts** | - | 波谱插件独立提供 | `chemdraw-nmr::carbon` |
| 29 | **Make Spectrum-Structure Assignment**| - | 谱峰关联合成已具备 | `chemdraw-nmr::assignment` |
| 30 | **Clear Spectrum-Structure Assignment**| - | 清除谱峰关联已具备 | `chemdraw-nmr::assignment` |
| 31 | **Add Structure to Dictionary...** | - | 字典持久化已具备 | `chemdraw-chem::dictionary` |
| 32 | **Define Nickname...** | - | 缩写管理器弹窗已具备 | `chemdraw-chem::nicknames` |
| 33 | **Convert Name to Structure** | `⇧⌘N` | 名称转结构模态窗口已具备 | `chemdraw-n2s::parser` |
| 34 | **Convert Structure to Name** | `⌥⌘N` | 结构转 IUPAC 命名占位 | `chemdraw-s2n::generator` |
