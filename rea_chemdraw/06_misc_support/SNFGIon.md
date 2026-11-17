# 类反汇编规范：`SNFGIon`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNFGIon::GetName(SNNamedObject const&) const` | 23 | Medium |
| `SNFGIon::GetName(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 339 | Complex |
| `SNFGIon::AddChargeSuffix(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccSet const&, ccSet const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 487 | Complex |
| `SNFGIon::GetFunctionalLocants(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 22 | Medium |
| `SNFGIon::UseFunctionalLocants(SNNamedObject const&, std::__1::multimap<SNLocant, SNFunctionalGroupMatch, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, SNFunctionalGroupMatch>>> const&) const` | 27 | Medium |
| `SNFGIon::~SNFGIon()` | 1 | Trivial/Inline |
| `SNFGIon::~SNFGIon()` | 1 | Trivial/Inline |
| `SNFGIon::IsIon() const` | 2 | Trivial/Inline |
| `SNFGIon::UseMultipliers() const` | 2 | Trivial/Inline |
| `SNFGIon::AllowsEmptySet() const` | 2 | Trivial/Inline |
| `SNFGIon::GetSubstituentName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 1 | Trivial/Inline |
| `SNFGIon::GetParentSuffixName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 1 | Trivial/Inline |
| `SNFGIon::GetSubstituentBaseName(SNNamedObject const&, std::__1::vector<SNFunctionalGroupMatch, std::__1::allocator<SNFunctionalGroupMatch>> const&) const` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNFGIon::AddChargeSuffix(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccSet const&, ccSet const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK7SNFGIon15AddChargeSuffixERK13SNNamedObjectRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESA_RK5ccSetSD_RKS9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：487 行

```asm
000000000066c9c0	sub	sp, sp, #0x190
000000000066c9c4	stp	x28, x27, [sp, #0x130]
000000000066c9c8	stp	x26, x25, [sp, #0x140]
000000000066c9cc	stp	x24, x23, [sp, #0x150]
000000000066c9d0	stp	x22, x21, [sp, #0x160]
000000000066c9d4	stp	x20, x19, [sp, #0x170]
000000000066c9d8	stp	x29, x30, [sp, #0x180]
000000000066c9dc	add	x29, sp, #0x180
000000000066c9e0	ldr	w8, [x5, #0x50]
000000000066c9e4	cmn	w8, #0x1
000000000066c9e8	b.eq	0x66d04c
000000000066c9ec	mov	x23, x1
000000000066c9f0	stp	x2, x4, [sp, #0x10]
000000000066c9f4	stp	x3, x6, [sp]
000000000066c9f8	add	x9, sp, #0xa0
000000000066c9fc	sub	x8, x29, #0x80
000000000066ca00	stp	xzr, xzr, [x9, #0x68]
000000000066ca04	add	x21, x8, #0x8
000000000066ca08	str	x21, [x9, #0x60]
000000000066ca0c	mov	x20, x5
000000000066ca10	mov	x0, x5
000000000066ca14	mov	w1, #-0x1
000000000066ca18	bl	__ZNK5ccSet7NextMemEi
000000000066ca1c	add	x9, sp, #0xa0
000000000066ca20	add	x25, x9, #0x10
000000000066ca24	add	x8, x23, #0x260
000000000066ca28	str	x8, [sp, #0x20]
000000000066ca2c	add	x8, sp, #0x48
000000000066ca30	add	x26, x8, #0x10
000000000066ca34	add	x27, x9, #0x28
000000000066ca38	add	x28, x8, #0x28
000000000066ca3c	add	x22, x9, #0x40
000000000066ca40	add	x24, x8, #0x40
000000000066ca44	adrp	x19, 824 ; 0x9a4000
000000000066ca48	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000066ca4c	stur	w0, [x29, #-0x64]
000000000066ca50	cmn	w0, #0x1
000000000066ca54	b.eq	0x66cbb4
000000000066ca58	movi.2d	v0, #0xffffffffffffffff
000000000066ca5c	str	d0, [sp, #0xa0]
000000000066ca60	mov	w8, #-0x1
000000000066ca64	str	w8, [sp, #0xa8]
000000000066ca68	movi.2d	v0, #0000000000000000
000000000066ca6c	stp	q0, q0, [x25]
000000000066ca70	stp	q0, q0, [x25, #0x20]
000000000066ca74	str	xzr, [x25, #0x40]
000000000066ca78	ldr	x8, [x23, #0x258]
000000000066ca7c	cmp	x8, #0x0
000000000066ca80	ldr	x9, [sp, #0x20]
000000000066ca84	csel	x8, x9, x8, eq
000000000066ca88	ldr	x9, [x8, #0x558]
000000000066ca8c	ldr	x8, [x8, #0x550]
000000000066ca90	sub	x8, x9, x8
000000000066ca94	lsr	x8, x8, #3
000000000066ca98	cmp	w8, #0x1
000000000066ca9c	b.lt	0x66caec
000000000066caa0	add	x8, sp, #0x48
000000000066caa4	sub	x1, x29, #0x64
000000000066caa8	mov	x0, x23
000000000066caac	mov	w2, #0x1
000000000066cab0	bl	__ZNK13SNNamedObject19GetParentAtomLocantERKib
000000000066cab4	ldr	x8, [sp, #0x48]
000000000066cab8	str	x8, [sp, #0xa0]
000000000066cabc	ldr	w8, [sp, #0x50]
000000000066cac0	str	w8, [sp, #0xa8]
000000000066cac4	mov	x0, x25
000000000066cac8	mov	x1, x26
000000000066cacc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000066cad0	mov	x0, x27
000000000066cad4	mov	x1, x28
000000000066cad8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000066cadc	mov	x0, x22
000000000066cae0	mov	x1, x24
000000000066cae4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000066cae8	b	0x66cb30
000000000066caec	add	x8, sp, #0x48
000000000066caf0	sub	x1, x29, #0x64
000000000066caf4	mov	x0, x23
000000000066caf8	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
000000000066cafc	ldr	x8, [sp, #0x48]
000000000066cb00	str	x8, [sp, #0xa0]
000000000066cb04	ldr	w8, [sp, #0x50]
000000000066cb08	str	w8, [sp, #0xa8]
000000000066cb0c	mov	x0, x25
000000000066cb10	mov	x1, x26
000000000066cb14	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000066cb18	mov	x0, x27
000000000066cb1c	mov	x1, x28
000000000066cb20	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000066cb24	mov	x0, x22
000000000066cb28	mov	x1, x24
000000000066cb2c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000066cb30	add	x0, sp, #0x48
000000000066cb34	bl	__ZN8SNLocantD2Ev
000000000066cb38	sub	x0, x29, #0x80
000000000066cb3c	add	x1, sp, #0xa0
000000000066cb40	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE4findIS2_EENS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEERKT_
000000000066cb44	add	x8, sp, #0xa0
000000000066cb48	cmp	x21, x0
000000000066cb4c	b.eq	0x66cb78
000000000066cb50	str	x8, [sp, #0x48]
000000000066cb54	sub	x0, x29, #0x80
000000000066cb58	add	x1, sp, #0xa0
000000000066cb5c	add	x3, sp, #0x48
000000000066cb60	add	x4, sp, #0x30
000000000066cb64	mov	x2, x19
000000000066cb68	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000066cb6c	ldr	w8, [x0, #0x78]
000000000066cb70	add	w8, w8, #0x1
000000000066cb74	b	0x66cb98
000000000066cb78	str	x8, [sp, #0x48]
000000000066cb7c	sub	x0, x29, #0x80
000000000066cb80	add	x1, sp, #0xa0
000000000066cb84	add	x3, sp, #0x48
000000000066cb88	add	x4, sp, #0x30
000000000066cb8c	mov	x2, x19
000000000066cb90	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000066cb94	mov	w8, #0x1
000000000066cb98	str	w8, [x0, #0x78]
000000000066cb9c	add	x0, sp, #0xa0
000000000066cba0	bl	__ZN8SNLocantD2Ev
000000000066cba4	ldur	w1, [x29, #-0x64]
000000000066cba8	mov	x0, x20
000000000066cbac	bl	__ZNK5ccSet7NextMemEi
000000000066cbb0	b	0x66ca4c
000000000066cbb4	ldr	x8, [x23]
000000000066cbb8	ldr	x8, [x8, #0x20]
000000000066cbbc	mov	x0, x23
000000000066cbc0	add	x25, sp, #0xa0
000000000066cbc4	blr	x8
000000000066cbc8	ldr	x27, [sp, #0x18]
000000000066cbcc	mov	x19, x0
000000000066cbd0	mov	x26, x20
000000000066cbd4	mov	x0, x20
000000000066cbd8	mov	w1, #-0x1
000000000066cbdc	bl	__ZNK5ccSet7NextMemEi
000000000066cbe0	mov	x1, x0
000000000066cbe4	ldr	x8, [x19]
000000000066cbe8	ldr	x8, [x8, #0x198]
000000000066cbec	mov	x0, x19
000000000066cbf0	blr	x8
000000000066cbf4	ldr	w8, [x0, #0x14]
000000000066cbf8	cmp	w8, #0x6
000000000066cbfc	b.eq	0x66ccc4
000000000066cc00	mov	x0, x26
000000000066cc04	mov	x1, x27
000000000066cc08	bl	__ZNK5ccSeteqERKS_
000000000066cc0c	cbz	w0, 0x66ccc4
000000000066cc10	ldr	x8, [x23]
000000000066cc14	ldr	x8, [x8, #0x78]
000000000066cc18	mov	x0, x23
000000000066cc1c	blr	x8
000000000066cc20	cmp	w0, #0x2
000000000066cc24	b.ne	0x66ccc4
000000000066cc28	ldr	w0, [x27, #0x54]
000000000066cc2c	tbz	w0, #0x1f, 0x66cc3c
000000000066cc30	mov	x0, x27
000000000066cc34	bl	__ZNK5ccSet14CountTotalBitsEv
000000000066cc38	str	w0, [x27, #0x54]
000000000066cc3c	cmp	w0, #0x1
000000000066cc40	b.ne	0x66ccc4
000000000066cc44	ldr	x8, [x23, #0x258]
000000000066cc48	cmp	x8, #0x0
000000000066cc4c	ldr	x9, [sp, #0x20]
000000000066cc50	csel	x8, x9, x8, eq
000000000066cc54	add	x0, x8, #0x308
000000000066cc58	mov	w1, #-0x1
000000000066cc5c	bl	__ZNK5ccSet7NextMemEi
000000000066cc60	mov	x1, x0
000000000066cc64	ldr	x8, [x19]
000000000066cc68	ldr	x8, [x8, #0x198]
000000000066cc6c	mov	x0, x19
000000000066cc70	blr	x8
000000000066cc74	ldr	w1, [x0, #0x14]
000000000066cc78	add	x8, sp, #0xa0
000000000066cc7c	mov	x0, x19
000000000066cc80	mov	w2, #0x0
000000000066cc84	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000066cc88	ldr	x8, [x23, #0x258]
000000000066cc8c	cmp	x8, #0x0
000000000066cc90	ldr	x9, [sp, #0x20]
000000000066cc94	csel	x8, x9, x8, eq
000000000066cc98	add	x1, x8, #0x308
000000000066cc9c	add	x0, sp, #0xa0
000000000066cca0	bl	__ZNK5ccSet8ContainsERKS_
000000000066cca4	cbz	w0, 0x66ccbc
000000000066cca8	ldr	x8, [x23]
000000000066ccac	ldr	x8, [x8, #0x10]
000000000066ccb0	mov	x0, x23
000000000066ccb4	blr	x8
000000000066ccb8	tbz	w0, #0x0, 0x66ce80
000000000066ccbc	add	x0, sp, #0xa0
000000000066ccc0	bl	__ZN5ccSetD1Ev
000000000066ccc4	stp	xzr, xzr, [sp, #0x48]
000000000066ccc8	str	xzr, [sp, #0x58]
000000000066cccc	ldr	x20, [x25, #0x60]
000000000066ccd0	cmp	x20, x21
000000000066ccd4	b.eq	0x66ceb8
000000000066ccd8	adrp	x19, 683 ; 0x917000
000000000066ccdc	add	x19, x19, #0x859 ; literal pool for: ","
000000000066cce0	ldr	w8, [x20, #0x78]
000000000066cce4	cmp	w8, #0x1
000000000066cce8	b.lt	0x66cd4c
000000000066ccec	add	x22, x20, #0x20
000000000066ccf0	add	w24, w8, #0x1
000000000066ccf4	ldrb	w8, [sp, #0x5f]
000000000066ccf8	sxtb	w9, w8
000000000066ccfc	ldr	x10, [sp, #0x50]
000000000066cd00	cmp	w9, #0x0
000000000066cd04	csel	x8, x10, x8, lt
000000000066cd08	cbz	x8, 0x66cd18
000000000066cd0c	add	x0, sp, #0x48
000000000066cd10	mov	x1, x19
000000000066cd14	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000066cd18	mov	x0, x22
000000000066cd1c	bl	__ZNK8SNLocant3GetEv
000000000066cd20	ldrb	w8, [x0, #0x17]
000000000066cd24	sxtb	w9, w8
000000000066cd28	ldp	x10, x11, [x0]
000000000066cd2c	cmp	w9, #0x0
000000000066cd30	csel	x1, x10, x0, lt
000000000066cd34	csel	x2, x11, x8, lt
000000000066cd38	add	x0, sp, #0x48
000000000066cd3c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000066cd40	sub	w24, w24, #0x1
000000000066cd44	cmp	w24, #0x1
000000000066cd48	b.gt	0x66ccf4
000000000066cd4c	ldr	x9, [x20, #0x8]
000000000066cd50	cbz	x9, 0x66cd64
000000000066cd54	mov	x8, x9
000000000066cd58	ldr	x9, [x9]
000000000066cd5c	cbnz	x9, 0x66cd54
000000000066cd60	b	0x66cd78
000000000066cd64	ldr	x8, [x20, #0x10]
000000000066cd68	ldr	x9, [x8]
000000000066cd6c	cmp	x9, x20
000000000066cd70	mov	x20, x8
000000000066cd74	b.ne	0x66cd64
000000000066cd78	mov	x20, x8
000000000066cd7c	cmp	x8, x21
000000000066cd80	b.ne	0x66cce0
000000000066cd84	ldrsb	w8, [sp, #0x5f]
000000000066cd88	tbnz	w8, #0x1f, 0x66cda0
000000000066cd8c	cmp	w8, #0x1
000000000066cd90	ldr	x20, [sp, #0x10]
000000000066cd94	b.ne	0x66ced8
000000000066cd98	add	x8, sp, #0x48
000000000066cd9c	b	0x66cdb4
000000000066cda0	ldr	x8, [sp, #0x50]
000000000066cda4	cmp	x8, #0x1
; ... (truncated 237 instructions)
```

### `SNFGIon::GetName(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK7SNFGIon7GetNameERK13SNNamedObjectRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：339 行

```asm
000000000066c474	stp	x28, x27, [sp, #-0x60]!
000000000066c478	stp	x26, x25, [sp, #0x10]
000000000066c47c	stp	x24, x23, [sp, #0x20]
000000000066c480	stp	x22, x21, [sp, #0x30]
000000000066c484	stp	x20, x19, [sp, #0x40]
000000000066c488	stp	x29, x30, [sp, #0x50]
000000000066c48c	add	x29, sp, #0x50
000000000066c490	sub	sp, sp, #0x1e0
000000000066c494	mov	x20, x2
000000000066c498	mov	x21, x1
000000000066c49c	mov	x19, x8
000000000066c4a0	stp	xzr, xzr, [x8]
000000000066c4a4	str	xzr, [x8, #0x10]
000000000066c4a8	sub	x0, x29, #0xb0
000000000066c4ac	mov	w1, #-0x1
000000000066c4b0	bl	__ZN5ccSetC1Ei
000000000066c4b4	ldr	x8, [x21]
000000000066c4b8	ldr	x8, [x8, #0x20]
000000000066c4bc	mov	x0, x21
000000000066c4c0	blr	x8
000000000066c4c4	ldr	x8, [x21, #0x258]
000000000066c4c8	add	x9, x21, #0x260
000000000066c4cc	cmp	x8, #0x0
000000000066c4d0	csel	x24, x9, x8, eq
000000000066c4d4	ldr	w8, [x24, #0x358]
000000000066c4d8	cmn	w8, #0x1
000000000066c4dc	b.eq	0x66c8e8
000000000066c4e0	mov	x23, x0
000000000066c4e4	add	x22, x24, #0x308
000000000066c4e8	ldr	w0, [x24, #0x35c]
000000000066c4ec	tbz	w0, #0x1f, 0x66c4fc
000000000066c4f0	mov	x0, x22
000000000066c4f4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000066c4f8	str	w0, [x24, #0x35c]
000000000066c4fc	cmp	w0, #0x1
000000000066c500	b.gt	0x66c530
000000000066c504	mov	x0, x22
000000000066c508	mov	w1, #-0x1
000000000066c50c	bl	__ZNK5ccSet7NextMemEi
000000000066c510	mov	x1, x0
000000000066c514	ldr	x8, [x23]
000000000066c518	ldr	x8, [x8, #0x198]
000000000066c51c	mov	x0, x23
000000000066c520	blr	x8
000000000066c524	ldr	w8, [x0, #0x14]
000000000066c528	cmp	w8, #0x6
000000000066c52c	b.ne	0x66c8e8
000000000066c530	mov	x0, x22
000000000066c534	mov	w1, #-0x1
000000000066c538	bl	__ZNK5ccSet7NextMemEi
000000000066c53c	mov	x24, x0
000000000066c540	cmn	w24, #0x1
000000000066c544	b.eq	0x66c588
000000000066c548	ldr	x8, [x23]
000000000066c54c	ldr	x8, [x8, #0x198]
000000000066c550	mov	x0, x23
000000000066c554	mov	x1, x24
000000000066c558	blr	x8
000000000066c55c	ldr	w8, [x0, #0x30]
000000000066c560	cbz	w8, 0x66c574
000000000066c564	sub	x0, x29, #0xb0
000000000066c568	mov	x1, x24
000000000066c56c	mov	w2, #0x1
000000000066c570	bl	__ZN5ccSet6SetMemEib
000000000066c574	mov	x0, x22
000000000066c578	mov	x1, x24
000000000066c57c	bl	__ZNK5ccSet7NextMemEi
000000000066c580	mov	x24, x0
000000000066c584	b	0x66c540
000000000066c588	ldur	w8, [x29, #-0x60]
000000000066c58c	cmn	w8, #0x1
000000000066c590	b.eq	0x66c8e8
000000000066c594	add	x0, sp, #0x128
000000000066c598	mov	w1, #-0x1
000000000066c59c	bl	__ZN5ccSetC1Ei
000000000066c5a0	add	x0, sp, #0xd0
000000000066c5a4	mov	w1, #-0x1
000000000066c5a8	bl	__ZN5ccSetC1Ei
000000000066c5ac	add	x0, sp, #0x78
000000000066c5b0	mov	w1, #-0x1
000000000066c5b4	bl	__ZN5ccSetC1Ei
000000000066c5b8	add	x0, sp, #0x20
000000000066c5bc	mov	w1, #-0x1
000000000066c5c0	bl	__ZN5ccSetC1Ei
000000000066c5c4	sub	x0, x29, #0xb0
000000000066c5c8	mov	w1, #-0x1
000000000066c5cc	bl	__ZNK5ccSet7NextMemEi
000000000066c5d0	mov	x24, x0
000000000066c5d4	mov	w25, #0x1
000000000066c5d8	mov	x26, #0x4040
000000000066c5dc	movk	x26, #0x1, lsl #32
000000000066c5e0	movk	x26, #0x4, lsl #48
000000000066c5e4	mov	x28, #0x2020
000000000066c5e8	movk	x28, #0x8000, lsl #16
000000000066c5ec	movk	x28, #0x2, lsl #48
000000000066c5f0	cmn	w24, #0x1
000000000066c5f4	b.eq	0x66c7d8
000000000066c5f8	ldr	x8, [x23]
000000000066c5fc	ldr	x8, [x8, #0x198]
000000000066c600	mov	x0, x23
000000000066c604	mov	x1, x24
000000000066c608	blr	x8
000000000066c60c	ldr	w27, [x0, #0x14]
000000000066c610	ldr	x8, [x23]
000000000066c614	ldr	x8, [x8, #0x198]
000000000066c618	mov	x0, x23
000000000066c61c	mov	x1, x24
000000000066c620	blr	x8
000000000066c624	ldr	w8, [x0, #0x30]
000000000066c628	cmn	w8, #0x1
000000000066c62c	b.eq	0x66c734
000000000066c630	cmp	w8, #0x1
000000000066c634	b.ne	0x66c7bc
000000000066c638	mov	x0, x23
000000000066c63c	mov	x1, x24
000000000066c640	mov	x2, #0x0
000000000066c644	bl	__Z15IsNitrogenOxideRK10ccMoleculeiPi
000000000066c648	tbnz	w0, #0x0, 0x66c7c4
000000000066c64c	bl	__Z11csGetPTablev
000000000066c650	add	x0, sp, #0xd0
000000000066c654	cmp	w27, #0x31
000000000066c658	lsl	x8, x25, x27
000000000066c65c	and	x8, x8, x28
000000000066c660	ccmp	x8, #0x0, #0x4, ls
000000000066c664	b.ne	0x66c7ac
000000000066c668	cmp	w27, #0x51
000000000066c66c	b.eq	0x66c7ac
000000000066c670	bl	__Z11csGetPTablev
000000000066c674	add	x0, sp, #0xd0
000000000066c678	cmp	w27, #0x32
000000000066c67c	lsl	x8, x25, x27
000000000066c680	and	x8, x8, x26
000000000066c684	ccmp	x8, #0x0, #0x4, ls
000000000066c688	b.ne	0x66c7ac
000000000066c68c	cmp	w27, #0x52
000000000066c690	b.eq	0x66c7ac
000000000066c694	bl	__Z11csGetPTablev
000000000066c698	add	x0, sp, #0x128
000000000066c69c	cmp	w27, #0x33
000000000066c6a0	b.hi	0x66c6bc
000000000066c6a4	lsl	x8, x25, x27
000000000066c6a8	mov	x9, #0x8080
000000000066c6ac	movk	x9, #0x2, lsl #32
000000000066c6b0	movk	x9, #0x8, lsl #48
000000000066c6b4	tst	x8, x9
000000000066c6b8	b.ne	0x66c7ac
000000000066c6bc	cmp	w27, #0x53
000000000066c6c0	b.eq	0x66c7ac
000000000066c6c4	bl	__Z11csGetPTablev
000000000066c6c8	add	x0, sp, #0x128
000000000066c6cc	cmp	w27, #0x34
000000000066c6d0	b.hi	0x66c6f0
000000000066c6d4	lsl	x8, x25, x27
000000000066c6d8	mov	x9, #0x100
000000000066c6dc	movk	x9, #0x1, lsl #16
000000000066c6e0	movk	x9, #0x4, lsl #32
000000000066c6e4	movk	x9, #0x10, lsl #48
000000000066c6e8	tst	x8, x9
000000000066c6ec	b.ne	0x66c7ac
000000000066c6f0	cmp	w27, #0x54
000000000066c6f4	b.eq	0x66c7ac
000000000066c6f8	bl	__Z11csGetPTablev
000000000066c6fc	tbz	w27, #0x0, 0x66c7c4
000000000066c700	add	x0, sp, #0x128
000000000066c704	cmp	w27, #0x35
000000000066c708	b.hi	0x66c728
000000000066c70c	lsl	x8, x25, x27
000000000066c710	mov	x9, #0x200
000000000066c714	movk	x9, #0x2, lsl #16
000000000066c718	movk	x9, #0x8, lsl #32
000000000066c71c	movk	x9, #0x20, lsl #48
000000000066c720	tst	x8, x9
000000000066c724	b.ne	0x66c7ac
000000000066c728	cmp	w27, #0x55
000000000066c72c	b.eq	0x66c7ac
000000000066c730	b	0x66c7c4
000000000066c734	bl	__Z11csGetPTablev
000000000066c738	add	x0, sp, #0x78
000000000066c73c	cmp	w27, #0x32
000000000066c740	lsl	x8, x25, x27
000000000066c744	and	x8, x8, x26
000000000066c748	ccmp	x8, #0x0, #0x4, ls
000000000066c74c	b.ne	0x66c7ac
000000000066c750	cmp	w27, #0x52
000000000066c754	b.eq	0x66c7ac
000000000066c758	bl	__Z11csGetPTablev
000000000066c75c	add	x0, sp, #0x78
000000000066c760	cmp	w27, #0x33
000000000066c764	lsl	x8, x25, x27
000000000066c768	mov	x9, #0x8080
000000000066c76c	movk	x9, #0x2, lsl #32
000000000066c770	movk	x9, #0x8, lsl #48
000000000066c774	and	x8, x8, x9
000000000066c778	ccmp	x8, #0x0, #0x4, ls
000000000066c77c	b.ne	0x66c7ac
000000000066c780	cmp	w27, #0x53
000000000066c784	b.eq	0x66c7ac
000000000066c788	bl	__Z11csGetPTablev
000000000066c78c	add	x0, sp, #0x20
000000000066c790	cmp	w27, #0x31
000000000066c794	lsl	x8, x25, x27
000000000066c798	and	x8, x8, x28
000000000066c79c	ccmp	x8, #0x0, #0x4, ls
000000000066c7a0	b.ne	0x66c7ac
000000000066c7a4	cmp	w27, #0x51
000000000066c7a8	b.ne	0x66c7c4
000000000066c7ac	mov	x1, x24
000000000066c7b0	mov	w2, #0x1
000000000066c7b4	bl	__ZN5ccSet6SetMemEib
000000000066c7b8	b	0x66c7c4
000000000066c7bc	mov	w0, #0x3f5
000000000066c7c0	bl	__Z16ThrowSNExceptioni
000000000066c7c4	sub	x0, x29, #0xb0
000000000066c7c8	mov	x1, x24
000000000066c7cc	bl	__ZNK5ccSet7NextMemEi
000000000066c7d0	mov	x24, x0
000000000066c7d4	b	0x66c5f0
000000000066c7d8	adrp	x1, 688 ; 0x91c000
000000000066c7dc	add	x1, x1, #0x25a ; literal pool for: "ium"
000000000066c7e0	add	x0, sp, #0x8
000000000066c7e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066c7e8	sub	x4, x29, #0xb0
000000000066c7ec	add	x5, sp, #0x128
000000000066c7f0	add	x6, sp, #0x8
000000000066c7f4	mov	x1, x21
000000000066c7f8	mov	x2, x19
000000000066c7fc	mov	x3, x20
000000000066c800	bl	__ZNK7SNFGIon15AddChargeSuffixERK13SNNamedObjectRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESA_RK5ccSetSD_RKS9_
000000000066c804	ldrsb	w8, [sp, #0x1f]
000000000066c808	tbz	w8, #0x1f, 0x66c814
000000000066c80c	ldr	x0, [sp, #0x8]
000000000066c810	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066c814	adrp	x1, 688 ; 0x91c000
000000000066c818	add	x1, x1, #0x316 ; literal pool for: "ylium"
000000000066c81c	add	x0, sp, #0x8
000000000066c820	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000066c824	sub	x4, x29, #0xb0
000000000066c828	add	x5, sp, #0xd0
000000000066c82c	add	x6, sp, #0x8
000000000066c830	mov	x1, x21
000000000066c834	mov	x2, x19
000000000066c838	mov	x3, x20
000000000066c83c	bl	__ZNK7SNFGIon15AddChargeSuffixERK13SNNamedObjectRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESA_RK5ccSetSD_RKS9_
000000000066c840	ldrsb	w8, [sp, #0x1f]
000000000066c844	tbz	w8, #0x1f, 0x66c850
000000000066c848	ldr	x0, [sp, #0x8]
000000000066c84c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066c850	adrp	x1, 692 ; 0x920000
000000000066c854	add	x1, x1, #0xdca ; literal pool for: "ide"
000000000066c858	add	x0, sp, #0x8
; ... (truncated 89 instructions)
```

### `SNFGIon::UseFunctionalLocants(SNNamedObject const&, std::__1::multimap<SNLocant, SNFunctionalGroupMatch, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, SNFunctionalGroupMatch>>> const&) const`

- **符号原名**：`__ZNK7SNFGIon20UseFunctionalLocantsERK13SNNamedObjectRKNSt3__18multimapI8SNLocant22SNFunctionalGroupMatchNS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S6_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000066d1b4	stp	x22, x21, [sp, #-0x30]!
000000000066d1b8	stp	x20, x19, [sp, #0x10]
000000000066d1bc	stp	x29, x30, [sp, #0x20]
000000000066d1c0	add	x29, sp, #0x20
000000000066d1c4	mov	x19, x2
000000000066d1c8	mov	x20, x1
000000000066d1cc	mov	x21, x0
000000000066d1d0	ldr	x8, [x1]
000000000066d1d4	ldr	x8, [x8, #0xe8]
000000000066d1d8	mov	x0, x1
000000000066d1dc	blr	x8
000000000066d1e0	ldr	x8, [x19, #0x10]
000000000066d1e4	cmp	w0, #0x0
000000000066d1e8	ccmp	x8, #0x0, #0x4, ne
000000000066d1ec	b.ne	0x66d20c
000000000066d1f0	mov	x0, x21
000000000066d1f4	mov	x1, x20
000000000066d1f8	mov	x2, x19
000000000066d1fc	ldp	x29, x30, [sp, #0x20]
000000000066d200	ldp	x20, x19, [sp, #0x10]
000000000066d204	ldp	x22, x21, [sp], #0x30
000000000066d208	b	__ZNK22SNFunctionalNameSyntax20UseFunctionalLocantsERK13SNNamedObjectRKNSt3__18multimapI8SNLocant22SNFunctionalGroupMatchNS3_4lessIS5_EENS3_9allocatorINS3_4pairIKS5_S6_EEEEEE
000000000066d20c	mov	w0, #0x1
000000000066d210	ldp	x29, x30, [sp, #0x20]
000000000066d214	ldp	x20, x19, [sp, #0x10]
000000000066d218	ldp	x22, x21, [sp], #0x30
000000000066d21c	ret
```

### `SNFGIon::GetName(SNNamedObject const&) const`

- **符号原名**：`__ZNK7SNFGIon7GetNameERK13SNNamedObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000066c418	sub	sp, sp, #0x40
000000000066c41c	stp	x20, x19, [sp, #0x20]
000000000066c420	stp	x29, x30, [sp, #0x30]
000000000066c424	add	x29, sp, #0x30
000000000066c428	stp	xzr, xzr, [sp, #0x8]
000000000066c42c	str	xzr, [sp, #0x18]
000000000066c430	add	x2, sp, #0x8
000000000066c434	bl	__ZNK7SNFGIon7GetNameERK13SNNamedObjectRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
000000000066c438	ldrsb	w8, [sp, #0x1f]
000000000066c43c	tbz	w8, #0x1f, 0x66c448
000000000066c440	ldr	x0, [sp, #0x8]
000000000066c444	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066c448	ldp	x29, x30, [sp, #0x30]
000000000066c44c	ldp	x20, x19, [sp, #0x20]
000000000066c450	add	sp, sp, #0x40
000000000066c454	ret
000000000066c458	mov	x19, x0
000000000066c45c	ldrsb	w8, [sp, #0x1f]
000000000066c460	tbz	w8, #0x1f, 0x66c46c
000000000066c464	ldr	x0, [sp, #0x8]
000000000066c468	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066c46c	mov	x0, x19
000000000066c470	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNFGIon::GetFunctionalLocants(SNNamedObject const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK7SNFGIon20GetFunctionalLocantsERK13SNNamedObjectRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000066d15c	sub	sp, sp, #0x40
000000000066d160	stp	x20, x19, [sp, #0x20]
000000000066d164	stp	x29, x30, [sp, #0x30]
000000000066d168	add	x29, sp, #0x30
000000000066d16c	mov	x19, x2
000000000066d170	add	x8, sp, #0x8
000000000066d174	bl	__ZNK7SNFGIon7GetNameERK13SNNamedObjectRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
000000000066d178	ldrsb	w8, [sp, #0x1f]
000000000066d17c	tbz	w8, #0x1f, 0x66d188
000000000066d180	ldr	x0, [sp, #0x8]
000000000066d184	bl	0x889280 ; symbol stub for: __ZdlPv
000000000066d188	ldrb	w8, [x19, #0x17]
000000000066d18c	sxtb	w9, w8
000000000066d190	ldr	x10, [x19, #0x8]
000000000066d194	cmp	w9, #0x0
000000000066d198	csel	x8, x10, x8, lt
000000000066d19c	cmp	x8, #0x0
000000000066d1a0	cset	w0, ne
000000000066d1a4	ldp	x29, x30, [sp, #0x30]
000000000066d1a8	ldp	x20, x19, [sp, #0x20]
000000000066d1ac	add	sp, sp, #0x40
000000000066d1b0	ret
```

