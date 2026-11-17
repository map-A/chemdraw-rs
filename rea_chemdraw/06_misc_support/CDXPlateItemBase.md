# 类反汇编规范：`CDXPlateItemBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXPlateItemBase::CDXPlateItemBase(int)` | 13 | Medium |
| `CDXPlateItemBase::CDXPlateItemBase(CDXPlateItemBase const&)` | 17 | Medium |
| `CDXPlateItemBase::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 31 | Medium |
| `CDXPlateItemBase::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `CDXPlateItemBase::WriteAttributesTo(CDXDataSink&) const` | 24 | Medium |
| `CDXPlateItemBase::XMLWriteAttributes(XMLDataSink&) const` | 34 | Complex |
| `CDXPlateItemBase::~CDXPlateItemBase()` | 1 | Trivial/Inline |
| `CDXPlateItemBase::~CDXPlateItemBase()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXPlateItemBase::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN16CDXPlateItemBase17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000049bea8	stp	x20, x19, [sp, #-0x20]!
000000000049beac	stp	x29, x30, [sp, #0x10]
000000000049beb0	add	x29, sp, #0x10
000000000049beb4	mov	x19, x0
000000000049beb8	cmp	w1, #0xa08
000000000049bebc	b.eq	0x49beec
000000000049bec0	cmp	w1, #0x813
000000000049bec4	b.eq	0x49bf08
000000000049bec8	cmp	w1, #0x812
000000000049becc	b.ne	0x49bf2c
000000000049bed0	ldrsb	w8, [x2, #0x17]
000000000049bed4	ldr	x9, [x2]
000000000049bed8	cmp	w8, #0x0
000000000049bedc	csel	x0, x9, x2, lt
000000000049bee0	bl	0x88943c ; symbol stub for: _atoi
000000000049bee4	str	w0, [x19, #0x140]
000000000049bee8	b	0x49bf20
000000000049beec	ldrsb	w8, [x2, #0x17]
000000000049bef0	ldr	x9, [x2]
000000000049bef4	cmp	w8, #0x0
000000000049bef8	csel	x0, x9, x2, lt
000000000049befc	bl	0x88943c ; symbol stub for: _atoi
000000000049bf00	strh	w0, [x19, #0x148]
000000000049bf04	b	0x49bf20
000000000049bf08	ldrsb	w8, [x2, #0x17]
000000000049bf0c	ldr	x9, [x2]
000000000049bf10	cmp	w8, #0x0
000000000049bf14	csel	x0, x9, x2, lt
000000000049bf18	bl	0x88943c ; symbol stub for: _atoi
000000000049bf1c	str	w0, [x19, #0x144]
000000000049bf20	ldp	x29, x30, [sp, #0x10]
000000000049bf24	ldp	x20, x19, [sp], #0x20
000000000049bf28	ret
000000000049bf2c	mov	x0, x19
000000000049bf30	ldp	x29, x30, [sp, #0x10]
000000000049bf34	ldp	x20, x19, [sp], #0x20
000000000049bf38	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXPlateItemBase::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK16CDXPlateItemBase18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000049bf9c	stp	x20, x19, [sp, #-0x20]!
000000000049bfa0	stp	x29, x30, [sp, #0x10]
000000000049bfa4	add	x29, sp, #0x10
000000000049bfa8	mov	x19, x1
000000000049bfac	mov	x20, x0
000000000049bfb0	ldr	x8, [x1]
000000000049bfb4	ldr	x9, [x8]
000000000049bfb8	ldur	x10, [x9, #-0x18]
000000000049bfbc	add	x10, x8, x10
000000000049bfc0	ldr	x11, [x10, #0x10]
000000000049bfc4	mov	w12, #0x8
000000000049bfc8	str	x12, [x10, #0x10]
000000000049bfcc	ldur	x9, [x9, #-0x18]
000000000049bfd0	add	x8, x8, x9
000000000049bfd4	str	x11, [x8, #0x10]
000000000049bfd8	add	x2, x0, #0x140
000000000049bfdc	mov	x0, x1
000000000049bfe0	mov	w1, #0x812
000000000049bfe4	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
000000000049bfe8	add	x2, x20, #0x144
000000000049bfec	mov	x0, x19
000000000049bff0	mov	w1, #0x813
000000000049bff4	bl	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
000000000049bff8	ldrh	w8, [x20, #0x148]
000000000049bffc	cbz	w8, 0x49c010
000000000049c000	add	x2, x20, #0x148
000000000049c004	mov	x0, x19
000000000049c008	mov	w1, #0xa08
000000000049c00c	bl	__Z17CDXMLPutAttributeIsEvR11XMLDataSinktRKT_
000000000049c010	mov	x0, x20
000000000049c014	mov	x1, x19
000000000049c018	ldp	x29, x30, [sp, #0x10]
000000000049c01c	ldp	x20, x19, [sp], #0x20
000000000049c020	b	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
```

### `CDXPlateItemBase::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN16CDXPlateItemBase14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
000000000049be2c	stp	x20, x19, [sp, #-0x20]!
000000000049be30	stp	x29, x30, [sp, #0x10]
000000000049be34	add	x29, sp, #0x10
000000000049be38	mov	x19, x0
000000000049be3c	cmp	w2, #0xa08
000000000049be40	b.eq	0x49be68
000000000049be44	cmp	w2, #0x813
000000000049be48	b.eq	0x49be7c
000000000049be4c	cmp	w2, #0x812
000000000049be50	b.ne	0x49be98
000000000049be54	mov	x0, x1
000000000049be58	mov	x1, x3
000000000049be5c	bl	__ZN13CDXDataSource7GetUINTEm
000000000049be60	str	w0, [x19, #0x140]
000000000049be64	b	0x49be8c
000000000049be68	mov	x0, x1
000000000049be6c	mov	x1, x3
000000000049be70	bl	__ZN13CDXDataSource7GetUINTEm
000000000049be74	strh	w0, [x19, #0x148]
000000000049be78	b	0x49be8c
000000000049be7c	mov	x0, x1
000000000049be80	mov	x1, x3
000000000049be84	bl	__ZN13CDXDataSource7GetUINTEm
000000000049be88	str	w0, [x19, #0x144]
000000000049be8c	ldp	x29, x30, [sp, #0x10]
000000000049be90	ldp	x20, x19, [sp], #0x20
000000000049be94	ret
000000000049be98	mov	x0, x19
000000000049be9c	ldp	x29, x30, [sp, #0x10]
000000000049bea0	ldp	x20, x19, [sp], #0x20
000000000049bea4	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
```

### `CDXPlateItemBase::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK16CDXPlateItemBase17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000049bf3c	stp	x20, x19, [sp, #-0x20]!
000000000049bf40	stp	x29, x30, [sp, #0x10]
000000000049bf44	add	x29, sp, #0x10
000000000049bf48	mov	x19, x1
000000000049bf4c	mov	x20, x0
000000000049bf50	ldr	w2, [x0, #0x140]
000000000049bf54	mov	x0, x1
000000000049bf58	mov	w1, #0x812
000000000049bf5c	bl	__ZN11CDXDataSink12PutAttributeEti
000000000049bf60	ldr	w2, [x20, #0x144]
000000000049bf64	mov	x0, x19
000000000049bf68	mov	w1, #0x813
000000000049bf6c	bl	__ZN11CDXDataSink12PutAttributeEti
000000000049bf70	ldrh	w8, [x20, #0x148]
000000000049bf74	cbz	w8, 0x49bf88
000000000049bf78	sxth	w2, w8
000000000049bf7c	mov	x0, x19
000000000049bf80	mov	w1, #0xa08
000000000049bf84	bl	__ZN11CDXDataSink12PutAttributeEts
000000000049bf88	mov	x0, x20
000000000049bf8c	mov	x1, x19
000000000049bf90	ldp	x29, x30, [sp, #0x10]
000000000049bf94	ldp	x20, x19, [sp], #0x20
000000000049bf98	b	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
```

### `CDXPlateItemBase::CDXPlateItemBase(CDXPlateItemBase const&)`

- **符号原名**：`__ZN16CDXPlateItemBaseC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000049bde8	stp	x20, x19, [sp, #-0x20]!
000000000049bdec	stp	x29, x30, [sp, #0x10]
000000000049bdf0	add	x29, sp, #0x10
000000000049bdf4	mov	x19, x1
000000000049bdf8	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000049bdfc	adrp	x8, 1326 ; 0x9c9000
000000000049be00	add	x8, x8, #0xf60
000000000049be04	str	x8, [x0]
000000000049be08	ldp	d0, d1, [x19, #0x138]
000000000049be0c	stp	d0, d1, [x0, #0x138]
000000000049be10	ldrh	w8, [x19, #0x148]
000000000049be14	strh	w8, [x0, #0x148]
000000000049be18	ldrb	w8, [x19, #0x14a]
000000000049be1c	strb	w8, [x0, #0x14a]
000000000049be20	ldp	x29, x30, [sp, #0x10]
000000000049be24	ldp	x20, x19, [sp], #0x20
000000000049be28	ret
```

### `CDXPlateItemBase::CDXPlateItemBase(int)`

- **符号原名**：`__ZN16CDXPlateItemBaseC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000049bdb4	stp	x29, x30, [sp, #-0x10]!
000000000049bdb8	mov	x29, sp
000000000049bdbc	mov	x2, x1
000000000049bdc0	mov	w1, #0x801f
000000000049bdc4	bl	__ZN16CDXGraphicObjectC2Eti
000000000049bdc8	adrp	x8, 1326 ; 0x9c9000
000000000049bdcc	add	x8, x8, #0xf60
000000000049bdd0	str	x8, [x0]
000000000049bdd4	add	x8, x0, #0x138
000000000049bdd8	stp	xzr, xzr, [x0, #0x138]
000000000049bddc	stur	wzr, [x8, #0xf]
000000000049bde0	ldp	x29, x30, [sp], #0x10
000000000049bde4	ret
```

