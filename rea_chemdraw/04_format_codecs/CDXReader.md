# 类反汇编规范：`CDXReader`

- **所属子系统**：`04_format_codecs`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：65

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXReader::DoesSourceMimeTypeSupportBondConnectivity()` | 58 | Complex |
| `CDXReader::IsMDLMimeType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 286 | Complex |
| `CDXReader::IsMDLV3000() const` | 96 | Complex |
| `CDXReader::IsMDLV2000() const` | 78 | Complex |
| `CDXReader::IsMDL() const` | 2 | Trivial/Inline |
| `CDXReader::GetMatrix(bool, bool) const` | 13 | Medium |
| `CDXReader::ApplyMatrix(cs::RectTemplate<double> const&, bool, bool) const` | 13 | Medium |
| `CDXReader::ApplyMatrix(cs::PointTemplate3D<double> const&, bool, bool) const` | 24 | Medium |
| `CDXReader::ConvertToPageCoords(int) const` | 7 | Medium |
| `CDXReader::ConvertToPageCoords(Point32 const&, bool, bool) const` | 30 | Medium |
| `CDXReader::ConvertToPageCoords(CDXPoint2D const&, bool, bool) const` | 30 | Medium |
| `CDXReader::ConvertToPageCoords(CDXPoint3D const&, bool, bool) const` | 34 | Complex |
| `CDXReader::ConvertToPageCoords(CDXRectangle const&, bool, bool) const` | 47 | Complex |
| `CDXReader::SaveIndex(CDObject*, ObjectIndex)` | 22 | Medium |
| `CDXReader::ForgetIndex(CDObject*)` | 35 | Complex |
| `CDXReader::FixIndexes()` | 135 | Complex |
| `CDXReader::BuildCDPage(CDXPage const*, Page*, bool, bool, bool*)` | 3886 | Complex |
| `CDXReader::CreateCDTitlesFromScratch(CDXObject const*, CDObjectSet<CDAtom>*)` | 393 | Complex |
| `CDXReader::CDXReader(Page*, FontConversionTable&, cs::MatrixTemplate2D<double> const&, bool, cs::MatrixTemplate2D<double> const&, bool, PastePreference, std::__1::map<int, CDAtom*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDAtom*>>>&, cs::PointTemplate3D<double> const&)` | 97 | Complex |
| `CDXReader::CDXReader(Page*, FontConversionTable&, cs::MatrixTemplate2D<double> const&, bool, cs::MatrixTemplate2D<double> const&, bool, PastePreference, std::__1::map<int, CDAtom*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDAtom*>>>&, cs::PointTemplate3D<double> const&)` | 3 | Trivial/Inline |
| `CDXReader::RepositionAltGroups(Page*)` | 427 | Complex |
| `CDXReader::BuildCDObject(CDXObject const*, Page*, bool, bool)` | 409 | Complex |
| `CDXReader::SetColor(CDXGraphicObject const*, CDObject*)` | 29 | Medium |
| `CDXReader::BuildCDTags(CDXObject const*, CDObject*, Page*, bool)` | 552 | Complex |
| `CDXReader::RetryCreationOfFailedBonds()` | 70 | Complex |
| `CDXReader::BuildCDReactionStep(CDXReactionStep const*, Page*, RxnReactionStep&)` | 525 | Complex |
| `CDXReader::BuildCDGroup(CDXGroup const*, Page*, bool)` | 225 | Complex |
| `CDXReader::BuildCDMolecule(CDXGroupOrFragment const*, Page*, bool)` | 880 | Complex |
| `CDXReader::BuildCDAtom(CDXNode const*, Page*, bool)` | 1613 | Complex |
| `CDXReader::BuildCDBond(CDXBond const*, Page*, bool)` | 609 | Complex |
| `CDXReader::BuildCDGraphic(CDXGraphic const*, Page*, bool)` | 445 | Complex |
| `CDXReader::BuildCDArrow(CDXArrow const*, Page*, bool)` | 370 | Complex |
| `CDXReader::BuildCDSpline(CDXCurve const*, Page*, bool)` | 121 | Complex |
| `CDXReader::BuildCDTitle(CDXText const*, Page*, bool, CDText*, bool)` | 875 | Complex |
| `CDXReader::UpdateNodeReference(CDXGroupOrFragment const*, Page*)` | 101 | Complex |
| `CDXReader::TranslateColor(short)` | 35 | Complex |
| `CDXReader::SetHighlightColor(CDXGraphicObject const&, CDObject&)` | 35 | Complex |
| `CDXReader::GetAttachmentAtomForBond(CDXNode const*, int) const` | 32 | Medium |
| `CDXReader::BuildCDBracket(CDXGraphic const*, Page*, bool)` | 223 | Complex |
| `CDXReader::BuildCDArrow(CDXGraphic const*, Page*, bool)` | 340 | Complex |
| `CDXReader::BuildCDSymbol(CDXGraphic const*, Page*, bool)` | 403 | Complex |
| `CDXReader::BuildCDRLogic(CDXRLogic const*, Page*, bool)` | 50 | Complex |
| `CDXReader::ReadCDXChemicalPropertyAsChildOfCDText(CDXChemicalProperty const&, CDText&, bool) const` | 198 | Complex |
| `CDXReader::BuildOneTag(CDXObjectTag*, Page*, bool)` | 110 | Complex |
| `CDXReader::BuildBandMarker(CDXBandMarker*, Page*, PlateItemBase*, bool)` | 79 | Complex |
| `CDXReader::BuildCDSequence(CDXSequence const*, Page*, bool)` | 88 | Complex |
| `CDXReader::BuildCDCrossReference(CDXCrossReference const*, Page*, bool)` | 97 | Complex |
| `CDXReader::BuildCDTable(CDXTable const*, Page*, bool)` | 700 | Complex |
| `CDXReader::BuildBorder(CDXBorder const*, Page*)` | 62 | Complex |
| `CDXReader::BuildPlateItem(CDXPlateItemBase const*, PlateLane*, bool)` | 142 | Complex |
| `CDXReader::BuildCDGEPPlate(CDXGEPPlate const*, Page*, bool)` | 407 | Complex |
| `CDXReader::BuildCDTLCPlate(CDXTLCPlate const*, Page*, bool)` | 356 | Complex |
| `CDXReader::BuildCDPlasmidMarker(CDXObject*, CDPlasmidMap*, CDPlasmidRegion*, Page*, bool)` | 108 | Complex |
| `CDXReader::BuildCDPlasmidMap(CDXPlasmidMap const*, Page*, bool)` | 578 | Complex |
| `CDXReader::BuildCDStoichiometryGrid(CDXStoichiometryGrid const*, Page*, bool)` | 369 | Complex |
| `CDXReader::BuildCDSpectrum(CDXSpectrum const*, Page*, bool)` | 199 | Complex |
| `CDXReader::BuildCDBioShape(CDXBioShape const*, Page*, bool)` | 668 | Complex |
| `CDXReader::BuildCDAltGroup(CDXNamedAlternativeGroup const*, Page*, bool)` | 882 | Complex |
| `CDXReader::DoReadCDX(CDXEmbeddedObject const*, CDPictLikeThing*, Page*, bool)` | 55 | Complex |
| `CDXReader::GetInternalRectangle(CDXEmbeddedObject const*, CDPictLikeThing*, bool)` | 54 | Complex |
| `CDXReader::BuildCDPicture(CDXEmbeddedObject const*, Page*, bool)` | 106 | Complex |
| `CDXReader::~CDXReader()` | 1 | Trivial/Inline |
| `CDXReader::~CDXReader()` | 5 | Medium |
| `CDXReader::~CDXReader()` | 87 | Complex |
| `CDXReader::SCreate(Page*, FontConversionTable&, cs::MatrixTemplate2D<double> const&, bool, cs::MatrixTemplate2D<double> const&, bool, PastePreference, std::__1::map<int, CDAtom*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDAtom*>>>&, cs::PointTemplate3D<double> const&)` | 49 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXReader::BuildCDPage(CDXPage const*, Page*, bool, bool, bool*)`

- **符号原名**：`__ZN9CDXReader11BuildCDPageEPK7CDXPageP4PagebbPb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：3886 行

```asm
00000000003f70d0	stp	d9, d8, [sp, #-0x70]!
00000000003f70d4	stp	x28, x27, [sp, #0x10]
00000000003f70d8	stp	x26, x25, [sp, #0x20]
00000000003f70dc	stp	x24, x23, [sp, #0x30]
00000000003f70e0	stp	x22, x21, [sp, #0x40]
00000000003f70e4	stp	x20, x19, [sp, #0x50]
00000000003f70e8	stp	x29, x30, [sp, #0x60]
00000000003f70ec	add	x29, sp, #0x60
00000000003f70f0	sub	sp, sp, #0x3a0
00000000003f70f4	mov	x22, x5
00000000003f70f8	mov	x25, x4
00000000003f70fc	str	w3, [sp, #0x54]
00000000003f7100	ldr	x8, [x0, #0x10]
00000000003f7104	str	x8, [sp, #0x30]
00000000003f7108	stp	x2, x0, [sp, #0x78]
00000000003f710c	str	x2, [x0, #0x10]
00000000003f7110	ldr	x8, [x0, #0x1a0]
00000000003f7114	str	x8, [x0, #0x1a8]
00000000003f7118	str	x1, [sp, #0x48]
00000000003f711c	ldr	x0, [x1, #0x28]
00000000003f7120	cbz	x0, 0x3f713c
00000000003f7124	adrp	x1, 643 ; 0x67a000
00000000003f7128	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003f712c	adrp	x2, 643 ; 0x67a000
00000000003f7130	ldr	x2, [x2, #0x748] ; literal pool symbol address: __ZTI11CDXDocument
00000000003f7134	mov	x3, #0x0
00000000003f7138	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003f713c	tbnz	w25, #0x0, 0x3f7150
00000000003f7140	ldr	x8, [sp, #0x78]
00000000003f7144	ldr	x8, [x8, #0x8]
00000000003f7148	ldr	x9, [x8, #0x1c0]
00000000003f714c	str	x9, [x8, #0x1c8]
00000000003f7150	str	w25, [sp, #0x50]
00000000003f7154	cbz	x0, 0x3f725c
00000000003f7158	add	x21, x0, #0x178
00000000003f715c	adrp	x8, 730 ; 0x6d1000
00000000003f7160	add	x8, x8, #0xc30
00000000003f7164	cmp	x21, x8
00000000003f7168	b.eq	0x3f7190
00000000003f716c	ldp	x1, x2, [x0, #0x178]
00000000003f7170	sub	x8, x2, x1
00000000003f7174	asr	x8, x8, #1
00000000003f7178	mov	x9, #-0x5555555555555556
00000000003f717c	movk	x9, #0xaaab
00000000003f7180	mul	x3, x8, x9
00000000003f7184	adrp	x0, 730 ; 0x6d1000
00000000003f7188	add	x0, x0, #0xc30
00000000003f718c	bl	__ZNSt3__16vectorI8CDXColorNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000003f7190	mov	w19, #0x0
00000000003f7194	ldr	x8, [sp, #0x80]
00000000003f7198	add	x23, x8, #0x140
00000000003f719c	sub	x20, x29, #0x88
00000000003f71a0	adrp	x24, 643 ; 0x67a000
00000000003f71a4	ldr	x24, [x24, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003f71a8	mov	x0, x21
00000000003f71ac	bl	0x574bb8 ; symbol stub for: __ZNK13CDXColorTable9NumColorsEv
00000000003f71b0	cmp	w19, w0
00000000003f71b4	b.hs	0x3f725c
00000000003f71b8	and	w1, w19, #0xffff
00000000003f71bc	mov	x0, x21
00000000003f71c0	bl	0x574bac ; symbol stub for: __ZNK13CDXColorTable8GetColorEt
00000000003f71c4	mov	x1, x0
00000000003f71c8	add	x0, sp, #0xc0
00000000003f71cc	bl	__ZN7CDColorC1ERK8CDXColor
00000000003f71d0	sturh	w19, [x29, #-0x88]
00000000003f71d4	str	x20, [sp, #0x88]
00000000003f71d8	sub	x1, x29, #0x88
00000000003f71dc	add	x3, sp, #0x88
00000000003f71e0	sub	x4, x29, #0xa0
00000000003f71e4	mov	x0, x23
00000000003f71e8	mov	x2, x24
00000000003f71ec	bl	__ZNSt3__16__treeINS_12__value_typeIs7CDColorEENS_19__map_value_compareIsS3_NS_4lessIsEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIsJRKNS_21piecewise_construct_tENS_5tupleIJOsEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003f71f0	ldr	q0, [sp, #0xc0]
00000000003f71f4	str	q0, [x0, #0x20]
00000000003f71f8	tbnz	w25, #0x0, 0x3f7254
00000000003f71fc	ldr	x8, [sp, #0x78]
00000000003f7200	ldr	x26, [x8, #0x8]
00000000003f7204	and	w1, w19, #0xffff
00000000003f7208	mov	x0, x21
00000000003f720c	bl	0x574bac ; symbol stub for: __ZNK13CDXColorTable8GetColorEt
00000000003f7210	mov	x1, x0
00000000003f7214	add	x0, sp, #0xc0
00000000003f7218	bl	__ZN7CDColorC1ERK8CDXColor
00000000003f721c	ldp	x25, x8, [x26, #0x1c8]
00000000003f7220	cmp	x25, x8
00000000003f7224	b.hs	0x3f7244
00000000003f7228	add	x1, sp, #0xc0
00000000003f722c	mov	x0, x25
00000000003f7230	bl	__ZN7CDColorC1ERKS_
00000000003f7234	add	x8, x25, #0x10
00000000003f7238	str	x8, [x26, #0x1c8]
00000000003f723c	ldr	w25, [sp, #0x50]
00000000003f7240	b	0x3f7254
00000000003f7244	add	x0, x26, #0x1c0
00000000003f7248	add	x1, sp, #0xc0
00000000003f724c	bl	__ZNSt3__16vectorI7CDColorNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
00000000003f7250	ldr	w25, [sp, #0x50]
00000000003f7254	add	w19, w19, #0x1
00000000003f7258	b	0x3f71a8
00000000003f725c	tbnz	w25, #0x0, 0x3f7534
00000000003f7260	ldr	x8, [sp, #0x78]
00000000003f7264	ldr	x0, [x8, #0x8]
00000000003f7268	ldr	x8, [sp, #0x48]
00000000003f726c	ldr	w1, [x8, #0x8]
00000000003f7270	bl	__ZNK12DocumentBase21GenerateValidObjectIDEi
00000000003f7274	ldr	x8, [sp, #0x78]
00000000003f7278	str	w0, [x8, #0x18]
00000000003f727c	ldr	x8, [x8, #0x10]
00000000003f7280	cbnz	x8, 0x3f74a8
00000000003f7284	ldr	x10, [sp, #0x48]
00000000003f7288	ldr	w8, [x10, #0xbc]
00000000003f728c	cbz	w8, 0x3f72d0
00000000003f7290	ldr	x8, [sp, #0x78]
00000000003f7294	ldr	x0, [x8, #0x8]
00000000003f7298	adrp	x8, 642 ; 0x679000
00000000003f729c	ldr	x8, [x8, #0x9a0] ; literal pool symbol address: __ZN7CDXPage13has_pageWidthE
00000000003f72a0	ldr	w9, [x8]
00000000003f72a4	ldr	w8, [x10, #0xf4]
00000000003f72a8	tst	w8, w9
00000000003f72ac	b.eq	0x3f72f8
00000000003f72b0	ldr	w9, [x10, #0x44]
00000000003f72b4	scvtf	d0, w9
00000000003f72b8	fmov	d1, #20.00000000
00000000003f72bc	fmul	d0, d0, d1
00000000003f72c0	mov	x9, #0x3ef0000000000000
00000000003f72c4	fmov	d1, x9
00000000003f72c8	fmul	d0, d0, d1
00000000003f72cc	b	0x3f72fc
00000000003f72d0	adrp	x8, 642 ; 0x679000
00000000003f72d4	ldr	x8, [x8, #0x9b0] ; literal pool symbol address: __ZN7CDXPage14has_widthPagesE
00000000003f72d8	ldr	w8, [x8]
00000000003f72dc	ldr	w9, [x10, #0xf4]
00000000003f72e0	tst	w9, w8
00000000003f72e4	b.eq	0x3f737c
00000000003f72e8	ldrsh	w8, [x10, #0xc2]
00000000003f72ec	cmp	w8, #0x1
00000000003f72f0	csinc	w8, w8, wzr, gt
00000000003f72f4	b	0x3f7380
00000000003f72f8	ldr	d0, [x0, #0x230]
00000000003f72fc	adrp	x9, 642 ; 0x679000
00000000003f7300	ldr	x9, [x9, #0x9a8] ; literal pool symbol address: __ZN7CDXPage14has_pageHeightE
00000000003f7304	ldr	w9, [x9]
00000000003f7308	tst	w9, w8
00000000003f730c	b.eq	0x3f7334
00000000003f7310	ldr	x9, [sp, #0x48]
00000000003f7314	ldr	w9, [x9, #0x48]
00000000003f7318	scvtf	d1, w9
00000000003f731c	fmov	d2, #20.00000000
00000000003f7320	fmul	d1, d1, d2
00000000003f7324	mov	x9, #0x3ef0000000000000
00000000003f7328	fmov	d2, x9
00000000003f732c	fmul	d1, d1, d2
00000000003f7330	b	0x3f7338
00000000003f7334	ldr	d1, [x0, #0x228]
00000000003f7338	adrp	x9, 642 ; 0x679000
00000000003f733c	ldr	x9, [x9, #0x9c8] ; literal pool symbol address: __ZN7CDXPage15has_pageOverlapE
00000000003f7340	ldr	w9, [x9]
00000000003f7344	tst	w9, w8
00000000003f7348	b.eq	0x3f7370
00000000003f734c	ldr	x8, [sp, #0x48]
00000000003f7350	ldr	w8, [x8, #0x54]
00000000003f7354	scvtf	d2, w8
00000000003f7358	fmov	d3, #20.00000000
00000000003f735c	fmul	d2, d2, d3
00000000003f7360	mov	x8, #0x3ef0000000000000
00000000003f7364	fmov	d3, x8
00000000003f7368	fmul	d2, d2, d3
00000000003f736c	b	0x3f7374
00000000003f7370	movi	d2, #0000000000000000
00000000003f7374	bl	__ZN12DocumentBase15SetSizeAsPosterEddd
00000000003f7378	b	0x3f73bc
00000000003f737c	mov	w8, #0x1
00000000003f7380	adrp	x10, 642 ; 0x679000
00000000003f7384	ldr	x10, [x10, #0x9c0] ; literal pool symbol address: __ZN7CDXPage15has_heightPagesE
00000000003f7388	ldr	w10, [x10]
00000000003f738c	tst	w10, w9
00000000003f7390	b.eq	0x3f73a8
00000000003f7394	ldr	x9, [sp, #0x48]
00000000003f7398	ldrsh	w9, [x9, #0xc0]
00000000003f739c	cmp	w9, #0x1
00000000003f73a0	csinc	w2, w9, wzr, gt
00000000003f73a4	b	0x3f73ac
00000000003f73a8	mov	w2, #0x1
00000000003f73ac	ldr	x9, [sp, #0x78]
00000000003f73b0	ldr	x0, [x9, #0x8]
00000000003f73b4	mov	x1, x8
00000000003f73b8	bl	__ZN12DocumentBase14SetSizeInPagesEjj
00000000003f73bc	adrp	x8, 642 ; 0x679000
00000000003f73c0	ldr	x8, [x8, #0x9e0] ; literal pool symbol address: __ZN7CDXPage18has_headerPositionE
00000000003f73c4	ldr	w9, [x8]
00000000003f73c8	ldr	x11, [sp, #0x48]
00000000003f73cc	ldr	w8, [x11, #0xf4]
00000000003f73d0	adrp	x10, 401 ; 0x588000
00000000003f73d4	ldr	d0, [x10, #0x3c0]
00000000003f73d8	fmov	d1, d0
00000000003f73dc	tst	w8, w9
00000000003f73e0	b.eq	0x3f7400
00000000003f73e4	ldr	w9, [x11, #0x4c]
00000000003f73e8	scvtf	d1, w9
00000000003f73ec	fmov	d2, #20.00000000
00000000003f73f0	fmul	d1, d1, d2
00000000003f73f4	mov	x9, #0x3ef0000000000000
00000000003f73f8	fmov	d2, x9
00000000003f73fc	fmul	d1, d1, d2
00000000003f7400	ldr	x9, [sp, #0x78]
00000000003f7404	ldr	x9, [x9, #0x8]
00000000003f7408	str	d1, [x9, #0x148]
00000000003f740c	adrp	x10, 642 ; 0x679000
00000000003f7410	ldr	x10, [x10, #0x9d8] ; literal pool symbol address: __ZN7CDXPage18has_footerPositionE
00000000003f7414	ldr	w10, [x10]
00000000003f7418	tst	w10, w8
00000000003f741c	b.eq	0x3f7440
00000000003f7420	ldr	x10, [sp, #0x48]
00000000003f7424	ldr	w10, [x10, #0x50]
00000000003f7428	scvtf	d0, w10
00000000003f742c	fmov	d1, #20.00000000
00000000003f7430	fmul	d0, d0, d1
00000000003f7434	mov	x10, #0x3ef0000000000000
00000000003f7438	fmov	d1, x10
00000000003f743c	fmul	d0, d0, d1
00000000003f7440	str	d0, [x9, #0x168]
00000000003f7444	adrp	x10, 642 ; 0x679000
00000000003f7448	ldr	x10, [x10, #0x9e8] ; literal pool symbol address: __ZN7CDXPage18has_printTrimMarksE
00000000003f744c	ldr	w10, [x10]
00000000003f7450	tst	w10, w8
00000000003f7454	ldr	x10, [sp, #0x48]
00000000003f7458	b.eq	0x3f7464
00000000003f745c	ldrb	w8, [x10, #0xb8]
00000000003f7460	strb	w8, [x9, #0x140]
00000000003f7464	add	x1, x10, #0x58
00000000003f7468	add	x0, x9, #0x150
00000000003f746c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003f7470	ldr	x8, [sp, #0x48]
00000000003f7474	add	x1, x8, #0x88
00000000003f7478	ldr	x8, [sp, #0x78]
00000000003f747c	ldr	x8, [x8, #0x8]
00000000003f7480	add	x0, x8, #0x170
00000000003f7484	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003f7488	mov	w0, #0x5c
00000000003f748c	bl	__Z18IsFeatureAvailable7Feature
00000000003f7490	cbz	w0, 0x3f74a8
00000000003f7494	ldr	x8, [sp, #0x48]
00000000003f7498	ldr	w1, [x8, #0xe0]
00000000003f749c	cbz	w1, 0x3f74a8
00000000003f74a0	ldr	x0, [sp, #0x78]
00000000003f74a4	bl	__ZN4Page21SetRTISPageDefinitionE14PageDefinition
00000000003f74a8	adrp	x8, 642 ; 0x679000
00000000003f74ac	ldr	x8, [x8, #0x9b8] ; literal pool symbol address: __ZN7CDXPage15has_boundingBoxE
00000000003f74b0	ldr	w8, [x8]
00000000003f74b4	ldr	x10, [sp, #0x48]
; ... (truncated 3636 instructions)
```

### `CDXReader::BuildCDAtom(CDXNode const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader11BuildCDAtomEPK7CDXNodeP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1613 行

```asm
00000000003fe8b0	stp	d9, d8, [sp, #-0x70]!
00000000003fe8b4	stp	x28, x27, [sp, #0x10]
00000000003fe8b8	stp	x26, x25, [sp, #0x20]
00000000003fe8bc	stp	x24, x23, [sp, #0x30]
00000000003fe8c0	stp	x22, x21, [sp, #0x40]
00000000003fe8c4	stp	x20, x19, [sp, #0x50]
00000000003fe8c8	stp	x29, x30, [sp, #0x60]
00000000003fe8cc	add	x29, sp, #0x60
00000000003fe8d0	sub	sp, sp, #0x6e0
00000000003fe8d4	str	w3, [sp, #0x34]
00000000003fe8d8	str	x2, [sp, #0x38]
00000000003fe8dc	mov	x20, x1
00000000003fe8e0	mov	x22, x0
00000000003fe8e4	add	x28, sp, #0xf0
00000000003fe8e8	adrp	x8, 636 ; 0x67a000
00000000003fe8ec	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003fe8f0	ldr	x8, [x8]
00000000003fe8f4	stur	x8, [x29, #-0x78]
00000000003fe8f8	str	xzr, [sp, #0x458]
00000000003fe8fc	str	xzr, [sp, #0x450]
00000000003fe900	str	xzr, [sp, #0x460]
00000000003fe904	mov	w8, #0x1
00000000003fe908	strb	w8, [x0, #0x300]
00000000003fe90c	ldr	w8, [x1, #0xf0]
00000000003fe910	and	w19, w8, #0x1
00000000003fe914	tbz	w8, #0x0, 0x3fe944
00000000003fe918	add	x1, x20, #0x34
00000000003fe91c	add	x8, sp, #0x470
00000000003fe920	mov	x0, x22
00000000003fe924	ldr	w2, [sp, #0x34]
00000000003fe928	mov	w3, #0x0
00000000003fe92c	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
00000000003fe930	ldr	q0, [x28, #0x380]
00000000003fe934	str	q0, [x28, #0x360]
00000000003fe938	ldr	d0, [sp, #0x480]
00000000003fe93c	str	d0, [sp, #0x460]
00000000003fe940	ldr	w8, [x20, #0xf0]
00000000003fe944	tbz	w8, #0x1, 0x3fe998
00000000003fe948	add	x1, x20, #0x3c
00000000003fe94c	add	x8, sp, #0x470
00000000003fe950	mov	x0, x22
00000000003fe954	ldr	w2, [sp, #0x34]
00000000003fe958	mov	w3, #0x0
00000000003fe95c	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
00000000003fe960	ldr	q0, [x28, #0x380]
00000000003fe964	str	q0, [x28, #0x360]
00000000003fe968	ldr	d0, [sp, #0x480]
00000000003fe96c	str	d0, [sp, #0x460]
00000000003fe970	ldrb	w8, [x22, #0x260]
00000000003fe974	cbnz	w8, 0x3fe994
00000000003fe978	ldr	d1, [x22, #0x200]
00000000003fe97c	ldr	d2, [x22, #0x210]
00000000003fe980	fmul	d2, d2, d2
00000000003fe984	fmadd	d1, d1, d1, d2
00000000003fe988	fsqrt	d1, d1
00000000003fe98c	fmul	d0, d0, d1
00000000003fe990	str	d0, [sp, #0x460]
00000000003fe994	mov	w19, #0x1
00000000003fe998	ldp	x9, x8, [x22, #0x1a0]
00000000003fe99c	cmp	x9, x8
00000000003fe9a0	b.eq	0x3fe9ac
00000000003fe9a4	ldur	x2, [x8, #-0x8]
00000000003fe9a8	b	0x3fe9b0
00000000003fe9ac	mov	x2, #0x0
00000000003fe9b0	ldr	w3, [x20, #0x8]
00000000003fe9b4	add	x1, sp, #0x450
00000000003fe9b8	ldr	x0, [sp, #0x38]
00000000003fe9bc	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
00000000003fe9c0	mov	x21, x0
00000000003fe9c4	str	x0, [sp, #0x448]
00000000003fe9c8	ldr	x0, [x22, #0x30]
00000000003fe9cc	ldr	w8, [x20, #0x8]
00000000003fe9d0	str	w8, [sp, #0xf0]
00000000003fe9d4	add	x8, sp, #0xf0
00000000003fe9d8	str	x8, [sp, #0x470]
00000000003fe9dc	adrp	x2, 636 ; 0x67a000
00000000003fe9e0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fe9e4	add	x1, sp, #0xf0
00000000003fe9e8	add	x3, sp, #0x470
00000000003fe9ec	add	x4, sp, #0x60
00000000003fe9f0	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003fe9f4	str	x21, [x0, #0x28]
00000000003fe9f8	tbnz	w19, #0x0, 0x3fea14
00000000003fe9fc	add	x0, x22, #0x308
00000000003fea00	ldr	x8, [sp, #0x448]
00000000003fea04	str	x8, [sp, #0x470]
00000000003fea08	add	x1, sp, #0x470
00000000003fea0c	add	x2, sp, #0x470
00000000003fea10	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003fea14	ldrsb	w8, [x20, #0x16c]
00000000003fea18	cmp	w8, #0x1
00000000003fea1c	b.lt	0x3fea2c
00000000003fea20	and	w8, w8, #0xff
00000000003fea24	ldr	x9, [sp, #0x448]
00000000003fea28	str	w8, [x9, #0x13c]
00000000003fea2c	ldrb	w8, [x20, #0xf0]
00000000003fea30	tbz	w8, #0x3, 0x3fea74
00000000003fea34	ldr	x8, [sp, #0x448]
00000000003fea38	ldrh	w9, [x20, #0x58]
00000000003fea3c	str	w9, [sp, #0xf0]
00000000003fea40	mov	w9, #0x1
00000000003fea44	strb	w9, [x22, #0x32d]
00000000003fea48	ldr	x19, [x8, #0xe0]
00000000003fea4c	add	x0, x22, #0x188
00000000003fea50	add	x8, sp, #0xf0
00000000003fea54	str	x8, [sp, #0x470]
00000000003fea58	adrp	x2, 636 ; 0x67a000
00000000003fea5c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fea60	add	x1, sp, #0xf0
00000000003fea64	add	x3, sp, #0x470
00000000003fea68	add	x4, sp, #0x60
00000000003fea6c	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003fea70	str	x19, [x0, #0x28]
00000000003fea74	ldr	w0, [x20, #0x17c]
00000000003fea78	cmp	w0, #0x6
00000000003fea7c	b.ne	0x3feaa4
00000000003fea80	mov	x0, x22
00000000003fea84	ldr	x9, [x0, #0xd8]!
00000000003fea88	ldur	x8, [x0, #-0x8]
00000000003fea8c	cmp	x8, x9
00000000003fea90	b.eq	0x3feca8
00000000003fea94	ldr	x9, [sp, #0x448]
00000000003fea98	str	x9, [x8], #0x8
00000000003fea9c	str	x8, [x22, #0xd0]
00000000003feaa0	b	0x3feab0
00000000003feaa4	ldr	x19, [sp, #0x448]
00000000003feaa8	bl	__Z22ConvertCDXLabelDisplay15CDXLabelDisplay
00000000003feaac	str	w0, [x19, #0xf0]
00000000003feab0	ldrh	w8, [x20, #0x180]
00000000003feab4	cmp	w8, #0x42e
00000000003feab8	b.eq	0x3fead0
00000000003feabc	cmp	w8, #0x42f
00000000003feac0	b.ne	0x3feae0
00000000003feac4	ldr	x2, [sp, #0x448]
00000000003feac8	mov	w8, #0xb
00000000003feacc	b	0x3fead8
00000000003fead0	ldr	x2, [sp, #0x448]
00000000003fead4	mov	w8, #0xa
00000000003fead8	str	w8, [x2, #0xf0]
00000000003feadc	b	0x3feae4
00000000003feae0	ldr	x2, [sp, #0x448]
00000000003feae4	mov	x0, x22
00000000003feae8	mov	x1, x20
00000000003feaec	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
00000000003feaf0	ldr	x2, [sp, #0x448]
00000000003feaf4	mov	x0, x22
00000000003feaf8	mov	x1, x20
00000000003feafc	bl	__ZN9CDXReader17SetHighlightColorERK16CDXGraphicObjectR8CDObject
00000000003feb00	ldr	w8, [x20, #0x170]
00000000003feb04	cmp	w8, #0x7
00000000003feb08	b.ne	0x3feb54
00000000003feb0c	ldr	x19, [x20, #0x200]
00000000003feb10	cbz	x19, 0x3feb54
00000000003feb14	add	x0, x22, #0x158
00000000003feb18	add	x8, sp, #0x448
00000000003feb1c	str	x8, [sp, #0x470]
00000000003feb20	adrp	x2, 636 ; 0x67a000
00000000003feb24	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003feb28	add	x1, sp, #0x448
00000000003feb2c	add	x3, sp, #0x470
00000000003feb30	add	x4, sp, #0xf0
00000000003feb34	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000003feb38	add	x0, x0, #0x28
00000000003feb3c	cmp	x0, x19
00000000003feb40	b.eq	0x3feb54
00000000003feb44	ldp	x1, x2, [x19]
00000000003feb48	sub	x8, x2, x1
00000000003feb4c	asr	x3, x8, #2
00000000003feb50	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000003feb54	ldrh	w8, [x20, #0x14c]
00000000003feb58	cmp	w8, #0x423
00000000003feb5c	str	x22, [sp, #0x40]
00000000003feb60	b.eq	0x3feb80
00000000003feb64	cmp	w8, #0x435
00000000003feb68	b.eq	0x3feb8c
00000000003feb6c	cmp	w8, #0x436
00000000003feb70	b.ne	0x3feb9c
00000000003feb74	ldr	x0, [sp, #0x448]
00000000003feb78	mov	w8, #0x3
00000000003feb7c	b	0x3feb94
00000000003feb80	ldr	x0, [sp, #0x448]
00000000003feb84	mov	w8, #0x1
00000000003feb88	b	0x3feb94
00000000003feb8c	ldr	x0, [sp, #0x448]
00000000003feb90	mov	w8, #0x2
00000000003feb94	str	w8, [x0, #0x100]
00000000003feb98	b	0x3feba0
00000000003feb9c	ldr	x0, [sp, #0x448]
00000000003feba0	ldrb	w8, [x20, #0x14e]
00000000003feba4	strb	w8, [x0, #0x104]
00000000003feba8	ldr	w8, [x20, #0x154]
00000000003febac	strb	w8, [x0, #0x107]
00000000003febb0	ldr	w8, [x20, #0x150]
00000000003febb4	strb	w8, [x0, #0x106]
00000000003febb8	ldr	w8, [x20, #0x158]
00000000003febbc	strb	w8, [x0, #0x109]
00000000003febc0	ldr	w8, [x20, #0x15c]
00000000003febc4	strb	w8, [x0, #0x10a]
00000000003febc8	ldr	w8, [x20, #0x164]
00000000003febcc	strb	w8, [x0, #0x10b]
00000000003febd0	ldrb	w8, [x20, #0x160]
00000000003febd4	cmp	w8, #0x0
00000000003febd8	cset	w8, eq
00000000003febdc	strb	w8, [x0, #0x105]
00000000003febe0	ldrb	w8, [x20, #0x161]
00000000003febe4	strb	w8, [x0, #0x10c]
00000000003febe8	ldrb	w8, [x20, #0x162]
00000000003febec	strb	w8, [x0, #0x108]
00000000003febf0	ldr	w8, [x20, #0x258]
00000000003febf4	str	w8, [x0, #0x140]
00000000003febf8	ldrh	w8, [x20, #0x25c]
00000000003febfc	strh	w8, [x0, #0x144]
00000000003fec00	bl	__Z19CheckAtomPropertiesP6CDAtom
00000000003fec04	mov	x0, x20
00000000003fec08	mov	w1, #0x8006
00000000003fec0c	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003fec10	mov	x25, x0
00000000003fec14	mov	x24, x1
00000000003fec18	ldr	w8, [x20, #0x13c]
00000000003fec1c	str	x20, [sp, #0x28]
00000000003fec20	ldrb	w9, [x20, #0x25e]
00000000003fec24	stp	w9, w8, [sp, #0x20]
00000000003fec28	cmp	w8, #0xd
00000000003fec2c	b.hi	0x3fed00
00000000003fec30	mov	w8, #0x1
00000000003fec34	ldr	w10, [sp, #0x24]
00000000003fec38	lsl	w8, w8, w10
00000000003fec3c	mov	w9, #0x208f
00000000003fec40	tst	w8, w9
00000000003fec44	b.eq	0x3fecec
00000000003fec48	cmp	x25, x24
00000000003fec4c	b.ne	0x3fed00
00000000003fec50	ldr	x19, [sp, #0x28]
00000000003fec54	ldrsb	w8, [x19, #0x19f]
00000000003fec58	tbnz	w8, #0x1f, 0x3fee88
00000000003fec5c	and	x8, x8, #0xff
00000000003fec60	cbz	x8, 0x3fee90
00000000003fec64	add	x21, x19, #0x188
00000000003fec68	ldr	x0, [sp, #0x448]
00000000003fec6c	mov	x1, #0x0
00000000003fec70	bl	__ZN6CDAtom9MakeLabelEPK6CDText
00000000003fec74	mov	x23, x0
00000000003fec78	ldr	x8, [x0]
00000000003fec7c	ldr	x8, [x8, #0x480]
00000000003fec80	mov	x1, x21
00000000003fec84	mov	w2, #0x0
00000000003fec88	blr	x8
00000000003fec8c	ldrsh	w1, [x19, #0x252]
00000000003fec90	ldrsh	w8, [x19, #0x254]
00000000003fec94	cmp	w8, w1
; ... (truncated 1363 instructions)
```

### `CDXReader::BuildCDAltGroup(CDXNamedAlternativeGroup const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader15BuildCDAltGroupEPK24CDXNamedAlternativeGroupP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：882 行

```asm
0000000000409950	stp	d11, d10, [sp, #-0x80]!
0000000000409954	stp	d9, d8, [sp, #0x10]
0000000000409958	stp	x28, x27, [sp, #0x20]
000000000040995c	stp	x26, x25, [sp, #0x30]
0000000000409960	stp	x24, x23, [sp, #0x40]
0000000000409964	stp	x22, x21, [sp, #0x50]
0000000000409968	stp	x20, x19, [sp, #0x60]
000000000040996c	stp	x29, x30, [sp, #0x70]
0000000000409970	add	x29, sp, #0x70
0000000000409974	sub	sp, sp, #0x820
0000000000409978	mov	x20, x3
000000000040997c	mov	x23, x2
0000000000409980	mov	x22, x1
0000000000409984	mov	x21, x0
0000000000409988	ldr	w2, [x1, #0x8]
000000000040998c	mov	x0, x23
0000000000409990	mov	x1, #0x0
0000000000409994	bl	__ZN4Page12MakeAltGroupEPK10CDAltGroupi
0000000000409998	mov	x19, x0
000000000040999c	mov	x0, x22
00000000004099a0	mov	w1, #0x8006
00000000004099a4	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000004099a8	cmp	x0, x1
00000000004099ac	b.eq	0x409abc
00000000004099b0	ldr	x0, [x0, #0x28]
00000000004099b4	cbz	x0, 0x4099d8
00000000004099b8	adrp	x1, 625 ; 0x67a000
00000000004099bc	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000004099c0	adrp	x2, 625 ; 0x67a000
00000000004099c4	ldr	x2, [x2, #0x8a8] ; literal pool symbol address: __ZTI7CDXText
00000000004099c8	mov	x3, #0x0
00000000004099cc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004099d0	mov	x24, x0
00000000004099d4	b	0x4099dc
00000000004099d8	mov	x24, #0x0
00000000004099dc	mov	x0, x21
00000000004099e0	mov	x1, x24
00000000004099e4	mov	x2, x23
00000000004099e8	mov	x3, x20
00000000004099ec	mov	x4, x19
00000000004099f0	mov	w5, #0x0
00000000004099f4	bl	__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb
00000000004099f8	ldp	x9, x8, [x21, #0x1a0]
00000000004099fc	cmp	x9, x8
0000000000409a00	b.eq	0x409a0c
0000000000409a04	ldur	x1, [x8, #-0x8]
0000000000409a08	b	0x409a10
0000000000409a0c	mov	x1, #0x0
0000000000409a10	ldr	x8, [x19]
0000000000409a14	ldr	x8, [x8, #0x1a0]
0000000000409a18	mov	x0, x19
0000000000409a1c	blr	x8
0000000000409a20	ldrsb	w9, [x19, #0x107]
0000000000409a24	tbnz	w9, #0x1f, 0x409a38
0000000000409a28	add	x8, x19, #0xf0
0000000000409a2c	and	x9, x9, #0xff
0000000000409a30	cbnz	x9, 0x409a40
0000000000409a34	b	0x409a98
0000000000409a38	ldp	x8, x9, [x19, #0xf0]
0000000000409a3c	cbz	x9, 0x409a98
0000000000409a40	mov	x10, #0x0
0000000000409a44	mov	w11, #0x1
0000000000409a48	mov	x12, #0x2400
0000000000409a4c	movk	x12, #0x1, lsl #32
0000000000409a50	ldrb	w13, [x8, x10]
0000000000409a54	lsl	x14, x11, x13
0000000000409a58	and	x14, x14, x12
0000000000409a5c	cmp	x13, #0x3f
0000000000409a60	ccmp	x14, #0x0, #0x4, ls
0000000000409a64	b.eq	0x409a78
0000000000409a68	add	x10, x10, #0x1
0000000000409a6c	cmp	x9, x10
0000000000409a70	b.ne	0x409a50
0000000000409a74	b	0x409a98
0000000000409a78	cmn	x10, #0x1
0000000000409a7c	b.eq	0x409a98
0000000000409a80	cbz	x24, 0x409abc
0000000000409a84	ldrb	w8, [x24, #0xf0]
0000000000409a88	tst	w8, #0x1
0000000000409a8c	cset	w8, eq
0000000000409a90	str	w8, [sp, #0x4]
0000000000409a94	b	0x409ac0
0000000000409a98	mov	x0, x21
0000000000409a9c	mov	x1, x19
0000000000409aa0	bl	__ZN9CDXReader11ForgetIndexEP8CDObject
0000000000409aa4	ldr	x8, [x19]
0000000000409aa8	ldr	x8, [x8, #0x270]
0000000000409aac	mov	x0, x19
0000000000409ab0	blr	x8
0000000000409ab4	mov	x19, #0x0
0000000000409ab8	b	0x40a580
0000000000409abc	str	wzr, [sp, #0x4]
0000000000409ac0	ldr	x27, [x23, #0xd8]
0000000000409ac4	ldp	x28, x26, [x23, #0x20]
0000000000409ac8	mov	x0, x22
0000000000409acc	mov	w1, #0x8003
0000000000409ad0	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000409ad4	cmp	x0, x1
0000000000409ad8	b.eq	0x409b34
0000000000409adc	mov	x25, x0
0000000000409ae0	mov	x24, x1
0000000000409ae4	ldr	x1, [x25, #0x28]
0000000000409ae8	mov	x0, x21
0000000000409aec	mov	x2, x23
0000000000409af0	mov	x3, x20
0000000000409af4	mov	w4, #0x0
0000000000409af8	bl	__ZN9CDXReader13BuildCDObjectEPK9CDXObjectP4Pagebb
0000000000409afc	ldr	x9, [x25, #0x8]
0000000000409b00	cbz	x9, 0x409b14
0000000000409b04	mov	x8, x9
0000000000409b08	ldr	x9, [x9]
0000000000409b0c	cbnz	x9, 0x409b04
0000000000409b10	b	0x409b28
0000000000409b14	ldr	x8, [x25, #0x10]
0000000000409b18	ldr	x9, [x8]
0000000000409b1c	cmp	x9, x25
0000000000409b20	mov	x25, x8
0000000000409b24	b.ne	0x409b14
0000000000409b28	mov	x25, x8
0000000000409b2c	cmp	x8, x24
0000000000409b30	b.ne	0x409ae4
0000000000409b34	mov	x0, x22
0000000000409b38	mov	w1, #0x8002
0000000000409b3c	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000409b40	cmp	x0, x1
0000000000409b44	b.eq	0x409ba0
0000000000409b48	mov	x25, x0
0000000000409b4c	mov	x24, x1
0000000000409b50	ldr	x1, [x25, #0x28]
0000000000409b54	mov	x0, x21
0000000000409b58	mov	x2, x23
0000000000409b5c	mov	x3, x20
0000000000409b60	mov	w4, #0x0
0000000000409b64	bl	__ZN9CDXReader13BuildCDObjectEPK9CDXObjectP4Pagebb
0000000000409b68	ldr	x9, [x25, #0x8]
0000000000409b6c	cbz	x9, 0x409b80
0000000000409b70	mov	x8, x9
0000000000409b74	ldr	x9, [x9]
0000000000409b78	cbnz	x9, 0x409b70
0000000000409b7c	b	0x409b94
0000000000409b80	ldr	x8, [x25, #0x10]
0000000000409b84	ldr	x9, [x8]
0000000000409b88	cmp	x9, x25
0000000000409b8c	mov	x25, x8
0000000000409b90	b.ne	0x409b80
0000000000409b94	mov	x25, x8
0000000000409b98	cmp	x8, x24
0000000000409b9c	b.ne	0x409b50
0000000000409ba0	sub	x26, x26, x28
0000000000409ba4	mov	x0, x22
0000000000409ba8	mov	w1, #0x8007
0000000000409bac	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000409bb0	cmp	x0, x1
0000000000409bb4	b.eq	0x409c10
0000000000409bb8	mov	x25, x0
0000000000409bbc	mov	x24, x1
0000000000409bc0	ldr	x1, [x25, #0x28]
0000000000409bc4	mov	x0, x21
0000000000409bc8	mov	x2, x23
0000000000409bcc	mov	x3, x20
0000000000409bd0	mov	w4, #0x0
0000000000409bd4	bl	__ZN9CDXReader13BuildCDObjectEPK9CDXObjectP4Pagebb
0000000000409bd8	ldr	x9, [x25, #0x8]
0000000000409bdc	cbz	x9, 0x409bf0
0000000000409be0	mov	x8, x9
0000000000409be4	ldr	x9, [x9]
0000000000409be8	cbnz	x9, 0x409be0
0000000000409bec	b	0x409c04
0000000000409bf0	ldr	x8, [x25, #0x10]
0000000000409bf4	ldr	x9, [x8]
0000000000409bf8	cmp	x9, x25
0000000000409bfc	mov	x25, x8
0000000000409c00	b.ne	0x409bf0
0000000000409c04	mov	x25, x8
0000000000409c08	cmp	x8, x24
0000000000409c0c	b.ne	0x409bc0
0000000000409c10	sub	x8, x29, #0x90
0000000000409c14	add	x8, x8, #0x8
0000000000409c18	stp	xzr, xzr, [x29, #-0x88]
0000000000409c1c	stur	x8, [x29, #-0x90]
0000000000409c20	lsl	x8, x26, #29
0000000000409c24	ldp	x9, x10, [x23, #0x20]
0000000000409c28	add	x25, x9, x8, asr #29
0000000000409c2c	cmp	x25, x10
0000000000409c30	b.eq	0x409d8c
0000000000409c34	ldr	x0, [x25]
0000000000409c38	ldr	w8, [x0, #0xf0]
0000000000409c3c	cmp	w8, #0x10
0000000000409c40	b.ne	0x409d7c
0000000000409c44	ldr	w8, [x0, #0x138]
0000000000409c48	cmp	w8, #0x4
0000000000409c4c	ccmp	w8, #0x3, #0x4, ls
0000000000409c50	b.eq	0x409d7c
0000000000409c54	ldr	x8, [x0]
0000000000409c58	ldr	x9, [x8, #0x1f8]
0000000000409c5c	add	x8, sp, #0x5a8
0000000000409c60	blr	x9
0000000000409c64	ldr	d0, [sp, #0x5a8]
0000000000409c68	fcmp	d0, #0.0
0000000000409c6c	b.ne	0x409d7c
0000000000409c70	ldr	x0, [x25]
0000000000409c74	ldr	x8, [x0]
0000000000409c78	ldr	x9, [x8, #0x1f8]
0000000000409c7c	add	x8, sp, #0x338
0000000000409c80	blr	x9
0000000000409c84	ldr	d0, [sp, #0x340]
0000000000409c88	fcmp	d0, #0.0
0000000000409c8c	b.ne	0x409d7c
0000000000409c90	ldr	x8, [x25]
0000000000409c94	str	x8, [sp, #0x5a8]
0000000000409c98	sub	x0, x29, #0x90
0000000000409c9c	add	x1, sp, #0x5a8
0000000000409ca0	add	x2, sp, #0x5a8
0000000000409ca4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000409ca8	ldr	x0, [x25]
0000000000409cac	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000409cb0	ldp	x8, x9, [x0]
0000000000409cb4	cmp	x8, x9
0000000000409cb8	b.eq	0x409d0c
0000000000409cbc	ldr	x24, [x25]
0000000000409cc0	mov	x0, x24
0000000000409cc4	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000409cc8	ldr	x8, [x0]
0000000000409ccc	ldr	x8, [x8]
0000000000409cd0	ldr	x9, [x25]
0000000000409cd4	ldp	x10, x8, [x8, #0xf0]
0000000000409cd8	cmp	x8, x9
0000000000409cdc	csel	x11, x10, xzr, eq
0000000000409ce0	cmp	x10, x9
0000000000409ce4	csel	x0, x8, x11, eq
0000000000409ce8	ldr	x8, [x0]
0000000000409cec	ldr	x9, [x8, #0x1f8]
0000000000409cf0	add	x8, sp, #0x5a8
0000000000409cf4	blr	x9
0000000000409cf8	ldr	x8, [x24]
0000000000409cfc	ldr	x8, [x8, #0x200]
0000000000409d00	add	x1, sp, #0x5a8
0000000000409d04	mov	x0, x24
0000000000409d08	blr	x8
0000000000409d0c	ldr	x0, [x25]
0000000000409d10	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000409d14	ldr	x24, [x0]
0000000000409d18	ldr	x0, [x25]
0000000000409d1c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000409d20	ldr	x8, [x0, #0x8]
0000000000409d24	cmp	x24, x8
0000000000409d28	b.eq	0x409d7c
0000000000409d2c	ldr	x8, [x24]
0000000000409d30	str	x8, [sp, #0x5a8]
0000000000409d34	sub	x0, x29, #0x90
; ... (truncated 632 instructions)
```

### `CDXReader::BuildCDMolecule(CDXGroupOrFragment const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader15BuildCDMoleculeEPK18CDXGroupOrFragmentP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：880 行

```asm
00000000003fdaec	stp	x28, x27, [sp, #-0x60]!
00000000003fdaf0	stp	x26, x25, [sp, #0x10]
00000000003fdaf4	stp	x24, x23, [sp, #0x20]
00000000003fdaf8	stp	x22, x21, [sp, #0x30]
00000000003fdafc	stp	x20, x19, [sp, #0x40]
00000000003fdb00	stp	x29, x30, [sp, #0x50]
00000000003fdb04	add	x29, sp, #0x50
00000000003fdb08	sub	sp, sp, #0x1b0
00000000003fdb0c	mov	x24, x3
00000000003fdb10	mov	x23, x1
00000000003fdb14	mov	x21, x0
00000000003fdb18	ldr	w1, [x1, #0x8]
00000000003fdb1c	str	x2, [sp, #0x30]
00000000003fdb20	mov	x0, x2
00000000003fdb24	bl	__ZN4Page14MakeCDFragmentEi
00000000003fdb28	mov	x22, x0
00000000003fdb2c	add	x1, x21, #0x2e8
00000000003fdb30	add	x0, x0, #0x1e8
00000000003fdb34	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003fdb38	ldrb	w8, [x23, #0xf0]
00000000003fdb3c	tbz	w8, #0x3, 0x3fdb7c
00000000003fdb40	ldrh	w8, [x23, #0x58]
00000000003fdb44	stur	w8, [x29, #-0x78]
00000000003fdb48	mov	w8, #0x1
00000000003fdb4c	strb	w8, [x21, #0x32d]
00000000003fdb50	ldr	x19, [x22, #0xe0]
00000000003fdb54	add	x0, x21, #0x188
00000000003fdb58	sub	x8, x29, #0x78
00000000003fdb5c	str	x8, [sp, #0x58]
00000000003fdb60	adrp	x2, 637 ; 0x67a000
00000000003fdb64	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fdb68	sub	x1, x29, #0x78
00000000003fdb6c	add	x3, sp, #0x58
00000000003fdb70	add	x4, sp, #0x40
00000000003fdb74	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003fdb78	str	x19, [x0, #0x28]
00000000003fdb7c	adrp	x1, 637 ; 0x67a000
00000000003fdb80	ldr	x1, [x1, #0x858] ; literal pool symbol address: __ZTI18CDXGroupOrFragment
00000000003fdb84	adrp	x2, 637 ; 0x67a000
00000000003fdb88	ldr	x2, [x2, #0x750] ; literal pool symbol address: __ZTI11CDXFragment
00000000003fdb8c	mov	x0, x23
00000000003fdb90	mov	x3, #0x0
00000000003fdb94	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fdb98	mov	x25, x0
00000000003fdb9c	cbz	x0, 0x3fdbac
00000000003fdba0	ldrb	w1, [x25, #0x156]
00000000003fdba4	mov	x0, x22
00000000003fdba8	bl	__ZN10CDFragment15SetAsComplementEb
00000000003fdbac	ldp	x9, x8, [x21, #0x1a0]
00000000003fdbb0	cmp	x9, x8
00000000003fdbb4	b.eq	0x3fdbc0
00000000003fdbb8	ldur	x1, [x8, #-0x8]
00000000003fdbbc	b	0x3fdbc4
00000000003fdbc0	mov	x1, #0x0
00000000003fdbc4	ldr	x8, [x22]
00000000003fdbc8	ldr	x8, [x8, #0x1a0]
00000000003fdbcc	mov	x0, x22
00000000003fdbd0	blr	x8
00000000003fdbd4	ldp	x8, x9, [x21, #0x1a8]
00000000003fdbd8	cmp	x8, x9
00000000003fdbdc	str	x22, [sp, #0x18]
00000000003fdbe0	str	x25, [sp]
00000000003fdbe4	b.hs	0x3fdbf4
00000000003fdbe8	str	x22, [x8], #0x8
00000000003fdbec	str	x8, [x21, #0x1a8]
00000000003fdbf0	b	0x3fdc88
00000000003fdbf4	add	x20, x21, #0x1a0
00000000003fdbf8	ldr	x10, [x20]
00000000003fdbfc	sub	x8, x8, x10
00000000003fdc00	asr	x19, x8, #3
00000000003fdc04	add	x8, x19, #0x1
00000000003fdc08	lsr	x11, x8, #61
00000000003fdc0c	cbnz	x11, 0x3fe78c
00000000003fdc10	mov	x11, #0x7ffffffffffffff8
00000000003fdc14	sub	x9, x9, x10
00000000003fdc18	asr	x10, x9, #2
00000000003fdc1c	cmp	x10, x8
00000000003fdc20	csel	x8, x10, x8, hi
00000000003fdc24	cmp	x9, x11
00000000003fdc28	mov	x9, #0x1fffffffffffffff
00000000003fdc2c	csel	x1, x8, x9, lo
00000000003fdc30	cbz	x1, 0x3fdc40
00000000003fdc34	add	x0, x21, #0x1b0
00000000003fdc38	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16CDGroupLikeThingEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003fdc3c	b	0x3fdc44
00000000003fdc40	mov	x0, #0x0
00000000003fdc44	add	x10, x0, x19, lsl #3
00000000003fdc48	add	x9, x0, x1, lsl #3
00000000003fdc4c	mov	x8, x10
00000000003fdc50	str	x22, [x8], #0x8
00000000003fdc54	ldp	x11, x0, [x21, #0x1a0]
00000000003fdc58	cmp	x0, x11
00000000003fdc5c	b.eq	0x3fdc74
00000000003fdc60	ldr	x12, [x0, #-0x8]!
00000000003fdc64	str	x12, [x10, #-0x8]!
00000000003fdc68	cmp	x0, x11
00000000003fdc6c	b.ne	0x3fdc60
00000000003fdc70	ldr	x0, [x20]
00000000003fdc74	stp	x10, x8, [x21, #0x1a0]
00000000003fdc78	str	x9, [x21, #0x1b0]
00000000003fdc7c	cbz	x0, 0x3fdc88
00000000003fdc80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003fdc84	ldr	x8, [x21, #0x1a8]
00000000003fdc88	ldur	x20, [x8, #-0x8]
00000000003fdc8c	add	x0, x21, #0x68
00000000003fdc90	ldr	w8, [x23, #0x8]
00000000003fdc94	stur	w8, [x29, #-0x78]
00000000003fdc98	sub	x19, x29, #0x78
00000000003fdc9c	str	x19, [sp, #0x58]
00000000003fdca0	adrp	x2, 637 ; 0x67a000
00000000003fdca4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fdca8	sub	x1, x29, #0x78
00000000003fdcac	add	x3, sp, #0x58
00000000003fdcb0	add	x4, sp, #0x40
00000000003fdcb4	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDGroupLikeThingEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003fdcb8	str	x20, [x0, #0x28]
00000000003fdcbc	ldr	x8, [x21, #0x1a8]
00000000003fdcc0	ldur	x2, [x8, #-0x8]
00000000003fdcc4	str	x21, [sp, #0x38]
00000000003fdcc8	mov	x0, x21
00000000003fdccc	mov	x1, x23
00000000003fdcd0	ldr	x3, [sp, #0x30]
00000000003fdcd4	mov	x4, x24
00000000003fdcd8	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
00000000003fdcdc	str	x23, [sp, #0x20]
00000000003fdce0	mov	x0, x23
00000000003fdce4	mov	w1, #0x8004
00000000003fdce8	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003fdcec	cmp	x0, x1
00000000003fdcf0	b.eq	0x3fde1c
00000000003fdcf4	mov	x26, x0
00000000003fdcf8	mov	x20, x1
00000000003fdcfc	ldr	x8, [sp, #0x38]
00000000003fdd00	add	x21, x8, #0x18
00000000003fdd04	adrp	x22, 637 ; 0x67a000
00000000003fdd08	ldr	x22, [x22, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fdd0c	adrp	x25, 637 ; 0x67a000
00000000003fdd10	ldr	x25, [x25, #0x898] ; literal pool symbol address: __ZTI7CDXNode
00000000003fdd14	adrp	x27, 637 ; 0x67a000
00000000003fdd18	ldr	x27, [x27, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fdd1c	ldr	x0, [x26, #0x28]
00000000003fdd20	cbz	x0, 0x3fdde4
00000000003fdd24	mov	x1, x22
00000000003fdd28	mov	x2, x25
00000000003fdd2c	mov	x3, #0x0
00000000003fdd30	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fdd34	cbz	x0, 0x3fdde4
00000000003fdd38	mov	x28, x0
00000000003fdd3c	ldr	w8, [x0, #0x13c]
00000000003fdd40	cmp	w8, #0x1
00000000003fdd44	b.ne	0x3fdda4
00000000003fdd48	ldrh	w8, [x28, #0x140]
00000000003fdd4c	cbz	w8, 0x3fdda4
00000000003fdd50	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000003fdd54	ldrh	w8, [x28, #0x140]
00000000003fdd58	cbz	w8, 0x3fe6b0
00000000003fdd5c	ldp	x9, x10, [x0, #0x8]
00000000003fdd60	sub	x10, x10, x9
00000000003fdd64	lsr	x10, x10, #3
00000000003fdd68	mov	w11, #0xaf8b
00000000003fdd6c	movk	w11, #0x8af8, lsl #16
00000000003fdd70	mul	w10, w10, w11
00000000003fdd74	cmp	w10, w8
00000000003fdd78	b.le	0x3fe6b0
00000000003fdd7c	mov	w11, #0x118
00000000003fdd80	umaddl	x10, w8, w11, x9
00000000003fdd84	ldrsb	w10, [x10, #0x4f]
00000000003fdd88	tbnz	w10, #0x1f, 0x3fdd98
00000000003fdd8c	and	x8, x10, #0xff
00000000003fdd90	cbnz	x8, 0x3fdda4
00000000003fdd94	b	0x3fe6b0
00000000003fdd98	smaddl	x8, w8, w11, x9
00000000003fdd9c	ldr	x8, [x8, #0x40]
00000000003fdda0	cbz	x8, 0x3fe6b0
00000000003fdda4	ldp	x2, x0, [sp, #0x30]
00000000003fdda8	mov	x1, x28
00000000003fddac	mov	x3, x24
00000000003fddb0	bl	__ZN9CDXReader11BuildCDAtomEPK7CDXNodeP4Pageb
00000000003fddb4	mov	x23, x0
00000000003fddb8	ldr	x8, [x26, #0x28]
00000000003fddbc	ldr	w8, [x8, #0x8]
00000000003fddc0	stur	w8, [x29, #-0x78]
00000000003fddc4	str	x19, [sp, #0x58]
00000000003fddc8	sub	x1, x29, #0x78
00000000003fddcc	add	x3, sp, #0x58
00000000003fddd0	add	x4, sp, #0x40
00000000003fddd4	mov	x0, x21
00000000003fddd8	mov	x2, x27
00000000003fdddc	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003fdde0	str	x23, [x0, #0x28]
00000000003fdde4	ldr	x9, [x26, #0x8]
00000000003fdde8	cbz	x9, 0x3fddfc
00000000003fddec	mov	x8, x9
00000000003fddf0	ldr	x9, [x9]
00000000003fddf4	cbnz	x9, 0x3fddec
00000000003fddf8	b	0x3fde10
00000000003fddfc	ldr	x8, [x26, #0x10]
00000000003fde00	ldr	x9, [x8]
00000000003fde04	cmp	x9, x26
00000000003fde08	mov	x26, x8
00000000003fde0c	b.ne	0x3fddfc
00000000003fde10	mov	x26, x8
00000000003fde14	cmp	x8, x20
00000000003fde18	b.ne	0x3fdd1c
00000000003fde1c	ldr	x0, [sp, #0x20]
00000000003fde20	mov	w1, #0x8005
00000000003fde24	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003fde28	cmp	x0, x1
00000000003fde2c	b.eq	0x3fdf44
00000000003fde30	mov	x28, x0
00000000003fde34	mov	x20, x1
00000000003fde38	adrp	x21, 637 ; 0x67a000
00000000003fde3c	ldr	x21, [x21, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fde40	adrp	x22, 637 ; 0x67a000
00000000003fde44	ldr	x22, [x22, #0x890] ; literal pool symbol address: __ZTI7CDXBond
00000000003fde48	ldr	x8, [sp, #0x38]
00000000003fde4c	add	x26, x8, #0x18
00000000003fde50	sub	x19, x29, #0x78
00000000003fde54	adrp	x25, 637 ; 0x67a000
00000000003fde58	ldr	x25, [x25, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fde5c	ldr	x0, [x28, #0x28]
00000000003fde60	cbz	x0, 0x3fdf0c
00000000003fde64	mov	x1, x21
00000000003fde68	mov	x2, x22
00000000003fde6c	mov	x3, #0x0
00000000003fde70	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fde74	cbz	x0, 0x3fdf0c
00000000003fde78	mov	x1, x0
00000000003fde7c	ldp	x2, x0, [sp, #0x30]
00000000003fde80	mov	x3, x24
00000000003fde84	bl	__ZN9CDXReader11BuildCDBondEPK7CDXBondP4Pageb
00000000003fde88	cbz	x0, 0x3fdf0c
00000000003fde8c	mov	x23, x0
00000000003fde90	adrp	x1, 662 ; 0x693000
00000000003fde94	add	x1, x1, #0x818
00000000003fde98	adrp	x2, 667 ; 0x698000
00000000003fde9c	add	x2, x2, #0x948
00000000003fdea0	mov	x3, #0x0
00000000003fdea4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fdea8	cbz	x0, 0x3fe728
00000000003fdeac	mov	x27, x0
00000000003fdeb0	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000003fdeb4	tbnz	w0, #0x0, 0x3fdee0
00000000003fdeb8	ldr	x8, [x27, #0x30]
00000000003fdebc	cmp	x8, #0x0
00000000003fdec0	ldr	x9, [sp, #0x18]
00000000003fdec4	ccmp	x8, x9, #0x4, ne
00000000003fdec8	b.eq	0x3fdee0
00000000003fdecc	str	xzr, [sp, #0x18]
00000000003fded0	ldr	x8, [x23, #0x30]
; ... (truncated 630 instructions)
```

### `CDXReader::BuildCDTitle(CDXText const*, Page*, bool, CDText*, bool)`

- **符号原名**：`__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：875 行

```asm
0000000000401a08	sub	sp, sp, #0x160
0000000000401a0c	stp	d9, d8, [sp, #0xf0]
0000000000401a10	stp	x28, x27, [sp, #0x100]
0000000000401a14	stp	x26, x25, [sp, #0x110]
0000000000401a18	stp	x24, x23, [sp, #0x120]
0000000000401a1c	stp	x22, x21, [sp, #0x130]
0000000000401a20	stp	x20, x19, [sp, #0x140]
0000000000401a24	stp	x29, x30, [sp, #0x150]
0000000000401a28	add	x29, sp, #0x150
0000000000401a2c	cbz	x1, 0x401b0c
0000000000401a30	mov	x24, x4
0000000000401a34	mov	x20, x3
0000000000401a38	mov	x21, x2
0000000000401a3c	mov	x22, x1
0000000000401a40	mov	x26, x0
0000000000401a44	mov	x0, x1
0000000000401a48	bl	0x575200 ; symbol stub for: __ZNK7CDXText7GetTextEv
0000000000401a4c	ldrb	w8, [x0, #0x17]
0000000000401a50	sxtb	w9, w8
0000000000401a54	ldr	x10, [x0, #0x8]
0000000000401a58	cmp	w9, #0x0
0000000000401a5c	csel	x8, x10, x8, lt
0000000000401a60	cbz	x8, 0x401b04
0000000000401a64	ldr	x0, [x22, #0x28]
0000000000401a68	cbz	x0, 0x401ac0
0000000000401a6c	adrp	x1, 633 ; 0x67a000
0000000000401a70	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000401a74	adrp	x2, 633 ; 0x67a000
0000000000401a78	ldr	x2, [x2, #0x898] ; literal pool symbol address: __ZTI7CDXNode
0000000000401a7c	mov	x3, #0x0
0000000000401a80	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000401a84	cbz	x0, 0x401ac0
0000000000401a88	ldr	x8, [x26, #0x30]
0000000000401a8c	ldr	w9, [x0, #0x8]
0000000000401a90	str	w9, [sp, #0x50]
0000000000401a94	add	x9, sp, #0x50
0000000000401a98	str	x9, [sp, #0x78]
0000000000401a9c	adrp	x2, 633 ; 0x67a000
0000000000401aa0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000401aa4	add	x1, sp, #0x50
0000000000401aa8	add	x3, sp, #0x78
0000000000401aac	sub	x4, x29, #0xa0
0000000000401ab0	mov	x0, x8
0000000000401ab4	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000401ab8	ldr	x19, [x0, #0x28]
0000000000401abc	b	0x401ac4
0000000000401ac0	mov	x19, #0x0
0000000000401ac4	mov	x28, x24
0000000000401ac8	cbz	x24, 0x401b14
0000000000401acc	adrp	x1, 640 ; 0x681000
0000000000401ad0	add	x1, x1, #0xf18
0000000000401ad4	adrp	x2, 662 ; 0x697000
0000000000401ad8	add	x2, x2, #0x598
0000000000401adc	mov	x0, x28
0000000000401ae0	mov	x3, #0x0
0000000000401ae4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000401ae8	cbz	x0, 0x401bdc
0000000000401aec	add	x8, x28, #0x248
0000000000401af0	ldrsb	w9, [x28, #0x25f]
0000000000401af4	tbnz	w9, #0x1f, 0x401b48
0000000000401af8	cmp	w9, #0xc
0000000000401afc	b.eq	0x401b58
0000000000401b00	b	0x401bdc
0000000000401b04	ldrb	w8, [x22, #0x64]
0000000000401b08	cbz	w8, 0x401a64
0000000000401b0c	mov	x28, #0x0
0000000000401b10	b	0x402614
0000000000401b14	cbz	x19, 0x40269c
0000000000401b18	mov	x0, x19
0000000000401b1c	mov	x1, #0x0
0000000000401b20	bl	__ZN6CDAtom9MakeLabelEPK6CDText
0000000000401b24	mov	x28, x0
0000000000401b28	cbnz	x0, 0x401acc
0000000000401b2c	sub	x0, x29, #0x80
0000000000401b30	bl	__ZN7CDColorC1Ev
0000000000401b34	mov	w8, #0x1
0000000000401b38	str	w8, [sp, #0xc]
0000000000401b3c	mov	w8, #0x108
0000000000401b40	str	x8, [sp, #0x30]
0000000000401b44	b	0x401c38
0000000000401b48	ldr	x9, [x28, #0x250]
0000000000401b4c	cmp	x9, #0xc
0000000000401b50	b.ne	0x401bdc
0000000000401b54	ldr	x8, [x8]
0000000000401b58	ldr	x9, [x8]
0000000000401b5c	mov	x10, #0x7461
0000000000401b60	movk	x10, #0x6174, lsl #16
0000000000401b64	movk	x10, #0x6863, lsl #32
0000000000401b68	movk	x10, #0x6465, lsl #48
0000000000401b6c	eor	x9, x9, x10
0000000000401b70	ldr	w8, [x8, #0x8]
0000000000401b74	mov	w10, #0x6144
0000000000401b78	movk	w10, #0x6174, lsl #16
0000000000401b7c	eor	x8, x8, x10
0000000000401b80	orr	x8, x9, x8
0000000000401b84	cbnz	x8, 0x401bdc
0000000000401b88	ldr	w8, [x28, #0x240]
0000000000401b8c	cmp	w8, #0x2
0000000000401b90	b.ne	0x401bdc
0000000000401b94	add	x23, x26, #0x1e8
0000000000401b98	mov	x0, x28
0000000000401b9c	bl	__ZNK11CDObjectTag13GetInt32ValueEv
0000000000401ba0	str	w0, [sp, #0x50]
0000000000401ba4	add	x8, sp, #0x50
0000000000401ba8	str	x8, [sp, #0x78]
0000000000401bac	adrp	x2, 633 ; 0x67a000
0000000000401bb0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000401bb4	add	x1, sp, #0x50
0000000000401bb8	add	x3, sp, #0x78
0000000000401bbc	sub	x4, x29, #0xa0
0000000000401bc0	mov	x0, x23
0000000000401bc4	bl	__ZNSt3__16__treeINS_12__value_typeIi11CDObjectSetI11CDObjectTagEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000401bc8	add	x0, x0, #0x28
0000000000401bcc	str	x28, [sp, #0x78]
0000000000401bd0	add	x1, sp, #0x78
0000000000401bd4	add	x2, sp, #0x78
0000000000401bd8	bl	__ZNSt3__16__treeIP11CDObjectTag16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000401bdc	add	x0, x26, #0x50
0000000000401be0	ldr	w8, [x22, #0x8]
0000000000401be4	str	w8, [sp, #0x50]
0000000000401be8	add	x8, sp, #0x50
0000000000401bec	str	x8, [sp, #0x78]
0000000000401bf0	adrp	x2, 633 ; 0x67a000
0000000000401bf4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000401bf8	add	x1, sp, #0x50
0000000000401bfc	add	x3, sp, #0x78
0000000000401c00	sub	x4, x29, #0xa0
0000000000401c04	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDTextEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000401c08	str	x28, [x0, #0x28]
0000000000401c0c	add	x8, x28, #0x108
0000000000401c10	str	x8, [sp, #0x30]
0000000000401c14	sub	x0, x29, #0x80
0000000000401c18	bl	__ZN7CDColorC1Ev
0000000000401c1c	cbnz	x19, 0x401c34
0000000000401c20	ldr	x8, [x28]
0000000000401c24	ldr	x8, [x8, #0x440]
0000000000401c28	mov	x0, x28
0000000000401c2c	blr	x8
0000000000401c30	cbz	w0, 0x40263c
0000000000401c34	str	wzr, [sp, #0xc]
0000000000401c38	mov	x0, x21
0000000000401c3c	mov	w1, #0x81a
0000000000401c40	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000401c44	bl	__ZNK9CDVariant5AsIntEv
0000000000401c48	str	w0, [sp, #0x3c]
0000000000401c4c	mov	x0, x21
0000000000401c50	mov	w1, #0x81e
0000000000401c54	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000401c58	bl	__ZNK9CDVariant5AsIntEv
0000000000401c5c	orr	w8, w0, #0x60
0000000000401c60	str	w8, [sp, #0x4c]
0000000000401c64	mov	x0, x21
0000000000401c68	mov	w1, #0x81c
0000000000401c6c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000401c70	bl	__ZNK9CDVariant8AsDoubleEv
0000000000401c74	fmov	d8, d0
0000000000401c78	ldrb	w8, [x22, #0xf0]
0000000000401c7c	tbnz	w8, #0x4, 0x401c9c
0000000000401c80	cbz	x19, 0x401cb0
0000000000401c84	ldr	x8, [x19]
0000000000401c88	ldr	x9, [x8, #0x308]
0000000000401c8c	add	x8, sp, #0x78
0000000000401c90	mov	x0, x19
0000000000401c94	blr	x9
0000000000401c98	b	0x401cc0
0000000000401c9c	ldrsh	w1, [x22, #0x5a]
0000000000401ca0	add	x8, sp, #0x78
0000000000401ca4	mov	x0, x26
0000000000401ca8	bl	__ZN9CDXReader14TranslateColorEs
0000000000401cac	b	0x401cc0
0000000000401cb0	ldr	x8, [x28, #0x70]
0000000000401cb4	ldr	x0, [x8, #0x8]
0000000000401cb8	add	x8, sp, #0x78
0000000000401cbc	bl	__ZNK12DocumentBase18GetForegroundColorEv
0000000000401cc0	ldur	q0, [sp, #0x78]
0000000000401cc4	stur	q0, [x29, #-0x80]
0000000000401cc8	ldrb	w8, [x22, #0xf4]
0000000000401ccc	tbz	w8, #0x0, 0x401cd8
0000000000401cd0	ldrh	w8, [x22, #0x60]
0000000000401cd4	stur	w8, [x29, #-0x74]
0000000000401cd8	mov	x0, x22
0000000000401cdc	bl	0x575200 ; symbol stub for: __ZNK7CDXText7GetTextEv
0000000000401ce0	ldrsb	w8, [x0, #0x17]
0000000000401ce4	tbnz	w8, #0x1f, 0x401d00
0000000000401ce8	mov	x23, x19
0000000000401cec	ldr	q0, [x0]
0000000000401cf0	stur	q0, [x29, #-0xa0]
0000000000401cf4	ldr	x8, [x0, #0x10]
0000000000401cf8	stur	x8, [x29, #-0x90]
0000000000401cfc	b	0x401d10
0000000000401d00	mov	x23, x19
0000000000401d04	ldp	x1, x2, [x0]
0000000000401d08	sub	x0, x29, #0xa0
0000000000401d0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000401d10	adrp	x19, 631 ; 0x678000
0000000000401d14	ldr	x19, [x19, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
0000000000401d18	ldursb	w8, [x29, #-0x89]
0000000000401d1c	tbnz	w8, #0x1f, 0x401d30
0000000000401d20	and	x8, x8, #0xff
0000000000401d24	cbz	w8, 0x401d90
0000000000401d28	sub	x9, x29, #0xa0
0000000000401d2c	b	0x401d3c
0000000000401d30	ldur	x8, [x29, #-0x98]
0000000000401d34	cbz	x8, 0x401d90
0000000000401d38	ldur	x9, [x29, #-0xa0]
0000000000401d3c	add	x8, x8, x9
0000000000401d40	ldursb	w8, [x8, #-0x1]
0000000000401d44	and	x0, x8, #0xff
0000000000401d48	tbnz	w8, #0x1f, 0x401d5c
0000000000401d4c	add	x8, x19, x0, lsl #2
0000000000401d50	ldr	w8, [x8, #0x3c]
0000000000401d54	and	w0, w8, #0x4000
0000000000401d58	b	0x401d64
0000000000401d5c	mov	w1, #0x4000
0000000000401d60	bl	0x575a88 ; symbol stub for: ___maskrune
0000000000401d64	cbz	w0, 0x401d90
0000000000401d68	ldurb	w8, [x29, #-0x89]
0000000000401d6c	sxtb	w9, w8
0000000000401d70	ldur	x10, [x29, #-0x98]
0000000000401d74	cmp	w9, #0x0
0000000000401d78	csel	x8, x10, x8, lt
0000000000401d7c	sub	x1, x8, #0x1
0000000000401d80	sub	x0, x29, #0xa0
0000000000401d84	mov	x2, #-0x1
0000000000401d88	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
0000000000401d8c	b	0x401d18
0000000000401d90	str	x24, [sp, #0x10]
0000000000401d94	mov	x0, x22
0000000000401d98	bl	0x575200 ; symbol stub for: __ZNK7CDXText7GetTextEv
0000000000401d9c	stp	x23, x21, [sp, #0x18]
0000000000401da0	ldp	x9, x8, [x0, #0x18]
0000000000401da4	sub	x8, x8, x9
0000000000401da8	asr	x8, x8, #1
0000000000401dac	mov	x9, #0x6db7
0000000000401db0	movk	x9, #0xb6db, lsl #16
0000000000401db4	movk	x9, #0xdb6d, lsl #32
0000000000401db8	movk	x9, #0x6db6, lsl #48
0000000000401dbc	mul	x19, x8, x9
0000000000401dc0	cmp	w19, #0x1
0000000000401dc4	b.lt	0x401f98
0000000000401dc8	ldr	x8, [sp, #0x30]
0000000000401dcc	ldr	x8, [x8]
0000000000401dd0	mov	x27, x28
0000000000401dd4	str	x8, [x28, #0x110]
0000000000401dd8	add	x0, sp, #0xa0
0000000000401ddc	bl	__ZN7CDColorC1Ev
0000000000401de0	str	x22, [sp, #0x40]
0000000000401de4	str	w20, [sp, #0x8]
0000000000401de8	str	wzr, [sp, #0x78]
0000000000401dec	str	xzr, [sp, #0x80]
; ... (truncated 625 instructions)
```

### `CDXReader::BuildCDTable(CDXTable const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader12BuildCDTableEPK8CDXTableP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：700 行

```asm
0000000000405e98	sub	sp, sp, #0x160
0000000000405e9c	stp	d9, d8, [sp, #0xf0]
0000000000405ea0	stp	x28, x27, [sp, #0x100]
0000000000405ea4	stp	x26, x25, [sp, #0x110]
0000000000405ea8	stp	x24, x23, [sp, #0x120]
0000000000405eac	stp	x22, x21, [sp, #0x130]
0000000000405eb0	stp	x20, x19, [sp, #0x140]
0000000000405eb4	stp	x29, x30, [sp, #0x150]
0000000000405eb8	add	x29, sp, #0x150
0000000000405ebc	str	w3, [sp, #0x24]
0000000000405ec0	mov	x23, x2
0000000000405ec4	mov	x20, x1
0000000000405ec8	str	x0, [sp, #0x38]
0000000000405ecc	ldr	w1, [x1, #0x8]
0000000000405ed0	mov	x0, x2
0000000000405ed4	bl	__ZN4Page11MakeCDTableEi
0000000000405ed8	mov	x19, x0
0000000000405edc	mov	x0, x20
0000000000405ee0	mov	w1, #0x8001
0000000000405ee4	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000405ee8	mov	x26, x0
0000000000405eec	mov	x25, x1
0000000000405ef0	cmp	x0, x1
0000000000405ef4	b.eq	0x4060c0
0000000000405ef8	mov	x0, x19
0000000000405efc	bl	__ZN7CDTable10ClearPagesEv
0000000000405f00	ldr	x8, [x19, #0x108]
0000000000405f04	str	x8, [x19, #0x110]
0000000000405f08	ldr	x9, [x19, #0x118]
0000000000405f0c	cmp	x8, x9
0000000000405f10	b.hs	0x405f24
0000000000405f14	mov	x24, x20
0000000000405f18	str	xzr, [x8], #0x8
0000000000405f1c	str	x8, [x19, #0x110]
0000000000405f20	b	0x405f88
0000000000405f24	add	x0, x19, #0x118
0000000000405f28	mov	x10, #0x7ffffffffffffff8
0000000000405f2c	sub	x8, x9, x8
0000000000405f30	asr	x9, x8, #2
0000000000405f34	cmp	x9, #0x1
0000000000405f38	csinc	x9, x9, xzr, hi
0000000000405f3c	cmp	x8, x10
0000000000405f40	mov	x8, #0x1fffffffffffffff
0000000000405f44	csel	x1, x9, x8, lo
0000000000405f48	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000405f4c	mov	x8, x0
0000000000405f50	ldp	x0, x11, [x19, #0x108]
0000000000405f54	add	x9, x8, x1, lsl #3
0000000000405f58	mov	x10, x8
0000000000405f5c	str	xzr, [x10], #0x8
0000000000405f60	cmp	x11, x0
0000000000405f64	b.eq	0x405f74
0000000000405f68	ldr	d0, [x11, #-0x8]!
0000000000405f6c	str	d0, [x8, #-0x8]!
0000000000405f70	b	0x405f60
0000000000405f74	mov	x24, x20
0000000000405f78	stp	x8, x10, [x19, #0x108]
0000000000405f7c	str	x9, [x19, #0x118]
0000000000405f80	cbz	x0, 0x405f88
0000000000405f84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000405f88	mov	x21, x19
0000000000405f8c	ldr	x9, [x21, #0xf0]!
0000000000405f90	str	x9, [x21, #0x8]
0000000000405f94	mov	x20, x21
0000000000405f98	ldr	x10, [x20, #0x10]!
0000000000405f9c	cmp	x9, x10
0000000000405fa0	b.hs	0x405fb0
0000000000405fa4	str	xzr, [x9], #0x8
0000000000405fa8	str	x9, [x19, #0xf8]
0000000000405fac	b	0x406014
0000000000405fb0	mov	x8, #0x7ffffffffffffff8
0000000000405fb4	sub	x9, x10, x9
0000000000405fb8	asr	x10, x9, #2
0000000000405fbc	cmp	x10, #0x1
0000000000405fc0	csinc	x10, x10, xzr, hi
0000000000405fc4	cmp	x9, x8
0000000000405fc8	mov	x8, #0x1fffffffffffffff
0000000000405fcc	csel	x1, x10, x8, lo
0000000000405fd0	mov	x0, x20
0000000000405fd4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000405fd8	mov	x8, x0
0000000000405fdc	ldp	x0, x11, [x19, #0xf0]
0000000000405fe0	add	x10, x8, x1, lsl #3
0000000000405fe4	mov	x9, x8
0000000000405fe8	str	xzr, [x9], #0x8
0000000000405fec	cmp	x11, x0
0000000000405ff0	b.eq	0x406000
0000000000405ff4	ldr	d0, [x11, #-0x8]!
0000000000405ff8	str	d0, [x8, #-0x8]!
0000000000405ffc	b	0x405fec
0000000000406000	stp	x8, x9, [x19, #0xf0]
0000000000406004	str	x10, [x19, #0x100]
0000000000406008	cbz	x0, 0x406014
000000000040600c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000406010	ldp	x9, x10, [x19, #0xf8]
0000000000406014	cmp	x9, x10
0000000000406018	b.hs	0x406030
000000000040601c	mov	x8, #0x3ff0000000000000
0000000000406020	str	x8, [x9], #0x8
0000000000406024	str	x9, [x19, #0xf8]
0000000000406028	mov	x20, x24
000000000040602c	b	0x4060c0
0000000000406030	ldr	x0, [x21]
0000000000406034	sub	x8, x9, x0
0000000000406038	asr	x22, x8, #3
000000000040603c	add	x8, x22, #0x1
0000000000406040	lsr	x11, x8, #61
0000000000406044	cbnz	x11, 0x4068f0
0000000000406048	mov	x11, #0x7ffffffffffffff8
000000000040604c	sub	x10, x10, x0
0000000000406050	asr	x12, x10, #2
0000000000406054	cmp	x12, x8
0000000000406058	csel	x8, x12, x8, hi
000000000040605c	cmp	x10, x11
0000000000406060	mov	x10, #0x1fffffffffffffff
0000000000406064	csel	x1, x8, x10, lo
0000000000406068	cbz	x1, 0x406080
000000000040606c	mov	x0, x20
0000000000406070	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000406074	mov	x8, x0
0000000000406078	ldp	x0, x9, [x19, #0xf0]
000000000040607c	b	0x406084
0000000000406080	mov	x8, #0x0
0000000000406084	mov	x20, x24
0000000000406088	add	x10, x8, x22, lsl #3
000000000040608c	add	x8, x8, x1, lsl #3
0000000000406090	mov	x12, #0x3ff0000000000000
0000000000406094	mov	x11, x10
0000000000406098	str	x12, [x11], #0x8
000000000040609c	cmp	x9, x0
00000000004060a0	b.eq	0x4060b0
00000000004060a4	ldr	d0, [x9, #-0x8]!
00000000004060a8	str	d0, [x10, #-0x8]!
00000000004060ac	b	0x40609c
00000000004060b0	stp	x10, x11, [x19, #0xf0]
00000000004060b4	str	x8, [x19, #0x100]
00000000004060b8	cbz	x0, 0x4060c0
00000000004060bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004060c0	ldr	x21, [sp, #0x38]
00000000004060c4	mov	x0, x21
00000000004060c8	str	x20, [sp, #0x10]
00000000004060cc	mov	x1, x20
00000000004060d0	mov	x2, x19
00000000004060d4	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
00000000004060d8	ldr	x8, [x23, #0x8]
00000000004060dc	add	x1, x8, #0x200
00000000004060e0	stur	x1, [x29, #-0xa0]
00000000004060e4	sub	x8, x29, #0xa0
00000000004060e8	add	x0, x8, #0x8
00000000004060ec	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000004060f0	mov	w20, #0x1
00000000004060f4	sturb	w20, [x29, #-0x80]
00000000004060f8	add	x1, x21, #0x188
00000000004060fc	str	x1, [sp, #0x88]
0000000000406100	add	x8, sp, #0x88
0000000000406104	add	x0, x8, #0x8
0000000000406108	str	x1, [sp, #0x8]
000000000040610c	bl	__ZNSt3__13mapI11ObjectIndexyNS_4lessIS1_EENS_9allocatorINS_4pairIKS1_yEEEEEC2B8ue170006ERKS9_
0000000000406110	strb	w20, [sp, #0xa8]
0000000000406114	cmp	x26, x25
0000000000406118	b.eq	0x406394
000000000040611c	add	x9, x19, #0x108
0000000000406120	add	x8, x19, #0x118
0000000000406124	stp	x8, x9, [sp, #0x28]
0000000000406128	add	x28, x19, #0x120
000000000040612c	add	x8, x19, #0x130
0000000000406130	str	x8, [sp, #0x18]
0000000000406134	adrp	x20, 628 ; 0x67a000
0000000000406138	ldr	x20, [x20, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
000000000040613c	adrp	x24, 628 ; 0x67a000
0000000000406140	ldr	x24, [x24, #0x8a0] ; literal pool symbol address: __ZTI7CDXPage
0000000000406144	fmov.2d	v1, #20.00000000
0000000000406148	mov	x8, #0x3ef0000000000000
000000000040614c	dup.2d	v0, x8
0000000000406150	stp	q0, q1, [sp, #0x40]
0000000000406154	ldr	x0, [x26, #0x28]
0000000000406158	cbz	x0, 0x40635c
000000000040615c	mov	x1, x20
0000000000406160	mov	x2, x24
0000000000406164	mov	x3, #0x0
0000000000406168	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000040616c	cbz	x0, 0x40635c
0000000000406170	mov	x22, x0
0000000000406174	ldur	d0, [x0, #0xe4]
0000000000406178	sshll.2d	v0, v0, #0x0
000000000040617c	scvtf.2d	v0, v0
0000000000406180	ldp	q3, q2, [sp, #0x40]
0000000000406184	fmul.2d	v0, v0, v2
0000000000406188	fmul.2d	v0, v0, v3
000000000040618c	ldur	d1, [x0, #0xec]
0000000000406190	sshll.2d	v1, v1, #0x0
0000000000406194	scvtf.2d	v1, v1
0000000000406198	fmul.2d	v1, v1, v2
000000000040619c	fmul.2d	v1, v1, v3
00000000004061a0	stp	q0, q1, [sp, #0x60]
00000000004061a4	mov	w0, #0x1758
00000000004061a8	bl	0x5759bc ; symbol stub for: __Znwm
00000000004061ac	mov	x21, x0
00000000004061b0	ldr	x1, [x23, #0x8]
00000000004061b4	mov	x2, x19
00000000004061b8	bl	__ZN4PageC1EP11DocumentMacP7CDTable
00000000004061bc	add	x1, sp, #0x60
00000000004061c0	mov	x0, x21
00000000004061c4	bl	__ZN4Page13SetInternRectERKN2cs12RectTemplateIdEE
00000000004061c8	ldr	x8, [x21, #0x2b0]
00000000004061cc	ldr	x9, [x23, #0x2b0]
00000000004061d0	ldr	d0, [x9, #0x8]
00000000004061d4	ldr	d1, [x8, #0x8]
00000000004061d8	fdiv	d1, d0, d1
00000000004061dc	ldr	q2, [x8, #0x20]
00000000004061e0	fmul.2d	v2, v2, v1[0]
00000000004061e4	str	q2, [x8, #0x20]
00000000004061e8	ldr	d2, [x8, #0x30]
00000000004061ec	fmul	d1, d1, d2
00000000004061f0	str	d1, [x8, #0x30]
00000000004061f4	str	d0, [x8, #0x8]
00000000004061f8	ldp	x9, x8, [x19, #0x110]
00000000004061fc	cmp	x9, x8
0000000000406200	b.hs	0x406210
0000000000406204	str	xzr, [x9], #0x8
0000000000406208	str	x9, [x19, #0x110]
000000000040620c	b	0x40629c
0000000000406210	ldr	x10, [sp, #0x30]
0000000000406214	ldr	x0, [x10]
0000000000406218	sub	x10, x9, x0
000000000040621c	asr	x27, x10, #3
0000000000406220	add	x10, x27, #0x1
0000000000406224	lsr	x11, x10, #61
0000000000406228	cbnz	x11, 0x4068d8
000000000040622c	sub	x8, x8, x0
0000000000406230	asr	x11, x8, #2
0000000000406234	cmp	x11, x10
0000000000406238	csel	x10, x11, x10, hi
000000000040623c	mov	x11, #0x7ffffffffffffff8
0000000000406240	cmp	x8, x11
0000000000406244	mov	x8, #0x1fffffffffffffff
0000000000406248	csel	x1, x10, x8, lo
000000000040624c	cbz	x1, 0x406264
0000000000406250	ldr	x0, [sp, #0x28]
0000000000406254	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000406258	mov	x8, x0
000000000040625c	ldp	x0, x9, [x19, #0x108]
0000000000406260	b	0x406268
0000000000406264	mov	x8, #0x0
0000000000406268	add	x10, x8, x27, lsl #3
000000000040626c	mov	x11, x10
0000000000406270	str	xzr, [x11], #0x8
0000000000406274	cmp	x9, x0
0000000000406278	b.eq	0x406288
000000000040627c	ldr	d0, [x9, #-0x8]!
; ... (truncated 450 instructions)
```

### `CDXReader::BuildCDBioShape(CDXBioShape const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader15BuildCDBioShapeEPK11CDXBioShapeP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：668 行

```asm
0000000000408c3c	sub	sp, sp, #0xe0
0000000000408c40	stp	x28, x27, [sp, #0x80]
0000000000408c44	stp	x26, x25, [sp, #0x90]
0000000000408c48	stp	x24, x23, [sp, #0xa0]
0000000000408c4c	stp	x22, x21, [sp, #0xb0]
0000000000408c50	stp	x20, x19, [sp, #0xc0]
0000000000408c54	stp	x29, x30, [sp, #0xd0]
0000000000408c58	add	x29, sp, #0xd0
0000000000408c5c	mov	x22, x3
0000000000408c60	mov	x23, x2
0000000000408c64	mov	x21, x1
0000000000408c68	mov	x20, x0
0000000000408c6c	ldr	w1, [x1, #0x138]
0000000000408c70	ldr	w2, [x21, #0x8]
0000000000408c74	mov	x0, x23
0000000000408c78	bl	__ZN4Page18MakeCDBioShapeBaseE15CDXBioShapeTypei
0000000000408c7c	mov	x19, x0
0000000000408c80	cbz	x0, 0x40902c
0000000000408c84	mov	x0, x20
0000000000408c88	mov	x1, x21
0000000000408c8c	mov	x2, x19
0000000000408c90	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
0000000000408c94	ldr	w8, [x21, #0xf0]
0000000000408c98	tbz	w8, #0x3, 0x408cdc
0000000000408c9c	ldrh	w8, [x21, #0x58]
0000000000408ca0	str	w8, [sp, #0x68]
0000000000408ca4	mov	w8, #0x1
0000000000408ca8	strb	w8, [x20, #0x32d]
0000000000408cac	ldr	x24, [x19, #0xe0]
0000000000408cb0	add	x0, x20, #0x188
0000000000408cb4	add	x8, sp, #0x68
0000000000408cb8	str	x8, [sp, #0x20]
0000000000408cbc	adrp	x2, 626 ; 0x67a000
0000000000408cc0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000408cc4	add	x1, sp, #0x68
0000000000408cc8	add	x3, sp, #0x20
0000000000408ccc	add	x4, sp, #0x50
0000000000408cd0	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000408cd4	str	x24, [x0, #0x28]
0000000000408cd8	ldr	w8, [x21, #0xf0]
0000000000408cdc	tbz	w8, #0x1, 0x408d0c
0000000000408ce0	add	x1, x21, #0x3c
0000000000408ce4	add	x8, sp, #0x20
0000000000408ce8	mov	x0, x20
0000000000408cec	mov	x2, x22
0000000000408cf0	mov	w3, #0x0
0000000000408cf4	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000408cf8	ldr	x8, [x19]
0000000000408cfc	ldr	x8, [x8, #0x200]
0000000000408d00	add	x1, sp, #0x20
0000000000408d04	mov	x0, x19
0000000000408d08	blr	x8
0000000000408d0c	ldr	w8, [x21, #0x194]
0000000000408d10	tbnz	w8, #0x0, 0x408d88
0000000000408d14	tbnz	w8, #0x1, 0x408dbc
0000000000408d18	tbz	w8, #0x17, 0x408d3c
0000000000408d1c	ldrsh	w8, [x21, #0x154]
0000000000408d20	scvtf	d0, w8
0000000000408d24	fmov	d1, #10.00000000
0000000000408d28	fdiv	d0, d0, d1
0000000000408d2c	ldr	x8, [x19]
0000000000408d30	ldr	x8, [x8, #0x578]
0000000000408d34	mov	x0, x19
0000000000408d38	blr	x8
0000000000408d3c	ldr	w8, [x21, #0x138]
0000000000408d40	str	w8, [x19, #0x1a4]
0000000000408d44	ldr	x8, [x19]
0000000000408d48	ldr	x8, [x8, #0x558]
0000000000408d4c	mov	x0, x19
0000000000408d50	mov	w1, #0x0
0000000000408d54	blr	x8
0000000000408d58	ldr	x8, [x19]
0000000000408d5c	ldr	x8, [x8, #0x560]
0000000000408d60	mov	x0, x19
0000000000408d64	mov	w1, #0x0
0000000000408d68	blr	x8
0000000000408d6c	ldr	w8, [x21, #0xec]
0000000000408d70	cmp	w8, #0x4
0000000000408d74	b.eq	0x408df4
0000000000408d78	cmp	w8, #0x2
0000000000408d7c	b.ne	0x408e0c
0000000000408d80	mov	w8, #0xab
0000000000408d84	b	0x408df8
0000000000408d88	add	x1, x21, #0x13c
0000000000408d8c	add	x8, sp, #0x20
0000000000408d90	mov	x0, x20
0000000000408d94	mov	x2, x22
0000000000408d98	mov	w3, #0x0
0000000000408d9c	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000408da0	ldr	x8, [x19]
0000000000408da4	ldr	x8, [x8, #0x480]
0000000000408da8	add	x1, sp, #0x20
0000000000408dac	mov	x0, x19
0000000000408db0	blr	x8
0000000000408db4	ldr	w8, [x21, #0x194]
0000000000408db8	tbz	w8, #0x1, 0x408d18
0000000000408dbc	add	x1, x21, #0x148
0000000000408dc0	add	x8, sp, #0x20
0000000000408dc4	mov	x0, x20
0000000000408dc8	mov	x2, x22
0000000000408dcc	mov	w3, #0x0
0000000000408dd0	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000408dd4	ldr	x8, [x19]
0000000000408dd8	ldr	x8, [x8, #0x488]
0000000000408ddc	add	x1, sp, #0x20
0000000000408de0	mov	x0, x19
0000000000408de4	blr	x8
0000000000408de8	ldr	w8, [x21, #0x194]
0000000000408dec	tbnz	w8, #0x17, 0x408d1c
0000000000408df0	b	0x408d3c
0000000000408df4	mov	w8, #0xac
0000000000408df8	ldr	x9, [x19]
0000000000408dfc	ldr	x8, [x9, x8, lsl #3]
0000000000408e00	mov	x0, x19
0000000000408e04	mov	w1, #0x1
0000000000408e08	blr	x8
0000000000408e0c	ldr	w8, [x21, #0xe8]
0000000000408e10	tbz	w8, #0x0, 0x408e2c
0000000000408e14	ldr	x8, [x19]
0000000000408e18	ldr	x8, [x8, #0x550]
0000000000408e1c	mov	x0, x19
0000000000408e20	mov	w1, #0x1
0000000000408e24	blr	x8
0000000000408e28	ldr	w8, [x21, #0xe8]
0000000000408e2c	tbz	w8, #0x1, 0x408e44
0000000000408e30	ldr	x8, [x19]
0000000000408e34	ldr	x8, [x8, #0x540]
0000000000408e38	mov	x0, x19
0000000000408e3c	mov	w1, #0x1
0000000000408e40	blr	x8
0000000000408e44	stp	xzr, xzr, [sp, #0x68]
0000000000408e48	str	xzr, [sp, #0x78]
0000000000408e4c	ldp	x1, x2, [x19, #0x1c0]
0000000000408e50	sub	x8, x2, x1
0000000000408e54	asr	x3, x8, #5
0000000000408e58	add	x0, sp, #0x68
0000000000408e5c	bl	__ZNSt3__16vectorI8CDPParamNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000408e60	ldr	w8, [x19, #0x1a4]
0000000000408e64	sub	w8, w8, #0x1
0000000000408e68	cmp	w8, #0xf
0000000000408e6c	b.hi	0x408f3c
0000000000408e70	adrp	x9, 402 ; 0x59a000
0000000000408e74	add	x9, x9, #0x6d0
0000000000408e78	adr	x10, #16
0000000000408e7c	ldrb	w11, [x9, x8]
0000000000408e80	add	x10, x10, x11, lsl #2
0000000000408e84	br	x10
0000000000408e88	ldrb	w8, [x21, #0x195]
0000000000408e8c	tbz	w8, #0x1, 0x408f3c
0000000000408e90	ldr	x8, [sp, #0x68]
0000000000408e94	ldr	w9, [x21, #0x164]
0000000000408e98	b	0x408f08
0000000000408e9c	ldrb	w8, [x21, #0x194]
0000000000408ea0	tbz	w8, #0x2, 0x408f3c
0000000000408ea4	ldr	x8, [sp, #0x68]
0000000000408ea8	ldr	w9, [x21, #0x158]
0000000000408eac	b	0x408f08
0000000000408eb0	ldrb	w8, [x21, #0x194]
0000000000408eb4	tbz	w8, #0x3, 0x408f3c
0000000000408eb8	ldr	x8, [sp, #0x68]
0000000000408ebc	ldr	w9, [x21, #0x15c]
0000000000408ec0	scvtf	d0, w9
0000000000408ec4	fmov	d1, #20.00000000
0000000000408ec8	fmul	d0, d0, d1
0000000000408ecc	mov	x9, #0x3ef0000000000000
0000000000408ed0	fmov	d1, x9
0000000000408ed4	fmul	d0, d0, d1
0000000000408ed8	ldr	d1, [x8, #0x30]
0000000000408edc	fcmp	d1, d0
0000000000408ee0	b.gt	0x408ef0
0000000000408ee4	ldr	d1, [x8, #0x38]
0000000000408ee8	fcmp	d1, d0
0000000000408eec	fcsel	d1, d1, d0, mi
0000000000408ef0	str	d1, [x8, #0x28]
0000000000408ef4	b	0x408f3c
0000000000408ef8	ldrb	w8, [x21, #0x194]
0000000000408efc	tbz	w8, #0x6, 0x408f3c
0000000000408f00	ldr	x8, [sp, #0x68]
0000000000408f04	ldr	w9, [x21, #0x160]
0000000000408f08	scvtf	d0, w9
0000000000408f0c	fmov	d1, #20.00000000
0000000000408f10	fmul	d0, d0, d1
0000000000408f14	mov	x9, #0x3ef0000000000000
0000000000408f18	fmov	d1, x9
0000000000408f1c	fmul	d0, d0, d1
0000000000408f20	ldr	d1, [x8, #0x10]
0000000000408f24	fcmp	d1, d0
0000000000408f28	b.gt	0x408f38
0000000000408f2c	ldr	d1, [x8, #0x18]
0000000000408f30	fcmp	d1, d0
0000000000408f34	fcsel	d1, d1, d0, mi
0000000000408f38	str	d1, [x8, #0x8]
0000000000408f3c	add	x1, sp, #0x68
0000000000408f40	mov	x0, x19
0000000000408f44	bl	__ZN14CDBioShapeBase9SetParamsERKNSt3__16vectorI8CDPParamNS0_9allocatorIS2_EEEE
0000000000408f48	mov	x0, x20
0000000000408f4c	mov	x1, x21
0000000000408f50	mov	x2, x19
0000000000408f54	mov	x3, x23
0000000000408f58	mov	x4, x22
0000000000408f5c	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
0000000000408f60	ldr	x2, [x20, #0x8]
0000000000408f64	ldr	x8, [x19]
0000000000408f68	ldr	x8, [x8, #0x198]
0000000000408f6c	mov	x0, x19
0000000000408f70	mov	x1, x21
0000000000408f74	blr	x8
0000000000408f78	ldp	x9, x8, [x20, #0x1a0]
0000000000408f7c	cmp	x9, x8
0000000000408f80	b.eq	0x408f8c
0000000000408f84	ldur	x1, [x8, #-0x8]
0000000000408f88	b	0x408f90
0000000000408f8c	mov	x1, #0x0
0000000000408f90	ldr	x8, [x19]
0000000000408f94	ldr	x8, [x8, #0x1a0]
0000000000408f98	mov	x0, x19
0000000000408f9c	blr	x8
0000000000408fa0	ldr	q1, [x20, #0x200]
0000000000408fa4	ldr	q0, [x20, #0x210]
0000000000408fa8	stp	q0, q1, [sp]
0000000000408fac	ldr	x8, [x19]
0000000000408fb0	ldr	x9, [x8, #0x1f8]
0000000000408fb4	add	x8, sp, #0x50
0000000000408fb8	mov	x0, x19
0000000000408fbc	blr	x9
0000000000408fc0	ldp	q0, q1, [sp]
0000000000408fc4	fmul.2d	v0, v0, v0
0000000000408fc8	add	x8, sp, #0x20
0000000000408fcc	add	x8, x8, #0x18
0000000000408fd0	fmla.2d	v0, v1, v1
0000000000408fd4	fsqrt.2d	v0, v0
0000000000408fd8	ldr	q1, [sp, #0x50]
0000000000408fdc	movi.2d	v2, #0000000000000000
0000000000408fe0	fsub.2d	v2, v2, v1
0000000000408fe4	movi	d3, #0000000000000000
0000000000408fe8	fmul.d	d4, d3, v0[1]
0000000000408fec	stp	d0, d4, [sp, #0x20]
0000000000408ff0	fmul.d	d3, d3, v0[0]
0000000000408ff4	st1.d	{ v0 }[1], [x8]
0000000000408ff8	str	d3, [sp, #0x30]
0000000000408ffc	fmul.2d	v0, v0, v2
0000000000409000	fadd.2d	v0, v1, v0
0000000000409004	str	q0, [sp, #0x40]
0000000000409008	ldr	x8, [x19]
000000000040900c	ldr	x8, [x8, #0x2e0]
0000000000409010	add	x1, sp, #0x20
0000000000409014	mov	x0, x19
0000000000409018	blr	x8
000000000040901c	add	x8, sp, #0x68
0000000000409020	str	x8, [sp, #0x20]
; ... (truncated 418 instructions)
```

### `CDXReader::BuildCDBond(CDXBond const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader11BuildCDBondEPK7CDXBondP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：609 行

```asm
00000000004001e4	sub	sp, sp, #0xe0
00000000004001e8	stp	x28, x27, [sp, #0x80]
00000000004001ec	stp	x26, x25, [sp, #0x90]
00000000004001f0	stp	x24, x23, [sp, #0xa0]
00000000004001f4	stp	x22, x21, [sp, #0xb0]
00000000004001f8	stp	x20, x19, [sp, #0xc0]
00000000004001fc	stp	x29, x30, [sp, #0xd0]
0000000000400200	add	x29, sp, #0xd0
0000000000400204	mov	x21, x3
0000000000400208	mov	x22, x2
000000000040020c	mov	x20, x1
0000000000400210	mov	x19, x0
0000000000400214	ldr	x0, [x0, #0x30]
0000000000400218	add	x1, x1, #0x138
000000000040021c	str	x1, [sp, #0x40]
0000000000400220	adrp	x24, 634 ; 0x67a000
0000000000400224	ldr	x24, [x24, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000400228	add	x3, sp, #0x40
000000000040022c	add	x4, sp, #0x28
0000000000400230	mov	x2, x24
0000000000400234	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000400238	ldr	x23, [x0, #0x28]
000000000040023c	ldr	x0, [x19, #0x30]
0000000000400240	add	x1, x20, #0x13c
0000000000400244	str	x1, [sp, #0x40]
0000000000400248	add	x3, sp, #0x40
000000000040024c	add	x4, sp, #0x28
0000000000400250	mov	x2, x24
0000000000400254	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000400258	ldr	x24, [x0, #0x28]
000000000040025c	ldr	x1, [x20, #0x160]
0000000000400260	ldr	w2, [x20, #0x8]
0000000000400264	mov	x0, x19
0000000000400268	bl	__ZNK9CDXReader24GetAttachmentAtomForBondEPK7CDXNodei
000000000040026c	cmp	x0, #0x0
0000000000400270	csel	x25, x23, x0, eq
0000000000400274	ldr	x1, [x20, #0x168]
0000000000400278	ldr	w2, [x20, #0x8]
000000000040027c	mov	x0, x19
0000000000400280	bl	__ZNK9CDXReader24GetAttachmentAtomForBondEPK7CDXNodei
0000000000400284	cmp	x0, #0x0
0000000000400288	csel	x26, x24, x0, eq
000000000040028c	cmp	x25, x26
0000000000400290	b.eq	0x40045c
0000000000400294	cmp	x25, #0x0
0000000000400298	ccmp	x26, #0x0, #0x4, ne
000000000040029c	b.ne	0x4002c4
00000000004002a0	ldp	x10, x9, [x19, #0x1d8]
00000000004002a4	cmp	x10, x9
00000000004002a8	b.hs	0x40033c
00000000004002ac	mov	x0, #0x0
00000000004002b0	stp	x20, x22, [x10]
00000000004002b4	strb	w21, [x10, #0x10]
00000000004002b8	add	x8, x10, #0x18
00000000004002bc	str	x8, [x19, #0x1d8]
00000000004002c0	b	0x400460
00000000004002c4	mov	x0, x25
00000000004002c8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004002cc	ldp	x8, x9, [x0]
00000000004002d0	cmp	x8, x9
00000000004002d4	b.eq	0x400300
00000000004002d8	ldr	x10, [x8]
00000000004002dc	ldp	x11, x10, [x10, #0xf0]
00000000004002e0	cmp	x10, x25
00000000004002e4	csel	x12, x11, xzr, eq
00000000004002e8	cmp	x11, x25
00000000004002ec	csel	x10, x10, x12, eq
00000000004002f0	cmp	x10, x26
00000000004002f4	b.eq	0x40045c
00000000004002f8	add	x8, x8, #0x8
00000000004002fc	b	0x4002d0
0000000000400300	mov	x0, x26
0000000000400304	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000400308	ldp	x8, x9, [x0]
000000000040030c	cmp	x8, x9
0000000000400310	b.eq	0x4003a4
0000000000400314	ldr	x10, [x8]
0000000000400318	ldp	x11, x10, [x10, #0xf0]
000000000040031c	cmp	x10, x26
0000000000400320	csel	x12, x11, xzr, eq
0000000000400324	cmp	x11, x26
0000000000400328	csel	x10, x10, x12, eq
000000000040032c	cmp	x10, x25
0000000000400330	b.eq	0x40045c
0000000000400334	add	x8, x8, #0x8
0000000000400338	b	0x40030c
000000000040033c	add	x23, x19, #0x1d0
0000000000400340	mov	x8, #-0x5555555555555556
0000000000400344	movk	x8, #0xaaa, lsl #48
0000000000400348	ldr	x11, [x23]
000000000040034c	sub	x10, x10, x11
0000000000400350	asr	x10, x10, #3
0000000000400354	mov	x12, #-0x5555555555555556
0000000000400358	movk	x12, #0xaaab
000000000040035c	mul	x24, x10, x12
0000000000400360	add	x10, x24, #0x1
0000000000400364	cmp	x10, x8
0000000000400368	b.hi	0x400b30
000000000040036c	sub	x9, x9, x11
0000000000400370	asr	x9, x9, #3
0000000000400374	mul	x9, x9, x12
0000000000400378	lsl	x11, x9, #1
000000000040037c	cmp	x11, x10
0000000000400380	csel	x10, x11, x10, hi
0000000000400384	mov	x11, #0x5555555555555555
0000000000400388	movk	x11, #0x555, lsl #48
000000000040038c	cmp	x9, x11
0000000000400390	csel	x1, x10, x8, lo
0000000000400394	cbz	x1, 0x4003fc
0000000000400398	add	x0, x19, #0x1e0
000000000040039c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN9CDXReader11CDXBondInfoEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004003a0	b	0x400400
00000000004003a4	ldrsh	w0, [x20, #0x140]
00000000004003a8	ldr	w1, [x20, #0x144]
00000000004003ac	ldr	w2, [x20, #0x148]
00000000004003b0	ldr	w3, [x20, #0x150]
00000000004003b4	str	wzr, [sp, #0x64]
00000000004003b8	add	x4, sp, #0x66
00000000004003bc	add	x5, sp, #0x64
00000000004003c0	bl	0x5732b0 ; symbol stub for: __Z16CDXToChmBondTypes14CDXBondDisplayS_21CDXBondDoublePositionRsS1_
00000000004003c4	ldrh	w28, [x20, #0x180]
00000000004003c8	ldrh	w27, [x20, #0x182]
00000000004003cc	ldrh	w8, [sp, #0x64]
00000000004003d0	cmp	w8, #0x13
00000000004003d4	b.eq	0x400608
00000000004003d8	ldr	x8, [x23, #0x30]
00000000004003dc	ldr	x10, [x24, #0x30]
00000000004003e0	ldp	x11, x9, [x19, #0x1a0]
00000000004003e4	cmp	x8, x10
00000000004003e8	b.ne	0x40048c
00000000004003ec	cmp	x11, x9
00000000004003f0	b.eq	0x400480
00000000004003f4	ldur	x12, [x9, #-0x8]
00000000004003f8	b	0x400484
00000000004003fc	mov	x0, #0x0
0000000000400400	mov	w8, #0x18
0000000000400404	madd	x10, x24, x8, x0
0000000000400408	madd	x8, x1, x8, x0
000000000040040c	stp	x20, x22, [x10]
0000000000400410	strb	w21, [x10, #0x10]
0000000000400414	add	x9, x10, #0x18
0000000000400418	ldp	x11, x0, [x19, #0x1d0]
000000000040041c	cmp	x0, x11
0000000000400420	b.eq	0x40044c
0000000000400424	ldur	q0, [x0, #-0x18]
0000000000400428	ldurb	w12, [x0, #-0x8]
000000000040042c	sub	x13, x0, #0x18
0000000000400430	sturb	w12, [x10, #-0x8]
0000000000400434	stur	q0, [x10, #-0x18]
0000000000400438	sub	x10, x10, #0x18
000000000040043c	mov	x0, x13
0000000000400440	cmp	x13, x11
0000000000400444	b.ne	0x400424
0000000000400448	ldr	x0, [x23]
000000000040044c	stp	x10, x9, [x19, #0x1d0]
0000000000400450	str	x8, [x19, #0x1e0]
0000000000400454	cbz	x0, 0x400460
0000000000400458	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000040045c	mov	x0, #0x0
0000000000400460	ldp	x29, x30, [sp, #0xd0]
0000000000400464	ldp	x20, x19, [sp, #0xc0]
0000000000400468	ldp	x22, x21, [sp, #0xb0]
000000000040046c	ldp	x24, x23, [sp, #0xa0]
0000000000400470	ldp	x26, x25, [sp, #0x90]
0000000000400474	ldp	x28, x27, [sp, #0x80]
0000000000400478	add	sp, sp, #0xe0
000000000040047c	ret
0000000000400480	mov	x12, #0x0
0000000000400484	cmp	x8, x12
0000000000400488	b.eq	0x400608
000000000040048c	cmp	x11, x9
0000000000400490	b.eq	0x400608
0000000000400494	ldur	x11, [x9, #-0x8]
0000000000400498	cbz	x11, 0x400608
000000000040049c	ldr	x11, [x11, #0x70]
00000000004004a0	cbz	x11, 0x400608
00000000004004a4	ldp	x26, x25, [x22, #0x20]
00000000004004a8	cmp	x26, x25
00000000004004ac	b.eq	0x400664
00000000004004b0	mov	x11, x26
00000000004004b4	ldr	x12, [x11]
00000000004004b8	cmp	x12, x23
00000000004004bc	b.eq	0x4004d0
00000000004004c0	add	x11, x11, #0x8
00000000004004c4	cmp	x11, x25
00000000004004c8	b.ne	0x4004b4
00000000004004cc	mov	x11, x25
00000000004004d0	cmp	x11, x25
00000000004004d4	b.eq	0x400664
00000000004004d8	mov	x10, x26
00000000004004dc	ldr	x11, [x10]
00000000004004e0	cmp	x11, x24
00000000004004e4	b.eq	0x4004f8
00000000004004e8	add	x10, x10, #0x8
00000000004004ec	cmp	x10, x25
00000000004004f0	b.ne	0x4004dc
00000000004004f4	mov	x10, x25
00000000004004f8	cmp	x10, x25
00000000004004fc	b.eq	0x400b24
0000000000400500	add	x8, sp, #0x40
0000000000400504	add	x9, x8, #0x8
0000000000400508	add	x8, sp, #0x28
000000000040050c	add	x8, x8, #0x8
0000000000400510	stp	x8, x9, [sp]
0000000000400514	str	x22, [sp, #0x18]
0000000000400518	mov	x22, x21
000000000040051c	mov	x21, x28
0000000000400520	mov	x28, x27
0000000000400524	ldr	x27, [x26]
0000000000400528	mov	x0, x27
000000000040052c	bl	__ZNK6CDAtom9IsLabeledEv
0000000000400530	cbz	w0, 0x4005ec
0000000000400534	ldr	x8, [x27, #0xf8]
0000000000400538	ldr	x0, [x8, #0x1b0]
000000000040053c	cbz	x0, 0x4005ec
0000000000400540	adrp	x1, 668 ; 0x69c000
0000000000400544	add	x1, x1, #0x570
0000000000400548	adrp	x2, 668 ; 0x69c000
000000000040054c	add	x2, x2, #0x628
0000000000400550	mov	x3, #0x0
0000000000400554	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000400558	cbz	x0, 0x4005ec
000000000040055c	mov	x27, x0
0000000000400560	add	x8, sp, #0x40
0000000000400564	bl	__ZNK21LabelParserContracted10GetObjectsEv
0000000000400568	str	x23, [sp, #0x28]
000000000040056c	cbz	x23, 0x400590
0000000000400570	add	x0, sp, #0x40
0000000000400574	add	x1, sp, #0x28
0000000000400578	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000040057c	ldr	x8, [sp, #0x8]
0000000000400580	cmp	x8, x0
0000000000400584	cset	w8, ne
0000000000400588	str	w8, [sp, #0x14]
000000000040058c	b	0x400594
0000000000400590	str	wzr, [sp, #0x14]
0000000000400594	add	x8, sp, #0x28
0000000000400598	mov	x0, x27
000000000040059c	bl	__ZNK21LabelParserContracted10GetObjectsEv
00000000004005a0	str	x24, [sp, #0x68]
00000000004005a4	cbz	x24, 0x4005c4
00000000004005a8	add	x0, sp, #0x28
00000000004005ac	add	x1, sp, #0x68
00000000004005b0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004005b4	ldr	x8, [sp]
00000000004005b8	cmp	x8, x0
00000000004005bc	cset	w27, ne
00000000004005c0	b	0x4005c8
00000000004005c4	mov	w27, #0x0
00000000004005c8	ldr	x1, [sp, #0x30]
; ... (truncated 359 instructions)
```

### `CDXReader::BuildCDPlasmidMap(CDXPlasmidMap const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader17BuildCDPlasmidMapEPK13CDXPlasmidMapP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：578 行

```asm
0000000000407a54	sub	sp, sp, #0x150
0000000000407a58	stp	d13, d12, [sp, #0xc0]
0000000000407a5c	stp	d11, d10, [sp, #0xd0]
0000000000407a60	stp	d9, d8, [sp, #0xe0]
0000000000407a64	stp	x28, x27, [sp, #0xf0]
0000000000407a68	stp	x26, x25, [sp, #0x100]
0000000000407a6c	stp	x24, x23, [sp, #0x110]
0000000000407a70	stp	x22, x21, [sp, #0x120]
0000000000407a74	stp	x20, x19, [sp, #0x130]
0000000000407a78	stp	x29, x30, [sp, #0x140]
0000000000407a7c	add	x29, sp, #0x140
0000000000407a80	mov	x19, x3
0000000000407a84	mov	x20, x2
0000000000407a88	mov	x23, x1
0000000000407a8c	mov	x21, x0
0000000000407a90	ldr	w1, [x1, #0x8]
0000000000407a94	mov	x0, x2
0000000000407a98	bl	__ZN4Page16MakeCDPlasmidMapEi
0000000000407a9c	mov	x22, x0
0000000000407aa0	mov	x0, x21
0000000000407aa4	mov	x1, x23
0000000000407aa8	mov	x2, x22
0000000000407aac	mov	x3, x20
0000000000407ab0	mov	x4, x19
0000000000407ab4	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
0000000000407ab8	ldr	x2, [x21, #0x8]
0000000000407abc	ldr	x8, [x22]
0000000000407ac0	ldr	x8, [x8, #0x198]
0000000000407ac4	mov	x0, x22
0000000000407ac8	mov	x1, x23
0000000000407acc	blr	x8
0000000000407ad0	ldr	w1, [x23, #0x138]
0000000000407ad4	mov	x0, x22
0000000000407ad8	bl	__ZN12CDPlasmidMap18SetNumberBasePairsEi
0000000000407adc	ldr	w8, [x23, #0x13c]
0000000000407ae0	scvtf	d0, w8
0000000000407ae4	fmov	d1, #20.00000000
0000000000407ae8	fmul	d0, d0, d1
0000000000407aec	mov	x8, #0x3ef0000000000000
0000000000407af0	fmov	d1, x8
0000000000407af4	fmul	d0, d0, d1
0000000000407af8	mov	x0, x22
0000000000407afc	bl	__ZN12CDPlasmidMap13SetRingRadiusEd
0000000000407b00	ldrb	w8, [x23, #0xf0]
0000000000407b04	tbz	w8, #0x3, 0x407b44
0000000000407b08	ldrh	w8, [x23, #0x58]
0000000000407b0c	str	w8, [sp, #0x80]
0000000000407b10	mov	w8, #0x1
0000000000407b14	strb	w8, [x21, #0x32d]
0000000000407b18	ldr	x24, [x22, #0xe0]
0000000000407b1c	add	x0, x21, #0x188
0000000000407b20	add	x8, sp, #0x80
0000000000407b24	str	x8, [sp, #0xa0]
0000000000407b28	adrp	x2, 627 ; 0x67a000
0000000000407b2c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000407b30	add	x1, sp, #0x80
0000000000407b34	add	x3, sp, #0xa0
0000000000407b38	add	x4, sp, #0x60
0000000000407b3c	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000407b40	str	x24, [x0, #0x28]
0000000000407b44	mov	x0, x21
0000000000407b48	mov	x1, x23
0000000000407b4c	mov	x2, x22
0000000000407b50	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
0000000000407b54	ldrb	w8, [x23, #0xf0]
0000000000407b58	tbz	w8, #0x0, 0x407b88
0000000000407b5c	add	x1, x23, #0x34
0000000000407b60	add	x8, sp, #0xa0
0000000000407b64	mov	x0, x21
0000000000407b68	mov	x2, x19
0000000000407b6c	mov	w3, #0x0
0000000000407b70	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
0000000000407b74	ldr	x8, [x22]
0000000000407b78	ldr	x8, [x8, #0x200]
0000000000407b7c	add	x1, sp, #0xa0
0000000000407b80	mov	x0, x22
0000000000407b84	blr	x8
0000000000407b88	mov	x0, x23
0000000000407b8c	bl	0x575278 ; symbol stub for: __ZNK9CDXObject16ContainedObjectsEv
0000000000407b90	cmp	x0, x1
0000000000407b94	b.eq	0x408310
0000000000407b98	mov	x24, x0
0000000000407b9c	mov	x23, x1
0000000000407ba0	add	x8, x21, #0x230
0000000000407ba4	add	x9, x21, #0x200
0000000000407ba8	cmp	w19, #0x0
0000000000407bac	mov	w10, #0x200
0000000000407bb0	mov	w11, #0x230
0000000000407bb4	csel	x10, x11, x10, ne
0000000000407bb8	csel	x27, x8, x9, ne
0000000000407bbc	add	x9, x21, #0x188
0000000000407bc0	add	x8, x21, #0x80
0000000000407bc4	stp	x8, x9, [sp]
0000000000407bc8	add	x8, x21, #0x88
0000000000407bcc	stp	x8, x10, [sp, #0x10]
0000000000407bd0	adrp	x28, 627 ; 0x67a000
0000000000407bd4	ldr	x28, [x28, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000407bd8	fmov	d8, #20.00000000
0000000000407bdc	adrp	x8, 385 ; 0x588000
0000000000407be0	ldr	d9, [x8, #0x3a0]
0000000000407be4	ldr	x26, [x24, #0x28]
0000000000407be8	cbz	x26, 0x4081cc
0000000000407bec	mov	x0, x26
0000000000407bf0	mov	x1, x28
0000000000407bf4	adrp	x2, 627 ; 0x67a000
0000000000407bf8	ldr	x2, [x2, #0x818] ; literal pool symbol address: __ZTI16CDXPlasmidRegion
0000000000407bfc	mov	x3, #0x0
0000000000407c00	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000407c04	cbz	x0, 0x4081cc
0000000000407c08	mov	x25, x0
0000000000407c0c	ldr	w1, [x0, #0x1b0]
0000000000407c10	ldr	w2, [x0, #0x1b4]
0000000000407c14	ldr	w8, [x0, #0x1b8]
0000000000407c18	scvtf	d0, w8
0000000000407c1c	fmul	d0, d0, d8
0000000000407c20	mov	x8, #0x3ef0000000000000
0000000000407c24	fmov	d1, x8
0000000000407c28	fmul	d0, d0, d1
0000000000407c2c	mov	x0, x22
0000000000407c30	bl	__ZN12CDPlasmidMap16AddPlasmidRegionEiid
0000000000407c34	cbz	x0, 0x4081c0
0000000000407c38	mov	x28, x0
0000000000407c3c	ldr	x2, [x21, #0x8]
0000000000407c40	ldr	x8, [x0]
0000000000407c44	ldr	x8, [x8, #0x198]
0000000000407c48	mov	x1, x25
0000000000407c4c	blr	x8
0000000000407c50	ldp	d0, d1, [x28, #0x1a0]
0000000000407c54	ldr	x8, [sp, #0x18]
0000000000407c58	ldr	d2, [x21, x8]
0000000000407c5c	ldp	d4, d3, [x27, #0x8]
0000000000407c60	fmul	d5, d1, d3
0000000000407c64	fmadd	d5, d2, d0, d5
0000000000407c68	ldp	d7, d6, [x27, #0x18]
0000000000407c6c	fadd	d5, d6, d5
0000000000407c70	fmul	d1, d1, d7
0000000000407c74	fmadd	d0, d4, d0, d1
0000000000407c78	ldr	d1, [x27, #0x28]
0000000000407c7c	fadd	d0, d1, d0
0000000000407c80	stp	d5, d0, [sp, #0xa0]
0000000000407c84	ldp	d0, d5, [x28, #0x1b0]
0000000000407c88	str	d0, [sp, #0xb0]
0000000000407c8c	ldp	d0, d16, [x28, #0x1c0]
0000000000407c90	fmul	d3, d0, d3
0000000000407c94	fmadd	d2, d2, d5, d3
0000000000407c98	fadd	d2, d6, d2
0000000000407c9c	fmul	d0, d0, d7
0000000000407ca0	fmadd	d0, d4, d5, d0
0000000000407ca4	fadd	d0, d1, d0
0000000000407ca8	stp	d2, d0, [sp, #0x80]
0000000000407cac	str	d16, [sp, #0x90]
0000000000407cb0	ldrb	w8, [x25, #0x188]
0000000000407cb4	cbz	w8, 0x407ef8
0000000000407cb8	ldrb	w8, [x25, #0x198]
0000000000407cbc	cbz	w8, 0x407ef8
0000000000407cc0	ldrb	w8, [x25, #0x1a8]
0000000000407cc4	cbz	w8, 0x407ef8
0000000000407cc8	add	x1, x25, #0x17c
0000000000407ccc	add	x8, sp, #0x60
0000000000407cd0	mov	x0, x21
0000000000407cd4	mov	x2, x19
0000000000407cd8	mov	w3, #0x0
0000000000407cdc	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000407ce0	ldr	x8, [x28]
0000000000407ce4	ldr	x8, [x8, #0x468]
0000000000407ce8	add	x1, sp, #0x60
0000000000407cec	mov	x0, x28
0000000000407cf0	blr	x8
0000000000407cf4	add	x1, x25, #0x18c
0000000000407cf8	add	x8, sp, #0x60
0000000000407cfc	mov	x0, x21
0000000000407d00	mov	x2, x19
0000000000407d04	mov	w3, #0x0
0000000000407d08	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000407d0c	ldr	x8, [x28]
0000000000407d10	ldr	x8, [x8, #0x480]
0000000000407d14	add	x1, sp, #0x60
0000000000407d18	mov	x0, x28
0000000000407d1c	blr	x8
0000000000407d20	add	x1, x25, #0x19c
0000000000407d24	add	x8, sp, #0x60
0000000000407d28	mov	x0, x21
0000000000407d2c	mov	x2, x19
0000000000407d30	mov	w3, #0x0
0000000000407d34	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000407d38	ldr	x8, [x28]
0000000000407d3c	ldr	x8, [x8, #0x488]
0000000000407d40	add	x1, sp, #0x60
0000000000407d44	mov	x0, x28
0000000000407d48	blr	x8
0000000000407d4c	ldp	d0, d1, [x28, #0x1a0]
0000000000407d50	ldr	d2, [x28, #0x1b0]
0000000000407d54	ldr	x26, [sp, #0x18]
0000000000407d58	ldr	q3, [x21, x26]
0000000000407d5c	ldp	q4, q5, [x27, #0x10]
0000000000407d60	fmul.2d	v1, v4, v1[0]
0000000000407d64	fmla.2d	v1, v3, v0[0]
0000000000407d68	fadd.2d	v0, v5, v1
0000000000407d6c	str	q0, [sp, #0x40]
0000000000407d70	str	d2, [sp, #0x50]
0000000000407d74	add	x8, sp, #0x60
0000000000407d78	add	x1, sp, #0x40
0000000000407d7c	mov	x0, x28
0000000000407d80	bl	__ZNK14CDPlanarObject18PointToObjectPlaneERKN2cs15PointTemplate3DIdEE
0000000000407d84	ldr	q0, [sp, #0x60]
0000000000407d88	str	q0, [sp, #0xa0]
0000000000407d8c	ldr	d0, [sp, #0x70]
0000000000407d90	str	d0, [sp, #0xb0]
0000000000407d94	ldp	d0, d1, [x28, #0x1b8]
0000000000407d98	ldr	d2, [x28, #0x1c8]
0000000000407d9c	ldp	q3, q4, [x27, #0x10]
0000000000407da0	fmul.2d	v1, v3, v1[0]
0000000000407da4	ldr	q3, [x21, x26]
0000000000407da8	fmla.2d	v1, v3, v0[0]
0000000000407dac	fadd.2d	v0, v4, v1
0000000000407db0	str	q0, [sp, #0x40]
0000000000407db4	str	d2, [sp, #0x50]
0000000000407db8	add	x8, sp, #0x60
0000000000407dbc	add	x1, sp, #0x40
0000000000407dc0	mov	x0, x28
0000000000407dc4	bl	__ZNK14CDPlanarObject18PointToObjectPlaneERKN2cs15PointTemplate3DIdEE
0000000000407dc8	ldr	q0, [sp, #0x60]
0000000000407dcc	str	q0, [sp, #0x80]
0000000000407dd0	ldr	d0, [sp, #0x70]
0000000000407dd4	str	d0, [sp, #0x90]
0000000000407dd8	ldr	d0, [x28, #0x160]
0000000000407ddc	fcmp	d0, #0.0
0000000000407de0	b.eq	0x407ef8
0000000000407de4	ldr	x8, [x28]
0000000000407de8	ldr	x8, [x8, #0xb8]
0000000000407dec	mov	x0, x28
0000000000407df0	blr	x8
0000000000407df4	mov	x0, x28
0000000000407df8	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000407dfc	ldr	x26, [x28, #0x148]
0000000000407e00	ldr	x8, [x28]
0000000000407e04	ldr	x9, [x8, #0x440]
0000000000407e08	add	x8, sp, #0x40
0000000000407e0c	mov	x0, x28
0000000000407e10	blr	x9
0000000000407e14	add	x8, sp, #0x60
0000000000407e18	add	x1, sp, #0x40
0000000000407e1c	mov	x0, x26
0000000000407e20	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000407e24	mov	x0, x28
0000000000407e28	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000407e2c	ldr	x0, [x28, #0x148]
0000000000407e30	add	x8, sp, #0x40
0000000000407e34	add	x1, sp, #0xa0
0000000000407e38	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
; ... (truncated 328 instructions)
```

### `CDXReader::BuildCDTags(CDXObject const*, CDObject*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：552 行

```asm
00000000003fc3d8	sub	sp, sp, #0xa0
00000000003fc3dc	stp	x28, x27, [sp, #0x40]
00000000003fc3e0	stp	x26, x25, [sp, #0x50]
00000000003fc3e4	stp	x24, x23, [sp, #0x60]
00000000003fc3e8	stp	x22, x21, [sp, #0x70]
00000000003fc3ec	stp	x20, x19, [sp, #0x80]
00000000003fc3f0	stp	x29, x30, [sp, #0x90]
00000000003fc3f4	add	x29, sp, #0x90
00000000003fc3f8	mov	x21, x4
00000000003fc3fc	mov	x22, x3
00000000003fc400	mov	x19, x2
00000000003fc404	mov	x23, x0
00000000003fc408	str	x1, [sp]
00000000003fc40c	mov	x0, x1
00000000003fc410	mov	w1, #0x8011
00000000003fc414	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003fc418	cmp	x0, x1
00000000003fc41c	b.eq	0x3fcb58
00000000003fc420	mov	x25, x0
00000000003fc424	mov	x24, x1
00000000003fc428	adrp	x27, 638 ; 0x67a000
00000000003fc42c	ldr	x27, [x27, #0x788] ; literal pool symbol address: __ZTI12CDXObjectTag
00000000003fc430	ldr	x0, [x25, #0x28]
00000000003fc434	cbz	x0, 0x3fcaac
00000000003fc438	adrp	x1, 638 ; 0x67a000
00000000003fc43c	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fc440	mov	x2, x27
00000000003fc444	mov	x3, #0x0
00000000003fc448	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fc44c	cbz	x0, 0x3fcaac
00000000003fc450	mov	x1, x0
00000000003fc454	mov	x0, x23
00000000003fc458	mov	x2, x22
00000000003fc45c	mov	x3, x21
00000000003fc460	bl	__ZN9CDXReader11BuildOneTagEP12CDXObjectTagP4Pageb
00000000003fc464	mov	x28, x0
00000000003fc468	add	x20, x0, #0x248
00000000003fc46c	ldrb	w8, [x0, #0x25f]
00000000003fc470	tbnz	w8, #0x7, 0x3fc4bc
00000000003fc474	sub	w9, w8, #0x5
00000000003fc478	cmp	w9, #0x8
00000000003fc47c	b.hi	0x3fc8ac
00000000003fc480	adrp	x12, 414 ; 0x59a000
00000000003fc484	add	x12, x12, #0x61c
00000000003fc488	adr	x10, #20
00000000003fc48c	ldrh	w11, [x12, x9, lsl #1]
00000000003fc490	add	x10, x10, x11, lsl #2
00000000003fc494	mov	x9, x20
00000000003fc498	br	x10
00000000003fc49c	ldr	w8, [x20]
00000000003fc4a0	mov	w9, #0x7473
00000000003fc4a4	movk	w9, #0x7265, lsl #16
00000000003fc4a8	add	w9, w9, #0xfe
00000000003fc4ac	eor	w8, w8, w9
00000000003fc4b0	ldrb	w9, [x20, #0x4]
00000000003fc4b4	mov	w10, #0x79
00000000003fc4b8	b	0x3fc7b8
00000000003fc4bc	ldr	x8, [x28, #0x250]
00000000003fc4c0	cmp	x8, #0x5
00000000003fc4c4	b.ne	0x3fc4f4
00000000003fc4c8	ldr	x9, [x20]
00000000003fc4cc	ldr	w10, [x9]
00000000003fc4d0	mov	w11, #0x7473
00000000003fc4d4	movk	w11, #0x7265, lsl #16
00000000003fc4d8	add	w11, w11, #0xfe
00000000003fc4dc	eor	w10, w10, w11
00000000003fc4e0	ldrb	w9, [x9, #0x4]
00000000003fc4e4	mov	w11, #0x79
00000000003fc4e8	eor	w9, w9, w11
00000000003fc4ec	orr	w9, w10, w9
00000000003fc4f0	cbz	w9, 0x3fc93c
00000000003fc4f4	cmp	x8, #0x6
00000000003fc4f8	b.ne	0x3fc528
00000000003fc4fc	ldr	x8, [x20]
00000000003fc500	ldr	w9, [x8]
00000000003fc504	mov	w10, #0x7473
00000000003fc508	movk	w10, #0x7265, lsl #16
00000000003fc50c	eor	w9, w9, w10
00000000003fc510	ldrh	w8, [x8, #0x4]
00000000003fc514	mov	w10, #0x6f65
00000000003fc518	eor	w8, w8, w10
00000000003fc51c	orr	w8, w9, w8
00000000003fc520	cbz	w8, 0x3fc93c
00000000003fc524	ldr	x8, [x28, #0x250]
00000000003fc528	cmp	x8, #0xa
00000000003fc52c	b.ne	0x3fc564
00000000003fc530	ldr	x8, [x20]
00000000003fc534	ldr	x9, [x8]
00000000003fc538	mov	x10, #0x7375
00000000003fc53c	movk	x10, #0x7265, lsl #16
00000000003fc540	movk	x10, #0x7473, lsl #32
00000000003fc544	movk	x10, #0x7265, lsl #48
00000000003fc548	eor	x9, x9, x10
00000000003fc54c	ldrh	w8, [x8, #0x8]
00000000003fc550	mov	w10, #0x6f65
00000000003fc554	eor	x8, x8, x10
00000000003fc558	orr	x8, x9, x8
00000000003fc55c	cbz	x8, 0x3fc93c
00000000003fc560	ldr	x8, [x28, #0x250]
00000000003fc564	cmp	x8, #0x6
00000000003fc568	b.ne	0x3fc598
00000000003fc56c	ldr	x8, [x20]
00000000003fc570	ldr	w9, [x8]
00000000003fc574	mov	w10, #0x756e
00000000003fc578	movk	w10, #0x626d, lsl #16
00000000003fc57c	eor	w9, w9, w10
00000000003fc580	ldrh	w8, [x8, #0x4]
00000000003fc584	mov	w10, #0x7265
00000000003fc588	eor	w8, w8, w10
00000000003fc58c	orr	w8, w9, w8
00000000003fc590	cbz	w8, 0x3fc93c
00000000003fc594	ldr	x8, [x28, #0x250]
00000000003fc598	cmp	x8, #0x7
00000000003fc59c	b.ne	0x3fc5d0
00000000003fc5a0	ldr	x8, [x20]
00000000003fc5a4	ldr	w9, [x8]
00000000003fc5a8	mov	w10, #0x6568
00000000003fc5ac	movk	w10, #0x6461, lsl #16
00000000003fc5b0	eor	w9, w9, w10
00000000003fc5b4	ldur	w8, [x8, #0x3]
00000000003fc5b8	mov	w10, #0x6964
00000000003fc5bc	movk	w10, #0x676e, lsl #16
00000000003fc5c0	eor	w8, w8, w10
00000000003fc5c4	orr	w8, w9, w8
00000000003fc5c8	cbz	w8, 0x3fc93c
00000000003fc5cc	ldr	x8, [x28, #0x250]
00000000003fc5d0	cmp	x8, #0x6
00000000003fc5d4	b.ne	0x3fc604
00000000003fc5d8	ldr	x8, [x20]
00000000003fc5dc	ldr	w9, [x8]
00000000003fc5e0	mov	w10, #0x6469
00000000003fc5e4	movk	w10, #0x6574, lsl #16
00000000003fc5e8	eor	w9, w9, w10
00000000003fc5ec	ldrh	w8, [x8, #0x4]
00000000003fc5f0	mov	w10, #0x6d72
00000000003fc5f4	eor	w8, w8, w10
00000000003fc5f8	orr	w8, w9, w8
00000000003fc5fc	cbz	w8, 0x3fc93c
00000000003fc600	ldr	x8, [x28, #0x250]
00000000003fc604	cmp	x8, #0xc
00000000003fc608	b.ne	0x3fc644
00000000003fc60c	ldr	x8, [x20]
00000000003fc610	ldr	x9, [x8]
00000000003fc614	mov	x10, #0x7262
00000000003fc618	movk	x10, #0x6361, lsl #16
00000000003fc61c	movk	x10, #0x656b, lsl #32
00000000003fc620	movk	x10, #0x7574, lsl #48
00000000003fc624	eor	x9, x9, x10
00000000003fc628	ldr	w8, [x8, #0x8]
00000000003fc62c	mov	w10, #0x6173
00000000003fc630	movk	w10, #0x6567, lsl #16
00000000003fc634	eor	x8, x8, x10
00000000003fc638	orr	x8, x9, x8
00000000003fc63c	cbz	x8, 0x3fc93c
00000000003fc640	ldr	x8, [x28, #0x250]
00000000003fc644	cmp	x8, #0xd
00000000003fc648	b.ne	0x3fc68c
00000000003fc64c	ldr	x8, [x20]
00000000003fc650	ldr	x9, [x8]
00000000003fc654	mov	x10, #0x6f70
00000000003fc658	movk	x10, #0x796c, lsl #16
00000000003fc65c	movk	x10, #0x656d, lsl #32
00000000003fc660	movk	x10, #0x7272, lsl #48
00000000003fc664	eor	x9, x9, x10
00000000003fc668	ldur	x8, [x8, #0x5]
00000000003fc66c	mov	x10, #0x7265
00000000003fc670	movk	x10, #0x6572, lsl #16
00000000003fc674	movk	x10, #0x6570, lsl #32
00000000003fc678	movk	x10, #0x7461, lsl #48
00000000003fc67c	eor	x8, x8, x10
00000000003fc680	orr	x8, x9, x8
00000000003fc684	cbz	x8, 0x3fc93c
00000000003fc688	ldr	x8, [x28, #0x250]
00000000003fc68c	cmp	x8, #0xb
00000000003fc690	b.ne	0x3fc6d4
00000000003fc694	ldr	x8, [x20]
00000000003fc698	ldr	x9, [x8]
00000000003fc69c	mov	x10, #0x6f70
00000000003fc6a0	movk	x10, #0x796c, lsl #16
00000000003fc6a4	movk	x10, #0x656d, lsl #32
00000000003fc6a8	movk	x10, #0x6672, lsl #48
00000000003fc6ac	eor	x9, x9, x10
00000000003fc6b0	ldur	x8, [x8, #0x3]
00000000003fc6b4	mov	x10, #0x6d79
00000000003fc6b8	movk	x10, #0x7265, lsl #16
00000000003fc6bc	movk	x10, #0x6c66, lsl #32
00000000003fc6c0	movk	x10, #0x7069, lsl #48
00000000003fc6c4	eor	x8, x8, x10
00000000003fc6c8	orr	x8, x9, x8
00000000003fc6cc	cbz	x8, 0x3fc93c
00000000003fc6d0	ldr	x8, [x28, #0x250]
00000000003fc6d4	cmp	x8, #0x9
00000000003fc6d8	b.ne	0x3fc8ac
00000000003fc6dc	ldr	x9, [x20]
00000000003fc6e0	b	0x3fc880
00000000003fc6e4	ldr	w9, [x20]
00000000003fc6e8	mov	w10, #0x7473
00000000003fc6ec	movk	w10, #0x7265, lsl #16
00000000003fc6f0	eor	w9, w9, w10
00000000003fc6f4	ldrh	w10, [x20, #0x4]
00000000003fc6f8	mov	w11, #0x6f65
00000000003fc6fc	eor	w10, w10, w11
00000000003fc700	orr	w9, w9, w10
00000000003fc704	cbnz	w9, 0x3fc74c
00000000003fc708	b	0x3fc93c
00000000003fc70c	ldr	x9, [x20]
00000000003fc710	mov	x10, #0x7375
00000000003fc714	movk	x10, #0x7265, lsl #16
00000000003fc718	movk	x10, #0x7473, lsl #32
00000000003fc71c	movk	x10, #0x7265, lsl #48
00000000003fc720	eor	x9, x9, x10
00000000003fc724	ldrh	w10, [x20, #0x8]
00000000003fc728	mov	w11, #0x6f65
00000000003fc72c	eor	x10, x10, x11
00000000003fc730	orr	x9, x9, x10
00000000003fc734	cbz	x9, 0x3fc93c
00000000003fc738	mov	x9, x20
00000000003fc73c	cmp	w8, #0x9
00000000003fc740	b.eq	0x3fc880
00000000003fc744	cmp	w8, #0x7
00000000003fc748	b.eq	0x3fc770
00000000003fc74c	cmp	w8, #0x6
00000000003fc750	b.ne	0x3fc8ac
00000000003fc754	ldr	w9, [x20]
00000000003fc758	mov	w10, #0x756e
00000000003fc75c	movk	w10, #0x626d, lsl #16
00000000003fc760	eor	w9, w9, w10
00000000003fc764	ldrh	w10, [x20, #0x4]
00000000003fc768	mov	w11, #0x7265
00000000003fc76c	b	0x3fc78c
00000000003fc770	ldr	w9, [x20]
00000000003fc774	mov	w10, #0x6568
00000000003fc778	movk	w10, #0x6461, lsl #16
00000000003fc77c	eor	w9, w9, w10
00000000003fc780	ldur	w10, [x20, #0x3]
00000000003fc784	mov	w11, #0x6964
00000000003fc788	movk	w11, #0x676e, lsl #16
00000000003fc78c	eor	w10, w10, w11
00000000003fc790	orr	w9, w9, w10
00000000003fc794	cbz	w9, 0x3fc93c
00000000003fc798	cmp	w8, #0x6
00000000003fc79c	b.ne	0x3fc8ac
00000000003fc7a0	ldr	w8, [x20]
00000000003fc7a4	mov	w9, #0x6469
00000000003fc7a8	movk	w9, #0x6574, lsl #16
00000000003fc7ac	eor	w8, w8, w9
00000000003fc7b0	ldrh	w9, [x20, #0x4]
00000000003fc7b4	mov	w10, #0x6d72
00000000003fc7b8	eor	w9, w9, w10
00000000003fc7bc	orr	w8, w8, w9
; ... (truncated 302 instructions)
```

### `CDXReader::BuildCDReactionStep(CDXReactionStep const*, Page*, RxnReactionStep&)`

- **符号原名**：`__ZN9CDXReader19BuildCDReactionStepEPK15CDXReactionStepP4PageR15RxnReactionStep`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：525 行

```asm
00000000003fcea0	sub	sp, sp, #0x90
00000000003fcea4	stp	x28, x27, [sp, #0x30]
00000000003fcea8	stp	x26, x25, [sp, #0x40]
00000000003fceac	stp	x24, x23, [sp, #0x50]
00000000003fceb0	stp	x22, x21, [sp, #0x60]
00000000003fceb4	stp	x20, x19, [sp, #0x70]
00000000003fceb8	stp	x29, x30, [sp, #0x80]
00000000003fcebc	add	x29, sp, #0x80
00000000003fcec0	mov	x19, x3
00000000003fcec4	str	x2, [sp, #0x18]
00000000003fcec8	mov	x21, x1
00000000003fcecc	mov	x23, x0
00000000003fced0	ldp	x8, x9, [x1, #0x78]
00000000003fced4	cmp	x8, x9
00000000003fced8	b.eq	0x3fcee4
00000000003fcedc	str	wzr, [sp, #0x14]
00000000003fcee0	b	0x3fcf10
00000000003fcee4	ldp	x8, x9, [x21, #0x30]
00000000003fcee8	cmp	x8, x9
00000000003fceec	b.ne	0x3fcf08
00000000003fcef0	ldp	x8, x9, [x21, #0x48]
00000000003fcef4	cmp	x8, x9
00000000003fcef8	b.ne	0x3fcf08
00000000003fcefc	ldp	x8, x9, [x21, #0x90]
00000000003fcf00	cmp	x8, x9
00000000003fcf04	b.eq	0x3fd6a4
00000000003fcf08	mov	w8, #0x1
00000000003fcf0c	str	w8, [sp, #0x14]
00000000003fcf10	mov	x20, x21
00000000003fcf14	ldp	x8, x9, [x20, #0xd8]!
00000000003fcf18	cmp	x8, x9
00000000003fcf1c	b.ne	0x3fcf2c
00000000003fcf20	ldp	x8, x9, [x21, #0xf0]
00000000003fcf24	cmp	x8, x9
00000000003fcf28	b.eq	0x3fd5fc
00000000003fcf2c	add	x22, x21, #0xf0
00000000003fcf30	mov	w8, #0x1
00000000003fcf34	mov	x24, x8
00000000003fcf38	tst	w8, #0x1
00000000003fcf3c	csel	x25, x20, x22, ne
00000000003fcf40	ldp	x26, x8, [x25]
00000000003fcf44	cmp	x26, x8
00000000003fcf48	b.eq	0x3fcfe8
00000000003fcf4c	ldr	x9, [x23, #0x30]
00000000003fcf50	ldr	x10, [x9, #0x8]!
00000000003fcf54	cbz	x10, 0x3fcfe0
00000000003fcf58	ldr	w12, [x26]
00000000003fcf5c	mov	x11, x9
00000000003fcf60	mov	x13, x10
00000000003fcf64	ldr	w14, [x13, #0x20]
00000000003fcf68	add	x15, x13, #0x8
00000000003fcf6c	cmp	w14, w12
00000000003fcf70	csel	x14, x15, x13, lt
00000000003fcf74	csel	x11, x11, x13, lt
00000000003fcf78	ldr	x13, [x14]
00000000003fcf7c	cbnz	x13, 0x3fcf64
00000000003fcf80	cmp	x11, x9
00000000003fcf84	b.eq	0x3fcfe0
00000000003fcf88	ldr	w13, [x11, #0x20]
00000000003fcf8c	cmp	w12, w13
00000000003fcf90	b.lt	0x3fcfe0
00000000003fcf94	ldr	x0, [x11, #0x28]
00000000003fcf98	ldr	w12, [x26, #0x4]
00000000003fcf9c	mov	x11, x9
00000000003fcfa0	ldr	w13, [x10, #0x20]
00000000003fcfa4	add	x14, x10, #0x8
00000000003fcfa8	cmp	w13, w12
00000000003fcfac	csel	x13, x14, x10, lt
00000000003fcfb0	csel	x11, x11, x10, lt
00000000003fcfb4	ldr	x10, [x13]
00000000003fcfb8	cbnz	x10, 0x3fcfa0
00000000003fcfbc	cmp	x11, x9
00000000003fcfc0	b.eq	0x3fcfe0
00000000003fcfc4	ldr	w9, [x11, #0x20]
00000000003fcfc8	cmp	w12, w9
00000000003fcfcc	b.lt	0x3fcfe0
00000000003fcfd0	ldr	x1, [x11, #0x28]
00000000003fcfd4	and	w2, w24, #0x1
00000000003fcfd8	bl	__ZNK6CDAtom13DefineAtomMapEPS_b
00000000003fcfdc	ldr	x8, [x25, #0x8]
00000000003fcfe0	add	x26, x26, #0x8
00000000003fcfe4	b	0x3fcf44
00000000003fcfe8	mov	w8, #0x0
00000000003fcfec	tbnz	w24, #0x0, 0x3fcf34
00000000003fcff0	ldr	w8, [sp, #0x14]
00000000003fcff4	cbz	w8, 0x3fd5d8
00000000003fcff8	ldp	x24, x8, [x21, #0x90]
00000000003fcffc	cmp	x24, x8
00000000003fd000	b.eq	0x3fd1a8
00000000003fd004	add	x26, x23, #0x68
00000000003fd008	add	x25, x19, #0x60
00000000003fd00c	add	x9, x19, #0x70
00000000003fd010	add	x27, x19, #0x90
00000000003fd014	add	x8, x19, #0xa0
00000000003fd018	stp	x8, x9, [sp]
00000000003fd01c	adrp	x20, 637 ; 0x67a000
00000000003fd020	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fd024	str	x24, [sp, #0x28]
00000000003fd028	add	x3, sp, #0x28
00000000003fd02c	add	x4, sp, #0x20
00000000003fd030	mov	x0, x26
00000000003fd034	mov	x1, x24
00000000003fd038	mov	x2, x20
00000000003fd03c	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDGroupLikeThingEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003fd040	ldr	x28, [x0, #0x28]
00000000003fd044	cbz	x28, 0x3fd198
00000000003fd048	ldp	x9, x8, [x19, #0x68]
00000000003fd04c	cmp	x9, x8
00000000003fd050	b.hs	0x3fd060
00000000003fd054	str	x28, [x9], #0x8
00000000003fd058	str	x9, [x19, #0x68]
00000000003fd05c	b	0x3fd0f0
00000000003fd060	ldr	x10, [x25]
00000000003fd064	sub	x9, x9, x10
00000000003fd068	asr	x22, x9, #3
00000000003fd06c	add	x9, x22, #0x1
00000000003fd070	lsr	x11, x9, #61
00000000003fd074	cbnz	x11, 0x3fd6b4
00000000003fd078	sub	x8, x8, x10
00000000003fd07c	asr	x10, x8, #2
00000000003fd080	cmp	x10, x9
00000000003fd084	csel	x9, x10, x9, hi
00000000003fd088	mov	x10, #0x7ffffffffffffff8
00000000003fd08c	cmp	x8, x10
00000000003fd090	mov	x8, #0x1fffffffffffffff
00000000003fd094	csel	x1, x9, x8, lo
00000000003fd098	cbz	x1, 0x3fd0a8
00000000003fd09c	ldr	x0, [sp, #0x8]
00000000003fd0a0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003fd0a4	b	0x3fd0ac
00000000003fd0a8	mov	x0, #0x0
00000000003fd0ac	add	x9, x0, x22, lsl #3
00000000003fd0b0	mov	x10, x9
00000000003fd0b4	str	x28, [x10], #0x8
00000000003fd0b8	ldp	x11, x8, [x19, #0x60]
00000000003fd0bc	cmp	x8, x11
00000000003fd0c0	b.eq	0x3fd0d8
00000000003fd0c4	ldr	x12, [x8, #-0x8]!
00000000003fd0c8	str	x12, [x9, #-0x8]!
00000000003fd0cc	cmp	x8, x11
00000000003fd0d0	b.ne	0x3fd0c4
00000000003fd0d4	ldr	x8, [x25]
00000000003fd0d8	add	x11, x0, x1, lsl #3
00000000003fd0dc	stp	x9, x10, [x19, #0x60]
00000000003fd0e0	str	x11, [x19, #0x70]
00000000003fd0e4	cbz	x8, 0x3fd0f0
00000000003fd0e8	mov	x0, x8
00000000003fd0ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003fd0f0	ldp	x9, x8, [x19, #0x98]
00000000003fd0f4	cmp	x9, x8
00000000003fd0f8	b.hs	0x3fd108
00000000003fd0fc	str	x28, [x9], #0x8
00000000003fd100	str	x9, [x19, #0x98]
00000000003fd104	b	0x3fd198
00000000003fd108	ldr	x10, [x27]
00000000003fd10c	sub	x9, x9, x10
00000000003fd110	asr	x22, x9, #3
00000000003fd114	add	x9, x22, #0x1
00000000003fd118	lsr	x11, x9, #61
00000000003fd11c	cbnz	x11, 0x3fd6bc
00000000003fd120	sub	x8, x8, x10
00000000003fd124	asr	x10, x8, #2
00000000003fd128	cmp	x10, x9
00000000003fd12c	csel	x9, x10, x9, hi
00000000003fd130	mov	x10, #0x7ffffffffffffff8
00000000003fd134	cmp	x8, x10
00000000003fd138	mov	x8, #0x1fffffffffffffff
00000000003fd13c	csel	x1, x9, x8, lo
00000000003fd140	cbz	x1, 0x3fd150
00000000003fd144	ldr	x0, [sp]
00000000003fd148	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003fd14c	b	0x3fd154
00000000003fd150	mov	x0, #0x0
00000000003fd154	add	x9, x0, x22, lsl #3
00000000003fd158	mov	x10, x9
00000000003fd15c	str	x28, [x10], #0x8
00000000003fd160	ldp	x11, x8, [x19, #0x90]
00000000003fd164	cmp	x8, x11
00000000003fd168	b.eq	0x3fd180
00000000003fd16c	ldr	x12, [x8, #-0x8]!
00000000003fd170	str	x12, [x9, #-0x8]!
00000000003fd174	cmp	x8, x11
00000000003fd178	b.ne	0x3fd16c
00000000003fd17c	ldr	x8, [x27]
00000000003fd180	add	x11, x0, x1, lsl #3
00000000003fd184	stp	x9, x10, [x19, #0x90]
00000000003fd188	str	x11, [x19, #0xa0]
00000000003fd18c	cbz	x8, 0x3fd198
00000000003fd190	mov	x0, x8
00000000003fd194	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003fd198	add	x24, x24, #0x4
00000000003fd19c	ldr	x8, [x21, #0x98]
00000000003fd1a0	cmp	x24, x8
00000000003fd1a4	b.ne	0x3fd024
00000000003fd1a8	ldp	x24, x8, [x21, #0xa8]
00000000003fd1ac	cmp	x24, x8
00000000003fd1b0	b.eq	0x3fd358
00000000003fd1b4	add	x26, x23, #0x68
00000000003fd1b8	add	x25, x19, #0x78
00000000003fd1bc	add	x9, x19, #0x88
00000000003fd1c0	add	x27, x19, #0xa8
00000000003fd1c4	add	x8, x19, #0xb8
00000000003fd1c8	stp	x8, x9, [sp]
00000000003fd1cc	adrp	x20, 637 ; 0x67a000
00000000003fd1d0	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fd1d4	str	x24, [sp, #0x28]
00000000003fd1d8	add	x3, sp, #0x28
00000000003fd1dc	add	x4, sp, #0x20
00000000003fd1e0	mov	x0, x26
00000000003fd1e4	mov	x1, x24
00000000003fd1e8	mov	x2, x20
00000000003fd1ec	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDGroupLikeThingEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003fd1f0	ldr	x28, [x0, #0x28]
00000000003fd1f4	cbz	x28, 0x3fd348
00000000003fd1f8	ldp	x9, x8, [x19, #0x80]
00000000003fd1fc	cmp	x9, x8
00000000003fd200	b.hs	0x3fd210
00000000003fd204	str	x28, [x9], #0x8
00000000003fd208	str	x9, [x19, #0x80]
00000000003fd20c	b	0x3fd2a0
00000000003fd210	ldr	x10, [x25]
00000000003fd214	sub	x9, x9, x10
00000000003fd218	asr	x22, x9, #3
00000000003fd21c	add	x9, x22, #0x1
00000000003fd220	lsr	x11, x9, #61
00000000003fd224	cbnz	x11, 0x3fd6b4
00000000003fd228	sub	x8, x8, x10
00000000003fd22c	asr	x10, x8, #2
00000000003fd230	cmp	x10, x9
00000000003fd234	csel	x9, x10, x9, hi
00000000003fd238	mov	x10, #0x7ffffffffffffff8
00000000003fd23c	cmp	x8, x10
00000000003fd240	mov	x8, #0x1fffffffffffffff
00000000003fd244	csel	x1, x9, x8, lo
00000000003fd248	cbz	x1, 0x3fd258
00000000003fd24c	ldr	x0, [sp, #0x8]
00000000003fd250	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP8CDObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003fd254	b	0x3fd25c
00000000003fd258	mov	x0, #0x0
00000000003fd25c	add	x9, x0, x22, lsl #3
00000000003fd260	mov	x10, x9
00000000003fd264	str	x28, [x10], #0x8
00000000003fd268	ldp	x11, x8, [x19, #0x78]
00000000003fd26c	cmp	x8, x11
00000000003fd270	b.eq	0x3fd288
00000000003fd274	ldr	x12, [x8, #-0x8]!
00000000003fd278	str	x12, [x9, #-0x8]!
00000000003fd27c	cmp	x8, x11
00000000003fd280	b.ne	0x3fd274
00000000003fd284	ldr	x8, [x25]
; ... (truncated 275 instructions)
```

### `CDXReader::BuildCDGraphic(CDXGraphic const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader14BuildCDGraphicEPK10CDXGraphicP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：445 行

```asm
0000000000400b68	sub	sp, sp, #0xf0
0000000000400b6c	stp	d13, d12, [sp, #0x80]
0000000000400b70	stp	d11, d10, [sp, #0x90]
0000000000400b74	stp	d9, d8, [sp, #0xa0]
0000000000400b78	stp	x24, x23, [sp, #0xb0]
0000000000400b7c	stp	x22, x21, [sp, #0xc0]
0000000000400b80	stp	x20, x19, [sp, #0xd0]
0000000000400b84	stp	x29, x30, [sp, #0xe0]
0000000000400b88	add	x29, sp, #0xe0
0000000000400b8c	ldr	w8, [x1, #0x138]
0000000000400b90	sub	w8, w8, #0x1
0000000000400b94	cmp	w8, #0x6
0000000000400b98	b.hi	0x400bf8
0000000000400b9c	mov	x21, x3
0000000000400ba0	mov	x22, x2
0000000000400ba4	mov	x19, x1
0000000000400ba8	mov	x20, x0
0000000000400bac	adrp	x9, 410 ; 0x59a000
0000000000400bb0	add	x9, x9, #0x62e
0000000000400bb4	adr	x10, #16
0000000000400bb8	ldrb	w11, [x9, x8]
0000000000400bbc	add	x10, x10, x11, lsl #2
0000000000400bc0	br	x10
0000000000400bc4	mov	x0, x20
0000000000400bc8	mov	x1, x19
0000000000400bcc	mov	x2, x22
0000000000400bd0	mov	x3, x21
0000000000400bd4	ldp	x29, x30, [sp, #0xe0]
0000000000400bd8	ldp	x20, x19, [sp, #0xd0]
0000000000400bdc	ldp	x22, x21, [sp, #0xc0]
0000000000400be0	ldp	x24, x23, [sp, #0xb0]
0000000000400be4	ldp	d9, d8, [sp, #0xa0]
0000000000400be8	ldp	d11, d10, [sp, #0x90]
0000000000400bec	ldp	d13, d12, [sp, #0x80]
0000000000400bf0	add	sp, sp, #0xf0
0000000000400bf4	b	__ZN9CDXReader12BuildCDArrowEPK10CDXGraphicP4Pageb
0000000000400bf8	mov	x23, #0x0
0000000000400bfc	b	0x40120c
0000000000400c00	ldr	w1, [x19, #0x8]
0000000000400c04	mov	x0, x22
0000000000400c08	bl	__ZN4Page15MakeCDRectangleEi
0000000000400c0c	mov	x23, x0
0000000000400c10	ldr	w1, [x19, #0x144]
0000000000400c14	bl	__ZN18CDGraphicRectangle20SetStylesFromSubtypeEi
0000000000400c18	ldr	x8, [x23]
0000000000400c1c	ldr	x8, [x8, #0x4d8]
0000000000400c20	mov	x0, x23
0000000000400c24	blr	x8
0000000000400c28	cbz	w0, 0x400c4c
0000000000400c2c	ldrh	w8, [x19, #0x1ba]
0000000000400c30	cbz	w8, 0x400c4c
0000000000400c34	sxth	w8, w8
0000000000400c38	scvtf	d0, w8
0000000000400c3c	mov	x8, #0x4059000000000000
0000000000400c40	fmov	d1, x8
0000000000400c44	fdiv	d0, d0, d1
0000000000400c48	str	d0, [x23, #0x1a8]
0000000000400c4c	ldrh	w8, [x19, #0x18a]
0000000000400c50	cbz	w8, 0x400c84
0000000000400c54	sxth	w8, w8
0000000000400c58	cmp	w8, #0x0
0000000000400c5c	cneg	w8, w8, mi
0000000000400c60	and	w8, w8, #0xffff
0000000000400c64	ucvtf	d0, w8
0000000000400c68	mov	x8, #0x4059000000000000
0000000000400c6c	fmov	d1, x8
0000000000400c70	fdiv	d0, d0, d1
0000000000400c74	ldr	x8, [x23]
0000000000400c78	ldr	x8, [x8, #0x570]
0000000000400c7c	mov	x0, x23
0000000000400c80	blr	x8
0000000000400c84	mov	w24, #0x0
0000000000400c88	b	0x400e4c
0000000000400c8c	ldr	w1, [x19, #0x8]
0000000000400c90	mov	x0, x22
0000000000400c94	bl	__ZN4Page13MakeCDEllipseEi
0000000000400c98	mov	x23, x0
0000000000400c9c	ldr	w1, [x19, #0x148]
0000000000400ca0	bl	__ZN16CDGraphicEllipse20SetStylesFromSubtypeEi
0000000000400ca4	ldrh	w8, [x19, #0x18a]
0000000000400ca8	cbz	w8, 0x400cdc
0000000000400cac	sxth	w8, w8
0000000000400cb0	cmp	w8, #0x0
0000000000400cb4	cneg	w8, w8, mi
0000000000400cb8	and	w8, w8, #0xffff
0000000000400cbc	ucvtf	d0, w8
0000000000400cc0	mov	x8, #0x4059000000000000
0000000000400cc4	fmov	d1, x8
0000000000400cc8	fdiv	d0, d0, d1
0000000000400ccc	ldr	x8, [x23]
0000000000400cd0	ldr	x8, [x8, #0x570]
0000000000400cd4	mov	x0, x23
0000000000400cd8	blr	x8
0000000000400cdc	ldrh	w8, [x19, #0x1bc]
0000000000400ce0	cmp	w8, #0x3e8
0000000000400ce4	b.eq	0x400d14
0000000000400ce8	sxth	w8, w8
0000000000400cec	cmp	w8, #0x0
0000000000400cf0	cneg	w8, w8, mi
0000000000400cf4	and	w8, w8, #0xffff
0000000000400cf8	ucvtf	d0, w8
0000000000400cfc	fmov	d1, #10.00000000
0000000000400d00	fdiv	d0, d0, d1
0000000000400d04	ldr	x8, [x23]
0000000000400d08	ldr	x8, [x8, #0x578]
0000000000400d0c	mov	x0, x23
0000000000400d10	blr	x8
0000000000400d14	ldrb	w8, [x19, #0x148]
0000000000400d18	tst	w8, #0x1
0000000000400d1c	cset	w24, eq
0000000000400d20	cbnz	x23, 0x400e84
0000000000400d24	b	0x40120c
0000000000400d28	ldr	w8, [x19, #0x150]
0000000000400d2c	cmp	w8, #0x2
0000000000400d30	b.lo	0x400d4c
0000000000400d34	sub	w9, w8, #0x200
0000000000400d38	cmp	w9, #0x2
0000000000400d3c	b.lo	0x400d4c
0000000000400d40	sub	w9, w8, #0x100
0000000000400d44	cmp	w9, #0x1
0000000000400d48	b.hi	0x401234
0000000000400d4c	adrp	x8, 400 ; 0x590000
0000000000400d50	add	x8, x8, #0xd94
0000000000400d54	ldr	w1, [x8]
0000000000400d58	mov	x0, x22
0000000000400d5c	bl	__ZN4Page13MakeCDEllipseEi
0000000000400d60	mov	x23, x0
0000000000400d64	mov	w8, #0x1
0000000000400d68	strb	w8, [x0, #0x1b0]
0000000000400d6c	ldr	w8, [x19, #0x148]
0000000000400d70	and	w1, w8, #0xfffffffe
0000000000400d74	bl	__ZN16CDGraphicEllipse20SetStylesFromSubtypeEi
0000000000400d78	ldr	w8, [x19, #0x150]
0000000000400d7c	cmp	w8, #0x1
0000000000400d80	b.eq	0x400d94
0000000000400d84	cmp	w8, #0x201
0000000000400d88	b.eq	0x400d94
0000000000400d8c	cmp	w8, #0x101
0000000000400d90	b.ne	0x400e04
0000000000400d94	mov	w24, #0x1
0000000000400d98	b	0x400e08
0000000000400d9c	mov	x0, x20
0000000000400da0	mov	x1, x19
0000000000400da4	mov	x2, x22
0000000000400da8	mov	x3, x21
0000000000400dac	ldp	x29, x30, [sp, #0xe0]
0000000000400db0	ldp	x20, x19, [sp, #0xd0]
0000000000400db4	ldp	x22, x21, [sp, #0xc0]
0000000000400db8	ldp	x24, x23, [sp, #0xb0]
0000000000400dbc	ldp	d9, d8, [sp, #0xa0]
0000000000400dc0	ldp	d11, d10, [sp, #0x90]
0000000000400dc4	ldp	d13, d12, [sp, #0x80]
0000000000400dc8	add	sp, sp, #0xf0
0000000000400dcc	b	__ZN9CDXReader14BuildCDBracketEPK10CDXGraphicP4Pageb
0000000000400dd0	mov	x0, x20
0000000000400dd4	mov	x1, x19
0000000000400dd8	mov	x2, x22
0000000000400ddc	mov	x3, x21
0000000000400de0	ldp	x29, x30, [sp, #0xe0]
0000000000400de4	ldp	x20, x19, [sp, #0xd0]
0000000000400de8	ldp	x22, x21, [sp, #0xc0]
0000000000400dec	ldp	x24, x23, [sp, #0xb0]
0000000000400df0	ldp	d9, d8, [sp, #0xa0]
0000000000400df4	ldp	d11, d10, [sp, #0x90]
0000000000400df8	ldp	d13, d12, [sp, #0x80]
0000000000400dfc	add	sp, sp, #0xf0
0000000000400e00	b	__ZN9CDXReader13BuildCDSymbolEPK10CDXGraphicP4Pageb
0000000000400e04	mov	w24, #0x0
0000000000400e08	and	w9, w8, #0xfffffffe
0000000000400e0c	cmp	w9, #0x100
0000000000400e10	b.ne	0x400e2c
0000000000400e14	ldr	x8, [x23]
0000000000400e18	ldr	x8, [x8, #0x560]
0000000000400e1c	mov	x0, x23
0000000000400e20	mov	w1, #0x1
0000000000400e24	blr	x8
0000000000400e28	ldr	w8, [x19, #0x150]
0000000000400e2c	and	w8, w8, #0xfffffffe
0000000000400e30	cmp	w8, #0x200
0000000000400e34	b.ne	0x400e4c
0000000000400e38	ldr	x8, [x23]
0000000000400e3c	ldr	x8, [x8, #0x558]
0000000000400e40	mov	x0, x23
0000000000400e44	mov	w1, #0x1
0000000000400e48	blr	x8
0000000000400e4c	ldrh	w8, [x19, #0x1bc]
0000000000400e50	cmp	w8, #0x3e8
0000000000400e54	b.eq	0x400e84
0000000000400e58	sxth	w8, w8
0000000000400e5c	cmp	w8, #0x0
0000000000400e60	cneg	w8, w8, mi
0000000000400e64	and	w8, w8, #0xffff
0000000000400e68	ucvtf	d0, w8
0000000000400e6c	fmov	d1, #10.00000000
0000000000400e70	fdiv	d0, d0, d1
0000000000400e74	ldr	x8, [x23]
0000000000400e78	ldr	x8, [x8, #0x578]
0000000000400e7c	mov	x0, x23
0000000000400e80	blr	x8
0000000000400e84	ldrb	w8, [x19, #0x198]
0000000000400e88	cbz	w8, 0x400f18
0000000000400e8c	ldrb	w8, [x19, #0x1a8]
0000000000400e90	cbz	w8, 0x400f18
0000000000400e94	ldrb	w8, [x19, #0x1b8]
0000000000400e98	cbz	w8, 0x400f18
0000000000400e9c	add	x1, x19, #0x18c
0000000000400ea0	add	x8, sp, #0x30
0000000000400ea4	mov	x0, x20
0000000000400ea8	mov	x2, x21
0000000000400eac	mov	w3, #0x0
0000000000400eb0	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000400eb4	ldr	x8, [x23]
0000000000400eb8	ldr	x8, [x8, #0x200]
0000000000400ebc	add	x1, sp, #0x30
0000000000400ec0	mov	x0, x23
0000000000400ec4	blr	x8
0000000000400ec8	add	x1, x19, #0x19c
0000000000400ecc	add	x8, sp, #0x30
0000000000400ed0	mov	x0, x20
0000000000400ed4	mov	x2, x21
0000000000400ed8	mov	w3, #0x0
0000000000400edc	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000400ee0	ldr	x8, [x23]
0000000000400ee4	ldr	x8, [x8, #0x480]
0000000000400ee8	add	x1, sp, #0x30
0000000000400eec	mov	x0, x23
0000000000400ef0	blr	x8
0000000000400ef4	add	x1, x19, #0x1ac
0000000000400ef8	add	x8, sp, #0x30
0000000000400efc	mov	x0, x20
0000000000400f00	mov	x2, x21
0000000000400f04	mov	w3, #0x0
0000000000400f08	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000400f0c	ldr	x8, [x23]
0000000000400f10	ldr	x8, [x8, #0x488]
0000000000400f14	b	0x401154
0000000000400f18	stp	xzr, xzr, [sp, #0x68]
0000000000400f1c	str	xzr, [sp, #0x78]
0000000000400f20	stp	xzr, xzr, [sp, #0x50]
0000000000400f24	str	xzr, [sp, #0x60]
0000000000400f28	ldrb	w8, [x19, #0x178]
0000000000400f2c	cbz	w8, 0x400f8c
0000000000400f30	ldrb	w8, [x19, #0x188]
0000000000400f34	cbz	w8, 0x400f8c
0000000000400f38	add	x1, x19, #0x16c
0000000000400f3c	add	x8, sp, #0x30
0000000000400f40	mov	x0, x20
0000000000400f44	mov	x2, x21
0000000000400f48	mov	w3, #0x0
0000000000400f4c	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
; ... (truncated 195 instructions)
```

### `CDXReader::RepositionAltGroups(Page*)`

- **符号原名**：`__ZN9CDXReader19RepositionAltGroupsEP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：427 行

```asm
00000000003fb654	stp	d13, d12, [sp, #-0x90]!
00000000003fb658	stp	d11, d10, [sp, #0x10]
00000000003fb65c	stp	d9, d8, [sp, #0x20]
00000000003fb660	stp	x28, x27, [sp, #0x30]
00000000003fb664	stp	x26, x25, [sp, #0x40]
00000000003fb668	stp	x24, x23, [sp, #0x50]
00000000003fb66c	stp	x22, x21, [sp, #0x60]
00000000003fb670	stp	x20, x19, [sp, #0x70]
00000000003fb674	stp	x29, x30, [sp, #0x80]
00000000003fb678	add	x29, sp, #0x80
00000000003fb67c	sub	sp, sp, #0x5e0
00000000003fb680	ldp	x9, x8, [x0, #0xb0]
00000000003fb684	cmp	x8, x9
00000000003fb688	b.eq	0x3fbbec
00000000003fb68c	mov	x20, x0
00000000003fb690	str	x1, [sp, #0x30]
00000000003fb694	ldr	x0, [x1, #0x8]
00000000003fb698	bl	__ZN12DocumentBase11GetMainPageEv
00000000003fb69c	mov	x21, x0
00000000003fb6a0	add	x0, x0, #0x518
00000000003fb6a4	ldr	x8, [x21, #0x518]
00000000003fb6a8	ldr	x8, [x8, #0xf8]
00000000003fb6ac	blr	x8
00000000003fb6b0	ldr	x1, [x21, #0x570]
00000000003fb6b4	sub	x0, x29, #0xa0
00000000003fb6b8	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003fb6bc	sub	x8, x29, #0xb8
00000000003fb6c0	add	x8, x8, #0x8
00000000003fb6c4	stp	xzr, xzr, [x29, #-0xb0]
00000000003fb6c8	stur	x8, [x29, #-0xb8]
00000000003fb6cc	ldp	x21, x19, [x20, #0xb0]
00000000003fb6d0	cmp	x21, x19
00000000003fb6d4	b.eq	0x3fb7ec
00000000003fb6d8	add	x8, sp, #0x350
00000000003fb6dc	add	x25, x8, #0x8
00000000003fb6e0	ldr	x8, [sp, #0x30]
00000000003fb6e4	add	x22, x8, #0xc8
00000000003fb6e8	add	x26, x8, #0xd0
00000000003fb6ec	adrp	x23, 664 ; 0x693000
00000000003fb6f0	add	x23, x23, #0x818
00000000003fb6f4	adrp	x24, 666 ; 0x695000
00000000003fb6f8	add	x24, x24, #0xa68
00000000003fb6fc	add	x0, sp, #0x350
00000000003fb700	mov	x1, x21
00000000003fb704	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003fb708	ldr	x27, [sp, #0x350]
00000000003fb70c	cmp	x27, x25
00000000003fb710	b.eq	0x3fb7bc
00000000003fb714	ldr	x8, [x27, #0x20]
00000000003fb718	str	x8, [sp, #0x70]
00000000003fb71c	add	x1, sp, #0x70
00000000003fb720	mov	x0, x22
00000000003fb724	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000003fb728	mov	x8, x0
00000000003fb72c	ldr	x0, [sp, #0x70]
00000000003fb730	cmp	x26, x8
00000000003fb734	b.eq	0x3fb764
00000000003fb738	cbz	x0, 0x3fb784
00000000003fb73c	mov	x1, x23
00000000003fb740	mov	x2, x24
00000000003fb744	mov	x3, #0x0
00000000003fb748	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fb74c	cbz	x0, 0x3fb784
00000000003fb750	ldr	x1, [x0, #0xf8]
00000000003fb754	cbz	x1, 0x3fb784
00000000003fb758	sub	x0, x29, #0xa0
00000000003fb75c	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000003fb760	b	0x3fb784
00000000003fb764	str	x0, [sp, #0xc0]
00000000003fb768	sub	x0, x29, #0xb8
00000000003fb76c	add	x1, sp, #0xc0
00000000003fb770	add	x2, sp, #0xc0
00000000003fb774	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003fb778	ldr	x1, [sp, #0x70]
00000000003fb77c	sub	x0, x29, #0xa0
00000000003fb780	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000003fb784	ldr	x9, [x27, #0x8]
00000000003fb788	cbz	x9, 0x3fb79c
00000000003fb78c	mov	x8, x9
00000000003fb790	ldr	x9, [x9]
00000000003fb794	cbnz	x9, 0x3fb78c
00000000003fb798	b	0x3fb7b0
00000000003fb79c	ldr	x8, [x27, #0x10]
00000000003fb7a0	ldr	x9, [x8]
00000000003fb7a4	cmp	x9, x27
00000000003fb7a8	mov	x27, x8
00000000003fb7ac	b.ne	0x3fb79c
00000000003fb7b0	mov	x27, x8
00000000003fb7b4	cmp	x8, x25
00000000003fb7b8	b.ne	0x3fb714
00000000003fb7bc	sub	x0, x29, #0xa0
00000000003fb7c0	add	x1, sp, #0x350
00000000003fb7c4	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000003fb7c8	add	x0, sp, #0x350
00000000003fb7cc	sub	x1, x29, #0xb8
00000000003fb7d0	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000003fb7d4	ldr	x1, [sp, #0x358]
00000000003fb7d8	add	x0, sp, #0x350
00000000003fb7dc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003fb7e0	add	x21, x21, #0x18
00000000003fb7e4	cmp	x21, x19
00000000003fb7e8	b.ne	0x3fb6fc
00000000003fb7ec	add	x0, sp, #0x350
00000000003fb7f0	sub	x2, x29, #0xa0
00000000003fb7f4	ldr	x22, [sp, #0x30]
00000000003fb7f8	mov	x1, x22
00000000003fb7fc	mov	w3, #0x0
00000000003fb800	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003fb804	add	x8, sp, #0x330
00000000003fb808	add	x0, sp, #0x350
00000000003fb80c	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000003fb810	ldp	x21, x8, [x20, #0xb0]
00000000003fb814	str	x8, [sp, #0x18]
00000000003fb818	cmp	x21, x8
00000000003fb81c	b.eq	0x3fbbac
00000000003fb820	ldr	d11, [sp, #0x348]
00000000003fb824	add	x8, sp, #0x70
00000000003fb828	add	x9, x8, #0x8
00000000003fb82c	add	x8, sp, #0x318
00000000003fb830	add	x28, x8, #0x8
00000000003fb834	add	x23, x22, #0xc8
00000000003fb838	add	x24, x22, #0xd0
00000000003fb83c	add	x8, sp, #0x38
00000000003fb840	add	x19, x8, #0x8
00000000003fb844	add	x8, sp, #0xc0
00000000003fb848	add	x8, x8, #0x238
00000000003fb84c	stp	x9, x8, [sp, #0x8]
00000000003fb850	fmov	d8, #0.50000000
00000000003fb854	movi	d9, #0000000000000000
00000000003fb858	adrp	x8, 644 ; 0x67f000
00000000003fb85c	add	x8, x8, #0x120
00000000003fb860	adrp	x25, 664 ; 0x693000
00000000003fb864	add	x25, x25, #0x818
00000000003fb868	add	x8, x8, #0x10
00000000003fb86c	str	x8, [sp]
00000000003fb870	fmov	d10, #3.00000000
00000000003fb874	stp	x24, x23, [sp, #0x20]
00000000003fb878	add	x0, sp, #0x318
00000000003fb87c	mov	x1, x21
00000000003fb880	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003fb884	add	x0, sp, #0xc0
00000000003fb888	add	x2, sp, #0x318
00000000003fb88c	mov	x1, x22
00000000003fb890	mov	w3, #0x0
00000000003fb894	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003fb898	add	x8, sp, #0xa0
00000000003fb89c	add	x0, sp, #0xc0
00000000003fb8a0	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
00000000003fb8a4	ldr	d12, [sp, #0xa8]
00000000003fb8a8	mov	x0, x22
00000000003fb8ac	mov	w1, #0x805
00000000003fb8b0	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000003fb8b4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003fb8b8	fsub	d1, d11, d12
00000000003fb8bc	fmul	d0, d0, d8
00000000003fb8c0	fadd	d11, d1, d0
00000000003fb8c4	ldr	x8, [sp, #0x8]
00000000003fb8c8	stp	xzr, xzr, [x8]
00000000003fb8cc	mov	x8, #0x3ff0000000000000
00000000003fb8d0	str	x8, [sp, #0x70]
00000000003fb8d4	str	x8, [sp, #0x88]
00000000003fb8d8	ldr	d0, [sp, #0x330]
00000000003fb8dc	ldr	d1, [sp, #0xa0]
00000000003fb8e0	fsub	d0, d0, d1
00000000003fb8e4	fadd	d1, d11, d9
00000000003fb8e8	fadd	d0, d0, d9
00000000003fb8ec	stp	d1, d0, [sp, #0x90]
00000000003fb8f0	ldr	x20, [sp, #0x318]
00000000003fb8f4	cmp	x20, x28
00000000003fb8f8	b.eq	0x3fbb6c
00000000003fb8fc	mov	x26, #0x0
00000000003fb900	ldr	x27, [x20, #0x20]
00000000003fb904	ldr	x8, [x27]
00000000003fb908	ldr	x8, [x8, #0x2e0]
00000000003fb90c	add	x1, sp, #0x70
00000000003fb910	mov	x0, x27
00000000003fb914	blr	x8
00000000003fb918	cbnz	x26, 0x3fb938
00000000003fb91c	mov	x0, x27
00000000003fb920	mov	x1, x25
00000000003fb924	adrp	x2, 667 ; 0x696000
00000000003fb928	add	x2, x2, #0x428
00000000003fb92c	mov	x3, #0x0
00000000003fb930	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fb934	mov	x26, x0
00000000003fb938	ldr	x9, [x20, #0x8]
00000000003fb93c	cbz	x9, 0x3fb950
00000000003fb940	mov	x8, x9
00000000003fb944	ldr	x9, [x9]
00000000003fb948	cbnz	x9, 0x3fb940
00000000003fb94c	b	0x3fb964
00000000003fb950	ldr	x8, [x20, #0x10]
00000000003fb954	ldr	x9, [x8]
00000000003fb958	cmp	x9, x20
00000000003fb95c	mov	x20, x8
00000000003fb960	b.ne	0x3fb950
00000000003fb964	mov	x20, x8
00000000003fb968	cmp	x8, x28
00000000003fb96c	b.ne	0x3fb900
00000000003fb970	cbz	x26, 0x3fbb6c
00000000003fb974	ldr	d13, [x26, #0x240]
00000000003fb978	mov	x0, x22
00000000003fb97c	mov	w1, #0x805
00000000003fb980	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000003fb984	bl	__ZNK9CDVariant8AsDoubleEv
00000000003fb988	ldr	x20, [sp, #0x318]
00000000003fb98c	cmp	x20, x28
00000000003fb990	b.eq	0x3fbb6c
00000000003fb994	fdiv	d12, d0, d10
00000000003fb998	fadd	d13, d13, d12
00000000003fb99c	ldr	x8, [x20, #0x20]
00000000003fb9a0	str	x8, [sp, #0x68]
00000000003fb9a4	add	x1, sp, #0x68
00000000003fb9a8	mov	x0, x23
00000000003fb9ac	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000003fb9b0	cmp	x24, x0
00000000003fb9b4	b.eq	0x3fbb34
00000000003fb9b8	ldr	x0, [sp, #0x68]
00000000003fb9bc	cbz	x0, 0x3fbb34
00000000003fb9c0	mov	x1, x25
00000000003fb9c4	adrp	x2, 646 ; 0x681000
00000000003fb9c8	add	x2, x2, #0xf18
00000000003fb9cc	mov	x3, #0x0
00000000003fb9d0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fb9d4	cbz	x0, 0x3fbb34
00000000003fb9d8	mov	x26, x0
00000000003fb9dc	ldrsb	w8, [x0, #0x107]
00000000003fb9e0	tbnz	w8, #0x1f, 0x3fb9f0
00000000003fb9e4	and	x8, x8, #0xff
00000000003fb9e8	cbnz	x8, 0x3fb9f8
00000000003fb9ec	b	0x3fbb34
00000000003fb9f0	ldr	x8, [x26, #0xf8]
00000000003fb9f4	cbz	x8, 0x3fbb34
00000000003fb9f8	ldr	x8, [x26]
00000000003fb9fc	ldr	x9, [x8, #0x1f8]
00000000003fba00	add	x8, sp, #0x50
00000000003fba04	mov	x0, x26
00000000003fba08	blr	x9
00000000003fba0c	add	x0, sp, #0x350
00000000003fba10	bl	__ZNK11CdSelection20RefreshCachedRLogicsEv
00000000003fba14	ldr	x1, [sp, #0x458]
00000000003fba18	add	x0, sp, #0x38
00000000003fba1c	bl	__ZNSt3__13setIP8CDRLogic16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003fba20	ldr	x23, [sp, #0x38]
00000000003fba24	cmp	x23, x19
00000000003fba28	b.eq	0x3fbb18
00000000003fba2c	add	x24, x26, #0xf0
00000000003fba30	ldr	x27, [x23, #0x20]
00000000003fba34	ldr	x25, [x27, #0x210]
00000000003fba38	ldr	x22, [x27, #0x218]
; ... (truncated 177 instructions)
```

### `CDXReader::BuildCDObject(CDXObject const*, Page*, bool, bool)`

- **符号原名**：`__ZN9CDXReader13BuildCDObjectEPK9CDXObjectP4Pagebb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：409 行

```asm
00000000003fbd00	sub	sp, sp, #0x90
00000000003fbd04	stp	x28, x27, [sp, #0x30]
00000000003fbd08	stp	x26, x25, [sp, #0x40]
00000000003fbd0c	stp	x24, x23, [sp, #0x50]
00000000003fbd10	stp	x22, x21, [sp, #0x60]
00000000003fbd14	stp	x20, x19, [sp, #0x70]
00000000003fbd18	stp	x29, x30, [sp, #0x80]
00000000003fbd1c	add	x29, sp, #0x80
00000000003fbd20	mov	x21, x2
00000000003fbd24	mov	x19, x1
00000000003fbd28	mov	x20, x0
00000000003fbd2c	ldp	x26, x25, [x2, #0x20]
00000000003fbd30	ldp	x28, x27, [x0, #0xe0]
00000000003fbd34	cbz	x1, 0x3fc160
00000000003fbd38	mov	x24, x4
00000000003fbd3c	mov	x22, x3
00000000003fbd40	adrp	x1, 639 ; 0x67a000
00000000003fbd44	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbd48	adrp	x2, 639 ; 0x67a000
00000000003fbd4c	ldr	x2, [x2, #0x8f0] ; literal pool symbol address: __ZTI9CDXRLogic
00000000003fbd50	mov	x0, x19
00000000003fbd54	mov	x3, #0x0
00000000003fbd58	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbd5c	cbz	x0, 0x3fbd80
00000000003fbd60	mov	x1, x0
00000000003fbd64	mov	x0, x20
00000000003fbd68	mov	x2, x21
00000000003fbd6c	mov	x3, x22
00000000003fbd70	bl	__ZN9CDXReader13BuildCDRLogicEPK9CDXRLogicP4Pageb
00000000003fbd74	mov	x22, x0
00000000003fbd78	mov	w24, #0x1
00000000003fbd7c	b	0x3fc16c
00000000003fbd80	adrp	x1, 639 ; 0x67a000
00000000003fbd84	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbd88	adrp	x2, 639 ; 0x67a000
00000000003fbd8c	ldr	x2, [x2, #0x8a8] ; literal pool symbol address: __ZTI7CDXText
00000000003fbd90	mov	x0, x19
00000000003fbd94	mov	x3, #0x0
00000000003fbd98	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbd9c	cbz	x0, 0x3fbdc8
00000000003fbda0	mov	x23, x0
00000000003fbda4	mov	x0, x20
00000000003fbda8	mov	x1, x23
00000000003fbdac	mov	x2, x21
00000000003fbdb0	mov	x3, x22
00000000003fbdb4	mov	x4, #0x0
00000000003fbdb8	mov	w5, #0x0
00000000003fbdbc	bl	__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb
00000000003fbdc0	mov	x22, x0
00000000003fbdc4	b	0x3fbf24
00000000003fbdc8	adrp	x1, 639 ; 0x67a000
00000000003fbdcc	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbdd0	adrp	x2, 639 ; 0x67a000
00000000003fbdd4	ldr	x2, [x2, #0x700] ; literal pool symbol address: __ZTI10CDXGraphic
00000000003fbdd8	mov	x0, x19
00000000003fbddc	mov	x3, #0x0
00000000003fbde0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbde4	cbz	x0, 0x3fbe00
00000000003fbde8	mov	x1, x0
00000000003fbdec	mov	x0, x20
00000000003fbdf0	mov	x2, x21
00000000003fbdf4	mov	x3, x22
00000000003fbdf8	bl	__ZN9CDXReader14BuildCDGraphicEPK10CDXGraphicP4Pageb
00000000003fbdfc	b	0x3fbf1c
00000000003fbe00	adrp	x1, 639 ; 0x67a000
00000000003fbe04	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbe08	adrp	x2, 639 ; 0x67a000
00000000003fbe0c	ldr	x2, [x2, #0x8b8] ; literal pool symbol address: __ZTI8CDXArrow
00000000003fbe10	mov	x0, x19
00000000003fbe14	mov	x3, #0x0
00000000003fbe18	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbe1c	cbz	x0, 0x3fbe38
00000000003fbe20	mov	x1, x0
00000000003fbe24	mov	x0, x20
00000000003fbe28	mov	x2, x21
00000000003fbe2c	mov	x3, x22
00000000003fbe30	bl	__ZN9CDXReader12BuildCDArrowEPK8CDXArrowP4Pageb
00000000003fbe34	b	0x3fbf1c
00000000003fbe38	adrp	x1, 639 ; 0x67a000
00000000003fbe3c	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbe40	adrp	x2, 639 ; 0x67a000
00000000003fbe44	ldr	x2, [x2, #0x8c0] ; literal pool symbol address: __ZTI8CDXCurve
00000000003fbe48	mov	x0, x19
00000000003fbe4c	mov	x3, #0x0
00000000003fbe50	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbe54	cbz	x0, 0x3fbe70
00000000003fbe58	mov	x1, x0
00000000003fbe5c	mov	x0, x20
00000000003fbe60	mov	x2, x21
00000000003fbe64	mov	x3, x22
00000000003fbe68	bl	__ZN9CDXReader13BuildCDSplineEPK8CDXCurveP4Pageb
00000000003fbe6c	b	0x3fbf1c
00000000003fbe70	adrp	x1, 639 ; 0x67a000
00000000003fbe74	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbe78	adrp	x2, 639 ; 0x67a000
00000000003fbe7c	ldr	x2, [x2, #0x838] ; literal pool symbol address: __ZTI17CDXEmbeddedObject
00000000003fbe80	mov	x0, x19
00000000003fbe84	mov	x3, #0x0
00000000003fbe88	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbe8c	cbz	x0, 0x3fbeb0
00000000003fbe90	mov	x1, x0
00000000003fbe94	ldr	x8, [x20]
00000000003fbe98	ldr	x8, [x8, #0x10]
00000000003fbe9c	mov	x0, x20
00000000003fbea0	mov	x2, x21
00000000003fbea4	mov	x3, x22
00000000003fbea8	blr	x8
00000000003fbeac	b	0x3fbf1c
00000000003fbeb0	adrp	x1, 639 ; 0x67a000
00000000003fbeb4	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbeb8	adrp	x2, 639 ; 0x67a000
00000000003fbebc	ldr	x2, [x2, #0x770] ; literal pool symbol address: __ZTI11CDXSpectrum
00000000003fbec0	mov	x0, x19
00000000003fbec4	mov	x3, #0x0
00000000003fbec8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbecc	cbz	x0, 0x3fbee8
00000000003fbed0	mov	x1, x0
00000000003fbed4	mov	x0, x20
00000000003fbed8	mov	x2, x21
00000000003fbedc	mov	x3, x22
00000000003fbee0	bl	__ZN9CDXReader15BuildCDSpectrumEPK11CDXSpectrumP4Pageb
00000000003fbee4	b	0x3fbf1c
00000000003fbee8	adrp	x1, 639 ; 0x67a000
00000000003fbeec	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbef0	adrp	x2, 639 ; 0x67a000
00000000003fbef4	ldr	x2, [x2, #0x888] ; literal pool symbol address: __ZTI24CDXNamedAlternativeGroup
00000000003fbef8	mov	x0, x19
00000000003fbefc	mov	x3, #0x0
00000000003fbf00	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbf04	cbz	x0, 0x3fbf2c
00000000003fbf08	mov	x1, x0
00000000003fbf0c	mov	x0, x20
00000000003fbf10	mov	x2, x21
00000000003fbf14	mov	x3, x22
00000000003fbf18	bl	__ZN9CDXReader15BuildCDAltGroupEPK24CDXNamedAlternativeGroupP4Pageb
00000000003fbf1c	mov	x22, x0
00000000003fbf20	mov	x23, #0x0
00000000003fbf24	mov	w24, #0x1
00000000003fbf28	b	0x3fc16c
00000000003fbf2c	adrp	x1, 639 ; 0x67a000
00000000003fbf30	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbf34	adrp	x2, 639 ; 0x67a000
00000000003fbf38	ldr	x2, [x2, #0x8c8] ; literal pool symbol address: __ZTI8CDXGroup
00000000003fbf3c	mov	x0, x19
00000000003fbf40	mov	x3, #0x0
00000000003fbf44	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbf48	cbz	x0, 0x3fbf6c
00000000003fbf4c	mov	x1, x0
00000000003fbf50	mov	x0, x20
00000000003fbf54	mov	x2, x21
00000000003fbf58	mov	x3, x22
00000000003fbf5c	bl	__ZN9CDXReader12BuildCDGroupEPK8CDXGroupP4Pageb
00000000003fbf60	mov	x22, x0
00000000003fbf64	mov	x23, #0x0
00000000003fbf68	b	0x3fc168
00000000003fbf6c	adrp	x1, 639 ; 0x67a000
00000000003fbf70	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbf74	adrp	x2, 639 ; 0x67a000
00000000003fbf78	ldr	x2, [x2, #0x750] ; literal pool symbol address: __ZTI11CDXFragment
00000000003fbf7c	mov	x0, x19
00000000003fbf80	mov	x3, #0x0
00000000003fbf84	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbf88	cbz	x0, 0x3fbfa4
00000000003fbf8c	mov	x1, x0
00000000003fbf90	mov	x0, x20
00000000003fbf94	mov	x2, x21
00000000003fbf98	mov	x3, x22
00000000003fbf9c	bl	__ZN9CDXReader15BuildCDMoleculeEPK18CDXGroupOrFragmentP4Pageb
00000000003fbfa0	b	0x3fbf1c
00000000003fbfa4	adrp	x1, 639 ; 0x67a000
00000000003fbfa8	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbfac	adrp	x2, 639 ; 0x67a000
00000000003fbfb0	ldr	x2, [x2, #0x768] ; literal pool symbol address: __ZTI11CDXSequence
00000000003fbfb4	mov	x0, x19
00000000003fbfb8	mov	x3, #0x0
00000000003fbfbc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbfc0	cbz	x0, 0x3fbfdc
00000000003fbfc4	mov	x1, x0
00000000003fbfc8	mov	x0, x20
00000000003fbfcc	mov	x2, x21
00000000003fbfd0	mov	x3, x22
00000000003fbfd4	bl	__ZN9CDXReader15BuildCDSequenceEPK11CDXSequenceP4Pageb
00000000003fbfd8	b	0x3fbf1c
00000000003fbfdc	adrp	x1, 639 ; 0x67a000
00000000003fbfe0	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fbfe4	adrp	x2, 639 ; 0x67a000
00000000003fbfe8	ldr	x2, [x2, #0x830] ; literal pool symbol address: __ZTI17CDXCrossReference
00000000003fbfec	mov	x0, x19
00000000003fbff0	mov	x3, #0x0
00000000003fbff4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fbff8	cbz	x0, 0x3fc014
00000000003fbffc	mov	x1, x0
00000000003fc000	mov	x0, x20
00000000003fc004	mov	x2, x21
00000000003fc008	mov	x3, x22
00000000003fc00c	bl	__ZN9CDXReader21BuildCDCrossReferenceEPK17CDXCrossReferenceP4Pageb
00000000003fc010	b	0x3fbf1c
00000000003fc014	adrp	x1, 638 ; 0x67a000
00000000003fc018	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fc01c	adrp	x2, 638 ; 0x67a000
00000000003fc020	ldr	x2, [x2, #0x8d0] ; literal pool symbol address: __ZTI8CDXTable
00000000003fc024	mov	x0, x19
00000000003fc028	mov	x3, #0x0
00000000003fc02c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fc030	cbz	x0, 0x3fc04c
00000000003fc034	mov	x1, x0
00000000003fc038	mov	x0, x20
00000000003fc03c	mov	x2, x21
00000000003fc040	mov	x3, x22
00000000003fc044	bl	__ZN9CDXReader12BuildCDTableEPK8CDXTableP4Pageb
00000000003fc048	b	0x3fbf1c
00000000003fc04c	adrp	x1, 638 ; 0x67a000
00000000003fc050	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fc054	adrp	x2, 638 ; 0x67a000
00000000003fc058	ldr	x2, [x2, #0x780] ; literal pool symbol address: __ZTI11CDXTLCPlate
00000000003fc05c	mov	x0, x19
00000000003fc060	mov	x3, #0x0
00000000003fc064	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fc068	cbz	x0, 0x3fc084
00000000003fc06c	mov	x1, x0
00000000003fc070	mov	x0, x20
00000000003fc074	mov	x2, x21
00000000003fc078	mov	x3, x22
00000000003fc07c	bl	__ZN9CDXReader15BuildCDTLCPlateEPK11CDXTLCPlateP4Pageb
00000000003fc080	b	0x3fbf1c
00000000003fc084	adrp	x1, 638 ; 0x67a000
00000000003fc088	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fc08c	adrp	x2, 638 ; 0x67a000
00000000003fc090	ldr	x2, [x2, #0x758] ; literal pool symbol address: __ZTI11CDXGEPPlate
00000000003fc094	mov	x0, x19
00000000003fc098	mov	x3, #0x0
00000000003fc09c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fc0a0	cbz	x0, 0x3fc0bc
00000000003fc0a4	mov	x1, x0
00000000003fc0a8	mov	x0, x20
00000000003fc0ac	mov	x2, x21
00000000003fc0b0	mov	x3, x22
00000000003fc0b4	bl	__ZN9CDXReader15BuildCDGEPPlateEPK11CDXGEPPlateP4Pageb
00000000003fc0b8	b	0x3fbf1c
00000000003fc0bc	adrp	x1, 638 ; 0x67a000
00000000003fc0c0	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fc0c4	adrp	x2, 638 ; 0x67a000
00000000003fc0c8	ldr	x2, [x2, #0x868] ; literal pool symbol address: __ZTI20CDXStoichiometryGrid
00000000003fc0cc	mov	x0, x19
00000000003fc0d0	mov	x3, #0x0
00000000003fc0d4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fc0d8	cbz	x0, 0x3fc0f4
00000000003fc0dc	mov	x1, x0
00000000003fc0e0	mov	x0, x20
00000000003fc0e4	mov	x2, x21
; ... (truncated 159 instructions)
```

### `CDXReader::BuildCDGEPPlate(CDXGEPPlate const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader15BuildCDGEPPlateEPK11CDXGEPPlateP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：407 行

```asm
0000000000406cb8	sub	sp, sp, #0xe0
0000000000406cbc	stp	x28, x27, [sp, #0x80]
0000000000406cc0	stp	x26, x25, [sp, #0x90]
0000000000406cc4	stp	x24, x23, [sp, #0xa0]
0000000000406cc8	stp	x22, x21, [sp, #0xb0]
0000000000406ccc	stp	x20, x19, [sp, #0xc0]
0000000000406cd0	stp	x29, x30, [sp, #0xd0]
0000000000406cd4	add	x29, sp, #0xd0
0000000000406cd8	cbz	x1, 0x40729c
0000000000406cdc	mov	x27, x3
0000000000406ce0	mov	x22, x2
0000000000406ce4	mov	x21, x1
0000000000406ce8	mov	x26, x0
0000000000406cec	ldr	w1, [x1, #0x8]
0000000000406cf0	mov	x0, x2
0000000000406cf4	bl	__ZN4Page14MakeCDGEPPlateEi
0000000000406cf8	mov	x20, x0
0000000000406cfc	add	x19, x0, #0x128
0000000000406d00	add	x1, x21, #0x138
0000000000406d04	add	x8, sp, #0x50
0000000000406d08	mov	x0, x26
0000000000406d0c	mov	x2, x27
0000000000406d10	mov	w3, #0x0
0000000000406d14	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
0000000000406d18	ldr	q0, [sp, #0x50]
0000000000406d1c	str	q0, [x20, #0x110]
0000000000406d20	ldr	d0, [sp, #0x60]
0000000000406d24	str	d0, [x20, #0x120]
0000000000406d28	ldr	x8, [x20]
0000000000406d2c	ldr	x8, [x8, #0xb0]
0000000000406d30	mov	x0, x20
0000000000406d34	blr	x8
0000000000406d38	add	x1, x21, #0x140
0000000000406d3c	add	x8, sp, #0x50
0000000000406d40	mov	x0, x26
0000000000406d44	mov	x2, x27
0000000000406d48	mov	w3, #0x0
0000000000406d4c	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
0000000000406d50	ldr	q0, [sp, #0x50]
0000000000406d54	str	q0, [x19]
0000000000406d58	ldr	d0, [sp, #0x60]
0000000000406d5c	str	d0, [x20, #0x138]
0000000000406d60	ldr	x8, [x20]
0000000000406d64	ldr	x8, [x8, #0xb0]
0000000000406d68	mov	x0, x20
0000000000406d6c	blr	x8
0000000000406d70	add	x1, x21, #0x148
0000000000406d74	add	x8, sp, #0x50
0000000000406d78	mov	x0, x26
0000000000406d7c	mov	x2, x27
0000000000406d80	mov	w3, #0x0
0000000000406d84	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
0000000000406d88	ldr	q0, [sp, #0x50]
0000000000406d8c	str	q0, [x20, #0x140]
0000000000406d90	ldr	d0, [sp, #0x60]
0000000000406d94	str	d0, [x20, #0x150]
0000000000406d98	ldr	x8, [x20]
0000000000406d9c	ldr	x8, [x8, #0xb0]
0000000000406da0	mov	x0, x20
0000000000406da4	blr	x8
0000000000406da8	add	x1, x21, #0x150
0000000000406dac	add	x8, sp, #0x50
0000000000406db0	mov	x0, x26
0000000000406db4	mov	x2, x27
0000000000406db8	mov	w3, #0x0
0000000000406dbc	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
0000000000406dc0	ldr	q0, [sp, #0x50]
0000000000406dc4	str	q0, [x19, #0x30]
0000000000406dc8	ldr	d0, [sp, #0x60]
0000000000406dcc	str	d0, [x20, #0x168]
0000000000406dd0	ldr	x8, [x20]
0000000000406dd4	ldr	x8, [x8, #0xb0]
0000000000406dd8	mov	x0, x20
0000000000406ddc	blr	x8
0000000000406de0	ldrb	w8, [x21, #0xf0]
0000000000406de4	tbz	w8, #0x3, 0x406e24
0000000000406de8	ldrh	w8, [x21, #0x58]
0000000000406dec	stur	w8, [x29, #-0x60]
0000000000406df0	mov	w8, #0x1
0000000000406df4	strb	w8, [x26, #0x32d]
0000000000406df8	ldr	x19, [x20, #0xe0]
0000000000406dfc	add	x0, x26, #0x188
0000000000406e00	sub	x8, x29, #0x60
0000000000406e04	str	x8, [sp, #0x50]
0000000000406e08	adrp	x2, 628 ; 0x67a000
0000000000406e0c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000406e10	sub	x1, x29, #0x60
0000000000406e14	add	x3, sp, #0x50
0000000000406e18	sub	x4, x29, #0x58
0000000000406e1c	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000406e20	str	x19, [x0, #0x28]
0000000000406e24	mov	x0, x26
0000000000406e28	mov	x1, x21
0000000000406e2c	mov	x2, x20
0000000000406e30	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
0000000000406e34	ldr	x2, [x26, #0x8]
0000000000406e38	ldr	x8, [x20]
0000000000406e3c	ldr	x8, [x8, #0x198]
0000000000406e40	mov	x0, x20
0000000000406e44	mov	x1, x21
0000000000406e48	blr	x8
0000000000406e4c	mov	x0, x21
0000000000406e50	mov	w1, #0x802f
0000000000406e54	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000406e58	mov	x25, x0
0000000000406e5c	mov	x19, x1
0000000000406e60	mov	x0, x26
0000000000406e64	mov	x1, x21
0000000000406e68	mov	x2, x20
0000000000406e6c	str	x22, [sp, #0x30]
0000000000406e70	mov	x3, x22
0000000000406e74	mov	x4, x27
0000000000406e78	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
0000000000406e7c	stp	x21, x20, [sp, #0x38]
0000000000406e80	ldrb	w1, [x21, #0x160]
0000000000406e84	ldr	x8, [x20]
0000000000406e88	ldr	x8, [x8, #0x550]
0000000000406e8c	mov	x0, x20
0000000000406e90	blr	x8
0000000000406e94	str	x19, [sp, #0x48]
0000000000406e98	cmp	x25, x19
0000000000406e9c	b.eq	0x407240
0000000000406ea0	ldr	x8, [sp, #0x40]
0000000000406ea4	add	x8, x8, #0x110
0000000000406ea8	str	x8, [sp, #0x20]
0000000000406eac	fmov.2d	v1, #20.00000000
0000000000406eb0	mov	x8, #0x3ef0000000000000
0000000000406eb4	dup.2d	v0, x8
0000000000406eb8	stp	q0, q1, [sp]
0000000000406ebc	ldr	x0, [x25, #0x28]
0000000000406ec0	cbz	x0, 0x407204
0000000000406ec4	adrp	x1, 628 ; 0x67a000
0000000000406ec8	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000406ecc	adrp	x2, 628 ; 0x67a000
0000000000406ed0	ldr	x2, [x2, #0x6f8] ; literal pool symbol address: __ZTI10CDXGEPLane
0000000000406ed4	mov	x3, #0x0
0000000000406ed8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000406edc	cbz	x0, 0x407204
0000000000406ee0	mov	x19, x0
0000000000406ee4	mov	w0, #0x40
0000000000406ee8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000406eec	mov	x22, x0
0000000000406ef0	ldr	w2, [x19, #0x8]
0000000000406ef4	ldr	x23, [sp, #0x40]
0000000000406ef8	mov	x1, x23
0000000000406efc	bl	__ZN7GEPLaneC1EP10CDGEPPlatei
0000000000406f00	ldp	x9, x8, [x23, #0xf8]
0000000000406f04	sub	x8, x8, x9
0000000000406f08	lsr	x2, x8, #3
0000000000406f0c	ldr	x8, [x23]
0000000000406f10	ldr	x8, [x8, #0x4c8]
0000000000406f14	mov	x0, x23
0000000000406f18	mov	x1, x22
0000000000406f1c	blr	x8
0000000000406f20	mov	x0, x19
0000000000406f24	mov	w1, #0x8006
0000000000406f28	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000406f2c	cmp	x0, x1
0000000000406f30	b.eq	0x406fb0
0000000000406f34	ldr	x0, [x0, #0x28]
0000000000406f38	cbz	x0, 0x406fb0
0000000000406f3c	adrp	x1, 628 ; 0x67a000
0000000000406f40	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000406f44	adrp	x2, 628 ; 0x67a000
0000000000406f48	ldr	x2, [x2, #0x8a8] ; literal pool symbol address: __ZTI7CDXText
0000000000406f4c	mov	x3, #0x0
0000000000406f50	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000406f54	cbz	x0, 0x406fb0
0000000000406f58	mov	x21, x0
0000000000406f5c	mov	w0, #0x210
0000000000406f60	bl	0x5759bc ; symbol stub for: __Znwm
0000000000406f64	mov	x20, x0
0000000000406f68	ldr	x24, [sp, #0x30]
0000000000406f6c	mov	x1, x24
0000000000406f70	bl	__ZN6CDTextC1EP4Page
0000000000406f74	mov	x0, x26
0000000000406f78	mov	x1, x21
0000000000406f7c	mov	x2, x24
0000000000406f80	mov	x3, x27
0000000000406f84	mov	x4, x20
0000000000406f88	mov	w5, #0x0
0000000000406f8c	bl	__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb
0000000000406f90	mov	x0, x20
0000000000406f94	mov	x1, x23
0000000000406f98	bl	__ZN8CDObject9SetParentEPS_
0000000000406f9c	str	x20, [x22, #0x38]
0000000000406fa0	ldr	x8, [x22]
0000000000406fa4	ldr	x8, [x8, #0x10]
0000000000406fa8	mov	x0, x22
0000000000406fac	blr	x8
0000000000406fb0	ldrb	w1, [x19, #0x64]
0000000000406fb4	ldr	x8, [x22]
0000000000406fb8	ldr	x8, [x8, #0x28]
0000000000406fbc	mov	x0, x22
0000000000406fc0	blr	x8
0000000000406fc4	ldr	x0, [sp, #0x38]
0000000000406fc8	ldr	x8, [x0]
0000000000406fcc	ldr	x8, [x8, #0x98]
0000000000406fd0	blr	x8
0000000000406fd4	mov	x1, x0
0000000000406fd8	mov	x0, x19
0000000000406fdc	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000406fe0	cmp	x0, x1
0000000000406fe4	b.eq	0x407204
0000000000406fe8	mov	x20, x0
0000000000406fec	mov	x24, x1
0000000000406ff0	ldr	x0, [x20, #0x28]
0000000000406ff4	cbz	x0, 0x4071cc
0000000000406ff8	adrp	x1, 628 ; 0x67a000
0000000000406ffc	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000407000	adrp	x2, 627 ; 0x67a000
0000000000407004	ldr	x2, [x2, #0x820] ; literal pool symbol address: __ZTI16CDXPlateItemBase
0000000000407008	mov	x3, #0x0
000000000040700c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000407010	cbz	x0, 0x4071cc
0000000000407014	mov	x19, x0
0000000000407018	mov	x0, x26
000000000040701c	mov	x1, x19
0000000000407020	mov	x2, x22
0000000000407024	mov	x3, x27
0000000000407028	bl	__ZN9CDXReader14BuildPlateItemEPK16CDXPlateItemBaseP9PlateLaneb
000000000040702c	mov	x28, x0
0000000000407030	cbz	x0, 0x407058
0000000000407034	mov	x0, x28
0000000000407038	adrp	x1, 642 ; 0x689000
000000000040703c	add	x1, x1, #0x2f8
0000000000407040	adrp	x2, 665 ; 0x6a0000
0000000000407044	add	x2, x2, #0xde8
0000000000407048	mov	x3, #0x0
000000000040704c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000407050	mov	x21, x0
0000000000407054	b	0x40705c
0000000000407058	mov	x21, #0x0
000000000040705c	mov	x0, x19
0000000000407060	mov	w1, #0x802e
0000000000407064	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000407068	cmp	x0, x1
000000000040706c	ccmp	x21, #0x0, #0x4, ne
0000000000407070	b.eq	0x407178
0000000000407074	ldr	x0, [x0, #0x28]
0000000000407078	cbz	x0, 0x407178
000000000040707c	adrp	x1, 627 ; 0x67a000
0000000000407080	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000407084	adrp	x2, 627 ; 0x67a000
0000000000407088	ldr	x2, [x2, #0x7b0] ; literal pool symbol address: __ZTI13CDXBandMarker
000000000040708c	mov	x3, #0x0
0000000000407090	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000407094	cbz	x0, 0x407178
0000000000407098	mov	x23, x0
000000000040709c	add	x8, x0, #0x140
; ... (truncated 157 instructions)
```

### `CDXReader::BuildCDSymbol(CDXGraphic const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader13BuildCDSymbolEPK10CDXGraphicP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：403 行

```asm
00000000004036f4	sub	sp, sp, #0x130
00000000004036f8	stp	d13, d12, [sp, #0xb0]
00000000004036fc	stp	d11, d10, [sp, #0xc0]
0000000000403700	stp	d9, d8, [sp, #0xd0]
0000000000403704	stp	x26, x25, [sp, #0xe0]
0000000000403708	stp	x24, x23, [sp, #0xf0]
000000000040370c	stp	x22, x21, [sp, #0x100]
0000000000403710	stp	x20, x19, [sp, #0x110]
0000000000403714	stp	x29, x30, [sp, #0x120]
0000000000403718	add	x29, sp, #0x120
000000000040371c	ldr	w8, [x1, #0x138]
0000000000403720	cmp	w8, #0x7
0000000000403724	b.ne	0x4037e0
0000000000403728	mov	x22, x3
000000000040372c	mov	x23, x2
0000000000403730	mov	x20, x1
0000000000403734	mov	x21, x0
0000000000403738	ldr	w8, [x1, #0x14c]
000000000040373c	mov	w9, #0x8
0000000000403740	cmp	w8, #0xd
0000000000403744	csel	w1, w9, w8, hi
0000000000403748	ldr	w2, [x20, #0x8]
000000000040374c	mov	x0, x23
0000000000403750	bl	__ZN4Page12MakeCDSymbolE13CDXSymbolTypei
0000000000403754	mov	x19, x0
0000000000403758	cbz	x0, 0x403d00
000000000040375c	ldrb	w8, [x20, #0x178]
0000000000403760	cbz	w8, 0x4037e8
0000000000403764	ldrb	w8, [x20, #0x188]
0000000000403768	cbz	w8, 0x4037e8
000000000040376c	ldr	w8, [x20, #0x184]
0000000000403770	scvtf	d0, w8
0000000000403774	add	x8, x20, #0x16c
0000000000403778	fmov	d1, #20.00000000
000000000040377c	fmul	d0, d0, d1
0000000000403780	mov	x9, #0x3ef0000000000000
0000000000403784	dup.2d	v2, x9
0000000000403788	fmov	d3, x9
000000000040378c	fmul	d0, d0, d3
0000000000403790	ldr	d4, [x8, #0x10]
0000000000403794	sshll.2d	v4, v4, #0x0
0000000000403798	scvtf.2d	v4, v4
000000000040379c	fmov.2d	v5, #20.00000000
00000000004037a0	fmul.2d	v4, v4, v5
00000000004037a4	fmul.2d	v4, v4, v2
00000000004037a8	str	q4, [sp, #0x30]
00000000004037ac	ldr	w9, [x20, #0x174]
00000000004037b0	scvtf	d4, w9
00000000004037b4	str	d0, [sp, #0x40]
00000000004037b8	fmul	d0, d4, d1
00000000004037bc	fmul	d0, d0, d3
00000000004037c0	ldr	d1, [x8]
00000000004037c4	sshll.2d	v1, v1, #0x0
00000000004037c8	scvtf.2d	v1, v1
00000000004037cc	fmul.2d	v1, v1, v5
00000000004037d0	fmul.2d	v1, v1, v2
00000000004037d4	str	q1, [sp, #0x10]
00000000004037d8	str	d0, [sp, #0x20]
00000000004037dc	b	0x403838
00000000004037e0	mov	x19, #0x0
00000000004037e4	b	0x403d00
00000000004037e8	ldrb	w8, [x20, #0xf0]
00000000004037ec	tbz	w8, #0x2, 0x403850
00000000004037f0	ldp	d0, d1, [x20, #0x48]
00000000004037f4	sshll.2d	v0, v0, #0x0
00000000004037f8	scvtf.2d	v0, v0
00000000004037fc	fmov.2d	v2, #20.00000000
0000000000403800	fmul.2d	v0, v0, v2
0000000000403804	mov	x8, #0x3ef0000000000000
0000000000403808	dup.2d	v3, x8
000000000040380c	fmul.2d	v0, v0, v3
0000000000403810	ext.16b	v0, v0, v0, #0x8
0000000000403814	str	q0, [sp, #0x30]
0000000000403818	str	xzr, [sp, #0x40]
000000000040381c	sshll.2d	v0, v1, #0x0
0000000000403820	scvtf.2d	v0, v0
0000000000403824	fmul.2d	v0, v0, v2
0000000000403828	fmul.2d	v0, v0, v3
000000000040382c	ext.16b	v0, v0, v0, #0x8
0000000000403830	str	q0, [sp, #0x10]
0000000000403834	str	xzr, [sp, #0x20]
0000000000403838	ldr	x8, [x19]
000000000040383c	ldr	x8, [x8, #0x450]
0000000000403840	add	x1, sp, #0x30
0000000000403844	add	x2, sp, #0x10
0000000000403848	mov	x0, x19
000000000040384c	blr	x8
0000000000403850	ldr	x8, [x19]
0000000000403854	ldr	x8, [x8, #0x490]
0000000000403858	mov	x0, x19
000000000040385c	blr	x8
0000000000403860	tbz	w0, #0x0, 0x403940
0000000000403864	ldp	d0, d1, [x19, #0x138]
0000000000403868	add	x8, x21, #0x298
000000000040386c	add	x9, x21, #0x268
0000000000403870	cmp	w22, #0x0
0000000000403874	mov	w10, #0x268
0000000000403878	mov	w11, #0x298
000000000040387c	csel	x10, x11, x10, ne
0000000000403880	csel	x8, x8, x9, ne
0000000000403884	ldr	d2, [x21, x10]
0000000000403888	ldp	d4, d3, [x8, #0x8]
000000000040388c	fmul	d5, d0, d3
0000000000403890	ldp	d7, d6, [x19, #0x128]
0000000000403894	fmadd	d5, d2, d6, d5
0000000000403898	ldp	d17, d16, [x8, #0x18]
000000000040389c	fadd	d5, d16, d5
00000000004038a0	fmul	d0, d0, d17
00000000004038a4	fmadd	d0, d4, d6, d0
00000000004038a8	ldr	d6, [x8, #0x28]
00000000004038ac	fadd	d0, d6, d0
00000000004038b0	ldp	d18, d19, [x19, #0x118]
00000000004038b4	fmul	d3, d19, d3
00000000004038b8	fmadd	d2, d2, d18, d3
00000000004038bc	fadd	d2, d16, d2
00000000004038c0	fmul	d3, d19, d17
00000000004038c4	fmadd	d3, d4, d18, d3
00000000004038c8	fadd	d3, d6, d3
00000000004038cc	fsub	d2, d5, d2
00000000004038d0	fsub	d0, d0, d3
00000000004038d4	fsub	d1, d1, d7
00000000004038d8	add	x8, x21, #0x230
00000000004038dc	add	x9, x21, #0x200
00000000004038e0	mov	w10, #0x200
00000000004038e4	mov	w11, #0x230
00000000004038e8	csel	x10, x11, x10, ne
00000000004038ec	csel	x8, x8, x9, ne
00000000004038f0	ldr	q3, [x21, x10]
00000000004038f4	ldp	q4, q5, [x8, #0x10]
00000000004038f8	fmul.2d	v4, v4, v19[0]
00000000004038fc	fmla.2d	v4, v3, v18[0]
0000000000403900	fadd.2d	v3, v5, v4
0000000000403904	str	q3, [sp, #0x30]
0000000000403908	str	d7, [sp, #0x40]
000000000040390c	fadd	d2, d2, d3
0000000000403910	mov	d3, v3[1]
0000000000403914	fadd	d0, d0, d3
0000000000403918	fadd	d1, d7, d1
000000000040391c	stp	d2, d0, [sp, #0x10]
0000000000403920	str	d1, [sp, #0x20]
0000000000403924	ldr	x8, [x19]
0000000000403928	ldr	x8, [x8, #0x450]
000000000040392c	add	x1, sp, #0x30
0000000000403930	add	x2, sp, #0x10
0000000000403934	mov	x0, x19
0000000000403938	blr	x8
000000000040393c	b	0x403ab0
0000000000403940	ldp	d8, d9, [x19, #0x118]
0000000000403944	ldp	d10, d11, [x19, #0x128]
0000000000403948	ldp	d12, d13, [x19, #0x138]
000000000040394c	add	x8, x21, #0x230
0000000000403950	add	x9, x21, #0x200
0000000000403954	cmp	w22, #0x0
0000000000403958	mov	w10, #0x200
000000000040395c	mov	w11, #0x230
0000000000403960	csel	x10, x11, x10, ne
0000000000403964	csel	x8, x8, x9, ne
0000000000403968	ldr	d0, [x21, x10]
000000000040396c	ldp	d2, d1, [x8, #0x8]
0000000000403970	fmul	d3, d9, d1
0000000000403974	fmadd	d3, d0, d8, d3
0000000000403978	ldp	d5, d4, [x8, #0x18]
000000000040397c	fadd	d3, d4, d3
0000000000403980	fmul	d6, d9, d5
0000000000403984	fmadd	d6, d2, d8, d6
0000000000403988	ldr	d7, [x8, #0x28]
000000000040398c	fadd	d6, d7, d6
0000000000403990	stp	d3, d6, [sp, #0x30]
0000000000403994	str	d10, [sp, #0x40]
0000000000403998	fmul	d1, d12, d1
000000000040399c	fmadd	d0, d0, d11, d1
00000000004039a0	fadd	d0, d4, d0
00000000004039a4	fmul	d1, d12, d5
00000000004039a8	fmadd	d1, d2, d11, d1
00000000004039ac	fadd	d1, d7, d1
00000000004039b0	stp	d0, d1, [sp, #0x10]
00000000004039b4	str	d13, [sp, #0x20]
00000000004039b8	ldr	x8, [x19]
00000000004039bc	ldr	x8, [x8, #0x450]
00000000004039c0	add	x1, sp, #0x30
00000000004039c4	add	x2, sp, #0x10
00000000004039c8	mov	x0, x19
00000000004039cc	blr	x8
00000000004039d0	ldr	x8, [x19]
00000000004039d4	ldr	x8, [x8, #0x4a0]
00000000004039d8	mov	x0, x19
00000000004039dc	blr	x8
00000000004039e0	cmp	w0, #0x0
00000000004039e4	fccmp	d8, d11, #0x0, ne
00000000004039e8	fccmp	d9, d12, #0x0, eq
00000000004039ec	fccmp	d10, d13, #0x0, eq
00000000004039f0	b.ne	0x403ab0
00000000004039f4	ldr	x8, [x19]
00000000004039f8	ldr	x8, [x8, #0xb8]
00000000004039fc	mov	x0, x19
0000000000403a00	blr	x8
0000000000403a04	ldr	x8, [x19]
0000000000403a08	ldr	x9, [x8, #0x1f8]
0000000000403a0c	add	x8, sp, #0x70
0000000000403a10	mov	x0, x19
0000000000403a14	blr	x9
0000000000403a18	ldr	x8, [x19]
0000000000403a1c	ldr	x9, [x8, #0x1f8]
0000000000403a20	add	x8, sp, #0x50
0000000000403a24	mov	x0, x19
0000000000403a28	blr	x9
0000000000403a2c	ldr	x8, [x19]
0000000000403a30	ldr	x9, [x8, #0x1d0]
0000000000403a34	add	x8, sp, #0x30
0000000000403a38	mov	x0, x19
0000000000403a3c	blr	x9
0000000000403a40	ldr	d0, [sp, #0x38]
0000000000403a44	str	q0, [sp]
0000000000403a48	ldr	x8, [x19]
0000000000403a4c	ldr	x9, [x8, #0x1d0]
0000000000403a50	add	x8, sp, #0x10
0000000000403a54	mov	x0, x19
0000000000403a58	blr	x9
0000000000403a5c	ldr	d0, [sp, #0x10]
0000000000403a60	ldr	d1, [sp, #0x20]
0000000000403a64	fadd	d0, d0, d1
0000000000403a68	fmov	d1, #0.50000000
0000000000403a6c	fmul	d0, d0, d1
0000000000403a70	ldr	d1, [sp, #0x60]
0000000000403a74	ldr	d2, [sp, #0x80]
0000000000403a78	fadd	d1, d1, d2
0000000000403a7c	ldr	q2, [sp, #0x50]
0000000000403a80	ldr	q3, [sp]
0000000000403a84	mov.d	v3[1], v0[0]
0000000000403a88	fsub.2d	v0, v2, v3
0000000000403a8c	ldr	q2, [sp, #0x70]
0000000000403a90	fadd.2d	v0, v0, v2
0000000000403a94	str	q0, [sp, #0x90]
0000000000403a98	str	d1, [sp, #0xa0]
0000000000403a9c	ldr	x8, [x19]
0000000000403aa0	ldr	x8, [x8, #0x200]
0000000000403aa4	add	x1, sp, #0x90
0000000000403aa8	mov	x0, x19
0000000000403aac	blr	x8
0000000000403ab0	ldr	d0, [x19, #0x118]
0000000000403ab4	ldr	d1, [x19, #0x130]
0000000000403ab8	fcmp	d0, d1
0000000000403abc	b.ne	0x403b64
0000000000403ac0	ldr	d0, [x19, #0x120]
0000000000403ac4	ldr	d1, [x19, #0x138]
0000000000403ac8	fcmp	d0, d1
0000000000403acc	b.ne	0x403b64
0000000000403ad0	ldr	d0, [x19, #0x128]
0000000000403ad4	ldr	d1, [x19, #0x140]
0000000000403ad8	fcmp	d0, d1
; ... (truncated 153 instructions)
```

### `CDXReader::CreateCDTitlesFromScratch(CDXObject const*, CDObjectSet<CDAtom>*)`

- **符号原名**：`__ZN9CDXReader25CreateCDTitlesFromScratchEPK9CDXObjectP11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：393 行

```asm
00000000003faea0	stp	x28, x27, [sp, #-0x60]!
00000000003faea4	stp	x26, x25, [sp, #0x10]
00000000003faea8	stp	x24, x23, [sp, #0x20]
00000000003faeac	stp	x22, x21, [sp, #0x30]
00000000003faeb0	stp	x20, x19, [sp, #0x40]
00000000003faeb4	stp	x29, x30, [sp, #0x50]
00000000003faeb8	add	x29, sp, #0x50
00000000003faebc	sub	sp, sp, #0x2e0
00000000003faec0	mov	x19, x0
00000000003faec4	mov	x9, x0
00000000003faec8	ldp	x27, x8, [x9, #0xe0]!
00000000003faecc	cmp	x27, x8
00000000003faed0	b.eq	0x3fb3b0
00000000003faed4	mov	x21, x2
00000000003faed8	str	x9, [sp, #0x10]
00000000003faedc	mov	x28, #0x6666666666666666
00000000003faee0	movk	x28, #0x666, lsl #48
00000000003faee4	mov	x26, #0x3333333333333333
00000000003faee8	movk	x26, #0x333, lsl #48
00000000003faeec	stp	xzr, xzr, [x29, #-0x78]
00000000003faef0	stur	xzr, [x29, #-0x68]
00000000003faef4	sub	x8, x29, #0x78
00000000003faef8	add	x9, x8, #0x10
00000000003faefc	sub	x8, x29, #0x90
00000000003faf00	add	x8, x8, #0x8
00000000003faf04	stp	xzr, xzr, [x29, #-0x88]
00000000003faf08	stp	x9, x8, [sp, #0x20]
00000000003faf0c	stur	x8, [x29, #-0x90]
00000000003faf10	add	x22, x2, #0x8
00000000003faf14	mov	w24, #0x118
00000000003faf18	mov	w23, #0x28
00000000003faf1c	ldr	x20, [x27]
00000000003faf20	ldr	x8, [x20, #0xf8]
00000000003faf24	cbnz	x8, 0x3fb18c
00000000003faf28	cbz	x21, 0x3faf44
00000000003faf2c	str	x20, [sp, #0x30]
00000000003faf30	add	x1, sp, #0x30
00000000003faf34	mov	x0, x21
00000000003faf38	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000003faf3c	cmp	x22, x0
00000000003faf40	b.eq	0x3faf9c
00000000003faf44	ldr	w8, [x27, #0x8]
00000000003faf48	cmp	w8, #0xd
00000000003faf4c	ccmp	w8, #0x1, #0x4, ne
00000000003faf50	b.ne	0x3fb18c
00000000003faf54	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000003faf58	ldr	w8, [x27, #0xc]
00000000003faf5c	cmp	w8, #0x1
00000000003faf60	b.lt	0x3fb070
00000000003faf64	ldp	x9, x10, [x0, #0x8]
00000000003faf68	sub	x10, x10, x9
00000000003faf6c	lsr	x10, x10, #3
00000000003faf70	mov	w11, #0xaf8b
00000000003faf74	movk	w11, #0x8af8, lsl #16
00000000003faf78	mul	w10, w10, w11
00000000003faf7c	cmp	w8, w10
00000000003faf80	b.ge	0x3fb070
00000000003faf84	madd	x10, x8, x24, x9
00000000003faf88	ldrsb	w10, [x10, #0x4f]
00000000003faf8c	tbnz	w10, #0x1f, 0x3fb014
00000000003faf90	and	x8, x10, #0xff
00000000003faf94	cbnz	x8, 0x3fb020
00000000003faf98	b	0x3fb070
00000000003faf9c	ldp	x9, x8, [x29, #-0x70]
00000000003fafa0	cmp	x9, x8
00000000003fafa4	b.eq	0x3fafc4
00000000003fafa8	ldr	x8, [x27, #0x20]
00000000003fafac	ldp	q1, q0, [x27]
00000000003fafb0	str	x8, [x9, #0x20]
00000000003fafb4	stp	q1, q0, [x9]
00000000003fafb8	add	x8, x9, #0x28
00000000003fafbc	stur	x8, [x29, #-0x70]
00000000003fafc0	b	0x3fb18c
00000000003fafc4	ldur	x0, [x29, #-0x78]
00000000003fafc8	sub	x8, x9, x0
00000000003fafcc	asr	x8, x8, #3
00000000003fafd0	mov	x10, #-0x3333333333333334
00000000003fafd4	movk	x10, #0xcccd
00000000003fafd8	mul	x20, x8, x10
00000000003fafdc	add	x8, x20, #0x1
00000000003fafe0	cmp	x8, x28
00000000003fafe4	b.hi	0x3fb450
00000000003fafe8	lsl	x10, x20, #1
00000000003fafec	cmp	x10, x8
00000000003faff0	csel	x8, x10, x8, hi
00000000003faff4	cmp	x20, x26
00000000003faff8	csel	x1, x8, x28, lo
00000000003faffc	cbz	x1, 0x3fb1a0
00000000003fb000	ldr	x0, [sp, #0x20]
00000000003fb004	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI14AtomInfoHolderEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000003fb008	mov	x8, x0
00000000003fb00c	ldp	x0, x9, [x29, #-0x78]
00000000003fb010	b	0x3fb1a4
00000000003fb014	madd	x8, x8, x24, x9
00000000003fb018	ldr	x8, [x8, #0x40]
00000000003fb01c	cbz	x8, 0x3fb070
00000000003fb020	bl	0x573214 ; symbol stub for: __Z11csGetPTablev
00000000003fb024	ldr	w8, [x27, #0xc]
00000000003fb028	cmp	w8, #0x1
00000000003fb02c	b.lt	0x3fb070
00000000003fb030	ldp	x9, x10, [x0, #0x8]
00000000003fb034	sub	x10, x10, x9
00000000003fb038	lsr	x10, x10, #3
00000000003fb03c	mov	w11, #0xaf8b
00000000003fb040	movk	w11, #0x8af8, lsl #16
00000000003fb044	mul	w10, w10, w11
00000000003fb048	cmp	w8, w10
00000000003fb04c	b.ge	0x3fb070
00000000003fb050	ldrb	w10, [x19, #0x32c]
00000000003fb054	cbz	w10, 0x3fb070
00000000003fb058	madd	x8, x8, x24, x9
00000000003fb05c	ldr	w8, [x8, #0x30]
00000000003fb060	cmp	w8, #0x6
00000000003fb064	b.ne	0x3fb070
00000000003fb068	ldr	w8, [x27, #0x10]
00000000003fb06c	cbz	w8, 0x3fb18c
00000000003fb070	ldr	x8, [x20, #0x30]
00000000003fb074	stur	x8, [x29, #-0xa8]
00000000003fb078	sub	x8, x29, #0xa8
00000000003fb07c	str	x8, [sp, #0x30]
00000000003fb080	sub	x0, x29, #0x90
00000000003fb084	sub	x1, x29, #0xa8
00000000003fb088	add	x3, sp, #0x30
00000000003fb08c	sub	x4, x29, #0x60
00000000003fb090	adrp	x2, 639 ; 0x67a000
00000000003fb094	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fb098	bl	__ZNSt3__16__treeINS_12__value_typeIP16CDGroupLikeThingNS_6vectorI14AtomInfoHolderNS_9allocatorIS5_EEEEEENS_19__map_value_compareIS3_S9_NS_4lessIS3_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000003fb09c	mov	x24, x0
00000000003fb0a0	ldr	x8, [x0, #0x30]
00000000003fb0a4	ldr	x9, [x0, #0x38]!
00000000003fb0a8	cmp	x8, x9
00000000003fb0ac	b.eq	0x3fb0cc
00000000003fb0b0	ldp	q0, q1, [x27]
00000000003fb0b4	ldr	x9, [x27, #0x20]
00000000003fb0b8	str	x9, [x8, #0x20]
00000000003fb0bc	stp	q0, q1, [x8]
00000000003fb0c0	add	x8, x8, #0x28
00000000003fb0c4	str	x8, [x24, #0x30]
00000000003fb0c8	b	0x3fb188
00000000003fb0cc	add	x25, x24, #0x28
00000000003fb0d0	ldr	x9, [x25]
00000000003fb0d4	sub	x8, x8, x9
00000000003fb0d8	asr	x8, x8, #3
00000000003fb0dc	mov	x9, #-0x3333333333333334
00000000003fb0e0	movk	x9, #0xcccd
00000000003fb0e4	mul	x20, x8, x9
00000000003fb0e8	add	x8, x20, #0x1
00000000003fb0ec	cmp	x8, x28
00000000003fb0f0	b.hi	0x3fb444
00000000003fb0f4	lsl	x9, x20, #1
00000000003fb0f8	cmp	x9, x8
00000000003fb0fc	csel	x8, x9, x8, hi
00000000003fb100	cmp	x20, x26
00000000003fb104	csel	x1, x8, x28, lo
00000000003fb108	cbz	x1, 0x3fb114
00000000003fb10c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI14AtomInfoHolderEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000003fb110	b	0x3fb118
00000000003fb114	mov	x0, #0x0
00000000003fb118	madd	x9, x20, x23, x0
00000000003fb11c	ldp	q0, q1, [x27]
00000000003fb120	ldr	x8, [x27, #0x20]
00000000003fb124	str	x8, [x9, #0x20]
00000000003fb128	stp	q0, q1, [x9]
00000000003fb12c	ldp	x10, x8, [x24, #0x28]
00000000003fb130	mov	x11, x9
00000000003fb134	cmp	x8, x10
00000000003fb138	b.eq	0x3fb16c
00000000003fb13c	ldur	q0, [x8, #-0x28]
00000000003fb140	ldur	q1, [x8, #-0x18]
00000000003fb144	ldur	x12, [x8, #-0x8]
00000000003fb148	sub	x13, x8, #0x28
00000000003fb14c	stur	x12, [x11, #-0x8]
00000000003fb150	stur	q1, [x11, #-0x18]
00000000003fb154	stur	q0, [x11, #-0x28]
00000000003fb158	sub	x11, x11, #0x28
00000000003fb15c	mov	x8, x13
00000000003fb160	cmp	x13, x10
00000000003fb164	b.ne	0x3fb13c
00000000003fb168	ldr	x8, [x25]
00000000003fb16c	madd	x10, x1, x23, x0
00000000003fb170	add	x9, x9, #0x28
00000000003fb174	stp	x11, x9, [x24, #0x28]
00000000003fb178	str	x10, [x24, #0x38]
00000000003fb17c	cbz	x8, 0x3fb188
00000000003fb180	mov	x0, x8
00000000003fb184	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003fb188	mov	w24, #0x118
00000000003fb18c	add	x27, x27, #0x28
00000000003fb190	ldr	x8, [x19, #0xe8]
00000000003fb194	cmp	x27, x8
00000000003fb198	b.ne	0x3faf1c
00000000003fb19c	b	0x3fb218
00000000003fb1a0	mov	x8, #0x0
00000000003fb1a4	madd	x10, x20, x23, x8
00000000003fb1a8	ldp	q0, q1, [x27]
00000000003fb1ac	ldr	x11, [x27, #0x20]
00000000003fb1b0	str	x11, [x10, #0x20]
00000000003fb1b4	stp	q0, q1, [x10]
00000000003fb1b8	cmp	x9, x0
00000000003fb1bc	b.eq	0x3fb1f8
00000000003fb1c0	mov	x11, x10
00000000003fb1c4	ldur	q0, [x9, #-0x28]
00000000003fb1c8	ldur	q1, [x9, #-0x18]
00000000003fb1cc	ldur	x13, [x9, #-0x8]
00000000003fb1d0	sub	x14, x9, #0x28
00000000003fb1d4	sub	x12, x11, #0x28
00000000003fb1d8	stur	x13, [x11, #-0x8]
00000000003fb1dc	stur	q1, [x11, #-0x18]
00000000003fb1e0	stur	q0, [x11, #-0x28]
00000000003fb1e4	mov	x9, x14
00000000003fb1e8	mov	x11, x12
00000000003fb1ec	cmp	x14, x0
00000000003fb1f0	b.ne	0x3fb1c4
00000000003fb1f4	b	0x3fb1fc
00000000003fb1f8	mov	x12, x10
00000000003fb1fc	madd	x8, x1, x23, x8
00000000003fb200	add	x9, x10, #0x28
00000000003fb204	stp	x12, x9, [x29, #-0x78]
00000000003fb208	stur	x8, [x29, #-0x68]
00000000003fb20c	cbz	x0, 0x3fb18c
00000000003fb210	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003fb214	b	0x3fb18c
00000000003fb218	ldur	x25, [x29, #-0x90]
00000000003fb21c	ldr	x8, [sp, #0x28]
00000000003fb220	cmp	x25, x8
00000000003fb224	b.eq	0x3fb368
00000000003fb228	sub	x8, x29, #0xa8
00000000003fb22c	add	x23, x8, #0x8
00000000003fb230	add	x24, sp, #0x30
00000000003fb234	add	x8, x24, #0x238
00000000003fb238	str	x8, [sp, #0x20]
00000000003fb23c	adrp	x8, 644 ; 0x67f000
00000000003fb240	add	x8, x8, #0x120
00000000003fb244	add	x8, x8, #0x10
00000000003fb248	str	x8, [sp, #0x18]
00000000003fb24c	mov	w28, #0xaf8b
00000000003fb250	movk	w28, #0x8af8, lsl #16
00000000003fb254	mov	w20, #0x118
00000000003fb258	stp	xzr, xzr, [x23]
00000000003fb25c	stur	x23, [x29, #-0xa8]
00000000003fb260	ldr	x0, [x25, #0x20]
00000000003fb264	sub	x1, x29, #0xa8
00000000003fb268	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
00000000003fb26c	ldr	x8, [x25, #0x20]
00000000003fb270	ldr	x1, [x8, #0x70]
00000000003fb274	add	x0, sp, #0x30
00000000003fb278	sub	x2, x29, #0xa8
00000000003fb27c	mov	w3, #0x0
00000000003fb280	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003fb284	ldr	x26, [x25, #0x28]
; ... (truncated 143 instructions)
```

### `CDXReader::BuildCDArrow(CDXArrow const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader12BuildCDArrowEPK8CDXArrowP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：370 行

```asm
000000000040125c	sub	sp, sp, #0x110
0000000000401260	stp	d11, d10, [sp, #0xa0]
0000000000401264	stp	d9, d8, [sp, #0xb0]
0000000000401268	stp	x26, x25, [sp, #0xc0]
000000000040126c	stp	x24, x23, [sp, #0xd0]
0000000000401270	stp	x22, x21, [sp, #0xe0]
0000000000401274	stp	x20, x19, [sp, #0xf0]
0000000000401278	stp	x29, x30, [sp, #0x100]
000000000040127c	add	x29, sp, #0x100
0000000000401280	mov	x22, x3
0000000000401284	mov	x23, x2
0000000000401288	mov	x20, x1
000000000040128c	mov	x21, x0
0000000000401290	ldr	w1, [x1, #0x8]
0000000000401294	mov	x0, x2
0000000000401298	bl	__ZN4Page11MakeCDArrowEi
000000000040129c	mov	x19, x0
00000000004012a0	cbz	x0, 0x4017fc
00000000004012a4	ldr	x2, [x21, #0x8]
00000000004012a8	ldr	x8, [x19]
00000000004012ac	ldr	x8, [x8, #0x198]
00000000004012b0	mov	x0, x19
00000000004012b4	mov	x1, x20
00000000004012b8	blr	x8
00000000004012bc	ldp	d0, d1, [x19, #0x1a0]
00000000004012c0	add	x8, x21, #0x230
00000000004012c4	add	x9, x21, #0x200
00000000004012c8	cmp	w22, #0x0
00000000004012cc	mov	w10, #0x200
00000000004012d0	mov	w11, #0x230
00000000004012d4	csel	x24, x11, x10, ne
00000000004012d8	csel	x25, x8, x9, ne
00000000004012dc	ldr	d2, [x21, x24]
00000000004012e0	ldp	d4, d3, [x25, #0x8]
00000000004012e4	fmul	d5, d1, d3
00000000004012e8	fmadd	d5, d2, d0, d5
00000000004012ec	ldp	d7, d6, [x25, #0x18]
00000000004012f0	fadd	d5, d6, d5
00000000004012f4	fmul	d1, d1, d7
00000000004012f8	fmadd	d0, d4, d0, d1
00000000004012fc	ldr	d1, [x25, #0x28]
0000000000401300	fadd	d0, d1, d0
0000000000401304	stp	d5, d0, [sp, #0x80]
0000000000401308	ldp	d0, d5, [x19, #0x1b0]
000000000040130c	str	d0, [sp, #0x90]
0000000000401310	ldp	d0, d16, [x19, #0x1c0]
0000000000401314	fmul	d3, d0, d3
0000000000401318	fmadd	d2, d2, d5, d3
000000000040131c	fadd	d2, d6, d2
0000000000401320	fmul	d0, d0, d7
0000000000401324	fmadd	d0, d4, d5, d0
0000000000401328	fadd	d0, d1, d0
000000000040132c	stp	d2, d0, [sp, #0x60]
0000000000401330	str	d16, [sp, #0x70]
0000000000401334	ldrb	w8, [x20, #0x188]
0000000000401338	cbz	w8, 0x401580
000000000040133c	ldrb	w8, [x20, #0x198]
0000000000401340	cbz	w8, 0x401580
0000000000401344	ldrb	w8, [x20, #0x1a8]
0000000000401348	cbz	w8, 0x401580
000000000040134c	add	x1, x20, #0x17c
0000000000401350	add	x8, sp, #0x40
0000000000401354	mov	x0, x21
0000000000401358	mov	x2, x22
000000000040135c	mov	w3, #0x0
0000000000401360	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000401364	ldr	x8, [x19]
0000000000401368	ldr	x8, [x8, #0x468]
000000000040136c	add	x1, sp, #0x40
0000000000401370	mov	x0, x19
0000000000401374	blr	x8
0000000000401378	add	x1, x20, #0x18c
000000000040137c	add	x8, sp, #0x40
0000000000401380	mov	x0, x21
0000000000401384	mov	x2, x22
0000000000401388	mov	w3, #0x0
000000000040138c	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000401390	ldr	x8, [x19]
0000000000401394	ldr	x8, [x8, #0x480]
0000000000401398	add	x1, sp, #0x40
000000000040139c	mov	x0, x19
00000000004013a0	blr	x8
00000000004013a4	add	x1, x20, #0x19c
00000000004013a8	add	x8, sp, #0x40
00000000004013ac	mov	x0, x21
00000000004013b0	mov	x2, x22
00000000004013b4	mov	w3, #0x0
00000000004013b8	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
00000000004013bc	ldr	x8, [x19]
00000000004013c0	ldr	x8, [x8, #0x488]
00000000004013c4	add	x1, sp, #0x40
00000000004013c8	mov	x0, x19
00000000004013cc	blr	x8
00000000004013d0	ldp	d0, d1, [x19, #0x1a0]
00000000004013d4	ldr	d2, [x19, #0x1b0]
00000000004013d8	ldr	q3, [x21, x24]
00000000004013dc	ldp	q4, q5, [x25, #0x10]
00000000004013e0	fmul.2d	v1, v4, v1[0]
00000000004013e4	fmla.2d	v1, v3, v0[0]
00000000004013e8	fadd.2d	v0, v5, v1
00000000004013ec	str	q0, [sp, #0x20]
00000000004013f0	str	d2, [sp, #0x30]
00000000004013f4	add	x8, sp, #0x40
00000000004013f8	add	x1, sp, #0x20
00000000004013fc	mov	x0, x19
0000000000401400	bl	__ZNK14CDPlanarObject18PointToObjectPlaneERKN2cs15PointTemplate3DIdEE
0000000000401404	ldr	q0, [sp, #0x40]
0000000000401408	str	q0, [sp, #0x80]
000000000040140c	ldr	d0, [sp, #0x50]
0000000000401410	str	d0, [sp, #0x90]
0000000000401414	ldp	d0, d1, [x19, #0x1b8]
0000000000401418	ldr	d2, [x19, #0x1c8]
000000000040141c	ldp	q3, q4, [x25, #0x10]
0000000000401420	fmul.2d	v1, v3, v1[0]
0000000000401424	ldr	q3, [x21, x24]
0000000000401428	fmla.2d	v1, v3, v0[0]
000000000040142c	fadd.2d	v0, v4, v1
0000000000401430	str	q0, [sp, #0x20]
0000000000401434	str	d2, [sp, #0x30]
0000000000401438	add	x8, sp, #0x40
000000000040143c	add	x1, sp, #0x20
0000000000401440	mov	x0, x19
0000000000401444	bl	__ZNK14CDPlanarObject18PointToObjectPlaneERKN2cs15PointTemplate3DIdEE
0000000000401448	ldr	q0, [sp, #0x40]
000000000040144c	str	q0, [sp, #0x60]
0000000000401450	ldr	d0, [sp, #0x50]
0000000000401454	str	d0, [sp, #0x70]
0000000000401458	ldr	d0, [x19, #0x160]
000000000040145c	fcmp	d0, #0.0
0000000000401460	b.eq	0x401580
0000000000401464	ldr	x8, [x19]
0000000000401468	ldr	x8, [x8, #0xb8]
000000000040146c	mov	x0, x19
0000000000401470	blr	x8
0000000000401474	mov	x0, x19
0000000000401478	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000040147c	ldr	x24, [x19, #0x148]
0000000000401480	ldr	x8, [x19]
0000000000401484	ldr	x9, [x8, #0x440]
0000000000401488	add	x8, sp, #0x20
000000000040148c	mov	x0, x19
0000000000401490	blr	x9
0000000000401494	add	x8, sp, #0x40
0000000000401498	add	x1, sp, #0x20
000000000040149c	mov	x0, x24
00000000004014a0	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
00000000004014a4	mov	x0, x19
00000000004014a8	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
00000000004014ac	ldr	x0, [x19, #0x148]
00000000004014b0	add	x8, sp, #0x20
00000000004014b4	add	x1, sp, #0x80
00000000004014b8	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
00000000004014bc	ldp	d0, d1, [sp, #0x20]
00000000004014c0	ldp	d2, d3, [sp, #0x40]
00000000004014c4	fsub	d8, d0, d2
00000000004014c8	fsub	d9, d1, d3
00000000004014cc	ldr	d0, [sp, #0x30]
00000000004014d0	ldr	d1, [sp, #0x50]
00000000004014d4	fsub	d10, d0, d1
00000000004014d8	fmul	d0, d9, d9
00000000004014dc	fmadd	d0, d8, d8, d0
00000000004014e0	fmadd	d0, d10, d10, d0
00000000004014e4	fsqrt	d11, d0
00000000004014e8	fcmp	d11, #0.0
00000000004014ec	b.eq	0x401580
00000000004014f0	ldr	x8, [x19]
00000000004014f4	ldr	x9, [x8, #0x448]
00000000004014f8	mov	x8, sp
00000000004014fc	mov	x0, x19
0000000000401500	blr	x9
0000000000401504	adrp	x8, 391 ; 0x588000
0000000000401508	ldr	d0, [x8, #0x3a0]
000000000040150c	fcmp	d11, d0
0000000000401510	b.le	0x40153c
0000000000401514	ldp	d0, d1, [sp]
0000000000401518	ldr	d2, [sp, #0x10]
000000000040151c	fmul	d1, d1, d1
0000000000401520	fmadd	d0, d0, d0, d1
0000000000401524	fmadd	d0, d2, d2, d0
0000000000401528	fsqrt	d0, d0
000000000040152c	fdiv	d0, d0, d11
0000000000401530	fmul	d8, d8, d0
0000000000401534	fmul	d9, d9, d0
0000000000401538	fmul	d10, d10, d0
000000000040153c	ldp	d0, d1, [sp, #0x40]
0000000000401540	fadd	d0, d8, d0
0000000000401544	fadd	d1, d9, d1
0000000000401548	ldr	d2, [sp, #0x50]
000000000040154c	fadd	d2, d10, d2
0000000000401550	stp	d0, d1, [sp, #0x20]
0000000000401554	str	d2, [sp, #0x30]
0000000000401558	mov	x0, x19
000000000040155c	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000401560	ldr	x0, [x19, #0x140]
0000000000401564	mov	x8, sp
0000000000401568	add	x1, sp, #0x20
000000000040156c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000401570	ldr	q0, [sp]
0000000000401574	str	q0, [sp, #0x80]
0000000000401578	ldr	d0, [sp, #0x10]
000000000040157c	str	d0, [sp, #0x90]
0000000000401580	add	x1, sp, #0x80
0000000000401584	add	x2, sp, #0x60
0000000000401588	mov	x0, x19
000000000040158c	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
0000000000401590	ldrb	w8, [x20, #0x188]
0000000000401594	cbz	w8, 0x40162c
0000000000401598	ldrb	w8, [x20, #0x198]
000000000040159c	cbz	w8, 0x40162c
00000000004015a0	ldrb	w8, [x20, #0x1a8]
00000000004015a4	cbz	w8, 0x40162c
00000000004015a8	add	x1, x20, #0x17c
00000000004015ac	add	x8, sp, #0x40
00000000004015b0	mov	x0, x21
00000000004015b4	mov	x2, x22
00000000004015b8	mov	w3, #0x0
00000000004015bc	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
00000000004015c0	ldr	x8, [x19]
00000000004015c4	ldr	x8, [x8, #0x468]
00000000004015c8	add	x1, sp, #0x40
00000000004015cc	mov	x0, x19
00000000004015d0	blr	x8
00000000004015d4	add	x1, x20, #0x18c
00000000004015d8	add	x8, sp, #0x40
00000000004015dc	mov	x0, x21
00000000004015e0	mov	x2, x22
00000000004015e4	mov	w3, #0x0
00000000004015e8	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
00000000004015ec	ldr	x8, [x19]
00000000004015f0	ldr	x8, [x8, #0x480]
00000000004015f4	add	x1, sp, #0x40
00000000004015f8	mov	x0, x19
00000000004015fc	blr	x8
0000000000401600	add	x1, x20, #0x19c
0000000000401604	add	x8, sp, #0x40
0000000000401608	mov	x0, x21
000000000040160c	mov	x2, x22
0000000000401610	mov	w3, #0x0
0000000000401614	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000401618	ldr	x8, [x19]
000000000040161c	ldr	x8, [x8, #0x488]
0000000000401620	add	x1, sp, #0x40
0000000000401624	mov	x0, x19
0000000000401628	blr	x8
000000000040162c	ldp	x9, x8, [x21, #0x1a0]
0000000000401630	cmp	x9, x8
0000000000401634	b.eq	0x401640
0000000000401638	ldur	x1, [x8, #-0x8]
000000000040163c	b	0x401644
0000000000401640	mov	x1, #0x0
; ... (truncated 120 instructions)
```

### `CDXReader::BuildCDStoichiometryGrid(CDXStoichiometryGrid const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader24BuildCDStoichiometryGridEPK20CDXStoichiometryGridP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：369 行

```asm
000000000040835c	sub	sp, sp, #0x110
0000000000408360	stp	d9, d8, [sp, #0xa0]
0000000000408364	stp	x28, x27, [sp, #0xb0]
0000000000408368	stp	x26, x25, [sp, #0xc0]
000000000040836c	stp	x24, x23, [sp, #0xd0]
0000000000408370	stp	x22, x21, [sp, #0xe0]
0000000000408374	stp	x20, x19, [sp, #0xf0]
0000000000408378	stp	x29, x30, [sp, #0x100]
000000000040837c	add	x29, sp, #0x100
0000000000408380	str	w3, [sp, #0x38]
0000000000408384	str	x2, [sp, #0x40]
0000000000408388	mov	x20, x1
000000000040838c	mov	x24, x0
0000000000408390	ldrb	w8, [x0, #0x260]
0000000000408394	cbz	w8, 0x4083ac
0000000000408398	ldrb	w8, [x24, #0x2c8]
000000000040839c	cmp	w8, #0x0
00000000004083a0	cset	w8, ne
00000000004083a4	str	w8, [sp, #0x3c]
00000000004083a8	b	0x4083b0
00000000004083ac	str	wzr, [sp, #0x3c]
00000000004083b0	ldr	w1, [x20, #0x8]
00000000004083b4	ldr	x0, [sp, #0x40]
00000000004083b8	bl	__ZN4Page23MakeCDStoichiometryGridEi
00000000004083bc	mov	x21, x0
00000000004083c0	ldrb	w8, [x20, #0xf0]
00000000004083c4	tbz	w8, #0x3, 0x408404
00000000004083c8	ldrh	w8, [x20, #0x58]
00000000004083cc	str	w8, [sp, #0x80]
00000000004083d0	mov	w8, #0x1
00000000004083d4	strb	w8, [x24, #0x32d]
00000000004083d8	ldr	x19, [x21, #0xe0]
00000000004083dc	add	x0, x24, #0x188
00000000004083e0	add	x8, sp, #0x80
00000000004083e4	str	x8, [sp, #0x58]
00000000004083e8	adrp	x2, 626 ; 0x67a000
00000000004083ec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004083f0	add	x1, sp, #0x80
00000000004083f4	add	x3, sp, #0x58
00000000004083f8	add	x4, sp, #0x48
00000000004083fc	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000408400	str	x19, [x0, #0x28]
0000000000408404	mov	x0, x24
0000000000408408	mov	x1, x20
000000000040840c	mov	x2, x21
0000000000408410	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
0000000000408414	mov	x0, x20
0000000000408418	mov	w1, #0x8023
000000000040841c	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000408420	stp	x0, x1, [sp, #0x80]
0000000000408424	add	x0, sp, #0x80
0000000000408428	bl	0x574c48 ; symbol stub for: __ZNK15CDXObjectsRange4sizeEv
000000000040842c	cbz	w0, 0x4088d0
0000000000408430	ldr	x2, [x24, #0x8]
0000000000408434	ldr	x8, [x21]
0000000000408438	ldr	x8, [x8, #0x198]
000000000040843c	mov	x0, x21
0000000000408440	str	x20, [sp, #0x8]
0000000000408444	mov	x1, x20
0000000000408448	blr	x8
000000000040844c	ldp	x20, x8, [sp, #0x80]
0000000000408450	cmp	x20, x8
0000000000408454	b.eq	0x408878
0000000000408458	add	x8, sp, #0x58
000000000040845c	adrp	x19, 626 ; 0x67a000
0000000000408460	ldr	x19, [x19, #0x7d0] ; literal pool symbol address: __ZTI14CDXSGComponent
0000000000408464	add	x26, x8, #0x14
0000000000408468	fmov	d8, #20.00000000
000000000040846c	fmov	d9, #1.00000000
0000000000408470	str	x21, [sp, #0x10]
0000000000408474	ldr	x0, [x20, #0x28]
0000000000408478	cbz	x0, 0x40883c
000000000040847c	adrp	x1, 626 ; 0x67a000
0000000000408480	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000408484	mov	x2, x19
0000000000408488	mov	x3, #0x0
000000000040848c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000408490	cbz	x0, 0x40883c
0000000000408494	mov	x23, x0
0000000000408498	ldrb	w9, [x0, #0x13c]
000000000040849c	ldr	w2, [x0, #0x8]
00000000004084a0	ldrb	w8, [x0, #0x13d]
00000000004084a4	cmp	w8, #0x0
00000000004084a8	cset	w3, ne
00000000004084ac	mov	x0, x21
00000000004084b0	mov	x1, #0x0
00000000004084b4	cbz	w9, 0x4084c0
00000000004084b8	bl	__ZN19CDStoichiometryGrid11AddReactantEP8CDObjectib
00000000004084bc	b	0x4084c4
00000000004084c0	bl	__ZN19CDStoichiometryGrid10AddProductEP8CDObjectib
00000000004084c4	mov	x25, x0
00000000004084c8	cbz	x0, 0x40883c
00000000004084cc	mov	x0, x23
00000000004084d0	mov	w1, #0x8024
00000000004084d4	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000004084d8	str	x1, [sp, #0x30]
00000000004084dc	cmp	x0, x1
00000000004084e0	b.eq	0x4088d0
00000000004084e4	mov	x22, x0
00000000004084e8	str	x25, [sp, #0x28]
00000000004084ec	add	x8, x25, #0x20
00000000004084f0	stp	x23, x8, [sp, #0x18]
00000000004084f4	ldr	w21, [sp, #0x38]
00000000004084f8	ldr	x0, [x22, #0x28]
00000000004084fc	cbz	x0, 0x408790
0000000000408500	adrp	x1, 626 ; 0x67a000
0000000000408504	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000408508	adrp	x2, 626 ; 0x67a000
000000000040850c	ldr	x2, [x2, #0x708] ; literal pool symbol address: __ZTI10CDXSGDatum
0000000000408510	mov	x3, #0x0
0000000000408514	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000408518	cbz	x0, 0x408790
000000000040851c	mov	x27, x0
0000000000408520	ldr	w8, [x0, #0x13c]
0000000000408524	cmp	w8, #0x1
0000000000408528	b.eq	0x408550
000000000040852c	cmp	w8, #0x3
0000000000408530	b.ne	0x408574
0000000000408534	ldr	w8, [x27, #0x138]
0000000000408538	str	w8, [sp, #0x58]
000000000040853c	ldr	d0, [x27, #0x158]
0000000000408540	add	x1, sp, #0x58
0000000000408544	ldr	x0, [sp, #0x28]
0000000000408548	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTyped
000000000040854c	b	0x40858c
0000000000408550	ldr	w8, [x27, #0x138]
0000000000408554	str	w8, [sp, #0x58]
0000000000408558	ldr	d0, [x27, #0x158]
000000000040855c	fcmp	d0, d9
0000000000408560	cset	w2, eq
0000000000408564	add	x1, sp, #0x58
0000000000408568	ldr	x0, [sp, #0x28]
000000000040856c	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeb
0000000000408570	b	0x40858c
0000000000408574	ldr	w8, [x27, #0x138]
0000000000408578	str	w8, [sp, #0x58]
000000000040857c	add	x2, x27, #0x140
0000000000408580	add	x1, sp, #0x58
0000000000408584	ldr	x0, [sp, #0x28]
0000000000408588	bl	__ZN18CReactionComponent16SetPropertyValueERK12PropertyTypeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
000000000040858c	ldr	w8, [x27, #0x138]
0000000000408590	str	w8, [sp, #0x48]
0000000000408594	add	x8, sp, #0x48
0000000000408598	str	x8, [sp, #0x58]
000000000040859c	add	x1, sp, #0x48
00000000004085a0	add	x3, sp, #0x58
00000000004085a4	sub	x4, x29, #0x70
00000000004085a8	ldr	x0, [sp, #0x20]
00000000004085ac	adrp	x2, 626 ; 0x67a000
00000000004085b0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004085b4	bl	__ZNSt3__16__treeINS_12__value_typeI12PropertyTypeP13CPropertyDataEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000004085b8	ldr	x19, [x0, #0x28]
00000000004085bc	cbz	x19, 0x408790
00000000004085c0	ldrb	w1, [x27, #0x64]
00000000004085c4	mov	x0, x19
00000000004085c8	bl	__ZN13CPropertyData10SetVisibleEb
00000000004085cc	ldrb	w8, [x27, #0x162]
00000000004085d0	ldrb	w9, [x19, #0x10a]
00000000004085d4	cmp	w9, w8
00000000004085d8	b.eq	0x4085f0
00000000004085dc	cmp	w8, #0x0
00000000004085e0	cset	w1, eq
00000000004085e4	strb	w8, [x19, #0x10a]
00000000004085e8	mov	x0, x19
00000000004085ec	bl	__ZN13CPropertyData10SetVisibleEb
00000000004085f0	ldrb	w1, [x27, #0x161]
00000000004085f4	mov	x0, x19
00000000004085f8	bl	__ZN13CPropertyData11SetReadOnlyEb
00000000004085fc	mov	x0, x27
0000000000408600	mov	w1, #0x8011
0000000000408604	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000408608	cmp	x0, x1
000000000040860c	b.eq	0x408790
0000000000408610	mov	x28, x0
0000000000408614	mov	x25, x1
0000000000408618	ldr	x0, [x28, #0x28]
000000000040861c	cbz	x0, 0x408640
0000000000408620	adrp	x1, 626 ; 0x67a000
0000000000408624	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000408628	adrp	x2, 626 ; 0x67a000
000000000040862c	ldr	x2, [x2, #0x788] ; literal pool symbol address: __ZTI12CDXObjectTag
0000000000408630	mov	x3, #0x0
0000000000408634	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000408638	mov	x1, x0
000000000040863c	b	0x408644
0000000000408640	mov	x1, #0x0
0000000000408644	mov	x23, x24
0000000000408648	mov	x0, x24
000000000040864c	ldr	x2, [sp, #0x40]
0000000000408650	mov	x3, x21
0000000000408654	bl	__ZN9CDXReader11BuildOneTagEP12CDXObjectTagP4Pageb
0000000000408658	cbz	x0, 0x408754
000000000040865c	mov	x24, x0
0000000000408660	mov	x0, x19
0000000000408664	mov	x1, x24
0000000000408668	bl	__ZN13CPropertyData7SetTextEP11CDObjectTag
000000000040866c	ldr	w8, [sp, #0x3c]
0000000000408670	tbnz	w8, #0x0, 0x408748
0000000000408674	str	wzr, [sp, #0x58]
0000000000408678	str	xzr, [sp, #0x60]
000000000040867c	strb	wzr, [sp, #0x68]
0000000000408680	mov	x0, x26
0000000000408684	mov	w1, #0x3
0000000000408688	bl	__ZN7CDColorC1E11ColorMethod
000000000040868c	ldr	x8, [x24, #0x70]
0000000000408690	ldr	x0, [x8, #0x8]
0000000000408694	add	x8, sp, #0x48
0000000000408698	bl	__ZNK12DocumentBase18GetForegroundColorEv
000000000040869c	ldur	q0, [sp, #0x48]
00000000004086a0	str	q0, [x26]
00000000004086a4	strh	wzr, [sp, #0x58]
00000000004086a8	ldr	x0, [x24, #0x70]
00000000004086ac	mov	w1, #0x81b
00000000004086b0	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000004086b4	bl	__ZNK9CDVariant5AsIntEv
00000000004086b8	strh	w0, [sp, #0x5a]
00000000004086bc	mov	w8, #0x60
00000000004086c0	strb	w8, [sp, #0x68]
00000000004086c4	ldr	x0, [x24, #0x70]
00000000004086c8	mov	w1, #0x81d
00000000004086cc	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000004086d0	bl	__ZNK9CDVariant8AsDoubleEv
00000000004086d4	str	d0, [sp, #0x60]
00000000004086d8	ldp	x21, x8, [x24, #0x108]
00000000004086dc	cmp	x21, x8
00000000004086e0	b.eq	0x408704
00000000004086e4	ldur	q0, [x21, #0x14]
00000000004086e8	str	q0, [x26]
00000000004086ec	ldur	q0, [sp, #0x58]
00000000004086f0	ldur	q1, [sp, #0x68]
00000000004086f4	ldr	w8, [sp, #0x78]
00000000004086f8	str	w8, [x21, #0x20]
00000000004086fc	stp	q0, q1, [x21]
0000000000408700	b	0x408744
0000000000408704	ldr	x8, [x24, #0x118]
0000000000408708	cmp	x21, x8
000000000040870c	b.eq	0x408738
0000000000408710	ldur	q0, [sp, #0x58]
0000000000408714	ldrb	w8, [sp, #0x68]
0000000000408718	strb	w8, [x21, #0x10]
000000000040871c	str	q0, [x21]
0000000000408720	add	x0, x21, #0x14
0000000000408724	mov	x1, x26
0000000000408728	bl	__ZN7CDColorC1ERKS_
000000000040872c	add	x8, x21, #0x28
0000000000408730	str	x8, [x24, #0x110]
0000000000408734	b	0x408744
0000000000408738	add	x0, x24, #0x108
000000000040873c	add	x1, sp, #0x58
0000000000408740	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
; ... (truncated 119 instructions)
```

### `CDXReader::BuildCDTLCPlate(CDXTLCPlate const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader15BuildCDTLCPlateEPK11CDXTLCPlateP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：356 行

```asm
0000000000407314	sub	sp, sp, #0xd0
0000000000407318	stp	d9, d8, [sp, #0x60]
000000000040731c	stp	x28, x27, [sp, #0x70]
0000000000407320	stp	x26, x25, [sp, #0x80]
0000000000407324	stp	x24, x23, [sp, #0x90]
0000000000407328	stp	x22, x21, [sp, #0xa0]
000000000040732c	stp	x20, x19, [sp, #0xb0]
0000000000407330	stp	x29, x30, [sp, #0xc0]
0000000000407334	add	x29, sp, #0xc0
0000000000407338	cbz	x1, 0x407840
000000000040733c	mov	x21, x3
0000000000407340	mov	x22, x2
0000000000407344	mov	x24, x1
0000000000407348	mov	x23, x0
000000000040734c	ldr	w1, [x1, #0x8]
0000000000407350	mov	x0, x2
0000000000407354	bl	__ZN4Page14MakeCDTLCPlateEi
0000000000407358	mov	x20, x0
000000000040735c	add	x19, x0, #0x128
0000000000407360	add	x1, x24, #0x138
0000000000407364	add	x8, sp, #0x30
0000000000407368	mov	x0, x23
000000000040736c	mov	x2, x21
0000000000407370	mov	w3, #0x0
0000000000407374	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
0000000000407378	ldr	q0, [sp, #0x30]
000000000040737c	str	q0, [x20, #0x110]
0000000000407380	ldr	d0, [sp, #0x40]
0000000000407384	str	d0, [x20, #0x120]
0000000000407388	ldr	x8, [x20]
000000000040738c	ldr	x8, [x8, #0xb0]
0000000000407390	mov	x0, x20
0000000000407394	blr	x8
0000000000407398	add	x1, x24, #0x140
000000000040739c	add	x8, sp, #0x30
00000000004073a0	mov	x0, x23
00000000004073a4	mov	x2, x21
00000000004073a8	mov	w3, #0x0
00000000004073ac	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
00000000004073b0	ldr	q0, [sp, #0x30]
00000000004073b4	str	q0, [x19]
00000000004073b8	ldr	d0, [sp, #0x40]
00000000004073bc	str	d0, [x20, #0x138]
00000000004073c0	ldr	x8, [x20]
00000000004073c4	ldr	x8, [x8, #0xb0]
00000000004073c8	mov	x0, x20
00000000004073cc	blr	x8
00000000004073d0	add	x1, x24, #0x148
00000000004073d4	add	x8, sp, #0x30
00000000004073d8	mov	x0, x23
00000000004073dc	mov	x2, x21
00000000004073e0	mov	w3, #0x0
00000000004073e4	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
00000000004073e8	ldr	q0, [sp, #0x30]
00000000004073ec	str	q0, [x20, #0x140]
00000000004073f0	ldr	d0, [sp, #0x40]
00000000004073f4	str	d0, [x20, #0x150]
00000000004073f8	ldr	x8, [x20]
00000000004073fc	ldr	x8, [x8, #0xb0]
0000000000407400	mov	x0, x20
0000000000407404	blr	x8
0000000000407408	add	x1, x24, #0x150
000000000040740c	add	x8, sp, #0x30
0000000000407410	mov	x0, x23
0000000000407414	str	w21, [sp, #0x2c]
0000000000407418	mov	x2, x21
000000000040741c	mov	w3, #0x0
0000000000407420	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
0000000000407424	ldr	q0, [sp, #0x30]
0000000000407428	str	q0, [x19, #0x30]
000000000040742c	ldr	d0, [sp, #0x40]
0000000000407430	str	d0, [x20, #0x168]
0000000000407434	ldr	x8, [x20]
0000000000407438	ldr	x8, [x8, #0xb0]
000000000040743c	mov	x0, x20
0000000000407440	blr	x8
0000000000407444	ldrb	w8, [x24, #0xf0]
0000000000407448	tbz	w8, #0x3, 0x407488
000000000040744c	ldrh	w8, [x24, #0x58]
0000000000407450	str	w8, [sp, #0x50]
0000000000407454	mov	w8, #0x1
0000000000407458	strb	w8, [x23, #0x32d]
000000000040745c	ldr	x19, [x20, #0xe0]
0000000000407460	add	x0, x23, #0x188
0000000000407464	add	x8, sp, #0x50
0000000000407468	str	x8, [sp, #0x30]
000000000040746c	adrp	x2, 627 ; 0x67a000
0000000000407470	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000407474	add	x1, sp, #0x50
0000000000407478	add	x3, sp, #0x30
000000000040747c	add	x4, sp, #0x58
0000000000407480	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000407484	str	x19, [x0, #0x28]
0000000000407488	mov	x0, x23
000000000040748c	mov	x1, x24
0000000000407490	mov	x2, x20
0000000000407494	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
0000000000407498	ldr	x2, [x23, #0x8]
000000000040749c	ldr	x8, [x20]
00000000004074a0	ldr	x8, [x8, #0x198]
00000000004074a4	mov	x0, x20
00000000004074a8	mov	x1, x24
00000000004074ac	blr	x8
00000000004074b0	mov	x0, x24
00000000004074b4	mov	w1, #0x801e
00000000004074b8	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000004074bc	mov	x25, x0
00000000004074c0	str	x1, [sp, #0x20]
00000000004074c4	mov	x0, x23
00000000004074c8	mov	x1, x24
00000000004074cc	mov	x2, x20
00000000004074d0	mov	x3, x22
00000000004074d4	ldr	w4, [sp, #0x2c]
00000000004074d8	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
00000000004074dc	ldrb	w1, [x24, #0x172]
00000000004074e0	ldr	x8, [x20]
00000000004074e4	ldr	x8, [x8, #0x550]
00000000004074e8	mov	x0, x20
00000000004074ec	blr	x8
00000000004074f0	ldrb	w1, [x24, #0x170]
00000000004074f4	mov	x0, x20
00000000004074f8	bl	__ZN10CDTLCPlate13SetShowOriginEb
00000000004074fc	ldrb	w1, [x24, #0x171]
0000000000407500	mov	x0, x20
0000000000407504	bl	__ZN10CDTLCPlate19SetShowSolventFrontEb
0000000000407508	ldr	d0, [x24, #0x160]
000000000040750c	fcmp	d0, #0.0
0000000000407510	b.lt	0x407534
0000000000407514	fmov	d1, #1.00000000
0000000000407518	fcmp	d0, d1
000000000040751c	b.hi	0x407534
0000000000407520	str	d0, [x20, #0x180]
0000000000407524	ldr	x8, [x20]
0000000000407528	ldr	x8, [x8, #0xb0]
000000000040752c	mov	x0, x20
0000000000407530	blr	x8
0000000000407534	stp	x22, x24, [sp, #0x8]
0000000000407538	ldr	d0, [x24, #0x168]
000000000040753c	fcmp	d0, #0.0
0000000000407540	b.lt	0x407564
0000000000407544	fmov	d1, #1.00000000
0000000000407548	fcmp	d0, d1
000000000040754c	b.hi	0x407564
0000000000407550	str	d0, [x20, #0x188]
0000000000407554	ldr	x8, [x20]
0000000000407558	ldr	x8, [x8, #0xb0]
000000000040755c	mov	x0, x20
0000000000407560	blr	x8
0000000000407564	str	x20, [sp, #0x18]
0000000000407568	ldr	x8, [sp, #0x20]
000000000040756c	cmp	x25, x8
0000000000407570	b.eq	0x407828
0000000000407574	adrp	x26, 627 ; 0x67a000
0000000000407578	ldr	x26, [x26, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
000000000040757c	adrp	x28, 627 ; 0x67a000
0000000000407580	ldr	x28, [x28, #0x820] ; literal pool symbol address: __ZTI16CDXPlateItemBase
0000000000407584	fmov	d8, #20.00000000
0000000000407588	ldr	x0, [x25, #0x28]
000000000040758c	cbz	x0, 0x4077ec
0000000000407590	mov	x1, x26
0000000000407594	adrp	x2, 627 ; 0x67a000
0000000000407598	ldr	x2, [x2, #0x710] ; literal pool symbol address: __ZTI10CDXTLCLane
000000000040759c	mov	x3, #0x0
00000000004075a0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004075a4	cbz	x0, 0x4077ec
00000000004075a8	mov	x20, x0
00000000004075ac	mov	w0, #0x38
00000000004075b0	bl	0x5759bc ; symbol stub for: __Znwm
00000000004075b4	mov	x27, x0
00000000004075b8	ldr	w2, [x20, #0x8]
00000000004075bc	ldr	x19, [sp, #0x18]
00000000004075c0	mov	x1, x19
00000000004075c4	bl	__ZN7TLCLaneC1EP10CDTLCPlatei
00000000004075c8	ldp	x9, x8, [x19, #0xf8]
00000000004075cc	sub	x8, x8, x9
00000000004075d0	lsr	x2, x8, #3
00000000004075d4	ldr	x8, [x19]
00000000004075d8	ldr	x8, [x8, #0x4c8]
00000000004075dc	mov	x0, x19
00000000004075e0	mov	x1, x27
00000000004075e4	blr	x8
00000000004075e8	ldrb	w1, [x20, #0x64]
00000000004075ec	ldr	x8, [x27]
00000000004075f0	ldr	x8, [x8, #0x28]
00000000004075f4	mov	x0, x27
00000000004075f8	blr	x8
00000000004075fc	ldr	x0, [sp, #0x10]
0000000000407600	ldr	x8, [x0]
0000000000407604	ldr	x8, [x8, #0x98]
0000000000407608	blr	x8
000000000040760c	mov	x1, x0
0000000000407610	mov	x0, x20
0000000000407614	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000407618	cmp	x0, x1
000000000040761c	b.eq	0x4077ec
0000000000407620	mov	x22, x0
0000000000407624	mov	x24, x1
0000000000407628	ldr	x0, [x22, #0x28]
000000000040762c	cbz	x0, 0x407780
0000000000407630	mov	x1, x26
0000000000407634	mov	x2, x28
0000000000407638	mov	x3, #0x0
000000000040763c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000407640	cbz	x0, 0x407780
0000000000407644	mov	x20, x0
0000000000407648	mov	x0, x23
000000000040764c	mov	x1, x20
0000000000407650	mov	x2, x27
0000000000407654	ldr	w19, [sp, #0x2c]
0000000000407658	mov	x3, x19
000000000040765c	bl	__ZN9CDXReader14BuildPlateItemEPK16CDXPlateItemBaseP9PlateLaneb
0000000000407660	mov	x21, x0
0000000000407664	mov	x0, x20
0000000000407668	mov	w1, #0x8011
000000000040766c	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000407670	cmp	x0, x1
0000000000407674	b.eq	0x4076d4
0000000000407678	ldr	x0, [x0, #0x28]
000000000040767c	cbz	x0, 0x4076d4
0000000000407680	mov	x1, x26
0000000000407684	adrp	x2, 627 ; 0x67a000
0000000000407688	ldr	x2, [x2, #0x788] ; literal pool symbol address: __ZTI12CDXObjectTag
000000000040768c	mov	x3, #0x0
0000000000407690	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000407694	cbz	x0, 0x4076d4
0000000000407698	mov	x1, x0
000000000040769c	add	x8, x0, #0x140
00000000004076a0	ldrsb	w9, [x0, #0x157]
00000000004076a4	tbnz	w9, #0x1f, 0x4076b4
00000000004076a8	cmp	w9, #0x2
00000000004076ac	b.eq	0x4076c4
00000000004076b0	b	0x4076d4
00000000004076b4	ldr	x9, [x1, #0x148]
00000000004076b8	cmp	x9, #0x2
00000000004076bc	b.ne	0x4076d4
00000000004076c0	ldr	x8, [x8]
00000000004076c4	ldrh	w8, [x8]
00000000004076c8	mov	w9, #0x6672
00000000004076cc	cmp	w8, w9
00000000004076d0	b.eq	0x4077bc
00000000004076d4	mov	x0, x20
00000000004076d8	mov	x1, x28
00000000004076dc	adrp	x2, 627 ; 0x67a000
00000000004076e0	ldr	x2, [x2, #0x718] ; literal pool symbol address: __ZTI10CDXTLCSpot
00000000004076e4	mov	x3, #0x0
00000000004076e8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004076ec	cbz	x21, 0x407770
00000000004076f0	mov	x20, x0
00000000004076f4	mov	x0, x21
00000000004076f8	adrp	x1, 642 ; 0x689000
; ... (truncated 106 instructions)
```

### `CDXReader::BuildCDArrow(CDXGraphic const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader12BuildCDArrowEPK10CDXGraphicP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：340 行

```asm
00000000004031a4	sub	sp, sp, #0xc0
00000000004031a8	stp	x26, x25, [sp, #0x70]
00000000004031ac	stp	x24, x23, [sp, #0x80]
00000000004031b0	stp	x22, x21, [sp, #0x90]
00000000004031b4	stp	x20, x19, [sp, #0xa0]
00000000004031b8	stp	x29, x30, [sp, #0xb0]
00000000004031bc	add	x29, sp, #0xb0
00000000004031c0	mov	x22, x3
00000000004031c4	mov	x23, x2
00000000004031c8	mov	x19, x1
00000000004031cc	mov	x20, x0
00000000004031d0	mov	x24, x1
00000000004031d4	ldr	w8, [x24, #0x30]!
00000000004031d8	cbz	w8, 0x40321c
00000000004031dc	mov	x9, x20
00000000004031e0	ldr	x11, [x9, #0xa0]!
00000000004031e4	cbz	x11, 0x40321c
00000000004031e8	mov	x10, x9
00000000004031ec	ldr	w12, [x11, #0x1c]
00000000004031f0	add	x13, x11, #0x8
00000000004031f4	cmp	w12, w8
00000000004031f8	csel	x12, x13, x11, lt
00000000004031fc	csel	x10, x10, x11, lt
0000000000403200	ldr	x11, [x12]
0000000000403204	cbnz	x11, 0x4031ec
0000000000403208	cmp	x10, x9
000000000040320c	b.eq	0x40321c
0000000000403210	ldr	w9, [x10, #0x1c]
0000000000403214	cmp	w8, w9
0000000000403218	b.ge	0x4032b8
000000000040321c	ldr	w1, [x19, #0x8]
0000000000403220	mov	x0, x23
0000000000403224	bl	__ZN4Page11MakeCDArrowEi
0000000000403228	mov	x21, x0
000000000040322c	cbz	x0, 0x4036d4
0000000000403230	ldr	w8, [x24]
0000000000403234	cbz	w8, 0x40325c
0000000000403238	add	x0, x20, #0x80
000000000040323c	str	x24, [sp, #0x50]
0000000000403240	adrp	x2, 631 ; 0x67a000
0000000000403244	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000403248	add	x3, sp, #0x50
000000000040324c	add	x4, sp, #0x30
0000000000403250	mov	x1, x24
0000000000403254	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000403258	str	x21, [x0, #0x28]
000000000040325c	ldr	w8, [x19, #0x13c]
0000000000403260	sub	w9, w8, #0x1
0000000000403264	cmp	w9, #0x7
0000000000403268	b.hi	0x403290
000000000040326c	adrp	x8, 407 ; 0x59a000
0000000000403270	add	x8, x8, #0x635
0000000000403274	adr	x10, #16
0000000000403278	ldrb	w11, [x8, x9]
000000000040327c	add	x10, x10, x11, lsl #2
0000000000403280	br	x10
0000000000403284	mov	x0, x21
0000000000403288	mov	w1, #0x3
000000000040328c	b	0x4032c8
0000000000403290	cmp	w8, #0x10
0000000000403294	b.eq	0x40330c
0000000000403298	cmp	w8, #0x20
000000000040329c	b.ne	0x403340
00000000004032a0	mov	x0, x21
00000000004032a4	mov	w1, #0x2
00000000004032a8	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000004032ac	mov	x0, x21
00000000004032b0	mov	w1, #0x3
00000000004032b4	b	0x403320
00000000004032b8	mov	x21, #0x0
00000000004032bc	b	0x4036d4
00000000004032c0	mov	x0, x21
00000000004032c4	mov	w1, #0x2
00000000004032c8	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000004032cc	b	0x403340
00000000004032d0	mov	x0, x21
00000000004032d4	mov	w1, #0x2
00000000004032d8	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000004032dc	mov	x0, x21
00000000004032e0	mov	w1, #0x2
00000000004032e4	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
00000000004032e8	b	0x403340
00000000004032ec	mov	x0, x21
00000000004032f0	mov	w1, #0x3
00000000004032f4	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000004032f8	mov	x0, x21
00000000004032fc	mov	w1, #0x3
0000000000403300	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
0000000000403304	fmov	d0, #3.00000000
0000000000403308	b	0x403338
000000000040330c	mov	x0, x21
0000000000403310	mov	w1, #0x2
0000000000403314	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
0000000000403318	mov	x0, x21
000000000040331c	mov	w1, #0x2
0000000000403320	bl	__ZN7CDArrow16SetArrowHeadTypeE16CDXArrowHeadType
0000000000403324	ldrsh	w8, [x19, #0x158]
0000000000403328	scvtf	d0, w8
000000000040332c	mov	x8, #0x4059000000000000
0000000000403330	fmov	d1, x8
0000000000403334	fdiv	d0, d0, d1
0000000000403338	mov	x0, x21
000000000040333c	bl	__ZN7CDArrow15SetShaftSpacingEd
0000000000403340	ldr	w8, [x19, #0xe8]
0000000000403344	and	w1, w8, #0x1
0000000000403348	ldr	x8, [x21]
000000000040334c	ldr	x8, [x8, #0x4a8]
0000000000403350	mov	x0, x21
0000000000403354	blr	x8
0000000000403358	ldr	w8, [x19, #0xe8]
000000000040335c	ubfx	w1, w8, #1, #1
0000000000403360	ldr	x8, [x21]
0000000000403364	ldr	x8, [x8, #0x4a0]
0000000000403368	mov	x0, x21
000000000040336c	mov	w2, #0x0
0000000000403370	blr	x8
0000000000403374	ldr	w8, [x19, #0xe8]
0000000000403378	ubfx	w1, w8, #2, #1
000000000040337c	ldr	x8, [x21]
0000000000403380	ldr	x8, [x8, #0x4c0]
0000000000403384	mov	x0, x21
0000000000403388	blr	x8
000000000040338c	ldrsh	w8, [x19, #0x158]
0000000000403390	scvtf	d0, w8
0000000000403394	mov	x8, #0x4059000000000000
0000000000403398	fmov	d1, x8
000000000040339c	fdiv	d0, d0, d1
00000000004033a0	fabs	d0, d0
00000000004033a4	mov	x0, x21
00000000004033a8	bl	__ZN7CDArrow11SetHeadSizeEd
00000000004033ac	ldrsh	w8, [x19, #0x158]
00000000004033b0	tbnz	w8, #0x1f, 0x4033c0
00000000004033b4	ldrsh	w8, [x19, #0x15a]
00000000004033b8	cmp	w8, #0x1
00000000004033bc	b.lt	0x4033d4
00000000004033c0	ldr	x8, [x21]
00000000004033c4	ldr	x8, [x8, #0x498]
00000000004033c8	mov	x0, x21
00000000004033cc	blr	x8
00000000004033d0	ldrh	w8, [x19, #0x15a]
00000000004033d4	sxth	w8, w8
00000000004033d8	scvtf	d0, w8
00000000004033dc	fmov	d1, #10.00000000
00000000004033e0	fdiv	d0, d0, d1
00000000004033e4	mov	x0, x21
00000000004033e8	bl	__ZN7CDArrow11SetArcAngleEd
00000000004033ec	ldr	d0, [x21, #0x160]
00000000004033f0	fcmp	d0, #0.0
00000000004033f4	b.eq	0x403428
00000000004033f8	ldr	d1, [x21, #0x168]
00000000004033fc	fcmp	d1, #0.0
0000000000403400	b.eq	0x40341c
0000000000403404	ldr	w8, [x21, #0x150]
0000000000403408	cmp	w8, #0x1
000000000040340c	b.ne	0x403428
0000000000403410	ldr	w8, [x21, #0x154]
0000000000403414	cmp	w8, #0x1
0000000000403418	b.ne	0x403428
000000000040341c	fneg	d0, d0
0000000000403420	mov	x0, x21
0000000000403424	bl	__ZN7CDArrow11SetArcAngleEd
0000000000403428	ldr	d0, [x21, #0x168]
000000000040342c	fabs	d0, d0
0000000000403430	mov	x0, x21
0000000000403434	bl	__ZN7CDArrow17SetHeadCenterSizeEd
0000000000403438	ldr	w8, [x19, #0x13c]
000000000040343c	cmp	w8, #0x10
0000000000403440	b.eq	0x40346c
0000000000403444	cmp	w8, #0x20
0000000000403448	b.eq	0x40346c
000000000040344c	ldr	d0, [x21, #0x168]
0000000000403450	fabs	d0, d0
0000000000403454	fmov	d1, #7.00000000
0000000000403458	fmul	d0, d0, d1
000000000040345c	fmov	d1, #0.12500000
0000000000403460	fmul	d0, d0, d1
0000000000403464	mov	x0, x21
0000000000403468	bl	__ZN7CDArrow17SetHeadCenterSizeEd
000000000040346c	ldr	d0, [x21, #0x168]
0000000000403470	fabs	d0, d0
0000000000403474	fmov	d1, #0.25000000
0000000000403478	fmul	d0, d0, d1
000000000040347c	mov	x0, x21
0000000000403480	bl	__ZN7CDArrow12SetHeadWidthEd
0000000000403484	ldrb	w8, [x19, #0x178]
0000000000403488	cbz	w8, 0x403508
000000000040348c	ldrb	w8, [x19, #0x188]
0000000000403490	cbz	w8, 0x403508
0000000000403494	add	x8, x24, #0x13c
0000000000403498	ldr	w9, [x19, #0x184]
000000000040349c	scvtf	d0, w9
00000000004034a0	fmov	d1, #20.00000000
00000000004034a4	fmul	d0, d0, d1
00000000004034a8	mov	x9, #0x3ef0000000000000
00000000004034ac	dup.2d	v2, x9
00000000004034b0	fmov	d3, x9
00000000004034b4	fmul	d0, d0, d3
00000000004034b8	ldr	d4, [x8, #0x10]
00000000004034bc	sshll.2d	v4, v4, #0x0
00000000004034c0	scvtf.2d	v4, v4
00000000004034c4	fmov.2d	v5, #20.00000000
00000000004034c8	fmul.2d	v4, v4, v5
00000000004034cc	fmul.2d	v4, v4, v2
00000000004034d0	str	q4, [sp, #0x50]
00000000004034d4	str	d0, [sp, #0x60]
00000000004034d8	ldr	w9, [x19, #0x174]
00000000004034dc	scvtf	d0, w9
00000000004034e0	fmul	d0, d0, d1
00000000004034e4	fmul	d0, d0, d3
00000000004034e8	ldr	d1, [x8]
00000000004034ec	sshll.2d	v1, v1, #0x0
00000000004034f0	scvtf.2d	v1, v1
00000000004034f4	fmul.2d	v1, v1, v5
00000000004034f8	fmul.2d	v1, v1, v2
00000000004034fc	str	q1, [sp, #0x30]
0000000000403500	str	d0, [sp, #0x40]
0000000000403504	b	0x403558
0000000000403508	ldrb	w8, [x19, #0xf0]
000000000040350c	tbz	w8, #0x2, 0x403568
0000000000403510	ldp	d0, d1, [x19, #0x48]
0000000000403514	sshll.2d	v0, v0, #0x0
0000000000403518	scvtf.2d	v0, v0
000000000040351c	fmov.2d	v2, #20.00000000
0000000000403520	mov	x8, #0x3ef0000000000000
0000000000403524	dup.2d	v3, x8
0000000000403528	fmul.2d	v0, v0, v2
000000000040352c	fmul.2d	v0, v0, v3
0000000000403530	ext.16b	v0, v0, v0, #0x8
0000000000403534	str	q0, [sp, #0x50]
0000000000403538	str	xzr, [sp, #0x60]
000000000040353c	sshll.2d	v0, v1, #0x0
0000000000403540	scvtf.2d	v0, v0
0000000000403544	fmul.2d	v0, v0, v2
0000000000403548	fmul.2d	v0, v0, v3
000000000040354c	ext.16b	v0, v0, v0, #0x8
0000000000403550	str	q0, [sp, #0x30]
0000000000403554	str	xzr, [sp, #0x40]
0000000000403558	add	x1, sp, #0x50
000000000040355c	add	x2, sp, #0x30
0000000000403560	mov	x0, x21
0000000000403564	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
0000000000403568	ldp	d0, d1, [x21, #0x1a0]
000000000040356c	ldr	d2, [x21, #0x1b0]
0000000000403570	add	x8, x20, #0x230
0000000000403574	add	x9, x20, #0x200
0000000000403578	cmp	w22, #0x0
000000000040357c	mov	w10, #0x200
0000000000403580	mov	w11, #0x230
0000000000403584	csel	x24, x11, x10, ne
0000000000403588	csel	x25, x8, x9, ne
; ... (truncated 90 instructions)
```

### `CDXReader::IsMDLMimeType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9CDXReader13IsMDLMimeTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：286 行

```asm
00000000003f083c	stp	x20, x19, [sp, #-0x20]!
00000000003f0840	stp	x29, x30, [sp, #0x10]
00000000003f0844	add	x29, sp, #0x10
00000000003f0848	mov	x19, x0
00000000003f084c	mov	x8, #0x6863
00000000003f0850	movk	x8, #0x6d65, lsl #16
00000000003f0854	movk	x8, #0x6369, lsl #32
00000000003f0858	movk	x8, #0x6c61, lsl #48
00000000003f085c	ldrsb	w9, [x0, #0x17]
00000000003f0860	tbnz	w9, #0x1f, 0x3f08e8
00000000003f0864	and	w9, w9, #0xff
00000000003f0868	sub	w10, w9, #0x12
00000000003f086c	cmp	w10, #0xa
00000000003f0870	b.hi	0x3f0c78
00000000003f0874	adrp	x11, 426 ; 0x59a000
00000000003f0878	add	x11, x11, #0x60c
00000000003f087c	adr	x12, #20
00000000003f0880	ldrb	w13, [x11, x10]
00000000003f0884	add	x12, x12, x13, lsl #2
00000000003f0888	mov	x11, x19
00000000003f088c	br	x12
00000000003f0890	ldp	x10, x11, [x19]
00000000003f0894	eor	x10, x10, x8
00000000003f0898	mov	x12, #0x782f
00000000003f089c	movk	x12, #0x6d2d, lsl #16
00000000003f08a0	movk	x12, #0x6c64, lsl #32
00000000003f08a4	movk	x12, #0x732d, lsl #48
00000000003f08a8	eor	x11, x11, x12
00000000003f08ac	ldur	x12, [x19, #0xd]
00000000003f08b0	mov	x13, #0x2d6c
00000000003f08b4	movk	x13, #0x6473, lsl #16
00000000003f08b8	movk	x13, #0x6966, lsl #32
00000000003f08bc	movk	x13, #0x656c, lsl #48
00000000003f08c0	eor	x12, x12, x13
00000000003f08c4	orr	x10, x10, x11
00000000003f08c8	orr	x10, x10, x12
00000000003f08cc	cbz	x10, 0x3f0c8c
00000000003f08d0	mov	x11, x19
00000000003f08d4	cmp	w9, #0x12
00000000003f08d8	b.eq	0x3f0bec
00000000003f08dc	cmp	w9, #0x13
00000000003f08e0	b.eq	0x3f0ba0
00000000003f08e4	b	0x3f0c78
00000000003f08e8	ldr	x9, [x19, #0x8]
00000000003f08ec	cmp	x9, #0x1b
00000000003f08f0	b.eq	0x3f095c
00000000003f08f4	cmp	x9, #0x1c
00000000003f08f8	b.ne	0x3f09c0
00000000003f08fc	ldr	x10, [x19]
00000000003f0900	ldp	x11, x12, [x10]
00000000003f0904	eor	x11, x11, x8
00000000003f0908	mov	x13, #0x782f
00000000003f090c	movk	x13, #0x6d2d, lsl #16
00000000003f0910	movk	x13, #0x6c64, lsl #32
00000000003f0914	movk	x13, #0x6d2d, lsl #48
00000000003f0918	eor	x12, x12, x13
00000000003f091c	ldr	x13, [x10, #0x10]
00000000003f0920	mov	x14, #0x6c6f
00000000003f0924	movk	x14, #0x6966, lsl #16
00000000003f0928	movk	x14, #0x656c, lsl #32
00000000003f092c	movk	x14, #0x762d, lsl #48
00000000003f0930	eor	x13, x13, x14
00000000003f0934	ldr	w10, [x10, #0x18]
00000000003f0938	mov	w14, #0x3033
00000000003f093c	movk	w14, #0x3030, lsl #16
00000000003f0940	eor	x10, x10, x14
00000000003f0944	orr	x11, x11, x12
00000000003f0948	orr	x10, x13, x10
00000000003f094c	orr	x10, x11, x10
00000000003f0950	cbz	x10, 0x3f0c8c
00000000003f0954	cmp	x9, #0x1b
00000000003f0958	b.ne	0x3f09c0
00000000003f095c	ldr	x9, [x19]
00000000003f0960	ldp	x10, x11, [x9]
00000000003f0964	eor	x10, x10, x8
00000000003f0968	mov	x12, #0x782f
00000000003f096c	movk	x12, #0x6d2d, lsl #16
00000000003f0970	movk	x12, #0x6c64, lsl #32
00000000003f0974	movk	x12, #0x732d, lsl #48
00000000003f0978	eor	x11, x11, x12
00000000003f097c	ldr	x12, [x9, #0x10]
00000000003f0980	mov	x13, #0x6664
00000000003f0984	movk	x13, #0x6c69, lsl #16
00000000003f0988	movk	x13, #0x2d65, lsl #32
00000000003f098c	movk	x13, #0x3376, lsl #48
00000000003f0990	eor	x12, x12, x13
00000000003f0994	ldur	x9, [x9, #0x13]
00000000003f0998	mov	x13, #0x656c
00000000003f099c	movk	x13, #0x762d, lsl #16
00000000003f09a0	movk	x13, #0x3033, lsl #32
00000000003f09a4	movk	x13, #0x3030, lsl #48
00000000003f09a8	eor	x9, x9, x13
00000000003f09ac	orr	x10, x10, x11
00000000003f09b0	orr	x9, x12, x9
00000000003f09b4	orr	x9, x10, x9
00000000003f09b8	cbz	x9, 0x3f0c8c
00000000003f09bc	ldr	x9, [x19, #0x8]
00000000003f09c0	cmp	x9, #0x16
00000000003f09c4	b.ne	0x3f0a10
00000000003f09c8	ldr	x9, [x19]
00000000003f09cc	ldp	x10, x11, [x9]
00000000003f09d0	eor	x10, x10, x8
00000000003f09d4	mov	x12, #0x782f
00000000003f09d8	movk	x12, #0x6d2d, lsl #16
00000000003f09dc	movk	x12, #0x6c64, lsl #32
00000000003f09e0	movk	x12, #0x6d2d, lsl #48
00000000003f09e4	eor	x11, x11, x12
00000000003f09e8	ldur	x9, [x9, #0xe]
00000000003f09ec	mov	x12, #0x6d2d
00000000003f09f0	movk	x12, #0x6c6f, lsl #16
00000000003f09f4	movk	x12, #0x6966, lsl #32
00000000003f09f8	movk	x12, #0x656c, lsl #48
00000000003f09fc	eor	x9, x9, x12
00000000003f0a00	orr	x10, x10, x11
00000000003f0a04	orr	x9, x10, x9
00000000003f0a08	cbz	x9, 0x3f0c8c
00000000003f0a0c	ldr	x9, [x19, #0x8]
00000000003f0a10	cmp	x9, #0x15
00000000003f0a14	b.ne	0x3f0a60
00000000003f0a18	ldr	x9, [x19]
00000000003f0a1c	ldp	x10, x11, [x9]
00000000003f0a20	eor	x10, x10, x8
00000000003f0a24	mov	x12, #0x782f
00000000003f0a28	movk	x12, #0x6d2d, lsl #16
00000000003f0a2c	movk	x12, #0x6c64, lsl #32
00000000003f0a30	movk	x12, #0x732d, lsl #48
00000000003f0a34	eor	x11, x11, x12
00000000003f0a38	ldur	x9, [x9, #0xd]
00000000003f0a3c	mov	x12, #0x2d6c
00000000003f0a40	movk	x12, #0x6473, lsl #16
00000000003f0a44	movk	x12, #0x6966, lsl #32
00000000003f0a48	movk	x12, #0x656c, lsl #48
00000000003f0a4c	eor	x9, x9, x12
00000000003f0a50	orr	x10, x10, x11
00000000003f0a54	orr	x9, x10, x9
00000000003f0a58	cbz	x9, 0x3f0c8c
00000000003f0a5c	ldr	x9, [x19, #0x8]
00000000003f0a60	cmp	x9, #0x13
00000000003f0a64	b.ne	0x3f0ab0
00000000003f0a68	ldr	x9, [x19]
00000000003f0a6c	ldp	x10, x11, [x9]
00000000003f0a70	eor	x10, x10, x8
00000000003f0a74	mov	x12, #0x782f
00000000003f0a78	movk	x12, #0x6d2d, lsl #16
00000000003f0a7c	movk	x12, #0x6c64, lsl #32
00000000003f0a80	movk	x12, #0x692d, lsl #48
00000000003f0a84	eor	x11, x11, x12
00000000003f0a88	ldur	x9, [x9, #0xb]
00000000003f0a8c	mov	x12, #0x646d
00000000003f0a90	movk	x12, #0x2d6c, lsl #16
00000000003f0a94	movk	x12, #0x7369, lsl #32
00000000003f0a98	movk	x12, #0x7369, lsl #48
00000000003f0a9c	eor	x9, x9, x12
00000000003f0aa0	orr	x10, x10, x11
00000000003f0aa4	orr	x9, x10, x9
00000000003f0aa8	cbz	x9, 0x3f0c8c
00000000003f0aac	ldr	x9, [x19, #0x8]
00000000003f0ab0	cmp	x9, #0x12
00000000003f0ab4	b.ne	0x3f0c78
00000000003f0ab8	ldr	x11, [x19]
00000000003f0abc	b	0x3f0bec
00000000003f0ac0	ldp	x11, x12, [x19]
00000000003f0ac4	eor	x11, x11, x8
00000000003f0ac8	mov	x13, #0x782f
00000000003f0acc	movk	x13, #0x6d2d, lsl #16
00000000003f0ad0	movk	x13, #0x6c64, lsl #32
00000000003f0ad4	movk	x13, #0x732d, lsl #48
00000000003f0ad8	eor	x12, x12, x13
00000000003f0adc	ldr	x13, [x19, #0x10]
00000000003f0ae0	mov	x14, #0x6664
00000000003f0ae4	movk	x14, #0x6c69, lsl #16
00000000003f0ae8	movk	x14, #0x2d65, lsl #32
00000000003f0aec	movk	x14, #0x3376, lsl #48
00000000003f0af0	eor	x13, x13, x14
00000000003f0af4	ldur	x14, [x19, #0x13]
00000000003f0af8	mov	x15, #0x656c
00000000003f0afc	movk	x15, #0x762d, lsl #16
00000000003f0b00	movk	x15, #0x3033, lsl #32
00000000003f0b04	movk	x15, #0x3030, lsl #48
00000000003f0b08	eor	x14, x14, x15
00000000003f0b0c	orr	x11, x11, x12
00000000003f0b10	orr	x12, x13, x14
00000000003f0b14	orr	x11, x11, x12
00000000003f0b18	cbz	x11, 0x3f0c8c
00000000003f0b1c	cmp	w10, #0x4
00000000003f0b20	b.hi	0x3f0c78
00000000003f0b24	adrp	x11, 426 ; 0x59a000
00000000003f0b28	add	x11, x11, #0x617
00000000003f0b2c	adr	x12, #-668
00000000003f0b30	ldrb	w13, [x11, x10]
00000000003f0b34	add	x12, x12, x13, lsl #2
00000000003f0b38	mov	x11, x19
00000000003f0b3c	br	x12
00000000003f0b40	ldp	x10, x11, [x19]
00000000003f0b44	eor	x10, x10, x8
00000000003f0b48	mov	x12, #0x782f
00000000003f0b4c	movk	x12, #0x6d2d, lsl #16
00000000003f0b50	movk	x12, #0x6c64, lsl #32
00000000003f0b54	movk	x12, #0x6d2d, lsl #48
00000000003f0b58	eor	x11, x11, x12
00000000003f0b5c	ldur	x12, [x19, #0xe]
00000000003f0b60	mov	x13, #0x6d2d
00000000003f0b64	movk	x13, #0x6c6f, lsl #16
00000000003f0b68	movk	x13, #0x6966, lsl #32
00000000003f0b6c	movk	x13, #0x656c, lsl #48
00000000003f0b70	eor	x12, x12, x13
00000000003f0b74	orr	x10, x10, x11
00000000003f0b78	orr	x10, x10, x12
00000000003f0b7c	cbz	x10, 0x3f0c8c
00000000003f0b80	mov	x11, x19
00000000003f0b84	cmp	w9, #0x12
00000000003f0b88	b.eq	0x3f0bec
00000000003f0b8c	cmp	w9, #0x13
00000000003f0b90	b.eq	0x3f0ba0
00000000003f0b94	cmp	w9, #0x15
00000000003f0b98	b.eq	0x3f0890
00000000003f0b9c	b	0x3f0c78
00000000003f0ba0	ldp	x10, x11, [x19]
00000000003f0ba4	eor	x10, x10, x8
00000000003f0ba8	mov	x12, #0x782f
00000000003f0bac	movk	x12, #0x6d2d, lsl #16
00000000003f0bb0	movk	x12, #0x6c64, lsl #32
00000000003f0bb4	movk	x12, #0x692d, lsl #48
00000000003f0bb8	eor	x11, x11, x12
00000000003f0bbc	ldur	x12, [x19, #0xb]
00000000003f0bc0	mov	x13, #0x646d
00000000003f0bc4	movk	x13, #0x2d6c, lsl #16
00000000003f0bc8	movk	x13, #0x7369, lsl #32
00000000003f0bcc	movk	x13, #0x7369, lsl #48
00000000003f0bd0	eor	x12, x12, x13
00000000003f0bd4	orr	x10, x10, x11
00000000003f0bd8	orr	x10, x10, x12
00000000003f0bdc	cbz	x10, 0x3f0c8c
00000000003f0be0	mov	x11, x19
00000000003f0be4	cmp	w9, #0x12
00000000003f0be8	b.ne	0x3f0c78
00000000003f0bec	ldp	x9, x10, [x11]
00000000003f0bf0	eor	x8, x9, x8
00000000003f0bf4	mov	x9, #0x782f
00000000003f0bf8	movk	x9, #0x6d2d, lsl #16
00000000003f0bfc	movk	x9, #0x6c64, lsl #32
00000000003f0c00	movk	x9, #0x742d, lsl #48
00000000003f0c04	eor	x9, x10, x9
00000000003f0c08	ldrh	w10, [x11, #0x10]
00000000003f0c0c	mov	w11, #0x6667
00000000003f0c10	eor	x10, x10, x11
00000000003f0c14	orr	x8, x8, x9
00000000003f0c18	orr	x8, x8, x10
00000000003f0c1c	cbnz	x8, 0x3f0c78
00000000003f0c20	b	0x3f0c8c
; ... (truncated 36 instructions)
```

### `CDXReader::BuildCDGroup(CDXGroup const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader12BuildCDGroupEPK8CDXGroupP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：225 行

```asm
00000000003fd768	sub	sp, sp, #0x90
00000000003fd76c	stp	x28, x27, [sp, #0x30]
00000000003fd770	stp	x26, x25, [sp, #0x40]
00000000003fd774	stp	x24, x23, [sp, #0x50]
00000000003fd778	stp	x22, x21, [sp, #0x60]
00000000003fd77c	stp	x20, x19, [sp, #0x70]
00000000003fd780	stp	x29, x30, [sp, #0x80]
00000000003fd784	add	x29, sp, #0x80
00000000003fd788	mov	x20, x3
00000000003fd78c	mov	x21, x2
00000000003fd790	mov	x23, x1
00000000003fd794	mov	x19, x0
00000000003fd798	mov	x0, x1
00000000003fd79c	mov	w1, #0x8004
00000000003fd7a0	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003fd7a4	stp	x0, x1, [sp, #0x8]
00000000003fd7a8	add	x0, sp, #0x8
00000000003fd7ac	bl	0x574c48 ; symbol stub for: __ZNK15CDXObjectsRange4sizeEv
00000000003fd7b0	cmp	w0, #0x1
00000000003fd7b4	b.lt	0x3fd7d4
00000000003fd7b8	mov	x0, x19
00000000003fd7bc	mov	x1, x23
00000000003fd7c0	mov	x2, x21
00000000003fd7c4	mov	x3, x20
00000000003fd7c8	bl	__ZN9CDXReader15BuildCDMoleculeEPK18CDXGroupOrFragmentP4Pageb
00000000003fd7cc	mov	x22, x0
00000000003fd7d0	b	0x3fd7d8
00000000003fd7d4	mov	x22, #0x0
00000000003fd7d8	mov	x0, x23
00000000003fd7dc	mov	w1, #0x8005
00000000003fd7e0	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000003fd7e4	cmp	x0, x1
00000000003fd7e8	b.eq	0x3fd864
00000000003fd7ec	mov	x27, x0
00000000003fd7f0	mov	x24, x1
00000000003fd7f4	adrp	x25, 637 ; 0x67a000
00000000003fd7f8	ldr	x25, [x25, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000003fd7fc	adrp	x26, 637 ; 0x67a000
00000000003fd800	ldr	x26, [x26, #0x890] ; literal pool symbol address: __ZTI7CDXBond
00000000003fd804	ldr	x0, [x27, #0x28]
00000000003fd808	cbz	x0, 0x3fd82c
00000000003fd80c	mov	x1, x25
00000000003fd810	mov	x2, x26
00000000003fd814	mov	x3, #0x0
00000000003fd818	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003fd81c	cbz	x0, 0x3fd82c
00000000003fd820	ldr	w8, [x0, #0x148]
00000000003fd824	cmp	w8, #0x13
00000000003fd828	b.eq	0x3fdad4
00000000003fd82c	ldr	x9, [x27, #0x8]
00000000003fd830	cbz	x9, 0x3fd844
00000000003fd834	mov	x8, x9
00000000003fd838	ldr	x9, [x9]
00000000003fd83c	cbnz	x9, 0x3fd834
00000000003fd840	b	0x3fd858
00000000003fd844	ldr	x8, [x27, #0x10]
00000000003fd848	ldr	x9, [x8]
00000000003fd84c	cmp	x9, x27
00000000003fd850	mov	x27, x8
00000000003fd854	b.ne	0x3fd844
00000000003fd858	mov	x27, x8
00000000003fd85c	cmp	x8, x24
00000000003fd860	b.ne	0x3fd804
00000000003fd864	ldr	w1, [x23, #0x8]
00000000003fd868	mov	x0, x21
00000000003fd86c	bl	__ZN4Page11MakeCDGroupEi
00000000003fd870	mov	x24, x0
00000000003fd874	ldp	x9, x8, [x19, #0x1a0]
00000000003fd878	cmp	x9, x8
00000000003fd87c	b.eq	0x3fd888
00000000003fd880	ldur	x1, [x8, #-0x8]
00000000003fd884	b	0x3fd88c
00000000003fd888	mov	x1, #0x0
00000000003fd88c	ldr	x8, [x24]
00000000003fd890	ldr	x8, [x8, #0x1a0]
00000000003fd894	mov	x0, x24
00000000003fd898	blr	x8
00000000003fd89c	cbz	x22, 0x3fd8b4
00000000003fd8a0	ldr	x8, [x22]
00000000003fd8a4	ldr	x8, [x8, #0x1a0]
00000000003fd8a8	mov	x0, x22
00000000003fd8ac	mov	x1, x24
00000000003fd8b0	blr	x8
00000000003fd8b4	ldrb	w8, [x23, #0xf0]
00000000003fd8b8	tbz	w8, #0x3, 0x3fd8f8
00000000003fd8bc	ldrh	w8, [x23, #0x58]
00000000003fd8c0	str	w8, [sp, #0x18]
00000000003fd8c4	mov	w8, #0x1
00000000003fd8c8	strb	w8, [x19, #0x32d]
00000000003fd8cc	ldr	x25, [x24, #0xe0]
00000000003fd8d0	add	x0, x19, #0x188
00000000003fd8d4	add	x8, sp, #0x18
00000000003fd8d8	str	x8, [sp, #0x28]
00000000003fd8dc	adrp	x2, 637 ; 0x67a000
00000000003fd8e0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fd8e4	add	x1, sp, #0x18
00000000003fd8e8	add	x3, sp, #0x28
00000000003fd8ec	add	x4, sp, #0x20
00000000003fd8f0	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000003fd8f4	str	x25, [x0, #0x28]
00000000003fd8f8	ldrb	w1, [x23, #0x154]
00000000003fd8fc	mov	x0, x24
00000000003fd900	bl	__ZN16CDGroupLikeThing11SetIntegralEb
00000000003fd904	ldp	x10, x8, [x19, #0x1a8]
00000000003fd908	cmp	x10, x8
00000000003fd90c	b.hs	0x3fd91c
00000000003fd910	str	x24, [x10], #0x8
00000000003fd914	str	x10, [x19, #0x1a8]
00000000003fd918	b	0x3fd9ac
00000000003fd91c	add	x25, x19, #0x1a0
00000000003fd920	ldr	x9, [x25]
00000000003fd924	sub	x10, x10, x9
00000000003fd928	asr	x26, x10, #3
00000000003fd92c	add	x10, x26, #0x1
00000000003fd930	lsr	x11, x10, #61
00000000003fd934	cbnz	x11, 0x3fdae4
00000000003fd938	mov	x11, #0x7ffffffffffffff8
00000000003fd93c	sub	x8, x8, x9
00000000003fd940	asr	x9, x8, #2
00000000003fd944	cmp	x9, x10
00000000003fd948	csel	x9, x9, x10, hi
00000000003fd94c	cmp	x8, x11
00000000003fd950	mov	x8, #0x1fffffffffffffff
00000000003fd954	csel	x1, x9, x8, lo
00000000003fd958	cbz	x1, 0x3fd968
00000000003fd95c	add	x0, x19, #0x1b0
00000000003fd960	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP16CDGroupLikeThingEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003fd964	b	0x3fd96c
00000000003fd968	mov	x0, #0x0
00000000003fd96c	add	x9, x0, x26, lsl #3
00000000003fd970	add	x8, x0, x1, lsl #3
00000000003fd974	mov	x10, x9
00000000003fd978	str	x24, [x10], #0x8
00000000003fd97c	ldp	x11, x0, [x19, #0x1a0]
00000000003fd980	cmp	x0, x11
00000000003fd984	b.eq	0x3fd99c
00000000003fd988	ldr	x12, [x0, #-0x8]!
00000000003fd98c	str	x12, [x9, #-0x8]!
00000000003fd990	cmp	x0, x11
00000000003fd994	b.ne	0x3fd988
00000000003fd998	ldr	x0, [x25]
00000000003fd99c	stp	x9, x10, [x19, #0x1a0]
00000000003fd9a0	str	x8, [x19, #0x1b0]
00000000003fd9a4	cbz	x0, 0x3fd9ac
00000000003fd9a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003fd9ac	add	x0, x19, #0x68
00000000003fd9b0	ldr	w8, [x23, #0x8]
00000000003fd9b4	str	w8, [sp, #0x18]
00000000003fd9b8	add	x8, sp, #0x18
00000000003fd9bc	str	x8, [sp, #0x28]
00000000003fd9c0	adrp	x2, 637 ; 0x67a000
00000000003fd9c4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003fd9c8	add	x1, sp, #0x18
00000000003fd9cc	add	x3, sp, #0x28
00000000003fd9d0	add	x4, sp, #0x20
00000000003fd9d4	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDGroupLikeThingEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000003fd9d8	str	x24, [x0, #0x28]
00000000003fd9dc	cbnz	x22, 0x3fd9f8
00000000003fd9e0	mov	x0, x19
00000000003fd9e4	mov	x1, x23
00000000003fd9e8	mov	x2, x24
00000000003fd9ec	mov	x3, x21
00000000003fd9f0	mov	x4, x20
00000000003fd9f4	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
00000000003fd9f8	mov	x0, x23
00000000003fd9fc	bl	0x575278 ; symbol stub for: __ZNK9CDXObject16ContainedObjectsEv
00000000003fda00	cmp	x0, x1
00000000003fda04	b.eq	0x3fda9c
00000000003fda08	mov	x25, x0
00000000003fda0c	mov	x23, x1
00000000003fda10	mov	w26, #-0x8004
00000000003fda14	mov	w27, #0x8021
00000000003fda18	cbz	x22, 0x3fda30
00000000003fda1c	ldrh	w8, [x25, #0x20]
00000000003fda20	add	w9, w8, w26
00000000003fda24	cmp	w9, #0x5
00000000003fda28	ccmp	w8, w27, #0x4, hs
00000000003fda2c	b.eq	0x3fda64
00000000003fda30	ldr	x1, [x25, #0x28]
00000000003fda34	mov	x0, x19
00000000003fda38	mov	x2, x21
00000000003fda3c	mov	x3, x20
00000000003fda40	mov	w4, #0x0
00000000003fda44	bl	__ZN9CDXReader13BuildCDObjectEPK9CDXObjectP4Pagebb
00000000003fda48	cbz	x0, 0x3fda64
00000000003fda4c	ldr	x8, [x0, #0x30]
00000000003fda50	cbnz	x8, 0x3fda64
00000000003fda54	ldr	x8, [x0]
00000000003fda58	ldr	x8, [x8, #0x1a0]
00000000003fda5c	mov	x1, x24
00000000003fda60	blr	x8
00000000003fda64	ldr	x9, [x25, #0x8]
00000000003fda68	cbz	x9, 0x3fda7c
00000000003fda6c	mov	x8, x9
00000000003fda70	ldr	x9, [x9]
00000000003fda74	cbnz	x9, 0x3fda6c
00000000003fda78	b	0x3fda90
00000000003fda7c	ldr	x8, [x25, #0x10]
00000000003fda80	ldr	x9, [x8]
00000000003fda84	cmp	x9, x25
00000000003fda88	mov	x25, x8
00000000003fda8c	b.ne	0x3fda7c
00000000003fda90	mov	x25, x8
00000000003fda94	cmp	x8, x23
00000000003fda98	b.ne	0x3fda18
00000000003fda9c	ldp	x9, x8, [x19, #0x1a0]
00000000003fdaa0	cmp	x9, x8
00000000003fdaa4	b.eq	0x3fdab0
00000000003fdaa8	sub	x8, x8, #0x8
00000000003fdaac	str	x8, [x19, #0x1a8]
00000000003fdab0	mov	x0, x24
00000000003fdab4	ldp	x29, x30, [sp, #0x80]
00000000003fdab8	ldp	x20, x19, [sp, #0x70]
00000000003fdabc	ldp	x22, x21, [sp, #0x60]
00000000003fdac0	ldp	x24, x23, [sp, #0x50]
00000000003fdac4	ldp	x26, x25, [sp, #0x40]
00000000003fdac8	ldp	x28, x27, [sp, #0x30]
00000000003fdacc	add	sp, sp, #0x90
00000000003fdad0	ret
00000000003fdad4	ldr	w1, [x23, #0x8]
00000000003fdad8	mov	x0, x21
00000000003fdadc	bl	__ZN4Page28MakeCDHydrogenBondedFragmentEi
00000000003fdae0	b	0x3fd870
00000000003fdae4	mov	x0, x25
00000000003fdae8	bl	__ZNKSt3__16vectorIP16CDGroupLikeThingNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `CDXReader::BuildCDBracket(CDXGraphic const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader14BuildCDBracketEPK10CDXGraphicP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：223 行

```asm
0000000000402e28	sub	sp, sp, #0xf0
0000000000402e2c	stp	d11, d10, [sp, #0x80]
0000000000402e30	stp	d9, d8, [sp, #0x90]
0000000000402e34	stp	x26, x25, [sp, #0xa0]
0000000000402e38	stp	x24, x23, [sp, #0xb0]
0000000000402e3c	stp	x22, x21, [sp, #0xc0]
0000000000402e40	stp	x20, x19, [sp, #0xd0]
0000000000402e44	stp	x29, x30, [sp, #0xe0]
0000000000402e48	add	x29, sp, #0xe0
0000000000402e4c	ldr	w8, [x1, #0x138]
0000000000402e50	cmp	w8, #0x6
0000000000402e54	b.ne	0x402ed0
0000000000402e58	mov	x23, x3
0000000000402e5c	mov	x24, x2
0000000000402e60	mov	x19, x1
0000000000402e64	mov	x20, x0
0000000000402e68	ldr	w8, [x1, #0x140]
0000000000402e6c	mov	w9, #0x3
0000000000402e70	cmp	w8, #0x5
0000000000402e74	csel	w25, w9, w8, hi
0000000000402e78	mov	w8, #0x5
0000000000402e7c	cmp	w25, #0x0
0000000000402e80	csel	w8, w8, w25, eq
0000000000402e84	mov	w10, #0x4
0000000000402e88	cmp	w25, #0x2
0000000000402e8c	csel	w8, w8, w10, ne
0000000000402e90	cmp	w25, #0x1
0000000000402e94	csel	w22, w9, w8, eq
0000000000402e98	ldr	w2, [x1, #0x8]
0000000000402e9c	mov	x0, x24
0000000000402ea0	mov	x1, x22
0000000000402ea4	bl	__ZN4Page13MakeCDBracketE14CDXBracketTypei
0000000000402ea8	mov	x21, x0
0000000000402eac	cbz	x0, 0x40317c
0000000000402eb0	cmp	w25, #0x2
0000000000402eb4	b.hi	0x402ed8
0000000000402eb8	ldr	w2, [x19, #0x8]
0000000000402ebc	mov	x0, x24
0000000000402ec0	mov	x1, x22
0000000000402ec4	bl	__ZN4Page13MakeCDBracketE14CDXBracketTypei
0000000000402ec8	mov	x22, x0
0000000000402ecc	b	0x402edc
0000000000402ed0	mov	x21, #0x0
0000000000402ed4	b	0x40317c
0000000000402ed8	mov	x22, #0x0
0000000000402edc	stp	xzr, xzr, [sp, #0x60]
0000000000402ee0	str	xzr, [sp, #0x70]
0000000000402ee4	stp	xzr, xzr, [sp, #0x40]
0000000000402ee8	str	xzr, [sp, #0x50]
0000000000402eec	ldrb	w8, [x19, #0x178]
0000000000402ef0	cbz	w8, 0x402f50
0000000000402ef4	ldrb	w8, [x19, #0x188]
0000000000402ef8	cbz	w8, 0x402f50
0000000000402efc	add	x1, x19, #0x17c
0000000000402f00	add	x8, sp, #0x20
0000000000402f04	mov	x0, x20
0000000000402f08	mov	x2, x23
0000000000402f0c	mov	w3, #0x0
0000000000402f10	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000402f14	ldr	q0, [sp, #0x20]
0000000000402f18	str	q0, [sp, #0x60]
0000000000402f1c	ldr	d0, [sp, #0x30]
0000000000402f20	str	d0, [sp, #0x70]
0000000000402f24	add	x1, x19, #0x16c
0000000000402f28	add	x8, sp, #0x20
0000000000402f2c	mov	x0, x20
0000000000402f30	mov	x2, x23
0000000000402f34	mov	w3, #0x0
0000000000402f38	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
0000000000402f3c	ldr	q0, [sp, #0x20]
0000000000402f40	str	q0, [sp, #0x40]
0000000000402f44	ldr	d0, [sp, #0x30]
0000000000402f48	str	d0, [sp, #0x50]
0000000000402f4c	b	0x402f8c
0000000000402f50	ldrb	w8, [x19, #0xf0]
0000000000402f54	tbz	w8, #0x2, 0x402f8c
0000000000402f58	add	x1, x19, #0x48
0000000000402f5c	add	x8, sp, #0x20
0000000000402f60	mov	x0, x20
0000000000402f64	mov	x2, x23
0000000000402f68	mov	w3, #0x0
0000000000402f6c	bl	__ZNK9CDXReader19ConvertToPageCoordsERK12CDXRectanglebb
0000000000402f70	ldp	q0, q1, [sp, #0x20]
0000000000402f74	ext.16b	v0, v0, v0, #0x8
0000000000402f78	str	q0, [sp, #0x60]
0000000000402f7c	str	xzr, [sp, #0x70]
0000000000402f80	ext.16b	v0, v1, v1, #0x8
0000000000402f84	str	q0, [sp, #0x40]
0000000000402f88	str	xzr, [sp, #0x50]
0000000000402f8c	add	x1, sp, #0x60
0000000000402f90	add	x2, sp, #0x40
0000000000402f94	mov	x0, x21
0000000000402f98	bl	__ZN9CDBracket14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
0000000000402f9c	ldp	x9, x8, [x20, #0x1a0]
0000000000402fa0	cmp	x9, x8
0000000000402fa4	b.eq	0x402fb0
0000000000402fa8	ldur	x1, [x8, #-0x8]
0000000000402fac	b	0x402fb4
0000000000402fb0	mov	x1, #0x0
0000000000402fb4	ldr	x8, [x21]
0000000000402fb8	ldr	x8, [x8, #0x1a0]
0000000000402fbc	mov	x0, x21
0000000000402fc0	blr	x8
0000000000402fc4	ldr	w1, [x19, #0x164]
0000000000402fc8	mov	w26, #0x1
0000000000402fcc	mov	x0, x21
0000000000402fd0	mov	w2, #0x1
0000000000402fd4	bl	__ZN9CDBracket23SetPolymerRepeatPatternE23CDXPolymerRepeatPatternb
0000000000402fd8	ldr	w1, [x19, #0x168]
0000000000402fdc	mov	x0, x21
0000000000402fe0	mov	w2, #0x1
0000000000402fe4	bl	__ZN9CDBracket18SetPolymerFlipTypeE18CDXPolymerFlipTypeb
0000000000402fe8	mov	x0, x20
0000000000402fec	mov	x1, x19
0000000000402ff0	mov	x2, x21
0000000000402ff4	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
0000000000402ff8	mov	x0, x20
0000000000402ffc	mov	x1, x19
0000000000403000	mov	x2, x21
0000000000403004	mov	x3, x24
0000000000403008	mov	x4, x23
000000000040300c	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
0000000000403010	ldr	x2, [x20, #0x8]
0000000000403014	ldr	x8, [x21]
0000000000403018	ldr	x8, [x8, #0x198]
000000000040301c	mov	x0, x21
0000000000403020	mov	x1, x19
0000000000403024	blr	x8
0000000000403028	ldrb	w8, [x19, #0xf0]
000000000040302c	tbz	w8, #0x3, 0x403068
0000000000403030	ldrh	w8, [x19, #0x58]
0000000000403034	str	w8, [sp, #0x8]
0000000000403038	strb	w26, [x20, #0x32d]
000000000040303c	ldr	x23, [x21, #0xe0]
0000000000403040	add	x0, x20, #0x188
0000000000403044	add	x8, sp, #0x8
0000000000403048	str	x8, [sp, #0x20]
000000000040304c	adrp	x2, 631 ; 0x67a000
0000000000403050	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000403054	add	x1, sp, #0x8
0000000000403058	add	x3, sp, #0x20
000000000040305c	sub	x4, x29, #0x68
0000000000403060	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000403064	str	x23, [x0, #0x28]
0000000000403068	cbz	x22, 0x40317c
000000000040306c	ldp	d3, d1, [sp, #0x60]
0000000000403070	ldp	d4, d2, [sp, #0x40]
0000000000403074	fcmp	d3, d4
0000000000403078	fcsel	d0, d4, d3, gt
000000000040307c	fcsel	d8, d3, d4, gt
0000000000403080	fcmp	d1, d2
0000000000403084	fcsel	d10, d2, d1, gt
0000000000403088	fcsel	d9, d1, d2, gt
000000000040308c	cbnz	w25, 0x4030a8
0000000000403090	fabd	d1, d1, d2
0000000000403094	adrp	x8, 407 ; 0x59a000
0000000000403098	ldr	d2, [x8, #0x920]
000000000040309c	fmul	d1, d1, d2
00000000004030a0	fadd	d0, d0, d1
00000000004030a4	fsub	d8, d8, d1
00000000004030a8	stp	d0, d9, [sp, #0x20]
00000000004030ac	str	xzr, [sp, #0x30]
00000000004030b0	stp	d0, d10, [sp, #0x8]
00000000004030b4	str	xzr, [sp, #0x18]
00000000004030b8	add	x1, sp, #0x20
00000000004030bc	add	x2, sp, #0x8
00000000004030c0	mov	x0, x22
00000000004030c4	bl	__ZN9CDBracket14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
00000000004030c8	stp	d8, d10, [sp, #0x20]
00000000004030cc	str	xzr, [sp, #0x30]
00000000004030d0	stp	d8, d9, [sp, #0x8]
00000000004030d4	str	xzr, [sp, #0x18]
00000000004030d8	add	x1, sp, #0x20
00000000004030dc	add	x2, sp, #0x8
00000000004030e0	mov	x0, x21
00000000004030e4	bl	__ZN9CDBracket14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
00000000004030e8	ldp	x9, x8, [x20, #0x1a0]
00000000004030ec	cmp	x9, x8
00000000004030f0	b.eq	0x4030fc
00000000004030f4	ldur	x1, [x8, #-0x8]
00000000004030f8	b	0x403100
00000000004030fc	mov	x1, #0x0
0000000000403100	ldr	x8, [x22]
0000000000403104	ldr	x8, [x8, #0x1a0]
0000000000403108	mov	x0, x22
000000000040310c	blr	x8
0000000000403110	ldr	x2, [x20, #0x8]
0000000000403114	ldr	x8, [x22]
0000000000403118	ldr	x8, [x8, #0x198]
000000000040311c	mov	x0, x22
0000000000403120	mov	x1, x19
0000000000403124	blr	x8
0000000000403128	ldrb	w8, [x19, #0xf0]
000000000040312c	tbz	w8, #0x3, 0x40316c
0000000000403130	ldrh	w8, [x19, #0x58]
0000000000403134	str	w8, [sp, #0x8]
0000000000403138	mov	w8, #0x1
000000000040313c	strb	w8, [x20, #0x32d]
0000000000403140	ldr	x23, [x22, #0xe0]
0000000000403144	add	x0, x20, #0x188
0000000000403148	add	x8, sp, #0x8
000000000040314c	str	x8, [sp, #0x20]
0000000000403150	adrp	x2, 631 ; 0x67a000
0000000000403154	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000403158	add	x1, sp, #0x8
000000000040315c	add	x3, sp, #0x20
0000000000403160	sub	x4, x29, #0x68
0000000000403164	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000403168	str	x23, [x0, #0x28]
000000000040316c	mov	x0, x20
0000000000403170	mov	x1, x19
0000000000403174	mov	x2, x22
0000000000403178	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
000000000040317c	mov	x0, x21
0000000000403180	ldp	x29, x30, [sp, #0xe0]
0000000000403184	ldp	x20, x19, [sp, #0xd0]
0000000000403188	ldp	x22, x21, [sp, #0xc0]
000000000040318c	ldp	x24, x23, [sp, #0xb0]
0000000000403190	ldp	x26, x25, [sp, #0xa0]
0000000000403194	ldp	d9, d8, [sp, #0x90]
0000000000403198	ldp	d11, d10, [sp, #0x80]
000000000040319c	add	sp, sp, #0xf0
00000000004031a0	ret
```

### `CDXReader::BuildCDSpectrum(CDXSpectrum const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader15BuildCDSpectrumEPK11CDXSpectrumP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：199 行

```asm
0000000000408920	sub	sp, sp, #0x90
0000000000408924	stp	x28, x27, [sp, #0x30]
0000000000408928	stp	x26, x25, [sp, #0x40]
000000000040892c	stp	x24, x23, [sp, #0x50]
0000000000408930	stp	x22, x21, [sp, #0x60]
0000000000408934	stp	x20, x19, [sp, #0x70]
0000000000408938	stp	x29, x30, [sp, #0x80]
000000000040893c	add	x29, sp, #0x80
0000000000408940	mov	x22, x3
0000000000408944	mov	x23, x2
0000000000408948	mov	x19, x1
000000000040894c	mov	x21, x0
0000000000408950	ldr	w1, [x1, #0x8]
0000000000408954	mov	x0, x2
0000000000408958	bl	__ZN4Page14MakeCDSpectrumEi
000000000040895c	mov	x20, x0
0000000000408960	ldr	w8, [x19, #0x150]
0000000000408964	sub	w8, w8, #0x2
0000000000408968	cmp	w8, #0x5
000000000040896c	b.hi	0x4089e8
0000000000408970	adrp	x9, 402 ; 0x59a000
0000000000408974	add	x9, x9, #0x6ca
0000000000408978	adr	x10, #16
000000000040897c	ldrb	w11, [x9, x8]
0000000000408980	add	x10, x10, x11, lsl #2
0000000000408984	br	x10
0000000000408988	mov	w0, #0x78
000000000040898c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000408990	mov	x24, x0
0000000000408994	str	wzr, [x0, #0x8]
0000000000408998	movi.2d	v0, #0000000000000000
000000000040899c	stp	q0, q0, [x0, #0x10]
00000000004089a0	stp	q0, q0, [x0, #0x30]
00000000004089a4	stp	q0, q0, [x0, #0x50]
00000000004089a8	str	xzr, [x0, #0x70]
00000000004089ac	adrp	x8, 636 ; 0x684000
00000000004089b0	add	x8, x8, #0xd98
00000000004089b4	b	0x408a74
00000000004089b8	mov	w0, #0x78
00000000004089bc	bl	0x5759bc ; symbol stub for: __Znwm
00000000004089c0	mov	x24, x0
00000000004089c4	str	wzr, [x0, #0x8]
00000000004089c8	movi.2d	v0, #0000000000000000
00000000004089cc	stp	q0, q0, [x0, #0x10]
00000000004089d0	stp	q0, q0, [x0, #0x30]
00000000004089d4	stp	q0, q0, [x0, #0x50]
00000000004089d8	str	xzr, [x0, #0x70]
00000000004089dc	adrp	x8, 668 ; 0x6a4000
00000000004089e0	add	x8, x8, #0x48
00000000004089e4	b	0x408a74
00000000004089e8	mov	w0, #0x78
00000000004089ec	bl	0x5759bc ; symbol stub for: __Znwm
00000000004089f0	mov	x24, x0
00000000004089f4	str	wzr, [x0, #0x8]
00000000004089f8	movi.2d	v0, #0000000000000000
00000000004089fc	stp	q0, q0, [x0, #0x10]
0000000000408a00	stp	q0, q0, [x0, #0x30]
0000000000408a04	stp	q0, q0, [x0, #0x50]
0000000000408a08	str	xzr, [x0, #0x70]
0000000000408a0c	adrp	x8, 634 ; 0x682000
0000000000408a10	add	x8, x8, #0xa58
0000000000408a14	b	0x408a74
0000000000408a18	mov	w0, #0x78
0000000000408a1c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000408a20	mov	x24, x0
0000000000408a24	str	wzr, [x0, #0x8]
0000000000408a28	movi.2d	v0, #0000000000000000
0000000000408a2c	stp	q0, q0, [x0, #0x10]
0000000000408a30	stp	q0, q0, [x0, #0x30]
0000000000408a34	stp	q0, q0, [x0, #0x50]
0000000000408a38	str	xzr, [x0, #0x70]
0000000000408a3c	adrp	x8, 634 ; 0x682000
0000000000408a40	add	x8, x8, #0x9b8
0000000000408a44	b	0x408a74
0000000000408a48	mov	w0, #0x78
0000000000408a4c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000408a50	mov	x24, x0
0000000000408a54	str	wzr, [x0, #0x8]
0000000000408a58	movi.2d	v0, #0000000000000000
0000000000408a5c	stp	q0, q0, [x0, #0x10]
0000000000408a60	stp	q0, q0, [x0, #0x30]
0000000000408a64	stp	q0, q0, [x0, #0x50]
0000000000408a68	str	xzr, [x0, #0x70]
0000000000408a6c	adrp	x8, 634 ; 0x682000
0000000000408a70	add	x8, x8, #0x918
0000000000408a74	add	x8, x8, #0x10
0000000000408a78	str	x8, [x0]
0000000000408a7c	ldp	x9, x8, [x21, #0x1a0]
0000000000408a80	cmp	x9, x8
0000000000408a84	b.eq	0x408a90
0000000000408a88	ldur	x1, [x8, #-0x8]
0000000000408a8c	b	0x408a94
0000000000408a90	mov	x1, #0x0
0000000000408a94	ldr	x8, [x20]
0000000000408a98	ldr	x8, [x8, #0x1a0]
0000000000408a9c	mov	x0, x20
0000000000408aa0	blr	x8
0000000000408aa4	add	x8, x19, #0x138
0000000000408aa8	ldr	q0, [x8]
0000000000408aac	str	q0, [x24, #0x10]
0000000000408ab0	ldr	d0, [x19, #0x148]
0000000000408ab4	rev64.2s	v0, v0
0000000000408ab8	str	d0, [x24, #0x58]
0000000000408abc	ldrb	w8, [x19, #0xf0]
0000000000408ac0	tbz	w8, #0x2, 0x408af0
0000000000408ac4	add	x1, x19, #0x48
0000000000408ac8	mov	x8, sp
0000000000408acc	mov	x0, x21
0000000000408ad0	mov	x2, x22
0000000000408ad4	mov	w3, #0x0
0000000000408ad8	bl	__ZNK9CDXReader19ConvertToPageCoordsERK12CDXRectanglebb
0000000000408adc	ldr	x8, [x20]
0000000000408ae0	ldr	x8, [x8, #0x440]
0000000000408ae4	mov	x1, sp
0000000000408ae8	mov	x0, x20
0000000000408aec	blr	x8
0000000000408af0	mov	x0, x21
0000000000408af4	mov	x1, x19
0000000000408af8	mov	x2, x20
0000000000408afc	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
0000000000408b00	ldp	x25, x26, [x19, #0x1c8]
0000000000408b04	cmp	x25, x26
0000000000408b08	b.eq	0x408b48
0000000000408b0c	sub	x27, x26, x25
0000000000408b10	cmp	x27, #0x0
0000000000408b14	csinv	x0, x27, xzr, ge
0000000000408b18	bl	0x5759b0 ; symbol stub for: __Znam
0000000000408b1c	mov	x2, x0
0000000000408b20	mov	x8, #0x0
0000000000408b24	ldr	d0, [x25, x8]
0000000000408b28	str	d0, [x2, x8]
0000000000408b2c	add	x8, x8, #0x8
0000000000408b30	add	x9, x25, x8
0000000000408b34	cmp	x9, x26
0000000000408b38	b.ne	0x408b24
0000000000408b3c	lsr	x1, x27, #3
0000000000408b40	mov	x0, x24
0000000000408b44	bl	__ZN8Spectrum7SetDataEiPd
0000000000408b48	add	x1, x19, #0x158
0000000000408b4c	ldr	x8, [x24]
0000000000408b50	ldr	x8, [x8, #0x60]
0000000000408b54	mov	x0, x24
0000000000408b58	blr	x8
0000000000408b5c	add	x1, x19, #0x188
0000000000408b60	ldr	x8, [x24]
0000000000408b64	ldr	x8, [x8, #0x68]
0000000000408b68	mov	x0, x24
0000000000408b6c	blr	x8
0000000000408b70	mov	x0, x20
0000000000408b74	mov	x1, x24
0000000000408b78	bl	__ZN10CDSpectrum8SetSpectEP8Spectrum
0000000000408b7c	ldr	x8, [x20]
0000000000408b80	ldr	x9, [x8, #0x1d0]
0000000000408b84	mov	x8, sp
0000000000408b88	mov	x0, x20
0000000000408b8c	blr	x9
0000000000408b90	ldr	x8, [x20]
0000000000408b94	ldr	x8, [x8, #0x440]
0000000000408b98	mov	x1, sp
0000000000408b9c	mov	x0, x20
0000000000408ba0	blr	x8
0000000000408ba4	ldrb	w8, [x19, #0xf0]
0000000000408ba8	tbz	w8, #0x3, 0x408be8
0000000000408bac	ldrh	w8, [x19, #0x58]
0000000000408bb0	str	w8, [sp, #0x20]
0000000000408bb4	mov	w8, #0x1
0000000000408bb8	strb	w8, [x21, #0x32d]
0000000000408bbc	ldr	x24, [x20, #0xe0]
0000000000408bc0	add	x0, x21, #0x188
0000000000408bc4	add	x8, sp, #0x20
0000000000408bc8	str	x8, [sp]
0000000000408bcc	adrp	x2, 626 ; 0x67a000
0000000000408bd0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000408bd4	add	x1, sp, #0x20
0000000000408bd8	mov	x3, sp
0000000000408bdc	add	x4, sp, #0x28
0000000000408be0	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000408be4	str	x24, [x0, #0x28]
0000000000408be8	mov	x0, x21
0000000000408bec	mov	x1, x19
0000000000408bf0	mov	x2, x20
0000000000408bf4	mov	x3, x23
0000000000408bf8	mov	x4, x22
0000000000408bfc	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
0000000000408c00	ldr	x2, [x21, #0x8]
0000000000408c04	ldr	x8, [x20]
0000000000408c08	ldr	x8, [x8, #0x198]
0000000000408c0c	mov	x0, x20
0000000000408c10	mov	x1, x19
0000000000408c14	blr	x8
0000000000408c18	mov	x0, x20
0000000000408c1c	ldp	x29, x30, [sp, #0x80]
0000000000408c20	ldp	x20, x19, [sp, #0x70]
0000000000408c24	ldp	x22, x21, [sp, #0x60]
0000000000408c28	ldp	x24, x23, [sp, #0x50]
0000000000408c2c	ldp	x26, x25, [sp, #0x40]
0000000000408c30	ldp	x28, x27, [sp, #0x30]
0000000000408c34	add	sp, sp, #0x90
0000000000408c38	ret
```

### `CDXReader::ReadCDXChemicalPropertyAsChildOfCDText(CDXChemicalProperty const&, CDText&, bool) const`

- **符号原名**：`__ZNK9CDXReader38ReadCDXChemicalPropertyAsChildOfCDTextERK19CDXChemicalPropertyR6CDTextb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：198 行

```asm
00000000004055a8	sub	sp, sp, #0xe0
00000000004055ac	stp	x24, x23, [sp, #0xa0]
00000000004055b0	stp	x22, x21, [sp, #0xb0]
00000000004055b4	stp	x20, x19, [sp, #0xc0]
00000000004055b8	stp	x29, x30, [sp, #0xd0]
00000000004055bc	add	x29, sp, #0xd0
00000000004055c0	ldp	x22, x8, [x1, #0x60]
00000000004055c4	cmp	x22, x8
00000000004055c8	b.eq	0x40584c
00000000004055cc	mov	x21, x3
00000000004055d0	mov	x23, x2
00000000004055d4	mov	x19, x1
00000000004055d8	mov	x20, x0
00000000004055dc	sub	x9, x29, #0x48
00000000004055e0	stp	xzr, xzr, [x29, #-0x40]
00000000004055e4	add	x9, x9, #0x8
00000000004055e8	stur	x9, [x29, #-0x48]
00000000004055ec	add	x24, x0, #0x20
00000000004055f0	ldr	x11, [x24]
00000000004055f4	cbz	x11, 0x40564c
00000000004055f8	ldr	w10, [x22]
00000000004055fc	mov	x9, x24
0000000000405600	ldr	w12, [x11, #0x20]
0000000000405604	add	x13, x11, #0x8
0000000000405608	cmp	w12, w10
000000000040560c	csel	x12, x13, x11, lt
0000000000405610	csel	x9, x9, x11, lt
0000000000405614	ldr	x11, [x12]
0000000000405618	cbnz	x11, 0x405600
000000000040561c	cmp	x9, x24
0000000000405620	b.eq	0x40564c
0000000000405624	ldr	w11, [x9, #0x20]
0000000000405628	cmp	w10, w11
000000000040562c	b.lt	0x40564c
0000000000405630	ldr	x8, [x9, #0x28]
0000000000405634	str	x8, [sp, #0x38]
0000000000405638	sub	x0, x29, #0x48
000000000040563c	add	x1, sp, #0x38
0000000000405640	add	x2, sp, #0x38
0000000000405644	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000405648	ldr	x8, [x19, #0x68]
000000000040564c	add	x22, x22, #0x4
0000000000405650	cmp	x22, x8
0000000000405654	b.ne	0x4055f0
0000000000405658	ldur	x8, [x29, #-0x38]
000000000040565c	cbz	x8, 0x405840
0000000000405660	sub	x8, x29, #0x60
0000000000405664	add	x8, x8, #0x8
0000000000405668	stp	xzr, xzr, [x29, #-0x58]
000000000040566c	stur	x8, [x29, #-0x60]
0000000000405670	ldp	x22, x8, [x19, #0x78]
0000000000405674	cmp	x22, x8
0000000000405678	b.eq	0x4056a4
000000000040567c	sub	x0, x29, #0x60
0000000000405680	mov	x1, x22
0000000000405684	mov	x2, x22
0000000000405688	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000040568c	add	x22, x22, #0x4
0000000000405690	ldr	x8, [x19, #0x80]
0000000000405694	cmp	x22, x8
0000000000405698	b.ne	0x40567c
000000000040569c	ldur	x8, [x29, #-0x50]
00000000004056a0	cbnz	x8, 0x4056b8
00000000004056a4	str	wzr, [sp, #0x38]
00000000004056a8	sub	x0, x29, #0x60
00000000004056ac	add	x1, sp, #0x38
00000000004056b0	add	x2, sp, #0x38
00000000004056b4	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000004056b8	ldr	x24, [x23, #0x70]
00000000004056bc	add	x1, x23, #0xf0
00000000004056c0	add	x2, x23, #0x108
00000000004056c4	add	x0, sp, #0x38
00000000004056c8	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS1_6vectorI19CaptionStyleElementNS5_ISB_EEEE
00000000004056cc	mov	w0, #0x148
00000000004056d0	bl	0x5759bc ; symbol stub for: __Znwm
00000000004056d4	mov	x22, x0
00000000004056d8	ldr	w4, [x23, #0x2c]
00000000004056dc	sub	x1, x29, #0x60
00000000004056e0	add	x3, sp, #0x38
00000000004056e4	mov	x2, x24
00000000004056e8	bl	__ZN18CDChemicalPropertyC1ERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEEP4PagePK12StyledStringIcEi
00000000004056ec	ldr	x0, [x24, #0x8]
00000000004056f0	ldr	w1, [x19, #0x8]
00000000004056f4	bl	__ZNK12DocumentBase21GenerateValidObjectIDEi
00000000004056f8	str	w0, [x22, #0x64]
00000000004056fc	add	x1, x19, #0x30
0000000000405700	add	x0, x22, #0xe8
0000000000405704	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000405708	ldrb	w8, [x19, #0x48]
000000000040570c	cbz	w8, 0x40571c
0000000000405710	mov	x0, x22
0000000000405714	bl	__ZN18CDChemicalProperty8ActivateEv
0000000000405718	b	0x405724
000000000040571c	mov	x0, x22
0000000000405720	bl	__ZN18CDChemicalProperty10DeactivateEv
0000000000405724	add	x23, x22, #0x28
0000000000405728	ldr	w1, [x19, #0x50]
000000000040572c	mov	x0, x23
0000000000405730	bl	__ZN20CDPositionableObject14SetPositioningE15PositioningType
0000000000405734	ldr	s0, [x19, #0x54]
0000000000405738	ucvtf	d0, d0
000000000040573c	adrp	x8, 389 ; 0x58a000
0000000000405740	ldr	d1, [x8, #0xa90]
0000000000405744	fmul	d0, d0, d1
0000000000405748	adrp	x8, 387 ; 0x588000
000000000040574c	ldr	d1, [x8, #0x580]
0000000000405750	fdiv	d0, d0, d1
0000000000405754	mov	x8, #0x3ef0000000000000
0000000000405758	fmov	d1, x8
000000000040575c	fmul	d0, d0, d1
0000000000405760	mov	x0, x23
0000000000405764	bl	__ZN20CDPositionableObject19SetPositioningAngleEd
0000000000405768	add	x1, x19, #0x58
000000000040576c	mov	x8, sp
0000000000405770	mov	x0, x20
0000000000405774	mov	x2, x21
0000000000405778	mov	w3, #0x0
000000000040577c	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
0000000000405780	add	x8, x20, #0x230
0000000000405784	add	x9, x20, #0x200
0000000000405788	cmp	w21, #0x0
000000000040578c	mov	w10, #0x200
0000000000405790	mov	w11, #0x230
0000000000405794	csel	x10, x11, x10, ne
0000000000405798	ldr	q0, [x20, x10]
000000000040579c	csel	x8, x8, x9, ne
00000000004057a0	movi.2d	v1, #0000000000000000
00000000004057a4	ldp	q2, q3, [x8, #0x10]
00000000004057a8	fmul.2d	v2, v2, v1
00000000004057ac	fmla.2d	v2, v1, v0
00000000004057b0	ldr	d0, [sp, #0x10]
00000000004057b4	fadd.2d	v1, v3, v2
00000000004057b8	ldr	q2, [sp]
00000000004057bc	fsub.2d	v1, v2, v1
00000000004057c0	str	q1, [sp, #0x20]
00000000004057c4	str	d0, [sp, #0x30]
00000000004057c8	add	x1, sp, #0x20
00000000004057cc	mov	x0, x23
00000000004057d0	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000004057d4	ldr	x8, [x22]
00000000004057d8	ldr	x8, [x8, #0x70]
00000000004057dc	sub	x1, x29, #0x48
00000000004057e0	mov	x0, x22
00000000004057e4	blr	x8
00000000004057e8	mov	x0, x19
00000000004057ec	bl	0x574f0c ; symbol stub for: __ZNK19CDXChemicalProperty19HasAttachedDataTypeEv
00000000004057f0	cbz	w0, 0x40582c
00000000004057f4	ldrb	w8, [x19, #0x49]
00000000004057f8	cbz	w8, 0x40582c
00000000004057fc	mov	x0, x22
0000000000405800	mov	w1, #0x1
0000000000405804	bl	__ZN18CDChemicalProperty24SetChemicallySignificantEb
0000000000405808	ldr	x8, [x22, #0xe0]
000000000040580c	cbz	x8, 0x40582c
0000000000405810	sub	x0, x29, #0x48
0000000000405814	bl	__ZN12_GLOBAL__N_145ShouldDisplayFieldOfChemicalPropertyBeVisibleERK6CDTextRK11CDObjectSetI8CDObjectE
0000000000405818	mov	x1, x0
000000000040581c	ldr	x0, [x22, #0xe0]
0000000000405820	ldr	x8, [x0]
0000000000405824	ldr	x8, [x8, #0x28]
0000000000405828	blr	x8
000000000040582c	add	x0, sp, #0x38
0000000000405830	bl	__ZN12StyledStringIcED2Ev
0000000000405834	ldur	x1, [x29, #-0x58]
0000000000405838	sub	x0, x29, #0x60
000000000040583c	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
0000000000405840	ldur	x1, [x29, #-0x40]
0000000000405844	sub	x0, x29, #0x48
0000000000405848	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000040584c	ldp	x29, x30, [sp, #0xd0]
0000000000405850	ldp	x20, x19, [sp, #0xc0]
0000000000405854	ldp	x22, x21, [sp, #0xb0]
0000000000405858	ldp	x24, x23, [sp, #0xa0]
000000000040585c	add	sp, sp, #0xe0
0000000000405860	ret
0000000000405864	b	0x40589c
0000000000405868	b	0x405884
000000000040586c	b	0x405884
0000000000405870	mov	x19, x0
0000000000405874	mov	x0, x22
0000000000405878	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000040587c	b	0x405888
0000000000405880	b	0x40589c
0000000000405884	mov	x19, x0
0000000000405888	add	x0, sp, #0x38
000000000040588c	bl	__ZN12StyledStringIcED2Ev
0000000000405890	b	0x4058a0
0000000000405894	mov	x19, x0
0000000000405898	b	0x4058ac
000000000040589c	mov	x19, x0
00000000004058a0	ldur	x1, [x29, #-0x58]
00000000004058a4	sub	x0, x29, #0x60
00000000004058a8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000004058ac	ldur	x1, [x29, #-0x40]
00000000004058b0	sub	x0, x29, #0x48
00000000004058b4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004058b8	mov	x0, x19
00000000004058bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXReader::BuildPlateItem(CDXPlateItemBase const*, PlateLane*, bool)`

- **符号原名**：`__ZN9CDXReader14BuildPlateItemEPK16CDXPlateItemBaseP9PlateLaneb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：142 行

```asm
0000000000406a80	sub	sp, sp, #0x60
0000000000406a84	stp	d9, d8, [sp, #0x10]
0000000000406a88	stp	x24, x23, [sp, #0x20]
0000000000406a8c	stp	x22, x21, [sp, #0x30]
0000000000406a90	stp	x20, x19, [sp, #0x40]
0000000000406a94	stp	x29, x30, [sp, #0x50]
0000000000406a98	add	x29, sp, #0x50
0000000000406a9c	cbz	x2, 0x406bb4
0000000000406aa0	mov	x20, x3
0000000000406aa4	mov	x23, x1
0000000000406aa8	mov	x21, x0
0000000000406aac	ldr	x22, [x2, #0x30]
0000000000406ab0	ldr	w8, [x1, #0x8]
0000000000406ab4	ldr	x9, [x22]
0000000000406ab8	ldr	x9, [x9, #0x510]
0000000000406abc	mov	x0, x22
0000000000406ac0	mov	x1, x2
0000000000406ac4	mov	x2, x8
0000000000406ac8	blr	x9
0000000000406acc	mov	x19, x0
0000000000406ad0	ldrb	w8, [x23, #0xf0]
0000000000406ad4	tbz	w8, #0x4, 0x406b04
0000000000406ad8	ldrsh	w1, [x23, #0x5a]
0000000000406adc	mov	x8, sp
0000000000406ae0	mov	x0, x21
0000000000406ae4	bl	__ZN9CDXReader14TranslateColorEs
0000000000406ae8	ldrb	w8, [x23, #0xf4]
0000000000406aec	tbz	w8, #0x0, 0x406af8
0000000000406af0	ldrh	w8, [x23, #0x60]
0000000000406af4	str	w8, [sp, #0xc]
0000000000406af8	mov	x1, sp
0000000000406afc	mov	x0, x19
0000000000406b00	bl	__ZN13PlateItemBase8SetColorERK7CDColor
0000000000406b04	ldrb	w1, [x23, #0x14a]
0000000000406b08	mov	x0, x19
0000000000406b0c	bl	__ZN13PlateItemBase12SetShowValueEb
0000000000406b10	ldrb	w1, [x23, #0x64]
0000000000406b14	mov	x0, x19
0000000000406b18	bl	__ZN13PlateItemBase10SetVisibleEb
0000000000406b1c	ldr	w8, [x23, #0x140]
0000000000406b20	scvtf	d0, w8
0000000000406b24	fmov	d8, #20.00000000
0000000000406b28	fmul	d0, d0, d8
0000000000406b2c	mov	x8, #0x3ef0000000000000
0000000000406b30	fmov	d9, x8
0000000000406b34	fmul	d0, d0, d9
0000000000406b38	mov	x0, x19
0000000000406b3c	bl	__ZN13PlateItemBase8SetWidthEd
0000000000406b40	ldr	w8, [x23, #0x144]
0000000000406b44	scvtf	d0, w8
0000000000406b48	fmul	d0, d0, d8
0000000000406b4c	fmul	d0, d0, d9
0000000000406b50	mov	x0, x19
0000000000406b54	bl	__ZN13PlateItemBase9SetHeightEd
0000000000406b58	ldrh	w8, [x23, #0x148]
0000000000406b5c	ubfx	w1, w8, #2, #1
0000000000406b60	mov	x0, x19
0000000000406b64	bl	__ZN13PlateItemBase7SetBoldEb
0000000000406b68	ldrh	w8, [x23, #0x148]
0000000000406b6c	ubfx	w1, w8, #1, #1
0000000000406b70	mov	x0, x19
0000000000406b74	bl	__ZN13PlateItemBase9SetDashedEb
0000000000406b78	ldrh	w8, [x23, #0x148]
0000000000406b7c	ubfx	w1, w8, #7, #1
0000000000406b80	mov	x0, x19
0000000000406b84	bl	__ZN13PlateItemBase9SetFilledEb
0000000000406b88	ldrh	w8, [x23, #0x148]
0000000000406b8c	tbz	w8, #0x9, 0x406bc8
0000000000406b90	mov	x0, x22
0000000000406b94	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000406b98	fcmp	d0, #0.0
0000000000406b9c	b.eq	0x406bbc
0000000000406ba0	fmov	d8, d0
0000000000406ba4	mov	x0, x22
0000000000406ba8	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000406bac	fdiv	d0, d0, d8
0000000000406bb0	b	0x406bc0
0000000000406bb4	mov	x19, #0x0
0000000000406bb8	b	0x406c80
0000000000406bbc	fmov	d0, #1.00000000
0000000000406bc0	mov	x0, x19
0000000000406bc4	bl	__ZN13PlateItemBase10SetSpacingEd
0000000000406bc8	mov	x0, x23
0000000000406bcc	mov	w1, #0x8009
0000000000406bd0	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000406bd4	cmp	x0, x1
0000000000406bd8	b.eq	0x406c80
0000000000406bdc	mov	x23, x0
0000000000406be0	mov	x0, sp
0000000000406be4	mov	x1, x22
0000000000406be8	bl	__ZN12UndoDisablerC1EPK8CDObject
0000000000406bec	ldr	x0, [x23, #0x28]
0000000000406bf0	cbz	x0, 0x406c78
0000000000406bf4	adrp	x1, 628 ; 0x67a000
0000000000406bf8	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000406bfc	adrp	x2, 628 ; 0x67a000
0000000000406c00	ldr	x2, [x2, #0x838] ; literal pool symbol address: __ZTI17CDXEmbeddedObject
0000000000406c04	mov	x3, #0x0
0000000000406c08	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000406c0c	cbz	x0, 0x406c78
0000000000406c10	mov	x1, x0
0000000000406c14	ldr	x22, [x22, #0x70]
0000000000406c18	ldr	x8, [x21]
0000000000406c1c	ldr	x8, [x8, #0x10]
0000000000406c20	mov	x0, x21
0000000000406c24	mov	x2, x22
0000000000406c28	mov	x3, x20
0000000000406c2c	blr	x8
0000000000406c30	ldr	x8, [x22, #0x158]
0000000000406c34	ldur	x20, [x8, #-0x8]
0000000000406c38	mov	x0, x22
0000000000406c3c	mov	x1, x20
0000000000406c40	bl	__ZN4Page12RemoveObjectEP8CDObject
0000000000406c44	cbz	x20, 0x406c6c
0000000000406c48	adrp	x1, 633 ; 0x67f000
0000000000406c4c	add	x1, x1, #0xe20
0000000000406c50	adrp	x2, 674 ; 0x6a8000
0000000000406c54	add	x2, x2, #0x250
0000000000406c58	mov	x0, x20
0000000000406c5c	mov	x3, #0x0
0000000000406c60	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000406c64	mov	x1, x0
0000000000406c68	b	0x406c70
0000000000406c6c	mov	x1, #0x0
0000000000406c70	mov	x0, x19
0000000000406c74	bl	__ZN13PlateItemBase13SetCustomPictEP10CDPictDesc
0000000000406c78	mov	x0, sp
0000000000406c7c	bl	__ZN12UndoDisablerD1Ev
0000000000406c80	mov	x0, x19
0000000000406c84	ldp	x29, x30, [sp, #0x50]
0000000000406c88	ldp	x20, x19, [sp, #0x40]
0000000000406c8c	ldp	x22, x21, [sp, #0x30]
0000000000406c90	ldp	x24, x23, [sp, #0x20]
0000000000406c94	ldp	d9, d8, [sp, #0x10]
0000000000406c98	add	sp, sp, #0x60
0000000000406c9c	ret
0000000000406ca0	b	0x406ca4
0000000000406ca4	mov	x19, x0
0000000000406ca8	mov	x0, sp
0000000000406cac	bl	__ZN12UndoDisablerD1Ev
0000000000406cb0	mov	x0, x19
0000000000406cb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXReader::FixIndexes()`

- **符号原名**：`__ZN9CDXReader10FixIndexesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：135 行

```asm
00000000003f13c0	stp	x28, x27, [sp, #-0x60]!
00000000003f13c4	stp	x26, x25, [sp, #0x10]
00000000003f13c8	stp	x24, x23, [sp, #0x20]
00000000003f13cc	stp	x22, x21, [sp, #0x30]
00000000003f13d0	stp	x20, x19, [sp, #0x40]
00000000003f13d4	stp	x29, x30, [sp, #0x50]
00000000003f13d8	add	x29, sp, #0x50
00000000003f13dc	ldr	x8, [x0, #0x198]
00000000003f13e0	cbz	x8, 0x3f15c0
00000000003f13e4	mov	x19, x0
00000000003f13e8	add	x20, x0, #0x188
00000000003f13ec	ldr	x27, [x0, #0x188]
00000000003f13f0	add	x24, x0, #0x190
00000000003f13f4	cmp	x27, x24
00000000003f13f8	b.eq	0x3f14f4
00000000003f13fc	mov	w22, #0x0
00000000003f1400	mov	w23, #0x0
00000000003f1404	mov	w26, #0x0
00000000003f1408	mov	w21, #0x0
00000000003f140c	mov	w25, #0x1
00000000003f1410	ldr	x1, [x27, #0x28]
00000000003f1414	ldr	x0, [x19, #0x10]
00000000003f1418	bl	__ZNK4Page24FindObjectWithInstanceIDEy
00000000003f141c	cbz	x0, 0x3f1454
00000000003f1420	ldr	w8, [x0, #0x28]
00000000003f1424	cmp	w8, w21
00000000003f1428	csel	w9, w8, w21, lt
00000000003f142c	cmp	w8, w26
00000000003f1430	csel	w9, w21, w9, ge
00000000003f1434	csel	w10, w8, w26, ge
00000000003f1438	csel	w11, w25, w25, ge
00000000003f143c	csel	w12, w22, w25, ge
00000000003f1440	tst	w23, #0x1
00000000003f1444	csel	w21, w8, w9, eq
00000000003f1448	csel	w26, w8, w10, eq
00000000003f144c	csel	w23, w25, w11, eq
00000000003f1450	csel	w22, w22, w12, eq
00000000003f1454	ldr	x9, [x27, #0x8]
00000000003f1458	cbz	x9, 0x3f146c
00000000003f145c	mov	x8, x9
00000000003f1460	ldr	x9, [x9]
00000000003f1464	cbnz	x9, 0x3f145c
00000000003f1468	b	0x3f1480
00000000003f146c	ldr	x8, [x27, #0x10]
00000000003f1470	ldr	x9, [x8]
00000000003f1474	cmp	x9, x27
00000000003f1478	mov	x27, x8
00000000003f147c	b.ne	0x3f146c
00000000003f1480	mov	x27, x8
00000000003f1484	cmp	x8, x24
00000000003f1488	b.ne	0x3f1410
00000000003f148c	tbz	w22, #0x0, 0x3f14f4
00000000003f1490	ldr	x22, [x20]
00000000003f1494	cmp	x22, x24
00000000003f1498	b.eq	0x3f14f4
00000000003f149c	ldr	x1, [x22, #0x28]
00000000003f14a0	ldr	x0, [x19, #0x10]
00000000003f14a4	bl	__ZNK4Page24FindObjectWithInstanceIDEy
00000000003f14a8	cbz	x0, 0x3f14bc
00000000003f14ac	ldr	w8, [x0, #0x28]
00000000003f14b0	cmp	w8, w21
00000000003f14b4	b.lt	0x3f14bc
00000000003f14b8	bl	__ZN8CDObject12BringToFrontEv
00000000003f14bc	ldr	x9, [x22, #0x8]
00000000003f14c0	cbz	x9, 0x3f14d4
00000000003f14c4	mov	x8, x9
00000000003f14c8	ldr	x9, [x9]
00000000003f14cc	cbnz	x9, 0x3f14c4
00000000003f14d0	b	0x3f14e8
00000000003f14d4	ldr	x8, [x22, #0x10]
00000000003f14d8	ldr	x9, [x8]
00000000003f14dc	cmp	x9, x22
00000000003f14e0	mov	x22, x8
00000000003f14e4	b.ne	0x3f14d4
00000000003f14e8	mov	x22, x8
00000000003f14ec	cmp	x8, x24
00000000003f14f0	b.ne	0x3f149c
00000000003f14f4	ldr	x25, [x20]
00000000003f14f8	cmp	x25, x24
00000000003f14fc	b.eq	0x3f15ac
00000000003f1500	adrp	x21, 674 ; 0x693000
00000000003f1504	add	x21, x21, #0x818
00000000003f1508	adrp	x22, 676 ; 0x695000
00000000003f150c	add	x22, x22, #0xa68
00000000003f1510	ldr	x1, [x25, #0x28]
00000000003f1514	ldr	x0, [x19, #0x10]
00000000003f1518	bl	__ZNK4Page24FindObjectWithInstanceIDEy
00000000003f151c	cbz	x0, 0x3f1574
00000000003f1520	mov	x1, x21
00000000003f1524	mov	x2, x22
00000000003f1528	mov	x3, #0x0
00000000003f152c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003f1530	cbz	x0, 0x3f1574
00000000003f1534	mov	x23, x0
00000000003f1538	ldr	w8, [x0, #0x13c]
00000000003f153c	cbnz	w8, 0x3f1574
00000000003f1540	ldr	w8, [x23, #0xf0]
00000000003f1544	cmp	w8, #0x10
00000000003f1548	b.ne	0x3f1574
00000000003f154c	ldr	w8, [x23, #0x138]
00000000003f1550	cmp	w8, #0x4
00000000003f1554	ccmp	w8, #0x3, #0x4, ls
00000000003f1558	b.eq	0x3f1574
00000000003f155c	mov	x0, x23
00000000003f1560	bl	__ZNK6CDAtom17GetAttachmentRankEv
00000000003f1564	cmp	w0, #0x1
00000000003f1568	b.lt	0x3f1574
00000000003f156c	and	w8, w0, #0xffff
00000000003f1570	str	w8, [x23, #0x13c]
00000000003f1574	ldr	x9, [x25, #0x8]
00000000003f1578	cbz	x9, 0x3f158c
00000000003f157c	mov	x8, x9
00000000003f1580	ldr	x9, [x9]
00000000003f1584	cbnz	x9, 0x3f157c
00000000003f1588	b	0x3f15a0
00000000003f158c	ldr	x8, [x25, #0x10]
00000000003f1590	ldr	x9, [x8]
00000000003f1594	cmp	x9, x25
00000000003f1598	mov	x25, x8
00000000003f159c	b.ne	0x3f158c
00000000003f15a0	mov	x25, x8
00000000003f15a4	cmp	x8, x24
00000000003f15a8	b.ne	0x3f1510
00000000003f15ac	ldr	x1, [x19, #0x190]
00000000003f15b0	mov	x0, x20
00000000003f15b4	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000003f15b8	stp	xzr, xzr, [x19, #0x190]
00000000003f15bc	str	x24, [x19, #0x188]
00000000003f15c0	ldp	x29, x30, [sp, #0x50]
00000000003f15c4	ldp	x20, x19, [sp, #0x40]
00000000003f15c8	ldp	x22, x21, [sp, #0x30]
00000000003f15cc	ldp	x24, x23, [sp, #0x20]
00000000003f15d0	ldp	x26, x25, [sp, #0x10]
00000000003f15d4	ldp	x28, x27, [sp], #0x60
00000000003f15d8	ret
```

### `CDXReader::BuildCDSpline(CDXCurve const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader13BuildCDSplineEPK8CDXCurveP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
0000000000401824	sub	sp, sp, #0x90
0000000000401828	stp	x26, x25, [sp, #0x40]
000000000040182c	stp	x24, x23, [sp, #0x50]
0000000000401830	stp	x22, x21, [sp, #0x60]
0000000000401834	stp	x20, x19, [sp, #0x70]
0000000000401838	stp	x29, x30, [sp, #0x80]
000000000040183c	add	x29, sp, #0x80
0000000000401840	mov	x22, x3
0000000000401844	mov	x23, x2
0000000000401848	mov	x20, x1
000000000040184c	mov	x21, x0
0000000000401850	ldr	w1, [x1, #0x8]
0000000000401854	mov	x0, x2
0000000000401858	bl	__ZN4Page12MakeCDSplineEi
000000000040185c	mov	x19, x0
0000000000401860	ldp	x9, x8, [x21, #0x1a0]
0000000000401864	cmp	x9, x8
0000000000401868	b.eq	0x401874
000000000040186c	ldur	x1, [x8, #-0x8]
0000000000401870	b	0x401878
0000000000401874	mov	x1, #0x0
0000000000401878	ldr	x8, [x19]
000000000040187c	ldr	x8, [x8, #0x1a0]
0000000000401880	mov	x0, x19
0000000000401884	blr	x8
0000000000401888	ldp	x9, x8, [x20, #0x158]
000000000040188c	sub	x8, x8, x9
0000000000401890	asr	x1, x8, #3
0000000000401894	add	x0, sp, #0x18
0000000000401898	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEEC2Em
000000000040189c	ldr	x25, [sp, #0x18]
00000000004018a0	ldp	x24, x8, [x20, #0x170]
00000000004018a4	cmp	x24, x8
00000000004018a8	b.eq	0x4019a8
00000000004018ac	mov	x8, sp
00000000004018b0	mov	x0, x21
00000000004018b4	mov	x1, x24
00000000004018b8	mov	x2, x22
00000000004018bc	mov	w3, #0x0
00000000004018c0	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint3Dbb
00000000004018c4	ldr	q0, [sp]
00000000004018c8	str	q0, [x25]
00000000004018cc	ldr	d0, [sp, #0x10]
00000000004018d0	str	d0, [x25, #0x10]
00000000004018d4	add	x24, x24, #0xc
00000000004018d8	ldr	x8, [x20, #0x178]
00000000004018dc	add	x25, x25, #0x18
00000000004018e0	cmp	x24, x8
00000000004018e4	b.ne	0x4018ac
00000000004018e8	add	x1, sp, #0x18
00000000004018ec	mov	x0, x19
00000000004018f0	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000004018f4	mov	x0, x21
00000000004018f8	mov	x1, x20
00000000004018fc	mov	x2, x19
0000000000401900	bl	__ZN9CDXReader8SetColorEPK16CDXGraphicObjectP8CDObject
0000000000401904	ldrb	w8, [x20, #0xf0]
0000000000401908	tbz	w8, #0x3, 0x401948
000000000040190c	ldrh	w8, [x20, #0x58]
0000000000401910	str	w8, [sp, #0x30]
0000000000401914	mov	w8, #0x1
0000000000401918	strb	w8, [x21, #0x32d]
000000000040191c	ldr	x24, [x19, #0xe0]
0000000000401920	add	x0, x21, #0x188
0000000000401924	add	x8, sp, #0x30
0000000000401928	str	x8, [sp]
000000000040192c	adrp	x2, 633 ; 0x67a000
0000000000401930	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000401934	add	x1, sp, #0x30
0000000000401938	mov	x3, sp
000000000040193c	add	x4, sp, #0x38
0000000000401940	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000401944	str	x24, [x0, #0x28]
0000000000401948	mov	x0, x21
000000000040194c	mov	x1, x20
0000000000401950	mov	x2, x19
0000000000401954	mov	x3, x23
0000000000401958	mov	x4, x22
000000000040195c	bl	__ZN9CDXReader11BuildCDTagsEPK9CDXObjectP8CDObjectP4Pageb
0000000000401960	ldr	x2, [x21, #0x8]
0000000000401964	ldr	x8, [x19]
0000000000401968	ldr	x8, [x8, #0x198]
000000000040196c	mov	x0, x19
0000000000401970	mov	x1, x20
0000000000401974	blr	x8
0000000000401978	ldr	x0, [sp, #0x18]
000000000040197c	cbz	x0, 0x401988
0000000000401980	str	x0, [sp, #0x20]
0000000000401984	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000401988	mov	x0, x19
000000000040198c	ldp	x29, x30, [sp, #0x80]
0000000000401990	ldp	x20, x19, [sp, #0x70]
0000000000401994	ldp	x22, x21, [sp, #0x60]
0000000000401998	ldp	x24, x23, [sp, #0x50]
000000000040199c	ldp	x26, x25, [sp, #0x40]
00000000004019a0	add	sp, sp, #0x90
00000000004019a4	ret
00000000004019a8	ldp	x24, x8, [x20, #0x158]
00000000004019ac	cmp	x24, x8
00000000004019b0	b.eq	0x4018e8
00000000004019b4	mov	x8, sp
00000000004019b8	mov	x0, x21
00000000004019bc	mov	x1, x24
00000000004019c0	mov	x2, x22
00000000004019c4	mov	w3, #0x0
00000000004019c8	bl	__ZNK9CDXReader19ConvertToPageCoordsERK10CDXPoint2Dbb
00000000004019cc	ldr	q0, [sp]
00000000004019d0	str	q0, [x25]
00000000004019d4	ldr	d0, [sp, #0x10]
00000000004019d8	str	d0, [x25, #0x10]
00000000004019dc	add	x24, x24, #0x8
00000000004019e0	ldr	x8, [x20, #0x160]
00000000004019e4	add	x25, x25, #0x18
00000000004019e8	b	0x4019ac
00000000004019ec	mov	x19, x0
00000000004019f0	ldr	x0, [sp, #0x18]
00000000004019f4	cbz	x0, 0x401a00
00000000004019f8	str	x0, [sp, #0x20]
00000000004019fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000401a00	mov	x0, x19
0000000000401a04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXReader::BuildOneTag(CDXObjectTag*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader11BuildOneTagEP12CDXObjectTagP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
00000000004058c0	sub	sp, sp, #0x70
00000000004058c4	stp	x24, x23, [sp, #0x30]
00000000004058c8	stp	x22, x21, [sp, #0x40]
00000000004058cc	stp	x20, x19, [sp, #0x50]
00000000004058d0	stp	x29, x30, [sp, #0x60]
00000000004058d4	add	x29, sp, #0x60
00000000004058d8	mov	x19, x3
00000000004058dc	mov	x20, x2
00000000004058e0	mov	x23, x1
00000000004058e4	mov	x21, x0
00000000004058e8	adrp	x1, 543 ; 0x624000
00000000004058ec	add	x1, x1, #0x6ad ; literal pool for: "unknown"
00000000004058f0	add	x0, sp, #0x18
00000000004058f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004058f8	ldrsb	w8, [x23, #0x157]
00000000004058fc	tbnz	w8, #0x1f, 0x40590c
0000000000405900	and	x8, x8, #0xff
0000000000405904	cbnz	x8, 0x405914
0000000000405908	b	0x405920
000000000040590c	ldr	x8, [x23, #0x148]
0000000000405910	cbz	x8, 0x405920
0000000000405914	add	x1, x23, #0x140
0000000000405918	add	x0, sp, #0x18
000000000040591c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000405920	mov	w0, #0x2b0
0000000000405924	bl	0x5759bc ; symbol stub for: __Znwm
0000000000405928	mov	x22, x0
000000000040592c	add	x2, sp, #0x18
0000000000405930	mov	x1, x20
0000000000405934	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000405938	ldr	x2, [x21, #0x8]
000000000040593c	ldr	x8, [x22]
0000000000405940	ldr	x8, [x8, #0x198]
0000000000405944	mov	x0, x22
0000000000405948	mov	x1, x23
000000000040594c	blr	x8
0000000000405950	add	x8, x21, #0x230
0000000000405954	add	x9, x21, #0x200
0000000000405958	cmp	w19, #0x0
000000000040595c	mov	w10, #0x200
0000000000405960	mov	w11, #0x230
0000000000405964	csel	x10, x11, x10, ne
0000000000405968	ldr	q0, [x21, x10]
000000000040596c	csel	x8, x8, x9, ne
0000000000405970	ldr	q1, [x8, #0x10]
0000000000405974	fmul.2d	v1, v1, v1
0000000000405978	fmla.2d	v1, v0, v0
000000000040597c	ldr	d0, [x23, #0x188]
0000000000405980	sshll.2d	v0, v0, #0x0
0000000000405984	scvtf.2d	v0, v0
0000000000405988	fmov.2d	v2, #20.00000000
000000000040598c	fmul.2d	v0, v0, v2
0000000000405990	mov	x8, #0x3ef0000000000000
0000000000405994	dup.2d	v2, x8
0000000000405998	fsqrt.2d	v1, v1
000000000040599c	fmul.2d	v0, v0, v2
00000000004059a0	fmul.2d	v0, v1, v0
00000000004059a4	str	q0, [sp]
00000000004059a8	str	xzr, [sp, #0x10]
00000000004059ac	add	x0, x22, #0x210
00000000004059b0	mov	x1, sp
00000000004059b4	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
00000000004059b8	mov	x0, x23
00000000004059bc	mov	w1, #0x8006
00000000004059c0	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000004059c4	cmp	x0, x1
00000000004059c8	b.eq	0x405a10
00000000004059cc	ldr	x0, [x0, #0x28]
00000000004059d0	cbz	x0, 0x4059f4
00000000004059d4	adrp	x1, 629 ; 0x67a000
00000000004059d8	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000004059dc	adrp	x2, 629 ; 0x67a000
00000000004059e0	ldr	x2, [x2, #0x8a8] ; literal pool symbol address: __ZTI7CDXText
00000000004059e4	mov	x3, #0x0
00000000004059e8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004059ec	mov	x1, x0
00000000004059f0	b	0x4059f8
00000000004059f4	mov	x1, #0x0
00000000004059f8	mov	x0, x21
00000000004059fc	mov	x2, x20
0000000000405a00	mov	x3, x19
0000000000405a04	mov	x4, x22
0000000000405a08	mov	w5, #0x0
0000000000405a0c	bl	__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb
0000000000405a10	ldrsb	w8, [sp, #0x2f]
0000000000405a14	tbz	w8, #0x1f, 0x405a20
0000000000405a18	ldr	x0, [sp, #0x18]
0000000000405a1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000405a20	mov	x0, x22
0000000000405a24	ldp	x29, x30, [sp, #0x60]
0000000000405a28	ldp	x20, x19, [sp, #0x50]
0000000000405a2c	ldp	x22, x21, [sp, #0x40]
0000000000405a30	ldp	x24, x23, [sp, #0x30]
0000000000405a34	add	sp, sp, #0x70
0000000000405a38	ret
0000000000405a3c	b	0x405a5c
0000000000405a40	b	0x405a5c
0000000000405a44	b	0x405a5c
0000000000405a48	b	0x405a5c
0000000000405a4c	mov	x19, x0
0000000000405a50	mov	x0, x22
0000000000405a54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000405a58	b	0x405a60
0000000000405a5c	mov	x19, x0
0000000000405a60	ldrsb	w8, [sp, #0x2f]
0000000000405a64	tbz	w8, #0x1f, 0x405a70
0000000000405a68	ldr	x0, [sp, #0x18]
0000000000405a6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000405a70	mov	x0, x19
0000000000405a74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXReader::BuildCDPlasmidMarker(CDXObject*, CDPlasmidMap*, CDPlasmidRegion*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader20BuildCDPlasmidMarkerEP9CDXObjectP12CDPlasmidMapP15CDPlasmidRegionP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000004078a4	sub	sp, sp, #0x80
00000000004078a8	stp	x24, x23, [sp, #0x40]
00000000004078ac	stp	x22, x21, [sp, #0x50]
00000000004078b0	stp	x20, x19, [sp, #0x60]
00000000004078b4	stp	x29, x30, [sp, #0x70]
00000000004078b8	add	x29, sp, #0x70
00000000004078bc	cbz	x1, 0x407970
00000000004078c0	mov	x21, x5
00000000004078c4	mov	x23, x4
00000000004078c8	mov	x19, x3
00000000004078cc	mov	x24, x2
00000000004078d0	mov	x20, x0
00000000004078d4	adrp	x8, 627 ; 0x67a000
00000000004078d8	ldr	x8, [x8, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000004078dc	adrp	x2, 627 ; 0x67a000
00000000004078e0	ldr	x2, [x2, #0x810] ; literal pool symbol address: __ZTI16CDXPlasmidMarker
00000000004078e4	mov	x0, x1
00000000004078e8	mov	x1, x8
00000000004078ec	mov	x3, #0x0
00000000004078f0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004078f4	cbz	x0, 0x407970
00000000004078f8	mov	x22, x0
00000000004078fc	ldr	w1, [x0, #0x15c]
0000000000407900	adrp	x8, 387 ; 0x58a000
0000000000407904	ldr	d0, [x8, #0xda0]
0000000000407908	mov	x0, x24
000000000040790c	mov	x2, x19
0000000000407910	bl	__ZN12CDPlasmidMap16AddPlasmidMarkerEidP15CDPlasmidRegion
0000000000407914	mov	x19, x0
0000000000407918	cbz	x0, 0x407a38
000000000040791c	ldr	x2, [x20, #0x8]
0000000000407920	ldr	x8, [x19]
0000000000407924	ldr	x8, [x8, #0x198]
0000000000407928	mov	x0, x19
000000000040792c	mov	x1, x22
0000000000407930	blr	x8
0000000000407934	mov	x0, x22
0000000000407938	mov	w1, #0x8006
000000000040793c	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000407940	cmp	x0, x1
0000000000407944	b.eq	0x407994
0000000000407948	ldr	x0, [x0, #0x28]
000000000040794c	cbz	x0, 0x407978
0000000000407950	adrp	x1, 627 ; 0x67a000
0000000000407954	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000407958	adrp	x2, 627 ; 0x67a000
000000000040795c	ldr	x2, [x2, #0x8a8] ; literal pool symbol address: __ZTI7CDXText
0000000000407960	mov	x3, #0x0
0000000000407964	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000407968	mov	x1, x0
000000000040796c	b	0x40797c
0000000000407970	mov	x19, #0x0
0000000000407974	b	0x407a38
0000000000407978	mov	x1, #0x0
000000000040797c	mov	x0, x20
0000000000407980	mov	x2, x23
0000000000407984	mov	x3, x21
0000000000407988	mov	x4, x19
000000000040798c	mov	w5, #0x0
0000000000407990	bl	__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb
0000000000407994	ldr	x8, [x19]
0000000000407998	ldr	x9, [x8, #0x1f8]
000000000040799c	add	x8, sp, #0x20
00000000004079a0	mov	x0, x19
00000000004079a4	blr	x9
00000000004079a8	mov	x0, x22
00000000004079ac	mov	w1, #0x8008
00000000004079b0	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000004079b4	ldr	x0, [x0, #0x28]
00000000004079b8	cbz	x0, 0x4079f4
00000000004079bc	adrp	x1, 627 ; 0x67a000
00000000004079c0	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000004079c4	adrp	x2, 627 ; 0x67a000
00000000004079c8	ldr	x2, [x2, #0x8c0] ; literal pool symbol address: __ZTI8CDXCurve
00000000004079cc	mov	x3, #0x0
00000000004079d0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004079d4	cbz	x0, 0x4079f4
00000000004079d8	mov	x1, x0
00000000004079dc	ldr	x0, [x19, #0x2b0]
00000000004079e0	cbz	x0, 0x4079f4
00000000004079e4	ldr	x2, [x20, #0x8]
00000000004079e8	ldr	x8, [x0]
00000000004079ec	ldr	x8, [x8, #0x198]
00000000004079f0	blr	x8
00000000004079f4	ldr	x8, [x19]
00000000004079f8	ldr	x8, [x8, #0x200]
00000000004079fc	add	x1, sp, #0x20
0000000000407a00	mov	x0, x19
0000000000407a04	blr	x8
0000000000407a08	add	x0, x19, #0x210
0000000000407a0c	ldr	x8, [x19, #0x2c0]
0000000000407a10	ldr	d0, [sp, #0x30]
0000000000407a14	ldr	d1, [x8, #0x140]
0000000000407a18	fsub	d0, d0, d1
0000000000407a1c	ldr	q1, [sp, #0x20]
0000000000407a20	ldr	q2, [x8, #0x130]
0000000000407a24	fsub.2d	v1, v1, v2
0000000000407a28	str	q1, [sp]
0000000000407a2c	str	d0, [sp, #0x10]
0000000000407a30	mov	x1, sp
0000000000407a34	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
0000000000407a38	mov	x0, x19
0000000000407a3c	ldp	x29, x30, [sp, #0x70]
0000000000407a40	ldp	x20, x19, [sp, #0x60]
0000000000407a44	ldp	x22, x21, [sp, #0x50]
0000000000407a48	ldp	x24, x23, [sp, #0x40]
0000000000407a4c	add	sp, sp, #0x80
0000000000407a50	ret
```

### `CDXReader::BuildCDPicture(CDXEmbeddedObject const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader14BuildCDPictureEPK17CDXEmbeddedObjectP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
0000000000412fcc	sub	sp, sp, #0xc0
0000000000412fd0	stp	x26, x25, [sp, #0x70]
0000000000412fd4	stp	x24, x23, [sp, #0x80]
0000000000412fd8	stp	x22, x21, [sp, #0x90]
0000000000412fdc	stp	x20, x19, [sp, #0xa0]
0000000000412fe0	stp	x29, x30, [sp, #0xb0]
0000000000412fe4	add	x29, sp, #0xb0
0000000000412fe8	mov	x20, x3
0000000000412fec	mov	x21, x2
0000000000412ff0	mov	x22, x1
0000000000412ff4	mov	x23, x0
0000000000412ff8	ldr	w1, [x1, #0x8]
0000000000412ffc	mov	x0, x2
0000000000413000	bl	__ZN4Page14MakeCDPictDescEi
0000000000413004	mov	x24, x0
0000000000413008	add	x8, sp, #0x50
000000000041300c	mov	x0, x23
0000000000413010	mov	x1, x22
0000000000413014	mov	x2, x24
0000000000413018	mov	x3, x20
000000000041301c	bl	__ZN9CDXReader20GetInternalRectangleEPK17CDXEmbeddedObjectP15CDPictLikeThingb
0000000000413020	mov	w0, #0x58
0000000000413024	bl	0x5759bc ; symbol stub for: __Znwm
0000000000413028	mov	x19, x0
000000000041302c	bl	__ZN9CwPictMacC1Ev
0000000000413030	ldp	q0, q1, [sp, #0x50]
0000000000413034	stp	q0, q1, [sp, #0x30]
0000000000413038	add	x1, sp, #0x30
000000000041303c	mov	x0, x19
0000000000413040	bl	__ZN10CwPictBase16SetPictureBoundsEN2cs12RectTemplateIdEE
0000000000413044	add	x8, sp, #0x18
0000000000413048	mov	x0, x22
000000000041304c	bl	0x574ccc ; symbol stub for: __ZNK17CDXEmbeddedObject19GetAvailableFormatsEv
0000000000413050	ldp	x25, x26, [sp, #0x18]
0000000000413054	cmp	x25, x26
0000000000413058	b.eq	0x4130b4
000000000041305c	mov	x8, sp
0000000000413060	mov	x0, x22
0000000000413064	mov	x1, x25
0000000000413068	bl	0x574cb4 ; symbol stub for: __ZNK17CDXEmbeddedObject13GetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000041306c	mov	x2, sp
0000000000413070	mov	x0, x19
0000000000413074	mov	x1, x25
0000000000413078	bl	__ZN10CwPictBase13SetFormatDataERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000041307c	ldrsb	w8, [sp, #0x17]
0000000000413080	tbz	w8, #0x1f, 0x41308c
0000000000413084	ldr	x0, [sp]
0000000000413088	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041308c	mov	x0, x22
0000000000413090	mov	x1, x25
0000000000413094	bl	0x574cd8 ; symbol stub for: __ZNK17CDXEmbeddedObject25GetFormatUncompressedSizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000413098	str	w0, [sp]
000000000041309c	mov	x2, sp
00000000004130a0	mov	x0, x19
00000000004130a4	mov	x1, x25
00000000004130a8	bl	__ZN10CwPictBase25SetFormatUncompressedSizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKj
00000000004130ac	add	x25, x25, #0x18
00000000004130b0	b	0x413054
00000000004130b4	add	x8, sp, #0x18
00000000004130b8	str	x8, [sp]
00000000004130bc	mov	x0, sp
00000000004130c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004130c4	ldr	x8, [x19]
00000000004130c8	ldr	x8, [x8, #0x20]
00000000004130cc	mov	x0, x19
00000000004130d0	blr	x8
00000000004130d4	str	x19, [x24, #0x118]
00000000004130d8	mov	x0, x23
00000000004130dc	mov	x1, x22
00000000004130e0	mov	x2, x24
00000000004130e4	mov	x3, x21
00000000004130e8	mov	x4, x20
00000000004130ec	bl	__ZN9CDXReader9DoReadCDXEPK17CDXEmbeddedObjectP15CDPictLikeThingP4Pageb
00000000004130f0	mov	x0, x24
00000000004130f4	ldp	x29, x30, [sp, #0xb0]
00000000004130f8	ldp	x20, x19, [sp, #0xa0]
00000000004130fc	ldp	x22, x21, [sp, #0x90]
0000000000413100	ldp	x24, x23, [sp, #0x80]
0000000000413104	ldp	x26, x25, [sp, #0x70]
0000000000413108	add	sp, sp, #0xc0
000000000041310c	ret
0000000000413110	b	0x413124
0000000000413114	mov	x20, x0
0000000000413118	mov	x0, x19
000000000041311c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000413120	b	0x41316c
0000000000413124	mov	x20, x0
0000000000413128	b	0x41315c
000000000041312c	mov	x20, x0
0000000000413130	ldrsb	w8, [sp, #0x17]
0000000000413134	tbz	w8, #0x1f, 0x41314c
0000000000413138	ldr	x0, [sp]
000000000041313c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000413140	b	0x41314c
0000000000413144	b	0x413148
0000000000413148	mov	x20, x0
000000000041314c	add	x8, sp, #0x18
0000000000413150	str	x8, [sp]
0000000000413154	mov	x0, sp
0000000000413158	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000041315c	ldr	x8, [x19]
0000000000413160	ldr	x8, [x8, #0x8]
0000000000413164	mov	x0, x19
0000000000413168	blr	x8
000000000041316c	mov	x0, x20
0000000000413170	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXReader::UpdateNodeReference(CDXGroupOrFragment const*, Page*)`

- **符号原名**：`__ZN9CDXReader19UpdateNodeReferenceEPK18CDXGroupOrFragmentP4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
00000000004027b4	sub	sp, sp, #0x80
00000000004027b8	stp	x28, x27, [sp, #0x20]
00000000004027bc	stp	x26, x25, [sp, #0x30]
00000000004027c0	stp	x24, x23, [sp, #0x40]
00000000004027c4	stp	x22, x21, [sp, #0x50]
00000000004027c8	stp	x20, x19, [sp, #0x60]
00000000004027cc	stp	x29, x30, [sp, #0x70]
00000000004027d0	add	x29, sp, #0x70
00000000004027d4	mov	x19, x0
00000000004027d8	mov	x0, x1
00000000004027dc	mov	w1, #0x8004
00000000004027e0	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000004027e4	cmp	x0, x1
00000000004027e8	b.eq	0x402914
00000000004027ec	mov	x23, x0
00000000004027f0	mov	x20, x1
00000000004027f4	adrp	x22, 632 ; 0x67a000
00000000004027f8	ldr	x22, [x22, #0x898] ; literal pool symbol address: __ZTI7CDXNode
00000000004027fc	add	x21, sp, #0xc
0000000000402800	adrp	x24, 632 ; 0x67a000
0000000000402804	ldr	x24, [x24, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000402808	ldr	x0, [x23, #0x28]
000000000040280c	cbz	x0, 0x4028dc
0000000000402810	adrp	x1, 632 ; 0x67a000
0000000000402814	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000402818	mov	x2, x22
000000000040281c	mov	x3, #0x0
0000000000402820	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000402824	cbz	x0, 0x4028dc
0000000000402828	mov	x26, x0
000000000040282c	ldr	x0, [x19, #0x30]
0000000000402830	ldr	w8, [x26, #0x8]
0000000000402834	str	w8, [sp, #0xc]
0000000000402838	str	x21, [sp, #0x18]
000000000040283c	add	x1, sp, #0xc
0000000000402840	add	x3, sp, #0x18
0000000000402844	add	x4, sp, #0x10
0000000000402848	mov	x2, x24
000000000040284c	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000402850	ldr	w8, [x26, #0x13c]
0000000000402854	and	w9, w8, #0xfffffffe
0000000000402858	cmp	w9, #0xa
000000000040285c	b.ne	0x4028dc
0000000000402860	ldr	x25, [x0, #0x28]
0000000000402864	cmp	w8, #0xa
0000000000402868	cset	w28, ne
000000000040286c	mov	w8, #0x11
0000000000402870	str	w8, [x25, #0xf0]
0000000000402874	mov	w0, #0x30
0000000000402878	bl	0x5759bc ; symbol stub for: __Znwm
000000000040287c	mov	x27, x0
0000000000402880	mov	x1, x25
0000000000402884	mov	x2, x28
0000000000402888	bl	__ZN16CMultiCenterNodeC1EP6CDAtom15MultiCenterType
000000000040288c	str	x27, [x25, #0x160]
0000000000402890	ldr	x8, [x26, #0x208]
0000000000402894	cbz	x8, 0x4028dc
0000000000402898	ldp	x27, x28, [x8]
000000000040289c	cmp	x27, x28
00000000004028a0	b.eq	0x4028dc
00000000004028a4	ldr	w8, [x27], #0x4
00000000004028a8	str	w8, [sp, #0xc]
00000000004028ac	ldr	x26, [x25, #0x160]
00000000004028b0	ldr	x0, [x19, #0x30]
00000000004028b4	str	x21, [sp, #0x18]
00000000004028b8	add	x1, sp, #0xc
00000000004028bc	add	x3, sp, #0x18
00000000004028c0	add	x4, sp, #0x10
00000000004028c4	mov	x2, x24
00000000004028c8	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004028cc	ldr	x1, [x0, #0x28]
00000000004028d0	mov	x0, x26
00000000004028d4	bl	__ZN16CMultiCenterNode13AddAttachmentEP6CDAtom
00000000004028d8	b	0x40289c
00000000004028dc	ldr	x9, [x23, #0x8]
00000000004028e0	cbz	x9, 0x4028f4
00000000004028e4	mov	x8, x9
00000000004028e8	ldr	x9, [x9]
00000000004028ec	cbnz	x9, 0x4028e4
00000000004028f0	b	0x402908
00000000004028f4	ldr	x8, [x23, #0x10]
00000000004028f8	ldr	x9, [x8]
00000000004028fc	cmp	x9, x23
0000000000402900	mov	x23, x8
0000000000402904	b.ne	0x4028f4
0000000000402908	mov	x23, x8
000000000040290c	cmp	x8, x20
0000000000402910	b.ne	0x402808
0000000000402914	ldp	x29, x30, [sp, #0x70]
0000000000402918	ldp	x20, x19, [sp, #0x60]
000000000040291c	ldp	x22, x21, [sp, #0x50]
0000000000402920	ldp	x24, x23, [sp, #0x40]
0000000000402924	ldp	x26, x25, [sp, #0x30]
0000000000402928	ldp	x28, x27, [sp, #0x20]
000000000040292c	add	sp, sp, #0x80
0000000000402930	ret
0000000000402934	mov	x19, x0
0000000000402938	mov	x0, x27
000000000040293c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000402940	mov	x0, x19
0000000000402944	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXReader::CDXReader(Page*, FontConversionTable&, cs::MatrixTemplate2D<double> const&, bool, cs::MatrixTemplate2D<double> const&, bool, PastePreference, std::__1::map<int, CDAtom*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDAtom*>>>&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN9CDXReaderC2EP4PageR19FontConversionTableRKN2cs16MatrixTemplate2DIdEEbS8_b15PastePreferenceRNSt3__13mapIiP6CDAtomNSA_4lessIiEENSA_9allocatorINSA_4pairIKiSD_EEEEEERKNS4_15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：97 行

```asm
00000000003fb4c4	ldp	x9, x8, [sp]
00000000003fb4c8	adrp	x10, 683 ; 0x6a6000
00000000003fb4cc	add	x10, x10, #0xce8
00000000003fb4d0	stp	x10, x2, [x0]
00000000003fb4d4	mov	x10, x0
00000000003fb4d8	str	xzr, [x10, #0x20]!
00000000003fb4dc	stp	xzr, x10, [x0, #0x10]
00000000003fb4e0	stp	xzr, x9, [x0, #0x28]
00000000003fb4e4	mov	x9, x0
00000000003fb4e8	str	xzr, [x9, #0x40]!
00000000003fb4ec	str	x9, [x0, #0x38]
00000000003fb4f0	mov	x9, x0
00000000003fb4f4	str	xzr, [x9, #0x58]!
00000000003fb4f8	stp	xzr, x9, [x0, #0x48]
00000000003fb4fc	mov	x9, x0
00000000003fb500	str	xzr, [x9, #0x70]!
00000000003fb504	stp	xzr, x9, [x0, #0x60]
00000000003fb508	mov	x9, x0
00000000003fb50c	str	xzr, [x9, #0x88]!
00000000003fb510	stp	xzr, x9, [x0, #0x78]
00000000003fb514	str	xzr, [x0, #0xa8]
00000000003fb518	mov	x9, x0
00000000003fb51c	str	xzr, [x9, #0xa0]!
00000000003fb520	stp	xzr, x9, [x0, #0x90]
00000000003fb524	add	x9, x0, #0x100
00000000003fb528	stp	xzr, xzr, [x0, #0x100]
00000000003fb52c	movi.2d	v0, #0000000000000000
00000000003fb530	stp	q0, q0, [x0, #0xb0]
00000000003fb534	stp	q0, q0, [x0, #0xd0]
00000000003fb538	stp	xzr, x9, [x0, #0xf0]
00000000003fb53c	add	x9, x0, #0x148
00000000003fb540	stp	q0, q0, [x0, #0x110]
00000000003fb544	str	q0, [x0, #0x130]
00000000003fb548	stp	x9, xzr, [x0, #0x140]
00000000003fb54c	add	x9, x0, #0x160
00000000003fb550	stp	xzr, xzr, [x0, #0x160]
00000000003fb554	stp	xzr, x9, [x0, #0x150]
00000000003fb558	add	x9, x0, #0x178
00000000003fb55c	stp	x9, xzr, [x0, #0x170]
00000000003fb560	add	x9, x0, #0x190
00000000003fb564	stp	xzr, xzr, [x0, #0x190]
00000000003fb568	stp	xzr, x9, [x0, #0x180]
00000000003fb56c	stp	xzr, xzr, [x0, #0x1a0]
00000000003fb570	add	x9, x0, #0x1c0
00000000003fb574	stp	xzr, xzr, [x0, #0x1c0]
00000000003fb578	stp	xzr, x9, [x0, #0x1b0]
00000000003fb57c	stp	xzr, xzr, [x0, #0x1d0]
00000000003fb580	add	x9, x0, #0x1f0
00000000003fb584	stp	xzr, xzr, [x0, #0x1f0]
00000000003fb588	stp	xzr, x9, [x0, #0x1e0]
00000000003fb58c	ldp	q0, q1, [x3]
00000000003fb590	ldr	q2, [x3, #0x20]
00000000003fb594	stp	q1, q2, [x0, #0x210]
00000000003fb598	str	q0, [x0, #0x200]
00000000003fb59c	ldp	q0, q1, [x3]
00000000003fb5a0	ldr	q2, [x3, #0x20]
00000000003fb5a4	stp	q1, q2, [x0, #0x240]
00000000003fb5a8	str	q0, [x0, #0x230]
00000000003fb5ac	strb	w4, [x0, #0x260]
00000000003fb5b0	add	x9, x0, #0x268
00000000003fb5b4	ldp	q0, q1, [x5]
00000000003fb5b8	ldr	q2, [x5, #0x20]
00000000003fb5bc	stp	q1, q2, [x9, #0x10]
00000000003fb5c0	str	q0, [x9]
00000000003fb5c4	add	x9, x0, #0x298
00000000003fb5c8	ldp	q0, q1, [x5]
00000000003fb5cc	ldr	q2, [x5, #0x20]
00000000003fb5d0	stp	q1, q2, [x9, #0x10]
00000000003fb5d4	str	q0, [x9]
00000000003fb5d8	strb	w6, [x0, #0x2c8]
00000000003fb5dc	str	w7, [x0, #0x2cc]
00000000003fb5e0	ldr	q0, [x8]
00000000003fb5e4	str	q0, [x0, #0x2d0]
00000000003fb5e8	ldr	d0, [x8, #0x10]
00000000003fb5ec	str	d0, [x0, #0x2e0]
00000000003fb5f0	add	x10, x0, #0x310
00000000003fb5f4	str	xzr, [x0, #0x310]
00000000003fb5f8	str	xzr, [x0, #0x318]
00000000003fb5fc	str	xzr, [x0, #0x2f0]
00000000003fb600	str	xzr, [x0, #0x2f8]
00000000003fb604	str	xzr, [x0, #0x2e8]
00000000003fb608	strb	wzr, [x0, #0x300]
00000000003fb60c	str	x10, [x0, #0x308]
00000000003fb610	ldr	x10, [x1, #0xd8]
00000000003fb614	str	x10, [x0, #0x320]
00000000003fb618	add	x10, x0, #0x328
00000000003fb61c	str	wzr, [x0, #0x328]
00000000003fb620	stur	wzr, [x10, #0x3]
00000000003fb624	ldr	q0, [x8]
00000000003fb628	ldr	q1, [x0, #0x250]
00000000003fb62c	fadd.2d	v0, v0, v1
00000000003fb630	str	q0, [x0, #0x250]
00000000003fb634	ldr	q0, [x8]
00000000003fb638	ldr	q1, [x9, #0x20]
00000000003fb63c	fadd.2d	v0, v0, v1
00000000003fb640	str	q0, [x9, #0x20]
00000000003fb644	ret
```

### `CDXReader::BuildCDCrossReference(CDXCrossReference const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader21BuildCDCrossReferenceEPK17CDXCrossReferenceP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：97 行

```asm
0000000000405d14	stp	x24, x23, [sp, #-0x40]!
0000000000405d18	stp	x22, x21, [sp, #0x10]
0000000000405d1c	stp	x20, x19, [sp, #0x20]
0000000000405d20	stp	x29, x30, [sp, #0x30]
0000000000405d24	add	x29, sp, #0x30
0000000000405d28	mov	x22, x3
0000000000405d2c	mov	x23, x2
0000000000405d30	mov	x20, x1
0000000000405d34	mov	x21, x0
0000000000405d38	mov	x0, x1
0000000000405d3c	mov	w1, #0x8006
0000000000405d40	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000405d44	cmp	x0, x1
0000000000405d48	b.eq	0x405e7c
0000000000405d4c	mov	x24, x0
0000000000405d50	ldr	w1, [x20, #0x8]
0000000000405d54	mov	x0, x23
0000000000405d58	bl	__ZN4Page20MakeCDCrossReferenceEi
0000000000405d5c	mov	x19, x0
0000000000405d60	ldr	x0, [x24, #0x28]
0000000000405d64	cbz	x0, 0x405d88
0000000000405d68	adrp	x1, 629 ; 0x67a000
0000000000405d6c	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000405d70	adrp	x2, 629 ; 0x67a000
0000000000405d74	ldr	x2, [x2, #0x8a8] ; literal pool symbol address: __ZTI7CDXText
0000000000405d78	mov	x3, #0x0
0000000000405d7c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000405d80	mov	x1, x0
0000000000405d84	b	0x405d8c
0000000000405d88	mov	x1, #0x0
0000000000405d8c	mov	x0, x21
0000000000405d90	mov	x2, x23
0000000000405d94	mov	x3, x22
0000000000405d98	mov	x4, x19
0000000000405d9c	mov	w5, #0x0
0000000000405da0	bl	__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb
0000000000405da4	ldp	x9, x8, [x21, #0x1a0]
0000000000405da8	cmp	x9, x8
0000000000405dac	b.eq	0x405db8
0000000000405db0	ldur	x1, [x8, #-0x8]
0000000000405db4	b	0x405dbc
0000000000405db8	mov	x1, #0x0
0000000000405dbc	ldr	x8, [x19]
0000000000405dc0	ldr	x8, [x8, #0x1a0]
0000000000405dc4	mov	x0, x19
0000000000405dc8	blr	x8
0000000000405dcc	ldrsb	w9, [x19, #0x107]
0000000000405dd0	tbnz	w9, #0x1f, 0x405de4
0000000000405dd4	add	x8, x19, #0xf0
0000000000405dd8	and	x9, x9, #0xff
0000000000405ddc	cbnz	x9, 0x405dec
0000000000405de0	b	0x405e60
0000000000405de4	ldp	x8, x9, [x19, #0xf0]
0000000000405de8	cbz	x9, 0x405e60
0000000000405dec	mov	x10, #0x0
0000000000405df0	mov	w11, #0x1
0000000000405df4	mov	x12, #0x2400
0000000000405df8	movk	x12, #0x1, lsl #32
0000000000405dfc	ldrb	w13, [x8, x10]
0000000000405e00	lsl	x14, x11, x13
0000000000405e04	and	x14, x14, x12
0000000000405e08	cmp	x13, #0x3f
0000000000405e0c	ccmp	x14, #0x0, #0x4, ls
0000000000405e10	b.eq	0x405e24
0000000000405e14	add	x10, x10, #0x1
0000000000405e18	cmp	x9, x10
0000000000405e1c	b.ne	0x405dfc
0000000000405e20	b	0x405e60
0000000000405e24	cmn	x10, #0x1
0000000000405e28	b.eq	0x405e60
0000000000405e2c	add	x1, x20, #0x138
0000000000405e30	add	x0, x19, #0x210
0000000000405e34	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000405e38	add	x1, x20, #0x150
0000000000405e3c	add	x0, x19, #0x228
0000000000405e40	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000405e44	add	x1, x20, #0x168
0000000000405e48	add	x0, x19, #0x240
0000000000405e4c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000405e50	add	x1, x20, #0x180
0000000000405e54	add	x0, x19, #0x258
0000000000405e58	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000405e5c	b	0x405e80
0000000000405e60	mov	x0, x21
0000000000405e64	mov	x1, x19
0000000000405e68	bl	__ZN9CDXReader11ForgetIndexEP8CDObject
0000000000405e6c	ldr	x8, [x19]
0000000000405e70	ldr	x8, [x8, #0x270]
0000000000405e74	mov	x0, x19
0000000000405e78	blr	x8
0000000000405e7c	mov	x19, #0x0
0000000000405e80	mov	x0, x19
0000000000405e84	ldp	x29, x30, [sp, #0x30]
0000000000405e88	ldp	x20, x19, [sp, #0x20]
0000000000405e8c	ldp	x22, x21, [sp, #0x10]
0000000000405e90	ldp	x24, x23, [sp], #0x40
0000000000405e94	ret
```

### `CDXReader::IsMDLV3000() const`

- **符号原名**：`__ZNK9CDXReader10IsMDLV3000Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
00000000003f0cb4	add	x8, x0, #0x2e8
00000000003f0cb8	ldrsb	w9, [x0, #0x2ff]
00000000003f0cbc	tbnz	w9, #0x1f, 0x3f0d28
00000000003f0cc0	and	w9, w9, #0xff
00000000003f0cc4	cmp	w9, #0x1b
00000000003f0cc8	b.eq	0x3f0db0
00000000003f0ccc	cmp	w9, #0x1c
00000000003f0cd0	b.ne	0x3f0e24
00000000003f0cd4	mov	x9, #0x6863
00000000003f0cd8	movk	x9, #0x6d65, lsl #16
00000000003f0cdc	movk	x9, #0x6369, lsl #32
00000000003f0ce0	movk	x9, #0x6c61, lsl #48
00000000003f0ce4	ldp	x10, x11, [x8]
00000000003f0ce8	eor	x9, x10, x9
00000000003f0cec	mov	x10, #0x782f
00000000003f0cf0	movk	x10, #0x6d2d, lsl #16
00000000003f0cf4	movk	x10, #0x6c64, lsl #32
00000000003f0cf8	movk	x10, #0x6d2d, lsl #48
00000000003f0cfc	eor	x10, x11, x10
00000000003f0d00	ldr	x11, [x8, #0x10]
00000000003f0d04	mov	x12, #0x6c6f
00000000003f0d08	movk	x12, #0x6966, lsl #16
00000000003f0d0c	movk	x12, #0x656c, lsl #32
00000000003f0d10	movk	x12, #0x762d, lsl #48
00000000003f0d14	eor	x11, x11, x12
00000000003f0d18	ldr	w8, [x8, #0x18]
00000000003f0d1c	mov	w12, #0x3033
00000000003f0d20	movk	w12, #0x3030, lsl #16
00000000003f0d24	b	0x3f0e08
00000000003f0d28	ldr	x9, [x0, #0x2f0]
00000000003f0d2c	cmp	x9, #0x1b
00000000003f0d30	b.eq	0x3f0dac
00000000003f0d34	cmp	x9, #0x1c
00000000003f0d38	b.ne	0x3f0e24
00000000003f0d3c	ldr	x10, [x8]
00000000003f0d40	mov	x11, #0x6863
00000000003f0d44	movk	x11, #0x6d65, lsl #16
00000000003f0d48	movk	x11, #0x6369, lsl #32
00000000003f0d4c	movk	x11, #0x6c61, lsl #48
00000000003f0d50	ldp	x12, x13, [x10]
00000000003f0d54	eor	x11, x12, x11
00000000003f0d58	mov	x12, #0x782f
00000000003f0d5c	movk	x12, #0x6d2d, lsl #16
00000000003f0d60	movk	x12, #0x6c64, lsl #32
00000000003f0d64	movk	x12, #0x6d2d, lsl #48
00000000003f0d68	eor	x12, x13, x12
00000000003f0d6c	ldr	x13, [x10, #0x10]
00000000003f0d70	mov	x14, #0x6c6f
00000000003f0d74	movk	x14, #0x6966, lsl #16
00000000003f0d78	movk	x14, #0x656c, lsl #32
00000000003f0d7c	movk	x14, #0x762d, lsl #48
00000000003f0d80	eor	x13, x13, x14
00000000003f0d84	ldr	w10, [x10, #0x18]
00000000003f0d88	mov	w14, #0x3033
00000000003f0d8c	movk	w14, #0x3030, lsl #16
00000000003f0d90	eor	x10, x10, x14
00000000003f0d94	orr	x11, x11, x12
00000000003f0d98	orr	x10, x13, x10
00000000003f0d9c	orr	x10, x11, x10
00000000003f0da0	cbz	x10, 0x3f0e2c
00000000003f0da4	cmp	x9, #0x1b
00000000003f0da8	b.ne	0x3f0e24
00000000003f0dac	ldr	x8, [x8]
00000000003f0db0	mov	x9, #0x6863
00000000003f0db4	movk	x9, #0x6d65, lsl #16
00000000003f0db8	movk	x9, #0x6369, lsl #32
00000000003f0dbc	movk	x9, #0x6c61, lsl #48
00000000003f0dc0	ldp	x10, x11, [x8]
00000000003f0dc4	eor	x9, x10, x9
00000000003f0dc8	mov	x10, #0x782f
00000000003f0dcc	movk	x10, #0x6d2d, lsl #16
00000000003f0dd0	movk	x10, #0x6c64, lsl #32
00000000003f0dd4	movk	x10, #0x732d, lsl #48
00000000003f0dd8	eor	x10, x11, x10
00000000003f0ddc	ldr	x11, [x8, #0x10]
00000000003f0de0	mov	x12, #0x6664
00000000003f0de4	movk	x12, #0x6c69, lsl #16
00000000003f0de8	movk	x12, #0x2d65, lsl #32
00000000003f0dec	movk	x12, #0x3376, lsl #48
00000000003f0df0	eor	x11, x11, x12
00000000003f0df4	ldur	x8, [x8, #0x13]
00000000003f0df8	mov	x12, #0x656c
00000000003f0dfc	movk	x12, #0x762d, lsl #16
00000000003f0e00	movk	x12, #0x3033, lsl #32
00000000003f0e04	movk	x12, #0x3030, lsl #48
00000000003f0e08	eor	x8, x8, x12
00000000003f0e0c	orr	x9, x9, x10
00000000003f0e10	orr	x8, x11, x8
00000000003f0e14	orr	x8, x9, x8
00000000003f0e18	cmp	x8, #0x0
00000000003f0e1c	cset	w0, eq
00000000003f0e20	ret
00000000003f0e24	mov	w0, #0x0
00000000003f0e28	ret
00000000003f0e2c	mov	w0, #0x1
00000000003f0e30	ret
```

### `CDXReader::BuildCDSequence(CDXSequence const*, Page*, bool)`

- **符号原名**：`__ZN9CDXReader15BuildCDSequenceEPK11CDXSequenceP4Pageb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
0000000000405bb4	stp	x24, x23, [sp, #-0x40]!
0000000000405bb8	stp	x22, x21, [sp, #0x10]
0000000000405bbc	stp	x20, x19, [sp, #0x20]
0000000000405bc0	stp	x29, x30, [sp, #0x30]
0000000000405bc4	add	x29, sp, #0x30
0000000000405bc8	mov	x22, x3
0000000000405bcc	mov	x23, x2
0000000000405bd0	mov	x21, x1
0000000000405bd4	mov	x20, x0
0000000000405bd8	mov	x0, x1
0000000000405bdc	mov	w1, #0x8006
0000000000405be0	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000405be4	cmp	x0, x1
0000000000405be8	b.eq	0x405cf8
0000000000405bec	mov	x24, x0
0000000000405bf0	ldr	w1, [x21, #0x8]
0000000000405bf4	mov	x0, x23
0000000000405bf8	bl	__ZN4Page14MakeCDSequenceEi
0000000000405bfc	mov	x19, x0
0000000000405c00	ldr	x0, [x24, #0x28]
0000000000405c04	cbz	x0, 0x405c28
0000000000405c08	adrp	x1, 629 ; 0x67a000
0000000000405c0c	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000405c10	adrp	x2, 629 ; 0x67a000
0000000000405c14	ldr	x2, [x2, #0x8a8] ; literal pool symbol address: __ZTI7CDXText
0000000000405c18	mov	x3, #0x0
0000000000405c1c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000405c20	mov	x1, x0
0000000000405c24	b	0x405c2c
0000000000405c28	mov	x1, #0x0
0000000000405c2c	mov	x0, x20
0000000000405c30	mov	x2, x23
0000000000405c34	mov	x3, x22
0000000000405c38	mov	x4, x19
0000000000405c3c	mov	w5, #0x0
0000000000405c40	bl	__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb
0000000000405c44	ldp	x9, x8, [x20, #0x1a0]
0000000000405c48	cmp	x9, x8
0000000000405c4c	b.eq	0x405c58
0000000000405c50	ldur	x1, [x8, #-0x8]
0000000000405c54	b	0x405c5c
0000000000405c58	mov	x1, #0x0
0000000000405c5c	ldr	x8, [x19]
0000000000405c60	ldr	x8, [x8, #0x1a0]
0000000000405c64	mov	x0, x19
0000000000405c68	blr	x8
0000000000405c6c	ldrsb	w9, [x19, #0x107]
0000000000405c70	tbnz	w9, #0x1f, 0x405c84
0000000000405c74	add	x8, x19, #0xf0
0000000000405c78	and	x9, x9, #0xff
0000000000405c7c	cbnz	x9, 0x405c8c
0000000000405c80	b	0x405cdc
0000000000405c84	ldp	x8, x9, [x19, #0xf0]
0000000000405c88	cbz	x9, 0x405cdc
0000000000405c8c	mov	x10, #0x0
0000000000405c90	mov	w11, #0x1
0000000000405c94	mov	x12, #0x2400
0000000000405c98	movk	x12, #0x1, lsl #32
0000000000405c9c	ldrb	w13, [x8, x10]
0000000000405ca0	lsl	x14, x11, x13
0000000000405ca4	and	x14, x14, x12
0000000000405ca8	cmp	x13, #0x3f
0000000000405cac	ccmp	x14, #0x0, #0x4, ls
0000000000405cb0	b.eq	0x405cc4
0000000000405cb4	add	x10, x10, #0x1
0000000000405cb8	cmp	x9, x10
0000000000405cbc	b.ne	0x405c9c
0000000000405cc0	b	0x405cdc
0000000000405cc4	cmn	x10, #0x1
0000000000405cc8	b.eq	0x405cdc
0000000000405ccc	add	x1, x21, #0x138
0000000000405cd0	add	x0, x19, #0x210
0000000000405cd4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000405cd8	b	0x405cfc
0000000000405cdc	mov	x0, x20
0000000000405ce0	mov	x1, x19
0000000000405ce4	bl	__ZN9CDXReader11ForgetIndexEP8CDObject
0000000000405ce8	ldr	x8, [x19]
0000000000405cec	ldr	x8, [x8, #0x270]
0000000000405cf0	mov	x0, x19
0000000000405cf4	blr	x8
0000000000405cf8	mov	x19, #0x0
0000000000405cfc	mov	x0, x19
0000000000405d00	ldp	x29, x30, [sp, #0x30]
0000000000405d04	ldp	x20, x19, [sp, #0x20]
0000000000405d08	ldp	x22, x21, [sp, #0x10]
0000000000405d0c	ldp	x24, x23, [sp], #0x40
0000000000405d10	ret
```

### `CDXReader::~CDXReader()`

- **符号原名**：`__ZN9CDXReaderD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
0000000000415930	sub	sp, sp, #0x30
0000000000415934	stp	x20, x19, [sp, #0x10]
0000000000415938	stp	x29, x30, [sp, #0x20]
000000000041593c	add	x29, sp, #0x20
0000000000415940	mov	x19, x0
0000000000415944	adrp	x8, 657 ; 0x6a6000
0000000000415948	add	x8, x8, #0xce8
000000000041594c	str	x8, [x0]
0000000000415950	add	x0, x0, #0x308
0000000000415954	ldr	x1, [x19, #0x310]
0000000000415958	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000041595c	ldrsb	w8, [x19, #0x2ff]
0000000000415960	tbz	w8, #0x1f, 0x41596c
0000000000415964	ldr	x0, [x19, #0x2e8]
0000000000415968	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000041596c	add	x0, x19, #0x1e8
0000000000415970	ldr	x1, [x19, #0x1f0]
0000000000415974	bl	__ZNSt3__16__treeINS_12__value_typeIi11CDObjectSetI11CDObjectTagEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000415978	ldr	x0, [x19, #0x1d0]
000000000041597c	cbz	x0, 0x415988
0000000000415980	str	x0, [x19, #0x1d8]
0000000000415984	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000415988	add	x0, x19, #0x1b8
000000000041598c	ldr	x1, [x19, #0x1c0]
0000000000415990	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000415994	ldr	x0, [x19, #0x1a0]
0000000000415998	cbz	x0, 0x4159a4
000000000041599c	str	x0, [x19, #0x1a8]
00000000004159a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004159a4	add	x0, x19, #0x188
00000000004159a8	ldr	x1, [x19, #0x190]
00000000004159ac	bl	__ZNSt3__16__treeINS_12__value_typeI11ObjectIndexyEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000004159b0	add	x0, x19, #0x170
00000000004159b4	ldr	x1, [x19, #0x178]
00000000004159b8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004159bc	add	x0, x19, #0x158
00000000004159c0	ldr	x1, [x19, #0x160]
00000000004159c4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000004159c8	add	x0, x19, #0x140
00000000004159cc	ldr	x1, [x19, #0x148]
00000000004159d0	bl	__ZNSt3__16__treeINS_12__value_typeIs7CDColorEENS_19__map_value_compareIsS3_NS_4lessIsEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000004159d4	add	x8, x19, #0x128
00000000004159d8	str	x8, [sp, #0x8]
00000000004159dc	add	x0, sp, #0x8
00000000004159e0	bl	__ZNSt3__16vectorINS_4pairIP6CDTextNS_3mapIiiNS_4lessIiEENS_9allocatorINS1_IKiiEEEEEEEENS7_ISC_EEE16__destroy_vectorclB8ue170006Ev
00000000004159e4	add	x8, x19, #0x110
00000000004159e8	str	x8, [sp, #0x8]
00000000004159ec	add	x0, sp, #0x8
00000000004159f0	bl	__ZNSt3__16vectorINS_4pairIP6CDTextNS_3mapIiiNS_4lessIiEENS_9allocatorINS1_IKiiEEEEEEEENS7_ISC_EEE16__destroy_vectorclB8ue170006Ev
00000000004159f4	add	x0, x19, #0xf8
00000000004159f8	ldr	x1, [x19, #0x100]
00000000004159fc	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000415a00	ldr	x0, [x19, #0xe0]
0000000000415a04	cbz	x0, 0x415a10
0000000000415a08	str	x0, [x19, #0xe8]
0000000000415a0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000415a10	ldr	x0, [x19, #0xc8]
0000000000415a14	cbz	x0, 0x415a20
0000000000415a18	str	x0, [x19, #0xd0]
0000000000415a1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000415a20	add	x8, x19, #0xb0
0000000000415a24	str	x8, [sp, #0x8]
0000000000415a28	add	x0, sp, #0x8
0000000000415a2c	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000415a30	add	x0, x19, #0x98
0000000000415a34	ldr	x1, [x19, #0xa0]
0000000000415a38	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000415a3c	add	x0, x19, #0x80
0000000000415a40	ldr	x1, [x19, #0x88]
0000000000415a44	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000415a48	add	x0, x19, #0x68
0000000000415a4c	ldr	x1, [x19, #0x70]
0000000000415a50	bl	__ZNSt3__16__treeINS_12__value_typeIiP16CDGroupLikeThingEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000415a54	add	x0, x19, #0x50
0000000000415a58	ldr	x1, [x19, #0x58]
0000000000415a5c	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDTextEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000415a60	add	x0, x19, #0x38
0000000000415a64	ldr	x1, [x19, #0x40]
0000000000415a68	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDBondEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000415a6c	add	x0, x19, #0x18
0000000000415a70	ldr	x1, [x19, #0x20]
0000000000415a74	bl	__ZNSt3__16__treeINS_12__value_typeIiP8CDObjectEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000415a78	mov	x0, x19
0000000000415a7c	ldp	x29, x30, [sp, #0x20]
0000000000415a80	ldp	x20, x19, [sp, #0x10]
0000000000415a84	add	sp, sp, #0x30
0000000000415a88	ret
```

### `CDXReader::BuildBandMarker(CDXBandMarker*, Page*, PlateItemBase*, bool)`

- **符号原名**：`__ZN9CDXReader15BuildBandMarkerEP13CDXBandMarkerP4PageP13PlateItemBaseb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
0000000000405a78	sub	sp, sp, #0x60
0000000000405a7c	stp	x24, x23, [sp, #0x20]
0000000000405a80	stp	x22, x21, [sp, #0x30]
0000000000405a84	stp	x20, x19, [sp, #0x40]
0000000000405a88	stp	x29, x30, [sp, #0x50]
0000000000405a8c	add	x29, sp, #0x50
0000000000405a90	mov	x19, x4
0000000000405a94	mov	x24, x3
0000000000405a98	mov	x21, x2
0000000000405a9c	mov	x23, x1
0000000000405aa0	mov	x22, x0
0000000000405aa4	mov	w0, #0x2c8
0000000000405aa8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000405aac	mov	x20, x0
0000000000405ab0	ldr	w2, [x23, #0x8]
0000000000405ab4	mov	x1, x21
0000000000405ab8	mov	x3, x24
0000000000405abc	bl	__ZN10BandMarkerC1EPK4PageiP13PlateItemBase
0000000000405ac0	ldr	x2, [x22, #0x8]
0000000000405ac4	ldr	x8, [x20]
0000000000405ac8	ldr	x8, [x8, #0x198]
0000000000405acc	mov	x0, x20
0000000000405ad0	mov	x1, x23
0000000000405ad4	blr	x8
0000000000405ad8	add	x0, x20, #0x210
0000000000405adc	ldr	w8, [x23, #0x18c]
0000000000405ae0	scvtf	d0, w8
0000000000405ae4	ldr	w8, [x23, #0x188]
0000000000405ae8	fmov	d1, #20.00000000
0000000000405aec	fmul	d0, d0, d1
0000000000405af0	mov	x9, #0x3ef0000000000000
0000000000405af4	fmov	d2, x9
0000000000405af8	fmul	d0, d0, d2
0000000000405afc	scvtf	d3, w8
0000000000405b00	fmul	d1, d3, d1
0000000000405b04	fmul	d1, d1, d2
0000000000405b08	ldp	q2, q3, [x22, #0x200]
0000000000405b0c	fmul.2d	v0, v3, v0[0]
0000000000405b10	fmla.2d	v0, v2, v1[0]
0000000000405b14	ldr	q1, [x22, #0x220]
0000000000405b18	fadd.2d	v0, v1, v0
0000000000405b1c	str	q0, [sp]
0000000000405b20	str	xzr, [sp, #0x10]
0000000000405b24	mov	x1, sp
0000000000405b28	bl	__ZN20CDPositionableObject20SetPositioningOffsetERKN2cs15PointTemplate3DIdEE
0000000000405b2c	mov	x0, x23
0000000000405b30	mov	w1, #0x8006
0000000000405b34	bl	0x57526c ; symbol stub for: __ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000405b38	cmp	x0, x1
0000000000405b3c	b.eq	0x405b84
0000000000405b40	ldr	x0, [x0, #0x28]
0000000000405b44	cbz	x0, 0x405b68
0000000000405b48	adrp	x1, 629 ; 0x67a000
0000000000405b4c	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000405b50	adrp	x2, 629 ; 0x67a000
0000000000405b54	ldr	x2, [x2, #0x8a8] ; literal pool symbol address: __ZTI7CDXText
0000000000405b58	mov	x3, #0x0
0000000000405b5c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000405b60	mov	x1, x0
0000000000405b64	b	0x405b6c
0000000000405b68	mov	x1, #0x0
0000000000405b6c	mov	x0, x22
0000000000405b70	mov	x2, x21
0000000000405b74	mov	x3, x19
0000000000405b78	mov	x4, x20
0000000000405b7c	mov	w5, #0x0
0000000000405b80	bl	__ZN9CDXReader12BuildCDTitleEPK7CDXTextP4PagebP6CDTextb
0000000000405b84	mov	x0, x20
0000000000405b88	ldp	x29, x30, [sp, #0x50]
0000000000405b8c	ldp	x20, x19, [sp, #0x40]
0000000000405b90	ldp	x22, x21, [sp, #0x30]
0000000000405b94	ldp	x24, x23, [sp, #0x20]
0000000000405b98	add	sp, sp, #0x60
0000000000405b9c	ret
0000000000405ba0	mov	x19, x0
0000000000405ba4	mov	x0, x20
0000000000405ba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000405bac	mov	x0, x19
0000000000405bb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXReader::IsMDLV2000() const`

- **符号原名**：`__ZNK9CDXReader10IsMDLV2000Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
00000000003f0e34	add	x8, x0, #0x2e8
00000000003f0e38	ldrsb	w9, [x0, #0x2ff]
00000000003f0e3c	tbnz	w9, #0x1f, 0x3f0e90
00000000003f0e40	and	w9, w9, #0xff
00000000003f0e44	cmp	w9, #0x15
00000000003f0e48	b.eq	0x3f0f04
00000000003f0e4c	cmp	w9, #0x16
00000000003f0e50	b.ne	0x3f0f5c
00000000003f0e54	mov	x9, #0x6863
00000000003f0e58	movk	x9, #0x6d65, lsl #16
00000000003f0e5c	movk	x9, #0x6369, lsl #32
00000000003f0e60	movk	x9, #0x6c61, lsl #48
00000000003f0e64	ldp	x10, x11, [x8]
00000000003f0e68	eor	x9, x10, x9
00000000003f0e6c	mov	x10, #0x782f
00000000003f0e70	movk	x10, #0x6d2d, lsl #16
00000000003f0e74	movk	x10, #0x6c64, lsl #32
00000000003f0e78	movk	x10, #0x6d2d, lsl #48
00000000003f0e7c	eor	x10, x11, x10
00000000003f0e80	ldur	x8, [x8, #0xe]
00000000003f0e84	mov	x11, #0x6d2d
00000000003f0e88	movk	x11, #0x6c6f, lsl #16
00000000003f0e8c	b	0x3f0f3c
00000000003f0e90	ldr	x9, [x0, #0x2f0]
00000000003f0e94	cmp	x9, #0x15
00000000003f0e98	b.eq	0x3f0f00
00000000003f0e9c	cmp	x9, #0x16
00000000003f0ea0	b.ne	0x3f0f5c
00000000003f0ea4	ldr	x10, [x8]
00000000003f0ea8	mov	x11, #0x6863
00000000003f0eac	movk	x11, #0x6d65, lsl #16
00000000003f0eb0	movk	x11, #0x6369, lsl #32
00000000003f0eb4	movk	x11, #0x6c61, lsl #48
00000000003f0eb8	ldp	x12, x13, [x10]
00000000003f0ebc	eor	x11, x12, x11
00000000003f0ec0	mov	x12, #0x782f
00000000003f0ec4	movk	x12, #0x6d2d, lsl #16
00000000003f0ec8	movk	x12, #0x6c64, lsl #32
00000000003f0ecc	movk	x12, #0x6d2d, lsl #48
00000000003f0ed0	eor	x12, x13, x12
00000000003f0ed4	ldur	x10, [x10, #0xe]
00000000003f0ed8	mov	x13, #0x6d2d
00000000003f0edc	movk	x13, #0x6c6f, lsl #16
00000000003f0ee0	movk	x13, #0x6966, lsl #32
00000000003f0ee4	movk	x13, #0x656c, lsl #48
00000000003f0ee8	eor	x10, x10, x13
00000000003f0eec	orr	x11, x11, x12
00000000003f0ef0	orr	x10, x11, x10
00000000003f0ef4	cbz	x10, 0x3f0f64
00000000003f0ef8	cmp	x9, #0x15
00000000003f0efc	b.ne	0x3f0f5c
00000000003f0f00	ldr	x8, [x8]
00000000003f0f04	mov	x9, #0x6863
00000000003f0f08	movk	x9, #0x6d65, lsl #16
00000000003f0f0c	movk	x9, #0x6369, lsl #32
00000000003f0f10	movk	x9, #0x6c61, lsl #48
00000000003f0f14	ldp	x10, x11, [x8]
00000000003f0f18	eor	x9, x10, x9
00000000003f0f1c	mov	x10, #0x782f
00000000003f0f20	movk	x10, #0x6d2d, lsl #16
00000000003f0f24	movk	x10, #0x6c64, lsl #32
00000000003f0f28	movk	x10, #0x732d, lsl #48
00000000003f0f2c	eor	x10, x11, x10
00000000003f0f30	ldur	x8, [x8, #0xd]
00000000003f0f34	mov	x11, #0x2d6c
00000000003f0f38	movk	x11, #0x6473, lsl #16
00000000003f0f3c	movk	x11, #0x6966, lsl #32
00000000003f0f40	movk	x11, #0x656c, lsl #48
00000000003f0f44	eor	x8, x8, x11
00000000003f0f48	orr	x9, x9, x10
00000000003f0f4c	orr	x8, x9, x8
00000000003f0f50	cmp	x8, #0x0
00000000003f0f54	cset	w0, eq
00000000003f0f58	ret
00000000003f0f5c	mov	w0, #0x0
00000000003f0f60	ret
00000000003f0f64	mov	w0, #0x1
00000000003f0f68	ret
```

