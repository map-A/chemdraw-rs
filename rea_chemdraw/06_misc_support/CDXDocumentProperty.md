# 类反汇编规范：`CDXDocumentProperty`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXDocumentProperty::SetName(CDXString const&)` | 28 | Medium |
| `CDXDocumentProperty::SetValue(CDXString const&)` | 28 | Medium |
| `CDXDocumentProperty::CDXDocumentProperty(int)` | 15 | Medium |
| `CDXDocumentProperty::CDXDocumentProperty(int)` | 15 | Medium |
| `CDXDocumentProperty::GetTag() const` | 2 | Trivial/Inline |
| `CDXDocumentProperty::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXDocumentProperty::Clone() const` | 18 | Medium |
| `CDXDocumentProperty::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 41 | Complex |
| `CDXDocumentProperty::WriteAttributesTo(CDXDataSink&) const` | 28 | Medium |
| `CDXDocumentProperty::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 31 | Medium |
| `CDXDocumentProperty::StringToRule(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 41 | Complex |
| `CDXDocumentProperty::StringToDataType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 41 | Complex |
| `CDXDocumentProperty::XMLStoreCharacterData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 26 | Medium |
| `CDXDocumentProperty::XMLWriteAttributes(XMLDataSink&) const` | 24 | Medium |
| `CDXDocumentProperty::RuleToString(CDXPropertyRule)` | 28 | Medium |
| `CDXDocumentProperty::DataTypeToString(CDXPropertyDataType)` | 28 | Medium |
| `CDXDocumentProperty::XMLNeedToWriteContent() const` | 2 | Trivial/Inline |
| `CDXDocumentProperty::XMLWriteContent(XMLDataSink&) const` | 4 | Trivial/Inline |
| `CDXDocumentProperty::~CDXDocumentProperty()` | 27 | Medium |
| `CDXDocumentProperty::~CDXDocumentProperty()` | 28 | Medium |
| `CDXDocumentProperty::CDXDocumentProperty(CDXDocumentProperty const&)` | 86 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXDocumentProperty::CDXDocumentProperty(CDXDocumentProperty const&)`

- **符号原名**：`__ZN19CDXDocumentPropertyC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
000000000038286c	stp	x22, x21, [sp, #-0x30]!
0000000000382870	stp	x20, x19, [sp, #0x10]
0000000000382874	stp	x29, x30, [sp, #0x20]
0000000000382878	add	x29, sp, #0x20
000000000038287c	mov	x21, x1
0000000000382880	mov	x19, x0
0000000000382884	bl	__ZN9CDXObjectC2ERKS_
0000000000382888	adrp	x8, 1605 ; 0x9c7000
000000000038288c	add	x8, x8, #0x280
0000000000382890	mov	x20, x0
0000000000382894	str	x8, [x20], #0x30
0000000000382898	ldrsb	w8, [x21, #0x47]
000000000038289c	tbnz	w8, #0x1f, 0x3828b8
00000000003828a0	add	x8, x21, #0x30
00000000003828a4	ldr	q0, [x8]
00000000003828a8	ldr	x8, [x8, #0x10]
00000000003828ac	str	x8, [x20, #0x10]
00000000003828b0	str	q0, [x20]
00000000003828b4	b	0x3828c4
00000000003828b8	ldp	x1, x2, [x21, #0x30]
00000000003828bc	mov	x0, x20
00000000003828c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003828c4	mov	x0, x19
00000000003828c8	str	xzr, [x0, #0x48]!
00000000003828cc	stp	xzr, xzr, [x0, #0x8]
00000000003828d0	ldp	x1, x2, [x21, #0x48]
00000000003828d4	sub	x8, x2, x1
00000000003828d8	asr	x8, x8, #1
00000000003828dc	mov	x9, #0x6db7
00000000003828e0	movk	x9, #0xb6db, lsl #16
00000000003828e4	movk	x9, #0xdb6d, lsl #32
00000000003828e8	movk	x9, #0x6db6, lsl #48
00000000003828ec	mul	x3, x8, x9
00000000003828f0	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000003828f4	ldr	x8, [x21, #0x60]
00000000003828f8	str	x8, [x19, #0x60]
00000000003828fc	add	x22, x19, #0x68
0000000000382900	ldrsb	w8, [x21, #0x7f]
0000000000382904	tbnz	w8, #0x1f, 0x382920
0000000000382908	add	x8, x21, #0x68
000000000038290c	ldr	q0, [x8]
0000000000382910	ldr	x8, [x8, #0x10]
0000000000382914	str	x8, [x22, #0x10]
0000000000382918	str	q0, [x22]
000000000038291c	b	0x38292c
0000000000382920	ldp	x1, x2, [x21, #0x68]
0000000000382924	mov	x0, x22
0000000000382928	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000038292c	mov	x0, x19
0000000000382930	str	xzr, [x0, #0x80]!
0000000000382934	stp	xzr, xzr, [x0, #0x8]
0000000000382938	ldp	x1, x2, [x21, #0x80]
000000000038293c	sub	x8, x2, x1
0000000000382940	asr	x8, x8, #1
0000000000382944	mov	x9, #0x6db7
0000000000382948	movk	x9, #0xb6db, lsl #16
000000000038294c	movk	x9, #0xdb6d, lsl #32
0000000000382950	movk	x9, #0x6db6, lsl #48
0000000000382954	mul	x3, x8, x9
0000000000382958	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000038295c	mov	x0, x19
0000000000382960	ldp	x29, x30, [sp, #0x20]
0000000000382964	ldp	x20, x19, [sp, #0x10]
0000000000382968	ldp	x22, x21, [sp], #0x30
000000000038296c	ret
0000000000382970	mov	x21, x0
0000000000382974	b	0x382994
0000000000382978	mov	x21, x0
000000000038297c	b	0x3829b4
0000000000382980	mov	x21, x0
0000000000382984	ldrsb	w8, [x19, #0x7f]
0000000000382988	tbz	w8, #0x1f, 0x382994
000000000038298c	ldr	x0, [x22]
0000000000382990	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000382994	mov	x0, x20
0000000000382998	bl	__ZN9CDXStringD1Ev
000000000038299c	b	0x3829b4
00000000003829a0	mov	x21, x0
00000000003829a4	ldrsb	w8, [x19, #0x47]
00000000003829a8	tbz	w8, #0x1f, 0x3829b4
00000000003829ac	ldr	x0, [x20]
00000000003829b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003829b4	mov	x0, x19
00000000003829b8	bl	__ZN9CDXObjectD2Ev
00000000003829bc	mov	x0, x21
00000000003829c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentProperty::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN19CDXDocumentProperty14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
00000000003822d4	stp	x20, x19, [sp, #-0x20]!
00000000003822d8	stp	x29, x30, [sp, #0x10]
00000000003822dc	add	x29, sp, #0x10
00000000003822e0	mov	x19, x0
00000000003822e4	mov	w8, #0x1600
00000000003822e8	cmp	w2, w8
00000000003822ec	b.gt	0x382318
00000000003822f0	cmp	w2, #0x8
00000000003822f4	b.eq	0x382348
00000000003822f8	mov	w8, #0x1600
00000000003822fc	cmp	w2, w8
0000000000382300	b.ne	0x382338
0000000000382304	mov	x0, x1
0000000000382308	mov	x1, x3
000000000038230c	bl	__ZN13CDXDataSource6GetINTEm
0000000000382310	str	w0, [x19, #0x60]
0000000000382314	b	0x38236c
0000000000382318	mov	w8, #0x1601
000000000038231c	cmp	w2, w8
0000000000382320	b.eq	0x38235c
0000000000382324	mov	w8, #0x1602
0000000000382328	cmp	w2, w8
000000000038232c	b.ne	0x382338
0000000000382330	add	x0, x19, #0x68
0000000000382334	b	0x38234c
0000000000382338	mov	x0, x19
000000000038233c	ldp	x29, x30, [sp, #0x10]
0000000000382340	ldp	x20, x19, [sp], #0x20
0000000000382344	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
0000000000382348	add	x0, x19, #0x30
000000000038234c	mov	x2, x3
0000000000382350	ldp	x29, x30, [sp, #0x10]
0000000000382354	ldp	x20, x19, [sp], #0x20
0000000000382358	b	__ZN9CDXString4ReadER13CDXDataSourcem
000000000038235c	mov	x0, x1
0000000000382360	mov	x1, x3
0000000000382364	bl	__ZN13CDXDataSource6GetINTEm
0000000000382368	str	w0, [x19, #0x64]
000000000038236c	ldp	x29, x30, [sp, #0x10]
0000000000382370	ldp	x20, x19, [sp], #0x20
0000000000382374	ret
```

### `CDXDocumentProperty::StringToRule(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19CDXDocumentProperty12StringToRuleERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000382464	stp	x20, x19, [sp, #-0x20]!
0000000000382468	stp	x29, x30, [sp, #0x10]
000000000038246c	add	x29, sp, #0x10
0000000000382470	mov	x19, x0
0000000000382474	adrp	x1, 1645 ; 0x9ef000
0000000000382478	add	x1, x1, #0xfd0
000000000038247c	bl	__ZN2cs17str_compareNoCaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000382480	cbz	w0, 0x3824b8
0000000000382484	adrp	x1, 1645 ; 0x9ef000
0000000000382488	add	x1, x1, #0xfe8
000000000038248c	mov	x0, x19
0000000000382490	bl	__ZN2cs17str_compareNoCaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000382494	cbz	w0, 0x3824b4
0000000000382498	adrp	x1, 1646 ; 0x9f0000
000000000038249c	add	x1, x1, #0x0
00000000003824a0	mov	x0, x19
00000000003824a4	bl	__ZN2cs17str_compareNoCaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000003824a8	cbnz	w0, 0x3824c4
00000000003824ac	mov	w0, #0x2
00000000003824b0	b	0x3824b8
00000000003824b4	mov	w0, #0x1
00000000003824b8	ldp	x29, x30, [sp, #0x10]
00000000003824bc	ldp	x20, x19, [sp], #0x20
00000000003824c0	ret
00000000003824c4	mov	w0, #0x10
00000000003824c8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003824cc	mov	x19, x0
00000000003824d0	adrp	x1, 1646 ; 0x9f0000
00000000003824d4	add	x1, x1, #0x30
00000000003824d8	bl	__ZNSt16invalid_argumentC1B8ue170006ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003824dc	adrp	x1, 1570 ; 0x9a4000
00000000003824e0	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
00000000003824e4	adrp	x2, 1570 ; 0x9a4000
00000000003824e8	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
00000000003824ec	mov	x0, x19
00000000003824f0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003824f4	mov	x20, x0
00000000003824f8	mov	x0, x19
00000000003824fc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000382500	mov	x0, x20
0000000000382504	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentProperty::StringToDataType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19CDXDocumentProperty16StringToDataTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：41 行

```asm
0000000000382508	stp	x20, x19, [sp, #-0x20]!
000000000038250c	stp	x29, x30, [sp, #0x10]
0000000000382510	add	x29, sp, #0x10
0000000000382514	mov	x19, x0
0000000000382518	adrp	x1, 1645 ; 0x9ef000
000000000038251c	add	x1, x1, #0xfa0
0000000000382520	bl	__ZN2cs17str_compareNoCaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000382524	cbz	w0, 0x38255c
0000000000382528	adrp	x1, 1645 ; 0x9ef000
000000000038252c	add	x1, x1, #0xf88
0000000000382530	mov	x0, x19
0000000000382534	bl	__ZN2cs17str_compareNoCaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000382538	cbz	w0, 0x382558
000000000038253c	adrp	x1, 1645 ; 0x9ef000
0000000000382540	add	x1, x1, #0xfb8
0000000000382544	mov	x0, x19
0000000000382548	bl	__ZN2cs17str_compareNoCaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000038254c	cbnz	w0, 0x382568
0000000000382550	mov	w0, #0x2
0000000000382554	b	0x38255c
0000000000382558	mov	w0, #0x1
000000000038255c	ldp	x29, x30, [sp, #0x10]
0000000000382560	ldp	x20, x19, [sp], #0x20
0000000000382564	ret
0000000000382568	mov	w0, #0x10
000000000038256c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000382570	mov	x19, x0
0000000000382574	adrp	x1, 1646 ; 0x9f0000
0000000000382578	add	x1, x1, #0x48
000000000038257c	bl	__ZNSt16invalid_argumentC1B8ue170006ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000382580	adrp	x1, 1570 ; 0x9a4000
0000000000382584	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
0000000000382588	adrp	x2, 1570 ; 0x9a4000
000000000038258c	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
0000000000382590	mov	x0, x19
0000000000382594	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000382598	mov	x20, x0
000000000038259c	mov	x0, x19
00000000003825a0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003825a4	mov	x0, x20
00000000003825a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentProperty::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19CDXDocumentProperty17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000003823e8	stp	x20, x19, [sp, #-0x20]!
00000000003823ec	stp	x29, x30, [sp, #0x10]
00000000003823f0	add	x29, sp, #0x10
00000000003823f4	mov	x19, x0
00000000003823f8	mov	w8, #0x1601
00000000003823fc	cmp	w1, w8
0000000000382400	b.eq	0x38242c
0000000000382404	mov	w8, #0x1600
0000000000382408	cmp	w1, w8
000000000038240c	b.eq	0x38243c
0000000000382410	cmp	w1, #0x8
0000000000382414	b.ne	0x382454
0000000000382418	add	x0, x19, #0x30
000000000038241c	mov	x1, x2
0000000000382420	ldp	x29, x30, [sp, #0x10]
0000000000382424	ldp	x20, x19, [sp], #0x20
0000000000382428	b	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000038242c	mov	x0, x2
0000000000382430	bl	__ZN19CDXDocumentProperty16StringToDataTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000382434	str	w0, [x19, #0x64]
0000000000382438	b	0x382448
000000000038243c	mov	x0, x2
0000000000382440	bl	__ZN19CDXDocumentProperty12StringToRuleERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000382444	str	w0, [x19, #0x60]
0000000000382448	ldp	x29, x30, [sp, #0x10]
000000000038244c	ldp	x20, x19, [sp], #0x20
0000000000382450	ret
0000000000382454	mov	x0, x19
0000000000382458	ldp	x29, x30, [sp, #0x10]
000000000038245c	ldp	x20, x19, [sp], #0x20
0000000000382460	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXDocumentProperty::SetName(CDXString const&)`

- **符号原名**：`__ZN19CDXDocumentProperty7SetNameERK9CDXString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000412b44	stp	x22, x21, [sp, #-0x30]!
0000000000412b48	stp	x20, x19, [sp, #0x10]
0000000000412b4c	stp	x29, x30, [sp, #0x20]
0000000000412b50	add	x29, sp, #0x20
0000000000412b54	mov	x19, x1
0000000000412b58	mov	x20, x0
0000000000412b5c	add	x21, x0, #0x30
0000000000412b60	mov	x0, x21
0000000000412b64	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000412b68	cmp	x21, x19
0000000000412b6c	b.eq	0x412ba4
0000000000412b70	add	x0, x20, #0x48
0000000000412b74	ldp	x1, x2, [x19, #0x18]
0000000000412b78	sub	x8, x2, x1
0000000000412b7c	asr	x8, x8, #1
0000000000412b80	mov	x9, #0x6db7
0000000000412b84	movk	x9, #0xb6db, lsl #16
0000000000412b88	movk	x9, #0xdb6d, lsl #32
0000000000412b8c	movk	x9, #0x6db6, lsl #48
0000000000412b90	mul	x3, x8, x9
0000000000412b94	ldp	x29, x30, [sp, #0x20]
0000000000412b98	ldp	x20, x19, [sp, #0x10]
0000000000412b9c	ldp	x22, x21, [sp], #0x30
0000000000412ba0	b	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000412ba4	ldp	x29, x30, [sp, #0x20]
0000000000412ba8	ldp	x20, x19, [sp, #0x10]
0000000000412bac	ldp	x22, x21, [sp], #0x30
0000000000412bb0	ret
```

### `CDXDocumentProperty::SetValue(CDXString const&)`

- **符号原名**：`__ZN19CDXDocumentProperty8SetValueERK9CDXString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000412bb4	stp	x22, x21, [sp, #-0x30]!
0000000000412bb8	stp	x20, x19, [sp, #0x10]
0000000000412bbc	stp	x29, x30, [sp, #0x20]
0000000000412bc0	add	x29, sp, #0x20
0000000000412bc4	mov	x19, x1
0000000000412bc8	mov	x20, x0
0000000000412bcc	add	x21, x0, #0x68
0000000000412bd0	mov	x0, x21
0000000000412bd4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000412bd8	cmp	x21, x19
0000000000412bdc	b.eq	0x412c14
0000000000412be0	add	x0, x20, #0x80
0000000000412be4	ldp	x1, x2, [x19, #0x18]
0000000000412be8	sub	x8, x2, x1
0000000000412bec	asr	x8, x8, #1
0000000000412bf0	mov	x9, #0x6db7
0000000000412bf4	movk	x9, #0xb6db, lsl #16
0000000000412bf8	movk	x9, #0xdb6d, lsl #32
0000000000412bfc	movk	x9, #0x6db6, lsl #48
0000000000412c00	mul	x3, x8, x9
0000000000412c04	ldp	x29, x30, [sp, #0x20]
0000000000412c08	ldp	x20, x19, [sp, #0x10]
0000000000412c0c	ldp	x22, x21, [sp], #0x30
0000000000412c10	b	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000412c14	ldp	x29, x30, [sp, #0x20]
0000000000412c18	ldp	x20, x19, [sp, #0x10]
0000000000412c1c	ldp	x22, x21, [sp], #0x30
0000000000412c20	ret
```

### `CDXDocumentProperty::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK19CDXDocumentProperty17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000382378	stp	x20, x19, [sp, #-0x20]!
000000000038237c	stp	x29, x30, [sp, #0x10]
0000000000382380	add	x29, sp, #0x10
0000000000382384	mov	x19, x1
0000000000382388	mov	x20, x0
000000000038238c	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
0000000000382390	add	x2, x20, #0x30
0000000000382394	ldr	x8, [x19]
0000000000382398	ldr	x8, [x8, #0x18]
000000000038239c	mov	x0, x19
00000000003823a0	mov	w1, #0x8
00000000003823a4	blr	x8
00000000003823a8	ldrsb	w2, [x20, #0x60]
00000000003823ac	mov	x0, x19
00000000003823b0	mov	w1, #0x1600
00000000003823b4	bl	__ZN11CDXDataSink12PutAttributeEta
00000000003823b8	ldrsb	w2, [x20, #0x64]
00000000003823bc	mov	x0, x19
00000000003823c0	mov	w1, #0x1601
00000000003823c4	bl	__ZN11CDXDataSink12PutAttributeEta
00000000003823c8	add	x2, x20, #0x68
00000000003823cc	ldr	x8, [x19]
00000000003823d0	ldr	x3, [x8, #0x18]
00000000003823d4	mov	x0, x19
00000000003823d8	mov	w1, #0x1602
00000000003823dc	ldp	x29, x30, [sp, #0x10]
00000000003823e0	ldp	x20, x19, [sp], #0x20
00000000003823e4	br	x3
```

### `CDXDocumentProperty::RuleToString(CDXPropertyRule)`

- **符号原名**：`__ZN19CDXDocumentProperty12RuleToStringE15CDXPropertyRule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000382674	stp	x20, x19, [sp, #-0x20]!
0000000000382678	stp	x29, x30, [sp, #0x10]
000000000038267c	add	x29, sp, #0x10
0000000000382680	cmp	w0, #0x3
0000000000382684	b.hs	0x3826a0
0000000000382688	adrp	x8, 1605 ; 0x9c7000
000000000038268c	add	x8, x8, #0x330
0000000000382690	ldr	x0, [x8, w0, sxtw #3]
0000000000382694	ldp	x29, x30, [sp, #0x10]
0000000000382698	ldp	x20, x19, [sp], #0x20
000000000038269c	ret
00000000003826a0	mov	w0, #0x10
00000000003826a4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003826a8	mov	x19, x0
00000000003826ac	adrp	x1, 1646 ; 0x9f0000
00000000003826b0	add	x1, x1, #0x30
00000000003826b4	bl	__ZNSt16invalid_argumentC1B8ue170006ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003826b8	adrp	x1, 1570 ; 0x9a4000
00000000003826bc	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
00000000003826c0	adrp	x2, 1570 ; 0x9a4000
00000000003826c4	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
00000000003826c8	mov	x0, x19
00000000003826cc	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003826d0	mov	x20, x0
00000000003826d4	mov	x0, x19
00000000003826d8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003826dc	mov	x0, x20
00000000003826e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentProperty::DataTypeToString(CDXPropertyDataType)`

- **符号原名**：`__ZN19CDXDocumentProperty16DataTypeToStringE19CDXPropertyDataType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003826e4	stp	x20, x19, [sp, #-0x20]!
00000000003826e8	stp	x29, x30, [sp, #0x10]
00000000003826ec	add	x29, sp, #0x10
00000000003826f0	cmp	w0, #0x3
00000000003826f4	b.hs	0x382710
00000000003826f8	adrp	x8, 1605 ; 0x9c7000
00000000003826fc	add	x8, x8, #0x348
0000000000382700	ldr	x0, [x8, w0, sxtw #3]
0000000000382704	ldp	x29, x30, [sp, #0x10]
0000000000382708	ldp	x20, x19, [sp], #0x20
000000000038270c	ret
0000000000382710	mov	w0, #0x10
0000000000382714	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000382718	mov	x19, x0
000000000038271c	adrp	x1, 1646 ; 0x9f0000
0000000000382720	add	x1, x1, #0x48
0000000000382724	bl	__ZNSt16invalid_argumentC1B8ue170006ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000382728	adrp	x1, 1570 ; 0x9a4000
000000000038272c	ldr	x1, [x1, #0x9d0] ; literal pool symbol address: __ZTISt16invalid_argument
0000000000382730	adrp	x2, 1570 ; 0x9a4000
0000000000382734	ldr	x2, [x2, #0x478] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
0000000000382738	mov	x0, x19
000000000038273c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000382740	mov	x20, x0
0000000000382744	mov	x0, x19
0000000000382748	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000038274c	mov	x0, x20
0000000000382750	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentProperty::~CDXDocumentProperty()`

- **符号原名**：`__ZN19CDXDocumentPropertyD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000003827fc	stp	x20, x19, [sp, #-0x20]!
0000000000382800	stp	x29, x30, [sp, #0x10]
0000000000382804	add	x29, sp, #0x10
0000000000382808	mov	x19, x0
000000000038280c	adrp	x8, 1605 ; 0x9c7000
0000000000382810	add	x8, x8, #0x280
0000000000382814	str	x8, [x0]
0000000000382818	ldr	x0, [x0, #0x80]
000000000038281c	cbz	x0, 0x382828
0000000000382820	str	x0, [x19, #0x88]
0000000000382824	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000382828	ldrsb	w8, [x19, #0x7f]
000000000038282c	tbz	w8, #0x1f, 0x382838
0000000000382830	ldr	x0, [x19, #0x68]
0000000000382834	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000382838	ldr	x0, [x19, #0x48]
000000000038283c	cbz	x0, 0x382848
0000000000382840	str	x0, [x19, #0x50]
0000000000382844	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000382848	ldrsb	w8, [x19, #0x47]
000000000038284c	tbz	w8, #0x1f, 0x382858
0000000000382850	ldr	x0, [x19, #0x30]
0000000000382854	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000382858	mov	x0, x19
000000000038285c	bl	__ZN9CDXObjectD2Ev
0000000000382860	ldp	x29, x30, [sp, #0x10]
0000000000382864	ldp	x20, x19, [sp], #0x20
0000000000382868	b	0x889280 ; symbol stub for: __ZdlPv
```

### `CDXDocumentProperty::~CDXDocumentProperty()`

- **符号原名**：`__ZN19CDXDocumentPropertyD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
0000000000382790	stp	x20, x19, [sp, #-0x20]!
0000000000382794	stp	x29, x30, [sp, #0x10]
0000000000382798	add	x29, sp, #0x10
000000000038279c	mov	x19, x0
00000000003827a0	adrp	x8, 1605 ; 0x9c7000
00000000003827a4	add	x8, x8, #0x280
00000000003827a8	str	x8, [x0]
00000000003827ac	ldr	x0, [x0, #0x80]
00000000003827b0	cbz	x0, 0x3827bc
00000000003827b4	str	x0, [x19, #0x88]
00000000003827b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003827bc	ldrsb	w8, [x19, #0x7f]
00000000003827c0	tbz	w8, #0x1f, 0x3827cc
00000000003827c4	ldr	x0, [x19, #0x68]
00000000003827c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003827cc	ldr	x0, [x19, #0x48]
00000000003827d0	cbz	x0, 0x3827dc
00000000003827d4	str	x0, [x19, #0x50]
00000000003827d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003827dc	ldrsb	w8, [x19, #0x47]
00000000003827e0	tbz	w8, #0x1f, 0x3827ec
00000000003827e4	ldr	x0, [x19, #0x30]
00000000003827e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003827ec	mov	x0, x19
00000000003827f0	ldp	x29, x30, [sp, #0x10]
00000000003827f4	ldp	x20, x19, [sp], #0x20
00000000003827f8	b	__ZN9CDXObjectD2Ev
```

### `CDXDocumentProperty::XMLStoreCharacterData(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN19CDXDocumentProperty21XMLStoreCharacterDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000003825ac	sub	sp, sp, #0x40
00000000003825b0	stp	x20, x19, [sp, #0x20]
00000000003825b4	stp	x29, x30, [sp, #0x30]
00000000003825b8	add	x29, sp, #0x30
00000000003825bc	add	x19, x0, #0x68
00000000003825c0	add	x8, sp, #0x8
00000000003825c4	mov	x0, x19
00000000003825c8	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000003825cc	add	x1, sp, #0x8
00000000003825d0	mov	x0, x19
00000000003825d4	bl	__ZN9CDXString7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003825d8	ldrsb	w8, [sp, #0x1f]
00000000003825dc	tbz	w8, #0x1f, 0x3825e8
00000000003825e0	ldr	x0, [sp, #0x8]
00000000003825e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003825e8	ldp	x29, x30, [sp, #0x30]
00000000003825ec	ldp	x20, x19, [sp, #0x20]
00000000003825f0	add	sp, sp, #0x40
00000000003825f4	ret
00000000003825f8	mov	x19, x0
00000000003825fc	ldrsb	w8, [sp, #0x1f]
0000000000382600	tbz	w8, #0x1f, 0x38260c
0000000000382604	ldr	x0, [sp, #0x8]
0000000000382608	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038260c	mov	x0, x19
0000000000382610	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentProperty::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK19CDXDocumentProperty18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000382614	stp	x20, x19, [sp, #-0x20]!
0000000000382618	stp	x29, x30, [sp, #0x10]
000000000038261c	add	x29, sp, #0x10
0000000000382620	mov	x19, x1
0000000000382624	mov	x20, x0
0000000000382628	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
000000000038262c	add	x2, x20, #0x30
0000000000382630	mov	x0, x19
0000000000382634	mov	w1, #0x8
0000000000382638	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000038263c	ldr	w0, [x20, #0x60]
0000000000382640	bl	__ZN19CDXDocumentProperty12RuleToStringE15CDXPropertyRule
0000000000382644	mov	x2, x0
0000000000382648	mov	x0, x19
000000000038264c	mov	w1, #0x1600
0000000000382650	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
0000000000382654	ldr	w0, [x20, #0x64]
0000000000382658	bl	__ZN19CDXDocumentProperty16DataTypeToStringE19CDXPropertyDataType
000000000038265c	mov	x2, x0
0000000000382660	mov	x0, x19
0000000000382664	mov	w1, #0x1601
0000000000382668	ldp	x29, x30, [sp, #0x10]
000000000038266c	ldp	x20, x19, [sp], #0x20
0000000000382670	b	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
```

### `CDXDocumentProperty::Clone() const`

- **符号原名**：`__ZNK19CDXDocumentProperty5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000038228c	stp	x20, x19, [sp, #-0x20]!
0000000000382290	stp	x29, x30, [sp, #0x10]
0000000000382294	add	x29, sp, #0x10
0000000000382298	mov	x20, x0
000000000038229c	mov	w0, #0x98
00000000003822a0	bl	0x889298 ; symbol stub for: __Znwm
00000000003822a4	mov	x19, x0
00000000003822a8	mov	x1, x20
00000000003822ac	bl	__ZN19CDXDocumentPropertyC2ERKS_
00000000003822b0	mov	x0, x19
00000000003822b4	ldp	x29, x30, [sp, #0x10]
00000000003822b8	ldp	x20, x19, [sp], #0x20
00000000003822bc	ret
00000000003822c0	mov	x20, x0
00000000003822c4	mov	x0, x19
00000000003822c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003822cc	mov	x0, x20
00000000003822d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentProperty::CDXDocumentProperty(int)`

- **符号原名**：`__ZN19CDXDocumentPropertyC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003821fc	stp	x29, x30, [sp, #-0x10]!
0000000000382200	mov	x29, sp
0000000000382204	mov	x2, x1
0000000000382208	mov	w1, #0x8031
000000000038220c	bl	__ZN9CDXObjectC2Eti
0000000000382210	adrp	x8, 1605 ; 0x9c7000
0000000000382214	add	x8, x8, #0x280
0000000000382218	str	x8, [x0]
000000000038221c	movi.2d	v0, #0000000000000000
0000000000382220	stp	q0, q0, [x0, #0x30]
0000000000382224	stp	q0, q0, [x0, #0x50]
0000000000382228	stp	q0, q0, [x0, #0x70]
000000000038222c	str	xzr, [x0, #0x90]
0000000000382230	ldp	x29, x30, [sp], #0x10
0000000000382234	ret
```

### `CDXDocumentProperty::CDXDocumentProperty(int)`

- **符号原名**：`__ZN19CDXDocumentPropertyC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000382238	stp	x29, x30, [sp, #-0x10]!
000000000038223c	mov	x29, sp
0000000000382240	mov	x2, x1
0000000000382244	mov	w1, #0x8031
0000000000382248	bl	__ZN9CDXObjectC2Eti
000000000038224c	adrp	x8, 1605 ; 0x9c7000
0000000000382250	add	x8, x8, #0x280
0000000000382254	str	x8, [x0]
0000000000382258	movi.2d	v0, #0000000000000000
000000000038225c	stp	q0, q0, [x0, #0x30]
0000000000382260	stp	q0, q0, [x0, #0x50]
0000000000382264	stp	q0, q0, [x0, #0x70]
0000000000382268	str	xzr, [x0, #0x90]
000000000038226c	ldp	x29, x30, [sp], #0x10
0000000000382270	ret
```

