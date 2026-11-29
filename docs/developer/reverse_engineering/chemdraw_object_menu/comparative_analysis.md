# ChemDraw 与 ChemDraw-RS Object (对象) 菜单全维度对比分析

本文档对照商业版 **ChemDraw Professional (v26)** 与 **ChemDraw-RS** 当前代码库（`frontend/src/menus/objectMenu.ts`、`frontend/src/store/documentStore.ts`）的实现状态进行细致分析，指出功能对齐度与改进路线。

---

## 1. 全功能对照矩阵 (Feature Comparison Matrix)

| 序号 | 菜单项目 (ChemDraw) | ChemDraw 快捷键 | ChemDraw-RS 当前状态 | 对齐度 | 差距说明与后续行动建议 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Object Settings...** | - | 缺失 | 0% | 需添加对象微观几何参数设置弹窗（键长、线宽、标签样式） |
| 2 | **Apply Object Settings from** ▶ | - | 缺失 | 0% | 二级子菜单：需支持从当前画卷或外部样式表应用对象样式规范 |
| 3 | **Fixed Lengths** | `⌘L` | 缺失 | 0% | 绘图时强制固定键长约束切换，应绑定快捷键 `⌘L` |
| 4 | **Fixed Angles** | `⌘E` | 缺失 | 0% | 绘图时强制 30°/120° 键角约束切换，应绑定快捷键 `⌘E` |
| 5 | **Show Stereochemistry** | - | 缺失 | 0% | 全局切换画卷上手性标记（$R/S$ 与 $E/Z$）显隐 |
| 6 | **Attach Data...** | - | 缺失 | 0% | 需支持向图元绑定自定义属性（如 CAS 号、批次、供应商编号） |
| 7 | **Annotate...** | - | 缺失 | 0% | 弹出注释对话框，支持对象批注与备注 |
| 8 | **Center on Page** | - | 缺失 | 0% | 将选中内容整体平移至画卷版心（当前页面中心） |
| 9 | **Align ▶ Left edges** | `⌥⇧⌘L` | 已实现 (`documentStore.alignSelected('left')`) | 90% | 补齐快捷键绑定 `⌥⇧⌘L` |
| 10 | **Align ▶ L/R centers** | `⌥⇧⌘C` | 已实现 (`documentStore.alignSelected('center_x')`) | 90% | 补齐快捷键绑定 `⌥⇧⌘C` |
| 11 | **Align ▶ Right edges** | `⌥⇧⌘R` | 已实现 (`documentStore.alignSelected('right')`) | 90% | 补齐快捷键绑定 `⌥⇧⌘R` |
| 12 | **Align ▶ Top edges** | `⌥⇧⌘T` | 已实现 (`documentStore.alignSelected('top')`) | 90% | 补齐快捷键绑定 `⌥⇧⌘T` |
| 13 | **Align ▶ T/B centers** | `⌥⇧⌘M` | 已实现 (`documentStore.alignSelected('center_y')`) | 90% | 补齐快捷键绑定 `⌥⇧⌘M` |
| 14 | **Align ▶ Bottom edges** | `⌥⇧⌘B` | 已实现 (`documentStore.alignSelected('bottom')`) | 90% | 补齐快捷键绑定 `⌥⇧⌘B` |
| 15 | **Distribute ▶ Horizontally** | `⌥⇧⌘H` | 已实现 (`documentStore.distributeSelected('horizontal')`) | 90% | 补齐快捷键绑定 `⌥⇧⌘H` |
| 16 | **Distribute ▶ Vertically** | `⌥⇧⌘V` | 已实现 (`documentStore.distributeSelected('vertical')`) | 90% | 补齐快捷键绑定 `⌥⇧⌘V` |
| 17 | **Add Frame ▶ Brackets** | - | 缺失 | 0% | 自动在包围盒外生成成对方括号 `[ ]` |
| 18 | **Add Frame ▶ Parentheses** | - | 缺失 | 0% | 自动在包围盒外生成成对圆括号 `( )` |
| 19 | **Add Frame ▶ Braces** | - | 缺失 | 0% | 自动在包围盒外生成成对花括号 `{ }` |
| 20 | **Add Frame ▶ Rectangle** | - | 缺失 | 0% | 自动在包围盒外生成直角矩形框 |
| 21 | **Add Frame ▶ Rounded Rect** | - | 缺失 | 0% | 自动在包围盒外生成圆角矩形框 |
| 22 | **Add Frame ▶ Shadowed Rect** | - | 缺失 | 0% | 自动在包围盒外生成投影直角框 |
| 23 | **Add Frame ▶ Shadowed Round**| - | 缺失 | 0% | 自动在包围盒外生成投影圆角框 |
| 24 | **Group** | `⌘G` | 已实现 (`documentStore.groupSelected()`) | 100% | 功能与快捷键已对齐 |
| 25 | **Ungroup** | `⇧⌘G` | 已实现 (`documentStore.ungroupSelected()`) | 100% | 功能与快捷键已对齐 |
| 26 | **Join** | `⌘J` | 已实现 (`documentStore.joinSelected()`) | 100% | 重叠原子节点融合已实现 |
| 27 | **Bring to Front** | `⌘[` | 缺失快捷键 | 70% | 需完善前端 `z-order` 调序及快捷键 `⌘[` |
| 28 | **Send to Back** | `⌘]` | 缺失快捷键 | 70% | 需完善前端 `z-order` 调序及快捷键 `⌘]` |
| 29 | **Flatten** | - | 缺失 | 0% | 压平三维坐标为二维坐标 |
| 30 | **Flip Horizontal** | - | 已实现 (`documentStore.flipSelected(true)`) | 100% | 水平镜像翻转 |
| 31 | **Flip Vertical** | - | 已实现 (`documentStore.flipSelected(false)`) | 100% | 垂直镜像翻转 |
| 32 | **Rotate 180° Horizontal** | `⇧⌘H` | 缺失 | 30% | 当前只有 90° 旋转，缺少 180° 空间翻转并保持手性的专门逻辑 |
| 33 | **Rotate 180° Vertical** | `⇧⌘V` | 缺失 | 30% | 缺少 180° 纵向翻转并保持手性的专门逻辑 |
| 34 | **Rotate... (Dialog)** | `⌘R` | 部分实现 (Prompt) | 60% | 当前为简易 prompt，应升级为专用精确旋转对话框 |
| 35 | **Scale... (Dialog)** | `⌘K` | 部分实现 (Prompt) | 60% | 当前为简易 prompt，应支持“百分比缩放”与“固定键长中位数标准化” |

---

## 2. 现状总结与整体对齐度评估

- **当前对齐度得分**：**~48%**。
- **已具备的高价值能力**：
  - 核心对齐（6 项：上下左右中心）与分布（水平、垂直）算法底层完备；
  - 核心编组（Group / Ungroup）与节点融合（Join）；
  - 基础平面镜像翻转与 90° 旋转。
- **主要缺漏模块**：
  1. **快捷键系统缺失**：ChemDraw 标杆的 8 大对齐与分布快捷键（`⌥⇧⌘ + L/C/R/T/M/B/H/V`）以及图层快捷键（`⌘[` / `⌘]`）在菜单中尚未映射；
  2. **Add Frame (加外框) 子菜单缺漏**：方括号、圆括号、花括号及圆角投影框的一键外包包裹；
  3. **Fixed Lengths / Fixed Angles / Stereochemistry 约束状态切换**；
  4. **Center on Page (居中版心)**；
  5. **Rotate... / Scale... 弹窗体验**（当前使用浏览器的简易 prompt，缺少 ChemDraw 专业级单选百分比/固定基准键长标准化弹窗）。
