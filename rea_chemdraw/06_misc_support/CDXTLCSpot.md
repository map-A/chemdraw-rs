# 类反汇编规范：`CDXTLCSpot`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXTLCSpot::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 38 | Complex |
| `CDXTLCSpot::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXTLCSpot::Clone() const` | 23 | Medium |
| `CDXTLCSpot::CDXTLCSpot(CDXTLCSpot const&)` | 13 | Medium |
| `CDXTLCSpot::CDXTLCSpot(int)` | 9 | Medium |
| `CDXTLCSpot::CDXTLCSpot(int)` | 9 | Medium |
| `CDXTLCSpot::CDXTLCSpot(CDXTLCSpot const&)` | 13 | Medium |
| `CDXTLCSpot::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 73 | Complex |
| `CDXTLCSpot::WriteAttributesTo(CDXDataSink&) const` | 28 | Medium |
| `CDXTLCSpot::XMLWriteAttributes(XMLDataSink&) const` | 27 | Medium |
| `CDXTLCSpot::~CDXTLCSpot()` | 1 | Trivial/Inline |
| `CDXTLCSpot::~CDXTLCSpot()` | 5 | Medium |
| `CDXTLCSpot::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXTLCSpot::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10CDXTLCSpot17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
0000000000333ce0	stp	x20, x19, [sp, #-0x20]!
0000000000333ce4	stp	x29, x30, [sp, #0x10]
0000000000333ce8	add	x29, sp, #0x10
0000000000333cec	mov	x19, x0
0000000000333cf0	cmp	w1, #0xab2
0000000000333cf4	b.eq	0x333d24
0000000000333cf8	cmp	w1, #0xab1
0000000000333cfc	b.eq	0x333d44
0000000000333d00	cmp	w1, #0xab0
0000000000333d04	b.ne	0x333d60
0000000000333d08	ldrsb	w8, [x2, #0x17]
0000000000333d0c	ldr	x9, [x2]
0000000000333d10	cmp	w8, #0x0
0000000000333d14	csel	x0, x9, x2, lt
0000000000333d18	bl	0x889430 ; symbol stub for: _atof
0000000000333d1c	str	d0, [x19, #0x138]
0000000000333d20	b	0x333df0
0000000000333d24	ldrsb	w8, [x2, #0x17]
0000000000333d28	tbnz	w8, #0x1f, 0x333d70
0000000000333d2c	and	w8, w8, #0xff
0000000000333d30	cmp	w8, #0x3
0000000000333d34	b.eq	0x333dc8
0000000000333d38	cmp	w8, #0x4
0000000000333d3c	b.eq	0x333dac
0000000000333d40	b	0x333dc0
0000000000333d44	ldrsb	w8, [x2, #0x17]
0000000000333d48	ldr	x9, [x2]
0000000000333d4c	cmp	w8, #0x0
0000000000333d50	csel	x0, x9, x2, lt
0000000000333d54	bl	0x88943c ; symbol stub for: _atoi
0000000000333d58	str	w0, [x19, #0x14c]
0000000000333d5c	b	0x333df0
0000000000333d60	mov	x0, x19
0000000000333d64	ldp	x29, x30, [sp, #0x10]
0000000000333d68	ldp	x20, x19, [sp], #0x20
0000000000333d6c	b	__ZN16CDXPlateItemBase17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000333d70	ldr	x8, [x2, #0x8]
0000000000333d74	cmp	x8, #0x3
0000000000333d78	b.ne	0x333da0
0000000000333d7c	ldr	x9, [x2]
0000000000333d80	ldrh	w10, [x9]
0000000000333d84	mov	w11, #0x6579
0000000000333d88	eor	w10, w10, w11
0000000000333d8c	ldrb	w9, [x9, #0x2]
0000000000333d90	mov	w11, #0x73
0000000000333d94	eor	w9, w9, w11
0000000000333d98	orr	w9, w10, w9
0000000000333d9c	cbz	w9, 0x333dfc
0000000000333da0	cmp	x8, #0x4
0000000000333da4	b.ne	0x333dc0
0000000000333da8	ldr	x2, [x2]
0000000000333dac	ldr	w8, [x2]
0000000000333db0	mov	w9, #0x7274
0000000000333db4	movk	w9, #0x6575, lsl #16
0000000000333db8	cmp	w8, w9
0000000000333dbc	b	0x333de8
0000000000333dc0	mov	w8, #0x0
0000000000333dc4	b	0x333dec
0000000000333dc8	ldrh	w8, [x2]
0000000000333dcc	mov	w9, #0x6579
0000000000333dd0	eor	w8, w8, w9
0000000000333dd4	ldrb	w9, [x2, #0x2]
0000000000333dd8	mov	w10, #0x73
0000000000333ddc	eor	w9, w9, w10
0000000000333de0	orr	w8, w8, w9
0000000000333de4	cmp	w8, #0x0
0000000000333de8	cset	w8, eq
0000000000333dec	strb	w8, [x19, #0x14a]
0000000000333df0	ldp	x29, x30, [sp, #0x10]
0000000000333df4	ldp	x20, x19, [sp], #0x20
0000000000333df8	ret
0000000000333dfc	mov	w8, #0x1
0000000000333e00	b	0x333dec
```

### `CDXTLCSpot::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN10CDXTLCSpot14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
0000000000333b2c	sub	sp, sp, #0x30
0000000000333b30	stp	x20, x19, [sp, #0x10]
0000000000333b34	stp	x29, x30, [sp, #0x20]
0000000000333b38	add	x29, sp, #0x20
0000000000333b3c	mov	x19, x0
0000000000333b40	cmp	w2, #0xab2
0000000000333b44	b.eq	0x333b80
0000000000333b48	mov	x8, x1
0000000000333b4c	cmp	w2, #0xab1
0000000000333b50	b.eq	0x333b8c
0000000000333b54	cmp	w2, #0xab0
0000000000333b58	b.ne	0x333bac
0000000000333b5c	ldr	x9, [x8]
0000000000333b60	ldr	x9, [x9, #0x10]
0000000000333b64	add	x1, sp, #0x8
0000000000333b68	mov	x0, x8
0000000000333b6c	mov	w2, #0x8
0000000000333b70	blr	x9
0000000000333b74	ldr	d0, [sp, #0x8]
0000000000333b78	str	d0, [x19, #0x138]
0000000000333b7c	b	0x333b9c
0000000000333b80	mov	w8, #0x1
0000000000333b84	strb	w8, [x19, #0x14a]
0000000000333b88	b	0x333b9c
0000000000333b8c	mov	x0, x8
0000000000333b90	mov	x1, x3
0000000000333b94	bl	__ZN13CDXDataSource7GetUINTEm
0000000000333b98	str	w0, [x19, #0x14c]
0000000000333b9c	ldp	x29, x30, [sp, #0x20]
0000000000333ba0	ldp	x20, x19, [sp, #0x10]
0000000000333ba4	add	sp, sp, #0x30
0000000000333ba8	ret
0000000000333bac	mov	x0, x19
0000000000333bb0	mov	x1, x8
0000000000333bb4	ldp	x29, x30, [sp, #0x20]
0000000000333bb8	ldp	x20, x19, [sp, #0x10]
0000000000333bbc	add	sp, sp, #0x30
0000000000333bc0	b	__ZN16CDXPlateItemBase14StoreAttributeER13CDXDataSourcetm
```

### `CDXTLCSpot::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK10CDXTLCSpot17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
0000000000333e04	stp	x20, x19, [sp, #-0x20]!
0000000000333e08	stp	x29, x30, [sp, #0x10]
0000000000333e0c	add	x29, sp, #0x10
0000000000333e10	mov	x19, x1
0000000000333e14	mov	x20, x0
0000000000333e18	ldr	d0, [x0, #0x138]
0000000000333e1c	fcmp	d0, #0.0
0000000000333e20	b.lt	0x333e30
0000000000333e24	mov	x0, x19
0000000000333e28	mov	w1, #0xab0
0000000000333e2c	bl	__ZN11CDXDataSink12PutAttributeEtd
0000000000333e30	ldrb	w8, [x20, #0x14a]
0000000000333e34	cbz	w8, 0x333e50
0000000000333e38	mov	x0, x19
0000000000333e3c	mov	w1, #0xab2
0000000000333e40	bl	__ZN11CDXDataSink3PutEt
0000000000333e44	mov	x0, x19
0000000000333e48	mov	w1, #0x0
0000000000333e4c	bl	__ZN11CDXDataSink3PutEt
0000000000333e50	ldr	w2, [x20, #0x14c]
0000000000333e54	mov	x0, x19
0000000000333e58	mov	w1, #0xab1
0000000000333e5c	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000333e60	mov	x0, x20
0000000000333e64	mov	x1, x19
0000000000333e68	ldp	x29, x30, [sp, #0x10]
0000000000333e6c	ldp	x20, x19, [sp], #0x20
0000000000333e70	b	__ZNK16CDXPlateItemBase17WriteAttributesToER11CDXDataSink
```

### `CDXTLCSpot::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK10CDXTLCSpot18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
0000000000333e74	stp	x20, x19, [sp, #-0x20]!
0000000000333e78	stp	x29, x30, [sp, #0x10]
0000000000333e7c	add	x29, sp, #0x10
0000000000333e80	mov	x19, x1
0000000000333e84	mov	x20, x0
0000000000333e88	ldr	d0, [x0, #0x138]
0000000000333e8c	fcmp	d0, #0.0
0000000000333e90	b.lt	0x333ea4
0000000000333e94	add	x2, x20, #0x138
0000000000333e98	mov	x0, x19
0000000000333e9c	mov	w1, #0xab0
0000000000333ea0	bl	__Z17CDXMLPutAttributeIdEvR11XMLDataSinktRKT_
0000000000333ea4	ldrb	w8, [x20, #0x14a]
0000000000333ea8	cbz	w8, 0x333ebc
0000000000333eac	mov	x0, x19
0000000000333eb0	mov	w1, #0xab2
0000000000333eb4	mov	w2, #0x1
0000000000333eb8	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
0000000000333ebc	add	x2, x20, #0x14c
0000000000333ec0	mov	x0, x19
0000000000333ec4	mov	w1, #0xab1
0000000000333ec8	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000333ecc	mov	x0, x20
0000000000333ed0	mov	x1, x19
0000000000333ed4	ldp	x29, x30, [sp, #0x10]
0000000000333ed8	ldp	x20, x19, [sp], #0x20
0000000000333edc	b	__ZNK16CDXPlateItemBase18XMLWriteAttributesER11XMLDataSink
```

### `CDXTLCSpot::Clone() const`

- **符号原名**：`__ZNK10CDXTLCSpot5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000333bd4	stp	x20, x19, [sp, #-0x20]!
0000000000333bd8	stp	x29, x30, [sp, #0x10]
0000000000333bdc	add	x29, sp, #0x10
0000000000333be0	mov	x19, x0
0000000000333be4	mov	w0, #0x150
0000000000333be8	bl	0x889298 ; symbol stub for: __Znwm
0000000000333bec	mov	x20, x0
0000000000333bf0	mov	x1, x19
0000000000333bf4	bl	__ZN16CDXPlateItemBaseC2ERKS_
0000000000333bf8	adrp	x8, 1683 ; 0x9c6000
0000000000333bfc	add	x8, x8, #0x5b8
0000000000333c00	str	x8, [x20]
0000000000333c04	ldr	w8, [x19, #0x14c]
0000000000333c08	str	w8, [x20, #0x14c]
0000000000333c0c	mov	x0, x20
0000000000333c10	ldp	x29, x30, [sp, #0x10]
0000000000333c14	ldp	x20, x19, [sp], #0x20
0000000000333c18	ret
0000000000333c1c	mov	x19, x0
0000000000333c20	mov	x0, x20
0000000000333c24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000333c28	mov	x0, x19
0000000000333c2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXTLCSpot::CDXTLCSpot(CDXTLCSpot const&)`

- **符号原名**：`__ZN10CDXTLCSpotC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000333c30	stp	x20, x19, [sp, #-0x20]!
0000000000333c34	stp	x29, x30, [sp, #0x10]
0000000000333c38	add	x29, sp, #0x10
0000000000333c3c	mov	x19, x1
0000000000333c40	bl	__ZN16CDXPlateItemBaseC2ERKS_
0000000000333c44	adrp	x8, 1683 ; 0x9c6000
0000000000333c48	add	x8, x8, #0x5b8
0000000000333c4c	str	x8, [x0]
0000000000333c50	ldr	w8, [x19, #0x14c]
0000000000333c54	str	w8, [x0, #0x14c]
0000000000333c58	ldp	x29, x30, [sp, #0x10]
0000000000333c5c	ldp	x20, x19, [sp], #0x20
0000000000333c60	ret
```

### `CDXTLCSpot::CDXTLCSpot(CDXTLCSpot const&)`

- **符号原名**：`__ZN10CDXTLCSpotC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000333cac	stp	x20, x19, [sp, #-0x20]!
0000000000333cb0	stp	x29, x30, [sp, #0x10]
0000000000333cb4	add	x29, sp, #0x10
0000000000333cb8	mov	x19, x1
0000000000333cbc	bl	__ZN16CDXPlateItemBaseC2ERKS_
0000000000333cc0	adrp	x8, 1683 ; 0x9c6000
0000000000333cc4	add	x8, x8, #0x5b8
0000000000333cc8	str	x8, [x0]
0000000000333ccc	ldr	w8, [x19, #0x14c]
0000000000333cd0	str	w8, [x0, #0x14c]
0000000000333cd4	ldp	x29, x30, [sp, #0x10]
0000000000333cd8	ldp	x20, x19, [sp], #0x20
0000000000333cdc	ret
```

### `CDXTLCSpot::CDXTLCSpot(int)`

- **符号原名**：`__ZN10CDXTLCSpotC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000333c64	stp	x29, x30, [sp, #-0x10]!
0000000000333c68	mov	x29, sp
0000000000333c6c	bl	__ZN16CDXPlateItemBaseC2Ei
0000000000333c70	adrp	x8, 1683 ; 0x9c6000
0000000000333c74	add	x8, x8, #0x5b8
0000000000333c78	str	x8, [x0]
0000000000333c7c	str	wzr, [x0, #0x14c]
0000000000333c80	ldp	x29, x30, [sp], #0x10
0000000000333c84	ret
```

### `CDXTLCSpot::CDXTLCSpot(int)`

- **符号原名**：`__ZN10CDXTLCSpotC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000333c88	stp	x29, x30, [sp, #-0x10]!
0000000000333c8c	mov	x29, sp
0000000000333c90	bl	__ZN16CDXPlateItemBaseC2Ei
0000000000333c94	adrp	x8, 1683 ; 0x9c6000
0000000000333c98	add	x8, x8, #0x5b8
0000000000333c9c	str	x8, [x0]
0000000000333ca0	str	wzr, [x0, #0x14c]
0000000000333ca4	ldp	x29, x30, [sp], #0x10
0000000000333ca8	ret
```

### `CDXTLCSpot::~CDXTLCSpot()`

- **符号原名**：`__ZN10CDXTLCSpotD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000333ee4	stp	x29, x30, [sp, #-0x10]!
0000000000333ee8	mov	x29, sp
0000000000333eec	bl	__ZN16CDXGraphicObjectD2Ev
0000000000333ef0	ldp	x29, x30, [sp], #0x10
0000000000333ef4	b	0x889280 ; symbol stub for: __ZdlPv
```

