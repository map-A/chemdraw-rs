# 类反汇编规范：`sgBondCleanup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `sgBondCleanup::sgBondCleanup()` | 3 | Trivial/Inline |
| `sgBondCleanup::sgBondCleanup()` | 3 | Trivial/Inline |
| `sgBondCleanup::sgBondCleanup(sgBondCleanup const&)` | 7 | Medium |
| `sgBondCleanup::sgBondCleanup(sgBondCleanup const&)` | 7 | Medium |
| `sgBondCleanup::sgBondCleanup(CDXBond const*, int, int, CDXNode const*)` | 4 | Trivial/Inline |
| `sgBondCleanup::sgBondCleanup(CDXBond const*, int, int, CDXNode const*)` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `sgBondCleanup::sgBondCleanup(sgBondCleanup const&)`

- **符号原名**：`__ZN13sgBondCleanupC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000059d694	ldr	x8, [x1]
000000000059d698	str	x8, [x0]
000000000059d69c	ldr	d0, [x1, #0x8]
000000000059d6a0	str	d0, [x0, #0x8]
000000000059d6a4	ldr	x8, [x1, #0x10]
000000000059d6a8	str	x8, [x0, #0x10]
000000000059d6ac	ret
```

### `sgBondCleanup::sgBondCleanup(sgBondCleanup const&)`

- **符号原名**：`__ZN13sgBondCleanupC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
000000000059d6b0	ldr	x8, [x1]
000000000059d6b4	str	x8, [x0]
000000000059d6b8	ldr	d0, [x1, #0x8]
000000000059d6bc	str	d0, [x0, #0x8]
000000000059d6c0	ldr	x8, [x1, #0x10]
000000000059d6c4	str	x8, [x0, #0x10]
000000000059d6c8	ret
```

