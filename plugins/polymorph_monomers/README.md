# 多肽与多态单体库插件 (Peptide & Polymorph Monomers Plugin)

> Version 1.1.0 — 点击即可将氨基酸结构真实置入画布（通过 Rust SMILES 引擎）

---

## 📦 插件包内容结构

```
polymorph_monomers_plugin.zip
├── plugin.json        ← 插件清单（元数据 + 单体 SMILES 数据库 + commands 声明）
├── README.md          ← 本文档
└── icon.png           ← [可选] 工具栏图标 32×32 PNG
```

---

## 🔌 插件功能实现原理

### 数据流（从点击到画布渲染）

```
用户在工具栏点击 [Ala] 按钮
    ↓
plugin.json 中读取 smiles: "CC(C(=O)O)N"
    ↓
宿主调用 store.stampSmiles(smiles, undefined, monomerName)
    ↓
Tauri IPC: invoke('smiles_to_molecule', { smiles, startPos })
    ↓
Rust chemdraw-rs crate: 解析 SMILES → Molecule 结构体
    (包含原子坐标、键型、立体化学手性 @@/@ )
    ↓
前端将新分子 atoms/bonds 合并进当前画布
    ↓
WebGPU 渲染引擎 (chem-render) 立即呈现结构
    ↓
底部通知栏: "已将 L-丙氨酸 (Alanine) 置入画布"
```

### 宿主侧 API（`commands.handler: "builtin:stampSmiles"`）

```typescript
// 宿主暴露的核心 API (moleculeStore.stampSmiles)
store.stampSmiles(
  smiles: string,    // 来自 plugin.json monomers[n].smiles
  center?: [x, y],  // 世界坐标，默认当前画布视口中心
  label?: string     // 通知消息标签，来自 monomers[n].name
)
```

---

## 🧬 包含单体（29 种）

### L-天然氨基酸（20 种）
Ala, Cys, Asp, Glu, Phe, Gly, His, Ile, Lys, Leu, Met, Asn, Pro, Gln, Arg, Ser, Thr, Val, Trp, Tyr

### D-对映多态构型（4 种）
D-Ala `C[C@@H](C(=O)O)N` · D-Phe · D-Ser · D-Leu  
（使用 SMILES `@@` 手性标注，Rust 引擎保留立体化学）

### 非天然修饰氨基酸（5 种）
Aib (2-氨基异丁酸) · Nle (正亮氨酸) · β-Ala · GABA · Orn (鸟氨酸)

---

## 🚀 如何导入与使用

1. 在 ChemDraw-RS 中按 `⇧⌘X` 打开**插件管理中心**
2. 将 `polymorph_monomers_plugin.zip` 拖入虚线区域安装
3. 通过 **视图 → 工具栏 → 多肽/多态单体库** 显示工具栏
4. 点击任意氨基酸按钮 → 结构立即出现在画布视口中心
5. 可继续点击多个单体，结构会叠加合并（用于构建多肽链初稿）

---

## 🔭 未来插件能力扩展路线

| 功能 | 实现方式 | 状态 |
|------|---------|------|
| SMILES → 画布（当前版本） | `builtin:stampSmiles` + Rust IPC | ✅ 已实现 |
| 多肽序列批量生成（Ala-Gly-Pro） | `commands` 声明自定义脚本 | 规划中 |
| 分子对接能量计算 | 插件携带 `.wasm`（由 Rust 编译）| 规划中 |
| 网络下载单体数据库更新 | `update_url` 字段 + 插件管理器自动更新 | 规划中 |

---

## 💡 为什么不用 .so/.dll？

本插件采用**数据驱动 + 宿主 API 调用**模式，而不是在 zip 中打包原生动态库，原因如下：

- `.so`/`.dll` 需要与宿主使用完全相同的 Rust ABI 版本，极难维护
- macOS Gatekeeper 会拦截未签名的 `.dylib`
- SMILES 解析已由 `chemdraw-rs` Rust 核心提供，无需插件自带

对于需要**自定义算法**的高级插件，推荐使用 `.wasm`（WebAssembly）——Rust 可直接编译，沙盒安全，跨平台。

---

## 作者 & 协议

ChemDraw-RS Community · MIT License
