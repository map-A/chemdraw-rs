# 类反汇编规范：`CDXGeometry`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXGeometry::CDXGeometry(int)` | 15 | Medium |
| `CDXGeometry::CDXGeometry(int)` | 15 | Medium |
| `CDXGeometry::CDXGeometry(CDXGeometry const&)` | 31 | Medium |
| `CDXGeometry::CDXGeometry(CDXGeometry const&)` | 1 | Trivial/Inline |
| `CDXGeometry::Clone() const` | 18 | Medium |
| `CDXGeometry::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXGeometry::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 62 | Complex |
| `CDXGeometry::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 141 | Complex |
| `CDXGeometry::WriteAttributesTo(CDXDataSink&) const` | 32 | Medium |
| `CDXGeometry::XMLWriteAttributes(XMLDataSink&) const` | 31 | Medium |
| `CDXGeometry::~CDXGeometry()` | 1 | Trivial/Inline |
| `CDXGeometry::~CDXGeometry()` | 5 | Medium |
| `CDXGeometry::GetTag() const` | 2 | Trivial/Inline |
| `CDXGeometry::~CDXGeometry()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXGeometry::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXGeometry17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：141 行

```asm
00000000006f7580	sub	sp, sp, #0x170
00000000006f7584	stp	x22, x21, [sp, #0x140]
00000000006f7588	stp	x20, x19, [sp, #0x150]
00000000006f758c	stp	x29, x30, [sp, #0x160]
00000000006f7590	add	x29, sp, #0x160
00000000006f7594	mov	x19, x0
00000000006f7598	sub	w8, w1, #0xb80
00000000006f759c	cmp	w8, #0x8
00000000006f75a0	b.hi	0x6f764c
00000000006f75a4	adrp	x9, 627 ; 0x96a000
00000000006f75a8	add	x9, x9, #0x65e
00000000006f75ac	adr	x10, #16
00000000006f75b0	ldrb	w11, [x9, x8]
00000000006f75b4	add	x10, x10, x11, lsl #2
00000000006f75b8	br	x10
00000000006f75bc	adrp	x0, 753 ; 0x9e8000
00000000006f75c0	add	x0, x0, #0xd00
00000000006f75c4	mov	x1, x2
00000000006f75c8	bl	__ZN10XMLPutEnumI19CDXGeometricFeatureE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000006f75cc	str	w0, [x19, #0x138]
00000000006f75d0	b	0x6f7784
00000000006f75d4	add	x20, sp, #0x10
00000000006f75d8	add	x0, sp, #0x10
00000000006f75dc	mov	x1, x2
00000000006f75e0	mov	w2, #0x8
00000000006f75e4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006f75e8	ldr	x8, [x19, #0x150]
00000000006f75ec	str	x8, [x19, #0x158]
00000000006f75f0	str	x20, [sp]
00000000006f75f4	mov	x8, sp
00000000006f75f8	add	x1, x8, #0x8
00000000006f75fc	add	x0, sp, #0x10
00000000006f7600	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006f7604	add	x5, x19, #0x150
00000000006f7608	ldr	x8, [x0]
00000000006f760c	ldur	x8, [x8, #-0x18]
00000000006f7610	add	x8, x0, x8
00000000006f7614	ldrb	w8, [x8, #0x20]
00000000006f7618	mov	w9, #0x5
00000000006f761c	tst	w8, w9
00000000006f7620	b.eq	0x6f76d4
00000000006f7624	mov	x1, #0x0
00000000006f7628	str	xzr, [sp]
00000000006f762c	b	0x6f76d8
00000000006f7630	ldrsb	w8, [x2, #0x17]
00000000006f7634	ldr	x9, [x2]
00000000006f7638	cmp	w8, #0x0
00000000006f763c	csel	x0, x9, x2, lt
00000000006f7640	bl	0x889430 ; symbol stub for: _atof
00000000006f7644	str	d0, [x19, #0x140]
00000000006f7648	b	0x6f7784
00000000006f764c	mov	x0, x19
00000000006f7650	ldp	x29, x30, [sp, #0x160]
00000000006f7654	ldp	x20, x19, [sp, #0x150]
00000000006f7658	ldp	x22, x21, [sp, #0x140]
00000000006f765c	add	sp, sp, #0x170
00000000006f7660	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006f7664	ldrsb	w8, [x2, #0x17]
00000000006f7668	tbnz	w8, #0x1f, 0x6f7684
00000000006f766c	and	w8, w8, #0xff
00000000006f7670	cmp	w8, #0x3
00000000006f7674	b.eq	0x6f775c
00000000006f7678	cmp	w8, #0x4
00000000006f767c	b.eq	0x6f76c0
00000000006f7680	b	0x6f7754
00000000006f7684	ldr	x8, [x2, #0x8]
00000000006f7688	cmp	x8, #0x3
00000000006f768c	b.ne	0x6f76b4
00000000006f7690	ldr	x9, [x2]
00000000006f7694	ldrh	w10, [x9]
00000000006f7698	mov	w11, #0x6579
00000000006f769c	eor	w10, w10, w11
00000000006f76a0	ldrb	w9, [x9, #0x2]
00000000006f76a4	mov	w11, #0x73
00000000006f76a8	eor	w9, w9, w11
00000000006f76ac	orr	w9, w10, w9
00000000006f76b0	cbz	w9, 0x6f7798
00000000006f76b4	cmp	x8, #0x4
00000000006f76b8	b.ne	0x6f7754
00000000006f76bc	ldr	x2, [x2]
00000000006f76c0	ldr	w8, [x2]
00000000006f76c4	mov	w9, #0x7274
00000000006f76c8	movk	w9, #0x6575, lsl #16
00000000006f76cc	cmp	w8, w9
00000000006f76d0	b	0x6f777c
00000000006f76d4	ldr	x1, [sp]
00000000006f76d8	ldr	x2, [sp, #0x8]
00000000006f76dc	sub	x8, x29, #0x38
00000000006f76e0	sub	x0, x29, #0x40
00000000006f76e4	mov	x3, #0x0
00000000006f76e8	mov	x4, #0x0
00000000006f76ec	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_16istream_iteratorIicNS_11char_traitsIcEElEES7_NS_20back_insert_iteratorINS_6vectorIiNS_9allocatorIiEEEEEEEENS_4pairIT_T1_EESF_T0_SG_
00000000006f76f0	adrp	x20, 685 ; 0x9a4000
00000000006f76f4	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000006f76f8	ldr	x8, [x20]
00000000006f76fc	str	x8, [sp, #0x10]
00000000006f7700	ldr	x9, [x20, #0x18]
00000000006f7704	ldur	x8, [x8, #-0x18]
00000000006f7708	add	x21, sp, #0x10
00000000006f770c	str	x9, [x21, x8]
00000000006f7710	add	x19, x21, #0x10
00000000006f7714	adrp	x8, 737 ; 0x9d8000
00000000006f7718	add	x8, x8, #0x750
00000000006f771c	add	x8, x8, #0x10
00000000006f7720	str	x8, [sp, #0x20]
00000000006f7724	ldrsb	w8, [sp, #0x77]
00000000006f7728	tbz	w8, #0x1f, 0x6f7734
00000000006f772c	ldr	x0, [sp, #0x60]
00000000006f7730	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7734	mov	x0, x19
00000000006f7738	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006f773c	add	x1, x20, #0x8
00000000006f7740	add	x0, sp, #0x10
00000000006f7744	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000006f7748	add	x0, x21, #0x78
00000000006f774c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006f7750	b	0x6f7784
00000000006f7754	mov	w8, #0x0
00000000006f7758	b	0x6f7780
00000000006f775c	ldrh	w8, [x2]
00000000006f7760	mov	w9, #0x6579
00000000006f7764	eor	w8, w8, w9
00000000006f7768	ldrb	w9, [x2, #0x2]
00000000006f776c	mov	w10, #0x73
00000000006f7770	eor	w9, w9, w10
00000000006f7774	orr	w8, w8, w9
00000000006f7778	cmp	w8, #0x0
00000000006f777c	cset	w8, eq
00000000006f7780	strb	w8, [x19, #0x148]
00000000006f7784	ldp	x29, x30, [sp, #0x160]
00000000006f7788	ldp	x20, x19, [sp, #0x150]
00000000006f778c	ldp	x22, x21, [sp, #0x140]
00000000006f7790	add	sp, sp, #0x170
00000000006f7794	ret
00000000006f7798	mov	w8, #0x1
00000000006f779c	b	0x6f7780
00000000006f77a0	mov	x19, x0
00000000006f77a4	add	x0, sp, #0x10
00000000006f77a8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006f77ac	mov	x0, x19
00000000006f77b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGeometry::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN11CDXGeometry14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000006f7488	sub	sp, sp, #0x40
00000000006f748c	stp	x20, x19, [sp, #0x20]
00000000006f7490	stp	x29, x30, [sp, #0x30]
00000000006f7494	add	x29, sp, #0x30
00000000006f7498	mov	x9, x1
00000000006f749c	mov	x19, x0
00000000006f74a0	sub	w8, w2, #0xb80
00000000006f74a4	cmp	w8, #0x8
00000000006f74a8	b.hi	0x6f7534
00000000006f74ac	adrp	x10, 627 ; 0x96a000
00000000006f74b0	add	x10, x10, #0x655
00000000006f74b4	adr	x11, #16
00000000006f74b8	ldrb	w12, [x10, x8]
00000000006f74bc	add	x11, x11, x12, lsl #2
00000000006f74c0	br	x11
00000000006f74c4	mov	x0, x9
00000000006f74c8	mov	x1, x3
00000000006f74cc	bl	__ZN13CDXDataSource7GetUINTEm
00000000006f74d0	str	w0, [x19, #0x138]
00000000006f74d4	b	0x6f7570
00000000006f74d8	ldr	x8, [x9]
00000000006f74dc	ldr	x8, [x8, #0x10]
00000000006f74e0	add	x1, sp, #0x8
00000000006f74e4	mov	x0, x9
00000000006f74e8	mov	w2, #0x8
00000000006f74ec	blr	x8
00000000006f74f0	ldr	d0, [sp, #0x8]
00000000006f74f4	str	d0, [x19, #0x140]
00000000006f74f8	b	0x6f7570
00000000006f74fc	add	x8, sp, #0x8
00000000006f7500	mov	x0, x19
00000000006f7504	mov	x1, x9
00000000006f7508	mov	x2, x3
00000000006f750c	bl	__ZN9CDXObject16ReadObjectIDListER13CDXDataSourcem
00000000006f7510	ldr	x0, [x19, #0x150]
00000000006f7514	cbz	x0, 0x6f7520
00000000006f7518	str	x0, [x19, #0x158]
00000000006f751c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7520	ldur	q0, [sp, #0x8]
00000000006f7524	str	q0, [x19, #0x150]
00000000006f7528	ldr	x8, [sp, #0x18]
00000000006f752c	str	x8, [x19, #0x160]
00000000006f7530	b	0x6f7570
00000000006f7534	mov	x0, x19
00000000006f7538	mov	x1, x9
00000000006f753c	ldp	x29, x30, [sp, #0x30]
00000000006f7540	ldp	x20, x19, [sp, #0x20]
00000000006f7544	add	sp, sp, #0x40
00000000006f7548	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
00000000006f754c	cbz	x3, 0x6f7568
00000000006f7550	mov	x0, x9
00000000006f7554	mov	x1, x3
00000000006f7558	bl	__ZN13CDXDataSource7GetUINTEm
00000000006f755c	cmp	w0, #0x0
00000000006f7560	cset	w8, ne
00000000006f7564	b	0x6f756c
00000000006f7568	mov	w8, #0x1
00000000006f756c	strb	w8, [x19, #0x148]
00000000006f7570	ldp	x29, x30, [sp, #0x30]
00000000006f7574	ldp	x20, x19, [sp, #0x20]
00000000006f7578	add	sp, sp, #0x40
00000000006f757c	ret
```

### `CDXGeometry::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK11CDXGeometry17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000006f7870	stp	x20, x19, [sp, #-0x20]!
00000000006f7874	stp	x29, x30, [sp, #0x10]
00000000006f7878	add	x29, sp, #0x10
00000000006f787c	mov	x19, x1
00000000006f7880	mov	x20, x0
00000000006f7884	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
00000000006f7888	ldr	w8, [x20, #0x138]
00000000006f788c	cbz	w8, 0x6f78a0
00000000006f7890	sxtb	w2, w8
00000000006f7894	mov	x0, x19
00000000006f7898	mov	w1, #0xb80
00000000006f789c	bl	__ZN11CDXDataSink12PutAttributeEta
00000000006f78a0	ldr	d0, [x20, #0x140]
00000000006f78a4	fcmp	d0, #0.0
00000000006f78a8	b.eq	0x6f78b8
00000000006f78ac	mov	x0, x19
00000000006f78b0	mov	w1, #0xb81
00000000006f78b4	bl	__ZN11CDXDataSink12PutAttributeEtd
00000000006f78b8	ldrb	w8, [x20, #0x148]
00000000006f78bc	cbz	w8, 0x6f78d8
00000000006f78c0	mov	x0, x19
00000000006f78c4	mov	w1, #0xb88
00000000006f78c8	bl	__ZN11CDXDataSink3PutEt
00000000006f78cc	mov	x0, x19
00000000006f78d0	mov	w1, #0x0
00000000006f78d4	bl	__ZN11CDXDataSink3PutEt
00000000006f78d8	add	x2, x20, #0x150
00000000006f78dc	mov	x0, x19
00000000006f78e0	mov	w1, #0xb82
00000000006f78e4	ldp	x29, x30, [sp, #0x10]
00000000006f78e8	ldp	x20, x19, [sp], #0x20
00000000006f78ec	b	__ZN11CDXDataSink27PutAttributeForObjectIDListEtRKNSt3__16vectorIiNS0_9allocatorIiEEEE
```

### `CDXGeometry::CDXGeometry(CDXGeometry const&)`

- **符号原名**：`__ZN11CDXGeometryC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000006f73b0	stp	x20, x19, [sp, #-0x20]!
00000000006f73b4	stp	x29, x30, [sp, #0x10]
00000000006f73b8	add	x29, sp, #0x10
00000000006f73bc	mov	x20, x1
00000000006f73c0	mov	x19, x0
00000000006f73c4	bl	__ZN16CDXGraphicObjectC2ERKS_
00000000006f73c8	adrp	x8, 735 ; 0x9d6000
00000000006f73cc	add	x8, x8, #0xa60
00000000006f73d0	str	x8, [x0]
00000000006f73d4	ldr	w8, [x20, #0x138]
00000000006f73d8	str	w8, [x0, #0x138]
00000000006f73dc	ldr	d0, [x20, #0x140]
00000000006f73e0	str	d0, [x0, #0x140]
00000000006f73e4	ldrb	w8, [x20, #0x148]
00000000006f73e8	strb	w8, [x0, #0x148]
00000000006f73ec	add	x0, x0, #0x150
00000000006f73f0	stp	xzr, xzr, [x19, #0x158]
00000000006f73f4	str	xzr, [x19, #0x150]
00000000006f73f8	ldp	x1, x2, [x20, #0x150]
00000000006f73fc	sub	x8, x2, x1
00000000006f7400	asr	x3, x8, #2
00000000006f7404	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006f7408	mov	x0, x19
00000000006f740c	ldp	x29, x30, [sp, #0x10]
00000000006f7410	ldp	x20, x19, [sp], #0x20
00000000006f7414	ret
00000000006f7418	mov	x20, x0
00000000006f741c	mov	x0, x19
00000000006f7420	bl	__ZN16CDXGraphicObjectD2Ev
00000000006f7424	mov	x0, x20
00000000006f7428	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGeometry::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK11CDXGeometry18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000006f78f0	stp	x20, x19, [sp, #-0x20]!
00000000006f78f4	stp	x29, x30, [sp, #0x10]
00000000006f78f8	add	x29, sp, #0x10
00000000006f78fc	mov	x19, x1
00000000006f7900	mov	x20, x0
00000000006f7904	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
00000000006f7908	ldr	w8, [x20, #0x138]
00000000006f790c	cbz	w8, 0x6f7920
00000000006f7910	add	x2, x20, #0x138
00000000006f7914	mov	x0, x19
00000000006f7918	mov	w1, #0xb80
00000000006f791c	bl	__Z17CDXMLPutAttributeI19CDXGeometricFeatureEvR11XMLDataSinktRKT_
00000000006f7920	ldr	d0, [x20, #0x140]
00000000006f7924	fcmp	d0, #0.0
00000000006f7928	b.eq	0x6f793c
00000000006f792c	add	x2, x20, #0x140
00000000006f7930	mov	x0, x19
00000000006f7934	mov	w1, #0xb81
00000000006f7938	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
00000000006f793c	ldrb	w8, [x20, #0x148]
00000000006f7940	cbz	w8, 0x6f7954
00000000006f7944	mov	x0, x19
00000000006f7948	mov	w1, #0xb88
00000000006f794c	mov	w2, #0x1
00000000006f7950	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
00000000006f7954	add	x2, x20, #0x150
00000000006f7958	mov	x0, x19
00000000006f795c	mov	w1, #0xb82
00000000006f7960	ldp	x29, x30, [sp, #0x10]
00000000006f7964	ldp	x20, x19, [sp], #0x20
00000000006f7968	b	__Z32CDXMLPutAttributeForObjectIDListR11XMLDataSinktRKNSt3__16vectorIiNS1_9allocatorIiEEEE
```

### `CDXGeometry::Clone() const`

- **符号原名**：`__ZNK11CDXGeometry5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006f7430	stp	x20, x19, [sp, #-0x20]!
00000000006f7434	stp	x29, x30, [sp, #0x10]
00000000006f7438	add	x29, sp, #0x10
00000000006f743c	mov	x20, x0
00000000006f7440	mov	w0, #0x168
00000000006f7444	bl	0x889298 ; symbol stub for: __Znwm
00000000006f7448	mov	x19, x0
00000000006f744c	mov	x1, x20
00000000006f7450	bl	__ZN11CDXGeometryC2ERKS_
00000000006f7454	mov	x0, x19
00000000006f7458	ldp	x29, x30, [sp, #0x10]
00000000006f745c	ldp	x20, x19, [sp], #0x20
00000000006f7460	ret
00000000006f7464	mov	x20, x0
00000000006f7468	mov	x0, x19
00000000006f746c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7470	mov	x0, x20
00000000006f7474	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXGeometry::CDXGeometry(int)`

- **符号原名**：`__ZN11CDXGeometryC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006f7338	stp	x29, x30, [sp, #-0x10]!
00000000006f733c	mov	x29, sp
00000000006f7340	mov	x2, x1
00000000006f7344	mov	w1, #0x801b
00000000006f7348	bl	__ZN16CDXGraphicObjectC2Eti
00000000006f734c	adrp	x8, 735 ; 0x9d6000
00000000006f7350	add	x8, x8, #0xa60
00000000006f7354	str	x8, [x0]
00000000006f7358	str	wzr, [x0, #0x138]
00000000006f735c	str	xzr, [x0, #0x140]
00000000006f7360	strb	wzr, [x0, #0x148]
00000000006f7364	stp	xzr, xzr, [x0, #0x158]
00000000006f7368	str	xzr, [x0, #0x150]
00000000006f736c	ldp	x29, x30, [sp], #0x10
00000000006f7370	ret
```

### `CDXGeometry::CDXGeometry(int)`

- **符号原名**：`__ZN11CDXGeometryC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006f7374	stp	x29, x30, [sp, #-0x10]!
00000000006f7378	mov	x29, sp
00000000006f737c	mov	x2, x1
00000000006f7380	mov	w1, #0x801b
00000000006f7384	bl	__ZN16CDXGraphicObjectC2Eti
00000000006f7388	adrp	x8, 735 ; 0x9d6000
00000000006f738c	add	x8, x8, #0xa60
00000000006f7390	str	x8, [x0]
00000000006f7394	str	wzr, [x0, #0x138]
00000000006f7398	str	xzr, [x0, #0x140]
00000000006f739c	strb	wzr, [x0, #0x148]
00000000006f73a0	stp	xzr, xzr, [x0, #0x158]
00000000006f73a4	str	xzr, [x0, #0x150]
00000000006f73a8	ldp	x29, x30, [sp], #0x10
00000000006f73ac	ret
```

### `CDXGeometry::~CDXGeometry()`

- **符号原名**：`__ZN11CDXGeometryD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006f7a8c	stp	x20, x19, [sp, #-0x20]!
00000000006f7a90	stp	x29, x30, [sp, #0x10]
00000000006f7a94	add	x29, sp, #0x10
00000000006f7a98	mov	x19, x0
00000000006f7a9c	adrp	x8, 735 ; 0x9d6000
00000000006f7aa0	add	x8, x8, #0xa60
00000000006f7aa4	str	x8, [x0]
00000000006f7aa8	ldr	x0, [x0, #0x150]
00000000006f7aac	cbz	x0, 0x6f7ab8
00000000006f7ab0	str	x0, [x19, #0x158]
00000000006f7ab4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f7ab8	mov	x0, x19
00000000006f7abc	ldp	x29, x30, [sp, #0x10]
00000000006f7ac0	ldp	x20, x19, [sp], #0x20
00000000006f7ac4	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXGeometry::~CDXGeometry()`

- **符号原名**：`__ZN11CDXGeometryD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000006f7a70	stp	x29, x30, [sp, #-0x10]!
00000000006f7a74	mov	x29, sp
00000000006f7a78	bl	__ZN11CDXGeometryD2Ev
00000000006f7a7c	ldp	x29, x30, [sp], #0x10
00000000006f7a80	b	0x889280 ; symbol stub for: __ZdlPv
```

