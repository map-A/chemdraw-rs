# 类反汇编规范：`NameToStructureServiceChemACX`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NameToStructureServiceChemACX::PasteFromChemACX(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const` | 720 | Complex |
| `NameToStructureServiceChemACX::GetScheme() const` | 4 | Trivial/Inline |
| `NameToStructureServiceChemACX::~NameToStructureServiceChemACX()` | 22 | Medium |
| `NameToStructureServiceChemACX::~NameToStructureServiceChemACX()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NameToStructureServiceChemACX::PasteFromChemACX(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, Page&, bool) const`

- **符号原名**：`__ZNK29NameToStructureServiceChemACX16PasteFromChemACXERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：720 行

```asm
000000000008e134	sub	sp, sp, #0x1e0
000000000008e138	stp	x28, x27, [sp, #0x190]
000000000008e13c	stp	x24, x23, [sp, #0x1a0]
000000000008e140	stp	x22, x21, [sp, #0x1b0]
000000000008e144	stp	x20, x19, [sp, #0x1c0]
000000000008e148	stp	x29, x30, [sp, #0x1d0]
000000000008e14c	add	x29, sp, #0x1d0
000000000008e150	mov	x21, x3
000000000008e154	mov	x20, x2
000000000008e158	mov	x19, x1
000000000008e15c	adrp	x8, 1516 ; 0x67a000
000000000008e160	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000008e164	ldr	x8, [x8]
000000000008e168	stur	x8, [x29, #-0x48]
000000000008e16c	mov	w0, #0xd
000000000008e170	bl	__Z18IsFeatureAvailable7Feature
000000000008e174	cbz	w0, 0x8e74c
000000000008e178	adrp	x0, 1416 ; 0x616000
000000000008e17c	add	x0, x0, #0x98f ; literal pool for: "extendN2StoChemAcx"
000000000008e180	bl	__Z11GetPrefBoolPKc
000000000008e184	tbz	w0, #0x0, 0x8e74c
000000000008e188	ldr	x20, [x20, #0x8]
000000000008e18c	adrp	x1, 1416 ; 0x616000
000000000008e190	add	x1, x1, #0x9d3 ; literal pool for: "return_fields=Substance.CSNum&struc_search_type=exact&getPrefsFromPost=true&IDENTITY=1&comp=cdns&Synonym.Name="
000000000008e194	sub	x0, x29, #0x78
000000000008e198	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008e19c	add	x22, sp, #0x98
000000000008e1a0	add	x8, sp, #0x98
000000000008e1a4	mov	x0, x19
000000000008e1a8	bl	0x574810 ; symbol stub for: __ZN7URLBase18EncodeURLComponentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000008e1ac	ldrb	w8, [sp, #0xaf]
000000000008e1b0	sxtb	w9, w8
000000000008e1b4	ldp	x10, x11, [sp, #0x98]
000000000008e1b8	cmp	w9, #0x0
000000000008e1bc	csel	x1, x10, x22, lt
000000000008e1c0	csel	x2, x11, x8, lt
000000000008e1c4	sub	x0, x29, #0x78
000000000008e1c8	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000008e1cc	ldrsb	w8, [sp, #0xaf]
000000000008e1d0	tbz	w8, #0x1f, 0x8e1dc
000000000008e1d4	ldr	x0, [sp, #0x98]
000000000008e1d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e1dc	add	x0, sp, #0x98
000000000008e1e0	bl	0x573748 ; symbol stub for: __ZN11HTTPService7RequestC1Ev
000000000008e1e4	adrp	x1, 1416 ; 0x616000
000000000008e1e8	add	x1, x1, #0xc20 ; literal pool for: "https://"
000000000008e1ec	sub	x0, x29, #0xd0
000000000008e1f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008e1f4	adrp	x1, 1416 ; 0x616000
000000000008e1f8	add	x1, x1, #0xa42 ; literal pool for: "chemacx.revvitycloud.com/chemacx/chemacx/chemacx_action.asp?dbname=chemacx&dataaction=search_no_gui"
000000000008e1fc	sub	x0, x29, #0xd0
000000000008e200	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000008e204	add	x22, sp, #0x98
000000000008e208	ldp	x23, x8, [x0]
000000000008e20c	stur	x8, [x29, #-0x60]
000000000008e210	ldur	x8, [x0, #0xf]
000000000008e214	stur	x8, [x22, #0xdf]
000000000008e218	ldrb	w24, [x0, #0x17]
000000000008e21c	stp	xzr, xzr, [x0, #0x8]
000000000008e220	str	xzr, [x0]
000000000008e224	ldrsb	w8, [sp, #0xaf]
000000000008e228	tbz	w8, #0x1f, 0x8e234
000000000008e22c	ldr	x0, [sp, #0x98]
000000000008e230	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e234	ldur	x8, [x29, #-0x60]
000000000008e238	stp	x23, x8, [sp, #0x98]
000000000008e23c	ldur	x8, [x22, #0xdf]
000000000008e240	stur	x8, [x22, #0xf]
000000000008e244	strb	w24, [sp, #0xaf]
000000000008e248	ldursb	w8, [x29, #-0xb9]
000000000008e24c	tbz	w8, #0x1f, 0x8e258
000000000008e250	ldur	x0, [x29, #-0xd0]
000000000008e254	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e258	add	x8, sp, #0x98
000000000008e25c	add	x0, x8, #0x18
000000000008e260	adrp	x1, 1416 ; 0x616000
000000000008e264	add	x1, x1, #0xaa6 ; literal pool for: "POST"
000000000008e268	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000008e26c	adrp	x1, 1415 ; 0x615000
000000000008e270	add	x1, x1, #0x75 ; literal pool for: "Content-Type"
000000000008e274	sub	x23, x29, #0xd0
000000000008e278	sub	x0, x29, #0xd0
000000000008e27c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008e280	add	x8, sp, #0x98
000000000008e284	add	x22, x8, #0x48
000000000008e288	stur	x23, [x29, #-0x60]
000000000008e28c	adrp	x2, 1516 ; 0x67a000
000000000008e290	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000008e294	sub	x1, x29, #0xd0
000000000008e298	sub	x3, x29, #0x60
000000000008e29c	add	x4, sp, #0x80
000000000008e2a0	mov	x0, x22
000000000008e2a4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000008e2a8	add	x0, x0, #0x38
000000000008e2ac	adrp	x1, 1416 ; 0x616000
000000000008e2b0	add	x1, x1, #0xaab ; literal pool for: "application/x-www-form-urlencoded"
000000000008e2b4	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000008e2b8	ldursb	w8, [x29, #-0xb9]
000000000008e2bc	tbz	w8, #0x1f, 0x8e2c8
000000000008e2c0	ldur	x0, [x29, #-0xd0]
000000000008e2c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e2c8	add	x8, sp, #0x98
000000000008e2cc	add	x0, x8, #0x30
000000000008e2d0	sub	x1, x29, #0x78
000000000008e2d4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000008e2d8	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
000000000008e2dc	ldr	x8, [x0]
000000000008e2e0	ldr	x9, [x8, #0x18]
000000000008e2e4	sub	x8, x29, #0xd0
000000000008e2e8	add	x1, sp, #0x98
000000000008e2ec	blr	x9
000000000008e2f0	ldur	w0, [x29, #-0xd0]
000000000008e2f4	bl	0x573730 ; symbol stub for: __ZN11HTTPService15Is2xxStatusCodeEi
000000000008e2f8	tbz	w0, #0x0, 0x8e798
000000000008e2fc	sub	x8, x29, #0xd0
000000000008e300	add	x23, x8, #0x38
000000000008e304	ldursb	w9, [x29, #-0x81]
000000000008e308	tbnz	w9, #0x1f, 0x8e31c
000000000008e30c	mov	x8, x23
000000000008e310	cmp	w9, #0x10
000000000008e314	b.eq	0x8e32c
000000000008e318	b	0x8e360
000000000008e31c	ldur	x8, [x29, #-0x90]
000000000008e320	cmp	x8, #0x10
000000000008e324	b.ne	0x8e360
000000000008e328	ldur	x8, [x29, #-0x98]
000000000008e32c	mov	x9, #0x6f6e
000000000008e330	movk	x9, #0x725f, lsl #16
000000000008e334	movk	x9, #0x6365, lsl #32
000000000008e338	movk	x9, #0x726f, lsl #48
000000000008e33c	ldp	x10, x8, [x8]
000000000008e340	eor	x9, x10, x9
000000000008e344	mov	x10, #0x7364
000000000008e348	movk	x10, #0x665f, lsl #16
000000000008e34c	movk	x10, #0x756f, lsl #32
000000000008e350	movk	x10, #0x646e, lsl #48
000000000008e354	eor	x8, x8, x10
000000000008e358	orr	x8, x9, x8
000000000008e35c	cbz	x8, 0x8e844
000000000008e360	mov	x0, x23
000000000008e364	mov	w1, #0x2c
000000000008e368	mov	x2, #0x0
000000000008e36c	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000008e370	cmn	x0, #0x1
000000000008e374	b.ne	0x8e7b0
000000000008e378	ldursb	w8, [x29, #-0x81]
000000000008e37c	tbnz	w8, #0x1f, 0x8e394
000000000008e380	ldr	q0, [x23]
000000000008e384	str	q0, [sp]
000000000008e388	ldr	x8, [x23, #0x10]
000000000008e38c	str	x8, [sp, #0x10]
000000000008e390	b	0x8e3b0
000000000008e394	ldp	x1, x2, [x29, #-0x98]
000000000008e398	mov	x0, sp
000000000008e39c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000008e3a0	ldursb	w8, [x29, #-0x81]
000000000008e3a4	tbz	w8, #0x1f, 0x8e3b0
000000000008e3a8	ldur	x0, [x29, #-0x98]
000000000008e3ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e3b0	ldursb	w8, [x29, #-0x99]
000000000008e3b4	tbz	w8, #0x1f, 0x8e3c0
000000000008e3b8	ldur	x0, [x29, #-0xb0]
000000000008e3bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e3c0	sub	x8, x29, #0xd0
000000000008e3c4	add	x0, x8, #0x8
000000000008e3c8	ldur	x1, [x29, #-0xc0]
000000000008e3cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000008e3d0	ldr	x1, [sp, #0xe8]
000000000008e3d4	mov	x0, x22
000000000008e3d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000008e3dc	ldrsb	w8, [sp, #0xdf]
000000000008e3e0	tbz	w8, #0x1f, 0x8e3ec
000000000008e3e4	ldr	x0, [sp, #0xc8]
000000000008e3e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e3ec	ldrsb	w8, [sp, #0xc7]
000000000008e3f0	tbz	w8, #0x1f, 0x8e3fc
000000000008e3f4	ldr	x0, [sp, #0xb0]
000000000008e3f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e3fc	ldrsb	w8, [sp, #0xaf]
000000000008e400	tbz	w8, #0x1f, 0x8e40c
000000000008e404	ldr	x0, [sp, #0x98]
000000000008e408	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e40c	ldursb	w8, [x29, #-0x61]
000000000008e410	tbz	w8, #0x1f, 0x8e41c
000000000008e414	ldur	x0, [x29, #-0x78]
000000000008e418	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e41c	adrp	x1, 1416 ; 0x616000
000000000008e420	add	x1, x1, #0xc20 ; literal pool for: "https://"
000000000008e424	sub	x0, x29, #0x78
000000000008e428	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008e42c	adrp	x1, 1416 ; 0x616000
000000000008e430	add	x1, x1, #0xade ; literal pool for: "chemacx.revvitycloud.com/chemacx/chemacx/chemacx_action.asp?dbname=chemacx&dataaction=get_structure&Table=Substance&Field=Structure&DisplayType=cdx"
000000000008e434	sub	x0, x29, #0x78
000000000008e438	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000008e43c	ldr	q0, [x0]
000000000008e440	ldr	x8, [x0, #0x10]
000000000008e444	stur	x8, [x29, #-0xc0]
000000000008e448	stur	q0, [x29, #-0xd0]
000000000008e44c	stp	xzr, xzr, [x0, #0x8]
000000000008e450	str	xzr, [x0]
000000000008e454	add	x0, sp, #0x80
000000000008e458	sub	x1, x29, #0xd0
000000000008e45c	bl	0x57445c ; symbol stub for: __ZN3URLC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000008e460	ldursb	w8, [x29, #-0xb9]
000000000008e464	tbz	w8, #0x1f, 0x8e470
000000000008e468	ldur	x0, [x29, #-0xd0]
000000000008e46c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e470	ldursb	w8, [x29, #-0x61]
000000000008e474	tbz	w8, #0x1f, 0x8e480
000000000008e478	ldur	x0, [x29, #-0x78]
000000000008e47c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e480	adrp	x1, 1416 ; 0x616000
000000000008e484	add	x1, x1, #0xb72 ; literal pool for: "StrucID"
000000000008e488	add	x0, sp, #0x98
000000000008e48c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000008e490	sub	x8, x29, #0xd0
000000000008e494	add	x0, sp, #0x80
000000000008e498	add	x1, sp, #0x98
000000000008e49c	mov	x2, sp
000000000008e4a0	bl	0x57511c ; symbol stub for: __ZNK3URL12URLWithQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000008e4a4	add	x0, sp, #0x80
000000000008e4a8	sub	x1, x29, #0xd0
000000000008e4ac	bl	0x574474 ; symbol stub for: __ZN3URLaSERKS_
000000000008e4b0	sub	x0, x29, #0xd0
000000000008e4b4	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
000000000008e4b8	ldrsb	w8, [sp, #0xaf]
000000000008e4bc	tbz	w8, #0x1f, 0x8e4c8
000000000008e4c0	ldr	x0, [sp, #0x98]
000000000008e4c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008e4c8	bl	__ZN17LocatableServiceTI11HTTPServiceE10GetServiceEv
000000000008e4cc	mov	x22, x0
000000000008e4d0	sub	x8, x29, #0x78
000000000008e4d4	add	x0, sp, #0x80
000000000008e4d8	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
000000000008e4dc	add	x0, sp, #0x98
000000000008e4e0	sub	x1, x29, #0x78
000000000008e4e4	bl	0x57373c ; symbol stub for: __ZN11HTTPService7RequestC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000008e4e8	ldr	x8, [x22]
000000000008e4ec	ldr	x9, [x8, #0x18]
000000000008e4f0	add	x23, sp, #0x98
000000000008e4f4	sub	x8, x29, #0xd0
000000000008e4f8	add	x1, sp, #0x98
000000000008e4fc	mov	x0, x22
000000000008e500	blr	x9
000000000008e504	add	x0, x23, #0x48
000000000008e508	ldr	x1, [sp, #0xe8]
000000000008e50c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000008e510	ldrsb	w8, [sp, #0xdf]
000000000008e514	tbz	w8, #0x1f, 0x8e520
000000000008e518	ldr	x0, [sp, #0xc8]
; ... (truncated 470 instructions)
```

### `NameToStructureServiceChemACX::~NameToStructureServiceChemACX()`

- **符号原名**：`__ZN29NameToStructureServiceChemACXD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000008ed68	stp	x20, x19, [sp, #-0x20]!
000000000008ed6c	stp	x29, x30, [sp, #0x10]
000000000008ed70	add	x29, sp, #0x10
000000000008ed74	mov	x19, x0
000000000008ed78	adrp	x8, 1541 ; 0x693000
000000000008ed7c	add	x8, x8, #0x1b0
000000000008ed80	add	x8, x8, #0x10
000000000008ed84	str	x8, [x0], #0x88
000000000008ed88	adrp	x8, 1541 ; 0x693000
000000000008ed8c	add	x8, x8, #0x88
000000000008ed90	add	x8, x8, #0x10
000000000008ed94	mov	x20, x19
000000000008ed98	str	x8, [x20, #0x40]!
000000000008ed9c	bl	__ZN16MacFileReferenceD1Ev
000000000008eda0	mov	x0, x20
000000000008eda4	bl	__ZN13FileInterfaceD2Ev
000000000008eda8	add	x0, x19, #0x10
000000000008edac	bl	0x5737cc ; symbol stub for: __ZN12NameToStructD1Ev
000000000008edb0	mov	x0, x19
000000000008edb4	bl	__ZN22NameToStructureServiceD2Ev
000000000008edb8	ldp	x29, x30, [sp, #0x10]
000000000008edbc	ldp	x20, x19, [sp], #0x20
000000000008edc0	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `NameToStructureServiceChemACX::~NameToStructureServiceChemACX()`

- **符号原名**：`__ZN29NameToStructureServiceChemACXD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000008ed10	stp	x20, x19, [sp, #-0x20]!
000000000008ed14	stp	x29, x30, [sp, #0x10]
000000000008ed18	add	x29, sp, #0x10
000000000008ed1c	mov	x19, x0
000000000008ed20	adrp	x8, 1541 ; 0x693000
000000000008ed24	add	x8, x8, #0x1b0
000000000008ed28	add	x8, x8, #0x10
000000000008ed2c	str	x8, [x0], #0x88
000000000008ed30	adrp	x8, 1541 ; 0x693000
000000000008ed34	add	x8, x8, #0x88
000000000008ed38	add	x8, x8, #0x10
000000000008ed3c	mov	x20, x19
000000000008ed40	str	x8, [x20, #0x40]!
000000000008ed44	bl	__ZN16MacFileReferenceD1Ev
000000000008ed48	mov	x0, x20
000000000008ed4c	bl	__ZN13FileInterfaceD2Ev
000000000008ed50	add	x0, x19, #0x10
000000000008ed54	bl	0x5737cc ; symbol stub for: __ZN12NameToStructD1Ev
000000000008ed58	mov	x0, x19
000000000008ed5c	ldp	x29, x30, [sp, #0x10]
000000000008ed60	ldp	x20, x19, [sp], #0x20
000000000008ed64	b	__ZN22NameToStructureServiceD2Ev
```

