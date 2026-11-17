# 类反汇编规范：`InChIData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `InChIData::ThrowIfTooManyAtoms()` | 67 | Complex |
| `InChIData::ReadFragment(CDXObject const*, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, std::__1::map<int, std::__1::pair<int, int>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::pair<int, int>>>>&, CDXNode const*)` | 2426 | Complex |
| `InChIData::InChIData(CDXObject const*)` | 190 | Complex |
| `InChIData::InChIData(CDXObject const*)` | 1 | Trivial/Inline |
| `InChIData::~InChIData()` | 19 | Medium |
| `InChIData::~InChIData()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `InChIData::ReadFragment(CDXObject const*, CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, std::__1::map<int, std::__1::pair<int, int>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::pair<int, int>>>>&, CDXNode const*)`

- **符号原名**：`__ZN9InChIData12ReadFragmentEPK9CDXObjectS2_RNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IPK7CDXNodeNS3_6vectorIPSE_NS7_ISI_EEEENS5_ISG_EENS7_INS8_IKSG_SK_EEEEEERNS4_IiNS8_IiiEES6_NS7_INS8_IS9_SR_EEEEEESG_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2426 行

```asm
00000000002f0194	stp	d9, d8, [sp, #-0x70]!
00000000002f0198	stp	x28, x27, [sp, #0x10]
00000000002f019c	stp	x26, x25, [sp, #0x20]
00000000002f01a0	stp	x24, x23, [sp, #0x30]
00000000002f01a4	stp	x22, x21, [sp, #0x40]
00000000002f01a8	stp	x20, x19, [sp, #0x50]
00000000002f01ac	stp	x29, x30, [sp, #0x60]
00000000002f01b0	add	x29, sp, #0x60
00000000002f01b4	sub	sp, sp, #0x260
00000000002f01b8	str	x6, [sp, #0xa0]
00000000002f01bc	adrp	x8, 1716 ; 0x9a4000
00000000002f01c0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002f01c4	ldr	x8, [x8]
00000000002f01c8	stur	x8, [x29, #-0x70]
00000000002f01cc	cbz	x2, 0x2f23bc
00000000002f01d0	mov	x19, x5
00000000002f01d4	mov	x24, x4
00000000002f01d8	mov	x20, x3
00000000002f01dc	mov	x23, x2
00000000002f01e0	mov	x21, x1
00000000002f01e4	mov	x22, x0
00000000002f01e8	add	x0, sp, #0x168
00000000002f01ec	mov	x1, x3
00000000002f01f0	bl	__ZNSt3__13mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEC2B8ue170006ERKS8_
00000000002f01f4	str	x23, [sp, #0x98]
00000000002f01f8	mov	x0, x23
00000000002f01fc	mov	w1, #0x8004
00000000002f0200	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000002f0204	mov	x26, x0
00000000002f0208	mov	x25, x1
00000000002f020c	add	x8, sp, #0x150
00000000002f0210	stp	xzr, xzr, [sp, #0x158]
00000000002f0214	add	x8, x8, #0x8
00000000002f0218	str	x8, [sp, #0xa8]
00000000002f021c	stp	xzr, x8, [sp, #0x148]
00000000002f0220	stp	xzr, xzr, [sp, #0x138]
00000000002f0224	cmp	x0, x1
00000000002f0228	b.eq	0x2f0aa8
00000000002f022c	add	x8, sp, #0x180
00000000002f0230	orr	x10, x8, #0x8
00000000002f0234	add	x11, x8, #0x10
00000000002f0238	ldr	x9, [sp, #0xa0]
00000000002f023c	add	x9, x9, #0x38
00000000002f0240	add	x8, x8, #0x68
00000000002f0244	str	x8, [sp, #0x90]
00000000002f0248	add	x8, x22, #0x40
00000000002f024c	stp	x11, x8, [sp, #0x80]
00000000002f0250	add	x8, x22, #0x50
00000000002f0254	stp	x8, x10, [sp, #0x58]
00000000002f0258	add	x8, sp, #0x138
00000000002f025c	add	x8, x8, #0x10
00000000002f0260	stp	x8, x9, [sp, #0x48]
00000000002f0264	adrp	x8, 1649 ; 0x961000
00000000002f0268	ldr	q0, [x8, #0xd40]
00000000002f026c	str	q0, [sp, #0x70]
00000000002f0270	fmov	d8, #-0.50000000
00000000002f0274	fmov	d9, #0.50000000
00000000002f0278	ldr	x0, [x26, #0x28]
00000000002f027c	cbz	x0, 0x2f0434
00000000002f0280	adrp	x1, 1765 ; 0x9d5000
00000000002f0284	add	x1, x1, #0x3e0
00000000002f0288	adrp	x2, 1742 ; 0x9be000
00000000002f028c	add	x2, x2, #0xc00
00000000002f0290	mov	x3, #0x0
00000000002f0294	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002f0298	str	x0, [sp, #0xe0]
00000000002f029c	cbz	x0, 0x2f0434
00000000002f02a0	ldr	w8, [x0, #0x8]
00000000002f02a4	str	w8, [sp, #0xb0]
00000000002f02a8	str	xzr, [sp, #0x1f0]
00000000002f02ac	movi.2d	v0, #0000000000000000
00000000002f02b0	stp	q0, q0, [sp, #0x1d0]
00000000002f02b4	stp	q0, q0, [sp, #0x1b0]
00000000002f02b8	stp	q0, q0, [sp, #0x190]
00000000002f02bc	str	q0, [sp, #0x180]
00000000002f02c0	mov	x1, #0x0
00000000002f02c4	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
00000000002f02c8	ldrsb	w8, [x0, #0x17]
00000000002f02cc	tbnz	w8, #0x1f, 0x2f02e4
00000000002f02d0	ldr	q0, [x0]
00000000002f02d4	ldr	x8, [x0, #0x10]
00000000002f02d8	str	x8, [sp, #0x130]
00000000002f02dc	str	q0, [sp, #0x120]
00000000002f02e0	b	0x2f02f0
00000000002f02e4	ldp	x1, x2, [x0]
00000000002f02e8	add	x0, sp, #0x120
00000000002f02ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002f02f0	mov	w27, #0x118
00000000002f02f4	ldr	x8, [sp, #0xe0]
00000000002f02f8	ldr	w23, [x8, #0x13c]
00000000002f02fc	ldrsb	w8, [sp, #0x137]
00000000002f0300	tbnz	w8, #0x1f, 0x2f0314
00000000002f0304	cmp	w8, #0x1
00000000002f0308	b.ne	0x2f0338
00000000002f030c	ldrb	w8, [sp, #0x120]
00000000002f0310	b	0x2f0328
00000000002f0314	ldr	x8, [sp, #0x128]
00000000002f0318	cmp	x8, #0x1
00000000002f031c	b.ne	0x2f0338
00000000002f0320	ldr	x8, [sp, #0x120]
00000000002f0324	ldrb	w8, [x8]
00000000002f0328	cmp	w8, #0x44
00000000002f032c	b.eq	0x2f03e0
00000000002f0330	cmp	w8, #0x54
00000000002f0334	b.eq	0x2f03e0
00000000002f0338	bl	__Z11csGetPTablev
00000000002f033c	ldr	x8, [sp, #0xe0]
00000000002f0340	ldrh	w8, [x8, #0x140]
00000000002f0344	cbz	w8, 0x2f1eb4
00000000002f0348	ldp	x9, x10, [x0, #0x8]
00000000002f034c	sub	x10, x10, x9
00000000002f0350	lsr	x10, x10, #3
00000000002f0354	mov	w11, #0xaf8b
00000000002f0358	movk	w11, #0x8af8, lsl #16
00000000002f035c	mul	w10, w10, w11
00000000002f0360	cmp	w10, w8
00000000002f0364	b.le	0x2f1eb4
00000000002f0368	mov	w11, #0x118
00000000002f036c	umaddl	x10, w8, w11, x9
00000000002f0370	ldrsb	w10, [x10, #0x4f]
00000000002f0374	tbnz	w10, #0x1f, 0x2f0388
00000000002f0378	mov	w27, #0x118
00000000002f037c	and	x8, x10, #0xff
00000000002f0380	cbnz	x8, 0x2f0398
00000000002f0384	b	0x2f1eb4
00000000002f0388	mov	w27, #0x118
00000000002f038c	smaddl	x8, w8, w11, x9
00000000002f0390	ldr	x8, [x8, #0x40]
00000000002f0394	cbz	x8, 0x2f1eb4
00000000002f0398	bl	__Z11csGetPTablev
00000000002f039c	ldr	x8, [sp, #0xe0]
00000000002f03a0	ldrh	w8, [x8, #0x140]
00000000002f03a4	cbz	w8, 0x2f03d0
00000000002f03a8	ldp	x9, x10, [x0, #0x8]
00000000002f03ac	sub	x10, x10, x9
00000000002f03b0	lsr	x10, x10, #3
00000000002f03b4	mov	w11, #0xaf8b
00000000002f03b8	movk	w11, #0x8af8, lsl #16
00000000002f03bc	mul	w10, w10, w11
00000000002f03c0	cmp	w10, w8
00000000002f03c4	b.le	0x2f03d0
00000000002f03c8	umaddl	x8, w8, w27, x9
00000000002f03cc	b	0x2f03d4
00000000002f03d0	mov	x8, #0x0
00000000002f03d4	add	x1, x8, #0x38
00000000002f03d8	add	x0, sp, #0x120
00000000002f03dc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002f03e0	cmp	w23, #0xe
00000000002f03e4	b.hi	0x2f2290
00000000002f03e8	adrp	x10, 1649 ; 0x961000
00000000002f03ec	add	x10, x10, #0xd50
00000000002f03f0	adr	x8, #16
00000000002f03f4	ldrh	w9, [x10, x23, lsl #1]
00000000002f03f8	add	x8, x8, x9, lsl #2
00000000002f03fc	br	x8
00000000002f0400	ldr	x0, [sp, #0xe0]
00000000002f0404	mov	w1, #0x8003
00000000002f0408	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000002f040c	cmp	x0, x1
00000000002f0410	b.eq	0x2f1f7c
00000000002f0414	add	x0, sp, #0x150
00000000002f0418	add	x1, sp, #0xe0
00000000002f041c	add	x2, sp, #0xe0
00000000002f0420	bl	__ZNSt3__16__treeIPK7CDXNode7CDXlessIS3_ENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000002f0424	ldrsb	w8, [sp, #0x137]
00000000002f0428	tbz	w8, #0x1f, 0x2f0434
00000000002f042c	ldr	x0, [sp, #0x120]
00000000002f0430	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f0434	ldr	x9, [x26, #0x8]
00000000002f0438	cbz	x9, 0x2f044c
00000000002f043c	mov	x8, x9
00000000002f0440	ldr	x9, [x9]
00000000002f0444	cbnz	x9, 0x2f043c
00000000002f0448	b	0x2f0460
00000000002f044c	ldr	x8, [x26, #0x10]
00000000002f0450	ldr	x9, [x8]
00000000002f0454	cmp	x9, x26
00000000002f0458	mov	x26, x8
00000000002f045c	b.ne	0x2f044c
00000000002f0460	mov	x26, x8
00000000002f0464	cmp	x8, x25
00000000002f0468	b.ne	0x2f0278
00000000002f046c	b	0x2f09b8
00000000002f0470	ldr	x0, [sp, #0xe0]
00000000002f0474	ldr	w8, [x0, #0x138]
00000000002f0478	lsr	w9, w8, #24
00000000002f047c	strb	w9, [sp, #0x1f7]
00000000002f0480	ldr	w9, [x0, #0x148]
00000000002f0484	cmp	w9, #0x4
00000000002f0488	csel	w9, w9, wzr, lo
00000000002f048c	strb	w9, [sp, #0x1f6]
00000000002f0490	ldrh	w23, [x0, #0x144]
00000000002f0494	cbz	w23, 0x2f0580
00000000002f0498	ldrsb	w9, [sp, #0x137]
00000000002f049c	tbnz	w9, #0x1f, 0x2f051c
00000000002f04a0	cmp	w9, #0x1
00000000002f04a4	b.ne	0x2f0540
00000000002f04a8	ldrb	w9, [sp, #0x120]
00000000002f04ac	b	0x2f0530
00000000002f04b0	ldr	x8, [sp, #0xa0]
00000000002f04b4	str	x8, [sp, #0xc8]
00000000002f04b8	cbz	x8, 0x2f21c8
00000000002f04bc	ldr	x8, [sp, #0xe0]
00000000002f04c0	ldp	x9, x8, [x8, #0x1e8]
00000000002f04c4	cmp	x9, x8
00000000002f04c8	b.eq	0x2f0424
00000000002f04cc	add	x8, sp, #0xc8
00000000002f04d0	stur	x8, [x29, #-0x88]
00000000002f04d4	add	x1, sp, #0xc8
00000000002f04d8	sub	x3, x29, #0x88
00000000002f04dc	add	x4, sp, #0x100
00000000002f04e0	mov	x0, x24
00000000002f04e4	adrp	x2, 1716 ; 0x9a4000
00000000002f04e8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f04ec	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000002f04f0	mov	x23, x0
00000000002f04f4	ldr	x8, [sp, #0xe0]
00000000002f04f8	ldr	x28, [x8, #0x1e8]
00000000002f04fc	ldr	x8, [x0, #0x30]
00000000002f0500	ldr	x9, [x0, #0x38]!
00000000002f0504	cmp	x8, x9
00000000002f0508	b.eq	0x2f0758
00000000002f050c	ldr	x9, [x28]
00000000002f0510	str	x9, [x8], #0x8
00000000002f0514	str	x8, [x23, #0x30]
00000000002f0518	b	0x2f0424
00000000002f051c	ldr	x9, [sp, #0x128]
00000000002f0520	cmp	x9, #0x1
00000000002f0524	b.ne	0x2f0540
00000000002f0528	ldr	x9, [sp, #0x120]
00000000002f052c	ldrb	w9, [x9]
00000000002f0530	cmp	w9, #0x44
00000000002f0534	b.eq	0x2f0580
00000000002f0538	cmp	w9, #0x54
00000000002f053c	b.eq	0x2f0580
00000000002f0540	bl	__Z11csGetPTablev
00000000002f0544	mov	x8, x0
00000000002f0548	ldr	x0, [sp, #0xe0]
00000000002f054c	ldrh	w9, [x0, #0x140]
00000000002f0550	ldr	x8, [x8, #0x8]
00000000002f0554	smaddl	x8, w9, w27, x8
00000000002f0558	ldr	d0, [x8, #0x8]
00000000002f055c	fcmp	d0, #0.0
00000000002f0560	fcsel	d1, d9, d8, gt
00000000002f0564	fadd	d0, d0, d1
00000000002f0568	fcvtzs	w8, d0
00000000002f056c	sub	w8, w23, w8
00000000002f0570	mov	w9, #0x2710
00000000002f0574	add	w8, w8, w9
00000000002f0578	strh	w8, [sp, #0x1f4]
; ... (truncated 2176 instructions)
```

### `InChIData::InChIData(CDXObject const*)`

- **符号原名**：`__ZN9InChIDataC2EPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：190 行

```asm
00000000002f27bc	sub	sp, sp, #0xb0
00000000002f27c0	stp	x22, x21, [sp, #0x80]
00000000002f27c4	stp	x20, x19, [sp, #0x90]
00000000002f27c8	stp	x29, x30, [sp, #0xa0]
00000000002f27cc	add	x29, sp, #0xa0
00000000002f27d0	mov	x19, x0
00000000002f27d4	movi.2d	v0, #0000000000000000
00000000002f27d8	stp	q0, q0, [x0, #0x50]
00000000002f27dc	stp	q0, q0, [x0, #0x30]
00000000002f27e0	stp	q0, q0, [x0, #0x10]
00000000002f27e4	str	q0, [x0]
00000000002f27e8	mov	x0, x1
00000000002f27ec	mov	w1, #0x8001
00000000002f27f0	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000002f27f4	cmp	x0, x1
00000000002f27f8	b.eq	0x2f2964
00000000002f27fc	ldr	x0, [x0, #0x28]
00000000002f2800	cbz	x0, 0x2f2964
00000000002f2804	adrp	x1, 1763 ; 0x9d5000
00000000002f2808	add	x1, x1, #0x3e0
00000000002f280c	adrp	x2, 1744 ; 0x9c2000
00000000002f2810	add	x2, x2, #0x218
00000000002f2814	mov	x3, #0x0
00000000002f2818	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002f281c	cbz	x0, 0x2f2964
00000000002f2820	mov	x20, x0
00000000002f2824	mov	w1, #0x800a
00000000002f2828	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000002f282c	cmp	x0, x1
00000000002f2830	b.ne	0x2f297c
00000000002f2834	add	x0, sp, #0x38
00000000002f2838	mov	x1, x20
00000000002f283c	mov	w2, #0x8003
00000000002f2840	bl	__ZN28CdxGetChildrenIgnoringGroupsC1EPK9CDXObjectt
00000000002f2844	sub	x8, x29, #0x38
00000000002f2848	stp	xzr, xzr, [x29, #-0x30]
00000000002f284c	add	x8, x8, #0x8
00000000002f2850	stur	x8, [x29, #-0x38]
00000000002f2854	add	x8, sp, #0x20
00000000002f2858	add	x8, x8, #0x8
00000000002f285c	stp	xzr, xzr, [sp, #0x28]
00000000002f2860	stp	xzr, x8, [sp, #0x18]
00000000002f2864	add	x8, sp, #0x8
00000000002f2868	add	x8, x8, #0x8
00000000002f286c	stp	x8, xzr, [sp, #0x8]
00000000002f2870	sub	x3, x29, #0x38
00000000002f2874	add	x4, sp, #0x20
00000000002f2878	add	x5, sp, #0x8
00000000002f287c	mov	x0, x19
00000000002f2880	mov	x1, x20
00000000002f2884	mov	x2, x20
00000000002f2888	mov	x6, #0x0
00000000002f288c	bl	__ZN9InChIData12ReadFragmentEPK9CDXObjectS2_RNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IPK7CDXNodeNS3_6vectorIPSE_NS7_ISI_EEEENS5_ISG_EENS7_INS8_IKSG_SK_EEEEEERNS4_IiNS8_IiiEES6_NS7_INS8_IS9_SR_EEEEEESG_
00000000002f2890	adrp	x21, 1763 ; 0x9d5000
00000000002f2894	add	x21, x21, #0x3e0
00000000002f2898	adrp	x22, 1763 ; 0x9d5000
00000000002f289c	add	x22, x22, #0x1e0
00000000002f28a0	add	x0, sp, #0x38
00000000002f28a4	bl	__ZN28CdxGetChildrenIgnoringGroups9NextChildEv
00000000002f28a8	cbz	x0, 0x2f28e0
00000000002f28ac	mov	x1, x21
00000000002f28b0	mov	x2, x22
00000000002f28b4	mov	x3, #0x0
00000000002f28b8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002f28bc	mov	x2, x0
00000000002f28c0	sub	x3, x29, #0x38
00000000002f28c4	add	x4, sp, #0x20
00000000002f28c8	add	x5, sp, #0x8
00000000002f28cc	mov	x0, x19
00000000002f28d0	mov	x1, x20
00000000002f28d4	mov	x6, #0x0
00000000002f28d8	bl	__ZN9InChIData12ReadFragmentEPK9CDXObjectS2_RNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IPK7CDXNodeNS3_6vectorIPSE_NS7_ISI_EEEENS5_ISG_EENS7_INS8_IKSG_SK_EEEEEERNS4_IiNS8_IiiEES6_NS7_INS8_IS9_SR_EEEEEESG_
00000000002f28dc	b	0x2f28a0
00000000002f28e0	ldp	x8, x9, [x19, #0x40]
00000000002f28e4	cmp	x8, x9
00000000002f28e8	b.eq	0x2f2908
00000000002f28ec	str	x8, [x19]
00000000002f28f0	sub	w8, w9, w8
00000000002f28f4	lsr	w8, w8, #3
00000000002f28f8	mov	w9, #0xeeef
00000000002f28fc	movk	w9, #0xeeee, lsl #16
00000000002f2900	mul	w8, w8, w9
00000000002f2904	strh	w8, [x19, #0x18]
00000000002f2908	ldp	x8, x9, [x19, #0x58]
00000000002f290c	cmp	x8, x9
00000000002f2910	b.eq	0x2f2930
00000000002f2914	str	x8, [x19, #0x8]
00000000002f2918	sub	w8, w9, w8
00000000002f291c	lsr	w8, w8, #2
00000000002f2920	mov	w9, #0xaaab
00000000002f2924	movk	w9, #0xaaaa, lsl #16
00000000002f2928	mul	w8, w8, w9
00000000002f292c	strh	w8, [x19, #0x1a]
00000000002f2930	ldr	x1, [sp, #0x10]
00000000002f2934	add	x0, sp, #0x8
00000000002f2938	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002f293c	ldr	x1, [sp, #0x28]
00000000002f2940	add	x0, sp, #0x20
00000000002f2944	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002f2948	ldur	x1, [x29, #-0x30]
00000000002f294c	sub	x0, x29, #0x38
00000000002f2950	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002f2954	ldr	x0, [sp, #0x48]
00000000002f2958	cbz	x0, 0x2f2964
00000000002f295c	str	x0, [sp, #0x50]
00000000002f2960	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f2964	mov	x0, x19
00000000002f2968	ldp	x29, x30, [sp, #0xa0]
00000000002f296c	ldp	x20, x19, [sp, #0x90]
00000000002f2970	ldp	x22, x21, [sp, #0x80]
00000000002f2974	add	sp, sp, #0xb0
00000000002f2978	ret
00000000002f297c	mov	w0, #0x30
00000000002f2980	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002f2984	mov	x21, x0
00000000002f2988	adrp	x1, 1585 ; 0x923000
00000000002f298c	add	x1, x1, #0x46b ; literal pool for: "Alternative groups are not supported by InChI"
00000000002f2990	add	x0, sp, #0x38
00000000002f2994	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f2998	adrp	x1, 1571 ; 0x915000
00000000002f299c	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000002f29a0	sub	x0, x29, #0x38
00000000002f29a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f29a8	mov	w22, #0x1
00000000002f29ac	add	x1, sp, #0x38
00000000002f29b0	sub	x3, x29, #0x38
00000000002f29b4	mov	x0, x21
00000000002f29b8	mov	w2, #-0x1
00000000002f29bc	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
00000000002f29c0	mov	w22, #0x0
00000000002f29c4	adrp	x1, 1742 ; 0x9c0000
00000000002f29c8	add	x1, x1, #0x148
00000000002f29cc	adrp	x2, -473 ; 0x119000
00000000002f29d0	add	x2, x2, #0xd48
00000000002f29d4	mov	x0, x21
00000000002f29d8	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002f29dc	brk	#0x1
00000000002f29e0	mov	x20, x0
00000000002f29e4	ldursb	w8, [x29, #-0x21]
00000000002f29e8	tbz	w8, #0x1f, 0x2f29f4
00000000002f29ec	ldur	x0, [x29, #-0x38]
00000000002f29f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f29f4	ldrsb	w8, [sp, #0x4f]
00000000002f29f8	tbz	w8, #0x1f, 0x2f2a0c
00000000002f29fc	ldr	x0, [sp, #0x38]
00000000002f2a00	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f2a04	tbnz	w22, #0x0, 0x2f2a30
00000000002f2a08	b	0x2f2a8c
00000000002f2a0c	cbnz	w22, 0x2f2a30
00000000002f2a10	b	0x2f2a8c
00000000002f2a14	mov	x20, x0
00000000002f2a18	ldrsb	w8, [sp, #0x4f]
00000000002f2a1c	tbz	w8, #0x1f, 0x2f2a30
00000000002f2a20	ldr	x0, [sp, #0x38]
00000000002f2a24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f2a28	b	0x2f2a30
00000000002f2a2c	mov	x20, x0
00000000002f2a30	mov	x0, x21
00000000002f2a34	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002f2a38	b	0x2f2a8c
00000000002f2a3c	b	0x2f2a54
00000000002f2a40	b	0x2f2a48
00000000002f2a44	b	0x2f2a48
00000000002f2a48	mov	x20, x0
00000000002f2a4c	b	0x2f2a8c
00000000002f2a50	b	0x2f2a54
00000000002f2a54	mov	x20, x0
00000000002f2a58	ldr	x1, [sp, #0x10]
00000000002f2a5c	add	x0, sp, #0x8
00000000002f2a60	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002f2a64	ldr	x1, [sp, #0x28]
00000000002f2a68	add	x0, sp, #0x20
00000000002f2a6c	bl	__ZNSt3__16__treeINS_12__value_typeIPK7CDXNodeNS_6vectorIPS2_NS_9allocatorIS6_EEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002f2a70	ldur	x1, [x29, #-0x30]
00000000002f2a74	sub	x0, x29, #0x38
00000000002f2a78	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002f2a7c	ldr	x0, [sp, #0x48]
00000000002f2a80	cbz	x0, 0x2f2a8c
00000000002f2a84	str	x0, [sp, #0x50]
00000000002f2a88	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f2a8c	ldr	x0, [x19, #0x58]
00000000002f2a90	cbz	x0, 0x2f2a9c
00000000002f2a94	str	x0, [x19, #0x60]
00000000002f2a98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f2a9c	ldr	x0, [x19, #0x40]
00000000002f2aa0	cbz	x0, 0x2f2aac
00000000002f2aa4	str	x0, [x19, #0x48]
00000000002f2aa8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f2aac	mov	x0, x20
00000000002f2ab0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `InChIData::ThrowIfTooManyAtoms()`

- **符号原名**：`__ZN9InChIData19ThrowIfTooManyAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000002ef690	sub	sp, sp, #0x60
00000000002ef694	stp	x22, x21, [sp, #0x30]
00000000002ef698	stp	x20, x19, [sp, #0x40]
00000000002ef69c	stp	x29, x30, [sp, #0x50]
00000000002ef6a0	add	x29, sp, #0x50
00000000002ef6a4	ldp	x9, x8, [x0, #0x40]
00000000002ef6a8	sub	x8, x8, x9
00000000002ef6ac	asr	x8, x8, #3
00000000002ef6b0	mov	x9, #-0x1111111111111112
00000000002ef6b4	movk	x9, #0xeeef
00000000002ef6b8	mul	x8, x8, x9
00000000002ef6bc	cmp	x8, #0x400
00000000002ef6c0	b.hs	0x2ef6d8
00000000002ef6c4	ldp	x29, x30, [sp, #0x50]
00000000002ef6c8	ldp	x20, x19, [sp, #0x40]
00000000002ef6cc	ldp	x22, x21, [sp, #0x30]
00000000002ef6d0	add	sp, sp, #0x60
00000000002ef6d4	ret
00000000002ef6d8	mov	w0, #0x30
00000000002ef6dc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002ef6e0	mov	x19, x0
00000000002ef6e4	adrp	x1, 1588 ; 0x923000
00000000002ef6e8	add	x1, x1, #0x5ed ; literal pool for: "Too many atoms"
00000000002ef6ec	add	x0, sp, #0x18
00000000002ef6f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ef6f4	adrp	x1, 1574 ; 0x915000
00000000002ef6f8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000002ef6fc	mov	x0, sp
00000000002ef700	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ef704	mov	w21, #0x1
00000000002ef708	add	x1, sp, #0x18
00000000002ef70c	mov	x3, sp
00000000002ef710	mov	x0, x19
00000000002ef714	mov	w2, #-0x1
00000000002ef718	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
00000000002ef71c	mov	w21, #0x0
00000000002ef720	adrp	x1, 1745 ; 0x9c0000
00000000002ef724	add	x1, x1, #0x148
00000000002ef728	adrp	x2, -470 ; 0x119000
00000000002ef72c	add	x2, x2, #0xd48
00000000002ef730	mov	x0, x19
00000000002ef734	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002ef738	brk	#0x1
00000000002ef73c	mov	x20, x0
00000000002ef740	ldrsb	w8, [sp, #0x17]
00000000002ef744	tbz	w8, #0x1f, 0x2ef750
00000000002ef748	ldr	x0, [sp]
00000000002ef74c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ef750	ldrsb	w8, [sp, #0x2f]
00000000002ef754	tbz	w8, #0x1f, 0x2ef768
00000000002ef758	ldr	x0, [sp, #0x18]
00000000002ef75c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ef760	tbnz	w21, #0x0, 0x2ef78c
00000000002ef764	b	0x2ef794
00000000002ef768	cbnz	w21, 0x2ef78c
00000000002ef76c	b	0x2ef794
00000000002ef770	mov	x20, x0
00000000002ef774	ldrsb	w8, [sp, #0x2f]
00000000002ef778	tbz	w8, #0x1f, 0x2ef78c
00000000002ef77c	ldr	x0, [sp, #0x18]
00000000002ef780	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ef784	b	0x2ef78c
00000000002ef788	mov	x20, x0
00000000002ef78c	mov	x0, x19
00000000002ef790	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002ef794	mov	x0, x20
00000000002ef798	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `InChIData::~InChIData()`

- **符号原名**：`__ZN9InChIDataD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000002f2ab8	stp	x20, x19, [sp, #-0x20]!
00000000002f2abc	stp	x29, x30, [sp, #0x10]
00000000002f2ac0	add	x29, sp, #0x10
00000000002f2ac4	mov	x19, x0
00000000002f2ac8	str	xzr, [x0], #0x20
00000000002f2acc	bl	_FreeStdINCHI
00000000002f2ad0	ldr	x0, [x19, #0x58]
00000000002f2ad4	cbz	x0, 0x2f2ae0
00000000002f2ad8	str	x0, [x19, #0x60]
00000000002f2adc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f2ae0	ldr	x0, [x19, #0x40]
00000000002f2ae4	cbz	x0, 0x2f2af0
00000000002f2ae8	str	x0, [x19, #0x48]
00000000002f2aec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002f2af0	mov	x0, x19
00000000002f2af4	ldp	x29, x30, [sp, #0x10]
00000000002f2af8	ldp	x20, x19, [sp], #0x20
00000000002f2afc	ret
00000000002f2b00	bl	___clang_call_terminate
```

