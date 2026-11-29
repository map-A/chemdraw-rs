# HELM 大分子单体扩展插件 (HELM Monomer Plugin)

提供多肽、RNA/DNA 单核苷酸、核糖磷酸主链单体库，支持序列批量合成模式。

## 核心配置
- **Toolbar ID**: `helm`
- **Commands**: `stamp_helm_monomer` -> `builtin:stampSmiles`
- **菜单挂载插槽 (Menu Slot)**: 声明式挂载于 `["View", "工具栏 (Toolbars)"]`。
- **使用方式**: 在插件管理中心安装后，宿主系统将自动在【视图 -> 工具栏】与【右上角窗口布局中心】中注册【HELM 单体工具栏 (HELM Monomers)】，用户可随时一键切换显示与停靠。
