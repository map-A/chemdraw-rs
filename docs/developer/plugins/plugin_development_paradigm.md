# ChemDraw-RS 垂直自包含特性插件架构范式 (Feature Plugin Paradigm)

## 一、 为什么重构成垂直自包含范式？

在传统分层架构（Layered Architecture）中，添加或维护一个化学功能（例如：¹H-NMR 核磁共振氢谱预测）需要分散跨越 6~7 个深层目录：
- `src/features/spectroscopy.rs`（Rust 底层算法）
- `plugins/core_spectroscopy/`（Wasm 插件包装）
- `src-tauri/src/lib.rs`（Tauri 命令绑定）
- `frontend/src/api/`（前端调用胶水）
- `frontend/src/components/panels/NmrPanel.tsx`（UI 面板）
- `frontend/src/components/layout/DockingHost.tsx`（写死 Dockview 挂载）
- `frontend/src/plugin/wasmDispatcher.ts`（消息转发）

这导致开发者东找西找、后来的协作者不知从何下手。

**垂直自包含范式（Feature-First Plugin Slice）**彻底解决了这一痛点：
每一个功能收拢在 `plugins/<feature_name>/` 的单一独立文件夹中，包含该功能的算法、前端 UI、元信息与使用文档。

---

## 二、 特性插件标准目录结构

每个功能目录内部包含 4 大要素：

```text
plugins/<feature_name>/
├── manifest.json       # 插件定义：声明插件 ID、菜单路径、快捷键、视图插槽
├── Cargo.toml          # Wasm 目标编译配置（目标 cdylib）
├── src/                # 该功能的全部 Rust/Wasm 算法及命令处理入口
│   └── lib.rs
├── ui/                 # 该功能的全部前端 React UI 组件
│   ├── <Feature>Panel.tsx
│   └── index.ts        # 导出 views / toolbars 供前端宿主自动装配
└── README.md           # 该功能的专有文档与使用说明
```

---

## 三、 宿主如何实现“零侵入”自动装配？

### 1. 前端 UI 自动扫描与装配 (`featureRegistry.ts`)
宿主利用 Vite 的现代化静态 Glob 扫描特性：
```typescript
const pluginUiModules = import.meta.glob('@plugins/*/ui/index.ts', { eager: true });
```
- `DockingHost` 布局系统自动将所有插件导出的 `views` 注册至 Dockview 面板集合，无需在主程序中硬编码。
- `ToolbarHost` 浮动工具箱系统自动将所有插件导出的 `toolbars` 注册至工具架。

### 2. 后端算法自动化编译与装配 (`scripts/build_wasm_plugins.sh`)
- 编译脚本自动扫描 `plugins/*/Cargo.toml`。
- 将生成的 `wasm32-unknown-unknown` 二进制包自动收集至 `plugins_wasm/`。
- Tauri 后端 `WasmPluginHost` 在启动时自动扫描并装载目录下的全部 `.wasm` 插件沙箱。

---

## 四、 极简 3 步：如何添加一个新功能？

### 第一步：复制新手模板
```bash
cp -r plugins/_template plugins/my_feature
```

### 第二步：编辑 `manifest.json`
声明你的功能 ID、菜单分类与名称、快捷键以及视图插槽（右侧面板、底部面板或浮动窗口）：
```json
{
  "id": "chemdraw.plugin.my_feature",
  "name": "我的新化学功能",
  "version": "1.0.0",
  "entry": {
    "wasm": "chemdraw_plugin_my_feature.wasm",
    "ui": "./ui/index.ts"
  },
  "contributes": {
    "menus": [
      {
        "menu_path": ["Calculations"],
        "command_id": "my_feature.calculate",
        "label": "🧪 运行我的新算法",
        "shortcut": "CommandOrControl+Shift+M",
        "order": 10
      }
    ],
    "views": [
      {
        "id": "my_feature_panel",
        "title": "🧪 功能视窗",
        "slot": "dock-right",
        "component": "MyFeaturePanel"
      }
    ]
  }
}
```

### 第三步：编写算法与前端组件并编译
1. 在 `plugins/my_feature/src/lib.rs` 中编写你的 Rust 算法（使用 `extism-pdk` 接收当前画布分子 JSON 并返回 `CommandResult`）。
2. 在 `plugins/my_feature/ui/` 中编写专属 React 交互面板（并在 `ui/index.ts` 导出）。
3. 运行构建：
   ```bash
   ./scripts/build_wasm_plugins.sh
   pnpm build
   ```
   **无需在 ChemDraw-RS 宿主主干代码中打任何补丁，新功能即刻全量生效！**
