# 类反汇编规范：`ccCoordinateSource_MolOrMst`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCoordinateSource_MolOrMst::~ccCoordinateSource_MolOrMst()` | 1 | Trivial/Inline |
| `ccCoordinateSource_MolOrMst::~ccCoordinateSource_MolOrMst()` | 1 | Trivial/Inline |
| `ccCoordinateSource_MolOrMst::GetXY(int) const` | 13 | Medium |
| `ccCoordinateSource_MolOrMst::GetXYZ(int) const` | 4 | Trivial/Inline |
| `ccCoordinateSource_MolOrMst::GetNA() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCoordinateSource_MolOrMst::GetXY(int) const`

- **符号原名**：`__ZNK27ccCoordinateSource_MolOrMst5GetXYEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000060997c	stp	x20, x19, [sp, #-0x20]!
0000000000609980	stp	x29, x30, [sp, #0x10]
0000000000609984	add	x29, sp, #0x10
0000000000609988	mov	x19, x8
000000000060998c	ldr	x0, [x0, #0x8]
0000000000609990	ldr	x8, [x0]
0000000000609994	ldr	x8, [x8, #0x110]
0000000000609998	blr	x8
000000000060999c	ldr	q0, [x0]
00000000006099a0	str	q0, [x19]
00000000006099a4	ldp	x29, x30, [sp, #0x10]
00000000006099a8	ldp	x20, x19, [sp], #0x20
00000000006099ac	ret
```

