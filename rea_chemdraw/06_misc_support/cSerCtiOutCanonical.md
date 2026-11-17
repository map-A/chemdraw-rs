# 类反汇编规范：`cSerCtiOutCanonical`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cSerCtiOutCanonical::FromMolCanonical::HighestPriorityAtomOf(ccSet const&) const` | 89 | Complex |
| `cSerCtiOutCanonical::FromMolCanonical::HighestPriorityBondOf(ccSet const&) const` | 80 | Complex |
| `cSerCtiOutCanonical::FromMolCanonical::SortAtomsByPriority(ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&) const` | 164 | Complex |
| `cSerCtiOutCanonical::FromMolCanonical::FragmentPriorityCompare(ccSet const&, ccSet const&) const` | 38 | Complex |
| `cSerCtiOutCanonical::FromMolCanonical::Compare(cSerCtiOutCanonical::FromMolCanonical*) const` | 169 | Complex |
| `cSerCtiOutCanonical::SetStructure(ccMolecule const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSetArray const*)` | 139 | Complex |
| `cSerCtiOutCanonical::GenerateFromMol(ccMolecule const*, ccSetArray const*)` | 93 | Complex |
| `cSerCtiOutCanonical::~cSerCtiOutCanonical()` | 1 | Trivial/Inline |
| `cSerCtiOutCanonical::~cSerCtiOutCanonical()` | 5 | Medium |
| `cSerCtiOutCanonical::FromMolCanonical::~FromMolCanonical()` | 1 | Trivial/Inline |
| `cSerCtiOutCanonical::FromMolCanonical::~FromMolCanonical()` | 5 | Medium |
| `cSerCtiOutCanonical::FromMolCanonical::OrderAtomsCanonically() const` | 2 | Trivial/Inline |
| `cSerCtiOutCanonical::FromMolCanonical::FromMolCanonical(ccMolecule const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 48 | Complex |
| `cSerCtiOutCanonical::FromMolCanonical::~FromMolCanonical()` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cSerCtiOutCanonical::FromMolCanonical::Compare(cSerCtiOutCanonical::FromMolCanonical*) const`

- **符号原名**：`__ZNK19cSerCtiOutCanonical16FromMolCanonical7CompareEPS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：169 行

```asm
000000000005a3d4	sub	sp, sp, #0xb0
000000000005a3d8	stp	x24, x23, [sp, #0x70]
000000000005a3dc	stp	x22, x21, [sp, #0x80]
000000000005a3e0	stp	x20, x19, [sp, #0x90]
000000000005a3e4	stp	x29, x30, [sp, #0xa0]
000000000005a3e8	add	x29, sp, #0xa0
000000000005a3ec	mov	x19, x1
000000000005a3f0	mov	x20, x0
000000000005a3f4	add	x21, x0, #0x10
000000000005a3f8	ldr	w23, [x0, #0x64]
000000000005a3fc	tbz	w23, #0x1f, 0x5a410
000000000005a400	mov	x0, x21
000000000005a404	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a408	mov	x23, x0
000000000005a40c	str	w0, [x20, #0x64]
000000000005a410	add	x22, x19, #0x10
000000000005a414	ldr	w0, [x19, #0x64]
000000000005a418	tbz	w0, #0x1f, 0x5a428
000000000005a41c	mov	x0, x22
000000000005a420	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a424	str	w0, [x19, #0x64]
000000000005a428	cmp	w23, w0
000000000005a42c	b.ne	0x5a5a8
000000000005a430	add	x21, x20, #0x68
000000000005a434	ldr	w23, [x20, #0xbc]
000000000005a438	tbz	w23, #0x1f, 0x5a44c
000000000005a43c	mov	x0, x21
000000000005a440	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a444	mov	x23, x0
000000000005a448	str	w0, [x20, #0xbc]
000000000005a44c	add	x22, x19, #0x68
000000000005a450	ldr	w0, [x19, #0xbc]
000000000005a454	tbz	w0, #0x1f, 0x5a464
000000000005a458	mov	x0, x22
000000000005a45c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a460	str	w0, [x19, #0xbc]
000000000005a464	cmp	w23, w0
000000000005a468	b.ne	0x5a5b8
000000000005a46c	add	x0, sp, #0x10
000000000005a470	mov	w1, #0x0
000000000005a474	bl	__ZN11ccAtomFlagsC1Ej
000000000005a478	add	x0, sp, #0x8
000000000005a47c	mov	w1, #0x0
000000000005a480	bl	__ZN11ccBondFlagsC1Ej
000000000005a484	add	x8, sp, #0x18
000000000005a488	add	x0, x8, #0xc
000000000005a48c	mov	w1, #0x0
000000000005a490	bl	__ZN10ccMolFlagsC1Ej
000000000005a494	ldr	w8, [sp, #0x10]
000000000005a498	ldr	w9, [sp, #0x8]
000000000005a49c	stp	w8, w9, [sp, #0x1c]
000000000005a4a0	movi.2d	v0, #0000000000000000
000000000005a4a4	stur	q0, [sp, #0x28]
000000000005a4a8	stur	q0, [sp, #0x38]
000000000005a4ac	stur	q0, [sp, #0x48]
000000000005a4b0	mov	x9, #-0xff00
000000000005a4b4	movk	x9, #0x0, lsl #16
000000000005a4b8	stp	x9, xzr, [sp, #0x58]
000000000005a4bc	str	wzr, [sp, #0x68]
000000000005a4c0	mov	w9, #0x1100
000000000005a4c4	str	w9, [sp, #0x18]
000000000005a4c8	ldp	x8, x9, [x20, #0xc0]
000000000005a4cc	cmp	x9, x8
000000000005a4d0	b.eq	0x5a534
000000000005a4d4	mov	x22, #0x0
000000000005a4d8	ldr	x0, [x20, #0x8]
000000000005a4dc	ldr	w1, [x8, x22, lsl #2]
000000000005a4e0	ldr	x8, [x0]
000000000005a4e4	ldr	x8, [x8, #0x198]
000000000005a4e8	blr	x8
000000000005a4ec	mov	x21, x0
000000000005a4f0	ldr	x0, [x19, #0x8]
000000000005a4f4	ldr	x8, [x19, #0xc0]
000000000005a4f8	ldr	w1, [x8, x22, lsl #2]
000000000005a4fc	ldr	x8, [x0]
000000000005a500	ldr	x8, [x8, #0x198]
000000000005a504	blr	x8
000000000005a508	mov	x2, x0
000000000005a50c	add	x0, sp, #0x18
000000000005a510	mov	x1, x21
000000000005a514	mov	w3, #-0x1
000000000005a518	bl	__ZNK18ccComparisonPacket7CompareERK6ccAtomS2_i
000000000005a51c	cbnz	w0, 0x5a5f0
000000000005a520	add	x22, x22, #0x1
000000000005a524	ldp	x8, x9, [x20, #0xc0]
000000000005a528	sub	x9, x9, x8
000000000005a52c	cmp	x22, x9, asr #2
000000000005a530	b.lo	0x5a4d8
000000000005a534	ldp	x8, x9, [x20, #0xd8]
000000000005a538	cmp	x9, x8
000000000005a53c	b.eq	0x5a5a0
000000000005a540	mov	x22, #0x0
000000000005a544	ldr	x0, [x20, #0x8]
000000000005a548	ldr	w1, [x8, x22, lsl #2]
000000000005a54c	ldr	x8, [x0]
000000000005a550	ldr	x8, [x8, #0x1a8]
000000000005a554	blr	x8
000000000005a558	mov	x21, x0
000000000005a55c	ldr	x0, [x19, #0x8]
000000000005a560	ldr	x8, [x19, #0xd8]
000000000005a564	ldr	w1, [x8, x22, lsl #2]
000000000005a568	ldr	x8, [x0]
000000000005a56c	ldr	x8, [x8, #0x1a8]
000000000005a570	blr	x8
000000000005a574	mov	x2, x0
000000000005a578	add	x0, sp, #0x18
000000000005a57c	mov	x1, x21
000000000005a580	mov	w3, #-0x1
000000000005a584	bl	__ZNK18ccComparisonPacket7CompareERK6ccBondS2_i
000000000005a588	cbnz	w0, 0x5a5f0
000000000005a58c	add	x22, x22, #0x1
000000000005a590	ldp	x8, x9, [x20, #0xd8]
000000000005a594	sub	x9, x9, x8
000000000005a598	cmp	x22, x9, asr #2
000000000005a59c	b.lo	0x5a544
000000000005a5a0	mov	w19, #0x0
000000000005a5a4	b	0x5a5f4
000000000005a5a8	ldr	w23, [x20, #0x64]
000000000005a5ac	tbnz	w23, #0x1f, 0x5a5c8
000000000005a5b0	tbz	w0, #0x1f, 0x5a63c
000000000005a5b4	b	0x5a5e0
000000000005a5b8	ldr	w23, [x20, #0xbc]
000000000005a5bc	tbnz	w23, #0x1f, 0x5a618
000000000005a5c0	tbz	w0, #0x1f, 0x5a63c
000000000005a5c4	b	0x5a630
000000000005a5c8	mov	x0, x21
000000000005a5cc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a5d0	mov	x23, x0
000000000005a5d4	str	w0, [x20, #0x64]
000000000005a5d8	ldr	w0, [x19, #0x64]
000000000005a5dc	tbz	w0, #0x1f, 0x5a63c
000000000005a5e0	mov	x0, x22
000000000005a5e4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a5e8	str	w0, [x19, #0x64]
000000000005a5ec	b	0x5a63c
000000000005a5f0	lsr	w19, w0, #31
000000000005a5f4	ldr	x0, [sp, #0x40]
000000000005a5f8	cbz	x0, 0x5a604
000000000005a5fc	str	x0, [sp, #0x48]
000000000005a600	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005a604	ldrsb	w8, [sp, #0x3f]
000000000005a608	tbz	w8, #0x1f, 0x5a644
000000000005a60c	ldr	x0, [sp, #0x28]
000000000005a610	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005a614	b	0x5a644
000000000005a618	mov	x0, x21
000000000005a61c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a620	mov	x23, x0
000000000005a624	str	w0, [x20, #0xbc]
000000000005a628	ldr	w0, [x19, #0xbc]
000000000005a62c	tbz	w0, #0x1f, 0x5a63c
000000000005a630	mov	x0, x22
000000000005a634	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a638	str	w0, [x19, #0xbc]
000000000005a63c	cmp	w23, w0
000000000005a640	cset	w19, gt
000000000005a644	mov	x0, x19
000000000005a648	ldp	x29, x30, [sp, #0xa0]
000000000005a64c	ldp	x20, x19, [sp, #0x90]
000000000005a650	ldp	x22, x21, [sp, #0x80]
000000000005a654	ldp	x24, x23, [sp, #0x70]
000000000005a658	add	sp, sp, #0xb0
000000000005a65c	ret
000000000005a660	b	0x5a664
000000000005a664	mov	x19, x0
000000000005a668	add	x0, sp, #0x18
000000000005a66c	bl	__ZN18ccComparisonPacketD1Ev
000000000005a670	mov	x0, x19
000000000005a674	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOutCanonical::FromMolCanonical::SortAtomsByPriority(ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK19cSerCtiOutCanonical16FromMolCanonical19SortAtomsByPriorityERK5ccSetRNSt3__16vectorIiNS4_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：164 行

```asm
000000000005a018	sub	sp, sp, #0xb0
000000000005a01c	stp	x26, x25, [sp, #0x60]
000000000005a020	stp	x24, x23, [sp, #0x70]
000000000005a024	stp	x22, x21, [sp, #0x80]
000000000005a028	stp	x20, x19, [sp, #0x90]
000000000005a02c	stp	x29, x30, [sp, #0xa0]
000000000005a030	add	x29, sp, #0xa0
000000000005a034	mov	x19, x2
000000000005a038	mov	x21, x1
000000000005a03c	mov	x20, x0
000000000005a040	ldr	w0, [x1, #0x54]
000000000005a044	tbz	w0, #0x1f, 0x5a054
000000000005a048	mov	x0, x21
000000000005a04c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a050	str	w0, [x21, #0x54]
000000000005a054	sxtw	x1, w0
000000000005a058	mov	x0, x19
000000000005a05c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
000000000005a060	ldr	w22, [x21, #0x54]
000000000005a064	tbz	w22, #0x1f, 0x5a078
000000000005a068	mov	x0, x21
000000000005a06c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a070	mov	x22, x0
000000000005a074	str	w0, [x21, #0x54]
000000000005a078	ldr	w0, [x20, #0x64]
000000000005a07c	tbz	w0, #0x1f, 0x5a08c
000000000005a080	add	x0, x20, #0x10
000000000005a084	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a088	str	w0, [x20, #0x64]
000000000005a08c	cmp	w0, #0x0
000000000005a090	cinc	w8, w0, lt
000000000005a094	cmp	w22, w8, asr #1
000000000005a098	b.ge	0x5a180
000000000005a09c	add	x0, sp, #0x8
000000000005a0a0	mov	x1, x21
000000000005a0a4	bl	__ZN5ccSetC1ERKS_
000000000005a0a8	add	x21, x19, #0x10
000000000005a0ac	mov	x23, #0x7ffffffffffffffc
000000000005a0b0	mov	x24, #0x3fffffffffffffff
000000000005a0b4	ldr	w8, [sp, #0x58]
000000000005a0b8	cmn	w8, #0x1
000000000005a0bc	b.eq	0x5a258
000000000005a0c0	ldr	x8, [x20]
000000000005a0c4	ldr	x8, [x8, #0x38]
000000000005a0c8	add	x1, sp, #0x8
000000000005a0cc	mov	x0, x20
000000000005a0d0	blr	x8
000000000005a0d4	mov	x22, x0
000000000005a0d8	ldp	x9, x8, [x19, #0x8]
000000000005a0dc	cmp	x9, x8
000000000005a0e0	b.eq	0x5a0f0
000000000005a0e4	str	w22, [x9], #0x4
000000000005a0e8	str	x9, [x19, #0x8]
000000000005a0ec	b	0x5a16c
000000000005a0f0	ldr	x0, [x19]
000000000005a0f4	sub	x8, x9, x0
000000000005a0f8	asr	x25, x8, #2
000000000005a0fc	add	x10, x25, #0x1
000000000005a100	lsr	x11, x10, #62
000000000005a104	cbnz	x11, 0x5a27c
000000000005a108	asr	x11, x8, #1
000000000005a10c	cmp	x11, x10
000000000005a110	csel	x10, x11, x10, hi
000000000005a114	cmp	x8, x23
000000000005a118	csel	x1, x10, x24, lo
000000000005a11c	cbz	x1, 0x5a134
000000000005a120	mov	x0, x21
000000000005a124	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000005a128	mov	x8, x0
000000000005a12c	ldp	x0, x9, [x19]
000000000005a130	b	0x5a138
000000000005a134	mov	x8, #0x0
000000000005a138	add	x10, x8, x25, lsl #2
000000000005a13c	mov	x11, x10
000000000005a140	str	w22, [x11], #0x4
000000000005a144	cmp	x9, x0
000000000005a148	b.eq	0x5a158
000000000005a14c	ldr	w12, [x9, #-0x4]!
000000000005a150	str	w12, [x10, #-0x4]!
000000000005a154	b	0x5a144
000000000005a158	add	x8, x8, x1, lsl #2
000000000005a15c	stp	x10, x11, [x19]
000000000005a160	str	x8, [x19, #0x10]
000000000005a164	cbz	x0, 0x5a16c
000000000005a168	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005a16c	add	x0, sp, #0x8
000000000005a170	mov	x1, x22
000000000005a174	mov	w2, #0x0
000000000005a178	bl	__ZN5ccSet6SetMemEib
000000000005a17c	b	0x5a0b4
000000000005a180	ldp	x23, x8, [x20, #0xc0]
000000000005a184	cmp	x23, x8
000000000005a188	b.eq	0x5a260
000000000005a18c	add	x22, x19, #0x10
000000000005a190	mov	x24, #0x7ffffffffffffffc
000000000005a194	mov	x25, #0x3fffffffffffffff
000000000005a198	ldr	w1, [x23]
000000000005a19c	mov	x0, x21
000000000005a1a0	bl	__ZNK5ccSet5IsMemEi
000000000005a1a4	cbz	w0, 0x5a244
000000000005a1a8	ldp	x9, x8, [x19, #0x8]
000000000005a1ac	cmp	x9, x8
000000000005a1b0	b.eq	0x5a1c4
000000000005a1b4	ldr	w8, [x23]
000000000005a1b8	str	w8, [x9], #0x4
000000000005a1bc	str	x9, [x19, #0x8]
000000000005a1c0	b	0x5a244
000000000005a1c4	ldr	x0, [x19]
000000000005a1c8	sub	x8, x9, x0
000000000005a1cc	asr	x26, x8, #2
000000000005a1d0	add	x10, x26, #0x1
000000000005a1d4	lsr	x11, x10, #62
000000000005a1d8	cbnz	x11, 0x5a288
000000000005a1dc	asr	x11, x8, #1
000000000005a1e0	cmp	x11, x10
000000000005a1e4	csel	x10, x11, x10, hi
000000000005a1e8	cmp	x8, x24
000000000005a1ec	csel	x1, x10, x25, lo
000000000005a1f0	cbz	x1, 0x5a208
000000000005a1f4	mov	x0, x22
000000000005a1f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000005a1fc	mov	x8, x0
000000000005a200	ldp	x0, x9, [x19]
000000000005a204	b	0x5a20c
000000000005a208	mov	x8, #0x0
000000000005a20c	add	x10, x8, x26, lsl #2
000000000005a210	ldr	w12, [x23]
000000000005a214	mov	x11, x10
000000000005a218	str	w12, [x11], #0x4
000000000005a21c	cmp	x9, x0
000000000005a220	b.eq	0x5a230
000000000005a224	ldr	w12, [x9, #-0x4]!
000000000005a228	str	w12, [x10, #-0x4]!
000000000005a22c	b	0x5a21c
000000000005a230	add	x8, x8, x1, lsl #2
000000000005a234	stp	x10, x11, [x19]
000000000005a238	str	x8, [x19, #0x10]
000000000005a23c	cbz	x0, 0x5a244
000000000005a240	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005a244	add	x23, x23, #0x4
000000000005a248	ldr	x8, [x20, #0xc8]
000000000005a24c	cmp	x23, x8
000000000005a250	b.ne	0x5a198
000000000005a254	b	0x5a260
000000000005a258	add	x0, sp, #0x8
000000000005a25c	bl	__ZN5ccSetD1Ev
000000000005a260	ldp	x29, x30, [sp, #0xa0]
000000000005a264	ldp	x20, x19, [sp, #0x90]
000000000005a268	ldp	x22, x21, [sp, #0x80]
000000000005a26c	ldp	x24, x23, [sp, #0x70]
000000000005a270	ldp	x26, x25, [sp, #0x60]
000000000005a274	add	sp, sp, #0xb0
000000000005a278	ret
000000000005a27c	mov	x0, x19
000000000005a280	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000005a284	brk	#0x1
000000000005a288	mov	x0, x19
000000000005a28c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000005a290	b	0x5a294
000000000005a294	mov	x19, x0
000000000005a298	add	x0, sp, #0x8
000000000005a29c	bl	__ZN5ccSetD1Ev
000000000005a2a0	mov	x0, x19
000000000005a2a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOutCanonical::SetStructure(ccMolecule const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSetArray const*)`

- **符号原名**：`__ZN19cSerCtiOutCanonical12SetStructureERK10ccMoleculeRK5ccSetS5_RKNSt3__16vectorIiNS6_9allocatorIiEEEESC_PK10ccSetArray`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：139 行

```asm
000000000005b7b0	sub	sp, sp, #0x90
000000000005b7b4	stp	x28, x27, [sp, #0x30]
000000000005b7b8	stp	x26, x25, [sp, #0x40]
000000000005b7bc	stp	x24, x23, [sp, #0x50]
000000000005b7c0	stp	x22, x21, [sp, #0x60]
000000000005b7c4	stp	x20, x19, [sp, #0x70]
000000000005b7c8	stp	x29, x30, [sp, #0x80]
000000000005b7cc	add	x29, sp, #0x80
000000000005b7d0	stp	x6, x4, [sp]
000000000005b7d4	str	x5, [sp, #0x10]
000000000005b7d8	mov	x24, x3
000000000005b7dc	mov	x25, x2
000000000005b7e0	mov	x20, x1
000000000005b7e4	mov	x19, x0
000000000005b7e8	ldrh	w8, [x0, #0xc]
000000000005b7ec	cbnz	w8, 0x5b800
000000000005b7f0	adrp	x8, 2309 ; 0x960000
000000000005b7f4	add	x8, x8, #0x31a
000000000005b7f8	ldrh	w8, [x8]
000000000005b7fc	strh	w8, [x19, #0xc]
000000000005b800	mov	x0, x19
000000000005b804	bl	__ZN10cSerCtiOut12ReinitializeEv
000000000005b808	ldr	x8, [x20]
000000000005b80c	ldr	x8, [x8, #0xd0]
000000000005b810	mov	x0, x20
000000000005b814	mov	x1, #0x0
000000000005b818	blr	x8
000000000005b81c	str	x0, [sp, #0x18]
000000000005b820	cbz	x0, 0x5b8e0
000000000005b824	add	x26, x19, #0x1f0
000000000005b828	add	x27, x19, #0x208
000000000005b82c	add	x22, sp, #0x18
000000000005b830	adrp	x28, 2377 ; 0x9a4000
000000000005b834	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000005b838	mov	w23, #-0x1
000000000005b83c	str	x22, [sp, #0x28]
000000000005b840	add	x1, sp, #0x18
000000000005b844	add	x3, sp, #0x28
000000000005b848	add	x4, sp, #0x20
000000000005b84c	mov	x0, x26
000000000005b850	mov	x2, x28
000000000005b854	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000005b858	add	x21, x0, #0x28
000000000005b85c	ldr	x0, [sp, #0x18]
000000000005b860	ldr	x8, [x0]
000000000005b864	ldr	x8, [x8, #0x130]
000000000005b868	blr	x8
000000000005b86c	sxtw	x1, w0
000000000005b870	str	w23, [sp, #0x28]
000000000005b874	add	x2, sp, #0x28
000000000005b878	mov	x0, x21
000000000005b87c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
000000000005b880	str	x22, [sp, #0x28]
000000000005b884	add	x1, sp, #0x18
000000000005b888	add	x3, sp, #0x28
000000000005b88c	add	x4, sp, #0x20
000000000005b890	mov	x0, x27
000000000005b894	mov	x2, x28
000000000005b898	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000005b89c	add	x21, x0, #0x28
000000000005b8a0	ldr	x0, [sp, #0x18]
000000000005b8a4	ldr	x8, [x0]
000000000005b8a8	ldr	x8, [x8, #0x138]
000000000005b8ac	blr	x8
000000000005b8b0	sxtw	x1, w0
000000000005b8b4	str	w23, [sp, #0x28]
000000000005b8b8	add	x2, sp, #0x28
000000000005b8bc	mov	x0, x21
000000000005b8c0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
000000000005b8c4	ldr	x1, [sp, #0x18]
000000000005b8c8	ldr	x8, [x20]
000000000005b8cc	ldr	x8, [x8, #0xd0]
000000000005b8d0	mov	x0, x20
000000000005b8d4	blr	x8
000000000005b8d8	str	x0, [sp, #0x18]
000000000005b8dc	cbnz	x0, 0x5b83c
000000000005b8e0	mov	w0, #0xf0
000000000005b8e4	bl	0x889298 ; symbol stub for: __Znwm
000000000005b8e8	mov	x26, x0
000000000005b8ec	mov	x1, x20
000000000005b8f0	mov	x2, x25
000000000005b8f4	mov	x3, x24
000000000005b8f8	ldp	x4, x5, [sp, #0x8]
000000000005b8fc	bl	__ZN19cSerCtiOutCanonical16FromMolCanonicalC2EPK10ccMoleculeRK5ccSetS6_RKNSt3__16vectorIiNS7_9allocatorIiEEEESD_
000000000005b900	add	x0, x19, #0x1d8
000000000005b904	str	x20, [sp, #0x18]
000000000005b908	add	x8, sp, #0x18
000000000005b90c	str	x8, [sp, #0x28]
000000000005b910	adrp	x2, 2377 ; 0x9a4000
000000000005b914	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000005b918	add	x1, sp, #0x18
000000000005b91c	add	x3, sp, #0x28
000000000005b920	add	x4, sp, #0x20
000000000005b924	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePN10cSerCtiOut7FromMolEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000005b928	str	x26, [x0, #0x28]
000000000005b92c	ldr	x8, [sp]
000000000005b930	cbz	x8, 0x5b950
000000000005b934	mov	w0, #0x18
000000000005b938	bl	0x889298 ; symbol stub for: __Znwm
000000000005b93c	str	xzr, [x0, #0x10]
000000000005b940	mov	x8, x0
000000000005b944	str	xzr, [x8, #0x8]!
000000000005b948	str	x8, [x0]
000000000005b94c	b	0x5b954
000000000005b950	mov	x0, #0x0
000000000005b954	str	xzr, [sp, #0x28]
000000000005b958	str	x0, [x19, #0x288]
000000000005b95c	mov	x0, x19
000000000005b960	mov	x1, x20
000000000005b964	bl	__ZN10cSerCtiOut19MI_DefineHeaderInfoERK20ccMoleculeOrReaction
000000000005b968	mov	x0, x19
000000000005b96c	mov	x1, x20
000000000005b970	bl	__ZN10cSerCtiOut21MI_Struct_to_IntermedERK20ccMoleculeOrReactionPP5ccErr
000000000005b974	add	x1, x19, #0x190
000000000005b978	mov	x0, x19
000000000005b97c	bl	__ZN11cSerCtiBase25IB_Intermediary_to_BinaryERNSt3__16vectorIhNS0_9allocatorIhEEEE
000000000005b980	add	x0, sp, #0x28
000000000005b984	mov	x1, #0x0
000000000005b988	bl	__ZNSt3__110unique_ptrINS_3mapIPK10ccMolecule10ccSetArrayNS_4lessIS4_EENS_9allocatorINS_4pairIKS4_S5_EEEEEENS_14default_deleteISD_EEE5resetB8ue170006EPSD_
000000000005b98c	ldp	x29, x30, [sp, #0x80]
000000000005b990	ldp	x20, x19, [sp, #0x70]
000000000005b994	ldp	x22, x21, [sp, #0x60]
000000000005b998	ldp	x24, x23, [sp, #0x50]
000000000005b99c	ldp	x26, x25, [sp, #0x40]
000000000005b9a0	ldp	x28, x27, [sp, #0x30]
000000000005b9a4	add	sp, sp, #0x90
000000000005b9a8	ret
000000000005b9ac	mov	x19, x0
000000000005b9b0	b	0x5b9d4
000000000005b9b4	mov	x19, x0
000000000005b9b8	mov	x0, x26
000000000005b9bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005b9c0	b	0x5b9d4
000000000005b9c4	mov	x19, x0
000000000005b9c8	add	x0, sp, #0x28
000000000005b9cc	mov	x1, #0x0
000000000005b9d0	bl	__ZNSt3__110unique_ptrINS_3mapIPK10ccMolecule10ccSetArrayNS_4lessIS4_EENS_9allocatorINS_4pairIKS4_S5_EEEEEENS_14default_deleteISD_EEE5resetB8ue170006EPSD_
000000000005b9d4	mov	x0, x19
000000000005b9d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOutCanonical::GenerateFromMol(ccMolecule const*, ccSetArray const*)`

- **符号原名**：`__ZN19cSerCtiOutCanonical15GenerateFromMolEPK10ccMoleculePK10ccSetArray`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：93 行

```asm
000000000005bc38	sub	sp, sp, #0x130
000000000005bc3c	stp	x24, x23, [sp, #0xf0]
000000000005bc40	stp	x22, x21, [sp, #0x100]
000000000005bc44	stp	x20, x19, [sp, #0x110]
000000000005bc48	stp	x29, x30, [sp, #0x120]
000000000005bc4c	add	x29, sp, #0x120
000000000005bc50	mov	x6, x2
000000000005bc54	mov	x21, x1
000000000005bc58	mov	x20, x0
000000000005bc5c	stur	x1, [x29, #-0x48]
000000000005bc60	add	x2, x0, #0x10
000000000005bc64	ldrh	w5, [x0, #0xc]
000000000005bc68	sub	x0, x29, #0x68
000000000005bc6c	mov	x3, #0x0
000000000005bc70	mov	x4, #0x0
000000000005bc74	mov	x7, #0x0
000000000005bc78	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK10ccSetArraySA_
000000000005bc7c	mov	x0, sp
000000000005bc80	sub	x1, x29, #0x68
000000000005bc84	mov	w2, #0x1
000000000005bc88	bl	__ZN16ccCanonicalOrderC1ER10ccSymmetryb
000000000005bc8c	mov	w0, #0xf0
000000000005bc90	bl	0x889298 ; symbol stub for: __Znwm
000000000005bc94	mov	x19, x0
000000000005bc98	sub	x0, x29, #0x68
000000000005bc9c	bl	__ZNK10ccSymmetry12ReducedAtomsEv
000000000005bca0	mov	x22, x0
000000000005bca4	sub	x0, x29, #0x68
000000000005bca8	bl	__ZNK10ccSymmetry12ReducedBondsEv
000000000005bcac	mov	x3, x0
000000000005bcb0	mov	x8, sp
000000000005bcb4	add	x4, x8, #0x18
000000000005bcb8	add	x5, x8, #0x30
000000000005bcbc	mov	x0, x19
000000000005bcc0	mov	x1, x21
000000000005bcc4	mov	x2, x22
000000000005bcc8	bl	__ZN19cSerCtiOutCanonical16FromMolCanonicalC2EPK10ccMoleculeRK5ccSetS6_RKNSt3__16vectorIiNS7_9allocatorIiEEEESD_
000000000005bccc	mov	x0, x21
000000000005bcd0	bl	__ZNK10ccMolecule9GetStereoEv
000000000005bcd4	mov	x21, x0
000000000005bcd8	add	x0, x20, #0x1a8
000000000005bcdc	sub	x23, x29, #0x48
000000000005bce0	stur	x23, [x29, #-0x38]
000000000005bce4	adrp	x2, 2377 ; 0x9a4000
000000000005bce8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000005bcec	sub	x1, x29, #0x48
000000000005bcf0	sub	x3, x29, #0x38
000000000005bcf4	sub	x4, x29, #0x40
000000000005bcf8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000005bcfc	mov	x22, x0
000000000005bd00	add	x0, x20, #0x1c0
000000000005bd04	stur	x23, [x29, #-0x38]
000000000005bd08	adrp	x2, 2377 ; 0x9a4000
000000000005bd0c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000005bd10	sub	x1, x29, #0x48
000000000005bd14	sub	x3, x29, #0x38
000000000005bd18	sub	x4, x29, #0x40
000000000005bd1c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000005bd20	add	x2, x22, #0x28
000000000005bd24	add	x3, x0, #0x28
000000000005bd28	sub	x1, x29, #0x68
000000000005bd2c	mov	x0, x21
000000000005bd30	bl	__ZNK8ccStereo23FindIncapableBySymmetryERK10ccSymmetryR5ccSetS4_
000000000005bd34	mov	x0, sp
000000000005bd38	bl	__ZN16ccCanonicalOrderD1Ev
000000000005bd3c	sub	x0, x29, #0x68
000000000005bd40	bl	__ZN10ccSymmetryD1Ev
000000000005bd44	mov	x0, x19
000000000005bd48	ldp	x29, x30, [sp, #0x120]
000000000005bd4c	ldp	x20, x19, [sp, #0x110]
000000000005bd50	ldp	x22, x21, [sp, #0x100]
000000000005bd54	ldp	x24, x23, [sp, #0xf0]
000000000005bd58	add	sp, sp, #0x130
000000000005bd5c	ret
000000000005bd60	mov	x20, x0
000000000005bd64	b	0x5bd94
000000000005bd68	mov	x20, x0
000000000005bd6c	b	0x5bd9c
000000000005bd70	mov	x20, x0
000000000005bd74	mov	x0, x19
000000000005bd78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005bd7c	b	0x5bd94
000000000005bd80	mov	x20, x0
000000000005bd84	ldr	x8, [x19]
000000000005bd88	ldr	x8, [x8, #0x8]
000000000005bd8c	mov	x0, x19
000000000005bd90	blr	x8
000000000005bd94	mov	x0, sp
000000000005bd98	bl	__ZN16ccCanonicalOrderD1Ev
000000000005bd9c	sub	x0, x29, #0x68
000000000005bda0	bl	__ZN10ccSymmetryD1Ev
000000000005bda4	mov	x0, x20
000000000005bda8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOutCanonical::FromMolCanonical::HighestPriorityAtomOf(ccSet const&) const`

- **符号原名**：`__ZNK19cSerCtiOutCanonical16FromMolCanonical21HighestPriorityAtomOfERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
0000000000059d74	sub	sp, sp, #0x100
0000000000059d78	stp	x26, x25, [sp, #0xb0]
0000000000059d7c	stp	x24, x23, [sp, #0xc0]
0000000000059d80	stp	x22, x21, [sp, #0xd0]
0000000000059d84	stp	x20, x19, [sp, #0xe0]
0000000000059d88	stp	x29, x30, [sp, #0xf0]
0000000000059d8c	add	x29, sp, #0xf0
0000000000059d90	ldr	w8, [x1, #0x50]
0000000000059d94	cmn	w8, #0x1
0000000000059d98	b.eq	0x59e6c
0000000000059d9c	mov	x20, x1
0000000000059da0	mov	x19, x0
0000000000059da4	ldr	x21, [x0, #0x8]
0000000000059da8	ldp	x9, x8, [x0, #0xc0]
0000000000059dac	sub	x8, x8, x9
0000000000059db0	lsr	x23, x8, #2
0000000000059db4	ubfx	x24, x8, #2, #32
0000000000059db8	cmp	w23, #0x1
0000000000059dbc	b.lt	0x59de8
0000000000059dc0	mov	x22, #0x0
0000000000059dc4	lsl	x25, x24, #2
0000000000059dc8	ldr	x8, [x19, #0xc0]
0000000000059dcc	ldr	w1, [x8, x22]
0000000000059dd0	mov	x0, x20
0000000000059dd4	bl	__ZNK5ccSet5IsMemEi
0000000000059dd8	cbnz	w0, 0x59e74
0000000000059ddc	add	x22, x22, #0x4
0000000000059de0	cmp	x25, x22
0000000000059de4	b.ne	0x59dc8
0000000000059de8	mov	x0, x21
0000000000059dec	bl	__ZNK10ccMolecule5GetPDEv
0000000000059df0	mov	x22, x0
0000000000059df4	mov	x0, x21
0000000000059df8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000059dfc	cmp	w23, #0x1
0000000000059e00	b.lt	0x59e6c
0000000000059e04	mov	x23, #0x0
0000000000059e08	add	x21, x0, #0x38
0000000000059e0c	add	x22, x22, #0x810
0000000000059e10	lsl	x24, x24, #2
0000000000059e14	ldr	x8, [x19, #0xc0]
0000000000059e18	ldr	w1, [x8, x23]
0000000000059e1c	mov	x0, x21
0000000000059e20	bl	__ZNK10ccSetArrayixEi
0000000000059e24	mov	x1, x0
0000000000059e28	mov	x8, sp
0000000000059e2c	mov	x0, x20
0000000000059e30	bl	__ZNK5ccSetanERKS_
0000000000059e34	add	x8, sp, #0x58
0000000000059e38	mov	x0, sp
0000000000059e3c	mov	x1, x22
0000000000059e40	bl	__ZNK5ccSetanERKS_
0000000000059e44	mov	x0, sp
0000000000059e48	bl	__ZN5ccSetD1Ev
0000000000059e4c	ldr	w8, [sp, #0xa8]
0000000000059e50	cmn	w8, #0x1
0000000000059e54	b.ne	0x59e80
0000000000059e58	add	x0, sp, #0x58
0000000000059e5c	bl	__ZN5ccSetD1Ev
0000000000059e60	add	x23, x23, #0x4
0000000000059e64	cmp	x24, x23
0000000000059e68	b.ne	0x59e14
0000000000059e6c	mov	w19, #-0x1
0000000000059e70	b	0x59e98
0000000000059e74	ldr	x8, [x19, #0xc0]
0000000000059e78	ldr	w19, [x8, x22]
0000000000059e7c	b	0x59e98
0000000000059e80	add	x0, sp, #0x58
0000000000059e84	mov	w1, #-0x1
0000000000059e88	bl	__ZNK5ccSet7NextMemEi
0000000000059e8c	mov	x19, x0
0000000000059e90	add	x0, sp, #0x58
0000000000059e94	bl	__ZN5ccSetD1Ev
0000000000059e98	mov	x0, x19
0000000000059e9c	ldp	x29, x30, [sp, #0xf0]
0000000000059ea0	ldp	x20, x19, [sp, #0xe0]
0000000000059ea4	ldp	x22, x21, [sp, #0xd0]
0000000000059ea8	ldp	x24, x23, [sp, #0xc0]
0000000000059eac	ldp	x26, x25, [sp, #0xb0]
0000000000059eb0	add	sp, sp, #0x100
0000000000059eb4	ret
0000000000059eb8	mov	x19, x0
0000000000059ebc	add	x0, sp, #0x58
0000000000059ec0	b	0x59ecc
0000000000059ec4	mov	x19, x0
0000000000059ec8	mov	x0, sp
0000000000059ecc	bl	__ZN5ccSetD1Ev
0000000000059ed0	mov	x0, x19
0000000000059ed4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOutCanonical::FromMolCanonical::HighestPriorityBondOf(ccSet const&) const`

- **符号原名**：`__ZNK19cSerCtiOutCanonical16FromMolCanonical21HighestPriorityBondOfERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
0000000000059ed8	sub	sp, sp, #0xe0
0000000000059edc	stp	x22, x21, [sp, #0xb0]
0000000000059ee0	stp	x20, x19, [sp, #0xc0]
0000000000059ee4	stp	x29, x30, [sp, #0xd0]
0000000000059ee8	add	x29, sp, #0xd0
0000000000059eec	mov	x19, x1
0000000000059ef0	mov	x20, x0
0000000000059ef4	ldp	x9, x8, [x0, #0xd8]
0000000000059ef8	sub	x8, x8, x9
0000000000059efc	lsr	x9, x8, #2
0000000000059f00	cmp	w9, #0x1
0000000000059f04	b.lt	0x59f34
0000000000059f08	mov	x21, #0x0
0000000000059f0c	ubfx	x8, x8, #2, #32
0000000000059f10	lsl	x22, x8, #2
0000000000059f14	ldr	x8, [x20, #0xd8]
0000000000059f18	ldr	w1, [x8, x21]
0000000000059f1c	mov	x0, x19
0000000000059f20	bl	__ZNK5ccSet5IsMemEi
0000000000059f24	cbnz	w0, 0x59fb4
0000000000059f28	add	x21, x21, #0x4
0000000000059f2c	cmp	x22, x21
0000000000059f30	b.ne	0x59f14
0000000000059f34	ldr	x0, [x20, #0x8]
0000000000059f38	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000059f3c	mov	x21, x0
0000000000059f40	mov	x8, sp
0000000000059f44	mov	x1, x19
0000000000059f48	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
0000000000059f4c	add	x1, x20, #0x10
0000000000059f50	add	x8, sp, #0x58
0000000000059f54	mov	x0, sp
0000000000059f58	bl	__ZNK5ccSetanERKS_
0000000000059f5c	mov	x0, sp
0000000000059f60	bl	__ZN5ccSetD1Ev
0000000000059f64	ldr	x8, [x20]
0000000000059f68	ldr	x8, [x8, #0x38]
0000000000059f6c	add	x1, sp, #0x58
0000000000059f70	mov	x0, x20
0000000000059f74	blr	x8
0000000000059f78	mov	x1, x0
0000000000059f7c	cmn	w1, #0x1
0000000000059f80	b.eq	0x59fc0
0000000000059f84	add	x0, x21, #0x70
0000000000059f88	bl	__ZNK10ccSetArrayixEi
0000000000059f8c	mov	x8, sp
0000000000059f90	mov	x1, x19
0000000000059f94	bl	__ZNK5ccSetanERKS_
0000000000059f98	mov	x0, sp
0000000000059f9c	mov	w1, #-0x1
0000000000059fa0	bl	__ZNK5ccSet7NextMemEi
0000000000059fa4	mov	x19, x0
0000000000059fa8	mov	x0, sp
0000000000059fac	bl	__ZN5ccSetD1Ev
0000000000059fb0	b	0x59fc4
0000000000059fb4	ldr	x8, [x20, #0xd8]
0000000000059fb8	ldr	w19, [x8, x21]
0000000000059fbc	b	0x59fcc
0000000000059fc0	mov	w19, #-0x1
0000000000059fc4	add	x0, sp, #0x58
0000000000059fc8	bl	__ZN5ccSetD1Ev
0000000000059fcc	mov	x0, x19
0000000000059fd0	ldp	x29, x30, [sp, #0xd0]
0000000000059fd4	ldp	x20, x19, [sp, #0xc0]
0000000000059fd8	ldp	x22, x21, [sp, #0xb0]
0000000000059fdc	add	sp, sp, #0xe0
0000000000059fe0	ret
0000000000059fe4	mov	x19, x0
0000000000059fe8	mov	x0, sp
0000000000059fec	bl	__ZN5ccSetD1Ev
0000000000059ff0	b	0x5a008
0000000000059ff4	b	0x5a004
0000000000059ff8	mov	x19, x0
0000000000059ffc	mov	x0, sp
000000000005a000	b	0x5a00c
000000000005a004	mov	x19, x0
000000000005a008	add	x0, sp, #0x58
000000000005a00c	bl	__ZN5ccSetD1Ev
000000000005a010	mov	x0, x19
000000000005a014	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOutCanonical::FromMolCanonical::FromMolCanonical(ccMolecule const*, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN19cSerCtiOutCanonical16FromMolCanonicalC2EPK10ccMoleculeRK5ccSetS6_RKNSt3__16vectorIiNS7_9allocatorIiEEEESD_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
000000000006e618	stp	x22, x21, [sp, #-0x30]!
000000000006e61c	stp	x20, x19, [sp, #0x10]
000000000006e620	stp	x29, x30, [sp, #0x20]
000000000006e624	add	x29, sp, #0x20
000000000006e628	mov	x21, x5
000000000006e62c	mov	x22, x4
000000000006e630	mov	x19, x0
000000000006e634	bl	__ZN10cSerCtiOut7FromMolC2EPK10ccMoleculeRK5ccSetS6_
000000000006e638	adrp	x8, 2383 ; 0x9bd000
000000000006e63c	add	x8, x8, #0x608
000000000006e640	str	x8, [x0]
000000000006e644	mov	x20, x0
000000000006e648	str	xzr, [x20, #0xc0]!
000000000006e64c	stp	xzr, xzr, [x0, #0xc8]
000000000006e650	ldp	x1, x2, [x22]
000000000006e654	sub	x8, x2, x1
000000000006e658	asr	x3, x8, #2
000000000006e65c	mov	x0, x20
000000000006e660	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000006e664	mov	x0, x19
000000000006e668	str	xzr, [x0, #0xd8]!
000000000006e66c	stp	xzr, xzr, [x0, #0x8]
000000000006e670	ldp	x1, x2, [x21]
000000000006e674	sub	x8, x2, x1
000000000006e678	asr	x3, x8, #2
000000000006e67c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000006e680	mov	x0, x19
000000000006e684	ldp	x29, x30, [sp, #0x20]
000000000006e688	ldp	x20, x19, [sp, #0x10]
000000000006e68c	ldp	x22, x21, [sp], #0x30
000000000006e690	ret
000000000006e694	mov	x21, x0
000000000006e698	ldr	x0, [x20]
000000000006e69c	cbz	x0, 0x6e6b0
000000000006e6a0	str	x0, [x19, #0xc8]
000000000006e6a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006e6a8	b	0x6e6b0
000000000006e6ac	mov	x21, x0
000000000006e6b0	adrp	x8, 2383 ; 0x9bd000
000000000006e6b4	add	x8, x8, #0x700
000000000006e6b8	add	x8, x8, #0x10
000000000006e6bc	add	x0, x19, #0x68
000000000006e6c0	str	x8, [x19], #0x10
000000000006e6c4	bl	__ZN5ccSetD1Ev
000000000006e6c8	mov	x0, x19
000000000006e6cc	bl	__ZN5ccSetD1Ev
000000000006e6d0	mov	x0, x21
000000000006e6d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOutCanonical::FromMolCanonical::FragmentPriorityCompare(ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK19cSerCtiOutCanonical16FromMolCanonical23FragmentPriorityCompareERK5ccSetS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
000000000005a33c	stp	x24, x23, [sp, #-0x40]!
000000000005a340	stp	x22, x21, [sp, #0x10]
000000000005a344	stp	x20, x19, [sp, #0x20]
000000000005a348	stp	x29, x30, [sp, #0x30]
000000000005a34c	add	x29, sp, #0x30
000000000005a350	ldp	x23, x8, [x0, #0xc0]
000000000005a354	cmp	x23, x8
000000000005a358	b.eq	0x5a3ac
000000000005a35c	mov	x19, x2
000000000005a360	mov	x20, x1
000000000005a364	mov	x21, x0
000000000005a368	ldr	w1, [x23]
000000000005a36c	mov	x0, x20
000000000005a370	bl	__ZNK5ccSet5IsMemEi
000000000005a374	mov	x22, x0
000000000005a378	ldr	w1, [x23]
000000000005a37c	mov	x0, x19
000000000005a380	bl	__ZNK5ccSet5IsMemEi
000000000005a384	cmp	w22, #0x0
000000000005a388	ccmp	w0, #0x0, #0x0, ne
000000000005a38c	b.eq	0x5a3b4
000000000005a390	eor	w8, w0, #0x1
000000000005a394	orr	w8, w22, w8
000000000005a398	tbz	w8, #0x0, 0x5a3bc
000000000005a39c	add	x23, x23, #0x4
000000000005a3a0	ldr	x8, [x21, #0xc8]
000000000005a3a4	cmp	x23, x8
000000000005a3a8	b.ne	0x5a368
000000000005a3ac	mov	w0, #0x0
000000000005a3b0	b	0x5a3c0
000000000005a3b4	mov	w0, #0x1
000000000005a3b8	b	0x5a3c0
000000000005a3bc	mov	w0, #-0x1
000000000005a3c0	ldp	x29, x30, [sp, #0x30]
000000000005a3c4	ldp	x20, x19, [sp, #0x20]
000000000005a3c8	ldp	x22, x21, [sp, #0x10]
000000000005a3cc	ldp	x24, x23, [sp], #0x40
000000000005a3d0	ret
```

### `cSerCtiOutCanonical::FromMolCanonical::~FromMolCanonical()`

- **符号原名**：`__ZN19cSerCtiOutCanonical16FromMolCanonicalD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000000712d0	stp	x20, x19, [sp, #-0x20]!
00000000000712d4	stp	x29, x30, [sp, #0x10]
00000000000712d8	add	x29, sp, #0x10
00000000000712dc	mov	x19, x0
00000000000712e0	adrp	x8, 2380 ; 0x9bd000
00000000000712e4	add	x8, x8, #0x608
00000000000712e8	str	x8, [x0]
00000000000712ec	ldr	x0, [x0, #0xd8]
00000000000712f0	cbz	x0, 0x712fc
00000000000712f4	str	x0, [x19, #0xe0]
00000000000712f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000712fc	ldr	x0, [x19, #0xc0]
0000000000071300	cbz	x0, 0x7130c
0000000000071304	str	x0, [x19, #0xc8]
0000000000071308	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007130c	adrp	x8, 2380 ; 0x9bd000
0000000000071310	add	x8, x8, #0x700
0000000000071314	add	x8, x8, #0x10
0000000000071318	mov	x20, x19
000000000007131c	str	x8, [x20], #0x10
0000000000071320	add	x0, x19, #0x68
0000000000071324	bl	__ZN5ccSetD1Ev
0000000000071328	mov	x0, x20
000000000007132c	bl	__ZN5ccSetD1Ev
0000000000071330	mov	x0, x19
0000000000071334	ldp	x29, x30, [sp, #0x10]
0000000000071338	ldp	x20, x19, [sp], #0x20
000000000007133c	ret
```

### `cSerCtiOutCanonical::~cSerCtiOutCanonical()`

- **符号原名**：`__ZN19cSerCtiOutCanonicalD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000006e400	stp	x29, x30, [sp, #-0x10]!
000000000006e404	mov	x29, sp
000000000006e408	bl	__ZN10cSerCtiOutD2Ev
000000000006e40c	ldp	x29, x30, [sp], #0x10
000000000006e410	b	0x889280 ; symbol stub for: __ZdlPv
```

### `cSerCtiOutCanonical::FromMolCanonical::~FromMolCanonical()`

- **符号原名**：`__ZN19cSerCtiOutCanonical16FromMolCanonicalD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000006e418	stp	x29, x30, [sp, #-0x10]!
000000000006e41c	mov	x29, sp
000000000006e420	bl	__ZN19cSerCtiOutCanonical16FromMolCanonicalD2Ev
000000000006e424	ldp	x29, x30, [sp], #0x10
000000000006e428	b	0x889280 ; symbol stub for: __ZdlPv
```

