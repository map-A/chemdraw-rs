# 类反汇编规范：`ccPathThroughStructure`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：2

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccPathThroughStructure::~ccPathThroughStructure()` | 24 | Medium |
| `ccPathThroughStructure::FindPathIndexOfBond(int) const` | 42 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccPathThroughStructure::FindPathIndexOfBond(int) const`

- **符号原名**：`__ZNK22ccPathThroughStructure19FindPathIndexOfBondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
0000000000067de4	ldp	x10, x8, [x0, #0x10]
0000000000067de8	sub	x8, x8, x10
0000000000067dec	lsr	x8, x8, #2
0000000000067df0	mov	w9, #0xaaab
0000000000067df4	movk	w9, #0xaaaa, lsl #16
0000000000067df8	mul	w8, w8, w9
0000000000067dfc	cmp	w8, #0x1
0000000000067e00	csinc	w8, w8, wzr, gt
0000000000067e04	sub	w9, w8, #0x1
0000000000067e08	add	x10, x10, #0x10
0000000000067e0c	mov	w8, #-0x1
0000000000067e10	mov	x11, x9
0000000000067e14	cbz	x11, 0x67e30
0000000000067e18	ldr	w12, [x10], #0xc
0000000000067e1c	add	w8, w8, #0x1
0000000000067e20	sub	x11, x11, #0x1
0000000000067e24	cmp	w12, w1
0000000000067e28	b.ne	0x67e14
0000000000067e2c	b	0x67e84
0000000000067e30	ldp	x8, x10, [x0, #0x28]
0000000000067e34	subs	x10, x10, x8
0000000000067e38	b.eq	0x67e78
0000000000067e3c	mov	x11, #-0x5555555555555556
0000000000067e40	movk	x11, #0xaaab
0000000000067e44	movk	x11, #0x2aaa, lsl #48
0000000000067e48	smulh	x10, x10, x11
0000000000067e4c	asr	x11, x10, #1
0000000000067e50	add	x10, x11, x10, lsr #63
0000000000067e54	cmp	x10, #0x1
0000000000067e58	csinc	x10, x10, xzr, hi
0000000000067e5c	ldr	w11, [x8]
0000000000067e60	cmp	w11, w1
0000000000067e64	b.eq	0x67e80
0000000000067e68	add	w9, w9, #0x1
0000000000067e6c	add	x8, x8, #0xc
0000000000067e70	subs	x10, x10, #0x1
0000000000067e74	b.ne	0x67e5c
0000000000067e78	mov	w8, #-0x1
0000000000067e7c	b	0x67e84
0000000000067e80	mov	x8, x9
0000000000067e84	mov	x0, x8
0000000000067e88	ret
```

### `ccPathThroughStructure::~ccPathThroughStructure()`

- **符号原名**：`__ZN22ccPathThroughStructureD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000064314	stp	x20, x19, [sp, #-0x20]!
0000000000064318	stp	x29, x30, [sp, #0x10]
000000000006431c	add	x29, sp, #0x10
0000000000064320	mov	x19, x0
0000000000064324	ldr	x0, [x0, #0x58]
0000000000064328	cbz	x0, 0x64334
000000000006432c	str	x0, [x19, #0x60]
0000000000064330	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000064334	ldr	x0, [x19, #0x40]
0000000000064338	cbz	x0, 0x64344
000000000006433c	str	x0, [x19, #0x48]
0000000000064340	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000064344	ldr	x0, [x19, #0x28]
0000000000064348	cbz	x0, 0x64354
000000000006434c	str	x0, [x19, #0x30]
0000000000064350	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000064354	ldr	x0, [x19, #0x10]
0000000000064358	cbz	x0, 0x64364
000000000006435c	str	x0, [x19, #0x18]
0000000000064360	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000064364	mov	x0, x19
0000000000064368	ldp	x29, x30, [sp, #0x10]
000000000006436c	ldp	x20, x19, [sp], #0x20
0000000000064370	ret
```

