# 类反汇编规范：`AtomPriorityDescription`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AtomPriorityDescription::AtomPriorityDescription(AbasQuery const&, int, bool, ccSymmetry const&, ccSearchOptions const&)` | 148 | Complex |
| `AtomPriorityDescription::AtomPriorityDescription(AbasQuery const&, int, bool, ccSymmetry const&, ccSearchOptions const&)` | 1 | Trivial/Inline |
| `AtomPriorityDescription::operator<(AtomPriorityDescription const&) const` | 11 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AtomPriorityDescription::AtomPriorityDescription(AbasQuery const&, int, bool, ccSymmetry const&, ccSearchOptions const&)`

- **符号原名**：`__ZN23AtomPriorityDescriptionC2ERK9AbasQueryibRK10ccSymmetryRK15ccSearchOptions`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
00000000005f2c0c	stp	x26, x25, [sp, #-0x50]!
00000000005f2c10	stp	x24, x23, [sp, #0x10]
00000000005f2c14	stp	x22, x21, [sp, #0x20]
00000000005f2c18	stp	x20, x19, [sp, #0x30]
00000000005f2c1c	stp	x29, x30, [sp, #0x40]
00000000005f2c20	add	x29, sp, #0x40
00000000005f2c24	mov	x23, x5
00000000005f2c28	mov	x20, x4
00000000005f2c2c	mov	x21, x2
00000000005f2c30	mov	x22, x1
00000000005f2c34	mov	x19, x0
00000000005f2c38	mov	x26, x0
00000000005f2c3c	str	wzr, [x26, #0x8]!
00000000005f2c40	strh	wzr, [x0, #0xc]
00000000005f2c44	strb	w3, [x0, #0xe]
00000000005f2c48	mov	x25, x0
00000000005f2c4c	strb	wzr, [x25, #0xf]!
00000000005f2c50	str	w2, [x0, #0x14]
00000000005f2c54	ldr	x8, [x1]
00000000005f2c58	ldr	x8, [x8, #0x80]
00000000005f2c5c	mov	x0, x1
00000000005f2c60	mov	x1, x2
00000000005f2c64	blr	x8
00000000005f2c68	str	w0, [x19]
00000000005f2c6c	cmp	w0, #0x6
00000000005f2c70	b.eq	0x5f2c84
00000000005f2c74	cmp	w0, #0x1
00000000005f2c78	b.ne	0x5f2c8c
00000000005f2c7c	mov	w8, #0x0
00000000005f2c80	b	0x5f2c88
00000000005f2c84	mov	w8, #0x1
00000000005f2c88	str	w8, [x19]
00000000005f2c8c	ldr	x8, [x22]
00000000005f2c90	ldr	x8, [x8, #0x88]
00000000005f2c94	mov	x0, x22
00000000005f2c98	mov	x1, x21
00000000005f2c9c	blr	x8
00000000005f2ca0	mov	x24, x0
00000000005f2ca4	ldr	x8, [x22, #0x880]
00000000005f2ca8	ldr	w8, [x8, w21, sxtw #2]
00000000005f2cac	str	w8, [x19, #0x4]
00000000005f2cb0	ldr	x8, [x22]
00000000005f2cb4	ldr	x8, [x8, #0x138]
00000000005f2cb8	mov	x0, x22
00000000005f2cbc	blr	x8
00000000005f2cc0	mov	x1, x21
00000000005f2cc4	bl	__ZNK5ccSet5IsMemEi
00000000005f2cc8	strb	w0, [x19, #0x10]
00000000005f2ccc	add	x0, x22, #0x5b8
00000000005f2cd0	mov	x1, x21
00000000005f2cd4	bl	__ZNK5ccSet5IsMemEi
00000000005f2cd8	cbz	w0, 0x5f2ce8
00000000005f2cdc	ldrb	w8, [x23]
00000000005f2ce0	tst	w8, #0x11111111
00000000005f2ce4	b.eq	0x5f2cf4
00000000005f2ce8	mov	w8, #0x1
00000000005f2cec	strb	w8, [x26]
00000000005f2cf0	b	0x5f2cfc
00000000005f2cf4	mov	w8, #0x1
00000000005f2cf8	strb	w8, [x25]
00000000005f2cfc	ldr	w8, [x19]
00000000005f2d00	cmp	w8, #0xdc
00000000005f2d04	b.lt	0x5f2d14
00000000005f2d08	ldrb	w8, [x23]
00000000005f2d0c	tst	w8, #0x11111111
00000000005f2d10	b.eq	0x5f2d18
00000000005f2d14	add	x25, x19, #0x9
00000000005f2d18	mov	w26, #0x1
00000000005f2d1c	strb	w26, [x25]
00000000005f2d20	ldr	x8, [x22]
00000000005f2d24	ldr	x8, [x8, #0xa8]
00000000005f2d28	mov	x0, x22
00000000005f2d2c	mov	x1, x21
00000000005f2d30	blr	x8
00000000005f2d34	cbz	w0, 0x5f2d3c
00000000005f2d38	strb	w26, [x19, #0xd]
00000000005f2d3c	cbz	w24, 0x5f2d50
00000000005f2d40	cmp	w24, #0xffd
00000000005f2d44	b.gt	0x5f2d50
00000000005f2d48	mov	w8, #0x1
00000000005f2d4c	strb	w8, [x19, #0xc]
00000000005f2d50	ldr	x8, [x22]
00000000005f2d54	ldr	x8, [x8, #0xb0]
00000000005f2d58	mov	x0, x22
00000000005f2d5c	mov	x1, x21
00000000005f2d60	blr	x8
00000000005f2d64	cbz	w0, 0x5f2e24
00000000005f2d68	mov	w8, #0x1
00000000005f2d6c	strb	w8, [x19, #0xb]
00000000005f2d70	add	x0, x23, #0x18
00000000005f2d74	bl	__ZNK12ccTetDbLogic9IsIgnoredEv
00000000005f2d78	tbnz	w0, #0x0, 0x5f2d94
00000000005f2d7c	ldr	x0, [x22, #0x448]
00000000005f2d80	bl	__ZNK10ccMolecule9GetStereoEv
00000000005f2d84	add	x0, x0, #0x38
00000000005f2d88	mov	x1, x21
00000000005f2d8c	bl	__ZNK5ccSet5IsMemEi
00000000005f2d90	tbnz	w0, #0x0, 0x5f2dd0
00000000005f2d94	add	x0, x23, #0x1c
00000000005f2d98	bl	__ZNK12ccTetDbLogic9IsIgnoredEv
00000000005f2d9c	tbnz	w0, #0x0, 0x5f2dd8
00000000005f2da0	ldr	x0, [x22, #0x448]
00000000005f2da4	bl	__ZNK10ccMolecule9GetStereoEv
00000000005f2da8	add	x23, x0, #0x1c8
00000000005f2dac	ldr	x8, [x22]
00000000005f2db0	ldr	x8, [x8, #0x60]
00000000005f2db4	mov	x0, x22
00000000005f2db8	mov	x1, x21
00000000005f2dbc	blr	x8
00000000005f2dc0	mov	x1, x0
00000000005f2dc4	mov	x0, x23
00000000005f2dc8	bl	__ZNK5ccSet10IntersectsERKS_
00000000005f2dcc	cbz	w0, 0x5f2dd8
00000000005f2dd0	mov	w8, #0x1
00000000005f2dd4	strb	w8, [x19, #0xa]
00000000005f2dd8	ldr	x8, [x22]
00000000005f2ddc	ldr	x8, [x8, #0x58]
00000000005f2de0	mov	x0, x22
00000000005f2de4	mov	x1, x21
00000000005f2de8	blr	x8
00000000005f2dec	mov	x21, x0
00000000005f2df0	mov	x0, x20
00000000005f2df4	bl	__ZNK10ccSymmetry18AllEquivalentAtomsEv
00000000005f2df8	mov	x1, x0
00000000005f2dfc	mov	x0, x21
00000000005f2e00	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000005f2e04	str	w0, [x19, #0x18]
00000000005f2e08	mov	x0, x19
00000000005f2e0c	ldp	x29, x30, [sp, #0x40]
00000000005f2e10	ldp	x20, x19, [sp, #0x30]
00000000005f2e14	ldp	x22, x21, [sp, #0x20]
00000000005f2e18	ldp	x24, x23, [sp, #0x10]
00000000005f2e1c	ldp	x26, x25, [sp], #0x50
00000000005f2e20	ret
00000000005f2e24	ldr	x8, [x22]
00000000005f2e28	ldr	x8, [x8, #0xb8]
00000000005f2e2c	mov	x0, x22
00000000005f2e30	mov	x1, x21
00000000005f2e34	blr	x8
00000000005f2e38	cbz	w0, 0x5f2d70
00000000005f2e3c	ldr	x8, [x22]
00000000005f2e40	ldr	x8, [x8, #0xb8]
00000000005f2e44	mov	x0, x22
00000000005f2e48	mov	x1, x21
00000000005f2e4c	blr	x8
00000000005f2e50	cmp	w0, #0x1
00000000005f2e54	b.ne	0x5f2d68
00000000005f2e58	b	0x5f2d70
```

### `AtomPriorityDescription::operator<(AtomPriorityDescription const&) const`

- **符号原名**：`__ZNK23AtomPriorityDescriptionltERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000005f2e60	sub	sp, sp, #0x20
00000000005f2e64	stp	x29, x30, [sp, #0x10]
00000000005f2e68	add	x29, sp, #0x10
00000000005f2e6c	mov	x2, x1
00000000005f2e70	mov	x1, x0
00000000005f2e74	strb	wzr, [sp, #0x8]
00000000005f2e78	add	x0, sp, #0x8
00000000005f2e7c	bl	__ZNK34CompareAtomPriorityCharacteristicsclERK23AtomPriorityDescriptionS2_
00000000005f2e80	ldp	x29, x30, [sp, #0x10]
00000000005f2e84	add	sp, sp, #0x20
00000000005f2e88	ret
```

