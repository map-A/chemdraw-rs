# 类反汇编规范：`CDXTemplateGrid`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXTemplateGrid::CDXTemplateGrid(int)` | 11 | Medium |
| `CDXTemplateGrid::CDXTemplateGrid(int)` | 11 | Medium |
| `CDXTemplateGrid::CDXTemplateGrid(CDXTemplateGrid const&)` | 17 | Medium |
| `CDXTemplateGrid::CDXTemplateGrid(CDXTemplateGrid const&)` | 17 | Medium |
| `CDXTemplateGrid::~CDXTemplateGrid()` | 1 | Trivial/Inline |
| `CDXTemplateGrid::~CDXTemplateGrid()` | 1 | Trivial/Inline |
| `CDXTemplateGrid::~CDXTemplateGrid()` | 5 | Medium |
| `CDXTemplateGrid::Clone() const` | 25 | Medium |
| `CDXTemplateGrid::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXTemplateGrid::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 77 | Complex |
| `CDXTemplateGrid::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `CDXTemplateGrid::WriteAttributesTo(CDXDataSink&) const` | 24 | Medium |
| `CDXTemplateGrid::XMLWriteAttributes(XMLDataSink&) const` | 24 | Medium |
| `CDXTemplateGrid::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXTemplateGrid::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN15CDXTemplateGrid14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
0000000000391424	stp	x22, x21, [sp, #-0x30]!
0000000000391428	stp	x20, x19, [sp, #0x10]
000000000039142c	stp	x29, x30, [sp, #0x20]
0000000000391430	add	x29, sp, #0x20
0000000000391434	mov	x20, x1
0000000000391438	mov	x19, x0
000000000039143c	cmp	w2, #0x1, lsl #12
0000000000391440	b.gt	0x391468
0000000000391444	cmp	w2, #0x202
0000000000391448	b.eq	0x3914ac
000000000039144c	cmp	w2, #0x1, lsl #12
0000000000391450	b.ne	0x391494
0000000000391454	mov	x0, x20
0000000000391458	mov	x1, x3
000000000039145c	bl	__ZN13CDXDataSource7GetUINTEm
0000000000391460	str	w0, [x19, #0x30]
0000000000391464	b	0x3914e8
0000000000391468	mov	w8, #0x1001
000000000039146c	cmp	w2, w8
0000000000391470	b.eq	0x3914d8
0000000000391474	mov	w8, #0x1002
0000000000391478	cmp	w2, w8
000000000039147c	b.ne	0x391494
0000000000391480	mov	x0, x20
0000000000391484	mov	x1, x3
0000000000391488	bl	__ZN13CDXDataSource7GetUINTEm
000000000039148c	strh	w0, [x19, #0x36]
0000000000391490	b	0x3914e8
0000000000391494	mov	x0, x19
0000000000391498	mov	x1, x20
000000000039149c	ldp	x29, x30, [sp, #0x20]
00000000003914a0	ldp	x20, x19, [sp, #0x10]
00000000003914a4	ldp	x22, x21, [sp], #0x30
00000000003914a8	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
00000000003914ac	cmp	x3, #0x8
00000000003914b0	b.ne	0x3914f8
00000000003914b4	mov	x0, x20
00000000003914b8	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000003914bc	mov	x21, x0
00000000003914c0	mov	x0, x20
00000000003914c4	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000003914c8	mov	w8, w0
00000000003914cc	bfi	x8, x21, #32, #32
00000000003914d0	str	x8, [x19, #0x38]
00000000003914d4	b	0x3914e8
00000000003914d8	mov	x0, x20
00000000003914dc	mov	x1, x3
00000000003914e0	bl	__ZN13CDXDataSource7GetUINTEm
00000000003914e4	strh	w0, [x19, #0x34]
00000000003914e8	ldp	x29, x30, [sp, #0x20]
00000000003914ec	ldp	x20, x19, [sp, #0x10]
00000000003914f0	ldp	x22, x21, [sp], #0x30
00000000003914f4	ret
00000000003914f8	mov	w0, #0x28
00000000003914fc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000391500	mov	x20, x0
0000000000391504	ldr	w21, [x19, #0x8]
0000000000391508	ldr	x8, [x19]
000000000039150c	ldr	x8, [x8, #0x60]
0000000000391510	mov	x0, x19
0000000000391514	blr	x8
0000000000391518	mov	x2, x0
000000000039151c	mov	x0, x20
0000000000391520	mov	x1, x21
0000000000391524	mov	w3, #0x202
0000000000391528	bl	__ZN17invalid_cdx_errorC1Eitt
000000000039152c	adrp	x1, 1557 ; 0x9a6000
0000000000391530	add	x1, x1, #0x310
0000000000391534	adrp	x2, -834 ; 0x4f000
0000000000391538	add	x2, x2, #0xbe4
000000000039153c	mov	x0, x20
0000000000391540	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000391544	mov	x19, x0
0000000000391548	mov	x0, x20
000000000039154c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000391550	mov	x0, x19
0000000000391554	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXTemplateGrid::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15CDXTemplateGrid17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000391558	stp	x20, x19, [sp, #-0x20]!
000000000039155c	stp	x29, x30, [sp, #0x10]
0000000000391560	add	x29, sp, #0x10
0000000000391564	mov	x19, x0
0000000000391568	cmp	w1, #0x1, lsl #12
000000000039156c	b.gt	0x39159c
0000000000391570	cmp	w1, #0x202
0000000000391574	b.eq	0x3915e0
0000000000391578	cmp	w1, #0x1, lsl #12
000000000039157c	b.ne	0x3915d0
0000000000391580	ldrsb	w8, [x2, #0x17]
0000000000391584	ldr	x9, [x2]
0000000000391588	cmp	w8, #0x0
000000000039158c	csel	x0, x9, x2, lt
0000000000391590	bl	0x88943c ; symbol stub for: _atoi
0000000000391594	str	w0, [x19, #0x30]
0000000000391598	b	0x391608
000000000039159c	mov	w8, #0x1001
00000000003915a0	cmp	w1, w8
00000000003915a4	b.eq	0x3915f0
00000000003915a8	mov	w8, #0x1002
00000000003915ac	cmp	w1, w8
00000000003915b0	b.ne	0x3915d0
00000000003915b4	ldrsb	w8, [x2, #0x17]
00000000003915b8	ldr	x9, [x2]
00000000003915bc	cmp	w8, #0x0
00000000003915c0	csel	x0, x9, x2, lt
00000000003915c4	bl	0x88943c ; symbol stub for: _atoi
00000000003915c8	strh	w0, [x19, #0x36]
00000000003915cc	b	0x391608
00000000003915d0	mov	x0, x19
00000000003915d4	ldp	x29, x30, [sp, #0x10]
00000000003915d8	ldp	x20, x19, [sp], #0x20
00000000003915dc	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003915e0	mov	x0, x2
00000000003915e4	bl	__Z18StringToCDXPoint2DRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003915e8	str	x0, [x19, #0x38]
00000000003915ec	b	0x391608
00000000003915f0	ldrsb	w8, [x2, #0x17]
00000000003915f4	ldr	x9, [x2]
00000000003915f8	cmp	w8, #0x0
00000000003915fc	csel	x0, x9, x2, lt
0000000000391600	bl	0x88943c ; symbol stub for: _atoi
0000000000391604	strh	w0, [x19, #0x34]
0000000000391608	ldp	x29, x30, [sp, #0x10]
000000000039160c	ldp	x20, x19, [sp], #0x20
0000000000391610	ret
```

### `CDXTemplateGrid::Clone() const`

- **符号原名**：`__ZNK15CDXTemplateGrid5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000003913b0	stp	x20, x19, [sp, #-0x20]!
00000000003913b4	stp	x29, x30, [sp, #0x10]
00000000003913b8	add	x29, sp, #0x10
00000000003913bc	mov	x19, x0
00000000003913c0	mov	w0, #0x40
00000000003913c4	bl	0x889298 ; symbol stub for: __Znwm
00000000003913c8	mov	x20, x0
00000000003913cc	mov	x1, x19
00000000003913d0	bl	__ZN9CDXObjectC2ERKS_
00000000003913d4	adrp	x8, 1590 ; 0x9c7000
00000000003913d8	add	x8, x8, #0x828
00000000003913dc	str	x8, [x20]
00000000003913e0	ldp	w8, w9, [x19, #0x30]
00000000003913e4	stp	w8, w9, [x20, #0x30]
00000000003913e8	ldr	x8, [x19, #0x38]
00000000003913ec	str	x8, [x20, #0x38]
00000000003913f0	mov	x0, x20
00000000003913f4	ldp	x29, x30, [sp, #0x10]
00000000003913f8	ldp	x20, x19, [sp], #0x20
00000000003913fc	ret
0000000000391400	mov	x19, x0
0000000000391404	mov	x0, x20
0000000000391408	bl	0x889280 ; symbol stub for: __ZdlPv
000000000039140c	mov	x0, x19
0000000000391410	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXTemplateGrid::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK15CDXTemplateGrid17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000391614	stp	x20, x19, [sp, #-0x20]!
0000000000391618	stp	x29, x30, [sp, #0x10]
000000000039161c	add	x29, sp, #0x10
0000000000391620	mov	x19, x1
0000000000391624	mov	x20, x0
0000000000391628	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
000000000039162c	ldr	w2, [x20, #0x30]
0000000000391630	mov	x0, x19
0000000000391634	mov	w1, #0x1000
0000000000391638	bl	__ZN11CDXDataSink12PutAttributeEti
000000000039163c	ldrsh	w2, [x20, #0x34]
0000000000391640	mov	x0, x19
0000000000391644	mov	w1, #0x1001
0000000000391648	bl	__ZN11CDXDataSink12PutAttributeEts
000000000039164c	ldrsh	w2, [x20, #0x36]
0000000000391650	mov	x0, x19
0000000000391654	mov	w1, #0x1002
0000000000391658	bl	__ZN11CDXDataSink12PutAttributeEts
000000000039165c	add	x2, x20, #0x38
0000000000391660	mov	x0, x19
0000000000391664	mov	w1, #0x202
0000000000391668	ldp	x29, x30, [sp, #0x10]
000000000039166c	ldp	x20, x19, [sp], #0x20
0000000000391670	b	__ZN11CDXDataSink12PutAttributeEtRK10CDXPoint2D
```

### `CDXTemplateGrid::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK15CDXTemplateGrid18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000391674	stp	x20, x19, [sp, #-0x20]!
0000000000391678	stp	x29, x30, [sp, #0x10]
000000000039167c	add	x29, sp, #0x10
0000000000391680	mov	x19, x1
0000000000391684	mov	x20, x0
0000000000391688	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
000000000039168c	add	x2, x20, #0x30
0000000000391690	mov	x0, x19
0000000000391694	mov	w1, #0x1000
0000000000391698	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
000000000039169c	add	x2, x20, #0x34
00000000003916a0	mov	x0, x19
00000000003916a4	mov	w1, #0x1001
00000000003916a8	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000003916ac	add	x2, x20, #0x36
00000000003916b0	mov	x0, x19
00000000003916b4	mov	w1, #0x1002
00000000003916b8	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
00000000003916bc	add	x2, x20, #0x38
00000000003916c0	mov	x0, x19
00000000003916c4	mov	w1, #0x202
00000000003916c8	ldp	x29, x30, [sp, #0x10]
00000000003916cc	ldp	x20, x19, [sp], #0x20
00000000003916d0	b	__Z17CDXMLPutAttributeI10CDXPoint2DEvR11XMLDataSinktRKT_
```

### `CDXTemplateGrid::CDXTemplateGrid(CDXTemplateGrid const&)`

- **符号原名**：`__ZN15CDXTemplateGridC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000039130c	stp	x20, x19, [sp, #-0x20]!
0000000000391310	stp	x29, x30, [sp, #0x10]
0000000000391314	add	x29, sp, #0x10
0000000000391318	mov	x19, x1
000000000039131c	bl	__ZN9CDXObjectC2ERKS_
0000000000391320	adrp	x8, 1590 ; 0x9c7000
0000000000391324	add	x8, x8, #0x828
0000000000391328	str	x8, [x0]
000000000039132c	ldr	w8, [x19, #0x30]
0000000000391330	str	w8, [x0, #0x30]
0000000000391334	ldr	w8, [x19, #0x34]
0000000000391338	str	w8, [x0, #0x34]
000000000039133c	ldr	x8, [x19, #0x38]
0000000000391340	str	x8, [x0, #0x38]
0000000000391344	ldp	x29, x30, [sp, #0x10]
0000000000391348	ldp	x20, x19, [sp], #0x20
000000000039134c	ret
```

### `CDXTemplateGrid::CDXTemplateGrid(CDXTemplateGrid const&)`

- **符号原名**：`__ZN15CDXTemplateGridC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000391350	stp	x20, x19, [sp, #-0x20]!
0000000000391354	stp	x29, x30, [sp, #0x10]
0000000000391358	add	x29, sp, #0x10
000000000039135c	mov	x19, x1
0000000000391360	bl	__ZN9CDXObjectC2ERKS_
0000000000391364	adrp	x8, 1590 ; 0x9c7000
0000000000391368	add	x8, x8, #0x828
000000000039136c	str	x8, [x0]
0000000000391370	ldr	w8, [x19, #0x30]
0000000000391374	str	w8, [x0, #0x30]
0000000000391378	ldr	w8, [x19, #0x34]
000000000039137c	str	w8, [x0, #0x34]
0000000000391380	ldr	x8, [x19, #0x38]
0000000000391384	str	x8, [x0, #0x38]
0000000000391388	ldp	x29, x30, [sp, #0x10]
000000000039138c	ldp	x20, x19, [sp], #0x20
0000000000391390	ret
```

### `CDXTemplateGrid::CDXTemplateGrid(int)`

- **符号原名**：`__ZN15CDXTemplateGridC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000003912b4	stp	x29, x30, [sp, #-0x10]!
00000000003912b8	mov	x29, sp
00000000003912bc	mov	x2, x1
00000000003912c0	mov	w1, #0x800b
00000000003912c4	bl	__ZN9CDXObjectC2Eti
00000000003912c8	adrp	x8, 1590 ; 0x9c7000
00000000003912cc	add	x8, x8, #0x828
00000000003912d0	str	x8, [x0]
00000000003912d4	stp	xzr, xzr, [x0, #0x30]
00000000003912d8	ldp	x29, x30, [sp], #0x10
00000000003912dc	ret
```

### `CDXTemplateGrid::CDXTemplateGrid(int)`

- **符号原名**：`__ZN15CDXTemplateGridC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000003912e0	stp	x29, x30, [sp, #-0x10]!
00000000003912e4	mov	x29, sp
00000000003912e8	mov	x2, x1
00000000003912ec	mov	w1, #0x800b
00000000003912f0	bl	__ZN9CDXObjectC2Eti
00000000003912f4	adrp	x8, 1590 ; 0x9c7000
00000000003912f8	add	x8, x8, #0x828
00000000003912fc	str	x8, [x0]
0000000000391300	stp	xzr, xzr, [x0, #0x30]
0000000000391304	ldp	x29, x30, [sp], #0x10
0000000000391308	ret
```

### `CDXTemplateGrid::~CDXTemplateGrid()`

- **符号原名**：`__ZN15CDXTemplateGridD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000039139c	stp	x29, x30, [sp, #-0x10]!
00000000003913a0	mov	x29, sp
00000000003913a4	bl	__ZN9CDXObjectD2Ev
00000000003913a8	ldp	x29, x30, [sp], #0x10
00000000003913ac	b	0x889280 ; symbol stub for: __ZdlPv
```

