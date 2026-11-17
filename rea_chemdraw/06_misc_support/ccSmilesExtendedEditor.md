# 类反汇编规范：`ccSmilesExtendedEditor`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccSmilesExtendedEditor::ccSmilesExtendedEditor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 19 | Medium |
| `ccSmilesExtendedEditor::ccSmilesExtendedEditor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 19 | Medium |
| `ccSmilesExtendedEditor::ConvertToHELMSpecificSmiles() const` | 259 | Complex |
| `ccSmilesExtendedEditor::ConvertToHELMSpecificCappingGroupExtendedSmiles() const` | 136 | Complex |
| `ccSmilesExtendedEditor::ConvertToHELMSpecificMonomerExtendedSmiles(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CDXDocument const*, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, CDXDocument const*>>> const&) const` | 349 | Complex |
| `ccSmilesExtendedEditor::ConvertFromHELMSpecificMonomerExtendedSmiles() const` | 172 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccSmilesExtendedEditor::ConvertToHELMSpecificMonomerExtendedSmiles(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CDXDocument const*, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, CDXDocument const*>>> const&) const`

- **符号原名**：`__ZNK22ccSmilesExtendedEditor42ConvertToHELMSpecificMonomerExtendedSmilesERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK11CDXDocumentNS0_4lessIS7_EENS5_INS0_4pairIKS7_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：349 行

```asm
00000000002a9e18	sub	sp, sp, #0x1c0
00000000002a9e1c	stp	x28, x27, [sp, #0x160]
00000000002a9e20	stp	x26, x25, [sp, #0x170]
00000000002a9e24	stp	x24, x23, [sp, #0x180]
00000000002a9e28	stp	x22, x21, [sp, #0x190]
00000000002a9e2c	stp	x20, x19, [sp, #0x1a0]
00000000002a9e30	stp	x29, x30, [sp, #0x1b0]
00000000002a9e34	add	x29, sp, #0x1b0
00000000002a9e38	mov	x21, x1
00000000002a9e3c	mov	x20, x0
00000000002a9e40	mov	x19, x8
00000000002a9e44	add	x8, sp, #0x28
00000000002a9e48	add	x8, x8, #0x8
00000000002a9e4c	stp	xzr, xzr, [sp, #0x30]
00000000002a9e50	str	x8, [sp, #0x8]
00000000002a9e54	str	x8, [sp, #0x28]
00000000002a9e58	ldr	x27, [x21], #0x8
00000000002a9e5c	cmp	x27, x21
00000000002a9e60	b.eq	0x2a9ff8
00000000002a9e64	adrp	x22, 1817 ; 0x9c2000
00000000002a9e68	add	x22, x22, #0x98
00000000002a9e6c	adrp	x23, 1836 ; 0x9d5000
00000000002a9e70	add	x23, x23, #0xc68
00000000002a9e74	mov	w28, #0x4f48
00000000002a9e78	mov	w25, #0x52
00000000002a9e7c	ldr	x0, [x27, #0x38]
00000000002a9e80	add	x8, sp, #0x68
00000000002a9e84	mov	x1, #0x0
00000000002a9e88	mov	x2, #0x0
00000000002a9e8c	mov	w3, #0x4
00000000002a9e90	mov	x4, #0x0
00000000002a9e94	mov	x5, #0x0
00000000002a9e98	bl	__Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000002a9e9c	ldr	x0, [sp, #0x68]
00000000002a9ea0	str	xzr, [sp, #0x68]
00000000002a9ea4	cbz	x0, 0x2aa204
00000000002a9ea8	mov	x1, x22
00000000002a9eac	mov	x2, x23
00000000002a9eb0	mov	x3, #0x0
00000000002a9eb4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002a9eb8	cbz	x0, 0x2aa204
00000000002a9ebc	mov	x24, x0
00000000002a9ec0	add	x0, sp, #0x68
00000000002a9ec4	mov	x1, x24
00000000002a9ec8	mov	x2, #0x0
00000000002a9ecc	bl	__ZN9ccFormulaC1ERK10ccMoleculePK5ccSet
00000000002a9ed0	add	x0, sp, #0x68
00000000002a9ed4	mov	w1, #0x1
00000000002a9ed8	mov	x2, #0x0
00000000002a9edc	bl	__ZNK9ccFormula10GetFormulaEbPNSt3__16vectorIhNS0_9allocatorIhEEEE
00000000002a9ee0	ldrsb	w8, [x0, #0x17]
00000000002a9ee4	tbnz	w8, #0x1f, 0x2a9f00
00000000002a9ee8	and	w8, w8, #0xff
00000000002a9eec	cmp	w8, #0x2
00000000002a9ef0	b.eq	0x2a9f3c
00000000002a9ef4	cmp	w8, #0x3
00000000002a9ef8	b.eq	0x2a9f18
00000000002a9efc	b	0x2a9f34
00000000002a9f00	ldr	x8, [x0, #0x8]
00000000002a9f04	cmp	x8, #0x2
00000000002a9f08	b.eq	0x2a9f44
00000000002a9f0c	cmp	x8, #0x3
00000000002a9f10	b.ne	0x2a9f34
00000000002a9f14	ldr	x0, [x0]
00000000002a9f18	ldrh	w8, [x0]
00000000002a9f1c	eor	w8, w8, w28
00000000002a9f20	ldrb	w9, [x0, #0x2]
00000000002a9f24	eor	w9, w9, w25
00000000002a9f28	orr	w8, w8, w9
00000000002a9f2c	cmp	w8, #0x0
00000000002a9f30	b	0x2a9f54
00000000002a9f34	mov	w26, #0x0
00000000002a9f38	b	0x2a9f58
00000000002a9f3c	ldrh	w8, [x0]
00000000002a9f40	b	0x2a9f4c
00000000002a9f44	ldr	x8, [x0]
00000000002a9f48	ldrh	w8, [x8]
00000000002a9f4c	mov	w9, #0x524f
00000000002a9f50	cmp	w8, w9
00000000002a9f54	cset	w26, eq
00000000002a9f58	add	x0, sp, #0x68
00000000002a9f5c	bl	__ZN9ccFormulaD1Ev
00000000002a9f60	ldr	x8, [x24]
00000000002a9f64	ldr	x8, [x8, #0x8]
00000000002a9f68	mov	x0, x24
00000000002a9f6c	blr	x8
00000000002a9f70	ldrsb	w8, [x27, #0x37]
00000000002a9f74	tbnz	w8, #0x1f, 0x2a9f90
00000000002a9f78	add	x8, x27, #0x20
00000000002a9f7c	ldr	q0, [x8]
00000000002a9f80	str	q0, [sp, #0x40]
00000000002a9f84	ldr	x8, [x8, #0x10]
00000000002a9f88	str	x8, [sp, #0x50]
00000000002a9f8c	b	0x2a9f9c
00000000002a9f90	ldp	x1, x2, [x27, #0x20]
00000000002a9f94	add	x0, sp, #0x40
00000000002a9f98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002a9f9c	strb	w26, [sp, #0x58]
00000000002a9fa0	add	x0, sp, #0x28
00000000002a9fa4	add	x1, sp, #0x40
00000000002a9fa8	add	x2, sp, #0x40
00000000002a9fac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_bEEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002a9fb0	ldrsb	w8, [sp, #0x57]
00000000002a9fb4	tbz	w8, #0x1f, 0x2a9fc0
00000000002a9fb8	ldr	x0, [sp, #0x40]
00000000002a9fbc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9fc0	ldr	x9, [x27, #0x8]
00000000002a9fc4	cbz	x9, 0x2a9fd8
00000000002a9fc8	mov	x8, x9
00000000002a9fcc	ldr	x9, [x9]
00000000002a9fd0	cbnz	x9, 0x2a9fc8
00000000002a9fd4	b	0x2a9fec
00000000002a9fd8	ldr	x8, [x27, #0x10]
00000000002a9fdc	ldr	x9, [x8]
00000000002a9fe0	cmp	x9, x27
00000000002a9fe4	mov	x27, x8
00000000002a9fe8	b.ne	0x2a9fd8
00000000002a9fec	mov	x27, x8
00000000002a9ff0	cmp	x8, x21
00000000002a9ff4	b.ne	0x2a9e7c
00000000002a9ff8	mov	x27, #0x0
00000000002a9ffc	mov	x24, #0x0
00000000002aa000	stp	xzr, xzr, [x19]
00000000002aa004	add	x26, sp, #0x68
00000000002aa008	str	xzr, [x19, #0x10]
00000000002aa00c	adrp	x21, 1654 ; 0x920000
00000000002aa010	add	x21, x21, #0x36c ; literal pool for: "H:"
00000000002aa014	add	x28, sp, #0x10
00000000002aa018	stp	xzr, xzr, [sp, #0x68]
00000000002aa01c	adrp	x22, 1654 ; 0x920000
00000000002aa020	add	x22, x22, #0x368 ; literal pool for: "OH:"
00000000002aa024	adrp	x23, 1643 ; 0x915000
00000000002aa028	add	x23, x23, #0x2f9 ; literal pool for: ""
00000000002aa02c	str	xzr, [sp, #0x78]
00000000002aa030	ldrsb	w8, [x20, #0x17]
00000000002aa034	tbnz	w8, #0x1f, 0x2aa04c
00000000002aa038	and	x9, x8, #0xff
00000000002aa03c	mov	x8, x20
00000000002aa040	cmp	x24, x9
00000000002aa044	b.lo	0x2aa05c
00000000002aa048	b	0x2aa1c8
00000000002aa04c	ldr	x8, [x20, #0x8]
00000000002aa050	cmp	x24, x8
00000000002aa054	b.hs	0x2aa1c8
00000000002aa058	ldr	x8, [x20]
00000000002aa05c	ldrb	w8, [x8, x24]
00000000002aa060	cmp	w8, #0x5d
00000000002aa064	b.eq	0x2aa084
00000000002aa068	cmp	w8, #0x5b
00000000002aa06c	b.ne	0x2aa094
00000000002aa070	mov	x0, x19
00000000002aa074	mov	w1, #0x5b
00000000002aa078	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002aa07c	add	x27, x27, #0x1
00000000002aa080	b	0x2aa1c0
00000000002aa084	ldrsb	w8, [sp, #0x7f]
00000000002aa088	tbnz	w8, #0x1f, 0x2aa0a8
00000000002aa08c	cbnz	w8, 0x2aa0b0
00000000002aa090	b	0x2aa1b0
00000000002aa094	cbz	x27, 0x2aa11c
00000000002aa098	sxtb	w1, w8
00000000002aa09c	add	x0, sp, #0x68
00000000002aa0a0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002aa0a4	b	0x2aa1c0
00000000002aa0a8	ldr	x8, [sp, #0x70]
00000000002aa0ac	cbz	x8, 0x2aa1b0
00000000002aa0b0	stp	xzr, xzr, [sp, #0x40]
00000000002aa0b4	str	xzr, [sp, #0x50]
00000000002aa0b8	add	x0, sp, #0x68
00000000002aa0bc	add	x1, sp, #0x40
00000000002aa0c0	bl	__ZN12_GLOBAL__N_149IsRGroupForHELMSpecificCappingGroupExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_
00000000002aa0c4	cbz	w0, 0x2aa130
00000000002aa0c8	add	x0, sp, #0x28
00000000002aa0cc	add	x1, sp, #0x68
00000000002aa0d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000002aa0d4	ldr	x8, [sp, #0x8]
00000000002aa0d8	cmp	x8, x0
00000000002aa0dc	b.eq	0x2aa238
00000000002aa0e0	ldrb	w8, [x0, #0x38]
00000000002aa0e4	cbz	w8, 0x2aa154
00000000002aa0e8	add	x8, sp, #0x10
00000000002aa0ec	add	x1, sp, #0x40
00000000002aa0f0	mov	x0, x22
00000000002aa0f4	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002aa0f8	ldrb	w8, [sp, #0x27]
00000000002aa0fc	sxtb	w9, w8
00000000002aa100	ldp	x10, x11, [sp, #0x10]
00000000002aa104	cmp	w9, #0x0
00000000002aa108	csel	x1, x10, x28, lt
00000000002aa10c	csel	x2, x11, x8, lt
00000000002aa110	mov	x0, x19
00000000002aa114	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002aa118	b	0x2aa184
00000000002aa11c	sxtb	w1, w8
00000000002aa120	mov	x0, x19
00000000002aa124	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002aa128	mov	x27, #0x0
00000000002aa12c	b	0x2aa1c0
00000000002aa130	ldrb	w8, [sp, #0x7f]
00000000002aa134	sxtb	w9, w8
00000000002aa138	ldp	x10, x11, [sp, #0x68]
00000000002aa13c	cmp	w9, #0x0
00000000002aa140	csel	x1, x10, x26, lt
00000000002aa144	csel	x2, x11, x8, lt
00000000002aa148	mov	x0, x19
00000000002aa14c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002aa150	b	0x2aa194
00000000002aa154	add	x8, sp, #0x10
00000000002aa158	add	x1, sp, #0x40
00000000002aa15c	mov	x0, x21
00000000002aa160	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002aa164	ldrb	w8, [sp, #0x27]
00000000002aa168	sxtb	w9, w8
00000000002aa16c	ldp	x10, x11, [sp, #0x10]
00000000002aa170	cmp	w9, #0x0
00000000002aa174	csel	x1, x10, x28, lt
00000000002aa178	csel	x2, x11, x8, lt
00000000002aa17c	mov	x0, x19
00000000002aa180	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002aa184	ldrsb	w8, [sp, #0x27]
00000000002aa188	tbz	w8, #0x1f, 0x2aa194
00000000002aa18c	ldr	x0, [sp, #0x10]
00000000002aa190	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa194	add	x0, sp, #0x68
00000000002aa198	mov	x1, x23
00000000002aa19c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002aa1a0	ldrsb	w8, [sp, #0x57]
00000000002aa1a4	tbz	w8, #0x1f, 0x2aa1b0
00000000002aa1a8	ldr	x0, [sp, #0x40]
00000000002aa1ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa1b0	mov	x0, x19
00000000002aa1b4	mov	w1, #0x5d
00000000002aa1b8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002aa1bc	sub	x27, x27, #0x1
00000000002aa1c0	add	x24, x24, #0x1
00000000002aa1c4	b	0x2aa030
00000000002aa1c8	ldrsb	w8, [sp, #0x7f]
00000000002aa1cc	tbz	w8, #0x1f, 0x2aa1d8
00000000002aa1d0	ldr	x0, [sp, #0x68]
00000000002aa1d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa1d8	ldr	x1, [sp, #0x30]
00000000002aa1dc	add	x0, sp, #0x28
00000000002aa1e0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002aa1e4	ldp	x29, x30, [sp, #0x1b0]
00000000002aa1e8	ldp	x20, x19, [sp, #0x1a0]
00000000002aa1ec	ldp	x22, x21, [sp, #0x190]
00000000002aa1f0	ldp	x24, x23, [sp, #0x180]
00000000002aa1f4	ldp	x26, x25, [sp, #0x170]
00000000002aa1f8	ldp	x28, x27, [sp, #0x160]
00000000002aa1fc	add	sp, sp, #0x1c0
; ... (truncated 99 instructions)
```

### `ccSmilesExtendedEditor::ConvertToHELMSpecificSmiles() const`

- **符号原名**：`__ZNK22ccSmilesExtendedEditor27ConvertToHELMSpecificSmilesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：259 行

```asm
00000000002a9698	sub	sp, sp, #0xd0
00000000002a969c	stp	x28, x27, [sp, #0x70]
00000000002a96a0	stp	x26, x25, [sp, #0x80]
00000000002a96a4	stp	x24, x23, [sp, #0x90]
00000000002a96a8	stp	x22, x21, [sp, #0xa0]
00000000002a96ac	stp	x20, x19, [sp, #0xb0]
00000000002a96b0	stp	x29, x30, [sp, #0xc0]
00000000002a96b4	add	x29, sp, #0xc0
00000000002a96b8	mov	x20, x0
00000000002a96bc	mov	x19, x8
00000000002a96c0	mov	x25, #0x0
00000000002a96c4	mov	x27, #0x0
00000000002a96c8	mov	w8, #0x0
00000000002a96cc	add	x28, sp, #0x38
00000000002a96d0	orr	x22, x28, #0x1
00000000002a96d4	add	x9, sp, #0x50
00000000002a96d8	add	x26, x9, #0x8
00000000002a96dc	stp	xzr, xzr, [sp, #0x58]
00000000002a96e0	stp	xzr, x26, [sp, #0x48]
00000000002a96e4	stp	xzr, xzr, [x19, #0x8]
00000000002a96e8	str	xzr, [x19]
00000000002a96ec	add	x9, sp, #0x10
00000000002a96f0	stp	xzr, xzr, [sp, #0x38]
00000000002a96f4	add	x10, x9, #0x8
00000000002a96f8	add	x9, x9, #0x18
00000000002a96fc	stp	x10, x9, [sp]
00000000002a9700	ldrsb	w9, [x20, #0x17]
00000000002a9704	tbnz	w9, #0x1f, 0x2a971c
00000000002a9708	and	x10, x9, #0xff
00000000002a970c	mov	x9, x20
00000000002a9710	cmp	x27, x10
00000000002a9714	b.lo	0x2a972c
00000000002a9718	b	0x2a992c
00000000002a971c	ldr	x9, [x20, #0x8]
00000000002a9720	cmp	x27, x9
00000000002a9724	b.hs	0x2a992c
00000000002a9728	ldr	x9, [x20]
00000000002a972c	ldrb	w9, [x9, x27]
00000000002a9730	cmp	w9, #0x5d
00000000002a9734	b.eq	0x2a9750
00000000002a9738	cmp	w9, #0x5b
00000000002a973c	b.ne	0x2a977c
00000000002a9740	add	x0, sp, #0x38
00000000002a9744	mov	w1, #0x5b
00000000002a9748	bl	0x888db8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEc
00000000002a974c	b	0x2a9790
00000000002a9750	add	x0, sp, #0x38
00000000002a9754	mov	w1, #0x5d
00000000002a9758	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a975c	add	x25, x25, #0x1
00000000002a9760	ldrsb	w9, [sp, #0x4f]
00000000002a9764	and	w8, w9, #0xff
00000000002a9768	tbnz	w9, #0x1f, 0x2a97b4
00000000002a976c	mov	x9, x22
00000000002a9770	cmp	w8, #0x3
00000000002a9774	b.hi	0x2a97c8
00000000002a9778	b	0x2a9880
00000000002a977c	sxtb	w23, w9
00000000002a9780	tbz	w8, #0x0, 0x2a9798
00000000002a9784	add	x0, sp, #0x38
00000000002a9788	mov	x1, x23
00000000002a978c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a9790	mov	w8, #0x1
00000000002a9794	b	0x2a990c
00000000002a9798	tbnz	w23, #0x1f, 0x2a98a4
00000000002a979c	adrp	x8, 1787 ; 0x9a4000
00000000002a97a0	ldr	x8, [x8, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000002a97a4	add	x8, x8, w23, uxtw #2
00000000002a97a8	ldr	w8, [x8, #0x3c]
00000000002a97ac	and	w0, w8, #0x100
00000000002a97b0	b	0x2a98b0
00000000002a97b4	ldr	x9, [sp, #0x40]
00000000002a97b8	cmp	x9, #0x3
00000000002a97bc	b.ls	0x2a9880
00000000002a97c0	ldr	x8, [sp, #0x38]
00000000002a97c4	add	x9, x8, #0x1
00000000002a97c8	ldrsb	w0, [x9]
00000000002a97cc	bl	0x8893d0 ; symbol stub for: ___toupper
00000000002a97d0	cmp	w0, #0x52
00000000002a97d4	b.ne	0x2a987c
00000000002a97d8	mov	x0, x19
00000000002a97dc	mov	w1, #0x2a
00000000002a97e0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a97e4	ldrb	w8, [sp, #0x4f]
00000000002a97e8	sxtb	w9, w8
00000000002a97ec	ldr	x10, [sp, #0x40]
00000000002a97f0	cmp	w9, #0x0
00000000002a97f4	csel	x8, x10, x8, lt
00000000002a97f8	sub	x3, x8, #0x2
00000000002a97fc	add	x0, sp, #0x10
00000000002a9800	add	x1, sp, #0x38
00000000002a9804	sub	x4, x29, #0x58
00000000002a9808	mov	w2, #0x1
00000000002a980c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002a9810	add	x0, sp, #0x10
00000000002a9814	mov	x1, #0x0
00000000002a9818	adrp	x2, 1648 ; 0x919000
00000000002a981c	add	x2, x2, #0x27f ; literal pool for: "_"
00000000002a9820	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002a9824	ldp	x23, x24, [x0]
00000000002a9828	ldr	w8, [x0, #0x10]
00000000002a982c	str	w8, [sp, #0x30]
00000000002a9830	ldur	w8, [x0, #0x13]
00000000002a9834	stur	w8, [sp, #0x33]
00000000002a9838	ldrsb	w21, [x0, #0x17]
00000000002a983c	stp	xzr, xzr, [x0, #0x8]
00000000002a9840	str	xzr, [x0]
00000000002a9844	ldrsb	w8, [sp, #0x27]
00000000002a9848	tbz	w8, #0x1f, 0x2a9854
00000000002a984c	ldr	x0, [sp, #0x10]
00000000002a9850	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9854	str	x25, [sp, #0x10]
00000000002a9858	tbnz	w21, #0x1f, 0x2a98dc
00000000002a985c	stp	x23, x24, [sp, #0x18]
00000000002a9860	ldr	w8, [sp, #0x30]
00000000002a9864	ldr	x9, [sp, #0x8]
00000000002a9868	str	w8, [x9]
00000000002a986c	ldur	w8, [sp, #0x33]
00000000002a9870	stur	w8, [x9, #0x3]
00000000002a9874	strb	w21, [sp, #0x2f]
00000000002a9878	b	0x2a98ec
00000000002a987c	ldrb	w8, [sp, #0x4f]
00000000002a9880	sxtb	w9, w8
00000000002a9884	ldp	x10, x11, [sp, #0x38]
00000000002a9888	mov	w8, w8
00000000002a988c	cmp	w9, #0x0
00000000002a9890	csel	x1, x10, x28, lt
00000000002a9894	csel	x2, x11, x8, lt
00000000002a9898	mov	x0, x19
00000000002a989c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002a98a0	b	0x2a9908
00000000002a98a4	mov	x0, x23
00000000002a98a8	mov	w1, #0x100
00000000002a98ac	bl	0x889364 ; symbol stub for: ___maskrune
00000000002a98b0	cbz	w0, 0x2a98cc
00000000002a98b4	mov	x0, x19
00000000002a98b8	mov	x1, x23
00000000002a98bc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a98c0	mov	w8, #0x0
00000000002a98c4	add	x25, x25, #0x1
00000000002a98c8	b	0x2a990c
00000000002a98cc	mov	x0, x19
00000000002a98d0	mov	x1, x23
00000000002a98d4	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a98d8	b	0x2a9908
00000000002a98dc	ldr	x0, [sp]
00000000002a98e0	mov	x1, x23
00000000002a98e4	mov	x2, x24
00000000002a98e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002a98ec	add	x0, sp, #0x50
00000000002a98f0	add	x1, sp, #0x10
00000000002a98f4	add	x2, sp, #0x10
00000000002a98f8	bl	__ZNSt3__16__treeINS_12__value_typeImNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareImS8_NS_4lessImEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsImJNS_4pairImS7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002a98fc	ldrsb	w8, [sp, #0x2f]
00000000002a9900	tbnz	w8, #0x1f, 0x2a9914
00000000002a9904	tbnz	w21, #0x1f, 0x2a9920
00000000002a9908	mov	w8, #0x0
00000000002a990c	add	x27, x27, #0x1
00000000002a9910	b	0x2a9700
00000000002a9914	ldr	x0, [sp, #0x18]
00000000002a9918	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a991c	tbz	w21, #0x1f, 0x2a9908
00000000002a9920	mov	x0, x23
00000000002a9924	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9928	b	0x2a9908
00000000002a992c	adrp	x1, 1655 ; 0x920000
00000000002a9930	add	x1, x1, #0x33e ; literal pool for: " |$"
00000000002a9934	mov	x0, x19
00000000002a9938	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002a993c	cbz	x25, 0x2a99d4
00000000002a9940	mov	w21, #0x1
00000000002a9944	adrp	x20, 1650 ; 0x91b000
00000000002a9948	add	x20, x20, #0xa4b ; literal pool for: ";"
00000000002a994c	ldr	x12, [sp, #0x58]
00000000002a9950	cbz	x12, 0x2a99bc
00000000002a9954	mov	x8, x26
00000000002a9958	mov	x9, x12
00000000002a995c	mov	x10, x8
00000000002a9960	ldr	x11, [x12, #0x20]
00000000002a9964	add	x8, x12, #0x8
00000000002a9968	cmp	x11, x21
00000000002a996c	csel	x12, x8, x12, lo
00000000002a9970	csel	x8, x10, x9, lo
00000000002a9974	ldr	x12, [x12]
00000000002a9978	cbnz	x12, 0x2a9958
00000000002a997c	cmp	x8, x26
00000000002a9980	b.eq	0x2a99bc
00000000002a9984	cmp	x11, x21
00000000002a9988	csel	x9, x10, x9, lo
00000000002a998c	ldr	x9, [x9, #0x20]
00000000002a9990	cmp	x21, x9
00000000002a9994	b.lo	0x2a99bc
00000000002a9998	ldr	x9, [x8, #0x28]!
00000000002a999c	ldrb	w10, [x8, #0x17]
00000000002a99a0	sxtb	w11, w10
00000000002a99a4	ldr	x12, [x8, #0x8]
00000000002a99a8	cmp	w11, #0x0
00000000002a99ac	csel	x1, x9, x8, lt
00000000002a99b0	csel	x2, x12, x10, lt
00000000002a99b4	mov	x0, x19
00000000002a99b8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002a99bc	mov	x0, x19
00000000002a99c0	mov	x1, x20
00000000002a99c4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002a99c8	add	x21, x21, #0x1
00000000002a99cc	cmp	x21, x25
00000000002a99d0	b.ls	0x2a994c
00000000002a99d4	adrp	x1, 1655 ; 0x920000
00000000002a99d8	add	x1, x1, #0x342 ; literal pool for: "$|"
00000000002a99dc	mov	x0, x19
00000000002a99e0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002a99e4	ldrsb	w8, [sp, #0x4f]
00000000002a99e8	tbz	w8, #0x1f, 0x2a99f4
00000000002a99ec	ldr	x0, [sp, #0x38]
00000000002a99f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a99f4	ldr	x1, [sp, #0x58]
00000000002a99f8	add	x0, sp, #0x50
00000000002a99fc	bl	__ZNSt3__16__treeINS_12__value_typeImNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareImS8_NS_4lessImEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002a9a00	ldp	x29, x30, [sp, #0xc0]
00000000002a9a04	ldp	x20, x19, [sp, #0xb0]
00000000002a9a08	ldp	x22, x21, [sp, #0xa0]
00000000002a9a0c	ldp	x24, x23, [sp, #0x90]
00000000002a9a10	ldp	x26, x25, [sp, #0x80]
00000000002a9a14	ldp	x28, x27, [sp, #0x70]
00000000002a9a18	add	sp, sp, #0xd0
00000000002a9a1c	ret
00000000002a9a20	mov	x20, x0
00000000002a9a24	b	0x2a9a44
00000000002a9a28	b	0x2a9a6c
00000000002a9a2c	mov	x20, x0
00000000002a9a30	ldrsb	w8, [sp, #0x2f]
00000000002a9a34	tbz	w8, #0x1f, 0x2a9a40
00000000002a9a38	ldr	x0, [sp, #0x18]
00000000002a9a3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9a40	tbz	w21, #0x1f, 0x2a9a70
00000000002a9a44	mov	x0, x23
00000000002a9a48	b	0x2a9a5c
00000000002a9a4c	mov	x20, x0
00000000002a9a50	ldrsb	w8, [sp, #0x27]
00000000002a9a54	tbz	w8, #0x1f, 0x2a9a70
00000000002a9a58	ldr	x0, [sp, #0x10]
00000000002a9a5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9a60	b	0x2a9a70
00000000002a9a64	b	0x2a9a6c
00000000002a9a68	b	0x2a9a6c
00000000002a9a6c	mov	x20, x0
00000000002a9a70	ldrsb	w8, [sp, #0x4f]
00000000002a9a74	tbz	w8, #0x1f, 0x2a9a80
00000000002a9a78	ldr	x0, [sp, #0x38]
00000000002a9a7c	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 9 instructions)
```

### `ccSmilesExtendedEditor::ConvertFromHELMSpecificMonomerExtendedSmiles() const`

- **符号原名**：`__ZNK22ccSmilesExtendedEditor44ConvertFromHELMSpecificMonomerExtendedSmilesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：172 行

```asm
00000000002aa38c	sub	sp, sp, #0xc0
00000000002aa390	stp	x28, x27, [sp, #0x60]
00000000002aa394	stp	x26, x25, [sp, #0x70]
00000000002aa398	stp	x24, x23, [sp, #0x80]
00000000002aa39c	stp	x22, x21, [sp, #0x90]
00000000002aa3a0	stp	x20, x19, [sp, #0xa0]
00000000002aa3a4	stp	x29, x30, [sp, #0xb0]
00000000002aa3a8	add	x29, sp, #0xb0
00000000002aa3ac	mov	x20, x0
00000000002aa3b0	mov	x19, x8
00000000002aa3b4	mov	x26, #0x0
00000000002aa3b8	mov	x24, #0x0
00000000002aa3bc	stp	xzr, xzr, [x8]
00000000002aa3c0	str	xzr, [x8, #0x10]
00000000002aa3c4	adrp	x21, 1643 ; 0x915000
00000000002aa3c8	add	x21, x21, #0x2f9 ; literal pool for: ""
00000000002aa3cc	mov	x25, sp
00000000002aa3d0	stp	xzr, xzr, [sp, #0x18]
00000000002aa3d4	add	x27, sp, #0x18
00000000002aa3d8	adrp	x22, 1643 ; 0x915000
00000000002aa3dc	add	x22, x22, #0x3cf ; literal pool for: "R"
00000000002aa3e0	str	xzr, [sp, #0x28]
00000000002aa3e4	ldrsb	w8, [x20, #0x17]
00000000002aa3e8	tbnz	w8, #0x1f, 0x2aa400
00000000002aa3ec	and	x9, x8, #0xff
00000000002aa3f0	mov	x8, x20
00000000002aa3f4	cmp	x24, x9
00000000002aa3f8	b.lo	0x2aa410
00000000002aa3fc	b	0x2aa5ac
00000000002aa400	ldr	x8, [x20, #0x8]
00000000002aa404	cmp	x24, x8
00000000002aa408	b.hs	0x2aa5ac
00000000002aa40c	ldr	x8, [x20]
00000000002aa410	ldrb	w8, [x8, x24]
00000000002aa414	cmp	w8, #0x5d
00000000002aa418	b.eq	0x2aa438
00000000002aa41c	cmp	w8, #0x5b
00000000002aa420	b.ne	0x2aa448
00000000002aa424	mov	x0, x19
00000000002aa428	mov	w1, #0x5b
00000000002aa42c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002aa430	add	x26, x26, #0x1
00000000002aa434	b	0x2aa5a4
00000000002aa438	ldrsb	w8, [sp, #0x2f]
00000000002aa43c	tbnz	w8, #0x1f, 0x2aa45c
00000000002aa440	cbnz	w8, 0x2aa464
00000000002aa444	b	0x2aa594
00000000002aa448	sxtb	w1, w8
00000000002aa44c	cbz	x26, 0x2aa53c
00000000002aa450	add	x0, sp, #0x18
00000000002aa454	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002aa458	b	0x2aa5a4
00000000002aa45c	ldr	x8, [sp, #0x20]
00000000002aa460	cbz	x8, 0x2aa594
00000000002aa464	stp	xzr, xzr, [sp]
00000000002aa468	str	xzr, [sp, #0x10]
00000000002aa46c	mov	x0, sp
00000000002aa470	mov	x1, x21
00000000002aa474	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002aa478	ldrb	w8, [sp, #0x2f]
00000000002aa47c	sxtb	w9, w8
00000000002aa480	ldr	x10, [sp, #0x20]
00000000002aa484	cmp	w9, #0x0
00000000002aa488	csel	x8, x10, x8, lt
00000000002aa48c	cmp	x8, #0x2
00000000002aa490	b.lo	0x2aa558
00000000002aa494	add	x0, sp, #0x18
00000000002aa498	mov	w1, #0x3a
00000000002aa49c	mov	x2, #0x0
00000000002aa4a0	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000002aa4a4	cmn	x0, #0x1
00000000002aa4a8	b.eq	0x2aa558
00000000002aa4ac	add	x0, sp, #0x18
00000000002aa4b0	mov	w1, #0x3a
00000000002aa4b4	mov	x2, #0x0
00000000002aa4b8	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000002aa4bc	add	x2, x0, #0x1
00000000002aa4c0	add	x0, sp, #0x48
00000000002aa4c4	add	x1, sp, #0x18
00000000002aa4c8	add	x4, sp, #0x30
00000000002aa4cc	mov	x3, #-0x1
00000000002aa4d0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002aa4d4	add	x0, sp, #0x48
00000000002aa4d8	mov	x1, #0x0
00000000002aa4dc	bl	__ZN2cs9IsIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPi
00000000002aa4e0	mov	x23, x0
00000000002aa4e4	tbz	w0, #0x0, 0x2aa518
00000000002aa4e8	add	x8, sp, #0x30
00000000002aa4ec	add	x1, sp, #0x48
00000000002aa4f0	mov	x0, x22
00000000002aa4f4	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002aa4f8	ldrsb	w8, [sp, #0x17]
00000000002aa4fc	tbz	w8, #0x1f, 0x2aa508
00000000002aa500	ldr	x0, [sp]
00000000002aa504	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa508	ldr	q0, [sp, #0x30]
00000000002aa50c	str	q0, [sp]
00000000002aa510	ldr	x8, [sp, #0x40]
00000000002aa514	str	x8, [sp, #0x10]
00000000002aa518	ldrsb	w8, [sp, #0x5f]
00000000002aa51c	tbnz	w8, #0x1f, 0x2aa54c
00000000002aa520	cbz	w23, 0x2aa558
00000000002aa524	ldrb	w8, [sp, #0x17]
00000000002aa528	sxtb	w9, w8
00000000002aa52c	ldp	x10, x11, [sp]
00000000002aa530	cmp	w9, #0x0
00000000002aa534	csel	x1, x10, x25, lt
00000000002aa538	b	0x2aa56c
00000000002aa53c	mov	x0, x19
00000000002aa540	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002aa544	mov	x26, #0x0
00000000002aa548	b	0x2aa5a4
00000000002aa54c	ldr	x0, [sp, #0x48]
00000000002aa550	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa554	cbnz	w23, 0x2aa524
00000000002aa558	ldrb	w8, [sp, #0x2f]
00000000002aa55c	sxtb	w9, w8
00000000002aa560	ldp	x10, x11, [sp, #0x18]
00000000002aa564	cmp	w9, #0x0
00000000002aa568	csel	x1, x10, x27, lt
00000000002aa56c	csel	x2, x11, x8, lt
00000000002aa570	mov	x0, x19
00000000002aa574	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002aa578	add	x0, sp, #0x18
00000000002aa57c	mov	x1, x21
00000000002aa580	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002aa584	ldrsb	w8, [sp, #0x17]
00000000002aa588	tbz	w8, #0x1f, 0x2aa594
00000000002aa58c	ldr	x0, [sp]
00000000002aa590	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa594	mov	x0, x19
00000000002aa598	mov	w1, #0x5d
00000000002aa59c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002aa5a0	sub	x26, x26, #0x1
00000000002aa5a4	add	x24, x24, #0x1
00000000002aa5a8	b	0x2aa3e4
00000000002aa5ac	ldrsb	w8, [sp, #0x2f]
00000000002aa5b0	tbz	w8, #0x1f, 0x2aa5bc
00000000002aa5b4	ldr	x0, [sp, #0x18]
00000000002aa5b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa5bc	ldp	x29, x30, [sp, #0xb0]
00000000002aa5c0	ldp	x20, x19, [sp, #0xa0]
00000000002aa5c4	ldp	x22, x21, [sp, #0x90]
00000000002aa5c8	ldp	x24, x23, [sp, #0x80]
00000000002aa5cc	ldp	x26, x25, [sp, #0x70]
00000000002aa5d0	ldp	x28, x27, [sp, #0x60]
00000000002aa5d4	add	sp, sp, #0xc0
00000000002aa5d8	ret
00000000002aa5dc	b	0x2aa5e0
00000000002aa5e0	mov	x20, x0
00000000002aa5e4	ldrsb	w8, [sp, #0x5f]
00000000002aa5e8	tbz	w8, #0x1f, 0x2aa5fc
00000000002aa5ec	ldr	x0, [sp, #0x48]
00000000002aa5f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa5f4	b	0x2aa5fc
00000000002aa5f8	mov	x20, x0
00000000002aa5fc	ldrsb	w8, [sp, #0x17]
00000000002aa600	tbz	w8, #0x1f, 0x2aa614
00000000002aa604	ldr	x0, [sp]
00000000002aa608	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa60c	b	0x2aa614
00000000002aa610	mov	x20, x0
00000000002aa614	ldrsb	w8, [sp, #0x2f]
00000000002aa618	tbz	w8, #0x1f, 0x2aa624
00000000002aa61c	ldr	x0, [sp, #0x18]
00000000002aa620	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa624	ldrsb	w8, [x19, #0x17]
00000000002aa628	tbz	w8, #0x1f, 0x2aa634
00000000002aa62c	ldr	x0, [x19]
00000000002aa630	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa634	mov	x0, x20
00000000002aa638	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSmilesExtendedEditor::ConvertToHELMSpecificCappingGroupExtendedSmiles() const`

- **符号原名**：`__ZNK22ccSmilesExtendedEditor47ConvertToHELMSpecificCappingGroupExtendedSmilesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：136 行

```asm
00000000002a9aa4	sub	sp, sp, #0xa0
00000000002a9aa8	stp	x26, x25, [sp, #0x50]
00000000002a9aac	stp	x24, x23, [sp, #0x60]
00000000002a9ab0	stp	x22, x21, [sp, #0x70]
00000000002a9ab4	stp	x20, x19, [sp, #0x80]
00000000002a9ab8	stp	x29, x30, [sp, #0x90]
00000000002a9abc	add	x29, sp, #0x90
00000000002a9ac0	mov	x20, x0
00000000002a9ac4	mov	x19, x8
00000000002a9ac8	mov	x25, #0x0
00000000002a9acc	mov	x23, #0x0
00000000002a9ad0	stp	xzr, xzr, [x8]
00000000002a9ad4	str	xzr, [x8, #0x10]
00000000002a9ad8	add	x24, sp, #0x38
00000000002a9adc	adrp	x21, 1655 ; 0x920000
00000000002a9ae0	add	x21, x21, #0x345 ; literal pool for: "*:"
00000000002a9ae4	stp	xzr, xzr, [sp, #0x38]
00000000002a9ae8	add	x26, sp, #0x8
00000000002a9aec	adrp	x22, 1644 ; 0x915000
00000000002a9af0	add	x22, x22, #0x2f9 ; literal pool for: ""
00000000002a9af4	str	xzr, [sp, #0x48]
00000000002a9af8	ldrsb	w8, [x20, #0x17]
00000000002a9afc	tbnz	w8, #0x1f, 0x2a9b14
00000000002a9b00	and	x9, x8, #0xff
00000000002a9b04	mov	x8, x20
00000000002a9b08	cmp	x23, x9
00000000002a9b0c	b.lo	0x2a9b24
00000000002a9b10	b	0x2a9c38
00000000002a9b14	ldr	x8, [x20, #0x8]
00000000002a9b18	cmp	x23, x8
00000000002a9b1c	b.hs	0x2a9c38
00000000002a9b20	ldr	x8, [x20]
00000000002a9b24	ldrb	w8, [x8, x23]
00000000002a9b28	cmp	w8, #0x5d
00000000002a9b2c	b.eq	0x2a9b4c
00000000002a9b30	cmp	w8, #0x5b
00000000002a9b34	b.ne	0x2a9b5c
00000000002a9b38	mov	x0, x19
00000000002a9b3c	mov	w1, #0x5b
00000000002a9b40	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a9b44	add	x25, x25, #0x1
00000000002a9b48	b	0x2a9c30
00000000002a9b4c	ldrsb	w8, [sp, #0x4f]
00000000002a9b50	tbnz	w8, #0x1f, 0x2a9b70
00000000002a9b54	cbnz	w8, 0x2a9b78
00000000002a9b58	b	0x2a9c20
00000000002a9b5c	sxtb	w1, w8
00000000002a9b60	cbz	x25, 0x2a9bd4
00000000002a9b64	add	x0, sp, #0x38
00000000002a9b68	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a9b6c	b	0x2a9c30
00000000002a9b70	ldr	x8, [sp, #0x40]
00000000002a9b74	cbz	x8, 0x2a9c20
00000000002a9b78	stp	xzr, xzr, [sp, #0x20]
00000000002a9b7c	str	xzr, [sp, #0x30]
00000000002a9b80	add	x0, sp, #0x38
00000000002a9b84	add	x1, sp, #0x20
00000000002a9b88	bl	__ZN12_GLOBAL__N_149IsRGroupForHELMSpecificCappingGroupExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERS6_
00000000002a9b8c	cbz	w0, 0x2a9be4
00000000002a9b90	add	x8, sp, #0x8
00000000002a9b94	add	x1, sp, #0x20
00000000002a9b98	mov	x0, x21
00000000002a9b9c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002a9ba0	ldrb	w8, [sp, #0x1f]
00000000002a9ba4	sxtb	w9, w8
00000000002a9ba8	ldp	x10, x11, [sp, #0x8]
00000000002a9bac	cmp	w9, #0x0
00000000002a9bb0	csel	x1, x10, x26, lt
00000000002a9bb4	csel	x2, x11, x8, lt
00000000002a9bb8	mov	x0, x19
00000000002a9bbc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002a9bc0	ldrsb	w8, [sp, #0x1f]
00000000002a9bc4	tbz	w8, #0x1f, 0x2a9c04
00000000002a9bc8	ldr	x0, [sp, #0x8]
00000000002a9bcc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9bd0	b	0x2a9c04
00000000002a9bd4	mov	x0, x19
00000000002a9bd8	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a9bdc	mov	x25, #0x0
00000000002a9be0	b	0x2a9c30
00000000002a9be4	ldrb	w8, [sp, #0x4f]
00000000002a9be8	sxtb	w9, w8
00000000002a9bec	ldp	x10, x11, [sp, #0x38]
00000000002a9bf0	cmp	w9, #0x0
00000000002a9bf4	csel	x1, x10, x24, lt
00000000002a9bf8	csel	x2, x11, x8, lt
00000000002a9bfc	mov	x0, x19
00000000002a9c00	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002a9c04	add	x0, sp, #0x38
00000000002a9c08	mov	x1, x22
00000000002a9c0c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002a9c10	ldrsb	w8, [sp, #0x37]
00000000002a9c14	tbz	w8, #0x1f, 0x2a9c20
00000000002a9c18	ldr	x0, [sp, #0x20]
00000000002a9c1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9c20	mov	x0, x19
00000000002a9c24	mov	w1, #0x5d
00000000002a9c28	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000002a9c2c	sub	x25, x25, #0x1
00000000002a9c30	add	x23, x23, #0x1
00000000002a9c34	b	0x2a9af8
00000000002a9c38	ldrsb	w8, [sp, #0x4f]
00000000002a9c3c	tbz	w8, #0x1f, 0x2a9c48
00000000002a9c40	ldr	x0, [sp, #0x38]
00000000002a9c44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9c48	ldp	x29, x30, [sp, #0x90]
00000000002a9c4c	ldp	x20, x19, [sp, #0x80]
00000000002a9c50	ldp	x22, x21, [sp, #0x70]
00000000002a9c54	ldp	x24, x23, [sp, #0x60]
00000000002a9c58	ldp	x26, x25, [sp, #0x50]
00000000002a9c5c	add	sp, sp, #0xa0
00000000002a9c60	ret
00000000002a9c64	mov	x20, x0
00000000002a9c68	ldrsb	w8, [sp, #0x1f]
00000000002a9c6c	tbz	w8, #0x1f, 0x2a9c84
00000000002a9c70	ldr	x0, [sp, #0x8]
00000000002a9c74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9c78	b	0x2a9c84
00000000002a9c7c	b	0x2a9c80
00000000002a9c80	mov	x20, x0
00000000002a9c84	ldrsb	w8, [sp, #0x37]
00000000002a9c88	tbz	w8, #0x1f, 0x2a9c9c
00000000002a9c8c	ldr	x0, [sp, #0x20]
00000000002a9c90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9c94	b	0x2a9c9c
00000000002a9c98	mov	x20, x0
00000000002a9c9c	ldrsb	w8, [sp, #0x4f]
00000000002a9ca0	tbz	w8, #0x1f, 0x2a9cac
00000000002a9ca4	ldr	x0, [sp, #0x38]
00000000002a9ca8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9cac	ldrsb	w8, [x19, #0x17]
00000000002a9cb0	tbz	w8, #0x1f, 0x2a9cbc
00000000002a9cb4	ldr	x0, [x19]
00000000002a9cb8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a9cbc	mov	x0, x20
00000000002a9cc0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccSmilesExtendedEditor::ccSmilesExtendedEditor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22ccSmilesExtendedEditorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000002a9600	stp	x20, x19, [sp, #-0x20]!
00000000002a9604	stp	x29, x30, [sp, #0x10]
00000000002a9608	add	x29, sp, #0x10
00000000002a960c	mov	x19, x0
00000000002a9610	ldrsb	w8, [x1, #0x17]
00000000002a9614	tbnz	w8, #0x1f, 0x2a962c
00000000002a9618	ldr	q0, [x1]
00000000002a961c	ldr	x8, [x1, #0x10]
00000000002a9620	str	x8, [x19, #0x10]
00000000002a9624	str	q0, [x19]
00000000002a9628	b	0x2a963c
00000000002a962c	ldp	x8, x2, [x1]
00000000002a9630	mov	x0, x19
00000000002a9634	mov	x1, x8
00000000002a9638	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002a963c	mov	x0, x19
00000000002a9640	ldp	x29, x30, [sp, #0x10]
00000000002a9644	ldp	x20, x19, [sp], #0x20
00000000002a9648	ret
```

### `ccSmilesExtendedEditor::ccSmilesExtendedEditor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN22ccSmilesExtendedEditorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000002a964c	stp	x20, x19, [sp, #-0x20]!
00000000002a9650	stp	x29, x30, [sp, #0x10]
00000000002a9654	add	x29, sp, #0x10
00000000002a9658	mov	x19, x0
00000000002a965c	ldrsb	w8, [x1, #0x17]
00000000002a9660	tbnz	w8, #0x1f, 0x2a9678
00000000002a9664	ldr	q0, [x1]
00000000002a9668	ldr	x8, [x1, #0x10]
00000000002a966c	str	x8, [x19, #0x10]
00000000002a9670	str	q0, [x19]
00000000002a9674	b	0x2a9688
00000000002a9678	ldp	x8, x2, [x1]
00000000002a967c	mov	x0, x19
00000000002a9680	mov	x1, x8
00000000002a9684	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002a9688	mov	x0, x19
00000000002a968c	ldp	x29, x30, [sp, #0x10]
00000000002a9690	ldp	x20, x19, [sp], #0x20
00000000002a9694	ret
```

