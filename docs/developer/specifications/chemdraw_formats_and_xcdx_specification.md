# ChemDraw 原生格式互通与下一代 XCDX 规范架构设计书

**文档版本**：v1.0.0  
**制定日期**：2026-09-25  
**状态**：正式实施规范 (Approved Specification)

---

## 一、概述与核心目标

ChemDraw 自 1985 年创立以来，其原生格式 **CDX（二进制流）** 与 **CDXML（XML 格式）** 事实上垄断了近 40 年的化学结构绘制与学术发表交换标准。然而，随着现代计算化学、AI 制药、高通量材料基因组（十万至千万级晶格）以及电子实验记录本（ELN）的发展，传统格式暴露出精度受限、2D/3D割裂、多模态数据缺失、无法处理超大分子以及缺乏现代零拷贝架构等根本性缺陷。

本项目旨在实现两大战略基础设施：
1. **官方经典格式双向无损互通**：完整支持 ChemDraw 官方 `.cdxml` 与 `.cdx` 格式的导入与导出，无缝融入现有学术与工业生态。
2. **下一代化学交互格式 `XCDX` 规范制定与落地**：定义并实现专为未来化学设计的自适应工程容器格式，兼顾常规小分子的自省可读性与千万级纳米网格的秒级加载，消除单文件频繁自动保存的“写入放大”与生态碎片化问题。
3. **开源独立生态 SDK**：提供独立于主 GUI 的轻量级 Python / CLI 驱动，赋能 RDKit、Jupyter Notebook 与计算管线。

---

## 二、ChemDraw 官方格式规范与解析设计

### 1. CDXML 架构规范
CDXML 是 Revvity / PerkinElmer 发布的基于 XML 的开放交换规范，其树状结构严格映射了 ChemDraw 的数据模型：

```xml
<?xml version="1.0" encoding="UTF-8" ?>
<!DOCTYPE CDXML SYSTEM "http://www.cambridgesoft.com/dtd/cdxml.dtd" >
<CDXML CreationProgram="ChemDraw-RS" Version="0.1" BoundingBox="0 0 500 500">
  <colortable>
    <color r="0" g="0" b="0"/>
    <color r="1" g="0" b="0"/>
  </colortable>
  <fonttable>
    <font id="1" charset="utf-8" name="Arial"/>
  </fonttable>
  <page id="1" Width="595.2" Height="841.9">
    <fragment id="2">
      <!-- 节点 (原子 / 文本标签) -->
      <n id="3" Element="6" p="100.5 120.0" NumHydrogens="3" Charge="0"/>
      <n id="4" Element="6" p="135.0 140.0" NumHydrogens="2" Charge="0"/>
      <n id="5" Element="8" p="135.0 175.0" NumHydrogens="1" Charge="0"/>
      <!-- 化学键 -->
      <b id="6" B="3" E="4" Order="1" Display="Solid"/>
      <b id="7" B="4" E="5" Order="1" Display="Solid"/>
    </fragment>
    <!-- 二维注释、图示与弯箭头 -->
    <t id="8" p="150 120"><s font="1" size="10" color="0">Ethanol</s></t>
  </page>
</CDXML>
```

#### 关键映射字典：
- **节点 `<n>` 属性**：
  - `p="x y"`：二维坐标（单位：points，1 inch = 72 pt）。注意 ChemDraw 默认笛卡尔坐标系的 Y 轴正方向可能向下，解析时需根据包围盒对齐。
  - `Element="N"`：原子序数（如 6 为碳，8 为氧，1 为氢）。
  - `Charge="N"`：形式电荷。
  - `NumHydrogens="N"`：显式指定的隐式氢数目。
  - `NodeType="ExternalConnectionPoint / Nickname / Fragment"`：支持超原子/基团简写（如 Ph, OAc, Et）。
- **化学键 `<b>` 属性**：
  - `B` / `E`：始端（Begin）与终端（End）节点 ID。
  - `Order="1 / 2 / 3 / 1.5"`：键级（Single, Double, Triple, Aromatic）。
  - `Display="Solid / Dash / Hash / WedgedHashBegin / WedgedSolidBegin / Bold / Wavy"`：ChemDraw 经典键形样式映射到 `BondType`。

### 2. CDX 二进制流协议
CDX 是紧凑二进制 TLV（Tag-Length-Value）结构：
- **文件魔数头（8 字节）**：`56 6A 43 44 30 31 30 30`（ASCII: `VjCD0100`）。
- **对象标签（0x8000 ~ 0x80FF）**：
  - `0x8000`: Document
  - `0x8001`: Page
  - `0x8002`: Group
  - `0x8003`: Fragment (分子图)
  - `0x8004`: Node (原子)
  - `0x8005`: Bond (化学键)
  - `0x8006`: Text (文本)
  - `0x8008`: Graphic (箭头/轨道/括号)
  - `0x0000`: EndObject (结束当前对象层级)
- **属性标签（Tag: u16, Length: u16, Value: [u8]）**：
  - `0x0200` (`kCDXProp_2DPosition`): 8 字节定点数 `(y: i32, x: i32)`，缩放因子为 $2^{16} = 65536$。
  - `0x0400` (`kCDXProp_Node_Element`): 2 字节无符号整数表示原子序数。
  - `0x0401` (`kCDXProp_Node_Charge`): 1 字节整数形式电荷。
  - `0x0600` (`kCDXProp_Bond_Order`): 2 字节键级。
  - `0x0601` (`kCDXProp_Bond_Display`): 2 字节键显示模式（单键、双键、楔形、虚线等）。
  - `0x0604` (`kCDXProp_Bond_Begin`): 4 字节起始节点 ID。
  - `0x0605` (`kCDXProp_Bond_End`): 4 字节目标节点 ID。

---

## 三、下一代 XCDX 规范架构设计

针对此前讨论中识别出的 **写入放大（Write Amplification）**、**双轨裂变（Format Fragmentation）**、**无自省性** 及 **模式向前演进（Schema Evolution）** 等潜在不足，XCDX v1.0 确立了如下核心架构原则：

### 1. 单一扩展名与自适应混合载荷（Adaptive Payload in Single `.xcdx`）
不设立分裂的双重扩展名，统一采用 `.xcdx` 扩展名。该文件是一个符合 Open Package 规范的 Zip 容器（使用 Deflate/Zstd 压缩），其内部根据数据规模自动适配存储引擎：

```
my_molecule.xcdx (Zip Archive)
├── manifest.json            # 规范版本、软件信息、UUID、未知扩展元数据
├── thumbnail.png            # 512x512 渲染缩略图 (OS 快速预览)
├── document.json            # 画布排版、视口缩放、ACS 规则预设、图层
├── chemistry/
│   ├── topology.json        # [自适应模式 1] 常规规模 (<5k 原子) 的纯文本语义拓扑
│   ├── topology.chunk       # [自适应模式 2] 宏观规模 (>5k 原子) 的连续内存直接对齐二进制块
│   ├── conformers_3d.bin    # 3D 真实构象与晶格基向量 (PBC)
│   └── mechanisms.json      # 反应机理语义层 (电子推导弯箭头轨迹)
└── analytics/               # 仪器实验与计算分析嵌装
    ├── spectra_1h_nmr.jdx   # 1H-NMR 核磁谱图 (JCAMP-DX 标准)
    └── properties.json      # 分子式、MW、SMILES、InChIKey 预计算缓存
```

### 2. 避免自动保存“写入放大”的 WAL 预写日志设计
在桌面端交互中，用户高频编辑（每秒数百次鼠标移动、自动保存触发）不直接执行耗时的全量 Zip 打包：
- **内存 WAL（Write-Ahead Log）**：在应用运行时，内存中维护轻量级 `DeltaOperation` 队列（如 `AddAtom(x, y)`, `TranslateSelection(dx, dy)`）。
- **固化刷盘（Flush to `.xcdx`）**：仅在用户显式按下 `Ctrl+S`、关闭软件、切换工作区或达到设定的安全间隔（如无操作 2 分钟）时，才触发一次全量打包固化。平时自动恢复仅依赖轻量的本地 WAL 文件，消除磁盘和 CPU 的损耗。

### 3. 向前/向后模式演进与未知属性透传（Unknown Field Passthrough）
为了保证 5~10 年内软件迭代不会损坏文件数据：
- `manifest.json` 包含：
  ```json
  {
    "schema_version": "1.0.0",
    "generator": "ChemDraw-RS v0.2.0",
    "created_at": 1790320000,
    "features_used": ["2d_layout", "3d_conformers", "nmr_simulation"],
    "min_engine_version": "0.1.0",
    "extensions": {
      "ai_embeddings": { ... }
    }
  }
  ```
- **未知节点透传规则**：解析器在读取 `.xcdx` 时，如果遇到自身版本尚不支持的子目录或未识别 JSON 字段，必须保存在内存 `extra_fields` 字典中；保存时原样打包写回，确保老版本编辑新版本文件绝不丢失高阶数据。

### 4. 2D/3D 孪生拓扑模型
每个原子同时持有确切的：
- `pos_2d: [f32; 2]`：用于符合期刊标准的平面发表排版。
- `pos_3d: [f32; 3]`：用于 Chem3D 球棍模型、材料晶格或分子动力学查看。
彻底规避从 2D 到 3D 切换时重复调用伪 3D 算法或三角函数所产生的计算延迟。

---

## 四、工程落地路线图 (Execution Roadmap)

```
        ┌────────────────────────────────────────────────────────┐
        │                 工程实施三步走推进路线                 │
        └───────────────────────────┬────────────────────────────┘
                                    │
    ┌───────────────────────────────┼───────────────────────────────┐
    ▼                               ▼                               ▼
【第一步：官方 CDXML / CDX 互通】     【第二步：XCDX 核心基础设施】       【第三步：Python SDK 与生态】
• 实现 `src/features/cdxml.rs`   • 实现 `src/features/xcdx.rs`    • 实现 `scripts/xcdx_sdk.py`
• CDXML XML 双向解析与序列化      • 封装 `.xcdx` 打包与解包引擎      • 支持无 Rust 依赖读写 XCDX
• 支持 CDX 二进制魔数解析        • 自适应存储与 3D/谱图固化       • 与 RDKit / SDF 互通测试
• 单元测试验证 ChemDraw 兼容性     • 接入 GUI 文件菜单与保存/另存为   • 编写集成验证套件
```

本规范作为后续代码编写的权威参考基准。
