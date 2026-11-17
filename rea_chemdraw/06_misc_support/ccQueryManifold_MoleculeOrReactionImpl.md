# 类反汇编规范：`ccQueryManifold_MoleculeOrReactionImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccQueryManifold_MoleculeOrReactionImpl::ccQueryManifold_MoleculeOrReactionImpl(ccSearchOptions*, ccQueryManifold::QMPhase, int)` | 6 | Medium |
| `ccQueryManifold_MoleculeOrReactionImpl::~ccQueryManifold_MoleculeOrReactionImpl()` | 1 | Trivial/Inline |
| `ccQueryManifold_MoleculeOrReactionImpl::~ccQueryManifold_MoleculeOrReactionImpl()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccQueryManifold_MoleculeOrReactionImpl::ccQueryManifold_MoleculeOrReactionImpl(ccSearchOptions*, ccQueryManifold::QMPhase, int)`

- **符号原名**：`__ZN38ccQueryManifold_MoleculeOrReactionImplC2EP15ccSearchOptionsN15ccQueryManifold7QMPhaseEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
00000000000ec048	adrp	x8, 2259 ; 0x9bf000
00000000000ec04c	add	x8, x8, #0x478
00000000000ec050	add	x8, x8, #0x10
00000000000ec054	stp	x8, x1, [x0]
00000000000ec058	stp	w2, w3, [x0, #0x10]
00000000000ec05c	ret
```

