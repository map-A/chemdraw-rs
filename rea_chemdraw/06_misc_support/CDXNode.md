# 类反汇编规范：`CDXNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXNode::CDXNode(int)` | 44 | Complex |
| `CDXNode::CDXNode(int)` | 1 | Trivial/Inline |
| `CDXNode::CDXNode(CDXNode const&)` | 238 | Complex |
| `CDXNode::CDXNode(CDXNode const&)` | 1 | Trivial/Inline |
| `CDXNode::~CDXNode()` | 47 | Complex |
| `CDXNode::~CDXNode()` | 1 | Trivial/Inline |
| `CDXNode::~CDXNode()` | 5 | Medium |
| `CDXNode::Clone() const` | 18 | Medium |
| `CDXNode::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 591 | Complex |
| `CDXNode::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 726 | Complex |
| `CDXNode::WriteAttributesTo(CDXDataSink&) const` | 463 | Complex |
| `CDXNode::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXNode::XMLWriteAttributes(XMLDataSink&) const` | 402 | Complex |
| `CDXNode::GetAttachmentNodeForBond(int) const` | 69 | Complex |
| `CDXNode::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXNode::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7CDXNode17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：726 行

```asm
00000000000bf55c	sub	sp, sp, #0x1f0
00000000000bf560	stp	x22, x21, [sp, #0x1c0]
00000000000bf564	stp	x20, x19, [sp, #0x1d0]
00000000000bf568	stp	x29, x30, [sp, #0x1e0]
00000000000bf56c	add	x29, sp, #0x1e0
00000000000bf570	mov	x20, x2
00000000000bf574	mov	x19, x0
00000000000bf578	sub	w8, w1, #0x400
00000000000bf57c	cmp	w8, #0x50
00000000000bf580	b.hi	0xbf8dc
00000000000bf584	adrp	x9, 2202 ; 0x959000
00000000000bf588	add	x9, x9, #0x822
00000000000bf58c	adr	x10, #16
00000000000bf590	ldrh	w11, [x9, x8, lsl #1]
00000000000bf594	add	x10, x10, x11, lsl #2
00000000000bf598	br	x10
00000000000bf59c	strh	w1, [x19, #0x14c]
00000000000bf5a0	ldrsb	w8, [x20, #0x17]
00000000000bf5a4	ldr	x9, [x20]
00000000000bf5a8	cmp	w8, #0x0
00000000000bf5ac	csel	x0, x9, x20, lt
00000000000bf5b0	bl	0x88943c ; symbol stub for: _atoi
00000000000bf5b4	strb	w0, [x19, #0x14e]
00000000000bf5b8	b	0xc0004
00000000000bf5bc	ldrsb	w8, [x20, #0x17]
00000000000bf5c0	tbnz	w8, #0x1f, 0xbfb08
00000000000bf5c4	and	w8, w8, #0xff
00000000000bf5c8	cmp	w8, #0x3
00000000000bf5cc	b.eq	0xbfb5c
00000000000bf5d0	cmp	w8, #0x4
00000000000bf5d4	b.eq	0xbfb44
00000000000bf5d8	b	0xc0004
00000000000bf5dc	adrp	x0, 2341 ; 0x9e4000
00000000000bf5e0	add	x0, x0, #0x160
00000000000bf5e4	mov	x1, x20
00000000000bf5e8	bl	__ZN10XMLPutEnumI15CDXLabelDisplayE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000bf5ec	str	w0, [x19, #0x17c]
00000000000bf5f0	b	0xc0004
00000000000bf5f4	adrp	x0, 2340 ; 0x9e3000
00000000000bf5f8	add	x0, x0, #0xcc0
00000000000bf5fc	mov	x1, x20
00000000000bf600	bl	__ZN10XMLPutEnumI16CDXRingBondCountE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000bf604	str	w0, [x19, #0x150]
00000000000bf608	b	0xc0004
00000000000bf60c	adrp	x0, 2340 ; 0x9e3000
00000000000bf610	add	x0, x0, #0xd00
00000000000bf614	mov	x1, x20
00000000000bf618	bl	__ZN10XMLPutEnumI15CDXUnsaturationE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000bf61c	str	w0, [x19, #0x154]
00000000000bf620	b	0xc0004
00000000000bf624	adrp	x0, 2341 ; 0x9e4000
00000000000bf628	add	x0, x0, #0x0
00000000000bf62c	mov	x1, x20
00000000000bf630	bl	__ZN10XMLPutEnumI15CDXAtomGeometryE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000bf634	str	w0, [x19, #0x170]
00000000000bf638	b	0xc0004
00000000000bf63c	add	x21, sp, #0x90
00000000000bf640	add	x0, sp, #0x90
00000000000bf644	mov	x1, x20
00000000000bf648	mov	w2, #0x8
00000000000bf64c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000bf650	add	x19, x19, #0x208
00000000000bf654	mov	x0, x19
00000000000bf658	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
00000000000bf65c	mov	w0, #0x18
00000000000bf660	bl	0x889298 ; symbol stub for: __Znwm
00000000000bf664	stp	xzr, xzr, [x0]
00000000000bf668	str	xzr, [x0, #0x10]
00000000000bf66c	str	x0, [x19]
00000000000bf670	add	x8, sp, #0x50
00000000000bf674	add	x1, x8, #0x8
00000000000bf678	str	x21, [sp, #0x50]
00000000000bf67c	add	x0, sp, #0x90
00000000000bf680	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000000bf684	ldr	x8, [x0]
00000000000bf688	ldur	x8, [x8, #-0x18]
00000000000bf68c	add	x8, x0, x8
00000000000bf690	ldrb	w8, [x8, #0x20]
00000000000bf694	mov	w9, #0x5
00000000000bf698	tst	w8, w9
00000000000bf69c	b.eq	0xbfdfc
00000000000bf6a0	mov	x1, #0x0
00000000000bf6a4	str	xzr, [sp, #0x50]
00000000000bf6a8	b	0xbfe00
00000000000bf6ac	add	x0, x19, #0x188
00000000000bf6b0	b	0xbfac0
00000000000bf6b4	ldrsb	w8, [x20, #0x17]
00000000000bf6b8	ldr	x9, [x20]
00000000000bf6bc	cmp	w8, #0x0
00000000000bf6c0	csel	x0, x9, x20, lt
00000000000bf6c4	bl	0x88943c ; symbol stub for: _atoi
00000000000bf6c8	str	w0, [x19, #0x178]
00000000000bf6cc	b	0xc0004
00000000000bf6d0	adrp	x0, 2340 ; 0x9e3000
00000000000bf6d4	add	x0, x0, #0xd90
00000000000bf6d8	mov	x1, x20
00000000000bf6dc	bl	__ZN10XMLPutEnumI14CDXTranslationE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000bf6e0	str	w0, [x19, #0x15c]
00000000000bf6e4	b	0xc0004
00000000000bf6e8	ldrsb	w8, [x20, #0x17]
00000000000bf6ec	ldr	x9, [x20]
00000000000bf6f0	cmp	w8, #0x0
00000000000bf6f4	csel	x0, x9, x20, lt
00000000000bf6f8	bl	0x88943c ; symbol stub for: _atoi
00000000000bf6fc	strh	w0, [x19, #0x254]
00000000000bf700	b	0xc0004
00000000000bf704	adrp	x0, 2340 ; 0x9e3000
00000000000bf708	add	x0, x0, #0xe00
00000000000bf70c	mov	x1, x20
00000000000bf710	bl	__ZN10XMLPutEnumI12CDXAbundanceE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000bf714	str	w0, [x19, #0x164]
00000000000bf718	b	0xc0004
00000000000bf71c	add	x0, sp, #0x90
00000000000bf720	sub	x4, x29, #0x40
00000000000bf724	mov	x1, x20
00000000000bf728	mov	x2, #0x0
00000000000bf72c	mov	w3, #0x3
00000000000bf730	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000bf734	ldrsb	w8, [sp, #0xa7]
00000000000bf738	tbnz	w8, #0x1f, 0xbfb84
00000000000bf73c	cmp	w8, #0x3
00000000000bf740	b.ne	0xbfe48
00000000000bf744	ldrh	w8, [sp, #0x90]
00000000000bf748	mov	w9, #0x4f4e
00000000000bf74c	eor	w8, w8, w9
00000000000bf750	ldrb	w9, [sp, #0x92]
00000000000bf754	mov	w10, #0x54
00000000000bf758	eor	w9, w9, w10
00000000000bf75c	orr	w8, w8, w9
00000000000bf760	cbnz	w8, 0xbfe48
00000000000bf764	b	0xbfbb4
00000000000bf768	ldrsb	w8, [x20, #0x17]
00000000000bf76c	ldr	x9, [x20]
00000000000bf770	cmp	w8, #0x0
00000000000bf774	csel	x0, x9, x20, lt
00000000000bf778	bl	0x88943c ; symbol stub for: _atoi
00000000000bf77c	strh	w0, [x19, #0x25c]
00000000000bf780	b	0xc0004
00000000000bf784	ldrsb	w8, [x20, #0x17]
00000000000bf788	ldr	x9, [x20]
00000000000bf78c	cmp	w8, #0x0
00000000000bf790	csel	x0, x9, x20, lt
00000000000bf794	bl	0x88943c ; symbol stub for: _atoi
00000000000bf798	strb	w0, [x19, #0x16c]
00000000000bf79c	b	0xc0004
00000000000bf7a0	ldrsb	w8, [x20, #0x17]
00000000000bf7a4	ldr	x9, [x20]
00000000000bf7a8	cmp	w8, #0x0
00000000000bf7ac	csel	x0, x9, x20, lt
00000000000bf7b0	bl	0x88943c ; symbol stub for: _atoi
00000000000bf7b4	str	w0, [x19, #0x264]
00000000000bf7b8	b	0xc0004
00000000000bf7bc	add	x21, sp, #0x90
00000000000bf7c0	add	x0, sp, #0x90
00000000000bf7c4	mov	x1, x20
00000000000bf7c8	mov	w2, #0x8
00000000000bf7cc	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000bf7d0	str	x21, [sp, #0x70]
00000000000bf7d4	add	x8, sp, #0x70
00000000000bf7d8	add	x1, x8, #0x8
00000000000bf7dc	add	x0, sp, #0x90
00000000000bf7e0	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000000bf7e4	ldr	x8, [x0]
00000000000bf7e8	ldur	x8, [x8, #-0x18]
00000000000bf7ec	add	x8, x0, x8
00000000000bf7f0	ldrb	w8, [x8, #0x20]
00000000000bf7f4	mov	w9, #0x5
00000000000bf7f8	tst	w8, w9
00000000000bf7fc	b.eq	0xbfdb4
00000000000bf800	mov	x1, #0x0
00000000000bf804	str	xzr, [sp, #0x70]
00000000000bf808	b	0xbfdb8
00000000000bf80c	add	x21, sp, #0x90
00000000000bf810	add	x0, sp, #0x90
00000000000bf814	mov	x1, x20
00000000000bf818	mov	w2, #0x8
00000000000bf81c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000bf820	str	x21, [sp, #0x60]
00000000000bf824	add	x8, sp, #0x60
00000000000bf828	add	x1, x8, #0x8
00000000000bf82c	add	x0, sp, #0x90
00000000000bf830	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000000bf834	ldr	x8, [x0]
00000000000bf838	ldur	x8, [x8, #-0x18]
00000000000bf83c	add	x8, x0, x8
00000000000bf840	ldrb	w8, [x8, #0x20]
00000000000bf844	mov	w9, #0x5
00000000000bf848	tst	w8, w9
00000000000bf84c	b.eq	0xbfdd8
00000000000bf850	mov	x1, #0x0
00000000000bf854	str	xzr, [sp, #0x60]
00000000000bf858	b	0xbfddc
00000000000bf85c	adrp	x0, 2340 ; 0x9e3000
00000000000bf860	add	x0, x0, #0xc00
00000000000bf864	mov	x1, x20
00000000000bf868	bl	__ZN10XMLPutEnumI11CDXNodeTypeE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000000bf86c	str	w0, [x19, #0x13c]
00000000000bf870	b	0xc0004
00000000000bf874	ldrsb	w8, [x20, #0x17]
00000000000bf878	ldr	x9, [x20]
00000000000bf87c	cmp	w8, #0x0
00000000000bf880	csel	x0, x9, x20, lt
00000000000bf884	bl	0x88943c ; symbol stub for: _atoi
00000000000bf888	strh	w0, [x19, #0x140]
00000000000bf88c	b	0xc0004
00000000000bf890	add	x0, sp, #0x90
00000000000bf894	sub	x4, x29, #0x40
00000000000bf898	mov	x1, x20
00000000000bf89c	mov	x2, #0x0
00000000000bf8a0	mov	w3, #0x3
00000000000bf8a4	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000bf8a8	ldrsb	w8, [sp, #0xa7]
00000000000bf8ac	tbnz	w8, #0x1f, 0xbfbc4
00000000000bf8b0	cmp	w8, #0x3
00000000000bf8b4	b.ne	0xbfeec
00000000000bf8b8	ldrh	w8, [sp, #0x90]
00000000000bf8bc	mov	w9, #0x4f4e
00000000000bf8c0	eor	w8, w8, w9
00000000000bf8c4	ldrb	w9, [sp, #0x92]
00000000000bf8c8	mov	w10, #0x54
00000000000bf8cc	eor	w9, w9, w10
00000000000bf8d0	orr	w8, w8, w9
00000000000bf8d4	cbnz	w8, 0xbfeec
00000000000bf8d8	b	0xbfbf4
00000000000bf8dc	mov	x0, x19
00000000000bf8e0	mov	x2, x20
00000000000bf8e4	ldp	x29, x30, [sp, #0x1e0]
00000000000bf8e8	ldp	x20, x19, [sp, #0x1d0]
00000000000bf8ec	ldp	x22, x21, [sp, #0x1c0]
00000000000bf8f0	add	sp, sp, #0x1f0
00000000000bf8f4	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000bf8f8	ldrsb	w8, [x20, #0x17]
00000000000bf8fc	ldr	x9, [x20]
00000000000bf900	cmp	w8, #0x0
00000000000bf904	csel	x0, x9, x20, lt
00000000000bf908	bl	0x88943c ; symbol stub for: _atoi
00000000000bf90c	strh	w0, [x19, #0x144]
00000000000bf910	b	0xc0004
00000000000bf914	ldrsb	w8, [x20, #0x17]
00000000000bf918	ldr	x9, [x20]
00000000000bf91c	cmp	w8, #0x0
00000000000bf920	csel	x0, x9, x20, lt
00000000000bf924	bl	0x889430 ; symbol stub for: _atof
00000000000bf928	fcvtzs	w8, d0, #0x18
00000000000bf92c	str	w8, [x19, #0x138]
00000000000bf930	b	0xc0004
00000000000bf934	adrp	x0, 2340 ; 0x9e3000
00000000000bf938	add	x0, x0, #0xc50
00000000000bf93c	mov	x1, x20
00000000000bf940	bl	__ZN10XMLPutEnumI10CDXRadicalE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
; ... (truncated 476 instructions)
```

### `CDXNode::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN7CDXNode14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：591 行

```asm
00000000000beb60	sub	sp, sp, #0xc0
00000000000beb64	stp	x28, x27, [sp, #0x60]
00000000000beb68	stp	x26, x25, [sp, #0x70]
00000000000beb6c	stp	x24, x23, [sp, #0x80]
00000000000beb70	stp	x22, x21, [sp, #0x90]
00000000000beb74	stp	x20, x19, [sp, #0xa0]
00000000000beb78	stp	x29, x30, [sp, #0xb0]
00000000000beb7c	add	x29, sp, #0xb0
00000000000beb80	mov	x20, x3
00000000000beb84	mov	x22, x2
00000000000beb88	mov	x21, x1
00000000000beb8c	mov	x19, x0
00000000000beb90	sub	w8, w2, #0x400
00000000000beb94	cmp	w8, #0x50
00000000000beb98	b.hi	0xbf1ec
00000000000beb9c	adrp	x9, 2203 ; 0x959000
00000000000beba0	add	x9, x9, #0x780
00000000000beba4	adr	x10, #16
00000000000beba8	ldrh	w11, [x9, x8, lsl #1]
00000000000bebac	add	x10, x10, x11, lsl #2
00000000000bebb0	br	x10
00000000000bebb4	strh	w22, [x19, #0x14c]
00000000000bebb8	mov	x0, x21
00000000000bebbc	mov	x1, x20
00000000000bebc0	bl	__ZN13CDXDataSource6GetINTEm
00000000000bebc4	strb	w0, [x19, #0x14e]
00000000000bebc8	b	0xbf3e8
00000000000bebcc	cbz	x20, 0xbebe0
00000000000bebd0	mov	x0, x21
00000000000bebd4	mov	x1, x20
00000000000bebd8	bl	__ZN13CDXDataSource6GetINTEm
00000000000bebdc	cbz	w0, 0xbf3e8
00000000000bebe0	strh	w22, [x19, #0x180]
00000000000bebe4	b	0xbf3e8
00000000000bebe8	add	x0, x19, #0x228
00000000000bebec	b	0xbf174
00000000000bebf0	mov	x0, x21
00000000000bebf4	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000000bebf8	str	w0, [x19, #0x264]
00000000000bebfc	b	0xbf3e8
00000000000bec00	mov	x0, x21
00000000000bec04	mov	x1, x20
00000000000bec08	bl	__ZN13CDXDataSource6GetINTEm
00000000000bec0c	strb	w0, [x19, #0x16c]
00000000000bec10	b	0xbf3e8
00000000000bec14	and	x8, x20, #0x3
00000000000bec18	cmp	x8, #0x2
00000000000bec1c	b.ne	0xbf21c
00000000000bec20	mov	x0, x21
00000000000bec24	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000000bec28	sxth	x22, w0
00000000000bec2c	mov	w8, #0x2
00000000000bec30	bfi	x8, x22, #2, #62
00000000000bec34	cmp	x8, x20
00000000000bec38	b.eq	0xbf220
00000000000bec3c	mov	w0, #0x10
00000000000bec40	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000bec44	mov	x20, x0
00000000000bec48	adrp	x1, 2138 ; 0x918000
00000000000bec4c	add	x1, x1, #0xeb3 ; literal pool for: "kCDXProp_Node_Attachments: size does not match count"
00000000000bec50	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000bec54	adrp	x1, 2278 ; 0x9a4000
00000000000bec58	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000000bec5c	adrp	x2, 2278 ; 0x9a4000
00000000000bec60	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000bec64	mov	x0, x20
00000000000bec68	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000bec6c	mov	x0, x21
00000000000bec70	mov	x1, x20
00000000000bec74	bl	__ZN13CDXDataSource6GetINTEm
00000000000bec78	str	w0, [x19, #0x15c]
00000000000bec7c	b	0xbf3e8
00000000000bec80	mov	x0, x21
00000000000bec84	mov	x1, x20
00000000000bec88	bl	__ZN13CDXDataSource6GetINTEm
00000000000bec8c	str	w0, [x19, #0x178]
00000000000bec90	b	0xbf3e8
00000000000bec94	mov	x0, x21
00000000000bec98	mov	x1, x20
00000000000bec9c	bl	__ZN13CDXDataSource6GetINTEm
00000000000beca0	sxtb	w8, w0
00000000000beca4	strh	w8, [x19, #0x25c]
00000000000beca8	b	0xbf3e8
00000000000becac	mov	x0, x21
00000000000becb0	mov	x1, x20
00000000000becb4	bl	__ZN13CDXDataSource6GetINTEm
00000000000becb8	str	w0, [x19, #0x154]
00000000000becbc	b	0xbf3e8
00000000000becc0	mov	x0, x21
00000000000becc4	mov	x1, x20
00000000000becc8	bl	__ZN13CDXDataSource7GetUINTEm
00000000000beccc	strh	w0, [x19, #0x254]
00000000000becd0	b	0xbf3e8
00000000000becd4	mov	x0, x21
00000000000becd8	mov	x1, x20
00000000000becdc	bl	__ZN13CDXDataSource6GetINTEm
00000000000bece0	str	w0, [x19, #0x150]
00000000000bece4	b	0xbf3e8
00000000000bece8	add	x0, x19, #0x210
00000000000becec	b	0xbf174
00000000000becf0	add	x22, x19, #0x188
00000000000becf4	add	x8, sp, #0x38
00000000000becf8	mov	x0, x21
00000000000becfc	mov	x1, x20
00000000000bed00	bl	__ZN13CDXDataSource9GetStringEm
00000000000bed04	ldrsb	w8, [x19, #0x19f]
00000000000bed08	tbz	w8, #0x1f, 0xbed14
00000000000bed0c	ldr	x0, [x22]
00000000000bed10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bed14	ldur	q0, [sp, #0x38]
00000000000bed18	str	q0, [x22]
00000000000bed1c	ldr	x8, [sp, #0x48]
00000000000bed20	str	x8, [x22, #0x10]
00000000000bed24	cmp	x20, #0x2
00000000000bed28	b.lo	0xbf3e8
00000000000bed2c	ldrsb	w8, [x19, #0x19f]
00000000000bed30	tbnz	w8, #0x1f, 0xbf30c
00000000000bed34	ldrb	w9, [x19, #0x189]
00000000000bed38	cbnz	w9, 0xbf3e8
00000000000bed3c	and	x8, x8, #0xff
00000000000bed40	mov	x9, x22
00000000000bed44	b	0xbf31c
00000000000bed48	mov	x0, x21
00000000000bed4c	mov	x1, x20
00000000000bed50	bl	__ZN13CDXDataSource6GetINTEm
00000000000bed54	str	w0, [x19, #0x17c]
00000000000bed58	b	0xbf3e8
00000000000bed5c	mov	x0, x21
00000000000bed60	mov	x1, x20
00000000000bed64	bl	__ZN13CDXDataSource6GetINTEm
00000000000bed68	str	w0, [x19, #0x170]
00000000000bed6c	b	0xbf3e8
00000000000bed70	mov	x0, x21
00000000000bed74	mov	x1, x20
00000000000bed78	bl	__ZN13CDXDataSource6GetINTEm
00000000000bed7c	str	w0, [x19, #0x164]
00000000000bed80	b	0xbf3e8
00000000000bed84	mov	x0, x21
00000000000bed88	bl	__ZN13CDXDataSource9GetUINT16Ev
00000000000bed8c	sxth	w22, w0
00000000000bed90	tbz	w0, #0xf, 0xbeda0
00000000000bed94	mov	w8, #0x1
00000000000bed98	strb	w8, [x19, #0x250]
00000000000bed9c	neg	w22, w22
00000000000beda0	sub	x1, x20, #0x2
00000000000beda4	add	x8, sp, #0x20
00000000000beda8	mov	x0, x21
00000000000bedac	bl	__ZN13CDXDataSource9GetStringEm
00000000000bedb0	add	x19, x19, #0x248
00000000000bedb4	mov	x0, x19
00000000000bedb8	bl	__Z13DeleteAndNullINSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEEEvRPT_
00000000000bedbc	mov	w0, #0x18
00000000000bedc0	bl	0x889298 ; symbol stub for: __Znwm
00000000000bedc4	stp	xzr, xzr, [x0]
00000000000bedc8	str	xzr, [x0, #0x10]
00000000000bedcc	str	x0, [x19]
00000000000bedd0	cmp	w22, #0x1
00000000000bedd4	b.lt	0xbefc8
00000000000bedd8	mov	x21, #-0x5555555555555556
00000000000beddc	movk	x21, #0xaaa, lsl #48
00000000000bede0	mov	x23, #-0x5555555555555556
00000000000bede4	movk	x23, #0xaaab
00000000000bede8	mov	x24, #0x5555555555555555
00000000000bedec	movk	x24, #0x555, lsl #48
00000000000bedf0	mov	w25, #0x18
00000000000bedf4	ldrsb	w8, [sp, #0x37]
00000000000bedf8	tbnz	w8, #0x1f, 0xbee14
00000000000bedfc	and	x8, x8, #0xff
00000000000bee00	cmp	w8, #0x4
00000000000bee04	b.ls	0xbefc8
00000000000bee08	add	x9, sp, #0x20
00000000000bee0c	ldrh	w10, [sp, #0x22]
00000000000bee10	b	0xbee28
00000000000bee14	ldr	x8, [sp, #0x28]
00000000000bee18	cmp	x8, #0x4
00000000000bee1c	b.ls	0xbefc8
00000000000bee20	ldr	x9, [sp, #0x20]
00000000000bee24	ldrh	w10, [x9, #0x2]
00000000000bee28	sbfiz	x11, x10, #2, #16
00000000000bee2c	add	x10, x11, w10, sxth
00000000000bee30	lsl	x26, x10, #1
00000000000bee34	add	w10, w26, #0x4
00000000000bee38	cmp	x8, w10, sxtw
00000000000bee3c	b.lo	0xbefc8
00000000000bee40	ldrsh	x27, [x9]
00000000000bee44	sxtw	x2, w10
00000000000bee48	add	x0, sp, #0x38
00000000000bee4c	add	x1, sp, #0x20
00000000000bee50	add	x4, sp, #0x8
00000000000bee54	mov	x3, #-0x1
00000000000bee58	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000bee5c	ldrsb	w8, [sp, #0x37]
00000000000bee60	tbz	w8, #0x1f, 0xbee6c
00000000000bee64	ldr	x0, [sp, #0x20]
00000000000bee68	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bee6c	ldur	q0, [sp, #0x38]
00000000000bee70	str	q0, [sp, #0x20]
00000000000bee74	ldr	x8, [sp, #0x48]
00000000000bee78	str	x8, [sp, #0x30]
00000000000bee7c	ldr	x20, [x19]
00000000000bee80	sub	x8, x27, x26
00000000000bee84	sub	x3, x8, #0x2
00000000000bee88	add	x0, sp, #0x8
00000000000bee8c	add	x1, sp, #0x20
00000000000bee90	add	x4, sp, #0x38
00000000000bee94	mov	x2, #0x0
00000000000bee98	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000bee9c	mov	x0, x20
00000000000beea0	ldr	x9, [x0, #0x10]!
00000000000beea4	ldur	x8, [x0, #-0x8]
00000000000beea8	cmp	x8, x9
00000000000beeac	b.hs	0xbeed0
00000000000beeb0	ldur	q0, [sp, #0x8]
00000000000beeb4	ldr	x9, [sp, #0x18]
00000000000beeb8	str	x9, [x8, #0x10]
00000000000beebc	str	q0, [x8], #0x18
00000000000beec0	stp	xzr, xzr, [sp, #0x10]
00000000000beec4	str	xzr, [sp, #0x8]
00000000000beec8	str	x8, [x20, #0x8]
00000000000beecc	b	0xbef60
00000000000beed0	ldr	x10, [x20]
00000000000beed4	sub	x8, x8, x10
00000000000beed8	asr	x8, x8, #3
00000000000beedc	mul	x26, x8, x23
00000000000beee0	add	x8, x26, #0x1
00000000000beee4	cmp	x8, x21
00000000000beee8	b.hi	0xbf408
00000000000beeec	sub	x9, x9, x10
00000000000beef0	asr	x9, x9, #3
00000000000beef4	mul	x9, x9, x23
00000000000beef8	lsl	x10, x9, #1
00000000000beefc	cmp	x10, x8
00000000000bef00	csel	x8, x10, x8, hi
00000000000bef04	cmp	x9, x24
00000000000bef08	csel	x1, x8, x21, lo
00000000000bef0c	str	x0, [sp, #0x58]
00000000000bef10	cbz	x1, 0xbef1c
00000000000bef14	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000000bef18	b	0xbef20
00000000000bef1c	mov	x0, #0x0
00000000000bef20	madd	x8, x26, x25, x0
00000000000bef24	stp	x0, x8, [sp, #0x38]
00000000000bef28	madd	x9, x1, x25, x0
00000000000bef2c	str	x9, [sp, #0x50]
00000000000bef30	ldur	q0, [sp, #0x8]
00000000000bef34	ldr	x9, [sp, #0x18]
00000000000bef38	str	x9, [x8, #0x10]
00000000000bef3c	str	q0, [x8], #0x18
00000000000bef40	stp	xzr, xzr, [sp, #0x10]
00000000000bef44	str	xzr, [sp, #0x8]
; ... (truncated 341 instructions)
```

### `CDXNode::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK7CDXNode17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：463 行

```asm
00000000000c0b28	stp	x22, x21, [sp, #-0x30]!
00000000000c0b2c	stp	x20, x19, [sp, #0x10]
00000000000c0b30	stp	x29, x30, [sp, #0x20]
00000000000c0b34	add	x29, sp, #0x20
00000000000c0b38	mov	x19, x1
00000000000c0b3c	mov	x20, x0
00000000000c0b40	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
00000000000c0b44	ldr	w8, [x20, #0x13c]
00000000000c0b48	cmp	w8, #0x1
00000000000c0b4c	b.eq	0xc0b70
00000000000c0b50	and	w2, w8, #0xffff
00000000000c0b54	mov	x0, x19
00000000000c0b58	mov	w1, #0x400
00000000000c0b5c	bl	__ZN11CDXDataSink12PutAttributeEtt
00000000000c0b60	ldr	w8, [x20, #0x13c]
00000000000c0b64	cmp	w8, #0xd
00000000000c0b68	ccmp	w8, #0x1, #0x4, ne
00000000000c0b6c	b.ne	0xc0b88
00000000000c0b70	ldrh	w2, [x20, #0x140]
00000000000c0b74	cmp	w2, #0x6
00000000000c0b78	b.eq	0xc0b88
00000000000c0b7c	mov	x0, x19
00000000000c0b80	mov	w1, #0x402
00000000000c0b84	bl	__ZN11CDXDataSink12PutAttributeEtt
00000000000c0b88	ldrh	w2, [x20, #0x142]
00000000000c0b8c	mov	w8, #0xffff
00000000000c0b90	cmp	w2, w8
00000000000c0b94	b.eq	0xc0ba4
00000000000c0b98	mov	x0, x19
00000000000c0b9c	mov	w1, #0x42b
00000000000c0ba0	bl	__ZN11CDXDataSink12PutAttributeEtt
00000000000c0ba4	ldr	w2, [x20, #0x138]
00000000000c0ba8	cbz	w2, 0xc0bd4
00000000000c0bac	tst	w2, #0xffffff
00000000000c0bb0	b.eq	0xc0bc4
00000000000c0bb4	mov	x0, x19
00000000000c0bb8	mov	w1, #0x421
00000000000c0bbc	bl	__ZN11CDXDataSink12PutAttributeEtj
00000000000c0bc0	b	0xc0bd4
00000000000c0bc4	asr	w2, w2, #24
00000000000c0bc8	mov	x0, x19
00000000000c0bcc	mov	w1, #0x421
00000000000c0bd0	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0bd4	ldr	w8, [x20, #0x148]
00000000000c0bd8	cbz	w8, 0xc0bec
00000000000c0bdc	and	w2, w8, #0xff
00000000000c0be0	mov	x0, x19
00000000000c0be4	mov	w1, #0x422
00000000000c0be8	bl	__ZN11CDXDataSink12PutAttributeEth
00000000000c0bec	ldrh	w8, [x20, #0x144]
00000000000c0bf0	cbz	w8, 0xc0c04
00000000000c0bf4	sxth	w2, w8
00000000000c0bf8	mov	x0, x19
00000000000c0bfc	mov	w1, #0x420
00000000000c0c00	bl	__ZN11CDXDataSink12PutAttributeEts
00000000000c0c04	ldrh	w1, [x20, #0x14c]
00000000000c0c08	cbz	w1, 0xc0c18
00000000000c0c0c	ldrsb	w2, [x20, #0x14e]
00000000000c0c10	mov	x0, x19
00000000000c0c14	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0c18	ldr	w8, [x20, #0x150]
00000000000c0c1c	cmn	w8, #0x1
00000000000c0c20	b.eq	0xc0c34
00000000000c0c24	sxtb	w2, w8
00000000000c0c28	mov	x0, x19
00000000000c0c2c	mov	w1, #0x425
00000000000c0c30	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0c34	ldr	w8, [x20, #0x154]
00000000000c0c38	cbz	w8, 0xc0c4c
00000000000c0c3c	sxtb	w2, w8
00000000000c0c40	mov	x0, x19
00000000000c0c44	mov	w1, #0x426
00000000000c0c48	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0c4c	ldr	w8, [x20, #0x158]
00000000000c0c50	cbz	w8, 0xc0c64
00000000000c0c54	sxtb	w2, w8
00000000000c0c58	mov	x0, x19
00000000000c0c5c	mov	w1, #0x428
00000000000c0c60	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0c64	ldr	w8, [x20, #0x15c]
00000000000c0c68	cbz	w8, 0xc0c7c
00000000000c0c6c	sxtb	w2, w8
00000000000c0c70	mov	x0, x19
00000000000c0c74	mov	w1, #0x438
00000000000c0c78	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0c7c	ldr	w8, [x20, #0x164]
00000000000c0c80	cbz	w8, 0xc0c94
00000000000c0c84	sxtb	w2, w8
00000000000c0c88	mov	x0, x19
00000000000c0c8c	mov	w1, #0x43f
00000000000c0c90	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0c94	ldrb	w8, [x20, #0x160]
00000000000c0c98	cbz	w8, 0xc0cb4
00000000000c0c9c	mov	x0, x19
00000000000c0ca0	mov	w1, #0x424
00000000000c0ca4	bl	__ZN11CDXDataSink3PutEt
00000000000c0ca8	mov	x0, x19
00000000000c0cac	mov	w1, #0x0
00000000000c0cb0	bl	__ZN11CDXDataSink3PutEt
00000000000c0cb4	ldr	w8, [x20, #0x168]
00000000000c0cb8	cbz	w8, 0xc0ccc
00000000000c0cbc	sxtb	w2, w8
00000000000c0cc0	mov	x0, x19
00000000000c0cc4	mov	w1, #0x440
00000000000c0cc8	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0ccc	ldr	w8, [x20, #0x13c]
00000000000c0cd0	cmp	w8, #0xc
00000000000c0cd4	b.ne	0xc0cf0
00000000000c0cd8	ldrsb	w2, [x20, #0x16c]
00000000000c0cdc	cmp	w2, #0x1
00000000000c0ce0	b.lt	0xc0cf0
00000000000c0ce4	mov	x0, x19
00000000000c0ce8	mov	w1, #0x44b
00000000000c0cec	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0cf0	ldrb	w8, [x20, #0x161]
00000000000c0cf4	cbz	w8, 0xc0d10
00000000000c0cf8	mov	x0, x19
00000000000c0cfc	mov	w1, #0x429
00000000000c0d00	bl	__ZN11CDXDataSink3PutEt
00000000000c0d04	mov	x0, x19
00000000000c0d08	mov	w1, #0x0
00000000000c0d0c	bl	__ZN11CDXDataSink3PutEt
00000000000c0d10	ldrb	w8, [x20, #0x162]
00000000000c0d14	cbz	w8, 0xc0d30
00000000000c0d18	mov	x0, x19
00000000000c0d1c	mov	w1, #0x427
00000000000c0d20	bl	__ZN11CDXDataSink3PutEt
00000000000c0d24	mov	x0, x19
00000000000c0d28	mov	w1, #0x0
00000000000c0d2c	bl	__ZN11CDXDataSink3PutEt
00000000000c0d30	ldrb	w8, [x20, #0x25e]
00000000000c0d34	cbz	w8, 0xc0d50
00000000000c0d38	mov	x0, x19
00000000000c0d3c	mov	w1, #0x448
00000000000c0d40	bl	__ZN11CDXDataSink3PutEt
00000000000c0d44	mov	x0, x19
00000000000c0d48	mov	w1, #0x0
00000000000c0d4c	bl	__ZN11CDXDataSink3PutEt
00000000000c0d50	ldrb	w8, [x20, #0x260]
00000000000c0d54	cbz	w8, 0xc0d70
00000000000c0d58	mov	x0, x19
00000000000c0d5c	mov	w1, #0x450
00000000000c0d60	bl	__ZN11CDXDataSink3PutEt
00000000000c0d64	mov	x0, x19
00000000000c0d68	mov	w1, #0x0
00000000000c0d6c	bl	__ZN11CDXDataSink3PutEt
00000000000c0d70	ldr	w8, [x20, #0x170]
00000000000c0d74	cbz	w8, 0xc0d88
00000000000c0d78	sxtb	w2, w8
00000000000c0d7c	mov	x0, x19
00000000000c0d80	mov	w1, #0x430
00000000000c0d84	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0d88	ldr	w8, [x20, #0x174]
00000000000c0d8c	cbz	w8, 0xc0da0
00000000000c0d90	sxtb	w2, w8
00000000000c0d94	mov	x0, x19
00000000000c0d98	mov	w1, #0x437
00000000000c0d9c	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0da0	ldr	w2, [x20, #0x178]
00000000000c0da4	cbz	w2, 0xc0db4
00000000000c0da8	mov	x0, x19
00000000000c0dac	mov	w1, #0x434
00000000000c0db0	bl	__ZN11CDXDataSink12PutAttributeEti
00000000000c0db4	ldr	x8, [x20, #0x200]
00000000000c0db8	cbz	x8, 0xc0e10
00000000000c0dbc	ldp	x9, x8, [x8]
00000000000c0dc0	cmp	x9, x8
00000000000c0dc4	b.eq	0xc0e10
00000000000c0dc8	mov	x0, x19
00000000000c0dcc	mov	w1, #0x431
00000000000c0dd0	bl	__ZN11CDXDataSink3PutEt
00000000000c0dd4	ldr	x8, [x20, #0x200]
00000000000c0dd8	ldr	w9, [x8, #0x8]
00000000000c0ddc	ldr	w8, [x8]
00000000000c0de0	sub	w8, w9, w8
00000000000c0de4	and	w1, w8, #0xfffc
00000000000c0de8	mov	x0, x19
00000000000c0dec	bl	__ZN11CDXDataSink3PutEt
00000000000c0df0	ldr	x8, [x20, #0x200]
00000000000c0df4	ldp	x21, x22, [x8]
00000000000c0df8	cmp	x21, x22
00000000000c0dfc	b.eq	0xc0e10
00000000000c0e00	ldr	w1, [x21], #0x4
00000000000c0e04	mov	x0, x19
00000000000c0e08	bl	__ZN11CDXDataSink3PutEj
00000000000c0e0c	b	0xc0df8
00000000000c0e10	ldr	x8, [x20, #0x228]
00000000000c0e14	ldr	x9, [x20, #0x230]
00000000000c0e18	cmp	x8, x9
00000000000c0e1c	b.eq	0xc0e64
00000000000c0e20	mov	x0, x19
00000000000c0e24	mov	w1, #0x44e
00000000000c0e28	bl	__ZN11CDXDataSink3PutEt
00000000000c0e2c	ldr	w8, [x20, #0x230]
00000000000c0e30	ldr	w9, [x20, #0x228]
00000000000c0e34	sub	w8, w8, w9
00000000000c0e38	and	w1, w8, #0xfffc
00000000000c0e3c	mov	x0, x19
00000000000c0e40	bl	__ZN11CDXDataSink3PutEt
00000000000c0e44	ldr	x21, [x20, #0x228]
00000000000c0e48	ldr	x22, [x20, #0x230]
00000000000c0e4c	cmp	x21, x22
00000000000c0e50	b.eq	0xc0e64
00000000000c0e54	ldr	w1, [x21], #0x4
00000000000c0e58	mov	x0, x19
00000000000c0e5c	bl	__ZN11CDXDataSink3PutEj
00000000000c0e60	b	0xc0e4c
00000000000c0e64	ldr	x8, [x20, #0x210]
00000000000c0e68	ldr	x9, [x20, #0x218]
00000000000c0e6c	cmp	x8, x9
00000000000c0e70	b.eq	0xc0eb8
00000000000c0e74	mov	x0, x19
00000000000c0e78	mov	w1, #0x44f
00000000000c0e7c	bl	__ZN11CDXDataSink3PutEt
00000000000c0e80	ldr	w8, [x20, #0x218]
00000000000c0e84	ldr	w9, [x20, #0x210]
00000000000c0e88	sub	w8, w8, w9
00000000000c0e8c	and	w1, w8, #0xfffc
00000000000c0e90	mov	x0, x19
00000000000c0e94	bl	__ZN11CDXDataSink3PutEt
00000000000c0e98	ldr	x21, [x20, #0x210]
00000000000c0e9c	ldr	x22, [x20, #0x218]
00000000000c0ea0	cmp	x21, x22
00000000000c0ea4	b.eq	0xc0eb8
00000000000c0ea8	ldr	w1, [x21], #0x4
00000000000c0eac	mov	x0, x19
00000000000c0eb0	bl	__ZN11CDXDataSink3PutEj
00000000000c0eb4	b	0xc0ea0
00000000000c0eb8	ldr	w8, [x20, #0x17c]
00000000000c0ebc	cbz	w8, 0xc0ed0
00000000000c0ec0	sxtb	w2, w8
00000000000c0ec4	mov	x0, x19
00000000000c0ec8	mov	w1, #0x401
00000000000c0ecc	bl	__ZN11CDXDataSink12PutAttributeEta
00000000000c0ed0	ldrsb	w8, [x20, #0x19f]
00000000000c0ed4	tbnz	w8, #0x1f, 0xc1230
00000000000c0ed8	and	x8, x8, #0xff
00000000000c0edc	cbz	x8, 0xc0efc
00000000000c0ee0	add	x21, x20, #0x188
00000000000c0ee4	mov	x0, x19
00000000000c0ee8	mov	w1, #0x433
00000000000c0eec	bl	__ZN11CDXDataSink3PutEt
00000000000c0ef0	mov	x0, x19
00000000000c0ef4	mov	x1, x21
00000000000c0ef8	bl	__Z6CDXPutR11CDXDataSinkRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000000c0efc	ldrsb	w8, [x20, #0x1b7]
00000000000c0f00	tbnz	w8, #0x1f, 0xc123c
00000000000c0f04	and	x8, x8, #0xff
00000000000c0f08	cbz	x8, 0xc0f28
00000000000c0f0c	add	x21, x20, #0x1a0
; ... (truncated 213 instructions)
```

### `CDXNode::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK7CDXNode18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：402 行

```asm
00000000000c1300	sub	sp, sp, #0x50
00000000000c1304	stp	x22, x21, [sp, #0x20]
00000000000c1308	stp	x20, x19, [sp, #0x30]
00000000000c130c	stp	x29, x30, [sp, #0x40]
00000000000c1310	add	x29, sp, #0x40
00000000000c1314	mov	x19, x1
00000000000c1318	mov	x20, x0
00000000000c131c	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
00000000000c1320	add	x21, x20, #0x13c
00000000000c1324	ldr	w8, [x20, #0x13c]
00000000000c1328	cmp	w8, #0x1
00000000000c132c	b.eq	0xc1350
00000000000c1330	mov	x0, x19
00000000000c1334	mov	w1, #0x400
00000000000c1338	mov	x2, x21
00000000000c133c	bl	__Z17CDXMLPutAttributeI11CDXNodeTypeEvR11XMLDataSinktRKT_
00000000000c1340	ldr	w8, [x21]
00000000000c1344	cmp	w8, #0xd
00000000000c1348	ccmp	w8, #0x1, #0x4, ne
00000000000c134c	b.ne	0xc136c
00000000000c1350	ldrh	w8, [x20, #0x140]
00000000000c1354	cmp	w8, #0x6
00000000000c1358	b.eq	0xc136c
00000000000c135c	add	x2, x20, #0x140
00000000000c1360	mov	x0, x19
00000000000c1364	mov	w1, #0x402
00000000000c1368	bl	__Z17CDXMLPutAttributeItEvR11XMLDataSinktRKT_
00000000000c136c	ldrsh	w8, [x20, #0x142]
00000000000c1370	cmn	w8, #0x1
00000000000c1374	b.eq	0xc1388
00000000000c1378	add	x2, x20, #0x142
00000000000c137c	mov	x0, x19
00000000000c1380	mov	w1, #0x42b
00000000000c1384	bl	__Z17CDXMLPutAttributeItEvR11XMLDataSinktRKT_
00000000000c1388	ldr	w8, [x20, #0x138]
00000000000c138c	cbz	w8, 0xc13b4
00000000000c1390	scvtf	d0, w8
00000000000c1394	mov	x8, #0x3e70000000000000
00000000000c1398	fmov	d1, x8
00000000000c139c	fmul	d0, d0, d1
00000000000c13a0	str	d0, [sp, #0x8]
00000000000c13a4	add	x2, sp, #0x8
00000000000c13a8	mov	x0, x19
00000000000c13ac	mov	w1, #0x421
00000000000c13b0	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
00000000000c13b4	ldr	w8, [x20, #0x148]
00000000000c13b8	cbz	w8, 0xc13cc
00000000000c13bc	add	x2, x20, #0x148
00000000000c13c0	mov	x0, x19
00000000000c13c4	mov	w1, #0x422
00000000000c13c8	bl	__Z17CDXMLPutAttributeI10CDXRadicalEvR11XMLDataSinktRKT_
00000000000c13cc	ldrh	w8, [x20, #0x144]
00000000000c13d0	cbz	w8, 0xc13e4
00000000000c13d4	add	x2, x20, #0x144
00000000000c13d8	mov	x0, x19
00000000000c13dc	mov	w1, #0x420
00000000000c13e0	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000000c13e4	ldrh	w1, [x20, #0x14c]
00000000000c13e8	cbz	w1, 0xc13f8
00000000000c13ec	add	x2, x20, #0x14e
00000000000c13f0	mov	x0, x19
00000000000c13f4	bl	__Z17CDXMLPutAttributeIaEvR11XMLDataSinktRKT_
00000000000c13f8	ldr	w8, [x20, #0x150]
00000000000c13fc	cmn	w8, #0x1
00000000000c1400	b.eq	0xc1414
00000000000c1404	add	x2, x20, #0x150
00000000000c1408	mov	x0, x19
00000000000c140c	mov	w1, #0x425
00000000000c1410	bl	__Z17CDXMLPutAttributeI16CDXRingBondCountEvR11XMLDataSinktRKT_
00000000000c1414	ldr	w8, [x20, #0x154]
00000000000c1418	cbz	w8, 0xc142c
00000000000c141c	add	x2, x20, #0x154
00000000000c1420	mov	x0, x19
00000000000c1424	mov	w1, #0x426
00000000000c1428	bl	__Z17CDXMLPutAttributeI15CDXUnsaturationEvR11XMLDataSinktRKT_
00000000000c142c	ldr	w8, [x20, #0x158]
00000000000c1430	cbz	w8, 0xc1444
00000000000c1434	add	x2, x20, #0x158
00000000000c1438	mov	x0, x19
00000000000c143c	mov	w1, #0x428
00000000000c1440	bl	__Z17CDXMLPutAttributeI17CDXReactionStereoEvR11XMLDataSinktRKT_
00000000000c1444	ldr	w8, [x20, #0x15c]
00000000000c1448	cbz	w8, 0xc145c
00000000000c144c	add	x2, x20, #0x15c
00000000000c1450	mov	x0, x19
00000000000c1454	mov	w1, #0x438
00000000000c1458	bl	__Z17CDXMLPutAttributeI14CDXTranslationEvR11XMLDataSinktRKT_
00000000000c145c	ldr	w8, [x20, #0x164]
00000000000c1460	cbz	w8, 0xc1474
00000000000c1464	add	x2, x20, #0x164
00000000000c1468	mov	x0, x19
00000000000c146c	mov	w1, #0x43f
00000000000c1470	bl	__Z17CDXMLPutAttributeI12CDXAbundanceEvR11XMLDataSinktRKT_
00000000000c1474	ldr	w8, [x20, #0x168]
00000000000c1478	cbz	w8, 0xc148c
00000000000c147c	add	x2, x20, #0x168
00000000000c1480	mov	x0, x19
00000000000c1484	mov	w1, #0x440
00000000000c1488	bl	__Z17CDXMLPutAttributeI25CDXExternalConnectionTypeEvR11XMLDataSinktRKT_
00000000000c148c	ldr	w8, [x21]
00000000000c1490	cmp	w8, #0xc
00000000000c1494	b.ne	0xc14b4
00000000000c1498	ldrsb	w8, [x20, #0x16c]
00000000000c149c	cmp	w8, #0x1
00000000000c14a0	b.lt	0xc14b4
00000000000c14a4	add	x2, x20, #0x16c
00000000000c14a8	mov	x0, x19
00000000000c14ac	mov	w1, #0x44b
00000000000c14b0	bl	__Z17CDXMLPutAttributeIaEvR11XMLDataSinktRKT_
00000000000c14b4	ldrb	w8, [x20, #0x160]
00000000000c14b8	cbz	w8, 0xc14cc
00000000000c14bc	mov	x0, x19
00000000000c14c0	mov	w1, #0x424
00000000000c14c4	mov	w2, #0x1
00000000000c14c8	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
00000000000c14cc	ldrb	w8, [x20, #0x161]
00000000000c14d0	cbz	w8, 0xc14e4
00000000000c14d4	mov	x0, x19
00000000000c14d8	mov	w1, #0x429
00000000000c14dc	mov	w2, #0x1
00000000000c14e0	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
00000000000c14e4	ldrb	w8, [x20, #0x162]
00000000000c14e8	cbz	w8, 0xc14fc
00000000000c14ec	mov	x0, x19
00000000000c14f0	mov	w1, #0x427
00000000000c14f4	mov	w2, #0x1
00000000000c14f8	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
00000000000c14fc	ldrb	w8, [x20, #0x25e]
00000000000c1500	cbz	w8, 0xc1514
00000000000c1504	mov	x0, x19
00000000000c1508	mov	w1, #0x448
00000000000c150c	mov	w2, #0x1
00000000000c1510	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
00000000000c1514	ldr	w8, [x20, #0x170]
00000000000c1518	cbz	w8, 0xc152c
00000000000c151c	add	x2, x20, #0x170
00000000000c1520	mov	x0, x19
00000000000c1524	mov	w1, #0x430
00000000000c1528	bl	__Z17CDXMLPutAttributeI15CDXAtomGeometryEvR11XMLDataSinktRKT_
00000000000c152c	ldr	w8, [x20, #0x174]
00000000000c1530	cbz	w8, 0xc1544
00000000000c1534	add	x2, x20, #0x174
00000000000c1538	mov	x0, x19
00000000000c153c	mov	w1, #0x437
00000000000c1540	bl	__Z17CDXMLPutAttributeI14CDXAtomCIPTypeEvR11XMLDataSinktRKT_
00000000000c1544	ldr	w8, [x20, #0x178]
00000000000c1548	cbz	w8, 0xc155c
00000000000c154c	add	x2, x20, #0x178
00000000000c1550	mov	x0, x19
00000000000c1554	mov	w1, #0x434
00000000000c1558	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
00000000000c155c	ldr	x2, [x20, #0x200]
00000000000c1560	cbz	x2, 0xc157c
00000000000c1564	ldp	x8, x9, [x2]
00000000000c1568	cmp	x8, x9
00000000000c156c	b.eq	0xc157c
00000000000c1570	mov	x0, x19
00000000000c1574	mov	w1, #0x431
00000000000c1578	bl	__Z17CDXMLPutAttributeINSt3__16vectorIiNS0_9allocatorIiEEEEEvR11XMLDataSinktRKT_
00000000000c157c	ldr	w8, [x20, #0x17c]
00000000000c1580	cbz	w8, 0xc1594
00000000000c1584	add	x2, x20, #0x17c
00000000000c1588	mov	x0, x19
00000000000c158c	mov	w1, #0x401
00000000000c1590	bl	__Z17CDXMLPutAttributeI15CDXLabelDisplayEvR11XMLDataSinktRKT_
00000000000c1594	ldrsb	w8, [x20, #0x19f]
00000000000c1598	tbnz	w8, #0x1f, 0xc1904
00000000000c159c	and	x8, x8, #0xff
00000000000c15a0	cbz	x8, 0xc15b4
00000000000c15a4	add	x2, x20, #0x188
00000000000c15a8	mov	x0, x19
00000000000c15ac	mov	w1, #0x433
00000000000c15b0	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
00000000000c15b4	ldrsb	w8, [x20, #0x1b7]
00000000000c15b8	tbnz	w8, #0x1f, 0xc1910
00000000000c15bc	and	x8, x8, #0xff
00000000000c15c0	cbz	x8, 0xc15d4
00000000000c15c4	add	x2, x20, #0x1a0
00000000000c15c8	mov	x0, x19
00000000000c15cc	mov	w1, #0x439
00000000000c15d0	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
00000000000c15d4	ldrsb	w8, [x20, #0x1cf]
00000000000c15d8	tbnz	w8, #0x1f, 0xc191c
00000000000c15dc	and	x8, x8, #0xff
00000000000c15e0	cbz	x8, 0xc15f4
00000000000c15e4	add	x2, x20, #0x1b8
00000000000c15e8	mov	x0, x19
00000000000c15ec	mov	w1, #0x449
00000000000c15f0	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
00000000000c15f4	ldr	x2, [x20, #0x208]
00000000000c15f8	cbz	x2, 0xc1614
00000000000c15fc	ldp	x8, x9, [x2]
00000000000c1600	cmp	x8, x9
00000000000c1604	b.eq	0xc1614
00000000000c1608	mov	x0, x19
00000000000c160c	mov	w1, #0x432
00000000000c1610	bl	__Z17CDXMLPutAttributeINSt3__16vectorIiNS0_9allocatorIiEEEEEvR11XMLDataSinktRKT_
00000000000c1614	ldr	x8, [x20, #0x228]
00000000000c1618	ldr	x9, [x20, #0x230]
00000000000c161c	cmp	x8, x9
00000000000c1620	b.eq	0xc1634
00000000000c1624	add	x2, x20, #0x228
00000000000c1628	mov	x0, x19
00000000000c162c	mov	w1, #0x44e
00000000000c1630	bl	__Z17CDXMLPutAttributeINSt3__16vectorIiNS0_9allocatorIiEEEEEvR11XMLDataSinktRKT_
00000000000c1634	ldr	x8, [x20, #0x210]
00000000000c1638	ldr	x9, [x20, #0x218]
00000000000c163c	cmp	x8, x9
00000000000c1640	b.eq	0xc1654
00000000000c1644	add	x2, x20, #0x210
00000000000c1648	mov	x0, x19
00000000000c164c	mov	w1, #0x44f
00000000000c1650	bl	__Z17CDXMLPutAttributeINSt3__16vectorIiNS0_9allocatorIiEEEEEvR11XMLDataSinktRKT_
00000000000c1654	ldr	x8, [x20, #0x240]
00000000000c1658	cbz	x8, 0xc1734
00000000000c165c	ldp	x9, x8, [x8]
00000000000c1660	cmp	x9, x8
00000000000c1664	b.eq	0xc1734
00000000000c1668	ldr	x0, [x19]
00000000000c166c	adrp	x1, 2132 ; 0x915000
00000000000c1670	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000000c1674	mov	w2, #0x1
00000000000c1678	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c167c	mov	x21, x0
00000000000c1680	mov	w0, #0x403
00000000000c1684	bl	__Z18CDXMLAttributeNamet
00000000000c1688	ldrb	w8, [x0, #0x17]
00000000000c168c	sxtb	w9, w8
00000000000c1690	ldp	x10, x11, [x0]
00000000000c1694	cmp	w9, #0x0
00000000000c1698	csel	x1, x10, x0, lt
00000000000c169c	csel	x2, x11, x8, lt
00000000000c16a0	mov	x0, x21
00000000000c16a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c16a8	adrp	x1, 2132 ; 0x915000
00000000000c16ac	add	x1, x1, #0x6c3 ; literal pool for: "=\""
00000000000c16b0	mov	w2, #0x2
00000000000c16b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c16b8	ldrb	w8, [x20, #0x250]
00000000000c16bc	cbz	w8, 0xc16d4
00000000000c16c0	ldr	x0, [x19]
00000000000c16c4	adrp	x1, 2135 ; 0x918000
00000000000c16c8	add	x1, x1, #0xeec ; literal pool for: "NOT "
00000000000c16cc	mov	w2, #0x4
00000000000c16d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c16d4	ldr	x1, [x20, #0x240]
00000000000c16d8	mov	x0, x19
00000000000c16dc	bl	__Z6XMLPutIsEvR11XMLDataSinkRKNSt3__16vectorIT_NS2_9allocatorIS4_EEEE
00000000000c16e0	ldr	x0, [x19]
00000000000c16e4	adrp	x1, 2132 ; 0x915000
; ... (truncated 152 instructions)
```

### `CDXNode::CDXNode(CDXNode const&)`

- **符号原名**：`__ZN7CDXNodeC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：238 行

```asm
00000000000be604	stp	x28, x27, [sp, #-0x60]!
00000000000be608	stp	x26, x25, [sp, #0x10]
00000000000be60c	stp	x24, x23, [sp, #0x20]
00000000000be610	stp	x22, x21, [sp, #0x30]
00000000000be614	stp	x20, x19, [sp, #0x40]
00000000000be618	stp	x29, x30, [sp, #0x50]
00000000000be61c	add	x29, sp, #0x50
00000000000be620	mov	x23, x1
00000000000be624	mov	x19, x0
00000000000be628	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000000be62c	adrp	x8, 2304 ; 0x9be000
00000000000be630	add	x8, x8, #0xb68
00000000000be634	str	x8, [x0]
00000000000be638	ldr	d0, [x23, #0x138]
00000000000be63c	str	d0, [x0, #0x138]
00000000000be640	ldr	w8, [x23, #0x140]
00000000000be644	str	w8, [x0, #0x140]
00000000000be648	ldrh	w8, [x23, #0x144]
00000000000be64c	strh	w8, [x0, #0x144]
00000000000be650	ldr	w8, [x23, #0x148]
00000000000be654	str	w8, [x0, #0x148]
00000000000be658	ldrh	w8, [x23, #0x14c]
00000000000be65c	strh	w8, [x0, #0x14c]
00000000000be660	ldrb	w8, [x23, #0x14e]
00000000000be664	strb	w8, [x0, #0x14e]
00000000000be668	ldr	q0, [x23, #0x150]
00000000000be66c	str	q0, [x0, #0x150]
00000000000be670	ldrh	w8, [x23, #0x160]
00000000000be674	strh	w8, [x0, #0x160]
00000000000be678	ldrb	w8, [x23, #0x162]
00000000000be67c	strb	w8, [x0, #0x162]
00000000000be680	add	x8, x0, #0x164
00000000000be684	add	x9, x23, #0x164
00000000000be688	ldr	d0, [x9]
00000000000be68c	str	d0, [x8]
00000000000be690	ldrb	w8, [x23, #0x16c]
00000000000be694	strb	w8, [x0, #0x16c]
00000000000be698	ldr	q0, [x23, #0x170]
00000000000be69c	str	q0, [x0, #0x170]
00000000000be6a0	ldrh	w8, [x23, #0x180]
00000000000be6a4	strh	w8, [x0, #0x180]
00000000000be6a8	add	x20, x0, #0x188
00000000000be6ac	ldrsb	w8, [x23, #0x19f]
00000000000be6b0	tbnz	w8, #0x1f, 0xbe6cc
00000000000be6b4	add	x8, x23, #0x188
00000000000be6b8	ldr	q0, [x8]
00000000000be6bc	ldr	x8, [x8, #0x10]
00000000000be6c0	str	x8, [x20, #0x10]
00000000000be6c4	str	q0, [x20]
00000000000be6c8	b	0xbe6d8
00000000000be6cc	ldp	x1, x2, [x23, #0x188]
00000000000be6d0	mov	x0, x20
00000000000be6d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000be6d8	add	x21, x19, #0x1a0
00000000000be6dc	ldrsb	w8, [x23, #0x1b7]
00000000000be6e0	tbnz	w8, #0x1f, 0xbe6fc
00000000000be6e4	add	x8, x23, #0x1a0
00000000000be6e8	ldr	q0, [x8]
00000000000be6ec	ldr	x8, [x8, #0x10]
00000000000be6f0	str	x8, [x21, #0x10]
00000000000be6f4	str	q0, [x21]
00000000000be6f8	b	0xbe708
00000000000be6fc	ldp	x1, x2, [x23, #0x1a0]
00000000000be700	mov	x0, x21
00000000000be704	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000be708	add	x22, x19, #0x1b8
00000000000be70c	ldrsb	w8, [x23, #0x1cf]
00000000000be710	tbnz	w8, #0x1f, 0xbe72c
00000000000be714	add	x8, x23, #0x1b8
00000000000be718	ldr	q0, [x8]
00000000000be71c	ldr	x8, [x8, #0x10]
00000000000be720	str	x8, [x22, #0x10]
00000000000be724	str	q0, [x22]
00000000000be728	b	0xbe738
00000000000be72c	ldp	x1, x2, [x23, #0x1b8]
00000000000be730	mov	x0, x22
00000000000be734	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000be738	movi.2d	v0, #0000000000000000
00000000000be73c	stp	q0, q0, [x19, #0x1e0]
00000000000be740	str	q0, [x19, #0x1d0]
00000000000be744	ldr	x25, [x23, #0x200]
00000000000be748	cbz	x25, 0xbe774
00000000000be74c	mov	w0, #0x18
00000000000be750	bl	0x889298 ; symbol stub for: __Znwm
00000000000be754	mov	x24, x0
00000000000be758	stp	xzr, xzr, [x0, #0x8]
00000000000be75c	str	xzr, [x0]
00000000000be760	ldp	x1, x2, [x25]
00000000000be764	sub	x8, x2, x1
00000000000be768	asr	x3, x8, #2
00000000000be76c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000be770	b	0xbe778
00000000000be774	mov	x24, #0x0
00000000000be778	str	x24, [x19, #0x200]
00000000000be77c	ldr	x25, [x23, #0x208]
00000000000be780	cbz	x25, 0xbe7ac
00000000000be784	mov	w0, #0x18
00000000000be788	bl	0x889298 ; symbol stub for: __Znwm
00000000000be78c	mov	x24, x0
00000000000be790	stp	xzr, xzr, [x0, #0x8]
00000000000be794	str	xzr, [x0]
00000000000be798	ldp	x1, x2, [x25]
00000000000be79c	sub	x8, x2, x1
00000000000be7a0	asr	x3, x8, #2
00000000000be7a4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000be7a8	b	0xbe7b0
00000000000be7ac	mov	x24, #0x0
00000000000be7b0	str	x24, [x19, #0x208]
00000000000be7b4	add	x24, x19, #0x210
00000000000be7b8	str	xzr, [x19, #0x210]
00000000000be7bc	str	xzr, [x19, #0x220]
00000000000be7c0	str	xzr, [x19, #0x218]
00000000000be7c4	ldr	x1, [x23, #0x210]
00000000000be7c8	ldr	x2, [x23, #0x218]
00000000000be7cc	sub	x8, x2, x1
00000000000be7d0	asr	x3, x8, #2
00000000000be7d4	mov	x0, x24
00000000000be7d8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000be7dc	add	x25, x19, #0x228
00000000000be7e0	str	xzr, [x19, #0x238]
00000000000be7e4	movi.2d	v0, #0000000000000000
00000000000be7e8	str	q0, [x25]
00000000000be7ec	ldr	x1, [x23, #0x228]
00000000000be7f0	ldr	x2, [x23, #0x230]
00000000000be7f4	sub	x8, x2, x1
00000000000be7f8	asr	x3, x8, #2
00000000000be7fc	mov	x0, x25
00000000000be800	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000000be804	ldr	x27, [x23, #0x240]
00000000000be808	cbz	x27, 0xbe834
00000000000be80c	mov	w0, #0x18
00000000000be810	bl	0x889298 ; symbol stub for: __Znwm
00000000000be814	mov	x26, x0
00000000000be818	stp	xzr, xzr, [x0, #0x8]
00000000000be81c	str	xzr, [x0]
00000000000be820	ldp	x1, x2, [x27]
00000000000be824	sub	x8, x2, x1
00000000000be828	asr	x3, x8, #1
00000000000be82c	bl	__ZNSt3__16vectorIsNS_9allocatorIsEEE16__init_with_sizeB8ue170006IPsS5_EEvT_T0_m
00000000000be830	b	0xbe838
00000000000be834	mov	x26, #0x0
00000000000be838	str	x26, [x19, #0x240]
00000000000be83c	ldr	x27, [x23, #0x248]
00000000000be840	cbz	x27, 0xbe878
00000000000be844	mov	w0, #0x18
00000000000be848	bl	0x889298 ; symbol stub for: __Znwm
00000000000be84c	mov	x26, x0
00000000000be850	stp	xzr, xzr, [x0, #0x8]
00000000000be854	str	xzr, [x0]
00000000000be858	ldp	x1, x2, [x27]
00000000000be85c	sub	x8, x2, x1
00000000000be860	asr	x8, x8, #3
00000000000be864	mov	x9, #-0x5555555555555556
00000000000be868	movk	x9, #0xaaab
00000000000be86c	mul	x3, x8, x9
00000000000be870	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
00000000000be874	b	0xbe87c
00000000000be878	mov	x26, #0x0
00000000000be87c	str	x26, [x19, #0x248]
00000000000be880	ldrb	w8, [x23, #0x250]
00000000000be884	strb	w8, [x19, #0x250]
00000000000be888	add	x8, x19, #0x252
00000000000be88c	add	x9, x23, #0x252
00000000000be890	ldr	w9, [x9]
00000000000be894	str	w9, [x8]
00000000000be898	ldr	w8, [x23, #0x258]
00000000000be89c	str	w8, [x19, #0x258]
00000000000be8a0	ldrh	w8, [x23, #0x25c]
00000000000be8a4	strh	w8, [x19, #0x25c]
00000000000be8a8	ldrb	w8, [x23, #0x25e]
00000000000be8ac	strb	w8, [x19, #0x25e]
00000000000be8b0	add	x8, x19, #0x25f
00000000000be8b4	add	x9, x23, #0x25f
00000000000be8b8	ldrh	w9, [x9]
00000000000be8bc	strh	w9, [x8]
00000000000be8c0	ldr	w8, [x23, #0x264]
00000000000be8c4	str	w8, [x19, #0x264]
00000000000be8c8	mov	x0, x19
00000000000be8cc	ldp	x29, x30, [sp, #0x50]
00000000000be8d0	ldp	x20, x19, [sp, #0x40]
00000000000be8d4	ldp	x22, x21, [sp, #0x30]
00000000000be8d8	ldp	x24, x23, [sp, #0x20]
00000000000be8dc	ldp	x26, x25, [sp, #0x10]
00000000000be8e0	ldp	x28, x27, [sp], #0x60
00000000000be8e4	ret
00000000000be8e8	mov	x23, x0
00000000000be8ec	b	0xbe98c
00000000000be8f0	mov	x23, x0
00000000000be8f4	b	0xbe99c
00000000000be8f8	mov	x23, x0
00000000000be8fc	b	0xbe9ac
00000000000be900	b	0xbe904
00000000000be904	mov	x23, x0
00000000000be908	mov	x0, x26
00000000000be90c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000be910	b	0xbe930
00000000000be914	b	0xbe918
00000000000be918	mov	x23, x0
00000000000be91c	mov	x0, x24
00000000000be920	b	0xbe94c
00000000000be924	mov	x23, x0
00000000000be928	b	0xbe940
00000000000be92c	mov	x23, x0
00000000000be930	ldr	x0, [x25]
00000000000be934	cbz	x0, 0xbe940
00000000000be938	str	x0, [x19, #0x230]
00000000000be93c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000be940	ldr	x0, [x24]
00000000000be944	cbz	x0, 0xbe958
00000000000be948	str	x0, [x19, #0x218]
00000000000be94c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000be950	b	0xbe958
00000000000be954	mov	x23, x0
00000000000be958	add	x24, x19, #0x1d0
00000000000be95c	ldr	x0, [x19, #0x1e8]
00000000000be960	cbz	x0, 0xbe96c
00000000000be964	str	x0, [x19, #0x1f0]
00000000000be968	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000be96c	ldr	x0, [x24]
00000000000be970	cbz	x0, 0xbe97c
00000000000be974	str	x0, [x19, #0x1d8]
00000000000be978	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000be97c	ldrsb	w8, [x19, #0x1cf]
00000000000be980	tbz	w8, #0x1f, 0xbe98c
00000000000be984	ldr	x0, [x22]
00000000000be988	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000be98c	ldrsb	w8, [x19, #0x1b7]
00000000000be990	tbz	w8, #0x1f, 0xbe99c
00000000000be994	ldr	x0, [x21]
00000000000be998	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000be99c	ldrsb	w8, [x19, #0x19f]
00000000000be9a0	tbz	w8, #0x1f, 0xbe9ac
00000000000be9a4	ldr	x0, [x20]
00000000000be9a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000be9ac	mov	x0, x19
00000000000be9b0	bl	__ZN16CDXGraphicObjectD2Ev
00000000000be9b4	mov	x0, x23
00000000000be9b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXNode::GetAttachmentNodeForBond(int) const`

- **符号原名**：`__ZNK7CDXNode24GetAttachmentNodeForBondEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000000c292c	sub	sp, sp, #0x40
00000000000c2930	stp	x20, x19, [sp, #0x20]
00000000000c2934	stp	x29, x30, [sp, #0x30]
00000000000c2938	add	x29, sp, #0x30
00000000000c293c	mov	x20, x1
00000000000c2940	mov	x19, x0
00000000000c2944	mov	w1, #0x8003
00000000000c2948	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000000c294c	stp	x0, x1, [sp, #0x10]
00000000000c2950	mov	x0, x19
00000000000c2954	mov	w1, #0x8002
00000000000c2958	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000000c295c	stp	x0, x1, [sp]
00000000000c2960	add	x0, sp, #0x10
00000000000c2964	bl	__ZNK15CDXObjectsRange4sizeEv
00000000000c2968	cbnz	w0, 0xc2978
00000000000c296c	mov	x0, sp
00000000000c2970	bl	__ZNK15CDXObjectsRange4sizeEv
00000000000c2974	cbz	w0, 0xc2a2c
00000000000c2978	ldp	x9, x8, [x19, #0x1d0]
00000000000c297c	subs	x8, x8, x9
00000000000c2980	b.eq	0xc29d4
00000000000c2984	cmp	x8, #0x9
00000000000c2988	b.lo	0xc29dc
00000000000c298c	ldr	x9, [x19, #0x200]
00000000000c2990	cbz	x9, 0xc29d4
00000000000c2994	ldp	x8, x9, [x9]
00000000000c2998	mov	x10, x8
00000000000c299c	cmp	x8, x9
00000000000c29a0	b.eq	0xc29c0
00000000000c29a4	ldr	w11, [x10]
00000000000c29a8	cmp	w11, w20
00000000000c29ac	b.eq	0xc29c0
00000000000c29b0	add	x10, x10, #0x4
00000000000c29b4	cmp	x10, x9
00000000000c29b8	b.ne	0xc29a4
00000000000c29bc	mov	x10, x9
00000000000c29c0	cmp	x10, x9
00000000000c29c4	b.eq	0xc29d4
00000000000c29c8	sub	x8, x10, x8
00000000000c29cc	asr	x20, x8, #2
00000000000c29d0	b	0xc29e0
00000000000c29d4	mov	x19, #0x0
00000000000c29d8	b	0xc2a2c
00000000000c29dc	mov	x20, #0x0
00000000000c29e0	mov	x0, sp
00000000000c29e4	bl	__ZNK15CDXObjectsRange4sizeEv
00000000000c29e8	cmp	w0, #0x1
00000000000c29ec	b.lt	0xc2a04
00000000000c29f0	ldp	x0, x1, [sp]
00000000000c29f4	mov	x2, x20
00000000000c29f8	bl	__ZN12_GLOBAL__N_137FindAttachmentNodeInGroupsOrFragmentsE15CDXObjectsRangem
00000000000c29fc	mov	x19, x0
00000000000c2a00	b	0xc2a08
00000000000c2a04	mov	x19, #0x0
00000000000c2a08	add	x0, sp, #0x10
00000000000c2a0c	bl	__ZNK15CDXObjectsRange4sizeEv
00000000000c2a10	cmp	w0, #0x1
00000000000c2a14	b.lt	0xc2a2c
00000000000c2a18	cbnz	x19, 0xc2a2c
00000000000c2a1c	ldp	x0, x1, [sp, #0x10]
00000000000c2a20	mov	x2, x20
00000000000c2a24	bl	__ZN12_GLOBAL__N_137FindAttachmentNodeInGroupsOrFragmentsE15CDXObjectsRangem
00000000000c2a28	mov	x19, x0
00000000000c2a2c	mov	x0, x19
00000000000c2a30	ldp	x29, x30, [sp, #0x30]
00000000000c2a34	ldp	x20, x19, [sp, #0x20]
00000000000c2a38	add	sp, sp, #0x40
00000000000c2a3c	ret
```

### `CDXNode::~CDXNode()`

- **符号原名**：`__ZN7CDXNodeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
00000000000be9c0	stp	x20, x19, [sp, #-0x20]!
00000000000be9c4	stp	x29, x30, [sp, #0x10]
00000000000be9c8	add	x29, sp, #0x10
00000000000be9cc	mov	x19, x0
00000000000be9d0	adrp	x8, 2304 ; 0x9be000
00000000000be9d4	add	x8, x8, #0xb68
00000000000be9d8	str	x8, [x0]
00000000000be9dc	add	x0, x0, #0x200
00000000000be9e0	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
00000000000be9e4	add	x0, x19, #0x208
00000000000be9e8	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
00000000000be9ec	add	x0, x19, #0x240
00000000000be9f0	bl	__Z13DeleteAndNullINSt3__16vectorIsNS0_9allocatorIsEEEEEvRPT_
00000000000be9f4	add	x0, x19, #0x248
00000000000be9f8	bl	__Z13DeleteAndNullINSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEEEvRPT_
00000000000be9fc	ldr	x0, [x19, #0x228]
00000000000bea00	cbz	x0, 0xbea0c
00000000000bea04	str	x0, [x19, #0x230]
00000000000bea08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bea0c	ldr	x0, [x19, #0x210]
00000000000bea10	cbz	x0, 0xbea1c
00000000000bea14	str	x0, [x19, #0x218]
00000000000bea18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bea1c	ldr	x0, [x19, #0x1e8]
00000000000bea20	cbz	x0, 0xbea2c
00000000000bea24	str	x0, [x19, #0x1f0]
00000000000bea28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bea2c	ldr	x0, [x19, #0x1d0]
00000000000bea30	cbz	x0, 0xbea3c
00000000000bea34	str	x0, [x19, #0x1d8]
00000000000bea38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bea3c	ldrsb	w8, [x19, #0x1cf]
00000000000bea40	tbz	w8, #0x1f, 0xbea4c
00000000000bea44	ldr	x0, [x19, #0x1b8]
00000000000bea48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bea4c	ldrsb	w8, [x19, #0x1b7]
00000000000bea50	tbz	w8, #0x1f, 0xbea5c
00000000000bea54	ldr	x0, [x19, #0x1a0]
00000000000bea58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bea5c	ldrsb	w8, [x19, #0x19f]
00000000000bea60	tbz	w8, #0x1f, 0xbea6c
00000000000bea64	ldr	x0, [x19, #0x188]
00000000000bea68	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000bea6c	mov	x0, x19
00000000000bea70	ldp	x29, x30, [sp, #0x10]
00000000000bea74	ldp	x20, x19, [sp], #0x20
00000000000bea78	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXNode::CDXNode(int)`

- **符号原名**：`__ZN7CDXNodeC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000000be550	stp	x29, x30, [sp, #-0x10]!
00000000000be554	mov	x29, sp
00000000000be558	mov	x2, x1
00000000000be55c	mov	w1, #0x8004
00000000000be560	bl	__ZN16CDXGraphicObjectC2Eti
00000000000be564	adrp	x8, 2304 ; 0x9be000
00000000000be568	add	x8, x8, #0xb68
00000000000be56c	str	x8, [x0]
00000000000be570	adrp	x8, 2202 ; 0x958000
00000000000be574	ldr	d0, [x8, #0xa48]
00000000000be578	str	d0, [x0, #0x138]
00000000000be57c	mov	w8, #-0xfffa
00000000000be580	str	w8, [x0, #0x140]
00000000000be584	strh	wzr, [x0, #0x144]
00000000000be588	str	wzr, [x0, #0x148]
00000000000be58c	strh	wzr, [x0, #0x14c]
00000000000be590	strb	wzr, [x0, #0x14e]
00000000000be594	mov	w8, #-0x1
00000000000be598	str	w8, [x0, #0x150]
00000000000be59c	add	x8, x0, #0x154
00000000000be5a0	add	x9, x0, #0x164
00000000000be5a4	add	x10, x0, #0x188
00000000000be5a8	add	x11, x0, #0x252
00000000000be5ac	str	xzr, [x8]
00000000000be5b0	stur	xzr, [x8, #0x7]
00000000000be5b4	str	xzr, [x9]
00000000000be5b8	strb	wzr, [x0, #0x16c]
00000000000be5bc	stp	xzr, xzr, [x0, #0x170]
00000000000be5c0	strh	wzr, [x0, #0x180]
00000000000be5c4	movi.2d	v0, #0000000000000000
00000000000be5c8	stp	q0, q0, [x10]
00000000000be5cc	stp	q0, q0, [x10, #0x20]
00000000000be5d0	stp	q0, q0, [x10, #0x40]
00000000000be5d4	stp	q0, q0, [x10, #0x60]
00000000000be5d8	stp	q0, q0, [x10, #0x80]
00000000000be5dc	stp	q0, q0, [x10, #0xa0]
00000000000be5e0	stur	q0, [x10, #0xb9]
00000000000be5e4	mov	w8, #0x10001
00000000000be5e8	str	w8, [x11]
00000000000be5ec	str	wzr, [x0, #0x264]
00000000000be5f0	str	xzr, [x0, #0x258]
00000000000be5f4	strb	wzr, [x0, #0x260]
00000000000be5f8	ldp	x29, x30, [sp], #0x10
00000000000be5fc	ret
```

### `CDXNode::Clone() const`

- **符号原名**：`__ZNK7CDXNode5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000beb18	stp	x20, x19, [sp, #-0x20]!
00000000000beb1c	stp	x29, x30, [sp, #0x10]
00000000000beb20	add	x29, sp, #0x10
00000000000beb24	mov	x20, x0
00000000000beb28	mov	w0, #0x268
00000000000beb2c	bl	0x889298 ; symbol stub for: __Znwm
00000000000beb30	mov	x19, x0
00000000000beb34	mov	x1, x20
00000000000beb38	bl	__ZN7CDXNodeC2ERKS_
00000000000beb3c	mov	x0, x19
00000000000beb40	ldp	x29, x30, [sp, #0x10]
00000000000beb44	ldp	x20, x19, [sp], #0x20
00000000000beb48	ret
00000000000beb4c	mov	x20, x0
00000000000beb50	mov	x0, x19
00000000000beb54	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000beb58	mov	x0, x20
00000000000beb5c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXNode::~CDXNode()`

- **符号原名**：`__ZN7CDXNodeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000beb04	stp	x29, x30, [sp, #-0x10]!
00000000000beb08	mov	x29, sp
00000000000beb0c	bl	__ZN7CDXNodeD2Ev
00000000000beb10	ldp	x29, x30, [sp], #0x10
00000000000beb14	b	0x889280 ; symbol stub for: __ZdlPv
```

