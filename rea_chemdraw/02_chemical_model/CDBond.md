# 类反汇编规范：`CDBond`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：126

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDBond::CDBond(Page const*)` | 343 | Complex |
| `CDBond::CDBond(Page const*)` | 1 | Trivial/Inline |
| `CDBond::SetDefaultProperties()` | 2 | Trivial/Inline |
| `CDBond::SetPaletteTool() const` | 14 | Medium |
| `CDBond::CanBeInFragment() const` | 2 | Trivial/Inline |
| `CDBond::Select()` | 1 | Trivial/Inline |
| `CDBond::Modified() const` | 24 | Medium |
| `CDBond::Near(cs::PointTemplate3D<double> const&) const` | 217 | Complex |
| `CDBond::NearRoutedBond(cs::PointTemplate3D<double> const&) const` | 154 | Complex |
| `CDBond::GetConnectivity() const` | 10 | Medium |
| `CDBond::OnMouseExit()` | 4 | Trivial/Inline |
| `CDBond::HighlightObject(ObjectHighlighterBase const&) const` | 27 | Medium |
| `CDBond::DrawWholeBondHoverHighlight() const` | 193 | Complex |
| `CDBond::DrawLegacyHoverHighlight(ObjectHighlighterBase const&) const` | 435 | Complex |
| `CDBond::HighlightError(ObjectHighlighterBase const&) const` | 39 | Complex |
| `CDBond::GetDescription() const` | 211 | Complex |
| `CDBond::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 54 | Complex |
| `CDBond::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 7 | Medium |
| `CDBond::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 117 | Complex |
| `CDBond::GetOwnBounds() const` | 185 | Complex |
| `CDBond::GetBondQueryTag(cs::RectTemplate<double>*) const` | 31 | Medium |
| `CDBond::GetBondStereoTag(cs::RectTemplate<double>*) const` | 31 | Medium |
| `CDBond::GetLogicalBounds() const` | 35 | Complex |
| `CDBond::GetInkBounds() const` | 90 | Complex |
| `CDBond::GetSelectionInkBounds() const` | 96 | Complex |
| `CDBond::ModifiedBounds() const` | 37 | Complex |
| `CDBond::GetPos() const` | 9 | Medium |
| `CDBond::SetPos(cs::PointTemplate3D<double> const&)` | 2 | Trivial/Inline |
| `CDBond::StereoShowing() const` | 21 | Medium |
| `CDBond::SetCIPStereo(CIPBondType)` | 74 | Complex |
| `CDBond::IsCrossedDoubleBond() const` | 8 | Medium |
| `CDBond::RemoveUserStereoLabel()` | 27 | Medium |
| `CDBond::GetPropBondSpacing() const` | 40 | Complex |
| `CDBond::GetPropAromaticityDistance() const` | 49 | Complex |
| `CDBond::GetLogicalWidths(double*, double*) const` | 84 | Complex |
| `CDBond::RemoveConnectionsFromAtom(CDAtom*)` | 157 | Complex |
| `CDBond::FixConnectionsToAtom(CDAtom*, CDBond*)` | 157 | Complex |
| `CDBond::TransferConnection(CDAtom*, CDAtom*, CDBond*)` | 238 | Complex |
| `CDBond::IsHydrogenBond() const` | 4 | Trivial/Inline |
| `CDBond::SetAttachmentPointNumber(CDAtom const&, int)` | 10 | Medium |
| `CDBond::GetAttachmentPointNumber(CDAtom const&) const` | 12 | Medium |
| `CDBond::SetTypeAndOrder(signed char, unsigned int, bool)` | 145 | Complex |
| `CDBond::NeedToRectifyImplicitHydrogens(signed char, unsigned int) const` | 36 | Complex |
| `CDBond::SetBondOrder(unsigned int)` | 23 | Medium |
| `CDBond::SetBondType(signed char)` | 18 | Medium |
| `CDBond::FinalizeRemovalFromPage()` | 33 | Complex |
| `CDBond::Invalidate() const` | 52 | Complex |
| `CDBond::InvalidateHighlightingSelf() const` | 53 | Complex |
| `CDBond::CalculateOutlineWidth() const` | 93 | Complex |
| `CDBond::GetHighlightWidth() const` | 3 | Trivial/Inline |
| `CDBond::GetChildHighlightObjects() const` | 149 | Complex |
| `CDBond::CanBeFlattened() const` | 28 | Medium |
| `CDBond::ChemistryChanged()` | 50 | Complex |
| `CDBond::ValidSetting(CDXDatumID) const` | 41 | Complex |
| `CDBond::SetDrawSetting(CDXDatumID, CDVariant const&)` | 177 | Complex |
| `CDBond::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)` | 112 | Complex |
| `CDBond::HideTag(CDObjectTag*)` | 103 | Complex |
| `CDBond::GetTooltipTargetBounds() const` | 42 | Complex |
| `CDBond::ShouldHighlightErrorImpl(AnalysisError const&) const` | 40 | Complex |
| `CDBond::AdjustForFlip(bool)` | 38 | Complex |
| `CDBond::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 24 | Medium |
| `CDBond::Flatten()` | 14 | Medium |
| `CDBond::Transform(cs::MatrixTemplate2D<double> const&)` | 17 | Medium |
| `CDBond::Transform(cs::MatrixTemplate3D<double> const&)` | 60 | Complex |
| `CDBond::CalculateCrossingBonds() const` | 227 | Complex |
| `CDBond::RecalculateBondWidths()` | 61 | Complex |
| `CDBond::GetLineWidth() const` | 24 | Medium |
| `CDBond::CalculateBondNormal() const` | 316 | Complex |
| `CDBond::IsInRing() const` | 19 | Medium |
| `CDBond::CalculateDoubleBondFlags() const` | 385 | Complex |
| `CDBond::AreBothAtomsLabeled() const` | 14 | Medium |
| `CDBond::Validate() const` | 26 | Medium |
| `CDBond::CalcTags() const` | 948 | Complex |
| `CDBond::DrawBondPoly(CwPortBase&) const` | 326 | Complex |
| `CDBond::RecalculateBondEnds()` | 57 | Complex |
| `CDBond::WillDraw() const` | 52 | Complex |
| `CDBond::WillDrawWithGraphic() const` | 3 | Trivial/Inline |
| `CDBond::WillDrawWithNonGraphic() const` | 26 | Medium |
| `CDBond::DrawHighlight(CwPortBase&) const` | 61 | Complex |
| `CDBond::AddOutlineToPath(CwPortBase&) const` | 76 | Complex |
| `CDBond::AddLassoUnderlayToPath(CwPortBase&) const` | 25 | Medium |
| `CDBond::DrawGraphic(CwPortBase&) const` | 189 | Complex |
| `CDBond::DrawNonGraphic(CwPortBase&) const` | 86 | Complex |
| `CDBond::DrawLassoOverlay(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDBond::CouldBeCrossedBy(CDBond const&) const` | 54 | Complex |
| `CDBond::WriteCDX(CdSelection const&, int&) const` | 288 | Complex |
| `CDBond::IsReversedDativeOrCoordination() const` | 5 | Medium |
| `CDBond::GetTagRect(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double*, std::__1::vector<double, std::__1::allocator<double>>*, std::__1::vector<CDText*, std::__1::allocator<CDText*>>*) const` | 580 | Complex |
| `CDBond::SetBondConnections(CDAtom*, CDAtom*, signed char, signed char, signed char, signed char)` | 24 | Medium |
| `CDBond::GetUserStereoLabel() const` | 91 | Complex |
| `CDBond::GetBondTag(cs::RectTemplate<double>*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 44 | Complex |
| `CDBond::Delete()` | 16 | Medium |
| `CDBond::CreateUndoDeleteObject()` | 18 | Medium |
| `CDBond::AdjustBondConnectivity(bool)` | 255 | Complex |
| `CDBond::SetConnectivity(CDXConnectivity)` | 53 | Complex |
| `CDBond::ShouldDrawHotKeyFeedbackSelf() const` | 2 | Trivial/Inline |
| `CDBond::DrawHotKeyFeedback(ObjectHighlighterBase const&) const` | 1 | Trivial/Inline |
| `CDBond::IsMolecular() const` | 2 | Trivial/Inline |
| `CDBond::IsDative() const` | 10 | Medium |
| `CDBond::IsCoordination() const` | 10 | Medium |
| `CDBond::GetHashString() const` | 163 | Complex |
| `CDBond::IsSequenceOrthogonalBond() const` | 36 | Complex |
| `CDBond::IsGraphicSequenceBond() const` | 19 | Medium |
| `CDBond::GetMidPosition() const` | 28 | Medium |
| `CDBond::CalculateBondAngle(CDAtom const&) const` | 14 | Medium |
| `CDBond::SetIsRouted(bool)` | 14 | Medium |
| `CDBond::HasBridgedConnectivity() const` | 12 | Medium |
| `CDBond::HasCyclicConnectivity() const` | 12 | Medium |
| `CDBond::HasStaggeredConnectivity() const` | 12 | Medium |
| `CDBond::CreateBondDrawer() const` | 155 | Complex |
| `CDBond::IsSequenceBond() const` | 14 | Medium |
| `CDBond::AddOrUpdateUserStereoLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 162 | Complex |
| `CDBond::IsEligibleForClipping() const` | 14 | Medium |
| `CDBond::GetExpandedResidue() const` | 32 | Medium |
| `CDBond::InitializeCoordinationDirection() const` | 9 | Medium |
| `CDBond::ShouldBeReversed() const` | 207 | Complex |
| `CDBond::InitializeDativeDirection() const` | 8 | Medium |
| `CDBond::SetLassoed(bool)` | 23 | Medium |
| `CDBond::~CDBond()` | 1 | Trivial/Inline |
| `CDBond::~CDBond()` | 5 | Medium |
| `CDBond::CanFlip() const` | 2 | Trivial/Inline |
| `CDBond::CanRotate() const` | 2 | Trivial/Inline |
| `CDBond::CanScale() const` | 2 | Trivial/Inline |
| `CDBond::CanRotate3D() const` | 2 | Trivial/Inline |
| `CDBond::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDBond::~CDBond()` | 264 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDBond::CalcTags() const`

- **符号原名**：`__ZNK6CDBond8CalcTagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：948 行

```asm
00000000002a9a58	sub	sp, sp, #0x1c0
00000000002a9a5c	stp	d9, d8, [sp, #0x150]
00000000002a9a60	stp	x28, x27, [sp, #0x160]
00000000002a9a64	stp	x26, x25, [sp, #0x170]
00000000002a9a68	stp	x24, x23, [sp, #0x180]
00000000002a9a6c	stp	x22, x21, [sp, #0x190]
00000000002a9a70	stp	x20, x19, [sp, #0x1a0]
00000000002a9a74	stp	x29, x30, [sp, #0x1b0]
00000000002a9a78	add	x29, sp, #0x1b0
00000000002a9a7c	mov	x19, x0
00000000002a9a80	sub	x0, x29, #0x78
00000000002a9a84	mov	x1, x19
00000000002a9a88	bl	__ZN12UndoDisablerC1EPK8CDObject
00000000002a9a8c	stp	xzr, xzr, [x29, #-0x90]
00000000002a9a90	stur	xzr, [x29, #-0x80]
00000000002a9a94	stp	xzr, xzr, [x29, #-0xb0]
00000000002a9a98	stur	xzr, [x29, #-0xa0]
00000000002a9a9c	stp	xzr, xzr, [x29, #-0xc8]
00000000002a9aa0	stur	xzr, [x29, #-0xb8]
00000000002a9aa4	adrp	x1, 893 ; 0x626000
00000000002a9aa8	add	x1, x1, #0x129 ; literal pool for: "query"
00000000002a9aac	add	x0, sp, #0x80
00000000002a9ab0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a9ab4	add	x1, sp, #0x80
00000000002a9ab8	mov	x0, x19
00000000002a9abc	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a9ac0	mov	x22, x0
00000000002a9ac4	ldrsb	w8, [sp, #0x97]
00000000002a9ac8	tbz	w8, #0x1f, 0x2a9ad4
00000000002a9acc	ldr	x0, [sp, #0x80]
00000000002a9ad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a9ad4	ldr	x8, [x19]
00000000002a9ad8	ldr	x8, [x8, #0x50]
00000000002a9adc	mov	x0, x19
00000000002a9ae0	mov	w1, #0x60c
00000000002a9ae4	blr	x8
00000000002a9ae8	bl	__ZNK9CDVariant6AsBoolEv
00000000002a9aec	cbz	w0, 0x2a9b14
00000000002a9af0	ldr	w8, [x19, #0x110]
00000000002a9af4	sub	w8, w8, #0x1
00000000002a9af8	cmp	w8, #0x3
00000000002a9afc	b.hs	0x2a9b14
00000000002a9b00	adrp	x9, 1008 ; 0x699000
00000000002a9b04	add	x9, x9, #0x318
00000000002a9b08	ldr	x1, [x9, w8, sxtw #3]
00000000002a9b0c	sub	x0, x29, #0x90
00000000002a9b10	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002a9b14	adrp	x0, 895 ; 0x628000
00000000002a9b18	add	x0, x0, #0xcb3 ; literal pool for: "showRxnIndViewOnly"
00000000002a9b1c	bl	__Z11GetPrefBoolPKc
00000000002a9b20	tbnz	w0, #0x0, 0x2a9b34
00000000002a9b24	ldr	x8, [x19, #0x70]
00000000002a9b28	ldr	x0, [x8, #0x8]
00000000002a9b2c	bl	__ZNK12DocumentBase10IsViewOnlyEv
00000000002a9b30	tbnz	w0, #0x0, 0x2a9b70
00000000002a9b34	ldr	x8, [x19]
00000000002a9b38	ldr	x8, [x8, #0x50]
00000000002a9b3c	mov	x0, x19
00000000002a9b40	mov	w1, #0x60f
00000000002a9b44	blr	x8
00000000002a9b48	bl	__ZNK9CDVariant6AsBoolEv
00000000002a9b4c	cbz	w0, 0x2a9b70
00000000002a9b50	ldr	w8, [x19, #0x114]
00000000002a9b54	cmp	w8, #0x7
00000000002a9b58	b.hi	0x2a9e88
00000000002a9b5c	mov	w9, #0x1
00000000002a9b60	lsl	w8, w9, w8
00000000002a9b64	mov	w9, #0xe1
00000000002a9b68	tst	w8, w9
00000000002a9b6c	b.eq	0x2a9e88
00000000002a9b70	ldr	w8, [x19, #0x10c]
00000000002a9b74	cmp	w8, #0x1
00000000002a9b78	b.ne	0x2a9ba4
00000000002a9b7c	ldrb	w8, [x19, #0x108]
00000000002a9b80	sub	w8, w8, #0xe
00000000002a9b84	cmp	w8, #0x3
00000000002a9b88	b.hi	0x2a9ba4
00000000002a9b8c	sxtb	x8, w8
00000000002a9b90	adrp	x9, 1008 ; 0x699000
00000000002a9b94	add	x9, x9, #0x330
00000000002a9b98	ldr	x1, [x9, x8, lsl #3]
00000000002a9b9c	sub	x0, x29, #0x90
00000000002a9ba0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002a9ba4	sub	x1, x29, #0x90
00000000002a9ba8	mov	x0, x22
00000000002a9bac	bl	__Z16NewTagTextNeededP11CDObjectTagRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000002a9bb0	cbz	w0, 0x2a9bec
00000000002a9bb4	adrp	x1, 893 ; 0x626000
00000000002a9bb8	add	x1, x1, #0x129 ; literal pool for: "query"
00000000002a9bbc	add	x0, sp, #0x80
00000000002a9bc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a9bc4	add	x2, sp, #0x80
00000000002a9bc8	sub	x3, x29, #0x90
00000000002a9bcc	mov	x0, x19
00000000002a9bd0	mov	x1, x22
00000000002a9bd4	bl	__Z10NewTagTextPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESC_
00000000002a9bd8	mov	x22, x0
00000000002a9bdc	ldrsb	w8, [sp, #0x97]
00000000002a9be0	tbz	w8, #0x1f, 0x2a9bec
00000000002a9be4	ldr	x0, [sp, #0x80]
00000000002a9be8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a9bec	adrp	x1, 893 ; 0x626000
00000000002a9bf0	add	x1, x1, #0x12f ; literal pool for: "stereo"
00000000002a9bf4	add	x0, sp, #0x80
00000000002a9bf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a9bfc	add	x1, sp, #0x80
00000000002a9c00	mov	x0, x19
00000000002a9c04	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a9c08	mov	x23, x0
00000000002a9c0c	ldrsb	w8, [sp, #0x97]
00000000002a9c10	tbz	w8, #0x1f, 0x2a9c1c
00000000002a9c14	ldr	x0, [sp, #0x80]
00000000002a9c18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a9c1c	adrp	x1, 893 ; 0x626000
00000000002a9c20	add	x1, x1, #0x178 ; literal pool for: "userstereo"
00000000002a9c24	add	x0, sp, #0x80
00000000002a9c28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a9c2c	add	x1, sp, #0x80
00000000002a9c30	mov	x0, x19
00000000002a9c34	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a9c38	mov	x21, x0
00000000002a9c3c	ldrsb	w8, [sp, #0x97]
00000000002a9c40	tbz	w8, #0x1f, 0x2a9c4c
00000000002a9c44	ldr	x0, [sp, #0x80]
00000000002a9c48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a9c4c	mov	x0, x19
00000000002a9c50	bl	__ZNK6CDBond18GetUserStereoLabelEv
00000000002a9c54	mov	x25, x0
00000000002a9c58	cbz	x0, 0x2a9c6c
00000000002a9c5c	add	x1, x25, #0xf0
00000000002a9c60	sub	x0, x29, #0xc8
00000000002a9c64	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002a9c68	b	0x2a9cf0
00000000002a9c6c	mov	x0, x19
00000000002a9c70	bl	__ZNK6CDBond13StereoShowingEv
00000000002a9c74	cbz	w0, 0x2a9cf0
00000000002a9c78	add	x8, sp, #0x50
00000000002a9c7c	bl	__ZN25StereoDescriptorGenerator11MakeServiceEv
00000000002a9c80	ldr	x0, [sp, #0x50]
00000000002a9c84	ldr	x8, [x0]
00000000002a9c88	ldr	x9, [x8, #0x18]
00000000002a9c8c	add	x8, sp, #0x80
00000000002a9c90	mov	x1, x19
00000000002a9c94	blr	x9
00000000002a9c98	ldursb	w8, [x29, #-0x99]
00000000002a9c9c	tbz	w8, #0x1f, 0x2a9ca8
00000000002a9ca0	ldur	x0, [x29, #-0xb0]
00000000002a9ca4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a9ca8	ldr	q0, [sp, #0x80]
00000000002a9cac	stur	q0, [x29, #-0xb0]
00000000002a9cb0	ldr	x8, [sp, #0x90]
00000000002a9cb4	stur	x8, [x29, #-0xa0]
00000000002a9cb8	strb	wzr, [sp, #0x97]
00000000002a9cbc	strb	wzr, [sp, #0x80]
00000000002a9cc0	ldr	x24, [sp, #0x58]
00000000002a9cc4	cbz	x24, 0x2a9cf0
00000000002a9cc8	add	x8, x24, #0x8
00000000002a9ccc	mov	x9, #-0x1
00000000002a9cd0	ldaddal	x9, x8, [x8]
00000000002a9cd4	cbnz	x8, 0x2a9cf0
00000000002a9cd8	ldr	x8, [x24]
00000000002a9cdc	ldr	x8, [x8, #0x10]
00000000002a9ce0	mov	x0, x24
00000000002a9ce4	blr	x8
00000000002a9ce8	mov	x0, x24
00000000002a9cec	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000002a9cf0	adrp	x1, 893 ; 0x626000
00000000002a9cf4	add	x1, x1, #0x12f ; literal pool for: "stereo"
00000000002a9cf8	add	x0, sp, #0x80
00000000002a9cfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a9d00	add	x2, sp, #0x80
00000000002a9d04	sub	x3, x29, #0xb0
00000000002a9d08	mov	x0, x19
00000000002a9d0c	mov	x1, x23
00000000002a9d10	bl	__ZN12_GLOBAL__N_115ManageStereoTagERK6CDBondP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEESD_
00000000002a9d14	mov	x23, x0
00000000002a9d18	ldrsb	w8, [sp, #0x97]
00000000002a9d1c	tbz	w8, #0x1f, 0x2a9d28
00000000002a9d20	ldr	x0, [sp, #0x80]
00000000002a9d24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a9d28	adrp	x1, 893 ; 0x626000
00000000002a9d2c	add	x1, x1, #0x178 ; literal pool for: "userstereo"
00000000002a9d30	add	x0, sp, #0x80
00000000002a9d34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a9d38	add	x2, sp, #0x80
00000000002a9d3c	sub	x3, x29, #0xc8
00000000002a9d40	mov	x0, x19
00000000002a9d44	mov	x1, x21
00000000002a9d48	bl	__ZN12_GLOBAL__N_115ManageStereoTagERK6CDBondP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEESD_
00000000002a9d4c	mov	x21, x0
00000000002a9d50	ldrsb	w8, [sp, #0x97]
00000000002a9d54	tbz	w8, #0x1f, 0x2a9d60
00000000002a9d58	ldr	x0, [sp, #0x80]
00000000002a9d5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a9d60	stp	xzr, xzr, [sp, #0xd0]
00000000002a9d64	str	xzr, [sp, #0xe0]
00000000002a9d68	stp	xzr, xzr, [sp, #0xb8]
00000000002a9d6c	str	xzr, [sp, #0xc8]
00000000002a9d70	stp	xzr, xzr, [sp, #0xa0]
00000000002a9d74	str	xzr, [sp, #0xb0]
00000000002a9d78	cbz	x21, 0x2a9dc0
00000000002a9d7c	ldrb	w8, [x21, #0x3c]
00000000002a9d80	cbz	w8, 0x2a9dc0
00000000002a9d84	add	x8, sp, #0xd0
00000000002a9d88	add	x0, x8, #0x10
00000000002a9d8c	mov	w1, #0x1
00000000002a9d90	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002a9d94	add	x9, x0, x1, lsl #3
00000000002a9d98	mov	x10, x0
00000000002a9d9c	str	x21, [x10], #0x8
00000000002a9da0	ldp	x11, x8, [sp, #0xd0]
00000000002a9da4	cmp	x8, x11
00000000002a9da8	b.eq	0x2a9e08
00000000002a9dac	ldr	x12, [x8, #-0x8]!
00000000002a9db0	str	x12, [x0, #-0x8]!
00000000002a9db4	cmp	x8, x11
00000000002a9db8	b.ne	0x2a9dac
00000000002a9dbc	b	0x2a9e04
00000000002a9dc0	cbz	x23, 0x2a9e1c
00000000002a9dc4	ldrb	w8, [x23, #0x3c]
00000000002a9dc8	cbz	w8, 0x2a9e1c
00000000002a9dcc	add	x8, sp, #0xd0
00000000002a9dd0	add	x0, x8, #0x10
00000000002a9dd4	mov	w1, #0x1
00000000002a9dd8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11CDObjectTagEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002a9ddc	add	x9, x0, x1, lsl #3
00000000002a9de0	mov	x10, x0
00000000002a9de4	str	x23, [x10], #0x8
00000000002a9de8	ldp	x11, x8, [sp, #0xd0]
00000000002a9dec	cmp	x8, x11
00000000002a9df0	b.eq	0x2a9e08
00000000002a9df4	ldr	x12, [x8, #-0x8]!
00000000002a9df8	str	x12, [x0, #-0x8]!
00000000002a9dfc	cmp	x8, x11
00000000002a9e00	b.ne	0x2a9df4
00000000002a9e04	ldr	x8, [sp, #0xd0]
00000000002a9e08	stp	x0, x10, [sp, #0xd0]
00000000002a9e0c	str	x9, [sp, #0xe0]
00000000002a9e10	cbz	x8, 0x2a9e1c
00000000002a9e14	mov	x0, x8
00000000002a9e18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a9e1c	cbz	x22, 0x2a9ee0
00000000002a9e20	ldrb	w8, [x22, #0x3c]
00000000002a9e24	cbz	w8, 0x2a9ee0
00000000002a9e28	ldp	x8, x9, [sp, #0xd8]
00000000002a9e2c	cmp	x8, x9
00000000002a9e30	b.eq	0x2a9e40
00000000002a9e34	str	x22, [x8], #0x8
00000000002a9e38	str	x8, [sp, #0xd8]
00000000002a9e3c	b	0x2a9ee0
; ... (truncated 698 instructions)
```

### `CDBond::GetTagRect(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double*, std::__1::vector<double, std::__1::allocator<double>>*, std::__1::vector<CDText*, std::__1::allocator<CDText*>>*) const`

- **符号原名**：`__ZNK6CDBond10GetTagRectERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEdPdPNS0_6vectorIdNS4_IdEEEEPNSA_IP6CDTextNS4_ISF_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：580 行

```asm
00000000002abcac	sub	sp, sp, #0xd0
00000000002abcb0	stp	d15, d14, [sp, #0x40]
00000000002abcb4	stp	d13, d12, [sp, #0x50]
00000000002abcb8	stp	d11, d10, [sp, #0x60]
00000000002abcbc	stp	d9, d8, [sp, #0x70]
00000000002abcc0	stp	x26, x25, [sp, #0x80]
00000000002abcc4	stp	x24, x23, [sp, #0x90]
00000000002abcc8	stp	x22, x21, [sp, #0xa0]
00000000002abccc	stp	x20, x19, [sp, #0xb0]
00000000002abcd0	stp	x29, x30, [sp, #0xc0]
00000000002abcd4	add	x29, sp, #0xc0
00000000002abcd8	mov	x21, x4
00000000002abcdc	mov	x22, x3
00000000002abce0	mov	x23, x2
00000000002abce4	fmov	d8, d0
00000000002abce8	mov	x19, x0
00000000002abcec	mov	x20, x8
00000000002abcf0	add	x24, x0, #0x1f0
00000000002abcf4	ldrb	w8, [x0, #0x208]
00000000002abcf8	cbnz	w8, 0x2abd04
00000000002abcfc	mov	x0, x24
00000000002abd00	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002abd04	add	x25, x19, #0x250
00000000002abd08	ldrb	w8, [x19, #0x268]
00000000002abd0c	cbz	w8, 0x2abd18
00000000002abd10	mov	w8, #0x1
00000000002abd14	b	0x2abd24
00000000002abd18	mov	x0, x25
00000000002abd1c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002abd20	ldrb	w8, [x19, #0x268]
00000000002abd24	ldr	d0, [x19, #0x250]
00000000002abd28	ldp	d1, d2, [x19, #0x1f0]
00000000002abd2c	fadd	d0, d1, d0
00000000002abd30	ldr	d9, [x19, #0x258]
00000000002abd34	fadd	d1, d2, d9
00000000002abd38	fmov	d2, #0.50000000
00000000002abd3c	fmul	d12, d0, d2
00000000002abd40	fmul	d11, d1, d2
00000000002abd44	cbnz	w8, 0x2abd64
00000000002abd48	mov	x0, x25
00000000002abd4c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002abd50	ldrb	w8, [x19, #0x268]
00000000002abd54	ldr	d9, [x19, #0x258]
00000000002abd58	cbnz	w8, 0x2abd64
00000000002abd5c	mov	x0, x25
00000000002abd60	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002abd64	fsub	d0, d9, d11
00000000002abd68	ldr	d1, [x19, #0x250]
00000000002abd6c	fsub	d1, d1, d12
00000000002abd70	bl	0x575b54 ; symbol stub for: _atan2
00000000002abd74	fmov	d9, d0
00000000002abd78	ldrb	w8, [x19, #0x208]
00000000002abd7c	cbz	w8, 0x2abd88
00000000002abd80	ldr	d10, [x19, #0x1f8]
00000000002abd84	b	0x2abda4
00000000002abd88	mov	x0, x24
00000000002abd8c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002abd90	ldrb	w8, [x19, #0x208]
00000000002abd94	ldr	d10, [x19, #0x1f8]
00000000002abd98	cbnz	w8, 0x2abda4
00000000002abd9c	mov	x0, x24
00000000002abda0	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002abda4	fsub	d0, d10, d11
00000000002abda8	ldr	d1, [x24]
00000000002abdac	fsub	d1, d1, d12
00000000002abdb0	bl	0x575b54 ; symbol stub for: _atan2
00000000002abdb4	adrp	x24, 736 ; 0x58b000
00000000002abdb8	cbz	x23, 0x2abde0
00000000002abdbc	ldr	d10, [x23]
00000000002abdc0	fcmp	d10, #0.0
00000000002abdc4	b.pl	0x2ac41c
00000000002abdc8	adrp	x8, 733 ; 0x588000
00000000002abdcc	ldr	d0, [x8, #0x538]
00000000002abdd0	fadd	d10, d10, d0
00000000002abdd4	fcmp	d10, #0.0
00000000002abdd8	b.mi	0x2abdd0
00000000002abddc	b	0x2ac41c
00000000002abde0	fmov	d10, d0
00000000002abde4	stp	xzr, xzr, [sp]
00000000002abde8	str	xzr, [sp, #0x10]
00000000002abdec	mov	x8, sp
00000000002abdf0	cmp	x8, x22
00000000002abdf4	cset	w8, eq
00000000002abdf8	cbz	x22, 0x2abe14
00000000002abdfc	tbnz	w8, #0x0, 0x2abe14
00000000002abe00	ldp	x1, x2, [x22]
00000000002abe04	sub	x8, x2, x1
00000000002abe08	asr	x3, x8, #3
00000000002abe0c	mov	x0, sp
00000000002abe10	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
00000000002abe14	cbz	x21, 0x2abe50
00000000002abe18	ldp	x8, x9, [x21]
00000000002abe1c	cmp	x8, x9
00000000002abe20	b.eq	0x2abe50
00000000002abe24	ldr	x8, [x19]
00000000002abe28	ldr	x9, [x8, #0x1f8]
00000000002abe2c	add	x8, sp, #0x28
00000000002abe30	mov	x0, x19
00000000002abe34	blr	x9
00000000002abe38	add	x0, sp, #0x28
00000000002abe3c	mov	x1, sp
00000000002abe40	mov	x2, x21
00000000002abe44	bl	__Z17GetAnglesFromTagsRKN2cs15PointTemplate3DIdEERNSt3__16vectorIdNS4_9allocatorIdEEEERKNS5_IP6CDTextNS6_ISB_EEEE
00000000002abe48	mov	w22, #0x0
00000000002abe4c	b	0x2abe54
00000000002abe50	mov	w22, #0x1
00000000002abe54	mov	x8, sp
00000000002abe58	add	x21, x8, #0x10
00000000002abe5c	ldp	x11, x9, [sp, #0x8]
00000000002abe60	cmp	x11, x9
00000000002abe64	b.eq	0x2abe78
00000000002abe68	str	d9, [x11], #0x8
00000000002abe6c	str	x11, [sp, #0x8]
00000000002abe70	mov	x10, x11
00000000002abe74	b	0x2abf00
00000000002abe78	ldr	x0, [sp]
00000000002abe7c	sub	x8, x11, x0
00000000002abe80	asr	x23, x8, #3
00000000002abe84	add	x9, x23, #0x1
00000000002abe88	lsr	x10, x9, #61
00000000002abe8c	cbnz	x10, 0x2ac528
00000000002abe90	asr	x10, x8, #2
00000000002abe94	cmp	x10, x9
00000000002abe98	csel	x9, x10, x9, hi
00000000002abe9c	mov	x10, #0x7ffffffffffffff8
00000000002abea0	mov	x12, #0x1fffffffffffffff
00000000002abea4	cmp	x8, x10
00000000002abea8	csel	x1, x9, x12, lo
00000000002abeac	cbz	x1, 0x2abec4
00000000002abeb0	mov	x0, x21
00000000002abeb4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002abeb8	mov	x8, x0
00000000002abebc	ldp	x0, x11, [sp]
00000000002abec0	b	0x2abec8
00000000002abec4	mov	x8, #0x0
00000000002abec8	add	x12, x8, x23, lsl #3
00000000002abecc	add	x9, x8, x1, lsl #3
00000000002abed0	mov	x10, x12
00000000002abed4	str	d9, [x10], #0x8
00000000002abed8	cmp	x11, x0
00000000002abedc	b.eq	0x2abeec
00000000002abee0	ldr	d0, [x11, #-0x8]!
00000000002abee4	str	d0, [x12, #-0x8]!
00000000002abee8	b	0x2abed8
00000000002abeec	stp	x12, x10, [sp]
00000000002abef0	str	x9, [sp, #0x10]
00000000002abef4	cbz	x0, 0x2abf00
00000000002abef8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002abefc	ldp	x10, x9, [sp, #0x8]
00000000002abf00	adrp	x8, 745 ; 0x594000
00000000002abf04	ldr	d13, [x8, #0xb30]
00000000002abf08	fadd	d14, d9, d13
00000000002abf0c	cmp	x10, x9
00000000002abf10	b.hs	0x2abf24
00000000002abf14	str	d14, [x10], #0x8
00000000002abf18	str	x10, [sp, #0x8]
00000000002abf1c	mov	x11, x10
00000000002abf20	b	0x2abfb0
00000000002abf24	ldr	x0, [sp]
00000000002abf28	sub	x8, x10, x0
00000000002abf2c	asr	x23, x8, #3
00000000002abf30	add	x8, x23, #0x1
00000000002abf34	lsr	x11, x8, #61
00000000002abf38	cbnz	x11, 0x2ac534
00000000002abf3c	mov	x11, #0x7ffffffffffffff8
00000000002abf40	sub	x9, x9, x0
00000000002abf44	asr	x12, x9, #2
00000000002abf48	cmp	x12, x8
00000000002abf4c	csel	x8, x12, x8, hi
00000000002abf50	cmp	x9, x11
00000000002abf54	mov	x9, #0x1fffffffffffffff
00000000002abf58	csel	x1, x8, x9, lo
00000000002abf5c	cbz	x1, 0x2abf74
00000000002abf60	mov	x0, x21
00000000002abf64	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002abf68	mov	x8, x0
00000000002abf6c	ldp	x0, x10, [sp]
00000000002abf70	b	0x2abf78
00000000002abf74	mov	x8, #0x0
00000000002abf78	add	x12, x8, x23, lsl #3
00000000002abf7c	add	x9, x8, x1, lsl #3
00000000002abf80	mov	x11, x12
00000000002abf84	str	d14, [x11], #0x8
00000000002abf88	cmp	x10, x0
00000000002abf8c	b.eq	0x2abf9c
00000000002abf90	ldr	d0, [x10, #-0x8]!
00000000002abf94	str	d0, [x12, #-0x8]!
00000000002abf98	b	0x2abf88
00000000002abf9c	stp	x12, x11, [sp]
00000000002abfa0	str	x9, [sp, #0x10]
00000000002abfa4	cbz	x0, 0x2abfb0
00000000002abfa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002abfac	ldp	x11, x9, [sp, #0x8]
00000000002abfb0	adrp	x8, 745 ; 0x594000
00000000002abfb4	ldr	d14, [x8, #0xb38]
00000000002abfb8	fadd	d15, d9, d14
00000000002abfbc	cmp	x11, x9
00000000002abfc0	b.hs	0x2abfd4
00000000002abfc4	str	d15, [x11], #0x8
00000000002abfc8	str	x11, [sp, #0x8]
00000000002abfcc	mov	x10, x11
00000000002abfd0	b	0x2ac060
00000000002abfd4	ldr	x0, [sp]
00000000002abfd8	sub	x8, x11, x0
00000000002abfdc	asr	x23, x8, #3
00000000002abfe0	add	x8, x23, #0x1
00000000002abfe4	lsr	x10, x8, #61
00000000002abfe8	cbnz	x10, 0x2ac540
00000000002abfec	mov	x10, #0x7ffffffffffffff8
00000000002abff0	sub	x9, x9, x0
00000000002abff4	asr	x12, x9, #2
00000000002abff8	cmp	x12, x8
00000000002abffc	csel	x8, x12, x8, hi
00000000002ac000	cmp	x9, x10
00000000002ac004	mov	x9, #0x1fffffffffffffff
00000000002ac008	csel	x1, x8, x9, lo
00000000002ac00c	cbz	x1, 0x2ac024
00000000002ac010	mov	x0, x21
00000000002ac014	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002ac018	mov	x8, x0
00000000002ac01c	ldp	x0, x11, [sp]
00000000002ac020	b	0x2ac028
00000000002ac024	mov	x8, #0x0
00000000002ac028	add	x12, x8, x23, lsl #3
00000000002ac02c	add	x9, x8, x1, lsl #3
00000000002ac030	mov	x10, x12
00000000002ac034	str	d15, [x10], #0x8
00000000002ac038	cmp	x11, x0
00000000002ac03c	b.eq	0x2ac04c
00000000002ac040	ldr	d0, [x11, #-0x8]!
00000000002ac044	str	d0, [x12, #-0x8]!
00000000002ac048	b	0x2ac038
00000000002ac04c	stp	x12, x10, [sp]
00000000002ac050	str	x9, [sp, #0x10]
00000000002ac054	cbz	x0, 0x2ac060
00000000002ac058	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ac05c	ldp	x10, x9, [sp, #0x8]
00000000002ac060	cmp	x10, x9
00000000002ac064	b.eq	0x2ac074
00000000002ac068	str	d10, [x10], #0x8
00000000002ac06c	str	x10, [sp, #0x8]
00000000002ac070	b	0x2ac100
00000000002ac074	ldr	x0, [sp]
00000000002ac078	sub	x8, x9, x0
00000000002ac07c	asr	x23, x8, #3
00000000002ac080	add	x10, x23, #0x1
00000000002ac084	lsr	x11, x10, #61
00000000002ac088	cbnz	x11, 0x2ac528
00000000002ac08c	asr	x11, x8, #2
00000000002ac090	cmp	x11, x10
; ... (truncated 330 instructions)
```

### `CDBond::DrawLegacyHoverHighlight(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK6CDBond24DrawLegacyHoverHighlightERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：435 行

```asm
00000000002a4d08	sub	sp, sp, #0x190
00000000002a4d0c	stp	d9, d8, [sp, #0x140]
00000000002a4d10	stp	x28, x27, [sp, #0x150]
00000000002a4d14	stp	x22, x21, [sp, #0x160]
00000000002a4d18	stp	x20, x19, [sp, #0x170]
00000000002a4d1c	stp	x29, x30, [sp, #0x180]
00000000002a4d20	add	x29, sp, #0x180
00000000002a4d24	mov	x19, x1
00000000002a4d28	mov	x20, x0
00000000002a4d2c	ldr	x8, [x0]
00000000002a4d30	ldr	x8, [x8, #0x70]
00000000002a4d34	blr	x8
00000000002a4d38	tbnz	w0, #0x1f, 0x2a4d84
00000000002a4d3c	ldr	x8, [x20]
00000000002a4d40	ldr	x8, [x8, #0x70]
00000000002a4d44	mov	x0, x20
00000000002a4d48	blr	x8
00000000002a4d4c	cbz	w0, 0x2a4dd4
00000000002a4d50	add	x21, x20, #0x250
00000000002a4d54	ldrb	w8, [x20, #0x268]
00000000002a4d58	cbnz	w8, 0x2a4d64
00000000002a4d5c	mov	x0, x21
00000000002a4d60	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a4d64	ldr	x8, [x19]
00000000002a4d68	ldr	x9, [x8, #0x28]
00000000002a4d6c	mov	x8, sp
00000000002a4d70	movi	d0, #0000000000000000
00000000002a4d74	mov	x0, x19
00000000002a4d78	mov	x1, x21
00000000002a4d7c	blr	x9
00000000002a4d80	b	0x2a5144
00000000002a4d84	ldrb	w8, [x20, #0x128]
00000000002a4d88	cbz	w8, 0x2a4de4
00000000002a4d8c	add	x21, x20, #0x350
00000000002a4d90	ldrb	w8, [x20, #0x368]
00000000002a4d94	cbnz	w8, 0x2a4da0
00000000002a4d98	mov	x0, x21
00000000002a4d9c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4da0	ldr	x8, [x21]
00000000002a4da4	ldp	x10, x9, [x8, #0x40]
00000000002a4da8	sub	x9, x9, x10
00000000002a4dac	asr	x9, x9, #3
00000000002a4db0	mov	x10, #-0x5555555555555556
00000000002a4db4	movk	x10, #0xaaab
00000000002a4db8	mul	x9, x9, x10
00000000002a4dbc	cmp	x9, #0x5
00000000002a4dc0	b.ls	0x2a52f8
00000000002a4dc4	ldrb	w9, [x20, #0x368]
00000000002a4dc8	cbz	w9, 0x2a4e6c
00000000002a4dcc	mov	w9, #0x0
00000000002a4dd0	b	0x2a4e84
00000000002a4dd4	add	x21, x20, #0x1f0
00000000002a4dd8	ldrb	w8, [x20, #0x208]
00000000002a4ddc	cbnz	w8, 0x2a4d64
00000000002a4de0	b	0x2a4d5c
00000000002a4de4	ldr	w8, [x20, #0x10c]
00000000002a4de8	cmp	w8, #0x1
00000000002a4dec	b.ne	0x2a50dc
00000000002a4df0	ldrb	w8, [x20, #0x108]
00000000002a4df4	cmp	w8, #0x1
00000000002a4df8	b.ne	0x2a50dc
00000000002a4dfc	ldr	w8, [x20, #0x124]
00000000002a4e00	sub	w9, w8, #0x3
00000000002a4e04	cmp	w9, #0x2
00000000002a4e08	b.hs	0x2a5074
00000000002a4e0c	add	x21, x20, #0x350
00000000002a4e10	ldrb	w8, [x20, #0x368]
00000000002a4e14	cbnz	w8, 0x2a4e20
00000000002a4e18	mov	x0, x21
00000000002a4e1c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4e20	ldr	x9, [x20, #0x350]
00000000002a4e24	ldp	x8, x10, [x9, #0x40]
00000000002a4e28	sub	x10, x10, x8
00000000002a4e2c	asr	x10, x10, #3
00000000002a4e30	mov	x11, #-0x5555555555555556
00000000002a4e34	movk	x11, #0xaaab
00000000002a4e38	mul	x11, x10, x11
00000000002a4e3c	ldrb	w10, [x20, #0x368]
00000000002a4e40	cmp	x11, #0x9
00000000002a4e44	b.hi	0x2a5160
00000000002a4e48	mov	x22, x9
00000000002a4e4c	cbnz	w10, 0x2a5264
00000000002a4e50	mov	x0, x21
00000000002a4e54	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4e58	ldrb	w8, [x20, #0x368]
00000000002a4e5c	ldr	x22, [x20, #0x350]
00000000002a4e60	cbz	w8, 0x2a5258
00000000002a4e64	mov	x9, x22
00000000002a4e68	b	0x2a5264
00000000002a4e6c	mov	x0, x21
00000000002a4e70	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4e74	ldr	x8, [x20, #0x350]
00000000002a4e78	ldrb	w9, [x20, #0x368]
00000000002a4e7c	cmp	w9, #0x0
00000000002a4e80	cset	w9, eq
00000000002a4e84	ldr	q0, [x8]
00000000002a4e88	str	q0, [sp]
00000000002a4e8c	ldr	d0, [x8, #0x10]
00000000002a4e90	str	d0, [sp, #0x10]
00000000002a4e94	cbz	w9, 0x2a4ea4
00000000002a4e98	mov	x0, x21
00000000002a4e9c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4ea0	ldr	x8, [x21]
00000000002a4ea4	ldur	q0, [x8, #0x18]
00000000002a4ea8	stur	q0, [x29, #-0x60]
00000000002a4eac	ldr	d0, [x8, #0x28]
00000000002a4eb0	stur	d0, [x29, #-0x50]
00000000002a4eb4	mov	x0, x20
00000000002a4eb8	bl	__ZN12_GLOBAL__N_120IsRoutedBondStraightERK6CDBond
00000000002a4ebc	cbz	w0, 0x2a4f00
00000000002a4ec0	adrp	x0, 881 ; 0x615000
00000000002a4ec4	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
00000000002a4ec8	bl	__Z14GetPrefIntegerPKc
00000000002a4ecc	mov	x3, x0
00000000002a4ed0	ldr	x8, [x19]
00000000002a4ed4	ldr	x9, [x8, #0x30]
00000000002a4ed8	sub	x8, x29, #0x78
00000000002a4edc	mov	x1, sp
00000000002a4ee0	sub	x2, x29, #0x60
00000000002a4ee4	mov	x0, x19
00000000002a4ee8	mov	w4, #0x0
00000000002a4eec	blr	x9
00000000002a4ef0	ldur	x0, [x29, #-0x78]
00000000002a4ef4	cbz	x0, 0x2a5034
00000000002a4ef8	stur	x0, [x29, #-0x70]
00000000002a4efc	b	0x2a5030
00000000002a4f00	ldrb	w8, [x20, #0x368]
00000000002a4f04	cbnz	w8, 0x2a4f10
00000000002a4f08	mov	x0, x21
00000000002a4f0c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4f10	ldr	x8, [x21]
00000000002a4f14	stp	xzr, xzr, [x29, #-0x88]
00000000002a4f18	stur	xzr, [x29, #-0x90]
00000000002a4f1c	ldp	x1, x2, [x8, #0x40]
00000000002a4f20	sub	x8, x2, x1
00000000002a4f24	asr	x8, x8, #3
00000000002a4f28	mov	x20, #-0x5555555555555556
00000000002a4f2c	movk	x20, #0xaaab
00000000002a4f30	mul	x3, x8, x20
00000000002a4f34	sub	x0, x29, #0x90
00000000002a4f38	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000002a4f3c	ldp	x0, x8, [x29, #-0x90]
00000000002a4f40	ldr	q0, [x0]
00000000002a4f44	str	q0, [sp]
00000000002a4f48	ldr	d0, [x0, #0x10]
00000000002a4f4c	str	d0, [sp, #0x10]
00000000002a4f50	ldur	q0, [x0, #0x18]
00000000002a4f54	stur	q0, [x29, #-0x60]
00000000002a4f58	ldr	d0, [x0, #0x28]
00000000002a4f5c	stur	d0, [x29, #-0x50]
00000000002a4f60	ldp	d1, d2, [x0]
00000000002a4f64	stp	d1, d2, [x29, #-0xb0]
00000000002a4f68	ldr	d3, [x0, #0x10]
00000000002a4f6c	stur	d3, [x29, #-0xa0]
00000000002a4f70	sub	x9, x8, x0
00000000002a4f74	asr	x9, x9, #3
00000000002a4f78	mul	x9, x9, x20
00000000002a4f7c	cmp	x9, #0x1
00000000002a4f80	b.ls	0x2a502c
00000000002a4f84	mov	x21, #0x0
00000000002a4f88	movi	d8, #0000000000000000
00000000002a4f8c	mov	w22, #0x1
00000000002a4f90	add	x9, x0, x21
00000000002a4f94	ldr	d0, [x9, #0x18]
00000000002a4f98	str	d0, [sp, #0xb8]
00000000002a4f9c	ldr	d4, [x9, #0x20]
00000000002a4fa0	str	d4, [sp, #0xc0]
00000000002a4fa4	ldr	d5, [x9, #0x28]
00000000002a4fa8	str	d5, [sp, #0xc8]
00000000002a4fac	fcmp	d0, d1
00000000002a4fb0	fccmp	d4, d2, #0x0, eq
00000000002a4fb4	fccmp	d5, d3, #0x0, eq
00000000002a4fb8	b.eq	0x2a500c
00000000002a4fbc	sub	x0, x29, #0xb0
00000000002a4fc0	add	x1, sp, #0xb8
00000000002a4fc4	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
00000000002a4fc8	fcmp	d0, d8
00000000002a4fcc	b.le	0x2a4ff8
00000000002a4fd0	ldur	q1, [x29, #-0xb0]
00000000002a4fd4	str	q1, [sp]
00000000002a4fd8	ldur	d1, [x29, #-0xa0]
00000000002a4fdc	str	d1, [sp, #0x10]
00000000002a4fe0	ldp	d1, d2, [sp, #0xb8]
00000000002a4fe4	stp	d1, d2, [x29, #-0x60]
00000000002a4fe8	ldr	d3, [sp, #0xc8]
00000000002a4fec	stur	d3, [x29, #-0x50]
00000000002a4ff0	fmov	d8, d0
00000000002a4ff4	b	0x2a5000
00000000002a4ff8	ldp	d1, d2, [sp, #0xb8]
00000000002a4ffc	ldr	d3, [sp, #0xc8]
00000000002a5000	stp	d1, d2, [x29, #-0xb0]
00000000002a5004	stur	d3, [x29, #-0xa0]
00000000002a5008	ldp	x0, x8, [x29, #-0x90]
00000000002a500c	add	x22, x22, #0x1
00000000002a5010	sub	x9, x8, x0
00000000002a5014	asr	x9, x9, #3
00000000002a5018	mul	x9, x9, x20
00000000002a501c	add	x21, x21, #0x18
00000000002a5020	cmp	x22, x9
00000000002a5024	b.lo	0x2a4f90
00000000002a5028	cbz	x0, 0x2a5034
00000000002a502c	stur	x0, [x29, #-0x88]
00000000002a5030	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a5034	adrp	x0, 880 ; 0x615000
00000000002a5038	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
00000000002a503c	bl	__Z14GetPrefIntegerPKc
00000000002a5040	mov	x3, x0
00000000002a5044	ldr	x8, [x19]
00000000002a5048	ldr	x9, [x8, #0x30]
00000000002a504c	add	x8, sp, #0xa0
00000000002a5050	mov	x1, sp
00000000002a5054	sub	x2, x29, #0x60
00000000002a5058	mov	x0, x19
00000000002a505c	mov	w4, #0x0
00000000002a5060	blr	x9
00000000002a5064	ldr	x0, [sp, #0xa0]
00000000002a5068	cbz	x0, 0x2a5144
00000000002a506c	str	x0, [sp, #0xa8]
00000000002a5070	b	0x2a5140
00000000002a5074	cmp	w8, #0x2
00000000002a5078	b.ne	0x2a50dc
00000000002a507c	add	x21, x20, #0x350
00000000002a5080	ldrb	w8, [x20, #0x368]
00000000002a5084	cbnz	w8, 0x2a5090
00000000002a5088	mov	x0, x21
00000000002a508c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a5090	ldr	x9, [x20, #0x350]
00000000002a5094	ldp	x8, x10, [x9, #0x40]
00000000002a5098	sub	x10, x10, x8
00000000002a509c	asr	x10, x10, #3
00000000002a50a0	mov	x11, #-0x5555555555555556
00000000002a50a4	movk	x11, #0xaaab
00000000002a50a8	mul	x11, x10, x11
00000000002a50ac	ldrb	w10, [x20, #0x368]
00000000002a50b0	cmp	x11, #0x9
00000000002a50b4	b.hi	0x2a516c
00000000002a50b8	mov	x22, x9
00000000002a50bc	cbnz	w10, 0x2a52b4
00000000002a50c0	mov	x0, x21
00000000002a50c4	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a50c8	ldrb	w8, [x20, #0x368]
00000000002a50cc	ldr	x22, [x20, #0x350]
00000000002a50d0	cbz	w8, 0x2a52a8
00000000002a50d4	mov	x9, x22
00000000002a50d8	b	0x2a52b4
00000000002a50dc	add	x21, x20, #0x1f0
00000000002a50e0	ldrb	w8, [x20, #0x208]
00000000002a50e4	cbnz	w8, 0x2a50f0
00000000002a50e8	mov	x0, x21
00000000002a50ec	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
; ... (truncated 185 instructions)
```

### `CDBond::CalculateDoubleBondFlags() const`

- **符号原名**：`__ZNK6CDBond24CalculateDoubleBondFlagsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：385 行

```asm
00000000002a9180	sub	sp, sp, #0xd0
00000000002a9184	stp	x24, x23, [sp, #0x90]
00000000002a9188	stp	x22, x21, [sp, #0xa0]
00000000002a918c	stp	x20, x19, [sp, #0xb0]
00000000002a9190	stp	x29, x30, [sp, #0xc0]
00000000002a9194	add	x29, sp, #0xc0
00000000002a9198	adrp	x8, 977 ; 0x67a000
00000000002a919c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002a91a0	ldr	x8, [x8]
00000000002a91a4	stur	x8, [x29, #-0x38]
00000000002a91a8	ldr	w8, [x0, #0x10c]
00000000002a91ac	cmp	w8, #0x2
00000000002a91b0	b.ne	0x2a9708
00000000002a91b4	mov	x20, x0
00000000002a91b8	ldrb	w21, [x0, #0x108]
00000000002a91bc	and	w19, w21, #0x3
00000000002a91c0	tbnz	w21, #0x3, 0x2a970c
00000000002a91c4	mov	x0, x20
00000000002a91c8	bl	__ZNK6CDBond19AreBothAtomsLabeledEv
00000000002a91cc	cmp	w21, #0x2
00000000002a91d0	ccmp	w0, #0x0, #0x4, eq
00000000002a91d4	b.eq	0x2a91e4
00000000002a91d8	mov	x0, x20
00000000002a91dc	bl	__ZNK6CDBond8IsInRingEv
00000000002a91e0	cbz	w0, 0x2a9234
00000000002a91e4	ldr	x0, [x20, #0xf0]
00000000002a91e8	add	x2, sp, #0x28
00000000002a91ec	add	x3, sp, #0x20
00000000002a91f0	add	x4, sp, #0xc
00000000002a91f4	add	x5, sp, #0x8
00000000002a91f8	mov	x1, x20
00000000002a91fc	bl	__Z14FindAppendagesRK6CDAtomRK6CDBondPPS_S6_PiS7_
00000000002a9200	ldr	x0, [x20, #0xf8]
00000000002a9204	add	x2, sp, #0x10
00000000002a9208	add	x3, sp, #0x18
00000000002a920c	mov	x4, sp
00000000002a9210	add	x5, sp, #0x4
00000000002a9214	mov	x1, x20
00000000002a9218	bl	__Z14FindAppendagesRK6CDAtomRK6CDBondPPS_S6_PiS7_
00000000002a921c	ldr	x0, [x20, #0xf0]
00000000002a9220	bl	__ZN12_GLOBAL__N_18IsAlleneEPK6CDAtom
00000000002a9224	tbnz	w0, #0x0, 0x2a9234
00000000002a9228	ldr	x0, [x20, #0xf8]
00000000002a922c	bl	__ZN12_GLOBAL__N_18IsAlleneEPK6CDAtom
00000000002a9230	tbz	w0, #0x0, 0x2a923c
00000000002a9234	mov	w19, #0x2
00000000002a9238	b	0x2a970c
00000000002a923c	ldp	x10, x8, [sp, #0x20]
00000000002a9240	ldp	x11, x9, [sp, #0x10]
00000000002a9244	cbz	x8, 0x2a9478
00000000002a9248	cbz	x10, 0x2a9478
00000000002a924c	cbz	x9, 0x2a9478
00000000002a9250	cbz	x11, 0x2a9478
00000000002a9254	ldr	x0, [x20, #0xf0]
00000000002a9258	sub	x2, x29, #0x50
00000000002a925c	sub	x3, x29, #0x58
00000000002a9260	add	x4, sp, #0x54
00000000002a9264	add	x5, sp, #0x50
00000000002a9268	mov	x1, x20
00000000002a926c	bl	__Z14FindAppendagesRK6CDAtomRK6CDBondPPS_S6_PiS7_
00000000002a9270	ldr	x0, [x20, #0xf8]
00000000002a9274	add	x2, sp, #0x58
00000000002a9278	add	x3, sp, #0x60
00000000002a927c	add	x4, sp, #0x48
00000000002a9280	add	x5, sp, #0x4c
00000000002a9284	mov	x1, x20
00000000002a9288	bl	__Z14FindAppendagesRK6CDAtomRK6CDBondPPS_S6_PiS7_
00000000002a928c	ldp	x9, x8, [x29, #-0x58]
00000000002a9290	ldp	x11, x10, [sp, #0x58]
00000000002a9294	cbz	x8, 0x2a94d0
00000000002a9298	cbz	x9, 0x2a94d0
00000000002a929c	cbz	x10, 0x2a94d0
00000000002a92a0	cbz	x11, 0x2a94d0
00000000002a92a4	mov	x0, x20
00000000002a92a8	bl	__ZNK6CDBond8IsInRingEv
00000000002a92ac	cbz	w0, 0x2a938c
00000000002a92b0	mov	x0, x20
00000000002a92b4	bl	__ZNK8CDObject11GetFragmentEv
00000000002a92b8	add	x21, x0, #0x230
00000000002a92bc	ldrb	w8, [x0, #0x2e0]
00000000002a92c0	cbnz	w8, 0x2a92cc
00000000002a92c4	mov	x0, x21
00000000002a92c8	bl	__ZNK9LazyValueI10RingFinderE11RecalculateEv
00000000002a92cc	add	x8, sp, #0x30
00000000002a92d0	mov	x0, x21
00000000002a92d4	mov	x1, x20
00000000002a92d8	bl	__ZNK10RingFinder15GetRingsForBondEPK6CDBond
00000000002a92dc	mov	x0, x21
00000000002a92e0	mov	x1, x20
00000000002a92e4	bl	__ZNK10RingFinder27IsFusionBondBetweenTwoRingsEPK6CDBond
00000000002a92e8	cbz	w0, 0x2a954c
00000000002a92ec	mov	x8, #0x0
00000000002a92f0	stp	xzr, xzr, [x29, #-0x48]
00000000002a92f4	mov	w9, #0x18
00000000002a92f8	sub	x10, x29, #0x48
00000000002a92fc	ldr	x11, [sp, #0x30]
00000000002a9300	madd	x12, x8, x9, x11
00000000002a9304	ldr	x13, [x12], #0x8
00000000002a9308	cmp	x13, x12
00000000002a930c	b.eq	0x2a9364
00000000002a9310	ldr	x14, [x13, #0x20]
00000000002a9314	ldr	w14, [x14, #0x10c]
00000000002a9318	cmp	w14, #0x2
00000000002a931c	b.lo	0x2a932c
00000000002a9320	ldr	x14, [x10, x8, lsl #3]
00000000002a9324	add	x14, x14, #0x1
00000000002a9328	str	x14, [x10, x8, lsl #3]
00000000002a932c	ldr	x15, [x13, #0x8]
00000000002a9330	cbz	x15, 0x2a9344
00000000002a9334	mov	x14, x15
00000000002a9338	ldr	x15, [x15]
00000000002a933c	cbnz	x15, 0x2a9334
00000000002a9340	b	0x2a9358
00000000002a9344	ldr	x14, [x13, #0x10]
00000000002a9348	ldr	x15, [x14]
00000000002a934c	cmp	x15, x13
00000000002a9350	mov	x13, x14
00000000002a9354	b.ne	0x2a9344
00000000002a9358	mov	x13, x14
00000000002a935c	cmp	x14, x12
00000000002a9360	b.ne	0x2a9310
00000000002a9364	add	x8, x8, #0x1
00000000002a9368	cmp	x8, #0x2
00000000002a936c	b.ne	0x2a9300
00000000002a9370	ldp	x21, x22, [x29, #-0x48]
00000000002a9374	cmp	x21, x22
00000000002a9378	b.ne	0x2a95c0
00000000002a937c	add	x8, sp, #0x30
00000000002a9380	stur	x8, [x29, #-0x48]
00000000002a9384	sub	x0, x29, #0x48
00000000002a9388	bl	__ZNSt3__16vectorINS_3setIPK6CDBondNS_4lessIS4_EENS_9allocatorIS4_EEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
00000000002a938c	ldur	x0, [x29, #-0x50]
00000000002a9390	bl	__ZN12_GLOBAL__N_114NumDoubleBondsEPK6CDAtom
00000000002a9394	mov	x19, x0
00000000002a9398	ldr	x0, [sp, #0x60]
00000000002a939c	bl	__ZN12_GLOBAL__N_114NumDoubleBondsEPK6CDAtom
00000000002a93a0	add	w20, w0, w19
00000000002a93a4	ldur	x0, [x29, #-0x58]
00000000002a93a8	bl	__ZN12_GLOBAL__N_114NumDoubleBondsEPK6CDAtom
00000000002a93ac	mov	x19, x0
00000000002a93b0	ldr	x0, [sp, #0x58]
00000000002a93b4	bl	__ZN12_GLOBAL__N_114NumDoubleBondsEPK6CDAtom
00000000002a93b8	add	w8, w0, w19
00000000002a93bc	cmp	w20, w8
00000000002a93c0	b.lt	0x2a94c8
00000000002a93c4	ldur	x0, [x29, #-0x50]
00000000002a93c8	bl	__ZN12_GLOBAL__N_114NumDoubleBondsEPK6CDAtom
00000000002a93cc	mov	x19, x0
00000000002a93d0	ldr	x0, [sp, #0x60]
00000000002a93d4	bl	__ZN12_GLOBAL__N_114NumDoubleBondsEPK6CDAtom
00000000002a93d8	add	w20, w0, w19
00000000002a93dc	ldur	x0, [x29, #-0x58]
00000000002a93e0	bl	__ZN12_GLOBAL__N_114NumDoubleBondsEPK6CDAtom
00000000002a93e4	mov	x19, x0
00000000002a93e8	ldr	x0, [sp, #0x58]
00000000002a93ec	bl	__ZN12_GLOBAL__N_114NumDoubleBondsEPK6CDAtom
00000000002a93f0	add	w8, w0, w19
00000000002a93f4	cmp	w20, w8
00000000002a93f8	b.gt	0x2a9708
00000000002a93fc	ldur	x0, [x29, #-0x50]
00000000002a9400	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a9404	ldp	x9, x8, [x0]
00000000002a9408	sub	x19, x8, x9
00000000002a940c	ldr	x0, [sp, #0x60]
00000000002a9410	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a9414	ldp	x9, x8, [x0]
00000000002a9418	sub	x8, x8, x9
00000000002a941c	asr	x8, x8, #3
00000000002a9420	add	x19, x8, x19, asr #3
00000000002a9424	ldur	x0, [x29, #-0x58]
00000000002a9428	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a942c	ldp	x9, x8, [x0]
00000000002a9430	sub	x20, x8, x9
00000000002a9434	ldr	x0, [sp, #0x58]
00000000002a9438	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a943c	ldp	x9, x8, [x0]
00000000002a9440	sub	x8, x8, x9
00000000002a9444	asr	x8, x8, #3
00000000002a9448	add	x8, x8, x20, asr #3
00000000002a944c	cmp	x19, x8
00000000002a9450	b.lo	0x2a94c8
00000000002a9454	ldur	x0, [x29, #-0x50]
00000000002a9458	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a945c	ldr	x0, [sp, #0x60]
00000000002a9460	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a9464	ldur	x0, [x29, #-0x58]
00000000002a9468	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a946c	ldr	x0, [sp, #0x58]
00000000002a9470	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a9474	b	0x2a9708
00000000002a9478	cmp	x11, #0x0
00000000002a947c	cset	w13, eq
00000000002a9480	cmp	x9, #0x0
00000000002a9484	cset	w12, eq
00000000002a9488	cmp	x10, #0x0
00000000002a948c	cset	w15, eq
00000000002a9490	cmp	x8, #0x0
00000000002a9494	cset	w14, eq
00000000002a9498	cmp	w14, w15
00000000002a949c	b.ne	0x2a94c0
00000000002a94a0	eor	w13, w12, w13
00000000002a94a4	cbnz	w13, 0x2a94c0
00000000002a94a8	orr	w12, w14, w12
00000000002a94ac	cbz	w12, 0x2a94c0
00000000002a94b0	ldrb	w12, [x20, #0x108]
00000000002a94b4	mov	w13, #0x14
00000000002a94b8	tst	w12, w13
00000000002a94bc	b.eq	0x2a9234
00000000002a94c0	cbz	x10, 0x2a953c
00000000002a94c4	cbz	x11, 0x2a953c
00000000002a94c8	mov	w19, #0x1
00000000002a94cc	b	0x2a970c
00000000002a94d0	cmp	x11, #0x0
00000000002a94d4	cset	w11, eq
00000000002a94d8	cmp	x10, #0x0
00000000002a94dc	cset	w10, eq
00000000002a94e0	cmp	x9, #0x0
00000000002a94e4	cset	w9, eq
00000000002a94e8	cmp	x8, #0x0
00000000002a94ec	cset	w8, eq
00000000002a94f0	cmp	w8, w9
00000000002a94f4	b.ne	0x2a9508
00000000002a94f8	eor	w9, w10, w11
00000000002a94fc	cbnz	w9, 0x2a9508
00000000002a9500	orr	w8, w8, w10
00000000002a9504	tbnz	w8, #0x0, 0x2a970c
00000000002a9508	mov	x0, x20
00000000002a950c	bl	__ZNK6CDBond19AreBothAtomsLabeledEv
00000000002a9510	tbnz	w0, #0x0, 0x2a970c
00000000002a9514	ldur	x8, [x29, #-0x58]
00000000002a9518	cbz	x8, 0x2a9524
00000000002a951c	ldr	x8, [sp, #0x58]
00000000002a9520	cbnz	x8, 0x2a94c8
00000000002a9524	ldur	x8, [x29, #-0x50]
00000000002a9528	ldr	x9, [sp, #0x60]
00000000002a952c	orr	x8, x8, x9
00000000002a9530	cmp	x8, #0x0
00000000002a9534	cset	w20, eq
00000000002a9538	b	0x2a9700
00000000002a953c	orr	x8, x8, x9
00000000002a9540	cmp	x8, #0x0
00000000002a9544	cset	w19, eq
00000000002a9548	b	0x2a970c
00000000002a954c	ldr	x0, [x20, #0xf0]
00000000002a9550	ldur	x1, [x29, #-0x50]
00000000002a9554	mov	w2, #-0x1
00000000002a9558	mov	w3, #-0x1
00000000002a955c	bl	__Z11BondBetweenPK6CDAtomS1_aa
00000000002a9560	mov	x21, x0
00000000002a9564	ldr	x0, [x20, #0xf8]
; ... (truncated 135 instructions)
```

### `CDBond::CDBond(Page const*)`

- **符号原名**：`__ZN6CDBondC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：343 行

```asm
00000000002a3760	sub	sp, sp, #0x90
00000000002a3764	stp	x28, x27, [sp, #0x30]
00000000002a3768	stp	x26, x25, [sp, #0x40]
00000000002a376c	stp	x24, x23, [sp, #0x50]
00000000002a3770	stp	x22, x21, [sp, #0x60]
00000000002a3774	stp	x20, x19, [sp, #0x70]
00000000002a3778	stp	x29, x30, [sp, #0x80]
00000000002a377c	add	x29, sp, #0x80
00000000002a3780	mov	x19, x0
00000000002a3784	adrp	x8, 983 ; 0x67a000
00000000002a3788	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002a378c	ldr	x8, [x8]
00000000002a3790	str	x8, [sp, #0x28]
00000000002a3794	bl	__ZN8CDObjectC2EP4Page
00000000002a3798	adrp	x8, 1013 ; 0x698000
00000000002a379c	add	x8, x8, #0x508
00000000002a37a0	str	x8, [x0]
00000000002a37a4	stp	xzr, xzr, [x0, #0xf0]
00000000002a37a8	movi.2d	v0, #0xffffffffffffffff
00000000002a37ac	str	d0, [x0, #0x100]
00000000002a37b0	mov	w8, #0x1
00000000002a37b4	strb	w8, [x0, #0x108]
00000000002a37b8	str	w8, [x0, #0x10c]
00000000002a37bc	add	x20, x0, #0x130
00000000002a37c0	add	x8, x0, #0x138
00000000002a37c4	stp	xzr, xzr, [x0, #0x138]
00000000002a37c8	stp	xzr, xzr, [x0, #0x118]
00000000002a37cc	str	xzr, [x0, #0x110]
00000000002a37d0	strb	wzr, [x0, #0x128]
00000000002a37d4	str	x8, [x0, #0x130]
00000000002a37d8	strb	wzr, [x0, #0x148]
00000000002a37dc	add	x0, x0, #0x150
00000000002a37e0	str	xzr, [x19, #0x168]
00000000002a37e4	add	x8, x19, #0x190
00000000002a37e8	str	xzr, [x19, #0x1c8]
00000000002a37ec	add	x9, x19, #0x1f0
00000000002a37f0	str	xzr, [x19, #0x228]
00000000002a37f4	str	xzr, [x19, #0x288]
00000000002a37f8	str	xzr, [x19, #0x2d8]
00000000002a37fc	add	x10, x19, #0x300
00000000002a3800	str	xzr, [x19, #0x328]
00000000002a3804	add	x11, x19, #0x350
00000000002a3808	str	xzr, [x19, #0x388]
00000000002a380c	str	xzr, [x19, #0x3f0]
00000000002a3810	str	xzr, [x19, #0x410]
00000000002a3814	strh	wzr, [x19, #0x418]
00000000002a3818	str	xzr, [x19, #0x438]
00000000002a381c	str	xzr, [x19, #0x490]
00000000002a3820	str	xzr, [x19, #0x4b0]
00000000002a3824	strb	wzr, [x19, #0x1a8]
00000000002a3828	movi.2d	v0, #0000000000000000
00000000002a382c	stur	q0, [x20, #0x68]
00000000002a3830	stur	q0, [x20, #0x58]
00000000002a3834	strb	wzr, [x19, #0x208]
00000000002a3838	stur	q0, [x8, #0x68]
00000000002a383c	stur	q0, [x8, #0x58]
00000000002a3840	strb	wzr, [x19, #0x268]
00000000002a3844	stur	q0, [x9, #0x68]
00000000002a3848	stur	q0, [x9, #0x58]
00000000002a384c	str	xzr, [x19, #0x2b0]
00000000002a3850	str	xzr, [x19, #0x2a8]
00000000002a3854	strb	wzr, [x19, #0x2b8]
00000000002a3858	str	xzr, [x19, #0x300]
00000000002a385c	strb	wzr, [x19, #0x308]
00000000002a3860	str	xzr, [x19, #0x2f8]
00000000002a3864	strb	wzr, [x19, #0x368]
00000000002a3868	stur	q0, [x10, #0x58]
00000000002a386c	stur	q0, [x10, #0x48]
00000000002a3870	stur	q0, [x11, #0x71]
00000000002a3874	stur	q0, [x11, #0x68]
00000000002a3878	stur	q0, [x11, #0x58]
00000000002a387c	str	xzr, [x19, #0x468]
00000000002a3880	str	xzr, [x19, #0x458]
00000000002a3884	str	xzr, [x19, #0x460]
00000000002a3888	strb	wzr, [x19, #0x470]
00000000002a388c	adrp	x8, 1013 ; 0x698000
00000000002a3890	add	x8, x8, #0x9b8
00000000002a3894	stp	x8, x19, [sp, #0x8]
00000000002a3898	add	x21, sp, #0x8
00000000002a389c	str	x21, [sp, #0x20]
00000000002a38a0	add	x1, sp, #0x8
00000000002a38a4	bl	__ZNSt3__18functionIF11CDObjectSetI6CDBondEvEEaSERKS5_
00000000002a38a8	strb	wzr, [x19, #0x148]
00000000002a38ac	ldr	x0, [sp, #0x20]
00000000002a38b0	cmp	x0, x21
00000000002a38b4	b.eq	0x2a38c4
00000000002a38b8	cbz	x0, 0x2a38d8
00000000002a38bc	mov	w8, #0x5
00000000002a38c0	b	0x2a38cc
00000000002a38c4	mov	w8, #0x4
00000000002a38c8	add	x0, sp, #0x8
00000000002a38cc	ldr	x9, [x0]
00000000002a38d0	ldr	x8, [x9, x8, lsl #3]
00000000002a38d4	blr	x8
00000000002a38d8	adrp	x8, 1013 ; 0x698000
00000000002a38dc	add	x8, x8, #0xa48
00000000002a38e0	stp	x8, x19, [sp, #0x8]
00000000002a38e4	add	x21, sp, #0x8
00000000002a38e8	str	x21, [sp, #0x20]
00000000002a38ec	add	x0, x19, #0x1b0
00000000002a38f0	add	x1, sp, #0x8
00000000002a38f4	bl	__ZNSt3__18functionIFN2cs15PointTemplate3DIdEEvEEaSERKS5_
00000000002a38f8	strb	wzr, [x19, #0x1a8]
00000000002a38fc	ldr	x0, [sp, #0x20]
00000000002a3900	cmp	x0, x21
00000000002a3904	b.eq	0x2a3914
00000000002a3908	cbz	x0, 0x2a3928
00000000002a390c	mov	w8, #0x5
00000000002a3910	b	0x2a391c
00000000002a3914	mov	w8, #0x4
00000000002a3918	add	x0, sp, #0x8
00000000002a391c	ldr	x9, [x0]
00000000002a3920	ldr	x8, [x9, x8, lsl #3]
00000000002a3924	blr	x8
00000000002a3928	adrp	x8, 1013 ; 0x698000
00000000002a392c	add	x8, x8, #0xad8
00000000002a3930	stp	x8, x19, [sp, #0x8]
00000000002a3934	add	x21, sp, #0x8
00000000002a3938	str	x21, [sp, #0x20]
00000000002a393c	add	x0, x19, #0x210
00000000002a3940	add	x1, sp, #0x8
00000000002a3944	bl	__ZNSt3__18functionIFN2cs15PointTemplate3DIdEEvEEaSERKS5_
00000000002a3948	strb	wzr, [x19, #0x208]
00000000002a394c	ldr	x0, [sp, #0x20]
00000000002a3950	cmp	x0, x21
00000000002a3954	b.eq	0x2a3964
00000000002a3958	cbz	x0, 0x2a3978
00000000002a395c	mov	w8, #0x5
00000000002a3960	b	0x2a396c
00000000002a3964	mov	w8, #0x4
00000000002a3968	add	x0, sp, #0x8
00000000002a396c	ldr	x9, [x0]
00000000002a3970	ldr	x8, [x9, x8, lsl #3]
00000000002a3974	blr	x8
00000000002a3978	adrp	x8, 1013 ; 0x698000
00000000002a397c	add	x8, x8, #0xb58
00000000002a3980	stp	x8, x19, [sp, #0x8]
00000000002a3984	add	x21, sp, #0x8
00000000002a3988	str	x21, [sp, #0x20]
00000000002a398c	add	x0, x19, #0x270
00000000002a3990	add	x1, sp, #0x8
00000000002a3994	bl	__ZNSt3__18functionIFN2cs15PointTemplate3DIdEEvEEaSERKS5_
00000000002a3998	strb	wzr, [x19, #0x268]
00000000002a399c	ldr	x0, [sp, #0x20]
00000000002a39a0	cmp	x0, x21
00000000002a39a4	b.eq	0x2a39b4
00000000002a39a8	cbz	x0, 0x2a39c8
00000000002a39ac	mov	w8, #0x5
00000000002a39b0	b	0x2a39bc
00000000002a39b4	mov	w8, #0x4
00000000002a39b8	add	x0, sp, #0x8
00000000002a39bc	ldr	x9, [x0]
00000000002a39c0	ldr	x8, [x9, x8, lsl #3]
00000000002a39c4	blr	x8
00000000002a39c8	adrp	x8, 1013 ; 0x698000
00000000002a39cc	add	x8, x8, #0xbd8
00000000002a39d0	stp	x8, x19, [sp, #0x8]
00000000002a39d4	add	x21, sp, #0x8
00000000002a39d8	str	x21, [sp, #0x20]
00000000002a39dc	add	x0, x19, #0x2c0
00000000002a39e0	add	x1, sp, #0x8
00000000002a39e4	bl	__ZNSt3__18functionIFdvEEaSERKS2_
00000000002a39e8	strb	wzr, [x19, #0x2b8]
00000000002a39ec	ldr	x0, [sp, #0x20]
00000000002a39f0	cmp	x0, x21
00000000002a39f4	b.eq	0x2a3a04
00000000002a39f8	cbz	x0, 0x2a3a18
00000000002a39fc	mov	w8, #0x5
00000000002a3a00	b	0x2a3a0c
00000000002a3a04	mov	w8, #0x4
00000000002a3a08	add	x0, sp, #0x8
00000000002a3a0c	ldr	x9, [x0]
00000000002a3a10	ldr	x8, [x9, x8, lsl #3]
00000000002a3a14	blr	x8
00000000002a3a18	adrp	x8, 1013 ; 0x698000
00000000002a3a1c	add	x8, x8, #0xc58
00000000002a3a20	stp	x8, x19, [sp, #0x8]
00000000002a3a24	add	x21, sp, #0x8
00000000002a3a28	str	x21, [sp, #0x20]
00000000002a3a2c	add	x0, x19, #0x310
00000000002a3a30	add	x1, sp, #0x8
00000000002a3a34	bl	__ZNSt3__18functionIFdvEEaSERKS2_
00000000002a3a38	strb	wzr, [x19, #0x308]
00000000002a3a3c	ldr	x0, [sp, #0x20]
00000000002a3a40	cmp	x0, x21
00000000002a3a44	b.eq	0x2a3a54
00000000002a3a48	cbz	x0, 0x2a3a68
00000000002a3a4c	mov	w8, #0x5
00000000002a3a50	b	0x2a3a5c
00000000002a3a54	mov	w8, #0x4
00000000002a3a58	add	x0, sp, #0x8
00000000002a3a5c	ldr	x9, [x0]
00000000002a3a60	ldr	x8, [x9, x8, lsl #3]
00000000002a3a64	blr	x8
00000000002a3a68	adrp	x8, 1013 ; 0x698000
00000000002a3a6c	add	x8, x8, #0xcd8
00000000002a3a70	stp	x8, x19, [sp, #0x8]
00000000002a3a74	add	x21, sp, #0x8
00000000002a3a78	str	x21, [sp, #0x20]
00000000002a3a7c	add	x0, x19, #0x370
00000000002a3a80	add	x1, sp, #0x8
00000000002a3a84	bl	__ZNSt3__18functionIFNS_6vectorI8BondPartNS_9allocatorIS2_EEEEvEEaSERKS7_
00000000002a3a88	strb	wzr, [x19, #0x368]
00000000002a3a8c	ldr	x0, [sp, #0x20]
00000000002a3a90	cmp	x0, x21
00000000002a3a94	b.eq	0x2a3aa4
00000000002a3a98	cbz	x0, 0x2a3ab8
00000000002a3a9c	mov	w8, #0x5
00000000002a3aa0	b	0x2a3aac
00000000002a3aa4	mov	w8, #0x4
00000000002a3aa8	add	x0, sp, #0x8
00000000002a3aac	ldr	x9, [x0]
00000000002a3ab0	ldr	x8, [x9, x8, lsl #3]
00000000002a3ab4	blr	x8
00000000002a3ab8	adrp	x8, 1013 ; 0x698000
00000000002a3abc	add	x8, x8, #0xd68
00000000002a3ac0	stp	x8, x19, [sp, #0x8]
00000000002a3ac4	add	x21, sp, #0x8
00000000002a3ac8	str	x21, [sp, #0x20]
00000000002a3acc	add	x0, x19, #0x3d8
00000000002a3ad0	add	x1, sp, #0x8
00000000002a3ad4	bl	__ZNSt3__18functionIFN2cs12RectTemplateIdEEvEEaSERKS5_
00000000002a3ad8	strb	wzr, [x19, #0x3d0]
00000000002a3adc	ldr	x0, [sp, #0x20]
00000000002a3ae0	cmp	x0, x21
00000000002a3ae4	b.eq	0x2a3af4
00000000002a3ae8	cbz	x0, 0x2a3b08
00000000002a3aec	mov	w8, #0x5
00000000002a3af0	b	0x2a3afc
00000000002a3af4	mov	w8, #0x4
00000000002a3af8	add	x0, sp, #0x8
00000000002a3afc	ldr	x9, [x0]
00000000002a3b00	ldr	x8, [x9, x8, lsl #3]
00000000002a3b04	blr	x8
00000000002a3b08	adrp	x8, 1013 ; 0x698000
00000000002a3b0c	add	x8, x8, #0xdf8
00000000002a3b10	stp	x8, x19, [sp, #0x8]
00000000002a3b14	add	x21, sp, #0x8
00000000002a3b18	str	x21, [sp, #0x20]
00000000002a3b1c	add	x0, x19, #0x420
00000000002a3b20	add	x1, sp, #0x8
00000000002a3b24	bl	__ZNSt3__18functionIFhvEEaSERKS2_
00000000002a3b28	strb	wzr, [x19, #0x419]
00000000002a3b2c	ldr	x0, [sp, #0x20]
00000000002a3b30	cmp	x0, x21
00000000002a3b34	b.eq	0x2a3b44
00000000002a3b38	cbz	x0, 0x2a3b58
00000000002a3b3c	mov	w8, #0x5
00000000002a3b40	b	0x2a3b4c
00000000002a3b44	mov	w8, #0x4
; ... (truncated 93 instructions)
```

### `CDBond::DrawBondPoly(CwPortBase&) const`

- **符号原名**：`__ZNK6CDBond12DrawBondPolyER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：326 行

```asm
00000000002aa928	stp	d13, d12, [sp, #-0x90]!
00000000002aa92c	stp	d11, d10, [sp, #0x10]
00000000002aa930	stp	d9, d8, [sp, #0x20]
00000000002aa934	stp	x28, x27, [sp, #0x30]
00000000002aa938	stp	x26, x25, [sp, #0x40]
00000000002aa93c	stp	x24, x23, [sp, #0x50]
00000000002aa940	stp	x22, x21, [sp, #0x60]
00000000002aa944	stp	x20, x19, [sp, #0x70]
00000000002aa948	stp	x29, x30, [sp, #0x80]
00000000002aa94c	add	x29, sp, #0x80
00000000002aa950	sub	sp, sp, #0x230
00000000002aa954	mov	x19, x1
00000000002aa958	mov	x20, x0
00000000002aa95c	add	x21, x0, #0x350
00000000002aa960	ldrb	w8, [x0, #0x368]
00000000002aa964	cbnz	w8, 0x2aa970
00000000002aa968	mov	x0, x21
00000000002aa96c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002aa970	ldr	x8, [x20, #0x350]
00000000002aa974	ldr	x9, [x20, #0x358]
00000000002aa978	cmp	x8, x9
00000000002aa97c	b.eq	0x2aadb8
00000000002aa980	mov	x0, x20
00000000002aa984	bl	__ZNK8CDObject8GetScaleEv
00000000002aa988	ldr	d0, [x0, #0x8]
00000000002aa98c	fmov	d12, #3.00000000
00000000002aa990	fmul	d0, d0, d12
00000000002aa994	fmov	d13, #0.50000000
00000000002aa998	fmul	d0, d0, d13
00000000002aa99c	stur	d0, [x29, #-0x88]
00000000002aa9a0	mov	x0, x20
00000000002aa9a4	bl	__ZNK8CDObject8GetScaleEv
00000000002aa9a8	ldr	d0, [x0, #0x8]
00000000002aa9ac	sub	x1, x29, #0x88
00000000002aa9b0	mov	x0, x19
00000000002aa9b4	bl	__Z13SetAsUnscaledR10CwPortBaseRdd
00000000002aa9b8	ldrb	w8, [x20, #0x368]
00000000002aa9bc	cbnz	w8, 0x2aa9c8
00000000002aa9c0	mov	x0, x21
00000000002aa9c4	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002aa9c8	ldr	x24, [x20, #0x350]
00000000002aa9cc	add	x22, x20, #0x98
00000000002aa9d0	adrp	x8, 1013 ; 0x69f000
00000000002aa9d4	add	x8, x8, #0xdc8
00000000002aa9d8	add	x25, x8, #0x10
00000000002aa9dc	mov	x26, #-0x5555555555555556
00000000002aa9e0	movk	x26, #0xaaab
00000000002aa9e4	ldrb	w8, [x20, #0x368]
00000000002aa9e8	cbnz	w8, 0x2aa9f4
00000000002aa9ec	mov	x0, x21
00000000002aa9f0	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002aa9f4	ldr	x8, [x20, #0x358]
00000000002aa9f8	cmp	x24, x8
00000000002aa9fc	b.eq	0x2aadb8
00000000002aaa00	ldr	w8, [x20, #0x10c]
00000000002aaa04	cmp	w8, #0x1
00000000002aaa08	b.ne	0x2aaa54
00000000002aaa0c	ldrb	w8, [x20, #0x368]
00000000002aaa10	cbnz	w8, 0x2aaa1c
00000000002aaa14	mov	x0, x21
00000000002aaa18	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002aaa1c	ldr	x9, [x20, #0x350]
00000000002aaa20	ldrb	w8, [x20, #0x108]
00000000002aaa24	cmp	x24, x9
00000000002aaa28	b.ne	0x2aaa38
00000000002aaa2c	and	w9, w8, #0xfe
00000000002aaa30	cmp	w9, #0xc
00000000002aaa34	b.eq	0x2aaae8
00000000002aaa38	sub	w9, w8, #0x7
00000000002aaa3c	cmp	w9, #0x5
00000000002aaa40	b.lo	0x2aaae8
00000000002aaa44	cmp	w8, #0x13
00000000002aaa48	b.eq	0x2aaae8
00000000002aaa4c	ldrb	w8, [x20, #0x128]
00000000002aaa50	cbnz	w8, 0x2aaae8
00000000002aaa54	ldr	w8, [x19, #0x84]
00000000002aaa58	cmp	w8, #0x2
00000000002aaa5c	b.ne	0x2aaae8
00000000002aaa60	add	x0, sp, #0x68
00000000002aaa64	mov	x1, x19
00000000002aaa68	bl	__ZN15PenStateRestoreC1EP10CwPortBase
00000000002aaa6c	ldp	d1, d2, [x24]
00000000002aaa70	ldp	d3, d4, [x24, #0x18]
00000000002aaa74	ldr	d0, [x24, #0x30]
00000000002aaa78	fsub	d1, d1, d3
00000000002aaa7c	fsub	d2, d2, d4
00000000002aaa80	mov	x0, x19
00000000002aaa84	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000002aaa88	ldp	d8, d9, [x24]
00000000002aaa8c	ldp	d0, d1, [x24, #0x18]
00000000002aaa90	ldr	x8, [x19]
00000000002aaa94	ldr	x8, [x8, #0x258]
00000000002aaa98	mov	x0, x19
00000000002aaa9c	blr	x8
00000000002aaaa0	ldr	x8, [x19]
00000000002aaaa4	ldr	x8, [x8, #0x138]
00000000002aaaa8	mov	x0, x19
00000000002aaaac	mov	w1, #0x1
00000000002aaab0	blr	x8
00000000002aaab4	ldr	x8, [x19]
00000000002aaab8	ldr	x8, [x8, #0x268]
00000000002aaabc	mov	x0, x19
00000000002aaac0	fmov	d0, d8
00000000002aaac4	fmov	d1, d9
00000000002aaac8	blr	x8
00000000002aaacc	ldrb	w8, [x20, #0x368]
00000000002aaad0	cbnz	w8, 0x2aaadc
00000000002aaad4	mov	x0, x21
00000000002aaad8	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002aaadc	add	x0, sp, #0x68
00000000002aaae0	bl	__ZN15PenStateRestoreD1Ev
00000000002aaae4	b	0x2aadb0
00000000002aaae8	ldrb	w8, [x24, #0x38]
00000000002aaaec	cbz	w8, 0x2aab9c
00000000002aaaf0	add	x0, sp, #0x50
00000000002aaaf4	mov	x1, x20
00000000002aaaf8	bl	__ZN12UndoDisablerC1EPK8CDObject
00000000002aaafc	ldr	x1, [x20, #0x70]
00000000002aab00	add	x0, sp, #0x68
00000000002aab04	bl	__ZN8CDSplineC1EPK4Page
00000000002aab08	add	x0, sp, #0x68
00000000002aab0c	mov	x1, x22
00000000002aab10	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000002aab14	add	x1, x24, #0x40
00000000002aab18	add	x0, sp, #0x68
00000000002aab1c	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000002aab20	ldrb	w8, [x20, #0x128]
00000000002aab24	cbz	w8, 0x2aab40
00000000002aab28	ldp	x9, x8, [x24, #0x40]
00000000002aab2c	sub	x8, x8, x9
00000000002aab30	asr	x8, x8, #3
00000000002aab34	mul	x8, x8, x26
00000000002aab38	cmp	x8, #0x5
00000000002aab3c	cset	w8, hi
00000000002aab40	strb	w8, [sp, #0x209]
00000000002aab44	mov	x0, x20
00000000002aab48	bl	__ZNK8CDObject14HasPerspectiveEv
00000000002aab4c	mov	x1, x0
00000000002aab50	add	x0, sp, #0x68
00000000002aab54	bl	__ZN8CDObject14SetPerspectiveEb
00000000002aab58	add	x0, sp, #0x68
00000000002aab5c	mov	x1, x19
00000000002aab60	bl	__ZNK8CDSpline11DrawGraphicER10CwPortBase
00000000002aab64	str	x25, [sp, #0x68]
00000000002aab68	ldr	x0, [sp, #0x1e8]
00000000002aab6c	cbz	x0, 0x2aab78
00000000002aab70	str	x0, [sp, #0x1f0]
00000000002aab74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002aab78	ldr	x0, [sp, #0x1b0]
00000000002aab7c	cbz	x0, 0x2aab88
00000000002aab80	str	x0, [sp, #0x1b8]
00000000002aab84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002aab88	add	x0, sp, #0x68
00000000002aab8c	bl	__ZN8CDObjectD2Ev
00000000002aab90	add	x0, sp, #0x50
00000000002aab94	bl	__ZN12UndoDisablerD1Ev
00000000002aab98	b	0x2aadb0
00000000002aab9c	ldr	q0, [x24]
00000000002aaba0	str	q0, [sp, #0x50]
00000000002aaba4	ldr	d0, [x24, #0x10]
00000000002aaba8	str	d0, [sp, #0x60]
00000000002aabac	ldur	q0, [x24, #0x18]
00000000002aabb0	str	q0, [sp, #0x30]
00000000002aabb4	ldr	d0, [x24, #0x28]
00000000002aabb8	str	d0, [sp, #0x40]
00000000002aabbc	mov	x0, x20
00000000002aabc0	bl	__ZNK8CDObject8GetScaleEv
00000000002aabc4	mov	x1, x0
00000000002aabc8	add	x2, x24, #0x40
00000000002aabcc	add	x0, sp, #0x68
00000000002aabd0	bl	__ZN6CwPolyC1EPK8DocScaleRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS3_9allocatorIS7_EEEE
00000000002aabd4	ldr	x1, [x24, #0x40]
00000000002aabd8	add	x0, sp, #0x68
00000000002aabdc	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
00000000002aabe0	ldr	w9, [x20, #0x10c]
00000000002aabe4	ldrb	w8, [x20, #0x108]
00000000002aabe8	cmp	w9, #0x1
00000000002aabec	b.ne	0x2aac24
00000000002aabf0	and	w9, w8, #0xfe
00000000002aabf4	cmp	w9, #0xa
00000000002aabf8	b.ne	0x2aac24
00000000002aabfc	mov	x0, x20
00000000002aac00	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002aac04	fmov	d1, #1.00000000
00000000002aac08	movi	d2, #0000000000000000
00000000002aac0c	mov	x0, x19
00000000002aac10	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000002aac14	add	x1, sp, #0x68
00000000002aac18	mov	x0, x19
00000000002aac1c	bl	__ZN10CwPortBase9FramePolyERK6CwPoly
00000000002aac20	b	0x2aada0
00000000002aac24	cmp	w8, #0x13
00000000002aac28	b.ne	0x2aac78
00000000002aac2c	ldr	x8, [x19]
00000000002aac30	ldr	x8, [x8, #0x138]
00000000002aac34	mov	x0, x19
00000000002aac38	mov	w1, #0x1
00000000002aac3c	blr	x8
00000000002aac40	mov	x0, x20
00000000002aac44	bl	__ZNK8CDObject8GetScaleEv
00000000002aac48	mov	x23, x0
00000000002aac4c	ldr	d8, [x24, #0x30]
00000000002aac50	mov	x0, x20
00000000002aac54	bl	__ZNK8CDObject18GetPropHashSpacingEv
00000000002aac58	fmul	d1, d0, d13
00000000002aac5c	add	x2, sp, #0x50
00000000002aac60	add	x3, sp, #0x30
00000000002aac64	mov	x0, x23
00000000002aac68	mov	x1, x19
00000000002aac6c	fmov	d0, d8
00000000002aac70	bl	__Z12DrawPolyDashP8DocScaleR10CwPortBaseRKN2cs15PointTemplate3DIdEES7_dd
00000000002aac74	b	0x2aada0
00000000002aac78	mov	x0, x20
00000000002aac7c	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002aac80	ldp	d1, d2, [sp, #0x50]
00000000002aac84	ldp	d3, d4, [sp, #0x30]
00000000002aac88	fsub	d1, d1, d3
00000000002aac8c	fsub	d2, d2, d4
00000000002aac90	mov	x0, x19
00000000002aac94	bl	__Z9MyPenSizeR10CwPortBaseddd
00000000002aac98	ldr	x8, [x19]
00000000002aac9c	ldr	x8, [x8, #0x380]
00000000002aaca0	mov	x0, x19
00000000002aaca4	blr	x8
00000000002aaca8	tbz	w0, #0x0, 0x2aad64
00000000002aacac	ldr	d0, [sp, #0x50]
00000000002aacb0	ldr	d1, [sp, #0x30]
00000000002aacb4	fcmp	d0, d1
00000000002aacb8	b.ne	0x2aacdc
00000000002aacbc	ldr	d0, [sp, #0x58]
00000000002aacc0	ldr	d1, [sp, #0x38]
00000000002aacc4	fcmp	d0, d1
00000000002aacc8	b.ne	0x2aacdc
00000000002aaccc	ldr	d0, [sp, #0x60]
00000000002aacd0	ldr	d1, [sp, #0x40]
00000000002aacd4	fcmp	d0, d1
00000000002aacd8	b.eq	0x2aad94
00000000002aacdc	ldr	x8, [x19]
00000000002aace0	ldr	x8, [x8, #0x38]
00000000002aace4	mov	x0, x19
00000000002aace8	mov	w1, #0x1
00000000002aacec	blr	x8
00000000002aacf0	stp	xzr, xzr, [sp, #0x18]
00000000002aacf4	str	xzr, [sp, #0x28]
00000000002aacf8	stp	xzr, xzr, [sp]
00000000002aacfc	str	xzr, [sp, #0x10]
00000000002aad00	ldp	d8, d9, [sp, #0x50]
00000000002aad04	ldp	d10, d11, [sp, #0x30]
00000000002aad08	mov	x0, x20
00000000002aad0c	bl	__ZNK8CDObject8GetScaleEv
; ... (truncated 76 instructions)
```

### `CDBond::CalculateBondNormal() const`

- **符号原名**：`__ZNK6CDBond19CalculateBondNormalEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：316 行

```asm
00000000002a8c44	sub	sp, sp, #0xf0
00000000002a8c48	stp	d11, d10, [sp, #0x80]
00000000002a8c4c	stp	d9, d8, [sp, #0x90]
00000000002a8c50	stp	x26, x25, [sp, #0xa0]
00000000002a8c54	stp	x24, x23, [sp, #0xb0]
00000000002a8c58	stp	x22, x21, [sp, #0xc0]
00000000002a8c5c	stp	x20, x19, [sp, #0xd0]
00000000002a8c60	stp	x29, x30, [sp, #0xe0]
00000000002a8c64	add	x29, sp, #0xe0
00000000002a8c68	mov	x21, x0
00000000002a8c6c	mov	x19, x8
00000000002a8c70	stp	xzr, xzr, [x8]
00000000002a8c74	str	xzr, [x8, #0x10]
00000000002a8c78	add	x20, x0, #0x1f0
00000000002a8c7c	ldrb	w8, [x0, #0x208]
00000000002a8c80	cbz	w8, 0x2a8c8c
00000000002a8c84	ldr	d8, [x20]
00000000002a8c88	b	0x2a8ca8
00000000002a8c8c	mov	x0, x20
00000000002a8c90	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a8c94	ldrb	w8, [x21, #0x208]
00000000002a8c98	ldr	d8, [x21, #0x1f0]
00000000002a8c9c	cbnz	w8, 0x2a8ca8
00000000002a8ca0	mov	x0, x20
00000000002a8ca4	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a8ca8	add	x23, x21, #0x1f8
00000000002a8cac	ldr	d9, [x21, #0x1f8]
00000000002a8cb0	add	x22, x21, #0x250
00000000002a8cb4	ldrb	w8, [x21, #0x268]
00000000002a8cb8	cbz	w8, 0x2a8cc4
00000000002a8cbc	ldr	d10, [x22]
00000000002a8cc0	b	0x2a8ce0
00000000002a8cc4	mov	x0, x22
00000000002a8cc8	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a8ccc	ldrb	w8, [x21, #0x268]
00000000002a8cd0	ldr	d10, [x21, #0x250]
00000000002a8cd4	cbnz	w8, 0x2a8ce0
00000000002a8cd8	mov	x0, x22
00000000002a8cdc	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a8ce0	ldr	d3, [x23, #0x60]
00000000002a8ce4	fmov	d4, #1.00000000
00000000002a8ce8	fmov	d0, d8
00000000002a8cec	fmov	d1, d9
00000000002a8cf0	fmov	d2, d10
00000000002a8cf4	mov	x0, x19
00000000002a8cf8	bl	__Z9LineDeltadddddPN2cs15PointTemplate3DIdEE
00000000002a8cfc	ldp	d1, d0, [x19]
00000000002a8d00	fmul	d2, d0, d0
00000000002a8d04	fmadd	d3, d1, d1, d2
00000000002a8d08	ldr	d2, [x19, #0x10]
00000000002a8d0c	fmadd	d3, d2, d2, d3
00000000002a8d10	fsqrt	d3, d3
00000000002a8d14	adrp	x8, 736 ; 0x588000
00000000002a8d18	ldr	d8, [x8, #0x3a0]
00000000002a8d1c	fcmp	d3, d8
00000000002a8d20	b.le	0x2a8d38
00000000002a8d24	fdiv	d1, d1, d3
00000000002a8d28	fdiv	d0, d0, d3
00000000002a8d2c	stp	d1, d0, [x19]
00000000002a8d30	fdiv	d0, d2, d3
00000000002a8d34	str	d0, [x19, #0x10]
00000000002a8d38	ldr	w8, [x21, #0x10c]
00000000002a8d3c	cmp	w8, #0x1
00000000002a8d40	b.eq	0x2a90c0
00000000002a8d44	ldrb	w8, [x21, #0x208]
00000000002a8d48	cbnz	w8, 0x2a8d54
00000000002a8d4c	mov	x0, x20
00000000002a8d50	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a8d54	ldr	d0, [x21, #0x200]
00000000002a8d58	fabs	d0, d0
00000000002a8d5c	fmov	d1, #10.00000000
00000000002a8d60	fcmp	d0, d1
00000000002a8d64	b.gt	0x2a8d8c
00000000002a8d68	ldrb	w8, [x21, #0x268]
00000000002a8d6c	cbnz	w8, 0x2a8d78
00000000002a8d70	mov	x0, x22
00000000002a8d74	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a8d78	ldr	d0, [x21, #0x260]
00000000002a8d7c	fabs	d0, d0
00000000002a8d80	fmov	d1, #10.00000000
00000000002a8d84	fcmp	d0, d1
00000000002a8d88	b.le	0x2a90c0
00000000002a8d8c	mov	x0, x21
00000000002a8d90	bl	__ZNK6CDBond8IsInRingEv
00000000002a8d94	cbz	w0, 0x2a90c0
00000000002a8d98	add	x8, sp, #0x68
00000000002a8d9c	add	x24, x8, #0x8
00000000002a8da0	stp	xzr, xzr, [sp, #0x70]
00000000002a8da4	ldp	x8, x9, [x21, #0xf0]
00000000002a8da8	stp	x8, x24, [sp, #0x60]
00000000002a8dac	str	x9, [sp, #0x58]
00000000002a8db0	add	x0, sp, #0x68
00000000002a8db4	add	x1, sp, #0x60
00000000002a8db8	add	x2, sp, #0x60
00000000002a8dbc	bl	__ZNSt3__16__treeIPK6CDAtomNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000002a8dc0	add	x0, sp, #0x68
00000000002a8dc4	add	x1, sp, #0x58
00000000002a8dc8	add	x2, sp, #0x58
00000000002a8dcc	bl	__ZNSt3__16__treeIPK6CDAtomNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000002a8dd0	stp	xzr, xzr, [sp, #0x40]
00000000002a8dd4	str	xzr, [sp, #0x50]
00000000002a8dd8	add	x0, sp, #0x40
00000000002a8ddc	mov	x1, x20
00000000002a8de0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJRK9LazyValueIS3_EEEEvDpOT_
00000000002a8de4	ldp	x9, x8, [sp, #0x48]
00000000002a8de8	cmp	x9, x8
00000000002a8dec	b.hs	0x2a8e00
00000000002a8df0	add	x0, sp, #0x40
00000000002a8df4	mov	x1, x22
00000000002a8df8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE22__construct_one_at_endB8ue170006IJRK9LazyValueIS3_EEEEvDpOT_
00000000002a8dfc	b	0x2a8e0c
00000000002a8e00	add	x0, sp, #0x40
00000000002a8e04	mov	x1, x22
00000000002a8e08	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJRK9LazyValueIS3_EEEEvDpOT_
00000000002a8e0c	ldr	x0, [sp, #0x60]
00000000002a8e10	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a8e14	ldp	x25, x26, [x0]
00000000002a8e18	cmp	x25, x26
00000000002a8e1c	b.eq	0x2a8ee8
00000000002a8e20	ldr	x8, [x25]
00000000002a8e24	ldr	x9, [sp, #0x60]
00000000002a8e28	ldp	x10, x8, [x8, #0xf0]
00000000002a8e2c	cmp	x8, x9
00000000002a8e30	csel	x11, x10, xzr, eq
00000000002a8e34	cmp	x10, x9
00000000002a8e38	csel	x0, x8, x11, eq
00000000002a8e3c	str	x0, [sp, #0x8]
00000000002a8e40	ldr	x11, [sp, #0x70]
00000000002a8e44	cbz	x11, 0x2a8e8c
00000000002a8e48	mov	x12, x24
00000000002a8e4c	mov	x8, x11
00000000002a8e50	mov	x9, x12
00000000002a8e54	ldr	x10, [x11, #0x20]
00000000002a8e58	add	x11, x11, #0x8
00000000002a8e5c	cmp	x10, x0
00000000002a8e60	csel	x11, x11, x8, lo
00000000002a8e64	csel	x12, x12, x8, lo
00000000002a8e68	ldr	x11, [x11]
00000000002a8e6c	cbnz	x11, 0x2a8e4c
00000000002a8e70	cmp	x12, x24
00000000002a8e74	b.eq	0x2a8e8c
00000000002a8e78	cmp	x10, x0
00000000002a8e7c	csel	x8, x9, x8, lo
00000000002a8e80	ldr	x8, [x8, #0x20]
00000000002a8e84	cmp	x0, x8
00000000002a8e88	b.hs	0x2a8ee0
00000000002a8e8c	ldr	x8, [x0]
00000000002a8e90	ldr	x9, [x8, #0x1f8]
00000000002a8e94	add	x8, sp, #0x20
00000000002a8e98	blr	x9
00000000002a8e9c	ldp	x8, x9, [sp, #0x48]
00000000002a8ea0	cmp	x8, x9
00000000002a8ea4	b.hs	0x2a8ec4
00000000002a8ea8	ldr	q0, [sp, #0x20]
00000000002a8eac	str	q0, [x8]
00000000002a8eb0	ldr	d0, [sp, #0x30]
00000000002a8eb4	str	d0, [x8, #0x10]
00000000002a8eb8	add	x8, x8, #0x18
00000000002a8ebc	str	x8, [sp, #0x48]
00000000002a8ec0	b	0x2a8ed0
00000000002a8ec4	add	x0, sp, #0x40
00000000002a8ec8	add	x1, sp, #0x20
00000000002a8ecc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJS3_EEEvDpOT_
00000000002a8ed0	add	x0, sp, #0x68
00000000002a8ed4	add	x1, sp, #0x8
00000000002a8ed8	add	x2, sp, #0x8
00000000002a8edc	bl	__ZNSt3__16__treeIPK6CDAtomNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000002a8ee0	add	x25, x25, #0x8
00000000002a8ee4	b	0x2a8e18
00000000002a8ee8	ldr	x0, [sp, #0x58]
00000000002a8eec	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a8ef0	ldp	x25, x26, [x0]
00000000002a8ef4	cmp	x25, x26
00000000002a8ef8	b.eq	0x2a8fc4
00000000002a8efc	ldr	x8, [x25]
00000000002a8f00	ldr	x9, [sp, #0x58]
00000000002a8f04	ldp	x10, x8, [x8, #0xf0]
00000000002a8f08	cmp	x8, x9
00000000002a8f0c	csel	x11, x10, xzr, eq
00000000002a8f10	cmp	x10, x9
00000000002a8f14	csel	x0, x8, x11, eq
00000000002a8f18	str	x0, [sp, #0x8]
00000000002a8f1c	ldr	x11, [sp, #0x70]
00000000002a8f20	cbz	x11, 0x2a8f68
00000000002a8f24	mov	x12, x24
00000000002a8f28	mov	x8, x11
00000000002a8f2c	mov	x9, x12
00000000002a8f30	ldr	x10, [x11, #0x20]
00000000002a8f34	add	x11, x11, #0x8
00000000002a8f38	cmp	x10, x0
00000000002a8f3c	csel	x11, x11, x8, lo
00000000002a8f40	csel	x12, x12, x8, lo
00000000002a8f44	ldr	x11, [x11]
00000000002a8f48	cbnz	x11, 0x2a8f28
00000000002a8f4c	cmp	x12, x24
00000000002a8f50	b.eq	0x2a8f68
00000000002a8f54	cmp	x10, x0
00000000002a8f58	csel	x8, x9, x8, lo
00000000002a8f5c	ldr	x8, [x8, #0x20]
00000000002a8f60	cmp	x0, x8
00000000002a8f64	b.hs	0x2a8fbc
00000000002a8f68	ldr	x8, [x0]
00000000002a8f6c	ldr	x9, [x8, #0x1f8]
00000000002a8f70	add	x8, sp, #0x20
00000000002a8f74	blr	x9
00000000002a8f78	ldp	x8, x9, [sp, #0x48]
00000000002a8f7c	cmp	x8, x9
00000000002a8f80	b.hs	0x2a8fa0
00000000002a8f84	ldr	q0, [sp, #0x20]
00000000002a8f88	str	q0, [x8]
00000000002a8f8c	ldr	d0, [sp, #0x30]
00000000002a8f90	str	d0, [x8, #0x10]
00000000002a8f94	add	x8, x8, #0x18
00000000002a8f98	str	x8, [sp, #0x48]
00000000002a8f9c	b	0x2a8fac
00000000002a8fa0	add	x0, sp, #0x40
00000000002a8fa4	add	x1, sp, #0x20
00000000002a8fa8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE24__emplace_back_slow_pathIJS3_EEEvDpOT_
00000000002a8fac	add	x0, sp, #0x68
00000000002a8fb0	add	x1, sp, #0x8
00000000002a8fb4	add	x2, sp, #0x8
00000000002a8fb8	bl	__ZNSt3__16__treeIPK6CDAtomNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000002a8fbc	add	x25, x25, #0x8
00000000002a8fc0	b	0x2a8ef4
00000000002a8fc4	stp	xzr, xzr, [sp, #0x20]
00000000002a8fc8	str	xzr, [sp, #0x30]
00000000002a8fcc	stp	xzr, xzr, [sp, #0x8]
00000000002a8fd0	str	xzr, [sp, #0x18]
00000000002a8fd4	add	x0, sp, #0x40
00000000002a8fd8	add	x1, sp, #0x20
00000000002a8fdc	add	x2, sp, #0x8
00000000002a8fe0	bl	0x574294 ; symbol stub for: __ZN2cs15PlaneFromPointsERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEERS3_S9_
00000000002a8fe4	ldp	d0, d1, [sp, #0x8]
00000000002a8fe8	fmul	d1, d1, d1
00000000002a8fec	fmadd	d0, d0, d0, d1
00000000002a8ff0	ldr	d1, [sp, #0x18]
00000000002a8ff4	fmadd	d0, d1, d1, d0
00000000002a8ff8	fsqrt	d0, d0
00000000002a8ffc	fcmp	d0, d8
00000000002a9000	b.ls	0x2a90a4
00000000002a9004	ldrb	w8, [x21, #0x268]
00000000002a9008	cbnz	w8, 0x2a9014
00000000002a900c	mov	x0, x22
00000000002a9010	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a9014	ldrb	w8, [x21, #0x208]
00000000002a9018	cbnz	w8, 0x2a9024
00000000002a901c	mov	x0, x20
00000000002a9020	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a9024	ldr	d0, [x22]
00000000002a9028	ldr	d1, [x20]
; ... (truncated 66 instructions)
```

### `CDBond::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK6CDBond8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：288 行

```asm
00000000002ab818	sub	sp, sp, #0x90
00000000002ab81c	stp	x28, x27, [sp, #0x30]
00000000002ab820	stp	x26, x25, [sp, #0x40]
00000000002ab824	stp	x24, x23, [sp, #0x50]
00000000002ab828	stp	x22, x21, [sp, #0x60]
00000000002ab82c	stp	x20, x19, [sp, #0x70]
00000000002ab830	stp	x29, x30, [sp, #0x80]
00000000002ab834	add	x29, sp, #0x80
00000000002ab838	str	x2, [sp, #0x8]
00000000002ab83c	mov	x22, x1
00000000002ab840	mov	x21, x0
00000000002ab844	ldr	x8, [x0]
00000000002ab848	ldr	x8, [x8, #0xb8]
00000000002ab84c	blr	x8
00000000002ab850	mov	w0, #0x188
00000000002ab854	bl	0x5759bc ; symbol stub for: __Znwm
00000000002ab858	mov	x19, x0
00000000002ab85c	ldr	w1, [x21, #0x2c]
00000000002ab860	bl	0x574798 ; symbol stub for: __ZN7CDXBondC1Ei
00000000002ab864	ldr	w8, [x21, #0x28]
00000000002ab868	tbnz	w8, #0x1f, 0x2ab87c
00000000002ab86c	ldr	w9, [x19, #0xf0]
00000000002ab870	orr	w9, w9, #0x8
00000000002ab874	str	w9, [x19, #0xf0]
00000000002ab878	strh	w8, [x19, #0x58]
00000000002ab87c	ldr	w24, [x21, #0x10c]
00000000002ab880	ldrb	w20, [x21, #0x108]
00000000002ab884	cmp	w24, #0x1
00000000002ab888	ccmp	w20, #0x1, #0x0, eq
00000000002ab88c	b.eq	0x2ab898
00000000002ab890	mov	w8, #0x0
00000000002ab894	b	0x2ab8a0
00000000002ab898	ldr	w8, [x21, #0x124]
00000000002ab89c	mov	w20, #0x1
00000000002ab8a0	str	w8, [x19, #0x14c]
00000000002ab8a4	ldrb	w8, [x21, #0x128]
00000000002ab8a8	strb	w8, [x19, #0x186]
00000000002ab8ac	mov	x0, x22
00000000002ab8b0	bl	__ZNK11CdSelection16GetAromaticBondsEv
00000000002ab8b4	mov	x23, x0
00000000002ab8b8	str	x21, [sp, #0x10]
00000000002ab8bc	add	x1, sp, #0x10
00000000002ab8c0	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002ab8c4	sxtb	w2, w20
00000000002ab8c8	add	x8, x23, #0x8
00000000002ab8cc	cmp	x8, x0
00000000002ab8d0	cset	w3, ne
00000000002ab8d4	sxth	w1, w24
00000000002ab8d8	mov	x0, x19
00000000002ab8dc	bl	0x5732bc ; symbol stub for: __Z16ChmToCDXBondTypeP7CDXBondssb
00000000002ab8e0	ldp	x8, x10, [x21, #0xf0]
00000000002ab8e4	ldr	w9, [x8, #0x2c]
00000000002ab8e8	str	w9, [x19, #0x138]
00000000002ab8ec	ldr	w11, [x10, #0x2c]
00000000002ab8f0	str	w11, [x19, #0x13c]
00000000002ab8f4	ldr	w10, [x21, #0x100]
00000000002ab8f8	strh	w10, [x19, #0x180]
00000000002ab8fc	ldr	w12, [x21, #0x104]
00000000002ab900	strh	w12, [x19, #0x182]
00000000002ab904	ldrb	w8, [x21, #0x108]
00000000002ab908	cmp	w8, #0x14
00000000002ab90c	b.eq	0x2ab918
00000000002ab910	cmp	w8, #0xd
00000000002ab914	b.ne	0x2ab938
00000000002ab918	str	w11, [x19, #0x138]
00000000002ab91c	str	w9, [x19, #0x13c]
00000000002ab920	strh	w12, [x19, #0x180]
00000000002ab924	strh	w10, [x19, #0x182]
00000000002ab928	ldrb	w9, [x19, #0x184]
00000000002ab92c	ldrb	w10, [x19, #0x185]
00000000002ab930	strb	w10, [x19, #0x184]
00000000002ab934	strb	w9, [x19, #0x185]
00000000002ab938	add	x9, x19, #0x154
00000000002ab93c	ldr	d0, [x21, #0x110]
00000000002ab940	str	d0, [x9]
00000000002ab944	ldr	w9, [x21, #0x120]
00000000002ab948	ldr	w10, [x21, #0x10c]
00000000002ab94c	cmp	w10, #0x2
00000000002ab950	cset	w10, eq
00000000002ab954	and	w8, w8, #0x20
00000000002ab958	tst	w10, w8, lsr #5
00000000002ab95c	csinc	w8, w9, wzr, eq
00000000002ab960	str	w8, [x19, #0x15c]
00000000002ab964	stp	xzr, xzr, [sp, #0x10]
00000000002ab968	str	xzr, [sp, #0x20]
00000000002ab96c	add	x1, sp, #0x10
00000000002ab970	mov	x0, x21
00000000002ab974	bl	__Z23GetBondCircularOrderingPK6CDBondRNSt3__16vectorIS1_NS2_9allocatorIS1_EEEE
00000000002ab978	cbz	w0, 0x2aba68
00000000002ab97c	mov	w0, #0x18
00000000002ab980	bl	0x5759bc ; symbol stub for: __Znwm
00000000002ab984	stp	xzr, xzr, [x0]
00000000002ab988	str	xzr, [x0, #0x10]
00000000002ab98c	str	x0, [x19, #0x170]
00000000002ab990	ldp	x24, x8, [sp, #0x10]
00000000002ab994	cmp	x24, x8
00000000002ab998	b.eq	0x2aba68
00000000002ab99c	mov	x25, #0x7ffffffffffffffc
00000000002ab9a0	mov	x26, #0x3fffffffffffffff
00000000002ab9a4	ldr	x8, [x24]
00000000002ab9a8	cbz	x8, 0x2ab9b4
00000000002ab9ac	ldr	w27, [x8, #0x2c]
00000000002ab9b0	b	0x2ab9b8
00000000002ab9b4	mov	w27, #0x0
00000000002ab9b8	ldr	x23, [x19, #0x170]
00000000002ab9bc	ldr	x9, [x23, #0x8]
00000000002ab9c0	mov	x8, x23
00000000002ab9c4	ldr	x10, [x8, #0x10]!
00000000002ab9c8	cmp	x9, x10
00000000002ab9cc	b.eq	0x2ab9dc
00000000002ab9d0	str	w27, [x9], #0x4
00000000002ab9d4	str	x9, [x23, #0x8]
00000000002ab9d8	b	0x2aba58
00000000002ab9dc	ldr	x0, [x23]
00000000002ab9e0	sub	x10, x9, x0
00000000002ab9e4	asr	x20, x10, #2
00000000002ab9e8	add	x11, x20, #0x1
00000000002ab9ec	lsr	x12, x11, #62
00000000002ab9f0	cbnz	x12, 0x2abc34
00000000002ab9f4	asr	x12, x10, #1
00000000002ab9f8	cmp	x12, x11
00000000002ab9fc	csel	x11, x12, x11, hi
00000000002aba00	cmp	x10, x25
00000000002aba04	csel	x1, x11, x26, lo
00000000002aba08	cbz	x1, 0x2aba20
00000000002aba0c	mov	x0, x8
00000000002aba10	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002aba14	mov	x8, x0
00000000002aba18	ldp	x0, x9, [x23]
00000000002aba1c	b	0x2aba24
00000000002aba20	mov	x8, #0x0
00000000002aba24	add	x10, x8, x20, lsl #2
00000000002aba28	mov	x11, x10
00000000002aba2c	str	w27, [x11], #0x4
00000000002aba30	cmp	x9, x0
00000000002aba34	b.eq	0x2aba44
00000000002aba38	ldr	w12, [x9, #-0x4]!
00000000002aba3c	str	w12, [x10, #-0x4]!
00000000002aba40	b	0x2aba30
00000000002aba44	add	x8, x8, x1, lsl #2
00000000002aba48	stp	x10, x11, [x23]
00000000002aba4c	str	x8, [x23, #0x10]
00000000002aba50	cbz	x0, 0x2aba58
00000000002aba54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002aba58	add	x24, x24, #0x8
00000000002aba5c	ldr	x8, [sp, #0x18]
00000000002aba60	cmp	x24, x8
00000000002aba64	b.ne	0x2ab9a4
00000000002aba68	add	x23, x21, #0x130
00000000002aba6c	ldrb	w8, [x21, #0x148]
00000000002aba70	cbnz	w8, 0x2aba7c
00000000002aba74	mov	x0, x23
00000000002aba78	bl	__ZNK9LazyValueI11CDObjectSetI6CDBondEE11RecalculateEv
00000000002aba7c	ldr	x8, [x21, #0x140]
00000000002aba80	cbz	x8, 0x2abbb4
00000000002aba84	mov	w0, #0x18
00000000002aba88	bl	0x5759bc ; symbol stub for: __Znwm
00000000002aba8c	stp	xzr, xzr, [x0]
00000000002aba90	str	xzr, [x0, #0x10]
00000000002aba94	str	x0, [x19, #0x178]
00000000002aba98	ldrb	w8, [x21, #0x148]
00000000002aba9c	cbnz	w8, 0x2abaa8
00000000002abaa0	mov	x0, x23
00000000002abaa4	bl	__ZNK9LazyValueI11CDObjectSetI6CDBondEE11RecalculateEv
00000000002abaa8	ldr	x27, [x21, #0x130]
00000000002abaac	add	x24, x21, #0x138
00000000002abab0	cmp	x27, x24
00000000002abab4	b.eq	0x2abba4
00000000002abab8	mov	x25, #0x7ffffffffffffffc
00000000002ababc	mov	x26, #0x3fffffffffffffff
00000000002abac0	ldr	x8, [x27, #0x20]
00000000002abac4	ldr	x23, [x19, #0x178]
00000000002abac8	ldr	w28, [x8, #0x2c]
00000000002abacc	ldr	x9, [x23, #0x8]
00000000002abad0	mov	x8, x23
00000000002abad4	ldr	x10, [x8, #0x10]!
00000000002abad8	cmp	x9, x10
00000000002abadc	b.hs	0x2abaec
00000000002abae0	str	w28, [x9], #0x4
00000000002abae4	str	x9, [x23, #0x8]
00000000002abae8	b	0x2abb6c
00000000002abaec	ldr	x0, [x23]
00000000002abaf0	sub	x11, x9, x0
00000000002abaf4	asr	x20, x11, #2
00000000002abaf8	add	x11, x20, #0x1
00000000002abafc	lsr	x12, x11, #62
00000000002abb00	cbnz	x12, 0x2abc28
00000000002abb04	sub	x10, x10, x0
00000000002abb08	asr	x12, x10, #1
00000000002abb0c	cmp	x12, x11
00000000002abb10	csel	x11, x12, x11, hi
00000000002abb14	cmp	x10, x25
00000000002abb18	csel	x1, x11, x26, lo
00000000002abb1c	cbz	x1, 0x2abb34
00000000002abb20	mov	x0, x8
00000000002abb24	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002abb28	mov	x8, x0
00000000002abb2c	ldp	x0, x9, [x23]
00000000002abb30	b	0x2abb38
00000000002abb34	mov	x8, #0x0
00000000002abb38	add	x10, x8, x20, lsl #2
00000000002abb3c	mov	x11, x10
00000000002abb40	str	w28, [x11], #0x4
00000000002abb44	cmp	x9, x0
00000000002abb48	b.eq	0x2abb58
00000000002abb4c	ldr	w12, [x9, #-0x4]!
00000000002abb50	str	w12, [x10, #-0x4]!
00000000002abb54	b	0x2abb44
00000000002abb58	add	x8, x8, x1, lsl #2
00000000002abb5c	stp	x10, x11, [x23]
00000000002abb60	str	x8, [x23, #0x10]
00000000002abb64	cbz	x0, 0x2abb6c
00000000002abb68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002abb6c	ldr	x9, [x27, #0x8]
00000000002abb70	cbz	x9, 0x2abb84
00000000002abb74	mov	x8, x9
00000000002abb78	ldr	x9, [x9]
00000000002abb7c	cbnz	x9, 0x2abb74
00000000002abb80	b	0x2abb98
00000000002abb84	ldr	x8, [x27, #0x10]
00000000002abb88	ldr	x9, [x8]
00000000002abb8c	cmp	x9, x27
00000000002abb90	mov	x27, x8
00000000002abb94	b.ne	0x2abb84
00000000002abb98	mov	x27, x8
00000000002abb9c	cmp	x8, x24
00000000002abba0	b.ne	0x2abac0
00000000002abba4	ldr	x8, [x19, #0x178]
00000000002abba8	ldp	x0, x1, [x8]
00000000002abbac	add	x2, sp, #0x28
00000000002abbb0	bl	0x575818 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000002abbb4	ldr	w8, [x21, #0x118]
00000000002abbb8	cmp	w8, #0x1
00000000002abbbc	b.lt	0x2abbc4
00000000002abbc0	strb	w8, [x19, #0x184]
00000000002abbc4	ldr	w8, [x21, #0x11c]
00000000002abbc8	cmp	w8, #0x1
00000000002abbcc	b.lt	0x2abbd4
00000000002abbd0	strb	w8, [x19, #0x185]
00000000002abbd4	mov	x0, x21
00000000002abbd8	bl	__ZNK8CDObject20GetAssociationMarkerEv
00000000002abbdc	str	w0, [x19, #0x134]
00000000002abbe0	mov	x0, x22
00000000002abbe4	ldr	x1, [sp, #0x8]
00000000002abbe8	mov	x2, x21
00000000002abbec	mov	x3, x19
00000000002abbf0	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
00000000002abbf4	ldr	x0, [sp, #0x10]
00000000002abbf8	cbz	x0, 0x2abc04
00000000002abbfc	str	x0, [sp, #0x18]
; ... (truncated 38 instructions)
```

### `CDBond::~CDBond()`

- **符号原名**：`__ZN6CDBondD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：264 行

```asm
00000000002adfe8	sub	sp, sp, #0x30
00000000002adfec	stp	x20, x19, [sp, #0x10]
00000000002adff0	stp	x29, x30, [sp, #0x20]
00000000002adff4	add	x29, sp, #0x20
00000000002adff8	mov	x19, x0
00000000002adffc	adrp	x8, 1003 ; 0x698000
00000000002ae000	add	x8, x8, #0x508
00000000002ae004	str	x8, [x0]
00000000002ae008	add	x20, x0, #0x460
00000000002ae00c	add	x9, x0, #0x498
00000000002ae010	ldr	x0, [x0, #0x4b0]
00000000002ae014	cmp	x0, x9
00000000002ae018	b.eq	0x2ae028
00000000002ae01c	cbz	x0, 0x2ae03c
00000000002ae020	mov	w8, #0x5
00000000002ae024	b	0x2ae030
00000000002ae028	mov	w8, #0x4
00000000002ae02c	mov	x0, x9
00000000002ae030	ldr	x9, [x0]
00000000002ae034	ldr	x8, [x9, x8, lsl #3]
00000000002ae038	blr	x8
00000000002ae03c	add	x9, x19, #0x478
00000000002ae040	ldr	x0, [x19, #0x490]
00000000002ae044	cmp	x0, x9
00000000002ae048	b.eq	0x2ae058
00000000002ae04c	cbz	x0, 0x2ae06c
00000000002ae050	mov	w8, #0x5
00000000002ae054	b	0x2ae060
00000000002ae058	mov	w8, #0x4
00000000002ae05c	mov	x0, x9
00000000002ae060	ldr	x9, [x0]
00000000002ae064	ldr	x8, [x9, x8, lsl #3]
00000000002ae068	blr	x8
00000000002ae06c	mov	x0, x20
00000000002ae070	bl	__ZNSt3__110shared_ptrI10BondDrawerED2B8ue170006Ev
00000000002ae074	add	x9, x19, #0x440
00000000002ae078	ldr	x0, [x19, #0x458]
00000000002ae07c	cmp	x0, x9
00000000002ae080	b.eq	0x2ae090
00000000002ae084	cbz	x0, 0x2ae0a4
00000000002ae088	mov	w8, #0x5
00000000002ae08c	b	0x2ae098
00000000002ae090	mov	w8, #0x4
00000000002ae094	mov	x0, x9
00000000002ae098	ldr	x9, [x0]
00000000002ae09c	ldr	x8, [x9, x8, lsl #3]
00000000002ae0a0	blr	x8
00000000002ae0a4	add	x9, x19, #0x420
00000000002ae0a8	ldr	x0, [x19, #0x438]
00000000002ae0ac	cmp	x0, x9
00000000002ae0b0	b.eq	0x2ae0c0
00000000002ae0b4	cbz	x0, 0x2ae0d4
00000000002ae0b8	mov	w8, #0x5
00000000002ae0bc	b	0x2ae0c8
00000000002ae0c0	mov	w8, #0x4
00000000002ae0c4	mov	x0, x9
00000000002ae0c8	ldr	x9, [x0]
00000000002ae0cc	ldr	x8, [x9, x8, lsl #3]
00000000002ae0d0	blr	x8
00000000002ae0d4	add	x9, x19, #0x3f8
00000000002ae0d8	ldr	x0, [x19, #0x410]
00000000002ae0dc	cmp	x0, x9
00000000002ae0e0	b.eq	0x2ae0f0
00000000002ae0e4	cbz	x0, 0x2ae104
00000000002ae0e8	mov	w8, #0x5
00000000002ae0ec	b	0x2ae0f8
00000000002ae0f0	mov	w8, #0x4
00000000002ae0f4	mov	x0, x9
00000000002ae0f8	ldr	x9, [x0]
00000000002ae0fc	ldr	x8, [x9, x8, lsl #3]
00000000002ae100	blr	x8
00000000002ae104	add	x9, x19, #0x3d8
00000000002ae108	ldr	x0, [x19, #0x3f0]
00000000002ae10c	cmp	x0, x9
00000000002ae110	b.eq	0x2ae120
00000000002ae114	cbz	x0, 0x2ae134
00000000002ae118	mov	w8, #0x5
00000000002ae11c	b	0x2ae128
00000000002ae120	mov	w8, #0x4
00000000002ae124	mov	x0, x9
00000000002ae128	ldr	x9, [x0]
00000000002ae12c	ldr	x8, [x9, x8, lsl #3]
00000000002ae130	blr	x8
00000000002ae134	add	x20, x19, #0x350
00000000002ae138	add	x9, x19, #0x390
00000000002ae13c	ldr	x0, [x19, #0x3a8]
00000000002ae140	cmp	x0, x9
00000000002ae144	b.eq	0x2ae154
00000000002ae148	cbz	x0, 0x2ae168
00000000002ae14c	mov	w8, #0x5
00000000002ae150	b	0x2ae15c
00000000002ae154	mov	w8, #0x4
00000000002ae158	mov	x0, x9
00000000002ae15c	ldr	x9, [x0]
00000000002ae160	ldr	x8, [x9, x8, lsl #3]
00000000002ae164	blr	x8
00000000002ae168	add	x9, x19, #0x370
00000000002ae16c	ldr	x0, [x19, #0x388]
00000000002ae170	cmp	x0, x9
00000000002ae174	b.eq	0x2ae184
00000000002ae178	cbz	x0, 0x2ae198
00000000002ae17c	mov	w8, #0x5
00000000002ae180	b	0x2ae18c
00000000002ae184	mov	w8, #0x4
00000000002ae188	mov	x0, x9
00000000002ae18c	ldr	x9, [x0]
00000000002ae190	ldr	x8, [x9, x8, lsl #3]
00000000002ae194	blr	x8
00000000002ae198	str	x20, [sp, #0x8]
00000000002ae19c	add	x0, sp, #0x8
00000000002ae1a0	bl	__ZNSt3__16vectorI8BondPartNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002ae1a4	add	x9, x19, #0x330
00000000002ae1a8	ldr	x0, [x19, #0x348]
00000000002ae1ac	cmp	x0, x9
00000000002ae1b0	b.eq	0x2ae1c0
00000000002ae1b4	cbz	x0, 0x2ae1d4
00000000002ae1b8	mov	w8, #0x5
00000000002ae1bc	b	0x2ae1c8
00000000002ae1c0	mov	w8, #0x4
00000000002ae1c4	mov	x0, x9
00000000002ae1c8	ldr	x9, [x0]
00000000002ae1cc	ldr	x8, [x9, x8, lsl #3]
00000000002ae1d0	blr	x8
00000000002ae1d4	add	x9, x19, #0x310
00000000002ae1d8	ldr	x0, [x19, #0x328]
00000000002ae1dc	cmp	x0, x9
00000000002ae1e0	b.eq	0x2ae1f0
00000000002ae1e4	cbz	x0, 0x2ae204
00000000002ae1e8	mov	w8, #0x5
00000000002ae1ec	b	0x2ae1f8
00000000002ae1f0	mov	w8, #0x4
00000000002ae1f4	mov	x0, x9
00000000002ae1f8	ldr	x9, [x0]
00000000002ae1fc	ldr	x8, [x9, x8, lsl #3]
00000000002ae200	blr	x8
00000000002ae204	add	x9, x19, #0x2e0
00000000002ae208	ldr	x0, [x19, #0x2f8]
00000000002ae20c	cmp	x0, x9
00000000002ae210	b.eq	0x2ae220
00000000002ae214	cbz	x0, 0x2ae234
00000000002ae218	mov	w8, #0x5
00000000002ae21c	b	0x2ae228
00000000002ae220	mov	w8, #0x4
00000000002ae224	mov	x0, x9
00000000002ae228	ldr	x9, [x0]
00000000002ae22c	ldr	x8, [x9, x8, lsl #3]
00000000002ae230	blr	x8
00000000002ae234	add	x9, x19, #0x2c0
00000000002ae238	ldr	x0, [x19, #0x2d8]
00000000002ae23c	cmp	x0, x9
00000000002ae240	b.eq	0x2ae250
00000000002ae244	cbz	x0, 0x2ae264
00000000002ae248	mov	w8, #0x5
00000000002ae24c	b	0x2ae258
00000000002ae250	mov	w8, #0x4
00000000002ae254	mov	x0, x9
00000000002ae258	ldr	x9, [x0]
00000000002ae25c	ldr	x8, [x9, x8, lsl #3]
00000000002ae260	blr	x8
00000000002ae264	add	x9, x19, #0x290
00000000002ae268	ldr	x0, [x19, #0x2a8]
00000000002ae26c	cmp	x0, x9
00000000002ae270	b.eq	0x2ae280
00000000002ae274	cbz	x0, 0x2ae294
00000000002ae278	mov	w8, #0x5
00000000002ae27c	b	0x2ae288
00000000002ae280	mov	w8, #0x4
00000000002ae284	mov	x0, x9
00000000002ae288	ldr	x9, [x0]
00000000002ae28c	ldr	x8, [x9, x8, lsl #3]
00000000002ae290	blr	x8
00000000002ae294	add	x9, x19, #0x270
00000000002ae298	ldr	x0, [x19, #0x288]
00000000002ae29c	cmp	x0, x9
00000000002ae2a0	b.eq	0x2ae2b0
00000000002ae2a4	cbz	x0, 0x2ae2c4
00000000002ae2a8	mov	w8, #0x5
00000000002ae2ac	b	0x2ae2b8
00000000002ae2b0	mov	w8, #0x4
00000000002ae2b4	mov	x0, x9
00000000002ae2b8	ldr	x9, [x0]
00000000002ae2bc	ldr	x8, [x9, x8, lsl #3]
00000000002ae2c0	blr	x8
00000000002ae2c4	add	x9, x19, #0x230
00000000002ae2c8	ldr	x0, [x19, #0x248]
00000000002ae2cc	cmp	x0, x9
00000000002ae2d0	b.eq	0x2ae2e0
00000000002ae2d4	cbz	x0, 0x2ae2f4
00000000002ae2d8	mov	w8, #0x5
00000000002ae2dc	b	0x2ae2e8
00000000002ae2e0	mov	w8, #0x4
00000000002ae2e4	mov	x0, x9
00000000002ae2e8	ldr	x9, [x0]
00000000002ae2ec	ldr	x8, [x9, x8, lsl #3]
00000000002ae2f0	blr	x8
00000000002ae2f4	add	x9, x19, #0x210
00000000002ae2f8	ldr	x0, [x19, #0x228]
00000000002ae2fc	cmp	x0, x9
00000000002ae300	b.eq	0x2ae310
00000000002ae304	cbz	x0, 0x2ae324
00000000002ae308	mov	w8, #0x5
00000000002ae30c	b	0x2ae318
00000000002ae310	mov	w8, #0x4
00000000002ae314	mov	x0, x9
00000000002ae318	ldr	x9, [x0]
00000000002ae31c	ldr	x8, [x9, x8, lsl #3]
00000000002ae320	blr	x8
00000000002ae324	add	x9, x19, #0x1d0
00000000002ae328	ldr	x0, [x19, #0x1e8]
00000000002ae32c	cmp	x0, x9
00000000002ae330	b.eq	0x2ae340
00000000002ae334	cbz	x0, 0x2ae354
00000000002ae338	mov	w8, #0x5
00000000002ae33c	b	0x2ae348
00000000002ae340	mov	w8, #0x4
00000000002ae344	mov	x0, x9
00000000002ae348	ldr	x9, [x0]
00000000002ae34c	ldr	x8, [x9, x8, lsl #3]
00000000002ae350	blr	x8
00000000002ae354	add	x9, x19, #0x1b0
00000000002ae358	ldr	x0, [x19, #0x1c8]
00000000002ae35c	cmp	x0, x9
00000000002ae360	b.eq	0x2ae370
00000000002ae364	cbz	x0, 0x2ae384
00000000002ae368	mov	w8, #0x5
00000000002ae36c	b	0x2ae378
00000000002ae370	mov	w8, #0x4
00000000002ae374	mov	x0, x9
00000000002ae378	ldr	x9, [x0]
00000000002ae37c	ldr	x8, [x9, x8, lsl #3]
00000000002ae380	blr	x8
00000000002ae384	add	x9, x19, #0x170
00000000002ae388	ldr	x0, [x19, #0x188]
00000000002ae38c	cmp	x0, x9
00000000002ae390	b.eq	0x2ae3a0
00000000002ae394	cbz	x0, 0x2ae3b4
00000000002ae398	mov	w8, #0x5
00000000002ae39c	b	0x2ae3a8
00000000002ae3a0	mov	w8, #0x4
00000000002ae3a4	mov	x0, x9
00000000002ae3a8	ldr	x9, [x0]
00000000002ae3ac	ldr	x8, [x9, x8, lsl #3]
00000000002ae3b0	blr	x8
00000000002ae3b4	add	x9, x19, #0x150
00000000002ae3b8	ldr	x0, [x19, #0x168]
00000000002ae3bc	cmp	x0, x9
00000000002ae3c0	b.eq	0x2ae3d0
00000000002ae3c4	cbz	x0, 0x2ae3e4
00000000002ae3c8	mov	w8, #0x5
00000000002ae3cc	b	0x2ae3d8
; ... (truncated 14 instructions)
```

### `CDBond::AdjustBondConnectivity(bool)`

- **符号原名**：`__ZN6CDBond22AdjustBondConnectivityEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：255 行

```asm
00000000002ac934	sub	sp, sp, #0xe0
00000000002ac938	stp	x28, x27, [sp, #0x80]
00000000002ac93c	stp	x26, x25, [sp, #0x90]
00000000002ac940	stp	x24, x23, [sp, #0xa0]
00000000002ac944	stp	x22, x21, [sp, #0xb0]
00000000002ac948	stp	x20, x19, [sp, #0xc0]
00000000002ac94c	stp	x29, x30, [sp, #0xd0]
00000000002ac950	add	x29, sp, #0xd0
00000000002ac954	mov	x26, x1
00000000002ac958	mov	x19, x0
00000000002ac95c	mov	w0, #0x70
00000000002ac960	bl	0x5759bc ; symbol stub for: __Znwm
00000000002ac964	mov	x21, x0
00000000002ac968	mov	x1, x19
00000000002ac96c	bl	__ZN18UndoBondPropertiesC1EP6CDBond
00000000002ac970	ldr	x8, [x19]
00000000002ac974	ldr	x8, [x8, #0x1c8]
00000000002ac978	mov	x0, x19
00000000002ac97c	mov	x1, x21
00000000002ac980	mov	w2, #0x1
00000000002ac984	blr	x8
00000000002ac988	ldp	x22, x21, [x19, #0xf0]
00000000002ac98c	stur	xzr, [x29, #-0x58]
00000000002ac990	mov	x0, x22
00000000002ac994	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000002ac998	cbz	w0, 0x2ac9b0
00000000002ac99c	sub	x2, x29, #0x58
00000000002ac9a0	mov	x0, x22
00000000002ac9a4	mov	x1, x19
00000000002ac9a8	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
00000000002ac9ac	b	0x2ac9f0
00000000002ac9b0	mov	x0, x22
00000000002ac9b4	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000002ac9b8	cbz	w0, 0x2ac9f0
00000000002ac9bc	ldr	x8, [x19, #0xf0]
00000000002ac9c0	cmp	x8, x22
00000000002ac9c4	b.eq	0x2ac9dc
00000000002ac9c8	ldr	x8, [x19, #0xf8]
00000000002ac9cc	cmp	x8, x22
00000000002ac9d0	b.eq	0x2ac9e4
00000000002ac9d4	mov	w8, #0x0
00000000002ac9d8	b	0x2ac9e8
00000000002ac9dc	ldr	w8, [x19, #0x118]
00000000002ac9e0	b	0x2ac9e8
00000000002ac9e4	ldr	w8, [x19, #0x11c]
00000000002ac9e8	sxtw	x8, w8
00000000002ac9ec	stur	x8, [x29, #-0x58]
00000000002ac9f0	stur	xzr, [x29, #-0x60]
00000000002ac9f4	mov	x0, x21
00000000002ac9f8	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000002ac9fc	cbz	w0, 0x2aca14
00000000002aca00	sub	x2, x29, #0x60
00000000002aca04	mov	x0, x21
00000000002aca08	mov	x1, x19
00000000002aca0c	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
00000000002aca10	b	0x2aca54
00000000002aca14	mov	x0, x21
00000000002aca18	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000002aca1c	cbz	w0, 0x2aca54
00000000002aca20	ldr	x8, [x19, #0xf0]
00000000002aca24	cmp	x8, x21
00000000002aca28	b.eq	0x2aca40
00000000002aca2c	ldr	x8, [x19, #0xf8]
00000000002aca30	cmp	x8, x21
00000000002aca34	b.eq	0x2aca48
00000000002aca38	mov	w8, #0x0
00000000002aca3c	b	0x2aca4c
00000000002aca40	ldr	w8, [x19, #0x118]
00000000002aca44	b	0x2aca4c
00000000002aca48	ldr	w8, [x19, #0x11c]
00000000002aca4c	sxtw	x8, w8
00000000002aca50	stur	x8, [x29, #-0x60]
00000000002aca54	ldp	x9, x8, [x29, #-0x60]
00000000002aca58	cmp	x8, #0x1
00000000002aca5c	ccmp	x9, #0x2, #0x0, eq
00000000002aca60	cset	w28, eq
00000000002aca64	cmp	x8, #0x2
00000000002aca68	ccmp	x9, #0x1, #0x0, eq
00000000002aca6c	cset	w20, eq
00000000002aca70	cmp	x8, #0x0
00000000002aca74	ccmp	x9, #0x0, #0x4, ne
00000000002aca78	cset	w27, ne
00000000002aca7c	adrp	x1, 873 ; 0x615000
00000000002aca80	add	x1, x1, #0x706 ; literal pool for: "monomerType"
00000000002aca84	add	x0, sp, #0x58
00000000002aca88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002aca8c	add	x1, sp, #0x58
00000000002aca90	mov	x0, x22
00000000002aca94	bl	__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002aca98	mov	x23, x0
00000000002aca9c	ldrsb	w8, [sp, #0x6f]
00000000002acaa0	tbz	w8, #0x1f, 0x2acaac
00000000002acaa4	ldr	x0, [sp, #0x58]
00000000002acaa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002acaac	adrp	x1, 873 ; 0x615000
00000000002acab0	add	x1, x1, #0x706 ; literal pool for: "monomerType"
00000000002acab4	add	x0, sp, #0x40
00000000002acab8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acabc	add	x1, sp, #0x40
00000000002acac0	mov	x0, x21
00000000002acac4	bl	__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002acac8	str	x0, [sp, #0x8]
00000000002acacc	ldrsb	w8, [sp, #0x57]
00000000002acad0	tbz	w8, #0x1f, 0x2acadc
00000000002acad4	ldr	x0, [sp, #0x40]
00000000002acad8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002acadc	adrp	x1, 873 ; 0x615000
00000000002acae0	add	x1, x1, #0x6f3 ; literal pool for: "monomerPolymerType"
00000000002acae4	add	x0, sp, #0x28
00000000002acae8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acaec	add	x1, sp, #0x28
00000000002acaf0	mov	x0, x22
00000000002acaf4	bl	__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002acaf8	mov	x25, x0
00000000002acafc	ldrsb	w8, [sp, #0x3f]
00000000002acb00	tbz	w8, #0x1f, 0x2acb0c
00000000002acb04	ldr	x0, [sp, #0x28]
00000000002acb08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002acb0c	adrp	x1, 873 ; 0x615000
00000000002acb10	add	x1, x1, #0x6f3 ; literal pool for: "monomerPolymerType"
00000000002acb14	add	x0, sp, #0x10
00000000002acb18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acb1c	add	x1, sp, #0x10
00000000002acb20	mov	x0, x21
00000000002acb24	bl	__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002acb28	mov	x24, x0
00000000002acb2c	ldrsb	w8, [sp, #0x27]
00000000002acb30	tbz	w8, #0x1f, 0x2acb3c
00000000002acb34	ldr	x0, [sp, #0x10]
00000000002acb38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002acb3c	ldr	w9, [x22, #0x138]
00000000002acb40	cmp	w9, #0x9
00000000002acb44	b.eq	0x2acb54
00000000002acb48	ldr	w10, [x21, #0x138]
00000000002acb4c	cmp	w10, #0x9
00000000002acb50	b.ne	0x2acb84
00000000002acb54	mov	w8, #0x1
00000000002acb58	mov	x0, x19
00000000002acb5c	mov	x1, x8
00000000002acb60	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
00000000002acb64	ldp	x29, x30, [sp, #0xd0]
00000000002acb68	ldp	x20, x19, [sp, #0xc0]
00000000002acb6c	ldp	x22, x21, [sp, #0xb0]
00000000002acb70	ldp	x24, x23, [sp, #0xa0]
00000000002acb74	ldp	x26, x25, [sp, #0x90]
00000000002acb78	ldp	x28, x27, [sp, #0x80]
00000000002acb7c	add	sp, sp, #0xe0
00000000002acb80	ret
00000000002acb84	mov	w8, #0x1
00000000002acb88	cmp	w9, #0xc
00000000002acb8c	b.eq	0x2acb58
00000000002acb90	cmp	w10, #0xc
00000000002acb94	b.eq	0x2acb58
00000000002acb98	orr	w8, w28, w20
00000000002acb9c	cbz	w8, 0x2acc1c
00000000002acba0	cmp	w26, #0x0
00000000002acba4	mov	w8, #0x3
00000000002acba8	cinc	w1, w8, ne
00000000002acbac	mov	x0, x19
00000000002acbb0	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
00000000002acbb4	cbz	x23, 0x2acc14
00000000002acbb8	mov	x0, x23
00000000002acbbc	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acbc0	mov	w8, #0x2
00000000002acbc4	cmp	w0, #0x2
00000000002acbc8	b.ne	0x2acb58
00000000002acbcc	ldr	x9, [sp, #0x8]
00000000002acbd0	cbz	x9, 0x2acb58
00000000002acbd4	ldr	x0, [sp, #0x8]
00000000002acbd8	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acbdc	mov	w8, #0x2
00000000002acbe0	cmp	w0, #0x2
00000000002acbe4	b.ne	0x2acb58
00000000002acbe8	cbz	x25, 0x2acb58
00000000002acbec	mov	x0, x25
00000000002acbf0	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acbf4	mov	w8, #0x2
00000000002acbf8	tst	w0, #0x30
00000000002acbfc	b.ne	0x2acb58
00000000002acc00	cbz	x24, 0x2acb58
00000000002acc04	mov	x0, x24
00000000002acc08	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acc0c	tst	w0, #0x30
00000000002acc10	b.eq	0x2acb64
00000000002acc14	mov	w8, #0x2
00000000002acc18	b	0x2acb58
00000000002acc1c	cbz	w27, 0x2acb64
00000000002acc20	mov	x0, x19
00000000002acc24	mov	w1, #0x2
00000000002acc28	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
00000000002acc2c	cbz	x25, 0x2acb64
00000000002acc30	cbz	x24, 0x2acb64
00000000002acc34	mov	x0, x25
00000000002acc38	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acc3c	mov	x20, x0
00000000002acc40	mov	x0, x24
00000000002acc44	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acc48	cmp	w20, w0
00000000002acc4c	b.ne	0x2acb64
00000000002acc50	mov	x0, x25
00000000002acc54	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acc58	cmp	w0, #0x8
00000000002acc5c	b.ne	0x2acb64
00000000002acc60	mov	x0, x24
00000000002acc64	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acc68	cmp	w0, #0x8
00000000002acc6c	b.ne	0x2acb64
00000000002acc70	cbz	x23, 0x2acb64
00000000002acc74	ldr	x8, [sp, #0x8]
00000000002acc78	cbz	x8, 0x2acb64
00000000002acc7c	mov	x0, x23
00000000002acc80	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acc84	mov	x20, x0
00000000002acc88	ldr	x0, [sp, #0x8]
00000000002acc8c	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000002acc90	ldp	x10, x8, [x29, #-0x60]
00000000002acc94	cmp	w20, #0x4
00000000002acc98	ccmp	w0, #0x2, #0x0, eq
00000000002acc9c	ccmp	x8, #0x1, #0x0, eq
00000000002acca0	ccmp	x10, #0x3, #0x0, eq
00000000002acca4	cset	w9, eq
00000000002acca8	cmp	x10, #0x1
00000000002accac	ccmp	x8, #0x3, #0x0, eq
00000000002accb0	ccmp	w0, #0x4, #0x0, eq
00000000002accb4	ccmp	w20, #0x2, #0x0, eq
00000000002accb8	mov	w8, #0x1
00000000002accbc	b.eq	0x2acb58
00000000002accc0	cbz	w9, 0x2acb64
00000000002accc4	b	0x2acb58
00000000002accc8	mov	x19, x0
00000000002acccc	ldrsb	w8, [sp, #0x27]
00000000002accd0	tbz	w8, #0x1f, 0x2acd28
00000000002accd4	add	x8, sp, #0x10
00000000002accd8	b	0x2acd14
00000000002accdc	mov	x19, x0
00000000002acce0	ldrsb	w8, [sp, #0x3f]
00000000002acce4	tbz	w8, #0x1f, 0x2acd28
00000000002acce8	add	x8, sp, #0x28
00000000002accec	b	0x2acd14
00000000002accf0	mov	x19, x0
00000000002accf4	ldrsb	w8, [sp, #0x57]
00000000002accf8	tbz	w8, #0x1f, 0x2acd28
00000000002accfc	add	x8, sp, #0x40
00000000002acd00	b	0x2acd14
00000000002acd04	mov	x19, x0
00000000002acd08	ldrsb	w8, [sp, #0x6f]
00000000002acd0c	tbz	w8, #0x1f, 0x2acd28
00000000002acd10	add	x8, sp, #0x58
00000000002acd14	ldr	x0, [x8]
00000000002acd18	b	0x2acd24
; ... (truncated 5 instructions)
```

### `CDBond::TransferConnection(CDAtom*, CDAtom*, CDBond*)`

- **符号原名**：`__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：238 行

```asm
00000000002a6c88	sub	sp, sp, #0x70
00000000002a6c8c	stp	x26, x25, [sp, #0x20]
00000000002a6c90	stp	x24, x23, [sp, #0x30]
00000000002a6c94	stp	x22, x21, [sp, #0x40]
00000000002a6c98	stp	x20, x19, [sp, #0x50]
00000000002a6c9c	stp	x29, x30, [sp, #0x60]
00000000002a6ca0	add	x29, sp, #0x60
00000000002a6ca4	mov	x21, x3
00000000002a6ca8	mov	x20, x2
00000000002a6cac	mov	x22, x1
00000000002a6cb0	mov	x19, x0
00000000002a6cb4	ldr	x24, [x0, #0xf0]
00000000002a6cb8	cmp	x24, x1
00000000002a6cbc	b.eq	0x2a6cd8
00000000002a6cc0	ldr	x8, [x19, #0xf8]
00000000002a6cc4	cmp	x8, x22
00000000002a6cc8	ccmp	x24, x20, #0x4, eq
00000000002a6ccc	mov	x25, x22
00000000002a6cd0	b.ne	0x2a6ce4
00000000002a6cd4	b	0x2a6fe0
00000000002a6cd8	cmp	x22, x20
00000000002a6cdc	b.eq	0x2a6fe0
00000000002a6ce0	ldr	x25, [x19, #0xf8]
00000000002a6ce4	cmp	x25, x20
00000000002a6ce8	b.eq	0x2a6fe0
00000000002a6cec	ldr	x8, [x20, #0x30]
00000000002a6cf0	cbnz	x8, 0x2a6d28
00000000002a6cf4	ldr	x1, [x22, #0x30]
00000000002a6cf8	ldr	x8, [x20]
00000000002a6cfc	ldr	x8, [x8, #0x1a0]
00000000002a6d00	mov	x0, x20
00000000002a6d04	blr	x8
00000000002a6d08	ldr	x8, [x20, #0x30]
00000000002a6d0c	ldp	x24, x25, [x19, #0xf0]
00000000002a6d10	cbnz	x8, 0x2a6d28
00000000002a6d14	ldr	x1, [x22, #0x30]
00000000002a6d18	ldr	x8, [x20]
00000000002a6d1c	ldr	x8, [x8, #0x1a0]
00000000002a6d20	mov	x0, x20
00000000002a6d24	blr	x8
00000000002a6d28	mov	w0, #0x68
00000000002a6d2c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002a6d30	mov	x23, x0
00000000002a6d34	mov	x1, x19
00000000002a6d38	bl	__ZN24UndoUnTransferConnectionC2EP6CDBond
00000000002a6d3c	ldr	x8, [x19]
00000000002a6d40	ldr	x8, [x8, #0x1c8]
00000000002a6d44	mov	x0, x19
00000000002a6d48	mov	x1, x23
00000000002a6d4c	mov	w2, #0x1
00000000002a6d50	blr	x8
00000000002a6d54	ldr	x8, [x19, #0xf0]
00000000002a6d58	cmp	x8, x22
00000000002a6d5c	b.eq	0x2a6d7c
00000000002a6d60	ldr	x8, [x19, #0xf8]
00000000002a6d64	cmp	x8, x22
00000000002a6d68	b.ne	0x2a6d88
00000000002a6d6c	str	x20, [x19, #0xf8]
00000000002a6d70	mov	w8, #-0x1
00000000002a6d74	str	w8, [x19, #0x104]
00000000002a6d78	b	0x2a6d88
00000000002a6d7c	str	x20, [x19, #0xf0]
00000000002a6d80	mov	w8, #-0x1
00000000002a6d84	str	w8, [x19, #0x100]
00000000002a6d88	mov	x0, x20
00000000002a6d8c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a6d90	stp	xzr, xzr, [sp, #0x10]
00000000002a6d94	str	xzr, [sp, #0x8]
00000000002a6d98	ldp	x1, x2, [x0]
00000000002a6d9c	sub	x8, x2, x1
00000000002a6da0	asr	x3, x8, #3
00000000002a6da4	add	x0, sp, #0x8
00000000002a6da8	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000002a6dac	ldp	x23, x8, [sp, #0x8]
00000000002a6db0	cmp	x23, x8
00000000002a6db4	b.eq	0x2a6dd4
00000000002a6db8	ldr	x9, [x23]
00000000002a6dbc	cmp	x9, x21
00000000002a6dc0	b.eq	0x2a6dd4
00000000002a6dc4	add	x23, x23, #0x8
00000000002a6dc8	cmp	x23, x8
00000000002a6dcc	b.ne	0x2a6db8
00000000002a6dd0	mov	x23, x8
00000000002a6dd4	ldrb	w8, [x19, #0x108]
00000000002a6dd8	cmp	w8, #0x13
00000000002a6ddc	b.ne	0x2a6e0c
00000000002a6de0	cmp	x24, x22
00000000002a6de4	b.eq	0x2a6df0
00000000002a6de8	cmp	x25, x22
00000000002a6dec	b.ne	0x2a6dfc
00000000002a6df0	mov	x0, x22
00000000002a6df4	mov	x1, x19
00000000002a6df8	bl	__ZN6CDAtom18RemoveHydrogenBondER6CDBond
00000000002a6dfc	mov	x0, x20
00000000002a6e00	mov	x1, x19
00000000002a6e04	bl	__ZN6CDAtom15AddHydrogenBondER6CDBond
00000000002a6e08	b	0x2a6efc
00000000002a6e0c	mov	x0, x19
00000000002a6e10	bl	__ZNK8CDObject9IsUndoingEv
00000000002a6e14	cbz	w0, 0x2a6e30
00000000002a6e18	ldr	x1, [sp, #0x8]
00000000002a6e1c	str	x19, [sp]
00000000002a6e20	add	x0, sp, #0x8
00000000002a6e24	mov	x2, sp
00000000002a6e28	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EEOS2_
00000000002a6e2c	b	0x2a6efc
00000000002a6e30	ldr	x10, [sp, #0x10]
00000000002a6e34	cmp	x23, x10
00000000002a6e38	b.eq	0x2a6e54
00000000002a6e3c	str	x19, [sp]
00000000002a6e40	add	x0, sp, #0x8
00000000002a6e44	mov	x2, sp
00000000002a6e48	mov	x1, x23
00000000002a6e4c	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EEOS2_
00000000002a6e50	b	0x2a6efc
00000000002a6e54	ldr	x8, [sp, #0x18]
00000000002a6e58	cmp	x23, x8
00000000002a6e5c	b.hs	0x2a6e6c
00000000002a6e60	str	x19, [x23], #0x8
00000000002a6e64	str	x23, [sp, #0x10]
00000000002a6e68	b	0x2a6efc
00000000002a6e6c	ldr	x9, [sp, #0x8]
00000000002a6e70	sub	x10, x10, x9
00000000002a6e74	asr	x23, x10, #3
00000000002a6e78	add	x10, x23, #0x1
00000000002a6e7c	lsr	x11, x10, #61
00000000002a6e80	cbnz	x11, 0x2a6ffc
00000000002a6e84	mov	x11, #0x7ffffffffffffff8
00000000002a6e88	sub	x8, x8, x9
00000000002a6e8c	asr	x9, x8, #2
00000000002a6e90	cmp	x9, x10
00000000002a6e94	csel	x9, x9, x10, hi
00000000002a6e98	cmp	x8, x11
00000000002a6e9c	mov	x8, #0x1fffffffffffffff
00000000002a6ea0	csel	x1, x9, x8, lo
00000000002a6ea4	cbz	x1, 0x2a6eb8
00000000002a6ea8	add	x8, sp, #0x8
00000000002a6eac	add	x0, x8, #0x10
00000000002a6eb0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002a6eb4	b	0x2a6ebc
00000000002a6eb8	mov	x0, #0x0
00000000002a6ebc	add	x9, x0, x23, lsl #3
00000000002a6ec0	add	x8, x0, x1, lsl #3
00000000002a6ec4	mov	x10, x9
00000000002a6ec8	str	x19, [x10], #0x8
00000000002a6ecc	ldp	x11, x0, [sp, #0x8]
00000000002a6ed0	cmp	x0, x11
00000000002a6ed4	b.eq	0x2a6eec
00000000002a6ed8	ldr	x12, [x0, #-0x8]!
00000000002a6edc	str	x12, [x9, #-0x8]!
00000000002a6ee0	cmp	x0, x11
00000000002a6ee4	b.ne	0x2a6ed8
00000000002a6ee8	ldr	x0, [sp, #0x8]
00000000002a6eec	stp	x9, x10, [sp, #0x8]
00000000002a6ef0	str	x8, [sp, #0x18]
00000000002a6ef4	cbz	x0, 0x2a6efc
00000000002a6ef8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6efc	add	x1, sp, #0x8
00000000002a6f00	mov	x0, x20
00000000002a6f04	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
00000000002a6f08	mov	x0, x19
00000000002a6f0c	mov	x1, x22
00000000002a6f10	bl	__ZN6CDBond25RemoveConnectionsFromAtomEP6CDAtom
00000000002a6f14	mov	x0, x19
00000000002a6f18	mov	x1, x20
00000000002a6f1c	mov	x2, x21
00000000002a6f20	bl	__ZN6CDBond20FixConnectionsToAtomEP6CDAtomPS_
00000000002a6f24	cbz	x20, 0x2a6fc0
00000000002a6f28	cbz	x21, 0x2a6fc0
00000000002a6f2c	ldr	x8, [x21, #0xf0]
00000000002a6f30	cmp	x8, x20
00000000002a6f34	b.eq	0x2a6f4c
00000000002a6f38	ldr	x8, [x21, #0xf8]
00000000002a6f3c	cmp	x8, x20
00000000002a6f40	b.eq	0x2a6f54
00000000002a6f44	mov	w8, #0x0
00000000002a6f48	b	0x2a6f58
00000000002a6f4c	ldr	w8, [x21, #0x118]
00000000002a6f50	b	0x2a6f58
00000000002a6f54	ldr	w8, [x21, #0x11c]
00000000002a6f58	ldr	x9, [x19, #0xf0]
00000000002a6f5c	cmp	x9, x20
00000000002a6f60	b.ne	0x2a6f68
00000000002a6f64	str	w8, [x19, #0x118]
00000000002a6f68	ldr	x9, [x19, #0xf8]
00000000002a6f6c	cmp	x9, x20
00000000002a6f70	b.ne	0x2a6f78
00000000002a6f74	str	w8, [x19, #0x11c]
00000000002a6f78	mov	x0, x20
00000000002a6f7c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002a6f80	cbz	x0, 0x2a6fc0
00000000002a6f84	mov	x0, x20
00000000002a6f88	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002a6f8c	ldr	x8, [x19, #0xf0]
00000000002a6f90	cmp	x8, x20
00000000002a6f94	b.eq	0x2a6fac
00000000002a6f98	ldr	x8, [x19, #0xf8]
00000000002a6f9c	cmp	x8, x20
00000000002a6fa0	b.eq	0x2a6fb4
00000000002a6fa4	mov	w2, #0x0
00000000002a6fa8	b	0x2a6fb8
00000000002a6fac	ldr	w2, [x19, #0x118]
00000000002a6fb0	b	0x2a6fb8
00000000002a6fb4	ldr	w2, [x19, #0x11c]
00000000002a6fb8	mov	x1, x19
00000000002a6fbc	bl	__ZN18CDChemicalProperty15AddExternalBondER6CDBondj
00000000002a6fc0	ldr	x8, [x19]
00000000002a6fc4	ldr	x8, [x8, #0xb0]
00000000002a6fc8	mov	x0, x19
00000000002a6fcc	blr	x8
00000000002a6fd0	ldr	x0, [sp, #0x8]
00000000002a6fd4	cbz	x0, 0x2a6fe0
00000000002a6fd8	str	x0, [sp, #0x10]
00000000002a6fdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6fe0	ldp	x29, x30, [sp, #0x60]
00000000002a6fe4	ldp	x20, x19, [sp, #0x50]
00000000002a6fe8	ldp	x22, x21, [sp, #0x40]
00000000002a6fec	ldp	x24, x23, [sp, #0x30]
00000000002a6ff0	ldp	x26, x25, [sp, #0x20]
00000000002a6ff4	add	sp, sp, #0x70
00000000002a6ff8	ret
00000000002a6ffc	add	x0, sp, #0x8
00000000002a7000	bl	__ZNKSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000002a7004	brk	#0x1
00000000002a7008	b	0x2a7024
00000000002a700c	b	0x2a7024
00000000002a7010	b	0x2a7024
00000000002a7014	b	0x2a7024
00000000002a7018	mov	x19, x0
00000000002a701c	mov	x0, x23
00000000002a7020	b	0x2a7034
00000000002a7024	mov	x19, x0
00000000002a7028	ldr	x0, [sp, #0x8]
00000000002a702c	cbz	x0, 0x2a7038
00000000002a7030	str	x0, [sp, #0x10]
00000000002a7034	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7038	mov	x0, x19
00000000002a703c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::CalculateCrossingBonds() const`

- **符号原名**：`__ZNK6CDBond22CalculateCrossingBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：227 行

```asm
00000000002a8764	sub	sp, sp, #0x110
00000000002a8768	stp	d11, d10, [sp, #0x90]
00000000002a876c	stp	d9, d8, [sp, #0xa0]
00000000002a8770	stp	x28, x27, [sp, #0xb0]
00000000002a8774	stp	x26, x25, [sp, #0xc0]
00000000002a8778	stp	x24, x23, [sp, #0xd0]
00000000002a877c	stp	x22, x21, [sp, #0xe0]
00000000002a8780	stp	x20, x19, [sp, #0xf0]
00000000002a8784	stp	x29, x30, [sp, #0x100]
00000000002a8788	add	x29, sp, #0x100
00000000002a878c	mov	x20, x0
00000000002a8790	mov	x19, x8
00000000002a8794	ldr	x8, [x0, #0x70]
00000000002a8798	str	xzr, [x19, #0x10]
00000000002a879c	mov	x9, x19
00000000002a87a0	str	xzr, [x9, #0x8]!
00000000002a87a4	str	x9, [x19]
00000000002a87a8	add	x0, x8, #0xde0
00000000002a87ac	add	x21, sp, #0x8
00000000002a87b0	add	x8, sp, #0x8
00000000002a87b4	mov	x1, x20
00000000002a87b8	bl	__ZN8BondTree15FindNearbyBondsERK6CDBond
00000000002a87bc	ldr	x27, [sp, #0x8]
00000000002a87c0	add	x26, x21, #0x8
00000000002a87c4	cmp	x27, x26
00000000002a87c8	b.eq	0x2a8a90
00000000002a87cc	add	x21, x20, #0x1f0
00000000002a87d0	add	x22, x20, #0x250
00000000002a87d4	ldr	x23, [x27, #0x20]
00000000002a87d8	ldr	x10, [x20, #0xf0]
00000000002a87dc	ldr	x8, [x23, #0xf0]
00000000002a87e0	cmp	x10, x8
00000000002a87e4	b.ne	0x2a87f8
00000000002a87e8	ldr	w9, [x20, #0x100]
00000000002a87ec	ldr	w11, [x23, #0x100]
00000000002a87f0	cmp	w9, w11
00000000002a87f4	b.eq	0x2a8974
00000000002a87f8	ldr	x9, [x23, #0xf8]
00000000002a87fc	cmp	x10, x9
00000000002a8800	b.ne	0x2a8814
00000000002a8804	ldr	w10, [x20, #0x100]
00000000002a8808	ldr	w11, [x23, #0x104]
00000000002a880c	cmp	w10, w11
00000000002a8810	b.eq	0x2a8974
00000000002a8814	ldr	x10, [x20, #0xf8]
00000000002a8818	cmp	x10, x8
00000000002a881c	b.ne	0x2a8830
00000000002a8820	ldr	w8, [x20, #0x104]
00000000002a8824	ldr	w11, [x23, #0x100]
00000000002a8828	cmp	w8, w11
00000000002a882c	b.eq	0x2a8974
00000000002a8830	cmp	x10, x9
00000000002a8834	b.ne	0x2a8848
00000000002a8838	ldr	w8, [x20, #0x104]
00000000002a883c	ldr	w9, [x23, #0x104]
00000000002a8840	cmp	w8, w9
00000000002a8844	b.eq	0x2a8974
00000000002a8848	ldr	x8, [x20]
00000000002a884c	ldr	x8, [x8, #0xc0]
00000000002a8850	mov	x0, x20
00000000002a8854	blr	x8
00000000002a8858	ldrb	w8, [x20, #0x128]
00000000002a885c	cmp	w8, #0x0
00000000002a8860	cset	w8, eq
00000000002a8864	and	w8, w0, w8
00000000002a8868	cmp	w8, #0x1
00000000002a886c	b.ne	0x2a8974
00000000002a8870	ldr	x8, [x23]
00000000002a8874	ldr	x8, [x8, #0xc0]
00000000002a8878	mov	x0, x23
00000000002a887c	blr	x8
00000000002a8880	ldrb	w8, [x23, #0x128]
00000000002a8884	cmp	w8, #0x0
00000000002a8888	cset	w8, eq
00000000002a888c	and	w8, w0, w8
00000000002a8890	cmp	w8, #0x1
00000000002a8894	b.ne	0x2a8974
00000000002a8898	mov	x0, x20
00000000002a889c	bl	__ZNK8CDObject17GetPropClipMarginEv
00000000002a88a0	fmov	d8, d0
00000000002a88a4	sub	x1, x29, #0x78
00000000002a88a8	add	x2, sp, #0x80
00000000002a88ac	mov	x0, x20
00000000002a88b0	bl	__ZNK6CDBond16GetLogicalWidthsEPdS0_
00000000002a88b4	ldur	d9, [x29, #-0x78]
00000000002a88b8	ldr	d10, [sp, #0x80]
00000000002a88bc	sub	x1, x29, #0x78
00000000002a88c0	add	x2, sp, #0x80
00000000002a88c4	mov	x0, x23
00000000002a88c8	bl	__ZNK6CDBond16GetLogicalWidthsEPdS0_
00000000002a88cc	fcmp	d9, d10
00000000002a88d0	fcsel	d0, d10, d9, mi
00000000002a88d4	fadd	d0, d8, d0
00000000002a88d8	ldur	d1, [x29, #-0x78]
00000000002a88dc	ldr	d2, [sp, #0x80]
00000000002a88e0	fcmp	d1, d2
00000000002a88e4	fcsel	d1, d2, d1, mi
00000000002a88e8	fadd	d8, d0, d1
00000000002a88ec	ldrb	w8, [x20, #0x39]
00000000002a88f0	cbz	w8, 0x2a89b0
00000000002a88f4	ldrb	w8, [x23, #0x39]
00000000002a88f8	cbz	w8, 0x2a89b0
00000000002a88fc	ldrb	w8, [x20, #0x208]
00000000002a8900	cbnz	w8, 0x2a890c
00000000002a8904	mov	x0, x21
00000000002a8908	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a890c	ldrb	w8, [x20, #0x268]
00000000002a8910	cbnz	w8, 0x2a891c
00000000002a8914	mov	x0, x22
00000000002a8918	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a891c	add	x24, x23, #0x1f0
00000000002a8920	ldrb	w8, [x23, #0x208]
00000000002a8924	cbnz	w8, 0x2a8930
00000000002a8928	mov	x0, x24
00000000002a892c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a8930	add	x25, x23, #0x250
00000000002a8934	ldrb	w8, [x23, #0x268]
00000000002a8938	cbnz	w8, 0x2a8944
00000000002a893c	mov	x0, x25
00000000002a8940	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a8944	mov	x0, x21
00000000002a8948	mov	x1, x22
00000000002a894c	mov	x2, x24
00000000002a8950	mov	x3, x25
00000000002a8954	fmov	d0, d8
00000000002a8958	bl	__Z16CrossCheckPointsRKN2cs15PointTemplate3DIdEES3_S3_S3_d
00000000002a895c	tbz	w0, #0x0, 0x2a8974
00000000002a8960	str	x23, [sp, #0x68]
00000000002a8964	add	x1, sp, #0x68
00000000002a8968	add	x2, sp, #0x68
00000000002a896c	mov	x0, x19
00000000002a8970	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002a8974	ldr	x9, [x27, #0x8]
00000000002a8978	cbz	x9, 0x2a898c
00000000002a897c	mov	x8, x9
00000000002a8980	ldr	x9, [x9]
00000000002a8984	cbnz	x9, 0x2a897c
00000000002a8988	b	0x2a89a0
00000000002a898c	ldr	x8, [x27, #0x10]
00000000002a8990	ldr	x9, [x8]
00000000002a8994	cmp	x9, x27
00000000002a8998	mov	x27, x8
00000000002a899c	b.ne	0x2a898c
00000000002a89a0	mov	x27, x8
00000000002a89a4	cmp	x8, x26
00000000002a89a8	b.ne	0x2a87d4
00000000002a89ac	b	0x2a8a90
00000000002a89b0	ldr	x0, [x20, #0xf0]
00000000002a89b4	bl	__ZNK6CDAtom9IsLabeledEv
00000000002a89b8	cbz	w0, 0x2a89cc
00000000002a89bc	ldr	x8, [x20, #0xf0]
00000000002a89c0	ldr	x0, [x8, #0xf8]
00000000002a89c4	bl	__ZNK6CDText15IsMultiAttachedEv
00000000002a89c8	tbnz	w0, #0x0, 0x2a88fc
00000000002a89cc	ldr	x0, [x20, #0xf8]
00000000002a89d0	bl	__ZNK6CDAtom9IsLabeledEv
00000000002a89d4	cbz	w0, 0x2a89e8
00000000002a89d8	ldr	x8, [x20, #0xf8]
00000000002a89dc	ldr	x0, [x8, #0xf8]
00000000002a89e0	bl	__ZNK6CDText15IsMultiAttachedEv
00000000002a89e4	tbnz	w0, #0x0, 0x2a88fc
00000000002a89e8	ldr	x0, [x23, #0xf0]
00000000002a89ec	bl	__ZNK6CDAtom9IsLabeledEv
00000000002a89f0	cbz	w0, 0x2a8a04
00000000002a89f4	ldr	x8, [x23, #0xf0]
00000000002a89f8	ldr	x0, [x8, #0xf8]
00000000002a89fc	bl	__ZNK6CDText15IsMultiAttachedEv
00000000002a8a00	tbnz	w0, #0x0, 0x2a88fc
00000000002a8a04	ldr	x0, [x23, #0xf8]
00000000002a8a08	bl	__ZNK6CDAtom9IsLabeledEv
00000000002a8a0c	cbz	w0, 0x2a8a20
00000000002a8a10	ldr	x8, [x23, #0xf8]
00000000002a8a14	ldr	x0, [x8, #0xf8]
00000000002a8a18	bl	__ZNK6CDText15IsMultiAttachedEv
00000000002a8a1c	tbnz	w0, #0x0, 0x2a88fc
00000000002a8a20	ldr	x0, [x20, #0xf0]
00000000002a8a24	ldr	x8, [x0]
00000000002a8a28	ldr	x9, [x8, #0x1f8]
00000000002a8a2c	add	x8, sp, #0x68
00000000002a8a30	blr	x9
00000000002a8a34	ldr	x0, [x20, #0xf8]
00000000002a8a38	ldr	x8, [x0]
00000000002a8a3c	ldr	x9, [x8, #0x1f8]
00000000002a8a40	add	x8, sp, #0x50
00000000002a8a44	blr	x9
00000000002a8a48	ldr	x0, [x23, #0xf0]
00000000002a8a4c	ldr	x8, [x0]
00000000002a8a50	ldr	x9, [x8, #0x1f8]
00000000002a8a54	add	x8, sp, #0x38
00000000002a8a58	blr	x9
00000000002a8a5c	ldr	x0, [x23, #0xf8]
00000000002a8a60	ldr	x8, [x0]
00000000002a8a64	ldr	x9, [x8, #0x1f8]
00000000002a8a68	add	x8, sp, #0x20
00000000002a8a6c	blr	x9
00000000002a8a70	add	x0, sp, #0x68
00000000002a8a74	add	x1, sp, #0x50
00000000002a8a78	add	x2, sp, #0x38
00000000002a8a7c	add	x3, sp, #0x20
00000000002a8a80	fmov	d0, d8
00000000002a8a84	bl	__Z16CrossCheckPointsRKN2cs15PointTemplate3DIdEES3_S3_S3_d
00000000002a8a88	tbnz	w0, #0x0, 0x2a88fc
00000000002a8a8c	b	0x2a8974
00000000002a8a90	ldr	x1, [sp, #0x10]
00000000002a8a94	add	x0, sp, #0x8
00000000002a8a98	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a8a9c	ldp	x29, x30, [sp, #0x100]
00000000002a8aa0	ldp	x20, x19, [sp, #0xf0]
00000000002a8aa4	ldp	x22, x21, [sp, #0xe0]
00000000002a8aa8	ldp	x24, x23, [sp, #0xd0]
00000000002a8aac	ldp	x26, x25, [sp, #0xc0]
00000000002a8ab0	ldp	x28, x27, [sp, #0xb0]
00000000002a8ab4	ldp	d9, d8, [sp, #0xa0]
00000000002a8ab8	ldp	d11, d10, [sp, #0x90]
00000000002a8abc	add	sp, sp, #0x110
00000000002a8ac0	ret
00000000002a8ac4	mov	x20, x0
00000000002a8ac8	b	0x2a8adc
00000000002a8acc	mov	x20, x0
00000000002a8ad0	ldr	x1, [sp, #0x10]
00000000002a8ad4	add	x0, sp, #0x8
00000000002a8ad8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a8adc	ldr	x1, [x19, #0x8]
00000000002a8ae0	mov	x0, x19
00000000002a8ae4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a8ae8	mov	x0, x20
00000000002a8aec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK6CDBond4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：217 行

```asm
00000000002a408c	sub	sp, sp, #0x90
00000000002a4090	stp	d9, d8, [sp, #0x20]
00000000002a4094	stp	x28, x27, [sp, #0x30]
00000000002a4098	stp	x26, x25, [sp, #0x40]
00000000002a409c	stp	x24, x23, [sp, #0x50]
00000000002a40a0	stp	x22, x21, [sp, #0x60]
00000000002a40a4	stp	x20, x19, [sp, #0x70]
00000000002a40a8	stp	x29, x30, [sp, #0x80]
00000000002a40ac	add	x29, sp, #0x80
00000000002a40b0	mov	x20, x1
00000000002a40b4	mov	x19, x0
00000000002a40b8	ldr	x8, [x0]
00000000002a40bc	ldr	x8, [x8, #0xc0]
00000000002a40c0	blr	x8
00000000002a40c4	cbz	w0, 0x2a418c
00000000002a40c8	ldr	x8, [x19]
00000000002a40cc	ldr	x9, [x8, #0x1d0]
00000000002a40d0	mov	x8, sp
00000000002a40d4	mov	x0, x19
00000000002a40d8	blr	x9
00000000002a40dc	mov	x0, x19
00000000002a40e0	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a40e4	ldp	d2, d1, [sp]
00000000002a40e8	fsub	d3, d1, d0
00000000002a40ec	fsub	d4, d2, d0
00000000002a40f0	ldr	d1, [sp, #0x18]
00000000002a40f4	fadd	d5, d0, d1
00000000002a40f8	ldp	d6, d1, [x20]
00000000002a40fc	adrp	x8, 740 ; 0x588000
00000000002a4100	ldr	d2, [x8, #0x3a0]
00000000002a4104	fadd	d7, d6, d2
00000000002a4108	fadd	d5, d5, d2
00000000002a410c	fadd	d16, d1, d2
00000000002a4110	fcmp	d3, d7
00000000002a4114	fccmp	d5, d6, #0x4, ls
00000000002a4118	fccmp	d4, d16, #0x2, gt
00000000002a411c	b.hi	0x2a418c
00000000002a4120	ldr	d3, [sp, #0x10]
00000000002a4124	fadd	d0, d0, d3
00000000002a4128	fadd	d0, d0, d2
00000000002a412c	fcmp	d0, d1
00000000002a4130	b.le	0x2a418c
00000000002a4134	ldr	x0, [x19, #0xf0]
00000000002a4138	ldr	x8, [x0]
00000000002a413c	ldr	x8, [x8, #0xc0]
00000000002a4140	blr	x8
00000000002a4144	cbz	w0, 0x2a4160
00000000002a4148	ldr	x0, [x19, #0xf0]
00000000002a414c	ldr	x8, [x0]
00000000002a4150	ldr	x8, [x8, #0x280]
00000000002a4154	mov	x1, x20
00000000002a4158	blr	x8
00000000002a415c	tbnz	w0, #0x0, 0x2a418c
00000000002a4160	ldr	x0, [x19, #0xf8]
00000000002a4164	ldr	x8, [x0]
00000000002a4168	ldr	x8, [x8, #0xc0]
00000000002a416c	blr	x8
00000000002a4170	cbz	w0, 0x2a41b8
00000000002a4174	ldr	x0, [x19, #0xf8]
00000000002a4178	ldr	x8, [x0]
00000000002a417c	ldr	x8, [x8, #0x280]
00000000002a4180	mov	x1, x20
00000000002a4184	blr	x8
00000000002a4188	tbz	w0, #0x0, 0x2a41b8
00000000002a418c	mov	w22, #0x0
00000000002a4190	mov	x0, x22
00000000002a4194	ldp	x29, x30, [sp, #0x80]
00000000002a4198	ldp	x20, x19, [sp, #0x70]
00000000002a419c	ldp	x22, x21, [sp, #0x60]
00000000002a41a0	ldp	x24, x23, [sp, #0x50]
00000000002a41a4	ldp	x26, x25, [sp, #0x40]
00000000002a41a8	ldp	x28, x27, [sp, #0x30]
00000000002a41ac	ldp	d9, d8, [sp, #0x20]
00000000002a41b0	add	sp, sp, #0x90
00000000002a41b4	ret
00000000002a41b8	ldrb	w8, [x19, #0x128]
00000000002a41bc	cbz	w8, 0x2a41d4
00000000002a41c0	mov	x0, x19
00000000002a41c4	mov	x1, x20
00000000002a41c8	bl	__ZNK6CDBond14NearRoutedBondERKN2cs15PointTemplate3DIdEE
00000000002a41cc	mov	x22, x0
00000000002a41d0	b	0x2a4190
00000000002a41d4	ldr	w8, [x19, #0x10c]
00000000002a41d8	cmp	w8, #0x1
00000000002a41dc	b.ne	0x2a432c
00000000002a41e0	ldrb	w8, [x19, #0x108]
00000000002a41e4	cmp	w8, #0x1
00000000002a41e8	b.ne	0x2a43a0
00000000002a41ec	ldr	w8, [x19, #0x124]
00000000002a41f0	sub	w8, w8, #0x2
00000000002a41f4	cmp	w8, #0x2
00000000002a41f8	b.hi	0x2a43a0
00000000002a41fc	add	x21, x19, #0x350
00000000002a4200	ldrb	w8, [x19, #0x368]
00000000002a4204	cbnz	w8, 0x2a4210
00000000002a4208	mov	x0, x21
00000000002a420c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4210	ldr	x9, [x19, #0x358]
00000000002a4214	ldr	x8, [x19, #0x350]
00000000002a4218	sub	x9, x9, x8
00000000002a421c	cmp	x9, #0x58
00000000002a4220	b.ne	0x2a432c
00000000002a4224	ldrb	w9, [x19, #0x368]
00000000002a4228	cbnz	w9, 0x2a4238
00000000002a422c	mov	x0, x21
00000000002a4230	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4234	ldr	x8, [x21]
00000000002a4238	ldp	x8, x9, [x8, #0x40]
00000000002a423c	sub	x8, x9, x8
00000000002a4240	asr	x8, x8, #3
00000000002a4244	mov	x24, #-0x5555555555555556
00000000002a4248	movk	x24, #0xaaab
00000000002a424c	mul	x8, x8, x24
00000000002a4250	cmp	x8, #0xc
00000000002a4254	b.lo	0x2a432c
00000000002a4258	mov	x25, #0x0
00000000002a425c	mov	x26, #0x0
00000000002a4260	mov	x27, #-0x3
00000000002a4264	mov	x28, #-0x3
00000000002a4268	ldrb	w8, [x19, #0x368]
00000000002a426c	cbnz	w8, 0x2a4278
00000000002a4270	mov	x0, x21
00000000002a4274	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4278	ldr	x8, [x21]
00000000002a427c	ldp	x8, x9, [x8, #0x40]
00000000002a4280	sub	x9, x9, x8
00000000002a4284	asr	x9, x9, #3
00000000002a4288	madd	x9, x9, x24, x28
00000000002a428c	add	x27, x27, #0x3
00000000002a4290	cmp	x27, x9
00000000002a4294	cset	w22, lo
00000000002a4298	b.hs	0x2a4190
00000000002a429c	ldrb	w9, [x19, #0x368]
00000000002a42a0	cbz	w9, 0x2a42ac
00000000002a42a4	add	x23, x8, x25
00000000002a42a8	b	0x2a42dc
00000000002a42ac	mov	x0, x21
00000000002a42b0	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a42b4	ldrb	w9, [x19, #0x368]
00000000002a42b8	ldr	x8, [x19, #0x350]
00000000002a42bc	ldr	x8, [x8, #0x40]
00000000002a42c0	mov	w10, #0x18
00000000002a42c4	madd	x23, x26, x10, x8
00000000002a42c8	cbnz	w9, 0x2a42dc
00000000002a42cc	mov	x0, x21
00000000002a42d0	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a42d4	ldr	x8, [x21]
00000000002a42d8	ldr	x8, [x8, #0x40]
00000000002a42dc	add	x8, x8, x25
00000000002a42e0	add	x2, x8, #0x48
00000000002a42e4	mov	x0, x20
00000000002a42e8	mov	x1, x23
00000000002a42ec	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000002a42f0	fmov	d8, d0
00000000002a42f4	ldrb	w8, [x19, #0x368]
00000000002a42f8	cbnz	w8, 0x2a4304
00000000002a42fc	mov	x0, x21
00000000002a4300	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4304	add	x25, x25, #0x48
00000000002a4308	add	x26, x26, #0x3
00000000002a430c	ldr	x8, [x19, #0x350]
00000000002a4310	ldr	d9, [x8, #0x30]
00000000002a4314	mov	x0, x19
00000000002a4318	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a431c	fadd	d0, d9, d0
00000000002a4320	fcmp	d8, d0
00000000002a4324	b.pl	0x2a4268
00000000002a4328	b	0x2a4190
00000000002a432c	add	x21, x19, #0x350
00000000002a4330	ldrb	w8, [x19, #0x368]
00000000002a4334	cbnz	w8, 0x2a4340
00000000002a4338	mov	x0, x21
00000000002a433c	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4340	ldr	x8, [x19, #0x350]
00000000002a4344	mov	x22, x8
00000000002a4348	ldrb	w8, [x19, #0x368]
00000000002a434c	cbnz	w8, 0x2a4358
00000000002a4350	mov	x0, x21
00000000002a4354	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4358	ldr	x23, [x19, #0x358]
00000000002a435c	cmp	x22, x23
00000000002a4360	b.eq	0x2a4394
00000000002a4364	add	x2, x22, #0x18
00000000002a4368	mov	x0, x20
00000000002a436c	mov	x1, x22
00000000002a4370	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000002a4374	fmov	d8, d0
00000000002a4378	ldr	d9, [x22, #0x30]
00000000002a437c	mov	x0, x19
00000000002a4380	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a4384	fadd	d0, d9, d0
00000000002a4388	add	x8, x22, #0x58
00000000002a438c	fcmp	d8, d0
00000000002a4390	b.pl	0x2a4344
00000000002a4394	cmp	x22, x23
00000000002a4398	cset	w22, ne
00000000002a439c	b	0x2a4190
00000000002a43a0	add	x21, x19, #0x1f0
00000000002a43a4	ldrb	w8, [x19, #0x208]
00000000002a43a8	cbnz	w8, 0x2a43b4
00000000002a43ac	mov	x0, x21
00000000002a43b0	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a43b4	add	x22, x19, #0x250
00000000002a43b8	ldrb	w8, [x19, #0x268]
00000000002a43bc	cbnz	w8, 0x2a43c8
00000000002a43c0	mov	x0, x22
00000000002a43c4	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a43c8	mov	x0, x20
00000000002a43cc	mov	x1, x21
00000000002a43d0	mov	x2, x22
00000000002a43d4	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000002a43d8	fmov	d8, d0
00000000002a43dc	mov	x0, x19
00000000002a43e0	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a43e4	fcmp	d8, d0
00000000002a43e8	cset	w22, mi
00000000002a43ec	b	0x2a4190
```

### `CDBond::GetDescription() const`

- **符号原名**：`__ZNK6CDBond14GetDescriptionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：211 行

```asm
00000000002a5470	sub	sp, sp, #0x40
00000000002a5474	stp	x20, x19, [sp, #0x20]
00000000002a5478	stp	x29, x30, [sp, #0x30]
00000000002a547c	add	x29, sp, #0x30
00000000002a5480	mov	x20, x0
00000000002a5484	mov	x19, x8
00000000002a5488	bl	__ZNK8CDObject14GetDescriptionEv
00000000002a548c	ldr	x8, [x20]
00000000002a5490	ldr	x8, [x8, #0xc0]
00000000002a5494	mov	x0, x20
00000000002a5498	blr	x8
00000000002a549c	cbz	w0, 0x2a5714
00000000002a54a0	mov	w0, #0x20
00000000002a54a4	bl	__Z18IsFeatureAvailable7Feature
00000000002a54a8	cbz	w0, 0x2a556c
00000000002a54ac	ldr	w8, [x20, #0x10c]
00000000002a54b0	cmp	w8, #0x1
00000000002a54b4	b.ne	0x2a556c
00000000002a54b8	ldrb	w8, [x20, #0x108]
00000000002a54bc	sub	w8, w8, #0xe
00000000002a54c0	cmp	w8, #0x3
00000000002a54c4	b.hi	0x2a556c
00000000002a54c8	adrp	x9, 751 ; 0x594000
00000000002a54cc	add	x9, x9, #0xb40
00000000002a54d0	adr	x10, #16
00000000002a54d4	ldrb	w11, [x9, x8]
00000000002a54d8	add	x10, x10, x11, lsl #2
00000000002a54dc	br	x10
00000000002a54e0	adrp	x1, 899 ; 0x628000
00000000002a54e4	add	x1, x1, #0xa4e ; literal pool for: "Bond may be of any order"
00000000002a54e8	add	x0, sp, #0x8
00000000002a54ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a54f0	add	x1, sp, #0x8
00000000002a54f4	mov	x0, x19
00000000002a54f8	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a54fc	b	0x2a555c
00000000002a5500	adrp	x1, 899 ; 0x628000
00000000002a5504	add	x1, x1, #0xa7d ; literal pool for: "Double or aromatic bond"
00000000002a5508	add	x0, sp, #0x8
00000000002a550c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5510	add	x1, sp, #0x8
00000000002a5514	mov	x0, x19
00000000002a5518	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a551c	b	0x2a555c
00000000002a5520	adrp	x1, 899 ; 0x628000
00000000002a5524	add	x1, x1, #0xa95 ; literal pool for: "Single or aromatic bond"
00000000002a5528	add	x0, sp, #0x8
00000000002a552c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5530	add	x1, sp, #0x8
00000000002a5534	mov	x0, x19
00000000002a5538	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a553c	b	0x2a555c
00000000002a5540	adrp	x1, 899 ; 0x628000
00000000002a5544	add	x1, x1, #0xa67 ; literal pool for: "Single or double bond"
00000000002a5548	add	x0, sp, #0x8
00000000002a554c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5550	add	x1, sp, #0x8
00000000002a5554	mov	x0, x19
00000000002a5558	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a555c	ldrsb	w8, [sp, #0x1f]
00000000002a5560	tbz	w8, #0x1f, 0x2a556c
00000000002a5564	ldr	x0, [sp, #0x8]
00000000002a5568	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a556c	ldr	w8, [x20, #0x114]
00000000002a5570	sub	w8, w8, #0x1
00000000002a5574	cmp	w8, #0x6
00000000002a5578	b.hi	0x2a5680
00000000002a557c	adrp	x9, 751 ; 0x594000
00000000002a5580	add	x9, x9, #0xb44
00000000002a5584	adr	x10, #16
00000000002a5588	ldrb	w11, [x9, x8]
00000000002a558c	add	x10, x10, x11, lsl #2
00000000002a5590	br	x10
00000000002a5594	adrp	x1, 899 ; 0x628000
00000000002a5598	add	x1, x1, #0xaad ; literal pool for: "Bond is part of the reaction center"
00000000002a559c	add	x0, sp, #0x8
00000000002a55a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a55a4	add	x1, sp, #0x8
00000000002a55a8	mov	x0, x19
00000000002a55ac	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a55b0	b	0x2a5670
00000000002a55b4	adrp	x1, 899 ; 0x628000
00000000002a55b8	add	x1, x1, #0xb65 ; literal pool for: "Bond is not part of the reaction center"
00000000002a55bc	add	x0, sp, #0x8
00000000002a55c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a55c4	add	x1, sp, #0x8
00000000002a55c8	mov	x0, x19
00000000002a55cc	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a55d0	b	0x2a5670
00000000002a55d4	adrp	x1, 899 ; 0x628000
00000000002a55d8	add	x1, x1, #0xad1 ; literal pool for: "Bond must be made or broken during the reaction"
00000000002a55dc	add	x0, sp, #0x8
00000000002a55e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a55e4	add	x1, sp, #0x8
00000000002a55e8	mov	x0, x19
00000000002a55ec	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a55f0	b	0x2a5670
00000000002a55f4	adrp	x1, 899 ; 0x628000
00000000002a55f8	add	x1, x1, #0xb01 ; literal pool for: "Bond type must change during the reaction"
00000000002a55fc	add	x0, sp, #0x8
00000000002a5600	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5604	add	x1, sp, #0x8
00000000002a5608	mov	x0, x19
00000000002a560c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a5610	b	0x2a5670
00000000002a5614	adrp	x1, 899 ; 0x628000
00000000002a5618	add	x1, x1, #0xb2b ; literal pool for: "Bond must be made or its type changed during the reaction"
00000000002a561c	add	x0, sp, #0x8
00000000002a5620	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5624	add	x1, sp, #0x8
00000000002a5628	mov	x0, x19
00000000002a562c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a5630	b	0x2a5670
00000000002a5634	adrp	x1, 899 ; 0x628000
00000000002a5638	add	x1, x1, #0xb8d ; literal pool for: "Bond does not change during the reaction"
00000000002a563c	add	x0, sp, #0x8
00000000002a5640	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5644	add	x1, sp, #0x8
00000000002a5648	mov	x0, x19
00000000002a564c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a5650	b	0x2a5670
00000000002a5654	adrp	x1, 899 ; 0x628000
00000000002a5658	add	x1, x1, #0xbb6 ; literal pool for: "Bond's participation during the reaction is unknown"
00000000002a565c	add	x0, sp, #0x8
00000000002a5660	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5664	add	x1, sp, #0x8
00000000002a5668	mov	x0, x19
00000000002a566c	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a5670	ldrsb	w8, [sp, #0x1f]
00000000002a5674	tbz	w8, #0x1f, 0x2a5680
00000000002a5678	ldr	x0, [sp, #0x8]
00000000002a567c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a5680	mov	w0, #0x20
00000000002a5684	bl	__Z18IsFeatureAvailable7Feature
00000000002a5688	cbz	w0, 0x2a5714
00000000002a568c	ldr	w8, [x20, #0x110]
00000000002a5690	cmp	w8, #0x3
00000000002a5694	b.eq	0x2a56c8
00000000002a5698	cmp	w8, #0x2
00000000002a569c	b.eq	0x2a56e8
00000000002a56a0	cmp	w8, #0x1
00000000002a56a4	b.ne	0x2a5714
00000000002a56a8	adrp	x1, 899 ; 0x628000
00000000002a56ac	add	x1, x1, #0xbea ; literal pool for: "Bond must be in a ring"
00000000002a56b0	add	x0, sp, #0x8
00000000002a56b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a56b8	add	x1, sp, #0x8
00000000002a56bc	mov	x0, x19
00000000002a56c0	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a56c4	b	0x2a5704
00000000002a56c8	adrp	x1, 899 ; 0x628000
00000000002a56cc	add	x1, x1, #0xc31 ; literal pool for: "Bond may be in a ring or a chain"
00000000002a56d0	add	x0, sp, #0x8
00000000002a56d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a56d8	add	x1, sp, #0x8
00000000002a56dc	mov	x0, x19
00000000002a56e0	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a56e4	b	0x2a5704
00000000002a56e8	adrp	x1, 899 ; 0x628000
00000000002a56ec	add	x1, x1, #0xc01 ; literal pool for: "Bond must not be in a ring (is in a chain only)"
00000000002a56f0	add	x0, sp, #0x8
00000000002a56f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a56f8	add	x1, sp, #0x8
00000000002a56fc	mov	x0, x19
00000000002a5700	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a5704	ldrsb	w8, [sp, #0x1f]
00000000002a5708	tbz	w8, #0x1f, 0x2a5714
00000000002a570c	ldr	x0, [sp, #0x8]
00000000002a5710	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a5714	ldp	x29, x30, [sp, #0x30]
00000000002a5718	ldp	x20, x19, [sp, #0x20]
00000000002a571c	add	sp, sp, #0x40
00000000002a5720	ret
00000000002a5724	b	0x2a5774
00000000002a5728	b	0x2a5774
00000000002a572c	b	0x2a57a8
00000000002a5730	b	0x2a5774
00000000002a5734	b	0x2a57a8
00000000002a5738	b	0x2a5774
00000000002a573c	b	0x2a57a8
00000000002a5740	b	0x2a57a8
00000000002a5744	b	0x2a5774
00000000002a5748	b	0x2a57a8
00000000002a574c	b	0x2a5774
00000000002a5750	b	0x2a57a8
00000000002a5754	b	0x2a5774
00000000002a5758	b	0x2a57a8
00000000002a575c	b	0x2a5774
00000000002a5760	b	0x2a5774
00000000002a5764	b	0x2a5774
00000000002a5768	b	0x2a5774
00000000002a576c	b	0x2a5774
00000000002a5770	b	0x2a5774
00000000002a5774	mov	x20, x0
00000000002a5778	ldrsb	w8, [sp, #0x1f]
00000000002a577c	tbz	w8, #0x1f, 0x2a57ac
00000000002a5780	ldr	x0, [sp, #0x8]
00000000002a5784	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a5788	b	0x2a57ac
00000000002a578c	b	0x2a57a8
00000000002a5790	b	0x2a57a8
00000000002a5794	b	0x2a57a8
00000000002a5798	b	0x2a57a8
00000000002a579c	b	0x2a57a8
00000000002a57a0	b	0x2a57a8
00000000002a57a4	b	0x2a57a8
00000000002a57a8	mov	x20, x0
00000000002a57ac	mov	x0, x19
00000000002a57b0	bl	__ZN19CDObjectDescriptionD1Ev
00000000002a57b4	mov	x0, x20
00000000002a57b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::ShouldBeReversed() const`

- **符号原名**：`__ZNK6CDBond16ShouldBeReversedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：207 行

```asm
00000000002ad948	sub	sp, sp, #0x100
00000000002ad94c	stp	x22, x21, [sp, #0xd0]
00000000002ad950	stp	x20, x19, [sp, #0xe0]
00000000002ad954	stp	x29, x30, [sp, #0xf0]
00000000002ad958	add	x29, sp, #0xf0
00000000002ad95c	mov	x19, x0
00000000002ad960	ldr	x0, [x0, #0xf0]
00000000002ad964	bl	__ZNK6CDAtom9IsLabeledEv
00000000002ad968	tbz	w0, #0x0, 0x2ad974
00000000002ad96c	mov	w20, #0x0
00000000002ad970	b	0x2ad980
00000000002ad974	ldr	x0, [x19, #0xf8]
00000000002ad978	bl	__ZNK6CDAtom9IsLabeledEv
00000000002ad97c	mov	x20, x0
00000000002ad980	ldr	x0, [x19, #0xf0]
00000000002ad984	bl	__ZNK6CDAtom9IsLabeledEv
00000000002ad988	cbz	w0, 0x2adc58
00000000002ad98c	ldr	x0, [x19, #0xf8]
00000000002ad990	bl	__ZNK6CDAtom9IsLabeledEv
00000000002ad994	eor	w8, w0, #0x1
00000000002ad998	orr	w8, w20, w8
00000000002ad99c	tbnz	w8, #0x0, 0x2adc58
00000000002ad9a0	ldr	x8, [x19, #0xf0]
00000000002ad9a4	ldr	x8, [x8, #0xf8]
00000000002ad9a8	ldr	x0, [x8, #0x1b0]
00000000002ad9ac	cbz	x0, 0x2ad9d0
00000000002ad9b0	adrp	x1, 1007 ; 0x69c000
00000000002ad9b4	add	x1, x1, #0x570
00000000002ad9b8	adrp	x2, 1007 ; 0x69c000
00000000002ad9bc	add	x2, x2, #0x610
00000000002ad9c0	mov	x3, #0x0
00000000002ad9c4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002ad9c8	mov	x20, x0
00000000002ad9cc	b	0x2ad9d4
00000000002ad9d0	mov	x20, #0x0
00000000002ad9d4	ldr	x8, [x19, #0xf8]
00000000002ad9d8	ldr	x8, [x8, #0xf8]
00000000002ad9dc	ldr	x0, [x8, #0x1b0]
00000000002ad9e0	cbz	x0, 0x2ada08
00000000002ad9e4	adrp	x1, 1007 ; 0x69c000
00000000002ad9e8	add	x1, x1, #0x570
00000000002ad9ec	adrp	x2, 1007 ; 0x69c000
00000000002ad9f0	add	x2, x2, #0x610
00000000002ad9f4	mov	x3, #0x0
00000000002ad9f8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002ad9fc	mov	x19, x0
00000000002ada00	cbnz	x20, 0x2ada10
00000000002ada04	b	0x2ada84
00000000002ada08	mov	x19, #0x0
00000000002ada0c	cbz	x20, 0x2ada84
00000000002ada10	ldr	x8, [x20]
00000000002ada14	ldr	x8, [x8, #0x20]
00000000002ada18	mov	x0, x20
00000000002ada1c	blr	x8
00000000002ada20	cmp	w0, #0x1
00000000002ada24	b.ne	0x2ada84
00000000002ada28	ldp	x8, x9, [x20, #0x8]
00000000002ada2c	add	x10, x20, #0x100
00000000002ada30	cmp	x8, x9
00000000002ada34	csel	x1, x10, x8, eq
00000000002ada38	mov	x20, sp
00000000002ada3c	mov	x0, sp
00000000002ada40	bl	__ZN12AtomTabEntryC2ERKS_
00000000002ada44	ldrsh	w21, [sp, #0x18]
00000000002ada48	ldr	x0, [sp, #0xb8]
00000000002ada4c	cbz	x0, 0x2ada58
00000000002ada50	str	x0, [sp, #0xc0]
00000000002ada54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ada58	add	x0, x20, #0x60
00000000002ada5c	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000002ada60	ldr	x0, [sp, #0x38]
00000000002ada64	cbz	x0, 0x2ada70
00000000002ada68	str	x0, [sp, #0x40]
00000000002ada6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ada70	ldrsb	w8, [sp, #0x17]
00000000002ada74	tbz	w8, #0x1f, 0x2ada88
00000000002ada78	ldr	x0, [sp]
00000000002ada7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ada80	b	0x2ada88
00000000002ada84	mov	w21, #0x0
00000000002ada88	cbz	x19, 0x2adb04
00000000002ada8c	ldr	x8, [x19]
00000000002ada90	ldr	x8, [x8, #0x20]
00000000002ada94	mov	x0, x19
00000000002ada98	blr	x8
00000000002ada9c	cmp	w0, #0x1
00000000002adaa0	b.ne	0x2adb00
00000000002adaa4	ldp	x8, x9, [x19, #0x8]
00000000002adaa8	add	x10, x19, #0x100
00000000002adaac	cmp	x8, x9
00000000002adab0	csel	x1, x10, x8, eq
00000000002adab4	mov	x20, sp
00000000002adab8	mov	x0, sp
00000000002adabc	bl	__ZN12AtomTabEntryC2ERKS_
00000000002adac0	ldrsh	w19, [sp, #0x18]
00000000002adac4	ldr	x0, [sp, #0xb8]
00000000002adac8	cbz	x0, 0x2adad4
00000000002adacc	str	x0, [sp, #0xc0]
00000000002adad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002adad4	add	x0, x20, #0x60
00000000002adad8	bl	0x5746f0 ; symbol stub for: __ZN5ccSetD1Ev
00000000002adadc	ldr	x0, [sp, #0x38]
00000000002adae0	cbz	x0, 0x2adaec
00000000002adae4	str	x0, [sp, #0x40]
00000000002adae8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002adaec	ldrsb	w8, [sp, #0x17]
00000000002adaf0	tbz	w8, #0x1f, 0x2adb04
00000000002adaf4	ldr	x0, [sp]
00000000002adaf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002adafc	b	0x2adb04
00000000002adb00	mov	w19, #0x0
00000000002adb04	cmp	w21, #0x0
00000000002adb08	ccmp	w19, #0x0, #0x0, ne
00000000002adb0c	cset	w20, eq
00000000002adb10	cbz	w21, 0x2adc58
00000000002adb14	tbnz	w20, #0x0, 0x2adc58
00000000002adb18	cbz	w19, 0x2adc58
00000000002adb1c	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000002adb20	cmp	w21, #0xa
00000000002adb24	b.gt	0x2adb34
00000000002adb28	sub	w8, w21, #0x3
00000000002adb2c	cmp	w8, #0x2
00000000002adb30	b	0x2adb64
00000000002adb34	sub	w8, w21, #0x25
00000000002adb38	mov	w20, #0x1
00000000002adb3c	cmp	w8, #0xf
00000000002adb40	b.lo	0x2adb68
00000000002adb44	cmp	w21, #0xe
00000000002adb48	b.lo	0x2adb68
00000000002adb4c	sub	w8, w21, #0x13
00000000002adb50	cmp	w8, #0xe
00000000002adb54	b.lo	0x2adb68
00000000002adb58	sub	w8, w21, #0x37
00000000002adb5c	cmp	w21, #0x56
00000000002adb60	ccmp	w8, #0x1e, #0x0, ls
00000000002adb64	cset	w20, lo
00000000002adb68	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000002adb6c	cmp	w19, #0xa
00000000002adb70	b.gt	0x2adb80
00000000002adb74	sub	w8, w19, #0x3
00000000002adb78	cmp	w8, #0x2
00000000002adb7c	b	0x2adbac
00000000002adb80	sub	w8, w19, #0x25
00000000002adb84	cmp	w8, #0xf
00000000002adb88	b.lo	0x2adbd0
00000000002adb8c	cmp	w19, #0xe
00000000002adb90	b.lo	0x2adbd0
00000000002adb94	sub	w8, w19, #0x13
00000000002adb98	cmp	w8, #0xd
00000000002adb9c	b.ls	0x2adbd0
00000000002adba0	sub	w8, w19, #0x37
00000000002adba4	cmp	w19, #0x56
00000000002adba8	ccmp	w8, #0x1e, #0x0, ls
00000000002adbac	cset	w8, lo
00000000002adbb0	cbz	w20, 0x2adbc0
00000000002adbb4	cbnz	w8, 0x2adbc0
00000000002adbb8	mov	w20, #0x1
00000000002adbbc	b	0x2adc58
00000000002adbc0	cmp	w20, w8
00000000002adbc4	b.eq	0x2adbd4
00000000002adbc8	mov	w20, #0x0
00000000002adbcc	b	0x2adc58
00000000002adbd0	tbz	w20, #0x0, 0x2adbc8
00000000002adbd4	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000002adbd8	mov	w20, #0x1
00000000002adbdc	cmp	w21, #0x34
00000000002adbe0	b.hi	0x2adc08
00000000002adbe4	mov	w8, w21
00000000002adbe8	mov	w9, #0x1
00000000002adbec	lsl	x8, x9, x8
00000000002adbf0	mov	x9, #0x100
00000000002adbf4	movk	x9, #0x1, lsl #16
00000000002adbf8	movk	x9, #0x4, lsl #32
00000000002adbfc	movk	x9, #0x10, lsl #48
00000000002adc00	tst	x8, x9
00000000002adc04	b.ne	0x2adc14
00000000002adc08	cmp	w21, #0x54
00000000002adc0c	b.eq	0x2adc14
00000000002adc10	mov	w20, #0x0
00000000002adc14	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000002adc18	mov	w8, #0x1
00000000002adc1c	cmp	w19, #0x34
00000000002adc20	b.hi	0x2adc70
00000000002adc24	mov	w9, w19
00000000002adc28	mov	w10, #0x1
00000000002adc2c	lsl	x9, x10, x9
00000000002adc30	mov	x10, #0x100
00000000002adc34	movk	x10, #0x1, lsl #16
00000000002adc38	movk	x10, #0x4, lsl #32
00000000002adc3c	movk	x10, #0x10, lsl #48
00000000002adc40	tst	x9, x10
00000000002adc44	b.eq	0x2adc70
00000000002adc48	eor	w8, w20, w8
00000000002adc4c	cmp	w21, w19
00000000002adc50	cset	w9, lt
00000000002adc54	bic	w20, w9, w8
00000000002adc58	mov	x0, x20
00000000002adc5c	ldp	x29, x30, [sp, #0xf0]
00000000002adc60	ldp	x20, x19, [sp, #0xe0]
00000000002adc64	ldp	x22, x21, [sp, #0xd0]
00000000002adc68	add	sp, sp, #0x100
00000000002adc6c	ret
00000000002adc70	cmp	w19, #0x54
00000000002adc74	b.eq	0x2adc48
00000000002adc78	tbnz	w20, #0x0, 0x2adbb8
00000000002adc7c	mov	w8, #0x0
00000000002adc80	b	0x2adc48
```

### `CDBond::DrawWholeBondHoverHighlight() const`

- **符号原名**：`__ZNK6CDBond27DrawWholeBondHoverHighlightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：193 行

```asm
00000000002a4a04	sub	sp, sp, #0xa0
00000000002a4a08	stp	x22, x21, [sp, #0x70]
00000000002a4a0c	stp	x20, x19, [sp, #0x80]
00000000002a4a10	stp	x29, x30, [sp, #0x90]
00000000002a4a14	add	x29, sp, #0x90
00000000002a4a18	mov	x20, x0
00000000002a4a1c	ldr	x0, [x0, #0x70]
00000000002a4a20	bl	__ZNK4Page7GetPortEv
00000000002a4a24	cbz	x0, 0x2a4b48
00000000002a4a28	mov	x19, x0
00000000002a4a2c	add	x8, sp, #0x48
00000000002a4a30	bl	__ZNK10CwPortBase12GetBackColorEv
00000000002a4a34	bl	__ZN17LocatableServiceTI18EnvironmentServiceE10GetServiceEv
00000000002a4a38	add	x8, sp, #0x38
00000000002a4a3c	add	x1, sp, #0x48
00000000002a4a40	bl	__ZNK18EnvironmentService28GetContrastingSelectionColorERK7CDColor
00000000002a4a44	ldr	x8, [x19]
00000000002a4a48	ldr	x8, [x8, #0x30]
00000000002a4a4c	add	x1, sp, #0x38
00000000002a4a50	mov	x0, x19
00000000002a4a54	blr	x8
00000000002a4a58	ldr	x8, [x19]
00000000002a4a5c	ldr	x8, [x8, #0x68]
00000000002a4a60	mov	x0, x19
00000000002a4a64	blr	x8
00000000002a4a68	mov	x0, x20
00000000002a4a6c	mov	x1, x19
00000000002a4a70	bl	__ZNK6CDBond16AddOutlineToPathER10CwPortBase
00000000002a4a74	ldr	x8, [x19]
00000000002a4a78	ldr	x8, [x8, #0x98]
00000000002a4a7c	mov	x0, x19
00000000002a4a80	blr	x8
00000000002a4a84	ldr	x21, [x20, #0xf0]
00000000002a4a88	cbz	x21, 0x2a4bac
00000000002a4a8c	ldr	x20, [x20, #0xf8]
00000000002a4a90	cbz	x20, 0x2a4c10
00000000002a4a94	ldr	x8, [x21]
00000000002a4a98	ldr	x8, [x8, #0x440]
00000000002a4a9c	mov	x0, x21
00000000002a4aa0	blr	x8
00000000002a4aa4	cbz	w0, 0x2a4ae4
00000000002a4aa8	str	xzr, [sp, #0x8]
00000000002a4aac	mov	w8, #0x1
00000000002a4ab0	strb	w8, [sp, #0xc]
00000000002a4ab4	mov	x8, #0x10000000000000
00000000002a4ab8	dup.2d	v1, x8
00000000002a4abc	mov	x8, #0x7fefffffffffffff
00000000002a4ac0	dup.2d	v0, x8
00000000002a4ac4	stp	q1, q0, [sp, #0x10]
00000000002a4ac8	str	xzr, [sp, #0x30]
00000000002a4acc	ldr	x8, [x21]
00000000002a4ad0	ldr	x8, [x8, #0x238]
00000000002a4ad4	add	x2, sp, #0x8
00000000002a4ad8	mov	x0, x21
00000000002a4adc	mov	x1, x19
00000000002a4ae0	blr	x8
00000000002a4ae4	ldr	x8, [x20]
00000000002a4ae8	ldr	x8, [x8, #0x440]
00000000002a4aec	mov	x0, x20
00000000002a4af0	blr	x8
00000000002a4af4	cbz	w0, 0x2a4b34
00000000002a4af8	str	xzr, [sp, #0x8]
00000000002a4afc	mov	w8, #0x1
00000000002a4b00	strb	w8, [sp, #0xc]
00000000002a4b04	mov	x8, #0x10000000000000
00000000002a4b08	dup.2d	v1, x8
00000000002a4b0c	mov	x8, #0x7fefffffffffffff
00000000002a4b10	dup.2d	v0, x8
00000000002a4b14	stp	q1, q0, [sp, #0x10]
00000000002a4b18	str	xzr, [sp, #0x30]
00000000002a4b1c	ldr	x8, [x20]
00000000002a4b20	ldr	x8, [x8, #0x238]
00000000002a4b24	add	x2, sp, #0x8
00000000002a4b28	mov	x0, x20
00000000002a4b2c	mov	x1, x19
00000000002a4b30	blr	x8
00000000002a4b34	ldp	x29, x30, [sp, #0x90]
00000000002a4b38	ldp	x20, x19, [sp, #0x80]
00000000002a4b3c	ldp	x22, x21, [sp, #0x70]
00000000002a4b40	add	sp, sp, #0xa0
00000000002a4b44	ret
00000000002a4b48	mov	w0, #0x20
00000000002a4b4c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002a4b50	mov	x19, x0
00000000002a4b54	adrp	x1, 898 ; 0x626000
00000000002a4b58	add	x1, x1, #0xc1a ; literal pool for: "port"
00000000002a4b5c	add	x0, sp, #0x8
00000000002a4b60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a4b64	adrp	x1, 900 ; 0x628000
00000000002a4b68	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002a4b6c	sub	x0, x29, #0x38
00000000002a4b70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a4b74	mov	w21, #0x1
00000000002a4b78	add	x1, sp, #0x8
00000000002a4b7c	sub	x2, x29, #0x38
00000000002a4b80	mov	x0, x19
00000000002a4b84	mov	w3, #0xee7
00000000002a4b88	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002a4b8c	mov	w21, #0x0
00000000002a4b90	adrp	x1, 982 ; 0x67a000
00000000002a4b94	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002a4b98	adrp	x2, 981 ; 0x679000
00000000002a4b9c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002a4ba0	mov	x0, x19
00000000002a4ba4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002a4ba8	b	0x2a4c70
00000000002a4bac	mov	w0, #0x20
00000000002a4bb0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002a4bb4	mov	x19, x0
00000000002a4bb8	adrp	x1, 900 ; 0x628000
00000000002a4bbc	add	x1, x1, #0xcde ; literal pool for: "bondAtom1"
00000000002a4bc0	add	x0, sp, #0x8
00000000002a4bc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a4bc8	adrp	x1, 900 ; 0x628000
00000000002a4bcc	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002a4bd0	sub	x0, x29, #0x38
00000000002a4bd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a4bd8	mov	w21, #0x1
00000000002a4bdc	add	x1, sp, #0x8
00000000002a4be0	sub	x2, x29, #0x38
00000000002a4be4	mov	x0, x19
00000000002a4be8	mov	w3, #0xef3
00000000002a4bec	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002a4bf0	mov	w21, #0x0
00000000002a4bf4	adrp	x1, 982 ; 0x67a000
00000000002a4bf8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002a4bfc	adrp	x2, 981 ; 0x679000
00000000002a4c00	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002a4c04	mov	x0, x19
00000000002a4c08	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002a4c0c	b	0x2a4c70
00000000002a4c10	mov	w0, #0x20
00000000002a4c14	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002a4c18	mov	x19, x0
00000000002a4c1c	adrp	x1, 900 ; 0x628000
00000000002a4c20	add	x1, x1, #0xce8 ; literal pool for: "bondAtom2"
00000000002a4c24	add	x0, sp, #0x8
00000000002a4c28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a4c2c	adrp	x1, 900 ; 0x628000
00000000002a4c30	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002a4c34	sub	x0, x29, #0x38
00000000002a4c38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a4c3c	mov	w21, #0x1
00000000002a4c40	add	x1, sp, #0x8
00000000002a4c44	sub	x2, x29, #0x38
00000000002a4c48	mov	x0, x19
00000000002a4c4c	mov	w3, #0xef4
00000000002a4c50	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002a4c54	mov	w21, #0x0
00000000002a4c58	adrp	x1, 982 ; 0x67a000
00000000002a4c5c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002a4c60	adrp	x2, 981 ; 0x679000
00000000002a4c64	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002a4c68	mov	x0, x19
00000000002a4c6c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002a4c70	brk	#0x1
00000000002a4c74	b	0x2a4c7c
00000000002a4c78	b	0x2a4cd4
00000000002a4c7c	mov	x20, x0
00000000002a4c80	ldursb	w8, [x29, #-0x21]
00000000002a4c84	tbz	w8, #0x1f, 0x2a4c90
00000000002a4c88	ldur	x0, [x29, #-0x38]
00000000002a4c8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a4c90	ldrsb	w8, [sp, #0x1f]
00000000002a4c94	tbnz	w8, #0x1f, 0x2a4cbc
00000000002a4c98	b	0x2a4cc4
00000000002a4c9c	b	0x2a4cd4
00000000002a4ca0	mov	x20, x0
00000000002a4ca4	ldursb	w8, [x29, #-0x21]
00000000002a4ca8	tbz	w8, #0x1f, 0x2a4cb4
00000000002a4cac	ldur	x0, [x29, #-0x38]
00000000002a4cb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a4cb4	ldrsb	w8, [sp, #0x1f]
00000000002a4cb8	tbz	w8, #0x1f, 0x2a4ccc
00000000002a4cbc	ldr	x0, [sp, #0x8]
00000000002a4cc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a4cc4	tbnz	w21, #0x0, 0x2a4cf8
00000000002a4cc8	b	0x2a4d00
00000000002a4ccc	cbnz	w21, 0x2a4cf8
00000000002a4cd0	b	0x2a4d00
00000000002a4cd4	mov	x20, x0
00000000002a4cd8	ldrsb	w8, [sp, #0x1f]
00000000002a4cdc	tbz	w8, #0x1f, 0x2a4cf8
00000000002a4ce0	ldr	x0, [sp, #0x8]
00000000002a4ce4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a4ce8	b	0x2a4cf8
00000000002a4cec	b	0x2a4cf4
00000000002a4cf0	b	0x2a4cf4
00000000002a4cf4	mov	x20, x0
00000000002a4cf8	mov	x0, x19
00000000002a4cfc	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002a4d00	mov	x0, x20
00000000002a4d04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK6CDBond11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：189 行

```asm
00000000002ab2f0	sub	sp, sp, #0x80
00000000002ab2f4	stp	d9, d8, [sp, #0x40]
00000000002ab2f8	stp	x22, x21, [sp, #0x50]
00000000002ab2fc	stp	x20, x19, [sp, #0x60]
00000000002ab300	stp	x29, x30, [sp, #0x70]
00000000002ab304	add	x29, sp, #0x70
00000000002ab308	mov	x19, x1
00000000002ab30c	mov	x20, x0
00000000002ab310	ldr	x8, [x0]
00000000002ab314	ldr	x8, [x8, #0xc0]
00000000002ab318	blr	x8
00000000002ab31c	cbz	w0, 0x2ab4a4
00000000002ab320	ldrb	w8, [x20, #0x39]
00000000002ab324	cbnz	w8, 0x2ab380
00000000002ab328	ldr	x8, [x20, #0x70]
00000000002ab32c	ldr	x0, [x8, #0x8]
00000000002ab330	ldr	x8, [x0]
00000000002ab334	ldr	x9, [x8, #0x108]
00000000002ab338	add	x8, sp, #0x18
00000000002ab33c	blr	x9
00000000002ab340	mov	x8, sp
00000000002ab344	mov	x0, x20
00000000002ab348	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
00000000002ab34c	ldp	d0, d1, [sp, #0x18]
00000000002ab350	ldp	d2, d3, [sp]
00000000002ab354	smax.2s	v0, v0, v2
00000000002ab358	smin.2s	v1, v1, v3
00000000002ab35c	cmgt.2s	v0, v1, v0
00000000002ab360	mov.s	w8, v0[1]
00000000002ab364	fmov	w9, s0
00000000002ab368	and	w8, w8, w9
00000000002ab36c	tbz	w8, #0x0, 0x2ab380
00000000002ab370	ldr	x8, [x20]
00000000002ab374	ldr	x8, [x8, #0xb8]
00000000002ab378	mov	x0, x20
00000000002ab37c	blr	x8
00000000002ab380	ldr	x1, [x20, #0xf0]
00000000002ab384	ldr	x8, [x1, #0x110]
00000000002ab388	cbz	x8, 0x2ab398
00000000002ab38c	mov	x0, x19
00000000002ab390	mov	x2, x20
00000000002ab394	bl	__Z19DrawBondRankGraphicR10CwPortBaseRK6CDAtomRK6CDBond
00000000002ab398	ldr	x1, [x20, #0xf8]
00000000002ab39c	ldr	x8, [x1, #0x110]
00000000002ab3a0	cbz	x8, 0x2ab3b0
00000000002ab3a4	mov	x0, x19
00000000002ab3a8	mov	x2, x20
00000000002ab3ac	bl	__Z19DrawBondRankGraphicR10CwPortBaseRK6CDAtomRK6CDBond
00000000002ab3b0	ldr	x8, [x20]
00000000002ab3b4	ldr	x9, [x8, #0x3c0]
00000000002ab3b8	add	x8, sp, #0x30
00000000002ab3bc	mov	x0, x20
00000000002ab3c0	blr	x9
00000000002ab3c4	adrp	x8, 1121 ; 0x70c000
00000000002ab3c8	add	x8, x8, #0x76c
00000000002ab3cc	ldrb	w8, [x8]
00000000002ab3d0	cbnz	w8, 0x2ab3ec
00000000002ab3d4	ldrb	w8, [x20, #0x39]
00000000002ab3d8	cbnz	w8, 0x2ab3ec
00000000002ab3dc	ldr	x8, [x20, #0x70]
00000000002ab3e0	ldr	x0, [x8, #0x8]
00000000002ab3e4	bl	__ZNK12DocumentBase10IsViewOnlyEv
00000000002ab3e8	tbz	w0, #0x0, 0x2ab4bc
00000000002ab3ec	ldr	x0, [x20, #0xf0]
00000000002ab3f0	ldr	x8, [x0]
00000000002ab3f4	ldr	x9, [x8, #0x1f8]
00000000002ab3f8	add	x8, sp, #0x18
00000000002ab3fc	blr	x9
00000000002ab400	ldr	x0, [x20, #0xf8]
00000000002ab404	ldr	x8, [x0]
00000000002ab408	ldr	x9, [x8, #0x1f8]
00000000002ab40c	mov	x8, sp
00000000002ab410	blr	x9
00000000002ab414	ldr	d0, [sp, #0x18]
00000000002ab418	ldr	d1, [sp]
00000000002ab41c	fcmp	d0, d1
00000000002ab420	b.ne	0x2ab444
00000000002ab424	ldr	d0, [sp, #0x20]
00000000002ab428	ldr	d1, [sp, #0x8]
00000000002ab42c	fcmp	d0, d1
00000000002ab430	b.ne	0x2ab444
00000000002ab434	ldr	d0, [sp, #0x28]
00000000002ab438	ldr	d1, [sp, #0x10]
00000000002ab43c	fcmp	d0, d1
00000000002ab440	b.eq	0x2ab4a4
00000000002ab444	ldrb	w8, [x20, #0x39]
00000000002ab448	cbnz	w8, 0x2ab45c
00000000002ab44c	ldr	x8, [x20]
00000000002ab450	ldr	x8, [x8, #0xb8]
00000000002ab454	mov	x0, x20
00000000002ab458	blr	x8
00000000002ab45c	ldrb	w2, [x20, #0x3b]
00000000002ab460	add	x1, sp, #0x30
00000000002ab464	mov	x0, x19
00000000002ab468	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
00000000002ab46c	add	x0, sp, #0x18
00000000002ab470	mov	x1, x19
00000000002ab474	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
00000000002ab478	ldr	x0, [x20, #0xf0]
00000000002ab47c	mov	x1, x19
00000000002ab480	bl	__ZNK6CDAtom12ClipOutShapeER10CwPortBase
00000000002ab484	ldr	x0, [x20, #0xf8]
00000000002ab488	mov	x1, x19
00000000002ab48c	bl	__ZNK6CDAtom12ClipOutShapeER10CwPortBase
00000000002ab490	mov	x0, x20
00000000002ab494	mov	x1, x19
00000000002ab498	bl	__ZNK6CDBond12DrawBondPolyER10CwPortBase
00000000002ab49c	add	x0, sp, #0x18
00000000002ab4a0	bl	__ZN17ClipRegionRestoreD1Ev
00000000002ab4a4	ldp	x29, x30, [sp, #0x70]
00000000002ab4a8	ldp	x20, x19, [sp, #0x60]
00000000002ab4ac	ldp	x22, x21, [sp, #0x50]
00000000002ab4b0	ldp	d9, d8, [sp, #0x40]
00000000002ab4b4	add	sp, sp, #0x80
00000000002ab4b8	ret
00000000002ab4bc	ldr	x8, [x19]
00000000002ab4c0	ldr	x8, [x8, #0xf8]
00000000002ab4c4	mov	x0, x19
00000000002ab4c8	blr	x8
00000000002ab4cc	mov	x0, x20
00000000002ab4d0	bl	__ZNK8CDObject8GetScaleEv
00000000002ab4d4	mov	x21, x0
00000000002ab4d8	ldr	x8, [x20]
00000000002ab4dc	ldr	x8, [x8, #0x50]
00000000002ab4e0	mov	x0, x20
00000000002ab4e4	mov	w1, #0x807
00000000002ab4e8	blr	x8
00000000002ab4ec	bl	__ZNK9CDVariant8AsDoubleEv
00000000002ab4f0	fcmp	d0, #0.0
00000000002ab4f4	fmov	d1, #-0.50000000
00000000002ab4f8	fmov	d2, #0.50000000
00000000002ab4fc	fcsel	d1, d2, d1, ge
00000000002ab500	ldr	d2, [x21, #0x8]
00000000002ab504	fcmp	d2, #0.0
00000000002ab508	fmov	d3, #1.00000000
00000000002ab50c	fcsel	d2, d3, d2, eq
00000000002ab510	fdiv	d0, d0, d2
00000000002ab514	fadd	d0, d1, d0
00000000002ab518	fcvtzs	w8, d0
00000000002ab51c	cmp	w8, #0x1
00000000002ab520	csinc	w1, w8, wzr, gt
00000000002ab524	ldr	x8, [x19]
00000000002ab528	ldr	x8, [x8, #0x38]
00000000002ab52c	mov	x0, x19
00000000002ab530	blr	x8
00000000002ab534	ldrb	w2, [x20, #0x3b]
00000000002ab538	add	x1, sp, #0x30
00000000002ab53c	mov	x0, x19
00000000002ab540	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
00000000002ab544	ldr	x0, [x20, #0xf0]
00000000002ab548	ldr	x8, [x0]
00000000002ab54c	ldr	x9, [x8, #0x1f8]
00000000002ab550	add	x8, sp, #0x18
00000000002ab554	blr	x9
00000000002ab558	ldr	d8, [sp, #0x18]
00000000002ab55c	ldr	x0, [x20, #0xf0]
00000000002ab560	ldr	x8, [x0]
00000000002ab564	ldr	x9, [x8, #0x1f8]
00000000002ab568	mov	x8, sp
00000000002ab56c	blr	x9
00000000002ab570	ldr	d1, [sp, #0x8]
00000000002ab574	ldr	x8, [x19]
00000000002ab578	ldr	x8, [x8, #0x258]
00000000002ab57c	mov	x0, x19
00000000002ab580	fmov	d0, d8
00000000002ab584	blr	x8
00000000002ab588	ldr	x0, [x20, #0xf8]
00000000002ab58c	ldr	x8, [x0]
00000000002ab590	ldr	x9, [x8, #0x1f8]
00000000002ab594	add	x8, sp, #0x18
00000000002ab598	blr	x9
00000000002ab59c	ldr	d8, [sp, #0x18]
00000000002ab5a0	ldr	x0, [x20, #0xf8]
00000000002ab5a4	ldr	x8, [x0]
00000000002ab5a8	ldr	x9, [x8, #0x1f8]
00000000002ab5ac	mov	x8, sp
00000000002ab5b0	blr	x9
00000000002ab5b4	ldr	d1, [sp, #0x8]
00000000002ab5b8	ldr	x8, [x19]
00000000002ab5bc	ldr	x8, [x8, #0x268]
00000000002ab5c0	mov	x0, x19
00000000002ab5c4	fmov	d0, d8
00000000002ab5c8	blr	x8
00000000002ab5cc	b	0x2ab4a4
00000000002ab5d0	mov	x19, x0
00000000002ab5d4	add	x0, sp, #0x18
00000000002ab5d8	bl	__ZN17ClipRegionRestoreD1Ev
00000000002ab5dc	mov	x0, x19
00000000002ab5e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::GetOwnBounds() const`

- **符号原名**：`__ZNK6CDBond12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：185 行

```asm
00000000002a5a84	sub	sp, sp, #0xc0
00000000002a5a88	stp	d9, d8, [sp, #0x80]
00000000002a5a8c	stp	x22, x21, [sp, #0x90]
00000000002a5a90	stp	x20, x19, [sp, #0xa0]
00000000002a5a94	stp	x29, x30, [sp, #0xb0]
00000000002a5a98	add	x29, sp, #0xb0
00000000002a5a9c	mov	x20, x0
00000000002a5aa0	mov	x19, x8
00000000002a5aa4	movi.2d	v0, #0000000000000000
00000000002a5aa8	stp	q0, q0, [x8]
00000000002a5aac	ldr	x0, [x0, #0xf0]
00000000002a5ab0	ldr	x8, [x0]
00000000002a5ab4	ldr	x9, [x8, #0x1f8]
00000000002a5ab8	sub	x8, x29, #0x50
00000000002a5abc	blr	x9
00000000002a5ac0	ldr	x0, [x20, #0xf8]
00000000002a5ac4	ldr	x8, [x0]
00000000002a5ac8	ldr	x9, [x8, #0x1f8]
00000000002a5acc	add	x8, sp, #0x40
00000000002a5ad0	blr	x9
00000000002a5ad4	ldur	d0, [x29, #-0x50]
00000000002a5ad8	ldr	d1, [sp, #0x40]
00000000002a5adc	fcmp	d0, d1
00000000002a5ae0	b.ne	0x2a5b64
00000000002a5ae4	ldur	d0, [x29, #-0x48]
00000000002a5ae8	ldr	d1, [sp, #0x48]
00000000002a5aec	fcmp	d0, d1
00000000002a5af0	b.ne	0x2a5b64
00000000002a5af4	ldur	d0, [x29, #-0x40]
00000000002a5af8	ldr	d1, [sp, #0x50]
00000000002a5afc	fcmp	d0, d1
00000000002a5b00	b.ne	0x2a5b64
00000000002a5b04	ldr	x0, [x20, #0xf0]
00000000002a5b08	ldr	x8, [x0]
00000000002a5b0c	ldr	x9, [x8, #0x1f8]
00000000002a5b10	sub	x8, x29, #0x50
00000000002a5b14	blr	x9
00000000002a5b18	ldp	d9, d8, [x29, #-0x50]
00000000002a5b1c	ldr	x0, [x20, #0xf0]
00000000002a5b20	ldr	x8, [x0]
00000000002a5b24	ldr	x9, [x8, #0x1f8]
00000000002a5b28	add	x8, sp, #0x40
00000000002a5b2c	blr	x9
00000000002a5b30	ldp	d1, d0, [sp, #0x40]
00000000002a5b34	stp	d8, d9, [x19]
00000000002a5b38	stp	d0, d1, [x19, #0x10]
00000000002a5b3c	fcmp	d9, d1
00000000002a5b40	b.le	0x2a5b4c
00000000002a5b44	str	d1, [x19, #0x8]
00000000002a5b48	str	d9, [x19, #0x18]
00000000002a5b4c	fcmp	d8, d0
00000000002a5b50	b.le	0x2a5d3c
00000000002a5b54	str	d0, [x19]
00000000002a5b58	str	d8, [x19, #0x10]
00000000002a5b5c	fmov	d1, d0
00000000002a5b60	b	0x2a5ba0
00000000002a5b64	ldrb	w8, [x20, #0x39]
00000000002a5b68	cbnz	w8, 0x2a5b7c
00000000002a5b6c	ldr	x8, [x20]
00000000002a5b70	ldr	x8, [x8, #0xb8]
00000000002a5b74	mov	x0, x20
00000000002a5b78	blr	x8
00000000002a5b7c	add	x21, x20, #0x3b0
00000000002a5b80	ldrb	w8, [x20, #0x3d0]
00000000002a5b84	cbnz	w8, 0x2a5b90
00000000002a5b88	mov	x0, x21
00000000002a5b8c	bl	__ZNK9LazyValueIN2cs12RectTemplateIdEEE11RecalculateEv
00000000002a5b90	ldp	q1, q0, [x21]
00000000002a5b94	stp	q1, q0, [x19]
00000000002a5b98	ldr	d8, [x19, #0x10]
00000000002a5b9c	ldr	d1, [x19]
00000000002a5ba0	fcmp	d8, d1
00000000002a5ba4	b.ne	0x2a5bb4
00000000002a5ba8	fmov	d0, #1.00000000
00000000002a5bac	fadd	d0, d8, d0
00000000002a5bb0	str	d0, [x19, #0x10]
00000000002a5bb4	ldr	d0, [x19, #0x18]
00000000002a5bb8	ldr	d1, [x19, #0x8]
00000000002a5bbc	fcmp	d0, d1
00000000002a5bc0	b.ne	0x2a5bd0
00000000002a5bc4	fmov	d1, #1.00000000
00000000002a5bc8	fadd	d0, d0, d1
00000000002a5bcc	str	d0, [x19, #0x18]
00000000002a5bd0	movi.2d	v0, #0000000000000000
00000000002a5bd4	stp	q0, q0, [sp, #0x40]
00000000002a5bd8	add	x1, sp, #0x40
00000000002a5bdc	mov	x0, x20
00000000002a5be0	bl	__ZNK6CDBond15GetBondQueryTagEPN2cs12RectTemplateIdEE
00000000002a5be4	cbz	w0, 0x2a5c34
00000000002a5be8	adrp	x1, 897 ; 0x626000
00000000002a5bec	add	x1, x1, #0x129 ; literal pool for: "query"
00000000002a5bf0	sub	x0, x29, #0x50
00000000002a5bf4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5bf8	sub	x1, x29, #0x50
00000000002a5bfc	mov	x0, x20
00000000002a5c00	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a5c04	ldrb	w21, [x0, #0x3c]
00000000002a5c08	ldursb	w8, [x29, #-0x39]
00000000002a5c0c	tbz	w8, #0x1f, 0x2a5c18
00000000002a5c10	ldur	x0, [x29, #-0x50]
00000000002a5c14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a5c18	cbz	w21, 0x2a5c34
00000000002a5c1c	sub	x8, x29, #0x50
00000000002a5c20	add	x1, sp, #0x40
00000000002a5c24	mov	x0, x19
00000000002a5c28	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000002a5c2c	ldp	q0, q1, [x29, #-0x50]
00000000002a5c30	stp	q0, q1, [x19]
00000000002a5c34	movi.2d	v0, #0000000000000000
00000000002a5c38	stp	q0, q0, [sp, #0x20]
00000000002a5c3c	add	x1, sp, #0x20
00000000002a5c40	mov	x0, x20
00000000002a5c44	bl	__ZNK6CDBond16GetBondStereoTagEPN2cs12RectTemplateIdEE
00000000002a5c48	cbz	w0, 0x2a5c98
00000000002a5c4c	adrp	x1, 897 ; 0x626000
00000000002a5c50	add	x1, x1, #0x12f ; literal pool for: "stereo"
00000000002a5c54	sub	x0, x29, #0x50
00000000002a5c58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5c5c	sub	x1, x29, #0x50
00000000002a5c60	mov	x0, x20
00000000002a5c64	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a5c68	ldrb	w21, [x0, #0x3c]
00000000002a5c6c	ldursb	w8, [x29, #-0x39]
00000000002a5c70	tbz	w8, #0x1f, 0x2a5c7c
00000000002a5c74	ldur	x0, [x29, #-0x50]
00000000002a5c78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a5c7c	cbz	w21, 0x2a5c98
00000000002a5c80	sub	x8, x29, #0x50
00000000002a5c84	add	x1, sp, #0x20
00000000002a5c88	mov	x0, x19
00000000002a5c8c	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000002a5c90	ldp	q0, q1, [x29, #-0x50]
00000000002a5c94	stp	q0, q1, [x19]
00000000002a5c98	ldr	x0, [x20, #0xf0]
00000000002a5c9c	ldr	x8, [x0, #0x110]
00000000002a5ca0	cbz	x8, 0x2a5cc8
00000000002a5ca4	mov	x8, sp
00000000002a5ca8	mov	x1, x20
00000000002a5cac	bl	__Z15GetBondRankRectRK6CDAtomRK6CDBond
00000000002a5cb0	sub	x8, x29, #0x50
00000000002a5cb4	mov	x1, sp
00000000002a5cb8	mov	x0, x19
00000000002a5cbc	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000002a5cc0	ldp	q0, q1, [x29, #-0x50]
00000000002a5cc4	stp	q0, q1, [x19]
00000000002a5cc8	ldr	x0, [x20, #0xf8]
00000000002a5ccc	ldr	x8, [x0, #0x110]
00000000002a5cd0	cbz	x8, 0x2a5cf8
00000000002a5cd4	mov	x8, sp
00000000002a5cd8	mov	x1, x20
00000000002a5cdc	bl	__Z15GetBondRankRectRK6CDAtomRK6CDBond
00000000002a5ce0	sub	x8, x29, #0x50
00000000002a5ce4	mov	x1, sp
00000000002a5ce8	mov	x0, x19
00000000002a5cec	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000002a5cf0	ldp	q0, q1, [x29, #-0x50]
00000000002a5cf4	stp	q0, q1, [x19]
00000000002a5cf8	ldrb	w8, [x20, #0x39]
00000000002a5cfc	cbnz	w8, 0x2a5d24
00000000002a5d00	mov	x0, x20
00000000002a5d04	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a5d08	fmov	d1, #1.00000000
00000000002a5d0c	fadd	d0, d0, d1
00000000002a5d10	dup.2d	v0, v0[0]
00000000002a5d14	ldp	q1, q2, [x19]
00000000002a5d18	fsub.2d	v1, v1, v0
00000000002a5d1c	fadd.2d	v0, v0, v2
00000000002a5d20	stp	q1, q0, [x19]
00000000002a5d24	ldp	x29, x30, [sp, #0xb0]
00000000002a5d28	ldp	x20, x19, [sp, #0xa0]
00000000002a5d2c	ldp	x22, x21, [sp, #0x90]
00000000002a5d30	ldp	d9, d8, [sp, #0x80]
00000000002a5d34	add	sp, sp, #0xc0
00000000002a5d38	ret
00000000002a5d3c	fmov	d1, d8
00000000002a5d40	fmov	d8, d0
00000000002a5d44	b	0x2a5ba0
00000000002a5d48	b	0x2a5d4c
00000000002a5d4c	mov	x19, x0
00000000002a5d50	ldursb	w8, [x29, #-0x39]
00000000002a5d54	tbz	w8, #0x1f, 0x2a5d60
00000000002a5d58	ldur	x0, [x29, #-0x50]
00000000002a5d5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a5d60	mov	x0, x19
00000000002a5d64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::SetDrawSetting(CDXDatumID, CDVariant const&)`

- **符号原名**：`__ZN6CDBond14SetDrawSettingE10CDXDatumIDRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：177 行

```asm
00000000002a7d98	sub	sp, sp, #0x60
00000000002a7d9c	stp	x22, x21, [sp, #0x30]
00000000002a7da0	stp	x20, x19, [sp, #0x40]
00000000002a7da4	stp	x29, x30, [sp, #0x50]
00000000002a7da8	add	x29, sp, #0x50
00000000002a7dac	mov	x19, x2
00000000002a7db0	mov	x20, x1
00000000002a7db4	mov	x21, x0
00000000002a7db8	cmp	w1, #0x60d
00000000002a7dbc	b.eq	0x2a7e30
00000000002a7dc0	cmp	w20, #0x60c
00000000002a7dc4	b.ne	0x2a7fec
00000000002a7dc8	adrp	x1, 895 ; 0x626000
00000000002a7dcc	add	x1, x1, #0x129 ; literal pool for: "query"
00000000002a7dd0	add	x0, sp, #0x18
00000000002a7dd4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a7dd8	add	x1, sp, #0x18
00000000002a7ddc	mov	x0, x21
00000000002a7de0	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a7de4	cbz	x0, 0x2a7e98
00000000002a7de8	adrp	x1, 895 ; 0x626000
00000000002a7dec	add	x1, x1, #0x129 ; literal pool for: "query"
00000000002a7df0	mov	x0, sp
00000000002a7df4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a7df8	mov	x1, sp
00000000002a7dfc	mov	x0, x21
00000000002a7e00	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a7e04	ldrb	w22, [x0, #0x3c]
00000000002a7e08	mov	x0, x19
00000000002a7e0c	bl	__ZNK9CDVariant6AsBoolEv
00000000002a7e10	cmp	w22, #0x0
00000000002a7e14	cset	w8, ne
00000000002a7e18	eor	w22, w8, w0
00000000002a7e1c	ldrsb	w8, [sp, #0x17]
00000000002a7e20	tbz	w8, #0x1f, 0x2a7e9c
00000000002a7e24	ldr	x0, [sp]
00000000002a7e28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7e2c	b	0x2a7e9c
00000000002a7e30	adrp	x1, 895 ; 0x626000
00000000002a7e34	add	x1, x1, #0x12f ; literal pool for: "stereo"
00000000002a7e38	add	x0, sp, #0x18
00000000002a7e3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a7e40	add	x1, sp, #0x18
00000000002a7e44	mov	x0, x21
00000000002a7e48	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a7e4c	cbz	x0, 0x2a7eac
00000000002a7e50	adrp	x1, 895 ; 0x626000
00000000002a7e54	add	x1, x1, #0x12f ; literal pool for: "stereo"
00000000002a7e58	mov	x0, sp
00000000002a7e5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a7e60	mov	x1, sp
00000000002a7e64	mov	x0, x21
00000000002a7e68	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a7e6c	ldrb	w22, [x0, #0x3c]
00000000002a7e70	mov	x0, x19
00000000002a7e74	bl	__ZNK9CDVariant6AsBoolEv
00000000002a7e78	cmp	w22, #0x0
00000000002a7e7c	cset	w8, ne
00000000002a7e80	eor	w22, w8, w0
00000000002a7e84	ldrsb	w8, [sp, #0x17]
00000000002a7e88	tbz	w8, #0x1f, 0x2a7eb0
00000000002a7e8c	ldr	x0, [sp]
00000000002a7e90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7e94	b	0x2a7eb0
00000000002a7e98	mov	w22, #0x0
00000000002a7e9c	ldrsb	w8, [sp, #0x2f]
00000000002a7ea0	tbnz	w8, #0x1f, 0x2a7ec0
00000000002a7ea4	cbnz	w22, 0x2a7ecc
00000000002a7ea8	b	0x2a7fec
00000000002a7eac	mov	w22, #0x0
00000000002a7eb0	ldrsb	w8, [sp, #0x2f]
00000000002a7eb4	tbnz	w8, #0x1f, 0x2a7f44
00000000002a7eb8	cbnz	w22, 0x2a7f50
00000000002a7ebc	b	0x2a7fc4
00000000002a7ec0	ldr	x0, [sp, #0x18]
00000000002a7ec4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7ec8	cbz	w22, 0x2a7fec
00000000002a7ecc	adrp	x1, 895 ; 0x626000
00000000002a7ed0	add	x1, x1, #0x129 ; literal pool for: "query"
00000000002a7ed4	add	x0, sp, #0x18
00000000002a7ed8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a7edc	add	x1, sp, #0x18
00000000002a7ee0	mov	x0, x21
00000000002a7ee4	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a7ee8	mov	x22, x0
00000000002a7eec	mov	x0, x19
00000000002a7ef0	bl	__ZNK9CDVariant6AsBoolEv
00000000002a7ef4	mov	x1, x0
00000000002a7ef8	ldr	x8, [x22]
00000000002a7efc	ldr	x8, [x8, #0x28]
00000000002a7f00	mov	x0, x22
00000000002a7f04	blr	x8
00000000002a7f08	ldrsb	w8, [sp, #0x2f]
00000000002a7f0c	tbz	w8, #0x1f, 0x2a7f18
00000000002a7f10	ldr	x0, [sp, #0x18]
00000000002a7f14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7f18	ldr	x8, [x21, #0x70]
00000000002a7f1c	add	x0, x8, #0x518
00000000002a7f20	bl	__ZNK12CdAllObjects27InvalidateSelectableObjectsEv
00000000002a7f24	ldr	x8, [x21, #0x70]
00000000002a7f28	add	x0, x8, #0x2b8
00000000002a7f2c	bl	__ZNK13CdLassoedOnly27InvalidateSelectableObjectsEv
00000000002a7f30	ldr	x8, [x21]
00000000002a7f34	ldr	x8, [x8, #0xb0]
00000000002a7f38	mov	x0, x21
00000000002a7f3c	blr	x8
00000000002a7f40	b	0x2a7fec
00000000002a7f44	ldr	x0, [sp, #0x18]
00000000002a7f48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7f4c	cbz	w22, 0x2a7fc4
00000000002a7f50	adrp	x1, 895 ; 0x626000
00000000002a7f54	add	x1, x1, #0x12f ; literal pool for: "stereo"
00000000002a7f58	add	x0, sp, #0x18
00000000002a7f5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a7f60	add	x1, sp, #0x18
00000000002a7f64	mov	x0, x21
00000000002a7f68	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a7f6c	mov	x22, x0
00000000002a7f70	mov	x0, x19
00000000002a7f74	bl	__ZNK9CDVariant6AsBoolEv
00000000002a7f78	mov	x1, x0
00000000002a7f7c	ldr	x8, [x22]
00000000002a7f80	ldr	x8, [x8, #0x28]
00000000002a7f84	mov	x0, x22
00000000002a7f88	blr	x8
00000000002a7f8c	ldrsb	w8, [sp, #0x2f]
00000000002a7f90	tbz	w8, #0x1f, 0x2a7f9c
00000000002a7f94	ldr	x0, [sp, #0x18]
00000000002a7f98	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7f9c	ldr	x8, [x21, #0x70]
00000000002a7fa0	add	x0, x8, #0x518
00000000002a7fa4	bl	__ZNK12CdAllObjects27InvalidateSelectableObjectsEv
00000000002a7fa8	ldr	x8, [x21, #0x70]
00000000002a7fac	add	x0, x8, #0x2b8
00000000002a7fb0	bl	__ZNK13CdLassoedOnly27InvalidateSelectableObjectsEv
00000000002a7fb4	ldr	x8, [x21]
00000000002a7fb8	ldr	x8, [x8, #0xb0]
00000000002a7fbc	mov	x0, x21
00000000002a7fc0	blr	x8
00000000002a7fc4	ldr	w8, [x21, #0x120]
00000000002a7fc8	cbnz	w8, 0x2a7fec
00000000002a7fcc	ldr	x8, [x21, #0x68]
00000000002a7fd0	cbnz	x8, 0x2a7fec
00000000002a7fd4	ldr	x8, [x21, #0x70]
00000000002a7fd8	add	x0, x8, #0xd98
00000000002a7fdc	str	x21, [sp, #0x18]
00000000002a7fe0	add	x1, sp, #0x18
00000000002a7fe4	add	x2, sp, #0x18
00000000002a7fe8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002a7fec	mov	x0, x21
00000000002a7ff0	mov	x1, x20
00000000002a7ff4	mov	x2, x19
00000000002a7ff8	bl	__ZN8CDObject14SetDrawSettingE10CDXDatumIDRK9CDVariant
00000000002a7ffc	ldp	x29, x30, [sp, #0x50]
00000000002a8000	ldp	x20, x19, [sp, #0x40]
00000000002a8004	ldp	x22, x21, [sp, #0x30]
00000000002a8008	add	sp, sp, #0x60
00000000002a800c	ret
00000000002a8010	b	0x2a8040
00000000002a8014	b	0x2a8040
00000000002a8018	b	0x2a8040
00000000002a801c	b	0x2a8040
00000000002a8020	b	0x2a8024
00000000002a8024	mov	x19, x0
00000000002a8028	ldrsb	w8, [sp, #0x17]
00000000002a802c	tbz	w8, #0x1f, 0x2a8044
00000000002a8030	ldr	x0, [sp]
00000000002a8034	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a8038	b	0x2a8044
00000000002a803c	b	0x2a8040
00000000002a8040	mov	x19, x0
00000000002a8044	ldrsb	w8, [sp, #0x2f]
00000000002a8048	tbz	w8, #0x1f, 0x2a8054
00000000002a804c	ldr	x0, [sp, #0x18]
00000000002a8050	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a8054	mov	x0, x19
00000000002a8058	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::GetHashString() const`

- **符号原名**：`__ZNK6CDBond13GetHashStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：163 行

```asm
00000000002ace68	sub	sp, sp, #0x170
00000000002ace6c	stp	x22, x21, [sp, #0x140]
00000000002ace70	stp	x20, x19, [sp, #0x150]
00000000002ace74	stp	x29, x30, [sp, #0x160]
00000000002ace78	add	x29, sp, #0x160
00000000002ace7c	mov	x20, x0
00000000002ace80	mov	x19, x8
00000000002ace84	add	x0, sp, #0x38
00000000002ace88	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002ace8c	adrp	x1, 892 ; 0x628000
00000000002ace90	add	x1, x1, #0xcd6 ; literal pool for: "cdbond\n"
00000000002ace94	add	x0, sp, #0x38
00000000002ace98	mov	w2, #0x7
00000000002ace9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acea0	ldrb	w8, [x20, #0x108]
00000000002acea4	strb	w8, [sp, #0x20]
00000000002acea8	add	x0, sp, #0x38
00000000002aceac	add	x1, sp, #0x20
00000000002aceb0	mov	w2, #0x1
00000000002aceb4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002aceb8	adrp	x1, 873 ; 0x615000
00000000002acebc	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002acec0	mov	w2, #0x1
00000000002acec4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acec8	ldr	w8, [x20, #0x10c]
00000000002acecc	cmp	w8, #0x1
00000000002aced0	b.ne	0x2acee8
00000000002aced4	ldrb	w8, [x20, #0x108]
00000000002aced8	cmp	w8, #0x1
00000000002acedc	b.ne	0x2acee8
00000000002acee0	ldr	w1, [x20, #0x124]
00000000002acee4	b	0x2aceec
00000000002acee8	mov	w1, #0x0
00000000002aceec	add	x0, sp, #0x38
00000000002acef0	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002acef4	adrp	x1, 873 ; 0x615000
00000000002acef8	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002acefc	mov	w2, #0x1
00000000002acf00	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acf04	ldr	w1, [x20, #0x118]
00000000002acf08	add	x0, sp, #0x38
00000000002acf0c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002acf10	adrp	x1, 873 ; 0x615000
00000000002acf14	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002acf18	mov	w2, #0x1
00000000002acf1c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acf20	ldr	w1, [x20, #0x11c]
00000000002acf24	add	x0, sp, #0x38
00000000002acf28	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002acf2c	adrp	x1, 873 ; 0x615000
00000000002acf30	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002acf34	mov	w2, #0x1
00000000002acf38	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acf3c	ldr	w1, [x20, #0x10c]
00000000002acf40	add	x0, sp, #0x38
00000000002acf44	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000002acf48	adrp	x1, 873 ; 0x615000
00000000002acf4c	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002acf50	mov	w2, #0x1
00000000002acf54	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acf58	ldr	w1, [x20, #0x114]
00000000002acf5c	add	x0, sp, #0x38
00000000002acf60	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002acf64	adrp	x1, 873 ; 0x615000
00000000002acf68	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002acf6c	mov	w2, #0x1
00000000002acf70	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acf74	ldr	w1, [x20, #0x110]
00000000002acf78	add	x0, sp, #0x38
00000000002acf7c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002acf80	adrp	x1, 873 ; 0x615000
00000000002acf84	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002acf88	mov	w2, #0x1
00000000002acf8c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acf90	mov	x0, x20
00000000002acf94	bl	__ZNK6CDBond18GetUserStereoLabelEv
00000000002acf98	cbz	x0, 0x2acfd0
00000000002acf9c	ldr	x8, [x0, #0xf0]!
00000000002acfa0	ldrb	w9, [x0, #0x17]
00000000002acfa4	sxtb	w10, w9
00000000002acfa8	ldr	x11, [x0, #0x8]
00000000002acfac	cmp	w10, #0x0
00000000002acfb0	csel	x1, x8, x0, lt
00000000002acfb4	csel	x2, x11, x9, lt
00000000002acfb8	add	x0, sp, #0x38
00000000002acfbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acfc0	adrp	x1, 873 ; 0x615000
00000000002acfc4	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002acfc8	mov	w2, #0x1
00000000002acfcc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002acfd0	ldr	x0, [x20, #0xf0]
00000000002acfd4	ldr	x8, [x0]
00000000002acfd8	ldr	x9, [x8, #0x1f8]
00000000002acfdc	add	x8, sp, #0x20
00000000002acfe0	blr	x9
00000000002acfe4	ldr	x0, [x20, #0xf8]
00000000002acfe8	ldr	x8, [x0]
00000000002acfec	ldr	x9, [x8, #0x1f8]
00000000002acff0	add	x8, sp, #0x8
00000000002acff4	blr	x9
00000000002acff8	ldp	d0, d1, [sp, #0x8]
00000000002acffc	ldp	d2, d3, [sp, #0x20]
00000000002ad000	fsub	d0, d0, d2
00000000002ad004	fsub	d1, d1, d3
00000000002ad008	fcmp	d0, #0.0
00000000002ad00c	mov	w8, #-0x1
00000000002ad010	csinc	w1, w8, wzr, mi
00000000002ad014	fcmp	d1, #0.0
00000000002ad018	csinc	w20, w8, wzr, mi
00000000002ad01c	add	x0, sp, #0x38
00000000002ad020	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002ad024	adrp	x1, 872 ; 0x615000
00000000002ad028	add	x1, x1, #0x776 ; literal pool for: ","
00000000002ad02c	mov	w2, #0x1
00000000002ad030	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002ad034	mov	x1, x20
00000000002ad038	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002ad03c	adrp	x1, 872 ; 0x615000
00000000002ad040	add	x1, x1, #0x98b ; literal pool for: "\n"
00000000002ad044	mov	w2, #0x1
00000000002ad048	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002ad04c	add	x21, sp, #0x38
00000000002ad050	add	x20, x21, #0x8
00000000002ad054	mov	x8, x19
00000000002ad058	mov	x0, x20
00000000002ad05c	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002ad060	adrp	x19, 973 ; 0x67a000
00000000002ad064	ldr	x19, [x19, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ad068	ldr	x8, [x19]
00000000002ad06c	str	x8, [sp, #0x38]
00000000002ad070	ldr	x9, [x19, #0x18]
00000000002ad074	ldur	x8, [x8, #-0x18]
00000000002ad078	str	x9, [x21, x8]
00000000002ad07c	adrp	x8, 973 ; 0x67a000
00000000002ad080	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ad084	add	x8, x8, #0x10
00000000002ad088	str	x8, [sp, #0x40]
00000000002ad08c	ldrsb	w8, [sp, #0x97]
00000000002ad090	tbz	w8, #0x1f, 0x2ad09c
00000000002ad094	ldr	x0, [sp, #0x80]
00000000002ad098	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ad09c	mov	x0, x20
00000000002ad0a0	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002ad0a4	add	x1, x19, #0x8
00000000002ad0a8	add	x19, sp, #0x38
00000000002ad0ac	add	x0, sp, #0x38
00000000002ad0b0	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000002ad0b4	add	x0, x19, #0x70
00000000002ad0b8	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002ad0bc	ldp	x29, x30, [sp, #0x160]
00000000002ad0c0	ldp	x20, x19, [sp, #0x150]
00000000002ad0c4	ldp	x22, x21, [sp, #0x140]
00000000002ad0c8	add	sp, sp, #0x170
00000000002ad0cc	ret
00000000002ad0d0	b	0x2ad0e0
00000000002ad0d4	b	0x2ad0e0
00000000002ad0d8	b	0x2ad0e0
00000000002ad0dc	b	0x2ad0e0
00000000002ad0e0	mov	x19, x0
00000000002ad0e4	add	x0, sp, #0x38
00000000002ad0e8	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002ad0ec	mov	x0, x19
00000000002ad0f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::AddOrUpdateUserStereoLabel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6CDBond26AddOrUpdateUserStereoLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：162 行

```asm
00000000002ad5e4	sub	sp, sp, #0x70
00000000002ad5e8	stp	x22, x21, [sp, #0x40]
00000000002ad5ec	stp	x20, x19, [sp, #0x50]
00000000002ad5f0	stp	x29, x30, [sp, #0x60]
00000000002ad5f4	add	x29, sp, #0x60
00000000002ad5f8	mov	x20, x1
00000000002ad5fc	mov	x19, x0
00000000002ad600	bl	__ZNK6CDBond18GetUserStereoLabelEv
00000000002ad604	cbz	x0, 0x2ad644
00000000002ad608	ldrb	w8, [x20, #0x17]
00000000002ad60c	sxtb	w9, w8
00000000002ad610	ldr	x10, [x20, #0x8]
00000000002ad614	cmp	w9, #0x0
00000000002ad618	csel	x8, x10, x8, lt
00000000002ad61c	cbz	x8, 0x2ad764
00000000002ad620	ldr	x8, [x0]
00000000002ad624	ldr	x3, [x8, #0x480]
00000000002ad628	mov	x1, x20
00000000002ad62c	mov	w2, #0x1
00000000002ad630	ldp	x29, x30, [sp, #0x60]
00000000002ad634	ldp	x20, x19, [sp, #0x50]
00000000002ad638	ldp	x22, x21, [sp, #0x40]
00000000002ad63c	add	sp, sp, #0x70
00000000002ad640	br	x3
00000000002ad644	mov	x0, x19
00000000002ad648	bl	__ZNK8CDObject11GetFragmentEv
00000000002ad64c	cbz	x0, 0x2ad77c
00000000002ad650	ldr	x21, [x0, #0x70]
00000000002ad654	mov	w8, #0x17
00000000002ad658	str	w8, [sp, #0x10]
00000000002ad65c	add	x0, sp, #0x28
00000000002ad660	add	x1, sp, #0x10
00000000002ad664	add	x3, sp, #0x8
00000000002ad668	mov	w2, #0x1
00000000002ad66c	bl	__ZNSt3__13setI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEEC2B8ue170006ESt16initializer_listIS1_ERKS3_
00000000002ad670	add	x1, sp, #0x28
00000000002ad674	mov	x0, x21
00000000002ad678	mov	x2, #0x0
00000000002ad67c	mov	w3, #0x0
00000000002ad680	bl	__ZN4Page22MakeCDChemicalPropertyERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEEP12StyledStringIcEi
00000000002ad684	mov	x21, x0
00000000002ad688	ldr	x1, [sp, #0x30]
00000000002ad68c	add	x0, sp, #0x28
00000000002ad690	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000002ad694	adrp	x1, 889 ; 0x626000
00000000002ad698	add	x1, x1, #0x2bf ; literal pool for: "StereoLabel"
00000000002ad69c	add	x0, sp, #0x28
00000000002ad6a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ad6a4	add	x0, x21, #0xe8
00000000002ad6a8	add	x1, sp, #0x28
00000000002ad6ac	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ad6b0	ldrsb	w8, [sp, #0x3f]
00000000002ad6b4	tbz	w8, #0x1f, 0x2ad6c0
00000000002ad6b8	ldr	x0, [sp, #0x28]
00000000002ad6bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ad6c0	add	x0, x21, #0x28
00000000002ad6c4	mov	w1, #0x2
00000000002ad6c8	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
00000000002ad6cc	mov	x0, x21
00000000002ad6d0	mov	w1, #0x1
00000000002ad6d4	bl	__ZN18CDChemicalProperty24SetChemicallySignificantEb
00000000002ad6d8	ldr	x8, [x21]
00000000002ad6dc	ldr	x8, [x8, #0x40]
00000000002ad6e0	mov	x0, x21
00000000002ad6e4	mov	x1, x19
00000000002ad6e8	blr	x8
00000000002ad6ec	ldr	x1, [x19, #0xf0]
00000000002ad6f0	ldr	x8, [x21]
00000000002ad6f4	ldr	x8, [x8, #0x40]
00000000002ad6f8	mov	x0, x21
00000000002ad6fc	blr	x8
00000000002ad700	ldr	x1, [x19, #0xf8]
00000000002ad704	ldr	x8, [x21]
00000000002ad708	ldr	x8, [x8, #0x40]
00000000002ad70c	mov	x0, x21
00000000002ad710	blr	x8
00000000002ad714	ldr	x0, [x21, #0xe0]
00000000002ad718	ldr	x8, [x0]
00000000002ad71c	ldr	x8, [x8, #0x480]
00000000002ad720	mov	x1, x20
00000000002ad724	mov	w2, #0x0
00000000002ad728	blr	x8
00000000002ad72c	ldr	x0, [x21, #0xe0]
00000000002ad730	ldr	x8, [x0]
00000000002ad734	ldr	x8, [x8, #0x28]
00000000002ad738	mov	w1, #0x0
00000000002ad73c	blr	x8
00000000002ad740	ldr	x8, [x19]
00000000002ad744	ldr	x8, [x8, #0xb0]
00000000002ad748	mov	x0, x19
00000000002ad74c	blr	x8
00000000002ad750	ldp	x29, x30, [sp, #0x60]
00000000002ad754	ldp	x20, x19, [sp, #0x50]
00000000002ad758	ldp	x22, x21, [sp, #0x40]
00000000002ad75c	add	sp, sp, #0x70
00000000002ad760	ret
00000000002ad764	mov	x0, x19
00000000002ad768	ldp	x29, x30, [sp, #0x60]
00000000002ad76c	ldp	x20, x19, [sp, #0x50]
00000000002ad770	ldp	x22, x21, [sp, #0x40]
00000000002ad774	add	sp, sp, #0x70
00000000002ad778	b	__ZN6CDBond21RemoveUserStereoLabelEv
00000000002ad77c	mov	w0, #0x20
00000000002ad780	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002ad784	mov	x19, x0
00000000002ad788	adrp	x1, 889 ; 0x626000
00000000002ad78c	add	x1, x1, #0x2b6 ; literal pool for: "fragment"
00000000002ad790	add	x0, sp, #0x28
00000000002ad794	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ad798	adrp	x1, 891 ; 0x628000
00000000002ad79c	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002ad7a0	add	x0, sp, #0x10
00000000002ad7a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ad7a8	mov	w21, #0x1
00000000002ad7ac	add	x1, sp, #0x28
00000000002ad7b0	add	x2, sp, #0x10
00000000002ad7b4	mov	x0, x19
00000000002ad7b8	mov	w3, #0xdfa
00000000002ad7bc	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002ad7c0	mov	w21, #0x0
00000000002ad7c4	adrp	x1, 973 ; 0x67a000
00000000002ad7c8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002ad7cc	adrp	x2, 972 ; 0x679000
00000000002ad7d0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002ad7d4	mov	x0, x19
00000000002ad7d8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002ad7dc	brk	#0x1
00000000002ad7e0	mov	x20, x0
00000000002ad7e4	ldrsb	w8, [sp, #0x27]
00000000002ad7e8	tbz	w8, #0x1f, 0x2ad7f4
00000000002ad7ec	ldr	x0, [sp, #0x10]
00000000002ad7f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ad7f4	ldrsb	w8, [sp, #0x3f]
00000000002ad7f8	tbz	w8, #0x1f, 0x2ad80c
00000000002ad7fc	ldr	x0, [sp, #0x28]
00000000002ad800	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ad804	tbnz	w21, #0x0, 0x2ad830
00000000002ad808	b	0x2ad864
00000000002ad80c	cbnz	w21, 0x2ad830
00000000002ad810	b	0x2ad864
00000000002ad814	mov	x20, x0
00000000002ad818	ldrsb	w8, [sp, #0x3f]
00000000002ad81c	tbz	w8, #0x1f, 0x2ad830
00000000002ad820	ldr	x0, [sp, #0x28]
00000000002ad824	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ad828	b	0x2ad830
00000000002ad82c	mov	x20, x0
00000000002ad830	mov	x0, x19
00000000002ad834	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002ad838	b	0x2ad864
00000000002ad83c	mov	x20, x0
00000000002ad840	ldrsb	w8, [sp, #0x3f]
00000000002ad844	tbz	w8, #0x1f, 0x2ad864
00000000002ad848	ldr	x0, [sp, #0x28]
00000000002ad84c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ad850	b	0x2ad864
00000000002ad854	mov	x20, x0
00000000002ad858	ldr	x1, [sp, #0x30]
00000000002ad85c	add	x0, sp, #0x28
00000000002ad860	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000002ad864	mov	x0, x20
00000000002ad868	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::RemoveConnectionsFromAtom(CDAtom*)`

- **符号原名**：`__ZN6CDBond25RemoveConnectionsFromAtomEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
00000000002a67a0	sub	sp, sp, #0x80
00000000002a67a4	stp	x22, x21, [sp, #0x50]
00000000002a67a8	stp	x20, x19, [sp, #0x60]
00000000002a67ac	stp	x29, x30, [sp, #0x70]
00000000002a67b0	add	x29, sp, #0x70
00000000002a67b4	mov	x20, x1
00000000002a67b8	mov	x19, x0
00000000002a67bc	mov	x0, x1
00000000002a67c0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a67c4	stp	xzr, xzr, [sp, #0x40]
00000000002a67c8	str	xzr, [sp, #0x38]
00000000002a67cc	ldp	x1, x2, [x0]
00000000002a67d0	sub	x8, x2, x1
00000000002a67d4	asr	x3, x8, #3
00000000002a67d8	add	x0, sp, #0x38
00000000002a67dc	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000002a67e0	ldp	x21, x8, [sp, #0x38]
00000000002a67e4	cmp	x21, x8
00000000002a67e8	b.eq	0x2a69a8
00000000002a67ec	ldr	x9, [x21]
00000000002a67f0	cmp	x9, x19
00000000002a67f4	b.eq	0x2a6808
00000000002a67f8	add	x21, x21, #0x8
00000000002a67fc	cmp	x21, x8
00000000002a6800	b.ne	0x2a67ec
00000000002a6804	mov	x21, x8
00000000002a6808	cmp	x21, x8
00000000002a680c	b.eq	0x2a69a4
00000000002a6810	add	x1, x21, #0x8
00000000002a6814	subs	x22, x8, x1
00000000002a6818	b.eq	0x2a6828
00000000002a681c	mov	x0, x21
00000000002a6820	mov	x2, x22
00000000002a6824	bl	0x575e9c ; symbol stub for: _memmove
00000000002a6828	add	x8, x21, x22
00000000002a682c	str	x8, [sp, #0x40]
00000000002a6830	add	x1, sp, #0x38
00000000002a6834	mov	x0, x20
00000000002a6838	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
00000000002a683c	mov	x0, x20
00000000002a6840	bl	__ZNK6CDAtom9IsLabeledEv
00000000002a6844	cbz	w0, 0x2a69a4
00000000002a6848	ldr	x8, [x20, #0xf8]
00000000002a684c	ldr	x0, [x8, #0x1b0]
00000000002a6850	cbz	x0, 0x2a69a4
00000000002a6854	adrp	x1, 1014 ; 0x69c000
00000000002a6858	add	x1, x1, #0x570
00000000002a685c	adrp	x2, 1014 ; 0x69c000
00000000002a6860	add	x2, x2, #0x628
00000000002a6864	mov	x3, #0x0
00000000002a6868	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002a686c	cbz	x0, 0x2a69a4
00000000002a6870	mov	x20, x0
00000000002a6874	ldr	x8, [x0, #0x58]
00000000002a6878	cbz	x8, 0x2a69a4
00000000002a687c	add	x1, x20, #0x48
00000000002a6880	add	x22, sp, #0x20
00000000002a6884	add	x0, sp, #0x20
00000000002a6888	bl	__ZNSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEEC2B8ue170006ERKSB_
00000000002a688c	ldr	x21, [sp, #0x20]
00000000002a6890	add	x8, x22, #0x8
00000000002a6894	cmp	x21, x8
00000000002a6898	b.eq	0x2a68f8
00000000002a689c	ldr	x9, [x21, #0x28]
00000000002a68a0	cmp	x9, x19
00000000002a68a4	b.eq	0x2a68e4
00000000002a68a8	ldr	x10, [x21, #0x8]
00000000002a68ac	cbz	x10, 0x2a68c0
00000000002a68b0	mov	x9, x10
00000000002a68b4	ldr	x10, [x10]
00000000002a68b8	cbnz	x10, 0x2a68b0
00000000002a68bc	b	0x2a68d4
00000000002a68c0	ldr	x9, [x21, #0x10]
00000000002a68c4	ldr	x10, [x9]
00000000002a68c8	cmp	x10, x21
00000000002a68cc	mov	x21, x9
00000000002a68d0	b.ne	0x2a68c0
00000000002a68d4	mov	x21, x9
00000000002a68d8	cmp	x9, x8
00000000002a68dc	b.ne	0x2a689c
00000000002a68e0	b	0x2a68f8
00000000002a68e4	add	x0, sp, #0x20
00000000002a68e8	mov	x1, x21
00000000002a68ec	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE21__remove_node_pointerEPNS_11__tree_nodeIS6_PvEE
00000000002a68f0	mov	x0, x21
00000000002a68f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a68f8	mov	x0, x20
00000000002a68fc	bl	__ZN21LabelParserContracted28GetHydrogenBondConnectionMapEv
00000000002a6900	mov	x1, x0
00000000002a6904	add	x22, sp, #0x8
00000000002a6908	add	x0, sp, #0x8
00000000002a690c	bl	__ZNSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEEC2B8ue170006ERKSB_
00000000002a6910	ldr	x21, [sp, #0x8]
00000000002a6914	add	x8, x22, #0x8
00000000002a6918	cmp	x21, x8
00000000002a691c	b.eq	0x2a697c
00000000002a6920	ldr	x9, [x21, #0x28]
00000000002a6924	cmp	x9, x19
00000000002a6928	b.eq	0x2a6968
00000000002a692c	ldr	x10, [x21, #0x8]
00000000002a6930	cbz	x10, 0x2a6944
00000000002a6934	mov	x9, x10
00000000002a6938	ldr	x10, [x10]
00000000002a693c	cbnz	x10, 0x2a6934
00000000002a6940	b	0x2a6958
00000000002a6944	ldr	x9, [x21, #0x10]
00000000002a6948	ldr	x10, [x9]
00000000002a694c	cmp	x10, x21
00000000002a6950	mov	x21, x9
00000000002a6954	b.ne	0x2a6944
00000000002a6958	mov	x21, x9
00000000002a695c	cmp	x9, x8
00000000002a6960	b.ne	0x2a6920
00000000002a6964	b	0x2a697c
00000000002a6968	add	x0, sp, #0x8
00000000002a696c	mov	x1, x21
00000000002a6970	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE21__remove_node_pointerEPNS_11__tree_nodeIS6_PvEE
00000000002a6974	mov	x0, x21
00000000002a6978	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a697c	add	x1, sp, #0x20
00000000002a6980	add	x2, sp, #0x8
00000000002a6984	mov	x0, x20
00000000002a6988	bl	__ZN21LabelParserContracted9SetECMapsERKNSt3__13mapIP6CDAtomP6CDBond6CDlessNS0_9allocatorINS0_4pairIKS3_S5_EEEEEESE_
00000000002a698c	ldr	x1, [sp, #0x10]
00000000002a6990	add	x0, sp, #0x8
00000000002a6994	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a6998	ldr	x1, [sp, #0x28]
00000000002a699c	add	x0, sp, #0x20
00000000002a69a0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a69a4	ldr	x21, [sp, #0x38]
00000000002a69a8	cbz	x21, 0x2a69b8
00000000002a69ac	str	x21, [sp, #0x40]
00000000002a69b0	mov	x0, x21
00000000002a69b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a69b8	ldp	x29, x30, [sp, #0x70]
00000000002a69bc	ldp	x20, x19, [sp, #0x60]
00000000002a69c0	ldp	x22, x21, [sp, #0x50]
00000000002a69c4	add	sp, sp, #0x80
00000000002a69c8	ret
00000000002a69cc	mov	x19, x0
00000000002a69d0	ldr	x1, [sp, #0x10]
00000000002a69d4	add	x0, sp, #0x8
00000000002a69d8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a69dc	b	0x2a69e8
00000000002a69e0	b	0x2a69f8
00000000002a69e4	mov	x19, x0
00000000002a69e8	ldr	x1, [sp, #0x28]
00000000002a69ec	add	x0, sp, #0x20
00000000002a69f0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a69f4	b	0x2a69fc
00000000002a69f8	mov	x19, x0
00000000002a69fc	ldr	x0, [sp, #0x38]
00000000002a6a00	cbz	x0, 0x2a6a0c
00000000002a6a04	str	x0, [sp, #0x40]
00000000002a6a08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6a0c	mov	x0, x19
00000000002a6a10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::FixConnectionsToAtom(CDAtom*, CDBond*)`

- **符号原名**：`__ZN6CDBond20FixConnectionsToAtomEP6CDAtomPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
00000000002a6a14	sub	sp, sp, #0xa0
00000000002a6a18	stp	x28, x27, [sp, #0x40]
00000000002a6a1c	stp	x26, x25, [sp, #0x50]
00000000002a6a20	stp	x24, x23, [sp, #0x60]
00000000002a6a24	stp	x22, x21, [sp, #0x70]
00000000002a6a28	stp	x20, x19, [sp, #0x80]
00000000002a6a2c	stp	x29, x30, [sp, #0x90]
00000000002a6a30	add	x29, sp, #0x90
00000000002a6a34	mov	x21, x2
00000000002a6a38	mov	x22, x1
00000000002a6a3c	mov	x19, x0
00000000002a6a40	mov	x0, x1
00000000002a6a44	bl	__ZNK6CDAtom9IsLabeledEv
00000000002a6a48	cbz	w0, 0x2a6c24
00000000002a6a4c	ldr	x23, [x22, #0xf8]
00000000002a6a50	ldr	x0, [x23, #0x1b0]
00000000002a6a54	cbz	x0, 0x2a6bb4
00000000002a6a58	adrp	x1, 1014 ; 0x69c000
00000000002a6a5c	add	x1, x1, #0x570
00000000002a6a60	adrp	x2, 1014 ; 0x69c000
00000000002a6a64	add	x2, x2, #0x628
00000000002a6a68	mov	x3, #0x0
00000000002a6a6c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002a6a70	cbz	x0, 0x2a6bb4
00000000002a6a74	mov	x20, x0
00000000002a6a78	add	x8, sp, #0x18
00000000002a6a7c	bl	__ZNK21LabelParserContracted19GetAttachmentPointsEv
00000000002a6a80	add	x1, x20, #0x48
00000000002a6a84	mov	x23, sp
00000000002a6a88	mov	x0, sp
00000000002a6a8c	bl	__ZNSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEEC2B8ue170006ERKSB_
00000000002a6a90	ldr	x25, [sp]
00000000002a6a94	add	x24, x23, #0x8
00000000002a6a98	cmp	x25, x24
00000000002a6a9c	b.eq	0x2a6b74
00000000002a6aa0	mov	w26, #0x0
00000000002a6aa4	adrp	x23, 980 ; 0x67a000
00000000002a6aa8	ldr	x23, [x23, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002a6aac	ldr	x8, [x25, #0x28]
00000000002a6ab0	cmp	x8, x21
00000000002a6ab4	b.eq	0x2a6b0c
00000000002a6ab8	mov	x0, x22
00000000002a6abc	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a6ac0	ldr	x27, [x0]
00000000002a6ac4	mov	x0, x22
00000000002a6ac8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a6acc	ldr	x8, [x0, #0x8]
00000000002a6ad0	cmp	x27, x8
00000000002a6ad4	b.eq	0x2a6af8
00000000002a6ad8	ldr	x9, [x25, #0x28]
00000000002a6adc	ldr	x10, [x27]
00000000002a6ae0	cmp	x10, x9
00000000002a6ae4	b.eq	0x2a6af8
00000000002a6ae8	add	x27, x27, #0x8
00000000002a6aec	cmp	x27, x8
00000000002a6af0	b.ne	0x2a6adc
00000000002a6af4	mov	x27, x8
00000000002a6af8	mov	x0, x22
00000000002a6afc	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002a6b00	ldr	x8, [x0, #0x8]
00000000002a6b04	cmp	x27, x8
00000000002a6b08	b.ne	0x2a6b30
00000000002a6b0c	add	x1, x25, #0x20
00000000002a6b10	str	x1, [sp, #0x38]
00000000002a6b14	mov	x0, sp
00000000002a6b18	add	x3, sp, #0x38
00000000002a6b1c	add	x4, sp, #0x30
00000000002a6b20	mov	x2, x23
00000000002a6b24	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a6b28	str	x19, [x0, #0x28]
00000000002a6b2c	mov	w26, #0x1
00000000002a6b30	ldr	x9, [x25, #0x8]
00000000002a6b34	cbz	x9, 0x2a6b48
00000000002a6b38	mov	x8, x9
00000000002a6b3c	ldr	x9, [x9]
00000000002a6b40	cbnz	x9, 0x2a6b38
00000000002a6b44	b	0x2a6b5c
00000000002a6b48	ldr	x8, [x25, #0x10]
00000000002a6b4c	ldr	x9, [x8]
00000000002a6b50	cmp	x9, x25
00000000002a6b54	mov	x25, x8
00000000002a6b58	b.ne	0x2a6b48
00000000002a6b5c	cmp	x8, x24
00000000002a6b60	b.eq	0x2a6b70
00000000002a6b64	eor	w9, w26, #0x1
00000000002a6b68	mov	x25, x8
00000000002a6b6c	tbnz	w9, #0x0, 0x2a6aac
00000000002a6b70	tbnz	w26, #0x0, 0x2a6bfc
00000000002a6b74	ldp	x8, x21, [sp, #0x10]
00000000002a6b78	ldr	x9, [sp, #0x20]
00000000002a6b7c	sub	x10, x9, x21
00000000002a6b80	cmp	x8, x10, asr #3
00000000002a6b84	ccmp	x21, x9, #0x4, lo
00000000002a6b88	b.eq	0x2a6bfc
00000000002a6b8c	mov	x0, sp
00000000002a6b90	mov	x1, x21
00000000002a6b94	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE4findIS3_EENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
00000000002a6b98	cmp	x24, x0
00000000002a6b9c	b.eq	0x2a6bd8
00000000002a6ba0	add	x21, x21, #0x8
00000000002a6ba4	ldr	x8, [sp, #0x20]
00000000002a6ba8	cmp	x21, x8
00000000002a6bac	b.ne	0x2a6b8c
00000000002a6bb0	b	0x2a6bfc
00000000002a6bb4	mov	x0, x23
00000000002a6bb8	ldp	x29, x30, [sp, #0x90]
00000000002a6bbc	ldp	x20, x19, [sp, #0x80]
00000000002a6bc0	ldp	x22, x21, [sp, #0x70]
00000000002a6bc4	ldp	x24, x23, [sp, #0x60]
00000000002a6bc8	ldp	x26, x25, [sp, #0x50]
00000000002a6bcc	ldp	x28, x27, [sp, #0x40]
00000000002a6bd0	add	sp, sp, #0xa0
00000000002a6bd4	b	__ZN6CDText11ClearParserEv
00000000002a6bd8	str	x21, [sp, #0x38]
00000000002a6bdc	adrp	x2, 980 ; 0x67a000
00000000002a6be0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002a6be4	mov	x0, sp
00000000002a6be8	add	x3, sp, #0x38
00000000002a6bec	add	x4, sp, #0x30
00000000002a6bf0	mov	x1, x21
00000000002a6bf4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a6bf8	str	x19, [x0, #0x28]
00000000002a6bfc	mov	x1, sp
00000000002a6c00	mov	x0, x20
00000000002a6c04	bl	__ZN21LabelParserContracted8SetECMapERKNSt3__13mapIP6CDAtomP6CDBond6CDlessNS0_9allocatorINS0_4pairIKS3_S5_EEEEEE
00000000002a6c08	ldr	x1, [sp, #0x8]
00000000002a6c0c	mov	x0, sp
00000000002a6c10	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a6c14	ldr	x0, [sp, #0x18]
00000000002a6c18	cbz	x0, 0x2a6c24
00000000002a6c1c	str	x0, [sp, #0x20]
00000000002a6c20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6c24	ldp	x29, x30, [sp, #0x90]
00000000002a6c28	ldp	x20, x19, [sp, #0x80]
00000000002a6c2c	ldp	x22, x21, [sp, #0x70]
00000000002a6c30	ldp	x24, x23, [sp, #0x60]
00000000002a6c34	ldp	x26, x25, [sp, #0x50]
00000000002a6c38	ldp	x28, x27, [sp, #0x40]
00000000002a6c3c	add	sp, sp, #0xa0
00000000002a6c40	ret
00000000002a6c44	b	0x2a6c60
00000000002a6c48	b	0x2a6c60
00000000002a6c4c	mov	x19, x0
00000000002a6c50	b	0x2a6c70
00000000002a6c54	b	0x2a6c60
00000000002a6c58	b	0x2a6c60
00000000002a6c5c	b	0x2a6c60
00000000002a6c60	mov	x19, x0
00000000002a6c64	ldr	x1, [sp, #0x8]
00000000002a6c68	mov	x0, sp
00000000002a6c6c	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a6c70	ldr	x0, [sp, #0x18]
00000000002a6c74	cbz	x0, 0x2a6c80
00000000002a6c78	str	x0, [sp, #0x20]
00000000002a6c7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6c80	mov	x0, x19
00000000002a6c84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::CreateBondDrawer() const`

- **符号原名**：`__ZNK6CDBond16CreateBondDrawerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：155 行

```asm
00000000002ad340	sub	sp, sp, #0x40
00000000002ad344	stp	x20, x19, [sp, #0x20]
00000000002ad348	stp	x29, x30, [sp, #0x30]
00000000002ad34c	add	x29, sp, #0x30
00000000002ad350	mov	x20, x0
00000000002ad354	mov	x19, x8
00000000002ad358	ldr	w8, [x0, #0x10c]
00000000002ad35c	cmp	w8, #0x2
00000000002ad360	b.eq	0x2ad388
00000000002ad364	cmp	w8, #0x1
00000000002ad368	b.ne	0x2ad39c
00000000002ad36c	ldrb	w8, [x20, #0x128]
00000000002ad370	cbz	w8, 0x2ad3c4
00000000002ad374	add	x8, sp, #0x8
00000000002ad378	add	x0, sp, #0x18
00000000002ad37c	mov	x1, x20
00000000002ad380	bl	__ZNSt3__115allocate_sharedB8ue170006I16BondDrawerRoutedNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad384	b	0x2ad3ac
00000000002ad388	add	x8, sp, #0x8
00000000002ad38c	add	x0, sp, #0x18
00000000002ad390	mov	x1, x20
00000000002ad394	bl	__ZNSt3__115allocate_sharedB8ue170006I16BondDrawerDoubleNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad398	b	0x2ad3ac
00000000002ad39c	add	x8, sp, #0x8
00000000002ad3a0	add	x0, sp, #0x18
00000000002ad3a4	mov	x1, x20
00000000002ad3a8	bl	__ZNSt3__115allocate_sharedB8ue170006I20BondDrawerTripleQuadNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad3ac	ldp	x8, x9, [sp, #0x8]
00000000002ad3b0	stp	x8, x9, [x19]
00000000002ad3b4	ldp	x29, x30, [sp, #0x30]
00000000002ad3b8	ldp	x20, x19, [sp, #0x20]
00000000002ad3bc	add	sp, sp, #0x40
00000000002ad3c0	ret
00000000002ad3c4	ldrb	w8, [x20, #0x108]
00000000002ad3c8	cmp	w8, #0x1
00000000002ad3cc	b.ne	0x2ad3f8
00000000002ad3d0	ldr	w8, [x20, #0x124]
00000000002ad3d4	cmp	w8, #0x4
00000000002ad3d8	b.eq	0x2ad4a0
00000000002ad3dc	cmp	w8, #0x3
00000000002ad3e0	b.ne	0x2ad3f8
00000000002ad3e4	add	x8, sp, #0x8
00000000002ad3e8	add	x0, sp, #0x18
00000000002ad3ec	mov	x1, x20
00000000002ad3f0	bl	__ZNSt3__115allocate_sharedB8ue170006I19BondDrawerStaggeredNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad3f4	b	0x2ad3ac
00000000002ad3f8	mov	x0, x20
00000000002ad3fc	bl	__ZNK6CDBond14IsSequenceBondEv
00000000002ad400	cbz	w0, 0x2ad450
00000000002ad404	ldr	w8, [x20, #0x10c]
00000000002ad408	cmp	w8, #0x1
00000000002ad40c	b.ne	0x2ad450
00000000002ad410	ldrb	w8, [x20, #0x108]
00000000002ad414	cmp	w8, #0x1
00000000002ad418	b.ne	0x2ad450
00000000002ad41c	ldr	w8, [x20, #0x124]
00000000002ad420	cmp	w8, #0x2
00000000002ad424	b.ne	0x2ad450
00000000002ad428	add	x8, sp, #0x8
00000000002ad42c	add	x0, sp, #0x18
00000000002ad430	mov	x1, x20
00000000002ad434	bl	__ZNSt3__115allocate_sharedB8ue170006I17BondDrawerBridgedNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad438	ldp	x8, x9, [sp, #0x8]
00000000002ad43c	stp	x8, x9, [x19]
00000000002ad440	stp	xzr, xzr, [sp, #0x8]
00000000002ad444	add	x0, sp, #0x8
00000000002ad448	bl	__ZNSt3__110shared_ptrI17BondDrawerBridgedED2B8ue170006Ev
00000000002ad44c	b	0x2ad3b4
00000000002ad450	ldrsb	w8, [x20, #0x108]
00000000002ad454	sub	w8, w8, #0x1
00000000002ad458	cmp	w8, #0x13
00000000002ad45c	b.hi	0x2ad554
00000000002ad460	adrp	x9, 743 ; 0x594000
00000000002ad464	add	x9, x9, #0xb4b
00000000002ad468	adr	x10, #16
00000000002ad46c	ldrb	w11, [x9, x8]
00000000002ad470	add	x10, x10, x11, lsl #2
00000000002ad474	br	x10
00000000002ad478	add	x8, sp, #0x8
00000000002ad47c	add	x0, sp, #0x18
00000000002ad480	mov	x1, x20
00000000002ad484	bl	__ZNSt3__115allocate_sharedB8ue170006I21BondDrawerSingleSolidNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad488	ldp	x8, x9, [sp, #0x8]
00000000002ad48c	stp	x8, x9, [x19]
00000000002ad490	stp	xzr, xzr, [sp, #0x8]
00000000002ad494	add	x0, sp, #0x8
00000000002ad498	bl	__ZNSt3__110shared_ptrI21BondDrawerSingleSolidED2B8ue170006Ev
00000000002ad49c	b	0x2ad3b4
00000000002ad4a0	add	x8, sp, #0x8
00000000002ad4a4	add	x0, sp, #0x18
00000000002ad4a8	mov	x1, x20
00000000002ad4ac	bl	__ZNSt3__115allocate_sharedB8ue170006I16BondDrawerCyclicNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad4b0	b	0x2ad3ac
00000000002ad4b4	add	x8, sp, #0x8
00000000002ad4b8	add	x0, sp, #0x18
00000000002ad4bc	mov	x1, x20
00000000002ad4c0	bl	__ZNSt3__115allocate_sharedB8ue170006I16BondDrawerWedgedNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad4c4	ldp	x8, x9, [sp, #0x8]
00000000002ad4c8	stp	x8, x9, [x19]
00000000002ad4cc	stp	xzr, xzr, [sp, #0x8]
00000000002ad4d0	add	x0, sp, #0x8
00000000002ad4d4	bl	__ZNSt3__110shared_ptrI16BondDrawerWedgedED2B8ue170006Ev
00000000002ad4d8	b	0x2ad3b4
00000000002ad4dc	add	x8, sp, #0x8
00000000002ad4e0	add	x0, sp, #0x18
00000000002ad4e4	mov	x1, x20
00000000002ad4e8	bl	__ZNSt3__115allocate_sharedB8ue170006I16BondDrawerHashedNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad4ec	ldp	x8, x9, [sp, #0x8]
00000000002ad4f0	stp	x8, x9, [x19]
00000000002ad4f4	stp	xzr, xzr, [sp, #0x8]
00000000002ad4f8	add	x0, sp, #0x8
00000000002ad4fc	bl	__ZNSt3__110shared_ptrI16BondDrawerHashedED2B8ue170006Ev
00000000002ad500	b	0x2ad3b4
00000000002ad504	add	x8, sp, #0x8
00000000002ad508	add	x0, sp, #0x18
00000000002ad50c	mov	x1, x20
00000000002ad510	bl	__ZNSt3__115allocate_sharedB8ue170006I16BondDrawerDashedNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad514	ldp	x8, x9, [sp, #0x8]
00000000002ad518	stp	x8, x9, [x19]
00000000002ad51c	stp	xzr, xzr, [sp, #0x8]
00000000002ad520	add	x0, sp, #0x8
00000000002ad524	bl	__ZNSt3__110shared_ptrI16BondDrawerDashedED2B8ue170006Ev
00000000002ad528	b	0x2ad3b4
00000000002ad52c	add	x8, sp, #0x8
00000000002ad530	add	x0, sp, #0x18
00000000002ad534	mov	x1, x20
00000000002ad538	bl	__ZNSt3__115allocate_sharedB8ue170006I16BondDrawerDativeNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad53c	ldp	x8, x9, [sp, #0x8]
00000000002ad540	stp	x8, x9, [x19]
00000000002ad544	stp	xzr, xzr, [sp, #0x8]
00000000002ad548	add	x0, sp, #0x8
00000000002ad54c	bl	__ZNSt3__110shared_ptrI16BondDrawerDativeED2B8ue170006Ev
00000000002ad550	b	0x2ad3b4
00000000002ad554	stp	xzr, xzr, [x19]
00000000002ad558	b	0x2ad3b4
00000000002ad55c	add	x8, sp, #0x8
00000000002ad560	add	x0, sp, #0x18
00000000002ad564	mov	x1, x20
00000000002ad568	bl	__ZNSt3__115allocate_sharedB8ue170006I18BondDrawerSquiggleNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad56c	ldp	x8, x9, [sp, #0x8]
00000000002ad570	stp	x8, x9, [x19]
00000000002ad574	stp	xzr, xzr, [sp, #0x8]
00000000002ad578	add	x0, sp, #0x8
00000000002ad57c	bl	__ZNSt3__110shared_ptrI18BondDrawerSquiggleED2B8ue170006Ev
00000000002ad580	b	0x2ad3b4
00000000002ad584	add	x8, sp, #0x8
00000000002ad588	add	x0, sp, #0x18
00000000002ad58c	mov	x1, x20
00000000002ad590	bl	__ZNSt3__115allocate_sharedB8ue170006I18BondDrawerHydrogenNS_9allocatorIS1_EEJRK6CDBondEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000002ad594	ldp	x8, x9, [sp, #0x8]
00000000002ad598	stp	x8, x9, [x19]
00000000002ad59c	stp	xzr, xzr, [sp, #0x8]
00000000002ad5a0	add	x0, sp, #0x8
00000000002ad5a4	bl	__ZNSt3__110shared_ptrI18BondDrawerHydrogenED2B8ue170006Ev
00000000002ad5a8	b	0x2ad3b4
```

### `CDBond::NearRoutedBond(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK6CDBond14NearRoutedBondERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
00000000002a43f0	sub	sp, sp, #0x90
00000000002a43f4	stp	d9, d8, [sp, #0x30]
00000000002a43f8	stp	x26, x25, [sp, #0x40]
00000000002a43fc	stp	x24, x23, [sp, #0x50]
00000000002a4400	stp	x22, x21, [sp, #0x60]
00000000002a4404	stp	x20, x19, [sp, #0x70]
00000000002a4408	stp	x29, x30, [sp, #0x80]
00000000002a440c	add	x29, sp, #0x80
00000000002a4410	mov	x19, x1
00000000002a4414	mov	x20, x0
00000000002a4418	add	x21, x0, #0x350
00000000002a441c	ldrb	w8, [x0, #0x368]
00000000002a4420	cbnz	w8, 0x2a442c
00000000002a4424	mov	x0, x21
00000000002a4428	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a442c	ldr	x22, [x20, #0x350]
00000000002a4430	ldr	x8, [x20, #0x358]
00000000002a4434	cmp	x22, x8
00000000002a4438	b.eq	0x2a452c
00000000002a443c	ldrb	w8, [x20, #0x368]
00000000002a4440	cbnz	w8, 0x2a4450
00000000002a4444	mov	x0, x21
00000000002a4448	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a444c	ldr	x22, [x21]
00000000002a4450	ldp	x9, x8, [x22, #0x40]
00000000002a4454	sub	x8, x8, x9
00000000002a4458	asr	x8, x8, #3
00000000002a445c	mov	x9, #-0x5555555555555556
00000000002a4460	movk	x9, #0xaaab
00000000002a4464	mul	x8, x8, x9
00000000002a4468	cmp	x8, #0x5
00000000002a446c	b.ls	0x2a4590
00000000002a4470	ldrb	w9, [x20, #0x368]
00000000002a4474	mov	x8, x22
00000000002a4478	cbnz	w9, 0x2a4488
00000000002a447c	mov	x0, x21
00000000002a4480	bl	__ZNK9LazyValueINSt3__16vectorI8BondPartNS0_9allocatorIS2_EEEEE11RecalculateEv
00000000002a4484	ldr	x8, [x21]
00000000002a4488	ldr	d8, [x8, #0x30]
00000000002a448c	mov	x0, x20
00000000002a4490	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a4494	fadd	d8, d8, d0
00000000002a4498	mov	x0, x20
00000000002a449c	bl	__ZN12_GLOBAL__N_120IsRoutedBondStraightERK6CDBond
00000000002a44a0	mov	x8, #0x0
00000000002a44a4	cmp	w0, #0x0
00000000002a44a8	mov	w9, #0x3
00000000002a44ac	csinc	x20, x9, xzr, ne
00000000002a44b0	add	x9, x20, x20, lsl #1
00000000002a44b4	lsl	x21, x9, #3
00000000002a44b8	neg	x23, x20
00000000002a44bc	mov	x24, #-0x5555555555555556
00000000002a44c0	movk	x24, #0xaaab
00000000002a44c4	ldp	x9, x10, [x22, #0x40]
00000000002a44c8	sub	x10, x10, x9
00000000002a44cc	asr	x10, x10, #3
00000000002a44d0	neg	x11, x20
00000000002a44d4	madd	x25, x10, x24, x11
00000000002a44d8	add	x23, x23, x20
00000000002a44dc	cmp	x23, x25
00000000002a44e0	b.hs	0x2a4504
00000000002a44e4	add	x26, x8, x21
00000000002a44e8	add	x1, x9, x8
00000000002a44ec	add	x2, x1, x21
00000000002a44f0	mov	x0, x19
00000000002a44f4	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
00000000002a44f8	fcmp	d0, d8
00000000002a44fc	mov	x8, x26
00000000002a4500	b.pl	0x2a44c4
00000000002a4504	cmp	x23, x25
00000000002a4508	cset	w0, lo
00000000002a450c	ldp	x29, x30, [sp, #0x80]
00000000002a4510	ldp	x20, x19, [sp, #0x70]
00000000002a4514	ldp	x22, x21, [sp, #0x60]
00000000002a4518	ldp	x24, x23, [sp, #0x50]
00000000002a451c	ldp	x26, x25, [sp, #0x40]
00000000002a4520	ldp	d9, d8, [sp, #0x30]
00000000002a4524	add	sp, sp, #0x90
00000000002a4528	ret
00000000002a452c	mov	w0, #0x20
00000000002a4530	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002a4534	mov	x19, x0
00000000002a4538	adrp	x1, 900 ; 0x628000
00000000002a453c	add	x1, x1, #0x9cd ; literal pool for: "!GetBondParts().empty()"
00000000002a4540	add	x0, sp, #0x18
00000000002a4544	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a4548	adrp	x1, 900 ; 0x628000
00000000002a454c	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002a4550	mov	x0, sp
00000000002a4554	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a4558	mov	w21, #0x1
00000000002a455c	add	x1, sp, #0x18
00000000002a4560	mov	x2, sp
00000000002a4564	mov	x0, x19
00000000002a4568	mov	w3, #0x284
00000000002a456c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002a4570	mov	w21, #0x0
00000000002a4574	adrp	x1, 982 ; 0x67a000
00000000002a4578	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002a457c	adrp	x2, 981 ; 0x679000
00000000002a4580	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002a4584	mov	x0, x19
00000000002a4588	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002a458c	b	0x2a45f0
00000000002a4590	mov	w0, #0x20
00000000002a4594	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002a4598	mov	x19, x0
00000000002a459c	adrp	x1, 884 ; 0x618000
00000000002a45a0	add	x1, x1, #0x98b ; literal pool for: "points.size() >= 6"
00000000002a45a4	add	x0, sp, #0x18
00000000002a45a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a45ac	adrp	x1, 900 ; 0x628000
00000000002a45b0	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002a45b4	mov	x0, sp
00000000002a45b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a45bc	mov	w21, #0x1
00000000002a45c0	add	x1, sp, #0x18
00000000002a45c4	mov	x2, sp
00000000002a45c8	mov	x0, x19
00000000002a45cc	mov	w3, #0x288
00000000002a45d0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002a45d4	mov	w21, #0x0
00000000002a45d8	adrp	x1, 982 ; 0x67a000
00000000002a45dc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002a45e0	adrp	x2, 981 ; 0x679000
00000000002a45e4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002a45e8	mov	x0, x19
00000000002a45ec	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002a45f0	brk	#0x1
00000000002a45f4	b	0x2a45fc
00000000002a45f8	b	0x2a4628
00000000002a45fc	mov	x20, x0
00000000002a4600	ldrsb	w8, [sp, #0x17]
00000000002a4604	tbz	w8, #0x1f, 0x2a4610
00000000002a4608	ldr	x0, [sp]
00000000002a460c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a4610	ldrsb	w8, [sp, #0x2f]
00000000002a4614	tbz	w8, #0x1f, 0x2a4620
00000000002a4618	ldr	x0, [sp, #0x18]
00000000002a461c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a4620	tbnz	w21, #0x0, 0x2a4648
00000000002a4624	b	0x2a4650
00000000002a4628	mov	x20, x0
00000000002a462c	ldrsb	w8, [sp, #0x2f]
00000000002a4630	tbz	w8, #0x1f, 0x2a4648
00000000002a4634	ldr	x0, [sp, #0x18]
00000000002a4638	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a463c	b	0x2a4648
00000000002a4640	b	0x2a4644
00000000002a4644	mov	x20, x0
00000000002a4648	mov	x0, x19
00000000002a464c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002a4650	mov	x0, x20
00000000002a4654	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::GetChildHighlightObjects() const`

- **符号原名**：`__ZNK6CDBond24GetChildHighlightObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：149 行

```asm
00000000002a7968	sub	sp, sp, #0x70
00000000002a796c	stp	x28, x27, [sp, #0x10]
00000000002a7970	stp	x26, x25, [sp, #0x20]
00000000002a7974	stp	x24, x23, [sp, #0x30]
00000000002a7978	stp	x22, x21, [sp, #0x40]
00000000002a797c	stp	x20, x19, [sp, #0x50]
00000000002a7980	stp	x29, x30, [sp, #0x60]
00000000002a7984	add	x29, sp, #0x60
00000000002a7988	mov	x20, x0
00000000002a798c	mov	x19, x8
00000000002a7990	stp	xzr, xzr, [x8]
00000000002a7994	str	xzr, [x8, #0x10]
00000000002a7998	mov	w0, #0x24
00000000002a799c	bl	__Z18IsFeatureAvailable7Feature
00000000002a79a0	cbz	w0, 0x2a79c4
00000000002a79a4	bl	__Z14GetCurrentToolv
00000000002a79a8	cmp	w0, #0xd
00000000002a79ac	b.ne	0x2a79c4
00000000002a79b0	ldr	x8, [x20]
00000000002a79b4	ldr	x8, [x8, #0x70]
00000000002a79b8	mov	x0, x20
00000000002a79bc	blr	x8
00000000002a79c0	tbnz	w0, #0x1f, 0x2a79e4
00000000002a79c4	ldp	x29, x30, [sp, #0x60]
00000000002a79c8	ldp	x20, x19, [sp, #0x50]
00000000002a79cc	ldp	x22, x21, [sp, #0x40]
00000000002a79d0	ldp	x24, x23, [sp, #0x30]
00000000002a79d4	ldp	x26, x25, [sp, #0x20]
00000000002a79d8	ldp	x28, x27, [sp, #0x10]
00000000002a79dc	add	sp, sp, #0x70
00000000002a79e0	ret
00000000002a79e4	ldr	x0, [x20, #0xf0]
00000000002a79e8	bl	__ZNK6CDAtom14GetMappedAtomsEv
00000000002a79ec	mov	x21, x0
00000000002a79f0	ldr	x0, [x20, #0xf8]
00000000002a79f4	bl	__ZNK6CDAtom14GetMappedAtomsEv
00000000002a79f8	str	x0, [sp, #0x8]
00000000002a79fc	cbz	x21, 0x2a79c4
00000000002a7a00	ldr	x8, [sp, #0x8]
00000000002a7a04	cbz	x8, 0x2a79c4
00000000002a7a08	ldr	x28, [x21], #0x8
00000000002a7a0c	str	x21, [sp]
00000000002a7a10	cmp	x28, x21
00000000002a7a14	b.eq	0x2a79c4
00000000002a7a18	ldr	x8, [sp, #0x8]
00000000002a7a1c	add	x25, x8, #0x8
00000000002a7a20	add	x23, x19, #0x10
00000000002a7a24	mov	x26, #0x7ffffffffffffff8
00000000002a7a28	mov	x27, #0x1fffffffffffffff
00000000002a7a2c	ldr	x8, [sp, #0x8]
00000000002a7a30	ldr	x22, [x8]
00000000002a7a34	cmp	x22, x25
00000000002a7a38	b.eq	0x2a7b40
00000000002a7a3c	ldr	x0, [x28, #0x20]
00000000002a7a40	ldr	x1, [x22, #0x20]
00000000002a7a44	cmp	x0, x1
00000000002a7a48	b.eq	0x2a7b08
00000000002a7a4c	mov	w2, #-0x1
00000000002a7a50	mov	w3, #-0x1
00000000002a7a54	bl	__Z11BondBetweenPK6CDAtomS1_aa
00000000002a7a58	mov	x24, x0
00000000002a7a5c	cmp	x0, #0x0
00000000002a7a60	ccmp	x0, x20, #0x4, ne
00000000002a7a64	b.eq	0x2a7b08
00000000002a7a68	ldp	x9, x8, [x19, #0x8]
00000000002a7a6c	cmp	x9, x8
00000000002a7a70	b.hs	0x2a7a80
00000000002a7a74	str	x24, [x9], #0x8
00000000002a7a78	str	x9, [x19, #0x8]
00000000002a7a7c	b	0x2a7b08
00000000002a7a80	ldr	x10, [x19]
00000000002a7a84	sub	x9, x9, x10
00000000002a7a88	asr	x21, x9, #3
00000000002a7a8c	add	x9, x21, #0x1
00000000002a7a90	lsr	x11, x9, #61
00000000002a7a94	cbnz	x11, 0x2a7b80
00000000002a7a98	sub	x8, x8, x10
00000000002a7a9c	asr	x10, x8, #2
00000000002a7aa0	cmp	x10, x9
00000000002a7aa4	csel	x9, x10, x9, hi
00000000002a7aa8	cmp	x8, x26
00000000002a7aac	csel	x1, x9, x27, lo
00000000002a7ab0	cbz	x1, 0x2a7ac0
00000000002a7ab4	mov	x0, x23
00000000002a7ab8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002a7abc	b	0x2a7ac4
00000000002a7ac0	mov	x0, #0x0
00000000002a7ac4	add	x9, x0, x21, lsl #3
00000000002a7ac8	mov	x10, x9
00000000002a7acc	str	x24, [x10], #0x8
00000000002a7ad0	ldp	x11, x8, [x19]
00000000002a7ad4	cmp	x8, x11
00000000002a7ad8	b.eq	0x2a7af0
00000000002a7adc	ldr	x12, [x8, #-0x8]!
00000000002a7ae0	str	x12, [x9, #-0x8]!
00000000002a7ae4	cmp	x8, x11
00000000002a7ae8	b.ne	0x2a7adc
00000000002a7aec	ldr	x8, [x19]
00000000002a7af0	add	x11, x0, x1, lsl #3
00000000002a7af4	stp	x9, x10, [x19]
00000000002a7af8	str	x11, [x19, #0x10]
00000000002a7afc	cbz	x8, 0x2a7b08
00000000002a7b00	mov	x0, x8
00000000002a7b04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7b08	ldr	x9, [x22, #0x8]
00000000002a7b0c	cbz	x9, 0x2a7b20
00000000002a7b10	mov	x8, x9
00000000002a7b14	ldr	x9, [x9]
00000000002a7b18	cbnz	x9, 0x2a7b10
00000000002a7b1c	b	0x2a7b34
00000000002a7b20	ldr	x8, [x22, #0x10]
00000000002a7b24	ldr	x9, [x8]
00000000002a7b28	cmp	x9, x22
00000000002a7b2c	mov	x22, x8
00000000002a7b30	b.ne	0x2a7b20
00000000002a7b34	mov	x22, x8
00000000002a7b38	cmp	x8, x25
00000000002a7b3c	b.ne	0x2a7a3c
00000000002a7b40	ldr	x9, [x28, #0x8]
00000000002a7b44	cbz	x9, 0x2a7b58
00000000002a7b48	mov	x8, x9
00000000002a7b4c	ldr	x9, [x9]
00000000002a7b50	cbnz	x9, 0x2a7b48
00000000002a7b54	b	0x2a7b6c
00000000002a7b58	ldr	x8, [x28, #0x10]
00000000002a7b5c	ldr	x9, [x8]
00000000002a7b60	cmp	x9, x28
00000000002a7b64	mov	x28, x8
00000000002a7b68	b.ne	0x2a7b58
00000000002a7b6c	mov	x28, x8
00000000002a7b70	ldr	x9, [sp]
00000000002a7b74	cmp	x8, x9
00000000002a7b78	b.ne	0x2a7a2c
00000000002a7b7c	b	0x2a79c4
00000000002a7b80	mov	x0, x19
00000000002a7b84	bl	__ZNKSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000002a7b88	brk	#0x1
00000000002a7b8c	b	0x2a7ba0
00000000002a7b90	b	0x2a7ba0
00000000002a7b94	b	0x2a7ba0
00000000002a7b98	b	0x2a7ba0
00000000002a7b9c	b	0x2a7ba0
00000000002a7ba0	mov	x20, x0
00000000002a7ba4	ldr	x0, [x19]
00000000002a7ba8	cbz	x0, 0x2a7bb4
00000000002a7bac	str	x0, [x19, #0x8]
00000000002a7bb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7bb4	mov	x0, x20
00000000002a7bb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::SetTypeAndOrder(signed char, unsigned int, bool)`

- **符号原名**：`__ZN6CDBond15SetTypeAndOrderEajb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：145 行

```asm
00000000002a7248	stp	x24, x23, [sp, #-0x40]!
00000000002a724c	stp	x22, x21, [sp, #0x10]
00000000002a7250	stp	x20, x19, [sp, #0x20]
00000000002a7254	stp	x29, x30, [sp, #0x30]
00000000002a7258	add	x29, sp, #0x30
00000000002a725c	ldrb	w8, [x0, #0x108]
00000000002a7260	ldr	w24, [x0, #0x10c]
00000000002a7264	cmp	w8, w1, uxtb
00000000002a7268	ccmp	w24, w2, #0x0, eq
00000000002a726c	b.eq	0x2a73b0
00000000002a7270	mov	x20, x1
00000000002a7274	cmp	w8, #0x13
00000000002a7278	cset	w8, eq
00000000002a727c	cmp	w1, #0x13
00000000002a7280	cset	w9, ne
00000000002a7284	eor	w8, w9, w8
00000000002a7288	tbz	w8, #0x0, 0x2a7438
00000000002a728c	mov	x22, x3
00000000002a7290	mov	x21, x2
00000000002a7294	mov	x19, x0
00000000002a7298	bl	__ZNK8CDObject9IsUndoingEv
00000000002a729c	tbnz	w0, #0x0, 0x2a72a8
00000000002a72a0	mov	x0, x19
00000000002a72a4	bl	__ZNK6CDBond8ModifiedEv
00000000002a72a8	mov	w0, #0x70
00000000002a72ac	bl	0x5759bc ; symbol stub for: __Znwm
00000000002a72b0	mov	x23, x0
00000000002a72b4	mov	x1, x19
00000000002a72b8	bl	__ZN18UndoBondPropertiesC1EP6CDBond
00000000002a72bc	ldr	x8, [x19]
00000000002a72c0	ldr	x8, [x8, #0x1c8]
00000000002a72c4	mov	x0, x19
00000000002a72c8	mov	x1, x23
00000000002a72cc	mov	w2, #0x1
00000000002a72d0	blr	x8
00000000002a72d4	cbz	w22, 0x2a72ec
00000000002a72d8	mov	x0, x19
00000000002a72dc	mov	x1, x20
00000000002a72e0	mov	x2, x21
00000000002a72e4	bl	__ZNK6CDBond30NeedToRectifyImplicitHydrogensEaj
00000000002a72e8	mov	x22, x0
00000000002a72ec	cmp	w21, #0x2
00000000002a72f0	b.ne	0x2a73c4
00000000002a72f4	cmp	w24, w21
00000000002a72f8	b.ne	0x2a73c4
00000000002a72fc	ldrb	w8, [x19, #0x108]
00000000002a7300	eor	w8, w8, w20
00000000002a7304	mov	w9, #-0xc
00000000002a7308	and	w21, w8, w9
00000000002a730c	mov	x0, x19
00000000002a7310	mov	w1, #0x2
00000000002a7314	bl	__ZN6CDBond12SetBondOrderEj
00000000002a7318	ldrb	w8, [x19, #0x108]
00000000002a731c	cmp	w8, w20, uxtb
00000000002a7320	b.eq	0x2a7340
00000000002a7324	strb	w20, [x19, #0x108]
00000000002a7328	eor	w8, w8, w20
00000000002a732c	tbz	w8, #0x5, 0x2a7338
00000000002a7330	mov	x0, x19
00000000002a7334	bl	__ZN6CDBond21RemoveUserStereoLabelEv
00000000002a7338	strb	wzr, [x19, #0x470]
00000000002a733c	strb	wzr, [x19, #0x419]
00000000002a7340	tst	w21, #0xff
00000000002a7344	b.ne	0x2a73f8
00000000002a7348	cbz	w22, 0x2a7374
00000000002a734c	ldr	x0, [x19, #0xf0]
00000000002a7350	mov	x1, #0x0
00000000002a7354	mov	w2, #0x0
00000000002a7358	mov	x3, #0x0
00000000002a735c	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000002a7360	ldr	x0, [x19, #0xf8]
00000000002a7364	mov	x1, #0x0
00000000002a7368	mov	w2, #0x0
00000000002a736c	mov	x3, #0x0
00000000002a7370	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000002a7374	ldr	x8, [x19]
00000000002a7378	ldr	x8, [x8, #0xb0]
00000000002a737c	mov	x0, x19
00000000002a7380	blr	x8
00000000002a7384	ldr	x0, [x19, #0xf0]
00000000002a7388	ldr	x8, [x0]
00000000002a738c	ldr	x8, [x8, #0xb0]
00000000002a7390	blr	x8
00000000002a7394	ldr	x0, [x19, #0xf8]
00000000002a7398	ldr	x8, [x0]
00000000002a739c	ldr	x8, [x8, #0xb0]
00000000002a73a0	blr	x8
00000000002a73a4	mov	x0, x19
00000000002a73a8	bl	__ZNK8CDObject9IsUndoingEv
00000000002a73ac	tbz	w0, #0x0, 0x2a7410
00000000002a73b0	ldp	x29, x30, [sp, #0x30]
00000000002a73b4	ldp	x20, x19, [sp, #0x20]
00000000002a73b8	ldp	x22, x21, [sp, #0x10]
00000000002a73bc	ldp	x24, x23, [sp], #0x40
00000000002a73c0	ret
00000000002a73c4	mov	x0, x19
00000000002a73c8	mov	x1, x21
00000000002a73cc	bl	__ZN6CDBond12SetBondOrderEj
00000000002a73d0	ldrb	w8, [x19, #0x108]
00000000002a73d4	cmp	w8, w20, uxtb
00000000002a73d8	b.eq	0x2a73f8
00000000002a73dc	strb	w20, [x19, #0x108]
00000000002a73e0	eor	w8, w8, w20
00000000002a73e4	tbz	w8, #0x5, 0x2a73f0
00000000002a73e8	mov	x0, x19
00000000002a73ec	bl	__ZN6CDBond21RemoveUserStereoLabelEv
00000000002a73f0	strb	wzr, [x19, #0x470]
00000000002a73f4	strb	wzr, [x19, #0x419]
00000000002a73f8	ldr	x8, [x19]
00000000002a73fc	ldr	x8, [x8, #0x348]
00000000002a7400	mov	x0, x19
00000000002a7404	blr	x8
00000000002a7408	cbnz	w22, 0x2a734c
00000000002a740c	b	0x2a7374
00000000002a7410	ldr	x8, [x19]
00000000002a7414	ldr	x8, [x8, #0x1c0]
00000000002a7418	mov	x0, x19
00000000002a741c	blr	x8
00000000002a7420	mov	x0, x19
00000000002a7424	ldp	x29, x30, [sp, #0x30]
00000000002a7428	ldp	x20, x19, [sp, #0x20]
00000000002a742c	ldp	x22, x21, [sp, #0x10]
00000000002a7430	ldp	x24, x23, [sp], #0x40
00000000002a7434	b	__ZNK6CDBond8ModifiedEv
00000000002a7438	mov	w0, #0x10
00000000002a743c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002a7440	mov	x19, x0
00000000002a7444	adrp	x1, 897 ; 0x628000
00000000002a7448	add	x1, x1, #0xc68 ; literal pool for: "A hydrogen bond cannot be replaced with any other type of bond"
00000000002a744c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000002a7450	adrp	x1, 979 ; 0x67a000
00000000002a7454	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000002a7458	adrp	x2, 979 ; 0x67a000
00000000002a745c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002a7460	mov	x0, x19
00000000002a7464	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002a7468	mov	x20, x0
00000000002a746c	mov	x0, x19
00000000002a7470	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002a7474	b	0x2a7484
00000000002a7478	mov	x20, x0
00000000002a747c	mov	x0, x23
00000000002a7480	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a7484	mov	x0, x20
00000000002a7488	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK6CDBond15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000002a58b0	stp	d9, d8, [sp, #-0x40]!
00000000002a58b4	stp	x22, x21, [sp, #0x10]
00000000002a58b8	stp	x20, x19, [sp, #0x20]
00000000002a58bc	stp	x29, x30, [sp, #0x30]
00000000002a58c0	add	x29, sp, #0x30
00000000002a58c4	mov	x20, x1
00000000002a58c8	mov	x19, x0
00000000002a58cc	ldr	x8, [x0]
00000000002a58d0	ldr	x8, [x8, #0xc0]
00000000002a58d4	blr	x8
00000000002a58d8	cbz	w0, 0x2a5a5c
00000000002a58dc	ldr	x0, [x19, #0xf0]
00000000002a58e0	bl	__ZNK6CDAtom9IsLabeledEv
00000000002a58e4	cbz	w0, 0x2a599c
00000000002a58e8	ldr	d8, [x20]
00000000002a58ec	add	x21, x19, #0x1f0
00000000002a58f0	ldrb	w8, [x19, #0x208]
00000000002a58f4	cbnz	w8, 0x2a5900
00000000002a58f8	mov	x0, x21
00000000002a58fc	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a5900	ldr	d9, [x19, #0x1f0]
00000000002a5904	mov	x0, x19
00000000002a5908	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a590c	fsub	d0, d9, d0
00000000002a5910	fcmp	d8, d0
00000000002a5914	b.le	0x2a599c
00000000002a5918	ldr	d8, [x20]
00000000002a591c	ldrb	w8, [x19, #0x208]
00000000002a5920	cbnz	w8, 0x2a592c
00000000002a5924	mov	x0, x21
00000000002a5928	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a592c	ldr	d9, [x19, #0x1f0]
00000000002a5930	mov	x0, x19
00000000002a5934	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a5938	fadd	d0, d9, d0
00000000002a593c	fcmp	d8, d0
00000000002a5940	b.hi	0x2a599c
00000000002a5944	ldr	d8, [x20, #0x8]
00000000002a5948	ldrb	w8, [x19, #0x208]
00000000002a594c	cbnz	w8, 0x2a5958
00000000002a5950	mov	x0, x21
00000000002a5954	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a5958	ldr	d9, [x19, #0x1f8]
00000000002a595c	mov	x0, x19
00000000002a5960	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a5964	fsub	d0, d9, d0
00000000002a5968	fcmp	d8, d0
00000000002a596c	b.le	0x2a599c
00000000002a5970	ldr	d8, [x20, #0x8]
00000000002a5974	ldrb	w8, [x19, #0x208]
00000000002a5978	cbnz	w8, 0x2a5984
00000000002a597c	mov	x0, x21
00000000002a5980	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a5984	ldr	d9, [x19, #0x1f8]
00000000002a5988	mov	x0, x19
00000000002a598c	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a5990	fadd	d0, d9, d0
00000000002a5994	fcmp	d8, d0
00000000002a5998	b.ls	0x2a5a74
00000000002a599c	ldr	x0, [x19, #0xf8]
00000000002a59a0	bl	__ZNK6CDAtom9IsLabeledEv
00000000002a59a4	cbz	w0, 0x2a5a5c
00000000002a59a8	ldr	d8, [x20]
00000000002a59ac	add	x21, x19, #0x250
00000000002a59b0	ldrb	w8, [x19, #0x268]
00000000002a59b4	cbnz	w8, 0x2a59c0
00000000002a59b8	mov	x0, x21
00000000002a59bc	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a59c0	ldr	d9, [x19, #0x250]
00000000002a59c4	mov	x0, x19
00000000002a59c8	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a59cc	fsub	d0, d9, d0
00000000002a59d0	fcmp	d8, d0
00000000002a59d4	b.le	0x2a5a5c
00000000002a59d8	ldr	d8, [x20]
00000000002a59dc	ldrb	w8, [x19, #0x268]
00000000002a59e0	cbnz	w8, 0x2a59ec
00000000002a59e4	mov	x0, x21
00000000002a59e8	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a59ec	ldr	d9, [x19, #0x250]
00000000002a59f0	mov	x0, x19
00000000002a59f4	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a59f8	fadd	d0, d9, d0
00000000002a59fc	fcmp	d8, d0
00000000002a5a00	b.hi	0x2a5a5c
00000000002a5a04	ldr	d8, [x20, #0x8]
00000000002a5a08	ldrb	w8, [x19, #0x268]
00000000002a5a0c	cbnz	w8, 0x2a5a18
00000000002a5a10	mov	x0, x21
00000000002a5a14	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a5a18	ldr	d9, [x19, #0x258]
00000000002a5a1c	mov	x0, x19
00000000002a5a20	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a5a24	fsub	d0, d9, d0
00000000002a5a28	fcmp	d8, d0
00000000002a5a2c	b.le	0x2a5a5c
00000000002a5a30	ldr	d8, [x20, #0x8]
00000000002a5a34	ldrb	w8, [x19, #0x268]
00000000002a5a38	cbnz	w8, 0x2a5a44
00000000002a5a3c	mov	x0, x21
00000000002a5a40	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000002a5a44	ldr	d9, [x19, #0x258]
00000000002a5a48	mov	x0, x19
00000000002a5a4c	bl	__ZNK8CDObject18GetInternToleranceEv
00000000002a5a50	fadd	d0, d9, d0
00000000002a5a54	fcmp	d8, d0
00000000002a5a58	b.ls	0x2a5a7c
00000000002a5a5c	mov	w0, #-0x1
00000000002a5a60	ldp	x29, x30, [sp, #0x30]
00000000002a5a64	ldp	x20, x19, [sp, #0x20]
00000000002a5a68	ldp	x22, x21, [sp, #0x10]
00000000002a5a6c	ldp	d9, d8, [sp], #0x40
00000000002a5a70	ret
00000000002a5a74	mov	w0, #0x0
00000000002a5a78	b	0x2a5a60
00000000002a5a7c	mov	w0, #0x1
00000000002a5a80	b	0x2a5a60
```

### `CDBond::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)`

- **符号原名**：`__ZN6CDBond6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
00000000002a805c	sub	sp, sp, #0x90
00000000002a8060	stp	x24, x23, [sp, #0x50]
00000000002a8064	stp	x22, x21, [sp, #0x60]
00000000002a8068	stp	x20, x19, [sp, #0x70]
00000000002a806c	stp	x29, x30, [sp, #0x80]
00000000002a8070	add	x29, sp, #0x80
00000000002a8074	mov	x20, x3
00000000002a8078	mov	x21, x2
00000000002a807c	mov	x22, x1
00000000002a8080	mov	x19, x0
00000000002a8084	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002a8088	cbnz	x21, 0x2a809c
00000000002a808c	cbz	x0, 0x2a809c
00000000002a8090	mov	x0, x19
00000000002a8094	bl	__ZNK8CDObject9IsUndoingEv
00000000002a8098	tbz	w0, #0x0, 0x2a80c4
00000000002a809c	mov	x0, x19
00000000002a80a0	mov	x1, x22
00000000002a80a4	mov	x2, x21
00000000002a80a8	mov	x3, x20
00000000002a80ac	ldp	x29, x30, [sp, #0x80]
00000000002a80b0	ldp	x20, x19, [sp, #0x70]
00000000002a80b4	ldp	x22, x21, [sp, #0x60]
00000000002a80b8	ldp	x24, x23, [sp, #0x50]
00000000002a80bc	add	sp, sp, #0x90
00000000002a80c0	b	__ZN8CDObject6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb
00000000002a80c4	mov	x0, x19
00000000002a80c8	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000002a80cc	tbnz	w0, #0x0, 0x2a80fc
00000000002a80d0	mov	w0, #0x70
00000000002a80d4	bl	0x5759bc ; symbol stub for: __Znwm
00000000002a80d8	mov	x23, x0
00000000002a80dc	mov	x1, x19
00000000002a80e0	bl	__ZN18UndoBondPropertiesC1EP6CDBond
00000000002a80e4	ldr	x8, [x19]
00000000002a80e8	ldr	x8, [x8, #0x1c8]
00000000002a80ec	mov	x0, x19
00000000002a80f0	mov	x1, x23
00000000002a80f4	mov	w2, #0x1
00000000002a80f8	blr	x8
00000000002a80fc	ldrsb	w8, [x22, #0x17]
00000000002a8100	tbnz	w8, #0x1f, 0x2a8120
00000000002a8104	and	w9, w8, #0xff
00000000002a8108	cmp	w9, #0x5
00000000002a810c	b.eq	0x2a81b8
00000000002a8110	mov	x8, x22
00000000002a8114	cmp	w9, #0x6
00000000002a8118	b.eq	0x2a8160
00000000002a811c	b	0x2a809c
00000000002a8120	ldr	x8, [x22, #0x8]
00000000002a8124	cmp	x8, #0x5
00000000002a8128	b.ne	0x2a8154
00000000002a812c	ldr	x9, [x22]
00000000002a8130	ldr	w10, [x9]
00000000002a8134	mov	w11, #0x7571
00000000002a8138	movk	w11, #0x7265, lsl #16
00000000002a813c	eor	w10, w10, w11
00000000002a8140	ldrb	w9, [x9, #0x4]
00000000002a8144	mov	w11, #0x79
00000000002a8148	eor	w9, w9, w11
00000000002a814c	orr	w9, w10, w9
00000000002a8150	cbz	w9, 0x2a81dc
00000000002a8154	cmp	x8, #0x6
00000000002a8158	b.ne	0x2a809c
00000000002a815c	ldr	x8, [x22]
00000000002a8160	ldr	w9, [x8]
00000000002a8164	mov	w10, #0x7571
00000000002a8168	movk	w10, #0x7265, lsl #16
00000000002a816c	sub	w10, w10, #0xfe
00000000002a8170	eor	w9, w9, w10
00000000002a8174	ldrh	w8, [x8, #0x4]
00000000002a8178	mov	w10, #0x6f65
00000000002a817c	eor	w8, w8, w10
00000000002a8180	orr	w8, w9, w8
00000000002a8184	cbnz	w8, 0x2a809c
00000000002a8188	add	x0, sp, #0x8
00000000002a818c	mov	w1, #0x0
00000000002a8190	bl	__ZN9CDVariantC1Eb
00000000002a8194	ldr	x8, [x19]
00000000002a8198	ldr	x8, [x8, #0x58]
00000000002a819c	add	x2, sp, #0x8
00000000002a81a0	mov	x0, x19
00000000002a81a4	mov	w1, #0x60d
00000000002a81a8	blr	x8
00000000002a81ac	add	x0, sp, #0x8
00000000002a81b0	bl	__ZN9CDVariantD1Ev
00000000002a81b4	b	0x2a81e0
00000000002a81b8	ldr	w8, [x22]
00000000002a81bc	mov	w9, #0x7571
00000000002a81c0	movk	w9, #0x7265, lsl #16
00000000002a81c4	eor	w8, w8, w9
00000000002a81c8	ldrb	w9, [x22, #0x4]
00000000002a81cc	mov	w10, #0x79
00000000002a81d0	eor	w9, w9, w10
00000000002a81d4	orr	w8, w8, w9
00000000002a81d8	cbnz	w8, 0x2a809c
00000000002a81dc	str	xzr, [x19, #0x110]
00000000002a81e0	ldp	x29, x30, [sp, #0x80]
00000000002a81e4	ldp	x20, x19, [sp, #0x70]
00000000002a81e8	ldp	x22, x21, [sp, #0x60]
00000000002a81ec	ldp	x24, x23, [sp, #0x50]
00000000002a81f0	add	sp, sp, #0x90
00000000002a81f4	ret
00000000002a81f8	mov	x19, x0
00000000002a81fc	add	x0, sp, #0x8
00000000002a8200	bl	__ZN9CDVariantD1Ev
00000000002a8204	b	0x2a8214
00000000002a8208	mov	x19, x0
00000000002a820c	mov	x0, x23
00000000002a8210	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a8214	mov	x0, x19
00000000002a8218	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::HideTag(CDObjectTag*)`

- **符号原名**：`__ZN6CDBond7HideTagEP11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
00000000002a821c	sub	sp, sp, #0x70
00000000002a8220	stp	x20, x19, [sp, #0x50]
00000000002a8224	stp	x29, x30, [sp, #0x60]
00000000002a8228	add	x29, sp, #0x60
00000000002a822c	cbz	x1, 0x2a838c
00000000002a8230	mov	x19, x0
00000000002a8234	add	x8, x1, #0x248
00000000002a8238	ldrsb	w9, [x1, #0x25f]
00000000002a823c	tbnz	w9, #0x1f, 0x2a8258
00000000002a8240	and	w9, w9, #0xff
00000000002a8244	cmp	w9, #0x5
00000000002a8248	b.eq	0x2a82e8
00000000002a824c	cmp	w9, #0x6
00000000002a8250	b.eq	0x2a8298
00000000002a8254	b	0x2a830c
00000000002a8258	ldr	x9, [x1, #0x250]
00000000002a825c	cmp	x9, #0x5
00000000002a8260	b.ne	0x2a828c
00000000002a8264	ldr	x10, [x8]
00000000002a8268	ldr	w11, [x10]
00000000002a826c	mov	w12, #0x7571
00000000002a8270	movk	w12, #0x7265, lsl #16
00000000002a8274	eor	w11, w11, w12
00000000002a8278	ldrb	w10, [x10, #0x4]
00000000002a827c	mov	w12, #0x79
00000000002a8280	eor	w10, w10, w12
00000000002a8284	orr	w10, w11, w10
00000000002a8288	cbz	w10, 0x2a832c
00000000002a828c	cmp	x9, #0x6
00000000002a8290	b.ne	0x2a830c
00000000002a8294	ldr	x8, [x8]
00000000002a8298	ldr	w9, [x8]
00000000002a829c	mov	w10, #0x7571
00000000002a82a0	movk	w10, #0x7265, lsl #16
00000000002a82a4	sub	w10, w10, #0xfe
00000000002a82a8	eor	w9, w9, w10
00000000002a82ac	ldrh	w8, [x8, #0x4]
00000000002a82b0	mov	w10, #0x6f65
00000000002a82b4	eor	w8, w8, w10
00000000002a82b8	orr	w8, w9, w8
00000000002a82bc	cbnz	w8, 0x2a830c
00000000002a82c0	add	x0, sp, #0x8
00000000002a82c4	mov	w1, #0x0
00000000002a82c8	bl	__ZN9CDVariantC1Eb
00000000002a82cc	ldr	x8, [x19]
00000000002a82d0	ldr	x8, [x8, #0x58]
00000000002a82d4	add	x2, sp, #0x8
00000000002a82d8	mov	x0, x19
00000000002a82dc	mov	w1, #0x60d
00000000002a82e0	blr	x8
00000000002a82e4	b	0x2a837c
00000000002a82e8	ldr	w9, [x8]
00000000002a82ec	mov	w10, #0x7571
00000000002a82f0	movk	w10, #0x7265, lsl #16
00000000002a82f4	eor	w9, w9, w10
00000000002a82f8	ldrb	w8, [x8, #0x4]
00000000002a82fc	mov	w10, #0x79
00000000002a8300	eor	w8, w8, w10
00000000002a8304	orr	w8, w9, w8
00000000002a8308	cbz	w8, 0x2a832c
00000000002a830c	ldr	x8, [x1]
00000000002a8310	ldr	x2, [x8, #0x28]
00000000002a8314	mov	x0, x1
00000000002a8318	mov	w1, #0x0
00000000002a831c	ldp	x29, x30, [sp, #0x60]
00000000002a8320	ldp	x20, x19, [sp, #0x50]
00000000002a8324	add	sp, sp, #0x70
00000000002a8328	br	x2
00000000002a832c	add	x0, sp, #0x8
00000000002a8330	mov	w1, #0x0
00000000002a8334	bl	__ZN9CDVariantC1Eb
00000000002a8338	ldr	x8, [x19]
00000000002a833c	ldr	x8, [x8, #0x58]
00000000002a8340	add	x2, sp, #0x8
00000000002a8344	mov	x0, x19
00000000002a8348	mov	w1, #0x60c
00000000002a834c	blr	x8
00000000002a8350	add	x0, sp, #0x8
00000000002a8354	bl	__ZN9CDVariantD1Ev
00000000002a8358	add	x0, sp, #0x8
00000000002a835c	mov	w1, #0x0
00000000002a8360	bl	__ZN9CDVariantC1Eb
00000000002a8364	ldr	x8, [x19]
00000000002a8368	ldr	x8, [x8, #0x58]
00000000002a836c	add	x2, sp, #0x8
00000000002a8370	mov	x0, x19
00000000002a8374	mov	w1, #0x60f
00000000002a8378	blr	x8
00000000002a837c	add	x0, sp, #0x8
00000000002a8380	bl	__ZN9CDVariantD1Ev
00000000002a8384	mov	w8, #0x1
00000000002a8388	strb	w8, [x19, #0x39]
00000000002a838c	ldp	x29, x30, [sp, #0x60]
00000000002a8390	ldp	x20, x19, [sp, #0x50]
00000000002a8394	add	sp, sp, #0x70
00000000002a8398	ret
00000000002a839c	b	0x2a83a4
00000000002a83a0	b	0x2a83a4
00000000002a83a4	mov	x19, x0
00000000002a83a8	add	x0, sp, #0x8
00000000002a83ac	bl	__ZN9CDVariantD1Ev
00000000002a83b0	mov	x0, x19
00000000002a83b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::GetSelectionInkBounds() const`

- **符号原名**：`__ZNK6CDBond21GetSelectionInkBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
00000000002a6054	sub	sp, sp, #0x70
00000000002a6058	stp	x22, x21, [sp, #0x40]
00000000002a605c	stp	x20, x19, [sp, #0x50]
00000000002a6060	stp	x29, x30, [sp, #0x60]
00000000002a6064	add	x29, sp, #0x60
00000000002a6068	mov	x20, x0
00000000002a606c	mov	x19, x8
00000000002a6070	ldr	x8, [x0]
00000000002a6074	ldr	x9, [x8, #0x1e0]
00000000002a6078	mov	x8, x19
00000000002a607c	blr	x9
00000000002a6080	bl	__ZN17LocatableServiceTI15ApplicationInfoE10GetServiceEv
00000000002a6084	ldr	x8, [x0]
00000000002a6088	ldr	x8, [x8, #0x28]
00000000002a608c	blr	x8
00000000002a6090	cbz	w0, 0x2a60fc
00000000002a6094	ldr	x8, [x20, #0x18]
00000000002a6098	cbnz	x8, 0x2a60a4
00000000002a609c	ldrb	w8, [x20, #0x20]
00000000002a60a0	cbz	w8, 0x2a60fc
00000000002a60a4	add	x21, x20, #0x460
00000000002a60a8	ldrb	w8, [x20, #0x470]
00000000002a60ac	cbnz	w8, 0x2a60b8
00000000002a60b0	mov	x0, x21
00000000002a60b4	bl	__ZNK9LazyValueINSt3__110shared_ptrI10BondDrawerEEE11RecalculateEv
00000000002a60b8	ldr	x0, [x21]
00000000002a60bc	cbz	x0, 0x2a6110
00000000002a60c0	ldrb	w8, [x20, #0x470]
00000000002a60c4	cbnz	w8, 0x2a60d4
00000000002a60c8	mov	x0, x21
00000000002a60cc	bl	__ZNK9LazyValueINSt3__110shared_ptrI10BondDrawerEEE11RecalculateEv
00000000002a60d0	ldr	x0, [x21]
00000000002a60d4	ldr	x8, [x0]
00000000002a60d8	ldr	x9, [x8, #0x18]
00000000002a60dc	mov	x8, sp
00000000002a60e0	blr	x9
00000000002a60e4	add	x8, sp, #0x20
00000000002a60e8	mov	x1, sp
00000000002a60ec	mov	x0, x19
00000000002a60f0	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000002a60f4	ldp	q0, q1, [sp, #0x20]
00000000002a60f8	stp	q0, q1, [x19]
00000000002a60fc	ldp	x29, x30, [sp, #0x60]
00000000002a6100	ldp	x20, x19, [sp, #0x50]
00000000002a6104	ldp	x22, x21, [sp, #0x40]
00000000002a6108	add	sp, sp, #0x70
00000000002a610c	ret
00000000002a6110	mov	w0, #0x20
00000000002a6114	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002a6118	mov	x19, x0
00000000002a611c	adrp	x1, 898 ; 0x628000
00000000002a6120	add	x1, x1, #0xc52 ; literal pool for: "bondDrawer.GetValue()"
00000000002a6124	add	x0, sp, #0x20
00000000002a6128	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a612c	adrp	x1, 898 ; 0x628000
00000000002a6130	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002a6134	mov	x0, sp
00000000002a6138	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a613c	mov	w21, #0x1
00000000002a6140	add	x1, sp, #0x20
00000000002a6144	mov	x2, sp
00000000002a6148	mov	x0, x19
00000000002a614c	mov	w3, #0x3ec
00000000002a6150	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002a6154	mov	w21, #0x0
00000000002a6158	adrp	x1, 980 ; 0x67a000
00000000002a615c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002a6160	adrp	x2, 979 ; 0x679000
00000000002a6164	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002a6168	mov	x0, x19
00000000002a616c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002a6170	brk	#0x1
00000000002a6174	mov	x20, x0
00000000002a6178	ldrsb	w8, [sp, #0x17]
00000000002a617c	tbz	w8, #0x1f, 0x2a6188
00000000002a6180	ldr	x0, [sp]
00000000002a6184	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6188	ldrsb	w8, [sp, #0x37]
00000000002a618c	tbz	w8, #0x1f, 0x2a61a0
00000000002a6190	ldr	x0, [sp, #0x20]
00000000002a6194	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6198	tbnz	w21, #0x0, 0x2a61c4
00000000002a619c	b	0x2a61cc
00000000002a61a0	cbnz	w21, 0x2a61c4
00000000002a61a4	b	0x2a61cc
00000000002a61a8	mov	x20, x0
00000000002a61ac	ldrsb	w8, [sp, #0x37]
00000000002a61b0	tbz	w8, #0x1f, 0x2a61c4
00000000002a61b4	ldr	x0, [sp, #0x20]
00000000002a61b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a61bc	b	0x2a61c4
00000000002a61c0	mov	x20, x0
00000000002a61c4	mov	x0, x19
00000000002a61c8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002a61cc	mov	x0, x20
00000000002a61d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::CalculateOutlineWidth() const`

- **符号原名**：`__ZNK6CDBond21CalculateOutlineWidthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
00000000002a77e8	sub	sp, sp, #0x50
00000000002a77ec	stp	d9, d8, [sp, #0x20]
00000000002a77f0	stp	x20, x19, [sp, #0x30]
00000000002a77f4	stp	x29, x30, [sp, #0x40]
00000000002a77f8	add	x29, sp, #0x40
00000000002a77fc	mov	x19, x0
00000000002a7800	ldr	x8, [x0]
00000000002a7804	ldr	x8, [x8, #0x1b8]
00000000002a7808	blr	x8
00000000002a780c	fmov	d8, d0
00000000002a7810	ldr	w8, [x19, #0x10c]
00000000002a7814	sub	w8, w8, #0x1
00000000002a7818	ucvtf	d9, w8
00000000002a781c	mov	x0, x19
00000000002a7820	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a7824	fmadd	d9, d8, d9, d0
00000000002a7828	ldr	x0, [x19, #0xf0]
00000000002a782c	ldr	x8, [x0]
00000000002a7830	ldr	x8, [x8, #0x440]
00000000002a7834	blr	x8
00000000002a7838	tbnz	w0, #0x0, 0x2a7850
00000000002a783c	ldr	x0, [x19, #0xf8]
00000000002a7840	ldr	x8, [x0]
00000000002a7844	ldr	x8, [x8, #0x440]
00000000002a7848	blr	x8
00000000002a784c	cbz	w0, 0x2a78c0
00000000002a7850	ldr	x0, [x19, #0xf0]
00000000002a7854	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000002a7858	tbnz	w0, #0x0, 0x2a7868
00000000002a785c	ldr	x0, [x19, #0xf8]
00000000002a7860	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000002a7864	cbz	w0, 0x2a78c0
00000000002a7868	ldr	x0, [x19, #0xf0]
00000000002a786c	ldr	x8, [x0]
00000000002a7870	ldr	x9, [x8, #0x1d8]
00000000002a7874	mov	x8, sp
00000000002a7878	blr	x9
00000000002a787c	ldr	d0, [sp, #0x10]
00000000002a7880	ldr	d1, [sp]
00000000002a7884	fsub	d8, d0, d1
00000000002a7888	ldr	x0, [x19, #0xf8]
00000000002a788c	ldr	x8, [x0]
00000000002a7890	ldr	x9, [x8, #0x1d8]
00000000002a7894	mov	x8, sp
00000000002a7898	blr	x9
00000000002a789c	ldr	d0, [sp, #0x10]
00000000002a78a0	ldr	d1, [sp]
00000000002a78a4	fsub	d0, d0, d1
00000000002a78a8	fcmp	d8, d0
00000000002a78ac	fcsel	d0, d0, d8, mi
00000000002a78b0	adrp	x8, 745 ; 0x590000
00000000002a78b4	ldr	d1, [x8, #0x8]
00000000002a78b8	fmul	d0, d0, d1
00000000002a78bc	b	0x2a7934
00000000002a78c0	ldr	w8, [x19, #0x10c]
00000000002a78c4	cmp	w8, #0x1
00000000002a78c8	b.ne	0x2a78f8
00000000002a78cc	ldr	x19, [x19, #0x70]
00000000002a78d0	mov	x0, x19
00000000002a78d4	mov	w1, #0x82f
00000000002a78d8	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000002a78dc	bl	__ZNK9CDVariant5AsIntEv
00000000002a78e0	cbz	w0, 0x2a7904
00000000002a78e4	mov	x0, x19
00000000002a78e8	mov	w1, #0x822
00000000002a78ec	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000002a78f0	bl	__ZNK9CDVariant8AsDoubleEv
00000000002a78f4	b	0x2a792c
00000000002a78f8	fmov	d0, #2.00000000
00000000002a78fc	fmadd	d0, d8, d0, d9
00000000002a7900	b	0x2a7934
00000000002a7904	mov	x0, x19
00000000002a7908	mov	w1, #0x804
00000000002a790c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000002a7910	bl	__ZNK9CDVariant8AsDoubleEv
00000000002a7914	fmov	d8, d0
00000000002a7918	mov	x0, x19
00000000002a791c	mov	w1, #0x805
00000000002a7920	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000002a7924	bl	__ZNK9CDVariant8AsDoubleEv
00000000002a7928	fmul	d0, d8, d0
00000000002a792c	fmov	d1, #3.00000000
00000000002a7930	fmadd	d0, d0, d1, d9
00000000002a7934	adrp	x8, 739 ; 0x58a000
00000000002a7938	ldr	d1, [x8, #0xdb0]
00000000002a793c	fmul	d1, d9, d1
00000000002a7940	fcmp	d0, d1
00000000002a7944	fcsel	d0, d1, d0, mi
00000000002a7948	ldp	x29, x30, [sp, #0x40]
00000000002a794c	ldp	x20, x19, [sp, #0x30]
00000000002a7950	ldp	d9, d8, [sp, #0x20]
00000000002a7954	add	sp, sp, #0x50
00000000002a7958	ret
```

### `CDBond::GetUserStereoLabel() const`

- **符号原名**：`__ZNK6CDBond18GetUserStereoLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000002ac61c	sub	sp, sp, #0x60
00000000002ac620	stp	x22, x21, [sp, #0x30]
00000000002ac624	stp	x20, x19, [sp, #0x40]
00000000002ac628	stp	x29, x30, [sp, #0x50]
00000000002ac62c	add	x29, sp, #0x50
00000000002ac630	mov	x19, x0
00000000002ac634	bl	__ZNK8CDObject11GetFragmentEv
00000000002ac638	cbz	x0, 0x2ac6a4
00000000002ac63c	mov	x20, x0
00000000002ac640	bl	__ZNK10CDFragment18IsFromGuidedStereoEv
00000000002ac644	cbz	w0, 0x2ac6a0
00000000002ac648	ldr	w8, [x19, #0x10c]
00000000002ac64c	cmp	w8, #0x2
00000000002ac650	b.ne	0x2ac6a0
00000000002ac654	ldr	x8, [x20, #0x70]
00000000002ac658	cbz	x8, 0x2ac6c4
00000000002ac65c	ldr	x20, [x8, #0x1690]
00000000002ac660	ldr	x21, [x8, #0x1698]
00000000002ac664	cmp	x20, x21
00000000002ac668	b.eq	0x2ac6a0
00000000002ac66c	ldr	x0, [x20]
00000000002ac670	bl	__ZNK18CDChemicalProperty23IsChemicallySignificantEv
00000000002ac674	cbz	w0, 0x2ac698
00000000002ac678	ldr	x22, [x20]
00000000002ac67c	str	x19, [sp, #0x18]
00000000002ac680	add	x0, x22, #0x10
00000000002ac684	add	x1, sp, #0x18
00000000002ac688	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002ac68c	add	x8, x22, #0x18
00000000002ac690	cmp	x8, x0
00000000002ac694	b.ne	0x2ac6b8
00000000002ac698	add	x20, x20, #0x8
00000000002ac69c	b	0x2ac664
00000000002ac6a0	mov	x0, #0x0
00000000002ac6a4	ldp	x29, x30, [sp, #0x50]
00000000002ac6a8	ldp	x20, x19, [sp, #0x40]
00000000002ac6ac	ldp	x22, x21, [sp, #0x30]
00000000002ac6b0	add	sp, sp, #0x60
00000000002ac6b4	ret
00000000002ac6b8	ldr	x8, [x20]
00000000002ac6bc	ldr	x0, [x8, #0xe0]
00000000002ac6c0	b	0x2ac6a4
00000000002ac6c4	mov	w0, #0x20
00000000002ac6c8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002ac6cc	mov	x19, x0
00000000002ac6d0	adrp	x1, 890 ; 0x626000
00000000002ac6d4	add	x1, x1, #0x2a2 ; literal pool for: "fragment->GetPage()"
00000000002ac6d8	add	x0, sp, #0x18
00000000002ac6dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac6e0	adrp	x1, 892 ; 0x628000
00000000002ac6e4	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002ac6e8	mov	x0, sp
00000000002ac6ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac6f0	mov	w21, #0x1
00000000002ac6f4	add	x1, sp, #0x18
00000000002ac6f8	mov	x2, sp
00000000002ac6fc	mov	x0, x19
00000000002ac700	mov	w3, #0xdc4
00000000002ac704	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002ac708	mov	w21, #0x0
00000000002ac70c	adrp	x1, 974 ; 0x67a000
00000000002ac710	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002ac714	adrp	x2, 973 ; 0x679000
00000000002ac718	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002ac71c	mov	x0, x19
00000000002ac720	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002ac724	brk	#0x1
00000000002ac728	mov	x20, x0
00000000002ac72c	ldrsb	w8, [sp, #0x17]
00000000002ac730	tbz	w8, #0x1f, 0x2ac73c
00000000002ac734	ldr	x0, [sp]
00000000002ac738	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ac73c	ldrsb	w8, [sp, #0x2f]
00000000002ac740	tbz	w8, #0x1f, 0x2ac754
00000000002ac744	ldr	x0, [sp, #0x18]
00000000002ac748	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ac74c	tbnz	w21, #0x0, 0x2ac778
00000000002ac750	b	0x2ac780
00000000002ac754	cbnz	w21, 0x2ac778
00000000002ac758	b	0x2ac780
00000000002ac75c	mov	x20, x0
00000000002ac760	ldrsb	w8, [sp, #0x2f]
00000000002ac764	tbz	w8, #0x1f, 0x2ac778
00000000002ac768	ldr	x0, [sp, #0x18]
00000000002ac76c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ac770	b	0x2ac778
00000000002ac774	mov	x20, x0
00000000002ac778	mov	x0, x19
00000000002ac77c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002ac780	mov	x0, x20
00000000002ac784	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::GetInkBounds() const`

- **符号原名**：`__ZNK6CDBond12GetInkBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
00000000002a5eec	sub	sp, sp, #0x70
00000000002a5ef0	stp	x22, x21, [sp, #0x40]
00000000002a5ef4	stp	x20, x19, [sp, #0x50]
00000000002a5ef8	stp	x29, x30, [sp, #0x60]
00000000002a5efc	add	x29, sp, #0x60
00000000002a5f00	mov	x20, x0
00000000002a5f04	mov	x19, x8
00000000002a5f08	ldr	x8, [x0]
00000000002a5f0c	ldr	x9, [x8, #0x1d0]
00000000002a5f10	mov	x8, x19
00000000002a5f14	blr	x9
00000000002a5f18	mov	x0, x20
00000000002a5f1c	bl	__ZNK8CDObject12HasHighlightEv
00000000002a5f20	cbz	w0, 0x2a5f7c
00000000002a5f24	add	x21, x20, #0x460
00000000002a5f28	ldrb	w8, [x20, #0x470]
00000000002a5f2c	cbnz	w8, 0x2a5f38
00000000002a5f30	mov	x0, x21
00000000002a5f34	bl	__ZNK9LazyValueINSt3__110shared_ptrI10BondDrawerEEE11RecalculateEv
00000000002a5f38	ldr	x0, [x21]
00000000002a5f3c	cbz	x0, 0x2a5f90
00000000002a5f40	ldrb	w8, [x20, #0x470]
00000000002a5f44	cbnz	w8, 0x2a5f54
00000000002a5f48	mov	x0, x21
00000000002a5f4c	bl	__ZNK9LazyValueINSt3__110shared_ptrI10BondDrawerEEE11RecalculateEv
00000000002a5f50	ldr	x0, [x21]
00000000002a5f54	ldr	x8, [x0]
00000000002a5f58	ldr	x9, [x8, #0x18]
00000000002a5f5c	mov	x8, sp
00000000002a5f60	blr	x9
00000000002a5f64	add	x8, sp, #0x20
00000000002a5f68	mov	x1, sp
00000000002a5f6c	mov	x0, x19
00000000002a5f70	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000002a5f74	ldp	q0, q1, [sp, #0x20]
00000000002a5f78	stp	q0, q1, [x19]
00000000002a5f7c	ldp	x29, x30, [sp, #0x60]
00000000002a5f80	ldp	x20, x19, [sp, #0x50]
00000000002a5f84	ldp	x22, x21, [sp, #0x40]
00000000002a5f88	add	sp, sp, #0x70
00000000002a5f8c	ret
00000000002a5f90	mov	w0, #0x20
00000000002a5f94	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002a5f98	mov	x19, x0
00000000002a5f9c	adrp	x1, 899 ; 0x628000
00000000002a5fa0	add	x1, x1, #0xc52 ; literal pool for: "bondDrawer.GetValue()"
00000000002a5fa4	add	x0, sp, #0x20
00000000002a5fa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5fac	adrp	x1, 899 ; 0x628000
00000000002a5fb0	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002a5fb4	mov	x0, sp
00000000002a5fb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5fbc	mov	w21, #0x1
00000000002a5fc0	add	x1, sp, #0x20
00000000002a5fc4	mov	x2, sp
00000000002a5fc8	mov	x0, x19
00000000002a5fcc	mov	w3, #0x3d9
00000000002a5fd0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002a5fd4	mov	w21, #0x0
00000000002a5fd8	adrp	x1, 981 ; 0x67a000
00000000002a5fdc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002a5fe0	adrp	x2, 980 ; 0x679000
00000000002a5fe4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002a5fe8	mov	x0, x19
00000000002a5fec	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002a5ff0	brk	#0x1
00000000002a5ff4	mov	x20, x0
00000000002a5ff8	ldrsb	w8, [sp, #0x17]
00000000002a5ffc	tbz	w8, #0x1f, 0x2a6008
00000000002a6000	ldr	x0, [sp]
00000000002a6004	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6008	ldrsb	w8, [sp, #0x37]
00000000002a600c	tbz	w8, #0x1f, 0x2a6020
00000000002a6010	ldr	x0, [sp, #0x20]
00000000002a6014	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a6018	tbnz	w21, #0x0, 0x2a6044
00000000002a601c	b	0x2a604c
00000000002a6020	cbnz	w21, 0x2a6044
00000000002a6024	b	0x2a604c
00000000002a6028	mov	x20, x0
00000000002a602c	ldrsb	w8, [sp, #0x37]
00000000002a6030	tbz	w8, #0x1f, 0x2a6044
00000000002a6034	ldr	x0, [sp, #0x20]
00000000002a6038	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002a603c	b	0x2a6044
00000000002a6040	mov	x20, x0
00000000002a6044	mov	x0, x19
00000000002a6048	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002a604c	mov	x0, x20
00000000002a6050	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::DrawNonGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK6CDBond14DrawNonGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
00000000002ab5e4	sub	sp, sp, #0x60
00000000002ab5e8	stp	x22, x21, [sp, #0x30]
00000000002ab5ec	stp	x20, x19, [sp, #0x40]
00000000002ab5f0	stp	x29, x30, [sp, #0x50]
00000000002ab5f4	add	x29, sp, #0x50
00000000002ab5f8	mov	x19, x1
00000000002ab5fc	mov	x20, x0
00000000002ab600	ldr	x8, [x0]
00000000002ab604	ldr	x8, [x8, #0xc0]
00000000002ab608	blr	x8
00000000002ab60c	cbz	w0, 0x2ab728
00000000002ab610	ldrb	w8, [x20, #0x39]
00000000002ab614	cbnz	w8, 0x2ab670
00000000002ab618	ldr	x8, [x20, #0x70]
00000000002ab61c	ldr	x0, [x8, #0x8]
00000000002ab620	ldr	x8, [x0]
00000000002ab624	ldr	x9, [x8, #0x108]
00000000002ab628	add	x8, sp, #0x18
00000000002ab62c	blr	x9
00000000002ab630	add	x8, sp, #0x8
00000000002ab634	mov	x0, x20
00000000002ab638	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
00000000002ab63c	ldp	d0, d1, [sp, #0x18]
00000000002ab640	ldp	d2, d3, [sp, #0x8]
00000000002ab644	smax.2s	v0, v0, v2
00000000002ab648	smin.2s	v1, v1, v3
00000000002ab64c	cmgt.2s	v0, v1, v0
00000000002ab650	mov.s	w8, v0[1]
00000000002ab654	fmov	w9, s0
00000000002ab658	and	w8, w8, w9
00000000002ab65c	tbz	w8, #0x0, 0x2ab670
00000000002ab660	ldr	x8, [x20]
00000000002ab664	ldr	x8, [x8, #0xb8]
00000000002ab668	mov	x0, x20
00000000002ab66c	blr	x8
00000000002ab670	ldp	x22, x21, [x20, #0xf0]
00000000002ab674	ldr	x8, [x22, #0x110]
00000000002ab678	cbz	x8, 0x2ab6c8
00000000002ab67c	add	x8, sp, #0x18
00000000002ab680	mov	x0, x22
00000000002ab684	mov	x1, x20
00000000002ab688	bl	__Z16GetBondRankPointRK6CDAtomRK6CDBond
00000000002ab68c	ldr	x8, [x22]
00000000002ab690	ldr	x9, [x8, #0x308]
00000000002ab694	add	x8, sp, #0x8
00000000002ab698	mov	x0, x22
00000000002ab69c	blr	x9
00000000002ab6a0	mov	x0, x22
00000000002ab6a4	mov	x1, x20
00000000002ab6a8	bl	__Z11GetBondRankRK6CDAtomRK6CDBond
00000000002ab6ac	mov	x4, x0
00000000002ab6b0	add	x2, sp, #0x18
00000000002ab6b4	add	x3, sp, #0x8
00000000002ab6b8	mov	x0, x22
00000000002ab6bc	mov	x1, x19
00000000002ab6c0	mov	w5, #0x1
00000000002ab6c4	bl	__ZNK6CDAtom27DrawRankIndicatorNonGraphicER10CwPortBaseRKN2cs15PointTemplate3DIdEERK7CDColors14DrawRankInvert
00000000002ab6c8	ldr	x8, [x21, #0x110]
00000000002ab6cc	cbz	x8, 0x2ab71c
00000000002ab6d0	add	x8, sp, #0x18
00000000002ab6d4	mov	x0, x21
00000000002ab6d8	mov	x1, x20
00000000002ab6dc	bl	__Z16GetBondRankPointRK6CDAtomRK6CDBond
00000000002ab6e0	ldr	x8, [x21]
00000000002ab6e4	ldr	x9, [x8, #0x308]
00000000002ab6e8	add	x8, sp, #0x8
00000000002ab6ec	mov	x0, x21
00000000002ab6f0	blr	x9
00000000002ab6f4	mov	x0, x21
00000000002ab6f8	mov	x1, x20
00000000002ab6fc	bl	__Z11GetBondRankRK6CDAtomRK6CDBond
00000000002ab700	mov	x4, x0
00000000002ab704	add	x2, sp, #0x18
00000000002ab708	add	x3, sp, #0x8
00000000002ab70c	mov	x0, x21
00000000002ab710	mov	x1, x19
00000000002ab714	mov	w5, #0x1
00000000002ab718	bl	__ZNK6CDAtom27DrawRankIndicatorNonGraphicER10CwPortBaseRKN2cs15PointTemplate3DIdEERK7CDColors14DrawRankInvert
00000000002ab71c	mov	x0, x20
00000000002ab720	mov	x1, x19
00000000002ab724	bl	__ZNK8CDObject14DrawNonGraphicER10CwPortBase
00000000002ab728	ldp	x29, x30, [sp, #0x50]
00000000002ab72c	ldp	x20, x19, [sp, #0x40]
00000000002ab730	ldp	x22, x21, [sp, #0x30]
00000000002ab734	add	sp, sp, #0x60
00000000002ab738	ret
```

### `CDBond::GetLogicalWidths(double*, double*) const`

- **符号原名**：`__ZNK6CDBond16GetLogicalWidthsEPdS0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000002a6650	stp	d9, d8, [sp, #-0x40]!
00000000002a6654	stp	x22, x21, [sp, #0x10]
00000000002a6658	stp	x20, x19, [sp, #0x20]
00000000002a665c	stp	x29, x30, [sp, #0x30]
00000000002a6660	add	x29, sp, #0x30
00000000002a6664	mov	x20, x2
00000000002a6668	mov	x19, x1
00000000002a666c	mov	x21, x0
00000000002a6670	ldr	w8, [x0, #0x10c]
00000000002a6674	cmp	w8, #0x2
00000000002a6678	b.eq	0x2a66a8
00000000002a667c	cmp	w8, #0x3
00000000002a6680	b.eq	0x2a66d4
00000000002a6684	cmp	w8, #0x4
00000000002a6688	b.ne	0x2a6708
00000000002a668c	ldr	x8, [x21]
00000000002a6690	ldr	x8, [x8, #0x1b8]
00000000002a6694	mov	x0, x21
00000000002a6698	blr	x8
00000000002a669c	fmov	d1, #3.00000000
00000000002a66a0	fmul	d8, d0, d1
00000000002a66a4	b	0x2a66e8
00000000002a66a8	ldrb	w22, [x21, #0x108]
00000000002a66ac	ldr	x8, [x21]
00000000002a66b0	ldr	x8, [x8, #0x1b8]
00000000002a66b4	mov	x0, x21
00000000002a66b8	blr	x8
00000000002a66bc	fmov	d8, d0
00000000002a66c0	tbz	w22, #0x4, 0x2a66ec
00000000002a66c4	mov	x0, x21
00000000002a66c8	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000002a66cc	fadd	d8, d8, d0
00000000002a66d0	b	0x2a66e8
00000000002a66d4	ldr	x8, [x21]
00000000002a66d8	ldr	x8, [x8, #0x1b8]
00000000002a66dc	mov	x0, x21
00000000002a66e0	blr	x8
00000000002a66e4	fadd	d8, d0, d0
00000000002a66e8	fmov	d0, d8
00000000002a66ec	str	d8, [x20]
00000000002a66f0	str	d0, [x19]
00000000002a66f4	ldp	x29, x30, [sp, #0x30]
00000000002a66f8	ldp	x20, x19, [sp, #0x20]
00000000002a66fc	ldp	x22, x21, [sp, #0x10]
00000000002a6700	ldp	d9, d8, [sp], #0x40
00000000002a6704	ret
00000000002a6708	ldrb	w8, [x21, #0x108]
00000000002a670c	cmp	w8, #0xc
00000000002a6710	b.hi	0x2a6790
00000000002a6714	mov	w9, #0x1
00000000002a6718	lsl	w8, w9, w8
00000000002a671c	mov	w9, #0xdb0
00000000002a6720	tst	w8, w9
00000000002a6724	b.eq	0x2a6778
00000000002a6728	mov	x0, x21
00000000002a672c	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000002a6730	fmov	d1, #3.00000000
00000000002a6734	fmul	d0, d0, d1
00000000002a6738	fmov	d1, #0.50000000
00000000002a673c	fmul	d0, d0, d1
00000000002a6740	str	d0, [x19]
00000000002a6744	mov	x0, x21
00000000002a6748	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a674c	str	d0, [x20]
00000000002a6750	ldrb	w8, [x21, #0x108]
00000000002a6754	cmp	w8, #0xa
00000000002a6758	b.hi	0x2a66f4
00000000002a675c	mov	w9, #0x1
00000000002a6760	lsl	w8, w9, w8
00000000002a6764	mov	w9, #0x490
00000000002a6768	tst	w8, w9
00000000002a676c	b.eq	0x2a66f4
00000000002a6770	ldr	d8, [x19]
00000000002a6774	b	0x2a66ec
00000000002a6778	mov	w9, #0x1248
00000000002a677c	tst	w8, w9
00000000002a6780	b.eq	0x2a6790
00000000002a6784	mov	x0, x21
00000000002a6788	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000002a678c	b	0x2a6798
00000000002a6790	mov	x0, x21
00000000002a6794	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a6798	fmov	d8, d0
00000000002a679c	b	0x2a66ec
```

### `CDBond::AddOutlineToPath(CwPortBase&) const`

- **符号原名**：`__ZNK6CDBond16AddOutlineToPathER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000002ab15c	sub	sp, sp, #0x60
00000000002ab160	stp	x22, x21, [sp, #0x30]
00000000002ab164	stp	x20, x19, [sp, #0x40]
00000000002ab168	stp	x29, x30, [sp, #0x50]
00000000002ab16c	add	x29, sp, #0x50
00000000002ab170	mov	x19, x1
00000000002ab174	mov	x21, x0
00000000002ab178	add	x20, x0, #0x460
00000000002ab17c	ldrb	w8, [x0, #0x470]
00000000002ab180	cbnz	w8, 0x2ab18c
00000000002ab184	mov	x0, x20
00000000002ab188	bl	__ZNK9LazyValueINSt3__110shared_ptrI10BondDrawerEEE11RecalculateEv
00000000002ab18c	ldr	x0, [x20]
00000000002ab190	cbz	x0, 0x2ab1c8
00000000002ab194	ldrb	w8, [x21, #0x470]
00000000002ab198	cbnz	w8, 0x2ab1a8
00000000002ab19c	mov	x0, x20
00000000002ab1a0	bl	__ZNK9LazyValueINSt3__110shared_ptrI10BondDrawerEEE11RecalculateEv
00000000002ab1a4	ldr	x0, [x20]
00000000002ab1a8	ldr	x8, [x0]
00000000002ab1ac	ldr	x2, [x8, #0x10]
00000000002ab1b0	mov	x1, x19
00000000002ab1b4	ldp	x29, x30, [sp, #0x50]
00000000002ab1b8	ldp	x20, x19, [sp, #0x40]
00000000002ab1bc	ldp	x22, x21, [sp, #0x30]
00000000002ab1c0	add	sp, sp, #0x60
00000000002ab1c4	br	x2
00000000002ab1c8	mov	w0, #0x20
00000000002ab1cc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002ab1d0	mov	x19, x0
00000000002ab1d4	adrp	x1, 893 ; 0x628000
00000000002ab1d8	add	x1, x1, #0xc52 ; literal pool for: "bondDrawer.GetValue()"
00000000002ab1dc	add	x0, sp, #0x18
00000000002ab1e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ab1e4	adrp	x1, 893 ; 0x628000
00000000002ab1e8	add	x1, x1, #0x9e5 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/CDBond.cpp"
00000000002ab1ec	mov	x0, sp
00000000002ab1f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ab1f4	mov	w21, #0x1
00000000002ab1f8	add	x1, sp, #0x18
00000000002ab1fc	mov	x2, sp
00000000002ab200	mov	x0, x19
00000000002ab204	mov	w3, #0xc6a
00000000002ab208	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002ab20c	mov	w21, #0x0
00000000002ab210	adrp	x1, 975 ; 0x67a000
00000000002ab214	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002ab218	adrp	x2, 974 ; 0x679000
00000000002ab21c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002ab220	mov	x0, x19
00000000002ab224	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002ab228	brk	#0x1
00000000002ab22c	mov	x20, x0
00000000002ab230	ldrsb	w8, [sp, #0x17]
00000000002ab234	tbz	w8, #0x1f, 0x2ab240
00000000002ab238	ldr	x0, [sp]
00000000002ab23c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ab240	ldrsb	w8, [sp, #0x2f]
00000000002ab244	tbz	w8, #0x1f, 0x2ab258
00000000002ab248	ldr	x0, [sp, #0x18]
00000000002ab24c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ab250	tbnz	w21, #0x0, 0x2ab27c
00000000002ab254	b	0x2ab284
00000000002ab258	cbnz	w21, 0x2ab27c
00000000002ab25c	b	0x2ab284
00000000002ab260	mov	x20, x0
00000000002ab264	ldrsb	w8, [sp, #0x2f]
00000000002ab268	tbz	w8, #0x1f, 0x2ab27c
00000000002ab26c	ldr	x0, [sp, #0x18]
00000000002ab270	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ab274	b	0x2ab27c
00000000002ab278	mov	x20, x0
00000000002ab27c	mov	x0, x19
00000000002ab280	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002ab284	mov	x0, x20
00000000002ab288	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDBond::SetCIPStereo(CIPBondType)`

- **符号原名**：`__ZN6CDBond12SetCIPStereoE11CIPBondType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000002a62e8	stp	x22, x21, [sp, #-0x30]!
00000000002a62ec	stp	x20, x19, [sp, #0x10]
00000000002a62f0	stp	x29, x30, [sp, #0x20]
00000000002a62f4	add	x29, sp, #0x20
00000000002a62f8	mov	x20, x1
00000000002a62fc	mov	x19, x0
00000000002a6300	bl	__ZNK6CDBond13StereoShowingEv
00000000002a6304	cbz	w0, 0x2a6318
00000000002a6308	ldr	w8, [x19, #0x120]
00000000002a630c	orr	w9, w8, w20
00000000002a6310	cmp	w9, #0x1
00000000002a6314	b.hi	0x2a6338
00000000002a6318	mov	x0, x19
00000000002a631c	bl	__ZNK6CDBond13StereoShowingEv
00000000002a6320	ldr	w8, [x19, #0x120]
00000000002a6324	cbz	w0, 0x2a6330
00000000002a6328	cbz	w20, 0x2a6338
00000000002a632c	cbz	w8, 0x2a6338
00000000002a6330	mov	w9, #0x0
00000000002a6334	b	0x2a6350
00000000002a6338	ldr	w9, [x19, #0x10c]
00000000002a633c	cmp	w9, #0x2
00000000002a6340	b.ne	0x2a634c
00000000002a6344	ldrb	w9, [x19, #0x108]
00000000002a6348	tbnz	w9, #0x5, 0x2a636c
00000000002a634c	mov	w9, #0x1
00000000002a6350	cmp	w8, w20
00000000002a6354	b.eq	0x2a6400
00000000002a6358	cbz	w9, 0x2a6374
00000000002a635c	mov	x0, x19
00000000002a6360	bl	__ZNK6CDBond8ModifiedEv
00000000002a6364	mov	w21, #0x1
00000000002a6368	b	0x2a6378
00000000002a636c	cmp	w8, w20
00000000002a6370	b.eq	0x2a6400
00000000002a6374	mov	w21, #0x0
00000000002a6378	ldr	w8, [x19, #0x120]
00000000002a637c	cmp	w20, #0x3
00000000002a6380	b.ne	0x2a638c
00000000002a6384	cmp	w8, #0x2
00000000002a6388	b.eq	0x2a63b0
00000000002a638c	and	w9, w8, #0xfffffffe
00000000002a6390	and	w10, w20, #0xfffffffe
00000000002a6394	cmp	w10, #0x2
00000000002a6398	ccmp	w9, #0x2, #0x0, ne
00000000002a639c	cset	w9, eq
00000000002a63a0	cmp	w8, #0x3
00000000002a63a4	ccmp	w20, #0x2, #0x0, eq
00000000002a63a8	b.eq	0x2a63b0
00000000002a63ac	cbz	w9, 0x2a63b8
00000000002a63b0	mov	x0, x19
00000000002a63b4	bl	__ZN6CDBond21RemoveUserStereoLabelEv
00000000002a63b8	str	w20, [x19, #0x120]
00000000002a63bc	cbz	w20, 0x2a63d0
00000000002a63c0	ldr	x8, [x19, #0x70]
00000000002a63c4	add	x0, x8, #0xd98
00000000002a63c8	mov	x1, x19
00000000002a63cc	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000002a63d0	cbz	w21, 0x2a6400
00000000002a63d4	ldr	x8, [x19]
00000000002a63d8	ldr	x8, [x8, #0xb0]
00000000002a63dc	mov	x0, x19
00000000002a63e0	blr	x8
00000000002a63e4	ldr	x8, [x19]
00000000002a63e8	ldr	x1, [x8, #0xb8]
00000000002a63ec	mov	x0, x19
00000000002a63f0	ldp	x29, x30, [sp, #0x20]
00000000002a63f4	ldp	x20, x19, [sp, #0x10]
00000000002a63f8	ldp	x22, x21, [sp], #0x30
00000000002a63fc	br	x1
00000000002a6400	ldp	x29, x30, [sp, #0x20]
00000000002a6404	ldp	x20, x19, [sp, #0x10]
00000000002a6408	ldp	x22, x21, [sp], #0x30
00000000002a640c	ret
```

### `CDBond::RecalculateBondWidths()`

- **符号原名**：`__ZN6CDBond21RecalculateBondWidthsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000002a8af0	stp	d9, d8, [sp, #-0x30]!
00000000002a8af4	stp	x20, x19, [sp, #0x10]
00000000002a8af8	stp	x29, x30, [sp, #0x20]
00000000002a8afc	add	x29, sp, #0x20
00000000002a8b00	mov	x19, x0
00000000002a8b04	ldr	w8, [x0, #0x10c]
00000000002a8b08	cmp	w8, #0x2
00000000002a8b0c	b.ne	0x2a8b1c
00000000002a8b10	ldrb	w8, [x19, #0x108]
00000000002a8b14	tbz	w8, #0x4, 0x2a8b48
00000000002a8b18	b	0x2a8b60
00000000002a8b1c	cmp	w8, #0x1
00000000002a8b20	b.hi	0x2a8b48
00000000002a8b24	ldrsb	w20, [x19, #0x108]
00000000002a8b28	cmp	w20, #0x14
00000000002a8b2c	b.hi	0x2a8b90
00000000002a8b30	mov	w8, #0x1
00000000002a8b34	lsl	w8, w8, w20
00000000002a8b38	mov	w9, #0xc006
00000000002a8b3c	movk	w9, #0x1b, lsl #16
00000000002a8b40	tst	w8, w9
00000000002a8b44	b.eq	0x2a8b54
00000000002a8b48	mov	x0, x19
00000000002a8b4c	bl	__ZNK6CDBond12GetLineWidthEv
00000000002a8b50	b	0x2a8b68
00000000002a8b54	mov	w9, #0x248
00000000002a8b58	tst	w8, w9
00000000002a8b5c	b.eq	0x2a8b90
00000000002a8b60	mov	x0, x19
00000000002a8b64	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000002a8b68	fmov	d8, d0
00000000002a8b6c	str	d0, [x19, #0x2b0]
00000000002a8b70	mov	w8, #0x1
00000000002a8b74	strb	w8, [x19, #0x2b8]
00000000002a8b78	str	d8, [x19, #0x300]
00000000002a8b7c	strb	w8, [x19, #0x308]
00000000002a8b80	ldp	x29, x30, [sp, #0x20]
00000000002a8b84	ldp	x20, x19, [sp, #0x10]
00000000002a8b88	ldp	d9, d8, [sp], #0x30
00000000002a8b8c	ret
00000000002a8b90	mov	x0, x19
00000000002a8b94	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000002a8b98	fmov	d1, #3.00000000
00000000002a8b9c	fmul	d0, d0, d1
00000000002a8ba0	fmov	d1, #0.50000000
00000000002a8ba4	fmul	d8, d0, d1
00000000002a8ba8	mov	x0, x19
00000000002a8bac	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a8bb0	fmov	d1, d0
00000000002a8bb4	cmp	w20, #0xa
00000000002a8bb8	mov	w8, #0x1
00000000002a8bbc	lsl	w8, w8, w20
00000000002a8bc0	mov	w9, #0x490
00000000002a8bc4	and	w8, w8, w9
00000000002a8bc8	ccmp	w8, #0x0, #0x4, ls
00000000002a8bcc	b.eq	0x2a8bd8
00000000002a8bd0	fmov	d0, d1
00000000002a8bd4	b	0x2a8b6c
00000000002a8bd8	fmov	d0, d8
00000000002a8bdc	fmov	d8, d1
00000000002a8be0	b	0x2a8b6c
```

### `CDBond::DrawHighlight(CwPortBase&) const`

- **符号原名**：`__ZNK6CDBond13DrawHighlightER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
00000000002ab068	sub	sp, sp, #0x80
00000000002ab06c	stp	x22, x21, [sp, #0x50]
00000000002ab070	stp	x20, x19, [sp, #0x60]
00000000002ab074	stp	x29, x30, [sp, #0x70]
00000000002ab078	add	x29, sp, #0x70
00000000002ab07c	mov	x19, x1
00000000002ab080	mov	x20, x0
00000000002ab084	ldr	x8, [x0]
00000000002ab088	ldr	x8, [x8, #0xc0]
00000000002ab08c	blr	x8
00000000002ab090	cbz	w0, 0x2ab148
00000000002ab094	mov	x0, x20
00000000002ab098	bl	__ZNK8CDObject12HasHighlightEv
00000000002ab09c	cbz	w0, 0x2ab148
00000000002ab0a0	ldr	x8, [x20]
00000000002ab0a4	ldr	x8, [x8, #0xb8]
00000000002ab0a8	mov	x0, x20
00000000002ab0ac	blr	x8
00000000002ab0b0	sub	x8, x29, #0x30
00000000002ab0b4	mov	x0, x20
00000000002ab0b8	bl	__ZNK8CDObject17GetHighlightColorEv
00000000002ab0bc	mov	x0, x20
00000000002ab0c0	bl	__ZNK8CDObject14HasPerspectiveEv
00000000002ab0c4	cbz	w0, 0x2ab108
00000000002ab0c8	ldr	x21, [x20, #0x70]
00000000002ab0cc	add	x0, sp, #0x20
00000000002ab0d0	sub	x1, x29, #0x30
00000000002ab0d4	bl	__ZN7CDColorC1ERKS_
00000000002ab0d8	ldr	x8, [x20]
00000000002ab0dc	ldr	x9, [x8, #0x3c8]
00000000002ab0e0	add	x8, sp, #0x8
00000000002ab0e4	mov	x0, x20
00000000002ab0e8	blr	x9
00000000002ab0ec	ldr	d0, [sp, #0x18]
00000000002ab0f0	add	x8, sp, #0x30
00000000002ab0f4	add	x1, sp, #0x20
00000000002ab0f8	mov	x0, x21
00000000002ab0fc	bl	__ZNK4Page25CalculateDepthFadedColourE7CDColord
00000000002ab100	ldr	q0, [sp, #0x30]
00000000002ab104	stur	q0, [x29, #-0x30]
00000000002ab108	ldr	x8, [x19]
00000000002ab10c	ldr	x8, [x8, #0x30]
00000000002ab110	sub	x1, x29, #0x30
00000000002ab114	mov	x0, x19
00000000002ab118	blr	x8
00000000002ab11c	ldr	x8, [x19]
00000000002ab120	ldr	x8, [x8, #0x68]
00000000002ab124	mov	x0, x19
00000000002ab128	blr	x8
00000000002ab12c	mov	x0, x20
00000000002ab130	mov	x1, x19
00000000002ab134	bl	__ZNK6CDBond16AddOutlineToPathER10CwPortBase
00000000002ab138	ldr	x8, [x19]
00000000002ab13c	ldr	x8, [x8, #0x98]
00000000002ab140	mov	x0, x19
00000000002ab144	blr	x8
00000000002ab148	ldp	x29, x30, [sp, #0x70]
00000000002ab14c	ldp	x20, x19, [sp, #0x60]
00000000002ab150	ldp	x22, x21, [sp, #0x50]
00000000002ab154	add	sp, sp, #0x80
00000000002ab158	ret
```

