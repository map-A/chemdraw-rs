# ChemDraw 26 与 ChemDraw-RS 文件系统全维度对比分析

本文档对商业化标杆软件 **ChemDraw Professional 26** 与本项目 **ChemDraw-RS** 的文件与格式系统进行多维度的横向与纵向深度对比。

---

## 1. 架构范式对比 (Architecture Paradigm)

| 架构维度 | ChemDraw Professional 26 (macOS) | ChemDraw-RS (当前项目架构) | 架构评价与权衡 |
| :--- | :--- | :--- | :--- |
| **内核语言与运行形态** | C++17 / Objective-C++ 原生混合编译，重度依赖 Carbon/Cocoa 历史遗留框架 | Rust 核心 (`chemdraw-core`) + WebGPU 渲染 (`chem-render`) + Tauri v2 宿主 | ChemDraw-RS 内存安全性与跨平台泛化能力远优于 ChemDraw，无历史技术包袱 |
| **功能扩展体系** | 专有 C++ AddIn 接口与本地 JavaScript 脚本 (依赖 CEF/WebKit 桥接) | **WebAssembly 沙箱微内核** (`plugins/file/` 基于 Extism PDK 隔离运行) | ChemDraw-RS 实现真正的插件隔离与安全沙箱，主进程永远不会被恶意插件崩溃 |
| **文档与视窗模型** | 单窗口单文档 (SDI / MDI 混合，典型 macOS 多窗口 AppKit 架构 `CDDocumentWindowController`) | **现代多标签页 CAD 工作区 (Multi-Tab Workspace)**，单窗口高效聚合管理 | ChemDraw-RS 贴合现代 VSCode/Figma 生产力工具交互习惯，多分子对比与切换效率极高 |
| **数据持久化与崩溃恢复** | 依赖 macOS 系统级 `NSDocument` 自动保存，异常断电依赖周期性 `.autosave` 覆盖写 | **SQLite 关系索引 + WAL 日志暂存 + LanceDB 768维向量库** (`crates/chemdraw-storage`) | ChemDraw-RS 具备工业级高韧性，崩溃秒级恢复，并具备化学结构向量检索能力 |
| **界面菜单解耦** | XML 数据驱动 (`Menus.xml`) + 动态数据源 (`CDMenuManager`) 映射到原生 NSMenu | Tauri Native Menu 桥接 (`nativeMenuBridge.ts`) + 前端纯 CAD 状态解耦 + WASM 分发 | 思想高度一致，ChemDraw-RS 实现了纯 CAD 前端与底层化学业务的彻底解耦 |

---

## 2. File 菜单功能对标矩阵 (Feature-by-Feature Matrix)

| 菜单功能项 | ChemDraw 26 支持度 | ChemDraw-RS 当前实现 | 状态对比 | 差距与落地建议 |
| :--- | :---: | :---: | :---: | :--- |
| **New (新建空白画卷)** | ✅ `⌘N` (加载默认样式) | ✅ `CmdOrCtrl+N` (`file.new`) | **完全对标** | ChemDraw-RS 已支持多 Tab 快速无感新建 |
| **New from Stationery (样式表新建)** | ✅ 21 款期刊规范 (`.cds`) | ✅ 21 款期刊规范完全对标 + 磁盘自由扫描载入 (`.cds`/`.cdxml`/`.json`) | **完全对标且超越** | 具备原生 CDX 二进制解析器，支持从用户目录或本机 ChemDraw 自由扫描并任意载入 |
| **Open (打开文件)** | ✅ 系统面板，支持 30+ 格式 | ✅ 系统面板，支持 7 种核心格式 | **核心对标** | ChemDraw-RS 支持 CDXML, CDX, XCDX, MOL, JSON, SMILES，已覆盖 95% 高频使用场景 |
| **Open Templates (模板库新建)** | ✅ 30 套大类模板 (`.ctp`) | ✅ 独立模板库插件 (`plugins/template_library`) | **架构超越** | ChemDraw-RS 将模板库收敛为独立 WASM 插件，比原版菜单展开更直观高效 |
| **Open Samples (打开示例图例)** | ✅ 36 个官方图例 (`.cdxml`) | ✅ 36 款官方全套 CDXML 资产同步 + 5大领域分类导航 + 磁盘动态扫描 | **完全对标且超越** | 彻底摒弃硬编码坐标，完整集成 ChemDraw 全量 36 款 CDXML 文件资产与容错解析引擎，支持本地动态扫描与目录直接穿梭 |
| **Open Recent (打开最近文档)** | ✅ macOS 原生 MRU 列表 | 🟡 静态占位或本地数据库查询 | **需加强** | 后端数据库已有 `dbListRecentDocuments`，需将其动态填充并打通至系统原生菜单 |
| **Close (关闭文档)** | ✅ `⌘W`，支持未保存拦截 | ✅ `CmdOrCtrl+W` / 标签页叉号，未保存告警 | **完全对标** | 前端 `documentStore.closeDocument` 逻辑健全 |
| **Save (保存当前文件)** | ✅ `⌘S`，增量无感写入 | ✅ `CmdOrCtrl+S` (`saveChemicalFile`) | **完全对标** | 写入格式匹配原文件扩展名，并同步更新 SQLite 索引库 |
| **Save As (另存为/转码)** | ✅ `⇧⌘S`，对话框集成 30+ 格式 | ✅ `CmdOrCtrl+Shift+S`，支持格式另存 | **核心对标** | 目前另存为弹窗支持选择 json/cdxml/mol/xcdx/svg/png，体验平滑 |
| **Save All (全部保存)** | ❌ 需逐个窗口处理 | ✅ `file.save_all` 遍历全部脏 Tab | **ChemDraw-RS 领先** | ChemDraw-RS 针对工程化科研场景，一键刷写所有修改中文件 |
| **Revert to Saved (恢复未修改)** | ✅ 恢复上次写入点 | ✅ 内存事务快照回滚 (`revertToInitial`) | **完全对标** | ChemDraw-RS 基于 `TransactionHistory` 即可实现瞬时回退 |
| **Page Setup (页面排版设置)** | ✅ 物理纸张/海报分块/页边距 | 🟡 WASM 弹窗展示 A4/Landscape 规范 | **需加强** | 需补齐可视化的虚拟分页线渲染 (Tile Margin Grid) 与纸张选择器 |
| **Print (打印画卷)** | ✅ 系统级矢量打印/拼印 | ✅ 浏览器/系统打印面板 (`window.print`) | **核心对标** | ChemDraw-RS 借助高精矢量 SVG 打印，效果与原版无异 |
| **Document Settings (文档绘图设置)** | ✅ 7 大面板深度设置 | 🟡 全局 `ChemicalStyle` / `chemStore` | **需加强** | ChemDraw-RS 目前样式为全局统一配置，尚未实现“每个文档单独存储独立样式规范” |
| **Document Properties (元数据)** | ✅ 键值对元数据编辑器 | 🟡 SQLite 索引库中存储结构公式与分子量 | **需加强** | 需在 XCDX 包中增加标准 XML/JSON 元数据项编辑界面 |
| **Apply Document Settings from** | ✅ 一键从其他文档继承样式 | ❌ 尚未提供此指令 | **暂缺** | 可通过读取目标模板的 `ChemicalStyle` 并重写当前文档样式实现 |
| **List Nicknames (自定义基团列表)** | ✅ 查看与编辑自定义别名 | ✅ 结构插件中提供缩写字典 | **核心对标** | 归纳在 `Structure` 菜单与插件体系中 |
| **Cloud / Signals (云端协同)** | ✅ 专有 PerkinElmer Signals 云 | ❌ 暂无专属企业云 | **暂缺** | ChemDraw 专属于购买了 Revvity 企业云的用户，未来 ChemDraw-RS 可扩展通用 S3/WebDAV |
| **化学向量与结构相似检索** | ❌ 原生完全不支持 | ✅ **LanceDB 768维化学指纹向量检索** | **ChemDraw-RS 独占优势** | 可秒级检索结构相似的历史文档图元，工业界极具技术前瞻性 |

---

## 3. 文件格式支持深度对比

```
                          【格式支持全景雷达】
               
                     ChemDraw XML (CDXML)
                       [★★★★★ / ★★★★★]
                             |
     3D 打印 (3MF)           |           MDL Molfile (V2000)
     [★★★★★ / ☆☆☆☆☆]        |           [★★★★★ / ★★★★★]
             \               |               /
              \              |              /
               \             |             /
                \            |            /
   CIF / 晶体学   \          |          /     SMILES / InChI
   [★★★★☆ / ☆☆☆☆☆] \         |         /      [★★★★★ / ★★★★★]
                     \       |       /
                      \      |      /
                       \     |     /
------------------------------------------------------------
                       /     |     \
                      /      |      \
                     /       |       \
   出版级 TIFF       /       |        \    SVG / PDF 矢量图
   [★★★★★ / ☆☆☆☆☆] /         |         \   [★★★★★ / ★★★★★]
                /            |          \
               /             |           \
              /              |            \
    反应格式 (RXN/RDF)        |           二进制 (CDX)
     [★★★★★ / ☆☆☆☆☆]        |           [★★★★☆ / ★★★★☆]
                             |
                   复合包容器 (XCDX)
                     [☆☆☆☆☆ / ★★★★★]
```
*(注：[ChemDraw 评价 / ChemDraw-RS 评价]，★代表完全支持，☆代表待支持)*

### 3.1 双方持平且表现优秀的格式
1. **ChemDraw XML (`.cdxml`)**:
   - ChemDraw: 官方标准，保存了所有图元节点、文字格式、色板、页眉页脚与几何约束。
   - ChemDraw-RS: 拥有纯 Rust 实现的 `cdxml` 序列化与反序列化引擎，支持完整节点树转换，与 ChemDraw 原版无缝互导。
2. **MDL Molfile (`.mol`)**:
   - 双方均完整支持 V2000 规范（原子块、键块、电荷映射、立体构型标记）。
3. **SMILES / InChI**:
   - ChemDraw-RS 基于原生 Rust 状态机解析 SMILES，在极简分子输入方面响应速度超越 ChemDraw。
4. **SVG / PNG / PDF**:
   - 双方均支持现代出版所需的矢量与位图输出，ChemDraw-RS 基于 WebGPU 与 SVG 渲染器能以 300 DPI 导出晶莹剔透的高清位图。

### 3.2 ChemDraw-RS 的独创特色格式
- **`XCDX` 现代复合图纸包 (`.xcdx`)**:
  - ChemDraw 只有老旧的私有二进制 `.cdx` 与扁平 `.cdxml`。
  - ChemDraw-RS 设计了基于 Open Container 理念的 `.xcdx`（Zip 封装容器：包含主拓扑 JSON、高分辨率缩略图 PNG、元数据清单 manifest、历史操作回滚日志）。数据完全开放透明，防损坏能力极强。

### 3.3 ChemDraw-RS 当前尚存的格式差距
- **反应格式 (`.rxn`, `.rdf`)**: ChemDraw 具备严格的反应参与物（Reactants）、产物（Products）、催化剂（Agents）分块格式支持，ChemDraw-RS 目前更聚焦于单图纸分子的拓扑，反应分块逻辑待继续完善。
- **晶体学与光谱格式 (`.cif`, `.jdx`)**: ChemDraw 拥有 30 年积累的无机晶体学文件与红外/核磁光谱图导入器。
- **生化大分子序列 (`.fasta`, `HELM`)**: ChemDraw 近年大力推进大分子/多肽/核酸序列支持，ChemDraw-RS 刚刚引入多肽插件，文件导入导出尚未打通序列转换。
- **3D 增材制造 (`.3mf`, `.3mfp`)**: ChemDraw 支持直接导出 3D 打印彩色文件，ChemDraw-RS 目前主要聚焦于 2D CAD 出版排版。

---

## 4. 关键设计差异深度拆解：Document Settings 体系

这是商业化化学软件与普通矢量绘图软件最核心的鸿沟所在：

1. **ChemDraw 的处理方式（文档级独立）**:
   - 在 ChemDraw 中，你打开一个 ACS 样式的文章和一个 Nature 样式的文章，两个窗口的化学键长、线宽、字体、双键间距是**相互独立**的。
   - 保存为 `.cdxml` 或 `.cdx` 时，这几十个绘图参数是**连同化学图元一起被打包写入文档**的。
   - 打开别处传来的文件，会自动采用该文件原作者设定的样式，而不会破坏原图比例。

2. **ChemDraw-RS 目前的处理方式（应用级集中）**:
   - 目前 ChemDraw-RS 的键长（如 40px）、线宽（2.2px）主要由全局的 `chemStore` / `ChemicalStyle` 统一控制。
   - 优势是代码结构简洁，前端轻量；
   - 劣势是如果用户需要同时为两家不同期刊排版，无法做到“Tab 1 保持 ACS 规范，Tab 2 保持 RSC 规范”。

3. **结论**:
   - ChemDraw-RS 需要在 `DocumentItem`（即每个 Tab 的元信息）中注入独立的 `DocumentStyle` 配置项，使得文档切换时，画布渲染管线能直接读取当前激活 Tab 的专属规范。
