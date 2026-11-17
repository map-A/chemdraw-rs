# 类反汇编规范：`CDXRLogicItem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXRLogicItem::CDXRLogicItem(int)` | 48 | Complex |
| `CDXRLogicItem::CDXRLogicItem(int)` | 1 | Trivial/Inline |
| `CDXRLogicItem::CDXRLogicItem(CDXRLogicItem const&)` | 69 | Complex |
| `CDXRLogicItem::CDXRLogicItem(CDXRLogicItem const&)` | 1 | Trivial/Inline |
| `CDXRLogicItem::Clone() const` | 18 | Medium |
| `CDXRLogicItem::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXRLogicItem::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 56 | Complex |
| `CDXRLogicItem::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `CDXRLogicItem::WriteAttributesTo(CDXDataSink&) const` | 30 | Medium |
| `CDXRLogicItem::XMLWriteAttributes(XMLDataSink&) const` | 28 | Medium |
| `CDXRLogicItem::~CDXRLogicItem()` | 1 | Trivial/Inline |
| `CDXRLogicItem::~CDXRLogicItem()` | 5 | Medium |
| `CDXRLogicItem::GetTag() const` | 2 | Trivial/Inline |
| `CDXRLogicItem::~CDXRLogicItem()` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXRLogicItem::CDXRLogicItem(CDXRLogicItem const&)`

- **符号原名**：`__ZN13CDXRLogicItemC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
000000000075ba8c	stp	x22, x21, [sp, #-0x30]!
000000000075ba90	stp	x20, x19, [sp, #0x10]
000000000075ba94	stp	x29, x30, [sp, #0x20]
000000000075ba98	add	x29, sp, #0x20
000000000075ba9c	mov	x21, x1
000000000075baa0	mov	x19, x0
000000000075baa4	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000075baa8	adrp	x8, 636 ; 0x9d7000
000000000075baac	add	x8, x8, #0xec8
000000000075bab0	str	x8, [x0]
000000000075bab4	add	x20, x0, #0x138
000000000075bab8	ldrsb	w8, [x21, #0x14f]
000000000075babc	tbnz	w8, #0x1f, 0x75bad8
000000000075bac0	add	x8, x21, #0x138
000000000075bac4	ldr	q0, [x8]
000000000075bac8	ldr	x8, [x8, #0x10]
000000000075bacc	str	x8, [x20, #0x10]
000000000075bad0	str	q0, [x20]
000000000075bad4	b	0x75bae4
000000000075bad8	ldp	x1, x2, [x21, #0x138]
000000000075badc	mov	x0, x20
000000000075bae0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000075bae4	add	x22, x19, #0x150
000000000075bae8	ldrsb	w8, [x21, #0x167]
000000000075baec	tbnz	w8, #0x1f, 0x75bb08
000000000075baf0	add	x8, x21, #0x150
000000000075baf4	ldr	q0, [x8]
000000000075baf8	ldr	x8, [x8, #0x10]
000000000075bafc	str	x8, [x22, #0x10]
000000000075bb00	str	q0, [x22]
000000000075bb04	b	0x75bb14
000000000075bb08	ldp	x1, x2, [x21, #0x150]
000000000075bb0c	mov	x0, x22
000000000075bb10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000075bb14	add	x0, x19, #0x168
000000000075bb18	ldrsb	w8, [x21, #0x17f]
000000000075bb1c	tbnz	w8, #0x1f, 0x75bb38
000000000075bb20	add	x8, x21, #0x168
000000000075bb24	ldr	q0, [x8]
000000000075bb28	ldr	x8, [x8, #0x10]
000000000075bb2c	str	x8, [x0, #0x10]
000000000075bb30	str	q0, [x0]
000000000075bb34	b	0x75bb40
000000000075bb38	ldp	x1, x2, [x21, #0x168]
000000000075bb3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000075bb40	ldrb	w8, [x21, #0x180]
000000000075bb44	strb	w8, [x19, #0x180]
000000000075bb48	mov	x0, x19
000000000075bb4c	ldp	x29, x30, [sp, #0x20]
000000000075bb50	ldp	x20, x19, [sp, #0x10]
000000000075bb54	ldp	x22, x21, [sp], #0x30
000000000075bb58	ret
000000000075bb5c	mov	x21, x0
000000000075bb60	ldrsb	w8, [x19, #0x167]
000000000075bb64	tbz	w8, #0x1f, 0x75bb78
000000000075bb68	ldr	x0, [x22]
000000000075bb6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075bb70	b	0x75bb78
000000000075bb74	mov	x21, x0
000000000075bb78	ldrsb	w8, [x19, #0x14f]
000000000075bb7c	tbz	w8, #0x1f, 0x75bb90
000000000075bb80	ldr	x0, [x20]
000000000075bb84	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075bb88	b	0x75bb90
000000000075bb8c	mov	x21, x0
000000000075bb90	mov	x0, x19
000000000075bb94	bl	__ZN16CDXGraphicObjectD2Ev
000000000075bb98	mov	x0, x21
000000000075bb9c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXRLogicItem::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN13CDXRLogicItem14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
000000000075bbfc	sub	sp, sp, #0x40
000000000075bc00	stp	x20, x19, [sp, #0x20]
000000000075bc04	stp	x29, x30, [sp, #0x30]
000000000075bc08	add	x29, sp, #0x30
000000000075bc0c	mov	x19, x0
000000000075bc10	mov	w8, #-0x1400
000000000075bc14	add	w8, w2, w8
000000000075bc18	cmp	w8, #0x3
000000000075bc1c	b.hi	0x75bc70
000000000075bc20	adrp	x9, 530 ; 0x96d000
000000000075bc24	add	x9, x9, #0x160
000000000075bc28	adr	x10, #16
000000000075bc2c	ldrb	w11, [x9, x8]
000000000075bc30	add	x10, x10, x11, lsl #2
000000000075bc34	br	x10
000000000075bc38	add	x8, sp, #0x8
000000000075bc3c	mov	x0, x1
000000000075bc40	mov	x1, x3
000000000075bc44	bl	__ZN13CDXDataSource9GetStringEm
000000000075bc48	add	x20, x19, #0x150
000000000075bc4c	ldrsb	w8, [x19, #0x167]
000000000075bc50	tbz	w8, #0x1f, 0x75bc5c
000000000075bc54	ldr	x0, [x20]
000000000075bc58	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075bc5c	ldur	q0, [sp, #0x8]
000000000075bc60	str	q0, [x20]
000000000075bc64	ldr	x8, [sp, #0x18]
000000000075bc68	str	x8, [x20, #0x10]
000000000075bc6c	b	0x75bcac
000000000075bc70	mov	x0, x19
000000000075bc74	ldp	x29, x30, [sp, #0x30]
000000000075bc78	ldp	x20, x19, [sp, #0x20]
000000000075bc7c	add	sp, sp, #0x40
000000000075bc80	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
000000000075bc84	add	x8, sp, #0x8
000000000075bc88	mov	x0, x1
000000000075bc8c	mov	x1, x3
000000000075bc90	bl	__ZN13CDXDataSource9GetStringEm
000000000075bc94	add	x20, x19, #0x138
000000000075bc98	ldrsb	w8, [x19, #0x14f]
000000000075bc9c	tbz	w8, #0x1f, 0x75bc5c
000000000075bca0	b	0x75bc54
000000000075bca4	mov	w8, #0x1
000000000075bca8	strb	w8, [x19, #0x180]
000000000075bcac	ldp	x29, x30, [sp, #0x30]
000000000075bcb0	ldp	x20, x19, [sp, #0x20]
000000000075bcb4	add	sp, sp, #0x40
000000000075bcb8	ret
000000000075bcbc	add	x8, sp, #0x8
000000000075bcc0	mov	x0, x1
000000000075bcc4	mov	x1, x3
000000000075bcc8	bl	__ZN13CDXDataSource9GetStringEm
000000000075bccc	add	x20, x19, #0x168
000000000075bcd0	ldrsb	w8, [x19, #0x17f]
000000000075bcd4	tbz	w8, #0x1f, 0x75bc5c
000000000075bcd8	b	0x75bc54
```

### `CDXRLogicItem::CDXRLogicItem(int)`

- **符号原名**：`__ZN13CDXRLogicItemC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000075b9c8	stp	x22, x21, [sp, #-0x30]!
000000000075b9cc	stp	x20, x19, [sp, #0x10]
000000000075b9d0	stp	x29, x30, [sp, #0x20]
000000000075b9d4	add	x29, sp, #0x20
000000000075b9d8	mov	x2, x1
000000000075b9dc	mov	x19, x0
000000000075b9e0	mov	w1, #0x8029
000000000075b9e4	bl	__ZN16CDXGraphicObjectC2Eti
000000000075b9e8	adrp	x8, 636 ; 0x9d7000
000000000075b9ec	add	x8, x8, #0xec8
000000000075b9f0	str	x8, [x0]
000000000075b9f4	add	x20, x0, #0x138
000000000075b9f8	adrp	x1, 442 ; 0x915000
000000000075b9fc	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000075ba00	mov	x0, x20
000000000075ba04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000075ba08	add	x22, x19, #0x150
000000000075ba0c	adrp	x1, 442 ; 0x915000
000000000075ba10	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000075ba14	mov	x0, x22
000000000075ba18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000075ba1c	add	x0, x19, #0x168
000000000075ba20	adrp	x1, 442 ; 0x915000
000000000075ba24	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000075ba28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000075ba2c	strb	wzr, [x19, #0x180]
000000000075ba30	mov	x0, x19
000000000075ba34	ldp	x29, x30, [sp, #0x20]
000000000075ba38	ldp	x20, x19, [sp, #0x10]
000000000075ba3c	ldp	x22, x21, [sp], #0x30
000000000075ba40	ret
000000000075ba44	mov	x21, x0
000000000075ba48	ldrsb	w8, [x19, #0x167]
000000000075ba4c	tbz	w8, #0x1f, 0x75ba60
000000000075ba50	ldr	x0, [x22]
000000000075ba54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075ba58	b	0x75ba60
000000000075ba5c	mov	x21, x0
000000000075ba60	ldrsb	w8, [x19, #0x14f]
000000000075ba64	tbz	w8, #0x1f, 0x75ba78
000000000075ba68	ldr	x0, [x20]
000000000075ba6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075ba70	b	0x75ba78
000000000075ba74	mov	x21, x0
000000000075ba78	mov	x0, x19
000000000075ba7c	bl	__ZN16CDXGraphicObjectD2Ev
000000000075ba80	mov	x0, x21
000000000075ba84	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXRLogicItem::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK13CDXRLogicItem17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000075bd30	stp	x20, x19, [sp, #-0x20]!
000000000075bd34	stp	x29, x30, [sp, #0x10]
000000000075bd38	add	x29, sp, #0x10
000000000075bd3c	mov	x19, x1
000000000075bd40	mov	x20, x0
000000000075bd44	add	x2, x0, #0x150
000000000075bd48	mov	x0, x1
000000000075bd4c	mov	w1, #0x1400
000000000075bd50	bl	__ZN11CDXDataSink18PutAttributeStringEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000075bd54	add	x2, x20, #0x138
000000000075bd58	mov	x0, x19
000000000075bd5c	mov	w1, #0x1401
000000000075bd60	bl	__ZN11CDXDataSink18PutAttributeStringEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000075bd64	add	x2, x20, #0x168
000000000075bd68	mov	x0, x19
000000000075bd6c	mov	w1, #0x1403
000000000075bd70	bl	__ZN11CDXDataSink18PutAttributeStringEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000075bd74	ldrb	w8, [x20, #0x180]
000000000075bd78	cbz	w8, 0x75bd94
000000000075bd7c	mov	x0, x19
000000000075bd80	mov	w1, #0x1402
000000000075bd84	bl	__ZN11CDXDataSink3PutEt
000000000075bd88	mov	x0, x19
000000000075bd8c	mov	w1, #0x0
000000000075bd90	bl	__ZN11CDXDataSink3PutEt
000000000075bd94	mov	x0, x20
000000000075bd98	mov	x1, x19
000000000075bd9c	ldp	x29, x30, [sp, #0x10]
000000000075bda0	ldp	x20, x19, [sp], #0x20
000000000075bda4	b	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
```

### `CDXRLogicItem::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK13CDXRLogicItem18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000075bda8	stp	x20, x19, [sp, #-0x20]!
000000000075bdac	stp	x29, x30, [sp, #0x10]
000000000075bdb0	add	x29, sp, #0x10
000000000075bdb4	mov	x19, x1
000000000075bdb8	mov	x20, x0
000000000075bdbc	add	x2, x0, #0x150
000000000075bdc0	mov	x0, x1
000000000075bdc4	mov	w1, #0x1400
000000000075bdc8	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000075bdcc	add	x2, x20, #0x138
000000000075bdd0	mov	x0, x19
000000000075bdd4	mov	w1, #0x1401
000000000075bdd8	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000075bddc	add	x2, x20, #0x168
000000000075bde0	mov	x0, x19
000000000075bde4	mov	w1, #0x1403
000000000075bde8	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000075bdec	ldrb	w8, [x20, #0x180]
000000000075bdf0	cbz	w8, 0x75be04
000000000075bdf4	mov	x0, x19
000000000075bdf8	mov	w1, #0x1402
000000000075bdfc	mov	w2, #0x1
000000000075be00	bl	__Z17CDXMLPutAttributeR11XMLDataSinktb
000000000075be04	mov	x0, x20
000000000075be08	mov	x1, x19
000000000075be0c	ldp	x29, x30, [sp, #0x10]
000000000075be10	ldp	x20, x19, [sp], #0x20
000000000075be14	b	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
```

### `CDXRLogicItem::~CDXRLogicItem()`

- **符号原名**：`__ZN13CDXRLogicItemD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000075be58	stp	x20, x19, [sp, #-0x20]!
000000000075be5c	stp	x29, x30, [sp, #0x10]
000000000075be60	add	x29, sp, #0x10
000000000075be64	mov	x19, x0
000000000075be68	adrp	x8, 636 ; 0x9d7000
000000000075be6c	add	x8, x8, #0xec8
000000000075be70	str	x8, [x0]
000000000075be74	ldrsb	w8, [x0, #0x17f]
000000000075be78	tbz	w8, #0x1f, 0x75be84
000000000075be7c	ldr	x0, [x19, #0x168]
000000000075be80	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075be84	ldrsb	w8, [x19, #0x167]
000000000075be88	tbz	w8, #0x1f, 0x75be94
000000000075be8c	ldr	x0, [x19, #0x150]
000000000075be90	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075be94	ldrsb	w8, [x19, #0x14f]
000000000075be98	tbz	w8, #0x1f, 0x75bea4
000000000075be9c	ldr	x0, [x19, #0x138]
000000000075bea0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075bea4	mov	x0, x19
000000000075bea8	ldp	x29, x30, [sp, #0x10]
000000000075beac	ldp	x20, x19, [sp], #0x20
000000000075beb0	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXRLogicItem::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13CDXRLogicItem17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
000000000075bcdc	mov	w8, #-0x1400
000000000075bce0	add	w8, w1, w8
000000000075bce4	cmp	w8, #0x3
000000000075bce8	b.hi	0x75bd0c
000000000075bcec	adrp	x9, 530 ; 0x96d000
000000000075bcf0	add	x9, x9, #0x164
000000000075bcf4	adr	x10, #16
000000000075bcf8	ldrb	w11, [x9, x8]
000000000075bcfc	add	x10, x10, x11, lsl #2
000000000075bd00	br	x10
000000000075bd04	add	x0, x0, #0x150
000000000075bd08	b	0x75bd28
000000000075bd0c	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000075bd10	add	x0, x0, #0x138
000000000075bd14	b	0x75bd28
000000000075bd18	mov	w8, #0x1
000000000075bd1c	strb	w8, [x0, #0x180]
000000000075bd20	ret
000000000075bd24	add	x0, x0, #0x168
000000000075bd28	mov	x1, x2
000000000075bd2c	b	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
```

### `CDXRLogicItem::Clone() const`

- **符号原名**：`__ZNK13CDXRLogicItem5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000075bba4	stp	x20, x19, [sp, #-0x20]!
000000000075bba8	stp	x29, x30, [sp, #0x10]
000000000075bbac	add	x29, sp, #0x10
000000000075bbb0	mov	x20, x0
000000000075bbb4	mov	w0, #0x188
000000000075bbb8	bl	0x889298 ; symbol stub for: __Znwm
000000000075bbbc	mov	x19, x0
000000000075bbc0	mov	x1, x20
000000000075bbc4	bl	__ZN13CDXRLogicItemC2ERKS_
000000000075bbc8	mov	x0, x19
000000000075bbcc	ldp	x29, x30, [sp, #0x10]
000000000075bbd0	ldp	x20, x19, [sp], #0x20
000000000075bbd4	ret
000000000075bbd8	mov	x20, x0
000000000075bbdc	mov	x0, x19
000000000075bbe0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075bbe4	mov	x0, x20
000000000075bbe8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXRLogicItem::~CDXRLogicItem()`

- **符号原名**：`__ZN13CDXRLogicItemD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000075be3c	stp	x29, x30, [sp, #-0x10]!
000000000075be40	mov	x29, sp
000000000075be44	bl	__ZN13CDXRLogicItemD2Ev
000000000075be48	ldp	x29, x30, [sp], #0x10
000000000075be4c	b	0x889280 ; symbol stub for: __ZdlPv
```

