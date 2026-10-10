---
id: plugin-development
title: 插件开发指导手册 (围绕 Layout 的外置功能架构规范)
category: 插件生态
order: 5
readTime: 8 分钟
summary: 核心架构围绕 Layout 展开：详细讲解四类宿主插槽规范、plugin.json 清单、事务通信与打包发布。
---

# 插件开发指导手册：围绕 Layout 的外置功能架构规范

## 1. 核心架构哲学：围绕工作区 Layout 展开

在现代化类工作站生产力工具（如 VS Code、Blender、Figma）中，功能扩展绝不能是孤立、随意弹出的非模态浮窗。**ChemDraw-RS 的插件系统核心完全围绕着主工作区布局体系 (Workbench Layout) 进行设计**。

所有插件均需要声明其注入的 **宿主插槽 (Host Slot)**，由系统统一协调渲染生命周期、快捷键焦点与尺寸伸缩，从而保证整套软件的界面严谨一致。

```
┌────────────────────────────────────────────────────────────────────────┐
│                              TitleBar                                  │
├───────┬──────────────────────┬──────────────────────────┬──────────────┤
│ActBar │ Primary SideBar      │ Central Chemical Canvas  │ Secondary    │
│       │                      │                          │ SideBar      │
│ [📁]  │ 【Slot: sidebar】    │  [Floating Toolbars]     │              │
│ [🔍]  │  • 逆合成路径大纲    │  • HELM 单体印章         │ 【Slot:      │
│ [🧩]←-│  • ELN 实验记录本    │  • 薄层色谱板 (TLC)      │  inspector】 │
│(插件) │  • 分子库检索筛选    │                          │  晶体学参数  │
│       │                      │                          │  高分子信息  │
├───────┴──────────────────────┴──────────────────────────┴──────────────┤
│ 【Slot: bottom-panel】                                                 │
│  [终端 Terminal] [NMR 谱图] [Python ChemScript] [DFT 计算流监控]       │
├────────────────────────────────────────────────────────────────────────┤
│                              StatusBar                                 │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 2. 四大核心布局插槽 (Layout Slots) 规范

开发者在开发外置功能时，首先必须根据功能性质选择合适的挂载插槽：

### ① 侧边栏插槽 (`slot: "sidebar"`)
- **适用场景**：树状层级导航、文档大纲、化合物检索抽屉、逆合成推导树、电子实验记录本 (ELN)。
- **表现形态**：
  - 自动向左侧 **活动栏 (ActivityBar)** 注入专属图标，支持用户在活动栏中随意拖拽移动调整顺序；
  - 用户激活后，在 **主侧边栏 (Primary SideBar)** 中渲染插件专属的 React / Web 视图组件。
- **推荐规范**：宽度保持在 260~380px，支持纵向平滑滚动，顶部提供快速过滤搜索框。

### ② 底部面板插槽 (`slot: "bottom-panel"`)
- **适用场景**：交互式命令行终端、时序分析计算、日志流监控、光谱/谱图可视化模拟。
- **表现形态**：
  - 作为标签页停靠在底部面板（快捷键 `⌘J`），与 NMR 核磁共振谱图、诊断控制台并列；
  - 支持收起、展开、最大化高度调节。
- **典型案例**：Python ChemScript 交互式 REPL 终端、Gaussian/ORCA 量化计算监控面板。

### ③ 悬浮/磁贴工具栏插槽 (`slot: "floating-toolbar"`)
- **适用场景**：高频点击置入的化学图元、生物单体或辅助印章。
- **表现形态**：
  - 继承 `DockableToolbarFrame`，支持在画布边缘四边磁吸吸附（Top/Left/Right/Bottom）或在画布上自由悬浮。
- **典型案例**：HELM 单体工具箱、BioDraw 细胞膜大分子绘制、薄层色谱 TLC、原子轨道图元。

### ④ 属性检查器扩展插槽 (`slot: "inspector"`)
- **适用场景**：选中特定专业化学对象时注入的微观参数卡片。
- **表现形态**：
  - 在右侧 Inspector 面板中追加折叠分组卡片，随着画布选中目标实时更新。

---

## 3. 插件声明式清单 (`plugin.json`) 契约规范

每个插件的根目录必须提供一个合法的 `plugin.json`。系统通过静态分析清单即可完成按需唤醒（Lazy Loading），避免应用启动迟缓。

```json
{
  "$schema": "https://chemdraw-rs.org/schema/plugin-v1.json",
  "id": "chemdraw.plugin.reaction_planner",
  "name": "AI 反应机理与逆合成规划器",
  "version": "1.0.0",
  "description": "基于逆合成规则库的自动化合成路径推导与反应物推断",
  "author": "BioChem Labs",
  "activationEvents": [
    "onSlot:sidebar:retrosynth_tree",
    "onCommand:reaction.plan"
  ],
  "contributes": {
    "slots": [
      {
        "slot": "sidebar",
        "id": "retrosynth_tree",
        "title": "逆合成大纲",
        "icon": "GitFork",
        "entry": "./dist/sidebar.js"
      },
      {
        "slot": "bottom-panel",
        "id": "reaction_terminal",
        "title": "机理模拟终端",
        "icon": "Terminal",
        "entry": "./dist/terminal.js"
      }
    ],
    "commands": [
      {
        "id": "reaction.plan",
        "title": "推导逆合成路线",
        "shortcut": "Alt+Shift+R"
      }
    ]
  }
}
```

---

## 4. 无头化学内核与事务通信 (Transaction API)

为保障 60 FPS WebGPU 渲染平稳以及全局撤销/重做（Undo/Redo，`⌘Z / ⇧⌘Z`）的历史一致性，**插件严禁直接原地篡改内存中的分子对象**，所有对画布分子的增删改查均必须通过事务（Transaction）派发：

```typescript
// 插件生命周期入口
export function activate(ctx: PluginContext) {
  // 1. 读取当前画布分子快照
  const currentMol = ctx.getMolecule();

  // 2. 注册命令处理逻辑
  ctx.registerCommand('reaction.plan', async () => {
    // 3. 构造化学操作事务 Patch
    ctx.applyTransaction({
      type: 'add_atom',
      payload: { element: 'N', pos: [120, 80], charge: 0 },
      description: 'AI 置入反应催化位点'
    });
  });
}

export function deactivate() {
  // 清理计时器或事件监听
}
```

---

## 5. 画布扩展 SDK (Canvas Bridge API)

为方便插件对画布图形与化学结构进行高阶控制，系统在 `ctx.canvas` 以及全局 `window.chemCanvasAPI` 注入了完整的 Canvas SDK：

```typescript
export interface ChemdrawCanvasBridge {
  // 1. 获取分子与选区
  getMolecule(): Molecule;
  getSelection(): CanvasSelectionInfo; // 包含选中的原子、键、箭头、括号、文本、形状与成组
  getBoundingBox(onlySelected?: boolean): BoundingBox | null;

  // 2. 结构置入与图元创建
  insertSmiles(smiles: string, center?: [number, number]): Promise<void>;
  insertElements(elements: {
    atoms?: Atom[];
    bonds?: Bond[];
    texts?: TextAnnotation[];
    shapes?: DrawingShape[];
  }): void;
  addText(text: Partial<TextAnnotation>): TextAnnotation | undefined;
  addShape(shape: Partial<DrawingShape>): DrawingShape | undefined;

  // 3. 几何变换与排版算法
  groupSelected(): void;
  ungroupSelected(): void;
  bringToFront(): void;
  sendToBack(): void;
  applyTransform(transform: {
    type: 'rotate' | 'scale' | 'flip' | 'align' | 'distribute';
    value?: any;
  }): void;
  cleanUp(): Promise<void>; // 调用 Rust 后端 2D 力导向结构美化引擎

  // 4. 化学理化分析与事务
  calculateProperties(): Promise<ChemicalCalculationResult | null>;
  executeTransaction(op: ChemOp): void;

  // 5. 事件监听与总线
  on(event: string, callback: (...args: any[]) => void): () => void;
  emit(event: string, payload?: any): void;

  // 6. 3D 构型、反应计量与 CAD 几何分析
  generate3D(): Promise<Molecule3D | null>; // 调用 Rust VSEPR 力场生成 3D 构型与球棍坐标
  calculateStoichiometry(limitingScaleMg?: number, isolatedMg?: number): Promise<StoichiometryReport | null>; // 反应方程式与投料产率分析
  validateStructure(): Promise<ChemicalWarningDetail[]>; // 结构校验与价态位阻警告
  getCadGeometry(): Promise<CadGeometryMetrics | null>; // 加权质心、回转半径与主惯性轴
  fitToScreen(): Promise<void>; // 视口自适应缩放与居中
}
```

### 示例：在插件中置入反应机理注释与芳香底物
```typescript
export async function activate(ctx: PluginContext) {
  // 置入底物分子
  await ctx.canvas.insertSmiles('c1ccc(cc1)C(=O)O');

  // 添加反应产率文本注释
  ctx.canvas.addText({
    text: '产率: 94% (ee > 99%)',
    pos: [350, 180],
    fontSize: 13,
    color: '#0284c7',
    bold: true,
  });

  // 添加高亮框
  ctx.canvas.addShape({
    shape_type: 'rectangle',
    start_pos: [200, 150],
    end_pos: [420, 280],
    stroke_color: '#38bdf8',
    line_style: 'dashed',
    line_width: 1.5,
  });

  // 执行力导向结构一键规范化
  await ctx.canvas.cleanUp();
}
```

---

## 6. 打包发布与本地调试

### 目录结构标准
```
my_plugin/
├── plugin.json       # 核心契约清单 (必须在根目录)
├── README.md         # 插件说明文档
├── dist/
│   ├── sidebar.js    # 侧边栏组件打包产物
│   └── terminal.js   # 底部面板组件打包产物
└── assets/
    └── icon.svg      # 插件图标
```

### 压缩与分发
执行系统标准 zip 打包：
```bash
zip -r my_plugin.zip plugin.json README.md dist/ assets/
```
在 ChemDraw-RS 顶部菜单 `Plugins -> 插件管理中心 (⇧⌘X)` 中，将生成的 `.zip` 包拖入即可立即完成安装与本地挂载。所有新插件安装后默认保持非激活状态，完全由用户按需在 Plugins 菜单中勾选启用！
