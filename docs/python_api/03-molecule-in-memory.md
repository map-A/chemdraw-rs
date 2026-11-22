# 03. 纯内存分子操作指南

`chemdraw.Molecule` 是 ChemDraw-RS 计算化学的核心载体。它完全独立于 UI 渲染，提供轻量、线程安全、微秒级的原子与化学键底层操作。

---

## 1. 创建与解析分子

### 方式 A：创建空白分子
```python
import chemdraw
mol = chemdraw.Molecule()
```

### 方式 B：从 SMILES 字符串快速解析
```python
# 解析阿司匹林 (Aspirin)
aspirin = chemdraw.Molecule.from_smiles("CC(=O)Oc1ccccc1C(=O)O")
print("成功解析分子，包含原子数:", aspirin.descriptors()["atom_count"])
```

---

## 2. 原子与化学键编辑

```python
mol = chemdraw.Molecule()

# 1. 手动添加原子 (元素符号, [x, y] 绝对坐标)
c1 = mol.add_atom("C", 100.0, 100.0)
c2 = mol.add_atom("C", 142.0, 100.0)
o3 = mol.add_atom("O", 142.0, 142.0)

# 2. 手动连接化学键 (原子1 ID, 原子2 ID, 键型字符串)
# 键型支持: 'single', 'double', 'triple', 'aromatic', 'wedge', 'hash', 'dative'
mol.add_bond(c1, c2, "single")
mol.add_bond(c2, o3, "double")

# 3. 最优空间角实键生长 (Sprout Bond)
# 从 c1 原子自动计算化学最优开阔角长出新单键与碳原子
res = mol.sprout_bond(c1, bond_type="single", length=42.0)
print(f"新生成的原子 ID: {res['new_atom_ids']}")
```

---

## 3. 2D 坐标美化与标准排版 (CleanUp 2D)

遵循 ChemDraw 官方与 ACS 国际排版规范：
```python
# 按照 42.0 px 目标标准键长重排整分子几何坐标
mol.cleanup_2d(bond_length=42.0)
```

---

## 4. 化学属性计算 (Chemical Descriptors)

计算分子式、精确相对分子质量、重原子数等关键理化参数：

```python
desc = mol.descriptors()

print(f"分子式 (Formula)               : {desc['formula']}")
print(f"相对分子质量 (Molecular Weight) : {desc['molecular_weight']:.3f}")
print(f"精确单同位素质量 (Exact Mass)   : {desc['exact_mass']:.4f}")
print(f"总原子数 (含隐式氢)            : {desc['atom_count']}")
print(f"重原子数 (Heavy Atoms)         : {desc['heavy_atom_count']}")
print(f"总化学键数 (Total Bonds)       : {desc['bond_count']}")
```

---

## 5. ECFP4 分子指纹与 Tanimoto 相似度

基于 Morgan 算法计算 2048 位圆形拓扑指纹，并进行高通量相似度检索：

```python
mol_a = chemdraw.Molecule.from_smiles("c1ccccc1") # 苯
mol_b = chemdraw.Molecule.from_smiles("c1ccccc1O") # 苯酚

# 计算 2048 维 Float32 指纹向量
fp_a = mol_a.fingerprint()
fp_b = mol_b.fingerprint()

# 计算 Tanimoto 相似度 (0.0 ~ 1.0)
similarity = mol_a.tanimoto_similarity(mol_b)
print(f"苯与苯酚的 ECFP4 相似度: {similarity:.4f}")
```

---

## 6. 标准格式导出与互操作

### 导出为 CDXML (ChemDraw XML)
```python
cdxml_str = mol.to_cdxml()
with open("molecule.cdxml", "w", encoding="utf-8") as f:
    f.write(cdxml_str)
```

### 与 RDKit 无缝互操作
如果当前 Python 环境安装了 `rdkit`：
```python
# 转换为标准 rdkit.Chem.Mol 对象
rdkit_mol = mol.to_rdkit()
```
