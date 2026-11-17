# 类反汇编规范：`CDXSequence`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXSequence::CDXSequence(int)` | 12 | Medium |
| `CDXSequence::CDXSequence(int)` | 12 | Medium |
| `CDXSequence::CDXSequence(CDXSequence const&)` | 29 | Medium |
| `CDXSequence::CDXSequence(CDXSequence const&)` | 1 | Trivial/Inline |
| `CDXSequence::Clone() const` | 18 | Medium |
| `CDXSequence::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXSequence::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 57 | Complex |
| `CDXSequence::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 6 | Medium |
| `CDXSequence::WriteAttributesTo(CDXDataSink&) const` | 24 | Medium |
| `CDXSequence::XMLWriteAttributes(XMLDataSink&) const` | 21 | Medium |
| `CDXSequence::~CDXSequence()` | 1 | Trivial/Inline |
| `CDXSequence::~CDXSequence()` | 5 | Medium |
| `CDXSequence::GetTag() const` | 2 | Trivial/Inline |
| `CDXSequence::~CDXSequence()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXSequence::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN11CDXSequence14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000004cab4	sub	sp, sp, #0x50
000000000004cab8	stp	x22, x21, [sp, #0x20]
000000000004cabc	stp	x20, x19, [sp, #0x30]
000000000004cac0	stp	x29, x30, [sp, #0x40]
000000000004cac4	add	x29, sp, #0x40
000000000004cac8	mov	x21, x3
000000000004cacc	mov	x20, x0
000000000004cad0	cmp	w2, #0xe00
000000000004cad4	b.ne	0x4cb30
000000000004cad8	add	x19, x20, #0x138
000000000004cadc	add	x8, sp, #0x8
000000000004cae0	mov	x0, x1
000000000004cae4	mov	x1, x21
000000000004cae8	bl	__ZN13CDXDataSource9GetStringEm
000000000004caec	ldrsb	w8, [x20, #0x14f]
000000000004caf0	tbz	w8, #0x1f, 0x4cafc
000000000004caf4	ldr	x0, [x19]
000000000004caf8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004cafc	ldur	q0, [sp, #0x8]
000000000004cb00	str	q0, [x19]
000000000004cb04	ldr	x8, [sp, #0x18]
000000000004cb08	str	x8, [x19, #0x10]
000000000004cb0c	cmp	x21, #0x2
000000000004cb10	b.lo	0x4cb84
000000000004cb14	ldrsb	w8, [x20, #0x14f]
000000000004cb18	tbnz	w8, #0x1f, 0x4cb4c
000000000004cb1c	ldrb	w9, [x20, #0x139]
000000000004cb20	cbnz	w9, 0x4cb84
000000000004cb24	and	x8, x8, #0xff
000000000004cb28	mov	x9, x19
000000000004cb2c	b	0x4cb5c
000000000004cb30	mov	x0, x20
000000000004cb34	mov	x3, x21
000000000004cb38	ldp	x29, x30, [sp, #0x40]
000000000004cb3c	ldp	x20, x19, [sp, #0x30]
000000000004cb40	ldp	x22, x21, [sp, #0x20]
000000000004cb44	add	sp, sp, #0x50
000000000004cb48	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
000000000004cb4c	ldr	x9, [x19]
000000000004cb50	ldrb	w8, [x9, #0x1]
000000000004cb54	cbnz	w8, 0x4cb84
000000000004cb58	ldr	x8, [x20, #0x140]
000000000004cb5c	ldrsb	w9, [x9]
000000000004cb60	mov	w10, #0xa
000000000004cb64	mov	w11, #0x2
000000000004cb68	madd	w9, w9, w10, w11
000000000004cb6c	cmp	w9, w8
000000000004cb70	csel	w8, w9, w8, lt
000000000004cb74	sxtw	x2, w8
000000000004cb78	mov	x0, x19
000000000004cb7c	mov	x1, #0x0
000000000004cb80	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000004cb84	ldp	x29, x30, [sp, #0x40]
000000000004cb88	ldp	x20, x19, [sp, #0x30]
000000000004cb8c	ldp	x22, x21, [sp, #0x20]
000000000004cb90	add	sp, sp, #0x50
000000000004cb94	ret
```

### `CDXSequence::CDXSequence(CDXSequence const&)`

- **符号原名**：`__ZN11CDXSequenceC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000004c9e4	stp	x20, x19, [sp, #-0x20]!
000000000004c9e8	stp	x29, x30, [sp, #0x10]
000000000004c9ec	add	x29, sp, #0x10
000000000004c9f0	mov	x20, x1
000000000004c9f4	mov	x19, x0
000000000004c9f8	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000004c9fc	adrp	x8, 2393 ; 0x9a5000
000000000004ca00	add	x8, x8, #0xf00
000000000004ca04	str	x8, [x0]
000000000004ca08	add	x0, x0, #0x138
000000000004ca0c	ldrsb	w8, [x20, #0x14f]
000000000004ca10	tbnz	w8, #0x1f, 0x4ca2c
000000000004ca14	add	x8, x20, #0x138
000000000004ca18	ldr	q0, [x8]
000000000004ca1c	ldr	x8, [x8, #0x10]
000000000004ca20	str	x8, [x0, #0x10]
000000000004ca24	str	q0, [x0]
000000000004ca28	b	0x4ca34
000000000004ca2c	ldp	x1, x2, [x20, #0x138]
000000000004ca30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000004ca34	mov	x0, x19
000000000004ca38	ldp	x29, x30, [sp, #0x10]
000000000004ca3c	ldp	x20, x19, [sp], #0x20
000000000004ca40	ret
000000000004ca44	mov	x20, x0
000000000004ca48	mov	x0, x19
000000000004ca4c	bl	__ZN16CDXGraphicObjectD2Ev
000000000004ca50	mov	x0, x20
000000000004ca54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSequence::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK11CDXSequence17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000004cbb0	stp	x20, x19, [sp, #-0x20]!
000000000004cbb4	stp	x29, x30, [sp, #0x10]
000000000004cbb8	add	x29, sp, #0x10
000000000004cbbc	mov	x19, x1
000000000004cbc0	mov	x20, x0
000000000004cbc4	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
000000000004cbc8	ldrsb	w8, [x20, #0x14f]
000000000004cbcc	tbnz	w8, #0x1f, 0x4cbfc
000000000004cbd0	and	x8, x8, #0xff
000000000004cbd4	cbz	x8, 0x4cc04
000000000004cbd8	add	x20, x20, #0x138
000000000004cbdc	mov	x0, x19
000000000004cbe0	mov	w1, #0xe00
000000000004cbe4	bl	__ZN11CDXDataSink3PutEt
000000000004cbe8	mov	x0, x19
000000000004cbec	mov	x1, x20
000000000004cbf0	ldp	x29, x30, [sp, #0x10]
000000000004cbf4	ldp	x20, x19, [sp], #0x20
000000000004cbf8	b	__Z6CDXPutR11CDXDataSinkRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000004cbfc	ldr	x8, [x20, #0x140]
000000000004cc00	cbnz	x8, 0x4cbd8
000000000004cc04	ldp	x29, x30, [sp, #0x10]
000000000004cc08	ldp	x20, x19, [sp], #0x20
000000000004cc0c	ret
```

### `CDXSequence::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK11CDXSequence18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000004cc10	stp	x20, x19, [sp, #-0x20]!
000000000004cc14	stp	x29, x30, [sp, #0x10]
000000000004cc18	add	x29, sp, #0x10
000000000004cc1c	mov	x19, x1
000000000004cc20	mov	x20, x0
000000000004cc24	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
000000000004cc28	ldrsb	w8, [x20, #0x14f]
000000000004cc2c	tbnz	w8, #0x1f, 0x4cc50
000000000004cc30	and	x8, x8, #0xff
000000000004cc34	cbz	x8, 0x4cc58
000000000004cc38	add	x2, x20, #0x138
000000000004cc3c	mov	x0, x19
000000000004cc40	mov	w1, #0xe00
000000000004cc44	ldp	x29, x30, [sp, #0x10]
000000000004cc48	ldp	x20, x19, [sp], #0x20
000000000004cc4c	b	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000004cc50	ldr	x8, [x20, #0x140]
000000000004cc54	cbnz	x8, 0x4cc38
000000000004cc58	ldp	x29, x30, [sp, #0x10]
000000000004cc5c	ldp	x20, x19, [sp], #0x20
000000000004cc60	ret
```

### `CDXSequence::Clone() const`

- **符号原名**：`__ZNK11CDXSequence5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000004ca5c	stp	x20, x19, [sp, #-0x20]!
000000000004ca60	stp	x29, x30, [sp, #0x10]
000000000004ca64	add	x29, sp, #0x10
000000000004ca68	mov	x20, x0
000000000004ca6c	mov	w0, #0x150
000000000004ca70	bl	0x889298 ; symbol stub for: __Znwm
000000000004ca74	mov	x19, x0
000000000004ca78	mov	x1, x20
000000000004ca7c	bl	__ZN11CDXSequenceC2ERKS_
000000000004ca80	mov	x0, x19
000000000004ca84	ldp	x29, x30, [sp, #0x10]
000000000004ca88	ldp	x20, x19, [sp], #0x20
000000000004ca8c	ret
000000000004ca90	mov	x20, x0
000000000004ca94	mov	x0, x19
000000000004ca98	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ca9c	mov	x0, x20
000000000004caa0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSequence::~CDXSequence()`

- **符号原名**：`__ZN11CDXSequenceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000004d434	stp	x20, x19, [sp, #-0x20]!
000000000004d438	stp	x29, x30, [sp, #0x10]
000000000004d43c	add	x29, sp, #0x10
000000000004d440	mov	x19, x0
000000000004d444	adrp	x8, 2392 ; 0x9a5000
000000000004d448	add	x8, x8, #0xf00
000000000004d44c	str	x8, [x0]
000000000004d450	ldrsb	w8, [x0, #0x14f]
000000000004d454	tbz	w8, #0x1f, 0x4d460
000000000004d458	ldr	x0, [x19, #0x138]
000000000004d45c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d460	mov	x0, x19
000000000004d464	ldp	x29, x30, [sp, #0x10]
000000000004d468	ldp	x20, x19, [sp], #0x20
000000000004d46c	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXSequence::CDXSequence(int)`

- **符号原名**：`__ZN11CDXSequenceC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000004c984	stp	x29, x30, [sp, #-0x10]!
000000000004c988	mov	x29, sp
000000000004c98c	mov	x2, x1
000000000004c990	mov	w1, #0x8013
000000000004c994	bl	__ZN16CDXGraphicObjectC2Eti
000000000004c998	adrp	x8, 2393 ; 0x9a5000
000000000004c99c	add	x8, x8, #0xf00
000000000004c9a0	str	x8, [x0]
000000000004c9a4	stp	xzr, xzr, [x0, #0x140]
000000000004c9a8	str	xzr, [x0, #0x138]
000000000004c9ac	ldp	x29, x30, [sp], #0x10
000000000004c9b0	ret
```

### `CDXSequence::CDXSequence(int)`

- **符号原名**：`__ZN11CDXSequenceC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000004c9b4	stp	x29, x30, [sp, #-0x10]!
000000000004c9b8	mov	x29, sp
000000000004c9bc	mov	x2, x1
000000000004c9c0	mov	w1, #0x8013
000000000004c9c4	bl	__ZN16CDXGraphicObjectC2Eti
000000000004c9c8	adrp	x8, 2393 ; 0x9a5000
000000000004c9cc	add	x8, x8, #0xf00
000000000004c9d0	str	x8, [x0]
000000000004c9d4	stp	xzr, xzr, [x0, #0x140]
000000000004c9d8	str	xzr, [x0, #0x138]
000000000004c9dc	ldp	x29, x30, [sp], #0x10
000000000004c9e0	ret
```

### `CDXSequence::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXSequence17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000004cb98	cmp	w1, #0xe00
000000000004cb9c	b.ne	0x4cbac
000000000004cba0	add	x0, x0, #0x138
000000000004cba4	mov	x1, x2
000000000004cba8	b	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000004cbac	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXSequence::~CDXSequence()`

- **符号原名**：`__ZN11CDXSequenceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000004d3f8	stp	x29, x30, [sp, #-0x10]!
000000000004d3fc	mov	x29, sp
000000000004d400	bl	__ZN11CDXSequenceD2Ev
000000000004d404	ldp	x29, x30, [sp], #0x10
000000000004d408	b	0x889280 ; symbol stub for: __ZdlPv
```

