# 类反汇编规范：`DocumentLayoutNormalizer`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentLayoutNormalizer::DocumentLayoutNormalizer()` | 32 | Medium |
| `DocumentLayoutNormalizer::DocumentLayoutNormalizer()` | 1 | Trivial/Inline |
| `DocumentLayoutNormalizer::LoadGuideposts(std::__1::vector<DocumentMac*, std::__1::allocator<DocumentMac*>> const&, std::__1::vector<std::__1::vector<std::__1::shared_ptr<CdSetSelection>, std::__1::allocator<std::__1::shared_ptr<CdSetSelection>>>, std::__1::allocator<std::__1::vector<std::__1::shared_ptr<CdSetSelection>, std::__1::allocator<std::__1::shared_ptr<CdSetSelection>>>>>&) const` | 83 | Complex |
| `DocumentLayoutNormalizer::IsGuidepost(DocumentMac const*) const` | 19 | Medium |
| `DocumentLayoutNormalizer::ApplyInPlace(std::__1::vector<DocumentMac*, std::__1::allocator<DocumentMac*>> const&)` | 762 | Complex |
| `DocumentLayoutNormalizer::GetStylesheet() const` | 2 | Trivial/Inline |
| `DocumentLayoutNormalizer::SetStylesheetFrom(DocumentMac const&)` | 2 | Trivial/Inline |
| `DocumentLayoutNormalizer::SetGuideposts(std::__1::vector<DocumentMac const*, std::__1::allocator<DocumentMac const*>> const&)` | 26 | Medium |
| `DocumentLayoutNormalizer::~DocumentLayoutNormalizer()` | 25 | Medium |
| `DocumentLayoutNormalizer::~DocumentLayoutNormalizer()` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentLayoutNormalizer::ApplyInPlace(std::__1::vector<DocumentMac*, std::__1::allocator<DocumentMac*>> const&)`

- **符号原名**：`__ZN24DocumentLayoutNormalizer12ApplyInPlaceERKNSt3__16vectorIP11DocumentMacNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：762 行

```asm
0000000000428e60	stp	d11, d10, [sp, #-0x80]!
0000000000428e64	stp	d9, d8, [sp, #0x10]
0000000000428e68	stp	x28, x27, [sp, #0x20]
0000000000428e6c	stp	x26, x25, [sp, #0x30]
0000000000428e70	stp	x24, x23, [sp, #0x40]
0000000000428e74	stp	x22, x21, [sp, #0x50]
0000000000428e78	stp	x20, x19, [sp, #0x60]
0000000000428e7c	stp	x29, x30, [sp, #0x70]
0000000000428e80	add	x29, sp, #0x70
0000000000428e84	sub	sp, sp, #0x2b0
0000000000428e88	str	x0, [sp, #0x48]
0000000000428e8c	add	x28, sp, #0xd8
0000000000428e90	adrp	x9, 740 ; 0x70c000
0000000000428e94	add	x9, x9, #0x768
0000000000428e98	ldrh	w8, [x9]
0000000000428e9c	add	w8, w8, #0x1
0000000000428ea0	strh	w8, [x9]
0000000000428ea4	stp	xzr, xzr, [sp, #0xc0]
0000000000428ea8	str	xzr, [sp, #0xd0]
0000000000428eac	stp	xzr, xzr, [sp, #0xa8]
0000000000428eb0	str	xzr, [sp, #0xb8]
0000000000428eb4	stp	xzr, xzr, [sp, #0x90]
0000000000428eb8	str	xzr, [sp, #0xa0]
0000000000428ebc	ldp	x20, x19, [x1]
0000000000428ec0	str	x1, [sp, #0x40]
0000000000428ec4	cmp	x20, x19
0000000000428ec8	b.eq	0x429318
0000000000428ecc	ldr	x8, [sp, #0x48]
0000000000428ed0	add	x21, x8, #0x8
0000000000428ed4	add	x23, x8, #0x40
0000000000428ed8	add	x8, sp, #0xa8
0000000000428edc	add	x22, x8, #0x10
0000000000428ee0	add	x8, sp, #0x90
0000000000428ee4	add	x8, x8, #0x10
0000000000428ee8	str	x8, [sp, #0x50]
0000000000428eec	add	x8, sp, #0xc0
0000000000428ef0	add	x24, x8, #0x10
0000000000428ef4	fmov	d9, #1.00000000
0000000000428ef8	ldr	x25, [x20]
0000000000428efc	add	x0, sp, #0x198
0000000000428f00	mov	x1, x25
0000000000428f04	bl	__ZN12UndoDisablerC1EP12DocumentBase
0000000000428f08	mov	x0, x21
0000000000428f0c	bl	__ZNK11DocSettings21GetLabelStyleFaceMaskEv
0000000000428f10	mov	x27, x0
0000000000428f14	mov	x0, x21
0000000000428f18	bl	__ZNK11DocSettings23GetCaptionStyleFaceMaskEv
0000000000428f1c	mov	x26, x0
0000000000428f20	mov	x0, x21
0000000000428f24	mov	w1, #0x60
0000000000428f28	bl	__ZN11DocSettings21SetLabelStyleFaceMaskEh
0000000000428f2c	mov	x0, x21
0000000000428f30	mov	w1, #0x60
0000000000428f34	bl	__ZN11DocSettings23SetCaptionStyleFaceMaskEh
0000000000428f38	mov	x0, x25
0000000000428f3c	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000428f40	mov	x1, x0
0000000000428f44	mov	x0, x25
0000000000428f48	mov	x2, x21
0000000000428f4c	mov	w3, #0x1
0000000000428f50	mov	w4, #0x1
0000000000428f54	mov	x5, #0x0
0000000000428f58	bl	__ZN12DocumentBase13ApplySettingsERK11CdSelectionR11DocSettingsbbPKNSt3__13mapI7CDColorS7_NS5_4lessIS7_EENS5_9allocatorINS5_4pairIKS7_S7_EEEEEE
0000000000428f5c	mov	x0, x21
0000000000428f60	mov	x1, x27
0000000000428f64	bl	__ZN11DocSettings21SetLabelStyleFaceMaskEh
0000000000428f68	mov	x0, x21
0000000000428f6c	mov	x1, x26
0000000000428f70	bl	__ZN11DocSettings23SetCaptionStyleFaceMaskEh
0000000000428f74	ldr	x9, [x23]
0000000000428f78	cbz	x9, 0x428fc0
0000000000428f7c	mov	x8, x23
0000000000428f80	ldr	w10, [x9, #0x20]
0000000000428f84	add	x11, x9, #0x8
0000000000428f88	cmp	w10, #0x805
0000000000428f8c	csel	x10, x11, x9, lt
0000000000428f90	csel	x8, x8, x9, lt
0000000000428f94	ldr	x9, [x10]
0000000000428f98	cbnz	x9, 0x428f80
0000000000428f9c	cmp	x8, x23
0000000000428fa0	b.eq	0x428fc0
0000000000428fa4	ldr	w9, [x8, #0x20]
0000000000428fa8	cmp	w9, #0x805
0000000000428fac	b.gt	0x428fc0
0000000000428fb0	add	x0, x8, #0x28
0000000000428fb4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000428fb8	frinta	d8, d0
0000000000428fbc	b	0x428fc8
0000000000428fc0	mov	x8, #0x4072000000000000
0000000000428fc4	fmov	d8, x8
0000000000428fc8	stp	xzr, xzr, [sp, #0xd8]
0000000000428fcc	str	xzr, [sp, #0xe8]
0000000000428fd0	mov	x0, x25
0000000000428fd4	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000428fd8	mov	x25, x0
0000000000428fdc	mov	x1, #0x0
0000000000428fe0	bl	__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable
0000000000428fe4	mov	w1, #0x0
0000000000428fe8	bl	0x574a68 ; symbol stub for: __ZNK10ccMolecule5CloneEj
0000000000428fec	mov	x26, x0
0000000000428ff0	ldp	x8, x10, [sp, #0xb0]
0000000000428ff4	cmp	x8, x10
0000000000428ff8	b.hs	0x429008
0000000000428ffc	str	x26, [x8], #0x8
0000000000429000	str	x8, [sp, #0xb0]
0000000000429004	b	0x4290b8
0000000000429008	ldr	x9, [sp, #0xa8]
000000000042900c	sub	x11, x8, x9
0000000000429010	asr	x27, x11, #3
0000000000429014	add	x11, x27, #0x1
0000000000429018	lsr	x12, x11, #61
000000000042901c	cbnz	x12, 0x42985c
0000000000429020	sub	x10, x10, x9
0000000000429024	asr	x12, x10, #2
0000000000429028	cmp	x12, x11
000000000042902c	csel	x11, x12, x11, hi
0000000000429030	mov	x12, #0x7ffffffffffffff8
0000000000429034	cmp	x10, x12
0000000000429038	mov	x10, #0x1fffffffffffffff
000000000042903c	csel	x1, x11, x10, lo
0000000000429040	str	x22, [sp, #0x200]
0000000000429044	cbz	x1, 0x429058
0000000000429048	mov	x0, x22
000000000042904c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_10unique_ptrI10ccMoleculeNS_14default_deleteIS3_EEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000429050	ldp	x9, x8, [sp, #0xa8]
0000000000429054	b	0x42905c
0000000000429058	mov	x0, #0x0
000000000042905c	add	x10, x0, x27, lsl #3
0000000000429060	add	x11, x0, x1, lsl #3
0000000000429064	str	x11, [sp, #0x1f8]
0000000000429068	mov	x11, x10
000000000042906c	str	x26, [x11], #0x8
0000000000429070	str	x11, [sp, #0x1f0]
0000000000429074	cmp	x8, x9
0000000000429078	b.eq	0x429094
000000000042907c	ldr	x11, [x8, #-0x8]!
0000000000429080	str	xzr, [x8]
0000000000429084	str	x11, [x10, #-0x8]!
0000000000429088	cmp	x8, x9
000000000042908c	b.ne	0x42907c
0000000000429090	ldr	x11, [sp, #0x1f0]
0000000000429094	ldp	x8, x9, [sp, #0xa8]
0000000000429098	stp	x10, x11, [sp, #0xa8]
000000000042909c	ldr	x10, [sp, #0xb8]
00000000004290a0	ldr	x11, [sp, #0x1f8]
00000000004290a4	str	x11, [sp, #0xb8]
00000000004290a8	stp	x9, x10, [sp, #0x1f0]
00000000004290ac	stp	x8, x8, [sp, #0x1e0]
00000000004290b0	add	x0, sp, #0x1e0
00000000004290b4	bl	__ZNSt3__114__split_bufferINS_10unique_ptrI10ccMoleculeNS_14default_deleteIS2_EEEERNS_9allocatorIS5_EEED2Ev
00000000004290b8	ldr	x8, [x25, #0x10]
00000000004290bc	str	x8, [sp, #0x160]
00000000004290c0	mov	x0, x25
00000000004290c4	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
00000000004290c8	ldr	x2, [x25, #0x68]
00000000004290cc	add	x8, sp, #0x1e0
00000000004290d0	sub	x0, x29, #0x98
00000000004290d4	add	x1, sp, #0x160
00000000004290d8	bl	__ZNSt3__115allocate_sharedB8ue170006I14CdSetSelectionNS_9allocatorIS1_EEJP4PageRK11CDObjectSetI8CDObjectEEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000004290dc	add	x0, sp, #0xd8
00000000004290e0	add	x1, sp, #0x1e0
00000000004290e4	bl	__ZNSt3__16vectorINS_10shared_ptrI14CdSetSelectionEENS_9allocatorIS3_EEE12emplace_backIJS3_EEERS3_DpOT_
00000000004290e8	ldr	x25, [sp, #0x1e8]
00000000004290ec	cbz	x25, 0x429118
00000000004290f0	add	x8, x25, #0x8
00000000004290f4	mov	x9, #-0x1
00000000004290f8	ldaddal	x9, x8, [x8]
00000000004290fc	cbnz	x8, 0x429118
0000000000429100	ldr	x8, [x25]
0000000000429104	ldr	x8, [x8, #0x10]
0000000000429108	mov	x0, x25
000000000042910c	blr	x8
0000000000429110	mov	x0, x25
0000000000429114	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
0000000000429118	ldr	x8, [sp, #0xb0]
000000000042911c	ldur	x0, [x8, #-0x8]
0000000000429120	ldr	x8, [x0]
0000000000429124	ldr	x8, [x8, #0xc0]
0000000000429128	mov	x1, #0x0
000000000042912c	mov	w2, #0x1
0000000000429130	blr	x8
0000000000429134	fmaxnm	d0, d0, d9
0000000000429138	ldp	x9, x8, [sp, #0x98]
000000000042913c	fdiv	d8, d8, d0
0000000000429140	cmp	x9, x8
0000000000429144	b.eq	0x429154
0000000000429148	str	d8, [x9], #0x8
000000000042914c	str	x9, [sp, #0x98]
0000000000429150	b	0x4291d8
0000000000429154	ldr	x0, [sp, #0x90]
0000000000429158	sub	x8, x9, x0
000000000042915c	asr	x25, x8, #3
0000000000429160	add	x10, x25, #0x1
0000000000429164	lsr	x11, x10, #61
0000000000429168	cbnz	x11, 0x429868
000000000042916c	asr	x11, x8, #2
0000000000429170	cmp	x11, x10
0000000000429174	csel	x10, x11, x10, hi
0000000000429178	mov	x11, #0x7ffffffffffffff8
000000000042917c	cmp	x8, x11
0000000000429180	mov	x8, #0x1fffffffffffffff
0000000000429184	csel	x1, x10, x8, lo
0000000000429188	cbz	x1, 0x4291a0
000000000042918c	ldr	x0, [sp, #0x50]
0000000000429190	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000429194	mov	x8, x0
0000000000429198	ldp	x0, x9, [sp, #0x90]
000000000042919c	b	0x4291a4
00000000004291a0	mov	x8, #0x0
00000000004291a4	add	x10, x8, x25, lsl #3
00000000004291a8	mov	x11, x10
00000000004291ac	str	d8, [x11], #0x8
00000000004291b0	cmp	x9, x0
00000000004291b4	b.eq	0x4291c4
00000000004291b8	ldr	d0, [x9, #-0x8]!
00000000004291bc	str	d0, [x10, #-0x8]!
00000000004291c0	b	0x4291b0
00000000004291c4	add	x8, x8, x1, lsl #3
00000000004291c8	stp	x10, x11, [sp, #0x90]
00000000004291cc	str	x8, [sp, #0xa0]
00000000004291d0	cbz	x0, 0x4291d8
00000000004291d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004291d8	ldr	x8, [sp, #0xb0]
00000000004291dc	ldur	x0, [x8, #-0x8]
00000000004291e0	bl	0x573508 ; symbol stub for: __ZN10ccMolecule14CenterAtOriginEv
00000000004291e4	ldr	x8, [sp, #0xb0]
00000000004291e8	ldur	x0, [x8, #-0x8]
00000000004291ec	ldr	x8, [x0]
00000000004291f0	ldr	x8, [x8, #0xa8]
00000000004291f4	fmov	d0, d8
00000000004291f8	blr	x8
00000000004291fc	ldp	x8, x9, [sp, #0xc8]
0000000000429200	cmp	x8, x9
0000000000429204	b.hs	0x42923c
0000000000429208	stp	xzr, xzr, [x8, #0x8]
000000000042920c	str	xzr, [x8]
0000000000429210	ldr	x9, [sp, #0xd8]
0000000000429214	str	x9, [x8]
0000000000429218	ldr	x9, [sp, #0xe0]
000000000042921c	str	x9, [x8, #0x8]
0000000000429220	ldr	x9, [sp, #0xe8]
0000000000429224	str	x9, [x8, #0x10]
0000000000429228	stp	xzr, xzr, [sp, #0xd8]
000000000042922c	str	xzr, [sp, #0xe8]
0000000000429230	add	x8, x8, #0x18
0000000000429234	str	x8, [sp, #0xc8]
0000000000429238	b	0x4292f8
000000000042923c	ldr	x10, [sp, #0xc0]
0000000000429240	sub	x8, x8, x10
0000000000429244	asr	x8, x8, #3
; ... (truncated 512 instructions)
```

### `DocumentLayoutNormalizer::LoadGuideposts(std::__1::vector<DocumentMac*, std::__1::allocator<DocumentMac*>> const&, std::__1::vector<std::__1::vector<std::__1::shared_ptr<CdSetSelection>, std::__1::allocator<std::__1::shared_ptr<CdSetSelection>>>, std::__1::allocator<std::__1::vector<std::__1::shared_ptr<CdSetSelection>, std::__1::allocator<std::__1::shared_ptr<CdSetSelection>>>>>&) const`

- **符号原名**：`__ZNK24DocumentLayoutNormalizer14LoadGuidepostsERKNSt3__16vectorIP11DocumentMacNS0_9allocatorIS3_EEEERNS1_INS1_INS0_10shared_ptrI14CdSetSelectionEENS4_ISB_EEEENS4_ISD_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
0000000000428cc8	stp	x22, x21, [sp, #-0x30]!
0000000000428ccc	stp	x20, x19, [sp, #0x10]
0000000000428cd0	stp	x29, x30, [sp, #0x20]
0000000000428cd4	add	x29, sp, #0x20
0000000000428cd8	mov	x19, x0
0000000000428cdc	mov	x0, x8
0000000000428ce0	ldp	x8, x9, [x2]
0000000000428ce4	subs	x9, x9, x8
0000000000428ce8	b.eq	0x428e00
0000000000428cec	mov	x21, x2
0000000000428cf0	mov	x20, x1
0000000000428cf4	mov	x1, #0x0
0000000000428cf8	mov	x10, #-0x5555555555555556
0000000000428cfc	movk	x10, #0xaaab
0000000000428d00	movk	x10, #0x2aaa, lsl #48
0000000000428d04	smulh	x9, x9, x10
0000000000428d08	asr	x10, x9, #2
0000000000428d0c	add	x9, x10, x9, lsr #63
0000000000428d10	cmp	x9, #0x1
0000000000428d14	csinc	x22, x9, xzr, hi
0000000000428d18	add	x8, x8, #0x8
0000000000428d1c	mov	x9, x22
0000000000428d20	ldp	x11, x10, [x8, #-0x8]
0000000000428d24	sub	x10, x10, x11
0000000000428d28	add	x1, x1, x10, asr #4
0000000000428d2c	add	x8, x8, #0x18
0000000000428d30	subs	x9, x9, #0x1
0000000000428d34	b.ne	0x428d20
0000000000428d38	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
0000000000428d3c	mov	x8, #0x0
0000000000428d40	mov	x9, #0x0
0000000000428d44	ldr	x10, [x21]
0000000000428d48	ldr	x11, [x20]
0000000000428d4c	ldr	x12, [x19, #0x78]!
0000000000428d50	mov	w13, #0x18
0000000000428d54	mov	w14, #0x1
0000000000428d58	ldr	x15, [x0]
0000000000428d5c	madd	x16, x8, x13, x10
0000000000428d60	ldp	x0, x17, [x16]
0000000000428d64	sub	x16, x17, x0
0000000000428d68	asr	x16, x16, #4
0000000000428d6c	cbz	x12, 0x428de0
0000000000428d70	ldr	x1, [x11, x8, lsl #3]
0000000000428d74	mov	x2, x19
0000000000428d78	mov	x3, x12
0000000000428d7c	ldr	x4, [x3, #0x20]
0000000000428d80	add	x5, x3, #0x8
0000000000428d84	cmp	x4, x1
0000000000428d88	csel	x4, x5, x3, lo
0000000000428d8c	csel	x2, x2, x3, lo
0000000000428d90	ldr	x3, [x4]
0000000000428d94	cbnz	x3, 0x428d7c
0000000000428d98	cmp	x2, x19
0000000000428d9c	b.eq	0x428de0
0000000000428da0	ldr	x2, [x2, #0x20]
0000000000428da4	cmp	x2, x1
0000000000428da8	ccmp	x17, x0, #0x4, ls
0000000000428dac	b.eq	0x428de0
0000000000428db0	cmp	x16, #0x1
0000000000428db4	csinc	x17, x16, xzr, hi
0000000000428db8	mov	x0, x9
0000000000428dbc	lsr	x1, x0, #3
0000000000428dc0	and	x1, x1, #0x1ffffffffffffff8
0000000000428dc4	ldr	x2, [x15, x1]
0000000000428dc8	lsl	x3, x14, x0
0000000000428dcc	orr	x2, x2, x3
0000000000428dd0	str	x2, [x15, x1]
0000000000428dd4	add	x0, x0, #0x1
0000000000428dd8	subs	x17, x17, #0x1
0000000000428ddc	b.ne	0x428dbc
0000000000428de0	add	x9, x16, x9
0000000000428de4	add	x8, x8, #0x1
0000000000428de8	cmp	x8, x22
0000000000428dec	b.ne	0x428d5c
0000000000428df0	ldp	x29, x30, [sp, #0x20]
0000000000428df4	ldp	x20, x19, [sp, #0x10]
0000000000428df8	ldp	x22, x21, [sp], #0x30
0000000000428dfc	ret
0000000000428e00	mov	x1, #0x0
0000000000428e04	ldp	x29, x30, [sp, #0x20]
0000000000428e08	ldp	x20, x19, [sp, #0x10]
0000000000428e0c	ldp	x22, x21, [sp], #0x30
0000000000428e10	b	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2Em
```

### `DocumentLayoutNormalizer::DocumentLayoutNormalizer()`

- **符号原名**：`__ZN24DocumentLayoutNormalizerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
0000000000428c44	stp	x22, x21, [sp, #-0x30]!
0000000000428c48	stp	x20, x19, [sp, #0x10]
0000000000428c4c	stp	x29, x30, [sp, #0x20]
0000000000428c50	add	x29, sp, #0x20
0000000000428c54	mov	x20, x0
0000000000428c58	adrp	x8, 639 ; 0x6a7000
0000000000428c5c	add	x8, x8, #0x2a8
0000000000428c60	mov	x19, x0
0000000000428c64	str	x8, [x19], #0x8
0000000000428c68	mov	x0, x19
0000000000428c6c	bl	__ZN11DocSettingsC1Ev
0000000000428c70	mov	x22, x20
0000000000428c74	str	xzr, [x22, #0x78]!
0000000000428c78	mov	x21, x20
0000000000428c7c	str	x22, [x21, #0x70]!
0000000000428c80	str	xzr, [x21, #0x10]
0000000000428c84	bl	__ZN11DocSettings20ApplyDefaultSettingsEv
0000000000428c88	mov	x0, x19
0000000000428c8c	bl	__ZN11DocSettings21ApplyPseudoACS96StyleEv
0000000000428c90	mov	x0, x20
0000000000428c94	ldp	x29, x30, [sp, #0x20]
0000000000428c98	ldp	x20, x19, [sp, #0x10]
0000000000428c9c	ldp	x22, x21, [sp], #0x30
0000000000428ca0	ret
0000000000428ca4	mov	x20, x0
0000000000428ca8	ldr	x1, [x22]
0000000000428cac	mov	x0, x21
0000000000428cb0	bl	__ZNSt3__16__treeIPK11DocumentMacNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000428cb4	mov	x0, x19
0000000000428cb8	bl	__ZN11DocSettingsD1Ev
0000000000428cbc	mov	x0, x20
0000000000428cc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentLayoutNormalizer::SetGuideposts(std::__1::vector<DocumentMac const*, std::__1::allocator<DocumentMac const*>> const&)`

- **符号原名**：`__ZN24DocumentLayoutNormalizer13SetGuidepostsERKNSt3__16vectorIPK11DocumentMacNS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000429a58	stp	x22, x21, [sp, #-0x30]!
0000000000429a5c	stp	x20, x19, [sp, #0x10]
0000000000429a60	stp	x29, x30, [sp, #0x20]
0000000000429a64	add	x29, sp, #0x20
0000000000429a68	mov	x22, x1
0000000000429a6c	mov	x19, x0
0000000000429a70	ldr	x1, [x19, #0x78]!
0000000000429a74	sub	x20, x19, #0x8
0000000000429a78	mov	x0, x20
0000000000429a7c	bl	__ZNSt3__16__treeIPK11DocumentMacNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000429a80	stp	x19, xzr, [x19, #-0x8]
0000000000429a84	str	xzr, [x19, #0x8]
0000000000429a88	ldp	x21, x22, [x22]
0000000000429a8c	cmp	x21, x22
0000000000429a90	b.eq	0x429ab0
0000000000429a94	mov	x0, x20
0000000000429a98	mov	x1, x19
0000000000429a9c	mov	x2, x21
0000000000429aa0	mov	x3, x21
0000000000429aa4	bl	__ZNSt3__16__treeIPK11DocumentMacNS_4lessIS3_EENS_9allocatorIS3_EEE30__emplace_hint_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEENS_21__tree_const_iteratorIS3_SH_lEERKT_DpOT0_
0000000000429aa8	add	x21, x21, #0x8
0000000000429aac	b	0x429a8c
0000000000429ab0	ldp	x29, x30, [sp, #0x20]
0000000000429ab4	ldp	x20, x19, [sp, #0x10]
0000000000429ab8	ldp	x22, x21, [sp], #0x30
0000000000429abc	ret
```

### `DocumentLayoutNormalizer::~DocumentLayoutNormalizer()`

- **符号原名**：`__ZN24DocumentLayoutNormalizerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000429b24	sub	sp, sp, #0x30
0000000000429b28	stp	x20, x19, [sp, #0x10]
0000000000429b2c	stp	x29, x30, [sp, #0x20]
0000000000429b30	add	x29, sp, #0x20
0000000000429b34	mov	x19, x0
0000000000429b38	adrp	x8, 638 ; 0x6a7000
0000000000429b3c	add	x8, x8, #0x2a8
0000000000429b40	str	x8, [x0], #0x70
0000000000429b44	ldr	x1, [x19, #0x78]
0000000000429b48	bl	__ZNSt3__16__treeIPK11DocumentMacNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000429b4c	add	x20, x19, #0x8
0000000000429b50	add	x8, x19, #0x50
0000000000429b54	str	x8, [sp, #0x8]
0000000000429b58	add	x0, sp, #0x8
0000000000429b5c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000429b60	add	x0, x19, #0x38
0000000000429b64	ldr	x1, [x19, #0x40]
0000000000429b68	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000429b6c	mov	x0, x20
0000000000429b70	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
0000000000429b74	mov	x0, x19
0000000000429b78	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000429b7c	ldp	x29, x30, [sp, #0x20]
0000000000429b80	ldp	x20, x19, [sp, #0x10]
0000000000429b84	add	sp, sp, #0x30
0000000000429b88	ret
```

### `DocumentLayoutNormalizer::~DocumentLayoutNormalizer()`

- **符号原名**：`__ZN24DocumentLayoutNormalizerD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000429ac0	sub	sp, sp, #0x30
0000000000429ac4	stp	x20, x19, [sp, #0x10]
0000000000429ac8	stp	x29, x30, [sp, #0x20]
0000000000429acc	add	x29, sp, #0x20
0000000000429ad0	mov	x19, x0
0000000000429ad4	adrp	x8, 638 ; 0x6a7000
0000000000429ad8	add	x8, x8, #0x2a8
0000000000429adc	str	x8, [x0], #0x70
0000000000429ae0	ldr	x1, [x19, #0x78]
0000000000429ae4	bl	__ZNSt3__16__treeIPK11DocumentMacNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000429ae8	add	x20, x19, #0x8
0000000000429aec	add	x8, x19, #0x50
0000000000429af0	str	x8, [sp, #0x8]
0000000000429af4	add	x0, sp, #0x8
0000000000429af8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000429afc	add	x0, x19, #0x38
0000000000429b00	ldr	x1, [x19, #0x40]
0000000000429b04	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000429b08	mov	x0, x20
0000000000429b0c	bl	__ZNSt3__110shared_ptrI10CwPrintMacED2B8ue170006Ev
0000000000429b10	mov	x0, x19
0000000000429b14	ldp	x29, x30, [sp, #0x20]
0000000000429b18	ldp	x20, x19, [sp, #0x10]
0000000000429b1c	add	sp, sp, #0x30
0000000000429b20	ret
```

### `DocumentLayoutNormalizer::IsGuidepost(DocumentMac const*) const`

- **符号原名**：`__ZNK24DocumentLayoutNormalizer11IsGuidepostEPK11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000428e14	ldr	x9, [x0, #0x78]!
0000000000428e18	cbz	x9, 0x428e50
0000000000428e1c	mov	x8, x0
0000000000428e20	ldr	x10, [x9, #0x20]
0000000000428e24	add	x11, x9, #0x8
0000000000428e28	cmp	x10, x1
0000000000428e2c	csel	x10, x11, x9, lo
0000000000428e30	csel	x8, x8, x9, lo
0000000000428e34	ldr	x9, [x10]
0000000000428e38	cbnz	x9, 0x428e20
0000000000428e3c	cmp	x8, x0
0000000000428e40	b.eq	0x428e50
0000000000428e44	ldr	x9, [x8, #0x20]
0000000000428e48	cmp	x9, x1
0000000000428e4c	b.ls	0x428e54
0000000000428e50	mov	x8, x0
0000000000428e54	cmp	x8, x0
0000000000428e58	cset	w0, ne
0000000000428e5c	ret
```

