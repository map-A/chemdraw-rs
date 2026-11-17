# 类反汇编规范：`SNFGCarboxylicAcidHalide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGCarboxylicAcidHalide::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const` | 118 | Complex |
| `SNFGCarboxylicAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 49 | Complex |
| `SNFGCarboxylicAcidHalide::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 208 | Complex |
| `SNFGCarboxylicAcidHalide::~SNFGCarboxylicAcidHalide()` | 1 | Trivial/Inline |
| `SNFGCarboxylicAcidHalide::~SNFGCarboxylicAcidHalide()` | 1 | Trivial/Inline |
| `SNFGCarboxylicAcidHalide::GetMultiplierPrefix(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGCarboxylicAcidHalide::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK24SNFGCarboxylicAcidHalide19GetSuffixSecondWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：208 行

```asm
0000000000669e0c	sub	sp, sp, #0x160
0000000000669e10	stp	x28, x27, [sp, #0x100]
0000000000669e14	stp	x26, x25, [sp, #0x110]
0000000000669e18	stp	x24, x23, [sp, #0x120]
0000000000669e1c	stp	x22, x21, [sp, #0x130]
0000000000669e20	stp	x20, x19, [sp, #0x140]
0000000000669e24	stp	x29, x30, [sp, #0x150]
0000000000669e28	add	x29, sp, #0x150
0000000000669e2c	mov	x20, x2
0000000000669e30	mov	x0, x1
0000000000669e34	mov	x19, x8
0000000000669e38	ldr	x8, [x1]
0000000000669e3c	ldr	x8, [x8, #0x20]
0000000000669e40	blr	x8
0000000000669e44	mov	x21, x0
0000000000669e48	bl	__Z13GetHalogenSetv
0000000000669e4c	mov	x1, x0
0000000000669e50	add	x8, sp, #0xa8
0000000000669e54	mov	x0, x21
0000000000669e58	mov	w2, #0x0
0000000000669e5c	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
0000000000669e60	ldr	x8, [x20]
0000000000669e64	add	x1, x8, #0x10
0000000000669e68	add	x8, sp, #0x50
0000000000669e6c	add	x0, sp, #0xa8
0000000000669e70	bl	__ZNK5ccSetanERKS_
0000000000669e74	add	x8, sp, #0x38
0000000000669e78	add	x25, x8, #0x8
0000000000669e7c	stp	xzr, xzr, [sp, #0x40]
0000000000669e80	str	x25, [sp, #0x38]
0000000000669e84	ldp	x24, x23, [x20]
0000000000669e88	add	x0, sp, #0x50
0000000000669e8c	mov	w1, #-0x1
0000000000669e90	bl	__ZNK5ccSet7NextMemEi
0000000000669e94	mov	x22, x0
0000000000669e98	sub	x8, x23, x24
0000000000669e9c	asr	x8, x8, #3
0000000000669ea0	mov	x9, #0x4ec5
0000000000669ea4	movk	x9, #0xc4ec, lsl #16
0000000000669ea8	movk	x9, #0xec4e, lsl #32
0000000000669eac	movk	x9, #0x4ec4, lsl #48
0000000000669eb0	mul	x26, x8, x9
0000000000669eb4	adrp	x23, 827 ; 0x9a4000
0000000000669eb8	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000669ebc	cmn	w22, #0x1
0000000000669ec0	b.eq	0x669f70
0000000000669ec4	ldr	x8, [x20]
0000000000669ec8	ldr	w8, [x8, #0x8]
0000000000669ecc	cmp	w22, w8
0000000000669ed0	b.eq	0x669f5c
0000000000669ed4	ldr	x8, [x21]
0000000000669ed8	ldr	x8, [x8, #0x198]
0000000000669edc	mov	x0, x21
0000000000669ee0	mov	x1, x22
0000000000669ee4	blr	x8
0000000000669ee8	ldr	w8, [x0, #0x14]
0000000000669eec	str	w8, [sp, #0x20]
0000000000669ef0	add	x0, sp, #0x20
0000000000669ef4	bl	__Z29GetHalogenFunctionalClassNameRKi
0000000000669ef8	mov	x24, x0
0000000000669efc	add	x0, sp, #0x38
0000000000669f00	mov	x1, x24
0000000000669f04	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000669f08	cmp	x25, x0
0000000000669f0c	b.eq	0x669f3c
0000000000669f10	str	x24, [sp, #0x20]
0000000000669f14	add	x0, sp, #0x38
0000000000669f18	add	x3, sp, #0x20
0000000000669f1c	add	x4, sp, #0x8
0000000000669f20	mov	x1, x24
0000000000669f24	mov	x2, x23
0000000000669f28	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000669f2c	ldr	x8, [x0, #0x38]
0000000000669f30	add	x8, x8, x26
0000000000669f34	str	x8, [x0, #0x38]
0000000000669f38	b	0x669f5c
0000000000669f3c	str	x24, [sp, #0x20]
0000000000669f40	add	x0, sp, #0x38
0000000000669f44	add	x3, sp, #0x20
0000000000669f48	add	x4, sp, #0x8
0000000000669f4c	mov	x1, x24
0000000000669f50	mov	x2, x23
0000000000669f54	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000669f58	str	x26, [x0, #0x38]
0000000000669f5c	add	x0, sp, #0x50
0000000000669f60	mov	x1, x22
0000000000669f64	bl	__ZNK5ccSet7NextMemEi
0000000000669f68	mov	x22, x0
0000000000669f6c	b	0x669ebc
0000000000669f70	stp	xzr, xzr, [x19]
0000000000669f74	str	xzr, [x19, #0x10]
0000000000669f78	ldr	x22, [sp, #0x38]
0000000000669f7c	cmp	x22, x25
0000000000669f80	b.eq	0x66a084
0000000000669f84	add	x21, sp, #0x20
0000000000669f88	adrp	x20, 684 ; 0x915000
0000000000669f8c	add	x20, x20, #0x6c1 ; literal pool for: " "
0000000000669f90	ldrb	w8, [x19, #0x17]
0000000000669f94	sxtb	w9, w8
0000000000669f98	ldr	x10, [x19, #0x8]
0000000000669f9c	cmp	w9, #0x0
0000000000669fa0	csel	x8, x10, x8, lt
0000000000669fa4	cbz	x8, 0x669fb4
0000000000669fa8	mov	x0, x19
0000000000669fac	mov	x1, x20
0000000000669fb0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000669fb4	ldr	x8, [x22, #0x38]
0000000000669fb8	str	w8, [sp, #0x4]
0000000000669fbc	add	x8, sp, #0x8
0000000000669fc0	add	x0, sp, #0x4
0000000000669fc4	mov	w1, #0x0
0000000000669fc8	bl	__Z21GetMultiplicityPrefixRKib
0000000000669fcc	mov	x8, x22
0000000000669fd0	ldr	x9, [x8, #0x20]!
0000000000669fd4	ldrb	w10, [x8, #0x17]
0000000000669fd8	sxtb	w11, w10
0000000000669fdc	ldr	x12, [x8, #0x8]
0000000000669fe0	cmp	w11, #0x0
0000000000669fe4	csel	x1, x9, x8, lt
0000000000669fe8	csel	x2, x12, x10, lt
0000000000669fec	add	x0, sp, #0x8
0000000000669ff0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000669ff4	ldr	q0, [x0]
0000000000669ff8	ldr	x8, [x0, #0x10]
0000000000669ffc	str	x8, [sp, #0x30]
000000000066a000	str	q0, [sp, #0x20]
000000000066a004	stp	xzr, xzr, [x0, #0x8]
000000000066a008	str	xzr, [x0]
000000000066a00c	ldrb	w8, [sp, #0x37]
000000000066a010	sxtb	w9, w8
000000000066a014	ldp	x10, x11, [sp, #0x20]
000000000066a018	cmp	w9, #0x0
000000000066a01c	csel	x1, x10, x21, lt
000000000066a020	csel	x2, x11, x8, lt
000000000066a024	mov	x0, x19
000000000066a028	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000066a02c	ldrsb	w8, [sp, #0x37]
000000000066a030	tbz	w8, #0x1f, 0x66a03c
000000000066a034	ldr	x0, [sp, #0x20]
000000000066a038	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a03c	ldrsb	w8, [sp, #0x1f]
000000000066a040	tbz	w8, #0x1f, 0x66a04c
000000000066a044	ldr	x0, [sp, #0x8]
000000000066a048	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a04c	ldr	x9, [x22, #0x8]
000000000066a050	cbz	x9, 0x66a064
000000000066a054	mov	x8, x9
000000000066a058	ldr	x9, [x9]
000000000066a05c	cbnz	x9, 0x66a054
000000000066a060	b	0x66a078
000000000066a064	ldr	x8, [x22, #0x10]
000000000066a068	ldr	x9, [x8]
000000000066a06c	cmp	x9, x22
000000000066a070	mov	x22, x8
000000000066a074	b.ne	0x66a064
000000000066a078	mov	x22, x8
000000000066a07c	cmp	x8, x25
000000000066a080	b.ne	0x669f90
000000000066a084	ldr	x1, [sp, #0x40]
000000000066a088	add	x0, sp, #0x38
000000000066a08c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000066a090	add	x0, sp, #0x50
000000000066a094	bl	__ZN5ccSetD1Ev
000000000066a098	add	x0, sp, #0xa8
000000000066a09c	bl	__ZN5ccSetD1Ev
000000000066a0a0	ldp	x29, x30, [sp, #0x150]
000000000066a0a4	ldp	x20, x19, [sp, #0x140]
000000000066a0a8	ldp	x22, x21, [sp, #0x130]
000000000066a0ac	ldp	x24, x23, [sp, #0x120]
000000000066a0b0	ldp	x26, x25, [sp, #0x110]
000000000066a0b4	ldp	x28, x27, [sp, #0x100]
000000000066a0b8	add	sp, sp, #0x160
000000000066a0bc	ret
000000000066a0c0	b	0x66a124
000000000066a0c4	mov	x20, x0
000000000066a0c8	b	0x66a13c
000000000066a0cc	b	0x66a108
000000000066a0d0	b	0x66a124
000000000066a0d4	b	0x66a124
000000000066a0d8	mov	x20, x0
000000000066a0dc	ldrsb	w8, [sp, #0x37]
000000000066a0e0	tbz	w8, #0x1f, 0x66a0f4
000000000066a0e4	ldr	x0, [sp, #0x20]
000000000066a0e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a0ec	b	0x66a0f4
000000000066a0f0	mov	x20, x0
000000000066a0f4	ldrsb	w8, [sp, #0x1f]
000000000066a0f8	tbz	w8, #0x1f, 0x66a10c
000000000066a0fc	ldr	x0, [sp, #0x8]
000000000066a100	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a104	b	0x66a10c
000000000066a108	mov	x20, x0
000000000066a10c	ldrsb	w8, [x19, #0x17]
000000000066a110	tbz	w8, #0x1f, 0x66a128
000000000066a114	ldr	x0, [x19]
000000000066a118	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a11c	b	0x66a128
000000000066a120	b	0x66a124
000000000066a124	mov	x20, x0
000000000066a128	ldr	x1, [sp, #0x40]
000000000066a12c	add	x0, sp, #0x38
000000000066a130	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000066a134	add	x0, sp, #0x50
000000000066a138	bl	__ZN5ccSetD1Ev
000000000066a13c	add	x0, sp, #0xa8
000000000066a140	bl	__ZN5ccSetD1Ev
000000000066a144	mov	x0, x20
000000000066a148	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGCarboxylicAcidHalide::GetSubstituentRootName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&, bool&) const`

- **符号原名**：`__ZNK24SNFGCarboxylicAcidHalide22GetSubstituentRootNameERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEERb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
0000000000669b70	sub	sp, sp, #0x130
0000000000669b74	stp	x28, x27, [sp, #0xe0]
0000000000669b78	stp	x24, x23, [sp, #0xf0]
0000000000669b7c	stp	x22, x21, [sp, #0x100]
0000000000669b80	stp	x20, x19, [sp, #0x110]
0000000000669b84	stp	x29, x30, [sp, #0x120]
0000000000669b88	add	x29, sp, #0x120
0000000000669b8c	mov	x20, x2
0000000000669b90	mov	x21, x1
0000000000669b94	mov	x22, x0
0000000000669b98	mov	x19, x8
0000000000669b9c	ldr	x8, [x2]
0000000000669ba0	add	x24, x8, #0x10
0000000000669ba4	ldr	x8, [x1]
0000000000669ba8	ldr	x8, [x8, #0x20]
0000000000669bac	mov	x0, x1
0000000000669bb0	blr	x8
0000000000669bb4	mov	x23, x0
0000000000669bb8	bl	__Z13GetHalogenSetv
0000000000669bbc	mov	x1, x0
0000000000669bc0	add	x8, sp, #0x30
0000000000669bc4	mov	x0, x23
0000000000669bc8	mov	w2, #0x0
0000000000669bcc	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
0000000000669bd0	add	x8, sp, #0x88
0000000000669bd4	add	x1, sp, #0x30
0000000000669bd8	mov	x0, x24
0000000000669bdc	bl	__ZNK5ccSetanERKS_
0000000000669be0	add	x0, sp, #0x30
0000000000669be4	bl	__ZN5ccSetD1Ev
0000000000669be8	ldr	w8, [sp, #0xd8]
0000000000669bec	cmn	w8, #0x1
0000000000669bf0	b.eq	0x669cc8
0000000000669bf4	add	x0, sp, #0x88
0000000000669bf8	mov	w1, #-0x1
0000000000669bfc	bl	__ZNK5ccSet7NextMemEi
0000000000669c00	mov	x1, x0
0000000000669c04	ldr	x8, [x23]
0000000000669c08	ldr	x8, [x8, #0x198]
0000000000669c0c	mov	x0, x23
0000000000669c10	blr	x8
0000000000669c14	ldr	w8, [x0, #0x14]
0000000000669c18	str	w8, [sp, #0x30]
0000000000669c1c	add	x0, sp, #0x30
0000000000669c20	bl	__Z26GetHalogenSubstitutionNameRKi
0000000000669c24	mov	x23, x0
0000000000669c28	stp	xzr, xzr, [sp, #0x30]
0000000000669c2c	str	xzr, [sp, #0x40]
0000000000669c30	stp	xzr, xzr, [sp, #0x18]
0000000000669c34	str	xzr, [sp, #0x28]
0000000000669c38	ldr	x8, [x22]
0000000000669c3c	ldr	x9, [x8, #0x1d0]
0000000000669c40	mov	x8, sp
0000000000669c44	add	x3, sp, #0x30
0000000000669c48	add	x4, sp, #0x18
0000000000669c4c	mov	x0, x22
0000000000669c50	mov	x1, x21
0000000000669c54	mov	x2, x20
0000000000669c58	blr	x9
0000000000669c5c	ldrsb	w8, [sp, #0x17]
0000000000669c60	tbz	w8, #0x1f, 0x669c6c
0000000000669c64	ldr	x0, [sp]
0000000000669c68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000669c6c	ldrb	w8, [sp, #0x47]
0000000000669c70	sxtb	w9, w8
0000000000669c74	ldr	x10, [sp, #0x38]
0000000000669c78	cmp	w9, #0x0
0000000000669c7c	csel	x8, x10, x8, lt
0000000000669c80	cbnz	x8, 0x669c94
0000000000669c84	adrp	x1, 720 ; 0x939000
0000000000669c88	add	x1, x1, #0xf01 ; literal pool for: "carbon"
0000000000669c8c	add	x0, sp, #0x30
0000000000669c90	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000669c94	add	x1, sp, #0x30
0000000000669c98	mov	x8, x19
0000000000669c9c	mov	x0, x23
0000000000669ca0	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
0000000000669ca4	ldrsb	w8, [sp, #0x2f]
0000000000669ca8	tbz	w8, #0x1f, 0x669cb4
0000000000669cac	ldr	x0, [sp, #0x18]
0000000000669cb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000669cb4	ldrsb	w8, [sp, #0x47]
0000000000669cb8	tbz	w8, #0x1f, 0x669cd8
0000000000669cbc	ldr	x0, [sp, #0x30]
0000000000669cc0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000669cc4	b	0x669cd8
0000000000669cc8	adrp	x1, 684 ; 0x915000
0000000000669ccc	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000669cd0	mov	x0, x19
0000000000669cd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000669cd8	add	x0, sp, #0x88
0000000000669cdc	bl	__ZN5ccSetD1Ev
0000000000669ce0	ldp	x29, x30, [sp, #0x120]
0000000000669ce4	ldp	x20, x19, [sp, #0x110]
0000000000669ce8	ldp	x22, x21, [sp, #0x100]
0000000000669cec	ldp	x24, x23, [sp, #0xf0]
0000000000669cf0	ldp	x28, x27, [sp, #0xe0]
0000000000669cf4	add	sp, sp, #0x130
0000000000669cf8	ret
0000000000669cfc	b	0x669d34
0000000000669d00	mov	x19, x0
0000000000669d04	add	x0, sp, #0x30
0000000000669d08	b	0x669d3c
0000000000669d0c	mov	x19, x0
0000000000669d10	ldrsb	w8, [sp, #0x2f]
0000000000669d14	tbz	w8, #0x1f, 0x669d20
0000000000669d18	ldr	x0, [sp, #0x18]
0000000000669d1c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000669d20	ldrsb	w8, [sp, #0x47]
0000000000669d24	tbz	w8, #0x1f, 0x669d38
0000000000669d28	ldr	x0, [sp, #0x30]
0000000000669d2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000669d30	b	0x669d38
0000000000669d34	mov	x19, x0
0000000000669d38	add	x0, sp, #0x88
0000000000669d3c	bl	__ZN5ccSetD1Ev
0000000000669d40	mov	x0, x19
0000000000669d44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGCarboxylicAcidHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK24SNFGCarboxylicAcidHalide18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
0000000000669d48	sub	sp, sp, #0x40
0000000000669d4c	stp	x22, x21, [sp, #0x10]
0000000000669d50	stp	x20, x19, [sp, #0x20]
0000000000669d54	stp	x29, x30, [sp, #0x30]
0000000000669d58	add	x29, sp, #0x30
0000000000669d5c	mov	x21, x2
0000000000669d60	mov	x0, x1
0000000000669d64	mov	x19, x8
0000000000669d68	ldr	x8, [x1]
0000000000669d6c	ldr	x8, [x8, #0x20]
0000000000669d70	blr	x8
0000000000669d74	mov	x20, x0
0000000000669d78	ldr	x8, [x21]
0000000000669d7c	ldr	w1, [x8, #0x8]
0000000000669d80	str	w1, [sp, #0xc]
0000000000669d84	ldr	x8, [x0]
0000000000669d88	ldr	x8, [x8, #0x198]
0000000000669d8c	blr	x8
0000000000669d90	ldr	w8, [x0, #0x14]
0000000000669d94	cmp	w8, #0x6
0000000000669d98	b.ne	0x669de4
0000000000669d9c	add	x1, sp, #0xc
0000000000669da0	mov	x0, x20
0000000000669da4	bl	__Z7ccNatchRK10ccMoleculeRKi
0000000000669da8	adrp	x21, 691 ; 0x91c000
0000000000669dac	add	x21, x21, #0x24a ; literal pool for: "yl"
0000000000669db0	cmp	w0, #0x2
0000000000669db4	b.ne	0x669dec
0000000000669db8	mov	x0, x20
0000000000669dbc	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000669dc0	ldrsw	x8, [sp, #0xc]
0000000000669dc4	ldr	x9, [x0, #0x60]
0000000000669dc8	ldrb	w8, [x9, x8]
0000000000669dcc	and	w9, w8, #0xf
0000000000669dd0	adrp	x10, 696 ; 0x921000
0000000000669dd4	add	x10, x10, #0x4b3 ; literal pool for: "ic"
0000000000669dd8	cmn	w9, w8, lsr #4
0000000000669ddc	csel	x21, x10, x21, eq
0000000000669de0	b	0x669dec
0000000000669de4	adrp	x21, 691 ; 0x91c000
0000000000669de8	add	x21, x21, #0x24a ; literal pool for: "yl"
0000000000669dec	mov	x0, x19
0000000000669df0	mov	x1, x21
0000000000669df4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000669df8	ldp	x29, x30, [sp, #0x30]
0000000000669dfc	ldp	x20, x19, [sp, #0x20]
0000000000669e00	ldp	x22, x21, [sp, #0x10]
0000000000669e04	add	sp, sp, #0x40
0000000000669e08	ret
```

