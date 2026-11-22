# 01. 快速上手与环境配置

## 1. 环境准备

ChemDraw-RS 桌面应用自带高度优化的嵌入式 CPython 运行时（基于 Python 3.11），无需在系统中额外配置 Python 解释器。

### 运行时路径
- **macOS (Apple Silicon)**:
  `ChemDraw-tauri/embedded_python/bin/python`
- **默认模块安装位置**:
  `ChemDraw-tauri/embedded_python/lib/python3.11/site-packages/chemdraw/`

---

## 2. 验证安装

运行以下代码检查版本：

```bash
ChemDraw-tauri/embedded_python/bin/python -c "import chemdraw; print('ChemDraw SDK Version:', chemdraw.__version__)"
```

输出：
```text
ChemDraw SDK Version: 0.1.0
```

---

## 3. Jupyter Notebook 交互集成

在 ChemDraw-RS 桌面客户端内部已集成专属的 Jupyter Panel：
1. 点击桌面顶部菜单栏的 **Plugins** -> **Jupyter Panel**。
2. 内置 Jupyter 会话会自动载入 `chemdraw` 模块。
3. 输入任意 Python 代码，即可直接控制右侧主画布。

### 示例 Notebook
项目仓库内提供了完整的交互式教程：
[structure_tools_demo.ipynb](../../../crates/chemdraw-python/examples/structure_tools_demo.ipynb)

---

## 4. 你的第一个化学分子程序

创建一个名为 `hello_chem.py` 的文件：

```python
import chemdraw

# 1. 创建空分子
mol = chemdraw.Molecule()

# 2. 生成并放置一个苯环 (Primitive 2)
res = mol.apply_structure("ring_benzene", at=(300.0, 300.0))
print(f"成功放置苯环！耗时: {res['elapsed_us']:.2f} µs")

# 3. 计算化学属性
desc = mol.descriptors()
print("分子式:", desc["formula"])             # 输出: C6H6
print("精确相对分子质量:", desc["molecular_weight"]) # 输出: 78.11
print("SMILES 规范串:", mol.to_smiles())       # 输出: c1ccccc1
```

执行程序：
```bash
ChemDraw-tauri/embedded_python/bin/python hello_chem.py
```
