# ChemDraw-RS 前端编码与工程规范 (Frontend Standards)

> **适用范围**: `frontend/` 目录下的所有 React 19、TypeScript、Canvas/WGPU、UI 组件及 Store 代码。  
> **核心原则**: **纯表现层与视口渲染 (Pure Presentation Layer)** —— 前端只管画图与手势，不持有化学真理。

---

## 1. 架构与状态流契约 (State Flow & Architecture)

### 1.1 单向只读数据流 (Single-Source-of-Truth Mirror)
- **`documentStore.ts` 纯粹化**：前端的 `Molecule` 仅仅是 Rust 后端状态的只读镜像（Mirror）。
- **严禁原地突变 (In-Place Mutation)**：
  - 严禁 `doc.molecule.atoms.push(...)`、`doc.molecule.bonds[0].order = 2` 等直接修改操作。
  - 严禁在组件内部就地 `cloneDeep` 维护本地分子副本，避免与后端脱节。
- **所有修改必须经由事务意图 (Op)**：
  - 对画布上任何化学元素的增删改移，必须调用 `docSessionApi.applyOp(docId, op)` 或 `doc_batch_ops`。
  - 撤销与重做必须调用 `docSessionApi.undo(docId)` / `docSessionApi.redo(docId)`，严禁在前端自己维护历史栈数组。

### 1.2 画布交互与手势解耦 (Gesture & Tool Decoupling)
- **`frontend/src/canvas/tools/` 定位**：仅负责捕获鼠标/触控手势、计算屏幕坐标到世界坐标转换、碰撞检测以及渲染辅助 Ghost 框。
- **禁止在手势代码中写业务算法**：环闭合拓扑判定、邻近原子吸附计算等复杂逻辑必须由 Rust 后端裁决，手势处理器只管向后端上报带有坐标的意图。

---

## 2. 类型安全红线 (Type Safety & Zero Any)

### 2.1 零 `any` 准则 (Zero Any Policy)
- 严禁使用 `any`、`as any` 绕过 TypeScript 类型检查。
- 对于动态插件或全局挂载对象（如 `window.__CHEMDRAW_*`），必须在专门的声明文件（如 `frontend/src/types/`）中通过 `interface Window` 扩充类型。
- 联合类型收窄必须使用类型守卫函数（Type Guard）或 `switch (item.type)`，严禁暴力强转。

### 2.2 严格空值安全 (Strict Null Safety)
- 访问可选属性必须使用可选链操作符（`?.`）与空值合并（`??`）。
- 严禁使用非空断言操作符（`!`），除非在同一个作用域中已经通过 `if (!obj) return;` 明确守卫。

---

## 3. UI 跨平台多分辨率适配与样式规范 (Responsive & Cross-Platform)

### 3.1 杜绝绝对 px 魔数 (No Hardcoded Absolute px)
为了完美适配 macOS Retina 高分屏、Windows 缩放率（125%、150%）以及不同分辨率显示器：
- **尺寸与间距**：优先使用 Tailwind 的相对间距标尺（如 `p-2`、`gap-3`、`h-8`、`min-h-[2.5rem]`）或 `rem`/`em`，禁止在组件行内写死固定像素宽高（如 `style={{ width: '320px' }}`）。
- **自适应布局**：使用 Flexbox (`flex-1`)、CSS Grid (`grid-cols-[repeat(auto-fit,...)]`) 与百分比。
- **动态拖拽面板例外**：仅对于用户可手动拖拽调整宽度的 Sidebar/Panel，必须基于百分比或具有最小/最大边界（`min-w` / `max-w`）的安全范围，且须支持 DPI 自适应。

### 3.2 图标与组件原子化
- 图标统一使用 `lucide-react` 或 `ChemIcon`，大小必须统一受控（`size={16}` 或 `w-4 h-4`）。
- 基础 UI 元素（按钮、输入框、下拉框、弹窗）统一继承 `frontend/src/components/ui/`，禁止就地另起炉灶写重复样式。

---

## 4. 国际化强制准则 (Strict Internationalization)

- **严禁 JSX 硬编码文案**：所有按钮文本、菜单项、Tooltip、错误弹窗、状态栏文案必须使用 `t('key')` 从语言字典加载。
- **双语同步**：新增文案 key 时，必须同步在 `frontend/src/i18n/locales/enUS.ts` 与 `zhCN.ts` 补齐对应翻译，保持字典结构 100% 对齐。

---

## 5. 前端验证门禁命令 (Verification)

提交前必须在 `frontend/` 目录下执行并确保 0 Error：
```bash
# 1. 极速语法与规范检查
pnpm lint

# 2. 国际化文案对齐检查
pnpm lint:i18n

# 3. 严格类型检查
pnpm exec tsc --noEmit
```
