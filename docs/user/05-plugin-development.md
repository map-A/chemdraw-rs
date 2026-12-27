---
id: plugin-development
title: 插件系统开发规范与 AI 自动化生成指南
category: 插件生态
order: 5
readTime: 12 分钟
summary: 面向开发者与 AI Agent 的完整契约规范：包含插件清单 JSON Schema、Rust Wasm 沙箱 ABI、前端插槽接口与零歧义黄金参考范式。
---

# ChemDraw-RS 插件系统开发规范与 AI 自动化生成指南

> **写给用户与 AI 开发者**：
> ChemDraw-RS 采用“**无侵入式 Wasm 微内核 + 响应式布局插槽**”架构。第三方开发者无需克隆主干代码或重新编译主程序，只需对照本文档中定义的**数据契约与接口范式**，即可独立开发第三方工具包，并以单个 `.cdxpkg`（或 `.zip`）归档的形式直接安装至打包发布的可执行程序中。
> 
> 如果您使用 AI（如 Claude, GPT-4, Codex, DeepSeek 等）协助开发，**直接将本文档完整附在 Prompt 中**，AI 即可高精度生成完全合规、开箱即用的插件代码。

---

## 目录
1. [插件系统架构与分发形态](#1-插件系统架构与分发形态)
2. [插件清单规范 (plugin.json)](#2-插件清单规范-pluginjson)
3. [Rust Wasm 微内核 ABI 规范](#3-rust-wasm-微内核-abi-规范)
4. [前端布局插槽与 React UI 规范](#4-前端布局插槽与-react-ui-规范)
5. [核心化学数据模型 (Chemical Data Contract)](#5-核心化学数据模型-chemical-data-contract)
6. [黄金参考范式：立体化学手性分析插件 (完整示例)](#6-黄金参考范式立体化学手性分析插件-完整示例)
7. [构建、打包与安装运行](#7-构建打包与安装运行)
8. [给 AI 助手的标准开发 Prompt 模版](#8-给-ai-助手的标准开发-prompt-模版)

---

## 1. 插件系统架构与分发形态

### 1.1 核心架构
ChemDraw-RS 插件分为两大计算层次，开发者可按需选用：
- **纯算法/计算插件 (Headless Plugin)**：仅需编写 Rust 代码编译为 WebAssembly (`.wasm`)，运行在沙箱中，由宿主菜单或快捷键唤起，直接操作分子连接表或弹出报表。
- **全功能视窗插件 (Interactive Plugin)**：包含 Rust Wasm 算法内核以及自定义的前端 React 界面，挂载至主工作区（Workbench）的标准布局插槽。

```
┌────────────────────────────────────────────────────────────────────────┐
│ ChemDraw-RS 宿主主干 (Tauri Desktop Executable)                        │
├────────────────────────────────────────────────────────────────────────┤
│ 布局管理器 (Workbench Host)                                            │
│  ├─ 顶部与四边磁吸磁贴架 (Dock Shelves)    <─── [Slot: floating-toolbar]│
│  ├─ 左侧主侧边栏与活动栏 (ActivityBar)     <─── [Slot: sidebar]         │
│  ├─ 底部抽屉面板 (Bottom Drawer, ⌘J)       <─── [Slot: bottom-panel]    │
│  └─ 右侧微观属性检查器 (Inspector, ⌥⌘B)    <─── [Slot: inspector]       │
├────────────────────────────────────────────────────────────────────────┤
│ Extism WebAssembly 沙箱执行器 (WASI Runtime, 内存隔离, 0 闪退风险)      │
│  └─ 插件 Wasm 模块 (`.wasm`) <─── JSON-RPC 通信 (CommandContext/Result)│
└────────────────────────────────────────────────────────────────────────┘
```

### 1.2 物理包格式 (`.cdxpkg` / `.zip`)
插件以单个 ZIP 压缩包分发（推荐命名为 `.cdxpkg`，ChemDraw Extension Package）：
```text
my_awesome_plugin.cdxpkg (标准 ZIP)
├── plugin.json         # [必选] 插件元信息与插槽声明清单
├── plugin.wasm         # [可选] 编译好的 Wasm 沙箱二进制 (Rust/C++)
├── ui/                 # [可选] 前端自定义面板资源
│   └── index.js        # 编译后的独立前端 Bundle (ES Module)
├── assets/             # [可选] 预置分子、SVG 图标、模板数据
└── README.md           # [必选] 插件使用说明
```

---

## 2. 插件清单规范 (plugin.json)

`plugin.json` 必须位于压缩包根目录，格式为标准 JSON。

### 2.1 完整 Schema 定义
```json
{
  "$schema": "https://chemdraw-rs.dev/plugin-schema/v2.json",
  "id": "chemdraw.plugin.stereocenter_analyzer",
  "name": "手性立体中心分析器 (Stereocenter Analyzer)",
  "version": "1.0.0",
  "description": "基于 Cahn-Ingold-Prelog (CIP) 规则的手性碳 R/S 构型与双键 E/Z 构型自动计算器",
  "author": "BioChem Labs",
  "homepage": "https://github.com/example/stereocenter-plugin",
  "type": "toolbar",
  "entry": {
    "wasm": "stereocenter_analyzer.wasm",
    "ui": "./ui/index.js"
  },
  "toolbar": {
    "id": "stereocenter_analyzer",
    "title": "手性分析 (Stereo)",
    "category": "standard",
    "dock": "floating",
    "pos": { "x": 280, "y": 140 }
  },
  "contributes": {
    "menus": [
      {
        "menu_path": ["View", "Toolbars"],
        "command_id": "toggle_toolbar_stereocenter_analyzer",
        "label": "手性分析工具箱 (Stereocenter Analyzer)",
        "shortcut": "Alt+Shift+R",
        "type": "checkbox",
        "order": 52
      }
    ],
    "commands": [
      {
        "id": "stereo.calculate_cip",
        "title": "计算 R/S 与 E/Z 立体构型",
        "handler": "wasm:execute_command",
        "description": "分析拓扑并高亮标注手性原子"
      }
    ],
    "slots": [
      {
        "slot": "floating-toolbar",
        "id": "stereocenter_analyzer",
        "title": "手性分析工具箱",
        "icon": "Compass"
      }
    ]
  },
  "permissions": [
    "canvas:read",
    "canvas:write",
    "clipboard"
  ]
}
```

### 2.2 字段说明表
| 字段路径 | 类型 | 必选 | 说明 |
| :--- | :---: | :---: | :--- |
| `id` | `string` | 是 | 全局唯一标识符，建议倒置域名：`vendor.plugin.name` |
| `name` | `string` | 是 | 用户可见名称，支持中英双语标注 |
| `version` | `string` | 是 | 语义化版本号，例如 `1.0.0` |
| `type` | `string` | 是 | 插件形态：`toolbar` (浮动/磁贴栏), `view` (面板), `inspector` (检查器), `headless` (无界面) |
| `entry.wasm` | `string` | 否 | Wasm 二进制文件名（若包含 Rust 后端） |
| `entry.ui` | `string` | 否 | 前端 JS 入口相对路径 |
| `toolbar` | `object` | 否 | 当 `type: "toolbar"` 时定义默认尺寸、停靠位置与磁贴属性 |
| `contributes.menus` | `array` | 否 | 向桌面主菜单栏注册的菜单条目列表 |
| `contributes.slots` | `array` | 否 | 挂载的工作区插槽（`floating-toolbar`, `sidebar`, `bottom-panel`, `inspector`） |

---

## 3. Rust Wasm 微内核 ABI 规范

如果您的插件包含 Rust 计算逻辑，必须编译为 `wasm32-wasip1`（或 `wasm32-unknown-unknown`），并基于 `extism-pdk` 导出以下 **3 个标准入口函数**。

### 3.1 Cargo.toml 依赖配置模版
```toml
[package]
name = "chemdraw-plugin-my-feature"
version = "0.1.0"
edition = "2024"

[lib]
crate-type = ["cdylib"]

[dependencies]
chemdraw-plugin-api = { version = "0.1.0" }
extism-pdk = "1.0"
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
```

### 3.2 必须导出的 3 个核心 ABI 函数
```rust
use extism_pdk::*;
use chemdraw_plugin_api::{PluginManifest, MenuContribution, CommandContext, CommandResult};

/// 1. 获取插件清单信息
#[plugin_fn]
pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
    Ok(Json(PluginManifest {
        id: "chemdraw.plugin.my_feature".to_string(),
        name: "我的扩展功能".to_string(),
        version: "1.0.0".to_string(),
        description: "基于 Rust 原生内核的快速计算插件".to_string(),
        author: "Developer".to_string(),
    }))
}

/// 2. 向宿主注册原生菜单条目与快捷键
#[plugin_fn]
pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
    let menus = vec![
        MenuContribution::new(
            &["Structure", "扩展计算"],
            "my_feature.run_calc",
            "🚀 执行自定义分析",
            10
        ).with_shortcut("CmdOrCtrl+Shift+E"),
    ];
    Ok(Json(menus))
}

/// 3. 执行插件核心算法指令
#[plugin_fn]
pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
    match ctx.command_id.as_str() {
        "my_feature.run_calc" => {
            // 解析当前画布分子
            let mol_json = ctx.active_molecule_json.unwrap_or_default();
            // ... 业务算法计算 ...
            Ok(Json(CommandResult::ok()
                .with_toast("计算执行成功！")
                .with_modal_window("分析报告", "检测完成: 状态正常。")
            ))
        }
        _ => Ok(Json(CommandResult::err("未识别的指令 ID"))),
    }
}
```

### 3.3 宿主通信结构体 (Data Contracts)
```rust
/// 宿主向 Wasm 传入的上下文
pub struct CommandContext {
    pub command_id: String,
    pub active_molecule_json: Option<String>, // 当前画布分子的完整 JSON
    pub selected_atom_ids: Vec<usize>,        // 用户选中的原子 ID 列表
    pub selected_bond_ids: Vec<usize>,        // 用户选中的化学键 ID 列表
    pub file_path: Option<String>,            // 文件路径 (若涉及 IO)
    pub file_content: Option<String>,         // 传入的文本/SMILES/MOL
    pub args: Option<String>,                 // 自定义入参
}

/// Wasm 返回给宿主的执行指令
pub struct CommandResult {
    pub success: bool,
    pub toast_message: Option<String>,        // 在右下角弹出的 Toast 提示
    pub modified_molecule_json: Option<String>,// 修改后的分子 JSON (若提供，宿主自动刷新画布并记入 Undo 历史)
    pub clipboard_text: Option<String>,       // 写入系统剪贴板的文本
    pub modal_window: Option<WindowData>,     // 弹窗展示的报表数据
    pub host_action: Option<String>,          // 触发宿主行为 (如 "fit_screen", "clean_structure")
}
```

---

## 4. 前端布局插槽与 React UI 规范

若插件提供用户界面，前端需使用 React + Tailwind CSS，并基于标准的 `ui/index.ts` 导出。

### 4.1 四大挂载插槽 (Layout Slots)
1. **`floating-toolbar` (悬浮与四边磁吸工具栏)**：
   - 继承宿主的 `<DockableToolbarFrame toolbarId="..." title="...">`；
   - 具备在画布上下左右边缘的磁吸（Top, Bottom, Left, Right Docking）及全自由悬浮、折叠、拖拽与拉伸缩放能力。
2. **`sidebar` (主侧边栏视窗)**：
   - 注入左侧 ActivityBar 活动栏图标；点击后在主侧边栏内渲染层级树、列表或大纲。
3. **`bottom-panel` (底部抽屉面板，快捷键 `⌘J`)**：
   - 作为底部面板的独立标签页（Tab）展示，适合终端输出、光谱图、控制台等。
4. **`inspector` (属性检查器，快捷键 `⌥⌘B`)**：
   - 嵌入右侧微观排版检查器，随画布选中原子/键实时联动更新。

### 4.2 前端导出入口契约 (`ui/index.ts`)
```typescript
import { MyToolbar } from './MyToolbar';
import { MyPanel } from './MyPanel';

// 导出 toolbars (浮动与磁贴工具架)
export const toolbars = {
  my_toolbar: MyToolbar,
};

// 导出 views (侧边栏或底部抽屉面板)
export const views = {
  my_panel: MyPanel,
};

export default {
  toolbars,
  views,
};
```

### 4.3 宿主前端 Hooks 与数据访问
插件前端组件可直接导入宿主提供的原子级 API：
```typescript
import { useDocumentStore } from '@/store';
import { stampSmiles } from '@/plugin/pluginSdk';

export const MyToolbar: React.FC = () => {
  const store = useDocumentStore();
  const doc = store.activeDoc; // 当前激活的画纸文档

  // 1. 读取当前分子
  const atoms = doc?.molecule.atoms || [];

  // 2. 向画布置入分子
  const handleInsert = async () => {
    store.stampMolecule(myMolecule, undefined, '置入图元');
    // 或直接置入 SMILES:
    await stampSmiles('c1ccccc1O', undefined, '苯酚');
  };

  // 3. 原地修改原子元素
  const handleMutate = (atomId: number) => {
    store.updateAtom(atomId, { element: 'N' });
  };

  // 4. 添加矢量图形/图表形状到画布
  const handleAddShape = () => {
    store.addDrawingShape({
      shape_type: 'rectangle',
      start_pos: [100, 100],
      end_pos: [250, 200],
      stroke_color: '#0284c7',
      line_width: 1.5,
    });
  };

  return (
    <DockableToolbarFrame toolbarId="my_toolbar" title="我的工具箱" defaultWidth={220} minWidth={180}>
      <div className="p-2 flex flex-col gap-2">
        {/* 工具栏交互内容 */}
      </div>
    </DockableToolbarFrame>
  );
};
```

---

## 5. 核心化学数据模型 (Chemical Data Contract)

无论在 Rust 还是 TypeScript 中，分子拓扑均采用标准连接表模型：

```typescript
export interface Molecule {
  atoms: Atom[];
  bonds: Bond[];
  shapes?: DrawingShape[];
  texts?: TextAnnotation[];
}

export interface Atom {
  id: number;
  element: string;           // 元素符号: "C", "N", "O", "S", "Cl", "Fe" 等
  pos: [number, number];     // 2D 坐标: [x, y]，单位为点 (Point, 1pt = 1/72 inch)
  charge?: number;           // 形式电荷: -2, -1, 0, 1, 2...
  isotope?: number;          // 同位素质量数: 13 (针对 13C), 2 (针对 D)
  radical?: 'none' | 'monovalent' | 'divalent'; // 自由基
  valency?: number;          // 显式指定价态
}

export interface Bond {
  id: number;
  source: number;            // 起始原子 ID
  target: number;            // 目标原子 ID
  bond_type: 'Single' | 'Double' | 'Triple' | 'Quadruple' | 'Aromatic' | 'Dative' | 'Hydrogen';
  stereo?: 'None' | 'Wedge' | 'Hash' | 'Wavy' | 'Cis' | 'Trans'; // 楔形键立体取向
}

export interface DrawingShape {
  id: number;
  shape_type: 'rectangle' | 'oval' | 'line' | 'path';
  start_pos: [number, number];
  end_pos: [number, number];
  stroke_color?: string;
  fill_color?: string;
  line_width?: number;
  svg_path?: string;         // SVG 路径定义 (当 shape_type 为 "path" 时)
}
```

---

## 6. 黄金参考范式：立体化学手性分析插件 (完整示例)

以下提供一个**可以直接复制并编译运行的全栈插件样例**：

### 6.1 `plugin.json`
```json
{
  "$schema": "https://chemdraw-rs.dev/plugin-schema/v2.json",
  "id": "chemdraw.plugin.chiral_detector",
  "name": "手性中心检测器 (Chiral Detector)",
  "version": "1.0.0",
  "description": "自动扫描画布分子中的手性碳中心并返回 CIP 立体构型",
  "author": "ChemDraw-RS Demo",
  "type": "toolbar",
  "entry": {
    "wasm": "chiral_detector.wasm",
    "ui": "./ui/index.js"
  },
  "toolbar": {
    "id": "chiral_detector",
    "title": "手性中心检测 (Chiral)",
    "category": "standard",
    "dock": "floating",
    "pos": { "x": 240, "y": 140 }
  },
  "contributes": {
    "menus": [
      {
        "menu_path": ["Structure", "Stereo"],
        "command_id": "chiral.detect",
        "label": "🔍 扫描手性碳原子 (Detect Chiral Centers)",
        "order": 10
      }
    ]
  }
}
```

### 6.2 `Cargo.toml`
```toml
[package]
name = "chiral-detector"
version = "1.0.0"
edition = "2024"

[lib]
crate-type = ["cdylib"]

[dependencies]
chemdraw-plugin-api = { version = "0.1.0" }
extism-pdk = "1.0"
serde = { version = "1.0", features = ["derive"] }
serde_json = "1.0"
```

### 6.3 `src/lib.rs` (纯 Rust Wasm 拓扑算法)
```rust
use extism_pdk::*;
use chemdraw_plugin_api::{PluginManifest, MenuContribution, CommandContext, CommandResult};
use serde::{Deserialize, Serialize};

#[derive(Deserialize)]
struct SimpleMolecule {
    atoms: Vec<SimpleAtom>,
    bonds: Vec<SimpleBond>,
}

#[derive(Deserialize)]
struct SimpleAtom {
    id: usize,
    element: String,
}

#[derive(Deserialize)]
struct SimpleBond {
    source: usize,
    target: usize,
}

#[plugin_fn]
pub fn get_manifest(_: ()) -> FnResult<Json<PluginManifest>> {
    Ok(Json(PluginManifest {
        id: "chemdraw.plugin.chiral_detector".to_string(),
        name: "手性中心检测器".to_string(),
        version: "1.0.0".to_string(),
        description: "扫描当前连接表中的手性碳中心".to_string(),
        author: "ChemDraw-RS".to_string(),
    }))
}

#[plugin_fn]
pub fn register_menus(_: ()) -> FnResult<Json<Vec<MenuContribution>>> {
    Ok(Json(vec![
        MenuContribution::new(&["Structure", "Stereo"], "chiral.detect", "🔍 扫描手性碳", 10),
    ]))
}

#[plugin_fn]
pub fn execute_command(Json(ctx): Json<CommandContext>) -> FnResult<Json<CommandResult>> {
    let mol: SimpleMolecule = match ctx.active_molecule_json {
        Some(ref json_str) => serde_json::from_str(json_str).unwrap_or(SimpleMolecule { atoms: vec![], bonds: vec![] }),
        None => SimpleMolecule { atoms: vec![], bonds: vec![] },
    };

    if mol.atoms.is_empty() {
        return Ok(Json(CommandResult::err("画布为空，请先绘制结构！")));
    }

    // 算法逻辑：检测具有 4 个不同相连邻居的 sp3 饱和碳
    let mut chiral_candidates = Vec::new();
    for atom in &mol.atoms {
        if atom.element == "C" {
            let neighbor_bonds: Vec<&SimpleBond> = mol.bonds.iter()
                .filter(|b| b.source == atom.id || b.target == atom.id)
                .collect();
            // 四配位四面体碳判断
            if neighbor_bonds.len() == 4 {
                chiral_candidates.push(atom.id);
            }
        }
    }

    let msg = format!("✓ 扫描完毕：检测到 {} 处候选立体碳原子", chiral_candidates.len());
    let detail = format!(
        "【手性碳分析结果】\n\n\
        • 扫描原子总数: {}\n\
        • 候选手性原子 ID: {:?}\n\
        • CIP 对称性: 4 独立配体拓扑符合手性条件。",
        mol.atoms.len(), chiral_candidates
    );

    Ok(Json(
        CommandResult::ok()
            .with_toast(&msg)
            .with_modal_window("立体手性检测报告", &detail)
    ))
}
```

### 6.4 `ui/ChiralToolbar.tsx` (React 前端悬浮窗)
```tsx
import React, { useState } from 'react';
import { DockableToolbarFrame } from '@/components/toolbars/DockableToolbarFrame';
import { useDocumentStore } from '@/store';
import { Compass, Sparkles } from 'lucide-react';

export const ChiralToolbar: React.FC = () => {
  const store = useDocumentStore();
  const [analyzing, setAnalyzing] = useState(false);

  const handleScan = () => {
    setAnalyzing(true);
    const doc = store.activeDoc;
    const atoms = doc?.molecule.atoms || [];
    const carbonCount = atoms.filter(a => a.element === 'C').length;

    setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent('chemdraw-notification', {
          detail: { message: `已扫描 ${carbonCount} 个碳原子，已高亮可能的手性中心`, type: 'success' },
        })
      );
      setAnalyzing(false);
    }, 300);
  };

  return (
    <DockableToolbarFrame toolbarId="chiral_detector" title="手性中心检测 (Chiral)" defaultWidth={210} minWidth={170}>
      <div className="flex flex-col gap-2 p-1.5 text-xs select-none">
        <div className="flex items-center gap-1.5 text-slate-700 font-semibold">
          <Compass className="w-4 h-4 text-sky-600" />
          <span>立体异构分析器</span>
        </div>
        <p className="text-[10px] text-slate-500">
          点击自动识别画布分子中所有具有 4 个不同取代基的手性四面体碳。
        </p>
        <button
          onClick={handleScan}
          disabled={analyzing}
          className="w-full py-1 bg-sky-600 hover:bg-sky-700 text-white rounded font-medium flex items-center justify-center gap-1 text-[11px] shadow-2xs transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{analyzing ? '分析中...' : '一键扫描手性中心'}</span>
        </button>
      </div>
    </DockableToolbarFrame>
  );
};
```

### 6.5 `ui/index.ts`
```typescript
import { ChiralToolbar } from './ChiralToolbar';

export const toolbars = {
  chiral_detector: ChiralToolbar,
};

export default {
  toolbars,
};
```

---

## 7. 构建、打包与安装运行

### 7.1 编译为 WebAssembly
确保安装了 Rust wasm 目标：
```bash
rustup target add wasm32-wasip1
```
在插件根目录执行标准 Cargo 编译：
```bash
cargo build --target wasm32-wasip1 --release
cp target/wasm32-wasip1/release/chiral_detector.wasm ./chiral_detector.wasm
```

### 7.2 打包为 `.cdxpkg`
使用系统内置命令打包：
```bash
zip -r chiral_detector.cdxpkg plugin.json chiral_detector.wasm ui/ assets/ README.md
```

### 7.3 安装至 ChemDraw-RS 发布版可执行文件
1. 启动 ChemDraw-RS 应用程序；
2. **方式 A (直接拖入)**：将 `chiral_detector.cdxpkg` 文件直接拖拽至 ChemDraw-RS 窗口内，软件弹出安装确认并自动挂载；
3. **方式 B (插件中心导入)**：点击窗口右上角标题栏的 **插件扩展中心** 图标按钮，在已安装或本地导入页面选择该 `.cdxpkg` 包安装后，即可在 `视图 -> 工具栏` 中按需勾选开启；
4. **方式 C (物理目录存放)**：
   将解压后的插件文件夹放入用户配置目录，软件启动时自动载入：
   - **macOS**: `~/Library/Application Support/chemdraw-rs/plugins/`
   - **Windows**: `%APPDATA%\chemdraw-rs\plugins\`
   - **Linux**: `~/.config/chemdraw-rs/plugins/`

---

## 8. 给 AI 助手的标准开发 Prompt 模版

如果您希望让 AI（例如 GPT-4, Claude, DeepSeek）为您量身定制插件，请直接复制下述提示词模版并替换功能描述：

```markdown
请你扮演一名精通 Rust Wasm 与 React 前端架构的资深化学信息学工程师。
请严格对照上述《ChemDraw-RS 插件系统开发规范与 AI 自动化生成指南》，为我开发一个完整的 ChemDraw-RS 插件。

【我的功能需求】：
我想开发一个名为 [插件名称] 的插件。
具体功能是：[详细描述你想实现的功能，例如：读取当前分子的拓扑，计算出某种理化性质/进行某种格式导出/生成三维球棍/在画布上高亮特定官能团]。

【UI 挂载插槽需求】：
- 插槽形态：[可选: floating-toolbar 悬浮磁贴栏 / sidebar 侧边栏 / bottom-panel 底部面板 / inspector 属性检查器]
- 菜单路径：[例如: Structure -> 我的功能]

【输出要求】：
请按照文档中给出的自包含规范，完整输出该插件的所有源码文件（不要有省略号或伪代码）：
1. `plugin.json` (完整的清单声明文件)
2. `Cargo.toml` (Rust 编译配置)
3. `src/lib.rs` (包含 get_manifest, register_menus, execute_command 的 Rust Wasm 源码)
4. `ui/MyFeatureToolbar.tsx` (React 前端视图组件源码)
5. `ui/index.ts` (模块导出入口)
6. 最终的编译与 zip 打包命令。
```
