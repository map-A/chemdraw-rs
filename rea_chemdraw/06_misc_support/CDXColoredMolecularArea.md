# 类反汇编规范：`CDXColoredMolecularArea`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXColoredMolecularArea::CDXColoredMolecularArea(int)` | 13 | Medium |
| `CDXColoredMolecularArea::CDXColoredMolecularArea(int)` | 13 | Medium |
| `CDXColoredMolecularArea::GetTag() const` | 2 | Trivial/Inline |
| `CDXColoredMolecularArea::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXColoredMolecularArea::Clone() const` | 34 | Complex |
| `CDXColoredMolecularArea::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 35 | Complex |
| `CDXColoredMolecularArea::WriteAttributesTo(CDXDataSink&) const` | 16 | Medium |
| `CDXColoredMolecularArea::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 87 | Complex |
| `CDXColoredMolecularArea::XMLWriteAttributes(XMLDataSink&) const` | 16 | Medium |
| `CDXColoredMolecularArea::~CDXColoredMolecularArea()` | 15 | Medium |
| `CDXColoredMolecularArea::~CDXColoredMolecularArea()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXColoredMolecularArea::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN23CDXColoredMolecularArea17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
00000000006ca3ec	sub	sp, sp, #0x170
00000000006ca3f0	stp	x22, x21, [sp, #0x140]
00000000006ca3f4	stp	x20, x19, [sp, #0x150]
00000000006ca3f8	stp	x29, x30, [sp, #0x160]
00000000006ca3fc	add	x29, sp, #0x160
00000000006ca400	mov	x19, x0
00000000006ca404	cmp	w1, #0xb82
00000000006ca408	b.eq	0x6ca430
00000000006ca40c	cmp	w1, #0x302
00000000006ca410	b.ne	0x6ca488
00000000006ca414	ldrsb	w8, [x2, #0x17]
00000000006ca418	ldr	x9, [x2]
00000000006ca41c	cmp	w8, #0x0
00000000006ca420	csel	x0, x9, x2, lt
00000000006ca424	bl	0x88943c ; symbol stub for: _atoi
00000000006ca428	strh	w0, [x19, #0x30]
00000000006ca42c	b	0x6ca520
00000000006ca430	ldr	x8, [x19, #0x38]!
00000000006ca434	str	x8, [x19, #0x8]
00000000006ca438	add	x20, sp, #0x10
00000000006ca43c	add	x0, sp, #0x10
00000000006ca440	mov	x1, x2
00000000006ca444	mov	w2, #0x8
00000000006ca448	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000006ca44c	str	x20, [sp]
00000000006ca450	mov	x8, sp
00000000006ca454	add	x1, x8, #0x8
00000000006ca458	add	x0, sp, #0x10
00000000006ca45c	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000006ca460	ldr	x8, [x0]
00000000006ca464	ldur	x8, [x8, #-0x18]
00000000006ca468	add	x8, x0, x8
00000000006ca46c	ldrb	w8, [x8, #0x20]
00000000006ca470	mov	w9, #0x5
00000000006ca474	tst	w8, w9
00000000006ca478	b.eq	0x6ca4a0
00000000006ca47c	mov	x1, #0x0
00000000006ca480	str	xzr, [sp]
00000000006ca484	b	0x6ca4a4
00000000006ca488	mov	x0, x19
00000000006ca48c	ldp	x29, x30, [sp, #0x160]
00000000006ca490	ldp	x20, x19, [sp, #0x150]
00000000006ca494	ldp	x22, x21, [sp, #0x140]
00000000006ca498	add	sp, sp, #0x170
00000000006ca49c	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006ca4a0	ldr	x1, [sp]
00000000006ca4a4	ldr	x2, [sp, #0x8]
00000000006ca4a8	sub	x8, x29, #0x38
00000000006ca4ac	sub	x0, x29, #0x40
00000000006ca4b0	mov	x3, #0x0
00000000006ca4b4	mov	x4, #0x0
00000000006ca4b8	mov	x5, x19
00000000006ca4bc	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_16istream_iteratorIicNS_11char_traitsIcEElEES7_NS_20back_insert_iteratorINS_6vectorIiNS_9allocatorIiEEEEEEEENS_4pairIT_T1_EESF_T0_SG_
00000000006ca4c0	adrp	x20, 730 ; 0x9a4000
00000000006ca4c4	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000006ca4c8	ldr	x8, [x20]
00000000006ca4cc	str	x8, [sp, #0x10]
00000000006ca4d0	ldr	x9, [x20, #0x18]
00000000006ca4d4	ldur	x8, [x8, #-0x18]
00000000006ca4d8	add	x21, sp, #0x10
00000000006ca4dc	str	x9, [x21, x8]
00000000006ca4e0	add	x19, x21, #0x10
00000000006ca4e4	adrp	x8, 782 ; 0x9d8000
00000000006ca4e8	add	x8, x8, #0x750
00000000006ca4ec	add	x8, x8, #0x10
00000000006ca4f0	str	x8, [sp, #0x20]
00000000006ca4f4	ldrsb	w8, [sp, #0x77]
00000000006ca4f8	tbz	w8, #0x1f, 0x6ca504
00000000006ca4fc	ldr	x0, [sp, #0x60]
00000000006ca500	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ca504	mov	x0, x19
00000000006ca508	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006ca50c	add	x1, x20, #0x8
00000000006ca510	add	x0, sp, #0x10
00000000006ca514	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000006ca518	add	x0, x21, #0x78
00000000006ca51c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006ca520	ldp	x29, x30, [sp, #0x160]
00000000006ca524	ldp	x20, x19, [sp, #0x150]
00000000006ca528	ldp	x22, x21, [sp, #0x140]
00000000006ca52c	add	sp, sp, #0x170
00000000006ca530	ret
00000000006ca534	mov	x19, x0
00000000006ca538	add	x0, sp, #0x10
00000000006ca53c	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006ca540	mov	x0, x19
00000000006ca544	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXColoredMolecularArea::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN23CDXColoredMolecularArea14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000006ca320	sub	sp, sp, #0x40
00000000006ca324	stp	x20, x19, [sp, #0x20]
00000000006ca328	stp	x29, x30, [sp, #0x30]
00000000006ca32c	add	x29, sp, #0x30
00000000006ca330	mov	x19, x0
00000000006ca334	cmp	w2, #0xb82
00000000006ca338	b.eq	0x6ca358
00000000006ca33c	cmp	w2, #0x302
00000000006ca340	b.ne	0x6ca398
00000000006ca344	mov	x0, x1
00000000006ca348	mov	x1, x3
00000000006ca34c	bl	__ZN13CDXDataSource7GetUINTEm
00000000006ca350	strh	w0, [x19, #0x30]
00000000006ca354	b	0x6ca388
00000000006ca358	add	x8, sp, #0x8
00000000006ca35c	mov	x0, x19
00000000006ca360	mov	x2, x3
00000000006ca364	bl	__ZN9CDXObject16ReadObjectIDListER13CDXDataSourcem
00000000006ca368	ldr	x0, [x19, #0x38]
00000000006ca36c	cbz	x0, 0x6ca378
00000000006ca370	str	x0, [x19, #0x40]
00000000006ca374	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ca378	ldur	q0, [sp, #0x8]
00000000006ca37c	stur	q0, [x19, #0x38]
00000000006ca380	ldr	x8, [sp, #0x18]
00000000006ca384	str	x8, [x19, #0x48]
00000000006ca388	ldp	x29, x30, [sp, #0x30]
00000000006ca38c	ldp	x20, x19, [sp, #0x20]
00000000006ca390	add	sp, sp, #0x40
00000000006ca394	ret
00000000006ca398	mov	x0, x19
00000000006ca39c	ldp	x29, x30, [sp, #0x30]
00000000006ca3a0	ldp	x20, x19, [sp, #0x20]
00000000006ca3a4	add	sp, sp, #0x40
00000000006ca3a8	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
```

### `CDXColoredMolecularArea::Clone() const`

- **符号原名**：`__ZNK23CDXColoredMolecularArea5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000006ca298	stp	x20, x19, [sp, #-0x20]!
00000000006ca29c	stp	x29, x30, [sp, #0x10]
00000000006ca2a0	add	x29, sp, #0x10
00000000006ca2a4	mov	x20, x0
00000000006ca2a8	mov	w0, #0x50
00000000006ca2ac	bl	0x889298 ; symbol stub for: __Znwm
00000000006ca2b0	mov	x19, x0
00000000006ca2b4	mov	x1, x20
00000000006ca2b8	bl	__ZN9CDXObjectC2ERKS_
00000000006ca2bc	adrp	x8, 779 ; 0x9d5000
00000000006ca2c0	add	x8, x8, #0xf18
00000000006ca2c4	str	x8, [x19]
00000000006ca2c8	ldrh	w8, [x20, #0x30]
00000000006ca2cc	strh	w8, [x19, #0x30]
00000000006ca2d0	stp	xzr, xzr, [x19, #0x40]
00000000006ca2d4	mov	x0, x19
00000000006ca2d8	str	xzr, [x0, #0x38]!
00000000006ca2dc	ldp	x1, x2, [x20, #0x38]
00000000006ca2e0	sub	x8, x2, x1
00000000006ca2e4	asr	x3, x8, #2
00000000006ca2e8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006ca2ec	mov	x0, x19
00000000006ca2f0	ldp	x29, x30, [sp, #0x10]
00000000006ca2f4	ldp	x20, x19, [sp], #0x20
00000000006ca2f8	ret
00000000006ca2fc	mov	x20, x0
00000000006ca300	mov	x0, x19
00000000006ca304	bl	__ZN9CDXObjectD2Ev
00000000006ca308	b	0x6ca310
00000000006ca30c	mov	x20, x0
00000000006ca310	mov	x0, x19
00000000006ca314	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ca318	mov	x0, x20
00000000006ca31c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXColoredMolecularArea::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK23CDXColoredMolecularArea17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006ca3ac	stp	x20, x19, [sp, #-0x20]!
00000000006ca3b0	stp	x29, x30, [sp, #0x10]
00000000006ca3b4	add	x29, sp, #0x10
00000000006ca3b8	mov	x19, x1
00000000006ca3bc	mov	x20, x0
00000000006ca3c0	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
00000000006ca3c4	ldrh	w2, [x20, #0x30]
00000000006ca3c8	mov	x0, x19
00000000006ca3cc	mov	w1, #0x302
00000000006ca3d0	bl	__ZN11CDXDataSink12PutAttributeEtt
00000000006ca3d4	add	x2, x20, #0x38
00000000006ca3d8	mov	x0, x19
00000000006ca3dc	mov	w1, #0xb82
00000000006ca3e0	ldp	x29, x30, [sp, #0x10]
00000000006ca3e4	ldp	x20, x19, [sp], #0x20
00000000006ca3e8	b	__ZN11CDXDataSink27PutAttributeForObjectIDListEtRKNSt3__16vectorIiNS0_9allocatorIiEEEE
```

### `CDXColoredMolecularArea::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK23CDXColoredMolecularArea18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006ca548	stp	x20, x19, [sp, #-0x20]!
00000000006ca54c	stp	x29, x30, [sp, #0x10]
00000000006ca550	add	x29, sp, #0x10
00000000006ca554	mov	x19, x1
00000000006ca558	mov	x20, x0
00000000006ca55c	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
00000000006ca560	add	x2, x20, #0x30
00000000006ca564	mov	x0, x19
00000000006ca568	mov	w1, #0x302
00000000006ca56c	bl	__Z17CDXMLPutAttributeItEvR11XMLDataSinktRKT_
00000000006ca570	add	x2, x20, #0x38
00000000006ca574	mov	x0, x19
00000000006ca578	mov	w1, #0xb82
00000000006ca57c	ldp	x29, x30, [sp, #0x10]
00000000006ca580	ldp	x20, x19, [sp], #0x20
00000000006ca584	b	__Z32CDXMLPutAttributeForObjectIDListR11XMLDataSinktRKNSt3__16vectorIiNS1_9allocatorIiEEEE
```

### `CDXColoredMolecularArea::~CDXColoredMolecularArea()`

- **符号原名**：`__ZN23CDXColoredMolecularAreaD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000006ca5c4	stp	x20, x19, [sp, #-0x20]!
00000000006ca5c8	stp	x29, x30, [sp, #0x10]
00000000006ca5cc	add	x29, sp, #0x10
00000000006ca5d0	mov	x19, x0
00000000006ca5d4	adrp	x8, 779 ; 0x9d5000
00000000006ca5d8	add	x8, x8, #0xf18
00000000006ca5dc	str	x8, [x0]
00000000006ca5e0	ldr	x0, [x0, #0x38]
00000000006ca5e4	cbz	x0, 0x6ca5f0
00000000006ca5e8	str	x0, [x19, #0x40]
00000000006ca5ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ca5f0	mov	x0, x19
00000000006ca5f4	bl	__ZN9CDXObjectD2Ev
00000000006ca5f8	ldp	x29, x30, [sp, #0x10]
00000000006ca5fc	ldp	x20, x19, [sp], #0x20
00000000006ca600	b	0x889280 ; symbol stub for: __ZdlPv
```

### `CDXColoredMolecularArea::~CDXColoredMolecularArea()`

- **符号原名**：`__ZN23CDXColoredMolecularAreaD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000006ca588	stp	x20, x19, [sp, #-0x20]!
00000000006ca58c	stp	x29, x30, [sp, #0x10]
00000000006ca590	add	x29, sp, #0x10
00000000006ca594	mov	x19, x0
00000000006ca598	adrp	x8, 779 ; 0x9d5000
00000000006ca59c	add	x8, x8, #0xf18
00000000006ca5a0	str	x8, [x0]
00000000006ca5a4	ldr	x0, [x0, #0x38]
00000000006ca5a8	cbz	x0, 0x6ca5b4
00000000006ca5ac	str	x0, [x19, #0x40]
00000000006ca5b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ca5b4	mov	x0, x19
00000000006ca5b8	ldp	x29, x30, [sp, #0x10]
00000000006ca5bc	ldp	x20, x19, [sp], #0x20
00000000006ca5c0	b	__ZN9CDXObjectD2Ev
```

### `CDXColoredMolecularArea::CDXColoredMolecularArea(int)`

- **符号原名**：`__ZN23CDXColoredMolecularAreaC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006ca218	stp	x29, x30, [sp, #-0x10]!
00000000006ca21c	mov	x29, sp
00000000006ca220	mov	x2, x1
00000000006ca224	mov	w1, #0x8032
00000000006ca228	bl	__ZN9CDXObjectC2Eti
00000000006ca22c	adrp	x8, 779 ; 0x9d5000
00000000006ca230	add	x8, x8, #0xf18
00000000006ca234	str	x8, [x0]
00000000006ca238	strh	wzr, [x0, #0x30]
00000000006ca23c	stp	xzr, xzr, [x0, #0x40]
00000000006ca240	str	xzr, [x0, #0x38]
00000000006ca244	ldp	x29, x30, [sp], #0x10
00000000006ca248	ret
```

### `CDXColoredMolecularArea::CDXColoredMolecularArea(int)`

- **符号原名**：`__ZN23CDXColoredMolecularAreaC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
00000000006ca24c	stp	x29, x30, [sp, #-0x10]!
00000000006ca250	mov	x29, sp
00000000006ca254	mov	x2, x1
00000000006ca258	mov	w1, #0x8032
00000000006ca25c	bl	__ZN9CDXObjectC2Eti
00000000006ca260	adrp	x8, 779 ; 0x9d5000
00000000006ca264	add	x8, x8, #0xf18
00000000006ca268	str	x8, [x0]
00000000006ca26c	strh	wzr, [x0, #0x30]
00000000006ca270	stp	xzr, xzr, [x0, #0x40]
00000000006ca274	str	xzr, [x0, #0x38]
00000000006ca278	ldp	x29, x30, [sp], #0x10
00000000006ca27c	ret
```

