# 类反汇编规范：`CDXCrossReference`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXCrossReference::CDXCrossReference(int)` | 15 | Medium |
| `CDXCrossReference::CDXCrossReference(int)` | 15 | Medium |
| `CDXCrossReference::CDXCrossReference(CDXCrossReference const&)` | 87 | Complex |
| `CDXCrossReference::CDXCrossReference(CDXCrossReference const&)` | 1 | Trivial/Inline |
| `CDXCrossReference::Clone() const` | 18 | Medium |
| `CDXCrossReference::XMLObjectName() const` | 4 | Trivial/Inline |
| `CDXCrossReference::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)` | 139 | Complex |
| `CDXCrossReference::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 13 | Medium |
| `CDXCrossReference::WriteAttributesTo(CDXDataSink&) const` | 138 | Complex |
| `CDXCrossReference::XMLWriteAttributes(XMLDataSink&) const` | 54 | Complex |
| `CDXCrossReference::~CDXCrossReference()` | 1 | Trivial/Inline |
| `CDXCrossReference::~CDXCrossReference()` | 5 | Medium |
| `CDXCrossReference::GetTag() const` | 2 | Trivial/Inline |
| `CDXCrossReference::~CDXCrossReference()` | 27 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXCrossReference::StoreAttribute(CDXDataSource&, unsigned short, unsigned long)`

- **符号原名**：`__ZN17CDXCrossReference14StoreAttributeER13CDXDataSourcetm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：139 行

```asm
000000000004ce94	sub	sp, sp, #0x50
000000000004ce98	stp	x22, x21, [sp, #0x20]
000000000004ce9c	stp	x20, x19, [sp, #0x30]
000000000004cea0	stp	x29, x30, [sp, #0x40]
000000000004cea4	add	x29, sp, #0x40
000000000004cea8	mov	x20, x3
000000000004ceac	mov	x19, x0
000000000004ceb0	sub	w8, w2, #0xf00
000000000004ceb4	cmp	w8, #0x3
000000000004ceb8	b.hi	0x4cf24
000000000004cebc	adrp	x9, 2316 ; 0x958000
000000000004cec0	add	x9, x9, #0x9ea
000000000004cec4	adr	x10, #16
000000000004cec8	ldrb	w11, [x9, x8]
000000000004cecc	add	x10, x10, x11, lsl #2
000000000004ced0	br	x10
000000000004ced4	add	x21, x19, #0x138
000000000004ced8	add	x8, sp, #0x8
000000000004cedc	mov	x0, x1
000000000004cee0	mov	x1, x20
000000000004cee4	bl	__ZN13CDXDataSource9GetStringEm
000000000004cee8	ldrsb	w8, [x19, #0x14f]
000000000004ceec	tbz	w8, #0x1f, 0x4cef8
000000000004cef0	ldr	x0, [x21]
000000000004cef4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004cef8	ldur	q0, [sp, #0x8]
000000000004cefc	str	q0, [x21]
000000000004cf00	ldr	x8, [sp, #0x18]
000000000004cf04	str	x8, [x21, #0x10]
000000000004cf08	cmp	x20, #0x2
000000000004cf0c	b.lo	0x4d05c
000000000004cf10	ldrsb	w8, [x19, #0x14f]
000000000004cf14	tbnz	w8, #0x1f, 0x4d070
000000000004cf18	ldrb	w9, [x19, #0x139]
000000000004cf1c	cbnz	w9, 0x4d05c
000000000004cf20	b	0x4d02c
000000000004cf24	mov	x0, x19
000000000004cf28	mov	x3, x20
000000000004cf2c	ldp	x29, x30, [sp, #0x40]
000000000004cf30	ldp	x20, x19, [sp, #0x30]
000000000004cf34	ldp	x22, x21, [sp, #0x20]
000000000004cf38	add	sp, sp, #0x50
000000000004cf3c	b	__ZN16CDXGraphicObject14StoreAttributeER13CDXDataSourcetm
000000000004cf40	add	x21, x19, #0x150
000000000004cf44	add	x8, sp, #0x8
000000000004cf48	mov	x0, x1
000000000004cf4c	mov	x1, x20
000000000004cf50	bl	__ZN13CDXDataSource9GetStringEm
000000000004cf54	ldrsb	w8, [x19, #0x167]
000000000004cf58	tbz	w8, #0x1f, 0x4cf64
000000000004cf5c	ldr	x0, [x21]
000000000004cf60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004cf64	ldur	q0, [sp, #0x8]
000000000004cf68	str	q0, [x21]
000000000004cf6c	ldr	x8, [sp, #0x18]
000000000004cf70	str	x8, [x21, #0x10]
000000000004cf74	cmp	x20, #0x2
000000000004cf78	b.lo	0x4d05c
000000000004cf7c	ldrsb	w8, [x19, #0x167]
000000000004cf80	tbnz	w8, #0x1f, 0x4d084
000000000004cf84	ldrb	w9, [x19, #0x151]
000000000004cf88	cbnz	w9, 0x4d05c
000000000004cf8c	b	0x4d02c
000000000004cf90	add	x21, x19, #0x168
000000000004cf94	add	x8, sp, #0x8
000000000004cf98	mov	x0, x1
000000000004cf9c	mov	x1, x20
000000000004cfa0	bl	__ZN13CDXDataSource9GetStringEm
000000000004cfa4	ldrsb	w8, [x19, #0x17f]
000000000004cfa8	tbz	w8, #0x1f, 0x4cfb4
000000000004cfac	ldr	x0, [x21]
000000000004cfb0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004cfb4	ldur	q0, [sp, #0x8]
000000000004cfb8	str	q0, [x21]
000000000004cfbc	ldr	x8, [sp, #0x18]
000000000004cfc0	str	x8, [x21, #0x10]
000000000004cfc4	cmp	x20, #0x2
000000000004cfc8	b.lo	0x4d05c
000000000004cfcc	ldrsb	w8, [x19, #0x17f]
000000000004cfd0	tbnz	w8, #0x1f, 0x4d098
000000000004cfd4	ldrb	w9, [x19, #0x169]
000000000004cfd8	cbnz	w9, 0x4d05c
000000000004cfdc	b	0x4d02c
000000000004cfe0	add	x21, x19, #0x180
000000000004cfe4	add	x8, sp, #0x8
000000000004cfe8	mov	x0, x1
000000000004cfec	mov	x1, x20
000000000004cff0	bl	__ZN13CDXDataSource9GetStringEm
000000000004cff4	ldrsb	w8, [x19, #0x197]
000000000004cff8	tbz	w8, #0x1f, 0x4d004
000000000004cffc	ldr	x0, [x21]
000000000004d000	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d004	ldur	q0, [sp, #0x8]
000000000004d008	str	q0, [x21]
000000000004d00c	ldr	x8, [sp, #0x18]
000000000004d010	str	x8, [x21, #0x10]
000000000004d014	cmp	x20, #0x2
000000000004d018	b.lo	0x4d05c
000000000004d01c	ldrsb	w8, [x19, #0x197]
000000000004d020	tbnz	w8, #0x1f, 0x4d0ac
000000000004d024	ldrb	w9, [x19, #0x181]
000000000004d028	cbnz	w9, 0x4d05c
000000000004d02c	and	x8, x8, #0xff
000000000004d030	mov	x9, x21
000000000004d034	ldrsb	w9, [x9]
000000000004d038	mov	w10, #0xa
000000000004d03c	mov	w11, #0x2
000000000004d040	madd	w9, w9, w10, w11
000000000004d044	cmp	w9, w8
000000000004d048	csel	w8, w9, w8, lt
000000000004d04c	sxtw	x2, w8
000000000004d050	mov	x0, x21
000000000004d054	mov	x1, #0x0
000000000004d058	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000004d05c	ldp	x29, x30, [sp, #0x40]
000000000004d060	ldp	x20, x19, [sp, #0x30]
000000000004d064	ldp	x22, x21, [sp, #0x20]
000000000004d068	add	sp, sp, #0x50
000000000004d06c	ret
000000000004d070	ldr	x9, [x21]
000000000004d074	ldrb	w8, [x9, #0x1]
000000000004d078	cbnz	w8, 0x4d05c
000000000004d07c	ldr	x8, [x19, #0x140]
000000000004d080	b	0x4d034
000000000004d084	ldr	x9, [x21]
000000000004d088	ldrb	w8, [x9, #0x1]
000000000004d08c	cbnz	w8, 0x4d05c
000000000004d090	ldr	x8, [x19, #0x158]
000000000004d094	b	0x4d034
000000000004d098	ldr	x9, [x21]
000000000004d09c	ldrb	w8, [x9, #0x1]
000000000004d0a0	cbnz	w8, 0x4d05c
000000000004d0a4	ldr	x8, [x19, #0x170]
000000000004d0a8	b	0x4d034
000000000004d0ac	ldr	x9, [x21]
000000000004d0b0	ldrb	w8, [x9, #0x1]
000000000004d0b4	cbnz	w8, 0x4d05c
000000000004d0b8	ldr	x8, [x19, #0x188]
000000000004d0bc	b	0x4d034
```

### `CDXCrossReference::WriteAttributesTo(CDXDataSink&) const`

- **符号原名**：`__ZNK17CDXCrossReference17WriteAttributesToER11CDXDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
000000000004d0f4	stp	x20, x19, [sp, #-0x20]!
000000000004d0f8	stp	x29, x30, [sp, #0x10]
000000000004d0fc	add	x29, sp, #0x10
000000000004d100	mov	x19, x1
000000000004d104	mov	x20, x0
000000000004d108	bl	__ZNK16CDXGraphicObject17WriteAttributesToER11CDXDataSink
000000000004d10c	ldrsb	w8, [x20, #0x14f]
000000000004d110	tbnz	w8, #0x1f, 0x4d120
000000000004d114	and	x8, x8, #0xff
000000000004d118	cbnz	x8, 0x4d128
000000000004d11c	b	0x4d18c
000000000004d120	ldr	x8, [x20, #0x140]
000000000004d124	cbz	x8, 0x4d18c
000000000004d128	mov	x0, x19
000000000004d12c	mov	w1, #0xf00
000000000004d130	bl	__ZN11CDXDataSink3PutEt
000000000004d134	ldrsb	w8, [x20, #0x14f]
000000000004d138	tbnz	w8, #0x1f, 0x4d144
000000000004d13c	and	x8, x8, #0xff
000000000004d140	b	0x4d148
000000000004d144	ldr	x8, [x20, #0x140]
000000000004d148	add	w8, w8, #0x2
000000000004d14c	and	w1, w8, #0xffff
000000000004d150	mov	x0, x19
000000000004d154	bl	__ZN11CDXDataSink3PutEt
000000000004d158	mov	x0, x19
000000000004d15c	mov	w1, #0x0
000000000004d160	bl	__ZN11CDXDataSink3PutEt
000000000004d164	ldrsb	w8, [x20, #0x14f]
000000000004d168	tbnz	w8, #0x1f, 0x4d178
000000000004d16c	add	x1, x20, #0x138
000000000004d170	and	x2, x8, #0xff
000000000004d174	b	0x4d17c
000000000004d178	ldp	x1, x2, [x20, #0x138]
000000000004d17c	ldr	x8, [x19]
000000000004d180	ldr	x8, [x8, #0x10]
000000000004d184	mov	x0, x19
000000000004d188	blr	x8
000000000004d18c	ldrsb	w8, [x20, #0x167]
000000000004d190	tbnz	w8, #0x1f, 0x4d1a0
000000000004d194	and	x8, x8, #0xff
000000000004d198	cbnz	x8, 0x4d1a8
000000000004d19c	b	0x4d20c
000000000004d1a0	ldr	x8, [x20, #0x158]
000000000004d1a4	cbz	x8, 0x4d20c
000000000004d1a8	mov	x0, x19
000000000004d1ac	mov	w1, #0xf01
000000000004d1b0	bl	__ZN11CDXDataSink3PutEt
000000000004d1b4	ldrsb	w8, [x20, #0x167]
000000000004d1b8	tbnz	w8, #0x1f, 0x4d1c4
000000000004d1bc	and	x8, x8, #0xff
000000000004d1c0	b	0x4d1c8
000000000004d1c4	ldr	x8, [x20, #0x158]
000000000004d1c8	add	w8, w8, #0x2
000000000004d1cc	and	w1, w8, #0xffff
000000000004d1d0	mov	x0, x19
000000000004d1d4	bl	__ZN11CDXDataSink3PutEt
000000000004d1d8	mov	x0, x19
000000000004d1dc	mov	w1, #0x0
000000000004d1e0	bl	__ZN11CDXDataSink3PutEt
000000000004d1e4	ldrsb	w8, [x20, #0x167]
000000000004d1e8	tbnz	w8, #0x1f, 0x4d1f8
000000000004d1ec	add	x1, x20, #0x150
000000000004d1f0	and	x2, x8, #0xff
000000000004d1f4	b	0x4d1fc
000000000004d1f8	ldp	x1, x2, [x20, #0x150]
000000000004d1fc	ldr	x8, [x19]
000000000004d200	ldr	x8, [x8, #0x10]
000000000004d204	mov	x0, x19
000000000004d208	blr	x8
000000000004d20c	ldrsb	w8, [x20, #0x17f]
000000000004d210	tbnz	w8, #0x1f, 0x4d220
000000000004d214	and	x8, x8, #0xff
000000000004d218	cbnz	x8, 0x4d228
000000000004d21c	b	0x4d28c
000000000004d220	ldr	x8, [x20, #0x170]
000000000004d224	cbz	x8, 0x4d28c
000000000004d228	mov	x0, x19
000000000004d22c	mov	w1, #0xf02
000000000004d230	bl	__ZN11CDXDataSink3PutEt
000000000004d234	ldrsb	w8, [x20, #0x17f]
000000000004d238	tbnz	w8, #0x1f, 0x4d244
000000000004d23c	and	x8, x8, #0xff
000000000004d240	b	0x4d248
000000000004d244	ldr	x8, [x20, #0x170]
000000000004d248	add	w8, w8, #0x2
000000000004d24c	and	w1, w8, #0xffff
000000000004d250	mov	x0, x19
000000000004d254	bl	__ZN11CDXDataSink3PutEt
000000000004d258	mov	x0, x19
000000000004d25c	mov	w1, #0x0
000000000004d260	bl	__ZN11CDXDataSink3PutEt
000000000004d264	ldrsb	w8, [x20, #0x17f]
000000000004d268	tbnz	w8, #0x1f, 0x4d278
000000000004d26c	add	x1, x20, #0x168
000000000004d270	and	x2, x8, #0xff
000000000004d274	b	0x4d27c
000000000004d278	ldp	x1, x2, [x20, #0x168]
000000000004d27c	ldr	x8, [x19]
000000000004d280	ldr	x8, [x8, #0x10]
000000000004d284	mov	x0, x19
000000000004d288	blr	x8
000000000004d28c	ldrsb	w8, [x20, #0x197]
000000000004d290	tbnz	w8, #0x1f, 0x4d2b8
000000000004d294	and	x8, x8, #0xff
000000000004d298	cbz	x8, 0x4d2c0
000000000004d29c	mov	x0, x19
000000000004d2a0	mov	w1, #0xf03
000000000004d2a4	bl	__ZN11CDXDataSink3PutEt
000000000004d2a8	ldrsb	w8, [x20, #0x197]
000000000004d2ac	tbnz	w8, #0x1f, 0x4d2cc
000000000004d2b0	and	x8, x8, #0xff
000000000004d2b4	b	0x4d2d0
000000000004d2b8	ldr	x8, [x20, #0x188]
000000000004d2bc	cbnz	x8, 0x4d29c
000000000004d2c0	ldp	x29, x30, [sp, #0x10]
000000000004d2c4	ldp	x20, x19, [sp], #0x20
000000000004d2c8	ret
000000000004d2cc	ldr	x8, [x20, #0x188]
000000000004d2d0	add	w8, w8, #0x2
000000000004d2d4	and	w1, w8, #0xffff
000000000004d2d8	mov	x0, x19
000000000004d2dc	bl	__ZN11CDXDataSink3PutEt
000000000004d2e0	mov	x0, x19
000000000004d2e4	mov	w1, #0x0
000000000004d2e8	bl	__ZN11CDXDataSink3PutEt
000000000004d2ec	ldrsb	w8, [x20, #0x197]
000000000004d2f0	tbnz	w8, #0x1f, 0x4d300
000000000004d2f4	add	x1, x20, #0x180
000000000004d2f8	and	x2, x8, #0xff
000000000004d2fc	b	0x4d304
000000000004d300	ldp	x1, x2, [x20, #0x180]
000000000004d304	ldr	x8, [x19]
000000000004d308	ldr	x3, [x8, #0x10]
000000000004d30c	mov	x0, x19
000000000004d310	ldp	x29, x30, [sp, #0x10]
000000000004d314	ldp	x20, x19, [sp], #0x20
000000000004d318	br	x3
```

### `CDXCrossReference::CDXCrossReference(CDXCrossReference const&)`

- **符号原名**：`__ZN17CDXCrossReferenceC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
000000000004ccdc	stp	x24, x23, [sp, #-0x40]!
000000000004cce0	stp	x22, x21, [sp, #0x10]
000000000004cce4	stp	x20, x19, [sp, #0x20]
000000000004cce8	stp	x29, x30, [sp, #0x30]
000000000004ccec	add	x29, sp, #0x30
000000000004ccf0	mov	x22, x1
000000000004ccf4	mov	x19, x0
000000000004ccf8	bl	__ZN16CDXGraphicObjectC2ERKS_
000000000004ccfc	adrp	x8, 2393 ; 0x9a5000
000000000004cd00	add	x8, x8, #0xfa8
000000000004cd04	str	x8, [x0]
000000000004cd08	add	x20, x0, #0x138
000000000004cd0c	ldrsb	w8, [x22, #0x14f]
000000000004cd10	tbnz	w8, #0x1f, 0x4cd2c
000000000004cd14	add	x8, x22, #0x138
000000000004cd18	ldr	q0, [x8]
000000000004cd1c	ldr	x8, [x8, #0x10]
000000000004cd20	str	x8, [x20, #0x10]
000000000004cd24	str	q0, [x20]
000000000004cd28	b	0x4cd38
000000000004cd2c	ldp	x1, x2, [x22, #0x138]
000000000004cd30	mov	x0, x20
000000000004cd34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000004cd38	add	x21, x19, #0x150
000000000004cd3c	ldrsb	w8, [x22, #0x167]
000000000004cd40	tbnz	w8, #0x1f, 0x4cd5c
000000000004cd44	add	x8, x22, #0x150
000000000004cd48	ldr	q0, [x8]
000000000004cd4c	ldr	x8, [x8, #0x10]
000000000004cd50	str	x8, [x21, #0x10]
000000000004cd54	str	q0, [x21]
000000000004cd58	b	0x4cd68
000000000004cd5c	ldp	x1, x2, [x22, #0x150]
000000000004cd60	mov	x0, x21
000000000004cd64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000004cd68	add	x23, x19, #0x168
000000000004cd6c	ldrsb	w8, [x22, #0x17f]
000000000004cd70	tbnz	w8, #0x1f, 0x4cd8c
000000000004cd74	add	x8, x22, #0x168
000000000004cd78	ldr	q0, [x8]
000000000004cd7c	ldr	x8, [x8, #0x10]
000000000004cd80	str	x8, [x23, #0x10]
000000000004cd84	str	q0, [x23]
000000000004cd88	b	0x4cd98
000000000004cd8c	ldp	x1, x2, [x22, #0x168]
000000000004cd90	mov	x0, x23
000000000004cd94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000004cd98	add	x0, x19, #0x180
000000000004cd9c	ldrsb	w8, [x22, #0x197]
000000000004cda0	tbnz	w8, #0x1f, 0x4cdbc
000000000004cda4	add	x8, x22, #0x180
000000000004cda8	ldr	q0, [x8]
000000000004cdac	ldr	x8, [x8, #0x10]
000000000004cdb0	str	x8, [x0, #0x10]
000000000004cdb4	str	q0, [x0]
000000000004cdb8	b	0x4cdc4
000000000004cdbc	ldp	x1, x2, [x22, #0x180]
000000000004cdc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000004cdc4	mov	x0, x19
000000000004cdc8	ldp	x29, x30, [sp, #0x30]
000000000004cdcc	ldp	x20, x19, [sp, #0x20]
000000000004cdd0	ldp	x22, x21, [sp, #0x10]
000000000004cdd4	ldp	x24, x23, [sp], #0x40
000000000004cdd8	ret
000000000004cddc	mov	x22, x0
000000000004cde0	ldrsb	w8, [x19, #0x17f]
000000000004cde4	tbz	w8, #0x1f, 0x4cdf8
000000000004cde8	ldr	x0, [x23]
000000000004cdec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004cdf0	b	0x4cdf8
000000000004cdf4	mov	x22, x0
000000000004cdf8	ldrsb	w8, [x19, #0x167]
000000000004cdfc	tbz	w8, #0x1f, 0x4ce10
000000000004ce00	ldr	x0, [x21]
000000000004ce04	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ce08	b	0x4ce10
000000000004ce0c	mov	x22, x0
000000000004ce10	ldrsb	w8, [x19, #0x14f]
000000000004ce14	tbz	w8, #0x1f, 0x4ce28
000000000004ce18	ldr	x0, [x20]
000000000004ce1c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ce20	b	0x4ce28
000000000004ce24	mov	x22, x0
000000000004ce28	mov	x0, x19
000000000004ce2c	bl	__ZN16CDXGraphicObjectD2Ev
000000000004ce30	mov	x0, x22
000000000004ce34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXCrossReference::XMLWriteAttributes(XMLDataSink&) const`

- **符号原名**：`__ZNK17CDXCrossReference18XMLWriteAttributesER11XMLDataSink`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000004d31c	stp	x20, x19, [sp, #-0x20]!
000000000004d320	stp	x29, x30, [sp, #0x10]
000000000004d324	add	x29, sp, #0x10
000000000004d328	mov	x19, x1
000000000004d32c	mov	x20, x0
000000000004d330	bl	__ZNK16CDXGraphicObject18XMLWriteAttributesER11XMLDataSink
000000000004d334	ldrsb	w8, [x20, #0x14f]
000000000004d338	tbnz	w8, #0x1f, 0x4d3bc
000000000004d33c	and	x8, x8, #0xff
000000000004d340	cbz	x8, 0x4d354
000000000004d344	add	x2, x20, #0x138
000000000004d348	mov	x0, x19
000000000004d34c	mov	w1, #0xf00
000000000004d350	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000004d354	ldrsb	w8, [x20, #0x167]
000000000004d358	tbnz	w8, #0x1f, 0x4d3c8
000000000004d35c	and	x8, x8, #0xff
000000000004d360	cbz	x8, 0x4d374
000000000004d364	add	x2, x20, #0x150
000000000004d368	mov	x0, x19
000000000004d36c	mov	w1, #0xf01
000000000004d370	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000004d374	ldrsb	w8, [x20, #0x17f]
000000000004d378	tbnz	w8, #0x1f, 0x4d3d4
000000000004d37c	and	x8, x8, #0xff
000000000004d380	cbz	x8, 0x4d394
000000000004d384	add	x2, x20, #0x168
000000000004d388	mov	x0, x19
000000000004d38c	mov	w1, #0xf02
000000000004d390	bl	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000004d394	ldrsb	w8, [x20, #0x197]
000000000004d398	tbnz	w8, #0x1f, 0x4d3e0
000000000004d39c	and	x8, x8, #0xff
000000000004d3a0	cbz	x8, 0x4d3e8
000000000004d3a4	add	x2, x20, #0x180
000000000004d3a8	mov	x0, x19
000000000004d3ac	mov	w1, #0xf03
000000000004d3b0	ldp	x29, x30, [sp, #0x10]
000000000004d3b4	ldp	x20, x19, [sp], #0x20
000000000004d3b8	b	__Z17CDXMLPutAttributeINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvR11XMLDataSinktRKT_
000000000004d3bc	ldr	x8, [x20, #0x140]
000000000004d3c0	cbnz	x8, 0x4d344
000000000004d3c4	b	0x4d354
000000000004d3c8	ldr	x8, [x20, #0x158]
000000000004d3cc	cbnz	x8, 0x4d364
000000000004d3d0	b	0x4d374
000000000004d3d4	ldr	x8, [x20, #0x170]
000000000004d3d8	cbnz	x8, 0x4d384
000000000004d3dc	b	0x4d394
000000000004d3e0	ldr	x8, [x20, #0x188]
000000000004d3e4	cbnz	x8, 0x4d3a4
000000000004d3e8	ldp	x29, x30, [sp, #0x10]
000000000004d3ec	ldp	x20, x19, [sp], #0x20
000000000004d3f0	ret
```

### `CDXCrossReference::~CDXCrossReference()`

- **符号原名**：`__ZN17CDXCrossReferenceD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000004d470	stp	x20, x19, [sp, #-0x20]!
000000000004d474	stp	x29, x30, [sp, #0x10]
000000000004d478	add	x29, sp, #0x10
000000000004d47c	mov	x19, x0
000000000004d480	adrp	x8, 2392 ; 0x9a5000
000000000004d484	add	x8, x8, #0xfa8
000000000004d488	str	x8, [x0]
000000000004d48c	ldrsb	w8, [x0, #0x197]
000000000004d490	tbz	w8, #0x1f, 0x4d49c
000000000004d494	ldr	x0, [x19, #0x180]
000000000004d498	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d49c	ldrsb	w8, [x19, #0x17f]
000000000004d4a0	tbz	w8, #0x1f, 0x4d4ac
000000000004d4a4	ldr	x0, [x19, #0x168]
000000000004d4a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d4ac	ldrsb	w8, [x19, #0x167]
000000000004d4b0	tbz	w8, #0x1f, 0x4d4bc
000000000004d4b4	ldr	x0, [x19, #0x150]
000000000004d4b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d4bc	ldrsb	w8, [x19, #0x14f]
000000000004d4c0	tbz	w8, #0x1f, 0x4d4cc
000000000004d4c4	ldr	x0, [x19, #0x138]
000000000004d4c8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004d4cc	mov	x0, x19
000000000004d4d0	ldp	x29, x30, [sp, #0x10]
000000000004d4d4	ldp	x20, x19, [sp], #0x20
000000000004d4d8	b	__ZN16CDXGraphicObjectD2Ev
```

### `CDXCrossReference::Clone() const`

- **符号原名**：`__ZNK17CDXCrossReference5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
000000000004ce3c	stp	x20, x19, [sp, #-0x20]!
000000000004ce40	stp	x29, x30, [sp, #0x10]
000000000004ce44	add	x29, sp, #0x10
000000000004ce48	mov	x20, x0
000000000004ce4c	mov	w0, #0x198
000000000004ce50	bl	0x889298 ; symbol stub for: __Znwm
000000000004ce54	mov	x19, x0
000000000004ce58	mov	x1, x20
000000000004ce5c	bl	__ZN17CDXCrossReferenceC2ERKS_
000000000004ce60	mov	x0, x19
000000000004ce64	ldp	x29, x30, [sp, #0x10]
000000000004ce68	ldp	x20, x19, [sp], #0x20
000000000004ce6c	ret
000000000004ce70	mov	x20, x0
000000000004ce74	mov	x0, x19
000000000004ce78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000004ce7c	mov	x0, x20
000000000004ce80	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXCrossReference::CDXCrossReference(int)`

- **符号原名**：`__ZN17CDXCrossReferenceC2Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000004cc64	stp	x29, x30, [sp, #-0x10]!
000000000004cc68	mov	x29, sp
000000000004cc6c	mov	x2, x1
000000000004cc70	mov	w1, #0x8014
000000000004cc74	bl	__ZN16CDXGraphicObjectC2Eti
000000000004cc78	adrp	x8, 2393 ; 0x9a5000
000000000004cc7c	add	x8, x8, #0xfa8
000000000004cc80	str	x8, [x0]
000000000004cc84	add	x8, x0, #0x138
000000000004cc88	movi.2d	v0, #0000000000000000
000000000004cc8c	stp	q0, q0, [x8]
000000000004cc90	stp	q0, q0, [x8, #0x20]
000000000004cc94	stp	q0, q0, [x8, #0x40]
000000000004cc98	ldp	x29, x30, [sp], #0x10
000000000004cc9c	ret
```

### `CDXCrossReference::CDXCrossReference(int)`

- **符号原名**：`__ZN17CDXCrossReferenceC1Ei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
000000000004cca0	stp	x29, x30, [sp, #-0x10]!
000000000004cca4	mov	x29, sp
000000000004cca8	mov	x2, x1
000000000004ccac	mov	w1, #0x8014
000000000004ccb0	bl	__ZN16CDXGraphicObjectC2Eti
000000000004ccb4	adrp	x8, 2393 ; 0x9a5000
000000000004ccb8	add	x8, x8, #0xfa8
000000000004ccbc	str	x8, [x0]
000000000004ccc0	add	x8, x0, #0x138
000000000004ccc4	movi.2d	v0, #0000000000000000
000000000004ccc8	stp	q0, q0, [x8]
000000000004cccc	stp	q0, q0, [x8, #0x20]
000000000004ccd0	stp	q0, q0, [x8, #0x40]
000000000004ccd4	ldp	x29, x30, [sp], #0x10
000000000004ccd8	ret
```

### `CDXCrossReference::XMLStoreAttribute(unsigned short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17CDXCrossReference17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000004d0c0	sub	w8, w1, #0xf00
000000000004d0c4	cmp	w8, #0x3
000000000004d0c8	b.hi	0x4d0f0
000000000004d0cc	adrp	x9, 2315 ; 0x958000
000000000004d0d0	add	x9, x9, #0x9ee
000000000004d0d4	adr	x10, #16
000000000004d0d8	ldrb	w11, [x9, x8]
000000000004d0dc	add	x10, x10, x11, lsl #2
000000000004d0e0	br	x10
000000000004d0e4	add	x0, x0, #0x168
000000000004d0e8	mov	x1, x2
000000000004d0ec	b	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000004d0f0	b	__ZN16CDXGraphicObject17XMLStoreAttributeEtRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDXCrossReference::~CDXCrossReference()`

- **符号原名**：`__ZN17CDXCrossReferenceD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000004d418	stp	x29, x30, [sp, #-0x10]!
000000000004d41c	mov	x29, sp
000000000004d420	bl	__ZN17CDXCrossReferenceD2Ev
000000000004d424	ldp	x29, x30, [sp], #0x10
000000000004d428	b	0x889280 ; symbol stub for: __ZdlPv
```

