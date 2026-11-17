# 类反汇编规范：`RNAHairpinAnalyzer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `RNAHairpinAnalyzer::RNAHairpinAnalyzer(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)` | 115 | Complex |
| `RNAHairpinAnalyzer::HairpinStructure::~HairpinStructure()` | 24 | Medium |
| `RNAHairpinAnalyzer::RNAHairpinAnalyzer(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)` | 1 | Trivial/Inline |
| `RNAHairpinAnalyzer::Analyze()` | 424 | Complex |
| `RNAHairpinAnalyzer::GetComplementaryPairings(CDObjectSet<CDObject> const&) const` | 772 | Complex |
| `RNAHairpinAnalyzer::InvalidSubsequenceCountException::~InvalidSubsequenceCountException()` | 1 | Trivial/Inline |
| `RNAHairpinAnalyzer::InvalidSubsequenceCountException::~InvalidSubsequenceCountException()` | 5 | Medium |
| `RNAHairpinAnalyzer::~RNAHairpinAnalyzer()` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `RNAHairpinAnalyzer::GetComplementaryPairings(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK18RNAHairpinAnalyzer24GetComplementaryPairingsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：772 行

```asm
00000000000fc108	sub	sp, sp, #0x130
00000000000fc10c	stp	x28, x27, [sp, #0xd0]
00000000000fc110	stp	x26, x25, [sp, #0xe0]
00000000000fc114	stp	x24, x23, [sp, #0xf0]
00000000000fc118	stp	x22, x21, [sp, #0x100]
00000000000fc11c	stp	x20, x19, [sp, #0x110]
00000000000fc120	stp	x29, x30, [sp, #0x120]
00000000000fc124	add	x29, sp, #0x120
00000000000fc128	mov	x26, x8
00000000000fc12c	ldr	x8, [x1, #0x10]
00000000000fc130	cbz	x8, 0xfc350
00000000000fc134	mov	x20, x0
00000000000fc138	ldp	x19, x22, [x0]
00000000000fc13c	cmp	x19, x22
00000000000fc140	b.eq	0xfc350
00000000000fc144	mov	x21, x1
00000000000fc148	sub	x8, x29, #0x70
00000000000fc14c	add	x8, x8, #0x8
00000000000fc150	stp	xzr, xzr, [x29, #-0x68]
00000000000fc154	stur	x8, [x29, #-0x70]
00000000000fc158	mov	x24, x1
00000000000fc15c	ldr	x23, [x24], #0x8
00000000000fc160	cmp	x23, x24
00000000000fc164	b.eq	0xfc1e4
00000000000fc168	ldr	x0, [x23, #0x20]
00000000000fc16c	bl	__ZNK8CDObject11GetFragmentEv
00000000000fc170	str	x0, [sp, #0x88]
00000000000fc174	sub	x0, x29, #0x70
00000000000fc178	add	x1, sp, #0x88
00000000000fc17c	add	x2, sp, #0x88
00000000000fc180	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000fc184	ldr	x9, [x23, #0x8]
00000000000fc188	cbz	x9, 0xfc19c
00000000000fc18c	mov	x8, x9
00000000000fc190	ldr	x9, [x9]
00000000000fc194	cbnz	x9, 0xfc18c
00000000000fc198	b	0xfc1b0
00000000000fc19c	ldr	x8, [x23, #0x10]
00000000000fc1a0	ldr	x9, [x8]
00000000000fc1a4	cmp	x9, x23
00000000000fc1a8	mov	x23, x8
00000000000fc1ac	b.ne	0xfc19c
00000000000fc1b0	mov	x23, x8
00000000000fc1b4	cmp	x8, x24
00000000000fc1b8	b.ne	0xfc168
00000000000fc1bc	ldp	x19, x22, [x20]
00000000000fc1c0	b	0xfc1e4
00000000000fc1c4	ldr	x0, [x19]
00000000000fc1c8	bl	__ZNK8CDObject11GetFragmentEv
00000000000fc1cc	str	x0, [sp, #0x88]
00000000000fc1d0	sub	x0, x29, #0x70
00000000000fc1d4	add	x1, sp, #0x88
00000000000fc1d8	add	x2, sp, #0x88
00000000000fc1dc	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000fc1e0	add	x19, x19, #0x8
00000000000fc1e4	cmp	x19, x22
00000000000fc1e8	b.ne	0xfc1c4
00000000000fc1ec	ldp	x1, x19, [x29, #-0x68]
00000000000fc1f0	sub	x0, x29, #0x70
00000000000fc1f4	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000fc1f8	cmp	x19, #0x1
00000000000fc1fc	b.ne	0xfcb50
00000000000fc200	stp	xzr, xzr, [sp, #0x88]
00000000000fc204	str	xzr, [sp, #0x98]
00000000000fc208	stp	xzr, xzr, [x29, #-0x70]
00000000000fc20c	stur	xzr, [x29, #-0x60]
00000000000fc210	ldp	x19, x25, [x20]
00000000000fc214	cmp	x19, x25
00000000000fc218	str	x26, [sp, #0x30]
00000000000fc21c	b.eq	0xfc3cc
00000000000fc220	sub	x8, x29, #0x70
00000000000fc224	add	x22, x8, #0x10
00000000000fc228	mov	x26, #0x7ffffffffffffff8
00000000000fc22c	mov	x27, #0x1fffffffffffffff
00000000000fc230	ldr	x23, [x19]
00000000000fc234	str	x23, [sp, #0x60]
00000000000fc238	cbz	x23, 0xfc264
00000000000fc23c	add	x1, sp, #0x60
00000000000fc240	mov	x0, x21
00000000000fc244	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000fc248	cmp	x24, x0
00000000000fc24c	b.eq	0xfc264
00000000000fc250	ldp	x8, x9, [x29, #-0x68]
00000000000fc254	cmp	x8, x9
00000000000fc258	b.eq	0xfc2a4
00000000000fc25c	str	x23, [x8], #0x8
00000000000fc260	b	0xfc2f0
00000000000fc264	ldp	x8, x9, [x29, #-0x70]
00000000000fc268	cmp	x8, x9
00000000000fc26c	b.eq	0xfc2f4
00000000000fc270	ldp	x23, x8, [sp, #0x90]
00000000000fc274	cmp	x23, x8
00000000000fc278	b.eq	0xfc2e0
00000000000fc27c	stp	xzr, xzr, [x23, #0x8]
00000000000fc280	str	xzr, [x23]
00000000000fc284	ldp	x1, x2, [x29, #-0x70]
00000000000fc288	sub	x8, x2, x1
00000000000fc28c	asr	x3, x8, #3
00000000000fc290	mov	x0, x23
00000000000fc294	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000fc298	add	x8, x23, #0x18
00000000000fc29c	str	x8, [sp, #0x90]
00000000000fc2a0	b	0xfc2ec
00000000000fc2a4	ldur	x9, [x29, #-0x70]
00000000000fc2a8	sub	x8, x8, x9
00000000000fc2ac	asr	x28, x8, #3
00000000000fc2b0	add	x9, x28, #0x1
00000000000fc2b4	lsr	x10, x9, #61
00000000000fc2b8	cbnz	x10, 0xfcae8
00000000000fc2bc	asr	x10, x8, #2
00000000000fc2c0	cmp	x10, x9
00000000000fc2c4	csel	x9, x10, x9, hi
00000000000fc2c8	cmp	x8, x26
00000000000fc2cc	csel	x1, x9, x27, lo
00000000000fc2d0	cbz	x1, 0xfc304
00000000000fc2d4	mov	x0, x22
00000000000fc2d8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000fc2dc	b	0xfc308
00000000000fc2e0	add	x0, sp, #0x88
00000000000fc2e4	sub	x1, x29, #0x70
00000000000fc2e8	bl	__ZNSt3__16vectorINS0_IP6CDAtomNS_9allocatorIS2_EEEENS3_IS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
00000000000fc2ec	ldur	x8, [x29, #-0x70]
00000000000fc2f0	stur	x8, [x29, #-0x68]
00000000000fc2f4	add	x19, x19, #0x8
00000000000fc2f8	cmp	x19, x25
00000000000fc2fc	b.ne	0xfc230
00000000000fc300	b	0xfc35c
00000000000fc304	mov	x0, #0x0
00000000000fc308	add	x9, x0, x28, lsl #3
00000000000fc30c	mov	x10, x9
00000000000fc310	str	x23, [x10], #0x8
00000000000fc314	ldp	x11, x8, [x29, #-0x70]
00000000000fc318	cmp	x8, x11
00000000000fc31c	b.eq	0xfc334
00000000000fc320	ldr	x12, [x8, #-0x8]!
00000000000fc324	str	x12, [x9, #-0x8]!
00000000000fc328	cmp	x8, x11
00000000000fc32c	b.ne	0xfc320
00000000000fc330	ldur	x8, [x29, #-0x70]
00000000000fc334	add	x11, x0, x1, lsl #3
00000000000fc338	stp	x9, x10, [x29, #-0x70]
00000000000fc33c	stur	x11, [x29, #-0x60]
00000000000fc340	cbz	x8, 0xfc2f4
00000000000fc344	mov	x0, x8
00000000000fc348	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fc34c	b	0xfc2f4
00000000000fc350	stp	xzr, xzr, [x26]
00000000000fc354	str	xzr, [x26, #0x10]
00000000000fc358	b	0xfcabc
00000000000fc35c	ldp	x0, x8, [x29, #-0x70]
00000000000fc360	cmp	x0, x8
00000000000fc364	b.eq	0xfc3a0
00000000000fc368	ldp	x21, x8, [sp, #0x90]
00000000000fc36c	cmp	x21, x8
00000000000fc370	b.eq	0xfc3ac
00000000000fc374	stp	xzr, xzr, [x21, #0x8]
00000000000fc378	str	xzr, [x21]
00000000000fc37c	ldp	x1, x2, [x29, #-0x70]
00000000000fc380	sub	x8, x2, x1
00000000000fc384	asr	x3, x8, #3
00000000000fc388	mov	x0, x21
00000000000fc38c	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000fc390	add	x8, x21, #0x18
00000000000fc394	str	x8, [sp, #0x90]
00000000000fc398	ldr	x26, [sp, #0x30]
00000000000fc39c	b	0xfc3bc
00000000000fc3a0	ldr	x26, [sp, #0x30]
00000000000fc3a4	cbnz	x0, 0xfc3c4
00000000000fc3a8	b	0xfc3cc
00000000000fc3ac	add	x0, sp, #0x88
00000000000fc3b0	sub	x1, x29, #0x70
00000000000fc3b4	bl	__ZNSt3__16vectorINS0_IP6CDAtomNS_9allocatorIS2_EEEENS3_IS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
00000000000fc3b8	ldr	x26, [sp, #0x30]
00000000000fc3bc	ldur	x0, [x29, #-0x70]
00000000000fc3c0	cbz	x0, 0xfc3cc
00000000000fc3c4	stur	x0, [x29, #-0x68]
00000000000fc3c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fc3cc	ldp	x21, x8, [sp, #0x88]
00000000000fc3d0	cmp	x21, x8
00000000000fc3d4	b.eq	0xfcaf4
00000000000fc3d8	sub	x8, x8, x21
00000000000fc3dc	asr	x9, x8, #3
00000000000fc3e0	mov	x10, #-0x5555555555555556
00000000000fc3e4	movk	x10, #0xaaab
00000000000fc3e8	mul	x9, x9, x10
00000000000fc3ec	cmp	x9, #0x3
00000000000fc3f0	b.hs	0xfcaf4
00000000000fc3f4	cmp	x8, #0x30
00000000000fc3f8	b.ne	0xfc438
00000000000fc3fc	add	x20, x21, #0x18
00000000000fc400	sub	x8, x29, #0x70
00000000000fc404	mov	x0, x21
00000000000fc408	mov	x1, x20
00000000000fc40c	bl	__ZN26ComplementaryAnalyzerUtils30FindBestPairingBetweenTwoListsERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEES8_
00000000000fc410	sub	x0, x29, #0x70
00000000000fc414	mov	x8, x26
00000000000fc418	mov	x1, x21
00000000000fc41c	mov	x2, x20
00000000000fc420	bl	__ZN26ComplementaryAnalyzerUtils32SaturateBasePairsBetweenTwoListsERKNSt3__16vectorINS0_4pairIP6CDAtomS4_EENS0_9allocatorIS5_EEEERKNS1_IS4_NS6_IS4_EEEESE_
00000000000fc424	ldur	x0, [x29, #-0x70]
00000000000fc428	cbz	x0, 0xfcaac
00000000000fc42c	stur	x0, [x29, #-0x68]
00000000000fc430	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fc434	b	0xfcaac
00000000000fc438	ldp	x9, x8, [x20, #0x30]
00000000000fc43c	cmp	x9, x8
00000000000fc440	b.eq	0xfc4cc
00000000000fc444	ldur	x9, [x8, #-0x10]
00000000000fc448	str	x9, [sp, #0x80]
00000000000fc44c	ldur	x8, [x8, #-0x8]
00000000000fc450	str	x8, [sp, #0x78]
00000000000fc454	add	x21, x20, #0x18
00000000000fc458	add	x1, sp, #0x80
00000000000fc45c	mov	x0, x21
00000000000fc460	bl	__ZNKSt3__13mapIP6CDAtommNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_mEEEEE2atERS7_
00000000000fc464	ldr	x25, [x0]
00000000000fc468	add	x1, sp, #0x78
00000000000fc46c	mov	x0, x21
00000000000fc470	bl	__ZNKSt3__13mapIP6CDAtommNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_mEEEEE2atERS7_
00000000000fc474	ldr	w26, [x0]
00000000000fc478	add	x8, sp, #0x60
00000000000fc47c	add	x24, x8, #0x8
00000000000fc480	stp	xzr, xzr, [sp, #0x68]
00000000000fc484	str	x24, [sp, #0x60]
00000000000fc488	ldp	x21, x19, [x20, #0x30]
00000000000fc48c	cmp	x21, x19
00000000000fc490	b.eq	0xfc6e4
00000000000fc494	add	x0, sp, #0x60
00000000000fc498	mov	x1, x21
00000000000fc49c	mov	x2, x21
00000000000fc4a0	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000fc4a4	add	x21, x21, #0x8
00000000000fc4a8	add	x0, sp, #0x60
00000000000fc4ac	mov	x1, x21
00000000000fc4b0	mov	x2, x21
00000000000fc4b4	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000fc4b8	add	x21, x21, #0x8
00000000000fc4bc	cmp	x21, x19
00000000000fc4c0	b.ne	0xfc494
00000000000fc4c4	ldp	x1, x21, [x20, #0x30]
00000000000fc4c8	b	0xfc6e8
00000000000fc4cc	ldp	x9, x8, [x21]
00000000000fc4d0	sub	x8, x8, x9
00000000000fc4d4	lsr	x22, x8, #3
00000000000fc4d8	stp	xzr, xzr, [x26, #0x8]
00000000000fc4dc	str	xzr, [x26]
00000000000fc4e0	cmp	w22, #0x6
00000000000fc4e4	b.lt	0xfcaac
00000000000fc4e8	mov	w19, #0x0
00000000000fc4ec	sub	w20, w22, #0x2
; ... (truncated 522 instructions)
```

### `RNAHairpinAnalyzer::Analyze()`

- **符号原名**：`__ZN18RNAHairpinAnalyzer7AnalyzeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：424 行

```asm
00000000000fba68	sub	sp, sp, #0xf0
00000000000fba6c	stp	x28, x27, [sp, #0x90]
00000000000fba70	stp	x26, x25, [sp, #0xa0]
00000000000fba74	stp	x24, x23, [sp, #0xb0]
00000000000fba78	stp	x22, x21, [sp, #0xc0]
00000000000fba7c	stp	x20, x19, [sp, #0xd0]
00000000000fba80	stp	x29, x30, [sp, #0xe0]
00000000000fba84	add	x29, sp, #0xe0
00000000000fba88	mov	x26, x0
00000000000fba8c	ldr	x8, [x26, #0x30]!
00000000000fba90	str	x8, [x0, #0x38]
00000000000fba94	mov	x12, x0
00000000000fba98	ldr	x8, [x12, #0x48]!
00000000000fba9c	str	x8, [x0, #0x50]
00000000000fbaa0	mov	x11, x0
00000000000fbaa4	ldr	x8, [x11, #0x60]!
00000000000fbaa8	str	x8, [x0, #0x68]
00000000000fbaac	mov	x10, x0
00000000000fbab0	ldr	x8, [x10, #0x78]!
00000000000fbab4	str	x8, [x0, #0x80]
00000000000fbab8	ldp	x8, x9, [x0]
00000000000fbabc	cmp	x8, x9
00000000000fbac0	b.eq	0xfc048
00000000000fbac4	mov	x19, x0
00000000000fbac8	stp	x12, x11, [sp, #0x18]
00000000000fbacc	str	x10, [sp, #0x10]
00000000000fbad0	ldr	x0, [x8]
00000000000fbad4	bl	__ZNK8CDObject11GetFragmentEv
00000000000fbad8	add	x8, sp, #0x40
00000000000fbadc	stp	xzr, xzr, [sp, #0x48]
00000000000fbae0	add	x21, x8, #0x8
00000000000fbae4	str	x21, [sp, #0x40]
00000000000fbae8	sub	x22, x29, #0x68
00000000000fbaec	sub	x8, x29, #0x68
00000000000fbaf0	bl	__ZNK16CDGroupLikeThing8GetBondsEv
00000000000fbaf4	add	x20, x19, #0x18
00000000000fbaf8	ldur	x23, [x29, #-0x68]
00000000000fbafc	add	x27, x22, #0x8
00000000000fbb00	cmp	x23, x27
00000000000fbb04	b.eq	0xfbc6c
00000000000fbb08	add	x28, x19, #0x20
00000000000fbb0c	ldr	x22, [x23, #0x20]
00000000000fbb10	mov	x0, x22
00000000000fbb14	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000000fbb18	cbz	w0, 0xfbc34
00000000000fbb1c	ldr	x0, [x22, #0xf0]
00000000000fbb20	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
00000000000fbb24	str	x0, [sp, #0x28]
00000000000fbb28	ldr	x0, [x22, #0xf8]
00000000000fbb2c	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
00000000000fbb30	str	x0, [sp, #0x58]
00000000000fbb34	ldr	x9, [x28]
00000000000fbb38	cbz	x9, 0xfbb78
00000000000fbb3c	ldr	x10, [sp, #0x28]
00000000000fbb40	mov	x8, x28
00000000000fbb44	mov	x11, x9
00000000000fbb48	ldr	x12, [x11, #0x20]
00000000000fbb4c	add	x13, x11, #0x8
00000000000fbb50	cmp	x12, x10
00000000000fbb54	csel	x12, x13, x11, lo
00000000000fbb58	csel	x8, x8, x11, lo
00000000000fbb5c	ldr	x11, [x12]
00000000000fbb60	cbnz	x11, 0xfbb48
00000000000fbb64	cmp	x8, x28
00000000000fbb68	b.eq	0xfbb78
00000000000fbb6c	ldr	x11, [x8, #0x20]
00000000000fbb70	cmp	x10, x11
00000000000fbb74	b.hs	0xfbb7c
00000000000fbb78	mov	x8, x28
00000000000fbb7c	cbz	x9, 0xfbc34
00000000000fbb80	mov	x10, x28
00000000000fbb84	ldr	x11, [x9, #0x20]
00000000000fbb88	add	x12, x9, #0x8
00000000000fbb8c	cmp	x11, x0
00000000000fbb90	csel	x11, x12, x9, lo
00000000000fbb94	csel	x10, x10, x9, lo
00000000000fbb98	ldr	x9, [x11]
00000000000fbb9c	cbnz	x9, 0xfbb84
00000000000fbba0	cmp	x10, x28
00000000000fbba4	b.eq	0xfbc34
00000000000fbba8	ldr	x9, [x10, #0x20]
00000000000fbbac	cmp	x0, x9
00000000000fbbb0	b.lo	0xfbc34
00000000000fbbb4	cmp	x8, x28
00000000000fbbb8	b.eq	0xfbc34
00000000000fbbbc	ldr	x8, [sp, #0x28]
00000000000fbbc0	cmp	x8, x0
00000000000fbbc4	b.eq	0xfbc34
00000000000fbbc8	add	x1, sp, #0x28
00000000000fbbcc	mov	x0, x20
00000000000fbbd0	bl	__ZNKSt3__13mapIP6CDAtommNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_mEEEEE2atERS7_
00000000000fbbd4	mov	x22, x0
00000000000fbbd8	add	x1, sp, #0x58
00000000000fbbdc	mov	x0, x20
00000000000fbbe0	bl	__ZNKSt3__13mapIP6CDAtommNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_mEEEEE2atERS7_
00000000000fbbe4	ldr	x8, [x0]
00000000000fbbe8	ldr	x9, [x22]
00000000000fbbec	cmp	x8, x9
00000000000fbbf0	csel	x24, x8, x9, lo
00000000000fbbf4	add	x1, sp, #0x28
00000000000fbbf8	mov	x0, x20
00000000000fbbfc	bl	__ZNKSt3__13mapIP6CDAtommNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_mEEEEE2atERS7_
00000000000fbc00	mov	x22, x0
00000000000fbc04	add	x1, sp, #0x58
00000000000fbc08	mov	x0, x20
00000000000fbc0c	bl	__ZNKSt3__13mapIP6CDAtommNS_4lessIS2_EENS_9allocatorINS_4pairIKS2_mEEEEE2atERS7_
00000000000fbc10	ldr	x8, [x22]
00000000000fbc14	ldr	x9, [x0]
00000000000fbc18	cmp	x8, x9
00000000000fbc1c	csel	x8, x8, x9, hi
00000000000fbc20	stp	x24, x8, [sp, #0x60]
00000000000fbc24	add	x0, sp, #0x40
00000000000fbc28	add	x1, sp, #0x60
00000000000fbc2c	add	x2, sp, #0x60
00000000000fbc30	bl	__ZNSt3__16__treeINS_4pairImmEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000fbc34	ldr	x9, [x23, #0x8]
00000000000fbc38	cbz	x9, 0xfbc4c
00000000000fbc3c	mov	x8, x9
00000000000fbc40	ldr	x9, [x9]
00000000000fbc44	cbnz	x9, 0xfbc3c
00000000000fbc48	b	0xfbc60
00000000000fbc4c	ldr	x8, [x23, #0x10]
00000000000fbc50	ldr	x9, [x8]
00000000000fbc54	cmp	x9, x23
00000000000fbc58	mov	x23, x8
00000000000fbc5c	b.ne	0xfbc4c
00000000000fbc60	mov	x23, x8
00000000000fbc64	cmp	x8, x27
00000000000fbc68	b.ne	0xfbb0c
00000000000fbc6c	ldur	x1, [x29, #-0x60]
00000000000fbc70	sub	x0, x29, #0x68
00000000000fbc74	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000fbc78	ldr	x8, [sp, #0x50]
00000000000fbc7c	cbz	x8, 0xfc03c
00000000000fbc80	ldr	x1, [sp, #0x40]
00000000000fbc84	sub	x0, x29, #0x68
00000000000fbc88	mov	x2, x21
00000000000fbc8c	bl	__ZNSt3__16vectorINS_4pairImmEENS_9allocatorIS2_EEEC2INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEELi0EEET_SD_
00000000000fbc90	ldp	x9, x8, [x29, #-0x68]
00000000000fbc94	sub	x22, x8, x9
00000000000fbc98	sbfx	x1, x22, #4, #32
00000000000fbc9c	mov	w8, #0x1
00000000000fbca0	str	w8, [sp, #0x58]
00000000000fbca4	add	x0, sp, #0x60
00000000000fbca8	add	x2, sp, #0x58
00000000000fbcac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000000fbcb0	lsr	x9, x22, #4
00000000000fbcb4	ubfx	x8, x22, #4, #32
00000000000fbcb8	cmp	w9, #0x2
00000000000fbcbc	b.lt	0xfbd20
00000000000fbcc0	ldur	x10, [x29, #-0x68]
00000000000fbcc4	add	x11, x10, #0x8
00000000000fbcc8	mov	w12, #0x1
00000000000fbccc	mov	x13, #0x0
00000000000fbcd0	add	x14, x10, x12, lsl #4
00000000000fbcd4	ldr	x14, [x14, #0x8]
00000000000fbcd8	ldr	x15, [sp, #0x60]
00000000000fbcdc	mov	x16, x11
00000000000fbce0	ldr	x17, [x16]
00000000000fbce4	cmp	x17, x14
00000000000fbce8	b.ls	0xfbd04
00000000000fbcec	ldr	w17, [x15, x13, lsl #2]
00000000000fbcf0	ldr	w0, [x15, x12, lsl #2]
00000000000fbcf4	cmp	w17, w0
00000000000fbcf8	b.lt	0xfbd04
00000000000fbcfc	add	w17, w17, #0x1
00000000000fbd00	str	w17, [x15, x12, lsl #2]
00000000000fbd04	add	x13, x13, #0x1
00000000000fbd08	add	x16, x16, #0x10
00000000000fbd0c	cmp	x12, x13
00000000000fbd10	b.ne	0xfbce0
00000000000fbd14	add	x12, x12, #0x1
00000000000fbd18	cmp	x12, x8
00000000000fbd1c	b.ne	0xfbccc
00000000000fbd20	ldp	x0, x10, [sp, #0x60]
00000000000fbd24	add	x12, x0, #0x4
00000000000fbd28	cmp	x0, x10
00000000000fbd2c	ccmp	x12, x10, #0x4, ne
00000000000fbd30	mov	x11, x0
00000000000fbd34	b.eq	0xfbd60
00000000000fbd38	ldr	w13, [x0]
00000000000fbd3c	mov	x11, x0
00000000000fbd40	mov	x14, x12
00000000000fbd44	ldr	w15, [x14], #0x4
00000000000fbd48	cmp	w13, w15
00000000000fbd4c	csel	w13, w13, w15, gt
00000000000fbd50	csel	x11, x12, x11, lt
00000000000fbd54	mov	x12, x14
00000000000fbd58	cmp	x14, x10
00000000000fbd5c	b.ne	0xfbd44
00000000000fbd60	cmp	w9, #0x1
00000000000fbd64	b.lt	0xfbf00
00000000000fbd68	mov	x10, #0x0
00000000000fbd6c	ldr	w12, [x11]
00000000000fbd70	ldur	x9, [x29, #-0x68]
00000000000fbd74	add	x13, x9, #0x8
00000000000fbd78	mov	w14, #0x7fffffff
00000000000fbd7c	mov	w11, #-0x1
00000000000fbd80	ldr	w15, [x0, x10, lsl #2]
00000000000fbd84	cmp	w15, w12
00000000000fbd88	b.ne	0xfbda4
00000000000fbd8c	ldr	w15, [x13]
00000000000fbd90	ldur	w16, [x13, #-0x8]
00000000000fbd94	sub	w15, w15, w16
00000000000fbd98	cmp	w14, w15
00000000000fbd9c	csel	w14, w14, w15, lt
00000000000fbda0	csel	w11, w10, w11, gt
00000000000fbda4	add	x10, x10, #0x1
00000000000fbda8	add	x13, x13, #0x10
00000000000fbdac	cmp	x8, x10
00000000000fbdb0	b.ne	0xfbd80
00000000000fbdb4	cmn	w11, #0x1
00000000000fbdb8	b.eq	0xfbf00
00000000000fbdbc	add	x8, x9, w11, sxtw #4
00000000000fbdc0	ldp	x23, x27, [x8]
00000000000fbdc4	stp	xzr, xzr, [sp, #0x28]
00000000000fbdc8	str	xzr, [sp, #0x38]
00000000000fbdcc	ldr	x28, [sp, #0x40]
00000000000fbdd0	cmp	x28, x21
00000000000fbdd4	b.eq	0xfbf0c
00000000000fbdd8	add	x8, sp, #0x28
00000000000fbddc	add	x8, x8, #0x10
00000000000fbde0	str	x8, [sp, #0x8]
00000000000fbde4	ldp	x8, x9, [x28, #0x20]
00000000000fbde8	cmp	x8, x23
00000000000fbdec	ccmp	x9, x27, #0x0, ls
00000000000fbdf0	b.lo	0xfbebc
00000000000fbdf4	ldr	x10, [x19]
00000000000fbdf8	ldr	x24, [x10, x8, lsl #3]
00000000000fbdfc	ldr	x22, [x10, x9, lsl #3]
00000000000fbe00	ldp	x9, x8, [sp, #0x30]
00000000000fbe04	cmp	x9, x8
00000000000fbe08	b.hs	0xfbe1c
00000000000fbe0c	stp	x24, x22, [x9]
00000000000fbe10	add	x8, x9, #0x10
00000000000fbe14	str	x8, [sp, #0x30]
00000000000fbe18	b	0xfbebc
00000000000fbe1c	ldr	x10, [sp, #0x28]
00000000000fbe20	sub	x9, x9, x10
00000000000fbe24	asr	x25, x9, #4
00000000000fbe28	add	x9, x25, #0x1
00000000000fbe2c	lsr	x11, x9, #60
00000000000fbe30	cbnz	x11, 0xfc068
00000000000fbe34	sub	x8, x8, x10
00000000000fbe38	asr	x10, x8, #3
00000000000fbe3c	cmp	x10, x9
00000000000fbe40	csel	x9, x10, x9, hi
00000000000fbe44	mov	x10, #0x7ffffffffffffff0
00000000000fbe48	cmp	x8, x10
00000000000fbe4c	mov	x8, #0xfffffffffffffff
; ... (truncated 174 instructions)
```

### `RNAHairpinAnalyzer::RNAHairpinAnalyzer(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)`

- **符号原名**：`__ZN18RNAHairpinAnalyzerC2ERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
00000000000fb838	sub	sp, sp, #0x70
00000000000fb83c	stp	x26, x25, [sp, #0x20]
00000000000fb840	stp	x24, x23, [sp, #0x30]
00000000000fb844	stp	x22, x21, [sp, #0x40]
00000000000fb848	stp	x20, x19, [sp, #0x50]
00000000000fb84c	stp	x29, x30, [sp, #0x60]
00000000000fb850	add	x29, sp, #0x60
00000000000fb854	mov	x22, x1
00000000000fb858	mov	x19, x0
00000000000fb85c	stp	xzr, xzr, [x0, #0x8]
00000000000fb860	str	xzr, [x0]
00000000000fb864	ldr	x1, [x1]
00000000000fb868	ldr	x2, [x22, #0x8]
00000000000fb86c	sub	x8, x2, x1
00000000000fb870	asr	x3, x8, #3
00000000000fb874	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000fb878	mov	x8, x19
00000000000fb87c	str	xzr, [x8, #0x20]!
00000000000fb880	mov	x20, x19
00000000000fb884	str	x8, [x20, #0x18]!
00000000000fb888	str	xzr, [x20, #0x10]
00000000000fb88c	movi.2d	v0, #0000000000000000
00000000000fb890	mov	x21, x20
00000000000fb894	str	q0, [x21, #0x18]!
00000000000fb898	stur	q0, [x20, #0x28]
00000000000fb89c	stur	q0, [x20, #0x38]
00000000000fb8a0	stur	q0, [x20, #0x48]
00000000000fb8a4	stur	q0, [x20, #0x58]
00000000000fb8a8	stur	q0, [x20, #0x68]
00000000000fb8ac	ldp	x23, x24, [x22]
00000000000fb8b0	cmp	x23, x24
00000000000fb8b4	b.eq	0xfb958
00000000000fb8b8	add	x8, sp, #0x8
00000000000fb8bc	stp	xzr, xzr, [sp, #0x10]
00000000000fb8c0	add	x8, x8, #0x8
00000000000fb8c4	str	x8, [sp, #0x8]
00000000000fb8c8	ldr	x0, [x23]
00000000000fb8cc	bl	__ZNK8CDObject11GetFragmentEv
00000000000fb8d0	str	x0, [sp]
00000000000fb8d4	add	x0, sp, #0x8
00000000000fb8d8	mov	x1, sp
00000000000fb8dc	mov	x2, sp
00000000000fb8e0	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000fb8e4	add	x23, x23, #0x8
00000000000fb8e8	cmp	x23, x24
00000000000fb8ec	b.ne	0xfb8c8
00000000000fb8f0	ldp	x1, x23, [sp, #0x10]
00000000000fb8f4	add	x0, sp, #0x8
00000000000fb8f8	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000fb8fc	cmp	x23, #0x1
00000000000fb900	b.ne	0xfb978
00000000000fb904	ldp	x8, x9, [x22]
00000000000fb908	cmp	x9, x8
00000000000fb90c	b.eq	0xfb958
00000000000fb910	mov	x24, #0x0
00000000000fb914	mov	x25, #0x0
00000000000fb918	adrp	x23, 1407 ; 0x67a000
00000000000fb91c	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000fb920	add	x1, x8, x24
00000000000fb924	str	x1, [sp, #0x8]
00000000000fb928	add	x3, sp, #0x8
00000000000fb92c	mov	x4, sp
00000000000fb930	mov	x0, x20
00000000000fb934	mov	x2, x23
00000000000fb938	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtommEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000000fb93c	str	x25, [x0, #0x28]
00000000000fb940	add	x25, x25, #0x1
00000000000fb944	ldp	x8, x9, [x22]
00000000000fb948	sub	x9, x9, x8
00000000000fb94c	add	x24, x24, #0x8
00000000000fb950	cmp	x25, x9, asr #3
00000000000fb954	b.lo	0xfb920
00000000000fb958	mov	x0, x19
00000000000fb95c	ldp	x29, x30, [sp, #0x60]
00000000000fb960	ldp	x20, x19, [sp, #0x50]
00000000000fb964	ldp	x22, x21, [sp, #0x40]
00000000000fb968	ldp	x24, x23, [sp, #0x30]
00000000000fb96c	ldp	x26, x25, [sp, #0x20]
00000000000fb970	add	sp, sp, #0x70
00000000000fb974	ret
00000000000fb978	mov	w0, #0x10
00000000000fb97c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000fb980	mov	x23, x0
00000000000fb984	adrp	x1, 1309 ; 0x618000
00000000000fb988	add	x1, x1, #0x821 ; literal pool for: "Bases from more than one fragment are not valid for hairpin analysis"
00000000000fb98c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000fb990	adrp	x1, 1407 ; 0x67a000
00000000000fb994	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000000fb998	adrp	x2, 1407 ; 0x67a000
00000000000fb99c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000fb9a0	mov	x0, x23
00000000000fb9a4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000fb9a8	brk	#0x1
00000000000fb9ac	b	0xfb9c0
00000000000fb9b0	mov	x22, x0
00000000000fb9b4	mov	x0, x23
00000000000fb9b8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000fb9bc	b	0xfb9d8
00000000000fb9c0	mov	x22, x0
00000000000fb9c4	b	0xfb9d8
00000000000fb9c8	mov	x22, x0
00000000000fb9cc	ldr	x1, [sp, #0x10]
00000000000fb9d0	add	x0, sp, #0x8
00000000000fb9d4	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000fb9d8	mov	x0, x21
00000000000fb9dc	bl	__ZN18RNAHairpinAnalyzer16HairpinStructureD1Ev
00000000000fb9e0	ldr	x1, [x19, #0x20]
00000000000fb9e4	mov	x0, x20
00000000000fb9e8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtommEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000fb9ec	ldr	x0, [x19]
00000000000fb9f0	cbz	x0, 0xfb9fc
00000000000fb9f4	str	x0, [x19, #0x8]
00000000000fb9f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fb9fc	mov	x0, x22
00000000000fba00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `RNAHairpinAnalyzer::~RNAHairpinAnalyzer()`

- **符号原名**：`__ZN18RNAHairpinAnalyzerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000019a2dc	stp	x20, x19, [sp, #-0x20]!
000000000019a2e0	stp	x29, x30, [sp, #0x10]
000000000019a2e4	add	x29, sp, #0x10
000000000019a2e8	mov	x19, x0
000000000019a2ec	ldr	x0, [x0, #0x78]
000000000019a2f0	cbz	x0, 0x19a2fc
000000000019a2f4	str	x0, [x19, #0x80]
000000000019a2f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019a2fc	ldr	x0, [x19, #0x60]
000000000019a300	cbz	x0, 0x19a30c
000000000019a304	str	x0, [x19, #0x68]
000000000019a308	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019a30c	ldr	x0, [x19, #0x48]
000000000019a310	cbz	x0, 0x19a31c
000000000019a314	str	x0, [x19, #0x50]
000000000019a318	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019a31c	ldr	x0, [x19, #0x30]
000000000019a320	cbz	x0, 0x19a32c
000000000019a324	str	x0, [x19, #0x38]
000000000019a328	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019a32c	add	x0, x19, #0x18
000000000019a330	ldr	x1, [x19, #0x20]
000000000019a334	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtommEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000019a338	ldr	x0, [x19]
000000000019a33c	cbz	x0, 0x19a348
000000000019a340	str	x0, [x19, #0x8]
000000000019a344	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000019a348	mov	x0, x19
000000000019a34c	ldp	x29, x30, [sp, #0x10]
000000000019a350	ldp	x20, x19, [sp], #0x20
000000000019a354	ret
```

### `RNAHairpinAnalyzer::HairpinStructure::~HairpinStructure()`

- **符号原名**：`__ZN18RNAHairpinAnalyzer16HairpinStructureD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000000fba04	stp	x20, x19, [sp, #-0x20]!
00000000000fba08	stp	x29, x30, [sp, #0x10]
00000000000fba0c	add	x29, sp, #0x10
00000000000fba10	mov	x19, x0
00000000000fba14	ldr	x0, [x0, #0x48]
00000000000fba18	cbz	x0, 0xfba24
00000000000fba1c	str	x0, [x19, #0x50]
00000000000fba20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fba24	ldr	x0, [x19, #0x30]
00000000000fba28	cbz	x0, 0xfba34
00000000000fba2c	str	x0, [x19, #0x38]
00000000000fba30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fba34	ldr	x0, [x19, #0x18]
00000000000fba38	cbz	x0, 0xfba44
00000000000fba3c	str	x0, [x19, #0x20]
00000000000fba40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fba44	ldr	x0, [x19]
00000000000fba48	cbz	x0, 0xfba54
00000000000fba4c	str	x0, [x19, #0x8]
00000000000fba50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fba54	mov	x0, x19
00000000000fba58	ldp	x29, x30, [sp, #0x10]
00000000000fba5c	ldp	x20, x19, [sp], #0x20
00000000000fba60	ret
```

### `RNAHairpinAnalyzer::InvalidSubsequenceCountException::~InvalidSubsequenceCountException()`

- **符号原名**：`__ZN18RNAHairpinAnalyzer32InvalidSubsequenceCountExceptionD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000fd688	stp	x29, x30, [sp, #-0x10]!
00000000000fd68c	mov	x29, sp
00000000000fd690	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000fd694	ldp	x29, x30, [sp], #0x10
00000000000fd698	b	0x5759a4 ; symbol stub for: __ZdlPv
```

