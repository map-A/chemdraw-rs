# ChemDraw-RS 自适应工具栏与 2D 停靠架构 (Adaptive Toolbar & 2D Docking Framework)

本目录为 ChemDraw-RS 前端工具栏（Toolbar）的基础架构层。它向插件开发者提供统一、开箱即用的连续流式响应式排版组件与 2D 弹性停靠引擎。

---

## 🎯 核心架构特性

1. **从 1 列到 1 行的连续自由折叠（Flex-Wrap Continuous Flow）**：
   - 彻底废除死板的“固定 2 列或 2 行”限制；
   - 内部子组件根据容器当前分配的宽度自动重排：
     - **宽度 < 56px**：自动收缩为 **单列（1 列）垂直排布**；
     - **56px $\le$ 宽度 < 96px**：自动重排为标准的 **ChemDraw 双列网格（2 列）**；
     - **96px $\le$ 宽度 < 220px**：自动重排为 **多列（3~5 列）**；
     - **宽度 $\ge$ 220px**：自动舒展为 **单行（1 行）水平排布**。
2. **极简自适应下拉组件 (`ToolbarAdaptiveSelect`)**：
   - 在多列或单行模式下，呈现为标准完整的下拉框（字体名、字号 pt、缩放百分比）；
   - 在单列（1 列）模式下，**自动收缩为一个精致的 28×28px 图标/数字徽章**（字体徽章 `F`、字号徽章 `12`、缩放徽章 `%`），点击呼出浮动选单，绝不阻碍单列形态的极致紧凑。
3. **边缘停靠区 2D 自由并排与上下堆叠（2D Grid Docking）**：
   - 左侧与右侧边缘停靠区（`dock-shelf-left` / `dock-shelf-right`）支持二维多轨并排；
   - 拖拽新工具栏进停靠区时，**不仅支持放在既有工具栏的上方/下方，更支持直接放在其左侧（外轨）或右侧（内轨）**；
   - 停靠架自带外部边缘自由拖拽调整手柄（Splitter Handle），可直接任意放宽或收窄整个侧边停靠区，内部所有工具栏自适应流动并排。

---

## 🧩 核心原子组件库说明

在插件中直接引入：

```tsx
import {
  AdaptiveToolbarContainer,
  ToolbarGroup,
  ToolbarButton,
  ToolbarSeparator,
  ToolbarAdaptiveSelect,
  useToolbarOrientation,
} from '@/components/toolbars/AdaptiveToolbar';
```

### 1. `<AdaptiveToolbarContainer>`
顶级包装容器，内置 `ResizeObserver` 动态监听宽度，分发 `flowMode`（`single-col` / `two-col` / `multi-col` / `single-row`）。

### 2. `<ToolbarGroup>`
语义胶囊组。内部采用连续流式布局，自适应在 1 列、2 列、多列与 1 行之间平滑切换。

### 3. `<ToolbarButton>`
标准 28×28px ChemDraw 原生工具图标按钮。

### 4. `<ToolbarAdaptiveSelect>`
智能响应式选择框，在单列（1 列）形态下自动收拢为微型徽章按钮，在其它形态横跨可用行宽。

---

## 💻 插件标准示范代码

```tsx
import React from 'react';
import {
  AdaptiveToolbarContainer,
  ToolbarGroup,
  ToolbarButton,
  ToolbarSeparator,
  ToolbarAdaptiveSelect,
} from '@/components/toolbars/AdaptiveToolbar';
import { ChemIcon } from '@/components/ui/ChemIcon';

const FONT_OPTIONS = [
  { label: 'Arial', value: 'Arial' },
  { label: 'Helvetica', value: 'Helvetica' },
];

export const MyPluginToolbar: React.FC = () => {
  return (
    <AdaptiveToolbarContainer toolbarId="my_tool" title="我的化学工具栏">
      {/* 1. 操作按钮胶囊组 */}
      <ToolbarGroup id="file_io">
        <ToolbarButton title="新建 (⌘N)" onClick={() => console.log('new')}>
          <ChemIcon name="General_New_Document" size={17} />
        </ToolbarButton>
        <ToolbarButton title="保存 (⌘S)" onClick={() => console.log('save')}>
          <ChemIcon name="General_Save_Document" size={17} />
        </ToolbarButton>
      </ToolbarGroup>

      <ToolbarSeparator />

      {/* 2. 含选择框的格式胶囊组 */}
      <ToolbarGroup id="format">
        <ToolbarAdaptiveSelect
          value="Arial"
          options={FONT_OPTIONS}
          onChange={val => console.log(val)}
          icon={<span className="font-bold">F</span>}
          title="选择字体"
        />
        <ToolbarButton title="粗体 (⌘B)">
          <ChemIcon name="Text_StyleBold" size={17} />
        </ToolbarButton>
      </ToolbarGroup>
    </AdaptiveToolbarContainer>
  );
};
```
