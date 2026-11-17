# 类反汇编规范：`ccMolecularWeightParser`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccMolecularWeightParser::Parse(double*, double*)` | 125 | Complex |
| `ccMolecularWeightParser::GetOp()` | 23 | Medium |
| `ccMolecularWeightParser::GetVal(double*)` | 32 | Medium |
| `ccMolecularWeightParser::Set(ccMolecularWeightParser::MwOperator, double, double*, double*)` | 19 | Medium |
| `ccMolecularWeightParser::GetAnd()` | 27 | Medium |
| `ccMolecularWeightParser::OpOk(int, int)` | 8 | Medium |
| `ccMolecularWeightParser::ParseNumericRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*, double*)` | 120 | Complex |
| `ccMolecularWeightParser::DetermineSearchRangeFromSingleValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*, double*)` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccMolecularWeightParser::Parse(double*, double*)`

- **符号原名**：`__ZN23ccMolecularWeightParser5ParseEPdS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
000000000027bf38	sub	sp, sp, #0x50
000000000027bf3c	stp	x24, x23, [sp, #0x10]
000000000027bf40	stp	x22, x21, [sp, #0x20]
000000000027bf44	stp	x20, x19, [sp, #0x30]
000000000027bf48	stp	x29, x30, [sp, #0x40]
000000000027bf4c	add	x29, sp, #0x40
000000000027bf50	mov	x19, x2
000000000027bf54	mov	x20, x1
000000000027bf58	mov	x21, x0
000000000027bf5c	mov	x8, #0xa2000000
000000000027bf60	movk	x8, #0x1a94, lsl #32
000000000027bf64	movk	x8, #0xc26d, lsl #48
000000000027bf68	str	x8, [x1]
000000000027bf6c	mov	x8, #0xa2000000
000000000027bf70	movk	x8, #0x1a94, lsl #32
000000000027bf74	movk	x8, #0x426d, lsl #48
000000000027bf78	str	x8, [x2]
000000000027bf7c	ldr	x8, [x0]
000000000027bf80	ldrb	w9, [x8]
000000000027bf84	cmp	w9, #0x3e
000000000027bf88	b.eq	0x27bfac
000000000027bf8c	cmp	w9, #0x3c
000000000027bf90	b.ne	0x27c0f8
000000000027bf94	ldrb	w9, [x8, #0x1]!
000000000027bf98	cmp	w9, #0x3d
000000000027bf9c	cinc	x8, x8, eq
000000000027bfa0	mov	w9, #0x3
000000000027bfa4	csinc	w22, w9, wzr, ne
000000000027bfa8	b	0x27bfc4
000000000027bfac	ldrb	w9, [x8, #0x1]!
000000000027bfb0	mov	w10, #0x4
000000000027bfb4	mov	w11, #0x2
000000000027bfb8	cmp	w9, #0x3d
000000000027bfbc	csel	w22, w11, w10, eq
000000000027bfc0	cinc	x8, x8, eq
000000000027bfc4	str	x8, [x21]
000000000027bfc8	add	x1, sp, #0x8
000000000027bfcc	mov	x0, x21
000000000027bfd0	bl	__ZN23ccMolecularWeightParser6GetValEPd
000000000027bfd4	cbz	w0, 0x27c114
000000000027bfd8	sub	w8, w22, #0x1
000000000027bfdc	cmp	w8, #0x3
000000000027bfe0	b.hi	0x27c024
000000000027bfe4	ldr	d0, [sp, #0x8]
000000000027bfe8	adrp	x9, 1765 ; 0x960000
000000000027bfec	add	x9, x9, #0x388
000000000027bff0	adr	x10, #16
000000000027bff4	ldrb	w11, [x9, x8]
000000000027bff8	add	x10, x10, x11, lsl #2
000000000027bffc	br	x10
000000000027c000	adrp	x8, 1764 ; 0x960000
000000000027c004	ldr	d1, [x8, #0x380]
000000000027c008	fadd	d0, d0, d1
000000000027c00c	str	d0, [x19]
000000000027c010	b	0x27c024
000000000027c014	adrp	x8, 1763 ; 0x95f000
000000000027c018	ldr	d1, [x8, #0x3e0]
000000000027c01c	fadd	d0, d0, d1
000000000027c020	str	d0, [x20]
000000000027c024	ldr	x8, [x21]
000000000027c028	cbz	x8, 0x27c110
000000000027c02c	ldrb	w8, [x8]
000000000027c030	cbz	w8, 0x27c110
000000000027c034	mov	x0, x21
000000000027c038	bl	__ZN23ccMolecularWeightParser6GetAndEv
000000000027c03c	cbz	w0, 0x27c114
000000000027c040	ldr	x8, [x21]
000000000027c044	ldrb	w9, [x8]
000000000027c048	cmp	w9, #0x3e
000000000027c04c	b.eq	0x27c070
000000000027c050	cmp	w9, #0x3c
000000000027c054	b.ne	0x27c0f8
000000000027c058	ldrb	w9, [x8, #0x1]!
000000000027c05c	cmp	w9, #0x3d
000000000027c060	cinc	x8, x8, eq
000000000027c064	mov	w9, #0x3
000000000027c068	csinc	w23, w9, wzr, ne
000000000027c06c	b	0x27c088
000000000027c070	ldrb	w9, [x8, #0x1]!
000000000027c074	mov	w10, #0x4
000000000027c078	mov	w11, #0x2
000000000027c07c	cmp	w9, #0x3d
000000000027c080	csel	w23, w11, w10, eq
000000000027c084	cinc	x8, x8, eq
000000000027c088	str	x8, [x21]
000000000027c08c	and	w8, w22, #0xfffffffd
000000000027c090	cmp	w8, #0x1
000000000027c094	cset	w8, ne
000000000027c098	cmp	w23, #0x2
000000000027c09c	ccmp	w23, #0x4, #0x4, ne
000000000027c0a0	cset	w9, eq
000000000027c0a4	cmp	w8, w9
000000000027c0a8	b.eq	0x27c0f8
000000000027c0ac	add	x1, sp, #0x8
000000000027c0b0	mov	x0, x21
000000000027c0b4	bl	__ZN23ccMolecularWeightParser6GetValEPd
000000000027c0b8	cbz	w0, 0x27c114
000000000027c0bc	sub	w8, w23, #0x1
000000000027c0c0	cmp	w8, #0x3
000000000027c0c4	b.hi	0x27c110
000000000027c0c8	ldr	d0, [sp, #0x8]
000000000027c0cc	adrp	x9, 1764 ; 0x960000
000000000027c0d0	add	x9, x9, #0x38c
000000000027c0d4	adr	x10, #16
000000000027c0d8	ldrb	w11, [x9, x8]
000000000027c0dc	add	x10, x10, x11, lsl #2
000000000027c0e0	br	x10
000000000027c0e4	adrp	x8, 1764 ; 0x960000
000000000027c0e8	ldr	d1, [x8, #0x380]
000000000027c0ec	fadd	d0, d0, d1
000000000027c0f0	str	d0, [x19]
000000000027c0f4	b	0x27c110
000000000027c0f8	mov	w0, #0x0
000000000027c0fc	b	0x27c114
000000000027c100	adrp	x8, 1763 ; 0x95f000
000000000027c104	ldr	d1, [x8, #0x3e0]
000000000027c108	fadd	d0, d0, d1
000000000027c10c	str	d0, [x20]
000000000027c110	mov	w0, #0x1
000000000027c114	ldp	x29, x30, [sp, #0x40]
000000000027c118	ldp	x20, x19, [sp, #0x30]
000000000027c11c	ldp	x22, x21, [sp, #0x20]
000000000027c120	ldp	x24, x23, [sp, #0x10]
000000000027c124	add	sp, sp, #0x50
000000000027c128	ret
```

### `ccMolecularWeightParser::ParseNumericRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*, double*)`

- **符号原名**：`__ZN23ccMolecularWeightParser17ParseNumericRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPdS9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
000000000027c2e0	sub	sp, sp, #0x140
000000000027c2e4	stp	x22, x21, [sp, #0x110]
000000000027c2e8	stp	x20, x19, [sp, #0x120]
000000000027c2ec	stp	x29, x30, [sp, #0x130]
000000000027c2f0	add	x29, sp, #0x130
000000000027c2f4	mov	x19, x2
000000000027c2f8	mov	x20, x1
000000000027c2fc	sub	x8, x29, #0x40
000000000027c300	bl	__ZN2cs18TrimWhitespaceLeftERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000027c304	ldursb	w8, [x29, #-0x29]
000000000027c308	tbnz	w8, #0x1f, 0x27c318
000000000027c30c	cbz	w8, 0x27c42c
000000000027c310	sub	x8, x29, #0x40
000000000027c314	b	0x27c324
000000000027c318	ldur	x8, [x29, #-0x38]
000000000027c31c	cbz	x8, 0x27c434
000000000027c320	ldur	x8, [x29, #-0x40]
000000000027c324	ldrb	w21, [x8]
000000000027c328	cmp	w21, #0x2d
000000000027c32c	b.ne	0x27c368
000000000027c330	add	x0, sp, #0x18
000000000027c334	sub	x1, x29, #0x40
000000000027c338	mov	x4, sp
000000000027c33c	mov	w2, #0x1
000000000027c340	mov	x3, #-0x1
000000000027c344	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000027c348	ldursb	w8, [x29, #-0x29]
000000000027c34c	tbz	w8, #0x1f, 0x27c358
000000000027c350	ldur	x0, [x29, #-0x40]
000000000027c354	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027c358	ldur	q0, [sp, #0x18]
000000000027c35c	stur	q0, [x29, #-0x40]
000000000027c360	ldr	x8, [sp, #0x28]
000000000027c364	stur	x8, [x29, #-0x30]
000000000027c368	adrp	x2, 1692 ; 0x918000
000000000027c36c	add	x2, x2, #0xe77 ; literal pool for: "-"
000000000027c370	add	x0, sp, #0x18
000000000027c374	sub	x1, x29, #0x40
000000000027c378	mov	w3, #0x0
000000000027c37c	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
000000000027c380	stp	xzr, xzr, [sp]
000000000027c384	str	xzr, [sp, #0x10]
000000000027c388	add	x0, sp, #0x18
000000000027c38c	mov	x1, sp
000000000027c390	mov	x2, #0x0
000000000027c394	mov	x3, #0x0
000000000027c398	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000027c39c	tbz	w0, #0x0, 0x27c404
000000000027c3a0	mov	x0, sp
000000000027c3a4	mov	x1, x20
000000000027c3a8	bl	__ZN2cs6IsRealERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPd
000000000027c3ac	cbz	w0, 0x27c404
000000000027c3b0	cmp	w21, #0x2d
000000000027c3b4	b.ne	0x27c3c4
000000000027c3b8	ldr	d0, [x20]
000000000027c3bc	fneg	d0, d0
000000000027c3c0	str	d0, [x20]
000000000027c3c4	add	x0, sp, #0x18
000000000027c3c8	mov	x1, sp
000000000027c3cc	mov	x2, #0x0
000000000027c3d0	mov	x3, #0x0
000000000027c3d4	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000027c3d8	tbz	w0, #0x0, 0x27c458
000000000027c3dc	mov	x0, sp
000000000027c3e0	mov	x1, x19
000000000027c3e4	bl	__ZN2cs6IsRealERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPd
000000000027c3e8	cbz	w0, 0x27c404
000000000027c3ec	add	x0, sp, #0x18
000000000027c3f0	mov	x1, sp
000000000027c3f4	mov	x2, #0x0
000000000027c3f8	mov	x3, #0x0
000000000027c3fc	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000027c400	tbz	w0, #0x0, 0x27c468
000000000027c404	mov	w19, #0x0
000000000027c408	ldrsb	w8, [sp, #0x17]
000000000027c40c	tbz	w8, #0x1f, 0x27c418
000000000027c410	ldr	x0, [sp]
000000000027c414	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027c418	add	x0, sp, #0x18
000000000027c41c	bl	__ZN2cs11csTokenizerD2Ev
000000000027c420	ldursb	w8, [x29, #-0x29]
000000000027c424	tbz	w8, #0x1f, 0x27c440
000000000027c428	b	0x27c438
000000000027c42c	mov	w19, #0x0
000000000027c430	b	0x27c440
000000000027c434	mov	w19, #0x0
000000000027c438	ldur	x0, [x29, #-0x40]
000000000027c43c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027c440	mov	x0, x19
000000000027c444	ldp	x29, x30, [sp, #0x130]
000000000027c448	ldp	x20, x19, [sp, #0x120]
000000000027c44c	ldp	x22, x21, [sp, #0x110]
000000000027c450	add	sp, sp, #0x140
000000000027c454	ret
000000000027c458	ldr	d0, [x20]
000000000027c45c	str	d0, [x19]
000000000027c460	mov	w19, #0x1
000000000027c464	b	0x27c408
000000000027c468	ldr	d1, [x19]
000000000027c46c	ldr	d0, [x20]
000000000027c470	fcmp	d1, d0
000000000027c474	b.pl	0x27c460
000000000027c478	str	d1, [x20]
000000000027c47c	b	0x27c45c
000000000027c480	b	0x27c484
000000000027c484	mov	x19, x0
000000000027c488	b	0x27c4a8
000000000027c48c	mov	x19, x0
000000000027c490	ldrsb	w8, [sp, #0x17]
000000000027c494	tbz	w8, #0x1f, 0x27c4a0
000000000027c498	ldr	x0, [sp]
000000000027c49c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027c4a0	add	x0, sp, #0x18
000000000027c4a4	bl	__ZN2cs11csTokenizerD2Ev
000000000027c4a8	ldursb	w8, [x29, #-0x29]
000000000027c4ac	tbz	w8, #0x1f, 0x27c4b8
000000000027c4b0	ldur	x0, [x29, #-0x40]
000000000027c4b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027c4b8	mov	x0, x19
000000000027c4bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccMolecularWeightParser::GetVal(double*)`

- **符号原名**：`__ZN23ccMolecularWeightParser6GetValEPd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000027c188	sub	sp, sp, #0x30
000000000027c18c	stp	x20, x19, [sp, #0x10]
000000000027c190	stp	x29, x30, [sp, #0x20]
000000000027c194	add	x29, sp, #0x20
000000000027c198	mov	x19, x0
000000000027c19c	ldr	x0, [x0]
000000000027c1a0	ldrb	w8, [x0]
000000000027c1a4	sub	w9, w8, #0x9
000000000027c1a8	cmp	w9, #0x5
000000000027c1ac	b.hs	0x27c1bc
000000000027c1b0	add	x0, x0, #0x1
000000000027c1b4	str	x0, [x19]
000000000027c1b8	b	0x27c1a0
000000000027c1bc	cmp	w8, #0x20
000000000027c1c0	b.eq	0x27c1b0
000000000027c1c4	str	x1, [sp]
000000000027c1c8	adrp	x1, 1698 ; 0x91e000
000000000027c1cc	add	x1, x1, #0x16a ; literal pool for: "%lf"
000000000027c1d0	bl	0x889b20 ; symbol stub for: _sscanf
000000000027c1d4	mov	x20, x0
000000000027c1d8	cmp	w0, #0x1
000000000027c1dc	b.ne	0x27c1f0
000000000027c1e0	ldr	x0, [x19]
000000000027c1e4	mov	w1, #0x20
000000000027c1e8	bl	0x889b50 ; symbol stub for: _strchr
000000000027c1ec	str	x0, [x19]
000000000027c1f0	cmp	w20, #0x1
000000000027c1f4	cset	w0, eq
000000000027c1f8	ldp	x29, x30, [sp, #0x20]
000000000027c1fc	ldp	x20, x19, [sp, #0x10]
000000000027c200	add	sp, sp, #0x30
000000000027c204	ret
```

### `ccMolecularWeightParser::GetAnd()`

- **符号原名**：`__ZN23ccMolecularWeightParser6GetAndEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000027c254	stp	x20, x19, [sp, #-0x20]!
000000000027c258	stp	x29, x30, [sp, #0x10]
000000000027c25c	add	x29, sp, #0x10
000000000027c260	mov	x19, x0
000000000027c264	ldr	x0, [x0]
000000000027c268	ldrb	w8, [x0]
000000000027c26c	sub	w9, w8, #0x9
000000000027c270	cmp	w9, #0x5
000000000027c274	b.hs	0x27c284
000000000027c278	add	x0, x0, #0x1
000000000027c27c	str	x0, [x19]
000000000027c280	b	0x27c268
000000000027c284	cmp	w8, #0x20
000000000027c288	b.eq	0x27c278
000000000027c28c	adrp	x1, 1698 ; 0x91e000
000000000027c290	add	x1, x1, #0x16e ; literal pool for: "AND "
000000000027c294	mov	w2, #0x4
000000000027c298	bl	__Z8strnicmpPKcS0_m
000000000027c29c	cbnz	w0, 0x27c2ac
000000000027c2a0	ldr	x8, [x19]
000000000027c2a4	add	x8, x8, #0x4
000000000027c2a8	str	x8, [x19]
000000000027c2ac	cmp	w0, #0x0
000000000027c2b0	cset	w0, eq
000000000027c2b4	ldp	x29, x30, [sp, #0x10]
000000000027c2b8	ldp	x20, x19, [sp], #0x20
000000000027c2bc	ret
```

### `ccMolecularWeightParser::GetOp()`

- **符号原名**：`__ZN23ccMolecularWeightParser5GetOpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000027c12c	ldr	x9, [x0]
000000000027c130	ldrb	w8, [x9]
000000000027c134	cmp	w8, #0x3e
000000000027c138	b.eq	0x27c15c
000000000027c13c	cmp	w8, #0x3c
000000000027c140	b.ne	0x27c17c
000000000027c144	ldrb	w8, [x9, #0x1]!
000000000027c148	cmp	w8, #0x3d
000000000027c14c	cinc	x9, x9, eq
000000000027c150	mov	w8, #0x3
000000000027c154	csinc	w8, w8, wzr, ne
000000000027c158	b	0x27c174
000000000027c15c	ldrb	w8, [x9, #0x1]!
000000000027c160	mov	w10, #0x4
000000000027c164	mov	w11, #0x2
000000000027c168	cmp	w8, #0x3d
000000000027c16c	csel	w8, w11, w10, eq
000000000027c170	cinc	x9, x9, eq
000000000027c174	str	x9, [x0]
000000000027c178	b	0x27c180
000000000027c17c	mov	w8, #0x0
000000000027c180	mov	x0, x8
000000000027c184	ret
```

### `ccMolecularWeightParser::DetermineSearchRangeFromSingleValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*, double*)`

- **符号原名**：`__ZN23ccMolecularWeightParser35DetermineSearchRangeFromSingleValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPdS9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000027c4c0	sub	sp, sp, #0x30
000000000027c4c4	stp	x20, x19, [sp, #0x10]
000000000027c4c8	stp	x29, x30, [sp, #0x20]
000000000027c4cc	add	x29, sp, #0x20
000000000027c4d0	mov	x19, x2
000000000027c4d4	mov	x20, x1
000000000027c4d8	mov	x1, x0
000000000027c4dc	mov	x0, sp
000000000027c4e0	bl	__ZN9csRealNumC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000027c4e4	ldp	d0, d1, [sp]
000000000027c4e8	fmov	d2, #0.50000000
000000000027c4ec	fmul	d1, d1, d2
000000000027c4f0	fmov	d3, #1.00000000
000000000027c4f4	fcmp	d1, d3
000000000027c4f8	fcsel	d1, d2, d1, gt
000000000027c4fc	fsub	d2, d0, d1
000000000027c500	str	d2, [x20]
000000000027c504	fadd	d0, d0, d1
000000000027c508	str	d0, [x19]
000000000027c50c	ldp	x29, x30, [sp, #0x20]
000000000027c510	ldp	x20, x19, [sp, #0x10]
000000000027c514	add	sp, sp, #0x30
000000000027c518	ret
```

### `ccMolecularWeightParser::Set(ccMolecularWeightParser::MwOperator, double, double*, double*)`

- **符号原名**：`__ZN23ccMolecularWeightParser3SetENS_10MwOperatorEdPdS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000027c208	sub	w8, w1, #0x1
000000000027c20c	cmp	w8, #0x3
000000000027c210	b.hi	0x27c250
000000000027c214	adrp	x9, 1764 ; 0x960000
000000000027c218	add	x9, x9, #0x390
000000000027c21c	adr	x10, #16
000000000027c220	ldrb	w11, [x9, x8]
000000000027c224	add	x10, x10, x11, lsl #2
000000000027c228	br	x10
000000000027c22c	adrp	x8, 1764 ; 0x960000
000000000027c230	ldr	d1, [x8, #0x380]
000000000027c234	fadd	d0, d0, d1
000000000027c238	str	d0, [x3]
000000000027c23c	ret
000000000027c240	adrp	x8, 1763 ; 0x95f000
000000000027c244	ldr	d1, [x8, #0x3e0]
000000000027c248	fadd	d0, d0, d1
000000000027c24c	str	d0, [x2]
000000000027c250	ret
```

### `ccMolecularWeightParser::OpOk(int, int)`

- **符号原名**：`__ZN23ccMolecularWeightParser4OpOkEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
000000000027c2c0	and	w8, w1, #0xfffffffd
000000000027c2c4	cmp	w8, #0x1
000000000027c2c8	cset	w8, ne
000000000027c2cc	cmp	w2, #0x2
000000000027c2d0	ccmp	w2, #0x4, #0x4, ne
000000000027c2d4	cset	w9, eq
000000000027c2d8	eor	w0, w8, w9
000000000027c2dc	ret
```

