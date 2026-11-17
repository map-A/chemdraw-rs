# 类反汇编规范：`ccReactionUnit`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccReactionUnit::Append(ccMolecule*)` | 54 | Complex |
| `ccReactionUnit::Insert(ccMolecule*, ccMolecule*)` | 20 | Medium |
| `ccReactionUnit::ccReactionUnit(ccReactionUnit const&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&)` | 1 | Trivial/Inline |
| `ccReactionUnit::ccReactionUnit(ccReactionUnit const&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&)` | 181 | Complex |
| `ccReactionUnit::MergeAllComponents()` | 39 | Complex |
| `ccReactionUnit::GetAtoms() const` | 50 | Complex |
| `ccReactionUnit::MakeFirstInUnit(ccMolecule*)` | 24 | Medium |
| `ccReactionUnit::Remove(ccMolecule*)` | 37 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccReactionUnit::ccReactionUnit(ccReactionUnit const&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&)`

- **符号原名**：`__ZN14ccReactionUnitC2ERKS_RNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEES9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：181 行

```asm
00000000002c4bd8	sub	sp, sp, #0x70
00000000002c4bdc	stp	x28, x27, [sp, #0x10]
00000000002c4be0	stp	x26, x25, [sp, #0x20]
00000000002c4be4	stp	x24, x23, [sp, #0x30]
00000000002c4be8	stp	x22, x21, [sp, #0x40]
00000000002c4bec	stp	x20, x19, [sp, #0x50]
00000000002c4bf0	stp	x29, x30, [sp, #0x60]
00000000002c4bf4	add	x29, sp, #0x60
00000000002c4bf8	mov	x19, x0
00000000002c4bfc	stp	xzr, xzr, [x0, #0x8]
00000000002c4c00	str	xzr, [x0]
00000000002c4c04	ldp	x27, x8, [x1]
00000000002c4c08	cmp	x27, x8
00000000002c4c0c	b.eq	0x2c4e34
00000000002c4c10	mov	x20, x3
00000000002c4c14	mov	x21, x2
00000000002c4c18	mov	x22, x1
00000000002c4c1c	add	x9, x2, #0x10
00000000002c4c20	add	x8, x19, #0x10
00000000002c4c24	stp	x8, x9, [sp]
00000000002c4c28	add	x25, x3, #0x10
00000000002c4c2c	mov	x28, #0x7ffffffffffffff8
00000000002c4c30	mov	x23, #0x1fffffffffffffff
00000000002c4c34	ldp	x8, x9, [x21, #0x8]
00000000002c4c38	cmp	x8, x9
00000000002c4c3c	b.eq	0x2c4c50
00000000002c4c40	ldr	x9, [x27]
00000000002c4c44	str	x9, [x8], #0x8
00000000002c4c48	str	x8, [x21, #0x8]
00000000002c4c4c	b	0x2c4cd8
00000000002c4c50	ldr	x9, [x21]
00000000002c4c54	sub	x8, x8, x9
00000000002c4c58	asr	x26, x8, #3
00000000002c4c5c	add	x9, x26, #0x1
00000000002c4c60	lsr	x10, x9, #61
00000000002c4c64	cbnz	x10, 0x2c4e58
00000000002c4c68	asr	x10, x8, #2
00000000002c4c6c	cmp	x10, x9
00000000002c4c70	csel	x9, x10, x9, hi
00000000002c4c74	cmp	x8, x28
00000000002c4c78	csel	x1, x9, x23, lo
00000000002c4c7c	cbz	x1, 0x2c4c8c
00000000002c4c80	ldr	x0, [sp, #0x8]
00000000002c4c84	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002c4c88	b	0x2c4c90
00000000002c4c8c	mov	x0, #0x0
00000000002c4c90	add	x9, x0, x26, lsl #3
00000000002c4c94	ldr	x8, [x27]
00000000002c4c98	mov	x10, x9
00000000002c4c9c	str	x8, [x10], #0x8
00000000002c4ca0	ldp	x11, x8, [x21]
00000000002c4ca4	cmp	x8, x11
00000000002c4ca8	b.eq	0x2c4cc0
00000000002c4cac	ldr	x12, [x8, #-0x8]!
00000000002c4cb0	str	x12, [x9, #-0x8]!
00000000002c4cb4	cmp	x8, x11
00000000002c4cb8	b.ne	0x2c4cac
00000000002c4cbc	ldr	x8, [x21]
00000000002c4cc0	add	x11, x0, x1, lsl #3
00000000002c4cc4	stp	x9, x10, [x21]
00000000002c4cc8	str	x11, [x21, #0x10]
00000000002c4ccc	cbz	x8, 0x2c4cd8
00000000002c4cd0	mov	x0, x8
00000000002c4cd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002c4cd8	mov	w0, #0x118
00000000002c4cdc	bl	0x889298 ; symbol stub for: __Znwm
00000000002c4ce0	mov	x26, x0
00000000002c4ce4	ldr	x1, [x27]
00000000002c4ce8	bl	__ZN10ccMoleculeC1ERKS_
00000000002c4cec	ldp	x8, x9, [x19, #0x8]
00000000002c4cf0	cmp	x8, x9
00000000002c4cf4	b.eq	0x2c4d04
00000000002c4cf8	str	x26, [x8], #0x8
00000000002c4cfc	str	x8, [x19, #0x8]
00000000002c4d00	b	0x2c4d88
00000000002c4d04	ldr	x9, [x19]
00000000002c4d08	sub	x8, x8, x9
00000000002c4d0c	asr	x24, x8, #3
00000000002c4d10	add	x9, x24, #0x1
00000000002c4d14	lsr	x10, x9, #61
00000000002c4d18	cbnz	x10, 0x2c4e64
00000000002c4d1c	asr	x10, x8, #2
00000000002c4d20	cmp	x10, x9
00000000002c4d24	csel	x9, x10, x9, hi
00000000002c4d28	cmp	x8, x28
00000000002c4d2c	csel	x1, x9, x23, lo
00000000002c4d30	cbz	x1, 0x2c4d40
00000000002c4d34	ldr	x0, [sp]
00000000002c4d38	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002c4d3c	b	0x2c4d44
00000000002c4d40	mov	x0, #0x0
00000000002c4d44	add	x9, x0, x24, lsl #3
00000000002c4d48	mov	x10, x9
00000000002c4d4c	str	x26, [x10], #0x8
00000000002c4d50	ldp	x11, x8, [x19]
00000000002c4d54	cmp	x8, x11
00000000002c4d58	b.eq	0x2c4d70
00000000002c4d5c	ldr	x12, [x8, #-0x8]!
00000000002c4d60	str	x12, [x9, #-0x8]!
00000000002c4d64	cmp	x8, x11
00000000002c4d68	b.ne	0x2c4d5c
00000000002c4d6c	ldr	x8, [x19]
00000000002c4d70	add	x11, x0, x1, lsl #3
00000000002c4d74	stp	x9, x10, [x19]
00000000002c4d78	str	x11, [x19, #0x10]
00000000002c4d7c	cbz	x8, 0x2c4d88
00000000002c4d80	mov	x0, x8
00000000002c4d84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002c4d88	ldp	x8, x9, [x20, #0x8]
00000000002c4d8c	cmp	x8, x9
00000000002c4d90	b.eq	0x2c4da0
00000000002c4d94	str	x26, [x8], #0x8
00000000002c4d98	str	x8, [x20, #0x8]
00000000002c4d9c	b	0x2c4e24
00000000002c4da0	ldr	x9, [x20]
00000000002c4da4	sub	x8, x8, x9
00000000002c4da8	asr	x24, x8, #3
00000000002c4dac	add	x9, x24, #0x1
00000000002c4db0	lsr	x10, x9, #61
00000000002c4db4	cbnz	x10, 0x2c4e68
00000000002c4db8	asr	x10, x8, #2
00000000002c4dbc	cmp	x10, x9
00000000002c4dc0	csel	x9, x10, x9, hi
00000000002c4dc4	cmp	x8, x28
00000000002c4dc8	csel	x1, x9, x23, lo
00000000002c4dcc	cbz	x1, 0x2c4ddc
00000000002c4dd0	mov	x0, x25
00000000002c4dd4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002c4dd8	b	0x2c4de0
00000000002c4ddc	mov	x0, #0x0
00000000002c4de0	add	x9, x0, x24, lsl #3
00000000002c4de4	mov	x10, x9
00000000002c4de8	str	x26, [x10], #0x8
00000000002c4dec	ldp	x11, x8, [x20]
00000000002c4df0	cmp	x8, x11
00000000002c4df4	b.eq	0x2c4e0c
00000000002c4df8	ldr	x12, [x8, #-0x8]!
00000000002c4dfc	str	x12, [x9, #-0x8]!
00000000002c4e00	cmp	x8, x11
00000000002c4e04	b.ne	0x2c4df8
00000000002c4e08	ldr	x8, [x20]
00000000002c4e0c	add	x11, x0, x1, lsl #3
00000000002c4e10	stp	x9, x10, [x20]
00000000002c4e14	str	x11, [x20, #0x10]
00000000002c4e18	cbz	x8, 0x2c4e24
00000000002c4e1c	mov	x0, x8
00000000002c4e20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002c4e24	add	x27, x27, #0x8
00000000002c4e28	ldr	x8, [x22, #0x8]
00000000002c4e2c	cmp	x27, x8
00000000002c4e30	b.ne	0x2c4c34
00000000002c4e34	mov	x0, x19
00000000002c4e38	ldp	x29, x30, [sp, #0x60]
00000000002c4e3c	ldp	x20, x19, [sp, #0x50]
00000000002c4e40	ldp	x22, x21, [sp, #0x40]
00000000002c4e44	ldp	x24, x23, [sp, #0x30]
00000000002c4e48	ldp	x26, x25, [sp, #0x20]
00000000002c4e4c	ldp	x28, x27, [sp, #0x10]
00000000002c4e50	add	sp, sp, #0x70
00000000002c4e54	ret
00000000002c4e58	mov	x0, x21
00000000002c4e5c	bl	__ZNKSt3__16vectorIP10ccMoleculeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000002c4e60	b	0x2c4e70
00000000002c4e64	mov	x20, x19
00000000002c4e68	mov	x0, x20
00000000002c4e6c	bl	__ZNKSt3__16vectorIP10ccMoleculeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000002c4e70	brk	#0x1
00000000002c4e74	b	0x2c4e90
00000000002c4e78	b	0x2c4e90
00000000002c4e7c	b	0x2c4e90
00000000002c4e80	mov	x20, x0
00000000002c4e84	mov	x0, x26
00000000002c4e88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002c4e8c	b	0x2c4e94
00000000002c4e90	mov	x20, x0
00000000002c4e94	ldr	x0, [x19]
00000000002c4e98	cbz	x0, 0x2c4ea4
00000000002c4e9c	str	x0, [x19, #0x8]
00000000002c4ea0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002c4ea4	mov	x0, x20
00000000002c4ea8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccReactionUnit::Append(ccMolecule*)`

- **符号原名**：`__ZN14ccReactionUnit6AppendEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000006de1c	stp	x22, x21, [sp, #-0x30]!
000000000006de20	stp	x20, x19, [sp, #0x10]
000000000006de24	stp	x29, x30, [sp, #0x20]
000000000006de28	add	x29, sp, #0x20
000000000006de2c	mov	x20, x1
000000000006de30	mov	x19, x0
000000000006de34	ldr	x9, [x0, #0x10]!
000000000006de38	ldur	x8, [x0, #-0x8]
000000000006de3c	cmp	x8, x9
000000000006de40	b.eq	0x6de5c
000000000006de44	str	x20, [x8], #0x8
000000000006de48	str	x8, [x19, #0x8]
000000000006de4c	ldp	x29, x30, [sp, #0x20]
000000000006de50	ldp	x20, x19, [sp, #0x10]
000000000006de54	ldp	x22, x21, [sp], #0x30
000000000006de58	ret
000000000006de5c	ldr	x9, [x19]
000000000006de60	sub	x8, x8, x9
000000000006de64	asr	x21, x8, #3
000000000006de68	add	x9, x21, #0x1
000000000006de6c	lsr	x10, x9, #61
000000000006de70	cbnz	x10, 0x6deec
000000000006de74	asr	x10, x8, #2
000000000006de78	cmp	x10, x9
000000000006de7c	csel	x9, x10, x9, hi
000000000006de80	mov	x10, #0x7ffffffffffffff8
000000000006de84	mov	x11, #0x1fffffffffffffff
000000000006de88	cmp	x8, x10
000000000006de8c	csel	x1, x9, x11, lo
000000000006de90	cbz	x1, 0x6de9c
000000000006de94	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000006de98	b	0x6dea0
000000000006de9c	mov	x0, #0x0
000000000006dea0	add	x9, x0, x21, lsl #3
000000000006dea4	add	x8, x0, x1, lsl #3
000000000006dea8	mov	x10, x9
000000000006deac	str	x20, [x10], #0x8
000000000006deb0	ldp	x11, x0, [x19]
000000000006deb4	cmp	x0, x11
000000000006deb8	b.eq	0x6ded0
000000000006debc	ldr	x12, [x0, #-0x8]!
000000000006dec0	str	x12, [x9, #-0x8]!
000000000006dec4	cmp	x0, x11
000000000006dec8	b.ne	0x6debc
000000000006decc	ldr	x0, [x19]
000000000006ded0	stp	x9, x10, [x19]
000000000006ded4	str	x8, [x19, #0x10]
000000000006ded8	cbz	x0, 0x6de4c
000000000006dedc	ldp	x29, x30, [sp, #0x20]
000000000006dee0	ldp	x20, x19, [sp, #0x10]
000000000006dee4	ldp	x22, x21, [sp], #0x30
000000000006dee8	b	0x889280 ; symbol stub for: __ZdlPv
000000000006deec	mov	x0, x19
000000000006def0	bl	__ZNKSt3__16vectorIP10ccMoleculeNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `ccReactionUnit::GetAtoms() const`

- **符号原名**：`__ZNK14ccReactionUnit8GetAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000002c4f48	sub	sp, sp, #0x60
00000000002c4f4c	stp	x24, x23, [sp, #0x20]
00000000002c4f50	stp	x22, x21, [sp, #0x30]
00000000002c4f54	stp	x20, x19, [sp, #0x40]
00000000002c4f58	stp	x29, x30, [sp, #0x50]
00000000002c4f5c	add	x29, sp, #0x50
00000000002c4f60	mov	x19, x8
00000000002c4f64	str	xzr, [x8, #0x10]
00000000002c4f68	str	xzr, [x8, #0x8]!
00000000002c4f6c	str	x8, [x19]
00000000002c4f70	ldp	x23, x8, [x0]
00000000002c4f74	cmp	x23, x8
00000000002c4f78	b.eq	0x2c4fe0
00000000002c4f7c	mov	x20, x0
00000000002c4f80	add	x24, sp, #0x8
00000000002c4f84	adrp	x21, 1760 ; 0x9a4000
00000000002c4f88	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002c4f8c	ldr	x8, [x23]
00000000002c4f90	str	x8, [sp, #0x8]
00000000002c4f94	str	x24, [sp, #0x18]
00000000002c4f98	add	x1, sp, #0x8
00000000002c4f9c	add	x3, sp, #0x18
00000000002c4fa0	add	x4, sp, #0x10
00000000002c4fa4	mov	x0, x19
00000000002c4fa8	mov	x2, x21
00000000002c4fac	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000002c4fb0	mov	x22, x0
00000000002c4fb4	ldr	x0, [x23]
00000000002c4fb8	ldr	x8, [x0]
00000000002c4fbc	ldr	x8, [x8, #0x130]
00000000002c4fc0	blr	x8
00000000002c4fc4	mov	x1, x0
00000000002c4fc8	add	x0, x22, #0x28
00000000002c4fcc	bl	__ZN5ccSet4FillEi
00000000002c4fd0	add	x23, x23, #0x8
00000000002c4fd4	ldr	x8, [x20, #0x8]
00000000002c4fd8	cmp	x23, x8
00000000002c4fdc	b.ne	0x2c4f8c
00000000002c4fe0	ldp	x29, x30, [sp, #0x50]
00000000002c4fe4	ldp	x20, x19, [sp, #0x40]
00000000002c4fe8	ldp	x22, x21, [sp, #0x30]
00000000002c4fec	ldp	x24, x23, [sp, #0x20]
00000000002c4ff0	add	sp, sp, #0x60
00000000002c4ff4	ret
00000000002c4ff8	mov	x20, x0
00000000002c4ffc	ldr	x1, [x19, #0x8]
00000000002c5000	mov	x0, x19
00000000002c5004	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002c5008	mov	x0, x20
00000000002c500c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccReactionUnit::MergeAllComponents()`

- **符号原名**：`__ZN14ccReactionUnit18MergeAllComponentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：39 行

```asm
00000000002c4eac	stp	x22, x21, [sp, #-0x30]!
00000000002c4eb0	stp	x20, x19, [sp, #0x10]
00000000002c4eb4	stp	x29, x30, [sp, #0x20]
00000000002c4eb8	add	x29, sp, #0x20
00000000002c4ebc	ldp	x8, x9, [x0]
00000000002c4ec0	sub	x22, x9, x8
00000000002c4ec4	cmp	x22, #0x9
00000000002c4ec8	b.lo	0x2c4f30
00000000002c4ecc	mov	x19, x0
00000000002c4ed0	ldp	x0, x1, [x8]
00000000002c4ed4	ldr	x8, [x0]
00000000002c4ed8	ldr	x8, [x8, #0x150]
00000000002c4edc	mov	w2, #0x0
00000000002c4ee0	mov	x3, #0x0
00000000002c4ee4	mov	x4, #0x0
00000000002c4ee8	mov	x5, #0x0
00000000002c4eec	mov	w6, #0x0
00000000002c4ef0	mov	w7, #-0x1
00000000002c4ef4	blr	x8
00000000002c4ef8	ldp	x8, x9, [x19]
00000000002c4efc	add	x20, x8, #0x8
00000000002c4f00	add	x1, x8, #0x10
00000000002c4f04	subs	x21, x9, x1
00000000002c4f08	b.eq	0x2c4f1c
00000000002c4f0c	mov	x0, x20
00000000002c4f10	mov	x2, x21
00000000002c4f14	bl	0x889694 ; symbol stub for: _memmove
00000000002c4f18	ldr	x8, [x19]
00000000002c4f1c	add	x9, x20, x21
00000000002c4f20	sub	x10, x9, x8
00000000002c4f24	str	x9, [x19, #0x8]
00000000002c4f28	cmp	x10, #0x8
00000000002c4f2c	b.hi	0x2c4ed0
00000000002c4f30	cmp	x22, #0x8
00000000002c4f34	cset	w0, hi
00000000002c4f38	ldp	x29, x30, [sp, #0x20]
00000000002c4f3c	ldp	x20, x19, [sp, #0x10]
00000000002c4f40	ldp	x22, x21, [sp], #0x30
00000000002c4f44	ret
```

### `ccReactionUnit::Remove(ccMolecule*)`

- **符号原名**：`__ZN14ccReactionUnit6RemoveEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000002c5070	stp	x22, x21, [sp, #-0x30]!
00000000002c5074	stp	x20, x19, [sp, #0x10]
00000000002c5078	stp	x29, x30, [sp, #0x20]
00000000002c507c	add	x29, sp, #0x20
00000000002c5080	ldp	x20, x8, [x0]
00000000002c5084	cmp	x20, x8
00000000002c5088	b.eq	0x2c50f4
00000000002c508c	mov	x19, x0
00000000002c5090	mov	x9, x20
00000000002c5094	ldr	x10, [x9]
00000000002c5098	cmp	x10, x1
00000000002c509c	b.eq	0x2c50b0
00000000002c50a0	add	x9, x9, #0x8
00000000002c50a4	cmp	x9, x8
00000000002c50a8	b.ne	0x2c5094
00000000002c50ac	mov	x9, x8
00000000002c50b0	cmp	x9, x8
00000000002c50b4	b.eq	0x2c50f4
00000000002c50b8	ldr	x9, [x20]
00000000002c50bc	cmp	x9, x1
00000000002c50c0	b.eq	0x2c50d4
00000000002c50c4	add	x20, x20, #0x8
00000000002c50c8	cmp	x20, x8
00000000002c50cc	b.ne	0x2c50b8
00000000002c50d0	mov	x20, x8
00000000002c50d4	add	x1, x20, #0x8
00000000002c50d8	subs	x21, x8, x1
00000000002c50dc	b.eq	0x2c50ec
00000000002c50e0	mov	x0, x20
00000000002c50e4	mov	x2, x21
00000000002c50e8	bl	0x889694 ; symbol stub for: _memmove
00000000002c50ec	add	x8, x20, x21
00000000002c50f0	str	x8, [x19, #0x8]
00000000002c50f4	ldp	x29, x30, [sp, #0x20]
00000000002c50f8	ldp	x20, x19, [sp, #0x10]
00000000002c50fc	ldp	x22, x21, [sp], #0x30
00000000002c5100	ret
```

### `ccReactionUnit::MakeFirstInUnit(ccMolecule*)`

- **符号原名**：`__ZN14ccReactionUnit15MakeFirstInUnitEP10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000002c5010	stp	x20, x19, [sp, #-0x20]!
00000000002c5014	stp	x29, x30, [sp, #0x10]
00000000002c5018	add	x29, sp, #0x10
00000000002c501c	ldp	x8, x9, [x0]
00000000002c5020	cmp	x8, x9
00000000002c5024	b.eq	0x2c5060
00000000002c5028	mov	x19, x1
00000000002c502c	ldr	x8, [x8]
00000000002c5030	cmp	x8, x1
00000000002c5034	b.eq	0x2c5060
00000000002c5038	mov	x20, x0
00000000002c503c	mov	x1, x19
00000000002c5040	bl	__ZN14ccReactionUnit6RemoveEP10ccMolecule
00000000002c5044	ldr	x8, [x20]
00000000002c5048	ldr	x1, [x8]
00000000002c504c	mov	x0, x20
00000000002c5050	mov	x2, x19
00000000002c5054	bl	__ZN14ccReactionUnit6InsertEP10ccMoleculeS1_
00000000002c5058	mov	w0, #0x1
00000000002c505c	b	0x2c5064
00000000002c5060	mov	w0, #0x0
00000000002c5064	ldp	x29, x30, [sp, #0x10]
00000000002c5068	ldp	x20, x19, [sp], #0x20
00000000002c506c	ret
```

### `ccReactionUnit::Insert(ccMolecule*, ccMolecule*)`

- **符号原名**：`__ZN14ccReactionUnit6InsertEP10ccMoleculeS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000002c48d8	sub	sp, sp, #0x20
00000000002c48dc	stp	x29, x30, [sp, #0x10]
00000000002c48e0	add	x29, sp, #0x10
00000000002c48e4	mov	x8, x1
00000000002c48e8	str	x2, [sp, #0x8]
00000000002c48ec	ldp	x1, x9, [x0]
00000000002c48f0	cmp	x1, x9
00000000002c48f4	b.eq	0x2c4914
00000000002c48f8	ldr	x10, [x1]
00000000002c48fc	cmp	x10, x8
00000000002c4900	b.eq	0x2c4914
00000000002c4904	add	x1, x1, #0x8
00000000002c4908	cmp	x1, x9
00000000002c490c	b.ne	0x2c48f8
00000000002c4910	mov	x1, x9
00000000002c4914	add	x2, sp, #0x8
00000000002c4918	bl	__ZNSt3__16vectorIP10ccMoleculeNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
00000000002c491c	ldp	x29, x30, [sp, #0x10]
00000000002c4920	add	sp, sp, #0x20
00000000002c4924	ret
```

