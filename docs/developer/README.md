# ChemDraw-RS 开发者知识库索引 (Developer Documentation Index)

欢迎阅读 ChemDraw-RS 核心研发与架构文档库。本文档库按专题划分为四个维度，帮助开发者快速掌握系统设计理念与代码规范。

---

## 目录索引

### 1. 架构设计与系统原理 (`architecture/`)
- [`architecture_design.md`](./architecture/architecture_design.md)  
  **系统整体架构设计规范**：核心解耦、三层拓扑、Crates 划分、前后端通信与构建流。
- [`architecture_principles_and_anti_patterns.md`](./architecture/architecture_principles_and_anti_patterns.md)  
  **长期可维护性规范与避坑指南**：开闭原则、避免反模式、矢量资产管理规范与审查清单。
- [`cad_microkernel_and_plugin_system_design.md`](./cad_microkernel_and_plugin_system_design.md)  
  **CAD 微内核与声明式扩展生态设计规范**：Delta Patch 事务引擎、现代 UX 资产抽屉、Wasm 插件契约。
- [`billion_scale_rendering_architecture.md`](./architecture/billion_scale_rendering_architecture.md)  
  **十亿级图形渲染架构方案**：WGPU/WebGPU 硬件加速管线、HLOD 多尺度渲染、GPU-Driven 计算管线。

---

### 2. 插件开发与扩展范式 (`plugins/`)
- [`plugin_development_paradigm.md`](./plugins/plugin_development_paradigm.md)  
  **垂直自包含特性插件开发指南**：为什么使用垂直切片、极简 3 步创建新功能插件、动态装配原理。

---

### 3. 化学工业标准与文件规范 (`specifications/`)
- [`chemdraw_formats_and_xcdx_specification.md`](./specifications/chemdraw_formats_and_xcdx_specification.md)  
  **化学格式互通与现代 XCDX 包规范**：CDXML, CDX 二进制协议、MDL Molfile V2000/V3000、XCDX 规范。
- [`chemdraw_manual_extracted.md`](./specifications/chemdraw_manual_extracted.md)  
  **ChemDraw 经典功能与学术期刊排版规范参考**：ACS, RSC, Nature 期刊线宽、键长与标准参数提取。

---

### 4. 需求与规划设计 (`planning/`)
- [`chemdraw_professional_requirements_and_roadmap.md`](./planning/chemdraw_professional_requirements_and_roadmap.md)  
  **专业版需求规划与演进路线图**：对标 ChemDraw Professional 的里程碑规划。
- [`prd_feature_matrix.md`](./planning/prd_feature_matrix.md)  
  **功能全景矩阵 (PRD)**：工具栏、分析窗口、菜单全集功能清单。
- [`structure_design.md`](./planning/structure_design.md)  
  **Structure 核心菜单现代化重组报告**：32 项结构算法分析与交互优化建议。
- [`record.md`](./planning/record.md)  
  **学术排版与字体设计研发纪要**：期刊排版规范对比与跨平台字体适配。
