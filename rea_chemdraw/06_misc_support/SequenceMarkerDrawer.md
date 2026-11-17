# 类反汇编规范：`SequenceMarkerDrawer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SequenceMarkerDrawer::SequenceMarkerDrawer(DocumentBase&)` | 117 | Complex |
| `SequenceMarkerDrawer::OnTickEvent()` | 18 | Medium |
| `SequenceMarkerDrawer::SequenceMarkerDrawer(DocumentBase&)` | 1 | Trivial/Inline |
| `SequenceMarkerDrawer::GetHighlightedObject() const` | 3 | Trivial/Inline |
| `SequenceMarkerDrawer::GetInsertionMarkerBounds() const` | 486 | Complex |
| `SequenceMarkerDrawer::GetNewSequenceMarkerBounds() const` | 103 | Complex |
| `SequenceMarkerDrawer::DrawMarker(CwPortBase&)` | 73 | Complex |
| `SequenceMarkerDrawer::StopBlinking()` | 3 | Trivial/Inline |
| `SequenceMarkerDrawer::StartBlinking()` | 8 | Medium |
| `SequenceMarkerDrawer::DrawMarkerForNewSequence(CwPortBase&)` | 92 | Complex |
| `SequenceMarkerDrawer::DrawReplacementMarker(CwPortBase&)` | 111 | Complex |
| `SequenceMarkerDrawer::DrawInsertionMarker(CwPortBase&)` | 121 | Complex |
| `SequenceMarkerDrawer::Invalidate()` | 29 | Medium |
| `SequenceMarkerDrawer::GetInvalidationBounds() const` | 80 | Complex |
| `SequenceMarkerDrawer::GetReplacementMarkerInvalidationBounds() const` | 60 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SequenceMarkerDrawer::GetInsertionMarkerBounds() const`

- **符号原名**：`__ZNK20SequenceMarkerDrawer24GetInsertionMarkerBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：486 行

```asm
00000000001fe2dc	sub	sp, sp, #0x170
00000000001fe2e0	stp	d15, d14, [sp, #0xe0]
00000000001fe2e4	stp	d13, d12, [sp, #0xf0]
00000000001fe2e8	stp	d11, d10, [sp, #0x100]
00000000001fe2ec	stp	d9, d8, [sp, #0x110]
00000000001fe2f0	stp	x28, x27, [sp, #0x120]
00000000001fe2f4	stp	x24, x23, [sp, #0x130]
00000000001fe2f8	stp	x22, x21, [sp, #0x140]
00000000001fe2fc	stp	x20, x19, [sp, #0x150]
00000000001fe300	stp	x29, x30, [sp, #0x160]
00000000001fe304	add	x29, sp, #0x160
00000000001fe308	mov	x20, x0
00000000001fe30c	mov	x19, x8
00000000001fe310	adrp	x8, 1148 ; 0x67a000
00000000001fe314	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001fe318	ldr	x8, [x8]
00000000001fe31c	stur	x8, [x29, #-0x88]
00000000001fe320	ldr	x8, [x0]
00000000001fe324	ldr	x0, [x8, #0x260]
00000000001fe328	bl	__ZNK15SequenceHandler24GetActiveSequenceResidueEv
00000000001fe32c	cbz	x0, 0x1fe97c
00000000001fe330	mov	x21, x0
00000000001fe334	add	x8, sp, #0x28
00000000001fe338	bl	__ZNK6CDAtom30GetMonomerInsertionCaretBoundsEv
00000000001fe33c	ldr	d9, [sp, #0x28]
00000000001fe340	ldr	d8, [sp, #0x38]
00000000001fe344	mov	x0, x21
00000000001fe348	bl	__ZNK6CDAtom10IsTerminusEv
00000000001fe34c	cbz	w0, 0x1fe3c0
00000000001fe350	mov	x0, x21
00000000001fe354	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000001fe358	ldr	x8, [x0]
00000000001fe35c	ldr	x8, [x8]
00000000001fe360	ldr	x8, [x8, #0xf0]
00000000001fe364	cmp	x8, x21
00000000001fe368	b.ne	0x1fe3c0
00000000001fe36c	mov	x0, x21
00000000001fe370	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000001fe374	ldr	x8, [x0]
00000000001fe378	ldr	x8, [x8]
00000000001fe37c	ldr	x0, [x8, #0xf8]
00000000001fe380	add	x8, sp, #0x78
00000000001fe384	bl	__ZNK6CDAtom30GetMonomerInsertionCaretBoundsEv
00000000001fe388	ldr	d8, [sp, #0x78]
00000000001fe38c	ldr	d10, [sp, #0x88]
00000000001fe390	ldr	x8, [x21]
00000000001fe394	ldr	x9, [x8, #0x1f8]
00000000001fe398	add	x8, sp, #0x78
00000000001fe39c	mov	x0, x21
00000000001fe3a0	blr	x9
00000000001fe3a4	fadd	d0, d8, d10
00000000001fe3a8	fmov	d1, #-0.50000000
00000000001fe3ac	fmul	d0, d0, d1
00000000001fe3b0	ldr	d1, [sp, #0x80]
00000000001fe3b4	fadd	d0, d1, d0
00000000001fe3b8	fadd	d9, d8, d0
00000000001fe3bc	fadd	d8, d10, d0
00000000001fe3c0	ldr	d11, [sp, #0x30]
00000000001fe3c4	mov	x8, #0x404e000000000000
00000000001fe3c8	fmov	d0, x8
00000000001fe3cc	fadd	d10, d11, d0
00000000001fe3d0	stp	xzr, xzr, [sp, #0x10]
00000000001fe3d4	str	xzr, [sp, #0x20]
00000000001fe3d8	ldr	x8, [x20]
00000000001fe3dc	ldr	x0, [x8, #0x260]
00000000001fe3e0	bl	__ZNK15SequenceHandler13GetActiveBondEv
00000000001fe3e4	cbz	x0, 0x1fe5e8
00000000001fe3e8	mov	x22, x0
00000000001fe3ec	add	x24, x0, #0x350
00000000001fe3f0	ldrb	w8, [x0, #0x368]
00000000001fe3f4	cbnz	w8, 0x1fe400
00000000001fe3f8	mov	x0, x24
00000000001fe3fc	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000001fe400	ldr	x8, [x22, #0x350]
00000000001fe404	ldr	x9, [x22, #0x358]
00000000001fe408	cmp	x8, x9
00000000001fe40c	b.eq	0x1fe5e8
00000000001fe410	ldr	x8, [x20]
00000000001fe414	ldr	x0, [x8, #0x260]
00000000001fe418	bl	__ZNK15SequenceHandler24GetActiveSequenceResidueEv
00000000001fe41c	mov	x23, x0
00000000001fe420	ldrb	w8, [x22, #0x368]
00000000001fe424	cbnz	w8, 0x1fe430
00000000001fe428	mov	x0, x24
00000000001fe42c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000001fe430	ldr	x8, [x24]
00000000001fe434	stp	xzr, xzr, [sp, #0x68]
00000000001fe438	str	xzr, [sp, #0x60]
00000000001fe43c	ldp	x1, x2, [x8, #0x40]
00000000001fe440	sub	x8, x2, x1
00000000001fe444	asr	x8, x8, #3
00000000001fe448	mov	x24, #-0x5555555555555556
00000000001fe44c	movk	x24, #0xaaab
00000000001fe450	mul	x3, x8, x24
00000000001fe454	add	x0, sp, #0x60
00000000001fe458	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000001fe45c	ldp	x9, x8, [sp, #0x60]
00000000001fe460	sub	x8, x8, x9
00000000001fe464	asr	x8, x8, #3
00000000001fe468	mul	x8, x8, x24
00000000001fe46c	and	x9, x8, #0xfffffffffffffffe
00000000001fe470	cmp	x9, #0x4
00000000001fe474	b.eq	0x1fe560
00000000001fe478	ldr	w9, [x22, #0x10c]
00000000001fe47c	ldrb	w10, [x22, #0x108]
00000000001fe480	cmp	w9, #0x1
00000000001fe484	ccmp	w10, #0x9, #0x0, eq
00000000001fe488	b.eq	0x1fe560
00000000001fe48c	movi	d14, #0000000000000000
00000000001fe490	cmp	x8, #0x2
00000000001fe494	b.lo	0x1fe8a0
00000000001fe498	mov	x0, x22
00000000001fe49c	bl	__ZNK6CDBond22HasBridgedConnectivityEv
00000000001fe4a0	cbz	w0, 0x1fe4f0
00000000001fe4a4	ldr	x0, [x22, #0xf0]
00000000001fe4a8	bl	__ZNK6CDAtom19IsChemOrBlobMonomerEv
00000000001fe4ac	tbnz	w0, #0x0, 0x1fe4f0
00000000001fe4b0	ldr	x0, [x22, #0xf8]
00000000001fe4b4	bl	__ZNK6CDAtom19IsChemOrBlobMonomerEv
00000000001fe4b8	tbnz	w0, #0x0, 0x1fe4f0
00000000001fe4bc	ldr	x0, [x22, #0xf0]
00000000001fe4c0	bl	__ZNK6CDAtom12IsRNAMonomerEv
00000000001fe4c4	tbnz	w0, #0x0, 0x1fe4f0
00000000001fe4c8	ldr	x0, [x22, #0xf8]
00000000001fe4cc	bl	__ZNK6CDAtom12IsRNAMonomerEv
00000000001fe4d0	movi	d12, #0000000000000000
00000000001fe4d4	movi	d15, #0000000000000000
00000000001fe4d8	movi	d13, #0000000000000000
00000000001fe4dc	movi	d0, #0000000000000000
00000000001fe4e0	str	d0, [sp]
00000000001fe4e4	movi	d0, #0000000000000000
00000000001fe4e8	str	d0, [sp, #0x8]
00000000001fe4ec	cbz	w0, 0x1fe598
00000000001fe4f0	ldr	x8, [x23]
00000000001fe4f4	ldr	x9, [x8, #0x1f8]
00000000001fe4f8	add	x8, sp, #0x48
00000000001fe4fc	mov	x0, x23
00000000001fe500	blr	x9
00000000001fe504	ldp	x8, x1, [sp, #0x60]
00000000001fe508	ldr	d1, [x8, #0x8]
00000000001fe50c	ldur	d12, [x1, #-0x10]
00000000001fe510	ldr	d0, [sp, #0x50]
00000000001fe514	str	d1, [sp]
00000000001fe518	fabd	d1, d0, d1
00000000001fe51c	fabd	d0, d0, d12
00000000001fe520	fcmp	d1, d0
00000000001fe524	b.pl	0x1fe8c0
00000000001fe528	ldr	d0, [x8]
00000000001fe52c	str	d0, [sp, #0x8]
00000000001fe530	ldr	d13, [x8, #0x10]
00000000001fe534	add	x9, x8, #0x18
00000000001fe538	mov	x10, x8
00000000001fe53c	cmp	x9, x1
00000000001fe540	b.eq	0x1fe8e4
00000000001fe544	ldr	q0, [x9]
00000000001fe548	stur	q0, [x9, #-0x18]
00000000001fe54c	ldr	d0, [x9, #0x10]
00000000001fe550	stur	d0, [x9, #-0x8]
00000000001fe554	add	x9, x9, #0x18
00000000001fe558	add	x10, x10, #0x18
00000000001fe55c	b	0x1fe53c
00000000001fe560	ldrb	w8, [x22, #0x208]
00000000001fe564	cbnz	w8, 0x1fe570
00000000001fe568	add	x0, x22, #0x1f0
00000000001fe56c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000001fe570	ldr	d1, [x22, #0x1f0]
00000000001fe574	ldp	d0, d13, [x22, #0x1f8]
00000000001fe578	stp	d0, d1, [sp]
00000000001fe57c	ldrb	w8, [x22, #0x268]
00000000001fe580	cbnz	w8, 0x1fe58c
00000000001fe584	add	x0, x22, #0x250
00000000001fe588	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000001fe58c	ldr	d15, [x22, #0x250]
00000000001fe590	ldr	d12, [x22, #0x258]
00000000001fe594	ldr	d14, [x22, #0x260]
00000000001fe598	ldr	x0, [sp, #0x60]
00000000001fe59c	cbz	x0, 0x1fe5a8
00000000001fe5a0	str	x0, [sp, #0x68]
00000000001fe5a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001fe5a8	stp	d15, d12, [sp, #0x10]
00000000001fe5ac	ldr	d0, [sp, #0x8]
00000000001fe5b0	fcmp	d0, #0.0
00000000001fe5b4	str	d14, [sp, #0x20]
00000000001fe5b8	b.ne	0x1fe5d0
00000000001fe5bc	ldr	d0, [sp]
00000000001fe5c0	fcmp	d0, #0.0
00000000001fe5c4	b.ne	0x1fe5d0
00000000001fe5c8	fcmp	d13, #0.0
00000000001fe5cc	b.eq	0x1fe5e8
00000000001fe5d0	fcmp	d15, #0.0
00000000001fe5d4	b.ne	0x1fe66c
00000000001fe5d8	fcmp	d12, #0.0
00000000001fe5dc	b.ne	0x1fe66c
00000000001fe5e0	fcmp	d14, #0.0
00000000001fe5e4	b.ne	0x1fe66c
00000000001fe5e8	ldr	x0, [x20]
00000000001fe5ec	bl	__ZN12DocumentBase11GetMainPageEv
00000000001fe5f0	ldr	x8, [x0, #0x2b0]
00000000001fe5f4	ldr	d0, [x8, #0x8]
00000000001fe5f8	fadd	d0, d0, d0
00000000001fe5fc	fadd	d1, d11, d0
00000000001fe600	movi	d2, #0000000000000000
00000000001fe604	fadd	d3, d9, d2
00000000001fe608	fadd	d0, d10, d0
00000000001fe60c	fadd	d2, d8, d2
00000000001fe610	stp	d3, d1, [x19]
00000000001fe614	stp	d2, d0, [x19, #0x10]
00000000001fe618	mov	w8, #0x1
00000000001fe61c	strb	w8, [x19, #0x20]
00000000001fe620	strb	wzr, [x19, #0x28]
00000000001fe624	strb	wzr, [x19, #0x40]
00000000001fe628	ldur	x8, [x29, #-0x88]
00000000001fe62c	adrp	x9, 1148 ; 0x67a000
00000000001fe630	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001fe634	ldr	x9, [x9]
00000000001fe638	cmp	x9, x8
00000000001fe63c	b.ne	0x1fe9e0
00000000001fe640	ldp	x29, x30, [sp, #0x160]
00000000001fe644	ldp	x20, x19, [sp, #0x150]
00000000001fe648	ldp	x22, x21, [sp, #0x140]
00000000001fe64c	ldp	x24, x23, [sp, #0x130]
00000000001fe650	ldp	x28, x27, [sp, #0x120]
00000000001fe654	ldp	d9, d8, [sp, #0x110]
00000000001fe658	ldp	d11, d10, [sp, #0x100]
00000000001fe65c	ldp	d13, d12, [sp, #0xf0]
00000000001fe660	ldp	d15, d14, [sp, #0xe0]
00000000001fe664	add	sp, sp, #0x170
00000000001fe668	ret
00000000001fe66c	ldrb	w8, [x22, #0x128]
00000000001fe670	cbz	w8, 0x1fe6e8
00000000001fe674	ldr	x0, [x22, #0xf8]
00000000001fe678	ldr	x8, [x0]
00000000001fe67c	ldr	x9, [x8, #0x1f8]
00000000001fe680	add	x8, sp, #0x78
00000000001fe684	blr	x9
00000000001fe688	ldr	d0, [sp, #0x78]
00000000001fe68c	fcmp	d0, d15
00000000001fe690	b.ne	0x1fe6ac
00000000001fe694	ldr	d0, [sp, #0x80]
00000000001fe698	fcmp	d0, d12
00000000001fe69c	b.ne	0x1fe6ac
00000000001fe6a0	ldr	d0, [sp, #0x88]
00000000001fe6a4	fcmp	d0, d14
00000000001fe6a8	b.eq	0x1fe6e8
00000000001fe6ac	ldr	x8, [x22, #0xf0]
00000000001fe6b0	cmp	x8, x21
00000000001fe6b4	b.eq	0x1fe6c4
00000000001fe6b8	ldr	x8, [x22, #0xf8]
00000000001fe6bc	cmp	x8, x21
00000000001fe6c0	b.ne	0x1fe6e8
; ... (truncated 236 instructions)
```

### `SequenceMarkerDrawer::DrawInsertionMarker(CwPortBase&)`

- **符号原名**：`__ZN20SequenceMarkerDrawer19DrawInsertionMarkerER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
00000000001ff08c	stp	x28, x27, [sp, #-0x30]!
00000000001ff090	stp	x20, x19, [sp, #0x10]
00000000001ff094	stp	x29, x30, [sp, #0x20]
00000000001ff098	add	x29, sp, #0x20
00000000001ff09c	sub	sp, sp, #0x360
00000000001ff0a0	mov	x20, x1
00000000001ff0a4	mov	x19, x0
00000000001ff0a8	ldr	x0, [x0]
00000000001ff0ac	bl	__ZN12DocumentBase11GetMainPageEv
00000000001ff0b0	mov	x1, x0
00000000001ff0b4	sub	x0, x29, #0x80
00000000001ff0b8	mov	x2, x20
00000000001ff0bc	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
00000000001ff0c0	adrp	x8, 1194 ; 0x6a9000
00000000001ff0c4	add	x8, x8, #0xd08
00000000001ff0c8	add	x8, x8, #0x10
00000000001ff0cc	stur	x8, [x29, #-0x80]
00000000001ff0d0	add	x0, sp, #0x218
00000000001ff0d4	mov	w1, #0xa
00000000001ff0d8	bl	__ZN16GraphicPrimitiveC1ENS_18PrimitiveOperationE
00000000001ff0dc	sub	x0, x29, #0x80
00000000001ff0e0	add	x1, sp, #0x218
00000000001ff0e4	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001ff0e8	adrp	x1, 913 ; 0x590000
00000000001ff0ec	add	x1, x1, #0xbde
00000000001ff0f0	mov	x0, sp
00000000001ff0f4	bl	__ZN7CDColorC1ERK8RGBColor
00000000001ff0f8	add	x0, sp, #0x130
00000000001ff0fc	mov	x1, sp
00000000001ff100	mov	w2, #0x5
00000000001ff104	bl	__ZN16GraphicPrimitiveC1ERK7CDColorNS_18PrimitiveOperationE
00000000001ff108	sub	x0, x29, #0x80
00000000001ff10c	add	x1, sp, #0x130
00000000001ff110	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001ff114	add	x20, sp, #0xe8
00000000001ff118	add	x8, sp, #0xe8
00000000001ff11c	mov	x0, x19
00000000001ff120	bl	__ZNK20SequenceMarkerDrawer24GetInsertionMarkerBoundsEv
00000000001ff124	ldrb	w8, [sp, #0x128]
00000000001ff128	cbz	w8, 0x1ff158
00000000001ff12c	add	x1, x20, #0x28
00000000001ff130	mov	x0, sp
00000000001ff134	mov	w2, #0x1
00000000001ff138	mov	w3, #0x1
00000000001ff13c	mov	w4, #0x3
00000000001ff140	mov	w5, #0x1
00000000001ff144	bl	__ZN16GraphicPrimitiveC1ERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEb
00000000001ff148	sub	x0, x29, #0x80
00000000001ff14c	mov	x1, sp
00000000001ff150	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001ff154	b	0x1ff188
00000000001ff158	ldrb	w8, [sp, #0x108]
00000000001ff15c	cbz	w8, 0x1ff190
00000000001ff160	mov	x0, sp
00000000001ff164	add	x1, sp, #0xe8
00000000001ff168	movi	d0, #0000000000000000
00000000001ff16c	mov	w2, #0x1
00000000001ff170	mov	w3, #0x1
00000000001ff174	mov	w4, #0x0
00000000001ff178	bl	__ZN16GraphicPrimitiveC1ERKN2cs12RectTemplateIdEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEd
00000000001ff17c	sub	x0, x29, #0x80
00000000001ff180	mov	x1, sp
00000000001ff184	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001ff188	mov	x0, sp
00000000001ff18c	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff190	mov	x0, sp
00000000001ff194	mov	w1, #0xb
00000000001ff198	bl	__ZN16GraphicPrimitiveC1ENS_18PrimitiveOperationE
00000000001ff19c	sub	x0, x29, #0x80
00000000001ff1a0	mov	x1, sp
00000000001ff1a4	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001ff1a8	mov	x0, sp
00000000001ff1ac	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff1b0	ldrb	w8, [sp, #0x128]
00000000001ff1b4	cbz	w8, 0x1ff1c8
00000000001ff1b8	ldr	x0, [sp, #0x110]
00000000001ff1bc	cbz	x0, 0x1ff1c8
00000000001ff1c0	str	x0, [sp, #0x118]
00000000001ff1c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ff1c8	add	x0, sp, #0x130
00000000001ff1cc	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff1d0	add	x0, sp, #0x218
00000000001ff1d4	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff1d8	sub	x0, x29, #0x80
00000000001ff1dc	bl	__ZN17ObjectHighlighterD2Ev
00000000001ff1e0	add	sp, sp, #0x360
00000000001ff1e4	ldp	x29, x30, [sp, #0x20]
00000000001ff1e8	ldp	x20, x19, [sp, #0x10]
00000000001ff1ec	ldp	x28, x27, [sp], #0x30
00000000001ff1f0	ret
00000000001ff1f4	b	0x1ff204
00000000001ff1f8	b	0x1ff214
00000000001ff1fc	b	0x1ff204
00000000001ff200	b	0x1ff214
00000000001ff204	mov	x19, x0
00000000001ff208	mov	x0, sp
00000000001ff20c	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff210	b	0x1ff218
00000000001ff214	mov	x19, x0
00000000001ff218	ldrb	w8, [sp, #0x128]
00000000001ff21c	cbz	w8, 0x1ff23c
00000000001ff220	ldr	x0, [sp, #0x110]
00000000001ff224	cbz	x0, 0x1ff23c
00000000001ff228	str	x0, [sp, #0x118]
00000000001ff22c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ff230	b	0x1ff23c
00000000001ff234	b	0x1ff238
00000000001ff238	mov	x19, x0
00000000001ff23c	add	x0, sp, #0x130
00000000001ff240	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff244	b	0x1ff258
00000000001ff248	b	0x1ff254
00000000001ff24c	mov	x19, x0
00000000001ff250	b	0x1ff260
00000000001ff254	mov	x19, x0
00000000001ff258	add	x0, sp, #0x218
00000000001ff25c	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff260	sub	x0, x29, #0x80
00000000001ff264	bl	__ZN17ObjectHighlighterD2Ev
00000000001ff268	mov	x0, x19
00000000001ff26c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceMarkerDrawer::SequenceMarkerDrawer(DocumentBase&)`

- **符号原名**：`__ZN20SequenceMarkerDrawerC2ER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000001fe030	sub	sp, sp, #0xb0
00000000001fe034	stp	x24, x23, [sp, #0x70]
00000000001fe038	stp	x22, x21, [sp, #0x80]
00000000001fe03c	stp	x20, x19, [sp, #0x90]
00000000001fe040	stp	x29, x30, [sp, #0xa0]
00000000001fe044	add	x29, sp, #0xa0
00000000001fe048	mov	x20, x0
00000000001fe04c	adrp	x8, 1148 ; 0x67a000
00000000001fe050	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001fe054	ldr	x8, [x8]
00000000001fe058	stur	x8, [x29, #-0x38]
00000000001fe05c	str	x1, [x0]
00000000001fe060	add	x19, x0, #0x8
00000000001fe064	mov	w0, #0x20
00000000001fe068	bl	0x5759bc ; symbol stub for: __Znwm
00000000001fe06c	adrp	x8, 1173 ; 0x693000
00000000001fe070	add	x8, x8, #0x328
00000000001fe074	adrp	x9, 0 ; 0x1fe000
00000000001fe078	add	x9, x9, #0x204
00000000001fe07c	add	x8, x8, #0x10
00000000001fe080	stp	x8, x9, [x0]
00000000001fe084	stp	xzr, x20, [x0, #0x10]
00000000001fe088	str	x0, [sp, #0x48]
00000000001fe08c	add	x21, sp, #0x30
00000000001fe090	add	x1, sp, #0x30
00000000001fe094	mov	x0, x19
00000000001fe098	bl	__ZN11DelayedTaskC1ERKNSt3__18functionIFvvEEE
00000000001fe09c	ldr	x0, [sp, #0x48]
00000000001fe0a0	cmp	x0, x21
00000000001fe0a4	b.eq	0x1fe0b4
00000000001fe0a8	cbz	x0, 0x1fe0c8
00000000001fe0ac	mov	w8, #0x5
00000000001fe0b0	b	0x1fe0bc
00000000001fe0b4	mov	w8, #0x4
00000000001fe0b8	add	x0, sp, #0x30
00000000001fe0bc	ldr	x9, [x0]
00000000001fe0c0	ldr	x8, [x9, x8, lsl #3]
00000000001fe0c4	blr	x8
00000000001fe0c8	mov	w8, #0x100
00000000001fe0cc	strh	w8, [x20, #0x30]
00000000001fe0d0	mov	x21, x20
00000000001fe0d4	str	xzr, [x21, #0x38]!
00000000001fe0d8	str	xzr, [x20, #0x40]
00000000001fe0dc	ldr	x23, [x20]
00000000001fe0e0	add	x24, sp, #0x30
00000000001fe0e4	add	x22, x24, #0x18
00000000001fe0e8	movi.2d	v0, #0000000000000000
00000000001fe0ec	stp	q0, q0, [sp, #0x30]
00000000001fe0f0	adrp	x8, 1173 ; 0x693000
00000000001fe0f4	add	x8, x8, #0x3a8
00000000001fe0f8	orr	x8, x8, #0x1
00000000001fe0fc	stp	x8, x20, [sp, #0x10]
00000000001fe100	add	x0, sp, #0x10
00000000001fe104	mov	x1, x22
00000000001fe108	bl	__ZN5boost10function_nIvJR10CwPortBasePKN2cs12RectTemplateIdEEEE4swapERS8_
00000000001fe10c	add	x0, sp, #0x10
00000000001fe110	bl	__ZN5boost10function_nIvJR10CwPortBasePKN2cs12RectTemplateIdEEEED2Ev
00000000001fe114	add	x24, sp, #0x30
00000000001fe118	mov	x8, sp
00000000001fe11c	add	x1, sp, #0x30
00000000001fe120	mov	x0, x23
00000000001fe124	bl	__ZN12DocumentBase24ConnectDrawOverlaySignalERKN5boost8signals24slotIFvR10CwPortBasePKN2cs12RectTemplateIdEEENS0_8functionISA_EEEE
00000000001fe128	mov	x1, sp
00000000001fe12c	mov	x0, x21
00000000001fe130	bl	__ZN5boost8signals217scoped_connectionaSEOS1_
00000000001fe134	mov	x0, sp
00000000001fe138	bl	__ZN5boost8signals217scoped_connectionD2Ev
00000000001fe13c	mov	x0, x22
00000000001fe140	bl	__ZN5boost10function_nIvJR10CwPortBasePKN2cs12RectTemplateIdEEEED2Ev
00000000001fe144	str	x24, [sp, #0x10]
00000000001fe148	add	x0, sp, #0x10
00000000001fe14c	bl	__ZNSt3__16vectorIN5boost7variantINS1_8weak_ptrINS1_8signals26detail17trackable_pointeeEEEJNS3_IvEENS5_21foreign_void_weak_ptrEEEENS_9allocatorISA_EEE16__destroy_vectorclB8ue170006Ev
00000000001fe150	ldur	x8, [x29, #-0x38]
00000000001fe154	adrp	x9, 1148 ; 0x67a000
00000000001fe158	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001fe15c	ldr	x9, [x9]
00000000001fe160	cmp	x9, x8
00000000001fe164	b.ne	0x1fe184
00000000001fe168	mov	x0, x20
00000000001fe16c	ldp	x29, x30, [sp, #0xa0]
00000000001fe170	ldp	x20, x19, [sp, #0x90]
00000000001fe174	ldp	x22, x21, [sp, #0x80]
00000000001fe178	ldp	x24, x23, [sp, #0x70]
00000000001fe17c	add	sp, sp, #0xb0
00000000001fe180	ret
00000000001fe184	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001fe188	mov	x20, x0
00000000001fe18c	add	x0, sp, #0x30
00000000001fe190	bl	__ZN5boost8signals24slotIFvR10CwPortBasePKN2cs12RectTemplateIdEEENS_8functionIS9_EEED1Ev
00000000001fe194	b	0x1fe1b8
00000000001fe198	mov	x20, x0
00000000001fe19c	add	x0, sp, #0x10
00000000001fe1a0	bl	__ZN5boost10function_nIvJR10CwPortBasePKN2cs12RectTemplateIdEEEED2Ev
00000000001fe1a4	mov	x0, x22
00000000001fe1a8	bl	__ZN5boost10function_nIvJR10CwPortBasePKN2cs12RectTemplateIdEEEED2Ev
00000000001fe1ac	str	x24, [sp, #0x10]
00000000001fe1b0	add	x0, sp, #0x10
00000000001fe1b4	bl	__ZNSt3__16vectorIN5boost7variantINS1_8weak_ptrINS1_8signals26detail17trackable_pointeeEEEJNS3_IvEENS5_21foreign_void_weak_ptrEEEENS_9allocatorISA_EEE16__destroy_vectorclB8ue170006Ev
00000000001fe1b8	mov	x0, x21
00000000001fe1bc	bl	__ZN5boost8signals217scoped_connectionD2Ev
00000000001fe1c0	mov	x0, x19
00000000001fe1c4	bl	__ZN11DelayedTaskD1Ev
00000000001fe1c8	b	0x1fe1fc
00000000001fe1cc	mov	x20, x0
00000000001fe1d0	ldr	x0, [sp, #0x48]
00000000001fe1d4	cmp	x0, x21
00000000001fe1d8	b.ne	0x1fe1e8
00000000001fe1dc	mov	w8, #0x4
00000000001fe1e0	add	x0, sp, #0x30
00000000001fe1e4	b	0x1fe1f0
00000000001fe1e8	cbz	x0, 0x1fe1fc
00000000001fe1ec	mov	w8, #0x5
00000000001fe1f0	ldr	x9, [x0]
00000000001fe1f4	ldr	x8, [x9, x8, lsl #3]
00000000001fe1f8	blr	x8
00000000001fe1fc	mov	x0, x20
00000000001fe200	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceMarkerDrawer::DrawReplacementMarker(CwPortBase&)`

- **符号原名**：`__ZN20SequenceMarkerDrawer21DrawReplacementMarkerER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
00000000001feed0	stp	x28, x27, [sp, #-0x30]!
00000000001feed4	stp	x20, x19, [sp, #0x10]
00000000001feed8	stp	x29, x30, [sp, #0x20]
00000000001feedc	add	x29, sp, #0x20
00000000001feee0	sub	sp, sp, #0x340
00000000001feee4	mov	x20, x1
00000000001feee8	mov	x19, x0
00000000001feeec	ldr	x0, [x0]
00000000001feef0	bl	__ZN12DocumentBase11GetMainPageEv
00000000001feef4	mov	x1, x0
00000000001feef8	sub	x0, x29, #0x80
00000000001feefc	mov	x2, x20
00000000001fef00	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
00000000001fef04	adrp	x8, 1195 ; 0x6a9000
00000000001fef08	add	x8, x8, #0xd08
00000000001fef0c	add	x8, x8, #0x10
00000000001fef10	stur	x8, [x29, #-0x80]
00000000001fef14	add	x0, sp, #0x1f8
00000000001fef18	mov	w1, #0xa
00000000001fef1c	bl	__ZN16GraphicPrimitiveC1ENS_18PrimitiveOperationE
00000000001fef20	sub	x0, x29, #0x80
00000000001fef24	add	x1, sp, #0x1f8
00000000001fef28	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001fef2c	adrp	x1, 914 ; 0x590000
00000000001fef30	add	x1, x1, #0xbde
00000000001fef34	add	x0, sp, #0x8
00000000001fef38	bl	__ZN7CDColorC1ERK8RGBColor
00000000001fef3c	add	x0, sp, #0x110
00000000001fef40	add	x1, sp, #0x8
00000000001fef44	mov	w2, #0x6
00000000001fef48	bl	__ZN16GraphicPrimitiveC1ERK7CDColorNS_18PrimitiveOperationE
00000000001fef4c	sub	x0, x29, #0x80
00000000001fef50	add	x1, sp, #0x110
00000000001fef54	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001fef58	ldr	x8, [x19]
00000000001fef5c	ldr	x8, [x8, #0x260]
00000000001fef60	ldr	x20, [x8, #0x10]
00000000001fef64	add	x19, x8, #0x18
00000000001fef68	cmp	x20, x19
00000000001fef6c	b.eq	0x1fefe8
00000000001fef70	ldr	x0, [x20, #0x20]
00000000001fef74	add	x8, sp, #0xf0
00000000001fef78	bl	__ZN12_GLOBAL__N_133GetReplacementMarkerBoundsForAtomERK6CDAtom
00000000001fef7c	ldr	x0, [x20, #0x20]
00000000001fef80	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001fef84	add	x0, sp, #0x8
00000000001fef88	add	x1, sp, #0xf0
00000000001fef8c	mov	w2, #0x0
00000000001fef90	mov	w3, #0x1
00000000001fef94	mov	w4, #0x1
00000000001fef98	bl	__ZN16GraphicPrimitiveC1ERKN2cs12RectTemplateIdEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEd
00000000001fef9c	sub	x0, x29, #0x80
00000000001fefa0	add	x1, sp, #0x8
00000000001fefa4	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001fefa8	add	x0, sp, #0x8
00000000001fefac	bl	__ZN16GraphicPrimitiveD2Ev
00000000001fefb0	ldr	x9, [x20, #0x8]
00000000001fefb4	cbz	x9, 0x1fefc8
00000000001fefb8	mov	x8, x9
00000000001fefbc	ldr	x9, [x9]
00000000001fefc0	cbnz	x9, 0x1fefb8
00000000001fefc4	b	0x1fefdc
00000000001fefc8	ldr	x8, [x20, #0x10]
00000000001fefcc	ldr	x9, [x8]
00000000001fefd0	cmp	x9, x20
00000000001fefd4	mov	x20, x8
00000000001fefd8	b.ne	0x1fefc8
00000000001fefdc	mov	x20, x8
00000000001fefe0	cmp	x8, x19
00000000001fefe4	b.ne	0x1fef70
00000000001fefe8	add	x0, sp, #0x8
00000000001fefec	mov	w1, #0xb
00000000001feff0	bl	__ZN16GraphicPrimitiveC1ENS_18PrimitiveOperationE
00000000001feff4	sub	x0, x29, #0x80
00000000001feff8	add	x1, sp, #0x8
00000000001feffc	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001ff000	add	x0, sp, #0x8
00000000001ff004	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff008	add	x0, sp, #0x110
00000000001ff00c	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff010	add	x0, sp, #0x1f8
00000000001ff014	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff018	sub	x0, x29, #0x80
00000000001ff01c	bl	__ZN17ObjectHighlighterD2Ev
00000000001ff020	add	sp, sp, #0x340
00000000001ff024	ldp	x29, x30, [sp, #0x20]
00000000001ff028	ldp	x20, x19, [sp, #0x10]
00000000001ff02c	ldp	x28, x27, [sp], #0x30
00000000001ff030	ret
00000000001ff034	b	0x1ff054
00000000001ff038	b	0x1ff068
00000000001ff03c	b	0x1ff068
00000000001ff040	b	0x1ff04c
00000000001ff044	mov	x19, x0
00000000001ff048	b	0x1ff07c
00000000001ff04c	mov	x19, x0
00000000001ff050	b	0x1ff074
00000000001ff054	mov	x19, x0
00000000001ff058	add	x0, sp, #0x8
00000000001ff05c	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff060	b	0x1ff06c
00000000001ff064	b	0x1ff068
00000000001ff068	mov	x19, x0
00000000001ff06c	add	x0, sp, #0x110
00000000001ff070	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff074	add	x0, sp, #0x1f8
00000000001ff078	bl	__ZN16GraphicPrimitiveD2Ev
00000000001ff07c	sub	x0, x29, #0x80
00000000001ff080	bl	__ZN17ObjectHighlighterD2Ev
00000000001ff084	mov	x0, x19
00000000001ff088	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceMarkerDrawer::GetNewSequenceMarkerBounds() const`

- **符号原名**：`__ZNK20SequenceMarkerDrawer26GetNewSequenceMarkerBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
00000000001fea74	sub	sp, sp, #0x60
00000000001fea78	stp	d11, d10, [sp, #0x20]
00000000001fea7c	stp	d9, d8, [sp, #0x30]
00000000001fea80	stp	x20, x19, [sp, #0x40]
00000000001fea84	stp	x29, x30, [sp, #0x50]
00000000001fea88	add	x29, sp, #0x50
00000000001fea8c	mov	x20, x0
00000000001fea90	mov	x19, x8
00000000001fea94	movi.2d	v0, #0000000000000000
00000000001fea98	stp	q0, q0, [x8]
00000000001fea9c	ldr	x0, [x0]
00000000001feaa0	ldr	x8, [x0, #0x260]
00000000001feaa4	ldrb	w9, [x8, #0x50]
00000000001feaa8	cbz	w9, 0x1febf8
00000000001feaac	ldp	d10, d9, [x8, #0x38]
00000000001feab0	bl	__ZN12DocumentBase11GetMainPageEv
00000000001feab4	ldr	x0, [x0, #0x8]
00000000001feab8	mov	w1, #0x81c
00000000001feabc	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000001feac0	bl	__ZNK9CDVariant8AsDoubleEv
00000000001feac4	fmov	d8, d0
00000000001feac8	ldr	x0, [x20]
00000000001feacc	bl	__ZN12DocumentBase11GetMainPageEv
00000000001fead0	mov	w1, #0x833
00000000001fead4	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000001fead8	add	x8, sp, #0x8
00000000001feadc	bl	__ZNK9CDVariant8AsStringEv
00000000001feae0	ldrsb	w8, [sp, #0x1f]
00000000001feae4	tbnz	w8, #0x1f, 0x1feb1c
00000000001feae8	cmp	w8, #0x7
00000000001feaec	b.ne	0x1febc0
00000000001feaf0	ldr	w8, [sp, #0x8]
00000000001feaf4	mov	w9, #0x7267
00000000001feaf8	movk	w9, #0x7061, lsl #16
00000000001feafc	eor	w8, w8, w9
00000000001feb00	ldur	w9, [sp, #0xb]
00000000001feb04	mov	w10, #0x6870
00000000001feb08	movk	w10, #0x6369, lsl #16
00000000001feb0c	eor	w9, w9, w10
00000000001feb10	orr	w8, w8, w9
00000000001feb14	cbnz	w8, 0x1febc0
00000000001feb18	b	0x1feb54
00000000001feb1c	ldp	x0, x8, [sp, #0x8]
00000000001feb20	cmp	x8, #0x7
00000000001feb24	b.ne	0x1febbc
00000000001feb28	ldr	w8, [x0]
00000000001feb2c	mov	w9, #0x7267
00000000001feb30	movk	w9, #0x7061, lsl #16
00000000001feb34	eor	w8, w8, w9
00000000001feb38	ldur	w9, [x0, #0x3]
00000000001feb3c	mov	w10, #0x6870
00000000001feb40	movk	w10, #0x6369, lsl #16
00000000001feb44	eor	w9, w9, w10
00000000001feb48	orr	w20, w8, w9
00000000001feb4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001feb50	cbnz	w20, 0x1febc0
00000000001feb54	mov	x8, #0x4074000000000000
00000000001feb58	fmov	d0, x8
00000000001feb5c	fmul	d0, d8, d0
00000000001feb60	adrp	x8, 1228 ; 0x6ca000
00000000001feb64	add	x8, x8, #0xb18
00000000001feb68	ldr	d1, [x8]
00000000001feb6c	fmov	d2, #10.00000000
00000000001feb70	fmul	d1, d1, d2
00000000001feb74	fdiv	d0, d0, d1
00000000001feb78	fmov	d1, #-30.00000000
00000000001feb7c	fadd	d1, d10, d1
00000000001feb80	fsub	d2, d9, d0
00000000001feb84	fmov	d3, #30.00000000
00000000001feb88	fadd	d3, d10, d3
00000000001feb8c	fadd	d0, d0, d9
00000000001feb90	fsub	d4, d0, d2
00000000001feb94	adrp	x8, 905 ; 0x587000
00000000001feb98	ldr	d5, [x8, #0x6e8]
00000000001feb9c	fmul	d4, d4, d5
00000000001feba0	movi	d5, #0000000000000000
00000000001feba4	fadd	d1, d1, d5
00000000001feba8	fadd	d2, d2, d4
00000000001febac	stp	d2, d1, [x19]
00000000001febb0	fsub	d0, d0, d4
00000000001febb4	str	d3, [x19, #0x18]
00000000001febb8	b	0x1febf4
00000000001febbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001febc0	fmov	d0, #1.00000000
00000000001febc4	fadd	d1, d10, d0
00000000001febc8	fadd	d0, d9, d0
00000000001febcc	fmov	d2, #0.50000000
00000000001febd0	fmul	d2, d8, d2
00000000001febd4	fmov	d3, #-30.00000000
00000000001febd8	fadd	d3, d10, d3
00000000001febdc	fsub	d4, d9, d2
00000000001febe0	stp	d4, d3, [x19]
00000000001febe4	fmov	d3, #30.00000000
00000000001febe8	fadd	d1, d1, d3
00000000001febec	fadd	d0, d2, d0
00000000001febf0	str	d1, [x19, #0x18]
00000000001febf4	str	d0, [x19, #0x10]
00000000001febf8	ldp	x29, x30, [sp, #0x50]
00000000001febfc	ldp	x20, x19, [sp, #0x40]
00000000001fec00	ldp	d9, d8, [sp, #0x30]
00000000001fec04	ldp	d11, d10, [sp, #0x20]
00000000001fec08	add	sp, sp, #0x60
00000000001fec0c	ret
```

### `SequenceMarkerDrawer::DrawMarkerForNewSequence(CwPortBase&)`

- **符号原名**：`__ZN20SequenceMarkerDrawer24DrawMarkerForNewSequenceER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
00000000001fed60	stp	x28, x27, [sp, #-0x30]!
00000000001fed64	stp	x20, x19, [sp, #0x10]
00000000001fed68	stp	x29, x30, [sp, #0x20]
00000000001fed6c	add	x29, sp, #0x20
00000000001fed70	sub	sp, sp, #0x400
00000000001fed74	mov	x20, x1
00000000001fed78	mov	x19, x0
00000000001fed7c	ldr	x0, [x0]
00000000001fed80	bl	__ZN12DocumentBase11GetMainPageEv
00000000001fed84	mov	x1, x0
00000000001fed88	sub	x0, x29, #0x80
00000000001fed8c	mov	x2, x20
00000000001fed90	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
00000000001fed94	adrp	x8, 1195 ; 0x6a9000
00000000001fed98	add	x8, x8, #0xd08
00000000001fed9c	add	x8, x8, #0x10
00000000001feda0	stur	x8, [x29, #-0x80]
00000000001feda4	add	x0, sp, #0x2b8
00000000001feda8	mov	w1, #0xa
00000000001fedac	bl	__ZN16GraphicPrimitiveC1ENS_18PrimitiveOperationE
00000000001fedb0	sub	x0, x29, #0x80
00000000001fedb4	add	x1, sp, #0x2b8
00000000001fedb8	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001fedbc	adrp	x1, 914 ; 0x590000
00000000001fedc0	add	x1, x1, #0xbde
00000000001fedc4	add	x0, sp, #0xe8
00000000001fedc8	bl	__ZN7CDColorC1ERK8RGBColor
00000000001fedcc	add	x0, sp, #0x1d0
00000000001fedd0	add	x1, sp, #0xe8
00000000001fedd4	mov	w2, #0x5
00000000001fedd8	bl	__ZN16GraphicPrimitiveC1ERK7CDColorNS_18PrimitiveOperationE
00000000001feddc	sub	x0, x29, #0x80
00000000001fede0	add	x1, sp, #0x1d0
00000000001fede4	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001fede8	mov	x8, sp
00000000001fedec	mov	x0, x19
00000000001fedf0	bl	__ZNK20SequenceMarkerDrawer26GetNewSequenceMarkerBoundsEv
00000000001fedf4	add	x0, sp, #0xe8
00000000001fedf8	mov	x1, sp
00000000001fedfc	movi	d0, #0000000000000000
00000000001fee00	mov	w2, #0x1
00000000001fee04	mov	w3, #0x1
00000000001fee08	mov	w4, #0x0
00000000001fee0c	bl	__ZN16GraphicPrimitiveC1ERKN2cs12RectTemplateIdEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEd
00000000001fee10	sub	x0, x29, #0x80
00000000001fee14	add	x1, sp, #0xe8
00000000001fee18	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001fee1c	mov	x0, sp
00000000001fee20	mov	w1, #0xb
00000000001fee24	bl	__ZN16GraphicPrimitiveC1ENS_18PrimitiveOperationE
00000000001fee28	sub	x0, x29, #0x80
00000000001fee2c	mov	x1, sp
00000000001fee30	bl	__ZNK17ObjectHighlighter12AddPrimitiveER16GraphicPrimitive
00000000001fee34	mov	x0, sp
00000000001fee38	bl	__ZN16GraphicPrimitiveD2Ev
00000000001fee3c	add	x0, sp, #0xe8
00000000001fee40	bl	__ZN16GraphicPrimitiveD2Ev
00000000001fee44	add	x0, sp, #0x1d0
00000000001fee48	bl	__ZN16GraphicPrimitiveD2Ev
00000000001fee4c	add	x0, sp, #0x2b8
00000000001fee50	bl	__ZN16GraphicPrimitiveD2Ev
00000000001fee54	sub	x0, x29, #0x80
00000000001fee58	bl	__ZN17ObjectHighlighterD2Ev
00000000001fee5c	add	sp, sp, #0x400
00000000001fee60	ldp	x29, x30, [sp, #0x20]
00000000001fee64	ldp	x20, x19, [sp, #0x10]
00000000001fee68	ldp	x28, x27, [sp], #0x30
00000000001fee6c	ret
00000000001fee70	mov	x19, x0
00000000001fee74	mov	x0, sp
00000000001fee78	bl	__ZN16GraphicPrimitiveD2Ev
00000000001fee7c	b	0x1fee88
00000000001fee80	b	0x1fee84
00000000001fee84	mov	x19, x0
00000000001fee88	add	x0, sp, #0xe8
00000000001fee8c	bl	__ZN16GraphicPrimitiveD2Ev
00000000001fee90	b	0x1feea8
00000000001fee94	b	0x1feea4
00000000001fee98	b	0x1feeb4
00000000001fee9c	mov	x19, x0
00000000001feea0	b	0x1feec0
00000000001feea4	mov	x19, x0
00000000001feea8	add	x0, sp, #0x1d0
00000000001feeac	bl	__ZN16GraphicPrimitiveD2Ev
00000000001feeb0	b	0x1feeb8
00000000001feeb4	mov	x19, x0
00000000001feeb8	add	x0, sp, #0x2b8
00000000001feebc	bl	__ZN16GraphicPrimitiveD2Ev
00000000001feec0	sub	x0, x29, #0x80
00000000001feec4	bl	__ZN17ObjectHighlighterD2Ev
00000000001feec8	mov	x0, x19
00000000001feecc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceMarkerDrawer::GetInvalidationBounds() const`

- **符号原名**：`__ZNK20SequenceMarkerDrawer21GetInvalidationBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
00000000001ff33c	sub	sp, sp, #0x70
00000000001ff340	stp	x20, x19, [sp, #0x50]
00000000001ff344	stp	x29, x30, [sp, #0x60]
00000000001ff348	add	x29, sp, #0x60
00000000001ff34c	mov	x20, x0
00000000001ff350	mov	x19, x8
00000000001ff354	ldr	x8, [x0]
00000000001ff358	ldr	x0, [x8, #0x260]
00000000001ff35c	bl	__ZNK15SequenceHandler21GetBiopolymerEditModeEv
00000000001ff360	cbnz	w0, 0x1ff374
00000000001ff364	ldr	x8, [x20]
00000000001ff368	ldr	x0, [x8, #0x260]
00000000001ff36c	bl	__ZNK15SequenceHandler24GetActiveSequenceResidueEv
00000000001ff370	cbz	x0, 0x1ff44c
00000000001ff374	ldr	x8, [x20]
00000000001ff378	ldr	x0, [x8, #0x260]
00000000001ff37c	bl	__ZNK15SequenceHandler21GetBiopolymerEditModeEv
00000000001ff380	cmp	w0, #0x1
00000000001ff384	b.ne	0x1ff3a0
00000000001ff388	mov	x8, x19
00000000001ff38c	mov	x0, x20
00000000001ff390	ldp	x29, x30, [sp, #0x60]
00000000001ff394	ldp	x20, x19, [sp, #0x50]
00000000001ff398	add	sp, sp, #0x70
00000000001ff39c	b	__ZNK20SequenceMarkerDrawer38GetReplacementMarkerInvalidationBoundsEv
00000000001ff3a0	mov	x8, sp
00000000001ff3a4	mov	x0, x20
00000000001ff3a8	bl	__ZNK20SequenceMarkerDrawer24GetInsertionMarkerBoundsEv
00000000001ff3ac	ldrb	w8, [sp, #0x40]
00000000001ff3b0	cbz	w8, 0x1ff438
00000000001ff3b4	mov	x8, #0x7fefffffffffffff
00000000001ff3b8	dup.2d	v0, x8
00000000001ff3bc	mov	x8, #0x10000000000000
00000000001ff3c0	dup.2d	v1, x8
00000000001ff3c4	stp	q0, q1, [x19]
00000000001ff3c8	ldp	x0, x8, [sp, #0x28]
00000000001ff3cc	cmp	x0, x8
00000000001ff3d0	b.eq	0x1ff424
00000000001ff3d4	mov	x9, #0x10000000000000
00000000001ff3d8	fmov	d0, x9
00000000001ff3dc	mov	x9, #0x7fefffffffffffff
00000000001ff3e0	fmov	d1, x9
00000000001ff3e4	fmov	d2, d1
00000000001ff3e8	fmov	d3, d0
00000000001ff3ec	ldp	d4, d5, [x0], #0x18
00000000001ff3f0	fcmp	d4, d1
00000000001ff3f4	fcsel	d1, d4, d1, mi
00000000001ff3f8	fcmp	d0, d4
00000000001ff3fc	fcsel	d0, d4, d0, mi
00000000001ff400	fcmp	d5, d2
00000000001ff404	fcsel	d2, d5, d2, mi
00000000001ff408	fcmp	d3, d5
00000000001ff40c	fcsel	d3, d5, d3, mi
00000000001ff410	cmp	x0, x8
00000000001ff414	b.ne	0x1ff3ec
00000000001ff418	stp	d2, d1, [x19]
00000000001ff41c	stp	d3, d0, [x19, #0x10]
00000000001ff420	ldr	x0, [sp, #0x28]
00000000001ff424	cbz	x0, 0x1ff46c
00000000001ff428	ldp	x29, x30, [sp, #0x60]
00000000001ff42c	ldp	x20, x19, [sp, #0x50]
00000000001ff430	add	sp, sp, #0x70
00000000001ff434	b	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ff438	ldrb	w8, [sp, #0x20]
00000000001ff43c	cbz	w8, 0x1ff464
00000000001ff440	ldp	q0, q1, [sp]
00000000001ff444	stp	q0, q1, [x19]
00000000001ff448	b	0x1ff46c
00000000001ff44c	mov	x8, x19
00000000001ff450	mov	x0, x20
00000000001ff454	ldp	x29, x30, [sp, #0x60]
00000000001ff458	ldp	x20, x19, [sp, #0x50]
00000000001ff45c	add	sp, sp, #0x70
00000000001ff460	b	__ZNK20SequenceMarkerDrawer26GetNewSequenceMarkerBoundsEv
00000000001ff464	movi.2d	v0, #0000000000000000
00000000001ff468	stp	q0, q0, [x19]
00000000001ff46c	ldp	x29, x30, [sp, #0x60]
00000000001ff470	ldp	x20, x19, [sp, #0x50]
00000000001ff474	add	sp, sp, #0x70
00000000001ff478	ret
```

### `SequenceMarkerDrawer::DrawMarker(CwPortBase&)`

- **符号原名**：`__ZN20SequenceMarkerDrawer10DrawMarkerER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000001fec10	stp	x20, x19, [sp, #-0x20]!
00000000001fec14	stp	x29, x30, [sp, #0x10]
00000000001fec18	add	x29, sp, #0x10
00000000001fec1c	mov	x19, x1
00000000001fec20	mov	x20, x0
00000000001fec24	ldr	x0, [x0]
00000000001fec28	bl	__ZN12DocumentBase11GetMainPageEv
00000000001fec2c	bl	__ZNK4Page20GetEditingTextObjectEv
00000000001fec30	cbnz	x0, 0x1fec50
00000000001fec34	bl	__Z14GetCurrentToolv
00000000001fec38	cmp	w0, #0x28
00000000001fec3c	b.ne	0x1fec50
00000000001fec40	ldr	x0, [x20]
00000000001fec44	bl	__ZNK12DocumentBase11LassoedOnlyEv
00000000001fec48	bl	__ZNK13CdLassoedOnly14GetPageOfLassoEv
00000000001fec4c	cbz	x0, 0x1fec64
00000000001fec50	mov	w8, #0x100
00000000001fec54	strh	w8, [x20, #0x30]
00000000001fec58	ldp	x29, x30, [sp, #0x10]
00000000001fec5c	ldp	x20, x19, [sp], #0x20
00000000001fec60	ret
00000000001fec64	ldr	x8, [x20]
00000000001fec68	ldr	x0, [x8, #0x260]
00000000001fec6c	bl	__ZNK15SequenceHandler21GetBiopolymerEditModeEv
00000000001fec70	cbnz	w0, 0x1fec84
00000000001fec74	ldr	x8, [x20]
00000000001fec78	ldr	x0, [x8, #0x260]
00000000001fec7c	bl	__ZNK15SequenceHandler24GetActiveSequenceResidueEv
00000000001fec80	cbz	x0, 0x1fecec
00000000001fec84	ldr	x8, [x20]
00000000001fec88	ldr	x0, [x8, #0x260]
00000000001fec8c	bl	__ZNK15SequenceHandler21GetBiopolymerEditModeEv
00000000001fec90	cmp	w0, #0x1
00000000001fec94	b.ne	0x1fecb4
00000000001fec98	mov	w8, #0x100
00000000001fec9c	strh	w8, [x20, #0x30]
00000000001feca0	mov	x0, x20
00000000001feca4	mov	x1, x19
00000000001feca8	ldp	x29, x30, [sp, #0x10]
00000000001fecac	ldp	x20, x19, [sp], #0x20
00000000001fecb0	b	__ZN20SequenceMarkerDrawer21DrawReplacementMarkerER10CwPortBase
00000000001fecb4	ldrb	w8, [x20, #0x30]
00000000001fecb8	cbnz	w8, 0x1fecd0
00000000001fecbc	mov	w8, #0x1
00000000001fecc0	strb	w8, [x20, #0x30]
00000000001fecc4	add	x0, x20, #0x8
00000000001fecc8	mov	w1, #0x1f4
00000000001feccc	bl	__ZN11DelayedTask28PrimeWithDelayInMillisecondsEj
00000000001fecd0	ldrb	w8, [x20, #0x31]
00000000001fecd4	cbz	w8, 0x1fec58
00000000001fecd8	mov	x0, x20
00000000001fecdc	mov	x1, x19
00000000001fece0	ldp	x29, x30, [sp, #0x10]
00000000001fece4	ldp	x20, x19, [sp], #0x20
00000000001fece8	b	__ZN20SequenceMarkerDrawer19DrawInsertionMarkerER10CwPortBase
00000000001fecec	ldrb	w8, [x20, #0x30]
00000000001fecf0	cbnz	w8, 0x1fed08
00000000001fecf4	mov	w8, #0x1
00000000001fecf8	strb	w8, [x20, #0x30]
00000000001fecfc	add	x0, x20, #0x8
00000000001fed00	mov	w1, #0x1f4
00000000001fed04	bl	__ZN11DelayedTask28PrimeWithDelayInMillisecondsEj
00000000001fed08	ldrb	w8, [x20, #0x31]
00000000001fed0c	cbz	w8, 0x1fec58
00000000001fed10	ldr	x8, [x20]
00000000001fed14	ldr	x8, [x8, #0x260]
00000000001fed18	ldrb	w8, [x8, #0x50]
00000000001fed1c	cbz	w8, 0x1fec58
00000000001fed20	mov	x0, x20
00000000001fed24	mov	x1, x19
00000000001fed28	ldp	x29, x30, [sp, #0x10]
00000000001fed2c	ldp	x20, x19, [sp], #0x20
00000000001fed30	b	__ZN20SequenceMarkerDrawer24DrawMarkerForNewSequenceER10CwPortBase
```

### `SequenceMarkerDrawer::GetReplacementMarkerInvalidationBounds() const`

- **符号原名**：`__ZNK20SequenceMarkerDrawer38GetReplacementMarkerInvalidationBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000001ff47c	sub	sp, sp, #0x70
00000000001ff480	stp	x22, x21, [sp, #0x40]
00000000001ff484	stp	x20, x19, [sp, #0x50]
00000000001ff488	stp	x29, x30, [sp, #0x60]
00000000001ff48c	add	x29, sp, #0x60
00000000001ff490	mov	x19, x8
00000000001ff494	ldr	x8, [x0]
00000000001ff498	ldr	x21, [x8, #0x260]
00000000001ff49c	ldr	x8, [x21, #0x20]
00000000001ff4a0	cbz	x8, 0x1ff550
00000000001ff4a4	ldr	x8, [x21, #0x10]
00000000001ff4a8	ldr	x0, [x8, #0x20]
00000000001ff4ac	mov	x8, x19
00000000001ff4b0	bl	__ZN12_GLOBAL__N_133GetReplacementMarkerBoundsForAtomERK6CDAtom
00000000001ff4b4	ldr	x8, [x21, #0x10]
00000000001ff4b8	ldr	x9, [x8, #0x8]
00000000001ff4bc	cbz	x9, 0x1ff4d0
00000000001ff4c0	mov	x20, x9
00000000001ff4c4	ldr	x9, [x9]
00000000001ff4c8	cbnz	x9, 0x1ff4c0
00000000001ff4cc	b	0x1ff4e4
00000000001ff4d0	ldr	x20, [x8, #0x10]
00000000001ff4d4	ldr	x9, [x20]
00000000001ff4d8	cmp	x9, x8
00000000001ff4dc	mov	x8, x20
00000000001ff4e0	b.ne	0x1ff4d0
00000000001ff4e4	add	x21, x21, #0x18
00000000001ff4e8	cmp	x20, x21
00000000001ff4ec	b.eq	0x1ff558
00000000001ff4f0	ldr	x0, [x20, #0x20]
00000000001ff4f4	mov	x8, sp
00000000001ff4f8	bl	__ZN12_GLOBAL__N_133GetReplacementMarkerBoundsForAtomERK6CDAtom
00000000001ff4fc	add	x8, sp, #0x20
00000000001ff500	mov	x1, sp
00000000001ff504	mov	x0, x19
00000000001ff508	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000001ff50c	ldp	q0, q1, [sp, #0x20]
00000000001ff510	stp	q0, q1, [x19]
00000000001ff514	ldr	x9, [x20, #0x8]
00000000001ff518	cbz	x9, 0x1ff52c
00000000001ff51c	mov	x8, x9
00000000001ff520	ldr	x9, [x9]
00000000001ff524	cbnz	x9, 0x1ff51c
00000000001ff528	b	0x1ff540
00000000001ff52c	ldr	x8, [x20, #0x10]
00000000001ff530	ldr	x9, [x8]
00000000001ff534	cmp	x9, x20
00000000001ff538	mov	x20, x8
00000000001ff53c	b.ne	0x1ff52c
00000000001ff540	mov	x20, x8
00000000001ff544	cmp	x8, x21
00000000001ff548	b.ne	0x1ff4f0
00000000001ff54c	b	0x1ff558
00000000001ff550	movi.2d	v0, #0000000000000000
00000000001ff554	stp	q0, q0, [x19]
00000000001ff558	ldp	x29, x30, [sp, #0x60]
00000000001ff55c	ldp	x20, x19, [sp, #0x50]
00000000001ff560	ldp	x22, x21, [sp, #0x40]
00000000001ff564	add	sp, sp, #0x70
00000000001ff568	ret
```

### `SequenceMarkerDrawer::Invalidate()`

- **符号原名**：`__ZN20SequenceMarkerDrawer10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000001ff2c8	sub	sp, sp, #0x50
00000000001ff2cc	stp	x20, x19, [sp, #0x30]
00000000001ff2d0	stp	x29, x30, [sp, #0x40]
00000000001ff2d4	add	x29, sp, #0x40
00000000001ff2d8	mov	x19, x0
00000000001ff2dc	add	x8, sp, #0x10
00000000001ff2e0	bl	__ZNK20SequenceMarkerDrawer21GetInvalidationBoundsEv
00000000001ff2e4	ldr	x0, [x19]
00000000001ff2e8	bl	__ZN12DocumentBase11GetMainPageEv
00000000001ff2ec	ldr	x0, [x0, #0x2b0]
00000000001ff2f0	mov	x8, sp
00000000001ff2f4	add	x1, sp, #0x10
00000000001ff2f8	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000001ff2fc	ldr	q0, [sp]
00000000001ff300	adrp	x8, 907 ; 0x58a000
00000000001ff304	ldr	q1, [x8, #0xa80]
00000000001ff308	add.4s	v0, v0, v1
00000000001ff30c	str	q0, [sp]
00000000001ff310	ldr	x8, [x19]
00000000001ff314	ldr	x0, [x8, #0x268]
00000000001ff318	cbz	x0, 0x1ff32c
00000000001ff31c	ldr	x8, [x0]
00000000001ff320	ldr	x8, [x8, #0xb0]
00000000001ff324	mov	x1, sp
00000000001ff328	blr	x8
00000000001ff32c	ldp	x29, x30, [sp, #0x40]
00000000001ff330	ldp	x20, x19, [sp, #0x30]
00000000001ff334	add	sp, sp, #0x50
00000000001ff338	ret
```

### `SequenceMarkerDrawer::OnTickEvent()`

- **符号原名**：`__ZN20SequenceMarkerDrawer11OnTickEventEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001fe204	stp	x20, x19, [sp, #-0x20]!
00000000001fe208	stp	x29, x30, [sp, #0x10]
00000000001fe20c	add	x29, sp, #0x10
00000000001fe210	mov	x19, x0
00000000001fe214	ldrb	w8, [x0, #0x31]
00000000001fe218	eor	w8, w8, #0x1
00000000001fe21c	strb	w8, [x0, #0x31]
00000000001fe220	bl	__ZN20SequenceMarkerDrawer10InvalidateEv
00000000001fe224	ldrb	w8, [x19, #0x30]
00000000001fe228	cbz	w8, 0x1fe240
00000000001fe22c	add	x0, x19, #0x8
00000000001fe230	mov	w1, #0x1f4
00000000001fe234	ldp	x29, x30, [sp, #0x10]
00000000001fe238	ldp	x20, x19, [sp], #0x20
00000000001fe23c	b	__ZN11DelayedTask28PrimeWithDelayInMillisecondsEj
00000000001fe240	ldp	x29, x30, [sp, #0x10]
00000000001fe244	ldp	x20, x19, [sp], #0x20
00000000001fe248	ret
```

### `SequenceMarkerDrawer::StartBlinking()`

- **符号原名**：`__ZN20SequenceMarkerDrawer13StartBlinkingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001fed40	ldrb	w8, [x0, #0x30]
00000000001fed44	cbz	w8, 0x1fed4c
00000000001fed48	ret
00000000001fed4c	mov	w8, #0x1
00000000001fed50	strb	w8, [x0, #0x30]
00000000001fed54	add	x0, x0, #0x8
00000000001fed58	mov	w1, #0x1f4
00000000001fed5c	b	__ZN11DelayedTask28PrimeWithDelayInMillisecondsEj
```

