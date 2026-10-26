# ChemDraw 26 (macOS) Structure 菜单及其二级子菜单全景逆向规范文档

本规范文档基于从 macOS 本机安装的商业专业化学绘图旗舰软件 **ChemDraw Professional v26.0.0.6599 (`com.revvity.ChemDraw`)** 静态逆向提取的 XML 菜单配置、命令描述、C++/Objective-C 动态库符号及 Cocoa NIB 资源编写。

---

## 1. 目标系统与逆向基准

- **应用程序路径**：`/Applications/ChemDraw.app`
- **核心二进制与计算引擎**：
  - `ChemDrawBase.framework` (C++ 图元拓扑模型、标签展开器 `LabelExpander`、反应映射 `MapReactionAtoms`、化学计量 `CDStoichiometryGrid`)
  - `ChemDrawUI.framework` (Cocoa 界面对话框、`AtomPropertiesDialogController`、`BondPropertiesDialogController`、`NameToStructureDialogController`)
  - `CoreChemistry.framework` (底层图论计算核、Kekulé 双向转换 `ccKekulize`/`ccDekekulize`、高级立体化学 `EnhancedStereoData`、Name=Struct 解析核)
- **提取源配置文件**：
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/XML/Menus/Menus.xml`
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/ChemDraw Professional/XML/Menus/Menus.xml`
  - `/Applications/ChemDraw.app/Contents/Resources/SpecialPurpose/GUI/Common/XML/Commands/CommandDefinitions.xml`
  - `/Applications/ChemDraw.app/Contents/Frameworks/ChemDrawUI.framework/Versions/A/Resources/*.nib`

---

## 2. Structure 菜单全景与二级/多级子菜单树状层次

ChemDraw 结构系统具有严密的“**主菜单直属子菜单**”与“**微观图元/上下文级联子菜单**”双层体系。在 ChemDraw GUI 声明中，`StructureMenuID` 聚合了微观化学属性、几何力导向美化、大分子与反应排版、专利马库什扩展、高级手性立体化学、核磁波谱预测以及化合物命名双向互转等 39 项顶层菜单项，以及多达 24 个二级/三级子菜单。

```
Structure (结构菜单) [StructureMenuID]
├── Atom Properties... [MenuItem_AtomProperties] (快捷键: / 或双击原子) ──▶ 调起 AtomPropertiesDialogController.nib
│   └── [上下文级联子菜单: AtomPropertiesMenuID]
│       ├── Substituents (自由取代位点) ▶ [AtomPropertiesSubstituentsMenuID]
│       │   ├── Unspecified (未指定)
│       │   ├── Free Sites: 0 ~ 4 (自由位点: 0, 1, 2, 3, 4，弹窗支持0-15)
│       │   ├── Up To: 0 ~ 4 (最多取代: 0, 1, 2, 3, 4)
│       │   └── Exactly: 0 ~ 4 (精确取代: 0, 1, 2, 3, 4)
│       ├── Implicit Hydrogens (隐式氢) ▶ [AtomPropertiesImplicitHydrogensMenuID]
│       │   ├── Not Allowed (不允许)
│       │   └── Allowed (允许)
│       ├── Ring Bond Count (环键数量) ▶ [AtomPropertiesRingBondCountMenuID]
│       │   ├── Any (任意)
│       │   ├── No Ring Bonds (无环键/开链)
│       │   ├── As Drawn (如所绘制)
│       │   ├── Simple Ring (简单单环)
│       │   ├── Fusion (稠环接合)
│       │   └── Spiro or Higher (螺环或更高阶)
│       ├── Unsaturation (不饱和度) ▶ [AtomPropertiesUnsaturationMenuID]
│       │   ├── Unspecified (未指定)
│       │   ├── Must Be Absent (必须饱和)
│       │   └── Must Be Present (必须不饱和)
│       ├── Reaction Change (反应变化) ▶ [AtomPropertyReactionChangeMenuID]
│       │   ├── May Be Anything (允许任何变化)
│       │   └── Must Be As Specified (必须符合指定)
│       ├── Reaction Stereo (反应立体化学) ▶ [AtomPropertyReactionStereoMenuID]
│       │   ├── Any (任意)
│       │   ├── Inversion (构型翻转 / 瓦尔登翻转)
│       │   └── Retention (构型保持)
│       ├── Translation (翻译约束) ▶ [AtomPropertyTranslationMenuID]
│       │   ├── Equal (等同)
│       │   ├── Broad (宽泛)
│       │   ├── Narrow (狭窄)
│       │   └── Any (任意)
│       ├── Isotopic Abundance (同位素丰度) ▶ [AtomPropertyIsotopicAbundanceMenuID]
│       │   ├── Unspecified (未指定)
│       │   ├── Any (任意)
│       │   ├── Natural (天然丰度)
│       │   ├── Enriched (同位素富集)
│       │   ├── Deficient (同位素亏损)
│       │   └── Nonnatural (非天然丰度)
│       ├── Abnormal Valence (异常价态) ▶ [AtomPropertyAbnormalValenceMenuID]
│       │   ├── Not Allowed (不允许)
│       │   └── Allowed (允许)
│       └── Insert Generic Label (插入通配泛型基团) ▶ [AtomInsertGenericLabelMenuID]
│           └── A (非氢原子), Q (杂原子), M (金属), X (卤素), Ar (芳基), Cy (环烷基), Hal (卤素), Het (杂芳基), Alk (烷基)...
│
├── Bond Properties... [MenuItem_BondProperties] (双击化学键) ──▶ 调起 BondPropertiesDialogController.nib
│   └── [上下文级联子菜单: BondPropertiesMenuID]
│       ├── Single (单键变体) ▶ [SingleBondVariationMenuID]
│       │   ├── Plain (普通实线单键)
│       │   ├── Dashed (虚线单键)
│       │   ├── Hashed (平行细横线键)
│       │   ├── Hashed Wedged (虚楔形键 / 离开纸面)
│       │   ├── Bold (加粗实线键)
│       │   ├── Bold Wedged (实楔形键 / 朝向观察者)
│       │   ├── Hollow Wedged (空心楔形键)
│       │   ├── Dative (配位键 / 偶极箭头键)
│       │   └── Wavy (波浪键 / 未知构型 / 单双键未定)
│       ├── Double (双键变体) ▶ [DoubleBondVariationMenuID]
│       │   ├── Plain (普通双线双键)
│       │   ├── Bold (加粗双键)
│       │   ├── Double Either (顺反未知交叉双键)
│       │   ├── Tautomeric (互变异构双键)
│       │   └── Aromatic (芳香虚实共轭双键)
│       ├── Triple (三键变体) ▶ [TripleBondVariationMenuID]
│       │   └── Plain (普通三键)
│       ├── Quadruple (四重键变体) ▶ [QuadrupleBonVariationMenuID]
│       │   └── Plain (四重金属-金属配位键)
│       ├── Query (查询检索键) ▶ [QueryBondMenuID]
│       │   ├── Any (任意键级)
│       │   ├── S/D (单键或双键)
│       │   ├── S/A (单键或芳香键)
│       │   └── D/A (双键或芳香键)
│       ├── Bond Position (化学键排布位置) ▶ [BondPositionMenuID]
│       │   ├── Automatic (自动最佳居侧)
│       │   ├── Left/Top (居左/居上)
│       │   ├── Centered (完全居中对称)
│       │   └── Right/Bottom (居右/居下)
│       ├── Topology (拓扑环境约束) ▶ [BondTopologyMenuID]
│       │   ├── Unspecified (未指定)
│       │   ├── Ring (必须在环内)
│       │   ├── Chain (必须在开链上)
│       │   └── Ring or Chain (环或链均可)
│       └── Reaction Center (反应中心标定) ▶ [BondReactionCenterMenuID]
│           ├── Unspecified (未指定)
│           ├── Center (属于反应中心)
│           ├── Make/Break (形成新键或旧键断裂)
│           ├── Change (键级发生改变)
│           ├── Make and Change (成键且键级改变)
│           ├── Not Center (非反应中心)
│           ├── Not Modified (反应全流程未修饰)
│           └── Unmapped (未参与原子映射)
│
├── Bracket Properties... [MenuItem_BracketProperties] (双击聚合物括号) ──▶ 调起 BracketPropertiesDialogController.nib
│   └── [上下文级联子菜单: BracketPropertiesMenuID]
│       ├── Bracket Usage (括号聚合物用途) ▶ [BracketUsageMenuID]
│       │   ├── Unspecified (未指定)
│       │   ├── Parameterizable(#/#-#/MW) (带分子量/聚合度参数)
│       │   ├── Anypolymer (anyp) (任意聚合物)
│       │   ├── Component (c) (反应组分/配位单元)
│       │   ├── Copolymer (co) (共聚物)
│       │   ├── Copolymer, alternating (alt) (交替共聚物)
│       │   ├── Copolymer, block (blk) (嵌段共聚物)
│       │   ├── Copolymer, random (ran) (无规共聚物)
│       │   ├── Crosslink (xl) (交联网络聚合物)
│       │   ├── Generic () (通用聚合物括号)
│       │   ├── Graft (grf) (接枝共聚物)
│       │   ├── Mer (mer) (高分子链节)
│       │   ├── Mixture, ordered (f) (有序配比混合物)
│       │   ├── Mixture, unordered (mix) (无序混合物)
│       │   ├── Modification (mod) (化学修饰组分)
│       │   ├── Monomer (mon) (单体单元)
│       │   ├── Multiple Group (#) (重复基团倍数)
│       │   └── SRU (n) (结构重复单元 Structural Repeating Unit)
│       ├── Repeat Pattern (连接重复方向) ▶ [BracketRepeatPatternMenuID]
│       │   ├── Head-to-Tail (头尾相连)
│       │   ├── Head-to-Head (头头相连)
│       │   └── Either/Unknown (任意或未知)
│       └── Flip Type (空间翻转取向) ▶ [BracketFlipTypeMenuID]
│           ├── Unspecified (未指定)
│           ├── No Flip (不翻转)
│           └── Flip (空间取向翻转)
│
├── ---------------------------------------- [Separator]
├── Check Structure (检查结构合法性) [MenuItem_CheckStructure] (Shift+Cmd+K)
├── Clean Up Structure (2D 结构美化) [MenuItem_CleanUpStructure] (Cmd+K)
├── Clean Up Reaction (反应路线对齐美化) [MenuItem_CleanUpReaction] (Shift+Cmd+X)
├── Augmented Clean Up Reaction (高级智能反应排版) [MenuItem_AugmentedCleanUpReaction]
├── Clean Up Biopolymer (生物大分子折叠排版) [MenuItem_CleanUpSequence]
├── 3D Clean Up (2D 生成 3D 构象) [MenuItem_2DTo3D] (Shift+Cmd+J)
├── Expand Label (展开官能团缩写) [MenuItem_ExpandLabel]
├── Contract Label (收缩为缩写基团) [MenuItem_ContractLabel]
├── Expand Generic Structure (展开马库什通用结构) [MenuItem_ExpandGenericStructure]
├── Expand Generic Structure to SDF... (马库什批量导出 SDF) [MenuItem_ExpandGenericStructureToSD]
├── Toggle Aromatic Display (凯库勒/芳香环显示切换) [MenuItem_ToggleKekulization] (Option+Cmd+K)
├── Toggle Hydrogen Display (切换显式氢显示) [MenuItem_ToggleHydrogenDisplay]
├── Structure Perspective (切换 3D 透视缩放深度投影) [MenuItem_ToggleStructurePerspective] (Option+Cmd+S)
├── ---------------------------------------- [Separator]
├── Add Multi-Center Attachment (添加多中心环配位节点) [MenuItem_AddMultiCenterAttachment]
├── Add Variable Attachment (添加可变位置连接点) [MenuItem_AddVariableAttachment]
├── R-Logic Query... (马库什 R-基团逻辑设置) [MenuItem_RLogicQuery] ──▶ 调起 RLogicDialogController.nib
├── Add 3D Property ▶ (直属二级菜单: 添加三维几何属性) [MenuItem_Structure_Add3DProperties -> Add3DPropertyMenuID]
│   ├── Angle (键角量测约束 / 3点) [MenuItem_Add3DProperty_Angle]
│   ├── Dihedral (二面角量测约束 / 4点) [MenuItem_Add3DProperty_Dihedral]
│   ├── Distance (空间距离约束 / 2点) [MenuItem_Add3DProperty_Distance]
│   ├── Line (空间参考轴线) [MenuItem_Add3DProperty_Line]
│   ├── Plane (空间参考平面) [MenuItem_Add3DProperty_Plane]
│   ├── Exclusion Sphere (空间位阻排斥球) [MenuItem_Add3DProperty_ExclusionSphere]
│   ├── Normal (法向量) [MenuItem_Add3DProperty_Normal]
│   ├── Point (三维自由参考点) [MenuItem_Add3DProperty_Point]
│   └── Centroid (多原子几何质心) [MenuItem_Add3DProperty_Centroid]
├── Enhanced Stereochemistry ▶ (直属二级菜单: 扩展手性立体化学) [MenuItem_Structure_EnhancedStereochemistry -> EnhancedStereochemistryMenuID]
│   ├── Clear All (清除所有手性标记) [MenuItem_EnhancedStereochemistry_ClearAll]
│   ├── Mark as Absolute (标记为绝对手性单对映体: ABS) [MenuItem_EnhancedStereochemistry_MarkAsAbsolute]
│   ├── Create Or Group (创建相对手性组: or1, or2...) [MenuItem_EnhancedStereochemistry_CreateOrGroup]
│   └── Create And Group (创建外消旋混合组: &1, &2...) [MenuItem_EnhancedStereochemistry_CreateAndGroup]
├── ---------------------------------------- [Separator]
├── Map Reaction Atoms (反应物-产物原子示踪映射) [MenuItem_MapReactionAtoms]
├── Clear Reaction Map (清除原子映射编号) [MenuItem_ClearReactionMap]
├── Analyze Stoichiometry (反应物料衡算与化学计量分析) [MenuItem_AnalyzeStoichiometry]
├── Autonumber Reaction (反应路线组分自动编号) [MenuItem_AutoNumberReaction]
├── Clear Reaction Numbers (清除反应编号) [MenuItem_AutoNumberReactionClear]
├── ---------------------------------------- [Separator]
├── Predict ¹H-NMR Shifts (预测 ¹H-NMR 核磁共振氢谱) [MenuItem_Predict1HNMR]
├── Predict ¹³C-NMR Shifts (预测 ¹³C-NMR 核磁共振碳谱) [MenuItem_Predict13CNMR]
├── Make Spectrum-Structure Assignment (谱峰与结构原子交联绑定) [MenuItem_MakeSpectrumStructureAssignment]
├── Clear Spectrum-Structure Assignment (解除谱峰与原子交联) [MenuItem_ClearSpectrumStructureAssignment]
├── ---------------------------------------- [Separator]
├── Add Structure to Dictionary... (添加分子到本地化学字典) [MenuItem_AddStructToDictionary] ──▶ 调起 NamedStructureAddDialogController.nib
├── Define Nickname... (定义新基团缩写) [MenuItem_DefineNickname] ──▶ 调起 NicknamesEditorDialog.nib
├── Convert Name to Structure (化学英文名称转分子结构) [MenuItem_ConvertNameToStructure] (Shift+Cmd+N) ──▶ 调起 NameToStructureDialogController.nib
└── Convert Structure to Name (结构反推生成 IUPAC 名称) [MenuItem_ConvertStructureToName] (Option+Cmd+N)
```

---

## 3. Structure 直属二级子菜单深度规范 (Category A)

### 3.1 `Add 3D Property ▶` (添加三维几何特征与约束)

- **Menu ID**: `Add3DPropertyMenuID`
- **触发入口**: `Structure -> Add 3D Property`
- **底层 C++ 实现**: `ChemDrawBase::Add3DPropertyPointdb`, `ChemDrawUI::Track3DProperty`
- **化学意义与工业用途**:
  在药物分子设计 (SAR) 与晶体工程中，需要在 2D/3D 画卷上建立受体-配体药效团约束（Pharmacophore Constraints）。用户选中若干关键原子后，通过该二级子菜单为分子添加空间拓扑参照物：
  1. **Angle (键角约束)**：要求选定 3 个原子，测量并标注空间夹角（如 sp2 碳的 120°，或受体口袋结合角）。
  2. **Dihedral (二面角/扭转角)**：要求选定 4 个原子，标定围绕中间单键旋转的二面角（用于构象分析与低能阻转异构体锁定）。
  3. **Distance (空间距离约束)**：要求选定 2 个原子，生成一条虚线测量两点欧几里得距离 r = sqrt(dx^2 + dy^2 + dz^2)。
  4. **Line (空间参考线)**：基于 2 个原子定义一条无限或有限的参照几何轴线（如双极矩轴、分子惯量主轴）。
  5. **Plane (参考平面)**：基于 3 个非共线原子定义一个最小二乘拟合参考平面（用于标注芳香环平面堆积 pi-pi Stacking）。
  6. **Exclusion Sphere (空间排斥球)**：在指定原子周围以指定半径 R 绘制半透明位阻球体，标定受体口袋中禁止配体基团伸入的禁阻区域。
  7. **Normal (法向量)**：从指定参考平面或环中心垂直射出的矢量线，标定环芳香体系的偶极方向或配位朝向。
  8. **Point (空间参考点)**：在三维空间定义一个虚拟特征点（Dummy Point / Feature Point）。
  9. **Centroid (几何质心)**：计算选定多原子环（如环戊二烯基、苯环）的平均坐标质心，常作为多中心配位键（如茂金属二茂铁配位键）的锚定靶点。

### 3.2 `Enhanced Stereochemistry ▶` (扩展手性立体化学群组)

- **Menu ID**: `EnhancedStereochemistryMenuID`
- **触发入口**: `Structure -> Enhanced Stereochemistry`
- **底层 C++ 实现**: `CDAtom::SetEnhancedStereoTypeAndGroupNumber`, `CDFragment::CollectExistingGroups`, `CDFragment::GetNextAvailableGroupNumber`
- **化学行业标准**:
  遵循 IUPAC 2006 与 MDL Enhanced Stereochemistry 规范，超越传统仅靠楔形/虚线键无法区分外消旋体与相对顺反的局限：
  1. **Clear All (清除所有手性标号)**：
     - 指令: `changeEnhancedStereochemistry_ClearAll`
     - 效果: 将选定原子上的扩展手性标记全部置空 (`None`)，恢复为默认的传统绝对手性解释。
  2. **Mark as Absolute (标记为已知绝对构型)**：
     - 指令: `changeEnhancedStereochemistry_MarkAsAbsolute`
     - 效果: 明确标注选定手性中心为单一对映异构体，图元旁边渲染 `(abs)` 标签。CDXML 序列化属性 `EnhancedStereoType="Absolute"`。
  3. **Create Or Group (创建相对手性组: or1, or2...)**：
     - 指令: `changeEnhancedStereochemistry_CreateOrGroup`
     - 效果: 标定一组手性中心之间的相对立体关系已知（如顺式或反式已知），但体系整体的绝对手性未知（可能为该构型，或者为其对映体之一）。图元标注为 `or1`, `or2`...。CDXML 序列化属性 `EnhancedStereoType="Or" EnhancedStereoGroupNum="1"`。
  4. **Create And Group (创建外消旋/等比混合组: &1, &2...)**：
     - 指令: `changeEnhancedStereochemistry_CreateAndGroup`
     - 效果: 标定选定手性中心代表两种对映异构体的混合物（如合成外消旋体、未分离的手性混合批次）。图元标注为 `&1`, `&2`...。CDXML 序列化属性 `EnhancedStereoType="And" EnhancedStereoGroupNum="1"`。

---

## 4. 结构属性与查询级联二级/三级子菜单深度规范 (Category B)

### 4.1 原子查询与微观属性子菜单 (`AtomPropertiesMenuID`)

当用户通过主菜单 `Structure -> Atom Properties...`，快捷键 `/`，或右键点击原子时，调起微观属性与化学查询二级子菜单：

| 子菜单名称 | Menu ID | 项数 | 包含指令与化学取值含义 |
|---|---|---|---|
| **Substituents ▶** | `AtomPropertiesSubstituentsMenuID` | 16 项 | • `Unspecified` (默认)<br>• `Free Sites: 0 ~ 4` (限制剩余可连接其他原子的未饱和键数)<br>• `Up To: 0 ~ 4` (最多允许连接的外部取代基数量)<br>• `Exactly: 0 ~ 4` (精确限定连接外部原子的数量) |
| **Implicit Hydrogens ▶** | `AtomPropertiesImplicitHydrogensMenuID`| 2 项 | • `Not Allowed` (禁止任何隐式氢连接，必须全为显式骨架)<br>• `Allowed` (允许隐式氢饱和原子未用价态) |
| **Ring Bond Count ▶** | `AtomPropertiesRingBondCountMenuID` | 6 项 | • `Any` (任意环键数)<br>• `No Ring Bonds` (无环键，强制该原子处于开链直链脂肪族)<br>• `As Drawn` (保持绘制时的环数)<br>• `Simple Ring` (简单单环，仅处于一个独立环中)<br>• `Fusion` (稠合环接合原子，如十氢萘桥头碳)<br>• `Spiro or Higher` (螺原子或更高复杂环节点) |
| **Unsaturation ▶** | `AtomPropertiesUnsaturationMenuID` | 3 项 | • `Unspecified` (未指定)<br>• `Must Be Absent` (必须为单键完全饱和原子)<br>• `Must Be Present` (必须含至少一个双键/三键/芳香键的不饱和原子) |
| **Reaction Change ▶** | `AtomPropertyReactionChangeMenuID` | 2 项 | • `May Be Anything` (在反应方程式中允许发生任意成断键)<br>• `Must Be As Specified` (在反应前后价键必须严格保持指定) |
| **Reaction Stereo ▶** | `AtomPropertyReactionStereoMenuID` | 3 项 | • `Any` (任意立体构型结果)<br>• `Inversion` (发生亲核取代翻转，如 SN2 瓦尔登翻转)<br>• `Retention` (构型保持，如邻基参与效应构型不变) |
| **Translation ▶** | `AtomPropertyTranslationMenuID` | 4 项 | • `Equal` (同等映射)<br>• `Broad` (宽泛匹配)<br>• `Narrow` (狭窄精确匹配)<br>• `Any` (任意) |
| **Isotopic Abundance ▶**| `AtomPropertyIsotopicAbundanceMenuID` | 6 项 | • `Unspecified`<br>• `Any`<br>• `Natural` (天然同位素丰度)<br>• `Enriched` (高富集同位素，如 13C > 99%, D > 99.8%, 18O)<br>• `Deficient` (同位素贫化)<br>• `Nonnatural` (非天然核素) |
| **Abnormal Valence ▶** | `AtomPropertyAbnormalValenceMenuID` | 2 项 | • `Not Allowed` (必须遵循八隅体标准价态，否则报化学红框预警)<br>• `Allowed` (允许五配位磷、六配位硫、超价碘等非标准价态) |
| **Insert Generic Label ▶**| `AtomInsertGenericLabelMenuID` | 动态 | 专利/组合化学通配符：<br>• `A` (Any non-hydrogen atom, 任意非氢原子)<br>• `Q` (Any heteroatom, 任意杂原子 N, O, S, P...)<br>• `M` (Any metal, 任意金属元素)<br>• `X` (Any halogen, 任意卤素 F, Cl, Br, I, At)<br>• `Ar` (Aryl group, 芳香基团)<br>• `Cy` (Cycloalkyl, 环烷基)<br>• `Hal` (Halogen, 卤基)<br>• `Het` (Heteroaryl, 杂芳基)<br>• `Alk` (Alkyl, 脂肪族烷基) |

### 4.2 化学键变体与查询子菜单 (`BondPropertiesMenuID`)

当用户通过主菜单 `Structure -> Bond Properties...` 或右键点击化学键时，调起化学键变体与拓扑二级子菜单：

| 子菜单名称 | Menu ID | 项数 | 包含指令与化学取值含义 |
|---|---|---|---|
| **Single ▶** | `SingleBondVariationMenuID` | 9 项 | • `Plain` (标准实线单键，键级 1.0)<br>• `Dashed` (虚线单键，氢键或过渡态弱相互作用)<br>• `Hashed` (平行细横线单键)<br>• `Hashed Wedged` (反向虚楔形键，伸向纸面后方，alpha-键)<br>• `Bold` (加粗实线键，强化立体骨架层深)<br>• `Bold Wedged` (实心粗楔形键，伸向纸面前方，beta-键)<br>• `Hollow Wedged` (空心楔形键，配位立体取向)<br>• `Dative` (配位偶极键，带方向指示电子对供受体)<br>• `Wavy` (波浪起伏键，顺反未知、手性未定或单双键未定) |
| **Double ▶** | `DoubleBondVariationMenuID` | 5 项 | • `Plain` (标准平行双线双键，键级 2.0)<br>• `Bold` (加粗双键)<br>• `Double Either` (交叉双键，顺反异构体 E/Z 混合物或构型未定)<br>• `Tautomeric` (互变异构双键，如烯醇-酮互变动态键)<br>• `Aromatic` (芳香虚实共轭双键，键级 1.5) |
| **Triple ▶** | `TripleBondVariationMenuID` | 1 项 | • `Plain` (标准对称三线三键，键级 3.0，炔烃与腈) |
| **Quadruple ▶** | `QuadrupleBonVariationMenuID`| 1 项 | • `Plain` (四重金属键，如醋酸亚铬 [Cr2(OAc)4] 中四条平行线键) |
| **Query Bonds ▶**| `QueryBondMenuID` | 4 项 | • `Any` (数据库检索时匹配任意键级)<br>• `S/D` (仅匹配单键或双键)<br>• `S/A` (仅匹配单键或芳香键)<br>• `D/A` (仅匹配双键或芳香键) |
| **Bond Position ▶**| `BondPositionMenuID` | 4 项 | 控制双键次键的绘制偏移侧：<br>• `Automatic` (算法根据环内斥力自动居于环内或低位阻侧)<br>• `Left/Top` (次键偏移至主键左侧或上方)<br>• `Centered` (双线对称平分居中)<br>• `Right/Bottom` (次键偏移至主键右侧或下方) |
| **Topology ▶** | `BondTopologyMenuID` | 4 项 | • `Unspecified` (拓扑未指定)<br>• `Ring` (限定检索时该键必须为环中闭合键)<br>• `Chain` (限定检索时该键必须为非环开链键)<br>• `Ring or Chain` (环或开链均可) |
| **Reaction Center ▶**| `BondReactionCenterMenuID`| 8 项 | 专利与反应检索核心标记：<br>• `Unspecified` (未指定)<br>• `Center` (属于反应中心核心位点)<br>• `Make/Break` (反应过程中该化学键生成或断开)<br>• `Change` (键级在反应前后发生变化，如双键加成变为单键)<br>• `Make and Change` (成键且键级发生变化)<br>• `Not Center` (明确排除为反应中心)<br>• `Not Modified` (整个反应过程中该化学键保持完整且键级不变)<br>• `Unmapped` (不参与反应原子映射) |

### 4.3 聚合物与括号属性子菜单 (`BracketPropertiesMenuID`)

当用户通过主菜单 `Structure -> Bracket Properties...` 或右键点击聚合物括号时调起：

| 子菜单名称 | Menu ID | 项数 | 包含指令与化学取值含义 |
|---|---|---|---|
| **Bracket Usage ▶** | `BracketUsageMenuID` | 17 项 | • `Unspecified` (未指定)<br>• `Parameterizable(#/#-#/MW)` (带参数多重组或分子量聚合度)<br>• `Anypolymer (anyp)` (任意大分子聚合物)<br>• `Component (c)` (独立物料平衡反应组分或结晶溶剂配比)<br>• `Copolymer (co)` (通用共聚物)<br>• `Copolymer, alternating (alt)` (严格交替共聚物 -[A-B]n-)<br>• `Copolymer, block (blk)` (嵌段共聚物 -[A]n-[B]m-)<br>• `Copolymer, random (ran)` (无规共聚物)<br>• `Crosslink (xl)` (网状交联聚合物)<br>• `Generic ()` (空括号/通配基团)<br>• `Graft (grf)` (接枝共聚物)<br>• `Mer (mer)` (高分子链节重复单元)<br>• `Mixture, ordered (f)` (固定配比有序混合物)<br>• `Mixture, unordered (mix)` (任意比例混合物)<br>• `Modification (mod)` (多肽或聚合物侧链化学修饰)<br>• `Monomer (mon)` (聚合反应单体)<br>• `Multiple Group (#)` (基团重复系数，如下标 3 代表 tri-group)<br>• `SRU (n)` (结构重复单元 Structural Repeating Unit，聚乙烯 -[CH2CH2]n-) |
| **Repeat Pattern ▶**| `BracketRepeatPatternMenuID`| 3 项 | • `Head-to-Tail` (头尾连接，如天然聚异戊二烯)<br>• `Head-to-Head` (头头相连，聚合物异构体)<br>• `Either/Unknown` (任意或连接方向未知) |
| **Flip Type ▶** | `BracketFlipTypeMenuID` | 3 项 | • `Unspecified` (未指定)<br>• `No Flip` (沿聚合物轴向不发生空间翻转)<br>• `Flip` (沿聚合物主链轴向发生 180° 翻转镜像) |

---

## 5. 核心对话框 NIB 结构逆向与字段数据绑定

ChemDraw 的属性设置既支持快速二级子菜单选择，也支持调起完整的系统模态对话框。通过对 `ChemDrawUI.framework` 中提取的 Cocoa NIB 二进制解构，其内部字段与数据绑定规范如下：

### 5.1 `AtomPropertiesDialogController.nib`
- **Controller 类**: `AtomPropertiesDialogController`
- **Presenter 类**: `AtomPropertiesDialogPresenter`
- **窗口标题**: `Atom Properties`
- **核心控件与绑定数据 Key**:
  1. `Substituents:`
     - `self.substituentOptions`: 下拉选择 `Unspecified`, `Free Sites`, `Up To`, `Exactly`
     - `self.substituentCount`: 数值步进器（Stepper），范围 0 ~ 15，关联 `minSubstituentsNumber` 与 `maxSubstituentsNumber`
     - `self.enableSubstituents`: 布尔开关，当选择非 `Unspecified` 时激活步进器
  2. `Implicit Hydrogens:`
     - `self.implicitHydrogenOptions`: 下拉选择 `Allowed`, `Not allowed`
  3. `Ring Bond Count:`
     - `self.ringBondCountOptions`: 下拉选择 `Any`, `No ring bonds`, `As drawn`, `Simple ring`, `Fusion`, `Spiro or higher`
  4. `Unsaturation:`
     - `self.unsaturationOptions`: 下拉选择 `Unspecified`, `Must be absent`, `Must be present`
  5. `Reaction Stereo:`
     - `self.rxnStereoOptions`: 下拉选择 `Any`, `Inversion`, `Retention`
  6. `Translation:`
     - `self.translationOptions`: 下拉选择 `Equal`, `Broad`, `Narrow`, `Any`
  7. `Isotope:`
     - `self.isotope`: 文本数值输入框，支持输入质量数（如 `13`, `14`, `2`），留空表示天然同位素
  8. `Charge:`
     - `self.chargeOptions`: 下拉选择或输入，支持 -4 ~ +4 整数形式电荷
  9. `Abnormal Valence:`
     - `self.abValenceOptions`: 下拉选择 `Not allowed`, `Allowed`
  10. `Enhanced Stereochemistry:`
     - `self.enhancedStereoOptions`: 下拉选择 `None`, `Absolute`, `Or group`, `And group`

### 5.2 `BondPropertiesDialogController.nib`
- **Controller 类**: `BondPropertiesDialogController`
- **Presenter 类**: `BondPropertiesDialogPresenter`
- **窗口标题**: `Bond Properties`
- **核心控件与绑定数据 Key**:
  1. `Bond Type:`
     - `self.bondTypes`: 下拉单选 `Single`, `Double`, `Triple`, `Quadruple`, `Dashed`, `Hashed`, `Wedged`, `Dative`, `Wavy`, `Any`, `S/D`, `S/A`, `D/A`
     - 绑定索引: `self.selectedBondTypeItemIndex`
  2. `Topology:`
     - `self.topologies`: 下拉单选 `Unspecified`, `Ring`, `Chain`, `Ring or Chain`
     - 绑定索引: `self.selectedTopologyItemIndex`
  3. `Reaction Center:`
     - `self.reactionCenters`: 下拉单选 `Unspecified`, `Center`, `Make/Break`, `Change`, `Make and Change`, `Not Center`, `Not Modified`, `Unmapped`
     - 绑定索引: `self.selectedReactionCenterItemIndex`

### 5.3 `BracketPropertiesDialogController.nib`
- **Controller 类**: `BracketPropertiesDialogController`
- **Presenter 类**: `BracketPropertiesDialogPresenter`
- **窗口标题**: `Bracket Properties`
- **核心控件与绑定数据 Key**:
  1. `Bracket Usage:`
     - `self.usageTypes`: 下拉选择 17 种聚合物类型（SRU, Mer, Monomer, Copolymer ran/blk/alt 等）
     - 绑定索引: `self.selectedUsageTypeIndex`
  2. `Repeat Pattern:`
     - `self.repeatPatterns`: 下拉选择 `Head-to-Tail`, `Head-to-Head`, `Either/Unknown`
     - 状态控制: `self.repeatPatternEnabled`（仅当 Usage 为共聚物或 SRU 时启用）
  3. `Flip Type:`
     - `self.flipTypes`: 下拉选择 `Unspecified`, `No Flip`, `Flip`
     - 状态控制: `self.flipTypeEnabled`
  4. `Repeat Count / Label:`
     - `repeatCountField`: 文本框，输入聚合物下标（如 `n`, `x`, `2-4`, `MW: 50,000`）
     - 状态控制: `self.repeatCountFieldHidden`

### 5.4 `RLogicDialogController.nib`
- **Controller 类**: `RLogicDialogController`
- **功能**: 马库什（Markush）专利化学式中配置各 R-取代基的依存逻辑：
  - `R-Group:` 选择当前配置的 R1, R2, R3...
  - `Occurrence:` 指定出现频次（如 0, 1, 1-3）
  - `RestH:` 当未取代时是否默认为氢原子补齐
  - `Condition (If... Then...):` 例如 `IF R1 THEN R2`，强制若指定了 R1 取代基，则 R2 必须存在

---

## 6. 底层数据交换与 CDXML 序列化表现规范

ChemDraw 在保存为 `.cdxml` 格式时，所有的二级子菜单属性均会严格映射到 XML 标签与属性值中：

### 6.1 原子属性与查询属性 CDXML 映射
```xml
<!-- 具有丰富查询属性与扩展手性的原子节点 -->
<n id="10" Element="6" 
   NumHydrogens="0" 
   Charge="0" 
   Isotope="13" 
   Substituents="FreeSites" 
   FreeSites="2" 
   ImplicitHydrogens="No" 
   RingBondCount="SimpleRing" 
   Unsaturation="MustBeUnsaturated" 
   ReactionStereo="Inversion" 
   AbnormalValence="Allowed" 
   EnhancedStereoType="Or" 
   EnhancedStereoGroupNum="1" />
```

### 6.2 化学键变体与查询属性 CDXML 映射
```xml
<!-- 具有拓扑与反应中心属性的化学键节点 -->
<b id="25" B="10" E="11" 
   Order="1" 
   Display="WedgedHashBegin" 
   Topology="Ring" 
   ReactionCenter="MakeOrBreak" 
   DoublePosition="Right" />
```

### 6.3 聚合物括号 CDXML 映射
```xml
<!-- 结构重复单元 SRU 聚合物括号 -->
<bracketedgroup id="30" 
   BracketedObjectIDs="10 11 12 13" 
   BracketUsage="SRU" 
   PolymerRepeatPattern="HeadToTail" 
   PolymerFlipType="NoFlip" 
   RepeatCount="n" />
```

---

## 7. 总结与 ChemDraw-RS 演进启示

通过本次对 ChemDraw Professional 的 Structure 菜单完整二级/多级子菜单的深入逆向，我们明确了：
1. **化学软件不仅是图形绘制工具，更是化学语义与查询约束编辑器**：二级子菜单中多达 70% 的功能直接服务于数据库子结构检索（Substructure Query）、反应检索（Reaction Search）以及专利马库什权利要求描述。
2. **两级交互相辅相成**：
   - 快捷二级子菜单：满足高级实验化学家一键切换键型（单键9种变体、双键5种变体）、一键指派外消旋混合物（`&1`）、一键指派相对手性（`or1`）的高频操作。
   - 独立专业模态对话框：在需要综合设置多个互相关联属性（如取代位点+环键数+隐式氢）时，提供一次性集中确认界面。
3. **ChemDraw-RS 的后续落地重点**：
   - 在顶层 Structure 菜单中完整补齐 `Add 3D Property ▶` 与 `Enhanced Stereochemistry ▶` 二级菜单。
   - 在图元上下文右键菜单与微观属性面板中，完整引入 `Substituents`, `Ring Bond Count`, `Reaction Center`, `Polymer Bracket Usage` 等二级下拉菜单。
   - 落地 `AtomPropertiesModal`, `BondPropertiesModal`, `BracketPropertiesModal` 三大核心弹窗，全面实现与 ChemDraw 的工业级化学体验对齐。
