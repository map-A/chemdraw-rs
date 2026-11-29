# ChemDraw 26 Object (对象) 菜单逆向工程与技术规范

本规范基于商业专业化学绘图旗舰软件 **ChemDraw Professional (v26.0.0.6599, macOS Universal)** 的核心二进制库与资源文件（`/Applications/ChemDraw.app`、`ChemDrawBase.framework`、`ChemDrawUI.framework`、`Menus.xml`、`CommandDefinitions.xml` 及 Cocoa NIB）提取的原始事实，对 `Object` (对象) 菜单体系进行全景逆向解析与规范归档。

---

## 1. Object 菜单完整拓扑层级 (Architecture Topology)

ChemDraw 的 `Object` 菜单由 **24 项一级操作** 与 **4 大二级级联子菜单**（共计 **41 项功能与命令**）构成：

```
Object (对象菜单) [ObjectMenuID]
├── Object Settings... (对象样式与几何参数设置) [MenuItem_ObjectSettings] ──▶ showObjectSettingsDialog
├── Apply Object Settings from (应用对象样式来源) ▶ [ApplyObjectSettingsMenuID]
│   ├── Other... (从外部样式/画卷文件加载) [MenuItem_AskForOtherObjectSettingsToApply]
│   ├── Current Document (从当前画卷样式恢复) [MenuItem_ApplyObjectSettingsFromCurrentDocument]
│   └── ---------------------------------------- [Separator]
│   └── [List of Templates for Object Settings (动态加载期刊样式模板列表)]
├── Fixed Lengths (固定键长约束切换) [MenuItem_ToggleFixedLengths] (⌘L) ──▶ toggleFixedBondLengths
├── Fixed Angles (固定键角 30°/120° 约束切换) [MenuItem_ToggleFixedANgles] (⌘E) ──▶ toggleFixedBondAngles
├── Show Stereochemistry (显示手性 R/S & E/Z 标记显隐) [MenuItem_ToggleShowingStereochemistry] ──▶ toggleStereochemistry
├── ---------------------------------------- [Separator]
├── Attach Data... (挂载自定义化学数据键值对) [MenuItem_AttachData] ──▶ attachDataToObject
├── Annotate... (对象化学与元数据注释) [MenuItem_AnnotateObject] ──▶ showAnnotationDialog
├── ---------------------------------------- [Separator]
├── Center on Page (选中对象居中到当前页面版心) [MenuItem_CenterObjectOnPage] ──▶ centerObjectOnPage
├── Align (对象几何对齐) ▶ [AlignObjectsMenuID]
│   ├── Left edges (左边缘对齐) [MenuItem_AlignObjectsLeft] (⌥⇧⌘L) ──▶ alignLeftEdges
│   ├── L/R centers (水平中心居中对齐) [MenuItem_AlignObjectsHorizontalCenter] (⌥⇧⌘C) ──▶ alignLeftRightCenters
│   ├── Right edges (右边缘对齐) [MenuItem_AlignObjectsRight] (⌥⇧⌘R) ──▶ alignRightEdges
│   ├── ------------------------------------ [Separator]
│   ├── Top edges (顶边缘对齐) [MenuItem_AlignObjectsTop] (⌥⇧⌘T) ──▶ alignTopEdges
│   ├── T/B centers (垂直中心居中对齐) [MenuItem_AlignObjectsVerticalCenter] (⌥⇧⌘M) ──▶ alignTopBottomCenters
│   └── Bottom edges (底边缘对齐) [MenuItem_AlignObjectsBottom] (⌥⇧⌘B) ──▶ alignBottomEdges
├── Distribute (对象等间距分布) ▶ [DistributeObjectsMenuID]
│   ├── Horizontally (水平均匀分布) [MenuItem_DistributeHorizontally] (⌥⇧⌘H) ──▶ distributeObjectsHorizontally
│   └── Vertically (垂直均匀分布) [MenuItem_DistributeVertically] (⌥⇧⌘V) ──▶ distributeObjectsVertically
├── Add Frame (为选中对象包裹图元外框) ▶ [AddFrameToObjectsMenuID]
│   ├── Brackets (方括号外框 [ ]) [MenuItem_AddBracketsFrame] ──▶ addFrame_Brackets
│   ├── Parentheses (圆括号外框 ( )) [MenuItem_AddParenthesisFrame] ──▶ addFrame_Parenthesis
│   ├── Braces (花括号外框 { }) [MenuItem_AddBracesFrame] ──▶ addFrame_Braces
│   ├── Rectangle (直角矩形框) [MenuItem_AddRectangleFrame] ──▶ addFrame_Rectangle
│   ├── Rounded Rectangle (圆角矩形框) [MenuItem_AddRoundedRectangleFrame] ──▶ addFrame_RoundedRectangle
│   ├── Rectangle with Shadow (带投影直角矩形框) [MenuItem_AddShadowedRectangleFrame] ──▶ addFrame_ShadowedRectangle
│   └── Rounded Rectangle with Shadow (带投影圆角矩形框) [MenuItem_AddShadowedRoundedRectangleFrame] ──▶ addFrame_ShadowedRoundRectangle
├── ---------------------------------------- [Separator]
├── Group (组合图元对象) [MenuItem_GroupObjects] (⌘G) ──▶ group
├── Ungroup (取消图元组合) [MenuItem_UngroupObjects] (⇧⌘G) ──▶ ungroup
├── Join (图元结合与节点融合) [MenuItem_JoinObjectsToGroup] (⌘J) ──▶ joinObjectToGroup
├── ---------------------------------------- [Separator]
├── Bring to Front (置于顶层) [MenuItem_BringObjectToFront] (⌘[) ──▶ bringToFront
├── Send to Back (置于底层) [MenuItem_SendObjectToBack] (⌘]) ──▶ sendToBack
├── Flatten (三维降阶压平至单一二维平面) [MenuItem_FlattenObjects] ──▶ flattenObjects
├── ---------------------------------------- [Separator]
├── Flip Horizontal (水平对称镜像翻转) [MenuItem_FlipObjectHorizontal] ──▶ flipObjectsHorizontal
├── Flip Vertical (垂直对称镜像翻转) [MenuItem_FlipOjbectVertical] ──▶ flipObjectsVertical
├── Rotate 180° Horizontal (绕 X 轴空间翻转 180°) [MenuItem_Rotate180Horizontal] (⇧⌘H) ──▶ rotateObjects180Horizontal
├── Rotate 180° Vertical (绕 Y 轴空间翻转 180°) [MenuItem_Rotate180Vertical] (⇧⌘V) ──▶ rotateObjects180Vertical
├── Rotate... (自定义角度精确旋转对话框) [MenuItem_ShowRotateObjectDialog] (⌘R) ──▶ showRotationDialog
└── Scale... (缩放比例与键长标准化对话框) [MenuItem_ShowScaleObjectDialog] (⌘K) ──▶ showScaleDialog
```

---

## 2. 核心底层机理与算法模型 (Deep Technical Analysis)

### 2.1 对齐与分布算法 (Alignment & Distribution Engine)
在 `ChemDrawBase.framework` 中，几何图元集合通过 `CdSelection` 传递至 `Page::AlignObjects()`：
1. **边界盒计算 (Bounding Box Calculation)**：
   计算选中所有图元在绝对坐标系下的外包围矩形 $R_{union} = [x_{min}, y_{min}, x_{max}, y_{max}]$。
2. **中心与基准点计算**：
   - `L/R centers`：对齐基准线为 $X_{mid} = \frac{x_{min} + x_{max}}{2}$。每个独立对象 $i$ 按自身质心 $X_{c,i}$ 偏移：$\Delta x_i = X_{mid} - X_{c,i}$。
   - `T/B centers`：对齐基准线为 $Y_{mid} = \frac{y_{min} + y_{max}}{2}$。每个独立对象 $i$ 按自身质心 $Y_{c,i}$ 偏移：$\Delta y_i = Y_{mid} - Y_{c,i}$。
   - 快捷键体系采用标准修饰键 `⌥⇧⌘ + 方向首字母`：`L` (Left), `C` (Center H), `R` (Right), `T` (Top), `M` (Middle V), `B` (Bottom)。
3. **等间距分布 (Distribution Engine)**：
   - `distributeObjectsHorizontally` (⌥⇧⌘H)：保持最左和最右对象的相对位置不变，中间 $N-2$ 个对象的水平间距均分：$\text{gap} = \frac{(x_{max} - x_{min}) - \sum W_i}{N - 1}$。
   - `distributeObjectsVertically` (⌥⇧⌘V)：保持最顶和最底对象的相对位置不变，均分纵向净间距。

### 2.2 几何变换与三维翻转 (Transforms & 180° Rotations)
ChemDraw 将几何变换细分为二维平面镜像和空间翻转：
1. **平面镜像翻转 (Planar Reflection)**：
   - `Flip Horizontal`：关于几何中心垂线 $x = X_c$ 进行对称变换：$(x, y) \mapsto (2X_c - x, y)$。注意：若分子中包含楔形立体键 (`Wedge` / `Hash`)，平面翻转将改变手性构型。
   - `Flip Vertical`：关于几何中心水平线 $y = Y_c$ 进行对称变换：$(x, y) \mapsto (x, 2Y_c - y)$。
2. **180° 旋转 (Rotate 180° Horizontal / Vertical, ⇧⌘H / ⇧⌘V)**：
   - 对应图形学中绕几何中心法向旋转，并保持原子立体键手性（楔形键反转为虚线楔形键，保持分子的真正空间构型不变）。
3. **旋转对话框 (RotateDialogController.nib, ⌘R)**：
   - 参数：任意角度 `Angle` (支持负数及浮点数)、方向单选（`Clockwise` / `Counterclockwise`）、`Rotate atom labels` (是否旋转文本标签方向)。
4. **缩放对话框 (ScaleDialogController.nib, ⌘K)**：
   - 双重缩放模式：
     a. **百分比缩放 (Percentage Scale)**：按比例比例缩放（如 `120%`）。
     b. **固定键长标准化 (Fixed Length Standard)**：输入目标基准键长（如 `0.4167 in` / `30.0 px`），自动调整分子尺寸使得中位数键长（median bond length）严格等于该目标值。
     c. `Scale atom labels and settings`：同步缩放文本字号与样式线宽。

### 2.3 外框包裹算法 (Add Frame Engine)
`Add Frame` 并不是创建不可编辑的静态贴图，而是自动计算图元边界并在外层添加化学修饰对象（`Bracket` 或 `Rectangle`）：
- 计算包围盒并外扩边距 $\Delta_{margin} \approx 8 \sim 12\text{pt}$；
- 生成对应类型的图元：
  - `addFrame_Brackets`: 生成成对的 `Square` 括号，常用于配合聚合物重复单元标注（SRU）；
  - `addFrame_Parenthesis`: 生成成对的 `Round` 括号；
  - `addFrame_Braces`: 生成成对的 `Curly` 花括号；
  - `addFrame_Rectangle` / `addFrame_RoundedRectangle`: 生成平面矢量框；
  - `addFrame_ShadowedRectangle` / `addFrame_ShadowedRoundRectangle`: 生成带有右下方深色投影视效的容器卡片。

### 2.4 图元成组、解组与层叠顺序 (Grouping, Joining & Z-Order)
- `Group (⌘G)` / `Ungroup (⇧⌘G)`：
  底层采用 `CDGroup` 复合树结构管理，将选中的多个原子、键、文本、图形归入统一 `group_id`。移动、旋转和缩放时作为刚体（Rigid Body）统一响应变换。
- `Join (⌘J)`：
  当选中的图元中存在空间重叠（或距离在吸附容差之内）的原子时，将重叠原子融合成单一原子节点，并重建与其相连的所有化学键拓扑（原子融合）。
- `Bring to Front (⌘[)` / `Send to Back (⌘])`：
  在渲染图层显示列表中重新计算该图元的 `z-order` 索引，确保在重叠时高亮在最上层或沉底到背景。
- `Flatten`：
  清除三维坐标数据（$z = 0$），将所有图元投影压平到二维制图空间。
