# 类反汇编规范：`CDXBracketExpanderForLineNotation`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXBracketExpanderForLineNotation::DuplicateAtom(int)` | 57 | Complex |
| `CDXBracketExpanderForLineNotation::DuplicateBond(int, int, int)` | 92 | Complex |
| `CDXBracketExpanderForLineNotation::DuplicateBonds(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 143 | Complex |
| `CDXBracketExpanderForLineNotation::GetAtoms(int, int&, int&)` | 29 | Medium |
| `CDXBracketExpanderForLineNotation::SetAtoms(int, int, int)` | 26 | Medium |
| `CDXBracketExpanderForLineNotation::CleanupAfterExpansionFinal()` | 122 | Complex |
| `CDXBracketExpanderForLineNotation::~CDXBracketExpanderForLineNotation()` | 1 | Trivial/Inline |
| `CDXBracketExpanderForLineNotation::~CDXBracketExpanderForLineNotation()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXBracketExpanderForLineNotation::DuplicateBonds(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN33CDXBracketExpanderForLineNotation14DuplicateBondsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
0000000000367000	sub	sp, sp, #0xa0
0000000000367004	stp	x28, x27, [sp, #0x40]
0000000000367008	stp	x26, x25, [sp, #0x50]
000000000036700c	stp	x24, x23, [sp, #0x60]
0000000000367010	stp	x22, x21, [sp, #0x70]
0000000000367014	stp	x20, x19, [sp, #0x80]
0000000000367018	stp	x29, x30, [sp, #0x90]
000000000036701c	add	x29, sp, #0x90
0000000000367020	ldr	x8, [x0, #0x80]
0000000000367024	ldp	x8, x9, [x8, #0x18]
0000000000367028	sub	x8, x9, x8
000000000036702c	lsr	x8, x8, #4
0000000000367030	mov	w9, #0xaaab
0000000000367034	movk	w9, #0xaaaa, lsl #16
0000000000367038	mul	w24, w8, w9
000000000036703c	cmp	w24, #0x1
0000000000367040	b.lt	0x3671fc
0000000000367044	mov	x19, x0
0000000000367048	mov	w20, #0x0
000000000036704c	add	x25, x1, #0x8
0000000000367050	add	x8, sp, #0x10
0000000000367054	add	x9, x8, #0x10
0000000000367058	add	x8, x8, #0x28
000000000036705c	stp	x8, x9, [sp]
0000000000367060	ldr	x0, [x19, #0x80]
0000000000367064	mov	x1, x20
0000000000367068	bl	__ZN15LineNotationMol4BondEi
000000000036706c	mov	x22, x0
0000000000367070	ldr	x8, [x25]
0000000000367074	cbz	x8, 0x3670b4
0000000000367078	ldr	w9, [x22, #0x8]
000000000036707c	mov	x27, x25
0000000000367080	mov	x10, x8
0000000000367084	ldr	w11, [x10, #0x1c]
0000000000367088	add	x12, x10, #0x8
000000000036708c	cmp	w11, w9
0000000000367090	csel	x11, x12, x10, lt
0000000000367094	csel	x27, x27, x10, lt
0000000000367098	ldr	x10, [x11]
000000000036709c	cbnz	x10, 0x367084
00000000003670a0	cmp	x27, x25
00000000003670a4	b.eq	0x3670b4
00000000003670a8	ldr	w10, [x27, #0x1c]
00000000003670ac	cmp	w9, w10
00000000003670b0	b.ge	0x3670b8
00000000003670b4	mov	x27, x25
00000000003670b8	cbz	x8, 0x3670fc
00000000003670bc	ldr	w9, [x22, #0xc]
00000000003670c0	mov	x28, x25
00000000003670c4	ldr	w10, [x8, #0x1c]
00000000003670c8	add	x11, x8, #0x8
00000000003670cc	cmp	w10, w9
00000000003670d0	csel	x10, x11, x8, lt
00000000003670d4	csel	x28, x28, x8, lt
00000000003670d8	ldr	x8, [x10]
00000000003670dc	cbnz	x8, 0x3670c4
00000000003670e0	cmp	x28, x25
00000000003670e4	b.eq	0x3670fc
00000000003670e8	ldr	w8, [x28, #0x1c]
00000000003670ec	cmp	w9, w8
00000000003670f0	ccmp	x27, x25, #0x4, ge
00000000003670f4	ccmp	x28, x25, #0x4, ne
00000000003670f8	b.ne	0x36710c
00000000003670fc	add	w20, w20, #0x1
0000000000367100	cmp	w20, w24
0000000000367104	b.ne	0x367060
0000000000367108	b	0x3671fc
000000000036710c	ldr	q0, [x22]
0000000000367110	str	q0, [sp, #0x10]
0000000000367114	ldr	x0, [sp, #0x8]
0000000000367118	stp	xzr, xzr, [x0, #0x8]
000000000036711c	str	xzr, [x0]
0000000000367120	ldp	x1, x2, [x22, #0x10]
0000000000367124	sub	x8, x2, x1
0000000000367128	asr	x3, x8, #2
000000000036712c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000367130	ldr	w8, [x22, #0x28]
0000000000367134	ldrb	w9, [x22, #0x2c]
0000000000367138	ldr	x10, [sp]
000000000036713c	strb	w9, [x10, #0x4]
0000000000367140	str	w8, [x10]
0000000000367144	ldr	x0, [x19, #0x80]
0000000000367148	ldp	x8, x9, [x0, #0x18]!
000000000036714c	ldr	w23, [sp, #0x10]
0000000000367150	ldr	x10, [x0, #0x10]
0000000000367154	sub	x8, x9, x8
0000000000367158	lsr	x8, x8, #4
000000000036715c	mov	w11, #0xaaab
0000000000367160	movk	w11, #0xaaaa, lsl #16
0000000000367164	mul	w8, w8, w11
0000000000367168	ldr	w11, [x27, #0x20]
000000000036716c	str	w8, [sp, #0x10]
0000000000367170	ldr	w8, [x28, #0x20]
0000000000367174	stp	w11, w8, [sp, #0x18]
0000000000367178	cmp	x9, x10
000000000036717c	b.eq	0x36718c
0000000000367180	add	x1, sp, #0x10
0000000000367184	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
0000000000367188	b	0x367194
000000000036718c	add	x1, sp, #0x10
0000000000367190	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000367194	ldr	x22, [x19, #0x80]
0000000000367198	ldr	w27, [x27, #0x20]
000000000036719c	ldr	w28, [x28, #0x20]
00000000003671a0	mov	w8, #0x1
00000000003671a4	ldr	w26, [sp, #0x10]
00000000003671a8	mov	x21, x8
00000000003671ac	tst	w8, #0x1
00000000003671b0	csel	w1, w27, w28, ne
00000000003671b4	mov	x0, x22
00000000003671b8	bl	__ZN15LineNotationMol4AtomEi
00000000003671bc	ldp	x8, x9, [x0, #0x70]
00000000003671c0	cmp	x8, x9
00000000003671c4	b.eq	0x3671e0
00000000003671c8	ldr	w10, [x8]
00000000003671cc	cmp	w10, w23
00000000003671d0	b.ne	0x3671d8
00000000003671d4	str	w26, [x8]
00000000003671d8	add	x8, x8, #0x4
00000000003671dc	b	0x3671c0
00000000003671e0	mov	w8, #0x0
00000000003671e4	tbnz	w21, #0x0, 0x3671a8
00000000003671e8	ldr	x0, [sp, #0x20]
00000000003671ec	cbz	x0, 0x3670fc
00000000003671f0	str	x0, [sp, #0x28]
00000000003671f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003671f8	b	0x3670fc
00000000003671fc	ldp	x29, x30, [sp, #0x90]
0000000000367200	ldp	x20, x19, [sp, #0x80]
0000000000367204	ldp	x22, x21, [sp, #0x70]
0000000000367208	ldp	x24, x23, [sp, #0x60]
000000000036720c	ldp	x26, x25, [sp, #0x50]
0000000000367210	ldp	x28, x27, [sp, #0x40]
0000000000367214	add	sp, sp, #0xa0
0000000000367218	ret
000000000036721c	b	0x367220
0000000000367220	mov	x19, x0
0000000000367224	ldr	x0, [sp, #0x20]
0000000000367228	cbz	x0, 0x367234
000000000036722c	str	x0, [sp, #0x28]
0000000000367230	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000367234	mov	x0, x19
0000000000367238	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForLineNotation::CleanupAfterExpansionFinal()`

- **符号原名**：`__ZN33CDXBracketExpanderForLineNotation26CleanupAfterExpansionFinalEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
0000000000367318	stp	x24, x23, [sp, #-0x40]!
000000000036731c	stp	x22, x21, [sp, #0x10]
0000000000367320	stp	x20, x19, [sp, #0x20]
0000000000367324	stp	x29, x30, [sp, #0x30]
0000000000367328	add	x29, sp, #0x30
000000000036732c	mov	x19, x0
0000000000367330	ldr	x0, [x0, #0x80]
0000000000367334	ldp	x8, x9, [x0]
0000000000367338	cmp	x8, x9
000000000036733c	b.eq	0x367350
0000000000367340	ldr	x10, [x8, #0xb0]
0000000000367344	str	x10, [x8, #0xb8]
0000000000367348	add	x8, x8, #0xe8
000000000036734c	b	0x367338
0000000000367350	ldp	x21, x8, [x0, #0x18]
0000000000367354	cmp	x21, x8
0000000000367358	b.eq	0x3674e4
000000000036735c	mov	x22, #0x7ffffffffffffffc
0000000000367360	mov	x23, #0x3fffffffffffffff
0000000000367364	ldr	w1, [x21, #0x8]
0000000000367368	bl	__ZN15LineNotationMol4AtomEi
000000000036736c	mov	x20, x0
0000000000367370	ldr	x10, [x0, #0xb8]
0000000000367374	mov	x8, x0
0000000000367378	ldr	x9, [x8, #0xc0]!
000000000036737c	cmp	x10, x9
0000000000367380	b.eq	0x367394
0000000000367384	ldr	w8, [x21]
0000000000367388	str	w8, [x10], #0x4
000000000036738c	str	x10, [x20, #0xb8]
0000000000367390	b	0x367418
0000000000367394	add	x9, x20, #0xb0
0000000000367398	ldr	x0, [x9]
000000000036739c	sub	x11, x10, x0
00000000003673a0	asr	x24, x11, #2
00000000003673a4	add	x12, x24, #0x1
00000000003673a8	lsr	x13, x12, #62
00000000003673ac	cbnz	x13, 0x3674f8
00000000003673b0	asr	x9, x11, #1
00000000003673b4	cmp	x9, x12
00000000003673b8	csel	x9, x9, x12, hi
00000000003673bc	cmp	x11, x22
00000000003673c0	csel	x1, x9, x23, lo
00000000003673c4	cbz	x1, 0x3673dc
00000000003673c8	mov	x0, x8
00000000003673cc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000003673d0	mov	x8, x0
00000000003673d4	ldp	x0, x10, [x20, #0xb0]
00000000003673d8	b	0x3673e0
00000000003673dc	mov	x8, #0x0
00000000003673e0	add	x9, x8, x24, lsl #2
00000000003673e4	ldr	w12, [x21]
00000000003673e8	mov	x11, x9
00000000003673ec	str	w12, [x11], #0x4
00000000003673f0	cmp	x10, x0
00000000003673f4	b.eq	0x367404
00000000003673f8	ldr	w12, [x10, #-0x4]!
00000000003673fc	str	w12, [x9, #-0x4]!
0000000000367400	b	0x3673f0
0000000000367404	add	x8, x8, x1, lsl #2
0000000000367408	stp	x9, x11, [x20, #0xb0]
000000000036740c	str	x8, [x20, #0xc0]
0000000000367410	cbz	x0, 0x367418
0000000000367414	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000367418	ldr	x0, [x19, #0x80]
000000000036741c	ldr	w1, [x21, #0xc]
0000000000367420	bl	__ZN15LineNotationMol4AtomEi
0000000000367424	mov	x20, x0
0000000000367428	ldr	x10, [x0, #0xb8]
000000000036742c	mov	x8, x0
0000000000367430	ldr	x9, [x8, #0xc0]!
0000000000367434	cmp	x10, x9
0000000000367438	b.eq	0x36744c
000000000036743c	ldr	w8, [x21]
0000000000367440	str	w8, [x10], #0x4
0000000000367444	str	x10, [x20, #0xb8]
0000000000367448	b	0x3674d0
000000000036744c	add	x9, x20, #0xb0
0000000000367450	ldr	x0, [x9]
0000000000367454	sub	x11, x10, x0
0000000000367458	asr	x24, x11, #2
000000000036745c	add	x12, x24, #0x1
0000000000367460	lsr	x13, x12, #62
0000000000367464	cbnz	x13, 0x3674f8
0000000000367468	asr	x9, x11, #1
000000000036746c	cmp	x9, x12
0000000000367470	csel	x9, x9, x12, hi
0000000000367474	cmp	x11, x22
0000000000367478	csel	x1, x9, x23, lo
000000000036747c	cbz	x1, 0x367494
0000000000367480	mov	x0, x8
0000000000367484	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000367488	mov	x8, x0
000000000036748c	ldp	x0, x10, [x20, #0xb0]
0000000000367490	b	0x367498
0000000000367494	mov	x8, #0x0
0000000000367498	add	x9, x8, x24, lsl #2
000000000036749c	ldr	w12, [x21]
00000000003674a0	mov	x11, x9
00000000003674a4	str	w12, [x11], #0x4
00000000003674a8	cmp	x10, x0
00000000003674ac	b.eq	0x3674bc
00000000003674b0	ldr	w12, [x10, #-0x4]!
00000000003674b4	str	w12, [x9, #-0x4]!
00000000003674b8	b	0x3674a8
00000000003674bc	add	x8, x8, x1, lsl #2
00000000003674c0	stp	x9, x11, [x20, #0xb0]
00000000003674c4	str	x8, [x20, #0xc0]
00000000003674c8	cbz	x0, 0x3674d0
00000000003674cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003674d0	add	x21, x21, #0x30
00000000003674d4	ldr	x0, [x19, #0x80]
00000000003674d8	ldr	x8, [x0, #0x20]
00000000003674dc	cmp	x21, x8
00000000003674e0	b.ne	0x367364
00000000003674e4	ldp	x29, x30, [sp, #0x30]
00000000003674e8	ldp	x20, x19, [sp, #0x20]
00000000003674ec	ldp	x22, x21, [sp, #0x10]
00000000003674f0	ldp	x24, x23, [sp], #0x40
00000000003674f4	ret
00000000003674f8	mov	x0, x9
00000000003674fc	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
```

### `CDXBracketExpanderForLineNotation::DuplicateBond(int, int, int)`

- **符号原名**：`__ZN33CDXBracketExpanderForLineNotation13DuplicateBondEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
0000000000366e74	sub	sp, sp, #0x90
0000000000366e78	stp	x24, x23, [sp, #0x50]
0000000000366e7c	stp	x22, x21, [sp, #0x60]
0000000000366e80	stp	x20, x19, [sp, #0x70]
0000000000366e84	stp	x29, x30, [sp, #0x80]
0000000000366e88	add	x29, sp, #0x80
0000000000366e8c	mov	x19, x3
0000000000366e90	mov	x20, x2
0000000000366e94	mov	x21, x0
0000000000366e98	str	w1, [sp, #0x3c]
0000000000366e9c	ldp	x22, x0, [x0, #0x80]
0000000000366ea0	add	x8, sp, #0x3c
0000000000366ea4	stur	x8, [x29, #-0x38]
0000000000366ea8	adrp	x2, 1598 ; 0x9a4000
0000000000366eac	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000366eb0	add	x1, sp, #0x3c
0000000000366eb4	sub	x3, x29, #0x38
0000000000366eb8	add	x4, sp, #0x40
0000000000366ebc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000366ec0	ldr	w1, [x0, #0x20]
0000000000366ec4	mov	x0, x22
0000000000366ec8	bl	__ZN15LineNotationMol4BondEi
0000000000366ecc	mov	x22, x0
0000000000366ed0	ldr	q0, [x0]
0000000000366ed4	str	q0, [sp]
0000000000366ed8	mov	x8, sp
0000000000366edc	add	x0, x8, #0x10
0000000000366ee0	stp	xzr, xzr, [sp, #0x18]
0000000000366ee4	str	xzr, [sp, #0x10]
0000000000366ee8	ldp	x1, x2, [x22, #0x10]
0000000000366eec	sub	x8, x2, x1
0000000000366ef0	asr	x3, x8, #2
0000000000366ef4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000366ef8	ldr	w8, [x22, #0x28]
0000000000366efc	ldrb	w9, [x22, #0x2c]
0000000000366f00	strb	w9, [sp, #0x2c]
0000000000366f04	str	w8, [sp, #0x28]
0000000000366f08	ldr	x0, [x21, #0x80]
0000000000366f0c	ldp	x8, x9, [x0, #0x18]!
0000000000366f10	ldr	x10, [x0, #0x10]
0000000000366f14	sub	x8, x9, x8
0000000000366f18	lsr	x8, x8, #4
0000000000366f1c	mov	w11, #0xaaab
0000000000366f20	movk	w11, #0xaaaa, lsl #16
0000000000366f24	mul	w8, w8, w11
0000000000366f28	ldr	w22, [sp]
0000000000366f2c	str	w8, [sp]
0000000000366f30	stp	w20, w19, [sp, #0x8]
0000000000366f34	cmp	x9, x10
0000000000366f38	b.eq	0x366f48
0000000000366f3c	mov	x1, sp
0000000000366f40	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
0000000000366f44	b	0x366f50
0000000000366f48	mov	x1, sp
0000000000366f4c	bl	__ZNSt3__16vectorI16LineNotationBondNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000366f50	ldr	x21, [x21, #0x80]
0000000000366f54	mov	w8, #0x1
0000000000366f58	ldr	w23, [sp]
0000000000366f5c	mov	x24, x8
0000000000366f60	tst	w8, #0x1
0000000000366f64	csel	w1, w20, w19, ne
0000000000366f68	mov	x0, x21
0000000000366f6c	bl	__ZN15LineNotationMol4AtomEi
0000000000366f70	ldp	x8, x9, [x0, #0x70]
0000000000366f74	cmp	x8, x9
0000000000366f78	b.eq	0x366f94
0000000000366f7c	ldr	w10, [x8]
0000000000366f80	cmp	w10, w22
0000000000366f84	b.ne	0x366f8c
0000000000366f88	str	w23, [x8]
0000000000366f8c	add	x8, x8, #0x4
0000000000366f90	b	0x366f74
0000000000366f94	mov	w8, #0x0
0000000000366f98	tbnz	w24, #0x0, 0x366f5c
0000000000366f9c	ldr	x0, [sp, #0x10]
0000000000366fa0	cbz	x0, 0x366fac
0000000000366fa4	str	x0, [sp, #0x18]
0000000000366fa8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000366fac	ldp	x29, x30, [sp, #0x80]
0000000000366fb0	ldp	x20, x19, [sp, #0x70]
0000000000366fb4	ldp	x22, x21, [sp, #0x60]
0000000000366fb8	ldp	x24, x23, [sp, #0x50]
0000000000366fbc	add	sp, sp, #0x90
0000000000366fc0	ret
0000000000366fc4	b	0x366fc8
0000000000366fc8	mov	x19, x0
0000000000366fcc	ldr	x0, [sp, #0x10]
0000000000366fd0	cbz	x0, 0x366fdc
0000000000366fd4	str	x0, [sp, #0x18]
0000000000366fd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000366fdc	mov	x0, x19
0000000000366fe0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForLineNotation::DuplicateAtom(int)`

- **符号原名**：`__ZN33CDXBracketExpanderForLineNotation13DuplicateAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
0000000000366d74	sub	sp, sp, #0x120
0000000000366d78	stp	x28, x27, [sp, #0xf0]
0000000000366d7c	stp	x20, x19, [sp, #0x100]
0000000000366d80	stp	x29, x30, [sp, #0x110]
0000000000366d84	add	x29, sp, #0x110
0000000000366d88	mov	x19, x0
0000000000366d8c	ldr	x0, [x0, #0x80]
0000000000366d90	bl	__ZN15LineNotationMol4AtomEi
0000000000366d94	mov	x1, x0
0000000000366d98	add	x20, sp, #0x8
0000000000366d9c	add	x0, sp, #0x8
0000000000366da0	bl	__ZN16LineNotationAtomC2ERKS_
0000000000366da4	ldr	x0, [x19, #0x80]
0000000000366da8	ldp	x9, x8, [x0]
0000000000366dac	sub	x8, x8, x9
0000000000366db0	lsr	x8, x8, #3
0000000000366db4	mov	w9, #0xc235
0000000000366db8	movk	w9, #0x4f72, lsl #16
0000000000366dbc	mul	w8, w8, w9
0000000000366dc0	str	w8, [sp, #0x8]
0000000000366dc4	add	x1, sp, #0x8
0000000000366dc8	bl	__ZNSt3__16vectorI16LineNotationAtomNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000366dcc	ldr	w19, [sp, #0x8]
0000000000366dd0	add	x0, x20, #0xc8
0000000000366dd4	ldr	x1, [sp, #0xd8]
0000000000366dd8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000366ddc	ldr	x0, [sp, #0xb8]
0000000000366de0	cbz	x0, 0x366dec
0000000000366de4	str	x0, [sp, #0xc0]
0000000000366de8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000366dec	ldr	x0, [sp, #0x98]
0000000000366df0	cbz	x0, 0x366dfc
0000000000366df4	str	x0, [sp, #0xa0]
0000000000366df8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000366dfc	ldr	x0, [sp, #0x78]
0000000000366e00	cbz	x0, 0x366e0c
0000000000366e04	str	x0, [sp, #0x80]
0000000000366e08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000366e0c	ldrsb	w8, [sp, #0x47]
0000000000366e10	tbz	w8, #0x1f, 0x366e1c
0000000000366e14	ldr	x0, [sp, #0x30]
0000000000366e18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000366e1c	ldrsb	w8, [sp, #0x2f]
0000000000366e20	tbz	w8, #0x1f, 0x366e2c
0000000000366e24	ldr	x0, [sp, #0x18]
0000000000366e28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000366e2c	mov	x0, x19
0000000000366e30	ldp	x29, x30, [sp, #0x110]
0000000000366e34	ldp	x20, x19, [sp, #0x100]
0000000000366e38	ldp	x28, x27, [sp, #0xf0]
0000000000366e3c	add	sp, sp, #0x120
0000000000366e40	ret
0000000000366e44	mov	x19, x0
0000000000366e48	add	x0, sp, #0x8
0000000000366e4c	bl	__ZN16LineNotationAtomD1Ev
0000000000366e50	mov	x0, x19
0000000000366e54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `CDXBracketExpanderForLineNotation::GetAtoms(int, int&, int&)`

- **符号原名**：`__ZN33CDXBracketExpanderForLineNotation8GetAtomsEiRiS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000036723c	sub	sp, sp, #0x50
0000000000367240	stp	x22, x21, [sp, #0x20]
0000000000367244	stp	x20, x19, [sp, #0x30]
0000000000367248	stp	x29, x30, [sp, #0x40]
000000000036724c	add	x29, sp, #0x40
0000000000367250	mov	x19, x3
0000000000367254	mov	x20, x2
0000000000367258	str	w1, [sp, #0xc]
000000000036725c	ldp	x21, x0, [x0, #0x80]
0000000000367260	add	x8, sp, #0xc
0000000000367264	str	x8, [sp, #0x18]
0000000000367268	adrp	x2, 1597 ; 0x9a4000
000000000036726c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000367270	add	x1, sp, #0xc
0000000000367274	add	x3, sp, #0x18
0000000000367278	add	x4, sp, #0x10
000000000036727c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000367280	ldr	w1, [x0, #0x20]
0000000000367284	mov	x0, x21
0000000000367288	bl	__ZN15LineNotationMol4BondEi
000000000036728c	ldr	w8, [x0, #0x8]
0000000000367290	str	w8, [x20]
0000000000367294	ldr	w8, [x0, #0xc]
0000000000367298	str	w8, [x19]
000000000036729c	ldp	x29, x30, [sp, #0x40]
00000000003672a0	ldp	x20, x19, [sp, #0x30]
00000000003672a4	ldp	x22, x21, [sp, #0x20]
00000000003672a8	add	sp, sp, #0x50
00000000003672ac	ret
```

### `CDXBracketExpanderForLineNotation::SetAtoms(int, int, int)`

- **符号原名**：`__ZN33CDXBracketExpanderForLineNotation8SetAtomsEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000003672b0	sub	sp, sp, #0x50
00000000003672b4	stp	x22, x21, [sp, #0x20]
00000000003672b8	stp	x20, x19, [sp, #0x30]
00000000003672bc	stp	x29, x30, [sp, #0x40]
00000000003672c0	add	x29, sp, #0x40
00000000003672c4	mov	x19, x3
00000000003672c8	mov	x20, x2
00000000003672cc	str	w1, [sp, #0xc]
00000000003672d0	ldp	x21, x0, [x0, #0x80]
00000000003672d4	add	x8, sp, #0xc
00000000003672d8	str	x8, [sp, #0x18]
00000000003672dc	adrp	x2, 1597 ; 0x9a4000
00000000003672e0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003672e4	add	x1, sp, #0xc
00000000003672e8	add	x3, sp, #0x18
00000000003672ec	add	x4, sp, #0x10
00000000003672f0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003672f4	ldr	w1, [x0, #0x20]
00000000003672f8	mov	x0, x21
00000000003672fc	bl	__ZN15LineNotationMol4BondEi
0000000000367300	stp	w20, w19, [x0, #0x8]
0000000000367304	ldp	x29, x30, [sp, #0x40]
0000000000367308	ldp	x20, x19, [sp, #0x30]
000000000036730c	ldp	x22, x21, [sp, #0x20]
0000000000367310	add	sp, sp, #0x50
0000000000367314	ret
```

### `CDXBracketExpanderForLineNotation::~CDXBracketExpanderForLineNotation()`

- **符号原名**：`__ZN33CDXBracketExpanderForLineNotationD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000036f33c	stp	x29, x30, [sp, #-0x10]!
000000000036f340	mov	x29, sp
000000000036f344	bl	__ZN18CDXBracketExpanderD2Ev
000000000036f348	ldp	x29, x30, [sp], #0x10
000000000036f34c	b	0x889280 ; symbol stub for: __ZdlPv
```

