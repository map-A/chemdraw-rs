# 类反汇编规范：`CDXSplitter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXSplitter::CDXSplitter(int)` | 12 | Medium |
| `CDXSplitter::CDXSplitter(int)` | 12 | Medium |
| `CDXSplitter::CDXSplitter(CDXSplitter const&)` | 15 | Medium |
| `CDXSplitter::CDXSplitter(CDXSplitter const&)` | 15 | Medium |
| `CDXSplitter::Clone() const` | 25 | Medium |
| `CDXSplitter::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXSplitter::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 67 | Complex |
| `CDXSplitter::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 25 | Medium |
| `CDXSplitter::WriteAttributesTo(CDXDataSink&) const` | 21 | Medium |
| `CDXSplitter::XMLWriteAttributes(XMLDataSink&) const` | 21 | Medium |
| `CDXSplitter::~CDXSplitter()` | 1 | Trivial/Inline |
| `CDXSplitter::~CDXSplitter()` | 5 | Medium |
| `CDXSplitter::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXSplitter::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN11CDXSplitter14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000003eff30	sub	sp, sp, #0x40
00000000003eff34	stp	x22, x21, [sp, #0x10]
00000000003eff38	stp	x20, x19, [sp, #0x20]
00000000003eff3c	stp	x29, x30, [sp, #0x30]
00000000003eff40	add	x29, sp, #0x30
00000000003eff44	mov	x20, x1
00000000003eff48	mov	x19, x0
00000000003eff4c	mov	w8, #0x1ff1
00000000003eff50	cmp	w2, w8
00000000003eff54	b.eq	0x3eff8c
00000000003eff58	cmp	w2, #0x200
00000000003eff5c	b.ne	0x3effc0
00000000003eff60	cmp	x3, #0x8
00000000003eff64	b.ne	0x3effdc
00000000003eff68	mov	x0, x20
00000000003eff6c	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000003eff70	mov	x21, x0
00000000003eff74	mov	x0, x20
00000000003eff78	bl	__ZN13CDXDataSource9GetUINT32Ev
00000000003eff7c	mov	w8, w0
00000000003eff80	bfi	x8, x21, #32, #32
00000000003eff84	str	x8, [x19, #0x30]
00000000003eff88	b	0x3effac
00000000003eff8c	ldr	x8, [x20]
00000000003eff90	ldr	x8, [x8, #0x10]
00000000003eff94	add	x1, sp, #0xf
00000000003eff98	mov	x0, x20
00000000003eff9c	mov	w2, #0x1
00000000003effa0	blr	x8
00000000003effa4	ldrb	w8, [sp, #0xf]
00000000003effa8	str	w8, [x19, #0x38]
00000000003effac	ldp	x29, x30, [sp, #0x30]
00000000003effb0	ldp	x20, x19, [sp, #0x20]
00000000003effb4	ldp	x22, x21, [sp, #0x10]
00000000003effb8	add	sp, sp, #0x40
00000000003effbc	ret
00000000003effc0	mov	x0, x19
00000000003effc4	mov	x1, x20
00000000003effc8	ldp	x29, x30, [sp, #0x30]
00000000003effcc	ldp	x20, x19, [sp, #0x20]
00000000003effd0	ldp	x22, x21, [sp, #0x10]
00000000003effd4	add	sp, sp, #0x40
00000000003effd8	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
00000000003effdc	mov	w0, #0x28
00000000003effe0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003effe4	mov	x20, x0
00000000003effe8	ldr	w21, [x19, #0x8]
00000000003effec	ldr	x8, [x19]
00000000003efff0	ldr	x8, [x8, #0x60]
00000000003efff4	mov	x0, x19
00000000003efff8	blr	x8
00000000003efffc	mov	x2, x0
00000000003f0000	mov	x0, x20
00000000003f0004	mov	x1, x21
00000000003f0008	mov	w3, #0x200
00000000003f000c	bl	__ZN17invalid_cdx_errorC1Eitt
00000000003f0010	adrp	x1, 1462 ; 0x9a6000
00000000003f0014	add	x1, x1, #0x310
00000000003f0018	adrp	x2, -929 ; 0x4f000
00000000003f001c	add	x2, x2, #0xbe4
00000000003f0020	mov	x0, x20
00000000003f0024	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003f0028	mov	x19, x0
00000000003f002c	mov	x0, x20
00000000003f0030	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003f0034	mov	x0, x19
00000000003f0038	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSplitter::Clone() const`

- **符号原名**：`__ZNK11CDXSplitter5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000003efebc	stp	x20, x19, [sp, #-0x20]!
00000000003efec0	stp	x29, x30, [sp, #0x10]
00000000003efec4	add	x29, sp, #0x10
00000000003efec8	mov	x19, x0
00000000003efecc	mov	w0, #0x40
00000000003efed0	bl	0x889298 ; symbol stub for: __Znwm
00000000003efed4	mov	x20, x0
00000000003efed8	mov	x1, x19
00000000003efedc	bl	__ZN9CDXObjectC2ERKS_
00000000003efee0	adrp	x8, 1497 ; 0x9c8000
00000000003efee4	add	x8, x8, #0xca0
00000000003efee8	str	x8, [x20]
00000000003efeec	ldr	x8, [x19, #0x30]
00000000003efef0	str	x8, [x20, #0x30]
00000000003efef4	ldr	w8, [x19, #0x38]
00000000003efef8	str	w8, [x20, #0x38]
00000000003efefc	mov	x0, x20
00000000003eff00	ldp	x29, x30, [sp, #0x10]
00000000003eff04	ldp	x20, x19, [sp], #0x20
00000000003eff08	ret
00000000003eff0c	mov	x19, x0
00000000003eff10	mov	x0, x20
00000000003eff14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003eff18	mov	x0, x19
00000000003eff1c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXSplitter::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11CDXSplitter17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000003f003c	stp	x20, x19, [sp, #-0x20]!
00000000003f0040	stp	x29, x30, [sp, #0x10]
00000000003f0044	add	x29, sp, #0x10
00000000003f0048	mov	x19, x0
00000000003f004c	mov	w8, #0x1ff1
00000000003f0050	cmp	w1, w8
00000000003f0054	b.eq	0x3f0070
00000000003f0058	cmp	w1, #0x200
00000000003f005c	b.ne	0x3f0090
00000000003f0060	mov	x0, x2
00000000003f0064	bl	__Z18StringToCDXPoint2DRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000003f0068	str	x0, [x19, #0x30]
00000000003f006c	b	0x3f0084
00000000003f0070	adrp	x0, 1524 ; 0x9e4000
00000000003f0074	add	x0, x0, #0x8b0
00000000003f0078	mov	x1, x2
00000000003f007c	bl	__ZN10XMLPutEnumI17CDXPageDefinitionE6lookupERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000003f0080	str	w0, [x19, #0x38]
00000000003f0084	ldp	x29, x30, [sp, #0x10]
00000000003f0088	ldp	x20, x19, [sp], #0x20
00000000003f008c	ret
00000000003f0090	mov	x0, x19
00000000003f0094	ldp	x29, x30, [sp, #0x10]
00000000003f0098	ldp	x20, x19, [sp], #0x20
00000000003f009c	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXSplitter::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK11CDXSplitter17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003f00a0	stp	x20, x19, [sp, #-0x20]!
00000000003f00a4	stp	x29, x30, [sp, #0x10]
00000000003f00a8	add	x29, sp, #0x10
00000000003f00ac	mov	x19, x1
00000000003f00b0	mov	x20, x0
00000000003f00b4	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
00000000003f00b8	add	x2, x20, #0x30
00000000003f00bc	mov	x0, x19
00000000003f00c0	mov	w1, #0x200
00000000003f00c4	bl	__ZN11CDXDataSink12PutAttributeEtRK10CDXPoint2D
00000000003f00c8	ldr	w8, [x20, #0x38]
00000000003f00cc	cbz	w8, 0x3f00e8
00000000003f00d0	and	w2, w8, #0xff
00000000003f00d4	mov	x0, x19
00000000003f00d8	mov	w1, #0x1ff1
00000000003f00dc	ldp	x29, x30, [sp, #0x10]
00000000003f00e0	ldp	x20, x19, [sp], #0x20
00000000003f00e4	b	__ZN11CDXDataSink12PutAttributeEth
00000000003f00e8	ldp	x29, x30, [sp, #0x10]
00000000003f00ec	ldp	x20, x19, [sp], #0x20
00000000003f00f0	ret
```

### `CDXSplitter::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK11CDXSplitter18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003f00f4	stp	x20, x19, [sp, #-0x20]!
00000000003f00f8	stp	x29, x30, [sp, #0x10]
00000000003f00fc	add	x29, sp, #0x10
00000000003f0100	mov	x20, x1
00000000003f0104	mov	x19, x0
00000000003f0108	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
00000000003f010c	add	x2, x19, #0x30
00000000003f0110	mov	x0, x20
00000000003f0114	mov	w1, #0x200
00000000003f0118	bl	__Z17CDXMLPutAttributeI10CDXPoint2DEvR11XMLDataSinktRKT_
00000000003f011c	ldr	w8, [x19, #0x38]!
00000000003f0120	cbz	w8, 0x3f013c
00000000003f0124	mov	x0, x20
00000000003f0128	mov	w1, #0x1ff1
00000000003f012c	mov	x2, x19
00000000003f0130	ldp	x29, x30, [sp, #0x10]
00000000003f0134	ldp	x20, x19, [sp], #0x20
00000000003f0138	b	__Z17CDXMLPutAttributeI17CDXPageDefinitionEvR11XMLDataSinktRKT_
00000000003f013c	ldp	x29, x30, [sp, #0x10]
00000000003f0140	ldp	x20, x19, [sp], #0x20
00000000003f0144	ret
```

### `CDXSplitter::CDXSplitter(CDXSplitter const&)`

- **符号原名**：`__ZN11CDXSplitterC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003efe44	stp	x20, x19, [sp, #-0x20]!
00000000003efe48	stp	x29, x30, [sp, #0x10]
00000000003efe4c	add	x29, sp, #0x10
00000000003efe50	mov	x19, x1
00000000003efe54	bl	__ZN9CDXObjectC2ERKS_
00000000003efe58	adrp	x8, 1497 ; 0x9c8000
00000000003efe5c	add	x8, x8, #0xca0
00000000003efe60	str	x8, [x0]
00000000003efe64	ldr	x8, [x19, #0x30]
00000000003efe68	str	x8, [x0, #0x30]
00000000003efe6c	ldr	w8, [x19, #0x38]
00000000003efe70	str	w8, [x0, #0x38]
00000000003efe74	ldp	x29, x30, [sp, #0x10]
00000000003efe78	ldp	x20, x19, [sp], #0x20
00000000003efe7c	ret
```

### `CDXSplitter::CDXSplitter(CDXSplitter const&)`

- **符号原名**：`__ZN11CDXSplitterC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000003efe80	stp	x20, x19, [sp, #-0x20]!
00000000003efe84	stp	x29, x30, [sp, #0x10]
00000000003efe88	add	x29, sp, #0x10
00000000003efe8c	mov	x19, x1
00000000003efe90	bl	__ZN9CDXObjectC2ERKS_
00000000003efe94	adrp	x8, 1497 ; 0x9c8000
00000000003efe98	add	x8, x8, #0xca0
00000000003efe9c	str	x8, [x0]
00000000003efea0	ldr	x8, [x19, #0x30]
00000000003efea4	str	x8, [x0, #0x30]
00000000003efea8	ldr	w8, [x19, #0x38]
00000000003efeac	str	w8, [x0, #0x38]
00000000003efeb0	ldp	x29, x30, [sp, #0x10]
00000000003efeb4	ldp	x20, x19, [sp], #0x20
00000000003efeb8	ret
```

### `CDXSplitter::CDXSplitter(int)`

- **符号原名**：`__ZN11CDXSplitterC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003efde4	stp	x29, x30, [sp, #-0x10]!
00000000003efde8	mov	x29, sp
00000000003efdec	mov	x2, x1
00000000003efdf0	mov	w1, #0x8015
00000000003efdf4	bl	__ZN9CDXObjectC2Eti
00000000003efdf8	adrp	x8, 1497 ; 0x9c8000
00000000003efdfc	add	x8, x8, #0xca0
00000000003efe00	str	x8, [x0]
00000000003efe04	str	xzr, [x0, #0x30]
00000000003efe08	str	wzr, [x0, #0x38]
00000000003efe0c	ldp	x29, x30, [sp], #0x10
00000000003efe10	ret
```

### `CDXSplitter::CDXSplitter(int)`

- **符号原名**：`__ZN11CDXSplitterC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000003efe14	stp	x29, x30, [sp, #-0x10]!
00000000003efe18	mov	x29, sp
00000000003efe1c	mov	x2, x1
00000000003efe20	mov	w1, #0x8015
00000000003efe24	bl	__ZN9CDXObjectC2Eti
00000000003efe28	adrp	x8, 1497 ; 0x9c8000
00000000003efe2c	add	x8, x8, #0xca0
00000000003efe30	str	x8, [x0]
00000000003efe34	str	xzr, [x0, #0x30]
00000000003efe38	str	wzr, [x0, #0x38]
00000000003efe3c	ldp	x29, x30, [sp], #0x10
00000000003efe40	ret
```

### `CDXSplitter::~CDXSplitter()`

- **符号原名**：`__ZN11CDXSplitterD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003f014c	stp	x29, x30, [sp, #-0x10]!
00000000003f0150	mov	x29, sp
00000000003f0154	bl	__ZN9CDXObjectD2Ev
00000000003f0158	ldp	x29, x30, [sp], #0x10
00000000003f015c	b	0x889280 ; symbol stub for: __ZdlPv
```

