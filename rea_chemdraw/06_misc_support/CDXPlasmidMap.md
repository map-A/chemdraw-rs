# 类反汇编规范：`CDXPlasmidMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：13

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXPlasmidMap::CDXPlasmidMap(int)` | 11 | Medium |
| `CDXPlasmidMap::CDXPlasmidMap(int)` | 11 | Medium |
| `CDXPlasmidMap::CDXPlasmidMap(CDXPlasmidMap const&)` | 13 | Medium |
| `CDXPlasmidMap::CDXPlasmidMap(CDXPlasmidMap const&)` | 13 | Medium |
| `CDXPlasmidMap::Clone() const` | 23 | Medium |
| `CDXPlasmidMap::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXPlasmidMap::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 26 | Medium |
| `CDXPlasmidMap::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 30 | Medium |
| `CDXPlasmidMap::WriteAttributesTo(CDXDataSink&) const` | 18 | Medium |
| `CDXPlasmidMap::XMLWriteAttributes(XMLDataSink&) const` | 18 | Medium |
| `CDXPlasmidMap::~CDXPlasmidMap()` | 1 | Trivial/Inline |
| `CDXPlasmidMap::~CDXPlasmidMap()` | 5 | Medium |
| `CDXPlasmidMap::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXPlasmidMap::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13CDXPlasmidMap17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
0000000000135f6c	stp	x20, x19, [sp, #-0x20]!
0000000000135f70	stp	x29, x30, [sp, #0x10]
0000000000135f74	add	x29, sp, #0x10
0000000000135f78	mov	x19, x0
0000000000135f7c	mov	w8, #0x1307
0000000000135f80	cmp	w1, w8
0000000000135f84	b.eq	0x135fb0
0000000000135f88	mov	w8, #0x1300
0000000000135f8c	cmp	w1, w8
0000000000135f90	b.ne	0x135fd4
0000000000135f94	ldrsb	w8, [x2, #0x17]
0000000000135f98	ldr	x9, [x2]
0000000000135f9c	cmp	w8, #0x0
0000000000135fa0	csel	x0, x9, x2, lt
0000000000135fa4	bl	__ZN2cs10csStrToIntEPKc
0000000000135fa8	str	w0, [x19, #0x138]
0000000000135fac	b	0x135fc8
0000000000135fb0	ldrsb	w8, [x2, #0x17]
0000000000135fb4	ldr	x9, [x2]
0000000000135fb8	cmp	w8, #0x0
0000000000135fbc	csel	x0, x9, x2, lt
0000000000135fc0	bl	__ZN2cs10csStrToIntEPKc
0000000000135fc4	str	w0, [x19, #0x13c]
0000000000135fc8	ldp	x29, x30, [sp, #0x10]
0000000000135fcc	ldp	x20, x19, [sp], #0x20
0000000000135fd0	ret
0000000000135fd4	mov	x0, x19
0000000000135fd8	ldp	x29, x30, [sp, #0x10]
0000000000135fdc	ldp	x20, x19, [sp], #0x20
0000000000135fe0	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXPlasmidMap::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN13CDXPlasmidMap14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
0000000000135f04	stp	x20, x19, [sp, #-0x20]!
0000000000135f08	stp	x29, x30, [sp, #0x10]
0000000000135f0c	add	x29, sp, #0x10
0000000000135f10	mov	x19, x0
0000000000135f14	mov	w8, #0x1307
0000000000135f18	cmp	w2, w8
0000000000135f1c	b.eq	0x135f40
0000000000135f20	mov	w8, #0x1300
0000000000135f24	cmp	w2, w8
0000000000135f28	b.ne	0x135f5c
0000000000135f2c	mov	x0, x1
0000000000135f30	mov	x1, x3
0000000000135f34	bl	__ZN13CDXDataSource7GetUINTEm
0000000000135f38	str	w0, [x19, #0x138]
0000000000135f3c	b	0x135f50
0000000000135f40	mov	x0, x1
0000000000135f44	mov	x1, x3
0000000000135f48	bl	__ZN13CDXDataSource7GetUINTEm
0000000000135f4c	str	w0, [x19, #0x13c]
0000000000135f50	ldp	x29, x30, [sp, #0x10]
0000000000135f54	ldp	x20, x19, [sp], #0x20
0000000000135f58	ret
0000000000135f5c	mov	x0, x19
0000000000135f60	ldp	x29, x30, [sp, #0x10]
0000000000135f64	ldp	x20, x19, [sp], #0x20
0000000000135f68	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
```

### `CDXPlasmidMap::Clone() const`

- **符号原名**：`__ZNK13CDXPlasmidMap5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
0000000000135e98	stp	x20, x19, [sp, #-0x20]!
0000000000135e9c	stp	x29, x30, [sp, #0x10]
0000000000135ea0	add	x29, sp, #0x10
0000000000135ea4	mov	x19, x0
0000000000135ea8	mov	w0, #0x140
0000000000135eac	bl	0x889298 ; symbol stub for: __Znwm
0000000000135eb0	mov	x20, x0
0000000000135eb4	mov	x1, x19
0000000000135eb8	bl	__ZN16CDXGraphicObjectC2ERKS_
0000000000135ebc	adrp	x8, 2188 ; 0x9c1000
0000000000135ec0	add	x8, x8, #0x1c0
0000000000135ec4	str	x8, [x20]
0000000000135ec8	ldr	d0, [x19, #0x138]
0000000000135ecc	str	d0, [x20, #0x138]
0000000000135ed0	mov	x0, x20
0000000000135ed4	ldp	x29, x30, [sp, #0x10]
0000000000135ed8	ldp	x20, x19, [sp], #0x20
0000000000135edc	ret
0000000000135ee0	mov	x19, x0
0000000000135ee4	mov	x0, x20
0000000000135ee8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000135eec	mov	x0, x19
0000000000135ef0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXPlasmidMap::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK13CDXPlasmidMap17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
0000000000135fe4	stp	x20, x19, [sp, #-0x20]!
0000000000135fe8	stp	x29, x30, [sp, #0x10]
0000000000135fec	add	x29, sp, #0x10
0000000000135ff0	mov	x19, x1
0000000000135ff4	mov	x20, x0
0000000000135ff8	ldr	w2, [x0, #0x138]
0000000000135ffc	mov	x0, x1
0000000000136000	mov	w1, #0x1300
0000000000136004	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000136008	ldr	w2, [x20, #0x13c]
000000000013600c	mov	x0, x19
0000000000136010	mov	w1, #0x1307
0000000000136014	bl	__ZN11CDXDataSink12PutAttributeEti
0000000000136018	mov	x0, x20
000000000013601c	mov	x1, x19
0000000000136020	ldp	x29, x30, [sp, #0x10]
0000000000136024	ldp	x20, x19, [sp], #0x20
0000000000136028	b	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
```

### `CDXPlasmidMap::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK13CDXPlasmidMap18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000013602c	stp	x20, x19, [sp, #-0x20]!
0000000000136030	stp	x29, x30, [sp, #0x10]
0000000000136034	add	x29, sp, #0x10
0000000000136038	mov	x19, x1
000000000013603c	mov	x20, x0
0000000000136040	add	x2, x0, #0x138
0000000000136044	mov	x0, x1
0000000000136048	mov	w1, #0x1300
000000000013604c	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000136050	add	x2, x20, #0x13c
0000000000136054	mov	x0, x19
0000000000136058	mov	w1, #0x1307
000000000013605c	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
0000000000136060	mov	x0, x20
0000000000136064	mov	x1, x19
0000000000136068	ldp	x29, x30, [sp, #0x10]
000000000013606c	ldp	x20, x19, [sp], #0x20
0000000000136070	b	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
```

### `CDXPlasmidMap::CDXPlasmidMap(CDXPlasmidMap const&)`

- **符号原名**：`__ZN13CDXPlasmidMapC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000135e30	stp	x20, x19, [sp, #-0x20]!
0000000000135e34	stp	x29, x30, [sp, #0x10]
0000000000135e38	add	x29, sp, #0x10
0000000000135e3c	mov	x19, x1
0000000000135e40	bl	__ZN16CDXGraphicObjectC2ERKS_
0000000000135e44	adrp	x8, 2188 ; 0x9c1000
0000000000135e48	add	x8, x8, #0x1c0
0000000000135e4c	str	x8, [x0]
0000000000135e50	ldr	d0, [x19, #0x138]
0000000000135e54	str	d0, [x0, #0x138]
0000000000135e58	ldp	x29, x30, [sp, #0x10]
0000000000135e5c	ldp	x20, x19, [sp], #0x20
0000000000135e60	ret
```

### `CDXPlasmidMap::CDXPlasmidMap(CDXPlasmidMap const&)`

- **符号原名**：`__ZN13CDXPlasmidMapC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
0000000000135e64	stp	x20, x19, [sp, #-0x20]!
0000000000135e68	stp	x29, x30, [sp, #0x10]
0000000000135e6c	add	x29, sp, #0x10
0000000000135e70	mov	x19, x1
0000000000135e74	bl	__ZN16CDXGraphicObjectC2ERKS_
0000000000135e78	adrp	x8, 2188 ; 0x9c1000
0000000000135e7c	add	x8, x8, #0x1c0
0000000000135e80	str	x8, [x0]
0000000000135e84	ldr	d0, [x19, #0x138]
0000000000135e88	str	d0, [x0, #0x138]
0000000000135e8c	ldp	x29, x30, [sp, #0x10]
0000000000135e90	ldp	x20, x19, [sp], #0x20
0000000000135e94	ret
```

### `CDXPlasmidMap::CDXPlasmidMap(int)`

- **符号原名**：`__ZN13CDXPlasmidMapC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
0000000000135dd8	stp	x29, x30, [sp, #-0x10]!
0000000000135ddc	mov	x29, sp
0000000000135de0	mov	x2, x1
0000000000135de4	mov	w1, #0x8026
0000000000135de8	bl	__ZN16CDXGraphicObjectC2Eti
0000000000135dec	adrp	x8, 2188 ; 0x9c1000
0000000000135df0	add	x8, x8, #0x1c0
0000000000135df4	str	x8, [x0]
0000000000135df8	str	xzr, [x0, #0x138]
0000000000135dfc	ldp	x29, x30, [sp], #0x10
0000000000135e00	ret
```

### `CDXPlasmidMap::CDXPlasmidMap(int)`

- **符号原名**：`__ZN13CDXPlasmidMapC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
0000000000135e04	stp	x29, x30, [sp, #-0x10]!
0000000000135e08	mov	x29, sp
0000000000135e0c	mov	x2, x1
0000000000135e10	mov	w1, #0x8026
0000000000135e14	bl	__ZN16CDXGraphicObjectC2Eti
0000000000135e18	adrp	x8, 2188 ; 0x9c1000
0000000000135e1c	add	x8, x8, #0x1c0
0000000000135e20	str	x8, [x0]
0000000000135e24	str	xzr, [x0, #0x138]
0000000000135e28	ldp	x29, x30, [sp], #0x10
0000000000135e2c	ret
```

### `CDXPlasmidMap::~CDXPlasmidMap()`

- **符号原名**：`__ZN13CDXPlasmidMapD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000136078	stp	x29, x30, [sp, #-0x10]!
000000000013607c	mov	x29, sp
0000000000136080	bl	__ZN16CDXGraphicObjectD2Ev
0000000000136084	ldp	x29, x30, [sp], #0x10
0000000000136088	b	0x889280 ; symbol stub for: __ZdlPv
```

