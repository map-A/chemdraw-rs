# 类反汇编规范：`CDXBracketAttachment`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBracketAttachment::CDXBracketAttachment(int)` | 11 | Medium |
| `CDXBracketAttachment::CDXBracketAttachment(int)` | 11 | Medium |
| `CDXBracketAttachment::CDXBracketAttachment(CDXBracketAttachment const&)` | 13 | Medium |
| `CDXBracketAttachment::CDXBracketAttachment(CDXBracketAttachment const&)` | 13 | Medium |
| `CDXBracketAttachment::~CDXBracketAttachment()` | 1 | Trivial/Inline |
| `CDXBracketAttachment::~CDXBracketAttachment()` | 1 | Trivial/Inline |
| `CDXBracketAttachment::~CDXBracketAttachment()` | 5 | Medium |
| `CDXBracketAttachment::Clone() const` | 23 | Medium |
| `CDXBracketAttachment::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXBracketAttachment::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 17 | Medium |
| `CDXBracketAttachment::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 19 | Medium |
| `CDXBracketAttachment::WriteAttributesTo(CDXDataSink&) const` | 12 | Medium |
| `CDXBracketAttachment::XMLWriteAttributes(XMLDataSink&) const` | 12 | Medium |
| `CDXBracketAttachment::GetTag() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBracketAttachment::Clone() const`

- **符号原名**：`__ZNK20CDXBracketAttachment5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000047c970	stp	x20, x19, [sp, #-0x20]!
000000000047c974	stp	x29, x30, [sp, #0x10]
000000000047c978	add	x29, sp, #0x10
000000000047c97c	mov	x19, x0
000000000047c980	mov	w0, #0x38
000000000047c984	bl	0x889298 ; symbol stub for: __Znwm
000000000047c988	mov	x20, x0
000000000047c98c	mov	x1, x19
000000000047c990	bl	__ZN9CDXObjectC2ERKS_
000000000047c994	adrp	x8, 1357 ; 0x9c9000
000000000047c998	add	x8, x8, #0x198
000000000047c99c	str	x8, [x20]
000000000047c9a0	ldr	w8, [x19, #0x30]
000000000047c9a4	str	w8, [x20, #0x30]
000000000047c9a8	mov	x0, x20
000000000047c9ac	ldp	x29, x30, [sp, #0x10]
000000000047c9b0	ldp	x20, x19, [sp], #0x20
000000000047c9b4	ret
000000000047c9b8	mov	x19, x0
000000000047c9bc	mov	x0, x20
000000000047c9c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000047c9c4	mov	x0, x19
000000000047c9c8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketAttachment::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20CDXBracketAttachment17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000047ca20	stp	x20, x19, [sp, #-0x20]!
000000000047ca24	stp	x29, x30, [sp, #0x10]
000000000047ca28	add	x29, sp, #0x10
000000000047ca2c	mov	x19, x0
000000000047ca30	cmp	w1, #0xa2b
000000000047ca34	b.ne	0x47ca5c
000000000047ca38	ldrsb	w8, [x2, #0x17]
000000000047ca3c	ldr	x9, [x2]
000000000047ca40	cmp	w8, #0x0
000000000047ca44	csel	x0, x9, x2, lt
000000000047ca48	bl	0x88943c ; symbol stub for: _atoi
000000000047ca4c	str	w0, [x19, #0x30]
000000000047ca50	ldp	x29, x30, [sp, #0x10]
000000000047ca54	ldp	x20, x19, [sp], #0x20
000000000047ca58	ret
000000000047ca5c	mov	x0, x19
000000000047ca60	ldp	x29, x30, [sp, #0x10]
000000000047ca64	ldp	x20, x19, [sp], #0x20
000000000047ca68	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXBracketAttachment::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN20CDXBracketAttachment14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
000000000047c9dc	stp	x20, x19, [sp, #-0x20]!
000000000047c9e0	stp	x29, x30, [sp, #0x10]
000000000047c9e4	add	x29, sp, #0x10
000000000047c9e8	mov	x19, x0
000000000047c9ec	cmp	w2, #0xa2b
000000000047c9f0	b.ne	0x47ca10
000000000047c9f4	mov	x0, x1
000000000047c9f8	mov	x1, x3
000000000047c9fc	bl	__ZN13CDXDataSource7GetUINTEm
000000000047ca00	str	w0, [x19, #0x30]
000000000047ca04	ldp	x29, x30, [sp, #0x10]
000000000047ca08	ldp	x20, x19, [sp], #0x20
000000000047ca0c	ret
000000000047ca10	mov	x0, x19
000000000047ca14	ldp	x29, x30, [sp, #0x10]
000000000047ca18	ldp	x20, x19, [sp], #0x20
000000000047ca1c	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
```

### `CDXBracketAttachment::CDXBracketAttachment(CDXBracketAttachment const&)`

- **符号原名**：`__ZN20CDXBracketAttachmentC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000047c8ec	stp	x20, x19, [sp, #-0x20]!
000000000047c8f0	stp	x29, x30, [sp, #0x10]
000000000047c8f4	add	x29, sp, #0x10
000000000047c8f8	mov	x19, x1
000000000047c8fc	bl	__ZN9CDXObjectC2ERKS_
000000000047c900	adrp	x8, 1357 ; 0x9c9000
000000000047c904	add	x8, x8, #0x198
000000000047c908	str	x8, [x0]
000000000047c90c	ldr	w8, [x19, #0x30]
000000000047c910	str	w8, [x0, #0x30]
000000000047c914	ldp	x29, x30, [sp, #0x10]
000000000047c918	ldp	x20, x19, [sp], #0x20
000000000047c91c	ret
```

### `CDXBracketAttachment::CDXBracketAttachment(CDXBracketAttachment const&)`

- **符号原名**：`__ZN20CDXBracketAttachmentC1ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000047c920	stp	x20, x19, [sp, #-0x20]!
000000000047c924	stp	x29, x30, [sp, #0x10]
000000000047c928	add	x29, sp, #0x10
000000000047c92c	mov	x19, x1
000000000047c930	bl	__ZN9CDXObjectC2ERKS_
000000000047c934	adrp	x8, 1357 ; 0x9c9000
000000000047c938	add	x8, x8, #0x198
000000000047c93c	str	x8, [x0]
000000000047c940	ldr	w8, [x19, #0x30]
000000000047c944	str	w8, [x0, #0x30]
000000000047c948	ldp	x29, x30, [sp, #0x10]
000000000047c94c	ldp	x20, x19, [sp], #0x20
000000000047c950	ret
```

### `CDXBracketAttachment::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK20CDXBracketAttachment17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000047ca6c	stp	x20, x19, [sp, #-0x20]!
000000000047ca70	stp	x29, x30, [sp, #0x10]
000000000047ca74	add	x29, sp, #0x10
000000000047ca78	mov	x19, x1
000000000047ca7c	mov	x20, x0
000000000047ca80	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
000000000047ca84	ldr	w2, [x20, #0x30]
000000000047ca88	mov	x0, x19
000000000047ca8c	mov	w1, #0xa2b
000000000047ca90	ldp	x29, x30, [sp, #0x10]
000000000047ca94	ldp	x20, x19, [sp], #0x20
000000000047ca98	b	__ZN11CDXDataSink12PutAttributeEti
```

### `CDXBracketAttachment::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK20CDXBracketAttachment18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000047ca9c	stp	x20, x19, [sp, #-0x20]!
000000000047caa0	stp	x29, x30, [sp, #0x10]
000000000047caa4	add	x29, sp, #0x10
000000000047caa8	mov	x19, x1
000000000047caac	mov	x20, x0
000000000047cab0	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
000000000047cab4	add	x2, x20, #0x30
000000000047cab8	mov	x0, x19
000000000047cabc	mov	w1, #0xa2b
000000000047cac0	ldp	x29, x30, [sp, #0x10]
000000000047cac4	ldp	x20, x19, [sp], #0x20
000000000047cac8	b	__Z17CDXMLPutAttributeIiEvR11XMLDataSinktRKT_
```

### `CDXBracketAttachment::CDXBracketAttachment(int)`

- **符号原名**：`__ZN20CDXBracketAttachmentC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000047c894	stp	x29, x30, [sp, #-0x10]!
000000000047c898	mov	x29, sp
000000000047c89c	mov	x2, x1
000000000047c8a0	mov	w1, #0x8018
000000000047c8a4	bl	__ZN9CDXObjectC2Eti
000000000047c8a8	adrp	x8, 1357 ; 0x9c9000
000000000047c8ac	add	x8, x8, #0x198
000000000047c8b0	str	x8, [x0]
000000000047c8b4	str	wzr, [x0, #0x30]
000000000047c8b8	ldp	x29, x30, [sp], #0x10
000000000047c8bc	ret
```

### `CDXBracketAttachment::CDXBracketAttachment(int)`

- **符号原名**：`__ZN20CDXBracketAttachmentC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000047c8c0	stp	x29, x30, [sp, #-0x10]!
000000000047c8c4	mov	x29, sp
000000000047c8c8	mov	x2, x1
000000000047c8cc	mov	w1, #0x8018
000000000047c8d0	bl	__ZN9CDXObjectC2Eti
000000000047c8d4	adrp	x8, 1357 ; 0x9c9000
000000000047c8d8	add	x8, x8, #0x198
000000000047c8dc	str	x8, [x0]
000000000047c8e0	str	wzr, [x0, #0x30]
000000000047c8e4	ldp	x29, x30, [sp], #0x10
000000000047c8e8	ret
```

### `CDXBracketAttachment::~CDXBracketAttachment()`

- **符号原名**：`__ZN20CDXBracketAttachmentD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000047c95c	stp	x29, x30, [sp, #-0x10]!
000000000047c960	mov	x29, sp
000000000047c964	bl	__ZN9CDXObjectD2Ev
000000000047c968	ldp	x29, x30, [sp], #0x10
000000000047c96c	b	0x889280 ; symbol stub for: __ZdlPv
```

