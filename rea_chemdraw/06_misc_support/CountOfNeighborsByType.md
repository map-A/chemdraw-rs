# 类反汇编规范：`CountOfNeighborsByType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CountOfNeighborsByType::CountOfNeighborsByType(ccMolecule const&, std::__1::map<long, ccSet, std::__1::less<long>, std::__1::allocator<std::__1::pair<long const, ccSet>>> const&)` | 117 | Complex |
| `CountOfNeighborsByType::CountOfNeighborsByType(ccMolecule const&, std::__1::map<long, ccSet, std::__1::less<long>, std::__1::allocator<std::__1::pair<long const, ccSet>>> const&)` | 1 | Trivial/Inline |
| `CountOfNeighborsByType::GetCount(int, long) const` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CountOfNeighborsByType::CountOfNeighborsByType(ccMolecule const&, std::__1::map<long, ccSet, std::__1::less<long>, std::__1::allocator<std::__1::pair<long const, ccSet>>> const&)`

- **符号原名**：`__ZN22CountOfNeighborsByTypeC2ERK10ccMoleculeRKNSt3__13mapIl5ccSetNS3_4lessIlEENS3_9allocatorINS3_4pairIKlS5_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
0000000000039c2c	sub	sp, sp, #0x70
0000000000039c30	stp	x28, x27, [sp, #0x10]
0000000000039c34	stp	x26, x25, [sp, #0x20]
0000000000039c38	stp	x24, x23, [sp, #0x30]
0000000000039c3c	stp	x22, x21, [sp, #0x40]
0000000000039c40	stp	x20, x19, [sp, #0x50]
0000000000039c44	stp	x29, x30, [sp, #0x60]
0000000000039c48	add	x29, sp, #0x60
0000000000039c4c	mov	x19, x0
0000000000039c50	stp	xzr, xzr, [x0, #0x8]
0000000000039c54	str	xzr, [x0]
0000000000039c58	ldr	x8, [x2, #0x10]
0000000000039c5c	cbz	x8, 0x39db0
0000000000039c60	mov	x21, x2
0000000000039c64	mov	x20, x1
0000000000039c68	mov	x24, x2
0000000000039c6c	ldr	x9, [x24, #0x8]!
0000000000039c70	cbz	x9, 0x39c84
0000000000039c74	mov	x8, x9
0000000000039c78	ldr	x9, [x9, #0x8]
0000000000039c7c	cbnz	x9, 0x39c74
0000000000039c80	b	0x39c9c
0000000000039c84	mov	x9, x24
0000000000039c88	ldr	x8, [x9, #0x10]
0000000000039c8c	ldr	x10, [x8]
0000000000039c90	cmp	x10, x9
0000000000039c94	mov	x9, x8
0000000000039c98	b.eq	0x39c88
0000000000039c9c	ldr	x8, [x8, #0x20]
0000000000039ca0	add	x1, x8, #0x1
0000000000039ca4	mov	x0, x19
0000000000039ca8	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE6resizeEm
0000000000039cac	ldr	x8, [x20]
0000000000039cb0	ldr	x8, [x8, #0x130]
0000000000039cb4	mov	x0, x20
0000000000039cb8	blr	x8
0000000000039cbc	mov	x22, x0
0000000000039cc0	mov	x0, x20
0000000000039cc4	mov	w1, #0x20
0000000000039cc8	mov	w2, #0x10
0000000000039ccc	mov	w3, #0x0
0000000000039cd0	mov	x4, #0x0
0000000000039cd4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000039cd8	ldr	x26, [x21]
0000000000039cdc	cmp	x26, x24
0000000000039ce0	b.eq	0x39db0
0000000000039ce4	mov	x20, x0
0000000000039ce8	sxtw	x21, w22
0000000000039cec	mov	w25, #0x18
0000000000039cf0	mov	w27, #0x38
0000000000039cf4	ldr	x8, [x26, #0x20]
0000000000039cf8	ldr	x9, [x19]
0000000000039cfc	madd	x22, x8, x25, x9
0000000000039d00	mov	x0, x22
0000000000039d04	mov	x1, x21
0000000000039d08	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
0000000000039d0c	add	x23, x26, #0x28
0000000000039d10	mov	x0, x23
0000000000039d14	mov	w1, #-0x1
0000000000039d18	bl	__ZNK5ccSet7NextMemEi
0000000000039d1c	mov	x8, x0
0000000000039d20	cmn	w8, #0x1
0000000000039d24	b.eq	0x39d78
0000000000039d28	ldr	x10, [x20, #0x38]
0000000000039d2c	smull	x9, w8, w27
0000000000039d30	ldr	w9, [x10, x9]
0000000000039d34	cmp	w9, #0x1
0000000000039d38	b.lt	0x39d64
0000000000039d3c	sxtw	x11, w8
0000000000039d40	smaddl	x10, w11, w27, x10
0000000000039d44	ldr	x10, [x10, #0x28]
0000000000039d48	ldr	x11, [x22]
0000000000039d4c	ldrsw	x12, [x10], #0x4
0000000000039d50	ldr	w13, [x11, x12, lsl #2]
0000000000039d54	add	w13, w13, #0x1
0000000000039d58	str	w13, [x11, x12, lsl #2]
0000000000039d5c	subs	x9, x9, #0x1
0000000000039d60	b.ne	0x39d4c
0000000000039d64	mov	x0, x23
0000000000039d68	mov	x1, x8
0000000000039d6c	bl	__ZNK5ccSet7NextMemEi
0000000000039d70	mov	x8, x0
0000000000039d74	b	0x39d20
0000000000039d78	ldr	x9, [x26, #0x8]
0000000000039d7c	cbz	x9, 0x39d90
0000000000039d80	mov	x8, x9
0000000000039d84	ldr	x9, [x9]
0000000000039d88	cbnz	x9, 0x39d80
0000000000039d8c	b	0x39da4
0000000000039d90	ldr	x8, [x26, #0x10]
0000000000039d94	ldr	x9, [x8]
0000000000039d98	cmp	x9, x26
0000000000039d9c	mov	x26, x8
0000000000039da0	b.ne	0x39d90
0000000000039da4	mov	x26, x8
0000000000039da8	cmp	x8, x24
0000000000039dac	b.ne	0x39cf4
0000000000039db0	mov	x0, x19
0000000000039db4	ldp	x29, x30, [sp, #0x60]
0000000000039db8	ldp	x20, x19, [sp, #0x50]
0000000000039dbc	ldp	x22, x21, [sp, #0x40]
0000000000039dc0	ldp	x24, x23, [sp, #0x30]
0000000000039dc4	ldp	x26, x25, [sp, #0x20]
0000000000039dc8	ldp	x28, x27, [sp, #0x10]
0000000000039dcc	add	sp, sp, #0x70
0000000000039dd0	ret
0000000000039dd4	b	0x39de8
0000000000039dd8	b	0x39de8
0000000000039ddc	b	0x39de8
0000000000039de0	b	0x39de8
0000000000039de4	b	0x39de8
0000000000039de8	mov	x20, x0
0000000000039dec	str	x19, [sp, #0x8]
0000000000039df0	add	x0, sp, #0x8
0000000000039df4	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000039df8	mov	x0, x20
0000000000039dfc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CountOfNeighborsByType::GetCount(int, long) const`

- **符号原名**：`__ZNK22CountOfNeighborsByType8GetCountEil`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000039e98	tbnz	x2, #0x3f, 0x39eec
0000000000039e9c	mov	x8, x0
0000000000039ea0	mov	w0, #0x0
0000000000039ea4	tbnz	w1, #0x1f, 0x39ee8
0000000000039ea8	ldp	x8, x9, [x8]
0000000000039eac	sub	x9, x9, x8
0000000000039eb0	asr	x9, x9, #3
0000000000039eb4	mov	x10, #-0x5555555555555556
0000000000039eb8	movk	x10, #0xaaab
0000000000039ebc	mul	x9, x9, x10
0000000000039ec0	cmp	x9, x2
0000000000039ec4	b.ls	0x39ee8
0000000000039ec8	mov	w9, #0x18
0000000000039ecc	madd	x9, x2, x9, x8
0000000000039ed0	mov	w8, w1
0000000000039ed4	ldp	x9, x10, [x9]
0000000000039ed8	sub	x10, x10, x9
0000000000039edc	cmp	x8, x10, asr #2
0000000000039ee0	b.hs	0x39eec
0000000000039ee4	ldr	w0, [x9, x8, lsl #2]
0000000000039ee8	ret
0000000000039eec	mov	w0, #0x0
0000000000039ef0	ret
```

