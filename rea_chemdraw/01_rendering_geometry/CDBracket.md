# 类反汇编规范：`CDBracket`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：97

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDBracket::GetInverseAspectRatio()` | 12 | Medium |
| `CDBracket::CDBracket(Page const*, CDXBracketType)` | 23 | Medium |
| `CDBracket::CDBracket(Page const*, CDXBracketType)` | 23 | Medium |
| `CDBracket::SetPos(cs::PointTemplate3D<double> const&)` | 21 | Medium |
| `CDBracket::SetStartAndEnd(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 73 | Complex |
| `CDBracket::Validate() const` | 19 | Medium |
| `CDBracket::CalcTags() const` | 31 | Medium |
| `CDBracket::GetOwnBounds() const` | 236 | Complex |
| `CDBracket::GetScaledNormal() const` | 25 | Medium |
| `CDBracket::GetLength() const` | 16 | Medium |
| `CDBracket::PrepareChemistryChanged() const` | 145 | Complex |
| `CDBracket::SetPaletteTool() const` | 9 | Medium |
| `CDBracket::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const` | 45 | Complex |
| `CDBracket::Near(cs::PointTemplate3D<double> const&) const` | 183 | Complex |
| `CDBracket::IsInPolygon(CwPoly const&) const` | 17 | Medium |
| `CDBracket::GetSubObjectHitPoint(int) const` | 15 | Medium |
| `CDBracket::HighlightObject(ObjectHighlighterBase const&) const` | 60 | Complex |
| `CDBracket::HighlightError(ObjectHighlighterBase const&) const` | 49 | Complex |
| `CDBracket::DrawChildHighlightForObject(ObjectHighlighterBase const&, CDObject&) const` | 54 | Complex |
| `CDBracket::GetChildHighlightObjects() const` | 146 | Complex |
| `CDBracket::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 12 | Medium |
| `CDBracket::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 35 | Complex |
| `CDBracket::SetType(CDXBracketType)` | 49 | Complex |
| `CDBracket::IsMolecularWeightOverride() const` | 2 | Trivial/Inline |
| `CDBracket::SetBracketUsage(CDXBracketUsage)` | 107 | Complex |
| `CDBracket::SetPolymerRepeatPattern(CDXPolymerRepeatPattern, bool)` | 70 | Complex |
| `CDBracket::SetPolymerFlipType(CDXPolymerFlipType, bool)` | 70 | Complex |
| `CDBracket::ValidSetting(CDXDatumID) const` | 5 | Medium |
| `CDBracket::SetMolecularWeightOverride(bool)` | 35 | Complex |
| `CDBracket::RefreshOverrideBracket()` | 22 | Medium |
| `CDBracket::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDBracket::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)` | 127 | Complex |
| `CDBracket::HideTag(CDObjectTag*)` | 232 | Complex |
| `CDBracket::ValidateUsageLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 139 | Complex |
| `CDBracket::ValidateOverrideRangeLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 132 | Complex |
| `CDBracket::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 312 | Complex |
| `CDBracket::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 114 | Complex |
| `CDBracket::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 49 | Complex |
| `CDBracket::DrawBrace(CwPortBase&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&) const` | 360 | Complex |
| `CDBracket::DrawBracket(CwPortBase&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&) const` | 75 | Complex |
| `CDBracket::GetStandardOffset() const` | 2 | Trivial/Inline |
| `CDBracket::DrawParen(CwPortBase&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&) const` | 70 | Complex |
| `CDBracket::DrawGraphic(CwPortBase&) const` | 54 | Complex |
| `CDBracket::Transform(cs::MatrixTemplate2D<double> const&)` | 37 | Complex |
| `CDBracket::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 86 | Complex |
| `CDBracket::WriteCDX(CdSelection const&, int&) const` | 94 | Complex |
| `CDBracket::CollectUsageInfo() const` | 161 | Complex |
| `CDBracket::CollectOverrideInfo() const` | 104 | Complex |
| `CDBracket::HandleRepeatInfo() const` | 70 | Complex |
| `CDBracket::HandleFlipInfo() const` | 70 | Complex |
| `CDBracket::RequiresPositioning(CDObjectTag const&) const` | 236 | Complex |
| `CDBracket::TagNeedsPlacement(CDObjectTag const*) const` | 9 | Medium |
| `CDBracket::PlaceTags() const` | 421 | Complex |
| `CDBracket::GetOffsetForTag(CDObjectTag const&) const` | 13 | Medium |
| `CDBracket::UpdateUsageTagVisibilities() const` | 30 | Medium |
| `CDBracket::EditPrimaryTag()` | 35 | Complex |
| `CDBracket::ShowOverrideRangeTag()` | 5 | Medium |
| `CDBracket::EditSecondaryTag()` | 28 | Medium |
| `CDBracket::ShowOverrideMolecularWeightTag()` | 5 | Medium |
| `CDBracket::HandleUsageAndOverrideInfo() const` | 82 | Complex |
| `CDBracket::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 33 | Complex |
| `CDBracket::GetPairedBracket() const` | 60 | Complex |
| `CDBracket::GetNormal() const` | 7 | Medium |
| `CDBracket::GetIdealLength() const` | 25 | Medium |
| `CDBracket::InvertDirection()` | 18 | Medium |
| `CDBracket::GetMolecularWeightOverrideValue() const` | 44 | Complex |
| `CDBracket::GetMolecularWeightOverrideString() const` | 66 | Complex |
| `CDBracket::GetMultiplierFromMolecularWeightOverrideRangeLabel() const` | 44 | Complex |
| `CDBracket::GetMolecularWeightOverrideRangeLabelString() const` | 53 | Complex |
| `CDBracket::HasMultiplier() const` | 4 | Trivial/Inline |
| `CDBracket::AdjustMultiplier(double)` | 216 | Complex |
| `CDBracket::IsDominated() const` | 2 | Trivial/Inline |
| `CDBracket::GetMultiplier() const` | 26 | Medium |
| `CDBracket::IsDominating() const` | 20 | Medium |
| `CDBracket::SetDominated(bool)` | 2 | Trivial/Inline |
| `CDBracket::ChemistryChanged()` | 4 | Trivial/Inline |
| `CDBracket::EnableIfOverrideOrUnspecifiedBracketSelected(EnableVisitor*)` | 24 | Medium |
| `CDBracket::EnableIfBracketsSelectedWithoutOverrides(EnableVisitor*)` | 42 | Complex |
| `CDBracket::ContextBracketUsageAddOverrideTag(CdSelection const&, unsigned int)` | 40 | Complex |
| `CDBracket::GetOrCreateTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 112 | Complex |
| `CDBracket::UpdateMolecularWeightOverrideInformation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 97 | Complex |
| `CDBracket::HandleOverrideTagUpdate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 254 | Complex |
| `CDBracket::UpdateUsageInformation(CDXBracketUsage const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 161 | Complex |
| `CDBracket::ReadUsageFromCDX(CDXBracketUsage)` | 98 | Complex |
| `CDBracket::CheckBracketTagValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 63 | Complex |
| `CDBracket::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 26 | Medium |
| `CDBracket::GetEnumerationRange() const` | 62 | Complex |
| `CDBracket::IsEnumerable() const` | 8 | Medium |
| `CDBracket::DeleteInternal()` | 1 | Trivial/Inline |
| `CDBracket::CreateUndoDeleteObject()` | 24 | Medium |
| `CDBracket::~CDBracket()` | 31 | Medium |
| `CDBracket::~CDBracket()` | 32 | Medium |
| `CDBracket::CanBeInFragment() const` | 2 | Trivial/Inline |
| `CDBracket::GetPos() const` | 6 | Medium |
| `CDBracket::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDBracket::Select()` | 1 | Trivial/Inline |
| `CDBracket::AddToPage(Page&)` | 4 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDBracket::PlaceTags() const`

- **符号原名**：`__ZNK9CDBracket9PlaceTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：421 行

```asm
00000000001ae18c	sub	sp, sp, #0x170
00000000001ae190	stp	d13, d12, [sp, #0xf0]
00000000001ae194	stp	d11, d10, [sp, #0x100]
00000000001ae198	stp	d9, d8, [sp, #0x110]
00000000001ae19c	stp	x26, x25, [sp, #0x120]
00000000001ae1a0	stp	x24, x23, [sp, #0x130]
00000000001ae1a4	stp	x22, x21, [sp, #0x140]
00000000001ae1a8	stp	x20, x19, [sp, #0x150]
00000000001ae1ac	stp	x29, x30, [sp, #0x160]
00000000001ae1b0	add	x29, sp, #0x160
00000000001ae1b4	mov	x19, x0
00000000001ae1b8	stp	xzr, xzr, [x29, #-0x88]
00000000001ae1bc	stur	xzr, [x29, #-0x78]
00000000001ae1c0	ldr	x24, [x0, #0xb0]
00000000001ae1c4	add	x21, x0, #0xb8
00000000001ae1c8	cmp	x24, x21
00000000001ae1cc	b.eq	0x1ae2d0
00000000001ae1d0	sub	x8, x29, #0x88
00000000001ae1d4	add	x20, x8, #0x10
00000000001ae1d8	mov	x22, #0x7ffffffffffffff8
00000000001ae1dc	mov	x23, #0x1fffffffffffffff
00000000001ae1e0	ldr	x1, [x24, #0x20]
00000000001ae1e4	ldrb	w8, [x1, #0x3c]
00000000001ae1e8	cbz	w8, 0x1ae298
00000000001ae1ec	bl	__ZNK9CDBracket19RequiresPositioningERK11CDObjectTag
00000000001ae1f0	cbz	w0, 0x1ae298
00000000001ae1f4	ldp	x8, x9, [x29, #-0x80]
00000000001ae1f8	cmp	x8, x9
00000000001ae1fc	b.eq	0x1ae210
00000000001ae200	ldr	x9, [x24, #0x20]
00000000001ae204	str	x9, [x8], #0x8
00000000001ae208	stur	x8, [x29, #-0x80]
00000000001ae20c	b	0x1ae298
00000000001ae210	ldur	x9, [x29, #-0x88]
00000000001ae214	sub	x8, x8, x9
00000000001ae218	asr	x25, x8, #3
00000000001ae21c	add	x9, x25, #0x1
00000000001ae220	lsr	x10, x9, #61
00000000001ae224	cbnz	x10, 0x1ae79c
00000000001ae228	asr	x10, x8, #2
00000000001ae22c	cmp	x10, x9
00000000001ae230	csel	x9, x10, x9, hi
00000000001ae234	cmp	x8, x22
00000000001ae238	csel	x1, x9, x23, lo
00000000001ae23c	cbz	x1, 0x1ae24c
00000000001ae240	mov	x0, x20
00000000001ae244	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001ae248	b	0x1ae250
00000000001ae24c	mov	x0, #0x0
00000000001ae250	add	x9, x0, x25, lsl #3
00000000001ae254	ldr	x8, [x24, #0x20]
00000000001ae258	mov	x10, x9
00000000001ae25c	str	x8, [x10], #0x8
00000000001ae260	ldp	x11, x8, [x29, #-0x88]
00000000001ae264	cmp	x8, x11
00000000001ae268	b.eq	0x1ae280
00000000001ae26c	ldr	x12, [x8, #-0x8]!
00000000001ae270	str	x12, [x9, #-0x8]!
00000000001ae274	cmp	x8, x11
00000000001ae278	b.ne	0x1ae26c
00000000001ae27c	ldur	x8, [x29, #-0x88]
00000000001ae280	add	x11, x0, x1, lsl #3
00000000001ae284	stp	x9, x10, [x29, #-0x88]
00000000001ae288	stur	x11, [x29, #-0x78]
00000000001ae28c	cbz	x8, 0x1ae298
00000000001ae290	mov	x0, x8
00000000001ae294	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ae298	ldr	x9, [x24, #0x8]
00000000001ae29c	cbz	x9, 0x1ae2b0
00000000001ae2a0	mov	x8, x9
00000000001ae2a4	ldr	x9, [x9]
00000000001ae2a8	cbnz	x9, 0x1ae2a0
00000000001ae2ac	b	0x1ae2c4
00000000001ae2b0	ldr	x8, [x24, #0x10]
00000000001ae2b4	ldr	x9, [x8]
00000000001ae2b8	cmp	x9, x24
00000000001ae2bc	mov	x24, x8
00000000001ae2c0	b.ne	0x1ae2b0
00000000001ae2c4	mov	x24, x8
00000000001ae2c8	cmp	x8, x21
00000000001ae2cc	b.ne	0x1ae1e0
00000000001ae2d0	ldrsb	w8, [x19, #0x16f]
00000000001ae2d4	tbnz	w8, #0x1f, 0x1ae2e4
00000000001ae2d8	and	x8, x8, #0xff
00000000001ae2dc	cbnz	x8, 0x1ae364
00000000001ae2e0	b	0x1ae2ec
00000000001ae2e4	ldr	x8, [x19, #0x160]
00000000001ae2e8	cbnz	x8, 0x1ae364
00000000001ae2ec	ldrsb	w8, [x19, #0x1b7]
00000000001ae2f0	tbnz	w8, #0x1f, 0x1ae300
00000000001ae2f4	and	x8, x8, #0xff
00000000001ae2f8	cbnz	x8, 0x1ae364
00000000001ae2fc	b	0x1ae308
00000000001ae300	ldr	x8, [x19, #0x1a8]
00000000001ae304	cbnz	x8, 0x1ae364
00000000001ae308	ldrsb	w8, [x19, #0x1cf]
00000000001ae30c	tbnz	w8, #0x1f, 0x1ae31c
00000000001ae310	and	x8, x8, #0xff
00000000001ae314	cbnz	x8, 0x1ae364
00000000001ae318	b	0x1ae324
00000000001ae31c	ldr	x8, [x19, #0x1c0]
00000000001ae320	cbnz	x8, 0x1ae364
00000000001ae324	ldrsb	w8, [x19, #0x19f]
00000000001ae328	tbnz	w8, #0x1f, 0x1ae338
00000000001ae32c	and	x8, x8, #0xff
00000000001ae330	cbnz	x8, 0x1ae364
00000000001ae334	b	0x1ae340
00000000001ae338	ldr	x8, [x19, #0x190]
00000000001ae33c	cbnz	x8, 0x1ae364
00000000001ae340	ldrsb	w8, [x19, #0x187]
00000000001ae344	tbnz	w8, #0x1f, 0x1ae350
00000000001ae348	and	x8, x8, #0xff
00000000001ae34c	b	0x1ae354
00000000001ae350	ldr	x8, [x19, #0x178]
00000000001ae354	cbnz	x8, 0x1ae364
00000000001ae358	ldp	x0, x8, [x29, #-0x88]
00000000001ae35c	cmp	x0, x8
00000000001ae360	b.eq	0x1ae768
00000000001ae364	ldp	d0, d1, [x19, #0x118]
00000000001ae368	stp	d0, d1, [x29, #-0xa0]
00000000001ae36c	ldp	d2, d3, [x19, #0x128]
00000000001ae370	stur	d2, [x29, #-0x90]
00000000001ae374	ldp	d4, d5, [x19, #0x138]
00000000001ae378	stp	d3, d4, [sp, #0xa8]
00000000001ae37c	fcmp	d0, d3
00000000001ae380	str	d5, [sp, #0xb8]
00000000001ae384	b.ne	0x1ae390
00000000001ae388	fabd	d8, d1, d4
00000000001ae38c	b	0x1ae3b4
00000000001ae390	fcmp	d1, d4
00000000001ae394	b.ne	0x1ae3a0
00000000001ae398	fabd	d8, d0, d3
00000000001ae39c	b	0x1ae3b4
00000000001ae3a0	fsub	d6, d3, d0
00000000001ae3a4	fsub	d7, d4, d1
00000000001ae3a8	fmul	d7, d7, d7
00000000001ae3ac	fmadd	d6, d6, d6, d7
00000000001ae3b0	fsqrt	d8, d6
00000000001ae3b4	fsub	d10, d0, d3
00000000001ae3b8	fsub	d11, d1, d4
00000000001ae3bc	fsub	d9, d2, d5
00000000001ae3c0	adrp	x8, 1314 ; 0x6d0000
00000000001ae3c4	add	x8, x8, #0x8c0
00000000001ae3c8	ldaprb	w8, [x8]
00000000001ae3cc	adrp	x20, 1314 ; 0x6d0000
00000000001ae3d0	add	x20, x20, #0x890
00000000001ae3d4	tbz	w8, #0x0, 0x1ae7a8
00000000001ae3d8	fdiv	d0, d10, d8
00000000001ae3dc	fdiv	d1, d11, d8
00000000001ae3e0	adrp	x8, 1314 ; 0x6d0000
00000000001ae3e4	ldrb	w9, [x8, #0x8c8]
00000000001ae3e8	fdiv	d8, d9, d8
00000000001ae3ec	cmp	w9, #0x1
00000000001ae3f0	b.ne	0x1ae404
00000000001ae3f4	ldp	d3, d2, [x20]
00000000001ae3f8	ldp	d5, d4, [x20, #0x10]
00000000001ae3fc	ldp	d7, d6, [x20, #0x20]
00000000001ae400	b	0x1ae444
00000000001ae404	mov	w9, #0x1
00000000001ae408	strb	w9, [x8, #0x8c8]
00000000001ae40c	ldp	d2, d4, [x20]
00000000001ae410	adrp	x8, 987 ; 0x589000
00000000001ae414	ldr	d6, [x8, #0x888]
00000000001ae418	fnmsub	d3, d2, d6, d4
00000000001ae41c	fmadd	d2, d4, d6, d2
00000000001ae420	stp	d3, d2, [x20]
00000000001ae424	ldp	d4, d7, [x20, #0x10]
00000000001ae428	fnmsub	d5, d4, d6, d7
00000000001ae42c	fmadd	d4, d7, d6, d4
00000000001ae430	stp	d5, d4, [x20, #0x10]
00000000001ae434	ldp	d16, d17, [x20, #0x20]
00000000001ae438	fnmsub	d7, d16, d6, d17
00000000001ae43c	fmadd	d6, d17, d6, d16
00000000001ae440	stp	d7, d6, [x20, #0x20]
00000000001ae444	fmul	d5, d1, d5
00000000001ae448	fmadd	d3, d3, d0, d5
00000000001ae44c	fadd	d9, d7, d3
00000000001ae450	fmul	d1, d1, d4
00000000001ae454	fmadd	d0, d2, d0, d1
00000000001ae458	fadd	d10, d6, d0
00000000001ae45c	stp	d9, d10, [sp, #0x90]
00000000001ae460	str	d8, [sp, #0xa0]
00000000001ae464	ldp	d2, d0, [x29, #-0xa0]
00000000001ae468	ldur	d1, [x29, #-0x90]
00000000001ae46c	ldp	d5, d6, [sp, #0xa8]
00000000001ae470	fcmp	d0, d6
00000000001ae474	b.le	0x1ae4a8
00000000001ae478	stp	d5, d6, [x29, #-0xa0]
00000000001ae47c	ldr	d16, [sp, #0xb8]
00000000001ae480	stur	d16, [x29, #-0x90]
00000000001ae484	fmov	d3, d1
00000000001ae488	fmov	d4, d0
00000000001ae48c	stp	d2, d0, [sp, #0xa8]
00000000001ae490	str	d1, [sp, #0xb8]
00000000001ae494	fmov	d7, d2
00000000001ae498	fmov	d1, d16
00000000001ae49c	fmov	d0, d6
00000000001ae4a0	fmov	d2, d5
00000000001ae4a4	b	0x1ae4b4
00000000001ae4a8	ldr	d3, [sp, #0xb8]
00000000001ae4ac	fmov	d4, d6
00000000001ae4b0	fmov	d7, d5
00000000001ae4b4	stp	d2, d0, [sp, #0x78]
00000000001ae4b8	str	d1, [sp, #0x88]
00000000001ae4bc	stp	d7, d4, [sp, #0x60]
00000000001ae4c0	str	d3, [sp, #0x70]
00000000001ae4c4	ldr	x20, [x19, #0x1d0]
00000000001ae4c8	cbz	x20, 0x1ae524
00000000001ae4cc	ldrb	w8, [x20, #0x3c]
00000000001ae4d0	cbz	w8, 0x1ae524
00000000001ae4d4	ldr	w8, [x20, #0x218]
00000000001ae4d8	cbnz	w8, 0x1ae524
00000000001ae4dc	mov	x0, x19
00000000001ae4e0	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001ae4e4	ldr	x8, [x20, #0x108]
00000000001ae4e8	ldr	d1, [x8, #0x8]
00000000001ae4ec	fadd	d0, d0, d1
00000000001ae4f0	fmov	d1, #0.50000000
00000000001ae4f4	fmul	d0, d0, d1
00000000001ae4f8	fmul	d1, d9, d0
00000000001ae4fc	fmul	d2, d0, d10
00000000001ae500	fmul	d0, d0, d8
00000000001ae504	stp	d1, d2, [sp, #0x28]
00000000001ae508	str	d0, [sp, #0x38]
00000000001ae50c	add	x1, sp, #0x78
00000000001ae510	add	x2, sp, #0x60
00000000001ae514	fmov	d0, #1.00000000
00000000001ae518	add	x3, sp, #0x28
00000000001ae51c	mov	x0, x20
00000000001ae520	bl	__Z19PositionTagNearLineP11CDObjectTagRKN2cs15PointTemplate3DIdEES5_dS5_
00000000001ae524	ldr	x20, [x19, #0x1e0]
00000000001ae528	cbz	x20, 0x1ae584
00000000001ae52c	ldrb	w8, [x20, #0x3c]
00000000001ae530	cbz	w8, 0x1ae584
00000000001ae534	ldr	w8, [x20, #0x218]
00000000001ae538	cbnz	w8, 0x1ae584
00000000001ae53c	mov	x0, x19
00000000001ae540	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001ae544	ldr	x8, [x20, #0x108]
00000000001ae548	ldr	d1, [x8, #0x8]
00000000001ae54c	fadd	d0, d0, d1
00000000001ae550	fmov	d1, #0.50000000
00000000001ae554	fmul	d0, d0, d1
00000000001ae558	fmul	d1, d9, d0
00000000001ae55c	fmul	d2, d0, d10
00000000001ae560	fmul	d0, d0, d8
00000000001ae564	stp	d1, d2, [sp, #0x28]
00000000001ae568	str	d0, [sp, #0x38]
00000000001ae56c	add	x1, sp, #0x78
00000000001ae570	add	x2, sp, #0x60
; ... (truncated 171 instructions)
```

### `CDBracket::DrawBrace(CwPortBase&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK9CDBracket9DrawBraceER10CwPortBaseRKN2cs15PointTemplate3DIdEES6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：360 行

```asm
00000000001ac8b4	stp	d11, d10, [sp, #-0x60]!
00000000001ac8b8	stp	d9, d8, [sp, #0x10]
00000000001ac8bc	stp	x28, x27, [sp, #0x20]
00000000001ac8c0	stp	x22, x21, [sp, #0x30]
00000000001ac8c4	stp	x20, x19, [sp, #0x40]
00000000001ac8c8	stp	x29, x30, [sp, #0x50]
00000000001ac8cc	add	x29, sp, #0x50
00000000001ac8d0	sub	sp, sp, #0x2a0
00000000001ac8d4	mov	x21, x3
00000000001ac8d8	mov	x20, x2
00000000001ac8dc	mov	x19, x1
00000000001ac8e0	mov	x22, x0
00000000001ac8e4	bl	__ZNK9CDBracket9GetLengthEv
00000000001ac8e8	fmov	d8, d0
00000000001ac8ec	mov	x0, x22
00000000001ac8f0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001ac8f4	ldp	d1, d2, [x20]
00000000001ac8f8	ldp	d3, d4, [x21]
00000000001ac8fc	fsub	d1, d1, d3
00000000001ac900	fsub	d2, d2, d4
00000000001ac904	mov	x0, x19
00000000001ac908	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000001ac90c	stur	xzr, [x29, #-0x60]
00000000001ac910	ldr	q0, [x21]
00000000001ac914	ldr	q1, [x20]
00000000001ac918	fsub.2d	v1, v1, v0
00000000001ac91c	ext.16b	v1, v1, v1, #0x8
00000000001ac920	fadd.2d	v2, v0, v1
00000000001ac924	fsub.2d	v0, v0, v1
00000000001ac928	mov.d	v2[1], v0[1]
00000000001ac92c	stur	q2, [x29, #-0x70]
00000000001ac930	mov	w0, #0x4c
00000000001ac934	bl	__Z18IsFeatureAvailable7Feature
00000000001ac938	cmp	w0, #0x0
00000000001ac93c	mov	x8, #0x3fb0000000000000
00000000001ac940	fmov	d0, x8
00000000001ac944	adrp	x8, 995 ; 0x58f000
00000000001ac948	ldr	d1, [x8, #0x798]
00000000001ac94c	fcsel	d0, d1, d0, ne
00000000001ac950	fmul	d0, d8, d0
00000000001ac954	sub	x0, x29, #0x70
00000000001ac958	mov	x1, x21
00000000001ac95c	bl	__ZN2cs12FixedScale2DINS_15PointTemplate3DIdEEdEEvPT_RKS3_T0_
00000000001ac960	ldur	q1, [x29, #-0x70]
00000000001ac964	ldr	q0, [x21]
00000000001ac968	stp	q0, q1, [sp, #0x60]
00000000001ac96c	ldur	d8, [x29, #-0x60]
00000000001ac970	ldr	d9, [x21, #0x10]
00000000001ac974	ldr	x8, [x22, #0x70]
00000000001ac978	ldr	x1, [x8, #0x8]
00000000001ac97c	sub	x0, x29, #0x80
00000000001ac980	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000001ac984	ldr	x1, [x22, #0x70]
00000000001ac988	add	x0, sp, #0xb0
00000000001ac98c	bl	__ZN8CDSplineC1EPK4Page
00000000001ac990	add	x1, x22, #0x98
00000000001ac994	add	x0, sp, #0xb0
00000000001ac998	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000001ac99c	ldp	q1, q0, [sp, #0x60]
00000000001ac9a0	fsub.2d	v2, v0, v1
00000000001ac9a4	fsub	d8, d8, d9
00000000001ac9a8	ldr	d0, [x21, #0x10]
00000000001ac9ac	fadd	d0, d8, d0
00000000001ac9b0	ldr	q1, [x21]
00000000001ac9b4	fadd.2d	v1, v2, v1
00000000001ac9b8	stp	q2, q1, [sp, #0x70]
00000000001ac9bc	str	d0, [sp, #0x90]
00000000001ac9c0	add	x0, sp, #0xb0
00000000001ac9c4	add	x1, sp, #0x80
00000000001ac9c8	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001ac9cc	ldr	d0, [x21, #0x10]
00000000001ac9d0	fadd	d0, d8, d0
00000000001ac9d4	ldr	q1, [x21]
00000000001ac9d8	ldr	q2, [sp, #0x70]
00000000001ac9dc	fadd.2d	v1, v2, v1
00000000001ac9e0	str	q1, [sp, #0x80]
00000000001ac9e4	str	d0, [sp, #0x90]
00000000001ac9e8	add	x0, sp, #0xb0
00000000001ac9ec	add	x1, sp, #0x80
00000000001ac9f0	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001ac9f4	mov	x8, #0x1ece
00000000001ac9f8	movk	x8, #0x568, lsl #16
00000000001ac9fc	movk	x8, #0xac86, lsl #32
00000000001aca00	movk	x8, #0x3fdc, lsl #48
00000000001aca04	dup.2d	v0, x8
00000000001aca08	ldr	q1, [sp, #0x70]
00000000001aca0c	fmul.2d	v2, v1, v0
00000000001aca10	adrp	x8, 995 ; 0x58f000
00000000001aca14	ldr	d0, [x8, #0x7b8]
00000000001aca18	fmul	d9, d8, d0
00000000001aca1c	ldr	d0, [x21, #0x10]
00000000001aca20	fadd	d0, d9, d0
00000000001aca24	ldr	q1, [x21]
00000000001aca28	str	q2, [sp, #0x40]
00000000001aca2c	fadd.2d	v1, v2, v1
00000000001aca30	str	q1, [sp, #0x80]
00000000001aca34	str	d0, [sp, #0x90]
00000000001aca38	add	x0, sp, #0xb0
00000000001aca3c	add	x1, sp, #0x80
00000000001aca40	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001aca44	adrp	x8, 995 ; 0x58f000
00000000001aca48	ldr	d0, [x8, #0x7c0]
00000000001aca4c	ldr	q1, [sp, #0x70]
00000000001aca50	fmul.d	d0, d0, v1[0]
00000000001aca54	ldr	d1, [x21, #0x10]
00000000001aca58	ldr	q2, [sp, #0x40]
00000000001aca5c	dup.2d	v3, v2[1]
00000000001aca60	ldr	q2, [x21]
00000000001aca64	mov.d	v3[1], v0[0]
00000000001aca68	str	q3, [sp, #0x30]
00000000001aca6c	fsub.2d	v0, v2, v3
00000000001aca70	str	q0, [sp, #0x80]
00000000001aca74	str	d1, [sp, #0x90]
00000000001aca78	add	x0, sp, #0xb0
00000000001aca7c	add	x1, sp, #0x80
00000000001aca80	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001aca84	ldr	q0, [sp, #0x70]
00000000001aca88	ext.16b	v3, v0, v0, #0x8
00000000001aca8c	ldr	d0, [x21, #0x10]
00000000001aca90	ldr	q1, [x21]
00000000001aca94	fsub.2d	v2, v1, v3
00000000001aca98	str	q3, [sp, #0x50]
00000000001aca9c	fadd.2d	v1, v1, v3
00000000001acaa0	mov.d	v2[1], v1[1]
00000000001acaa4	str	q2, [sp, #0x80]
00000000001acaa8	str	d0, [sp, #0x90]
00000000001acaac	add	x0, sp, #0xb0
00000000001acab0	add	x1, sp, #0x80
00000000001acab4	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acab8	ldr	d0, [x21, #0x10]
00000000001acabc	ldr	q1, [x21]
00000000001acac0	ldr	q3, [sp, #0x50]
00000000001acac4	fsub.2d	v2, v1, v3
00000000001acac8	fadd.2d	v1, v1, v3
00000000001acacc	mov.d	v2[1], v1[1]
00000000001acad0	str	q2, [sp, #0x80]
00000000001acad4	str	d0, [sp, #0x90]
00000000001acad8	add	x0, sp, #0xb0
00000000001acadc	add	x1, sp, #0x80
00000000001acae0	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acae4	ldr	d0, [x20, #0x10]
00000000001acae8	ldr	d1, [x21, #0x10]
00000000001acaec	fadd	d0, d0, d1
00000000001acaf0	ldr	q1, [x20]
00000000001acaf4	ldr	q2, [x21]
00000000001acaf8	fadd.2d	v1, v1, v2
00000000001acafc	fmov.2d	v2, #0.50000000
00000000001acb00	fmul.2d	v3, v1, v2
00000000001acb04	fmov	d1, #0.50000000
00000000001acb08	fmul	d10, d0, d1
00000000001acb0c	movi	d0, #0000000000000000
00000000001acb10	ldr	q1, [sp, #0x50]
00000000001acb14	fadd.2d	v2, v3, v1
00000000001acb18	str	q3, [sp, #0x60]
00000000001acb1c	fsub.2d	v1, v3, v1
00000000001acb20	str	q2, [sp]
00000000001acb24	mov.d	v2[1], v1[1]
00000000001acb28	fadd	d11, d10, d0
00000000001acb2c	stp	q2, q1, [sp, #0x10]
00000000001acb30	str	q2, [sp, #0x80]
00000000001acb34	str	d11, [sp, #0x90]
00000000001acb38	add	x0, sp, #0xb0
00000000001acb3c	add	x1, sp, #0x80
00000000001acb40	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acb44	ldr	q0, [sp, #0x10]
00000000001acb48	str	q0, [sp, #0x80]
00000000001acb4c	str	d11, [sp, #0x90]
00000000001acb50	add	x0, sp, #0xb0
00000000001acb54	add	x1, sp, #0x80
00000000001acb58	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acb5c	ldr	q0, [sp, #0x30]
00000000001acb60	ldr	q1, [sp, #0x60]
00000000001acb64	fadd.2d	v0, v0, v1
00000000001acb68	str	q0, [sp, #0x80]
00000000001acb6c	str	d11, [sp, #0x90]
00000000001acb70	add	x0, sp, #0xb0
00000000001acb74	add	x1, sp, #0x80
00000000001acb78	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acb7c	ldr	q0, [sp, #0x40]
00000000001acb80	ldr	q1, [sp, #0x60]
00000000001acb84	fsub.2d	v0, v1, v0
00000000001acb88	fsub	d11, d10, d9
00000000001acb8c	str	q0, [sp, #0x10]
00000000001acb90	str	q0, [sp, #0x80]
00000000001acb94	str	d11, [sp, #0x90]
00000000001acb98	add	x0, sp, #0xb0
00000000001acb9c	add	x1, sp, #0x80
00000000001acba0	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acba4	fsub	d0, d10, d8
00000000001acba8	ldp	q2, q1, [sp, #0x60]
00000000001acbac	fsub.2d	v1, v2, v1
00000000001acbb0	str	q1, [sp, #0x80]
00000000001acbb4	str	d0, [sp, #0x90]
00000000001acbb8	add	x0, sp, #0xb0
00000000001acbbc	add	x1, sp, #0x80
00000000001acbc0	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acbc4	ldr	q0, [sp, #0x10]
00000000001acbc8	str	q0, [sp, #0x80]
00000000001acbcc	str	d11, [sp, #0x90]
00000000001acbd0	add	x0, sp, #0xb0
00000000001acbd4	add	x1, sp, #0x80
00000000001acbd8	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acbdc	ldr	q0, [sp, #0x30]
00000000001acbe0	ldr	q1, [sp, #0x60]
00000000001acbe4	fsub.2d	v0, v1, v0
00000000001acbe8	str	q0, [sp, #0x80]
00000000001acbec	str	d10, [sp, #0x90]
00000000001acbf0	add	x0, sp, #0xb0
00000000001acbf4	add	x1, sp, #0x80
00000000001acbf8	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acbfc	ldr	q1, [sp, #0x20]
00000000001acc00	ldr	q0, [sp]
00000000001acc04	mov.d	v1[1], v0[1]
00000000001acc08	str	q1, [sp, #0x20]
00000000001acc0c	str	q1, [sp, #0x80]
00000000001acc10	str	d10, [sp, #0x90]
00000000001acc14	add	x0, sp, #0xb0
00000000001acc18	add	x1, sp, #0x80
00000000001acc1c	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acc20	ldr	q0, [sp, #0x20]
00000000001acc24	str	q0, [sp, #0x80]
00000000001acc28	str	d10, [sp, #0x90]
00000000001acc2c	add	x0, sp, #0xb0
00000000001acc30	add	x1, sp, #0x80
00000000001acc34	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acc38	ldr	d0, [x20, #0x10]
00000000001acc3c	movi	d10, #0000000000000000
00000000001acc40	ldr	q1, [x20]
00000000001acc44	ldr	q3, [sp, #0x50]
00000000001acc48	fadd.2d	v2, v1, v3
00000000001acc4c	fsub.2d	v1, v1, v3
00000000001acc50	mov.d	v2[1], v1[1]
00000000001acc54	fadd	d0, d0, d10
00000000001acc58	str	q2, [sp, #0x80]
00000000001acc5c	str	d0, [sp, #0x90]
00000000001acc60	add	x0, sp, #0xb0
00000000001acc64	add	x1, sp, #0x80
00000000001acc68	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
00000000001acc6c	ldr	d0, [x20, #0x10]
00000000001acc70	fadd	d0, d0, d10
00000000001acc74	ldr	q1, [x20]
00000000001acc78	ldr	q3, [sp, #0x50]
00000000001acc7c	fadd.2d	v2, v1, v3
00000000001acc80	fsub.2d	v1, v1, v3
00000000001acc84	mov.d	v2[1], v1[1]
00000000001acc88	str	q2, [sp, #0x80]
00000000001acc8c	str	d0, [sp, #0x90]
00000000001acc90	add	x0, sp, #0xb0
00000000001acc94	add	x1, sp, #0x80
00000000001acc98	bl	__ZN8CDSpline11AppendPointERKN2cs15PointTemplate3DIdEE
; ... (truncated 110 instructions)
```

### `CDBracket::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK9CDBracket29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：312 行

```asm
00000000001ac0cc	sub	sp, sp, #0x60
00000000001ac0d0	stp	x24, x23, [sp, #0x20]
00000000001ac0d4	stp	x22, x21, [sp, #0x30]
00000000001ac0d8	stp	x20, x19, [sp, #0x40]
00000000001ac0dc	stp	x29, x30, [sp, #0x50]
00000000001ac0e0	add	x29, sp, #0x50
00000000001ac0e4	mov	x22, x2
00000000001ac0e8	mov	x21, x1
00000000001ac0ec	mov	x20, x0
00000000001ac0f0	mov	x19, x8
00000000001ac0f4	mov	w8, #0x1
00000000001ac0f8	strb	w8, [x19]
00000000001ac0fc	mov	x23, x19
00000000001ac100	str	xzr, [x23, #0x8]!
00000000001ac104	stp	xzr, xzr, [x19, #0x10]
00000000001ac108	ldrb	w8, [x1, #0x17]
00000000001ac10c	tbnz	w8, #0x7, 0x1ac13c
00000000001ac110	mov	x9, x21
00000000001ac114	cmp	w8, #0x19
00000000001ac118	b.eq	0x1ac14c
00000000001ac11c	ldrsb	w9, [x22, #0x17]
00000000001ac120	cmp	w9, #0x0
00000000001ac124	cset	w10, lt
00000000001ac128	ldr	x11, [x22, #0x8]
00000000001ac12c	and	x9, x9, #0xff
00000000001ac130	csel	x9, x11, x9, lt
00000000001ac134	cbnz	x9, 0x1ac1cc
00000000001ac138	b	0x1ac238
00000000001ac13c	ldr	x9, [x21, #0x8]
00000000001ac140	cmp	x9, #0x19
00000000001ac144	b.ne	0x1ac1dc
00000000001ac148	ldr	x9, [x21]
00000000001ac14c	mov	x10, #0x6170
00000000001ac150	movk	x10, #0x6172, lsl #16
00000000001ac154	movk	x10, #0x656d, lsl #32
00000000001ac158	movk	x10, #0x6574, lsl #48
00000000001ac15c	ldp	x11, x12, [x9]
00000000001ac160	eor	x10, x11, x10
00000000001ac164	mov	x11, #0x6972
00000000001ac168	movk	x11, #0x657a, lsl #16
00000000001ac16c	movk	x11, #0x4264, lsl #32
00000000001ac170	movk	x11, #0x6172, lsl #48
00000000001ac174	eor	x11, x12, x11
00000000001ac178	ldr	x12, [x9, #0x10]
00000000001ac17c	mov	x13, #0x6b63
00000000001ac180	movk	x13, #0x7465, lsl #16
00000000001ac184	movk	x13, #0x614c, lsl #32
00000000001ac188	movk	x13, #0x6562, lsl #48
00000000001ac18c	eor	x12, x12, x13
00000000001ac190	ldrb	w9, [x9, #0x18]
00000000001ac194	mov	w13, #0x6c
00000000001ac198	eor	x9, x9, x13
00000000001ac19c	orr	x10, x10, x11
00000000001ac1a0	orr	x9, x12, x9
00000000001ac1a4	orr	x9, x10, x9
00000000001ac1a8	cbz	x9, 0x1ac380
00000000001ac1ac	ldrsb	w9, [x22, #0x17]
00000000001ac1b0	cmp	w9, #0x0
00000000001ac1b4	cset	w10, lt
00000000001ac1b8	ldr	x11, [x22, #0x8]
00000000001ac1bc	and	x9, x9, #0xff
00000000001ac1c0	csel	x9, x11, x9, lt
00000000001ac1c4	cbz	x9, 0x1ac238
00000000001ac1c8	tbnz	w8, #0x7, 0x1ac1f8
00000000001ac1cc	mov	x11, x21
00000000001ac1d0	cmp	w8, #0xc
00000000001ac1d4	b.eq	0x1ac208
00000000001ac1d8	b	0x1ac238
00000000001ac1dc	ldrsb	w9, [x22, #0x17]
00000000001ac1e0	cmp	w9, #0x0
00000000001ac1e4	cset	w10, lt
00000000001ac1e8	ldr	x11, [x22, #0x8]
00000000001ac1ec	and	x9, x9, #0xff
00000000001ac1f0	csel	x9, x11, x9, lt
00000000001ac1f4	cbz	x9, 0x1ac238
00000000001ac1f8	ldr	x11, [x21, #0x8]
00000000001ac1fc	cmp	x11, #0xc
00000000001ac200	b.ne	0x1ac238
00000000001ac204	ldr	x11, [x21]
00000000001ac208	ldr	x12, [x11]
00000000001ac20c	mov	x13, #0x7262
00000000001ac210	movk	x13, #0x6361, lsl #16
00000000001ac214	movk	x13, #0x656b, lsl #32
00000000001ac218	movk	x13, #0x7574, lsl #48
00000000001ac21c	eor	x12, x12, x13
00000000001ac220	ldr	w11, [x11, #0x8]
00000000001ac224	mov	w13, #0x6173
00000000001ac228	movk	w13, #0x6567, lsl #16
00000000001ac22c	eor	x11, x11, x13
00000000001ac230	orr	x11, x12, x11
00000000001ac234	cbz	x11, 0x1ac240
00000000001ac238	ldrb	w11, [x20, #0x154]
00000000001ac23c	cbz	w11, 0x1ac318
00000000001ac240	ldr	x11, [x22]
00000000001ac244	cmp	w10, #0x0
00000000001ac248	csel	x10, x11, x22, ne
00000000001ac24c	sub	x10, x10, #0x1
00000000001ac250	mov	w11, #0x1
00000000001ac254	mov	x12, #0x2600
00000000001ac258	movk	x12, #0x1, lsl #32
00000000001ac25c	cbz	x9, 0x1ac368
00000000001ac260	ldrb	w13, [x10, x9]
00000000001ac264	lsl	x14, x11, x13
00000000001ac268	and	x14, x14, x12
00000000001ac26c	sub	x9, x9, #0x1
00000000001ac270	cmp	x13, #0x3f
00000000001ac274	ccmp	x14, #0x0, #0x4, ls
00000000001ac278	b.ne	0x1ac25c
00000000001ac27c	cmn	x9, #0x1
00000000001ac280	b.eq	0x1ac368
00000000001ac284	mov	x8, sp
00000000001ac288	mov	x0, x20
00000000001ac28c	mov	x1, x22
00000000001ac290	bl	__ZNK9CDBracket18ValidateUsageLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ac294	ldrb	w24, [sp]
00000000001ac298	strb	w24, [x19]
00000000001ac29c	ldrb	w8, [x20, #0x154]
00000000001ac2a0	ldur	q0, [sp, #0x8]
00000000001ac2a4	str	q0, [x23]
00000000001ac2a8	ldr	x9, [sp, #0x18]
00000000001ac2ac	str	x9, [x23, #0x10]
00000000001ac2b0	cbz	w8, 0x1ac2fc
00000000001ac2b4	adrp	x1, 1137 ; 0x61d000
00000000001ac2b8	add	x1, x1, #0xb9 ; literal pool for: "molecularWeightOverride"
00000000001ac2bc	mov	x0, sp
00000000001ac2c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ac2c4	mov	x1, sp
00000000001ac2c8	mov	x0, x20
00000000001ac2cc	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ac2d0	mov	x1, x0
00000000001ac2d4	str	x1, [x20, #0x1d8]
00000000001ac2d8	ldrsb	w8, [sp, #0x17]
00000000001ac2dc	tbz	w8, #0x1f, 0x1ac2ec
00000000001ac2e0	ldr	x0, [sp]
00000000001ac2e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ac2e8	ldr	x1, [x20, #0x1d8]
00000000001ac2ec	cbz	x1, 0x1ac2fc
00000000001ac2f0	mov	x0, x19
00000000001ac2f4	bl	__ZN12_GLOBAL__N_124HandleTagValidationErrorERNSt3__14pairIbNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEER11CDObjectTag
00000000001ac2f8	ldrb	w24, [x19]
00000000001ac2fc	cbz	w24, 0x1ac540
00000000001ac300	ldrb	w8, [x19, #0x1f]
00000000001ac304	sxtb	w9, w8
00000000001ac308	ldr	x10, [x19, #0x10]
00000000001ac30c	cmp	w9, #0x0
00000000001ac310	csel	x8, x10, x8, lt
00000000001ac314	cbnz	x8, 0x1ac540
00000000001ac318	mov	x8, sp
00000000001ac31c	mov	x0, x20
00000000001ac320	mov	x1, x21
00000000001ac324	mov	x2, x22
00000000001ac328	bl	__ZNK8CDObject29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001ac32c	ldrb	w8, [sp]
00000000001ac330	strb	w8, [x19]
00000000001ac334	ldrsb	w9, [x19, #0x1f]
00000000001ac338	tbz	w9, #0x1f, 0x1ac348
00000000001ac33c	ldr	x0, [x19, #0x8]
00000000001ac340	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ac344	ldrb	w8, [x19]
00000000001ac348	ldur	q0, [sp, #0x8]
00000000001ac34c	str	q0, [x23]
00000000001ac350	ldr	x9, [sp, #0x18]
00000000001ac354	str	x9, [x23, #0x10]
00000000001ac358	cbz	w8, 0x1ac540
00000000001ac35c	mov	x0, x20
00000000001ac360	bl	__ZNK9CDBracket23PrepareChemistryChangedEv
00000000001ac364	b	0x1ac540
00000000001ac368	tbnz	w8, #0x7, 0x1ac3dc
00000000001ac36c	cmp	w8, #0x17
00000000001ac370	b.eq	0x1ac45c
00000000001ac374	cmp	w8, #0x19
00000000001ac378	b.eq	0x1ac3f4
00000000001ac37c	b	0x1ac4ac
00000000001ac380	mov	x8, sp
00000000001ac384	mov	x0, x20
00000000001ac388	mov	x1, x22
00000000001ac38c	bl	__ZNK9CDBracket26ValidateOverrideRangeLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ac390	ldrb	w8, [sp]
00000000001ac394	strb	w8, [x19]
00000000001ac398	ldur	q0, [sp, #0x8]
00000000001ac39c	str	q0, [x23]
00000000001ac3a0	ldr	x8, [sp, #0x18]
00000000001ac3a4	str	x8, [x23, #0x10]
00000000001ac3a8	adrp	x1, 1137 ; 0x61d000
00000000001ac3ac	add	x1, x1, #0xd1 ; literal pool for: "parameterizedBracketLabel"
00000000001ac3b0	mov	x0, sp
00000000001ac3b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ac3b8	mov	x1, sp
00000000001ac3bc	mov	x0, x20
00000000001ac3c0	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ac3c4	mov	x1, x0
00000000001ac3c8	str	x1, [x20, #0x1e0]
00000000001ac3cc	ldrsb	w8, [sp, #0x17]
00000000001ac3d0	tbnz	w8, #0x1f, 0x1ac4b8
00000000001ac3d4	cbnz	x1, 0x1ac4c8
00000000001ac3d8	b	0x1ac540
00000000001ac3dc	ldr	x8, [x21, #0x8]
00000000001ac3e0	cmp	x8, #0x17
00000000001ac3e4	b.eq	0x1ac4d4
00000000001ac3e8	cmp	x8, #0x19
00000000001ac3ec	b.ne	0x1ac4ac
00000000001ac3f0	ldr	x21, [x21]
00000000001ac3f4	mov	x8, #0x6170
00000000001ac3f8	movk	x8, #0x6172, lsl #16
00000000001ac3fc	movk	x8, #0x656d, lsl #32
00000000001ac400	movk	x8, #0x6574, lsl #48
00000000001ac404	ldp	x9, x10, [x21]
00000000001ac408	eor	x8, x9, x8
00000000001ac40c	mov	x9, #0x6972
00000000001ac410	movk	x9, #0x657a, lsl #16
00000000001ac414	movk	x9, #0x4264, lsl #32
00000000001ac418	movk	x9, #0x6172, lsl #48
00000000001ac41c	eor	x9, x10, x9
00000000001ac420	ldr	x10, [x21, #0x10]
00000000001ac424	mov	x11, #0x6b63
00000000001ac428	movk	x11, #0x7465, lsl #16
00000000001ac42c	movk	x11, #0x614c, lsl #32
00000000001ac430	movk	x11, #0x6562, lsl #48
00000000001ac434	eor	x10, x10, x11
00000000001ac438	ldrb	w11, [x21, #0x18]
00000000001ac43c	mov	w12, #0x6c
00000000001ac440	eor	x11, x11, x12
00000000001ac444	orr	x8, x8, x9
00000000001ac448	orr	x9, x10, x11
00000000001ac44c	orr	x8, x8, x9
00000000001ac450	cbnz	x8, 0x1ac4ac
00000000001ac454	add	x8, x20, #0x1e0
00000000001ac458	b	0x1ac52c
00000000001ac45c	mov	x8, #0x6f6d
00000000001ac460	movk	x8, #0x656c, lsl #16
00000000001ac464	movk	x8, #0x7563, lsl #32
00000000001ac468	movk	x8, #0x616c, lsl #48
00000000001ac46c	ldp	x9, x10, [x21]
00000000001ac470	eor	x8, x9, x8
00000000001ac474	mov	x9, #0x5772
00000000001ac478	movk	x9, #0x6965, lsl #16
00000000001ac47c	movk	x9, #0x6867, lsl #32
00000000001ac480	movk	x9, #0x4f74, lsl #48
00000000001ac484	eor	x9, x10, x9
00000000001ac488	ldur	x10, [x21, #0xf]
00000000001ac48c	mov	x11, #0x764f
00000000001ac490	movk	x11, #0x7265, lsl #16
00000000001ac494	movk	x11, #0x6972, lsl #32
00000000001ac498	movk	x11, #0x6564, lsl #48
00000000001ac49c	eor	x10, x10, x11
00000000001ac4a0	orr	x8, x8, x9
00000000001ac4a4	orr	x8, x8, x10
00000000001ac4a8	cbz	x8, 0x1ac528
00000000001ac4ac	mov	x0, x20
00000000001ac4b0	bl	__ZNK9CDBracket23PrepareChemistryChangedEv
; ... (truncated 62 instructions)
```

### `CDBracket::HandleOverrideTagUpdate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDBracket23HandleOverrideTagUpdateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：254 行

```asm
00000000001af9e4	sub	sp, sp, #0xc0
00000000001af9e8	stp	x24, x23, [sp, #0x80]
00000000001af9ec	stp	x22, x21, [sp, #0x90]
00000000001af9f0	stp	x20, x19, [sp, #0xa0]
00000000001af9f4	stp	x29, x30, [sp, #0xb0]
00000000001af9f8	add	x29, sp, #0xb0
00000000001af9fc	mov	x19, x2
00000000001afa00	mov	x20, x1
00000000001afa04	mov	x21, x0
00000000001afa08	ldrsb	w8, [x1, #0x17]
00000000001afa0c	tbnz	w8, #0x1f, 0x1afa8c
00000000001afa10	and	w9, w8, #0xff
00000000001afa14	mov	x8, x20
00000000001afa18	cmp	w9, #0x17
00000000001afa1c	b.eq	0x1afb10
00000000001afa20	cmp	w9, #0x19
00000000001afa24	b.ne	0x1afc88
00000000001afa28	mov	x8, #0x6170
00000000001afa2c	movk	x8, #0x6172, lsl #16
00000000001afa30	movk	x8, #0x656d, lsl #32
00000000001afa34	movk	x8, #0x6574, lsl #48
00000000001afa38	ldp	x9, x10, [x20]
00000000001afa3c	eor	x8, x9, x8
00000000001afa40	mov	x9, #0x6972
00000000001afa44	movk	x9, #0x657a, lsl #16
00000000001afa48	movk	x9, #0x4264, lsl #32
00000000001afa4c	movk	x9, #0x6172, lsl #48
00000000001afa50	eor	x9, x10, x9
00000000001afa54	ldr	x10, [x20, #0x10]
00000000001afa58	mov	x11, #0x6b63
00000000001afa5c	movk	x11, #0x7465, lsl #16
00000000001afa60	movk	x11, #0x614c, lsl #32
00000000001afa64	movk	x11, #0x6562, lsl #48
00000000001afa68	eor	x10, x10, x11
00000000001afa6c	ldrb	w11, [x20, #0x18]
00000000001afa70	mov	w12, #0x6c
00000000001afa74	eor	x11, x11, x12
00000000001afa78	orr	x8, x8, x9
00000000001afa7c	orr	x9, x10, x11
00000000001afa80	orr	x8, x8, x9
00000000001afa84	cbz	x8, 0x1afb60
00000000001afa88	b	0x1afc88
00000000001afa8c	ldr	x8, [x20, #0x8]
00000000001afa90	cmp	x8, #0x17
00000000001afa94	b.eq	0x1afb0c
00000000001afa98	cmp	x8, #0x19
00000000001afa9c	b.ne	0x1afc88
00000000001afaa0	ldr	x9, [x20]
00000000001afaa4	mov	x10, #0x6170
00000000001afaa8	movk	x10, #0x6172, lsl #16
00000000001afaac	movk	x10, #0x656d, lsl #32
00000000001afab0	movk	x10, #0x6574, lsl #48
00000000001afab4	ldp	x11, x12, [x9]
00000000001afab8	eor	x10, x11, x10
00000000001afabc	mov	x11, #0x6972
00000000001afac0	movk	x11, #0x657a, lsl #16
00000000001afac4	movk	x11, #0x4264, lsl #32
00000000001afac8	movk	x11, #0x6172, lsl #48
00000000001afacc	eor	x11, x12, x11
00000000001afad0	ldr	x12, [x9, #0x10]
00000000001afad4	mov	x13, #0x6b63
00000000001afad8	movk	x13, #0x7465, lsl #16
00000000001afadc	movk	x13, #0x614c, lsl #32
00000000001afae0	movk	x13, #0x6562, lsl #48
00000000001afae4	eor	x12, x12, x13
00000000001afae8	ldrb	w9, [x9, #0x18]
00000000001afaec	mov	w13, #0x6c
00000000001afaf0	eor	x9, x9, x13
00000000001afaf4	orr	x10, x10, x11
00000000001afaf8	orr	x9, x12, x9
00000000001afafc	orr	x9, x10, x9
00000000001afb00	cbz	x9, 0x1afb60
00000000001afb04	cmp	x8, #0x17
00000000001afb08	b.ne	0x1afc88
00000000001afb0c	ldr	x8, [x20]
00000000001afb10	mov	x9, #0x6f6d
00000000001afb14	movk	x9, #0x656c, lsl #16
00000000001afb18	movk	x9, #0x7563, lsl #32
00000000001afb1c	movk	x9, #0x616c, lsl #48
00000000001afb20	ldp	x10, x11, [x8]
00000000001afb24	eor	x9, x10, x9
00000000001afb28	mov	x10, #0x5772
00000000001afb2c	movk	x10, #0x6965, lsl #16
00000000001afb30	movk	x10, #0x6867, lsl #32
00000000001afb34	movk	x10, #0x4f74, lsl #48
00000000001afb38	eor	x10, x11, x10
00000000001afb3c	ldur	x8, [x8, #0xf]
00000000001afb40	mov	x11, #0x764f
00000000001afb44	movk	x11, #0x7265, lsl #16
00000000001afb48	movk	x11, #0x6972, lsl #32
00000000001afb4c	movk	x11, #0x6564, lsl #48
00000000001afb50	eor	x8, x8, x11
00000000001afb54	orr	x9, x9, x10
00000000001afb58	orr	x8, x9, x8
00000000001afb5c	cbnz	x8, 0x1afc88
00000000001afb60	ldrb	w8, [x19, #0x17]
00000000001afb64	sxtb	w9, w8
00000000001afb68	ldr	x10, [x19, #0x8]
00000000001afb6c	cmp	w9, #0x0
00000000001afb70	csel	x8, x10, x8, lt
00000000001afb74	cbz	x8, 0x1afcec
00000000001afb78	mov	x0, x21
00000000001afb7c	mov	x1, x20
00000000001afb80	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001afb84	mov	x23, x0
00000000001afb88	mov	x0, x21
00000000001afb8c	mov	x1, x20
00000000001afb90	bl	__ZNK9CDBracket14GetOrCreateTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001afb94	cbz	x0, 0x1afc70
00000000001afb98	mov	x22, x0
00000000001afb9c	cbnz	x23, 0x1afbb8
00000000001afba0	strb	wzr, [x22, #0x3c]
00000000001afba4	ldr	x8, [x22]
00000000001afba8	ldr	x8, [x8, #0x28]
00000000001afbac	mov	x0, x22
00000000001afbb0	mov	w1, #0x1
00000000001afbb4	blr	x8
00000000001afbb8	ldr	x8, [x21]
00000000001afbbc	ldr	x9, [x8, #0x180]
00000000001afbc0	add	x8, sp, #0x8
00000000001afbc4	mov	x0, x21
00000000001afbc8	mov	x1, x20
00000000001afbcc	mov	x2, x19
00000000001afbd0	blr	x9
00000000001afbd4	ldrsb	w8, [sp, #0x27]
00000000001afbd8	tbz	w8, #0x1f, 0x1afbe4
00000000001afbdc	ldr	x0, [sp, #0x10]
00000000001afbe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001afbe4	mov	w8, #0x1
00000000001afbe8	strb	w8, [x22, #0x3c]
00000000001afbec	mov	w0, #0x50
00000000001afbf0	bl	0x5759bc ; symbol stub for: __Znwm
00000000001afbf4	mov	x20, x0
00000000001afbf8	mov	x1, x22
00000000001afbfc	bl	__ZN13UndoTitleTextC1EP6CDText
00000000001afc00	ldr	x8, [x22]
00000000001afc04	ldr	x8, [x8, #0x1c8]
00000000001afc08	mov	x0, x22
00000000001afc0c	mov	x1, x20
00000000001afc10	mov	w2, #0x0
00000000001afc14	blr	x8
00000000001afc18	ldr	x8, [x22]
00000000001afc1c	ldr	x9, [x8, #0x4c0]
00000000001afc20	add	x8, sp, #0x28
00000000001afc24	mov	x0, x22
00000000001afc28	blr	x9
00000000001afc2c	add	x0, sp, #0x50
00000000001afc30	add	x2, sp, #0x28
00000000001afc34	mov	x1, x19
00000000001afc38	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000001afc3c	ldr	x8, [x22]
00000000001afc40	ldr	x8, [x8, #0x488]
00000000001afc44	add	x1, sp, #0x50
00000000001afc48	mov	x0, x22
00000000001afc4c	blr	x8
00000000001afc50	ldr	x0, [sp, #0x68]
00000000001afc54	cbz	x0, 0x1afc60
00000000001afc58	str	x0, [sp, #0x70]
00000000001afc5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001afc60	ldrsb	w8, [sp, #0x67]
00000000001afc64	tbz	w8, #0x1f, 0x1afc70
00000000001afc68	ldr	x0, [sp, #0x50]
00000000001afc6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001afc70	ldp	x29, x30, [sp, #0xb0]
00000000001afc74	ldp	x20, x19, [sp, #0xa0]
00000000001afc78	ldp	x22, x21, [sp, #0x90]
00000000001afc7c	ldp	x24, x23, [sp, #0x80]
00000000001afc80	add	sp, sp, #0xc0
00000000001afc84	ret
00000000001afc88	mov	w0, #0x20
00000000001afc8c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001afc90	mov	x20, x0
00000000001afc94	adrp	x1, 1134 ; 0x61d000
00000000001afc98	add	x1, x1, #0x2e3 ; literal pool for: "(key == kCDXTagType_BracketParameterLabel) || (key == kCDXTagType_BracketMolecularWeightOverride)"
00000000001afc9c	add	x0, sp, #0x50
00000000001afca0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001afca4	adrp	x1, 1134 ; 0x61d000
00000000001afca8	add	x1, x1, #0x345 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBracket.cpp"
00000000001afcac	add	x0, sp, #0x28
00000000001afcb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001afcb4	mov	w21, #0x1
00000000001afcb8	add	x1, sp, #0x50
00000000001afcbc	add	x2, sp, #0x28
00000000001afcc0	mov	x0, x20
00000000001afcc4	mov	w3, #0x976
00000000001afcc8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001afccc	mov	w21, #0x0
00000000001afcd0	adrp	x1, 1227 ; 0x67a000
00000000001afcd4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001afcd8	adrp	x2, 1226 ; 0x679000
00000000001afcdc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001afce0	mov	x0, x20
00000000001afce4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001afce8	b	0x1afd4c
00000000001afcec	mov	w0, #0x20
00000000001afcf0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001afcf4	mov	x20, x0
00000000001afcf8	adrp	x1, 1134 ; 0x61d000
00000000001afcfc	add	x1, x1, #0x3b1 ; literal pool for: "!value.empty()"
00000000001afd00	add	x0, sp, #0x50
00000000001afd04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001afd08	adrp	x1, 1134 ; 0x61d000
00000000001afd0c	add	x1, x1, #0x345 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBracket.cpp"
00000000001afd10	add	x0, sp, #0x28
00000000001afd14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001afd18	mov	w21, #0x1
00000000001afd1c	add	x1, sp, #0x50
00000000001afd20	add	x2, sp, #0x28
00000000001afd24	mov	x0, x20
00000000001afd28	mov	w3, #0x977
00000000001afd2c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001afd30	mov	w21, #0x0
00000000001afd34	adrp	x1, 1227 ; 0x67a000
00000000001afd38	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001afd3c	adrp	x2, 1226 ; 0x679000
00000000001afd40	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001afd44	mov	x0, x20
00000000001afd48	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001afd4c	brk	#0x1
00000000001afd50	b	0x1afd58
00000000001afd54	b	0x1afd8c
00000000001afd58	mov	x19, x0
00000000001afd5c	ldrsb	w8, [sp, #0x3f]
00000000001afd60	tbz	w8, #0x1f, 0x1afd6c
00000000001afd64	ldr	x0, [sp, #0x28]
00000000001afd68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001afd6c	ldrsb	w8, [sp, #0x67]
00000000001afd70	tbz	w8, #0x1f, 0x1afd84
00000000001afd74	ldr	x0, [sp, #0x50]
00000000001afd78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001afd7c	tbnz	w21, #0x0, 0x1afdcc
00000000001afd80	b	0x1afdd4
00000000001afd84	cbnz	w21, 0x1afdcc
00000000001afd88	b	0x1afdd4
00000000001afd8c	mov	x19, x0
00000000001afd90	ldrsb	w8, [sp, #0x67]
00000000001afd94	tbz	w8, #0x1f, 0x1afdcc
00000000001afd98	ldr	x0, [sp, #0x50]
00000000001afd9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001afda0	b	0x1afdcc
00000000001afda4	b	0x1afdc8
00000000001afda8	mov	x19, x0
00000000001afdac	add	x0, sp, #0x50
00000000001afdb0	bl	__ZN17StyledCaptionTextD1Ev
00000000001afdb4	b	0x1afdd4
00000000001afdb8	mov	x19, x0
00000000001afdbc	mov	x0, x20
00000000001afdc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001afdc4	b	0x1afdd4
00000000001afdc8	mov	x19, x0
; ... (truncated 4 instructions)
```

### `CDBracket::GetOwnBounds() const`

- **符号原名**：`__ZNK9CDBracket12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：236 行

```asm
00000000001a9d1c	sub	sp, sp, #0x80
00000000001a9d20	stp	d13, d12, [sp, #0x20]
00000000001a9d24	stp	d11, d10, [sp, #0x30]
00000000001a9d28	stp	d9, d8, [sp, #0x40]
00000000001a9d2c	stp	x22, x21, [sp, #0x50]
00000000001a9d30	stp	x20, x19, [sp, #0x60]
00000000001a9d34	stp	x29, x30, [sp, #0x70]
00000000001a9d38	add	x29, sp, #0x70
00000000001a9d3c	mov	x20, x0
00000000001a9d40	mov	x19, x8
00000000001a9d44	ldrb	w8, [x0, #0x39]
00000000001a9d48	cbz	w8, 0x1a9d58
00000000001a9d4c	ldr	q0, [x20, #0xf8]!
00000000001a9d50	ldr	q1, [x20, #0x10]
00000000001a9d54	b	0x1a9ff8
00000000001a9d58	ldp	d9, d10, [x20, #0x118]
00000000001a9d5c	ldp	d11, d12, [x20, #0x130]
00000000001a9d60	stp	d10, d9, [x20, #0xf8]
00000000001a9d64	stp	d12, d11, [x20, #0x108]
00000000001a9d68	fcmp	d9, d11
00000000001a9d6c	fmov	d0, d11
00000000001a9d70	fmov	d1, d9
00000000001a9d74	b.le	0x1a9d88
00000000001a9d78	str	d11, [x20, #0x100]
00000000001a9d7c	str	d9, [x20, #0x110]
00000000001a9d80	fmov	d0, d9
00000000001a9d84	fmov	d1, d11
00000000001a9d88	fcmp	d10, d12
00000000001a9d8c	fmov	d2, d12
00000000001a9d90	fmov	d3, d10
00000000001a9d94	b.le	0x1a9da8
00000000001a9d98	str	d12, [x20, #0xf8]
00000000001a9d9c	str	d10, [x20, #0x108]
00000000001a9da0	fmov	d2, d10
00000000001a9da4	fmov	d3, d12
00000000001a9da8	fcmp	d1, d0
00000000001a9dac	b.le	0x1a9db8
00000000001a9db0	str	d0, [x20, #0x100]
00000000001a9db4	str	d1, [x20, #0x110]
00000000001a9db8	fcmp	d3, d2
00000000001a9dbc	b.le	0x1a9dc8
00000000001a9dc0	str	d2, [x20, #0xf8]
00000000001a9dc4	str	d3, [x20, #0x108]
00000000001a9dc8	add	x21, x20, #0x108
00000000001a9dcc	ldr	w8, [x20, #0xf0]
00000000001a9dd0	sub	w9, w8, #0x3
00000000001a9dd4	cmp	w9, #0x2
00000000001a9dd8	b.hs	0x1a9e94
00000000001a9ddc	fsub	d8, d10, d12
00000000001a9de0	fsub	d9, d11, d9
00000000001a9de4	mov	w0, #0x4c
00000000001a9de8	bl	__Z18IsFeatureAvailable7Feature
00000000001a9dec	cmp	w0, #0x0
00000000001a9df0	mov	x8, #0x3fb0000000000000
00000000001a9df4	fmov	d0, x8
00000000001a9df8	adrp	x8, 998 ; 0x58f000
00000000001a9dfc	ldr	d1, [x8, #0x798]
00000000001a9e00	fcsel	d1, d1, d0, ne
00000000001a9e04	fmul	d0, d8, d1
00000000001a9e08	fmul	d1, d9, d1
00000000001a9e0c	ldp	d7, d16, [x20, #0x118]
00000000001a9e10	fadd	d2, d7, d0
00000000001a9e14	fadd	d4, d16, d1
00000000001a9e18	ldp	d3, d6, [x20, #0xf8]
00000000001a9e1c	fcmp	d3, d4
00000000001a9e20	fcsel	d5, d3, d4, mi
00000000001a9e24	fcmp	d6, d2
00000000001a9e28	fcsel	d3, d6, d2, mi
00000000001a9e2c	ldp	d6, d17, [x20, #0x108]
00000000001a9e30	fcmp	d6, d4
00000000001a9e34	fcsel	d4, d6, d4, gt
00000000001a9e38	fcmp	d17, d2
00000000001a9e3c	fcsel	d2, d17, d2, gt
00000000001a9e40	ldr	w8, [x20, #0xf0]
00000000001a9e44	ldr	d6, [x20, #0x130]
00000000001a9e48	cmp	w8, #0x4
00000000001a9e4c	b.ne	0x1a9f94
00000000001a9e50	fadd	d17, d7, d6
00000000001a9e54	ldr	d7, [x20, #0x138]
00000000001a9e58	fadd	d16, d16, d7
00000000001a9e5c	fmov	d18, #0.50000000
00000000001a9e60	fmul	d17, d17, d18
00000000001a9e64	fmul	d16, d16, d18
00000000001a9e68	fsub	d17, d17, d0
00000000001a9e6c	fsub	d16, d16, d1
00000000001a9e70	fcmp	d5, d16
00000000001a9e74	fcsel	d5, d5, d16, mi
00000000001a9e78	fcmp	d3, d17
00000000001a9e7c	fcsel	d3, d3, d17, mi
00000000001a9e80	fcmp	d4, d16
00000000001a9e84	fcsel	d4, d4, d16, gt
00000000001a9e88	fcmp	d2, d17
00000000001a9e8c	fcsel	d2, d2, d17, gt
00000000001a9e90	b	0x1a9f98
00000000001a9e94	cmp	w8, #0x5
00000000001a9e98	b.ne	0x1a9fcc
00000000001a9e9c	mov	x0, x20
00000000001a9ea0	bl	__ZNK9CDBracket9GetLengthEv
00000000001a9ea4	fmov	d8, d0
00000000001a9ea8	fsub	d9, d11, d9
00000000001a9eac	fsub	d10, d12, d10
00000000001a9eb0	bl	__ZN12_GLOBAL__N_124GetPiOver3RotationMatrixEv
00000000001a9eb4	adrp	x8, 1319 ; 0x6d0000
00000000001a9eb8	add	x8, x8, #0x850
00000000001a9ebc	ldp	d0, d1, [x8, #0x10]
00000000001a9ec0	fmul	d0, d10, d0
00000000001a9ec4	ldp	d2, d3, [x8]
00000000001a9ec8	fmadd	d0, d2, d9, d0
00000000001a9ecc	ldp	d2, d4, [x8, #0x20]
00000000001a9ed0	fadd	d0, d2, d0
00000000001a9ed4	fmul	d1, d10, d1
00000000001a9ed8	fmadd	d1, d3, d9, d1
00000000001a9edc	fadd	d1, d4, d1
00000000001a9ee0	ldp	d2, d3, [x20, #0x118]
00000000001a9ee4	fadd	d4, d0, d2
00000000001a9ee8	fadd	d0, d3, d1
00000000001a9eec	stp	q0, q4, [sp]
00000000001a9ef0	fsub	d0, d3, d0
00000000001a9ef4	fsub	d1, d2, d4
00000000001a9ef8	bl	0x575b54 ; symbol stub for: _atan2
00000000001a9efc	adrp	x8, 991 ; 0x588000
00000000001a9f00	ldr	d1, [x8, #0x578]
00000000001a9f04	fmul	d0, d0, d1
00000000001a9f08	adrp	x8, 991 ; 0x588000
00000000001a9f0c	ldr	d1, [x8, #0xc68]
00000000001a9f10	fcmp	d0, d1
00000000001a9f14	b.le	0x1a9f34
00000000001a9f18	adrp	x8, 994 ; 0x58b000
00000000001a9f1c	ldr	d2, [x8, #0x638]
00000000001a9f20	fadd	d0, d0, d2
00000000001a9f24	fcmp	d0, d1
00000000001a9f28	b.gt	0x1a9f20
00000000001a9f2c	b	0x1a9f34
00000000001a9f30	fadd	d0, d0, d1
00000000001a9f34	fcmp	d0, #0.0
00000000001a9f38	b.mi	0x1a9f30
00000000001a9f3c	fmov	d2, #30.00000000
00000000001a9f40	fcmp	d0, d2
00000000001a9f44	b.le	0x1aa01c
00000000001a9f48	adrp	x8, 991 ; 0x588000
00000000001a9f4c	ldr	d2, [x8, #0x588]
00000000001a9f50	fcmp	d0, d2
00000000001a9f54	b.pl	0x1aa01c
00000000001a9f58	ldr	q0, [sp]
00000000001a9f5c	fadd	d0, d8, d0
00000000001a9f60	ldur	q1, [x20, #0xf8]
00000000001a9f64	ldp	d2, d3, [x20, #0x108]
00000000001a9f68	fcmp	d2, d0
00000000001a9f6c	fcsel	d2, d2, d0, gt
00000000001a9f70	ldr	q5, [sp, #0x10]
00000000001a9f74	mov.d	v0[1], v5[0]
00000000001a9f78	fcmgt.2d	v4, v0, v1
00000000001a9f7c	bit.16b	v0, v1, v4
00000000001a9f80	stur	q0, [x20, #0xf8]
00000000001a9f84	str	d2, [x20, #0x108]
00000000001a9f88	fcmp	d3, d5
00000000001a9f8c	fcsel	d0, d3, d5, gt
00000000001a9f90	b	0x1a9fc8
00000000001a9f94	ldr	d7, [x20, #0x138]
00000000001a9f98	fadd	d0, d0, d6
00000000001a9f9c	fadd	d1, d1, d7
00000000001a9fa0	fcmp	d5, d1
00000000001a9fa4	fcsel	d5, d5, d1, mi
00000000001a9fa8	fcmp	d3, d0
00000000001a9fac	fcsel	d3, d3, d0, mi
00000000001a9fb0	stp	d5, d3, [x20, #0xf8]
00000000001a9fb4	fcmp	d4, d1
00000000001a9fb8	fcsel	d1, d4, d1, gt
00000000001a9fbc	str	d1, [x20, #0x108]
00000000001a9fc0	fcmp	d2, d0
00000000001a9fc4	fcsel	d0, d2, d0, gt
00000000001a9fc8	str	d0, [x20, #0x110]
00000000001a9fcc	mov	x0, x20
00000000001a9fd0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001a9fd4	fmov	d1, #0.50000000
00000000001a9fd8	fmul	d0, d0, d1
00000000001a9fdc	dup.2d	v1, v0[0]
00000000001a9fe0	ldur	q0, [x20, #0xf8]
00000000001a9fe4	fsub.2d	v0, v0, v1
00000000001a9fe8	stur	q0, [x20, #0xf8]
00000000001a9fec	ldr	q2, [x21]
00000000001a9ff0	fadd.2d	v1, v1, v2
00000000001a9ff4	str	q1, [x21]
00000000001a9ff8	stp	q0, q1, [x19]
00000000001a9ffc	ldp	x29, x30, [sp, #0x70]
00000000001aa000	ldp	x20, x19, [sp, #0x60]
00000000001aa004	ldp	x22, x21, [sp, #0x50]
00000000001aa008	ldp	d9, d8, [sp, #0x40]
00000000001aa00c	ldp	d11, d10, [sp, #0x30]
00000000001aa010	ldp	d13, d12, [sp, #0x20]
00000000001aa014	add	sp, sp, #0x80
00000000001aa018	ret
00000000001aa01c	mov	x8, #0x405e000000000000
00000000001aa020	fmov	d2, x8
00000000001aa024	fcmp	d0, d2
00000000001aa028	b.le	0x1aa048
00000000001aa02c	adrp	x8, 990 ; 0x588000
00000000001aa030	ldr	d2, [x8, #0x580]
00000000001aa034	fcmp	d0, d2
00000000001aa038	b.pl	0x1aa048
00000000001aa03c	ldr	q0, [sp, #0x10]
00000000001aa040	fsub	d0, d0, d8
00000000001aa044	b	0x1aa094
00000000001aa048	adrp	x8, 997 ; 0x58f000
00000000001aa04c	ldr	d2, [x8, #0x7a0]
00000000001aa050	fcmp	d0, d2
00000000001aa054	b.le	0x1aa074
00000000001aa058	adrp	x8, 997 ; 0x58f000
00000000001aa05c	ldr	d2, [x8, #0x7a8]
00000000001aa060	fcmp	d0, d2
00000000001aa064	b.pl	0x1aa074
00000000001aa068	ldr	q0, [sp]
00000000001aa06c	fsub	d0, d0, d8
00000000001aa070	b	0x1a9f60
00000000001aa074	adrp	x8, 991 ; 0x589000
00000000001aa078	ldr	d2, [x8, #0x590]
00000000001aa07c	fcmp	d0, d2
00000000001aa080	b.le	0x1a9fcc
00000000001aa084	fcmp	d0, d1
00000000001aa088	b.pl	0x1a9fcc
00000000001aa08c	ldr	q0, [sp, #0x10]
00000000001aa090	fadd	d0, d8, d0
00000000001aa094	ldur	q1, [x20, #0xf8]
00000000001aa098	ldr	q4, [sp]
00000000001aa09c	mov.16b	v2, v4
00000000001aa0a0	mov.d	v2[1], v0[0]
00000000001aa0a4	fcmgt.2d	v3, v2, v1
00000000001aa0a8	bif.16b	v1, v2, v3
00000000001aa0ac	stur	q1, [x20, #0xf8]
00000000001aa0b0	ldp	d1, d2, [x20, #0x108]
00000000001aa0b4	fcmp	d1, d4
00000000001aa0b8	fcsel	d1, d1, d4, gt
00000000001aa0bc	str	d1, [x20, #0x108]
00000000001aa0c0	fcmp	d2, d0
00000000001aa0c4	fcsel	d0, d2, d0, gt
00000000001aa0c8	b	0x1a9fc8
```

### `CDBracket::RequiresPositioning(CDObjectTag const&) const`

- **符号原名**：`__ZNK9CDBracket19RequiresPositioningERK11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：236 行

```asm
00000000001addb8	sub	sp, sp, #0x40
00000000001addbc	stp	x20, x19, [sp, #0x20]
00000000001addc0	stp	x29, x30, [sp, #0x30]
00000000001addc4	add	x29, sp, #0x30
00000000001addc8	ldr	w8, [x1, #0x218]
00000000001addcc	cbz	w8, 0x1adde8
00000000001addd0	mov	w19, #0x0
00000000001addd4	mov	x0, x19
00000000001addd8	ldp	x29, x30, [sp, #0x30]
00000000001adddc	ldp	x20, x19, [sp, #0x20]
00000000001adde0	add	sp, sp, #0x40
00000000001adde4	ret
00000000001adde8	ldrsb	w8, [x1, #0x25f]
00000000001addec	tbnz	w8, #0x1f, 0x1ade08
00000000001addf0	add	x8, x1, #0x248
00000000001addf4	ldr	q0, [x8]
00000000001addf8	str	q0, [sp]
00000000001addfc	ldr	x8, [x8, #0x10]
00000000001ade00	str	x8, [sp, #0x10]
00000000001ade04	b	0x1ade1c
00000000001ade08	ldr	x8, [x1, #0x248]
00000000001ade0c	ldr	x2, [x1, #0x250]
00000000001ade10	mov	x0, sp
00000000001ade14	mov	x1, x8
00000000001ade18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001ade1c	ldrsb	w9, [sp, #0x17]
00000000001ade20	and	w8, w9, #0xff
00000000001ade24	tbnz	w9, #0x1f, 0x1ade54
00000000001ade28	mov	w19, #0x1
00000000001ade2c	cmp	w8, #0xc
00000000001ade30	b.le	0x1adffc
00000000001ade34	cmp	w8, #0xd
00000000001ade38	b.eq	0x1ae074
00000000001ade3c	cmp	w8, #0x17
00000000001ade40	b.eq	0x1ae0fc
00000000001ade44	cmp	w8, #0x19
00000000001ade48	b.ne	0x1addd4
00000000001ade4c	mov	x9, sp
00000000001ade50	b	0x1adf90
00000000001ade54	ldr	x9, [sp, #0x8]
00000000001ade58	cmp	x9, #0xc
00000000001ade5c	b.ne	0x1ade94
00000000001ade60	ldr	x10, [sp]
00000000001ade64	ldr	x11, [x10]
00000000001ade68	mov	x12, #0x7262
00000000001ade6c	movk	x12, #0x6361, lsl #16
00000000001ade70	movk	x12, #0x656b, lsl #32
00000000001ade74	movk	x12, #0x7574, lsl #48
00000000001ade78	eor	x11, x11, x12
00000000001ade7c	ldr	w10, [x10, #0x8]
00000000001ade80	mov	w12, #0x6173
00000000001ade84	movk	w12, #0x6567, lsl #16
00000000001ade88	eor	x10, x10, x12
00000000001ade8c	orr	x10, x11, x10
00000000001ade90	cbz	x10, 0x1ae14c
00000000001ade94	cmp	x9, #0xd
00000000001ade98	b.ne	0x1adedc
00000000001ade9c	ldr	x9, [sp]
00000000001adea0	ldr	x10, [x9]
00000000001adea4	mov	x11, #0x6f70
00000000001adea8	movk	x11, #0x796c, lsl #16
00000000001adeac	movk	x11, #0x656d, lsl #32
00000000001adeb0	movk	x11, #0x7272, lsl #48
00000000001adeb4	eor	x10, x10, x11
00000000001adeb8	ldur	x9, [x9, #0x5]
00000000001adebc	mov	x11, #0x7265
00000000001adec0	movk	x11, #0x6572, lsl #16
00000000001adec4	movk	x11, #0x6570, lsl #32
00000000001adec8	movk	x11, #0x7461, lsl #48
00000000001adecc	eor	x9, x9, x11
00000000001aded0	orr	x9, x10, x9
00000000001aded4	cbz	x9, 0x1ae0f4
00000000001aded8	ldr	x9, [sp, #0x8]
00000000001adedc	cmp	x9, #0xb
00000000001adee0	b.ne	0x1adf24
00000000001adee4	ldr	x9, [sp]
00000000001adee8	ldr	x10, [x9]
00000000001adeec	mov	x11, #0x6f70
00000000001adef0	movk	x11, #0x796c, lsl #16
00000000001adef4	movk	x11, #0x656d, lsl #32
00000000001adef8	movk	x11, #0x6672, lsl #48
00000000001adefc	eor	x10, x10, x11
00000000001adf00	ldur	x9, [x9, #0x3]
00000000001adf04	mov	x11, #0x6d79
00000000001adf08	movk	x11, #0x7265, lsl #16
00000000001adf0c	movk	x11, #0x6c66, lsl #32
00000000001adf10	movk	x11, #0x7069, lsl #48
00000000001adf14	eor	x9, x9, x11
00000000001adf18	orr	x9, x10, x9
00000000001adf1c	cbz	x9, 0x1ae0f4
00000000001adf20	ldr	x9, [sp, #0x8]
00000000001adf24	cmp	x9, #0x17
00000000001adf28	b.ne	0x1adf84
00000000001adf2c	ldr	x9, [sp]
00000000001adf30	mov	x10, #0x6f6d
00000000001adf34	movk	x10, #0x656c, lsl #16
00000000001adf38	movk	x10, #0x7563, lsl #32
00000000001adf3c	movk	x10, #0x616c, lsl #48
00000000001adf40	ldp	x11, x12, [x9]
00000000001adf44	eor	x10, x11, x10
00000000001adf48	mov	x11, #0x5772
00000000001adf4c	movk	x11, #0x6965, lsl #16
00000000001adf50	movk	x11, #0x6867, lsl #32
00000000001adf54	movk	x11, #0x4f74, lsl #48
00000000001adf58	eor	x11, x12, x11
00000000001adf5c	ldur	x9, [x9, #0xf]
00000000001adf60	mov	x12, #0x764f
00000000001adf64	movk	x12, #0x7265, lsl #16
00000000001adf68	movk	x12, #0x6972, lsl #32
00000000001adf6c	movk	x12, #0x6564, lsl #48
00000000001adf70	eor	x9, x9, x12
00000000001adf74	orr	x10, x10, x11
00000000001adf78	orr	x9, x10, x9
00000000001adf7c	cbz	x9, 0x1ae0f4
00000000001adf80	ldr	x9, [sp, #0x8]
00000000001adf84	cmp	x9, #0x19
00000000001adf88	b.ne	0x1ae158
00000000001adf8c	ldr	x9, [sp]
00000000001adf90	mov	x10, #0x6170
00000000001adf94	movk	x10, #0x6172, lsl #16
00000000001adf98	movk	x10, #0x656d, lsl #32
00000000001adf9c	movk	x10, #0x6574, lsl #48
00000000001adfa0	ldp	x11, x12, [x9]
00000000001adfa4	eor	x10, x11, x10
00000000001adfa8	mov	x11, #0x6972
00000000001adfac	movk	x11, #0x657a, lsl #16
00000000001adfb0	movk	x11, #0x4264, lsl #32
00000000001adfb4	movk	x11, #0x6172, lsl #48
00000000001adfb8	eor	x11, x12, x11
00000000001adfbc	ldr	x12, [x9, #0x10]
00000000001adfc0	mov	x13, #0x6b63
00000000001adfc4	movk	x13, #0x7465, lsl #16
00000000001adfc8	movk	x13, #0x614c, lsl #32
00000000001adfcc	movk	x13, #0x6562, lsl #48
00000000001adfd0	eor	x12, x12, x13
00000000001adfd4	ldrb	w9, [x9, #0x18]
00000000001adfd8	mov	w13, #0x6c
00000000001adfdc	eor	x9, x9, x13
00000000001adfe0	orr	x10, x10, x11
00000000001adfe4	orr	x9, x12, x9
00000000001adfe8	orr	x9, x10, x9
00000000001adfec	cmp	x9, #0x0
00000000001adff0	cset	w19, ne
00000000001adff4	tbz	w8, #0x7, 0x1addd4
00000000001adff8	b	0x1ae15c
00000000001adffc	subs	w9, w8, #0xb
00000000001ae000	b.eq	0x1ae0b4
00000000001ae004	cmp	w8, #0xc
00000000001ae008	b.ne	0x1addd4
00000000001ae00c	ldr	x10, [sp]
00000000001ae010	mov	x11, #0x7262
00000000001ae014	movk	x11, #0x6361, lsl #16
00000000001ae018	movk	x11, #0x656b, lsl #32
00000000001ae01c	movk	x11, #0x7574, lsl #48
00000000001ae020	eor	x10, x10, x11
00000000001ae024	ldr	w11, [sp, #0x8]
00000000001ae028	mov	w12, #0x6173
00000000001ae02c	movk	w12, #0x6567, lsl #16
00000000001ae030	eor	x11, x11, x12
00000000001ae034	orr	x10, x10, x11
00000000001ae038	cbz	x10, 0x1addd0
00000000001ae03c	ubfx	w10, w9, #1, #7
00000000001ae040	bfi	w10, w9, #7, #25
00000000001ae044	and	w9, w10, #0xff
00000000001ae048	mov	w19, #0x1
00000000001ae04c	cmp	w9, #0x7
00000000001ae050	b.hi	0x1addd4
00000000001ae054	mov	x9, sp
00000000001ae058	and	x10, x10, #0xff
00000000001ae05c	adrp	x11, 993 ; 0x58f000
00000000001ae060	add	x11, x11, #0x7e3
00000000001ae064	adr	x12, #-656
00000000001ae068	ldrb	w13, [x11, x10]
00000000001ae06c	add	x12, x12, x13, lsl #2
00000000001ae070	br	x12
00000000001ae074	ldr	x9, [sp]
00000000001ae078	mov	x10, #0x6f70
00000000001ae07c	movk	x10, #0x796c, lsl #16
00000000001ae080	movk	x10, #0x656d, lsl #32
00000000001ae084	movk	x10, #0x7272, lsl #48
00000000001ae088	eor	x9, x9, x10
00000000001ae08c	ldur	x10, [sp, #0x5]
00000000001ae090	mov	x11, #0x7265
00000000001ae094	movk	x11, #0x6572, lsl #16
00000000001ae098	movk	x11, #0x6570, lsl #32
00000000001ae09c	movk	x11, #0x7461, lsl #48
00000000001ae0a0	eor	x10, x10, x11
00000000001ae0a4	orr	x9, x9, x10
00000000001ae0a8	cbz	x9, 0x1ae14c
00000000001ae0ac	cmp	w8, #0xb
00000000001ae0b0	b.ne	0x1ae0ec
00000000001ae0b4	ldr	x9, [sp]
00000000001ae0b8	mov	x10, #0x6f70
00000000001ae0bc	movk	x10, #0x796c, lsl #16
00000000001ae0c0	movk	x10, #0x656d, lsl #32
00000000001ae0c4	movk	x10, #0x6672, lsl #48
00000000001ae0c8	eor	x9, x9, x10
00000000001ae0cc	ldur	x10, [sp, #0x3]
00000000001ae0d0	mov	x11, #0x6d79
00000000001ae0d4	movk	x11, #0x7265, lsl #16
00000000001ae0d8	movk	x11, #0x6c66, lsl #32
00000000001ae0dc	movk	x11, #0x7069, lsl #48
00000000001ae0e0	eor	x10, x10, x11
00000000001ae0e4	orr	x9, x9, x10
00000000001ae0e8	cbz	x9, 0x1ae14c
00000000001ae0ec	mov	w19, #0x1
00000000001ae0f0	b	0x1addd4
00000000001ae0f4	mov	w19, #0x0
00000000001ae0f8	b	0x1ae15c
00000000001ae0fc	mov	x9, #0x6f6d
00000000001ae100	movk	x9, #0x656c, lsl #16
00000000001ae104	movk	x9, #0x7563, lsl #32
00000000001ae108	movk	x9, #0x616c, lsl #48
00000000001ae10c	ldp	x10, x11, [sp]
00000000001ae110	eor	x9, x10, x9
00000000001ae114	mov	x10, #0x5772
00000000001ae118	movk	x10, #0x6965, lsl #16
00000000001ae11c	movk	x10, #0x6867, lsl #32
00000000001ae120	movk	x10, #0x4f74, lsl #48
00000000001ae124	eor	x10, x11, x10
00000000001ae128	ldur	x11, [sp, #0xf]
00000000001ae12c	mov	x12, #0x764f
00000000001ae130	movk	x12, #0x7265, lsl #16
00000000001ae134	movk	x12, #0x6972, lsl #32
00000000001ae138	movk	x12, #0x6564, lsl #48
00000000001ae13c	eor	x11, x11, x12
00000000001ae140	orr	x9, x9, x10
00000000001ae144	orr	x9, x9, x11
00000000001ae148	cbnz	x9, 0x1ae0ec
00000000001ae14c	mov	w19, #0x0
00000000001ae150	tbz	w8, #0x7, 0x1addd4
00000000001ae154	b	0x1ae15c
00000000001ae158	mov	w19, #0x1
00000000001ae15c	ldr	x0, [sp]
00000000001ae160	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ae164	b	0x1addd4
```

### `CDBracket::HideTag(CDObjectTag*)`

- **符号原名**：`__ZN9CDBracket7HideTagEP11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：232 行

```asm
00000000001ab8f0	cbz	x1, 0x1ab938
00000000001ab8f4	stp	x20, x19, [sp, #-0x20]!
00000000001ab8f8	stp	x29, x30, [sp, #0x10]
00000000001ab8fc	add	x29, sp, #0x10
00000000001ab900	mov	x19, x1
00000000001ab904	add	x8, x1, #0x248
00000000001ab908	ldrsb	w9, [x1, #0x25f]
00000000001ab90c	tbnz	w9, #0x1f, 0x1ab93c
00000000001ab910	and	w9, w9, #0xff
00000000001ab914	cmp	w9, #0xc
00000000001ab918	b.le	0x1abaf0
00000000001ab91c	cmp	w9, #0xd
00000000001ab920	b.eq	0x1abb60
00000000001ab924	cmp	w9, #0x17
00000000001ab928	b.eq	0x1abbe8
00000000001ab92c	cmp	w9, #0x19
00000000001ab930	b.eq	0x1aba78
00000000001ab934	b	0x1abc74
00000000001ab938	ret
00000000001ab93c	ldr	x9, [x19, #0x250]
00000000001ab940	cmp	x9, #0xc
00000000001ab944	b.ne	0x1ab97c
00000000001ab948	ldr	x10, [x8]
00000000001ab94c	ldr	x11, [x10]
00000000001ab950	mov	x12, #0x7262
00000000001ab954	movk	x12, #0x6361, lsl #16
00000000001ab958	movk	x12, #0x656b, lsl #32
00000000001ab95c	movk	x12, #0x7574, lsl #48
00000000001ab960	eor	x11, x11, x12
00000000001ab964	ldr	w10, [x10, #0x8]
00000000001ab968	mov	w12, #0x6173
00000000001ab96c	movk	w12, #0x6567, lsl #16
00000000001ab970	eor	x10, x10, x12
00000000001ab974	orr	x10, x11, x10
00000000001ab978	cbz	x10, 0x1abc5c
00000000001ab97c	cmp	x9, #0xd
00000000001ab980	b.ne	0x1ab9c4
00000000001ab984	ldr	x9, [x8]
00000000001ab988	ldr	x10, [x9]
00000000001ab98c	mov	x11, #0x6f70
00000000001ab990	movk	x11, #0x796c, lsl #16
00000000001ab994	movk	x11, #0x656d, lsl #32
00000000001ab998	movk	x11, #0x7272, lsl #48
00000000001ab99c	eor	x10, x10, x11
00000000001ab9a0	ldur	x9, [x9, #0x5]
00000000001ab9a4	mov	x11, #0x7265
00000000001ab9a8	movk	x11, #0x6572, lsl #16
00000000001ab9ac	movk	x11, #0x6570, lsl #32
00000000001ab9b0	movk	x11, #0x7461, lsl #48
00000000001ab9b4	eor	x9, x9, x11
00000000001ab9b8	orr	x9, x10, x9
00000000001ab9bc	cbz	x9, 0x1abc68
00000000001ab9c0	ldr	x9, [x19, #0x250]
00000000001ab9c4	cmp	x9, #0xb
00000000001ab9c8	b.ne	0x1aba0c
00000000001ab9cc	ldr	x9, [x8]
00000000001ab9d0	ldr	x10, [x9]
00000000001ab9d4	mov	x11, #0x6f70
00000000001ab9d8	movk	x11, #0x796c, lsl #16
00000000001ab9dc	movk	x11, #0x656d, lsl #32
00000000001ab9e0	movk	x11, #0x6672, lsl #48
00000000001ab9e4	eor	x10, x10, x11
00000000001ab9e8	ldur	x9, [x9, #0x3]
00000000001ab9ec	mov	x11, #0x6d79
00000000001ab9f0	movk	x11, #0x7265, lsl #16
00000000001ab9f4	movk	x11, #0x6c66, lsl #32
00000000001ab9f8	movk	x11, #0x7069, lsl #48
00000000001ab9fc	eor	x9, x9, x11
00000000001aba00	orr	x9, x10, x9
00000000001aba04	cbz	x9, 0x1abbd8
00000000001aba08	ldr	x9, [x19, #0x250]
00000000001aba0c	cmp	x9, #0x17
00000000001aba10	b.ne	0x1aba6c
00000000001aba14	ldr	x9, [x8]
00000000001aba18	mov	x10, #0x6f6d
00000000001aba1c	movk	x10, #0x656c, lsl #16
00000000001aba20	movk	x10, #0x7563, lsl #32
00000000001aba24	movk	x10, #0x616c, lsl #48
00000000001aba28	ldp	x11, x12, [x9]
00000000001aba2c	eor	x10, x11, x10
00000000001aba30	mov	x11, #0x5772
00000000001aba34	movk	x11, #0x6965, lsl #16
00000000001aba38	movk	x11, #0x6867, lsl #32
00000000001aba3c	movk	x11, #0x4f74, lsl #48
00000000001aba40	eor	x11, x12, x11
00000000001aba44	ldur	x9, [x9, #0xf]
00000000001aba48	mov	x12, #0x764f
00000000001aba4c	movk	x12, #0x7265, lsl #16
00000000001aba50	movk	x12, #0x6972, lsl #32
00000000001aba54	movk	x12, #0x6564, lsl #48
00000000001aba58	eor	x9, x9, x12
00000000001aba5c	orr	x10, x10, x11
00000000001aba60	orr	x9, x10, x9
00000000001aba64	cbz	x9, 0x1abc38
00000000001aba68	ldr	x9, [x19, #0x250]
00000000001aba6c	cmp	x9, #0x19
00000000001aba70	b.ne	0x1abc74
00000000001aba74	ldr	x8, [x8]
00000000001aba78	mov	x9, #0x6170
00000000001aba7c	movk	x9, #0x6172, lsl #16
00000000001aba80	movk	x9, #0x656d, lsl #32
00000000001aba84	movk	x9, #0x6574, lsl #48
00000000001aba88	ldp	x10, x11, [x8]
00000000001aba8c	eor	x9, x10, x9
00000000001aba90	mov	x10, #0x6972
00000000001aba94	movk	x10, #0x657a, lsl #16
00000000001aba98	movk	x10, #0x4264, lsl #32
00000000001aba9c	movk	x10, #0x6172, lsl #48
00000000001abaa0	eor	x10, x11, x10
00000000001abaa4	ldr	x11, [x8, #0x10]
00000000001abaa8	mov	x12, #0x6b63
00000000001abaac	movk	x12, #0x7465, lsl #16
00000000001abab0	movk	x12, #0x614c, lsl #32
00000000001abab4	movk	x12, #0x6562, lsl #48
00000000001abab8	eor	x11, x11, x12
00000000001ababc	ldrb	w8, [x8, #0x18]
00000000001abac0	mov	w12, #0x6c
00000000001abac4	eor	x8, x8, x12
00000000001abac8	orr	x9, x9, x10
00000000001abacc	orr	x8, x11, x8
00000000001abad0	orr	x8, x9, x8
00000000001abad4	cbnz	x8, 0x1abc74
00000000001abad8	strb	wzr, [x0, #0x156]
00000000001abadc	ldrb	w8, [x0, #0x154]
00000000001abae0	cbz	w8, 0x1abc5c
00000000001abae4	ldr	x8, [x0, #0x1d8]
00000000001abae8	cbnz	x8, 0x1abc4c
00000000001abaec	b	0x1abc5c
00000000001abaf0	subs	w10, w9, #0xb
00000000001abaf4	b.eq	0x1abba0
00000000001abaf8	cmp	w9, #0xc
00000000001abafc	b.ne	0x1abc74
00000000001abb00	ldr	x11, [x8]
00000000001abb04	mov	x12, #0x7262
00000000001abb08	movk	x12, #0x6361, lsl #16
00000000001abb0c	movk	x12, #0x656b, lsl #32
00000000001abb10	movk	x12, #0x7574, lsl #48
00000000001abb14	eor	x11, x11, x12
00000000001abb18	ldr	w12, [x8, #0x8]
00000000001abb1c	mov	w13, #0x6173
00000000001abb20	movk	w13, #0x6567, lsl #16
00000000001abb24	eor	x12, x12, x13
00000000001abb28	orr	x11, x11, x12
00000000001abb2c	cbz	x11, 0x1abc5c
00000000001abb30	ubfx	w11, w10, #1, #7
00000000001abb34	bfi	w11, w10, #7, #25
00000000001abb38	and	w10, w11, #0xff
00000000001abb3c	cmp	w10, #0x7
00000000001abb40	b.hi	0x1abc74
00000000001abb44	and	x10, x11, #0xff
00000000001abb48	adrp	x11, 996 ; 0x58f000
00000000001abb4c	add	x11, x11, #0x7c8
00000000001abb50	adr	x12, #-216
00000000001abb54	ldrb	w13, [x11, x10]
00000000001abb58	add	x12, x12, x13, lsl #2
00000000001abb5c	br	x12
00000000001abb60	ldr	x10, [x8]
00000000001abb64	mov	x11, #0x6f70
00000000001abb68	movk	x11, #0x796c, lsl #16
00000000001abb6c	movk	x11, #0x656d, lsl #32
00000000001abb70	movk	x11, #0x7272, lsl #48
00000000001abb74	eor	x10, x10, x11
00000000001abb78	ldur	x11, [x8, #0x5]
00000000001abb7c	mov	x12, #0x7265
00000000001abb80	movk	x12, #0x6572, lsl #16
00000000001abb84	movk	x12, #0x6570, lsl #32
00000000001abb88	movk	x12, #0x7461, lsl #48
00000000001abb8c	eor	x11, x11, x12
00000000001abb90	orr	x10, x10, x11
00000000001abb94	cbz	x10, 0x1abc68
00000000001abb98	cmp	w9, #0xb
00000000001abb9c	b.ne	0x1abc74
00000000001abba0	ldr	x9, [x8]
00000000001abba4	mov	x10, #0x6f70
00000000001abba8	movk	x10, #0x796c, lsl #16
00000000001abbac	movk	x10, #0x656d, lsl #32
00000000001abbb0	movk	x10, #0x6672, lsl #48
00000000001abbb4	eor	x9, x9, x10
00000000001abbb8	ldur	x8, [x8, #0x3]
00000000001abbbc	mov	x10, #0x6d79
00000000001abbc0	movk	x10, #0x7265, lsl #16
00000000001abbc4	movk	x10, #0x6c66, lsl #32
00000000001abbc8	movk	x10, #0x7069, lsl #48
00000000001abbcc	eor	x8, x8, x10
00000000001abbd0	orr	x8, x9, x8
00000000001abbd4	cbnz	x8, 0x1abc74
00000000001abbd8	mov	w1, #0x0
00000000001abbdc	mov	w2, #0x1
00000000001abbe0	bl	__ZN9CDBracket18SetPolymerFlipTypeE18CDXPolymerFlipTypeb
00000000001abbe4	b	0x1abc74
00000000001abbe8	mov	x9, #0x6f6d
00000000001abbec	movk	x9, #0x656c, lsl #16
00000000001abbf0	movk	x9, #0x7563, lsl #32
00000000001abbf4	movk	x9, #0x616c, lsl #48
00000000001abbf8	ldp	x10, x11, [x8]
00000000001abbfc	eor	x9, x10, x9
00000000001abc00	mov	x10, #0x5772
00000000001abc04	movk	x10, #0x6965, lsl #16
00000000001abc08	movk	x10, #0x6867, lsl #32
00000000001abc0c	movk	x10, #0x4f74, lsl #48
00000000001abc10	eor	x10, x11, x10
00000000001abc14	ldur	x8, [x8, #0xf]
00000000001abc18	mov	x11, #0x764f
00000000001abc1c	movk	x11, #0x7265, lsl #16
00000000001abc20	movk	x11, #0x6972, lsl #32
00000000001abc24	movk	x11, #0x6564, lsl #48
00000000001abc28	eor	x8, x8, x11
00000000001abc2c	orr	x9, x9, x10
00000000001abc30	orr	x8, x9, x8
00000000001abc34	cbnz	x8, 0x1abc74
00000000001abc38	strb	wzr, [x0, #0x157]
00000000001abc3c	ldrb	w8, [x0, #0x154]
00000000001abc40	cbz	w8, 0x1abc5c
00000000001abc44	ldr	x8, [x0, #0x1e0]
00000000001abc48	cbz	x8, 0x1abc5c
00000000001abc4c	ldrb	w8, [x8, #0x3c]
00000000001abc50	cbz	w8, 0x1abc5c
00000000001abc54	bl	__ZN9CDBracket22RefreshOverrideBracketEv
00000000001abc58	b	0x1abc74
00000000001abc5c	mov	w1, #0x0
00000000001abc60	bl	__ZN9CDBracket15SetBracketUsageE15CDXBracketUsage
00000000001abc64	b	0x1abc74
00000000001abc68	mov	w1, #0x0
00000000001abc6c	mov	w2, #0x1
00000000001abc70	bl	__ZN9CDBracket23SetPolymerRepeatPatternE23CDXPolymerRepeatPatternb
00000000001abc74	ldr	x8, [x19]
00000000001abc78	ldr	x2, [x8, #0x28]
00000000001abc7c	mov	x0, x19
00000000001abc80	mov	w1, #0x0
00000000001abc84	ldp	x29, x30, [sp, #0x10]
00000000001abc88	ldp	x20, x19, [sp], #0x20
00000000001abc8c	br	x2
```

### `CDBracket::AdjustMultiplier(double)`

- **符号原名**：`__ZN9CDBracket16AdjustMultiplierEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：216 行

```asm
00000000001af0c0	sub	sp, sp, #0x1d0
00000000001af0c4	stp	d9, d8, [sp, #0x180]
00000000001af0c8	stp	x28, x27, [sp, #0x190]
00000000001af0cc	stp	x22, x21, [sp, #0x1a0]
00000000001af0d0	stp	x20, x19, [sp, #0x1b0]
00000000001af0d4	stp	x29, x30, [sp, #0x1c0]
00000000001af0d8	add	x29, sp, #0x1c0
00000000001af0dc	ldr	w8, [x0, #0x148]
00000000001af0e0	cmp	w8, #0x10
00000000001af0e4	b.ne	0x1af388
00000000001af0e8	mov	x19, x0
00000000001af0ec	ldrb	w8, [x0, #0x154]
00000000001af0f0	cbz	w8, 0x1af388
00000000001af0f4	ldr	x8, [x19, #0x1d0]
00000000001af0f8	cbz	x8, 0x1af388
00000000001af0fc	fmov	d8, d0
00000000001af100	sub	x21, x29, #0x80
00000000001af104	ldrsb	w9, [x8, #0x107]
00000000001af108	tbnz	w9, #0x1f, 0x1af120
00000000001af10c	ldr	q0, [x8, #0xf0]!
00000000001af110	str	q0, [x21, #0x20]
00000000001af114	ldr	x8, [x8, #0x10]
00000000001af118	stur	x8, [x29, #-0x50]
00000000001af11c	b	0x1af12c
00000000001af120	ldp	x1, x2, [x8, #0xf0]
00000000001af124	sub	x0, x29, #0x60
00000000001af128	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001af12c	adrp	x1, 1134 ; 0x61d000
00000000001af130	add	x1, x1, #0x2e1 ; literal pool for: "1"
00000000001af134	sub	x0, x29, #0x80
00000000001af138	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001af13c	fcmp	d8, #0.0
00000000001af140	b.le	0x1af2c8
00000000001af144	ldrb	w8, [x19, #0x155]
00000000001af148	cbnz	w8, 0x1af2c8
00000000001af14c	mov	x0, x19
00000000001af150	bl	__ZNK9CDBracket31GetMolecularWeightOverrideValueEv
00000000001af154	fmov	d9, d0
00000000001af158	fcmp	d0, #0.0
00000000001af15c	b.le	0x1af238
00000000001af160	add	x0, sp, #0x38
00000000001af164	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001af168	fdiv	d0, d9, d8
00000000001af16c	add	x20, sp, #0x38
00000000001af170	add	x0, sp, #0x38
00000000001af174	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001af178	add	x20, x20, #0x8
00000000001af17c	add	x8, sp, #0x8
00000000001af180	mov	x0, x20
00000000001af184	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001af188	add	x8, sp, #0x20
00000000001af18c	add	x0, sp, #0x8
00000000001af190	mov	w1, #0x1
00000000001af194	mov	w2, #0x0
00000000001af198	mov	w3, #0x0
00000000001af19c	bl	__Z16InternationalizeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbbb
00000000001af1a0	ldursb	w8, [x29, #-0x69]
00000000001af1a4	tbz	w8, #0x1f, 0x1af1b0
00000000001af1a8	ldur	x0, [x29, #-0x80]
00000000001af1ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af1b0	ldr	q0, [sp, #0x20]
00000000001af1b4	str	q0, [x21]
00000000001af1b8	ldr	x8, [sp, #0x30]
00000000001af1bc	stur	x8, [x29, #-0x70]
00000000001af1c0	strb	wzr, [sp, #0x37]
00000000001af1c4	strb	wzr, [sp, #0x20]
00000000001af1c8	ldrsb	w8, [sp, #0x1f]
00000000001af1cc	tbz	w8, #0x1f, 0x1af1d8
00000000001af1d0	ldr	x0, [sp, #0x8]
00000000001af1d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af1d8	adrp	x21, 1227 ; 0x67a000
00000000001af1dc	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001af1e0	ldr	x8, [x21]
00000000001af1e4	str	x8, [sp, #0x38]
00000000001af1e8	ldr	x9, [x21, #0x18]
00000000001af1ec	ldur	x8, [x8, #-0x18]
00000000001af1f0	add	x22, sp, #0x38
00000000001af1f4	str	x9, [x22, x8]
00000000001af1f8	adrp	x8, 1227 ; 0x67a000
00000000001af1fc	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001af200	add	x8, x8, #0x10
00000000001af204	str	x8, [sp, #0x40]
00000000001af208	ldrsb	w8, [sp, #0x97]
00000000001af20c	tbz	w8, #0x1f, 0x1af218
00000000001af210	ldr	x0, [sp, #0x80]
00000000001af214	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af218	mov	x0, x20
00000000001af21c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001af220	add	x1, x21, #0x8
00000000001af224	add	x0, sp, #0x38
00000000001af228	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000001af22c	add	x0, x22, #0x70
00000000001af230	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001af234	b	0x1af2c8
00000000001af238	mov	x0, x19
00000000001af23c	bl	__ZNK9CDBracket50GetMultiplierFromMolecularWeightOverrideRangeLabelEv
00000000001af240	fmov	d8, d0
00000000001af244	fcmp	d0, #0.0
00000000001af248	b.le	0x1af2c8
00000000001af24c	add	x0, sp, #0x38
00000000001af250	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001af254	add	x20, sp, #0x38
00000000001af258	add	x0, sp, #0x38
00000000001af25c	fmov	d0, d8
00000000001af260	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001af264	add	x0, x20, #0x8
00000000001af268	add	x8, sp, #0x8
00000000001af26c	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001af270	add	x8, sp, #0x20
00000000001af274	add	x0, sp, #0x8
00000000001af278	mov	w1, #0x1
00000000001af27c	mov	w2, #0x0
00000000001af280	mov	w3, #0x0
00000000001af284	bl	__Z16InternationalizeRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbbb
00000000001af288	ldursb	w8, [x29, #-0x69]
00000000001af28c	tbz	w8, #0x1f, 0x1af298
00000000001af290	ldur	x0, [x29, #-0x80]
00000000001af294	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af298	ldr	q0, [sp, #0x20]
00000000001af29c	str	q0, [x21]
00000000001af2a0	ldr	x8, [sp, #0x30]
00000000001af2a4	stur	x8, [x29, #-0x70]
00000000001af2a8	strb	wzr, [sp, #0x37]
00000000001af2ac	strb	wzr, [sp, #0x20]
00000000001af2b0	ldrsb	w8, [sp, #0x1f]
00000000001af2b4	tbz	w8, #0x1f, 0x1af2c0
00000000001af2b8	ldr	x0, [sp, #0x8]
00000000001af2bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af2c0	add	x0, sp, #0x38
00000000001af2c4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001af2c8	ldurb	w8, [x29, #-0x49]
00000000001af2cc	sxtb	w9, w8
00000000001af2d0	ldur	x10, [x29, #-0x58]
00000000001af2d4	cmp	w9, #0x0
00000000001af2d8	csel	x2, x10, x8, lt
00000000001af2dc	ldurb	w9, [x29, #-0x69]
00000000001af2e0	sxtb	w20, w9
00000000001af2e4	ldur	x10, [x29, #-0x78]
00000000001af2e8	cmp	w20, #0x0
00000000001af2ec	csel	x9, x10, x9, lt
00000000001af2f0	cmp	x2, x9
00000000001af2f4	b.ne	0x1af348
00000000001af2f8	ldur	x9, [x29, #-0x80]
00000000001af2fc	cmp	w20, #0x0
00000000001af300	sub	x10, x29, #0x80
00000000001af304	csel	x1, x9, x10, lt
00000000001af308	tbnz	w8, #0x7, 0x1af33c
00000000001af30c	cbz	x2, 0x1af36c
00000000001af310	sub	x8, x8, #0x1
00000000001af314	sub	x9, x29, #0x60
00000000001af318	ldrb	w10, [x9], #0x1
00000000001af31c	ldrb	w11, [x1], #0x1
00000000001af320	cmp	w10, w11
00000000001af324	ccmp	x8, #0x0, #0x4, eq
00000000001af328	sub	x8, x8, #0x1
00000000001af32c	b.ne	0x1af318
00000000001af330	cmp	w10, w11
00000000001af334	b.ne	0x1af348
00000000001af338	b	0x1af36c
00000000001af33c	ldur	x0, [x29, #-0x60]
00000000001af340	bl	0x575e84 ; symbol stub for: _memcmp
00000000001af344	cbz	w0, 0x1af36c
00000000001af348	ldr	x0, [x19, #0x1d0]
00000000001af34c	ldr	x8, [x0]
00000000001af350	ldr	x8, [x8, #0x480]
00000000001af354	sub	x1, x29, #0x80
00000000001af358	mov	w2, #0x0
00000000001af35c	blr	x8
00000000001af360	mov	x0, x19
00000000001af364	bl	__ZN9CDBracket22RefreshOverrideBracketEv
00000000001af368	ldurb	w20, [x29, #-0x69]
00000000001af36c	tbz	w20, #0x7, 0x1af378
00000000001af370	ldur	x0, [x29, #-0x80]
00000000001af374	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af378	ldursb	w8, [x29, #-0x49]
00000000001af37c	tbz	w8, #0x1f, 0x1af388
00000000001af380	ldur	x0, [x29, #-0x60]
00000000001af384	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af388	ldp	x29, x30, [sp, #0x1c0]
00000000001af38c	ldp	x20, x19, [sp, #0x1b0]
00000000001af390	ldp	x22, x21, [sp, #0x1a0]
00000000001af394	ldp	x28, x27, [sp, #0x190]
00000000001af398	ldp	d9, d8, [sp, #0x180]
00000000001af39c	add	sp, sp, #0x1d0
00000000001af3a0	ret
00000000001af3a4	b	0x1af3b8
00000000001af3a8	b	0x1af3d4
00000000001af3ac	b	0x1af3d4
00000000001af3b0	b	0x1af3f4
00000000001af3b4	b	0x1af3f4
00000000001af3b8	mov	x19, x0
00000000001af3bc	ldrsb	w8, [sp, #0x1f]
00000000001af3c0	tbz	w8, #0x1f, 0x1af3d8
00000000001af3c4	ldr	x0, [sp, #0x8]
00000000001af3c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af3cc	b	0x1af3d8
00000000001af3d0	b	0x1af3d4
00000000001af3d4	mov	x19, x0
00000000001af3d8	add	x0, sp, #0x38
00000000001af3dc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001af3e0	b	0x1af3f8
00000000001af3e4	b	0x1af3f4
00000000001af3e8	b	0x1af3f4
00000000001af3ec	mov	x19, x0
00000000001af3f0	b	0x1af408
00000000001af3f4	mov	x19, x0
00000000001af3f8	ldursb	w8, [x29, #-0x69]
00000000001af3fc	tbz	w8, #0x1f, 0x1af408
00000000001af400	ldur	x0, [x29, #-0x80]
00000000001af404	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af408	ldursb	w8, [x29, #-0x49]
00000000001af40c	tbz	w8, #0x1f, 0x1af418
00000000001af410	ldur	x0, [x29, #-0x60]
00000000001af414	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af418	mov	x0, x19
00000000001af41c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK9CDBracket4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：183 行

```asm
00000000001aa6b8	sub	sp, sp, #0xc0
00000000001aa6bc	stp	d13, d12, [sp, #0x60]
00000000001aa6c0	stp	d11, d10, [sp, #0x70]
00000000001aa6c4	stp	d9, d8, [sp, #0x80]
00000000001aa6c8	stp	x22, x21, [sp, #0x90]
00000000001aa6cc	stp	x20, x19, [sp, #0xa0]
00000000001aa6d0	stp	x29, x30, [sp, #0xb0]
00000000001aa6d4	add	x29, sp, #0xb0
00000000001aa6d8	mov	x19, x1
00000000001aa6dc	mov	x20, x0
00000000001aa6e0	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001aa6e4	fmov	d8, d0
00000000001aa6e8	mov	x0, x20
00000000001aa6ec	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001aa6f0	fmov	d9, d0
00000000001aa6f4	ldr	x8, [x20]
00000000001aa6f8	ldr	x8, [x8, #0xb8]
00000000001aa6fc	mov	x0, x20
00000000001aa700	blr	x8
00000000001aa704	ldp	d10, d11, [x20, #0xf8]
00000000001aa708	ldp	d12, d13, [x20, #0x108]
00000000001aa70c	mov	x0, x20
00000000001aa710	bl	__ZNK8CDObject18GetInternToleranceEv
00000000001aa714	fsub	d1, d11, d0
00000000001aa718	fsub	d2, d10, d0
00000000001aa71c	fadd	d3, d13, d0
00000000001aa720	fadd	d0, d12, d0
00000000001aa724	ldp	d4, d5, [x19]
00000000001aa728	adrp	x8, 990 ; 0x588000
00000000001aa72c	ldr	d6, [x8, #0x3a0]
00000000001aa730	fadd	d7, d4, d6
00000000001aa734	fadd	d3, d3, d6
00000000001aa738	fadd	d16, d5, d6
00000000001aa73c	fadd	d0, d0, d6
00000000001aa740	fcmp	d1, d7
00000000001aa744	fccmp	d3, d4, #0x4, ls
00000000001aa748	fccmp	d2, d16, #0x2, gt
00000000001aa74c	fccmp	d0, d5, #0x4, ls
00000000001aa750	b.gt	0x1aa75c
00000000001aa754	mov	w0, #0x0
00000000001aa758	b	0x1aa974
00000000001aa75c	fmov	d0, #0.50000000
00000000001aa760	fmul	d0, d9, d0
00000000001aa764	fadd	d8, d8, d0
00000000001aa768	ldr	w8, [x20, #0xf0]
00000000001aa76c	sub	w9, w8, #0x3
00000000001aa770	cmp	w9, #0x2
00000000001aa774	b.hs	0x1aa8d0
00000000001aa778	add	x21, x20, #0x118
00000000001aa77c	fmul	d8, d8, d8
00000000001aa780	add	x22, x20, #0x130
00000000001aa784	ldp	d10, d9, [x20, #0x130]
00000000001aa788	ldp	d11, d12, [x20, #0x118]
00000000001aa78c	mov	w0, #0x4c
00000000001aa790	bl	__Z18IsFeatureAvailable7Feature
00000000001aa794	cmp	w0, #0x0
00000000001aa798	mov	x8, #0x3fb0000000000000
00000000001aa79c	fmov	d0, x8
00000000001aa7a0	adrp	x8, 997 ; 0x58f000
00000000001aa7a4	ldr	d1, [x8, #0x798]
00000000001aa7a8	fcsel	d13, d1, d0, ne
00000000001aa7ac	mov	x0, x19
00000000001aa7b0	mov	x1, x21
00000000001aa7b4	mov	x2, x22
00000000001aa7b8	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001aa7bc	fcmp	d0, d8
00000000001aa7c0	b.ls	0x1aa8c8
00000000001aa7c4	fsub	d0, d12, d9
00000000001aa7c8	fsub	d1, d10, d11
00000000001aa7cc	fmul	d9, d0, d13
00000000001aa7d0	fmul	d2, d1, d13
00000000001aa7d4	ldr	d0, [x20, #0x118]
00000000001aa7d8	fadd	d0, d9, d0
00000000001aa7dc	str	d0, [sp, #0x40]
00000000001aa7e0	ldr	q0, [x20, #0x120]
00000000001aa7e4	movi.2d	v1, #0000000000000000
00000000001aa7e8	mov.d	v1[0], v2[0]
00000000001aa7ec	stp	q2, q1, [sp]
00000000001aa7f0	fadd.2d	v0, v1, v0
00000000001aa7f4	stur	q0, [sp, #0x48]
00000000001aa7f8	add	x2, sp, #0x40
00000000001aa7fc	mov	x0, x19
00000000001aa800	mov	x1, x21
00000000001aa804	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001aa808	fcmp	d0, d8
00000000001aa80c	b.ls	0x1aa8c8
00000000001aa810	ldr	d0, [x20, #0x118]
00000000001aa814	fadd	d0, d9, d0
00000000001aa818	str	d0, [sp, #0x40]
00000000001aa81c	ldr	q0, [x20, #0x120]
00000000001aa820	ldr	q1, [sp, #0x10]
00000000001aa824	fadd.2d	v0, v1, v0
00000000001aa828	stur	q0, [sp, #0x48]
00000000001aa82c	ldr	d0, [x20, #0x130]
00000000001aa830	fadd	d0, d9, d0
00000000001aa834	str	d0, [sp, #0x28]
00000000001aa838	ldr	q0, [x21, #0x20]
00000000001aa83c	fadd.2d	v0, v1, v0
00000000001aa840	stur	q0, [sp, #0x30]
00000000001aa844	add	x1, sp, #0x40
00000000001aa848	add	x2, sp, #0x28
00000000001aa84c	mov	x0, x19
00000000001aa850	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001aa854	fcmp	d0, d8
00000000001aa858	b.ls	0x1aa8c8
00000000001aa85c	ldr	w8, [x20, #0xf0]
00000000001aa860	cmp	w8, #0x4
00000000001aa864	b.ne	0x1aa754
00000000001aa868	ldr	d0, [x20, #0x128]
00000000001aa86c	ldr	d1, [x20, #0x140]
00000000001aa870	fadd	d0, d0, d1
00000000001aa874	fmov	d1, #0.50000000
00000000001aa878	fmul	d0, d0, d1
00000000001aa87c	ldr	q1, [x21]
00000000001aa880	ldr	q2, [x20, #0x130]
00000000001aa884	fadd.2d	v1, v1, v2
00000000001aa888	fmov.2d	v2, #0.50000000
00000000001aa88c	fmul.2d	v1, v1, v2
00000000001aa890	str	q1, [sp, #0x40]
00000000001aa894	str	d0, [sp, #0x50]
00000000001aa898	fsub	d2, d1, d9
00000000001aa89c	mov	d1, v1[1]
00000000001aa8a0	ldr	q3, [sp]
00000000001aa8a4	fsub	d1, d1, d3
00000000001aa8a8	stp	d2, d1, [sp, #0x28]
00000000001aa8ac	str	d0, [sp, #0x38]
00000000001aa8b0	add	x1, sp, #0x40
00000000001aa8b4	add	x2, sp, #0x28
00000000001aa8b8	mov	x0, x19
00000000001aa8bc	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000001aa8c0	fcmp	d0, d8
00000000001aa8c4	b.hi	0x1aa754
00000000001aa8c8	mov	w0, #0x1
00000000001aa8cc	b	0x1aa974
00000000001aa8d0	cmp	w8, #0x5
00000000001aa8d4	b.ne	0x1aa754
00000000001aa8d8	ldp	d0, d1, [x20, #0x130]
00000000001aa8dc	ldp	d2, d3, [x20, #0x118]
00000000001aa8e0	fsub	d9, d0, d2
00000000001aa8e4	fsub	d10, d1, d3
00000000001aa8e8	bl	__ZN12_GLOBAL__N_124GetPiOver3RotationMatrixEv
00000000001aa8ec	adrp	x8, 1318 ; 0x6d0000
00000000001aa8f0	add	x8, x8, #0x850
00000000001aa8f4	ldp	d0, d1, [x8, #0x10]
00000000001aa8f8	fmul	d0, d10, d0
00000000001aa8fc	ldp	d2, d3, [x8]
00000000001aa900	fmadd	d0, d2, d9, d0
00000000001aa904	ldp	d2, d4, [x8, #0x20]
00000000001aa908	fadd	d0, d2, d0
00000000001aa90c	fmul	d1, d10, d1
00000000001aa910	fmadd	d1, d3, d9, d1
00000000001aa914	fadd	d2, d4, d1
00000000001aa918	ldp	d1, d3, [x20, #0x118]
00000000001aa91c	fadd	d1, d0, d1
00000000001aa920	fadd	d0, d3, d2
00000000001aa924	ldp	d2, d3, [x19]
00000000001aa928	fcmp	d2, d1
00000000001aa92c	b.ne	0x1aa938
00000000001aa930	fabd	d0, d3, d0
00000000001aa934	b	0x1aa95c
00000000001aa938	fcmp	d3, d0
00000000001aa93c	b.ne	0x1aa948
00000000001aa940	fabd	d0, d2, d1
00000000001aa944	b	0x1aa95c
00000000001aa948	fsub	d1, d1, d2
00000000001aa94c	fsub	d0, d0, d3
00000000001aa950	fmul	d0, d0, d0
00000000001aa954	fmadd	d0, d1, d1, d0
00000000001aa958	fsqrt	d0, d0
00000000001aa95c	fmul	d1, d10, d10
00000000001aa960	fmadd	d1, d9, d9, d1
00000000001aa964	fsqrt	d1, d1
00000000001aa968	fabd	d0, d0, d1
00000000001aa96c	fcmp	d0, d8
00000000001aa970	cset	w0, ls
00000000001aa974	ldp	x29, x30, [sp, #0xb0]
00000000001aa978	ldp	x20, x19, [sp, #0xa0]
00000000001aa97c	ldp	x22, x21, [sp, #0x90]
00000000001aa980	ldp	d9, d8, [sp, #0x80]
00000000001aa984	ldp	d11, d10, [sp, #0x70]
00000000001aa988	ldp	d13, d12, [sp, #0x60]
00000000001aa98c	add	sp, sp, #0xc0
00000000001aa990	ret
```

### `CDBracket::CollectUsageInfo() const`

- **符号原名**：`__ZNK9CDBracket16CollectUsageInfoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：161 行

```asm
00000000001ad5bc	sub	sp, sp, #0x40
00000000001ad5c0	stp	x20, x19, [sp, #0x20]
00000000001ad5c4	stp	x29, x30, [sp, #0x30]
00000000001ad5c8	add	x29, sp, #0x30
00000000001ad5cc	mov	x20, x0
00000000001ad5d0	ldrsb	w8, [x0, #0x16f]
00000000001ad5d4	tbnz	w8, #0x1f, 0x1ad5e4
00000000001ad5d8	strb	wzr, [x20, #0x158]
00000000001ad5dc	strb	wzr, [x20, #0x16f]
00000000001ad5e0	b	0x1ad5f0
00000000001ad5e4	ldr	x8, [x20, #0x158]
00000000001ad5e8	strb	wzr, [x8]
00000000001ad5ec	str	xzr, [x20, #0x160]
00000000001ad5f0	adrp	x1, 1136 ; 0x61d000
00000000001ad5f4	add	x1, x1, #0xac ; literal pool for: "bracketusage"
00000000001ad5f8	add	x0, sp, #0x8
00000000001ad5fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ad600	add	x1, sp, #0x8
00000000001ad604	mov	x0, x20
00000000001ad608	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ad60c	str	x0, [x20, #0x1d0]
00000000001ad610	ldrsb	w8, [sp, #0x1f]
00000000001ad614	tbz	w8, #0x1f, 0x1ad620
00000000001ad618	ldr	x0, [sp, #0x8]
00000000001ad61c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad620	mov	w0, #0x23
00000000001ad624	bl	__Z18IsFeatureAvailable7Feature
00000000001ad628	cbz	w0, 0x1ad6f4
00000000001ad62c	add	x19, x20, #0x158
00000000001ad630	ldr	w8, [x20, #0x148]
00000000001ad634	cmp	w8, #0x12
00000000001ad638	b.hi	0x1ad704
00000000001ad63c	adrp	x9, 994 ; 0x58f000
00000000001ad640	add	x9, x9, #0x7d0
00000000001ad644	adr	x10, #16
00000000001ad648	ldrb	w11, [x9, x8]
00000000001ad64c	add	x10, x10, x11, lsl #2
00000000001ad650	br	x10
00000000001ad654	adrp	x1, 1127 ; 0x614000
00000000001ad658	add	x1, x1, #0xcff ; literal pool for: ""
00000000001ad65c	b	0x1ad6ec
00000000001ad660	adrp	x1, 1136 ; 0x61d000
00000000001ad664	add	x1, x1, #0x2ce ; literal pool for: "mon"
00000000001ad668	b	0x1ad6ec
00000000001ad66c	adrp	x1, 1136 ; 0x61d000
00000000001ad670	add	x1, x1, #0x2c0 ; literal pool for: "mer"
00000000001ad674	b	0x1ad6ec
00000000001ad678	adrp	x1, 1136 ; 0x61d000
00000000001ad67c	add	x1, x1, #0x2aa ; literal pool for: "co"
00000000001ad680	b	0x1ad6ec
00000000001ad684	adrp	x1, 1136 ; 0x61d000
00000000001ad688	add	x1, x1, #0x2ad ; literal pool for: "alt"
00000000001ad68c	b	0x1ad6ec
00000000001ad690	adrp	x1, 1136 ; 0x61d000
00000000001ad694	add	x1, x1, #0x2b5 ; literal pool for: "ran"
00000000001ad698	b	0x1ad6ec
00000000001ad69c	adrp	x1, 1136 ; 0x61d000
00000000001ad6a0	add	x1, x1, #0x2b1 ; literal pool for: "blk"
00000000001ad6a4	b	0x1ad6ec
00000000001ad6a8	adrp	x1, 1136 ; 0x61d000
00000000001ad6ac	add	x1, x1, #0x2b9 ; literal pool for: "xl"
00000000001ad6b0	b	0x1ad6ec
00000000001ad6b4	adrp	x1, 1136 ; 0x61d000
00000000001ad6b8	add	x1, x1, #0x2bc ; literal pool for: "grf"
00000000001ad6bc	b	0x1ad6ec
00000000001ad6c0	adrp	x1, 1136 ; 0x61d000
00000000001ad6c4	add	x1, x1, #0x2ca ; literal pool for: "mod"
00000000001ad6c8	b	0x1ad6ec
00000000001ad6cc	adrp	x1, 1136 ; 0x61d000
00000000001ad6d0	add	x1, x1, #0x2c6 ; literal pool for: "mix"
00000000001ad6d4	b	0x1ad6ec
00000000001ad6d8	adrp	x1, 1136 ; 0x61d000
00000000001ad6dc	add	x1, x1, #0x2c4 ; literal pool for: "f"
00000000001ad6e0	b	0x1ad6ec
00000000001ad6e4	adrp	x1, 1136 ; 0x61d000
00000000001ad6e8	add	x1, x1, #0x2a5 ; literal pool for: "anyp"
00000000001ad6ec	mov	x0, x19
00000000001ad6f0	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001ad6f4	ldp	x29, x30, [sp, #0x30]
00000000001ad6f8	ldp	x20, x19, [sp, #0x20]
00000000001ad6fc	add	sp, sp, #0x40
00000000001ad700	ret
00000000001ad704	ldr	x9, [x20, #0x1d0]
00000000001ad708	cbz	x9, 0x1ad758
00000000001ad70c	ldrsb	w10, [x9, #0x107]
00000000001ad710	tbnz	w10, #0x1f, 0x1ad71c
00000000001ad714	and	x10, x10, #0xff
00000000001ad718	b	0x1ad720
00000000001ad71c	ldr	x10, [x9, #0xf8]
00000000001ad720	cbz	x10, 0x1ad758
00000000001ad724	add	x1, x9, #0xf0
00000000001ad728	mov	x0, x19
00000000001ad72c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001ad730	ldr	w8, [x20, #0x148]
00000000001ad734	cmp	w8, #0x10
00000000001ad738	b.eq	0x1ad788
00000000001ad73c	cmp	w8, #0xd
00000000001ad740	b.ne	0x1ad6f4
00000000001ad744	ldr	x8, [x20, #0x1d0]
00000000001ad748	ldrsb	w9, [x8, #0x107]
00000000001ad74c	tbnz	w9, #0x1f, 0x1ad7c8
00000000001ad750	ldrb	w8, [x8, #0xf0]
00000000001ad754	b	0x1ad7d0
00000000001ad758	cmp	w8, #0x3
00000000001ad75c	b.eq	0x1ad77c
00000000001ad760	cmp	w8, #0x10
00000000001ad764	b.eq	0x1ad7bc
00000000001ad768	cmp	w8, #0xd
00000000001ad76c	b.ne	0x1ad6f4
00000000001ad770	adrp	x1, 1136 ; 0x61d000
00000000001ad774	add	x1, x1, #0xeb ; literal pool for: "c"
00000000001ad778	b	0x1ad6ec
00000000001ad77c	adrp	x1, 1136 ; 0x61d000
00000000001ad780	add	x1, x1, #0x2d4 ; literal pool for: "n"
00000000001ad784	b	0x1ad6ec
00000000001ad788	ldrb	w8, [x20, #0x154]
00000000001ad78c	cbnz	w8, 0x1ad6f4
00000000001ad790	ldr	x9, [x20, #0x1d0]
00000000001ad794	add	x8, x9, #0xf0
00000000001ad798	ldrsb	w9, [x9, #0x107]
00000000001ad79c	tbz	w9, #0x1f, 0x1ad7a4
00000000001ad7a0	ldr	x8, [x8]
00000000001ad7a4	ldrb	w8, [x8]
00000000001ad7a8	adrp	x9, 1227 ; 0x678000
00000000001ad7ac	ldr	x9, [x9, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000001ad7b0	add	x8, x9, x8, lsl #2
00000000001ad7b4	ldr	w8, [x8, #0x3c]
00000000001ad7b8	tbnz	w8, #0xa, 0x1ad6f4
00000000001ad7bc	adrp	x1, 1136 ; 0x61d000
00000000001ad7c0	add	x1, x1, #0x2d2 ; literal pool for: "2"
00000000001ad7c4	b	0x1ad6ec
00000000001ad7c8	ldr	x8, [x8, #0xf0]
00000000001ad7cc	ldrb	w8, [x8]
00000000001ad7d0	cmp	w8, #0x63
00000000001ad7d4	b.eq	0x1ad6f4
00000000001ad7d8	adrp	x9, 1227 ; 0x678000
00000000001ad7dc	ldr	x9, [x9, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000001ad7e0	add	x8, x9, w8, uxtw #2
00000000001ad7e4	ldr	w8, [x8, #0x3c]
00000000001ad7e8	tbz	w8, #0xa, 0x1ad770
00000000001ad7ec	adrp	x0, 1136 ; 0x61d000
00000000001ad7f0	add	x0, x0, #0xeb ; literal pool for: "c"
00000000001ad7f4	add	x8, sp, #0x8
00000000001ad7f8	mov	x1, x19
00000000001ad7fc	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000001ad800	ldrsb	w8, [x20, #0x16f]
00000000001ad804	tbz	w8, #0x1f, 0x1ad810
00000000001ad808	ldr	x0, [x19]
00000000001ad80c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad810	ldur	q0, [sp, #0x8]
00000000001ad814	str	q0, [x19]
00000000001ad818	ldr	x8, [sp, #0x18]
00000000001ad81c	str	x8, [x19, #0x10]
00000000001ad820	b	0x1ad6f4
00000000001ad824	mov	x19, x0
00000000001ad828	ldrsb	w8, [sp, #0x1f]
00000000001ad82c	tbz	w8, #0x1f, 0x1ad838
00000000001ad830	ldr	x0, [sp, #0x8]
00000000001ad834	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad838	mov	x0, x19
00000000001ad83c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::UpdateUsageInformation(CDXBracketUsage const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDBracket22UpdateUsageInformationERK15CDXBracketUsageRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：161 行

```asm
00000000001afddc	sub	sp, sp, #0xc0
00000000001afde0	stp	x26, x25, [sp, #0x70]
00000000001afde4	stp	x24, x23, [sp, #0x80]
00000000001afde8	stp	x22, x21, [sp, #0x90]
00000000001afdec	stp	x20, x19, [sp, #0xa0]
00000000001afdf0	stp	x29, x30, [sp, #0xb0]
00000000001afdf4	add	x29, sp, #0xb0
00000000001afdf8	mov	x19, x2
00000000001afdfc	mov	x22, x1
00000000001afe00	mov	x20, x0
00000000001afe04	ldrb	w8, [x0, #0x154]
00000000001afe08	cmp	w8, #0x0
00000000001afe0c	cset	w23, ne
00000000001afe10	ldr	w8, [x1]
00000000001afe14	cmp	w8, #0x13
00000000001afe18	cset	w24, ne
00000000001afe1c	ldr	w9, [x0, #0x148]
00000000001afe20	cmp	w9, w8
00000000001afe24	cset	w25, eq
00000000001afe28	stp	xzr, xzr, [sp, #0x58]
00000000001afe2c	str	xzr, [sp, #0x68]
00000000001afe30	adrp	x1, 1134 ; 0x61d000
00000000001afe34	add	x1, x1, #0xac ; literal pool for: "bracketusage"
00000000001afe38	add	x0, sp, #0x28
00000000001afe3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001afe40	add	x1, sp, #0x28
00000000001afe44	mov	x0, x20
00000000001afe48	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001afe4c	mov	x21, x0
00000000001afe50	ldrsb	w8, [sp, #0x3f]
00000000001afe54	tbnz	w8, #0x1f, 0x1afe60
00000000001afe58	cbnz	x21, 0x1afe6c
00000000001afe5c	b	0x1afe78
00000000001afe60	ldr	x0, [sp, #0x28]
00000000001afe64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001afe68	cbz	x21, 0x1afe78
00000000001afe6c	add	x1, x21, #0xf0
00000000001afe70	add	x0, sp, #0x58
00000000001afe74	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001afe78	eor	w8, w23, w24
00000000001afe7c	and	w8, w25, w8
00000000001afe80	tbnz	w8, #0x0, 0x1afe90
00000000001afe84	ldr	w1, [x22]
00000000001afe88	mov	x0, x20
00000000001afe8c	bl	__ZN9CDBracket15SetBracketUsageE15CDXBracketUsage
00000000001afe90	ldrb	w8, [x19, #0x17]
00000000001afe94	sxtb	w9, w8
00000000001afe98	ldr	x10, [x19, #0x8]
00000000001afe9c	cmp	w9, #0x0
00000000001afea0	csel	x2, x10, x8, lt
00000000001afea4	ldrb	w10, [sp, #0x6f]
00000000001afea8	sxtb	w9, w10
00000000001afeac	ldr	x11, [sp, #0x60]
00000000001afeb0	cmp	w9, #0x0
00000000001afeb4	csel	x10, x11, x10, lt
00000000001afeb8	cmp	x2, x10
00000000001afebc	b.ne	0x1aff10
00000000001afec0	ldr	x10, [sp, #0x58]
00000000001afec4	cmp	w9, #0x0
00000000001afec8	add	x9, sp, #0x58
00000000001afecc	csel	x1, x10, x9, lt
00000000001afed0	tbnz	w8, #0x7, 0x1aff04
00000000001afed4	cbz	x2, 0x1affd4
00000000001afed8	sub	x8, x8, #0x1
00000000001afedc	mov	x9, x19
00000000001afee0	ldrb	w10, [x9], #0x1
00000000001afee4	ldrb	w11, [x1], #0x1
00000000001afee8	cmp	w10, w11
00000000001afeec	ccmp	x8, #0x0, #0x4, eq
00000000001afef0	sub	x8, x8, #0x1
00000000001afef4	b.ne	0x1afee0
00000000001afef8	cmp	w10, w11
00000000001afefc	b.ne	0x1aff10
00000000001aff00	b	0x1affd4
00000000001aff04	ldr	x0, [x19]
00000000001aff08	bl	0x575e84 ; symbol stub for: _memcmp
00000000001aff0c	cbz	w0, 0x1affd4
00000000001aff10	cbz	x21, 0x1aff40
00000000001aff14	mov	w0, #0x50
00000000001aff18	bl	0x5759bc ; symbol stub for: __Znwm
00000000001aff1c	mov	x22, x0
00000000001aff20	mov	x1, x21
00000000001aff24	bl	__ZN13UndoTitleTextC1EP6CDText
00000000001aff28	ldr	x8, [x21]
00000000001aff2c	ldr	x8, [x8, #0x1c8]
00000000001aff30	mov	x0, x21
00000000001aff34	mov	x1, x22
00000000001aff38	mov	w2, #0x0
00000000001aff3c	blr	x8
00000000001aff40	adrp	x1, 1134 ; 0x61d000
00000000001aff44	add	x1, x1, #0xac ; literal pool for: "bracketusage"
00000000001aff48	add	x0, sp, #0x28
00000000001aff4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001aff50	add	x1, sp, #0x28
00000000001aff54	mov	x0, x20
00000000001aff58	bl	__ZNK9CDBracket14GetOrCreateTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001aff5c	mov	x20, x0
00000000001aff60	ldrsb	w8, [sp, #0x3f]
00000000001aff64	tbnz	w8, #0x1f, 0x1aff70
00000000001aff68	cbnz	x20, 0x1aff7c
00000000001aff6c	b	0x1affd4
00000000001aff70	ldr	x0, [sp, #0x28]
00000000001aff74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aff78	cbz	x20, 0x1affd4
00000000001aff7c	ldr	x8, [x20]
00000000001aff80	ldr	x9, [x8, #0x4c0]
00000000001aff84	mov	x8, sp
00000000001aff88	mov	x0, x20
00000000001aff8c	blr	x9
00000000001aff90	add	x0, sp, #0x28
00000000001aff94	mov	x2, sp
00000000001aff98	mov	x1, x19
00000000001aff9c	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000001affa0	ldr	x8, [x20]
00000000001affa4	ldr	x8, [x8, #0x488]
00000000001affa8	add	x1, sp, #0x28
00000000001affac	mov	x0, x20
00000000001affb0	blr	x8
00000000001affb4	ldr	x0, [sp, #0x40]
00000000001affb8	cbz	x0, 0x1affc4
00000000001affbc	str	x0, [sp, #0x48]
00000000001affc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001affc4	ldrsb	w8, [sp, #0x3f]
00000000001affc8	tbz	w8, #0x1f, 0x1affd4
00000000001affcc	ldr	x0, [sp, #0x28]
00000000001affd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001affd4	ldrsb	w8, [sp, #0x6f]
00000000001affd8	tbz	w8, #0x1f, 0x1affe4
00000000001affdc	ldr	x0, [sp, #0x58]
00000000001affe0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001affe4	ldp	x29, x30, [sp, #0xb0]
00000000001affe8	ldp	x20, x19, [sp, #0xa0]
00000000001affec	ldp	x22, x21, [sp, #0x90]
00000000001afff0	ldp	x24, x23, [sp, #0x80]
00000000001afff4	ldp	x26, x25, [sp, #0x70]
00000000001afff8	add	sp, sp, #0xc0
00000000001afffc	ret
00000000001b0000	mov	x19, x0
00000000001b0004	add	x0, sp, #0x28
00000000001b0008	bl	__ZN17StyledCaptionTextD1Ev
00000000001b000c	b	0x1b0048
00000000001b0010	mov	x19, x0
00000000001b0014	mov	x0, x22
00000000001b0018	b	0x1b0038
00000000001b001c	b	0x1b0028
00000000001b0020	b	0x1b0044
00000000001b0024	b	0x1b0044
00000000001b0028	mov	x19, x0
00000000001b002c	ldrsb	w8, [sp, #0x3f]
00000000001b0030	tbz	w8, #0x1f, 0x1b0048
00000000001b0034	ldr	x0, [sp, #0x28]
00000000001b0038	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b003c	b	0x1b0048
00000000001b0040	b	0x1b0044
00000000001b0044	mov	x19, x0
00000000001b0048	ldrsb	w8, [sp, #0x6f]
00000000001b004c	tbz	w8, #0x1f, 0x1b0058
00000000001b0050	ldr	x0, [sp, #0x58]
00000000001b0054	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b0058	mov	x0, x19
00000000001b005c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::GetChildHighlightObjects() const`

- **符号原名**：`__ZNK9CDBracket24GetChildHighlightObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：146 行

```asm
00000000001aaca0	sub	sp, sp, #0x80
00000000001aaca4	stp	x26, x25, [sp, #0x30]
00000000001aaca8	stp	x24, x23, [sp, #0x40]
00000000001aacac	stp	x22, x21, [sp, #0x50]
00000000001aacb0	stp	x20, x19, [sp, #0x60]
00000000001aacb4	stp	x29, x30, [sp, #0x70]
00000000001aacb8	add	x29, sp, #0x70
00000000001aacbc	mov	x20, x0
00000000001aacc0	mov	x19, x8
00000000001aacc4	stp	xzr, xzr, [x8]
00000000001aacc8	str	xzr, [x8, #0x10]
00000000001aaccc	bl	__Z14GetCurrentToolv
00000000001aacd0	cmp	w0, #0x15
00000000001aacd4	b.ne	0x1aae84
00000000001aacd8	ldr	x8, [x20, #0x70]
00000000001aacdc	add	x0, x8, #0x518
00000000001aace0	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000001aace4	add	x8, x20, #0x118
00000000001aace8	ldr	q0, [x8]
00000000001aacec	str	q0, [sp]
00000000001aacf0	ldr	d0, [x20, #0x128]
00000000001aacf4	str	d0, [sp, #0x10]
00000000001aacf8	add	x21, sp, #0x18
00000000001aacfc	add	x8, sp, #0x18
00000000001aad00	mov	x1, sp
00000000001aad04	bl	__ZNK15BracketAnalyzer20GetObjectsForBracketEN2cs15PointTemplate3DIdEE
00000000001aad08	ldr	x23, [sp, #0x18]
00000000001aad0c	add	x22, x21, #0x8
00000000001aad10	mov	x21, x23
00000000001aad14	cmp	x23, x22
00000000001aad18	b.eq	0x1aad68
00000000001aad1c	mov	x21, x23
00000000001aad20	ldr	x8, [x21, #0x20]
00000000001aad24	cmp	x8, x20
00000000001aad28	b.eq	0x1aad68
00000000001aad2c	ldr	x9, [x21, #0x8]
00000000001aad30	cbz	x9, 0x1aad44
00000000001aad34	mov	x8, x9
00000000001aad38	ldr	x9, [x9]
00000000001aad3c	cbnz	x9, 0x1aad34
00000000001aad40	b	0x1aad58
00000000001aad44	ldr	x8, [x21, #0x10]
00000000001aad48	ldr	x9, [x8]
00000000001aad4c	cmp	x9, x21
00000000001aad50	mov	x21, x8
00000000001aad54	b.ne	0x1aad44
00000000001aad58	mov	x21, x8
00000000001aad5c	cmp	x8, x22
00000000001aad60	b.ne	0x1aad20
00000000001aad64	b	0x1aad88
00000000001aad68	cmp	x21, x22
00000000001aad6c	b.eq	0x1aad88
00000000001aad70	add	x0, sp, #0x18
00000000001aad74	mov	x1, x21
00000000001aad78	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
00000000001aad7c	mov	x0, x21
00000000001aad80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aad84	ldr	x23, [sp, #0x18]
00000000001aad88	cmp	x23, x22
00000000001aad8c	b.eq	0x1aae78
00000000001aad90	add	x20, x19, #0x10
00000000001aad94	mov	x21, #0x7ffffffffffffff8
00000000001aad98	mov	x24, #0x1fffffffffffffff
00000000001aad9c	ldp	x8, x9, [x19, #0x8]
00000000001aada0	cmp	x8, x9
00000000001aada4	b.eq	0x1aadb8
00000000001aada8	ldr	x9, [x23, #0x20]
00000000001aadac	str	x9, [x8], #0x8
00000000001aadb0	str	x8, [x19, #0x8]
00000000001aadb4	b	0x1aae40
00000000001aadb8	ldr	x9, [x19]
00000000001aadbc	sub	x8, x8, x9
00000000001aadc0	asr	x25, x8, #3
00000000001aadc4	add	x9, x25, #0x1
00000000001aadc8	lsr	x10, x9, #61
00000000001aadcc	cbnz	x10, 0x1aaea0
00000000001aadd0	asr	x10, x8, #2
00000000001aadd4	cmp	x10, x9
00000000001aadd8	csel	x9, x10, x9, hi
00000000001aaddc	cmp	x8, x21
00000000001aade0	csel	x1, x9, x24, lo
00000000001aade4	cbz	x1, 0x1aadf4
00000000001aade8	mov	x0, x20
00000000001aadec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001aadf0	b	0x1aadf8
00000000001aadf4	mov	x0, #0x0
00000000001aadf8	add	x9, x0, x25, lsl #3
00000000001aadfc	ldr	x8, [x23, #0x20]
00000000001aae00	mov	x10, x9
00000000001aae04	str	x8, [x10], #0x8
00000000001aae08	ldp	x11, x8, [x19]
00000000001aae0c	cmp	x8, x11
00000000001aae10	b.eq	0x1aae28
00000000001aae14	ldr	x12, [x8, #-0x8]!
00000000001aae18	str	x12, [x9, #-0x8]!
00000000001aae1c	cmp	x8, x11
00000000001aae20	b.ne	0x1aae14
00000000001aae24	ldr	x8, [x19]
00000000001aae28	add	x11, x0, x1, lsl #3
00000000001aae2c	stp	x9, x10, [x19]
00000000001aae30	str	x11, [x19, #0x10]
00000000001aae34	cbz	x8, 0x1aae40
00000000001aae38	mov	x0, x8
00000000001aae3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aae40	ldr	x9, [x23, #0x8]
00000000001aae44	cbz	x9, 0x1aae58
00000000001aae48	mov	x8, x9
00000000001aae4c	ldr	x9, [x9]
00000000001aae50	cbnz	x9, 0x1aae48
00000000001aae54	b	0x1aae6c
00000000001aae58	ldr	x8, [x23, #0x10]
00000000001aae5c	ldr	x9, [x8]
00000000001aae60	cmp	x9, x23
00000000001aae64	mov	x23, x8
00000000001aae68	b.ne	0x1aae58
00000000001aae6c	mov	x23, x8
00000000001aae70	cmp	x8, x22
00000000001aae74	b.ne	0x1aad9c
00000000001aae78	ldr	x1, [sp, #0x20]
00000000001aae7c	add	x0, sp, #0x18
00000000001aae80	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001aae84	ldp	x29, x30, [sp, #0x70]
00000000001aae88	ldp	x20, x19, [sp, #0x60]
00000000001aae8c	ldp	x22, x21, [sp, #0x50]
00000000001aae90	ldp	x24, x23, [sp, #0x40]
00000000001aae94	ldp	x26, x25, [sp, #0x30]
00000000001aae98	add	sp, sp, #0x80
00000000001aae9c	ret
00000000001aaea0	mov	x0, x19
00000000001aaea4	bl	__ZNKSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000001aaea8	brk	#0x1
00000000001aaeac	b	0x1aaeb4
00000000001aaeb0	b	0x1aaeb4
00000000001aaeb4	mov	x20, x0
00000000001aaeb8	b	0x1aaed0
00000000001aaebc	b	0x1aaec0
00000000001aaec0	mov	x20, x0
00000000001aaec4	ldr	x1, [sp, #0x20]
00000000001aaec8	add	x0, sp, #0x18
00000000001aaecc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001aaed0	ldr	x0, [x19]
00000000001aaed4	cbz	x0, 0x1aaee0
00000000001aaed8	str	x0, [x19, #0x8]
00000000001aaedc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aaee0	mov	x0, x20
00000000001aaee4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::PrepareChemistryChanged() const`

- **符号原名**：`__ZNK9CDBracket23PrepareChemistryChangedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：145 行

```asm
00000000001aa2d8	sub	sp, sp, #0xc0
00000000001aa2dc	stp	x28, x27, [sp, #0x60]
00000000001aa2e0	stp	x26, x25, [sp, #0x70]
00000000001aa2e4	stp	x24, x23, [sp, #0x80]
00000000001aa2e8	stp	x22, x21, [sp, #0x90]
00000000001aa2ec	stp	x20, x19, [sp, #0xa0]
00000000001aa2f0	stp	x29, x30, [sp, #0xb0]
00000000001aa2f4	add	x29, sp, #0xb0
00000000001aa2f8	mov	x19, x0
00000000001aa2fc	ldr	x8, [x0, #0x70]
00000000001aa300	add	x0, x8, #0x518
00000000001aa304	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000001aa308	cbz	x0, 0x1aa4cc
00000000001aa30c	mov	x20, x0
00000000001aa310	add	x8, x19, #0x118
00000000001aa314	ldr	q0, [x8]
00000000001aa318	str	q0, [sp, #0x20]
00000000001aa31c	ldr	d0, [x19, #0x128]
00000000001aa320	str	d0, [sp, #0x30]
00000000001aa324	add	x22, sp, #0x40
00000000001aa328	add	x8, sp, #0x40
00000000001aa32c	add	x1, sp, #0x20
00000000001aa330	bl	__ZNK15BracketAnalyzer20GetObjectsForBracketEN2cs15PointTemplate3DIdEE
00000000001aa334	add	x8, sp, #0x8
00000000001aa338	add	x21, x8, #0x8
00000000001aa33c	stp	xzr, xzr, [sp, #0x10]
00000000001aa340	str	x21, [sp, #0x8]
00000000001aa344	ldp	x23, x8, [x20, #0x8]
00000000001aa348	cmp	x23, x8
00000000001aa34c	b.eq	0x1aa3ec
00000000001aa350	ldr	x24, [x23]
00000000001aa354	ldr	x9, [x24, #0x30]
00000000001aa358	cmp	x9, x19
00000000001aa35c	b.ne	0x1aa3e4
00000000001aa360	ldp	x25, x9, [x24, #0xf0]
00000000001aa364	cmp	x25, x9
00000000001aa368	b.eq	0x1aa3e4
00000000001aa36c	ldr	x8, [x25]
00000000001aa370	ldr	x27, [x8, #0x48]
00000000001aa374	add	x26, x8, #0x50
00000000001aa378	cmp	x27, x26
00000000001aa37c	b.eq	0x1aa3d4
00000000001aa380	ldr	x8, [x27, #0x20]
00000000001aa384	str	x8, [sp, #0x58]
00000000001aa388	add	x0, sp, #0x8
00000000001aa38c	add	x1, sp, #0x58
00000000001aa390	add	x2, sp, #0x58
00000000001aa394	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001aa398	ldr	x9, [x27, #0x8]
00000000001aa39c	cbz	x9, 0x1aa3b0
00000000001aa3a0	mov	x8, x9
00000000001aa3a4	ldr	x9, [x9]
00000000001aa3a8	cbnz	x9, 0x1aa3a0
00000000001aa3ac	b	0x1aa3c4
00000000001aa3b0	ldr	x8, [x27, #0x10]
00000000001aa3b4	ldr	x9, [x8]
00000000001aa3b8	cmp	x9, x27
00000000001aa3bc	mov	x27, x8
00000000001aa3c0	b.ne	0x1aa3b0
00000000001aa3c4	mov	x27, x8
00000000001aa3c8	cmp	x8, x26
00000000001aa3cc	b.ne	0x1aa380
00000000001aa3d0	ldr	x9, [x24, #0xf8]
00000000001aa3d4	add	x25, x25, #0x8
00000000001aa3d8	cmp	x25, x9
00000000001aa3dc	b.ne	0x1aa36c
00000000001aa3e0	ldr	x8, [x20, #0x10]
00000000001aa3e4	add	x23, x23, #0x8
00000000001aa3e8	b	0x1aa348
00000000001aa3ec	ldr	x20, [sp, #0x40]
00000000001aa3f0	add	x19, x22, #0x8
00000000001aa3f4	cmp	x20, x19
00000000001aa3f8	b.eq	0x1aa460
00000000001aa3fc	ldr	x0, [x20, #0x20]
00000000001aa400	bl	__ZNK8CDObject11GetFragmentEv
00000000001aa404	cbnz	x0, 0x1aa444
00000000001aa408	ldr	x9, [x20, #0x8]
00000000001aa40c	cbz	x9, 0x1aa420
00000000001aa410	mov	x8, x9
00000000001aa414	ldr	x9, [x9]
00000000001aa418	cbnz	x9, 0x1aa410
00000000001aa41c	b	0x1aa434
00000000001aa420	ldr	x8, [x20, #0x10]
00000000001aa424	ldr	x9, [x8]
00000000001aa428	cmp	x9, x20
00000000001aa42c	mov	x20, x8
00000000001aa430	b.ne	0x1aa420
00000000001aa434	mov	x20, x8
00000000001aa438	cmp	x8, x19
00000000001aa43c	b.ne	0x1aa3fc
00000000001aa440	b	0x1aa460
00000000001aa444	ldr	x0, [x20, #0x20]
00000000001aa448	bl	__ZNK8CDObject11GetFragmentEv
00000000001aa44c	str	x0, [sp, #0x58]
00000000001aa450	add	x0, sp, #0x8
00000000001aa454	add	x1, sp, #0x58
00000000001aa458	add	x2, sp, #0x58
00000000001aa45c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001aa460	ldr	x19, [sp, #0x8]
00000000001aa464	cmp	x19, x21
00000000001aa468	b.eq	0x1aa4b4
00000000001aa46c	ldr	x0, [x19, #0x20]
00000000001aa470	ldr	x8, [x0]
00000000001aa474	ldr	x8, [x8, #0x348]
00000000001aa478	blr	x8
00000000001aa47c	ldr	x9, [x19, #0x8]
00000000001aa480	cbz	x9, 0x1aa494
00000000001aa484	mov	x8, x9
00000000001aa488	ldr	x9, [x9]
00000000001aa48c	cbnz	x9, 0x1aa484
00000000001aa490	b	0x1aa4a8
00000000001aa494	ldr	x8, [x19, #0x10]
00000000001aa498	ldr	x9, [x8]
00000000001aa49c	cmp	x9, x19
00000000001aa4a0	mov	x19, x8
00000000001aa4a4	b.ne	0x1aa494
00000000001aa4a8	mov	x19, x8
00000000001aa4ac	cmp	x8, x21
00000000001aa4b0	b.ne	0x1aa46c
00000000001aa4b4	ldr	x1, [sp, #0x10]
00000000001aa4b8	add	x0, sp, #0x8
00000000001aa4bc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001aa4c0	ldr	x1, [sp, #0x48]
00000000001aa4c4	add	x0, sp, #0x40
00000000001aa4c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001aa4cc	ldp	x29, x30, [sp, #0xb0]
00000000001aa4d0	ldp	x20, x19, [sp, #0xa0]
00000000001aa4d4	ldp	x22, x21, [sp, #0x90]
00000000001aa4d8	ldp	x24, x23, [sp, #0x80]
00000000001aa4dc	ldp	x26, x25, [sp, #0x70]
00000000001aa4e0	ldp	x28, x27, [sp, #0x60]
00000000001aa4e4	add	sp, sp, #0xc0
00000000001aa4e8	ret
00000000001aa4ec	b	0x1aa4f8
00000000001aa4f0	b	0x1aa4f8
00000000001aa4f4	b	0x1aa4f8
00000000001aa4f8	mov	x19, x0
00000000001aa4fc	ldr	x1, [sp, #0x10]
00000000001aa500	add	x0, sp, #0x8
00000000001aa504	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001aa508	ldr	x1, [sp, #0x48]
00000000001aa50c	add	x0, sp, #0x40
00000000001aa510	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001aa514	mov	x0, x19
00000000001aa518	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::ValidateUsageLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK9CDBracket18ValidateUsageLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
00000000001abc90	stp	x24, x23, [sp, #-0x40]!
00000000001abc94	stp	x22, x21, [sp, #0x10]
00000000001abc98	stp	x20, x19, [sp, #0x20]
00000000001abc9c	stp	x29, x30, [sp, #0x30]
00000000001abca0	add	x29, sp, #0x30
00000000001abca4	mov	x22, x1
00000000001abca8	mov	x21, x0
00000000001abcac	mov	x20, x8
00000000001abcb0	mov	w23, #0x1
00000000001abcb4	mov	x19, x8
00000000001abcb8	strb	w23, [x19], #0x8
00000000001abcbc	adrp	x1, 1129 ; 0x614000
00000000001abcc0	add	x1, x1, #0xcff ; literal pool for: ""
00000000001abcc4	mov	x0, x19
00000000001abcc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001abccc	ldrb	w9, [x22, #0x17]
00000000001abcd0	sxtb	w11, w9
00000000001abcd4	ldp	x10, x12, [x22]
00000000001abcd8	cmp	w11, #0x0
00000000001abcdc	csel	x8, x10, x22, lt
00000000001abce0	csel	x9, x12, x9, lt
00000000001abce4	mov	x13, #0x2600
00000000001abce8	movk	x13, #0x1, lsl #32
00000000001abcec	cbz	x9, 0x1abd14
00000000001abcf0	add	x14, x8, x9
00000000001abcf4	ldurb	w14, [x14, #-0x1]
00000000001abcf8	lsl	x15, x23, x14
00000000001abcfc	and	x15, x15, x13
00000000001abd00	sub	x9, x9, #0x1
00000000001abd04	cmp	x14, #0x3f
00000000001abd08	ccmp	x15, #0x0, #0x4, ls
00000000001abd0c	b.ne	0x1abcec
00000000001abd10	b	0x1abd18
00000000001abd14	mov	x9, #-0x1
00000000001abd18	ldr	w13, [x21, #0x148]
00000000001abd1c	cmp	w13, #0x10
00000000001abd20	b.eq	0x1abd68
00000000001abd24	cmp	w13, #0xd
00000000001abd28	b.ne	0x1abe88
00000000001abd2c	ldrb	w10, [x8]
00000000001abd30	cmp	w10, #0x63
00000000001abd34	b.ne	0x1abd84
00000000001abd38	cbz	x9, 0x1abe88
00000000001abd3c	mov	w10, #0x1
00000000001abd40	adrp	x11, 1229 ; 0x678000
00000000001abd44	ldr	x11, [x11, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000001abd48	ldrb	w12, [x8, x10]
00000000001abd4c	add	x12, x11, x12, lsl #2
00000000001abd50	ldr	w12, [x12, #0x3c]
00000000001abd54	tbz	w12, #0xa, 0x1abe5c
00000000001abd58	add	x10, x10, #0x1
00000000001abd5c	cmp	x10, x9
00000000001abd60	b.ls	0x1abd48
00000000001abd64	b	0x1abe88
00000000001abd68	ldrb	w9, [x21, #0x154]
00000000001abd6c	cbz	w9, 0x1abd90
00000000001abd70	tbnz	w11, #0x1f, 0x1abdc8
00000000001abd74	mov	x10, x22
00000000001abd78	cmp	w11, #0xe
00000000001abd7c	b.eq	0x1abdd0
00000000001abd80	b	0x1abe08
00000000001abd84	adrp	x1, 1138 ; 0x61d000
00000000001abd88	add	x1, x1, #0xed ; literal pool for: "Component tags must start with a 'c' and be followed by digits only"
00000000001abd8c	b	0x1abe40
00000000001abd90	mov	x0, x8
00000000001abd94	bl	0x574960 ; symbol stub for: __ZN9csRealNum8StrToDblEPKc
00000000001abd98	adrp	x8, 1230 ; 0x679000
00000000001abd9c	ldr	x8, [x8, #0xb10] ; literal pool symbol address: __ZN9csRealNum6kUNDEFE
00000000001abda0	ldr	d1, [x8]
00000000001abda4	fcmp	d0, d1
00000000001abda8	movi	d1, #0000000000000000
00000000001abdac	fcsel	d0, d0, d1, ne
00000000001abdb0	adrp	x1, 1138 ; 0x61d000
00000000001abdb4	add	x1, x1, #0x19e ; literal pool for: "Multiple Group tags are positive numbers only"
00000000001abdb8	b.eq	0x1abe40
00000000001abdbc	fcmp	d0, #0.0
00000000001abdc0	b.gt	0x1abe88
00000000001abdc4	b	0x1abe40
00000000001abdc8	cmp	x12, #0xe
00000000001abdcc	b.ne	0x1abe08
00000000001abdd0	ldr	x9, [x10]
00000000001abdd4	mov	x11, #0x6e45
00000000001abdd8	movk	x11, #0x6574, lsl #16
00000000001abddc	movk	x11, #0x2072, lsl #32
00000000001abde0	movk	x11, #0x774d, lsl #48
00000000001abde4	eor	x9, x9, x11
00000000001abde8	ldur	x10, [x10, #0x6]
00000000001abdec	mov	x11, #0x774d
00000000001abdf0	movk	x11, #0x6f20, lsl #16
00000000001abdf4	movk	x11, #0x2072, lsl #32
00000000001abdf8	movk	x11, #0x6e4d, lsl #48
00000000001abdfc	eor	x10, x10, x11
00000000001abe00	orr	x9, x9, x10
00000000001abe04	cbz	x9, 0x1abe74
00000000001abe08	mov	x0, x8
00000000001abe0c	bl	0x574960 ; symbol stub for: __ZN9csRealNum8StrToDblEPKc
00000000001abe10	adrp	x8, 1230 ; 0x679000
00000000001abe14	ldr	x8, [x8, #0xb10] ; literal pool symbol address: __ZN9csRealNum6kUNDEFE
00000000001abe18	ldr	d1, [x8]
00000000001abe1c	fcmp	d0, d1
00000000001abe20	movi	d1, #0000000000000000
00000000001abe24	fcsel	d0, d0, d1, ne
00000000001abe28	mov	x8, #-0x4350000000000000
00000000001abe2c	fmov	d1, x8
00000000001abe30	fccmp	d0, d1, #0x4, ne
00000000001abe34	b.gt	0x1abe50
00000000001abe38	adrp	x1, 1138 ; 0x61d000
00000000001abe3c	add	x1, x1, #0x140 ; literal pool for: "Only real numbers greater than or equal to zero are permitted for a molecular weight override"
00000000001abe40	strb	wzr, [x20]
00000000001abe44	mov	x0, x19
00000000001abe48	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001abe4c	b	0x1abe88
00000000001abe50	mov	x0, x21
00000000001abe54	bl	__ZN9CDBracket22RefreshOverrideBracketEv
00000000001abe58	b	0x1abe88
00000000001abe5c	strb	wzr, [x20]
00000000001abe60	adrp	x1, 1138 ; 0x61d000
00000000001abe64	add	x1, x1, #0xed ; literal pool for: "Component tags must start with a 'c' and be followed by digits only"
00000000001abe68	mov	x0, x19
00000000001abe6c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001abe70	b	0x1abe88
00000000001abe74	ldr	x1, [x21, #0x1d8]
00000000001abe78	ldr	x8, [x21]
00000000001abe7c	ldr	x8, [x8, #0x158]
00000000001abe80	mov	x0, x21
00000000001abe84	blr	x8
00000000001abe88	ldp	x29, x30, [sp, #0x30]
00000000001abe8c	ldp	x20, x19, [sp, #0x20]
00000000001abe90	ldp	x22, x21, [sp, #0x10]
00000000001abe94	ldp	x24, x23, [sp], #0x40
00000000001abe98	ret
00000000001abe9c	b	0x1abea0
00000000001abea0	mov	x21, x0
00000000001abea4	ldrsb	w8, [x20, #0x1f]
00000000001abea8	tbz	w8, #0x1f, 0x1abeb4
00000000001abeac	ldr	x0, [x19]
00000000001abeb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001abeb4	mov	x0, x21
00000000001abeb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::ValidateOverrideRangeLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK9CDBracket26ValidateOverrideRangeLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
00000000001abebc	sub	sp, sp, #0x60
00000000001abec0	stp	x22, x21, [sp, #0x30]
00000000001abec4	stp	x20, x19, [sp, #0x40]
00000000001abec8	stp	x29, x30, [sp, #0x50]
00000000001abecc	add	x29, sp, #0x50
00000000001abed0	mov	x22, x1
00000000001abed4	mov	x21, x0
00000000001abed8	mov	x20, x8
00000000001abedc	mov	w8, #0x1
00000000001abee0	mov	x19, x20
00000000001abee4	strb	w8, [x19], #0x8
00000000001abee8	adrp	x1, 1129 ; 0x614000
00000000001abeec	add	x1, x1, #0xcff ; literal pool for: ""
00000000001abef0	mov	x0, x19
00000000001abef4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001abef8	ldrb	w8, [x21, #0x154]
00000000001abefc	cbz	w8, 0x1abf90
00000000001abf00	ldrsb	w8, [x22, #0x17]
00000000001abf04	tbnz	w8, #0x1f, 0x1abf20
00000000001abf08	and	w8, w8, #0xff
00000000001abf0c	cbz	w8, 0x1abf90
00000000001abf10	mov	x0, x22
00000000001abf14	cmp	w8, #0x25
00000000001abf18	b.eq	0x1abf34
00000000001abf1c	b	0x1abf48
00000000001abf20	ldr	x8, [x22, #0x8]
00000000001abf24	cbz	x8, 0x1abf90
00000000001abf28	cmp	x8, #0x25
00000000001abf2c	b.ne	0x1abf48
00000000001abf30	ldr	x0, [x22]
00000000001abf34	adrp	x1, 1138 ; 0x61d000
00000000001abf38	add	x1, x1, #0x1cc ; literal pool for: "Enter a label, repeat count, or range"
00000000001abf3c	mov	w2, #0x25
00000000001abf40	bl	0x575e84 ; symbol stub for: _memcmp
00000000001abf44	cbz	w0, 0x1abf90
00000000001abf48	stp	xzr, xzr, [sp, #0x20]
00000000001abf4c	stp	xzr, xzr, [sp, #0x8]
00000000001abf50	str	xzr, [sp, #0x18]
00000000001abf54	strb	wzr, [sp, #0x7]
00000000001abf58	add	x1, sp, #0x28
00000000001abf5c	add	x2, sp, #0x20
00000000001abf60	add	x3, sp, #0x8
00000000001abf64	add	x4, sp, #0x7
00000000001abf68	mov	x0, x22
00000000001abf6c	bl	0x5742dc ; symbol stub for: __ZN2cs17ParseNumericRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPdS9_PS6_Pb
00000000001abf70	ldp	d1, d0, [sp, #0x20]
00000000001abf74	fcmp	d0, #0.0
00000000001abf78	b.ls	0x1abfac
00000000001abf7c	ldrb	w8, [sp, #0x7]
00000000001abf80	cbnz	w8, 0x1ac018
00000000001abf84	fcmp	d0, d1
00000000001abf88	b.ne	0x1abfd4
00000000001abf8c	b	0x1ac080
00000000001abf90	ldr	x1, [x21, #0x1e0]
00000000001abf94	cbz	x1, 0x1ac06c
00000000001abf98	ldr	x8, [x21]
00000000001abf9c	ldr	x8, [x8, #0x158]
00000000001abfa0	mov	x0, x21
00000000001abfa4	blr	x8
00000000001abfa8	b	0x1ac06c
00000000001abfac	b.pl	0x1abfc4
00000000001abfb0	fcmp	d0, d1
00000000001abfb4	b.eq	0x1abfc4
00000000001abfb8	adrp	x1, 1138 ; 0x61d000
00000000001abfbc	add	x1, x1, #0x1f2 ; literal pool for: "Ranges must contain non-negative numbers"
00000000001abfc0	b	0x1ac020
00000000001abfc4	fcmp	d0, d1
00000000001abfc8	b.eq	0x1abff8
00000000001abfcc	ldrb	w8, [sp, #0x7]
00000000001abfd0	cbnz	w8, 0x1ac018
00000000001abfd4	ldrb	w8, [sp, #0x1f]
00000000001abfd8	sxtb	w9, w8
00000000001abfdc	ldr	x10, [sp, #0x10]
00000000001abfe0	cmp	w9, #0x0
00000000001abfe4	csel	x8, x10, x8, lt
00000000001abfe8	cbz	x8, 0x1ac080
00000000001abfec	adrp	x1, 1138 ; 0x61d000
00000000001abff0	add	x1, x1, #0x262 ; literal pool for: "Ranges must contain only two numbers separated by a hyphen or dash"
00000000001abff4	b	0x1ac020
00000000001abff8	ldrb	w8, [sp, #0x1f]
00000000001abffc	sxtb	w9, w8
00000000001ac000	ldr	x10, [sp, #0x10]
00000000001ac004	cmp	w9, #0x0
00000000001ac008	csel	x8, x10, x8, lt
00000000001ac00c	cbz	x8, 0x1ac088
00000000001ac010	ldrb	w8, [sp, #0x7]
00000000001ac014	cbz	w8, 0x1ac080
00000000001ac018	adrp	x1, 1137 ; 0x61d000
00000000001ac01c	add	x1, x1, #0x238 ; literal pool for: "Ranges must be specified from low to high"
00000000001ac020	strb	wzr, [x20]
00000000001ac024	mov	x0, x19
00000000001ac028	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001ac02c	mov	w22, #0x0
00000000001ac030	ldrsb	w8, [sp, #0x1f]
00000000001ac034	tbnz	w8, #0x1f, 0x1ac040
00000000001ac038	tbnz	w22, #0x0, 0x1ac04c
00000000001ac03c	b	0x1ac06c
00000000001ac040	ldr	x0, [sp, #0x8]
00000000001ac044	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ac048	tbz	w22, #0x0, 0x1ac06c
00000000001ac04c	ldr	x0, [x21, #0x1e0]
00000000001ac050	cbz	x0, 0x1ac06c
00000000001ac054	ldr	x8, [x0]
00000000001ac058	ldr	x8, [x8, #0x28]
00000000001ac05c	mov	w1, #0x1
00000000001ac060	blr	x8
00000000001ac064	mov	x0, x21
00000000001ac068	bl	__ZN9CDBracket22RefreshOverrideBracketEv
00000000001ac06c	ldp	x29, x30, [sp, #0x50]
00000000001ac070	ldp	x20, x19, [sp, #0x40]
00000000001ac074	ldp	x22, x21, [sp, #0x30]
00000000001ac078	add	sp, sp, #0x60
00000000001ac07c	ret
00000000001ac080	mov	w22, #0x1
00000000001ac084	b	0x1ac030
00000000001ac088	adrp	x1, 1137 ; 0x61d000
00000000001ac08c	add	x1, x1, #0x21b ; literal pool for: "Multipliers must be positive"
00000000001ac090	b	0x1ac020
00000000001ac094	b	0x1ac098
00000000001ac098	mov	x21, x0
00000000001ac09c	ldrsb	w8, [sp, #0x1f]
00000000001ac0a0	tbz	w8, #0x1f, 0x1ac0b4
00000000001ac0a4	ldr	x0, [sp, #0x8]
00000000001ac0a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ac0ac	b	0x1ac0b4
00000000001ac0b0	mov	x21, x0
00000000001ac0b4	ldrsb	w8, [x20, #0x1f]
00000000001ac0b8	tbz	w8, #0x1f, 0x1ac0c4
00000000001ac0bc	ldr	x0, [x19]
00000000001ac0c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ac0c4	mov	x0, x21
00000000001ac0c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)`

- **符号原名**：`__ZN9CDBracket6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：127 行

```asm
00000000001ab6f4	stp	x22, x21, [sp, #-0x30]!
00000000001ab6f8	stp	x20, x19, [sp, #0x10]
00000000001ab6fc	stp	x29, x30, [sp, #0x20]
00000000001ab700	add	x29, sp, #0x20
00000000001ab704	mov	x19, x3
00000000001ab708	mov	x20, x2
00000000001ab70c	mov	x21, x1
00000000001ab710	mov	x22, x0
00000000001ab714	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ab718	cbnz	x20, 0x1ab72c
00000000001ab71c	cbz	x0, 0x1ab72c
00000000001ab720	mov	x0, x22
00000000001ab724	bl	__ZNK8CDObject9IsUndoingEv
00000000001ab728	tbz	w0, #0x0, 0x1ab74c
00000000001ab72c	mov	x0, x22
00000000001ab730	mov	x1, x21
00000000001ab734	mov	x2, x20
00000000001ab738	mov	x3, x19
00000000001ab73c	ldp	x29, x30, [sp, #0x20]
00000000001ab740	ldp	x20, x19, [sp, #0x10]
00000000001ab744	ldp	x22, x21, [sp], #0x30
00000000001ab748	b	__ZN8CDObject6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb
00000000001ab74c	ldrsb	w8, [x21, #0x17]
00000000001ab750	tbnz	w8, #0x1f, 0x1ab7bc
00000000001ab754	and	w8, w8, #0xff
00000000001ab758	mov	x9, x21
00000000001ab75c	cmp	w8, #0xb
00000000001ab760	b.eq	0x1ab850
00000000001ab764	cmp	w8, #0xc
00000000001ab768	b.eq	0x1ab89c
00000000001ab76c	cmp	w8, #0xd
00000000001ab770	b.ne	0x1ab72c
00000000001ab774	ldr	x9, [x21]
00000000001ab778	mov	x10, #0x6f70
00000000001ab77c	movk	x10, #0x796c, lsl #16
00000000001ab780	movk	x10, #0x656d, lsl #32
00000000001ab784	movk	x10, #0x7272, lsl #48
00000000001ab788	eor	x9, x9, x10
00000000001ab78c	ldur	x10, [x21, #0x5]
00000000001ab790	mov	x11, #0x7265
00000000001ab794	movk	x11, #0x6572, lsl #16
00000000001ab798	movk	x11, #0x6570, lsl #32
00000000001ab79c	movk	x11, #0x7461, lsl #48
00000000001ab7a0	eor	x10, x10, x11
00000000001ab7a4	orr	x9, x9, x10
00000000001ab7a8	cbz	x9, 0x1ab8dc
00000000001ab7ac	mov	x9, x21
00000000001ab7b0	cmp	w8, #0xb
00000000001ab7b4	b.ne	0x1ab72c
00000000001ab7b8	b	0x1ab850
00000000001ab7bc	ldr	x8, [x21, #0x8]
00000000001ab7c0	cmp	x8, #0xc
00000000001ab7c4	b.ne	0x1ab7fc
00000000001ab7c8	ldr	x9, [x21]
00000000001ab7cc	ldr	x10, [x9]
00000000001ab7d0	mov	x11, #0x7262
00000000001ab7d4	movk	x11, #0x6361, lsl #16
00000000001ab7d8	movk	x11, #0x656b, lsl #32
00000000001ab7dc	movk	x11, #0x7574, lsl #48
00000000001ab7e0	eor	x10, x10, x11
00000000001ab7e4	ldr	w9, [x9, #0x8]
00000000001ab7e8	mov	w11, #0x6173
00000000001ab7ec	movk	w11, #0x6567, lsl #16
00000000001ab7f0	eor	x9, x9, x11
00000000001ab7f4	orr	x9, x10, x9
00000000001ab7f8	cbz	x9, 0x1ab8cc
00000000001ab7fc	cmp	x8, #0xd
00000000001ab800	b.ne	0x1ab844
00000000001ab804	ldr	x8, [x21]
00000000001ab808	ldr	x9, [x8]
00000000001ab80c	mov	x10, #0x6f70
00000000001ab810	movk	x10, #0x796c, lsl #16
00000000001ab814	movk	x10, #0x656d, lsl #32
00000000001ab818	movk	x10, #0x7272, lsl #48
00000000001ab81c	eor	x9, x9, x10
00000000001ab820	ldur	x8, [x8, #0x5]
00000000001ab824	mov	x10, #0x7265
00000000001ab828	movk	x10, #0x6572, lsl #16
00000000001ab82c	movk	x10, #0x6570, lsl #32
00000000001ab830	movk	x10, #0x7461, lsl #48
00000000001ab834	eor	x8, x8, x10
00000000001ab838	orr	x8, x9, x8
00000000001ab83c	cbz	x8, 0x1ab8dc
00000000001ab840	ldr	x8, [x21, #0x8]
00000000001ab844	cmp	x8, #0xb
00000000001ab848	b.ne	0x1ab72c
00000000001ab84c	ldr	x9, [x21]
00000000001ab850	ldr	x8, [x9]
00000000001ab854	mov	x10, #0x6f70
00000000001ab858	movk	x10, #0x796c, lsl #16
00000000001ab85c	movk	x10, #0x656d, lsl #32
00000000001ab860	movk	x10, #0x6672, lsl #48
00000000001ab864	eor	x8, x8, x10
00000000001ab868	ldur	x9, [x9, #0x3]
00000000001ab86c	mov	x10, #0x6d79
00000000001ab870	movk	x10, #0x7265, lsl #16
00000000001ab874	movk	x10, #0x6c66, lsl #32
00000000001ab878	movk	x10, #0x7069, lsl #48
00000000001ab87c	eor	x9, x9, x10
00000000001ab880	orr	x8, x8, x9
00000000001ab884	cbnz	x8, 0x1ab72c
00000000001ab888	mov	x0, x22
00000000001ab88c	mov	w1, #0x0
00000000001ab890	mov	w2, #0x0
00000000001ab894	bl	__ZN9CDBracket18SetPolymerFlipTypeE18CDXPolymerFlipTypeb
00000000001ab898	b	0x1ab72c
00000000001ab89c	ldr	x8, [x21]
00000000001ab8a0	mov	x9, #0x7262
00000000001ab8a4	movk	x9, #0x6361, lsl #16
00000000001ab8a8	movk	x9, #0x656b, lsl #32
00000000001ab8ac	movk	x9, #0x7574, lsl #48
00000000001ab8b0	eor	x8, x8, x9
00000000001ab8b4	ldr	w9, [x21, #0x8]
00000000001ab8b8	mov	w10, #0x6173
00000000001ab8bc	movk	w10, #0x6567, lsl #16
00000000001ab8c0	eor	x9, x9, x10
00000000001ab8c4	orr	x8, x8, x9
00000000001ab8c8	cbnz	x8, 0x1ab72c
00000000001ab8cc	mov	x0, x22
00000000001ab8d0	mov	w1, #0x0
00000000001ab8d4	bl	__ZN9CDBracket15SetBracketUsageE15CDXBracketUsage
00000000001ab8d8	b	0x1ab72c
00000000001ab8dc	mov	x0, x22
00000000001ab8e0	mov	w1, #0x0
00000000001ab8e4	mov	w2, #0x0
00000000001ab8e8	bl	__ZN9CDBracket23SetPolymerRepeatPatternE23CDXPolymerRepeatPatternb
00000000001ab8ec	b	0x1ab72c
```

### `CDBracket::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK9CDBracket13IsEditableTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
00000000001ac628	ldr	w8, [x0, #0x148]
00000000001ac62c	cmp	w8, #0x10
00000000001ac630	mov	w9, #0x1
00000000001ac634	lsl	w8, w9, w8
00000000001ac638	mov	w9, #0x2008
00000000001ac63c	movk	w9, #0x1, lsl #16
00000000001ac640	and	w8, w8, w9
00000000001ac644	ccmp	w8, #0x0, #0x4, ls
00000000001ac648	b.eq	0x1ac788
00000000001ac64c	ldrb	w9, [x0, #0x154]
00000000001ac650	ldrb	w8, [x1, #0x17]
00000000001ac654	cbz	w9, 0x1ac670
00000000001ac658	tbnz	w8, #0x7, 0x1ac680
00000000001ac65c	cmp	w8, #0x17
00000000001ac660	b.eq	0x1ac790
00000000001ac664	cmp	w8, #0x19
00000000001ac668	b.eq	0x1ac6ec
00000000001ac66c	b	0x1ac788
00000000001ac670	tbnz	w8, #0x7, 0x1ac748
00000000001ac674	cmp	w8, #0xc
00000000001ac678	b.eq	0x1ac758
00000000001ac67c	b	0x1ac788
00000000001ac680	ldr	x8, [x1, #0x8]
00000000001ac684	cmp	x8, #0x17
00000000001ac688	b.ne	0x1ac6e0
00000000001ac68c	ldr	x9, [x1]
00000000001ac690	mov	x10, #0x6f6d
00000000001ac694	movk	x10, #0x656c, lsl #16
00000000001ac698	movk	x10, #0x7563, lsl #32
00000000001ac69c	movk	x10, #0x616c, lsl #48
00000000001ac6a0	ldp	x11, x12, [x9]
00000000001ac6a4	eor	x10, x11, x10
00000000001ac6a8	mov	x11, #0x5772
00000000001ac6ac	movk	x11, #0x6965, lsl #16
00000000001ac6b0	movk	x11, #0x6867, lsl #32
00000000001ac6b4	movk	x11, #0x4f74, lsl #48
00000000001ac6b8	eor	x11, x12, x11
00000000001ac6bc	ldur	x9, [x9, #0xf]
00000000001ac6c0	mov	x12, #0x764f
00000000001ac6c4	movk	x12, #0x7265, lsl #16
00000000001ac6c8	movk	x12, #0x6972, lsl #32
00000000001ac6cc	movk	x12, #0x6564, lsl #48
00000000001ac6d0	eor	x9, x9, x12
00000000001ac6d4	orr	x10, x10, x11
00000000001ac6d8	orr	x9, x10, x9
00000000001ac6dc	cbz	x9, 0x1ac7e8
00000000001ac6e0	cmp	x8, #0x19
00000000001ac6e4	b.ne	0x1ac788
00000000001ac6e8	ldr	x1, [x1]
00000000001ac6ec	mov	x8, #0x6170
00000000001ac6f0	movk	x8, #0x6172, lsl #16
00000000001ac6f4	movk	x8, #0x656d, lsl #32
00000000001ac6f8	movk	x8, #0x6574, lsl #48
00000000001ac6fc	ldp	x9, x10, [x1]
00000000001ac700	eor	x8, x9, x8
00000000001ac704	mov	x9, #0x6972
00000000001ac708	movk	x9, #0x657a, lsl #16
00000000001ac70c	movk	x9, #0x4264, lsl #32
00000000001ac710	movk	x9, #0x6172, lsl #48
00000000001ac714	eor	x9, x10, x9
00000000001ac718	ldr	x10, [x1, #0x10]
00000000001ac71c	mov	x11, #0x6b63
00000000001ac720	movk	x11, #0x7465, lsl #16
00000000001ac724	movk	x11, #0x614c, lsl #32
00000000001ac728	movk	x11, #0x6562, lsl #48
00000000001ac72c	eor	x10, x10, x11
00000000001ac730	ldrb	w11, [x1, #0x18]
00000000001ac734	mov	w12, #0x6c
00000000001ac738	eor	x11, x11, x12
00000000001ac73c	orr	x8, x8, x9
00000000001ac740	orr	x9, x10, x11
00000000001ac744	b	0x1ac780
00000000001ac748	ldr	x8, [x1, #0x8]
00000000001ac74c	cmp	x8, #0xc
00000000001ac750	b.ne	0x1ac788
00000000001ac754	ldr	x1, [x1]
00000000001ac758	ldr	x8, [x1]
00000000001ac75c	mov	x9, #0x7262
00000000001ac760	movk	x9, #0x6361, lsl #16
00000000001ac764	movk	x9, #0x656b, lsl #32
00000000001ac768	movk	x9, #0x7574, lsl #48
00000000001ac76c	eor	x8, x8, x9
00000000001ac770	ldr	w9, [x1, #0x8]
00000000001ac774	mov	w10, #0x6173
00000000001ac778	movk	w10, #0x6567, lsl #16
00000000001ac77c	eor	x9, x9, x10
00000000001ac780	orr	x8, x8, x9
00000000001ac784	b	0x1ac7dc
00000000001ac788	mov	w0, #0x0
00000000001ac78c	ret
00000000001ac790	mov	x8, #0x6f6d
00000000001ac794	movk	x8, #0x656c, lsl #16
00000000001ac798	movk	x8, #0x7563, lsl #32
00000000001ac79c	movk	x8, #0x616c, lsl #48
00000000001ac7a0	ldp	x9, x10, [x1]
00000000001ac7a4	eor	x8, x9, x8
00000000001ac7a8	mov	x9, #0x5772
00000000001ac7ac	movk	x9, #0x6965, lsl #16
00000000001ac7b0	movk	x9, #0x6867, lsl #32
00000000001ac7b4	movk	x9, #0x4f74, lsl #48
00000000001ac7b8	eor	x9, x10, x9
00000000001ac7bc	ldur	x10, [x1, #0xf]
00000000001ac7c0	mov	x11, #0x764f
00000000001ac7c4	movk	x11, #0x7265, lsl #16
00000000001ac7c8	movk	x11, #0x6972, lsl #32
00000000001ac7cc	movk	x11, #0x6564, lsl #48
00000000001ac7d0	eor	x10, x10, x11
00000000001ac7d4	orr	x8, x8, x9
00000000001ac7d8	orr	x8, x8, x10
00000000001ac7dc	cmp	x8, #0x0
00000000001ac7e0	cset	w0, eq
00000000001ac7e4	ret
00000000001ac7e8	mov	w0, #0x1
00000000001ac7ec	ret
```

### `CDBracket::GetOrCreateTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK9CDBracket14GetOrCreateTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
00000000001af6a0	stp	x20, x19, [sp, #-0x20]!
00000000001af6a4	stp	x29, x30, [sp, #0x10]
00000000001af6a8	add	x29, sp, #0x10
00000000001af6ac	mov	x19, x1
00000000001af6b0	mov	x20, x0
00000000001af6b4	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001af6b8	cbz	x0, 0x1af6d0
00000000001af6bc	ldrb	w8, [x20, #0x39]
00000000001af6c0	cbz	w8, 0x1af6d0
00000000001af6c4	ldp	x29, x30, [sp, #0x10]
00000000001af6c8	ldp	x20, x19, [sp], #0x20
00000000001af6cc	ret
00000000001af6d0	ldrsb	w8, [x19, #0x17]
00000000001af6d4	tbnz	w8, #0x1f, 0x1af754
00000000001af6d8	and	w9, w8, #0xff
00000000001af6dc	mov	x8, x19
00000000001af6e0	cmp	w9, #0x17
00000000001af6e4	b.eq	0x1af7d8
00000000001af6e8	cmp	w9, #0x19
00000000001af6ec	b.ne	0x1af83c
00000000001af6f0	mov	x8, #0x6170
00000000001af6f4	movk	x8, #0x6172, lsl #16
00000000001af6f8	movk	x8, #0x656d, lsl #32
00000000001af6fc	movk	x8, #0x6574, lsl #48
00000000001af700	ldp	x9, x10, [x19]
00000000001af704	eor	x8, x9, x8
00000000001af708	mov	x9, #0x6972
00000000001af70c	movk	x9, #0x657a, lsl #16
00000000001af710	movk	x9, #0x4264, lsl #32
00000000001af714	movk	x9, #0x6172, lsl #48
00000000001af718	eor	x9, x10, x9
00000000001af71c	ldr	x10, [x19, #0x10]
00000000001af720	mov	x11, #0x6b63
00000000001af724	movk	x11, #0x7465, lsl #16
00000000001af728	movk	x11, #0x614c, lsl #32
00000000001af72c	movk	x11, #0x6562, lsl #48
00000000001af730	eor	x10, x10, x11
00000000001af734	ldrb	w11, [x19, #0x18]
00000000001af738	mov	w12, #0x6c
00000000001af73c	eor	x11, x11, x12
00000000001af740	orr	x8, x8, x9
00000000001af744	orr	x9, x10, x11
00000000001af748	orr	x8, x8, x9
00000000001af74c	cbnz	x8, 0x1af83c
00000000001af750	b	0x1af834
00000000001af754	ldr	x8, [x19, #0x8]
00000000001af758	cmp	x8, #0x17
00000000001af75c	b.eq	0x1af7d4
00000000001af760	cmp	x8, #0x19
00000000001af764	b.ne	0x1af83c
00000000001af768	ldr	x9, [x19]
00000000001af76c	mov	x10, #0x6170
00000000001af770	movk	x10, #0x6172, lsl #16
00000000001af774	movk	x10, #0x656d, lsl #32
00000000001af778	movk	x10, #0x6574, lsl #48
00000000001af77c	ldp	x11, x12, [x9]
00000000001af780	eor	x10, x11, x10
00000000001af784	mov	x11, #0x6972
00000000001af788	movk	x11, #0x657a, lsl #16
00000000001af78c	movk	x11, #0x4264, lsl #32
00000000001af790	movk	x11, #0x6172, lsl #48
00000000001af794	eor	x11, x12, x11
00000000001af798	ldr	x12, [x9, #0x10]
00000000001af79c	mov	x13, #0x6b63
00000000001af7a0	movk	x13, #0x7465, lsl #16
00000000001af7a4	movk	x13, #0x614c, lsl #32
00000000001af7a8	movk	x13, #0x6562, lsl #48
00000000001af7ac	eor	x12, x12, x13
00000000001af7b0	ldrb	w9, [x9, #0x18]
00000000001af7b4	mov	w13, #0x6c
00000000001af7b8	eor	x9, x9, x13
00000000001af7bc	orr	x10, x10, x11
00000000001af7c0	orr	x9, x12, x9
00000000001af7c4	orr	x9, x10, x9
00000000001af7c8	cbz	x9, 0x1af834
00000000001af7cc	cmp	x8, #0x17
00000000001af7d0	b.ne	0x1af83c
00000000001af7d4	ldr	x8, [x19]
00000000001af7d8	mov	x9, #0x6f6d
00000000001af7dc	movk	x9, #0x656c, lsl #16
00000000001af7e0	movk	x9, #0x7563, lsl #32
00000000001af7e4	movk	x9, #0x616c, lsl #48
00000000001af7e8	ldp	x10, x11, [x8]
00000000001af7ec	eor	x9, x10, x9
00000000001af7f0	mov	x10, #0x5772
00000000001af7f4	movk	x10, #0x6965, lsl #16
00000000001af7f8	movk	x10, #0x6867, lsl #32
00000000001af7fc	movk	x10, #0x4f74, lsl #48
00000000001af800	eor	x10, x11, x10
00000000001af804	ldur	x8, [x8, #0xf]
00000000001af808	mov	x11, #0x764f
00000000001af80c	movk	x11, #0x7265, lsl #16
00000000001af810	movk	x11, #0x6972, lsl #32
00000000001af814	movk	x11, #0x6564, lsl #48
00000000001af818	eor	x8, x8, x11
00000000001af81c	orr	x9, x9, x10
00000000001af820	orr	x8, x9, x8
00000000001af824	cbnz	x8, 0x1af83c
00000000001af828	mov	w8, #0x1
00000000001af82c	strb	w8, [x20, #0x157]
00000000001af830	b	0x1af83c
00000000001af834	mov	w8, #0x1
00000000001af838	strb	w8, [x20, #0x156]
00000000001af83c	ldr	x8, [x20]
00000000001af840	ldr	x8, [x8, #0xb8]
00000000001af844	mov	x0, x20
00000000001af848	blr	x8
00000000001af84c	mov	x0, x20
00000000001af850	mov	x1, x19
00000000001af854	ldp	x29, x30, [sp, #0x10]
00000000001af858	ldp	x20, x19, [sp], #0x20
00000000001af85c	b	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `CDBracket::SetBracketUsage(CDXBracketUsage)`

- **符号原名**：`__ZN9CDBracket15SetBracketUsageE15CDXBracketUsage`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
00000000001ab1ac	sub	sp, sp, #0x50
00000000001ab1b0	stp	x22, x21, [sp, #0x20]
00000000001ab1b4	stp	x20, x19, [sp, #0x30]
00000000001ab1b8	stp	x29, x30, [sp, #0x40]
00000000001ab1bc	add	x29, sp, #0x40
00000000001ab1c0	mov	x19, x0
00000000001ab1c4	cmp	w1, #0x13
00000000001ab1c8	cset	w8, eq
00000000001ab1cc	ldrb	w22, [x0, #0x154]
00000000001ab1d0	cmp	w22, #0x0
00000000001ab1d4	cset	w9, ne
00000000001ab1d8	ldr	w10, [x0, #0x148]
00000000001ab1dc	eor	w8, w8, w9
00000000001ab1e0	cmp	w10, w1
00000000001ab1e4	ccmp	w8, #0x0, #0x0, eq
00000000001ab1e8	b.eq	0x1ab26c
00000000001ab1ec	mov	x20, x1
00000000001ab1f0	mov	w0, #0x30
00000000001ab1f4	bl	0x5759bc ; symbol stub for: __Znwm
00000000001ab1f8	mov	x21, x0
00000000001ab1fc	mov	x1, x19
00000000001ab200	bl	__ZN21UndoBracketPropertiesC2EP9CDBracket
00000000001ab204	ldr	x8, [x19]
00000000001ab208	ldr	x8, [x8, #0x1c8]
00000000001ab20c	mov	x0, x19
00000000001ab210	mov	x1, x21
00000000001ab214	mov	w2, #0x1
00000000001ab218	blr	x8
00000000001ab21c	ldr	x8, [x19]
00000000001ab220	ldr	x8, [x8, #0x1c0]
00000000001ab224	mov	x0, x19
00000000001ab228	blr	x8
00000000001ab22c	cmp	w20, #0x13
00000000001ab230	b.ne	0x1ab290
00000000001ab234	mov	w8, #0x10
00000000001ab238	str	w8, [x19, #0x148]
00000000001ab23c	ldrb	w8, [x19, #0x154]
00000000001ab240	cbnz	w8, 0x1ab270
00000000001ab244	mov	x0, x19
00000000001ab248	bl	__ZNK8CDObject9IsUndoingEv
00000000001ab24c	tbnz	w0, #0x0, 0x1ab270
00000000001ab250	mov	w8, #0x1
00000000001ab254	strb	w8, [x19, #0x156]
00000000001ab258	ldr	x8, [x19]
00000000001ab25c	ldr	x8, [x8, #0xb0]
00000000001ab260	mov	x0, x19
00000000001ab264	blr	x8
00000000001ab268	b	0x1ab270
00000000001ab26c	cbz	w22, 0x1ab31c
00000000001ab270	mov	w8, #0x1
00000000001ab274	strb	w8, [x19, #0x154]
00000000001ab278	mov	x0, x19
00000000001ab27c	ldp	x29, x30, [sp, #0x40]
00000000001ab280	ldp	x20, x19, [sp, #0x30]
00000000001ab284	ldp	x22, x21, [sp, #0x20]
00000000001ab288	add	sp, sp, #0x50
00000000001ab28c	b	__ZN9CDBracket22RefreshOverrideBracketEv
00000000001ab290	cbz	w22, 0x1ab308
00000000001ab294	ldr	x0, [x19, #0x1d8]
00000000001ab298	cbz	x0, 0x1ab2ac
00000000001ab29c	ldr	x8, [x0]
00000000001ab2a0	ldr	x8, [x8, #0x28]
00000000001ab2a4	mov	w1, #0x0
00000000001ab2a8	blr	x8
00000000001ab2ac	ldr	x0, [x19, #0x1e0]
00000000001ab2b0	cbz	x0, 0x1ab2c4
00000000001ab2b4	ldr	x8, [x0]
00000000001ab2b8	ldr	x8, [x8, #0x28]
00000000001ab2bc	mov	w1, #0x0
00000000001ab2c0	blr	x8
00000000001ab2c4	ldr	x21, [x19, #0x1d0]
00000000001ab2c8	cbz	x21, 0x1ab304
00000000001ab2cc	adrp	x1, 1129 ; 0x614000
00000000001ab2d0	add	x1, x1, #0xcff ; literal pool for: ""
00000000001ab2d4	add	x0, sp, #0x8
00000000001ab2d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ab2dc	ldr	x8, [x21]
00000000001ab2e0	ldr	x8, [x8, #0x480]
00000000001ab2e4	add	x1, sp, #0x8
00000000001ab2e8	mov	x0, x21
00000000001ab2ec	mov	w2, #0x0
00000000001ab2f0	blr	x8
00000000001ab2f4	ldrsb	w8, [sp, #0x1f]
00000000001ab2f8	tbz	w8, #0x1f, 0x1ab304
00000000001ab2fc	ldr	x0, [sp, #0x8]
00000000001ab300	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ab304	strb	wzr, [x19, #0x154]
00000000001ab308	str	w20, [x19, #0x148]
00000000001ab30c	ldr	x8, [x19]
00000000001ab310	ldr	x8, [x8, #0xb0]
00000000001ab314	mov	x0, x19
00000000001ab318	blr	x8
00000000001ab31c	ldp	x29, x30, [sp, #0x40]
00000000001ab320	ldp	x20, x19, [sp, #0x30]
00000000001ab324	ldp	x22, x21, [sp, #0x20]
00000000001ab328	add	sp, sp, #0x50
00000000001ab32c	ret
00000000001ab330	mov	x19, x0
00000000001ab334	ldrsb	w8, [sp, #0x1f]
00000000001ab338	tbz	w8, #0x1f, 0x1ab350
00000000001ab33c	ldr	x0, [sp, #0x8]
00000000001ab340	b	0x1ab34c
00000000001ab344	mov	x19, x0
00000000001ab348	mov	x0, x21
00000000001ab34c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ab350	mov	x0, x19
00000000001ab354	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::CollectOverrideInfo() const`

- **符号原名**：`__ZNK9CDBracket19CollectOverrideInfoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
00000000001ad840	sub	sp, sp, #0x40
00000000001ad844	stp	x20, x19, [sp, #0x20]
00000000001ad848	stp	x29, x30, [sp, #0x30]
00000000001ad84c	add	x29, sp, #0x30
00000000001ad850	mov	x19, x0
00000000001ad854	ldrsb	w8, [x0, #0x187]
00000000001ad858	tbnz	w8, #0x1f, 0x1ad868
00000000001ad85c	strb	wzr, [x19, #0x170]
00000000001ad860	strb	wzr, [x19, #0x187]
00000000001ad864	b	0x1ad874
00000000001ad868	ldr	x8, [x19, #0x170]
00000000001ad86c	strb	wzr, [x8]
00000000001ad870	str	xzr, [x19, #0x178]
00000000001ad874	adrp	x1, 1136 ; 0x61d000
00000000001ad878	add	x1, x1, #0xb9 ; literal pool for: "molecularWeightOverride"
00000000001ad87c	add	x0, sp, #0x8
00000000001ad880	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ad884	add	x1, sp, #0x8
00000000001ad888	mov	x0, x19
00000000001ad88c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ad890	str	x0, [x19, #0x1d8]
00000000001ad894	ldrsb	w8, [sp, #0x1f]
00000000001ad898	tbz	w8, #0x1f, 0x1ad8a8
00000000001ad89c	ldr	x0, [sp, #0x8]
00000000001ad8a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad8a4	ldr	x0, [x19, #0x1d8]
00000000001ad8a8	add	x20, x19, #0x170
00000000001ad8ac	cbz	x0, 0x1ad8e8
00000000001ad8b0	ldrb	w8, [x0, #0x3c]
00000000001ad8b4	cbz	w8, 0x1ad8e8
00000000001ad8b8	add	x0, x0, #0xf0
00000000001ad8bc	add	x8, sp, #0x8
00000000001ad8c0	bl	__ZN12_GLOBAL__N_121RemoveCarriageReturnsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ad8c4	ldrsb	w8, [x19, #0x187]
00000000001ad8c8	tbz	w8, #0x1f, 0x1ad8d4
00000000001ad8cc	ldr	x0, [x20]
00000000001ad8d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad8d4	ldur	q0, [sp, #0x8]
00000000001ad8d8	str	q0, [x20]
00000000001ad8dc	ldr	x8, [sp, #0x18]
00000000001ad8e0	str	x8, [x20, #0x10]
00000000001ad8e4	b	0x1ad900
00000000001ad8e8	ldrb	w8, [x19, #0x157]
00000000001ad8ec	cbz	w8, 0x1ad900
00000000001ad8f0	adrp	x1, 1136 ; 0x61d000
00000000001ad8f4	add	x1, x1, #0x131 ; literal pool for: "Enter Mw or Mn"
00000000001ad8f8	mov	x0, x20
00000000001ad8fc	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001ad900	ldrsb	w8, [x19, #0x19f]
00000000001ad904	tbnz	w8, #0x1f, 0x1ad914
00000000001ad908	strb	wzr, [x19, #0x188]
00000000001ad90c	strb	wzr, [x19, #0x19f]
00000000001ad910	b	0x1ad920
00000000001ad914	ldr	x8, [x19, #0x188]
00000000001ad918	strb	wzr, [x8]
00000000001ad91c	str	xzr, [x19, #0x190]
00000000001ad920	adrp	x1, 1136 ; 0x61d000
00000000001ad924	add	x1, x1, #0xd1 ; literal pool for: "parameterizedBracketLabel"
00000000001ad928	add	x0, sp, #0x8
00000000001ad92c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ad930	add	x1, sp, #0x8
00000000001ad934	mov	x0, x19
00000000001ad938	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ad93c	str	x0, [x19, #0x1e0]
00000000001ad940	ldrsb	w8, [sp, #0x1f]
00000000001ad944	tbz	w8, #0x1f, 0x1ad954
00000000001ad948	ldr	x0, [sp, #0x8]
00000000001ad94c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad950	ldr	x0, [x19, #0x1e0]
00000000001ad954	add	x20, x19, #0x188
00000000001ad958	cbz	x0, 0x1ad994
00000000001ad95c	ldrb	w8, [x0, #0x3c]
00000000001ad960	cbz	w8, 0x1ad994
00000000001ad964	add	x0, x0, #0xf0
00000000001ad968	add	x8, sp, #0x8
00000000001ad96c	bl	__ZN12_GLOBAL__N_121RemoveCarriageReturnsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001ad970	ldrsb	w8, [x19, #0x19f]
00000000001ad974	tbz	w8, #0x1f, 0x1ad980
00000000001ad978	ldr	x0, [x20]
00000000001ad97c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad980	ldur	q0, [sp, #0x8]
00000000001ad984	str	q0, [x20]
00000000001ad988	ldr	x8, [sp, #0x18]
00000000001ad98c	str	x8, [x20, #0x10]
00000000001ad990	b	0x1ad9ac
00000000001ad994	ldrb	w8, [x19, #0x156]
00000000001ad998	cbz	w8, 0x1ad9ac
00000000001ad99c	adrp	x1, 1136 ; 0x61d000
00000000001ad9a0	add	x1, x1, #0x1cc ; literal pool for: "Enter a label, repeat count, or range"
00000000001ad9a4	mov	x0, x20
00000000001ad9a8	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001ad9ac	strh	wzr, [x19, #0x156]
00000000001ad9b0	ldp	x29, x30, [sp, #0x30]
00000000001ad9b4	ldp	x20, x19, [sp, #0x20]
00000000001ad9b8	add	sp, sp, #0x40
00000000001ad9bc	ret
00000000001ad9c0	b	0x1ad9c4
00000000001ad9c4	mov	x19, x0
00000000001ad9c8	ldrsb	w8, [sp, #0x1f]
00000000001ad9cc	tbz	w8, #0x1f, 0x1ad9d8
00000000001ad9d0	ldr	x0, [sp, #0x8]
00000000001ad9d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad9d8	mov	x0, x19
00000000001ad9dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::ReadUsageFromCDX(CDXBracketUsage)`

- **符号原名**：`__ZN9CDBracket16ReadUsageFromCDXE15CDXBracketUsage`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000001b0060	sub	sp, sp, #0x50
00000000001b0064	stp	x22, x21, [sp, #0x20]
00000000001b0068	stp	x20, x19, [sp, #0x30]
00000000001b006c	stp	x29, x30, [sp, #0x40]
00000000001b0070	add	x29, sp, #0x40
00000000001b0074	mov	x20, x1
00000000001b0078	mov	x19, x0
00000000001b007c	adrp	x1, 1133 ; 0x61d000
00000000001b0080	add	x1, x1, #0xb9 ; literal pool for: "molecularWeightOverride"
00000000001b0084	add	x0, sp, #0x8
00000000001b0088	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b008c	add	x1, sp, #0x8
00000000001b0090	mov	x0, x19
00000000001b0094	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b0098	mov	x21, x0
00000000001b009c	ldrsb	w8, [sp, #0x1f]
00000000001b00a0	tbz	w8, #0x1f, 0x1b00ac
00000000001b00a4	ldr	x0, [sp, #0x8]
00000000001b00a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b00ac	adrp	x1, 1133 ; 0x61d000
00000000001b00b0	add	x1, x1, #0xd1 ; literal pool for: "parameterizedBracketLabel"
00000000001b00b4	add	x0, sp, #0x8
00000000001b00b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b00bc	add	x1, sp, #0x8
00000000001b00c0	mov	x0, x19
00000000001b00c4	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b00c8	mov	x22, x0
00000000001b00cc	ldrsb	w8, [sp, #0x1f]
00000000001b00d0	tbz	w8, #0x1f, 0x1b00dc
00000000001b00d4	ldr	x0, [sp, #0x8]
00000000001b00d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b00dc	cmp	w20, #0x10
00000000001b00e0	b.ne	0x1b012c
00000000001b00e4	orr	x8, x21, x22
00000000001b00e8	cbz	x8, 0x1b012c
00000000001b00ec	cbz	x21, 0x1b0104
00000000001b00f0	ldr	x8, [x21]
00000000001b00f4	ldr	x8, [x8, #0x28]
00000000001b00f8	mov	x0, x21
00000000001b00fc	mov	w1, #0x1
00000000001b0100	blr	x8
00000000001b0104	cbz	x22, 0x1b014c
00000000001b0108	ldr	x8, [x22]
00000000001b010c	ldr	x8, [x8, #0x28]
00000000001b0110	mov	x0, x22
00000000001b0114	mov	w1, #0x1
00000000001b0118	blr	x8
00000000001b011c	mov	x0, x19
00000000001b0120	mov	w1, #0x13
00000000001b0124	bl	__ZN9CDBracket15SetBracketUsageE15CDXBracketUsage
00000000001b0128	b	0x1b015c
00000000001b012c	mov	x0, x19
00000000001b0130	mov	x1, x20
00000000001b0134	bl	__ZN9CDBracket15SetBracketUsageE15CDXBracketUsage
00000000001b0138	ldp	x29, x30, [sp, #0x40]
00000000001b013c	ldp	x20, x19, [sp, #0x30]
00000000001b0140	ldp	x22, x21, [sp, #0x20]
00000000001b0144	add	sp, sp, #0x50
00000000001b0148	ret
00000000001b014c	mov	x0, x19
00000000001b0150	mov	w1, #0x13
00000000001b0154	bl	__ZN9CDBracket15SetBracketUsageE15CDXBracketUsage
00000000001b0158	strb	wzr, [x19, #0x156]
00000000001b015c	ldrb	w8, [x19, #0x154]
00000000001b0160	cbz	w8, 0x1b0138
00000000001b0164	adrp	x1, 1133 ; 0x61d000
00000000001b0168	add	x1, x1, #0xb9 ; literal pool for: "molecularWeightOverride"
00000000001b016c	add	x0, sp, #0x8
00000000001b0170	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b0174	add	x1, sp, #0x8
00000000001b0178	mov	x0, x19
00000000001b017c	bl	__ZN9CDBracket20CheckBracketTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b0180	ldrsb	w8, [sp, #0x1f]
00000000001b0184	tbz	w8, #0x1f, 0x1b0190
00000000001b0188	ldr	x0, [sp, #0x8]
00000000001b018c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b0190	adrp	x1, 1133 ; 0x61d000
00000000001b0194	add	x1, x1, #0xd1 ; literal pool for: "parameterizedBracketLabel"
00000000001b0198	add	x0, sp, #0x8
00000000001b019c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b01a0	add	x1, sp, #0x8
00000000001b01a4	mov	x0, x19
00000000001b01a8	bl	__ZN9CDBracket20CheckBracketTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b01ac	ldrsb	w8, [sp, #0x1f]
00000000001b01b0	tbz	w8, #0x1f, 0x1b0138
00000000001b01b4	ldr	x0, [sp, #0x8]
00000000001b01b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b01bc	b	0x1b0138
00000000001b01c0	b	0x1b01cc
00000000001b01c4	b	0x1b01cc
00000000001b01c8	b	0x1b01cc
00000000001b01cc	mov	x19, x0
00000000001b01d0	ldrsb	w8, [sp, #0x1f]
00000000001b01d4	tbz	w8, #0x1f, 0x1b01e0
00000000001b01d8	ldr	x0, [sp, #0x8]
00000000001b01dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b01e0	mov	x0, x19
00000000001b01e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::UpdateMolecularWeightOverrideInformation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDBracket40UpdateMolecularWeightOverrideInformationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：97 行

```asm
00000000001af860	sub	sp, sp, #0x50
00000000001af864	stp	x22, x21, [sp, #0x20]
00000000001af868	stp	x20, x19, [sp, #0x30]
00000000001af86c	stp	x29, x30, [sp, #0x40]
00000000001af870	add	x29, sp, #0x40
00000000001af874	ldrb	w8, [x0, #0x154]
00000000001af878	cbz	w8, 0x1af9a8
00000000001af87c	mov	x20, x2
00000000001af880	mov	x21, x1
00000000001af884	mov	x19, x0
00000000001af888	ldrb	w8, [x1, #0x17]
00000000001af88c	sxtb	w9, w8
00000000001af890	ldr	x10, [x1, #0x8]
00000000001af894	cmp	w9, #0x0
00000000001af898	csel	x22, x10, x8, lt
00000000001af89c	cbz	x22, 0x1af8d0
00000000001af8a0	adrp	x1, 1134 ; 0x61d000
00000000001af8a4	add	x1, x1, #0xd1 ; literal pool for: "parameterizedBracketLabel"
00000000001af8a8	add	x0, sp, #0x8
00000000001af8ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001af8b0	add	x1, sp, #0x8
00000000001af8b4	mov	x0, x19
00000000001af8b8	mov	x2, x21
00000000001af8bc	bl	__ZN9CDBracket23HandleOverrideTagUpdateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001af8c0	ldrsb	w8, [sp, #0x1f]
00000000001af8c4	tbz	w8, #0x1f, 0x1af8d0
00000000001af8c8	ldr	x0, [sp, #0x8]
00000000001af8cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af8d0	ldrb	w8, [x20, #0x17]
00000000001af8d4	sxtb	w9, w8
00000000001af8d8	ldr	x10, [x20, #0x8]
00000000001af8dc	cmp	w9, #0x0
00000000001af8e0	csel	x21, x10, x8, lt
00000000001af8e4	cbz	x21, 0x1af910
00000000001af8e8	adrp	x1, 1134 ; 0x61d000
00000000001af8ec	add	x1, x1, #0xb9 ; literal pool for: "molecularWeightOverride"
00000000001af8f0	add	x0, sp, #0x8
00000000001af8f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001af8f8	add	x1, sp, #0x8
00000000001af8fc	mov	x0, x19
00000000001af900	mov	x2, x20
00000000001af904	bl	__ZN9CDBracket23HandleOverrideTagUpdateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001af908	ldrsb	w8, [sp, #0x1f]
00000000001af90c	tbnz	w8, #0x1f, 0x1af958
00000000001af910	cbnz	x22, 0x1af964
00000000001af914	adrp	x1, 1134 ; 0x61d000
00000000001af918	add	x1, x1, #0xd1 ; literal pool for: "parameterizedBracketLabel"
00000000001af91c	add	x0, sp, #0x8
00000000001af920	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001af924	add	x1, sp, #0x8
00000000001af928	mov	x0, x19
00000000001af92c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001af930	mov	x1, x0
00000000001af934	ldr	x8, [x19]
00000000001af938	ldr	x8, [x8, #0x158]
00000000001af93c	mov	x0, x19
00000000001af940	blr	x8
00000000001af944	ldrsb	w8, [sp, #0x1f]
00000000001af948	tbz	w8, #0x1f, 0x1af964
00000000001af94c	ldr	x0, [sp, #0x8]
00000000001af950	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af954	b	0x1af964
00000000001af958	ldr	x0, [sp, #0x8]
00000000001af95c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af960	cbz	x22, 0x1af914
00000000001af964	cbnz	x21, 0x1af9a8
00000000001af968	adrp	x1, 1134 ; 0x61d000
00000000001af96c	add	x1, x1, #0xb9 ; literal pool for: "molecularWeightOverride"
00000000001af970	add	x0, sp, #0x8
00000000001af974	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001af978	add	x1, sp, #0x8
00000000001af97c	mov	x0, x19
00000000001af980	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001af984	mov	x1, x0
00000000001af988	ldr	x8, [x19]
00000000001af98c	ldr	x8, [x8, #0x158]
00000000001af990	mov	x0, x19
00000000001af994	blr	x8
00000000001af998	ldrsb	w8, [sp, #0x1f]
00000000001af99c	tbz	w8, #0x1f, 0x1af9a8
00000000001af9a0	ldr	x0, [sp, #0x8]
00000000001af9a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af9a8	ldp	x29, x30, [sp, #0x40]
00000000001af9ac	ldp	x20, x19, [sp, #0x30]
00000000001af9b0	ldp	x22, x21, [sp, #0x20]
00000000001af9b4	add	sp, sp, #0x50
00000000001af9b8	ret
00000000001af9bc	b	0x1af9c8
00000000001af9c0	b	0x1af9c8
00000000001af9c4	b	0x1af9c8
00000000001af9c8	mov	x19, x0
00000000001af9cc	ldrsb	w8, [sp, #0x1f]
00000000001af9d0	tbz	w8, #0x1f, 0x1af9dc
00000000001af9d4	ldr	x0, [sp, #0x8]
00000000001af9d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001af9dc	mov	x0, x19
00000000001af9e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK9CDBracket8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000001ad444	stp	x22, x21, [sp, #-0x30]!
00000000001ad448	stp	x20, x19, [sp, #0x10]
00000000001ad44c	stp	x29, x30, [sp, #0x20]
00000000001ad450	add	x29, sp, #0x20
00000000001ad454	mov	x21, x2
00000000001ad458	mov	x22, x1
00000000001ad45c	mov	x20, x0
00000000001ad460	mov	w0, #0x1c0
00000000001ad464	bl	0x5759bc ; symbol stub for: __Znwm
00000000001ad468	mov	x19, x0
00000000001ad46c	ldr	w1, [x20, #0x2c]
00000000001ad470	bl	0x573430 ; symbol stub for: __ZN10CDXGraphicC1Ei
00000000001ad474	ldr	w9, [x20, #0x28]
00000000001ad478	ldr	w8, [x19, #0xf0]
00000000001ad47c	tbnz	w9, #0x1f, 0x1ad48c
00000000001ad480	orr	w8, w8, #0x8
00000000001ad484	str	w8, [x19, #0xf0]
00000000001ad488	strh	w9, [x19, #0x58]
00000000001ad48c	mov	w9, #0x6
00000000001ad490	str	w9, [x19, #0x138]
00000000001ad494	ldr	w9, [x20, #0xf0]
00000000001ad498	str	w9, [x19, #0x140]
00000000001ad49c	mov	w9, #0x3c
00000000001ad4a0	strh	w9, [x19, #0x15c]
00000000001ad4a4	add	x9, x20, #0x118
00000000001ad4a8	ldr	q0, [x9]
00000000001ad4ac	mov	x9, #0x40f0000000000000
00000000001ad4b0	dup.2d	v2, x9
00000000001ad4b4	fmul.2d	v0, v0, v2
00000000001ad4b8	fmov.2d	v3, #20.00000000
00000000001ad4bc	fdiv.2d	v0, v0, v3
00000000001ad4c0	fcvtzs.2d	v0, v0
00000000001ad4c4	xtn.2s	v1, v0
00000000001ad4c8	ldr	q0, [x20, #0x130]
00000000001ad4cc	fmul.2d	v0, v0, v2
00000000001ad4d0	fdiv.2d	v0, v0, v3
00000000001ad4d4	fcvtzs.2d	v0, v0
00000000001ad4d8	xtn.2s	v0, v0
00000000001ad4dc	orr	w8, w8, #0x4
00000000001ad4e0	str	w8, [x19, #0xf0]
00000000001ad4e4	zip1.2s	v2, v1, v0
00000000001ad4e8	shll.2d	v2, v2, #32
00000000001ad4ec	zip2.2s	v3, v1, v0
00000000001ad4f0	ushll.2d	v3, v3, #0x0
00000000001ad4f4	orr.16b	v2, v2, v3
00000000001ad4f8	stur	q2, [x19, #0x48]
00000000001ad4fc	ldr	d3, [x20, #0x128]
00000000001ad500	ldr	d2, [x20, #0x140]
00000000001ad504	fcmp	d3, #0.0
00000000001ad508	b.ne	0x1ad514
00000000001ad50c	fcmp	d2, #0.0
00000000001ad510	b.eq	0x1ad558
00000000001ad514	mov	x8, #0x40f0000000000000
00000000001ad518	fmov	d4, x8
00000000001ad51c	fmul	d3, d3, d4
00000000001ad520	fmov	d5, #20.00000000
00000000001ad524	fdiv	d3, d3, d5
00000000001ad528	fcvtzs	w8, d3
00000000001ad52c	add	x9, x19, #0x16c
00000000001ad530	str	d1, [x9, #0x10]
00000000001ad534	str	w8, [x19, #0x184]
00000000001ad538	mov	w8, #0x1
00000000001ad53c	strb	w8, [x19, #0x188]
00000000001ad540	fmul	d1, d2, d4
00000000001ad544	fdiv	d1, d1, d5
00000000001ad548	fcvtzs	w10, d1
00000000001ad54c	str	d0, [x9]
00000000001ad550	str	w10, [x19, #0x174]
00000000001ad554	strb	w8, [x19, #0x178]
00000000001ad558	mov	x0, x22
00000000001ad55c	mov	x1, x21
00000000001ad560	mov	x2, x20
00000000001ad564	mov	x3, x19
00000000001ad568	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
00000000001ad56c	ldr	d0, [x20, #0x148]
00000000001ad570	str	d0, [x19, #0x160]
00000000001ad574	ldr	w8, [x20, #0x150]
00000000001ad578	str	w8, [x19, #0x168]
00000000001ad57c	mov	x0, x19
00000000001ad580	ldp	x29, x30, [sp, #0x20]
00000000001ad584	ldp	x20, x19, [sp, #0x10]
00000000001ad588	ldp	x22, x21, [sp], #0x30
00000000001ad58c	ret
00000000001ad590	mov	x20, x0
00000000001ad594	ldr	x8, [x19]
00000000001ad598	ldr	x8, [x8, #0x48]
00000000001ad59c	mov	x0, x19
00000000001ad5a0	blr	x8
00000000001ad5a4	b	0x1ad5b4
00000000001ad5a8	mov	x20, x0
00000000001ad5ac	mov	x0, x19
00000000001ad5b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad5b4	mov	x0, x20
00000000001ad5b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN9CDBracket4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000001ad2ec	stp	x24, x23, [sp, #-0x40]!
00000000001ad2f0	stp	x22, x21, [sp, #0x10]
00000000001ad2f4	stp	x20, x19, [sp, #0x20]
00000000001ad2f8	stp	x29, x30, [sp, #0x30]
00000000001ad2fc	add	x29, sp, #0x30
00000000001ad300	mov	x20, x3
00000000001ad304	mov	x21, x2
00000000001ad308	mov	x22, x1
00000000001ad30c	mov	x19, x0
00000000001ad310	bl	__ZNK9CDBracket23PrepareChemistryChangedEv
00000000001ad314	ldr	x8, [x19]
00000000001ad318	ldr	x8, [x8, #0xb0]
00000000001ad31c	mov	x0, x19
00000000001ad320	blr	x8
00000000001ad324	mov	w0, #0x50
00000000001ad328	bl	0x5759bc ; symbol stub for: __Znwm
00000000001ad32c	mov	x23, x0
00000000001ad330	mov	x1, x19
00000000001ad334	mov	w2, #0xda
00000000001ad338	bl	__ZN15UndoMoveBracketC2EP9CDBracketi
00000000001ad33c	ldr	x8, [x19]
00000000001ad340	ldr	x8, [x8, #0x1c8]
00000000001ad344	mov	x0, x19
00000000001ad348	mov	x1, x23
00000000001ad34c	mov	w2, #0x1
00000000001ad350	blr	x8
00000000001ad354	cbz	w22, 0x1ad378
00000000001ad358	mov	x9, x21
00000000001ad35c	ldr	d0, [x9, #0x8]!
00000000001ad360	ldr	d1, [x19, #0x120]
00000000001ad364	fmov	d2, #2.00000000
00000000001ad368	fnmsub	d0, d0, d2, d1
00000000001ad36c	str	d0, [x19, #0x120]
00000000001ad370	add	x8, x19, #0x138
00000000001ad374	b	0x1ad394
00000000001ad378	ldr	d0, [x21]
00000000001ad37c	ldr	d1, [x19, #0x118]
00000000001ad380	fmov	d2, #2.00000000
00000000001ad384	fnmsub	d0, d0, d2, d1
00000000001ad388	str	d0, [x19, #0x118]
00000000001ad38c	add	x8, x19, #0x130
00000000001ad390	mov	x9, x21
00000000001ad394	ldr	d0, [x9]
00000000001ad398	ldr	d2, [x8]
00000000001ad39c	fmov	d1, #2.00000000
00000000001ad3a0	fnmsub	d0, d0, d1, d2
00000000001ad3a4	str	d0, [x8]
00000000001ad3a8	tbz	w20, #0x0, 0x1ad3d0
00000000001ad3ac	ldr	d0, [x21, #0x10]
00000000001ad3b0	ldr	d2, [x19, #0x128]
00000000001ad3b4	fnmsub	d0, d0, d1, d2
00000000001ad3b8	str	d0, [x19, #0x128]
00000000001ad3bc	ldr	d2, [x21, #0x10]
00000000001ad3c0	ldr	d3, [x19, #0x140]
00000000001ad3c4	fnmsub	d1, d2, d1, d3
00000000001ad3c8	str	d1, [x19, #0x140]
00000000001ad3cc	b	0x1ad3d8
00000000001ad3d0	ldr	d0, [x19, #0x128]
00000000001ad3d4	ldr	d1, [x19, #0x140]
00000000001ad3d8	add	x8, x19, #0x118
00000000001ad3dc	ldr	q2, [x19, #0x130]
00000000001ad3e0	str	d1, [x19, #0x128]
00000000001ad3e4	ldr	q1, [x8]
00000000001ad3e8	str	q2, [x8]
00000000001ad3ec	str	q1, [x19, #0x130]
00000000001ad3f0	str	d0, [x19, #0x140]
00000000001ad3f4	ldr	x8, [x19]
00000000001ad3f8	ldr	x8, [x8, #0x348]
00000000001ad3fc	mov	x0, x19
00000000001ad400	blr	x8
00000000001ad404	mov	x0, x19
00000000001ad408	mov	x1, x22
00000000001ad40c	mov	x2, x21
00000000001ad410	mov	x3, x20
00000000001ad414	bl	__ZN8CDObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
00000000001ad418	mov	x0, x19
00000000001ad41c	ldp	x29, x30, [sp, #0x30]
00000000001ad420	ldp	x20, x19, [sp, #0x20]
00000000001ad424	ldp	x22, x21, [sp, #0x10]
00000000001ad428	ldp	x24, x23, [sp], #0x40
00000000001ad42c	b	__ZNK9CDBracket23PrepareChemistryChangedEv
00000000001ad430	mov	x19, x0
00000000001ad434	mov	x0, x23
00000000001ad438	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ad43c	mov	x0, x19
00000000001ad440	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::HandleUsageAndOverrideInfo() const`

- **符号原名**：`__ZNK9CDBracket26HandleUsageAndOverrideInfoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000001ae9f0	sub	sp, sp, #0x50
00000000001ae9f4	stp	x22, x21, [sp, #0x20]
00000000001ae9f8	stp	x20, x19, [sp, #0x30]
00000000001ae9fc	stp	x29, x30, [sp, #0x40]
00000000001aea00	add	x29, sp, #0x40
00000000001aea04	mov	x19, x0
00000000001aea08	ldr	x0, [x0, #0x1d0]
00000000001aea0c	add	x20, x19, #0x158
00000000001aea10	mov	x1, x20
00000000001aea14	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001aea18	cbz	w0, 0x1aea58
00000000001aea1c	ldr	x21, [x19, #0x1d0]
00000000001aea20	adrp	x1, 1135 ; 0x61d000
00000000001aea24	add	x1, x1, #0xac ; literal pool for: "bracketusage"
00000000001aea28	add	x0, sp, #0x8
00000000001aea2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001aea30	add	x2, sp, #0x8
00000000001aea34	mov	x0, x19
00000000001aea38	mov	x1, x21
00000000001aea3c	mov	x3, x20
00000000001aea40	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
00000000001aea44	str	x0, [x19, #0x1d0]
00000000001aea48	ldrsb	w8, [sp, #0x1f]
00000000001aea4c	tbz	w8, #0x1f, 0x1aea58
00000000001aea50	ldr	x0, [sp, #0x8]
00000000001aea54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aea58	ldr	x0, [x19, #0x1d8]
00000000001aea5c	add	x20, x19, #0x170
00000000001aea60	mov	x1, x20
00000000001aea64	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001aea68	cbz	w0, 0x1aeaa8
00000000001aea6c	ldr	x21, [x19, #0x1d8]
00000000001aea70	adrp	x1, 1135 ; 0x61d000
00000000001aea74	add	x1, x1, #0xb9 ; literal pool for: "molecularWeightOverride"
00000000001aea78	add	x0, sp, #0x8
00000000001aea7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001aea80	add	x2, sp, #0x8
00000000001aea84	mov	x0, x19
00000000001aea88	mov	x1, x21
00000000001aea8c	mov	x3, x20
00000000001aea90	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
00000000001aea94	str	x0, [x19, #0x1d8]
00000000001aea98	ldrsb	w8, [sp, #0x1f]
00000000001aea9c	tbz	w8, #0x1f, 0x1aeaa8
00000000001aeaa0	ldr	x0, [sp, #0x8]
00000000001aeaa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aeaa8	ldr	x0, [x19, #0x1e0]
00000000001aeaac	add	x20, x19, #0x188
00000000001aeab0	mov	x1, x20
00000000001aeab4	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001aeab8	cbz	w0, 0x1aeaf8
00000000001aeabc	ldr	x21, [x19, #0x1e0]
00000000001aeac0	adrp	x1, 1135 ; 0x61d000
00000000001aeac4	add	x1, x1, #0xd1 ; literal pool for: "parameterizedBracketLabel"
00000000001aeac8	add	x0, sp, #0x8
00000000001aeacc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001aead0	add	x2, sp, #0x8
00000000001aead4	mov	x0, x19
00000000001aead8	mov	x1, x21
00000000001aeadc	mov	x3, x20
00000000001aeae0	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
00000000001aeae4	str	x0, [x19, #0x1e0]
00000000001aeae8	ldrsb	w8, [sp, #0x1f]
00000000001aeaec	tbz	w8, #0x1f, 0x1aeaf8
00000000001aeaf0	ldr	x0, [sp, #0x8]
00000000001aeaf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aeaf8	mov	x0, x19
00000000001aeafc	bl	__ZNK9CDBracket26UpdateUsageTagVisibilitiesEv
00000000001aeb00	ldp	x29, x30, [sp, #0x40]
00000000001aeb04	ldp	x20, x19, [sp, #0x30]
00000000001aeb08	ldp	x22, x21, [sp, #0x20]
00000000001aeb0c	add	sp, sp, #0x50
00000000001aeb10	ret
00000000001aeb14	b	0x1aeb1c
00000000001aeb18	b	0x1aeb1c
00000000001aeb1c	mov	x19, x0
00000000001aeb20	ldrsb	w8, [sp, #0x1f]
00000000001aeb24	tbz	w8, #0x1f, 0x1aeb30
00000000001aeb28	ldr	x0, [sp, #0x8]
00000000001aeb2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aeb30	mov	x0, x19
00000000001aeb34	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::DrawBracket(CwPortBase&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK9CDBracket11DrawBracketER10CwPortBaseRKN2cs15PointTemplate3DIdEES6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
00000000001acea4	sub	sp, sp, #0x60
00000000001acea8	stp	d9, d8, [sp, #0x20]
00000000001aceac	stp	x22, x21, [sp, #0x30]
00000000001aceb0	stp	x20, x19, [sp, #0x40]
00000000001aceb4	stp	x29, x30, [sp, #0x50]
00000000001aceb8	add	x29, sp, #0x50
00000000001acebc	mov	x21, x3
00000000001acec0	mov	x20, x2
00000000001acec4	mov	x19, x1
00000000001acec8	mov	x22, x0
00000000001acecc	bl	__ZNK9CDBracket9GetLengthEv
00000000001aced0	fmov	d1, #8.00000000
00000000001aced4	fadd	d8, d0, d1
00000000001aced8	mov	w0, #0x4c
00000000001acedc	bl	__Z18IsFeatureAvailable7Feature
00000000001acee0	cmp	w0, #0x0
00000000001acee4	mov	x8, #0x3fb0000000000000
00000000001acee8	fmov	d0, x8
00000000001aceec	adrp	x8, 995 ; 0x58f000
00000000001acef0	ldr	d1, [x8, #0x798]
00000000001acef4	fcsel	d0, d1, d0, ne
00000000001acef8	fmul	d8, d8, d0
00000000001acefc	str	xzr, [sp, #0x10]
00000000001acf00	mov	x0, x22
00000000001acf04	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001acf08	ldp	d1, d2, [x20]
00000000001acf0c	ldp	d3, d4, [x21]
00000000001acf10	fsub	d1, d1, d3
00000000001acf14	fsub	d2, d2, d4
00000000001acf18	mov	x0, x19
00000000001acf1c	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000001acf20	ldr	q0, [x20]
00000000001acf24	ldr	q1, [x21]
00000000001acf28	fsub.2d	v1, v1, v0
00000000001acf2c	ext.16b	v1, v1, v1, #0x8
00000000001acf30	fsub.2d	v2, v0, v1
00000000001acf34	fadd.2d	v0, v0, v1
00000000001acf38	mov.d	v2[1], v0[1]
00000000001acf3c	str	q2, [sp]
00000000001acf40	mov	x0, sp
00000000001acf44	mov	x1, x20
00000000001acf48	fmov	d0, d8
00000000001acf4c	bl	__ZN2cs12FixedScale2DINS_15PointTemplate3DIdEEdEEvPT_RKS3_T0_
00000000001acf50	ldp	d0, d1, [sp]
00000000001acf54	ldr	x8, [x19]
00000000001acf58	ldr	x8, [x8, #0x258]
00000000001acf5c	mov	x0, x19
00000000001acf60	blr	x8
00000000001acf64	ldp	d0, d1, [x20]
00000000001acf68	ldr	x8, [x19]
00000000001acf6c	ldr	x8, [x8, #0x268]
00000000001acf70	mov	x0, x19
00000000001acf74	blr	x8
00000000001acf78	ldp	d0, d1, [x21]
00000000001acf7c	ldr	x8, [x19]
00000000001acf80	ldr	x8, [x8, #0x268]
00000000001acf84	mov	x0, x19
00000000001acf88	blr	x8
00000000001acf8c	ldp	d0, d1, [x21]
00000000001acf90	ldp	d2, d3, [sp]
00000000001acf94	fadd	d0, d0, d2
00000000001acf98	ldp	d2, d4, [x20]
00000000001acf9c	fsub	d0, d0, d2
00000000001acfa0	fadd	d1, d1, d3
00000000001acfa4	fsub	d1, d1, d4
00000000001acfa8	ldr	x8, [x19]
00000000001acfac	ldr	x8, [x8, #0x268]
00000000001acfb0	mov	x0, x19
00000000001acfb4	blr	x8
00000000001acfb8	ldp	x29, x30, [sp, #0x50]
00000000001acfbc	ldp	x20, x19, [sp, #0x40]
00000000001acfc0	ldp	x22, x21, [sp, #0x30]
00000000001acfc4	ldp	d9, d8, [sp, #0x20]
00000000001acfc8	add	sp, sp, #0x60
00000000001acfcc	ret
```

### `CDBracket::SetStartAndEnd(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN9CDBracket14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000001a9b30	stp	x24, x23, [sp, #-0x40]!
00000000001a9b34	stp	x22, x21, [sp, #0x10]
00000000001a9b38	stp	x20, x19, [sp, #0x20]
00000000001a9b3c	stp	x29, x30, [sp, #0x30]
00000000001a9b40	add	x29, sp, #0x30
00000000001a9b44	mov	x20, x2
00000000001a9b48	mov	x21, x1
00000000001a9b4c	mov	x19, x0
00000000001a9b50	ldr	d0, [x1]
00000000001a9b54	ldr	d1, [x0, #0x118]
00000000001a9b58	fcmp	d0, d1
00000000001a9b5c	b.ne	0x1a9bb0
00000000001a9b60	ldr	d0, [x21, #0x8]
00000000001a9b64	ldr	d1, [x19, #0x120]
00000000001a9b68	fcmp	d0, d1
00000000001a9b6c	b.ne	0x1a9bb0
00000000001a9b70	ldr	d0, [x21, #0x10]
00000000001a9b74	ldr	d1, [x19, #0x128]
00000000001a9b78	fcmp	d0, d1
00000000001a9b7c	b.ne	0x1a9bb0
00000000001a9b80	ldr	d0, [x20]
00000000001a9b84	ldr	d1, [x19, #0x130]
00000000001a9b88	fcmp	d0, d1
00000000001a9b8c	b.ne	0x1a9bb0
00000000001a9b90	ldr	d0, [x20, #0x8]
00000000001a9b94	ldr	d1, [x19, #0x138]
00000000001a9b98	fcmp	d0, d1
00000000001a9b9c	b.ne	0x1a9bb0
00000000001a9ba0	ldr	d0, [x20, #0x10]
00000000001a9ba4	ldr	d1, [x19, #0x140]
00000000001a9ba8	fcmp	d0, d1
00000000001a9bac	b.eq	0x1a9c2c
00000000001a9bb0	mov	w0, #0x50
00000000001a9bb4	bl	0x5759bc ; symbol stub for: __Znwm
00000000001a9bb8	mov	x22, x0
00000000001a9bbc	mov	x1, x19
00000000001a9bc0	mov	w2, #0xcb
00000000001a9bc4	bl	__ZN15UndoMoveBracketC2EP9CDBracketi
00000000001a9bc8	add	x23, x19, #0x118
00000000001a9bcc	ldr	x8, [x19]
00000000001a9bd0	ldr	x8, [x8, #0x1c8]
00000000001a9bd4	mov	x0, x19
00000000001a9bd8	mov	x1, x22
00000000001a9bdc	mov	w2, #0x1
00000000001a9be0	blr	x8
00000000001a9be4	ldr	q0, [x21]
00000000001a9be8	str	q0, [x23]
00000000001a9bec	ldr	d0, [x21, #0x10]
00000000001a9bf0	str	d0, [x19, #0x128]
00000000001a9bf4	ldr	q0, [x20]
00000000001a9bf8	str	q0, [x19, #0x130]
00000000001a9bfc	ldr	d0, [x20, #0x10]
00000000001a9c00	str	d0, [x19, #0x140]
00000000001a9c04	ldr	x8, [x19]
00000000001a9c08	ldr	x8, [x8, #0xb0]
00000000001a9c0c	mov	x0, x19
00000000001a9c10	blr	x8
00000000001a9c14	mov	x0, x19
00000000001a9c18	ldp	x29, x30, [sp, #0x30]
00000000001a9c1c	ldp	x20, x19, [sp, #0x20]
00000000001a9c20	ldp	x22, x21, [sp, #0x10]
00000000001a9c24	ldp	x24, x23, [sp], #0x40
00000000001a9c28	b	__ZNK9CDBracket23PrepareChemistryChangedEv
00000000001a9c2c	ldp	x29, x30, [sp, #0x30]
00000000001a9c30	ldp	x20, x19, [sp, #0x20]
00000000001a9c34	ldp	x22, x21, [sp, #0x10]
00000000001a9c38	ldp	x24, x23, [sp], #0x40
00000000001a9c3c	ret
00000000001a9c40	mov	x19, x0
00000000001a9c44	mov	x0, x22
00000000001a9c48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001a9c4c	mov	x0, x19
00000000001a9c50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::SetPolymerRepeatPattern(CDXPolymerRepeatPattern, bool)`

- **符号原名**：`__ZN9CDBracket23SetPolymerRepeatPatternE23CDXPolymerRepeatPatternb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001ab358	sub	sp, sp, #0x50
00000000001ab35c	stp	x22, x21, [sp, #0x20]
00000000001ab360	stp	x20, x19, [sp, #0x30]
00000000001ab364	stp	x29, x30, [sp, #0x40]
00000000001ab368	add	x29, sp, #0x40
00000000001ab36c	ldr	w8, [x0, #0x14c]
00000000001ab370	cmp	w8, w1
00000000001ab374	b.eq	0x1ab434
00000000001ab378	mov	x21, x2
00000000001ab37c	mov	x20, x1
00000000001ab380	mov	x19, x0
00000000001ab384	mov	w0, #0x30
00000000001ab388	bl	0x5759bc ; symbol stub for: __Znwm
00000000001ab38c	mov	x22, x0
00000000001ab390	mov	x1, x19
00000000001ab394	bl	__ZN21UndoBracketPropertiesC2EP9CDBracket
00000000001ab398	ldr	x8, [x19]
00000000001ab39c	ldr	x8, [x8, #0x1c8]
00000000001ab3a0	mov	x0, x19
00000000001ab3a4	mov	x1, x22
00000000001ab3a8	mov	w2, #0x1
00000000001ab3ac	blr	x8
00000000001ab3b0	ldr	x8, [x19]
00000000001ab3b4	ldr	x8, [x8, #0x1c0]
00000000001ab3b8	mov	x0, x19
00000000001ab3bc	blr	x8
00000000001ab3c0	cbz	w21, 0x1ab400
00000000001ab3c4	adrp	x1, 1138 ; 0x61d000
00000000001ab3c8	add	x1, x1, #0x92 ; literal pool for: "polymerrepeat"
00000000001ab3cc	add	x0, sp, #0x8
00000000001ab3d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ab3d4	ldr	x8, [x19]
00000000001ab3d8	ldr	x8, [x8, #0x150]
00000000001ab3dc	add	x1, sp, #0x8
00000000001ab3e0	mov	x0, x19
00000000001ab3e4	mov	x2, #0x0
00000000001ab3e8	mov	w3, #0x0
00000000001ab3ec	blr	x8
00000000001ab3f0	ldrsb	w8, [sp, #0x1f]
00000000001ab3f4	tbz	w8, #0x1f, 0x1ab400
00000000001ab3f8	ldr	x0, [sp, #0x8]
00000000001ab3fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ab400	str	w20, [x19, #0x14c]
00000000001ab404	ldr	x8, [x19]
00000000001ab408	ldr	x8, [x8, #0x348]
00000000001ab40c	mov	x0, x19
00000000001ab410	blr	x8
00000000001ab414	ldr	x8, [x19]
00000000001ab418	ldr	x8, [x8, #0xb0]
00000000001ab41c	mov	x0, x19
00000000001ab420	blr	x8
00000000001ab424	ldr	x8, [x19]
00000000001ab428	ldr	x8, [x8, #0x1c0]
00000000001ab42c	mov	x0, x19
00000000001ab430	blr	x8
00000000001ab434	ldp	x29, x30, [sp, #0x40]
00000000001ab438	ldp	x20, x19, [sp, #0x30]
00000000001ab43c	ldp	x22, x21, [sp, #0x20]
00000000001ab440	add	sp, sp, #0x50
00000000001ab444	ret
00000000001ab448	mov	x19, x0
00000000001ab44c	ldrsb	w8, [sp, #0x1f]
00000000001ab450	tbz	w8, #0x1f, 0x1ab468
00000000001ab454	ldr	x0, [sp, #0x8]
00000000001ab458	b	0x1ab464
00000000001ab45c	mov	x19, x0
00000000001ab460	mov	x0, x22
00000000001ab464	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ab468	mov	x0, x19
00000000001ab46c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::SetPolymerFlipType(CDXPolymerFlipType, bool)`

- **符号原名**：`__ZN9CDBracket18SetPolymerFlipTypeE18CDXPolymerFlipTypeb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001ab470	sub	sp, sp, #0x50
00000000001ab474	stp	x22, x21, [sp, #0x20]
00000000001ab478	stp	x20, x19, [sp, #0x30]
00000000001ab47c	stp	x29, x30, [sp, #0x40]
00000000001ab480	add	x29, sp, #0x40
00000000001ab484	ldr	w8, [x0, #0x150]
00000000001ab488	cmp	w8, w1
00000000001ab48c	b.eq	0x1ab54c
00000000001ab490	mov	x21, x2
00000000001ab494	mov	x20, x1
00000000001ab498	mov	x19, x0
00000000001ab49c	mov	w0, #0x30
00000000001ab4a0	bl	0x5759bc ; symbol stub for: __Znwm
00000000001ab4a4	mov	x22, x0
00000000001ab4a8	mov	x1, x19
00000000001ab4ac	bl	__ZN21UndoBracketPropertiesC2EP9CDBracket
00000000001ab4b0	ldr	x8, [x19]
00000000001ab4b4	ldr	x8, [x8, #0x1c8]
00000000001ab4b8	mov	x0, x19
00000000001ab4bc	mov	x1, x22
00000000001ab4c0	mov	w2, #0x1
00000000001ab4c4	blr	x8
00000000001ab4c8	ldr	x8, [x19]
00000000001ab4cc	ldr	x8, [x8, #0x1c0]
00000000001ab4d0	mov	x0, x19
00000000001ab4d4	blr	x8
00000000001ab4d8	cbz	w21, 0x1ab518
00000000001ab4dc	adrp	x1, 1138 ; 0x61d000
00000000001ab4e0	add	x1, x1, #0xa0 ; literal pool for: "polymerflip"
00000000001ab4e4	add	x0, sp, #0x8
00000000001ab4e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ab4ec	ldr	x8, [x19]
00000000001ab4f0	ldr	x8, [x8, #0x150]
00000000001ab4f4	add	x1, sp, #0x8
00000000001ab4f8	mov	x0, x19
00000000001ab4fc	mov	x2, #0x0
00000000001ab500	mov	w3, #0x0
00000000001ab504	blr	x8
00000000001ab508	ldrsb	w8, [sp, #0x1f]
00000000001ab50c	tbz	w8, #0x1f, 0x1ab518
00000000001ab510	ldr	x0, [sp, #0x8]
00000000001ab514	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ab518	str	w20, [x19, #0x150]
00000000001ab51c	ldr	x8, [x19]
00000000001ab520	ldr	x8, [x8, #0x348]
00000000001ab524	mov	x0, x19
00000000001ab528	blr	x8
00000000001ab52c	ldr	x8, [x19]
00000000001ab530	ldr	x8, [x8, #0xb0]
00000000001ab534	mov	x0, x19
00000000001ab538	blr	x8
00000000001ab53c	ldr	x8, [x19]
00000000001ab540	ldr	x8, [x8, #0x1c0]
00000000001ab544	mov	x0, x19
00000000001ab548	blr	x8
00000000001ab54c	ldp	x29, x30, [sp, #0x40]
00000000001ab550	ldp	x20, x19, [sp, #0x30]
00000000001ab554	ldp	x22, x21, [sp, #0x20]
00000000001ab558	add	sp, sp, #0x50
00000000001ab55c	ret
00000000001ab560	mov	x19, x0
00000000001ab564	ldrsb	w8, [sp, #0x1f]
00000000001ab568	tbz	w8, #0x1f, 0x1ab580
00000000001ab56c	ldr	x0, [sp, #0x8]
00000000001ab570	b	0x1ab57c
00000000001ab574	mov	x19, x0
00000000001ab578	mov	x0, x22
00000000001ab57c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ab580	mov	x0, x19
00000000001ab584	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::DrawParen(CwPortBase&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK9CDBracket9DrawParenER10CwPortBaseRKN2cs15PointTemplate3DIdEES6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001acfd8	sub	sp, sp, #0x70
00000000001acfdc	stp	d11, d10, [sp, #0x20]
00000000001acfe0	stp	d9, d8, [sp, #0x30]
00000000001acfe4	stp	x22, x21, [sp, #0x40]
00000000001acfe8	stp	x20, x19, [sp, #0x50]
00000000001acfec	stp	x29, x30, [sp, #0x60]
00000000001acff0	add	x29, sp, #0x60
00000000001acff4	mov	x20, x3
00000000001acff8	mov	x21, x2
00000000001acffc	mov	x19, x1
00000000001ad000	mov	x22, x0
00000000001ad004	bl	__ZNK9CDBracket9GetLengthEv
00000000001ad008	fmov	d8, d0
00000000001ad00c	mov	x0, x22
00000000001ad010	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001ad014	movi	d1, #0000000000000000
00000000001ad018	fmov	d2, #1.00000000
00000000001ad01c	mov	x0, x19
00000000001ad020	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000001ad024	ldp	d0, d1, [x20]
00000000001ad028	ldp	d2, d3, [x21]
00000000001ad02c	fsub	d9, d0, d2
00000000001ad030	fsub	d10, d1, d3
00000000001ad034	bl	__ZN12_GLOBAL__N_124GetPiOver3RotationMatrixEv
00000000001ad038	adrp	x8, 1315 ; 0x6d0000
00000000001ad03c	add	x8, x8, #0x850
00000000001ad040	ldp	d0, d1, [x8, #0x10]
00000000001ad044	fmul	d0, d10, d0
00000000001ad048	ldp	d2, d3, [x8]
00000000001ad04c	fmadd	d0, d2, d9, d0
00000000001ad050	ldp	d2, d4, [x8, #0x20]
00000000001ad054	fadd	d0, d2, d0
00000000001ad058	fmul	d1, d10, d1
00000000001ad05c	fmadd	d1, d3, d9, d1
00000000001ad060	fadd	d1, d4, d1
00000000001ad064	ldp	d2, d3, [x21]
00000000001ad068	fadd	d4, d0, d2
00000000001ad06c	fadd	d0, d3, d1
00000000001ad070	fsub	d1, d4, d8
00000000001ad074	fsub	d5, d0, d8
00000000001ad078	stp	d5, d1, [sp]
00000000001ad07c	fadd	d1, d8, d4
00000000001ad080	fadd	d5, d8, d0
00000000001ad084	stp	d5, d1, [sp, #0x10]
00000000001ad088	fsub	d0, d3, d0
00000000001ad08c	fsub	d1, d2, d4
00000000001ad090	bl	0x575b54 ; symbol stub for: _atan2
00000000001ad094	adrp	x8, 987 ; 0x588000
00000000001ad098	ldr	d1, [x8, #0x580]
00000000001ad09c	fmul	d0, d0, d1
00000000001ad0a0	adrp	x8, 989 ; 0x58a000
00000000001ad0a4	ldr	d1, [x8, #0xa90]
00000000001ad0a8	fdiv	d0, d0, d1
00000000001ad0ac	fmov	d1, #0.50000000
00000000001ad0b0	fadd	d0, d0, d1
00000000001ad0b4	fcvtzs	w8, d0
00000000001ad0b8	ldr	x9, [x19]
00000000001ad0bc	ldr	x9, [x9, #0x250]
00000000001ad0c0	sxth	w2, w8
00000000001ad0c4	mov	x1, sp
00000000001ad0c8	mov	x0, x19
00000000001ad0cc	mov	w3, #0x3c
00000000001ad0d0	blr	x9
00000000001ad0d4	ldp	x29, x30, [sp, #0x60]
00000000001ad0d8	ldp	x20, x19, [sp, #0x50]
00000000001ad0dc	ldp	x22, x21, [sp, #0x40]
00000000001ad0e0	ldp	d9, d8, [sp, #0x30]
00000000001ad0e4	ldp	d11, d10, [sp, #0x20]
00000000001ad0e8	add	sp, sp, #0x70
00000000001ad0ec	ret
```

### `CDBracket::HandleRepeatInfo() const`

- **符号原名**：`__ZNK9CDBracket16HandleRepeatInfoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001adb88	sub	sp, sp, #0x50
00000000001adb8c	stp	x22, x21, [sp, #0x20]
00000000001adb90	stp	x20, x19, [sp, #0x30]
00000000001adb94	stp	x29, x30, [sp, #0x40]
00000000001adb98	add	x29, sp, #0x40
00000000001adb9c	mov	x19, x0
00000000001adba0	ldrsb	w8, [x0, #0x1b7]
00000000001adba4	tbnz	w8, #0x1f, 0x1adbb4
00000000001adba8	strb	wzr, [x19, #0x1a0]
00000000001adbac	strb	wzr, [x19, #0x1b7]
00000000001adbb0	b	0x1adbc0
00000000001adbb4	ldr	x8, [x19, #0x1a0]
00000000001adbb8	strb	wzr, [x8]
00000000001adbbc	str	xzr, [x19, #0x1a8]
00000000001adbc0	adrp	x1, 1136 ; 0x61d000
00000000001adbc4	add	x1, x1, #0x92 ; literal pool for: "polymerrepeat"
00000000001adbc8	add	x0, sp, #0x8
00000000001adbcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001adbd0	add	x1, sp, #0x8
00000000001adbd4	mov	x0, x19
00000000001adbd8	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001adbdc	add	x20, x19, #0x1a0
00000000001adbe0	str	x0, [x19, #0x1e8]
00000000001adbe4	ldrsb	w8, [sp, #0x1f]
00000000001adbe8	tbz	w8, #0x1f, 0x1adbf4
00000000001adbec	ldr	x0, [sp, #0x8]
00000000001adbf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001adbf4	mov	w0, #0x23
00000000001adbf8	bl	__Z18IsFeatureAvailable7Feature
00000000001adbfc	cbz	w0, 0x1adc20
00000000001adc00	ldrsw	x8, [x19, #0x14c]
00000000001adc04	cmp	w8, #0x3
00000000001adc08	b.hs	0x1adc20
00000000001adc0c	adrp	x9, 1246 ; 0x68b000
00000000001adc10	add	x9, x9, #0x1e8
00000000001adc14	ldr	x1, [x9, x8, lsl #3]
00000000001adc18	mov	x0, x20
00000000001adc1c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001adc20	ldr	x0, [x19, #0x1e8]
00000000001adc24	mov	x1, x20
00000000001adc28	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001adc2c	cbz	w0, 0x1adc6c
00000000001adc30	ldr	x21, [x19, #0x1e8]
00000000001adc34	adrp	x1, 1136 ; 0x61d000
00000000001adc38	add	x1, x1, #0x92 ; literal pool for: "polymerrepeat"
00000000001adc3c	add	x0, sp, #0x8
00000000001adc40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001adc44	add	x2, sp, #0x8
00000000001adc48	mov	x0, x19
00000000001adc4c	mov	x1, x21
00000000001adc50	mov	x3, x20
00000000001adc54	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
00000000001adc58	str	x0, [x19, #0x1e8]
00000000001adc5c	ldrsb	w8, [sp, #0x1f]
00000000001adc60	tbz	w8, #0x1f, 0x1adc6c
00000000001adc64	ldr	x0, [sp, #0x8]
00000000001adc68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001adc6c	ldp	x29, x30, [sp, #0x40]
00000000001adc70	ldp	x20, x19, [sp, #0x30]
00000000001adc74	ldp	x22, x21, [sp, #0x20]
00000000001adc78	add	sp, sp, #0x50
00000000001adc7c	ret
00000000001adc80	b	0x1adc84
00000000001adc84	mov	x19, x0
00000000001adc88	ldrsb	w8, [sp, #0x1f]
00000000001adc8c	tbz	w8, #0x1f, 0x1adc98
00000000001adc90	ldr	x0, [sp, #0x8]
00000000001adc94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001adc98	mov	x0, x19
00000000001adc9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::HandleFlipInfo() const`

- **符号原名**：`__ZNK9CDBracket14HandleFlipInfoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001adca0	sub	sp, sp, #0x50
00000000001adca4	stp	x22, x21, [sp, #0x20]
00000000001adca8	stp	x20, x19, [sp, #0x30]
00000000001adcac	stp	x29, x30, [sp, #0x40]
00000000001adcb0	add	x29, sp, #0x40
00000000001adcb4	mov	x19, x0
00000000001adcb8	ldrsb	w8, [x0, #0x1cf]
00000000001adcbc	tbnz	w8, #0x1f, 0x1adccc
00000000001adcc0	strb	wzr, [x19, #0x1b8]
00000000001adcc4	strb	wzr, [x19, #0x1cf]
00000000001adcc8	b	0x1adcd8
00000000001adccc	ldr	x8, [x19, #0x1b8]
00000000001adcd0	strb	wzr, [x8]
00000000001adcd4	str	xzr, [x19, #0x1c0]
00000000001adcd8	adrp	x1, 1136 ; 0x61d000
00000000001adcdc	add	x1, x1, #0xa0 ; literal pool for: "polymerflip"
00000000001adce0	add	x0, sp, #0x8
00000000001adce4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001adce8	add	x1, sp, #0x8
00000000001adcec	mov	x0, x19
00000000001adcf0	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001adcf4	add	x20, x19, #0x1b8
00000000001adcf8	str	x0, [x19, #0x1f0]
00000000001adcfc	ldrsb	w8, [sp, #0x1f]
00000000001add00	tbz	w8, #0x1f, 0x1add0c
00000000001add04	ldr	x0, [sp, #0x8]
00000000001add08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001add0c	mov	w0, #0x23
00000000001add10	bl	__Z18IsFeatureAvailable7Feature
00000000001add14	cbz	w0, 0x1add38
00000000001add18	ldrsw	x8, [x19, #0x150]
00000000001add1c	cmp	w8, #0x3
00000000001add20	b.hs	0x1add38
00000000001add24	adrp	x9, 1246 ; 0x68b000
00000000001add28	add	x9, x9, #0x200
00000000001add2c	ldr	x1, [x9, x8, lsl #3]
00000000001add30	mov	x0, x20
00000000001add34	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001add38	ldr	x0, [x19, #0x1f0]
00000000001add3c	mov	x1, x20
00000000001add40	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001add44	cbz	w0, 0x1add84
00000000001add48	ldr	x21, [x19, #0x1f0]
00000000001add4c	adrp	x1, 1136 ; 0x61d000
00000000001add50	add	x1, x1, #0xa0 ; literal pool for: "polymerflip"
00000000001add54	add	x0, sp, #0x8
00000000001add58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001add5c	add	x2, sp, #0x8
00000000001add60	mov	x0, x19
00000000001add64	mov	x1, x21
00000000001add68	mov	x3, x20
00000000001add6c	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
00000000001add70	str	x0, [x19, #0x1f0]
00000000001add74	ldrsb	w8, [sp, #0x1f]
00000000001add78	tbz	w8, #0x1f, 0x1add84
00000000001add7c	ldr	x0, [sp, #0x8]
00000000001add80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001add84	ldp	x29, x30, [sp, #0x40]
00000000001add88	ldp	x20, x19, [sp, #0x30]
00000000001add8c	ldp	x22, x21, [sp, #0x20]
00000000001add90	add	sp, sp, #0x50
00000000001add94	ret
00000000001add98	b	0x1add9c
00000000001add9c	mov	x19, x0
00000000001adda0	ldrsb	w8, [sp, #0x1f]
00000000001adda4	tbz	w8, #0x1f, 0x1addb0
00000000001adda8	ldr	x0, [sp, #0x8]
00000000001addac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001addb0	mov	x0, x19
00000000001addb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::GetMolecularWeightOverrideString() const`

- **符号原名**：`__ZNK9CDBracket32GetMolecularWeightOverrideStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000001aee24	stp	x20, x19, [sp, #-0x20]!
00000000001aee28	stp	x29, x30, [sp, #0x10]
00000000001aee2c	add	x29, sp, #0x10
00000000001aee30	mov	x19, x8
00000000001aee34	ldrb	w8, [x0, #0x154]
00000000001aee38	cbz	w8, 0x1aee60
00000000001aee3c	mov	x20, x0
00000000001aee40	ldr	x0, [x0, #0x1d8]
00000000001aee44	cbz	x0, 0x1aee60
00000000001aee48	ldrb	w8, [x0, #0x3c]
00000000001aee4c	cbz	w8, 0x1aee60
00000000001aee50	ldr	x8, [x0]
00000000001aee54	ldr	x8, [x8, #0x358]
00000000001aee58	blr	x8
00000000001aee5c	tbz	w0, #0x0, 0x1aee74
00000000001aee60	stp	xzr, xzr, [x19]
00000000001aee64	str	xzr, [x19, #0x10]
00000000001aee68	ldp	x29, x30, [sp, #0x10]
00000000001aee6c	ldp	x20, x19, [sp], #0x20
00000000001aee70	ret
00000000001aee74	ldr	x8, [x20, #0x1d8]
00000000001aee78	ldrsb	w9, [x8, #0x107]
00000000001aee7c	tbnz	w9, #0x1f, 0x1aeed8
00000000001aee80	add	x8, x8, #0xf0
00000000001aee84	cmp	w9, #0xe
00000000001aee88	b.ne	0x1aeec4
00000000001aee8c	ldr	x9, [x8]
00000000001aee90	mov	x10, #0x6e45
00000000001aee94	movk	x10, #0x6574, lsl #16
00000000001aee98	movk	x10, #0x2072, lsl #32
00000000001aee9c	movk	x10, #0x774d, lsl #48
00000000001aeea0	eor	x9, x9, x10
00000000001aeea4	ldur	x10, [x8, #0x6]
00000000001aeea8	mov	x11, #0x774d
00000000001aeeac	movk	x11, #0x6f20, lsl #16
00000000001aeeb0	movk	x11, #0x2072, lsl #32
00000000001aeeb4	movk	x11, #0x6e4d, lsl #48
00000000001aeeb8	eor	x10, x10, x11
00000000001aeebc	orr	x9, x9, x10
00000000001aeec0	cbz	x9, 0x1aee60
00000000001aeec4	ldr	q0, [x8]
00000000001aeec8	ldr	x8, [x8, #0x10]
00000000001aeecc	str	x8, [x19, #0x10]
00000000001aeed0	str	q0, [x19]
00000000001aeed4	b	0x1aee68
00000000001aeed8	ldp	x1, x2, [x8, #0xf0]
00000000001aeedc	cmp	x2, #0xe
00000000001aeee0	b.ne	0x1aef1c
00000000001aeee4	ldr	x8, [x1]
00000000001aeee8	mov	x9, #0x6e45
00000000001aeeec	movk	x9, #0x6574, lsl #16
00000000001aeef0	movk	x9, #0x2072, lsl #32
00000000001aeef4	movk	x9, #0x774d, lsl #48
00000000001aeef8	eor	x8, x8, x9
00000000001aeefc	ldur	x9, [x1, #0x6]
00000000001aef00	mov	x10, #0x774d
00000000001aef04	movk	x10, #0x6f20, lsl #16
00000000001aef08	movk	x10, #0x2072, lsl #32
00000000001aef0c	movk	x10, #0x6e4d, lsl #48
00000000001aef10	eor	x9, x9, x10
00000000001aef14	orr	x8, x8, x9
00000000001aef18	cbz	x8, 0x1aee60
00000000001aef1c	mov	x0, x19
00000000001aef20	ldp	x29, x30, [sp, #0x10]
00000000001aef24	ldp	x20, x19, [sp], #0x20
00000000001aef28	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `CDBracket::CheckBracketTagValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDBracket20CheckBracketTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000001b01e8	sub	sp, sp, #0x70
00000000001b01ec	stp	x22, x21, [sp, #0x40]
00000000001b01f0	stp	x20, x19, [sp, #0x50]
00000000001b01f4	stp	x29, x30, [sp, #0x60]
00000000001b01f8	add	x29, sp, #0x60
00000000001b01fc	mov	x20, x1
00000000001b0200	mov	x19, x0
00000000001b0204	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b0208	cbz	x0, 0x1b02b4
00000000001b020c	mov	x21, x0
00000000001b0210	ldrsb	w8, [x0, #0x107]
00000000001b0214	tbnz	w8, #0x1f, 0x1b0230
00000000001b0218	add	x8, x21, #0xf0
00000000001b021c	ldr	q0, [x8]
00000000001b0220	str	q0, [sp, #0x20]
00000000001b0224	ldr	x8, [x8, #0x10]
00000000001b0228	str	x8, [sp, #0x30]
00000000001b022c	b	0x1b023c
00000000001b0230	ldp	x1, x2, [x21, #0xf0]
00000000001b0234	add	x0, sp, #0x20
00000000001b0238	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001b023c	ldrb	w8, [sp, #0x37]
00000000001b0240	sxtb	w9, w8
00000000001b0244	ldr	x10, [sp, #0x28]
00000000001b0248	cmp	w9, #0x0
00000000001b024c	csel	x9, x10, x8, lt
00000000001b0250	ldr	x8, [x19]
00000000001b0254	cbz	x9, 0x1b0294
00000000001b0258	ldr	x8, [x8, #0xb8]
00000000001b025c	mov	x0, x19
00000000001b0260	blr	x8
00000000001b0264	ldr	x8, [x19]
00000000001b0268	ldr	x9, [x8, #0x180]
00000000001b026c	mov	x8, sp
00000000001b0270	add	x2, sp, #0x20
00000000001b0274	mov	x0, x19
00000000001b0278	mov	x1, x20
00000000001b027c	blr	x9
00000000001b0280	ldrsb	w8, [sp, #0x1f]
00000000001b0284	tbz	w8, #0x1f, 0x1b02a4
00000000001b0288	ldr	x0, [sp, #0x8]
00000000001b028c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b0290	b	0x1b02a4
00000000001b0294	ldr	x8, [x8, #0x158]
00000000001b0298	mov	x0, x19
00000000001b029c	mov	x1, x21
00000000001b02a0	blr	x8
00000000001b02a4	ldrsb	w8, [sp, #0x37]
00000000001b02a8	tbz	w8, #0x1f, 0x1b02b4
00000000001b02ac	ldr	x0, [sp, #0x20]
00000000001b02b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b02b4	ldp	x29, x30, [sp, #0x60]
00000000001b02b8	ldp	x20, x19, [sp, #0x50]
00000000001b02bc	ldp	x22, x21, [sp, #0x40]
00000000001b02c0	add	sp, sp, #0x70
00000000001b02c4	ret
00000000001b02c8	mov	x19, x0
00000000001b02cc	ldrsb	w8, [sp, #0x37]
00000000001b02d0	tbz	w8, #0x1f, 0x1b02dc
00000000001b02d4	ldr	x0, [sp, #0x20]
00000000001b02d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b02dc	mov	x0, x19
00000000001b02e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::GetEnumerationRange() const`

- **符号原名**：`__ZNK9CDBracket19GetEnumerationRangeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000001b034c	sub	sp, sp, #0x40
00000000001b0350	stp	x20, x19, [sp, #0x20]
00000000001b0354	stp	x29, x30, [sp, #0x30]
00000000001b0358	add	x29, sp, #0x30
00000000001b035c	mov	x19, x0
00000000001b0360	ldr	w8, [x0, #0x148]
00000000001b0364	cmp	w8, #0x3
00000000001b0368	b.ne	0x1b039c
00000000001b036c	adrp	x1, 1133 ; 0x61d000
00000000001b0370	add	x1, x1, #0xac ; literal pool for: "bracketusage"
00000000001b0374	add	x0, sp, #0x8
00000000001b0378	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b037c	add	x1, sp, #0x8
00000000001b0380	mov	x0, x19
00000000001b0384	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b0388	mov	x19, x0
00000000001b038c	ldrsb	w8, [sp, #0x1f]
00000000001b0390	tbnz	w8, #0x1f, 0x1b03e4
00000000001b0394	cbnz	x19, 0x1b03f0
00000000001b0398	b	0x1b0404
00000000001b039c	ldrb	w8, [x19, #0x154]
00000000001b03a0	cbz	w8, 0x1b0404
00000000001b03a4	mov	x0, x19
00000000001b03a8	bl	__ZNK9CDBracket31GetMolecularWeightOverrideValueEv
00000000001b03ac	fcmp	d0, #0.0
00000000001b03b0	b.ne	0x1b0404
00000000001b03b4	add	x8, sp, #0x8
00000000001b03b8	mov	x0, x19
00000000001b03bc	bl	__ZNK9CDBracket42GetMolecularWeightOverrideRangeLabelStringEv
00000000001b03c0	add	x0, sp, #0x8
00000000001b03c4	bl	__ZN12_GLOBAL__N_121ParseEnumerationRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b03c8	mov	x19, x0
00000000001b03cc	mov	x20, x1
00000000001b03d0	ldrsb	w8, [sp, #0x1f]
00000000001b03d4	tbz	w8, #0x1f, 0x1b040c
00000000001b03d8	ldr	x0, [sp, #0x8]
00000000001b03dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b03e0	b	0x1b040c
00000000001b03e4	ldr	x0, [sp, #0x8]
00000000001b03e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b03ec	cbz	x19, 0x1b0404
00000000001b03f0	add	x0, x19, #0xf0
00000000001b03f4	bl	__ZN12_GLOBAL__N_121ParseEnumerationRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001b03f8	mov	x19, x0
00000000001b03fc	mov	x20, x1
00000000001b0400	b	0x1b040c
00000000001b0404	mov	x19, #-0x1
00000000001b0408	mov	x20, #-0x1
00000000001b040c	mov	x0, x19
00000000001b0410	mov	x1, x20
00000000001b0414	ldp	x29, x30, [sp, #0x30]
00000000001b0418	ldp	x20, x19, [sp, #0x20]
00000000001b041c	add	sp, sp, #0x40
00000000001b0420	ret
00000000001b0424	b	0x1b0428
00000000001b0428	mov	x19, x0
00000000001b042c	ldrsb	w8, [sp, #0x1f]
00000000001b0430	tbz	w8, #0x1f, 0x1b043c
00000000001b0434	ldr	x0, [sp, #0x8]
00000000001b0438	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001b043c	mov	x0, x19
00000000001b0440	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK9CDBracket15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000001aaa14	sub	sp, sp, #0x70
00000000001aaa18	stp	x22, x21, [sp, #0x40]
00000000001aaa1c	stp	x20, x19, [sp, #0x50]
00000000001aaa20	stp	x29, x30, [sp, #0x60]
00000000001aaa24	add	x29, sp, #0x60
00000000001aaa28	mov	x19, x1
00000000001aaa2c	mov	x20, x0
00000000001aaa30	ldr	x8, [x0]
00000000001aaa34	ldr	x8, [x8, #0x70]
00000000001aaa38	blr	x8
00000000001aaa3c	cmp	w0, #0x1
00000000001aaa40	b.ne	0x1aaa58
00000000001aaa44	ldr	d0, [x20, #0x130]
00000000001aaa48	str	d0, [sp, #0x28]
00000000001aaa4c	add	x8, x20, #0x138
00000000001aaa50	add	x9, x20, #0x140
00000000001aaa54	b	0x1aaa68
00000000001aaa58	ldr	d0, [x20, #0x118]
00000000001aaa5c	str	d0, [sp, #0x28]
00000000001aaa60	add	x8, x20, #0x120
00000000001aaa64	add	x9, x20, #0x128
00000000001aaa68	ldr	d0, [x9]
00000000001aaa6c	ldr	d1, [x8]
00000000001aaa70	stp	d1, d0, [sp, #0x30]
00000000001aaa74	ldr	x8, [x19]
00000000001aaa78	ldr	x9, [x8, #0x28]
00000000001aaa7c	add	x8, sp, #0x8
00000000001aaa80	add	x1, sp, #0x28
00000000001aaa84	movi	d0, #0000000000000000
00000000001aaa88	mov	x0, x19
00000000001aaa8c	blr	x9
00000000001aaa90	ldr	x8, [x20]
00000000001aaa94	ldr	x8, [x8, #0x70]
00000000001aaa98	mov	x0, x20
00000000001aaa9c	blr	x8
00000000001aaaa0	sub	w8, w0, #0x1
00000000001aaaa4	cmn	w8, #0x3
00000000001aaaa8	b.hi	0x1aaad4
00000000001aaaac	mov	x21, x0
00000000001aaab0	add	x1, x20, #0x118
00000000001aaab4	ldr	x8, [x19]
00000000001aaab8	ldr	x9, [x8, #0x28]
00000000001aaabc	add	x8, sp, #0x8
00000000001aaac0	movi	d0, #0000000000000000
00000000001aaac4	mov	x0, x19
00000000001aaac8	blr	x9
00000000001aaacc	cmp	w21, #0x1
00000000001aaad0	b.eq	0x1aaaf0
00000000001aaad4	add	x1, x20, #0x130
00000000001aaad8	ldr	x8, [x19]
00000000001aaadc	ldr	x9, [x8, #0x28]
00000000001aaae0	add	x8, sp, #0x8
00000000001aaae4	movi	d0, #0000000000000000
00000000001aaae8	mov	x0, x19
00000000001aaaec	blr	x9
00000000001aaaf0	ldp	x29, x30, [sp, #0x60]
00000000001aaaf4	ldp	x20, x19, [sp, #0x50]
00000000001aaaf8	ldp	x22, x21, [sp, #0x40]
00000000001aaafc	add	sp, sp, #0x70
00000000001aab00	ret
```

### `CDBracket::GetPairedBracket() const`

- **符号原名**：`__ZNK9CDBracket16GetPairedBracketEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000001aebbc	sub	sp, sp, #0x60
00000000001aebc0	stp	x24, x23, [sp, #0x20]
00000000001aebc4	stp	x22, x21, [sp, #0x30]
00000000001aebc8	stp	x20, x19, [sp, #0x40]
00000000001aebcc	stp	x29, x30, [sp, #0x50]
00000000001aebd0	add	x29, sp, #0x50
00000000001aebd4	mov	x19, x0
00000000001aebd8	ldr	x8, [x0, #0x70]
00000000001aebdc	add	x0, x8, #0x518
00000000001aebe0	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000001aebe4	cbz	x0, 0x1aec8c
00000000001aebe8	mov	x20, x0
00000000001aebec	ldp	x22, x8, [x0, #0x8]
00000000001aebf0	cmp	x22, x8
00000000001aebf4	b.eq	0x1aec8c
00000000001aebf8	ldr	x9, [x22]
00000000001aebfc	ldr	x10, [x9, #0x30]
00000000001aec00	cmp	x10, x19
00000000001aec04	b.ne	0x1aec70
00000000001aec08	stp	xzr, xzr, [sp, #0x8]
00000000001aec0c	str	xzr, [sp, #0x18]
00000000001aec10	ldp	x1, x2, [x9, #0xf0]
00000000001aec14	sub	x8, x2, x1
00000000001aec18	asr	x3, x8, #3
00000000001aec1c	add	x0, sp, #0x8
00000000001aec20	bl	__ZNSt3__16vectorIP13ParsedBracketNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000001aec24	ldp	x0, x8, [sp, #0x8]
00000000001aec28	mov	x9, x0
00000000001aec2c	cmp	x0, x8
00000000001aec30	b.eq	0x1aec58
00000000001aec34	ldr	x10, [x9]
00000000001aec38	ldr	x10, [x10, #0x30]
00000000001aec3c	cmp	x10, x19
00000000001aec40	cset	w23, eq
00000000001aec44	b.ne	0x1aec80
00000000001aec48	add	x9, x9, #0x8
00000000001aec4c	cmp	x9, x8
00000000001aec50	b.ne	0x1aec34
00000000001aec54	b	0x1aec5c
00000000001aec58	mov	w23, #0x1
00000000001aec5c	cbz	x0, 0x1aec68
00000000001aec60	str	x0, [sp, #0x10]
00000000001aec64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001aec68	cbz	w23, 0x1aec90
00000000001aec6c	ldr	x8, [x20, #0x10]
00000000001aec70	add	x22, x22, #0x8
00000000001aec74	cmp	x22, x8
00000000001aec78	b.ne	0x1aebf8
00000000001aec7c	b	0x1aec8c
00000000001aec80	mov	x21, x10
00000000001aec84	cbnz	x0, 0x1aec60
00000000001aec88	b	0x1aec68
00000000001aec8c	mov	x21, #0x0
00000000001aec90	mov	x0, x21
00000000001aec94	ldp	x29, x30, [sp, #0x50]
00000000001aec98	ldp	x20, x19, [sp, #0x40]
00000000001aec9c	ldp	x22, x21, [sp, #0x30]
00000000001aeca0	ldp	x24, x23, [sp, #0x20]
00000000001aeca4	add	sp, sp, #0x60
00000000001aeca8	ret
```

### `CDBracket::DrawChildHighlightForObject(ObjectHighlighterBase const&, CDObject&) const`

- **符号原名**：`__ZNK9CDBracket27DrawChildHighlightForObjectERK21ObjectHighlighterBaseR8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000001aabc8	sub	sp, sp, #0x50
00000000001aabcc	stp	x22, x21, [sp, #0x20]
00000000001aabd0	stp	x20, x19, [sp, #0x30]
00000000001aabd4	stp	x29, x30, [sp, #0x40]
00000000001aabd8	add	x29, sp, #0x40
00000000001aabdc	mov	x19, x2
00000000001aabe0	mov	x20, x1
00000000001aabe4	mov	x22, x0
00000000001aabe8	ldr	x8, [x2]
00000000001aabec	ldr	x8, [x8, #0x70]
00000000001aabf0	mov	x0, x2
00000000001aabf4	blr	x8
00000000001aabf8	mov	x21, x0
00000000001aabfc	mov	x8, sp
00000000001aac00	add	x8, x8, #0x8
00000000001aac04	mov	w9, #0x1
00000000001aac08	strb	w9, [sp, #0x18]
00000000001aac0c	stp	xzr, xzr, [sp, #0x8]
00000000001aac10	str	x8, [sp]
00000000001aac14	ldr	x8, [x19]
00000000001aac18	ldr	x8, [x8, #0x78]
00000000001aac1c	mov	x1, sp
00000000001aac20	mov	x0, x19
00000000001aac24	blr	x8
00000000001aac28	ldr	x1, [sp, #0x8]
00000000001aac2c	mov	x0, sp
00000000001aac30	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001aac34	mov	x0, x22
00000000001aac38	mov	x1, x20
00000000001aac3c	mov	x2, x19
00000000001aac40	bl	__ZNK8CDObject27DrawChildHighlightForObjectERK21ObjectHighlighterBaseRS_
00000000001aac44	mov	x0, sp
00000000001aac48	mov	x1, x21
00000000001aac4c	bl	__ZN8SubIndexC2Ei
00000000001aac50	ldr	x8, [x19]
00000000001aac54	ldr	x8, [x8, #0x78]
00000000001aac58	mov	x1, sp
00000000001aac5c	mov	x0, x19
00000000001aac60	blr	x8
00000000001aac64	ldr	x1, [sp, #0x8]
00000000001aac68	mov	x0, sp
00000000001aac6c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001aac70	ldp	x29, x30, [sp, #0x40]
00000000001aac74	ldp	x20, x19, [sp, #0x30]
00000000001aac78	ldp	x22, x21, [sp, #0x20]
00000000001aac7c	add	sp, sp, #0x50
00000000001aac80	ret
00000000001aac84	b	0x1aac88
00000000001aac88	mov	x19, x0
00000000001aac8c	ldr	x1, [sp, #0x8]
00000000001aac90	mov	x0, sp
00000000001aac94	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001aac98	mov	x0, x19
00000000001aac9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBracket::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK9CDBracket11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000001ad0f0	sub	sp, sp, #0x30
00000000001ad0f4	stp	x20, x19, [sp, #0x10]
00000000001ad0f8	stp	x29, x30, [sp, #0x20]
00000000001ad0fc	add	x29, sp, #0x20
00000000001ad100	ldrb	w8, [x0, #0x3c]
00000000001ad104	cbz	w8, 0x1ad1b8
00000000001ad108	mov	x19, x1
00000000001ad10c	mov	x20, x0
00000000001ad110	ldr	x8, [x0]
00000000001ad114	ldr	x9, [x8, #0x308]
00000000001ad118	mov	x8, sp
00000000001ad11c	blr	x9
00000000001ad120	ldrb	w2, [x20, #0x3b]
00000000001ad124	mov	x1, sp
00000000001ad128	mov	x0, x19
00000000001ad12c	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
00000000001ad130	mov	x0, x20
00000000001ad134	bl	__ZNK8CDObject14GetPropLineWidEv
00000000001ad138	movi	d1, #0000000000000000
00000000001ad13c	fmov	d2, #1.00000000
00000000001ad140	mov	x0, x19
00000000001ad144	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000001ad148	ldr	x8, [x20]
00000000001ad14c	ldr	x8, [x8, #0xb8]
00000000001ad150	mov	x0, x20
00000000001ad154	blr	x8
00000000001ad158	ldr	w8, [x20, #0xf0]
00000000001ad15c	cmp	w8, #0x3
00000000001ad160	b.eq	0x1ad18c
00000000001ad164	cmp	w8, #0x5
00000000001ad168	b.eq	0x1ad1a4
00000000001ad16c	cmp	w8, #0x4
00000000001ad170	b.ne	0x1ad1b8
00000000001ad174	add	x2, x20, #0x118
00000000001ad178	add	x3, x20, #0x130
00000000001ad17c	mov	x0, x20
00000000001ad180	mov	x1, x19
00000000001ad184	bl	__ZNK9CDBracket9DrawBraceER10CwPortBaseRKN2cs15PointTemplate3DIdEES6_
00000000001ad188	b	0x1ad1b8
00000000001ad18c	add	x2, x20, #0x118
00000000001ad190	add	x3, x20, #0x130
00000000001ad194	mov	x0, x20
00000000001ad198	mov	x1, x19
00000000001ad19c	bl	__ZNK9CDBracket11DrawBracketER10CwPortBaseRKN2cs15PointTemplate3DIdEES6_
00000000001ad1a0	b	0x1ad1b8
00000000001ad1a4	add	x2, x20, #0x118
00000000001ad1a8	add	x3, x20, #0x130
00000000001ad1ac	mov	x0, x20
00000000001ad1b0	mov	x1, x19
00000000001ad1b4	bl	__ZNK9CDBracket9DrawParenER10CwPortBaseRKN2cs15PointTemplate3DIdEES6_
00000000001ad1b8	ldp	x29, x30, [sp, #0x20]
00000000001ad1bc	ldp	x20, x19, [sp, #0x10]
00000000001ad1c0	add	sp, sp, #0x30
00000000001ad1c4	ret
```

### `CDBracket::GetMolecularWeightOverrideRangeLabelString() const`

- **符号原名**：`__ZNK9CDBracket42GetMolecularWeightOverrideRangeLabelStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000001aefdc	stp	x22, x21, [sp, #-0x30]!
00000000001aefe0	stp	x20, x19, [sp, #0x10]
00000000001aefe4	stp	x29, x30, [sp, #0x20]
00000000001aefe8	add	x29, sp, #0x20
00000000001aefec	mov	x20, x0
00000000001aeff0	mov	x19, x8
00000000001aeff4	ldr	x0, [x0, #0x1e0]
00000000001aeff8	cbz	x0, 0x1af014
00000000001aeffc	ldrb	w8, [x0, #0x3c]
00000000001af000	cbz	w8, 0x1af014
00000000001af004	ldr	x8, [x0]
00000000001af008	ldr	x8, [x8, #0x358]
00000000001af00c	blr	x8
00000000001af010	tbz	w0, #0x0, 0x1af02c
00000000001af014	stp	xzr, xzr, [x19]
00000000001af018	str	xzr, [x19, #0x10]
00000000001af01c	ldp	x29, x30, [sp, #0x20]
00000000001af020	ldp	x20, x19, [sp, #0x10]
00000000001af024	ldp	x22, x21, [sp], #0x30
00000000001af028	ret
00000000001af02c	ldr	x8, [x20, #0x1e0]
00000000001af030	ldrsb	w9, [x8, #0x107]
00000000001af034	tbnz	w9, #0x1f, 0x1af070
00000000001af038	add	x20, x8, #0xf0
00000000001af03c	cmp	w9, #0x25
00000000001af040	b.ne	0x1af05c
00000000001af044	adrp	x1, 1134 ; 0x61d000
00000000001af048	add	x1, x1, #0x1cc ; literal pool for: "Enter a label, repeat count, or range"
00000000001af04c	mov	x0, x20
00000000001af050	mov	w2, #0x25
00000000001af054	bl	0x575e84 ; symbol stub for: _memcmp
00000000001af058	cbz	w0, 0x1af014
00000000001af05c	ldr	q0, [x20]
00000000001af060	ldr	x8, [x20, #0x10]
00000000001af064	str	x8, [x19, #0x10]
00000000001af068	str	q0, [x19]
00000000001af06c	b	0x1af01c
00000000001af070	ldp	x21, x20, [x8, #0xf0]
00000000001af074	cmp	x20, #0x25
00000000001af078	b.ne	0x1af094
00000000001af07c	adrp	x1, 1134 ; 0x61d000
00000000001af080	add	x1, x1, #0x1cc ; literal pool for: "Enter a label, repeat count, or range"
00000000001af084	mov	x0, x21
00000000001af088	mov	w2, #0x25
00000000001af08c	bl	0x575e84 ; symbol stub for: _memcmp
00000000001af090	cbz	w0, 0x1af014
00000000001af094	mov	x0, x19
00000000001af098	mov	x1, x21
00000000001af09c	mov	x2, x20
00000000001af0a0	ldp	x29, x30, [sp, #0x20]
00000000001af0a4	ldp	x20, x19, [sp, #0x10]
00000000001af0a8	ldp	x22, x21, [sp], #0x30
00000000001af0ac	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

