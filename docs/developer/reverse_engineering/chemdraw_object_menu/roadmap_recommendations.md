# ChemDraw-RS Object 菜单落地演进路线图与实施规划

本文档指导如何将商业版 ChemDraw 的 `Object` 菜单功能逐步导入并无缝融入 ChemDraw-RS 的架构中。

---

## 1. 第一阶段：对齐菜单拓扑与高频快捷键 (P0)

### 目标
让 `Object` 菜单的一级项目和层级结构完全与 ChemDraw 对齐，支持所有的专业设计师高频快捷键。

### 具体实施
1. **重构 `frontend/src/menus/objectMenu.ts`**：
   - 补齐快捷键：
     - `Align ▶ Left`: `Alt+Shift+CmdOrCtrl+L`
     - `Align ▶ Center X (L/R centers)`: `Alt+Shift+CmdOrCtrl+C`
     - `Align ▶ Right`: `Alt+Shift+CmdOrCtrl+R`
     - `Align ▶ Top`: `Alt+Shift+CmdOrCtrl+T`
     - `Align ▶ Center Y (T/B centers)`: `Alt+Shift+CmdOrCtrl+M`
     - `Align ▶ Bottom`: `Alt+Shift+CmdOrCtrl+B`
     - `Distribute ▶ Horizontally`: `Alt+Shift+CmdOrCtrl+H`
     - `Distribute ▶ Vertically`: `Alt+Shift+CmdOrCtrl+V`
     - `Bring to Front`: `CmdOrCtrl+[`
     - `Send to Back`: `CmdOrCtrl+]`
     - `Rotate 180° Horizontal`: `Shift+CmdOrCtrl+H`
     - `Rotate 180° Vertical`: `Shift+CmdOrCtrl+V`
     - `Rotate...`: `CmdOrCtrl+R`
     - `Scale...`: `CmdOrCtrl+K`（若 `⌘K` 被美化占用，可使用 `Shift+CmdOrCtrl+K` 或配置可选偏好）
   - 新增 `Add Frame ▶` (加外框) 二级子菜单：
     - `Brackets` (`[ ]`)
     - `Parentheses` (`( )`)
     - `Braces` (`{ }`)
     - `Rectangle`
     - `Rounded Rectangle`
     - `Rectangle with Shadow`
     - `Rounded Rectangle with Shadow`
   - 新增约束切换项：
     - `Fixed Lengths (⌘L)`
     - `Fixed Angles (⌘E)`
     - `Show Stereochemistry`
   - 新增版面命令：
     - `Center on Page`

2. **国际化字典同步更新**：
   - 在 `frontend/src/i18n/locales/zhCN.ts` 与 `enUS.ts` 中同步登记所有新增的菜单与子菜单多语言词条。

---

## 2. 第二阶段：补齐核心几何变换与外框算法 (P1)

### 目标
在 `documentStore.ts` 中补齐关键操作的算法实现。

### 具体实施
1. **`addFrameToSelected(frameType)`**：
   - 计算选中文本/分子的联合包围盒 `[minX, minY, maxX, maxY]`；
   - 根据外扩边距（如 12px），生成对应的矢量图元：
     - 若为括号类：向 `documentStore.activeDoc.molecule.brackets` 压入一对对应类型的括号；
     - 若为矩形类：向 `documentStore.activeDoc.molecule.shapes` 压入 `DrawingShape`（支持 `box_type` 包括普通、圆角与阴影）。
2. **`centerSelectedOnPage()`**：
   - 获取当前页面的中心坐标（默认或由 PageSetup 定义的宽高度中心）；
   - 平移选中图元，使选区几何质心重合于页面中心。
3. **`rotate180(axis: 'h' | 'v')`**：
   - 水平/垂直 180° 翻转，且翻转时自动置换手性立体键（如顺前楔形键在 180° 旋转时对应反转，保持真实立体化学构型）。
4. **`bringToFront()` / `sendToBack()`**：
   - 调整图元在数组中的次序或维护 `z_index` 属性，确保画布重叠渲染顺序符合直觉。

---

## 3. 第三阶段：专业级 Rotate 与 Scale 交互模态窗口 (P2)

### 目标
用现代化、化学专业的模态弹窗取代简易的浏览器 `prompt()`。

### 具体实施
1. **`RotateObjectModal` (⌘R)**：
   - 角度输入框（-360° ~ +360°，支持滑块或步进器）；
   - 顺时针（Clockwise） / 逆时针（Counterclockwise）单选切换；
   - 选项：是否同步旋转原子文本标签（Rotate atom labels）。
2. **`ScaleObjectModal` (⌘K)**：
   - 选项 A：百分比缩放（默认 100%，输入任意数值）；
   - 选项 B：固定目标键长标准化（Fixed Length Standard，支持直接输入如 38.4px / 14.4pt，自动计算缩放比使得分子中位数键长等于该设定值）；
   - 选项：是否同步缩放原子文字字号与化学线宽。
