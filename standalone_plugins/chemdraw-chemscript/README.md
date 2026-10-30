# ChemDraw-RS Standalone Python ChemScript Plugin (Python & JS REPL)

独立的 Python / JavaScript 化学脚本交互终端插件，赋予 ChemDraw-RS 强大的自动化批处理、计算化学描述符分析与分子同系物批量置入能力。

## ✨ 特性亮点

1. **Python 3.12 虚拟解释器 (Pyodide Wasm)**：
   - 首次使用时按需异步加载 Pyodide WebAssembly，完全不拖慢主程序启动速度。
   - 用户可编写原生 Python 脚本直接控制画布和分子连接表。
2. **JavaScript (ESNext) 高性能直通引擎**：
   - 毫秒级即时执行各种化学坐标变换、包围盒分析、质心对齐与分子结构放置。
3. **ChemDraw 宿主 API (Host Bridge)**：
   - `chemdraw.get_active_molecule()` / `chemdraw.getActiveMolecule()`
   - `chemdraw.get_formula()` / `chemdraw.getFormula()`
   - `chemdraw.get_molecular_weight()` / `chemdraw.getMolecularWeight()`
   - `chemdraw.stamp_smiles(smiles, name)` / `chemdraw.stampSmiles(smiles, name)`
   - `chemdraw.notify(message, type)`
4. **即开即用的预设示例脚本库**：
   - 分子描述符与拓扑统计 (Python)
   - 批量构建烷烃同系物文库 (Python)
   - 几何尺寸与包围盒跨度计算 (JavaScript)
   - 常见芳香化合物母核置入 (JavaScript)

## 📦 打包与分发

在插件目录下运行：

```bash
bash ./build.sh
```

将会在 `dist/` 目录下生成 `chemdraw_chemscript.cdxpkg`。在 ChemDraw-RS 桌面应用中，通过【插件 -> 插件市场与安装 -> 导入本地插件包】即可安装运行。
