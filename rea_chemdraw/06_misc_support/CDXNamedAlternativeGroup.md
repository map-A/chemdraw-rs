# 类反汇编规范：`CDXNamedAlternativeGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXNamedAlternativeGroup::CDXNamedAlternativeGroup(int)` | 14 | Medium |
| `CDXNamedAlternativeGroup::CDXNamedAlternativeGroup(int)` | 14 | Medium |
| `CDXNamedAlternativeGroup::CDXNamedAlternativeGroup(CDXNamedAlternativeGroup const&)` | 21 | Medium |
| `CDXNamedAlternativeGroup::CDXNamedAlternativeGroup(CDXNamedAlternativeGroup const&)` | 21 | Medium |
| `CDXNamedAlternativeGroup::~CDXNamedAlternativeGroup()` | 1 | Trivial/Inline |
| `CDXNamedAlternativeGroup::~CDXNamedAlternativeGroup()` | 1 | Trivial/Inline |
| `CDXNamedAlternativeGroup::~CDXNamedAlternativeGroup()` | 5 | Medium |
| `CDXNamedAlternativeGroup::Clone() const` | 31 | Medium |
| `CDXNamedAlternativeGroup::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXNamedAlternativeGroup::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 110 | Complex |
| `CDXNamedAlternativeGroup::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `CDXNamedAlternativeGroup::WriteAttributesTo(CDXDataSink&) const` | 29 | Medium |
| `CDXNamedAlternativeGroup::XMLWriteAttributes(XMLDataSink&) const` | 29 | Medium |
| `CDXNamedAlternativeGroup::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXNamedAlternativeGroup::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN24CDXNamedAlternativeGroup14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
000000000063d00c	stp	x24, x23, [sp, #-0x40]!
000000000063d010	stp	x22, x21, [sp, #0x10]
000000000063d014	stp	x20, x19, [sp, #0x20]
000000000063d018	stp	x29, x30, [sp, #0x30]
000000000063d01c	add	x29, sp, #0x30
000000000063d020	mov	x20, x1
000000000063d024	mov	x19, x0
000000000063d028	cmp	w2, #0xb02
000000000063d02c	b.eq	0x63d094
000000000063d030	cmp	w2, #0xb01
000000000063d034	b.eq	0x63d0a8
000000000063d038	cmp	w2, #0xb00
000000000063d03c	b.ne	0x63d10c
000000000063d040	cmp	x3, #0x10
000000000063d044	b.ne	0x63d160
000000000063d048	mov	x0, x20
000000000063d04c	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000063d050	mov	x21, x0
000000000063d054	mov	x0, x20
000000000063d058	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000063d05c	mov	x22, x0
000000000063d060	mov	x0, x20
000000000063d064	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000063d068	mov	x23, x0
000000000063d06c	mov	x0, x20
000000000063d070	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000063d074	ldrh	w8, [x19, #0x15a]
000000000063d078	orr	w8, w8, #0x1
000000000063d07c	strh	w8, [x19, #0x15a]
000000000063d080	str	w21, [x19, #0x138]
000000000063d084	str	w22, [x19, #0x13c]
000000000063d088	str	w23, [x19, #0x140]
000000000063d08c	str	w0, [x19, #0x144]
000000000063d090	b	0x63d0f8
000000000063d094	mov	x0, x20
000000000063d098	mov	x1, x3
000000000063d09c	bl	__ZN13CDXDataSource7GetUINTEm
000000000063d0a0	strh	w0, [x19, #0x158]
000000000063d0a4	b	0x63d0f8
000000000063d0a8	cmp	x3, #0x10
000000000063d0ac	b.ne	0x63d128
000000000063d0b0	mov	x0, x20
000000000063d0b4	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000063d0b8	mov	x21, x0
000000000063d0bc	mov	x0, x20
000000000063d0c0	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000063d0c4	mov	x22, x0
000000000063d0c8	mov	x0, x20
000000000063d0cc	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000063d0d0	mov	x23, x0
000000000063d0d4	mov	x0, x20
000000000063d0d8	bl	__ZN13CDXDataSource9GetUINT32Ev
000000000063d0dc	ldrh	w8, [x19, #0x15a]
000000000063d0e0	orr	w8, w8, #0x2
000000000063d0e4	strh	w8, [x19, #0x15a]
000000000063d0e8	str	w21, [x19, #0x148]
000000000063d0ec	str	w22, [x19, #0x14c]
000000000063d0f0	str	w23, [x19, #0x150]
000000000063d0f4	str	w0, [x19, #0x154]
000000000063d0f8	ldp	x29, x30, [sp, #0x30]
000000000063d0fc	ldp	x20, x19, [sp, #0x20]
000000000063d100	ldp	x22, x21, [sp, #0x10]
000000000063d104	ldp	x24, x23, [sp], #0x40
000000000063d108	ret
000000000063d10c	mov	x0, x19
000000000063d110	mov	x1, x20
000000000063d114	ldp	x29, x30, [sp, #0x30]
000000000063d118	ldp	x20, x19, [sp, #0x20]
000000000063d11c	ldp	x22, x21, [sp, #0x10]
000000000063d120	ldp	x24, x23, [sp], #0x40
000000000063d124	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
000000000063d128	mov	w0, #0x28
000000000063d12c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000063d130	mov	x20, x0
000000000063d134	ldr	w21, [x19, #0x8]
000000000063d138	ldr	x8, [x19]
000000000063d13c	ldr	x8, [x8, #0x60]
000000000063d140	mov	x0, x19
000000000063d144	blr	x8
000000000063d148	mov	x2, x0
000000000063d14c	mov	x0, x20
000000000063d150	mov	x1, x21
000000000063d154	mov	w3, #0xb01
000000000063d158	bl	__ZN17invalid_cdx_errorC1Eitt
000000000063d15c	b	0x63d194
000000000063d160	mov	w0, #0x28
000000000063d164	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000063d168	mov	x20, x0
000000000063d16c	ldr	w21, [x19, #0x8]
000000000063d170	ldr	x8, [x19]
000000000063d174	ldr	x8, [x8, #0x60]
000000000063d178	mov	x0, x19
000000000063d17c	blr	x8
000000000063d180	mov	x2, x0
000000000063d184	mov	x0, x20
000000000063d188	mov	x1, x21
000000000063d18c	mov	w3, #0xb00
000000000063d190	bl	__ZN17invalid_cdx_errorC1Eitt
000000000063d194	adrp	x1, 873 ; 0x9a6000
000000000063d198	add	x1, x1, #0x310
000000000063d19c	adrp	x2, -1518 ; 0x4f000
000000000063d1a0	add	x2, x2, #0xbe4
000000000063d1a4	mov	x0, x20
000000000063d1a8	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000063d1ac	b	0x63d1b0
000000000063d1b0	mov	x19, x0
000000000063d1b4	mov	x0, x20
000000000063d1b8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000063d1bc	mov	x0, x19
000000000063d1c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXNamedAlternativeGroup::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN24CDXNamedAlternativeGroup17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000063d1c4	stp	x20, x19, [sp, #-0x20]!
000000000063d1c8	stp	x29, x30, [sp, #0x10]
000000000063d1cc	add	x29, sp, #0x10
000000000063d1d0	mov	x19, x0
000000000063d1d4	cmp	w1, #0xb02
000000000063d1d8	b.eq	0x63d208
000000000063d1dc	cmp	w1, #0xb01
000000000063d1e0	b.eq	0x63d224
000000000063d1e4	cmp	w1, #0xb00
000000000063d1e8	b.ne	0x63d248
000000000063d1ec	mov	x0, x2
000000000063d1f0	bl	__Z20StringToCDXRectangleRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000063d1f4	ldrh	w8, [x19, #0x15a]
000000000063d1f8	orr	w8, w8, #0x1
000000000063d1fc	strh	w8, [x19, #0x15a]
000000000063d200	stp	x0, x1, [x19, #0x138]
000000000063d204	b	0x63d23c
000000000063d208	ldrsb	w8, [x2, #0x17]
000000000063d20c	ldr	x9, [x2]
000000000063d210	cmp	w8, #0x0
000000000063d214	csel	x0, x9, x2, lt
000000000063d218	bl	0x88943c ; symbol stub for: _atoi
000000000063d21c	strh	w0, [x19, #0x158]
000000000063d220	b	0x63d23c
000000000063d224	mov	x0, x2
000000000063d228	bl	__Z20StringToCDXRectangleRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000063d22c	ldrh	w8, [x19, #0x15a]
000000000063d230	orr	w8, w8, #0x2
000000000063d234	strh	w8, [x19, #0x15a]
000000000063d238	stp	x0, x1, [x19, #0x148]
000000000063d23c	ldp	x29, x30, [sp, #0x10]
000000000063d240	ldp	x20, x19, [sp], #0x20
000000000063d244	ret
000000000063d248	mov	x0, x19
000000000063d24c	ldp	x29, x30, [sp, #0x10]
000000000063d250	ldp	x20, x19, [sp], #0x20
000000000063d254	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXNamedAlternativeGroup::Clone() const`

- **符号原名**：`__ZNK24CDXNamedAlternativeGroup5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000063cf80	stp	x20, x19, [sp, #-0x20]!
000000000063cf84	stp	x29, x30, [sp, #0x10]
000000000063cf88	add	x29, sp, #0x10
000000000063cf8c	mov	x19, x0
000000000063cf90	mov	w0, #0x160
000000000063cf94	bl	0x889298 ; symbol stub for: __Znwm
000000000063cf98	mov	x20, x0
000000000063cf9c	mov	x1, x19
000000000063cfa0	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000063cfa4	adrp	x8, 914 ; 0x9ce000
000000000063cfa8	add	x8, x8, #0xa18
000000000063cfac	str	x8, [x20]
000000000063cfb0	add	x8, x20, #0x138
000000000063cfb4	add	x9, x19, #0x138
000000000063cfb8	ldr	q0, [x9]
000000000063cfbc	str	q0, [x8]
000000000063cfc0	add	x8, x20, #0x148
000000000063cfc4	add	x9, x19, #0x148
000000000063cfc8	ldr	q0, [x9]
000000000063cfcc	str	q0, [x8]
000000000063cfd0	ldr	w8, [x19, #0x158]
000000000063cfd4	str	w8, [x20, #0x158]
000000000063cfd8	mov	x0, x20
000000000063cfdc	ldp	x29, x30, [sp, #0x10]
000000000063cfe0	ldp	x20, x19, [sp], #0x20
000000000063cfe4	ret
000000000063cfe8	mov	x19, x0
000000000063cfec	mov	x0, x20
000000000063cff0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063cff4	mov	x0, x19
000000000063cff8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXNamedAlternativeGroup::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK24CDXNamedAlternativeGroup17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000063d258	stp	x20, x19, [sp, #-0x20]!
000000000063d25c	stp	x29, x30, [sp, #0x10]
000000000063d260	add	x29, sp, #0x10
000000000063d264	mov	x19, x1
000000000063d268	mov	x20, x0
000000000063d26c	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
000000000063d270	ldrh	w8, [x20, #0x15a]
000000000063d274	tbz	w8, #0x0, 0x63d28c
000000000063d278	add	x2, x20, #0x138
000000000063d27c	mov	x0, x19
000000000063d280	mov	w1, #0xb00
000000000063d284	bl	__ZN11CDXDataSink12PutAttributeEtRK12CDXRectangle
000000000063d288	ldrh	w8, [x20, #0x15a]
000000000063d28c	tbz	w8, #0x1, 0x63d2a0
000000000063d290	add	x2, x20, #0x148
000000000063d294	mov	x0, x19
000000000063d298	mov	w1, #0xb01
000000000063d29c	bl	__ZN11CDXDataSink12PutAttributeEtRK12CDXRectangle
000000000063d2a0	ldrh	w8, [x20, #0x158]
000000000063d2a4	cbz	w8, 0x63d2c0
000000000063d2a8	sxth	w2, w8
000000000063d2ac	mov	x0, x19
000000000063d2b0	mov	w1, #0xb02
000000000063d2b4	ldp	x29, x30, [sp, #0x10]
000000000063d2b8	ldp	x20, x19, [sp], #0x20
000000000063d2bc	b	__ZN11CDXDataSink12PutAttributeEts
000000000063d2c0	ldp	x29, x30, [sp, #0x10]
000000000063d2c4	ldp	x20, x19, [sp], #0x20
000000000063d2c8	ret
```

### `CDXNamedAlternativeGroup::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK24CDXNamedAlternativeGroup18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000063d2cc	stp	x20, x19, [sp, #-0x20]!
000000000063d2d0	stp	x29, x30, [sp, #0x10]
000000000063d2d4	add	x29, sp, #0x10
000000000063d2d8	mov	x19, x1
000000000063d2dc	mov	x20, x0
000000000063d2e0	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
000000000063d2e4	ldrh	w8, [x20, #0x15a]
000000000063d2e8	tbz	w8, #0x0, 0x63d300
000000000063d2ec	add	x2, x20, #0x138
000000000063d2f0	mov	x0, x19
000000000063d2f4	mov	w1, #0xb00
000000000063d2f8	bl	__Z17CDXMLPutAttributeI12CDXRectangleEvR11XMLDataSinktRKT_
000000000063d2fc	ldrh	w8, [x20, #0x15a]
000000000063d300	tbz	w8, #0x1, 0x63d314
000000000063d304	add	x2, x20, #0x148
000000000063d308	mov	x0, x19
000000000063d30c	mov	w1, #0xb01
000000000063d310	bl	__Z17CDXMLPutAttributeI12CDXRectangleEvR11XMLDataSinktRKT_
000000000063d314	ldrh	w8, [x20, #0x158]
000000000063d318	cbz	w8, 0x63d334
000000000063d31c	add	x2, x20, #0x158
000000000063d320	mov	x0, x19
000000000063d324	mov	w1, #0xb02
000000000063d328	ldp	x29, x30, [sp, #0x10]
000000000063d32c	ldp	x20, x19, [sp], #0x20
000000000063d330	b	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
000000000063d334	ldp	x29, x30, [sp, #0x10]
000000000063d338	ldp	x20, x19, [sp], #0x20
000000000063d33c	ret
```

### `CDXNamedAlternativeGroup::CDXNamedAlternativeGroup(CDXNamedAlternativeGroup const&)`

- **符号原名**：`__ZN24CDXNamedAlternativeGroupC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000063cebc	stp	x20, x19, [sp, #-0x20]!
000000000063cec0	stp	x29, x30, [sp, #0x10]
000000000063cec4	add	x29, sp, #0x10
000000000063cec8	mov	x19, x1
000000000063cecc	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000063ced0	adrp	x8, 914 ; 0x9ce000
000000000063ced4	add	x8, x8, #0xa18
000000000063ced8	str	x8, [x0]
000000000063cedc	add	x8, x0, #0x138
000000000063cee0	add	x9, x19, #0x138
000000000063cee4	ldr	q0, [x9]
000000000063cee8	str	q0, [x8]
000000000063ceec	add	x8, x0, #0x148
000000000063cef0	add	x9, x19, #0x148
000000000063cef4	ldr	q0, [x9]
000000000063cef8	str	q0, [x8]
000000000063cefc	ldr	w8, [x19, #0x158]
000000000063cf00	str	w8, [x0, #0x158]
000000000063cf04	ldp	x29, x30, [sp, #0x10]
000000000063cf08	ldp	x20, x19, [sp], #0x20
000000000063cf0c	ret
```

### `CDXNamedAlternativeGroup::CDXNamedAlternativeGroup(CDXNamedAlternativeGroup const&)`

- **符号原名**：`__ZN24CDXNamedAlternativeGroupC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000063cf10	stp	x20, x19, [sp, #-0x20]!
000000000063cf14	stp	x29, x30, [sp, #0x10]
000000000063cf18	add	x29, sp, #0x10
000000000063cf1c	mov	x19, x1
000000000063cf20	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000063cf24	adrp	x8, 914 ; 0x9ce000
000000000063cf28	add	x8, x8, #0xa18
000000000063cf2c	str	x8, [x0]
000000000063cf30	add	x8, x0, #0x138
000000000063cf34	add	x9, x19, #0x138
000000000063cf38	ldr	q0, [x9]
000000000063cf3c	str	q0, [x8]
000000000063cf40	add	x8, x0, #0x148
000000000063cf44	add	x9, x19, #0x148
000000000063cf48	ldr	q0, [x9]
000000000063cf4c	str	q0, [x8]
000000000063cf50	ldr	w8, [x19, #0x158]
000000000063cf54	str	w8, [x0, #0x158]
000000000063cf58	ldp	x29, x30, [sp, #0x10]
000000000063cf5c	ldp	x20, x19, [sp], #0x20
000000000063cf60	ret
```

### `CDXNamedAlternativeGroup::CDXNamedAlternativeGroup(int)`

- **符号原名**：`__ZN24CDXNamedAlternativeGroupC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000063ce4c	stp	x29, x30, [sp, #-0x10]!
000000000063ce50	mov	x29, sp
000000000063ce54	mov	x2, x1
000000000063ce58	mov	w1, #0x800a
000000000063ce5c	bl	__ZN16CDXGraphicObjectC2Eti
000000000063ce60	adrp	x8, 914 ; 0x9ce000
000000000063ce64	add	x8, x8, #0xa18
000000000063ce68	str	x8, [x0]
000000000063ce6c	add	x8, x0, #0x138
000000000063ce70	movi.2d	v0, #0000000000000000
000000000063ce74	stp	q0, q0, [x8]
000000000063ce78	str	wzr, [x0, #0x158]
000000000063ce7c	ldp	x29, x30, [sp], #0x10
000000000063ce80	ret
```

### `CDXNamedAlternativeGroup::CDXNamedAlternativeGroup(int)`

- **符号原名**：`__ZN24CDXNamedAlternativeGroupC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000063ce84	stp	x29, x30, [sp, #-0x10]!
000000000063ce88	mov	x29, sp
000000000063ce8c	mov	x2, x1
000000000063ce90	mov	w1, #0x800a
000000000063ce94	bl	__ZN16CDXGraphicObjectC2Eti
000000000063ce98	adrp	x8, 914 ; 0x9ce000
000000000063ce9c	add	x8, x8, #0xa18
000000000063cea0	str	x8, [x0]
000000000063cea4	add	x8, x0, #0x138
000000000063cea8	movi.2d	v0, #0000000000000000
000000000063ceac	stp	q0, q0, [x8]
000000000063ceb0	str	wzr, [x0, #0x158]
000000000063ceb4	ldp	x29, x30, [sp], #0x10
000000000063ceb8	ret
```

### `CDXNamedAlternativeGroup::~CDXNamedAlternativeGroup()`

- **符号原名**：`__ZN24CDXNamedAlternativeGroupD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000063cf6c	stp	x29, x30, [sp, #-0x10]!
000000000063cf70	mov	x29, sp
000000000063cf74	bl	__ZN16CDXGraphicObjectD2Ev
000000000063cf78	ldp	x29, x30, [sp], #0x10
000000000063cf7c	b	0x889280 ; symbol stub for: __ZdlPv
```

