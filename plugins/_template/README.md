# ChemDraw-RS 垂直自包含特性插件开发指南 (Plugin Paradigm Guide)

ChemDraw-RS 采用**垂直功能切片（Vertical Feature Slice）**架构。每个具体功能（例如：¹H-NMR 核磁共振、质谱分析、反应路线推导、分子描述符等）都作为一个自包含目录组织在 `plugins/<feature_name>/` 下。

无论是纯 Rust/Wasm 算法，还是专属前端 UI 交互界面，都在同一个文件夹内进行开发和维护，不再需要跨越不同分层目录反复横跳。

---

## 极简 3 步：如何添加一个新功能？

### 第一步：复制并命名特性文件夹
将本目录 `plugins/_template` 复制为你的功能名称（例如添加质谱分析功能）：
```bash
cp -r plugins/_template plugins/mass_spectrometry
```

### 第二步：配置 `manifest.json`
在 `plugins/mass_spectrometry/manifest.json` 中定义你的菜单、命令标识和挂载位置：
```json
{
  "id": "chemdraw.plugin.mass_spec",
  "name": "高分辨质谱与同位素峰形模拟 (Mass Spectrometry)",
  "version": "1.0.0",
  "description": "基于分子同位素丰度的 MS 质荷比与裂解碎片图谱分析",
  "author": "YourName",
  "entry": {
    "wasm": "chemdraw_plugin_mass_spec.wasm",
    "ui": "./ui/index.ts"
  },
  "contributes": {
    "menus": [
      {
        "menu_path": ["Spectroscopy"],
        "command_id": "ms.predict_spectrum",
        "label": "📊 预测高分辨质谱 (HR-MS)...",
        "shortcut": "CommandOrControl+Shift+M",
        "order": 15
      }
    ],
    "views": [
      {
        "id": "ms_spectrum_view",
        "title": "📊 质谱图 (MS Spectrum)",
        "slot": "bottom-panel",
        "component": "MsPanel"
      }
    ]
  }
}
```

### 第三步：编写算法与前端界面
1. **编写算法 (`src/lib.rs`)**：
   - 修改 `Cargo.toml` 中 `name = "chemdraw-plugin-mass-spec"`。
   - 在 `src/lib.rs` 的 `execute_command` 中接收当前画布的 `ctx.active_molecule_json`。
   - 编写或调用 Rust 算法，返回分析结果或修改后的分子结构。
2. **编写前端视图 (`ui/`)**：
   - 在 `ui/` 下创建 React 面板组件（如 `MsPanel.tsx`）。
   - 在 `ui/index.ts` 中导出该组件供宿主自动装配。
3. **编译并生效**：
   ```bash
   ./scripts/build_wasm_plugins.sh
   ```
   **无需在宿主主程序中改动任何一行代码，新功能即自动挂载！**

---

## 目录结构说明

```text
plugins/<feature_name>/
├── manifest.json       # 插件元信息描述文件（声明贡献的菜单、命令、插槽视图与快捷键）
├── Cargo.toml          # Rust Wasm 编译配置（目标 cdylib）
├── src/                # 该功能的全部 Rust/Wasm 算法及命令处理入口
│   └── lib.rs
├── ui/                 # 该功能的全部前端 React UI 组件
│   ├── <Feature>Panel.tsx
│   └── index.ts        # 导出挂载组件
└── README.md           # 该功能的专有文档与使用说明
```
