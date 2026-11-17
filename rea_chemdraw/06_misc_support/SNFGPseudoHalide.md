# 类反汇编规范：`SNFGPseudoHalide`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGPseudoHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 134 | Complex |
| `SNFGPseudoHalide::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 383 | Complex |
| `SNFGPseudoHalide::~SNFGPseudoHalide()` | 1 | Trivial/Inline |
| `SNFGPseudoHalide::~SNFGPseudoHalide()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGPseudoHalide::GetSuffixSecondWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK16SNFGPseudoHalide19GetSuffixSecondWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：383 行

```asm
000000000066a9ec	sub	sp, sp, #0xe0
000000000066a9f0	stp	x28, x27, [sp, #0x80]
000000000066a9f4	stp	x26, x25, [sp, #0x90]
000000000066a9f8	stp	x24, x23, [sp, #0xa0]
000000000066a9fc	stp	x22, x21, [sp, #0xb0]
000000000066aa00	stp	x20, x19, [sp, #0xc0]
000000000066aa04	stp	x29, x30, [sp, #0xd0]
000000000066aa08	add	x29, sp, #0xd0
000000000066aa0c	mov	x19, x2
000000000066aa10	mov	x0, x1
000000000066aa14	str	x8, [sp, #0x8]
000000000066aa18	ldr	x8, [x1]
000000000066aa1c	ldr	x8, [x8, #0x20]
000000000066aa20	blr	x8
000000000066aa24	add	x8, sp, #0x60
000000000066aa28	add	x8, x8, #0x8
000000000066aa2c	stp	xzr, xzr, [sp, #0x68]
000000000066aa30	str	x8, [sp]
000000000066aa34	str	x8, [sp, #0x60]
000000000066aa38	ldp	x8, x9, [x19]
000000000066aa3c	str	x19, [sp, #0x10]
000000000066aa40	cmp	x9, x8
000000000066aa44	b.eq	0x66add0
000000000066aa48	mov	x21, x0
000000000066aa4c	mov	x24, #0x0
000000000066aa50	adrp	x22, 719 ; 0x939000
000000000066aa54	add	x22, x22, #0xde4 ; literal pool for: "cyanide"
000000000066aa58	adrp	x23, 826 ; 0x9a4000
000000000066aa5c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000066aa60	add	x28, sp, #0x30
000000000066aa64	adrp	x27, 713 ; 0x933000
000000000066aa68	add	x27, x27, #0xdd0 ; literal pool for: "azide"
000000000066aa6c	mov	w19, #0x0
000000000066aa70	mov	w9, #0x68
000000000066aa74	madd	x8, x24, x9, x8
000000000066aa78	ldr	w9, [x8, #0x8]
000000000066aa7c	str	w9, [sp, #0x5c]
000000000066aa80	add	x26, x8, #0x10
000000000066aa84	str	w19, [sp, #0x58]
000000000066aa88	add	x1, sp, #0x5c
000000000066aa8c	mov	x0, x21
000000000066aa90	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000066aa94	cmp	w19, w0
000000000066aa98	b.ge	0x66ada0
000000000066aa9c	add	x1, sp, #0x5c
000000000066aaa0	add	x2, sp, #0x58
000000000066aaa4	mov	x0, x21
000000000066aaa8	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000066aaac	mov	x1, x0
000000000066aab0	str	w1, [sp, #0x54]
000000000066aab4	mov	x0, x26
000000000066aab8	bl	__ZNK5ccSet5IsMemEi
000000000066aabc	tbz	w0, #0x0, 0x66acc8
000000000066aac0	add	x1, sp, #0x54
000000000066aac4	add	x2, sp, #0x5c
000000000066aac8	mov	x0, x21
000000000066aacc	mov	x3, x26
000000000066aad0	bl	__Z11ccOtherAtomRK10ccMoleculeRKiS3_PK5ccSet
000000000066aad4	str	w0, [sp, #0x50]
000000000066aad8	cmn	w0, #0x1
000000000066aadc	b.eq	0x66aafc
000000000066aae0	add	x1, sp, #0x50
000000000066aae4	add	x2, sp, #0x54
000000000066aae8	mov	x0, x21
000000000066aaec	mov	x3, x26
000000000066aaf0	bl	__Z11ccOtherAtomRK10ccMoleculeRKiS3_PK5ccSet
000000000066aaf4	mov	x25, x0
000000000066aaf8	b	0x66ab00
000000000066aafc	mov	w25, #-0x1
000000000066ab00	add	x1, sp, #0x5c
000000000066ab04	add	x2, sp, #0x58
000000000066ab08	mov	x0, x21
000000000066ab0c	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
000000000066ab10	mov	x1, x0
000000000066ab14	ldr	x8, [x21]
000000000066ab18	ldr	x8, [x8, #0x1a8]
000000000066ab1c	mov	x0, x21
000000000066ab20	blr	x8
000000000066ab24	ldr	w1, [sp, #0x54]
000000000066ab28	ldr	x8, [x21]
000000000066ab2c	ldr	x8, [x8, #0x198]
000000000066ab30	mov	x0, x21
000000000066ab34	blr	x8
000000000066ab38	ldr	w20, [x0, #0x14]
000000000066ab3c	ldr	w1, [sp, #0x50]
000000000066ab40	cmn	w1, #0x1
000000000066ab44	b.eq	0x66ab60
000000000066ab48	ldr	x8, [x21]
000000000066ab4c	ldr	x8, [x8, #0x198]
000000000066ab50	mov	x0, x21
000000000066ab54	blr	x8
000000000066ab58	ldr	w19, [x0, #0x14]
000000000066ab5c	b	0x66ab64
000000000066ab60	mov	w19, #0x0
000000000066ab64	cmn	w25, #0x1
000000000066ab68	b.eq	0x66abd4
000000000066ab6c	ldr	x8, [x21]
000000000066ab70	ldr	x8, [x8, #0x198]
000000000066ab74	mov	x0, x21
000000000066ab78	mov	x1, x25
000000000066ab7c	blr	x8
000000000066ab80	ldr	w8, [x0, #0x14]
000000000066ab84	cmp	w19, #0x7
000000000066ab88	cset	w10, eq
000000000066ab8c	cmp	w20, #0x7
000000000066ab90	cset	w9, eq
000000000066ab94	b.ne	0x66abe8
000000000066ab98	cmp	w19, #0x7
000000000066ab9c	b.ne	0x66abe8
000000000066aba0	cmp	w8, #0x7
000000000066aba4	b.ne	0x66abe8
000000000066aba8	add	x0, sp, #0x30
000000000066abac	mov	x1, x27
000000000066abb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066abb4	str	x28, [sp, #0x18]
000000000066abb8	add	x0, sp, #0x60
000000000066abbc	add	x1, sp, #0x30
000000000066abc0	add	x3, sp, #0x18
000000000066abc4	sub	x4, x29, #0x58
000000000066abc8	mov	x2, x23
000000000066abcc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000066abd0	b	0x66acac
000000000066abd4	mov	w8, #0x0
000000000066abd8	cmp	w20, #0x7
000000000066abdc	cset	w9, eq
000000000066abe0	cmp	w19, #0x7
000000000066abe4	cset	w10, eq
000000000066abe8	cmp	w20, #0x6
000000000066abec	b.ne	0x66ac24
000000000066abf0	cbz	w10, 0x66ac24
000000000066abf4	cbnz	w8, 0x66ac24
000000000066abf8	add	x0, sp, #0x30
000000000066abfc	mov	x1, x22
000000000066ac00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066ac04	str	x28, [sp, #0x18]
000000000066ac08	add	x0, sp, #0x60
000000000066ac0c	add	x1, sp, #0x30
000000000066ac10	add	x3, sp, #0x18
000000000066ac14	sub	x4, x29, #0x58
000000000066ac18	mov	x2, x23
000000000066ac1c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000066ac20	b	0x66acac
000000000066ac24	cmp	w19, #0x6
000000000066ac28	cset	w10, eq
000000000066ac2c	and	w9, w9, w10
000000000066ac30	cmp	w9, #0x1
000000000066ac34	ccmp	w8, #0x0, #0x0, eq
000000000066ac38	b.eq	0x66ac80
000000000066ac3c	cmp	w8, #0x8
000000000066ac40	cset	w10, eq
000000000066ac44	and	w10, w9, w10
000000000066ac48	cmp	w10, #0x1
000000000066ac4c	b.ne	0x66acd4
000000000066ac50	add	x0, sp, #0x30
000000000066ac54	adrp	x1, 720 ; 0x93a000
000000000066ac58	add	x1, x1, #0x115 ; literal pool for: "isocyanate"
000000000066ac5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066ac60	str	x28, [sp, #0x18]
000000000066ac64	add	x0, sp, #0x60
000000000066ac68	add	x1, sp, #0x30
000000000066ac6c	add	x3, sp, #0x18
000000000066ac70	sub	x4, x29, #0x58
000000000066ac74	mov	x2, x23
000000000066ac78	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000066ac7c	b	0x66acac
000000000066ac80	add	x0, sp, #0x30
000000000066ac84	adrp	x1, 720 ; 0x93a000
000000000066ac88	add	x1, x1, #0x10a ; literal pool for: "isocyanide"
000000000066ac8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066ac90	str	x28, [sp, #0x18]
000000000066ac94	add	x0, sp, #0x60
000000000066ac98	add	x1, sp, #0x30
000000000066ac9c	add	x3, sp, #0x18
000000000066aca0	sub	x4, x29, #0x58
000000000066aca4	mov	x2, x23
000000000066aca8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000066acac	ldr	w8, [x0, #0x38]
000000000066acb0	add	w8, w8, #0x1
000000000066acb4	str	w8, [x0, #0x38]
000000000066acb8	ldrsb	w8, [sp, #0x47]
000000000066acbc	tbz	w8, #0x1f, 0x66acc8
000000000066acc0	ldr	x0, [sp, #0x30]
000000000066acc4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066acc8	ldr	w8, [sp, #0x58]
000000000066accc	add	w19, w8, #0x1
000000000066acd0	b	0x66aa84
000000000066acd4	cmp	w8, #0x10
000000000066acd8	cset	w10, eq
000000000066acdc	and	w10, w9, w10
000000000066ace0	cmp	w10, #0x1
000000000066ace4	b.ne	0x66ad18
000000000066ace8	add	x0, sp, #0x30
000000000066acec	adrp	x1, 720 ; 0x93a000
000000000066acf0	add	x1, x1, #0x120 ; literal pool for: "isothiocyanate"
000000000066acf4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066acf8	str	x28, [sp, #0x18]
000000000066acfc	add	x0, sp, #0x60
000000000066ad00	add	x1, sp, #0x30
000000000066ad04	add	x3, sp, #0x18
000000000066ad08	sub	x4, x29, #0x58
000000000066ad0c	mov	x2, x23
000000000066ad10	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000066ad14	b	0x66acac
000000000066ad18	cmp	w8, #0x22
000000000066ad1c	cset	w10, eq
000000000066ad20	and	w10, w9, w10
000000000066ad24	cmp	w10, #0x1
000000000066ad28	b.ne	0x66ad5c
000000000066ad2c	add	x0, sp, #0x30
000000000066ad30	adrp	x1, 720 ; 0x93a000
000000000066ad34	add	x1, x1, #0x12f ; literal pool for: "isoselenocyanate"
000000000066ad38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066ad3c	str	x28, [sp, #0x18]
000000000066ad40	add	x0, sp, #0x60
000000000066ad44	add	x1, sp, #0x30
000000000066ad48	add	x3, sp, #0x18
000000000066ad4c	sub	x4, x29, #0x58
000000000066ad50	mov	x2, x23
000000000066ad54	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000066ad58	b	0x66acac
000000000066ad5c	cmp	w8, #0x34
000000000066ad60	cset	w8, eq
000000000066ad64	and	w8, w9, w8
000000000066ad68	cmp	w8, #0x1
000000000066ad6c	b.ne	0x66acc8
000000000066ad70	add	x0, sp, #0x30
000000000066ad74	adrp	x1, 720 ; 0x93a000
000000000066ad78	add	x1, x1, #0x140 ; literal pool for: "isotellurocyanate"
000000000066ad7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066ad80	str	x28, [sp, #0x18]
000000000066ad84	add	x0, sp, #0x60
000000000066ad88	add	x1, sp, #0x30
000000000066ad8c	add	x3, sp, #0x18
000000000066ad90	sub	x4, x29, #0x58
000000000066ad94	mov	x2, x23
000000000066ad98	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000066ad9c	b	0x66acac
000000000066ada0	add	x24, x24, #0x1
000000000066ada4	ldr	x8, [sp, #0x10]
000000000066ada8	ldp	x8, x9, [x8]
000000000066adac	sub	x9, x9, x8
000000000066adb0	asr	x9, x9, #3
000000000066adb4	mov	x10, #0x4ec5
000000000066adb8	movk	x10, #0xc4ec, lsl #16
000000000066adbc	movk	x10, #0xec4e, lsl #32
000000000066adc0	movk	x10, #0x4ec4, lsl #48
000000000066adc4	mul	x9, x9, x10
000000000066adc8	cmp	x9, x24
000000000066adcc	b.hi	0x66aa6c
000000000066add0	adrp	x1, 683 ; 0x915000
; ... (truncated 133 instructions)
```

### `SNFGPseudoHalide::GetSuffixFirstWord(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const`

- **符号原名**：`__ZNK16SNFGPseudoHalide18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
000000000066a14c	sub	sp, sp, #0x150
000000000066a150	stp	x26, x25, [sp, #0x100]
000000000066a154	stp	x24, x23, [sp, #0x110]
000000000066a158	stp	x22, x21, [sp, #0x120]
000000000066a15c	stp	x20, x19, [sp, #0x130]
000000000066a160	stp	x29, x30, [sp, #0x140]
000000000066a164	add	x29, sp, #0x140
000000000066a168	mov	x20, x2
000000000066a16c	mov	x21, x1
000000000066a170	mov	x22, x0
000000000066a174	mov	x19, x8
000000000066a178	ldr	x8, [x1]
000000000066a17c	ldr	x8, [x8, #0x20]
000000000066a180	mov	x0, x1
000000000066a184	blr	x8
000000000066a188	mov	x23, x0
000000000066a18c	ldr	x25, [x20]
000000000066a190	ldr	w24, [x25, #0x8]
000000000066a194	add	x3, x25, #0x10
000000000066a198	add	x0, sp, #0x18
000000000066a19c	mov	x1, x23
000000000066a1a0	mov	x2, x24
000000000066a1a4	mov	x4, #0x0
000000000066a1a8	mov	w5, #0x1
000000000066a1ac	bl	__ZN10AcidRankerC2ERK10ccMoleculeiRK5ccSetPK12SNQueryMatchb
000000000066a1b0	bl	__Z11csGetPTablev
000000000066a1b4	ldr	x8, [x23]
000000000066a1b8	ldr	x8, [x8, #0x198]
000000000066a1bc	mov	x0, x23
000000000066a1c0	mov	x1, x24
000000000066a1c4	blr	x8
000000000066a1c8	ldr	w8, [x0, #0x14]
000000000066a1cc	cmp	w8, #0x34
000000000066a1d0	mov	w9, #0x1
000000000066a1d4	lsl	x9, x9, x8
000000000066a1d8	mov	x10, #0x100
000000000066a1dc	movk	x10, #0x1, lsl #16
000000000066a1e0	movk	x10, #0x4, lsl #32
000000000066a1e4	movk	x10, #0x10, lsl #48
000000000066a1e8	and	x9, x9, x10
000000000066a1ec	ccmp	x9, #0x0, #0x4, ls
000000000066a1f0	b.ne	0x66a1fc
000000000066a1f4	cmp	w8, #0x54
000000000066a1f8	b.ne	0x66a254
000000000066a1fc	ldr	w8, [sp, #0x44]
000000000066a200	ldp	w9, w10, [sp, #0x64]
000000000066a204	add	w8, w9, w8
000000000066a208	add	w8, w8, w10
000000000066a20c	cmp	w8, #0x2
000000000066a210	b.ne	0x66a254
000000000066a214	ldp	w9, w8, [sp, #0x54]
000000000066a218	add	w8, w9, w8
000000000066a21c	cmp	w8, #0x2
000000000066a220	b.ne	0x66a254
000000000066a224	ldr	x8, [x22]
000000000066a228	ldr	x9, [x8, #0x148]
000000000066a22c	mov	x8, sp
000000000066a230	mov	x0, x22
000000000066a234	mov	x1, x21
000000000066a238	mov	x2, x20
000000000066a23c	blr	x9
000000000066a240	adrp	x1, 690 ; 0x91c000
000000000066a244	add	x1, x1, #0x24a ; literal pool for: "yl"
000000000066a248	mov	x0, sp
000000000066a24c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000066a250	b	0x66a2c4
000000000066a254	ldr	w1, [x25, #0x8]
000000000066a258	ldr	x8, [x23]
000000000066a25c	ldr	x8, [x8, #0x198]
000000000066a260	mov	x0, x23
000000000066a264	blr	x8
000000000066a268	ldr	w8, [x0, #0x14]
000000000066a26c	cmp	w8, #0xf
000000000066a270	b.ne	0x66a2f0
000000000066a274	ldr	w8, [sp, #0x44]
000000000066a278	ldp	w9, w10, [sp, #0x64]
000000000066a27c	add	w8, w9, w8
000000000066a280	add	w8, w8, w10
000000000066a284	cmp	w8, #0x1
000000000066a288	b.ne	0x66a2f0
000000000066a28c	ldr	w8, [sp, #0x54]
000000000066a290	cmp	w8, #0x3
000000000066a294	b.ne	0x66a2f0
000000000066a298	ldr	x8, [x22]
000000000066a29c	ldr	x9, [x8, #0x148]
000000000066a2a0	mov	x8, sp
000000000066a2a4	mov	x0, x22
000000000066a2a8	mov	x1, x21
000000000066a2ac	mov	x2, x20
000000000066a2b0	blr	x9
000000000066a2b4	adrp	x1, 690 ; 0x91c000
000000000066a2b8	add	x1, x1, #0x24a ; literal pool for: "yl"
000000000066a2bc	mov	x0, sp
000000000066a2c0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000066a2c4	ldr	q0, [x0]
000000000066a2c8	ldr	x8, [x0, #0x10]
000000000066a2cc	str	x8, [x19, #0x10]
000000000066a2d0	str	q0, [x19]
000000000066a2d4	stp	xzr, xzr, [x0, #0x8]
000000000066a2d8	str	xzr, [x0]
000000000066a2dc	ldrsb	w8, [sp, #0x17]
000000000066a2e0	tbz	w8, #0x1f, 0x66a300
000000000066a2e4	ldr	x0, [sp]
000000000066a2e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a2ec	b	0x66a300
000000000066a2f0	mov	x8, x19
000000000066a2f4	mov	x1, x21
000000000066a2f8	mov	x2, x20
000000000066a2fc	bl	__ZNK24SNFGCarboxylicAcidHalide18GetSuffixFirstWordERK13SNNamedObjectRKNSt3__16vectorI22SNFunctionalGroupMatchNS3_9allocatorIS5_EEEE
000000000066a300	add	x8, sp, #0x18
000000000066a304	add	x0, x8, #0x90
000000000066a308	bl	__ZN5ccSetD1Ev
000000000066a30c	ldp	x29, x30, [sp, #0x140]
000000000066a310	ldp	x20, x19, [sp, #0x130]
000000000066a314	ldp	x22, x21, [sp, #0x120]
000000000066a318	ldp	x24, x23, [sp, #0x110]
000000000066a31c	ldp	x26, x25, [sp, #0x100]
000000000066a320	add	sp, sp, #0x150
000000000066a324	ret
000000000066a328	b	0x66a330
000000000066a32c	b	0x66a34c
000000000066a330	mov	x19, x0
000000000066a334	ldrsb	w8, [sp, #0x17]
000000000066a338	tbz	w8, #0x1f, 0x66a350
000000000066a33c	ldr	x0, [sp]
000000000066a340	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066a344	b	0x66a350
000000000066a348	b	0x66a34c
000000000066a34c	mov	x19, x0
000000000066a350	add	x8, sp, #0x18
000000000066a354	add	x0, x8, #0x90
000000000066a358	bl	__ZN5ccSetD1Ev
000000000066a35c	mov	x0, x19
000000000066a360	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

