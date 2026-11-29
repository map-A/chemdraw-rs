# 06. 全量 API 速查手册

## 顶层函数 (Module-Level Functions)

### `chemdraw.generate_structure(tool_id: str, bond_length: float = 42.0) -> StructureFragment`
Primitive 1 离散生成原语。根据工具或模板 ID 生成不挂载画布的轻量拓扑几何片段。

### `chemdraw.generate_bond(bond_type: str = "single", length: float = 42.0, reverse: bool = False) -> StructureFragment`
Primitive 1 实键/多重键/虚线键/点线键/加粗键/空心楔形键/波浪键/立体键生成原语。生成包含 2 个原子、1 条指定键型的独立片段。支持 `single`, `dotted`, `dashed`, `hashed`, `hashed_wedged`, `bold`, `wedged`, `hollow_wedge`, `wavy`, `double`, `dashed_double`, `double_either`, `triple`, `bold_double`, `double_dashed`, `dative`, `quadruple`, `any`, `single_or_double`, `single_or_aromatic`, `double_or_aromatic` 等。立体键（`wedged`, `hashed_wedged`, `hollow_wedge`）支持 `reverse=True` 反转宽窄朝向。

### `chemdraw.list_structure_tools() -> list[str]`
枚举所有已注册的 52 种规范工具（含 2 种虚线键、2 种点线/虚线键、2 种加粗/楔形立体键、2 种空心楔形/波浪键、12 种多重键、实键、10 种环、8 种链、13 种复杂多环模板）的标识符列表。

### `chemdraw.tanimoto_similarity(vec1: list[float], vec2: list[float]) -> float`
计算两个 2048 维 ECFP4 分子指纹向量间的 Tanimoto 相似度系数（取值范围 0.0 ~ 1.0）。

### `chemdraw.list_template_categories() -> list[dict]`
枚举所有内置的 30 个模板领域分类信息清单（如 Aromatics, BioDraw, Clipware, Anatomy 等）。

### `chemdraw.list_templates(category: str | None = None) -> list[dict]`
列出指定分类（或全量 30 个分类）下的所有 868 种内置模板简要列表。

### `chemdraw.get_template(id_or_alias: str) -> TemplateItem`
根据模板 ID（如 `"aromatics/1"`）或常用别名（如 `"benzene"`, `"ferrocene"`, `"alanine"`, `"glycine"`）获取图元对象。

### `chemdraw.search_templates(query: str) -> list[dict]`
在 868 种内置原生图元中执行全文不区分大小写的名称/分类检索。

### `chemdraw.stamp_template(target: Molecule | Document, template_id: str | TemplateItem, at=(300.0, 300.0), angle=0.0, scale=1.0) -> dict`
通用独立无损盖印原语。将指定模板盖印至内存分子或桌面画布，中心对齐目标坐标，保持原有结构拓扑完好。

### `chemdraw.connect(endpoint: str = "127.0.0.1:4576") -> Client`
连接到运行中的 ChemDraw-RS 桌面应用实例。

---

## `chemdraw.StructureFragment`

- `id: str` (只读) - 片段唯一标识符
- `name: str` (只读) - 片段人类可读名称
- `category: str` (只读) - 分类名称（Rings, Bonds, Templates 等）
- `atom_count: int` (只读) - 片段内包含的原子总数
- `bond_count: int` (只读) - 片段内包含的化学键总数
- `to_json() -> str` - 将该片段序列化为 JSON 字符串
- `from_json(json_str: str) -> StructureFragment` (静态方法) - 从 JSON 字符串重建片段

---

## `chemdraw.Molecule`

- `__init__()` - 初始化空分子
- `from_smiles(smiles: str) -> Molecule` (静态方法) - 从 SMILES 字符串解析分子
- `to_smiles() -> str` - 输出 Canonical SMILES 字符串
- `add_atom(element: str, x: float, y: float) -> int` - 添加原子并返回其 ID
- `add_bond(atom1: int, atom2: int, bond_type: str = "single") -> int` - 连接两原子并返回键 ID
- `add_table(bounds: tuple[float, float, float, float], rows: int = 2, cols: int = 2, stroke_width: float = 1.0) -> int` - 添加数据/物料表格图形元并返回图形 ID
- `flip_bond(bond_id: int) -> bool` - 翻转化学键的立体朝向（交换 source 与 target 端点）
- `sprout_bond(atom_id: int, bond_type: str = "single", length: float = 42.0) -> dict` - 沿化学最优空间角生长新单键
- `cleanup_2d(bond_length: float = 42.0)` - 执行 2D 坐标排版美化
- `descriptors() -> dict` - 计算化学物理属性（formula, molecular_weight, exact_mass 等）
- `fingerprint() -> list[float]` - 计算 2048 位 ECFP4/Morgan 指纹
- `tanimoto_similarity(other: Molecule) -> float` - 计算与另一分子的相似度
- `to_cdxml() -> str` - 输出 CDXML 格式文本
- `to_svg() -> str` - 导出为符合 ACS 1996 规范的高清矢量 SVG 文本
- `to_json() -> str` - 输出原始 JSON 拓扑文本
- `to_rdkit() -> Any` - 转换为 `rdkit.Chem.Mol` 对象
- `place_structure(fragment: StructureFragment, at=None, on_bond=None, on_atom=None, rotation=None, scale=None) -> dict` - Primitive 2 融合放置原语
- `apply_structure(tool_id: str, at=None, on_bond=None, on_atom=None, rotation=None, scale=None, bond_length=None) -> dict` - 一体化结构工具应用
- `stamp_template(template_or_id: str | TemplateItem, at=(300.0, 300.0), angle=0.0, scale=1.0) -> dict` - 独立无损盖印模板图元至当前分子

---

## `chemdraw.TemplateItem`

- `id: str` (只读) - 模板唯一标识符（如 `"aromatics/1"`）
- `name: str` (只读) - 模板标准中文/英文显示名称
- `category: str` (只读) - 模板所属分类名称（如 `"Aromatics"`）
- `category_slug: str` (只读) - 分类规范化英文标识（如 `"aromatics"`）
- `item_index: int` (只读) - 分类内序号 (1-based)
- `aliases: list[str]` (只读) - 支持的常用化学/英文检索别名列表
- `atom_count: int` (只读) - 包含的化学原子数
- `bond_count: int` (只读) - 包含的化学键数
- `shape_count: int` (只读) - 包含的矢量 CAD 形状数（BioDraw、玻璃仪器等）
- `is_chemical: bool` (只读) - 是否为含原子/化学键的化学分子图元
- `to_svg(scale: float = 1.0) -> str` - 原生 Skia 动态矢量高保真 SVG 渲染
- `to_molecule() -> Molecule` - 转换为独立的 `chemdraw.Molecule` 对象
- `to_structure_primitive(bond_length: float = 42.0) -> StructureFragment | None` - 转换为可供键融合的结构片段
- `to_json() -> str` - 导出紧凑 JSON 拓扑文本
- `from_json(json_str: str) -> TemplateItem` (静态方法) - 从 JSON 字符串重建模板图元

---

## `chemdraw.Document`

- `name: str` (只读) - 文档名称 / 会话 ID
- `molecule() -> Molecule` - 获取当前画布分子对象的副本
- `add_molecule(mol: Molecule)` - 将内存分子同步盖印至桌面画布
- `add_smiles(smiles: str)` - 粘贴 SMILES 结构至桌面画布
- `clear()` - 清空当前文档画布
- `add_ring(kind: str, center=(300.0, 300.0), bond_length=42.0)` - 在指定坐标放置规范环
- `add_table(bounds: tuple[float, float, float, float], rows: int = 2, cols: int = 2, stroke_width: float = 1.0) -> int` - 在桌面画布上创建数据/物料表格并记录撤销重做
- `place_structure(fragment: StructureFragment, at=None, on_bond=None, on_atom=None, rotation=None, scale=None) -> dict` - 将片段放置至桌面画布并实时触发渲染更新
- `apply_structure(tool_id: str, at=None, on_bond=None, on_atom=None, rotation=None, scale=None, bond_length=None) -> dict` - 在桌面画布应用结构工具
- `stamp_template(template_or_id: str | TemplateItem, at=(300.0, 300.0), angle=0.0, scale=1.0) -> dict` - 在桌面画布独立盖印模板图元并同步撤销历史与前端渲染
- `undo() -> bool` - 撤销一步
- `redo() -> bool` - 重做一步
- `transaction(name: str)` - 上下文管理器，用于开启原子操作事务块

---

## `chemdraw.Client`

- `active_document: Document` (只读属性) - 获取当前活跃的桌面文档会话
