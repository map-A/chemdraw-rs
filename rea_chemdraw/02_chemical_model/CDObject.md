# 类反汇编规范：`CDObject`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：175

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDObject::IsSubselectable(SubIndex const&) const` | 2 | Trivial/Inline |
| `CDObject::GetSubIndexesOfHit() const` | 2 | Trivial/Inline |
| `CDObject::GetSubIndexOfHit() const` | 9 | Medium |
| `CDObject::SetSubIndexOfHit(SubIndex const&)` | 2 | Trivial/Inline |
| `CDObject::IsSubObjectLassoed(int) const` | 19 | Medium |
| `CDObject::EndDrag() const` | 1 | Trivial/Inline |
| `CDObject::GetSelectedSet() const` | 2 | Trivial/Inline |
| `CDObject::GetSelectedSet()` | 2 | Trivial/Inline |
| `CDObject::GetNumSubselected() const` | 2 | Trivial/Inline |
| `CDObject::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 2 | Trivial/Inline |
| `CDObject::SnapWhenDragging(cs::PointTemplate3D<double> const&) const` | 3 | Trivial/Inline |
| `CDObject::CanBeFlattened() const` | 2 | Trivial/Inline |
| `CDObject::HideTag(CDObjectTag*)` | 1 | Trivial/Inline |
| `CDObject::GetTagBasisPos(CDObjectTag*)` | 3 | Trivial/Inline |
| `CDObject::PreferToHitTags() const` | 2 | Trivial/Inline |
| `CDObject::IsSubObjectInPolygon(CwPoly const&) const` | 2 | Trivial/Inline |
| `CDObject::GetSubObjectsInPolygon(CwPoly const&) const` | 2 | Trivial/Inline |
| `CDObject::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const` | 1 | Trivial/Inline |
| `CDObject::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 1 | Trivial/Inline |
| `CDObject::Flatten()` | 1 | Trivial/Inline |
| `CDObject::CanRotate3D() const` | 2 | Trivial/Inline |
| `CDObject::WriteCDXSuperseded(CdSelection const&, int&) const` | 2 | Trivial/Inline |
| `CDObject::GetBoundsAsPoly() const` | 20 | Medium |
| `CDObject::ShouldDrawHotKeyFeedbackSelf() const` | 2 | Trivial/Inline |
| `CDObject::BeginDrag() const` | 1 | Trivial/Inline |
| `CDObject::UpdateOnMove(CdSelection const&)` | 1 | Trivial/Inline |
| `CDObject::CanCopy() const` | 4 | Trivial/Inline |
| `CDObject::CanScale() const` | 4 | Trivial/Inline |
| `CDObject::CanDistort() const` | 3 | Trivial/Inline |
| `CDObject::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `CDObject::CanBeInFragment() const` | 2 | Trivial/Inline |
| `CDObject::HighlightError(ObjectHighlighterBase const&) const` | 1 | Trivial/Inline |
| `CDObject::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 2 | Trivial/Inline |
| `CDObject::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const` | 1 | Trivial/Inline |
| `CDObject::IsVisibleOnStore() const` | 2 | Trivial/Inline |
| `CDObject::GetHashString() const` | 3 | Trivial/Inline |
| `CDObject::ShouldHighlightErrorImpl(AnalysisError const&) const` | 2 | Trivial/Inline |
| `CDObject::WillDraw() const` | 8 | Medium |
| `CDObject::CanRotate() const` | 4 | Trivial/Inline |
| `CDObject::CanFlip() const` | 4 | Trivial/Inline |
| `CDObject::GetDrawSetting(CDXDatumID) const` | 20 | Medium |
| `CDObject::ClearSelected()` | 19 | Medium |
| `CDObject::SetLassoed(bool)` | 43 | Complex |
| `CDObject::LassoDidChange()` | 49 | Complex |
| `CDObject::SetLassoed(SubIndex const&, bool)` | 38 | Complex |
| `CDObject::AddSelected(int)` | 34 | Complex |
| `CDObject::RemoveSelected(int)` | 26 | Medium |
| `CDObject::SetIgnoreErrors(bool)` | 8 | Medium |
| `CDObject::IsErrorIgnored() const` | 8 | Medium |
| `CDObject::DrawAssignmentFlag(ObjectHighlighterBase const&, std::__1::set<CDObjectTag*, std::__1::less<CDObjectTag*>, std::__1::allocator<CDObjectTag*>> const&) const` | 1 | Trivial/Inline |
| `CDObject::Highlight(ObjectHighlighterBase const&) const` | 16 | Medium |
| `CDObject::IsInPolygon(CwPoly const&) const` | 16 | Medium |
| `CDObject::IsInPolygon(CwPoly const&, cs::RectTemplate<int> const&) const` | 20 | Medium |
| `CDObject::GetScale() const` | 2 | Trivial/Inline |
| `CDObject::IsInPolygon(CwPoly const&, cs::RectTemplate<double> const&) const` | 3 | Trivial/Inline |
| `CDObject::SetGroupWithUndo(CDGroupLikeThing*)` | 49 | Complex |
| `CDObject::SetDeleted(bool)` | 11 | Medium |
| `CDObject::GetColor() const` | 12 | Medium |
| `CDObject::SetColor(CDColor const&)` | 119 | Complex |
| `CDObject::CDObject(Page*)` | 46 | Complex |
| `CDObject::SetScale(DocScale*)` | 5 | Medium |
| `CDObject::~CDObject()` | 82 | Complex |
| `CDObject::~CDObject()` | 1 | Trivial/Inline |
| `CDObject::~CDObject()` | 1 | Trivial/Inline |
| `CDObject::SetVisible(bool)` | 64 | Complex |
| `CDObject::SetDrawingDisabled(bool)` | 4 | Trivial/Inline |
| `CDObject::SetParent(CDObject*)` | 42 | Complex |
| `CDObject::Invalidate() const` | 179 | Complex |
| `CDObject::Validate() const` | 37 | Complex |
| `CDObject::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)` | 227 | Complex |
| `CDObject::IsUndoDisabled() const` | 9 | Medium |
| `CDObject::IsUndoing() const` | 9 | Medium |
| `CDObject::RemoveTag(CDObjectTag*)` | 100 | Complex |
| `CDObject::GetSelectedColorSet() const` | 71 | Complex |
| `CDObject::GetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 61 | Complex |
| `CDObject::RecalculateTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool) const` | 65 | Complex |
| `CDObject::GetCurLogicalBounds() const` | 40 | Complex |
| `CDObject::RecalculateTags(bool) const` | 52 | Complex |
| `CDObject::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 40 | Complex |
| `CDObject::GetAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 39 | Complex |
| `CDObject::SetGroup(CDGroupLikeThing*)` | 40 | Complex |
| `CDObject::SetGroupFromAromaticBonds(CDObjectSet<CDBond> const&)` | 31 | Medium |
| `CDObject::ValidSetting(CDXDatumID) const` | 3 | Trivial/Inline |
| `CDObject::SetDrawSetting(CDXDatumID, CDVariant const&)` | 158 | Complex |
| `CDObject::SetDrawSettings(std::__1::map<CDXDatumID, CDVariant, std::__1::less<CDXDatumID>, std::__1::allocator<std::__1::pair<CDXDatumID const, CDVariant>>> const&)` | 33 | Complex |
| `CDObject::GetPropLineWid() const` | 8 | Medium |
| `CDObject::GetPropDottedLineWid() const` | 12 | Medium |
| `CDObject::GetPropBoldWid() const` | 8 | Medium |
| `CDObject::GetPropBondSpacing() const` | 8 | Medium |
| `CDObject::GetPropChainAngle() const` | 8 | Medium |
| `CDObject::GetPropClipMargin() const` | 8 | Medium |
| `CDObject::GetPropHashSpacing() const` | 8 | Medium |
| `CDObject::GetInternTolerance() const` | 13 | Medium |
| `CDObject::ModifiedBounds() const` | 23 | Medium |
| `CDObject::UndoByObject(UndoCommand*, bool)` | 55 | Complex |
| `CDObject::GetLogicalBounds() const` | 51 | Complex |
| `CDObject::GetInkBounds() const` | 3 | Trivial/Inline |
| `CDObject::GetSelectionLogicalBounds() const` | 3 | Trivial/Inline |
| `CDObject::GetSelectionInkBounds() const` | 3 | Trivial/Inline |
| `CDObject::SetIndex(int)` | 99 | Complex |
| `CDObject::ChemistryChanged()` | 41 | Complex |
| `CDObject::DisplayPopupTip()` | 69 | Complex |
| `CDObject::GetChemicalProperty() const` | 29 | Medium |
| `CDObject::RegisterProperty(CDChemicalProperty*)` | 11 | Medium |
| `CDObject::RemoveProperty(CDChemicalProperty*)` | 10 | Medium |
| `CDObject::RemovePopupTip()` | 13 | Medium |
| `CDObject::OnMouseEnter()` | 3 | Trivial/Inline |
| `CDObject::OnMouseExit()` | 36 | Complex |
| `CDObject::SetHighlighted(bool)` | 39 | Complex |
| `CDObject::InvalidateHighlighting() const` | 59 | Complex |
| `CDObject::GetFragment() const` | 22 | Medium |
| `CDObject::InvalidateHighlightingSelf() const` | 57 | Complex |
| `CDObject::InvalidateChildHighlighting() const` | 35 | Complex |
| `CDObject::GetChildHighlightObjects() const` | 3 | Trivial/Inline |
| `CDObject::GetDescription() const` | 61 | Complex |
| `CDObject::GetErrors() const` | 53 | Complex |
| `CDObject::GetObjectsInSameGroup(CDObjectSet<CDObject>*, bool) const` | 98 | Complex |
| `CDObject::GetGroup(bool) const` | 8 | Medium |
| `CDObject::GetIntegralGroup() const` | 6 | Medium |
| `CDObject::GetCDGroup() const` | 9 | Medium |
| `CDObject::ShouldHighlightError(AnalysisError const&) const` | 80 | Complex |
| `CDObject::HasExternalError() const` | 2 | Trivial/Inline |
| `CDObject::GetHighlightRegion(cs::PointTemplate3D<double> const&) const` | 111 | Complex |
| `CDObject::HighlightObject(ObjectHighlighterBase const&) const` | 18 | Medium |
| `CDObject::DrawAdjustmentPoints(ObjectHighlighterBase const&, bool, bool) const` | 79 | Complex |
| `CDObject::IsHittingAdjustmentPoint(cs::PointTemplate3D<double> const&, bool, bool) const` | 71 | Complex |
| `CDObject::DrawHighlightedObjectHighlights(ObjectHighlighterBase const&, bool, bool) const` | 39 | Complex |
| `CDObject::ShouldDrawHotKeyFeedback() const` | 17 | Medium |
| `CDObject::DrawChildHighlightObjects(ObjectHighlighterBase const&) const` | 41 | Complex |
| `CDObject::DrawChildHighlightForObject(ObjectHighlighterBase const&, CDObject&) const` | 2 | Trivial/Inline |
| `CDObject::DrawHotKeyFeedback(ObjectHighlighterBase const&) const` | 1 | Trivial/Inline |
| `CDObject::GetTooltipTargetBounds() const` | 3 | Trivial/Inline |
| `CDObject::TransformTags(cs::MatrixTemplate2D<double> const&)` | 31 | Medium |
| `CDObject::TransformTags(cs::MatrixTemplate3D<double> const&)` | 31 | Medium |
| `CDObject::ScaleObjectSettings(double)` | 158 | Complex |
| `CDObject::Transform(cs::MatrixTemplate2D<double> const&)` | 44 | Complex |
| `CDObject::Transform(cs::MatrixTemplate3D<double> const&)` | 50 | Complex |
| `CDObject::GetBoundsAsPoly(cs::RectTemplate<double> const&) const` | 57 | Complex |
| `CDObject::BringToFront()` | 53 | Complex |
| `CDObject::SendToBack()` | 52 | Complex |
| `CDObject::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 38 | Complex |
| `CDObject::GetTagRect(double, cs::RectTemplate<double> const&, double) const` | 117 | Complex |
| `CDObject::GetTagRect(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double*, std::__1::vector<double, std::__1::allocator<double>>*, std::__1::vector<CDText*, std::__1::allocator<CDText*>>*) const` | 43 | Complex |
| `CDObject::SetAnnotations(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | 78 | Complex |
| `CDObject::SetAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 97 | Complex |
| `CDObject::RemoveAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 38 | Complex |
| `CDObject::GetTopLevelObject()` | 6 | Medium |
| `CDObject::IsMolecular() const` | 2 | Trivial/Inline |
| `CDObject::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 5 | Medium |
| `CDObject::AddIDTag()` | 83 | Complex |
| `CDObject::RemoveIDTag()` | 29 | Medium |
| `CDObject::GetIDTag() const` | 22 | Medium |
| `CDObject::HasHighlight() const` | 11 | Medium |
| `CDObject::SetHighlightColor(CDVariant const&)` | 5 | Medium |
| `CDObject::GetHighlightColor() const` | 12 | Medium |
| `CDObject::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDObject::WillDrawWithNonGraphic() const` | 28 | Medium |
| `CDObject::DrawBackground(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDObject::DrawHighlight(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDObject::AddLassoUnderlayToPath(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDObject::Draw(CwPortBase&, DrawOptions const&) const` | 46 | Complex |
| `CDObject::DrawGraphic(CwPortBase&) const` | 34 | Complex |
| `CDObject::DrawNonGraphic(CwPortBase&) const` | 142 | Complex |
| `CDObject::DrawLassoOverlay(CwPortBase&) const` | 148 | Complex |
| `CDObject::Delete()` | 73 | Complex |
| `CDObject::DeleteInternal()` | 1 | Trivial/Inline |
| `CDObject::DeleteElectronPushingArrows()` | 53 | Complex |
| `CDObject::SetPerspective(bool)` | 50 | Complex |
| `CDObject::HasPerspective() const` | 2 | Trivial/Inline |
| `CDObject::GetDrawColor() const` | 34 | Complex |
| `CDObject::GetMidPosition() const` | 3 | Trivial/Inline |
| `CDObject::ApplySettings(DocSettings const&)` | 110 | Complex |
| `CDObject::IsSelectable() const` | 3 | Trivial/Inline |
| `CDObject::GetAssociationMarker() const` | 2 | Trivial/Inline |
| `CDObject::SetAssociationMarker(unsigned int)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDObject::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)`

- **符号原名**：`__ZN8CDObject6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：227 行

```asm
00000000002010a0	sub	sp, sp, #0x80
00000000002010a4	stp	x28, x27, [sp, #0x20]
00000000002010a8	stp	x26, x25, [sp, #0x30]
00000000002010ac	stp	x24, x23, [sp, #0x40]
00000000002010b0	stp	x22, x21, [sp, #0x50]
00000000002010b4	stp	x20, x19, [sp, #0x60]
00000000002010b8	stp	x29, x30, [sp, #0x70]
00000000002010bc	add	x29, sp, #0x70
00000000002010c0	mov	x20, x2
00000000002010c4	mov	x21, x1
00000000002010c8	mov	x19, x0
00000000002010cc	str	x2, [sp, #0x18]
00000000002010d0	ldr	x8, [x0, #0x70]
00000000002010d4	cbz	x8, 0x2010e8
00000000002010d8	ldr	x8, [x8, #0x8]
00000000002010dc	ldr	w8, [x8, #0x274]
00000000002010e0	cmp	w8, #0x0
00000000002010e4	b.le	0x2010f0
00000000002010e8	tbz	w3, #0x0, 0x201164
00000000002010ec	b	0x201234
00000000002010f0	tbz	w3, #0x0, 0x201130
00000000002010f4	mov	w0, #0x40
00000000002010f8	bl	0x5759bc ; symbol stub for: __Znwm
00000000002010fc	mov	x22, x0
0000000000201100	mov	x1, x19
0000000000201104	mov	x2, x20
0000000000201108	mov	x3, x21
000000000020110c	bl	__ZN13UndoInsertTagC2EPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
0000000000201110	ldr	x8, [x19]
0000000000201114	ldr	x8, [x8, #0x1c8]
0000000000201118	mov	x0, x19
000000000020111c	mov	x1, x22
0000000000201120	mov	w2, #0x1
0000000000201124	blr	x8
0000000000201128	cbnz	x20, 0x201238
000000000020112c	b	0x2012c8
0000000000201130	mov	w0, #0x48
0000000000201134	bl	0x5759bc ; symbol stub for: __Znwm
0000000000201138	mov	x22, x0
000000000020113c	mov	x1, x19
0000000000201140	mov	x2, x21
0000000000201144	mov	w3, #0x0
0000000000201148	bl	__ZN13UndoAssignTagC2EPK8CDObjectRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb
000000000020114c	ldr	x8, [x19]
0000000000201150	ldr	x8, [x8, #0x1c8]
0000000000201154	mov	x0, x19
0000000000201158	mov	x1, x22
000000000020115c	mov	w2, #0x1
0000000000201160	blr	x8
0000000000201164	mov	x23, x19
0000000000201168	ldr	x24, [x23, #0xb0]!
000000000020116c	add	x27, x23, #0x8
0000000000201170	cmp	x24, x27
0000000000201174	b.eq	0x201234
0000000000201178	ldrb	w8, [x21, #0x17]
000000000020117c	sxtb	w9, w8
0000000000201180	cmp	w9, #0x0
0000000000201184	ldp	x10, x9, [x21]
0000000000201188	csel	x25, x9, x8, lt
000000000020118c	csel	x26, x10, x21, lt
0000000000201190	ldr	x22, [x24, #0x20]
0000000000201194	ldrb	w9, [x22, #0x25f]
0000000000201198	sxtb	w8, w9
000000000020119c	ldr	x10, [x22, #0x250]
00000000002011a0	cmp	w8, #0x0
00000000002011a4	csel	x8, x10, x9, lt
00000000002011a8	cmp	x8, x25
00000000002011ac	b.ne	0x2011fc
00000000002011b0	add	x8, x22, #0x248
00000000002011b4	tbnz	w9, #0x7, 0x2011e8
00000000002011b8	cbz	x25, 0x201258
00000000002011bc	sub	x9, x9, #0x1
00000000002011c0	mov	x10, x26
00000000002011c4	ldrb	w11, [x8], #0x1
00000000002011c8	ldrb	w12, [x10], #0x1
00000000002011cc	cmp	w11, w12
00000000002011d0	ccmp	x9, #0x0, #0x4, eq
00000000002011d4	sub	x9, x9, #0x1
00000000002011d8	b.ne	0x2011c4
00000000002011dc	cmp	w11, w12
00000000002011e0	b.ne	0x2011fc
00000000002011e4	b	0x201258
00000000002011e8	ldr	x0, [x8]
00000000002011ec	mov	x1, x26
00000000002011f0	mov	x2, x25
00000000002011f4	bl	0x575e84 ; symbol stub for: _memcmp
00000000002011f8	cbz	w0, 0x201258
00000000002011fc	ldr	x9, [x24, #0x8]
0000000000201200	cbz	x9, 0x201214
0000000000201204	mov	x8, x9
0000000000201208	ldr	x9, [x9]
000000000020120c	cbnz	x9, 0x201204
0000000000201210	b	0x201228
0000000000201214	ldr	x8, [x24, #0x10]
0000000000201218	ldr	x9, [x8]
000000000020121c	cmp	x9, x24
0000000000201220	mov	x24, x8
0000000000201224	b.ne	0x201214
0000000000201228	mov	x24, x8
000000000020122c	cmp	x8, x27
0000000000201230	b.ne	0x201190
0000000000201234	cbz	x20, 0x2012c8
0000000000201238	mov	x0, x20
000000000020123c	mov	x1, x19
0000000000201240	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
0000000000201244	add	x0, x19, #0xb0
0000000000201248	add	x1, sp, #0x18
000000000020124c	add	x2, sp, #0x18
0000000000201250	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000201254	b	0x2012d8
0000000000201258	mov	x0, x23
000000000020125c	mov	x1, x24
0000000000201260	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
0000000000201264	mov	x0, x24
0000000000201268	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020126c	cbz	x20, 0x201334
0000000000201270	cbz	x22, 0x20129c
0000000000201274	ldr	x8, [x19, #0x70]
0000000000201278	cbz	x8, 0x20128c
000000000020127c	ldr	x8, [x8, #0x8]
0000000000201280	ldr	w8, [x8, #0x274]
0000000000201284	cmp	w8, #0x1
0000000000201288	b.lt	0x20129c
000000000020128c	ldr	x8, [x22]
0000000000201290	ldr	x8, [x8, #0x270]
0000000000201294	mov	x0, x22
0000000000201298	blr	x8
000000000020129c	ldr	x8, [x19]
00000000002012a0	ldr	x8, [x8, #0xb0]
00000000002012a4	mov	x0, x19
00000000002012a8	blr	x8
00000000002012ac	ldr	x8, [x19, #0x70]
00000000002012b0	add	x0, x8, #0x518
00000000002012b4	bl	__ZNK12CdAllObjects27InvalidateSelectableObjectsEv
00000000002012b8	ldr	x8, [x19, #0x70]
00000000002012bc	add	x0, x8, #0x2b8
00000000002012c0	bl	__ZNK13CdLassoedOnly27InvalidateSelectableObjectsEv
00000000002012c4	cbnz	x20, 0x201238
00000000002012c8	ldr	x8, [x19]
00000000002012cc	ldr	x8, [x8, #0x1c0]
00000000002012d0	mov	x0, x19
00000000002012d4	blr	x8
00000000002012d8	ldr	x8, [x19]
00000000002012dc	ldr	x8, [x8, #0xb0]
00000000002012e0	mov	x0, x19
00000000002012e4	blr	x8
00000000002012e8	ldr	x8, [x19, #0x70]
00000000002012ec	ldr	x0, [x8, #0x8]
00000000002012f0	ldr	x8, [x0]
00000000002012f4	ldr	x8, [x8, #0xe0]
00000000002012f8	blr	x8
00000000002012fc	ldr	x8, [x19, #0x70]
0000000000201300	add	x0, x8, #0x518
0000000000201304	bl	__ZNK12CdAllObjects27InvalidateSelectableObjectsEv
0000000000201308	ldr	x8, [x19, #0x70]
000000000020130c	add	x0, x8, #0x2b8
0000000000201310	bl	__ZNK13CdLassoedOnly27InvalidateSelectableObjectsEv
0000000000201314	ldp	x29, x30, [sp, #0x70]
0000000000201318	ldp	x20, x19, [sp, #0x60]
000000000020131c	ldp	x22, x21, [sp, #0x50]
0000000000201320	ldp	x24, x23, [sp, #0x40]
0000000000201324	ldp	x26, x25, [sp, #0x30]
0000000000201328	ldp	x28, x27, [sp, #0x20]
000000000020132c	add	sp, sp, #0x80
0000000000201330	ret
0000000000201334	ldrsb	w8, [x21, #0x17]
0000000000201338	tbnz	w8, #0x1f, 0x201348
000000000020133c	cmp	w8, #0x6
0000000000201340	b.ne	0x201270
0000000000201344	b	0x201358
0000000000201348	ldr	x8, [x21, #0x8]
000000000020134c	cmp	x8, #0x6
0000000000201350	b.ne	0x201270
0000000000201354	ldr	x21, [x21]
0000000000201358	ldr	w8, [x21]
000000000020135c	mov	w9, #0x756e
0000000000201360	movk	w9, #0x626d, lsl #16
0000000000201364	eor	w8, w8, w9
0000000000201368	ldrh	w9, [x21, #0x4]
000000000020136c	mov	w10, #0x7265
0000000000201370	eor	w9, w9, w10
0000000000201374	orr	w8, w8, w9
0000000000201378	cbnz	w8, 0x201270
000000000020137c	cbz	x22, 0x201270
0000000000201380	ldr	x8, [x19, #0x70]
0000000000201384	cbz	x8, 0x201394
0000000000201388	ldr	x8, [x8, #0x8]
000000000020138c	ldrb	w8, [x8, #0x270]
0000000000201390	cbnz	w8, 0x201274
0000000000201394	adrp	x1, 1170 ; 0x693000
0000000000201398	add	x1, x1, #0x818
000000000020139c	adrp	x2, 1172 ; 0x695000
00000000002013a0	add	x2, x2, #0xa68
00000000002013a4	mov	x0, x19
00000000002013a8	mov	x3, #0x0
00000000002013ac	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002013b0	cbz	x0, 0x201274
00000000002013b4	mov	x21, x0
00000000002013b8	ldr	x8, [x0]
00000000002013bc	ldr	x8, [x8, #0x50]
00000000002013c0	mov	w1, #0x43c
00000000002013c4	blr	x8
00000000002013c8	bl	__ZNK9CDVariant6AsBoolEv
00000000002013cc	cbz	w0, 0x201274
00000000002013d0	adrp	x1, 1043 ; 0x614000
00000000002013d4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002013d8	mov	x0, sp
00000000002013dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002013e0	mov	x1, sp
00000000002013e4	mov	x0, x21
00000000002013e8	bl	__ZN6CDAtom13SetAtomNumberERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002013ec	ldrsb	w8, [sp, #0x17]
00000000002013f0	tbz	w8, #0x1f, 0x201274
00000000002013f4	ldr	x0, [sp]
00000000002013f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002013fc	b	0x201274
0000000000201400	mov	x19, x0
0000000000201404	ldrsb	w8, [sp, #0x17]
0000000000201408	tbz	w8, #0x1f, 0x201424
000000000020140c	ldr	x0, [sp]
0000000000201410	b	0x201420
0000000000201414	b	0x201418
0000000000201418	mov	x19, x0
000000000020141c	mov	x0, x22
0000000000201420	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000201424	mov	x0, x19
0000000000201428	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::Invalidate() const`

- **符号原名**：`__ZNK8CDObject10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：179 行

```asm
0000000000200828	sub	sp, sp, #0x70
000000000020082c	stp	x22, x21, [sp, #0x40]
0000000000200830	stp	x20, x19, [sp, #0x50]
0000000000200834	stp	x29, x30, [sp, #0x60]
0000000000200838	add	x29, sp, #0x60
000000000020083c	ldrb	w8, [x0, #0x39]
0000000000200840	cbz	w8, 0x200a4c
0000000000200844	mov	x19, x0
0000000000200848	strb	wzr, [x0, #0x39]
000000000020084c	ldr	x8, [x0, #0xc0]
0000000000200850	cbz	x8, 0x200914
0000000000200854	add	x1, x19, #0xb0
0000000000200858	add	x20, sp, #0x28
000000000020085c	add	x0, sp, #0x28
0000000000200860	bl	__ZNSt3__13setIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000200864	ldr	x22, [sp, #0x28]
0000000000200868	add	x21, x20, #0x8
000000000020086c	cmp	x22, x21
0000000000200870	b.eq	0x200908
0000000000200874	ldr	x0, [x22, #0x20]
0000000000200878	ldrb	w8, [x0, #0x38]
000000000020087c	cbz	w8, 0x2008bc
0000000000200880	ldr	x9, [x22, #0x8]
0000000000200884	cbz	x9, 0x200898
0000000000200888	mov	x8, x9
000000000020088c	ldr	x9, [x9]
0000000000200890	cbnz	x9, 0x200888
0000000000200894	b	0x2008ac
0000000000200898	ldr	x8, [x22, #0x10]
000000000020089c	ldr	x9, [x8]
00000000002008a0	cmp	x9, x22
00000000002008a4	mov	x22, x8
00000000002008a8	b.ne	0x200898
00000000002008ac	mov	x22, x8
00000000002008b0	cmp	x8, x21
00000000002008b4	b.ne	0x200874
00000000002008b8	b	0x200908
00000000002008bc	ldrb	w8, [x0, #0x3c]
00000000002008c0	cbz	w8, 0x200880
00000000002008c4	ldrb	w8, [x0, #0x39]
00000000002008c8	cbz	w8, 0x2008f8
00000000002008cc	ldr	x20, [x0, #0x70]
00000000002008d0	ldr	x8, [x0]
00000000002008d4	ldr	x9, [x8, #0x1d0]
00000000002008d8	add	x8, sp, #0x8
00000000002008dc	blr	x9
00000000002008e0	add	x1, sp, #0x8
00000000002008e4	mov	x0, x20
00000000002008e8	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
00000000002008ec	ldr	x0, [x22, #0x20]
00000000002008f0	ldrb	w8, [x0, #0x38]
00000000002008f4	cbnz	w8, 0x200880
00000000002008f8	ldr	x8, [x0]
00000000002008fc	ldr	x8, [x8, #0xb0]
0000000000200900	blr	x8
0000000000200904	b	0x200880
0000000000200908	ldr	x1, [sp, #0x30]
000000000020090c	add	x0, sp, #0x28
0000000000200910	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000200914	ldr	x8, [x19, #0x70]
0000000000200918	add	x0, x8, #0xc8
000000000020091c	str	x19, [sp, #0x8]
0000000000200920	add	x1, sp, #0x8
0000000000200924	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000200928	ldr	x20, [x19, #0x70]
000000000020092c	add	x8, x20, #0xd0
0000000000200930	cmp	x8, x0
0000000000200934	b.eq	0x200944
0000000000200938	ldr	x0, [x20, #0x8]
000000000020093c	bl	__ZN12DocumentBase21NeedToValidateObjectsEv
0000000000200940	ldr	x20, [x19, #0x70]
0000000000200944	ldr	x21, [x20, #0x1e0]
0000000000200948	ldr	x8, [x20, #0x1e8]
000000000020094c	cmp	x21, x8
0000000000200950	b.eq	0x2009a0
0000000000200954	ldr	x0, [x21]
0000000000200958	ldp	x9, x8, [x0, #0x100]
000000000020095c	cmp	x9, x8
0000000000200960	b.eq	0x200980
0000000000200964	ldr	x10, [x9]
0000000000200968	cmp	x10, x19
000000000020096c	b.eq	0x200980
0000000000200970	add	x9, x9, #0x8
0000000000200974	cmp	x9, x8
0000000000200978	b.ne	0x200964
000000000020097c	mov	x9, x8
0000000000200980	cmp	x9, x8
0000000000200984	b.eq	0x200998
0000000000200988	ldr	x8, [x0]
000000000020098c	ldr	x8, [x8, #0xb0]
0000000000200990	blr	x8
0000000000200994	ldr	x20, [x19, #0x70]
0000000000200998	add	x21, x21, #0x8
000000000020099c	b	0x200948
00000000002009a0	ldr	x21, [x20, #0x1f8]
00000000002009a4	ldr	x8, [x20, #0x200]
00000000002009a8	cmp	x21, x8
00000000002009ac	b.eq	0x2009fc
00000000002009b0	ldr	x0, [x21]
00000000002009b4	ldp	x9, x8, [x0, #0x100]
00000000002009b8	cmp	x9, x8
00000000002009bc	b.eq	0x2009dc
00000000002009c0	ldr	x10, [x9]
00000000002009c4	cmp	x10, x19
00000000002009c8	b.eq	0x2009dc
00000000002009cc	add	x9, x9, #0x8
00000000002009d0	cmp	x9, x8
00000000002009d4	b.ne	0x2009c0
00000000002009d8	mov	x9, x8
00000000002009dc	cmp	x9, x8
00000000002009e0	b.eq	0x2009f4
00000000002009e4	ldr	x8, [x0]
00000000002009e8	ldr	x8, [x8, #0xb0]
00000000002009ec	blr	x8
00000000002009f0	ldr	x20, [x19, #0x70]
00000000002009f4	add	x21, x21, #0x8
00000000002009f8	b	0x2009a4
00000000002009fc	adrp	x1, 1171 ; 0x693000
0000000000200a00	add	x1, x1, #0x818
0000000000200a04	adrp	x2, 1176 ; 0x698000
0000000000200a08	add	x2, x2, #0x4b0
0000000000200a0c	mov	x0, x19
0000000000200a10	mov	x3, #0x0
0000000000200a14	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000200a18	cbz	x0, 0x200a60
0000000000200a1c	ldr	x0, [x19, #0x30]
0000000000200a20	cbz	x0, 0x200a30
0000000000200a24	ldr	x8, [x0]
0000000000200a28	ldr	x8, [x8, #0xb0]
0000000000200a2c	blr	x8
0000000000200a30	ldr	x8, [x19, #0x18]
0000000000200a34	cbnz	x8, 0x200a40
0000000000200a38	ldrb	w8, [x19, #0x20]
0000000000200a3c	cbz	w8, 0x200a4c
0000000000200a40	ldr	x8, [x19, #0x70]
0000000000200a44	add	x0, x8, #0x2b8
0000000000200a48	bl	__ZNK13CdLassoedOnly19InvalidateLassoRectEv
0000000000200a4c	ldp	x29, x30, [sp, #0x60]
0000000000200a50	ldp	x20, x19, [sp, #0x50]
0000000000200a54	ldp	x22, x21, [sp, #0x40]
0000000000200a58	add	sp, sp, #0x70
0000000000200a5c	ret
0000000000200a60	ldr	x21, [x20, #0x50]
0000000000200a64	ldr	x8, [x20, #0x58]
0000000000200a68	cmp	x21, x8
0000000000200a6c	b.eq	0x200a1c
0000000000200a70	ldr	x8, [x21]
0000000000200a74	ldrb	w9, [x8, #0x38]
0000000000200a78	cbnz	w9, 0x200acc
0000000000200a7c	ldr	w1, [x8, #0x220]
0000000000200a80	cmn	w1, #0x1
0000000000200a84	b.ne	0x200a94
0000000000200a88	ldr	w8, [x8, #0x224]
0000000000200a8c	cmn	w8, #0x1
0000000000200a90	b.eq	0x200acc
0000000000200a94	mov	x0, x20
0000000000200a98	bl	__ZN4Page13GetObjectByIDEi
0000000000200a9c	mov	x20, x0
0000000000200aa0	ldr	x0, [x19, #0x70]
0000000000200aa4	ldr	x8, [x21]
0000000000200aa8	ldr	w1, [x8, #0x224]
0000000000200aac	bl	__ZN4Page13GetObjectByIDEi
0000000000200ab0	cmp	x20, x19
0000000000200ab4	ccmp	x0, x19, #0x4, ne
0000000000200ab8	b.ne	0x200acc
0000000000200abc	ldr	x0, [x21]
0000000000200ac0	ldr	x8, [x0]
0000000000200ac4	ldr	x8, [x8, #0xb0]
0000000000200ac8	blr	x8
0000000000200acc	add	x21, x21, #0x8
0000000000200ad0	ldr	x20, [x19, #0x70]
0000000000200ad4	b	0x200a64
0000000000200ad8	b	0x200adc
0000000000200adc	mov	x19, x0
0000000000200ae0	ldr	x1, [sp, #0x30]
0000000000200ae4	add	x0, sp, #0x28
0000000000200ae8	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000200aec	mov	x0, x19
0000000000200af0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::SetDrawSetting(CDXDatumID, CDVariant const&)`

- **符号原名**：`__ZN8CDObject14SetDrawSettingE10CDXDatumIDRK9CDVariant`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：158 行

```asm
0000000000201e30	sub	sp, sp, #0x60
0000000000201e34	stp	x24, x23, [sp, #0x20]
0000000000201e38	stp	x22, x21, [sp, #0x30]
0000000000201e3c	stp	x20, x19, [sp, #0x40]
0000000000201e40	stp	x29, x30, [sp, #0x50]
0000000000201e44	add	x29, sp, #0x50
0000000000201e48	mov	x20, x2
0000000000201e4c	mov	x21, x1
0000000000201e50	mov	x19, x0
0000000000201e54	str	w1, [sp, #0xc]
0000000000201e58	ldr	x8, [x0]
0000000000201e5c	ldr	x8, [x8, #0x60]
0000000000201e60	blr	x8
0000000000201e64	cbz	w0, 0x20203c
0000000000201e68	ldr	x8, [x19, #0x70]
0000000000201e6c	ldr	x0, [x8, #0x8]
0000000000201e70	mov	x1, x21
0000000000201e74	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
0000000000201e78	mov	x1, x20
0000000000201e7c	bl	__ZNK9CDVarianteqERKS_
0000000000201e80	mov	x8, x19
0000000000201e84	cbz	w0, 0x201ee4
0000000000201e88	ldr	x10, [x8, #0xa0]!
0000000000201e8c	cbz	x10, 0x201ec4
0000000000201e90	mov	x9, x8
0000000000201e94	ldr	w11, [x10, #0x20]
0000000000201e98	add	x12, x10, #0x8
0000000000201e9c	cmp	w11, w21
0000000000201ea0	csel	x11, x12, x10, lt
0000000000201ea4	csel	x9, x9, x10, lt
0000000000201ea8	ldr	x10, [x11]
0000000000201eac	cbnz	x10, 0x201e94
0000000000201eb0	cmp	x9, x8
0000000000201eb4	b.eq	0x201ec4
0000000000201eb8	ldr	w10, [x9, #0x20]
0000000000201ebc	cmp	w10, w21
0000000000201ec0	b.le	0x201ec8
0000000000201ec4	mov	x9, x8
0000000000201ec8	mov	w10, #0x0
0000000000201ecc	cmp	x9, x8
0000000000201ed0	cset	w24, ne
0000000000201ed4	tbnz	w24, #0x0, 0x201edc
0000000000201ed8	cbz	w10, 0x20203c
0000000000201edc	ldr	w21, [sp, #0xc]
0000000000201ee0	b	0x201f28
0000000000201ee4	ldr	x9, [x8, #0xa0]!
0000000000201ee8	cbz	x9, 0x201f24
0000000000201eec	sub	x0, x8, #0x8
0000000000201ef0	mov	x10, x8
0000000000201ef4	ldr	w11, [x9, #0x20]
0000000000201ef8	add	x12, x9, #0x8
0000000000201efc	cmp	w11, w21
0000000000201f00	csel	x11, x12, x9, lt
0000000000201f04	csel	x10, x10, x9, lt
0000000000201f08	ldr	x9, [x11]
0000000000201f0c	cbnz	x9, 0x201ef4
0000000000201f10	cmp	x10, x8
0000000000201f14	b.eq	0x201f24
0000000000201f18	ldr	w8, [x10, #0x20]
0000000000201f1c	cmp	w8, w21
0000000000201f20	b.le	0x202054
0000000000201f24	mov	w24, #0x0
0000000000201f28	cmp	w21, #0x301
0000000000201f2c	b.ne	0x201f48
0000000000201f30	mov	w0, #0x30
0000000000201f34	bl	0x5759bc ; symbol stub for: __Znwm
0000000000201f38	mov	x22, x0
0000000000201f3c	mov	x1, x19
0000000000201f40	bl	__ZN15UndoColorObjectC1EP8CDObject
0000000000201f44	b	0x201f74
0000000000201f48	mov	w8, #0xe1
0000000000201f4c	mov	w9, #0x123
0000000000201f50	cmp	w21, #0x308
0000000000201f54	csel	w23, w9, w8, eq
0000000000201f58	mov	w0, #0x70
0000000000201f5c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000201f60	mov	x22, x0
0000000000201f64	mov	x1, x19
0000000000201f68	mov	x2, x21
0000000000201f6c	mov	x3, x23
0000000000201f70	bl	__ZN18UndoSetDrawSettingC2EP8CDObject10CDXDatumIDi
0000000000201f74	mov	x21, x19
0000000000201f78	ldr	x8, [x21], #0x98
0000000000201f7c	ldr	x8, [x8, #0x1c8]
0000000000201f80	mov	x0, x19
0000000000201f84	mov	x1, x22
0000000000201f88	mov	w2, #0x0
0000000000201f8c	blr	x8
0000000000201f90	cbz	w24, 0x201ffc
0000000000201f94	mov	x8, x19
0000000000201f98	ldr	x10, [x8, #0xa0]!
0000000000201f9c	cbz	x10, 0x201fd8
0000000000201fa0	ldr	w9, [sp, #0xc]
0000000000201fa4	mov	x20, x8
0000000000201fa8	ldr	w11, [x10, #0x20]
0000000000201fac	add	x12, x10, #0x8
0000000000201fb0	cmp	w11, w9
0000000000201fb4	csel	x11, x12, x10, lt
0000000000201fb8	csel	x20, x20, x10, lt
0000000000201fbc	ldr	x10, [x11]
0000000000201fc0	cbnz	x10, 0x201fa8
0000000000201fc4	cmp	x20, x8
0000000000201fc8	b.eq	0x201fd8
0000000000201fcc	ldr	w10, [x20, #0x20]
0000000000201fd0	cmp	w9, w10
0000000000201fd4	b.ge	0x201fdc
0000000000201fd8	mov	x20, x8
0000000000201fdc	mov	x0, x21
0000000000201fe0	mov	x1, x20
0000000000201fe4	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE21__remove_node_pointerEPNS_11__tree_nodeIS4_PvEE
0000000000201fe8	add	x0, x20, #0x28
0000000000201fec	bl	__ZN9CDVariantD1Ev
0000000000201ff0	mov	x0, x20
0000000000201ff4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000201ff8	b	0x20202c
0000000000201ffc	add	x8, sp, #0xc
0000000000202000	str	x8, [sp, #0x18]
0000000000202004	adrp	x2, 1144 ; 0x67a000
0000000000202008	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020200c	add	x1, sp, #0xc
0000000000202010	add	x3, sp, #0x18
0000000000202014	add	x4, sp, #0x10
0000000000202018	mov	x0, x21
000000000020201c	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000202020	add	x0, x0, #0x28
0000000000202024	mov	x1, x20
0000000000202028	bl	__ZN9CDVariantaSERKS_
000000000020202c	ldr	x8, [x19]
0000000000202030	ldr	x8, [x8, #0xb0]
0000000000202034	mov	x0, x19
0000000000202038	blr	x8
000000000020203c	ldp	x29, x30, [sp, #0x50]
0000000000202040	ldp	x20, x19, [sp, #0x40]
0000000000202044	ldp	x22, x21, [sp, #0x30]
0000000000202048	ldp	x24, x23, [sp, #0x20]
000000000020204c	add	sp, sp, #0x60
0000000000202050	ret
0000000000202054	add	x8, sp, #0xc
0000000000202058	str	x8, [sp, #0x18]
000000000020205c	adrp	x2, 1144 ; 0x67a000
0000000000202060	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000202064	add	x1, sp, #0xc
0000000000202068	add	x3, sp, #0x18
000000000020206c	add	x4, sp, #0x10
0000000000202070	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000202074	add	x0, x0, #0x28
0000000000202078	mov	x1, x20
000000000020207c	bl	__ZNK9CDVarianteqERKS_
0000000000202080	mov	w24, #0x0
0000000000202084	eor	w10, w0, #0x1
0000000000202088	tbz	w24, #0x0, 0x201ed8
000000000020208c	b	0x201edc
0000000000202090	b	0x202094
0000000000202094	mov	x19, x0
0000000000202098	mov	x0, x22
000000000020209c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002020a0	mov	x0, x19
00000000002020a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::ScaleObjectSettings(double)`

- **符号原名**：`__ZN8CDObject19ScaleObjectSettingsEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：158 行

```asm
0000000000203a40	sub	sp, sp, #0x80
0000000000203a44	stp	d9, d8, [sp, #0x50]
0000000000203a48	stp	x20, x19, [sp, #0x60]
0000000000203a4c	stp	x29, x30, [sp, #0x70]
0000000000203a50	add	x29, sp, #0x70
0000000000203a54	fmov	d8, d0
0000000000203a58	mov	x19, x0
0000000000203a5c	mov	w0, #0x38
0000000000203a60	bl	0x5759bc ; symbol stub for: __Znwm
0000000000203a64	mov	x20, x0
0000000000203a68	add	x2, x19, #0x98
0000000000203a6c	mov	x1, x19
0000000000203a70	bl	__ZN22UndoChangeDrawSettingsC2EP8CDObjectRKNSt3__13mapI10CDXDatumID9CDVariantNS2_4lessIS4_EENS2_9allocatorINS2_4pairIKS4_S5_EEEEEE
0000000000203a74	ldr	x8, [x19]
0000000000203a78	ldr	x8, [x8, #0x1c8]
0000000000203a7c	mov	x0, x19
0000000000203a80	mov	x1, x20
0000000000203a84	mov	w2, #0x1
0000000000203a88	blr	x8
0000000000203a8c	ldr	x8, [x19]
0000000000203a90	ldr	x8, [x8, #0x50]
0000000000203a94	mov	x0, x19
0000000000203a98	mov	w1, #0x81d
0000000000203a9c	blr	x8
0000000000203aa0	bl	__ZNK9CDVariant8AsDoubleEv
0000000000203aa4	fmul	d0, d0, d8
0000000000203aa8	add	x0, sp, #0x8
0000000000203aac	bl	__ZN9CDVariantC1Ed
0000000000203ab0	ldr	x8, [x19]
0000000000203ab4	ldr	x8, [x8, #0x58]
0000000000203ab8	add	x2, sp, #0x8
0000000000203abc	mov	x0, x19
0000000000203ac0	mov	w1, #0x81d
0000000000203ac4	blr	x8
0000000000203ac8	add	x0, sp, #0x8
0000000000203acc	bl	__ZN9CDVariantD1Ev
0000000000203ad0	ldr	x8, [x19]
0000000000203ad4	ldr	x8, [x8, #0x50]
0000000000203ad8	mov	x0, x19
0000000000203adc	mov	w1, #0x81c
0000000000203ae0	blr	x8
0000000000203ae4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000203ae8	fmul	d0, d0, d8
0000000000203aec	add	x0, sp, #0x8
0000000000203af0	bl	__ZN9CDVariantC1Ed
0000000000203af4	ldr	x8, [x19]
0000000000203af8	ldr	x8, [x8, #0x58]
0000000000203afc	add	x2, sp, #0x8
0000000000203b00	mov	x0, x19
0000000000203b04	mov	w1, #0x81c
0000000000203b08	blr	x8
0000000000203b0c	add	x0, sp, #0x8
0000000000203b10	bl	__ZN9CDVariantD1Ev
0000000000203b14	ldr	x8, [x19]
0000000000203b18	ldr	x8, [x8, #0x50]
0000000000203b1c	mov	x0, x19
0000000000203b20	mov	w1, #0x805
0000000000203b24	blr	x8
0000000000203b28	bl	__ZNK9CDVariant8AsDoubleEv
0000000000203b2c	fmul	d0, d0, d8
0000000000203b30	add	x0, sp, #0x8
0000000000203b34	bl	__ZN9CDVariantC1Ed
0000000000203b38	ldr	x8, [x19]
0000000000203b3c	ldr	x8, [x8, #0x58]
0000000000203b40	add	x2, sp, #0x8
0000000000203b44	mov	x0, x19
0000000000203b48	mov	w1, #0x805
0000000000203b4c	blr	x8
0000000000203b50	add	x0, sp, #0x8
0000000000203b54	bl	__ZN9CDVariantD1Ev
0000000000203b58	ldr	x8, [x19]
0000000000203b5c	ldr	x8, [x8, #0x50]
0000000000203b60	mov	x0, x19
0000000000203b64	mov	w1, #0x806
0000000000203b68	blr	x8
0000000000203b6c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000203b70	fmul	d0, d0, d8
0000000000203b74	add	x0, sp, #0x8
0000000000203b78	bl	__ZN9CDVariantC1Ed
0000000000203b7c	ldr	x8, [x19]
0000000000203b80	ldr	x8, [x8, #0x58]
0000000000203b84	add	x2, sp, #0x8
0000000000203b88	mov	x0, x19
0000000000203b8c	mov	w1, #0x806
0000000000203b90	blr	x8
0000000000203b94	add	x0, sp, #0x8
0000000000203b98	bl	__ZN9CDVariantD1Ev
0000000000203b9c	ldr	x8, [x19]
0000000000203ba0	ldr	x8, [x8, #0x50]
0000000000203ba4	mov	x0, x19
0000000000203ba8	mov	w1, #0x807
0000000000203bac	blr	x8
0000000000203bb0	bl	__ZNK9CDVariant8AsDoubleEv
0000000000203bb4	fmul	d0, d0, d8
0000000000203bb8	add	x0, sp, #0x8
0000000000203bbc	bl	__ZN9CDVariantC1Ed
0000000000203bc0	ldr	x8, [x19]
0000000000203bc4	ldr	x8, [x8, #0x58]
0000000000203bc8	add	x2, sp, #0x8
0000000000203bcc	mov	x0, x19
0000000000203bd0	mov	w1, #0x807
0000000000203bd4	blr	x8
0000000000203bd8	add	x0, sp, #0x8
0000000000203bdc	bl	__ZN9CDVariantD1Ev
0000000000203be0	ldr	x8, [x19]
0000000000203be4	ldr	x8, [x8, #0x50]
0000000000203be8	mov	x0, x19
0000000000203bec	mov	w1, #0x808
0000000000203bf0	blr	x8
0000000000203bf4	bl	__ZNK9CDVariant8AsDoubleEv
0000000000203bf8	fmul	d0, d0, d8
0000000000203bfc	add	x0, sp, #0x8
0000000000203c00	bl	__ZN9CDVariantC1Ed
0000000000203c04	ldr	x8, [x19]
0000000000203c08	ldr	x8, [x8, #0x58]
0000000000203c0c	add	x2, sp, #0x8
0000000000203c10	mov	x0, x19
0000000000203c14	mov	w1, #0x808
0000000000203c18	blr	x8
0000000000203c1c	add	x0, sp, #0x8
0000000000203c20	bl	__ZN9CDVariantD1Ev
0000000000203c24	ldr	x8, [x19]
0000000000203c28	ldr	x8, [x8, #0x50]
0000000000203c2c	mov	x0, x19
0000000000203c30	mov	w1, #0x809
0000000000203c34	blr	x8
0000000000203c38	bl	__ZNK9CDVariant8AsDoubleEv
0000000000203c3c	fmul	d0, d0, d8
0000000000203c40	add	x0, sp, #0x8
0000000000203c44	bl	__ZN9CDVariantC1Ed
0000000000203c48	ldr	x8, [x19]
0000000000203c4c	ldr	x8, [x8, #0x58]
0000000000203c50	add	x2, sp, #0x8
0000000000203c54	mov	x0, x19
0000000000203c58	mov	w1, #0x809
0000000000203c5c	blr	x8
0000000000203c60	add	x0, sp, #0x8
0000000000203c64	bl	__ZN9CDVariantD1Ev
0000000000203c68	ldp	x29, x30, [sp, #0x70]
0000000000203c6c	ldp	x20, x19, [sp, #0x60]
0000000000203c70	ldp	d9, d8, [sp, #0x50]
0000000000203c74	add	sp, sp, #0x80
0000000000203c78	ret
0000000000203c7c	b	0x203c94
0000000000203c80	b	0x203c94
0000000000203c84	b	0x203c94
0000000000203c88	b	0x203c94
0000000000203c8c	b	0x203c94
0000000000203c90	b	0x203c94
0000000000203c94	mov	x19, x0
0000000000203c98	add	x0, sp, #0x8
0000000000203c9c	bl	__ZN9CDVariantD1Ev
0000000000203ca0	mov	x0, x19
0000000000203ca4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000203ca8	mov	x19, x0
0000000000203cac	mov	x0, x20
0000000000203cb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000203cb4	b	0x203ca0
```

### `CDObject::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK8CDObject16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：148 行

```asm
0000000000204e80	sub	sp, sp, #0x100
0000000000204e84	stp	d9, d8, [sp, #0xc0]
0000000000204e88	stp	x22, x21, [sp, #0xd0]
0000000000204e8c	stp	x20, x19, [sp, #0xe0]
0000000000204e90	stp	x29, x30, [sp, #0xf0]
0000000000204e94	add	x29, sp, #0xf0
0000000000204e98	mov	x20, x1
0000000000204e9c	mov	x19, x0
0000000000204ea0	ldr	x8, [x0]
0000000000204ea4	ldr	x9, [x8, #0x1f0]
0000000000204ea8	add	x8, sp, #0x40
0000000000204eac	blr	x9
0000000000204eb0	ldr	x21, [x19, #0x78]
0000000000204eb4	bl	__Z14GetLassoMarginv
0000000000204eb8	scvtf	d0, w0
0000000000204ebc	ldr	d1, [x21, #0x8]
0000000000204ec0	fmul	d0, d1, d0
0000000000204ec4	dup.2d	v0, v0[0]
0000000000204ec8	ldp	q1, q2, [sp, #0x40]
0000000000204ecc	fsub.2d	v1, v1, v0
0000000000204ed0	fadd.2d	v0, v0, v2
0000000000204ed4	stp	q1, q0, [x29, #-0x50]
0000000000204ed8	ldr	x1, [x19, #0x78]
0000000000204edc	sub	x0, x29, #0x50
0000000000204ee0	bl	__Z23EnforceMinimumLassoSizeRN2cs12RectTemplateIdEEPK8DocScale
0000000000204ee4	ldr	x1, [x19, #0x70]
0000000000204ee8	add	x0, sp, #0x40
0000000000204eec	mov	x2, x20
0000000000204ef0	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
0000000000204ef4	ldr	x8, [x19]
0000000000204ef8	ldr	x8, [x8, #0x138]
0000000000204efc	mov	x0, x19
0000000000204f00	blr	x8
0000000000204f04	cbz	w0, 0x204f94
0000000000204f08	ldur	q0, [x29, #-0x50]
0000000000204f0c	ext.16b	v0, v0, v0, #0x8
0000000000204f10	str	q0, [sp, #0x20]
0000000000204f14	str	xzr, [sp, #0x30]
0000000000204f18	mov	x8, sp
0000000000204f1c	add	x0, sp, #0x40
0000000000204f20	add	x1, sp, #0x20
0000000000204f24	movi	d0, #0000000000000000
0000000000204f28	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
0000000000204f2c	ldur	d0, [x29, #-0x38]
0000000000204f30	ldur	d1, [x29, #-0x50]
0000000000204f34	stp	d0, d1, [sp, #0x20]
0000000000204f38	str	xzr, [sp, #0x30]
0000000000204f3c	mov	x8, sp
0000000000204f40	add	x0, sp, #0x40
0000000000204f44	add	x1, sp, #0x20
0000000000204f48	movi	d0, #0000000000000000
0000000000204f4c	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
0000000000204f50	ldur	q0, [x29, #-0x48]
0000000000204f54	str	q0, [sp, #0x20]
0000000000204f58	str	xzr, [sp, #0x30]
0000000000204f5c	mov	x8, sp
0000000000204f60	add	x0, sp, #0x40
0000000000204f64	add	x1, sp, #0x20
0000000000204f68	movi	d0, #0000000000000000
0000000000204f6c	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
0000000000204f70	ldur	q0, [x29, #-0x40]
0000000000204f74	ext.16b	v0, v0, v0, #0x8
0000000000204f78	str	q0, [sp, #0x20]
0000000000204f7c	str	xzr, [sp, #0x30]
0000000000204f80	mov	x8, sp
0000000000204f84	add	x0, sp, #0x40
0000000000204f88	add	x1, sp, #0x20
0000000000204f8c	movi	d0, #0000000000000000
0000000000204f90	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
0000000000204f94	ldr	x8, [x19]
0000000000204f98	ldr	x8, [x8, #0x140]
0000000000204f9c	mov	x0, x19
0000000000204fa0	blr	x8
0000000000204fa4	cbz	w0, 0x205060
0000000000204fa8	ldur	d0, [x29, #-0x38]
0000000000204fac	ldp	d2, d1, [x29, #-0x50]
0000000000204fb0	fadd	d0, d1, d0
0000000000204fb4	fmov	d8, #0.50000000
0000000000204fb8	fmul	d0, d0, d8
0000000000204fbc	stp	d0, d2, [sp, #0x20]
0000000000204fc0	str	xzr, [sp, #0x30]
0000000000204fc4	mov	x8, sp
0000000000204fc8	add	x0, sp, #0x40
0000000000204fcc	add	x1, sp, #0x20
0000000000204fd0	movi	d0, #0000000000000000
0000000000204fd4	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
0000000000204fd8	ldp	d2, d0, [x29, #-0x40]
0000000000204fdc	ldur	d1, [x29, #-0x48]
0000000000204fe0	fadd	d0, d1, d0
0000000000204fe4	fmul	d0, d0, d8
0000000000204fe8	stp	d0, d2, [sp, #0x20]
0000000000204fec	str	xzr, [sp, #0x30]
0000000000204ff0	mov	x8, sp
0000000000204ff4	add	x0, sp, #0x40
0000000000204ff8	add	x1, sp, #0x20
0000000000204ffc	movi	d0, #0000000000000000
0000000000205000	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
0000000000205004	ldp	d1, d0, [x29, #-0x50]
0000000000205008	ldur	d2, [x29, #-0x40]
000000000020500c	fadd	d1, d1, d2
0000000000205010	fmov	d8, #0.50000000
0000000000205014	fmul	d1, d1, d8
0000000000205018	stp	d0, d1, [sp, #0x20]
000000000020501c	str	xzr, [sp, #0x30]
0000000000205020	mov	x8, sp
0000000000205024	add	x0, sp, #0x40
0000000000205028	add	x1, sp, #0x20
000000000020502c	movi	d0, #0000000000000000
0000000000205030	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
0000000000205034	ldp	d2, d0, [x29, #-0x40]
0000000000205038	ldur	d1, [x29, #-0x50]
000000000020503c	fadd	d1, d1, d2
0000000000205040	fmul	d1, d1, d8
0000000000205044	stp	d0, d1, [sp, #0x20]
0000000000205048	str	xzr, [sp, #0x30]
000000000020504c	mov	x8, sp
0000000000205050	add	x0, sp, #0x40
0000000000205054	add	x1, sp, #0x20
0000000000205058	movi	d0, #0000000000000000
000000000020505c	bl	__ZNK17ObjectHighlighter13DrawOneHitBoxERKN2cs15PointTemplate3DIdEEd
0000000000205060	ldur	q0, [x29, #-0x50]
0000000000205064	fmov.2d	v1, #1.00000000
0000000000205068	fadd.2d	v0, v0, v1
000000000020506c	stur	q0, [x29, #-0x50]
0000000000205070	add	x0, sp, #0x40
0000000000205074	sub	x1, x29, #0x50
0000000000205078	bl	__ZNK17HitBoxHighlighter5FrameERKN2cs12RectTemplateIdEE
000000000020507c	add	x0, sp, #0x40
0000000000205080	bl	__ZN16LassoHighlighterD1Ev
0000000000205084	ldp	x29, x30, [sp, #0xf0]
0000000000205088	ldp	x20, x19, [sp, #0xe0]
000000000020508c	ldp	x22, x21, [sp, #0xd0]
0000000000205090	ldp	d9, d8, [sp, #0xc0]
0000000000205094	add	sp, sp, #0x100
0000000000205098	ret
000000000020509c	b	0x2050bc
00000000002050a0	b	0x2050bc
00000000002050a4	b	0x2050bc
00000000002050a8	b	0x2050bc
00000000002050ac	b	0x2050bc
00000000002050b0	b	0x2050bc
00000000002050b4	b	0x2050bc
00000000002050b8	b	0x2050bc
00000000002050bc	mov	x19, x0
00000000002050c0	add	x0, sp, #0x40
00000000002050c4	bl	__ZN16LassoHighlighterD1Ev
00000000002050c8	mov	x0, x19
00000000002050cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::DrawNonGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK8CDObject14DrawNonGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：142 行

```asm
0000000000204c48	sub	sp, sp, #0x80
0000000000204c4c	stp	x28, x27, [sp, #0x20]
0000000000204c50	stp	x26, x25, [sp, #0x30]
0000000000204c54	stp	x24, x23, [sp, #0x40]
0000000000204c58	stp	x22, x21, [sp, #0x50]
0000000000204c5c	stp	x20, x19, [sp, #0x60]
0000000000204c60	stp	x29, x30, [sp, #0x70]
0000000000204c64	add	x29, sp, #0x70
0000000000204c68	ldr	x24, [x0, #0xb0]
0000000000204c6c	add	x22, x0, #0xb8
0000000000204c70	add	x23, sp, #0x8
0000000000204c74	stp	xzr, xzr, [sp, #0x10]
0000000000204c78	add	x21, x23, #0x8
0000000000204c7c	str	x21, [sp, #0x8]
0000000000204c80	cmp	x24, x22
0000000000204c84	b.eq	0x204e38
0000000000204c88	mov	x19, x1
0000000000204c8c	ldp	x9, x20, [sp, #0x8]
0000000000204c90	mov	x8, x21
0000000000204c94	cmp	x9, x21
0000000000204c98	b.eq	0x204ce4
0000000000204c9c	mov	x10, x20
0000000000204ca0	mov	x9, x21
0000000000204ca4	cbz	x20, 0x204cb8
0000000000204ca8	mov	x8, x10
0000000000204cac	ldr	x10, [x10, #0x8]
0000000000204cb0	cbnz	x10, 0x204ca8
0000000000204cb4	b	0x204ccc
0000000000204cb8	ldr	x8, [x9, #0x10]
0000000000204cbc	ldr	x10, [x8]
0000000000204cc0	cmp	x10, x9
0000000000204cc4	mov	x9, x8
0000000000204cc8	b.eq	0x204cb8
0000000000204ccc	ldr	x9, [x8, #0x20]
0000000000204cd0	ldr	x25, [x24, #0x20]
0000000000204cd4	ldr	x10, [x9, #0xe0]
0000000000204cd8	ldr	x9, [x25, #0xe0]
0000000000204cdc	cmp	x10, x9
0000000000204ce0	b.hs	0x204d0c
0000000000204ce4	add	x9, x8, #0x8
0000000000204ce8	cmp	x20, #0x0
0000000000204cec	csel	x10, x23, x8, eq
0000000000204cf0	csel	x27, x21, x9, eq
0000000000204cf4	ldr	x9, [x10, #0x8]
0000000000204cf8	cbnz	x9, 0x204da0
0000000000204cfc	cmp	x20, #0x0
0000000000204d00	csel	x26, x21, x8, eq
0000000000204d04	ldr	x25, [x24, #0x20]
0000000000204d08	b	0x204d5c
0000000000204d0c	cbz	x20, 0x204d4c
0000000000204d10	mov	x8, x20
0000000000204d14	mov	x26, x8
0000000000204d18	ldr	x8, [x8, #0x20]
0000000000204d1c	ldr	x8, [x8, #0xe0]
0000000000204d20	cmp	x9, x8
0000000000204d24	b.hs	0x204d34
0000000000204d28	ldr	x8, [x26]
0000000000204d2c	cbnz	x8, 0x204d14
0000000000204d30	b	0x204d58
0000000000204d34	cmp	x8, x9
0000000000204d38	b.hs	0x204da0
0000000000204d3c	ldr	x8, [x26, #0x8]
0000000000204d40	cbnz	x8, 0x204d14
0000000000204d44	add	x27, x26, #0x8
0000000000204d48	b	0x204d5c
0000000000204d4c	mov	x27, x21
0000000000204d50	mov	x26, x21
0000000000204d54	b	0x204d5c
0000000000204d58	mov	x27, x26
0000000000204d5c	mov	w0, #0x28
0000000000204d60	bl	0x5759bc ; symbol stub for: __Znwm
0000000000204d64	mov	x1, x0
0000000000204d68	str	x25, [x1, #0x20]
0000000000204d6c	stp	xzr, xzr, [x1]
0000000000204d70	str	x26, [x1, #0x10]
0000000000204d74	str	x1, [x27]
0000000000204d78	ldr	x8, [sp, #0x8]
0000000000204d7c	ldr	x8, [x8]
0000000000204d80	cbz	x8, 0x204d8c
0000000000204d84	str	x8, [sp, #0x8]
0000000000204d88	ldr	x1, [x27]
0000000000204d8c	ldr	x0, [sp, #0x10]
0000000000204d90	bl	__ZNSt3__127__tree_balance_after_insertB8ue170006IPNS_16__tree_node_baseIPvEEEEvT_S5_
0000000000204d94	ldr	x8, [sp, #0x18]
0000000000204d98	add	x8, x8, #0x1
0000000000204d9c	str	x8, [sp, #0x18]
0000000000204da0	ldr	x9, [x24, #0x8]
0000000000204da4	cbz	x9, 0x204db8
0000000000204da8	mov	x8, x9
0000000000204dac	ldr	x9, [x9]
0000000000204db0	cbnz	x9, 0x204da8
0000000000204db4	b	0x204dcc
0000000000204db8	ldr	x8, [x24, #0x10]
0000000000204dbc	ldr	x9, [x8]
0000000000204dc0	cmp	x9, x24
0000000000204dc4	mov	x24, x8
0000000000204dc8	b.ne	0x204db8
0000000000204dcc	mov	x24, x8
0000000000204dd0	cmp	x8, x22
0000000000204dd4	b.ne	0x204c8c
0000000000204dd8	ldr	x20, [sp, #0x8]
0000000000204ddc	cmp	x20, x21
0000000000204de0	b.eq	0x204e38
0000000000204de4	ldr	x0, [x20, #0x20]
0000000000204de8	ldrb	w8, [x0, #0x3c]
0000000000204dec	cbz	w8, 0x204e00
0000000000204df0	ldr	x8, [x0]
0000000000204df4	ldr	x8, [x8, #0x248]
0000000000204df8	mov	x1, x19
0000000000204dfc	blr	x8
0000000000204e00	ldr	x9, [x20, #0x8]
0000000000204e04	cbz	x9, 0x204e18
0000000000204e08	mov	x8, x9
0000000000204e0c	ldr	x9, [x9]
0000000000204e10	cbnz	x9, 0x204e08
0000000000204e14	b	0x204e2c
0000000000204e18	ldr	x8, [x20, #0x10]
0000000000204e1c	ldr	x9, [x8]
0000000000204e20	cmp	x9, x20
0000000000204e24	mov	x20, x8
0000000000204e28	b.ne	0x204e18
0000000000204e2c	mov	x20, x8
0000000000204e30	cmp	x8, x21
0000000000204e34	b.ne	0x204de4
0000000000204e38	ldr	x0, [sp, #0x10]
0000000000204e3c	bl	__ZNSt3__16__treeIP11CDObjectTagZNK8CDObject14DrawNonGraphicER10CwPortBaseE3$_0NS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000204e40	ldp	x29, x30, [sp, #0x70]
0000000000204e44	ldp	x20, x19, [sp, #0x60]
0000000000204e48	ldp	x22, x21, [sp, #0x50]
0000000000204e4c	ldp	x24, x23, [sp, #0x40]
0000000000204e50	ldp	x26, x25, [sp, #0x30]
0000000000204e54	ldp	x28, x27, [sp, #0x20]
0000000000204e58	add	sp, sp, #0x80
0000000000204e5c	ret
0000000000204e60	mov	x19, x0
0000000000204e64	ldr	x0, [sp, #0x10]
0000000000204e68	b	0x204e74
0000000000204e6c	mov	x19, x0
0000000000204e70	mov	x0, x20
0000000000204e74	bl	__ZNSt3__16__treeIP11CDObjectTagZNK8CDObject14DrawNonGraphicER10CwPortBaseE3$_0NS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000204e78	mov	x0, x19
0000000000204e7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::SetColor(CDColor const&)`

- **符号原名**：`__ZN8CDObject8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：119 行

```asm
0000000000200254	sub	sp, sp, #0x80
0000000000200258	stp	x20, x19, [sp, #0x60]
000000000020025c	stp	x29, x30, [sp, #0x70]
0000000000200260	add	x29, sp, #0x70
0000000000200264	mov	x19, x0
0000000000200268	ldr	w8, [x1, #0x8]
000000000020026c	cmp	w8, #0x2
0000000000200270	b.eq	0x2002f4
0000000000200274	cmp	w8, #0x3
0000000000200278	b.ne	0x20035c
000000000020027c	mov	x8, x19
0000000000200280	ldr	x10, [x8, #0xa0]!
0000000000200284	cbz	x10, 0x200408
0000000000200288	mov	x9, x8
000000000020028c	ldr	w11, [x10, #0x20]
0000000000200290	add	x12, x10, #0x8
0000000000200294	cmp	w11, #0x301
0000000000200298	csel	x11, x12, x10, lt
000000000020029c	csel	x9, x9, x10, lt
00000000002002a0	ldr	x10, [x11]
00000000002002a4	cbnz	x10, 0x20028c
00000000002002a8	cmp	x9, x8
00000000002002ac	b.eq	0x200408
00000000002002b0	ldr	w8, [x9, #0x20]
00000000002002b4	cmp	w8, #0x301
00000000002002b8	b.gt	0x200408
00000000002002bc	ldr	x8, [x19, #0x70]
00000000002002c0	ldr	x0, [x8, #0x8]
00000000002002c4	mov	w1, #0x301
00000000002002c8	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
00000000002002cc	mov	x1, x0
00000000002002d0	add	x0, sp, #0x18
00000000002002d4	bl	__ZN9CDVariantC1ERKS_
00000000002002d8	ldr	x8, [x19]
00000000002002dc	ldr	x8, [x8, #0x58]
00000000002002e0	add	x2, sp, #0x18
00000000002002e4	mov	x0, x19
00000000002002e8	mov	w1, #0x301
00000000002002ec	blr	x8
00000000002002f0	b	0x2003a8
00000000002002f4	ldr	x8, [x19, #0x70]
00000000002002f8	ldr	x0, [x8, #0x8]
00000000002002fc	mov	w1, #0x302
0000000000200300	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
0000000000200304	mov	x20, x0
0000000000200308	ldr	x8, [x19]
000000000020030c	ldr	x8, [x8, #0x50]
0000000000200310	mov	x0, x19
0000000000200314	mov	w1, #0x301
0000000000200318	blr	x8
000000000020031c	add	x8, sp, #0x18
0000000000200320	bl	__ZNK9CDVariant7AsColorEv
0000000000200324	add	x8, sp, #0x8
0000000000200328	mov	x0, x20
000000000020032c	bl	__ZNK9CDVariant7AsColorEv
0000000000200330	add	x0, sp, #0x18
0000000000200334	add	x1, sp, #0x8
0000000000200338	bl	__ZNK7CDColorneERKS_
000000000020033c	tbz	w0, #0x0, 0x200408
0000000000200340	ldr	x8, [x19]
0000000000200344	ldr	x8, [x8, #0x58]
0000000000200348	mov	x0, x19
000000000020034c	mov	w1, #0x301
0000000000200350	mov	x2, x20
0000000000200354	blr	x8
0000000000200358	b	0x2003b0
000000000020035c	mov	x20, x1
0000000000200360	ldr	x8, [x19]
0000000000200364	ldr	x9, [x8, #0x308]
0000000000200368	add	x8, sp, #0x8
000000000020036c	mov	x0, x19
0000000000200370	blr	x9
0000000000200374	add	x0, sp, #0x8
0000000000200378	mov	x1, x20
000000000020037c	bl	__ZNK7CDColorneERKS_
0000000000200380	cbz	w0, 0x200408
0000000000200384	add	x0, sp, #0x18
0000000000200388	mov	x1, x20
000000000020038c	bl	__ZN9CDVariantC1ERK7CDColor
0000000000200390	ldr	x8, [x19]
0000000000200394	ldr	x8, [x8, #0x58]
0000000000200398	add	x2, sp, #0x18
000000000020039c	mov	x0, x19
00000000002003a0	mov	w1, #0x301
00000000002003a4	blr	x8
00000000002003a8	add	x0, sp, #0x18
00000000002003ac	bl	__ZN9CDVariantD1Ev
00000000002003b0	ldr	x8, [x19, #0x70]
00000000002003b4	add	x0, x8, #0xc8
00000000002003b8	str	x19, [sp, #0x18]
00000000002003bc	add	x1, sp, #0x18
00000000002003c0	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002003c4	ldr	x8, [x19, #0x70]
00000000002003c8	add	x8, x8, #0xd0
00000000002003cc	cmp	x8, x0
00000000002003d0	b.eq	0x200408
00000000002003d4	ldr	x8, [x19]
00000000002003d8	ldr	x8, [x8, #0x1c0]
00000000002003dc	mov	x0, x19
00000000002003e0	blr	x8
00000000002003e4	ldr	x8, [x19, #0x70]
00000000002003e8	add	x0, x8, #0x518
00000000002003ec	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
00000000002003f0	ldr	x8, [x19, #0x70]
00000000002003f4	add	x0, x8, #0x2b8
00000000002003f8	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
00000000002003fc	ldr	x8, [x19, #0x70]
0000000000200400	add	x0, x8, #0x760
0000000000200404	bl	__ZNK13CdStatusStyle10InvalidateEv
0000000000200408	ldp	x29, x30, [sp, #0x70]
000000000020040c	ldp	x20, x19, [sp, #0x60]
0000000000200410	add	sp, sp, #0x80
0000000000200414	ret
0000000000200418	b	0x20041c
000000000020041c	mov	x19, x0
0000000000200420	add	x0, sp, #0x18
0000000000200424	bl	__ZN9CDVariantD1Ev
0000000000200428	mov	x0, x19
000000000020042c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::GetTagRect(double, cs::RectTemplate<double> const&, double) const`

- **符号原名**：`__ZNK8CDObject10GetTagRectEdRKN2cs12RectTemplateIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000002041e4	sub	sp, sp, #0xa0
00000000002041e8	stp	d15, d14, [sp, #0x30]
00000000002041ec	stp	d13, d12, [sp, #0x40]
00000000002041f0	stp	d11, d10, [sp, #0x50]
00000000002041f4	stp	d9, d8, [sp, #0x60]
00000000002041f8	stp	x22, x21, [sp, #0x70]
00000000002041fc	stp	x20, x19, [sp, #0x80]
0000000000204200	stp	x29, x30, [sp, #0x90]
0000000000204204	add	x29, sp, #0x90
0000000000204208	fmov	d9, d1
000000000020420c	mov	x20, x1
0000000000204210	str	d0, [sp]
0000000000204214	mov	x21, x0
0000000000204218	mov	x19, x8
000000000020421c	ldp	d13, d11, [x1]
0000000000204220	ldp	d14, d12, [x1, #0x10]
0000000000204224	ldr	x8, [x0]
0000000000204228	ldr	x8, [x8, #0x50]
000000000020422c	mov	w1, #0x81a
0000000000204230	blr	x8
0000000000204234	bl	__ZNK9CDVariant5AsIntEv
0000000000204238	mov	x22, x0
000000000020423c	ldr	x8, [x21]
0000000000204240	ldr	x8, [x8, #0x50]
0000000000204244	mov	x0, x21
0000000000204248	mov	w1, #0x81c
000000000020424c	blr	x8
0000000000204250	bl	__ZNK9CDVariant8AsDoubleEv
0000000000204254	fmov	d1, #0.75000000
0000000000204258	fmul	d10, d0, d1
000000000020425c	ldr	x8, [x21]
0000000000204260	ldr	x8, [x8, #0x50]
0000000000204264	mov	x0, x21
0000000000204268	mov	w1, #0x81e
000000000020426c	blr	x8
0000000000204270	bl	__ZNK9CDVariant5AsIntEv
0000000000204274	mov	w8, #0x9f
0000000000204278	and	w2, w0, w8
000000000020427c	sxth	w1, w22
0000000000204280	add	x0, sp, #0x18
0000000000204284	fmov	d0, d10
0000000000204288	bl	__ZN4FontC1Esdh
000000000020428c	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
0000000000204290	add	x8, sp, #0x8
0000000000204294	add	x1, sp, #0x18
0000000000204298	bl	__ZN11FontService11GetMeasurerERK4Font
000000000020429c	adrp	x22, 1222 ; 0x6ca000
00000000002042a0	add	x22, x22, #0xb18
00000000002042a4	ldr	d8, [x22]
00000000002042a8	ldr	x0, [sp, #0x8]
00000000002042ac	bl	__ZNK18CwFontMeasurerBase12GetCapHeightEv
00000000002042b0	fmov	d10, d0
00000000002042b4	mov	x0, x21
00000000002042b8	bl	__ZNK8CDObject11GetFragmentEv
00000000002042bc	fmov	d0, #5.00000000
00000000002042c0	fmul	d15, d8, d0
00000000002042c4	fmov	d0, #2.00000000
00000000002042c8	fmadd	d10, d8, d0, d10
00000000002042cc	cbz	x0, 0x2042f8
00000000002042d0	mov	x0, x21
00000000002042d4	bl	__ZNK8CDObject11GetFragmentEv
00000000002042d8	bl	__ZNK10CDFragment18IsFromGuidedStereoEv
00000000002042dc	cbz	w0, 0x2042f8
00000000002042e0	ldr	d8, [x22]
00000000002042e4	ldr	x0, [sp, #0x8]
00000000002042e8	bl	__ZNK18CwFontMeasurerBase12GetCapHeightEv
00000000002042ec	fmov	d10, d0
00000000002042f0	fmov	d0, #3.00000000
00000000002042f4	fmul	d15, d8, d0
00000000002042f8	fadd	d0, d13, d14
00000000002042fc	fmov	d8, #0.50000000
0000000000204300	fmul	d13, d0, d8
0000000000204304	fadd	d0, d11, d12
0000000000204308	fmul	d11, d0, d8
000000000020430c	fmov	d0, d9
0000000000204310	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000204314	ldp	d3, d2, [x20, #0x10]
0000000000204318	ldp	d5, d4, [x20]
000000000020431c	fsub	d2, d2, d4
0000000000204320	ldr	d4, [sp]
0000000000204324	fmul	d4, d4, d8
0000000000204328	fmadd	d2, d2, d8, d4
000000000020432c	fadd	d2, d15, d2
0000000000204330	fmadd	d1, d1, d2, d11
0000000000204334	fsub	d2, d3, d5
0000000000204338	fmul	d3, d10, d8
000000000020433c	fmadd	d2, d2, d8, d3
0000000000204340	fadd	d2, d15, d2
0000000000204344	fmadd	d0, d0, d2, d13
0000000000204348	movi	d2, #0000000000000000
000000000020434c	fadd	d5, d1, d2
0000000000204350	fadd	d2, d0, d2
0000000000204354	fsub	d1, d1, d4
0000000000204358	fsub	d0, d0, d3
000000000020435c	stp	d0, d1, [x19]
0000000000204360	fadd	d0, d4, d5
0000000000204364	fadd	d1, d3, d2
0000000000204368	stp	d1, d0, [x19, #0x10]
000000000020436c	add	x8, sp, #0x8
0000000000204370	add	x0, x8, #0x8
0000000000204374	bl	__ZN5boost6detail12shared_countD2Ev
0000000000204378	ldp	x29, x30, [sp, #0x90]
000000000020437c	ldp	x20, x19, [sp, #0x80]
0000000000204380	ldp	x22, x21, [sp, #0x70]
0000000000204384	ldp	d9, d8, [sp, #0x60]
0000000000204388	ldp	d11, d10, [sp, #0x50]
000000000020438c	ldp	d13, d12, [sp, #0x40]
0000000000204390	ldp	d15, d14, [sp, #0x30]
0000000000204394	add	sp, sp, #0xa0
0000000000204398	ret
000000000020439c	b	0x2043a0
00000000002043a0	mov	x19, x0
00000000002043a4	add	x8, sp, #0x8
00000000002043a8	add	x0, x8, #0x8
00000000002043ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000002043b0	mov	x0, x19
00000000002043b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::GetHighlightRegion(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK8CDObject18GetHighlightRegionERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
00000000002032dc	sub	sp, sp, #0x90
00000000002032e0	stp	d13, d12, [sp, #0x30]
00000000002032e4	stp	d11, d10, [sp, #0x40]
00000000002032e8	stp	d9, d8, [sp, #0x50]
00000000002032ec	stp	x22, x21, [sp, #0x60]
00000000002032f0	stp	x20, x19, [sp, #0x70]
00000000002032f4	stp	x29, x30, [sp, #0x80]
00000000002032f8	add	x29, sp, #0x80
00000000002032fc	mov	x21, x1
0000000000203300	mov	x20, x0
0000000000203304	mov	x19, x8
0000000000203308	ldr	x22, [x0, #0x78]
000000000020330c	adrp	x0, 1042 ; 0x615000
0000000000203310	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
0000000000203314	bl	__Z14GetPrefIntegerPKc
0000000000203318	mov	x1, x0
000000000020331c	mov	x0, x22
0000000000203320	bl	__ZNK8DocScale25ScaledCurToInternDistanceEi
0000000000203324	fmov	d8, d0
0000000000203328	ldp	d12, d11, [x21]
000000000020332c	fsub	d9, d11, d0
0000000000203330	fsub	d10, d12, d0
0000000000203334	stp	xzr, xzr, [sp, #0x18]
0000000000203338	str	xzr, [sp, #0x28]
000000000020333c	stp	d10, d9, [sp]
0000000000203340	str	xzr, [sp, #0x10]
0000000000203344	add	x0, sp, #0x18
0000000000203348	mov	x1, sp
000000000020334c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000203350	fadd	d12, d8, d12
0000000000203354	ldp	x9, x8, [sp, #0x20]
0000000000203358	stp	d12, d9, [sp]
000000000020335c	str	xzr, [sp, #0x10]
0000000000203360	cmp	x9, x8
0000000000203364	b.hs	0x20337c
0000000000203368	stp	d12, d9, [x9]
000000000020336c	str	xzr, [x9, #0x10]
0000000000203370	add	x9, x9, #0x18
0000000000203374	str	x9, [sp, #0x20]
0000000000203378	b	0x20338c
000000000020337c	add	x0, sp, #0x18
0000000000203380	mov	x1, sp
0000000000203384	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000203388	ldp	x9, x8, [sp, #0x20]
000000000020338c	fadd	d8, d8, d11
0000000000203390	stp	d12, d8, [sp]
0000000000203394	str	xzr, [sp, #0x10]
0000000000203398	cmp	x9, x8
000000000020339c	b.hs	0x2033b4
00000000002033a0	stp	d12, d8, [x9]
00000000002033a4	str	xzr, [x9, #0x10]
00000000002033a8	add	x9, x9, #0x18
00000000002033ac	str	x9, [sp, #0x20]
00000000002033b0	b	0x2033c4
00000000002033b4	add	x0, sp, #0x18
00000000002033b8	mov	x1, sp
00000000002033bc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000002033c0	ldp	x9, x8, [sp, #0x20]
00000000002033c4	stp	d10, d8, [sp]
00000000002033c8	str	xzr, [sp, #0x10]
00000000002033cc	cmp	x9, x8
00000000002033d0	b.hs	0x2033e8
00000000002033d4	stp	d10, d8, [x9]
00000000002033d8	str	xzr, [x9, #0x10]
00000000002033dc	add	x9, x9, #0x18
00000000002033e0	str	x9, [sp, #0x20]
00000000002033e4	b	0x2033f8
00000000002033e8	add	x0, sp, #0x18
00000000002033ec	mov	x1, sp
00000000002033f0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000002033f4	ldp	x9, x8, [sp, #0x20]
00000000002033f8	stp	d10, d9, [sp]
00000000002033fc	str	xzr, [sp, #0x10]
0000000000203400	cmp	x9, x8
0000000000203404	b.hs	0x20341c
0000000000203408	stp	d10, d9, [x9]
000000000020340c	str	xzr, [x9, #0x10]
0000000000203410	add	x8, x9, #0x18
0000000000203414	str	x8, [sp, #0x20]
0000000000203418	b	0x203428
000000000020341c	add	x0, sp, #0x18
0000000000203420	mov	x1, sp
0000000000203424	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000203428	ldr	x1, [x20, #0x78]
000000000020342c	add	x2, sp, #0x18
0000000000203430	mov	x0, x19
0000000000203434	bl	__ZN6CwPolyC1EPK8DocScaleRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS3_9allocatorIS7_EEEE
0000000000203438	ldr	x0, [sp, #0x18]
000000000020343c	cbz	x0, 0x203448
0000000000203440	str	x0, [sp, #0x20]
0000000000203444	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000203448	ldp	x29, x30, [sp, #0x80]
000000000020344c	ldp	x20, x19, [sp, #0x70]
0000000000203450	ldp	x22, x21, [sp, #0x60]
0000000000203454	ldp	d9, d8, [sp, #0x50]
0000000000203458	ldp	d11, d10, [sp, #0x40]
000000000020345c	ldp	d13, d12, [sp, #0x30]
0000000000203460	add	sp, sp, #0x90
0000000000203464	ret
0000000000203468	b	0x20347c
000000000020346c	b	0x20347c
0000000000203470	b	0x20347c
0000000000203474	b	0x20347c
0000000000203478	b	0x20347c
000000000020347c	mov	x19, x0
0000000000203480	ldr	x0, [sp, #0x18]
0000000000203484	cbz	x0, 0x203490
0000000000203488	str	x0, [sp, #0x20]
000000000020348c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000203490	mov	x0, x19
0000000000203494	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::ApplySettings(DocSettings const&)`

- **符号原名**：`__ZN8CDObject13ApplySettingsERK11DocSettings`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
0000000000205430	sub	sp, sp, #0xd0
0000000000205434	stp	x24, x23, [sp, #0x90]
0000000000205438	stp	x22, x21, [sp, #0xa0]
000000000020543c	stp	x20, x19, [sp, #0xb0]
0000000000205440	stp	x29, x30, [sp, #0xc0]
0000000000205444	add	x29, sp, #0xc0
0000000000205448	mov	x20, x1
000000000020544c	mov	x19, x0
0000000000205450	mov	x0, x1
0000000000205454	bl	__ZNK11DocSettings14GetAllSettingsEv
0000000000205458	mov	x21, x0
000000000020545c	ldr	x24, [x21], #0x8
0000000000205460	cmp	x24, x21
0000000000205464	b.eq	0x205530
0000000000205468	ldr	w22, [x24, #0x20]
000000000020546c	add	x1, x24, #0x28
0000000000205470	add	x0, sp, #0x48
0000000000205474	bl	__ZN9CDVariantC1ERKS_
0000000000205478	sub	w8, w22, #0x301
000000000020547c	cmp	w8, #0x2
0000000000205480	b.lo	0x2054f0
0000000000205484	and	w8, w22, #0xfffffffe
0000000000205488	cmp	w8, #0x81e
000000000020548c	b.ne	0x2054d8
0000000000205490	add	x0, sp, #0x48
0000000000205494	bl	__ZNK9CDVariant5AsIntEv
0000000000205498	mov	x23, x0
000000000020549c	mov	x0, x20
00000000002054a0	bl	__ZNK11DocSettings21GetLabelStyleFaceMaskEv
00000000002054a4	cmp	w22, #0x81f
00000000002054a8	b.ne	0x2054b4
00000000002054ac	mov	x0, x20
00000000002054b0	bl	__ZNK11DocSettings23GetCaptionStyleFaceMaskEv
00000000002054b4	bic	w8, w23, w0
00000000002054b8	and	w1, w8, #0xff
00000000002054bc	mov	x0, sp
00000000002054c0	bl	__ZN9CDVariantC1Ei
00000000002054c4	add	x0, sp, #0x48
00000000002054c8	mov	x1, sp
00000000002054cc	bl	__ZN9CDVariantaSERKS_
00000000002054d0	mov	x0, sp
00000000002054d4	bl	__ZN9CDVariantD1Ev
00000000002054d8	ldr	x8, [x19]
00000000002054dc	ldr	x8, [x8, #0x58]
00000000002054e0	add	x2, sp, #0x48
00000000002054e4	mov	x0, x19
00000000002054e8	mov	x1, x22
00000000002054ec	blr	x8
00000000002054f0	add	x0, sp, #0x48
00000000002054f4	bl	__ZN9CDVariantD1Ev
00000000002054f8	ldr	x9, [x24, #0x8]
00000000002054fc	cbz	x9, 0x205510
0000000000205500	mov	x8, x9
0000000000205504	ldr	x9, [x9]
0000000000205508	cbnz	x9, 0x205500
000000000020550c	b	0x205524
0000000000205510	ldr	x8, [x24, #0x10]
0000000000205514	ldr	x9, [x8]
0000000000205518	cmp	x9, x24
000000000020551c	mov	x24, x8
0000000000205520	b.ne	0x205510
0000000000205524	mov	x24, x8
0000000000205528	cmp	x8, x21
000000000020552c	b.ne	0x205468
0000000000205530	ldr	x22, [x19, #0xb0]
0000000000205534	add	x21, x19, #0xb8
0000000000205538	cmp	x22, x21
000000000020553c	b.eq	0x205590
0000000000205540	ldr	x0, [x22, #0x20]
0000000000205544	cbz	x0, 0x205558
0000000000205548	ldr	x8, [x0]
000000000020554c	ldr	x8, [x8, #0x368]
0000000000205550	mov	x1, x20
0000000000205554	blr	x8
0000000000205558	ldr	x9, [x22, #0x8]
000000000020555c	cbz	x9, 0x205570
0000000000205560	mov	x8, x9
0000000000205564	ldr	x9, [x9]
0000000000205568	cbnz	x9, 0x205560
000000000020556c	b	0x205584
0000000000205570	ldr	x8, [x22, #0x10]
0000000000205574	ldr	x9, [x8]
0000000000205578	cmp	x9, x22
000000000020557c	mov	x22, x8
0000000000205580	b.ne	0x205570
0000000000205584	mov	x22, x8
0000000000205588	cmp	x8, x21
000000000020558c	b.ne	0x205540
0000000000205590	ldr	x8, [x19]
0000000000205594	ldr	x8, [x8, #0xb0]
0000000000205598	mov	x0, x19
000000000020559c	blr	x8
00000000002055a0	ldp	x29, x30, [sp, #0xc0]
00000000002055a4	ldp	x20, x19, [sp, #0xb0]
00000000002055a8	ldp	x22, x21, [sp, #0xa0]
00000000002055ac	ldp	x24, x23, [sp, #0x90]
00000000002055b0	add	sp, sp, #0xd0
00000000002055b4	ret
00000000002055b8	mov	x19, x0
00000000002055bc	mov	x0, sp
00000000002055c0	bl	__ZN9CDVariantD1Ev
00000000002055c4	b	0x2055d8
00000000002055c8	b	0x2055d4
00000000002055cc	b	0x2055d4
00000000002055d0	b	0x2055d4
00000000002055d4	mov	x19, x0
00000000002055d8	add	x0, sp, #0x48
00000000002055dc	bl	__ZN9CDVariantD1Ev
00000000002055e0	mov	x0, x19
00000000002055e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::RemoveTag(CDObjectTag*)`

- **符号原名**：`__ZN8CDObject9RemoveTagEP11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
0000000000201474	stp	x24, x23, [sp, #-0x40]!
0000000000201478	stp	x22, x21, [sp, #0x10]
000000000020147c	stp	x20, x19, [sp, #0x20]
0000000000201480	stp	x29, x30, [sp, #0x30]
0000000000201484	add	x29, sp, #0x30
0000000000201488	mov	x23, x0
000000000020148c	ldr	x8, [x23, #0xb8]!
0000000000201490	cbz	x8, 0x2014d4
0000000000201494	mov	x19, x1
0000000000201498	mov	x20, x0
000000000020149c	sub	x21, x23, #0x8
00000000002014a0	mov	x9, x23
00000000002014a4	ldr	x10, [x8, #0x20]
00000000002014a8	add	x11, x8, #0x8
00000000002014ac	cmp	x10, x19
00000000002014b0	csel	x10, x11, x8, lo
00000000002014b4	csel	x9, x9, x8, lo
00000000002014b8	ldr	x8, [x10]
00000000002014bc	cbnz	x8, 0x2014a4
00000000002014c0	cmp	x9, x23
00000000002014c4	b.eq	0x2014d4
00000000002014c8	ldr	x8, [x9, #0x20]
00000000002014cc	cmp	x8, x19
00000000002014d0	b.ls	0x2014e8
00000000002014d4	ldp	x29, x30, [sp, #0x30]
00000000002014d8	ldp	x20, x19, [sp, #0x20]
00000000002014dc	ldp	x22, x21, [sp, #0x10]
00000000002014e0	ldp	x24, x23, [sp], #0x40
00000000002014e4	ret
00000000002014e8	mov	w0, #0x40
00000000002014ec	bl	0x5759bc ; symbol stub for: __Znwm
00000000002014f0	mov	x22, x0
00000000002014f4	add	x3, x19, #0x248
00000000002014f8	mov	x1, x20
00000000002014fc	mov	x2, x19
0000000000201500	bl	__ZN13UndoRemoveTagC2EPK8CDObjectP11CDObjectTagRKNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE
0000000000201504	ldr	x8, [x20]
0000000000201508	ldr	x8, [x8, #0x1c8]
000000000020150c	mov	x0, x20
0000000000201510	mov	x1, x22
0000000000201514	mov	w2, #0x1
0000000000201518	blr	x8
000000000020151c	ldr	x8, [x20, #0xb8]
0000000000201520	cbz	x8, 0x201558
0000000000201524	mov	x22, x23
0000000000201528	ldr	x9, [x8, #0x20]
000000000020152c	add	x10, x8, #0x8
0000000000201530	cmp	x9, x19
0000000000201534	csel	x9, x10, x8, lo
0000000000201538	csel	x22, x22, x8, lo
000000000020153c	ldr	x8, [x9]
0000000000201540	cbnz	x8, 0x201528
0000000000201544	cmp	x22, x23
0000000000201548	b.eq	0x201558
000000000020154c	ldr	x8, [x22, #0x20]
0000000000201550	cmp	x8, x19
0000000000201554	b.ls	0x20155c
0000000000201558	mov	x22, x23
000000000020155c	mov	x0, x21
0000000000201560	mov	x1, x22
0000000000201564	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
0000000000201568	mov	x0, x22
000000000020156c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000201570	mov	x0, x19
0000000000201574	mov	x1, #0x0
0000000000201578	bl	__ZN11CDObjectTag8SetOwnerEP8CDObject
000000000020157c	ldr	x8, [x20]
0000000000201580	ldr	x8, [x8, #0xb0]
0000000000201584	mov	x0, x20
0000000000201588	blr	x8
000000000020158c	ldr	x8, [x20, #0x70]
0000000000201590	ldr	x0, [x8, #0x8]
0000000000201594	ldr	x8, [x0]
0000000000201598	ldr	x8, [x8, #0xe0]
000000000020159c	blr	x8
00000000002015a0	ldr	x8, [x20, #0x70]
00000000002015a4	add	x0, x8, #0x518
00000000002015a8	bl	__ZNK12CdAllObjects27InvalidateSelectableObjectsEv
00000000002015ac	ldr	x8, [x20, #0x70]
00000000002015b0	add	x0, x8, #0x2b8
00000000002015b4	bl	__ZNK13CdLassoedOnly27InvalidateSelectableObjectsEv
00000000002015b8	ldr	x8, [x20, #0x70]
00000000002015bc	cbz	x8, 0x2015d0
00000000002015c0	ldr	x8, [x8, #0x8]
00000000002015c4	ldr	w8, [x8, #0x274]
00000000002015c8	cmp	w8, #0x1
00000000002015cc	b.lt	0x2014d4
00000000002015d0	ldr	x8, [x19]
00000000002015d4	ldr	x1, [x8, #0x270]
00000000002015d8	mov	x0, x19
00000000002015dc	ldp	x29, x30, [sp, #0x30]
00000000002015e0	ldp	x20, x19, [sp, #0x20]
00000000002015e4	ldp	x22, x21, [sp, #0x10]
00000000002015e8	ldp	x24, x23, [sp], #0x40
00000000002015ec	br	x1
00000000002015f0	mov	x19, x0
00000000002015f4	mov	x0, x22
00000000002015f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002015fc	mov	x0, x19
0000000000201600	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::SetIndex(int)`

- **符号原名**：`__ZN8CDObject8SetIndexEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
0000000000202478	sub	sp, sp, #0x50
000000000020247c	stp	x24, x23, [sp, #0x10]
0000000000202480	stp	x22, x21, [sp, #0x20]
0000000000202484	stp	x20, x19, [sp, #0x30]
0000000000202488	stp	x29, x30, [sp, #0x40]
000000000020248c	add	x29, sp, #0x40
0000000000202490	mov	x20, x1
0000000000202494	mov	x19, x0
0000000000202498	ldr	x8, [x0, #0x70]
000000000020249c	cbz	x8, 0x2024dc
00000000002024a0	add	x0, x8, #0xe0
00000000002024a4	str	x19, [sp, #0x8]
00000000002024a8	add	x1, sp, #0x8
00000000002024ac	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002024b0	ldr	x8, [x19, #0x70]
00000000002024b4	add	x9, x8, #0xe8
00000000002024b8	cmp	x9, x0
00000000002024bc	b.eq	0x2024dc
00000000002024c0	add	x0, x8, #0xe0
00000000002024c4	str	x19, [sp]
00000000002024c8	mov	x1, sp
00000000002024cc	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002024d0	ldr	x8, [x0, #0x20]
00000000002024d4	cmp	x8, x19
00000000002024d8	b.eq	0x202594
00000000002024dc	mov	w23, #0x0
00000000002024e0	ldr	x8, [x19, #0x70]
00000000002024e4	cbz	x8, 0x202524
00000000002024e8	add	x0, x8, #0xc8
00000000002024ec	str	x19, [sp, #0x8]
00000000002024f0	add	x1, sp, #0x8
00000000002024f4	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002024f8	ldr	x8, [x19, #0x70]
00000000002024fc	add	x9, x8, #0xd0
0000000000202500	cmp	x9, x0
0000000000202504	b.eq	0x202524
0000000000202508	add	x0, x8, #0xc8
000000000020250c	str	x19, [sp]
0000000000202510	mov	x1, sp
0000000000202514	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000202518	ldr	x8, [x0, #0x20]
000000000020251c	cmp	x8, x19
0000000000202520	b.eq	0x2025cc
0000000000202524	mov	w21, #0x0
0000000000202528	str	w20, [x19, #0x28]
000000000020252c	cbz	w23, 0x202548
0000000000202530	ldr	x8, [x19, #0x70]
0000000000202534	add	x0, x8, #0xe0
0000000000202538	str	x19, [sp, #0x8]
000000000020253c	add	x1, sp, #0x8
0000000000202540	add	x2, sp, #0x8
0000000000202544	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000202548	cbz	w21, 0x20257c
000000000020254c	ldr	x8, [x19, #0x70]
0000000000202550	add	x0, x8, #0xc8
0000000000202554	str	x19, [sp, #0x8]
0000000000202558	add	x1, sp, #0x8
000000000020255c	add	x2, sp, #0x8
0000000000202560	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000202564	ldr	x8, [x19, #0x70]
0000000000202568	add	x0, x8, #0x518
000000000020256c	bl	__ZNK12CdAllObjects10InvalidateEv
0000000000202570	ldr	x8, [x19, #0x70]
0000000000202574	add	x0, x8, #0x2b8
0000000000202578	bl	__ZNK13CdLassoedOnly10InvalidateEv
000000000020257c	ldp	x29, x30, [sp, #0x40]
0000000000202580	ldp	x20, x19, [sp, #0x30]
0000000000202584	ldp	x22, x21, [sp, #0x20]
0000000000202588	ldp	x24, x23, [sp, #0x10]
000000000020258c	add	sp, sp, #0x50
0000000000202590	ret
0000000000202594	ldr	x8, [x19, #0x70]
0000000000202598	add	x21, x8, #0xe0
000000000020259c	str	x19, [sp, #0x8]
00000000002025a0	add	x1, sp, #0x8
00000000002025a4	mov	x0, x21
00000000002025a8	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002025ac	mov	x22, x0
00000000002025b0	mov	x0, x21
00000000002025b4	mov	x1, x22
00000000002025b8	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
00000000002025bc	mov	x0, x22
00000000002025c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002025c4	mov	w23, #0x1
00000000002025c8	b	0x2024e0
00000000002025cc	ldr	x8, [x19, #0x70]
00000000002025d0	add	x21, x8, #0xc8
00000000002025d4	str	x19, [sp, #0x8]
00000000002025d8	add	x1, sp, #0x8
00000000002025dc	mov	x0, x21
00000000002025e0	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002025e4	mov	x22, x0
00000000002025e8	mov	x0, x21
00000000002025ec	mov	x1, x22
00000000002025f0	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
00000000002025f4	mov	x0, x22
00000000002025f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002025fc	mov	w21, #0x1
0000000000202600	b	0x202528
```

### `CDObject::GetObjectsInSameGroup(CDObjectSet<CDObject>*, bool) const`

- **符号原名**：`__ZNK8CDObject21GetObjectsInSameGroupEP11CDObjectSetIS_Eb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
0000000000202e78	sub	sp, sp, #0x50
0000000000202e7c	stp	x24, x23, [sp, #0x10]
0000000000202e80	stp	x22, x21, [sp, #0x20]
0000000000202e84	stp	x20, x19, [sp, #0x30]
0000000000202e88	stp	x29, x30, [sp, #0x40]
0000000000202e8c	add	x29, sp, #0x40
0000000000202e90	mov	x19, x1
0000000000202e94	cbz	x0, 0x202fe4
0000000000202e98	mov	x20, x0
0000000000202e9c	ldr	x0, [x0, #0x30]
0000000000202ea0	cbz	x0, 0x202eb8
0000000000202ea4	ldr	x8, [x0]
0000000000202ea8	ldr	x8, [x8, #0x350]
0000000000202eac	mov	x1, x19
0000000000202eb0	blr	x8
0000000000202eb4	b	0x202ecc
0000000000202eb8	str	x20, [sp, #0x8]
0000000000202ebc	add	x1, sp, #0x8
0000000000202ec0	add	x2, sp, #0x8
0000000000202ec4	mov	x0, x19
0000000000202ec8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000202ecc	add	x21, x19, #0x8
0000000000202ed0	ldr	x8, [x20, #0x70]
0000000000202ed4	ldp	x22, x9, [x8, #0x1e0]
0000000000202ed8	cmp	x22, x9
0000000000202edc	b.eq	0x202f74
0000000000202ee0	mov	w23, #0x0
0000000000202ee4	ldr	x8, [x22]
0000000000202ee8	str	x8, [sp, #0x8]
0000000000202eec	cbz	x8, 0x202f04
0000000000202ef0	add	x1, sp, #0x8
0000000000202ef4	mov	x0, x19
0000000000202ef8	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000202efc	cmp	x21, x0
0000000000202f00	b.ne	0x202f5c
0000000000202f04	ldr	x8, [x22]
0000000000202f08	ldr	x24, [x8, #0x100]
0000000000202f0c	ldr	x8, [x22]
0000000000202f10	ldr	x9, [x8, #0x108]
0000000000202f14	cmp	x24, x9
0000000000202f18	b.eq	0x202f44
0000000000202f1c	ldr	x8, [x24]
0000000000202f20	str	x8, [sp, #0x8]
0000000000202f24	cbz	x8, 0x202f5c
0000000000202f28	add	x1, sp, #0x8
0000000000202f2c	mov	x0, x19
0000000000202f30	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000202f34	add	x24, x24, #0x8
0000000000202f38	cmp	x21, x0
0000000000202f3c	b.ne	0x202f0c
0000000000202f40	b	0x202f5c
0000000000202f44	str	x8, [sp, #0x8]
0000000000202f48	add	x1, sp, #0x8
0000000000202f4c	add	x2, sp, #0x8
0000000000202f50	mov	x0, x19
0000000000202f54	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000202f58	mov	w23, #0x1
0000000000202f5c	add	x22, x22, #0x8
0000000000202f60	ldr	x8, [x20, #0x70]
0000000000202f64	ldr	x9, [x8, #0x1e8]
0000000000202f68	cmp	x22, x9
0000000000202f6c	b.ne	0x202ee4
0000000000202f70	tbnz	w23, #0x0, 0x202ed4
0000000000202f74	ldr	x22, [x8, #0x1f8]
0000000000202f78	ldr	x8, [x8, #0x200]
0000000000202f7c	cmp	x22, x8
0000000000202f80	b.eq	0x202fe4
0000000000202f84	ldr	x8, [x22]
0000000000202f88	ldr	x23, [x8, #0x100]
0000000000202f8c	ldr	x8, [x22]
0000000000202f90	ldr	x9, [x8, #0x108]
0000000000202f94	cmp	x23, x9
0000000000202f98	b.eq	0x202fc4
0000000000202f9c	ldr	x8, [x23]
0000000000202fa0	str	x8, [sp, #0x8]
0000000000202fa4	cbz	x8, 0x202fd8
0000000000202fa8	add	x1, sp, #0x8
0000000000202fac	mov	x0, x19
0000000000202fb0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000202fb4	add	x23, x23, #0x8
0000000000202fb8	cmp	x21, x0
0000000000202fbc	b.ne	0x202f8c
0000000000202fc0	b	0x202fd8
0000000000202fc4	str	x8, [sp, #0x8]
0000000000202fc8	add	x1, sp, #0x8
0000000000202fcc	add	x2, sp, #0x8
0000000000202fd0	mov	x0, x19
0000000000202fd4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000202fd8	add	x22, x22, #0x8
0000000000202fdc	ldr	x8, [x20, #0x70]
0000000000202fe0	b	0x202f78
0000000000202fe4	mov	x0, x19
0000000000202fe8	ldp	x29, x30, [sp, #0x40]
0000000000202fec	ldp	x20, x19, [sp, #0x30]
0000000000202ff0	ldp	x22, x21, [sp, #0x20]
0000000000202ff4	ldp	x24, x23, [sp, #0x10]
0000000000202ff8	add	sp, sp, #0x50
0000000000202ffc	ret
```

### `CDObject::SetAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8CDObject13SetAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：97 行

```asm
00000000002045ac	sub	sp, sp, #0x60
00000000002045b0	stp	x26, x25, [sp, #0x10]
00000000002045b4	stp	x24, x23, [sp, #0x20]
00000000002045b8	stp	x22, x21, [sp, #0x30]
00000000002045bc	stp	x20, x19, [sp, #0x40]
00000000002045c0	stp	x29, x30, [sp, #0x50]
00000000002045c4	add	x29, sp, #0x50
00000000002045c8	mov	x19, x2
00000000002045cc	mov	x20, x1
00000000002045d0	mov	x22, x0
00000000002045d4	add	x21, x0, #0xc8
00000000002045d8	mov	x0, x21
00000000002045dc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000002045e0	add	x8, x22, #0xd0
00000000002045e4	cmp	x8, x0
00000000002045e8	b.eq	0x204658
00000000002045ec	ldrb	w8, [x0, #0x4f]
00000000002045f0	sxtb	w9, w8
00000000002045f4	ldr	x10, [x0, #0x40]
00000000002045f8	cmp	w9, #0x0
00000000002045fc	csel	x2, x10, x8, lt
0000000000204600	ldrb	w23, [x19, #0x17]
0000000000204604	sxtb	w25, w23
0000000000204608	ldr	x24, [x19, #0x8]
000000000020460c	cmp	w25, #0x0
0000000000204610	csel	x9, x24, x23, lt
0000000000204614	cmp	x2, x9
0000000000204618	b.ne	0x204664
000000000020461c	add	x9, x0, #0x38
0000000000204620	ldr	x10, [x19]
0000000000204624	cmp	w25, #0x0
0000000000204628	csel	x1, x10, x19, lt
000000000020462c	tbnz	w8, #0x7, 0x20470c
0000000000204630	cbz	x2, 0x2046cc
0000000000204634	ldrb	w10, [x9]
0000000000204638	ldrb	w11, [x1]
000000000020463c	cmp	w10, w11
0000000000204640	b.ne	0x204664
0000000000204644	add	x9, x9, #0x1
0000000000204648	add	x1, x1, #0x1
000000000020464c	subs	x8, x8, #0x1
0000000000204650	b.ne	0x204634
0000000000204654	b	0x2046cc
0000000000204658	ldrb	w23, [x19, #0x17]
000000000020465c	ldr	x24, [x19, #0x8]
0000000000204660	mov	x25, x23
0000000000204664	sxtb	w8, w25
0000000000204668	cmp	w8, #0x0
000000000020466c	csel	x8, x24, x23, lt
0000000000204670	cbz	x8, 0x2046e8
0000000000204674	mov	w0, #0x38
0000000000204678	bl	0x5759bc ; symbol stub for: __Znwm
000000000020467c	mov	x23, x0
0000000000204680	mov	x1, x22
0000000000204684	bl	__ZN21UndoModifyAnnotationsC2EP8CDObject
0000000000204688	ldr	x8, [x22]
000000000020468c	ldr	x8, [x8, #0x1c8]
0000000000204690	mov	x0, x22
0000000000204694	mov	x1, x23
0000000000204698	mov	w2, #0x1
000000000020469c	blr	x8
00000000002046a0	str	x20, [sp, #0x8]
00000000002046a4	adrp	x2, 1142 ; 0x67a000
00000000002046a8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002046ac	add	x3, sp, #0x8
00000000002046b0	mov	x4, sp
00000000002046b4	mov	x0, x21
00000000002046b8	mov	x1, x20
00000000002046bc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002046c0	add	x0, x0, #0x38
00000000002046c4	mov	x1, x19
00000000002046c8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002046cc	ldp	x29, x30, [sp, #0x50]
00000000002046d0	ldp	x20, x19, [sp, #0x40]
00000000002046d4	ldp	x22, x21, [sp, #0x30]
00000000002046d8	ldp	x24, x23, [sp, #0x20]
00000000002046dc	ldp	x26, x25, [sp, #0x10]
00000000002046e0	add	sp, sp, #0x60
00000000002046e4	ret
00000000002046e8	mov	x0, x22
00000000002046ec	mov	x1, x20
00000000002046f0	ldp	x29, x30, [sp, #0x50]
00000000002046f4	ldp	x20, x19, [sp, #0x40]
00000000002046f8	ldp	x22, x21, [sp, #0x30]
00000000002046fc	ldp	x24, x23, [sp, #0x20]
0000000000204700	ldp	x26, x25, [sp, #0x10]
0000000000204704	add	sp, sp, #0x60
0000000000204708	b	__ZN8CDObject16RemoveAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000020470c	ldr	x0, [x9]
0000000000204710	bl	0x575e84 ; symbol stub for: _memcmp
0000000000204714	cbnz	w0, 0x204664
0000000000204718	b	0x2046cc
000000000020471c	mov	x19, x0
0000000000204720	mov	x0, x23
0000000000204724	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000204728	mov	x0, x19
000000000020472c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::AddIDTag()`

- **符号原名**：`__ZN8CDObject8AddIDTagEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
00000000002047fc	sub	sp, sp, #0x50
0000000000204800	stp	x22, x21, [sp, #0x20]
0000000000204804	stp	x20, x19, [sp, #0x30]
0000000000204808	stp	x29, x30, [sp, #0x40]
000000000020480c	add	x29, sp, #0x40
0000000000204810	mov	x19, x0
0000000000204814	adrp	x1, 1056 ; 0x624000
0000000000204818	add	x1, x1, #0x66e ; literal pool for: "CD/OrigID"
000000000020481c	add	x0, sp, #0x8
0000000000204820	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000204824	add	x1, sp, #0x8
0000000000204828	mov	x0, x19
000000000020482c	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000204830	mov	x20, x0
0000000000204834	ldrsb	w8, [sp, #0x1f]
0000000000204838	tbnz	w8, #0x1f, 0x204844
000000000020483c	cbnz	x20, 0x2048f4
0000000000204840	b	0x204850
0000000000204844	ldr	x0, [sp, #0x8]
0000000000204848	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020484c	cbnz	x20, 0x2048f4
0000000000204850	mov	w0, #0x2b0
0000000000204854	bl	0x5759bc ; symbol stub for: __Znwm
0000000000204858	mov	x20, x0
000000000020485c	ldr	x21, [x19, #0x70]
0000000000204860	adrp	x1, 1056 ; 0x624000
0000000000204864	add	x1, x1, #0x66e ; literal pool for: "CD/OrigID"
0000000000204868	add	x0, sp, #0x8
000000000020486c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000204870	add	x2, sp, #0x8
0000000000204874	mov	x0, x20
0000000000204878	mov	x1, x21
000000000020487c	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000204880	ldrsb	w8, [sp, #0x1f]
0000000000204884	tbz	w8, #0x1f, 0x204890
0000000000204888	ldr	x0, [sp, #0x8]
000000000020488c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000204890	ldr	x8, [x20]
0000000000204894	ldr	x8, [x8, #0x28]
0000000000204898	mov	x0, x20
000000000020489c	mov	w1, #0x0
00000000002048a0	blr	x8
00000000002048a4	mov	w8, #0x2
00000000002048a8	str	w8, [x20, #0x240]
00000000002048ac	ldr	w1, [x19, #0x2c]
00000000002048b0	mov	x0, x20
00000000002048b4	bl	__ZN11CDObjectTag11SetTagValueEi
00000000002048b8	adrp	x1, 1056 ; 0x624000
00000000002048bc	add	x1, x1, #0x66e ; literal pool for: "CD/OrigID"
00000000002048c0	add	x0, sp, #0x8
00000000002048c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002048c8	ldr	x8, [x19]
00000000002048cc	ldr	x8, [x8, #0x150]
00000000002048d0	add	x1, sp, #0x8
00000000002048d4	mov	x0, x19
00000000002048d8	mov	x2, x20
00000000002048dc	mov	w3, #0x0
00000000002048e0	blr	x8
00000000002048e4	ldrsb	w8, [sp, #0x1f]
00000000002048e8	tbz	w8, #0x1f, 0x2048f4
00000000002048ec	ldr	x0, [sp, #0x8]
00000000002048f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002048f4	ldp	x29, x30, [sp, #0x40]
00000000002048f8	ldp	x20, x19, [sp, #0x30]
00000000002048fc	ldp	x22, x21, [sp, #0x20]
0000000000204900	add	sp, sp, #0x50
0000000000204904	ret
0000000000204908	mov	x19, x0
000000000020490c	ldrsb	w8, [sp, #0x1f]
0000000000204910	tbz	w8, #0x1f, 0x204940
0000000000204914	ldr	x0, [sp, #0x8]
0000000000204918	b	0x20493c
000000000020491c	mov	x19, x0
0000000000204920	ldrsb	w8, [sp, #0x1f]
0000000000204924	tbz	w8, #0x1f, 0x204938
0000000000204928	ldr	x0, [sp, #0x8]
000000000020492c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000204930	b	0x204938
0000000000204934	mov	x19, x0
0000000000204938	mov	x0, x20
000000000020493c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000204940	mov	x0, x19
0000000000204944	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::~CDObject()`

- **符号原名**：`__ZN8CDObjectD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000002004fc	sub	sp, sp, #0x50
0000000000200500	stp	x22, x21, [sp, #0x20]
0000000000200504	stp	x20, x19, [sp, #0x30]
0000000000200508	stp	x29, x30, [sp, #0x40]
000000000020050c	add	x29, sp, #0x40
0000000000200510	mov	x19, x0
0000000000200514	adrp	x8, 1171 ; 0x693000
0000000000200518	add	x8, x8, #0x3d8
000000000020051c	str	x8, [x0]
0000000000200520	ldr	x0, [x0, #0x30]
0000000000200524	cbz	x0, 0x20053c
0000000000200528	ldr	x8, [x0]
000000000020052c	ldr	x8, [x8, #0x480]
0000000000200530	mov	x1, x19
0000000000200534	blr	x8
0000000000200538	str	xzr, [x19, #0x30]
000000000020053c	add	x20, x19, #0xb0
0000000000200540	add	x21, sp, #0x8
0000000000200544	add	x0, sp, #0x8
0000000000200548	mov	x1, x20
000000000020054c	bl	__ZNSt3__13setIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000200550	mov	x22, x19
0000000000200554	ldr	x1, [x22, #0xb8]!
0000000000200558	mov	x0, x20
000000000020055c	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000200560	stp	x22, xzr, [x22, #-0x8]
0000000000200564	str	xzr, [x22, #0x8]
0000000000200568	ldr	x22, [sp, #0x8]
000000000020056c	add	x21, x21, #0x8
0000000000200570	cmp	x22, x21
0000000000200574	b.eq	0x2005c4
0000000000200578	ldr	x0, [x22, #0x20]
000000000020057c	cbz	x0, 0x20058c
0000000000200580	ldr	x8, [x0]
0000000000200584	ldr	x8, [x8, #0x8]
0000000000200588	blr	x8
000000000020058c	ldr	x9, [x22, #0x8]
0000000000200590	cbz	x9, 0x2005a4
0000000000200594	mov	x8, x9
0000000000200598	ldr	x9, [x9]
000000000020059c	cbnz	x9, 0x200594
00000000002005a0	b	0x2005b8
00000000002005a4	ldr	x8, [x22, #0x10]
00000000002005a8	ldr	x9, [x8]
00000000002005ac	cmp	x9, x22
00000000002005b0	mov	x22, x8
00000000002005b4	b.ne	0x2005a4
00000000002005b8	mov	x22, x8
00000000002005bc	cmp	x8, x21
00000000002005c0	b.ne	0x200578
00000000002005c4	ldr	x0, [x19, #0x70]
00000000002005c8	cbz	x0, 0x2005d4
00000000002005cc	mov	x1, x19
00000000002005d0	bl	__ZN4Page22HandleObjectDestructedER8CDObject
00000000002005d4	ldr	x1, [sp, #0x10]
00000000002005d8	add	x0, sp, #0x8
00000000002005dc	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002005e0	add	x0, x19, #0xc8
00000000002005e4	ldr	x1, [x19, #0xd0]
00000000002005e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002005ec	ldr	x1, [x19, #0xb8]
00000000002005f0	mov	x0, x20
00000000002005f4	bl	__ZNSt3__16__treeIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002005f8	add	x0, x19, #0x98
00000000002005fc	ldr	x1, [x19, #0xa0]
0000000000200600	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000200604	add	x0, x19, #0x80
0000000000200608	ldr	x1, [x19, #0x88]
000000000020060c	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000200610	add	x0, x19, #0x40
0000000000200614	ldr	x1, [x19, #0x48]
0000000000200618	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000020061c	add	x0, x19, #0x8
0000000000200620	ldr	x1, [x19, #0x10]
0000000000200624	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000200628	mov	x0, x19
000000000020062c	ldp	x29, x30, [sp, #0x40]
0000000000200630	ldp	x20, x19, [sp, #0x30]
0000000000200634	ldp	x22, x21, [sp, #0x20]
0000000000200638	add	sp, sp, #0x50
000000000020063c	ret
0000000000200640	bl	___clang_call_terminate
```

### `CDObject::ShouldHighlightError(AnalysisError const&) const`

- **符号原名**：`__ZNK8CDObject20ShouldHighlightErrorERK13AnalysisError`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
0000000000203194	stp	x20, x19, [sp, #-0x20]!
0000000000203198	stp	x29, x30, [sp, #0x10]
000000000020319c	add	x29, sp, #0x10
00000000002031a0	ldr	x8, [x1, #0x8]
00000000002031a4	cmp	x8, x0
00000000002031a8	b.ne	0x2031cc
00000000002031ac	mov	x19, x1
00000000002031b0	mov	x20, x0
00000000002031b4	ldr	x8, [x0, #0x70]
00000000002031b8	ldr	x0, [x8, #0x8]
00000000002031bc	bl	__ZNK12DocumentBase10IsViewOnlyEv
00000000002031c0	tbnz	w0, #0x0, 0x2031cc
00000000002031c4	ldrb	w8, [x20, #0x3a]
00000000002031c8	cbz	w8, 0x2031dc
00000000002031cc	mov	w0, #0x0
00000000002031d0	ldp	x29, x30, [sp, #0x10]
00000000002031d4	ldp	x20, x19, [sp], #0x20
00000000002031d8	ret
00000000002031dc	ldrb	w8, [x20, #0x3c]
00000000002031e0	cbz	w8, 0x2031cc
00000000002031e4	ldr	w8, [x19, #0x10]
00000000002031e8	cmp	w8, #0x28
00000000002031ec	b.hi	0x20322c
00000000002031f0	adrp	x9, 909 ; 0x590000
00000000002031f4	add	x9, x9, #0xd68
00000000002031f8	adr	x10, #-44
00000000002031fc	ldrb	w11, [x9, x8]
0000000000203200	add	x10, x10, x11, lsl #2
0000000000203204	br	x10
0000000000203208	adrp	x0, 1057 ; 0x624000
000000000020320c	add	x0, x0, #0x64a ; literal pool for: "showWarnEnhancedStereo"
0000000000203210	b	0x203290
0000000000203214	adrp	x0, 1057 ; 0x624000
0000000000203218	add	x0, x0, #0x57c ; literal pool for: "showWarnValence"
000000000020321c	b	0x203290
0000000000203220	adrp	x0, 1057 ; 0x624000
0000000000203224	add	x0, x0, #0x5bf ; literal pool for: "showWarnStrayAtoms"
0000000000203228	b	0x203290
000000000020322c	adrp	x0, 1057 ; 0x624000
0000000000203230	add	x0, x0, #0x661 ; literal pool for: "showWarnMisc"
0000000000203234	bl	__Z11GetPrefBoolPKc
0000000000203238	cbz	w0, 0x2031cc
000000000020323c	b	0x203298
0000000000203240	adrp	x0, 1057 ; 0x624000
0000000000203244	add	x0, x0, #0x58c ; literal pool for: "showWarnParens"
0000000000203248	b	0x203290
000000000020324c	adrp	x0, 1057 ; 0x624000
0000000000203250	add	x0, x0, #0x59b ; literal pool for: "showWarnIsotopes"
0000000000203254	b	0x203290
0000000000203258	adrp	x0, 1057 ; 0x624000
000000000020325c	add	x0, x0, #0x5ac ; literal pool for: "showWarnStrayBonds"
0000000000203260	b	0x203290
0000000000203264	adrp	x0, 1057 ; 0x624000
0000000000203268	add	x0, x0, #0x5d2 ; literal pool for: "showWarnUndefinedStereo"
000000000020326c	b	0x203290
0000000000203270	adrp	x0, 1057 ; 0x624000
0000000000203274	add	x0, x0, #0x5ea ; literal pool for: "showWarnAmbigStereo"
0000000000203278	b	0x203290
000000000020327c	adrp	x0, 1057 ; 0x624000
0000000000203280	add	x0, x0, #0x5fe ; literal pool for: "showWarnStereoBtw"
0000000000203284	b	0x203290
0000000000203288	adrp	x0, 1057 ; 0x624000
000000000020328c	add	x0, x0, #0x628 ; literal pool for: "showWarnLinearAtoms"
0000000000203290	bl	__Z11GetPrefBoolPKc
0000000000203294	tbz	w0, #0x0, 0x2031cc
0000000000203298	ldr	x8, [x20]
000000000020329c	ldr	x2, [x8, #0x3e8]
00000000002032a0	mov	x0, x20
00000000002032a4	mov	x1, x19
00000000002032a8	ldp	x29, x30, [sp, #0x10]
00000000002032ac	ldp	x20, x19, [sp], #0x20
00000000002032b0	br	x2
00000000002032b4	adrp	x0, 1057 ; 0x624000
00000000002032b8	add	x0, x0, #0x610 ; literal pool for: "showWarnStereoBackwards"
00000000002032bc	b	0x2032c8
00000000002032c0	adrp	x0, 1057 ; 0x624000
00000000002032c4	add	x0, x0, #0x63c ; literal pool for: "showWarnHBond"
00000000002032c8	ldp	x29, x30, [sp, #0x10]
00000000002032cc	ldp	x20, x19, [sp], #0x20
00000000002032d0	b	__Z11GetPrefBoolPKc
```

### `CDObject::DrawAdjustmentPoints(ObjectHighlighterBase const&, bool, bool) const`

- **符号原名**：`__ZNK8CDObject20DrawAdjustmentPointsERK21ObjectHighlighterBasebb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
00000000002034e0	sub	sp, sp, #0x170
00000000002034e4	stp	d9, d8, [sp, #0x120]
00000000002034e8	stp	x28, x27, [sp, #0x130]
00000000002034ec	stp	x22, x21, [sp, #0x140]
00000000002034f0	stp	x20, x19, [sp, #0x150]
00000000002034f4	stp	x29, x30, [sp, #0x160]
00000000002034f8	add	x29, sp, #0x160
00000000002034fc	mov	x8, x3
0000000000203500	mov	x19, x1
0000000000203504	mov	x20, x0
0000000000203508	stp	xzr, xzr, [x29, #-0x58]
000000000020350c	stur	xzr, [x29, #-0x48]
0000000000203510	ldr	x9, [x0]
0000000000203514	ldr	x9, [x9, #0x2a8]
0000000000203518	sub	x3, x29, #0x58
000000000020351c	mov	x1, x2
0000000000203520	mov	x2, x8
0000000000203524	blr	x9
0000000000203528	ldp	x21, x22, [x29, #-0x58]
000000000020352c	cmp	x21, x22
0000000000203530	b.eq	0x2035e0
0000000000203534	ldr	x8, [x20, #0x78]
0000000000203538	ldr	d0, [x8, #0x8]
000000000020353c	fmov	d1, #3.00000000
0000000000203540	fmul	d8, d0, d1
0000000000203544	mov	x20, x21
0000000000203548	ldp	d0, d1, [x20]
000000000020354c	fsub	d2, d0, d8
0000000000203550	fsub	d3, d1, d8
0000000000203554	stp	d3, d2, [x29, #-0x78]
0000000000203558	fadd	d0, d8, d0
000000000020355c	fadd	d1, d8, d1
0000000000203560	stp	d1, d0, [x29, #-0x68]
0000000000203564	mov	x0, sp
0000000000203568	sub	x1, x29, #0x78
000000000020356c	movi	d0, #0000000000000000
0000000000203570	mov	w2, #0x0
0000000000203574	mov	w3, #0x2
0000000000203578	mov	w4, #0x2
000000000020357c	bl	__ZN16GraphicPrimitiveC1ERKN2cs12RectTemplateIdEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEd
0000000000203580	ldr	x8, [x19]
0000000000203584	ldr	x8, [x8, #0x98]
0000000000203588	mov	x1, sp
000000000020358c	mov	x0, x19
0000000000203590	blr	x8
0000000000203594	mov	x0, sp
0000000000203598	bl	__ZN16GraphicPrimitiveD2Ev
000000000020359c	ldur	x8, [x29, #-0x50]
00000000002035a0	add	x20, x20, #0x18
00000000002035a4	cmp	x20, x8
00000000002035a8	b.ne	0x203548
00000000002035ac	ldur	x0, [x29, #-0x58]
00000000002035b0	cbz	x0, 0x2035bc
00000000002035b4	stur	x0, [x29, #-0x50]
00000000002035b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002035bc	cmp	x21, x22
00000000002035c0	cset	w0, ne
00000000002035c4	ldp	x29, x30, [sp, #0x160]
00000000002035c8	ldp	x20, x19, [sp, #0x150]
00000000002035cc	ldp	x22, x21, [sp, #0x140]
00000000002035d0	ldp	x28, x27, [sp, #0x130]
00000000002035d4	ldp	d9, d8, [sp, #0x120]
00000000002035d8	add	sp, sp, #0x170
00000000002035dc	ret
00000000002035e0	mov	x0, x21
00000000002035e4	cbnz	x0, 0x2035b4
00000000002035e8	b	0x2035bc
00000000002035ec	b	0x203600
00000000002035f0	mov	x19, x0
00000000002035f4	mov	x0, sp
00000000002035f8	bl	__ZN16GraphicPrimitiveD2Ev
00000000002035fc	b	0x203604
0000000000203600	mov	x19, x0
0000000000203604	ldur	x0, [x29, #-0x58]
0000000000203608	cbz	x0, 0x203614
000000000020360c	stur	x0, [x29, #-0x50]
0000000000203610	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000203614	mov	x0, x19
0000000000203618	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::SetAnnotations(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)`

- **符号原名**：`__ZN8CDObject14SetAnnotationsERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_NS0_4lessIS7_EENS5_INS0_4pairIKS7_S7_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
0000000000204474	sub	sp, sp, #0x50
0000000000204478	stp	x24, x23, [sp, #0x10]
000000000020447c	stp	x22, x21, [sp, #0x20]
0000000000204480	stp	x20, x19, [sp, #0x30]
0000000000204484	stp	x29, x30, [sp, #0x40]
0000000000204488	add	x29, sp, #0x40
000000000020448c	mov	x19, x1
0000000000204490	mov	x21, x0
0000000000204494	add	x20, x0, #0xc8
0000000000204498	ldr	x8, [x1, #0x10]
000000000020449c	ldr	x9, [x0, #0xd8]
00000000002044a0	cmp	x8, x9
00000000002044a4	b.ne	0x20453c
00000000002044a8	mov	x22, x19
00000000002044ac	ldr	x23, [x22], #0x8
00000000002044b0	cmp	x23, x22
00000000002044b4	b.eq	0x204580
00000000002044b8	ldr	x24, [x20]
00000000002044bc	add	x1, x23, #0x20
00000000002044c0	add	x2, x24, #0x20
00000000002044c4	add	x0, sp, #0x8
00000000002044c8	bl	__ZNKSt3__110__equal_toclB8ue170006INS_4pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES8_EESA_EEbRKT_RKT0_
00000000002044cc	tbz	w0, #0x0, 0x20453c
00000000002044d0	ldr	x8, [x23, #0x8]
00000000002044d4	mov	x9, x23
00000000002044d8	cbz	x8, 0x2044ec
00000000002044dc	mov	x23, x8
00000000002044e0	ldr	x8, [x8]
00000000002044e4	cbnz	x8, 0x2044dc
00000000002044e8	b	0x204500
00000000002044ec	ldr	x23, [x9, #0x10]
00000000002044f0	ldr	x8, [x23]
00000000002044f4	cmp	x8, x9
00000000002044f8	mov	x9, x23
00000000002044fc	b.ne	0x2044ec
0000000000204500	ldr	x9, [x24, #0x8]
0000000000204504	cbz	x9, 0x204518
0000000000204508	mov	x8, x9
000000000020450c	ldr	x9, [x9]
0000000000204510	cbnz	x9, 0x204508
0000000000204514	b	0x20452c
0000000000204518	ldr	x8, [x24, #0x10]
000000000020451c	ldr	x9, [x8]
0000000000204520	cmp	x9, x24
0000000000204524	mov	x24, x8
0000000000204528	b.ne	0x204518
000000000020452c	mov	x24, x8
0000000000204530	cmp	x23, x22
0000000000204534	b.ne	0x2044bc
0000000000204538	b	0x204580
000000000020453c	mov	w0, #0x38
0000000000204540	bl	0x5759bc ; symbol stub for: __Znwm
0000000000204544	mov	x22, x0
0000000000204548	mov	x1, x21
000000000020454c	bl	__ZN21UndoModifyAnnotationsC2EP8CDObject
0000000000204550	ldr	x8, [x21]
0000000000204554	ldr	x8, [x8, #0x1c8]
0000000000204558	mov	x0, x21
000000000020455c	mov	x1, x22
0000000000204560	mov	w2, #0x1
0000000000204564	blr	x8
0000000000204568	cmp	x20, x19
000000000020456c	b.eq	0x204580
0000000000204570	ldr	x1, [x19], #0x8
0000000000204574	mov	x0, x20
0000000000204578	mov	x2, x19
000000000020457c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SM_
0000000000204580	ldp	x29, x30, [sp, #0x40]
0000000000204584	ldp	x20, x19, [sp, #0x30]
0000000000204588	ldp	x22, x21, [sp, #0x20]
000000000020458c	ldp	x24, x23, [sp, #0x10]
0000000000204590	add	sp, sp, #0x50
0000000000204594	ret
0000000000204598	mov	x19, x0
000000000020459c	mov	x0, x22
00000000002045a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002045a4	mov	x0, x19
00000000002045a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::Delete()`

- **符号原名**：`__ZN8CDObject6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000002050d0	sub	sp, sp, #0x40
00000000002050d4	stp	x20, x19, [sp, #0x20]
00000000002050d8	stp	x29, x30, [sp, #0x30]
00000000002050dc	add	x29, sp, #0x30
00000000002050e0	ldrb	w8, [x0, #0x38]
00000000002050e4	cbnz	w8, 0x2051e4
00000000002050e8	mov	x19, x0
00000000002050ec	mov	w8, #0x1
00000000002050f0	strb	w8, [x0, #0x38]
00000000002050f4	ldr	x0, [x0, #0x70]
00000000002050f8	cbz	x0, 0x205110
00000000002050fc	ldr	x8, [x0]
0000000000205100	ldr	x8, [x8, #0x10]
0000000000205104	mov	x1, x19
0000000000205108	mov	w2, #0x4
000000000020510c	blr	x8
0000000000205110	ldr	x8, [x19]
0000000000205114	ldr	x8, [x8, #0x430]
0000000000205118	mov	x0, x19
000000000020511c	blr	x8
0000000000205120	ldr	x8, [x19, #0x70]
0000000000205124	cbz	x8, 0x2051d4
0000000000205128	ldr	x8, [x8, #0x8]
000000000020512c	ldr	w8, [x8, #0x274]
0000000000205130	cmp	w8, #0x0
0000000000205134	b.gt	0x205164
0000000000205138	ldr	x8, [x19]
000000000020513c	ldr	x8, [x8, #0x438]
0000000000205140	mov	x0, x19
0000000000205144	blr	x8
0000000000205148	cbz	x0, 0x205164
000000000020514c	mov	x1, x0
0000000000205150	ldr	x8, [x19]
0000000000205154	ldr	x8, [x8, #0x1c8]
0000000000205158	mov	x0, x19
000000000020515c	mov	w2, #0x1
0000000000205160	blr	x8
0000000000205164	ldr	x8, [x19, #0x70]
0000000000205168	cbz	x8, 0x2051d4
000000000020516c	ldr	x8, [x19]
0000000000205170	ldr	x8, [x8, #0x1c0]
0000000000205174	mov	x0, x19
0000000000205178	blr	x8
000000000020517c	ldr	x20, [x19, #0x70]
0000000000205180	ldr	x8, [x19]
0000000000205184	ldr	x9, [x8, #0x1d0]
0000000000205188	mov	x8, sp
000000000020518c	mov	x0, x19
0000000000205190	blr	x9
0000000000205194	mov	x1, sp
0000000000205198	mov	x0, x20
000000000020519c	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
00000000002051a0	ldr	x8, [x19]
00000000002051a4	ldr	x8, [x8, #0xb0]
00000000002051a8	mov	x0, x19
00000000002051ac	blr	x8
00000000002051b0	ldr	x0, [x19, #0x70]
00000000002051b4	mov	x1, x19
00000000002051b8	bl	__ZN4Page12RemoveObjectEP8CDObject
00000000002051bc	ldr	x8, [x19, #0x70]
00000000002051c0	cbz	x8, 0x2051d4
00000000002051c4	ldr	x8, [x8, #0x8]
00000000002051c8	ldr	w8, [x8, #0x274]
00000000002051cc	cmp	w8, #0x1
00000000002051d0	b.lt	0x2051e4
00000000002051d4	ldr	x8, [x19]
00000000002051d8	ldr	x8, [x8, #0x8]
00000000002051dc	mov	x0, x19
00000000002051e0	blr	x8
00000000002051e4	ldp	x29, x30, [sp, #0x30]
00000000002051e8	ldp	x20, x19, [sp, #0x20]
00000000002051ec	add	sp, sp, #0x40
00000000002051f0	ret
```

### `CDObject::GetSelectedColorSet() const`

- **符号原名**：`__ZNK8CDObject19GetSelectedColorSetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
0000000000201604	sub	sp, sp, #0x50
0000000000201608	stp	x22, x21, [sp, #0x20]
000000000020160c	stp	x20, x19, [sp, #0x30]
0000000000201610	stp	x29, x30, [sp, #0x40]
0000000000201614	add	x29, sp, #0x40
0000000000201618	mov	x20, x0
000000000020161c	mov	x19, x8
0000000000201620	str	xzr, [x8, #0x10]
0000000000201624	str	xzr, [x8, #0x8]!
0000000000201628	str	x8, [x19]
000000000020162c	ldr	x8, [x0]
0000000000201630	ldr	x9, [x8, #0x308]
0000000000201634	add	x8, sp, #0x8
0000000000201638	blr	x9
000000000020163c	add	x1, sp, #0x8
0000000000201640	add	x2, sp, #0x8
0000000000201644	mov	x0, x19
0000000000201648	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000020164c	ldr	x8, [x20, #0xc0]
0000000000201650	cbz	x8, 0x2016dc
0000000000201654	ldr	x22, [x20, #0xb0]
0000000000201658	add	x21, x20, #0xb8
000000000020165c	cmp	x22, x21
0000000000201660	b.eq	0x2016dc
0000000000201664	add	x8, sp, #0x8
0000000000201668	add	x20, x8, #0x8
000000000020166c	ldr	x0, [x22, #0x20]
0000000000201670	ldrb	w8, [x0, #0x3c]
0000000000201674	cbz	w8, 0x2016a4
0000000000201678	ldr	x8, [x0]
000000000020167c	ldr	x9, [x8, #0x310]
0000000000201680	add	x8, sp, #0x8
0000000000201684	blr	x9
0000000000201688	ldr	x1, [sp, #0x8]
000000000020168c	mov	x0, x19
0000000000201690	mov	x2, x20
0000000000201694	bl	__ZNSt3__13setI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE6insertB8ue170006INS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
0000000000201698	ldr	x1, [sp, #0x10]
000000000020169c	add	x0, sp, #0x8
00000000002016a0	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000002016a4	ldr	x9, [x22, #0x8]
00000000002016a8	cbz	x9, 0x2016bc
00000000002016ac	mov	x8, x9
00000000002016b0	ldr	x9, [x9]
00000000002016b4	cbnz	x9, 0x2016ac
00000000002016b8	b	0x2016d0
00000000002016bc	ldr	x8, [x22, #0x10]
00000000002016c0	ldr	x9, [x8]
00000000002016c4	cmp	x9, x22
00000000002016c8	mov	x22, x8
00000000002016cc	b.ne	0x2016bc
00000000002016d0	mov	x22, x8
00000000002016d4	cmp	x8, x21
00000000002016d8	b.ne	0x20166c
00000000002016dc	ldp	x29, x30, [sp, #0x40]
00000000002016e0	ldp	x20, x19, [sp, #0x30]
00000000002016e4	ldp	x22, x21, [sp, #0x20]
00000000002016e8	add	sp, sp, #0x50
00000000002016ec	ret
00000000002016f0	b	0x201708
00000000002016f4	mov	x20, x0
00000000002016f8	ldr	x1, [sp, #0x10]
00000000002016fc	add	x0, sp, #0x8
0000000000201700	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000201704	b	0x20170c
0000000000201708	mov	x20, x0
000000000020170c	ldr	x1, [x19, #0x8]
0000000000201710	mov	x0, x19
0000000000201714	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000201718	mov	x0, x20
000000000020171c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::IsHittingAdjustmentPoint(cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK8CDObject24IsHittingAdjustmentPointERKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000020361c	sub	sp, sp, #0x60
0000000000203620	stp	x24, x23, [sp, #0x20]
0000000000203624	stp	x22, x21, [sp, #0x30]
0000000000203628	stp	x20, x19, [sp, #0x40]
000000000020362c	stp	x29, x30, [sp, #0x50]
0000000000203630	add	x29, sp, #0x50
0000000000203634	mov	x8, x3
0000000000203638	mov	x19, x1
000000000020363c	mov	x20, x0
0000000000203640	stp	xzr, xzr, [sp, #0x8]
0000000000203644	str	xzr, [sp, #0x18]
0000000000203648	ldr	x9, [x0]
000000000020364c	ldr	x9, [x9, #0x2a8]
0000000000203650	add	x3, sp, #0x8
0000000000203654	mov	x1, x2
0000000000203658	mov	x2, x8
000000000020365c	blr	x9
0000000000203660	ldp	x21, x8, [sp, #0x8]
0000000000203664	cmp	x21, x8
0000000000203668	b.eq	0x2036d8
000000000020366c	adrp	x22, 1042 ; 0x615000
0000000000203670	add	x22, x22, #0x2ed ; literal pool for: "tolerance"
0000000000203674	ldr	x23, [x20, #0x78]
0000000000203678	mov	x0, x22
000000000020367c	bl	__Z14GetPrefIntegerPKc
0000000000203680	scvtf	d0, w0
0000000000203684	ldr	d1, [x23, #0x8]
0000000000203688	fmul	d0, d1, d0
000000000020368c	ldr	d1, [x21]
0000000000203690	ldr	d2, [x19]
0000000000203694	fsub	d2, d1, d2
0000000000203698	fcmp	d2, d0
000000000020369c	fneg	d1, d0
00000000002036a0	fccmp	d2, d1, #0x4, mi
00000000002036a4	b.le	0x2036c0
00000000002036a8	ldr	d2, [x21, #0x8]
00000000002036ac	ldr	d3, [x19, #0x8]
00000000002036b0	fsub	d2, d2, d3
00000000002036b4	fcmp	d2, d0
00000000002036b8	fccmp	d2, d1, #0x4, mi
00000000002036bc	b.gt	0x2036e4
00000000002036c0	add	x21, x21, #0x18
00000000002036c4	ldr	x8, [sp, #0x10]
00000000002036c8	cmp	x21, x8
00000000002036cc	b.ne	0x203674
00000000002036d0	mov	w19, #0x0
00000000002036d4	b	0x2036e8
00000000002036d8	mov	w19, #0x0
00000000002036dc	cbnz	x21, 0x2036f0
00000000002036e0	b	0x2036fc
00000000002036e4	mov	w19, #0x1
00000000002036e8	ldr	x21, [sp, #0x8]
00000000002036ec	cbz	x21, 0x2036fc
00000000002036f0	str	x21, [sp, #0x10]
00000000002036f4	mov	x0, x21
00000000002036f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002036fc	mov	x0, x19
0000000000203700	ldp	x29, x30, [sp, #0x50]
0000000000203704	ldp	x20, x19, [sp, #0x40]
0000000000203708	ldp	x22, x21, [sp, #0x30]
000000000020370c	ldp	x24, x23, [sp, #0x20]
0000000000203710	add	sp, sp, #0x60
0000000000203714	ret
0000000000203718	b	0x20371c
000000000020371c	mov	x19, x0
0000000000203720	ldr	x0, [sp, #0x8]
0000000000203724	cbz	x0, 0x203730
0000000000203728	str	x0, [sp, #0x10]
000000000020372c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000203730	mov	x0, x19
0000000000203734	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::DisplayPopupTip()`

- **符号原名**：`__ZN8CDObject15DisplayPopupTipEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000002026a8	sub	sp, sp, #0xc0
00000000002026ac	stp	x22, x21, [sp, #0x90]
00000000002026b0	stp	x20, x19, [sp, #0xa0]
00000000002026b4	stp	x29, x30, [sp, #0xb0]
00000000002026b8	add	x29, sp, #0xb0
00000000002026bc	mov	x19, x0
00000000002026c0	ldr	x8, [x0]
00000000002026c4	ldr	x9, [x8, #0xa8]
00000000002026c8	add	x8, sp, #0x30
00000000002026cc	blr	x9
00000000002026d0	mov	x20, sp
00000000002026d4	mov	x8, sp
00000000002026d8	add	x0, sp, #0x30
00000000002026dc	bl	__ZNK19CDObjectDescription16GetTextOnlyLinesEv
00000000002026e0	ldp	x21, x22, [sp]
00000000002026e4	str	x20, [sp, #0x20]
00000000002026e8	add	x0, sp, #0x20
00000000002026ec	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002026f0	cmp	x21, x22
00000000002026f4	b.eq	0x202748
00000000002026f8	ldr	x8, [x19, #0x70]
00000000002026fc	ldr	x20, [x8, #0x2b0]
0000000000202700	ldr	x8, [x19]
0000000000202704	ldr	x9, [x8, #0x208]
0000000000202708	mov	x8, sp
000000000020270c	mov	x0, x19
0000000000202710	blr	x9
0000000000202714	add	x8, sp, #0x20
0000000000202718	mov	x1, sp
000000000020271c	mov	x0, x20
0000000000202720	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
0000000000202724	ldr	x0, [x19, #0x70]
0000000000202728	bl	__ZNK4Page7GetPortEv
000000000020272c	adrp	x3, 1230 ; 0x6d0000
0000000000202730	add	x3, x3, #0xae8
0000000000202734	add	x1, sp, #0x20
0000000000202738	add	x2, sp, #0x30
000000000020273c	bl	__ZN10CwPopupTip7SCreateER10CwPortBaseRKN2cs12RectTemplateIiEERK19CDObjectDescriptionRPS_
0000000000202740	adrp	x8, 1230 ; 0x6d0000
0000000000202744	str	x0, [x8, #0xae8]
0000000000202748	add	x8, sp, #0x30
000000000020274c	add	x8, x8, #0x48
0000000000202750	str	x8, [sp]
0000000000202754	mov	x0, sp
0000000000202758	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000020275c	ldrsb	w8, [sp, #0x77]
0000000000202760	tbz	w8, #0x1f, 0x20276c
0000000000202764	ldr	x0, [sp, #0x60]
0000000000202768	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020276c	ldrsb	w8, [sp, #0x5f]
0000000000202770	tbz	w8, #0x1f, 0x20277c
0000000000202774	ldr	x0, [sp, #0x48]
0000000000202778	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020277c	add	x8, sp, #0x30
0000000000202780	str	x8, [sp]
0000000000202784	mov	x0, sp
0000000000202788	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000020278c	ldp	x29, x30, [sp, #0xb0]
0000000000202790	ldp	x20, x19, [sp, #0xa0]
0000000000202794	ldp	x22, x21, [sp, #0x90]
0000000000202798	add	sp, sp, #0xc0
000000000020279c	ret
00000000002027a0	b	0x2027a8
00000000002027a4	b	0x2027a8
00000000002027a8	mov	x19, x0
00000000002027ac	add	x0, sp, #0x30
00000000002027b0	bl	__ZN19CDObjectDescriptionD1Ev
00000000002027b4	mov	x0, x19
00000000002027b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::RecalculateTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool) const`

- **符号原名**：`__ZNK8CDObject14RecalculateTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
0000000000201814	sub	sp, sp, #0x50
0000000000201818	stp	x22, x21, [sp, #0x20]
000000000020181c	stp	x20, x19, [sp, #0x30]
0000000000201820	stp	x29, x30, [sp, #0x40]
0000000000201824	add	x29, sp, #0x40
0000000000201828	mov	x19, x2
000000000020182c	mov	x21, x0
0000000000201830	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000201834	cbz	x21, 0x201904
0000000000201838	mov	x20, x0
000000000020183c	cbz	x0, 0x201904
0000000000201840	ldrsb	w8, [x20, #0x107]
0000000000201844	tbnz	w8, #0x1f, 0x201854
0000000000201848	and	x8, x8, #0xff
000000000020184c	cbnz	x8, 0x20185c
0000000000201850	b	0x20189c
0000000000201854	ldr	x8, [x20, #0xf8]
0000000000201858	cbz	x8, 0x20189c
000000000020185c	ldr	x8, [x21, #0x70]
0000000000201860	cbz	x8, 0x20189c
0000000000201864	ldr	x8, [x8, #0x8]
0000000000201868	ldrb	w8, [x8, #0x270]
000000000020186c	cbz	w8, 0x20189c
0000000000201870	mov	x8, sp
0000000000201874	mov	x0, x20
0000000000201878	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
000000000020187c	ldr	x8, [x21, #0x70]
0000000000201880	ldr	x22, [x8, #0x8]
0000000000201884	add	x0, x22, #0x90
0000000000201888	add	x8, sp, #0x10
000000000020188c	mov	x1, sp
0000000000201890	bl	__ZN2csorERKNS_12RectTemplateIiEES3_
0000000000201894	ldr	q0, [sp, #0x10]
0000000000201898	str	q0, [x22, #0x90]
000000000020189c	ldrb	w8, [x20, #0x3c]
00000000002018a0	cbz	w8, 0x2018f8
00000000002018a4	ldrsb	w8, [x20, #0x107]
00000000002018a8	tbnz	w8, #0x1f, 0x2018b8
00000000002018ac	and	x8, x8, #0xff
00000000002018b0	cbnz	x8, 0x2018c0
00000000002018b4	b	0x2018f8
00000000002018b8	ldr	x8, [x20, #0xf8]
00000000002018bc	cbz	x8, 0x2018f8
00000000002018c0	ldrb	w8, [x20, #0x39]
00000000002018c4	cbz	w8, 0x2018d8
00000000002018c8	ldr	x8, [x20]
00000000002018cc	ldr	x8, [x8, #0x1c0]
00000000002018d0	mov	x0, x20
00000000002018d4	blr	x8
00000000002018d8	ldr	x8, [x21]
00000000002018dc	ldr	x8, [x8, #0xb0]
00000000002018e0	mov	x0, x21
00000000002018e4	blr	x8
00000000002018e8	ldr	x8, [x20]
00000000002018ec	ldr	x8, [x8, #0xb0]
00000000002018f0	mov	x0, x20
00000000002018f4	blr	x8
00000000002018f8	cbz	w19, 0x201904
00000000002018fc	ldr	x8, [x20, #0x108]
0000000000201900	str	x8, [x20, #0x110]
0000000000201904	ldp	x29, x30, [sp, #0x40]
0000000000201908	ldp	x20, x19, [sp, #0x30]
000000000020190c	ldp	x22, x21, [sp, #0x20]
0000000000201910	add	sp, sp, #0x50
0000000000201914	ret
```

### `CDObject::SetVisible(bool)`

- **符号原名**：`__ZN8CDObject10SetVisibleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
0000000000200664	sub	sp, sp, #0x50
0000000000200668	stp	x22, x21, [sp, #0x20]
000000000020066c	stp	x20, x19, [sp, #0x30]
0000000000200670	stp	x29, x30, [sp, #0x40]
0000000000200674	add	x29, sp, #0x40
0000000000200678	ldrb	w8, [x0, #0x3c]
000000000020067c	cmp	w8, w1
0000000000200680	b.eq	0x20073c
0000000000200684	mov	x20, x1
0000000000200688	mov	x19, x0
000000000020068c	mov	w0, #0x28
0000000000200690	bl	0x5759bc ; symbol stub for: __Znwm
0000000000200694	mov	x21, x0
0000000000200698	ldr	x8, [x19, #0x70]
000000000020069c	ldr	x1, [x8, #0x8]
00000000002006a0	mov	w2, #0xfa
00000000002006a4	bl	__ZN11UndoCommandC2EP11DocumentMaci
00000000002006a8	adrp	x8, 1171 ; 0x693000
00000000002006ac	add	x8, x8, #0x958
00000000002006b0	str	x8, [x21]
00000000002006b4	str	x19, [x21, #0x18]
00000000002006b8	ldrb	w8, [x19, #0x3c]
00000000002006bc	strb	w8, [x21, #0x20]
00000000002006c0	ldr	x8, [x19]
00000000002006c4	ldr	x8, [x8, #0x1c8]
00000000002006c8	mov	x0, x19
00000000002006cc	mov	x1, x21
00000000002006d0	mov	w2, #0x1
00000000002006d4	blr	x8
00000000002006d8	tbnz	w20, #0x0, 0x200700
00000000002006dc	ldr	x8, [x19, #0x18]
00000000002006e0	cbnz	x8, 0x2006ec
00000000002006e4	ldrb	w8, [x19, #0x20]
00000000002006e8	cbz	w8, 0x200700
00000000002006ec	ldr	x8, [x19]
00000000002006f0	ldr	x8, [x8, #0x10]
00000000002006f4	mov	x0, x19
00000000002006f8	mov	w1, #0x0
00000000002006fc	blr	x8
0000000000200700	strb	w20, [x19, #0x3c]
0000000000200704	adrp	x8, 1292 ; 0x70c000
0000000000200708	add	x8, x8, #0x768
000000000020070c	ldrh	w8, [x8]
0000000000200710	cbnz	w8, 0x20073c
0000000000200714	ldr	x20, [x19, #0x70]
0000000000200718	cbz	x20, 0x20073c
000000000020071c	ldr	x8, [x19]
0000000000200720	ldr	x9, [x8, #0x1e0]
0000000000200724	mov	x8, sp
0000000000200728	mov	x0, x19
000000000020072c	blr	x9
0000000000200730	mov	x1, sp
0000000000200734	mov	x0, x20
0000000000200738	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
000000000020073c	ldp	x29, x30, [sp, #0x40]
0000000000200740	ldp	x20, x19, [sp, #0x30]
0000000000200744	ldp	x22, x21, [sp, #0x20]
0000000000200748	add	sp, sp, #0x50
000000000020074c	ret
0000000000200750	mov	x19, x0
0000000000200754	mov	x0, x21
0000000000200758	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020075c	mov	x0, x19
0000000000200760	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::GetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000201720	stp	x24, x23, [sp, #-0x40]!
0000000000201724	stp	x22, x21, [sp, #0x10]
0000000000201728	stp	x20, x19, [sp, #0x20]
000000000020172c	stp	x29, x30, [sp, #0x30]
0000000000201730	add	x29, sp, #0x30
0000000000201734	ldr	x23, [x0, #0xb0]
0000000000201738	add	x22, x0, #0xb8
000000000020173c	cmp	x23, x22
0000000000201740	b.eq	0x2017f8
0000000000201744	ldrb	w8, [x1, #0x17]
0000000000201748	sxtb	w9, w8
000000000020174c	cmp	w9, #0x0
0000000000201750	ldp	x10, x9, [x1]
0000000000201754	csel	x19, x9, x8, lt
0000000000201758	csel	x20, x10, x1, lt
000000000020175c	ldr	x21, [x23, #0x20]
0000000000201760	ldrb	w8, [x21, #0x25f]
0000000000201764	sxtb	w9, w8
0000000000201768	ldr	x10, [x21, #0x250]
000000000020176c	cmp	w9, #0x0
0000000000201770	csel	x9, x10, x8, lt
0000000000201774	cmp	x9, x19
0000000000201778	b.ne	0x2017c0
000000000020177c	tbnz	w8, #0x7, 0x2017ac
0000000000201780	cbz	x19, 0x2017fc
0000000000201784	mov	x9, #0x0
0000000000201788	add	x10, x21, x9
000000000020178c	ldrb	w10, [x10, #0x248]
0000000000201790	ldrb	w11, [x20, x9]
0000000000201794	cmp	w10, w11
0000000000201798	b.ne	0x2017c0
000000000020179c	add	x9, x9, #0x1
00000000002017a0	cmp	x8, x9
00000000002017a4	b.ne	0x201788
00000000002017a8	b	0x2017fc
00000000002017ac	ldr	x0, [x21, #0x248]
00000000002017b0	mov	x1, x20
00000000002017b4	mov	x2, x19
00000000002017b8	bl	0x575e84 ; symbol stub for: _memcmp
00000000002017bc	cbz	w0, 0x2017fc
00000000002017c0	ldr	x9, [x23, #0x8]
00000000002017c4	cbz	x9, 0x2017d8
00000000002017c8	mov	x8, x9
00000000002017cc	ldr	x9, [x9]
00000000002017d0	cbnz	x9, 0x2017c8
00000000002017d4	b	0x2017ec
00000000002017d8	ldr	x8, [x23, #0x10]
00000000002017dc	ldr	x9, [x8]
00000000002017e0	cmp	x9, x23
00000000002017e4	mov	x23, x8
00000000002017e8	b.ne	0x2017d8
00000000002017ec	mov	x23, x8
00000000002017f0	cmp	x8, x22
00000000002017f4	b.ne	0x20175c
00000000002017f8	mov	x21, #0x0
00000000002017fc	mov	x0, x21
0000000000201800	ldp	x29, x30, [sp, #0x30]
0000000000201804	ldp	x20, x19, [sp, #0x20]
0000000000201808	ldp	x22, x21, [sp, #0x10]
000000000020180c	ldp	x24, x23, [sp], #0x40
0000000000201810	ret
```

### `CDObject::GetDescription() const`

- **符号原名**：`__ZNK8CDObject14GetDescriptionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000202cb0	sub	sp, sp, #0x60
0000000000202cb4	stp	x22, x21, [sp, #0x30]
0000000000202cb8	stp	x20, x19, [sp, #0x40]
0000000000202cbc	stp	x29, x30, [sp, #0x50]
0000000000202cc0	add	x29, sp, #0x50
0000000000202cc4	mov	x19, x8
0000000000202cc8	movi.2d	v0, #0000000000000000
0000000000202ccc	stp	q0, q0, [x8, #0x40]
0000000000202cd0	stp	q0, q0, [x8, #0x20]
0000000000202cd4	stp	q0, q0, [x8]
0000000000202cd8	add	x8, sp, #0x18
0000000000202cdc	bl	__ZNK8CDObject9GetErrorsEv
0000000000202ce0	ldp	x20, x21, [sp, #0x18]
0000000000202ce4	cmp	x20, x21
0000000000202ce8	b.eq	0x202d3c
0000000000202cec	ldrsb	w8, [x20, #0x2f]
0000000000202cf0	tbnz	w8, #0x1f, 0x202d0c
0000000000202cf4	add	x8, x20, #0x18
0000000000202cf8	ldr	q0, [x8]
0000000000202cfc	ldr	x8, [x8, #0x10]
0000000000202d00	str	x8, [sp, #0x10]
0000000000202d04	str	q0, [sp]
0000000000202d08	b	0x202d18
0000000000202d0c	ldp	x1, x2, [x20, #0x18]
0000000000202d10	mov	x0, sp
0000000000202d14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000202d18	mov	x1, sp
0000000000202d1c	mov	x0, x19
0000000000202d20	bl	__ZN19CDObjectDescription15AddTextOnlyLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000202d24	ldrsb	w8, [sp, #0x17]
0000000000202d28	tbz	w8, #0x1f, 0x202d34
0000000000202d2c	ldr	x0, [sp]
0000000000202d30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000202d34	add	x20, x20, #0x30
0000000000202d38	b	0x202ce4
0000000000202d3c	add	x8, sp, #0x18
0000000000202d40	str	x8, [sp]
0000000000202d44	mov	x0, sp
0000000000202d48	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000202d4c	ldp	x29, x30, [sp, #0x50]
0000000000202d50	ldp	x20, x19, [sp, #0x40]
0000000000202d54	ldp	x22, x21, [sp, #0x30]
0000000000202d58	add	sp, sp, #0x60
0000000000202d5c	ret
0000000000202d60	mov	x20, x0
0000000000202d64	b	0x202d94
0000000000202d68	mov	x20, x0
0000000000202d6c	b	0x202d84
0000000000202d70	mov	x20, x0
0000000000202d74	ldrsb	w8, [sp, #0x17]
0000000000202d78	tbz	w8, #0x1f, 0x202d84
0000000000202d7c	ldr	x0, [sp]
0000000000202d80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000202d84	add	x8, sp, #0x18
0000000000202d88	str	x8, [sp]
0000000000202d8c	mov	x0, sp
0000000000202d90	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000202d94	mov	x0, x19
0000000000202d98	bl	__ZN19CDObjectDescriptionD1Ev
0000000000202d9c	mov	x0, x20
0000000000202da0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::InvalidateHighlighting() const`

- **符号原名**：`__ZNK8CDObject22InvalidateHighlightingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000002029f0	sub	sp, sp, #0x80
00000000002029f4	stp	x20, x19, [sp, #0x60]
00000000002029f8	stp	x29, x30, [sp, #0x70]
00000000002029fc	add	x29, sp, #0x70
0000000000202a00	mov	x19, x0
0000000000202a04	ldr	x8, [x0]
0000000000202a08	ldr	x8, [x8, #0xc0]
0000000000202a0c	blr	x8
0000000000202a10	cbz	w0, 0x202ab8
0000000000202a14	ldrb	w8, [x19, #0x38]
0000000000202a18	cbnz	w8, 0x202ab8
0000000000202a1c	ldr	x8, [x19]
0000000000202a20	ldr	x8, [x8, #0x400]
0000000000202a24	mov	x0, x19
0000000000202a28	blr	x8
0000000000202a2c	ldr	x8, [x19]
0000000000202a30	ldr	x8, [x8, #0x408]
0000000000202a34	mov	x0, x19
0000000000202a38	blr	x8
0000000000202a3c	ldr	x20, [x19, #0x70]
0000000000202a40	mov	x0, x20
0000000000202a44	bl	__ZNK4Page7GetPortEv
0000000000202a48	mov	x2, x0
0000000000202a4c	mov	x0, sp
0000000000202a50	mov	x1, x20
0000000000202a54	bl	__ZN17ObjectHighlighterC2EP4PageP10CwPortBase
0000000000202a58	adrp	x8, 1191 ; 0x6a9000
0000000000202a5c	add	x8, x8, #0xd08
0000000000202a60	add	x8, x8, #0x10
0000000000202a64	str	x8, [sp]
0000000000202a68	mov	x0, sp
0000000000202a6c	mov	w1, #0x0
0000000000202a70	bl	__ZN17ObjectHighlighter17SetDrawOnDestructEb
0000000000202a74	ldr	x8, [x19, #0x70]
0000000000202a78	ldr	x0, [x8, #0x8]
0000000000202a7c	mov	x1, sp
0000000000202a80	mov	x2, x19
0000000000202a84	mov	w3, #0x1
0000000000202a88	bl	__ZN12DocumentBase24DrawObjectAssignmentFlagERK21ObjectHighlighterBasePK8CDObjectb
0000000000202a8c	ldr	x8, [x19, #0x70]
0000000000202a90	ldr	x20, [x8, #0x8]
0000000000202a94	mov	x0, x19
0000000000202a98	bl	__ZNK8CDObject11GetFragmentEv
0000000000202a9c	mov	x2, x0
0000000000202aa0	mov	x1, sp
0000000000202aa4	mov	x0, x20
0000000000202aa8	mov	w3, #0x1
0000000000202aac	bl	__ZN12DocumentBase24DrawObjectAssignmentFlagERK21ObjectHighlighterBasePK8CDObjectb
0000000000202ab0	mov	x0, sp
0000000000202ab4	bl	__ZN17ObjectHighlighterD2Ev
0000000000202ab8	ldp	x29, x30, [sp, #0x70]
0000000000202abc	ldp	x20, x19, [sp, #0x60]
0000000000202ac0	add	sp, sp, #0x80
0000000000202ac4	ret
0000000000202ac8	mov	x19, x0
0000000000202acc	mov	x0, sp
0000000000202ad0	bl	__ZN17ObjectHighlighterD2Ev
0000000000202ad4	mov	x0, x19
0000000000202ad8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::InvalidateHighlightingSelf() const`

- **符号原名**：`__ZNK8CDObject26InvalidateHighlightingSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
0000000000202b34	sub	sp, sp, #0x50
0000000000202b38	stp	d9, d8, [sp, #0x10]
0000000000202b3c	stp	x22, x21, [sp, #0x20]
0000000000202b40	stp	x20, x19, [sp, #0x30]
0000000000202b44	stp	x29, x30, [sp, #0x40]
0000000000202b48	add	x29, sp, #0x40
0000000000202b4c	mov	x19, x0
0000000000202b50	mov	x8, sp
0000000000202b54	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000202b58	mov	x0, sp
0000000000202b5c	bl	__Z23EnforceMinimumLassoSizeRN2cs12RectTemplateIiEE
0000000000202b60	ldr	x20, [x19, #0x78]
0000000000202b64	ldr	x8, [x19]
0000000000202b68	ldr	x8, [x8, #0x50]
0000000000202b6c	mov	x0, x19
0000000000202b70	mov	w1, #0x807
0000000000202b74	blr	x8
0000000000202b78	bl	__ZNK9CDVariant8AsDoubleEv
0000000000202b7c	fmov	d8, d0
0000000000202b80	ldr	x21, [x19, #0x78]
0000000000202b84	adrp	x0, 1043 ; 0x615000
0000000000202b88	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
0000000000202b8c	bl	__Z14GetPrefIntegerPKc
0000000000202b90	scvtf	d0, w0
0000000000202b94	ldr	d1, [x21, #0x8]
0000000000202b98	fmul	d0, d1, d0
0000000000202b9c	fmov	d1, #2.00000000
0000000000202ba0	fmadd	d0, d0, d1, d8
0000000000202ba4	fcmp	d0, #0.0
0000000000202ba8	fmov	d1, #-0.50000000
0000000000202bac	fmov	d2, #0.50000000
0000000000202bb0	fcsel	d1, d2, d1, ge
0000000000202bb4	ldr	d2, [x20, #0x8]
0000000000202bb8	fcmp	d2, #0.0
0000000000202bbc	fmov	d3, #1.00000000
0000000000202bc0	fcsel	d2, d3, d2, eq
0000000000202bc4	fdiv	d0, d0, d2
0000000000202bc8	fadd	d0, d1, d0
0000000000202bcc	fcvtzs	w8, d0
0000000000202bd0	ldr	q0, [sp]
0000000000202bd4	dup.4s	v1, w8
0000000000202bd8	sub.4s	v2, v0, v1
0000000000202bdc	add.4s	v0, v0, v1
0000000000202be0	mov.d	v2[1], v0[1]
0000000000202be4	str	q2, [sp]
0000000000202be8	ldr	x0, [x19, #0x70]
0000000000202bec	bl	__ZNK4Page7GetPortEv
0000000000202bf0	ldr	x8, [x0]
0000000000202bf4	ldr	x8, [x8, #0xb0]
0000000000202bf8	mov	x1, sp
0000000000202bfc	blr	x8
0000000000202c00	ldp	x29, x30, [sp, #0x40]
0000000000202c04	ldp	x20, x19, [sp, #0x30]
0000000000202c08	ldp	x22, x21, [sp, #0x20]
0000000000202c0c	ldp	d9, d8, [sp, #0x10]
0000000000202c10	add	sp, sp, #0x50
0000000000202c14	ret
```

### `CDObject::GetBoundsAsPoly(cs::RectTemplate<double> const&) const`

- **符号原名**：`__ZNK8CDObject15GetBoundsAsPolyERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
0000000000203ec4	sub	sp, sp, #0x40
0000000000203ec8	stp	x20, x19, [sp, #0x20]
0000000000203ecc	stp	x29, x30, [sp, #0x30]
0000000000203ed0	add	x29, sp, #0x30
0000000000203ed4	mov	x20, x1
0000000000203ed8	mov	x19, x8
0000000000203edc	ldr	x1, [x0, #0x78]
0000000000203ee0	mov	x0, x8
0000000000203ee4	bl	__ZN6CwPolyC1EPK8DocScale
0000000000203ee8	ldur	q0, [x20, #0x8]
0000000000203eec	str	q0, [sp]
0000000000203ef0	str	xzr, [sp, #0x10]
0000000000203ef4	mov	x1, sp
0000000000203ef8	mov	x0, x19
0000000000203efc	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000203f00	ldr	q0, [x20]
0000000000203f04	ext.16b	v0, v0, v0, #0x8
0000000000203f08	str	q0, [sp]
0000000000203f0c	str	xzr, [sp, #0x10]
0000000000203f10	mov	x1, sp
0000000000203f14	mov	x0, x19
0000000000203f18	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000203f1c	ldr	d0, [x20, #0x18]
0000000000203f20	ldr	d1, [x20]
0000000000203f24	stp	d0, d1, [sp]
0000000000203f28	str	xzr, [sp, #0x10]
0000000000203f2c	mov	x1, sp
0000000000203f30	mov	x0, x19
0000000000203f34	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000203f38	ldr	q0, [x20, #0x10]
0000000000203f3c	ext.16b	v0, v0, v0, #0x8
0000000000203f40	str	q0, [sp]
0000000000203f44	str	xzr, [sp, #0x10]
0000000000203f48	mov	x1, sp
0000000000203f4c	mov	x0, x19
0000000000203f50	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000203f54	ldur	q0, [x20, #0x8]
0000000000203f58	str	q0, [sp]
0000000000203f5c	str	xzr, [sp, #0x10]
0000000000203f60	mov	x1, sp
0000000000203f64	mov	x0, x19
0000000000203f68	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000203f6c	ldp	x29, x30, [sp, #0x30]
0000000000203f70	ldp	x20, x19, [sp, #0x20]
0000000000203f74	add	sp, sp, #0x40
0000000000203f78	ret
0000000000203f7c	b	0x203f8c
0000000000203f80	b	0x203f8c
0000000000203f84	b	0x203f8c
0000000000203f88	b	0x203f8c
0000000000203f8c	mov	x20, x0
0000000000203f90	ldr	x0, [x19]
0000000000203f94	cbz	x0, 0x203fa0
0000000000203f98	str	x0, [x19, #0x8]
0000000000203f9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000203fa0	mov	x0, x20
0000000000203fa4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::UndoByObject(UndoCommand*, bool)`

- **符号原名**：`__ZN8CDObject12UndoByObjectEP11UndoCommandb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000002022ac	sub	sp, sp, #0x40
00000000002022b0	stp	x22, x21, [sp, #0x10]
00000000002022b4	stp	x20, x19, [sp, #0x20]
00000000002022b8	stp	x29, x30, [sp, #0x30]
00000000002022bc	add	x29, sp, #0x30
00000000002022c0	mov	x20, x2
00000000002022c4	mov	x19, x1
00000000002022c8	mov	x21, x0
00000000002022cc	ldr	x0, [x0, #0x68]
00000000002022d0	cbz	x0, 0x2022f8
00000000002022d4	ldr	x8, [x0]
00000000002022d8	ldr	x3, [x8, #0x1c8]
00000000002022dc	mov	x1, x19
00000000002022e0	mov	x2, x20
00000000002022e4	ldp	x29, x30, [sp, #0x30]
00000000002022e8	ldp	x20, x19, [sp, #0x20]
00000000002022ec	ldp	x22, x21, [sp, #0x10]
00000000002022f0	add	sp, sp, #0x40
00000000002022f4	br	x3
00000000002022f8	ldr	x8, [x21, #0x70]
00000000002022fc	cbz	x8, 0x202340
0000000000202300	ldr	x0, [x8, #0x8]
0000000000202304	ldrb	w9, [x0, #0x270]
0000000000202308	cbnz	w9, 0x202330
000000000020230c	add	x0, x8, #0xc8
0000000000202310	str	x21, [sp, #0x8]
0000000000202314	add	x1, sp, #0x8
0000000000202318	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000020231c	ldr	x8, [x21, #0x70]
0000000000202320	add	x9, x8, #0xd0
0000000000202324	cmp	x9, x0
0000000000202328	b.eq	0x202340
000000000020232c	ldr	x0, [x8, #0x8]
0000000000202330	mov	x1, x19
0000000000202334	mov	x2, x20
0000000000202338	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
000000000020233c	b	0x202354
0000000000202340	cbz	x19, 0x202354
0000000000202344	ldr	x8, [x19]
0000000000202348	ldr	x8, [x8, #0x8]
000000000020234c	mov	x0, x19
0000000000202350	blr	x8
0000000000202354	ldp	x29, x30, [sp, #0x30]
0000000000202358	ldp	x20, x19, [sp, #0x20]
000000000020235c	ldp	x22, x21, [sp, #0x10]
0000000000202360	add	sp, sp, #0x40
0000000000202364	ret
0000000000202368	mov	x20, x0
000000000020236c	cbz	x19, 0x202380
0000000000202370	ldr	x8, [x19]
0000000000202374	ldr	x8, [x8, #0x8]
0000000000202378	mov	x0, x19
000000000020237c	blr	x8
0000000000202380	mov	x0, x20
0000000000202384	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::GetErrors() const`

- **符号原名**：`__ZNK8CDObject9GetErrorsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000202da4	sub	sp, sp, #0x50
0000000000202da8	stp	x22, x21, [sp, #0x20]
0000000000202dac	stp	x20, x19, [sp, #0x30]
0000000000202db0	stp	x29, x30, [sp, #0x40]
0000000000202db4	add	x29, sp, #0x40
0000000000202db8	mov	x20, x0
0000000000202dbc	mov	x19, x8
0000000000202dc0	stp	xzr, xzr, [x8]
0000000000202dc4	str	xzr, [x8, #0x10]
0000000000202dc8	ldr	x0, [x0, #0x70]
0000000000202dcc	mov	x8, sp
0000000000202dd0	mov	x1, x20
0000000000202dd4	bl	__ZNK4Page17GetAnalysisErrorsERK8CDObject
0000000000202dd8	ldp	x21, x22, [sp]
0000000000202ddc	cmp	x21, x22
0000000000202de0	b.eq	0x202e24
0000000000202de4	mov	x0, x20
0000000000202de8	mov	x1, x21
0000000000202dec	bl	__ZNK8CDObject20ShouldHighlightErrorERK13AnalysisError
0000000000202df0	cbz	w0, 0x202e1c
0000000000202df4	ldp	x8, x9, [x19, #0x8]
0000000000202df8	cmp	x8, x9
0000000000202dfc	b.eq	0x202e10
0000000000202e00	mov	x0, x19
0000000000202e04	mov	x1, x21
0000000000202e08	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
0000000000202e0c	b	0x202e1c
0000000000202e10	mov	x0, x19
0000000000202e14	mov	x1, x21
0000000000202e18	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000202e1c	add	x21, x21, #0x30
0000000000202e20	b	0x202ddc
0000000000202e24	mov	x8, sp
0000000000202e28	str	x8, [sp, #0x18]
0000000000202e2c	add	x0, sp, #0x18
0000000000202e30	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000202e34	ldp	x29, x30, [sp, #0x40]
0000000000202e38	ldp	x20, x19, [sp, #0x30]
0000000000202e3c	ldp	x22, x21, [sp, #0x20]
0000000000202e40	add	sp, sp, #0x50
0000000000202e44	ret
0000000000202e48	mov	x20, x0
0000000000202e4c	b	0x202e64
0000000000202e50	mov	x20, x0
0000000000202e54	mov	x8, sp
0000000000202e58	str	x8, [sp, #0x18]
0000000000202e5c	add	x0, sp, #0x18
0000000000202e60	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000202e64	str	x19, [sp, #0x18]
0000000000202e68	add	x0, sp, #0x18
0000000000202e6c	bl	__ZNSt3__16vectorI13AnalysisErrorNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000202e70	mov	x0, x20
0000000000202e74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::BringToFront()`

- **符号原名**：`__ZN8CDObject12BringToFrontEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
0000000000203fa8	sub	sp, sp, #0x40
0000000000203fac	stp	x22, x21, [sp, #0x10]
0000000000203fb0	stp	x20, x19, [sp, #0x20]
0000000000203fb4	stp	x29, x30, [sp, #0x30]
0000000000203fb8	add	x29, sp, #0x30
0000000000203fbc	mov	x19, x0
0000000000203fc0	ldr	x8, [x0, #0x70]
0000000000203fc4	add	x0, x8, #0xc8
0000000000203fc8	str	x19, [sp, #0x8]
0000000000203fcc	add	x1, sp, #0x8
0000000000203fd0	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000203fd4	ldr	x21, [x19, #0x70]
0000000000203fd8	add	x8, x21, #0xd0
0000000000203fdc	cmp	x8, x0
0000000000203fe0	b.eq	0x204054
0000000000203fe4	mov	w0, #0x28
0000000000203fe8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000203fec	mov	x20, x0
0000000000203ff0	ldr	x1, [x21, #0x8]
0000000000203ff4	mov	w2, #0xcb
0000000000203ff8	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000203ffc	adrp	x8, 1176 ; 0x69b000
0000000000204000	add	x8, x8, #0xbe0
0000000000204004	add	x8, x8, #0x10
0000000000204008	str	x8, [x20]
000000000020400c	str	x19, [x20, #0x18]
0000000000204010	ldr	w8, [x19, #0x28]
0000000000204014	str	w8, [x20, #0x20]
0000000000204018	ldr	x8, [x19]
000000000020401c	ldr	x8, [x8, #0x1c8]
0000000000204020	mov	x0, x19
0000000000204024	mov	x1, x20
0000000000204028	mov	w2, #0x1
000000000020402c	blr	x8
0000000000204030	ldr	x0, [x19, #0x70]
0000000000204034	bl	__ZN4Page11GetMaxIndexEv
0000000000204038	add	w1, w0, #0x1
000000000020403c	mov	x0, x19
0000000000204040	bl	__ZN8CDObject8SetIndexEi
0000000000204044	ldr	x8, [x19]
0000000000204048	ldr	x8, [x8, #0xb0]
000000000020404c	mov	x0, x19
0000000000204050	blr	x8
0000000000204054	ldp	x29, x30, [sp, #0x30]
0000000000204058	ldp	x20, x19, [sp, #0x20]
000000000020405c	ldp	x22, x21, [sp, #0x10]
0000000000204060	add	sp, sp, #0x40
0000000000204064	ret
0000000000204068	mov	x19, x0
000000000020406c	mov	x0, x20
0000000000204070	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000204074	mov	x0, x19
0000000000204078	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::DeleteElectronPushingArrows()`

- **符号原名**：`__ZN8CDObject27DeleteElectronPushingArrowsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000002051f8	sub	sp, sp, #0x50
00000000002051fc	stp	x22, x21, [sp, #0x20]
0000000000205200	stp	x20, x19, [sp, #0x30]
0000000000205204	stp	x29, x30, [sp, #0x40]
0000000000205208	add	x29, sp, #0x40
000000000020520c	mov	x19, x0
0000000000205210	ldr	x8, [x0, #0x70]
0000000000205214	stp	xzr, xzr, [sp, #0x10]
0000000000205218	str	xzr, [sp, #0x8]
000000000020521c	ldp	x1, x2, [x8, #0x50]
0000000000205220	sub	x8, x2, x1
0000000000205224	asr	x3, x8, #3
0000000000205228	add	x0, sp, #0x8
000000000020522c	bl	__ZNSt3__16vectorIP7CDArrowNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000205230	ldp	x20, x21, [sp, #0x8]
0000000000205234	cmp	x20, x21
0000000000205238	b.eq	0x20528c
000000000020523c	ldr	x0, [x20]
0000000000205240	ldr	w8, [x0, #0x220]
0000000000205244	cmn	w8, #0x1
0000000000205248	b.ne	0x205258
000000000020524c	ldr	w9, [x0, #0x224]
0000000000205250	cmn	w9, #0x1
0000000000205254	b.eq	0x20527c
0000000000205258	ldr	w9, [x19, #0x2c]
000000000020525c	cmp	w8, w9
0000000000205260	b.eq	0x205270
0000000000205264	ldr	w8, [x0, #0x224]
0000000000205268	cmp	w8, w9
000000000020526c	b.ne	0x20527c
0000000000205270	ldr	x8, [x0]
0000000000205274	ldr	x8, [x8, #0x270]
0000000000205278	blr	x8
000000000020527c	add	x20, x20, #0x8
0000000000205280	cmp	x20, x21
0000000000205284	b.ne	0x20523c
0000000000205288	ldr	x20, [sp, #0x8]
000000000020528c	cbz	x20, 0x20529c
0000000000205290	str	x20, [sp, #0x10]
0000000000205294	mov	x0, x20
0000000000205298	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020529c	ldp	x29, x30, [sp, #0x40]
00000000002052a0	ldp	x20, x19, [sp, #0x30]
00000000002052a4	ldp	x22, x21, [sp, #0x20]
00000000002052a8	add	sp, sp, #0x50
00000000002052ac	ret
00000000002052b0	mov	x19, x0
00000000002052b4	ldr	x0, [sp, #0x8]
00000000002052b8	cbz	x0, 0x2052c4
00000000002052bc	str	x0, [sp, #0x10]
00000000002052c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002052c4	mov	x0, x19
00000000002052c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::RecalculateTags(bool) const`

- **符号原名**：`__ZNK8CDObject15RecalculateTagsEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000002019b8	stp	x24, x23, [sp, #-0x40]!
00000000002019bc	stp	x22, x21, [sp, #0x10]
00000000002019c0	stp	x20, x19, [sp, #0x20]
00000000002019c4	stp	x29, x30, [sp, #0x30]
00000000002019c8	add	x29, sp, #0x30
00000000002019cc	cbz	x0, 0x201a74
00000000002019d0	mov	x19, x0
00000000002019d4	ldr	x23, [x0, #0xb0]
00000000002019d8	add	x21, x0, #0xb8
00000000002019dc	cmp	x23, x21
00000000002019e0	b.eq	0x201a74
00000000002019e4	mov	x20, x1
00000000002019e8	mov	w22, #0x0
00000000002019ec	ldr	x8, [x23, #0x20]
00000000002019f0	cbz	x8, 0x201a18
00000000002019f4	add	x1, x8, #0x248
00000000002019f8	mov	x0, x19
00000000002019fc	mov	x2, x20
0000000000201a00	bl	__ZNK8CDObject14RecalculateTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000201a04	ldr	x8, [x23, #0x20]
0000000000201a08	ldrb	w8, [x8, #0x3c]
0000000000201a0c	cmp	w8, #0x0
0000000000201a10	cset	w8, ne
0000000000201a14	orr	w22, w22, w8
0000000000201a18	ldr	x9, [x23, #0x8]
0000000000201a1c	cbz	x9, 0x201a30
0000000000201a20	mov	x8, x9
0000000000201a24	ldr	x9, [x9]
0000000000201a28	cbnz	x9, 0x201a20
0000000000201a2c	b	0x201a44
0000000000201a30	ldr	x8, [x23, #0x10]
0000000000201a34	ldr	x9, [x8]
0000000000201a38	cmp	x9, x23
0000000000201a3c	mov	x23, x8
0000000000201a40	b.ne	0x201a30
0000000000201a44	mov	x23, x8
0000000000201a48	cmp	x8, x21
0000000000201a4c	b.ne	0x2019ec
0000000000201a50	tbz	w22, #0x0, 0x201a74
0000000000201a54	ldr	x8, [x19]
0000000000201a58	ldr	x1, [x8, #0xb0]
0000000000201a5c	mov	x0, x19
0000000000201a60	ldp	x29, x30, [sp, #0x30]
0000000000201a64	ldp	x20, x19, [sp, #0x20]
0000000000201a68	ldp	x22, x21, [sp, #0x10]
0000000000201a6c	ldp	x24, x23, [sp], #0x40
0000000000201a70	br	x1
0000000000201a74	ldp	x29, x30, [sp, #0x30]
0000000000201a78	ldp	x20, x19, [sp, #0x20]
0000000000201a7c	ldp	x22, x21, [sp, #0x10]
0000000000201a80	ldp	x24, x23, [sp], #0x40
0000000000201a84	ret
```

### `CDObject::SendToBack()`

- **符号原名**：`__ZN8CDObject10SendToBackEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000020407c	sub	sp, sp, #0x50
0000000000204080	stp	x22, x21, [sp, #0x20]
0000000000204084	stp	x20, x19, [sp, #0x30]
0000000000204088	stp	x29, x30, [sp, #0x40]
000000000020408c	add	x29, sp, #0x40
0000000000204090	mov	x19, x0
0000000000204094	ldr	x20, [x0, #0x70]
0000000000204098	add	x0, x20, #0x518
000000000020409c	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
00000000002040a0	ldr	x1, [x20, #0x578]
00000000002040a4	add	x21, sp, #0x8
00000000002040a8	add	x0, sp, #0x8
00000000002040ac	bl	__ZNSt3__13setIP8CDObject6CDlessNS_9allocatorIS2_EEEC2B8ue170006ERKS6_
00000000002040b0	str	x19, [sp]
00000000002040b4	add	x0, sp, #0x8
00000000002040b8	mov	x1, sp
00000000002040bc	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE14__erase_uniqueIS2_EEmRKT_
00000000002040c0	ldr	x20, [sp, #0x8]
00000000002040c4	add	x19, x21, #0x8
00000000002040c8	cmp	x20, x19
00000000002040cc	b.eq	0x204110
00000000002040d0	ldr	x0, [x20, #0x20]
00000000002040d4	bl	__ZN8CDObject12BringToFrontEv
00000000002040d8	ldr	x9, [x20, #0x8]
00000000002040dc	cbz	x9, 0x2040f0
00000000002040e0	mov	x8, x9
00000000002040e4	ldr	x9, [x9]
00000000002040e8	cbnz	x9, 0x2040e0
00000000002040ec	b	0x204104
00000000002040f0	ldr	x8, [x20, #0x10]
00000000002040f4	ldr	x9, [x8]
00000000002040f8	cmp	x9, x20
00000000002040fc	mov	x20, x8
0000000000204100	b.ne	0x2040f0
0000000000204104	mov	x20, x8
0000000000204108	cmp	x8, x19
000000000020410c	b.ne	0x2040d0
0000000000204110	ldr	x1, [sp, #0x10]
0000000000204114	add	x0, sp, #0x8
0000000000204118	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000020411c	ldp	x29, x30, [sp, #0x40]
0000000000204120	ldp	x20, x19, [sp, #0x30]
0000000000204124	ldp	x22, x21, [sp, #0x20]
0000000000204128	add	sp, sp, #0x50
000000000020412c	ret
0000000000204130	b	0x204134
0000000000204134	mov	x19, x0
0000000000204138	ldr	x1, [sp, #0x10]
000000000020413c	add	x0, sp, #0x8
0000000000204140	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000204144	mov	x0, x19
0000000000204148	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::GetLogicalBounds() const`

- **符号原名**：`__ZNK8CDObject16GetLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
0000000000202388	sub	sp, sp, #0x70
000000000020238c	stp	x22, x21, [sp, #0x40]
0000000000202390	stp	x20, x19, [sp, #0x50]
0000000000202394	stp	x29, x30, [sp, #0x60]
0000000000202398	add	x29, sp, #0x60
000000000020239c	mov	x20, x0
00000000002023a0	mov	x19, x8
00000000002023a4	ldr	x8, [x0]
00000000002023a8	ldr	x9, [x8, #0x1d8]
00000000002023ac	mov	x8, x19
00000000002023b0	blr	x9
00000000002023b4	ldr	x22, [x20, #0xb0]
00000000002023b8	add	x21, x20, #0xb8
00000000002023bc	cmp	x22, x21
00000000002023c0	b.eq	0x202440
00000000002023c4	ldr	x20, [x22, #0x20]
00000000002023c8	ldr	x8, [x20]
00000000002023cc	ldr	x8, [x8, #0xc0]
00000000002023d0	mov	x0, x20
00000000002023d4	blr	x8
00000000002023d8	cbz	w0, 0x202408
00000000002023dc	ldr	x8, [x20]
00000000002023e0	ldr	x9, [x8, #0x1d0]
00000000002023e4	mov	x8, sp
00000000002023e8	mov	x0, x20
00000000002023ec	blr	x9
00000000002023f0	add	x8, sp, #0x20
00000000002023f4	mov	x1, sp
00000000002023f8	mov	x0, x19
00000000002023fc	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000202400	ldp	q0, q1, [sp, #0x20]
0000000000202404	stp	q0, q1, [x19]
0000000000202408	ldr	x9, [x22, #0x8]
000000000020240c	cbz	x9, 0x202420
0000000000202410	mov	x8, x9
0000000000202414	ldr	x9, [x9]
0000000000202418	cbnz	x9, 0x202410
000000000020241c	b	0x202434
0000000000202420	ldr	x8, [x22, #0x10]
0000000000202424	ldr	x9, [x8]
0000000000202428	cmp	x9, x22
000000000020242c	mov	x22, x8
0000000000202430	b.ne	0x202420
0000000000202434	mov	x22, x8
0000000000202438	cmp	x8, x21
000000000020243c	b.ne	0x2023c4
0000000000202440	ldp	x29, x30, [sp, #0x60]
0000000000202444	ldp	x20, x19, [sp, #0x50]
0000000000202448	ldp	x22, x21, [sp, #0x40]
000000000020244c	add	sp, sp, #0x70
0000000000202450	ret
```

### `CDObject::Transform(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN8CDObject9TransformERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
0000000000203d68	stp	x20, x19, [sp, #-0x20]!
0000000000203d6c	stp	x29, x30, [sp, #0x10]
0000000000203d70	add	x29, sp, #0x10
0000000000203d74	adrp	x8, 1289 ; 0x70c000
0000000000203d78	add	x8, x8, #0x782
0000000000203d7c	ldrb	w8, [x8]
0000000000203d80	cbz	w8, 0x203e24
0000000000203d84	mov	x20, x1
0000000000203d88	mov	x19, x0
0000000000203d8c	mov	x0, x1
0000000000203d90	bl	__ZNK2cs16MatrixTemplate3DIdE9IsScalingEv
0000000000203d94	cbz	w0, 0x203e24
0000000000203d98	ldur	q0, [x20, #0x8]
0000000000203d9c	ldur	q1, [x20, #0x28]
0000000000203da0	fmul.2d	v1, v1, v1
0000000000203da4	fmla.2d	v1, v0, v0
0000000000203da8	ldur	q0, [x20, #0x48]
0000000000203dac	fmla.2d	v1, v0, v0
0000000000203db0	fsqrt.2d	v0, v1
0000000000203db4	ldr	d1, [x20, #0x18]
0000000000203db8	ldr	d2, [x20, #0x38]
0000000000203dbc	fmul	d2, d2, d2
0000000000203dc0	fmadd	d1, d1, d1, d2
0000000000203dc4	ldr	d2, [x20, #0x58]
0000000000203dc8	fmadd	d1, d2, d2, d1
0000000000203dcc	fsqrt	d1, d1
0000000000203dd0	ext.16b	v2, v0, v0, #0x8
0000000000203dd4	mov	d3, v0[1]
0000000000203dd8	fcmgt.2d	v2, v0, v2
0000000000203ddc	xtn.2s	v2, v2
0000000000203de0	mov.s	w8, v2[1]
0000000000203de4	tst	w8, #0x1
0000000000203de8	fcsel	d4, d3, d0, ne
0000000000203dec	fcmp	d4, d1
0000000000203df0	fcsel	d4, d1, d4, mi
0000000000203df4	fmov	w8, s2
0000000000203df8	tst	w8, #0x1
0000000000203dfc	fcsel	d0, d3, d0, ne
0000000000203e00	fcmp	d1, d0
0000000000203e04	fcsel	d0, d1, d0, mi
0000000000203e08	fmov	d1, #1.00000000
0000000000203e0c	fcmp	d4, d1
0000000000203e10	fcsel	d0, d0, d4, eq
0000000000203e14	mov	x0, x19
0000000000203e18	ldp	x29, x30, [sp, #0x10]
0000000000203e1c	ldp	x20, x19, [sp], #0x20
0000000000203e20	b	__ZN8CDObject19ScaleObjectSettingsEd
0000000000203e24	ldp	x29, x30, [sp, #0x10]
0000000000203e28	ldp	x20, x19, [sp], #0x20
0000000000203e2c	ret
```

### `CDObject::SetPerspective(bool)`

- **符号原名**：`__ZN8CDObject14SetPerspectiveEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000002052cc	stp	x22, x21, [sp, #-0x30]!
00000000002052d0	stp	x20, x19, [sp, #0x10]
00000000002052d4	stp	x29, x30, [sp, #0x20]
00000000002052d8	add	x29, sp, #0x20
00000000002052dc	mov	x19, x1
00000000002052e0	mov	x20, x0
00000000002052e4	mov	w0, #0x28
00000000002052e8	bl	0x5759bc ; symbol stub for: __Znwm
00000000002052ec	mov	x21, x0
00000000002052f0	mov	x1, x20
00000000002052f4	bl	__ZN24UndoStructurePerspectiveC1ER8CDObject
00000000002052f8	ldr	x8, [x20]
00000000002052fc	ldr	x8, [x8, #0x1c8]
0000000000205300	mov	x0, x20
0000000000205304	mov	x1, x21
0000000000205308	mov	w2, #0x0
000000000020530c	blr	x8
0000000000205310	strb	w19, [x20, #0xec]
0000000000205314	ldr	x21, [x20, #0xb0]
0000000000205318	add	x20, x20, #0xb8
000000000020531c	cmp	x21, x20
0000000000205320	b.eq	0x205370
0000000000205324	ldr	x0, [x21, #0x20]
0000000000205328	ldr	x8, [x0]
000000000020532c	ldr	x8, [x8, #0x3b8]
0000000000205330	mov	x1, x19
0000000000205334	blr	x8
0000000000205338	ldr	x9, [x21, #0x8]
000000000020533c	cbz	x9, 0x205350
0000000000205340	mov	x8, x9
0000000000205344	ldr	x9, [x9]
0000000000205348	cbnz	x9, 0x205340
000000000020534c	b	0x205364
0000000000205350	ldr	x8, [x21, #0x10]
0000000000205354	ldr	x9, [x8]
0000000000205358	cmp	x9, x21
000000000020535c	mov	x21, x8
0000000000205360	b.ne	0x205350
0000000000205364	mov	x21, x8
0000000000205368	cmp	x8, x20
000000000020536c	b.ne	0x205324
0000000000205370	ldp	x29, x30, [sp, #0x20]
0000000000205374	ldp	x20, x19, [sp, #0x10]
0000000000205378	ldp	x22, x21, [sp], #0x30
000000000020537c	ret
0000000000205380	mov	x19, x0
0000000000205384	mov	x0, x21
0000000000205388	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000020538c	mov	x0, x19
0000000000205390	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDObject::LassoDidChange()`

- **符号原名**：`__ZN8CDObject14LassoDidChangeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000001ffdac	stp	x22, x21, [sp, #-0x30]!
00000000001ffdb0	stp	x20, x19, [sp, #0x10]
00000000001ffdb4	stp	x29, x30, [sp, #0x20]
00000000001ffdb8	add	x29, sp, #0x20
00000000001ffdbc	mov	x19, x0
00000000001ffdc0	ldr	x8, [x0, #0x70]
00000000001ffdc4	cbz	x8, 0x1ffddc
00000000001ffdc8	add	x0, x8, #0x2b8
00000000001ffdcc	bl	__ZNK13CdLassoedOnly10InvalidateEv
00000000001ffdd0	ldr	x8, [x19, #0x70]
00000000001ffdd4	add	x0, x8, #0x760
00000000001ffdd8	bl	__ZNK13CdStatusStyle10InvalidateEv
00000000001ffddc	ldr	x21, [x19, #0xb0]
00000000001ffde0	add	x20, x19, #0xb8
00000000001ffde4	cmp	x21, x20
00000000001ffde8	b.eq	0x1ffe40
00000000001ffdec	ldr	x0, [x21, #0x20]
00000000001ffdf0	ldrb	w8, [x0, #0x3c]
00000000001ffdf4	cbz	w8, 0x1ffe08
00000000001ffdf8	ldr	x8, [x0]
00000000001ffdfc	ldr	x8, [x8, #0x10]
00000000001ffe00	mov	w1, #0x0
00000000001ffe04	blr	x8
00000000001ffe08	ldr	x9, [x21, #0x8]
00000000001ffe0c	cbz	x9, 0x1ffe20
00000000001ffe10	mov	x8, x9
00000000001ffe14	ldr	x9, [x9]
00000000001ffe18	cbnz	x9, 0x1ffe10
00000000001ffe1c	b	0x1ffe34
00000000001ffe20	ldr	x8, [x21, #0x10]
00000000001ffe24	ldr	x9, [x8]
00000000001ffe28	cmp	x9, x21
00000000001ffe2c	mov	x21, x8
00000000001ffe30	b.ne	0x1ffe20
00000000001ffe34	mov	x21, x8
00000000001ffe38	cmp	x8, x20
00000000001ffe3c	b.ne	0x1ffdec
00000000001ffe40	bl	__Z14App_InvalMenusv
00000000001ffe44	ldr	x0, [x19, #0x30]
00000000001ffe48	cbz	x0, 0x1ffe60
00000000001ffe4c	mov	x1, x19
00000000001ffe50	ldp	x29, x30, [sp, #0x20]
00000000001ffe54	ldp	x20, x19, [sp, #0x10]
00000000001ffe58	ldp	x22, x21, [sp], #0x30
00000000001ffe5c	b	__ZN16CDGroupLikeThing20MemberLassoDidChangeEP8CDObject
00000000001ffe60	ldp	x29, x30, [sp, #0x20]
00000000001ffe64	ldp	x20, x19, [sp, #0x10]
00000000001ffe68	ldp	x22, x21, [sp], #0x30
00000000001ffe6c	ret
```

