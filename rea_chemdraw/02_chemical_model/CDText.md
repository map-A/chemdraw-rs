# 类反汇编规范：`CDText`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：114

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDText::CanFlip() const` | 2 | Trivial/Inline |
| `CDText::CanDistort() const` | 2 | Trivial/Inline |
| `CDText::GetPos() const` | 5 | Medium |
| `CDText::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDText::IsAltGroup() const` | 2 | Trivial/Inline |
| `CDText::IsSequence() const` | 2 | Trivial/Inline |
| `CDText::IsRLogic() const` | 2 | Trivial/Inline |
| `CDText::IsCrossReference() const` | 2 | Trivial/Inline |
| `CDText::SetEditable(bool const&)` | 3 | Trivial/Inline |
| `CDText::SaveResizeUndo(int)` | 1 | Trivial/Inline |
| `CDText::UpdateOnMove(CdSelection const&)` | 144 | Complex |
| `CDText::SetTitlePosition(cs::PointTemplate3D<double> const&)` | 82 | Complex |
| `CDText::SetTitleDefaults(cs::PointTemplate3D<double> const&)` | 101 | Complex |
| `CDText::SetLabelDefaultsButNotAtom(CDAtom const*)` | 165 | Complex |
| `CDText::SetLabelDefaults(CDAtom*)` | 86 | Complex |
| `CDText::ValidSetting(CDXDatumID) const` | 33 | Complex |
| `CDText::GetDrawSetting(CDXDatumID) const` | 102 | Complex |
| `CDText::SetDrawSetting(CDXDatumID, CDVariant const&)` | 194 | Complex |
| `CDText::AdjustAttachments(int, int, int)` | 85 | Complex |
| `CDText::AdjustTextLength(int, int, int)` | 165 | Complex |
| `CDText::TryToConvertToAtom()` | 61 | Complex |
| `CDText::Invalidate() const` | 23 | Medium |
| `CDText::GetTitleDrawer() const` | 27 | Medium |
| `CDText::SetTextBounds(cs::RectTemplate<double> const&) const` | 4 | Trivial/Inline |
| `CDText::WillDraw() const` | 28 | Medium |
| `CDText::IsPlaceholder() const` | 2 | Trivial/Inline |
| `CDText::SetJust(char)` | 41 | Complex |
| `CDText::SetStyles(std::__1::vector<CaptionStyleElement, std::__1::allocator<CaptionStyleElement>> const&)` | 27 | Medium |
| `CDText::SetText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 257 | Complex |
| `CDText::ClearParser()` | 60 | Complex |
| `CDText::SetText(StyledCaptionText const&)` | 45 | Complex |
| `CDText::SetParser(LabelParser*)` | 13 | Medium |
| `CDText::SwapParser(LabelParser**)` | 5 | Medium |
| `CDText::IsParseable() const` | 43 | Complex |
| `CDText::IsChargeOrRadical() const` | 90 | Complex |
| `CDText::Delete()` | 115 | Complex |
| `CDText::GetChemicalProperty() const` | 54 | Complex |
| `CDText::CreateUndoDeleteObject()` | 24 | Medium |
| `CDText::RemoveTitleFromPage()` | 102 | Complex |
| `CDText::OffsetTitle(double, double)` | 88 | Complex |
| `CDText::SetRawPosition(cs::PointTemplate3D<double> const&) const` | 16 | Medium |
| `CDText::GetRasterImage() const` | 14 | Medium |
| `CDText::TransformBounds(cs::MatrixTemplate2D<double> const&)` | 42 | Complex |
| `CDText::SetLineStarts(std::__1::vector<unsigned short, std::__1::allocator<unsigned short>> const&)` | 34 | Complex |
| `CDText::ResetLineStarts()` | 26 | Medium |
| `CDText::SetLineStarts(int, unsigned short const*)` | 37 | Complex |
| `CDText::GetMaxHeight() const` | 9 | Medium |
| `CDText::~CDText()` | 68 | Complex |
| `CDText::~CDText()` | 1 | Trivial/Inline |
| `CDText::~CDText()` | 5 | Medium |
| `CDText::CDText(Page*)` | 64 | Complex |
| `CDText::Init()` | 43 | Complex |
| `CDText::CDText(Page*)` | 1 | Trivial/Inline |
| `CDText::CDText(Page*, CDText const*, bool)` | 196 | Complex |
| `CDText::CDText(Page*, CDText const*, bool)` | 1 | Trivial/Inline |
| `CDText::HasBits() const` | 8 | Medium |
| `CDText::GetOwnBounds() const` | 53 | Complex |
| `CDText::HasValidBounds() const` | 14 | Medium |
| `CDText::IsSelected() const` | 12 | Medium |
| `CDText::UndoByObject(UndoCommand*, bool)` | 8 | Medium |
| `CDText::SetPos(cs::PointTemplate3D<double> const&)` | 55 | Complex |
| `CDText::InsertStyle(CaptionStyleElement const&, unsigned char)` | 185 | Complex |
| `CDText::ResizeOneCaption(cs::MatrixTemplate2D<double> const&, cs::MatrixTemplate2D<double> const*)` | 537 | Complex |
| `CDText::GetLineHeight() const` | 11 | Medium |
| `CDText::SetLineHeight(int)` | 36 | Complex |
| `CDText::GetColor() const` | 7 | Medium |
| `CDText::GetSelectedColorSet() const` | 30 | Medium |
| `CDText::SetColor(CDColor const&)` | 37 | Complex |
| `CDText::ChemistryChanged()` | 17 | Medium |
| `CDText::DrawNonGraphic(CwPortBase&) const` | 30 | Medium |
| `CDText::DrawTitle(CwPortBase&, bool) const` | 14 | Medium |
| `CDText::Validate() const` | 37 | Complex |
| `CDText::WillDrawWithNonGraphic() const` | 25 | Medium |
| `CDText::SetPaletteTool() const` | 8 | Medium |
| `CDText::ColorByElement()` | 634 | Complex |
| `CDText::GetCharRect(int) const` | 33 | Complex |
| `CDText::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDText::CanBeInFragment() const` | 14 | Medium |
| `CDText::HighlightObject(ObjectHighlighterBase const&) const` | 121 | Complex |
| `CDText::HighlightError(ObjectHighlighterBase const&) const` | 29 | Medium |
| `CDText::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 23 | Medium |
| `CDText::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 64 | Complex |
| `CDText::ShouldHighlightErrorImpl(AnalysisError const&) const` | 38 | Complex |
| `CDText::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 187 | Complex |
| `CDText::Transform(cs::MatrixTemplate2D<double> const&)` | 254 | Complex |
| `CDText::SetAtom(CDAtom*)` | 21 | Medium |
| `CDText::Select()` | 321 | Complex |
| `CDText::Near(cs::PointTemplate3D<double> const&) const` | 138 | Complex |
| `CDText::GetDescription() const` | 98 | Complex |
| `CDText::GetMenuTextId() const` | 6 | Medium |
| `CDText::GetDefaultLabelStyle() const` | 38 | Complex |
| `CDText::IsLegalTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 5 | Medium |
| `CDText::GetHashString() const` | 98 | Complex |
| `CDText::GetDrawStyles() const` | 73 | Complex |
| `CDText::IsContractedLabel() const` | 16 | Medium |
| `CDText::ApplyFontStyleSettings(DocSettings const&)` | 154 | Complex |
| `CDText::ApplySettings(DocSettings const&)` | 471 | Complex |
| `CDText::GetMonomerTemplate() const` | 39 | Complex |
| `CDText::GetBasisAtom() const` | 38 | Complex |
| `CDText::SubscribeToMonomerTemplateRemovedBroadcaster() const` | 78 | Complex |
| `CDText::SetMonomerTemplate(boost::shared_ptr<cceMonomerTemplate const>)` | 68 | Complex |
| `CDText::WriteCDX(CdSelection const&, int&) const` | 56 | Complex |
| `CDText::MakePlaceholderWithWidth(double)` | 71 | Complex |
| `CDText::ClearPlaceholder()` | 7 | Medium |
| `CDText::GetPlaceholderWidth() const` | 62 | Complex |
| `CDText::GetGrowDirection() const` | 2 | Trivial/Inline |
| `CDText::SetGrowDirection(CDText::GrowDirection)` | 2 | Trivial/Inline |
| `CDText::IsObjectTag() const` | 2 | Trivial/Inline |
| `CDText::IsEditable() const` | 2 | Trivial/Inline |
| `CDText::GetCodePointLength() const` | 22 | Medium |
| `CDText::IsCarbonLabel() const` | 72 | Complex |
| `CDText::IsMultiAttached() const` | 35 | Complex |
| `CDText::ContractLabel(CDObjectSet<CDObject>*, bool)` | 1512 | Complex |
| `CDText::ExpandContractedLabel(bool)` | 1641 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDText::ExpandContractedLabel(bool)`

- **符号原名**：`__ZN6CDText21ExpandContractedLabelEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1641 行

```asm
00000000004cd964	stp	d11, d10, [sp, #-0x80]!
00000000004cd968	stp	d9, d8, [sp, #0x10]
00000000004cd96c	stp	x28, x27, [sp, #0x20]
00000000004cd970	stp	x26, x25, [sp, #0x30]
00000000004cd974	stp	x24, x23, [sp, #0x40]
00000000004cd978	stp	x22, x21, [sp, #0x50]
00000000004cd97c	stp	x20, x19, [sp, #0x60]
00000000004cd980	stp	x29, x30, [sp, #0x70]
00000000004cd984	add	x29, sp, #0x70
00000000004cd988	sub	sp, sp, #0x4a0
00000000004cd98c	ldr	x22, [x0, #0x190]
00000000004cd990	cbz	x22, 0x4cd9fc
00000000004cd994	mov	x19, x1
00000000004cd998	mov	x21, x0
00000000004cd99c	ldr	x0, [x0, #0x1b0]
00000000004cd9a0	bl	__ZN11LabelParser19GetContractedParserEv
00000000004cd9a4	cbz	x0, 0x4cda04
00000000004cd9a8	str	x0, [sp, #0x88]
00000000004cd9ac	mov	x0, x22
00000000004cd9b0	bl	__ZNK6CDAtom10IsTerminusEv
00000000004cd9b4	mov	x20, x0
00000000004cd9b8	mov	x0, x22
00000000004cd9bc	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
00000000004cd9c0	mov	x25, x0
00000000004cd9c4	ldr	w24, [x22, #0x138]
00000000004cd9c8	mov	x0, x22
00000000004cd9cc	bl	__ZNK6CDAtom13IsChemMonomerEv
00000000004cd9d0	mov	x23, x0
00000000004cd9d4	mov	x0, x22
00000000004cd9d8	bl	__ZNK6CDAtom9IsResidueEv
00000000004cd9dc	str	w0, [sp, #0x74]
00000000004cd9e0	ldr	x8, [x22, #0xf8]
00000000004cd9e4	cbz	x8, 0x4cda0c
00000000004cd9e8	ldrb	w8, [x8, #0x1c3]
00000000004cd9ec	cmp	w8, #0x0
00000000004cd9f0	cset	w8, ne
00000000004cd9f4	str	w8, [sp, #0x54]
00000000004cd9f8	b	0x4cda10
00000000004cd9fc	mov	w19, #0xff80
00000000004cda00	b	0x4cf090
00000000004cda04	mov	w19, #0xffce
00000000004cda08	b	0x4cf090
00000000004cda0c	str	wzr, [sp, #0x54]
00000000004cda10	ldr	w8, [sp, #0x74]
00000000004cda14	orr	w8, w20, w8
00000000004cda18	orr	w8, w8, w25
00000000004cda1c	tbnz	w8, #0x0, 0x4cda40
00000000004cda20	mov	x0, x22
00000000004cda24	bl	__ZNK6CDAtom21GetBondToAdjacentHeadEv
00000000004cda28	cbnz	x0, 0x4cda38
00000000004cda2c	mov	x0, x22
00000000004cda30	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
00000000004cda34	cbz	x0, 0x4cee2c
00000000004cda38	mov	w8, #0x1
00000000004cda3c	str	w8, [sp, #0x74]
00000000004cda40	str	w19, [sp, #0x58]
00000000004cda44	mov	x0, x21
00000000004cda48	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000004cda4c	tbnz	w0, #0x0, 0x4cda58
00000000004cda50	mov	x0, x21
00000000004cda54	bl	__ZN6CDText11ClearParserEv
00000000004cda58	ldr	x19, [x21, #0x70]
00000000004cda5c	mov	x0, x22
00000000004cda60	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004cda64	ldp	x9, x8, [x0]
00000000004cda68	sub	x8, x8, x9
00000000004cda6c	cmp	x8, #0x9
00000000004cda70	str	w20, [sp, #0x2c]
00000000004cda74	b.lo	0x4cda90
00000000004cda78	ldr	x0, [x22, #0x30]
00000000004cda7c	cbz	x0, 0x4cda90
00000000004cda80	ldr	x8, [x0]
00000000004cda84	ldr	x9, [x8, #0x1d0]
00000000004cda88	add	x8, sp, #0xa8
00000000004cda8c	b	0x4cdaa0
00000000004cda90	ldr	x8, [x21]
00000000004cda94	ldr	x9, [x8, #0x1d0]
00000000004cda98	add	x8, sp, #0xa8
00000000004cda9c	mov	x0, x21
00000000004cdaa0	blr	x9
00000000004cdaa4	add	x1, sp, #0xa8
00000000004cdaa8	mov	x0, x19
00000000004cdaac	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000004cdab0	sub	x8, x29, #0x90
00000000004cdab4	add	x27, x8, #0x8
00000000004cdab8	stp	xzr, xzr, [x29, #-0x88]
00000000004cdabc	stur	x27, [x29, #-0x90]
00000000004cdac0	ldr	x8, [sp, #0x88]
00000000004cdac4	ldr	x1, [x8, #0x48]
00000000004cdac8	add	x2, x8, #0x50
00000000004cdacc	sub	x20, x29, #0xa8
00000000004cdad0	add	x8, sp, #0xa8
00000000004cdad4	sub	x0, x29, #0xa8
00000000004cdad8	sub	x3, x29, #0x90
00000000004cdadc	mov	x4, x27
00000000004cdae0	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_20__map_const_iteratorINS_21__tree_const_iteratorINS_12__value_typeIP6CDAtomP6CDBondEEPNS_11__tree_nodeISB_PvEElEEEESH_NS_15insert_iteratorINS_3mapIS8_SA_6CDlessNS_9allocatorINS_4pairIKS8_SA_EEEEEEEEEENSM_IT_T1_EESS_T0_ST_
00000000004cdae4	str	w23, [sp, #0x24]
00000000004cdae8	adrp	x9, 575 ; 0x70c000
00000000004cdaec	add	x9, x9, #0x768
00000000004cdaf0	ldrh	w8, [x9]
00000000004cdaf4	add	w8, w8, #0x1
00000000004cdaf8	strh	w8, [x9]
00000000004cdafc	add	x8, x20, #0x8
00000000004cdb00	stp	xzr, xzr, [x29, #-0xa0]
00000000004cdb04	str	x8, [sp, #0x80]
00000000004cdb08	stur	x8, [x29, #-0xa8]
00000000004cdb0c	mov	x0, x22
00000000004cdb10	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004cdb14	ldr	x20, [x0]
00000000004cdb18	mov	x0, x22
00000000004cdb1c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004cdb20	ldr	x23, [x0, #0x8]
00000000004cdb24	ldur	x8, [x29, #-0xa8]
00000000004cdb28	sub	x9, x29, #0xa8
00000000004cdb2c	stp	x9, x8, [sp, #0xa8]
00000000004cdb30	cmp	x20, x23
00000000004cdb34	b.eq	0x4cdb4c
00000000004cdb38	add	x0, sp, #0xa8
00000000004cdb3c	mov	x1, x20
00000000004cdb40	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDBond6CDlessNS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
00000000004cdb44	add	x20, x20, #0x8
00000000004cdb48	b	0x4cdb30
00000000004cdb4c	stp	xzr, xzr, [x29, #-0xc0]
00000000004cdb50	stur	xzr, [x29, #-0xb0]
00000000004cdb54	mov	x0, x22
00000000004cdb58	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004cdb5c	ldr	x20, [x0]
00000000004cdb60	mov	x0, x22
00000000004cdb64	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004cdb68	ldr	x23, [x0, #0x8]
00000000004cdb6c	cmp	x20, x23
00000000004cdb70	b.eq	0x4cdb94
00000000004cdb74	ldur	x1, [x29, #-0xc0]
00000000004cdb78	sub	x0, x29, #0xc0
00000000004cdb7c	mov	x2, x20
00000000004cdb80	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
00000000004cdb84	add	x1, x0, #0x8
00000000004cdb88	add	x20, x20, #0x8
00000000004cdb8c	cmp	x20, x23
00000000004cdb90	b.ne	0x4cdb78
00000000004cdb94	str	w24, [sp, #0x28]
00000000004cdb98	ldur	x24, [x29, #-0x90]
00000000004cdb9c	cmp	x24, x27
00000000004cdba0	b.eq	0x4cdc3c
00000000004cdba4	ldur	x8, [x29, #-0xb8]
00000000004cdba8	ldur	x10, [x29, #-0xc0]
00000000004cdbac	mov	x20, x8
00000000004cdbb0	cmp	x10, x8
00000000004cdbb4	b.eq	0x4cdbdc
00000000004cdbb8	ldr	x9, [x24, #0x28]
00000000004cdbbc	mov	x20, x10
00000000004cdbc0	ldr	x10, [x20]
00000000004cdbc4	cmp	x10, x9
00000000004cdbc8	b.eq	0x4cdbdc
00000000004cdbcc	add	x20, x20, #0x8
00000000004cdbd0	cmp	x20, x8
00000000004cdbd4	b.ne	0x4cdbc0
00000000004cdbd8	mov	x20, x8
00000000004cdbdc	cmp	x20, x8
00000000004cdbe0	b.eq	0x4cdc04
00000000004cdbe4	add	x1, x20, #0x8
00000000004cdbe8	subs	x23, x8, x1
00000000004cdbec	b.eq	0x4cdbfc
00000000004cdbf0	mov	x0, x20
00000000004cdbf4	mov	x2, x23
00000000004cdbf8	bl	0x575e9c ; symbol stub for: _memmove
00000000004cdbfc	add	x8, x20, x23
00000000004cdc00	stur	x8, [x29, #-0xb8]
00000000004cdc04	ldr	x10, [x24, #0x8]
00000000004cdc08	cbz	x10, 0x4cdc1c
00000000004cdc0c	mov	x9, x10
00000000004cdc10	ldr	x10, [x10]
00000000004cdc14	cbnz	x10, 0x4cdc0c
00000000004cdc18	b	0x4cdc30
00000000004cdc1c	ldr	x9, [x24, #0x10]
00000000004cdc20	ldr	x10, [x9]
00000000004cdc24	cmp	x10, x24
00000000004cdc28	mov	x24, x9
00000000004cdc2c	b.ne	0x4cdc1c
00000000004cdc30	mov	x24, x9
00000000004cdc34	cmp	x9, x27
00000000004cdc38	b.ne	0x4cdba8
00000000004cdc3c	sub	x8, x29, #0xd8
00000000004cdc40	stp	xzr, xzr, [x29, #-0xd0]
00000000004cdc44	add	x8, x8, #0x8
00000000004cdc48	str	x8, [sp, #0x68]
00000000004cdc4c	stp	xzr, x8, [x29, #-0xe0]
00000000004cdc50	sub	x8, x29, #0xf0
00000000004cdc54	add	x8, x8, #0x8
00000000004cdc58	stp	x8, xzr, [x29, #-0xf0]
00000000004cdc5c	add	x8, sp, #0x408
00000000004cdc60	add	x8, x8, #0x8
00000000004cdc64	str	xzr, [sp, #0x418]
00000000004cdc68	str	xzr, [sp, #0x410]
00000000004cdc6c	str	x8, [sp, #0x408]
00000000004cdc70	ldr	x8, [x21, #0x190]
00000000004cdc74	str	x8, [sp, #0xa8]
00000000004cdc78	add	x0, sp, #0x408
00000000004cdc7c	add	x1, sp, #0xa8
00000000004cdc80	add	x2, sp, #0xa8
00000000004cdc84	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004cdc88	ldr	x8, [x22, #0x18]
00000000004cdc8c	cbz	x8, 0x4cdc98
00000000004cdc90	mov	w8, #0x1
00000000004cdc94	b	0x4cdca4
00000000004cdc98	ldrb	w8, [x22, #0x20]
00000000004cdc9c	cmp	w8, #0x0
00000000004cdca0	cset	w8, ne
00000000004cdca4	str	w8, [sp, #0x9c]
00000000004cdca8	add	x8, sp, #0x3f0
00000000004cdcac	ldr	x0, [sp, #0x88]
00000000004cdcb0	bl	__ZNK21LabelParserContracted10GetObjectsEv
00000000004cdcb4	mov	x0, x21
00000000004cdcb8	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000004cdcbc	tbnz	w0, #0x0, 0x4cdcf4
00000000004cdcc0	mov	w0, #0x70
00000000004cdcc4	bl	0x5759bc ; symbol stub for: __Znwm
00000000004cdcc8	mov	x20, x0
00000000004cdccc	ldr	x1, [x19, #0x8]
00000000004cdcd0	add	x3, sp, #0x3f0
00000000004cdcd4	ldr	x2, [sp, #0x88]
00000000004cdcd8	bl	__ZN25UndoAssignObjectsToParserC2EP11DocumentMacP21LabelParserContractedR11CDObjectSetI8CDObjectE
00000000004cdcdc	ldr	x8, [x21]
00000000004cdce0	ldr	x8, [x8, #0x1c8]
00000000004cdce4	mov	x0, x21
00000000004cdce8	mov	x1, x20
00000000004cdcec	mov	w2, #0x1
00000000004cdcf0	blr	x8
00000000004cdcf4	add	x8, sp, #0x3d8
00000000004cdcf8	add	x8, x8, #0x8
00000000004cdcfc	str	xzr, [sp, #0x3e8]
00000000004cdd00	str	xzr, [sp, #0x3e0]
00000000004cdd04	str	x8, [sp, #0x60]
00000000004cdd08	str	x8, [sp, #0x3d8]
00000000004cdd0c	add	x8, sp, #0x3c0
00000000004cdd10	add	x4, x8, #0x8
00000000004cdd14	str	xzr, [sp, #0x3d0]
00000000004cdd18	str	xzr, [sp, #0x3c8]
00000000004cdd1c	str	x4, [sp, #0x3c0]
00000000004cdd20	add	x8, sp, #0x3f0
00000000004cdd24	add	x2, x8, #0x8
00000000004cdd28	ldr	x1, [sp, #0x3f0]
00000000004cdd2c	add	x8, sp, #0xa8
00000000004cdd30	add	x0, sp, #0x3a8
00000000004cdd34	add	x3, sp, #0x3c0
00000000004cdd38	str	x4, [sp, #0xa0]
00000000004cdd3c	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorIP8CDObjectPNS_11__tree_nodeIS6_PvEElEESB_NS_15insert_iteratorINS_3setIS6_6CDlessNS_9allocatorIS6_EEEEEEEENS_4pairIT_T1_EESK_T0_SL_
00000000004cdd40	str	w25, [sp, #0x5c]
00000000004cdd44	ldr	x0, [sp, #0x88]
00000000004cdd48	mov	x1, x22
; ... (truncated 1391 instructions)
```

### `CDText::ContractLabel(CDObjectSet<CDObject>*, bool)`

- **符号原名**：`__ZN6CDText13ContractLabelEP11CDObjectSetI8CDObjectEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1512 行

```asm
00000000004cc1c4	stp	d15, d14, [sp, #-0xa0]!
00000000004cc1c8	stp	d13, d12, [sp, #0x10]
00000000004cc1cc	stp	d11, d10, [sp, #0x20]
00000000004cc1d0	stp	d9, d8, [sp, #0x30]
00000000004cc1d4	stp	x28, x27, [sp, #0x40]
00000000004cc1d8	stp	x26, x25, [sp, #0x50]
00000000004cc1dc	stp	x24, x23, [sp, #0x60]
00000000004cc1e0	stp	x22, x21, [sp, #0x70]
00000000004cc1e4	stp	x20, x19, [sp, #0x80]
00000000004cc1e8	stp	x29, x30, [sp, #0x90]
00000000004cc1ec	add	x29, sp, #0x90
00000000004cc1f0	sub	sp, sp, #0x6b0
00000000004cc1f4	cbz	x1, 0x4cc370
00000000004cc1f8	mov	x21, x2
00000000004cc1fc	mov	x19, x0
00000000004cc200	adrp	x9, 576 ; 0x70c000
00000000004cc204	add	x9, x9, #0x768
00000000004cc208	ldrh	w8, [x9]
00000000004cc20c	add	w8, w8, #0x1
00000000004cc210	strh	w8, [x9]
00000000004cc214	sub	x8, x29, #0xb8
00000000004cc218	add	x8, x8, #0x8
00000000004cc21c	stp	xzr, xzr, [x29, #-0xb0]
00000000004cc220	stur	x8, [x29, #-0xb8]
00000000004cc224	str	x1, [sp, #0x40]
00000000004cc228	mov	x20, x1
00000000004cc22c	ldr	x22, [x20], #0x8
00000000004cc230	cmp	x22, x20
00000000004cc234	b.eq	0x4cc2c4
00000000004cc238	adrp	x25, 455 ; 0x693000
00000000004cc23c	add	x25, x25, #0x818
00000000004cc240	adrp	x23, 437 ; 0x681000
00000000004cc244	add	x23, x23, #0xf18
00000000004cc248	ldr	x0, [x22, #0x20]
00000000004cc24c	cbz	x0, 0x4cc28c
00000000004cc250	mov	x1, x25
00000000004cc254	mov	x2, x23
00000000004cc258	mov	x3, #0x0
00000000004cc25c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004cc260	cbz	x0, 0x4cc28c
00000000004cc264	mov	x24, x0
00000000004cc268	bl	__ZNK6CDText19GetChemicalPropertyEv
00000000004cc26c	cbz	x0, 0x4cc28c
00000000004cc270	bl	__ZNK18CDChemicalProperty14IsAttachedDataEv
00000000004cc274	cbz	w0, 0x4cc28c
00000000004cc278	str	x24, [sp, #0x3d0]
00000000004cc27c	sub	x0, x29, #0xb8
00000000004cc280	add	x1, sp, #0x3d0
00000000004cc284	add	x2, sp, #0x3d0
00000000004cc288	bl	__ZNSt3__16__treeIP8CDObjectNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004cc28c	ldr	x9, [x22, #0x8]
00000000004cc290	cbz	x9, 0x4cc2a4
00000000004cc294	mov	x8, x9
00000000004cc298	ldr	x9, [x9]
00000000004cc29c	cbnz	x9, 0x4cc294
00000000004cc2a0	b	0x4cc2b8
00000000004cc2a4	ldr	x8, [x22, #0x10]
00000000004cc2a8	ldr	x9, [x8]
00000000004cc2ac	cmp	x9, x22
00000000004cc2b0	mov	x22, x8
00000000004cc2b4	b.ne	0x4cc2a4
00000000004cc2b8	mov	x22, x8
00000000004cc2bc	cmp	x8, x20
00000000004cc2c0	b.ne	0x4cc248
00000000004cc2c4	add	x8, sp, #0x3d0
00000000004cc2c8	ldr	x22, [sp, #0x40]
00000000004cc2cc	mov	x0, x22
00000000004cc2d0	mov	w1, #0x0
00000000004cc2d4	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000004cc2d8	add	x25, sp, #0x160
00000000004cc2dc	ldp	q0, q1, [x25, #0x270]
00000000004cc2e0	fadd.2d	v0, v0, v1
00000000004cc2e4	fmov.2d	v1, #0.50000000
00000000004cc2e8	str	q1, [sp, #0x10]
00000000004cc2ec	fmul.2d	v0, v0, v1
00000000004cc2f0	ext.16b	v0, v0, v0, #0x8
00000000004cc2f4	str	q0, [x25, #0x510]
00000000004cc2f8	stur	xzr, [x29, #-0xc0]
00000000004cc2fc	ldr	x22, [x22]
00000000004cc300	cmp	x22, x20
00000000004cc304	b.eq	0x4cc39c
00000000004cc308	adrp	x24, 455 ; 0x693000
00000000004cc30c	add	x24, x24, #0x818
00000000004cc310	adrp	x23, 457 ; 0x695000
00000000004cc314	add	x23, x23, #0xa68
00000000004cc318	ldr	x0, [x22, #0x20]
00000000004cc31c	cbz	x0, 0x4cc334
00000000004cc320	mov	x1, x24
00000000004cc324	mov	x2, x23
00000000004cc328	mov	x3, #0x0
00000000004cc32c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004cc330	cbnz	x0, 0x4cc378
00000000004cc334	ldr	x9, [x22, #0x8]
00000000004cc338	cbz	x9, 0x4cc34c
00000000004cc33c	mov	x8, x9
00000000004cc340	ldr	x9, [x9]
00000000004cc344	cbnz	x9, 0x4cc33c
00000000004cc348	b	0x4cc360
00000000004cc34c	ldr	x8, [x22, #0x10]
00000000004cc350	ldr	x9, [x8]
00000000004cc354	cmp	x9, x22
00000000004cc358	mov	x22, x8
00000000004cc35c	b.ne	0x4cc34c
00000000004cc360	mov	x22, x8
00000000004cc364	cmp	x8, x20
00000000004cc368	b.ne	0x4cc318
00000000004cc36c	b	0x4cc39c
00000000004cc370	mov	w19, #0xffce
00000000004cc374	b	0x4cd6c8
00000000004cc378	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
00000000004cc37c	ldr	x8, [x0]
00000000004cc380	ldr	x9, [x8, #0x1f8]
00000000004cc384	add	x8, sp, #0x3d0
00000000004cc388	blr	x9
00000000004cc38c	ldr	q0, [x25, #0x270]
00000000004cc390	str	q0, [x25, #0x510]
00000000004cc394	ldr	d0, [sp, #0x3e0]
00000000004cc398	stur	d0, [x29, #-0xc0]
00000000004cc39c	stp	xzr, xzr, [x29, #-0xe8]
00000000004cc3a0	stur	xzr, [x29, #-0xd8]
00000000004cc3a4	stp	xzr, xzr, [x29, #-0x100]
00000000004cc3a8	stur	xzr, [x29, #-0xf0]
00000000004cc3ac	add	x8, sp, #0x628
00000000004cc3b0	add	x8, x8, #0x8
00000000004cc3b4	str	xzr, [sp, #0x638]
00000000004cc3b8	str	xzr, [sp, #0x630]
00000000004cc3bc	str	x8, [sp, #0x28]
00000000004cc3c0	str	x8, [sp, #0x628]
00000000004cc3c4	ldr	x1, [x19, #0x70]
00000000004cc3c8	add	x0, sp, #0x3d0
00000000004cc3cc	ldr	x2, [sp, #0x40]
00000000004cc3d0	mov	w3, #0x0
00000000004cc3d4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000004cc3d8	adrp	x22, 435 ; 0x67f000
00000000004cc3dc	add	x22, x22, #0x120
00000000004cc3e0	cbz	w21, 0x4cc410
00000000004cc3e4	add	x0, sp, #0x3d0
00000000004cc3e8	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000004cc3ec	bl	__ZNK16MoleculeAnalyzer9HasErrorsEv
00000000004cc3f0	cbz	w0, 0x4cc410
00000000004cc3f4	add	x0, sp, #0x3d0
00000000004cc3f8	bl	__ZNK11CdSelection11GetAnalyzerEv
00000000004cc3fc	bl	__ZN28AnalysisErrorDialogPresenter23ReviewErrorsForAnalyzerERK16MoleculeAnalyzer
00000000004cc400	cmp	w0, #0x1
00000000004cc404	b.ne	0x4cc410
00000000004cc408	mov	w19, #0xff80
00000000004cc40c	b	0x4cd65c
00000000004cc410	add	x0, sp, #0x3d0
00000000004cc414	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
00000000004cc418	ldr	x9, [sp, #0x430]
00000000004cc41c	add	x8, sp, #0x3b8
00000000004cc420	add	x8, x8, #0x8
00000000004cc424	str	xzr, [sp, #0x3c8]
00000000004cc428	str	xzr, [sp, #0x3c0]
00000000004cc42c	str	x8, [sp, #0x3b8]
00000000004cc430	ldr	x23, [x9], #0x8
00000000004cc434	str	x9, [sp, #0x30]
00000000004cc438	cmp	x23, x9
00000000004cc43c	b.eq	0x4cc9c4
00000000004cc440	sub	x8, x29, #0x100
00000000004cc444	add	x8, x8, #0x10
00000000004cc448	str	x8, [sp, #0x38]
00000000004cc44c	sub	x8, x29, #0xe8
00000000004cc450	add	x25, x8, #0x10
00000000004cc454	mov	x26, #0x7ffffffffffffff8
00000000004cc458	mov	x21, #0x1fffffffffffffff
00000000004cc45c	ldr	x24, [x23, #0x20]
00000000004cc460	cbz	x24, 0x4cc988
00000000004cc464	mov	x0, x24
00000000004cc468	adrp	x22, 455 ; 0x693000
00000000004cc46c	add	x22, x22, #0x818
00000000004cc470	mov	x1, x22
00000000004cc474	adrp	x2, 457 ; 0x695000
00000000004cc478	add	x2, x2, #0xa68
00000000004cc47c	mov	x3, #0x0
00000000004cc480	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004cc484	mov	x28, x0
00000000004cc488	mov	x0, x24
00000000004cc48c	mov	x1, x22
00000000004cc490	adrp	x2, 460 ; 0x698000
00000000004cc494	add	x2, x2, #0x948
00000000004cc498	mov	x3, #0x0
00000000004cc49c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004cc4a0	mov	x27, x0
00000000004cc4a4	mov	x0, x24
00000000004cc4a8	mov	x1, x22
00000000004cc4ac	adrp	x2, 471 ; 0x6a3000
00000000004cc4b0	add	x2, x2, #0xc78
00000000004cc4b4	mov	x3, #0x0
00000000004cc4b8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004cc4bc	cbz	x28, 0x4cc6d0
00000000004cc4c0	mov	x0, x28
00000000004cc4c4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004cc4c8	ldp	x24, x27, [x0]
00000000004cc4cc	cmp	x24, x27
00000000004cc4d0	b.eq	0x4cc988
00000000004cc4d4	ldr	x8, [x24]
00000000004cc4d8	ldp	x9, x8, [x8, #0xf0]
00000000004cc4dc	cmp	x8, x28
00000000004cc4e0	csel	x10, x9, xzr, eq
00000000004cc4e4	cmp	x9, x28
00000000004cc4e8	csel	x8, x8, x10, eq
00000000004cc4ec	str	x8, [sp, #0x160]
00000000004cc4f0	cbz	x8, 0x4cc55c
00000000004cc4f4	add	x1, sp, #0x160
00000000004cc4f8	ldr	x0, [sp, #0x40]
00000000004cc4fc	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004cc500	cmp	x20, x0
00000000004cc504	b.eq	0x4cc55c
00000000004cc508	ldr	x8, [x24]
00000000004cc50c	str	x8, [sp, #0x160]
00000000004cc510	cbz	x8, 0x4cc528
00000000004cc514	add	x1, sp, #0x160
00000000004cc518	ldr	x0, [sp, #0x40]
00000000004cc51c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004cc520	cmp	x20, x0
00000000004cc524	b.ne	0x4cc6c8
00000000004cc528	ldr	x8, [x24]
00000000004cc52c	ldp	x9, x8, [x8, #0xf0]
00000000004cc530	cmp	x8, x28
00000000004cc534	csel	x10, x9, xzr, eq
00000000004cc538	cmp	x9, x28
00000000004cc53c	csel	x8, x8, x10, eq
00000000004cc540	str	x8, [sp, #0x160]
00000000004cc544	cbz	x8, 0x4cc6c8
00000000004cc548	add	x1, sp, #0x160
00000000004cc54c	ldr	x0, [sp, #0x40]
00000000004cc550	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004cc554	cmp	x20, x0
00000000004cc558	b.eq	0x4cc6c8
00000000004cc55c	ldp	x8, x9, [x29, #-0xf8]
00000000004cc560	cmp	x8, x9
00000000004cc564	b.eq	0x4cc574
00000000004cc568	str	x28, [x8], #0x8
00000000004cc56c	stur	x8, [x29, #-0xf8]
00000000004cc570	b	0x4cc5f8
00000000004cc574	ldur	x9, [x29, #-0x100]
00000000004cc578	sub	x8, x8, x9
00000000004cc57c	asr	x22, x8, #3
00000000004cc580	add	x9, x22, #0x1
00000000004cc584	lsr	x10, x9, #61
00000000004cc588	cbnz	x10, 0x4cd708
00000000004cc58c	asr	x10, x8, #2
00000000004cc590	cmp	x10, x9
00000000004cc594	csel	x9, x10, x9, hi
00000000004cc598	cmp	x8, x26
00000000004cc59c	csel	x1, x9, x21, lo
00000000004cc5a0	cbz	x1, 0x4cc5b0
00000000004cc5a4	ldr	x0, [sp, #0x38]
00000000004cc5a8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
; ... (truncated 1262 instructions)
```

### `CDText::ColorByElement()`

- **符号原名**：`__ZN6CDText14ColorByElementEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：634 行

```asm
00000000000b7c24	stp	x28, x27, [sp, #-0x60]!
00000000000b7c28	stp	x26, x25, [sp, #0x10]
00000000000b7c2c	stp	x24, x23, [sp, #0x20]
00000000000b7c30	stp	x22, x21, [sp, #0x30]
00000000000b7c34	stp	x20, x19, [sp, #0x40]
00000000000b7c38	stp	x29, x30, [sp, #0x50]
00000000000b7c3c	add	x29, sp, #0x50
00000000000b7c40	sub	sp, sp, #0x1f0
00000000000b7c44	ldr	x8, [x0, #0x1b0]
00000000000b7c48	cbz	x8, 0xb84b0
00000000000b7c4c	mov	x19, x0
00000000000b7c50	ldr	x8, [x0, #0x190]
00000000000b7c54	cbz	x8, 0xb84b0
00000000000b7c58	sub	x8, x29, #0x70
00000000000b7c5c	bl	__Z16GetElementColorsv
00000000000b7c60	ldr	x0, [x19, #0x1b0]
00000000000b7c64	ldr	x8, [x0]
00000000000b7c68	ldr	x8, [x8, #0x20]
00000000000b7c6c	blr	x8
00000000000b7c70	cmp	w0, #0x1
00000000000b7c74	b.eq	0xb7d00
00000000000b7c78	cmp	w0, #0x5
00000000000b7c7c	b.ne	0xb84a4
00000000000b7c80	ldp	x8, x9, [x19, #0x108]
00000000000b7c84	cmp	x8, x9
00000000000b7c88	b.eq	0xb84a4
00000000000b7c8c	add	x8, sp, #0xe8
00000000000b7c90	add	x8, x8, #0x8
00000000000b7c94	stp	xzr, xzr, [sp, #0xf0]
00000000000b7c98	stp	xzr, x8, [sp, #0xe0]
00000000000b7c9c	add	x8, sp, #0xd0
00000000000b7ca0	add	x22, x8, #0x8
00000000000b7ca4	stp	x22, xzr, [sp, #0xd0]
00000000000b7ca8	ldr	x20, [x19, #0x1b0]
00000000000b7cac	ldrb	w8, [x20, #0x38]
00000000000b7cb0	cbnz	w8, 0xb7cc4
00000000000b7cb4	ldr	x8, [x20]
00000000000b7cb8	ldr	x8, [x8, #0x10]
00000000000b7cbc	mov	x0, x20
00000000000b7cc0	blr	x8
00000000000b7cc4	ldp	x21, x8, [x20, #0x8]
00000000000b7cc8	cmp	x21, x8
00000000000b7ccc	b.eq	0xb7de8
00000000000b7cd0	ldrsh	w9, [x21, #0x18]
00000000000b7cd4	cmp	w9, #0x2
00000000000b7cd8	b.lt	0xb7cf8
00000000000b7cdc	and	w8, w9, #0xffff
00000000000b7ce0	str	w8, [sp, #0x100]
00000000000b7ce4	add	x0, sp, #0xe8
00000000000b7ce8	add	x1, sp, #0x100
00000000000b7cec	add	x2, sp, #0x100
00000000000b7cf0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000b7cf4	ldr	x8, [x20, #0x10]
00000000000b7cf8	add	x21, x21, #0xd0
00000000000b7cfc	b	0xb7cc8
00000000000b7d00	ldr	x0, [x19, #0x1b0]
00000000000b7d04	cbz	x0, 0xb84a4
00000000000b7d08	adrp	x1, 1509 ; 0x69c000
00000000000b7d0c	add	x1, x1, #0x570
00000000000b7d10	adrp	x2, 1509 ; 0x69c000
00000000000b7d14	add	x2, x2, #0x610
00000000000b7d18	mov	x3, #0x0
00000000000b7d1c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000b7d20	cbz	x0, 0xb84a4
00000000000b7d24	ldp	x8, x9, [x0, #0x8]
00000000000b7d28	add	x10, x0, #0x100
00000000000b7d2c	cmp	x8, x9
00000000000b7d30	csel	x1, x10, x8, eq
00000000000b7d34	add	x0, sp, #0x100
00000000000b7d38	bl	__ZN12AtomTabEntryC2ERKS_
00000000000b7d3c	ldur	x13, [x29, #-0x68]
00000000000b7d40	cbz	x13, 0xb7da8
00000000000b7d44	ldrsh	w8, [sp, #0x118]
00000000000b7d48	sub	x9, x29, #0x70
00000000000b7d4c	add	x10, x9, #0x8
00000000000b7d50	mov	x9, x10
00000000000b7d54	mov	x11, x13
00000000000b7d58	mov	x12, x9
00000000000b7d5c	ldr	w14, [x13, #0x1c]
00000000000b7d60	add	x9, x13, #0x8
00000000000b7d64	cmp	w14, w8
00000000000b7d68	csel	x13, x9, x13, lt
00000000000b7d6c	csel	x9, x12, x11, lt
00000000000b7d70	ldr	x13, [x13]
00000000000b7d74	cbnz	x13, 0xb7d54
00000000000b7d78	cmp	x9, x10
00000000000b7d7c	b.eq	0xb7da8
00000000000b7d80	cmp	w14, w8
00000000000b7d84	csel	x10, x12, x11, lt
00000000000b7d88	ldr	w10, [x10, #0x1c]
00000000000b7d8c	cmp	w10, w8
00000000000b7d90	b.gt	0xb7da8
00000000000b7d94	ldr	x0, [x19, #0x190]
00000000000b7d98	add	x1, x9, #0x20
00000000000b7d9c	ldr	x8, [x0]
00000000000b7da0	ldr	x8, [x8, #0x318]
00000000000b7da4	blr	x8
00000000000b7da8	ldr	x0, [sp, #0x1b8]
00000000000b7dac	cbz	x0, 0xb7db8
00000000000b7db0	str	x0, [sp, #0x1c0]
00000000000b7db4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b7db8	add	x8, sp, #0x100
00000000000b7dbc	add	x0, x8, #0x60
00000000000b7dc0	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000000b7dc4	ldr	x0, [sp, #0x138]
00000000000b7dc8	cbz	x0, 0xb7dd4
00000000000b7dcc	str	x0, [sp, #0x140]
00000000000b7dd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b7dd4	ldrsb	w8, [sp, #0x117]
00000000000b7dd8	tbz	w8, #0x1f, 0xb84a4
00000000000b7ddc	ldr	x0, [sp, #0x100]
00000000000b7de0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b7de4	b	0xb84a4
00000000000b7de8	ldrsb	w8, [x19, #0x107]
00000000000b7dec	tbnz	w8, #0x1f, 0xb7e08
00000000000b7df0	add	x8, x19, #0xf0
00000000000b7df4	ldr	q0, [x8]
00000000000b7df8	str	q0, [sp, #0xb0]
00000000000b7dfc	ldr	x8, [x8, #0x10]
00000000000b7e00	str	x8, [sp, #0xc0]
00000000000b7e04	b	0xb7e14
00000000000b7e08	ldp	x1, x2, [x19, #0xf0]
00000000000b7e0c	add	x0, sp, #0xb0
00000000000b7e10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000b7e14	ldrb	w8, [sp, #0xc7]
00000000000b7e18	sxtb	w9, w8
00000000000b7e1c	ldr	x10, [sp, #0xb8]
00000000000b7e20	cmp	w9, #0x0
00000000000b7e24	csel	x1, x10, x8, lt
00000000000b7e28	strb	wzr, [sp, #0x100]
00000000000b7e2c	add	x0, sp, #0x98
00000000000b7e30	add	x2, sp, #0x100
00000000000b7e34	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
00000000000b7e38	str	x22, [sp, #0x8]
00000000000b7e3c	ldrb	w8, [sp, #0xc7]
00000000000b7e40	sxtb	w9, w8
00000000000b7e44	ldr	x10, [sp, #0xb8]
00000000000b7e48	cmp	w9, #0x0
00000000000b7e4c	csel	x1, x10, x8, lt
00000000000b7e50	strb	wzr, [sp, #0x100]
00000000000b7e54	add	x23, sp, #0x100
00000000000b7e58	add	x0, sp, #0x80
00000000000b7e5c	add	x2, sp, #0x100
00000000000b7e60	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
00000000000b7e64	mov	x22, #0x0
00000000000b7e68	mov	w25, #0x0
00000000000b7e6c	stp	xzr, xzr, [sp, #0x68]
00000000000b7e70	str	xzr, [sp, #0x78]
00000000000b7e74	add	x8, sp, #0x48
00000000000b7e78	add	x26, x8, #0x8
00000000000b7e7c	sub	x8, x29, #0x70
00000000000b7e80	add	x21, x8, #0x8
00000000000b7e84	add	x8, sp, #0x20
00000000000b7e88	add	x20, x8, #0x14
00000000000b7e8c	add	x8, x23, #0x60
00000000000b7e90	str	x8, [sp, #0x10]
00000000000b7e94	adrp	x8, 1483 ; 0x682000
00000000000b7e98	add	x8, x8, #0x98
00000000000b7e9c	add	x8, x8, #0x10
00000000000b7ea0	str	x8, [sp, #0x18]
00000000000b7ea4	adrp	x23, 1473 ; 0x678000
00000000000b7ea8	ldr	x23, [x23, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
00000000000b7eac	ldp	x10, x8, [x19, #0x108]
00000000000b7eb0	add	x9, x10, #0x28
00000000000b7eb4	mov	x24, x10
00000000000b7eb8	sub	x10, x9, #0x28
00000000000b7ebc	cmp	x10, x8
00000000000b7ec0	b.eq	0xb7ee0
00000000000b7ec4	cmp	x9, x8
00000000000b7ec8	b.eq	0xb7ee8
00000000000b7ecc	add	x10, x24, #0x28
00000000000b7ed0	ldrsh	w11, [x9], #0x28
00000000000b7ed4	cmp	w25, w11
00000000000b7ed8	b.ge	0xb7eb4
00000000000b7edc	b	0xb7eec
00000000000b7ee0	mov	x24, x8
00000000000b7ee4	b	0xb7eec
00000000000b7ee8	mov	x24, x10
00000000000b7eec	add	x0, sp, #0x100
00000000000b7ef0	bl	__ZN12AtomTabEntryC2Ev
00000000000b7ef4	ldr	x8, [sp, #0x18]
00000000000b7ef8	str	x8, [sp, #0x48]
00000000000b7efc	stp	xzr, xzr, [x26, #0x8]
00000000000b7f00	str	xzr, [x26]
00000000000b7f04	ldrb	w8, [sp, #0xc7]
00000000000b7f08	sxtb	w9, w8
00000000000b7f0c	ldr	x10, [sp, #0xb8]
00000000000b7f10	cmp	w9, #0x0
00000000000b7f14	csel	x8, x10, x8, lt
00000000000b7f18	sub	x4, x8, x22
00000000000b7f1c	add	x0, sp, #0xb0
00000000000b7f20	add	x1, sp, #0x98
00000000000b7f24	add	x2, sp, #0x80
00000000000b7f28	add	x5, sp, #0x48
00000000000b7f2c	add	x6, sp, #0x100
00000000000b7f30	mov	x3, x22
00000000000b7f34	mov	w7, #0x1
00000000000b7f38	bl	__Z18Parse__TestElementRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS_6vectorIhNS3_IhEEEESC_mmRK18AttachedChargeListR12AtomTabEntryb
00000000000b7f3c	mov	x22, x0
00000000000b7f40	ldrsh	w8, [sp, #0x118]
00000000000b7f44	cmp	w8, #0x2
00000000000b7f48	b.lt	0xb7f64
00000000000b7f4c	and	w8, w8, #0xffff
00000000000b7f50	str	w8, [sp, #0x20]
00000000000b7f54	add	x0, sp, #0xd0
00000000000b7f58	add	x1, sp, #0x20
00000000000b7f5c	add	x2, sp, #0x20
00000000000b7f60	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000b7f64	cbz	w22, 0xb7fa8
00000000000b7f68	add	w12, w25, w22
00000000000b7f6c	ldp	x9, x8, [x19, #0x108]
00000000000b7f70	add	x10, x9, #0x28
00000000000b7f74	mov	x13, x10
00000000000b7f78	mov	x14, x9
00000000000b7f7c	mov	x11, x14
00000000000b7f80	sub	x14, x13, #0x28
00000000000b7f84	cmp	x14, x8
00000000000b7f88	b.eq	0xb7ffc
00000000000b7f8c	cmp	x13, x8
00000000000b7f90	b.eq	0xb8004
00000000000b7f94	add	x14, x11, #0x28
00000000000b7f98	ldrsh	w15, [x13], #0x28
00000000000b7f9c	cmp	w12, w15
00000000000b7fa0	b.ge	0xb7f7c
00000000000b7fa4	b	0xb8008
00000000000b7fa8	ldr	q0, [x24]
00000000000b7fac	ldrb	w8, [x24, #0x10]
00000000000b7fb0	strb	w8, [sp, #0x30]
00000000000b7fb4	str	q0, [sp, #0x20]
00000000000b7fb8	add	x1, x24, #0x14
00000000000b7fbc	mov	x0, x20
00000000000b7fc0	bl	__ZN7CDColorC1ERKS_
00000000000b7fc4	strh	w25, [sp, #0x20]
00000000000b7fc8	ldp	x22, x8, [sp, #0x70]
00000000000b7fcc	cmp	x22, x8
00000000000b7fd0	b.eq	0xb81c8
00000000000b7fd4	ldr	q0, [sp, #0x20]
00000000000b7fd8	ldrb	w8, [sp, #0x30]
00000000000b7fdc	strb	w8, [x22, #0x10]
00000000000b7fe0	str	q0, [x22]
00000000000b7fe4	add	x0, x22, #0x14
00000000000b7fe8	mov	x1, x20
00000000000b7fec	bl	__ZN7CDColorC1ERKS_
00000000000b7ff0	add	x8, x22, #0x28
00000000000b7ff4	str	x8, [sp, #0x70]
00000000000b7ff8	b	0xb81d4
00000000000b7ffc	mov	x11, x8
00000000000b8000	b	0xb8008
00000000000b8004	mov	x11, x14
00000000000b8008	ldrb	w12, [sp, #0xc7]
; ... (truncated 384 instructions)
```

### `CDText::ResizeOneCaption(cs::MatrixTemplate2D<double> const&, cs::MatrixTemplate2D<double> const*)`

- **符号原名**：`__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：537 行

```asm
00000000000b6f8c	sub	sp, sp, #0x140
00000000000b6f90	stp	d15, d14, [sp, #0xa0]
00000000000b6f94	stp	d13, d12, [sp, #0xb0]
00000000000b6f98	stp	d11, d10, [sp, #0xc0]
00000000000b6f9c	stp	d9, d8, [sp, #0xd0]
00000000000b6fa0	stp	x28, x27, [sp, #0xe0]
00000000000b6fa4	stp	x26, x25, [sp, #0xf0]
00000000000b6fa8	stp	x24, x23, [sp, #0x100]
00000000000b6fac	stp	x22, x21, [sp, #0x110]
00000000000b6fb0	stp	x20, x19, [sp, #0x120]
00000000000b6fb4	stp	x29, x30, [sp, #0x130]
00000000000b6fb8	add	x29, sp, #0x130
00000000000b6fbc	mov	x19, x2
00000000000b6fc0	mov	x24, x1
00000000000b6fc4	mov	x21, x0
00000000000b6fc8	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000000b6fcc	tbnz	w0, #0x0, 0xb70c0
00000000000b6fd0	mov	w0, #0x38
00000000000b6fd4	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b6fd8	mov	x22, x0
00000000000b6fdc	mov	x1, x21
00000000000b6fe0	bl	__ZN14UndoTitleStyleC1EP6CDText
00000000000b6fe4	ldr	x8, [x21]
00000000000b6fe8	ldr	x8, [x8, #0x1c8]
00000000000b6fec	mov	x0, x21
00000000000b6ff0	mov	x1, x22
00000000000b6ff4	mov	w2, #0x0
00000000000b6ff8	blr	x8
00000000000b6ffc	ldr	d0, [x21, #0x1a0]
00000000000b7000	fcmp	d0, #0.0
00000000000b7004	b.eq	0xb7034
00000000000b7008	mov	w0, #0x28
00000000000b700c	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b7010	mov	x22, x0
00000000000b7014	mov	x1, x21
00000000000b7018	bl	__ZN13UndoTextWidthC1EP6CDText
00000000000b701c	ldr	x8, [x21]
00000000000b7020	ldr	x8, [x8, #0x1c8]
00000000000b7024	mov	x0, x21
00000000000b7028	mov	x1, x22
00000000000b702c	mov	w2, #0x0
00000000000b7030	blr	x8
00000000000b7034	ldr	x8, [x21, #0x190]
00000000000b7038	ldr	x9, [x21]
00000000000b703c	ldr	x9, [x9, #0x50]
00000000000b7040	cmp	x8, #0x0
00000000000b7044	mov	w8, #0x706
00000000000b7048	cinc	w1, w8, eq
00000000000b704c	mov	x0, x21
00000000000b7050	blr	x9
00000000000b7054	bl	__ZNK9CDVariant5AsIntEv
00000000000b7058	cmp	w0, #0x2
00000000000b705c	b.lt	0xb708c
00000000000b7060	mov	w0, #0x28
00000000000b7064	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b7068	mov	x22, x0
00000000000b706c	mov	x1, x21
00000000000b7070	bl	__ZN14UndoLineHeightC1EP6CDText
00000000000b7074	ldr	x8, [x21]
00000000000b7078	ldr	x8, [x8, #0x1c8]
00000000000b707c	mov	x0, x21
00000000000b7080	mov	x1, x22
00000000000b7084	mov	w2, #0x0
00000000000b7088	blr	x8
00000000000b708c	ldr	x8, [x21, #0x190]
00000000000b7090	cbnz	x8, 0xb70c0
00000000000b7094	mov	w0, #0x38
00000000000b7098	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b709c	mov	x22, x0
00000000000b70a0	mov	x1, x21
00000000000b70a4	bl	__ZN14UndoMoveObjectC1EP8CDObject
00000000000b70a8	ldr	x8, [x21]
00000000000b70ac	ldr	x8, [x8, #0x1c8]
00000000000b70b0	mov	x0, x21
00000000000b70b4	mov	x1, x22
00000000000b70b8	mov	w2, #0x0
00000000000b70bc	blr	x8
00000000000b70c0	ldrsh	w8, [x21, #0x198]
00000000000b70c4	cbz	w8, 0xb712c
00000000000b70c8	ldp	d8, d9, [x24]
00000000000b70cc	ldp	d10, d11, [x24, #0x10]
00000000000b70d0	neg	w8, w8
00000000000b70d4	scvtf	d0, w8
00000000000b70d8	adrp	x8, 1235 ; 0x58a000
00000000000b70dc	ldr	d1, [x8, #0xa90]
00000000000b70e0	fmul	d0, d0, d1
00000000000b70e4	adrp	x8, 1233 ; 0x588000
00000000000b70e8	ldr	d1, [x8, #0x580]
00000000000b70ec	fdiv	d0, d0, d1
00000000000b70f0	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000000b70f4	fneg	d2, d0
00000000000b70f8	fmul	d3, d9, d2
00000000000b70fc	fmadd	d3, d1, d8, d3
00000000000b7100	fmul	d4, d0, d8
00000000000b7104	fmadd	d4, d1, d9, d4
00000000000b7108	fmul	d2, d11, d2
00000000000b710c	fmadd	d2, d1, d10, d2
00000000000b7110	fmul	d0, d0, d10
00000000000b7114	fmadd	d0, d1, d11, d0
00000000000b7118	fmul	d0, d0, d0
00000000000b711c	fmadd	d0, d4, d4, d0
00000000000b7120	fsqrt	d12, d0
00000000000b7124	fmul	d0, d2, d2
00000000000b7128	b	0xb7144
00000000000b712c	ldp	d1, d0, [x24, #0x10]
00000000000b7130	fmul	d0, d0, d0
00000000000b7134	ldp	d3, d2, [x24]
00000000000b7138	fmadd	d0, d2, d2, d0
00000000000b713c	fsqrt	d12, d0
00000000000b7140	fmul	d0, d1, d1
00000000000b7144	fmadd	d0, d3, d3, d0
00000000000b7148	fsqrt	d0, d0
00000000000b714c	ldr	d1, [x21, #0x1a0]
00000000000b7150	fmul	d0, d0, d1
00000000000b7154	str	d0, [x21, #0x1a0]
00000000000b7158	ldr	x8, [x21, #0x190]
00000000000b715c	ldr	x9, [x21]
00000000000b7160	ldr	x9, [x9, #0x50]
00000000000b7164	cmp	x8, #0x0
00000000000b7168	mov	w20, #0x706
00000000000b716c	cinc	w1, w20, eq
00000000000b7170	mov	x0, x21
00000000000b7174	blr	x9
00000000000b7178	bl	__ZNK9CDVariant5AsIntEv
00000000000b717c	cmp	w0, #0x2
00000000000b7180	b.lt	0xb71ec
00000000000b7184	ldr	x8, [x21, #0x190]
00000000000b7188	ldr	x9, [x21]
00000000000b718c	ldr	x9, [x9, #0x50]
00000000000b7190	cmp	x8, #0x0
00000000000b7194	cinc	w1, w20, eq
00000000000b7198	mov	x0, x21
00000000000b719c	blr	x9
00000000000b71a0	bl	__ZNK9CDVariant5AsIntEv
00000000000b71a4	scvtf	d0, w0
00000000000b71a8	fmul	d0, d12, d0
00000000000b71ac	fcvtzs	w1, d0
00000000000b71b0	mov	x0, x21
00000000000b71b4	bl	__ZN6CDText13SetLineHeightEi
00000000000b71b8	ldr	x8, [x21, #0x190]
00000000000b71bc	ldr	x9, [x21]
00000000000b71c0	ldr	x9, [x9, #0x50]
00000000000b71c4	cmp	x8, #0x0
00000000000b71c8	cinc	w1, w20, eq
00000000000b71cc	mov	x0, x21
00000000000b71d0	blr	x9
00000000000b71d4	bl	__ZNK9CDVariant5AsIntEv
00000000000b71d8	cmp	w0, #0x1
00000000000b71dc	b.gt	0xb71ec
00000000000b71e0	mov	x0, x21
00000000000b71e4	mov	w1, #0x2
00000000000b71e8	bl	__ZN6CDText13SetLineHeightEi
00000000000b71ec	ldr	x22, [x21, #0x190]
00000000000b71f0	stp	xzr, xzr, [sp, #0x80]
00000000000b71f4	str	xzr, [sp, #0x90]
00000000000b71f8	mov	x0, x21
00000000000b71fc	bl	__ZNK6CDText15IsMultiAttachedEv
00000000000b7200	cbz	w0, 0xb73bc
00000000000b7204	mov	x0, x22
00000000000b7208	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000b720c	ldr	x20, [x0]
00000000000b7210	str	d12, [sp]
00000000000b7214	mov	x0, x22
00000000000b7218	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000b721c	ldr	x8, [x0, #0x8]
00000000000b7220	cmp	x20, x8
00000000000b7224	b.eq	0xb73bc
00000000000b7228	ldr	x8, [x20]
00000000000b722c	ldr	x9, [x8, #0xf0]
00000000000b7230	cmp	x22, x9
00000000000b7234	b.eq	0xb7268
00000000000b7238	ldr	x0, [x8, #0xf8]
00000000000b723c	ldrsb	w1, [x8, #0x104]
00000000000b7240	add	x8, sp, #0x38
00000000000b7244	bl	__ZNK6CDAtom9CharPointEa
00000000000b7248	ldp	d9, d11, [sp, #0x38]
00000000000b724c	ldr	d10, [sp, #0x48]
00000000000b7250	ldr	x8, [x20]
00000000000b7254	ldr	x0, [x8, #0xf0]
00000000000b7258	ldrsb	w1, [x8, #0x100]
00000000000b725c	add	x8, sp, #0x38
00000000000b7260	bl	__ZNK6CDAtom9CharPointEa
00000000000b7264	b	0xb7294
00000000000b7268	ldrsb	w1, [x8, #0x100]
00000000000b726c	add	x8, sp, #0x38
00000000000b7270	mov	x0, x22
00000000000b7274	bl	__ZNK6CDAtom9CharPointEa
00000000000b7278	ldp	d9, d11, [sp, #0x38]
00000000000b727c	ldr	d10, [sp, #0x48]
00000000000b7280	ldr	x8, [x20]
00000000000b7284	ldr	x0, [x8, #0xf8]
00000000000b7288	ldrsb	w1, [x8, #0x104]
00000000000b728c	add	x8, sp, #0x38
00000000000b7290	bl	__ZNK6CDAtom9CharPointEa
00000000000b7294	ldp	d13, d8, [sp, #0x38]
00000000000b7298	ldr	d2, [sp, #0x48]
00000000000b729c	cbz	x19, 0xb7374
00000000000b72a0	ldr	d0, [x19]
00000000000b72a4	ldr	d1, [x19, #0x10]
00000000000b72a8	fmul	d1, d1, d1
00000000000b72ac	fmadd	d0, d0, d0, d1
00000000000b72b0	fsqrt	d15, d0
00000000000b72b4	fcmp	d15, #0.0
00000000000b72b8	b.eq	0xb7374
00000000000b72bc	ldr	d0, [x19, #0x8]
00000000000b72c0	ldr	d1, [x19, #0x18]
00000000000b72c4	fmul	d1, d1, d1
00000000000b72c8	fmadd	d0, d0, d0, d1
00000000000b72cc	fsqrt	d0, d0
00000000000b72d0	fcmp	d0, #0.0
00000000000b72d4	b.eq	0xb7374
00000000000b72d8	stp	d0, d2, [sp, #0x10]
00000000000b72dc	ldr	x8, [x22]
00000000000b72e0	ldr	x9, [x8, #0x1f8]
00000000000b72e4	add	x8, sp, #0x38
00000000000b72e8	mov	x0, x22
00000000000b72ec	blr	x9
00000000000b72f0	str	d8, [sp, #0x8]
00000000000b72f4	ldr	d14, [sp, #0x38]
00000000000b72f8	ldr	x8, [x22]
00000000000b72fc	ldr	x9, [x8, #0x1f8]
00000000000b7300	add	x8, sp, #0x68
00000000000b7304	mov	x0, x22
00000000000b7308	blr	x9
00000000000b730c	fmov	d8, d13
00000000000b7310	ldr	d12, [sp, #0x68]
00000000000b7314	ldr	x8, [x22]
00000000000b7318	ldr	x9, [x8, #0x1f8]
00000000000b731c	add	x8, sp, #0x38
00000000000b7320	mov	x0, x22
00000000000b7324	blr	x9
00000000000b7328	ldr	d13, [sp, #0x40]
00000000000b732c	ldr	x8, [x22]
00000000000b7330	ldr	x9, [x8, #0x1f8]
00000000000b7334	add	x8, sp, #0x68
00000000000b7338	mov	x0, x22
00000000000b733c	blr	x9
00000000000b7340	fsub	d0, d9, d14
00000000000b7344	fdiv	d1, d12, d15
00000000000b7348	fadd	d9, d0, d1
00000000000b734c	fsub	d0, d11, d13
00000000000b7350	ldr	d1, [sp, #0x70]
00000000000b7354	ldr	d2, [sp, #0x10]
00000000000b7358	fdiv	d1, d1, d2
00000000000b735c	fadd	d11, d0, d1
00000000000b7360	fmov	d13, d8
00000000000b7364	fdiv	d13, d8, d15
00000000000b7368	ldp	d12, d8, [sp]
00000000000b736c	fdiv	d8, d8, d2
00000000000b7370	ldr	d2, [sp, #0x18]
; ... (truncated 287 instructions)
```

### `CDText::ApplySettings(DocSettings const&)`

- **符号原名**：`__ZN6CDText13ApplySettingsERK11DocSettings`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：471 行

```asm
00000000000ba528	stp	d9, d8, [sp, #-0x60]!
00000000000ba52c	stp	x28, x27, [sp, #0x10]
00000000000ba530	stp	x24, x23, [sp, #0x20]
00000000000ba534	stp	x22, x21, [sp, #0x30]
00000000000ba538	stp	x20, x19, [sp, #0x40]
00000000000ba53c	stp	x29, x30, [sp, #0x50]
00000000000ba540	add	x29, sp, #0x50
00000000000ba544	sub	sp, sp, #0x2e0
00000000000ba548	mov	x20, x1
00000000000ba54c	mov	x19, x0
00000000000ba550	bl	__ZNK6CDText19GetChemicalPropertyEv
00000000000ba554	cbz	x0, 0xba59c
00000000000ba558	mov	x0, x19
00000000000ba55c	bl	__ZNK6CDText19GetChemicalPropertyEv
00000000000ba560	add	x21, x0, #0xe8
00000000000ba564	adrp	x1, 1373 ; 0x617000
00000000000ba568	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000000ba56c	add	x0, sp, #0xa0
00000000000ba570	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000ba574	add	x1, sp, #0xa0
00000000000ba578	mov	x0, x21
00000000000ba57c	mov	w2, #0x1
00000000000ba580	bl	0x574240 ; symbol stub for: __ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
00000000000ba584	mov	x21, x0
00000000000ba588	ldrsb	w8, [sp, #0xb7]
00000000000ba58c	tbz	w8, #0x1f, 0xba5a0
00000000000ba590	ldr	x0, [sp, #0xa0]
00000000000ba594	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ba598	b	0xba5a0
00000000000ba59c	mov	w21, #0x0
00000000000ba5a0	ldr	x8, [x19, #0x190]
00000000000ba5a4	cbz	x8, 0xba5b0
00000000000ba5a8	mov	w22, #0x1
00000000000ba5ac	b	0xba5c4
00000000000ba5b0	ldr	x8, [x19]
00000000000ba5b4	ldr	x8, [x8, #0x460]
00000000000ba5b8	mov	x0, x19
00000000000ba5bc	blr	x8
00000000000ba5c0	mov	x22, x0
00000000000ba5c4	ldr	x8, [x19, #0x70]
00000000000ba5c8	ldr	x0, [x8, #0x8]
00000000000ba5cc	bl	__ZNK12DocumentBase10AllObjectsEv
00000000000ba5d0	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
00000000000ba5d4	cmp	x0, x19
00000000000ba5d8	b.eq	0xba6a8
00000000000ba5dc	add	x0, sp, #0x58
00000000000ba5e0	bl	__ZN9CDVariantC1Ev
00000000000ba5e4	add	x0, sp, #0xa0
00000000000ba5e8	mov	x1, x20
00000000000ba5ec	bl	__ZN11DocSettingsC2ERKS_
00000000000ba5f0	add	x0, sp, #0xa0
00000000000ba5f4	mov	w1, #0x80c
00000000000ba5f8	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba5fc	cbz	w0, 0xba624
00000000000ba600	add	x0, sp, #0xa0
00000000000ba604	mov	w1, #0x80c
00000000000ba608	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba60c	mov	x1, x0
00000000000ba610	add	x0, sp, #0x58
00000000000ba614	bl	__ZN9CDVariantaSERKS_
00000000000ba618	add	x0, sp, #0xa0
00000000000ba61c	mov	w1, #0x80c
00000000000ba620	bl	__ZN11DocSettings13RemoveSettingE10CDXDatumID
00000000000ba624	add	x1, sp, #0xa0
00000000000ba628	mov	x0, x19
00000000000ba62c	bl	__ZN8CDObject13ApplySettingsERK11DocSettings
00000000000ba630	cmp	w22, #0x0
00000000000ba634	mov	w8, #0x706
00000000000ba638	cinc	w23, w8, eq
00000000000ba63c	mov	x0, x20
00000000000ba640	mov	x1, x23
00000000000ba644	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba648	cbz	w0, 0xba668
00000000000ba64c	mov	x0, x20
00000000000ba650	mov	x1, x23
00000000000ba654	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba658	bl	__ZNK9CDVariant8AsDoubleEv
00000000000ba65c	fcvtzs	w1, d0
00000000000ba660	mov	x0, x19
00000000000ba664	bl	__ZN6CDText13SetLineHeightEi
00000000000ba668	mov	x0, x19
00000000000ba66c	bl	__ZNK6CDText19GetChemicalPropertyEv
00000000000ba670	mov	x23, x0
00000000000ba674	cbz	x0, 0xba88c
00000000000ba678	mov	x0, x20
00000000000ba67c	mov	w1, #0xbb2
00000000000ba680	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba684	cbz	w0, 0xba878
00000000000ba688	mov	x0, x20
00000000000ba68c	mov	w1, #0xbb2
00000000000ba690	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba694	bl	__ZNK9CDVariant6AsBoolEv
00000000000ba698	cbz	w0, 0xba870
00000000000ba69c	mov	x0, x23
00000000000ba6a0	bl	__ZN18CDChemicalProperty8ActivateEv
00000000000ba6a4	b	0xba878
00000000000ba6a8	orr	w23, w21, w22
00000000000ba6ac	add	x0, sp, #0xa0
00000000000ba6b0	mov	x1, x19
00000000000ba6b4	bl	__ZN16CdSpecificObjectC1EPK8CDObject
00000000000ba6b8	cmp	w23, #0x0
00000000000ba6bc	mov	w8, #0x81a
00000000000ba6c0	cinc	w21, w8, eq
00000000000ba6c4	mov	x0, x20
00000000000ba6c8	mov	x1, x21
00000000000ba6cc	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba6d0	cbz	w0, 0xba6f0
00000000000ba6d4	mov	x0, x20
00000000000ba6d8	mov	x1, x21
00000000000ba6dc	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba6e0	bl	__ZNK9CDVariant5AsIntEv
00000000000ba6e4	mov	x21, x0
00000000000ba6e8	mov	w24, #0x1
00000000000ba6ec	b	0xba6f8
00000000000ba6f0	mov	w21, #0x0
00000000000ba6f4	mov	w24, #0x0
00000000000ba6f8	cmp	w23, #0x0
00000000000ba6fc	mov	w8, #0x81c
00000000000ba700	cinc	w22, w8, eq
00000000000ba704	mov	x0, x20
00000000000ba708	mov	x1, x22
00000000000ba70c	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba710	movi	d8, #0000000000000000
00000000000ba714	cbz	w0, 0xba730
00000000000ba718	mov	x0, x20
00000000000ba71c	mov	x1, x22
00000000000ba720	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba724	bl	__ZNK9CDVariant8AsDoubleEv
00000000000ba728	fmov	d8, d0
00000000000ba72c	mov	w24, #0x1
00000000000ba730	cmp	w23, #0x0
00000000000ba734	mov	w8, #0x81e
00000000000ba738	cinc	w22, w8, eq
00000000000ba73c	mov	x0, x20
00000000000ba740	mov	x1, x22
00000000000ba744	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba748	cbz	w0, 0xba760
00000000000ba74c	mov	x0, x20
00000000000ba750	mov	x1, x22
00000000000ba754	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba758	bl	__ZNK9CDVariant5AsIntEv
00000000000ba75c	b	0xba7a8
00000000000ba760	cbnz	w24, 0xba7a8
00000000000ba764	adrp	x8, 1505 ; 0x69b000
00000000000ba768	add	x8, x8, #0x9c8
00000000000ba76c	add	x8, x8, #0x10
00000000000ba770	str	x8, [sp, #0x10]
00000000000ba774	add	x0, sp, #0x58
00000000000ba778	mov	w1, #0x0
00000000000ba77c	bl	__ZN7CDColorC1E11ColorMethod
00000000000ba780	add	x0, sp, #0x10
00000000000ba784	add	x1, sp, #0xa0
00000000000ba788	add	x5, sp, #0x58
00000000000ba78c	mov	w2, #0x0
00000000000ba790	mov	x3, x21
00000000000ba794	mov	w4, #0x0
00000000000ba798	fmov	d0, d8
00000000000ba79c	bl	__ZNK19TextStyleHelperBase11SetCurTitleERK11CdSelectioniihdRK7CDColor
00000000000ba7a0	add	x0, sp, #0x10
00000000000ba7a4	bl	__ZN19TextStyleHelperBaseD2Ev
00000000000ba7a8	cmp	w23, #0x0
00000000000ba7ac	mov	w8, #0x706
00000000000ba7b0	cinc	w21, w8, eq
00000000000ba7b4	mov	x0, x20
00000000000ba7b8	mov	x1, x21
00000000000ba7bc	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba7c0	cbz	w0, 0xba80c
00000000000ba7c4	mov	w0, #0x28
00000000000ba7c8	bl	0x5759bc ; symbol stub for: __Znwm
00000000000ba7cc	mov	x22, x0
00000000000ba7d0	mov	x1, x19
00000000000ba7d4	bl	__ZN14UndoLineHeightC1EP6CDText
00000000000ba7d8	ldr	x8, [x19]
00000000000ba7dc	ldr	x8, [x8, #0x1c8]
00000000000ba7e0	mov	x0, x19
00000000000ba7e4	mov	x1, x22
00000000000ba7e8	mov	w2, #0x0
00000000000ba7ec	blr	x8
00000000000ba7f0	mov	x0, x20
00000000000ba7f4	mov	x1, x21
00000000000ba7f8	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba7fc	bl	__ZNK9CDVariant8AsDoubleEv
00000000000ba800	fcvtzs	w1, d0
00000000000ba804	mov	x0, x19
00000000000ba808	bl	__ZN6CDText13SetLineHeightEi
00000000000ba80c	mov	w8, #0x80c
00000000000ba810	mov	w9, #0x823
00000000000ba814	cmp	w23, #0x0
00000000000ba818	csel	w19, w9, w8, ne
00000000000ba81c	mov	x0, x20
00000000000ba820	mov	x1, x19
00000000000ba824	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba828	cbz	w0, 0xba864
00000000000ba82c	mov	x0, x20
00000000000ba830	mov	x1, x19
00000000000ba834	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba838	bl	__ZNK9CDVariant5AsIntEv
00000000000ba83c	mov	x2, x0
00000000000ba840	adrp	x8, 1505 ; 0x69b000
00000000000ba844	add	x8, x8, #0x9c8
00000000000ba848	add	x8, x8, #0x10
00000000000ba84c	str	x8, [sp, #0x58]
00000000000ba850	add	x0, sp, #0x58
00000000000ba854	add	x1, sp, #0xa0
00000000000ba858	bl	__ZNK19TextStyleHelperBase22SetTextJustByCommandIDERK11CdSelectionj
00000000000ba85c	add	x0, sp, #0x58
00000000000ba860	bl	__ZN19TextStyleHelperBaseD2Ev
00000000000ba864	add	x0, sp, #0xa0
00000000000ba868	bl	__ZN11CdSelectionD2Ev
00000000000ba86c	b	0xbab54
00000000000ba870	mov	x0, x23
00000000000ba874	bl	__ZN18CDChemicalProperty10DeactivateEv
00000000000ba878	add	x1, x23, #0x10
00000000000ba87c	mov	x0, x23
00000000000ba880	mov	w2, #0x0
00000000000ba884	mov	w3, #0x0
00000000000ba888	bl	__ZN18CDChemicalProperty14UpdatePropertyERK11CDObjectSetI8CDObjectEbb
00000000000ba88c	mov	x0, x20
00000000000ba890	mov	w1, #0x81a
00000000000ba894	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba898	tbnz	w0, #0x0, 0xba8cc
00000000000ba89c	mov	x0, x20
00000000000ba8a0	mov	w1, #0x81c
00000000000ba8a4	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba8a8	tbnz	w0, #0x0, 0xba8cc
00000000000ba8ac	mov	x0, x20
00000000000ba8b0	mov	w1, #0x81e
00000000000ba8b4	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba8b8	tbnz	w0, #0x0, 0xba8cc
00000000000ba8bc	mov	x0, x20
00000000000ba8c0	mov	w1, #0x820
00000000000ba8c4	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba8c8	cbz	w0, 0xba9fc
00000000000ba8cc	eor	w8, w21, #0x1
00000000000ba8d0	orr	w8, w22, w8
00000000000ba8d4	tbz	w8, #0x0, 0xba8ec
00000000000ba8d8	cbz	w22, 0xba9fc
00000000000ba8dc	mov	x0, x19
00000000000ba8e0	mov	x1, x20
00000000000ba8e4	bl	__ZN6CDText22ApplyFontStyleSettingsERK11DocSettings
00000000000ba8e8	b	0xba9fc
00000000000ba8ec	ldr	x8, [x19]
00000000000ba8f0	ldr	x8, [x8, #0x50]
00000000000ba8f4	mov	x0, x19
00000000000ba8f8	mov	w1, #0x81a
00000000000ba8fc	blr	x8
00000000000ba900	bl	__ZNK9CDVariant5AsIntEv
00000000000ba904	sxth	w1, w0
00000000000ba908	add	x0, sp, #0x10
00000000000ba90c	bl	__ZN9CDVariantC1Ei
; ... (truncated 221 instructions)
```

### `CDText::Select()`

- **符号原名**：`__ZN6CDText6SelectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：321 行

```asm
00000000000b951c	sub	sp, sp, #0xb0
00000000000b9520	stp	x24, x23, [sp, #0x70]
00000000000b9524	stp	x22, x21, [sp, #0x80]
00000000000b9528	stp	x20, x19, [sp, #0x90]
00000000000b952c	stp	x29, x30, [sp, #0xa0]
00000000000b9530	add	x29, sp, #0xa0
00000000000b9534	cbz	x0, 0xb99a0
00000000000b9538	mov	x19, x0
00000000000b953c	ldr	x0, [x0, #0x70]
00000000000b9540	bl	__ZNK4Page20GetEditingTextObjectEv
00000000000b9544	mov	x21, x0
00000000000b9548	ldr	x8, [x19]
00000000000b954c	ldr	x8, [x8, #0x468]
00000000000b9550	mov	x0, x19
00000000000b9554	blr	x8
00000000000b9558	mov	x20, x0
00000000000b955c	ldr	x0, [x19, #0x190]
00000000000b9560	cbz	x0, 0xb9594
00000000000b9564	sub	x23, x29, #0x48
00000000000b9568	sub	x8, x29, #0x48
00000000000b956c	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000000b9570	ldur	x22, [x29, #-0x48]
00000000000b9574	add	x0, x23, #0x8
00000000000b9578	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b957c	cmp	x21, x19
00000000000b9580	b.eq	0xb958c
00000000000b9584	eor	w8, w20, #0x1
00000000000b9588	tbz	w8, #0x0, 0xb95a4
00000000000b958c	cbnz	x22, 0xb99a0
00000000000b9590	b	0xb9654
00000000000b9594	cmp	x21, x19
00000000000b9598	b.eq	0xb9654
00000000000b959c	eor	w8, w20, #0x1
00000000000b95a0	tbnz	w8, #0x0, 0xb9654
00000000000b95a4	adrp	x8, 1619 ; 0x70c000
00000000000b95a8	add	x8, x8, #0x820
00000000000b95ac	ldrh	w9, [x8]
00000000000b95b0	add	w9, w9, #0x1
00000000000b95b4	strh	w9, [x8]
00000000000b95b8	mov	w0, #0x20
00000000000b95bc	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b95c0	mov	x20, x0
00000000000b95c4	ldr	x8, [x19, #0x70]
00000000000b95c8	ldr	x1, [x8, #0x8]
00000000000b95cc	ldr	x8, [x19, #0x190]
00000000000b95d0	cmp	x8, #0x0
00000000000b95d4	mov	w8, #0xcc
00000000000b95d8	mov	w9, #0xe5
00000000000b95dc	csel	w2, w9, w8, eq
00000000000b95e0	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000b95e4	adrp	x8, 1481 ; 0x682000
00000000000b95e8	add	x8, x8, #0x60
00000000000b95ec	str	x8, [x20]
00000000000b95f0	str	x19, [x20, #0x18]
00000000000b95f4	ldr	x8, [x19]
00000000000b95f8	ldr	x8, [x8, #0x1c8]
00000000000b95fc	mov	x0, x19
00000000000b9600	mov	x1, x20
00000000000b9604	mov	w2, #0x1
00000000000b9608	blr	x8
00000000000b960c	ldr	x8, [x19]
00000000000b9610	ldr	x8, [x8, #0xb8]
00000000000b9614	mov	x0, x19
00000000000b9618	blr	x8
00000000000b961c	ldr	x0, [x19, #0x70]
00000000000b9620	mov	x1, x19
00000000000b9624	bl	__ZN4Page20SetEditingTextObjectEP6CDText
00000000000b9628	ldrsb	w8, [x19, #0x107]
00000000000b962c	tbnz	w8, #0x1f, 0xb9660
00000000000b9630	and	x21, x8, #0xff
00000000000b9634	cbnz	x21, 0xb9644
00000000000b9638	mov	w0, #0x1
00000000000b963c	bl	__ZN10UndoTyping24SetUndoableTypingStartedEb
00000000000b9640	ldrb	w8, [x19, #0x107]
00000000000b9644	tbnz	w8, #0x7, 0xb966c
00000000000b9648	and	x8, x8, #0xff
00000000000b964c	cbnz	w8, 0xb9750
00000000000b9650	b	0xb9674
00000000000b9654	mov	w0, #0x5
00000000000b9658	bl	__Z17PlayMacAlertSounds
00000000000b965c	b	0xb99a0
00000000000b9660	ldr	x21, [x19, #0xf8]
00000000000b9664	cbnz	x21, 0xb9644
00000000000b9668	b	0xb9638
00000000000b966c	ldr	w8, [x19, #0xf8]
00000000000b9670	cbnz	w8, 0xb9750
00000000000b9674	ldr	x8, [x19]
00000000000b9678	ldr	x8, [x8, #0x440]
00000000000b967c	mov	x0, x19
00000000000b9680	blr	x8
00000000000b9684	tbnz	w0, #0x0, 0xb9750
00000000000b9688	ldr	x20, [x19, #0x190]
00000000000b968c	mov	x0, x19
00000000000b9690	bl	__ZNK6CDText19GetChemicalPropertyEv
00000000000b9694	cbz	x0, 0xb96cc
00000000000b9698	ldp	x9, x8, [x19, #0x108]
00000000000b969c	sub	x8, x8, x9
00000000000b96a0	cmp	x8, #0x28
00000000000b96a4	b.eq	0xb9750
00000000000b96a8	ldr	x8, [x19]
00000000000b96ac	ldr	x9, [x8, #0x1f8]
00000000000b96b0	sub	x8, x29, #0x48
00000000000b96b4	mov	x0, x19
00000000000b96b8	blr	x9
00000000000b96bc	sub	x1, x29, #0x48
00000000000b96c0	mov	x0, x19
00000000000b96c4	bl	__ZN6CDText16SetTitleDefaultsERKN2cs15PointTemplate3DIdEE
00000000000b96c8	b	0xb9750
00000000000b96cc	cbnz	x20, 0xb9700
00000000000b96d0	ldr	x20, [x19, #0x70]
00000000000b96d4	ldr	x8, [x19]
00000000000b96d8	ldr	x9, [x8, #0x1f8]
00000000000b96dc	sub	x8, x29, #0x48
00000000000b96e0	mov	x0, x19
00000000000b96e4	blr	x9
00000000000b96e8	sub	x1, x29, #0x48
00000000000b96ec	mov	x0, x20
00000000000b96f0	mov	x2, #0x0
00000000000b96f4	bl	__ZNK4Page10FindCDAtomERKN2cs15PointTemplate3DIdEEPK6CDAtom
00000000000b96f8	mov	x20, x0
00000000000b96fc	cbz	x0, 0xb9698
00000000000b9700	ldr	x8, [x20, #0xf8]
00000000000b9704	cbnz	x8, 0xb9750
00000000000b9708	ldr	x0, [x19, #0x70]
00000000000b970c	ldp	x9, x8, [x0, #0x138]
00000000000b9710	cmp	x9, x8
00000000000b9714	b.eq	0xb9734
00000000000b9718	ldr	x10, [x9]
00000000000b971c	cmp	x10, x19
00000000000b9720	b.eq	0xb9734
00000000000b9724	add	x9, x9, #0x8
00000000000b9728	cmp	x9, x8
00000000000b972c	b.ne	0xb9718
00000000000b9730	mov	x9, x8
00000000000b9734	cmp	x9, x8
00000000000b9738	b.eq	0xb9744
00000000000b973c	mov	x1, x19
00000000000b9740	bl	__ZN4Page12RemoveObjectEP8CDObject
00000000000b9744	mov	x0, x19
00000000000b9748	mov	x1, x20
00000000000b974c	bl	__ZN6CDText16SetLabelDefaultsEP6CDAtom
00000000000b9750	ldr	x20, [x19, #0x108]
00000000000b9754	mov	x0, x19
00000000000b9758	bl	__ZNK8CDObject8GetScaleEv
00000000000b975c	add	x2, sp, #0x50
00000000000b9760	add	x3, sp, #0x48
00000000000b9764	mov	x1, x20
00000000000b9768	bl	__Z22GetFontHeightAndAscentPK8DocScaleNSt3__111__wrap_iterIPK19CaptionStyleElementEEPdS8_
00000000000b976c	add	x8, sp, #0x38
00000000000b9770	mov	x0, x19
00000000000b9774	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
00000000000b9778	ldr	x8, [x19, #0x70]
00000000000b977c	ldr	x20, [x8, #0x8]
00000000000b9780	add	x0, x20, #0x70
00000000000b9784	sub	x8, x29, #0x48
00000000000b9788	add	x1, sp, #0x38
00000000000b978c	bl	__ZN2csorERKNS_12RectTemplateIiEES3_
00000000000b9790	ldur	q0, [x29, #-0x48]
00000000000b9794	str	q0, [x20, #0x70]
00000000000b9798	ldr	d0, [x19, #0x1a0]
00000000000b979c	fcmp	d0, #0.0
00000000000b97a0	b.le	0xb97e8
00000000000b97a4	ldr	w20, [sp, #0x3c]
00000000000b97a8	mov	x0, x19
00000000000b97ac	bl	__ZNK8CDObject8GetScaleEv
00000000000b97b0	ldr	d0, [x19, #0x1a0]
00000000000b97b4	fcmp	d0, #0.0
00000000000b97b8	fmov	d1, #-0.50000000
00000000000b97bc	fmov	d2, #0.50000000
00000000000b97c0	fcsel	d1, d2, d1, ge
00000000000b97c4	ldr	d2, [x0, #0x8]
00000000000b97c8	fcmp	d2, #0.0
00000000000b97cc	fmov	d3, #1.00000000
00000000000b97d0	fcsel	d2, d3, d2, eq
00000000000b97d4	fdiv	d0, d0, d2
00000000000b97d8	fadd	d0, d1, d0
00000000000b97dc	fcvtzs	w8, d0
00000000000b97e0	add	w8, w20, w8
00000000000b97e4	str	w8, [sp, #0x44]
00000000000b97e8	ldr	x8, [x19, #0x70]
00000000000b97ec	ldr	x20, [x8, #0x8]
00000000000b97f0	add	x0, x20, #0x70
00000000000b97f4	sub	x8, x29, #0x48
00000000000b97f8	add	x1, sp, #0x38
00000000000b97fc	bl	__ZN2csorERKNS_12RectTemplateIiEES3_
00000000000b9800	ldur	q0, [x29, #-0x48]
00000000000b9804	str	q0, [x20, #0x70]
00000000000b9808	mov	x0, x19
00000000000b980c	bl	__ZNK8CDObject9IsUndoingEv
00000000000b9810	tbnz	w0, #0x0, 0xb9834
00000000000b9814	ldr	x8, [x19, #0x70]
00000000000b9818	ldr	x20, [x8, #0x8]
00000000000b981c	add	x1, x20, #0x70
00000000000b9820	add	x0, x20, #0x90
00000000000b9824	sub	x8, x29, #0x48
00000000000b9828	bl	__ZN2csorERKNS_12RectTemplateIiEES3_
00000000000b982c	ldur	q0, [x29, #-0x48]
00000000000b9830	str	q0, [x20, #0x90]
00000000000b9834	ldr	x20, [x19, #0x70]
00000000000b9838	sub	x8, x29, #0x48
00000000000b983c	mov	x0, x19
00000000000b9840	bl	__ZN3Ter7SCreateEP6CDText
00000000000b9844	ldur	x1, [x29, #-0x48]
00000000000b9848	stur	xzr, [x29, #-0x48]
00000000000b984c	mov	x0, x20
00000000000b9850	bl	__ZN4Page19SetActiveTextEditorEP3Ter
00000000000b9854	ldur	x0, [x29, #-0x48]
00000000000b9858	stur	xzr, [x29, #-0x48]
00000000000b985c	cbz	x0, 0xb986c
00000000000b9860	ldr	x8, [x0]
00000000000b9864	ldr	x8, [x8, #0x8]
00000000000b9868	blr	x8
00000000000b986c	ldr	x0, [x19, #0x70]
00000000000b9870	bl	__ZNK4Page19GetActiveTextEditorEv
00000000000b9874	ldr	x8, [x0]
00000000000b9878	ldr	x8, [x8, #0x98]
00000000000b987c	blr	x8
00000000000b9880	ldr	x8, [x19, #0x70]
00000000000b9884	ldr	x0, [x8, #0x8]
00000000000b9888	bl	__Z12InvalEditRecP12DocumentBase
00000000000b988c	ldr	x8, [x19, #0x190]
00000000000b9890	cbz	x8, 0xb9924
00000000000b9894	sub	x9, x29, #0x48
00000000000b9898	stp	xzr, xzr, [x29, #-0x40]
00000000000b989c	add	x9, x9, #0x8
00000000000b98a0	stur	x9, [x29, #-0x48]
00000000000b98a4	str	x8, [sp, #0x8]
00000000000b98a8	sub	x0, x29, #0x48
00000000000b98ac	add	x1, sp, #0x8
00000000000b98b0	add	x2, sp, #0x8
00000000000b98b4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000b98b8	add	x8, sp, #0x8
00000000000b98bc	sub	x0, x29, #0x48
00000000000b98c0	bl	__Z8Alpha_ABRK11CDObjectSetI6CDAtomE
00000000000b98c4	add	x8, sp, #0x20
00000000000b98c8	add	x0, sp, #0x8
00000000000b98cc	bl	__ZNK11CDObjectSetI6CDBondE10GetCurRectEv
00000000000b98d0	ldr	x1, [sp, #0x10]
00000000000b98d4	add	x0, sp, #0x8
00000000000b98d8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b98dc	adrp	x0, 1372 ; 0x615000
00000000000b98e0	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
00000000000b98e4	bl	__Z14GetPrefIntegerPKc
00000000000b98e8	ldr	q0, [sp, #0x20]
00000000000b98ec	dup.4s	v1, w0
00000000000b98f0	sub.4s	v2, v0, v1
00000000000b98f4	add.4s	v0, v0, v1
00000000000b98f8	mov.d	v2[1], v0[1]
00000000000b98fc	str	q2, [sp, #0x20]
00000000000b9900	ldr	x0, [x19, #0x70]
; ... (truncated 71 instructions)
```

### `CDText::SetText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN6CDText7SetTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：257 行

```asm
00000000000b4cb8	sub	sp, sp, #0x80
00000000000b4cbc	stp	x24, x23, [sp, #0x40]
00000000000b4cc0	stp	x22, x21, [sp, #0x50]
00000000000b4cc4	stp	x20, x19, [sp, #0x60]
00000000000b4cc8	stp	x29, x30, [sp, #0x70]
00000000000b4ccc	add	x29, sp, #0x70
00000000000b4cd0	mov	x20, x2
00000000000b4cd4	mov	x21, x1
00000000000b4cd8	mov	x19, x0
00000000000b4cdc	add	x22, x0, #0xf0
00000000000b4ce0	ldrb	w8, [x1, #0x17]
00000000000b4ce4	sxtb	w9, w8
00000000000b4ce8	ldr	x10, [x1, #0x8]
00000000000b4cec	cmp	w9, #0x0
00000000000b4cf0	csel	x2, x10, x8, lt
00000000000b4cf4	ldrb	w9, [x0, #0x107]
00000000000b4cf8	sxtb	w24, w9
00000000000b4cfc	ldr	x23, [x0, #0xf8]
00000000000b4d00	cmp	w24, #0x0
00000000000b4d04	csel	x9, x23, x9, lt
00000000000b4d08	cmp	x2, x9
00000000000b4d0c	b.ne	0xb4d5c
00000000000b4d10	ldr	x9, [x22]
00000000000b4d14	cmp	w24, #0x0
00000000000b4d18	csel	x1, x9, x22, lt
00000000000b4d1c	tbnz	w8, #0x7, 0xb4d50
00000000000b4d20	cbz	x2, 0xb506c
00000000000b4d24	sub	x8, x8, #0x1
00000000000b4d28	mov	x9, x21
00000000000b4d2c	ldrb	w10, [x9], #0x1
00000000000b4d30	ldrb	w11, [x1], #0x1
00000000000b4d34	cmp	w10, w11
00000000000b4d38	ccmp	x8, #0x0, #0x4, eq
00000000000b4d3c	sub	x8, x8, #0x1
00000000000b4d40	b.ne	0xb4d2c
00000000000b4d44	cmp	w10, w11
00000000000b4d48	b.ne	0xb4d5c
00000000000b4d4c	b	0xb506c
00000000000b4d50	ldr	x0, [x21]
00000000000b4d54	bl	0x575e84 ; symbol stub for: _memcmp
00000000000b4d58	cbz	w0, 0xb506c
00000000000b4d5c	tbnz	w24, #0x1f, 0xb4d74
00000000000b4d60	ldr	q0, [x22]
00000000000b4d64	str	q0, [sp, #0x20]
00000000000b4d68	ldr	x8, [x22, #0x10]
00000000000b4d6c	str	x8, [sp, #0x30]
00000000000b4d70	b	0xb4d84
00000000000b4d74	ldr	x1, [x22]
00000000000b4d78	add	x0, sp, #0x20
00000000000b4d7c	mov	x2, x23
00000000000b4d80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000b4d84	mov	x23, #0x2600
00000000000b4d88	movk	x23, #0x1, lsl #32
00000000000b4d8c	ldrb	w9, [sp, #0x37]
00000000000b4d90	sxtb	w8, w9
00000000000b4d94	ldp	x10, x11, [sp, #0x20]
00000000000b4d98	cmp	w8, #0x0
00000000000b4d9c	add	x8, sp, #0x20
00000000000b4da0	csel	x8, x10, x8, lt
00000000000b4da4	csel	x9, x11, x9, lt
00000000000b4da8	sub	x11, x8, #0x1
00000000000b4dac	mov	w12, #0x1
00000000000b4db0	mov	x10, x9
00000000000b4db4	cbz	x10, 0xb4de4
00000000000b4db8	ldrb	w13, [x11, x10]
00000000000b4dbc	lsl	x14, x12, x13
00000000000b4dc0	and	x14, x14, x23
00000000000b4dc4	sub	x10, x10, #0x1
00000000000b4dc8	cmp	x13, #0x3f
00000000000b4dcc	ccmp	x14, #0x0, #0x4, ls
00000000000b4dd0	b.ne	0xb4db4
00000000000b4dd4	cmn	x10, #0x1
00000000000b4dd8	b.eq	0xb4de4
00000000000b4ddc	add	x1, x10, #0x1
00000000000b4de0	b	0xb4e24
00000000000b4de4	cbz	x9, 0xb4e20
00000000000b4de8	mov	x10, #0x0
00000000000b4dec	mov	w11, #0x1
00000000000b4df0	ldrb	w12, [x8, x10]
00000000000b4df4	lsl	x13, x11, x12
00000000000b4df8	and	x13, x13, x23
00000000000b4dfc	cmp	x12, #0x3f
00000000000b4e00	ccmp	x13, #0x0, #0x4, ls
00000000000b4e04	b.eq	0xb4e18
00000000000b4e08	add	x10, x10, #0x1
00000000000b4e0c	cmp	x9, x10
00000000000b4e10	b.ne	0xb4df0
00000000000b4e14	b	0xb4e20
00000000000b4e18	cmn	x10, #0x1
00000000000b4e1c	b.ne	0xb4e30
00000000000b4e20	mov	x1, #0x0
00000000000b4e24	add	x0, sp, #0x20
00000000000b4e28	mov	x2, #-0x1
00000000000b4e2c	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000000b4e30	ldrsb	w8, [x21, #0x17]
00000000000b4e34	tbnz	w8, #0x1f, 0xb4e4c
00000000000b4e38	ldr	q0, [x21]
00000000000b4e3c	str	q0, [sp]
00000000000b4e40	ldr	x8, [x21, #0x10]
00000000000b4e44	str	x8, [sp, #0x10]
00000000000b4e48	b	0xb4e58
00000000000b4e4c	ldp	x1, x2, [x21]
00000000000b4e50	mov	x0, sp
00000000000b4e54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000b4e58	ldrb	w9, [sp, #0x17]
00000000000b4e5c	sxtb	w8, w9
00000000000b4e60	ldp	x10, x11, [sp]
00000000000b4e64	cmp	w8, #0x0
00000000000b4e68	mov	x8, sp
00000000000b4e6c	csel	x8, x10, x8, lt
00000000000b4e70	csel	x9, x11, x9, lt
00000000000b4e74	sub	x11, x8, #0x1
00000000000b4e78	mov	w12, #0x1
00000000000b4e7c	mov	x10, x9
00000000000b4e80	cbz	x10, 0xb4eb0
00000000000b4e84	ldrb	w13, [x11, x10]
00000000000b4e88	lsl	x14, x12, x13
00000000000b4e8c	and	x14, x14, x23
00000000000b4e90	sub	x10, x10, #0x1
00000000000b4e94	cmp	x13, #0x3f
00000000000b4e98	ccmp	x14, #0x0, #0x4, ls
00000000000b4e9c	b.ne	0xb4e80
00000000000b4ea0	cmn	x10, #0x1
00000000000b4ea4	b.eq	0xb4eb0
00000000000b4ea8	add	x1, x10, #0x1
00000000000b4eac	b	0xb4ef0
00000000000b4eb0	cbz	x9, 0xb4eec
00000000000b4eb4	mov	x10, #0x0
00000000000b4eb8	mov	w11, #0x1
00000000000b4ebc	ldrb	w12, [x8, x10]
00000000000b4ec0	lsl	x13, x11, x12
00000000000b4ec4	and	x13, x13, x23
00000000000b4ec8	cmp	x12, #0x3f
00000000000b4ecc	ccmp	x13, #0x0, #0x4, ls
00000000000b4ed0	b.eq	0xb4ee4
00000000000b4ed4	add	x10, x10, #0x1
00000000000b4ed8	cmp	x9, x10
00000000000b4edc	b.ne	0xb4ebc
00000000000b4ee0	b	0xb4eec
00000000000b4ee4	cmn	x10, #0x1
00000000000b4ee8	b.ne	0xb4efc
00000000000b4eec	mov	x1, #0x0
00000000000b4ef0	mov	x0, sp
00000000000b4ef4	mov	x2, #-0x1
00000000000b4ef8	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000000b4efc	mov	x0, x22
00000000000b4f00	mov	x1, x21
00000000000b4f04	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000b4f08	ldrb	w8, [sp, #0x17]
00000000000b4f0c	sxtb	w9, w8
00000000000b4f10	ldr	x10, [sp, #0x8]
00000000000b4f14	cmp	w9, #0x0
00000000000b4f18	csel	x2, x10, x8, lt
00000000000b4f1c	ldrb	w10, [sp, #0x37]
00000000000b4f20	sxtb	w9, w10
00000000000b4f24	ldr	x11, [sp, #0x28]
00000000000b4f28	cmp	w9, #0x0
00000000000b4f2c	csel	x10, x11, x10, lt
00000000000b4f30	cmp	x2, x10
00000000000b4f34	b.ne	0xb4fb0
00000000000b4f38	ldr	x10, [sp, #0x20]
00000000000b4f3c	cmp	w9, #0x0
00000000000b4f40	add	x9, sp, #0x20
00000000000b4f44	csel	x1, x10, x9, lt
00000000000b4f48	tbnz	w8, #0x7, 0xb4fa4
00000000000b4f4c	cbz	x2, 0xb4f78
00000000000b4f50	sub	x8, x8, #0x1
00000000000b4f54	mov	x9, sp
00000000000b4f58	ldrb	w10, [x9], #0x1
00000000000b4f5c	ldrb	w11, [x1], #0x1
00000000000b4f60	cmp	w10, w11
00000000000b4f64	ccmp	x8, #0x0, #0x4, eq
00000000000b4f68	sub	x8, x8, #0x1
00000000000b4f6c	b.ne	0xb4f58
00000000000b4f70	cmp	w10, w11
00000000000b4f74	b.ne	0xb4fb0
00000000000b4f78	ldr	x8, [x19, #0x70]
00000000000b4f7c	add	x0, x8, #0x518
00000000000b4f80	bl	__ZNK12CdAllObjects19InvalidateChemistryEv
00000000000b4f84	ldr	x8, [x19, #0x70]
00000000000b4f88	add	x0, x8, #0x2b8
00000000000b4f8c	bl	__ZNK13CdLassoedOnly19InvalidateChemistryEv
00000000000b4f90	ldr	x8, [x19]
00000000000b4f94	ldr	x8, [x8, #0x440]
00000000000b4f98	mov	x0, x19
00000000000b4f9c	blr	x8
00000000000b4fa0	b	0xb5038
00000000000b4fa4	ldr	x0, [sp]
00000000000b4fa8	bl	0x575e84 ; symbol stub for: _memcmp
00000000000b4fac	cbz	w0, 0xb4f78
00000000000b4fb0	ldr	x0, [x19, #0x190]
00000000000b4fb4	cbz	x0, 0xb4fc0
00000000000b4fb8	bl	__ZN6CDAtom8ModifiedEv
00000000000b4fbc	b	0xb4fd0
00000000000b4fc0	ldr	x8, [x19]
00000000000b4fc4	ldr	x8, [x8, #0x1c0]
00000000000b4fc8	mov	x0, x19
00000000000b4fcc	blr	x8
00000000000b4fd0	ldr	x8, [x19]
00000000000b4fd4	ldr	x8, [x8, #0xb0]
00000000000b4fd8	mov	x0, x19
00000000000b4fdc	blr	x8
00000000000b4fe0	tbnz	w20, #0x0, 0xb5010
00000000000b4fe4	ldr	x8, [x19, #0x190]
00000000000b4fe8	cbz	x8, 0xb5000
00000000000b4fec	ldr	x8, [x19]
00000000000b4ff0	ldr	x8, [x8, #0x348]
00000000000b4ff4	mov	x0, x19
00000000000b4ff8	blr	x8
00000000000b4ffc	b	0xb5010
00000000000b5000	ldr	x8, [x19, #0x1b0]
00000000000b5004	cbz	x8, 0xb5010
00000000000b5008	mov	x0, x19
00000000000b500c	bl	__ZN6CDText11ClearParserEv
00000000000b5010	ldr	x8, [x19, #0x70]
00000000000b5014	add	x0, x8, #0x518
00000000000b5018	bl	__ZNK12CdAllObjects19InvalidateChemistryEv
00000000000b501c	ldr	x8, [x19, #0x70]
00000000000b5020	add	x0, x8, #0x2b8
00000000000b5024	bl	__ZNK13CdLassoedOnly19InvalidateChemistryEv
00000000000b5028	ldr	x8, [x19]
00000000000b502c	ldr	x8, [x8, #0x440]
00000000000b5030	mov	x0, x19
00000000000b5034	blr	x8
00000000000b5038	tbnz	w0, #0x0, 0xb5044
00000000000b503c	ldr	x8, [x19, #0x190]
00000000000b5040	cbz	x8, 0xb504c
00000000000b5044	mov	x0, x19
00000000000b5048	bl	__Z19UpdateAltGroupNodesPK6CDText
00000000000b504c	ldrsb	w8, [sp, #0x17]
00000000000b5050	tbz	w8, #0x1f, 0xb505c
00000000000b5054	ldr	x0, [sp]
00000000000b5058	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b505c	ldrsb	w8, [sp, #0x37]
00000000000b5060	tbz	w8, #0x1f, 0xb506c
00000000000b5064	ldr	x0, [sp, #0x20]
00000000000b5068	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b506c	ldp	x29, x30, [sp, #0x70]
00000000000b5070	ldp	x20, x19, [sp, #0x60]
00000000000b5074	ldp	x22, x21, [sp, #0x50]
00000000000b5078	ldp	x24, x23, [sp, #0x40]
00000000000b507c	add	sp, sp, #0x80
00000000000b5080	ret
00000000000b5084	b	0xb5088
00000000000b5088	mov	x19, x0
00000000000b508c	b	0xb50a4
00000000000b5090	mov	x19, x0
00000000000b5094	ldrsb	w8, [sp, #0x17]
00000000000b5098	tbz	w8, #0x1f, 0xb50a4
00000000000b509c	ldr	x0, [sp]
; ... (truncated 7 instructions)
```

### `CDText::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN6CDText9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：254 行

```asm
00000000000b90b8	sub	sp, sp, #0x90
00000000000b90bc	stp	d9, d8, [sp, #0x30]
00000000000b90c0	stp	x26, x25, [sp, #0x40]
00000000000b90c4	stp	x24, x23, [sp, #0x50]
00000000000b90c8	stp	x22, x21, [sp, #0x60]
00000000000b90cc	stp	x20, x19, [sp, #0x70]
00000000000b90d0	stp	x29, x30, [sp, #0x80]
00000000000b90d4	add	x29, sp, #0x80
00000000000b90d8	mov	x20, x1
00000000000b90dc	mov	x19, x0
00000000000b90e0	bl	__ZNK6CDText17IsChargeOrRadicalEv
00000000000b90e4	cbz	w0, 0xb9110
00000000000b90e8	add	x8, x19, #0xf0
00000000000b90ec	ldrsb	w9, [x19, #0x107]
00000000000b90f0	tbz	w9, #0x1f, 0xb90f8
00000000000b90f4	ldr	x8, [x8]
00000000000b90f8	ldrb	w8, [x8]
00000000000b90fc	cmp	w8, #0x3a
00000000000b9100	b.ne	0xb9138
00000000000b9104	mov	x23, #0x0
00000000000b9108	mov	w25, #0x0
00000000000b910c	b	0xb9170
00000000000b9110	mov	x0, x19
00000000000b9114	mov	x1, x20
00000000000b9118	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
00000000000b911c	mov	x23, #0x0
00000000000b9120	mov	w25, #0x0
00000000000b9124	mov	x21, #0x0
00000000000b9128	mov	w24, #0x0
00000000000b912c	mov	x22, #0x0
00000000000b9130	cbnz	x19, 0xb917c
00000000000b9134	b	0xb91a4
00000000000b9138	ldr	x8, [x19, #0x70]
00000000000b913c	add	x0, x8, #0x2b8
00000000000b9140	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
00000000000b9144	cmp	w0, #0x1
00000000000b9148	cset	w25, eq
00000000000b914c	b.ne	0xb916c
00000000000b9150	ldr	x8, [x19, #0x70]
00000000000b9154	add	x0, x8, #0x518
00000000000b9158	mov	x1, x19
00000000000b915c	bl	__ZNK11CdSelection25FindClosestObjectToSymbolEP8CDObject
00000000000b9160	mov	x23, x0
00000000000b9164	mov	w25, #0x1
00000000000b9168	b	0xb9170
00000000000b916c	mov	x23, #0x0
00000000000b9170	mov	x0, x19
00000000000b9174	mov	x1, x20
00000000000b9178	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
00000000000b917c	adrp	x1, 1480 ; 0x681000
00000000000b9180	add	x1, x1, #0xf18
00000000000b9184	adrp	x2, 1501 ; 0x696000
00000000000b9188	add	x2, x2, #0x428
00000000000b918c	mov	x0, x19
00000000000b9190	mov	x3, #0x0
00000000000b9194	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000b9198	mov	x22, x0
00000000000b919c	mov	x21, x23
00000000000b91a0	mov	x24, x25
00000000000b91a4	ldr	x8, [x19, #0x70]
00000000000b91a8	ldr	x0, [x8, #0x8]
00000000000b91ac	bl	__ZNK12DocumentBase9UndoLabelEv
00000000000b91b0	ldr	x8, [x19, #0x190]
00000000000b91b4	cmp	w0, #0xcd
00000000000b91b8	b.ne	0xb9260
00000000000b91bc	cbz	x8, 0xb91d0
00000000000b91c0	adrp	x8, 1619 ; 0x70c000
00000000000b91c4	add	x8, x8, #0x782
00000000000b91c8	ldrb	w8, [x8]
00000000000b91cc	cbz	w8, 0xb9264
00000000000b91d0	mov	x0, x19
00000000000b91d4	mov	x1, x20
00000000000b91d8	mov	x2, #0x0
00000000000b91dc	bl	__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_
00000000000b91e0	ldr	x8, [x19]
00000000000b91e4	ldr	x9, [x8, #0x1f8]
00000000000b91e8	add	x23, sp, #0x18
00000000000b91ec	add	x8, sp, #0x18
00000000000b91f0	mov	x0, x19
00000000000b91f4	blr	x9
00000000000b91f8	ld1r.2d	{ v0 }, [x23], #8
00000000000b91fc	ldr	d1, [x23]
00000000000b9200	ldp	q2, q3, [x20]
00000000000b9204	fmul.2d	v1, v3, v1[0]
00000000000b9208	fmla.2d	v1, v0, v2
00000000000b920c	ldr	q0, [x20, #0x20]
00000000000b9210	fadd.2d	v0, v0, v1
00000000000b9214	ldr	d1, [sp, #0x28]
00000000000b9218	ldr	d2, [x19, #0x150]
00000000000b921c	fcmp	d0, d2
00000000000b9220	b.ne	0xb9240
00000000000b9224	ldr	d2, [x19, #0x158]
00000000000b9228	mov	d3, v0[1]
00000000000b922c	fcmp	d3, d2
00000000000b9230	b.ne	0xb9240
00000000000b9234	ldr	d2, [x19, #0x160]
00000000000b9238	fcmp	d1, d2
00000000000b923c	b.eq	0xb9248
00000000000b9240	str	q0, [x19, #0x150]
00000000000b9244	str	d1, [x19, #0x160]
00000000000b9248	ldr	x8, [x19]
00000000000b924c	ldr	x8, [x8, #0xb0]
00000000000b9250	mov	x0, x19
00000000000b9254	blr	x8
00000000000b9258	cbnz	x22, 0xb92f0
00000000000b925c	b	0xb9304
00000000000b9260	cbz	x8, 0xb930c
00000000000b9264	cbz	x22, 0xb933c
00000000000b9268	adrp	x8, 1619 ; 0x70c000
00000000000b926c	add	x8, x8, #0x782
00000000000b9270	ldrb	w8, [x8]
00000000000b9274	cbz	w8, 0xb9288
00000000000b9278	mov	x0, x19
00000000000b927c	mov	x1, x20
00000000000b9280	mov	x2, #0x0
00000000000b9284	bl	__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_
00000000000b9288	ldr	x8, [x19]
00000000000b928c	ldr	x9, [x8, #0x1f8]
00000000000b9290	add	x23, sp, #0x18
00000000000b9294	add	x8, sp, #0x18
00000000000b9298	mov	x0, x19
00000000000b929c	blr	x9
00000000000b92a0	ld1r.2d	{ v0 }, [x23], #8
00000000000b92a4	ldr	d1, [x23]
00000000000b92a8	ldp	q2, q3, [x20]
00000000000b92ac	fmul.2d	v1, v3, v1[0]
00000000000b92b0	fmla.2d	v1, v0, v2
00000000000b92b4	ldr	q0, [x20, #0x20]
00000000000b92b8	fadd.2d	v0, v0, v1
00000000000b92bc	ldr	d1, [sp, #0x28]
00000000000b92c0	ldr	d2, [x19, #0x150]
00000000000b92c4	fcmp	d0, d2
00000000000b92c8	b.ne	0xb92e8
00000000000b92cc	ldr	d2, [x19, #0x158]
00000000000b92d0	mov	d3, v0[1]
00000000000b92d4	fcmp	d3, d2
00000000000b92d8	b.ne	0xb92e8
00000000000b92dc	ldr	d2, [x19, #0x160]
00000000000b92e0	fcmp	d1, d2
00000000000b92e4	b.eq	0xb92f0
00000000000b92e8	str	q0, [x19, #0x150]
00000000000b92ec	str	d1, [x19, #0x160]
00000000000b92f0	ldr	x8, [x22]
00000000000b92f4	ldr	x8, [x8, #0x4a8]
00000000000b92f8	mov	x0, x22
00000000000b92fc	mov	x1, x20
00000000000b9300	blr	x8
00000000000b9304	cbnz	w24, 0xb93c8
00000000000b9308	b	0xb9474
00000000000b930c	mov	w0, #0x38
00000000000b9310	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b9314	mov	x23, x0
00000000000b9318	mov	x1, x19
00000000000b931c	bl	__ZN14UndoMoveObjectC1EP8CDObject
00000000000b9320	ldr	x8, [x19]
00000000000b9324	ldr	x8, [x8, #0x1c8]
00000000000b9328	mov	x0, x19
00000000000b932c	mov	x1, x23
00000000000b9330	mov	w2, #0x0
00000000000b9334	blr	x8
00000000000b9338	cbnz	x22, 0xb9268
00000000000b933c	ldr	x8, [x19]
00000000000b9340	ldr	x9, [x8, #0x1f8]
00000000000b9344	add	x8, sp, #0x18
00000000000b9348	mov	x0, x19
00000000000b934c	blr	x9
00000000000b9350	ldp	d0, d1, [sp, #0x18]
00000000000b9354	ldp	d2, d3, [x20, #0x10]
00000000000b9358	fmul	d2, d2, d1
00000000000b935c	ldp	d4, d5, [x20]
00000000000b9360	fmadd	d2, d4, d0, d2
00000000000b9364	ldp	d4, d6, [x20, #0x20]
00000000000b9368	fadd	d8, d4, d2
00000000000b936c	fmul	d1, d1, d3
00000000000b9370	fmadd	d0, d5, d0, d1
00000000000b9374	fadd	d9, d6, d0
00000000000b9378	ldr	x8, [x19]
00000000000b937c	ldr	x9, [x8, #0x1f8]
00000000000b9380	add	x8, sp, #0x18
00000000000b9384	mov	x0, x19
00000000000b9388	blr	x9
00000000000b938c	ldr	d0, [sp, #0x18]
00000000000b9390	fsub	d8, d8, d0
00000000000b9394	ldr	x8, [x19]
00000000000b9398	ldr	x9, [x8, #0x1f8]
00000000000b939c	mov	x8, sp
00000000000b93a0	mov	x0, x19
00000000000b93a4	blr	x9
00000000000b93a8	ldr	d0, [sp, #0x8]
00000000000b93ac	fsub	d1, d9, d0
00000000000b93b0	ldr	x8, [x19]
00000000000b93b4	ldr	x8, [x8, #0x4a0]
00000000000b93b8	mov	x0, x19
00000000000b93bc	fmov	d0, d8
00000000000b93c0	blr	x8
00000000000b93c4	cbz	w24, 0xb9474
00000000000b93c8	ldr	x8, [x19, #0x70]
00000000000b93cc	add	x0, x8, #0x518
00000000000b93d0	mov	x1, x19
00000000000b93d4	bl	__ZNK11CdSelection25FindClosestObjectToSymbolEP8CDObject
00000000000b93d8	mov	x20, x0
00000000000b93dc	cbz	x21, 0xb9428
00000000000b93e0	cmp	x21, x20
00000000000b93e4	b.eq	0xb9428
00000000000b93e8	ldr	x8, [x21]
00000000000b93ec	ldr	x8, [x8, #0x348]
00000000000b93f0	mov	x0, x21
00000000000b93f4	blr	x8
00000000000b93f8	adrp	x1, 1498 ; 0x693000
00000000000b93fc	add	x1, x1, #0x818
00000000000b9400	adrp	x2, 1500 ; 0x695000
00000000000b9404	add	x2, x2, #0xa68
00000000000b9408	mov	x0, x21
00000000000b940c	mov	x3, #0x0
00000000000b9410	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000b9414	cbz	x0, 0xb9428
00000000000b9418	mov	x1, #0x0
00000000000b941c	mov	w2, #0x0
00000000000b9420	mov	x3, #0x0
00000000000b9424	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000000b9428	cbz	x20, 0xb9474
00000000000b942c	cmp	x21, x20
00000000000b9430	b.eq	0xb9474
00000000000b9434	ldr	x8, [x20]
00000000000b9438	ldr	x8, [x8, #0x348]
00000000000b943c	mov	x0, x20
00000000000b9440	blr	x8
00000000000b9444	adrp	x1, 1498 ; 0x693000
00000000000b9448	add	x1, x1, #0x818
00000000000b944c	adrp	x2, 1500 ; 0x695000
00000000000b9450	add	x2, x2, #0xa68
00000000000b9454	mov	x0, x20
00000000000b9458	mov	x3, #0x0
00000000000b945c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000b9460	cbz	x0, 0xb9474
00000000000b9464	mov	x1, #0x0
00000000000b9468	mov	w2, #0x0
00000000000b946c	mov	x3, #0x0
00000000000b9470	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000000b9474	ldr	x0, [x19, #0x70]
00000000000b9478	bl	__ZN4Page19ResetChargedObjectsEv
00000000000b947c	ldp	x29, x30, [sp, #0x80]
00000000000b9480	ldp	x20, x19, [sp, #0x70]
00000000000b9484	ldp	x22, x21, [sp, #0x60]
00000000000b9488	ldp	x24, x23, [sp, #0x50]
00000000000b948c	ldp	x26, x25, [sp, #0x40]
00000000000b9490	ldp	d9, d8, [sp, #0x30]
00000000000b9494	add	sp, sp, #0x90
00000000000b9498	ret
00000000000b949c	mov	x19, x0
; ... (truncated 4 instructions)
```

### `CDText::CDText(Page*, CDText const*, bool)`

- **符号原名**：`__ZN6CDTextC2EP4PagePKS_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：196 行

```asm
00000000000b6428	sub	sp, sp, #0x90
00000000000b642c	stp	x26, x25, [sp, #0x40]
00000000000b6430	stp	x24, x23, [sp, #0x50]
00000000000b6434	stp	x22, x21, [sp, #0x60]
00000000000b6438	stp	x20, x19, [sp, #0x70]
00000000000b643c	stp	x29, x30, [sp, #0x80]
00000000000b6440	add	x29, sp, #0x80
00000000000b6444	mov	x24, x3
00000000000b6448	mov	x22, x2
00000000000b644c	mov	x23, x1
00000000000b6450	mov	x19, x0
00000000000b6454	bl	__ZN8CDObjectC2EP4Page
00000000000b6458	movi.2d	v0, #0000000000000000
00000000000b645c	mov	x25, x0
00000000000b6460	str	q0, [x25, #0xf0]!
00000000000b6464	adrp	x8, 1483 ; 0x681000
00000000000b6468	add	x8, x8, #0xa20
00000000000b646c	str	x8, [x0]
00000000000b6470	strb	wzr, [x0, #0x1c8]
00000000000b6474	add	x20, x0, #0x108
00000000000b6478	strb	wzr, [x0, #0x1d0]
00000000000b647c	stp	q0, q0, [x0, #0x100]
00000000000b6480	stp	q0, q0, [x0, #0x120]
00000000000b6484	stp	q0, q0, [x0, #0x140]
00000000000b6488	stp	q0, q0, [x0, #0x160]
00000000000b648c	str	xzr, [x0, #0x180]
00000000000b6490	mov	w8, #0x1
00000000000b6494	str	w8, [x0, #0x1d8]
00000000000b6498	add	x21, x0, #0x200
00000000000b649c	stp	q0, q0, [x0, #0x1e0]
00000000000b64a0	mov	x0, x21
00000000000b64a4	mov	x1, #0x0
00000000000b64a8	mov	x2, #0x0
00000000000b64ac	bl	0x5737e4 ; symbol stub for: __ZN12SubscriptionC1EyP15BroadcasterBase
00000000000b64b0	mov	x0, x19
00000000000b64b4	bl	__ZN6CDText4InitEv
00000000000b64b8	cbz	x22, 0xb65c4
00000000000b64bc	add	x1, x22, #0x98
00000000000b64c0	mov	x0, x19
00000000000b64c4	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000000b64c8	cmp	x19, x22
00000000000b64cc	b.eq	0xb64f0
00000000000b64d0	ldp	x1, x2, [x22, #0x108]
00000000000b64d4	sub	x8, x2, x1
00000000000b64d8	asr	x8, x8, #3
00000000000b64dc	mov	x9, #-0x3333333333333334
00000000000b64e0	movk	x9, #0xcccd
00000000000b64e4	mul	x3, x8, x9
00000000000b64e8	mov	x0, x20
00000000000b64ec	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000000b64f0	add	x1, x22, #0x138
00000000000b64f4	mov	x0, x19
00000000000b64f8	bl	__ZN6CDText13SetLineStartsERKNSt3__16vectorItNS0_9allocatorItEEEE
00000000000b64fc	ldr	w8, [x22, #0x188]
00000000000b6500	str	w8, [x19, #0x188]
00000000000b6504	ldrb	w8, [x22, #0x1a8]
00000000000b6508	strb	w8, [x19, #0x1a8]
00000000000b650c	ldrh	w8, [x22, #0x198]
00000000000b6510	strh	w8, [x19, #0x198]
00000000000b6514	ldr	d0, [x22, #0x1a0]
00000000000b6518	str	d0, [x19, #0x1a0]
00000000000b651c	ldr	x8, [x22]
00000000000b6520	ldr	x9, [x8, #0x1f8]
00000000000b6524	add	x8, sp, #0x10
00000000000b6528	mov	x0, x22
00000000000b652c	blr	x9
00000000000b6530	add	x8, x19, #0x168
00000000000b6534	ldr	q0, [sp, #0x10]
00000000000b6538	str	q0, [x19, #0x150]
00000000000b653c	ldr	d0, [sp, #0x20]
00000000000b6540	str	d0, [x19, #0x160]
00000000000b6544	add	x9, x22, #0x168
00000000000b6548	ldp	q0, q1, [x9]
00000000000b654c	stp	q0, q1, [x8]
00000000000b6550	add	x1, x22, #0xf0
00000000000b6554	ldr	x8, [x19]
00000000000b6558	ldr	x8, [x8, #0x480]
00000000000b655c	mov	x0, x19
00000000000b6560	mov	w2, #0x0
00000000000b6564	blr	x8
00000000000b6568	cbz	w24, 0xb6580
00000000000b656c	ldr	x1, [x22, #0x30]
00000000000b6570	ldr	x8, [x19]
00000000000b6574	ldr	x8, [x8, #0x1a0]
00000000000b6578	mov	x0, x19
00000000000b657c	blr	x8
00000000000b6580	ldr	x8, [x22]
00000000000b6584	ldr	x8, [x8, #0x468]
00000000000b6588	mov	x0, x22
00000000000b658c	blr	x8
00000000000b6590	strb	w0, [sp, #0x10]
00000000000b6594	ldr	x8, [x19]
00000000000b6598	ldr	x8, [x8, #0x498]
00000000000b659c	add	x1, sp, #0x10
00000000000b65a0	mov	x0, x19
00000000000b65a4	blr	x8
00000000000b65a8	ldrh	w8, [x22, #0x1c0]
00000000000b65ac	strh	w8, [x19, #0x1c0]
00000000000b65b0	ldrb	w8, [x22, #0x1c2]
00000000000b65b4	strb	w8, [x19, #0x1c2]
00000000000b65b8	ldr	w8, [x22, #0x1d8]
00000000000b65bc	str	w8, [x19, #0x1d8]
00000000000b65c0	b	0xb6688
00000000000b65c4	str	wzr, [sp, #0x10]
00000000000b65c8	str	xzr, [sp, #0x18]
00000000000b65cc	strb	wzr, [sp, #0x20]
00000000000b65d0	add	x8, sp, #0x10
00000000000b65d4	add	x22, x8, #0x14
00000000000b65d8	mov	x0, x22
00000000000b65dc	mov	w1, #0x3
00000000000b65e0	bl	__ZN7CDColorC1E11ColorMethod
00000000000b65e4	strh	wzr, [sp, #0x10]
00000000000b65e8	mov	x0, x23
00000000000b65ec	mov	w1, #0x81b
00000000000b65f0	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000b65f4	bl	__ZNK9CDVariant5AsIntEv
00000000000b65f8	strh	w0, [sp, #0x12]
00000000000b65fc	mov	x0, x23
00000000000b6600	mov	w1, #0x81f
00000000000b6604	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000b6608	bl	__ZNK9CDVariant5AsIntEv
00000000000b660c	strb	w0, [sp, #0x20]
00000000000b6610	mov	x0, x23
00000000000b6614	mov	w1, #0x81d
00000000000b6618	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000b661c	bl	__ZNK9CDVariant8AsDoubleEv
00000000000b6620	str	d0, [sp, #0x18]
00000000000b6624	ldr	x0, [x23, #0x8]
00000000000b6628	mov	x8, sp
00000000000b662c	bl	__ZNK12DocumentBase18GetForegroundColorEv
00000000000b6630	ldr	q0, [sp]
00000000000b6634	str	q0, [x22]
00000000000b6638	ldp	x23, x8, [x19, #0x110]
00000000000b663c	cmp	x23, x8
00000000000b6640	b.eq	0xb666c
00000000000b6644	ldr	q0, [sp, #0x10]
00000000000b6648	ldrb	w8, [sp, #0x20]
00000000000b664c	strb	w8, [x23, #0x10]
00000000000b6650	str	q0, [x23]
00000000000b6654	add	x0, x23, #0x14
00000000000b6658	mov	x1, x22
00000000000b665c	bl	__ZN7CDColorC1ERKS_
00000000000b6660	add	x8, x23, #0x28
00000000000b6664	str	x8, [x19, #0x110]
00000000000b6668	b	0xb6678
00000000000b666c	add	x1, sp, #0x10
00000000000b6670	mov	x0, x20
00000000000b6674	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000b6678	ldrh	w8, [sp, #0x12]
00000000000b667c	strh	w8, [x19, #0x1c0]
00000000000b6680	ldrb	w8, [sp, #0x20]
00000000000b6684	strb	w8, [x19, #0x1c2]
00000000000b6688	mov	x0, x19
00000000000b668c	ldp	x29, x30, [sp, #0x80]
00000000000b6690	ldp	x20, x19, [sp, #0x70]
00000000000b6694	ldp	x22, x21, [sp, #0x60]
00000000000b6698	ldp	x24, x23, [sp, #0x50]
00000000000b669c	ldp	x26, x25, [sp, #0x40]
00000000000b66a0	add	sp, sp, #0x90
00000000000b66a4	ret
00000000000b66a8	mov	x22, x0
00000000000b66ac	str	x23, [x19, #0x110]
00000000000b66b0	b	0xb66d0
00000000000b66b4	b	0xb66cc
00000000000b66b8	b	0xb66cc
00000000000b66bc	mov	x22, x0
00000000000b66c0	b	0xb66d8
00000000000b66c4	b	0xb66cc
00000000000b66c8	b	0xb66cc
00000000000b66cc	mov	x22, x0
00000000000b66d0	mov	x0, x21
00000000000b66d4	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000b66d8	add	x0, x19, #0x1f8
00000000000b66dc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b66e0	add	x0, x19, #0x1e8
00000000000b66e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b66e8	ldr	x0, [x19, #0x138]
00000000000b66ec	cbz	x0, 0xb66f8
00000000000b66f0	str	x0, [x19, #0x140]
00000000000b66f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b66f8	ldr	x0, [x19, #0x120]
00000000000b66fc	cbz	x0, 0xb6708
00000000000b6700	str	x0, [x19, #0x128]
00000000000b6704	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b6708	ldr	x0, [x20]
00000000000b670c	cbz	x0, 0xb6718
00000000000b6710	str	x0, [x19, #0x110]
00000000000b6714	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b6718	ldrsb	w8, [x19, #0x107]
00000000000b671c	tbz	w8, #0x1f, 0xb6728
00000000000b6720	ldr	x0, [x25]
00000000000b6724	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b6728	mov	x0, x19
00000000000b672c	bl	__ZN8CDObjectD2Ev
00000000000b6730	mov	x0, x22
00000000000b6734	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::SetDrawSetting(CDXDatumID, CDVariant const&)`

- **符号原名**：`__ZN6CDText14SetDrawSettingE10CDXDatumIDRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：194 行

```asm
000000000008c6e4	sub	sp, sp, #0x80
000000000008c6e8	stp	d9, d8, [sp, #0x30]
000000000008c6ec	stp	x24, x23, [sp, #0x40]
000000000008c6f0	stp	x22, x21, [sp, #0x50]
000000000008c6f4	stp	x20, x19, [sp, #0x60]
000000000008c6f8	stp	x29, x30, [sp, #0x70]
000000000008c6fc	add	x29, sp, #0x70
000000000008c700	mov	x19, x2
000000000008c704	mov	x20, x1
000000000008c708	mov	x21, x0
000000000008c70c	ldr	x8, [x0, #0x70]
000000000008c710	ldr	x0, [x8, #0x8]
000000000008c714	bl	__ZNK12DocumentBase9UndoLabelEv
000000000008c718	cmp	w0, #0xcd
000000000008c71c	b.eq	0x8c7b0
000000000008c720	mov	x0, x21
000000000008c724	bl	__ZNK8CDObject9IsUndoingEv
000000000008c728	tbnz	w0, #0x0, 0x8c7b0
000000000008c72c	ldr	x8, [x21, #0x190]
000000000008c730	cbz	x8, 0x8c744
000000000008c734	sub	w8, w20, #0x81a
000000000008c738	cmp	w8, #0x4
000000000008c73c	b.lo	0x8c754
000000000008c740	b	0x8c7b0
000000000008c744	cmp	w20, #0x81d
000000000008c748	b.eq	0x8c754
000000000008c74c	cmp	w20, #0x81b
000000000008c750	b.ne	0x8c7b0
000000000008c754	ldp	x22, x8, [x21, #0x108]
000000000008c758	cmp	x22, x8
000000000008c75c	b.eq	0x8c7b0
000000000008c760	and	w23, w20, #0xfffffffe
000000000008c764	cmp	w23, #0x81c
000000000008c768	b.eq	0x8c78c
000000000008c76c	cmp	w23, #0x81a
000000000008c770	b.ne	0x8c7a0
000000000008c774	ldrh	w24, [x22, #0x2]
000000000008c778	mov	x0, x19
000000000008c77c	bl	__ZNK9CDVariant5AsIntEv
000000000008c780	cmp	w24, w0, uxth
000000000008c784	b.eq	0x8c7a0
000000000008c788	b	0x8c7dc
000000000008c78c	ldr	d8, [x22, #0x8]
000000000008c790	mov	x0, x19
000000000008c794	bl	__ZNK9CDVariant8AsDoubleEv
000000000008c798	fcmp	d8, d0
000000000008c79c	b.ne	0x8c7dc
000000000008c7a0	add	x22, x22, #0x28
000000000008c7a4	ldr	x8, [x21, #0x110]
000000000008c7a8	cmp	x22, x8
000000000008c7ac	b.ne	0x8c764
000000000008c7b0	mov	x0, x21
000000000008c7b4	mov	x1, x20
000000000008c7b8	mov	x2, x19
000000000008c7bc	bl	__ZN8CDObject14SetDrawSettingE10CDXDatumIDRK9CDVariant
000000000008c7c0	ldp	x29, x30, [sp, #0x70]
000000000008c7c4	ldp	x20, x19, [sp, #0x60]
000000000008c7c8	ldp	x22, x21, [sp, #0x50]
000000000008c7cc	ldp	x24, x23, [sp, #0x40]
000000000008c7d0	ldp	d9, d8, [sp, #0x30]
000000000008c7d4	add	sp, sp, #0x80
000000000008c7d8	ret
000000000008c7dc	ldr	x8, [x21, #0x190]
000000000008c7e0	cbz	x8, 0x8c878
000000000008c7e4	cmp	w20, #0x81c
000000000008c7e8	b.eq	0x8c90c
000000000008c7ec	cmp	w20, #0x81a
000000000008c7f0	b.ne	0x8c7b0
000000000008c7f4	ldp	x8, x9, [x21, #0x108]
000000000008c7f8	cmp	x8, x9
000000000008c7fc	b.eq	0x8c7b0
000000000008c800	mov	w0, #0x38
000000000008c804	bl	0x5759bc ; symbol stub for: __Znwm
000000000008c808	mov	x22, x0
000000000008c80c	mov	x1, x21
000000000008c810	bl	__ZN14UndoTitleStyleC1EP6CDText
000000000008c814	ldr	x8, [x21]
000000000008c818	ldr	x8, [x8, #0x1c8]
000000000008c81c	mov	x0, x21
000000000008c820	mov	x1, x22
000000000008c824	mov	w2, #0x0
000000000008c828	blr	x8
000000000008c82c	stp	xzr, xzr, [sp]
000000000008c830	str	xzr, [sp, #0x10]
000000000008c834	ldp	x1, x2, [x21, #0x108]
000000000008c838	sub	x8, x2, x1
000000000008c83c	asr	x8, x8, #3
000000000008c840	mov	x9, #-0x3333333333333334
000000000008c844	movk	x9, #0xcccd
000000000008c848	mul	x3, x8, x9
000000000008c84c	mov	x0, sp
000000000008c850	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000008c854	ldr	x22, [sp]
000000000008c858	ldr	x8, [sp, #0x8]
000000000008c85c	cmp	x22, x8
000000000008c860	b.eq	0x8c964
000000000008c864	mov	x0, x19
000000000008c868	bl	__ZNK9CDVariant5AsIntEv
000000000008c86c	strh	w0, [x22, #0x2]
000000000008c870	add	x22, x22, #0x28
000000000008c874	b	0x8c858
000000000008c878	cmp	w20, #0x81d
000000000008c87c	b.eq	0x8c90c
000000000008c880	cmp	w20, #0x81b
000000000008c884	b.ne	0x8c7b0
000000000008c888	ldp	x8, x9, [x21, #0x108]
000000000008c88c	cmp	x8, x9
000000000008c890	b.eq	0x8c7b0
000000000008c894	mov	w0, #0x38
000000000008c898	bl	0x5759bc ; symbol stub for: __Znwm
000000000008c89c	mov	x22, x0
000000000008c8a0	mov	x1, x21
000000000008c8a4	bl	__ZN14UndoTitleStyleC1EP6CDText
000000000008c8a8	ldr	x8, [x21]
000000000008c8ac	ldr	x8, [x8, #0x1c8]
000000000008c8b0	mov	x0, x21
000000000008c8b4	mov	x1, x22
000000000008c8b8	mov	w2, #0x0
000000000008c8bc	blr	x8
000000000008c8c0	stp	xzr, xzr, [sp]
000000000008c8c4	str	xzr, [sp, #0x10]
000000000008c8c8	ldp	x1, x2, [x21, #0x108]
000000000008c8cc	sub	x8, x2, x1
000000000008c8d0	asr	x8, x8, #3
000000000008c8d4	mov	x9, #-0x3333333333333334
000000000008c8d8	movk	x9, #0xcccd
000000000008c8dc	mul	x3, x8, x9
000000000008c8e0	mov	x0, sp
000000000008c8e4	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000008c8e8	ldr	x22, [sp]
000000000008c8ec	ldr	x8, [sp, #0x8]
000000000008c8f0	cmp	x22, x8
000000000008c8f4	b.eq	0x8c984
000000000008c8f8	mov	x0, x19
000000000008c8fc	bl	__ZNK9CDVariant5AsIntEv
000000000008c900	strh	w0, [x22, #0x2]
000000000008c904	add	x22, x22, #0x28
000000000008c908	b	0x8c8ec
000000000008c90c	ldp	x8, x9, [x21, #0x108]
000000000008c910	cmp	x8, x9
000000000008c914	b.eq	0x8c7b0
000000000008c918	mov	x0, x19
000000000008c91c	bl	__ZNK9CDVariant8AsDoubleEv
000000000008c920	ldr	x8, [x21, #0x108]
000000000008c924	ldr	d1, [x8, #0x8]
000000000008c928	fdiv	d0, d0, d1
000000000008c92c	movi	d1, #0000000000000000
000000000008c930	fmul	d1, d0, d1
000000000008c934	stp	d0, d1, [sp]
000000000008c938	stp	d1, d0, [sp, #0x10]
000000000008c93c	stp	d1, d1, [sp, #0x20]
000000000008c940	mov	x1, sp
000000000008c944	mov	x0, x21
000000000008c948	mov	x2, #0x0
000000000008c94c	bl	__ZN6CDText16ResizeOneCaptionERKN2cs16MatrixTemplate2DIdEEPS3_
000000000008c950	ldr	x8, [x21]
000000000008c954	ldr	x8, [x8, #0xb0]
000000000008c958	mov	x0, x21
000000000008c95c	blr	x8
000000000008c960	b	0x8c7b0
000000000008c964	mov	x1, sp
000000000008c968	mov	x0, x21
000000000008c96c	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
000000000008c970	ldr	x8, [x21]
000000000008c974	ldr	x8, [x8, #0xb0]
000000000008c978	mov	x0, x21
000000000008c97c	blr	x8
000000000008c980	b	0x8c9a0
000000000008c984	mov	x1, sp
000000000008c988	mov	x0, x21
000000000008c98c	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
000000000008c990	ldr	x8, [x21]
000000000008c994	ldr	x8, [x8, #0xb0]
000000000008c998	mov	x0, x21
000000000008c99c	blr	x8
000000000008c9a0	ldr	x0, [sp]
000000000008c9a4	cbz	x0, 0x8c7b0
000000000008c9a8	str	x0, [sp, #0x8]
000000000008c9ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008c9b0	b	0x8c7b0
000000000008c9b4	b	0x8c9b8
000000000008c9b8	mov	x19, x0
000000000008c9bc	mov	x0, x22
000000000008c9c0	b	0x8c9e0
000000000008c9c4	b	0x8c9d0
000000000008c9c8	b	0x8c9d0
000000000008c9cc	b	0x8c9d0
000000000008c9d0	mov	x19, x0
000000000008c9d4	ldr	x0, [sp]
000000000008c9d8	cbz	x0, 0x8c9e4
000000000008c9dc	str	x0, [sp, #0x8]
000000000008c9e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008c9e4	mov	x0, x19
000000000008c9e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN6CDText4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：187 行

```asm
00000000000b8dcc	sub	sp, sp, #0xb0
00000000000b8dd0	stp	d11, d10, [sp, #0x50]
00000000000b8dd4	stp	d9, d8, [sp, #0x60]
00000000000b8dd8	stp	x24, x23, [sp, #0x70]
00000000000b8ddc	stp	x22, x21, [sp, #0x80]
00000000000b8de0	stp	x20, x19, [sp, #0x90]
00000000000b8de4	stp	x29, x30, [sp, #0xa0]
00000000000b8de8	add	x29, sp, #0xa0
00000000000b8dec	mov	x20, x3
00000000000b8df0	mov	x21, x2
00000000000b8df4	mov	x22, x1
00000000000b8df8	mov	x19, x0
00000000000b8dfc	cbz	w1, 0xb8eb4
00000000000b8e00	mov	w0, #0x38
00000000000b8e04	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b8e08	mov	x23, x0
00000000000b8e0c	mov	x1, x19
00000000000b8e10	bl	__ZN14UndoMoveObjectC1EP8CDObject
00000000000b8e14	ldr	x8, [x19]
00000000000b8e18	ldr	x8, [x8, #0x1c8]
00000000000b8e1c	mov	x0, x19
00000000000b8e20	mov	x1, x23
00000000000b8e24	mov	w2, #0x0
00000000000b8e28	blr	x8
00000000000b8e2c	cbz	w22, 0xb8f34
00000000000b8e30	ldr	d8, [x21, #0x8]
00000000000b8e34	ldr	x8, [x19]
00000000000b8e38	ldr	x9, [x8, #0x1f8]
00000000000b8e3c	add	x8, sp, #0x38
00000000000b8e40	mov	x0, x19
00000000000b8e44	blr	x9
00000000000b8e48	ldr	d9, [sp, #0x40]
00000000000b8e4c	ldr	x8, [x19]
00000000000b8e50	ldr	x9, [x8, #0x1d0]
00000000000b8e54	add	x8, sp, #0x18
00000000000b8e58	mov	x0, x19
00000000000b8e5c	blr	x9
00000000000b8e60	ldr	d0, [sp, #0x18]
00000000000b8e64	ldr	d1, [sp, #0x28]
00000000000b8e68	fadd	d0, d0, d1
00000000000b8e6c	fmov	d1, #0.50000000
00000000000b8e70	fmul	d10, d0, d1
00000000000b8e74	ldr	x8, [x19]
00000000000b8e78	ldr	x9, [x8, #0x1f8]
00000000000b8e7c	mov	x8, sp
00000000000b8e80	mov	x0, x19
00000000000b8e84	blr	x9
00000000000b8e88	ldr	d0, [sp, #0x8]
00000000000b8e8c	fsub	d0, d10, d0
00000000000b8e90	fadd	d0, d9, d0
00000000000b8e94	fmov	d1, #-2.00000000
00000000000b8e98	fmul	d0, d0, d1
00000000000b8e9c	fmov	d1, #2.00000000
00000000000b8ea0	fmadd	d1, d8, d1, d0
00000000000b8ea4	ldr	x8, [x19]
00000000000b8ea8	ldr	x8, [x8, #0x4a0]
00000000000b8eac	movi	d0, #0000000000000000
00000000000b8eb0	b	0xb8f6c
00000000000b8eb4	ldr	x8, [x19, #0x190]
00000000000b8eb8	cbz	x8, 0xb8e00
00000000000b8ebc	ldr	w8, [x19, #0x188]
00000000000b8ec0	cmp	w8, #0x9
00000000000b8ec4	ccmp	w8, #0x7, #0x4, ne
00000000000b8ec8	b.ne	0xb8e00
00000000000b8ecc	mov	w0, #0x28
00000000000b8ed0	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b8ed4	mov	x23, x0
00000000000b8ed8	ldr	x8, [x19, #0x70]
00000000000b8edc	ldr	x1, [x8, #0x8]
00000000000b8ee0	mov	w2, #0xda
00000000000b8ee4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000b8ee8	adrp	x8, 1481 ; 0x681000
00000000000b8eec	add	x8, x8, #0xef8
00000000000b8ef0	str	x8, [x23]
00000000000b8ef4	str	x19, [x23, #0x18]
00000000000b8ef8	ldr	w8, [x19, #0x188]
00000000000b8efc	str	w8, [x23, #0x20]
00000000000b8f00	ldr	x8, [x19]
00000000000b8f04	ldr	x8, [x8, #0x1c8]
00000000000b8f08	mov	x0, x19
00000000000b8f0c	mov	x1, x23
00000000000b8f10	mov	w2, #0x1
00000000000b8f14	blr	x8
00000000000b8f18	ldr	w8, [x19, #0x188]
00000000000b8f1c	mov	w9, #0x7
00000000000b8f20	mov	w10, #0x9
00000000000b8f24	cmp	w8, #0x7
00000000000b8f28	csel	w8, w10, w9, eq
00000000000b8f2c	str	w8, [x19, #0x188]
00000000000b8f30	b	0xb8e00
00000000000b8f34	ldr	d8, [x21]
00000000000b8f38	ldr	x8, [x19]
00000000000b8f3c	ldr	x9, [x8, #0x1f8]
00000000000b8f40	add	x8, sp, #0x18
00000000000b8f44	mov	x0, x19
00000000000b8f48	blr	x9
00000000000b8f4c	ldr	d0, [sp, #0x18]
00000000000b8f50	fmov	d1, #-2.00000000
00000000000b8f54	fmul	d0, d0, d1
00000000000b8f58	fmov	d1, #2.00000000
00000000000b8f5c	fmadd	d0, d8, d1, d0
00000000000b8f60	ldr	x8, [x19]
00000000000b8f64	ldr	x8, [x8, #0x4a0]
00000000000b8f68	movi	d1, #0000000000000000
00000000000b8f6c	mov	x0, x19
00000000000b8f70	blr	x8
00000000000b8f74	ldr	x0, [x19, #0x1b0]
00000000000b8f78	cbz	x0, 0xb8f94
00000000000b8f7c	ldr	x8, [x0]
00000000000b8f80	ldr	x8, [x8, #0x60]
00000000000b8f84	mov	x1, x22
00000000000b8f88	mov	x2, x21
00000000000b8f8c	mov	x3, x20
00000000000b8f90	blr	x8
00000000000b8f94	cbnz	w22, 0xb9050
00000000000b8f98	ldr	x8, [x19, #0x190]
00000000000b8f9c	cbnz	x8, 0xb9050
00000000000b8fa0	ldr	x8, [x19]
00000000000b8fa4	ldr	x8, [x8, #0x50]
00000000000b8fa8	mov	w23, #0x80c
00000000000b8fac	mov	x0, x19
00000000000b8fb0	mov	w1, #0x80c
00000000000b8fb4	blr	x8
00000000000b8fb8	bl	__ZNK9CDVariant5AsIntEv
00000000000b8fbc	cbz	w0, 0xb8fec
00000000000b8fc0	ldr	x8, [x19, #0x190]
00000000000b8fc4	ldr	x9, [x19]
00000000000b8fc8	ldr	x9, [x9, #0x50]
00000000000b8fcc	cmp	x8, #0x0
00000000000b8fd0	mov	w8, #0x823
00000000000b8fd4	csel	w1, w23, w8, eq
00000000000b8fd8	mov	x0, x19
00000000000b8fdc	blr	x9
00000000000b8fe0	bl	__ZNK9CDVariant5AsIntEv
00000000000b8fe4	cmn	w0, #0x1
00000000000b8fe8	b.ne	0xb9050
00000000000b8fec	mov	w0, #0x30
00000000000b8ff0	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b8ff4	mov	x23, x0
00000000000b8ff8	mov	x1, x19
00000000000b8ffc	bl	__ZN12UndoTextJustC1EP6CDText
00000000000b9000	ldr	x8, [x19]
00000000000b9004	ldr	x8, [x8, #0x1c8]
00000000000b9008	mov	x0, x19
00000000000b900c	mov	x1, x23
00000000000b9010	mov	w2, #0x1
00000000000b9014	blr	x8
00000000000b9018	ldr	x8, [x19, #0x190]
00000000000b901c	ldr	x9, [x19]
00000000000b9020	ldr	x9, [x9, #0x50]
00000000000b9024	cmp	x8, #0x0
00000000000b9028	mov	w8, #0x823
00000000000b902c	mov	w10, #0x80c
00000000000b9030	csel	w1, w10, w8, eq
00000000000b9034	mov	x0, x19
00000000000b9038	blr	x9
00000000000b903c	bl	__ZNK9CDVariant5AsIntEv
00000000000b9040	cmp	w0, #0x0
00000000000b9044	csetm	w1, eq
00000000000b9048	mov	x0, x19
00000000000b904c	bl	__ZN6CDText7SetJustEc
00000000000b9050	mov	x0, x19
00000000000b9054	mov	x1, x22
00000000000b9058	mov	x2, x21
00000000000b905c	mov	x3, x20
00000000000b9060	bl	__ZN8CDObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
00000000000b9064	ldr	x8, [x19]
00000000000b9068	ldr	x8, [x8, #0xb0]
00000000000b906c	mov	x0, x19
00000000000b9070	blr	x8
00000000000b9074	ldr	x0, [x19, #0x70]
00000000000b9078	bl	__ZN4Page19ResetChargedObjectsEv
00000000000b907c	ldp	x29, x30, [sp, #0xa0]
00000000000b9080	ldp	x20, x19, [sp, #0x90]
00000000000b9084	ldp	x22, x21, [sp, #0x80]
00000000000b9088	ldp	x24, x23, [sp, #0x70]
00000000000b908c	ldp	d9, d8, [sp, #0x60]
00000000000b9090	ldp	d11, d10, [sp, #0x50]
00000000000b9094	add	sp, sp, #0xb0
00000000000b9098	ret
00000000000b909c	b	0xb90a4
00000000000b90a0	b	0xb90a4
00000000000b90a4	mov	x19, x0
00000000000b90a8	mov	x0, x23
00000000000b90ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b90b0	mov	x0, x19
00000000000b90b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::InsertStyle(CaptionStyleElement const&, unsigned char)`

- **符号原名**：`__ZN6CDText11InsertStyleERK19CaptionStyleElementh`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：185 行

```asm
00000000000b6994	stp	x24, x23, [sp, #-0x40]!
00000000000b6998	stp	x22, x21, [sp, #0x10]
00000000000b699c	stp	x20, x19, [sp, #0x20]
00000000000b69a0	stp	x29, x30, [sp, #0x30]
00000000000b69a4	add	x29, sp, #0x30
00000000000b69a8	mov	x23, x2
00000000000b69ac	mov	x20, x1
00000000000b69b0	mov	x19, x0
00000000000b69b4	ldr	x8, [x0, #0x70]
00000000000b69b8	add	x0, x8, #0x760
00000000000b69bc	bl	__ZNK13CdStatusStyle10InvalidateEv
00000000000b69c0	add	x21, x19, #0x108
00000000000b69c4	ldp	x24, x8, [x19, #0x108]
00000000000b69c8	cmp	x24, x8
00000000000b69cc	b.eq	0xb6a6c
00000000000b69d0	ldrsh	w9, [x20]
00000000000b69d4	mov	x22, x24
00000000000b69d8	ldrsh	w10, [x22]
00000000000b69dc	cmp	w10, w9
00000000000b69e0	b.ge	0xb69f4
00000000000b69e4	add	x22, x22, #0x28
00000000000b69e8	cmp	x22, x8
00000000000b69ec	b.ne	0xb69d8
00000000000b69f0	mov	x22, x8
00000000000b69f4	cmp	x22, x24
00000000000b69f8	b.eq	0xb6ab0
00000000000b69fc	sub	x8, x22, #0x28
00000000000b6a00	cmp	x8, x24
00000000000b6a04	b.eq	0xb6ab0
00000000000b6a08	ldrb	w8, [x20, #0x10]
00000000000b6a0c	ldurb	w9, [x22, #-0x18]
00000000000b6a10	eor	w8, w9, w8
00000000000b6a14	tst	w8, w23
00000000000b6a18	b.ne	0xb6ab0
00000000000b6a1c	ldrh	w8, [x20, #0x2]
00000000000b6a20	ldurh	w9, [x22, #-0x26]
00000000000b6a24	cmp	w8, w9
00000000000b6a28	b.ne	0xb6ab0
00000000000b6a2c	ldr	d0, [x20, #0x8]
00000000000b6a30	ldur	d1, [x22, #-0x20]
00000000000b6a34	fcmp	d0, d1
00000000000b6a38	b.ne	0xb6ab0
00000000000b6a3c	add	x0, x20, #0x14
00000000000b6a40	sub	x1, x22, #0x14
00000000000b6a44	bl	__ZNK7CDColoreqERKS_
00000000000b6a48	cbz	w0, 0xb6ab0
00000000000b6a4c	ldrsh	x8, [x20]
00000000000b6a50	add	x9, x19, #0xf0
00000000000b6a54	ldrsb	w10, [x19, #0x107]
00000000000b6a58	tbnz	w10, #0x1f, 0xb6a98
00000000000b6a5c	and	x10, x10, #0xff
00000000000b6a60	cmp	x10, x8
00000000000b6a64	b.hi	0xb6aa8
00000000000b6a68	b	0xb6c3c
00000000000b6a6c	ldr	x8, [x19, #0x118]
00000000000b6a70	cmp	x24, x8
00000000000b6a74	b.eq	0xb6c50
00000000000b6a78	ldr	q0, [x20]
00000000000b6a7c	ldrb	w8, [x20, #0x10]
00000000000b6a80	strb	w8, [x24, #0x10]
00000000000b6a84	str	q0, [x24]
00000000000b6a88	add	x0, x24, #0x14
00000000000b6a8c	add	x1, x20, #0x14
00000000000b6a90	bl	__ZN7CDColorC1ERKS_
00000000000b6a94	b	0xb6c34
00000000000b6a98	ldr	x10, [x19, #0xf8]
00000000000b6a9c	cmp	x10, x8
00000000000b6aa0	b.ls	0xb6c3c
00000000000b6aa4	ldr	x9, [x9]
00000000000b6aa8	ldrsb	w8, [x9, x8]
00000000000b6aac	tbz	w8, #0x1f, 0xb6c3c
00000000000b6ab0	ldr	x8, [x19, #0x110]
00000000000b6ab4	cmp	x22, x8
00000000000b6ab8	b.eq	0xb6b44
00000000000b6abc	ldrb	w8, [x20, #0x10]
00000000000b6ac0	ldrb	w9, [x22, #0x10]
00000000000b6ac4	eor	w8, w9, w8
00000000000b6ac8	tst	w8, w23
00000000000b6acc	b.ne	0xb6b44
00000000000b6ad0	ldrh	w8, [x20, #0x2]
00000000000b6ad4	ldrh	w9, [x22, #0x2]
00000000000b6ad8	cmp	w8, w9
00000000000b6adc	b.ne	0xb6b44
00000000000b6ae0	ldr	d0, [x20, #0x8]
00000000000b6ae4	ldr	d1, [x22, #0x8]
00000000000b6ae8	fcmp	d0, d1
00000000000b6aec	b.ne	0xb6b44
00000000000b6af0	add	x0, x20, #0x14
00000000000b6af4	add	x1, x22, #0x14
00000000000b6af8	bl	__ZNK7CDColoreqERKS_
00000000000b6afc	cbz	w0, 0xb6b44
00000000000b6b00	ldrsh	x8, [x20]
00000000000b6b04	add	x9, x19, #0xf0
00000000000b6b08	ldrsb	w10, [x19, #0x107]
00000000000b6b0c	tbnz	w10, #0x1f, 0xb6b20
00000000000b6b10	and	x10, x10, #0xff
00000000000b6b14	cmp	x10, x8
00000000000b6b18	b.hi	0xb6b30
00000000000b6b1c	b	0xb6b38
00000000000b6b20	ldr	x10, [x19, #0xf8]
00000000000b6b24	cmp	x10, x8
00000000000b6b28	b.ls	0xb6b38
00000000000b6b2c	ldr	x9, [x9]
00000000000b6b30	ldrsb	w9, [x9, x8]
00000000000b6b34	tbnz	w9, #0x1f, 0xb6b44
00000000000b6b38	and	w8, w8, #0xffff
00000000000b6b3c	strh	w8, [x22]
00000000000b6b40	b	0xb6c3c
00000000000b6b44	ldr	x8, [x19, #0x110]
00000000000b6b48	cmp	x22, x8
00000000000b6b4c	b.eq	0xb6b74
00000000000b6b50	ldrh	w8, [x22]
00000000000b6b54	ldrh	w9, [x20]
00000000000b6b58	cmp	w8, w9
00000000000b6b5c	b.ne	0xb6bd4
00000000000b6b60	ldp	q0, q1, [x20]
00000000000b6b64	ldr	w8, [x20, #0x20]
00000000000b6b68	str	w8, [x22, #0x20]
00000000000b6b6c	stp	q0, q1, [x22]
00000000000b6b70	b	0xb6c3c
00000000000b6b74	ldurh	w8, [x22, #-0x26]
00000000000b6b78	ldrh	w9, [x20, #0x2]
00000000000b6b7c	cmp	w8, w9
00000000000b6b80	b.ne	0xb6c0c
00000000000b6b84	ldur	d0, [x22, #-0x20]
00000000000b6b88	ldr	d1, [x20, #0x8]
00000000000b6b8c	fcmp	d0, d1
00000000000b6b90	b.ne	0xb6c0c
00000000000b6b94	ldurb	w8, [x22, #-0x18]
00000000000b6b98	ldrb	w9, [x20, #0x10]
00000000000b6b9c	cmp	w8, w9
00000000000b6ba0	b.ne	0xb6c0c
00000000000b6ba4	sub	x0, x22, #0x14
00000000000b6ba8	add	x1, x20, #0x14
00000000000b6bac	bl	__ZNK7CDColoreqERKS_
00000000000b6bb0	cbz	w0, 0xb6c0c
00000000000b6bb4	ldrsh	x8, [x20]
00000000000b6bb8	add	x9, x19, #0xf0
00000000000b6bbc	ldrsb	w10, [x19, #0x107]
00000000000b6bc0	tbnz	w10, #0x1f, 0xb6bf4
00000000000b6bc4	and	x10, x10, #0xff
00000000000b6bc8	cmp	x10, x8
00000000000b6bcc	b.hi	0xb6c04
00000000000b6bd0	b	0xb6c3c
00000000000b6bd4	mov	x0, x21
00000000000b6bd8	mov	x1, x22
00000000000b6bdc	mov	x2, x20
00000000000b6be0	ldp	x29, x30, [sp, #0x30]
00000000000b6be4	ldp	x20, x19, [sp, #0x20]
00000000000b6be8	ldp	x22, x21, [sp, #0x10]
00000000000b6bec	ldp	x24, x23, [sp], #0x40
00000000000b6bf0	b	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE6insertENS_11__wrap_iterIPKS1_EERS6_
00000000000b6bf4	ldr	x10, [x19, #0xf8]
00000000000b6bf8	cmp	x10, x8
00000000000b6bfc	b.ls	0xb6c3c
00000000000b6c00	ldr	x9, [x9]
00000000000b6c04	ldrsb	w8, [x9, x8]
00000000000b6c08	tbz	w8, #0x1f, 0xb6c3c
00000000000b6c0c	ldp	x24, x8, [x19, #0x110]
00000000000b6c10	cmp	x24, x8
00000000000b6c14	b.eq	0xb6c50
00000000000b6c18	ldr	q0, [x20]
00000000000b6c1c	ldrb	w8, [x20, #0x10]
00000000000b6c20	strb	w8, [x24, #0x10]
00000000000b6c24	str	q0, [x24]
00000000000b6c28	add	x0, x24, #0x14
00000000000b6c2c	add	x1, x20, #0x14
00000000000b6c30	bl	__ZN7CDColorC1ERKS_
00000000000b6c34	add	x8, x24, #0x28
00000000000b6c38	str	x8, [x19, #0x110]
00000000000b6c3c	ldp	x29, x30, [sp, #0x30]
00000000000b6c40	ldp	x20, x19, [sp, #0x20]
00000000000b6c44	ldp	x22, x21, [sp, #0x10]
00000000000b6c48	ldp	x24, x23, [sp], #0x40
00000000000b6c4c	ret
00000000000b6c50	mov	x0, x21
00000000000b6c54	mov	x1, x20
00000000000b6c58	ldp	x29, x30, [sp, #0x30]
00000000000b6c5c	ldp	x20, x19, [sp, #0x20]
00000000000b6c60	ldp	x22, x21, [sp, #0x10]
00000000000b6c64	ldp	x24, x23, [sp], #0x40
00000000000b6c68	b	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000000b6c6c	b	0xb6c70
00000000000b6c70	str	x24, [x19, #0x110]
00000000000b6c74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::SetLabelDefaultsButNotAtom(CDAtom const*)`

- **符号原名**：`__ZN6CDText26SetLabelDefaultsButNotAtomEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：165 行

```asm
000000000008ba54	sub	sp, sp, #0xd0
000000000008ba58	stp	d9, d8, [sp, #0x90]
000000000008ba5c	stp	x22, x21, [sp, #0xa0]
000000000008ba60	stp	x20, x19, [sp, #0xb0]
000000000008ba64	stp	x29, x30, [sp, #0xc0]
000000000008ba68	add	x29, sp, #0xc0
000000000008ba6c	mov	x20, x1
000000000008ba70	mov	x19, x0
000000000008ba74	sub	x0, x29, #0x40
000000000008ba78	mov	x1, x19
000000000008ba7c	bl	__ZN12UndoDisablerC1EPK8CDObject
000000000008ba80	add	x1, x20, #0x98
000000000008ba84	mov	x0, x19
000000000008ba88	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
000000000008ba8c	ldr	x8, [x19, #0x108]
000000000008ba90	str	x8, [x19, #0x110]
000000000008ba94	str	wzr, [sp, #0x58]
000000000008ba98	str	xzr, [sp, #0x60]
000000000008ba9c	strb	wzr, [sp, #0x68]
000000000008baa0	add	x8, sp, #0x58
000000000008baa4	add	x21, x8, #0x14
000000000008baa8	mov	x0, x21
000000000008baac	mov	w1, #0x3
000000000008bab0	bl	__ZN7CDColorC1E11ColorMethod
000000000008bab4	strh	wzr, [sp, #0x58]
000000000008bab8	ldr	x8, [x19]
000000000008babc	ldr	x8, [x8, #0x50]
000000000008bac0	mov	x0, x19
000000000008bac4	mov	w1, #0x81a
000000000008bac8	blr	x8
000000000008bacc	bl	__ZNK9CDVariant5AsIntEv
000000000008bad0	strh	w0, [sp, #0x5a]
000000000008bad4	ldr	x8, [x19]
000000000008bad8	ldr	x8, [x8, #0x50]
000000000008badc	mov	x0, x19
000000000008bae0	mov	w1, #0x81e
000000000008bae4	blr	x8
000000000008bae8	bl	__ZNK9CDVariant5AsIntEv
000000000008baec	strb	w0, [sp, #0x68]
000000000008baf0	ldr	x8, [x19]
000000000008baf4	ldr	x8, [x8, #0x50]
000000000008baf8	mov	x0, x19
000000000008bafc	mov	w1, #0x81c
000000000008bb00	blr	x8
000000000008bb04	bl	__ZNK9CDVariant8AsDoubleEv
000000000008bb08	str	d0, [sp, #0x60]
000000000008bb0c	ldr	x8, [x20]
000000000008bb10	ldr	x9, [x8, #0x3c0]
000000000008bb14	add	x8, sp, #0x40
000000000008bb18	mov	x0, x20
000000000008bb1c	blr	x9
000000000008bb20	ldr	q0, [sp, #0x40]
000000000008bb24	str	q0, [x21]
000000000008bb28	ldp	x22, x8, [x19, #0x110]
000000000008bb2c	cmp	x22, x8
000000000008bb30	b.eq	0x8bb5c
000000000008bb34	ldur	q0, [sp, #0x58]
000000000008bb38	ldrb	w8, [sp, #0x68]
000000000008bb3c	strb	w8, [x22, #0x10]
000000000008bb40	str	q0, [x22]
000000000008bb44	add	x0, x22, #0x14
000000000008bb48	mov	x1, x21
000000000008bb4c	bl	__ZN7CDColorC1ERKS_
000000000008bb50	add	x8, x22, #0x28
000000000008bb54	str	x8, [x19, #0x110]
000000000008bb58	b	0x8bb68
000000000008bb5c	add	x0, x19, #0x108
000000000008bb60	add	x1, sp, #0x58
000000000008bb64	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000008bb68	str	xzr, [x19, #0x1a0]
000000000008bb6c	ldr	x8, [x19]
000000000008bb70	ldr	x8, [x8, #0x50]
000000000008bb74	mov	x0, x19
000000000008bb78	mov	w1, #0x81a
000000000008bb7c	blr	x8
000000000008bb80	bl	__ZNK9CDVariant5AsIntEv
000000000008bb84	mov	x21, x0
000000000008bb88	ldr	x8, [x19]
000000000008bb8c	ldr	x8, [x8, #0x50]
000000000008bb90	mov	x0, x19
000000000008bb94	mov	w1, #0x81c
000000000008bb98	blr	x8
000000000008bb9c	bl	__ZNK9CDVariant8AsDoubleEv
000000000008bba0	fmov	d8, d0
000000000008bba4	ldr	x8, [x19]
000000000008bba8	ldr	x8, [x8, #0x50]
000000000008bbac	mov	x0, x19
000000000008bbb0	mov	w1, #0x81e
000000000008bbb4	blr	x8
000000000008bbb8	bl	__ZNK9CDVariant5AsIntEv
000000000008bbbc	sxth	w1, w21
000000000008bbc0	and	w2, w0, #0xff
000000000008bbc4	add	x0, sp, #0x40
000000000008bbc8	fmov	d0, d8
000000000008bbcc	bl	__ZN4FontC1Esdh
000000000008bbd0	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
000000000008bbd4	add	x8, sp, #0x30
000000000008bbd8	add	x1, sp, #0x40
000000000008bbdc	bl	__ZN11FontService11GetMeasurerERK4Font
000000000008bbe0	ldr	x8, [x20]
000000000008bbe4	ldr	x9, [x8, #0x1f8]
000000000008bbe8	add	x8, sp, #0x18
000000000008bbec	mov	x0, x20
000000000008bbf0	blr	x9
000000000008bbf4	ldr	x0, [sp, #0x30]
000000000008bbf8	bl	__ZNK18CwFontMeasurerBase9GetAscentEv
000000000008bbfc	fmov	d1, #0.50000000
000000000008bc00	fmul	d0, d0, d1
000000000008bc04	ldr	d1, [sp, #0x20]
000000000008bc08	fadd	d0, d0, d1
000000000008bc0c	str	d0, [sp, #0x20]
000000000008bc10	ldr	x0, [sp, #0x30]
000000000008bc14	ldr	x8, [x0]
000000000008bc18	ldr	x8, [x8, #0x30]
000000000008bc1c	mov	w1, #0x4f
000000000008bc20	blr	x8
000000000008bc24	fmov	d1, #-0.50000000
000000000008bc28	fmul	d0, d0, d1
000000000008bc2c	ldr	d1, [sp, #0x18]
000000000008bc30	fadd	d0, d1, d0
000000000008bc34	str	d0, [sp, #0x18]
000000000008bc38	ldr	x8, [x19]
000000000008bc3c	ldr	x8, [x8, #0x200]
000000000008bc40	add	x1, sp, #0x18
000000000008bc44	mov	x0, x19
000000000008bc48	blr	x8
000000000008bc4c	ldr	x8, [x19]
000000000008bc50	ldr	x9, [x8, #0x1f8]
000000000008bc54	mov	x8, sp
000000000008bc58	mov	x0, x19
000000000008bc5c	blr	x9
000000000008bc60	mov	x1, sp
000000000008bc64	mov	x0, x19
000000000008bc68	bl	__ZN6CDText16SetTitlePositionERKN2cs15PointTemplate3DIdEE
000000000008bc6c	mov	w8, #0x1
000000000008bc70	strb	w8, [x19, #0x1a8]
000000000008bc74	add	x8, sp, #0x30
000000000008bc78	add	x0, x8, #0x8
000000000008bc7c	bl	__ZN5boost6detail12shared_countD2Ev
000000000008bc80	sub	x0, x29, #0x40
000000000008bc84	bl	__ZN12UndoDisablerD1Ev
000000000008bc88	ldp	x29, x30, [sp, #0xc0]
000000000008bc8c	ldp	x20, x19, [sp, #0xb0]
000000000008bc90	ldp	x22, x21, [sp, #0xa0]
000000000008bc94	ldp	d9, d8, [sp, #0x90]
000000000008bc98	add	sp, sp, #0xd0
000000000008bc9c	ret
000000000008bca0	mov	x20, x0
000000000008bca4	str	x22, [x19, #0x110]
000000000008bca8	b	0x8bcd8
000000000008bcac	b	0x8bcd4
000000000008bcb0	b	0x8bcd4
000000000008bcb4	b	0x8bcbc
000000000008bcb8	b	0x8bcd4
000000000008bcbc	mov	x20, x0
000000000008bcc0	add	x8, sp, #0x30
000000000008bcc4	add	x0, x8, #0x8
000000000008bcc8	bl	__ZN5boost6detail12shared_countD2Ev
000000000008bccc	b	0x8bcd8
000000000008bcd0	b	0x8bcd4
000000000008bcd4	mov	x20, x0
000000000008bcd8	sub	x0, x29, #0x40
000000000008bcdc	bl	__ZN12UndoDisablerD1Ev
000000000008bce0	mov	x0, x20
000000000008bce4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::AdjustTextLength(int, int, int)`

- **符号原名**：`__ZN6CDText16AdjustTextLengthEiii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：165 行

```asm
000000000008cb40	sub	sp, sp, #0xb0
000000000008cb44	stp	x28, x27, [sp, #0x50]
000000000008cb48	stp	x26, x25, [sp, #0x60]
000000000008cb4c	stp	x24, x23, [sp, #0x70]
000000000008cb50	stp	x22, x21, [sp, #0x80]
000000000008cb54	stp	x20, x19, [sp, #0x90]
000000000008cb58	stp	x29, x30, [sp, #0xa0]
000000000008cb5c	add	x29, sp, #0xa0
000000000008cb60	subs	w24, w3, w2
000000000008cb64	b.eq	0x8cd90
000000000008cb68	mov	x19, x3
000000000008cb6c	mov	x20, x2
000000000008cb70	mov	x21, x1
000000000008cb74	mov	x22, x0
000000000008cb78	ldp	x25, x8, [x0, #0x108]
000000000008cb7c	sub	x9, x8, x25
000000000008cb80	asr	x9, x9, #3
000000000008cb84	mov	x10, #-0x3333333333333334
000000000008cb88	movk	x10, #0xcccd
000000000008cb8c	mul	x9, x9, x10
000000000008cb90	cmp	x9, #0x2
000000000008cb94	b.lo	0x8cd7c
000000000008cb98	ldursh	w9, [x8, #-0x28]
000000000008cb9c	cmp	w9, w21
000000000008cba0	b.lt	0x8cd7c
000000000008cba4	stp	xzr, xzr, [sp, #0x38]
000000000008cba8	str	xzr, [sp, #0x48]
000000000008cbac	cmp	x25, x8
000000000008cbb0	b.eq	0x8cd6c
000000000008cbb4	mov	w26, #0x0
000000000008cbb8	add	x8, sp, #0x10
000000000008cbbc	add	x23, x8, #0x14
000000000008cbc0	add	w8, w20, w21
000000000008cbc4	str	w8, [sp, #0xc]
000000000008cbc8	add	w8, w19, w21
000000000008cbcc	str	w8, [sp, #0x8]
000000000008cbd0	sxtw	x8, w19
000000000008cbd4	sub	x28, x8, w20, sxtw
000000000008cbd8	ldr	q0, [x25]
000000000008cbdc	ldrb	w8, [x25, #0x10]
000000000008cbe0	strb	w8, [sp, #0x20]
000000000008cbe4	str	q0, [sp, #0x10]
000000000008cbe8	add	x1, x25, #0x14
000000000008cbec	mov	x0, x23
000000000008cbf0	bl	__ZN7CDColorC1ERKS_
000000000008cbf4	ldrsh	w8, [x25]
000000000008cbf8	cmp	w8, w21
000000000008cbfc	b.ge	0x8cc08
000000000008cc00	ldrh	w8, [sp, #0x10]
000000000008cc04	b	0x8cc34
000000000008cc08	ldr	w9, [sp, #0xc]
000000000008cc0c	cmp	w9, w8
000000000008cc10	b.le	0x8cc24
000000000008cc14	ldr	w8, [sp, #0x8]
000000000008cc18	strh	w8, [sp, #0x10]
000000000008cc1c	mov	w26, #0x1
000000000008cc20	b	0x8cc34
000000000008cc24	ldrh	w8, [sp, #0x10]
000000000008cc28	add	w8, w8, w24
000000000008cc2c	strh	w8, [sp, #0x10]
000000000008cc30	mov	w26, #0x1
000000000008cc34	ldrsb	w9, [x22, #0x107]
000000000008cc38	tbnz	w9, #0x1f, 0x8cc44
000000000008cc3c	and	x9, x9, #0xff
000000000008cc40	b	0x8cc48
000000000008cc44	ldr	x9, [x22, #0xf8]
000000000008cc48	sxth	x8, w8
000000000008cc4c	add	x9, x28, x9
000000000008cc50	cmp	x9, x8
000000000008cc54	b.ls	0x8ccc4
000000000008cc58	ldp	x8, x27, [sp, #0x38]
000000000008cc5c	cmp	x8, x27
000000000008cc60	b.eq	0x8cccc
000000000008cc64	ldrh	w9, [sp, #0x12]
000000000008cc68	ldurh	w10, [x27, #-0x26]
000000000008cc6c	cmp	w9, w10
000000000008cc70	b.ne	0x8cca8
000000000008cc74	ldr	d0, [sp, #0x18]
000000000008cc78	ldur	d1, [x27, #-0x20]
000000000008cc7c	fcmp	d0, d1
000000000008cc80	b.ne	0x8cca8
000000000008cc84	ldrb	w9, [sp, #0x20]
000000000008cc88	ldurb	w10, [x27, #-0x18]
000000000008cc8c	cmp	w9, w10
000000000008cc90	b.ne	0x8cca8
000000000008cc94	sub	x1, x27, #0x14
000000000008cc98	mov	x0, x23
000000000008cc9c	bl	__ZNK7CDColorneERKS_
000000000008cca0	cbz	w0, 0x8ccc4
000000000008cca4	ldp	x8, x27, [sp, #0x38]
000000000008cca8	cmp	x8, x27
000000000008ccac	b.eq	0x8cce0
000000000008ccb0	ldrsh	w10, [sp, #0x10]
000000000008ccb4	mov	x9, x27
000000000008ccb8	ldrsh	w11, [x9, #-0x28]!
000000000008ccbc	cmp	w10, w11
000000000008ccc0	b.ge	0x8ccd4
000000000008ccc4	mov	w26, #0x1
000000000008ccc8	b	0x8cd4c
000000000008cccc	mov	x27, x8
000000000008ccd0	b	0x8cd0c
000000000008ccd4	b.ne	0x8cce0
000000000008ccd8	str	x9, [sp, #0x40]
000000000008ccdc	mov	x27, x9
000000000008cce0	cmp	x8, x27
000000000008cce4	b.eq	0x8cd0c
000000000008cce8	ldrsb	w8, [x22, #0x107]
000000000008ccec	tbnz	w8, #0x1f, 0x8ccf8
000000000008ccf0	and	x8, x8, #0xff
000000000008ccf4	b	0x8ccfc
000000000008ccf8	ldr	x8, [x22, #0xf8]
000000000008ccfc	ldrsh	x9, [sp, #0x10]
000000000008cd00	add	x8, x28, x8
000000000008cd04	cmp	x8, x9
000000000008cd08	b.ls	0x8cd4c
000000000008cd0c	ldr	x8, [sp, #0x48]
000000000008cd10	cmp	x27, x8
000000000008cd14	b.eq	0x8cd40
000000000008cd18	ldr	q0, [sp, #0x10]
000000000008cd1c	ldrb	w8, [sp, #0x20]
000000000008cd20	strb	w8, [x27, #0x10]
000000000008cd24	str	q0, [x27]
000000000008cd28	add	x0, x27, #0x14
000000000008cd2c	mov	x1, x23
000000000008cd30	bl	__ZN7CDColorC1ERKS_
000000000008cd34	add	x8, x27, #0x28
000000000008cd38	str	x8, [sp, #0x40]
000000000008cd3c	b	0x8cd4c
000000000008cd40	add	x0, sp, #0x38
000000000008cd44	add	x1, sp, #0x10
000000000008cd48	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000008cd4c	add	x25, x25, #0x28
000000000008cd50	ldr	x8, [x22, #0x110]
000000000008cd54	cmp	x25, x8
000000000008cd58	b.ne	0x8cbd8
000000000008cd5c	tbz	w26, #0x0, 0x8cd6c
000000000008cd60	add	x1, sp, #0x38
000000000008cd64	mov	x0, x22
000000000008cd68	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
000000000008cd6c	ldr	x0, [sp, #0x38]
000000000008cd70	cbz	x0, 0x8cd7c
000000000008cd74	str	x0, [sp, #0x40]
000000000008cd78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008cd7c	mov	x0, x22
000000000008cd80	mov	x1, x21
000000000008cd84	mov	x2, x20
000000000008cd88	mov	x3, x19
000000000008cd8c	bl	__ZN6CDText17AdjustAttachmentsEiii
000000000008cd90	ldp	x29, x30, [sp, #0xa0]
000000000008cd94	ldp	x20, x19, [sp, #0x90]
000000000008cd98	ldp	x22, x21, [sp, #0x80]
000000000008cd9c	ldp	x24, x23, [sp, #0x70]
000000000008cda0	ldp	x26, x25, [sp, #0x60]
000000000008cda4	ldp	x28, x27, [sp, #0x50]
000000000008cda8	add	sp, sp, #0xb0
000000000008cdac	ret
000000000008cdb0	b	0x8cdb8
000000000008cdb4	b	0x8cdb8
000000000008cdb8	mov	x19, x0
000000000008cdbc	ldr	x0, [sp, #0x38]
000000000008cdc0	cbz	x0, 0x8cdcc
000000000008cdc4	str	x0, [sp, #0x40]
000000000008cdc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008cdcc	mov	x0, x19
000000000008cdd0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::ApplyFontStyleSettings(DocSettings const&)`

- **符号原名**：`__ZN6CDText22ApplyFontStyleSettingsERK11DocSettings`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
00000000000ba2c0	sub	sp, sp, #0x90
00000000000ba2c4	stp	d9, d8, [sp, #0x20]
00000000000ba2c8	stp	x28, x27, [sp, #0x30]
00000000000ba2cc	stp	x26, x25, [sp, #0x40]
00000000000ba2d0	stp	x24, x23, [sp, #0x50]
00000000000ba2d4	stp	x22, x21, [sp, #0x60]
00000000000ba2d8	stp	x20, x19, [sp, #0x70]
00000000000ba2dc	stp	x29, x30, [sp, #0x80]
00000000000ba2e0	add	x29, sp, #0x80
00000000000ba2e4	mov	x22, x1
00000000000ba2e8	mov	x19, x0
00000000000ba2ec	mov	w0, #0x38
00000000000ba2f0	bl	0x5759bc ; symbol stub for: __Znwm
00000000000ba2f4	mov	x20, x0
00000000000ba2f8	mov	x1, x19
00000000000ba2fc	bl	__ZN14UndoTitleStyleC1EP6CDText
00000000000ba300	ldr	x8, [x19]
00000000000ba304	ldr	x8, [x8, #0x1c8]
00000000000ba308	mov	x0, x19
00000000000ba30c	mov	x1, x20
00000000000ba310	mov	w2, #0x0
00000000000ba314	blr	x8
00000000000ba318	ldr	x8, [x19, #0x190]
00000000000ba31c	cbnz	x8, 0xba334
00000000000ba320	ldr	x8, [x19]
00000000000ba324	ldr	x8, [x8, #0x460]
00000000000ba328	mov	x0, x19
00000000000ba32c	blr	x8
00000000000ba330	cbz	w0, 0xba508
00000000000ba334	mov	w21, #0x81a
00000000000ba338	mov	w27, #0x1
00000000000ba33c	mov	x0, x22
00000000000ba340	mov	x1, x21
00000000000ba344	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba348	mov	x20, x0
00000000000ba34c	cbz	w0, 0xba368
00000000000ba350	mov	x0, x22
00000000000ba354	mov	x1, x21
00000000000ba358	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba35c	bl	__ZNK9CDVariant5AsIntEv
00000000000ba360	mov	x21, x0
00000000000ba364	b	0xba36c
00000000000ba368	mov	w21, #0x0
00000000000ba36c	cmp	w27, #0x0
00000000000ba370	mov	w8, #0x81c
00000000000ba374	cinc	w24, w8, eq
00000000000ba378	mov	x0, x22
00000000000ba37c	mov	x1, x24
00000000000ba380	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba384	mov	x23, x0
00000000000ba388	movi	d8, #0000000000000000
00000000000ba38c	cbz	w0, 0xba3a4
00000000000ba390	mov	x0, x22
00000000000ba394	mov	x1, x24
00000000000ba398	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba39c	bl	__ZNK9CDVariant8AsDoubleEv
00000000000ba3a0	fmov	d8, d0
00000000000ba3a4	cmp	w27, #0x0
00000000000ba3a8	mov	w8, #0x81e
00000000000ba3ac	cinc	w25, w8, eq
00000000000ba3b0	mov	x0, x22
00000000000ba3b4	mov	x1, x25
00000000000ba3b8	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba3bc	mov	x24, x0
00000000000ba3c0	cbz	w0, 0xba3dc
00000000000ba3c4	mov	x0, x22
00000000000ba3c8	mov	x1, x25
00000000000ba3cc	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba3d0	bl	__ZNK9CDVariant5AsIntEv
00000000000ba3d4	and	w28, w0, #0xff
00000000000ba3d8	b	0xba3e0
00000000000ba3dc	mov	w28, #0x0
00000000000ba3e0	cmp	w27, #0x0
00000000000ba3e4	mov	w8, #0x820
00000000000ba3e8	cinc	w26, w8, eq
00000000000ba3ec	mov	x0, x22
00000000000ba3f0	mov	x1, x26
00000000000ba3f4	bl	__ZNK11DocSettings10HasSettingE10CDXDatumID
00000000000ba3f8	mov	x25, x0
00000000000ba3fc	add	x0, sp, #0x10
00000000000ba400	bl	__ZN7CDColorC1Ev
00000000000ba404	cbz	w25, 0xba424
00000000000ba408	mov	x0, x22
00000000000ba40c	mov	x1, x26
00000000000ba410	bl	__ZNK11DocSettings10GetSettingE10CDXDatumID
00000000000ba414	mov	x8, sp
00000000000ba418	bl	__ZNK9CDVariant7AsColorEv
00000000000ba41c	ldr	q0, [sp]
00000000000ba420	str	q0, [sp, #0x10]
00000000000ba424	cmp	w27, #0x0
00000000000ba428	mov	w8, #0x60
00000000000ba42c	cinc	x10, x8, eq
00000000000ba430	ldp	x8, x9, [x19, #0x108]
00000000000ba434	cmp	x8, x9
00000000000ba438	b.eq	0xba4e4
00000000000ba43c	ldrb	w10, [x22, x10]
00000000000ba440	orr	w11, w10, w28
00000000000ba444	mvn	w11, w11
00000000000ba448	cbnz	w20, 0xba458
00000000000ba44c	cbnz	w23, 0xba460
00000000000ba450	cbnz	w24, 0xba468
00000000000ba454	b	0xba4c8
00000000000ba458	strh	w21, [x8, #0x2]
00000000000ba45c	cbz	w23, 0xba450
00000000000ba460	str	d8, [x8, #0x8]
00000000000ba464	cbz	w24, 0xba4c8
00000000000ba468	ldrb	w13, [x8, #0x10]
00000000000ba46c	and	w12, w13, #0x60
00000000000ba470	orr	w14, w13, w10
00000000000ba474	mvn	w14, w14
00000000000ba478	orr	w14, w14, #0xffffff00
00000000000ba47c	and	w14, w28, w14
00000000000ba480	and	w15, w13, w11
00000000000ba484	bic	w13, w13, w15
00000000000ba488	orr	w13, w13, w14
00000000000ba48c	strb	w13, [x8, #0x10]
00000000000ba490	cmp	w12, #0x20
00000000000ba494	b.eq	0xba4bc
00000000000ba498	cmp	w12, #0x40
00000000000ba49c	b.eq	0xba4b0
00000000000ba4a0	cmp	w12, #0x60
00000000000ba4a4	b.ne	0xba4c8
00000000000ba4a8	orr	w12, w13, #0x60
00000000000ba4ac	b	0xba4c4
00000000000ba4b0	and	w12, w13, #0xffffff9f
00000000000ba4b4	orr	w12, w12, #0x40
00000000000ba4b8	b	0xba4c4
00000000000ba4bc	and	w12, w13, #0xffffffbf
00000000000ba4c0	orr	w12, w12, #0x20
00000000000ba4c4	strb	w12, [x8, #0x10]
00000000000ba4c8	cbz	w25, 0xba4d8
00000000000ba4cc	ldr	q0, [sp, #0x10]
00000000000ba4d0	stur	q0, [x8, #0x14]
00000000000ba4d4	ldr	x9, [x19, #0x110]
00000000000ba4d8	add	x8, x8, #0x28
00000000000ba4dc	cmp	x8, x9
00000000000ba4e0	b.ne	0xba448
00000000000ba4e4	ldp	x29, x30, [sp, #0x80]
00000000000ba4e8	ldp	x20, x19, [sp, #0x70]
00000000000ba4ec	ldp	x22, x21, [sp, #0x60]
00000000000ba4f0	ldp	x24, x23, [sp, #0x50]
00000000000ba4f4	ldp	x26, x25, [sp, #0x40]
00000000000ba4f8	ldp	x28, x27, [sp, #0x30]
00000000000ba4fc	ldp	d9, d8, [sp, #0x20]
00000000000ba500	add	sp, sp, #0x90
00000000000ba504	ret
00000000000ba508	mov	w27, #0x0
00000000000ba50c	mov	w21, #0x81b
00000000000ba510	b	0xba33c
00000000000ba514	mov	x19, x0
00000000000ba518	mov	x0, x20
00000000000ba51c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ba520	mov	x0, x19
00000000000ba524	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::UpdateOnMove(CdSelection const&)`

- **符号原名**：`__ZN6CDText12UpdateOnMoveERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
000000000008b538	sub	sp, sp, #0xe0
000000000008b53c	stp	d11, d10, [sp, #0x90]
000000000008b540	stp	d9, d8, [sp, #0xa0]
000000000008b544	stp	x22, x21, [sp, #0xb0]
000000000008b548	stp	x20, x19, [sp, #0xc0]
000000000008b54c	stp	x29, x30, [sp, #0xd0]
000000000008b550	add	x29, sp, #0xd0
000000000008b554	ldr	x8, [x0, #0x70]
000000000008b558	ldr	x22, [x8, #0x1690]
000000000008b55c	ldr	x8, [x8, #0x1698]
000000000008b560	cmp	x22, x8
000000000008b564	b.eq	0x8b75c
000000000008b568	mov	x19, x1
000000000008b56c	mov	x20, x0
000000000008b570	fmov.2d	v0, #0.50000000
000000000008b574	str	q0, [sp]
000000000008b578	fmov	d9, #0.50000000
000000000008b57c	ldr	x0, [x22]
000000000008b580	ldr	x8, [x0, #0xe0]
000000000008b584	cmp	x8, x20
000000000008b588	b.ne	0x8b748
000000000008b58c	ldr	w8, [x0, #0x30]
000000000008b590	cmp	w8, #0x2
000000000008b594	b.eq	0x8b650
000000000008b598	cmp	w8, #0x1
000000000008b59c	b.ne	0x8b670
000000000008b5a0	add	x21, x0, #0x28
000000000008b5a4	ldr	x8, [x20]
000000000008b5a8	ldr	x9, [x8, #0x1d0]
000000000008b5ac	sub	x8, x29, #0x60
000000000008b5b0	mov	x0, x20
000000000008b5b4	blr	x9
000000000008b5b8	ldur	d0, [x29, #-0x60]
000000000008b5bc	ldur	d1, [x29, #-0x50]
000000000008b5c0	fadd	d0, d0, d1
000000000008b5c4	fmul	d8, d0, d9
000000000008b5c8	ldr	x8, [x22]
000000000008b5cc	add	x0, x8, #0x10
000000000008b5d0	add	x8, sp, #0x50
000000000008b5d4	mov	w1, #0x0
000000000008b5d8	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000008b5dc	ldr	d0, [sp, #0x50]
000000000008b5e0	ldr	d1, [sp, #0x60]
000000000008b5e4	fadd	d0, d0, d1
000000000008b5e8	fmul	d0, d0, d9
000000000008b5ec	fsub	d8, d8, d0
000000000008b5f0	ldr	x8, [x20]
000000000008b5f4	ldr	x9, [x8, #0x1d0]
000000000008b5f8	add	x8, sp, #0x30
000000000008b5fc	mov	x0, x20
000000000008b600	blr	x9
000000000008b604	ldr	d0, [sp, #0x38]
000000000008b608	ldr	d1, [sp, #0x48]
000000000008b60c	fadd	d0, d0, d1
000000000008b610	fmul	d10, d0, d9
000000000008b614	ldr	x8, [x22]
000000000008b618	add	x0, x8, #0x10
000000000008b61c	add	x8, sp, #0x10
000000000008b620	mov	w1, #0x0
000000000008b624	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000008b628	ldr	d0, [sp, #0x18]
000000000008b62c	ldr	d1, [sp, #0x28]
000000000008b630	fadd	d0, d0, d1
000000000008b634	fmul	d0, d0, d9
000000000008b638	fsub	d1, d10, d0
000000000008b63c	fmov	d0, d8
000000000008b640	bl	0x575b54 ; symbol stub for: _atan2
000000000008b644	mov	x0, x21
000000000008b648	bl	__ZN20CDPositionableObject19SetPositioningAngleEd
000000000008b64c	b	0x8b748
000000000008b650	ldr	x8, [x0]
000000000008b654	ldr	x8, [x8, #0x60]
000000000008b658	mov	x1, x19
000000000008b65c	blr	x8
000000000008b660	mov	x8, x0
000000000008b664	ldr	x0, [x22]
000000000008b668	cbz	w8, 0x8b6e8
000000000008b66c	ldr	w8, [x0, #0x30]
000000000008b670	cmp	w8, #0x3
000000000008b674	b.ne	0x8b6a0
000000000008b678	ldr	x8, [x19]
000000000008b67c	ldr	x8, [x8, #0x68]
000000000008b680	mov	x0, x19
000000000008b684	mov	x1, x20
000000000008b688	blr	x8
000000000008b68c	mov	x8, x0
000000000008b690	ldr	x0, [x22]
000000000008b694	cbz	w8, 0x8b6a0
000000000008b698	add	x21, x0, #0x28
000000000008b69c	b	0x8b6cc
000000000008b6a0	ldr	x8, [x0]
000000000008b6a4	ldr	x8, [x8, #0x60]
000000000008b6a8	mov	x1, x19
000000000008b6ac	blr	x8
000000000008b6b0	tbnz	w0, #0x0, 0x8b748
000000000008b6b4	ldr	x8, [x22]
000000000008b6b8	add	x0, x8, #0x28
000000000008b6bc	mov	w1, #0x3
000000000008b6c0	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
000000000008b6c4	ldr	x8, [x22]
000000000008b6c8	add	x21, x8, #0x28
000000000008b6cc	ldr	x8, [x20]
000000000008b6d0	ldr	x9, [x8, #0x1f8]
000000000008b6d4	sub	x8, x29, #0x60
000000000008b6d8	mov	x0, x20
000000000008b6dc	blr	x9
000000000008b6e0	sub	x1, x29, #0x60
000000000008b6e4	b	0x8b740
000000000008b6e8	add	x21, x0, #0x28
000000000008b6ec	ldr	x8, [x20]
000000000008b6f0	ldr	x9, [x8, #0x1f8]
000000000008b6f4	add	x8, sp, #0x30
000000000008b6f8	mov	x0, x20
000000000008b6fc	blr	x9
000000000008b700	ldr	x8, [x22]
000000000008b704	add	x0, x8, #0x10
000000000008b708	sub	x8, x29, #0x60
000000000008b70c	mov	w1, #0x0
000000000008b710	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000008b714	ldr	d0, [sp, #0x40]
000000000008b718	ldp	q1, q2, [x29, #-0x60]
000000000008b71c	fadd.2d	v1, v1, v2
000000000008b720	ldr	q2, [sp]
000000000008b724	fmul.2d	v1, v1, v2
000000000008b728	ext.16b	v1, v1, v1, #0x8
000000000008b72c	ldr	q2, [sp, #0x30]
000000000008b730	fsub.2d	v1, v2, v1
000000000008b734	str	q1, [sp, #0x50]
000000000008b738	str	d0, [sp, #0x60]
000000000008b73c	add	x1, sp, #0x50
000000000008b740	mov	x0, x21
000000000008b744	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
000000000008b748	add	x22, x22, #0x8
000000000008b74c	ldr	x8, [x20, #0x70]
000000000008b750	ldr	x8, [x8, #0x1698]
000000000008b754	cmp	x22, x8
000000000008b758	b.ne	0x8b57c
000000000008b75c	ldp	x29, x30, [sp, #0xd0]
000000000008b760	ldp	x20, x19, [sp, #0xc0]
000000000008b764	ldp	x22, x21, [sp, #0xb0]
000000000008b768	ldp	d9, d8, [sp, #0xa0]
000000000008b76c	ldp	d11, d10, [sp, #0x90]
000000000008b770	add	sp, sp, #0xe0
000000000008b774	ret
```

### `CDText::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK6CDText4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
00000000000b9afc	sub	sp, sp, #0xa0
00000000000b9b00	stp	x24, x23, [sp, #0x60]
00000000000b9b04	stp	x22, x21, [sp, #0x70]
00000000000b9b08	stp	x20, x19, [sp, #0x80]
00000000000b9b0c	stp	x29, x30, [sp, #0x90]
00000000000b9b10	add	x29, sp, #0x90
00000000000b9b14	mov	x20, x1
00000000000b9b18	mov	x19, x0
00000000000b9b1c	ldr	x0, [x0, #0x70]
00000000000b9b20	bl	__ZNK4Page20GetEditingTextObjectEv
00000000000b9b24	cmp	x0, x19
00000000000b9b28	b.eq	0xb9c50
00000000000b9b2c	adrp	x0, 1372 ; 0x615000
00000000000b9b30	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
00000000000b9b34	bl	__Z14GetPrefIntegerPKc
00000000000b9b38	mov	x21, x0
00000000000b9b3c	mov	x0, x19
00000000000b9b40	bl	__ZNK8CDObject8GetScaleEv
00000000000b9b44	ldr	d0, [x20, #0x8]
00000000000b9b48	bl	__ZNK8DocScale17InternToCurYCoordEd
00000000000b9b4c	sub	w22, w0, w21
00000000000b9b50	mov	x0, x19
00000000000b9b54	bl	__ZNK8CDObject8GetScaleEv
00000000000b9b58	ldr	d0, [x20]
00000000000b9b5c	bl	__ZNK8DocScale17InternToCurXCoordEd
00000000000b9b60	sub	w23, w0, w21
00000000000b9b64	mov	x0, x19
00000000000b9b68	bl	__ZNK8CDObject8GetScaleEv
00000000000b9b6c	ldr	d0, [x20, #0x8]
00000000000b9b70	bl	__ZNK8DocScale17InternToCurYCoordEd
00000000000b9b74	add	w21, w21, #0x1
00000000000b9b78	add	w24, w21, w0
00000000000b9b7c	mov	x0, x19
00000000000b9b80	bl	__ZNK8CDObject8GetScaleEv
00000000000b9b84	ldr	d0, [x20]
00000000000b9b88	bl	__ZNK8DocScale17InternToCurXCoordEd
00000000000b9b8c	add	w20, w21, w0
00000000000b9b90	add	x8, sp, #0x40
00000000000b9b94	mov	x0, x19
00000000000b9b98	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
00000000000b9b9c	mov	w0, #0x0
00000000000b9ba0	ldp	w8, w9, [sp, #0x40]
00000000000b9ba4	cmp	w8, w22
00000000000b9ba8	csel	w8, w8, w22, gt
00000000000b9bac	cmp	w9, w23
00000000000b9bb0	csel	w10, w9, w23, gt
00000000000b9bb4	ldp	w9, w11, [sp, #0x48]
00000000000b9bb8	cmp	w9, w24
00000000000b9bbc	csel	w9, w9, w24, lt
00000000000b9bc0	cmp	w9, w8
00000000000b9bc4	csel	w12, w9, w8, gt
00000000000b9bc8	cmp	w11, w20
00000000000b9bcc	csel	w11, w11, w20, lt
00000000000b9bd0	stp	w8, w10, [x29, #-0x40]
00000000000b9bd4	cmp	w11, w10
00000000000b9bd8	csel	w13, w11, w10, gt
00000000000b9bdc	stp	w12, w13, [x29, #-0x38]
00000000000b9be0	cmp	w10, w11
00000000000b9be4	b.ge	0xb9d0c
00000000000b9be8	cmp	w8, w9
00000000000b9bec	b.ge	0xb9d0c
00000000000b9bf0	mov	x0, x19
00000000000b9bf4	bl	__ZNK6CDText14GetTitleDrawerEv
00000000000b9bf8	ldr	x8, [x0, #0xe8]
00000000000b9bfc	cbnz	x8, 0xb9c10
00000000000b9c00	ldr	x8, [x19]
00000000000b9c04	ldr	x8, [x8, #0xb8]
00000000000b9c08	mov	x0, x19
00000000000b9c0c	blr	x8
00000000000b9c10	mov	x0, x19
00000000000b9c14	bl	__ZNK8CDObject8GetScaleEv
00000000000b9c18	add	x8, sp, #0x20
00000000000b9c1c	sub	x1, x29, #0x40
00000000000b9c20	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
00000000000b9c24	ldrb	w8, [x19, #0x1d0]
00000000000b9c28	cbz	w8, 0xb9cd4
00000000000b9c2c	ldr	x8, [x19]
00000000000b9c30	ldr	x9, [x8, #0x1d8]
00000000000b9c34	mov	x8, sp
00000000000b9c38	mov	x0, x19
00000000000b9c3c	blr	x9
00000000000b9c40	add	x0, sp, #0x20
00000000000b9c44	mov	x1, sp
00000000000b9c48	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000000b9c4c	b	0xb9d0c
00000000000b9c50	ldr	x0, [x19, #0x70]
00000000000b9c54	bl	__ZNK4Page19GetActiveTextEditorEv
00000000000b9c58	cbz	x0, 0xb9b2c
00000000000b9c5c	ldr	x0, [x19, #0x70]
00000000000b9c60	bl	__ZNK4Page19GetActiveTextEditorEv
00000000000b9c64	ldr	x8, [x0]
00000000000b9c68	ldr	x9, [x8, #0xe8]
00000000000b9c6c	add	x8, sp, #0x20
00000000000b9c70	blr	x9
00000000000b9c74	mov	x0, x19
00000000000b9c78	bl	__ZNK8CDObject8GetScaleEv
00000000000b9c7c	mov	x21, x0
00000000000b9c80	ldr	d0, [x20]
00000000000b9c84	bl	__ZNK8DocScale17InternToCurXCoordEd
00000000000b9c88	mov	x19, x0
00000000000b9c8c	ldr	d0, [x20, #0x8]
00000000000b9c90	mov	x0, x21
00000000000b9c94	bl	__ZNK8DocScale17InternToCurYCoordEd
00000000000b9c98	mov	x8, x0
00000000000b9c9c	mov	w0, #0x0
00000000000b9ca0	ldr	w9, [sp, #0x24]
00000000000b9ca4	cmp	w9, w19
00000000000b9ca8	b.gt	0xb9d0c
00000000000b9cac	ldr	w9, [sp, #0x2c]
00000000000b9cb0	cmp	w9, w19
00000000000b9cb4	b.le	0xb9d0c
00000000000b9cb8	ldr	w9, [sp, #0x20]
00000000000b9cbc	cmp	w9, w8
00000000000b9cc0	b.gt	0xb9d0c
00000000000b9cc4	ldr	w9, [sp, #0x28]
00000000000b9cc8	cmp	w9, w8
00000000000b9ccc	cset	w0, gt
00000000000b9cd0	b	0xb9d0c
00000000000b9cd4	mov	x0, x19
00000000000b9cd8	bl	__ZNK6CDText14GetTitleDrawerEv
00000000000b9cdc	ldp	x19, x20, [x0, #0xb8]
00000000000b9ce0	cmp	x19, x20
00000000000b9ce4	b.eq	0xb9d08
00000000000b9ce8	add	x0, sp, #0x20
00000000000b9cec	mov	x1, x19
00000000000b9cf0	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
00000000000b9cf4	tbnz	w0, #0x0, 0xb9d0c
00000000000b9cf8	add	x19, x19, #0x20
00000000000b9cfc	cmp	x19, x20
00000000000b9d00	b.ne	0xb9ce8
00000000000b9d04	b	0xb9d0c
00000000000b9d08	mov	w0, #0x0
00000000000b9d0c	ldp	x29, x30, [sp, #0x90]
00000000000b9d10	ldp	x20, x19, [sp, #0x80]
00000000000b9d14	ldp	x22, x21, [sp, #0x70]
00000000000b9d18	ldp	x24, x23, [sp, #0x60]
00000000000b9d1c	add	sp, sp, #0xa0
00000000000b9d20	ret
```

### `CDText::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK6CDText15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
00000000000b87d0	sub	sp, sp, #0x80
00000000000b87d4	stp	x24, x23, [sp, #0x40]
00000000000b87d8	stp	x22, x21, [sp, #0x50]
00000000000b87dc	stp	x20, x19, [sp, #0x60]
00000000000b87e0	stp	x29, x30, [sp, #0x70]
00000000000b87e4	add	x29, sp, #0x70
00000000000b87e8	mov	x19, x1
00000000000b87ec	mov	x20, x0
00000000000b87f0	ldr	x0, [x0, #0x70]
00000000000b87f4	bl	__ZNK4Page20GetEditingTextObjectEv
00000000000b87f8	cbz	x0, 0xb880c
00000000000b87fc	ldr	x0, [x20, #0x70]
00000000000b8800	bl	__ZNK4Page20GetEditingTextObjectEv
00000000000b8804	cmp	x0, x20
00000000000b8808	b.eq	0xb899c
00000000000b880c	ldr	x8, [x20, #0x190]
00000000000b8810	cbz	x8, 0xb8958
00000000000b8814	mov	x0, x20
00000000000b8818	bl	__ZNK6CDText14GetTitleDrawerEv
00000000000b881c	ldp	x8, x9, [x0, #0xb8]
00000000000b8820	cmp	x8, x9
00000000000b8824	b.eq	0xb8958
00000000000b8828	ldr	x8, [x20]
00000000000b882c	ldr	x8, [x8, #0x70]
00000000000b8830	mov	x0, x20
00000000000b8834	blr	x8
00000000000b8838	tbnz	w0, #0x1f, 0xb8958
00000000000b883c	ldr	x21, [x20, #0x190]
00000000000b8840	bl	__Z14GetCurrentToolv
00000000000b8844	mov	x22, x0
00000000000b8848	bl	__Z21GetCurrentToolSubTypev
00000000000b884c	mov	x23, x0
00000000000b8850	stp	xzr, xzr, [sp, #0x28]
00000000000b8854	str	xzr, [sp, #0x20]
00000000000b8858	mov	w0, #0x13
00000000000b885c	bl	__Z14KB_TestKeyDownh
00000000000b8860	mov	x24, x0
00000000000b8864	mov	w0, #0xb
00000000000b8868	bl	__Z14KB_TestKeyDownh
00000000000b886c	mov	x5, x0
00000000000b8870	ldr	x8, [x21]
00000000000b8874	ldr	x8, [x8, #0x2b8]
00000000000b8878	add	x3, sp, #0x20
00000000000b887c	mov	x0, x21
00000000000b8880	mov	x1, x22
00000000000b8884	mov	x2, x23
00000000000b8888	mov	x4, x24
00000000000b888c	blr	x8
00000000000b8890	cbz	w0, 0xb8958
00000000000b8894	bl	__Z14GetCurrentToolv
00000000000b8898	cmp	w0, #0x7
00000000000b889c	b.eq	0xb8900
00000000000b88a0	bl	__Z14GetCurrentToolv
00000000000b88a4	cmp	w0, #0x3
00000000000b88a8	b.eq	0xb8900
00000000000b88ac	mov	w0, #0x3d
00000000000b88b0	bl	__Z18IsFeatureAvailable7Feature
00000000000b88b4	cbz	w0, 0xb88c4
00000000000b88b8	bl	__Z14GetCurrentToolv
00000000000b88bc	cmp	w0, #0x9
00000000000b88c0	b.eq	0xb8900
00000000000b88c4	mov	w0, #0x38
00000000000b88c8	bl	__Z18IsFeatureAvailable7Feature
00000000000b88cc	cbz	w0, 0xb88dc
00000000000b88d0	bl	__Z14GetCurrentToolv
00000000000b88d4	cmp	w0, #0x4
00000000000b88d8	b.eq	0xb8900
00000000000b88dc	bl	__Z14GetCurrentToolv
00000000000b88e0	cmp	w0, #0x19
00000000000b88e4	b.eq	0xb8900
00000000000b88e8	bl	__Z14GetCurrentToolv
00000000000b88ec	cmp	w0, #0x1d
00000000000b88f0	b.eq	0xb8900
00000000000b88f4	bl	__Z14GetCurrentToolv
00000000000b88f8	cmp	w0, #0x2
00000000000b88fc	b.ne	0xb8958
00000000000b8900	ldr	x8, [x20]
00000000000b8904	ldr	x8, [x8, #0x70]
00000000000b8908	mov	x0, x20
00000000000b890c	blr	x8
00000000000b8910	mov	x1, x0
00000000000b8914	mov	x0, x20
00000000000b8918	bl	__ZNK6CDText11GetCharRectEi
00000000000b891c	ldr	q1, [x0]
00000000000b8920	ldr	q0, [x0, #0x10]
00000000000b8924	stp	q1, q0, [sp]
00000000000b8928	mov	x0, x20
00000000000b892c	bl	__ZNK8CDObject8GetScaleEv
00000000000b8930	ldr	d0, [x0, #0x8]
00000000000b8934	fadd	d0, d0, d0
00000000000b8938	dup.2d	v0, v0[0]
00000000000b893c	ldp	q1, q2, [sp]
00000000000b8940	fsub.2d	v1, v1, v0
00000000000b8944	fadd.2d	v0, v0, v2
00000000000b8948	stp	q1, q0, [sp, #0x20]
00000000000b894c	ldr	x8, [x19]
00000000000b8950	ldr	x8, [x8, #0x20]
00000000000b8954	b	0xb8990
00000000000b8958	ldr	x8, [x20]
00000000000b895c	ldr	x9, [x8, #0x1d0]
00000000000b8960	add	x8, sp, #0x20
00000000000b8964	mov	x0, x20
00000000000b8968	blr	x9
00000000000b896c	mov	x0, x20
00000000000b8970	bl	__ZNK8CDObject18GetInternToleranceEv
00000000000b8974	dup.2d	v0, v0[0]
00000000000b8978	ldp	q1, q2, [sp, #0x20]
00000000000b897c	fsub.2d	v1, v1, v0
00000000000b8980	fadd.2d	v0, v0, v2
00000000000b8984	stp	q1, q0, [sp, #0x20]
00000000000b8988	ldr	x8, [x19]
00000000000b898c	ldr	x8, [x8, #0x60]
00000000000b8990	add	x1, sp, #0x20
00000000000b8994	mov	x0, x19
00000000000b8998	blr	x8
00000000000b899c	ldp	x29, x30, [sp, #0x70]
00000000000b89a0	ldp	x20, x19, [sp, #0x60]
00000000000b89a4	ldp	x22, x21, [sp, #0x50]
00000000000b89a8	ldp	x24, x23, [sp, #0x40]
00000000000b89ac	add	sp, sp, #0x80
00000000000b89b0	ret
```

### `CDText::Delete()`

- **符号原名**：`__ZN6CDText6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
00000000000b5790	sub	sp, sp, #0x60
00000000000b5794	stp	x24, x23, [sp, #0x20]
00000000000b5798	stp	x22, x21, [sp, #0x30]
00000000000b579c	stp	x20, x19, [sp, #0x40]
00000000000b57a0	stp	x29, x30, [sp, #0x50]
00000000000b57a4	add	x29, sp, #0x50
00000000000b57a8	ldrb	w8, [x0, #0x38]
00000000000b57ac	cbnz	w8, 0xb5914
00000000000b57b0	mov	x19, x0
00000000000b57b4	ldr	x20, [x0, #0x70]
00000000000b57b8	mov	x0, x20
00000000000b57bc	bl	__ZNK4Page20GetEditingTextObjectEv
00000000000b57c0	cmp	x0, x19
00000000000b57c4	b.ne	0xb57d4
00000000000b57c8	mov	x0, x20
00000000000b57cc	mov	w1, #0x0
00000000000b57d0	bl	__ZN4Page10EndEditingEb
00000000000b57d4	add	x8, sp, #0x8
00000000000b57d8	add	x23, x8, #0x8
00000000000b57dc	stp	xzr, xzr, [sp, #0x10]
00000000000b57e0	str	x23, [sp, #0x8]
00000000000b57e4	ldr	x21, [x19, #0x190]
00000000000b57e8	cbz	x21, 0xb57f4
00000000000b57ec	ldrb	w8, [x21, #0x38]
00000000000b57f0	cbz	w8, 0xb585c
00000000000b57f4	mov	x0, x19
00000000000b57f8	bl	__ZNK6CDText19GetChemicalPropertyEv
00000000000b57fc	str	x0, [sp]
00000000000b5800	cbz	x0, 0xb58ac
00000000000b5804	add	x0, sp, #0x8
00000000000b5808	mov	x1, sp
00000000000b580c	mov	x2, sp
00000000000b5810	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000b5814	ldr	x21, [x20, #0x8]
00000000000b5818	ldr	w8, [x21, #0x274]
00000000000b581c	cmp	w8, #0x0
00000000000b5820	b.gt	0xb584c
00000000000b5824	mov	w0, #0x28
00000000000b5828	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b582c	mov	x22, x0
00000000000b5830	ldr	x2, [sp]
00000000000b5834	mov	x1, x20
00000000000b5838	bl	__ZN26UndoDeleteChemicalPropertyC1EP4PageP18CDChemicalProperty
00000000000b583c	mov	x0, x21
00000000000b5840	mov	x1, x22
00000000000b5844	mov	w2, #0x1
00000000000b5848	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000000b584c	ldr	x1, [sp]
00000000000b5850	mov	x0, x19
00000000000b5854	bl	__ZN8CDObject14RemovePropertyEP18CDChemicalProperty
00000000000b5858	b	0xb58ac
00000000000b585c	ldr	x8, [x20, #0x8]
00000000000b5860	ldrb	w8, [x8, #0x270]
00000000000b5864	cbnz	w8, 0xb5870
00000000000b5868	mov	x0, x21
00000000000b586c	bl	__ZN6CDAtom8ModifiedEv
00000000000b5870	str	xzr, [x21, #0xf8]
00000000000b5874	mov	x0, x21
00000000000b5878	mov	w1, #0x1
00000000000b587c	mov	w2, #0x0
00000000000b5880	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
00000000000b5884	ldr	x8, [x21]
00000000000b5888	ldr	x8, [x8, #0x348]
00000000000b588c	mov	x0, x21
00000000000b5890	blr	x8
00000000000b5894	ldr	x8, [x21, #0x70]
00000000000b5898	add	x0, x8, #0x518
00000000000b589c	bl	__ZNK12CdAllObjects10InvalidateEv
00000000000b58a0	ldr	x0, [x21, #0x70]
00000000000b58a4	mov	w1, #0x1
00000000000b58a8	bl	__ZN4Page23SetTimeToCheckForErrorsEb
00000000000b58ac	ldr	x8, [x19]
00000000000b58b0	ldr	x8, [x8, #0x490]
00000000000b58b4	mov	x0, x19
00000000000b58b8	blr	x8
00000000000b58bc	ldr	x19, [sp, #0x8]
00000000000b58c0	cmp	x19, x23
00000000000b58c4	b.eq	0xb5908
00000000000b58c8	ldr	x0, [x19, #0x20]
00000000000b58cc	bl	__ZN18CDChemicalProperty6DeleteEv
00000000000b58d0	ldr	x9, [x19, #0x8]
00000000000b58d4	cbz	x9, 0xb58e8
00000000000b58d8	mov	x8, x9
00000000000b58dc	ldr	x9, [x9]
00000000000b58e0	cbnz	x9, 0xb58d8
00000000000b58e4	b	0xb58fc
00000000000b58e8	ldr	x8, [x19, #0x10]
00000000000b58ec	ldr	x9, [x8]
00000000000b58f0	cmp	x9, x19
00000000000b58f4	mov	x19, x8
00000000000b58f8	b.ne	0xb58e8
00000000000b58fc	mov	x19, x8
00000000000b5900	cmp	x8, x23
00000000000b5904	b.ne	0xb58c8
00000000000b5908	ldr	x1, [sp, #0x10]
00000000000b590c	add	x0, sp, #0x8
00000000000b5910	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b5914	ldp	x29, x30, [sp, #0x50]
00000000000b5918	ldp	x20, x19, [sp, #0x40]
00000000000b591c	ldp	x22, x21, [sp, #0x30]
00000000000b5920	ldp	x24, x23, [sp, #0x20]
00000000000b5924	add	sp, sp, #0x60
00000000000b5928	ret
00000000000b592c	mov	x19, x0
00000000000b5930	mov	x0, x22
00000000000b5934	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b5938	b	0xb5948
00000000000b593c	b	0xb5944
00000000000b5940	b	0xb5944
00000000000b5944	mov	x19, x0
00000000000b5948	ldr	x1, [sp, #0x10]
00000000000b594c	add	x0, sp, #0x8
00000000000b5950	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000b5954	mov	x0, x19
00000000000b5958	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::GetDrawSetting(CDXDatumID) const`

- **符号原名**：`__ZNK6CDText14GetDrawSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
000000000008c54c	stp	x20, x19, [sp, #-0x20]!
000000000008c550	stp	x29, x30, [sp, #0x10]
000000000008c554	add	x29, sp, #0x10
000000000008c558	mov	x19, x1
000000000008c55c	mov	x20, x0
000000000008c560	cmp	w1, #0x708
000000000008c564	b.ne	0x8c5e4
000000000008c568	mov	x8, x20
000000000008c56c	ldr	x10, [x8, #0xa0]!
000000000008c570	cbz	x10, 0x8c5a8
000000000008c574	mov	x9, x8
000000000008c578	ldr	w11, [x10, #0x20]
000000000008c57c	add	x12, x10, #0x8
000000000008c580	cmp	w11, #0x708
000000000008c584	csel	x11, x12, x10, lt
000000000008c588	csel	x9, x9, x10, lt
000000000008c58c	ldr	x10, [x11]
000000000008c590	cbnz	x10, 0x8c578
000000000008c594	cmp	x9, x8
000000000008c598	b.eq	0x8c5a8
000000000008c59c	ldr	w8, [x9, #0x20]
000000000008c5a0	cmp	w8, #0x709
000000000008c5a4	b.lt	0x8c5e4
000000000008c5a8	ldr	x8, [x20, #0x190]
000000000008c5ac	cbz	x8, 0x8c5cc
000000000008c5b0	adrp	x8, 1603 ; 0x6cf000
000000000008c5b4	add	x8, x8, #0xd58
000000000008c5b8	ldaprb	w8, [x8]
000000000008c5bc	tbz	w8, #0x0, 0x8c620
000000000008c5c0	adrp	x19, 1603 ; 0x6cf000
000000000008c5c4	add	x19, x19, #0xd10
000000000008c5c8	b	0x8c610
000000000008c5cc	ldr	x8, [x20]
000000000008c5d0	ldr	x8, [x8, #0x60]
000000000008c5d4	mov	x0, x20
000000000008c5d8	mov	w1, #0x708
000000000008c5dc	blr	x8
000000000008c5e0	tbz	w0, #0x0, 0x8c5f8
000000000008c5e4	mov	x0, x20
000000000008c5e8	mov	x1, x19
000000000008c5ec	ldp	x29, x30, [sp, #0x10]
000000000008c5f0	ldp	x20, x19, [sp], #0x20
000000000008c5f4	b	__ZNK8CDObject14GetDrawSettingE10CDXDatumID
000000000008c5f8	adrp	x8, 1603 ; 0x6cf000
000000000008c5fc	add	x8, x8, #0xda8
000000000008c600	ldaprb	w8, [x8]
000000000008c604	tbz	w8, #0x0, 0x8c66c
000000000008c608	adrp	x19, 1603 ; 0x6cf000
000000000008c60c	add	x19, x19, #0xd60
000000000008c610	mov	x0, x19
000000000008c614	ldp	x29, x30, [sp, #0x10]
000000000008c618	ldp	x20, x19, [sp], #0x20
000000000008c61c	ret
000000000008c620	adrp	x0, 1603 ; 0x6cf000
000000000008c624	add	x0, x0, #0xd58
000000000008c628	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000008c62c	cbz	w0, 0x8c5c0
000000000008c630	adrp	x0, 1603 ; 0x6cf000
000000000008c634	add	x0, x0, #0xd10
000000000008c638	mov	w1, #0x1
000000000008c63c	bl	__ZN9CDVariantC1Eb
000000000008c640	adrp	x0, 358 ; 0x1f2000
000000000008c644	add	x0, x0, #0xe60
000000000008c648	adrp	x19, 1603 ; 0x6cf000
000000000008c64c	add	x19, x19, #0xd10
000000000008c650	adrp	x2, -140 ; 0x0
000000000008c654	add	x2, x2, #0x0
000000000008c658	mov	x1, x19
000000000008c65c	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
000000000008c660	adrp	x0, 1603 ; 0x6cf000
000000000008c664	add	x0, x0, #0xd58
000000000008c668	b	0x8c6b4
000000000008c66c	adrp	x0, 1603 ; 0x6cf000
000000000008c670	add	x0, x0, #0xda8
000000000008c674	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000008c678	cbz	w0, 0x8c608
000000000008c67c	adrp	x0, 1603 ; 0x6cf000
000000000008c680	add	x0, x0, #0xd60
000000000008c684	mov	w1, #0x0
000000000008c688	bl	__ZN9CDVariantC1Eb
000000000008c68c	adrp	x0, 358 ; 0x1f2000
000000000008c690	add	x0, x0, #0xe60
000000000008c694	adrp	x19, 1603 ; 0x6cf000
000000000008c698	add	x19, x19, #0xd60
000000000008c69c	adrp	x2, -140 ; 0x0
000000000008c6a0	add	x2, x2, #0x0
000000000008c6a4	mov	x1, x19
000000000008c6a8	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
000000000008c6ac	adrp	x0, 1603 ; 0x6cf000
000000000008c6b0	add	x0, x0, #0xda8
000000000008c6b4	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000008c6b8	b	0x8c610
000000000008c6bc	mov	x19, x0
000000000008c6c0	adrp	x0, 1603 ; 0x6cf000
000000000008c6c4	add	x0, x0, #0xda8
000000000008c6c8	b	0x8c6d8
000000000008c6cc	mov	x19, x0
000000000008c6d0	adrp	x0, 1603 ; 0x6cf000
000000000008c6d4	add	x0, x0, #0xd58
000000000008c6d8	bl	0x575a28 ; symbol stub for: ___cxa_guard_abort
000000000008c6dc	mov	x0, x19
000000000008c6e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::RemoveTitleFromPage()`

- **符号原名**：`__ZN6CDText19RemoveTitleFromPageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000000b5a94	sub	sp, sp, #0x40
00000000000b5a98	stp	x20, x19, [sp, #0x20]
00000000000b5a9c	stp	x29, x30, [sp, #0x30]
00000000000b5aa0	add	x29, sp, #0x30
00000000000b5aa4	mov	x19, x0
00000000000b5aa8	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000000b5aac	tbnz	w0, #0x0, 0xb5ad8
00000000000b5ab0	ldr	x8, [x19]
00000000000b5ab4	ldr	x8, [x8, #0x438]
00000000000b5ab8	mov	x0, x19
00000000000b5abc	blr	x8
00000000000b5ac0	mov	x1, x0
00000000000b5ac4	ldr	x8, [x19]
00000000000b5ac8	ldr	x8, [x8, #0x1c8]
00000000000b5acc	mov	x0, x19
00000000000b5ad0	mov	w2, #0x1
00000000000b5ad4	blr	x8
00000000000b5ad8	mov	x0, x19
00000000000b5adc	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000000b5ae0	tbnz	w0, #0x0, 0xb5b6c
00000000000b5ae4	mov	x0, x19
00000000000b5ae8	bl	__ZNK8CDObject9IsUndoingEv
00000000000b5aec	tbnz	w0, #0x0, 0xb5b6c
00000000000b5af0	mov	x0, x19
00000000000b5af4	bl	__ZNK6CDText17IsChargeOrRadicalEv
00000000000b5af8	cbz	w0, 0xb5b6c
00000000000b5afc	ldr	x8, [x19, #0x70]
00000000000b5b00	add	x0, x8, #0x518
00000000000b5b04	mov	x1, x19
00000000000b5b08	bl	__ZNK11CdSelection25FindClosestObjectToSymbolEP8CDObject
00000000000b5b0c	cbz	x0, 0xb5b6c
00000000000b5b10	mov	x20, x0
00000000000b5b14	ldr	x8, [x0]
00000000000b5b18	ldr	x8, [x8, #0x348]
00000000000b5b1c	blr	x8
00000000000b5b20	add	x8, x19, #0xf0
00000000000b5b24	ldrsb	w9, [x19, #0x107]
00000000000b5b28	tbz	w9, #0x1f, 0xb5b30
00000000000b5b2c	ldr	x8, [x8]
00000000000b5b30	ldrb	w8, [x8]
00000000000b5b34	cmp	w8, #0x3a
00000000000b5b38	b.eq	0xb5b6c
00000000000b5b3c	adrp	x1, 1502 ; 0x693000
00000000000b5b40	add	x1, x1, #0x818
00000000000b5b44	adrp	x2, 1504 ; 0x695000
00000000000b5b48	add	x2, x2, #0xa68
00000000000b5b4c	mov	x0, x20
00000000000b5b50	mov	x3, #0x0
00000000000b5b54	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000b5b58	cbz	x0, 0xb5b6c
00000000000b5b5c	mov	x1, #0x0
00000000000b5b60	mov	w2, #0x0
00000000000b5b64	mov	x3, #0x0
00000000000b5b68	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000000b5b6c	adrp	x8, 1623 ; 0x70c000
00000000000b5b70	add	x8, x8, #0x768
00000000000b5b74	ldrh	w8, [x8]
00000000000b5b78	cbnz	w8, 0xb5bc4
00000000000b5b7c	ldrsb	w8, [x19, #0x107]
00000000000b5b80	tbnz	w8, #0x1f, 0xb5c20
00000000000b5b84	and	x8, x8, #0xff
00000000000b5b88	cbz	x8, 0xb5bc4
00000000000b5b8c	mov	x8, sp
00000000000b5b90	mov	x0, x19
00000000000b5b94	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
00000000000b5b98	ldr	q0, [sp]
00000000000b5b9c	adrp	x8, 1237 ; 0x58a000
00000000000b5ba0	ldr	q1, [x8, #0xa80]
00000000000b5ba4	add.4s	v0, v0, v1
00000000000b5ba8	str	q0, [sp, #0x10]
00000000000b5bac	ldr	x8, [x19, #0x70]
00000000000b5bb0	ldr	x0, [x8, #0x8]
00000000000b5bb4	ldr	x8, [x0]
00000000000b5bb8	ldr	x8, [x8, #0x40]
00000000000b5bbc	add	x1, sp, #0x10
00000000000b5bc0	blr	x8
00000000000b5bc4	mov	x0, x19
00000000000b5bc8	mov	w1, #0x1
00000000000b5bcc	bl	__ZN8CDObject10SetDeletedEb
00000000000b5bd0	ldr	x8, [x19]
00000000000b5bd4	ldr	x8, [x8, #0xb0]
00000000000b5bd8	mov	x0, x19
00000000000b5bdc	blr	x8
00000000000b5be0	ldr	x8, [x19, #0x190]
00000000000b5be4	cbnz	x8, 0xb5bf4
00000000000b5be8	ldr	x0, [x19, #0x70]
00000000000b5bec	mov	x1, x19
00000000000b5bf0	bl	__ZN4Page12RemoveObjectEP8CDObject
00000000000b5bf4	mov	x0, x19
00000000000b5bf8	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000000b5bfc	cbz	w0, 0xb5c10
00000000000b5c00	ldr	x8, [x19]
00000000000b5c04	ldr	x8, [x8, #0x8]
00000000000b5c08	mov	x0, x19
00000000000b5c0c	blr	x8
00000000000b5c10	ldp	x29, x30, [sp, #0x30]
00000000000b5c14	ldp	x20, x19, [sp, #0x20]
00000000000b5c18	add	sp, sp, #0x40
00000000000b5c1c	ret
00000000000b5c20	ldr	x8, [x19, #0xf8]
00000000000b5c24	cbnz	x8, 0xb5b8c
00000000000b5c28	b	0xb5bc4
```

### `CDText::SetTitleDefaults(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN6CDText16SetTitleDefaultsERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
000000000008b8c0	sub	sp, sp, #0x90
000000000008b8c4	stp	x24, x23, [sp, #0x50]
000000000008b8c8	stp	x22, x21, [sp, #0x60]
000000000008b8cc	stp	x20, x19, [sp, #0x70]
000000000008b8d0	stp	x29, x30, [sp, #0x80]
000000000008b8d4	add	x29, sp, #0x80
000000000008b8d8	mov	x21, x1
000000000008b8dc	mov	x19, x0
000000000008b8e0	ldr	x8, [x0, #0x108]
000000000008b8e4	add	x20, x0, #0x108
000000000008b8e8	str	x8, [x0, #0x110]
000000000008b8ec	str	wzr, [sp, #0x28]
000000000008b8f0	str	xzr, [sp, #0x30]
000000000008b8f4	strb	wzr, [sp, #0x38]
000000000008b8f8	add	x8, sp, #0x28
000000000008b8fc	add	x22, x8, #0x14
000000000008b900	mov	x0, x22
000000000008b904	mov	w1, #0x3
000000000008b908	bl	__ZN7CDColorC1E11ColorMethod
000000000008b90c	strh	wzr, [sp, #0x28]
000000000008b910	ldr	x8, [x19]
000000000008b914	ldr	x8, [x8, #0x50]
000000000008b918	mov	x0, x19
000000000008b91c	mov	w1, #0x81b
000000000008b920	blr	x8
000000000008b924	bl	__ZNK9CDVariant5AsIntEv
000000000008b928	strh	w0, [sp, #0x2a]
000000000008b92c	ldr	x8, [x19]
000000000008b930	ldr	x8, [x8, #0x50]
000000000008b934	mov	x0, x19
000000000008b938	mov	w1, #0x81f
000000000008b93c	blr	x8
000000000008b940	bl	__ZNK9CDVariant5AsIntEv
000000000008b944	strb	w0, [sp, #0x38]
000000000008b948	ldr	x8, [x19]
000000000008b94c	ldr	x8, [x8, #0x50]
000000000008b950	mov	x0, x19
000000000008b954	mov	w1, #0x81d
000000000008b958	blr	x8
000000000008b95c	bl	__ZNK9CDVariant8AsDoubleEv
000000000008b960	str	d0, [sp, #0x30]
000000000008b964	ldr	x8, [x19]
000000000008b968	ldr	x8, [x8, #0x50]
000000000008b96c	mov	x0, x19
000000000008b970	mov	w1, #0x301
000000000008b974	blr	x8
000000000008b978	add	x8, sp, #0x18
000000000008b97c	bl	__ZNK9CDVariant7AsColorEv
000000000008b980	ldur	q0, [sp, #0x18]
000000000008b984	stur	q0, [sp, #0x3c]
000000000008b988	ldp	x23, x8, [x19, #0x110]
000000000008b98c	cmp	x23, x8
000000000008b990	b.eq	0x8b9bc
000000000008b994	ldur	q0, [sp, #0x28]
000000000008b998	ldrb	w8, [sp, #0x38]
000000000008b99c	strb	w8, [x23, #0x10]
000000000008b9a0	str	q0, [x23]
000000000008b9a4	add	x0, x23, #0x14
000000000008b9a8	mov	x1, x22
000000000008b9ac	bl	__ZN7CDColorC1ERKS_
000000000008b9b0	add	x8, x23, #0x28
000000000008b9b4	str	x8, [x19, #0x110]
000000000008b9b8	b	0x8b9c8
000000000008b9bc	add	x1, sp, #0x28
000000000008b9c0	mov	x0, x20
000000000008b9c4	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
000000000008b9c8	str	xzr, [x19, #0x1a0]
000000000008b9cc	ldr	x8, [x19, #0x70]
000000000008b9d0	ldr	x1, [x8, #0x8]
000000000008b9d4	add	x0, sp, #0x18
000000000008b9d8	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000008b9dc	mov	x0, x19
000000000008b9e0	mov	x1, x21
000000000008b9e4	bl	__ZN6CDText16SetTitlePositionERKN2cs15PointTemplate3DIdEE
000000000008b9e8	mov	x0, x19
000000000008b9ec	bl	__ZNK8CDObject8GetScaleEv
000000000008b9f0	ldr	x1, [x20]
000000000008b9f4	add	x2, sp, #0x10
000000000008b9f8	add	x3, sp, #0x8
000000000008b9fc	bl	__Z22GetFontHeightAndAscentPK8DocScaleNSt3__111__wrap_iterIPK19CaptionStyleElementEEPdS8_
000000000008ba00	ldr	x8, [x19, #0x70]
000000000008ba04	add	x0, x8, #0x760
000000000008ba08	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000008ba0c	add	x0, sp, #0x18
000000000008ba10	bl	__ZN12UndoDisablerD1Ev
000000000008ba14	ldp	x29, x30, [sp, #0x80]
000000000008ba18	ldp	x20, x19, [sp, #0x70]
000000000008ba1c	ldp	x22, x21, [sp, #0x60]
000000000008ba20	ldp	x24, x23, [sp, #0x50]
000000000008ba24	add	sp, sp, #0x90
000000000008ba28	ret
000000000008ba2c	mov	x20, x0
000000000008ba30	str	x23, [x19, #0x110]
000000000008ba34	b	0x8ba4c
000000000008ba38	b	0x8ba40
000000000008ba3c	b	0x8ba40
000000000008ba40	mov	x20, x0
000000000008ba44	add	x0, sp, #0x18
000000000008ba48	bl	__ZN12UndoDisablerD1Ev
000000000008ba4c	mov	x0, x20
000000000008ba50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::GetDescription() const`

- **符号原名**：`__ZNK6CDText14GetDescriptionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000000b9d24	sub	sp, sp, #0x60
00000000000b9d28	stp	x22, x21, [sp, #0x30]
00000000000b9d2c	stp	x20, x19, [sp, #0x40]
00000000000b9d30	stp	x29, x30, [sp, #0x50]
00000000000b9d34	add	x29, sp, #0x50
00000000000b9d38	mov	x20, x0
00000000000b9d3c	mov	x19, x8
00000000000b9d40	bl	__ZNK8CDObject14GetDescriptionEv
00000000000b9d44	mov	x0, x20
00000000000b9d48	bl	__ZNK6CDText19GetChemicalPropertyEv
00000000000b9d4c	cbz	x0, 0xb9e54
00000000000b9d50	add	x1, x20, #0xc8
00000000000b9d54	add	x20, sp, #0x18
00000000000b9d58	add	x0, sp, #0x18
00000000000b9d5c	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_NS_4lessIS6_EENS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ERKSD_
00000000000b9d60	ldr	x22, [sp, #0x18]
00000000000b9d64	add	x21, x20, #0x8
00000000000b9d68	cmp	x22, x21
00000000000b9d6c	b.eq	0xb9e48
00000000000b9d70	adrp	x20, 1372 ; 0x615000
00000000000b9d74	add	x20, x20, #0x185 ; literal pool for: ": "
00000000000b9d78	ldrsb	w8, [x22, #0x37]
00000000000b9d7c	tbnz	w8, #0x1f, 0xb9d98
00000000000b9d80	add	x8, x22, #0x20
00000000000b9d84	ldr	q0, [x8]
00000000000b9d88	str	q0, [sp]
00000000000b9d8c	ldr	x8, [x8, #0x10]
00000000000b9d90	str	x8, [sp, #0x10]
00000000000b9d94	b	0xb9da4
00000000000b9d98	ldp	x1, x2, [x22, #0x20]
00000000000b9d9c	mov	x0, sp
00000000000b9da0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000b9da4	mov	x0, sp
00000000000b9da8	mov	x1, x20
00000000000b9dac	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000b9db0	mov	x8, x22
00000000000b9db4	ldr	x9, [x8, #0x38]!
00000000000b9db8	ldrb	w10, [x8, #0x17]
00000000000b9dbc	sxtb	w11, w10
00000000000b9dc0	ldr	x12, [x8, #0x8]
00000000000b9dc4	cmp	w11, #0x0
00000000000b9dc8	csel	x1, x9, x8, lt
00000000000b9dcc	csel	x2, x12, x10, lt
00000000000b9dd0	mov	x0, sp
00000000000b9dd4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000b9dd8	ldrsb	w8, [x22, #0x4f]
00000000000b9ddc	tbnz	w8, #0x1f, 0xb9dec
00000000000b9de0	and	x8, x8, #0xff
00000000000b9de4	cbnz	x8, 0xb9df4
00000000000b9de8	b	0xb9e00
00000000000b9dec	ldr	x8, [x22, #0x40]
00000000000b9df0	cbz	x8, 0xb9e00
00000000000b9df4	mov	x1, sp
00000000000b9df8	mov	x0, x19
00000000000b9dfc	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000b9e00	ldrsb	w8, [sp, #0x17]
00000000000b9e04	tbz	w8, #0x1f, 0xb9e10
00000000000b9e08	ldr	x0, [sp]
00000000000b9e0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b9e10	ldr	x9, [x22, #0x8]
00000000000b9e14	cbz	x9, 0xb9e28
00000000000b9e18	mov	x8, x9
00000000000b9e1c	ldr	x9, [x9]
00000000000b9e20	cbnz	x9, 0xb9e18
00000000000b9e24	b	0xb9e3c
00000000000b9e28	ldr	x8, [x22, #0x10]
00000000000b9e2c	ldr	x9, [x8]
00000000000b9e30	cmp	x9, x22
00000000000b9e34	mov	x22, x8
00000000000b9e38	b.ne	0xb9e28
00000000000b9e3c	mov	x22, x8
00000000000b9e40	cmp	x8, x21
00000000000b9e44	b.ne	0xb9d78
00000000000b9e48	ldr	x1, [sp, #0x20]
00000000000b9e4c	add	x0, sp, #0x18
00000000000b9e50	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000b9e54	ldp	x29, x30, [sp, #0x50]
00000000000b9e58	ldp	x20, x19, [sp, #0x40]
00000000000b9e5c	ldp	x22, x21, [sp, #0x30]
00000000000b9e60	add	sp, sp, #0x60
00000000000b9e64	ret
00000000000b9e68	b	0xb9e6c
00000000000b9e6c	mov	x20, x0
00000000000b9e70	b	0xb9e9c
00000000000b9e74	mov	x20, x0
00000000000b9e78	b	0xb9e90
00000000000b9e7c	mov	x20, x0
00000000000b9e80	ldrsb	w8, [sp, #0x17]
00000000000b9e84	tbz	w8, #0x1f, 0xb9e90
00000000000b9e88	ldr	x0, [sp]
00000000000b9e8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b9e90	ldr	x1, [sp, #0x20]
00000000000b9e94	add	x0, sp, #0x18
00000000000b9e98	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000b9e9c	mov	x0, x19
00000000000b9ea0	bl	__ZN19CDObjectDescriptionD1Ev
00000000000b9ea4	mov	x0, x20
00000000000b9ea8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::GetHashString() const`

- **符号原名**：`__ZNK6CDText13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000000b9fd4	sub	sp, sp, #0x140
00000000000b9fd8	stp	x22, x21, [sp, #0x110]
00000000000b9fdc	stp	x20, x19, [sp, #0x120]
00000000000b9fe0	stp	x29, x30, [sp, #0x130]
00000000000b9fe4	add	x29, sp, #0x130
00000000000b9fe8	mov	x20, x0
00000000000b9fec	mov	x19, x8
00000000000b9ff0	add	x0, sp, #0x8
00000000000b9ff4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000b9ff8	adrp	x1, 1374 ; 0x617000
00000000000b9ffc	add	x1, x1, #0x54f ; literal pool for: "cdtext\n"
00000000000ba000	add	x0, sp, #0x8
00000000000ba004	mov	w2, #0x7
00000000000ba008	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ba00c	ldrb	w1, [x20, #0x1c3]
00000000000ba010	add	x0, sp, #0x8
00000000000ba014	bl	0x5756b0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEb
00000000000ba018	adrp	x1, 1371 ; 0x615000
00000000000ba01c	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000000ba020	mov	w2, #0x1
00000000000ba024	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ba028	ldrb	w1, [x20, #0x1c4]
00000000000ba02c	add	x0, sp, #0x8
00000000000ba030	bl	0x5756b0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEb
00000000000ba034	adrp	x1, 1371 ; 0x615000
00000000000ba038	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000000ba03c	mov	w2, #0x1
00000000000ba040	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ba044	ldr	x8, [x20, #0x190]
00000000000ba048	cbz	x8, 0xba068
00000000000ba04c	ldr	w1, [x8, #0xf0]
00000000000ba050	add	x0, sp, #0x8
00000000000ba054	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000ba058	adrp	x1, 1371 ; 0x615000
00000000000ba05c	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000000ba060	mov	w2, #0x1
00000000000ba064	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ba068	ldr	x0, [x20, #0x1b0]
00000000000ba06c	cbz	x0, 0xba0c4
00000000000ba070	ldr	x8, [x0]
00000000000ba074	ldr	x8, [x8, #0x80]
00000000000ba078	blr	x8
00000000000ba07c	mov	x1, x0
00000000000ba080	add	x0, sp, #0x8
00000000000ba084	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000ba088	adrp	x1, 1371 ; 0x615000
00000000000ba08c	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000000ba090	mov	w2, #0x1
00000000000ba094	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ba098	ldr	x0, [x20, #0x1b0]
00000000000ba09c	ldr	x8, [x0]
00000000000ba0a0	ldr	x8, [x8, #0x20]
00000000000ba0a4	blr	x8
00000000000ba0a8	mov	x1, x0
00000000000ba0ac	add	x0, sp, #0x8
00000000000ba0b0	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000ba0b4	adrp	x1, 1371 ; 0x615000
00000000000ba0b8	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000000ba0bc	mov	w2, #0x1
00000000000ba0c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000ba0c4	add	x21, sp, #0x8
00000000000ba0c8	add	x20, x21, #0x8
00000000000ba0cc	mov	x8, x19
00000000000ba0d0	mov	x0, x20
00000000000ba0d4	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000ba0d8	adrp	x19, 1472 ; 0x67a000
00000000000ba0dc	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000ba0e0	ldr	x8, [x19]
00000000000ba0e4	str	x8, [sp, #0x8]
00000000000ba0e8	ldr	x9, [x19, #0x18]
00000000000ba0ec	ldur	x8, [x8, #-0x18]
00000000000ba0f0	str	x9, [x21, x8]
00000000000ba0f4	adrp	x8, 1472 ; 0x67a000
00000000000ba0f8	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000ba0fc	add	x8, x8, #0x10
00000000000ba100	str	x8, [sp, #0x10]
00000000000ba104	ldrsb	w8, [sp, #0x67]
00000000000ba108	tbz	w8, #0x1f, 0xba114
00000000000ba10c	ldr	x0, [sp, #0x50]
00000000000ba110	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ba114	mov	x0, x20
00000000000ba118	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000ba11c	add	x1, x19, #0x8
00000000000ba120	add	x19, sp, #0x8
00000000000ba124	add	x0, sp, #0x8
00000000000ba128	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000ba12c	add	x0, x19, #0x70
00000000000ba130	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000ba134	ldp	x29, x30, [sp, #0x130]
00000000000ba138	ldp	x20, x19, [sp, #0x120]
00000000000ba13c	ldp	x22, x21, [sp, #0x110]
00000000000ba140	add	sp, sp, #0x140
00000000000ba144	ret
00000000000ba148	mov	x19, x0
00000000000ba14c	add	x0, sp, #0x8
00000000000ba150	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000ba154	mov	x0, x19
00000000000ba158	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::IsChargeOrRadical() const`

- **符号原名**：`__ZNK6CDText17IsChargeOrRadicalEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
00000000000b5628	sub	sp, sp, #0x60
00000000000b562c	stp	x20, x19, [sp, #0x40]
00000000000b5630	stp	x29, x30, [sp, #0x50]
00000000000b5634	add	x29, sp, #0x50
00000000000b5638	mov	x19, x0
00000000000b563c	add	x20, x0, #0xf0
00000000000b5640	add	x0, sp, #0x8
00000000000b5644	mov	x1, x20
00000000000b5648	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000b564c	add	x8, sp, #0x28
00000000000b5650	add	x0, sp, #0x8
00000000000b5654	bl	0x574c18 ; symbol stub for: __ZNK14UTF8StringBase14GetUTF32StringEv
00000000000b5658	add	x0, sp, #0x8
00000000000b565c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000000b5660	ldrb	w9, [sp, #0x3f]
00000000000b5664	sxtb	w8, w9
00000000000b5668	ldr	x10, [sp, #0x30]
00000000000b566c	cmp	w8, #0x0
00000000000b5670	csel	x9, x10, x9, lt
00000000000b5674	cmp	x9, #0x1
00000000000b5678	b.ne	0xb5724
00000000000b567c	ldrsb	w9, [x19, #0x107]
00000000000b5680	tbnz	w9, #0x1f, 0xb568c
00000000000b5684	ldrb	w9, [x20]
00000000000b5688	b	0xb5694
00000000000b568c	ldr	x9, [x20]
00000000000b5690	ldrb	w9, [x9]
00000000000b5694	cmp	w9, #0x3a
00000000000b5698	b.eq	0xb56e0
00000000000b569c	cmp	w9, #0x2e
00000000000b56a0	b.eq	0xb56e0
00000000000b56a4	ldr	x9, [sp, #0x28]
00000000000b56a8	cmp	w8, #0x0
00000000000b56ac	add	x8, sp, #0x28
00000000000b56b0	csel	x8, x9, x8, lt
00000000000b56b4	ldrsb	w0, [x8]
00000000000b56b8	bl	0x57421c ; symbol stub for: __ZN2cs12IsChargeSignEc
00000000000b56bc	tbnz	w0, #0x0, 0xb56e0
00000000000b56c0	ldrsb	w8, [sp, #0x3f]
00000000000b56c4	ldr	x9, [sp, #0x28]
00000000000b56c8	cmp	w8, #0x0
00000000000b56cc	add	x8, sp, #0x28
00000000000b56d0	csel	x8, x9, x8, lt
00000000000b56d4	ldr	w0, [x8]
00000000000b56d8	bl	0x574210 ; symbol stub for: __ZN2cs12IsBulletCharEDi
00000000000b56dc	cbz	w0, 0xb5724
00000000000b56e0	ldr	x8, [x19, #0x190]
00000000000b56e4	cbnz	x8, 0xb5724
00000000000b56e8	ldr	x8, [x19]
00000000000b56ec	ldr	x8, [x8, #0x440]
00000000000b56f0	mov	x0, x19
00000000000b56f4	blr	x8
00000000000b56f8	tbnz	w0, #0x0, 0xb5724
00000000000b56fc	ldr	x8, [x19]
00000000000b5700	ldr	x8, [x8, #0x448]
00000000000b5704	mov	x0, x19
00000000000b5708	blr	x8
00000000000b570c	tbnz	w0, #0x0, 0xb5724
00000000000b5710	ldr	x8, [x19]
00000000000b5714	ldr	x8, [x8, #0x458]
00000000000b5718	mov	x0, x19
00000000000b571c	blr	x8
00000000000b5720	tbz	w0, #0x0, 0xb574c
00000000000b5724	mov	w19, #0x0
00000000000b5728	ldrsb	w8, [sp, #0x3f]
00000000000b572c	tbz	w8, #0x1f, 0xb5738
00000000000b5730	ldr	x0, [sp, #0x28]
00000000000b5734	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b5738	mov	x0, x19
00000000000b573c	ldp	x29, x30, [sp, #0x50]
00000000000b5740	ldp	x20, x19, [sp, #0x40]
00000000000b5744	add	sp, sp, #0x60
00000000000b5748	ret
00000000000b574c	ldr	x8, [x19]
00000000000b5750	ldr	x8, [x8, #0x460]
00000000000b5754	mov	x0, x19
00000000000b5758	blr	x8
00000000000b575c	eor	w19, w0, #0x1
00000000000b5760	b	0xb5728
00000000000b5764	mov	x19, x0
00000000000b5768	ldrsb	w8, [sp, #0x3f]
00000000000b576c	tbz	w8, #0x1f, 0xb5788
00000000000b5770	ldr	x0, [sp, #0x28]
00000000000b5774	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b5778	b	0xb5788
00000000000b577c	mov	x19, x0
00000000000b5780	add	x0, sp, #0x8
00000000000b5784	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000000b5788	mov	x0, x19
00000000000b578c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::OffsetTitle(double, double)`

- **符号原名**：`__ZN6CDText11OffsetTitleEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000000b5c2c	sub	sp, sp, #0x80
00000000000b5c30	stp	x20, x19, [sp, #0x60]
00000000000b5c34	stp	x29, x30, [sp, #0x70]
00000000000b5c38	add	x29, sp, #0x70
00000000000b5c3c	mov	x19, x0
00000000000b5c40	fcmp	d0, #0.0
00000000000b5c44	b.ne	0xb5c50
00000000000b5c48	fcmp	d1, #0.0
00000000000b5c4c	b.eq	0xb5d7c
00000000000b5c50	add	x20, x19, #0x158
00000000000b5c54	ldr	x8, [x19]
00000000000b5c58	ldr	x9, [x8, #0x1f8]
00000000000b5c5c	sub	x8, x29, #0x28
00000000000b5c60	mov	x0, x19
00000000000b5c64	stp	q0, q1, [sp, #0x10]
00000000000b5c68	blr	x9
00000000000b5c6c	ldp	q5, q4, [sp, #0x10]
00000000000b5c70	ldur	d0, [x29, #-0x28]
00000000000b5c74	fadd	d0, d0, d5
00000000000b5c78	stur	d0, [x29, #-0x28]
00000000000b5c7c	ldur	q1, [x29, #-0x20]
00000000000b5c80	movi.2d	v2, #0000000000000000
00000000000b5c84	mov.d	v2[0], v4[0]
00000000000b5c88	fadd.2d	v1, v1, v2
00000000000b5c8c	stur	q1, [x29, #-0x20]
00000000000b5c90	ldr	d2, [x19, #0x150]
00000000000b5c94	fcmp	d0, d2
00000000000b5c98	b.ne	0xb5cb8
00000000000b5c9c	ldr	d2, [x19, #0x158]
00000000000b5ca0	fcmp	d1, d2
00000000000b5ca4	b.ne	0xb5cb8
00000000000b5ca8	ldr	d2, [x19, #0x160]
00000000000b5cac	mov	d3, v1[1]
00000000000b5cb0	fcmp	d3, d2
00000000000b5cb4	b.eq	0xb5cc0
00000000000b5cb8	str	d0, [x19, #0x150]
00000000000b5cbc	str	q1, [x20]
00000000000b5cc0	mov.16b	v2, v4
00000000000b5cc4	mov.d	v2[1], v5[0]
00000000000b5cc8	ldp	q0, q1, [x20, #0x10]
00000000000b5ccc	fadd.2d	v0, v0, v2
00000000000b5cd0	str	q2, [sp]
00000000000b5cd4	fadd.2d	v1, v1, v2
00000000000b5cd8	stp	q0, q1, [x20, #0x10]
00000000000b5cdc	mov	x0, x19
00000000000b5ce0	bl	__ZNK6CDText14GetTitleDrawerEv
00000000000b5ce4	ldr	q2, [sp, #0x10]
00000000000b5ce8	ldr	q0, [sp, #0x20]
00000000000b5cec	stp	d2, d0, [sp, #0x30]
00000000000b5cf0	str	xzr, [sp, #0x40]
00000000000b5cf4	add	x1, sp, #0x30
00000000000b5cf8	bl	__ZN15TitleDrawerBase14OffsetPositionERKN2cs15PointTemplate3DIdEE
00000000000b5cfc	ldr	x0, [x19, #0x30]
00000000000b5d00	cbz	x0, 0xb5d10
00000000000b5d04	ldr	x8, [x0]
00000000000b5d08	ldr	x8, [x8, #0xb0]
00000000000b5d0c	blr	x8
00000000000b5d10	ldr	x8, [x19, #0x18]
00000000000b5d14	cbnz	x8, 0xb5d20
00000000000b5d18	ldrb	w8, [x19, #0x20]
00000000000b5d1c	cbz	w8, 0xb5d2c
00000000000b5d20	ldr	x8, [x19, #0x70]
00000000000b5d24	add	x0, x8, #0x2b8
00000000000b5d28	bl	__ZNK13CdLassoedOnly19InvalidateLassoRectEv
00000000000b5d2c	mov	x0, x19
00000000000b5d30	bl	__ZNK6CDText14GetTitleDrawerEv
00000000000b5d34	mov	x8, x0
00000000000b5d38	add	x9, sp, #0x30
00000000000b5d3c	add	x0, x9, #0x8
00000000000b5d40	ldp	x9, x8, [x8, #0xe8]
00000000000b5d44	stp	x9, x8, [sp, #0x30]
00000000000b5d48	cbz	x8, 0xb5d58
00000000000b5d4c	add	x8, x8, #0x8
00000000000b5d50	mov	w10, #0x1
00000000000b5d54	ldadd	w10, w8, [x8]
00000000000b5d58	cbz	x9, 0xb5d78
00000000000b5d5c	ldur	q0, [x9, #0x18]
00000000000b5d60	ldr	q1, [sp]
00000000000b5d64	fadd.2d	v0, v0, v1
00000000000b5d68	stur	q0, [x9, #0x18]
00000000000b5d6c	ldur	q0, [x9, #0x28]
00000000000b5d70	fadd.2d	v0, v0, v1
00000000000b5d74	stur	q0, [x9, #0x28]
00000000000b5d78	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b5d7c	ldp	x29, x30, [sp, #0x70]
00000000000b5d80	ldp	x20, x19, [sp, #0x60]
00000000000b5d84	add	sp, sp, #0x80
00000000000b5d88	ret
```

### `CDText::SetLabelDefaults(CDAtom*)`

- **符号原名**：`__ZN6CDText16SetLabelDefaultsEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000008bd68	sub	sp, sp, #0x40
000000000008bd6c	stp	x22, x21, [sp, #0x10]
000000000008bd70	stp	x20, x19, [sp, #0x20]
000000000008bd74	stp	x29, x30, [sp, #0x30]
000000000008bd78	add	x29, sp, #0x30
000000000008bd7c	mov	x19, x1
000000000008bd80	mov	x20, x0
000000000008bd84	mov	w0, #0x28
000000000008bd88	bl	0x5759bc ; symbol stub for: __Znwm
000000000008bd8c	mov	x21, x0
000000000008bd90	mov	x1, x19
000000000008bd94	bl	__ZN18UndoChangeAtomTypeC1EP6CDAtom
000000000008bd98	ldr	x8, [x19]
000000000008bd9c	ldr	x8, [x8, #0x1c8]
000000000008bda0	mov	w22, #0x1
000000000008bda4	mov	x0, x19
000000000008bda8	mov	x1, x21
000000000008bdac	mov	w2, #0x1
000000000008bdb0	blr	x8
000000000008bdb4	ldr	x0, [x19, #0x70]
000000000008bdb8	mov	w1, #0x823
000000000008bdbc	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000008bdc0	bl	__ZNK9CDVariant5AsIntEv
000000000008bdc4	add	w8, w0, #0x1
000000000008bdc8	cmp	w8, #0x7
000000000008bdcc	b.hi	0x8be78
000000000008bdd0	lsl	w9, w22, w8
000000000008bdd4	mov	w10, #0x57
000000000008bdd8	tst	w9, w10
000000000008bddc	b.eq	0x8be60
000000000008bde0	bl	__Z16TEJustToAtomTypei
000000000008bde4	str	w0, [x19, #0xf0]
000000000008bde8	cmp	w0, #0xe
000000000008bdec	b.eq	0x8be14
000000000008bdf0	cmp	w0, #0xf
000000000008bdf4	b.ne	0x8be1c
000000000008bdf8	adrp	x0, 1419 ; 0x616000
000000000008bdfc	add	x0, x0, #0x981 ; literal pool for: "autoLabels"
000000000008be00	bl	__Z11GetPrefBoolPKc
000000000008be04	tbnz	w0, #0x0, 0x8be1c
000000000008be08	mov	x0, x19
000000000008be0c	bl	__ZNK6CDAtom20GetBestLabelPositionEv
000000000008be10	b	0x8be18
000000000008be14	mov	w0, #0x7
000000000008be18	str	w0, [x19, #0xf0]
000000000008be1c	mov	x0, sp
000000000008be20	mov	x1, x20
000000000008be24	bl	__ZN12UndoDisablerC1EPK8CDObject
000000000008be28	str	x20, [x19, #0xf8]
000000000008be2c	mov	x0, x20
000000000008be30	mov	x1, x19
000000000008be34	bl	__ZN6CDText7SetAtomEP6CDAtom
000000000008be38	mov	x0, x20
000000000008be3c	mov	x1, x19
000000000008be40	bl	__ZN6CDText26SetLabelDefaultsButNotAtomEPK6CDAtom
000000000008be44	mov	x0, sp
000000000008be48	bl	__ZN12UndoDisablerD1Ev
000000000008be4c	ldp	x29, x30, [sp, #0x30]
000000000008be50	ldp	x20, x19, [sp, #0x20]
000000000008be54	ldp	x22, x21, [sp, #0x10]
000000000008be58	add	sp, sp, #0x40
000000000008be5c	ret
000000000008be60	cmp	w8, #0x7
000000000008be64	b.ne	0x8be78
000000000008be68	mov	x0, x19
000000000008be6c	mov	x1, x20
000000000008be70	bl	__ZNK6CDAtom21SetupPositionForLabelEP6CDText
000000000008be74	b	0x8bde4
000000000008be78	adrp	x0, 1419 ; 0x616000
000000000008be7c	add	x0, x0, #0x981 ; literal pool for: "autoLabels"
000000000008be80	bl	__Z11GetPrefBoolPKc
000000000008be84	tbz	w0, #0x0, 0x8be90
000000000008be88	mov	w0, #0xf
000000000008be8c	b	0x8bde4
000000000008be90	mov	x0, x19
000000000008be94	bl	__ZNK6CDAtom20GetBestLabelPositionEv
000000000008be98	b	0x8bde4
000000000008be9c	mov	x19, x0
000000000008bea0	mov	x0, x21
000000000008bea4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008bea8	b	0x8beb8
000000000008beac	mov	x19, x0
000000000008beb0	mov	x0, sp
000000000008beb4	bl	__ZN12UndoDisablerD1Ev
000000000008beb8	mov	x0, x19
000000000008bebc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::AdjustAttachments(int, int, int)`

- **符号原名**：`__ZN6CDText17AdjustAttachmentsEiii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
000000000008c9ec	stp	x24, x23, [sp, #-0x40]!
000000000008c9f0	stp	x22, x21, [sp, #0x10]
000000000008c9f4	stp	x20, x19, [sp, #0x20]
000000000008c9f8	stp	x29, x30, [sp, #0x30]
000000000008c9fc	add	x29, sp, #0x30
000000000008ca00	subs	w22, w3, w2
000000000008ca04	b.eq	0x8cb14
000000000008ca08	mov	x19, x0
000000000008ca0c	ldr	x0, [x0, #0x190]
000000000008ca10	cbz	x0, 0x8cb14
000000000008ca14	mov	x20, x3
000000000008ca18	mov	x21, x1
000000000008ca1c	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000008ca20	ldr	x23, [x0]
000000000008ca24	ldr	x0, [x19, #0x190]
000000000008ca28	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000008ca2c	ldr	x8, [x0, #0x8]
000000000008ca30	cmp	x23, x8
000000000008ca34	b.eq	0x8cb14
000000000008ca38	add	w21, w20, w21
000000000008ca3c	ldr	x8, [x23]
000000000008ca40	ldr	x9, [x8, #0xf0]
000000000008ca44	ldr	x10, [x19, #0x190]
000000000008ca48	cmp	x9, x10
000000000008ca4c	b.eq	0x8caa0
000000000008ca50	ldr	w8, [x8, #0x104]
000000000008ca54	cmp	w8, #0x1
000000000008ca58	ccmp	w8, w21, #0x8, ge
000000000008ca5c	b.lt	0x8cafc
000000000008ca60	mov	w0, #0x70
000000000008ca64	bl	0x5759bc ; symbol stub for: __Znwm
000000000008ca68	mov	x20, x0
000000000008ca6c	ldr	x1, [x23]
000000000008ca70	bl	__ZN18UndoBondPropertiesC1EP6CDBond
000000000008ca74	ldr	x8, [x19]
000000000008ca78	ldr	x8, [x8, #0x1c8]
000000000008ca7c	mov	x0, x19
000000000008ca80	mov	x1, x20
000000000008ca84	mov	w2, #0x1
000000000008ca88	blr	x8
000000000008ca8c	ldr	x8, [x23]
000000000008ca90	ldr	w9, [x8, #0x104]
000000000008ca94	add	w9, w22, w9
000000000008ca98	str	w9, [x8, #0x104]
000000000008ca9c	b	0x8caec
000000000008caa0	ldr	w8, [x8, #0x100]
000000000008caa4	cmp	w8, #0x1
000000000008caa8	ccmp	w8, w21, #0x8, ge
000000000008caac	b.lt	0x8cafc
000000000008cab0	mov	w0, #0x70
000000000008cab4	bl	0x5759bc ; symbol stub for: __Znwm
000000000008cab8	mov	x20, x0
000000000008cabc	ldr	x1, [x23]
000000000008cac0	bl	__ZN18UndoBondPropertiesC1EP6CDBond
000000000008cac4	ldr	x8, [x19]
000000000008cac8	ldr	x8, [x8, #0x1c8]
000000000008cacc	mov	x0, x19
000000000008cad0	mov	x1, x20
000000000008cad4	mov	w2, #0x1
000000000008cad8	blr	x8
000000000008cadc	ldr	x8, [x23]
000000000008cae0	ldr	w9, [x8, #0x100]
000000000008cae4	add	w9, w22, w9
000000000008cae8	str	w9, [x8, #0x100]
000000000008caec	ldr	x0, [x19, #0x190]
000000000008caf0	bl	__ZNK6CDAtom15InvalAlphaBondsEv
000000000008caf4	ldr	x0, [x19, #0x190]
000000000008caf8	bl	__ZN6CDAtom8ModifiedEv
000000000008cafc	add	x23, x23, #0x8
000000000008cb00	ldr	x0, [x19, #0x190]
000000000008cb04	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000008cb08	ldr	x8, [x0, #0x8]
000000000008cb0c	cmp	x23, x8
000000000008cb10	b.ne	0x8ca3c
000000000008cb14	ldp	x29, x30, [sp, #0x30]
000000000008cb18	ldp	x20, x19, [sp, #0x20]
000000000008cb1c	ldp	x22, x21, [sp, #0x10]
000000000008cb20	ldp	x24, x23, [sp], #0x40
000000000008cb24	ret
000000000008cb28	b	0x8cb2c
000000000008cb2c	mov	x19, x0
000000000008cb30	mov	x0, x20
000000000008cb34	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000008cb38	mov	x0, x19
000000000008cb3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::SetTitlePosition(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN6CDText16SetTitlePositionERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
000000000008b778	sub	sp, sp, #0x50
000000000008b77c	stp	x20, x19, [sp, #0x30]
000000000008b780	stp	x29, x30, [sp, #0x40]
000000000008b784	add	x29, sp, #0x40
000000000008b788	mov	x20, x1
000000000008b78c	mov	x19, x0
000000000008b790	bl	__ZNK8CDObject8GetScaleEv
000000000008b794	ldr	x1, [x19, #0x108]
000000000008b798	sub	x2, x29, #0x18
000000000008b79c	add	x3, sp, #0x20
000000000008b7a0	bl	__Z22GetFontHeightAndAscentPK8DocScaleNSt3__111__wrap_iterIPK19CaptionStyleElementEEPdS8_
000000000008b7a4	ldrb	w8, [x19, #0x39]
000000000008b7a8	cbz	w8, 0x8b7d4
000000000008b7ac	ldr	d0, [sp, #0x20]
000000000008b7b0	ldp	d2, d1, [x20]
000000000008b7b4	fsub	d0, d1, d0
000000000008b7b8	stp	d0, d2, [sp]
000000000008b7bc	ldur	d1, [x29, #-0x18]
000000000008b7c0	fadd	d0, d0, d1
000000000008b7c4	stp	d0, d2, [sp, #0x10]
000000000008b7c8	mov	x1, sp
000000000008b7cc	mov	x0, x19
000000000008b7d0	bl	__ZNK6CDText13SetTextBoundsERKN2cs12RectTemplateIdEE
000000000008b7d4	ldr	x8, [x19]
000000000008b7d8	ldr	x8, [x8, #0x200]
000000000008b7dc	mov	x0, x19
000000000008b7e0	mov	x1, x20
000000000008b7e4	blr	x8
000000000008b7e8	ldr	x8, [x19, #0x190]
000000000008b7ec	ldr	x9, [x19]
000000000008b7f0	ldr	x9, [x9, #0x50]
000000000008b7f4	cmp	x8, #0x0
000000000008b7f8	mov	w8, #0x823
000000000008b7fc	mov	w10, #0x80c
000000000008b800	csel	w1, w10, w8, eq
000000000008b804	mov	x0, x19
000000000008b808	blr	x9
000000000008b80c	bl	__ZNK9CDVariant5AsIntEv
000000000008b810	ldr	x8, [x19, #0x190]
000000000008b814	cbz	x8, 0x8b830
000000000008b818	ldr	w8, [x8, #0xf0]
000000000008b81c	mov	w9, #-0x1
000000000008b820	cmp	w8, #0x8
000000000008b824	csinc	w10, w0, wzr, ne
000000000008b828	cmp	w8, #0x9
000000000008b82c	csel	w0, w9, w10, eq
000000000008b830	ldrb	w8, [x19, #0x39]
000000000008b834	cbz	w8, 0x8b8b0
000000000008b838	ldr	d0, [x19, #0x168]
000000000008b83c	str	d0, [sp]
000000000008b840	ldr	q0, [x19, #0x170]
000000000008b844	stur	q0, [sp, #0x8]
000000000008b848	ldr	d1, [x19, #0x180]
000000000008b84c	str	d1, [sp, #0x18]
000000000008b850	cmn	w0, #0x1
000000000008b854	b.eq	0x8b880
000000000008b858	cmp	w0, #0x1
000000000008b85c	b.ne	0x8b894
000000000008b860	mov	x8, #0x4069000000000000
000000000008b864	fmov	d2, x8
000000000008b868	fadd	d1, d1, d2
000000000008b86c	mov	x8, #-0x3f97000000000000
000000000008b870	fmov	d2, x8
000000000008b874	fadd	d0, d0, d2
000000000008b878	str	d1, [sp, #0x18]
000000000008b87c	b	0x8b88c
000000000008b880	mov	x8, #-0x3f87000000000000
000000000008b884	fmov	d1, x8
000000000008b888	fadd	d0, d0, d1
000000000008b88c	str	d0, [sp, #0x8]
000000000008b890	b	0x8b8a4
000000000008b894	mov	x8, #0x4079000000000000
000000000008b898	fmov	d0, x8
000000000008b89c	fadd	d0, d1, d0
000000000008b8a0	str	d0, [sp, #0x18]
000000000008b8a4	mov	x1, sp
000000000008b8a8	mov	x0, x19
000000000008b8ac	bl	__ZNK6CDText13SetTextBoundsERKN2cs12RectTemplateIdEE
000000000008b8b0	ldp	x29, x30, [sp, #0x40]
000000000008b8b4	ldp	x20, x19, [sp, #0x30]
000000000008b8b8	add	sp, sp, #0x50
000000000008b8bc	ret
```

### `CDText::SubscribeToMonomerTemplateRemovedBroadcaster() const`

- **符号原名**：`__ZNK6CDText44SubscribeToMonomerTemplateRemovedBroadcasterEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000000badb8	sub	sp, sp, #0x70
00000000000badbc	stp	x20, x19, [sp, #0x50]
00000000000badc0	stp	x29, x30, [sp, #0x60]
00000000000badc4	add	x29, sp, #0x60
00000000000badc8	mov	x20, x0
00000000000badcc	adrp	x8, 1472 ; 0x67a000
00000000000badd0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000badd4	ldr	x8, [x8]
00000000000badd8	stur	x8, [x29, #-0x18]
00000000000baddc	ldr	x0, [x0, #0x1f0]
00000000000bade0	cbz	x0, 0xbae70
00000000000bade4	add	x9, sp, #0x18
00000000000bade8	ldr	x8, [x20, #0x1f8]
00000000000badec	add	x19, x9, #0x8
00000000000badf0	stp	x0, x8, [sp, #0x18]
00000000000badf4	cbz	x8, 0xbae04
00000000000badf8	add	x8, x8, #0x8
00000000000badfc	mov	w9, #0x1
00000000000bae00	ldadd	w9, w8, [x8]
00000000000bae04	adrp	x8, 1480 ; 0x682000
00000000000bae08	add	x8, x8, #0x120
00000000000bae0c	stp	x8, x20, [sp, #0x28]
00000000000bae10	add	x8, sp, #0x28
00000000000bae14	str	x8, [sp, #0x40]
00000000000bae18	add	x8, sp, #0x8
00000000000bae1c	add	x1, sp, #0x28
00000000000bae20	bl	0x573e5c ; symbol stub for: __ZN18cceMonomerTemplate37SubscribeToTemplateRemovedFromLibraryERKNSt3__18functionIFvvEEE
00000000000bae24	add	x0, x20, #0x200
00000000000bae28	add	x1, sp, #0x8
00000000000bae2c	bl	0x5737fc ; symbol stub for: __ZN12SubscriptionaSERKS_
00000000000bae30	add	x0, sp, #0x8
00000000000bae34	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000bae38	ldr	x0, [sp, #0x40]
00000000000bae3c	add	x8, sp, #0x28
00000000000bae40	cmp	x0, x8
00000000000bae44	b.eq	0xbae54
00000000000bae48	cbz	x0, 0xbae68
00000000000bae4c	mov	w8, #0x5
00000000000bae50	b	0xbae5c
00000000000bae54	mov	w8, #0x4
00000000000bae58	add	x0, sp, #0x28
00000000000bae5c	ldr	x9, [x0]
00000000000bae60	ldr	x8, [x9, x8, lsl #3]
00000000000bae64	blr	x8
00000000000bae68	mov	x0, x19
00000000000bae6c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000bae70	ldur	x8, [x29, #-0x18]
00000000000bae74	adrp	x9, 1472 ; 0x67a000
00000000000bae78	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000bae7c	ldr	x9, [x9]
00000000000bae80	cmp	x9, x8
00000000000bae84	b.ne	0xbae98
00000000000bae88	ldp	x29, x30, [sp, #0x60]
00000000000bae8c	ldp	x20, x19, [sp, #0x50]
00000000000bae90	add	sp, sp, #0x70
00000000000bae94	ret
00000000000bae98	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000bae9c	mov	x20, x0
00000000000baea0	add	x0, sp, #0x8
00000000000baea4	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000baea8	b	0xbaeb0
00000000000baeac	mov	x20, x0
00000000000baeb0	ldr	x0, [sp, #0x40]
00000000000baeb4	add	x8, sp, #0x28
00000000000baeb8	cmp	x0, x8
00000000000baebc	b.ne	0xbaecc
00000000000baec0	mov	w8, #0x4
00000000000baec4	add	x0, sp, #0x28
00000000000baec8	b	0xbaed4
00000000000baecc	cbz	x0, 0xbaee0
00000000000baed0	mov	w8, #0x5
00000000000baed4	ldr	x9, [x0]
00000000000baed8	ldr	x8, [x9, x8, lsl #3]
00000000000baedc	blr	x8
00000000000baee0	mov	x0, x19
00000000000baee4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000baee8	mov	x0, x20
00000000000baeec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::GetDrawStyles() const`

- **符号原名**：`__ZNK6CDText13GetDrawStylesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000000ba15c	sub	sp, sp, #0x80
00000000000ba160	stp	d9, d8, [sp, #0x30]
00000000000ba164	stp	x24, x23, [sp, #0x40]
00000000000ba168	stp	x22, x21, [sp, #0x50]
00000000000ba16c	stp	x20, x19, [sp, #0x60]
00000000000ba170	stp	x29, x30, [sp, #0x70]
00000000000ba174	add	x29, sp, #0x70
00000000000ba178	mov	x20, x0
00000000000ba17c	mov	x19, x8
00000000000ba180	bl	__ZNK8CDObject14HasPerspectiveEv
00000000000ba184	mov	x21, x0
00000000000ba188	ldr	x0, [x20, #0x190]
00000000000ba18c	cbz	x0, 0xba198
00000000000ba190	bl	__ZNK8CDObject14HasPerspectiveEv
00000000000ba194	mov	x21, x0
00000000000ba198	stp	xzr, xzr, [x19]
00000000000ba19c	str	xzr, [x19, #0x10]
00000000000ba1a0	ldp	x1, x2, [x20, #0x108]
00000000000ba1a4	sub	x8, x2, x1
00000000000ba1a8	asr	x8, x8, #3
00000000000ba1ac	mov	x9, #-0x3333333333333334
00000000000ba1b0	movk	x9, #0xcccd
00000000000ba1b4	mul	x3, x8, x9
00000000000ba1b8	mov	x0, x19
00000000000ba1bc	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000ba1c0	cbz	w21, 0xba240
00000000000ba1c4	ldp	x8, x23, [x19]
00000000000ba1c8	cmp	x8, x23
00000000000ba1cc	b.eq	0xba240
00000000000ba1d0	add	x21, x8, #0x14
00000000000ba1d4	ldr	x8, [x20]
00000000000ba1d8	ldr	x9, [x8, #0x1f8]
00000000000ba1dc	add	x8, sp, #0x18
00000000000ba1e0	mov	x0, x20
00000000000ba1e4	blr	x9
00000000000ba1e8	ldr	x0, [x20, #0x190]
00000000000ba1ec	cbz	x0, 0xba200
00000000000ba1f0	ldr	x8, [x0]
00000000000ba1f4	ldr	x9, [x8, #0x1f8]
00000000000ba1f8	add	x8, sp, #0x18
00000000000ba1fc	blr	x9
00000000000ba200	ldr	d8, [sp, #0x28]
00000000000ba204	ldr	x22, [x20, #0x70]
00000000000ba208	add	x0, sp, #0x8
00000000000ba20c	mov	x1, x21
00000000000ba210	bl	__ZN7CDColorC1ERKS_
00000000000ba214	add	x8, sp, #0x18
00000000000ba218	add	x1, sp, #0x8
00000000000ba21c	mov	x0, x22
00000000000ba220	fmov	d0, d8
00000000000ba224	bl	__ZNK4Page25CalculateDepthFadedColourE7CDColord
00000000000ba228	ldur	q0, [sp, #0x18]
00000000000ba22c	str	q0, [x21]
00000000000ba230	add	x8, x21, #0x14
00000000000ba234	add	x21, x21, #0x28
00000000000ba238	cmp	x8, x23
00000000000ba23c	b.ne	0xba1d4
00000000000ba240	ldp	x29, x30, [sp, #0x70]
00000000000ba244	ldp	x20, x19, [sp, #0x60]
00000000000ba248	ldp	x22, x21, [sp, #0x50]
00000000000ba24c	ldp	x24, x23, [sp, #0x40]
00000000000ba250	ldp	d9, d8, [sp, #0x30]
00000000000ba254	add	sp, sp, #0x80
00000000000ba258	ret
00000000000ba25c	b	0xba264
00000000000ba260	b	0xba264
00000000000ba264	mov	x20, x0
00000000000ba268	ldr	x0, [x19]
00000000000ba26c	cbz	x0, 0xba278
00000000000ba270	str	x0, [x19, #0x8]
00000000000ba274	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ba278	mov	x0, x20
00000000000ba27c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::IsCarbonLabel() const`

- **符号原名**：`__ZNK6CDText13IsCarbonLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
0000000000246ee0	add	x8, x0, #0xf0
0000000000246ee4	ldrsb	w9, [x0, #0x107]
0000000000246ee8	tbnz	w9, #0x1f, 0x246f34
0000000000246eec	and	w9, w9, #0xff
0000000000246ef0	cmp	w9, #0x1
0000000000246ef4	b.eq	0x246fe0
0000000000246ef8	cmp	w9, #0x2
0000000000246efc	b.eq	0x246fec
0000000000246f00	cmp	w9, #0x3
0000000000246f04	b.ne	0x246fd0
0000000000246f08	ldrh	w10, [x8]
0000000000246f0c	mov	w11, #0x4843
0000000000246f10	eor	w10, w10, w11
0000000000246f14	ldrb	w11, [x8, #0x2]
0000000000246f18	mov	w12, #0x32
0000000000246f1c	eor	w11, w11, w12
0000000000246f20	orr	w10, w10, w11
0000000000246f24	cbz	w10, 0x246fd8
0000000000246f28	cmp	w9, #0x3
0000000000246f2c	b.eq	0x246fac
0000000000246f30	b	0x246fd0
0000000000246f34	ldr	x9, [x0, #0xf8]
0000000000246f38	cmp	x9, #0x1
0000000000246f3c	b.ne	0x246f50
0000000000246f40	ldr	x10, [x8]
0000000000246f44	ldrb	w10, [x10]
0000000000246f48	cmp	w10, #0x43
0000000000246f4c	b.eq	0x246fd8
0000000000246f50	cmp	x9, #0x2
0000000000246f54	b.ne	0x246f70
0000000000246f58	ldr	x9, [x8]
0000000000246f5c	ldrh	w9, [x9]
0000000000246f60	mov	w10, #0x4843
0000000000246f64	cmp	w9, w10
0000000000246f68	b.eq	0x246fd8
0000000000246f6c	ldr	x9, [x0, #0xf8]
0000000000246f70	cmp	x9, #0x3
0000000000246f74	b.ne	0x246fd0
0000000000246f78	ldr	x9, [x8]
0000000000246f7c	ldrh	w10, [x9]
0000000000246f80	mov	w11, #0x4843
0000000000246f84	eor	w10, w10, w11
0000000000246f88	ldrb	w9, [x9, #0x2]
0000000000246f8c	mov	w11, #0x32
0000000000246f90	eor	w9, w9, w11
0000000000246f94	orr	w9, w10, w9
0000000000246f98	cbz	w9, 0x246fd8
0000000000246f9c	ldr	x9, [x0, #0xf8]
0000000000246fa0	cmp	x9, #0x3
0000000000246fa4	b.ne	0x246fd0
0000000000246fa8	ldr	x8, [x8]
0000000000246fac	ldrh	w9, [x8]
0000000000246fb0	mov	w10, #0x4843
0000000000246fb4	eor	w9, w9, w10
0000000000246fb8	ldrb	w8, [x8, #0x2]
0000000000246fbc	mov	w10, #0x33
0000000000246fc0	eor	w8, w8, w10
0000000000246fc4	orr	w8, w9, w8
0000000000246fc8	cmp	w8, #0x0
0000000000246fcc	b	0x246ff8
0000000000246fd0	mov	w0, #0x0
0000000000246fd4	ret
0000000000246fd8	mov	w0, #0x1
0000000000246fdc	ret
0000000000246fe0	ldrb	w8, [x8]
0000000000246fe4	cmp	w8, #0x43
0000000000246fe8	b	0x246ff8
0000000000246fec	ldrh	w8, [x8]
0000000000246ff0	mov	w9, #0x4843
0000000000246ff4	cmp	w8, w9
0000000000246ff8	cset	w0, eq
0000000000246ffc	ret
```

### `CDText::MakePlaceholderWithWidth(double)`

- **符号原名**：`__ZN6CDText24MakePlaceholderWithWidthEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
00000000000bb13c	sub	sp, sp, #0x70
00000000000bb140	stp	d9, d8, [sp, #0x30]
00000000000bb144	stp	x22, x21, [sp, #0x40]
00000000000bb148	stp	x20, x19, [sp, #0x50]
00000000000bb14c	stp	x29, x30, [sp, #0x60]
00000000000bb150	add	x29, sp, #0x60
00000000000bb154	fmov	d8, d0
00000000000bb158	mov	x19, x0
00000000000bb15c	bl	__ZNK6CDText14GetTitleDrawerEv
00000000000bb160	ldr	x8, [x0]
00000000000bb164	ldr	x8, [x8, #0x18]
00000000000bb168	blr	x8
00000000000bb16c	tbz	w0, #0x0, 0xbb194
00000000000bb170	str	d8, [x19, #0x1c8]
00000000000bb174	mov	w8, #0x1
00000000000bb178	strb	w8, [x19, #0x1d0]
00000000000bb17c	ldp	x29, x30, [sp, #0x60]
00000000000bb180	ldp	x20, x19, [sp, #0x50]
00000000000bb184	ldp	x22, x21, [sp, #0x40]
00000000000bb188	ldp	d9, d8, [sp, #0x30]
00000000000bb18c	add	sp, sp, #0x70
00000000000bb190	ret
00000000000bb194	mov	w0, #0x20
00000000000bb198	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000bb19c	mov	x19, x0
00000000000bb1a0	adrp	x1, 1372 ; 0x617000
00000000000bb1a4	add	x1, x1, #0x55f ; literal pool for: "GetTitleDrawer().SupportsPlaceholder()"
00000000000bb1a8	add	x0, sp, #0x18
00000000000bb1ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000bb1b0	adrp	x1, 1372 ; 0x617000
00000000000bb1b4	add	x1, x1, #0x586 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDText.cpp"
00000000000bb1b8	mov	x0, sp
00000000000bb1bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000bb1c0	mov	w21, #0x1
00000000000bb1c4	add	x1, sp, #0x18
00000000000bb1c8	mov	x2, sp
00000000000bb1cc	mov	x0, x19
00000000000bb1d0	mov	w3, #0x955
00000000000bb1d4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000bb1d8	mov	w21, #0x0
00000000000bb1dc	adrp	x1, 1471 ; 0x67a000
00000000000bb1e0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000bb1e4	adrp	x2, 1470 ; 0x679000
00000000000bb1e8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000bb1ec	mov	x0, x19
00000000000bb1f0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000bb1f4	brk	#0x1
00000000000bb1f8	mov	x20, x0
00000000000bb1fc	ldrsb	w8, [sp, #0x17]
00000000000bb200	tbz	w8, #0x1f, 0xbb20c
00000000000bb204	ldr	x0, [sp]
00000000000bb208	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bb20c	ldrsb	w8, [sp, #0x2f]
00000000000bb210	tbz	w8, #0x1f, 0xbb224
00000000000bb214	ldr	x0, [sp, #0x18]
00000000000bb218	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bb21c	tbnz	w21, #0x0, 0xbb248
00000000000bb220	b	0xbb250
00000000000bb224	cbnz	w21, 0xbb248
00000000000bb228	b	0xbb250
00000000000bb22c	mov	x20, x0
00000000000bb230	ldrsb	w8, [sp, #0x2f]
00000000000bb234	tbz	w8, #0x1f, 0xbb248
00000000000bb238	ldr	x0, [sp, #0x18]
00000000000bb23c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bb240	b	0xbb248
00000000000bb244	mov	x20, x0
00000000000bb248	mov	x0, x19
00000000000bb24c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000bb250	mov	x0, x20
00000000000bb254	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::~CDText()`

- **符号原名**：`__ZN6CDTextD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000000b6150	stp	x22, x21, [sp, #-0x30]!
00000000000b6154	stp	x20, x19, [sp, #0x10]
00000000000b6158	stp	x29, x30, [sp, #0x20]
00000000000b615c	add	x29, sp, #0x20
00000000000b6160	mov	x19, x0
00000000000b6164	adrp	x8, 1483 ; 0x681000
00000000000b6168	add	x8, x8, #0xa20
00000000000b616c	str	x8, [x0]
00000000000b6170	ldr	x0, [x0, #0x1b0]
00000000000b6174	cbz	x0, 0xb6184
00000000000b6178	ldr	x8, [x0]
00000000000b617c	ldr	x8, [x8, #0x8]
00000000000b6180	blr	x8
00000000000b6184	str	xzr, [x19, #0x1b0]
00000000000b6188	ldr	x0, [x19, #0x1b8]
00000000000b618c	cbz	x0, 0xb619c
00000000000b6190	ldr	x8, [x0]
00000000000b6194	ldr	x8, [x8, #0x8]
00000000000b6198	blr	x8
00000000000b619c	str	xzr, [x19, #0x1b8]
00000000000b61a0	ldr	x22, [x19, #0x70]
00000000000b61a4	ldp	x20, x8, [x22, #0x138]
00000000000b61a8	cmp	x20, x8
00000000000b61ac	b.eq	0xb61cc
00000000000b61b0	ldr	x9, [x20]
00000000000b61b4	cmp	x9, x19
00000000000b61b8	b.eq	0xb61cc
00000000000b61bc	add	x20, x20, #0x8
00000000000b61c0	cmp	x20, x8
00000000000b61c4	b.ne	0xb61b0
00000000000b61c8	mov	x20, x8
00000000000b61cc	cmp	x20, x8
00000000000b61d0	b.eq	0xb61f4
00000000000b61d4	add	x1, x20, #0x8
00000000000b61d8	subs	x21, x8, x1
00000000000b61dc	b.eq	0xb61ec
00000000000b61e0	mov	x0, x20
00000000000b61e4	mov	x2, x21
00000000000b61e8	bl	0x575e9c ; symbol stub for: _memmove
00000000000b61ec	add	x8, x20, x21
00000000000b61f0	str	x8, [x22, #0x140]
00000000000b61f4	add	x0, x19, #0x200
00000000000b61f8	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000b61fc	add	x0, x19, #0x1f8
00000000000b6200	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b6204	add	x0, x19, #0x1e8
00000000000b6208	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b620c	ldr	x0, [x19, #0x138]
00000000000b6210	cbz	x0, 0xb621c
00000000000b6214	str	x0, [x19, #0x140]
00000000000b6218	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b621c	ldr	x0, [x19, #0x120]
00000000000b6220	cbz	x0, 0xb622c
00000000000b6224	str	x0, [x19, #0x128]
00000000000b6228	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b622c	ldr	x0, [x19, #0x108]
00000000000b6230	cbz	x0, 0xb623c
00000000000b6234	str	x0, [x19, #0x110]
00000000000b6238	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b623c	ldrsb	w8, [x19, #0x107]
00000000000b6240	tbz	w8, #0x1f, 0xb624c
00000000000b6244	ldr	x0, [x19, #0xf0]
00000000000b6248	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b624c	mov	x0, x19
00000000000b6250	ldp	x29, x30, [sp, #0x20]
00000000000b6254	ldp	x20, x19, [sp, #0x10]
00000000000b6258	ldp	x22, x21, [sp], #0x30
00000000000b625c	b	__ZN8CDObjectD2Ev
```

### `CDText::SetMonomerTemplate(boost::shared_ptr<cceMonomerTemplate const>)`

- **符号原名**：`__ZN6CDText18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000000baef0	sub	sp, sp, #0x50
00000000000baef4	stp	x24, x23, [sp, #0x10]
00000000000baef8	stp	x22, x21, [sp, #0x20]
00000000000baefc	stp	x20, x19, [sp, #0x30]
00000000000baf00	stp	x29, x30, [sp, #0x40]
00000000000baf04	add	x29, sp, #0x40
00000000000baf08	mov	x20, x1
00000000000baf0c	mov	x19, x0
00000000000baf10	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000000baf14	tbnz	w0, #0x0, 0xbafa0
00000000000baf18	mov	w0, #0x30
00000000000baf1c	bl	0x5759bc ; symbol stub for: __Znwm
00000000000baf20	mov	x22, x0
00000000000baf24	mov	x8, sp
00000000000baf28	add	x21, x8, #0x8
00000000000baf2c	ldp	x23, x8, [x19, #0x1f0]
00000000000baf30	stp	x23, x8, [sp]
00000000000baf34	cbz	x8, 0xbaf44
00000000000baf38	add	x8, x8, #0x8
00000000000baf3c	mov	w9, #0x1
00000000000baf40	ldadd	w9, w8, [x8]
00000000000baf44	ldr	x8, [x19, #0x70]
00000000000baf48	ldr	x1, [x8, #0x8]
00000000000baf4c	mov	x0, x22
00000000000baf50	mov	w2, #0x127
00000000000baf54	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000000baf58	adrp	x8, 1480 ; 0x682000
00000000000baf5c	add	x8, x8, #0xd8
00000000000baf60	str	x8, [x22]
00000000000baf64	stp	x19, x23, [x22, #0x18]
00000000000baf68	ldr	x8, [sp, #0x8]
00000000000baf6c	str	x8, [x22, #0x28]
00000000000baf70	cbz	x8, 0xbaf80
00000000000baf74	add	x8, x8, #0x8
00000000000baf78	mov	w9, #0x1
00000000000baf7c	ldadd	w9, w8, [x8]
00000000000baf80	ldr	x8, [x19]
00000000000baf84	ldr	x8, [x8, #0x1c8]
00000000000baf88	mov	x0, x19
00000000000baf8c	mov	x1, x22
00000000000baf90	mov	w2, #0x1
00000000000baf94	blr	x8
00000000000baf98	mov	x0, x21
00000000000baf9c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000bafa0	add	x0, x19, #0x200
00000000000bafa4	bl	0x5737d8 ; symbol stub for: __ZN12Subscription11UnsubscribeEv
00000000000bafa8	add	x0, x19, #0x1f0
00000000000bafac	mov	x1, x20
00000000000bafb0	bl	__ZN5boost10shared_ptrIK18cceMonomerTemplateEaSERKS3_
00000000000bafb4	mov	x0, x19
00000000000bafb8	bl	__ZNK6CDText44SubscribeToMonomerTemplateRemovedBroadcasterEv
00000000000bafbc	ldp	x29, x30, [sp, #0x40]
00000000000bafc0	ldp	x20, x19, [sp, #0x30]
00000000000bafc4	ldp	x22, x21, [sp, #0x20]
00000000000bafc8	ldp	x24, x23, [sp, #0x10]
00000000000bafcc	add	sp, sp, #0x50
00000000000bafd0	ret
00000000000bafd4	mov	x19, x0
00000000000bafd8	mov	x0, x21
00000000000bafdc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000bafe0	b	0xbaff8
00000000000bafe4	mov	x19, x0
00000000000bafe8	mov	x0, x21
00000000000bafec	bl	__ZN5boost6detail12shared_countD2Ev
00000000000baff0	mov	x0, x22
00000000000baff4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000baff8	mov	x0, x19
00000000000baffc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::CDText(Page*)`

- **符号原名**：`__ZN6CDTextC2EP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000000b6278	stp	x22, x21, [sp, #-0x30]!
00000000000b627c	stp	x20, x19, [sp, #0x10]
00000000000b6280	stp	x29, x30, [sp, #0x20]
00000000000b6284	add	x29, sp, #0x20
00000000000b6288	mov	x19, x0
00000000000b628c	bl	__ZN8CDObjectC2EP4Page
00000000000b6290	adrp	x8, 1483 ; 0x681000
00000000000b6294	add	x8, x8, #0xa20
00000000000b6298	str	x8, [x0]
00000000000b629c	movi.2d	v0, #0000000000000000
00000000000b62a0	mov	x21, x0
00000000000b62a4	str	q0, [x21, #0xf0]!
00000000000b62a8	strb	wzr, [x0, #0x1c8]
00000000000b62ac	strb	wzr, [x0, #0x1d0]
00000000000b62b0	stp	q0, q0, [x0, #0x100]
00000000000b62b4	stp	q0, q0, [x0, #0x120]
00000000000b62b8	stp	q0, q0, [x0, #0x140]
00000000000b62bc	stp	q0, q0, [x0, #0x160]
00000000000b62c0	str	xzr, [x0, #0x180]
00000000000b62c4	mov	w8, #0x1
00000000000b62c8	str	w8, [x0, #0x1d8]
00000000000b62cc	add	x20, x0, #0x200
00000000000b62d0	stp	q0, q0, [x0, #0x1e0]
00000000000b62d4	mov	x0, x20
00000000000b62d8	mov	x1, #0x0
00000000000b62dc	mov	x2, #0x0
00000000000b62e0	bl	0x5737e4 ; symbol stub for: __ZN12SubscriptionC1EyP15BroadcasterBase
00000000000b62e4	mov	x0, x19
00000000000b62e8	bl	__ZN6CDText4InitEv
00000000000b62ec	mov	x0, x19
00000000000b62f0	ldp	x29, x30, [sp, #0x20]
00000000000b62f4	ldp	x20, x19, [sp, #0x10]
00000000000b62f8	ldp	x22, x21, [sp], #0x30
00000000000b62fc	ret
00000000000b6300	mov	x8, x20
00000000000b6304	mov	x20, x0
00000000000b6308	mov	x0, x8
00000000000b630c	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
00000000000b6310	b	0xb6318
00000000000b6314	mov	x20, x0
00000000000b6318	add	x0, x19, #0x1f8
00000000000b631c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b6320	add	x0, x19, #0x1e8
00000000000b6324	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b6328	ldr	x0, [x19, #0x138]
00000000000b632c	cbz	x0, 0xb6338
00000000000b6330	str	x0, [x19, #0x140]
00000000000b6334	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b6338	ldr	x0, [x19, #0x120]
00000000000b633c	cbz	x0, 0xb6348
00000000000b6340	str	x0, [x19, #0x128]
00000000000b6344	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b6348	ldr	x0, [x19, #0x108]
00000000000b634c	cbz	x0, 0xb6358
00000000000b6350	str	x0, [x19, #0x110]
00000000000b6354	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b6358	ldrsb	w8, [x19, #0x107]
00000000000b635c	tbz	w8, #0x1f, 0xb6368
00000000000b6360	ldr	x0, [x21]
00000000000b6364	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b6368	mov	x0, x19
00000000000b636c	bl	__ZN8CDObjectD2Ev
00000000000b6370	mov	x0, x20
00000000000b6374	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK6CDText15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000000b8a84	sub	sp, sp, #0x50
00000000000b8a88	stp	d9, d8, [sp, #0x10]
00000000000b8a8c	stp	x22, x21, [sp, #0x20]
00000000000b8a90	stp	x20, x19, [sp, #0x30]
00000000000b8a94	stp	x29, x30, [sp, #0x40]
00000000000b8a98	add	x29, sp, #0x40
00000000000b8a9c	mov	x19, x1
00000000000b8aa0	mov	x20, x0
00000000000b8aa4	bl	__ZNK6CDText14GetTitleDrawerEv
00000000000b8aa8	ldp	x9, x8, [x0, #0xb8]
00000000000b8aac	cmp	x8, x9
00000000000b8ab0	b.eq	0xb8b5c
00000000000b8ab4	mov	x22, #0x0
00000000000b8ab8	movi	d8, #0000000000000000
00000000000b8abc	mov	w21, #-0x1
00000000000b8ac0	adrp	x8, 1232 ; 0x588000
00000000000b8ac4	ldr	d9, [x8, #0x3a0]
00000000000b8ac8	ldrsb	w8, [x20, #0x107]
00000000000b8acc	tbnz	w8, #0x1f, 0xb8ad8
00000000000b8ad0	and	x8, x8, #0xff
00000000000b8ad4	b	0xb8adc
00000000000b8ad8	ldr	x8, [x20, #0xf8]
00000000000b8adc	cmp	x8, x22
00000000000b8ae0	b.ls	0xb8b60
00000000000b8ae4	mov	x0, x20
00000000000b8ae8	mov	x1, x22
00000000000b8aec	bl	__ZNK6CDText11GetCharRectEi
00000000000b8af0	mov	x1, x0
00000000000b8af4	ldp	d0, d1, [x19]
00000000000b8af8	ldr	d2, [x0, #0x8]
00000000000b8afc	fadd	d3, d0, d9
00000000000b8b00	fcmp	d2, d3
00000000000b8b04	b.hi	0xb8b38
00000000000b8b08	ldr	d2, [x1, #0x18]
00000000000b8b0c	fadd	d2, d2, d9
00000000000b8b10	fcmp	d2, d0
00000000000b8b14	b.le	0xb8b38
00000000000b8b18	ldr	d2, [x1]
00000000000b8b1c	fadd	d3, d1, d9
00000000000b8b20	fcmp	d2, d3
00000000000b8b24	b.hi	0xb8b38
00000000000b8b28	ldr	d2, [x1, #0x10]
00000000000b8b2c	fadd	d2, d2, d9
00000000000b8b30	fcmp	d2, d1
00000000000b8b34	b.gt	0xb8b7c
00000000000b8b38	stp	d0, d1, [sp]
00000000000b8b3c	mov	x0, sp
00000000000b8b40	bl	__ZN2cs21DistSquaredToSquare2DIdEEdRKNS_15PointTemplate2DIT_EERKNS_12RectTemplateIS2_EE
00000000000b8b44	fcmp	d0, d8
00000000000b8b48	ccmp	x22, #0x0, #0x4, pl
00000000000b8b4c	csel	w21, w22, w21, eq
00000000000b8b50	fcsel	d8, d0, d8, eq
00000000000b8b54	add	x22, x22, #0x1
00000000000b8b58	b	0xb8ac8
00000000000b8b5c	mov	w21, #-0x1
00000000000b8b60	mov	x0, x21
00000000000b8b64	ldp	x29, x30, [sp, #0x40]
00000000000b8b68	ldp	x20, x19, [sp, #0x30]
00000000000b8b6c	ldp	x22, x21, [sp, #0x20]
00000000000b8b70	ldp	d9, d8, [sp, #0x10]
00000000000b8b74	add	sp, sp, #0x50
00000000000b8b78	ret
00000000000b8b7c	mov	x21, x22
00000000000b8b80	b	0xb8b60
```

### `CDText::GetPlaceholderWidth() const`

- **符号原名**：`__ZNK6CDText19GetPlaceholderWidthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000000bb274	sub	sp, sp, #0x60
00000000000bb278	stp	x22, x21, [sp, #0x30]
00000000000bb27c	stp	x20, x19, [sp, #0x40]
00000000000bb280	stp	x29, x30, [sp, #0x50]
00000000000bb284	add	x29, sp, #0x50
00000000000bb288	ldrb	w8, [x0, #0x1d0]
00000000000bb28c	cbz	w8, 0xbb2a8
00000000000bb290	ldr	d0, [x0, #0x1c8]
00000000000bb294	ldp	x29, x30, [sp, #0x50]
00000000000bb298	ldp	x20, x19, [sp, #0x40]
00000000000bb29c	ldp	x22, x21, [sp, #0x30]
00000000000bb2a0	add	sp, sp, #0x60
00000000000bb2a4	ret
00000000000bb2a8	mov	w0, #0x20
00000000000bb2ac	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000bb2b0	mov	x19, x0
00000000000bb2b4	adrp	x1, 1372 ; 0x617000
00000000000bb2b8	add	x1, x1, #0x5ef ; literal pool for: "placeholderWidth.has_value()"
00000000000bb2bc	add	x0, sp, #0x18
00000000000bb2c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000bb2c4	adrp	x1, 1372 ; 0x617000
00000000000bb2c8	add	x1, x1, #0x586 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDText.cpp"
00000000000bb2cc	mov	x0, sp
00000000000bb2d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000bb2d4	mov	w21, #0x1
00000000000bb2d8	add	x1, sp, #0x18
00000000000bb2dc	mov	x2, sp
00000000000bb2e0	mov	x0, x19
00000000000bb2e4	mov	w3, #0x975
00000000000bb2e8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000bb2ec	mov	w21, #0x0
00000000000bb2f0	adrp	x1, 1471 ; 0x67a000
00000000000bb2f4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000bb2f8	adrp	x2, 1470 ; 0x679000
00000000000bb2fc	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000bb300	mov	x0, x19
00000000000bb304	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000bb308	brk	#0x1
00000000000bb30c	mov	x20, x0
00000000000bb310	ldrsb	w8, [sp, #0x17]
00000000000bb314	tbz	w8, #0x1f, 0xbb320
00000000000bb318	ldr	x0, [sp]
00000000000bb31c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bb320	ldrsb	w8, [sp, #0x2f]
00000000000bb324	tbz	w8, #0x1f, 0xbb338
00000000000bb328	ldr	x0, [sp, #0x18]
00000000000bb32c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bb330	tbnz	w21, #0x0, 0xbb35c
00000000000bb334	b	0xbb364
00000000000bb338	cbnz	w21, 0xbb35c
00000000000bb33c	b	0xbb364
00000000000bb340	mov	x20, x0
00000000000bb344	ldrsb	w8, [sp, #0x2f]
00000000000bb348	tbz	w8, #0x1f, 0xbb35c
00000000000bb34c	ldr	x0, [sp, #0x18]
00000000000bb350	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000bb354	b	0xbb35c
00000000000bb358	mov	x20, x0
00000000000bb35c	mov	x0, x19
00000000000bb360	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000bb364	mov	x0, x20
00000000000bb368	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::TryToConvertToAtom()`

- **符号原名**：`__ZN6CDText18TryToConvertToAtomEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000008d2dc	stp	x20, x19, [sp, #-0x20]!
000000000008d2e0	stp	x29, x30, [sp, #0x10]
000000000008d2e4	add	x29, sp, #0x10
000000000008d2e8	sub	sp, sp, #0x400
000000000008d2ec	mov	x19, x0
000000000008d2f0	cbz	x0, 0x8d350
000000000008d2f4	ldr	x8, [x19, #0x190]
000000000008d2f8	cbnz	x8, 0x8d34c
000000000008d2fc	ldr	x8, [x19]
000000000008d300	ldr	x8, [x8, #0x440]
000000000008d304	mov	x0, x19
000000000008d308	blr	x8
000000000008d30c	tbnz	w0, #0x0, 0x8d34c
000000000008d310	ldr	x8, [x19]
000000000008d314	ldr	x8, [x8, #0x448]
000000000008d318	mov	x0, x19
000000000008d31c	blr	x8
000000000008d320	tbnz	w0, #0x0, 0x8d34c
000000000008d324	ldr	x8, [x19]
000000000008d328	ldr	x8, [x8, #0x458]
000000000008d32c	mov	x0, x19
000000000008d330	blr	x8
000000000008d334	tbnz	w0, #0x0, 0x8d34c
000000000008d338	ldr	x8, [x19]
000000000008d33c	ldr	x8, [x8, #0x460]
000000000008d340	mov	x0, x19
000000000008d344	blr	x8
000000000008d348	tbz	w0, #0x0, 0x8d364
000000000008d34c	mov	w19, #0x0
000000000008d350	mov	x0, x19
000000000008d354	add	sp, sp, #0x400
000000000008d358	ldp	x29, x30, [sp, #0x10]
000000000008d35c	ldp	x20, x19, [sp], #0x20
000000000008d360	ret
000000000008d364	add	x0, sp, #0x1c0
000000000008d368	mov	x1, x19
000000000008d36c	bl	__ZN16CdSpecificObjectC1EPK8CDObject
000000000008d370	mov	x0, sp
000000000008d374	add	x1, sp, #0x1c0
000000000008d378	mov	w2, #0x0
000000000008d37c	mov	w3, #0x0
000000000008d380	mov	w4, #0x0
000000000008d384	mov	w5, #0x0
000000000008d388	bl	__ZN16MoleculeAnalyzerC1ERK11CdSelection15PermitQueryFlag17ParseCaptionsFlag18ParseReactionsFlag27ConsiderExternalObjectsFlag
000000000008d38c	mov	x0, x19
000000000008d390	bl	__Z18TryToConvertToAtomP6CDTextR16MoleculeAnalyzer
000000000008d394	mov	x19, x0
000000000008d398	mov	x0, sp
000000000008d39c	bl	__ZN16MoleculeAnalyzerD2Ev
000000000008d3a0	add	x0, sp, #0x1c0
000000000008d3a4	bl	__ZN11CdSelectionD2Ev
000000000008d3a8	b	0x8d350
000000000008d3ac	mov	x19, x0
000000000008d3b0	mov	x0, sp
000000000008d3b4	bl	__ZN16MoleculeAnalyzerD2Ev
000000000008d3b8	b	0x8d3c0
000000000008d3bc	mov	x19, x0
000000000008d3c0	add	x0, sp, #0x1c0
000000000008d3c4	bl	__ZN11CdSelectionD2Ev
000000000008d3c8	mov	x0, x19
000000000008d3cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDText::ClearParser()`

- **符号原名**：`__ZN6CDText11ClearParserEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000000b50bc	sub	sp, sp, #0x30
00000000000b50c0	stp	x20, x19, [sp, #0x10]
00000000000b50c4	stp	x29, x30, [sp, #0x20]
00000000000b50c8	add	x29, sp, #0x20
00000000000b50cc	mov	x19, x0
00000000000b50d0	ldr	x8, [x0, #0x1b0]
00000000000b50d4	cbz	x8, 0xb50f0
00000000000b50d8	ldr	x8, [x19, #0x70]
00000000000b50dc	add	x0, x8, #0x2b8
00000000000b50e0	bl	__ZNK13CdLassoedOnly18InvalidateAnalyzerEv
00000000000b50e4	ldr	x8, [x19, #0x70]
00000000000b50e8	add	x0, x8, #0x518
00000000000b50ec	bl	__ZNK12CdAllObjects18InvalidateAnalyzerEv
00000000000b50f0	mov	x0, x19
00000000000b50f4	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000000b50f8	tbnz	w0, #0x0, 0xb5144
00000000000b50fc	ldr	x0, [x19, #0x70]
00000000000b5100	bl	__ZNK4Page20GetEditingTextObjectEv
00000000000b5104	cmp	x0, x19
00000000000b5108	b.eq	0xb5144
00000000000b510c	mov	w0, #0x40
00000000000b5110	bl	0x5759bc ; symbol stub for: __Znwm
00000000000b5114	mov	x20, x0
00000000000b5118	ldr	x8, [x19, #0x70]
00000000000b511c	ldr	x1, [x8, #0x8]
00000000000b5120	mov	x2, x19
00000000000b5124	bl	__ZN15UndoUnSetParserC2EP11DocumentMacP6CDText
00000000000b5128	ldr	x8, [x19]
00000000000b512c	ldr	x8, [x8, #0x1c8]
00000000000b5130	mov	x0, x19
00000000000b5134	mov	x1, x20
00000000000b5138	mov	w2, #0x1
00000000000b513c	blr	x8
00000000000b5140	b	0xb515c
00000000000b5144	ldr	x0, [x19, #0x1b0]
00000000000b5148	cbz	x0, 0xb5158
00000000000b514c	ldr	x8, [x0]
00000000000b5150	ldr	x8, [x8, #0x8]
00000000000b5154	blr	x8
00000000000b5158	str	xzr, [x19, #0x1b0]
00000000000b515c	str	xzr, [x19, #0x1b0]
00000000000b5160	ldp	x8, x9, [x19, #0x1e0]
00000000000b5164	stp	xzr, xzr, [x19, #0x1e0]
00000000000b5168	mov	x10, sp
00000000000b516c	add	x0, x10, #0x8
00000000000b5170	stp	x8, x9, [sp]
00000000000b5174	bl	__ZN5boost6detail12shared_countD2Ev
00000000000b5178	ldr	x8, [x19]
00000000000b517c	ldr	x8, [x8, #0xb0]
00000000000b5180	mov	x0, x19
00000000000b5184	blr	x8
00000000000b5188	ldp	x29, x30, [sp, #0x20]
00000000000b518c	ldp	x20, x19, [sp, #0x10]
00000000000b5190	add	sp, sp, #0x30
00000000000b5194	ret
00000000000b5198	mov	x19, x0
00000000000b519c	mov	x0, x20
00000000000b51a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000b51a4	mov	x0, x19
00000000000b51a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

