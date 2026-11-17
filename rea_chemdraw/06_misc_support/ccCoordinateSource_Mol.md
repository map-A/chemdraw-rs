# 类反汇编规范：`ccCoordinateSource_Mol`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccCoordinateSource_Mol::ccCoordinateSource_Mol(ccMolecule const&)` | 5 | Medium |
| `ccCoordinateSource_Mol::ccCoordinateSource_Mol(ccMolecule const&)` | 5 | Medium |
| `ccCoordinateSource_Mol::ccCoordinateSource_Mol(ccMolecule&)` | 6 | Medium |
| `ccCoordinateSource_Mol::ccCoordinateSource_Mol(ccMolecule&)` | 6 | Medium |
| `ccCoordinateSource_Mol::GetXY(int) const` | 13 | Medium |
| `ccCoordinateSource_Mol::GetXYZ(int) const` | 9 | Medium |
| `ccCoordinateSource_Mol::SetXY(int, ccPoint2D const&)` | 13 | Medium |
| `ccCoordinateSource_Mol::SetXYZ(int, ccPoint3D const&)` | 15 | Medium |
| `ccCoordinateSource_Mol::GetNA() const` | 4 | Trivial/Inline |
| `ccCoordinateSource_Mol::~ccCoordinateSource_Mol()` | 1 | Trivial/Inline |
| `ccCoordinateSource_Mol::~ccCoordinateSource_Mol()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccCoordinateSource_Mol::SetXYZ(int, ccPoint3D const&)`

- **符号原名**：`__ZN22ccCoordinateSource_Mol6SetXYZEiRK9ccPoint3D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000382d28	stp	x20, x19, [sp, #-0x20]!
0000000000382d2c	stp	x29, x30, [sp, #0x10]
0000000000382d30	add	x29, sp, #0x10
0000000000382d34	mov	x19, x2
0000000000382d38	ldr	x0, [x0, #0x8]
0000000000382d3c	ldr	x8, [x0]
0000000000382d40	ldr	x8, [x8, #0x190]
0000000000382d44	blr	x8
0000000000382d48	ldr	q0, [x19]
0000000000382d4c	stur	q0, [x0, #0x18]
0000000000382d50	ldr	d0, [x19, #0x10]
0000000000382d54	str	d0, [x0, #0x28]
0000000000382d58	ldp	x29, x30, [sp, #0x10]
0000000000382d5c	ldp	x20, x19, [sp], #0x20
0000000000382d60	ret
```

### `ccCoordinateSource_Mol::GetXY(int) const`

- **符号原名**：`__ZNK22ccCoordinateSource_Mol5GetXYEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000382c9c	stp	x20, x19, [sp, #-0x20]!
0000000000382ca0	stp	x29, x30, [sp, #0x10]
0000000000382ca4	add	x29, sp, #0x10
0000000000382ca8	mov	x19, x8
0000000000382cac	ldr	x0, [x0, #0x8]
0000000000382cb0	ldr	x8, [x0]
0000000000382cb4	ldr	x8, [x8, #0x198]
0000000000382cb8	blr	x8
0000000000382cbc	ldur	q0, [x0, #0x18]
0000000000382cc0	str	q0, [x19]
0000000000382cc4	ldp	x29, x30, [sp, #0x10]
0000000000382cc8	ldp	x20, x19, [sp], #0x20
0000000000382ccc	ret
```

### `ccCoordinateSource_Mol::SetXY(int, ccPoint2D const&)`

- **符号原名**：`__ZN22ccCoordinateSource_Mol5SetXYEiRK9ccPoint2D`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000382cf4	stp	x20, x19, [sp, #-0x20]!
0000000000382cf8	stp	x29, x30, [sp, #0x10]
0000000000382cfc	add	x29, sp, #0x10
0000000000382d00	mov	x19, x2
0000000000382d04	ldr	x0, [x0, #0x8]
0000000000382d08	ldr	x8, [x0]
0000000000382d0c	ldr	x8, [x8, #0x190]
0000000000382d10	blr	x8
0000000000382d14	ldr	q0, [x19]
0000000000382d18	stur	q0, [x0, #0x18]
0000000000382d1c	ldp	x29, x30, [sp, #0x10]
0000000000382d20	ldp	x20, x19, [sp], #0x20
0000000000382d24	ret
```

### `ccCoordinateSource_Mol::GetXYZ(int) const`

- **符号原名**：`__ZNK22ccCoordinateSource_Mol6GetXYZEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000382cd0	stp	x29, x30, [sp, #-0x10]!
0000000000382cd4	mov	x29, sp
0000000000382cd8	ldr	x0, [x0, #0x8]
0000000000382cdc	ldr	x8, [x0]
0000000000382ce0	ldr	x8, [x8, #0x198]
0000000000382ce4	blr	x8
0000000000382ce8	add	x0, x0, #0x18
0000000000382cec	ldp	x29, x30, [sp], #0x10
0000000000382cf0	ret
```

### `ccCoordinateSource_Mol::ccCoordinateSource_Mol(ccMolecule&)`

- **符号原名**：`__ZN22ccCoordinateSource_MolC2ER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
0000000000382c6c	adrp	x8, 1605 ; 0x9c7000
0000000000382c70	add	x8, x8, #0x370
0000000000382c74	stp	x8, x1, [x0]
0000000000382c78	mov	w8, #0x1
0000000000382c7c	strb	w8, [x0, #0x10]
0000000000382c80	ret
```

### `ccCoordinateSource_Mol::ccCoordinateSource_Mol(ccMolecule&)`

- **符号原名**：`__ZN22ccCoordinateSource_MolC1ER10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
0000000000382c84	adrp	x8, 1605 ; 0x9c7000
0000000000382c88	add	x8, x8, #0x370
0000000000382c8c	stp	x8, x1, [x0]
0000000000382c90	mov	w8, #0x1
0000000000382c94	strb	w8, [x0, #0x10]
0000000000382c98	ret
```

### `ccCoordinateSource_Mol::ccCoordinateSource_Mol(ccMolecule const&)`

- **符号原名**：`__ZN22ccCoordinateSource_MolC2ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000382c44	adrp	x8, 1605 ; 0x9c7000
0000000000382c48	add	x8, x8, #0x370
0000000000382c4c	stp	x8, x1, [x0]
0000000000382c50	strb	wzr, [x0, #0x10]
0000000000382c54	ret
```

### `ccCoordinateSource_Mol::ccCoordinateSource_Mol(ccMolecule const&)`

- **符号原名**：`__ZN22ccCoordinateSource_MolC1ERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000382c58	adrp	x8, 1605 ; 0x9c7000
0000000000382c5c	add	x8, x8, #0x370
0000000000382c60	stp	x8, x1, [x0]
0000000000382c64	strb	wzr, [x0, #0x10]
0000000000382c68	ret
```

