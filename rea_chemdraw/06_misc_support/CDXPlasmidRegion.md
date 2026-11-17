# 类反汇编规范：`CDXPlasmidRegion`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXPlasmidRegion::CDXPlasmidRegion(int)` | 10 | Medium |
| `CDXPlasmidRegion::CDXPlasmidRegion(int)` | 10 | Medium |
| `CDXPlasmidRegion::CDXPlasmidRegion(CDXPlasmidRegion const&)` | 15 | Medium |
| `CDXPlasmidRegion::CDXPlasmidRegion(CDXPlasmidRegion const&)` | 15 | Medium |
| `CDXPlasmidRegion::Clone() const` | 25 | Medium |
| `CDXPlasmidRegion::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXPlasmidRegion::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 34 | Complex |
| `CDXPlasmidRegion::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 40 | Complex |
| `CDXPlasmidRegion::WriteAttributesTo(CDXDataSink&) const` | 22 | Medium |
| `CDXPlasmidRegion::XMLWriteAttributes(XMLDataSink&) const` | 22 | Medium |
| `CDXPlasmidRegion::~CDXPlasmidRegion()` | 1 | Trivial/Inline |
| `CDXPlasmidRegion::~CDXPlasmidRegion()` | 5 | Medium |
| `CDXPlasmidRegion::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXPlasmidRegion::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN16CDXPlasmidRegion17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000135c88	stp	x20, x19, [sp, #-0x20]!
0000000000135c8c	stp	x29, x30, [sp, #0x10]
0000000000135c90	add	x29, sp, #0x10
0000000000135c94	mov	x19, x0
0000000000135c98	mov	w8, #0x1306
0000000000135c9c	cmp	w1, w8
0000000000135ca0	b.eq	0x135cd8
0000000000135ca4	mov	w8, #0x1305
0000000000135ca8	cmp	w1, w8
0000000000135cac	b.eq	0x135cf4
0000000000135cb0	mov	w8, #0x1304
0000000000135cb4	cmp	w1, w8
0000000000135cb8	b.ne	0x135d18
0000000000135cbc	ldrsb	w8, [x2, #0x17]
0000000000135cc0	ldr	x9, [x2]
0000000000135cc4	cmp	w8, #0x0
0000000000135cc8	csel	x0, x9, x2, lt
0000000000135ccc	bl	__ZN2cs10csStrToIntEPKc
0000000000135cd0	str	w0, [x19, #0x1b0]
0000000000135cd4	b	0x135d0c
0000000000135cd8	ldrsb	w8, [x2, #0x17]
0000000000135cdc	ldr	x9, [x2]
0000000000135ce0	cmp	w8, #0x0
0000000000135ce4	csel	x0, x9, x2, lt
0000000000135ce8	bl	__ZN2cs10csStrToIntEPKc
0000000000135cec	str	w0, [x19, #0x1b8]
0000000000135cf0	b	0x135d0c
0000000000135cf4	ldrsb	w8, [x2, #0x17]
0000000000135cf8	ldr	x9, [x2]
0000000000135cfc	cmp	w8, #0x0
0000000000135d00	csel	x0, x9, x2, lt
0000000000135d04	bl	__ZN2cs10csStrToIntEPKc
0000000000135d08	str	w0, [x19, #0x1b4]
0000000000135d0c	ldp	x29, x30, [sp, #0x10]
0000000000135d10	ldp	x20, x19, [sp], #0x20
0000000000135d14	ret
0000000000135d18	mov	x0, x19
0000000000135d1c	ldp	x29, x30, [sp, #0x10]
0000000000135d20	ldp	x20, x19, [sp], #0x20
0000000000135d24	b	__ZN8CDXArrow17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXPlasmidRegion::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN16CDXPlasmidRegion14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
0000000000135c00	stp	x20, x19, [sp, #-0x20]!
0000000000135c04	stp	x29, x30, [sp, #0x10]
0000000000135c08	add	x29, sp, #0x10
0000000000135c0c	mov	x19, x0
0000000000135c10	mov	w8, #0x1306
0000000000135c14	cmp	w2, w8
0000000000135c18	b.eq	0x135c48
0000000000135c1c	mov	w8, #0x1305
0000000000135c20	cmp	w2, w8
0000000000135c24	b.eq	0x135c5c
0000000000135c28	mov	w8, #0x1304
0000000000135c2c	cmp	w2, w8
0000000000135c30	b.ne	0x135c78
0000000000135c34	mov	x0, x1
0000000000135c38	mov	x1, x3
0000000000135c3c	bl	__ZN13CDXDataSource7GetUINTEm
0000000000135c40	str	w0, [x19, #0x1b0]
0000000000135c44	b	0x135c6c
0000000000135c48	mov	x0, x1
0000000000135c4c	mov	x1, x3
0000000000135c50	bl	__ZN13CDXDataSource7GetUINTEm
0000000000135c54	str	w0, [x19, #0x1b8]
0000000000135c58	b	0x135c6c
0000000000135c5c	mov	x0, x1
0000000000135c60	mov	x1, x3
0000000000135c64	bl	__ZN13CDXDataSource7GetUINTEm
0000000000135c68	str	w0, [x19, #0x1b4]
0000000000135c6c	ldp	x29, x30, [sp, #0x10]
0000000000135c70	ldp	x20, x19, [sp], #0x20
0000000000135c74	ret
0000000000135c78	mov	x0, x19
0000000000135c7c	ldp	x29, x30, [sp, #0x10]
0000000000135c80	ldp	x20, x19, [sp], #0x20
0000000000135c84	b	__ZN8CDXArrow14StoreAttributeER13CDXDataSourcetm
```

### `CDXPlasmidRegion::Clone() const`

- **符号原名**：`__ZNK16CDXPlasmidRegion5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000135b8c	stp	x20, x19, [sp, #-0x20]!
0000000000135b90	stp	x29, x30, [sp, #0x10]
0000000000135b94	add	x29, sp, #0x10
0000000000135b98	mov	x19, x0
0000000000135b9c	mov	w0, #0x1c0
0000000000135ba0	bl	0x889298 ; symbol stub for: __Znwm
0000000000135ba4	mov	x20, x0
0000000000135ba8	mov	x1, x19
0000000000135bac	bl	__ZN8CDXArrowC2ERKS_
0000000000135bb0	adrp	x8, 2188 ; 0x9c1000
0000000000135bb4	add	x8, x8, #0x118
0000000000135bb8	str	x8, [x20]
0000000000135bbc	ldr	d0, [x19, #0x1b0]
0000000000135bc0	str	d0, [x20, #0x1b0]
0000000000135bc4	ldr	w8, [x19, #0x1b8]
0000000000135bc8	str	w8, [x20, #0x1b8]
0000000000135bcc	mov	x0, x20
0000000000135bd0	ldp	x29, x30, [sp, #0x10]
0000000000135bd4	ldp	x20, x19, [sp], #0x20
0000000000135bd8	ret
0000000000135bdc	mov	x19, x0
0000000000135be0	mov	x0, x20
0000000000135be4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000135be8	mov	x0, x19
0000000000135bec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXPlasmidRegion::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK16CDXPlasmidRegion17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000135d28	stp	x20, x19, [sp, #-0x20]!
0000000000135d2c	stp	x29, x30, [sp, #0x10]
0000000000135d30	add	x29, sp, #0x10
0000000000135d34	mov	x19, x1
0000000000135d38	mov	x20, x0
0000000000135d3c	ldr	w2, [x0, #0x1b0]
0000000000135d40	mov	x0, x1
0000000000135d44	mov	w1, #0x1304
0000000000135d48	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000135d4c	ldr	w2, [x20, #0x1b4]
0000000000135d50	mov	x0, x19
0000000000135d54	mov	w1, #0x1305
0000000000135d58	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000135d5c	ldr	w2, [x20, #0x1b8]
0000000000135d60	mov	x0, x19
0000000000135d64	mov	w1, #0x1306
0000000000135d68	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000135d6c	mov	x0, x20
0000000000135d70	mov	x1, x19
0000000000135d74	ldp	x29, x30, [sp, #0x10]
0000000000135d78	ldp	x20, x19, [sp], #0x20
0000000000135d7c	b	__ZNK8CDXArrow17WriteAttributesToER11CDXDataSink
```

### `CDXPlasmidRegion::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK16CDXPlasmidRegion18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000135d80	stp	x20, x19, [sp, #-0x20]!
0000000000135d84	stp	x29, x30, [sp, #0x10]
0000000000135d88	add	x29, sp, #0x10
0000000000135d8c	mov	x19, x1
0000000000135d90	mov	x20, x0
0000000000135d94	add	x2, x0, #0x1b0
0000000000135d98	mov	x0, x1
0000000000135d9c	mov	w1, #0x1304
0000000000135da0	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000135da4	add	x2, x20, #0x1b4
0000000000135da8	mov	x0, x19
0000000000135dac	mov	w1, #0x1305
0000000000135db0	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000135db4	add	x2, x20, #0x1b8
0000000000135db8	mov	x0, x19
0000000000135dbc	mov	w1, #0x1306
0000000000135dc0	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000135dc4	mov	x0, x20
0000000000135dc8	mov	x1, x19
0000000000135dcc	ldp	x29, x30, [sp, #0x10]
0000000000135dd0	ldp	x20, x19, [sp], #0x20
0000000000135dd4	b	__ZNK8CDXArrow18XMLWriteAttributesER11XMLDataSink
```

### `CDXPlasmidRegion::CDXPlasmidRegion(CDXPlasmidRegion const&)`

- **符号原名**：`__ZN16CDXPlasmidRegionC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000135b14	stp	x20, x19, [sp, #-0x20]!
0000000000135b18	stp	x29, x30, [sp, #0x10]
0000000000135b1c	add	x29, sp, #0x10
0000000000135b20	mov	x19, x1
0000000000135b24	bl	__ZN8CDXArrowC2ERKS_
0000000000135b28	adrp	x8, 2188 ; 0x9c1000
0000000000135b2c	add	x8, x8, #0x118
0000000000135b30	str	x8, [x0]
0000000000135b34	ldr	d0, [x19, #0x1b0]
0000000000135b38	str	d0, [x0, #0x1b0]
0000000000135b3c	ldr	w8, [x19, #0x1b8]
0000000000135b40	str	w8, [x0, #0x1b8]
0000000000135b44	ldp	x29, x30, [sp, #0x10]
0000000000135b48	ldp	x20, x19, [sp], #0x20
0000000000135b4c	ret
```

### `CDXPlasmidRegion::CDXPlasmidRegion(CDXPlasmidRegion const&)`

- **符号原名**：`__ZN16CDXPlasmidRegionC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
0000000000135b50	stp	x20, x19, [sp, #-0x20]!
0000000000135b54	stp	x29, x30, [sp, #0x10]
0000000000135b58	add	x29, sp, #0x10
0000000000135b5c	mov	x19, x1
0000000000135b60	bl	__ZN8CDXArrowC2ERKS_
0000000000135b64	adrp	x8, 2188 ; 0x9c1000
0000000000135b68	add	x8, x8, #0x118
0000000000135b6c	str	x8, [x0]
0000000000135b70	ldr	d0, [x19, #0x1b0]
0000000000135b74	str	d0, [x0, #0x1b0]
0000000000135b78	ldr	w8, [x19, #0x1b8]
0000000000135b7c	str	w8, [x0, #0x1b8]
0000000000135b80	ldp	x29, x30, [sp, #0x10]
0000000000135b84	ldp	x20, x19, [sp], #0x20
0000000000135b88	ret
```

### `CDXPlasmidRegion::CDXPlasmidRegion(int)`

- **符号原名**：`__ZN16CDXPlasmidRegionC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000135ac4	stp	x29, x30, [sp, #-0x10]!
0000000000135ac8	mov	x29, sp
0000000000135acc	bl	__ZN8CDXArrowC2Ei
0000000000135ad0	adrp	x8, 2188 ; 0x9c1000
0000000000135ad4	add	x8, x8, #0x118
0000000000135ad8	str	x8, [x0]
0000000000135adc	str	xzr, [x0, #0x1b0]
0000000000135ae0	str	wzr, [x0, #0x1b8]
0000000000135ae4	ldp	x29, x30, [sp], #0x10
0000000000135ae8	ret
```

### `CDXPlasmidRegion::CDXPlasmidRegion(int)`

- **符号原名**：`__ZN16CDXPlasmidRegionC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
0000000000135aec	stp	x29, x30, [sp, #-0x10]!
0000000000135af0	mov	x29, sp
0000000000135af4	bl	__ZN8CDXArrowC2Ei
0000000000135af8	adrp	x8, 2188 ; 0x9c1000
0000000000135afc	add	x8, x8, #0x118
0000000000135b00	str	x8, [x0]
0000000000135b04	str	xzr, [x0, #0x1b0]
0000000000135b08	str	wzr, [x0, #0x1b8]
0000000000135b0c	ldp	x29, x30, [sp], #0x10
0000000000135b10	ret
```

### `CDXPlasmidRegion::~CDXPlasmidRegion()`

- **符号原名**：`__ZN16CDXPlasmidRegionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000001360b8	stp	x29, x30, [sp, #-0x10]!
00000000001360bc	mov	x29, sp
00000000001360c0	bl	__ZN8CDXArrowD2Ev
00000000001360c4	ldp	x29, x30, [sp], #0x10
00000000001360c8	b	0x889280 ; symbol stub for: __ZdlPv
```

