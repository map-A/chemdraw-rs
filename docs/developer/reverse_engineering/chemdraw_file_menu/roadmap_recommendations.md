# ChemDraw-RS File 体系演进路线图与落地建议

基于对 ChemDraw 26 原版 File 菜单的逆向分析与双方的全面对比，为确保 ChemDraw-RS 既保持“现代轻量微内核与 WASM 沙箱插件化”的技术先进性，又具备不输于商业老牌软件的排版严谨性与文件互通能力，特制定如下分期演进建议：

---

## 阶段一：P0 核心排版与基础体验补齐 (预计 1-2 周)

### 1. 动静态结合的“打开最近文件 (Open Recent)”打通
- **现状**:
  - 后端 SQLite (`crates/chemdraw-storage/src/db.rs`) 已具备完善的 `DocumentIndexRecord` 读写与更新功能，前端也暴露了 `dbListRecentDocuments` 接口。
  - 但原生菜单栏 `File -> 打开最近 (Open Recent)` 目前为硬编码样例文件。
- **改造方案**:
  - 在应用启动及每次成功打开/保存文件时，调用 Tauri IPC 动态更新原生菜单项或前端下拉子菜单。
  - 增加“清除历史记录 (Clear Recent)”实现，调用 `dbDeleteDocument` 批量清理。

### 2. 引入文档级样式独立封装 (`DocumentSettings` / `Per-Tab Style`)
- **现状**:
  - 目前线宽、键长、字体等绘图设置由全局单例控制，多 Tab 并发编辑不同期刊画卷时存在全局污染。
- **改造方案**:
  - 在 `frontend/src/store/documentStore.ts` 的 `DocumentItem` 接口中，增加专属 `style: ChemicalStyle` 与 `pageSetup: PageSetup` 字段。
  - 新建文档或加载文件时，若文件头携带样式参数（例如 CDXML 的 `<colortable>`, `<fonttable>`, `BondLength` 等），优先赋给当前 Tab 的局部样式；若无则继承全局默认值。
  - Wgpu 渲染管线 `chem-render` 绘制时，将当前激活 Tab 的局部 `ChemicalStyle` 统一传入 Uniform Buffer 或实例属性。

### 3. 实现“文档设置 (Document Settings...)”弹窗与“应用期刊样式 (Apply Settings from...)”
- **改造方案**:
  - 在 `plugins/file/` 增加 `file.document_settings` 指令，唤起排版弹窗：
    - **Tab 1 几何规范 (Geometry)**: 基础键长 (Bond Length)、线宽 (Line Width)、粗键宽 (Bold Width)、双键间距 (Bond Spacing %)、拐角角度 (Chain Angle)。
    - **Tab 2 标签字体 (Labels & Fonts)**: 原子标签字体族与磅值、公式文字行距、末端甲基是否显式标注。
    - **Tab 3 页面纸张 (Page & Margins)**: 纸张大小 (A4/Letter)、方向 (横向/纵向)、页边距、打印拼印裁切标记。
  - 在菜单中引入“应用期刊样式规范 (Apply Document Settings from...)”子菜单：
    - 点击后一键将 `ACS Document 1996`、`Nature Research` 或 `RSC` 官方预设样式属性应用至当前画卷，并提供“是否自动按新键长等比例缩放所有分子坐标”的友好确认提示。

---

## 4. 阶段二：P1 格式互通与工业交换增强 (预计 2-4 周)

### 1. 反应方程式格式 (`.rxn`, `.rdf`) 深度支持
- **现状**:
  - ChemDraw-RS 目前对单分子和分子群的 MOL 格式支持良好，但对于包含反应箭头、反应物、产物分区的标准 Reaction Molfile (`.rxn`) 尚未形成专属数据流。
- **改造方案**:
  - 在 `chemdraw-core` 中扩展 `ReactionModel`（包含 reactants, products, catalysts, conditions）。
  - 在 `plugins/file/` 中引入 `import_rxn` 与 `export_rxn` WASM 算子，支持解析 MDL RXN V2000 文本块。

### 2. CDX 二进制编解码覆盖增强
- **现状**:
  - 项目当前已具备 `XcdxPackage::from_cdx` 与 `molecule_to_cdx` 的核心实现，能处理常规原子与单双三键。
- **改造方案**:
  - 参考 ChemDraw 逆向提取出的 CDX 属性标签枚举，增加对曲线箭头、圆弧、波浪键、四面体立体楔形键、反应条件文本框等异形图元的二进制序列化支持。

### 3. 多分子数据库流式预览器 (`.sdf`)
- **改造方案**:
  - 在打开包含数千个分子的 `.sdf` 工业化合物库时，不直接一股脑全画在画布上，而是联动 SQLite 建立索引，弹出多记录浏览与分页检索面板，允许用户按需拖入当前画卷。

---

## 5. 阶段三：P2 现代云协作与自动化 CLI (长期规划)

### 1. 通用开放云存储同步 (替代 ChemDraw 封闭的 Signals Cloud)
- **方案**:
  - ChemDraw 的 `Signals Open/Save` 绑定了其昂贵的专有企业云服务。
  - ChemDraw-RS 可设计通用的云端连接器扩展（支持 WebDAV, S3, Nextcloud, GitHub Gist）。
  - 用户只需填入自己的私有网盘或课题组存储凭证，即可实现“云端打开”、“云端保存”与多人协同审阅。

### 2. 独立命令行批量转码工具 (`chemdraw-cli`)
- **方案**:
  - 传统 ChemDraw 在服务器端无法无头运行，依赖臃肿的 COM / AppleScript。
  - 得益于 ChemDraw-RS 的纯 Rust 核心库设计，可直接编译单可执行文件 `chemdraw-cli`：
    ```bash
    # 批量将文件夹下的 10 万个 cdxml 瞬时转码为高质量 SVG 与 300 DPI PNG
    chemdraw-cli batch-convert --input ./structures/ --from cdxml --to svg --style acs1996
    ```
  - 这将在高通量计算化学、AI 制药数据集预处理、以及 Web 自动化批处理服务中具备 ChemDraw 无法企及的压倒性竞争优势。
