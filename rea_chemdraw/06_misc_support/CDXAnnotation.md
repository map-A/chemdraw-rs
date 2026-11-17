# 类反汇编规范：`CDXAnnotation`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXAnnotation::CDXAnnotation(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 34 | Complex |
| `CDXAnnotation::CDXAnnotation(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CDXAnnotation::CDXAnnotation(CDXAnnotation const&)` | 84 | Complex |
| `CDXAnnotation::CDXAnnotation(CDXAnnotation const&)` | 1 | Trivial/Inline |
| `CDXAnnotation::Clone() const` | 18 | Medium |
| `CDXAnnotation::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXAnnotation::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 12 | Medium |
| `CDXAnnotation::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 102 | Complex |
| `CDXAnnotation::WriteAttributesTo(CDXDataSink&) const` | 36 | Complex |
| `CDXAnnotation::XMLWriteAttributes(XMLDataSink&) const` | 86 | Complex |
| `CDXAnnotation::~CDXAnnotation()` | 1 | Trivial/Inline |
| `CDXAnnotation::~CDXAnnotation()` | 5 | Medium |
| `CDXAnnotation::GetTag() const` | 2 | Trivial/Inline |
| `CDXAnnotation::~CDXAnnotation()` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXAnnotation::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13CDXAnnotation17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
000000000016c1a0	sub	sp, sp, #0x80
000000000016c1a4	stp	x22, x21, [sp, #0x50]
000000000016c1a8	stp	x20, x19, [sp, #0x60]
000000000016c1ac	stp	x29, x30, [sp, #0x70]
000000000016c1b0	add	x29, sp, #0x70
000000000016c1b4	mov	x19, x0
000000000016c1b8	mov	w8, #0x1501
000000000016c1bc	cmp	w1, w8
000000000016c1c0	b.eq	0x16c24c
000000000016c1c4	mov	w8, #0x1500
000000000016c1c8	cmp	w1, w8
000000000016c1cc	b.ne	0x16c300
000000000016c1d0	add	x8, sp, #0x8
000000000016c1d4	mov	x0, x2
000000000016c1d8	bl	__Z15UnicodeToStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000016c1dc	add	x0, sp, #0x20
000000000016c1e0	add	x1, sp, #0x8
000000000016c1e4	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016c1e8	add	x20, x19, #0x30
000000000016c1ec	ldrsb	w8, [x19, #0x47]
000000000016c1f0	tbz	w8, #0x1f, 0x16c1fc
000000000016c1f4	ldr	x0, [x20]
000000000016c1f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c1fc	ldr	q0, [sp, #0x20]
000000000016c200	str	q0, [x20]
000000000016c204	ldr	x8, [sp, #0x30]
000000000016c208	str	x8, [x20, #0x10]
000000000016c20c	strb	wzr, [sp, #0x37]
000000000016c210	strb	wzr, [sp, #0x20]
000000000016c214	mov	x21, x19
000000000016c218	ldr	x0, [x21, #0x48]!
000000000016c21c	add	x8, sp, #0x20
000000000016c220	add	x20, x8, #0x18
000000000016c224	cbz	x0, 0x16c238
000000000016c228	str	x0, [x19, #0x50]
000000000016c22c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c230	stp	xzr, xzr, [x21]
000000000016c234	str	xzr, [x21, #0x10]
000000000016c238	ldur	q0, [sp, #0x38]
000000000016c23c	stur	q0, [x19, #0x48]
000000000016c240	ldr	x8, [sp, #0x48]
000000000016c244	str	x8, [x19, #0x58]
000000000016c248	b	0x16c2c4
000000000016c24c	add	x8, sp, #0x8
000000000016c250	mov	x0, x2
000000000016c254	bl	__Z15UnicodeToStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000016c258	add	x0, sp, #0x20
000000000016c25c	add	x1, sp, #0x8
000000000016c260	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016c264	add	x20, x19, #0x60
000000000016c268	ldrsb	w8, [x19, #0x77]
000000000016c26c	tbz	w8, #0x1f, 0x16c278
000000000016c270	ldr	x0, [x20]
000000000016c274	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c278	ldr	q0, [sp, #0x20]
000000000016c27c	str	q0, [x20]
000000000016c280	ldr	x8, [sp, #0x30]
000000000016c284	str	x8, [x20, #0x10]
000000000016c288	strb	wzr, [sp, #0x37]
000000000016c28c	strb	wzr, [sp, #0x20]
000000000016c290	mov	x21, x19
000000000016c294	ldr	x0, [x21, #0x78]!
000000000016c298	add	x8, sp, #0x20
000000000016c29c	add	x20, x8, #0x18
000000000016c2a0	cbz	x0, 0x16c2b4
000000000016c2a4	str	x0, [x19, #0x80]
000000000016c2a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c2ac	stp	xzr, xzr, [x21]
000000000016c2b0	str	xzr, [x21, #0x10]
000000000016c2b4	ldur	q0, [sp, #0x38]
000000000016c2b8	stur	q0, [x19, #0x78]
000000000016c2bc	ldr	x8, [sp, #0x48]
000000000016c2c0	str	x8, [x19, #0x88]
000000000016c2c4	stp	xzr, xzr, [x20]
000000000016c2c8	str	xzr, [x20, #0x10]
000000000016c2cc	ldrsb	w8, [sp, #0x37]
000000000016c2d0	tbz	w8, #0x1f, 0x16c2dc
000000000016c2d4	ldr	x0, [sp, #0x20]
000000000016c2d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c2dc	ldrsb	w8, [sp, #0x1f]
000000000016c2e0	tbz	w8, #0x1f, 0x16c2ec
000000000016c2e4	ldr	x0, [sp, #0x8]
000000000016c2e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c2ec	ldp	x29, x30, [sp, #0x70]
000000000016c2f0	ldp	x20, x19, [sp, #0x60]
000000000016c2f4	ldp	x22, x21, [sp, #0x50]
000000000016c2f8	add	sp, sp, #0x80
000000000016c2fc	ret
000000000016c300	mov	x0, x19
000000000016c304	ldp	x29, x30, [sp, #0x70]
000000000016c308	ldp	x20, x19, [sp, #0x60]
000000000016c30c	ldp	x22, x21, [sp, #0x50]
000000000016c310	add	sp, sp, #0x80
000000000016c314	b	__ZN9CDXObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016c318	b	0x16c31c
000000000016c31c	mov	x19, x0
000000000016c320	ldrsb	w8, [sp, #0x1f]
000000000016c324	tbz	w8, #0x1f, 0x16c330
000000000016c328	ldr	x0, [sp, #0x8]
000000000016c32c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c330	mov	x0, x19
000000000016c334	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXAnnotation::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK13CDXAnnotation18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
000000000016c3c8	sub	sp, sp, #0x60
000000000016c3cc	stp	x22, x21, [sp, #0x30]
000000000016c3d0	stp	x20, x19, [sp, #0x40]
000000000016c3d4	stp	x29, x30, [sp, #0x50]
000000000016c3d8	add	x29, sp, #0x50
000000000016c3dc	mov	x19, x1
000000000016c3e0	mov	x20, x0
000000000016c3e4	bl	__ZNK9CDXObject18XMLWriteAttributesER11XMLDataSink
000000000016c3e8	ldrsb	w8, [x20, #0x47]
000000000016c3ec	tbnz	w8, #0x1f, 0x16c3fc
000000000016c3f0	and	x8, x8, #0xff
000000000016c3f4	cbnz	x8, 0x16c404
000000000016c3f8	b	0x16c45c
000000000016c3fc	ldr	x8, [x20, #0x38]
000000000016c400	cbz	x8, 0x16c45c
000000000016c404	add	x21, x20, #0x30
000000000016c408	adrp	x1, 1961 ; 0x915000
000000000016c40c	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000016c410	mov	x0, sp
000000000016c414	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016c418	add	x8, sp, #0x18
000000000016c41c	mov	x0, sp
000000000016c420	mov	x1, x21
000000000016c424	mov	w2, #0x0
000000000016c428	bl	__Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
000000000016c42c	add	x2, sp, #0x18
000000000016c430	mov	x0, x19
000000000016c434	mov	w1, #0x1500
000000000016c438	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000016c43c	ldrsb	w8, [sp, #0x2f]
000000000016c440	tbz	w8, #0x1f, 0x16c44c
000000000016c444	ldr	x0, [sp, #0x18]
000000000016c448	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c44c	ldrsb	w8, [sp, #0x17]
000000000016c450	tbz	w8, #0x1f, 0x16c45c
000000000016c454	ldr	x0, [sp]
000000000016c458	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c45c	ldrsb	w8, [x20, #0x77]
000000000016c460	tbnz	w8, #0x1f, 0x16c470
000000000016c464	and	x8, x8, #0xff
000000000016c468	cbnz	x8, 0x16c478
000000000016c46c	b	0x16c4d0
000000000016c470	ldr	x8, [x20, #0x68]
000000000016c474	cbz	x8, 0x16c4d0
000000000016c478	add	x20, x20, #0x60
000000000016c47c	adrp	x1, 1961 ; 0x915000
000000000016c480	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000016c484	mov	x0, sp
000000000016c488	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000016c48c	add	x8, sp, #0x18
000000000016c490	mov	x0, sp
000000000016c494	mov	x1, x20
000000000016c498	mov	w2, #0x0
000000000016c49c	bl	__Z15StringToUnicodeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_10CDXCharSet
000000000016c4a0	add	x2, sp, #0x18
000000000016c4a4	mov	x0, x19
000000000016c4a8	mov	w1, #0x1501
000000000016c4ac	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000016c4b0	ldrsb	w8, [sp, #0x2f]
000000000016c4b4	tbz	w8, #0x1f, 0x16c4c0
000000000016c4b8	ldr	x0, [sp, #0x18]
000000000016c4bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c4c0	ldrsb	w8, [sp, #0x17]
000000000016c4c4	tbz	w8, #0x1f, 0x16c4d0
000000000016c4c8	ldr	x0, [sp]
000000000016c4cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c4d0	ldp	x29, x30, [sp, #0x50]
000000000016c4d4	ldp	x20, x19, [sp, #0x40]
000000000016c4d8	ldp	x22, x21, [sp, #0x30]
000000000016c4dc	add	sp, sp, #0x60
000000000016c4e0	ret
000000000016c4e4	b	0x16c4ec
000000000016c4e8	b	0x16c504
000000000016c4ec	mov	x19, x0
000000000016c4f0	ldrsb	w8, [sp, #0x2f]
000000000016c4f4	tbz	w8, #0x1f, 0x16c508
000000000016c4f8	ldr	x0, [sp, #0x18]
000000000016c4fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c500	b	0x16c508
000000000016c504	mov	x19, x0
000000000016c508	ldrsb	w8, [sp, #0x17]
000000000016c50c	tbz	w8, #0x1f, 0x16c518
000000000016c510	ldr	x0, [sp]
000000000016c514	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c518	mov	x0, x19
000000000016c51c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXAnnotation::CDXAnnotation(CDXAnnotation const&)`

- **符号原名**：`__ZN13CDXAnnotationC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
000000000016bfc4	stp	x22, x21, [sp, #-0x30]!
000000000016bfc8	stp	x20, x19, [sp, #0x10]
000000000016bfcc	stp	x29, x30, [sp, #0x20]
000000000016bfd0	add	x29, sp, #0x20
000000000016bfd4	mov	x21, x1
000000000016bfd8	mov	x19, x0
000000000016bfdc	bl	__ZN9CDXObjectC2ERKS_
000000000016bfe0	adrp	x8, 2135 ; 0x9c2000
000000000016bfe4	add	x8, x8, #0xc0
000000000016bfe8	mov	x20, x0
000000000016bfec	str	x8, [x20], #0x30
000000000016bff0	ldrsb	w8, [x21, #0x47]
000000000016bff4	tbnz	w8, #0x1f, 0x16c010
000000000016bff8	add	x8, x21, #0x30
000000000016bffc	ldr	q0, [x8]
000000000016c000	ldr	x8, [x8, #0x10]
000000000016c004	str	x8, [x20, #0x10]
000000000016c008	str	q0, [x20]
000000000016c00c	b	0x16c01c
000000000016c010	ldp	x1, x2, [x21, #0x30]
000000000016c014	mov	x0, x20
000000000016c018	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000016c01c	mov	x0, x19
000000000016c020	str	xzr, [x0, #0x48]!
000000000016c024	stp	xzr, xzr, [x0, #0x8]
000000000016c028	ldp	x1, x2, [x21, #0x48]
000000000016c02c	sub	x8, x2, x1
000000000016c030	asr	x8, x8, #1
000000000016c034	mov	x9, #0x6db7
000000000016c038	movk	x9, #0xb6db, lsl #16
000000000016c03c	movk	x9, #0xdb6d, lsl #32
000000000016c040	movk	x9, #0x6db6, lsl #48
000000000016c044	mul	x3, x8, x9
000000000016c048	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000016c04c	add	x22, x19, #0x60
000000000016c050	ldrsb	w8, [x21, #0x77]
000000000016c054	tbnz	w8, #0x1f, 0x16c070
000000000016c058	add	x8, x21, #0x60
000000000016c05c	ldr	q0, [x8]
000000000016c060	ldr	x8, [x8, #0x10]
000000000016c064	str	x8, [x22, #0x10]
000000000016c068	str	q0, [x22]
000000000016c06c	b	0x16c07c
000000000016c070	ldp	x1, x2, [x21, #0x60]
000000000016c074	mov	x0, x22
000000000016c078	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000016c07c	mov	x0, x19
000000000016c080	str	xzr, [x0, #0x78]!
000000000016c084	stp	xzr, xzr, [x0, #0x8]
000000000016c088	ldp	x1, x2, [x21, #0x78]
000000000016c08c	sub	x8, x2, x1
000000000016c090	asr	x8, x8, #1
000000000016c094	mov	x9, #0x6db7
000000000016c098	movk	x9, #0xb6db, lsl #16
000000000016c09c	movk	x9, #0xdb6d, lsl #32
000000000016c0a0	movk	x9, #0x6db6, lsl #48
000000000016c0a4	mul	x3, x8, x9
000000000016c0a8	bl	__ZNSt3__16vectorI8CDXStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000016c0ac	mov	x0, x19
000000000016c0b0	ldp	x29, x30, [sp, #0x20]
000000000016c0b4	ldp	x20, x19, [sp, #0x10]
000000000016c0b8	ldp	x22, x21, [sp], #0x30
000000000016c0bc	ret
000000000016c0c0	mov	x21, x0
000000000016c0c4	b	0x16c0e4
000000000016c0c8	mov	x21, x0
000000000016c0cc	b	0x16c104
000000000016c0d0	mov	x21, x0
000000000016c0d4	ldrsb	w8, [x19, #0x77]
000000000016c0d8	tbz	w8, #0x1f, 0x16c0e4
000000000016c0dc	ldr	x0, [x22]
000000000016c0e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c0e4	mov	x0, x20
000000000016c0e8	bl	__ZN9CDXStringD1Ev
000000000016c0ec	b	0x16c104
000000000016c0f0	mov	x21, x0
000000000016c0f4	ldrsb	w8, [x19, #0x47]
000000000016c0f8	tbz	w8, #0x1f, 0x16c104
000000000016c0fc	ldr	x0, [x20]
000000000016c100	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c104	mov	x0, x19
000000000016c108	bl	__ZN9CDXObjectD2Ev
000000000016c10c	mov	x0, x21
000000000016c110	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXAnnotation::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK13CDXAnnotation17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000016c338	stp	x20, x19, [sp, #-0x20]!
000000000016c33c	stp	x29, x30, [sp, #0x10]
000000000016c340	add	x29, sp, #0x10
000000000016c344	mov	x19, x1
000000000016c348	mov	x20, x0
000000000016c34c	bl	__ZNK9CDXObject17WriteAttributesToER11CDXDataSink
000000000016c350	ldrsb	w8, [x20, #0x47]
000000000016c354	tbnz	w8, #0x1f, 0x16c3a8
000000000016c358	and	x8, x8, #0xff
000000000016c35c	cbz	x8, 0x16c378
000000000016c360	add	x2, x20, #0x30
000000000016c364	ldr	x8, [x19]
000000000016c368	ldr	x8, [x8, #0x18]
000000000016c36c	mov	x0, x19
000000000016c370	mov	w1, #0x1500
000000000016c374	blr	x8
000000000016c378	ldrsb	w8, [x20, #0x77]
000000000016c37c	tbnz	w8, #0x1f, 0x16c3b4
000000000016c380	and	x8, x8, #0xff
000000000016c384	cbz	x8, 0x16c3bc
000000000016c388	add	x2, x20, #0x60
000000000016c38c	ldr	x8, [x19]
000000000016c390	ldr	x3, [x8, #0x18]
000000000016c394	mov	x0, x19
000000000016c398	mov	w1, #0x1501
000000000016c39c	ldp	x29, x30, [sp, #0x10]
000000000016c3a0	ldp	x20, x19, [sp], #0x20
000000000016c3a4	br	x3
000000000016c3a8	ldr	x8, [x20, #0x38]
000000000016c3ac	cbnz	x8, 0x16c360
000000000016c3b0	b	0x16c378
000000000016c3b4	ldr	x8, [x20, #0x68]
000000000016c3b8	cbnz	x8, 0x16c388
000000000016c3bc	ldp	x29, x30, [sp, #0x10]
000000000016c3c0	ldp	x20, x19, [sp], #0x20
000000000016c3c4	ret
```

### `CDXAnnotation::CDXAnnotation(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13CDXAnnotationC2EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
000000000016bf38	stp	x22, x21, [sp, #-0x30]!
000000000016bf3c	stp	x20, x19, [sp, #0x10]
000000000016bf40	stp	x29, x30, [sp, #0x20]
000000000016bf44	add	x29, sp, #0x20
000000000016bf48	mov	x20, x3
000000000016bf4c	mov	x22, x2
000000000016bf50	mov	x2, x1
000000000016bf54	mov	x19, x0
000000000016bf58	mov	w1, #0x802b
000000000016bf5c	bl	__ZN9CDXObjectC2Eti
000000000016bf60	adrp	x8, 2135 ; 0x9c2000
000000000016bf64	add	x8, x8, #0xc0
000000000016bf68	mov	x21, x0
000000000016bf6c	str	x8, [x21], #0x30
000000000016bf70	mov	x0, x21
000000000016bf74	mov	x1, x22
000000000016bf78	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016bf7c	add	x0, x19, #0x60
000000000016bf80	mov	x1, x20
000000000016bf84	bl	__ZN9CDXStringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000016bf88	mov	x0, x19
000000000016bf8c	ldp	x29, x30, [sp, #0x20]
000000000016bf90	ldp	x20, x19, [sp, #0x10]
000000000016bf94	ldp	x22, x21, [sp], #0x30
000000000016bf98	ret
000000000016bf9c	mov	x20, x0
000000000016bfa0	mov	x0, x21
000000000016bfa4	bl	__ZN9CDXStringD1Ev
000000000016bfa8	b	0x16bfb0
000000000016bfac	mov	x20, x0
000000000016bfb0	mov	x0, x19
000000000016bfb4	bl	__ZN9CDXObjectD2Ev
000000000016bfb8	mov	x0, x20
000000000016bfbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXAnnotation::~CDXAnnotation()`

- **符号原名**：`__ZN13CDXAnnotationD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000016c540	stp	x20, x19, [sp, #-0x20]!
000000000016c544	stp	x29, x30, [sp, #0x10]
000000000016c548	add	x29, sp, #0x10
000000000016c54c	mov	x19, x0
000000000016c550	adrp	x8, 2134 ; 0x9c2000
000000000016c554	add	x8, x8, #0xc0
000000000016c558	str	x8, [x0]
000000000016c55c	ldr	x0, [x0, #0x78]
000000000016c560	cbz	x0, 0x16c56c
000000000016c564	str	x0, [x19, #0x80]
000000000016c568	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c56c	ldrsb	w8, [x19, #0x77]
000000000016c570	tbz	w8, #0x1f, 0x16c57c
000000000016c574	ldr	x0, [x19, #0x60]
000000000016c578	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c57c	ldr	x0, [x19, #0x48]
000000000016c580	cbz	x0, 0x16c58c
000000000016c584	str	x0, [x19, #0x50]
000000000016c588	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c58c	ldrsb	w8, [x19, #0x47]
000000000016c590	tbz	w8, #0x1f, 0x16c59c
000000000016c594	ldr	x0, [x19, #0x30]
000000000016c598	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c59c	mov	x0, x19
000000000016c5a0	ldp	x29, x30, [sp, #0x10]
000000000016c5a4	ldp	x20, x19, [sp], #0x20
000000000016c5a8	b	__ZN9CDXObjectD2Ev
```

### `CDXAnnotation::Clone() const`

- **符号原名**：`__ZNK13CDXAnnotation5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000016c118	stp	x20, x19, [sp, #-0x20]!
000000000016c11c	stp	x29, x30, [sp, #0x10]
000000000016c120	add	x29, sp, #0x10
000000000016c124	mov	x20, x0
000000000016c128	mov	w0, #0x90
000000000016c12c	bl	0x889298 ; symbol stub for: __Znwm
000000000016c130	mov	x19, x0
000000000016c134	mov	x1, x20
000000000016c138	bl	__ZN13CDXAnnotationC2ERKS_
000000000016c13c	mov	x0, x19
000000000016c140	ldp	x29, x30, [sp, #0x10]
000000000016c144	ldp	x20, x19, [sp], #0x20
000000000016c148	ret
000000000016c14c	mov	x20, x0
000000000016c150	mov	x0, x19
000000000016c154	bl	0x889280 ; symbol stub for: __ZdlPv
000000000016c158	mov	x0, x20
000000000016c15c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXAnnotation::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN13CDXAnnotation14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000016c170	mov	w8, #0x1501
000000000016c174	cmp	w2, w8
000000000016c178	b.eq	0x16c190
000000000016c17c	mov	w8, #0x1500
000000000016c180	cmp	w2, w8
000000000016c184	b.ne	0x16c19c
000000000016c188	add	x0, x0, #0x30
000000000016c18c	b	0x16c194
000000000016c190	add	x0, x0, #0x60
000000000016c194	mov	x2, x3
000000000016c198	b	__ZN9CDXString4ReadER13CDXDataSourcem
000000000016c19c	b	__ZN9CDXObject14StoreAttributeER13CDXDataSourcetm
```

### `CDXAnnotation::~CDXAnnotation()`

- **符号原名**：`__ZN13CDXAnnotationD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000016c524	stp	x29, x30, [sp, #-0x10]!
000000000016c528	mov	x29, sp
000000000016c52c	bl	__ZN13CDXAnnotationD2Ev
000000000016c530	ldp	x29, x30, [sp], #0x10
000000000016c534	b	0x889280 ; symbol stub for: __ZdlPv
```

