# 类反汇编规范：`CDXCrossingBond`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXCrossingBond::CDXCrossingBond(int)` | 11 | Medium |
| `CDXCrossingBond::CDXCrossingBond(int)` | 11 | Medium |
| `CDXCrossingBond::CDXCrossingBond(CDXCrossingBond const&)` | 13 | Medium |
| `CDXCrossingBond::CDXCrossingBond(CDXCrossingBond const&)` | 13 | Medium |
| `CDXCrossingBond::~CDXCrossingBond()` | 1 | Trivial/Inline |
| `CDXCrossingBond::~CDXCrossingBond()` | 1 | Trivial/Inline |
| `CDXCrossingBond::~CDXCrossingBond()` | 5 | Medium |
| `CDXCrossingBond::Clone() const` | 23 | Medium |
| `CDXCrossingBond::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXCrossingBond::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 24 | Medium |
| `CDXCrossingBond::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 28 | Medium |
| `CDXCrossingBond::WriteAttributesTo(CDXDataSink&) const` | 16 | Medium |
| `CDXCrossingBond::XMLWriteAttributes(XMLDataSink&) const` | 16 | Medium |
| `CDXCrossingBond::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXCrossingBond::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15CDXCrossingBond17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000047cc74	stp	x20, x19, [sp, #-0x20]!
000000000047cc78	stp	x29, x30, [sp, #0x10]
000000000047cc7c	add	x29, sp, #0x10
000000000047cc80	mov	x19, x0
000000000047cc84	cmp	w1, #0xa2d
000000000047cc88	b.eq	0x47ccb0
000000000047cc8c	cmp	w1, #0xa2c
000000000047cc90	b.ne	0x47ccd4
000000000047cc94	ldrsb	w8, [x2, #0x17]
000000000047cc98	ldr	x9, [x2]
000000000047cc9c	cmp	w8, #0x0
000000000047cca0	csel	x0, x9, x2, lt
000000000047cca4	bl	0x88943c ; symbol stub for: _atoi
000000000047cca8	str	w0, [x19, #0x30]
000000000047ccac	b	0x47ccc8
000000000047ccb0	ldrsb	w8, [x2, #0x17]
000000000047ccb4	ldr	x9, [x2]
000000000047ccb8	cmp	w8, #0x0
000000000047ccbc	csel	x0, x9, x2, lt
000000000047ccc0	bl	0x88943c ; symbol stub for: _atoi
000000000047ccc4	str	w0, [x19, #0x34]
000000000047ccc8	ldp	x29, x30, [sp, #0x10]
000000000047cccc	ldp	x20, x19, [sp], #0x20
000000000047ccd0	ret
000000000047ccd4	mov	x0, x19
000000000047ccd8	ldp	x29, x30, [sp, #0x10]
000000000047ccdc	ldp	x20, x19, [sp], #0x20
000000000047cce0	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXCrossingBond::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN15CDXCrossingBond14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000047cc14	stp	x20, x19, [sp, #-0x20]!
000000000047cc18	stp	x29, x30, [sp, #0x10]
000000000047cc1c	add	x29, sp, #0x10
000000000047cc20	mov	x19, x0
000000000047cc24	cmp	w2, #0xa2d
000000000047cc28	b.eq	0x47cc48
000000000047cc2c	cmp	w2, #0xa2c
000000000047cc30	b.ne	0x47cc64
000000000047cc34	mov	x0, x1
000000000047cc38	mov	x1, x3
000000000047cc3c	bl	__ZN13CDXDataSource7GetUINTEm
000000000047cc40	str	w0, [x19, #0x30]
000000000047cc44	b	0x47cc58
000000000047cc48	mov	x0, x1
000000000047cc4c	mov	x1, x3
000000000047cc50	bl	__ZN13CDXDataSource7GetUINTEm
000000000047cc54	str	w0, [x19, #0x34]
000000000047cc58	ldp	x29, x30, [sp, #0x10]
000000000047cc5c	ldp	x20, x19, [sp], #0x20
000000000047cc60	ret
000000000047cc64	mov	x0, x19
000000000047cc68	ldp	x29, x30, [sp, #0x10]
000000000047cc6c	ldp	x20, x19, [sp], #0x20
000000000047cc70	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
```

### `CDXCrossingBond::Clone() const`

- **符号原名**：`__ZNK15CDXCrossingBond5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000047cba8	stp	x20, x19, [sp, #-0x20]!
000000000047cbac	stp	x29, x30, [sp, #0x10]
000000000047cbb0	add	x29, sp, #0x10
000000000047cbb4	mov	x19, x0
000000000047cbb8	mov	w0, #0x38
000000000047cbbc	bl	0x889298 ; symbol stub for: __Znwm
000000000047cbc0	mov	x20, x0
000000000047cbc4	mov	x1, x19
000000000047cbc8	bl	__ZN9CDXObjectC2ERKS_
000000000047cbcc	adrp	x8, 1357 ; 0x9c9000
000000000047cbd0	add	x8, x8, #0x240
000000000047cbd4	str	x8, [x20]
000000000047cbd8	ldr	d0, [x19, #0x30]
000000000047cbdc	str	d0, [x20, #0x30]
000000000047cbe0	mov	x0, x20
000000000047cbe4	ldp	x29, x30, [sp, #0x10]
000000000047cbe8	ldp	x20, x19, [sp], #0x20
000000000047cbec	ret
000000000047cbf0	mov	x19, x0
000000000047cbf4	mov	x0, x20
000000000047cbf8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047cbfc	mov	x0, x19
000000000047cc00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXCrossingBond::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK15CDXCrossingBond17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000047cce4	stp	x20, x19, [sp, #-0x20]!
000000000047cce8	stp	x29, x30, [sp, #0x10]
000000000047ccec	add	x29, sp, #0x10
000000000047ccf0	mov	x19, x1
000000000047ccf4	mov	x20, x0
000000000047ccf8	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
000000000047ccfc	ldr	w2, [x20, #0x30]
000000000047cd00	mov	x0, x19
000000000047cd04	mov	w1, #0xa2c
000000000047cd08	bl	__ZN11CDXDataSink12PutAttributeEti
000000000047cd0c	ldr	w2, [x20, #0x34]
000000000047cd10	mov	x0, x19
000000000047cd14	mov	w1, #0xa2d
000000000047cd18	ldp	x29, x30, [sp, #0x10]
000000000047cd1c	ldp	x20, x19, [sp], #0x20
000000000047cd20	b	__ZN11CDXDataSink12PutAttributeEti
```

### `CDXCrossingBond::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK15CDXCrossingBond18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000047cd24	stp	x20, x19, [sp, #-0x20]!
000000000047cd28	stp	x29, x30, [sp, #0x10]
000000000047cd2c	add	x29, sp, #0x10
000000000047cd30	mov	x19, x1
000000000047cd34	mov	x20, x0
000000000047cd38	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
000000000047cd3c	add	x2, x20, #0x30
000000000047cd40	mov	x0, x19
000000000047cd44	mov	w1, #0xa2c
000000000047cd48	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
000000000047cd4c	add	x2, x20, #0x34
000000000047cd50	mov	x0, x19
000000000047cd54	mov	w1, #0xa2d
000000000047cd58	ldp	x29, x30, [sp, #0x10]
000000000047cd5c	ldp	x20, x19, [sp], #0x20
000000000047cd60	b	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
```

### `CDXCrossingBond::CDXCrossingBond(CDXCrossingBond const&)`

- **符号原名**：`__ZN15CDXCrossingBondC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000047cb24	stp	x20, x19, [sp, #-0x20]!
000000000047cb28	stp	x29, x30, [sp, #0x10]
000000000047cb2c	add	x29, sp, #0x10
000000000047cb30	mov	x19, x1
000000000047cb34	bl	__ZN9CDXObjectC2ERKS_
000000000047cb38	adrp	x8, 1357 ; 0x9c9000
000000000047cb3c	add	x8, x8, #0x240
000000000047cb40	str	x8, [x0]
000000000047cb44	ldr	d0, [x19, #0x30]
000000000047cb48	str	d0, [x0, #0x30]
000000000047cb4c	ldp	x29, x30, [sp, #0x10]
000000000047cb50	ldp	x20, x19, [sp], #0x20
000000000047cb54	ret
```

### `CDXCrossingBond::CDXCrossingBond(CDXCrossingBond const&)`

- **符号原名**：`__ZN15CDXCrossingBondC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000047cb58	stp	x20, x19, [sp, #-0x20]!
000000000047cb5c	stp	x29, x30, [sp, #0x10]
000000000047cb60	add	x29, sp, #0x10
000000000047cb64	mov	x19, x1
000000000047cb68	bl	__ZN9CDXObjectC2ERKS_
000000000047cb6c	adrp	x8, 1357 ; 0x9c9000
000000000047cb70	add	x8, x8, #0x240
000000000047cb74	str	x8, [x0]
000000000047cb78	ldr	d0, [x19, #0x30]
000000000047cb7c	str	d0, [x0, #0x30]
000000000047cb80	ldp	x29, x30, [sp, #0x10]
000000000047cb84	ldp	x20, x19, [sp], #0x20
000000000047cb88	ret
```

### `CDXCrossingBond::CDXCrossingBond(int)`

- **符号原名**：`__ZN15CDXCrossingBondC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000047cacc	stp	x29, x30, [sp, #-0x10]!
000000000047cad0	mov	x29, sp
000000000047cad4	mov	x2, x1
000000000047cad8	mov	w1, #0x8019
000000000047cadc	bl	__ZN9CDXObjectC2Eti
000000000047cae0	adrp	x8, 1357 ; 0x9c9000
000000000047cae4	add	x8, x8, #0x240
000000000047cae8	str	x8, [x0]
000000000047caec	str	xzr, [x0, #0x30]
000000000047caf0	ldp	x29, x30, [sp], #0x10
000000000047caf4	ret
```

### `CDXCrossingBond::CDXCrossingBond(int)`

- **符号原名**：`__ZN15CDXCrossingBondC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000047caf8	stp	x29, x30, [sp, #-0x10]!
000000000047cafc	mov	x29, sp
000000000047cb00	mov	x2, x1
000000000047cb04	mov	w1, #0x8019
000000000047cb08	bl	__ZN9CDXObjectC2Eti
000000000047cb0c	adrp	x8, 1357 ; 0x9c9000
000000000047cb10	add	x8, x8, #0x240
000000000047cb14	str	x8, [x0]
000000000047cb18	str	xzr, [x0, #0x30]
000000000047cb1c	ldp	x29, x30, [sp], #0x10
000000000047cb20	ret
```

### `CDXCrossingBond::~CDXCrossingBond()`

- **符号原名**：`__ZN15CDXCrossingBondD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000047cb94	stp	x29, x30, [sp, #-0x10]!
000000000047cb98	mov	x29, sp
000000000047cb9c	bl	__ZN9CDXObjectD2Ev
000000000047cba0	ldp	x29, x30, [sp], #0x10
000000000047cba4	b	0x889280 ; symbol stub for: __ZdlPv
```

