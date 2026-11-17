# 类反汇编规范：`SimVector`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：19

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SimVector::Node::addDelimiter(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int)` | 6 | Medium |
| `SimVector::Node::makeSubCode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 31 | Medium |
| `SimVector::Node::CompareNeighbors(SimVector::Node*, int)` | 60 | Complex |
| `SimVector::Node::compareTo(SimVector::Node*)` | 46 | Complex |
| `SimVector::Node::sortNeighbors()` | 49 | Complex |
| `SimVector::Node::sort(int)` | 33 | Complex |
| `SimVector::Node::countNodes()` | 23 | Medium |
| `SimVector::Node::sumAllSubCodes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 28 | Medium |
| `SimVector::Node::sumSubCodes(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 49 | Complex |
| `SimVector::Node::createNeighbor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 67 | Complex |
| `SimVector::Node::createAllNeighbors(NMRMolType*, ExchangeType*, int, int, int)` | 537 | Complex |
| `SimVector::Node::ToString()` | 208 | Complex |
| `SimVector::countNodes()` | 2 | Trivial/Inline |
| `SimVector::sortAll()` | 17 | Medium |
| `SimVector::cleanVector(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 83 | Complex |
| `SimVector::createVector(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 30 | Medium |
| `SimVector::setStartCode(char const*)` | 25 | Medium |
| `SimVector::~SimVector()` | 12 | Medium |
| `SimVector::Node::~Node()` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SimVector::Node::createAllNeighbors(NMRMolType*, ExchangeType*, int, int, int)`

- **符号原名**：`__ZN9SimVector4Node18createAllNeighborsEP10NMRMolTypeP12ExchangeTypeiii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：537 行

```asm
000000000027d0f4	sub	sp, sp, #0xf0
000000000027d0f8	stp	d9, d8, [sp, #0x80]
000000000027d0fc	stp	x28, x27, [sp, #0x90]
000000000027d100	stp	x26, x25, [sp, #0xa0]
000000000027d104	stp	x24, x23, [sp, #0xb0]
000000000027d108	stp	x22, x21, [sp, #0xc0]
000000000027d10c	stp	x20, x19, [sp, #0xd0]
000000000027d110	stp	x29, x30, [sp, #0xe0]
000000000027d114	add	x29, sp, #0xe0
000000000027d118	stp	xzr, xzr, [sp, #0x70]
000000000027d11c	str	xzr, [sp, #0x68]
000000000027d120	ldr	x8, [x1, #0x8]
000000000027d124	ldr	x9, [x8, w3, sxtw #3]
000000000027d128	ldp	x9, x10, [x9, #0x38]
000000000027d12c	sub	x10, x10, x9
000000000027d130	lsr	x10, x10, #2
000000000027d134	cmp	w10, #0x1
000000000027d138	b.lt	0x27d8b4
000000000027d13c	mov	x20, x4
000000000027d140	mov	x22, x2
000000000027d144	mov	x23, x1
000000000027d148	mov	x24, x0
000000000027d14c	mov	x26, #0x0
000000000027d150	mov	w25, w4
000000000027d154	str	x3, [sp, #0x30]
000000000027d158	sxtw	x27, w3
000000000027d15c	sxtw	x11, w20
000000000027d160	str	w5, [sp, #0x2c]
000000000027d164	mov	w10, w5
000000000027d168	stp	x10, x11, [sp, #0x18]
000000000027d16c	add	x19, sp, #0x50
000000000027d170	adrp	x10, 779 ; 0x588000
000000000027d174	ldr	d8, [x10, #0x510]
000000000027d178	adrp	x10, 781 ; 0x58a000
000000000027d17c	ldr	d9, [x10, #0xd90]
000000000027d180	ldr	w9, [x9, x26, lsl #2]
000000000027d184	cmp	w9, w20
000000000027d188	b.eq	0x27d568
000000000027d18c	ldrsb	w9, [sp, #0x7f]
000000000027d190	tbnz	w9, #0x1f, 0x27d1a0
000000000027d194	strb	wzr, [sp, #0x68]
000000000027d198	strb	wzr, [sp, #0x7f]
000000000027d19c	b	0x27d1b0
000000000027d1a0	ldr	x8, [sp, #0x68]
000000000027d1a4	strb	wzr, [x8]
000000000027d1a8	str	xzr, [sp, #0x70]
000000000027d1ac	ldr	x8, [x23, #0x8]
000000000027d1b0	ldr	x9, [x8, x27, lsl #3]
000000000027d1b4	ldr	x9, [x9, #0x38]
000000000027d1b8	ldrsw	x1, [x9, x26, lsl #2]
000000000027d1bc	ldr	x28, [x8, x1, lsl #3]
000000000027d1c0	ldr	w0, [x28]
000000000027d1c4	cmp	w0, #0x6f
000000000027d1c8	b.lt	0x27d1dc
000000000027d1cc	add	x2, sp, #0x68
000000000027d1d0	mov	x0, x22
000000000027d1d4	bl	__ZL10FindSymbolP12ExchangeTypeiRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000027d1d8	b	0x27d1ec
000000000027d1dc	bl	__Z14Convert_Symboli
000000000027d1e0	mov	x1, x0
000000000027d1e4	add	x0, sp, #0x68
000000000027d1e8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000027d1ec	ldrb	w8, [sp, #0x7f]
000000000027d1f0	sxtb	w9, w8
000000000027d1f4	ldr	x10, [sp, #0x70]
000000000027d1f8	cmp	w9, #0x0
000000000027d1fc	csel	x8, x10, x8, lt
000000000027d200	cmp	x8, #0x1
000000000027d204	b.hi	0x27d218
000000000027d208	add	x0, sp, #0x68
000000000027d20c	adrp	x1, 923 ; 0x618000
000000000027d210	add	x1, x1, #0x753 ; literal pool for: "*"
000000000027d214	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000027d218	ldr	w8, [x28, #0x6c]
000000000027d21c	cmp	w8, #0x64
000000000027d220	b.ne	0x27d238
000000000027d224	add	x0, sp, #0x68
000000000027d228	adrp	x1, 923 ; 0x618000
000000000027d22c	add	x1, x1, #0x753 ; literal pool for: "*"
000000000027d230	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000027d234	b	0x27d28c
000000000027d238	mov	w9, #0x851f
000000000027d23c	movk	w9, #0x51eb, lsl #16
000000000027d240	smull	x8, w8, w9
000000000027d244	lsr	x9, x8, #63
000000000027d248	asr	x8, x8, #37
000000000027d24c	add	w0, w8, w9
000000000027d250	add	x8, sp, #0x50
000000000027d254	mov	x1, #0x0
000000000027d258	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000027d25c	ldrb	w8, [sp, #0x67]
000000000027d260	sxtb	w9, w8
000000000027d264	ldp	x10, x11, [sp, #0x50]
000000000027d268	cmp	w9, #0x0
000000000027d26c	csel	x1, x10, x19, lt
000000000027d270	csel	x2, x11, x8, lt
000000000027d274	add	x0, sp, #0x68
000000000027d278	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000027d27c	ldrsb	w8, [sp, #0x67]
000000000027d280	tbz	w8, #0x1f, 0x27d28c
000000000027d284	ldr	x0, [sp, #0x50]
000000000027d288	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027d28c	ldr	w0, [x28, #0x68]
000000000027d290	cmp	w0, #0x1
000000000027d294	b.lt	0x27d310
000000000027d298	add	x8, sp, #0x38
000000000027d29c	mov	x1, #0x0
000000000027d2a0	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000027d2a4	add	x0, sp, #0x38
000000000027d2a8	mov	x1, #0x0
000000000027d2ac	adrp	x2, 919 ; 0x614000
000000000027d2b0	add	x2, x2, #0xd51 ; literal pool for: "+"
000000000027d2b4	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000027d2b8	ldr	q0, [x0]
000000000027d2bc	ldr	x8, [x0, #0x10]
000000000027d2c0	str	x8, [sp, #0x60]
000000000027d2c4	str	q0, [sp, #0x50]
000000000027d2c8	stp	xzr, xzr, [x0, #0x8]
000000000027d2cc	str	xzr, [x0]
000000000027d2d0	ldrb	w8, [sp, #0x67]
000000000027d2d4	sxtb	w9, w8
000000000027d2d8	ldp	x10, x11, [sp, #0x50]
000000000027d2dc	cmp	w9, #0x0
000000000027d2e0	csel	x1, x10, x19, lt
000000000027d2e4	csel	x2, x11, x8, lt
000000000027d2e8	add	x0, sp, #0x68
000000000027d2ec	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000027d2f0	ldrsb	w8, [sp, #0x67]
000000000027d2f4	tbz	w8, #0x1f, 0x27d300
000000000027d2f8	ldr	x0, [sp, #0x50]
000000000027d2fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027d300	ldrsb	w8, [sp, #0x4f]
000000000027d304	tbz	w8, #0x1f, 0x27d364
000000000027d308	ldr	x0, [sp, #0x38]
000000000027d30c	b	0x27d34c
000000000027d310	cbz	w0, 0x27d354
000000000027d314	add	x8, sp, #0x50
000000000027d318	mov	x1, #0x0
000000000027d31c	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000027d320	ldrb	w8, [sp, #0x67]
000000000027d324	sxtb	w9, w8
000000000027d328	ldp	x10, x11, [sp, #0x50]
000000000027d32c	cmp	w9, #0x0
000000000027d330	csel	x1, x10, x19, lt
000000000027d334	csel	x2, x11, x8, lt
000000000027d338	add	x0, sp, #0x68
000000000027d33c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000027d340	ldrsb	w8, [sp, #0x67]
000000000027d344	tbz	w8, #0x1f, 0x27d364
000000000027d348	ldr	x0, [sp, #0x50]
000000000027d34c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027d350	b	0x27d364
000000000027d354	add	x0, sp, #0x68
000000000027d358	adrp	x1, 939 ; 0x628000
000000000027d35c	add	x1, x1, #0x2ce ; literal pool for: "**"
000000000027d360	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000027d364	ldrsb	w8, [sp, #0x7f]
000000000027d368	tbnz	w8, #0x1f, 0x27d380
000000000027d36c	ldur	q0, [sp, #0x68]
000000000027d370	str	q0, [sp, #0x50]
000000000027d374	ldr	x8, [sp, #0x78]
000000000027d378	str	x8, [sp, #0x60]
000000000027d37c	b	0x27d38c
000000000027d380	ldp	x1, x2, [sp, #0x68]
000000000027d384	add	x0, sp, #0x50
000000000027d388	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000027d38c	ldr	x8, [x23, #0x8]
000000000027d390	ldr	x8, [x8, x27, lsl #3]
000000000027d394	ldr	x8, [x8, #0x38]
000000000027d398	ldrsw	x28, [x8, x26, lsl #2]
000000000027d39c	add	x0, sp, #0x68
000000000027d3a0	adrp	x1, 939 ; 0x628000
000000000027d3a4	add	x1, x1, #0x2ce ; literal pool for: "**"
000000000027d3a8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000027d3ac	tbnz	w20, #0x1f, 0x27d4f4
000000000027d3b0	ldr	w8, [x22, #0x20]
000000000027d3b4	cmp	w8, #0x7
000000000027d3b8	b.eq	0x27d4f4
000000000027d3bc	ldr	x8, [x23, #0x8]
000000000027d3c0	ldr	x10, [x8, x25, lsl #3]
000000000027d3c4	ldr	w9, [x10, #0x6c]
000000000027d3c8	sub	w9, w9, #0x12c
000000000027d3cc	cmn	w9, #0x64
000000000027d3d0	b.lo	0x27d4ec
000000000027d3d4	ldr	x9, [x8, x27, lsl #3]
000000000027d3d8	ldr	w11, [x9, #0x6c]
000000000027d3dc	sub	w11, w11, #0x12c
000000000027d3e0	cmn	w11, #0x64
000000000027d3e4	b.lo	0x27d4ec
000000000027d3e8	ldp	x11, x12, [x9, #0x38]
000000000027d3ec	sub	x13, x12, x11
000000000027d3f0	lsr	x12, x13, #2
000000000027d3f4	cmp	w12, #0x1
000000000027d3f8	b.lt	0x27d434
000000000027d3fc	mov	x12, #0x0
000000000027d400	ubfx	x13, x13, #2, #32
000000000027d404	lsl	x13, x13, #2
000000000027d408	ldr	w14, [x11, x12]
000000000027d40c	cmp	w14, w20
000000000027d410	b.eq	0x27d424
000000000027d414	add	x12, x12, #0x4
000000000027d418	cmp	x13, x12
000000000027d41c	b.ne	0x27d408
000000000027d420	b	0x27d434
000000000027d424	ldr	x11, [x9, #0x50]
000000000027d428	ldr	w11, [x11, x12]
000000000027d42c	cmp	w11, #0x2
000000000027d430	b.ne	0x27d4ec
000000000027d434	ldr	w11, [sp, #0x2c]
000000000027d438	tbnz	w11, #0x1f, 0x27d450
000000000027d43c	ldr	x10, [sp, #0x18]
000000000027d440	ldr	x11, [x8, x10, lsl #3]
000000000027d444	add	x10, x11, #0x8
000000000027d448	add	x11, x11, #0x10
000000000027d44c	b	0x27d460
000000000027d450	ldr	x11, [x10, #0x90]
000000000027d454	cbz	x11, 0x27d58c
000000000027d458	add	x10, x11, #0x38
000000000027d45c	add	x11, x11, #0x40
000000000027d460	ldr	d1, [x10]
000000000027d464	ldr	d5, [x11]
000000000027d468	ldr	x10, [sp, #0x20]
000000000027d46c	ldr	x10, [x8, x10, lsl #3]
000000000027d470	ldp	d0, d3, [x10, #0x8]
000000000027d474	fsub	d1, d1, d0
000000000027d478	ldp	d4, d2, [x9, #0x8]
000000000027d47c	fsub	d6, d2, d3
000000000027d480	fsub	d5, d5, d3
000000000027d484	fsub	d7, d4, d0
000000000027d488	fneg	d5, d5
000000000027d48c	fmul	d5, d7, d5
000000000027d490	fmadd	d1, d1, d6, d5
000000000027d494	fcmp	d1, #0.0
000000000027d498	b.eq	0x27d4ec
000000000027d49c	ldr	x8, [x8, x28, lsl #3]
000000000027d4a0	ldp	d5, d6, [x8, #0x8]
000000000027d4a4	fsub	d5, d5, d4
000000000027d4a8	fsub	d3, d3, d2
000000000027d4ac	fsub	d2, d6, d2
000000000027d4b0	fsub	d0, d0, d4
000000000027d4b4	fneg	d2, d2
000000000027d4b8	fmul	d0, d0, d2
000000000027d4bc	fmadd	d0, d5, d3, d0
000000000027d4c0	fcmp	d0, #0.0
000000000027d4c4	b.eq	0x27d4ec
000000000027d4c8	fdiv	d0, d1, d0
000000000027d4cc	fcmp	d0, #0.0
000000000027d4d0	adrp	x8, 939 ; 0x628000
000000000027d4d4	add	x8, x8, #0x315 ; literal pool for: "*<"
000000000027d4d8	adrp	x9, 939 ; 0x628000
; ... (truncated 287 instructions)
```

### `SimVector::Node::ToString()`

- **符号原名**：`__ZN9SimVector4Node8ToStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：208 行

```asm
000000000027da88	sub	sp, sp, #0xa0
000000000027da8c	stp	x22, x21, [sp, #0x70]
000000000027da90	stp	x20, x19, [sp, #0x80]
000000000027da94	stp	x29, x30, [sp, #0x90]
000000000027da98	add	x29, sp, #0x90
000000000027da9c	mov	x20, x0
000000000027daa0	mov	x19, x8
000000000027daa4	stp	xzr, xzr, [x8]
000000000027daa8	str	xzr, [x8, #0x10]
000000000027daac	ldr	w8, [x0, #0x1c]
000000000027dab0	cmp	w8, #0x1
000000000027dab4	b.lt	0x27dae0
000000000027dab8	mov	w22, #0x0
000000000027dabc	adrp	x21, 922 ; 0x617000
000000000027dac0	add	x21, x21, #0x85a ; literal pool for: "  "
000000000027dac4	mov	x0, x19
000000000027dac8	mov	x1, x21
000000000027dacc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000027dad0	add	w22, w22, #0x1
000000000027dad4	ldr	w8, [x20, #0x1c]
000000000027dad8	cmp	w22, w8
000000000027dadc	b.lt	0x27dac4
000000000027dae0	adrp	x0, 939 ; 0x628000
000000000027dae4	add	x0, x0, #0x2d1 ; literal pool for: "code="
000000000027dae8	add	x8, sp, #0x18
000000000027daec	mov	x1, x20
000000000027daf0	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000027daf4	adrp	x1, 939 ; 0x628000
000000000027daf8	add	x1, x1, #0x2d7 ; literal pool for: " level="
000000000027dafc	add	x0, sp, #0x18
000000000027db00	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000027db04	ldr	q0, [x0]
000000000027db08	ldr	x8, [x0, #0x10]
000000000027db0c	str	x8, [sp, #0x40]
000000000027db10	str	q0, [sp, #0x30]
000000000027db14	stp	xzr, xzr, [x0, #0x8]
000000000027db18	str	xzr, [x0]
000000000027db1c	ldr	w0, [x20, #0x1c]
000000000027db20	mov	x21, sp
000000000027db24	mov	x8, sp
000000000027db28	mov	x1, #0x0
000000000027db2c	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000027db30	ldrb	w8, [sp, #0x17]
000000000027db34	sxtb	w9, w8
000000000027db38	ldp	x10, x11, [sp]
000000000027db3c	cmp	w9, #0x0
000000000027db40	csel	x1, x10, x21, lt
000000000027db44	csel	x2, x11, x8, lt
000000000027db48	add	x0, sp, #0x30
000000000027db4c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000027db50	ldr	q0, [x0]
000000000027db54	ldr	x8, [x0, #0x10]
000000000027db58	stur	x8, [x29, #-0x30]
000000000027db5c	stur	q0, [x29, #-0x40]
000000000027db60	stp	xzr, xzr, [x0, #0x8]
000000000027db64	str	xzr, [x0]
000000000027db68	ldurb	w8, [x29, #-0x29]
000000000027db6c	sxtb	w9, w8
000000000027db70	ldp	x10, x11, [x29, #-0x40]
000000000027db74	cmp	w9, #0x0
000000000027db78	sub	x9, x29, #0x40
000000000027db7c	csel	x1, x10, x9, lt
000000000027db80	csel	x2, x11, x8, lt
000000000027db84	mov	x0, x19
000000000027db88	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000027db8c	ldursb	w8, [x29, #-0x29]
000000000027db90	tbz	w8, #0x1f, 0x27db9c
000000000027db94	ldur	x0, [x29, #-0x40]
000000000027db98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027db9c	ldrsb	w8, [sp, #0x17]
000000000027dba0	tbz	w8, #0x1f, 0x27dbac
000000000027dba4	ldr	x0, [sp]
000000000027dba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dbac	ldrsb	w8, [sp, #0x47]
000000000027dbb0	tbz	w8, #0x1f, 0x27dbbc
000000000027dbb4	ldr	x0, [sp, #0x30]
000000000027dbb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dbbc	ldrsb	w8, [sp, #0x2f]
000000000027dbc0	tbz	w8, #0x1f, 0x27dbcc
000000000027dbc4	ldr	x0, [sp, #0x18]
000000000027dbc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dbcc	ldp	x9, x8, [x20, #0x20]
000000000027dbd0	sub	x8, x8, x9
000000000027dbd4	lsr	x0, x8, #3
000000000027dbd8	add	x8, sp, #0x18
000000000027dbdc	mov	x1, #0x0
000000000027dbe0	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000027dbe4	adrp	x2, 939 ; 0x628000
000000000027dbe8	add	x2, x2, #0x2df ; literal pool for: " NN="
000000000027dbec	add	x0, sp, #0x18
000000000027dbf0	mov	x1, #0x0
000000000027dbf4	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000027dbf8	ldr	q0, [x0]
000000000027dbfc	ldr	x8, [x0, #0x10]
000000000027dc00	str	x8, [sp, #0x40]
000000000027dc04	str	q0, [sp, #0x30]
000000000027dc08	stp	xzr, xzr, [x0, #0x8]
000000000027dc0c	str	xzr, [x0]
000000000027dc10	adrp	x1, 920 ; 0x615000
000000000027dc14	add	x1, x1, #0x98b ; literal pool for: "\n"
000000000027dc18	add	x0, sp, #0x30
000000000027dc1c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000027dc20	ldr	q0, [x0]
000000000027dc24	ldr	x8, [x0, #0x10]
000000000027dc28	stur	x8, [x29, #-0x30]
000000000027dc2c	stur	q0, [x29, #-0x40]
000000000027dc30	stp	xzr, xzr, [x0, #0x8]
000000000027dc34	str	xzr, [x0]
000000000027dc38	ldurb	w8, [x29, #-0x29]
000000000027dc3c	sxtb	w9, w8
000000000027dc40	ldp	x10, x11, [x29, #-0x40]
000000000027dc44	cmp	w9, #0x0
000000000027dc48	sub	x9, x29, #0x40
000000000027dc4c	csel	x1, x10, x9, lt
000000000027dc50	csel	x2, x11, x8, lt
000000000027dc54	mov	x0, x19
000000000027dc58	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000027dc5c	ldursb	w8, [x29, #-0x29]
000000000027dc60	tbz	w8, #0x1f, 0x27dc6c
000000000027dc64	ldur	x0, [x29, #-0x40]
000000000027dc68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dc6c	ldrsb	w8, [sp, #0x47]
000000000027dc70	tbz	w8, #0x1f, 0x27dc7c
000000000027dc74	ldr	x0, [sp, #0x30]
000000000027dc78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dc7c	ldrsb	w8, [sp, #0x2f]
000000000027dc80	tbz	w8, #0x1f, 0x27dc8c
000000000027dc84	ldr	x0, [sp, #0x18]
000000000027dc88	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dc8c	ldp	x8, x9, [x20, #0x20]
000000000027dc90	sub	x9, x9, x8
000000000027dc94	lsr	x9, x9, #3
000000000027dc98	cmp	w9, #0x1
000000000027dc9c	b.lt	0x27dcfc
000000000027dca0	mov	x21, #0x0
000000000027dca4	sub	x22, x29, #0x40
000000000027dca8	ldr	x0, [x8, x21, lsl #3]
000000000027dcac	sub	x8, x29, #0x40
000000000027dcb0	bl	__ZN9SimVector4Node8ToStringEv
000000000027dcb4	ldurb	w8, [x29, #-0x29]
000000000027dcb8	sxtb	w9, w8
000000000027dcbc	ldp	x10, x11, [x29, #-0x40]
000000000027dcc0	cmp	w9, #0x0
000000000027dcc4	csel	x1, x10, x22, lt
000000000027dcc8	csel	x2, x11, x8, lt
000000000027dccc	mov	x0, x19
000000000027dcd0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000027dcd4	ldursb	w8, [x29, #-0x29]
000000000027dcd8	tbz	w8, #0x1f, 0x27dce4
000000000027dcdc	ldur	x0, [x29, #-0x40]
000000000027dce0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dce4	add	x21, x21, #0x1
000000000027dce8	ldp	x8, x9, [x20, #0x20]
000000000027dcec	sub	x9, x9, x8
000000000027dcf0	lsr	x9, x9, #3
000000000027dcf4	cmp	x21, w9, sxtw
000000000027dcf8	b.lt	0x27dca8
000000000027dcfc	ldp	x29, x30, [sp, #0x90]
000000000027dd00	ldp	x20, x19, [sp, #0x80]
000000000027dd04	ldp	x22, x21, [sp, #0x70]
000000000027dd08	add	sp, sp, #0xa0
000000000027dd0c	ret
000000000027dd10	mov	x20, x0
000000000027dd14	ldursb	w8, [x29, #-0x29]
000000000027dd18	tbz	w8, #0x1f, 0x27dd64
000000000027dd1c	ldur	x0, [x29, #-0x40]
000000000027dd20	b	0x27dd58
000000000027dd24	b	0x27dd60
000000000027dd28	b	0x27dd78
000000000027dd2c	b	0x27ddac
000000000027dd30	mov	x20, x0
000000000027dd34	ldursb	w8, [x29, #-0x29]
000000000027dd38	tbz	w8, #0x1f, 0x27dd4c
000000000027dd3c	ldur	x0, [x29, #-0x40]
000000000027dd40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dd44	b	0x27dd4c
000000000027dd48	mov	x20, x0
000000000027dd4c	ldrsb	w8, [sp, #0x17]
000000000027dd50	tbz	w8, #0x1f, 0x27dd64
000000000027dd54	ldr	x0, [sp]
000000000027dd58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dd5c	b	0x27dd64
000000000027dd60	mov	x20, x0
000000000027dd64	ldrsb	w8, [sp, #0x47]
000000000027dd68	tbz	w8, #0x1f, 0x27dd7c
000000000027dd6c	ldr	x0, [sp, #0x30]
000000000027dd70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dd74	b	0x27dd7c
000000000027dd78	mov	x20, x0
000000000027dd7c	ldrsb	w8, [sp, #0x2f]
000000000027dd80	tbz	w8, #0x1f, 0x27ddb0
000000000027dd84	ldr	x0, [sp, #0x18]
000000000027dd88	b	0x27dda0
000000000027dd8c	b	0x27ddac
000000000027dd90	mov	x20, x0
000000000027dd94	ldursb	w8, [x29, #-0x29]
000000000027dd98	tbz	w8, #0x1f, 0x27ddb0
000000000027dd9c	ldur	x0, [x29, #-0x40]
000000000027dda0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027dda4	b	0x27ddb0
000000000027dda8	b	0x27ddac
000000000027ddac	mov	x20, x0
000000000027ddb0	ldrsb	w8, [x19, #0x17]
000000000027ddb4	tbz	w8, #0x1f, 0x27ddc0
000000000027ddb8	ldr	x0, [x19]
000000000027ddbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027ddc0	mov	x0, x20
000000000027ddc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SimVector::cleanVector(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN9SimVector11cleanVectorERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
000000000027de14	stp	x26, x25, [sp, #-0x50]!
000000000027de18	stp	x24, x23, [sp, #0x10]
000000000027de1c	stp	x22, x21, [sp, #0x20]
000000000027de20	stp	x20, x19, [sp, #0x30]
000000000027de24	stp	x29, x30, [sp, #0x40]
000000000027de28	add	x29, sp, #0x40
000000000027de2c	mov	x19, x1
000000000027de30	mov	x0, x1
000000000027de34	mov	w1, #0x2a
000000000027de38	mov	x2, #0x0
000000000027de3c	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000027de40	cmn	x0, #0x1
000000000027de44	b.eq	0x27de74
000000000027de48	mov	x1, x0
000000000027de4c	mov	x0, x19
000000000027de50	mov	w2, #0x1
000000000027de54	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000027de58	mov	x0, x19
000000000027de5c	mov	w1, #0x2a
000000000027de60	mov	x2, #0x0
000000000027de64	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000027de68	mov	x1, x0
000000000027de6c	cmn	x0, #0x1
000000000027de70	b.ne	0x27de4c
000000000027de74	ldrb	w22, [x19, #0x17]
000000000027de78	sxtb	w8, w22
000000000027de7c	ldr	x23, [x19, #0x8]
000000000027de80	cmp	w8, #0x0
000000000027de84	csel	x25, x23, x22, lt
000000000027de88	cmp	x25, #0x1
000000000027de8c	b.eq	0x27df48
000000000027de90	adrp	x8, 1102 ; 0x6cb000
000000000027de94	ldr	x20, [x8, #0x9e0]
000000000027de98	ldr	x8, [x19]
000000000027de9c	sub	x26, x8, #0x1
000000000027dea0	mov	w24, #-0x1
000000000027dea4	tbnz	w22, #0x7, 0x27dec4
000000000027dea8	add	x8, x19, x25
000000000027deac	ldursb	w21, [x8, #-0x1]
000000000027deb0	mov	x0, x20
000000000027deb4	mov	x1, x21
000000000027deb8	bl	0x576298 ; symbol stub for: _strchr
000000000027debc	cbnz	x0, 0x27ded8
000000000027dec0	b	0x27defc
000000000027dec4	ldrsb	w21, [x26, x25]
000000000027dec8	mov	x0, x20
000000000027decc	mov	x1, x21
000000000027ded0	bl	0x576298 ; symbol stub for: _strchr
000000000027ded4	cbz	x0, 0x27df10
000000000027ded8	and	w8, w21, #0xff
000000000027dedc	sub	x25, x25, #0x1
000000000027dee0	cmp	w8, #0x2f
000000000027dee4	csel	w24, w25, w24, eq
000000000027dee8	cmp	x25, #0x1
000000000027deec	b.ne	0x27dea4
000000000027def0	tbnz	w24, #0x1f, 0x27df48
000000000027def4	tbz	w22, #0x7, 0x27df00
000000000027def8	b	0x27df14
000000000027defc	tbnz	w24, #0x1f, 0x27df48
000000000027df00	add	x8, x19, w24, uxtw
000000000027df04	add	x9, x19, x22
000000000027df08	mov	x10, x19
000000000027df0c	b	0x27df20
000000000027df10	tbnz	w24, #0x1f, 0x27df48
000000000027df14	ldr	x10, [x19]
000000000027df18	add	x8, x10, w24, uxtw
000000000027df1c	add	x9, x10, x23
000000000027df20	add	x8, x8, #0x1
000000000027df24	sub	x1, x8, x10
000000000027df28	sub	x2, x9, x8
000000000027df2c	mov	x0, x19
000000000027df30	ldp	x29, x30, [sp, #0x40]
000000000027df34	ldp	x20, x19, [sp, #0x30]
000000000027df38	ldp	x22, x21, [sp, #0x20]
000000000027df3c	ldp	x24, x23, [sp, #0x10]
000000000027df40	ldp	x26, x25, [sp], #0x50
000000000027df44	b	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000027df48	ldp	x29, x30, [sp, #0x40]
000000000027df4c	ldp	x20, x19, [sp, #0x30]
000000000027df50	ldp	x22, x21, [sp, #0x20]
000000000027df54	ldp	x24, x23, [sp, #0x10]
000000000027df58	ldp	x26, x25, [sp], #0x50
000000000027df5c	ret
```

### `SimVector::Node::createNeighbor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9SimVector4Node14createNeighborERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000027cfe8	stp	x22, x21, [sp, #-0x30]!
000000000027cfec	stp	x20, x19, [sp, #0x10]
000000000027cff0	stp	x29, x30, [sp, #0x20]
000000000027cff4	add	x29, sp, #0x20
000000000027cff8	mov	x21, x1
000000000027cffc	mov	x20, x0
000000000027d000	mov	w0, #0x38
000000000027d004	bl	0x5759bc ; symbol stub for: __Znwm
000000000027d008	mov	x19, x0
000000000027d00c	ldp	w9, w8, [x20, #0x18]
000000000027d010	add	w8, w8, #0x1
000000000027d014	stp	xzr, xzr, [x0, #0x8]
000000000027d018	str	xzr, [x0]
000000000027d01c	stp	xzr, xzr, [x0, #0x28]
000000000027d020	str	xzr, [x0, #0x20]
000000000027d024	stp	w9, w8, [x0, #0x18]
000000000027d028	mov	x1, x21
000000000027d02c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000027d030	mov	x0, x20
000000000027d034	ldr	x9, [x0, #0x30]!
000000000027d038	ldur	x8, [x0, #-0x8]
000000000027d03c	cmp	x8, x9
000000000027d040	b.eq	0x27d050
000000000027d044	str	x19, [x8], #0x8
000000000027d048	str	x8, [x20, #0x28]
000000000027d04c	b	0x27d0d8
000000000027d050	sub	x21, x0, #0x10
000000000027d054	ldr	x9, [x21]
000000000027d058	sub	x8, x8, x9
000000000027d05c	asr	x22, x8, #3
000000000027d060	add	x9, x22, #0x1
000000000027d064	lsr	x10, x9, #61
000000000027d068	cbnz	x10, 0x27d0ec
000000000027d06c	asr	x10, x8, #2
000000000027d070	cmp	x10, x9
000000000027d074	csel	x9, x10, x9, hi
000000000027d078	mov	x10, #0x7ffffffffffffff8
000000000027d07c	mov	x11, #0x1fffffffffffffff
000000000027d080	cmp	x8, x10
000000000027d084	csel	x1, x9, x11, lo
000000000027d088	cbz	x1, 0x27d094
000000000027d08c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN9SimVector4NodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000027d090	b	0x27d098
000000000027d094	mov	x0, #0x0
000000000027d098	add	x9, x0, x22, lsl #3
000000000027d09c	add	x8, x0, x1, lsl #3
000000000027d0a0	mov	x10, x9
000000000027d0a4	str	x19, [x10], #0x8
000000000027d0a8	ldp	x11, x0, [x20, #0x20]
000000000027d0ac	cmp	x0, x11
000000000027d0b0	b.eq	0x27d0c8
000000000027d0b4	ldr	x12, [x0, #-0x8]!
000000000027d0b8	str	x12, [x9, #-0x8]!
000000000027d0bc	cmp	x0, x11
000000000027d0c0	b.ne	0x27d0b4
000000000027d0c4	ldr	x0, [x21]
000000000027d0c8	stp	x9, x10, [x20, #0x20]
000000000027d0cc	str	x8, [x20, #0x30]
000000000027d0d0	cbz	x0, 0x27d0d8
000000000027d0d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027d0d8	mov	x0, x19
000000000027d0dc	ldp	x29, x30, [sp, #0x20]
000000000027d0e0	ldp	x20, x19, [sp, #0x10]
000000000027d0e4	ldp	x22, x21, [sp], #0x30
000000000027d0e8	ret
000000000027d0ec	mov	x0, x21
000000000027d0f0	bl	__ZNKSt3__16vectorIPN9SimVector4NodeENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
```

### `SimVector::Node::CompareNeighbors(SimVector::Node*, int)`

- **符号原名**：`__ZN9SimVector4Node16CompareNeighborsEPS0_i`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
000000000027cb68	stp	x28, x27, [sp, #-0x60]!
000000000027cb6c	stp	x26, x25, [sp, #0x10]
000000000027cb70	stp	x24, x23, [sp, #0x20]
000000000027cb74	stp	x22, x21, [sp, #0x30]
000000000027cb78	stp	x20, x19, [sp, #0x40]
000000000027cb7c	stp	x29, x30, [sp, #0x50]
000000000027cb80	add	x29, sp, #0x50
000000000027cb84	ldp	x20, x8, [x0, #0x20]
000000000027cb88	sub	x8, x8, x20
000000000027cb8c	lsr	x8, x8, #3
000000000027cb90	ldp	x21, x9, [x1, #0x20]
000000000027cb94	sub	x9, x9, x21
000000000027cb98	lsr	x9, x9, #3
000000000027cb9c	subs	w22, w8, w9
000000000027cba0	csel	w8, w8, w9, lt
000000000027cba4	cmp	w8, #0x1
000000000027cba8	b.lt	0x27cc38
000000000027cbac	mov	x19, x2
000000000027cbb0	ldr	w9, [x0, #0x1c]
000000000027cbb4	add	w23, w9, #0x1
000000000027cbb8	ubfiz	x24, x8, #3, #32
000000000027cbbc	ldr	x0, [x20]
000000000027cbc0	ldr	x1, [x21]
000000000027cbc4	cmp	w23, w19
000000000027cbc8	b.ne	0x27cbdc
000000000027cbcc	ldrsb	w8, [x0, #0x17]
000000000027cbd0	tbnz	w8, #0x1f, 0x27cbe8
000000000027cbd4	and	x25, x8, #0xff
000000000027cbd8	b	0x27cbec
000000000027cbdc	mov	x2, x19
000000000027cbe0	bl	__ZN9SimVector4Node16CompareNeighborsEPS0_i
000000000027cbe4	b	0x27cc24
000000000027cbe8	ldp	x0, x25, [x0]
000000000027cbec	ldrb	w8, [x1, #0x17]
000000000027cbf0	ldp	x9, x10, [x1]
000000000027cbf4	sxtb	w11, w8
000000000027cbf8	cmp	w11, #0x0
000000000027cbfc	csel	x26, x10, x8, lt
000000000027cc00	csel	x1, x9, x1, lt
000000000027cc04	cmp	x26, x25
000000000027cc08	csel	x2, x26, x25, lo
000000000027cc0c	cset	w27, lo
000000000027cc10	bl	0x575e84 ; symbol stub for: _memcmp
000000000027cc14	cmp	x25, x26
000000000027cc18	csinv	w8, w27, wzr, hs
000000000027cc1c	cmp	w0, #0x0
000000000027cc20	csel	w0, w8, w0, eq
000000000027cc24	cbnz	w0, 0x27cc3c
000000000027cc28	add	x20, x20, #0x8
000000000027cc2c	add	x21, x21, #0x8
000000000027cc30	subs	x24, x24, #0x8
000000000027cc34	b.ne	0x27cbbc
000000000027cc38	mov	x0, x22
000000000027cc3c	ldp	x29, x30, [sp, #0x50]
000000000027cc40	ldp	x20, x19, [sp, #0x40]
000000000027cc44	ldp	x22, x21, [sp, #0x30]
000000000027cc48	ldp	x24, x23, [sp, #0x20]
000000000027cc4c	ldp	x26, x25, [sp, #0x10]
000000000027cc50	ldp	x28, x27, [sp], #0x60
000000000027cc54	ret
```

### `SimVector::Node::sortNeighbors()`

- **符号原名**：`__ZN9SimVector4Node13sortNeighborsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000027cd10	stp	x28, x27, [sp, #-0x60]!
000000000027cd14	stp	x26, x25, [sp, #0x10]
000000000027cd18	stp	x24, x23, [sp, #0x20]
000000000027cd1c	stp	x22, x21, [sp, #0x30]
000000000027cd20	stp	x20, x19, [sp, #0x40]
000000000027cd24	stp	x29, x30, [sp, #0x50]
000000000027cd28	add	x29, sp, #0x50
000000000027cd2c	ldp	x22, x23, [x0, #0x20]
000000000027cd30	sub	x8, x23, x22
000000000027cd34	lsr	x8, x8, #3
000000000027cd38	cmp	w8, #0x2
000000000027cd3c	b.lt	0x27cdb8
000000000027cd40	mov	x19, x0
000000000027cd44	mov	w24, #0x0
000000000027cd48	mvn	w25, w24
000000000027cd4c	sub	x8, x23, x22
000000000027cd50	lsr	x8, x8, #3
000000000027cd54	add	w9, w8, w25
000000000027cd58	cmp	w9, #0x1
000000000027cd5c	b.lt	0x27cda8
000000000027cd60	mov	x26, #0x0
000000000027cd64	add	x27, x22, x26, lsl #3
000000000027cd68	ldp	x20, x21, [x27]
000000000027cd6c	mov	x0, x20
000000000027cd70	mov	x1, x21
000000000027cd74	bl	__ZN9SimVector4Node9compareToEPS0_
000000000027cd78	tbz	w0, #0x1f, 0x27cd88
000000000027cd7c	str	x21, [x22, x26, lsl #3]
000000000027cd80	str	x20, [x27, #0x8]
000000000027cd84	ldp	x22, x23, [x19, #0x20]
000000000027cd88	add	x26, x26, #0x1
000000000027cd8c	sub	x8, x23, x22
000000000027cd90	lsr	x8, x8, #3
000000000027cd94	add	w8, w8, w25
000000000027cd98	cmp	x26, w8, sxtw
000000000027cd9c	b.lt	0x27cd64
000000000027cda0	sub	x8, x23, x22
000000000027cda4	lsr	x8, x8, #3
000000000027cda8	add	w24, w24, #0x1
000000000027cdac	sub	w8, w8, #0x1
000000000027cdb0	cmp	w24, w8
000000000027cdb4	b.lt	0x27cd48
000000000027cdb8	ldp	x29, x30, [sp, #0x50]
000000000027cdbc	ldp	x20, x19, [sp, #0x40]
000000000027cdc0	ldp	x22, x21, [sp, #0x30]
000000000027cdc4	ldp	x24, x23, [sp, #0x20]
000000000027cdc8	ldp	x26, x25, [sp, #0x10]
000000000027cdcc	ldp	x28, x27, [sp], #0x60
000000000027cdd0	ret
```

### `SimVector::Node::sumSubCodes(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN9SimVector4Node11sumSubCodesEiRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000027cf24	stp	x24, x23, [sp, #-0x40]!
000000000027cf28	stp	x22, x21, [sp, #0x10]
000000000027cf2c	stp	x20, x19, [sp, #0x20]
000000000027cf30	stp	x29, x30, [sp, #0x30]
000000000027cf34	add	x29, sp, #0x30
000000000027cf38	mov	x19, x2
000000000027cf3c	mov	x20, x0
000000000027cf40	ldr	w8, [x0, #0x1c]
000000000027cf44	cmp	w8, w1
000000000027cf48	b.ne	0x27cf68
000000000027cf4c	mov	x0, x20
000000000027cf50	mov	x1, x19
000000000027cf54	ldp	x29, x30, [sp, #0x30]
000000000027cf58	ldp	x20, x19, [sp, #0x20]
000000000027cf5c	ldp	x22, x21, [sp, #0x10]
000000000027cf60	ldp	x24, x23, [sp], #0x40
000000000027cf64	b	__ZN9SimVector4Node11makeSubCodeERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000027cf68	ldp	x8, x9, [x20, #0x20]
000000000027cf6c	sub	x9, x9, x8
000000000027cf70	lsr	x9, x9, #3
000000000027cf74	cmp	w9, #0x1
000000000027cf78	b.lt	0x27cfd4
000000000027cf7c	mov	x21, x1
000000000027cf80	mov	x22, #0x0
000000000027cf84	adrp	x23, 1103 ; 0x6cb000
000000000027cf88	cbz	x22, 0x27cfac
000000000027cf8c	ldrsw	x8, [x20, #0x1c]
000000000027cf90	ldr	x9, [x23, #0x9e0]
000000000027cf94	add	x8, x8, x9
000000000027cf98	ldrsb	w2, [x8, #0x1]
000000000027cf9c	mov	x0, x19
000000000027cfa0	mov	w1, #0x1
000000000027cfa4	bl	0x5754a0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
000000000027cfa8	ldr	x8, [x20, #0x20]
000000000027cfac	ldr	x0, [x8, x22, lsl #3]
000000000027cfb0	mov	x1, x21
000000000027cfb4	mov	x2, x19
000000000027cfb8	bl	__ZN9SimVector4Node11sumSubCodesEiRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000027cfbc	add	x22, x22, #0x1
000000000027cfc0	ldp	x8, x9, [x20, #0x20]
000000000027cfc4	sub	x9, x9, x8
000000000027cfc8	lsr	x9, x9, #3
000000000027cfcc	cmp	x22, w9, sxtw
000000000027cfd0	b.lt	0x27cf88
000000000027cfd4	ldp	x29, x30, [sp, #0x30]
000000000027cfd8	ldp	x20, x19, [sp, #0x20]
000000000027cfdc	ldp	x22, x21, [sp, #0x10]
000000000027cfe0	ldp	x24, x23, [sp], #0x40
000000000027cfe4	ret
```

### `SimVector::Node::compareTo(SimVector::Node*)`

- **符号原名**：`__ZN9SimVector4Node9compareToEPS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000027cc58	stp	x24, x23, [sp, #-0x40]!
000000000027cc5c	stp	x22, x21, [sp, #0x10]
000000000027cc60	stp	x20, x19, [sp, #0x20]
000000000027cc64	stp	x29, x30, [sp, #0x30]
000000000027cc68	add	x29, sp, #0x30
000000000027cc6c	mov	x19, x1
000000000027cc70	mov	x20, x0
000000000027cc74	ldrb	w8, [x1, #0x17]
000000000027cc78	ldp	x9, x10, [x1]
000000000027cc7c	ldrsb	w11, [x0, #0x17]
000000000027cc80	tbnz	w11, #0x1f, 0x27cc90
000000000027cc84	and	x21, x11, #0xff
000000000027cc88	mov	x0, x20
000000000027cc8c	b	0x27cc94
000000000027cc90	ldp	x0, x21, [x20]
000000000027cc94	sxtb	w11, w8
000000000027cc98	cmp	w11, #0x0
000000000027cc9c	csel	x22, x10, x8, lt
000000000027cca0	csel	x1, x9, x19, lt
000000000027cca4	cmp	x22, x21
000000000027cca8	csel	x2, x22, x21, lo
000000000027ccac	cset	w23, lo
000000000027ccb0	bl	0x575e84 ; symbol stub for: _memcmp
000000000027ccb4	cmp	x21, x22
000000000027ccb8	csinv	w8, w23, wzr, hs
000000000027ccbc	cmp	w0, #0x0
000000000027ccc0	csel	w0, w8, w0, eq
000000000027ccc4	cbnz	w0, 0x27ccfc
000000000027ccc8	ldp	w8, w21, [x20, #0x18]
000000000027cccc	cmp	w21, w8
000000000027ccd0	csel	w22, w21, w8, gt
000000000027ccd4	cmp	w22, w21
000000000027ccd8	b.eq	0x27ccf8
000000000027ccdc	add	w21, w21, #0x1
000000000027cce0	mov	x0, x20
000000000027cce4	mov	x1, x19
000000000027cce8	mov	x2, x21
000000000027ccec	bl	__ZN9SimVector4Node16CompareNeighborsEPS0_i
000000000027ccf0	cbz	w0, 0x27ccd4
000000000027ccf4	b	0x27ccfc
000000000027ccf8	mov	w0, #0x0
000000000027ccfc	ldp	x29, x30, [sp, #0x30]
000000000027cd00	ldp	x20, x19, [sp, #0x20]
000000000027cd04	ldp	x22, x21, [sp, #0x10]
000000000027cd08	ldp	x24, x23, [sp], #0x40
000000000027cd0c	ret
```

### `SimVector::Node::~Node()`

- **符号原名**：`__ZN9SimVector4NodeD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000027ead4	stp	x22, x21, [sp, #-0x30]!
000000000027ead8	stp	x20, x19, [sp, #0x10]
000000000027eadc	stp	x29, x30, [sp, #0x20]
000000000027eae0	add	x29, sp, #0x20
000000000027eae4	mov	x19, x0
000000000027eae8	ldp	x0, x8, [x0, #0x20]
000000000027eaec	sub	x9, x8, x0
000000000027eaf0	lsr	x9, x9, #3
000000000027eaf4	cmp	w9, #0x1
000000000027eaf8	b.lt	0x27eb2c
000000000027eafc	mov	x21, #0x0
000000000027eb00	ldr	x20, [x0, x21, lsl #3]
000000000027eb04	cbz	x20, 0x27eb18
000000000027eb08	mov	x0, x20
000000000027eb0c	bl	__ZN9SimVector4NodeD2Ev
000000000027eb10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027eb14	ldp	x0, x8, [x19, #0x20]
000000000027eb18	add	x21, x21, #0x1
000000000027eb1c	sub	x9, x8, x0
000000000027eb20	lsr	x9, x9, #3
000000000027eb24	cmp	x21, w9, sxtw
000000000027eb28	b.lt	0x27eb00
000000000027eb2c	cbz	x0, 0x27eb38
000000000027eb30	str	x0, [x19, #0x28]
000000000027eb34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027eb38	ldrsb	w8, [x19, #0x17]
000000000027eb3c	tbz	w8, #0x1f, 0x27eb48
000000000027eb40	ldr	x0, [x19]
000000000027eb44	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027eb48	mov	x0, x19
000000000027eb4c	ldp	x29, x30, [sp, #0x20]
000000000027eb50	ldp	x20, x19, [sp, #0x10]
000000000027eb54	ldp	x22, x21, [sp], #0x30
000000000027eb58	ret
```

### `SimVector::Node::sort(int)`

- **符号原名**：`__ZN9SimVector4Node4sortEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000027cdd4	stp	x22, x21, [sp, #-0x30]!
000000000027cdd8	stp	x20, x19, [sp, #0x10]
000000000027cddc	stp	x29, x30, [sp, #0x20]
000000000027cde0	add	x29, sp, #0x20
000000000027cde4	mov	x19, x0
000000000027cde8	ldr	w8, [x0, #0x1c]
000000000027cdec	cmp	w8, w1
000000000027cdf0	b.ne	0x27ce08
000000000027cdf4	mov	x0, x19
000000000027cdf8	ldp	x29, x30, [sp, #0x20]
000000000027cdfc	ldp	x20, x19, [sp, #0x10]
000000000027ce00	ldp	x22, x21, [sp], #0x30
000000000027ce04	b	__ZN9SimVector4Node13sortNeighborsEv
000000000027ce08	ldp	x8, x9, [x19, #0x20]
000000000027ce0c	sub	x9, x9, x8
000000000027ce10	lsr	x9, x9, #3
000000000027ce14	cmp	w9, #0x1
000000000027ce18	b.lt	0x27ce48
000000000027ce1c	mov	x20, x1
000000000027ce20	mov	x21, #0x0
000000000027ce24	ldr	x0, [x8, x21, lsl #3]
000000000027ce28	mov	x1, x20
000000000027ce2c	bl	__ZN9SimVector4Node4sortEi
000000000027ce30	add	x21, x21, #0x1
000000000027ce34	ldp	x8, x9, [x19, #0x20]
000000000027ce38	sub	x9, x9, x8
000000000027ce3c	lsr	x9, x9, #3
000000000027ce40	cmp	x21, w9, sxtw
000000000027ce44	b.lt	0x27ce24
000000000027ce48	ldp	x29, x30, [sp, #0x20]
000000000027ce4c	ldp	x20, x19, [sp, #0x10]
000000000027ce50	ldp	x22, x21, [sp], #0x30
000000000027ce54	ret
```

### `SimVector::Node::makeSubCode(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN9SimVector4Node11makeSubCodeERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000027caec	stp	x22, x21, [sp, #-0x30]!
000000000027caf0	stp	x20, x19, [sp, #0x10]
000000000027caf4	stp	x29, x30, [sp, #0x20]
000000000027caf8	add	x29, sp, #0x20
000000000027cafc	ldp	x8, x9, [x0, #0x20]
000000000027cb00	sub	x9, x9, x8
000000000027cb04	lsr	x9, x9, #3
000000000027cb08	cmp	w9, #0x1
000000000027cb0c	b.lt	0x27cb58
000000000027cb10	mov	x19, x1
000000000027cb14	mov	x20, x0
000000000027cb18	mov	x21, #0x0
000000000027cb1c	ldr	x8, [x8, x21, lsl #3]
000000000027cb20	ldrb	w9, [x8, #0x17]
000000000027cb24	sxtb	w10, w9
000000000027cb28	ldp	x11, x12, [x8]
000000000027cb2c	cmp	w10, #0x0
000000000027cb30	csel	x1, x11, x8, lt
000000000027cb34	csel	x2, x12, x9, lt
000000000027cb38	mov	x0, x19
000000000027cb3c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000027cb40	add	x21, x21, #0x1
000000000027cb44	ldp	x8, x9, [x20, #0x20]
000000000027cb48	sub	x9, x9, x8
000000000027cb4c	lsr	x9, x9, #3
000000000027cb50	cmp	x21, w9, sxtw
000000000027cb54	b.lt	0x27cb1c
000000000027cb58	ldp	x29, x30, [sp, #0x20]
000000000027cb5c	ldp	x20, x19, [sp, #0x10]
000000000027cb60	ldp	x22, x21, [sp], #0x30
000000000027cb64	ret
```

### `SimVector::createVector(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN9SimVector12createVectorERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000027df60	stp	x22, x21, [sp, #-0x30]!
000000000027df64	stp	x20, x19, [sp, #0x10]
000000000027df68	stp	x29, x30, [sp, #0x20]
000000000027df6c	add	x29, sp, #0x20
000000000027df70	mov	x19, x1
000000000027df74	mov	x20, x0
000000000027df78	ldr	w8, [x0, #0x8]
000000000027df7c	cmp	w8, #0x1
000000000027df80	b.lt	0x27dfa0
000000000027df84	add	w21, w8, #0x1
000000000027df88	sub	w1, w21, #0x2
000000000027df8c	ldr	x0, [x20]
000000000027df90	bl	__ZN9SimVector4Node4sortEi
000000000027df94	sub	w21, w21, #0x1
000000000027df98	cmp	w21, #0x1
000000000027df9c	b.hi	0x27df88
000000000027dfa0	ldr	x1, [x20]
000000000027dfa4	ldrsb	w8, [x1, #0x17]
000000000027dfa8	tbz	w8, #0x1f, 0x27dfb0
000000000027dfac	ldr	x1, [x1]
000000000027dfb0	mov	x0, x19
000000000027dfb4	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000027dfb8	ldr	x0, [x20]
000000000027dfbc	mov	x1, x19
000000000027dfc0	bl	__ZN9SimVector4Node14sumAllSubCodesERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000027dfc4	mov	x1, x19
000000000027dfc8	ldp	x29, x30, [sp, #0x20]
000000000027dfcc	ldp	x20, x19, [sp, #0x10]
000000000027dfd0	ldp	x22, x21, [sp], #0x30
000000000027dfd4	b	__ZN9SimVector11cleanVectorERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `SimVector::Node::sumAllSubCodes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN9SimVector4Node14sumAllSubCodesERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
000000000027ceb4	stp	x22, x21, [sp, #-0x30]!
000000000027ceb8	stp	x20, x19, [sp, #0x10]
000000000027cebc	stp	x29, x30, [sp, #0x20]
000000000027cec0	add	x29, sp, #0x20
000000000027cec4	ldp	w8, w21, [x0, #0x18]
000000000027cec8	cmp	w21, w8
000000000027cecc	b.ge	0x27cf14
000000000027ced0	mov	x19, x1
000000000027ced4	mov	x20, x0
000000000027ced8	adrp	x22, 1103 ; 0x6cb000
000000000027cedc	mov	x0, x20
000000000027cee0	mov	x1, x21
000000000027cee4	mov	x2, x19
000000000027cee8	bl	__ZN9SimVector4Node11sumSubCodesEiRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
000000000027ceec	ldrsw	x8, [x20, #0x1c]
000000000027cef0	ldr	x9, [x22, #0x9e0]
000000000027cef4	ldrsb	w2, [x9, x8]
000000000027cef8	mov	x0, x19
000000000027cefc	mov	w1, #0x1
000000000027cf00	bl	0x5754a0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
000000000027cf04	add	w21, w21, #0x1
000000000027cf08	ldr	w8, [x20, #0x18]
000000000027cf0c	cmp	w21, w8
000000000027cf10	b.lt	0x27cedc
000000000027cf14	ldp	x29, x30, [sp, #0x20]
000000000027cf18	ldp	x20, x19, [sp, #0x10]
000000000027cf1c	ldp	x22, x21, [sp], #0x30
000000000027cf20	ret
```

### `SimVector::setStartCode(char const*)`

- **符号原名**：`__ZN9SimVector12setStartCodeEPKc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000027e6f4	sub	sp, sp, #0x40
000000000027e6f8	stp	x20, x19, [sp, #0x20]
000000000027e6fc	stp	x29, x30, [sp, #0x30]
000000000027e700	add	x29, sp, #0x30
000000000027e704	ldr	x19, [x0]
000000000027e708	add	x0, sp, #0x8
000000000027e70c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027e710	add	x1, sp, #0x8
000000000027e714	mov	x0, x19
000000000027e718	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000027e71c	ldrsb	w8, [sp, #0x1f]
000000000027e720	tbz	w8, #0x1f, 0x27e72c
000000000027e724	ldr	x0, [sp, #0x8]
000000000027e728	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027e72c	ldp	x29, x30, [sp, #0x30]
000000000027e730	ldp	x20, x19, [sp, #0x20]
000000000027e734	add	sp, sp, #0x40
000000000027e738	ret
000000000027e73c	mov	x19, x0
000000000027e740	ldrsb	w8, [sp, #0x1f]
000000000027e744	tbz	w8, #0x1f, 0x27e750
000000000027e748	ldr	x0, [sp, #0x8]
000000000027e74c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027e750	mov	x0, x19
000000000027e754	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SimVector::Node::countNodes()`

- **符号原名**：`__ZN9SimVector4Node10countNodesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000027ce58	stp	x22, x21, [sp, #-0x30]!
000000000027ce5c	stp	x20, x19, [sp, #0x10]
000000000027ce60	stp	x29, x30, [sp, #0x20]
000000000027ce64	add	x29, sp, #0x20
000000000027ce68	ldp	x20, x8, [x0, #0x20]
000000000027ce6c	sub	x8, x8, x20
000000000027ce70	lsr	x9, x8, #3
000000000027ce74	cmp	w9, #0x1
000000000027ce78	b.lt	0x27ce9c
000000000027ce7c	ubfx	x21, x8, #3, #32
000000000027ce80	mov	w19, #0x1
000000000027ce84	ldr	x0, [x20], #0x8
000000000027ce88	bl	__ZN9SimVector4Node10countNodesEv
000000000027ce8c	add	w19, w0, w19
000000000027ce90	subs	x21, x21, #0x1
000000000027ce94	b.ne	0x27ce84
000000000027ce98	b	0x27cea0
000000000027ce9c	mov	w19, #0x1
000000000027cea0	mov	x0, x19
000000000027cea4	ldp	x29, x30, [sp, #0x20]
000000000027cea8	ldp	x20, x19, [sp, #0x10]
000000000027ceac	ldp	x22, x21, [sp], #0x30
000000000027ceb0	ret
```

### `SimVector::sortAll()`

- **符号原名**：`__ZN9SimVector7sortAllEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000027ddd0	stp	x20, x19, [sp, #-0x20]!
000000000027ddd4	stp	x29, x30, [sp, #0x10]
000000000027ddd8	add	x29, sp, #0x10
000000000027dddc	ldr	w8, [x0, #0x8]
000000000027dde0	cmp	w8, #0x1
000000000027dde4	b.lt	0x27de08
000000000027dde8	mov	x19, x0
000000000027ddec	add	w20, w8, #0x1
000000000027ddf0	sub	w1, w20, #0x2
000000000027ddf4	ldr	x0, [x19]
000000000027ddf8	bl	__ZN9SimVector4Node4sortEi
000000000027ddfc	sub	w20, w20, #0x1
000000000027de00	cmp	w20, #0x1
000000000027de04	b.hi	0x27ddf0
000000000027de08	ldp	x29, x30, [sp, #0x10]
000000000027de0c	ldp	x20, x19, [sp], #0x20
000000000027de10	ret
```

### `SimVector::~SimVector()`

- **符号原名**：`__ZN9SimVectorD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000027eaa4	stp	x20, x19, [sp, #-0x20]!
000000000027eaa8	stp	x29, x30, [sp, #0x10]
000000000027eaac	add	x29, sp, #0x10
000000000027eab0	mov	x19, x0
000000000027eab4	ldr	x0, [x0]
000000000027eab8	cbz	x0, 0x27eac4
000000000027eabc	bl	__ZN9SimVector4NodeD2Ev
000000000027eac0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000027eac4	mov	x0, x19
000000000027eac8	ldp	x29, x30, [sp, #0x10]
000000000027eacc	ldp	x20, x19, [sp], #0x20
000000000027ead0	ret
```

### `SimVector::Node::addDelimiter(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int)`

- **符号原名**：`__ZN9SimVector4Node12addDelimiterERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000027cad4	mov	x0, x1
000000000027cad8	adrp	x8, 1103 ; 0x6cb000
000000000027cadc	ldr	x8, [x8, #0x9e0]
000000000027cae0	ldrsb	w2, [x8, w2, sxtw]
000000000027cae4	mov	w1, #0x1
000000000027cae8	b	0x5754a0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc
```

