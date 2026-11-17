# 类反汇编规范：`CDXGroupOrFragment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXGroupOrFragment::FinishReading()` | 1 | Trivial/Inline |
| `CDXGroupOrFragment::CDXGroupOrFragment(unsigned short, int)` | 12 | Medium |
| `CDXGroupOrFragment::~CDXGroupOrFragment()` | 15 | Medium |
| `CDXGroupOrFragment::~CDXGroupOrFragment()` | 1 | Trivial/Inline |
| `CDXGroupOrFragment::~CDXGroupOrFragment()` | 1 | Trivial/Inline |
| `CDXGroupOrFragment::CDXGroupOrFragment(CDXGroupOrFragment const&)` | 29 | Medium |
| `CDXGroupOrFragment::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 47 | Complex |
| `CDXGroupOrFragment::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 114 | Complex |
| `CDXGroupOrFragment::WriteAttributesTo(CDXDataSink&) const` | 45 | Complex |
| `CDXGroupOrFragment::XMLWriteAttributes(XMLDataSink&) const` | 30 | Medium |
| `CDXGroupOrFragment::AddAttachmentNode(CDXNode const*)` | 56 | Complex |
| `CDXGroupOrFragment::GetAttachmentNode(unsigned long)` | 66 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXGroupOrFragment::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18CDXGroupOrFragment17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000003e606c	sub	sp, sp, #0x170
00000000003e6070	stp	x22, x21, [sp, #0x140]
00000000003e6074	stp	x20, x19, [sp, #0x150]
00000000003e6078	stp	x29, x30, [sp, #0x160]
00000000003e607c	add	x29, sp, #0x160
00000000003e6080	mov	x20, x2
00000000003e6084	mov	x19, x0
00000000003e6088	mov	w8, #0x1100
00000000003e608c	cmp	w1, w8
00000000003e6090	b.eq	0x3e611c
00000000003e6094	cmp	w1, #0x506
00000000003e6098	b.eq	0x3e6100
00000000003e609c	cmp	w1, #0x505
00000000003e60a0	b.ne	0x3e6130
00000000003e60a4	add	x21, sp, #0x10
00000000003e60a8	add	x0, sp, #0x10
00000000003e60ac	mov	x1, x20
00000000003e60b0	mov	w2, #0x8
00000000003e60b4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000003e60b8	ldr	x8, [x19, #0x138]
00000000003e60bc	str	x8, [x19, #0x140]
00000000003e60c0	str	x21, [sp]
00000000003e60c4	mov	x8, sp
00000000003e60c8	add	x1, x8, #0x8
00000000003e60cc	add	x0, sp, #0x10
00000000003e60d0	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000003e60d4	add	x5, x19, #0x138
00000000003e60d8	ldr	x8, [x0]
00000000003e60dc	ldur	x8, [x8, #-0x18]
00000000003e60e0	add	x8, x0, x8
00000000003e60e4	ldrb	w8, [x8, #0x20]
00000000003e60e8	mov	w9, #0x5
00000000003e60ec	tst	w8, w9
00000000003e60f0	b.eq	0x3e6190
00000000003e60f4	mov	x1, #0x0
00000000003e60f8	str	xzr, [sp]
00000000003e60fc	b	0x3e6194
00000000003e6100	adrp	x0, 1536 ; 0x9e6000
00000000003e6104	add	x0, x0, #0x820
00000000003e6108	mov	x1, x20
00000000003e610c	bl	__ZN10XMLPutEnumI10CDXSeqTypeE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003e6110	tst	w0, #0xff
00000000003e6114	cset	w8, ne
00000000003e6118	str	w8, [x19, #0x150]
00000000003e611c	ldrsb	w8, [x20, #0x17]
00000000003e6120	tbnz	w8, #0x1f, 0x3e614c
00000000003e6124	cmp	w8, #0x3
00000000003e6128	b.eq	0x3e615c
00000000003e612c	b	0x3e6184
00000000003e6130	mov	x0, x19
00000000003e6134	mov	x2, x20
00000000003e6138	ldp	x29, x30, [sp, #0x160]
00000000003e613c	ldp	x20, x19, [sp, #0x150]
00000000003e6140	ldp	x22, x21, [sp, #0x140]
00000000003e6144	add	sp, sp, #0x170
00000000003e6148	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003e614c	ldr	x8, [x20, #0x8]
00000000003e6150	cmp	x8, #0x3
00000000003e6154	b.ne	0x3e6184
00000000003e6158	ldr	x20, [x20]
00000000003e615c	ldrh	w8, [x20]
00000000003e6160	mov	w9, #0x6579
00000000003e6164	eor	w8, w8, w9
00000000003e6168	ldrb	w9, [x20, #0x2]
00000000003e616c	mov	w10, #0x73
00000000003e6170	eor	w9, w9, w10
00000000003e6174	orr	w8, w8, w9
00000000003e6178	cmp	w8, #0x0
00000000003e617c	cset	w8, eq
00000000003e6180	b	0x3e6188
00000000003e6184	mov	w8, #0x0
00000000003e6188	strb	w8, [x19, #0x154]
00000000003e618c	b	0x3e620c
00000000003e6190	ldr	x1, [sp]
00000000003e6194	ldr	x2, [sp, #0x8]
00000000003e6198	sub	x8, x29, #0x38
00000000003e619c	sub	x0, x29, #0x40
00000000003e61a0	mov	x3, #0x0
00000000003e61a4	mov	x4, #0x0
00000000003e61a8	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_16istream_iteratorIicNS_11char_traitsIcEElEES7_NS_20back_insert_iteratorINS_6vectorIiNS_9allocatorIiEEEEEEEENS_4pairIT_T1_EESF_T0_SG_
00000000003e61ac	adrp	x20, 1470 ; 0x9a4000
00000000003e61b0	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003e61b4	ldr	x8, [x20]
00000000003e61b8	str	x8, [sp, #0x10]
00000000003e61bc	ldr	x9, [x20, #0x18]
00000000003e61c0	ldur	x8, [x8, #-0x18]
00000000003e61c4	add	x21, sp, #0x10
00000000003e61c8	str	x9, [x21, x8]
00000000003e61cc	add	x19, x21, #0x10
00000000003e61d0	adrp	x8, 1522 ; 0x9d8000
00000000003e61d4	add	x8, x8, #0x750
00000000003e61d8	add	x8, x8, #0x10
00000000003e61dc	str	x8, [sp, #0x20]
00000000003e61e0	ldrsb	w8, [sp, #0x77]
00000000003e61e4	tbz	w8, #0x1f, 0x3e61f0
00000000003e61e8	ldr	x0, [sp, #0x60]
00000000003e61ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e61f0	mov	x0, x19
00000000003e61f4	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003e61f8	add	x1, x20, #0x8
00000000003e61fc	add	x0, sp, #0x10
00000000003e6200	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000003e6204	add	x0, x21, #0x78
00000000003e6208	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003e620c	ldp	x29, x30, [sp, #0x160]
00000000003e6210	ldp	x20, x19, [sp, #0x150]
00000000003e6214	ldp	x22, x21, [sp, #0x140]
00000000003e6218	add	sp, sp, #0x170
00000000003e621c	ret
00000000003e6220	mov	x19, x0
00000000003e6224	add	x0, sp, #0x10
00000000003e6228	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003e622c	mov	x0, x19
00000000003e6230	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGroupOrFragment::GetAttachmentNode(unsigned long)`

- **符号原名**：`__ZN18CDXGroupOrFragment17GetAttachmentNodeEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000003e65fc	stp	x24, x23, [sp, #-0x40]!
00000000003e6600	stp	x22, x21, [sp, #0x10]
00000000003e6604	stp	x20, x19, [sp, #0x20]
00000000003e6608	stp	x29, x30, [sp, #0x30]
00000000003e660c	add	x29, sp, #0x30
00000000003e6610	mov	x19, x1
00000000003e6614	ldp	x8, x9, [x0, #0x138]
00000000003e6618	subs	x9, x9, x8
00000000003e661c	b.eq	0x3e665c
00000000003e6620	cmp	x19, x9, asr #2
00000000003e6624	b.hs	0x3e66ec
00000000003e6628	ldr	w1, [x8, x19, lsl #2]
00000000003e662c	bl	__ZNK9CDXObject8FindByIDEi
00000000003e6630	cbz	x0, 0x3e66f0
00000000003e6634	adrp	x1, 1519 ; 0x9d5000
00000000003e6638	add	x1, x1, #0x3e0
00000000003e663c	adrp	x2, 1496 ; 0x9be000
00000000003e6640	add	x2, x2, #0xc00
00000000003e6644	mov	x3, #0x0
00000000003e6648	ldp	x29, x30, [sp, #0x30]
00000000003e664c	ldp	x20, x19, [sp, #0x20]
00000000003e6650	ldp	x22, x21, [sp, #0x10]
00000000003e6654	ldp	x24, x23, [sp], #0x40
00000000003e6658	b	0x889340 ; symbol stub for: ___dynamic_cast
00000000003e665c	mov	w1, #0x8004
00000000003e6660	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003e6664	cmp	x0, x1
00000000003e6668	b.eq	0x3e66ec
00000000003e666c	mov	x23, x0
00000000003e6670	mov	x20, x1
00000000003e6674	adrp	x21, 1519 ; 0x9d5000
00000000003e6678	add	x21, x21, #0x3e0
00000000003e667c	adrp	x22, 1496 ; 0x9be000
00000000003e6680	add	x22, x22, #0xc00
00000000003e6684	ldr	x0, [x23, #0x28]
00000000003e6688	cbz	x0, 0x3e66b4
00000000003e668c	mov	x1, x21
00000000003e6690	mov	x2, x22
00000000003e6694	mov	x3, #0x0
00000000003e6698	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000003e669c	cbz	x0, 0x3e66b4
00000000003e66a0	ldr	w8, [x0, #0x13c]
00000000003e66a4	cmp	w8, #0xc
00000000003e66a8	b.ne	0x3e66b4
00000000003e66ac	cbz	x19, 0x3e66f0
00000000003e66b0	sub	x19, x19, #0x1
00000000003e66b4	ldr	x9, [x23, #0x8]
00000000003e66b8	cbz	x9, 0x3e66cc
00000000003e66bc	mov	x8, x9
00000000003e66c0	ldr	x9, [x9]
00000000003e66c4	cbnz	x9, 0x3e66bc
00000000003e66c8	b	0x3e66e0
00000000003e66cc	ldr	x8, [x23, #0x10]
00000000003e66d0	ldr	x9, [x8]
00000000003e66d4	cmp	x9, x23
00000000003e66d8	mov	x23, x8
00000000003e66dc	b.ne	0x3e66cc
00000000003e66e0	mov	x23, x8
00000000003e66e4	cmp	x8, x20
00000000003e66e8	b.ne	0x3e6684
00000000003e66ec	mov	x0, #0x0
00000000003e66f0	ldp	x29, x30, [sp, #0x30]
00000000003e66f4	ldp	x20, x19, [sp, #0x20]
00000000003e66f8	ldp	x22, x21, [sp, #0x10]
00000000003e66fc	ldp	x24, x23, [sp], #0x40
00000000003e6700	ret
```

### `CDXGroupOrFragment::AddAttachmentNode(CDXNode const*)`

- **符号原名**：`__ZN18CDXGroupOrFragment17AddAttachmentNodeEPK7CDXNode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000003e651c	stp	x22, x21, [sp, #-0x30]!
00000000003e6520	stp	x20, x19, [sp, #0x10]
00000000003e6524	stp	x29, x30, [sp, #0x20]
00000000003e6528	add	x29, sp, #0x20
00000000003e652c	mov	x19, x0
00000000003e6530	ldr	w20, [x1, #0x8]
00000000003e6534	ldp	x9, x10, [x0, #0x140]
00000000003e6538	cmp	x9, x10
00000000003e653c	b.hs	0x3e654c
00000000003e6540	str	w20, [x9], #0x4
00000000003e6544	str	x9, [x19, #0x140]
00000000003e6548	b	0x3e65e4
00000000003e654c	add	x8, x19, #0x138
00000000003e6550	ldr	x0, [x8]
00000000003e6554	sub	x11, x9, x0
00000000003e6558	asr	x21, x11, #2
00000000003e655c	add	x11, x21, #0x1
00000000003e6560	lsr	x12, x11, #62
00000000003e6564	cbnz	x12, 0x3e65f4
00000000003e6568	mov	x8, #0x7ffffffffffffffc
00000000003e656c	sub	x10, x10, x0
00000000003e6570	asr	x12, x10, #1
00000000003e6574	cmp	x12, x11
00000000003e6578	csel	x11, x12, x11, hi
00000000003e657c	cmp	x10, x8
00000000003e6580	mov	x8, #0x3fffffffffffffff
00000000003e6584	csel	x1, x11, x8, lo
00000000003e6588	cbz	x1, 0x3e65a0
00000000003e658c	add	x0, x19, #0x148
00000000003e6590	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000003e6594	mov	x8, x0
00000000003e6598	ldp	x0, x9, [x19, #0x138]
00000000003e659c	b	0x3e65a4
00000000003e65a0	mov	x8, #0x0
00000000003e65a4	add	x10, x8, x21, lsl #2
00000000003e65a8	add	x8, x8, x1, lsl #2
00000000003e65ac	mov	x11, x10
00000000003e65b0	str	w20, [x11], #0x4
00000000003e65b4	cmp	x9, x0
00000000003e65b8	b.eq	0x3e65c8
00000000003e65bc	ldr	w12, [x9, #-0x4]!
00000000003e65c0	str	w12, [x10, #-0x4]!
00000000003e65c4	b	0x3e65b4
00000000003e65c8	stp	x10, x11, [x19, #0x138]
00000000003e65cc	str	x8, [x19, #0x148]
00000000003e65d0	cbz	x0, 0x3e65e4
00000000003e65d4	ldp	x29, x30, [sp, #0x20]
00000000003e65d8	ldp	x20, x19, [sp, #0x10]
00000000003e65dc	ldp	x22, x21, [sp], #0x30
00000000003e65e0	b	0x889280 ; symbol stub for: __ZdlPv
00000000003e65e4	ldp	x29, x30, [sp, #0x20]
00000000003e65e8	ldp	x20, x19, [sp, #0x10]
00000000003e65ec	ldp	x22, x21, [sp], #0x30
00000000003e65f0	ret
00000000003e65f4	mov	x0, x8
00000000003e65f8	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `CDXGroupOrFragment::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN18CDXGroupOrFragment14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000003e5fb0	sub	sp, sp, #0x30
00000000003e5fb4	stp	x20, x19, [sp, #0x10]
00000000003e5fb8	stp	x29, x30, [sp, #0x20]
00000000003e5fbc	add	x29, sp, #0x20
00000000003e5fc0	mov	x8, x1
00000000003e5fc4	mov	x19, x0
00000000003e5fc8	mov	w9, #0x1100
00000000003e5fcc	cmp	w2, w9
00000000003e5fd0	b.eq	0x3e6000
00000000003e5fd4	cmp	w2, #0x506
00000000003e5fd8	b.eq	0x3e602c
00000000003e5fdc	cmp	w2, #0x505
00000000003e5fe0	b.ne	0x3e6054
00000000003e5fe4	add	x0, x19, #0x138
00000000003e5fe8	lsr	x1, x3, #2
00000000003e5fec	mov	x2, x8
00000000003e5ff0	ldp	x29, x30, [sp, #0x20]
00000000003e5ff4	ldp	x20, x19, [sp, #0x10]
00000000003e5ff8	add	sp, sp, #0x30
00000000003e5ffc	b	__Z12CDXReadItemsINSt3__16vectorIiNS0_9allocatorIiEEEEEvRT_mR13CDXDataSource
00000000003e6000	ldr	x9, [x8]
00000000003e6004	ldr	x9, [x9, #0x10]
00000000003e6008	add	x1, sp, #0xf
00000000003e600c	mov	x0, x8
00000000003e6010	mov	w2, #0x1
00000000003e6014	blr	x9
00000000003e6018	ldrb	w8, [sp, #0xf]
00000000003e601c	cmp	w8, #0x0
00000000003e6020	cset	w8, ne
00000000003e6024	strb	w8, [x19, #0x154]
00000000003e6028	b	0x3e6044
00000000003e602c	mov	x0, x8
00000000003e6030	mov	x1, x3
00000000003e6034	bl	__ZN13CDXDataSource7GetUINTEm
00000000003e6038	cmp	w0, #0x0
00000000003e603c	cset	w8, ne
00000000003e6040	str	w8, [x19, #0x150]
00000000003e6044	ldp	x29, x30, [sp, #0x20]
00000000003e6048	ldp	x20, x19, [sp, #0x10]
00000000003e604c	add	sp, sp, #0x30
00000000003e6050	ret
00000000003e6054	mov	x0, x19
00000000003e6058	mov	x1, x8
00000000003e605c	ldp	x29, x30, [sp, #0x20]
00000000003e6060	ldp	x20, x19, [sp, #0x10]
00000000003e6064	add	sp, sp, #0x30
00000000003e6068	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
```

### `CDXGroupOrFragment::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK18CDXGroupOrFragment17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000003e62f0	stp	x22, x21, [sp, #-0x30]!
00000000003e62f4	stp	x20, x19, [sp, #0x10]
00000000003e62f8	stp	x29, x30, [sp, #0x20]
00000000003e62fc	add	x29, sp, #0x20
00000000003e6300	mov	x19, x1
00000000003e6304	mov	x20, x0
00000000003e6308	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
00000000003e630c	ldp	x8, x9, [x20, #0x138]
00000000003e6310	cmp	x8, x9
00000000003e6314	b.eq	0x3e6358
00000000003e6318	mov	x0, x19
00000000003e631c	mov	w1, #0x505
00000000003e6320	bl	__ZN11CDXDataSink3PutEt
00000000003e6324	ldr	w8, [x20, #0x140]
00000000003e6328	ldr	w9, [x20, #0x138]
00000000003e632c	sub	w8, w8, w9
00000000003e6330	and	w1, w8, #0xfffc
00000000003e6334	mov	x0, x19
00000000003e6338	bl	__ZN11CDXDataSink3PutEt
00000000003e633c	ldp	x21, x22, [x20, #0x138]
00000000003e6340	cmp	x21, x22
00000000003e6344	b.eq	0x3e6358
00000000003e6348	ldr	w1, [x21], #0x4
00000000003e634c	mov	x0, x19
00000000003e6350	bl	__ZN11CDXDataSink3PutEj
00000000003e6354	b	0x3e6340
00000000003e6358	ldr	w8, [x20, #0x150]
00000000003e635c	cbz	w8, 0x3e6370
00000000003e6360	sxtb	w2, w8
00000000003e6364	mov	x0, x19
00000000003e6368	mov	w1, #0x506
00000000003e636c	bl	__ZN11CDXDataSink12PutAttributeEta
00000000003e6370	ldrb	w8, [x20, #0x154]
00000000003e6374	cbz	w8, 0x3e6394
00000000003e6378	mov	x0, x19
00000000003e637c	mov	w1, #0x1100
00000000003e6380	mov	w2, #0x1
00000000003e6384	ldp	x29, x30, [sp, #0x20]
00000000003e6388	ldp	x20, x19, [sp, #0x10]
00000000003e638c	ldp	x22, x21, [sp], #0x30
00000000003e6390	b	__ZN11CDXDataSink12PutAttributeEth
00000000003e6394	ldp	x29, x30, [sp, #0x20]
00000000003e6398	ldp	x20, x19, [sp, #0x10]
00000000003e639c	ldp	x22, x21, [sp], #0x30
00000000003e63a0	ret
```

### `CDXGroupOrFragment::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK18CDXGroupOrFragment18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000003e63a4	stp	x20, x19, [sp, #-0x20]!
00000000003e63a8	stp	x29, x30, [sp, #0x10]
00000000003e63ac	add	x29, sp, #0x10
00000000003e63b0	mov	x19, x1
00000000003e63b4	mov	x20, x0
00000000003e63b8	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
00000000003e63bc	ldp	x8, x9, [x20, #0x138]
00000000003e63c0	cmp	x8, x9
00000000003e63c4	b.eq	0x3e63d8
00000000003e63c8	add	x2, x20, #0x138
00000000003e63cc	mov	x0, x19
00000000003e63d0	mov	w1, #0x505
00000000003e63d4	bl	__Z17CDXMLPutAttributeINSt3__16vectorIiNS0_9allocatorIiEEEEEvR11XMLDataSinktRKT_
00000000003e63d8	ldr	w8, [x20, #0x150]
00000000003e63dc	cbz	w8, 0x3e63f0
00000000003e63e0	add	x2, x20, #0x150
00000000003e63e4	mov	x0, x19
00000000003e63e8	mov	w1, #0x506
00000000003e63ec	bl	__Z17CDXMLPutAttributeI10CDXSeqTypeEvR11XMLDataSinktRKT_
00000000003e63f0	ldrb	w8, [x20, #0x154]
00000000003e63f4	cbz	w8, 0x3e6410
00000000003e63f8	mov	x0, x19
00000000003e63fc	mov	w1, #0x1100
00000000003e6400	mov	w2, #0x1
00000000003e6404	ldp	x29, x30, [sp, #0x10]
00000000003e6408	ldp	x20, x19, [sp], #0x20
00000000003e640c	b	__Z17CDXMLPutAttributeR11XMLDataSinktb
00000000003e6410	ldp	x29, x30, [sp, #0x10]
00000000003e6414	ldp	x20, x19, [sp], #0x20
00000000003e6418	ret
```

### `CDXGroupOrFragment::CDXGroupOrFragment(CDXGroupOrFragment const&)`

- **符号原名**：`__ZN18CDXGroupOrFragmentC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
00000000003e5f3c	stp	x20, x19, [sp, #-0x20]!
00000000003e5f40	stp	x29, x30, [sp, #0x10]
00000000003e5f44	add	x29, sp, #0x10
00000000003e5f48	mov	x20, x1
00000000003e5f4c	mov	x19, x0
00000000003e5f50	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000003e5f54	adrp	x8, 1507 ; 0x9c8000
00000000003e5f58	add	x8, x8, #0xb08
00000000003e5f5c	str	x8, [x0]
00000000003e5f60	add	x0, x0, #0x138
00000000003e5f64	stp	xzr, xzr, [x19, #0x140]
00000000003e5f68	str	xzr, [x19, #0x138]
00000000003e5f6c	ldp	x1, x2, [x20, #0x138]
00000000003e5f70	sub	x8, x2, x1
00000000003e5f74	asr	x3, x8, #2
00000000003e5f78	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000003e5f7c	ldr	w8, [x20, #0x150]
00000000003e5f80	str	w8, [x19, #0x150]
00000000003e5f84	ldrb	w8, [x20, #0x154]
00000000003e5f88	strb	w8, [x19, #0x154]
00000000003e5f8c	mov	x0, x19
00000000003e5f90	ldp	x29, x30, [sp, #0x10]
00000000003e5f94	ldp	x20, x19, [sp], #0x20
00000000003e5f98	ret
00000000003e5f9c	mov	x20, x0
00000000003e5fa0	mov	x0, x19
00000000003e5fa4	bl	__ZN16CDXGraphicObjectD2Ev
00000000003e5fa8	mov	x0, x20
00000000003e5fac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGroupOrFragment::~CDXGroupOrFragment()`

- **符号原名**：`__ZN18CDXGroupOrFragmentD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003e5ef8	stp	x20, x19, [sp, #-0x20]!
00000000003e5efc	stp	x29, x30, [sp, #0x10]
00000000003e5f00	add	x29, sp, #0x10
00000000003e5f04	mov	x19, x0
00000000003e5f08	adrp	x8, 1507 ; 0x9c8000
00000000003e5f0c	add	x8, x8, #0xb08
00000000003e5f10	str	x8, [x0]
00000000003e5f14	ldr	x0, [x0, #0x138]
00000000003e5f18	cbz	x0, 0x3e5f24
00000000003e5f1c	str	x0, [x19, #0x140]
00000000003e5f20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003e5f24	mov	x0, x19
00000000003e5f28	ldp	x29, x30, [sp, #0x10]
00000000003e5f2c	ldp	x20, x19, [sp], #0x20
00000000003e5f30	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXGroupOrFragment::CDXGroupOrFragment(unsigned short, int)`

- **符号原名**：`__ZN18CDXGroupOrFragmentC2Eti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003e5ec8	stp	x29, x30, [sp, #-0x10]!
00000000003e5ecc	mov	x29, sp
00000000003e5ed0	bl	__ZN16CDXGraphicObjectC2Eti
00000000003e5ed4	adrp	x8, 1507 ; 0x9c8000
00000000003e5ed8	add	x8, x8, #0xb08
00000000003e5edc	str	x8, [x0]
00000000003e5ee0	add	x8, x0, #0x138
00000000003e5ee4	stp	xzr, xzr, [x0, #0x140]
00000000003e5ee8	str	xzr, [x0, #0x138]
00000000003e5eec	stur	xzr, [x8, #0x15]
00000000003e5ef0	ldp	x29, x30, [sp], #0x10
00000000003e5ef4	ret
```

