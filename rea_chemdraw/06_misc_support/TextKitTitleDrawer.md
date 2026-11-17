# 类反汇编规范：`TextKitTitleDrawer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：29

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TextKitTitleDrawer::TextKitTitleDrawer(CDText const&)` | 16 | Medium |
| `TextKitTitleDrawer::TextKitTitleDrawer(CDText const&)` | 16 | Medium |
| `TextKitTitleDrawer::DrawTitle(CwPortBase&, bool, bool)` | 58 | Complex |
| `TextKitTitleDrawer::DrawTitleTextKit(CwPortBase&, bool, bool)` | 246 | Complex |
| `TextKitTitleDrawer::DrawTitleBitMap(CwPortBase&)` | 69 | Complex |
| `TextKitTitleDrawer::CalcTitle()` | 208 | Complex |
| `TextKitTitleDrawer::DrawTitleInPlace(CwPortBase&, bool)` | 130 | Complex |
| `TextKitTitleDrawer::CreateTitleBitMap(CwPortBase&)` | 71 | Complex |
| `TextKitTitleDrawer::GetHorizontalLineOffset() const` | 35 | Complex |
| `TextKitTitleDrawer::GetBaselineOffset() const` | 13 | Medium |
| `TextKitTitleDrawer::SetupTextStorage()` | 243 | Complex |
| `TextKitTitleDrawer::SetupTextContainer(unsigned int, bool)` | 243 | Complex |
| `TextKitTitleDrawer::CalculateMaxWidth() const` | 344 | Complex |
| `TextKitTitleDrawer::CalculateContainerWidthPreservingLineEndings()` | 234 | Complex |
| `TextKitTitleDrawer::UpdateAtomLabelPosition() const` | 150 | Complex |
| `TextKitTitleDrawer::CalcGlyphBoundsInImage()` | 161 | Complex |
| `TextKitTitleDrawer::CalcGlyphBoundsAdjustedForLines() const` | 120 | Complex |
| `TextKitTitleDrawer::EnumerateGlyphsInLines(_NSRange const&, void (unsigned long, _NSRange const&, unsigned long, UTF8Iterator const&) block_pointer) const` | 91 | Complex |
| `TextKitTitleDrawer::TransformRect(CGRect const&, NSAffineTransform*)` | 78 | Complex |
| `TextKitTitleDrawer::SourceStringByteIndexFromDisplayStringByteIndex(unsigned long) const` | 8 | Medium |
| `TextKitTitleDrawer::CalcTextSizeInTextContainer() const` | 92 | Complex |
| `TextKitTitleDrawer::GetClampedRotationAngleDegrees() const` | 14 | Medium |
| `TextKitTitleDrawer::OffsetConsideringRotation(cs::PointTemplate3D<double> const&, double, double) const` | 49 | Complex |
| `TextKitTitleDrawer::CalculateAtomLabelOffsetForRightJustification() const` | 117 | Complex |
| `TextKitTitleDrawer::CalculateAtomLabelOffsetForJustification() const` | 109 | Complex |
| `TextKitTitleDrawer::CharacterIndexForAtomAttachment(_NSRange&) const` | 271 | Complex |
| `TextKitTitleDrawer::~TextKitTitleDrawer()` | 1 | Trivial/Inline |
| `TextKitTitleDrawer::~TextKitTitleDrawer()` | 5 | Medium |
| `TextKitTitleDrawer::~TextKitTitleDrawer()` | 35 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TextKitTitleDrawer::CalculateMaxWidth() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer17CalculateMaxWidthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：344 行

```asm
00000000001c0278	sub	sp, sp, #0xc0
00000000001c027c	stp	d11, d10, [sp, #0x40]
00000000001c0280	stp	d9, d8, [sp, #0x50]
00000000001c0284	stp	x28, x27, [sp, #0x60]
00000000001c0288	stp	x26, x25, [sp, #0x70]
00000000001c028c	stp	x24, x23, [sp, #0x80]
00000000001c0290	stp	x22, x21, [sp, #0x90]
00000000001c0294	stp	x20, x19, [sp, #0xa0]
00000000001c0298	stp	x29, x30, [sp, #0xb0]
00000000001c029c	add	x29, sp, #0xb0
00000000001c02a0	mov	x19, x0
00000000001c02a4	mov	x20, x0
00000000001c02a8	ldr	x8, [x20, #0x8]!
00000000001c02ac	ldr	x0, [x8, #0x70]
00000000001c02b0	add	x8, sp, #0x20
00000000001c02b4	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000001c02b8	ldp	d0, d1, [sp, #0x30]
00000000001c02bc	ldp	d2, d3, [sp, #0x20]
00000000001c02c0	fsub	d4, d0, d2
00000000001c02c4	fsub	d5, d1, d3
00000000001c02c8	fmul	d5, d5, d5
00000000001c02cc	fmadd	d4, d4, d4, d5
00000000001c02d0	fsqrt	d9, d4
00000000001c02d4	fmov	d4, #1.00000000
00000000001c02d8	fadd	d3, d3, d4
00000000001c02dc	fadd	d2, d2, d4
00000000001c02e0	stp	d2, d3, [sp, #0x20]
00000000001c02e4	fmov	d2, #-1.00000000
00000000001c02e8	fadd	d1, d1, d2
00000000001c02ec	fadd	d0, d0, d2
00000000001c02f0	stp	d0, d1, [sp, #0x30]
00000000001c02f4	add	x1, sp, #0x20
00000000001c02f8	mov	x0, x19
00000000001c02fc	bl	__ZNK15TitleDrawerBase22WillAutoWrapOnBoundaryERKN2cs12RectTemplateIdEE
00000000001c0300	cbz	w0, 0x1c0600
00000000001c0304	mov	x0, x19
00000000001c0308	bl	__ZNK15TitleDrawerBase23GetRotationAngleDegreesEv
00000000001c030c	adrp	x8, 968 ; 0x588000
00000000001c0310	ldr	d8, [x8, #0xc68]
00000000001c0314	fmov	d1, d8
00000000001c0318	bl	0x575d04 ; symbol stub for: _fmod
00000000001c031c	fadd	d1, d0, d8
00000000001c0320	fcmp	d0, #0.0
00000000001c0324	fcsel	d8, d1, d0, mi
00000000001c0328	adrp	x8, 975 ; 0x58f000
00000000001c032c	ldr	d10, [x8, #0x7a8]
00000000001c0330	fcmp	d8, d10
00000000001c0334	adrp	x24, 968 ; 0x588000
00000000001c0338	b.gt	0x1c0354
00000000001c033c	ldr	d0, [x24, #0x588]
00000000001c0340	fcmp	d8, d0
00000000001c0344	b.mi	0x1c0354
00000000001c0348	mov	w23, #0x0
00000000001c034c	mov	w21, #0x0
00000000001c0350	b	0x1c03d8
00000000001c0354	ldr	x0, [x20]
00000000001c0358	ldr	x8, [x0, #0x190]
00000000001c035c	ldr	x9, [x0]
00000000001c0360	ldr	x9, [x9, #0x50]
00000000001c0364	cmp	x8, #0x0
00000000001c0368	mov	w22, #0x823
00000000001c036c	mov	w23, #0x80c
00000000001c0370	csel	w1, w23, w22, eq
00000000001c0374	blr	x9
00000000001c0378	bl	__ZNK9CDVariant5AsIntEv
00000000001c037c	cbz	w0, 0x1c03ac
00000000001c0380	ldr	x0, [x20]
00000000001c0384	ldr	x8, [x0, #0x190]
00000000001c0388	ldr	x9, [x0]
00000000001c038c	ldr	x9, [x9, #0x50]
00000000001c0390	cmp	x8, #0x0
00000000001c0394	csel	w1, w23, w22, eq
00000000001c0398	blr	x9
00000000001c039c	bl	__ZNK9CDVariant5AsIntEv
00000000001c03a0	cmp	w0, #0x2
00000000001c03a4	cset	w21, ne
00000000001c03a8	b	0x1c03b0
00000000001c03ac	mov	w21, #0x0
00000000001c03b0	ldr	x0, [x20]
00000000001c03b4	ldr	x8, [x0, #0x190]
00000000001c03b8	ldr	x9, [x0]
00000000001c03bc	ldr	x9, [x9, #0x50]
00000000001c03c0	cmp	x8, #0x0
00000000001c03c4	csel	w1, w23, w22, eq
00000000001c03c8	blr	x9
00000000001c03cc	bl	__ZNK9CDVariant5AsIntEv
00000000001c03d0	cmn	w0, #0x1
00000000001c03d4	cset	w23, ne
00000000001c03d8	mov	w26, #0x0
00000000001c03dc	fcmp	d8, #0.0
00000000001c03e0	adrp	x25, 968 ; 0x588000
00000000001c03e4	b.le	0x1c0450
00000000001c03e8	ldr	d0, [x25, #0x580]
00000000001c03ec	fcmp	d8, d0
00000000001c03f0	mov	x22, x26
00000000001c03f4	b.pl	0x1c0484
00000000001c03f8	ldr	x0, [x20]
00000000001c03fc	ldr	x8, [x0, #0x190]
00000000001c0400	ldr	x9, [x0]
00000000001c0404	ldr	x9, [x9, #0x50]
00000000001c0408	cmp	x8, #0x0
00000000001c040c	mov	w26, #0x823
00000000001c0410	mov	w27, #0x80c
00000000001c0414	csel	w1, w27, w26, eq
00000000001c0418	blr	x9
00000000001c041c	bl	__ZNK9CDVariant5AsIntEv
00000000001c0420	cbz	w0, 0x1c0458
00000000001c0424	ldr	x0, [x20]
00000000001c0428	ldr	x8, [x0, #0x190]
00000000001c042c	ldr	x9, [x0]
00000000001c0430	ldr	x9, [x9, #0x50]
00000000001c0434	cmp	x8, #0x0
00000000001c0438	csel	w1, w27, w26, eq
00000000001c043c	blr	x9
00000000001c0440	bl	__ZNK9CDVariant5AsIntEv
00000000001c0444	cmp	w0, #0x2
00000000001c0448	cset	w22, ne
00000000001c044c	b	0x1c045c
00000000001c0450	mov	x22, x26
00000000001c0454	b	0x1c0484
00000000001c0458	mov	w22, #0x0
00000000001c045c	ldr	x0, [x20]
00000000001c0460	ldr	x8, [x0, #0x190]
00000000001c0464	ldr	x9, [x0]
00000000001c0468	ldr	x9, [x9, #0x50]
00000000001c046c	cmp	x8, #0x0
00000000001c0470	csel	w1, w27, w26, eq
00000000001c0474	blr	x9
00000000001c0478	bl	__ZNK9CDVariant5AsIntEv
00000000001c047c	cmn	w0, #0x1
00000000001c0480	cset	w26, ne
00000000001c0484	adrp	x27, 971 ; 0x58b000
00000000001c0488	ldr	d0, [x24, #0x588]
00000000001c048c	fcmp	d8, d0
00000000001c0490	b.le	0x1c0520
00000000001c0494	fcmp	d8, d10
00000000001c0498	b.pl	0x1c0520
00000000001c049c	ldr	x0, [x20]
00000000001c04a0	ldr	x8, [x0, #0x190]
00000000001c04a4	ldr	x9, [x0]
00000000001c04a8	ldr	x9, [x9, #0x50]
00000000001c04ac	cmp	x8, #0x0
00000000001c04b0	mov	w23, #0x823
00000000001c04b4	mov	w24, #0x80c
00000000001c04b8	csel	w1, w24, w23, eq
00000000001c04bc	blr	x9
00000000001c04c0	bl	__ZNK9CDVariant5AsIntEv
00000000001c04c4	cmn	w0, #0x1
00000000001c04c8	cset	w21, ne
00000000001c04cc	ldr	x0, [x20]
00000000001c04d0	ldr	x8, [x0, #0x190]
00000000001c04d4	ldr	x9, [x0]
00000000001c04d8	ldr	x9, [x9, #0x50]
00000000001c04dc	cmp	x8, #0x0
00000000001c04e0	csel	w1, w24, w23, eq
00000000001c04e4	blr	x9
00000000001c04e8	bl	__ZNK9CDVariant5AsIntEv
00000000001c04ec	cbz	w0, 0x1c051c
00000000001c04f0	ldr	x0, [x20]
00000000001c04f4	ldr	x8, [x0, #0x190]
00000000001c04f8	ldr	x9, [x0]
00000000001c04fc	ldr	x9, [x9, #0x50]
00000000001c0500	cmp	x8, #0x0
00000000001c0504	csel	w1, w24, w23, eq
00000000001c0508	blr	x9
00000000001c050c	bl	__ZNK9CDVariant5AsIntEv
00000000001c0510	cmp	w0, #0x2
00000000001c0514	cset	w23, ne
00000000001c0518	b	0x1c0520
00000000001c051c	mov	w23, #0x0
00000000001c0520	ldr	d10, [x27, #0x5e0]
00000000001c0524	ldr	d0, [x25, #0x580]
00000000001c0528	fcmp	d8, d0
00000000001c052c	b.le	0x1c05b4
00000000001c0530	ldr	x0, [x20]
00000000001c0534	ldr	x8, [x0, #0x190]
00000000001c0538	ldr	x9, [x0]
00000000001c053c	ldr	x9, [x9, #0x50]
00000000001c0540	cmp	x8, #0x0
00000000001c0544	mov	w24, #0x823
00000000001c0548	mov	w25, #0x80c
00000000001c054c	csel	w1, w25, w24, eq
00000000001c0550	blr	x9
00000000001c0554	bl	__ZNK9CDVariant5AsIntEv
00000000001c0558	cmn	w0, #0x1
00000000001c055c	cset	w22, ne
00000000001c0560	ldr	x0, [x20]
00000000001c0564	ldr	x8, [x0, #0x190]
00000000001c0568	ldr	x9, [x0]
00000000001c056c	ldr	x9, [x9, #0x50]
00000000001c0570	cmp	x8, #0x0
00000000001c0574	csel	w1, w25, w24, eq
00000000001c0578	blr	x9
00000000001c057c	bl	__ZNK9CDVariant5AsIntEv
00000000001c0580	cbz	w0, 0x1c05b0
00000000001c0584	ldr	x0, [x20]
00000000001c0588	ldr	x8, [x0, #0x190]
00000000001c058c	ldr	x9, [x0]
00000000001c0590	ldr	x9, [x9, #0x50]
00000000001c0594	cmp	x8, #0x0
00000000001c0598	csel	w1, w25, w24, eq
00000000001c059c	blr	x9
00000000001c05a0	bl	__ZNK9CDVariant5AsIntEv
00000000001c05a4	cmp	w0, #0x2
00000000001c05a8	cset	w26, ne
00000000001c05ac	b	0x1c05b4
00000000001c05b0	mov	w26, #0x0
00000000001c05b4	fmul	d8, d8, d10
00000000001c05b8	cbnz	w23, 0x1c06a4
00000000001c05bc	cbnz	w26, 0x1c06e0
00000000001c05c0	cbnz	w21, 0x1c071c
00000000001c05c4	cbz	w22, 0x1c0600
00000000001c05c8	ldr	d10, [sp, #0x20]
00000000001c05cc	ldr	x0, [x20]
00000000001c05d0	ldr	x8, [x0]
00000000001c05d4	ldr	x9, [x8, #0x1f8]
00000000001c05d8	mov	x8, sp
00000000001c05dc	blr	x9
00000000001c05e0	ldr	d0, [sp, #0x8]
00000000001c05e4	fsub	d10, d10, d0
00000000001c05e8	fmov	d0, d8
00000000001c05ec	bl	0x576238 ; symbol stub for: _sin
00000000001c05f0	fdiv	d0, d10, d0
00000000001c05f4	fabs	d0, d0
00000000001c05f8	fcmp	d0, d9
00000000001c05fc	fcsel	d9, d0, d9, mi
00000000001c0600	ldr	x0, [x20]
00000000001c0604	ldr	x8, [x0, #0x190]
00000000001c0608	ldr	x9, [x0]
00000000001c060c	ldr	x9, [x9, #0x50]
00000000001c0610	cmp	x8, #0x0
00000000001c0614	mov	w8, #0x823
00000000001c0618	mov	w10, #0x80c
00000000001c061c	csel	w1, w10, w8, eq
00000000001c0620	blr	x9
00000000001c0624	bl	__ZNK9CDVariant5AsIntEv
00000000001c0628	fadd	d0, d9, d9
00000000001c062c	cmp	w0, #0x1
00000000001c0630	fcsel	d8, d0, d9, eq
00000000001c0634	fcmp	d8, #0.0
00000000001c0638	b.pl	0x1c0658
00000000001c063c	ldr	x8, [x20]
00000000001c0640	ldr	x0, [x8, #0x70]
00000000001c0644	mov	x8, sp
00000000001c0648	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000001c064c	ldr	d0, [sp, #0x18]
00000000001c0650	ldr	d1, [sp, #0x8]
00000000001c0654	fsub	d8, d0, d1
00000000001c0658	ldr	x8, [x20]
00000000001c065c	ldr	x21, [x8, #0x70]
; ... (truncated 94 instructions)
```

### `TextKitTitleDrawer::CharacterIndexForAtomAttachment(_NSRange&) const`

- **符号原名**：`__ZNK18TextKitTitleDrawer31CharacterIndexForAtomAttachmentER8_NSRange`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：271 行

```asm
00000000001c22dc	sub	sp, sp, #0x80
00000000001c22e0	stp	x28, x27, [sp, #0x20]
00000000001c22e4	stp	x26, x25, [sp, #0x30]
00000000001c22e8	stp	x24, x23, [sp, #0x40]
00000000001c22ec	stp	x22, x21, [sp, #0x50]
00000000001c22f0	stp	x20, x19, [sp, #0x60]
00000000001c22f4	stp	x29, x30, [sp, #0x70]
00000000001c22f8	add	x29, sp, #0x70
00000000001c22fc	mov	x19, x1
00000000001c2300	mov	x20, x0
00000000001c2304	ldr	x8, [x0, #0x8]
00000000001c2308	ldr	x0, [x8, #0x190]
00000000001c230c	cbz	x0, 0x1c2544
00000000001c2310	bl	__Z12HasHorizBondP6CDAtom
00000000001c2314	tbz	w0, #0x0, 0x1c2320
00000000001c2318	str	wzr, [sp, #0x1c]
00000000001c231c	b	0x1c2330
00000000001c2320	ldr	x0, [x20, #0x8]
00000000001c2324	bl	__ZNK6CDText15IsMultiAttachedEv
00000000001c2328	eor	w8, w0, #0x1
00000000001c232c	str	w8, [sp, #0x1c]
00000000001c2330	ldrh	w8, [x20, #0xb0]
00000000001c2334	cmp	w8, #0x3
00000000001c2338	b.eq	0x1c243c
00000000001c233c	mov	w9, #0xffff
00000000001c2340	cmp	w8, w9
00000000001c2344	b.ne	0x1c2464
00000000001c2348	ldr	x0, [x20, #0x118]
00000000001c234c	mov	x2, #0x0
00000000001c2350	bl	"_objc_msgSend$characterRangeForLineIndex:"
00000000001c2354	mov	x22, x0
00000000001c2358	mov	x21, x1
00000000001c235c	mov	x8, #0x7fffffffffffffff
00000000001c2360	cmp	x0, x8
00000000001c2364	b.eq	0x1c263c
00000000001c2368	ldr	x0, [x20, #0x128]
00000000001c236c	bl	_objc_msgSend$string
00000000001c2370	mov	x29, x29
00000000001c2374	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2378	mov	x24, x0
00000000001c237c	adrp	x28, 1286 ; 0x6c8000
00000000001c2380	ldr	x0, [x28, #0x850] ; Objc class ref: bad class ref
00000000001c2384	bl	_objc_msgSend$newlineCharacterSet
00000000001c2388	mov	x29, x29
00000000001c238c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2390	mov	x26, x0
00000000001c2394	bl	_objc_msgSend$invertedSet
00000000001c2398	mov	x29, x29
00000000001c239c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c23a0	mov	x27, x0
00000000001c23a4	mov	x0, x24
00000000001c23a8	mov	x2, x27
00000000001c23ac	mov	w3, #0x4
00000000001c23b0	mov	x4, x22
00000000001c23b4	mov	x5, x21
00000000001c23b8	bl	"_objc_msgSend$rangeOfCharacterFromSet:options:range:"
00000000001c23bc	mov	x25, x0
00000000001c23c0	mov	x0, x27
00000000001c23c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c23c8	mov	x0, x26
00000000001c23cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c23d0	mov	x0, x24
00000000001c23d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c23d8	cbz	x25, 0x1c251c
00000000001c23dc	ldr	x26, [x28, #0x850]
00000000001c23e0	ldr	x0, [x20, #0x128]
00000000001c23e4	bl	_objc_msgSend$string
00000000001c23e8	mov	x29, x29
00000000001c23ec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c23f0	mov	x24, x0
00000000001c23f4	mov	x2, x25
00000000001c23f8	bl	"_objc_msgSend$characterAtIndex:"
00000000001c23fc	mov	x27, x0
00000000001c2400	ldr	x0, [x20, #0x128]
00000000001c2404	mov	x2, x25
00000000001c2408	bl	"_objc_msgSend$isSuperscriptAtIndex:"
00000000001c240c	mov	x4, x0
00000000001c2410	mov	x0, x26
00000000001c2414	mov	x2, x27
00000000001c2418	ldr	w3, [sp, #0x1c]
00000000001c241c	bl	"_objc_msgSend$isValidAtomLabelAttachmentCharacter:hasNoHorizBonds:isSuperscript:"
00000000001c2420	mov	x26, x0
00000000001c2424	mov	x0, x24
00000000001c2428	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c242c	tbnz	w26, #0x0, 0x1c251c
00000000001c2430	subs	x25, x25, #0x1
00000000001c2434	b.ne	0x1c23dc
00000000001c2438	b	0x1c251c
00000000001c243c	ldr	x0, [x20, #0x118]
00000000001c2440	bl	_objc_msgSend$numberOfLines
00000000001c2444	cmp	x0, #0x2
00000000001c2448	b.lo	0x1c2464
00000000001c244c	ldr	x22, [x20, #0x118]
00000000001c2450	mov	x0, x22
00000000001c2454	bl	_objc_msgSend$numberOfLines
00000000001c2458	sub	x2, x0, #0x1
00000000001c245c	mov	x0, x22
00000000001c2460	b	0x1c246c
00000000001c2464	ldr	x0, [x20, #0x118]
00000000001c2468	mov	x2, #0x0
00000000001c246c	bl	"_objc_msgSend$characterRangeForLineIndex:"
00000000001c2470	mov	x22, x0
00000000001c2474	mov	x21, x1
00000000001c2478	mov	x8, #0x7fffffffffffffff
00000000001c247c	cmp	x0, x8
00000000001c2480	b.eq	0x1c25c4
00000000001c2484	add	x8, x21, x22
00000000001c2488	sub	x25, x8, #0x1
00000000001c248c	cmp	x22, x25
00000000001c2490	b.hs	0x1c250c
00000000001c2494	stp	x21, x19, [sp, #0x8]
00000000001c2498	mov	x19, #0x0
00000000001c249c	sub	x23, x21, #0x1
00000000001c24a0	adrp	x21, 1286 ; 0x6c8000
00000000001c24a4	add	x27, x22, x19
00000000001c24a8	ldr	x26, [x21, #0x850]
00000000001c24ac	ldr	x0, [x20, #0x128]
00000000001c24b0	bl	_objc_msgSend$string
00000000001c24b4	mov	x29, x29
00000000001c24b8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c24bc	mov	x24, x0
00000000001c24c0	mov	x2, x27
00000000001c24c4	bl	"_objc_msgSend$characterAtIndex:"
00000000001c24c8	mov	x28, x0
00000000001c24cc	ldr	x0, [x20, #0x128]
00000000001c24d0	mov	x2, x27
00000000001c24d4	bl	"_objc_msgSend$isSuperscriptAtIndex:"
00000000001c24d8	mov	x4, x0
00000000001c24dc	mov	x0, x26
00000000001c24e0	mov	x2, x28
00000000001c24e4	ldr	w3, [sp, #0x1c]
00000000001c24e8	bl	"_objc_msgSend$isValidAtomLabelAttachmentCharacter:hasNoHorizBonds:isSuperscript:"
00000000001c24ec	mov	x26, x0
00000000001c24f0	mov	x0, x24
00000000001c24f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c24f8	tbnz	w26, #0x0, 0x1c2514
00000000001c24fc	add	x19, x19, #0x1
00000000001c2500	cmp	x23, x19
00000000001c2504	b.ne	0x1c24a4
00000000001c2508	b	0x1c2518
00000000001c250c	mov	x25, x22
00000000001c2510	b	0x1c251c
00000000001c2514	add	x25, x22, x19
00000000001c2518	ldp	x21, x19, [sp, #0x8]
00000000001c251c	stp	x22, x21, [x19]
00000000001c2520	mov	x0, x25
00000000001c2524	ldp	x29, x30, [sp, #0x70]
00000000001c2528	ldp	x20, x19, [sp, #0x60]
00000000001c252c	ldp	x22, x21, [sp, #0x50]
00000000001c2530	ldp	x24, x23, [sp, #0x40]
00000000001c2534	ldp	x26, x25, [sp, #0x30]
00000000001c2538	ldp	x28, x27, [sp, #0x20]
00000000001c253c	add	sp, sp, #0x80
00000000001c2540	ret
00000000001c2544	adrp	x8, 1286 ; 0x6c8000
00000000001c2548	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c254c	bl	_objc_msgSend$currentHandler
00000000001c2550	mov	x29, x29
00000000001c2554	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2558	mov	x24, x0
00000000001c255c	adrp	x8, 1286 ; 0x6c8000
00000000001c2560	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c2564	adrp	x2, 1115 ; 0x61d000
00000000001c2568	add	x2, x2, #0x9e5 ; literal pool for: "size_t TextKitTitleDrawer::CharacterIndexForAtomAttachment(NSRange &) const"
00000000001c256c	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c2570	mov	x29, x29
00000000001c2574	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2578	mov	x21, x0
00000000001c257c	adrp	x8, 1264 ; 0x6b2000
00000000001c2580	add	x8, x8, #0xf98 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2584	adrp	x3, 1264 ; 0x6b2000
00000000001c2588	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c258c	adrp	x5, 1263 ; 0x6b1000
00000000001c2590	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2594	str	x8, [sp]
00000000001c2598	mov	x0, x24
00000000001c259c	mov	x2, x21
00000000001c25a0	mov	w4, #0x4eb
00000000001c25a4	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c25a8	mov	x0, x21
00000000001c25ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c25b0	mov	x0, x24
00000000001c25b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c25b8	ldr	x8, [x20, #0x8]
00000000001c25bc	ldr	x0, [x8, #0x190]
00000000001c25c0	b	0x1c2310
00000000001c25c4	adrp	x8, 1286 ; 0x6c8000
00000000001c25c8	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c25cc	bl	_objc_msgSend$currentHandler
00000000001c25d0	mov	x29, x29
00000000001c25d4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c25d8	mov	x24, x0
00000000001c25dc	adrp	x8, 1286 ; 0x6c8000
00000000001c25e0	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c25e4	adrp	x2, 1115 ; 0x61d000
00000000001c25e8	add	x2, x2, #0x9e5 ; literal pool for: "size_t TextKitTitleDrawer::CharacterIndexForAtomAttachment(NSRange &) const"
00000000001c25ec	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c25f0	mov	x29, x29
00000000001c25f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c25f8	mov	x25, x0
00000000001c25fc	adrp	x8, 1263 ; 0x6b1000
00000000001c2600	add	x8, x8, #0x958 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2604	adrp	x3, 1264 ; 0x6b2000
00000000001c2608	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c260c	adrp	x5, 1263 ; 0x6b1000
00000000001c2610	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2614	str	x8, [sp]
00000000001c2618	mov	x0, x24
00000000001c261c	mov	x2, x25
00000000001c2620	mov	w4, #0x50d
00000000001c2624	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c2628	mov	x0, x25
00000000001c262c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2630	mov	x0, x24
00000000001c2634	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2638	b	0x1c2484
00000000001c263c	adrp	x8, 1286 ; 0x6c8000
00000000001c2640	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c2644	bl	_objc_msgSend$currentHandler
00000000001c2648	mov	x29, x29
00000000001c264c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2650	mov	x24, x0
00000000001c2654	adrp	x8, 1286 ; 0x6c8000
00000000001c2658	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c265c	adrp	x2, 1115 ; 0x61d000
00000000001c2660	add	x2, x2, #0x9e5 ; literal pool for: "size_t TextKitTitleDrawer::CharacterIndexForAtomAttachment(NSRange &) const"
00000000001c2664	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c2668	mov	x29, x29
00000000001c266c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2670	mov	x25, x0
00000000001c2674	adrp	x8, 1263 ; 0x6b1000
00000000001c2678	add	x8, x8, #0x958 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c267c	adrp	x3, 1264 ; 0x6b2000
00000000001c2680	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2684	adrp	x5, 1263 ; 0x6b1000
00000000001c2688	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c268c	str	x8, [sp]
00000000001c2690	mov	x0, x24
00000000001c2694	mov	x2, x25
00000000001c2698	mov	w4, #0x4f6
00000000001c269c	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c26a0	mov	x0, x25
00000000001c26a4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c26a8	mov	x0, x24
00000000001c26ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c26b0	b	0x1c2368
00000000001c26b4	b	0x1c26bc
00000000001c26b8	b	0x1c2704
00000000001c26bc	mov	x19, x0
00000000001c26c0	mov	x0, x25
; ... (truncated 21 instructions)
```

### `TextKitTitleDrawer::DrawTitleTextKit(CwPortBase&, bool, bool)`

- **符号原名**：`__ZN18TextKitTitleDrawer16DrawTitleTextKitER10CwPortBasebb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：246 行

```asm
00000000001beed0	sub	sp, sp, #0xc0
00000000001beed4	stp	d9, d8, [sp, #0x60]
00000000001beed8	stp	x26, x25, [sp, #0x70]
00000000001beedc	stp	x24, x23, [sp, #0x80]
00000000001beee0	stp	x22, x21, [sp, #0x90]
00000000001beee4	stp	x20, x19, [sp, #0xa0]
00000000001beee8	stp	x29, x30, [sp, #0xb0]
00000000001beeec	add	x29, sp, #0xb0
00000000001beef0	mov	x22, x3
00000000001beef4	mov	x21, x2
00000000001beef8	mov	x20, x1
00000000001beefc	mov	x19, x0
00000000001bef00	cbz	w2, 0x1bef10
00000000001bef04	ldr	x0, [x19, #0x8]
00000000001bef08	bl	__ZNK6CDText7HasBitsEv
00000000001bef0c	tbnz	w0, #0x0, 0x1bf058
00000000001bef10	ldr	x0, [x19, #0x8]
00000000001bef14	ldrsb	w8, [x0, #0x107]
00000000001bef18	tbnz	w8, #0x1f, 0x1bef2c
00000000001bef1c	and	x8, x8, #0xff
00000000001bef20	cbz	w8, 0x1bf014
00000000001bef24	add	x9, x0, #0xf0
00000000001bef28	b	0x1bef38
00000000001bef2c	ldr	x8, [x0, #0xf8]
00000000001bef30	cbz	x8, 0x1bf014
00000000001bef34	ldr	x9, [x0, #0xf0]
00000000001bef38	mov	x10, #0x0
00000000001bef3c	mov	w11, #0x1
00000000001bef40	mov	x12, #0x2400
00000000001bef44	movk	x12, #0x1, lsl #32
00000000001bef48	ldrb	w13, [x9, x10]
00000000001bef4c	lsl	x14, x11, x13
00000000001bef50	and	x14, x14, x12
00000000001bef54	cmp	x13, #0x3f
00000000001bef58	ccmp	x14, #0x0, #0x4, ls
00000000001bef5c	b.eq	0x1bef70
00000000001bef60	add	x10, x10, #0x1
00000000001bef64	cmp	x8, x10
00000000001bef68	b.ne	0x1bef48
00000000001bef6c	b	0x1bf014
00000000001bef70	cmn	x10, #0x1
00000000001bef74	b.eq	0x1bf014
00000000001bef78	adrp	x24, 1358 ; 0x70c000
00000000001bef7c	add	x24, x24, #0x76c
00000000001bef80	ldrb	w8, [x24]
00000000001bef84	cbnz	w8, 0x1bf078
00000000001bef88	tbnz	w21, #0x0, 0x1bf078
00000000001bef8c	bl	__ZNK6CDText7HasBitsEv
00000000001bef90	mov	x8, x0
00000000001bef94	ldr	x0, [x19, #0x8]
00000000001bef98	tbnz	w8, #0x0, 0x1bf078
00000000001bef9c	ldr	d0, [x0, #0x170]
00000000001befa0	ldr	d1, [x0, #0x180]
00000000001befa4	fcmp	d0, d1
00000000001befa8	b.eq	0x1bf078
00000000001befac	add	x0, sp, #0x40
00000000001befb0	mov	x1, x20
00000000001befb4	bl	__ZN15PenStateRestoreC1EP10CwPortBase
00000000001befb8	adrp	x1, 977 ; 0x58f000
00000000001befbc	add	x1, x1, #0xe80
00000000001befc0	add	x0, sp, #0x28
00000000001befc4	bl	__ZN7CDColorC1ERK8RGBColor
00000000001befc8	ldr	x8, [x20]
00000000001befcc	ldr	x8, [x8, #0x30]
00000000001befd0	add	x1, sp, #0x28
00000000001befd4	mov	x0, x20
00000000001befd8	blr	x8
00000000001befdc	ldr	x0, [x19, #0x8]
00000000001befe0	bl	__ZNK8CDObject8GetScaleEv
00000000001befe4	ldr	x8, [x19, #0x8]
00000000001befe8	add	x1, x8, #0x168
00000000001befec	add	x8, sp, #0x28
00000000001beff0	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000001beff4	ldr	x8, [x20]
00000000001beff8	ldr	x8, [x8, #0x208]
00000000001beffc	add	x1, sp, #0x28
00000000001bf000	mov	x0, x20
00000000001bf004	blr	x8
00000000001bf008	add	x0, sp, #0x40
00000000001bf00c	bl	__ZN15PenStateRestoreD1Ev
00000000001bf010	b	0x1bf058
00000000001bf014	ldr	x8, [x0]
00000000001bf018	ldr	x9, [x8, #0x1f8]
00000000001bf01c	add	x8, sp, #0x28
00000000001bf020	blr	x9
00000000001bf024	ldp	d8, d9, [sp, #0x28]
00000000001bf028	ldr	x0, [x19, #0x8]
00000000001bf02c	ldr	x8, [x0]
00000000001bf030	ldr	x9, [x8, #0x1f8]
00000000001bf034	add	x8, sp, #0x10
00000000001bf038	blr	x9
00000000001bf03c	stp	d9, d8, [sp, #0x40]
00000000001bf040	ldr	q0, [sp, #0x10]
00000000001bf044	ext.16b	v0, v0, v0, #0x8
00000000001bf048	str	q0, [sp, #0x50]
00000000001bf04c	ldr	x0, [x19, #0x8]
00000000001bf050	add	x1, sp, #0x40
00000000001bf054	bl	__ZNK6CDText13SetTextBoundsERKN2cs12RectTemplateIdEE
00000000001bf058	ldp	x29, x30, [sp, #0xb0]
00000000001bf05c	ldp	x20, x19, [sp, #0xa0]
00000000001bf060	ldp	x22, x21, [sp, #0x90]
00000000001bf064	ldp	x24, x23, [sp, #0x80]
00000000001bf068	ldp	x26, x25, [sp, #0x70]
00000000001bf06c	ldp	d9, d8, [sp, #0x60]
00000000001bf070	add	sp, sp, #0xc0
00000000001bf074	ret
00000000001bf078	tbz	w21, #0x0, 0x1bf084
00000000001bf07c	mov	w23, #0x1
00000000001bf080	b	0x1bf0a4
00000000001bf084	ldrb	w8, [x24]
00000000001bf088	cbz	w8, 0x1bf094
00000000001bf08c	mov	w23, #0x0
00000000001bf090	b	0x1bf0a4
00000000001bf094	add	x1, x0, #0x108
00000000001bf098	mov	x0, x20
00000000001bf09c	bl	__ZN15TitleDrawerBase20IsMultiColoredStylesER10CwPortBaseRKNSt3__16vectorI19CaptionStyleElementNS2_9allocatorIS4_EEEE
00000000001bf0a0	eor	w23, w0, #0x1
00000000001bf0a4	ldr	x0, [x19, #0x8]
00000000001bf0a8	tbz	w22, #0x0, 0x1bf0b4
00000000001bf0ac	mov	w25, #0x1
00000000001bf0b0	b	0x1bf104
00000000001bf0b4	ldr	x8, [x0, #0x190]
00000000001bf0b8	cmp	x8, #0x0
00000000001bf0bc	cset	w25, ne
00000000001bf0c0	cbnz	x8, 0x1bf104
00000000001bf0c4	eor	w8, w23, #0x1
00000000001bf0c8	tbnz	w8, #0x0, 0x1bf104
00000000001bf0cc	ldrb	w8, [x24]
00000000001bf0d0	cbz	w8, 0x1bf0dc
00000000001bf0d4	mov	w25, #0x0
00000000001bf0d8	b	0x1bf104
00000000001bf0dc	ldr	x8, [x0, #0x70]
00000000001bf0e0	ldr	x8, [x8, #0x2b0]
00000000001bf0e4	adrp	x9, 1291 ; 0x6ca000
00000000001bf0e8	add	x9, x9, #0xb18
00000000001bf0ec	ldr	d0, [x8, #0x8]
00000000001bf0f0	ldr	d1, [x9]
00000000001bf0f4	fmov	d2, #0.25000000
00000000001bf0f8	fmul	d1, d1, d2
00000000001bf0fc	fcmp	d0, d1
00000000001bf100	cset	w25, ge
00000000001bf104	add	x22, sp, #0x40
00000000001bf108	add	x8, sp, #0x40
00000000001bf10c	bl	__ZNK6CDText14GetRasterImageEv
00000000001bf110	ldr	x24, [sp, #0x40]
00000000001bf114	add	x22, x22, #0x8
00000000001bf118	mov	x0, x22
00000000001bf11c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf120	tbnz	w25, #0x0, 0x1bf13c
00000000001bf124	stp	xzr, xzr, [sp, #0x40]
00000000001bf128	add	x0, x19, #0xe8
00000000001bf12c	add	x1, sp, #0x40
00000000001bf130	bl	__ZN5boost10shared_ptrI11RasterImageEaSERKS2_
00000000001bf134	mov	x0, x22
00000000001bf138	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf13c	ldr	x8, [x19, #0x8]
00000000001bf140	ldr	d0, [x8, #0x168]
00000000001bf144	str	d0, [sp, #0x40]
00000000001bf148	ldr	q0, [x8, #0x170]
00000000001bf14c	str	q0, [sp]
00000000001bf150	stur	q0, [sp, #0x48]
00000000001bf154	ldr	d8, [x8, #0x180]
00000000001bf158	str	d8, [sp, #0x58]
00000000001bf15c	mov	x0, x19
00000000001bf160	cbz	w23, 0x1bf17c
00000000001bf164	bl	__ZN15TitleDrawerBase18AttemptCloneBitmapEv
00000000001bf168	ldr	x0, [x19, #0x8]
00000000001bf16c	bl	__ZNK6CDText7HasBitsEv
00000000001bf170	cbz	w0, 0x1bf194
00000000001bf174	tbz	w21, #0x0, 0x1bf220
00000000001bf178	b	0x1bf22c
00000000001bf17c	bl	__ZN18TextKitTitleDrawer9CalcTitleEv
00000000001bf180	mov	x0, x19
00000000001bf184	mov	x1, x20
00000000001bf188	mov	w2, #0x0
00000000001bf18c	bl	__ZN18TextKitTitleDrawer16DrawTitleInPlaceER10CwPortBaseb
00000000001bf190	b	0x1bf22c
00000000001bf194	mov	x0, x19
00000000001bf198	bl	__ZN18TextKitTitleDrawer9CalcTitleEv
00000000001bf19c	ldr	x8, [x19, #0x8]
00000000001bf1a0	ldr	x8, [x8, #0x190]
00000000001bf1a4	cbz	x8, 0x1bf22c
00000000001bf1a8	mov	x0, x19
00000000001bf1ac	mov	x1, x20
00000000001bf1b0	bl	__ZN18TextKitTitleDrawer17CreateTitleBitMapER10CwPortBase
00000000001bf1b4	ldr	x0, [x19, #0x8]
00000000001bf1b8	ldrsb	w8, [x0, #0x107]
00000000001bf1bc	tbnz	w8, #0x1f, 0x1bf1c8
00000000001bf1c0	and	x8, x8, #0xff
00000000001bf1c4	b	0x1bf1cc
00000000001bf1c8	ldr	w8, [x0, #0xf8]
00000000001bf1cc	cbz	w8, 0x1bf22c
00000000001bf1d0	bl	__ZNK6CDText7HasBitsEv
00000000001bf1d4	cbz	w0, 0x1bf22c
00000000001bf1d8	tbnz	w21, #0x0, 0x1bf22c
00000000001bf1dc	ldr	x0, [x19, #0x8]
00000000001bf1e0	bl	__ZNK8CDObject8GetScaleEv
00000000001bf1e4	ldr	x8, [x19, #0x8]
00000000001bf1e8	add	x1, x8, #0x168
00000000001bf1ec	add	x8, sp, #0x28
00000000001bf1f0	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000001bf1f4	add	x21, x19, #0xe8
00000000001bf1f8	add	x22, sp, #0x10
00000000001bf1fc	add	x8, sp, #0x10
00000000001bf200	add	x1, sp, #0x28
00000000001bf204	mov	x0, x21
00000000001bf208	bl	__ZN11RasterImage17SRecreateIfNeededERKN5boost10shared_ptrIS_EERKN2cs12RectTemplateIiEE
00000000001bf20c	add	x1, sp, #0x10
00000000001bf210	mov	x0, x21
00000000001bf214	bl	__ZN5boost10shared_ptrI11RasterImageEaSERKS2_
00000000001bf218	add	x0, x22, #0x8
00000000001bf21c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf220	mov	x0, x19
00000000001bf224	mov	x1, x20
00000000001bf228	bl	__ZN18TextKitTitleDrawer15DrawTitleBitMapER10CwPortBase
00000000001bf22c	tbnz	w25, #0x0, 0x1bf268
00000000001bf230	stp	xzr, xzr, [sp, #0x28]
00000000001bf234	add	x8, sp, #0x28
00000000001bf238	add	x20, x8, #0x8
00000000001bf23c	add	x0, x19, #0xe8
00000000001bf240	add	x1, sp, #0x28
00000000001bf244	bl	__ZN5boost10shared_ptrI11RasterImageEaSERKS2_
00000000001bf248	mov	x0, x20
00000000001bf24c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf250	ldr	q0, [sp]
00000000001bf254	fcmp	d0, d8
00000000001bf258	b.pl	0x1bf268
00000000001bf25c	ldr	x0, [x19, #0x8]
00000000001bf260	add	x1, sp, #0x40
00000000001bf264	bl	__ZNK6CDText13SetTextBoundsERKN2cs12RectTemplateIdEE
00000000001bf268	cbz	w23, 0x1bf058
00000000001bf26c	cbnz	x24, 0x1bf058
00000000001bf270	ldr	x0, [x19, #0x8]
00000000001bf274	bl	__ZNK6CDText7HasBitsEv
00000000001bf278	cbz	w0, 0x1bf058
00000000001bf27c	ldr	x8, [x19, #0x8]
00000000001bf280	ldr	x0, [x8, #0x190]
00000000001bf284	cbz	x0, 0x1bf058
00000000001bf288	bl	__ZNK6CDAtom15InvalAlphaBondsEv
00000000001bf28c	b	0x1bf058
00000000001bf290	b	0x1bf294
00000000001bf294	mov	x19, x0
00000000001bf298	add	x0, sp, #0x40
00000000001bf29c	bl	__ZN15PenStateRestoreD1Ev
00000000001bf2a0	mov	x0, x19
00000000001bf2a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::SetupTextStorage()`

- **符号原名**：`__ZN18TextKitTitleDrawer16SetupTextStorageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：243 行

```asm
00000000001bfae0	sub	sp, sp, #0xb0
00000000001bfae4	stp	x26, x25, [sp, #0x60]
00000000001bfae8	stp	x24, x23, [sp, #0x70]
00000000001bfaec	stp	x22, x21, [sp, #0x80]
00000000001bfaf0	stp	x20, x19, [sp, #0x90]
00000000001bfaf4	stp	x29, x30, [sp, #0xa0]
00000000001bfaf8	add	x29, sp, #0xa0
00000000001bfafc	mov	x19, x0
00000000001bfb00	ldr	x8, [x0, #0x8]
00000000001bfb04	add	x1, x8, #0xf0
00000000001bfb08	add	x21, x0, #0x148
00000000001bfb0c	mov	x0, x21
00000000001bfb10	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001bfb14	stp	xzr, xzr, [sp, #0x48]
00000000001bfb18	str	xzr, [sp, #0x58]
00000000001bfb1c	ldr	x0, [x19, #0x8]
00000000001bfb20	ldr	x8, [x0]
00000000001bfb24	ldr	x9, [x8, #0x478]
00000000001bfb28	add	x8, sp, #0x30
00000000001bfb2c	blr	x9
00000000001bfb30	ldp	x20, x8, [sp, #0x30]
00000000001bfb34	cmp	x20, x8
00000000001bfb38	b.eq	0x1bfb7c
00000000001bfb3c	ldr	w9, [x20, #0x1c]
00000000001bfb40	cmp	w9, #0x3
00000000001bfb44	b.ne	0x1bfb74
00000000001bfb48	ldr	x8, [x19, #0x8]
00000000001bfb4c	ldr	x8, [x8, #0x70]
00000000001bfb50	ldr	x0, [x8, #0x8]
00000000001bfb54	add	x8, sp, #0x8
00000000001bfb58	bl	__ZNK12DocumentBase18GetForegroundColorEv
00000000001bfb5c	add	x8, x20, #0x14
00000000001bfb60	ldrh	w9, [x20, #0x20]
00000000001bfb64	str	w9, [sp, #0x14]
00000000001bfb68	ldur	q0, [sp, #0x8]
00000000001bfb6c	str	q0, [x8]
00000000001bfb70	ldr	x8, [sp, #0x38]
00000000001bfb74	add	x20, x20, #0x28
00000000001bfb78	b	0x1bfb34
00000000001bfb7c	add	x1, sp, #0x30
00000000001bfb80	add	x2, sp, #0x48
00000000001bfb84	mov	x0, x21
00000000001bfb88	bl	__Z17CalcCharPositionsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS_6vectorI19CaptionStyleElementNS3_IS9_EEEERNS8_IhNS3_IhEEEE
00000000001bfb8c	ldr	x0, [x19, #0x8]
00000000001bfb90	ldr	x8, [x0, #0x190]
00000000001bfb94	ldr	x9, [x0]
00000000001bfb98	ldr	x9, [x9, #0x50]
00000000001bfb9c	cmp	x8, #0x0
00000000001bfba0	mov	w8, #0x823
00000000001bfba4	mov	w10, #0x80c
00000000001bfba8	csel	w1, w10, w8, eq
00000000001bfbac	blr	x9
00000000001bfbb0	bl	__ZNK9CDVariant5AsIntEv
00000000001bfbb4	strh	w0, [x19, #0xb0]
00000000001bfbb8	ldr	x8, [x19, #0x8]
00000000001bfbbc	ldr	x8, [x8, #0x190]
00000000001bfbc0	cbz	x8, 0x1bfc20
00000000001bfbc4	mov	x0, x19
00000000001bfbc8	bl	__ZN15TitleDrawerBase31UpdateJustificationForAtomLabelEv
00000000001bfbcc	cbz	w0, 0x1bfc20
00000000001bfbd0	add	x8, sp, #0x8
00000000001bfbd4	add	x2, sp, #0x30
00000000001bfbd8	add	x3, sp, #0x48
00000000001bfbdc	mov	x0, x19
00000000001bfbe0	mov	x1, x21
00000000001bfbe4	bl	__ZNK15TitleDrawerBase19GetTextForAtomLabelERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorI19CaptionStyleElementNS4_IS9_EEEERNS8_IhNS4_IhEEEE
00000000001bfbe8	mov	x20, x19
00000000001bfbec	ldr	x0, [x20, #0xf8]!
00000000001bfbf0	cbz	x0, 0x1bfc04
00000000001bfbf4	str	x0, [x19, #0x100]
00000000001bfbf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bfbfc	stp	xzr, xzr, [x20]
00000000001bfc00	str	xzr, [x20, #0x10]
00000000001bfc04	ldur	q0, [sp, #0x8]
00000000001bfc08	stur	q0, [x19, #0xf8]
00000000001bfc0c	ldr	x8, [sp, #0x18]
00000000001bfc10	str	x8, [x19, #0x108]
00000000001bfc14	ldrb	w8, [sp, #0x20]
00000000001bfc18	strb	w8, [x19, #0x110]
00000000001bfc1c	b	0x1bfc28
00000000001bfc20	ldr	x8, [x19, #0xf8]
00000000001bfc24	str	x8, [x19, #0x100]
00000000001bfc28	adrp	x8, 1289 ; 0x6c8000
00000000001bfc2c	ldr	x0, [x8, #0x818] ; Objc class ref: bad class ref
00000000001bfc30	add	x3, sp, #0x30
00000000001bfc34	mov	x2, x21
00000000001bfc38	bl	"_objc_msgSend$attributedStringFromStdString:captionStyles:"
00000000001bfc3c	mov	x29, x29
00000000001bfc40	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001bfc44	mov	x22, x0
00000000001bfc48	bl	_objc_msgSend$mutableCopy
00000000001bfc4c	mov	x20, x0
00000000001bfc50	mov	x0, x22
00000000001bfc54	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bfc58	add	x0, sp, #0x8
00000000001bfc5c	mov	x1, x21
00000000001bfc60	bl	0x573874 ; symbol stub for: __ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001bfc64	adrp	x23, 1209 ; 0x678000
00000000001bfc68	ldr	x23, [x23, #0x7a8] ; literal pool symbol address: _NSSuperscriptAttributeName
00000000001bfc6c	adrp	x24, 1270 ; 0x6b5000
00000000001bfc70	add	x24, x24, #0x238
00000000001bfc74	adrp	x25, 1270 ; 0x6b5000
00000000001bfc78	add	x25, x25, #0x250
00000000001bfc7c	add	x0, sp, #0x8
00000000001bfc80	bl	0x574b94 ; symbol stub for: __ZNK12UTF8Iterator5AtEndEv
00000000001bfc84	cbnz	w0, 0x1bfd18
00000000001bfc88	add	x0, sp, #0x8
00000000001bfc8c	bl	0x574b58 ; symbol stub for: __ZNK12UTF8Iterator12GetByteIndexEv
00000000001bfc90	ldr	x8, [sp, #0x48]
00000000001bfc94	ldrb	w8, [x8, x0]
00000000001bfc98	cmp	w8, #0x40
00000000001bfc9c	b.ne	0x1bfcc4
00000000001bfca0	ldr	x21, [x23]
00000000001bfca4	add	x0, sp, #0x8
00000000001bfca8	bl	0x574b70 ; symbol stub for: __ZNK12UTF8Iterator13GetUTF16IndexEv
00000000001bfcac	mov	x22, x0
00000000001bfcb0	add	x0, sp, #0x8
00000000001bfcb4	bl	0x574b88 ; symbol stub for: __ZNK12UTF8Iterator14GetUTF16LengthEv
00000000001bfcb8	mov	x5, x0
00000000001bfcbc	mov	x3, x24
00000000001bfcc0	b	0x1bfcfc
00000000001bfcc4	add	x0, sp, #0x8
00000000001bfcc8	bl	0x574b58 ; symbol stub for: __ZNK12UTF8Iterator12GetByteIndexEv
00000000001bfccc	ldr	x8, [sp, #0x48]
00000000001bfcd0	ldrb	w8, [x8, x0]
00000000001bfcd4	cmp	w8, #0x20
00000000001bfcd8	b.ne	0x1bfd0c
00000000001bfcdc	ldr	x21, [x23]
00000000001bfce0	add	x0, sp, #0x8
00000000001bfce4	bl	0x574b70 ; symbol stub for: __ZNK12UTF8Iterator13GetUTF16IndexEv
00000000001bfce8	mov	x22, x0
00000000001bfcec	add	x0, sp, #0x8
00000000001bfcf0	bl	0x574b88 ; symbol stub for: __ZNK12UTF8Iterator14GetUTF16LengthEv
00000000001bfcf4	mov	x5, x0
00000000001bfcf8	mov	x3, x25
00000000001bfcfc	mov	x0, x20
00000000001bfd00	mov	x2, x21
00000000001bfd04	mov	x4, x22
00000000001bfd08	bl	"_objc_msgSend$addAttribute:value:range:"
00000000001bfd0c	add	x0, sp, #0x8
00000000001bfd10	bl	0x573850 ; symbol stub for: __ZN12UTF8Iterator4NextEv
00000000001bfd14	b	0x1bfc7c
00000000001bfd18	mov	x0, x20
00000000001bfd1c	bl	_objc_msgSend$length
00000000001bfd20	mov	x22, x0
00000000001bfd24	adrp	x8, 1215 ; 0x67e000
00000000001bfd28	add	x8, x8, #0x9a0
00000000001bfd2c	ldr	x2, [x8]
00000000001bfd30	mov	x0, x20
00000000001bfd34	mov	x3, #0x0
00000000001bfd38	mov	x4, x22
00000000001bfd3c	bl	"_objc_msgSend$removeAttribute:range:"
00000000001bfd40	adrp	x8, 1289 ; 0x6c8000
00000000001bfd44	ldr	x0, [x8, #0x950] ; Objc class ref: bad class ref
00000000001bfd48	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000001bfd4c	mov	x21, x0
00000000001bfd50	adrp	x23, 1289 ; 0x6c8000
00000000001bfd54	ldr	x0, [x23, #0x948] ; Objc class ref: bad class ref
00000000001bfd58	ldrsh	w2, [x19, #0xb0]
00000000001bfd5c	bl	"_objc_msgSend$alignmentFromJustification:"
00000000001bfd60	mov	x2, x0
00000000001bfd64	mov	x0, x21
00000000001bfd68	bl	"_objc_msgSend$setAlignment:"
00000000001bfd6c	adrp	x8, 1209 ; 0x678000
00000000001bfd70	ldr	x8, [x8, #0x720] ; literal pool symbol address: _NSParagraphStyleAttributeName
00000000001bfd74	ldr	x2, [x8]
00000000001bfd78	mov	x0, x20
00000000001bfd7c	mov	x3, x21
00000000001bfd80	mov	x4, #0x0
00000000001bfd84	mov	x5, x22
00000000001bfd88	bl	"_objc_msgSend$addAttribute:value:range:"
00000000001bfd8c	mov	x0, x20
00000000001bfd90	bl	_objc_msgSend$length
00000000001bfd94	mov	x3, x0
00000000001bfd98	mov	x0, x20
00000000001bfd9c	mov	x2, #0x0
00000000001bfda0	bl	"_objc_msgSend$fixAttributesInRange:"
00000000001bfda4	ldr	x0, [x19, #0x128]
00000000001bfda8	cbz	x0, 0x1bfdb8
00000000001bfdac	mov	x2, x20
00000000001bfdb0	bl	"_objc_msgSend$setBackingStore:"
00000000001bfdb4	b	0x1bfde4
00000000001bfdb8	ldr	x0, [x23, #0x948]
00000000001bfdbc	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000001bfdc0	mov	x2, x20
00000000001bfdc4	bl	"_objc_msgSend$initWithAttributedString:"
00000000001bfdc8	ldr	x8, [x19, #0x128]
00000000001bfdcc	str	x0, [x19, #0x128]
00000000001bfdd0	mov	x0, x8
00000000001bfdd4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bfdd8	ldr	x0, [x19, #0x128]
00000000001bfddc	ldr	x2, [x19, #0x118]
00000000001bfde0	bl	"_objc_msgSend$addLayoutManager:"
00000000001bfde4	mov	x0, x21
00000000001bfde8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bfdec	mov	x0, x20
00000000001bfdf0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bfdf4	ldr	x0, [sp, #0x30]
00000000001bfdf8	cbz	x0, 0x1bfe04
00000000001bfdfc	str	x0, [sp, #0x38]
00000000001bfe00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bfe04	ldr	x0, [sp, #0x48]
00000000001bfe08	cbz	x0, 0x1bfe14
00000000001bfe0c	str	x0, [sp, #0x50]
00000000001bfe10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bfe14	ldp	x29, x30, [sp, #0xa0]
00000000001bfe18	ldp	x20, x19, [sp, #0x90]
00000000001bfe1c	ldp	x22, x21, [sp, #0x80]
00000000001bfe20	ldp	x24, x23, [sp, #0x70]
00000000001bfe24	ldp	x26, x25, [sp, #0x60]
00000000001bfe28	add	sp, sp, #0xb0
00000000001bfe2c	ret
00000000001bfe30	b	0x1bfe70
00000000001bfe34	b	0x1bfe78
00000000001bfe38	b	0x1bfe78
00000000001bfe3c	mov	x19, x0
00000000001bfe40	mov	x0, x22
00000000001bfe44	b	0x1bfe80
00000000001bfe48	b	0x1bfe70
00000000001bfe4c	mov	x19, x0
00000000001bfe50	b	0x1bfe94
00000000001bfe54	b	0x1bfe78
00000000001bfe58	b	0x1bfe60
00000000001bfe5c	b	0x1bfe70
00000000001bfe60	mov	x19, x0
00000000001bfe64	mov	x0, x21
00000000001bfe68	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bfe6c	b	0x1bfe7c
00000000001bfe70	mov	x19, x0
00000000001bfe74	b	0x1bfe84
00000000001bfe78	mov	x19, x0
00000000001bfe7c	mov	x0, x20
00000000001bfe80	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bfe84	ldr	x0, [sp, #0x30]
00000000001bfe88	cbz	x0, 0x1bfe94
00000000001bfe8c	str	x0, [sp, #0x38]
00000000001bfe90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bfe94	ldr	x0, [sp, #0x48]
00000000001bfe98	cbz	x0, 0x1bfea4
00000000001bfe9c	str	x0, [sp, #0x50]
00000000001bfea0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bfea4	mov	x0, x19
00000000001bfea8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::SetupTextContainer(unsigned int, bool)`

- **符号原名**：`__ZN18TextKitTitleDrawer18SetupTextContainerEjb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：243 行

```asm
00000000001bfeac	sub	sp, sp, #0x60
00000000001bfeb0	stp	d9, d8, [sp, #0x10]
00000000001bfeb4	stp	x24, x23, [sp, #0x20]
00000000001bfeb8	stp	x22, x21, [sp, #0x30]
00000000001bfebc	stp	x20, x19, [sp, #0x40]
00000000001bfec0	stp	x29, x30, [sp, #0x50]
00000000001bfec4	add	x29, sp, #0x50
00000000001bfec8	mov	x21, x2
00000000001bfecc	mov	x20, x1
00000000001bfed0	mov	x19, x0
00000000001bfed4	ldr	x8, [x0, #0x118]
00000000001bfed8	cbz	x8, 0x1c0154
00000000001bfedc	ldr	x8, [x19, #0x130]
00000000001bfee0	cbz	x8, 0x1c01cc
00000000001bfee4	mov	x0, x19
00000000001bfee8	bl	__ZNK18TextKitTitleDrawer17CalculateMaxWidthEv
00000000001bfeec	fmov	d8, d0
00000000001bfef0	ldr	x22, [x19, #0x120]
00000000001bfef4	ldr	x24, [x19, #0x8]
00000000001bfef8	ldr	d9, [x24, #0x1a0]
00000000001bfefc	cbz	x22, 0x1bff94
00000000001bff00	tbnz	w20, #0x2, 0x1bff0c
00000000001bff04	fcmp	d9, #0.0
00000000001bff08	b.ne	0x1c0038
00000000001bff0c	mov	w8, #0x5
00000000001bff10	tst	w20, w8
00000000001bff14	b.eq	0x1c00f0
00000000001bff18	mov	w23, #0x0
00000000001bff1c	tst	w20, #0x3
00000000001bff20	b.eq	0x1bff5c
00000000001bff24	cbz	w21, 0x1bff5c
00000000001bff28	fcmp	d9, #0.0
00000000001bff2c	b.hi	0x1bff5c
00000000001bff30	ldp	x1, x8, [x19, #0x180]
00000000001bff34	cmp	x1, x8
00000000001bff38	b.eq	0x1bff58
00000000001bff3c	ldp	x0, x9, [x24, #0x138]
00000000001bff40	sub	x2, x9, x0
00000000001bff44	sub	x8, x8, x1
00000000001bff48	cmp	x2, x8
00000000001bff4c	b.ne	0x1bff58
00000000001bff50	bl	0x575e84 ; symbol stub for: _memcmp
00000000001bff54	cbz	w0, 0x1c0130
00000000001bff58	mov	w23, #0x0
00000000001bff5c	ldr	x0, [x19, #0x118]
00000000001bff60	bl	_objc_msgSend$textContainers
00000000001bff64	mov	x29, x29
00000000001bff68	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001bff6c	mov	x22, x0
00000000001bff70	ldr	x2, [x19, #0x120]
00000000001bff74	bl	"_objc_msgSend$indexOfObject:"
00000000001bff78	mov	x20, x0
00000000001bff7c	mov	x0, x22
00000000001bff80	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bff84	ldr	x0, [x19, #0x118]
00000000001bff88	mov	x2, x20
00000000001bff8c	bl	"_objc_msgSend$removeTextContainerAtIndex:"
00000000001bff90	b	0x1bffd4
00000000001bff94	fcmp	d9, #0.0
00000000001bff98	b.hi	0x1bffd0
00000000001bff9c	ldp	x1, x2, [x24, #0x138]
00000000001bffa0	cmp	x1, x2
00000000001bffa4	b.eq	0x1bffd0
00000000001bffa8	add	x8, x24, #0x138
00000000001bffac	add	x0, x19, #0x180
00000000001bffb0	cmp	x0, x8
00000000001bffb4	b.eq	0x1bffc4
00000000001bffb8	sub	x8, x2, x1
00000000001bffbc	asr	x3, x8, #1
00000000001bffc0	bl	__ZNSt3__16vectorItNS_9allocatorItEEE18__assign_with_sizeB8ue170006IPtS5_EEvT_T0_l
00000000001bffc4	mov	x0, x19
00000000001bffc8	bl	__ZN18TextKitTitleDrawer44CalculateContainerWidthPreservingLineEndingsEv
00000000001bffcc	fmov	d8, d0
00000000001bffd0	mov	w23, #0x0
00000000001bffd4	adrp	x21, 1289 ; 0x6c8000
00000000001bffd8	ldr	x0, [x21, #0x960] ; Objc class ref: bad class ref
00000000001bffdc	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000001bffe0	mov	x8, #0x7fefffffffffffff
00000000001bffe4	fmov	d1, x8
00000000001bffe8	fmov	d0, d8
00000000001bffec	bl	"_objc_msgSend$initWithContainerSize:"
00000000001bfff0	ldr	x8, [x19, #0x120]
00000000001bfff4	str	x0, [x19, #0x120]
00000000001bfff8	mov	x0, x8
00000000001bfffc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0000	ldr	x0, [x19, #0x120]
00000000001c0004	movi	d0, #0000000000000000
00000000001c0008	bl	"_objc_msgSend$setLineFragmentPadding:"
00000000001c000c	ldp	x0, x2, [x19, #0x118]
00000000001c0010	bl	"_objc_msgSend$addTextContainer:"
00000000001c0014	ldr	x8, [x19, #0x8]
00000000001c0018	ldr	d0, [x8, #0x1a0]
00000000001c001c	fcmp	d0, #0.0
00000000001c0020	b.hi	0x1c0038
00000000001c0024	ldrh	w8, [x19, #0xb0]
00000000001c0028	cmp	w8, #0x0
00000000001c002c	cset	w8, eq
00000000001c0030	orr	w8, w23, w8
00000000001c0034	tbz	w8, #0x0, 0x1c0054
00000000001c0038	ldp	x29, x30, [sp, #0x50]
00000000001c003c	ldp	x20, x19, [sp, #0x40]
00000000001c0040	ldp	x22, x21, [sp, #0x30]
00000000001c0044	ldp	x24, x23, [sp, #0x20]
00000000001c0048	ldp	d9, d8, [sp, #0x10]
00000000001c004c	add	sp, sp, #0x60
00000000001c0050	ret
00000000001c0054	ldp	x0, x2, [x19, #0x118]
00000000001c0058	bl	"_objc_msgSend$glyphRangeForTextContainer:"
00000000001c005c	ldp	x0, x2, [x19, #0x118]
00000000001c0060	bl	"_objc_msgSend$usedRectForTextContainer:"
00000000001c0064	fmov	d8, d2
00000000001c0068	ldr	x20, [x19, #0x118]
00000000001c006c	mov	x0, x20
00000000001c0070	bl	_objc_msgSend$textContainers
00000000001c0074	mov	x29, x29
00000000001c0078	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c007c	mov	x22, x0
00000000001c0080	ldr	x2, [x19, #0x120]
00000000001c0084	bl	"_objc_msgSend$indexOfObject:"
00000000001c0088	mov	x2, x0
00000000001c008c	mov	x0, x20
00000000001c0090	bl	"_objc_msgSend$removeTextContainerAtIndex:"
00000000001c0094	mov	x0, x22
00000000001c0098	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c009c	ldr	x0, [x21, #0x960]
00000000001c00a0	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000001c00a4	mov	x8, #0x7fefffffffffffff
00000000001c00a8	fmov	d1, x8
00000000001c00ac	fmov	d0, d8
00000000001c00b0	bl	"_objc_msgSend$initWithContainerSize:"
00000000001c00b4	ldr	x8, [x19, #0x120]
00000000001c00b8	str	x0, [x19, #0x120]
00000000001c00bc	mov	x0, x8
00000000001c00c0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c00c4	ldr	x0, [x19, #0x120]
00000000001c00c8	movi	d0, #0000000000000000
00000000001c00cc	bl	"_objc_msgSend$setLineFragmentPadding:"
00000000001c00d0	ldp	x0, x2, [x19, #0x118]
00000000001c00d4	ldp	x29, x30, [sp, #0x50]
00000000001c00d8	ldp	x20, x19, [sp, #0x40]
00000000001c00dc	ldp	x22, x21, [sp, #0x30]
00000000001c00e0	ldp	x24, x23, [sp, #0x20]
00000000001c00e4	ldp	d9, d8, [sp, #0x10]
00000000001c00e8	add	sp, sp, #0x60
00000000001c00ec	b	"_objc_msgSend$addTextContainer:"
00000000001c00f0	ldr	d0, [x19, #0x178]
00000000001c00f4	ldr	d1, [x19, #0x168]
00000000001c00f8	fsub	d0, d0, d1
00000000001c00fc	fcmp	d0, d8
00000000001c0100	b.pl	0x1bff18
00000000001c0104	fcmp	d9, #0.0
00000000001c0108	b.hi	0x1bff18
00000000001c010c	ldp	x0, x8, [x24, #0x138]
00000000001c0110	sub	x2, x8, x0
00000000001c0114	ldp	x1, x8, [x19, #0x180]
00000000001c0118	sub	x8, x8, x1
00000000001c011c	cmp	x2, x8
00000000001c0120	b.ne	0x1bff18
00000000001c0124	bl	0x575e84 ; symbol stub for: _memcmp
00000000001c0128	cbnz	w0, 0x1bff18
00000000001c012c	b	0x1c0038
00000000001c0130	tbnz	w20, #0x0, 0x1c0140
00000000001c0134	mov	x0, x22
00000000001c0138	bl	_objc_msgSend$containerSize
00000000001c013c	b	0x1c0148
00000000001c0140	mov	x0, x19
00000000001c0144	bl	__ZN18TextKitTitleDrawer44CalculateContainerWidthPreservingLineEndingsEv
00000000001c0148	fmov	d8, d0
00000000001c014c	mov	w23, #0x1
00000000001c0150	b	0x1bff5c
00000000001c0154	adrp	x8, 1288 ; 0x6c8000
00000000001c0158	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c015c	bl	_objc_msgSend$currentHandler
00000000001c0160	mov	x29, x29
00000000001c0164	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c0168	mov	x22, x0
00000000001c016c	adrp	x8, 1288 ; 0x6c8000
00000000001c0170	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c0174	adrp	x2, 1117 ; 0x61d000
00000000001c0178	add	x2, x2, #0x856 ; literal pool for: "void TextKitTitleDrawer::SetupTextContainer(TextChangeMask, bool)"
00000000001c017c	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c0180	mov	x29, x29
00000000001c0184	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c0188	mov	x23, x0
00000000001c018c	adrp	x8, 1266 ; 0x6b2000
00000000001c0190	add	x8, x8, #0xf58 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c0194	adrp	x3, 1266 ; 0x6b2000
00000000001c0198	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c019c	adrp	x5, 1265 ; 0x6b1000
00000000001c01a0	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c01a4	str	x8, [sp]
00000000001c01a8	mov	x0, x22
00000000001c01ac	mov	x2, x23
00000000001c01b0	mov	w4, #0x172
00000000001c01b4	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c01b8	mov	x0, x23
00000000001c01bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c01c0	mov	x0, x22
00000000001c01c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c01c8	b	0x1bfedc
00000000001c01cc	adrp	x8, 1288 ; 0x6c8000
00000000001c01d0	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c01d4	bl	_objc_msgSend$currentHandler
00000000001c01d8	mov	x29, x29
00000000001c01dc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c01e0	mov	x22, x0
00000000001c01e4	adrp	x8, 1288 ; 0x6c8000
00000000001c01e8	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c01ec	adrp	x2, 1117 ; 0x61d000
00000000001c01f0	add	x2, x2, #0x856 ; literal pool for: "void TextKitTitleDrawer::SetupTextContainer(TextChangeMask, bool)"
00000000001c01f4	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c01f8	mov	x29, x29
00000000001c01fc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c0200	mov	x23, x0
00000000001c0204	adrp	x8, 1266 ; 0x6b2000
00000000001c0208	add	x8, x8, #0xf78 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c020c	adrp	x3, 1266 ; 0x6b2000
00000000001c0210	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c0214	adrp	x5, 1265 ; 0x6b1000
00000000001c0218	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c021c	str	x8, [sp]
00000000001c0220	mov	x0, x22
00000000001c0224	mov	x2, x23
00000000001c0228	mov	w4, #0x173
00000000001c022c	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c0230	mov	x0, x23
00000000001c0234	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0238	mov	x0, x22
00000000001c023c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0240	b	0x1bfee4
00000000001c0244	b	0x1c024c
00000000001c0248	b	0x1c0264
00000000001c024c	mov	x19, x0
00000000001c0250	mov	x0, x23
00000000001c0254	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0258	b	0x1c0268
00000000001c025c	b	0x1c0264
00000000001c0260	b	0x1c0264
00000000001c0264	mov	x19, x0
00000000001c0268	mov	x0, x22
00000000001c026c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0270	mov	x0, x19
00000000001c0274	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::CalculateContainerWidthPreservingLineEndings()`

- **符号原名**：`__ZN18TextKitTitleDrawer44CalculateContainerWidthPreservingLineEndingsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：234 行

```asm
00000000001c07d8	sub	sp, sp, #0xe0
00000000001c07dc	stp	d9, d8, [sp, #0x70]
00000000001c07e0	stp	x28, x27, [sp, #0x80]
00000000001c07e4	stp	x26, x25, [sp, #0x90]
00000000001c07e8	stp	x24, x23, [sp, #0xa0]
00000000001c07ec	stp	x22, x21, [sp, #0xb0]
00000000001c07f0	stp	x20, x19, [sp, #0xc0]
00000000001c07f4	stp	x29, x30, [sp, #0xd0]
00000000001c07f8	add	x29, sp, #0xd0
00000000001c07fc	mov	x20, x0
00000000001c0800	ldr	x0, [x0, #0x138]
00000000001c0804	cbnz	x0, 0x1c0870
00000000001c0808	adrp	x8, 1288 ; 0x6c8000
00000000001c080c	ldr	x0, [x8, #0x958] ; Objc class ref: bad class ref
00000000001c0810	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000001c0814	ldr	x8, [x20, #0x138]
00000000001c0818	str	x0, [x20, #0x138]
00000000001c081c	mov	x0, x8
00000000001c0820	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0824	adrp	x8, 1288 ; 0x6c8000
00000000001c0828	ldr	x0, [x8, #0x960] ; Objc class ref: bad class ref
00000000001c082c	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000001c0830	mov	x8, #0x7fefffffffffffff
00000000001c0834	fmov	d0, x8
00000000001c0838	fmov	d1, d0
00000000001c083c	bl	"_objc_msgSend$initWithContainerSize:"
00000000001c0840	mov	x19, x0
00000000001c0844	movi	d0, #0000000000000000
00000000001c0848	bl	"_objc_msgSend$setLineFragmentPadding:"
00000000001c084c	ldr	x0, [x20, #0x138]
00000000001c0850	mov	x2, x19
00000000001c0854	bl	"_objc_msgSend$addTextContainer:"
00000000001c0858	ldr	x0, [x20, #0x128]
00000000001c085c	ldr	x2, [x20, #0x138]
00000000001c0860	bl	"_objc_msgSend$addLayoutManager:"
00000000001c0864	mov	x0, x19
00000000001c0868	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c086c	ldr	x0, [x20, #0x138]
00000000001c0870	bl	_objc_msgSend$textContainers
00000000001c0874	mov	x29, x29
00000000001c0878	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c087c	mov	x21, x0
00000000001c0880	mov	x2, #0x0
00000000001c0884	bl	"_objc_msgSend$objectAtIndexedSubscript:"
00000000001c0888	mov	x29, x29
00000000001c088c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c0890	mov	x24, x0
00000000001c0894	mov	x0, x21
00000000001c0898	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c089c	ldr	x0, [x20, #0x138]
00000000001c08a0	mov	x2, x24
00000000001c08a4	bl	"_objc_msgSend$ensureLayoutForTextContainer:"
00000000001c08a8	ldr	x0, [x20, #0x128]
00000000001c08ac	bl	_objc_msgSend$string
00000000001c08b0	mov	x29, x29
00000000001c08b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c08b8	mov	x21, x0
00000000001c08bc	cbz	x0, 0x1c08d0
00000000001c08c0	add	x8, sp, #0x58
00000000001c08c4	mov	x0, x21
00000000001c08c8	bl	_objc_msgSend$stdUTF8String
00000000001c08cc	b	0x1c08d8
00000000001c08d0	stp	xzr, xzr, [sp, #0x58]
00000000001c08d4	str	xzr, [sp, #0x68]
00000000001c08d8	mov	x0, x21
00000000001c08dc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c08e0	add	x0, sp, #0x30
00000000001c08e4	add	x1, sp, #0x58
00000000001c08e8	bl	0x573874 ; symbol stub for: __ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001c08ec	add	x1, x20, #0x148
00000000001c08f0	add	x0, sp, #0x8
00000000001c08f4	bl	0x573874 ; symbol stub for: __ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001c08f8	ldp	x28, x8, [x20, #0x180]
00000000001c08fc	str	x8, [sp]
00000000001c0900	cmp	x28, x8
00000000001c0904	b.eq	0x1c0a84
00000000001c0908	mov	x21, #0x0
00000000001c090c	movi	d8, #0000000000000000
00000000001c0910	ldrh	w22, [x28]
00000000001c0914	add	x0, sp, #0x30
00000000001c0918	bl	0x573850 ; symbol stub for: __ZN12UTF8Iterator4NextEv
00000000001c091c	add	x0, sp, #0x8
00000000001c0920	bl	0x573850 ; symbol stub for: __ZN12UTF8Iterator4NextEv
00000000001c0924	add	x0, sp, #0x8
00000000001c0928	bl	0x574b58 ; symbol stub for: __ZNK12UTF8Iterator12GetByteIndexEv
00000000001c092c	cmp	x0, x22
00000000001c0930	b.hs	0x1c094c
00000000001c0934	add	x0, sp, #0x8
00000000001c0938	bl	0x574b94 ; symbol stub for: __ZNK12UTF8Iterator5AtEndEv
00000000001c093c	tbnz	w0, #0x0, 0x1c094c
00000000001c0940	add	x0, sp, #0x30
00000000001c0944	bl	0x574b94 ; symbol stub for: __ZNK12UTF8Iterator5AtEndEv
00000000001c0948	cbz	w0, 0x1c0914
00000000001c094c	add	x0, sp, #0x30
00000000001c0950	bl	0x574b70 ; symbol stub for: __ZNK12UTF8Iterator13GetUTF16IndexEv
00000000001c0954	mov	x22, x0
00000000001c0958	mov	x19, x24
00000000001c095c	ldr	x0, [x20, #0x128]
00000000001c0960	bl	_objc_msgSend$string
00000000001c0964	mov	x29, x29
00000000001c0968	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c096c	mov	x23, x0
00000000001c0970	bl	_objc_msgSend$length
00000000001c0974	mov	x3, x0
00000000001c0978	sub	x22, x22, x21
00000000001c097c	mov	x0, x21
00000000001c0980	mov	x1, x22
00000000001c0984	mov	x2, #0x0
00000000001c0988	bl	0x57304c ; symbol stub for: _NSIntersectionRange
00000000001c098c	mov	x21, x0
00000000001c0990	mov	x24, x1
00000000001c0994	mov	x0, x23
00000000001c0998	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c099c	cbz	x24, 0x1c0a38
00000000001c09a0	ldr	x0, [x20, #0x128]
00000000001c09a4	bl	_objc_msgSend$string
00000000001c09a8	mov	x29, x29
00000000001c09ac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c09b0	mov	x25, x0
00000000001c09b4	mov	x2, x21
00000000001c09b8	mov	x3, x24
00000000001c09bc	bl	"_objc_msgSend$substringWithRange:"
00000000001c09c0	mov	x29, x29
00000000001c09c4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c09c8	mov	x23, x0
00000000001c09cc	mov	x0, x25
00000000001c09d0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c09d4	adrp	x8, 1288 ; 0x6c8000
00000000001c09d8	ldr	x0, [x8, #0x850] ; Objc class ref: bad class ref
00000000001c09dc	bl	_objc_msgSend$whitespaceAndNewlineCharacterSet
00000000001c09e0	mov	x29, x29
00000000001c09e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c09e8	mov	x24, x0
00000000001c09ec	bl	_objc_msgSend$invertedSet
00000000001c09f0	mov	x29, x29
00000000001c09f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c09f8	mov	x25, x0
00000000001c09fc	mov	x0, x23
00000000001c0a00	mov	x2, x25
00000000001c0a04	mov	w3, #0x4
00000000001c0a08	bl	"_objc_msgSend$rangeOfCharacterFromSet:options:"
00000000001c0a0c	mov	x26, x0
00000000001c0a10	mov	x27, x1
00000000001c0a14	mov	x0, x25
00000000001c0a18	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0a1c	mov	x0, x24
00000000001c0a20	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0a24	mov	x8, #0x7fffffffffffffff
00000000001c0a28	cmp	x26, x8
00000000001c0a2c	b.ne	0x1c0a40
00000000001c0a30	mov	x24, x19
00000000001c0a34	b	0x1c0a64
00000000001c0a38	mov	x24, x19
00000000001c0a3c	b	0x1c0a70
00000000001c0a40	add	x3, x26, x27
00000000001c0a44	ldr	x0, [x20, #0x138]
00000000001c0a48	mov	x2, x21
00000000001c0a4c	mov	x24, x19
00000000001c0a50	mov	x4, x19
00000000001c0a54	bl	"_objc_msgSend$boundingRectForGlyphRange:inTextContainer:"
00000000001c0a58	fcmp	d8, d2
00000000001c0a5c	b.gt	0x1c0a64
00000000001c0a60	fmov	d8, d2
00000000001c0a64	add	x21, x21, x22
00000000001c0a68	mov	x0, x23
00000000001c0a6c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0a70	add	x28, x28, #0x2
00000000001c0a74	ldr	x8, [sp]
00000000001c0a78	cmp	x28, x8
00000000001c0a7c	b.ne	0x1c0910
00000000001c0a80	b	0x1c0a88
00000000001c0a84	movi	d8, #0000000000000000
00000000001c0a88	ldrsb	w8, [sp, #0x6f]
00000000001c0a8c	tbz	w8, #0x1f, 0x1c0a98
00000000001c0a90	ldr	x0, [sp, #0x58]
00000000001c0a94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c0a98	mov	x0, x24
00000000001c0a9c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0aa0	fmov	d0, d8
00000000001c0aa4	ldp	x29, x30, [sp, #0xd0]
00000000001c0aa8	ldp	x20, x19, [sp, #0xc0]
00000000001c0aac	ldp	x22, x21, [sp, #0xb0]
00000000001c0ab0	ldp	x24, x23, [sp, #0xa0]
00000000001c0ab4	ldp	x26, x25, [sp, #0x90]
00000000001c0ab8	ldp	x28, x27, [sp, #0x80]
00000000001c0abc	ldp	d9, d8, [sp, #0x70]
00000000001c0ac0	add	sp, sp, #0xe0
00000000001c0ac4	ret
00000000001c0ac8	mov	x20, x0
00000000001c0acc	mov	x0, x21
00000000001c0ad0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0ad4	b	0x1c0b70
00000000001c0ad8	b	0x1c0b5c
00000000001c0adc	b	0x1c0b5c
00000000001c0ae0	b	0x1c0ae4
00000000001c0ae4	mov	x20, x0
00000000001c0ae8	b	0x1c0b70
00000000001c0aec	mov	x20, x0
00000000001c0af0	mov	x0, x21
00000000001c0af4	b	0x1c0b74
00000000001c0af8	mov	x20, x0
00000000001c0afc	mov	x0, x19
00000000001c0b00	b	0x1c0b74
00000000001c0b04	b	0x1c0b48
00000000001c0b08	mov	x20, x0
00000000001c0b0c	mov	x0, x25
00000000001c0b10	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0b14	b	0x1c0b1c
00000000001c0b18	mov	x20, x0
00000000001c0b1c	mov	x0, x24
00000000001c0b20	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0b24	b	0x1c0b4c
00000000001c0b28	b	0x1c0b48
00000000001c0b2c	mov	x20, x0
00000000001c0b30	mov	x0, x25
00000000001c0b34	b	0x1c0b50
00000000001c0b38	b	0x1c0b3c
00000000001c0b3c	mov	x20, x0
00000000001c0b40	b	0x1c0b54
00000000001c0b44	b	0x1c0b5c
00000000001c0b48	mov	x20, x0
00000000001c0b4c	mov	x0, x23
00000000001c0b50	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0b54	mov	x24, x19
00000000001c0b58	b	0x1c0b60
00000000001c0b5c	mov	x20, x0
00000000001c0b60	ldrsb	w8, [sp, #0x6f]
00000000001c0b64	tbz	w8, #0x1f, 0x1c0b70
00000000001c0b68	ldr	x0, [sp, #0x58]
00000000001c0b6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c0b70	mov	x0, x24
00000000001c0b74	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c0b78	mov	x0, x20
00000000001c0b7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::CalcTitle()`

- **符号原名**：`__ZN18TextKitTitleDrawer9CalcTitleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：208 行

```asm
00000000001bf3bc	sub	sp, sp, #0xb0
00000000001bf3c0	stp	x24, x23, [sp, #0x70]
00000000001bf3c4	stp	x22, x21, [sp, #0x80]
00000000001bf3c8	stp	x20, x19, [sp, #0x90]
00000000001bf3cc	stp	x29, x30, [sp, #0xa0]
00000000001bf3d0	add	x29, sp, #0xa0
00000000001bf3d4	mov	x20, x0
00000000001bf3d8	bl	0x575f08 ; symbol stub for: _objc_autoreleasePoolPush
00000000001bf3dc	mov	x19, x0
00000000001bf3e0	ldr	x8, [x20, #0x118]
00000000001bf3e4	cbz	x8, 0x1bf3fc
00000000001bf3e8	add	x0, x20, #0x10
00000000001bf3ec	ldr	x1, [x20, #0x8]
00000000001bf3f0	bl	__ZNK15TitleDrawerBase22TextStateChangeTracker13GetChangeMaskERK6CDText
00000000001bf3f4	mov	x21, x0
00000000001bf3f8	b	0x1bf458
00000000001bf3fc	adrp	x8, 1289 ; 0x6c8000
00000000001bf400	ldr	x0, [x8, #0x958] ; Objc class ref: bad class ref
00000000001bf404	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000001bf408	ldr	x8, [x20, #0x118]
00000000001bf40c	str	x0, [x20, #0x118]
00000000001bf410	mov	x0, x8
00000000001bf414	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bf418	adrp	x8, 1289 ; 0x6c8000
00000000001bf41c	ldr	x0, [x8, #0x8a0] ; Objc class ref: bad class ref
00000000001bf420	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000001bf424	ldr	x8, [x20, #0x130]
00000000001bf428	str	x0, [x20, #0x130]
00000000001bf42c	mov	x0, x8
00000000001bf430	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bf434	ldr	x0, [x20, #0x8]
00000000001bf438	bl	__ZNK6CDText13GetLineHeightEv
00000000001bf43c	mov	x2, x0
00000000001bf440	ldr	x0, [x20, #0x130]
00000000001bf444	bl	"_objc_msgSend$setTerLineHeight:"
00000000001bf448	ldr	x2, [x20, #0x130]
00000000001bf44c	ldr	x0, [x20, #0x118]
00000000001bf450	bl	"_objc_msgSend$setTypesetter:"
00000000001bf454	mov	w21, #0x7
00000000001bf458	ldr	x24, [x20, #0x140]
00000000001bf45c	adrp	x23, 1289 ; 0x6c8000
00000000001bf460	ldr	x0, [x23, #0x840] ; Objc class ref: bad class ref
00000000001bf464	bl	_objc_msgSend$destinationColorSpace
00000000001bf468	mov	x29, x29
00000000001bf46c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001bf470	mov	x22, x0
00000000001bf474	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bf478	cmp	x24, x22
00000000001bf47c	b.eq	0x1bf4a4
00000000001bf480	orr	w21, w21, #0x1
00000000001bf484	ldr	x0, [x23, #0x840]
00000000001bf488	bl	_objc_msgSend$destinationColorSpace
00000000001bf48c	mov	x29, x29
00000000001bf490	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001bf494	ldr	x8, [x20, #0x140]
00000000001bf498	str	x0, [x20, #0x140]
00000000001bf49c	mov	x0, x8
00000000001bf4a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001bf4a4	add	x22, x20, #0x148
00000000001bf4a8	ldrsb	w8, [x20, #0x15f]
00000000001bf4ac	tbnz	w8, #0x1f, 0x1bf4c8
00000000001bf4b0	ldr	q0, [x22]
00000000001bf4b4	str	q0, [sp, #0x50]
00000000001bf4b8	ldr	x8, [x22, #0x10]
00000000001bf4bc	str	x8, [sp, #0x60]
00000000001bf4c0	tbnz	w21, #0x0, 0x1bf4d8
00000000001bf4c4	b	0x1bf4e0
00000000001bf4c8	ldp	x1, x2, [x20, #0x148]
00000000001bf4cc	add	x0, sp, #0x50
00000000001bf4d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001bf4d4	tbz	w21, #0x0, 0x1bf4e0
00000000001bf4d8	mov	x0, x20
00000000001bf4dc	bl	__ZN18TextKitTitleDrawer16SetupTextStorageEv
00000000001bf4e0	tst	w21, #0x7
00000000001bf4e4	b.eq	0x1bf5e8
00000000001bf4e8	ldrb	w8, [sp, #0x67]
00000000001bf4ec	sxtb	w9, w8
00000000001bf4f0	ldr	x10, [sp, #0x58]
00000000001bf4f4	cmp	w9, #0x0
00000000001bf4f8	csel	x2, x10, x8, lt
00000000001bf4fc	ldrb	w10, [x20, #0x15f]
00000000001bf500	sxtb	w9, w10
00000000001bf504	ldr	x11, [x20, #0x150]
00000000001bf508	cmp	w9, #0x0
00000000001bf50c	csel	x10, x11, x10, lt
00000000001bf510	cmp	x2, x10
00000000001bf514	b.ne	0x1bf554
00000000001bf518	ldr	x10, [x22]
00000000001bf51c	cmp	w9, #0x0
00000000001bf520	csel	x1, x10, x22, lt
00000000001bf524	tbnz	w8, #0x7, 0x1bf55c
00000000001bf528	cbz	x2, 0x1bf570
00000000001bf52c	sub	x8, x8, #0x1
00000000001bf530	add	x9, sp, #0x50
00000000001bf534	ldrb	w10, [x9], #0x1
00000000001bf538	ldrb	w11, [x1], #0x1
00000000001bf53c	cmp	w10, w11
00000000001bf540	cset	w2, eq
00000000001bf544	ccmp	x8, #0x0, #0x4, eq
00000000001bf548	sub	x8, x8, #0x1
00000000001bf54c	b.ne	0x1bf534
00000000001bf550	b	0x1bf574
00000000001bf554	mov	w2, #0x0
00000000001bf558	b	0x1bf574
00000000001bf55c	ldr	x0, [sp, #0x50]
00000000001bf560	bl	0x575e84 ; symbol stub for: _memcmp
00000000001bf564	cmp	w0, #0x0
00000000001bf568	cset	w2, eq
00000000001bf56c	b	0x1bf574
00000000001bf570	mov	w2, #0x1
00000000001bf574	mov	x0, x20
00000000001bf578	mov	x1, x21
00000000001bf57c	bl	__ZN18TextKitTitleDrawer18SetupTextContainerEjb
00000000001bf580	ldp	x0, x2, [x20, #0x118]
00000000001bf584	bl	"_objc_msgSend$ensureLayoutForTextContainer:"
00000000001bf588	ldr	x0, [x20, #0x8]
00000000001bf58c	bl	__ZNK6CDText13GetLineHeightEv
00000000001bf590	mov	x2, x0
00000000001bf594	ldr	x0, [x20, #0x130]
00000000001bf598	bl	"_objc_msgSend$setTerLineHeight:"
00000000001bf59c	ldr	x0, [x20, #0x130]
00000000001bf5a0	bl	_objc_msgSend$updateLineHeights
00000000001bf5a4	ldr	x8, [x20, #0x180]
00000000001bf5a8	str	x8, [x20, #0x188]
00000000001bf5ac	adrp	x8, 1209 ; 0x678000
00000000001bf5b0	ldr	x8, [x8, #0x8e0] ; literal pool symbol address: __NSConcreteStackBlock
00000000001bf5b4	ldr	x0, [x20, #0x118]
00000000001bf5b8	str	x8, [sp, #0x28]
00000000001bf5bc	adrp	x8, 976 ; 0x58f000
00000000001bf5c0	ldr	d0, [x8, #0xe68]
00000000001bf5c4	adrp	x8, 1 ; 0x1c0000
00000000001bf5c8	add	x8, x8, #0xb80
00000000001bf5cc	str	d0, [sp, #0x30]
00000000001bf5d0	adrp	x9, 1228 ; 0x68b000
00000000001bf5d4	add	x9, x9, #0x938
00000000001bf5d8	stp	x8, x9, [sp, #0x38]
00000000001bf5dc	str	x20, [sp, #0x48]
00000000001bf5e0	add	x2, sp, #0x28
00000000001bf5e4	bl	"_objc_msgSend$enumerateLineFragmentsUsingBlock:"
00000000001bf5e8	ldr	x22, [x20, #0x8]
00000000001bf5ec	ldr	x0, [x20, #0x130]
00000000001bf5f0	bl	_objc_msgSend$lineHeights
00000000001bf5f4	mov	x8, x0
00000000001bf5f8	add	x0, x22, #0x120
00000000001bf5fc	cmp	x0, x8
00000000001bf600	b.eq	0x1bf620
00000000001bf604	ldp	x1, x2, [x8]
00000000001bf608	sub	x8, x2, x1
00000000001bf60c	asr	x8, x8, #3
00000000001bf610	mov	x9, #-0x5555555555555556
00000000001bf614	movk	x9, #0xaaab
00000000001bf618	mul	x3, x8, x9
00000000001bf61c	bl	__ZNSt3__16vectorI12HeightAscentNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000001bf620	mov	x0, x20
00000000001bf624	bl	__ZN15TitleDrawerBase20GetMutableTextObjectEv
00000000001bf628	add	x1, x20, #0x180
00000000001bf62c	bl	__ZN6CDText13SetLineStartsERKNSt3__16vectorItNS0_9allocatorItEEEE
00000000001bf630	tst	w21, #0x6
00000000001bf634	b.eq	0x1bf694
00000000001bf638	ldr	x8, [x20, #0x8]
00000000001bf63c	ldr	x8, [x8, #0x190]
00000000001bf640	cbz	x8, 0x1bf64c
00000000001bf644	mov	x0, x20
00000000001bf648	bl	__ZNK18TextKitTitleDrawer23UpdateAtomLabelPositionEv
00000000001bf64c	mov	x0, x20
00000000001bf650	bl	__ZN18TextKitTitleDrawer22CalcGlyphBoundsInImageEv
00000000001bf654	movi.2d	v0, #0000000000000000
00000000001bf658	stp	q0, q0, [x20, #0x160]
00000000001bf65c	ldp	x22, x23, [x20, #0xd0]
00000000001bf660	cmp	x22, x23
00000000001bf664	b.eq	0x1bf694
00000000001bf668	add	x21, x20, #0x160
00000000001bf66c	ldr	q0, [x22]
00000000001bf670	str	q0, [sp]
00000000001bf674	ldr	q0, [x22, #0x10]
00000000001bf678	str	q0, [sp, #0x10]
00000000001bf67c	mov	x1, sp
00000000001bf680	mov	x0, x21
00000000001bf684	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
00000000001bf688	add	x22, x22, #0x20
00000000001bf68c	cmp	x22, x23
00000000001bf690	b.ne	0x1bf66c
00000000001bf694	ldr	x0, [x20, #0x8]
00000000001bf698	add	x1, x20, #0x160
00000000001bf69c	bl	__ZNK6CDText13SetTextBoundsERKN2cs12RectTemplateIdEE
00000000001bf6a0	add	x0, x20, #0x10
00000000001bf6a4	ldr	x1, [x20, #0x8]
00000000001bf6a8	bl	__ZN15TitleDrawerBase22TextStateChangeTracker6UpdateERK6CDText
00000000001bf6ac	ldrsb	w8, [sp, #0x67]
00000000001bf6b0	tbz	w8, #0x1f, 0x1bf6bc
00000000001bf6b4	ldr	x0, [sp, #0x50]
00000000001bf6b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bf6bc	mov	x0, x19
00000000001bf6c0	bl	0x575efc ; symbol stub for: _objc_autoreleasePoolPop
00000000001bf6c4	ldp	x29, x30, [sp, #0xa0]
00000000001bf6c8	ldp	x20, x19, [sp, #0x90]
00000000001bf6cc	ldp	x22, x21, [sp, #0x80]
00000000001bf6d0	ldp	x24, x23, [sp, #0x70]
00000000001bf6d4	add	sp, sp, #0xb0
00000000001bf6d8	ret
00000000001bf6dc	b	0x1bf6e0
00000000001bf6e0	mov	x19, x0
00000000001bf6e4	ldrsb	w8, [sp, #0x67]
00000000001bf6e8	tbz	w8, #0x1f, 0x1bf6f4
00000000001bf6ec	ldr	x0, [sp, #0x50]
00000000001bf6f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001bf6f4	mov	x0, x19
00000000001bf6f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::CalcGlyphBoundsInImage()`

- **符号原名**：`__ZN18TextKitTitleDrawer22CalcGlyphBoundsInImageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：161 行

```asm
00000000001c0f20	sub	sp, sp, #0x180
00000000001c0f24	stp	d9, d8, [sp, #0x140]
00000000001c0f28	stp	x22, x21, [sp, #0x150]
00000000001c0f2c	stp	x20, x19, [sp, #0x160]
00000000001c0f30	stp	x29, x30, [sp, #0x170]
00000000001c0f34	add	x29, sp, #0x170
00000000001c0f38	mov	x19, x0
00000000001c0f3c	sub	x8, x29, #0x48
00000000001c0f40	bl	__ZNK18TextKitTitleDrawer31CalcGlyphBoundsAdjustedForLinesEv
00000000001c0f44	sub	x8, x29, #0x80
00000000001c0f48	stp	xzr, x8, [x29, #-0x80]
00000000001c0f4c	adrp	x8, 975 ; 0x58f000
00000000001c0f50	ldr	d0, [x8, #0xe70]
00000000001c0f54	stur	d0, [x29, #-0x70]
00000000001c0f58	adrp	x8, 1 ; 0x1c1000
00000000001c0f5c	add	x8, x8, #0x384
00000000001c0f60	adrp	x9, 1 ; 0x1c1000
00000000001c0f64	add	x9, x9, #0x390
00000000001c0f68	stp	x8, x9, [x29, #-0x68]
00000000001c0f6c	adrp	x8, 1169 ; 0x651000
00000000001c0f70	add	x8, x8, #0xed3 ; literal pool for: ""
00000000001c0f74	ldur	x9, [x29, #-0x48]
00000000001c0f78	stp	x8, x9, [x29, #-0x58]
00000000001c0f7c	add	x8, sp, #0xa8
00000000001c0f80	stp	xzr, x8, [sp, #0xa8]
00000000001c0f84	adrp	x9, 972 ; 0x58c000
00000000001c0f88	ldr	d8, [x9, #0x1b0]
00000000001c0f8c	adrp	x20, 1 ; 0x1c1000
00000000001c0f90	add	x20, x20, #0x394
00000000001c0f94	adrp	x21, 1 ; 0x1c1000
00000000001c0f98	add	x21, x21, #0x3b8
00000000001c0f9c	str	d8, [sp, #0xb8]
00000000001c0fa0	stp	x20, x21, [sp, #0xc0]
00000000001c0fa4	adrp	x9, 1169 ; 0x651000
00000000001c0fa8	add	x9, x9, #0xed3 ; literal pool for: ""
00000000001c0fac	add	x0, x8, #0x30
00000000001c0fb0	stp	x9, xzr, [sp, #0xd0]
00000000001c0fb4	stp	xzr, xzr, [sp, #0xe0]
00000000001c0fb8	ldr	x8, [x19, #0x8]
00000000001c0fbc	ldrsb	w9, [x8, #0x107]
00000000001c0fc0	tbnz	w9, #0x1f, 0x1c0fcc
00000000001c0fc4	and	x1, x9, #0xff
00000000001c0fc8	b	0x1c0fd0
00000000001c0fcc	ldr	x1, [x8, #0xf8]
00000000001c0fd0	bl	__ZNSt3__16vectorIN2cs12RectTemplateIdEENS_9allocatorIS3_EEE6resizeEm
00000000001c0fd4	add	x8, sp, #0x60
00000000001c0fd8	stp	xzr, x8, [sp, #0x60]
00000000001c0fdc	str	d8, [sp, #0x70]
00000000001c0fe0	stp	x20, x21, [sp, #0x78]
00000000001c0fe4	adrp	x9, 1169 ; 0x651000
00000000001c0fe8	add	x9, x9, #0xed3 ; literal pool for: ""
00000000001c0fec	add	x0, x8, #0x30
00000000001c0ff0	stp	x9, xzr, [sp, #0x88]
00000000001c0ff4	stp	xzr, xzr, [sp, #0x98]
00000000001c0ff8	ldr	x8, [x19, #0x8]
00000000001c0ffc	ldrsb	w9, [x8, #0x107]
00000000001c1000	tbnz	w9, #0x1f, 0x1c100c
00000000001c1004	and	x1, x9, #0xff
00000000001c1008	b	0x1c1010
00000000001c100c	ldr	x1, [x8, #0xf8]
00000000001c1010	bl	__ZNSt3__16vectorIN2cs12RectTemplateIdEENS_9allocatorIS3_EEE6resizeEm
00000000001c1014	mov	x0, x19
00000000001c1018	bl	__ZNK18TextKitTitleDrawer23GetHorizontalLineOffsetEv
00000000001c101c	ldp	x9, x8, [x19, #0x180]
00000000001c1020	sub	x8, x8, x9
00000000001c1024	asr	x8, x8, #1
00000000001c1028	stp	xzr, x8, [sp, #0x50]
00000000001c102c	adrp	x8, 1207 ; 0x678000
00000000001c1030	ldr	x8, [x8, #0x8e0] ; literal pool symbol address: __NSConcreteStackBlock
00000000001c1034	str	x8, [sp, #0x8]
00000000001c1038	adrp	x8, 969 ; 0x58a000
00000000001c103c	ldr	d1, [x8, #0x198]
00000000001c1040	str	d1, [sp, #0x10]
00000000001c1044	adrp	x8, 0 ; 0x1c1000
00000000001c1048	add	x8, x8, #0x53c
00000000001c104c	adrp	x9, 1226 ; 0x68b000
00000000001c1050	add	x9, x9, #0x958
00000000001c1054	stp	x8, x9, [sp, #0x18]
00000000001c1058	sub	x8, x29, #0x80
00000000001c105c	str	d0, [sp, #0x48]
00000000001c1060	add	x9, sp, #0x60
00000000001c1064	stp	x8, x9, [sp, #0x28]
00000000001c1068	add	x8, sp, #0xa8
00000000001c106c	stp	x8, x19, [sp, #0x38]
00000000001c1070	add	x1, sp, #0x50
00000000001c1074	add	x2, sp, #0x8
00000000001c1078	mov	x0, x19
00000000001c107c	bl	__ZNK18TextKitTitleDrawer22EnumerateGlyphsInLinesERK8_NSRangeU13block_pointerFvmS2_mRK12UTF8IteratorE
00000000001c1080	ldr	x8, [sp, #0xb0]
00000000001c1084	add	x9, x8, #0x30
00000000001c1088	add	x0, x19, #0xd0
00000000001c108c	cmp	x0, x9
00000000001c1090	b.eq	0x1c10a4
00000000001c1094	ldp	x1, x2, [x8, #0x30]
00000000001c1098	sub	x8, x2, x1
00000000001c109c	asr	x3, x8, #5
00000000001c10a0	bl	__ZNSt3__16vectorIN2cs12RectTemplateIdEENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
00000000001c10a4	ldr	x8, [sp, #0x68]
00000000001c10a8	add	x9, x8, #0x30
00000000001c10ac	add	x0, x19, #0xb8
00000000001c10b0	cmp	x0, x9
00000000001c10b4	b.eq	0x1c10c8
00000000001c10b8	ldp	x1, x2, [x8, #0x30]
00000000001c10bc	sub	x8, x2, x1
00000000001c10c0	asr	x3, x8, #5
00000000001c10c4	bl	__ZNSt3__16vectorIN2cs12RectTemplateIdEENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
00000000001c10c8	add	x0, sp, #0x60
00000000001c10cc	mov	w1, #0x8
00000000001c10d0	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c10d4	ldr	x0, [sp, #0x90]
00000000001c10d8	cbz	x0, 0x1c10e4
00000000001c10dc	str	x0, [sp, #0x98]
00000000001c10e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c10e4	add	x0, sp, #0xa8
00000000001c10e8	mov	w1, #0x8
00000000001c10ec	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c10f0	ldr	x0, [sp, #0xd8]
00000000001c10f4	cbz	x0, 0x1c1100
00000000001c10f8	str	x0, [sp, #0xe0]
00000000001c10fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c1100	sub	x0, x29, #0x80
00000000001c1104	mov	w1, #0x8
00000000001c1108	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c110c	ldur	x0, [x29, #-0x48]
00000000001c1110	cbz	x0, 0x1c111c
00000000001c1114	stur	x0, [x29, #-0x40]
00000000001c1118	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c111c	ldp	x29, x30, [sp, #0x170]
00000000001c1120	ldp	x20, x19, [sp, #0x160]
00000000001c1124	ldp	x22, x21, [sp, #0x150]
00000000001c1128	ldp	d9, d8, [sp, #0x140]
00000000001c112c	add	sp, sp, #0x180
00000000001c1130	ret
00000000001c1134	b	0x1c1144
00000000001c1138	b	0x1c1144
00000000001c113c	mov	x19, x0
00000000001c1140	b	0x1c1164
00000000001c1144	mov	x19, x0
00000000001c1148	add	x0, sp, #0x60
00000000001c114c	mov	w1, #0x8
00000000001c1150	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1154	ldr	x0, [sp, #0x90]
00000000001c1158	cbz	x0, 0x1c1164
00000000001c115c	str	x0, [sp, #0x98]
00000000001c1160	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c1164	add	x0, sp, #0xa8
00000000001c1168	mov	w1, #0x8
00000000001c116c	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1170	ldr	x0, [sp, #0xd8]
00000000001c1174	cbz	x0, 0x1c1180
00000000001c1178	str	x0, [sp, #0xe0]
00000000001c117c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c1180	sub	x0, x29, #0x80
00000000001c1184	mov	w1, #0x8
00000000001c1188	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c118c	ldur	x0, [x29, #-0x48]
00000000001c1190	cbz	x0, 0x1c119c
00000000001c1194	stur	x0, [x29, #-0x40]
00000000001c1198	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c119c	mov	x0, x19
00000000001c11a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::UpdateAtomLabelPosition() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer23UpdateAtomLabelPositionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：150 行

```asm
00000000001c0cc8	sub	sp, sp, #0x90
00000000001c0ccc	stp	d9, d8, [sp, #0x60]
00000000001c0cd0	stp	x20, x19, [sp, #0x70]
00000000001c0cd4	stp	x29, x30, [sp, #0x80]
00000000001c0cd8	add	x29, sp, #0x80
00000000001c0cdc	mov	x19, x0
00000000001c0ce0	ldr	x8, [x0, #0x8]
00000000001c0ce4	ldr	x0, [x8, #0x190]
00000000001c0ce8	add	x8, sp, #0x40
00000000001c0cec	bl	__ZNK6CDAtom13GetLabelPointEv
00000000001c0cf0	ldr	x0, [x19, #0x8]
00000000001c0cf4	ldr	x8, [x0]
00000000001c0cf8	ldr	x9, [x8, #0x1f8]
00000000001c0cfc	mov	x8, sp
00000000001c0d00	blr	x9
00000000001c0d04	ldr	d8, [sp, #0x10]
00000000001c0d08	stp	xzr, xzr, [sp, #0x20]
00000000001c0d0c	str	d8, [sp, #0x30]
00000000001c0d10	ldr	x0, [x19, #0x128]
00000000001c0d14	bl	_objc_msgSend$length
00000000001c0d18	cbz	x0, 0x1c0d6c
00000000001c0d1c	ldr	x0, [x19, #0x8]
00000000001c0d20	ldr	x8, [x0, #0x190]
00000000001c0d24	ldr	x9, [x0]
00000000001c0d28	ldr	x9, [x9, #0x50]
00000000001c0d2c	cmp	x8, #0x0
00000000001c0d30	mov	w8, #0x823
00000000001c0d34	mov	w10, #0x80c
00000000001c0d38	csel	w1, w10, w8, eq
00000000001c0d3c	blr	x9
00000000001c0d40	bl	__ZNK9CDVariant5AsIntEv
00000000001c0d44	movi	d9, #0000000000000000
00000000001c0d48	movi	d8, #0000000000000000
00000000001c0d4c	cmp	w0, #0x1
00000000001c0d50	b.eq	0x1c0d98
00000000001c0d54	ldrsh	w8, [x19, #0xb0]
00000000001c0d58	mov	x0, x19
00000000001c0d5c	cmn	w8, #0x1
00000000001c0d60	b.eq	0x1c0d84
00000000001c0d64	bl	__ZNK18TextKitTitleDrawer40CalculateAtomLabelOffsetForJustificationEv
00000000001c0d68	b	0x1c0d88
00000000001c0d6c	ldr	q0, [sp, #0x40]
00000000001c0d70	movi.2d	v1, #0000000000000000
00000000001c0d74	fadd.2d	v0, v0, v1
00000000001c0d78	str	q0, [sp, #0x20]
00000000001c0d7c	ldr	d0, [sp, #0x50]
00000000001c0d80	b	0x1c0ef8
00000000001c0d84	bl	__ZNK18TextKitTitleDrawer45CalculateAtomLabelOffsetForRightJustificationEv
00000000001c0d88	adrp	x8, 1290 ; 0x6ca000
00000000001c0d8c	add	x8, x8, #0xb18
00000000001c0d90	ldr	d1, [x8]
00000000001c0d94	fmul	d8, d0, d1
00000000001c0d98	ldr	x0, [x19, #0x8]
00000000001c0d9c	ldp	x8, x9, [x0, #0x120]
00000000001c0da0	cmp	x9, x8
00000000001c0da4	b.eq	0x1c0db4
00000000001c0da8	ldr	d0, [x8, #0x10]
00000000001c0dac	fmov	d1, #0.50000000
00000000001c0db0	fmul	d9, d0, d1
00000000001c0db4	ldr	x8, [x0, #0x190]
00000000001c0db8	ldr	x9, [x0]
00000000001c0dbc	ldr	x9, [x9, #0x50]
00000000001c0dc0	cmp	x8, #0x0
00000000001c0dc4	mov	w8, #0x823
00000000001c0dc8	mov	w10, #0x80c
00000000001c0dcc	csel	w1, w10, w8, eq
00000000001c0dd0	blr	x9
00000000001c0dd4	bl	__ZNK9CDVariant5AsIntEv
00000000001c0dd8	cmp	w0, #0x1
00000000001c0ddc	b.ne	0x1c0e50
00000000001c0de0	ldr	x0, [x19, #0x118]
00000000001c0de4	bl	_objc_msgSend$numberOfLines
00000000001c0de8	cmp	x0, #0x2
00000000001c0dec	b.lo	0x1c0e50
00000000001c0df0	ldr	x0, [x19, #0x118]
00000000001c0df4	bl	_objc_msgSend$numberOfLines
00000000001c0df8	cmp	x0, #0x2
00000000001c0dfc	b.lo	0x1c0ec8
00000000001c0e00	mov	x0, x19
00000000001c0e04	bl	__ZNK18TextKitTitleDrawer27CalcTextSizeInTextContainerEv
00000000001c0e08	fmov	d9, d1
00000000001c0e0c	ldp	x0, x2, [x19, #0x118]
00000000001c0e10	bl	"_objc_msgSend$usedRectForTextContainer:"
00000000001c0e14	fsub	d0, d3, d9
00000000001c0e18	fadd	d0, d3, d0
00000000001c0e1c	fmov	d1, #-0.50000000
00000000001c0e20	fmul	d0, d0, d1
00000000001c0e24	ldr	x8, [x19, #0x8]
00000000001c0e28	ldp	x8, x9, [x8, #0x120]
00000000001c0e2c	cmp	x9, x8
00000000001c0e30	b.eq	0x1c0eb0
00000000001c0e34	ldr	d1, [x8, #0x8]
00000000001c0e38	fneg	d2, d1
00000000001c0e3c	adrp	x8, 1290 ; 0x6ca000
00000000001c0e40	add	x8, x8, #0xb18
00000000001c0e44	ldr	d1, [x8]
00000000001c0e48	fdiv	d2, d2, d1
00000000001c0e4c	b	0x1c0ec0
00000000001c0e50	ldrh	w8, [x19, #0xb0]
00000000001c0e54	cmp	w8, #0x3
00000000001c0e58	b.ne	0x1c0ec8
00000000001c0e5c	ldr	x9, [x19, #0x8]
00000000001c0e60	ldp	x8, x10, [x9, #0x138]
00000000001c0e64	cmp	x8, x10
00000000001c0e68	b.eq	0x1c0ec8
00000000001c0e6c	sub	x8, x10, x8
00000000001c0e70	asr	x8, x8, #1
00000000001c0e74	subs	x8, x8, #0x1
00000000001c0e78	b.eq	0x1c0ec8
00000000001c0e7c	ldp	x9, x10, [x9, #0x120]
00000000001c0e80	sub	x10, x10, x9
00000000001c0e84	asr	x10, x10, #3
00000000001c0e88	mov	x11, #-0x5555555555555556
00000000001c0e8c	movk	x11, #0xaaab
00000000001c0e90	mul	x10, x10, x11
00000000001c0e94	cbz	x10, 0x1c0ec8
00000000001c0e98	ldr	d0, [x9], #0x18
00000000001c0e9c	fsub	d9, d9, d0
00000000001c0ea0	sub	x10, x10, #0x1
00000000001c0ea4	subs	x8, x8, #0x1
00000000001c0ea8	b.ne	0x1c0e94
00000000001c0eac	b	0x1c0ec8
00000000001c0eb0	adrp	x8, 1290 ; 0x6ca000
00000000001c0eb4	add	x8, x8, #0xb18
00000000001c0eb8	ldr	d1, [x8]
00000000001c0ebc	movi	d2, #0000000000000000
00000000001c0ec0	fsub	d0, d0, d2
00000000001c0ec4	fmul	d9, d0, d1
00000000001c0ec8	mov	x8, sp
00000000001c0ecc	add	x1, sp, #0x20
00000000001c0ed0	mov	x0, x19
00000000001c0ed4	fmov	d0, d8
00000000001c0ed8	fmov	d1, d9
00000000001c0edc	bl	__ZNK18TextKitTitleDrawer25OffsetConsideringRotationERKN2cs15PointTemplate3DIdEEdd
00000000001c0ee0	ldr	d0, [sp, #0x10]
00000000001c0ee4	ldr	q1, [sp]
00000000001c0ee8	ldr	q2, [sp, #0x40]
00000000001c0eec	fadd.2d	v1, v1, v2
00000000001c0ef0	str	q1, [sp, #0x20]
00000000001c0ef4	ldr	d8, [sp, #0x50]
00000000001c0ef8	fadd	d0, d0, d8
00000000001c0efc	str	d0, [sp, #0x30]
00000000001c0f00	ldr	x0, [x19, #0x8]
00000000001c0f04	add	x1, sp, #0x20
00000000001c0f08	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
00000000001c0f0c	ldp	x29, x30, [sp, #0x80]
00000000001c0f10	ldp	x20, x19, [sp, #0x70]
00000000001c0f14	ldp	d9, d8, [sp, #0x60]
00000000001c0f18	add	sp, sp, #0x90
00000000001c0f1c	ret
```

### `TextKitTitleDrawer::DrawTitleInPlace(CwPortBase&, bool)`

- **符号原名**：`__ZN18TextKitTitleDrawer16DrawTitleInPlaceER10CwPortBaseb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
00000000001bf6fc	sub	sp, sp, #0xe0
00000000001bf700	stp	d9, d8, [sp, #0xa0]
00000000001bf704	stp	x22, x21, [sp, #0xb0]
00000000001bf708	stp	x20, x19, [sp, #0xc0]
00000000001bf70c	stp	x29, x30, [sp, #0xd0]
00000000001bf710	add	x29, sp, #0xd0
00000000001bf714	mov	x8, x1
00000000001bf718	mov	x19, x0
00000000001bf71c	adrp	x1, 1220 ; 0x683000
00000000001bf720	add	x1, x1, #0x6f0
00000000001bf724	adrp	x2, 1240 ; 0x697000
00000000001bf728	add	x2, x2, #0xed8
00000000001bf72c	mov	x0, x8
00000000001bf730	mov	x3, #0x0
00000000001bf734	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001bf738	mov	x21, x0
00000000001bf73c	sub	x0, x29, #0x40
00000000001bf740	mov	x1, x21
00000000001bf744	bl	__ZN25StCoreGraphicsPortContextC1ERK18CwCoreGraphicsPort
00000000001bf748	ldrb	w22, [x21, #0x20]
00000000001bf74c	ldr	x8, [x21]
00000000001bf750	ldr	x8, [x8, #0x150]
00000000001bf754	mov	x0, x21
00000000001bf758	blr	x8
00000000001bf75c	mov	x20, x0
00000000001bf760	ldr	x8, [x21]
00000000001bf764	ldr	x8, [x8, #0x150]
00000000001bf768	mov	x0, x21
00000000001bf76c	blr	x8
00000000001bf770	cmp	w22, #0x0
00000000001bf774	cset	w1, ne
00000000001bf778	scvtf	d0, w20
00000000001bf77c	cmp	w0, #0x0
00000000001bf780	cset	w2, eq
00000000001bf784	sub	x0, x29, #0x40
00000000001bf788	mov	w3, #0x1
00000000001bf78c	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
00000000001bf790	mov	x20, x0
00000000001bf794	add	x8, sp, #0x60
00000000001bf798	bl	0x572b0c ; symbol stub for: _CGContextGetTextMatrix
00000000001bf79c	mov	x0, x20
00000000001bf7a0	bl	0x572b54 ; symbol stub for: _CGContextSaveGState
00000000001bf7a4	ldrb	w8, [x21, #0x20]
00000000001bf7a8	cbz	w8, 0x1bf7c8
00000000001bf7ac	mov	x0, x21
00000000001bf7b0	bl	__ZNK18CwCoreGraphicsPort12GetTextFudgeEv
00000000001bf7b4	fmov	d1, #-0.50000000
00000000001bf7b8	fmul	d1, d0, d1
00000000001bf7bc	movi	d0, #0000000000000000
00000000001bf7c0	mov	x0, x20
00000000001bf7c4	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
00000000001bf7c8	ldr	x0, [x19, #0x8]
00000000001bf7cc	ldr	x8, [x0]
00000000001bf7d0	ldr	x9, [x8, #0x1f8]
00000000001bf7d4	add	x8, sp, #0x48
00000000001bf7d8	blr	x9
00000000001bf7dc	ldr	d8, [sp, #0x48]
00000000001bf7e0	ldr	x0, [x19, #0x8]
00000000001bf7e4	ldr	x8, [x0]
00000000001bf7e8	ldr	x9, [x8, #0x1f8]
00000000001bf7ec	add	x8, sp, #0x30
00000000001bf7f0	blr	x9
00000000001bf7f4	ldr	d1, [sp, #0x38]
00000000001bf7f8	mov	x0, x20
00000000001bf7fc	fmov	d0, d8
00000000001bf800	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
00000000001bf804	mov	x0, x19
00000000001bf808	bl	__ZNK15TitleDrawerBase23GetRotationAngleDegreesEv
00000000001bf80c	adrp	x8, 972 ; 0x58b000
00000000001bf810	ldr	d1, [x8, #0x5e0]
00000000001bf814	fmul	d0, d0, d1
00000000001bf818	mov	x0, x20
00000000001bf81c	bl	0x572b48 ; symbol stub for: _CGContextRotateCTM
00000000001bf820	adrp	x21, 1291 ; 0x6ca000
00000000001bf824	add	x21, x21, #0xb18
00000000001bf828	ldr	d0, [x21]
00000000001bf82c	mov	x0, x20
00000000001bf830	fmov	d1, d0
00000000001bf834	bl	0x572b60 ; symbol stub for: _CGContextScaleCTM
00000000001bf838	mov	x0, x19
00000000001bf83c	bl	__ZNK18TextKitTitleDrawer23GetHorizontalLineOffsetEv
00000000001bf840	ldr	x8, [x19, #0x8]
00000000001bf844	ldp	x8, x9, [x8, #0x120]
00000000001bf848	cmp	x9, x8
00000000001bf84c	b.eq	0x1bf864
00000000001bf850	ldr	d1, [x8, #0x8]
00000000001bf854	fneg	d1, d1
00000000001bf858	ldr	d2, [x21]
00000000001bf85c	fdiv	d1, d1, d2
00000000001bf860	b	0x1bf868
00000000001bf864	movi	d1, #0000000000000000
00000000001bf868	mov	x0, x20
00000000001bf86c	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
00000000001bf870	ldr	x0, [x19, #0x118]
00000000001bf874	bl	_objc_msgSend$numberOfGlyphs
00000000001bf878	mov	x3, x0
00000000001bf87c	ldr	x0, [x19, #0x118]
00000000001bf880	adrp	x8, 1209 ; 0x678000
00000000001bf884	ldr	x8, [x8, #0x828] ; literal pool symbol address: _NSZeroPoint
00000000001bf888	ldp	d0, d1, [x8]
00000000001bf88c	mov	x2, #0x0
00000000001bf890	bl	"_objc_msgSend$drawGlyphsForGlyphRange:atPoint:"
00000000001bf894	mov	x0, x20
00000000001bf898	bl	0x572b30 ; symbol stub for: _CGContextRestoreGState
00000000001bf89c	ldp	q0, q1, [sp, #0x60]
00000000001bf8a0	stp	q0, q1, [sp]
00000000001bf8a4	ldr	q0, [sp, #0x80]
00000000001bf8a8	str	q0, [sp, #0x20]
00000000001bf8ac	mov	x1, sp
00000000001bf8b0	mov	x0, x20
00000000001bf8b4	bl	0x572be4 ; symbol stub for: _CGContextSetTextMatrix
00000000001bf8b8	sub	x0, x29, #0x40
00000000001bf8bc	bl	__ZN25StCoreGraphicsPortContextD1Ev
00000000001bf8c0	mov	w0, #0x0
00000000001bf8c4	ldp	x29, x30, [sp, #0xd0]
00000000001bf8c8	ldp	x20, x19, [sp, #0xc0]
00000000001bf8cc	ldp	x22, x21, [sp, #0xb0]
00000000001bf8d0	ldp	d9, d8, [sp, #0xa0]
00000000001bf8d4	add	sp, sp, #0xe0
00000000001bf8d8	ret
00000000001bf8dc	b	0x1bf8f0
00000000001bf8e0	b	0x1bf8f0
00000000001bf8e4	b	0x1bf8f0
00000000001bf8e8	b	0x1bf8f0
00000000001bf8ec	b	0x1bf8f0
00000000001bf8f0	mov	x19, x0
00000000001bf8f4	sub	x0, x29, #0x40
00000000001bf8f8	bl	__ZN25StCoreGraphicsPortContextD1Ev
00000000001bf8fc	mov	x0, x19
00000000001bf900	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::CalcGlyphBoundsAdjustedForLines() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer31CalcGlyphBoundsAdjustedForLinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
00000000001c11a4	sub	sp, sp, #0xf0
00000000001c11a8	stp	x24, x23, [sp, #0xb0]
00000000001c11ac	stp	x22, x21, [sp, #0xc0]
00000000001c11b0	stp	x20, x19, [sp, #0xd0]
00000000001c11b4	stp	x29, x30, [sp, #0xe0]
00000000001c11b8	add	x29, sp, #0xe0
00000000001c11bc	mov	x20, x0
00000000001c11c0	mov	x19, x8
00000000001c11c4	stp	xzr, xzr, [x8]
00000000001c11c8	str	xzr, [x8, #0x10]
00000000001c11cc	sub	x22, x29, #0x50
00000000001c11d0	stp	xzr, x22, [x29, #-0x50]
00000000001c11d4	adrp	x8, 971 ; 0x58c000
00000000001c11d8	ldr	d0, [x8, #0x1b8]
00000000001c11dc	stur	d0, [x29, #-0x40]
00000000001c11e0	stur	xzr, [x29, #-0x38]
00000000001c11e4	add	x23, sp, #0x48
00000000001c11e8	stp	xzr, x23, [sp, #0x48]
00000000001c11ec	adrp	x8, 971 ; 0x58c000
00000000001c11f0	ldr	d0, [x8, #0x1b0]
00000000001c11f4	str	d0, [sp, #0x58]
00000000001c11f8	adrp	x8, 0 ; 0x1c1000
00000000001c11fc	add	x8, x8, #0x980
00000000001c1200	adrp	x9, 0 ; 0x1c1000
00000000001c1204	add	x9, x9, #0x9a4
00000000001c1208	stp	x8, x9, [sp, #0x60]
00000000001c120c	adrp	x8, 1168 ; 0x651000
00000000001c1210	add	x8, x8, #0xed3 ; literal pool for: ""
00000000001c1214	ldp	x10, x9, [x0, #0x180]
00000000001c1218	sub	x9, x9, x10
00000000001c121c	add	x21, x23, #0x30
00000000001c1220	asr	x1, x9, #1
00000000001c1224	str	x8, [sp, #0x70]
00000000001c1228	mov	x0, x21
00000000001c122c	bl	__ZNSt3__16vectorINS0_I6CGRectNS_9allocatorIS1_EEEENS2_IS4_EEEC2Em
00000000001c1230	ldp	x9, x8, [x20, #0x180]
00000000001c1234	sub	x8, x8, x9
00000000001c1238	asr	x8, x8, #1
00000000001c123c	stp	xzr, x8, [sp, #0x38]
00000000001c1240	adrp	x8, 1207 ; 0x678000
00000000001c1244	ldr	x8, [x8, #0x8e0] ; literal pool symbol address: __NSConcreteStackBlock
00000000001c1248	str	x8, [sp]
00000000001c124c	adrp	x8, 969 ; 0x58a000
00000000001c1250	ldr	d0, [x8, #0x198]
00000000001c1254	adrp	x8, 0 ; 0x1c1000
00000000001c1258	add	x8, x8, #0x9cc
00000000001c125c	adrp	x9, 1226 ; 0x68b000
00000000001c1260	add	x9, x9, #0x988
00000000001c1264	str	d0, [sp, #0x8]
00000000001c1268	stp	x8, x9, [sp, #0x10]
00000000001c126c	stp	x22, x20, [sp, #0x28]
00000000001c1270	str	x23, [sp, #0x20]
00000000001c1274	add	x1, sp, #0x38
00000000001c1278	mov	x2, sp
00000000001c127c	mov	x0, x20
00000000001c1280	bl	__ZNK18TextKitTitleDrawer22EnumerateGlyphsInLinesERK8_NSRangeU13block_pointerFvmS2_mRK12UTF8IteratorE
00000000001c1284	ldp	x9, x8, [x20, #0x180]
00000000001c1288	cmp	x8, x9
00000000001c128c	b.eq	0x1c12fc
00000000001c1290	mov	x22, #0x0
00000000001c1294	mov	w23, #0x18
00000000001c1298	ldr	x8, [sp, #0x50]
00000000001c129c	ldr	x8, [x8, #0x30]
00000000001c12a0	madd	x8, x22, x23, x8
00000000001c12a4	ldp	x2, x3, [x8]
00000000001c12a8	cmp	x2, x3
00000000001c12ac	b.eq	0x1c12d4
00000000001c12b0	ldur	x8, [x29, #-0x48]
00000000001c12b4	mov	x9, x2
00000000001c12b8	ldr	d0, [x9, #0x8]
00000000001c12bc	ldr	d1, [x8, #0x18]
00000000001c12c0	fsub	d0, d1, d0
00000000001c12c4	str	d0, [x9, #0x18]
00000000001c12c8	add	x9, x9, #0x20
00000000001c12cc	cmp	x9, x3
00000000001c12d0	b.ne	0x1c12b8
00000000001c12d4	ldr	x1, [x19, #0x8]
00000000001c12d8	sub	x8, x3, x2
00000000001c12dc	asr	x4, x8, #5
00000000001c12e0	mov	x0, x19
00000000001c12e4	bl	__ZNSt3__16vectorI6CGRectNS_9allocatorIS1_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS1_EES8_EES8_NS6_IPKS1_EET_T0_l
00000000001c12e8	add	x22, x22, #0x1
00000000001c12ec	ldp	x9, x8, [x20, #0x180]
00000000001c12f0	sub	x8, x8, x9
00000000001c12f4	cmp	x22, x8, asr #1
00000000001c12f8	b.lo	0x1c1298
00000000001c12fc	add	x0, sp, #0x48
00000000001c1300	mov	w1, #0x8
00000000001c1304	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1308	str	x21, [sp, #0x38]
00000000001c130c	add	x0, sp, #0x38
00000000001c1310	bl	__ZNSt3__16vectorINS0_I6CGRectNS_9allocatorIS1_EEEENS2_IS4_EEE16__destroy_vectorclB8ue170006Ev
00000000001c1314	sub	x0, x29, #0x50
00000000001c1318	mov	w1, #0x8
00000000001c131c	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1320	ldp	x29, x30, [sp, #0xe0]
00000000001c1324	ldp	x20, x19, [sp, #0xd0]
00000000001c1328	ldp	x22, x21, [sp, #0xc0]
00000000001c132c	ldp	x24, x23, [sp, #0xb0]
00000000001c1330	add	sp, sp, #0xf0
00000000001c1334	ret
00000000001c1338	b	0x1c1344
00000000001c133c	mov	x20, x0
00000000001c1340	b	0x1c1360
00000000001c1344	mov	x20, x0
00000000001c1348	add	x0, sp, #0x48
00000000001c134c	mov	w1, #0x8
00000000001c1350	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1354	str	x21, [sp, #0x38]
00000000001c1358	add	x0, sp, #0x38
00000000001c135c	bl	__ZNSt3__16vectorINS0_I6CGRectNS_9allocatorIS1_EEEENS2_IS4_EEE16__destroy_vectorclB8ue170006Ev
00000000001c1360	sub	x0, x29, #0x50
00000000001c1364	mov	w1, #0x8
00000000001c1368	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c136c	ldr	x0, [x19]
00000000001c1370	cbz	x0, 0x1c137c
00000000001c1374	str	x0, [x19, #0x8]
00000000001c1378	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c137c	mov	x0, x20
00000000001c1380	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::CalculateAtomLabelOffsetForRightJustification() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer45CalculateAtomLabelOffsetForRightJustificationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000001c1f54	sub	sp, sp, #0x60
00000000001c1f58	stp	d9, d8, [sp, #0x20]
00000000001c1f5c	stp	x22, x21, [sp, #0x30]
00000000001c1f60	stp	x20, x19, [sp, #0x40]
00000000001c1f64	stp	x29, x30, [sp, #0x50]
00000000001c1f68	add	x29, sp, #0x50
00000000001c1f6c	mov	x19, x0
00000000001c1f70	ldr	x8, [x0, #0x8]
00000000001c1f74	ldr	x8, [x8, #0x190]
00000000001c1f78	cbz	x8, 0x1c200c
00000000001c1f7c	ldrsh	w8, [x19, #0xb0]
00000000001c1f80	cmn	w8, #0x1
00000000001c1f84	b.ne	0x1c2084
00000000001c1f88	add	x1, sp, #0x10
00000000001c1f8c	mov	x0, x19
00000000001c1f90	bl	__ZNK18TextKitTitleDrawer31CharacterIndexForAtomAttachmentER8_NSRange
00000000001c1f94	mov	x20, x0
00000000001c1f98	ldp	x8, x9, [sp, #0x10]
00000000001c1f9c	add	x8, x8, x9
00000000001c1fa0	sub	x21, x8, #0x1
00000000001c1fa4	ldp	x0, x4, [x19, #0x118]
00000000001c1fa8	mov	x2, x20
00000000001c1fac	mov	w3, #0x1
00000000001c1fb0	bl	"_objc_msgSend$boundingRectForGlyphRange:inTextContainer:"
00000000001c1fb4	fmov	d9, d0
00000000001c1fb8	fmov	d8, d2
00000000001c1fbc	subs	x3, x21, x20
00000000001c1fc0	b.ne	0x1c1fd0
00000000001c1fc4	fmov	d0, d9
00000000001c1fc8	fmov	d2, d8
00000000001c1fcc	b	0x1c1fdc
00000000001c1fd0	add	x2, x20, #0x1
00000000001c1fd4	ldp	x0, x4, [x19, #0x118]
00000000001c1fd8	bl	"_objc_msgSend$boundingRectForGlyphRange:inTextContainer:"
00000000001c1fdc	fadd	d0, d0, d2
00000000001c1fe0	fadd	d1, d9, d8
00000000001c1fe4	fsub	d0, d0, d1
00000000001c1fe8	fmov	d1, #0.50000000
00000000001c1fec	fmul	d1, d8, d1
00000000001c1ff0	fadd	d0, d1, d0
00000000001c1ff4	ldp	x29, x30, [sp, #0x50]
00000000001c1ff8	ldp	x20, x19, [sp, #0x40]
00000000001c1ffc	ldp	x22, x21, [sp, #0x30]
00000000001c2000	ldp	d9, d8, [sp, #0x20]
00000000001c2004	add	sp, sp, #0x60
00000000001c2008	ret
00000000001c200c	adrp	x8, 1286 ; 0x6c8000
00000000001c2010	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c2014	bl	_objc_msgSend$currentHandler
00000000001c2018	mov	x29, x29
00000000001c201c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2020	mov	x20, x0
00000000001c2024	adrp	x8, 1286 ; 0x6c8000
00000000001c2028	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c202c	adrp	x2, 1115 ; 0x61d000
00000000001c2030	add	x2, x2, #0x96e ; literal pool for: "InternDistance TextKitTitleDrawer::CalculateAtomLabelOffsetForRightJustification() const"
00000000001c2034	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c2038	mov	x29, x29
00000000001c203c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2040	mov	x21, x0
00000000001c2044	adrp	x8, 1264 ; 0x6b2000
00000000001c2048	add	x8, x8, #0xf98 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c204c	adrp	x3, 1264 ; 0x6b2000
00000000001c2050	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2054	adrp	x5, 1263 ; 0x6b1000
00000000001c2058	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c205c	str	x8, [sp]
00000000001c2060	mov	x0, x20
00000000001c2064	mov	x2, x21
00000000001c2068	mov	w4, #0x4c5
00000000001c206c	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c2070	mov	x0, x21
00000000001c2074	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2078	mov	x0, x20
00000000001c207c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2080	b	0x1c1f7c
00000000001c2084	adrp	x8, 1286 ; 0x6c8000
00000000001c2088	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c208c	bl	_objc_msgSend$currentHandler
00000000001c2090	mov	x29, x29
00000000001c2094	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c2098	mov	x20, x0
00000000001c209c	adrp	x8, 1286 ; 0x6c8000
00000000001c20a0	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c20a4	adrp	x2, 1115 ; 0x61d000
00000000001c20a8	add	x2, x2, #0x96e ; literal pool for: "InternDistance TextKitTitleDrawer::CalculateAtomLabelOffsetForRightJustification() const"
00000000001c20ac	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c20b0	mov	x29, x29
00000000001c20b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c20b8	mov	x21, x0
00000000001c20bc	adrp	x8, 1264 ; 0x6b2000
00000000001c20c0	add	x8, x8, #0xfd8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c20c4	adrp	x3, 1264 ; 0x6b2000
00000000001c20c8	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c20cc	adrp	x5, 1263 ; 0x6b1000
00000000001c20d0	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c20d4	str	x8, [sp]
00000000001c20d8	mov	x0, x20
00000000001c20dc	mov	x2, x21
00000000001c20e0	mov	w4, #0x4c6
00000000001c20e4	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c20e8	mov	x0, x21
00000000001c20ec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c20f0	mov	x0, x20
00000000001c20f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c20f8	b	0x1c1f88
00000000001c20fc	b	0x1c2104
00000000001c2100	b	0x1c2114
00000000001c2104	mov	x19, x0
00000000001c2108	mov	x0, x21
00000000001c210c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2110	b	0x1c2118
00000000001c2114	mov	x19, x0
00000000001c2118	mov	x0, x20
00000000001c211c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2120	mov	x0, x19
00000000001c2124	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::CalculateAtomLabelOffsetForJustification() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer40CalculateAtomLabelOffsetForJustificationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
00000000001c2128	sub	sp, sp, #0x60
00000000001c212c	stp	d9, d8, [sp, #0x20]
00000000001c2130	stp	x22, x21, [sp, #0x30]
00000000001c2134	stp	x20, x19, [sp, #0x40]
00000000001c2138	stp	x29, x30, [sp, #0x50]
00000000001c213c	add	x29, sp, #0x50
00000000001c2140	mov	x19, x0
00000000001c2144	ldr	x8, [x0, #0x8]
00000000001c2148	ldr	x8, [x8, #0x190]
00000000001c214c	cbz	x8, 0x1c21c0
00000000001c2150	ldrsh	w8, [x19, #0xb0]
00000000001c2154	cmn	w8, #0x1
00000000001c2158	b.eq	0x1c2238
00000000001c215c	add	x1, sp, #0x10
00000000001c2160	mov	x0, x19
00000000001c2164	bl	__ZNK18TextKitTitleDrawer31CharacterIndexForAtomAttachmentER8_NSRange
00000000001c2168	mov	x20, x0
00000000001c216c	ldr	x2, [sp, #0x10]
00000000001c2170	movi	d8, #0000000000000000
00000000001c2174	subs	x3, x0, x2
00000000001c2178	b.eq	0x1c2188
00000000001c217c	ldp	x0, x4, [x19, #0x118]
00000000001c2180	bl	"_objc_msgSend$boundingRectForGlyphRange:inTextContainer:"
00000000001c2184	fmov	d8, d2
00000000001c2188	ldp	x0, x4, [x19, #0x118]
00000000001c218c	mov	x2, x20
00000000001c2190	mov	w3, #0x1
00000000001c2194	bl	"_objc_msgSend$boundingRectForGlyphRange:inTextContainer:"
00000000001c2198	fmov	d0, #0.50000000
00000000001c219c	fmul	d0, d2, d0
00000000001c21a0	fadd	d0, d8, d0
00000000001c21a4	fneg	d0, d0
00000000001c21a8	ldp	x29, x30, [sp, #0x50]
00000000001c21ac	ldp	x20, x19, [sp, #0x40]
00000000001c21b0	ldp	x22, x21, [sp, #0x30]
00000000001c21b4	ldp	d9, d8, [sp, #0x20]
00000000001c21b8	add	sp, sp, #0x60
00000000001c21bc	ret
00000000001c21c0	adrp	x8, 1286 ; 0x6c8000
00000000001c21c4	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c21c8	bl	_objc_msgSend$currentHandler
00000000001c21cc	mov	x29, x29
00000000001c21d0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c21d4	mov	x20, x0
00000000001c21d8	adrp	x8, 1286 ; 0x6c8000
00000000001c21dc	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c21e0	adrp	x2, 1115 ; 0x61d000
00000000001c21e4	add	x2, x2, #0x8fc ; literal pool for: "InternDistance TextKitTitleDrawer::CalculateAtomLabelOffsetForJustification() const"
00000000001c21e8	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c21ec	mov	x29, x29
00000000001c21f0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c21f4	mov	x21, x0
00000000001c21f8	adrp	x8, 1264 ; 0x6b2000
00000000001c21fc	add	x8, x8, #0xf98 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2200	adrp	x3, 1264 ; 0x6b2000
00000000001c2204	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2208	adrp	x5, 1263 ; 0x6b1000
00000000001c220c	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2210	str	x8, [sp]
00000000001c2214	mov	x0, x20
00000000001c2218	mov	x2, x21
00000000001c221c	mov	w4, #0x4a6
00000000001c2220	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c2224	mov	x0, x21
00000000001c2228	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c222c	mov	x0, x20
00000000001c2230	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2234	b	0x1c2150
00000000001c2238	adrp	x8, 1286 ; 0x6c8000
00000000001c223c	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
00000000001c2240	bl	_objc_msgSend$currentHandler
00000000001c2244	mov	x29, x29
00000000001c2248	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c224c	mov	x20, x0
00000000001c2250	adrp	x8, 1286 ; 0x6c8000
00000000001c2254	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001c2258	adrp	x2, 1115 ; 0x61d000
00000000001c225c	add	x2, x2, #0x8fc ; literal pool for: "InternDistance TextKitTitleDrawer::CalculateAtomLabelOffsetForJustification() const"
00000000001c2260	bl	"_objc_msgSend$stringWithUTF8String:"
00000000001c2264	mov	x29, x29
00000000001c2268	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001c226c	mov	x21, x0
00000000001c2270	adrp	x8, 1264 ; 0x6b2000
00000000001c2274	add	x8, x8, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2278	adrp	x3, 1264 ; 0x6b2000
00000000001c227c	add	x3, x3, #0xf38 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2280	adrp	x5, 1263 ; 0x6b1000
00000000001c2284	add	x5, x5, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001c2288	str	x8, [sp]
00000000001c228c	mov	x0, x20
00000000001c2290	mov	x2, x21
00000000001c2294	mov	w4, #0x4a7
00000000001c2298	bl	"_objc_msgSend$handleFailureInFunction:file:lineNumber:description:"
00000000001c229c	mov	x0, x21
00000000001c22a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c22a4	mov	x0, x20
00000000001c22a8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c22ac	b	0x1c215c
00000000001c22b0	b	0x1c22b8
00000000001c22b4	b	0x1c22c8
00000000001c22b8	mov	x19, x0
00000000001c22bc	mov	x0, x21
00000000001c22c0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c22c4	b	0x1c22cc
00000000001c22c8	mov	x19, x0
00000000001c22cc	mov	x0, x20
00000000001c22d0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c22d4	mov	x0, x19
00000000001c22d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::CalcTextSizeInTextContainer() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer27CalcTextSizeInTextContainerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
00000000001c1b84	sub	sp, sp, #0x120
00000000001c1b88	stp	d9, d8, [sp, #0xf0]
00000000001c1b8c	stp	x20, x19, [sp, #0x100]
00000000001c1b90	stp	x29, x30, [sp, #0x110]
00000000001c1b94	add	x29, sp, #0x110
00000000001c1b98	mov	x19, x0
00000000001c1b9c	sub	x8, x29, #0x38
00000000001c1ba0	bl	__ZNK18TextKitTitleDrawer31CalcGlyphBoundsAdjustedForLinesEv
00000000001c1ba4	sub	x8, x29, #0x70
00000000001c1ba8	stp	xzr, x8, [x29, #-0x70]
00000000001c1bac	adrp	x9, 974 ; 0x58f000
00000000001c1bb0	ldr	d0, [x9, #0xe70]
00000000001c1bb4	stur	d0, [x29, #-0x60]
00000000001c1bb8	adrp	x9, 0 ; 0x1c1000
00000000001c1bbc	add	x9, x9, #0x384
00000000001c1bc0	adrp	x10, 0 ; 0x1c1000
00000000001c1bc4	add	x10, x10, #0x390
00000000001c1bc8	stp	x9, x10, [x29, #-0x58]
00000000001c1bcc	adrp	x9, 1168 ; 0x651000
00000000001c1bd0	add	x9, x9, #0xed3 ; literal pool for: ""
00000000001c1bd4	ldur	x10, [x29, #-0x38]
00000000001c1bd8	stp	x9, x10, [x29, #-0x48]
00000000001c1bdc	add	x9, sp, #0x50
00000000001c1be0	stp	xzr, x9, [sp, #0x50]
00000000001c1be4	adrp	x10, 974 ; 0x58f000
00000000001c1be8	ldr	d0, [x10, #0xe78]
00000000001c1bec	str	d0, [sp, #0x60]
00000000001c1bf0	adrp	x10, 0 ; 0x1c1000
00000000001c1bf4	add	x10, x10, #0xcf4
00000000001c1bf8	adrp	x11, 0 ; 0x1c1000
00000000001c1bfc	add	x11, x11, #0xd00
00000000001c1c00	stp	x10, x11, [sp, #0x68]
00000000001c1c04	adrp	x10, 1168 ; 0x651000
00000000001c1c08	add	x10, x10, #0xed3 ; literal pool for: ""
00000000001c1c0c	str	x10, [sp, #0x78]
00000000001c1c10	adrp	x10, 1207 ; 0x678000
00000000001c1c14	ldr	x10, [x10, #0x830] ; literal pool symbol address: _NSZeroRect
00000000001c1c18	ldp	q0, q1, [x10]
00000000001c1c1c	stp	q0, q1, [sp, #0x80]
00000000001c1c20	ldp	x11, x10, [x19, #0x180]
00000000001c1c24	sub	x10, x10, x11
00000000001c1c28	asr	x10, x10, #1
00000000001c1c2c	stp	xzr, x10, [sp, #0x40]
00000000001c1c30	adrp	x10, 1207 ; 0x678000
00000000001c1c34	ldr	x10, [x10, #0x8e0] ; literal pool symbol address: __NSConcreteStackBlock
00000000001c1c38	str	x10, [sp, #0x8]
00000000001c1c3c	adrp	x10, 969 ; 0x58a000
00000000001c1c40	ldr	d0, [x10, #0x198]
00000000001c1c44	adrp	x10, 0 ; 0x1c1000
00000000001c1c48	add	x10, x10, #0xd04
00000000001c1c4c	adrp	x11, 1226 ; 0x68b000
00000000001c1c50	add	x11, x11, #0x988
00000000001c1c54	str	d0, [sp, #0x10]
00000000001c1c58	stp	x10, x11, [sp, #0x18]
00000000001c1c5c	stp	x9, x19, [sp, #0x30]
00000000001c1c60	str	x8, [sp, #0x28]
00000000001c1c64	add	x1, sp, #0x40
00000000001c1c68	add	x2, sp, #0x8
00000000001c1c6c	mov	x0, x19
00000000001c1c70	bl	__ZNK18TextKitTitleDrawer22EnumerateGlyphsInLinesERK8_NSRangeU13block_pointerFvmS2_mRK12UTF8IteratorE
00000000001c1c74	ldr	x8, [sp, #0x58]
00000000001c1c78	ldp	d8, d9, [x8, #0x40]
00000000001c1c7c	add	x0, sp, #0x50
00000000001c1c80	mov	w1, #0x8
00000000001c1c84	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1c88	sub	x0, x29, #0x70
00000000001c1c8c	mov	w1, #0x8
00000000001c1c90	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1c94	ldur	x0, [x29, #-0x38]
00000000001c1c98	cbz	x0, 0x1c1ca4
00000000001c1c9c	stur	x0, [x29, #-0x30]
00000000001c1ca0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c1ca4	fmov	d0, d8
00000000001c1ca8	fmov	d1, d9
00000000001c1cac	ldp	x29, x30, [sp, #0x110]
00000000001c1cb0	ldp	x20, x19, [sp, #0x100]
00000000001c1cb4	ldp	d9, d8, [sp, #0xf0]
00000000001c1cb8	add	sp, sp, #0x120
00000000001c1cbc	ret
00000000001c1cc0	mov	x19, x0
00000000001c1cc4	add	x0, sp, #0x50
00000000001c1cc8	mov	w1, #0x8
00000000001c1ccc	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1cd0	sub	x0, x29, #0x70
00000000001c1cd4	mov	w1, #0x8
00000000001c1cd8	bl	0x5731a8 ; symbol stub for: __Block_object_dispose
00000000001c1cdc	ldur	x0, [x29, #-0x38]
00000000001c1ce0	cbz	x0, 0x1c1cec
00000000001c1ce4	stur	x0, [x29, #-0x30]
00000000001c1ce8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c1cec	mov	x0, x19
00000000001c1cf0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::EnumerateGlyphsInLines(_NSRange const&, void (unsigned long, _NSRange const&, unsigned long, UTF8Iterator const&) block_pointer) const`

- **符号原名**：`__ZNK18TextKitTitleDrawer22EnumerateGlyphsInLinesERK8_NSRangeU13block_pointerFvmS2_mRK12UTF8IteratorE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000001c13d0	sub	sp, sp, #0xa0
00000000001c13d4	stp	x26, x25, [sp, #0x50]
00000000001c13d8	stp	x24, x23, [sp, #0x60]
00000000001c13dc	stp	x22, x21, [sp, #0x70]
00000000001c13e0	stp	x20, x19, [sp, #0x80]
00000000001c13e4	stp	x29, x30, [sp, #0x90]
00000000001c13e8	add	x29, sp, #0x90
00000000001c13ec	mov	x21, x1
00000000001c13f0	mov	x20, x0
00000000001c13f4	mov	x0, x2
00000000001c13f8	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001c13fc	mov	x19, x0
00000000001c1400	ldr	x21, [x21]
00000000001c1404	cbz	x21, 0x1c1418
00000000001c1408	ldr	x8, [x20, #0x180]
00000000001c140c	add	x8, x8, x21, lsl #1
00000000001c1410	ldurh	w8, [x8, #-0x2]
00000000001c1414	b	0x1c141c
00000000001c1418	mov	x8, #0x0
00000000001c141c	add	x9, x20, #0x148
00000000001c1420	ldrsb	w10, [x20, #0x15f]
00000000001c1424	tbz	w10, #0x1f, 0x1c142c
00000000001c1428	ldr	x9, [x9]
00000000001c142c	add	x1, x9, x8
00000000001c1430	add	x0, sp, #0x28
00000000001c1434	bl	0x573868 ; symbol stub for: __ZN12UTF8IteratorC1EPKc
00000000001c1438	ldp	x23, x24, [x20, #0x180]
00000000001c143c	cmp	x23, x24
00000000001c1440	b.eq	0x1c14f0
00000000001c1444	ldrh	w25, [x23]
00000000001c1448	add	x0, sp, #0x28
00000000001c144c	bl	0x574b94 ; symbol stub for: __ZNK12UTF8Iterator5AtEndEv
00000000001c1450	tbnz	w0, #0x0, 0x1c14e4
00000000001c1454	add	x0, sp, #0x28
00000000001c1458	bl	0x574b58 ; symbol stub for: __ZNK12UTF8Iterator12GetByteIndexEv
00000000001c145c	cmp	x0, x25
00000000001c1460	b.hs	0x1c14e4
00000000001c1464	add	x0, sp, #0x28
00000000001c1468	bl	0x574b58 ; symbol stub for: __ZNK12UTF8Iterator12GetByteIndexEv
00000000001c146c	mov	x22, x0
00000000001c1470	ldp	x8, x9, [x20, #0xf8]
00000000001c1474	cmp	x8, x9
00000000001c1478	b.eq	0x1c148c
00000000001c147c	ldrb	w22, [x8, x22]
00000000001c1480	cmp	x22, #0x7f
00000000001c1484	b.ne	0x1c1494
00000000001c1488	b	0x1c14d0
00000000001c148c	cmn	x22, #0x1
00000000001c1490	b.eq	0x1c14d0
00000000001c1494	add	x0, sp, #0x28
00000000001c1498	bl	0x574b70 ; symbol stub for: __ZNK12UTF8Iterator13GetUTF16IndexEv
00000000001c149c	mov	x2, x0
00000000001c14a0	ldr	x0, [x20, #0x118]
00000000001c14a4	mov	w3, #0x1
00000000001c14a8	mov	x4, #0x0
00000000001c14ac	bl	"_objc_msgSend$glyphRangeForCharacterRange:actualCharacterRange:"
00000000001c14b0	stp	x0, x1, [sp]
00000000001c14b4	ldr	x8, [x19, #0x10]
00000000001c14b8	mov	x2, sp
00000000001c14bc	add	x4, sp, #0x28
00000000001c14c0	mov	x0, x19
00000000001c14c4	mov	x1, x21
00000000001c14c8	mov	x3, x22
00000000001c14cc	blr	x8
00000000001c14d0	mov	x8, sp
00000000001c14d4	add	x0, sp, #0x28
00000000001c14d8	mov	w1, #0x0
00000000001c14dc	bl	0x57388c ; symbol stub for: __ZN12UTF8IteratorppEi
00000000001c14e0	b	0x1c1448
00000000001c14e4	add	x21, x21, #0x1
00000000001c14e8	add	x23, x23, #0x2
00000000001c14ec	b	0x1c143c
00000000001c14f0	mov	x0, x19
00000000001c14f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c14f8	ldp	x29, x30, [sp, #0x90]
00000000001c14fc	ldp	x20, x19, [sp, #0x80]
00000000001c1500	ldp	x22, x21, [sp, #0x70]
00000000001c1504	ldp	x24, x23, [sp, #0x60]
00000000001c1508	ldp	x26, x25, [sp, #0x50]
00000000001c150c	add	sp, sp, #0xa0
00000000001c1510	ret
00000000001c1514	b	0x1c1528
00000000001c1518	b	0x1c1528
00000000001c151c	b	0x1c1528
00000000001c1520	b	0x1c1528
00000000001c1524	b	0x1c1528
00000000001c1528	mov	x20, x0
00000000001c152c	mov	x0, x19
00000000001c1530	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c1534	mov	x0, x20
00000000001c1538	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::TransformRect(CGRect const&, NSAffineTransform*)`

- **符号原名**：`__ZN18TextKitTitleDrawer13TransformRectERK6CGRectP17NSAffineTransform`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000001c17c0	stp	d13, d12, [sp, #-0x50]!
00000000001c17c4	stp	d11, d10, [sp, #0x10]
00000000001c17c8	stp	d9, d8, [sp, #0x20]
00000000001c17cc	stp	x20, x19, [sp, #0x30]
00000000001c17d0	stp	x29, x30, [sp, #0x40]
00000000001c17d4	add	x29, sp, #0x40
00000000001c17d8	mov	x20, x0
00000000001c17dc	mov	x0, x1
00000000001c17e0	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001c17e4	mov	x19, x0
00000000001c17e8	ldp	d0, d1, [x20]
00000000001c17ec	bl	"_objc_msgSend$transformPoint:"
00000000001c17f0	fmov	d9, d0
00000000001c17f4	fmov	d8, d1
00000000001c17f8	ldp	d0, d1, [x20]
00000000001c17fc	ldr	d2, [x20, #0x10]
00000000001c1800	fadd	d0, d0, d2
00000000001c1804	mov	x0, x19
00000000001c1808	bl	"_objc_msgSend$transformPoint:"
00000000001c180c	fmov	d11, d0
00000000001c1810	fmov	d10, d1
00000000001c1814	ldp	d0, d1, [x20]
00000000001c1818	ldr	d2, [x20, #0x18]
00000000001c181c	fadd	d1, d1, d2
00000000001c1820	mov	x0, x19
00000000001c1824	bl	"_objc_msgSend$transformPoint:"
00000000001c1828	fmov	d12, d0
00000000001c182c	fmov	d13, d1
00000000001c1830	ldp	d0, d1, [x20]
00000000001c1834	ldp	d2, d3, [x20, #0x10]
00000000001c1838	fadd	d0, d0, d2
00000000001c183c	fadd	d1, d1, d3
00000000001c1840	mov	x0, x19
00000000001c1844	bl	"_objc_msgSend$transformPoint:"
00000000001c1848	fcmp	d13, d1
00000000001c184c	fcsel	d2, d13, d1, mi
00000000001c1850	fcsel	d1, d13, d1, gt
00000000001c1854	fcmp	d12, d0
00000000001c1858	fcsel	d3, d12, d0, mi
00000000001c185c	fcsel	d0, d12, d0, gt
00000000001c1860	fcmp	d11, d3
00000000001c1864	fcsel	d3, d11, d3, mi
00000000001c1868	fcmp	d9, d3
00000000001c186c	fcsel	d12, d9, d3, mi
00000000001c1870	fcmp	d10, d2
00000000001c1874	fcsel	d2, d10, d2, mi
00000000001c1878	fcmp	d8, d2
00000000001c187c	fcsel	d13, d8, d2, mi
00000000001c1880	fcmp	d11, d0
00000000001c1884	fcsel	d0, d11, d0, gt
00000000001c1888	fcmp	d9, d0
00000000001c188c	fcsel	d0, d9, d0, gt
00000000001c1890	fcmp	d10, d1
00000000001c1894	fcsel	d1, d10, d1, gt
00000000001c1898	fcmp	d8, d1
00000000001c189c	fcsel	d1, d8, d1, gt
00000000001c18a0	fsub	d8, d0, d12
00000000001c18a4	fsub	d9, d1, d13
00000000001c18a8	mov	x0, x19
00000000001c18ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c18b0	fmov	d0, d12
00000000001c18b4	fmov	d1, d13
00000000001c18b8	fmov	d2, d8
00000000001c18bc	fmov	d3, d9
00000000001c18c0	ldp	x29, x30, [sp, #0x40]
00000000001c18c4	ldp	x20, x19, [sp, #0x30]
00000000001c18c8	ldp	d9, d8, [sp, #0x20]
00000000001c18cc	ldp	d11, d10, [sp, #0x10]
00000000001c18d0	ldp	d13, d12, [sp], #0x50
00000000001c18d4	ret
00000000001c18d8	b	0x1c18e4
00000000001c18dc	b	0x1c18e4
00000000001c18e0	b	0x1c18e4
00000000001c18e4	mov	x20, x0
00000000001c18e8	mov	x0, x19
00000000001c18ec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c18f0	mov	x0, x20
00000000001c18f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::CreateTitleBitMap(CwPortBase&)`

- **符号原名**：`__ZN18TextKitTitleDrawer17CreateTitleBitMapER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
00000000001bf904	sub	sp, sp, #0x90
00000000001bf908	stp	x22, x21, [sp, #0x60]
00000000001bf90c	stp	x20, x19, [sp, #0x70]
00000000001bf910	stp	x29, x30, [sp, #0x80]
00000000001bf914	add	x29, sp, #0x80
00000000001bf918	mov	x8, x1
00000000001bf91c	mov	x19, x0
00000000001bf920	ldr	x9, [x0, #0x8]
00000000001bf924	ldr	x1, [x9, #0x70]
00000000001bf928	mov	x0, x8
00000000001bf92c	bl	__ZN10CwPortBase7SetPageEPK4Page
00000000001bf930	ldr	x0, [x19, #0x8]
00000000001bf934	add	x8, x0, #0x168
00000000001bf938	ldr	q1, [x8]
00000000001bf93c	ldr	q0, [x8, #0x10]
00000000001bf940	stp	q1, q0, [sp]
00000000001bf944	bl	__ZNK8CDObject8GetScaleEv
00000000001bf948	ldr	d0, [x0, #0x8]
00000000001bf94c	fadd	d0, d0, d0
00000000001bf950	dup.2d	v0, v0[0]
00000000001bf954	ldp	q1, q2, [sp]
00000000001bf958	fsub.2d	v1, v1, v0
00000000001bf95c	fadd.2d	v0, v0, v2
00000000001bf960	stp	q1, q0, [sp, #0x40]
00000000001bf964	ldr	x0, [x19, #0x8]
00000000001bf968	bl	__ZNK8CDObject8GetScaleEv
00000000001bf96c	add	x8, sp, #0x30
00000000001bf970	add	x1, sp, #0x40
00000000001bf974	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000001bf978	add	x20, x19, #0xe8
00000000001bf97c	add	x21, sp, #0x20
00000000001bf980	add	x8, sp, #0x20
00000000001bf984	add	x1, sp, #0x30
00000000001bf988	mov	x0, x20
00000000001bf98c	bl	__ZN11RasterImage17SRecreateIfNeededERKN5boost10shared_ptrIS_EERKN2cs12RectTemplateIiEE
00000000001bf990	add	x1, sp, #0x20
00000000001bf994	mov	x0, x20
00000000001bf998	bl	__ZN5boost10shared_ptrI11RasterImageEaSERKS2_
00000000001bf99c	add	x0, x21, #0x8
00000000001bf9a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf9a4	ldr	x0, [x19, #0xe8]
00000000001bf9a8	ldr	x8, [x0]
00000000001bf9ac	ldr	x9, [x8, #0x10]
00000000001bf9b0	add	x21, sp, #0x20
00000000001bf9b4	add	x8, sp, #0x20
00000000001bf9b8	blr	x9
00000000001bf9bc	ldr	x0, [sp, #0x20]
00000000001bf9c0	ldr	x8, [x19, #0x8]
00000000001bf9c4	ldr	x1, [x8, #0x70]
00000000001bf9c8	bl	__ZN10CwPortBase7SetPageEPK4Page
00000000001bf9cc	ldr	x1, [sp, #0x20]
00000000001bf9d0	mov	x0, x19
00000000001bf9d4	mov	w2, #0x0
00000000001bf9d8	bl	__ZN18TextKitTitleDrawer16DrawTitleInPlaceER10CwPortBaseb
00000000001bf9dc	ldr	x8, [x20]
00000000001bf9e0	ldp	q1, q0, [sp, #0x40]
00000000001bf9e4	stur	q1, [x8, #0x18]
00000000001bf9e8	stur	q0, [x8, #0x28]
00000000001bf9ec	add	x8, sp, #0x20
00000000001bf9f0	add	x0, x8, #0x8
00000000001bf9f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf9f8	ldp	x29, x30, [sp, #0x80]
00000000001bf9fc	ldp	x20, x19, [sp, #0x70]
00000000001bfa00	ldp	x22, x21, [sp, #0x60]
00000000001bfa04	add	sp, sp, #0x90
00000000001bfa08	ret
00000000001bfa0c	mov	x19, x0
00000000001bfa10	add	x0, x21, #0x8
00000000001bfa14	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bfa18	mov	x0, x19
00000000001bfa1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::DrawTitleBitMap(CwPortBase&)`

- **符号原名**：`__ZN18TextKitTitleDrawer15DrawTitleBitMapER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000001bf2a8	sub	sp, sp, #0x70
00000000001bf2ac	stp	x22, x21, [sp, #0x40]
00000000001bf2b0	stp	x20, x19, [sp, #0x50]
00000000001bf2b4	stp	x29, x30, [sp, #0x60]
00000000001bf2b8	add	x29, sp, #0x60
00000000001bf2bc	mov	x19, x1
00000000001bf2c0	mov	x20, x0
00000000001bf2c4	ldr	x0, [x0, #0x8]
00000000001bf2c8	bl	__ZNK8CDObject8GetScaleEv
00000000001bf2cc	mov	x21, x0
00000000001bf2d0	ldr	x0, [x20, #0x8]
00000000001bf2d4	ldr	x8, [x0]
00000000001bf2d8	ldr	x9, [x8, #0x1d0]
00000000001bf2dc	add	x8, sp, #0x10
00000000001bf2e0	blr	x9
00000000001bf2e4	add	x8, sp, #0x30
00000000001bf2e8	add	x1, sp, #0x10
00000000001bf2ec	mov	x0, x21
00000000001bf2f0	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000001bf2f4	adrp	x8, 1357 ; 0x70c000
00000000001bf2f8	add	x8, x8, #0x76c
00000000001bf2fc	ldrb	w8, [x8]
00000000001bf300	cbnz	w8, 0x1bf33c
00000000001bf304	ldr	x8, [x19]
00000000001bf308	ldr	x9, [x8, #0x50]
00000000001bf30c	add	x8, sp, #0x10
00000000001bf310	mov	x0, x19
00000000001bf314	blr	x9
00000000001bf318	ldp	d0, d1, [sp, #0x30]
00000000001bf31c	ldp	d2, d3, [sp, #0x10]
00000000001bf320	smax.2s	v0, v0, v2
00000000001bf324	smin.2s	v1, v1, v3
00000000001bf328	cmgt.2s	v0, v1, v0
00000000001bf32c	mov.s	w8, v0[1]
00000000001bf330	fmov	w9, s0
00000000001bf334	and	w8, w8, w9
00000000001bf338	tbz	w8, #0x0, 0x1bf394
00000000001bf33c	ldr	x0, [x20, #0x8]
00000000001bf340	mov	x21, sp
00000000001bf344	mov	x8, sp
00000000001bf348	bl	__ZNK6CDText14GetRasterImageEv
00000000001bf34c	ldr	x8, [sp]
00000000001bf350	ldur	q0, [x8, #0x8]
00000000001bf354	str	q0, [sp, #0x10]
00000000001bf358	add	x0, x21, #0x8
00000000001bf35c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf360	ldr	x0, [x20, #0x8]
00000000001bf364	mov	x20, sp
00000000001bf368	mov	x8, sp
00000000001bf36c	bl	__ZNK6CDText14GetRasterImageEv
00000000001bf370	ldr	x0, [sp]
00000000001bf374	ldr	x8, [x0]
00000000001bf378	ldr	x8, [x8, #0x20]
00000000001bf37c	add	x2, sp, #0x10
00000000001bf380	add	x3, sp, #0x10
00000000001bf384	mov	x1, x19
00000000001bf388	blr	x8
00000000001bf38c	add	x0, x20, #0x8
00000000001bf390	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf394	ldp	x29, x30, [sp, #0x60]
00000000001bf398	ldp	x20, x19, [sp, #0x50]
00000000001bf39c	ldp	x22, x21, [sp, #0x40]
00000000001bf3a0	add	sp, sp, #0x70
00000000001bf3a4	ret
00000000001bf3a8	mov	x19, x0
00000000001bf3ac	add	x0, x20, #0x8
00000000001bf3b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001bf3b4	mov	x0, x19
00000000001bf3b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::DrawTitle(CwPortBase&, bool, bool)`

- **符号原名**：`__ZN18TextKitTitleDrawer9DrawTitleER10CwPortBasebb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000001bede8	stp	x24, x23, [sp, #-0x40]!
00000000001bedec	stp	x22, x21, [sp, #0x10]
00000000001bedf0	stp	x20, x19, [sp, #0x20]
00000000001bedf4	stp	x29, x30, [sp, #0x30]
00000000001bedf8	add	x29, sp, #0x30
00000000001bedfc	sub	sp, sp, #0x1f0
00000000001bee00	mov	x20, x3
00000000001bee04	mov	x21, x2
00000000001bee08	mov	x22, x1
00000000001bee0c	mov	x19, x0
00000000001bee10	ldr	x8, [x0, #0x8]
00000000001bee14	ldr	x0, [x8, #0x70]
00000000001bee18	bl	__ZNK4Page20GetEditingTextObjectEv
00000000001bee1c	ldr	x23, [x19, #0x8]
00000000001bee20	cmp	x0, x23
00000000001bee24	b.eq	0x1beea4
00000000001bee28	adrp	x1, 1221 ; 0x683000
00000000001bee2c	add	x1, x1, #0x6f0
00000000001bee30	adrp	x2, 1241 ; 0x697000
00000000001bee34	add	x2, x2, #0xed8
00000000001bee38	mov	x0, x22
00000000001bee3c	mov	x3, #0x0
00000000001bee40	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000001bee44	cbz	x0, 0x1bee70
00000000001bee48	mov	x0, x19
00000000001bee4c	mov	x1, x22
00000000001bee50	mov	x2, x21
00000000001bee54	mov	x3, x20
00000000001bee58	add	sp, sp, #0x1f0
00000000001bee5c	ldp	x29, x30, [sp, #0x30]
00000000001bee60	ldp	x20, x19, [sp, #0x20]
00000000001bee64	ldp	x22, x21, [sp, #0x10]
00000000001bee68	ldp	x24, x23, [sp], #0x40
00000000001bee6c	b	__ZN18TextKitTitleDrawer16DrawTitleTextKitER10CwPortBasebb
00000000001bee70	mov	x0, sp
00000000001bee74	mov	x1, x23
00000000001bee78	bl	__ZN11TitleDrawerC1ERK6CDText
00000000001bee7c	mov	x0, sp
00000000001bee80	mov	x1, x22
00000000001bee84	mov	x2, x21
00000000001bee88	mov	x3, x20
00000000001bee8c	bl	__ZN11TitleDrawer9DrawTitleER10CwPortBasebb
00000000001bee90	mov	x1, sp
00000000001bee94	mov	x0, x19
00000000001bee98	bl	__ZN15TitleDrawerBase15CopyMetricsFromERKS_
00000000001bee9c	mov	x0, sp
00000000001beea0	bl	__ZN11TitleDrawerD2Ev
00000000001beea4	add	sp, sp, #0x1f0
00000000001beea8	ldp	x29, x30, [sp, #0x30]
00000000001beeac	ldp	x20, x19, [sp, #0x20]
00000000001beeb0	ldp	x22, x21, [sp, #0x10]
00000000001beeb4	ldp	x24, x23, [sp], #0x40
00000000001beeb8	ret
00000000001beebc	mov	x19, x0
00000000001beec0	mov	x0, sp
00000000001beec4	bl	__ZN11TitleDrawerD2Ev
00000000001beec8	mov	x0, x19
00000000001beecc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextKitTitleDrawer::OffsetConsideringRotation(cs::PointTemplate3D<double> const&, double, double) const`

- **符号原名**：`__ZNK18TextKitTitleDrawer25OffsetConsideringRotationERKN2cs15PointTemplate3DIdEEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000001c1e90	sub	sp, sp, #0x60
00000000001c1e94	stp	d13, d12, [sp, #0x10]
00000000001c1e98	stp	d11, d10, [sp, #0x20]
00000000001c1e9c	stp	d9, d8, [sp, #0x30]
00000000001c1ea0	stp	x20, x19, [sp, #0x40]
00000000001c1ea4	stp	x29, x30, [sp, #0x50]
00000000001c1ea8	add	x29, sp, #0x50
00000000001c1eac	fmov	d8, d1
00000000001c1eb0	fmov	d9, d0
00000000001c1eb4	mov	x20, x0
00000000001c1eb8	mov	x19, x8
00000000001c1ebc	ldr	d11, [x1]
00000000001c1ec0	str	d11, [x8]
00000000001c1ec4	ldur	q0, [x1, #0x8]
00000000001c1ec8	str	q0, [sp]
00000000001c1ecc	stur	q0, [x8, #0x8]
00000000001c1ed0	bl	__ZNK15TitleDrawerBase23GetRotationAngleDegreesEv
00000000001c1ed4	fcmp	d0, #0.0
00000000001c1ed8	b.eq	0x1c1f24
00000000001c1edc	mov	x0, x20
00000000001c1ee0	bl	__ZNK15TitleDrawerBase23GetRotationAngleDegreesEv
00000000001c1ee4	adrp	x8, 970 ; 0x58b000
00000000001c1ee8	ldr	d12, [x8, #0x5e0]
00000000001c1eec	fmul	d0, d0, d12
00000000001c1ef0	bl	0x575bd8 ; symbol stub for: _cos
00000000001c1ef4	fmov	d10, d0
00000000001c1ef8	mov	x0, x20
00000000001c1efc	bl	__ZNK15TitleDrawerBase23GetRotationAngleDegreesEv
00000000001c1f00	fmul	d0, d0, d12
00000000001c1f04	bl	0x576238 ; symbol stub for: _sin
00000000001c1f08	fmadd	d1, d9, d10, d11
00000000001c1f0c	fmsub	d1, d8, d0, d1
00000000001c1f10	str	d1, [x19]
00000000001c1f14	ldr	q1, [sp]
00000000001c1f18	fmadd	d1, d8, d10, d1
00000000001c1f1c	fmadd	d0, d9, d0, d1
00000000001c1f20	b	0x1c1f34
00000000001c1f24	fadd	d0, d11, d9
00000000001c1f28	str	d0, [x19]
00000000001c1f2c	ldr	q0, [sp]
00000000001c1f30	fadd	d0, d0, d8
00000000001c1f34	str	d0, [x19, #0x8]
00000000001c1f38	ldp	x29, x30, [sp, #0x50]
00000000001c1f3c	ldp	x20, x19, [sp, #0x40]
00000000001c1f40	ldp	d9, d8, [sp, #0x30]
00000000001c1f44	ldp	d11, d10, [sp, #0x20]
00000000001c1f48	ldp	d13, d12, [sp, #0x10]
00000000001c1f4c	add	sp, sp, #0x60
00000000001c1f50	ret
```

### `TextKitTitleDrawer::GetHorizontalLineOffset() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer23GetHorizontalLineOffsetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000001bfa20	stp	x20, x19, [sp, #-0x20]!
00000000001bfa24	stp	x29, x30, [sp, #0x10]
00000000001bfa28	add	x29, sp, #0x10
00000000001bfa2c	ldrh	w8, [x0, #0xb0]
00000000001bfa30	mov	w9, #0xffff
00000000001bfa34	cmp	w8, w9
00000000001bfa38	ccmp	w8, #0x1, #0x4, ne
00000000001bfa3c	b.ne	0x1bfa60
00000000001bfa40	mov	x19, x0
00000000001bfa44	ldr	x8, [x0, #0x8]
00000000001bfa48	ldr	d0, [x8, #0x1a0]
00000000001bfa4c	fcmp	d0, #0.0
00000000001bfa50	b.eq	0x1bfa68
00000000001bfa54	ldr	x0, [x19, #0x120]
00000000001bfa58	bl	_objc_msgSend$containerSize
00000000001bfa5c	b	0x1bfa74
00000000001bfa60	movi	d0, #0000000000000000
00000000001bfa64	b	0x1bfaa0
00000000001bfa68	ldp	x0, x2, [x19, #0x118]
00000000001bfa6c	bl	"_objc_msgSend$usedRectForTextContainer:"
00000000001bfa70	fmov	d0, d2
00000000001bfa74	ldrh	w8, [x19, #0xb0]
00000000001bfa78	cmp	w8, #0x1
00000000001bfa7c	b.eq	0x1bfa98
00000000001bfa80	movi	d1, #0000000000000000
00000000001bfa84	mov	w9, #0xffff
00000000001bfa88	cmp	w8, w9
00000000001bfa8c	fneg	d0, d0
00000000001bfa90	fcsel	d0, d1, d0, ne
00000000001bfa94	b	0x1bfaa0
00000000001bfa98	fmov	d1, #-0.50000000
00000000001bfa9c	fmul	d0, d0, d1
00000000001bfaa0	ldp	x29, x30, [sp, #0x10]
00000000001bfaa4	ldp	x20, x19, [sp], #0x20
00000000001bfaa8	ret
```

### `TextKitTitleDrawer::~TextKitTitleDrawer()`

- **符号原名**：`__ZN18TextKitTitleDrawerD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000001c27e8	stp	x20, x19, [sp, #-0x20]!
00000000001c27ec	stp	x29, x30, [sp, #0x10]
00000000001c27f0	add	x29, sp, #0x10
00000000001c27f4	mov	x19, x0
00000000001c27f8	adrp	x8, 1225 ; 0x68b000
00000000001c27fc	add	x8, x8, #0x918
00000000001c2800	str	x8, [x0]
00000000001c2804	ldr	x0, [x0, #0x180]
00000000001c2808	cbz	x0, 0x1c2814
00000000001c280c	str	x0, [x19, #0x188]
00000000001c2810	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2814	ldrsb	w8, [x19, #0x15f]
00000000001c2818	tbz	w8, #0x1f, 0x1c2824
00000000001c281c	ldr	x0, [x19, #0x148]
00000000001c2820	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2824	ldr	x0, [x19, #0x140]
00000000001c2828	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c282c	ldr	x0, [x19, #0x138]
00000000001c2830	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2834	ldr	x0, [x19, #0x130]
00000000001c2838	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c283c	ldr	x0, [x19, #0x128]
00000000001c2840	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2844	ldr	x0, [x19, #0x120]
00000000001c2848	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c284c	ldr	x0, [x19, #0x118]
00000000001c2850	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001c2854	ldr	x0, [x19, #0xf8]
00000000001c2858	cbz	x0, 0x1c2864
00000000001c285c	str	x0, [x19, #0x100]
00000000001c2860	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001c2864	mov	x0, x19
00000000001c2868	ldp	x29, x30, [sp, #0x10]
00000000001c286c	ldp	x20, x19, [sp], #0x20
00000000001c2870	b	__ZN15TitleDrawerBaseD2Ev
```

### `TextKitTitleDrawer::TextKitTitleDrawer(CDText const&)`

- **符号原名**：`__ZN18TextKitTitleDrawerC1ERK6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001bed68	stp	x29, x30, [sp, #-0x10]!
00000000001bed6c	mov	x29, sp
00000000001bed70	bl	__ZN15TitleDrawerBaseC2ERK6CDText
00000000001bed74	adrp	x8, 1229 ; 0x68b000
00000000001bed78	add	x8, x8, #0x918
00000000001bed7c	str	x8, [x0]
00000000001bed80	stp	xzr, xzr, [x0, #0x100]
00000000001bed84	str	xzr, [x0, #0xf8]
00000000001bed88	add	x8, x0, #0x118
00000000001bed8c	movi.2d	v0, #0000000000000000
00000000001bed90	stp	q0, q0, [x8]
00000000001bed94	stp	q0, q0, [x8, #0x20]
00000000001bed98	stp	q0, q0, [x8, #0x40]
00000000001bed9c	stp	q0, q0, [x8, #0x60]
00000000001beda0	ldp	x29, x30, [sp], #0x10
00000000001beda4	ret
```

### `TextKitTitleDrawer::TextKitTitleDrawer(CDText const&)`

- **符号原名**：`__ZN18TextKitTitleDrawerC2ERK6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001beda8	stp	x29, x30, [sp, #-0x10]!
00000000001bedac	mov	x29, sp
00000000001bedb0	bl	__ZN15TitleDrawerBaseC2ERK6CDText
00000000001bedb4	adrp	x8, 1229 ; 0x68b000
00000000001bedb8	add	x8, x8, #0x918
00000000001bedbc	str	x8, [x0]
00000000001bedc0	stp	xzr, xzr, [x0, #0x100]
00000000001bedc4	str	xzr, [x0, #0xf8]
00000000001bedc8	add	x8, x0, #0x118
00000000001bedcc	movi.2d	v0, #0000000000000000
00000000001bedd0	stp	q0, q0, [x8]
00000000001bedd4	stp	q0, q0, [x8, #0x20]
00000000001bedd8	stp	q0, q0, [x8, #0x40]
00000000001beddc	stp	q0, q0, [x8, #0x60]
00000000001bede0	ldp	x29, x30, [sp], #0x10
00000000001bede4	ret
```

### `TextKitTitleDrawer::GetClampedRotationAngleDegrees() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer30GetClampedRotationAngleDegreesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
00000000001c1e58	stp	d9, d8, [sp, #-0x20]!
00000000001c1e5c	stp	x29, x30, [sp, #0x10]
00000000001c1e60	add	x29, sp, #0x10
00000000001c1e64	bl	__ZNK15TitleDrawerBase23GetRotationAngleDegreesEv
00000000001c1e68	adrp	x8, 967 ; 0x588000
00000000001c1e6c	ldr	d8, [x8, #0xc68]
00000000001c1e70	fmov	d1, d8
00000000001c1e74	bl	0x575d04 ; symbol stub for: _fmod
00000000001c1e78	fadd	d1, d0, d8
00000000001c1e7c	fcmp	d0, #0.0
00000000001c1e80	fcsel	d0, d1, d0, mi
00000000001c1e84	ldp	x29, x30, [sp, #0x10]
00000000001c1e88	ldp	d9, d8, [sp], #0x20
00000000001c1e8c	ret
```

### `TextKitTitleDrawer::GetBaselineOffset() const`

- **符号原名**：`__ZNK18TextKitTitleDrawer17GetBaselineOffsetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
00000000001bfaac	ldr	x8, [x0, #0x8]
00000000001bfab0	ldp	x8, x9, [x8, #0x120]
00000000001bfab4	cmp	x9, x8
00000000001bfab8	b.eq	0x1bfad8
00000000001bfabc	ldr	d0, [x8, #0x8]
00000000001bfac0	fneg	d0, d0
00000000001bfac4	adrp	x8, 1291 ; 0x6ca000
00000000001bfac8	add	x8, x8, #0xb18
00000000001bfacc	ldr	d1, [x8]
00000000001bfad0	fdiv	d0, d0, d1
00000000001bfad4	ret
00000000001bfad8	movi	d0, #0000000000000000
00000000001bfadc	ret
```

### `TextKitTitleDrawer::SourceStringByteIndexFromDisplayStringByteIndex(unsigned long) const`

- **符号原名**：`__ZNK18TextKitTitleDrawer47SourceStringByteIndexFromDisplayStringByteIndexEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001c1b64	ldp	x8, x9, [x0, #0xf8]
00000000001c1b68	cmp	x8, x9
00000000001c1b6c	b.eq	0x1c1b7c
00000000001c1b70	ldrb	w8, [x8, x1]
00000000001c1b74	cmp	w8, #0x7f
00000000001c1b78	csinv	x1, x8, xzr, ne
00000000001c1b7c	mov	x0, x1
00000000001c1b80	ret
```

### `TextKitTitleDrawer::~TextKitTitleDrawer()`

- **符号原名**：`__ZN18TextKitTitleDrawerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001c271c	stp	x29, x30, [sp, #-0x10]!
00000000001c2720	mov	x29, sp
00000000001c2724	bl	__ZN18TextKitTitleDrawerD2Ev
00000000001c2728	ldp	x29, x30, [sp], #0x10
00000000001c272c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

