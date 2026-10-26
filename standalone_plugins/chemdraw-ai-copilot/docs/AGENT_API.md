# ChemDraw Agent-Computer Interface (ACI) 脚本规范与 API 手册

本文档定义了 AI Agent 在 ChemDraw-RS 画布环境中通过执行 JavaScript 脚本与宿主交互的标准范式。
AI 不需要硬编码复杂的专有 RPC，只需调用通用元工具 `eval_chem_script(script)`，并在脚本中使用宿主注入的 `chem` 全局 SDK 对象。

---

## 1. 画布坐标系与数据模型 (Canvas Coordinate System & AST)

### 1.1 坐标系
- **原点 (0, 0)**：位于画布左上方。
- **X 轴**：水平向右递增。
- **Y 轴**：垂直向下递增。
- **度数约定**：顺时针旋转为正角度 ($+\theta$)，逆时针旋转为负角度 ($-\theta$)。

### 1.2 核心数据结构 (TypeScript 类型定义)
```typescript
interface Atom {
  id: number;                          // 原子全局唯一 ID (正整数)
  element: string;                     // 元素符号 (如 'C', 'N', 'O', 'Cl', 'Fe')
  pos: [number, number];               // 二维坐标 [x, y]，单位为点 (pt)
  charge?: number;                     // 形式电荷 (-2, -1, 0, 1, 2)
  isotope?: number;                    // 同位素质量数 (例如 13 for 13C, 2 for D)
  explicit_hydrogens?: number | null;  // 显式标注的氢原子数
  custom_label?: string;               // 自定义文本别名 (如 'Ph', 'Boc', 'OTs')
  color?: string;                      // 颜色 HEX (如 '#dc2626')
}

interface Bond {
  id: number;                          // 化学键唯一 ID
  source: number;                      // 起始原子 ID
  target: number;                      // 终止原子 ID
  bond_type: 'Single' | 'Double' | 'Triple' | 'Wedge' | 'Dash' | 'Aromatic';
  stereo?: 'Up' | 'Down' | 'Either' | 'None';
  color?: string;                      // 颜色 HEX
}

interface Molecule {
  atoms: Atom[];
  bonds: Bond[];
  texts?: any[];
  shapes?: any[];
  arrows?: any[];
  brackets?: any[];
}
```

---

## 2. 注入全局对象: `chem` SDK API 规范

在 `eval_chem_script` 运行上下文中，AI 可以无限制使用内置标准 ES6+ 语法，并通过全局 `chem` 对象操作画布。

### 2.1 状态与选区感知
- `chem.doc`: 只读文档快照，包含 `id`, `fileName`, `molecule` (含 `atoms`, `bonds`)。
- `chem.selection`: 选区状态，包含:
  - `hasSelection: boolean`: 是否有原子被高亮选中
  - `selectedAtomIds: number[]`: 选中的原子 ID 列表
  - `selectedBondIds: number[]`: 选中的化学键 ID 列表
- `chem.getSelectedAtoms(): Atom[]`:
  - 如果用户在画布上手工框选了原子，返回被选中的原子数组；
  - 如果用户**未框选**任何原子，默认返回当前画布中的**全部原子**（适合“旋转分子”、“美化结构”等全局命令）。
- `chem.getSelectedBonds(): Bond[]`: 返回选区内两端原子均被选中的化学键数组。

### 2.2 原子与化学键修改 (Mutations)
- `chem.updateAtom(id: number, patch: Partial<Atom>): void`
  - 更新指定原子的属性，例如坐标 `pos: [nx, ny]` 或元素 `element: 'O'`。
- `chem.updateAtoms(ids: number[], updater: (atom: Atom) => Partial<Atom>): void`
  - 批量更新一组原子。
- `chem.addAtom(atom: { element: string; pos: [number, number]; charge?: number }): number`
  - 向分子中添加新原子，并返回生成的原子 ID。
- `chem.addBond(bond: { source: number; target: number; bond_type?: string }): number`
  - 在两个已有原子间添加化学键。
- `chem.updateBond(source: number, target: number, patch: Partial<Bond>): void`
  - 更新指定两原子间相连化学键的类型（如把 'Single' 改为 'Double'）。
- `chem.deleteSelection(): void`
  - 一键删除当前选中的所有原子及其连接键。
- `chem.deleteAtom(id: number): void`
  - 删除指定 ID 的原子及相连键。
- `chem.deleteBond(id: number): void`
  - 删除指定化学键。
- `chem.insertMolecule(smiles: string, pos?: [number, number], label?: string): Promise<void>`
  - 解析标准化学 SMILES 表达式并盖章置入画布指定位置（省略 `pos` 时置入于中心或空白区域）。

### 2.3 几何与数学辅助函数库: `chem.math`
避免大模型在脚本中手动推导三角几何公式，直接调用内置高精度的几何工具函数：
- `chem.math.centroid(atoms: Atom[]): [number, number]`
  - 计算给定原子集合的几何质心坐标 $[c_x, c_y]$。
- `chem.math.boundingBox(atoms: Atom[]): { minX: number; minY: number; maxX: number; maxY: number; width: number; height: number; center: [number, number] }`
  - 计算外接矩形包围盒。
- `chem.math.rotatePoint(point: [number, number], center: [number, number], angleDeg: number): [number, number]`
  - 将坐标 `point` 围绕 `center` 顺时针旋转 `angleDeg` 度（负数为逆时针），返回四舍五入后的新坐标。
- `chem.math.scalePoint(point: [number, number], center: [number, number], factor: number): [number, number]`
  - 将坐标 `point` 以 `center` 为缩放原点等比缩放 `factor` 倍。
- `chem.math.translatePoint(point: [number, number], offset: [number, number]): [number, number]`
  - 平移坐标 `[x + dx, y + dy]`。
- `chem.math.distance(p1: [number, number], p2: [number, number]): number`
  - 计算两点间的欧几里得距离。

### 2.4 宿主大功能命令联动: `chem.commands`
- `await chem.commands.cleanUp2D()`: 调用宿主 2D 力导向力场标准化键长键角。
- `chem.commands.undo()`: 撤销上一步。
- `chem.commands.redo()`: 重做。
- `chem.commands.selectAll()`: 全选当前画卷所有元素。
- `chem.commands.clearSelection()`: 清空选区。

### 2.5 交互通知: `chem.notify`
- `chem.notify(message: string, type?: 'success' | 'info' | 'warning' | 'error'): void`
  - 向用户屏幕右上角弹出操作结果 Toast 提示。

---

## 3. 脚本执行与事务规范 (Transaction Rules)

1. **自动事务包裹**：
   宿主在运行脚本前会自动开启批量历史事务，脚本执行完毕后自动提交。
   因此，不论你的脚本更新了多少个原子或化学键，宿主撤销历史都只产生 **1 次快照**，用户随时按 `⌘Z` 即可一次性撤销全部操作。
2. **返回值约定**：
   脚本的最后必须用 `return "简明的操作完成描述信息";` 返回一段简明的中文或英文说明，供聊天面板显示。
3. **异常处理机制**：
   若脚本抛出异常（例如 `throw new Error("选区中未发现任何原子")`），宿主捕获该错误后会回传给 AI，AI 将自动分析报错并自愈重写。

---

## 4. 典型自然语言操作对应的脚本范例 (Few-Shot Examples)

### 范例 1：将当前选中的苯环顺时针旋转 50 度
```javascript
const atoms = chem.getSelectedAtoms();
if (atoms.length === 0) {
  throw new Error("画布上未找到可操作的原子。");
}
const center = chem.math.centroid(atoms);
for (const atom of atoms) {
  const newPos = chem.math.rotatePoint(atom.pos, center, 50);
  chem.updateAtom(atom.id, { pos: newPos });
}
return `已将选中的 ${atoms.length} 个原子绕质心 (${center[0].toFixed(1)}, ${center[1].toFixed(1)}) 顺时针旋转 50°`;
```

### 范例 2：将选区逆时针旋转 45 度
```javascript
const atoms = chem.getSelectedAtoms();
const center = chem.math.centroid(atoms);
for (const atom of atoms) {
  const newPos = chem.math.rotatePoint(atom.pos, center, -45);
  chem.updateAtom(atom.id, { pos: newPos });
}
return `已将选区逆时针旋转 45°`;
```

### 范例 3：选区等比缩放到 1.2 倍
```javascript
const atoms = chem.getSelectedAtoms();
const center = chem.math.centroid(atoms);
for (const atom of atoms) {
  const newPos = chem.math.scalePoint(atom.pos, center, 1.2);
  chem.updateAtom(atom.id, { pos: newPos });
}
return `已将选区按几何质心放大至 1.2 倍`;
```

### 范例 4：把选中的碳原子替换为杂原子（如氮原子 N）
```javascript
const atoms = chem.getSelectedAtoms();
if (atoms.length === 0) throw new Error("请先在画布上选择要替换的原子");
let count = 0;
for (const atom of atoms) {
  if (atom.element === 'C' || atoms.length === 1) {
    chem.updateAtom(atom.id, { element: 'N' });
    count++;
  }
}
return `已将选中的 ${count} 个原子替换为氮原子 [N]`;
```

### 范例 5：置入新分子结构（对甲苯磺酸 TsOH）
```javascript
const smiles = "Cc1ccc(S(=O)(=O)O)cc1";
await chem.insertMolecule(smiles, undefined, "对甲苯磺酸 (TsOH)");
return "已成功在画布上置入对甲苯磺酸 (TsOH) 分子结构";
```

### 范例 6：美化整个画面的 2D 键角与键长
```javascript
await chem.commands.cleanUp2D();
return "已调用力导向力场完成全画卷 2D 结构整理与标准化";
```

### 范例 7：复合指令——在对位引入氯原子并平移
```javascript
// 在 4 号碳原子旁边添加一个氯原子并连接单键
const targetAtom = chem.doc.molecule.atoms.find(a => a.id === 4) || chem.getSelectedAtoms()[0];
if (!targetAtom) throw new Error("未找到指定的连接原子");

const clPos = [targetAtom.pos[0] + 40, targetAtom.pos[1]];
const newClId = chem.addAtom({ element: 'Cl', pos: clPos });
chem.addBond({ source: targetAtom.id, target: newClId, bond_type: 'Single' });

return `已在原子 #${targetAtom.id} 处成功连接氯原子 (ID: #${newClId})`;
```
