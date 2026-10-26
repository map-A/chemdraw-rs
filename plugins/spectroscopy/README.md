# 核磁波谱与化学计量学特性插件 (Spectroscopy & Stoichiometry Plugin)

本目录为垂直自包含功能切片，包含了分子核磁共振（¹H/¹³C-NMR）谱图计算、元素分析、化学计量与物理化学特性的全部前端 UI 与 Rust 原生算法。

## 目录结构
- `manifest.json`: 声明本插件贡献的菜单项（预测氢谱、碳谱、化学计量分析、物理化学特性）及底部面板视图。
- `Cargo.toml`: Wasm 编译配置，编译为 `chemdraw_plugin_spectroscopy.wasm`。
- `src/lib.rs`: Rust 原生内核算法与 Wasm PDK 入口，包含峰位预测、积分计算与化学计量学推导。
- `ui/NmrPanel.tsx`: 谱图前端可视化面板，支持 1H/13C 切换、交互棒状图、峰位与裂分列表。
- `ui/index.ts`: 导出视图组件给宿主动态加载。

## 贡献命令
- `spec.predict_1h_nmr`: 计算当前分子的 1H-NMR 核磁共振氢谱并输出峰位
- `spec.predict_13c_nmr`: 计算当前分子的 13C-NMR 碳谱位移
- `spec.stoichiometry`: 投料比与理论产率计算
- `spec.properties`: 单同位素精确质量、分子式与元素分析报表
