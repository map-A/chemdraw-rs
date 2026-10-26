# ChemDraw 26 与 ChemDraw-RS Structure 菜单及二级子菜单全维度对比分析

本分析报告全面对照 macOS 商业旗舰化学绘图软件 **ChemDraw Professional (v26.0.0.6599)** 与开源现代化重构项目 **ChemDraw-RS** 的 Structure (结构) 菜单功能、二级/多级子菜单体系、化学图论算法、立体化学、反应工程与波谱系统。

---

## 1. 核心功能全景对照矩阵 (一级菜单)

| 功能项 / 菜单项 | ChemDraw 26 (macOS Native) | ChemDraw-RS 当前状态 | 对齐度 | 关键差距与实现差异 |
|---|---|---|---|---|
| **Atom Properties...** | 独立 Cocoa 对话框，精细设置同位素、电荷、自由基、立体化学约束 | 未独立提供原子属性弹窗，仅在属性面板提供基础修改 | **40% 覆盖** | 缺少专用的 `AtomPropertiesModal` 弹窗 |
| **Bond Properties...** | 独立对话框，设置键级、拓扑(环/链)、反应中心属性 | 仅通过工具栏切换单/双/三/虚/楔形键 | **35% 覆盖** | 缺少反应中心与拓扑约束设置对话框 |
| **Bracket Properties...**| 独立对话框，设置聚合物重复单元、SRU标签、连接方式 | 具备括号图元与基本属性，无专用对话框 | **50% 覆盖** | 需补充聚合物属性设置窗口 |
| **Check Structure** | `Shift+Cmd+K`, 检测异常价态、缺失手性、重叠原子、画红框预警 | `struct.check_structure`, 后台校验价态并 Toast 提示 | **75% 覆盖** | 算法已具备，仅缺少画布图元红框悬浮标注 |
| **Clean Up Structure** | `Cmd+K`, 强力 2D 力导向能量最小化，规则环系模板化对齐 | `struct.cleanup`, 原生 Rust 力导向弹簧-电荷算法 | **90% 覆盖** | 核心算法完备，复杂桥环和类固醇对齐需更精细模板 |
| **Clean Up Reaction** | `Shift+Cmd+X`, 自动水平排布反应物、加号、箭头与产物 | `struct.cleanup_reaction`, 基础水平对齐 | **80% 覆盖** | 基本一致，加号智能插入待强化 |
| **Augmented Clean Up** | 高级智能反应排版，包含条件文字与催化剂对齐 | 未实现 | **0% 缺失** | 需加入反应箭头上下催化剂文本排版 |
| **Clean Up Biopolymer**| 多肽与核酸标准折叠与梯形排版 | `struct.cleanup_biopolymer`, 基础链式排版 | **70% 覆盖** | 基础排版完备，复杂双螺旋和二级结构需拓展 |
| **3D Clean Up (2DTo3D)**| `Shift+Cmd+J`, 距离几何法与简化力场推演 3D 低能构象 | `struct.generate_3d`, `conformer_3d.rs` 纯 Rust 3D 坐标生成 + `Chem3DHotLinkWindow` | **95% 覆盖** | 原生集成 Three.js 实时 3D 渲染器与力场优化 |
| **Expand Label** | 将 `Ph`, `Ac`, `Et`, `Bn`, `Ts` 等缩写展开为原子连接表 | `struct.expand_label`, 内置基团展开算法 | **85% 覆盖** | 常用基团已覆盖，需持续扩充大分子片段 |
| **Contract Label** | 将选中图元识别为基团缩写，可弹出命名窗口 | `struct.contract_label`, 基础收缩 | **60% 覆盖** | 缺少缩写匹配确认弹窗 |
| **Expand Generic Struct**| 将专利马库什结构 (R1, R2 替换列表) 组合展开为分子图元 | 未实现 | **0% 缺失** | 组合化学与专利分析拓展需求 |
| **Expand to SDF...** | 批量生成马库什分子库并保存为 SD 文件 | 未实现 | **0% 缺失** | 需引入 Markush 组合枚举器 |
| **Toggle Aromatic** | `Option+Cmd+K`, 在 Kekulé 单双键交替与芳香环圈间切换 | `struct.toggle_aromatic`, 支持芳香性切换 | **85% 覆盖** | 算法就绪，需完善稠环复杂共轭体系凯库勒化 |
| **Toggle Hydrogen** | 显隐显式氢原子 (CH3 vs C-H) | `struct.toggle_hydrogens`, 支持增删显式氢 | **90% 覆盖** | 功能完备 |
| **Structure Perspective**| `Option+Cmd+S`, 切换 3D 透视缩放深度投影 | 未实现 | **20% 缺失** | 2D 绘图视口暂无前倾透视映射 |
| **Multi-Center Attach**| 添加多中心连接节点 (二茂铁环配位) | 模板库包含二茂铁图元，无专用拓扑节点指令 | **40% 覆盖** | 需支持虚线指向环中心质心的拓扑表示 |
| **Variable Attach** | 添加混合异构体可变连接点 | 未实现专用图元指令 | **10% 缺失** | 需引入可变位置节点 (Variable Position Node) |
| **R-Logic Query...** | 专用对话框设置 R-基团存在逻辑 (`IF R1 THEN R2`) | 侧边栏/工具栏有 Markush 工具，无专用逻辑弹窗 | **50% 覆盖** | 需补充 R-Logic 规则设置对话框 |
| **Add 3D Property ▶** | 9 项 3D 测量标注 (Angle, Dihedral, Distance, Centroid 等) | 3D 视窗支持量测，2D 画卷未提供平面 3D 几何标注 | **40% 覆盖** | 3D 模式已具备，2D 标注未暴露 |
| **Enhanced Stereo ▶** | 4 项指令：`Clear All`, `Mark as ABS`, `Create OR`, `Create AND` | `struct.enhanced_stereochemistry`, 提供基础描述 | **60% 覆盖** | 需在菜单中独立暴露 4 项子指令并在图元打上 &1, or1 标号 |
| **Map Reaction Atoms** | 产物与反应物原子对应关系自动计算并打标编号 | `struct.map_reaction_atoms`, 支持原子映射编号 | **85% 覆盖** | 已支持原子映射标号 |
| **Clear Reaction Map** | 清除所有原子示踪映射编号 | `struct.clear_reaction_map`, 清除映射 | **100% 覆盖** | 功能完备 |
| **Analyze Stoichiometry**| 自动生成反应计量分析网格，联动 MW、当量与产率计算 | `plugins/spectroscopy` 的 `StoichiometryWindow.tsx` | **95% 覆盖** | 功能完备且界面现代化，支持实时摩尔平衡衡算 |
| **Autonumber Reaction** | 自动对反应路线中的各个化合物进行递增打标 | `struct.autonumber_reaction`, 支持自动打标 | **90% 覆盖** | 功能完备 |
| **Clear Numbers** | 清除所有反应组分编号 | `struct.clear_reaction_numbers`, 清除编号 | **100% 覆盖** | 功能完备 |
| **Predict ¹H-NMR** | 质子核磁共振氢谱预测，展示谱图、位移表与多重峰 | `predict_1h_nmr`, 基于经验位移与自旋偶合裂分计算 | **90% 覆盖** | 界面现代、谱图支持缩放与积分标注 |
| **Predict ¹³C-NMR** | 碳-13 核磁共振谱图预测与化学位移计算 | `predict_13c_nmr`, 基于碳化学环境拓扑加权推算 | **90% 覆盖** | 功能完备，谱图支持质子去偶模拟 |
| **Make Assignment** | 交互式将谱峰与化学结构中的原子高亮交联 | 支持鼠标悬浮谱峰联动高亮分子原子 | **85% 覆盖** | 已在 NMR 视窗中实现谱峰-原子互斥高亮 |
| **Clear Assignment** | 清除谱图与结构之间的全部交联关联 | 切换图元时自动重置 | **80% 覆盖** | 基本一致 |
| **Add to Dictionary** | 将当前分子及其自定义命名保存入本地化学字典 | `struct.add_to_dictionary`, 支持保存至 SQLite/LanceDB | **90% 覆盖** | 深度集成 SQLite 本地库与向量相似性检索 |
| **Define Nickname...** | 调起昵称编辑器，添加或编辑自定义片段简写 | `struct.define_nickname`, 支持自定义模板与别名 | **80% 覆盖** | 需补充独立的可视化 Nickname 管理弹窗 |
| **Name to Structure** | `Shift+Cmd+N`, 词法解析化学品名/IUPAC名还原为结构 | `struct.name_to_struct`, 支持 SMILES 与内置英文名解析 | **85% 覆盖** | 已内置常用药化字典，需增加专用输入对话框 |
| **Structure to Name** | `Option+Cmd+N`, 将分子二维图元分析并生成规范命名 | `struct.struct_to_name`, 输出规范 SMILES 与分子式 | **75% 覆盖** | 复杂 IUPAC 全名生成待进一步对接 OPSIN/规则库 |

---

## 2. 二级与多级子菜单深度对比矩阵 (Secondary Submenus)

ChemDraw 的 Structure 菜单拥有庞大完整的二级子菜单群，在数据库子结构检索与专利化学绘制中起到决定性作用：

### 2.1 主菜单直属二级子菜单对比

| 二级子菜单类别 | ChemDraw 26 原生支持项 | ChemDraw-RS 当前状态 | 对齐度 | 差距剖析与改进方案 |
|---|---|---|---|---|
| **Add 3D Property ▶** | • Angle (键角约束)<br>• Dihedral (二面角)<br>• Distance (空间距离)<br>• Line (空间参考线)<br>• Plane (参考平面)<br>• Exclusion Sphere (位阻排斥球)<br>• Normal (法向量)<br>• Point (三维自由参考点)<br>• Centroid (几何质心) | 仅在独立 3D 视窗 (`Chem3DHotLinkWindow`) 中支持拾取测距与测角，2D 主画卷完全未暴露 3D 几何特征标注菜单 | **30% 缺失** | **需在顶层 Structure 菜单中增加 `Add 3D Property ▶` 二级菜单**，并在 2D 画布上提供点/线/面/质心/排斥球拓扑元数据标注 |
| **Enhanced Stereochemistry ▶** | • Clear All (清除手性组)<br>• Mark as Absolute (标记为 ABS)<br>• Create Or Group (创建相对手性 or1, or2...)<br>• Create And Group (创建外消旋/等比混合 &1, &2...) | 仅在菜单中提供单个 `enhanced_stereochemistry` 切换项，没有提供 4 个具体动作的二级菜单 | **50% 部分** | **需在顶层 Structure 菜单中拆解为 4 项二级子菜单**，选中手性中心原子即可一键打上 `(abs)`, `or1`, `&1` 标号并写入 CDXML |

---

### 2.2 微观属性与化学查询二级/三级子菜单对比

| 级联子菜单模块 | ChemDraw 26 原生功能清单 | ChemDraw-RS 当前支持情况 | 对齐度 | 差距剖析与改进方案 |
|---|---|---|---|---|
| **Atom: Substituents ▶** | `Unspecified`, `Free Sites: 0~4`, `Up To: 0~4`, `Exactly: 0~4` (弹窗支持 0~15) | 暂无该子菜单，仅在数据模型中预留空位 | **0% 缺失** | 需在右键菜单和属性面板加入取代位点限制 |
| **Atom: Implicit Hydrogens ▶** | `Allowed`, `Not allowed` | 仅支持通过全局显隐氢切换，不支持单原子级隐式氢禁止约束 | **20% 缺失** | 需在原子属性中增加该布尔查询约束 |
| **Atom: Ring Bond Count ▶** | `Any`, `No Ring Bonds`, `As Drawn`, `Simple Ring`, `Fusion`, `Spiro or Higher` | 仅能动态计算环数，未暴露作为检索约束的菜单设置 | **10% 缺失** | 需在原子上下文菜单增加环键数约束项 |
| **Atom: Unsaturation ▶** | `Unspecified`, `Must Be Absent`, `Must Be Present` | 未提供不饱和度检索约束 | **0% 缺失** | 补充饱和/不饱和查询设置 |
| **Atom: Reaction Change/Stereo ▶**| `May Be Anything`, `Must Be As Specified`, `Any`, `Inversion`, `Retention` | 反应映射仅支持序号映射，未提供成断键及构型反转/保持标签 | **20% 缺失** | 需支持反应立体化学约束 |
| **Atom: Isotopic Abundance ▶** | `Natural`, `Enriched`, `Deficient`, `Nonnatural` | 仅支持输入同位素质量数，无丰度属性定义 | **40% 缺失** | 在原子属性中增加丰度标识 |
| **Atom: Generic Labels ▶** | `A`, `Q`, `M`, `X`, `Ar`, `Cy`, `Hal`, `Het`, `Alk` | 支持文本标签输入通配符，但未作为标准通用基团自动解析为查询语义 | **50% 部分** | 在右键菜单中增加一键插入通配符 |
| **Bond: Single Variations ▶** | 9 种变体 (Plain, Dashed, Hashed, Hashed Wedged, Bold, Bold Wedged, Hollow Wedged, Dative, Wavy) | 工具栏已支持单键、粗实键、虚楔形、实楔形、波浪键、配位键，右键菜单未集合为完整的 9 项二级菜单 | **80% 良好** | 需在右键菜单中将单键变体聚拢为二级子菜单 |
| **Bond: Double Variations ▶** | 5 种变体 (Plain, Bold, Double Either 顺反交叉, Tautomeric 互变, Aromatic 芳香) | 已支持普通双键、芳香键，缺少顺反交叉双键 (Double Either) 与互变异构双键 | **60% 部分** | 需补全 Double Either 交叉线与互变异构双键渲染 |
| **Bond: Triple & Quadruple ▶**| 标准三键、四重金属键 | 已支持三键，四重键仅在模板中存在 | **70% 覆盖** | 补充 Quadruple 键型与菜单项 |
| **Bond: Query Bonds ▶** | `Any`, `S/D`, `S/A`, `D/A` | 工具栏支持 Any 与 S/D 键，但未形成标准查询键组 | **50% 部分** | 补充 S/A 与 D/A 查询键选项 |
| **Bond: Bond Position ▶** | `Automatic`, `Left/Top`, `Centered`, `Right/Bottom` | 双键已支持自动计算居侧，无手动强制指定排布位置的二级菜单 | **40% 缺失** | 在右键菜单增加双键偏置侧切换菜单 |
| **Bond: Topology ▶** | `Unspecified`, `Ring`, `Chain`, `Ring or Chain` | 仅有拓扑环识别，未作为查询标记暴露给用户 | **10% 缺失** | 补充键拓扑环境标记菜单 |
| **Bond: Reaction Center ▶** | `Center`, `Make/Break`, `Change`, `Make and Change`, `Not Center`, `Not Modified`, `Unmapped` | 未实现反应中心标记功能 | **0% 缺失** | 需补充反应中心属性标定 |
| **Bracket: Usage ▶** | 17 种聚合物类型 (`SRU`, `Mer`, `Monomer`, `Copolymer` 4种, `Crosslink` 等) | 支持聚合物括号图元绘制与普通文本下标，无 17 种标准聚合物类型的语义二级菜单 | **30% 缺失** | 需在括号右键菜单引入完整的 17 种 Usage 下拉 |
| **Bracket: Repeat / Flip ▶** | `Head-to-Tail`, `Head-to-Head`, `Either`, `No Flip`, `Flip` | 暂无聚合物头尾相连与空间翻转标记 | **0% 缺失** | 补充连接取向属性 |

---

## 3. 核心架构对齐度评价与演进建议

- **总体功能重合度与完备率**：一级主菜单约 **76%**，二级/三级专业查询子菜单约 **35%**。
- **开源重构的核心认知升级**：
  ChemDraw 不仅仅是一个“矢量绘图工具”，它深度承载着**化学结构查询语言（Query Language）**。ChemDraw 的二级子菜单（如 Substituents, Reaction Center, Bracket Usage）是专业化学家绘制可用于 SciFinder / Reaxys / 专利检索的化学母核的必备工具。
- **优先落地建议**：
  1. **主菜单二级子菜单补齐**：在 `src-tauri/src/lib.rs` 的 `struct_sub` 中补齐 `Add 3D Property ▶` 与 `Enhanced Stereochemistry ▶`。
  2. **右键上下文二级子菜单对齐**：在 `CanvasContextMenu.tsx` 中为 Atom、Bond、Bracket 分别接入完整的二级子菜单选项。
  3. **落地三大专属化学属性弹窗**：`AtomPropertiesModal`、`BondPropertiesModal`、`BracketPropertiesModal`。
