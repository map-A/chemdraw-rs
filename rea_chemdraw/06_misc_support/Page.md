# 类反汇编规范：`Page`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：163

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `Page::Resizing(cs::PointTemplate3D<int> const&) const` | 396 | Complex |
| `Page::MakeCDTitle(CDText const*, int)` | 79 | Complex |
| `Page::ChangeScale(double)` | 54 | Complex |
| `Page::CurPointToPageInternPoint(cs::PointTemplate3D<int> const&, cs::PointTemplate3D<double>*, bool) const` | 116 | Complex |
| `Page::DisposeReactionMappings()` | 13 | Medium |
| `Page::NumManualReactionMaps() const` | 11 | Medium |
| `Page::NumReactionMaps() const` | 15 | Medium |
| `Page::NumAutoReactionMaps() const` | 11 | Medium |
| `Page::GetFirstMappedAtom(int) const` | 6 | Medium |
| `Page::AllMappedAtoms(bool) const` | 9 | Medium |
| `Page::MakeCDChemicalProperty(std::__1::set<CDXChemicalPropertyType, std::__1::less<CDXChemicalPropertyType>, std::__1::allocator<CDXChemicalPropertyType>> const&, StyledString<char>*, int)` | 36 | Complex |
| `Page::MakeAltGroup(CDAltGroup const*, int)` | 145 | Complex |
| `Page::MakeAltGroup(cs::PointTemplate3D<double> const&, int)` | 87 | Complex |
| `Page::FindNearBondSet(cs::PointTemplate3D<double> const&) const` | 38 | Complex |
| `Page::TitleTab(int)` | 691 | Complex |
| `Page::Page(DocumentMac*, CDTable*)` | 412 | Complex |
| `Page::GetPagePosition() const` | 37 | Complex |
| `Page::Page(DocumentMac*, CDTable*)` | 1 | Trivial/Inline |
| `Page::~Page()` | 200 | Complex |
| `Page::KillAllObjects()` | 333 | Complex |
| `Page::NothingLassoed()` | 75 | Complex |
| `Page::~Page()` | 1 | Trivial/Inline |
| `Page::~Page()` | 5 | Medium |
| `Page::GetCurrentSpline() const` | 2 | Trivial/Inline |
| `Page::SetCurrentSpline(CDSpline*)` | 5 | Medium |
| `Page::InvalidateTemplatePict()` | 13 | Medium |
| `Page::HasTemplatePict() const` | 4 | Trivial/Inline |
| `Page::GetPageInternRectInContainingCoords() const` | 3 | Trivial/Inline |
| `Page::GetPageInternRectInOwnCoords() const` | 30 | Medium |
| `Page::GetAlignMargin() const` | 15 | Medium |
| `Page::GetDrawSetting(CDXDatumID) const` | 2 | Trivial/Inline |
| `Page::AlignObjects()` | 160 | Complex |
| `Page::ModifiedRect(cs::RectTemplate<double> const&)` | 17 | Medium |
| `Page::GetMatchingTagSet(CDObjectTag const*) const` | 72 | Complex |
| `Page::FindInterestingCenter() const` | 95 | Complex |
| `Page::IsEditingTitle() const` | 8 | Medium |
| `Page::ProcessAllChangedChemistry(bool)` | 12 | Medium |
| `Page::ProcessSomeChangedChemistry(bool)` | 604 | Complex |
| `Page::IndexReactions()` | 335 | Complex |
| `Page::UpdateAnalysisErrors()` | 336 | Complex |
| `Page::UpdateMassSpectrum()` | 101 | Complex |
| `Page::SetTimeToCheckForErrors(bool)` | 17 | Medium |
| `Page::GetReactionIndexConflicts() const` | 295 | Complex |
| `Page::ModifiedLasso()` | 75 | Complex |
| `Page::InsertObject(CDAtom*)` | 55 | Complex |
| `Page::InsertObjectCommon(CDObject*)` | 44 | Complex |
| `Page::InsertObject(CDBond*)` | 55 | Complex |
| `Page::InsertObject(CDArrow*)` | 55 | Complex |
| `Page::InsertObject(CDBracket*)` | 55 | Complex |
| `Page::InsertObject(CDGraphic*)` | 55 | Complex |
| `Page::InsertObject(CDSymbol*)` | 55 | Complex |
| `Page::InsertObject(CDSpline*)` | 55 | Complex |
| `Page::InsertObject(CDText*)` | 66 | Complex |
| `Page::InsertObject(CDPictLikeThing*)` | 55 | Complex |
| `Page::InsertObject(CDTable*)` | 55 | Complex |
| `Page::InsertObject(CDTLCPlate*)` | 55 | Complex |
| `Page::InsertObject(CDGEPPlate*)` | 55 | Complex |
| `Page::InsertObject(CDStoichiometryGrid*)` | 58 | Complex |
| `Page::InsertObject(CDPlasmidMap*)` | 58 | Complex |
| `Page::InsertObject(CDRLogic*)` | 58 | Complex |
| `Page::InsertObject(CDSequence*)` | 55 | Complex |
| `Page::InsertObject(CDCrossReference*)` | 55 | Complex |
| `Page::InsertObject(CDGroupLikeThing*)` | 58 | Complex |
| `Page::InsertObject(CDGeometry*)` | 55 | Complex |
| `Page::InsertObject(CDConstraint*)` | 56 | Complex |
| `Page::GetAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 39 | Complex |
| `Page::AddProperty(CDChemicalProperty*)` | 77 | Complex |
| `Page::RemoveProperty(CDChemicalProperty*)` | 37 | Complex |
| `Page::RemoveObject(CDObject*)` | 136 | Complex |
| `Page::InvalidateLastFound() const` | 7 | Medium |
| `Page::GetPort() const` | 3 | Trivial/Inline |
| `Page::GetWindow() const` | 2 | Trivial/Inline |
| `Page::ResetChargedObjects()` | 10 | Medium |
| `Page::GetSplitters() const` | 84 | Complex |
| `Page::AddSplitter(Splitter const&)` | 111 | Complex |
| `Page::SetSplitters(std::__1::vector<Splitter, std::__1::allocator<Splitter>> const&)` | 13 | Medium |
| `Page::SetRTISPageDefinition(PageDefinition)` | 5 | Medium |
| `Page::MyOpenPicture(CdSelection const&, cs::RectTemplate<double>*, double, bool)` | 78 | Complex |
| `Page::DrawAllObjects(CwPortBase&, DrawOptions const&)` | 3 | Trivial/Inline |
| `Page::DrawObjects(CwPortBase&, CdSelection const&, DrawOptions const&)` | 330 | Complex |
| `Page::CalculateStructurePerspectiveRange()` | 207 | Complex |
| `Page::DrawOffscreen(CdSelection const&)` | 202 | Complex |
| `Page::InvalWindow(cs::RectTemplate<double> const&) const` | 19 | Medium |
| `Page::InvalLasso() const` | 33 | Complex |
| `Page::FindTitle(cs::PointTemplate3D<double> const&) const` | 68 | Complex |
| `Page::FindObjectTag(cs::PointTemplate3D<double> const&) const` | 99 | Complex |
| `Page::FindTable(cs::PointTemplate3D<double> const&) const` | 18 | Medium |
| `Page::FindObject(cs::PointTemplate3D<double> const&, CDObject const*) const` | 176 | Complex |
| `Page::FindCDAtom(cs::PointTemplate3D<double> const&, CDAtom const*) const` | 152 | Complex |
| `Page::FindCDAtomByIgnoringDrawState(cs::PointTemplate3D<double> const&, CDAtom const*) const` | 142 | Complex |
| `Page::FindSpline(cs::PointTemplate3D<double> const&) const` | 68 | Complex |
| `Page::FindObjectForTool(cs::PointTemplate3D<double> const&, ToolID, short, bool, bool) const` | 68 | Complex |
| `Page::FindObjectOrTagForTool(cs::PointTemplate3D<double> const&, ToolID, short, bool, bool) const` | 37 | Complex |
| `Page::FindObjectOrTag(cs::PointTemplate3D<double> const&, CDObject const*) const` | 37 | Complex |
| `Page::ShowPageScale() const` | 51 | Complex |
| `Page::GetMaxID() const` | 73 | Complex |
| `Page::GetLCurRect() const` | 8 | Medium |
| `Page::GetCurRect() const` | 8 | Medium |
| `Page::SetInternRect(cs::RectTemplate<double> const&)` | 26 | Medium |
| `Page::GetObjectByID(int)` | 116 | Complex |
| `Page::GetPropertyByID(int) const` | 12 | Medium |
| `Page::FindObjectWithInstanceID(unsigned long long) const` | 15 | Medium |
| `Page::GetMaxIndex()` | 18 | Medium |
| `Page::AddObject(CDObject*, int)` | 104 | Complex |
| `Page::HandleObjectDestructed(CDObject&)` | 61 | Complex |
| `Page::MakeCDAtom(cs::PointTemplate3D<double> const&, CDGroupLikeThing*, int)` | 107 | Complex |
| `Page::MakeCDFragment(int)` | 74 | Complex |
| `Page::CleanUpUnusedAtom(bool, CDAtom*)` | 50 | Complex |
| `Page::MakeCDArrow(int)` | 75 | Complex |
| `Page::MakeCDBracket(CDXBracketType, int)` | 77 | Complex |
| `Page::MakeCDRectangle(int)` | 89 | Complex |
| `Page::MakeCDEllipse(int)` | 90 | Complex |
| `Page::MakeCDOrbital(CDXOrbitalType, int)` | 159 | Complex |
| `Page::MakeCDBioShapeBase(CDXBioShapeType, int)` | 132 | Complex |
| `Page::MakeCDSymbol(CDXSymbolType, int)` | 95 | Complex |
| `Page::MakeCDSpectrum(int)` | 71 | Complex |
| `Page::MakeCDTable(int)` | 70 | Complex |
| `Page::MakeCDTLCPlate(int)` | 70 | Complex |
| `Page::MakeCDGEPPlate(int)` | 70 | Complex |
| `Page::MakeCDStoichiometryGrid(int)` | 73 | Complex |
| `Page::MakeCDPlasmidMap(int)` | 73 | Complex |
| `Page::MakeCDRLogic(int)` | 73 | Complex |
| `Page::MakeCDSequence(int)` | 79 | Complex |
| `Page::MakeCDCrossReference(int)` | 80 | Complex |
| `Page::MakeCDGeometry(CDXGeometricFeature, int)` | 194 | Complex |
| `Page::MakeCDConstraint(CDXConstraintType, int)` | 123 | Complex |
| `Page::MakeCDPictDesc(int)` | 71 | Complex |
| `Page::MakeCDSpline(int)` | 73 | Complex |
| `Page::MakeCDGroup(int)` | 74 | Complex |
| `Page::MakeCDHydrogenBondedFragment(int)` | 74 | Complex |
| `Page::MakeCDBond(CDAtom*, CDAtom*, unsigned int, signed char, signed char, signed char, int)` | 363 | Complex |
| `Page::AddBondToBasisObjects(CDBond&)` | 84 | Complex |
| `Page::GetDropPoint() const` | 47 | Complex |
| `Page::PasteText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, StScrpRec**, char**, cs::PointTemplate3D<double> const&)` | 305 | Complex |
| `Page::PastePicture(CwPictMac*, PastePreference, int)` | 53 | Complex |
| `Page::PasteSpectrum(Spectrum*, PastePreference)` | 40 | Complex |
| `Page::SetActiveTextEditor(Ter*)` | 9 | Medium |
| `Page::GetActiveTextEditor() const` | 2 | Trivial/Inline |
| `Page::SetEditingTextObject(CDText*)` | 2 | Trivial/Inline |
| `Page::GetEditingTextObject() const` | 2 | Trivial/Inline |
| `Page::EditTitle(unsigned int)` | 266 | Complex |
| `Page::EndEditing(bool)` | 1248 | Complex |
| `Page::HandleSelectedToolChanged(ToolID)` | 38 | Complex |
| `Page::CreateMassSpectrum(double, int, double*)` | 120 | Complex |
| `Page::SetMassSpectrum(CDSpectrum*)` | 14 | Medium |
| `Page::UpdateLabelParser(CDAtom&)` | 704 | Complex |
| `Page::ClearReactionIndex(CdSelection const&) const` | 101 | Complex |
| `Page::SetAnnotations(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | 77 | Complex |
| `Page::SetAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 96 | Complex |
| `Page::RemoveAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 40 | Complex |
| `Page::ClearAnnotations()` | 31 | Medium |
| `Page::GetHELMPolymers() const` | 2 | Trivial/Inline |
| `Page::GetAnalysisErrors() const` | 47 | Complex |
| `Page::GetAnalysisErrors(CDObject const&) const` | 52 | Complex |
| `Page::CalculateDepthFadedColour(CDColor, double) const` | 48 | Complex |
| `Page::LassoAllObjects()` | 38 | Complex |
| `Page::InvertSelection()` | 120 | Complex |
| `Page::IsAnythingLassoed() const` | 27 | Medium |
| `Page::SubscribeToChemistryChange(std::__1::function<void ()> const&)` | 3 | Trivial/Inline |
| `Page::ObjectDidChange(CDObject const*, CDObject::ChangeType) const` | 3 | Trivial/Inline |
| `Page::SubscribeToObjectChange(std::__1::function<void (CDObject const*, CDObject::ChangeType)> const&)` | 3 | Trivial/Inline |
| `Page::GetTemplatePict() const` | 53 | Complex |
| `Page::PasteClipBoard(PastePreference, cs::PointTemplate3D<double> const*)` | 142 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `Page::EndEditing(bool)`

- **符号原名**：`__ZN4Page10EndEditingEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1248 行

```asm
00000000003644e0	sub	sp, sp, #0x150
00000000003644e4	stp	d9, d8, [sp, #0xe0]
00000000003644e8	stp	x28, x27, [sp, #0xf0]
00000000003644ec	stp	x26, x25, [sp, #0x100]
00000000003644f0	stp	x24, x23, [sp, #0x110]
00000000003644f4	stp	x22, x21, [sp, #0x120]
00000000003644f8	stp	x20, x19, [sp, #0x130]
00000000003644fc	stp	x29, x30, [sp, #0x140]
0000000000364500	add	x29, sp, #0x140
0000000000364504	mov	x19, x0
0000000000364508	ldr	x0, [x0, #0x1668]
000000000036450c	cbz	x0, 0x3655b8
0000000000364510	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000364514	tbnz	w0, #0x0, 0x364548
0000000000364518	ldr	x20, [x19, #0x1668]
000000000036451c	mov	w0, #0x28
0000000000364520	bl	0x5759bc ; symbol stub for: __Znwm
0000000000364524	mov	x21, x0
0000000000364528	mov	x1, x20
000000000036452c	bl	__ZN14UndoEndEditingC2EP6CDText
0000000000364530	ldr	x8, [x20]
0000000000364534	ldr	x8, [x8, #0x1c8]
0000000000364538	mov	x0, x20
000000000036453c	mov	x1, x21
0000000000364540	mov	w2, #0x1
0000000000364544	blr	x8
0000000000364548	ldr	x0, [x19, #0x1660]
000000000036454c	ldr	x8, [x0]
0000000000364550	ldr	x9, [x8, #0xf8]
0000000000364554	sub	x8, x29, #0x80
0000000000364558	blr	x9
000000000036455c	ldr	x8, [x19, #0x8]
0000000000364560	ldr	x0, [x8, #0x268]
0000000000364564	ldr	x8, [x0]
0000000000364568	ldr	x8, [x8, #0xb0]
000000000036456c	sub	x1, x29, #0x80
0000000000364570	blr	x8
0000000000364574	ldr	x0, [x19, #0x1660]
0000000000364578	ldr	x8, [x0]
000000000036457c	ldr	x8, [x8, #0x58]
0000000000364580	blr	x8
0000000000364584	ldr	x0, [x19, #0x1660]
0000000000364588	ldr	x8, [x0]
000000000036458c	ldr	x9, [x8, #0x28]
0000000000364590	add	x8, sp, #0xa0
0000000000364594	blr	x9
0000000000364598	ldr	x0, [x19, #0x1668]
000000000036459c	ldr	x8, [x0]
00000000003645a0	ldr	x9, [x8, #0x470]
00000000003645a4	add	x8, sp, #0x80
00000000003645a8	add	x1, sp, #0xa0
00000000003645ac	blr	x9
00000000003645b0	ldrb	w8, [sp, #0x80]
00000000003645b4	cbnz	w8, 0x364614
00000000003645b8	ldr	x0, [x19, #0x1660]
00000000003645bc	ldr	x8, [x0]
00000000003645c0	ldr	x8, [x8, #0x68]
00000000003645c4	blr	x8
00000000003645c8	ldr	x0, [x19, #0x1660]
00000000003645cc	ldr	x8, [x0]
00000000003645d0	ldr	x8, [x8, #0x58]
00000000003645d4	blr	x8
00000000003645d8	ldr	x0, [x19, #0x1660]
00000000003645dc	ldr	x8, [x0]
00000000003645e0	ldr	x9, [x8, #0x28]
00000000003645e4	add	x8, sp, #0x18
00000000003645e8	blr	x9
00000000003645ec	ldrsb	w8, [sp, #0xb7]
00000000003645f0	tbz	w8, #0x1f, 0x3645fc
00000000003645f4	ldr	x0, [sp, #0xa0]
00000000003645f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003645fc	ldur	q0, [sp, #0x18]
0000000000364600	str	q0, [sp, #0xa0]
0000000000364604	ldr	x8, [sp, #0x28]
0000000000364608	str	x8, [sp, #0xb0]
000000000036460c	mov	w0, #0x5
0000000000364610	bl	__Z17PlayMacAlertSounds
0000000000364614	ldrb	w8, [sp, #0xb7]
0000000000364618	sxtb	w9, w8
000000000036461c	ldr	x10, [sp, #0xa8]
0000000000364620	cmp	w9, #0x0
0000000000364624	csel	x22, x10, x8, lt
0000000000364628	cbz	x22, 0x364650
000000000036462c	ldr	x0, [x19, #0x8]
0000000000364630	ldrb	w8, [x0, #0x270]
0000000000364634	cbnz	w8, 0x364688
0000000000364638	ldr	w8, [x0, #0x274]
000000000036463c	cmp	w8, #0x0
0000000000364640	b.gt	0x364688
0000000000364644	mov	w1, #0xd2
0000000000364648	bl	__ZN12DocumentBase11SaveForUndoEi
000000000036464c	b	0x364688
0000000000364650	ldr	x0, [x19, #0x1668]
0000000000364654	ldr	x8, [x0]
0000000000364658	ldr	x8, [x8, #0x440]
000000000036465c	blr	x8
0000000000364660	cbz	w0, 0x364688
0000000000364664	ldr	x0, [x19, #0x1668]
0000000000364668	ldr	x20, [x0, #0x70]
000000000036466c	ldr	x8, [x0]
0000000000364670	ldr	x9, [x8, #0x1d0]
0000000000364674	add	x8, sp, #0x18
0000000000364678	blr	x9
000000000036467c	add	x1, sp, #0x18
0000000000364680	mov	x0, x20
0000000000364684	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
0000000000364688	ldr	x20, [x19, #0x8]
000000000036468c	ldr	x8, [x20, #0x100]
0000000000364690	cbnz	x8, 0x3646d8
0000000000364694	ldr	w8, [x20, #0x274]
0000000000364698	cmp	w8, #0x0
000000000036469c	b.gt	0x3646d8
00000000003646a0	mov	w0, #0x70
00000000003646a4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003646a8	mov	x21, x0
00000000003646ac	cmp	x22, #0x0
00000000003646b0	mov	w8, #0xd2
00000000003646b4	mov	w9, #0xcf
00000000003646b8	csel	w2, w9, w8, eq
00000000003646bc	mov	x1, x20
00000000003646c0	bl	__ZN10UndoTypingC1EP11DocumentMaci
00000000003646c4	mov	x0, x20
00000000003646c8	mov	x1, x21
00000000003646cc	mov	w2, #0x1
00000000003646d0	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000003646d4	ldr	x20, [x19, #0x8]
00000000003646d8	ldr	x20, [x20, #0x268]
00000000003646dc	ldr	x0, [x19, #0x1660]
00000000003646e0	ldr	x8, [x0]
00000000003646e4	ldr	x9, [x8, #0xe8]
00000000003646e8	add	x8, sp, #0x18
00000000003646ec	blr	x9
00000000003646f0	ldr	x8, [x20]
00000000003646f4	ldr	x8, [x8, #0xb0]
00000000003646f8	add	x1, sp, #0x18
00000000003646fc	mov	x0, x20
0000000000364700	blr	x8
0000000000364704	ldr	x0, [x19, #0x1660]
0000000000364708	ldr	x8, [x0]
000000000036470c	ldr	x9, [x8, #0xe8]
0000000000364710	add	x8, sp, #0x68
0000000000364714	blr	x9
0000000000364718	ldr	x8, [x19, #0x8]
000000000036471c	add	x20, x8, #0x70
0000000000364720	add	x8, sp, #0x18
0000000000364724	add	x1, sp, #0x68
0000000000364728	mov	x0, x20
000000000036472c	bl	__ZN2csorERKNS_12RectTemplateIiEES3_
0000000000364730	ldur	q0, [sp, #0x18]
0000000000364734	str	q0, [x20]
0000000000364738	ldr	x24, [x19, #0x1660]
000000000036473c	mov	x0, x24
0000000000364740	bl	__ZN3Ter20WillUpdateTextObjectEv
0000000000364744	movi.2d	v0, #0000000000000000
0000000000364748	ldr	x23, [x19, #0x1668]
000000000036474c	str	q0, [x19, #0x1660]
0000000000364750	add	x20, x19, #0x518
0000000000364754	mov	x0, x20
0000000000364758	bl	__ZNK12CdAllObjects10InvalidateEv
000000000036475c	add	x0, x19, #0x2b8
0000000000364760	str	x0, [sp, #0x10]
0000000000364764	bl	__ZNK13CdLassoedOnly10InvalidateEv
0000000000364768	ldr	x8, [x24]
000000000036476c	ldr	x9, [x8, #0x30]
0000000000364770	add	x8, sp, #0x68
0000000000364774	mov	x0, x24
0000000000364778	blr	x9
000000000036477c	ldp	x1, x2, [sp, #0x68]
0000000000364780	subs	x8, x2, x1
0000000000364784	b.eq	0x3647f0
0000000000364788	asr	x8, x8, #3
000000000036478c	mov	x9, #0x6db7
0000000000364790	movk	x9, #0xb6db, lsl #16
0000000000364794	movk	x9, #0xdb6d, lsl #32
0000000000364798	movk	x9, #0x6db6, lsl #48
000000000036479c	ldr	x21, [x19, #0x8]
00000000003647a0	stp	xzr, xzr, [sp, #0x58]
00000000003647a4	mul	x3, x8, x9
00000000003647a8	str	xzr, [sp, #0x50]
00000000003647ac	add	x0, sp, #0x50
00000000003647b0	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000003647b4	add	x8, sp, #0x18
00000000003647b8	add	x1, sp, #0x50
00000000003647bc	mov	x0, x21
00000000003647c0	bl	__Z23ScrpStyleToCaptionStylePK11DocumentMacNSt3__16vectorI14ScrapTextStyleNS2_9allocatorIS4_EEEE
00000000003647c4	add	x1, sp, #0x18
00000000003647c8	mov	x0, x23
00000000003647cc	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
00000000003647d0	ldr	x0, [sp, #0x18]
00000000003647d4	cbz	x0, 0x3647e0
00000000003647d8	str	x0, [sp, #0x20]
00000000003647dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003647e0	add	x8, sp, #0x50
00000000003647e4	stur	x8, [x29, #-0x70]
00000000003647e8	sub	x0, x29, #0x70
00000000003647ec	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000003647f0	cbz	x23, 0x364844
00000000003647f4	adrp	x1, 797 ; 0x681000
00000000003647f8	add	x1, x1, #0xf18
00000000003647fc	adrp	x2, 819 ; 0x697000
0000000000364800	add	x2, x2, #0x598
0000000000364804	mov	x0, x23
0000000000364808	mov	x3, #0x0
000000000036480c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000364810	cbz	x0, 0x364844
0000000000364814	mov	x27, x0
0000000000364818	ldr	x0, [x0, #0x2a0]
000000000036481c	cbz	x0, 0x364c38
0000000000364820	adrp	x1, 815 ; 0x693000
0000000000364824	add	x1, x1, #0x818
0000000000364828	adrp	x2, 817 ; 0x695000
000000000036482c	add	x2, x2, #0xa68
0000000000364830	mov	x3, #0x0
0000000000364834	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000364838	mov	x25, x0
000000000036483c	mov	w28, #0x0
0000000000364840	b	0x364850
0000000000364844	mov	x27, #0x0
0000000000364848	ldr	x25, [x23, #0x190]
000000000036484c	mov	w28, #0x1
0000000000364850	ldr	x0, [x23, #0x68]
0000000000364854	str	x20, [sp, #0x8]
0000000000364858	cbz	x0, 0x364880
000000000036485c	adrp	x1, 815 ; 0x693000
0000000000364860	add	x1, x1, #0x818
0000000000364864	adrp	x2, 826 ; 0x69e000
0000000000364868	add	x2, x2, #0x7a8
000000000036486c	mov	x3, #0x0
0000000000364870	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000364874	mov	x26, x0
0000000000364878	cbnz	x22, 0x364894
000000000036487c	b	0x364888
0000000000364880	mov	x26, #0x0
0000000000364884	cbnz	x22, 0x364894
0000000000364888	mov	x0, x23
000000000036488c	bl	__ZNK6CDText13IsPlaceholderEv
0000000000364890	cbz	w0, 0x364b90
0000000000364894	ldr	x8, [x19, #0x8]
0000000000364898	ldrb	w8, [x8, #0x270]
000000000036489c	cbz	w8, 0x364b08
00000000003648a0	ldr	x8, [x23]
00000000003648a4	ldr	x8, [x8, #0x480]
00000000003648a8	add	x1, sp, #0xa0
00000000003648ac	mov	x0, x23
00000000003648b0	mov	w2, #0x0
00000000003648b4	blr	x8
00000000003648b8	ldr	x8, [x24]
00000000003648bc	ldr	x9, [x8, #0x70]
00000000003648c0	add	x8, sp, #0x18
00000000003648c4	mov	x0, x24
; ... (truncated 998 instructions)
```

### `Page::UpdateLabelParser(CDAtom&)`

- **符号原名**：`__ZN4Page17UpdateLabelParserER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：704 行

```asm
0000000000365f0c	stp	d9, d8, [sp, #-0x70]!
0000000000365f10	stp	x28, x27, [sp, #0x10]
0000000000365f14	stp	x26, x25, [sp, #0x20]
0000000000365f18	stp	x24, x23, [sp, #0x30]
0000000000365f1c	stp	x22, x21, [sp, #0x40]
0000000000365f20	stp	x20, x19, [sp, #0x50]
0000000000365f24	stp	x29, x30, [sp, #0x60]
0000000000365f28	add	x29, sp, #0x60
0000000000365f2c	sub	sp, sp, #0x560
0000000000365f30	mov	x19, x1
0000000000365f34	mov	x22, x0
0000000000365f38	mov	x0, x1
0000000000365f3c	bl	__ZNK6CDAtom9IsLabeledEv
0000000000365f40	cbz	w0, 0x3668a4
0000000000365f44	ldr	x21, [x19, #0x70]
0000000000365f48	stp	xzr, xzr, [x29, #-0x80]
0000000000365f4c	stur	xzr, [x29, #-0x70]
0000000000365f50	ldr	x8, [x19, #0xf8]
0000000000365f54	ldr	x0, [x8, #0x1b0]
0000000000365f58	cbz	x0, 0x3661b0
0000000000365f5c	adrp	x1, 823 ; 0x69c000
0000000000365f60	add	x1, x1, #0x570
0000000000365f64	adrp	x2, 823 ; 0x69c000
0000000000365f68	add	x2, x2, #0x628
0000000000365f6c	mov	x3, #0x0
0000000000365f70	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000365f74	cbz	x0, 0x3661b0
0000000000365f78	mov	x25, x0
0000000000365f7c	ldr	x8, [x0]
0000000000365f80	ldr	x8, [x8, #0x20]
0000000000365f84	blr	x8
0000000000365f88	str	w0, [sp, #0x18]
0000000000365f8c	add	x8, sp, #0x2d0
0000000000365f90	mov	x0, x25
0000000000365f94	bl	__ZNK21LabelParserContracted19GetAttachmentPointsEv
0000000000365f98	ldr	x23, [sp, #0x2d0]
0000000000365f9c	ldr	x8, [sp, #0x2d8]
0000000000365fa0	cmp	x23, x8
0000000000365fa4	b.eq	0x366098
0000000000365fa8	add	x24, x25, #0x48
0000000000365fac	add	x20, x25, #0x50
0000000000365fb0	sub	x8, x29, #0x80
0000000000365fb4	add	x25, x8, #0x10
0000000000365fb8	mov	x28, #0x1fffffffffffffff
0000000000365fbc	mov	x0, x24
0000000000365fc0	mov	x1, x23
0000000000365fc4	bl	__ZNKSt3__16__treeINS_12__value_typeIP6CDAtomP6CDBondEENS_19__map_value_compareIS3_S6_6CDlessLb1EEENS_9allocatorIS6_EEE4findIS3_EENS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
0000000000365fc8	cmp	x20, x0
0000000000365fcc	b.eq	0x366088
0000000000365fd0	mov	x0, x24
0000000000365fd4	mov	x1, x23
0000000000365fd8	bl	__ZNKSt3__13mapIP6CDAtomP6CDBond6CDlessNS_9allocatorINS_4pairIKS2_S4_EEEEE2atERS8_
0000000000365fdc	mov	x26, x0
0000000000365fe0	ldp	x8, x9, [x29, #-0x78]
0000000000365fe4	cmp	x8, x9
0000000000365fe8	b.eq	0x365ffc
0000000000365fec	ldr	x9, [x26]
0000000000365ff0	str	x9, [x8], #0x8
0000000000365ff4	stur	x8, [x29, #-0x78]
0000000000365ff8	b	0x366088
0000000000365ffc	ldur	x9, [x29, #-0x80]
0000000000366000	sub	x8, x8, x9
0000000000366004	asr	x27, x8, #3
0000000000366008	add	x9, x27, #0x1
000000000036600c	lsr	x10, x9, #61
0000000000366010	cbnz	x10, 0x3668c8
0000000000366014	asr	x10, x8, #2
0000000000366018	cmp	x10, x9
000000000036601c	csel	x9, x10, x9, hi
0000000000366020	mov	x10, #0x7ffffffffffffff8
0000000000366024	cmp	x8, x10
0000000000366028	csel	x1, x9, x28, lo
000000000036602c	cbz	x1, 0x36603c
0000000000366030	mov	x0, x25
0000000000366034	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000366038	b	0x366040
000000000036603c	mov	x0, #0x0
0000000000366040	add	x9, x0, x27, lsl #3
0000000000366044	ldr	x8, [x26]
0000000000366048	mov	x10, x9
000000000036604c	str	x8, [x10], #0x8
0000000000366050	ldp	x11, x8, [x29, #-0x80]
0000000000366054	cmp	x8, x11
0000000000366058	b.eq	0x366070
000000000036605c	ldr	x12, [x8, #-0x8]!
0000000000366060	str	x12, [x9, #-0x8]!
0000000000366064	cmp	x8, x11
0000000000366068	b.ne	0x36605c
000000000036606c	ldur	x8, [x29, #-0x80]
0000000000366070	add	x11, x0, x1, lsl #3
0000000000366074	stp	x9, x10, [x29, #-0x80]
0000000000366078	stur	x11, [x29, #-0x70]
000000000036607c	cbz	x8, 0x366088
0000000000366080	mov	x0, x8
0000000000366084	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000366088	add	x23, x23, #0x8
000000000036608c	ldr	x8, [sp, #0x2d8]
0000000000366090	cmp	x23, x8
0000000000366094	b.ne	0x365fbc
0000000000366098	mov	x0, x19
000000000036609c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003660a0	ldr	x20, [x0]
00000000003660a4	sub	x8, x29, #0x80
00000000003660a8	add	x23, x8, #0x10
00000000003660ac	mov	x24, #0x7ffffffffffffff8
00000000003660b0	mov	x25, #0x1fffffffffffffff
00000000003660b4	mov	x0, x19
00000000003660b8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003660bc	ldr	x8, [x0, #0x8]
00000000003660c0	cmp	x20, x8
00000000003660c4	b.eq	0x3661e8
00000000003660c8	ldp	x9, x8, [x29, #-0x80]
00000000003660cc	cmp	x9, x8
00000000003660d0	b.eq	0x3660fc
00000000003660d4	ldr	x11, [x20]
00000000003660d8	mov	x10, x9
00000000003660dc	ldr	x12, [x10]
00000000003660e0	cmp	x12, x11
00000000003660e4	b.eq	0x366100
00000000003660e8	add	x10, x10, #0x8
00000000003660ec	cmp	x10, x8
00000000003660f0	b.ne	0x3660dc
00000000003660f4	mov	x10, x8
00000000003660f8	b	0x366100
00000000003660fc	mov	x10, x9
0000000000366100	cmp	x10, x8
0000000000366104	b.ne	0x3661a8
0000000000366108	ldur	x10, [x29, #-0x70]
000000000036610c	cmp	x8, x10
0000000000366110	b.eq	0x366124
0000000000366114	ldr	x9, [x20]
0000000000366118	str	x9, [x8], #0x8
000000000036611c	stur	x8, [x29, #-0x78]
0000000000366120	b	0x3661a8
0000000000366124	sub	x8, x8, x9
0000000000366128	asr	x26, x8, #3
000000000036612c	add	x9, x26, #0x1
0000000000366130	lsr	x10, x9, #61
0000000000366134	cbnz	x10, 0x3668d4
0000000000366138	asr	x10, x8, #2
000000000036613c	cmp	x10, x9
0000000000366140	csel	x9, x10, x9, hi
0000000000366144	cmp	x8, x24
0000000000366148	csel	x1, x9, x25, lo
000000000036614c	cbz	x1, 0x36615c
0000000000366150	mov	x0, x23
0000000000366154	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000366158	b	0x366160
000000000036615c	mov	x0, #0x0
0000000000366160	add	x9, x0, x26, lsl #3
0000000000366164	ldr	x8, [x20]
0000000000366168	mov	x10, x9
000000000036616c	str	x8, [x10], #0x8
0000000000366170	ldp	x11, x8, [x29, #-0x80]
0000000000366174	cmp	x8, x11
0000000000366178	b.eq	0x366190
000000000036617c	ldr	x12, [x8, #-0x8]!
0000000000366180	str	x12, [x9, #-0x8]!
0000000000366184	cmp	x8, x11
0000000000366188	b.ne	0x36617c
000000000036618c	ldur	x8, [x29, #-0x80]
0000000000366190	add	x11, x0, x1, lsl #3
0000000000366194	stp	x9, x10, [x29, #-0x80]
0000000000366198	stur	x11, [x29, #-0x70]
000000000036619c	cbz	x8, 0x3661a8
00000000003661a0	mov	x0, x8
00000000003661a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003661a8	add	x20, x20, #0x8
00000000003661ac	b	0x3660b4
00000000003661b0	mov	x0, x19
00000000003661b4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003661b8	ldr	x20, [x0]
00000000003661bc	mov	x0, x19
00000000003661c0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003661c4	ldr	x3, [x0, #0x8]
00000000003661c8	sub	x8, x3, x20
00000000003661cc	asr	x4, x8, #3
00000000003661d0	sub	x0, x29, #0x80
00000000003661d4	mov	x1, #0x0
00000000003661d8	mov	x2, x20
00000000003661dc	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EENS7_IPS2_EESA_T_T0_l
00000000003661e0	mov	w25, #0x0
00000000003661e4	b	0x3661fc
00000000003661e8	ldr	x0, [sp, #0x2d0]
00000000003661ec	cbz	x0, 0x3661f8
00000000003661f0	str	x0, [sp, #0x2d8]
00000000003661f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003661f8	ldr	w25, [sp, #0x18]
00000000003661fc	ldr	x23, [x21, #0xd8]
0000000000366200	add	x24, x22, #0x518
0000000000366204	ldr	x8, [x22, #0x518]
0000000000366208	ldr	x8, [x8, #0xf8]
000000000036620c	mov	x0, x24
0000000000366210	blr	x8
0000000000366214	ldr	x1, [x22, #0x570]
0000000000366218	sub	x0, x29, #0x98
000000000036621c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000366220	add	x0, sp, #0x2d0
0000000000366224	sub	x2, x29, #0x98
0000000000366228	mov	x1, x22
000000000036622c	mov	w3, #0x0
0000000000366230	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000366234	movi.2d	v0, #0000000000000000
0000000000366238	stur	q0, [sp, #0x78]
000000000036623c	add	x8, sp, #0x60
0000000000366240	stur	q0, [x8, #0xd8]
0000000000366244	stur	q0, [x8, #0xc8]
0000000000366248	stur	q0, [x8, #0xb8]
000000000036624c	stur	q0, [x8, #0xa8]
0000000000366250	stur	q0, [x8, #0x98]
0000000000366254	stur	q0, [x8, #0x88]
0000000000366258	stur	q0, [x8, #0x78]
000000000036625c	stur	q0, [x8, #0x68]
0000000000366260	stur	q0, [x8, #0x58]
0000000000366264	stur	q0, [x8, #0x48]
0000000000366268	stur	q0, [sp, #0x98]
000000000036626c	stur	q0, [sp, #0x88]
0000000000366270	stur	q0, [sp, #0x68]
0000000000366274	mov	x8, #0x101
0000000000366278	movk	x8, #0x1, lsl #16
000000000036627c	movk	x8, #0xa831, lsl #32
0000000000366280	movk	x8, #0x1722, lsl #48
0000000000366284	str	x8, [sp, #0x60]
0000000000366288	add	x8, sp, #0x60
000000000036628c	add	x9, x8, #0x18
0000000000366290	stp	xzr, xzr, [sp, #0x78]
0000000000366294	str	x9, [sp, #0x70]
0000000000366298	add	x9, x8, #0x30
000000000036629c	stp	x9, xzr, [sp, #0x88]
00000000003662a0	add	x9, x8, #0x50
00000000003662a4	stp	xzr, xzr, [sp, #0xb0]
00000000003662a8	str	xzr, [sp, #0x98]
00000000003662ac	str	x9, [sp, #0xa8]
00000000003662b0	add	x9, x8, #0x68
00000000003662b4	stp	x9, xzr, [sp, #0xc0]
00000000003662b8	add	x9, x8, #0x80
00000000003662bc	stp	xzr, xzr, [sp, #0xe0]
00000000003662c0	stp	xzr, x9, [sp, #0xd0]
00000000003662c4	add	x9, x8, #0x98
00000000003662c8	stp	x9, xzr, [sp, #0xf0]
00000000003662cc	add	x9, x8, #0xb8
00000000003662d0	stp	xzr, xzr, [sp, #0x118]
00000000003662d4	str	xzr, [sp, #0x100]
00000000003662d8	str	x9, [sp, #0x110]
00000000003662dc	add	x8, x8, #0xd8
00000000003662e0	stp	xzr, xzr, [sp, #0x140]
00000000003662e4	stp	x8, xzr, [sp, #0x130]
00000000003662e8	add	x0, sp, #0x60
00000000003662ec	add	x1, sp, #0x2d0
00000000003662f0	bl	__ZN13LabelExpander12ExpandLabelsERK11CdSelection
; ... (truncated 454 instructions)
```

### `Page::TitleTab(int)`

- **符号原名**：`__ZN4Page8TitleTabEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：691 行

```asm
0000000000344c38	sub	sp, sp, #0x1b0
0000000000344c3c	stp	d13, d12, [sp, #0x120]
0000000000344c40	stp	d11, d10, [sp, #0x130]
0000000000344c44	stp	d9, d8, [sp, #0x140]
0000000000344c48	stp	x28, x27, [sp, #0x150]
0000000000344c4c	stp	x26, x25, [sp, #0x160]
0000000000344c50	stp	x24, x23, [sp, #0x170]
0000000000344c54	stp	x22, x21, [sp, #0x180]
0000000000344c58	stp	x20, x19, [sp, #0x190]
0000000000344c5c	stp	x29, x30, [sp, #0x1a0]
0000000000344c60	add	x29, sp, #0x1a0
0000000000344c64	mov	x20, x1
0000000000344c68	mov	x19, x0
0000000000344c6c	mov	w0, #0x11
0000000000344c70	bl	__Z18IsFeatureAvailable7Feature
0000000000344c74	cbz	w0, 0x344d14
0000000000344c78	ldr	x0, [x19, #0x1668]
0000000000344c7c	cbz	x0, 0x344d14
0000000000344c80	adrp	x1, 829 ; 0x681000
0000000000344c84	add	x1, x1, #0xf18
0000000000344c88	adrp	x2, 851 ; 0x697000
0000000000344c8c	add	x2, x2, #0x598
0000000000344c90	mov	x3, #0x0
0000000000344c94	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000344c98	cbz	x0, 0x344d14
0000000000344c9c	mov	x21, x0
0000000000344ca0	ldr	x0, [x0, #0x2a0]
0000000000344ca4	cbz	x0, 0x344d14
0000000000344ca8	adrp	x1, 847 ; 0x693000
0000000000344cac	add	x1, x1, #0x818
0000000000344cb0	adrp	x2, 857 ; 0x69d000
0000000000344cb4	add	x2, x2, #0x620
0000000000344cb8	mov	x3, #0x0
0000000000344cbc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000344cc0	cbz	x0, 0x344d14
0000000000344cc4	mov	x22, x0
0000000000344cc8	add	x0, x21, #0x248
0000000000344ccc	ldrsb	w8, [x21, #0x25f]
0000000000344cd0	tbz	w8, #0x1f, 0x344cd8
0000000000344cd4	ldr	x0, [x0]
0000000000344cd8	bl	0x575b6c ; symbol stub for: _atoi
0000000000344cdc	mov	x2, x0
0000000000344ce0	mov	x0, x22
0000000000344ce4	mov	x1, x20
0000000000344ce8	ldp	x29, x30, [sp, #0x1a0]
0000000000344cec	ldp	x20, x19, [sp, #0x190]
0000000000344cf0	ldp	x22, x21, [sp, #0x180]
0000000000344cf4	ldp	x24, x23, [sp, #0x170]
0000000000344cf8	ldp	x26, x25, [sp, #0x160]
0000000000344cfc	ldp	x28, x27, [sp, #0x150]
0000000000344d00	ldp	d9, d8, [sp, #0x140]
0000000000344d04	ldp	d11, d10, [sp, #0x130]
0000000000344d08	ldp	d13, d12, [sp, #0x120]
0000000000344d0c	add	sp, sp, #0x1b0
0000000000344d10	b	__ZN19CDStoichiometryGrid12OnTabEnteredEii
0000000000344d14	sub	w8, w20, #0x1c
0000000000344d18	cmp	w8, #0x3
0000000000344d1c	b.hi	0x345694
0000000000344d20	add	x23, sp, #0x90
0000000000344d24	adrp	x9, 595 ; 0x597000
0000000000344d28	add	x9, x9, #0x5af
0000000000344d2c	adr	x10, #16
0000000000344d30	ldrb	w11, [x9, x8]
0000000000344d34	add	x10, x10, x11, lsl #2
0000000000344d38	br	x10
0000000000344d3c	mov	x0, x19
0000000000344d40	bl	__ZNK4Page20GetEditingTextObjectEv
0000000000344d44	mov	x20, x0
0000000000344d48	mov	x0, x19
0000000000344d4c	mov	w1, #0x0
0000000000344d50	bl	__ZN4Page10EndEditingEb
0000000000344d54	sub	x8, x29, #0xc0
0000000000344d58	mov	x0, x20
0000000000344d5c	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000344d60	ldr	q0, [x23, #0x50]
0000000000344d64	str	q0, [x23, #0x30]
0000000000344d68	add	x2, sp, #0xc0
0000000000344d6c	mov	x0, x19
0000000000344d70	mov	x1, x20
0000000000344d74	bl	__ZL17FindCaptionToLeftP4PageP6CDTextN2cs12RectTemplateIiEE
0000000000344d78	cbnz	x0, 0x344e38
0000000000344d7c	b	0x345588
0000000000344d80	stur	wzr, [x29, #-0xc0]
0000000000344d84	stur	xzr, [x29, #-0xb8]
0000000000344d88	sturb	wzr, [x29, #-0xb0]
0000000000344d8c	sub	x8, x29, #0xc0
0000000000344d90	add	x0, x8, #0x14
0000000000344d94	mov	w1, #0x3
0000000000344d98	bl	__ZN7CDColorC1E11ColorMethod
0000000000344d9c	mov	x0, x19
0000000000344da0	bl	__ZNK4Page20GetEditingTextObjectEv
0000000000344da4	mov	x21, x0
0000000000344da8	ldr	x8, [x0]
0000000000344dac	ldr	x9, [x8, #0x1f8]
0000000000344db0	add	x8, sp, #0xc0
0000000000344db4	blr	x9
0000000000344db8	ldp	d9, d10, [sp, #0xc8]
0000000000344dbc	mov	x0, x19
0000000000344dc0	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000344dc4	ldr	x8, [x0]
0000000000344dc8	ldr	x8, [x8, #0x60]
0000000000344dcc	blr	x8
0000000000344dd0	tbz	w0, #0x0, 0x344eb8
0000000000344dd4	mov	x0, x19
0000000000344dd8	mov	w1, #0x0
0000000000344ddc	bl	__ZN4Page10EndEditingEb
0000000000344de0	add	x8, sp, #0xc0
0000000000344de4	mov	x0, x21
0000000000344de8	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000344dec	ldp	w25, w27, [sp, #0xc0]
0000000000344df0	ldp	w26, w24, [sp, #0xc8]
0000000000344df4	b	0x344ee8
0000000000344df8	mov	x0, x19
0000000000344dfc	bl	__ZNK4Page20GetEditingTextObjectEv
0000000000344e00	mov	x20, x0
0000000000344e04	mov	x0, x19
0000000000344e08	mov	w1, #0x0
0000000000344e0c	bl	__ZN4Page10EndEditingEb
0000000000344e10	sub	x8, x29, #0xc0
0000000000344e14	mov	x0, x20
0000000000344e18	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000344e1c	ldr	q0, [x23, #0x50]
0000000000344e20	str	q0, [x23, #0x30]
0000000000344e24	add	x2, sp, #0xc0
0000000000344e28	mov	x0, x19
0000000000344e2c	mov	x1, x20
0000000000344e30	bl	__ZL16FindCaptionAboveP4PageP6CDTextN2cs12RectTemplateIiEE
0000000000344e34	cbz	x0, 0x345588
0000000000344e38	ldr	x8, [x0]
0000000000344e3c	ldr	x8, [x8, #0x320]
0000000000344e40	b	0x345690
0000000000344e44	stur	wzr, [x29, #-0xc0]
0000000000344e48	stur	xzr, [x29, #-0xb8]
0000000000344e4c	sturb	wzr, [x29, #-0xb0]
0000000000344e50	sub	x8, x29, #0xc0
0000000000344e54	add	x0, x8, #0x14
0000000000344e58	mov	w1, #0x3
0000000000344e5c	bl	__ZN7CDColorC1E11ColorMethod
0000000000344e60	mov	x0, x19
0000000000344e64	bl	__ZNK4Page20GetEditingTextObjectEv
0000000000344e68	mov	x21, x0
0000000000344e6c	ldr	x8, [x0]
0000000000344e70	ldr	x9, [x8, #0x1f8]
0000000000344e74	add	x8, sp, #0xc0
0000000000344e78	blr	x9
0000000000344e7c	ldp	d9, d10, [sp, #0xc8]
0000000000344e80	mov	x0, x19
0000000000344e84	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000344e88	ldr	x8, [x0]
0000000000344e8c	ldr	x8, [x8, #0x60]
0000000000344e90	blr	x8
0000000000344e94	cbz	w0, 0x344f1c
0000000000344e98	mov	x0, x19
0000000000344e9c	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000344ea0	ldr	x8, [x0]
0000000000344ea4	ldr	x9, [x8, #0xe8]
0000000000344ea8	add	x8, sp, #0xc0
0000000000344eac	blr	x9
0000000000344eb0	mov	x21, #0x0
0000000000344eb4	b	0x344f28
0000000000344eb8	mov	x0, x19
0000000000344ebc	bl	__ZNK4Page19GetActiveTextEditorEv
0000000000344ec0	ldr	x8, [x0]
0000000000344ec4	ldr	x9, [x8, #0xe8]
0000000000344ec8	add	x8, sp, #0xc0
0000000000344ecc	blr	x9
0000000000344ed0	ldp	w25, w27, [sp, #0xc0]
0000000000344ed4	ldp	w26, w24, [sp, #0xc8]
0000000000344ed8	mov	x0, x19
0000000000344edc	mov	w1, #0x0
0000000000344ee0	bl	__ZN4Page10EndEditingEb
0000000000344ee4	mov	x21, #0x0
0000000000344ee8	stp	w25, w27, [sp, #0xb0]
0000000000344eec	stp	w26, w24, [sp, #0xb8]
0000000000344ef0	add	x2, sp, #0xb0
0000000000344ef4	mov	x0, x19
0000000000344ef8	mov	x1, x21
0000000000344efc	bl	__ZL18FindCaptionToRightP4PageP6CDTextN2cs12RectTemplateIiEE
0000000000344f00	mov	x20, x0
0000000000344f04	cbz	x0, 0x344f70
0000000000344f08	add	x8, sp, #0xc0
0000000000344f0c	mov	x0, x20
0000000000344f10	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000344f14	ldr	w28, [sp, #0xc4]
0000000000344f18	b	0x344f74
0000000000344f1c	add	x8, sp, #0xc0
0000000000344f20	mov	x0, x21
0000000000344f24	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000344f28	ldp	w27, w24, [sp, #0xc0]
0000000000344f2c	ldp	w26, w25, [sp, #0xc8]
0000000000344f30	mov	x0, x19
0000000000344f34	mov	w1, #0x0
0000000000344f38	bl	__ZN4Page10EndEditingEb
0000000000344f3c	stp	w27, w24, [sp, #0xb0]
0000000000344f40	stp	w26, w25, [sp, #0xb8]
0000000000344f44	add	x2, sp, #0xb0
0000000000344f48	mov	x0, x19
0000000000344f4c	mov	x1, x21
0000000000344f50	bl	__ZL16FindCaptionBelowP4PageP6CDTextN2cs12RectTemplateIiEE
0000000000344f54	mov	x20, x0
0000000000344f58	cbz	x0, 0x345274
0000000000344f5c	add	x8, sp, #0xc0
0000000000344f60	mov	x0, x20
0000000000344f64	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000344f68	ldr	w28, [sp, #0xc4]
0000000000344f6c	b	0x345278
0000000000344f70	mov	w28, #0x0
0000000000344f74	stp	w25, w27, [sp, #0xa0]
0000000000344f78	stp	w26, w24, [sp, #0xa8]
0000000000344f7c	add	x2, sp, #0xa0
0000000000344f80	mov	x0, x19
0000000000344f84	mov	x1, x21
0000000000344f88	bl	__ZL16FindCaptionAboveP4PageP6CDTextN2cs12RectTemplateIiEE
0000000000344f8c	cbz	x0, 0x34503c
0000000000344f90	mov	x22, x0
0000000000344f94	add	x8, sp, #0xc0
0000000000344f98	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000344f9c	ldr	q0, [x23, #0x30]
0000000000344fa0	str	q0, [x23]
0000000000344fa4	add	x2, sp, #0x90
0000000000344fa8	mov	x0, x19
0000000000344fac	mov	x1, x22
0000000000344fb0	bl	__ZL18FindCaptionToRightP4PageP6CDTextN2cs12RectTemplateIiEE
0000000000344fb4	cbz	x0, 0x34503c
0000000000344fb8	mov	x22, x0
0000000000344fbc	add	x8, sp, #0xc0
0000000000344fc0	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000344fc4	ldr	q0, [x23, #0x30]
0000000000344fc8	cbz	x20, 0x344fd8
0000000000344fcc	mov.s	w8, v0[1]
0000000000344fd0	cmp	w28, w8
0000000000344fd4	b.lt	0x345684
0000000000344fd8	str	q0, [sp, #0x30]
0000000000344fdc	add	x2, sp, #0x30
0000000000344fe0	mov	x0, x19
0000000000344fe4	mov	x1, x21
0000000000344fe8	bl	__ZL16FindCaptionBelowP4PageP6CDTextN2cs12RectTemplateIiEE
0000000000344fec	cbz	x0, 0x3455e8
0000000000344ff0	mov	x20, x0
0000000000344ff4	add	x8, sp, #0xc0
0000000000344ff8	mov	x0, x20
0000000000344ffc	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000345000	ldp	w8, w9, [sp, #0xc0]
0000000000345004	ldr	d0, [sp, #0xc8]
0000000000345008	fmov	w10, s0
000000000034500c	cmp	w10, w25
0000000000345010	ccmp	w9, w24, #0x4, gt
0000000000345014	b.gt	0x3455d0
0000000000345018	stp	w8, w9, [sp, #0x8]
000000000034501c	str	d0, [sp, #0x10]
; ... (truncated 441 instructions)
```

### `Page::ProcessSomeChangedChemistry(bool)`

- **符号原名**：`__ZN4Page27ProcessSomeChangedChemistryEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：604 行

```asm
000000000035b34c	sub	sp, sp, #0x160
000000000035b350	stp	d9, d8, [sp, #0xf0]
000000000035b354	stp	x28, x27, [sp, #0x100]
000000000035b358	stp	x26, x25, [sp, #0x110]
000000000035b35c	stp	x24, x23, [sp, #0x120]
000000000035b360	stp	x22, x21, [sp, #0x130]
000000000035b364	stp	x20, x19, [sp, #0x140]
000000000035b368	stp	x29, x30, [sp, #0x150]
000000000035b36c	add	x29, sp, #0x150
000000000035b370	str	w1, [sp, #0x14]
000000000035b374	mov	x19, x0
000000000035b378	bl	__Z16Sys_GetTickCountv
000000000035b37c	add	w8, w0, #0x5
000000000035b380	stp	wzr, w8, [sp, #0xc]
000000000035b384	stp	xzr, xzr, [x29, #-0x88]
000000000035b388	stur	xzr, [x29, #-0x78]
000000000035b38c	sub	x8, x29, #0x88
000000000035b390	add	x8, x8, #0x10
000000000035b394	str	x8, [sp, #0x38]
000000000035b398	mov	w8, #0x1674
000000000035b39c	add	x20, x19, x8
000000000035b3a0	add	x8, x19, #0x518
000000000035b3a4	str	x8, [sp, #0x48]
000000000035b3a8	mov	w8, #0x16b8
000000000035b3ac	add	x8, x19, x8
000000000035b3b0	str	x8, [sp, #0x18]
000000000035b3b4	add	x21, x19, #0xd98
000000000035b3b8	add	x22, x19, #0xda0
000000000035b3bc	add	x8, sp, #0x50
000000000035b3c0	add	x23, x8, #0x8
000000000035b3c4	add	x8, sp, #0x90
000000000035b3c8	add	x8, x8, #0x8
000000000035b3cc	str	x8, [sp, #0x20]
000000000035b3d0	adrp	x25, 824 ; 0x693000
000000000035b3d4	add	x25, x25, #0x818
000000000035b3d8	stp	x20, x21, [sp, #0x28]
000000000035b3dc	str	x19, [sp, #0x40]
000000000035b3e0	ldrb	w8, [x20]
000000000035b3e4	cbnz	w8, 0x35b400
000000000035b3e8	ldr	x8, [x19, #0xda8]
000000000035b3ec	cbz	x8, 0x35ba70
000000000035b3f0	bl	__Z16Sys_GetTickCountv
000000000035b3f4	ldr	w8, [sp, #0x10]
000000000035b3f8	cmp	w0, w8
000000000035b3fc	b.hs	0x35ba70
000000000035b400	strb	wzr, [x20]
000000000035b404	ldr	x1, [x19, #0x8]
000000000035b408	ldr	d8, [x1, #0x68]
000000000035b40c	add	x0, sp, #0x50
000000000035b410	bl	__ZN12UndoResetterC1EP12DocumentBase
000000000035b414	ldr	x0, [sp, #0x48]
000000000035b418	bl	__ZNK11CdSelection11GetAnalyzerEv
000000000035b41c	bl	__ZNK16MoleculeAnalyzer16GetChemistryHashEv
000000000035b420	mov	x26, x0
000000000035b424	ldr	w8, [x19, #0x1670]
000000000035b428	cmp	w0, w8
000000000035b42c	b.eq	0x35b43c
000000000035b430	ldr	x0, [sp, #0x18]
000000000035b434	bl	__ZN11BroadcasterIJEE5QueueEv
000000000035b438	str	w26, [x19, #0x1670]
000000000035b43c	add	x0, sp, #0x50
000000000035b440	bl	__ZN12UndoResetterD1Ev
000000000035b444	ldr	x1, [x19, #0x8]
000000000035b448	sub	x0, x29, #0x98
000000000035b44c	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000035b450	ldr	x8, [x19, #0xda8]
000000000035b454	ldr	x20, [x19, #0xd98]
000000000035b458	cbz	x8, 0x35b464
000000000035b45c	ldr	x24, [x20, #0x20]
000000000035b460	b	0x35b468
000000000035b464	mov	x24, #0x0
000000000035b468	cmp	x20, x22
000000000035b46c	b.eq	0x35b5c0
000000000035b470	mov	x21, #0x0
000000000035b474	ldr	x27, [x20, #0x20]
000000000035b478	ldr	w28, [x27, #0x28]
000000000035b47c	cmp	w28, #0x1
000000000035b480	b.lt	0x35b584
000000000035b484	ldr	w8, [x27, #0x2c]
000000000035b488	cmp	w8, #0x1
000000000035b48c	b.lt	0x35b584
000000000035b490	mov	x0, x27
000000000035b494	mov	x1, x25
000000000035b498	adrp	x2, 826 ; 0x695000
000000000035b49c	add	x2, x2, #0xa68
000000000035b4a0	mov	x3, #0x0
000000000035b4a4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000035b4a8	cbz	x0, 0x35b570
000000000035b4ac	mov	x26, x0
000000000035b4b0	ldp	x8, x9, [x29, #-0x80]
000000000035b4b4	cmp	x8, x9
000000000035b4b8	b.eq	0x35b4c8
000000000035b4bc	str	x26, [x8], #0x8
000000000035b4c0	stur	x8, [x29, #-0x80]
000000000035b4c4	b	0x35b55c
000000000035b4c8	mov	x19, x25
000000000035b4cc	ldur	x9, [x29, #-0x88]
000000000035b4d0	sub	x8, x8, x9
000000000035b4d4	asr	x25, x8, #3
000000000035b4d8	add	x9, x25, #0x1
000000000035b4dc	lsr	x10, x9, #61
000000000035b4e0	cbnz	x10, 0x35bbb8
000000000035b4e4	asr	x10, x8, #2
000000000035b4e8	cmp	x10, x9
000000000035b4ec	csel	x9, x10, x9, hi
000000000035b4f0	mov	x10, #0x7ffffffffffffff8
000000000035b4f4	cmp	x8, x10
000000000035b4f8	mov	x8, #0x1fffffffffffffff
000000000035b4fc	csel	x1, x9, x8, lo
000000000035b500	cbz	x1, 0x35b510
000000000035b504	ldr	x0, [sp, #0x38]
000000000035b508	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000035b50c	b	0x35b514
000000000035b510	mov	x0, #0x0
000000000035b514	add	x9, x0, x25, lsl #3
000000000035b518	mov	x10, x9
000000000035b51c	str	x26, [x10], #0x8
000000000035b520	ldp	x11, x8, [x29, #-0x88]
000000000035b524	mov	x25, x19
000000000035b528	cmp	x8, x11
000000000035b52c	b.eq	0x35b544
000000000035b530	ldr	x12, [x8, #-0x8]!
000000000035b534	str	x12, [x9, #-0x8]!
000000000035b538	cmp	x8, x11
000000000035b53c	b.ne	0x35b530
000000000035b540	ldur	x8, [x29, #-0x88]
000000000035b544	add	x11, x0, x1, lsl #3
000000000035b548	stp	x9, x10, [x29, #-0x88]
000000000035b54c	stur	x11, [x29, #-0x78]
000000000035b550	cbz	x8, 0x35b55c
000000000035b554	mov	x0, x8
000000000035b558	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035b55c	cbz	x21, 0x35b56c
000000000035b560	ldr	w8, [x21, #0x28]
000000000035b564	cmp	w28, w8
000000000035b568	b.ge	0x35b570
000000000035b56c	mov	x21, x26
000000000035b570	cbz	x24, 0x35b580
000000000035b574	ldr	w8, [x24, #0x28]
000000000035b578	cmp	w28, w8
000000000035b57c	b.ge	0x35b584
000000000035b580	mov	x24, x27
000000000035b584	ldr	x9, [x20, #0x8]
000000000035b588	cbz	x9, 0x35b59c
000000000035b58c	mov	x8, x9
000000000035b590	ldr	x9, [x9]
000000000035b594	cbnz	x9, 0x35b58c
000000000035b598	b	0x35b5b0
000000000035b59c	ldr	x8, [x20, #0x10]
000000000035b5a0	ldr	x9, [x8]
000000000035b5a4	cmp	x9, x20
000000000035b5a8	mov	x20, x8
000000000035b5ac	b.ne	0x35b59c
000000000035b5b0	mov	x20, x8
000000000035b5b4	cmp	x8, x22
000000000035b5b8	b.ne	0x35b474
000000000035b5bc	b	0x35b5c4
000000000035b5c0	mov	x21, #0x0
000000000035b5c4	cmp	x21, #0x0
000000000035b5c8	csel	x27, x24, x21, eq
000000000035b5cc	cbz	x27, 0x35b7ac
000000000035b5d0	ldr	x19, [sp, #0x40]
000000000035b5d4	ldr	x1, [x19, #0x8]
000000000035b5d8	add	x0, sp, #0xa8
000000000035b5dc	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000035b5e0	add	x8, sp, #0x50
000000000035b5e4	mov	x0, x27
000000000035b5e8	mov	x1, #0x0
000000000035b5ec	mov	w2, #0x0
000000000035b5f0	bl	__Z22StructureSetContainingPK8CDObjectP11CDObjectSetI6CDAtomEb
000000000035b5f4	ldr	x0, [sp, #0x48]
000000000035b5f8	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
000000000035b5fc	add	x8, sp, #0x90
000000000035b600	add	x1, sp, #0x50
000000000035b604	bl	__ZNK15BracketAnalyzer30GetEnclosingBracketsAndChargesERK11CDObjectSetI8CDObjectE
000000000035b608	add	x0, sp, #0x50
000000000035b60c	add	x1, sp, #0x90
000000000035b610	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000035b614	ldr	x1, [sp, #0x98]
000000000035b618	add	x0, sp, #0x90
000000000035b61c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035b620	ldr	x20, [sp, #0x50]
000000000035b624	cmp	x20, x23
000000000035b628	b.eq	0x35b728
000000000035b62c	ldr	x8, [x20, #0x20]
000000000035b630	ldr	x21, [x8, #0x30]
000000000035b634	cbz	x21, 0x35b66c
000000000035b638	str	x21, [sp, #0x90]
000000000035b63c	add	x0, sp, #0x50
000000000035b640	add	x1, sp, #0x90
000000000035b644	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000035b648	cmp	x23, x0
000000000035b64c	b.ne	0x35b66c
000000000035b650	str	x21, [sp, #0x90]
000000000035b654	add	x0, sp, #0x50
000000000035b658	add	x1, sp, #0x90
000000000035b65c	add	x2, sp, #0x90
000000000035b660	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000035b664	ldr	x21, [x21, #0x30]
000000000035b668	cbnz	x21, 0x35b638
000000000035b66c	ldr	x9, [x20, #0x8]
000000000035b670	cbz	x9, 0x35b684
000000000035b674	mov	x8, x9
000000000035b678	ldr	x9, [x9]
000000000035b67c	cbnz	x9, 0x35b674
000000000035b680	b	0x35b698
000000000035b684	ldr	x8, [x20, #0x10]
000000000035b688	ldr	x9, [x8]
000000000035b68c	cmp	x9, x20
000000000035b690	mov	x20, x8
000000000035b694	b.ne	0x35b684
000000000035b698	mov	x20, x8
000000000035b69c	cmp	x8, x23
000000000035b6a0	b.ne	0x35b62c
000000000035b6a4	ldr	x20, [sp, #0x50]
000000000035b6a8	cmp	x20, x23
000000000035b6ac	b.eq	0x35b728
000000000035b6b0	ldr	x0, [x20, #0x20]
000000000035b6b4	cbz	x0, 0x35b6f0
000000000035b6b8	mov	x1, x25
000000000035b6bc	adrp	x2, 826 ; 0x695000
000000000035b6c0	add	x2, x2, #0xa68
000000000035b6c4	mov	x3, #0x0
000000000035b6c8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000035b6cc	cbz	x0, 0x35b6f0
000000000035b6d0	ldr	w8, [x0, #0xf0]
000000000035b6d4	cmp	w8, #0x10
000000000035b6d8	b.ne	0x35b6f0
000000000035b6dc	ldr	w8, [x0, #0x138]
000000000035b6e0	cmp	w8, #0x4
000000000035b6e4	ccmp	w8, #0x3, #0x4, ls
000000000035b6e8	b.eq	0x35b6f0
000000000035b6ec	bl	__ZN6CDAtom14InvalidateRankEv
000000000035b6f0	ldr	x9, [x20, #0x8]
000000000035b6f4	cbz	x9, 0x35b708
000000000035b6f8	mov	x8, x9
000000000035b6fc	ldr	x9, [x9]
000000000035b700	cbnz	x9, 0x35b6f8
000000000035b704	b	0x35b71c
000000000035b708	ldr	x8, [x20, #0x10]
000000000035b70c	ldr	x9, [x8]
000000000035b710	cmp	x9, x20
000000000035b714	mov	x20, x8
000000000035b718	b.ne	0x35b708
000000000035b71c	mov	x20, x8
000000000035b720	cmp	x8, x23
000000000035b724	b.ne	0x35b6b0
000000000035b728	add	x0, sp, #0x90
000000000035b72c	add	x1, sp, #0x50
000000000035b730	bl	__ZNK9StereoCIP27CalculateCIPStereochemistryERK11CDObjectSetI8CDObjectE
; ... (truncated 354 instructions)
```

### `Page::Page(DocumentMac*, CDTable*)`

- **符号原名**：`__ZN4PageC2EP11DocumentMacP7CDTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：412 行

```asm
0000000000359b8c	sub	sp, sp, #0xe0
0000000000359b90	stp	x28, x27, [sp, #0x80]
0000000000359b94	stp	x26, x25, [sp, #0x90]
0000000000359b98	stp	x24, x23, [sp, #0xa0]
0000000000359b9c	stp	x22, x21, [sp, #0xb0]
0000000000359ba0	stp	x20, x19, [sp, #0xc0]
0000000000359ba4	stp	x29, x30, [sp, #0xd0]
0000000000359ba8	add	x29, sp, #0xd0
0000000000359bac	mov	x19, x0
0000000000359bb0	adrp	x8, 838 ; 0x69f000
0000000000359bb4	add	x8, x8, #0xc08
0000000000359bb8	stp	x8, x1, [x0]
0000000000359bbc	str	x2, [x0, #0x10]
0000000000359bc0	mov	x0, x1
0000000000359bc4	bl	__ZNK12DocumentBase8GetMaxIDEv
0000000000359bc8	movi.2d	v0, #0000000000000000
0000000000359bcc	mov	x8, x19
0000000000359bd0	str	q0, [x8, #0x20]!
0000000000359bd4	str	x8, [sp, #0x60]
0000000000359bd8	mov	x8, x19
0000000000359bdc	str	xzr, [x8, #0xd0]!
0000000000359be0	add	w9, w0, #0x1
0000000000359be4	str	w9, [x19, #0x18]
0000000000359be8	mov	x9, x19
0000000000359bec	str	x8, [x9, #0xc8]!
0000000000359bf0	str	x9, [sp, #0x58]
0000000000359bf4	str	xzr, [x19, #0xd8]
0000000000359bf8	stp	q0, q0, [x19, #0x30]
0000000000359bfc	stp	q0, q0, [x19, #0x50]
0000000000359c00	stp	q0, q0, [x19, #0x70]
0000000000359c04	stp	q0, q0, [x19, #0x90]
0000000000359c08	str	q0, [x19, #0xb0]
0000000000359c0c	str	xzr, [x19, #0xc0]
0000000000359c10	mov	x8, x19
0000000000359c14	str	xzr, [x8, #0xe8]!
0000000000359c18	mov	x9, x19
0000000000359c1c	str	x8, [x9, #0xe0]!
0000000000359c20	str	x9, [sp, #0x50]
0000000000359c24	str	xzr, [x19, #0xf0]
0000000000359c28	add	x8, x19, #0x100
0000000000359c2c	stp	xzr, xzr, [x19, #0x100]
0000000000359c30	mov	x9, x19
0000000000359c34	str	x8, [x9, #0xf8]!
0000000000359c38	str	x9, [sp, #0x48]
0000000000359c3c	stp	q0, q0, [x19, #0x110]
0000000000359c40	mov	w8, #0x3f800000
0000000000359c44	str	w8, [x19, #0x130]
0000000000359c48	add	x21, x19, #0x138
0000000000359c4c	add	x8, x19, #0x260
0000000000359c50	str	xzr, [x19, #0x268]
0000000000359c54	str	xzr, [x19, #0x260]
0000000000359c58	stp	q0, q0, [x21]
0000000000359c5c	stp	q0, q0, [x21, #0x20]
0000000000359c60	stp	q0, q0, [x21, #0x40]
0000000000359c64	stp	q0, q0, [x21, #0x60]
0000000000359c68	stp	q0, q0, [x21, #0x80]
0000000000359c6c	stp	q0, q0, [x21, #0xa0]
0000000000359c70	stp	q0, q0, [x21, #0xc0]
0000000000359c74	stp	q0, q0, [x21, #0xe0]
0000000000359c78	stp	q0, q0, [x21, #0x100]
0000000000359c7c	str	x8, [x19, #0x258]
0000000000359c80	add	x20, x19, #0x2b8
0000000000359c84	stp	q0, q0, [x19, #0x270]
0000000000359c88	stp	q0, q0, [x19, #0x290]
0000000000359c8c	mov	x0, x20
0000000000359c90	mov	x1, x19
0000000000359c94	mov	w2, #0x0
0000000000359c98	bl	__ZN13CdLassoedOnlyC1EPK4Pageb
0000000000359c9c	add	x22, x19, #0x518
0000000000359ca0	mov	x0, x22
0000000000359ca4	mov	x1, x19
0000000000359ca8	mov	w2, #0x0
0000000000359cac	str	x20, [sp, #0x40]
0000000000359cb0	bl	__ZN12CdAllObjectsC2EPK4Pageb
0000000000359cb4	add	x23, x19, #0x760
0000000000359cb8	mov	x0, x23
0000000000359cbc	mov	x1, x19
0000000000359cc0	mov	w2, #0x0
0000000000359cc4	mov	w3, #0x0
0000000000359cc8	str	x22, [sp, #0x30]
0000000000359ccc	bl	__ZN13CdStatusStyleC1EPK4Pagebb
0000000000359cd0	add	x27, x19, #0x7a0
0000000000359cd4	mov	x0, x27
0000000000359cd8	mov	x1, x19
0000000000359cdc	mov	w2, #0x1
0000000000359ce0	mov	w3, #0x1
0000000000359ce4	str	x23, [sp, #0x38]
0000000000359ce8	bl	__ZN13CdStatusStyleC1EPK4Pagebb
0000000000359cec	add	x28, x19, #0x7e0
0000000000359cf0	mov	x0, x28
0000000000359cf4	mov	x1, x19
0000000000359cf8	mov	w2, #0x1
0000000000359cfc	bl	__ZN13CdLassoedOnlyC1EPK4Pageb
0000000000359d00	add	x24, x19, #0xa40
0000000000359d04	mov	x0, x24
0000000000359d08	mov	x1, x19
0000000000359d0c	mov	w2, #0x1
0000000000359d10	bl	__ZN12CdAllObjectsC2EPK4Pageb
0000000000359d14	add	x23, x19, #0xc88
0000000000359d18	mov	x0, x23
0000000000359d1c	mov	x1, x19
0000000000359d20	mov	w2, #0x1
0000000000359d24	mov	w3, #0x0
0000000000359d28	bl	__ZN13CdStatusStyleC1EPK4Pagebb
0000000000359d2c	add	x0, x19, #0xcc8
0000000000359d30	mov	w1, #0x2
0000000000359d34	bl	__ZN7CDColorC1E11ColorMethod
0000000000359d38	add	x0, x19, #0xcd8
0000000000359d3c	mov	x1, x19
0000000000359d40	bl	__ZN14BorderLineTypeC1EPK4Page
0000000000359d44	add	x0, x19, #0xd08
0000000000359d48	mov	x1, x19
0000000000359d4c	bl	__ZN14BorderLineTypeC1EPK4Page
0000000000359d50	add	x0, x19, #0xd38
0000000000359d54	mov	x1, x19
0000000000359d58	bl	__ZN14BorderLineTypeC1EPK4Page
0000000000359d5c	add	x0, x19, #0xd68
0000000000359d60	mov	x1, x19
0000000000359d64	bl	__ZN14BorderLineTypeC1EPK4Page
0000000000359d68	mov	w8, #0x162c
0000000000359d6c	str	xzr, [x19, #0xda8]
0000000000359d70	add	x20, x19, x8
0000000000359d74	add	x25, x19, #0xda0
0000000000359d78	str	xzr, [x19, #0xda0]
0000000000359d7c	str	x25, [x19, #0xd98]
0000000000359d80	strb	wzr, [x19, #0xdb0]
0000000000359d84	add	x22, x19, #0xdb8
0000000000359d88	strb	wzr, [x19, #0xdd8]
0000000000359d8c	movi.2d	v0, #0000000000000000
0000000000359d90	stp	q0, q0, [x22]
0000000000359d94	add	x0, x19, #0xde8
0000000000359d98	str	x19, [x19, #0xde0]
0000000000359d9c	mov	w1, #0x800
0000000000359da0	bl	0x575b84 ; symbol stub for: _bzero
0000000000359da4	mov	w8, #0x15f0
0000000000359da8	str	xzr, [x19, #0x15f8]
0000000000359dac	add	x8, x19, x8
0000000000359db0	str	xzr, [x19, #0x15f0]
0000000000359db4	str	x8, [x19, #0x15e8]
0000000000359db8	movi.2d	v0, #0000000000000000
0000000000359dbc	str	q0, [x19, #0x1600]
0000000000359dc0	str	q0, [x19, #0x1610]
0000000000359dc4	str	xzr, [x19, #0x1620]
0000000000359dc8	mov	w8, #0x1
0000000000359dcc	str	w8, [x19, #0x1628]
0000000000359dd0	strb	wzr, [x20]
0000000000359dd4	str	xzr, [x19, #0x1630]
0000000000359dd8	str	xzr, [x19, #0x1640]
0000000000359ddc	str	xzr, [x19, #0x1638]
0000000000359de0	mov	x9, #0x7fefffffffffffff
0000000000359de4	dup.2d	v0, x9
0000000000359de8	stur	q0, [x20, #0x1c]
0000000000359dec	mov	w9, #0x1680
0000000000359df0	add	x26, x19, x9
0000000000359df4	str	xzr, [x19, #0x1688]
0000000000359df8	str	xzr, [x19, #0x1680]
0000000000359dfc	mov	w9, #0x166d
0000000000359e00	str	xzr, [x19, x9]
0000000000359e04	str	xzr, [x19, #0x1658]
0000000000359e08	str	xzr, [x19, #0x1668]
0000000000359e0c	str	xzr, [x19, #0x1660]
0000000000359e10	str	x26, [x19, #0x1678]
0000000000359e14	movi.2d	v0, #0000000000000000
0000000000359e18	str	q0, [x19, #0x1690]
0000000000359e1c	str	q0, [x19, #0x16a0]
0000000000359e20	str	xzr, [x19, #0x16b0]
0000000000359e24	adrp	x9, 807 ; 0x680000
0000000000359e28	add	x9, x9, #0x38
0000000000359e2c	add	x9, x9, #0x10
0000000000359e30	str	x9, [x19, #0x16b8]
0000000000359e34	str	q0, [x19, #0x16c0]
0000000000359e38	str	q0, [x19, #0x16d0]
0000000000359e3c	movi.2d	v0, #0000000000000000
0000000000359e40	mov	w9, #0x3f800000
0000000000359e44	str	w9, [x19, #0x16e0]
0000000000359e48	str	xzr, [x19, #0x16f8]
0000000000359e4c	str	xzr, [x19, #0x16e8]
0000000000359e50	str	xzr, [x19, #0x16f0]
0000000000359e54	str	x8, [x19, #0x1700]
0000000000359e58	adrp	x10, 838 ; 0x69f000
0000000000359e5c	add	x10, x10, #0xc90
0000000000359e60	add	x10, x10, #0x10
0000000000359e64	str	x10, [x19, #0x1708]
0000000000359e68	str	q0, [x19, #0x1710]
0000000000359e6c	str	q0, [x19, #0x1720]
0000000000359e70	str	w9, [x19, #0x1730]
0000000000359e74	str	xzr, [x19, #0x1740]
0000000000359e78	str	xzr, [x19, #0x1738]
0000000000359e7c	str	xzr, [x19, #0x1748]
0000000000359e80	str	x8, [x19, #0x1750]
0000000000359e84	mov	w0, #0x38
0000000000359e88	bl	0x5759bc ; symbol stub for: __Znwm
0000000000359e8c	mov	x20, x0
0000000000359e90	add	x8, sp, #0x68
0000000000359e94	mov	x0, x19
0000000000359e98	bl	__ZNK4Page15GetPagePositionEv
0000000000359e9c	adrp	x8, 827 ; 0x694000
0000000000359ea0	add	x8, x8, #0x790
0000000000359ea4	add	x8, x8, #0x10
0000000000359ea8	adrp	x9, 881 ; 0x6ca000
0000000000359eac	add	x9, x9, #0xb18
0000000000359eb0	str	x8, [x20]
0000000000359eb4	ldr	d0, [x9]
0000000000359eb8	ldr	d1, [sp, #0x68]
0000000000359ebc	stp	d0, d1, [x20, #0x8]
0000000000359ec0	ldr	w8, [sp, #0x70]
0000000000359ec4	str	w8, [x20, #0x18]
0000000000359ec8	stp	xzr, xzr, [x20, #0x28]
0000000000359ecc	str	xzr, [x20, #0x20]
0000000000359ed0	str	x20, [x19, #0x2b0]
0000000000359ed4	mov	x0, x19
0000000000359ed8	ldp	x29, x30, [sp, #0xd0]
0000000000359edc	ldp	x20, x19, [sp, #0xc0]
0000000000359ee0	ldp	x22, x21, [sp, #0xb0]
0000000000359ee4	ldp	x24, x23, [sp, #0xa0]
0000000000359ee8	ldp	x26, x25, [sp, #0x90]
0000000000359eec	ldp	x28, x27, [sp, #0x80]
0000000000359ef0	add	sp, sp, #0xe0
0000000000359ef4	ret
0000000000359ef8	str	x0, [sp, #0x28]
0000000000359efc	mov	x0, x20
0000000000359f00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000359f04	b	0x359f0c
0000000000359f08	str	x0, [sp, #0x28]
0000000000359f0c	add	x9, x19, #0xd98
0000000000359f10	add	x8, x19, #0xde0
0000000000359f14	stp	x8, x9, [sp, #0x18]
0000000000359f18	mov	w8, #0x1610
0000000000359f1c	add	x8, x19, x8
0000000000359f20	str	x8, [sp, #0x10]
0000000000359f24	mov	w8, #0x1678
0000000000359f28	add	x8, x19, x8
0000000000359f2c	str	x8, [sp, #0x8]
0000000000359f30	mov	w8, #0x1690
0000000000359f34	add	x8, x19, x8
0000000000359f38	str	x8, [sp]
0000000000359f3c	mov	w8, #0x16b8
0000000000359f40	add	x20, x19, x8
0000000000359f44	mov	w8, #0x1708
0000000000359f48	add	x0, x19, x8
0000000000359f4c	bl	__ZN11BroadcasterIJPK8CDObjectNS0_10ChangeTypeEEED2Ev
0000000000359f50	mov	x0, x20
0000000000359f54	bl	__ZN11BroadcasterIJEED2Ev
0000000000359f58	ldr	x8, [sp]
0000000000359f5c	ldr	x0, [x8]
0000000000359f60	cbz	x0, 0x359f6c
0000000000359f64	str	x0, [x19, #0x1698]
0000000000359f68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000359f6c	ldr	x1, [x26]
0000000000359f70	ldr	x0, [sp, #0x8]
; ... (truncated 162 instructions)
```

### `Page::Resizing(cs::PointTemplate3D<int> const&) const`

- **符号原名**：`__ZNK4Page8ResizingERKN2cs15PointTemplate3DIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：396 行

```asm
000000000001ebd8	stp	d9, d8, [sp, #-0x70]!
000000000001ebdc	stp	x28, x27, [sp, #0x10]
000000000001ebe0	stp	x26, x25, [sp, #0x20]
000000000001ebe4	stp	x24, x23, [sp, #0x30]
000000000001ebe8	stp	x22, x21, [sp, #0x40]
000000000001ebec	stp	x20, x19, [sp, #0x50]
000000000001ebf0	stp	x29, x30, [sp, #0x60]
000000000001ebf4	add	x29, sp, #0x60
000000000001ebf8	sub	sp, sp, #0x2d0
000000000001ebfc	mov	x19, x1
000000000001ec00	mov	x20, x0
000000000001ec04	add	x21, x0, #0x2b8
000000000001ec08	mov	x0, x21
000000000001ec0c	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000001ec10	cbz	w0, 0x1ec20
000000000001ec14	add	x0, x20, #0x7e0
000000000001ec18	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000001ec1c	cbnz	w0, 0x1ec48
000000000001ec20	ldr	x0, [x20, #0x8]
000000000001ec24	bl	__ZNK12DocumentBase11GetMainPageEv
000000000001ec28	add	x0, x0, #0x7e0
000000000001ec2c	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000001ec30	cbz	w0, 0x1f188
000000000001ec34	ldr	x0, [x20, #0x8]
000000000001ec38	bl	__ZNK12DocumentBase11GetMainPageEv
000000000001ec3c	add	x0, x0, #0x7e0
000000000001ec40	bl	__ZNK13CdLassoedOnly14GetPageOfLassoEv
000000000001ec44	b	0x1ec00
000000000001ec48	mov	x0, x21
000000000001ec4c	bl	__ZNK11CdSelection9CanResizeEv
000000000001ec50	cbz	w0, 0x1f03c
000000000001ec54	bl	__Z21GetCurrentToolSubTypev
000000000001ec58	cmp	w0, #0x1
000000000001ec5c	b.gt	0x1f03c
000000000001ec60	ldr	x22, [x20, #0x2b0]
000000000001ec64	adrp	x0, 1527 ; 0x615000
000000000001ec68	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
000000000001ec6c	bl	__Z14GetPrefIntegerPKc
000000000001ec70	scvtf	d0, w0
000000000001ec74	ldr	d1, [x22, #0x8]
000000000001ec78	fmul	d8, d1, d0
000000000001ec7c	ldr	x22, [x20, #0x2b0]
000000000001ec80	ldr	w8, [x19]
000000000001ec84	scvtf	d0, w8
000000000001ec88	mov	x0, x22
000000000001ec8c	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000001ec90	fmov	d9, d0
000000000001ec94	ldr	w8, [x19, #0x4]
000000000001ec98	scvtf	d0, w8
000000000001ec9c	mov	x0, x22
000000000001eca0	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000001eca4	stp	d9, d0, [x29, #-0x78]
000000000001eca8	mov	x0, x21
000000000001ecac	bl	__ZNK11CdSelection33RefreshCachedAllSelectableObjectsEv
000000000001ecb0	ldr	x1, [x20, #0x320]
000000000001ecb4	sub	x22, x29, #0x90
000000000001ecb8	sub	x0, x29, #0x90
000000000001ecbc	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000001ecc0	ldur	x24, [x29, #-0x90]
000000000001ecc4	add	x28, x22, #0x8
000000000001ecc8	cmp	x24, x28
000000000001eccc	b.eq	0x1eef0
000000000001ecd0	adrp	x8, 1386 ; 0x588000
000000000001ecd4	ldr	d9, [x8, #0x3a0]
000000000001ecd8	adrp	x22, 1653 ; 0x693000
000000000001ecdc	add	x22, x22, #0x818
000000000001ece0	adrp	x25, 1669 ; 0x6a3000
000000000001ece4	add	x25, x25, #0xc78
000000000001ece8	adrp	x26, 1635 ; 0x681000
000000000001ecec	add	x26, x26, #0x400
000000000001ecf0	mov	x0, x21
000000000001ecf4	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000001ecf8	ldr	x23, [x20, #0x3a8]
000000000001ecfc	ldr	x8, [x24, #0x20]
000000000001ed00	ldr	x0, [x8, #0x30]
000000000001ed04	cbz	x0, 0x1ed18
000000000001ed08	mov	x1, x25
000000000001ed0c	mov	x2, x26
000000000001ed10	mov	x3, #0x0
000000000001ed14	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000001ed18	ldr	x8, [x23, #0x8]!
000000000001ed1c	cbz	x8, 0x1ed54
000000000001ed20	mov	x27, x23
000000000001ed24	ldr	x9, [x8, #0x20]
000000000001ed28	add	x10, x8, #0x8
000000000001ed2c	cmp	x9, x0
000000000001ed30	csel	x9, x10, x8, lo
000000000001ed34	csel	x27, x27, x8, lo
000000000001ed38	ldr	x8, [x9]
000000000001ed3c	cbnz	x8, 0x1ed24
000000000001ed40	cmp	x27, x23
000000000001ed44	b.eq	0x1ed54
000000000001ed48	ldr	x8, [x27, #0x20]
000000000001ed4c	cmp	x0, x8
000000000001ed50	b.hs	0x1ed58
000000000001ed54	mov	x27, x23
000000000001ed58	mov	x0, x21
000000000001ed5c	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000001ed60	ldr	x8, [x20, #0x3a8]
000000000001ed64	add	x8, x8, #0x8
000000000001ed68	ldr	x23, [x24, #0x20]
000000000001ed6c	cmp	x27, x8
000000000001ed70	b.eq	0x1edb0
000000000001ed74	cbz	x23, 0x1edb0
000000000001ed78	mov	x0, x23
000000000001ed7c	mov	x1, x22
000000000001ed80	adrp	x2, 1655 ; 0x695000
000000000001ed84	add	x2, x2, #0xa68
000000000001ed88	mov	x3, #0x0
000000000001ed8c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000001ed90	cbnz	x0, 0x1eeb8
000000000001ed94	mov	x0, x23
000000000001ed98	mov	x1, x22
000000000001ed9c	adrp	x2, 1658 ; 0x698000
000000000001eda0	add	x2, x2, #0x948
000000000001eda4	mov	x3, #0x0
000000000001eda8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000001edac	cbnz	x0, 0x1eeb8
000000000001edb0	ldr	x1, [x23, #0x30]
000000000001edb4	cbz	x1, 0x1edc8
000000000001edb8	mov	x0, x21
000000000001edbc	bl	__ZNK13CdLassoedOnly8ContainsEPK8CDObject
000000000001edc0	tbnz	w0, #0x0, 0x1eeb8
000000000001edc4	ldr	x23, [x24, #0x20]
000000000001edc8	ldr	x8, [x23]
000000000001edcc	ldr	x9, [x8, #0x1f0]
000000000001edd0	sub	x8, x29, #0xb0
000000000001edd4	mov	x0, x23
000000000001edd8	blr	x9
000000000001eddc	ldr	x0, [x24, #0x20]
000000000001ede0	bl	__ZNK8CDObject8GetScaleEv
000000000001ede4	mov	x27, x0
000000000001ede8	mov	w0, #0x5c
000000000001edec	bl	__Z18IsFeatureAvailable7Feature
000000000001edf0	cbz	w0, 0x1edf8
000000000001edf4	bl	__Z18GetRTISLassoMarginv
000000000001edf8	scvtf	d0, w0
000000000001edfc	ldr	d1, [x27, #0x8]
000000000001ee00	fmul	d0, d1, d0
000000000001ee04	dup.2d	v0, v0[0]
000000000001ee08	ldp	q1, q2, [x29, #-0xb0]
000000000001ee0c	fsub.2d	v1, v1, v0
000000000001ee10	fadd.2d	v0, v0, v2
000000000001ee14	stp	q1, q0, [sp, #0x20]
000000000001ee18	ldr	x0, [x24, #0x20]
000000000001ee1c	bl	__ZNK8CDObject8GetScaleEv
000000000001ee20	mov	x1, x0
000000000001ee24	add	x0, sp, #0x20
000000000001ee28	bl	__Z23EnforceMinimumLassoSizeRN2cs12RectTemplateIdEEPK8DocScale
000000000001ee2c	ldr	x0, [x24, #0x20]
000000000001ee30	ldr	x8, [x0]
000000000001ee34	ldr	x8, [x8, #0x140]
000000000001ee38	blr	x8
000000000001ee3c	mov	x2, x0
000000000001ee40	sub	x0, x29, #0x78
000000000001ee44	add	x1, sp, #0x20
000000000001ee48	fmov	d0, d8
000000000001ee4c	mov	w3, #0x1
000000000001ee50	bl	__ZN2cs27PointNearRectCornerOrSide2DIddEENS_12CornerOrSideERKNS_15PointTemplate2DIT_EERKNS_12RectTemplateIS3_EET0_bb
000000000001ee54	mov	x27, x0
000000000001ee58	cbz	w0, 0x1eeb8
000000000001ee5c	ldr	x0, [x24, #0x20]
000000000001ee60	ldr	x8, [x0]
000000000001ee64	ldr	x9, [x8, #0x1e0]
000000000001ee68	sub	x8, x29, #0xb0
000000000001ee6c	blr	x9
000000000001ee70	ldur	d0, [x29, #-0x78]
000000000001ee74	ldur	d1, [x29, #-0xa8]
000000000001ee78	fadd	d2, d0, d9
000000000001ee7c	fcmp	d1, d2
000000000001ee80	b.hi	0x1f01c
000000000001ee84	ldur	d1, [x29, #-0x98]
000000000001ee88	fadd	d1, d1, d9
000000000001ee8c	fcmp	d1, d0
000000000001ee90	b.le	0x1f01c
000000000001ee94	ldur	d0, [x29, #-0x70]
000000000001ee98	ldur	d1, [x29, #-0xb0]
000000000001ee9c	fadd	d2, d0, d9
000000000001eea0	fcmp	d1, d2
000000000001eea4	b.hi	0x1f01c
000000000001eea8	ldur	d1, [x29, #-0xa0]
000000000001eeac	fadd	d1, d1, d9
000000000001eeb0	fcmp	d1, d0
000000000001eeb4	b.le	0x1f01c
000000000001eeb8	ldr	x9, [x24, #0x8]
000000000001eebc	cbz	x9, 0x1eed0
000000000001eec0	mov	x8, x9
000000000001eec4	ldr	x9, [x9]
000000000001eec8	cbnz	x9, 0x1eec0
000000000001eecc	b	0x1eee4
000000000001eed0	ldr	x8, [x24, #0x10]
000000000001eed4	ldr	x9, [x8]
000000000001eed8	cmp	x9, x24
000000000001eedc	mov	x24, x8
000000000001eee0	b.ne	0x1eed0
000000000001eee4	mov	x24, x8
000000000001eee8	cmp	x8, x28
000000000001eeec	b.ne	0x1ecf0
000000000001eef0	mov	x0, x21
000000000001eef4	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000001eef8	ldr	x8, [x20, #0x3a8]
000000000001eefc	ldr	x24, [x8]
000000000001ef00	add	x8, sp, #0x20
000000000001ef04	add	x22, x8, #0x238
000000000001ef08	adrp	x8, 1633 ; 0x67f000
000000000001ef0c	add	x8, x8, #0x120
000000000001ef10	add	x25, x8, #0x10
000000000001ef14	mov	x0, x21
000000000001ef18	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
000000000001ef1c	ldr	x8, [x20, #0x3a8]
000000000001ef20	add	x8, x8, #0x8
000000000001ef24	cmp	x24, x8
000000000001ef28	b.eq	0x1f030
000000000001ef2c	add	x2, x24, #0x28
000000000001ef30	add	x0, sp, #0x20
000000000001ef34	mov	x1, x20
000000000001ef38	mov	w3, #0x0
000000000001ef3c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000001ef40	add	x0, sp, #0x20
000000000001ef44	bl	__ZNK11CdSelection32GetAllSelectableObjectsInkBoundsEv
000000000001ef48	ldr	q1, [x0]
000000000001ef4c	ldr	q0, [x0, #0x10]
000000000001ef50	stp	q1, q0, [sp]
000000000001ef54	ldr	x0, [x24, #0x20]
000000000001ef58	bl	__ZNK8CDObject8GetScaleEv
000000000001ef5c	mov	x23, x0
000000000001ef60	mov	w0, #0x5c
000000000001ef64	bl	__Z18IsFeatureAvailable7Feature
000000000001ef68	cbz	w0, 0x1ef70
000000000001ef6c	bl	__Z18GetRTISLassoMarginv
000000000001ef70	scvtf	d0, w0
000000000001ef74	ldr	d1, [x23, #0x8]
000000000001ef78	fmul	d0, d1, d0
000000000001ef7c	dup.2d	v0, v0[0]
000000000001ef80	ldp	q1, q2, [sp]
000000000001ef84	fsub.2d	v1, v1, v0
000000000001ef88	fadd.2d	v0, v2, v0
000000000001ef8c	stp	q1, q0, [x29, #-0xb0]
000000000001ef90	ldr	x0, [x24, #0x20]
000000000001ef94	bl	__ZNK8CDObject8GetScaleEv
000000000001ef98	mov	x1, x0
000000000001ef9c	sub	x0, x29, #0xb0
000000000001efa0	bl	__Z23EnforceMinimumLassoSizeRN2cs12RectTemplateIdEEPK8DocScale
000000000001efa4	ldr	x8, [x24, #0x38]
000000000001efa8	cmp	x8, #0x1
000000000001efac	cset	w2, hi
000000000001efb0	sub	x0, x29, #0x78
000000000001efb4	sub	x1, x29, #0xb0
000000000001efb8	fmov	d0, d8
000000000001efbc	mov	w3, #0x1
; ... (truncated 146 instructions)
```

### `Page::MakeCDBond(CDAtom*, CDAtom*, unsigned int, signed char, signed char, signed char, int)`

- **符号原名**：`__ZN4Page10MakeCDBondEP6CDAtomS1_jaaai`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：363 行

```asm
000000000036328c	sub	sp, sp, #0xa0
0000000000363290	stp	x28, x27, [sp, #0x40]
0000000000363294	stp	x26, x25, [sp, #0x50]
0000000000363298	stp	x24, x23, [sp, #0x60]
000000000036329c	stp	x22, x21, [sp, #0x70]
00000000003632a0	stp	x20, x19, [sp, #0x80]
00000000003632a4	stp	x29, x30, [sp, #0x90]
00000000003632a8	add	x29, sp, #0x90
00000000003632ac	mov	x19, #0x0
00000000003632b0	cbz	x2, 0x363788
00000000003632b4	mov	x21, x1
00000000003632b8	cbz	x1, 0x363788
00000000003632bc	mov	x20, x2
00000000003632c0	cmp	x21, x2
00000000003632c4	b.eq	0x363788
00000000003632c8	mov	x26, x7
00000000003632cc	mov	x22, x6
00000000003632d0	mov	x25, x5
00000000003632d4	mov	x23, x4
00000000003632d8	mov	x24, x3
00000000003632dc	mov	x27, x0
00000000003632e0	cmp	w4, #0x13
00000000003632e4	b.eq	0x3632f4
00000000003632e8	mov	x0, x21
00000000003632ec	mov	x1, x20
00000000003632f0	bl	__ZN6CDAtom11MergeGroupsEPS_
00000000003632f4	mov	w0, #0x4b8
00000000003632f8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003632fc	mov	x19, x0
0000000000363300	mov	x1, x27
0000000000363304	bl	__ZN6CDBondC1EPK4Page
0000000000363308	mov	x0, x27
000000000036330c	ldr	x9, [x0, #0x48]!
0000000000363310	ldur	x8, [x0, #-0x8]
0000000000363314	cmp	x8, x9
0000000000363318	b.eq	0x363328
000000000036331c	str	x19, [x8], #0x8
0000000000363320	str	x8, [x27, #0x40]
0000000000363324	b	0x3633d8
0000000000363328	sub	x13, x0, #0x10
000000000036332c	ldr	x9, [x13]
0000000000363330	sub	x8, x8, x9
0000000000363334	asr	x28, x8, #3
0000000000363338	add	x9, x28, #0x1
000000000036333c	lsr	x10, x9, #61
0000000000363340	cbnz	x10, 0x3637ac
0000000000363344	asr	x10, x8, #2
0000000000363348	cmp	x10, x9
000000000036334c	csel	x9, x10, x9, hi
0000000000363350	mov	x10, #0x7ffffffffffffff8
0000000000363354	mov	x11, #0x1fffffffffffffff
0000000000363358	cmp	x8, x10
000000000036335c	csel	x1, x9, x11, lo
0000000000363360	cbz	x1, 0x363394
0000000000363364	str	w25, [sp, #0xc]
0000000000363368	mov	x25, x20
000000000036336c	mov	x20, x24
0000000000363370	mov	x24, x22
0000000000363374	mov	x22, x13
0000000000363378	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000036337c	mov	x13, x22
0000000000363380	mov	x22, x24
0000000000363384	mov	x24, x20
0000000000363388	mov	x20, x25
000000000036338c	ldr	w25, [sp, #0xc]
0000000000363390	b	0x363398
0000000000363394	mov	x0, #0x0
0000000000363398	add	x9, x0, x28, lsl #3
000000000036339c	add	x8, x0, x1, lsl #3
00000000003633a0	mov	x10, x9
00000000003633a4	str	x19, [x10], #0x8
00000000003633a8	ldp	x11, x0, [x27, #0x38]
00000000003633ac	cmp	x0, x11
00000000003633b0	b.eq	0x3633c8
00000000003633b4	ldr	x12, [x0, #-0x8]!
00000000003633b8	str	x12, [x9, #-0x8]!
00000000003633bc	cmp	x0, x11
00000000003633c0	b.ne	0x3633b4
00000000003633c4	ldr	x0, [x13]
00000000003633c8	stp	x9, x10, [x27, #0x38]
00000000003633cc	str	x8, [x27, #0x48]
00000000003633d0	cbz	x0, 0x3633d8
00000000003633d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003633d8	mov	x0, x27
00000000003633dc	mov	x1, x19
00000000003633e0	mov	x2, x26
00000000003633e4	bl	__ZN4Page9AddObjectEP8CDObjecti
00000000003633e8	mov	x0, x21
00000000003633ec	bl	__ZNK6CDAtom9IsLabeledEv
00000000003633f0	cmp	w0, #0x0
00000000003633f4	csinv	w25, w25, wzr, ne
00000000003633f8	mov	x0, x20
00000000003633fc	bl	__ZNK6CDAtom9IsLabeledEv
0000000000363400	cmp	w0, #0x0
0000000000363404	csinv	w4, w22, wzr, ne
0000000000363408	sxtb	w5, w24
000000000036340c	mov	x0, x19
0000000000363410	mov	x1, x21
0000000000363414	mov	x2, x20
0000000000363418	mov	x3, x25
000000000036341c	mov	x6, x23
0000000000363420	bl	__ZN6CDBond18SetBondConnectionsEP6CDAtomS1_aaaa
0000000000363424	ldr	x22, [x21, #0x30]
0000000000363428	cmp	w23, #0x13
000000000036342c	b.ne	0x36346c
0000000000363430	ldr	x0, [x19, #0xf0]
0000000000363434	bl	__ZNK8CDObject11GetFragmentEv
0000000000363438	mov	x24, x0
000000000036343c	ldr	x0, [x19, #0xf8]
0000000000363440	bl	__ZNK8CDObject11GetFragmentEv
0000000000363444	cmp	x24, x0
0000000000363448	b.eq	0x3634ac
000000000036344c	mov	x25, x0
0000000000363450	ldr	x0, [x24, #0x30]
0000000000363454	cbz	x0, 0x3634f8
0000000000363458	ldr	x8, [x0]
000000000036345c	ldr	x8, [x8, #0x468]
0000000000363460	blr	x8
0000000000363464	mov	x23, x0
0000000000363468	b	0x3634fc
000000000036346c	mov	x0, x21
0000000000363470	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000363474	stp	xzr, xzr, [sp, #0x30]
0000000000363478	str	xzr, [sp, #0x28]
000000000036347c	add	x24, sp, #0x28
0000000000363480	ldp	x1, x2, [x0]
0000000000363484	sub	x8, x2, x1
0000000000363488	asr	x3, x8, #3
000000000036348c	add	x0, sp, #0x28
0000000000363490	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000363494	ldp	x8, x9, [sp, #0x30]
0000000000363498	cmp	x8, x9
000000000036349c	b.eq	0x3634b4
00000000003634a0	str	x19, [x8], #0x8
00000000003634a4	str	x8, [sp, #0x30]
00000000003634a8	b	0x363614
00000000003634ac	mov	x23, #0x0
00000000003634b0	b	0x36371c
00000000003634b4	ldr	x9, [sp, #0x28]
00000000003634b8	sub	x8, x8, x9
00000000003634bc	asr	x23, x8, #3
00000000003634c0	add	x9, x23, #0x1
00000000003634c4	lsr	x10, x9, #61
00000000003634c8	cbnz	x10, 0x3637b4
00000000003634cc	asr	x10, x8, #2
00000000003634d0	cmp	x10, x9
00000000003634d4	csel	x9, x10, x9, hi
00000000003634d8	mov	x10, #0x7ffffffffffffff8
00000000003634dc	mov	x11, #0x1fffffffffffffff
00000000003634e0	cmp	x8, x10
00000000003634e4	csel	x1, x9, x11, lo
00000000003634e8	cbz	x1, 0x3635d0
00000000003634ec	add	x0, x24, #0x10
00000000003634f0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003634f4	b	0x3635d4
00000000003634f8	mov	w23, #0x0
00000000003634fc	ldr	x0, [x25, #0x30]
0000000000363500	cbz	x0, 0x36358c
0000000000363504	ldr	x8, [x0]
0000000000363508	ldr	x8, [x8, #0x468]
000000000036350c	blr	x8
0000000000363510	and	w8, w23, w0
0000000000363514	cmp	w8, #0x1
0000000000363518	b.ne	0x36358c
000000000036351c	ldr	x23, [x24, #0x30]
0000000000363520	ldr	x24, [x25, #0x30]
0000000000363524	cmp	x23, x24
0000000000363528	b.eq	0x36371c
000000000036352c	add	x8, sp, #0x28
0000000000363530	stp	xzr, xzr, [sp, #0x30]
0000000000363534	add	x8, x8, #0x8
0000000000363538	str	x8, [sp, #0x28]
000000000036353c	add	x1, sp, #0x28
0000000000363540	mov	x0, x23
0000000000363544	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
0000000000363548	add	x8, sp, #0x10
000000000036354c	stp	xzr, xzr, [sp, #0x18]
0000000000363550	add	x8, x8, #0x8
0000000000363554	str	x8, [sp, #0x10]
0000000000363558	add	x1, sp, #0x10
000000000036355c	mov	x0, x24
0000000000363560	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
0000000000363564	ldr	x8, [sp, #0x38]
0000000000363568	ldp	x1, x9, [sp, #0x18]
000000000036356c	cmp	x8, x9
0000000000363570	csel	x23, x24, x23, lo
0000000000363574	add	x0, sp, #0x10
0000000000363578	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000036357c	ldr	x1, [sp, #0x30]
0000000000363580	add	x0, sp, #0x28
0000000000363584	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000363588	b	0x36371c
000000000036358c	orr	w8, w23, w0
0000000000363590	cmp	w8, #0x1
0000000000363594	b.ne	0x3635a4
0000000000363598	cbz	w23, 0x363718
000000000036359c	ldr	x23, [x24, #0x30]
00000000003635a0	b	0x36371c
00000000003635a4	ldr	x0, [x19, #0x70]
00000000003635a8	adrp	x8, 557 ; 0x590000
00000000003635ac	add	x8, x8, #0xd94
00000000003635b0	ldr	w1, [x8]
00000000003635b4	bl	__ZN4Page28MakeCDHydrogenBondedFragmentEi
00000000003635b8	mov	x23, x0
00000000003635bc	ldr	x1, [x24, #0x30]
00000000003635c0	ldr	x8, [x0]
00000000003635c4	ldr	x8, [x8, #0x1a0]
00000000003635c8	blr	x8
00000000003635cc	b	0x36371c
00000000003635d0	mov	x0, #0x0
00000000003635d4	add	x9, x0, x23, lsl #3
00000000003635d8	add	x8, x0, x1, lsl #3
00000000003635dc	mov	x10, x9
00000000003635e0	str	x19, [x10], #0x8
00000000003635e4	ldp	x11, x0, [sp, #0x28]
00000000003635e8	cmp	x0, x11
00000000003635ec	b.eq	0x363604
00000000003635f0	ldr	x12, [x0, #-0x8]!
00000000003635f4	str	x12, [x9, #-0x8]!
00000000003635f8	cmp	x0, x11
00000000003635fc	b.ne	0x3635f0
0000000000363600	ldr	x0, [sp, #0x28]
0000000000363604	stp	x9, x10, [sp, #0x28]
0000000000363608	str	x8, [sp, #0x38]
000000000036360c	cbz	x0, 0x363614
0000000000363610	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000363614	add	x1, sp, #0x28
0000000000363618	mov	x0, x21
000000000036361c	bl	__ZN6CDAtom16SetChemicalBondsERKNSt3__16vectorIP6CDBondNS0_9allocatorIS3_EEEE
0000000000363620	mov	x0, x20
0000000000363624	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000363628	stp	xzr, xzr, [sp, #0x18]
000000000036362c	str	xzr, [sp, #0x10]
0000000000363630	ldp	x1, x2, [x0]
0000000000363634	sub	x8, x2, x1
0000000000363638	asr	x3, x8, #3
000000000036363c	add	x24, sp, #0x10
0000000000363640	add	x0, sp, #0x10
0000000000363644	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000363648	ldp	x8, x9, [sp, #0x18]
000000000036364c	cmp	x8, x9
0000000000363650	b.eq	0x363660
0000000000363654	str	x19, [x8], #0x8
0000000000363658	str	x8, [sp, #0x18]
000000000036365c	b	0x3636e8
0000000000363660	ldr	x9, [sp, #0x10]
0000000000363664	sub	x8, x8, x9
0000000000363668	asr	x23, x8, #3
000000000036366c	add	x9, x23, #0x1
0000000000363670	lsr	x10, x9, #61
; ... (truncated 113 instructions)
```

### `Page::UpdateAnalysisErrors()`

- **符号原名**：`__ZN4Page20UpdateAnalysisErrorsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：336 行

```asm
000000000035c2a8	sub	sp, sp, #0x120
000000000035c2ac	stp	x28, x27, [sp, #0xc0]
000000000035c2b0	stp	x26, x25, [sp, #0xd0]
000000000035c2b4	stp	x24, x23, [sp, #0xe0]
000000000035c2b8	stp	x22, x21, [sp, #0xf0]
000000000035c2bc	stp	x20, x19, [sp, #0x100]
000000000035c2c0	stp	x29, x30, [sp, #0x110]
000000000035c2c4	add	x29, sp, #0x110
000000000035c2c8	adrp	x8, 944 ; 0x70c000
000000000035c2cc	add	x8, x8, #0x768
000000000035c2d0	ldrh	w8, [x8]
000000000035c2d4	cbnz	w8, 0x35c704
000000000035c2d8	mov	x19, x0
000000000035c2dc	add	x20, x0, #0x518
000000000035c2e0	mov	x0, x20
000000000035c2e4	bl	__ZNK11CdSelection11GetAnalyzerEv
000000000035c2e8	bl	__ZNK16MoleculeAnalyzer17GetRxnInterpreterEv
000000000035c2ec	mov	x0, x20
000000000035c2f0	bl	__ZNK11CdSelection11GetAnalyzerEv
000000000035c2f4	mov	w1, #0x1
000000000035c2f8	bl	__ZNK16MoleculeAnalyzer9GetErrorsEb
000000000035c2fc	mov	x21, x0
000000000035c300	mov	w8, #0x1678
000000000035c304	add	x22, x19, x8
000000000035c308	sub	x0, x29, #0x70
000000000035c30c	mov	x1, x22
000000000035c310	bl	__ZNSt3__18multimapIPK8CDObject13AnalysisErrorNS_4lessIS3_EENS_9allocatorINS_4pairIKS3_S4_EEEEEC2B8ue170006ERKSC_
000000000035c314	mov	w8, #0x1680
000000000035c318	add	x20, x19, x8
000000000035c31c	ldr	x1, [x19, #0x1680]
000000000035c320	str	x22, [sp, #0x18]
000000000035c324	mov	x0, x22
000000000035c328	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject13AnalysisErrorEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000035c32c	stp	x20, x19, [sp, #0x8]
000000000035c330	str	x20, [x19, #0x1678]
000000000035c334	str	xzr, [x19, #0x1688]
000000000035c338	str	xzr, [x19, #0x1680]
000000000035c33c	ldp	x28, x8, [x21]
000000000035c340	cmp	x28, x8
000000000035c344	b.eq	0x35c45c
000000000035c348	ldr	x8, [sp, #0x10]
000000000035c34c	add	x22, x8, #0xc8
000000000035c350	add	x27, x8, #0xd0
000000000035c354	add	x8, sp, #0x68
000000000035c358	add	x20, x8, #0x10
000000000035c35c	adrp	x9, 802 ; 0x67e000
000000000035c360	add	x9, x9, #0xea0
000000000035c364	add	x23, x8, #0x20
000000000035c368	add	x19, x9, #0x10
000000000035c36c	adrp	x25, 805 ; 0x681000
000000000035c370	add	x25, x25, #0xf18
000000000035c374	mov	x24, x28
000000000035c378	ldr	x26, [x24, #0x8]!
000000000035c37c	cbz	x26, 0x35c3c4
000000000035c380	mov	x0, x26
000000000035c384	adrp	x1, 823 ; 0x693000
000000000035c388	add	x1, x1, #0x818
000000000035c38c	mov	x2, x25
000000000035c390	mov	x3, #0x0
000000000035c394	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000035c398	ldr	w8, [x28, #0x10]
000000000035c39c	cmp	w8, #0x2
000000000035c3a0	ccmp	x0, #0x0, #0x4, eq
000000000035c3a4	b.eq	0x35c3c4
000000000035c3a8	ldr	x0, [x0, #0x190]
000000000035c3ac	cbz	x0, 0x35c44c
000000000035c3b0	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000035c3b4	ldp	x8, x9, [x0]
000000000035c3b8	cmp	x8, x9
000000000035c3bc	b.eq	0x35c44c
000000000035c3c0	ldr	x26, [x24]
000000000035c3c4	str	x26, [sp, #0x68]
000000000035c3c8	add	x1, sp, #0x68
000000000035c3cc	mov	x0, x22
000000000035c3d0	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000035c3d4	cmp	x27, x0
000000000035c3d8	b.eq	0x35c44c
000000000035c3dc	ldr	x8, [x28, #0x8]
000000000035c3e0	stp	x8, x19, [sp, #0x68]
000000000035c3e4	ldr	x8, [x24]
000000000035c3e8	ldr	w9, [x24, #0x8]
000000000035c3ec	str	w9, [x20, #0x8]
000000000035c3f0	str	x8, [x20]
000000000035c3f4	ldrsb	w8, [x28, #0x2f]
000000000035c3f8	tbnz	w8, #0x1f, 0x35c414
000000000035c3fc	add	x8, x28, #0x18
000000000035c400	ldr	q0, [x8]
000000000035c404	ldr	x8, [x8, #0x10]
000000000035c408	str	x8, [x23, #0x10]
000000000035c40c	str	q0, [x23]
000000000035c410	b	0x35c420
000000000035c414	ldp	x1, x2, [x28, #0x18]
000000000035c418	mov	x0, x23
000000000035c41c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035c420	add	x1, sp, #0x68
000000000035c424	ldr	x0, [sp, #0x18]
000000000035c428	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject13AnalysisErrorEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS_4pairIPS2_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
000000000035c42c	adrp	x8, 802 ; 0x67e000
000000000035c430	add	x8, x8, #0xea0
000000000035c434	add	x8, x8, #0x10
000000000035c438	str	x8, [sp, #0x70]
000000000035c43c	ldrsb	w8, [sp, #0x9f]
000000000035c440	tbz	w8, #0x1f, 0x35c44c
000000000035c444	ldr	x0, [sp, #0x88]
000000000035c448	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035c44c	add	x28, x28, #0x30
000000000035c450	ldr	x8, [x21, #0x8]
000000000035c454	cmp	x28, x8
000000000035c458	b.ne	0x35c374
000000000035c45c	adrp	x0, 721 ; 0x62d000
000000000035c460	add	x0, x0, #0xe85 ; literal pool for: "showWarnAutonumberRxn"
000000000035c464	bl	__Z11GetPrefBoolPKc
000000000035c468	ldp	x21, x27, [sp, #0x8]
000000000035c46c	cbz	w0, 0x35c630
000000000035c470	add	x19, sp, #0x50
000000000035c474	add	x8, sp, #0x50
000000000035c478	mov	x0, x27
000000000035c47c	bl	__ZNK4Page25GetReactionIndexConflictsEv
000000000035c480	ldr	x28, [sp, #0x50]
000000000035c484	add	x25, x19, #0x8
000000000035c488	cmp	x28, x25
000000000035c48c	b.eq	0x35c620
000000000035c490	add	x8, sp, #0x20
000000000035c494	add	x26, x8, #0x8
000000000035c498	add	x21, x8, #0x18
000000000035c49c	add	x8, sp, #0x68
000000000035c4a0	add	x24, x8, #0x10
000000000035c4a4	add	x22, x8, #0x20
000000000035c4a8	adrp	x19, 802 ; 0x67e000
000000000035c4ac	add	x19, x19, #0xea0
000000000035c4b0	add	x8, x19, #0x10
000000000035c4b4	str	x8, [sp]
000000000035c4b8	ldr	x0, [x28, #0x20]
000000000035c4bc	bl	__ZNK8CDObject19GetChemicalPropertyEv
000000000035c4c0	mov	x23, x0
000000000035c4c4	cbz	x0, 0x35c5e8
000000000035c4c8	mov	x8, x23
000000000035c4cc	ldr	x10, [x8, #0xb0]!
000000000035c4d0	cbz	x10, 0x35c5e8
000000000035c4d4	mov	x9, x8
000000000035c4d8	ldr	w11, [x10, #0x1c]
000000000035c4dc	add	x12, x10, #0x8
000000000035c4e0	cmp	w11, #0x16
000000000035c4e4	csel	x11, x12, x10, lt
000000000035c4e8	csel	x9, x9, x10, lt
000000000035c4ec	ldr	x10, [x11]
000000000035c4f0	cbnz	x10, 0x35c4d8
000000000035c4f4	cmp	x9, x8
000000000035c4f8	b.eq	0x35c5e8
000000000035c4fc	ldr	w8, [x9, #0x1c]
000000000035c500	cmp	w8, #0x16
000000000035c504	b.gt	0x35c5e8
000000000035c508	add	x8, sp, #0x68
000000000035c50c	mov	w0, #0x22
000000000035c510	mov	w1, #0x25
000000000035c514	bl	__Z22Rsrc_GetStringFromListii
000000000035c518	ldr	x8, [x23, #0xe0]
000000000035c51c	ldr	x9, [sp]
000000000035c520	stp	x9, x8, [sp, #0x20]
000000000035c524	mov	w8, #0x25
000000000035c528	str	w8, [sp, #0x30]
000000000035c52c	ldrsb	w8, [sp, #0x7f]
000000000035c530	tbnz	w8, #0x1f, 0x35c548
000000000035c534	ldur	q0, [sp, #0x68]
000000000035c538	str	q0, [x21]
000000000035c53c	ldr	x8, [sp, #0x78]
000000000035c540	str	x8, [x21, #0x10]
000000000035c544	b	0x35c564
000000000035c548	ldp	x1, x2, [sp, #0x68]
000000000035c54c	mov	x0, x21
000000000035c550	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035c554	ldrsb	w8, [sp, #0x7f]
000000000035c558	tbz	w8, #0x1f, 0x35c564
000000000035c55c	ldr	x0, [sp, #0x68]
000000000035c560	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035c564	ldr	x8, [sp, #0x28]
000000000035c568	add	x9, x19, #0x10
000000000035c56c	stp	x8, x9, [sp, #0x68]
000000000035c570	ldr	x8, [x26]
000000000035c574	str	x8, [x24]
000000000035c578	ldr	w8, [x26, #0x8]
000000000035c57c	str	w8, [x24, #0x8]
000000000035c580	ldrsb	w8, [sp, #0x4f]
000000000035c584	tbnz	w8, #0x1f, 0x35c59c
000000000035c588	ldr	q0, [x21]
000000000035c58c	str	q0, [x22]
000000000035c590	ldr	x8, [x21, #0x10]
000000000035c594	str	x8, [x22, #0x10]
000000000035c598	b	0x35c5a8
000000000035c59c	ldp	x1, x2, [sp, #0x38]
000000000035c5a0	mov	x0, x22
000000000035c5a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035c5a8	add	x1, sp, #0x68
000000000035c5ac	ldr	x0, [sp, #0x18]
000000000035c5b0	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject13AnalysisErrorEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE15__emplace_multiIJNS_4pairIPS2_S5_EEEEENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEDpOT_
000000000035c5b4	mov	x20, x19
000000000035c5b8	add	x19, x19, #0x10
000000000035c5bc	str	x19, [sp, #0x70]
000000000035c5c0	ldrsb	w8, [sp, #0x9f]
000000000035c5c4	tbz	w8, #0x1f, 0x35c5d0
000000000035c5c8	ldr	x0, [sp, #0x88]
000000000035c5cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035c5d0	str	x19, [sp, #0x20]
000000000035c5d4	ldrsb	w8, [sp, #0x4f]
000000000035c5d8	tbz	w8, #0x1f, 0x35c5e4
000000000035c5dc	ldr	x0, [sp, #0x38]
000000000035c5e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035c5e4	mov	x19, x20
000000000035c5e8	ldr	x9, [x28, #0x8]
000000000035c5ec	cbz	x9, 0x35c600
000000000035c5f0	mov	x8, x9
000000000035c5f4	ldr	x9, [x9]
000000000035c5f8	cbnz	x9, 0x35c5f0
000000000035c5fc	b	0x35c614
000000000035c600	ldr	x8, [x28, #0x10]
000000000035c604	ldr	x9, [x8]
000000000035c608	cmp	x9, x28
000000000035c60c	mov	x28, x8
000000000035c610	b.ne	0x35c600
000000000035c614	mov	x28, x8
000000000035c618	cmp	x8, x25
000000000035c61c	b.ne	0x35c4b8
000000000035c620	ldr	x1, [sp, #0x58]
000000000035c624	add	x0, sp, #0x50
000000000035c628	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035c62c	ldr	x21, [sp, #0x8]
000000000035c630	ldr	x8, [x27, #0x1688]
000000000035c634	ldur	x9, [x29, #-0x60]
000000000035c638	cmp	x8, x9
000000000035c63c	b.ne	0x35c6e0
000000000035c640	ldr	x8, [sp, #0x18]
000000000035c644	ldr	x19, [x8]
000000000035c648	cmp	x19, x21
000000000035c64c	b.eq	0x35c6f8
000000000035c650	ldur	x20, [x29, #-0x70]
000000000035c654	ldr	x8, [x19, #0x20]
000000000035c658	ldr	x9, [x20, #0x20]
000000000035c65c	cmp	x8, x9
000000000035c660	b.ne	0x35c6e0
000000000035c664	add	x0, x19, #0x28
000000000035c668	add	x1, x20, #0x28
000000000035c66c	bl	__ZNK13AnalysisErroreqERKS_
000000000035c670	cbz	w0, 0x35c6e0
000000000035c674	ldr	x8, [x19, #0x8]
000000000035c678	mov	x9, x19
000000000035c67c	cbz	x8, 0x35c690
000000000035c680	mov	x19, x8
000000000035c684	ldr	x8, [x8]
000000000035c688	cbnz	x8, 0x35c680
000000000035c68c	b	0x35c6a4
; ... (truncated 86 instructions)
```

### `Page::IndexReactions()`

- **符号原名**：`__ZN4Page14IndexReactionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：335 行

```asm
000000000035bd6c	sub	sp, sp, #0x130
000000000035bd70	stp	x28, x27, [sp, #0xd0]
000000000035bd74	stp	x26, x25, [sp, #0xe0]
000000000035bd78	stp	x24, x23, [sp, #0xf0]
000000000035bd7c	stp	x22, x21, [sp, #0x100]
000000000035bd80	stp	x20, x19, [sp, #0x110]
000000000035bd84	stp	x29, x30, [sp, #0x120]
000000000035bd88	add	x29, sp, #0x120
000000000035bd8c	adrp	x8, 945 ; 0x70c000
000000000035bd90	add	x8, x8, #0x768
000000000035bd94	ldrh	w8, [x8]
000000000035bd98	cbnz	w8, 0x35c1c0
000000000035bd9c	mov	x19, x0
000000000035bda0	sub	x8, x29, #0x70
000000000035bda4	stp	xzr, xzr, [x29, #-0x68]
000000000035bda8	add	x25, x8, #0x8
000000000035bdac	stp	xzr, x25, [x29, #-0x78]
000000000035bdb0	sub	x8, x29, #0x88
000000000035bdb4	add	x8, x8, #0x8
000000000035bdb8	stp	x8, xzr, [x29, #-0x88]
000000000035bdbc	add	x8, sp, #0x80
000000000035bdc0	add	x26, x8, #0x8
000000000035bdc4	stp	xzr, xzr, [sp, #0x88]
000000000035bdc8	add	x20, x0, #0x518
000000000035bdcc	str	x26, [sp, #0x80]
000000000035bdd0	mov	x0, x20
000000000035bdd4	bl	__ZNK11CdSelection17GetRxnInterpreterEv
000000000035bdd8	bl	__ZNK14RxnInterpreter10GetSchemesEv
000000000035bddc	mov	x21, x0
000000000035bde0	ldp	x8, x9, [x0]
000000000035bde4	cmp	x8, x9
000000000035bde8	b.eq	0x35c19c
000000000035bdec	ldr	x1, [x19, #0x8]
000000000035bdf0	add	x0, sp, #0x68
000000000035bdf4	bl	__ZN12UndoResetterC1EP12DocumentBase
000000000035bdf8	ldr	x0, [x19, #0x8]
000000000035bdfc	mov	w1, #0xc0a
000000000035be00	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
000000000035be04	bl	__ZNK9CDVariant6AsBoolEv
000000000035be08	mov	x23, x0
000000000035be0c	ldr	x0, [x19, #0x8]
000000000035be10	mov	w1, #0xc0b
000000000035be14	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
000000000035be18	bl	__ZNK9CDVariant5AsIntEv
000000000035be1c	mov	x22, x0
000000000035be20	ldp	x27, x8, [x21]
000000000035be24	cmp	x27, x8
000000000035be28	b.eq	0x35bf4c
000000000035be2c	ldp	x24, x9, [x27, #0x8]
000000000035be30	cmp	x24, x9
000000000035be34	b.eq	0x35bea4
000000000035be38	sub	x1, x29, #0x70
000000000035be3c	sub	x2, x29, #0x88
000000000035be40	add	x3, sp, #0x80
000000000035be44	mov	x0, x24
000000000035be48	bl	__ZL31AnalyzeEditedReactionComponentsRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS3_IcEEEEiNS_4lessISD_EENS3_INS_4pairIKSD_iEEEEEERNS_3setIiNSE_IiEENS3_IiEEEERNS8_IP10CDFragmentSD_NSE_ISS_EENS3_INSG_IKSS_SD_EEEEEE
000000000035be4c	cbz	w23, 0x35be78
000000000035be50	add	x0, x24, #0x60
000000000035be54	sub	x1, x29, #0x70
000000000035be58	sub	x2, x29, #0x88
000000000035be5c	add	x3, sp, #0x80
000000000035be60	bl	__ZL31AnalyzeEditedReactionComponentsRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS3_IcEEEEiNS_4lessISD_EENS3_INS_4pairIKSD_iEEEEEERNS_3setIiNSE_IiEENS3_IiEEEERNS8_IP10CDFragmentSD_NSE_ISS_EENS3_INSG_IKSS_SD_EEEEEE
000000000035be64	add	x0, x24, #0x78
000000000035be68	sub	x1, x29, #0x70
000000000035be6c	sub	x2, x29, #0x88
000000000035be70	add	x3, sp, #0x80
000000000035be74	bl	__ZL31AnalyzeEditedReactionComponentsRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS3_IcEEEEiNS_4lessISD_EENS3_INS_4pairIKSD_iEEEEEERNS_3setIiNSE_IiEENS3_IiEEEERNS8_IP10CDFragmentSD_NSE_ISS_EENS3_INSG_IKSS_SD_EEEEEE
000000000035be78	add	x24, x24, #0x18
000000000035be7c	sub	x1, x29, #0x70
000000000035be80	sub	x2, x29, #0x88
000000000035be84	add	x3, sp, #0x80
000000000035be88	mov	x0, x24
000000000035be8c	bl	__ZL31AnalyzeEditedReactionComponentsRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS3_IcEEEEiNS_4lessISD_EENS3_INS_4pairIKSD_iEEEEEERNS_3setIiNSE_IiEENS3_IiEEEERNS8_IP10CDFragmentSD_NSE_ISS_EENS3_INSG_IKSS_SD_EEEEEE
000000000035be90	ldr	x8, [x27, #0x10]
000000000035be94	add	x24, x24, #0xc8
000000000035be98	cmp	x24, x8
000000000035be9c	b.ne	0x35be38
000000000035bea0	ldr	x8, [x21, #0x8]
000000000035bea4	add	x27, x27, #0x20
000000000035bea8	cmp	x27, x8
000000000035beac	b.ne	0x35be2c
000000000035beb0	ldr	x27, [x21]
000000000035beb4	cmp	x27, x8
000000000035beb8	b.eq	0x35bf4c
000000000035bebc	ldp	x24, x9, [x27, #0x8]
000000000035bec0	cmp	x24, x9
000000000035bec4	b.eq	0x35bf44
000000000035bec8	sub	x1, x29, #0x70
000000000035becc	sub	x2, x29, #0x88
000000000035bed0	add	x3, sp, #0x80
000000000035bed4	mov	x0, x24
000000000035bed8	mov	w4, #0x0
000000000035bedc	bl	__ZL31AnalyzeUniqueReactionComponentsRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS3_IcEEEEiNS_4lessISD_EENS3_INS_4pairIKSD_iEEEEEERNS_3setIiNSE_IiEENS3_IiEEEERNS8_IP10CDFragmentSD_NSE_ISS_EENS3_INSG_IKSS_SD_EEEEEEb
000000000035bee0	cbz	w23, 0x35bf14
000000000035bee4	add	x0, x24, #0x60
000000000035bee8	sub	x1, x29, #0x70
000000000035beec	sub	x2, x29, #0x88
000000000035bef0	add	x3, sp, #0x80
000000000035bef4	mov	w4, #0x0
000000000035bef8	bl	__ZL31AnalyzeUniqueReactionComponentsRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS3_IcEEEEiNS_4lessISD_EENS3_INS_4pairIKSD_iEEEEEERNS_3setIiNSE_IiEENS3_IiEEEERNS8_IP10CDFragmentSD_NSE_ISS_EENS3_INSG_IKSS_SD_EEEEEEb
000000000035befc	add	x0, x24, #0x78
000000000035bf00	sub	x1, x29, #0x70
000000000035bf04	sub	x2, x29, #0x88
000000000035bf08	add	x3, sp, #0x80
000000000035bf0c	mov	w4, #0x0
000000000035bf10	bl	__ZL31AnalyzeUniqueReactionComponentsRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS3_IcEEEEiNS_4lessISD_EENS3_INS_4pairIKSD_iEEEEEERNS_3setIiNSE_IiEENS3_IiEEEERNS8_IP10CDFragmentSD_NSE_ISS_EENS3_INSG_IKSS_SD_EEEEEEb
000000000035bf14	add	x24, x24, #0x18
000000000035bf18	sub	x1, x29, #0x70
000000000035bf1c	sub	x2, x29, #0x88
000000000035bf20	add	x3, sp, #0x80
000000000035bf24	mov	x0, x24
000000000035bf28	mov	w4, #0x0
000000000035bf2c	bl	__ZL31AnalyzeUniqueReactionComponentsRKNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEEERNS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS3_IcEEEEiNS_4lessISD_EENS3_INS_4pairIKSD_iEEEEEERNS_3setIiNSE_IiEENS3_IiEEEERNS8_IP10CDFragmentSD_NSE_ISS_EENS3_INSG_IKSS_SD_EEEEEEb
000000000035bf30	ldr	x8, [x27, #0x10]
000000000035bf34	add	x24, x24, #0xc8
000000000035bf38	cmp	x24, x8
000000000035bf3c	b.ne	0x35bec8
000000000035bf40	ldr	x8, [x21, #0x8]
000000000035bf44	add	x27, x27, #0x20
000000000035bf48	b	0x35beb4
000000000035bf4c	mov	w0, #0x18
000000000035bf50	mov	x1, x20
000000000035bf54	bl	__ZN18CDChemicalProperty30RemoveTextDisplayPropertyBelowE23CDXChemicalPropertyTypeRK11CdSelection
000000000035bf58	mov	x0, x20
000000000035bf5c	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
000000000035bf60	ldr	x1, [x19, #0x5b8]
000000000035bf64	add	x19, sp, #0x50
000000000035bf68	add	x0, sp, #0x50
000000000035bf6c	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000035bf70	ldr	x28, [sp, #0x50]
000000000035bf74	add	x23, x19, #0x8
000000000035bf78	cmp	x28, x23
000000000035bf7c	b.eq	0x35c188
000000000035bf80	adrp	x19, 945 ; 0x70c000
000000000035bf84	add	x19, x19, #0x838
000000000035bf88	sub	w24, w22, #0x1
000000000035bf8c	adrp	x20, 799 ; 0x67a000
000000000035bf90	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000035bf94	adrp	x21, 711 ; 0x622000
000000000035bf98	add	x21, x21, #0xc07 ; literal pool for: "ComponentID"
000000000035bf9c	mov	x22, x28
000000000035bfa0	ldr	x0, [x22, #0x20]!
000000000035bfa4	mov	x1, x19
000000000035bfa8	bl	__ZN8CDObject16RemoveAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035bfac	ldr	x11, [sp, #0x88]
000000000035bfb0	ldr	x0, [x22]
000000000035bfb4	cbz	x11, 0x35bffc
000000000035bfb8	mov	x12, x26
000000000035bfbc	mov	x8, x11
000000000035bfc0	mov	x9, x12
000000000035bfc4	ldr	x10, [x11, #0x20]
000000000035bfc8	add	x11, x11, #0x8
000000000035bfcc	cmp	x10, x0
000000000035bfd0	csel	x11, x11, x8, lo
000000000035bfd4	csel	x12, x12, x8, lo
000000000035bfd8	ldr	x11, [x11]
000000000035bfdc	cbnz	x11, 0x35bfbc
000000000035bfe0	cmp	x12, x26
000000000035bfe4	b.eq	0x35bffc
000000000035bfe8	cmp	x10, x0
000000000035bfec	csel	x8, x9, x8, lo
000000000035bff0	ldr	x8, [x8, #0x20]
000000000035bff4	cmp	x0, x8
000000000035bff8	b.hs	0x35c0b4
000000000035bffc	bl	__ZNK8CDObject19GetChemicalPropertyEv
000000000035c000	cbz	x0, 0x35c04c
000000000035c004	mov	x8, x0
000000000035c008	ldr	x10, [x8, #0xb0]!
000000000035c00c	cbz	x10, 0x35c04c
000000000035c010	mov	x9, x8
000000000035c014	ldr	w11, [x10, #0x1c]
000000000035c018	add	x12, x10, #0x8
000000000035c01c	cmp	w11, #0x16
000000000035c020	csel	x11, x12, x10, lt
000000000035c024	csel	x9, x9, x10, lt
000000000035c028	ldr	x10, [x11]
000000000035c02c	cbnz	x10, 0x35c014
000000000035c030	cmp	x9, x8
000000000035c034	b.eq	0x35c04c
000000000035c038	ldr	w8, [x9, #0x1c]
000000000035c03c	cmp	w8, #0x16
000000000035c040	b.gt	0x35c04c
000000000035c044	mov	w1, #0x16
000000000035c048	bl	__ZN18CDChemicalProperty18RemovePropertyTypeE23CDXChemicalPropertyType
000000000035c04c	ldr	x22, [x22]
000000000035c050	add	x0, sp, #0x30
000000000035c054	mov	x1, x21
000000000035c058	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035c05c	add	x1, sp, #0x30
000000000035c060	mov	x0, x22
000000000035c064	bl	__ZN8CDObject16RemoveAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035c068	ldrsb	w8, [sp, #0x47]
000000000035c06c	tbz	w8, #0x1f, 0x35c078
000000000035c070	ldr	x0, [sp, #0x30]
000000000035c074	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035c078	ldr	x9, [x28, #0x8]
000000000035c07c	cbz	x9, 0x35c090
000000000035c080	mov	x8, x9
000000000035c084	ldr	x9, [x9]
000000000035c088	cbnz	x9, 0x35c080
000000000035c08c	b	0x35c0a4
000000000035c090	ldr	x8, [x28, #0x10]
000000000035c094	ldr	x9, [x8]
000000000035c098	cmp	x9, x28
000000000035c09c	mov	x28, x8
000000000035c0a0	b.ne	0x35c090
000000000035c0a4	mov	x28, x8
000000000035c0a8	cmp	x8, x23
000000000035c0ac	b.ne	0x35bf9c
000000000035c0b0	b	0x35c188
000000000035c0b4	str	x22, [sp, #0x18]
000000000035c0b8	add	x0, sp, #0x80
000000000035c0bc	add	x3, sp, #0x18
000000000035c0c0	mov	x4, sp
000000000035c0c4	mov	x1, x22
000000000035c0c8	mov	x2, x20
000000000035c0cc	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragmentNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000035c0d0	ldrsb	w8, [x0, #0x3f]
000000000035c0d4	tbnz	w8, #0x1f, 0x35c0f0
000000000035c0d8	add	x8, x0, #0x28
000000000035c0dc	ldr	q0, [x8]
000000000035c0e0	str	q0, [sp, #0x30]
000000000035c0e4	ldr	x8, [x8, #0x10]
000000000035c0e8	str	x8, [sp, #0x40]
000000000035c0ec	b	0x35c0fc
000000000035c0f0	ldp	x1, x2, [x0, #0x28]
000000000035c0f4	add	x0, sp, #0x30
000000000035c0f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035c0fc	sub	x0, x29, #0x70
000000000035c100	add	x1, sp, #0x30
000000000035c104	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000035c108	cmp	x25, x0
000000000035c10c	b.eq	0x35c068
000000000035c110	add	x8, sp, #0x30
000000000035c114	str	x8, [sp, #0x18]
000000000035c118	sub	x0, x29, #0x70
000000000035c11c	add	x1, sp, #0x30
000000000035c120	add	x3, sp, #0x18
000000000035c124	mov	x4, sp
000000000035c128	mov	x2, x20
000000000035c12c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000035c130	ldr	w27, [x0, #0x38]
000000000035c134	ldr	x22, [x22]
000000000035c138	add	x0, sp, #0x18
000000000035c13c	mov	x1, x21
000000000035c140	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035c144	add	w0, w24, w27
000000000035c148	mov	x8, sp
000000000035c14c	mov	x1, #0x0
000000000035c150	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
; ... (truncated 85 instructions)
```

### `Page::KillAllObjects()`

- **符号原名**：`__ZN4Page14KillAllObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：333 行

```asm
000000000035a5fc	sub	sp, sp, #0x70
000000000035a600	stp	x24, x23, [sp, #0x30]
000000000035a604	stp	x22, x21, [sp, #0x40]
000000000035a608	stp	x20, x19, [sp, #0x50]
000000000035a60c	stp	x29, x30, [sp, #0x60]
000000000035a610	add	x29, sp, #0x60
000000000035a614	mov	x19, x0
000000000035a618	ldr	x1, [x0, #0x8]
000000000035a61c	add	x0, sp, #0x20
000000000035a620	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000035a624	mov	x0, x19
000000000035a628	mov	w1, #0x0
000000000035a62c	bl	__ZN4Page10EndEditingEb
000000000035a630	mov	x0, x19
000000000035a634	bl	__ZN4Page14NothingLassoedEv
000000000035a638	mov	w8, #0x1648
000000000035a63c	add	x21, x19, x8
000000000035a640	ldr	x8, [x19, #0x1600]
000000000035a644	cbz	x8, 0x35a64c
000000000035a648	str	xzr, [x19, #0x1600]
000000000035a64c	mov	x8, #0x7fefffffffffffff
000000000035a650	dup.2d	v0, x8
000000000035a654	str	q0, [x21]
000000000035a658	str	xzr, [x19, #0x1658]
000000000035a65c	str	xzr, [x19, #0x1640]
000000000035a660	ldr	x0, [x19, #0x1608]
000000000035a664	cbz	x0, 0x35a678
000000000035a668	ldr	x8, [x0]
000000000035a66c	ldr	x8, [x8, #0x8]
000000000035a670	blr	x8
000000000035a674	str	xzr, [x19, #0x1608]
000000000035a678	ldr	x20, [x19, #0x8]
000000000035a67c	mov	x0, x20
000000000035a680	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
000000000035a684	cbz	x0, 0x35a6a8
000000000035a688	ldr	x0, [x19, #0x8]
000000000035a68c	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
000000000035a690	ldr	x8, [x0, #0x70]
000000000035a694	cmp	x8, x19
000000000035a698	b.ne	0x35a6a8
000000000035a69c	mov	x0, x20
000000000035a6a0	mov	x1, #0x0
000000000035a6a4	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
000000000035a6a8	ldr	x8, [x20, #0x2e8]
000000000035a6ac	cbz	x8, 0x35a6c8
000000000035a6b0	ldr	x8, [x8, #0x70]
000000000035a6b4	cmp	x8, x19
000000000035a6b8	b.ne	0x35a6c8
000000000035a6bc	str	xzr, [x20, #0x2e8]
000000000035a6c0	mov	w8, #-0x1
000000000035a6c4	str	w8, [x20, #0x2f0]
000000000035a6c8	mov	x0, x20
000000000035a6cc	bl	__ZN12DocumentBase17GetHighlightStateEv
000000000035a6d0	bl	__ZNK14HighlightState20GetHighlightedObjectEv
000000000035a6d4	cbz	x0, 0x35a700
000000000035a6d8	mov	x0, x20
000000000035a6dc	bl	__ZN12DocumentBase17GetHighlightStateEv
000000000035a6e0	bl	__ZNK14HighlightState20GetHighlightedObjectEv
000000000035a6e4	ldr	x8, [x0, #0x70]
000000000035a6e8	cmp	x8, x19
000000000035a6ec	b.ne	0x35a700
000000000035a6f0	mov	x0, x20
000000000035a6f4	bl	__ZN12DocumentBase17GetHighlightStateEv
000000000035a6f8	mov	x1, #0x0
000000000035a6fc	bl	__ZN14HighlightState20SetHighlightedObjectEP8CDObject
000000000035a700	mov	w0, #0x1e
000000000035a704	bl	__Z18IsFeatureAvailable7Feature
000000000035a708	cbz	w0, 0x35a7b8
000000000035a70c	ldr	x8, [x20, #0x260]
000000000035a710	cbz	x8, 0x35a7b8
000000000035a714	ldr	x9, [x8, #0x20]
000000000035a718	cbz	x9, 0x35a7b8
000000000035a71c	add	x1, x8, #0x10
000000000035a720	add	x22, sp, #0x8
000000000035a724	add	x0, sp, #0x8
000000000035a728	bl	__ZNSt3__13setIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000035a72c	ldr	x23, [sp, #0x8]
000000000035a730	add	x22, x22, #0x8
000000000035a734	cmp	x23, x22
000000000035a738	b.eq	0x35a78c
000000000035a73c	ldr	x1, [x23, #0x20]
000000000035a740	ldr	x8, [x1, #0x70]
000000000035a744	cmp	x8, x19
000000000035a748	b.ne	0x35a754
000000000035a74c	ldr	x0, [x20, #0x260]
000000000035a750	bl	__ZN15SequenceHandler16RemoveActiveAtomER6CDAtom
000000000035a754	ldr	x9, [x23, #0x8]
000000000035a758	cbz	x9, 0x35a76c
000000000035a75c	mov	x8, x9
000000000035a760	ldr	x9, [x9]
000000000035a764	cbnz	x9, 0x35a75c
000000000035a768	b	0x35a780
000000000035a76c	ldr	x8, [x23, #0x10]
000000000035a770	ldr	x9, [x8]
000000000035a774	cmp	x9, x23
000000000035a778	mov	x23, x8
000000000035a77c	b.ne	0x35a76c
000000000035a780	mov	x23, x8
000000000035a784	cmp	x8, x22
000000000035a788	b.ne	0x35a73c
000000000035a78c	ldr	x9, [sp, #0x18]
000000000035a790	ldr	x8, [x20, #0x260]
000000000035a794	ldr	x10, [x8, #0x20]
000000000035a798	cmp	x9, x10
000000000035a79c	b.eq	0x35a7ac
000000000035a7a0	ldrb	w9, [x8, #0x50]
000000000035a7a4	cbz	w9, 0x35a7ac
000000000035a7a8	strb	wzr, [x8, #0x50]
000000000035a7ac	ldr	x1, [sp, #0x10]
000000000035a7b0	add	x0, sp, #0x8
000000000035a7b4	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035a7b8	ldr	x8, [x20, #0x210]
000000000035a7bc	cbz	x8, 0x35a7dc
000000000035a7c0	ldr	x8, [x20, #0x200]
000000000035a7c4	ldr	x8, [x8, #0x20]
000000000035a7c8	ldr	x8, [x8, #0x70]
000000000035a7cc	cmp	x8, x19
000000000035a7d0	b.ne	0x35a7dc
000000000035a7d4	mov	x0, x20
000000000035a7d8	bl	__ZN12DocumentBase15ClearNewObjectsEv
000000000035a7dc	ldr	x1, [x19, #0xdb8]
000000000035a7e0	ldr	x2, [x19, #0xdc0]
000000000035a7e4	cmp	x1, x2
000000000035a7e8	b.eq	0x35a850
000000000035a7ec	stp	xzr, xzr, [sp, #0x8]
000000000035a7f0	str	xzr, [sp, #0x18]
000000000035a7f4	sub	x8, x2, x1
000000000035a7f8	asr	x3, x8, #3
000000000035a7fc	add	x0, sp, #0x8
000000000035a800	bl	__ZNSt3__16vectorIP16CMultiCenterNodeNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000035a804	ldp	x20, x8, [sp, #0x8]
000000000035a808	cmp	x20, x8
000000000035a80c	b.eq	0x35a838
000000000035a810	ldr	x0, [x20]
000000000035a814	cbz	x0, 0x35a828
000000000035a818	ldr	x8, [x0]
000000000035a81c	ldr	x8, [x8, #0x8]
000000000035a820	blr	x8
000000000035a824	ldr	x8, [sp, #0x10]
000000000035a828	add	x20, x20, #0x8
000000000035a82c	cmp	x20, x8
000000000035a830	b.ne	0x35a810
000000000035a834	ldr	x20, [sp, #0x8]
000000000035a838	ldr	x8, [x19, #0xdb8]
000000000035a83c	str	x8, [x19, #0xdc0]
000000000035a840	cbz	x20, 0x35a850
000000000035a844	str	x20, [sp, #0x10]
000000000035a848	mov	x0, x20
000000000035a84c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a850	ldr	x20, [x19, #0x1690]
000000000035a854	ldr	x8, [x19, #0x1698]
000000000035a858	cmp	x20, x8
000000000035a85c	b.eq	0x35a888
000000000035a860	ldr	x0, [x20]
000000000035a864	cbz	x0, 0x35a878
000000000035a868	ldr	x8, [x0]
000000000035a86c	ldr	x8, [x8, #0x8]
000000000035a870	blr	x8
000000000035a874	ldr	x8, [x19, #0x1698]
000000000035a878	add	x20, x20, #0x8
000000000035a87c	cmp	x20, x8
000000000035a880	b.ne	0x35a860
000000000035a884	ldr	x20, [x19, #0x1690]
000000000035a888	str	x20, [x19, #0x1698]
000000000035a88c	mov	x0, x19
000000000035a890	bl	__ZN4Page23DisposeReactionMappingsEv
000000000035a894	add	x0, x19, #0xde0
000000000035a898	bl	__ZN8BondTree5ClearEv
000000000035a89c	add	x0, x19, #0x518
000000000035a8a0	bl	__ZNK12CdAllObjects10InvalidateEv
000000000035a8a4	add	x0, x19, #0x2b8
000000000035a8a8	bl	__ZNK13CdLassoedOnly10InvalidateEv
000000000035a8ac	add	x0, x19, #0x760
000000000035a8b0	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000035a8b4	add	x0, x19, #0xd98
000000000035a8b8	add	x20, x19, #0xda0
000000000035a8bc	ldr	x1, [x19, #0xda0]
000000000035a8c0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035a8c4	str	x20, [x19, #0xd98]
000000000035a8c8	str	xzr, [x19, #0xda8]
000000000035a8cc	str	xzr, [x19, #0xda0]
000000000035a8d0	mov	w8, #0x1678
000000000035a8d4	add	x0, x19, x8
000000000035a8d8	mov	w8, #0x1680
000000000035a8dc	add	x20, x19, x8
000000000035a8e0	ldr	x1, [x19, #0x1680]
000000000035a8e4	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject13AnalysisErrorEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000035a8e8	str	x20, [x19, #0x1678]
000000000035a8ec	str	xzr, [x19, #0x1688]
000000000035a8f0	str	xzr, [x19, #0x1680]
000000000035a8f4	ldr	x8, [x19, #0x1618]
000000000035a8f8	ldr	x22, [x19, #0x1610]
000000000035a8fc	cmp	x8, x22
000000000035a900	b.eq	0x35a928
000000000035a904	sub	x20, x8, #0x18
000000000035a908	mov	x23, x20
000000000035a90c	ldr	x8, [x23], #-0x18
000000000035a910	ldr	x8, [x8]
000000000035a914	mov	x0, x20
000000000035a918	blr	x8
000000000035a91c	cmp	x20, x22
000000000035a920	mov	x20, x23
000000000035a924	b.ne	0x35a90c
000000000035a928	str	x22, [x19, #0x1618]
000000000035a92c	ldr	x20, [x19, #0x210]
000000000035a930	ldr	x8, [x19, #0x218]
000000000035a934	cmp	x20, x8
000000000035a938	b.eq	0x35a94c
000000000035a93c	ldr	x0, [x20]
000000000035a940	bl	__ZN16CDGroupLikeThing12ClearMembersEv
000000000035a944	add	x20, x20, #0x8
000000000035a948	b	0x35a930
000000000035a94c	ldr	x22, [x19, #0xc8]
000000000035a950	add	x20, x19, #0xd0
000000000035a954	cmp	x22, x20
000000000035a958	b.eq	0x35a9a8
000000000035a95c	ldr	x0, [x22, #0x20]
000000000035a960	ldr	x8, [x0]
000000000035a964	ldr	x8, [x8, #0x1a0]
000000000035a968	mov	x1, #0x0
000000000035a96c	blr	x8
000000000035a970	ldr	x9, [x22, #0x8]
000000000035a974	cbz	x9, 0x35a988
000000000035a978	mov	x8, x9
000000000035a97c	ldr	x9, [x9]
000000000035a980	cbnz	x9, 0x35a978
000000000035a984	b	0x35a99c
000000000035a988	ldr	x8, [x22, #0x10]
000000000035a98c	ldr	x9, [x8]
000000000035a990	cmp	x9, x22
000000000035a994	mov	x22, x8
000000000035a998	b.ne	0x35a988
000000000035a99c	mov	x22, x8
000000000035a9a0	cmp	x8, x20
000000000035a9a4	b.ne	0x35a95c
000000000035a9a8	ldr	x8, [x19, #0x1e0]
000000000035a9ac	str	x8, [x19, #0x1e8]
000000000035a9b0	ldr	x8, [x19, #0x1f8]
000000000035a9b4	str	x8, [x19, #0x200]
000000000035a9b8	ldr	x8, [x19, #0x50]
000000000035a9bc	str	x8, [x19, #0x58]
000000000035a9c0	ldr	x8, [x19, #0x20]
000000000035a9c4	str	x8, [x19, #0x28]
000000000035a9c8	ldr	x8, [x19, #0x38]
000000000035a9cc	str	x8, [x19, #0x40]
000000000035a9d0	ldr	x8, [x19, #0x68]
000000000035a9d4	str	x8, [x19, #0x70]
000000000035a9d8	ldr	x8, [x19, #0x80]
000000000035a9dc	str	x8, [x19, #0x88]
000000000035a9e0	ldr	x8, [x19, #0x98]
; ... (truncated 83 instructions)
```

### `Page::DrawObjects(CwPortBase&, CdSelection const&, DrawOptions const&)`

- **符号原名**：`__ZN4Page11DrawObjectsER10CwPortBaseRK11CdSelectionRK11DrawOptions`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：330 行

```asm
000000000035edc4	sub	sp, sp, #0x130
000000000035edc8	stp	x28, x27, [sp, #0xd0]
000000000035edcc	stp	x26, x25, [sp, #0xe0]
000000000035edd0	stp	x24, x23, [sp, #0xf0]
000000000035edd4	stp	x22, x21, [sp, #0x100]
000000000035edd8	stp	x20, x19, [sp, #0x110]
000000000035eddc	stp	x29, x30, [sp, #0x120]
000000000035ede0	add	x29, sp, #0x120
000000000035ede4	mov	x19, x3
000000000035ede8	mov	x22, x2
000000000035edec	mov	x20, x1
000000000035edf0	mov	x21, x0
000000000035edf4	ldr	x8, [x2]
000000000035edf8	ldr	x8, [x8, #0x10]
000000000035edfc	mov	x0, x2
000000000035ee00	blr	x8
000000000035ee04	ldr	x8, [x0, #0x10]
000000000035ee08	cbz	x8, 0x35f24c
000000000035ee0c	ldr	x8, [x21, #0x2b0]
000000000035ee10	ldr	d0, [x8, #0x8]
000000000035ee14	adrp	x8, 942 ; 0x70c000
000000000035ee18	add	x8, x8, #0x768
000000000035ee1c	ldrh	w8, [x8]
000000000035ee20	fcmp	d0, #0.0
000000000035ee24	ccmp	w8, #0x0, #0x0, ne
000000000035ee28	b.ne	0x35f24c
000000000035ee2c	sub	x0, x29, #0x70
000000000035ee30	mov	x1, x20
000000000035ee34	bl	__ZN15PenStateRestoreC1EP10CwPortBase
000000000035ee38	add	x0, sp, #0x40
000000000035ee3c	mov	w1, #0x3
000000000035ee40	bl	__ZN7CDColorC1E11ColorMethod
000000000035ee44	add	x1, sp, #0x40
000000000035ee48	mov	x0, x20
000000000035ee4c	mov	w2, #0x0
000000000035ee50	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
000000000035ee54	adrp	x8, 798 ; 0x67c000
000000000035ee58	add	x8, x8, #0x688
000000000035ee5c	add	x8, x8, #0x10
000000000035ee60	stp	x8, x20, [x29, #-0x88]
000000000035ee64	ldr	x8, [x20, #0x68]
000000000035ee68	stur	x8, [x29, #-0x78]
000000000035ee6c	mov	x0, x20
000000000035ee70	mov	x1, x21
000000000035ee74	bl	__ZN10CwPortBase7SetPageEPK4Page
000000000035ee78	mov	x0, x22
000000000035ee7c	bl	__ZNK11CdSelection27RefreshCachedOrderedObjectsEv
000000000035ee80	ldr	x1, [x22, #0x60]
000000000035ee84	add	x0, sp, #0x80
000000000035ee88	bl	__ZNSt3__13setIP8CDObject6CDlessNS_9allocatorIS2_EEEC2B8ue170006ERKS6_
000000000035ee8c	ldr	x24, [sp, #0x80]
000000000035ee90	ldr	x9, [x19, #0x28]
000000000035ee94	cbz	x9, 0x35eef4
000000000035ee98	add	x8, sp, #0x80
000000000035ee9c	add	x8, x8, #0x8
000000000035eea0	cmp	x24, x8
000000000035eea4	b.eq	0x35eef4
000000000035eea8	ldr	x9, [x9, #0x90]
000000000035eeac	ldr	x10, [x24, #0x20]
000000000035eeb0	cmp	x10, x9
000000000035eeb4	b.eq	0x35eef4
000000000035eeb8	ldr	x11, [x24, #0x8]
000000000035eebc	cbz	x11, 0x35eed0
000000000035eec0	mov	x10, x11
000000000035eec4	ldr	x11, [x11]
000000000035eec8	cbnz	x11, 0x35eec0
000000000035eecc	b	0x35eee4
000000000035eed0	ldr	x10, [x24, #0x10]
000000000035eed4	ldr	x11, [x10]
000000000035eed8	cmp	x11, x24
000000000035eedc	mov	x24, x10
000000000035eee0	b.ne	0x35eed0
000000000035eee4	mov	x24, x10
000000000035eee8	cmp	x10, x8
000000000035eeec	b.ne	0x35eeac
000000000035eef0	mov	x24, x8
000000000035eef4	mov	x0, x21
000000000035eef8	bl	__ZN4Page34CalculateStructurePerspectiveRangeEv
000000000035eefc	add	x8, sp, #0x80
000000000035ef00	add	x25, x8, #0x8
000000000035ef04	cmp	x24, x25
000000000035ef08	b.eq	0x35ef5c
000000000035ef0c	mov	x23, x24
000000000035ef10	ldr	x0, [x23, #0x20]
000000000035ef14	ldr	x8, [x0]
000000000035ef18	ldr	x8, [x8, #0x220]
000000000035ef1c	mov	x1, x20
000000000035ef20	blr	x8
000000000035ef24	ldr	x9, [x23, #0x8]
000000000035ef28	cbz	x9, 0x35ef3c
000000000035ef2c	mov	x8, x9
000000000035ef30	ldr	x9, [x9]
000000000035ef34	cbnz	x9, 0x35ef2c
000000000035ef38	b	0x35ef50
000000000035ef3c	ldr	x8, [x23, #0x10]
000000000035ef40	ldr	x9, [x8]
000000000035ef44	cmp	x9, x23
000000000035ef48	mov	x23, x8
000000000035ef4c	b.ne	0x35ef3c
000000000035ef50	mov	x23, x8
000000000035ef54	cmp	x8, x25
000000000035ef58	b.ne	0x35ef10
000000000035ef5c	stp	xzr, xzr, [sp, #0x68]
000000000035ef60	str	xzr, [sp, #0x78]
000000000035ef64	ldr	x8, [x22]
000000000035ef68	ldr	x8, [x8, #0xf0]
000000000035ef6c	mov	x0, x22
000000000035ef70	blr	x8
000000000035ef74	ldr	x2, [x22, #0x28]
000000000035ef78	ldr	x1, [x2], #0x8
000000000035ef7c	add	x0, sp, #0x40
000000000035ef80	add	x3, sp, #0x68
000000000035ef84	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorIP6CDBondPNS_11__tree_nodeIS6_PvEElEESB_NS_20back_insert_iteratorINS_6vectorIP8CDObjectNS_9allocatorISF_EEEEEEEENS_4pairIT_T1_EESL_T0_SM_
000000000035ef88	ldp	x0, x1, [sp, #0x68]
000000000035ef8c	subs	x8, x1, x0
000000000035ef90	asr	x8, x8, #3
000000000035ef94	clz	x8, x8
000000000035ef98	mov	w9, #0x7e
000000000035ef9c	sub	x8, x9, x8, lsl #1
000000000035efa0	cmp	x1, x0
000000000035efa4	csel	x2, xzr, x8, eq
000000000035efa8	mov	w3, #0x1
000000000035efac	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN12_GLOBAL__N_124GetOrderedOutlineObjectsERK11CdSelectionE3$_1PP8CDObjectLb0EEEvT1_SB_T0_NS_15iterator_traitsISB_E15difference_typeEb
000000000035efb0	ldr	x8, [x22]
000000000035efb4	ldr	x8, [x8, #0xe8]
000000000035efb8	mov	x0, x22
000000000035efbc	blr	x8
000000000035efc0	ldr	x23, [x22, #0x20]
000000000035efc4	mov	x22, x23
000000000035efc8	ldr	x27, [x22], #0x8
000000000035efcc	add	x26, sp, #0x68
000000000035efd0	str	x26, [sp, #0x40]
000000000035efd4	cmp	x27, x22
000000000035efd8	b.eq	0x35f034
000000000035efdc	ldr	x0, [x27, #0x20]
000000000035efe0	bl	__ZNK6CDAtom9IsLabeledEv
000000000035efe4	tbnz	w0, #0x0, 0x35effc
000000000035efe8	ldr	x8, [x27, #0x20]
000000000035efec	str	x8, [sp]
000000000035eff0	add	x0, sp, #0x40
000000000035eff4	mov	x1, sp
000000000035eff8	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIP8CDObjectNS_9allocatorIS3_EEEEEaSB8ue170006EOS3_
000000000035effc	ldr	x9, [x27, #0x8]
000000000035f000	cbz	x9, 0x35f014
000000000035f004	mov	x8, x9
000000000035f008	ldr	x9, [x9]
000000000035f00c	cbnz	x9, 0x35f004
000000000035f010	b	0x35f028
000000000035f014	ldr	x8, [x27, #0x10]
000000000035f018	ldr	x9, [x8]
000000000035f01c	cmp	x9, x27
000000000035f020	mov	x27, x8
000000000035f024	b.ne	0x35f014
000000000035f028	mov	x27, x8
000000000035f02c	cmp	x8, x22
000000000035f030	b.ne	0x35efdc
000000000035f034	ldr	x23, [x23]
000000000035f038	str	x26, [sp, #0x40]
000000000035f03c	cmp	x23, x22
000000000035f040	b.eq	0x35f09c
000000000035f044	ldr	x0, [x23, #0x20]
000000000035f048	bl	__ZNK6CDAtom9IsLabeledEv
000000000035f04c	cbz	w0, 0x35f064
000000000035f050	ldr	x8, [x23, #0x20]
000000000035f054	str	x8, [sp]
000000000035f058	add	x0, sp, #0x40
000000000035f05c	mov	x1, sp
000000000035f060	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIP8CDObjectNS_9allocatorIS3_EEEEEaSB8ue170006EOS3_
000000000035f064	ldr	x9, [x23, #0x8]
000000000035f068	cbz	x9, 0x35f07c
000000000035f06c	mov	x8, x9
000000000035f070	ldr	x9, [x9]
000000000035f074	cbnz	x9, 0x35f06c
000000000035f078	b	0x35f090
000000000035f07c	ldr	x8, [x23, #0x10]
000000000035f080	ldr	x9, [x8]
000000000035f084	cmp	x9, x23
000000000035f088	mov	x23, x8
000000000035f08c	b.ne	0x35f07c
000000000035f090	mov	x23, x8
000000000035f094	cmp	x8, x22
000000000035f098	b.ne	0x35f044
000000000035f09c	ldp	x22, x23, [sp, #0x68]
000000000035f0a0	cmp	x22, x23
000000000035f0a4	b.eq	0x35f0c4
000000000035f0a8	ldr	x0, [x22]
000000000035f0ac	ldr	x8, [x0]
000000000035f0b0	ldr	x8, [x8, #0x228]
000000000035f0b4	mov	x1, x20
000000000035f0b8	blr	x8
000000000035f0bc	add	x22, x22, #0x8
000000000035f0c0	b	0x35f0a0
000000000035f0c4	ldrb	w8, [x19, #0x4]
000000000035f0c8	cbz	w8, 0x35f160
000000000035f0cc	ldr	w8, [x19]
000000000035f0d0	cbnz	w8, 0x35f160
000000000035f0d4	bl	__ZN17LocatableServiceTI15ApplicationInfoE10GetServiceEv
000000000035f0d8	ldr	x8, [x0]
000000000035f0dc	ldr	x8, [x8, #0x28]
000000000035f0e0	blr	x8
000000000035f0e4	cbz	w0, 0x35f160
000000000035f0e8	add	x8, sp, #0x40
000000000035f0ec	mov	x0, x20
000000000035f0f0	bl	__ZNK10CwPortBase12GetBackColorEv
000000000035f0f4	bl	__ZN17LocatableServiceTI18EnvironmentServiceE10GetServiceEv
000000000035f0f8	mov	x8, sp
000000000035f0fc	add	x1, sp, #0x40
000000000035f100	bl	__ZNK18EnvironmentService28GetContrastingSelectionColorERK7CDColor
000000000035f104	ldr	x8, [x20]
000000000035f108	ldr	x8, [x8, #0x30]
000000000035f10c	mov	x1, sp
000000000035f110	mov	x0, x20
000000000035f114	blr	x8
000000000035f118	ldr	x8, [x20]
000000000035f11c	ldr	x8, [x8, #0x68]
000000000035f120	mov	x0, x20
000000000035f124	blr	x8
000000000035f128	ldp	x22, x23, [sp, #0x68]
000000000035f12c	cmp	x22, x23
000000000035f130	b.eq	0x35f150
000000000035f134	ldr	x0, [x22]
000000000035f138	ldr	x8, [x0]
000000000035f13c	ldr	x8, [x8, #0x230]
000000000035f140	mov	x1, x20
000000000035f144	blr	x8
000000000035f148	add	x22, x22, #0x8
000000000035f14c	b	0x35f12c
000000000035f150	ldr	x8, [x20]
000000000035f154	ldr	x8, [x8, #0x98]
000000000035f158	mov	x0, x20
000000000035f15c	blr	x8
000000000035f160	ldr	x22, [x19, #0x28]
000000000035f164	add	x8, sp, #0x40
000000000035f168	mov	x0, x21
000000000035f16c	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000035f170	add	x21, x19, #0x8
000000000035f174	ldp	q0, q1, [sp, #0x40]
000000000035f178	stp	q0, q1, [sp, #0x20]
000000000035f17c	add	x1, sp, #0x20
000000000035f180	mov	x0, x21
000000000035f184	bl	__ZNK2cs12RectTemplateIdE8IsWithinES1_
000000000035f188	cmp	x24, x25
000000000035f18c	b.eq	0x35f220
000000000035f190	mov	x23, x0
000000000035f194	cbz	x22, 0x35f1a8
000000000035f198	ldr	x1, [x24, #0x20]
000000000035f19c	mov	x0, x22
000000000035f1a0	bl	__ZN13DrawStatusRec4TickEP8CDObject
000000000035f1a4	tbnz	w0, #0x0, 0x35f220
000000000035f1a8	cbz	w23, 0x35f1d0
; ... (truncated 80 instructions)
```

### `Page::PasteText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, StScrpRec**, char**, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN4Page9PasteTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPP9StScrpRecPPcRKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：305 行

```asm
0000000000363a44	sub	sp, sp, #0x150
0000000000363a48	stp	d11, d10, [sp, #0xd0]
0000000000363a4c	stp	d9, d8, [sp, #0xe0]
0000000000363a50	stp	x28, x27, [sp, #0xf0]
0000000000363a54	stp	x26, x25, [sp, #0x100]
0000000000363a58	stp	x24, x23, [sp, #0x110]
0000000000363a5c	stp	x22, x21, [sp, #0x120]
0000000000363a60	stp	x20, x19, [sp, #0x130]
0000000000363a64	stp	x29, x30, [sp, #0x140]
0000000000363a68	add	x29, sp, #0x140
0000000000363a6c	mov	x21, x4
0000000000363a70	mov	x22, x3
0000000000363a74	mov	x23, x2
0000000000363a78	mov	x24, x1
0000000000363a7c	mov	x20, x0
0000000000363a80	adrp	x8, 557 ; 0x590000
0000000000363a84	add	x8, x8, #0xd94
0000000000363a88	ldr	w2, [x8]
0000000000363a8c	mov	x1, #0x0
0000000000363a90	bl	__ZN4Page11MakeCDTitleEPK6CDTexti
0000000000363a94	cbz	x0, 0x363d5c
0000000000363a98	mov	x19, x0
0000000000363a9c	ldr	x0, [x20, #0x8]
0000000000363aa0	ldr	x8, [x0]
0000000000363aa4	ldr	x9, [x8, #0x70]
0000000000363aa8	sub	x8, x29, #0x80
0000000000363aac	blr	x9
0000000000363ab0	ldp	w26, w8, [x29, #-0x80]
0000000000363ab4	ldr	x25, [x20, #0x2b0]
0000000000363ab8	scvtf	d0, w8
0000000000363abc	mov	x0, x25
0000000000363ac0	bl	__ZNK8DocScale17CurToInternXCoordEd
0000000000363ac4	fmov	d8, d0
0000000000363ac8	scvtf	d0, w26
0000000000363acc	mov	x0, x25
0000000000363ad0	bl	__ZNK8DocScale17CurToInternYCoordEd
0000000000363ad4	stp	d8, d0, [sp, #0x50]
0000000000363ad8	str	xzr, [sp, #0x60]
0000000000363adc	add	x1, sp, #0x50
0000000000363ae0	mov	x0, x19
0000000000363ae4	bl	__ZN6CDText16SetTitleDefaultsERKN2cs15PointTemplate3DIdEE
0000000000363ae8	ldr	x8, [x19]
0000000000363aec	ldr	x8, [x8, #0x10]
0000000000363af0	mov	x0, x19
0000000000363af4	mov	w1, #0x1
0000000000363af8	blr	x8
0000000000363afc	ldur	w8, [x29, #-0x74]
0000000000363b00	ldur	w9, [x29, #-0x7c]
0000000000363b04	sub	w8, w8, w9
0000000000363b08	scvtf	d0, w8
0000000000363b0c	ldr	x8, [x20, #0x2b0]
0000000000363b10	ldr	d1, [x8, #0x8]
0000000000363b14	fmul	d0, d1, d0
0000000000363b18	str	d0, [x19, #0x1a0]
0000000000363b1c	ldr	x8, [x19]
0000000000363b20	ldr	x8, [x8, #0x480]
0000000000363b24	mov	x0, x19
0000000000363b28	mov	x1, x24
0000000000363b2c	mov	w2, #0x0
0000000000363b30	blr	x8
0000000000363b34	cbz	x23, 0x363d84
0000000000363b38	add	x8, sp, #0x50
0000000000363b3c	mov	x0, x23
0000000000363b40	bl	__Z23ConvertToScrapTextStylePP9StScrpRec
0000000000363b44	ldr	x22, [x20, #0x8]
0000000000363b48	stp	xzr, xzr, [x29, #-0x90]
0000000000363b4c	stur	xzr, [x29, #-0x98]
0000000000363b50	ldp	x1, x2, [sp, #0x50]
0000000000363b54	sub	x8, x2, x1
0000000000363b58	asr	x8, x8, #3
0000000000363b5c	mov	x9, #0x6db7
0000000000363b60	movk	x9, #0xb6db, lsl #16
0000000000363b64	movk	x9, #0xdb6d, lsl #32
0000000000363b68	movk	x9, #0x6db6, lsl #48
0000000000363b6c	mul	x3, x8, x9
0000000000363b70	sub	x0, x29, #0x98
0000000000363b74	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000363b78	add	x8, sp, #0x30
0000000000363b7c	sub	x1, x29, #0x98
0000000000363b80	mov	x0, x22
0000000000363b84	bl	__Z23ScrpStyleToCaptionStylePK11DocumentMacNSt3__16vectorI14ScrapTextStyleNS2_9allocatorIS4_EEEE
0000000000363b88	add	x1, sp, #0x30
0000000000363b8c	mov	x0, x19
0000000000363b90	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
0000000000363b94	ldr	x0, [sp, #0x30]
0000000000363b98	cbz	x0, 0x363ba4
0000000000363b9c	str	x0, [sp, #0x38]
0000000000363ba0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000363ba4	sub	x8, x29, #0x98
0000000000363ba8	str	x8, [sp, #0x90]
0000000000363bac	add	x0, sp, #0x90
0000000000363bb0	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000363bb4	add	x8, sp, #0x50
0000000000363bb8	str	x8, [sp, #0x30]
0000000000363bbc	add	x0, sp, #0x30
0000000000363bc0	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000363bc4	ldr	x8, [x20, #0x8]
0000000000363bc8	ldr	x1, [x8, #0x268]
0000000000363bcc	add	x0, sp, #0x50
0000000000363bd0	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
0000000000363bd4	ldr	x8, [x19]
0000000000363bd8	ldr	x8, [x8, #0xb8]
0000000000363bdc	mov	x0, x19
0000000000363be0	blr	x8
0000000000363be4	add	x0, sp, #0x50
0000000000363be8	bl	__ZN17ClipRegionRestoreD1Ev
0000000000363bec	ldr	x8, [x19]
0000000000363bf0	ldr	x9, [x8, #0x1d0]
0000000000363bf4	add	x8, sp, #0x50
0000000000363bf8	mov	x0, x19
0000000000363bfc	blr	x9
0000000000363c00	ldr	d8, [x21, #0x10]
0000000000363c04	ldp	q1, q0, [sp, #0x50]
0000000000363c08	fsub.2d	v0, v0, v1
0000000000363c0c	fmov.2d	v1, #-0.50000000
0000000000363c10	fmul.2d	v0, v0, v1
0000000000363c14	ldr	q1, [x21]
0000000000363c18	ext.16b	v1, v1, v1, #0x8
0000000000363c1c	fadd.2d	v0, v1, v0
0000000000363c20	str	q0, [sp]
0000000000363c24	add	x8, sp, #0x30
0000000000363c28	mov	x0, x20
0000000000363c2c	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
0000000000363c30	ldp	q1, q0, [sp, #0x50]
0000000000363c34	fsub.2d	v0, v0, v1
0000000000363c38	ldp	q2, q1, [sp, #0x30]
0000000000363c3c	fsub.2d	v0, v1, v0
0000000000363c40	ldr	q3, [sp]
0000000000363c44	fcmgt.2d	v1, v2, v3
0000000000363c48	bsl.16b	v1, v2, v3
0000000000363c4c	fcmgt.2d	v2, v1, v0
0000000000363c50	xtn.2s	v2, v2
0000000000363c54	mov.s	w8, v2[1]
0000000000363c58	mov	d3, v1[1]
0000000000363c5c	mov	d4, v0[1]
0000000000363c60	tst	w8, #0x1
0000000000363c64	fcsel	d9, d4, d3, ne
0000000000363c68	fmov	w8, s2
0000000000363c6c	tst	w8, #0x1
0000000000363c70	fcsel	d10, d0, d1, ne
0000000000363c74	ldr	x8, [x19]
0000000000363c78	ldr	x9, [x8, #0x1f8]
0000000000363c7c	add	x8, sp, #0x18
0000000000363c80	mov	x0, x19
0000000000363c84	blr	x9
0000000000363c88	ldp	d0, d1, [sp, #0x18]
0000000000363c8c	fadd	d0, d9, d0
0000000000363c90	fadd	d1, d10, d1
0000000000363c94	ldr	d2, [sp, #0x28]
0000000000363c98	fadd	d2, d8, d2
0000000000363c9c	ldp	d4, d3, [sp, #0x50]
0000000000363ca0	fsub	d0, d0, d3
0000000000363ca4	fsub	d1, d1, d4
0000000000363ca8	stp	d0, d1, [sp, #0x90]
0000000000363cac	str	d2, [sp, #0xa0]
0000000000363cb0	ldr	x8, [x19]
0000000000363cb4	ldr	x8, [x8, #0x200]
0000000000363cb8	add	x1, sp, #0x90
0000000000363cbc	mov	x0, x19
0000000000363cc0	blr	x8
0000000000363cc4	mov	x0, x19
0000000000363cc8	bl	__ZNK8CDObject8GetScaleEv
0000000000363ccc	ldr	d0, [sp, #0x68]
0000000000363cd0	ldr	d1, [sp, #0x58]
0000000000363cd4	fsub	d0, d0, d1
0000000000363cd8	fcmp	d0, #0.0
0000000000363cdc	fmov	d1, #-0.50000000
0000000000363ce0	fmov	d2, #0.50000000
0000000000363ce4	fcsel	d1, d2, d1, ge
0000000000363ce8	ldr	d2, [x0, #0x8]
0000000000363cec	fcmp	d2, #0.0
0000000000363cf0	fmov	d3, #1.00000000
0000000000363cf4	fcsel	d2, d3, d2, eq
0000000000363cf8	fdiv	d0, d0, d2
0000000000363cfc	fadd	d0, d1, d0
0000000000363d00	fcvtzs	w9, d0
0000000000363d04	ldur	w8, [x29, #-0x74]
0000000000363d08	ldur	w10, [x29, #-0x7c]
0000000000363d0c	sub	w8, w8, w10
0000000000363d10	sub	w8, w8, #0xa
0000000000363d14	movi	d0, #0000000000000000
0000000000363d18	cmp	w8, w9
0000000000363d1c	b.gt	0x363d30
0000000000363d20	ldr	x9, [x20, #0x2b0]
0000000000363d24	scvtf	d0, w8
0000000000363d28	ldr	d1, [x9, #0x8]
0000000000363d2c	fmul	d0, d1, d0
0000000000363d30	str	d0, [x19, #0x1a0]
0000000000363d34	ldr	x8, [x19]
0000000000363d38	ldr	x8, [x8, #0xb8]
0000000000363d3c	mov	x0, x19
0000000000363d40	blr	x8
0000000000363d44	ldr	x8, [x19]
0000000000363d48	ldr	x8, [x8, #0x1c0]
0000000000363d4c	mov	x0, x19
0000000000363d50	blr	x8
0000000000363d54	mov	x0, x19
0000000000363d58	bl	__ZN6CDText18TryToConvertToAtomEv
0000000000363d5c	ldp	x29, x30, [sp, #0x140]
0000000000363d60	ldp	x20, x19, [sp, #0x130]
0000000000363d64	ldp	x22, x21, [sp, #0x120]
0000000000363d68	ldp	x24, x23, [sp, #0x110]
0000000000363d6c	ldp	x26, x25, [sp, #0x100]
0000000000363d70	ldp	x28, x27, [sp, #0xf0]
0000000000363d74	ldp	d9, d8, [sp, #0xe0]
0000000000363d78	ldp	d11, d10, [sp, #0xd0]
0000000000363d7c	add	sp, sp, #0x150
0000000000363d80	ret
0000000000363d84	cbz	x22, 0x363bc4
0000000000363d88	stp	xzr, xzr, [sp, #0x50]
0000000000363d8c	str	xzr, [sp, #0x60]
0000000000363d90	stp	xzr, xzr, [sp, #0x30]
0000000000363d94	str	xzr, [sp, #0x40]
0000000000363d98	add	x1, sp, #0x30
0000000000363d9c	add	x2, sp, #0x50
0000000000363da0	mov	x0, x22
0000000000363da4	bl	__Z23RTFHandleToTextAndStylePPcRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS1_6vectorI14ScrapTextStyleNS5_ISA_EEEE
0000000000363da8	cbnz	w0, 0x363e4c
0000000000363dac	ldrb	w8, [sp, #0x47]
0000000000363db0	sxtb	w9, w8
0000000000363db4	ldr	x10, [sp, #0x38]
0000000000363db8	cmp	w9, #0x0
0000000000363dbc	csel	x8, x10, x8, lt
0000000000363dc0	cbz	x8, 0x363e4c
0000000000363dc4	ldr	x8, [x19]
0000000000363dc8	ldr	x8, [x8, #0x480]
0000000000363dcc	add	x1, sp, #0x30
0000000000363dd0	mov	x0, x19
0000000000363dd4	mov	w2, #0x0
0000000000363dd8	blr	x8
0000000000363ddc	ldr	x22, [x20, #0x8]
0000000000363de0	stp	xzr, xzr, [sp, #0x80]
0000000000363de4	str	xzr, [sp, #0x78]
0000000000363de8	ldp	x1, x2, [sp, #0x50]
0000000000363dec	sub	x8, x2, x1
0000000000363df0	asr	x8, x8, #3
0000000000363df4	mov	x9, #0x6db7
0000000000363df8	movk	x9, #0xb6db, lsl #16
0000000000363dfc	movk	x9, #0xdb6d, lsl #32
0000000000363e00	movk	x9, #0x6db6, lsl #48
0000000000363e04	mul	x3, x8, x9
0000000000363e08	add	x0, sp, #0x78
0000000000363e0c	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000363e10	add	x8, sp, #0x90
0000000000363e14	add	x1, sp, #0x78
0000000000363e18	mov	x0, x22
0000000000363e1c	bl	__Z23ScrpStyleToCaptionStylePK11DocumentMacNSt3__16vectorI14ScrapTextStyleNS2_9allocatorIS4_EEEE
0000000000363e20	add	x1, sp, #0x90
0000000000363e24	mov	x0, x19
0000000000363e28	bl	__ZN6CDText9SetStylesERKNSt3__16vectorI19CaptionStyleElementNS0_9allocatorIS2_EEEE
; ... (truncated 55 instructions)
```

### `Page::GetReactionIndexConflicts() const`

- **符号原名**：`__ZNK4Page25GetReactionIndexConflictsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：295 行

```asm
000000000035cbf0	sub	sp, sp, #0x130
000000000035cbf4	stp	x28, x27, [sp, #0xd0]
000000000035cbf8	stp	x26, x25, [sp, #0xe0]
000000000035cbfc	stp	x24, x23, [sp, #0xf0]
000000000035cc00	stp	x22, x21, [sp, #0x100]
000000000035cc04	stp	x20, x19, [sp, #0x110]
000000000035cc08	stp	x29, x30, [sp, #0x120]
000000000035cc0c	add	x29, sp, #0x120
000000000035cc10	mov	x20, x0
000000000035cc14	mov	x19, x8
000000000035cc18	str	xzr, [x8, #0x10]
000000000035cc1c	str	xzr, [x8, #0x8]!
000000000035cc20	str	x8, [x19]
000000000035cc24	sub	x8, x29, #0x80
000000000035cc28	add	x24, x8, #0x8
000000000035cc2c	stp	xzr, xzr, [x29, #-0x78]
000000000035cc30	stur	x24, [x29, #-0x80]
000000000035cc34	add	x8, sp, #0x88
000000000035cc38	add	x8, x8, #0x8
000000000035cc3c	stp	x8, xzr, [sp, #0x88]
000000000035cc40	add	x0, x0, #0x518
000000000035cc44	str	xzr, [sp, #0x98]
000000000035cc48	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
000000000035cc4c	ldr	x1, [x20, #0x5b8]
000000000035cc50	add	x20, sp, #0x70
000000000035cc54	add	x0, sp, #0x70
000000000035cc58	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000035cc5c	ldr	x27, [sp, #0x70]
000000000035cc60	add	x25, x20, #0x8
000000000035cc64	cmp	x27, x25
000000000035cc68	b.eq	0x35cf8c
000000000035cc6c	add	x8, sp, #0x8
000000000035cc70	adrp	x20, 710 ; 0x622000
000000000035cc74	add	x20, x20, #0xc07 ; literal pool for: "ComponentID"
000000000035cc78	add	x26, x8, #0x8
000000000035cc7c	add	x28, sp, #0x40
000000000035cc80	adrp	x21, 798 ; 0x67a000
000000000035cc84	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000035cc88	ldr	x22, [x27, #0x20]
000000000035cc8c	add	x0, sp, #0x58
000000000035cc90	mov	x1, x20
000000000035cc94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035cc98	add	x0, x22, #0xc8
000000000035cc9c	add	x1, sp, #0x58
000000000035cca0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000035cca4	mov	x23, x0
000000000035cca8	ldrsb	w8, [sp, #0x6f]
000000000035ccac	tbz	w8, #0x1f, 0x35ccb8
000000000035ccb0	ldr	x0, [sp, #0x58]
000000000035ccb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035ccb8	add	x8, x22, #0xd0
000000000035ccbc	cmp	x8, x23
000000000035ccc0	b.eq	0x35cf54
000000000035ccc4	add	x8, sp, #0x58
000000000035ccc8	mov	x0, x22
000000000035cccc	bl	__ZN10CDFragment16GetCanonicalCodeEv
000000000035ccd0	add	x0, sp, #0x20
000000000035ccd4	mov	x1, x20
000000000035ccd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035ccdc	add	x1, sp, #0x20
000000000035cce0	mov	x0, x22
000000000035cce4	bl	__ZNK8CDObject13GetAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000035cce8	ldrsb	w8, [x0, #0x17]
000000000035ccec	tbnz	w8, #0x1f, 0x35cd04
000000000035ccf0	ldr	q0, [x0]
000000000035ccf4	ldr	x8, [x0, #0x10]
000000000035ccf8	str	x8, [sp, #0x50]
000000000035ccfc	str	q0, [sp, #0x40]
000000000035cd00	b	0x35cd10
000000000035cd04	ldp	x1, x2, [x0]
000000000035cd08	add	x0, sp, #0x40
000000000035cd0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035cd10	ldrsb	w8, [sp, #0x37]
000000000035cd14	tbz	w8, #0x1f, 0x35cd20
000000000035cd18	ldr	x0, [sp, #0x20]
000000000035cd1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035cd20	sub	x0, x29, #0x80
000000000035cd24	add	x1, sp, #0x40
000000000035cd28	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000035cd2c	cmp	x24, x0
000000000035cd30	b.eq	0x35cd70
000000000035cd34	str	x28, [sp, #0x8]
000000000035cd38	sub	x0, x29, #0x80
000000000035cd3c	add	x1, sp, #0x40
000000000035cd40	add	x3, sp, #0x8
000000000035cd44	sub	x4, x29, #0x60
000000000035cd48	mov	x2, x21
000000000035cd4c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000035cd50	ldrsb	w8, [x0, #0x4f]
000000000035cd54	tbnz	w8, #0x1f, 0x35cddc
000000000035cd58	add	x8, x0, #0x38
000000000035cd5c	ldr	q0, [x8]
000000000035cd60	str	q0, [sp, #0x20]
000000000035cd64	ldr	x8, [x8, #0x10]
000000000035cd68	str	x8, [sp, #0x30]
000000000035cd6c	b	0x35cde8
000000000035cd70	ldrsb	w8, [sp, #0x57]
000000000035cd74	ldr	x9, [sp, #0x40]
000000000035cd78	cmp	w8, #0x0
000000000035cd7c	csel	x0, x9, x28, lt
000000000035cd80	bl	0x5741a4 ; symbol stub for: __ZN2cs10csStrToIntEPKc
000000000035cd84	cmp	w0, #0x1
000000000035cd88	b.lt	0x35cf34
000000000035cd8c	str	x28, [sp, #0x20]
000000000035cd90	sub	x0, x29, #0x80
000000000035cd94	add	x1, sp, #0x40
000000000035cd98	add	x3, sp, #0x20
000000000035cd9c	add	x4, sp, #0x8
000000000035cda0	mov	x2, x21
000000000035cda4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000035cda8	add	x0, x0, #0x38
000000000035cdac	add	x1, sp, #0x58
000000000035cdb0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000035cdb4	add	x8, sp, #0x58
000000000035cdb8	str	x8, [sp, #0x20]
000000000035cdbc	add	x0, sp, #0x88
000000000035cdc0	add	x1, sp, #0x58
000000000035cdc4	add	x3, sp, #0x20
000000000035cdc8	add	x4, sp, #0x8
000000000035cdcc	mov	x2, x21
000000000035cdd0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10CDFragmentEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000035cdd4	str	x22, [x0, #0x38]
000000000035cdd8	b	0x35cf34
000000000035cddc	ldp	x1, x2, [x0, #0x38]
000000000035cde0	add	x0, sp, #0x20
000000000035cde4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000035cde8	ldrb	w9, [sp, #0x37]
000000000035cdec	sxtb	w8, w9
000000000035cdf0	ldr	x10, [sp, #0x28]
000000000035cdf4	cmp	w8, #0x0
000000000035cdf8	csel	x2, x10, x9, lt
000000000035cdfc	ldrb	w11, [sp, #0x6f]
000000000035ce00	sxtb	w10, w11
000000000035ce04	ldr	x12, [sp, #0x60]
000000000035ce08	cmp	w10, #0x0
000000000035ce0c	csel	x11, x12, x11, lt
000000000035ce10	cmp	x2, x11
000000000035ce14	b.ne	0x35ce6c
000000000035ce18	ldr	x11, [sp, #0x58]
000000000035ce1c	cmp	w10, #0x0
000000000035ce20	add	x10, sp, #0x58
000000000035ce24	csel	x1, x11, x10, lt
000000000035ce28	tbnz	w8, #0x1f, 0x35ce60
000000000035ce2c	cbz	x2, 0x35cf34
000000000035ce30	sub	x9, x9, #0x1
000000000035ce34	add	x10, sp, #0x20
000000000035ce38	ldrb	w11, [x10], #0x1
000000000035ce3c	ldrb	w12, [x1], #0x1
000000000035ce40	cmp	w11, w12
000000000035ce44	ccmp	x9, #0x0, #0x4, eq
000000000035ce48	sub	x9, x9, #0x1
000000000035ce4c	b.ne	0x35ce38
000000000035ce50	cmp	w11, w12
000000000035ce54	b.ne	0x35ce6c
000000000035ce58	tbz	w8, #0x7, 0x35cf34
000000000035ce5c	b	0x35cf2c
000000000035ce60	ldr	x0, [sp, #0x20]
000000000035ce64	bl	0x575e84 ; symbol stub for: _memcmp
000000000035ce68	cbz	w0, 0x35cf2c
000000000035ce6c	stp	xzr, xzr, [x26]
000000000035ce70	str	x26, [sp, #0x8]
000000000035ce74	ldr	x8, [x22]
000000000035ce78	ldr	x8, [x8, #0x350]
000000000035ce7c	add	x1, sp, #0x8
000000000035ce80	mov	x0, x22
000000000035ce84	mov	w2, #0x1
000000000035ce88	blr	x8
000000000035ce8c	add	x8, sp, #0x20
000000000035ce90	stur	x8, [x29, #-0x60]
000000000035ce94	add	x0, sp, #0x88
000000000035ce98	add	x1, sp, #0x20
000000000035ce9c	sub	x3, x29, #0x60
000000000035cea0	sub	x4, x29, #0x68
000000000035cea4	mov	x2, x21
000000000035cea8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10CDFragmentEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000035ceac	ldr	x8, [x0, #0x38]
000000000035ceb0	stur	x8, [x29, #-0x60]
000000000035ceb4	cbz	x8, 0x35cecc
000000000035ceb8	add	x0, sp, #0x8
000000000035cebc	sub	x1, x29, #0x60
000000000035cec0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000035cec4	cmp	x26, x0
000000000035cec8	b.ne	0x35cf18
000000000035cecc	stur	x22, [x29, #-0x60]
000000000035ced0	sub	x1, x29, #0x60
000000000035ced4	sub	x2, x29, #0x60
000000000035ced8	mov	x0, x19
000000000035cedc	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000035cee0	add	x8, sp, #0x20
000000000035cee4	stur	x8, [x29, #-0x60]
000000000035cee8	add	x0, sp, #0x88
000000000035ceec	add	x1, sp, #0x20
000000000035cef0	sub	x3, x29, #0x60
000000000035cef4	sub	x4, x29, #0x68
000000000035cef8	mov	x2, x21
000000000035cefc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10CDFragmentEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSL_IJEEEEEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
000000000035cf00	ldr	x8, [x0, #0x38]
000000000035cf04	stur	x8, [x29, #-0x60]
000000000035cf08	sub	x1, x29, #0x60
000000000035cf0c	sub	x2, x29, #0x60
000000000035cf10	mov	x0, x19
000000000035cf14	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000035cf18	ldr	x1, [sp, #0x10]
000000000035cf1c	add	x0, sp, #0x8
000000000035cf20	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035cf24	ldrb	w8, [sp, #0x37]
000000000035cf28	tbz	w8, #0x7, 0x35cf34
000000000035cf2c	ldr	x0, [sp, #0x20]
000000000035cf30	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035cf34	ldrsb	w8, [sp, #0x57]
000000000035cf38	tbz	w8, #0x1f, 0x35cf44
000000000035cf3c	ldr	x0, [sp, #0x40]
000000000035cf40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035cf44	ldrsb	w8, [sp, #0x6f]
000000000035cf48	tbz	w8, #0x1f, 0x35cf54
000000000035cf4c	ldr	x0, [sp, #0x58]
000000000035cf50	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035cf54	ldr	x9, [x27, #0x8]
000000000035cf58	cbz	x9, 0x35cf6c
000000000035cf5c	mov	x8, x9
000000000035cf60	ldr	x9, [x9]
000000000035cf64	cbnz	x9, 0x35cf5c
000000000035cf68	b	0x35cf80
000000000035cf6c	ldr	x8, [x27, #0x10]
000000000035cf70	ldr	x9, [x8]
000000000035cf74	cmp	x9, x27
000000000035cf78	mov	x27, x8
000000000035cf7c	b.ne	0x35cf6c
000000000035cf80	mov	x27, x8
000000000035cf84	cmp	x8, x25
000000000035cf88	b.ne	0x35cc88
000000000035cf8c	ldr	x1, [sp, #0x78]
000000000035cf90	add	x0, sp, #0x70
000000000035cf94	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035cf98	ldr	x1, [sp, #0x90]
000000000035cf9c	add	x0, sp, #0x88
000000000035cfa0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEP10CDFragmentEENS_19__map_value_compareIS7_SA_NS_4lessIS7_EELb1EEENS5_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
000000000035cfa4	ldur	x1, [x29, #-0x78]
000000000035cfa8	sub	x0, x29, #0x80
000000000035cfac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000035cfb0	ldp	x29, x30, [sp, #0x120]
000000000035cfb4	ldp	x20, x19, [sp, #0x110]
000000000035cfb8	ldp	x22, x21, [sp, #0x100]
000000000035cfbc	ldp	x24, x23, [sp, #0xf0]
000000000035cfc0	ldp	x26, x25, [sp, #0xe0]
000000000035cfc4	ldp	x28, x27, [sp, #0xd0]
000000000035cfc8	add	sp, sp, #0x130
000000000035cfcc	ret
000000000035cfd0	mov	x20, x0
000000000035cfd4	b	0x35d060
; ... (truncated 45 instructions)
```

### `Page::EditTitle(unsigned int)`

- **符号原名**：`__ZN4Page9EditTitleEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：266 行

```asm
00000000003640b8	stp	x26, x25, [sp, #-0x50]!
00000000003640bc	stp	x24, x23, [sp, #0x10]
00000000003640c0	stp	x22, x21, [sp, #0x20]
00000000003640c4	stp	x20, x19, [sp, #0x30]
00000000003640c8	stp	x29, x30, [sp, #0x40]
00000000003640cc	add	x29, sp, #0x40
00000000003640d0	mov	x19, x1
00000000003640d4	mov	x22, x0
00000000003640d8	mov	w8, #0x1660
00000000003640dc	add	x25, x0, x8
00000000003640e0	ldr	x0, [x0, #0x1660]
00000000003640e4	ldr	x8, [x0]
00000000003640e8	ldr	x8, [x8, #0x88]
00000000003640ec	blr	x8
00000000003640f0	mov	x20, x0
00000000003640f4	ldr	x0, [x22, #0x1660]
00000000003640f8	ldr	x8, [x0]
00000000003640fc	ldr	x8, [x8, #0x90]
0000000000364100	blr	x8
0000000000364104	mov	x21, x0
0000000000364108	ldr	x0, [x22, #0x1660]
000000000036410c	cbz	x0, 0x364174
0000000000364110	adrp	x1, 831 ; 0x6a3000
0000000000364114	add	x1, x1, #0x7c0
0000000000364118	adrp	x2, 827 ; 0x69f000
000000000036411c	add	x2, x2, #0xc20
0000000000364120	mov	x3, #0x0
0000000000364124	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000364128	cbz	x0, 0x364174
000000000036412c	mov	x23, x0
0000000000364130	ldr	x8, [x22, #0x8]
0000000000364134	ldr	x24, [x8, #0x268]
0000000000364138	ldr	x8, [x24]
000000000036413c	ldr	x8, [x8, #0x110]
0000000000364140	mov	x0, x24
0000000000364144	mov	w1, #0x3
0000000000364148	blr	x8
000000000036414c	ldr	x8, [x23]
0000000000364150	ldr	x8, [x8, #0x150]
0000000000364154	mov	x0, x23
0000000000364158	mov	x1, x24
000000000036415c	blr	x8
0000000000364160	ldr	x8, [x24]
0000000000364164	ldr	x8, [x8, #0x110]
0000000000364168	mov	x0, x24
000000000036416c	mov	w1, #0x0
0000000000364170	blr	x8
0000000000364174	mov	w8, #0x741f
0000000000364178	movk	w8, #0x6375, lsl #16
000000000036417c	cmp	w19, w8
0000000000364180	b.le	0x364254
0000000000364184	mov	w8, #0x6c6c
0000000000364188	movk	w8, #0x7361, lsl #16
000000000036418c	cmp	w19, w8
0000000000364190	b.eq	0x36428c
0000000000364194	mov	w8, #0x7374
0000000000364198	movk	w8, #0x7061, lsl #16
000000000036419c	cmp	w19, w8
00000000003641a0	b.eq	0x36429c
00000000003641a4	mov	w8, #0x7420
00000000003641a8	movk	w8, #0x6375, lsl #16
00000000003641ac	cmp	w19, w8
00000000003641b0	b.ne	0x364398
00000000003641b4	ldr	x0, [x22, #0x1668]
00000000003641b8	cbz	x0, 0x364398
00000000003641bc	ldr	x8, [x0]
00000000003641c0	ldr	x8, [x8, #0x468]
00000000003641c4	blr	x8
00000000003641c8	tbnz	w0, #0x0, 0x364220
00000000003641cc	ldr	x0, [x25]
00000000003641d0	ldr	x8, [x0]
00000000003641d4	ldr	x8, [x8, #0x88]
00000000003641d8	blr	x8
00000000003641dc	cbnz	w0, 0x364210
00000000003641e0	ldr	x0, [x25]
00000000003641e4	ldr	x8, [x0]
00000000003641e8	ldr	x8, [x8, #0x90]
00000000003641ec	blr	x8
00000000003641f0	mov	x23, x0
00000000003641f4	ldr	x0, [x25]
00000000003641f8	ldr	x8, [x0]
00000000003641fc	ldr	x8, [x8, #0x80]
0000000000364200	blr	x8
0000000000364204	sub	w8, w0, #0x1
0000000000364208	cmp	w23, w8
000000000036420c	b.ge	0x364220
0000000000364210	ldr	x0, [x25]
0000000000364214	ldr	x8, [x0]
0000000000364218	ldr	x8, [x8, #0x78]
000000000036421c	blr	x8
0000000000364220	ldr	x0, [x22, #0x1668]
0000000000364224	ldr	x8, [x0]
0000000000364228	ldr	x8, [x8, #0x468]
000000000036422c	blr	x8
0000000000364230	tbz	w0, #0x0, 0x364450
0000000000364234	ldr	x0, [x22, #0x8]
0000000000364238	mov	w1, #0xcf
000000000036423c	bl	__ZN12DocumentBase11SaveForUndoEi
0000000000364240	ldr	x0, [x22, #0x1660]
0000000000364244	ldr	x8, [x0]
0000000000364248	ldr	x8, [x8, #0x128]
000000000036424c	mov	w1, #0x1
0000000000364250	b	0x364284
0000000000364254	mov	w8, #0x6561
0000000000364258	movk	w8, #0x636c, lsl #16
000000000036425c	cmp	w19, w8
0000000000364260	b.eq	0x3642fc
0000000000364264	mov	w8, #0x7079
0000000000364268	movk	w8, #0x636f, lsl #16
000000000036426c	cmp	w19, w8
0000000000364270	b.ne	0x364398
0000000000364274	ldr	x0, [x25]
0000000000364278	ldr	x8, [x0]
000000000036427c	ldr	x8, [x8, #0x128]
0000000000364280	mov	w1, #0x0
0000000000364284	blr	x8
0000000000364288	b	0x364398
000000000036428c	ldr	x0, [x25]
0000000000364290	ldr	x8, [x0]
0000000000364294	ldr	x8, [x8, #0x98]
0000000000364298	b	0x364394
000000000036429c	ldr	x0, [x22, #0x1668]
00000000003642a0	cbz	x0, 0x364398
00000000003642a4	ldr	x8, [x0]
00000000003642a8	ldr	x8, [x8, #0x468]
00000000003642ac	blr	x8
00000000003642b0	tbnz	w0, #0x0, 0x3642c4
00000000003642b4	ldr	x0, [x25]
00000000003642b8	ldr	x8, [x0]
00000000003642bc	ldr	x8, [x8, #0x78]
00000000003642c0	blr	x8
00000000003642c4	ldr	x0, [x22, #0x1668]
00000000003642c8	ldr	x8, [x0]
00000000003642cc	ldr	x8, [x8, #0x468]
00000000003642d0	blr	x8
00000000003642d4	cbz	w0, 0x364398
00000000003642d8	ldr	x0, [x22, #0x8]
00000000003642dc	bl	__ZN12DocumentBase8SaveUndoEv
00000000003642e0	ldr	x0, [x22, #0x8]
00000000003642e4	mov	w1, #0xd4
00000000003642e8	bl	__ZN12DocumentBase11SaveForUndoEi
00000000003642ec	ldr	x0, [x22, #0x1660]
00000000003642f0	ldr	x8, [x0]
00000000003642f4	ldr	x8, [x8, #0x120]
00000000003642f8	b	0x364394
00000000003642fc	ldr	x0, [x22, #0x1668]
0000000000364300	cbz	x0, 0x364398
0000000000364304	ldr	x8, [x0]
0000000000364308	ldr	x8, [x8, #0x468]
000000000036430c	blr	x8
0000000000364310	tbnz	w0, #0x0, 0x364368
0000000000364314	ldr	x0, [x25]
0000000000364318	ldr	x8, [x0]
000000000036431c	ldr	x8, [x8, #0x88]
0000000000364320	blr	x8
0000000000364324	cbnz	w0, 0x364358
0000000000364328	ldr	x0, [x25]
000000000036432c	ldr	x8, [x0]
0000000000364330	ldr	x8, [x8, #0x90]
0000000000364334	blr	x8
0000000000364338	mov	x23, x0
000000000036433c	ldr	x0, [x25]
0000000000364340	ldr	x8, [x0]
0000000000364344	ldr	x8, [x8, #0x80]
0000000000364348	blr	x8
000000000036434c	sub	w8, w0, #0x1
0000000000364350	cmp	w23, w8
0000000000364354	b.ge	0x364368
0000000000364358	ldr	x0, [x25]
000000000036435c	ldr	x8, [x0]
0000000000364360	ldr	x8, [x8, #0x78]
0000000000364364	blr	x8
0000000000364368	ldr	x0, [x22, #0x1668]
000000000036436c	ldr	x8, [x0]
0000000000364370	ldr	x8, [x8, #0x468]
0000000000364374	blr	x8
0000000000364378	tbz	w0, #0x0, 0x364498
000000000036437c	ldr	x0, [x22, #0x8]
0000000000364380	mov	w1, #0xcf
0000000000364384	bl	__ZN12DocumentBase11SaveForUndoEi
0000000000364388	ldr	x0, [x22, #0x1660]
000000000036438c	ldr	x8, [x0]
0000000000364390	ldr	x8, [x8, #0xb0]
0000000000364394	blr	x8
0000000000364398	ldr	x22, [x22, #0x1668]
000000000036439c	cbz	x22, 0x364438
00000000003643a0	ldr	x0, [x25]
00000000003643a4	cbz	x0, 0x364438
00000000003643a8	mov	w8, #0x6561
00000000003643ac	movk	w8, #0x636c, lsl #16
00000000003643b0	cmp	w19, w8
00000000003643b4	b.eq	0x3643d8
00000000003643b8	mov	w8, #0x7374
00000000003643bc	movk	w8, #0x7061, lsl #16
00000000003643c0	cmp	w19, w8
00000000003643c4	b.eq	0x3643d8
00000000003643c8	mov	w8, #0x7420
00000000003643cc	movk	w8, #0x6375, lsl #16
00000000003643d0	cmp	w19, w8
00000000003643d4	b.ne	0x364438
00000000003643d8	sxth	w19, w20
00000000003643dc	sxth	w8, w21
00000000003643e0	sub	w8, w8, w20, sxth
00000000003643e4	cmp	w8, #0x0
00000000003643e8	cneg	w20, w8, mi
00000000003643ec	ldr	x8, [x0]
00000000003643f0	ldr	x8, [x8, #0x90]
00000000003643f4	blr	x8
00000000003643f8	mov	x21, x0
00000000003643fc	ldr	x0, [x25]
0000000000364400	ldr	x8, [x0]
0000000000364404	ldr	x8, [x8, #0x88]
0000000000364408	blr	x8
000000000036440c	subs	w8, w21, w0
0000000000364410	cneg	w3, w8, mi
0000000000364414	mov	x0, x22
0000000000364418	mov	x1, x19
000000000036441c	mov	x2, x20
0000000000364420	ldp	x29, x30, [sp, #0x40]
0000000000364424	ldp	x20, x19, [sp, #0x30]
0000000000364428	ldp	x22, x21, [sp, #0x20]
000000000036442c	ldp	x24, x23, [sp, #0x10]
0000000000364430	ldp	x26, x25, [sp], #0x50
0000000000364434	b	__ZN6CDText17AdjustAttachmentsEiii
0000000000364438	ldp	x29, x30, [sp, #0x40]
000000000036443c	ldp	x20, x19, [sp, #0x30]
0000000000364440	ldp	x22, x21, [sp, #0x20]
0000000000364444	ldp	x24, x23, [sp, #0x10]
0000000000364448	ldp	x26, x25, [sp], #0x50
000000000036444c	ret
0000000000364450	ldr	x0, [x25]
0000000000364454	ldr	x8, [x0]
0000000000364458	ldr	x8, [x8, #0x88]
000000000036445c	blr	x8
0000000000364460	cbnz	w0, 0x364398
0000000000364464	ldr	x0, [x25]
0000000000364468	ldr	x8, [x0]
000000000036446c	ldr	x8, [x8, #0x90]
0000000000364470	blr	x8
0000000000364474	mov	x23, x0
0000000000364478	ldr	x0, [x25]
000000000036447c	ldr	x8, [x0]
0000000000364480	ldr	x8, [x8, #0x80]
0000000000364484	blr	x8
0000000000364488	sub	w8, w0, #0x1
000000000036448c	cmp	w23, w8
0000000000364490	b.ge	0x364234
0000000000364494	b	0x364398
0000000000364498	ldr	x0, [x25]
000000000036449c	ldr	x8, [x0]
; ... (truncated 16 instructions)
```

### `Page::CalculateStructurePerspectiveRange()`

- **符号原名**：`__ZN4Page34CalculateStructurePerspectiveRangeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：207 行

```asm
000000000035f2ec	sub	sp, sp, #0x80
000000000035f2f0	stp	d9, d8, [sp, #0x20]
000000000035f2f4	stp	x26, x25, [sp, #0x30]
000000000035f2f8	stp	x24, x23, [sp, #0x40]
000000000035f2fc	stp	x22, x21, [sp, #0x50]
000000000035f300	stp	x20, x19, [sp, #0x60]
000000000035f304	stp	x29, x30, [sp, #0x70]
000000000035f308	add	x29, sp, #0x70
000000000035f30c	ldr	x8, [x0, #0xd8]
000000000035f310	cbz	x8, 0x35f608
000000000035f314	mov	x19, x0
000000000035f318	ldr	x21, [x0, #0xc8]
000000000035f31c	add	x22, x0, #0xd0
000000000035f320	cmp	x21, x22
000000000035f324	b.eq	0x35f544
000000000035f328	ldr	x8, [x21, #0x8]
000000000035f32c	cbz	x8, 0x35f340
000000000035f330	mov	x25, x8
000000000035f334	ldr	x8, [x8]
000000000035f338	cbnz	x8, 0x35f330
000000000035f33c	b	0x35f358
000000000035f340	mov	x8, x21
000000000035f344	ldr	x25, [x8, #0x10]
000000000035f348	ldr	x9, [x25]
000000000035f34c	cmp	x9, x8
000000000035f350	mov	x8, x25
000000000035f354	b.ne	0x35f344
000000000035f358	cmp	x25, x22
000000000035f35c	b.eq	0x35f544
000000000035f360	ldr	x0, [x25, #0x20]
000000000035f364	ldr	x20, [x21, #0x20]
000000000035f368	ldr	x8, [x0]
000000000035f36c	ldr	x9, [x8, #0x1f8]
000000000035f370	add	x8, sp, #0x8
000000000035f374	blr	x9
000000000035f378	ldr	d8, [sp, #0x18]
000000000035f37c	ldr	x8, [x20]
000000000035f380	ldr	x9, [x8, #0x1f8]
000000000035f384	add	x8, sp, #0x8
000000000035f388	mov	x0, x20
000000000035f38c	blr	x9
000000000035f390	ldr	d0, [sp, #0x18]
000000000035f394	fcmp	d8, d0
000000000035f398	csel	x24, x21, x25, mi
000000000035f39c	csel	x21, x25, x21, mi
000000000035f3a0	mov	x23, x24
000000000035f3a4	ldr	x8, [x25, #0x8]
000000000035f3a8	cbz	x8, 0x35f3bc
000000000035f3ac	mov	x24, x8
000000000035f3b0	ldr	x8, [x8]
000000000035f3b4	cbnz	x8, 0x35f3ac
000000000035f3b8	b	0x35f3d0
000000000035f3bc	ldr	x24, [x25, #0x10]
000000000035f3c0	ldr	x8, [x24]
000000000035f3c4	cmp	x8, x25
000000000035f3c8	mov	x25, x24
000000000035f3cc	b.ne	0x35f3bc
000000000035f3d0	cmp	x24, x22
000000000035f3d4	b.eq	0x35f5cc
000000000035f3d8	ldr	x8, [x24, #0x8]
000000000035f3dc	mov	x9, x24
000000000035f3e0	cbz	x8, 0x35f3f4
000000000035f3e4	mov	x25, x8
000000000035f3e8	ldr	x8, [x8]
000000000035f3ec	cbnz	x8, 0x35f3e4
000000000035f3f0	b	0x35f408
000000000035f3f4	ldr	x25, [x9, #0x10]
000000000035f3f8	ldr	x8, [x25]
000000000035f3fc	cmp	x8, x9
000000000035f400	mov	x9, x25
000000000035f404	b.ne	0x35f3f4
000000000035f408	cmp	x25, x22
000000000035f40c	b.eq	0x35f54c
000000000035f410	ldr	x0, [x25, #0x20]
000000000035f414	ldr	x20, [x24, #0x20]
000000000035f418	ldr	x8, [x0]
000000000035f41c	ldr	x9, [x8, #0x1f8]
000000000035f420	add	x8, sp, #0x8
000000000035f424	blr	x9
000000000035f428	ldr	d8, [sp, #0x18]
000000000035f42c	ldr	x8, [x20]
000000000035f430	ldr	x9, [x8, #0x1f8]
000000000035f434	add	x8, sp, #0x8
000000000035f438	mov	x0, x20
000000000035f43c	blr	x9
000000000035f440	ldr	d0, [sp, #0x18]
000000000035f444	ldr	x20, [x21, #0x20]
000000000035f448	fcmp	d8, d0
000000000035f44c	b.pl	0x35f4c8
000000000035f450	ldr	x0, [x25, #0x20]
000000000035f454	ldr	x8, [x0]
000000000035f458	ldr	x9, [x8, #0x1f8]
000000000035f45c	add	x8, sp, #0x8
000000000035f460	blr	x9
000000000035f464	ldr	d8, [sp, #0x18]
000000000035f468	ldr	x8, [x20]
000000000035f46c	ldr	x9, [x8, #0x1f8]
000000000035f470	add	x8, sp, #0x8
000000000035f474	mov	x0, x20
000000000035f478	blr	x9
000000000035f47c	ldr	d0, [sp, #0x18]
000000000035f480	fcmp	d8, d0
000000000035f484	csel	x21, x25, x21, mi
000000000035f488	ldr	x0, [x24, #0x20]
000000000035f48c	ldr	x20, [x23, #0x20]
000000000035f490	ldr	x8, [x0]
000000000035f494	ldr	x9, [x8, #0x1f8]
000000000035f498	add	x8, sp, #0x8
000000000035f49c	blr	x9
000000000035f4a0	ldr	d8, [sp, #0x18]
000000000035f4a4	ldr	x8, [x20]
000000000035f4a8	ldr	x9, [x8, #0x1f8]
000000000035f4ac	add	x8, sp, #0x8
000000000035f4b0	mov	x0, x20
000000000035f4b4	blr	x9
000000000035f4b8	ldr	d0, [sp, #0x18]
000000000035f4bc	fcmp	d8, d0
000000000035f4c0	b.mi	0x35f3a4
000000000035f4c4	b	0x35f3a0
000000000035f4c8	ldr	x0, [x24, #0x20]
000000000035f4cc	ldr	x8, [x0]
000000000035f4d0	ldr	x9, [x8, #0x1f8]
000000000035f4d4	add	x8, sp, #0x8
000000000035f4d8	blr	x9
000000000035f4dc	ldr	d8, [sp, #0x18]
000000000035f4e0	ldr	x8, [x20]
000000000035f4e4	ldr	x9, [x8, #0x1f8]
000000000035f4e8	add	x8, sp, #0x8
000000000035f4ec	mov	x0, x20
000000000035f4f0	blr	x9
000000000035f4f4	ldr	d0, [sp, #0x18]
000000000035f4f8	fcmp	d8, d0
000000000035f4fc	csel	x21, x24, x21, mi
000000000035f500	ldr	x0, [x25, #0x20]
000000000035f504	ldr	x20, [x23, #0x20]
000000000035f508	ldr	x8, [x0]
000000000035f50c	ldr	x9, [x8, #0x1f8]
000000000035f510	add	x8, sp, #0x8
000000000035f514	blr	x9
000000000035f518	ldr	d8, [sp, #0x18]
000000000035f51c	ldr	x8, [x20]
000000000035f520	ldr	x9, [x8, #0x1f8]
000000000035f524	add	x8, sp, #0x8
000000000035f528	mov	x0, x20
000000000035f52c	blr	x9
000000000035f530	ldr	d0, [sp, #0x18]
000000000035f534	fcmp	d8, d0
000000000035f538	mov	x24, x25
000000000035f53c	b.mi	0x35f3a4
000000000035f540	b	0x35f3a0
000000000035f544	mov	x24, x21
000000000035f548	b	0x35f5d0
000000000035f54c	ldr	x0, [x24, #0x20]
000000000035f550	ldr	x20, [x21, #0x20]
000000000035f554	ldr	x8, [x0]
000000000035f558	ldr	x9, [x8, #0x1f8]
000000000035f55c	add	x8, sp, #0x8
000000000035f560	blr	x9
000000000035f564	ldr	d8, [sp, #0x18]
000000000035f568	ldr	x8, [x20]
000000000035f56c	ldr	x9, [x8, #0x1f8]
000000000035f570	add	x8, sp, #0x8
000000000035f574	mov	x0, x20
000000000035f578	blr	x9
000000000035f57c	ldr	d0, [sp, #0x18]
000000000035f580	fcmp	d8, d0
000000000035f584	b.pl	0x35f590
000000000035f588	mov	x21, x24
000000000035f58c	b	0x35f5cc
000000000035f590	ldr	x0, [x24, #0x20]
000000000035f594	ldr	x20, [x23, #0x20]
000000000035f598	ldr	x8, [x0]
000000000035f59c	ldr	x9, [x8, #0x1f8]
000000000035f5a0	add	x8, sp, #0x8
000000000035f5a4	blr	x9
000000000035f5a8	ldr	d8, [sp, #0x18]
000000000035f5ac	ldr	x8, [x20]
000000000035f5b0	ldr	x9, [x8, #0x1f8]
000000000035f5b4	add	x8, sp, #0x8
000000000035f5b8	mov	x0, x20
000000000035f5bc	blr	x9
000000000035f5c0	ldr	d0, [sp, #0x18]
000000000035f5c4	fcmp	d8, d0
000000000035f5c8	b.pl	0x35f5d0
000000000035f5cc	mov	x24, x23
000000000035f5d0	ldr	x0, [x21, #0x20]
000000000035f5d4	ldr	x8, [x0]
000000000035f5d8	ldr	x9, [x8, #0x1f8]
000000000035f5dc	add	x8, sp, #0x8
000000000035f5e0	blr	x9
000000000035f5e4	ldr	d0, [sp, #0x18]
000000000035f5e8	str	d0, [x19, #0x16a8]
000000000035f5ec	ldr	x0, [x24, #0x20]
000000000035f5f0	ldr	x8, [x0]
000000000035f5f4	ldr	x9, [x8, #0x1f8]
000000000035f5f8	add	x8, sp, #0x8
000000000035f5fc	blr	x9
000000000035f600	ldr	d0, [sp, #0x18]
000000000035f604	str	d0, [x19, #0x16b0]
000000000035f608	ldp	x29, x30, [sp, #0x70]
000000000035f60c	ldp	x20, x19, [sp, #0x60]
000000000035f610	ldp	x22, x21, [sp, #0x50]
000000000035f614	ldp	x24, x23, [sp, #0x40]
000000000035f618	ldp	x26, x25, [sp, #0x30]
000000000035f61c	ldp	d9, d8, [sp, #0x20]
000000000035f620	add	sp, sp, #0x80
000000000035f624	ret
```

### `Page::DrawOffscreen(CdSelection const&)`

- **符号原名**：`__ZN4Page13DrawOffscreenERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：202 行

```asm
000000000035f628	sub	sp, sp, #0xa0
000000000035f62c	stp	x24, x23, [sp, #0x60]
000000000035f630	stp	x22, x21, [sp, #0x70]
000000000035f634	stp	x20, x19, [sp, #0x80]
000000000035f638	stp	x29, x30, [sp, #0x90]
000000000035f63c	add	x29, sp, #0x90
000000000035f640	mov	x20, x1
000000000035f644	mov	x19, x0
000000000035f648	ldr	x0, [x0, #0x8]
000000000035f64c	ldr	x8, [x0]
000000000035f650	ldr	x8, [x8, #0x130]
000000000035f654	blr	x8
000000000035f658	cbz	w0, 0x35f6a8
000000000035f65c	ldr	x0, [x19, #0x8]
000000000035f660	ldr	x8, [x0]
000000000035f664	ldr	x9, [x8, #0x178]
000000000035f668	mov	x8, sp
000000000035f66c	blr	x9
000000000035f670	ldr	x0, [x19, #0x8]
000000000035f674	ldp	d0, d1, [x0, #0x80]
000000000035f678	ldp	d3, d2, [sp]
000000000035f67c	sub.2s	v2, v2, v3
000000000035f680	sub.2s	v0, v1, v0
000000000035f684	cmeq.2s	v0, v2, v0
000000000035f688	mvn.8b	v0, v0
000000000035f68c	mov.s	w8, v0[1]
000000000035f690	fmov	w9, s0
000000000035f694	orr	w8, w8, w9
000000000035f698	tbz	w8, #0x0, 0x35f6a8
000000000035f69c	ldr	x8, [x0]
000000000035f6a0	ldr	x8, [x8, #0x118]
000000000035f6a4	blr	x8
000000000035f6a8	ldr	x0, [x19, #0x8]
000000000035f6ac	ldr	x8, [x0]
000000000035f6b0	ldr	x8, [x8, #0x130]
000000000035f6b4	blr	x8
000000000035f6b8	tbnz	w0, #0x0, 0x35f708
000000000035f6bc	ldr	x0, [x19, #0x8]
000000000035f6c0	mov	w8, #0x1
000000000035f6c4	strb	w8, [x0, #0x1a0]
000000000035f6c8	ldr	x8, [x19, #0x2b0]
000000000035f6cc	ldr	d0, [x8, #0x8]
000000000035f6d0	adrp	x8, 875 ; 0x6ca000
000000000035f6d4	add	x8, x8, #0xb18
000000000035f6d8	ldr	d1, [x8]
000000000035f6dc	fcmp	d0, d1
000000000035f6e0	b.mi	0x35f6f8
000000000035f6e4	ldr	x8, [x0]
000000000035f6e8	ldr	x8, [x8, #0x110]
000000000035f6ec	blr	x8
000000000035f6f0	tbnz	w0, #0x0, 0x35f708
000000000035f6f4	ldr	x0, [x19, #0x8]
000000000035f6f8	strb	wzr, [x0, #0x1a0]
000000000035f6fc	ldr	x8, [x0]
000000000035f700	ldr	x8, [x8, #0x110]
000000000035f704	blr	x8
000000000035f708	adrp	x22, 941 ; 0x70c000
000000000035f70c	add	x22, x22, #0x76f
000000000035f710	strb	wzr, [x22]
000000000035f714	ldr	x0, [x19, #0x8]
000000000035f718	ldr	x8, [x0]
000000000035f71c	ldr	x8, [x8, #0x130]
000000000035f720	blr	x8
000000000035f724	cbz	w0, 0x35f8f0
000000000035f728	ldr	x0, [x19, #0x8]
000000000035f72c	ldr	x8, [x0]
000000000035f730	ldr	x8, [x8, #0x138]
000000000035f734	blr	x8
000000000035f738	tbnz	w0, #0x0, 0x35f8f0
000000000035f73c	ldr	x0, [x19, #0x8]
000000000035f740	ldr	x8, [x0]
000000000035f744	ldr	x8, [x8, #0x170]
000000000035f748	blr	x8
000000000035f74c	cbz	w0, 0x35f8f0
000000000035f750	ldr	x0, [x19, #0x8]
000000000035f754	ldr	x8, [x0]
000000000035f758	ldr	x8, [x8, #0x128]
000000000035f75c	blr	x8
000000000035f760	mov	x1, x0
000000000035f764	sub	x0, x29, #0x38
000000000035f768	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
000000000035f76c	ldr	x0, [x19, #0x8]
000000000035f770	ldr	x8, [x0]
000000000035f774	ldr	x8, [x8, #0x160]
000000000035f778	mov	x1, x19
000000000035f77c	blr	x8
000000000035f780	ldr	x0, [x19, #0x8]
000000000035f784	ldr	x8, [x0]
000000000035f788	ldr	x9, [x8, #0x158]
000000000035f78c	mov	x8, sp
000000000035f790	blr	x9
000000000035f794	ldr	x8, [x19, #0x8]
000000000035f798	ldp	d0, d1, [x8, #0x70]
000000000035f79c	ldp	d2, d3, [sp]
000000000035f7a0	smax.2s	v0, v0, v2
000000000035f7a4	smin.2s	v1, v1, v3
000000000035f7a8	smax.2s	v1, v1, v0
000000000035f7ac	stp	d0, d1, [x8, #0x70]
000000000035f7b0	ldr	x0, [x19, #0x8]
000000000035f7b4	mov	x1, x0
000000000035f7b8	ldr	w8, [x1, #0x70]!
000000000035f7bc	ldp	w9, w10, [x0, #0x74]
000000000035f7c0	sub	w11, w9, #0x5
000000000035f7c4	sub	w9, w8, #0x5
000000000035f7c8	str	w9, [x1]
000000000035f7cc	ldr	w8, [x0, #0x7c]
000000000035f7d0	add	w12, w8, #0x5
000000000035f7d4	add	w10, w10, #0x5
000000000035f7d8	str	w11, [x0, #0x74]
000000000035f7dc	stp	w10, w12, [x0, #0x78]
000000000035f7e0	ldr	x8, [x0]
000000000035f7e4	cmp	w12, w11
000000000035f7e8	b.eq	0x35f800
000000000035f7ec	cmp	w10, w9
000000000035f7f0	b.eq	0x35f800
000000000035f7f4	ldr	x8, [x8, #0x148]
000000000035f7f8	blr	x8
000000000035f7fc	b	0x35f808
000000000035f800	ldr	x8, [x8, #0x150]
000000000035f804	blr	x8
000000000035f808	ldr	x0, [x19, #0x8]
000000000035f80c	mov	x1, x0
000000000035f810	ldr	x8, [x1], #0x70
000000000035f814	ldr	x8, [x8, #0x140]
000000000035f818	blr	x8
000000000035f81c	ldr	x0, [x19, #0x2b0]
000000000035f820	ldr	x8, [x19, #0x8]
000000000035f824	add	x1, x8, #0x70
000000000035f828	add	x8, sp, #0x38
000000000035f82c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
000000000035f830	ldr	x0, [x19, #0x8]
000000000035f834	ldr	x8, [x0]
000000000035f838	ldr	x8, [x8, #0x128]
000000000035f83c	blr	x8
000000000035f840	mov	x21, x0
000000000035f844	mov	x0, sp
000000000035f848	mov	x1, x21
000000000035f84c	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
000000000035f850	ldr	x0, [x19, #0x8]
000000000035f854	add	x2, sp, #0x38
000000000035f858	mov	x1, x21
000000000035f85c	bl	__ZNK12DocumentBase9DrawXHairER10CwPortBasePN2cs12RectTemplateIdEE
000000000035f860	mov	x0, sp
000000000035f864	bl	__ZN17ClipRegionRestoreD1Ev
000000000035f868	mov	w0, #0x1
000000000035f86c	bl	__Z18IsFeatureAvailable7Feature
000000000035f870	cbz	w0, 0x35f894
000000000035f874	mov	x0, sp
000000000035f878	mov	x1, x21
000000000035f87c	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
000000000035f880	ldr	x0, [x19, #0x8]
000000000035f884	mov	x1, x21
000000000035f888	bl	__ZNK12DocumentBase10DrawGuidesER10CwPortBase
000000000035f88c	mov	x0, sp
000000000035f890	bl	__ZN17ClipRegionRestoreD1Ev
000000000035f894	add	x0, sp, #0x30
000000000035f898	mov	x1, x21
000000000035f89c	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
000000000035f8a0	str	wzr, [sp]
000000000035f8a4	mov	w23, #0x1
000000000035f8a8	strb	w23, [sp, #0x4]
000000000035f8ac	str	xzr, [sp, #0x28]
000000000035f8b0	ldur	q0, [sp, #0x38]
000000000035f8b4	ldur	q1, [sp, #0x48]
000000000035f8b8	stur	q0, [sp, #0x8]
000000000035f8bc	stur	q1, [sp, #0x18]
000000000035f8c0	mov	x3, sp
000000000035f8c4	mov	x0, x19
000000000035f8c8	mov	x1, x21
000000000035f8cc	mov	x2, x20
000000000035f8d0	bl	__ZN4Page11DrawObjectsER10CwPortBaseRK11CdSelectionRK11DrawOptions
000000000035f8d4	strb	w23, [x22]
000000000035f8d8	ldr	x8, [x19, #0x8]
000000000035f8dc	stp	xzr, xzr, [x8, #0x70]
000000000035f8e0	add	x0, sp, #0x30
000000000035f8e4	bl	__ZN17ClipRegionRestoreD1Ev
000000000035f8e8	sub	x0, x29, #0x38
000000000035f8ec	bl	__ZN17ClipRegionRestoreD1Ev
000000000035f8f0	ldp	x29, x30, [sp, #0x90]
000000000035f8f4	ldp	x20, x19, [sp, #0x80]
000000000035f8f8	ldp	x22, x21, [sp, #0x70]
000000000035f8fc	ldp	x24, x23, [sp, #0x60]
000000000035f900	add	sp, sp, #0xa0
000000000035f904	ret
000000000035f908	b	0x35f920
000000000035f90c	b	0x35f93c
000000000035f910	mov	x19, x0
000000000035f914	add	x0, sp, #0x30
000000000035f918	b	0x35f928
000000000035f91c	b	0x35f93c
000000000035f920	mov	x19, x0
000000000035f924	mov	x0, sp
000000000035f928	bl	__ZN17ClipRegionRestoreD1Ev
000000000035f92c	b	0x35f940
000000000035f930	b	0x35f93c
000000000035f934	b	0x35f93c
000000000035f938	b	0x35f93c
000000000035f93c	mov	x19, x0
000000000035f940	sub	x0, x29, #0x38
000000000035f944	bl	__ZN17ClipRegionRestoreD1Ev
000000000035f948	mov	x0, x19
000000000035f94c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::~Page()`

- **符号原名**：`__ZN4PageD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：200 行

```asm
000000000035a2dc	sub	sp, sp, #0x40
000000000035a2e0	stp	x22, x21, [sp, #0x10]
000000000035a2e4	stp	x20, x19, [sp, #0x20]
000000000035a2e8	stp	x29, x30, [sp, #0x30]
000000000035a2ec	add	x29, sp, #0x30
000000000035a2f0	mov	x19, x0
000000000035a2f4	adrp	x8, 837 ; 0x69f000
000000000035a2f8	add	x8, x8, #0xc08
000000000035a2fc	str	x8, [x0]
000000000035a300	bl	__ZN4Page14KillAllObjectsEv
000000000035a304	mov	x0, x19
000000000035a308	bl	__ZN4Page14NothingLassoedEv
000000000035a30c	ldr	x0, [x19, #0x2b0]
000000000035a310	cbz	x0, 0x35a320
000000000035a314	ldr	x8, [x0]
000000000035a318	ldr	x8, [x8, #0x8]
000000000035a31c	blr	x8
000000000035a320	mov	w8, #0x1708
000000000035a324	add	x0, x19, x8
000000000035a328	bl	__ZN11BroadcasterIJPK8CDObjectNS0_10ChangeTypeEEED2Ev
000000000035a32c	mov	w8, #0x16b8
000000000035a330	add	x0, x19, x8
000000000035a334	bl	__ZN11BroadcasterIJEED2Ev
000000000035a338	ldr	x0, [x19, #0x1690]
000000000035a33c	cbz	x0, 0x35a348
000000000035a340	str	x0, [x19, #0x1698]
000000000035a344	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a348	mov	w8, #0x1678
000000000035a34c	add	x0, x19, x8
000000000035a350	ldr	x1, [x19, #0x1680]
000000000035a354	bl	__ZNSt3__16__treeINS_12__value_typeIPK8CDObject13AnalysisErrorEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000035a358	mov	w8, #0x1610
000000000035a35c	add	x8, x19, x8
000000000035a360	str	x8, [sp, #0x8]
000000000035a364	add	x0, sp, #0x8
000000000035a368	bl	__ZNSt3__16vectorI8SplitterNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000035a36c	mov	w8, #0x15e8
000000000035a370	add	x0, x19, x8
000000000035a374	ldr	x1, [x19, #0x15f0]
000000000035a378	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035a37c	mov	w20, #0x15e0
000000000035a380	add	x0, x19, x20
000000000035a384	mov	x1, #0x0
000000000035a388	bl	__ZNSt3__110unique_ptrI11CDObjectSetI6CDBondENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000035a38c	sub	x20, x20, #0x8
000000000035a390	cmp	x20, #0xde0
000000000035a394	b.ne	0x35a380
000000000035a398	ldr	x0, [x19, #0xdb8]
000000000035a39c	cbz	x0, 0x35a3a8
000000000035a3a0	str	x0, [x19, #0xdc0]
000000000035a3a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a3a8	add	x0, x19, #0xd98
000000000035a3ac	ldr	x1, [x19, #0xda0]
000000000035a3b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035a3b4	add	x0, x19, #0xc88
000000000035a3b8	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000035a3bc	add	x20, x19, #0xa40
000000000035a3c0	adrp	x21, 805 ; 0x67f000
000000000035a3c4	add	x21, x21, #0x360
000000000035a3c8	add	x8, x21, #0x10
000000000035a3cc	str	x8, [x19, #0xa40]
000000000035a3d0	add	x0, x19, #0xc80
000000000035a3d4	bl	__ZN5boost6detail12shared_countD2Ev
000000000035a3d8	mov	x0, x20
000000000035a3dc	bl	__ZN11CdSelectionD2Ev
000000000035a3e0	add	x20, x19, #0x7e0
000000000035a3e4	adrp	x22, 833 ; 0x69b000
000000000035a3e8	add	x22, x22, #0x5e8
000000000035a3ec	add	x8, x22, #0x10
000000000035a3f0	str	x8, [x19, #0x7e0]
000000000035a3f4	ldr	x0, [x19, #0xa18]
000000000035a3f8	str	xzr, [x19, #0xa18]
000000000035a3fc	cbz	x0, 0x35a404
000000000035a400	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a404	mov	x0, x20
000000000035a408	bl	__ZN11CdSelectionD2Ev
000000000035a40c	add	x0, x19, #0x7a0
000000000035a410	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000035a414	add	x0, x19, #0x760
000000000035a418	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000035a41c	add	x20, x19, #0x518
000000000035a420	add	x8, x21, #0x10
000000000035a424	str	x8, [x19, #0x518]
000000000035a428	add	x0, x19, #0x758
000000000035a42c	bl	__ZN5boost6detail12shared_countD2Ev
000000000035a430	mov	x0, x20
000000000035a434	bl	__ZN11CdSelectionD2Ev
000000000035a438	add	x20, x19, #0x2b8
000000000035a43c	add	x8, x22, #0x10
000000000035a440	str	x8, [x19, #0x2b8]
000000000035a444	ldr	x0, [x19, #0x4f0]
000000000035a448	str	xzr, [x19, #0x4f0]
000000000035a44c	cbz	x0, 0x35a454
000000000035a450	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a454	mov	x0, x20
000000000035a458	bl	__ZN11CdSelectionD2Ev
000000000035a45c	ldr	x0, [x19, #0x270]
000000000035a460	cbz	x0, 0x35a46c
000000000035a464	str	x0, [x19, #0x278]
000000000035a468	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a46c	add	x0, x19, #0x258
000000000035a470	ldr	x1, [x19, #0x260]
000000000035a474	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000035a478	ldr	x0, [x19, #0x240]
000000000035a47c	cbz	x0, 0x35a488
000000000035a480	str	x0, [x19, #0x248]
000000000035a484	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a488	ldr	x0, [x19, #0x228]
000000000035a48c	cbz	x0, 0x35a498
000000000035a490	str	x0, [x19, #0x230]
000000000035a494	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a498	ldr	x0, [x19, #0x210]
000000000035a49c	cbz	x0, 0x35a4a8
000000000035a4a0	str	x0, [x19, #0x218]
000000000035a4a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a4a8	ldr	x0, [x19, #0x1f8]
000000000035a4ac	cbz	x0, 0x35a4b8
000000000035a4b0	str	x0, [x19, #0x200]
000000000035a4b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a4b8	ldr	x0, [x19, #0x1e0]
000000000035a4bc	cbz	x0, 0x35a4c8
000000000035a4c0	str	x0, [x19, #0x1e8]
000000000035a4c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a4c8	ldr	x0, [x19, #0x1c8]
000000000035a4cc	cbz	x0, 0x35a4d8
000000000035a4d0	str	x0, [x19, #0x1d0]
000000000035a4d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a4d8	ldr	x0, [x19, #0x1b0]
000000000035a4dc	cbz	x0, 0x35a4e8
000000000035a4e0	str	x0, [x19, #0x1b8]
000000000035a4e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a4e8	ldr	x0, [x19, #0x198]
000000000035a4ec	cbz	x0, 0x35a4f8
000000000035a4f0	str	x0, [x19, #0x1a0]
000000000035a4f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a4f8	ldr	x0, [x19, #0x180]
000000000035a4fc	cbz	x0, 0x35a508
000000000035a500	str	x0, [x19, #0x188]
000000000035a504	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a508	ldr	x0, [x19, #0x168]
000000000035a50c	cbz	x0, 0x35a518
000000000035a510	str	x0, [x19, #0x170]
000000000035a514	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a518	ldr	x0, [x19, #0x150]
000000000035a51c	cbz	x0, 0x35a528
000000000035a520	str	x0, [x19, #0x158]
000000000035a524	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a528	ldr	x0, [x19, #0x138]
000000000035a52c	cbz	x0, 0x35a538
000000000035a530	str	x0, [x19, #0x140]
000000000035a534	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a538	add	x0, x19, #0x110
000000000035a53c	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIyP8CDObjectEENS_22__unordered_map_hasherIyS4_NS_4hashIyEENS_8equal_toIyEELb1EEENS_21__unordered_map_equalIyS4_S9_S7_Lb1EEENS_9allocatorIS4_EEED2Ev
000000000035a540	add	x0, x19, #0xf8
000000000035a544	ldr	x1, [x19, #0x100]
000000000035a548	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000035a54c	add	x0, x19, #0xe0
000000000035a550	ldr	x1, [x19, #0xe8]
000000000035a554	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035a558	add	x0, x19, #0xc8
000000000035a55c	ldr	x1, [x19, #0xd0]
000000000035a560	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000035a564	ldr	x0, [x19, #0xb0]
000000000035a568	cbz	x0, 0x35a574
000000000035a56c	str	x0, [x19, #0xb8]
000000000035a570	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a574	ldr	x0, [x19, #0x98]
000000000035a578	cbz	x0, 0x35a584
000000000035a57c	str	x0, [x19, #0xa0]
000000000035a580	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a584	ldr	x0, [x19, #0x80]
000000000035a588	cbz	x0, 0x35a594
000000000035a58c	str	x0, [x19, #0x88]
000000000035a590	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a594	ldr	x0, [x19, #0x68]
000000000035a598	cbz	x0, 0x35a5a4
000000000035a59c	str	x0, [x19, #0x70]
000000000035a5a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a5a4	ldr	x0, [x19, #0x50]
000000000035a5a8	cbz	x0, 0x35a5b4
000000000035a5ac	str	x0, [x19, #0x58]
000000000035a5b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a5b4	ldr	x0, [x19, #0x38]
000000000035a5b8	cbz	x0, 0x35a5c4
000000000035a5bc	str	x0, [x19, #0x40]
000000000035a5c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a5c4	ldr	x0, [x19, #0x20]
000000000035a5c8	cbz	x0, 0x35a5d4
000000000035a5cc	str	x0, [x19, #0x28]
000000000035a5d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035a5d4	mov	x0, x19
000000000035a5d8	ldp	x29, x30, [sp, #0x30]
000000000035a5dc	ldp	x20, x19, [sp, #0x20]
000000000035a5e0	ldp	x22, x21, [sp, #0x10]
000000000035a5e4	add	sp, sp, #0x40
000000000035a5e8	ret
000000000035a5ec	bl	___clang_call_terminate
000000000035a5f0	bl	___clang_call_terminate
000000000035a5f4	bl	___clang_call_terminate
000000000035a5f8	bl	___clang_call_terminate
```

### `Page::MakeCDGeometry(CDXGeometricFeature, int)`

- **符号原名**：`__ZN4Page14MakeCDGeometryE19CDXGeometricFeaturei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：194 行

```asm
0000000000362908	stp	x24, x23, [sp, #-0x40]!
000000000036290c	stp	x22, x21, [sp, #0x10]
0000000000362910	stp	x20, x19, [sp, #0x20]
0000000000362914	stp	x29, x30, [sp, #0x30]
0000000000362918	add	x29, sp, #0x30
000000000036291c	sub	w8, w1, #0x1
0000000000362920	cmp	w8, #0x7
0000000000362924	b.hi	0x362ad0
0000000000362928	mov	x20, x2
000000000036292c	mov	x21, x0
0000000000362930	adrp	x9, 565 ; 0x597000
0000000000362934	add	x9, x9, #0x9cd
0000000000362938	adr	x10, #16
000000000036293c	ldrb	w11, [x9, x8]
0000000000362940	add	x10, x10, x11, lsl #2
0000000000362944	br	x10
0000000000362948	mov	w0, #0x138
000000000036294c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000362950	mov	x19, x0
0000000000362954	mov	x1, x21
0000000000362958	bl	__ZN10CDGeometryC2EPK4Page
000000000036295c	add	x8, x19, #0x118
0000000000362960	movi.2d	v0, #0000000000000000
0000000000362964	stp	q0, q0, [x8]
0000000000362968	adrp	x8, 813 ; 0x68f000
000000000036296c	add	x8, x8, #0xe10
0000000000362970	b	0x362afc
0000000000362974	mov	w0, #0x138
0000000000362978	bl	0x5759bc ; symbol stub for: __Znwm
000000000036297c	mov	x19, x0
0000000000362980	mov	x1, x21
0000000000362984	bl	__ZN10CDGeometryC2EPK4Page
0000000000362988	add	x8, x19, #0x118
000000000036298c	movi.2d	v0, #0000000000000000
0000000000362990	stp	q0, q0, [x8]
0000000000362994	adrp	x8, 814 ; 0x690000
0000000000362998	add	x8, x8, #0x330
000000000036299c	b	0x362afc
00000000003629a0	mov	w0, #0x138
00000000003629a4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003629a8	mov	x19, x0
00000000003629ac	mov	x1, x21
00000000003629b0	bl	__ZN10CDGeometryC2EPK4Page
00000000003629b4	add	x8, x19, #0x118
00000000003629b8	movi.2d	v0, #0000000000000000
00000000003629bc	stp	q0, q0, [x8]
00000000003629c0	adrp	x8, 814 ; 0x690000
00000000003629c4	add	x8, x8, #0x850
00000000003629c8	b	0x362afc
00000000003629cc	mov	w0, #0x150
00000000003629d0	bl	0x5759bc ; symbol stub for: __Znwm
00000000003629d4	mov	x19, x0
00000000003629d8	mov	x1, x21
00000000003629dc	bl	__ZN10CDGeometryC2EPK4Page
00000000003629e0	add	x8, x19, #0x118
00000000003629e4	movi.2d	v0, #0000000000000000
00000000003629e8	str	q0, [x8, #0x20]
00000000003629ec	adrp	x9, 815 ; 0x691000
00000000003629f0	add	x9, x9, #0x290
00000000003629f4	stp	q0, q0, [x8]
00000000003629f8	add	x8, x9, #0x10
00000000003629fc	str	x8, [x19]
0000000000362a00	add	x8, x9, #0x488
0000000000362a04	str	x8, [x19, #0xf0]
0000000000362a08	str	xzr, [x19, #0x148]
0000000000362a0c	b	0x362b0c
0000000000362a10	mov	w0, #0x198
0000000000362a14	bl	0x5759bc ; symbol stub for: __Znwm
0000000000362a18	mov	x19, x0
0000000000362a1c	mov	x1, x21
0000000000362a20	bl	__ZN10CDGeometryC2EPK4Page
0000000000362a24	add	x8, x19, #0x118
0000000000362a28	stp	xzr, xzr, [x19, #0x188]
0000000000362a2c	movi.2d	v0, #0000000000000000
0000000000362a30	stp	q0, q0, [x8, #0x50]
0000000000362a34	stp	q0, q0, [x8, #0x30]
0000000000362a38	stp	q0, q0, [x8, #0x10]
0000000000362a3c	str	q0, [x8]
0000000000362a40	adrp	x8, 815 ; 0x691000
0000000000362a44	add	x8, x8, #0xcc0
0000000000362a48	add	x9, x8, #0x10
0000000000362a4c	str	x9, [x19]
0000000000362a50	add	x8, x8, #0x490
0000000000362a54	b	0x362b08
0000000000362a58	mov	w0, #0x190
0000000000362a5c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000362a60	mov	x19, x0
0000000000362a64	mov	x1, x21
0000000000362a68	bl	__ZN10CDGeometryC2EPK4Page
0000000000362a6c	add	x8, x19, #0x118
0000000000362a70	str	xzr, [x19, #0x188]
0000000000362a74	movi.2d	v0, #0000000000000000
0000000000362a78	stp	q0, q0, [x8, #0x50]
0000000000362a7c	stp	q0, q0, [x8, #0x30]
0000000000362a80	stp	q0, q0, [x8, #0x10]
0000000000362a84	str	q0, [x8]
0000000000362a88	adrp	x8, 816 ; 0x692000
0000000000362a8c	add	x8, x8, #0x1f0
0000000000362a90	add	x9, x8, #0x10
0000000000362a94	str	x9, [x19]
0000000000362a98	add	x8, x8, #0x488
0000000000362a9c	b	0x362b08
0000000000362aa0	mov	w0, #0x148
0000000000362aa4	bl	0x5759bc ; symbol stub for: __Znwm
0000000000362aa8	mov	x19, x0
0000000000362aac	mov	x1, x21
0000000000362ab0	bl	__ZN10CDGeometryC2EPK4Page
0000000000362ab4	add	x8, x19, #0x118
0000000000362ab8	movi.2d	v0, #0000000000000000
0000000000362abc	stp	q0, q0, [x8, #0x10]
0000000000362ac0	str	q0, [x8]
0000000000362ac4	adrp	x8, 815 ; 0x691000
0000000000362ac8	add	x8, x8, #0x7b8
0000000000362acc	b	0x362afc
0000000000362ad0	mov	x19, #0x0
0000000000362ad4	b	0x362bc0
0000000000362ad8	mov	w0, #0x130
0000000000362adc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000362ae0	mov	x19, x0
0000000000362ae4	mov	x1, x21
0000000000362ae8	bl	__ZN10CDGeometryC2EPK4Page
0000000000362aec	stp	xzr, xzr, [x19, #0x118]
0000000000362af0	str	xzr, [x19, #0x128]
0000000000362af4	adrp	x8, 814 ; 0x690000
0000000000362af8	add	x8, x8, #0xd70
0000000000362afc	add	x9, x8, #0x10
0000000000362b00	str	x9, [x19]
0000000000362b04	add	x8, x8, #0x480
0000000000362b08	str	x8, [x19, #0xf0]
0000000000362b0c	ldp	x8, x9, [x21, #0x1e8]
0000000000362b10	cmp	x8, x9
0000000000362b14	b.eq	0x362b24
0000000000362b18	str	x19, [x8], #0x8
0000000000362b1c	str	x8, [x21, #0x1e8]
0000000000362b20	b	0x362bb0
0000000000362b24	add	x22, x21, #0x1e0
0000000000362b28	ldr	x9, [x22]
0000000000362b2c	sub	x8, x8, x9
0000000000362b30	asr	x23, x8, #3
0000000000362b34	add	x9, x23, #0x1
0000000000362b38	lsr	x10, x9, #61
0000000000362b3c	cbnz	x10, 0x362bd8
0000000000362b40	asr	x10, x8, #2
0000000000362b44	cmp	x10, x9
0000000000362b48	csel	x9, x10, x9, hi
0000000000362b4c	mov	x10, #0x7ffffffffffffff8
0000000000362b50	mov	x11, #0x1fffffffffffffff
0000000000362b54	cmp	x8, x10
0000000000362b58	csel	x1, x9, x11, lo
0000000000362b5c	cbz	x1, 0x362b6c
0000000000362b60	add	x0, x21, #0x1f0
0000000000362b64	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10CDGeometryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000362b68	b	0x362b70
0000000000362b6c	mov	x0, #0x0
0000000000362b70	add	x9, x0, x23, lsl #3
0000000000362b74	add	x8, x0, x1, lsl #3
0000000000362b78	mov	x10, x9
0000000000362b7c	str	x19, [x10], #0x8
0000000000362b80	ldp	x11, x0, [x21, #0x1e0]
0000000000362b84	cmp	x0, x11
0000000000362b88	b.eq	0x362ba0
0000000000362b8c	ldr	x12, [x0, #-0x8]!
0000000000362b90	str	x12, [x9, #-0x8]!
0000000000362b94	cmp	x0, x11
0000000000362b98	b.ne	0x362b8c
0000000000362b9c	ldr	x0, [x22]
0000000000362ba0	stp	x9, x10, [x21, #0x1e0]
0000000000362ba4	str	x8, [x21, #0x1f0]
0000000000362ba8	cbz	x0, 0x362bb0
0000000000362bac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000362bb0	mov	x0, x21
0000000000362bb4	mov	x1, x19
0000000000362bb8	mov	x2, x20
0000000000362bbc	bl	__ZN4Page9AddObjectEP8CDObjecti
0000000000362bc0	mov	x0, x19
0000000000362bc4	ldp	x29, x30, [sp, #0x30]
0000000000362bc8	ldp	x20, x19, [sp, #0x20]
0000000000362bcc	ldp	x22, x21, [sp, #0x10]
0000000000362bd0	ldp	x24, x23, [sp], #0x40
0000000000362bd4	ret
0000000000362bd8	mov	x0, x22
0000000000362bdc	bl	__ZNKSt3__16vectorIP10CDGeometryNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000362be0	b	0x362bfc
0000000000362be4	b	0x362bfc
0000000000362be8	b	0x362bfc
0000000000362bec	b	0x362bfc
0000000000362bf0	b	0x362bfc
0000000000362bf4	b	0x362bfc
0000000000362bf8	b	0x362bfc
0000000000362bfc	mov	x20, x0
0000000000362c00	mov	x0, x19
0000000000362c04	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000362c08	mov	x0, x20
0000000000362c0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::FindObject(cs::PointTemplate3D<double> const&, CDObject const*) const`

- **符号原名**：`__ZNK4Page10FindObjectERKN2cs15PointTemplate3DIdEEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：176 行

```asm
000000000035fd04	stp	x28, x27, [sp, #-0x60]!
000000000035fd08	stp	x26, x25, [sp, #0x10]
000000000035fd0c	stp	x24, x23, [sp, #0x20]
000000000035fd10	stp	x22, x21, [sp, #0x30]
000000000035fd14	stp	x20, x19, [sp, #0x40]
000000000035fd18	stp	x29, x30, [sp, #0x50]
000000000035fd1c	add	x29, sp, #0x50
000000000035fd20	cbz	x0, 0x35ffa8
000000000035fd24	mov	x20, x2
000000000035fd28	mov	x21, x1
000000000035fd2c	mov	x19, x0
000000000035fd30	ldr	d0, [x1]
000000000035fd34	ldr	d1, [x0, #0x1648]
000000000035fd38	fcmp	d0, d1
000000000035fd3c	b.ne	0x35fd98
000000000035fd40	ldr	d1, [x21, #0x8]
000000000035fd44	ldr	d2, [x19, #0x1650]
000000000035fd48	fcmp	d1, d2
000000000035fd4c	b.ne	0x35fd98
000000000035fd50	ldr	d1, [x21, #0x10]
000000000035fd54	ldr	d2, [x19, #0x1658]
000000000035fd58	fcmp	d1, d2
000000000035fd5c	b.ne	0x35fd98
000000000035fd60	ldr	x0, [x19, #0x1640]
000000000035fd64	cbz	x0, 0x35ffa8
000000000035fd68	cmp	x0, x20
000000000035fd6c	b.eq	0x35fd98
000000000035fd70	ldrb	w8, [x0, #0x3c]
000000000035fd74	cbz	w8, 0x35fd98
000000000035fd78	ldr	x8, [x0]
000000000035fd7c	ldr	x8, [x8, #0x280]
000000000035fd80	mov	x1, x21
000000000035fd84	blr	x8
000000000035fd88	tbz	w0, #0x0, 0x35fd94
000000000035fd8c	ldr	x0, [x19, #0x1640]
000000000035fd90	b	0x35ffa8
000000000035fd94	ldr	d0, [x21]
000000000035fd98	str	d0, [x19, #0x1648]
000000000035fd9c	ldur	q0, [x21, #0x8]
000000000035fda0	str	q0, [x19, #0x1650]
000000000035fda4	add	x26, x19, #0xd0
000000000035fda8	ldr	x8, [x19, #0xc8]
000000000035fdac	cmp	x26, x8
000000000035fdb0	b.eq	0x35ffa0
000000000035fdb4	mov	w25, #0x0
000000000035fdb8	mov	w8, #0x1648
000000000035fdbc	add	x24, x19, x8
000000000035fdc0	adrp	x22, 820 ; 0x693000
000000000035fdc4	add	x22, x22, #0x818
000000000035fdc8	adrp	x23, 822 ; 0x695000
000000000035fdcc	add	x23, x23, #0xa68
000000000035fdd0	ldr	x27, [x26]
000000000035fdd4	mov	x10, x27
000000000035fdd8	mov	x9, x26
000000000035fddc	cbz	x27, 0x35fdf0
000000000035fde0	mov	x8, x10
000000000035fde4	ldr	x10, [x10, #0x8]
000000000035fde8	cbnz	x10, 0x35fde0
000000000035fdec	b	0x35fe04
000000000035fdf0	ldr	x8, [x9, #0x10]
000000000035fdf4	ldr	x10, [x8]
000000000035fdf8	cmp	x10, x9
000000000035fdfc	mov	x9, x8
000000000035fe00	b.eq	0x35fdf0
000000000035fe04	ldr	x0, [x8, #0x20]
000000000035fe08	cbz	x0, 0x35fe34
000000000035fe0c	mov	x1, x22
000000000035fe10	mov	x2, x23
000000000035fe14	mov	x3, #0x0
000000000035fe18	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000035fe1c	cbz	x0, 0x35fe34
000000000035fe20	ldr	x8, [x0]
000000000035fe24	ldr	x8, [x8, #0xc0]
000000000035fe28	blr	x8
000000000035fe2c	cbz	w0, 0x35ff28
000000000035fe30	ldr	x27, [x26]
000000000035fe34	mov	x10, x27
000000000035fe38	mov	x9, x26
000000000035fe3c	cbz	x27, 0x35fe50
000000000035fe40	mov	x8, x10
000000000035fe44	ldr	x10, [x10, #0x8]
000000000035fe48	cbnz	x10, 0x35fe40
000000000035fe4c	b	0x35fe64
000000000035fe50	ldr	x8, [x9, #0x10]
000000000035fe54	ldr	x10, [x8]
000000000035fe58	cmp	x10, x9
000000000035fe5c	mov	x9, x8
000000000035fe60	b.eq	0x35fe50
000000000035fe64	ldr	x8, [x8, #0x20]
000000000035fe68	ldrb	w8, [x8, #0x3c]
000000000035fe6c	cbz	w8, 0x35ff28
000000000035fe70	mov	x9, x26
000000000035fe74	cbz	x27, 0x35fe88
000000000035fe78	mov	x8, x27
000000000035fe7c	ldr	x27, [x27, #0x8]
000000000035fe80	cbnz	x27, 0x35fe78
000000000035fe84	b	0x35fe9c
000000000035fe88	ldr	x8, [x9, #0x10]
000000000035fe8c	ldr	x10, [x8]
000000000035fe90	cmp	x10, x9
000000000035fe94	mov	x9, x8
000000000035fe98	b.eq	0x35fe88
000000000035fe9c	ldr	x0, [x8, #0x20]
000000000035fea0	ldr	x8, [x0]
000000000035fea4	ldr	x8, [x8, #0x280]
000000000035fea8	mov	x1, x21
000000000035feac	blr	x8
000000000035feb0	cbz	w0, 0x35ff28
000000000035feb4	ldr	x8, [x26]
000000000035feb8	mov	x11, x8
000000000035febc	mov	x10, x26
000000000035fec0	cbz	x8, 0x35fed4
000000000035fec4	mov	x9, x11
000000000035fec8	ldr	x11, [x11, #0x8]
000000000035fecc	cbnz	x11, 0x35fec4
000000000035fed0	b	0x35fee8
000000000035fed4	ldr	x9, [x10, #0x10]
000000000035fed8	ldr	x11, [x9]
000000000035fedc	cmp	x11, x10
000000000035fee0	mov	x10, x9
000000000035fee4	b.eq	0x35fed4
000000000035fee8	ldr	x9, [x9, #0x20]
000000000035feec	cmp	x9, x20
000000000035fef0	b.eq	0x35ff70
000000000035fef4	mov	x10, x26
000000000035fef8	cbz	x8, 0x35ff0c
000000000035fefc	mov	x9, x8
000000000035ff00	ldr	x8, [x8, #0x8]
000000000035ff04	cbnz	x8, 0x35fefc
000000000035ff08	b	0x35ff20
000000000035ff0c	ldr	x9, [x10, #0x10]
000000000035ff10	ldr	x8, [x9]
000000000035ff14	cmp	x8, x10
000000000035ff18	mov	x10, x9
000000000035ff1c	b.eq	0x35ff0c
000000000035ff20	ldr	x0, [x9, #0x20]
000000000035ff24	b	0x35ff2c
000000000035ff28	mov	x0, #0x0
000000000035ff2c	ldr	x9, [x26]
000000000035ff30	cbz	x9, 0x35ff44
000000000035ff34	mov	x8, x9
000000000035ff38	ldr	x9, [x9, #0x8]
000000000035ff3c	cbnz	x9, 0x35ff34
000000000035ff40	b	0x35ff58
000000000035ff44	ldr	x8, [x26, #0x10]
000000000035ff48	ldr	x9, [x8]
000000000035ff4c	cmp	x9, x26
000000000035ff50	mov	x26, x8
000000000035ff54	b.eq	0x35ff44
000000000035ff58	ldr	x9, [x19, #0xc8]
000000000035ff5c	cmp	x8, x9
000000000035ff60	ccmp	x0, #0x0, #0x0, ne
000000000035ff64	mov	x26, x8
000000000035ff68	b.eq	0x35fdd0
000000000035ff6c	b	0x35ff84
000000000035ff70	mov	x0, #0x0
000000000035ff74	cmp	x20, #0x0
000000000035ff78	cset	w8, ne
000000000035ff7c	orr	w25, w8, w25
000000000035ff80	b	0x35ff2c
000000000035ff84	tbz	w25, #0x0, 0x35ffa4
000000000035ff88	mov	x8, #0x7fefffffffffffff
000000000035ff8c	dup.2d	v0, x8
000000000035ff90	str	q0, [x24]
000000000035ff94	str	xzr, [x19, #0x1658]
000000000035ff98	str	xzr, [x19, #0x1640]
000000000035ff9c	b	0x35ffa8
000000000035ffa0	mov	x0, #0x0
000000000035ffa4	str	x0, [x19, #0x1640]
000000000035ffa8	ldp	x29, x30, [sp, #0x50]
000000000035ffac	ldp	x20, x19, [sp, #0x40]
000000000035ffb0	ldp	x22, x21, [sp, #0x30]
000000000035ffb4	ldp	x24, x23, [sp, #0x20]
000000000035ffb8	ldp	x26, x25, [sp, #0x10]
000000000035ffbc	ldp	x28, x27, [sp], #0x60
000000000035ffc0	ret
```

### `Page::AlignObjects()`

- **符号原名**：`__ZN4Page12AlignObjectsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：160 行

```asm
000000000035ad9c	sub	sp, sp, #0xc0
000000000035ada0	stp	d9, d8, [sp, #0x70]
000000000035ada4	stp	x24, x23, [sp, #0x80]
000000000035ada8	stp	x22, x21, [sp, #0x90]
000000000035adac	stp	x20, x19, [sp, #0xa0]
000000000035adb0	stp	x29, x30, [sp, #0xb0]
000000000035adb4	add	x29, sp, #0xb0
000000000035adb8	mov	x19, x0
000000000035adbc	bl	__ZNK4Page14GetAlignMarginEv
000000000035adc0	fmov	d8, d0
000000000035adc4	add	x20, x19, #0x518
000000000035adc8	add	x8, sp, #0x50
000000000035adcc	mov	x0, x20
000000000035add0	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
000000000035add4	mov	x8, #0xbdbb
000000000035add8	movk	x8, #0xd9d7, lsl #16
000000000035addc	movk	x8, #0x7cdf, lsl #32
000000000035ade0	movk	x8, #0x3ddb, lsl #48
000000000035ade4	str	x8, [sp, #0x30]
000000000035ade8	add	x0, sp, #0x50
000000000035adec	add	x1, sp, #0x30
000000000035adf0	bl	__ZNK2cs12RectTemplateIdE6IsNullERKd
000000000035adf4	tbnz	w0, #0x0, 0x35b000
000000000035adf8	ldr	w8, [x19, #0x28c]
000000000035adfc	cmp	w8, #0xb2
000000000035ae00	b.eq	0x35ae28
000000000035ae04	cmp	w8, #0xb1
000000000035ae08	b.eq	0x35ae48
000000000035ae0c	movi	d0, #0000000000000000
000000000035ae10	str	q0, [sp]
000000000035ae14	cmp	w8, #0xb0
000000000035ae18	b.ne	0x35ae80
000000000035ae1c	ldr	d0, [sp, #0x58]
000000000035ae20	fsub	d0, d8, d0
000000000035ae24	b	0x35ae7c
000000000035ae28	add	x8, sp, #0x30
000000000035ae2c	mov	x0, x19
000000000035ae30	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000035ae34	ldr	d0, [sp, #0x48]
000000000035ae38	ldr	d1, [sp, #0x68]
000000000035ae3c	fsub	d0, d0, d1
000000000035ae40	fsub	d0, d0, d8
000000000035ae44	b	0x35ae7c
000000000035ae48	add	x8, sp, #0x30
000000000035ae4c	mov	x0, x19
000000000035ae50	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000035ae54	ldr	d0, [sp, #0x48]
000000000035ae58	ldr	d1, [sp, #0x38]
000000000035ae5c	fsub	d0, d0, d1
000000000035ae60	ldr	d1, [sp, #0x68]
000000000035ae64	ldr	d2, [sp, #0x58]
000000000035ae68	fsub	d1, d1, d2
000000000035ae6c	fsub	d0, d0, d1
000000000035ae70	fmov	d1, #0.50000000
000000000035ae74	fmul	d0, d0, d1
000000000035ae78	fsub	d0, d0, d2
000000000035ae7c	str	q0, [sp]
000000000035ae80	ldr	w8, [x19, #0x288]
000000000035ae84	cmp	w8, #0xb5
000000000035ae88	b.eq	0x35aeac
000000000035ae8c	cmp	w8, #0xb4
000000000035ae90	b.eq	0x35aecc
000000000035ae94	movi	d0, #0000000000000000
000000000035ae98	cmp	w8, #0xb3
000000000035ae9c	b.ne	0x35af00
000000000035aea0	ldr	d0, [sp, #0x50]
000000000035aea4	fsub	d0, d8, d0
000000000035aea8	b	0x35af00
000000000035aeac	add	x8, sp, #0x30
000000000035aeb0	mov	x0, x19
000000000035aeb4	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000035aeb8	ldr	d0, [sp, #0x40]
000000000035aebc	ldr	d1, [sp, #0x60]
000000000035aec0	fsub	d0, d0, d1
000000000035aec4	fsub	d0, d0, d8
000000000035aec8	b	0x35af00
000000000035aecc	add	x8, sp, #0x30
000000000035aed0	mov	x0, x19
000000000035aed4	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000035aed8	ldr	d0, [sp, #0x40]
000000000035aedc	ldr	d1, [sp, #0x30]
000000000035aee0	fsub	d0, d0, d1
000000000035aee4	ldr	d1, [sp, #0x60]
000000000035aee8	ldr	d2, [sp, #0x50]
000000000035aeec	fsub	d1, d1, d2
000000000035aef0	fsub	d0, d0, d1
000000000035aef4	fmov	d1, #0.50000000
000000000035aef8	fmul	d0, d0, d1
000000000035aefc	fsub	d0, d0, d2
000000000035af00	ldr	q1, [sp]
000000000035af04	fcmp	d1, #0.0
000000000035af08	b.ne	0x35af14
000000000035af0c	fcmp	d0, #0.0
000000000035af10	b.eq	0x35b000
000000000035af14	ldr	x23, [x19, #0xc8]
000000000035af18	add	x22, x19, #0xd0
000000000035af1c	cmp	x23, x22
000000000035af20	b.eq	0x35afb0
000000000035af24	ldr	q1, [sp]
000000000035af28	mov.d	v1[1], v0[0]
000000000035af2c	str	q1, [sp]
000000000035af30	movi	d8, #0000000000000000
000000000035af34	ldr	x21, [x23, #0x20]
000000000035af38	ldr	x8, [x21]
000000000035af3c	ldr	x9, [x8, #0x1f8]
000000000035af40	add	x8, sp, #0x10
000000000035af44	mov	x0, x21
000000000035af48	blr	x9
000000000035af4c	ldr	d0, [sp, #0x20]
000000000035af50	fadd	d0, d0, d8
000000000035af54	ldp	q2, q1, [sp]
000000000035af58	fadd.2d	v1, v2, v1
000000000035af5c	str	q1, [sp, #0x30]
000000000035af60	str	d0, [sp, #0x40]
000000000035af64	ldr	x8, [x21]
000000000035af68	ldr	x8, [x8, #0x200]
000000000035af6c	add	x1, sp, #0x30
000000000035af70	mov	x0, x21
000000000035af74	blr	x8
000000000035af78	ldr	x9, [x23, #0x8]
000000000035af7c	cbz	x9, 0x35af90
000000000035af80	mov	x8, x9
000000000035af84	ldr	x9, [x9]
000000000035af88	cbnz	x9, 0x35af80
000000000035af8c	b	0x35afa4
000000000035af90	ldr	x8, [x23, #0x10]
000000000035af94	ldr	x9, [x8]
000000000035af98	cmp	x9, x23
000000000035af9c	mov	x23, x8
000000000035afa0	b.ne	0x35af90
000000000035afa4	mov	x23, x8
000000000035afa8	cmp	x8, x22
000000000035afac	b.ne	0x35af34
000000000035afb0	mov	x0, x20
000000000035afb4	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
000000000035afb8	add	x0, x19, #0x2b8
000000000035afbc	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
000000000035afc0	add	x8, sp, #0x30
000000000035afc4	mov	x0, x20
000000000035afc8	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
000000000035afcc	add	x0, sp, #0x50
000000000035afd0	add	x1, sp, #0x30
000000000035afd4	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
000000000035afd8	ldr	x20, [x19, #0x8]
000000000035afdc	ldr	x0, [x19, #0x2b0]
000000000035afe0	add	x8, sp, #0x30
000000000035afe4	add	x1, sp, #0x50
000000000035afe8	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
000000000035afec	ldr	x8, [x20]
000000000035aff0	ldr	x8, [x8, #0x40]
000000000035aff4	add	x1, sp, #0x30
000000000035aff8	mov	x0, x20
000000000035affc	blr	x8
000000000035b000	ldp	x29, x30, [sp, #0xb0]
000000000035b004	ldp	x20, x19, [sp, #0xa0]
000000000035b008	ldp	x22, x21, [sp, #0x90]
000000000035b00c	ldp	x24, x23, [sp, #0x80]
000000000035b010	ldp	d9, d8, [sp, #0x70]
000000000035b014	add	sp, sp, #0xc0
000000000035b018	ret
```

### `Page::MakeCDOrbital(CDXOrbitalType, int)`

- **符号原名**：`__ZN4Page13MakeCDOrbitalE14CDXOrbitalTypei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：159 行

```asm
00000000003618b4	stp	x24, x23, [sp, #-0x40]!
00000000003618b8	stp	x22, x21, [sp, #0x10]
00000000003618bc	stp	x20, x19, [sp, #0x20]
00000000003618c0	stp	x29, x30, [sp, #0x30]
00000000003618c4	add	x29, sp, #0x30
00000000003618c8	mov	x19, x2
00000000003618cc	mov	x22, x1
00000000003618d0	mov	x21, x0
00000000003618d4	cmp	w1, #0x102
00000000003618d8	b.gt	0x361900
00000000003618dc	sub	w8, w22, #0x2
00000000003618e0	cmp	w8, #0x5
00000000003618e4	b.hi	0x36196c
00000000003618e8	adrp	x9, 566 ; 0x597000
00000000003618ec	add	x9, x9, #0x9ad
00000000003618f0	adr	x10, #52
00000000003618f4	ldrb	w11, [x9, x8]
00000000003618f8	add	x10, x10, x11, lsl #2
00000000003618fc	br	x10
0000000000361900	sub	w8, w22, #0x202
0000000000361904	cmp	w8, #0x5
0000000000361908	b.hi	0x361998
000000000036190c	adrp	x9, 566 ; 0x597000
0000000000361910	add	x9, x9, #0x9b3
0000000000361914	adr	x10, #16
0000000000361918	ldrb	w11, [x9, x8]
000000000036191c	add	x10, x10, x11, lsl #2
0000000000361920	br	x10
0000000000361924	mov	w0, #0x1a8
0000000000361928	bl	0x5759bc ; symbol stub for: __Znwm
000000000036192c	mov	x20, x0
0000000000361930	mov	x1, x21
0000000000361934	bl	__ZN9CDGraphicC2EPK4Page
0000000000361938	str	w22, [x20, #0x1a4]
000000000036193c	adrp	x8, 833 ; 0x6a2000
0000000000361940	add	x8, x8, #0x4c8
0000000000361944	b	0x3619c0
0000000000361948	mov	w0, #0x1a8
000000000036194c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361950	mov	x20, x0
0000000000361954	mov	x1, x21
0000000000361958	bl	__ZN9CDGraphicC2EPK4Page
000000000036195c	str	w22, [x20, #0x1a4]
0000000000361960	adrp	x8, 833 ; 0x6a2000
0000000000361964	add	x8, x8, #0xaa8
0000000000361968	b	0x3619c0
000000000036196c	cmp	w22, #0x102
0000000000361970	b.ne	0x361aac
0000000000361974	mov	w0, #0x1a8
0000000000361978	bl	0x5759bc ; symbol stub for: __Znwm
000000000036197c	mov	x20, x0
0000000000361980	mov	x1, x21
0000000000361984	bl	__ZN9CDGraphicC2EPK4Page
0000000000361988	str	w22, [x20, #0x1a4]
000000000036198c	adrp	x8, 832 ; 0x6a1000
0000000000361990	add	x8, x8, #0x908
0000000000361994	b	0x3619c0
0000000000361998	cmp	w22, #0x103
000000000036199c	b.ne	0x361aac
00000000003619a0	mov	w0, #0x1a8
00000000003619a4	bl	0x5759bc ; symbol stub for: __Znwm
00000000003619a8	mov	x20, x0
00000000003619ac	mov	x1, x21
00000000003619b0	bl	__ZN9CDGraphicC2EPK4Page
00000000003619b4	str	w22, [x20, #0x1a4]
00000000003619b8	adrp	x8, 832 ; 0x6a1000
00000000003619bc	add	x8, x8, #0xee8
00000000003619c0	add	x8, x8, #0x10
00000000003619c4	str	x8, [x20]
00000000003619c8	mov	x0, x21
00000000003619cc	ldr	x8, [x0, #0x90]!
00000000003619d0	ldur	x10, [x0, #-0x8]
00000000003619d4	cmp	x10, x8
00000000003619d8	b.hs	0x3619e8
00000000003619dc	str	x20, [x10], #0x8
00000000003619e0	str	x10, [x21, #0x88]
00000000003619e4	b	0x361a74
00000000003619e8	sub	x22, x0, #0x10
00000000003619ec	ldr	x9, [x22]
00000000003619f0	sub	x10, x10, x9
00000000003619f4	asr	x23, x10, #3
00000000003619f8	add	x10, x23, #0x1
00000000003619fc	lsr	x11, x10, #61
0000000000361a00	cbnz	x11, 0x361ae4
0000000000361a04	mov	x11, #0x7ffffffffffffff8
0000000000361a08	sub	x8, x8, x9
0000000000361a0c	asr	x9, x8, #2
0000000000361a10	cmp	x9, x10
0000000000361a14	csel	x9, x9, x10, hi
0000000000361a18	cmp	x8, x11
0000000000361a1c	mov	x8, #0x1fffffffffffffff
0000000000361a20	csel	x1, x9, x8, lo
0000000000361a24	cbz	x1, 0x361a30
0000000000361a28	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9CDGraphicEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000361a2c	b	0x361a34
0000000000361a30	mov	x0, #0x0
0000000000361a34	add	x9, x0, x23, lsl #3
0000000000361a38	add	x8, x0, x1, lsl #3
0000000000361a3c	mov	x10, x9
0000000000361a40	str	x20, [x10], #0x8
0000000000361a44	ldp	x11, x0, [x21, #0x80]
0000000000361a48	cmp	x0, x11
0000000000361a4c	b.eq	0x361a64
0000000000361a50	ldr	x12, [x0, #-0x8]!
0000000000361a54	str	x12, [x9, #-0x8]!
0000000000361a58	cmp	x0, x11
0000000000361a5c	b.ne	0x361a50
0000000000361a60	ldr	x0, [x22]
0000000000361a64	stp	x9, x10, [x21, #0x80]
0000000000361a68	str	x8, [x21, #0x90]
0000000000361a6c	cbz	x0, 0x361a74
0000000000361a70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000361a74	mov	x0, x21
0000000000361a78	mov	x1, x20
0000000000361a7c	mov	x2, x19
0000000000361a80	bl	__ZN4Page9AddObjectEP8CDObjecti
0000000000361a84	ldr	x8, [x20]
0000000000361a88	ldr	x8, [x8, #0x348]
0000000000361a8c	mov	x0, x20
0000000000361a90	blr	x8
0000000000361a94	mov	x0, x20
0000000000361a98	ldp	x29, x30, [sp, #0x30]
0000000000361a9c	ldp	x20, x19, [sp, #0x20]
0000000000361aa0	ldp	x22, x21, [sp, #0x10]
0000000000361aa4	ldp	x24, x23, [sp], #0x40
0000000000361aa8	ret
0000000000361aac	and	w8, w22, #0xfffffdff
0000000000361ab0	cmp	w8, #0x8
0000000000361ab4	b.ne	0x361adc
0000000000361ab8	mov	w0, #0x1a8
0000000000361abc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361ac0	mov	x20, x0
0000000000361ac4	mov	x1, x21
0000000000361ac8	bl	__ZN9CDGraphicC2EPK4Page
0000000000361acc	str	w22, [x20, #0x1a4]
0000000000361ad0	adrp	x8, 834 ; 0x6a3000
0000000000361ad4	add	x8, x8, #0x88
0000000000361ad8	b	0x3619c0
0000000000361adc	mov	x20, #0x0
0000000000361ae0	b	0x361a94
0000000000361ae4	mov	x0, x22
0000000000361ae8	bl	__ZNKSt3__16vectorIP9CDGraphicNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000361aec	brk	#0x1
0000000000361af0	b	0x361b00
0000000000361af4	b	0x361b00
0000000000361af8	b	0x361b00
0000000000361afc	b	0x361b00
0000000000361b00	mov	x19, x0
0000000000361b04	mov	x0, x20
0000000000361b08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000361b0c	b	0x361b28
0000000000361b10	b	0x361b14
0000000000361b14	mov	x19, x0
0000000000361b18	ldr	x8, [x20]
0000000000361b1c	ldr	x8, [x8, #0x8]
0000000000361b20	mov	x0, x20
0000000000361b24	blr	x8
0000000000361b28	mov	x0, x19
0000000000361b2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::FindCDAtom(cs::PointTemplate3D<double> const&, CDAtom const*) const`

- **符号原名**：`__ZNK4Page10FindCDAtomERKN2cs15PointTemplate3DIdEEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
000000000035ffc4	stp	x26, x25, [sp, #-0x50]!
000000000035ffc8	stp	x24, x23, [sp, #0x10]
000000000035ffcc	stp	x22, x21, [sp, #0x20]
000000000035ffd0	stp	x20, x19, [sp, #0x30]
000000000035ffd4	stp	x29, x30, [sp, #0x40]
000000000035ffd8	add	x29, sp, #0x40
000000000035ffdc	add	x25, x0, #0xd0
000000000035ffe0	ldr	x8, [x0, #0xc8]
000000000035ffe4	cmp	x25, x8
000000000035ffe8	b.eq	0x360204
000000000035ffec	mov	x19, x2
000000000035fff0	mov	x20, x1
000000000035fff4	mov	x21, x0
000000000035fff8	adrp	x22, 820 ; 0x693000
000000000035fffc	add	x22, x22, #0x818
0000000000360000	adrp	x23, 821 ; 0x695000
0000000000360004	add	x23, x23, #0xa68
0000000000360008	mov	x26, x25
000000000036000c	ldr	x9, [x26]
0000000000360010	mov	x10, x26
0000000000360014	cbz	x9, 0x360028
0000000000360018	mov	x8, x9
000000000036001c	ldr	x9, [x9, #0x8]
0000000000360020	cbnz	x9, 0x360018
0000000000360024	b	0x36003c
0000000000360028	ldr	x8, [x10, #0x10]
000000000036002c	ldr	x9, [x8]
0000000000360030	cmp	x9, x10
0000000000360034	mov	x10, x8
0000000000360038	b.eq	0x360028
000000000036003c	ldr	x0, [x8, #0x20]
0000000000360040	cbz	x0, 0x3600c0
0000000000360044	mov	x1, x22
0000000000360048	mov	x2, x23
000000000036004c	mov	x3, #0x0
0000000000360050	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000360054	cbz	x0, 0x3600c0
0000000000360058	mov	x24, x0
000000000036005c	ldrb	w8, [x0, #0x3c]
0000000000360060	cmp	w8, #0x0
0000000000360064	ccmp	x0, x19, #0x4, ne
0000000000360068	b.eq	0x3600c0
000000000036006c	mov	x0, x24
0000000000360070	bl	__ZNK6CDAtom9IsLabeledEv
0000000000360074	cbz	w0, 0x3600c0
0000000000360078	ldr	w8, [x24, #0xf0]
000000000036007c	cmp	w8, #0x10
0000000000360080	b.ne	0x360094
0000000000360084	ldr	w8, [x24, #0x138]
0000000000360088	cmp	w8, #0x4
000000000036008c	ccmp	w8, #0x3, #0x4, ls
0000000000360090	b.ne	0x3600c0
0000000000360094	ldr	x8, [x24]
0000000000360098	ldr	x8, [x8, #0xc0]
000000000036009c	mov	x0, x24
00000000003600a0	blr	x8
00000000003600a4	cbz	w0, 0x3600c0
00000000003600a8	ldr	x8, [x24]
00000000003600ac	ldr	x8, [x8, #0x280]
00000000003600b0	mov	x0, x24
00000000003600b4	mov	x1, x20
00000000003600b8	blr	x8
00000000003600bc	tbnz	w0, #0x0, 0x360208
00000000003600c0	ldr	x9, [x26]
00000000003600c4	cbz	x9, 0x3600d8
00000000003600c8	mov	x8, x9
00000000003600cc	ldr	x9, [x9, #0x8]
00000000003600d0	cbnz	x9, 0x3600c8
00000000003600d4	b	0x3600ec
00000000003600d8	ldr	x8, [x26, #0x10]
00000000003600dc	ldr	x9, [x8]
00000000003600e0	cmp	x9, x26
00000000003600e4	mov	x26, x8
00000000003600e8	b.eq	0x3600d8
00000000003600ec	ldr	x9, [x21, #0xc8]
00000000003600f0	mov	x26, x8
00000000003600f4	cmp	x8, x9
00000000003600f8	b.ne	0x36000c
00000000003600fc	cmp	x25, x8
0000000000360100	b.eq	0x360204
0000000000360104	adrp	x22, 819 ; 0x693000
0000000000360108	add	x22, x22, #0x818
000000000036010c	adrp	x23, 821 ; 0x695000
0000000000360110	add	x23, x23, #0xa68
0000000000360114	ldr	x9, [x25]
0000000000360118	mov	x10, x25
000000000036011c	cbz	x9, 0x360130
0000000000360120	mov	x8, x9
0000000000360124	ldr	x9, [x9, #0x8]
0000000000360128	cbnz	x9, 0x360120
000000000036012c	b	0x360144
0000000000360130	ldr	x8, [x10, #0x10]
0000000000360134	ldr	x9, [x8]
0000000000360138	cmp	x9, x10
000000000036013c	mov	x10, x8
0000000000360140	b.eq	0x360130
0000000000360144	ldr	x0, [x8, #0x20]
0000000000360148	cbz	x0, 0x3601c8
000000000036014c	mov	x1, x22
0000000000360150	mov	x2, x23
0000000000360154	mov	x3, #0x0
0000000000360158	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000036015c	cbz	x0, 0x3601c8
0000000000360160	mov	x24, x0
0000000000360164	ldrb	w8, [x0, #0x3c]
0000000000360168	cmp	w8, #0x0
000000000036016c	ccmp	x0, x19, #0x4, ne
0000000000360170	b.eq	0x3601c8
0000000000360174	mov	x0, x24
0000000000360178	bl	__ZNK6CDAtom9IsLabeledEv
000000000036017c	tbnz	w0, #0x0, 0x3601c8
0000000000360180	ldr	w8, [x24, #0xf0]
0000000000360184	cmp	w8, #0x10
0000000000360188	b.ne	0x36019c
000000000036018c	ldr	w8, [x24, #0x138]
0000000000360190	cmp	w8, #0x4
0000000000360194	ccmp	w8, #0x3, #0x4, ls
0000000000360198	b.ne	0x3601c8
000000000036019c	ldr	x8, [x24]
00000000003601a0	ldr	x8, [x8, #0xc0]
00000000003601a4	mov	x0, x24
00000000003601a8	blr	x8
00000000003601ac	cbz	w0, 0x3601c8
00000000003601b0	ldr	x8, [x24]
00000000003601b4	ldr	x8, [x8, #0x280]
00000000003601b8	mov	x0, x24
00000000003601bc	mov	x1, x20
00000000003601c0	blr	x8
00000000003601c4	tbnz	w0, #0x0, 0x360208
00000000003601c8	ldr	x9, [x25]
00000000003601cc	cbz	x9, 0x3601e0
00000000003601d0	mov	x8, x9
00000000003601d4	ldr	x9, [x9, #0x8]
00000000003601d8	cbnz	x9, 0x3601d0
00000000003601dc	b	0x3601f4
00000000003601e0	ldr	x8, [x25, #0x10]
00000000003601e4	ldr	x9, [x8]
00000000003601e8	cmp	x9, x25
00000000003601ec	mov	x25, x8
00000000003601f0	b.eq	0x3601e0
00000000003601f4	ldr	x9, [x21, #0xc8]
00000000003601f8	mov	x25, x8
00000000003601fc	cmp	x8, x9
0000000000360200	b.ne	0x360114
0000000000360204	mov	x24, #0x0
0000000000360208	mov	x0, x24
000000000036020c	ldp	x29, x30, [sp, #0x40]
0000000000360210	ldp	x20, x19, [sp, #0x30]
0000000000360214	ldp	x22, x21, [sp, #0x20]
0000000000360218	ldp	x24, x23, [sp, #0x10]
000000000036021c	ldp	x26, x25, [sp], #0x50
0000000000360220	ret
```

### `Page::MakeAltGroup(CDAltGroup const*, int)`

- **符号原名**：`__ZN4Page12MakeAltGroupEPK10CDAltGroupi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：145 行

```asm
00000000002510b0	sub	sp, sp, #0x50
00000000002510b4	stp	x24, x23, [sp, #0x10]
00000000002510b8	stp	x22, x21, [sp, #0x20]
00000000002510bc	stp	x20, x19, [sp, #0x30]
00000000002510c0	stp	x29, x30, [sp, #0x40]
00000000002510c4	add	x29, sp, #0x40
00000000002510c8	mov	x19, x2
00000000002510cc	mov	x22, x1
00000000002510d0	mov	x20, x0
00000000002510d4	ldp	x23, x8, [x0, #0x138]
00000000002510d8	cmp	x23, x8
00000000002510dc	b.eq	0x2510f8
00000000002510e0	ldr	x9, [x23]
00000000002510e4	cbz	x9, 0x2510f8
00000000002510e8	add	x23, x23, #0x8
00000000002510ec	cmp	x23, x8
00000000002510f0	b.ne	0x2510e0
00000000002510f4	mov	x23, x8
00000000002510f8	cbz	x22, 0x251138
00000000002510fc	mov	w0, #0x250
0000000000251100	bl	0x5759bc ; symbol stub for: __Znwm
0000000000251104	mov	x21, x0
0000000000251108	mov	x1, x20
000000000025110c	mov	x2, x22
0000000000251110	mov	w3, #0x1
0000000000251114	bl	__ZN6CDTextC2EP4PagePKS_b
0000000000251118	adrp	x8, 1092 ; 0x695000
000000000025111c	add	x8, x8, #0xf10
0000000000251120	str	x8, [x21]
0000000000251124	ldp	q0, q1, [x22, #0x210]
0000000000251128	stp	q0, q1, [x21, #0x210]
000000000025112c	ldp	q0, q1, [x22, #0x230]
0000000000251130	stp	q0, q1, [x21, #0x230]
0000000000251134	b	0x2511c8
0000000000251138	mov	w0, #0x250
000000000025113c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000251140	mov	x21, x0
0000000000251144	mov	x1, x20
0000000000251148	mov	x2, #0x0
000000000025114c	mov	w3, #0x1
0000000000251150	bl	__ZN6CDTextC2EP4PagePKS_b
0000000000251154	adrp	x8, 1092 ; 0x695000
0000000000251158	add	x8, x8, #0xf10
000000000025115c	str	x8, [x21]
0000000000251160	movi.2d	v0, #0000000000000000
0000000000251164	stp	q0, q0, [x21, #0x210]
0000000000251168	stp	q0, q0, [x21, #0x230]
000000000025116c	ldr	x22, [x21, #0x108]
0000000000251170	strh	wzr, [x22]
0000000000251174	mov	x0, x20
0000000000251178	mov	w1, #0x81a
000000000025117c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000251180	bl	__ZNK9CDVariant5AsIntEv
0000000000251184	strh	w0, [x22, #0x2]
0000000000251188	mov	x0, x20
000000000025118c	mov	w1, #0x81e
0000000000251190	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000251194	bl	__ZNK9CDVariant5AsIntEv
0000000000251198	orr	w8, w0, #0x60
000000000025119c	strb	w8, [x22, #0x10]
00000000002511a0	mov	x0, x20
00000000002511a4	mov	w1, #0x81c
00000000002511a8	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000002511ac	bl	__ZNK9CDVariant8AsDoubleEv
00000000002511b0	str	d0, [x22, #0x8]
00000000002511b4	ldr	x0, [x20, #0x8]
00000000002511b8	mov	x8, sp
00000000002511bc	bl	__ZNK12DocumentBase18GetForegroundColorEv
00000000002511c0	ldr	q0, [sp]
00000000002511c4	stur	q0, [x22, #0x14]
00000000002511c8	ldr	x10, [x20, #0x140]
00000000002511cc	cmp	x23, x10
00000000002511d0	b.eq	0x2511dc
00000000002511d4	str	x21, [x23]
00000000002511d8	b	0x251284
00000000002511dc	ldr	x8, [x20, #0x148]
00000000002511e0	cmp	x23, x8
00000000002511e4	b.hs	0x2511f4
00000000002511e8	str	x21, [x23], #0x8
00000000002511ec	str	x23, [x20, #0x140]
00000000002511f0	b	0x251284
00000000002511f4	add	x22, x20, #0x138
00000000002511f8	ldr	x9, [x22]
00000000002511fc	sub	x10, x10, x9
0000000000251200	asr	x23, x10, #3
0000000000251204	add	x10, x23, #0x1
0000000000251208	lsr	x11, x10, #61
000000000025120c	cbnz	x11, 0x2512b0
0000000000251210	mov	x11, #0x7ffffffffffffff8
0000000000251214	sub	x8, x8, x9
0000000000251218	asr	x9, x8, #2
000000000025121c	cmp	x9, x10
0000000000251220	csel	x9, x9, x10, hi
0000000000251224	cmp	x8, x11
0000000000251228	mov	x8, #0x1fffffffffffffff
000000000025122c	csel	x1, x9, x8, lo
0000000000251230	cbz	x1, 0x251240
0000000000251234	add	x0, x20, #0x148
0000000000251238	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDTextEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000025123c	b	0x251244
0000000000251240	mov	x0, #0x0
0000000000251244	add	x9, x0, x23, lsl #3
0000000000251248	add	x8, x0, x1, lsl #3
000000000025124c	mov	x10, x9
0000000000251250	str	x21, [x10], #0x8
0000000000251254	ldp	x11, x0, [x20, #0x138]
0000000000251258	cmp	x0, x11
000000000025125c	b.eq	0x251274
0000000000251260	ldr	x12, [x0, #-0x8]!
0000000000251264	str	x12, [x9, #-0x8]!
0000000000251268	cmp	x0, x11
000000000025126c	b.ne	0x251260
0000000000251270	ldr	x0, [x22]
0000000000251274	stp	x9, x10, [x20, #0x138]
0000000000251278	str	x8, [x20, #0x148]
000000000025127c	cbz	x0, 0x251284
0000000000251280	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000251284	mov	x0, x20
0000000000251288	mov	x1, x21
000000000025128c	mov	x2, x19
0000000000251290	bl	__ZN4Page9AddObjectEP8CDObjecti
0000000000251294	mov	x0, x21
0000000000251298	ldp	x29, x30, [sp, #0x40]
000000000025129c	ldp	x20, x19, [sp, #0x30]
00000000002512a0	ldp	x22, x21, [sp, #0x20]
00000000002512a4	ldp	x24, x23, [sp, #0x10]
00000000002512a8	add	sp, sp, #0x50
00000000002512ac	ret
00000000002512b0	mov	x0, x22
00000000002512b4	bl	__ZNKSt3__16vectorIP6CDTextNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000002512b8	brk	#0x1
00000000002512bc	b	0x2512dc
00000000002512c0	b	0x2512dc
00000000002512c4	b	0x2512c8
00000000002512c8	mov	x19, x0
00000000002512cc	mov	x0, x21
00000000002512d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002512d4	b	0x2512e0
00000000002512d8	b	0x2512dc
00000000002512dc	mov	x19, x0
00000000002512e0	mov	x0, x19
00000000002512e4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000002512e8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002512ec	mov	x21, #0x0
00000000002512f0	b	0x251294
```

### `Page::FindCDAtomByIgnoringDrawState(cs::PointTemplate3D<double> const&, CDAtom const*) const`

- **符号原名**：`__ZNK4Page29FindCDAtomByIgnoringDrawStateERKN2cs15PointTemplate3DIdEEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：142 行

```asm
0000000000360224	stp	x26, x25, [sp, #-0x50]!
0000000000360228	stp	x24, x23, [sp, #0x10]
000000000036022c	stp	x22, x21, [sp, #0x20]
0000000000360230	stp	x20, x19, [sp, #0x30]
0000000000360234	stp	x29, x30, [sp, #0x40]
0000000000360238	add	x29, sp, #0x40
000000000036023c	add	x25, x0, #0xd0
0000000000360240	ldr	x8, [x0, #0xc8]
0000000000360244	cmp	x25, x8
0000000000360248	b.eq	0x36043c
000000000036024c	mov	x19, x2
0000000000360250	mov	x20, x1
0000000000360254	mov	x21, x0
0000000000360258	adrp	x22, 819 ; 0x693000
000000000036025c	add	x22, x22, #0x818
0000000000360260	adrp	x23, 821 ; 0x695000
0000000000360264	add	x23, x23, #0xa68
0000000000360268	mov	x26, x25
000000000036026c	ldr	x9, [x26]
0000000000360270	mov	x10, x26
0000000000360274	cbz	x9, 0x360288
0000000000360278	mov	x8, x9
000000000036027c	ldr	x9, [x9, #0x8]
0000000000360280	cbnz	x9, 0x360278
0000000000360284	b	0x36029c
0000000000360288	ldr	x8, [x10, #0x10]
000000000036028c	ldr	x9, [x8]
0000000000360290	cmp	x9, x10
0000000000360294	mov	x10, x8
0000000000360298	b.eq	0x360288
000000000036029c	ldr	x0, [x8, #0x20]
00000000003602a0	cbz	x0, 0x36030c
00000000003602a4	mov	x1, x22
00000000003602a8	mov	x2, x23
00000000003602ac	mov	x3, #0x0
00000000003602b0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003602b4	cbz	x0, 0x36030c
00000000003602b8	mov	x24, x0
00000000003602bc	ldrb	w8, [x0, #0x3c]
00000000003602c0	cmp	w8, #0x0
00000000003602c4	ccmp	x0, x19, #0x4, ne
00000000003602c8	b.eq	0x36030c
00000000003602cc	mov	x0, x24
00000000003602d0	bl	__ZNK6CDAtom9IsLabeledEv
00000000003602d4	cbz	w0, 0x36030c
00000000003602d8	ldr	w8, [x24, #0xf0]
00000000003602dc	cmp	w8, #0x10
00000000003602e0	b.ne	0x3602f4
00000000003602e4	ldr	w8, [x24, #0x138]
00000000003602e8	cmp	w8, #0x4
00000000003602ec	ccmp	w8, #0x3, #0x4, ls
00000000003602f0	b.ne	0x36030c
00000000003602f4	ldr	x8, [x24]
00000000003602f8	ldr	x8, [x8, #0x280]
00000000003602fc	mov	x0, x24
0000000000360300	mov	x1, x20
0000000000360304	blr	x8
0000000000360308	tbnz	w0, #0x0, 0x360440
000000000036030c	ldr	x9, [x26]
0000000000360310	cbz	x9, 0x360324
0000000000360314	mov	x8, x9
0000000000360318	ldr	x9, [x9, #0x8]
000000000036031c	cbnz	x9, 0x360314
0000000000360320	b	0x360338
0000000000360324	ldr	x8, [x26, #0x10]
0000000000360328	ldr	x9, [x8]
000000000036032c	cmp	x9, x26
0000000000360330	mov	x26, x8
0000000000360334	b.eq	0x360324
0000000000360338	ldr	x9, [x21, #0xc8]
000000000036033c	mov	x26, x8
0000000000360340	cmp	x8, x9
0000000000360344	b.ne	0x36026c
0000000000360348	cmp	x25, x8
000000000036034c	b.eq	0x36043c
0000000000360350	adrp	x22, 819 ; 0x693000
0000000000360354	add	x22, x22, #0x818
0000000000360358	adrp	x23, 821 ; 0x695000
000000000036035c	add	x23, x23, #0xa68
0000000000360360	ldr	x9, [x25]
0000000000360364	mov	x10, x25
0000000000360368	cbz	x9, 0x36037c
000000000036036c	mov	x8, x9
0000000000360370	ldr	x9, [x9, #0x8]
0000000000360374	cbnz	x9, 0x36036c
0000000000360378	b	0x360390
000000000036037c	ldr	x8, [x10, #0x10]
0000000000360380	ldr	x9, [x8]
0000000000360384	cmp	x9, x10
0000000000360388	mov	x10, x8
000000000036038c	b.eq	0x36037c
0000000000360390	ldr	x0, [x8, #0x20]
0000000000360394	cbz	x0, 0x360400
0000000000360398	mov	x1, x22
000000000036039c	mov	x2, x23
00000000003603a0	mov	x3, #0x0
00000000003603a4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003603a8	cbz	x0, 0x360400
00000000003603ac	mov	x24, x0
00000000003603b0	ldrb	w8, [x0, #0x3c]
00000000003603b4	cmp	w8, #0x0
00000000003603b8	ccmp	x0, x19, #0x4, ne
00000000003603bc	b.eq	0x360400
00000000003603c0	mov	x0, x24
00000000003603c4	bl	__ZNK6CDAtom9IsLabeledEv
00000000003603c8	tbnz	w0, #0x0, 0x360400
00000000003603cc	ldr	w8, [x24, #0xf0]
00000000003603d0	cmp	w8, #0x10
00000000003603d4	b.ne	0x3603e8
00000000003603d8	ldr	w8, [x24, #0x138]
00000000003603dc	cmp	w8, #0x4
00000000003603e0	ccmp	w8, #0x3, #0x4, ls
00000000003603e4	b.ne	0x360400
00000000003603e8	ldr	x8, [x24]
00000000003603ec	ldr	x8, [x8, #0x280]
00000000003603f0	mov	x0, x24
00000000003603f4	mov	x1, x20
00000000003603f8	blr	x8
00000000003603fc	tbnz	w0, #0x0, 0x360440
0000000000360400	ldr	x9, [x25]
0000000000360404	cbz	x9, 0x360418
0000000000360408	mov	x8, x9
000000000036040c	ldr	x9, [x9, #0x8]
0000000000360410	cbnz	x9, 0x360408
0000000000360414	b	0x36042c
0000000000360418	ldr	x8, [x25, #0x10]
000000000036041c	ldr	x9, [x8]
0000000000360420	cmp	x9, x25
0000000000360424	mov	x25, x8
0000000000360428	b.eq	0x360418
000000000036042c	ldr	x9, [x21, #0xc8]
0000000000360430	mov	x25, x8
0000000000360434	cmp	x8, x9
0000000000360438	b.ne	0x360360
000000000036043c	mov	x24, #0x0
0000000000360440	mov	x0, x24
0000000000360444	ldp	x29, x30, [sp, #0x40]
0000000000360448	ldp	x20, x19, [sp, #0x30]
000000000036044c	ldp	x22, x21, [sp, #0x20]
0000000000360450	ldp	x24, x23, [sp, #0x10]
0000000000360454	ldp	x26, x25, [sp], #0x50
0000000000360458	ret
```

### `Page::PasteClipBoard(PastePreference, cs::PointTemplate3D<double> const*)`

- **符号原名**：`__ZN4Page14PasteClipBoardE15PastePreferencePKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：142 行

```asm
00000000004b1180	sub	sp, sp, #0xb0
00000000004b1184	stp	x24, x23, [sp, #0x70]
00000000004b1188	stp	x22, x21, [sp, #0x80]
00000000004b118c	stp	x20, x19, [sp, #0x90]
00000000004b1190	stp	x29, x30, [sp, #0xa0]
00000000004b1194	add	x29, sp, #0xa0
00000000004b1198	mov	x20, x2
00000000004b119c	mov	x22, x1
00000000004b11a0	mov	x19, x0
00000000004b11a4	sub	x0, x29, #0x48
00000000004b11a8	mov	w1, #0x1
00000000004b11ac	bl	__ZN16WatchCursorTimerC1El
00000000004b11b0	ldr	x0, [x19, #0x8]
00000000004b11b4	bl	__ZN12DocumentBase8SaveUndoEv
00000000004b11b8	ldr	x0, [x19, #0x8]
00000000004b11bc	bl	__ZN12DocumentBase14NothingLassoedEv
00000000004b11c0	ldr	x0, [x19, #0x8]
00000000004b11c4	mov	w1, #0x0
00000000004b11c8	bl	__ZN12DocumentBase10EndEditingEb
00000000004b11cc	ldr	x0, [x19, #0x8]
00000000004b11d0	ldr	x8, [x0]
00000000004b11d4	ldr	x8, [x8, #0xa8]
00000000004b11d8	mov	w1, #0xd4
00000000004b11dc	blr	x8
00000000004b11e0	ldr	x0, [x19, #0x8]
00000000004b11e4	bl	__ZN12DocumentBase15ClearNewObjectsEv
00000000004b11e8	adrp	x24, 603 ; 0x70c000
00000000004b11ec	add	x24, x24, #0x768
00000000004b11f0	ldrh	w8, [x24]
00000000004b11f4	add	w8, w8, #0x1
00000000004b11f8	strh	w8, [x24]
00000000004b11fc	add	x0, sp, #0x28
00000000004b1200	bl	__ZN26CdPasteScrapFormatsDesktopC1Ev
00000000004b1204	add	x0, sp, #0x28
00000000004b1208	mov	x1, x19
00000000004b120c	mov	x2, x22
00000000004b1210	bl	__ZN15CdScrapDataList18PasteFromClipboardEP4Page15PastePreference
00000000004b1214	tbz	w0, #0x0, 0x4b1220
00000000004b1218	mov	w21, #0x1
00000000004b121c	b	0x4b125c
00000000004b1220	add	x0, sp, #0x28
00000000004b1224	bl	__ZN26CdPasteScrapFormatsDesktop19GetPictureScrapDataEv
00000000004b1228	mov	x23, x0
00000000004b122c	cbz	x0, 0x4b1258
00000000004b1230	movi	d0, #0000000000000000
00000000004b1234	mov	x0, x23
00000000004b1238	mov	x1, x19
00000000004b123c	mov	x2, x22
00000000004b1240	mov	w3, #0x1
00000000004b1244	bl	__ZN18CdPictureScrapData10PasteImageEP4Page15PastePreferencebd
00000000004b1248	mov	x21, x0
00000000004b124c	mov	x0, x23
00000000004b1250	bl	__ZN11CwReference7ReleaseEv
00000000004b1254	b	0x4b125c
00000000004b1258	mov	w21, #0x0
00000000004b125c	add	x0, sp, #0x28
00000000004b1260	bl	__ZN15CdScrapDataListD2Ev
00000000004b1264	ldrh	w8, [x24]
00000000004b1268	sub	w8, w8, #0x1
00000000004b126c	strh	w8, [x24]
00000000004b1270	cbz	w21, 0x4b1328
00000000004b1274	cbz	x20, 0x4b12f4
00000000004b1278	mov	x8, #0x3ff0000000000000
00000000004b127c	stp	x8, xzr, [sp, #0x28]
00000000004b1280	stp	xzr, x8, [sp, #0x38]
00000000004b1284	ldr	x8, [x19, #0x8]
00000000004b1288	add	x0, x8, #0x200
00000000004b128c	mov	x8, sp
00000000004b1290	mov	w1, #0x0
00000000004b1294	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000004b1298	mov	x1, sp
00000000004b129c	mov	x0, x19
00000000004b12a0	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000004b12a4	ldr	x8, [x19, #0x8]
00000000004b12a8	add	x0, x8, #0x200
00000000004b12ac	mov	x8, sp
00000000004b12b0	mov	w1, #0x0
00000000004b12b4	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000004b12b8	ldp	q0, q1, [sp]
00000000004b12bc	fadd.2d	v0, v0, v1
00000000004b12c0	fmov.2d	v1, #0.50000000
00000000004b12c4	fmul.2d	v0, v0, v1
00000000004b12c8	ext.16b	v0, v0, v0, #0x8
00000000004b12cc	ldr	q1, [x20]
00000000004b12d0	fsub.2d	v0, v1, v0
00000000004b12d4	movi.2d	v1, #0000000000000000
00000000004b12d8	fadd.2d	v0, v0, v1
00000000004b12dc	stur	q0, [sp, #0x48]
00000000004b12e0	ldr	x8, [x19, #0x8]
00000000004b12e4	add	x1, x8, #0x200
00000000004b12e8	add	x0, sp, #0x28
00000000004b12ec	mov	w2, #0x1
00000000004b12f0	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000004b12f4	ldr	x0, [x19, #0x8]
00000000004b12f8	bl	__ZN12DocumentBase15LassoNewObjectsEv
00000000004b12fc	ldr	x8, [x19, #0x8]
00000000004b1300	add	x0, x8, #0x200
00000000004b1304	add	x8, sp, #0x28
00000000004b1308	mov	w1, #0x0
00000000004b130c	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000004b1310	add	x1, sp, #0x28
00000000004b1314	mov	x0, x19
00000000004b1318	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
00000000004b131c	ldr	x0, [x19, #0x8]
00000000004b1320	bl	__ZN12DocumentBase13EndRecordUndoEv
00000000004b1324	b	0x4b1348
00000000004b1328	cmp	w22, #0x4
00000000004b132c	b.ne	0x4b1340
00000000004b1330	mov	w0, #0x0
00000000004b1334	mov	w1, #-0x66
00000000004b1338	mov	x2, #0x0
00000000004b133c	bl	__Z8ErrCheckssPK12DocumentBase
00000000004b1340	ldr	x0, [x19, #0x8]
00000000004b1344	bl	__ZN12DocumentBase15CancelSavedUndoEv
00000000004b1348	sub	x0, x29, #0x48
00000000004b134c	bl	__ZN16WatchCursorTimerD1Ev
00000000004b1350	mov	x0, x21
00000000004b1354	ldp	x29, x30, [sp, #0xa0]
00000000004b1358	ldp	x20, x19, [sp, #0x90]
00000000004b135c	ldp	x22, x21, [sp, #0x80]
00000000004b1360	ldp	x24, x23, [sp, #0x70]
00000000004b1364	add	sp, sp, #0xb0
00000000004b1368	ret
00000000004b136c	b	0x4b13a4
00000000004b1370	b	0x4b13a4
00000000004b1374	b	0x4b13a4
00000000004b1378	b	0x4b13a4
00000000004b137c	b	0x4b1388
00000000004b1380	mov	x19, x0
00000000004b1384	b	0x4b1394
00000000004b1388	mov	x19, x0
00000000004b138c	add	x0, sp, #0x28
00000000004b1390	bl	__ZN15CdScrapDataListD2Ev
00000000004b1394	ldrh	w8, [x24]
00000000004b1398	sub	w8, w8, #0x1
00000000004b139c	strh	w8, [x24]
00000000004b13a0	b	0x4b13a8
00000000004b13a4	mov	x19, x0
00000000004b13a8	sub	x0, x29, #0x48
00000000004b13ac	bl	__ZN16WatchCursorTimerD1Ev
00000000004b13b0	mov	x0, x19
00000000004b13b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::RemoveObject(CDObject*)`

- **符号原名**：`__ZN4Page12RemoveObjectEP8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：136 行

```asm
000000000035e65c	sub	sp, sp, #0x50
000000000035e660	stp	x24, x23, [sp, #0x10]
000000000035e664	stp	x22, x21, [sp, #0x20]
000000000035e668	stp	x20, x19, [sp, #0x30]
000000000035e66c	stp	x29, x30, [sp, #0x40]
000000000035e670	add	x29, sp, #0x40
000000000035e674	mov	x20, x1
000000000035e678	mov	x19, x0
000000000035e67c	mov	w8, #0x1648
000000000035e680	add	x22, x0, x8
000000000035e684	str	x1, [sp, #0x8]
000000000035e688	ldr	x8, [x0, #0x1640]
000000000035e68c	cmp	x8, x1
000000000035e690	b.ne	0x35e6a8
000000000035e694	mov	x8, #0x7fefffffffffffff
000000000035e698	dup.2d	v0, x8
000000000035e69c	str	q0, [x22]
000000000035e6a0	str	xzr, [x19, #0x1658]
000000000035e6a4	str	xzr, [x19, #0x1640]
000000000035e6a8	ldr	x8, [x20, #0x30]
000000000035e6ac	cbz	x8, 0x35e6c4
000000000035e6b0	ldr	x8, [x20]
000000000035e6b4	ldr	x8, [x8, #0x48]
000000000035e6b8	mov	x0, x20
000000000035e6bc	mov	x1, #0x0
000000000035e6c0	blr	x8
000000000035e6c4	ldr	x8, [x20]
000000000035e6c8	ldr	x8, [x8, #0x10]
000000000035e6cc	mov	x0, x20
000000000035e6d0	mov	w1, #0x0
000000000035e6d4	blr	x8
000000000035e6d8	ldr	x8, [x19, #0x8]
000000000035e6dc	add	x0, x8, #0x200
000000000035e6e0	mov	x1, x20
000000000035e6e4	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000035e6e8	add	x0, x19, #0xd98
000000000035e6ec	mov	x1, x20
000000000035e6f0	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
000000000035e6f4	add	x20, x19, #0xc8
000000000035e6f8	add	x1, sp, #0x8
000000000035e6fc	mov	x0, x20
000000000035e700	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000035e704	add	x8, x19, #0xd0
000000000035e708	cmp	x8, x0
000000000035e70c	b.eq	0x35e83c
000000000035e710	mov	x21, x0
000000000035e714	ldr	x9, [x19, #0x1698]
000000000035e718	ldr	x8, [x19, #0x1690]
000000000035e71c	subs	x9, x9, x8
000000000035e720	b.eq	0x35e764
000000000035e724	mov	x24, #0x0
000000000035e728	asr	x23, x9, #3
000000000035e72c	ldr	x0, [x8, x24, lsl #3]
000000000035e730	ldr	x1, [sp, #0x8]
000000000035e734	ldr	x8, [x0]
000000000035e738	ldr	x8, [x8, #0x48]
000000000035e73c	blr	x8
000000000035e740	add	x24, x24, #0x1
000000000035e744	ldr	x9, [x19, #0x1698]
000000000035e748	ldr	x8, [x19, #0x1690]
000000000035e74c	sub	x10, x9, x8
000000000035e750	cmp	x24, x10, asr #3
000000000035e754	b.lo	0x35e72c
000000000035e758	asr	x10, x10, #3
000000000035e75c	cmp	x10, x23
000000000035e760	b.ne	0x35e71c
000000000035e764	ldp	x8, x9, [x19, #0x1e0]
000000000035e768	subs	x9, x9, x8
000000000035e76c	b.eq	0x35e7ac
000000000035e770	mov	x24, #0x0
000000000035e774	asr	x23, x9, #3
000000000035e778	ldr	x0, [x8, x24, lsl #3]
000000000035e77c	ldr	x1, [sp, #0x8]
000000000035e780	ldr	x8, [x0, #0xf0]!
000000000035e784	ldr	x8, [x8, #0x48]
000000000035e788	blr	x8
000000000035e78c	add	x24, x24, #0x1
000000000035e790	ldp	x8, x9, [x19, #0x1e0]
000000000035e794	sub	x10, x9, x8
000000000035e798	cmp	x24, x10, asr #3
000000000035e79c	b.lo	0x35e778
000000000035e7a0	asr	x10, x10, #3
000000000035e7a4	cmp	x10, x23
000000000035e7a8	b.ne	0x35e768
000000000035e7ac	ldp	x8, x9, [x19, #0x1f8]
000000000035e7b0	subs	x9, x9, x8
000000000035e7b4	b.eq	0x35e7f4
000000000035e7b8	mov	x24, #0x0
000000000035e7bc	asr	x23, x9, #3
000000000035e7c0	ldr	x0, [x8, x24, lsl #3]
000000000035e7c4	ldr	x1, [sp, #0x8]
000000000035e7c8	ldr	x8, [x0, #0xf0]!
000000000035e7cc	ldr	x8, [x8, #0x48]
000000000035e7d0	blr	x8
000000000035e7d4	add	x24, x24, #0x1
000000000035e7d8	ldp	x8, x9, [x19, #0x1f8]
000000000035e7dc	sub	x10, x9, x8
000000000035e7e0	cmp	x24, x10, asr #3
000000000035e7e4	b.lo	0x35e7c0
000000000035e7e8	asr	x10, x10, #3
000000000035e7ec	cmp	x10, x23
000000000035e7f0	b.ne	0x35e7b0
000000000035e7f4	add	x0, x19, #0x110
000000000035e7f8	ldr	x8, [sp, #0x8]
000000000035e7fc	ldr	x8, [x8, #0xe0]
000000000035e800	str	x8, [sp]
000000000035e804	mov	x1, sp
000000000035e808	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIyP8CDObjectEENS_22__unordered_map_hasherIyS4_NS_4hashIyEENS_8equal_toIyEELb1EEENS_21__unordered_map_equalIyS4_S9_S7_Lb1EEENS_9allocatorIS4_EEE14__erase_uniqueIyEEmRKT_
000000000035e80c	ldr	x0, [x19, #0x8]
000000000035e810	ldr	x1, [sp, #0x8]
000000000035e814	bl	__ZN12DocumentBase24WillRemoveObjectFromPageERK8CDObject
000000000035e818	ldr	x0, [sp, #0x8]
000000000035e81c	ldr	x8, [x0]
000000000035e820	ldr	x8, [x8, #0x278]
000000000035e824	blr	x8
000000000035e828	mov	x0, x20
000000000035e82c	mov	x1, x21
000000000035e830	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
000000000035e834	mov	x0, x21
000000000035e838	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000035e83c	add	x20, x19, #0x518
000000000035e840	mov	x0, x20
000000000035e844	bl	__ZNK12CdAllObjects18InvalidateAnalyzerEv
000000000035e848	add	x0, x19, #0x2b8
000000000035e84c	bl	__ZNK13CdLassoedOnly18InvalidateAnalyzerEv
000000000035e850	mov	w8, #0x1
000000000035e854	strb	w8, [x22, #0x2c]
000000000035e858	strb	w8, [x19, #0xdb0]
000000000035e85c	mov	x0, x20
000000000035e860	bl	__ZNK12CdAllObjects10InvalidateEv
000000000035e864	ldp	x29, x30, [sp, #0x40]
000000000035e868	ldp	x20, x19, [sp, #0x30]
000000000035e86c	ldp	x22, x21, [sp, #0x20]
000000000035e870	ldp	x24, x23, [sp, #0x10]
000000000035e874	add	sp, sp, #0x50
000000000035e878	ret
```

### `Page::MakeCDBioShapeBase(CDXBioShapeType, int)`

- **符号原名**：`__ZN4Page18MakeCDBioShapeBaseE15CDXBioShapeTypei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
0000000000361b30	stp	x24, x23, [sp, #-0x40]!
0000000000361b34	stp	x22, x21, [sp, #0x10]
0000000000361b38	stp	x20, x19, [sp, #0x20]
0000000000361b3c	stp	x29, x30, [sp, #0x30]
0000000000361b40	add	x29, sp, #0x30
0000000000361b44	mov	x20, x2
0000000000361b48	mov	x22, x1
0000000000361b4c	mov	x21, x0
0000000000361b50	cmp	w1, #0x13
0000000000361b54	b.hi	0x361cf4
0000000000361b58	mov	x19, #0x0
0000000000361b5c	mov	w8, w22
0000000000361b60	adrp	x9, 566 ; 0x597000
0000000000361b64	add	x9, x9, #0x9b9
0000000000361b68	adr	x10, #16
0000000000361b6c	ldrb	w11, [x9, x8]
0000000000361b70	add	x10, x10, x11, lsl #2
0000000000361b74	br	x10
0000000000361b78	mov	w0, #0x1e8
0000000000361b7c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361b80	mov	x19, x0
0000000000361b84	mov	x1, x21
0000000000361b88	mov	x2, x22
0000000000361b8c	bl	__ZN17CDOrnamentedShapeC1EPK4Page15CDXBioShapeType
0000000000361b90	mov	x0, x21
0000000000361b94	ldr	x8, [x0, #0x90]!
0000000000361b98	ldur	x10, [x0, #-0x8]
0000000000361b9c	cmp	x10, x8
0000000000361ba0	b.hs	0x361bb0
0000000000361ba4	str	x19, [x10], #0x8
0000000000361ba8	str	x10, [x21, #0x88]
0000000000361bac	b	0x361c3c
0000000000361bb0	sub	x22, x0, #0x10
0000000000361bb4	ldr	x9, [x22]
0000000000361bb8	sub	x10, x10, x9
0000000000361bbc	asr	x23, x10, #3
0000000000361bc0	add	x10, x23, #0x1
0000000000361bc4	lsr	x11, x10, #61
0000000000361bc8	cbnz	x11, 0x361d10
0000000000361bcc	mov	x11, #0x7ffffffffffffff8
0000000000361bd0	sub	x8, x8, x9
0000000000361bd4	asr	x9, x8, #2
0000000000361bd8	cmp	x9, x10
0000000000361bdc	csel	x9, x9, x10, hi
0000000000361be0	cmp	x8, x11
0000000000361be4	mov	x8, #0x1fffffffffffffff
0000000000361be8	csel	x1, x9, x8, lo
0000000000361bec	cbz	x1, 0x361bf8
0000000000361bf0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP9CDGraphicEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000361bf4	b	0x361bfc
0000000000361bf8	mov	x0, #0x0
0000000000361bfc	add	x9, x0, x23, lsl #3
0000000000361c00	add	x8, x0, x1, lsl #3
0000000000361c04	mov	x10, x9
0000000000361c08	str	x19, [x10], #0x8
0000000000361c0c	ldp	x11, x0, [x21, #0x80]
0000000000361c10	cmp	x0, x11
0000000000361c14	b.eq	0x361c2c
0000000000361c18	ldr	x12, [x0, #-0x8]!
0000000000361c1c	str	x12, [x9, #-0x8]!
0000000000361c20	cmp	x0, x11
0000000000361c24	b.ne	0x361c18
0000000000361c28	ldr	x0, [x22]
0000000000361c2c	stp	x9, x10, [x21, #0x80]
0000000000361c30	str	x8, [x21, #0x90]
0000000000361c34	cbz	x0, 0x361c3c
0000000000361c38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000361c3c	mov	x0, x21
0000000000361c40	mov	x1, x19
0000000000361c44	mov	x2, x20
0000000000361c48	bl	__ZN4Page9AddObjectEP8CDObjecti
0000000000361c4c	ldr	x8, [x19]
0000000000361c50	ldr	x8, [x8, #0x348]
0000000000361c54	mov	x0, x19
0000000000361c58	blr	x8
0000000000361c5c	mov	x0, x19
0000000000361c60	ldp	x29, x30, [sp, #0x30]
0000000000361c64	ldp	x20, x19, [sp, #0x20]
0000000000361c68	ldp	x22, x21, [sp, #0x10]
0000000000361c6c	ldp	x24, x23, [sp], #0x40
0000000000361c70	ret
0000000000361c74	mov	w0, #0x200
0000000000361c78	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361c7c	mov	x19, x0
0000000000361c80	mov	x1, x21
0000000000361c84	mov	w2, #0xf
0000000000361c88	bl	__ZN12CDGraphicDNAC1EPK4Page15CDXBioShapeType
0000000000361c8c	b	0x361b90
0000000000361c90	mov	w0, #0x228
0000000000361c94	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361c98	mov	x19, x0
0000000000361c9c	mov	x1, x21
0000000000361ca0	mov	w2, #0x10
0000000000361ca4	bl	__ZN21CDGraphicHelixProteinC1EPK4Page15CDXBioShapeType
0000000000361ca8	b	0x361b90
0000000000361cac	mov	w0, #0x1e0
0000000000361cb0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361cb4	mov	x19, x0
0000000000361cb8	mov	x1, x21
0000000000361cbc	mov	w2, #0x11
0000000000361cc0	bl	__ZN14CDBioShapeBaseC2EPK4Page15CDXBioShapeType
0000000000361cc4	adrp	x8, 813 ; 0x68e000
0000000000361cc8	add	x8, x8, #0xf8
0000000000361ccc	add	x8, x8, #0x10
0000000000361cd0	str	x8, [x19]
0000000000361cd4	b	0x361b90
0000000000361cd8	mov	w0, #0x1e0
0000000000361cdc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361ce0	mov	x19, x0
0000000000361ce4	mov	x1, x21
0000000000361ce8	mov	w2, #0x13
0000000000361cec	bl	__ZN13CDGraphictRNAC1EPK4Page15CDXBioShapeType
0000000000361cf0	b	0x361b90
0000000000361cf4	mov	w0, #0x1e0
0000000000361cf8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361cfc	mov	x19, x0
0000000000361d00	mov	x1, x21
0000000000361d04	mov	x2, x22
0000000000361d08	bl	__ZN10CDBioShapeC1EPK4Page15CDXBioShapeType
0000000000361d0c	b	0x361b90
0000000000361d10	mov	x0, x22
0000000000361d14	bl	__ZNKSt3__16vectorIP9CDGraphicNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000361d18	b	0x361d2c
0000000000361d1c	b	0x361d2c
0000000000361d20	b	0x361d2c
0000000000361d24	b	0x361d2c
0000000000361d28	b	0x361d2c
0000000000361d2c	mov	x20, x0
0000000000361d30	mov	x0, x19
0000000000361d34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000361d38	mov	x0, x20
0000000000361d3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::MakeCDConstraint(CDXConstraintType, int)`

- **符号原名**：`__ZN4Page16MakeCDConstraintE17CDXConstraintTypei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
0000000000362c10	stp	x24, x23, [sp, #-0x40]!
0000000000362c14	stp	x22, x21, [sp, #0x10]
0000000000362c18	stp	x20, x19, [sp, #0x20]
0000000000362c1c	stp	x29, x30, [sp, #0x30]
0000000000362c20	add	x29, sp, #0x30
0000000000362c24	mov	x19, x2
0000000000362c28	mov	x21, x0
0000000000362c2c	cmp	w1, #0x3
0000000000362c30	b.eq	0x362c88
0000000000362c34	cmp	w1, #0x2
0000000000362c38	b.eq	0x362cc0
0000000000362c3c	cmp	w1, #0x1
0000000000362c40	b.ne	0x362d64
0000000000362c44	mov	w0, #0x188
0000000000362c48	bl	0x5759bc ; symbol stub for: __Znwm
0000000000362c4c	mov	x20, x0
0000000000362c50	mov	x1, x21
0000000000362c54	bl	__ZN12CDConstraintC2EPK4Page
0000000000362c58	adrp	x8, 806 ; 0x688000
0000000000362c5c	add	x8, x8, #0x660
0000000000362c60	add	x9, x8, #0x10
0000000000362c64	str	x9, [x20]
0000000000362c68	add	x8, x8, #0x478
0000000000362c6c	str	x8, [x20, #0xf0]
0000000000362c70	add	x8, x20, #0x128
0000000000362c74	movi.2d	v0, #0000000000000000
0000000000362c78	stp	q0, q0, [x8]
0000000000362c7c	stp	q0, q0, [x8, #0x20]
0000000000362c80	stp	q0, q0, [x8, #0x40]
0000000000362c84	b	0x362d00
0000000000362c88	mov	w0, #0x140
0000000000362c8c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000362c90	mov	x20, x0
0000000000362c94	mov	x1, x21
0000000000362c98	bl	__ZN12CDConstraintC2EPK4Page
0000000000362c9c	adrp	x8, 806 ; 0x688000
0000000000362ca0	add	x8, x8, #0x160
0000000000362ca4	add	x9, x8, #0x10
0000000000362ca8	str	x9, [x20]
0000000000362cac	add	x8, x8, #0x478
0000000000362cb0	str	x8, [x20, #0xf0]
0000000000362cb4	stp	xzr, xzr, [x20, #0x130]
0000000000362cb8	str	xzr, [x20, #0x128]
0000000000362cbc	b	0x362d00
0000000000362cc0	mov	w0, #0x178
0000000000362cc4	bl	0x5759bc ; symbol stub for: __Znwm
0000000000362cc8	mov	x20, x0
0000000000362ccc	mov	x1, x21
0000000000362cd0	bl	__ZN12CDConstraintC2EPK4Page
0000000000362cd4	adrp	x8, 805 ; 0x687000
0000000000362cd8	add	x8, x8, #0xc60
0000000000362cdc	add	x9, x8, #0x10
0000000000362ce0	str	x9, [x20]
0000000000362ce4	add	x8, x8, #0x478
0000000000362ce8	str	x8, [x20, #0xf0]
0000000000362cec	add	x8, x20, #0x128
0000000000362cf0	movi.2d	v0, #0000000000000000
0000000000362cf4	stp	q0, q0, [x8]
0000000000362cf8	stp	q0, q0, [x8, #0x20]
0000000000362cfc	str	q0, [x8, #0x40]
0000000000362d00	ldr	x8, [x21, #0x200]
0000000000362d04	ldr	x9, [x21, #0x208]
0000000000362d08	cmp	x8, x9
0000000000362d0c	b.eq	0x362d1c
0000000000362d10	str	x20, [x8], #0x8
0000000000362d14	str	x8, [x21, #0x200]
0000000000362d18	b	0x362db0
0000000000362d1c	add	x22, x21, #0x1f8
0000000000362d20	ldr	x9, [x22]
0000000000362d24	sub	x8, x8, x9
0000000000362d28	asr	x23, x8, #3
0000000000362d2c	add	x9, x23, #0x1
0000000000362d30	lsr	x10, x9, #61
0000000000362d34	cbnz	x10, 0x362dd8
0000000000362d38	asr	x10, x8, #2
0000000000362d3c	cmp	x10, x9
0000000000362d40	csel	x9, x10, x9, hi
0000000000362d44	mov	x10, #0x7ffffffffffffff8
0000000000362d48	mov	x11, #0x1fffffffffffffff
0000000000362d4c	cmp	x8, x10
0000000000362d50	csel	x1, x9, x11, lo
0000000000362d54	cbz	x1, 0x362d6c
0000000000362d58	add	x0, x21, #0x208
0000000000362d5c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP12CDConstraintEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000362d60	b	0x362d70
0000000000362d64	mov	x20, #0x0
0000000000362d68	b	0x362dc0
0000000000362d6c	mov	x0, #0x0
0000000000362d70	add	x9, x0, x23, lsl #3
0000000000362d74	add	x8, x0, x1, lsl #3
0000000000362d78	mov	x10, x9
0000000000362d7c	str	x20, [x10], #0x8
0000000000362d80	ldp	x11, x0, [x21, #0x1f8]
0000000000362d84	cmp	x0, x11
0000000000362d88	b.eq	0x362da0
0000000000362d8c	ldr	x12, [x0, #-0x8]!
0000000000362d90	str	x12, [x9, #-0x8]!
0000000000362d94	cmp	x0, x11
0000000000362d98	b.ne	0x362d8c
0000000000362d9c	ldr	x0, [x22]
0000000000362da0	stp	x9, x10, [x21, #0x1f8]
0000000000362da4	str	x8, [x21, #0x208]
0000000000362da8	cbz	x0, 0x362db0
0000000000362dac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000362db0	mov	x0, x21
0000000000362db4	mov	x1, x20
0000000000362db8	mov	x2, x19
0000000000362dbc	bl	__ZN4Page9AddObjectEP8CDObjecti
0000000000362dc0	mov	x0, x20
0000000000362dc4	ldp	x29, x30, [sp, #0x30]
0000000000362dc8	ldp	x20, x19, [sp, #0x20]
0000000000362dcc	ldp	x22, x21, [sp, #0x10]
0000000000362dd0	ldp	x24, x23, [sp], #0x40
0000000000362dd4	ret
0000000000362dd8	mov	x0, x22
0000000000362ddc	bl	__ZNKSt3__16vectorIP12CDConstraintNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000362de0	b	0x362de8
0000000000362de4	b	0x362de8
0000000000362de8	mov	x19, x0
0000000000362dec	mov	x0, x20
0000000000362df0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000362df4	mov	x0, x19
0000000000362df8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::CreateMassSpectrum(double, int, double*)`

- **符号原名**：`__ZN4Page18CreateMassSpectrumEdiPd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
0000000000365cf4	sub	sp, sp, #0xa0
0000000000365cf8	stp	d9, d8, [sp, #0x50]
0000000000365cfc	stp	x24, x23, [sp, #0x60]
0000000000365d00	stp	x22, x21, [sp, #0x70]
0000000000365d04	stp	x20, x19, [sp, #0x80]
0000000000365d08	stp	x29, x30, [sp, #0x90]
0000000000365d0c	add	x29, sp, #0x90
0000000000365d10	mov	x21, x2
0000000000365d14	mov	x22, x1
0000000000365d18	fmov	d8, d0
0000000000365d1c	mov	x19, x0
0000000000365d20	ldr	x0, [x0, #0x8]
0000000000365d24	bl	__ZN12DocumentBase15ClearNewObjectsEv
0000000000365d28	ldr	x8, [x19, #0x1638]
0000000000365d2c	cbnz	x8, 0x365e74
0000000000365d30	adrp	x8, 555 ; 0x590000
0000000000365d34	add	x8, x8, #0xd94
0000000000365d38	ldr	w1, [x8]
0000000000365d3c	mov	x0, x19
0000000000365d40	bl	__ZN4Page14MakeCDSpectrumEi
0000000000365d44	str	x0, [x19, #0x1638]
0000000000365d48	stp	xzr, xzr, [sp]
0000000000365d4c	adrp	x8, 549 ; 0x58a000
0000000000365d50	ldr	q0, [x8, #0xdd0]
0000000000365d54	str	q0, [sp, #0x10]
0000000000365d58	ldr	x8, [x0]
0000000000365d5c	ldr	x8, [x8, #0x440]
0000000000365d60	mov	x1, sp
0000000000365d64	blr	x8
0000000000365d68	mov	w0, #0x78
0000000000365d6c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000365d70	mov	x20, x0
0000000000365d74	str	wzr, [x0, #0x8]
0000000000365d78	movi.2d	v0, #0000000000000000
0000000000365d7c	stp	q0, q0, [x0, #0x20]
0000000000365d80	stp	q0, q0, [x0, #0x40]
0000000000365d84	str	q0, [x0, #0x60]
0000000000365d88	str	xzr, [x0, #0x70]
0000000000365d8c	adrp	x23, 797 ; 0x682000
0000000000365d90	add	x23, x23, #0x9b8
0000000000365d94	add	x8, x23, #0x10
0000000000365d98	str	x8, [x0]
0000000000365d9c	str	d8, [x0, #0x10]
0000000000365da0	str	xzr, [x0, #0x18]
0000000000365da4	mov	w8, #0x4
0000000000365da8	str	w8, [x0, #0x5c]
0000000000365dac	adrp	x1, 713 ; 0x62e000
0000000000365db0	add	x1, x1, #0x6b1 ; literal pool for: "Fragment Mass"
0000000000365db4	mov	x0, sp
0000000000365db8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000365dbc	ldr	x8, [x23, #0x70]
0000000000365dc0	mov	x1, sp
0000000000365dc4	mov	x0, x20
0000000000365dc8	blr	x8
0000000000365dcc	ldrsb	w8, [sp, #0x17]
0000000000365dd0	tbz	w8, #0x1f, 0x365ddc
0000000000365dd4	ldr	x0, [sp]
0000000000365dd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000365ddc	mov	w8, #0x4
0000000000365de0	str	w8, [x20, #0x58]
0000000000365de4	mov	x0, x20
0000000000365de8	mov	x1, x22
0000000000365dec	mov	x2, x21
0000000000365df0	bl	__ZN8Spectrum7SetDataEiPd
0000000000365df4	ldr	x0, [x19, #0x1638]
0000000000365df8	mov	x1, x20
0000000000365dfc	bl	__ZN10CDSpectrum8SetSpectEP8Spectrum
0000000000365e00	ldr	x0, [x19, #0x1638]
0000000000365e04	ldr	x8, [x0]
0000000000365e08	ldr	x9, [x8, #0x1d0]
0000000000365e0c	add	x8, sp, #0x30
0000000000365e10	blr	x9
0000000000365e14	ldr	d0, [x19, #0x298]
0000000000365e18	ldr	d1, [x19, #0x2a8]
0000000000365e1c	fadd	d0, d0, d1
0000000000365e20	fmov	d1, #0.50000000
0000000000365e24	fmul	d0, d0, d1
0000000000365e28	ldr	d2, [sp, #0x38]
0000000000365e2c	ldr	d3, [sp, #0x48]
0000000000365e30	fadd	d2, d2, d3
0000000000365e34	fmul	d1, d2, d1
0000000000365e38	mov	x8, #0x3ff0000000000000
0000000000365e3c	stp	x8, xzr, [sp]
0000000000365e40	stp	xzr, x8, [sp, #0x10]
0000000000365e44	fsub	d0, d0, d1
0000000000365e48	movi	d1, #0000000000000000
0000000000365e4c	fadd	d0, d0, d1
0000000000365e50	str	d0, [sp, #0x20]
0000000000365e54	mov	x8, #0x400000000000
0000000000365e58	movk	x8, #0x407f, lsl #48
0000000000365e5c	str	x8, [sp, #0x28]
0000000000365e60	ldr	x0, [x19, #0x1638]
0000000000365e64	ldr	x8, [x0]
0000000000365e68	ldr	x8, [x8, #0x2e0]
0000000000365e6c	mov	x1, sp
0000000000365e70	blr	x8
0000000000365e74	ldp	x29, x30, [sp, #0x90]
0000000000365e78	ldp	x20, x19, [sp, #0x80]
0000000000365e7c	ldp	x22, x21, [sp, #0x70]
0000000000365e80	ldp	x24, x23, [sp, #0x60]
0000000000365e84	ldp	d9, d8, [sp, #0x50]
0000000000365e88	add	sp, sp, #0xa0
0000000000365e8c	ret
0000000000365e90	b	0x365e94
0000000000365e94	mov	x19, x0
0000000000365e98	b	0x365ecc
0000000000365e9c	b	0x365eb8
0000000000365ea0	mov	x19, x0
0000000000365ea4	ldrsb	w8, [sp, #0x17]
0000000000365ea8	tbz	w8, #0x1f, 0x365ebc
0000000000365eac	ldr	x0, [sp]
0000000000365eb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000365eb4	b	0x365ebc
0000000000365eb8	mov	x19, x0
0000000000365ebc	ldr	x8, [x20]
0000000000365ec0	ldr	x8, [x8, #0x8]
0000000000365ec4	mov	x0, x20
0000000000365ec8	blr	x8
0000000000365ecc	mov	x0, x19
0000000000365ed0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::InvertSelection()`

- **符号原名**：`__ZN4Page15InvertSelectionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：120 行

```asm
00000000003678f8	sub	sp, sp, #0x70
00000000003678fc	stp	x26, x25, [sp, #0x20]
0000000000367900	stp	x24, x23, [sp, #0x30]
0000000000367904	stp	x22, x21, [sp, #0x40]
0000000000367908	stp	x20, x19, [sp, #0x50]
000000000036790c	stp	x29, x30, [sp, #0x60]
0000000000367910	add	x29, sp, #0x60
0000000000367914	mov	x19, x0
0000000000367918	ldr	x0, [x0, #0x8]
000000000036791c	ldr	x8, [x0]
0000000000367920	ldr	x8, [x8, #0x220]
0000000000367924	mov	w1, #0x6
0000000000367928	mov	w2, #-0x1
000000000036792c	blr	x8
0000000000367930	mov	x8, sp
0000000000367934	add	x23, x8, #0x8
0000000000367938	stp	xzr, xzr, [sp, #0x8]
000000000036793c	str	x23, [sp]
0000000000367940	ldr	x25, [x19, #0xc8]
0000000000367944	add	x24, x19, #0xd0
0000000000367948	cmp	x25, x24
000000000036794c	b.eq	0x3679e8
0000000000367950	adrp	x20, 812 ; 0x693000
0000000000367954	add	x20, x20, #0x818
0000000000367958	adrp	x21, 828 ; 0x6a3000
000000000036795c	add	x21, x21, #0xc78
0000000000367960	ldr	x22, [x25, #0x20]
0000000000367964	cbz	x22, 0x367980
0000000000367968	mov	x0, x22
000000000036796c	mov	x1, x20
0000000000367970	mov	x2, x21
0000000000367974	mov	x3, #0x0
0000000000367978	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000036797c	b	0x367984
0000000000367980	mov	x0, #0x0
0000000000367984	ldr	x8, [x22, #0x18]
0000000000367988	cbnz	x8, 0x3679b0
000000000036798c	ldrb	w8, [x22, #0x20]
0000000000367990	cmp	w8, #0x0
0000000000367994	ccmp	x0, #0x0, #0x0, eq
0000000000367998	b.ne	0x3679b0
000000000036799c	str	x22, [sp, #0x18]
00000000003679a0	mov	x0, sp
00000000003679a4	add	x1, sp, #0x18
00000000003679a8	add	x2, sp, #0x18
00000000003679ac	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003679b0	ldr	x9, [x25, #0x8]
00000000003679b4	cbz	x9, 0x3679c8
00000000003679b8	mov	x8, x9
00000000003679bc	ldr	x9, [x9]
00000000003679c0	cbnz	x9, 0x3679b8
00000000003679c4	b	0x3679dc
00000000003679c8	ldr	x8, [x25, #0x10]
00000000003679cc	ldr	x9, [x8]
00000000003679d0	cmp	x9, x25
00000000003679d4	mov	x25, x8
00000000003679d8	b.ne	0x3679c8
00000000003679dc	mov	x25, x8
00000000003679e0	cmp	x8, x24
00000000003679e4	b.ne	0x367960
00000000003679e8	ldr	x20, [x19, #0x210]
00000000003679ec	ldr	x8, [x19, #0x218]
00000000003679f0	cmp	x20, x8
00000000003679f4	b.eq	0x367a2c
00000000003679f8	ldr	x8, [x20]
00000000003679fc	add	x1, x8, #0xf0
0000000000367a00	mov	x0, sp
0000000000367a04	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
0000000000367a08	cbz	w0, 0x367a24
0000000000367a0c	ldr	x8, [x20]
0000000000367a10	str	x8, [sp, #0x18]
0000000000367a14	mov	x0, sp
0000000000367a18	add	x1, sp, #0x18
0000000000367a1c	add	x2, sp, #0x18
0000000000367a20	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000367a24	add	x20, x20, #0x8
0000000000367a28	b	0x3679ec
0000000000367a2c	mov	x0, x19
0000000000367a30	bl	__ZN4Page14NothingLassoedEv
0000000000367a34	ldr	x19, [sp]
0000000000367a38	cmp	x19, x23
0000000000367a3c	b.eq	0x367a8c
0000000000367a40	ldr	x0, [x19, #0x20]
0000000000367a44	ldr	x8, [x0]
0000000000367a48	ldr	x8, [x8, #0x10]
0000000000367a4c	mov	w1, #0x1
0000000000367a50	blr	x8
0000000000367a54	ldr	x9, [x19, #0x8]
0000000000367a58	cbz	x9, 0x367a6c
0000000000367a5c	mov	x8, x9
0000000000367a60	ldr	x9, [x9]
0000000000367a64	cbnz	x9, 0x367a5c
0000000000367a68	b	0x367a80
0000000000367a6c	ldr	x8, [x19, #0x10]
0000000000367a70	ldr	x9, [x8]
0000000000367a74	cmp	x9, x19
0000000000367a78	mov	x19, x8
0000000000367a7c	b.ne	0x367a6c
0000000000367a80	mov	x19, x8
0000000000367a84	cmp	x8, x23
0000000000367a88	b.ne	0x367a40
0000000000367a8c	ldr	x1, [sp, #0x8]
0000000000367a90	mov	x0, sp
0000000000367a94	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000367a98	ldp	x29, x30, [sp, #0x60]
0000000000367a9c	ldp	x20, x19, [sp, #0x50]
0000000000367aa0	ldp	x22, x21, [sp, #0x40]
0000000000367aa4	ldp	x24, x23, [sp, #0x30]
0000000000367aa8	ldp	x26, x25, [sp, #0x20]
0000000000367aac	add	sp, sp, #0x70
0000000000367ab0	ret
0000000000367ab4	b	0x367ac0
0000000000367ab8	b	0x367ac0
0000000000367abc	b	0x367ac0
0000000000367ac0	mov	x19, x0
0000000000367ac4	ldr	x1, [sp, #0x8]
0000000000367ac8	mov	x0, sp
0000000000367acc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000367ad0	mov	x0, x19
0000000000367ad4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::CurPointToPageInternPoint(cs::PointTemplate3D<int> const&, cs::PointTemplate3D<double>*, bool) const`

- **符号原名**：`__ZNK4Page25CurPointToPageInternPointERKN2cs15PointTemplate3DIiEEPNS1_IdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
000000000013a7e8	sub	sp, sp, #0xb0
000000000013a7ec	stp	d11, d10, [sp, #0x50]
000000000013a7f0	stp	d9, d8, [sp, #0x60]
000000000013a7f4	stp	x24, x23, [sp, #0x70]
000000000013a7f8	stp	x22, x21, [sp, #0x80]
000000000013a7fc	stp	x20, x19, [sp, #0x90]
000000000013a800	stp	x29, x30, [sp, #0xa0]
000000000013a804	add	x29, sp, #0xa0
000000000013a808	mov	x21, x3
000000000013a80c	mov	x19, x2
000000000013a810	mov	x22, x1
000000000013a814	mov	x20, x0
000000000013a818	ldr	x23, [x0, #0x2b0]
000000000013a81c	ldr	w8, [x1]
000000000013a820	scvtf	d0, w8
000000000013a824	mov	x0, x23
000000000013a828	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000013a82c	fmov	d8, d0
000000000013a830	ldr	w8, [x22, #0x4]
000000000013a834	scvtf	d0, w8
000000000013a838	mov	x0, x23
000000000013a83c	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000013a840	stp	d8, d0, [x19]
000000000013a844	str	xzr, [x19, #0x10]
000000000013a848	mov	x0, x20
000000000013a84c	mov	x1, x19
000000000013a850	bl	__ZNK4Page9FindTableERKN2cs15PointTemplate3DIdEE
000000000013a854	cbz	x0, 0x13a8fc
000000000013a858	mov	x22, x0
000000000013a85c	tbnz	w21, #0x0, 0x13a888
000000000013a860	mov	x0, x22
000000000013a864	mov	x1, x19
000000000013a868	bl	__ZNK7CDTable14HittingColLineERKN2cs15PointTemplate3DIdEE
000000000013a86c	cmn	w0, #0x1
000000000013a870	b.ne	0x13a8fc
000000000013a874	mov	x0, x22
000000000013a878	mov	x1, x19
000000000013a87c	bl	__ZNK7CDTable14HittingRowLineERKN2cs15PointTemplate3DIdEE
000000000013a880	cmn	w0, #0x1
000000000013a884	b.ne	0x13a8fc
000000000013a888	mov	x0, x22
000000000013a88c	mov	x1, x19
000000000013a890	bl	__ZNK7CDTable11HittingCellERKN2cs15PointTemplate3DIdEE
000000000013a894	cmn	w0, #0x1
000000000013a898	b.eq	0x13a8fc
000000000013a89c	mov	x23, x0
000000000013a8a0	add	x8, sp, #0x30
000000000013a8a4	mov	x0, x22
000000000013a8a8	mov	x1, x23
000000000013a8ac	mov	x2, x19
000000000013a8b0	bl	__ZNK7CDTable19ConvertToCellCoordsEiRKN2cs15PointTemplate3DIdEE
000000000013a8b4	ldr	q0, [sp, #0x30]
000000000013a8b8	str	q0, [x19]
000000000013a8bc	ldr	d0, [sp, #0x40]
000000000013a8c0	str	d0, [x19, #0x10]
000000000013a8c4	tbnz	w23, #0x1f, 0x13a8e4
000000000013a8c8	mov	w8, w23
000000000013a8cc	ldp	x9, x10, [x22, #0x120]
000000000013a8d0	sub	x10, x10, x9
000000000013a8d4	cmp	x8, x10, asr #3
000000000013a8d8	b.hs	0x13a8e4
000000000013a8dc	ldr	x20, [x9, x8, lsl #3]
000000000013a8e0	b	0x13a8e8
000000000013a8e4	mov	x20, #0x0
000000000013a8e8	mov	x0, x20
000000000013a8ec	mov	x1, x19
000000000013a8f0	bl	__ZNK4Page9FindTableERKN2cs15PointTemplate3DIdEE
000000000013a8f4	mov	x22, x0
000000000013a8f8	cbnz	x0, 0x13a85c
000000000013a8fc	ldp	d9, d10, [x19]
000000000013a900	ldr	d11, [x19, #0x10]
000000000013a904	ldp	x22, x8, [x20, #0x20]
000000000013a908	cmp	x22, x8
000000000013a90c	b.eq	0x13a98c
000000000013a910	ldr	x9, [x20, #0x2b0]
000000000013a914	ldr	d8, [x9, #0x8]
000000000013a918	ldr	x21, [x22]
000000000013a91c	ldrb	w9, [x21, #0x38]
000000000013a920	cbnz	w9, 0x13a960
000000000013a924	ldr	x8, [x21]
000000000013a928	ldr	x9, [x8, #0x1f8]
000000000013a92c	add	x8, sp, #0x18
000000000013a930	mov	x0, x21
000000000013a934	blr	x9
000000000013a938	ldr	q0, [x19]
000000000013a93c	str	q0, [sp]
000000000013a940	ldr	d0, [x19, #0x10]
000000000013a944	str	d0, [sp, #0x10]
000000000013a948	add	x0, sp, #0x18
000000000013a94c	mov	x1, sp
000000000013a950	fmov	d0, d8
000000000013a954	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000013a958	tbnz	w0, #0x0, 0x13a970
000000000013a95c	ldr	x8, [x20, #0x28]
000000000013a960	add	x22, x22, #0x8
000000000013a964	cmp	x22, x8
000000000013a968	b.ne	0x13a918
000000000013a96c	b	0x13a98c
000000000013a970	ldr	x8, [x21]
000000000013a974	ldr	x9, [x8, #0x1f8]
000000000013a978	add	x8, sp, #0x30
000000000013a97c	mov	x0, x21
000000000013a980	blr	x9
000000000013a984	ldp	d9, d10, [sp, #0x30]
000000000013a988	ldr	d11, [sp, #0x40]
000000000013a98c	stp	d9, d10, [x19]
000000000013a990	str	d11, [x19, #0x10]
000000000013a994	mov	x0, x20
000000000013a998	ldp	x29, x30, [sp, #0xa0]
000000000013a99c	ldp	x20, x19, [sp, #0x90]
000000000013a9a0	ldp	x22, x21, [sp, #0x80]
000000000013a9a4	ldp	x24, x23, [sp, #0x70]
000000000013a9a8	ldp	d9, d8, [sp, #0x60]
000000000013a9ac	ldp	d11, d10, [sp, #0x50]
000000000013a9b0	add	sp, sp, #0xb0
000000000013a9b4	ret
```

### `Page::GetObjectByID(int)`

- **符号原名**：`__ZN4Page13GetObjectByIDEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
0000000000360a8c	stp	x26, x25, [sp, #-0x50]!
0000000000360a90	stp	x24, x23, [sp, #0x10]
0000000000360a94	stp	x22, x21, [sp, #0x20]
0000000000360a98	stp	x20, x19, [sp, #0x30]
0000000000360a9c	stp	x29, x30, [sp, #0x40]
0000000000360aa0	add	x29, sp, #0x40
0000000000360aa4	mov	x19, x1
0000000000360aa8	mov	x20, x0
0000000000360aac	ldr	x9, [x0, #0x100]
0000000000360ab0	cbz	x9, 0x360aec
0000000000360ab4	add	x10, x20, #0x100
0000000000360ab8	mov	x8, x10
0000000000360abc	ldr	w11, [x9, #0x20]
0000000000360ac0	add	x12, x9, #0x8
0000000000360ac4	cmp	w11, w19
0000000000360ac8	csel	x11, x12, x9, lt
0000000000360acc	csel	x8, x8, x9, lt
0000000000360ad0	ldr	x9, [x11]
0000000000360ad4	cbnz	x9, 0x360abc
0000000000360ad8	cmp	x8, x10
0000000000360adc	b.eq	0x360aec
0000000000360ae0	ldr	w9, [x8, #0x20]
0000000000360ae4	cmp	w9, w19
0000000000360ae8	b.le	0x360bcc
0000000000360aec	ldp	x21, x22, [x20, #0x168]
0000000000360af0	cmp	x21, x22
0000000000360af4	b.eq	0x360b6c
0000000000360af8	ldr	x8, [x21]
0000000000360afc	ldp	x10, x9, [x8, #0x108]
0000000000360b00	sub	x9, x9, x10
0000000000360b04	lsr	x9, x9, #3
0000000000360b08	sub	w9, w9, #0x1
0000000000360b0c	ldp	x11, x10, [x8, #0xf0]
0000000000360b10	sub	x10, x10, x11
0000000000360b14	lsr	x10, x10, #3
0000000000360b18	sub	w10, w10, #0x1
0000000000360b1c	mul	w23, w10, w9
0000000000360b20	cmp	w23, #0x1
0000000000360b24	b.lt	0x360b64
0000000000360b28	mov	x24, #0x0
0000000000360b2c	ldp	x25, x9, [x8, #0x120]
0000000000360b30	sub	x8, x9, x25
0000000000360b34	asr	x26, x8, #3
0000000000360b38	cmp	x26, x24
0000000000360b3c	b.ls	0x360b48
0000000000360b40	ldr	x0, [x25, x24, lsl #3]
0000000000360b44	b	0x360b4c
0000000000360b48	mov	x0, #0x0
0000000000360b4c	mov	x1, x19
0000000000360b50	bl	__ZN4Page13GetObjectByIDEi
0000000000360b54	cbnz	x0, 0x360c44
0000000000360b58	add	x24, x24, #0x1
0000000000360b5c	cmp	x23, x24
0000000000360b60	b.ne	0x360b38
0000000000360b64	add	x21, x21, #0x8
0000000000360b68	b	0x360af0
0000000000360b6c	ldp	x8, x9, [x20, #0x180]
0000000000360b70	cmp	x8, x9
0000000000360b74	b.eq	0x360bd4
0000000000360b78	ldr	x0, [x8]
0000000000360b7c	ldp	x10, x11, [x0, #0xf8]
0000000000360b80	cmp	x10, x11
0000000000360b84	b.eq	0x360bc4
0000000000360b88	ldr	x13, [x10]
0000000000360b8c	ldr	w12, [x13, #0x8]
0000000000360b90	cmp	w12, w19
0000000000360b94	b.eq	0x360c44
0000000000360b98	ldp	x12, x13, [x13, #0x10]
0000000000360b9c	cmp	x12, x13
0000000000360ba0	b.eq	0x360bbc
0000000000360ba4	ldr	x14, [x12]
0000000000360ba8	ldr	w14, [x14, #0x10]
0000000000360bac	cmp	w14, w19
0000000000360bb0	b.eq	0x360c44
0000000000360bb4	add	x12, x12, #0x8
0000000000360bb8	b	0x360b9c
0000000000360bbc	add	x10, x10, #0x8
0000000000360bc0	b	0x360b80
0000000000360bc4	add	x8, x8, #0x8
0000000000360bc8	b	0x360b70
0000000000360bcc	ldr	x0, [x8, #0x28]
0000000000360bd0	b	0x360c44
0000000000360bd4	ldp	x8, x9, [x20, #0x198]
0000000000360bd8	cmp	x8, x9
0000000000360bdc	b.eq	0x360c40
0000000000360be0	ldr	x0, [x8]
0000000000360be4	ldp	x10, x11, [x0, #0xf8]
0000000000360be8	cmp	x10, x11
0000000000360bec	b.eq	0x360c2c
0000000000360bf0	ldr	x13, [x10]
0000000000360bf4	ldr	w12, [x13, #0x8]
0000000000360bf8	cmp	w12, w19
0000000000360bfc	b.eq	0x360c44
0000000000360c00	ldp	x12, x13, [x13, #0x10]
0000000000360c04	cmp	x12, x13
0000000000360c08	b.eq	0x360c24
0000000000360c0c	ldr	x14, [x12]
0000000000360c10	ldr	w14, [x14, #0x10]
0000000000360c14	cmp	w14, w19
0000000000360c18	b.eq	0x360c44
0000000000360c1c	add	x12, x12, #0x8
0000000000360c20	b	0x360c04
0000000000360c24	add	x10, x10, #0x8
0000000000360c28	b	0x360be8
0000000000360c2c	mov	x0, #0x0
0000000000360c30	add	x8, x8, #0x8
0000000000360c34	cmp	x8, x9
0000000000360c38	b.ne	0x360be0
0000000000360c3c	b	0x360c44
0000000000360c40	mov	x0, #0x0
0000000000360c44	ldp	x29, x30, [sp, #0x40]
0000000000360c48	ldp	x20, x19, [sp, #0x30]
0000000000360c4c	ldp	x22, x21, [sp, #0x20]
0000000000360c50	ldp	x24, x23, [sp, #0x10]
0000000000360c54	ldp	x26, x25, [sp], #0x50
0000000000360c58	ret
```

### `Page::AddSplitter(Splitter const&)`

- **符号原名**：`__ZN4Page11AddSplitterERK8Splitter`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
000000000035ea24	sub	sp, sp, #0x60
000000000035ea28	stp	x22, x21, [sp, #0x30]
000000000035ea2c	stp	x20, x19, [sp, #0x40]
000000000035ea30	stp	x29, x30, [sp, #0x50]
000000000035ea34	add	x29, sp, #0x50
000000000035ea38	mov	x21, x1
000000000035ea3c	mov	x20, x0
000000000035ea40	mov	w8, #0x1610
000000000035ea44	add	x19, x0, x8
000000000035ea48	ldr	x9, [x0, #0x1618]
000000000035ea4c	ldr	x8, [x0, #0x1620]
000000000035ea50	cmp	x9, x8
000000000035ea54	b.eq	0x35ea84
000000000035ea58	adrp	x8, 828 ; 0x69a000
000000000035ea5c	add	x8, x8, #0xbf0
000000000035ea60	add	x8, x8, #0x10
000000000035ea64	str	x8, [x9]
000000000035ea68	ldr	x8, [x21, #0x8]
000000000035ea6c	ldr	w10, [x21, #0x10]
000000000035ea70	str	w10, [x9, #0x10]
000000000035ea74	str	x8, [x9, #0x8]
000000000035ea78	add	x1, x9, #0x18
000000000035ea7c	str	x1, [x20, #0x1618]
000000000035ea80	b	0x35eb8c
000000000035ea84	mov	x8, #-0x5555555555555556
000000000035ea88	movk	x8, #0xaaa, lsl #48
000000000035ea8c	ldr	x10, [x19]
000000000035ea90	sub	x9, x9, x10
000000000035ea94	asr	x9, x9, #3
000000000035ea98	mov	x10, #-0x5555555555555556
000000000035ea9c	movk	x10, #0xaaab
000000000035eaa0	mul	x22, x9, x10
000000000035eaa4	add	x9, x22, #0x1
000000000035eaa8	cmp	x9, x8
000000000035eaac	b.hi	0x35ebd8
000000000035eab0	mov	w10, #0x1620
000000000035eab4	add	x0, x20, x10
000000000035eab8	lsl	x10, x22, #1
000000000035eabc	cmp	x10, x9
000000000035eac0	csel	x9, x10, x9, hi
000000000035eac4	mov	x10, #0x5555555555555555
000000000035eac8	movk	x10, #0x555, lsl #48
000000000035eacc	cmp	x22, x10
000000000035ead0	csel	x1, x9, x8, lo
000000000035ead4	str	x0, [sp, #0x28]
000000000035ead8	cbz	x1, 0x35eae4
000000000035eadc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI8SplitterEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000035eae0	b	0x35eae8
000000000035eae4	mov	x0, #0x0
000000000035eae8	mov	w8, #0x18
000000000035eaec	madd	x8, x22, x8, x0
000000000035eaf0	adrp	x9, 828 ; 0x69a000
000000000035eaf4	add	x9, x9, #0xbf0
000000000035eaf8	add	x11, x9, #0x10
000000000035eafc	str	x11, [x8]
000000000035eb00	ldr	x9, [x21, #0x8]
000000000035eb04	ldr	w10, [x21, #0x10]
000000000035eb08	str	w10, [x8, #0x10]
000000000035eb0c	str	x9, [x8, #0x8]
000000000035eb10	ldr	x9, [x20, #0x1618]
000000000035eb14	ldr	x12, [x20, #0x1610]
000000000035eb18	cmp	x9, x12
000000000035eb1c	b.eq	0x35eb54
000000000035eb20	mov	x10, x8
000000000035eb24	str	x11, [x10, #-0x18]!
000000000035eb28	ldur	x13, [x9, #-0x10]
000000000035eb2c	ldur	w14, [x9, #-0x8]
000000000035eb30	sub	x15, x9, #0x18
000000000035eb34	str	w14, [x10, #0x10]
000000000035eb38	str	x13, [x10, #0x8]
000000000035eb3c	mov	x9, x15
000000000035eb40	cmp	x15, x12
000000000035eb44	b.ne	0x35eb24
000000000035eb48	ldr	x11, [x20, #0x1610]
000000000035eb4c	ldr	x9, [x20, #0x1618]
000000000035eb50	b	0x35eb5c
000000000035eb54	mov	x11, x9
000000000035eb58	mov	x10, x8
000000000035eb5c	add	x8, x8, #0x18
000000000035eb60	mov	w12, #0x18
000000000035eb64	madd	x12, x1, x12, x0
000000000035eb68	str	x10, [x20, #0x1610]
000000000035eb6c	str	x8, [x20, #0x1618]
000000000035eb70	ldr	x8, [x20, #0x1620]
000000000035eb74	str	x12, [x20, #0x1620]
000000000035eb78	stp	x9, x8, [sp, #0x18]
000000000035eb7c	stp	x11, x11, [sp, #0x8]
000000000035eb80	add	x0, sp, #0x8
000000000035eb84	bl	__ZNSt3__114__split_bufferI8SplitterRNS_9allocatorIS1_EEED2Ev
000000000035eb88	ldr	x1, [x20, #0x1618]
000000000035eb8c	ldr	x0, [x19]
000000000035eb90	subs	x8, x1, x0
000000000035eb94	asr	x8, x8, #3
000000000035eb98	mov	x9, #-0x5555555555555556
000000000035eb9c	movk	x9, #0xaaab
000000000035eba0	mul	x8, x8, x9
000000000035eba4	clz	x8, x8
000000000035eba8	mov	w9, #0x7e
000000000035ebac	sub	x8, x9, x8, lsl #1
000000000035ebb0	cmp	x1, x0
000000000035ebb4	csel	x3, xzr, x8, eq
000000000035ebb8	add	x2, sp, #0x8
000000000035ebbc	mov	w4, #0x1
000000000035ebc0	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP8SplitterLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
000000000035ebc4	ldp	x29, x30, [sp, #0x50]
000000000035ebc8	ldp	x20, x19, [sp, #0x40]
000000000035ebcc	ldp	x22, x21, [sp, #0x30]
000000000035ebd0	add	sp, sp, #0x60
000000000035ebd4	ret
000000000035ebd8	mov	x0, x19
000000000035ebdc	bl	__ZNKSt3__16vectorI8SplitterNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
```

### `Page::MakeCDAtom(cs::PointTemplate3D<double> const&, CDGroupLikeThing*, int)`

- **符号原名**：`__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
0000000000360fec	stp	x24, x23, [sp, #-0x40]!
0000000000360ff0	stp	x22, x21, [sp, #0x10]
0000000000360ff4	stp	x20, x19, [sp, #0x20]
0000000000360ff8	stp	x29, x30, [sp, #0x30]
0000000000360ffc	add	x29, sp, #0x30
0000000000361000	mov	x22, x3
0000000000361004	mov	x20, x2
0000000000361008	mov	x23, x1
000000000036100c	mov	x21, x0
0000000000361010	mov	w0, #0x240
0000000000361014	bl	0x5759bc ; symbol stub for: __Znwm
0000000000361018	mov	x19, x0
000000000036101c	mov	x1, x21
0000000000361020	bl	__ZN6CDAtomC1EPK4Page
0000000000361024	mov	x0, x19
0000000000361028	mov	x1, x23
000000000036102c	bl	__ZN6CDAtom14SetRawPositionERKN2cs15PointTemplate3DIdEE
0000000000361030	mov	x0, x21
0000000000361034	ldr	x9, [x0, #0x30]!
0000000000361038	ldur	x8, [x0, #-0x8]
000000000036103c	cmp	x8, x9
0000000000361040	b.eq	0x361050
0000000000361044	str	x19, [x8], #0x8
0000000000361048	str	x8, [x21, #0x28]
000000000036104c	b	0x3610d8
0000000000361050	sub	x23, x0, #0x10
0000000000361054	ldr	x9, [x23]
0000000000361058	sub	x8, x8, x9
000000000036105c	asr	x24, x8, #3
0000000000361060	add	x9, x24, #0x1
0000000000361064	lsr	x10, x9, #61
0000000000361068	cbnz	x10, 0x36117c
000000000036106c	asr	x10, x8, #2
0000000000361070	cmp	x10, x9
0000000000361074	csel	x9, x10, x9, hi
0000000000361078	mov	x10, #0x7ffffffffffffff8
000000000036107c	mov	x11, #0x1fffffffffffffff
0000000000361080	cmp	x8, x10
0000000000361084	csel	x1, x9, x11, lo
0000000000361088	cbz	x1, 0x361094
000000000036108c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000361090	b	0x361098
0000000000361094	mov	x0, #0x0
0000000000361098	add	x9, x0, x24, lsl #3
000000000036109c	add	x8, x0, x1, lsl #3
00000000003610a0	mov	x10, x9
00000000003610a4	str	x19, [x10], #0x8
00000000003610a8	ldp	x11, x0, [x21, #0x20]
00000000003610ac	cmp	x0, x11
00000000003610b0	b.eq	0x3610c8
00000000003610b4	ldr	x12, [x0, #-0x8]!
00000000003610b8	str	x12, [x9, #-0x8]!
00000000003610bc	cmp	x0, x11
00000000003610c0	b.ne	0x3610b4
00000000003610c4	ldr	x0, [x23]
00000000003610c8	stp	x9, x10, [x21, #0x20]
00000000003610cc	str	x8, [x21, #0x30]
00000000003610d0	cbz	x0, 0x3610d8
00000000003610d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003610d8	mov	x0, x21
00000000003610dc	mov	x1, x19
00000000003610e0	mov	x2, x22
00000000003610e4	bl	__ZN4Page9AddObjectEP8CDObjecti
00000000003610e8	ldr	x8, [x19]
00000000003610ec	ldr	x8, [x8, #0x348]
00000000003610f0	mov	x0, x19
00000000003610f4	blr	x8
00000000003610f8	cbz	x20, 0x361138
00000000003610fc	ldr	x8, [x20]
0000000000361100	ldr	x8, [x8, #0x448]
0000000000361104	mov	x0, x20
0000000000361108	blr	x8
000000000036110c	cbz	w0, 0x361138
0000000000361110	ldr	x8, [x20, #0x18]
0000000000361114	cbnz	x8, 0x361120
0000000000361118	ldrb	w8, [x20, #0x20]
000000000036111c	cbz	w8, 0x361150
0000000000361120	ldr	x8, [x19]
0000000000361124	ldr	x8, [x8, #0x10]
0000000000361128	mov	x0, x19
000000000036112c	mov	w1, #0x1
0000000000361130	blr	x8
0000000000361134	b	0x361150
0000000000361138	adrp	x8, 559 ; 0x590000
000000000036113c	add	x8, x8, #0xd94
0000000000361140	ldr	w1, [x8]
0000000000361144	mov	x0, x21
0000000000361148	bl	__ZN4Page14MakeCDFragmentEi
000000000036114c	mov	x20, x0
0000000000361150	ldr	x8, [x19]
0000000000361154	ldr	x8, [x8, #0x1a0]
0000000000361158	mov	x0, x19
000000000036115c	mov	x1, x20
0000000000361160	blr	x8
0000000000361164	mov	x0, x19
0000000000361168	ldp	x29, x30, [sp, #0x30]
000000000036116c	ldp	x20, x19, [sp, #0x20]
0000000000361170	ldp	x22, x21, [sp, #0x10]
0000000000361174	ldp	x24, x23, [sp], #0x40
0000000000361178	ret
000000000036117c	mov	x0, x23
0000000000361180	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000361184	mov	x20, x0
0000000000361188	mov	x0, x19
000000000036118c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000361190	mov	x0, x20
0000000000361194	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::AddObject(CDObject*, int)`

- **符号原名**：`__ZN4Page9AddObjectEP8CDObjecti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
0000000000360d58	sub	sp, sp, #0x50
0000000000360d5c	stp	x22, x21, [sp, #0x20]
0000000000360d60	stp	x20, x19, [sp, #0x30]
0000000000360d64	stp	x29, x30, [sp, #0x40]
0000000000360d68	add	x29, sp, #0x40
0000000000360d6c	mov	x20, x1
0000000000360d70	mov	x19, x0
0000000000360d74	str	x1, [sp, #0x8]
0000000000360d78	str	x0, [x1, #0x70]
0000000000360d7c	ldr	x0, [x0, #0x8]
0000000000360d80	mov	x1, x2
0000000000360d84	bl	__ZNK12DocumentBase21GenerateValidObjectIDEi
0000000000360d88	str	w0, [x20, #0x2c]
0000000000360d8c	ldr	x8, [x19, #0xf0]
0000000000360d90	cbz	x8, 0x360dd4
0000000000360d94	mov	x9, x19
0000000000360d98	ldr	x10, [x9, #0xe8]!
0000000000360d9c	cbz	x10, 0x360db0
0000000000360da0	mov	x8, x10
0000000000360da4	ldr	x10, [x10, #0x8]
0000000000360da8	cbnz	x10, 0x360da0
0000000000360dac	b	0x360dc4
0000000000360db0	ldr	x8, [x9, #0x10]
0000000000360db4	ldr	x10, [x8]
0000000000360db8	cmp	x10, x9
0000000000360dbc	mov	x9, x8
0000000000360dc0	b.eq	0x360db0
0000000000360dc4	ldr	x8, [x8, #0x20]
0000000000360dc8	ldr	w8, [x8, #0x28]
0000000000360dcc	add	w1, w8, #0x1
0000000000360dd0	b	0x360dd8
0000000000360dd4	mov	w1, #0x1
0000000000360dd8	mov	x0, x20
0000000000360ddc	bl	__ZN8CDObject8SetIndexEi
0000000000360de0	add	x0, x19, #0xc8
0000000000360de4	add	x1, sp, #0x8
0000000000360de8	add	x2, sp, #0x8
0000000000360dec	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000360df0	ldr	x21, [sp, #0x8]
0000000000360df4	add	x0, x19, #0xf8
0000000000360df8	ldr	w8, [x21, #0x2c]
0000000000360dfc	str	w8, [sp]
0000000000360e00	mov	x22, sp
0000000000360e04	str	x22, [sp, #0x18]
0000000000360e08	adrp	x20, 794 ; 0x67a000
0000000000360e0c	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000360e10	mov	x1, sp
0000000000360e14	add	x3, sp, #0x18
0000000000360e18	add	x4, sp, #0x10
0000000000360e1c	mov	x2, x20
0000000000360e20	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000360e24	str	x21, [x0, #0x28]
0000000000360e28	ldr	x21, [sp, #0x8]
0000000000360e2c	add	x0, x19, #0x110
0000000000360e30	ldr	x8, [x21, #0xe0]
0000000000360e34	str	x8, [sp]
0000000000360e38	str	x22, [sp, #0x18]
0000000000360e3c	mov	x1, sp
0000000000360e40	add	x3, sp, #0x18
0000000000360e44	add	x4, sp, #0x10
0000000000360e48	mov	x2, x20
0000000000360e4c	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIyP8CDObjectEENS_22__unordered_map_hasherIyS4_NS_4hashIyEENS_8equal_toIyEELb1EEENS_21__unordered_map_equalIyS4_S9_S7_Lb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIyJRKNS_21piecewise_construct_tENS_5tupleIJOyEEENSK_IJEEEEEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeIS4_PvEEEEbEERKT_DpOT0_
0000000000360e50	str	x21, [x0, #0x18]
0000000000360e54	add	x0, x19, #0xe0
0000000000360e58	add	x1, sp, #0x8
0000000000360e5c	add	x2, sp, #0x8
0000000000360e60	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000360e64	add	x0, x19, #0x518
0000000000360e68	bl	__ZNK12CdAllObjects10InvalidateEv
0000000000360e6c	ldr	x0, [x19, #0x8]
0000000000360e70	bl	__ZN12DocumentBase21NeedToValidateObjectsEv
0000000000360e74	ldr	x0, [x19, #0x8]
0000000000360e78	ldr	w8, [x0, #0x274]
0000000000360e7c	cmp	w8, #0x0
0000000000360e80	b.gt	0x360ec4
0000000000360e84	ldr	x20, [sp, #0x8]
0000000000360e88	mov	w0, #0x30
0000000000360e8c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000360e90	mov	x21, x0
0000000000360e94	mov	x1, x20
0000000000360e98	bl	__ZN16UndoCreateObjectC1EP8CDObject
0000000000360e9c	ldr	x8, [x20]
0000000000360ea0	ldr	x8, [x8, #0x1c8]
0000000000360ea4	mov	x0, x20
0000000000360ea8	mov	x1, x21
0000000000360eac	mov	w2, #0x1
0000000000360eb0	blr	x8
0000000000360eb4	ldr	x0, [x19, #0x8]
0000000000360eb8	ldr	x1, [sp, #0x8]
0000000000360ebc	bl	__ZN12DocumentBase12AddNewObjectEP8CDObject
0000000000360ec0	ldr	x0, [x19, #0x8]
0000000000360ec4	ldr	x8, [x0]
0000000000360ec8	ldr	x8, [x8, #0xe0]
0000000000360ecc	blr	x8
0000000000360ed0	ldp	x29, x30, [sp, #0x40]
0000000000360ed4	ldp	x20, x19, [sp, #0x30]
0000000000360ed8	ldp	x22, x21, [sp, #0x20]
0000000000360edc	add	sp, sp, #0x50
0000000000360ee0	ret
0000000000360ee4	mov	x19, x0
0000000000360ee8	mov	x0, x21
0000000000360eec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000360ef0	mov	x0, x19
0000000000360ef4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::UpdateMassSpectrum()`

- **符号原名**：`__ZN4Page18UpdateMassSpectrumEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
000000000035c89c	sub	sp, sp, #0x70
000000000035c8a0	stp	x24, x23, [sp, #0x30]
000000000035c8a4	stp	x22, x21, [sp, #0x40]
000000000035c8a8	stp	x20, x19, [sp, #0x50]
000000000035c8ac	stp	x29, x30, [sp, #0x60]
000000000035c8b0	add	x29, sp, #0x60
000000000035c8b4	mov	x19, x0
000000000035c8b8	mov	w0, #0x47
000000000035c8bc	bl	__Z18IsFeatureAvailable7Feature
000000000035c8c0	cbz	w0, 0x35ca18
000000000035c8c4	adrp	x0, 721 ; 0x62d000
000000000035c8c8	add	x0, x0, #0xc4c ; literal pool for: "fragmentationSpectrum"
000000000035c8cc	bl	__Z11GetPrefBoolPKc
000000000035c8d0	cbz	w0, 0x35ca18
000000000035c8d4	ldr	x23, [x19, #0x210]
000000000035c8d8	ldr	x8, [x19, #0x218]
000000000035c8dc	cmp	x23, x8
000000000035c8e0	b.eq	0x35ca18
000000000035c8e4	ldr	x20, [x19, #0x1638]
000000000035c8e8	cbz	x20, 0x35c920
000000000035c8ec	mov	w0, #0x8
000000000035c8f0	bl	0x5759b0 ; symbol stub for: __Znam
000000000035c8f4	mov	x21, x0
000000000035c8f8	str	xzr, [x0]
000000000035c8fc	mov	x0, x20
000000000035c900	bl	__ZNK10CDSpectrum8GetSpectEv
000000000035c904	mov	w1, #0x1
000000000035c908	mov	x2, x21
000000000035c90c	bl	__ZN8Spectrum7SetDataEiPd
000000000035c910	ldr	x0, [x19, #0x1638]
000000000035c914	bl	__Z19ClearAssignmentTagsP8CDObject
000000000035c918	ldr	x23, [x19, #0x210]
000000000035c91c	ldr	x8, [x19, #0x218]
000000000035c920	cmp	x23, x8
000000000035c924	b.eq	0x35c9c4
000000000035c928	mov	w24, #0x0
000000000035c92c	adrp	x20, 839 ; 0x6a3000
000000000035c930	add	x20, x20, #0xc78
000000000035c934	adrp	x21, 805 ; 0x681000
000000000035c938	add	x21, x21, #0x400
000000000035c93c	ldr	x0, [x23]
000000000035c940	ldr	x8, [x0]
000000000035c944	ldr	x8, [x8, #0x448]
000000000035c948	blr	x8
000000000035c94c	cbz	w0, 0x35c984
000000000035c950	ldr	x0, [x23]
000000000035c954	cbz	x0, 0x35c970
000000000035c958	mov	x1, x20
000000000035c95c	mov	x2, x21
000000000035c960	mov	x3, #0x0
000000000035c964	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000035c968	mov	x22, x0
000000000035c96c	b	0x35c974
000000000035c970	mov	x22, #0x0
000000000035c974	mov	x0, x22
000000000035c978	mov	w1, #0x1
000000000035c97c	bl	__ZN10CDFragment24GetFragmentationAnalyzerEb
000000000035c980	cbnz	x0, 0x35c998
000000000035c984	add	x23, x23, #0x8
000000000035c988	ldr	x8, [x19, #0x218]
000000000035c98c	cmp	x23, x8
000000000035c990	b.ne	0x35c93c
000000000035c994	b	0x35c9c0
000000000035c998	mov	w24, #0x1
000000000035c99c	mov	x0, x22
000000000035c9a0	mov	w1, #0x1
000000000035c9a4	bl	__ZN10CDFragment24GetFragmentationAnalyzerEb
000000000035c9a8	bl	__ZN21FragmentationAnalyzer17PlotFragmentationEv
000000000035c9ac	add	x23, x23, #0x8
000000000035c9b0	ldr	x8, [x19, #0x218]
000000000035c9b4	cmp	x23, x8
000000000035c9b8	b.ne	0x35c93c
000000000035c9bc	b	0x35ca18
000000000035c9c0	tbnz	w24, #0x0, 0x35ca18
000000000035c9c4	ldr	x0, [x19, #0x1638]
000000000035c9c8	cbz	x0, 0x35ca18
000000000035c9cc	ldr	x8, [x0]
000000000035c9d0	ldr	x9, [x8, #0x1d0]
000000000035c9d4	mov	x8, sp
000000000035c9d8	blr	x9
000000000035c9dc	ldr	x20, [x19, #0x8]
000000000035c9e0	ldr	x0, [x19, #0x2b0]
000000000035c9e4	add	x8, sp, #0x20
000000000035c9e8	mov	x1, sp
000000000035c9ec	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
000000000035c9f0	ldr	x8, [x20]
000000000035c9f4	ldr	x8, [x8, #0x40]
000000000035c9f8	add	x1, sp, #0x20
000000000035c9fc	mov	x0, x20
000000000035ca00	blr	x8
000000000035ca04	ldr	x0, [x19, #0x1638]
000000000035ca08	ldr	x8, [x0]
000000000035ca0c	ldr	x8, [x8, #0x270]
000000000035ca10	blr	x8
000000000035ca14	str	xzr, [x19, #0x1638]
000000000035ca18	ldp	x29, x30, [sp, #0x60]
000000000035ca1c	ldp	x20, x19, [sp, #0x50]
000000000035ca20	ldp	x22, x21, [sp, #0x40]
000000000035ca24	ldp	x24, x23, [sp, #0x30]
000000000035ca28	add	sp, sp, #0x70
000000000035ca2c	ret
```

### `Page::ClearReactionIndex(CdSelection const&) const`

- **符号原名**：`__ZNK4Page18ClearReactionIndexERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
0000000000366f34	sub	sp, sp, #0x70
0000000000366f38	stp	x24, x23, [sp, #0x30]
0000000000366f3c	stp	x22, x21, [sp, #0x40]
0000000000366f40	stp	x20, x19, [sp, #0x50]
0000000000366f44	stp	x29, x30, [sp, #0x60]
0000000000366f48	add	x29, sp, #0x60
0000000000366f4c	mov	x19, x1
0000000000366f50	mov	x0, x1
0000000000366f54	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000366f58	ldr	x1, [x19, #0xa0]
0000000000366f5c	add	x20, sp, #0x18
0000000000366f60	add	x0, sp, #0x18
0000000000366f64	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000366f68	ldr	x23, [sp, #0x18]
0000000000366f6c	add	x22, x20, #0x8
0000000000366f70	cmp	x23, x22
0000000000366f74	b.eq	0x366fe4
0000000000366f78	adrp	x20, 700 ; 0x622000
0000000000366f7c	add	x20, x20, #0xc07 ; literal pool for: "ComponentID"
0000000000366f80	ldr	x21, [x23, #0x20]
0000000000366f84	mov	x0, sp
0000000000366f88	mov	x1, x20
0000000000366f8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000366f90	mov	x1, sp
0000000000366f94	mov	x0, x21
0000000000366f98	bl	__ZN8CDObject16RemoveAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000366f9c	ldrsb	w8, [sp, #0x17]
0000000000366fa0	tbz	w8, #0x1f, 0x366fac
0000000000366fa4	ldr	x0, [sp]
0000000000366fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000366fac	ldr	x9, [x23, #0x8]
0000000000366fb0	cbz	x9, 0x366fc4
0000000000366fb4	mov	x8, x9
0000000000366fb8	ldr	x9, [x9]
0000000000366fbc	cbnz	x9, 0x366fb4
0000000000366fc0	b	0x366fd8
0000000000366fc4	ldr	x8, [x23, #0x10]
0000000000366fc8	ldr	x9, [x8]
0000000000366fcc	cmp	x9, x23
0000000000366fd0	mov	x23, x8
0000000000366fd4	b.ne	0x366fc4
0000000000366fd8	mov	x23, x8
0000000000366fdc	cmp	x8, x22
0000000000366fe0	b.ne	0x366f80
0000000000366fe4	mov	x0, x19
0000000000366fe8	bl	__ZNK11CdSelection23RefreshCachedPropertiesEv
0000000000366fec	ldr	x1, [x19, #0xe8]
0000000000366ff0	mov	x19, sp
0000000000366ff4	mov	x0, sp
0000000000366ff8	bl	__ZNSt3__13setIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000366ffc	ldr	x20, [sp]
0000000000367000	add	x19, x19, #0x8
0000000000367004	cmp	x20, x19
0000000000367008	b.eq	0x367050
000000000036700c	ldr	x0, [x20, #0x20]
0000000000367010	mov	w1, #0x16
0000000000367014	bl	__ZN18CDChemicalProperty18RemovePropertyTypeE23CDXChemicalPropertyType
0000000000367018	ldr	x9, [x20, #0x8]
000000000036701c	cbz	x9, 0x367030
0000000000367020	mov	x8, x9
0000000000367024	ldr	x9, [x9]
0000000000367028	cbnz	x9, 0x367020
000000000036702c	b	0x367044
0000000000367030	ldr	x8, [x20, #0x10]
0000000000367034	ldr	x9, [x8]
0000000000367038	cmp	x9, x20
000000000036703c	mov	x20, x8
0000000000367040	b.ne	0x367030
0000000000367044	mov	x20, x8
0000000000367048	cmp	x8, x19
000000000036704c	b.ne	0x36700c
0000000000367050	ldr	x1, [sp, #0x8]
0000000000367054	mov	x0, sp
0000000000367058	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000036705c	ldr	x1, [sp, #0x20]
0000000000367060	add	x0, sp, #0x18
0000000000367064	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000367068	ldp	x29, x30, [sp, #0x60]
000000000036706c	ldp	x20, x19, [sp, #0x50]
0000000000367070	ldp	x22, x21, [sp, #0x40]
0000000000367074	ldp	x24, x23, [sp, #0x30]
0000000000367078	add	sp, sp, #0x70
000000000036707c	ret
0000000000367080	b	0x3670b0
0000000000367084	mov	x19, x0
0000000000367088	ldr	x1, [sp, #0x8]
000000000036708c	mov	x0, sp
0000000000367090	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000367094	b	0x3670b4
0000000000367098	mov	x19, x0
000000000036709c	ldrsb	w8, [sp, #0x17]
00000000003670a0	tbz	w8, #0x1f, 0x3670b4
00000000003670a4	ldr	x0, [sp]
00000000003670a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003670ac	b	0x3670b4
00000000003670b0	mov	x19, x0
00000000003670b4	ldr	x1, [sp, #0x20]
00000000003670b8	add	x0, sp, #0x18
00000000003670bc	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003670c0	mov	x0, x19
00000000003670c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::FindObjectTag(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK4Page13FindObjectTagERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
000000000035fb30	stp	x22, x21, [sp, #-0x30]!
000000000035fb34	stp	x20, x19, [sp, #0x10]
000000000035fb38	stp	x29, x30, [sp, #0x20]
000000000035fb3c	add	x29, sp, #0x20
000000000035fb40	add	x21, x0, #0xd0
000000000035fb44	ldr	x8, [x0, #0xc8]
000000000035fb48	cmp	x21, x8
000000000035fb4c	b.eq	0x35fca0
000000000035fb50	mov	x19, x1
000000000035fb54	mov	x20, x0
000000000035fb58	ldr	x8, [x21]
000000000035fb5c	mov	x11, x8
000000000035fb60	mov	x10, x21
000000000035fb64	cbz	x8, 0x35fb78
000000000035fb68	mov	x9, x11
000000000035fb6c	ldr	x11, [x11, #0x8]
000000000035fb70	cbnz	x11, 0x35fb68
000000000035fb74	b	0x35fb8c
000000000035fb78	ldr	x9, [x10, #0x10]
000000000035fb7c	ldr	x11, [x9]
000000000035fb80	cmp	x11, x10
000000000035fb84	mov	x10, x9
000000000035fb88	b.eq	0x35fb78
000000000035fb8c	ldr	x9, [x9, #0x20]
000000000035fb90	ldrb	w9, [x9, #0x3c]
000000000035fb94	cbz	w9, 0x35fc68
000000000035fb98	mov	x11, x8
000000000035fb9c	mov	x10, x21
000000000035fba0	cbz	x8, 0x35fbb4
000000000035fba4	mov	x9, x11
000000000035fba8	ldr	x11, [x11, #0x8]
000000000035fbac	cbnz	x11, 0x35fba4
000000000035fbb0	b	0x35fbc8
000000000035fbb4	ldr	x9, [x10, #0x10]
000000000035fbb8	ldr	x11, [x9]
000000000035fbbc	cmp	x11, x10
000000000035fbc0	mov	x10, x9
000000000035fbc4	b.eq	0x35fbb4
000000000035fbc8	ldr	x9, [x9, #0x20]
000000000035fbcc	ldr	x22, [x9, #0xb0]
000000000035fbd0	mov	x11, x8
000000000035fbd4	mov	x10, x21
000000000035fbd8	cbz	x8, 0x35fbec
000000000035fbdc	mov	x9, x11
000000000035fbe0	ldr	x11, [x11, #0x8]
000000000035fbe4	cbnz	x11, 0x35fbdc
000000000035fbe8	b	0x35fc00
000000000035fbec	ldr	x9, [x10, #0x10]
000000000035fbf0	ldr	x11, [x9]
000000000035fbf4	cmp	x11, x10
000000000035fbf8	mov	x10, x9
000000000035fbfc	b.eq	0x35fbec
000000000035fc00	ldr	x9, [x9, #0x20]
000000000035fc04	add	x9, x9, #0xb8
000000000035fc08	cmp	x22, x9
000000000035fc0c	b.eq	0x35fc68
000000000035fc10	ldr	x0, [x22, #0x20]
000000000035fc14	ldrb	w8, [x0, #0x3c]
000000000035fc18	cbz	w8, 0x35fc30
000000000035fc1c	ldr	x8, [x0]
000000000035fc20	ldr	x8, [x8, #0x280]
000000000035fc24	mov	x1, x19
000000000035fc28	blr	x8
000000000035fc2c	cbnz	w0, 0x35fca8
000000000035fc30	ldr	x8, [x22, #0x8]
000000000035fc34	cbz	x8, 0x35fc48
000000000035fc38	mov	x9, x8
000000000035fc3c	ldr	x8, [x8]
000000000035fc40	cbnz	x8, 0x35fc38
000000000035fc44	b	0x35fc5c
000000000035fc48	ldr	x9, [x22, #0x10]
000000000035fc4c	ldr	x8, [x9]
000000000035fc50	cmp	x8, x22
000000000035fc54	mov	x22, x9
000000000035fc58	b.ne	0x35fc48
000000000035fc5c	ldr	x8, [x21]
000000000035fc60	mov	x22, x9
000000000035fc64	b	0x35fbd0
000000000035fc68	cbz	x8, 0x35fc7c
000000000035fc6c	mov	x9, x8
000000000035fc70	ldr	x8, [x8, #0x8]
000000000035fc74	cbnz	x8, 0x35fc6c
000000000035fc78	b	0x35fc90
000000000035fc7c	ldr	x9, [x21, #0x10]
000000000035fc80	ldr	x8, [x9]
000000000035fc84	cmp	x8, x21
000000000035fc88	mov	x21, x9
000000000035fc8c	b.eq	0x35fc7c
000000000035fc90	ldr	x8, [x20, #0xc8]
000000000035fc94	mov	x21, x9
000000000035fc98	cmp	x9, x8
000000000035fc9c	b.ne	0x35fb58
000000000035fca0	mov	x0, #0x0
000000000035fca4	b	0x35fcac
000000000035fca8	ldr	x0, [x22, #0x20]
000000000035fcac	ldp	x29, x30, [sp, #0x20]
000000000035fcb0	ldp	x20, x19, [sp, #0x10]
000000000035fcb4	ldp	x22, x21, [sp], #0x30
000000000035fcb8	ret
```

### `Page::SetAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN4Page13SetAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
000000000036720c	sub	sp, sp, #0x60
0000000000367210	stp	x26, x25, [sp, #0x10]
0000000000367214	stp	x24, x23, [sp, #0x20]
0000000000367218	stp	x22, x21, [sp, #0x30]
000000000036721c	stp	x20, x19, [sp, #0x40]
0000000000367220	stp	x29, x30, [sp, #0x50]
0000000000367224	add	x29, sp, #0x50
0000000000367228	mov	x19, x2
000000000036722c	mov	x20, x1
0000000000367230	mov	x22, x0
0000000000367234	add	x21, x0, #0x258
0000000000367238	mov	x0, x21
000000000036723c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000367240	add	x8, x22, #0x260
0000000000367244	cmp	x8, x0
0000000000367248	b.eq	0x3672b8
000000000036724c	ldrb	w8, [x0, #0x4f]
0000000000367250	sxtb	w9, w8
0000000000367254	ldr	x10, [x0, #0x40]
0000000000367258	cmp	w9, #0x0
000000000036725c	csel	x2, x10, x8, lt
0000000000367260	ldrb	w23, [x19, #0x17]
0000000000367264	sxtb	w25, w23
0000000000367268	ldr	x24, [x19, #0x8]
000000000036726c	cmp	w25, #0x0
0000000000367270	csel	x9, x24, x23, lt
0000000000367274	cmp	x2, x9
0000000000367278	b.ne	0x3672c4
000000000036727c	add	x9, x0, #0x38
0000000000367280	ldr	x10, [x19]
0000000000367284	cmp	w25, #0x0
0000000000367288	csel	x1, x10, x19, lt
000000000036728c	tbnz	w8, #0x7, 0x367368
0000000000367290	cbz	x2, 0x367328
0000000000367294	ldrb	w10, [x9]
0000000000367298	ldrb	w11, [x1]
000000000036729c	cmp	w10, w11
00000000003672a0	b.ne	0x3672c4
00000000003672a4	add	x9, x9, #0x1
00000000003672a8	add	x1, x1, #0x1
00000000003672ac	subs	x8, x8, #0x1
00000000003672b0	b.ne	0x367294
00000000003672b4	b	0x367328
00000000003672b8	ldrb	w23, [x19, #0x17]
00000000003672bc	ldr	x24, [x19, #0x8]
00000000003672c0	mov	x25, x23
00000000003672c4	sxtb	w8, w25
00000000003672c8	cmp	w8, #0x0
00000000003672cc	csel	x8, x24, x23, lt
00000000003672d0	cbz	x8, 0x367344
00000000003672d4	ldr	x23, [x22, #0x8]
00000000003672d8	mov	w0, #0x38
00000000003672dc	bl	0x5759bc ; symbol stub for: __Znwm
00000000003672e0	mov	x24, x0
00000000003672e4	mov	x1, x22
00000000003672e8	bl	__ZN25UndoModifyPageAnnotationsC2EP4Page
00000000003672ec	mov	x0, x23
00000000003672f0	mov	x1, x24
00000000003672f4	mov	w2, #0x1
00000000003672f8	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
00000000003672fc	str	x20, [sp, #0x8]
0000000000367300	adrp	x2, 787 ; 0x67a000
0000000000367304	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000367308	add	x3, sp, #0x8
000000000036730c	mov	x4, sp
0000000000367310	mov	x0, x21
0000000000367314	mov	x1, x20
0000000000367318	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000036731c	add	x0, x0, #0x38
0000000000367320	mov	x1, x19
0000000000367324	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000367328	ldp	x29, x30, [sp, #0x50]
000000000036732c	ldp	x20, x19, [sp, #0x40]
0000000000367330	ldp	x22, x21, [sp, #0x30]
0000000000367334	ldp	x24, x23, [sp, #0x20]
0000000000367338	ldp	x26, x25, [sp, #0x10]
000000000036733c	add	sp, sp, #0x60
0000000000367340	ret
0000000000367344	mov	x0, x22
0000000000367348	mov	x1, x20
000000000036734c	ldp	x29, x30, [sp, #0x50]
0000000000367350	ldp	x20, x19, [sp, #0x40]
0000000000367354	ldp	x22, x21, [sp, #0x30]
0000000000367358	ldp	x24, x23, [sp, #0x20]
000000000036735c	ldp	x26, x25, [sp, #0x10]
0000000000367360	add	sp, sp, #0x60
0000000000367364	b	__ZN4Page16RemoveAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000367368	ldr	x0, [x9]
000000000036736c	bl	0x575e84 ; symbol stub for: _memcmp
0000000000367370	cbnz	w0, 0x3672c4
0000000000367374	b	0x367328
0000000000367378	mov	x19, x0
000000000036737c	mov	x0, x24
0000000000367380	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000367384	mov	x0, x19
0000000000367388	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `Page::FindInterestingCenter() const`

- **符号原名**：`__ZNK4Page21FindInterestingCenterEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
000000000035b180	sub	sp, sp, #0x90
000000000035b184	stp	x22, x21, [sp, #0x60]
000000000035b188	stp	x20, x19, [sp, #0x70]
000000000035b18c	stp	x29, x30, [sp, #0x80]
000000000035b190	add	x29, sp, #0x80
000000000035b194	mov	x20, x0
000000000035b198	mov	x19, x8
000000000035b19c	movi.2d	v0, #0000000000000000
000000000035b1a0	stp	q0, q0, [sp, #0x40]
000000000035b1a4	ldr	x0, [x0, #0x1668]
000000000035b1a8	cbz	x0, 0x35b1c4
000000000035b1ac	ldr	x8, [x20, #0x1660]
000000000035b1b0	cbz	x8, 0x35b1c4
000000000035b1b4	ldr	x8, [x0]
000000000035b1b8	ldr	x9, [x8, #0x1d0]
000000000035b1bc	add	x8, sp, #0x40
000000000035b1c0	blr	x9
000000000035b1c4	add	x21, x20, #0x2b8
000000000035b1c8	mov	x0, x21
000000000035b1cc	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000035b1d0	cmp	w0, #0x1
000000000035b1d4	b.lt	0x35b1e8
000000000035b1d8	mov	x0, x21
000000000035b1dc	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
000000000035b1e0	ldp	q1, q0, [x0]
000000000035b1e4	stp	q1, q0, [sp, #0x40]
000000000035b1e8	mov	x21, #0xbdbb
000000000035b1ec	movk	x21, #0xd9d7, lsl #16
000000000035b1f0	movk	x21, #0x7cdf, lsl #32
000000000035b1f4	movk	x21, #0x3ddb, lsl #48
000000000035b1f8	str	x21, [sp, #0x20]
000000000035b1fc	add	x0, sp, #0x40
000000000035b200	add	x1, sp, #0x20
000000000035b204	bl	__ZNK2cs12RectTemplateIdE6IsNullERKd
000000000035b208	cbz	w0, 0x35b244
000000000035b20c	ldr	x8, [x20, #0x8]
000000000035b210	ldr	x9, [x8, #0x210]
000000000035b214	cbz	x9, 0x35b244
000000000035b218	add	x0, x8, #0x200
000000000035b21c	ldr	x8, [x0]
000000000035b220	ldr	x8, [x8, #0x20]
000000000035b224	ldr	x8, [x8, #0x70]
000000000035b228	cmp	x8, x20
000000000035b22c	b.ne	0x35b244
000000000035b230	add	x8, sp, #0x20
000000000035b234	mov	w1, #0x0
000000000035b238	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
000000000035b23c	ldp	q0, q1, [sp, #0x20]
000000000035b240	stp	q0, q1, [sp, #0x40]
000000000035b244	str	x21, [sp, #0x20]
000000000035b248	add	x0, sp, #0x40
000000000035b24c	add	x1, sp, #0x20
000000000035b250	bl	__ZNK2cs12RectTemplateIdE6IsNullERKd
000000000035b254	cbz	w0, 0x35b294
000000000035b258	add	x8, sp, #0x20
000000000035b25c	mov	x0, x20
000000000035b260	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000035b264	add	x0, x20, #0x518
000000000035b268	mov	x8, sp
000000000035b26c	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
000000000035b270	ldp	q0, q1, [sp, #0x20]
000000000035b274	ldp	q2, q3, [sp]
000000000035b278	fcmgt.2d	v4, v0, v2
000000000035b27c	bif.16b	v0, v2, v4
000000000035b280	fcmgt.2d	v2, v3, v1
000000000035b284	bif.16b	v1, v3, v2
000000000035b288	fcmgt.2d	v2, v1, v0
000000000035b28c	bif.16b	v1, v0, v2
000000000035b290	stp	q0, q1, [sp, #0x40]
000000000035b294	mov	x8, #0xbdbb
000000000035b298	movk	x8, #0xd9d7, lsl #16
000000000035b29c	movk	x8, #0x7cdf, lsl #32
000000000035b2a0	movk	x8, #0x3ddb, lsl #48
000000000035b2a4	str	x8, [sp, #0x20]
000000000035b2a8	add	x0, sp, #0x40
000000000035b2ac	add	x1, sp, #0x20
000000000035b2b0	bl	__ZNK2cs12RectTemplateIdE6IsNullERKd
000000000035b2b4	cbz	w0, 0x35b2cc
000000000035b2b8	add	x8, sp, #0x20
000000000035b2bc	mov	x0, x20
000000000035b2c0	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
000000000035b2c4	ldp	q0, q1, [sp, #0x20]
000000000035b2c8	stp	q0, q1, [sp, #0x40]
000000000035b2cc	ldp	q0, q1, [sp, #0x40]
000000000035b2d0	fadd.2d	v0, v0, v1
000000000035b2d4	fmov.2d	v1, #0.50000000
000000000035b2d8	fmul.2d	v0, v0, v1
000000000035b2dc	ext.16b	v0, v0, v0, #0x8
000000000035b2e0	str	q0, [x19]
000000000035b2e4	str	xzr, [x19, #0x10]
000000000035b2e8	ldp	x29, x30, [sp, #0x80]
000000000035b2ec	ldp	x20, x19, [sp, #0x70]
000000000035b2f0	ldp	x22, x21, [sp, #0x60]
000000000035b2f4	add	sp, sp, #0x90
000000000035b2f8	ret
```

