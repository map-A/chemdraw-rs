# 类反汇编规范：`CDPlateBase`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：83

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDPlateBase::GetWidth() const` | 16 | Medium |
| `CDPlateBase::XNormalized() const` | 23 | Medium |
| `CDPlateBase::YNormalized() const` | 23 | Medium |
| `CDPlateBase::GetLaneVector() const` | 28 | Medium |
| `CDPlateBase::SetLanes(std::__1::vector<PlateLane*, std::__1::allocator<PlateLane*>> const&)` | 18 | Medium |
| `CDPlateBase::PreferToHitTags() const` | 2 | Trivial/Inline |
| `CDPlateBase::GetPos() const` | 13 | Medium |
| `CDPlateBase::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDPlateBase::Select()` | 1 | Trivial/Inline |
| `CDPlateBase::GetDistanceOnPlateBelowLane() const` | 16 | Medium |
| `CDPlateBase::GetShowScale() const` | 2 | Trivial/Inline |
| `CDPlateBase::GetHeight() const` | 16 | Medium |
| `CDPlateBase::CDPlateBase(Page const*)` | 38 | Complex |
| `CDPlateBase::~CDPlateBase()` | 38 | Complex |
| `CDPlateBase::~CDPlateBase()` | 1 | Trivial/Inline |
| `CDPlateBase::~CDPlateBase()` | 1 | Trivial/Inline |
| `CDPlateBase::IsLegalDistance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*) const` | 38 | Complex |
| `CDPlateBase::GetMaxID() const` | 20 | Medium |
| `CDPlateBase::Invalidate() const` | 22 | Medium |
| `CDPlateBase::Validate() const` | 27 | Medium |
| `CDPlateBase::HideTag(CDObjectTag*)` | 24 | Medium |
| `CDPlateBase::GetItemForTag(CDObjectTag*) const` | 17 | Medium |
| `CDPlateBase::RemoveTag(CDObjectTag*)` | 33 | Complex |
| `CDPlateBase::MoveLanes(int, int)` | 72 | Complex |
| `CDPlateBase::InsertLane(PlateLane*, int)` | 43 | Complex |
| `CDPlateBase::RemoveLane(PlateLane*)` | 127 | Complex |
| `CDPlateBase::LaneDelta() const` | 47 | Complex |
| `CDPlateBase::SetPos(cs::PointTemplate3D<double> const&)` | 74 | Complex |
| `CDPlateBase::WriteCDX(CdSelection const&, int&) const` | 123 | Complex |
| `CDPlateBase::SetPlateItemProperties(CdSelection const&, CDXPlateItemBase*, PlateItemBase const*, int&) const` | 104 | Complex |
| `CDPlateBase::GetOwnBounds() const` | 86 | Complex |
| `CDPlateBase::GetBoundsAsPoly() const` | 36 | Complex |
| `CDPlateBase::IsSubselectable(SubIndex const&) const` | 4 | Trivial/Inline |
| `CDPlateBase::GetDisplayObjectFromSubIndex(int) const` | 8 | Medium |
| `CDPlateBase::GetItemFromSubIndex(int) const` | 44 | Complex |
| `CDPlateBase::GetSelectionLogicalBounds() const` | 74 | Complex |
| `CDPlateBase::GetSelectionInkBounds() const` | 3 | Trivial/Inline |
| `CDPlateBase::DrawLassoOverlay(CwPortBase&) const` | 83 | Complex |
| `CDPlateBase::HighlightLane(ObjectHighlighterBase const&, int) const` | 28 | Medium |
| `CDPlateBase::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 94 | Complex |
| `CDPlateBase::GetTagBasisPos(CDObjectTag*)` | 83 | Complex |
| `CDPlateBase::GetLaneBase(int) const` | 56 | Complex |
| `CDPlateBase::LaneAxis() const` | 27 | Medium |
| `CDPlateBase::Delete()` | 190 | Complex |
| `CDPlateBase::GetLaneFromSubIndex(int) const` | 23 | Medium |
| `CDPlateBase::Near(cs::PointTemplate3D<double> const&) const` | 62 | Complex |
| `CDPlateBase::IsInPolygon(CwPoly const&) const` | 26 | Medium |
| `CDPlateBase::GetLanePoly(int) const` | 156 | Complex |
| `CDPlateBase::HighlightObject(ObjectHighlighterBase const&) const` | 446 | Complex |
| `CDPlateBase::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 4 | Trivial/Inline |
| `CDPlateBase::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 117 | Complex |
| `CDPlateBase::OnMouseClick(int, cs::PointTemplate3D<double> const&, bool)` | 135 | Complex |
| `CDPlateBase::SetShowBorders(bool)` | 28 | Medium |
| `CDPlateBase::SetTransparent(bool)` | 28 | Medium |
| `CDPlateBase::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 90 | Complex |
| `CDPlateBase::GetPlateBorder() const` | 41 | Complex |
| `CDPlateBase::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 349 | Complex |
| `CDPlateBase::Transform(cs::MatrixTemplate2D<double> const&)` | 17 | Medium |
| `CDPlateBase::Transform(cs::MatrixTemplate3D<double> const&)` | 80 | Complex |
| `CDPlateBase::TransformPlateOnly(cs::MatrixTemplate3D<double> const&)` | 79 | Complex |
| `CDPlateBase::TransformPlateOnly(cs::MatrixTemplate2D<double> const&)` | 15 | Medium |
| `CDPlateBase::ValidSetting(CDXDatumID) const` | 13 | Medium |
| `CDPlateBase::SetColor(CDColor const&)` | 139 | Complex |
| `CDPlateBase::GetSelectedColorSet() const` | 106 | Complex |
| `CDPlateBase::SetPaletteTool() const` | 13 | Medium |
| `CDPlateBase::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)` | 47 | Complex |
| `CDPlateBase::SetShowScale(bool, NumericScale*, bool, double, bool, int, int, bool, bool)` | 64 | Complex |
| `CDPlateBase::SetShowScale(bool)` | 37 | Complex |
| `CDPlateBase::GetLaneNumFromSubIndex(int) const` | 5 | Medium |
| `CDPlateBase::GetLaneNum(PlateLane const*) const` | 15 | Medium |
| `CDPlateBase::ConstraintMinimumSize()` | 139 | Complex |
| `CDPlateBase::GetMinimumWidth() const` | 39 | Complex |
| `CDPlateBase::IsPlateItem(SubIndex&) const` | 14 | Medium |
| `CDPlateBase::IsSubObjectSelected(int) const` | 44 | Complex |
| `CDPlateBase::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 36 | Complex |
| `CDPlateBase::GetItemNumberFromSubIndex(int) const` | 5 | Medium |
| `CDPlateBase::GetItemSideFromSubIndex(int) const` | 6 | Medium |
| `CDPlateBase::IsHittingMarker(int) const` | 6 | Medium |
| `CDPlateBase::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 50 | Complex |
| `CDPlateBase::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 38 | Complex |
| `CDPlateBase::DrawGraphic(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDPlateBase::DrawGraphics(CwPortBase&) const` | 1 | Trivial/Inline |
| `CDPlateBase::GetDistanceOnPlateAboveLane() const` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDPlateBase::HighlightObject(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK11CDPlateBase15HighlightObjectERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：446 行

```asm
000000000033e4b8	sub	sp, sp, #0x1a0
000000000033e4bc	stp	d11, d10, [sp, #0x140]
000000000033e4c0	stp	d9, d8, [sp, #0x150]
000000000033e4c4	stp	x24, x23, [sp, #0x160]
000000000033e4c8	stp	x22, x21, [sp, #0x170]
000000000033e4cc	stp	x20, x19, [sp, #0x180]
000000000033e4d0	stp	x29, x30, [sp, #0x190]
000000000033e4d4	add	x29, sp, #0x190
000000000033e4d8	mov	x19, x1
000000000033e4dc	mov	x20, x0
000000000033e4e0	ldr	x8, [x0]
000000000033e4e4	ldr	x8, [x8, #0x70]
000000000033e4e8	blr	x8
000000000033e4ec	mov	x23, x0
000000000033e4f0	bl	__Z14GetCurrentToolv
000000000033e4f4	mov	x21, x0
000000000033e4f8	ldr	x8, [x20]
000000000033e4fc	ldr	x8, [x8, #0x508]
000000000033e500	mov	x0, x20
000000000033e504	blr	x8
000000000033e508	cmp	w21, #0x6
000000000033e50c	b.eq	0x33e528
000000000033e510	cmp	w21, w0
000000000033e514	b.eq	0x33e528
000000000033e518	cmp	w21, #0x5
000000000033e51c	b.ne	0x33e580
000000000033e520	cmp	w23, #0x100
000000000033e524	b.lt	0x33e580
000000000033e528	sub	w8, w23, #0x1
000000000033e52c	cmp	w8, #0xb
000000000033e530	b.hi	0x33e5e8
000000000033e534	adrp	x9, 601 ; 0x597000
000000000033e538	add	x9, x9, #0x54b
000000000033e53c	adr	x10, #16
000000000033e540	ldrb	w11, [x9, x8]
000000000033e544	add	x10, x10, x11, lsl #2
000000000033e548	br	x10
000000000033e54c	add	x1, x20, #0x110
000000000033e550	add	x2, x20, #0x128
000000000033e554	ldr	x8, [x19]
000000000033e558	ldr	x9, [x8, #0x30]
000000000033e55c	sub	x8, x29, #0x88
000000000033e560	mov	x0, x19
000000000033e564	mov	w3, #0x0
000000000033e568	mov	w4, #0x0
000000000033e56c	blr	x9
000000000033e570	ldur	x0, [x29, #-0x88]
000000000033e574	cbz	x0, 0x33e978
000000000033e578	stur	x0, [x29, #-0x80]
000000000033e57c	b	0x33e974
000000000033e580	ldr	x8, [x20]
000000000033e584	ldr	x9, [x8, #0x378]
000000000033e588	sub	x8, x29, #0x70
000000000033e58c	mov	x0, x20
000000000033e590	blr	x9
000000000033e594	adrp	x0, 727 ; 0x615000
000000000033e598	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
000000000033e59c	bl	__Z14GetPrefIntegerPKc
000000000033e5a0	mov	x21, x0
000000000033e5a4	mov	x0, x20
000000000033e5a8	bl	__ZNK8CDObject8GetScaleEv
000000000033e5ac	scvtf	d0, w21
000000000033e5b0	ldr	d1, [x0, #0x8]
000000000033e5b4	fmul	d0, d1, d0
000000000033e5b8	sub	x0, x29, #0x70
000000000033e5bc	fmov	d1, d0
000000000033e5c0	bl	__ZN6CwPoly7InflateEdd
000000000033e5c4	ldr	x8, [x19]
000000000033e5c8	ldr	x8, [x8, #0x70]
000000000033e5cc	sub	x1, x29, #0x70
000000000033e5d0	mov	x0, x19
000000000033e5d4	blr	x8
000000000033e5d8	ldur	x0, [x29, #-0x70]
000000000033e5dc	cbz	x0, 0x33e978
000000000033e5e0	stur	x0, [x29, #-0x68]
000000000033e5e4	b	0x33e974
000000000033e5e8	add	x21, x20, #0x128
000000000033e5ec	cmp	w23, #0x21
000000000033e5f0	b.eq	0x33e8ac
000000000033e5f4	cmp	w23, #0x22
000000000033e5f8	b.ne	0x33e6c8
000000000033e5fc	ldr	d0, [x20, #0x168]
000000000033e600	ldr	d1, [x20, #0x120]
000000000033e604	fsub	d8, d0, d1
000000000033e608	ldr	x8, [x20]
000000000033e60c	ldr	x8, [x8, #0x4a0]
000000000033e610	ldr	q0, [x21, #0x30]
000000000033e614	ldr	q1, [x20, #0x110]
000000000033e618	fsub.2d	v0, v0, v1
000000000033e61c	str	q0, [sp, #0x30]
000000000033e620	mov	x0, x20
000000000033e624	blr	x8
000000000033e628	ldr	q1, [sp, #0x30]
000000000033e62c	fmul.2d	v1, v1, v0[0]
000000000033e630	fmul	d0, d8, d0
000000000033e634	ldr	q2, [x20, #0x110]
000000000033e638	fadd.2d	v1, v1, v2
000000000033e63c	ldr	d3, [x20, #0x120]
000000000033e640	fadd	d0, d0, d3
000000000033e644	stur	q1, [x29, #-0x70]
000000000033e648	stur	d0, [x29, #-0x60]
000000000033e64c	ldr	d0, [x20, #0x168]
000000000033e650	fsub	d8, d0, d3
000000000033e654	ldr	x8, [x20]
000000000033e658	ldr	x8, [x8, #0x4a0]
000000000033e65c	ldr	q0, [x21, #0x30]
000000000033e660	fsub.2d	v0, v0, v2
000000000033e664	str	q0, [sp, #0x30]
000000000033e668	mov	x0, x20
000000000033e66c	blr	x8
000000000033e670	ldr	q1, [sp, #0x30]
000000000033e674	fmul.2d	v1, v1, v0[0]
000000000033e678	fmul	d0, d8, d0
000000000033e67c	ldr	q2, [x21]
000000000033e680	fadd.2d	v1, v1, v2
000000000033e684	ldr	d2, [x20, #0x138]
000000000033e688	fadd	d0, d0, d2
000000000033e68c	str	q1, [sp, #0x90]
000000000033e690	str	d0, [sp, #0xa0]
000000000033e694	ldr	x8, [x19]
000000000033e698	ldr	x9, [x8, #0x30]
000000000033e69c	add	x8, sp, #0x78
000000000033e6a0	sub	x1, x29, #0x70
000000000033e6a4	add	x2, sp, #0x90
000000000033e6a8	mov	x0, x19
000000000033e6ac	mov	w3, #0x0
000000000033e6b0	mov	w4, #0x0
000000000033e6b4	blr	x9
000000000033e6b8	ldr	x0, [sp, #0x78]
000000000033e6bc	cbz	x0, 0x33e978
000000000033e6c0	str	x0, [sp, #0x80]
000000000033e6c4	b	0x33e974
000000000033e6c8	cmp	w23, #0x100
000000000033e6cc	b.lt	0x33e978
000000000033e6d0	ldr	x8, [x20]
000000000033e6d4	ldr	x8, [x8, #0x4e0]
000000000033e6d8	mov	x0, x20
000000000033e6dc	mov	x1, x23
000000000033e6e0	blr	x8
000000000033e6e4	ldp	x8, x9, [x20, #0xf8]
000000000033e6e8	cmp	x8, x9
000000000033e6ec	b.eq	0x33e978
000000000033e6f0	mov	x21, x0
000000000033e6f4	tbnz	w0, #0x1f, 0x33e978
000000000033e6f8	sub	x8, x9, x8
000000000033e6fc	lsr	x8, x8, #3
000000000033e700	cmp	w21, w8
000000000033e704	b.ge	0x33e978
000000000033e708	ldr	x8, [x20]
000000000033e70c	ldr	x8, [x8, #0x4e8]
000000000033e710	mov	x0, x20
000000000033e714	mov	x1, x23
000000000033e718	blr	x8
000000000033e71c	tbnz	w0, #0x1f, 0x33e998
000000000033e720	mov	x0, x20
000000000033e724	mov	x1, x23
000000000033e728	bl	__ZNK11CDPlateBase19GetItemFromSubIndexEi
000000000033e72c	cbz	x0, 0x33e978
000000000033e730	mov	x21, x0
000000000033e734	add	x8, sp, #0x90
000000000033e738	bl	__ZNK13PlateItemBase15GetActualCenterEv
000000000033e73c	ldr	x8, [x20]
000000000033e740	ldr	x8, [x8, #0x4f0]
000000000033e744	mov	x0, x20
000000000033e748	mov	x1, x23
000000000033e74c	blr	x8
000000000033e750	subs	w8, w0, #0x1
000000000033e754	b.lt	0x33e9c4
000000000033e758	mov	x22, x0
000000000033e75c	scvtf	d8, w8
000000000033e760	ldp	d0, d1, [x20, #0x158]
000000000033e764	ldp	d2, d3, [x20, #0x110]
000000000033e768	fsub	d0, d2, d0
000000000033e76c	fsub	d1, d1, d3
000000000033e770	bl	0x575b54 ; symbol stub for: _atan2
000000000033e774	adrp	x8, 586 ; 0x588000
000000000033e778	ldr	d1, [x8, #0x558]
000000000033e77c	fmadd	d8, d8, d1, d0
000000000033e780	mov	x0, x21
000000000033e784	bl	__ZNK13PlateItemBase14GetActualWidthEv
000000000033e788	str	q0, [sp, #0x30]
000000000033e78c	mov	x0, x21
000000000033e790	bl	__ZNK13PlateItemBase15GetActualHeightEv
000000000033e794	ldr	d1, [x21, #0x40]
000000000033e798	fcmp	d1, #0.0
000000000033e79c	str	q0, [sp, #0x20]
000000000033e7a0	b.eq	0x33ea48
000000000033e7a4	fadd	d9, d1, d1
000000000033e7a8	mov	x0, x20
000000000033e7ac	bl	__ZNK8CDObject14GetPropLineWidEv
000000000033e7b0	ldr	q1, [sp, #0x30]
000000000033e7b4	fmadd	d1, d9, d0, d1
000000000033e7b8	str	q1, [sp, #0x30]
000000000033e7bc	ldr	d0, [x21, #0x40]
000000000033e7c0	fadd	d9, d0, d0
000000000033e7c4	mov	x0, x20
000000000033e7c8	bl	__ZNK8CDObject14GetPropLineWidEv
000000000033e7cc	ldr	q1, [sp, #0x20]
000000000033e7d0	fmadd	d1, d9, d0, d1
000000000033e7d4	b	0x33ea78
000000000033e7d8	add	x1, x20, #0x128
000000000033e7dc	add	x2, x20, #0x140
000000000033e7e0	ldr	x8, [x19]
000000000033e7e4	ldr	x9, [x8, #0x30]
000000000033e7e8	sub	x8, x29, #0xa0
000000000033e7ec	mov	x0, x19
000000000033e7f0	mov	w3, #0x0
000000000033e7f4	mov	w4, #0x0
000000000033e7f8	blr	x9
000000000033e7fc	ldur	x0, [x29, #-0xa0]
000000000033e800	cbz	x0, 0x33e978
000000000033e804	stur	x0, [x29, #-0x98]
000000000033e808	b	0x33e974
000000000033e80c	add	x1, x20, #0x128
000000000033e810	b	0x33e890
000000000033e814	add	x1, x20, #0x158
000000000033e818	add	x2, x20, #0x140
000000000033e81c	ldr	x8, [x19]
000000000033e820	ldr	x9, [x8, #0x30]
000000000033e824	sub	x8, x29, #0xb8
000000000033e828	mov	x0, x19
000000000033e82c	mov	w3, #0x0
000000000033e830	mov	w4, #0x0
000000000033e834	blr	x9
000000000033e838	ldur	x0, [x29, #-0xb8]
000000000033e83c	cbz	x0, 0x33e978
000000000033e840	stur	x0, [x29, #-0xb0]
000000000033e844	b	0x33e974
000000000033e848	add	x1, x20, #0x140
000000000033e84c	b	0x33e890
000000000033e850	add	x1, x20, #0x110
000000000033e854	add	x2, x20, #0x158
000000000033e858	ldr	x8, [x19]
000000000033e85c	ldr	x9, [x8, #0x30]
000000000033e860	add	x8, sp, #0xc0
000000000033e864	mov	x0, x19
000000000033e868	mov	w3, #0x0
000000000033e86c	mov	w4, #0x0
000000000033e870	blr	x9
000000000033e874	ldr	x0, [sp, #0xc0]
000000000033e878	cbz	x0, 0x33e978
000000000033e87c	str	x0, [sp, #0xc8]
000000000033e880	b	0x33e974
000000000033e884	add	x1, x20, #0x110
000000000033e888	b	0x33e890
000000000033e88c	add	x1, x20, #0x158
000000000033e890	ldr	x8, [x19]
000000000033e894	ldr	x9, [x8, #0x28]
000000000033e898	sub	x8, x29, #0x70
000000000033e89c	movi	d0, #0000000000000000
; ... (truncated 196 instructions)
```

### `CDPlateBase::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK11CDPlateBase15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：349 行

```asm
000000000033f29c	stp	d15, d14, [sp, #-0xa0]!
000000000033f2a0	stp	d13, d12, [sp, #0x10]
000000000033f2a4	stp	d11, d10, [sp, #0x20]
000000000033f2a8	stp	d9, d8, [sp, #0x30]
000000000033f2ac	stp	x28, x27, [sp, #0x40]
000000000033f2b0	stp	x26, x25, [sp, #0x50]
000000000033f2b4	stp	x24, x23, [sp, #0x60]
000000000033f2b8	stp	x22, x21, [sp, #0x70]
000000000033f2bc	stp	x20, x19, [sp, #0x80]
000000000033f2c0	stp	x29, x30, [sp, #0x90]
000000000033f2c4	add	x29, sp, #0x90
000000000033f2c8	sub	sp, sp, #0x1c0
000000000033f2cc	mov	x19, x1
000000000033f2d0	mov	x20, x0
000000000033f2d4	bl	__ZNK8CDObject18GetInternToleranceEv
000000000033f2d8	fmov	d8, d0
000000000033f2dc	ldr	x8, [x20]
000000000033f2e0	ldr	x9, [x8, #0x1d0]
000000000033f2e4	sub	x8, x29, #0xb8
000000000033f2e8	mov	x0, x20
000000000033f2ec	blr	x9
000000000033f2f0	ldr	d0, [x19]
000000000033f2f4	ldur	d1, [x29, #-0xb0]
000000000033f2f8	adrp	x8, 585 ; 0x588000
000000000033f2fc	ldr	d10, [x8, #0x3a0]
000000000033f300	fadd	d2, d0, d10
000000000033f304	fcmp	d1, d2
000000000033f308	b.hi	0x33f768
000000000033f30c	ldur	d1, [x29, #-0xa0]
000000000033f310	fadd	d1, d1, d10
000000000033f314	fcmp	d1, d0
000000000033f318	b.le	0x33f768
000000000033f31c	ldr	d1, [x19, #0x8]
000000000033f320	ldur	d2, [x29, #-0xb8]
000000000033f324	fadd	d3, d1, d10
000000000033f328	fcmp	d2, d3
000000000033f32c	b.hi	0x33f768
000000000033f330	ldur	d2, [x29, #-0xa8]
000000000033f334	fadd	d2, d2, d10
000000000033f338	fcmp	d2, d1
000000000033f33c	b.le	0x33f768
000000000033f340	stp	d0, d1, [x29, #-0xd0]
000000000033f344	ldr	d0, [x19, #0x10]
000000000033f348	stur	d0, [x29, #-0xc0]
000000000033f34c	ldr	q0, [x20, #0x110]
000000000033f350	stur	q0, [x29, #-0xf0]
000000000033f354	ldr	d0, [x20, #0x120]
000000000033f358	stur	d0, [x29, #-0xe0]
000000000033f35c	sub	x0, x29, #0xd0
000000000033f360	sub	x1, x29, #0xf0
000000000033f364	fmov	d0, d8
000000000033f368	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000033f36c	tbz	w0, #0x0, 0x33f378
000000000033f370	mov	w22, #0x9
000000000033f374	b	0x33f76c
000000000033f378	add	x21, x20, #0x128
000000000033f37c	ldr	q0, [x19]
000000000033f380	str	q0, [sp, #0x140]
000000000033f384	ldr	d0, [x19, #0x10]
000000000033f388	str	d0, [sp, #0x150]
000000000033f38c	ldr	q0, [x21]
000000000033f390	str	q0, [sp, #0x120]
000000000033f394	ldr	d0, [x20, #0x138]
000000000033f398	str	d0, [sp, #0x130]
000000000033f39c	add	x0, sp, #0x140
000000000033f3a0	add	x1, sp, #0x120
000000000033f3a4	fmov	d0, d8
000000000033f3a8	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000033f3ac	tbz	w0, #0x0, 0x33f3b8
000000000033f3b0	mov	w22, #0x3
000000000033f3b4	b	0x33f76c
000000000033f3b8	ldr	q0, [x19]
000000000033f3bc	str	q0, [sp, #0x100]
000000000033f3c0	ldr	d0, [x19, #0x10]
000000000033f3c4	str	d0, [sp, #0x110]
000000000033f3c8	ldr	q0, [x20, #0x140]
000000000033f3cc	str	q0, [sp, #0xe0]
000000000033f3d0	ldr	d0, [x20, #0x150]
000000000033f3d4	str	d0, [sp, #0xf0]
000000000033f3d8	add	x0, sp, #0x100
000000000033f3dc	add	x1, sp, #0xe0
000000000033f3e0	fmov	d0, d8
000000000033f3e4	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000033f3e8	tbz	w0, #0x0, 0x33f3f4
000000000033f3ec	mov	w22, #0x6
000000000033f3f0	b	0x33f76c
000000000033f3f4	ldr	q0, [x19]
000000000033f3f8	str	q0, [sp, #0xc0]
000000000033f3fc	ldr	d0, [x19, #0x10]
000000000033f400	str	d0, [sp, #0xd0]
000000000033f404	mov	x22, x21
000000000033f408	ldr	q0, [x22, #0x30]!
000000000033f40c	str	q0, [sp, #0xa0]
000000000033f410	ldr	d0, [x20, #0x168]
000000000033f414	str	d0, [sp, #0xb0]
000000000033f418	add	x0, sp, #0xc0
000000000033f41c	add	x1, sp, #0xa0
000000000033f420	fmov	d0, d8
000000000033f424	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000033f428	tbz	w0, #0x0, 0x33f434
000000000033f42c	mov	w22, #0xc
000000000033f430	b	0x33f76c
000000000033f434	fmul	d9, d8, d8
000000000033f438	add	x23, x20, #0x140
000000000033f43c	mov	x0, x19
000000000033f440	mov	x1, x21
000000000033f444	mov	x2, x23
000000000033f448	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
000000000033f44c	fcmp	d0, d9
000000000033f450	b.ls	0x33f7a0
000000000033f454	add	x24, x20, #0x110
000000000033f458	mov	x0, x19
000000000033f45c	mov	x1, x24
000000000033f460	mov	x2, x22
000000000033f464	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
000000000033f468	fcmp	d0, d9
000000000033f46c	b.ls	0x33f7a8
000000000033f470	mov	x0, x19
000000000033f474	mov	x1, x24
000000000033f478	mov	x2, x21
000000000033f47c	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
000000000033f480	fcmp	d0, d9
000000000033f484	b.ls	0x33f7b0
000000000033f488	mov	x0, x19
000000000033f48c	mov	x1, x22
000000000033f490	mov	x2, x23
000000000033f494	bl	__ZN2cs26DistSquaredToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
000000000033f498	fcmp	d0, d9
000000000033f49c	b.ls	0x33f7b8
000000000033f4a0	ldp	x24, x8, [x20, #0xf8]
000000000033f4a4	cmp	x24, x8
000000000033f4a8	b.eq	0x33f768
000000000033f4ac	mov	w21, #0x0
000000000033f4b0	mov	w8, #-0x1
000000000033f4b4	str	w8, [sp, #0xc]
000000000033f4b8	adrp	x8, 585 ; 0x588000
000000000033f4bc	ldr	d11, [x8, #0x548]
000000000033f4c0	adrp	x8, 585 ; 0x588000
000000000033f4c4	ldr	d12, [x8, #0x538]
000000000033f4c8	mov	w26, #0x101
000000000033f4cc	movk	w26, #0xa, lsl #16
000000000033f4d0	mov	w27, #-0xa0000
000000000033f4d4	fmov	d13, #4.00000000
000000000033f4d8	adrp	x8, 587 ; 0x58a000
000000000033f4dc	ldr	d14, [x8, #0xa90]
000000000033f4e0	add	x8, sp, #0x80
000000000033f4e4	mov	x0, x20
000000000033f4e8	mov	x1, x21
000000000033f4ec	bl	__ZNK11CDPlateBase11GetLanePolyEi
000000000033f4f0	mov	x0, x20
000000000033f4f4	bl	__ZNK8CDObject18GetInternToleranceEv
000000000033f4f8	add	x0, sp, #0x80
000000000033f4fc	fmov	d1, d0
000000000033f500	bl	__ZN6CwPoly7InflateEdd
000000000033f504	ldr	w8, [sp, #0xc]
000000000033f508	tbz	w8, #0x1f, 0x33f528
000000000033f50c	ldp	d0, d1, [x19]
000000000033f510	add	x0, sp, #0x80
000000000033f514	bl	__ZNK6CwPoly8IsInsideEdd
000000000033f518	cmp	w0, #0x0
000000000033f51c	ldr	w8, [sp, #0xc]
000000000033f520	csel	w8, w21, w8, ne
000000000033f524	str	w8, [sp, #0xc]
000000000033f528	add	x8, sp, #0x60
000000000033f52c	mov	x0, x20
000000000033f530	mov	x1, x21
000000000033f534	bl	__ZNK11CDPlateBase11GetLaneBaseEi
000000000033f538	add	x8, sp, #0x30
000000000033f53c	mov	x0, x20
000000000033f540	bl	__ZNK11CDPlateBase8LaneAxisEv
000000000033f544	ldr	d0, [sp, #0x70]
000000000033f548	ldr	d1, [sp, #0x40]
000000000033f54c	fadd	d0, d0, d1
000000000033f550	ldr	q1, [sp, #0x60]
000000000033f554	ldr	q2, [sp, #0x30]
000000000033f558	fadd.2d	v1, v1, v2
000000000033f55c	str	q1, [sp, #0x10]
000000000033f560	str	d0, [sp, #0x20]
000000000033f564	add	x8, sp, #0x48
000000000033f568	add	x1, sp, #0x60
000000000033f56c	add	x2, sp, #0x10
000000000033f570	mov	x0, x19
000000000033f574	mov	w3, #0x0
000000000033f578	mov	w4, #0x0
000000000033f57c	bl	__ZN2cs20NearestPointOnLine2DINS_15PointTemplate3DIdEEEET_RKS3_S5_S5_bb
000000000033f580	ldp	d0, d1, [x20, #0x158]
000000000033f584	ldp	d2, d3, [x20, #0x110]
000000000033f588	fsub	d0, d2, d0
000000000033f58c	fsub	d1, d1, d3
000000000033f590	bl	0x575b54 ; symbol stub for: _atan2
000000000033f594	fmov	d9, d0
000000000033f598	ldr	x8, [x24]
000000000033f59c	ldp	x25, x8, [x8, #0x10]
000000000033f5a0	mov	x28, x26
000000000033f5a4	cmp	x25, x8
000000000033f5a8	b.eq	0x33f674
000000000033f5ac	ldr	x8, [x25]
000000000033f5b0	ldr	x0, [x8, #0x18]
000000000033f5b4	cbz	x0, 0x33f618
000000000033f5b8	ldrb	w8, [x0, #0x3c]
000000000033f5bc	cbz	w8, 0x33f618
000000000033f5c0	add	x8, sp, #0x10
000000000033f5c4	bl	__ZNK6CDText12GetOwnBoundsEv
000000000033f5c8	mov	x0, x20
000000000033f5cc	bl	__ZNK8CDObject18GetInternToleranceEv
000000000033f5d0	ldp	d2, d1, [sp, #0x10]
000000000033f5d4	fsub	d3, d1, d0
000000000033f5d8	fsub	d2, d2, d0
000000000033f5dc	ldr	d1, [sp, #0x28]
000000000033f5e0	fadd	d4, d0, d1
000000000033f5e4	ldp	d5, d1, [x19]
000000000033f5e8	fadd	d6, d5, d10
000000000033f5ec	fadd	d4, d4, d10
000000000033f5f0	fadd	d7, d1, d10
000000000033f5f4	fcmp	d3, d6
000000000033f5f8	fccmp	d4, d5, #0x4, ls
000000000033f5fc	fccmp	d2, d7, #0x2, gt
000000000033f600	b.hi	0x33f618
000000000033f604	ldr	d2, [sp, #0x20]
000000000033f608	fadd	d0, d0, d2
000000000033f60c	fadd	d0, d0, d10
000000000033f610	fcmp	d0, d1
000000000033f614	b.gt	0x33f75c
000000000033f618	add	w1, w28, w27
000000000033f61c	ldr	x8, [x20]
000000000033f620	ldr	x8, [x8, #0x500]
000000000033f624	mov	x0, x20
000000000033f628	blr	x8
000000000033f62c	mov	x23, x0
000000000033f630	cbz	x0, 0x33f660
000000000033f634	ldr	x8, [x23]
000000000033f638	ldr	x8, [x8, #0xc0]
000000000033f63c	mov	x0, x23
000000000033f640	blr	x8
000000000033f644	cbz	w0, 0x33f660
000000000033f648	ldr	x8, [x23]
000000000033f64c	ldr	x8, [x8, #0x280]
000000000033f650	mov	x0, x23
000000000033f654	mov	x1, x19
000000000033f658	blr	x8
000000000033f65c	cbnz	w0, 0x33f6a8
000000000033f660	add	x25, x25, #0x8
000000000033f664	ldr	x8, [x24]
000000000033f668	ldr	x8, [x8, #0x18]
000000000033f66c	add	w28, w28, #0x1
000000000033f670	b	0x33f5a4
000000000033f674	mov	w23, #0x1
000000000033f678	ldr	x0, [sp, #0x80]
000000000033f67c	cbz	x0, 0x33f688
000000000033f680	str	x0, [sp, #0x88]
; ... (truncated 99 instructions)
```

### `CDPlateBase::Delete()`

- **符号原名**：`__ZN11CDPlateBase6DeleteEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：190 行

```asm
000000000033dd94	sub	sp, sp, #0x50
000000000033dd98	stp	x22, x21, [sp, #0x20]
000000000033dd9c	stp	x20, x19, [sp, #0x30]
000000000033dda0	stp	x29, x30, [sp, #0x40]
000000000033dda4	add	x29, sp, #0x40
000000000033dda8	mov	x19, x0
000000000033ddac	bl	__ZNK8CDObject9IsUndoingEv
000000000033ddb0	tbnz	w0, #0x0, 0x33df68
000000000033ddb4	ldr	x8, [x19, #0x18]
000000000033ddb8	cbnz	x8, 0x33ddc4
000000000033ddbc	ldrb	w8, [x19, #0x20]
000000000033ddc0	cbz	w8, 0x33df84
000000000033ddc4	ldr	x8, [x19]
000000000033ddc8	ldr	x8, [x8, #0xd8]
000000000033ddcc	mov	x0, x19
000000000033ddd0	blr	x8
000000000033ddd4	ldr	x8, [x0, #0x10]
000000000033ddd8	cbz	x8, 0x33df68
000000000033dddc	ldr	x8, [x19]
000000000033dde0	ldr	x8, [x8, #0x1c0]
000000000033dde4	mov	x0, x19
000000000033dde8	blr	x8
000000000033ddec	ldr	x8, [x19]
000000000033ddf0	ldr	x8, [x8, #0xd8]
000000000033ddf4	mov	x0, x19
000000000033ddf8	blr	x8
000000000033ddfc	ldr	x8, [x0, #0x10]
000000000033de00	cbz	x8, 0x33df68
000000000033de04	mov	w21, #0x0
000000000033de08	ldr	x8, [x19]
000000000033de0c	ldr	x8, [x8, #0xd8]
000000000033de10	mov	x0, x19
000000000033de14	blr	x8
000000000033de18	ldr	x9, [x0, #0x8]!
000000000033de1c	cbz	x9, 0x33de30
000000000033de20	mov	x8, x9
000000000033de24	ldr	x9, [x9, #0x8]
000000000033de28	cbnz	x9, 0x33de20
000000000033de2c	b	0x33de44
000000000033de30	ldr	x8, [x0, #0x10]
000000000033de34	ldr	x9, [x8]
000000000033de38	cmp	x9, x0
000000000033de3c	mov	x0, x8
000000000033de40	b.eq	0x33de30
000000000033de44	ldr	w20, [x8, #0x1c]
000000000033de48	mov	x0, x19
000000000033de4c	mov	x1, x20
000000000033de50	bl	__ZNK11CDPlateBase19GetItemFromSubIndexEi
000000000033de54	cbz	x0, 0x33deac
000000000033de58	ldp	x8, x9, [x19, #0xf8]
000000000033de5c	cmp	x8, x9
000000000033de60	b.eq	0x33df04
000000000033de64	mov	x1, x0
000000000033de68	ldr	x0, [x8]
000000000033de6c	ldp	x11, x10, [x0, #0x10]
000000000033de70	cmp	x11, x10
000000000033de74	b.eq	0x33de94
000000000033de78	ldr	x12, [x11]
000000000033de7c	cmp	x12, x1
000000000033de80	b.eq	0x33de94
000000000033de84	add	x11, x11, #0x8
000000000033de88	cmp	x11, x10
000000000033de8c	b.ne	0x33de78
000000000033de90	mov	x11, x10
000000000033de94	cmp	x11, x10
000000000033de98	b.ne	0x33defc
000000000033de9c	add	x8, x8, #0x8
000000000033dea0	cmp	x8, x9
000000000033dea4	b.ne	0x33de68
000000000033dea8	b	0x33df04
000000000033deac	ldr	x8, [x19]
000000000033deb0	ldr	x8, [x8, #0x4e0]
000000000033deb4	mov	x0, x19
000000000033deb8	mov	x1, x20
000000000033debc	blr	x8
000000000033dec0	ldp	x8, x9, [x19, #0xf8]
000000000033dec4	cmp	x8, x9
000000000033dec8	b.eq	0x33df04
000000000033decc	tbnz	w0, #0x1f, 0x33df04
000000000033ded0	sub	x9, x9, x8
000000000033ded4	lsr	x9, x9, #3
000000000033ded8	cmp	w0, w9
000000000033dedc	b.ge	0x33df04
000000000033dee0	ldr	x1, [x8, w0, uxtw #3]
000000000033dee4	cbz	x1, 0x33df04
000000000033dee8	ldr	x8, [x19]
000000000033deec	ldr	x8, [x8, #0x4d0]
000000000033def0	mov	x0, x19
000000000033def4	blr	x8
000000000033def8	b	0x33df00
000000000033defc	bl	__ZN9PlateLane10RemoveItemEP13PlateItemBase
000000000033df00	mov	w21, #0x1
000000000033df04	mov	x0, sp
000000000033df08	mov	x1, x20
000000000033df0c	bl	__ZN8SubIndexC2Ei
000000000033df10	ldr	x8, [x19]
000000000033df14	ldr	x8, [x8, #0x18]
000000000033df18	mov	x1, sp
000000000033df1c	mov	x0, x19
000000000033df20	mov	w2, #0x0
000000000033df24	blr	x8
000000000033df28	ldr	x1, [sp, #0x8]
000000000033df2c	mov	x0, sp
000000000033df30	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000033df34	ldr	x8, [x19]
000000000033df38	ldr	x8, [x8, #0xd8]
000000000033df3c	mov	x0, x19
000000000033df40	blr	x8
000000000033df44	ldr	x8, [x0, #0x10]
000000000033df48	cbnz	x8, 0x33de08
000000000033df4c	tbz	w21, #0x0, 0x33df68
000000000033df50	ldr	x8, [x19]
000000000033df54	ldr	x8, [x8, #0x10]
000000000033df58	mov	x0, x19
000000000033df5c	mov	w1, #0x0
000000000033df60	blr	x8
000000000033df64	b	0x33df70
000000000033df68	mov	x0, x19
000000000033df6c	bl	__ZN8CDObject6DeleteEv
000000000033df70	ldp	x29, x30, [sp, #0x40]
000000000033df74	ldp	x20, x19, [sp, #0x30]
000000000033df78	ldp	x22, x21, [sp, #0x20]
000000000033df7c	add	sp, sp, #0x50
000000000033df80	ret
000000000033df84	ldr	x8, [x19]
000000000033df88	ldr	x8, [x8, #0x70]
000000000033df8c	mov	x0, x19
000000000033df90	blr	x8
000000000033df94	mov	x21, x0
000000000033df98	ldr	x8, [x19]
000000000033df9c	ldr	x8, [x8, #0x4e0]
000000000033dfa0	mov	x0, x19
000000000033dfa4	mov	x1, x21
000000000033dfa8	blr	x8
000000000033dfac	ldp	x8, x9, [x19, #0xf8]
000000000033dfb0	cmp	x8, x9
000000000033dfb4	b.eq	0x33ddc4
000000000033dfb8	mov	x20, x0
000000000033dfbc	tbnz	w0, #0x1f, 0x33ddc4
000000000033dfc0	sub	x8, x9, x8
000000000033dfc4	lsr	x8, x8, #3
000000000033dfc8	cmp	w20, w8
000000000033dfcc	b.ge	0x33ddc4
000000000033dfd0	ldr	x8, [x19]
000000000033dfd4	ldr	x8, [x8, #0x1c0]
000000000033dfd8	mov	x0, x19
000000000033dfdc	blr	x8
000000000033dfe0	mov	x0, x19
000000000033dfe4	mov	x1, x21
000000000033dfe8	bl	__ZNK11CDPlateBase19GetItemFromSubIndexEi
000000000033dfec	ldp	x8, x9, [x19, #0xf8]
000000000033dff0	cbz	x0, 0x33e030
000000000033dff4	mov	x1, x0
000000000033dff8	cmp	x8, x9
000000000033dffc	b.eq	0x33e018
000000000033e000	sub	x9, x9, x8
000000000033e004	lsr	x9, x9, #3
000000000033e008	cmp	w20, w9
000000000033e00c	b.ge	0x33e018
000000000033e010	ldr	x0, [x8, w20, uxtw #3]
000000000033e014	b	0x33e01c
000000000033e018	mov	x0, #0x0
000000000033e01c	ldp	x29, x30, [sp, #0x40]
000000000033e020	ldp	x20, x19, [sp, #0x30]
000000000033e024	ldp	x22, x21, [sp, #0x20]
000000000033e028	add	sp, sp, #0x50
000000000033e02c	b	__ZN9PlateLane10RemoveItemEP13PlateItemBase
000000000033e030	cmp	x8, x9
000000000033e034	b.eq	0x33e050
000000000033e038	sub	x9, x9, x8
000000000033e03c	lsr	x9, x9, #3
000000000033e040	cmp	w20, w9
000000000033e044	b.ge	0x33e050
000000000033e048	ldr	x1, [x8, w20, uxtw #3]
000000000033e04c	b	0x33e054
000000000033e050	mov	x1, #0x0
000000000033e054	ldr	x8, [x19]
000000000033e058	ldr	x2, [x8, #0x4d0]
000000000033e05c	mov	x0, x19
000000000033e060	ldp	x29, x30, [sp, #0x40]
000000000033e064	ldp	x20, x19, [sp, #0x30]
000000000033e068	ldp	x22, x21, [sp, #0x20]
000000000033e06c	add	sp, sp, #0x50
000000000033e070	br	x2
000000000033e074	mov	x19, x0
000000000033e078	ldr	x1, [sp, #0x8]
000000000033e07c	mov	x0, sp
000000000033e080	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000033e084	mov	x0, x19
000000000033e088	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::GetLanePoly(int) const`

- **符号原名**：`__ZNK11CDPlateBase11GetLanePolyEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：156 行

```asm
000000000033e248	sub	sp, sp, #0x130
000000000033e24c	stp	d15, d14, [sp, #0xc0]
000000000033e250	stp	d13, d12, [sp, #0xd0]
000000000033e254	stp	d11, d10, [sp, #0xe0]
000000000033e258	stp	d9, d8, [sp, #0xf0]
000000000033e25c	stp	x28, x27, [sp, #0x100]
000000000033e260	stp	x20, x19, [sp, #0x110]
000000000033e264	stp	x29, x30, [sp, #0x120]
000000000033e268	add	x29, sp, #0x120
000000000033e26c	mov	x20, x0
000000000033e270	mov	x19, x8
000000000033e274	add	x8, sp, #0x70
000000000033e278	bl	__ZNK11CDPlateBase11GetLaneBaseEi
000000000033e27c	add	x8, sp, #0x58
000000000033e280	mov	x0, x20
000000000033e284	bl	__ZNK11CDPlateBase9LaneDeltaEv
000000000033e288	ldp	d9, d8, [sp, #0x58]
000000000033e28c	fmul	d0, d8, d8
000000000033e290	fmadd	d12, d9, d9, d0
000000000033e294	fsqrt	d11, d12
000000000033e298	mov	x0, x20
000000000033e29c	bl	__ZNK8CDObject18GetInternToleranceEv
000000000033e2a0	fmov	d1, #3.00000000
000000000033e2a4	fmul	d0, d0, d1
000000000033e2a8	fcmp	d11, d0
000000000033e2ac	b.le	0x33e2f0
000000000033e2b0	mov	x0, x20
000000000033e2b4	bl	__ZNK8CDObject18GetInternToleranceEv
000000000033e2b8	ldr	d10, [sp, #0x68]
000000000033e2bc	fmadd	d1, d10, d10, d12
000000000033e2c0	fsqrt	d1, d1
000000000033e2c4	adrp	x8, 586 ; 0x588000
000000000033e2c8	ldr	d2, [x8, #0x3a0]
000000000033e2cc	fcmp	d1, d2
000000000033e2d0	b.le	0x33e2f4
000000000033e2d4	fmov	d2, #-2.00000000
000000000033e2d8	fmadd	d0, d0, d2, d11
000000000033e2dc	fdiv	d0, d0, d1
000000000033e2e0	fmul	d9, d9, d0
000000000033e2e4	fmul	d8, d8, d0
000000000033e2e8	fmul	d10, d10, d0
000000000033e2ec	b	0x33e2f4
000000000033e2f0	ldr	d10, [sp, #0x68]
000000000033e2f4	fmov	d0, #0.50000000
000000000033e2f8	fmul	d1, d9, d0
000000000033e2fc	fmul	d2, d8, d0
000000000033e300	fmul	d0, d10, d0
000000000033e304	ldp	d3, d4, [sp, #0x70]
000000000033e308	fsub	d14, d3, d1
000000000033e30c	fsub	d15, d4, d2
000000000033e310	ldr	d1, [sp, #0x80]
000000000033e314	fsub	d11, d1, d0
000000000033e318	stp	d14, d15, [sp, #0x40]
000000000033e31c	str	d11, [sp, #0x50]
000000000033e320	fadd	d0, d9, d14
000000000033e324	fadd	d12, d8, d15
000000000033e328	fadd	d13, d10, d11
000000000033e32c	str	d0, [sp, #0x8]
000000000033e330	stp	d0, d12, [sp, #0x28]
000000000033e334	str	d13, [sp, #0x38]
000000000033e338	ldr	x8, [x20]
000000000033e33c	ldr	x9, [x8, #0x480]
000000000033e340	sub	x8, x29, #0x80
000000000033e344	mov	x0, x20
000000000033e348	blr	x9
000000000033e34c	ldr	x8, [x20]
000000000033e350	ldr	x9, [x8, #0x488]
000000000033e354	add	x8, sp, #0x88
000000000033e358	mov	x0, x20
000000000033e35c	blr	x9
000000000033e360	ldp	d0, d1, [x29, #-0x80]
000000000033e364	ldp	d2, d3, [sp, #0x88]
000000000033e368	fsub	d0, d0, d2
000000000033e36c	fsub	d1, d1, d3
000000000033e370	ldur	d2, [x29, #-0x70]
000000000033e374	ldr	d3, [sp, #0x98]
000000000033e378	fsub	d2, d2, d3
000000000033e37c	fadd	d0, d0, d14
000000000033e380	fadd	d1, d1, d15
000000000033e384	fadd	d2, d2, d11
000000000033e388	stp	d0, d1, [sp, #0x10]
000000000033e38c	str	d2, [sp, #0x20]
000000000033e390	fadd	d0, d9, d0
000000000033e394	fadd	d1, d8, d1
000000000033e398	fadd	d2, d10, d2
000000000033e39c	stp	d0, d1, [x29, #-0x80]
000000000033e3a0	stur	d2, [x29, #-0x70]
000000000033e3a4	stp	xzr, xzr, [sp, #0x88]
000000000033e3a8	str	xzr, [sp, #0x98]
000000000033e3ac	add	x0, sp, #0x88
000000000033e3b0	add	x1, sp, #0x40
000000000033e3b4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000033e3b8	ldp	x9, x8, [sp, #0x90]
000000000033e3bc	cmp	x9, x8
000000000033e3c0	b.eq	0x33e3dc
000000000033e3c4	ldr	d0, [sp, #0x8]
000000000033e3c8	stp	d0, d12, [x9]
000000000033e3cc	str	d13, [x9, #0x10]
000000000033e3d0	add	x9, x9, #0x18
000000000033e3d4	str	x9, [sp, #0x90]
000000000033e3d8	b	0x33e3ec
000000000033e3dc	add	x0, sp, #0x88
000000000033e3e0	add	x1, sp, #0x28
000000000033e3e4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000033e3e8	ldp	x9, x8, [sp, #0x90]
000000000033e3ec	cmp	x9, x8
000000000033e3f0	b.eq	0x33e410
000000000033e3f4	ldur	q0, [x29, #-0x80]
000000000033e3f8	str	q0, [x9]
000000000033e3fc	ldur	d0, [x29, #-0x70]
000000000033e400	str	d0, [x9, #0x10]
000000000033e404	add	x9, x9, #0x18
000000000033e408	str	x9, [sp, #0x90]
000000000033e40c	b	0x33e420
000000000033e410	add	x0, sp, #0x88
000000000033e414	sub	x1, x29, #0x80
000000000033e418	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000033e41c	ldp	x9, x8, [sp, #0x90]
000000000033e420	cmp	x9, x8
000000000033e424	b.eq	0x33e444
000000000033e428	ldr	q0, [sp, #0x10]
000000000033e42c	str	q0, [x9]
000000000033e430	ldr	d0, [sp, #0x20]
000000000033e434	str	d0, [x9, #0x10]
000000000033e438	add	x8, x9, #0x18
000000000033e43c	str	x8, [sp, #0x90]
000000000033e440	b	0x33e450
000000000033e444	add	x0, sp, #0x88
000000000033e448	add	x1, sp, #0x10
000000000033e44c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000033e450	mov	x0, x20
000000000033e454	bl	__ZNK8CDObject8GetScaleEv
000000000033e458	mov	x1, x0
000000000033e45c	add	x2, sp, #0x88
000000000033e460	mov	x0, x19
000000000033e464	bl	__ZN6CwPolyC1EPK8DocScaleRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS3_9allocatorIS7_EEEE
000000000033e468	ldr	x0, [sp, #0x88]
000000000033e46c	cbz	x0, 0x33e478
000000000033e470	str	x0, [sp, #0x90]
000000000033e474	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033e478	ldp	x29, x30, [sp, #0x120]
000000000033e47c	ldp	x20, x19, [sp, #0x110]
000000000033e480	ldp	x28, x27, [sp, #0x100]
000000000033e484	ldp	d9, d8, [sp, #0xf0]
000000000033e488	ldp	d11, d10, [sp, #0xe0]
000000000033e48c	ldp	d13, d12, [sp, #0xd0]
000000000033e490	ldp	d15, d14, [sp, #0xc0]
000000000033e494	add	sp, sp, #0x130
000000000033e498	ret
000000000033e49c	mov	x19, x0
000000000033e4a0	ldr	x0, [sp, #0x88]
000000000033e4a4	cbz	x0, 0x33e4b0
000000000033e4a8	str	x0, [sp, #0x90]
000000000033e4ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033e4b0	mov	x0, x19
000000000033e4b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::SetColor(CDColor const&)`

- **符号原名**：`__ZN11CDPlateBase8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
000000000033fb40	sub	sp, sp, #0x50
000000000033fb44	stp	x24, x23, [sp, #0x10]
000000000033fb48	stp	x22, x21, [sp, #0x20]
000000000033fb4c	stp	x20, x19, [sp, #0x30]
000000000033fb50	stp	x29, x30, [sp, #0x40]
000000000033fb54	add	x29, sp, #0x40
000000000033fb58	mov	x20, x1
000000000033fb5c	mov	x19, x0
000000000033fb60	bl	__ZNK8CDObject9IsUndoingEv
000000000033fb64	tbnz	w0, #0x0, 0x33fc88
000000000033fb68	ldr	x8, [x19]
000000000033fb6c	ldr	x8, [x8, #0xd8]
000000000033fb70	mov	x0, x19
000000000033fb74	blr	x8
000000000033fb78	ldr	x8, [x0, #0x10]
000000000033fb7c	cbz	x8, 0x33fc88
000000000033fb80	ldr	x8, [x19]
000000000033fb84	ldr	x8, [x8, #0xd8]
000000000033fb88	mov	x0, x19
000000000033fb8c	blr	x8
000000000033fb90	ldr	x21, [x0]
000000000033fb94	ldr	x8, [x19]
000000000033fb98	ldr	x8, [x8, #0xd8]
000000000033fb9c	mov	x0, x19
000000000033fba0	blr	x8
000000000033fba4	add	x8, x0, #0x8
000000000033fba8	cmp	x21, x8
000000000033fbac	b.eq	0x33fcec
000000000033fbb0	ldr	w1, [x21, #0x1c]
000000000033fbb4	ldr	x8, [x19]
000000000033fbb8	ldr	x8, [x8, #0x4e8]
000000000033fbbc	mov	x0, x19
000000000033fbc0	blr	x8
000000000033fbc4	ldr	w1, [x21, #0x1c]
000000000033fbc8	cmn	w0, #0x1
000000000033fbcc	b.eq	0x33fc30
000000000033fbd0	mov	x0, x19
000000000033fbd4	bl	__ZNK11CDPlateBase19GetItemFromSubIndexEi
000000000033fbd8	mov	x1, x20
000000000033fbdc	bl	__ZN13PlateItemBase8SetColorERK7CDColor
000000000033fbe0	ldr	x8, [x21, #0x8]
000000000033fbe4	cbz	x8, 0x33fbf8
000000000033fbe8	mov	x22, x8
000000000033fbec	ldr	x8, [x8]
000000000033fbf0	cbnz	x8, 0x33fbe8
000000000033fbf4	b	0x33fc0c
000000000033fbf8	ldr	x22, [x21, #0x10]
000000000033fbfc	ldr	x8, [x22]
000000000033fc00	cmp	x8, x21
000000000033fc04	mov	x21, x22
000000000033fc08	b.ne	0x33fbf8
000000000033fc0c	ldr	x8, [x19]
000000000033fc10	ldr	x8, [x8, #0xd8]
000000000033fc14	mov	x0, x19
000000000033fc18	blr	x8
000000000033fc1c	add	x8, x0, #0x8
000000000033fc20	mov	x21, x22
000000000033fc24	cmp	x22, x8
000000000033fc28	b.ne	0x33fbb0
000000000033fc2c	b	0x33fcec
000000000033fc30	ldr	x8, [x19]
000000000033fc34	ldr	x8, [x8, #0x4e0]
000000000033fc38	mov	x0, x19
000000000033fc3c	blr	x8
000000000033fc40	ldp	x8, x9, [x19, #0xf8]
000000000033fc44	cmp	x8, x9
000000000033fc48	b.eq	0x33fbe0
000000000033fc4c	tbnz	w0, #0x1f, 0x33fbe0
000000000033fc50	sub	x9, x9, x8
000000000033fc54	lsr	x9, x9, #3
000000000033fc58	cmp	w0, w9
000000000033fc5c	b.ge	0x33fbe0
000000000033fc60	ldr	x22, [x8, w0, uxtw #3]
000000000033fc64	cbz	x22, 0x33fbe0
000000000033fc68	ldr	x23, [x22, #0x10]
000000000033fc6c	ldr	x8, [x22, #0x18]
000000000033fc70	cmp	x23, x8
000000000033fc74	b.eq	0x33fbe0
000000000033fc78	ldr	x0, [x23], #0x8
000000000033fc7c	mov	x1, x20
000000000033fc80	bl	__ZN13PlateItemBase8SetColorERK7CDColor
000000000033fc84	b	0x33fc6c
000000000033fc88	ldp	x21, x8, [x19, #0xf8]
000000000033fc8c	cmp	x21, x8
000000000033fc90	b.eq	0x33fccc
000000000033fc94	ldr	x9, [x21]
000000000033fc98	ldp	x22, x9, [x9, #0x10]
000000000033fc9c	cmp	x22, x9
000000000033fca0	b.eq	0x33fcc4
000000000033fca4	ldr	x0, [x22], #0x8
000000000033fca8	mov	x1, x20
000000000033fcac	bl	__ZN13PlateItemBase8SetColorERK7CDColor
000000000033fcb0	ldr	x8, [x21]
000000000033fcb4	ldr	x8, [x8, #0x18]
000000000033fcb8	cmp	x22, x8
000000000033fcbc	b.ne	0x33fca4
000000000033fcc0	ldr	x8, [x19, #0x100]
000000000033fcc4	add	x21, x21, #0x8
000000000033fcc8	b	0x33fc8c
000000000033fccc	mov	x0, x19
000000000033fcd0	mov	x1, x20
000000000033fcd4	ldp	x29, x30, [sp, #0x40]
000000000033fcd8	ldp	x20, x19, [sp, #0x30]
000000000033fcdc	ldp	x22, x21, [sp, #0x20]
000000000033fce0	ldp	x24, x23, [sp, #0x10]
000000000033fce4	add	sp, sp, #0x50
000000000033fce8	b	__ZN8CDObject8SetColorERK7CDColor
000000000033fcec	ldr	x8, [x19, #0x70]
000000000033fcf0	add	x0, x8, #0xc8
000000000033fcf4	str	x19, [sp, #0x8]
000000000033fcf8	add	x1, sp, #0x8
000000000033fcfc	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000033fd00	ldr	x8, [x19, #0x70]
000000000033fd04	add	x8, x8, #0xd0
000000000033fd08	cmp	x8, x0
000000000033fd0c	b.eq	0x33fd54
000000000033fd10	ldr	x8, [x19]
000000000033fd14	ldr	x8, [x8, #0x1c0]
000000000033fd18	mov	x0, x19
000000000033fd1c	blr	x8
000000000033fd20	ldr	x8, [x19, #0x70]
000000000033fd24	add	x0, x8, #0x518
000000000033fd28	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
000000000033fd2c	ldr	x8, [x19, #0x70]
000000000033fd30	add	x0, x8, #0x2b8
000000000033fd34	bl	__ZNK13CdLassoedOnly18InvalidateDocumentEv
000000000033fd38	ldr	x8, [x19, #0x70]
000000000033fd3c	add	x0, x8, #0x760
000000000033fd40	bl	__ZNK13CdStatusStyle10InvalidateEv
000000000033fd44	ldr	x8, [x19]
000000000033fd48	ldr	x8, [x8, #0xb0]
000000000033fd4c	mov	x0, x19
000000000033fd50	blr	x8
000000000033fd54	ldp	x29, x30, [sp, #0x40]
000000000033fd58	ldp	x20, x19, [sp, #0x30]
000000000033fd5c	ldp	x22, x21, [sp, #0x20]
000000000033fd60	ldp	x24, x23, [sp, #0x10]
000000000033fd64	add	sp, sp, #0x50
000000000033fd68	ret
```

### `CDPlateBase::ConstraintMinimumSize()`

- **符号原名**：`__ZN11CDPlateBase21ConstraintMinimumSizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
00000000003401e8	stp	d13, d12, [sp, #-0x50]!
00000000003401ec	stp	d11, d10, [sp, #0x10]
00000000003401f0	stp	d9, d8, [sp, #0x20]
00000000003401f4	stp	x20, x19, [sp, #0x30]
00000000003401f8	stp	x29, x30, [sp, #0x40]
00000000003401fc	add	x29, sp, #0x40
0000000000340200	mov	x19, x0
0000000000340204	bl	__ZNK11CDPlateBase15GetMinimumWidthEv
0000000000340208	fmov	d9, d0
000000000034020c	ldr	x8, [x19]
0000000000340210	ldr	x8, [x8, #0x540]
0000000000340214	mov	x0, x19
0000000000340218	blr	x8
000000000034021c	fmov	d8, d0
0000000000340220	mov	x0, x19
0000000000340224	bl	__ZNK11CDPlateBase8GetWidthEv
0000000000340228	fcmp	d9, d0
000000000034022c	b.gt	0x340240
0000000000340230	mov	x0, x19
0000000000340234	bl	__ZNK11CDPlateBase9GetHeightEv
0000000000340238	fcmp	d8, d0
000000000034023c	b.le	0x3403fc
0000000000340240	ldr	x8, [x19]
0000000000340244	ldr	x8, [x8, #0x570]
0000000000340248	mov	x0, x19
000000000034024c	mov	w1, #0xcd
0000000000340250	blr	x8
0000000000340254	mov	x1, x0
0000000000340258	ldr	x8, [x19]
000000000034025c	ldr	x8, [x8, #0x1c8]
0000000000340260	mov	x0, x19
0000000000340264	mov	w2, #0x1
0000000000340268	blr	x8
000000000034026c	mov	x0, x19
0000000000340270	bl	__ZNK11CDPlateBase8GetWidthEv
0000000000340274	fcmp	d9, d0
0000000000340278	b.le	0x34031c
000000000034027c	ldp	d0, d1, [x19, #0x110]
0000000000340280	ldp	d3, d2, [x19, #0x120]
0000000000340284	fsub	d11, d2, d0
0000000000340288	ldp	d0, d2, [x19, #0x130]
000000000034028c	fsub	d12, d0, d1
0000000000340290	fsub	d10, d2, d3
0000000000340294	fmul	d0, d12, d12
0000000000340298	fmadd	d0, d11, d11, d0
000000000034029c	fmadd	d0, d10, d10, d0
00000000003402a0	fsqrt	d0, d0
00000000003402a4	adrp	x8, 584 ; 0x588000
00000000003402a8	ldr	d1, [x8, #0x3a0]
00000000003402ac	fcmp	d0, d1
00000000003402b0	b.le	0x3402c4
00000000003402b4	fdiv	d0, d9, d0
00000000003402b8	fmul	d11, d11, d0
00000000003402bc	fmul	d12, d12, d0
00000000003402c0	fmul	d10, d10, d0
00000000003402c4	ldp	d0, d1, [x19, #0x158]
00000000003402c8	fadd	d0, d11, d0
00000000003402cc	fadd	d1, d12, d1
00000000003402d0	ldr	d2, [x19, #0x168]
00000000003402d4	fadd	d2, d10, d2
00000000003402d8	stp	d0, d1, [x19, #0x140]
00000000003402dc	str	d2, [x19, #0x150]
00000000003402e0	ldr	x8, [x19]
00000000003402e4	ldr	x8, [x8, #0xb0]
00000000003402e8	mov	x0, x19
00000000003402ec	blr	x8
00000000003402f0	ldp	d0, d1, [x19, #0x110]
00000000003402f4	fadd	d0, d11, d0
00000000003402f8	fadd	d1, d12, d1
00000000003402fc	ldr	d2, [x19, #0x120]
0000000000340300	fadd	d2, d10, d2
0000000000340304	stp	d0, d1, [x19, #0x128]
0000000000340308	str	d2, [x19, #0x138]
000000000034030c	ldr	x8, [x19]
0000000000340310	ldr	x8, [x8, #0xb0]
0000000000340314	mov	x0, x19
0000000000340318	blr	x8
000000000034031c	mov	x0, x19
0000000000340320	bl	__ZNK11CDPlateBase9GetHeightEv
0000000000340324	fcmp	d8, d0
0000000000340328	b.le	0x3403c8
000000000034032c	ldp	d2, d3, [x19, #0x158]
0000000000340330	ldp	d1, d0, [x19, #0x110]
0000000000340334	fsub	d9, d2, d1
0000000000340338	fsub	d10, d3, d0
000000000034033c	ldr	d3, [x19, #0x168]
0000000000340340	ldr	d2, [x19, #0x120]
0000000000340344	fsub	d11, d3, d2
0000000000340348	fmul	d3, d10, d10
000000000034034c	fmadd	d3, d9, d9, d3
0000000000340350	fmadd	d3, d11, d11, d3
0000000000340354	fsqrt	d3, d3
0000000000340358	adrp	x8, 584 ; 0x588000
000000000034035c	ldr	d4, [x8, #0x3a0]
0000000000340360	fcmp	d3, d4
0000000000340364	b.le	0x340378
0000000000340368	fdiv	d3, d8, d3
000000000034036c	fmul	d9, d9, d3
0000000000340370	fmul	d10, d10, d3
0000000000340374	fmul	d11, d11, d3
0000000000340378	fadd	d1, d1, d9
000000000034037c	fadd	d0, d0, d10
0000000000340380	fadd	d2, d2, d11
0000000000340384	stp	d1, d0, [x19, #0x158]
0000000000340388	str	d2, [x19, #0x168]
000000000034038c	ldr	x8, [x19]
0000000000340390	ldr	x8, [x8, #0xb0]
0000000000340394	mov	x0, x19
0000000000340398	blr	x8
000000000034039c	ldp	d0, d1, [x19, #0x128]
00000000003403a0	fadd	d0, d9, d0
00000000003403a4	fadd	d1, d10, d1
00000000003403a8	ldr	d2, [x19, #0x138]
00000000003403ac	fadd	d2, d11, d2
00000000003403b0	stp	d0, d1, [x19, #0x140]
00000000003403b4	str	d2, [x19, #0x150]
00000000003403b8	ldr	x8, [x19]
00000000003403bc	ldr	x8, [x8, #0xb0]
00000000003403c0	mov	x0, x19
00000000003403c4	blr	x8
00000000003403c8	ldr	x8, [x19]
00000000003403cc	ldr	x8, [x8, #0xb0]
00000000003403d0	mov	x0, x19
00000000003403d4	blr	x8
00000000003403d8	ldr	x8, [x19]
00000000003403dc	ldr	x1, [x8, #0x1c0]
00000000003403e0	mov	x0, x19
00000000003403e4	ldp	x29, x30, [sp, #0x40]
00000000003403e8	ldp	x20, x19, [sp, #0x30]
00000000003403ec	ldp	d9, d8, [sp, #0x20]
00000000003403f0	ldp	d11, d10, [sp, #0x10]
00000000003403f4	ldp	d13, d12, [sp], #0x50
00000000003403f8	br	x1
00000000003403fc	ldp	x29, x30, [sp, #0x40]
0000000000340400	ldp	x20, x19, [sp, #0x30]
0000000000340404	ldp	d9, d8, [sp, #0x20]
0000000000340408	ldp	d11, d10, [sp, #0x10]
000000000034040c	ldp	d13, d12, [sp], #0x50
0000000000340410	ret
```

### `CDPlateBase::OnMouseClick(int, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN11CDPlateBase12OnMouseClickEiRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：135 行

```asm
000000000033ed94	sub	sp, sp, #0xa0
000000000033ed98	stp	d9, d8, [sp, #0x60]
000000000033ed9c	stp	x22, x21, [sp, #0x70]
000000000033eda0	stp	x20, x19, [sp, #0x80]
000000000033eda4	stp	x29, x30, [sp, #0x90]
000000000033eda8	add	x29, sp, #0x90
000000000033edac	mov	x19, x1
000000000033edb0	cmn	w1, #0x1
000000000033edb4	b.eq	0x33ef90
000000000033edb8	mov	x21, x3
000000000033edbc	mov	x22, x2
000000000033edc0	mov	x20, x0
000000000033edc4	ldr	x8, [x0]
000000000033edc8	ldr	x8, [x8, #0xe8]
000000000033edcc	blr	x8
000000000033edd0	ldr	x8, [x20]
000000000033edd4	ldr	x8, [x8, #0x4e0]
000000000033edd8	mov	x0, x20
000000000033eddc	mov	x1, x19
000000000033ede0	blr	x8
000000000033ede4	ldp	x8, x9, [x20, #0xf8]
000000000033ede8	cmp	x8, x9
000000000033edec	b.eq	0x33ef90
000000000033edf0	tbnz	w0, #0x1f, 0x33ef90
000000000033edf4	sub	x9, x9, x8
000000000033edf8	lsr	x9, x9, #3
000000000033edfc	cmp	w0, w9
000000000033ee00	b.ge	0x33ef90
000000000033ee04	cbz	w21, 0x33ef90
000000000033ee08	ldr	x21, [x8, w0, uxtw #3]
000000000033ee0c	cbz	x21, 0x33ef90
000000000033ee10	ldr	x8, [x20]
000000000033ee14	ldr	x8, [x8, #0x4e0]
000000000033ee18	mov	x0, x20
000000000033ee1c	mov	x1, x19
000000000033ee20	blr	x8
000000000033ee24	mov	x1, x0
000000000033ee28	mov	x8, sp
000000000033ee2c	mov	x0, x20
000000000033ee30	bl	__ZNK11CDPlateBase11GetLaneBaseEi
000000000033ee34	ldr	x8, [x20]
000000000033ee38	ldr	x9, [x8, #0x480]
000000000033ee3c	add	x8, sp, #0x40
000000000033ee40	mov	x0, x20
000000000033ee44	blr	x9
000000000033ee48	ldr	x8, [x20]
000000000033ee4c	ldr	x9, [x8, #0x488]
000000000033ee50	add	x8, sp, #0x20
000000000033ee54	mov	x0, x20
000000000033ee58	blr	x9
000000000033ee5c	ldr	d0, [sp, #0x50]
000000000033ee60	ldr	d1, [sp, #0x30]
000000000033ee64	fsub	d0, d0, d1
000000000033ee68	ldr	q1, [sp, #0x40]
000000000033ee6c	ldr	q2, [sp, #0x20]
000000000033ee70	fsub.2d	v1, v1, v2
000000000033ee74	ldr	q2, [sp]
000000000033ee78	fadd.2d	v1, v1, v2
000000000033ee7c	ldr	d2, [sp, #0x10]
000000000033ee80	fadd	d0, d0, d2
000000000033ee84	str	q1, [sp, #0x40]
000000000033ee88	str	d0, [sp, #0x50]
000000000033ee8c	add	x8, sp, #0x20
000000000033ee90	mov	x1, sp
000000000033ee94	add	x2, sp, #0x40
000000000033ee98	mov	x0, x22
000000000033ee9c	mov	w3, #0x0
000000000033eea0	mov	w4, #0x0
000000000033eea4	bl	__ZN2cs20NearestPointOnLine2DINS_15PointTemplate3DIdEEEET_RKS3_S5_S5_bb
000000000033eea8	ldp	d0, d3, [sp, #0x20]
000000000033eeac	ldp	d2, d1, [sp]
000000000033eeb0	fcmp	d0, d2
000000000033eeb4	b.ne	0x33eec0
000000000033eeb8	fabd	d0, d3, d1
000000000033eebc	b	0x33eee4
000000000033eec0	fcmp	d3, d1
000000000033eec4	b.ne	0x33eed0
000000000033eec8	fabd	d0, d0, d2
000000000033eecc	b	0x33eee4
000000000033eed0	fsub	d0, d2, d0
000000000033eed4	fsub	d3, d1, d3
000000000033eed8	fmul	d3, d3, d3
000000000033eedc	fmadd	d0, d0, d0, d3
000000000033eee0	fsqrt	d0, d0
000000000033eee4	ldp	d3, d4, [sp, #0x40]
000000000033eee8	fcmp	d3, d2
000000000033eeec	b.ne	0x33eef8
000000000033eef0	fabd	d1, d4, d1
000000000033eef4	b	0x33ef1c
000000000033eef8	fcmp	d4, d1
000000000033eefc	b.ne	0x33ef08
000000000033ef00	fabd	d1, d3, d2
000000000033ef04	b	0x33ef1c
000000000033ef08	fsub	d2, d2, d3
000000000033ef0c	fsub	d1, d1, d4
000000000033ef10	fmul	d1, d1, d1
000000000033ef14	fmadd	d1, d2, d2, d1
000000000033ef18	fsqrt	d1, d1
000000000033ef1c	ldp	x8, x9, [x21, #0x10]
000000000033ef20	fdiv	d8, d0, d1
000000000033ef24	cmp	x8, x9
000000000033ef28	b.eq	0x33ef40
000000000033ef2c	ldr	x0, [x8]
000000000033ef30	ldr	x8, [x0]
000000000033ef34	ldr	x8, [x8, #0x10]
000000000033ef38	blr	x8
000000000033ef3c	b	0x33ef58
000000000033ef40	ldr	x8, [x20]
000000000033ef44	ldr	x8, [x8, #0x510]
000000000033ef48	mov	x0, x20
000000000033ef4c	mov	x1, x21
000000000033ef50	mov	w2, #-0x1
000000000033ef54	blr	x8
000000000033ef58	mov	x22, x0
000000000033ef5c	ldr	x8, [x0]
000000000033ef60	ldr	x8, [x8, #0x40]
000000000033ef64	fmov	d0, d8
000000000033ef68	blr	x8
000000000033ef6c	mov	x0, x21
000000000033ef70	mov	x1, x22
000000000033ef74	bl	__ZN9PlateLane7AddItemEP13PlateItemBase
000000000033ef78	mov	x0, x21
000000000033ef7c	bl	__ZN9PlateLane9SortItemsEv
000000000033ef80	ldr	x8, [x20]
000000000033ef84	ldr	x8, [x8, #0x1c0]
000000000033ef88	mov	x0, x20
000000000033ef8c	blr	x8
000000000033ef90	cmn	w19, #0x1
000000000033ef94	cset	w0, ne
000000000033ef98	ldp	x29, x30, [sp, #0x90]
000000000033ef9c	ldp	x20, x19, [sp, #0x80]
000000000033efa0	ldp	x22, x21, [sp, #0x70]
000000000033efa4	ldp	d9, d8, [sp, #0x60]
000000000033efa8	add	sp, sp, #0xa0
000000000033efac	ret
```

### `CDPlateBase::RemoveLane(PlateLane*)`

- **符号原名**：`__ZN11CDPlateBase10RemoveLaneEP9PlateLane`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：127 行

```asm
000000000033cc60	sub	sp, sp, #0x70
000000000033cc64	stp	d9, d8, [sp, #0x30]
000000000033cc68	stp	x22, x21, [sp, #0x40]
000000000033cc6c	stp	x20, x19, [sp, #0x50]
000000000033cc70	stp	x29, x30, [sp, #0x60]
000000000033cc74	add	x29, sp, #0x60
000000000033cc78	mov	x20, x1
000000000033cc7c	mov	x19, x0
000000000033cc80	ldp	x21, x8, [x0, #0xf8]
000000000033cc84	cmp	x21, x8
000000000033cc88	b.eq	0x33cca8
000000000033cc8c	ldr	x9, [x21]
000000000033cc90	cmp	x9, x20
000000000033cc94	b.eq	0x33cca8
000000000033cc98	add	x21, x21, #0x8
000000000033cc9c	cmp	x21, x8
000000000033cca0	b.ne	0x33cc8c
000000000033cca4	mov	x21, x8
000000000033cca8	cmp	x21, x8
000000000033ccac	b.eq	0x33ce30
000000000033ccb0	ldr	x8, [x19]
000000000033ccb4	ldr	x8, [x8, #0x1c0]
000000000033ccb8	mov	x0, x19
000000000033ccbc	blr	x8
000000000033ccc0	add	x8, sp, #0x10
000000000033ccc4	mov	x0, x19
000000000033ccc8	bl	__ZNK11CDPlateBase9LaneDeltaEv
000000000033cccc	mov	x0, x19
000000000033ccd0	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000033ccd4	tbnz	w0, #0x0, 0x33cd1c
000000000033ccd8	mov	w0, #0x48
000000000033ccdc	bl	0x5759bc ; symbol stub for: __Znwm
000000000033cce0	mov	x22, x0
000000000033cce4	mov	x1, x19
000000000033cce8	mov	x2, x20
000000000033ccec	mov	w3, #0x0
000000000033ccf0	bl	__ZN17UndoAddRemoveLaneC2EP11CDPlateBaseP9PlateLaneb
000000000033ccf4	ldr	x8, [x19]
000000000033ccf8	ldr	x8, [x8, #0x1c8]
000000000033ccfc	mov	x0, x19
000000000033cd00	mov	x1, x22
000000000033cd04	mov	w2, #0x1
000000000033cd08	blr	x8
000000000033cd0c	b	0x33cd1c
000000000033cd10	ldr	x1, [x8]
000000000033cd14	mov	x0, x20
000000000033cd18	bl	__ZN9PlateLane10RemoveItemEP13PlateItemBase
000000000033cd1c	ldp	x8, x9, [x20, #0x10]
000000000033cd20	cmp	x8, x9
000000000033cd24	b.ne	0x33cd10
000000000033cd28	add	x1, x21, #0x8
000000000033cd2c	ldr	x8, [x19, #0x100]
000000000033cd30	subs	x22, x8, x1
000000000033cd34	b.eq	0x33cd44
000000000033cd38	mov	x0, x21
000000000033cd3c	mov	x2, x22
000000000033cd40	bl	0x575e9c ; symbol stub for: _memmove
000000000033cd44	add	x8, x21, x22
000000000033cd48	str	x8, [x19, #0x100]
000000000033cd4c	mov	x0, x19
000000000033cd50	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000033cd54	cbz	w0, 0x33cd68
000000000033cd58	ldr	x8, [x20]
000000000033cd5c	ldr	x8, [x8, #0x8]
000000000033cd60	mov	x0, x20
000000000033cd64	blr	x8
000000000033cd68	ldr	x8, [x19]
000000000033cd6c	ldr	x8, [x8, #0xb0]
000000000033cd70	mov	x0, x19
000000000033cd74	blr	x8
000000000033cd78	ldp	x9, x10, [x19, #0xf8]
000000000033cd7c	ldr	x8, [x19]
000000000033cd80	cmp	x9, x10
000000000033cd84	b.eq	0x33ce20
000000000033cd88	ldr	x8, [x8, #0x570]
000000000033cd8c	mov	x0, x19
000000000033cd90	mov	w1, #0xcd
000000000033cd94	blr	x8
000000000033cd98	mov	x1, x0
000000000033cd9c	ldr	x8, [x19]
000000000033cda0	ldr	x8, [x8, #0x1c8]
000000000033cda4	mov	x0, x19
000000000033cda8	mov	w2, #0x1
000000000033cdac	blr	x8
000000000033cdb0	add	x8, x19, #0x128
000000000033cdb4	ldr	d0, [x19, #0x138]
000000000033cdb8	ldr	d8, [sp, #0x20]
000000000033cdbc	fsub	d0, d0, d8
000000000033cdc0	ldr	q1, [x8]
000000000033cdc4	ldr	q2, [sp, #0x10]
000000000033cdc8	str	q2, [sp]
000000000033cdcc	fsub.2d	v1, v1, v2
000000000033cdd0	str	q1, [x8]
000000000033cdd4	str	d0, [x19, #0x138]
000000000033cdd8	ldr	x8, [x19]
000000000033cddc	ldr	x8, [x8, #0xb0]
000000000033cde0	mov	x0, x19
000000000033cde4	blr	x8
000000000033cde8	ldr	d0, [x19, #0x150]
000000000033cdec	fsub	d0, d0, d8
000000000033cdf0	ldr	q1, [x19, #0x140]
000000000033cdf4	ldr	q2, [sp]
000000000033cdf8	fsub.2d	v1, v1, v2
000000000033cdfc	str	q1, [x19, #0x140]
000000000033ce00	str	d0, [x19, #0x150]
000000000033ce04	ldr	x8, [x19]
000000000033ce08	ldr	x8, [x8, #0xb0]
000000000033ce0c	mov	x0, x19
000000000033ce10	blr	x8
000000000033ce14	ldr	x8, [x19]
000000000033ce18	add	x8, x8, #0x1c0
000000000033ce1c	b	0x33ce24
000000000033ce20	add	x8, x8, #0x270
000000000033ce24	ldr	x8, [x8]
000000000033ce28	mov	x0, x19
000000000033ce2c	blr	x8
000000000033ce30	ldp	x29, x30, [sp, #0x60]
000000000033ce34	ldp	x20, x19, [sp, #0x50]
000000000033ce38	ldp	x22, x21, [sp, #0x40]
000000000033ce3c	ldp	d9, d8, [sp, #0x30]
000000000033ce40	add	sp, sp, #0x70
000000000033ce44	ret
000000000033ce48	mov	x19, x0
000000000033ce4c	mov	x0, x22
000000000033ce50	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033ce54	mov	x0, x19
000000000033ce58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK11CDPlateBase8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
000000000033d040	sub	sp, sp, #0x60
000000000033d044	stp	x24, x23, [sp, #0x20]
000000000033d048	stp	x22, x21, [sp, #0x30]
000000000033d04c	stp	x20, x19, [sp, #0x40]
000000000033d050	stp	x29, x30, [sp, #0x50]
000000000033d054	add	x29, sp, #0x50
000000000033d058	mov	x20, x2
000000000033d05c	mov	x22, x1
000000000033d060	mov	x21, x0
000000000033d064	ldr	w1, [x0, #0x2c]
000000000033d068	ldr	x8, [x0]
000000000033d06c	ldr	x8, [x8, #0x560]
000000000033d070	blr	x8
000000000033d074	mov	x19, x0
000000000033d078	ldr	w8, [x21, #0x28]
000000000033d07c	tbnz	w8, #0x1f, 0x33d090
000000000033d080	ldr	w9, [x19, #0xf0]
000000000033d084	orr	w9, w9, #0x8
000000000033d088	str	w9, [x19, #0xf0]
000000000033d08c	strh	w8, [x19, #0x58]
000000000033d090	mov	x8, #0x40f0000000000000
000000000033d094	fmov	d0, x8
000000000033d098	ldp	d1, d2, [x21, #0x110]
000000000033d09c	fmul	d1, d1, d0
000000000033d0a0	fmov	d3, #20.00000000
000000000033d0a4	fdiv	d1, d1, d3
000000000033d0a8	fcvtzs	w8, d1
000000000033d0ac	fmul	d1, d2, d0
000000000033d0b0	fdiv	d1, d1, d3
000000000033d0b4	fcvtzs	w9, d1
000000000033d0b8	bfi	x8, x9, #32, #32
000000000033d0bc	str	x8, [x19, #0x138]
000000000033d0c0	ldp	d1, d2, [x21, #0x128]
000000000033d0c4	fmul	d1, d1, d0
000000000033d0c8	fdiv	d1, d1, d3
000000000033d0cc	fcvtzs	w8, d1
000000000033d0d0	fmul	d1, d2, d0
000000000033d0d4	fdiv	d1, d1, d3
000000000033d0d8	fcvtzs	w9, d1
000000000033d0dc	bfi	x8, x9, #32, #32
000000000033d0e0	str	x8, [x19, #0x140]
000000000033d0e4	ldp	d1, d2, [x21, #0x140]
000000000033d0e8	fmul	d1, d1, d0
000000000033d0ec	fdiv	d1, d1, d3
000000000033d0f0	fcvtzs	w8, d1
000000000033d0f4	fmul	d1, d2, d0
000000000033d0f8	fdiv	d1, d1, d3
000000000033d0fc	fcvtzs	w9, d1
000000000033d100	bfi	x8, x9, #32, #32
000000000033d104	str	x8, [x19, #0x148]
000000000033d108	ldp	d1, d2, [x21, #0x158]
000000000033d10c	fmul	d1, d1, d0
000000000033d110	fdiv	d1, d1, d3
000000000033d114	fcvtzs	w8, d1
000000000033d118	fmul	d0, d2, d0
000000000033d11c	fdiv	d0, d0, d3
000000000033d120	fcvtzs	w9, d0
000000000033d124	bfi	x8, x9, #32, #32
000000000033d128	str	x8, [x19, #0x150]
000000000033d12c	ldrb	w8, [x21, #0x170]
000000000033d130	strb	w8, [x19, #0x158]
000000000033d134	ldrb	w8, [x21, #0x171]
000000000033d138	cbz	w8, 0x33d148
000000000033d13c	add	x8, x19, #0x159
000000000033d140	mov	w9, #0x101
000000000033d144	strh	w9, [x8]
000000000033d148	ldr	x8, [x21]
000000000033d14c	ldr	x9, [x8, #0x1d0]
000000000033d150	mov	x23, sp
000000000033d154	mov	x8, sp
000000000033d158	mov	x0, x21
000000000033d15c	blr	x9
000000000033d160	add	x8, x23, #0x10
000000000033d164	add	x9, x23, #0x18
000000000033d168	ldr	w10, [x19, #0xf0]
000000000033d16c	orr	w10, w10, #0x4
000000000033d170	str	w10, [x19, #0xf0]
000000000033d174	ldp	d0, d1, [sp]
000000000033d178	ld1.d	{ v0 }[1], [x8]
000000000033d17c	mov	x8, #0x40f0000000000000
000000000033d180	dup.2d	v2, x8
000000000033d184	fmul.2d	v0, v0, v2
000000000033d188	fmov.2d	v3, #20.00000000
000000000033d18c	fdiv.2d	v0, v0, v3
000000000033d190	fcvtzs.2d	v0, v0
000000000033d194	ld1.d	{ v1 }[1], [x9]
000000000033d198	fmul.2d	v1, v1, v2
000000000033d19c	fdiv.2d	v1, v1, v3
000000000033d1a0	fcvtzs.2d	v1, v1
000000000033d1a4	sli.2d	v0, v1, #0x20
000000000033d1a8	stur	q0, [x19, #0x48]
000000000033d1ac	ldr	x8, [x21]
000000000033d1b0	ldr	x9, [x8, #0x308]
000000000033d1b4	mov	x8, sp
000000000033d1b8	mov	x0, x21
000000000033d1bc	blr	x9
000000000033d1c0	mov	x0, sp
000000000033d1c4	bl	__Z13GetColorIndexRK7CDColor
000000000033d1c8	ldr	w8, [x19, #0xf0]
000000000033d1cc	orr	w8, w8, #0x10
000000000033d1d0	str	w8, [x19, #0xf0]
000000000033d1d4	strh	w0, [x19, #0x5a]
000000000033d1d8	mov	x0, x22
000000000033d1dc	mov	x1, x20
000000000033d1e0	mov	x2, x21
000000000033d1e4	mov	x3, x19
000000000033d1e8	bl	__Z18WriteCDObjectToCDXRK11CdSelectionRiPK8CDObjectP16CDXGraphicObject
000000000033d1ec	mov	x0, x19
000000000033d1f0	ldp	x29, x30, [sp, #0x50]
000000000033d1f4	ldp	x20, x19, [sp, #0x40]
000000000033d1f8	ldp	x22, x21, [sp, #0x30]
000000000033d1fc	ldp	x24, x23, [sp, #0x20]
000000000033d200	add	sp, sp, #0x60
000000000033d204	ret
000000000033d208	b	0x33d210
000000000033d20c	b	0x33d210
000000000033d210	mov	x20, x0
000000000033d214	ldr	x8, [x19]
000000000033d218	ldr	x8, [x8, #0x48]
000000000033d21c	mov	x0, x19
000000000033d220	blr	x8
000000000033d224	mov	x0, x20
000000000033d228	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK11CDPlateBase12UpdateCursorERs6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
000000000033ebc0	stp	x24, x23, [sp, #-0x40]!
000000000033ebc4	stp	x22, x21, [sp, #0x10]
000000000033ebc8	stp	x20, x19, [sp, #0x20]
000000000033ebcc	stp	x29, x30, [sp, #0x30]
000000000033ebd0	add	x29, sp, #0x30
000000000033ebd4	mov	x21, x6
000000000033ebd8	mov	x23, x2
000000000033ebdc	mov	x19, x1
000000000033ebe0	mov	x20, x0
000000000033ebe4	ldr	x8, [x0]
000000000033ebe8	ldr	x8, [x8, #0x2c0]
000000000033ebec	mov	x1, x4
000000000033ebf0	blr	x8
000000000033ebf4	mov	x22, x0
000000000033ebf8	ldr	x8, [x20]
000000000033ebfc	ldr	x8, [x8, #0x508]
000000000033ec00	mov	x0, x20
000000000033ec04	blr	x8
000000000033ec08	cmp	w0, w23
000000000033ec0c	b.ne	0x33ed68
000000000033ec10	mov	w8, #0x2
000000000033ec14	add	x9, x20, #0x128
000000000033ec18	ldr	q0, [x9]
000000000033ec1c	ldr	q1, [x20, #0x110]
000000000033ec20	fabd.2d	v0, v0, v1
000000000033ec24	dup.2d	v1, v0[1]
000000000033ec28	strh	w8, [x19]
000000000033ec2c	fcmgt.2d	v0, v1, v0
000000000033ec30	xtn.2s	v0, v0
000000000033ec34	fmov	w23, s0
000000000033ec38	mov	w8, #0x88
000000000033ec3c	cmp	w22, #0x3
000000000033ec40	b.le	0x33ec88
000000000033ec44	cmp	w22, #0x22
000000000033ec48	b.hi	0x33ec7c
000000000033ec4c	mov	w9, w22
000000000033ec50	mov	w10, #0x1
000000000033ec54	lsl	x10, x10, x9
000000000033ec58	mov	w11, #0x1240
000000000033ec5c	tst	x10, x11
000000000033ec60	b.ne	0x33ed64
000000000033ec64	mov	w8, #0x1
000000000033ec68	lsl	x8, x8, x9
000000000033ec6c	tst	x8, #0x600000000
000000000033ec70	b.ne	0x33ed48
000000000033ec74	cmp	x9, #0x8
000000000033ec78	b.eq	0x33ed58
000000000033ec7c	cmp	w22, #0x4
000000000033ec80	b.eq	0x33ed48
000000000033ec84	b	0x33eca0
000000000033ec88	cmp	w22, #0x1
000000000033ec8c	b.eq	0x33ed48
000000000033ec90	cmp	w22, #0x2
000000000033ec94	b.eq	0x33ed58
000000000033ec98	cmp	w22, #0x3
000000000033ec9c	b.eq	0x33ed64
000000000033eca0	ldr	x8, [x20]
000000000033eca4	ldr	x8, [x8, #0x4f8]
000000000033eca8	mov	x0, x20
000000000033ecac	mov	x1, x22
000000000033ecb0	blr	x8
000000000033ecb4	cbz	w0, 0x33eccc
000000000033ecb8	mov	w8, #0x138
000000000033ecbc	mov	w9, #0x80
000000000033ecc0	cmp	w21, #0x0
000000000033ecc4	csel	w8, w9, w8, ne
000000000033ecc8	b	0x33ed64
000000000033eccc	ldr	x8, [x20]
000000000033ecd0	ldr	x8, [x8, #0x4e0]
000000000033ecd4	mov	x0, x20
000000000033ecd8	mov	x1, x22
000000000033ecdc	blr	x8
000000000033ece0	tbnz	w0, #0x1f, 0x33ecf0
000000000033ece4	tbz	w21, #0x0, 0x33ecf0
000000000033ece8	mov	w8, #0x2
000000000033ecec	b	0x33ed64
000000000033ecf0	cmp	w22, #0x100
000000000033ecf4	b.lt	0x33ed68
000000000033ecf8	ldr	x8, [x20]
000000000033ecfc	ldr	x8, [x8, #0x4f0]
000000000033ed00	mov	x0, x20
000000000033ed04	mov	x1, x22
000000000033ed08	blr	x8
000000000033ed0c	cmp	w0, #0x8
000000000033ed10	b.hi	0x33ed84
000000000033ed14	mov	w8, #0x1
000000000033ed18	lsl	w8, w8, w0
000000000033ed1c	mov	w9, #0x154
000000000033ed20	tst	w8, w9
000000000033ed24	b.ne	0x33ed7c
000000000033ed28	mov	w9, #0x22
000000000033ed2c	tst	w8, w9
000000000033ed30	b.ne	0x33ed58
000000000033ed34	mov	w8, #0x1
000000000033ed38	lsl	w8, w8, w0
000000000033ed3c	mov	w9, #0x88
000000000033ed40	tst	w8, w9
000000000033ed44	b.eq	0x33ed84
000000000033ed48	tst	w23, #0x1
000000000033ed4c	mov	w8, #0x142
000000000033ed50	cinc	w8, w8, ne
000000000033ed54	b	0x33ed64
000000000033ed58	tst	w23, #0x1
000000000033ed5c	mov	w8, #0x142
000000000033ed60	cinc	w8, w8, eq
000000000033ed64	strh	w8, [x19]
000000000033ed68	ldp	x29, x30, [sp, #0x30]
000000000033ed6c	ldp	x20, x19, [sp, #0x20]
000000000033ed70	ldp	x22, x21, [sp, #0x10]
000000000033ed74	ldp	x24, x23, [sp], #0x40
000000000033ed78	ret
000000000033ed7c	mov	w8, #0x88
000000000033ed80	b	0x33ed64
000000000033ed84	bl	__Z9IsCopyingv
000000000033ed88	cmp	w0, #0x0
000000000033ed8c	mov	w8, #0x80
000000000033ed90	b	0x33ed50
```

### `CDPlateBase::GetSelectedColorSet() const`

- **符号原名**：`__ZNK11CDPlateBase19GetSelectedColorSetEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：106 行

```asm
000000000033fd6c	sub	sp, sp, #0x60
000000000033fd70	stp	x22, x21, [sp, #0x30]
000000000033fd74	stp	x20, x19, [sp, #0x40]
000000000033fd78	stp	x29, x30, [sp, #0x50]
000000000033fd7c	add	x29, sp, #0x50
000000000033fd80	mov	x20, x0
000000000033fd84	mov	x19, x8
000000000033fd88	str	xzr, [x8, #0x10]
000000000033fd8c	str	xzr, [x8, #0x8]!
000000000033fd90	str	x8, [x19]
000000000033fd94	ldr	x8, [x0]
000000000033fd98	ldr	x8, [x8, #0xd0]
000000000033fd9c	blr	x8
000000000033fda0	ldr	x8, [x0, #0x10]
000000000033fda4	cbz	x8, 0x33fe38
000000000033fda8	ldr	x8, [x20]
000000000033fdac	ldr	x8, [x8, #0xd0]
000000000033fdb0	mov	x0, x20
000000000033fdb4	blr	x8
000000000033fdb8	ldr	x21, [x0]
000000000033fdbc	ldr	x8, [x20]
000000000033fdc0	ldr	x8, [x8, #0xd0]
000000000033fdc4	mov	x0, x20
000000000033fdc8	blr	x8
000000000033fdcc	add	x8, x0, #0x8
000000000033fdd0	cmp	x21, x8
000000000033fdd4	b.eq	0x33febc
000000000033fdd8	ldr	w1, [x21, #0x1c]
000000000033fddc	mov	x0, x20
000000000033fde0	bl	__ZNK11CDPlateBase19GetItemFromSubIndexEi
000000000033fde4	cbz	x0, 0x33fe00
000000000033fde8	add	x8, sp, #0x18
000000000033fdec	bl	__ZNK13PlateItemBase8GetColorEv
000000000033fdf0	add	x1, sp, #0x18
000000000033fdf4	add	x2, sp, #0x18
000000000033fdf8	mov	x0, x19
000000000033fdfc	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000033fe00	ldr	x8, [x21, #0x8]
000000000033fe04	mov	x9, x21
000000000033fe08	cbz	x8, 0x33fe20
000000000033fe0c	ldr	x9, [x8]
000000000033fe10	mov	x21, x8
000000000033fe14	mov	x8, x9
000000000033fe18	cbnz	x9, 0x33fe0c
000000000033fe1c	b	0x33fdbc
000000000033fe20	ldr	x21, [x9, #0x10]
000000000033fe24	ldr	x8, [x21]
000000000033fe28	cmp	x8, x9
000000000033fe2c	mov	x9, x21
000000000033fe30	b.ne	0x33fe20
000000000033fe34	b	0x33fdbc
000000000033fe38	add	x21, sp, #0x18
000000000033fe3c	add	x8, sp, #0x18
000000000033fe40	mov	x0, x20
000000000033fe44	bl	__ZNK8CDObject19GetSelectedColorSetEv
000000000033fe48	ldr	x1, [sp, #0x18]
000000000033fe4c	add	x2, x21, #0x8
000000000033fe50	mov	x0, x19
000000000033fe54	bl	__ZNSt3__13setI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE6insertB8ue170006INS_21__tree_const_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEEEvT_SE_
000000000033fe58	ldp	x21, x8, [x20, #0xf8]
000000000033fe5c	cmp	x21, x8
000000000033fe60	b.eq	0x33feb0
000000000033fe64	ldr	x9, [x21]
000000000033fe68	ldp	x22, x9, [x9, #0x10]
000000000033fe6c	cmp	x22, x9
000000000033fe70	b.eq	0x33fea8
000000000033fe74	ldr	x0, [x22]
000000000033fe78	add	x8, sp, #0x8
000000000033fe7c	bl	__ZNK13PlateItemBase8GetColorEv
000000000033fe80	add	x1, sp, #0x8
000000000033fe84	add	x2, sp, #0x8
000000000033fe88	mov	x0, x19
000000000033fe8c	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
000000000033fe90	add	x22, x22, #0x8
000000000033fe94	ldr	x8, [x21]
000000000033fe98	ldr	x8, [x8, #0x18]
000000000033fe9c	cmp	x22, x8
000000000033fea0	b.ne	0x33fe74
000000000033fea4	ldr	x8, [x20, #0x100]
000000000033fea8	add	x21, x21, #0x8
000000000033feac	b	0x33fe5c
000000000033feb0	ldr	x1, [sp, #0x20]
000000000033feb4	add	x0, sp, #0x18
000000000033feb8	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000033febc	ldp	x29, x30, [sp, #0x50]
000000000033fec0	ldp	x20, x19, [sp, #0x40]
000000000033fec4	ldp	x22, x21, [sp, #0x30]
000000000033fec8	add	sp, sp, #0x60
000000000033fecc	ret
000000000033fed0	b	0x33fef0
000000000033fed4	b	0x33fee8
000000000033fed8	b	0x33fee8
000000000033fedc	b	0x33fee8
000000000033fee0	b	0x33fee8
000000000033fee4	b	0x33fee8
000000000033fee8	mov	x20, x0
000000000033feec	b	0x33ff00
000000000033fef0	mov	x20, x0
000000000033fef4	ldr	x1, [sp, #0x20]
000000000033fef8	add	x0, sp, #0x18
000000000033fefc	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000033ff00	ldr	x1, [x19, #0x8]
000000000033ff04	mov	x0, x19
000000000033ff08	bl	__ZNSt3__16__treeI7CDColorNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
000000000033ff0c	mov	x0, x20
000000000033ff10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::SetPlateItemProperties(CdSelection const&, CDXPlateItemBase*, PlateItemBase const*, int&) const`

- **符号原名**：`__ZNK11CDPlateBase22SetPlateItemPropertiesERK11CdSelectionP16CDXPlateItemBasePK13PlateItemBaseRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
000000000033d22c	sub	sp, sp, #0x40
000000000033d230	stp	x22, x21, [sp, #0x10]
000000000033d234	stp	x20, x19, [sp, #0x20]
000000000033d238	stp	x29, x30, [sp, #0x30]
000000000033d23c	add	x29, sp, #0x30
000000000033d240	mov	x20, x4
000000000033d244	mov	x22, x3
000000000033d248	mov	x19, x2
000000000033d24c	mov	x21, x1
000000000033d250	ldrb	w8, [x3, #0x58]
000000000033d254	strb	w8, [x2, #0x64]
000000000033d258	ldr	d0, [x3, #0x20]
000000000033d25c	str	d0, [x2, #0x138]
000000000033d260	ldr	q0, [x3, #0x30]
000000000033d264	mov	x8, #0x40f0000000000000
000000000033d268	dup.2d	v1, x8
000000000033d26c	fmul.2d	v0, v0, v1
000000000033d270	fmov.2d	v1, #20.00000000
000000000033d274	fdiv.2d	v0, v0, v1
000000000033d278	fcvtzs.2d	v0, v0
000000000033d27c	xtn.2s	v0, v0
000000000033d280	str	d0, [x2, #0x140]
000000000033d284	mov	x8, sp
000000000033d288	mov	x0, x3
000000000033d28c	bl	__ZNK13PlateItemBase8GetColorEv
000000000033d290	ldr	w8, [sp, #0x8]
000000000033d294	cmp	w8, #0x1
000000000033d298	b.ne	0x33d2f8
000000000033d29c	mov	x8, sp
000000000033d2a0	mov	x0, x22
000000000033d2a4	bl	__ZNK13PlateItemBase8GetColorEv
000000000033d2a8	mov	x0, sp
000000000033d2ac	bl	__Z13GetColorIndexRK7CDColor
000000000033d2b0	ldr	w8, [x19, #0xf0]
000000000033d2b4	orr	w8, w8, #0x10
000000000033d2b8	str	w8, [x19, #0xf0]
000000000033d2bc	strh	w0, [x19, #0x5a]
000000000033d2c0	mov	x8, sp
000000000033d2c4	mov	x0, x22
000000000033d2c8	bl	__ZNK13PlateItemBase8GetColorEv
000000000033d2cc	ldrh	w8, [sp, #0xc]
000000000033d2d0	eor	w8, w8, #0xffff
000000000033d2d4	cbz	w8, 0x33d2f8
000000000033d2d8	mov	x8, sp
000000000033d2dc	mov	x0, x22
000000000033d2e0	bl	__ZNK13PlateItemBase8GetColorEv
000000000033d2e4	ldr	w8, [sp, #0xc]
000000000033d2e8	strh	w8, [x19, #0x60]
000000000033d2ec	ldr	w8, [x19, #0xf4]
000000000033d2f0	orr	w8, w8, #0x1
000000000033d2f4	str	w8, [x19, #0xf4]
000000000033d2f8	ldrb	w8, [x22, #0x48]
000000000033d2fc	cbz	w8, 0x33d30c
000000000033d300	ldrh	w8, [x19, #0x148]
000000000033d304	orr	w8, w8, #0x4
000000000033d308	strh	w8, [x19, #0x148]
000000000033d30c	ldrb	w8, [x22, #0x49]
000000000033d310	cbz	w8, 0x33d320
000000000033d314	ldrh	w8, [x19, #0x148]
000000000033d318	orr	w8, w8, #0x2
000000000033d31c	strh	w8, [x19, #0x148]
000000000033d320	ldrb	w8, [x22, #0x4a]
000000000033d324	cbz	w8, 0x33d334
000000000033d328	ldrh	w8, [x19, #0x148]
000000000033d32c	orr	w8, w8, #0x80
000000000033d330	strh	w8, [x19, #0x148]
000000000033d334	ldr	d0, [x22, #0x40]
000000000033d338	fcmp	d0, #0.0
000000000033d33c	b.eq	0x33d34c
000000000033d340	ldrh	w8, [x19, #0x148]
000000000033d344	orr	w8, w8, #0x200
000000000033d348	strh	w8, [x19, #0x148]
000000000033d34c	ldrb	w8, [x22, #0x59]
000000000033d350	strb	w8, [x19, #0x14a]
000000000033d354	ldr	x0, [x22, #0x18]
000000000033d358	cbz	x0, 0x33d390
000000000033d35c	cbz	w8, 0x33d390
000000000033d360	ldr	w8, [x20]
000000000033d364	add	w8, w8, #0x1
000000000033d368	str	w8, [x20]
000000000033d36c	str	w8, [x0, #0x2c]
000000000033d370	ldr	x8, [x0]
000000000033d374	ldr	x8, [x8, #0x330]
000000000033d378	mov	x1, x21
000000000033d37c	mov	x2, x20
000000000033d380	blr	x8
000000000033d384	mov	x1, x0
000000000033d388	mov	x0, x19
000000000033d38c	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
000000000033d390	ldr	x0, [x22, #0x60]
000000000033d394	cbz	x0, 0x33d3b8
000000000033d398	ldr	x8, [x0]
000000000033d39c	ldr	x8, [x8, #0x330]
000000000033d3a0	mov	x1, x21
000000000033d3a4	mov	x2, x20
000000000033d3a8	blr	x8
000000000033d3ac	mov	x1, x0
000000000033d3b0	mov	x0, x19
000000000033d3b4	bl	0x5748e8 ; symbol stub for: __ZN9CDXObject8AddChildEPS_
000000000033d3b8	ldp	x29, x30, [sp, #0x30]
000000000033d3bc	ldp	x20, x19, [sp, #0x20]
000000000033d3c0	ldp	x22, x21, [sp, #0x10]
000000000033d3c4	add	sp, sp, #0x40
000000000033d3c8	ret
```

### `CDPlateBase::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const`

- **符号原名**：`__ZNK11CDPlateBase9WillTrackERKN2cs15PointTemplate3DIdEEjbbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000033d984	sub	sp, sp, #0x50
000000000033d988	stp	x22, x21, [sp, #0x20]
000000000033d98c	stp	x20, x19, [sp, #0x30]
000000000033d990	stp	x29, x30, [sp, #0x40]
000000000033d994	add	x29, sp, #0x40
000000000033d998	mov	x21, x2
000000000033d99c	mov	x20, x1
000000000033d9a0	mov	x19, x0
000000000033d9a4	bl	__Z14GetCurrentToolv
000000000033d9a8	cmp	w0, #0x6
000000000033d9ac	b.eq	0x33d9d0
000000000033d9b0	bl	__Z14GetCurrentToolv
000000000033d9b4	mov	x22, x0
000000000033d9b8	ldr	x8, [x19]
000000000033d9bc	ldr	x8, [x8, #0x508]
000000000033d9c0	mov	x0, x19
000000000033d9c4	blr	x8
000000000033d9c8	cmp	w22, w0
000000000033d9cc	b.ne	0x33da30
000000000033d9d0	bl	__Z14GetCurrentToolv
000000000033d9d4	cmp	w0, #0x6
000000000033d9d8	b.ne	0x33da04
000000000033d9dc	ldr	x8, [x19, #0x18]
000000000033d9e0	cbnz	x8, 0x33d9ec
000000000033d9e4	ldrb	w8, [x19, #0x20]
000000000033d9e8	cbz	w8, 0x33da04
000000000033d9ec	ldr	x8, [x19]
000000000033d9f0	ldr	x8, [x8, #0xd0]
000000000033d9f4	mov	x0, x19
000000000033d9f8	blr	x8
000000000033d9fc	ldr	x8, [x0, #0x10]
000000000033da00	cbz	x8, 0x33da30
000000000033da04	cmp	w21, #0x1
000000000033da08	b.hi	0x33da28
000000000033da0c	ldr	x8, [x19]
000000000033da10	ldr	x8, [x8, #0x2c0]
000000000033da14	mov	x0, x19
000000000033da18	mov	x1, x20
000000000033da1c	blr	x8
000000000033da20	cmn	w0, #0x1
000000000033da24	b.eq	0x33da4c
000000000033da28	mov	w19, #0x1
000000000033da2c	b	0x33da34
000000000033da30	mov	w19, #0x0
000000000033da34	mov	x0, x19
000000000033da38	ldp	x29, x30, [sp, #0x40]
000000000033da3c	ldp	x20, x19, [sp, #0x30]
000000000033da40	ldp	x22, x21, [sp, #0x20]
000000000033da44	add	sp, sp, #0x50
000000000033da48	ret
000000000033da4c	mov	x0, x19
000000000033da50	bl	__ZNK8CDObject8GetScaleEv
000000000033da54	mov	x1, x0
000000000033da58	mov	x0, sp
000000000033da5c	bl	__ZN6CwPolyC1EPK8DocScale
000000000033da60	add	x1, x19, #0x110
000000000033da64	mov	x0, sp
000000000033da68	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033da6c	add	x1, x19, #0x128
000000000033da70	mov	x0, sp
000000000033da74	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033da78	add	x1, x19, #0x140
000000000033da7c	mov	x0, sp
000000000033da80	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033da84	add	x1, x19, #0x158
000000000033da88	mov	x0, sp
000000000033da8c	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033da90	ldp	d0, d1, [x20]
000000000033da94	mov	x0, sp
000000000033da98	bl	__ZNK6CwPoly8IsInsideEdd
000000000033da9c	cbz	w0, 0x33dac8
000000000033daa0	bl	__Z14GetCurrentToolv
000000000033daa4	mov	x20, x0
000000000033daa8	ldr	x8, [x19]
000000000033daac	ldr	x8, [x8, #0x508]
000000000033dab0	mov	x0, x19
000000000033dab4	blr	x8
000000000033dab8	cmp	w20, w0
000000000033dabc	b.ne	0x33dac8
000000000033dac0	mov	w19, #0x1
000000000033dac4	b	0x33dacc
000000000033dac8	mov	w19, #0x0
000000000033dacc	ldr	x0, [sp]
000000000033dad0	cbz	x0, 0x33da34
000000000033dad4	str	x0, [sp, #0x8]
000000000033dad8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033dadc	b	0x33da34
000000000033dae0	mov	x19, x0
000000000033dae4	ldr	x0, [sp]
000000000033dae8	cbz	x0, 0x33daf4
000000000033daec	str	x0, [sp, #0x8]
000000000033daf0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033daf4	mov	x0, x19
000000000033daf8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN11CDPlateBase4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000033f090	stp	x24, x23, [sp, #-0x40]!
000000000033f094	stp	x22, x21, [sp, #0x10]
000000000033f098	stp	x20, x19, [sp, #0x20]
000000000033f09c	stp	x29, x30, [sp, #0x30]
000000000033f0a0	add	x29, sp, #0x30
000000000033f0a4	mov	x19, x3
000000000033f0a8	mov	x20, x2
000000000033f0ac	mov	x21, x1
000000000033f0b0	mov	x22, x0
000000000033f0b4	ldr	x8, [x0]
000000000033f0b8	ldr	x8, [x8, #0xb0]
000000000033f0bc	blr	x8
000000000033f0c0	ldr	x8, [x22]
000000000033f0c4	ldr	x8, [x8, #0x570]
000000000033f0c8	mov	x0, x22
000000000033f0cc	mov	w1, #0xda
000000000033f0d0	blr	x8
000000000033f0d4	mov	x1, x0
000000000033f0d8	ldr	x8, [x22]
000000000033f0dc	ldr	x8, [x8, #0x1c8]
000000000033f0e0	mov	x0, x22
000000000033f0e4	mov	w2, #0x1
000000000033f0e8	blr	x8
000000000033f0ec	cbz	w21, 0x33f130
000000000033f0f0	mov	x8, x20
000000000033f0f4	ldr	d0, [x8, #0x8]!
000000000033f0f8	ldr	d1, [x22, #0x118]
000000000033f0fc	fmov	d2, #2.00000000
000000000033f100	fnmsub	d0, d0, d2, d1
000000000033f104	str	d0, [x22, #0x118]
000000000033f108	ldr	d0, [x8]
000000000033f10c	ldr	d1, [x22, #0x130]
000000000033f110	fnmsub	d0, d0, d2, d1
000000000033f114	str	d0, [x22, #0x130]
000000000033f118	ldr	d0, [x8]
000000000033f11c	ldr	d1, [x22, #0x148]
000000000033f120	fnmsub	d0, d0, d2, d1
000000000033f124	str	d0, [x22, #0x148]
000000000033f128	add	x9, x22, #0x160
000000000033f12c	b	0x33f16c
000000000033f130	ldr	d0, [x20]
000000000033f134	ldr	d1, [x22, #0x110]
000000000033f138	fmov	d2, #2.00000000
000000000033f13c	fnmsub	d0, d0, d2, d1
000000000033f140	str	d0, [x22, #0x110]
000000000033f144	ldr	d0, [x20]
000000000033f148	ldr	d1, [x22, #0x128]
000000000033f14c	fnmsub	d0, d0, d2, d1
000000000033f150	str	d0, [x22, #0x128]
000000000033f154	ldr	d0, [x20]
000000000033f158	ldr	d1, [x22, #0x140]
000000000033f15c	fnmsub	d0, d0, d2, d1
000000000033f160	str	d0, [x22, #0x140]
000000000033f164	add	x9, x22, #0x158
000000000033f168	mov	x8, x20
000000000033f16c	ldr	d0, [x8]
000000000033f170	ldr	d1, [x9]
000000000033f174	fmov	d2, #2.00000000
000000000033f178	fnmsub	d0, d0, d2, d1
000000000033f17c	str	d0, [x9]
000000000033f180	ldp	x23, x8, [x22, #0xf8]
000000000033f184	cmp	x23, x8
000000000033f188	b.eq	0x33f1d4
000000000033f18c	ldr	x9, [x23]
000000000033f190	ldp	x24, x9, [x9, #0x10]
000000000033f194	cmp	x24, x9
000000000033f198	b.eq	0x33f1cc
000000000033f19c	ldr	x0, [x24], #0x8
000000000033f1a0	ldr	x8, [x0]
000000000033f1a4	ldr	x8, [x8, #0x78]
000000000033f1a8	mov	x1, x21
000000000033f1ac	mov	x2, x20
000000000033f1b0	mov	x3, x19
000000000033f1b4	blr	x8
000000000033f1b8	ldr	x8, [x23]
000000000033f1bc	ldr	x8, [x8, #0x18]
000000000033f1c0	cmp	x24, x8
000000000033f1c4	b.ne	0x33f19c
000000000033f1c8	ldr	x8, [x22, #0x100]
000000000033f1cc	add	x23, x23, #0x8
000000000033f1d0	b	0x33f184
000000000033f1d4	mov	x0, x22
000000000033f1d8	mov	x1, x21
000000000033f1dc	mov	x2, x20
000000000033f1e0	mov	x3, x19
000000000033f1e4	ldp	x29, x30, [sp, #0x30]
000000000033f1e8	ldp	x20, x19, [sp, #0x20]
000000000033f1ec	ldp	x22, x21, [sp, #0x10]
000000000033f1f0	ldp	x24, x23, [sp], #0x40
000000000033f1f4	b	__ZN8CDObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
```

### `CDPlateBase::GetOwnBounds() const`

- **符号原名**：`__ZNK11CDPlateBase12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000033d3cc	sub	sp, sp, #0x80
000000000033d3d0	stp	d15, d14, [sp, #0x20]
000000000033d3d4	stp	d13, d12, [sp, #0x30]
000000000033d3d8	stp	d11, d10, [sp, #0x40]
000000000033d3dc	stp	d9, d8, [sp, #0x50]
000000000033d3e0	stp	x20, x19, [sp, #0x60]
000000000033d3e4	stp	x29, x30, [sp, #0x70]
000000000033d3e8	add	x29, sp, #0x70
000000000033d3ec	mov	x20, x0
000000000033d3f0	mov	x19, x8
000000000033d3f4	ldr	x8, [x0]
000000000033d3f8	ldr	x8, [x8, #0xb8]
000000000033d3fc	blr	x8
000000000033d400	ldp	d0, d1, [x20, #0x110]
000000000033d404	ldp	d2, d3, [x20, #0x140]
000000000033d408	fcmp	d0, d2
000000000033d40c	fcsel	d4, d0, d2, gt
000000000033d410	fcsel	d0, d2, d0, gt
000000000033d414	fcmp	d1, d3
000000000033d418	fcsel	d2, d1, d3, gt
000000000033d41c	fcsel	d1, d3, d1, gt
000000000033d420	ldp	d3, d5, [x20, #0x128]
000000000033d424	fcmp	d1, d5
000000000033d428	fcsel	d1, d1, d5, mi
000000000033d42c	fcmp	d0, d3
000000000033d430	fcsel	d0, d0, d3, mi
000000000033d434	fcmp	d2, d5
000000000033d438	fcsel	d2, d2, d5, gt
000000000033d43c	fcmp	d4, d3
000000000033d440	fcsel	d3, d4, d3, gt
000000000033d444	ldp	d4, d5, [x20, #0x158]
000000000033d448	fcmp	d1, d5
000000000033d44c	fcsel	d9, d1, d5, mi
000000000033d450	fcmp	d0, d4
000000000033d454	fcsel	d11, d0, d4, mi
000000000033d458	stp	d9, d11, [x19]
000000000033d45c	fcmp	d2, d5
000000000033d460	fcsel	d10, d2, d5, gt
000000000033d464	fcmp	d3, d4
000000000033d468	fcsel	d12, d3, d4, gt
000000000033d46c	stp	d10, d12, [x19, #0x10]
000000000033d470	ldr	x8, [x20]
000000000033d474	ldr	x8, [x8, #0x4b0]
000000000033d478	mov	x0, x20
000000000033d47c	blr	x8
000000000033d480	fmov	d8, d0
000000000033d484	add	x8, sp, #0x8
000000000033d488	mov	x0, x20
000000000033d48c	bl	__ZNK11CDPlateBase13GetLaneVectorEv
000000000033d490	ldr	d0, [sp, #0x10]
000000000033d494	fabs	d0, d0
000000000033d498	fadd	d0, d0, d0
000000000033d49c	fmov	d13, #0.50000000
000000000033d4a0	fmul	d0, d0, d13
000000000033d4a4	movi	d14, #0000000000000000
000000000033d4a8	fcmp	d8, d0
000000000033d4ac	b.pl	0x33d4e0
000000000033d4b0	add	x8, sp, #0x8
000000000033d4b4	mov	x0, x20
000000000033d4b8	bl	__ZNK11CDPlateBase13GetLaneVectorEv
000000000033d4bc	ldr	d0, [sp, #0x10]
000000000033d4c0	fabs	d0, d0
000000000033d4c4	fadd	d0, d0, d0
000000000033d4c8	fmul	d8, d0, d13
000000000033d4cc	ldr	x8, [x20]
000000000033d4d0	ldr	x8, [x8, #0x4b0]
000000000033d4d4	mov	x0, x20
000000000033d4d8	blr	x8
000000000033d4dc	fsub	d14, d8, d0
000000000033d4e0	mov	x0, x20
000000000033d4e4	bl	__ZNK8CDObject14GetPropLineWidEv
000000000033d4e8	fadd	d0, d14, d0
000000000033d4ec	fsub	d1, d11, d0
000000000033d4f0	fsub	d2, d9, d0
000000000033d4f4	stp	d2, d1, [x19]
000000000033d4f8	fadd	d1, d12, d0
000000000033d4fc	fadd	d0, d10, d0
000000000033d500	stp	d0, d1, [x19, #0x10]
000000000033d504	ldp	x29, x30, [sp, #0x70]
000000000033d508	ldp	x20, x19, [sp, #0x60]
000000000033d50c	ldp	d9, d8, [sp, #0x50]
000000000033d510	ldp	d11, d10, [sp, #0x40]
000000000033d514	ldp	d13, d12, [sp, #0x30]
000000000033d518	ldp	d15, d14, [sp, #0x20]
000000000033d51c	add	sp, sp, #0x80
000000000033d520	ret
```

### `CDPlateBase::DrawLassoOverlay(CwPortBase&) const`

- **符号原名**：`__ZNK11CDPlateBase16DrawLassoOverlayER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
000000000033d7c8	sub	sp, sp, #0xb0
000000000033d7cc	stp	x22, x21, [sp, #0x80]
000000000033d7d0	stp	x20, x19, [sp, #0x90]
000000000033d7d4	stp	x29, x30, [sp, #0xa0]
000000000033d7d8	add	x29, sp, #0xa0
000000000033d7dc	mov	x2, x1
000000000033d7e0	mov	x19, x0
000000000033d7e4	ldr	x8, [x0, #0x18]
000000000033d7e8	cbz	x8, 0x33d8dc
000000000033d7ec	ldr	x1, [x19, #0x70]
000000000033d7f0	add	x0, sp, #0x20
000000000033d7f4	bl	__ZN16LassoHighlighterC1EP4PageP10CwPortBase
000000000033d7f8	ldr	x21, [x19, #0x8]
000000000033d7fc	add	x20, x19, #0x10
000000000033d800	cmp	x21, x20
000000000033d804	b.eq	0x33d8c0
000000000033d808	ldr	w1, [x21, #0x1c]
000000000033d80c	ldr	x8, [x19]
000000000033d810	ldr	x8, [x8, #0x500]
000000000033d814	mov	x0, x19
000000000033d818	blr	x8
000000000033d81c	cbz	x0, 0x33d878
000000000033d820	ldr	x8, [x0]
000000000033d824	ldr	x9, [x8, #0x1d0]
000000000033d828	mov	x8, sp
000000000033d82c	blr	x9
000000000033d830	add	x0, sp, #0x20
000000000033d834	mov	x1, sp
000000000033d838	bl	__ZNK17HitBoxHighlighter4FillERKN2cs12RectTemplateIdEE
000000000033d83c	ldr	x9, [x21, #0x8]
000000000033d840	cbz	x9, 0x33d854
000000000033d844	mov	x8, x9
000000000033d848	ldr	x9, [x9]
000000000033d84c	cbnz	x9, 0x33d844
000000000033d850	b	0x33d868
000000000033d854	ldr	x8, [x21, #0x10]
000000000033d858	ldr	x9, [x8]
000000000033d85c	cmp	x9, x21
000000000033d860	mov	x21, x8
000000000033d864	b.ne	0x33d854
000000000033d868	mov	x21, x8
000000000033d86c	cmp	x8, x20
000000000033d870	b.ne	0x33d808
000000000033d874	b	0x33d8c0
000000000033d878	ldr	w1, [x21, #0x1c]
000000000033d87c	ldr	x8, [x19]
000000000033d880	ldr	x8, [x8, #0x4e0]
000000000033d884	mov	x0, x19
000000000033d888	blr	x8
000000000033d88c	ldp	x8, x9, [x19, #0xf8]
000000000033d890	cmp	x8, x9
000000000033d894	b.eq	0x33d83c
000000000033d898	mov	x2, x0
000000000033d89c	tbnz	w0, #0x1f, 0x33d83c
000000000033d8a0	sub	x8, x9, x8
000000000033d8a4	lsr	x8, x8, #3
000000000033d8a8	cmp	w2, w8
000000000033d8ac	b.ge	0x33d83c
000000000033d8b0	add	x1, sp, #0x20
000000000033d8b4	mov	x0, x19
000000000033d8b8	bl	__ZNK11CDPlateBase13HighlightLaneERK21ObjectHighlighterBasei
000000000033d8bc	b	0x33d83c
000000000033d8c0	add	x0, sp, #0x20
000000000033d8c4	bl	__ZN16LassoHighlighterD1Ev
000000000033d8c8	ldp	x29, x30, [sp, #0xa0]
000000000033d8cc	ldp	x20, x19, [sp, #0x90]
000000000033d8d0	ldp	x22, x21, [sp, #0x80]
000000000033d8d4	add	sp, sp, #0xb0
000000000033d8d8	ret
000000000033d8dc	mov	x0, x19
000000000033d8e0	mov	x1, x2
000000000033d8e4	ldp	x29, x30, [sp, #0xa0]
000000000033d8e8	ldp	x20, x19, [sp, #0x90]
000000000033d8ec	ldp	x22, x21, [sp, #0x80]
000000000033d8f0	add	sp, sp, #0xb0
000000000033d8f4	b	__ZNK8CDObject16DrawLassoOverlayER10CwPortBase
000000000033d8f8	b	0x33d900
000000000033d8fc	b	0x33d900
000000000033d900	mov	x19, x0
000000000033d904	add	x0, sp, #0x20
000000000033d908	bl	__ZN16LassoHighlighterD1Ev
000000000033d90c	mov	x0, x19
000000000033d910	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::GetTagBasisPos(CDObjectTag*)`

- **符号原名**：`__ZN11CDPlateBase14GetTagBasisPosEP11CDObjectTag`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
000000000033dafc	sub	sp, sp, #0xb0
000000000033db00	stp	d9, d8, [sp, #0x70]
000000000033db04	stp	x22, x21, [sp, #0x80]
000000000033db08	stp	x20, x19, [sp, #0x90]
000000000033db0c	stp	x29, x30, [sp, #0xa0]
000000000033db10	add	x29, sp, #0xa0
000000000033db14	mov	x21, x1
000000000033db18	mov	x20, x0
000000000033db1c	mov	x19, x8
000000000033db20	add	x8, sp, #0x28
000000000033db24	bl	__ZNK11CDPlateBase9LaneDeltaEv
000000000033db28	add	x8, sp, #0x10
000000000033db2c	mov	x0, x20
000000000033db30	mov	w1, #0x0
000000000033db34	bl	__ZNK11CDPlateBase11GetLaneBaseEi
000000000033db38	ldp	x8, x9, [x20, #0xf8]
000000000033db3c	cmp	x8, x9
000000000033db40	b.eq	0x33db90
000000000033db44	ldr	d8, [sp, #0x10]
000000000033db48	ldr	d0, [sp, #0x28]
000000000033db4c	ldur	q1, [sp, #0x30]
000000000033db50	ldur	q2, [sp, #0x18]
000000000033db54	ldr	x10, [x8]
000000000033db58	ldp	x22, x10, [x10, #0x10]
000000000033db5c	cmp	x22, x10
000000000033db60	b.eq	0x33db7c
000000000033db64	ldr	x11, [x22]
000000000033db68	ldr	x11, [x11, #0x18]
000000000033db6c	cmp	x11, x21
000000000033db70	b.eq	0x33dbb8
000000000033db74	add	x22, x22, #0x8
000000000033db78	b	0x33db5c
000000000033db7c	add	x8, x8, #0x8
000000000033db80	fadd	d8, d0, d8
000000000033db84	fadd.2d	v2, v1, v2
000000000033db88	cmp	x8, x9
000000000033db8c	b.ne	0x33db54
000000000033db90	ldr	x8, [x20]
000000000033db94	ldr	x1, [x8, #0x1f8]
000000000033db98	mov	x8, x19
000000000033db9c	mov	x0, x20
000000000033dba0	ldp	x29, x30, [sp, #0xa0]
000000000033dba4	ldp	x20, x19, [sp, #0x90]
000000000033dba8	ldp	x22, x21, [sp, #0x80]
000000000033dbac	ldp	d9, d8, [sp, #0x70]
000000000033dbb0	add	sp, sp, #0xb0
000000000033dbb4	br	x1
000000000033dbb8	ldr	x8, [x20]
000000000033dbbc	ldr	x9, [x8, #0x480]
000000000033dbc0	sub	x8, x29, #0x48
000000000033dbc4	mov	x0, x20
000000000033dbc8	str	q2, [sp]
000000000033dbcc	blr	x9
000000000033dbd0	ldr	x8, [x20]
000000000033dbd4	ldr	x9, [x8, #0x488]
000000000033dbd8	add	x8, sp, #0x40
000000000033dbdc	mov	x0, x20
000000000033dbe0	blr	x9
000000000033dbe4	ldp	d0, d1, [x29, #-0x48]
000000000033dbe8	ldp	d2, d3, [sp, #0x40]
000000000033dbec	fsub	d0, d0, d2
000000000033dbf0	fsub	d1, d1, d3
000000000033dbf4	ldur	d2, [x29, #-0x38]
000000000033dbf8	ldr	d3, [sp, #0x50]
000000000033dbfc	fsub	d2, d2, d3
000000000033dc00	ldr	x8, [x22]
000000000033dc04	ldr	d3, [x8, #0x20]
000000000033dc08	fmul	d0, d0, d3
000000000033dc0c	fmul	d1, d1, d3
000000000033dc10	fmul	d2, d2, d3
000000000033dc14	fadd	d0, d0, d8
000000000033dc18	ldr	q3, [sp]
000000000033dc1c	fadd	d1, d1, d3
000000000033dc20	mov	d3, v3[1]
000000000033dc24	fadd	d2, d2, d3
000000000033dc28	stp	d0, d1, [x19]
000000000033dc2c	str	d2, [x19, #0x10]
000000000033dc30	ldp	x29, x30, [sp, #0xa0]
000000000033dc34	ldp	x20, x19, [sp, #0x90]
000000000033dc38	ldp	x22, x21, [sp, #0x80]
000000000033dc3c	ldp	d9, d8, [sp, #0x70]
000000000033dc40	add	sp, sp, #0xb0
000000000033dc44	ret
```

### `CDPlateBase::Transform(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN11CDPlateBase9TransformERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
000000000033f854	stp	d9, d8, [sp, #-0x40]!
000000000033f858	stp	x22, x21, [sp, #0x10]
000000000033f85c	stp	x20, x19, [sp, #0x20]
000000000033f860	stp	x29, x30, [sp, #0x30]
000000000033f864	add	x29, sp, #0x30
000000000033f868	mov	x20, x1
000000000033f86c	mov	x19, x0
000000000033f870	bl	__ZNK11CDPlateBase8GetWidthEv
000000000033f874	fmov	d9, d0
000000000033f878	mov	x0, x19
000000000033f87c	bl	__ZNK11CDPlateBase9GetHeightEv
000000000033f880	fmov	d8, d0
000000000033f884	mov	x0, x19
000000000033f888	mov	x1, x20
000000000033f88c	bl	__ZN11CDPlateBase18TransformPlateOnlyERKN2cs16MatrixTemplate3DIdEE
000000000033f890	fcmp	d9, #0.0
000000000033f894	b.eq	0x33f980
000000000033f898	fcmp	d8, #0.0
000000000033f89c	b.eq	0x33f980
000000000033f8a0	mov	x0, x19
000000000033f8a4	bl	__ZNK11CDPlateBase8GetWidthEv
000000000033f8a8	fdiv	d9, d0, d9
000000000033f8ac	mov	x0, x19
000000000033f8b0	bl	__ZNK11CDPlateBase9GetHeightEv
000000000033f8b4	fdiv	d8, d0, d8
000000000033f8b8	fmov	d0, #1.00000000
000000000033f8bc	fcmp	d9, d0
000000000033f8c0	fccmp	d8, d0, #0x0, eq
000000000033f8c4	b.eq	0x33f980
000000000033f8c8	ldp	x21, x8, [x19, #0xf8]
000000000033f8cc	cmp	x21, x8
000000000033f8d0	b.eq	0x33f980
000000000033f8d4	ldr	x9, [x21]
000000000033f8d8	ldp	x22, x9, [x9, #0x10]
000000000033f8dc	cmp	x22, x9
000000000033f8e0	b.eq	0x33f978
000000000033f8e4	mov	x0, x19
000000000033f8e8	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000033f8ec	tbnz	w0, #0x0, 0x33f91c
000000000033f8f0	ldr	x1, [x22]
000000000033f8f4	ldr	x8, [x19]
000000000033f8f8	ldr	x8, [x8, #0x580]
000000000033f8fc	mov	x0, x19
000000000033f900	blr	x8
000000000033f904	mov	x1, x0
000000000033f908	ldr	x8, [x19]
000000000033f90c	ldr	x8, [x8, #0x1c8]
000000000033f910	mov	x0, x19
000000000033f914	mov	w2, #0x0
000000000033f918	blr	x8
000000000033f91c	ldr	x0, [x22]
000000000033f920	ldr	d0, [x0, #0x30]
000000000033f924	fmul	d0, d9, d0
000000000033f928	bl	__ZN13PlateItemBase8SetWidthEd
000000000033f92c	ldr	x0, [x22]
000000000033f930	ldr	d0, [x0, #0x38]
000000000033f934	fmul	d0, d8, d0
000000000033f938	bl	__ZN13PlateItemBase9SetHeightEd
000000000033f93c	ldr	x20, [x22], #0x8
000000000033f940	ldr	x8, [x20]
000000000033f944	ldr	x8, [x8, #0x30]
000000000033f948	mov	x0, x20
000000000033f94c	blr	x8
000000000033f950	fmul	d0, d8, d0
000000000033f954	ldr	x8, [x20]
000000000033f958	ldr	x8, [x8, #0x48]
000000000033f95c	mov	x0, x20
000000000033f960	blr	x8
000000000033f964	ldr	x8, [x21]
000000000033f968	ldr	x8, [x8, #0x18]
000000000033f96c	cmp	x22, x8
000000000033f970	b.ne	0x33f8e4
000000000033f974	ldr	x8, [x19, #0x100]
000000000033f978	add	x21, x21, #0x8
000000000033f97c	b	0x33f8cc
000000000033f980	ldp	x29, x30, [sp, #0x30]
000000000033f984	ldp	x20, x19, [sp, #0x20]
000000000033f988	ldp	x22, x21, [sp, #0x10]
000000000033f98c	ldp	d9, d8, [sp], #0x40
000000000033f990	ret
```

### `CDPlateBase::TransformPlateOnly(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN11CDPlateBase18TransformPlateOnlyERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
000000000033f994	sub	sp, sp, #0x50
000000000033f998	stp	x22, x21, [sp, #0x20]
000000000033f99c	stp	x20, x19, [sp, #0x30]
000000000033f9a0	stp	x29, x30, [sp, #0x40]
000000000033f9a4	add	x29, sp, #0x40
000000000033f9a8	mov	x21, x1
000000000033f9ac	mov	x19, x0
000000000033f9b0	add	x20, x0, #0x128
000000000033f9b4	ldr	x8, [x0]
000000000033f9b8	ldr	x8, [x8, #0x570]
000000000033f9bc	mov	w1, #0xcb
000000000033f9c0	blr	x8
000000000033f9c4	mov	x1, x0
000000000033f9c8	ldr	x8, [x19]
000000000033f9cc	ldr	x8, [x8, #0x1c8]
000000000033f9d0	mov	x0, x19
000000000033f9d4	mov	w2, #0x1
000000000033f9d8	blr	x8
000000000033f9dc	add	x1, x19, #0x110
000000000033f9e0	mov	x8, sp
000000000033f9e4	mov	x0, x21
000000000033f9e8	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000033f9ec	ldr	q0, [sp]
000000000033f9f0	str	q0, [x19, #0x110]
000000000033f9f4	ldr	d0, [sp, #0x10]
000000000033f9f8	str	d0, [x19, #0x120]
000000000033f9fc	ldr	x8, [x19]
000000000033fa00	ldr	x8, [x8, #0xb0]
000000000033fa04	mov	x0, x19
000000000033fa08	blr	x8
000000000033fa0c	mov	x8, sp
000000000033fa10	mov	x0, x21
000000000033fa14	mov	x1, x20
000000000033fa18	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000033fa1c	ldr	q0, [sp]
000000000033fa20	str	q0, [x20]
000000000033fa24	ldr	d0, [sp, #0x10]
000000000033fa28	str	d0, [x19, #0x138]
000000000033fa2c	ldr	x8, [x19]
000000000033fa30	ldr	x8, [x8, #0xb0]
000000000033fa34	mov	x0, x19
000000000033fa38	blr	x8
000000000033fa3c	add	x1, x19, #0x140
000000000033fa40	mov	x8, sp
000000000033fa44	mov	x0, x21
000000000033fa48	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000033fa4c	ldr	q0, [sp]
000000000033fa50	str	q0, [x19, #0x140]
000000000033fa54	ldr	d0, [sp, #0x10]
000000000033fa58	str	d0, [x19, #0x150]
000000000033fa5c	ldr	x8, [x19]
000000000033fa60	ldr	x8, [x8, #0xb0]
000000000033fa64	mov	x0, x19
000000000033fa68	blr	x8
000000000033fa6c	add	x1, x20, #0x30
000000000033fa70	mov	x8, sp
000000000033fa74	mov	x0, x21
000000000033fa78	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000033fa7c	ldr	q0, [sp]
000000000033fa80	str	q0, [x20, #0x30]
000000000033fa84	ldr	d0, [sp, #0x10]
000000000033fa88	str	d0, [x19, #0x168]
000000000033fa8c	ldr	x8, [x19]
000000000033fa90	ldr	x8, [x8, #0xb0]
000000000033fa94	mov	x0, x19
000000000033fa98	blr	x8
000000000033fa9c	ldr	x8, [x19]
000000000033faa0	ldr	x8, [x8, #0xb0]
000000000033faa4	mov	x0, x19
000000000033faa8	blr	x8
000000000033faac	ldr	x8, [x19]
000000000033fab0	ldr	x8, [x8, #0x448]
000000000033fab4	mov	x0, x19
000000000033fab8	blr	x8
000000000033fabc	ldp	x29, x30, [sp, #0x40]
000000000033fac0	ldp	x20, x19, [sp, #0x30]
000000000033fac4	ldp	x22, x21, [sp, #0x20]
000000000033fac8	add	sp, sp, #0x50
000000000033facc	ret
```

### `CDPlateBase::SetPos(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN11CDPlateBase6SetPosERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000033cf18	sub	sp, sp, #0x50
000000000033cf1c	stp	x22, x21, [sp, #0x20]
000000000033cf20	stp	x20, x19, [sp, #0x30]
000000000033cf24	stp	x29, x30, [sp, #0x40]
000000000033cf28	add	x29, sp, #0x40
000000000033cf2c	mov	x20, x1
000000000033cf30	mov	x19, x0
000000000033cf34	ldr	x8, [x0]
000000000033cf38	ldr	x9, [x8, #0x1f8]
000000000033cf3c	mov	x8, sp
000000000033cf40	blr	x9
000000000033cf44	ldr	d0, [x20]
000000000033cf48	ldr	d1, [sp]
000000000033cf4c	fcmp	d0, d1
000000000033cf50	b.ne	0x33cf74
000000000033cf54	ldr	d0, [x20, #0x8]
000000000033cf58	ldr	d1, [sp, #0x8]
000000000033cf5c	fcmp	d0, d1
000000000033cf60	b.ne	0x33cf74
000000000033cf64	ldr	d0, [x20, #0x10]
000000000033cf68	ldr	d1, [sp, #0x10]
000000000033cf6c	fcmp	d0, d1
000000000033cf70	b.eq	0x33d018
000000000033cf74	mov	w0, #0x38
000000000033cf78	bl	0x5759bc ; symbol stub for: __Znwm
000000000033cf7c	mov	x21, x0
000000000033cf80	mov	x1, x19
000000000033cf84	bl	__ZN14UndoMoveObjectC1EP8CDObject
000000000033cf88	ldr	x8, [x19]
000000000033cf8c	ldr	x8, [x8, #0x1c8]
000000000033cf90	mov	x0, x19
000000000033cf94	mov	x1, x21
000000000033cf98	mov	w2, #0x0
000000000033cf9c	blr	x8
000000000033cfa0	ldr	x8, [x19]
000000000033cfa4	ldr	x9, [x8, #0x1f8]
000000000033cfa8	mov	x8, sp
000000000033cfac	mov	x0, x19
000000000033cfb0	blr	x9
000000000033cfb4	ldr	d0, [x20, #0x10]
000000000033cfb8	ldr	d1, [sp, #0x10]
000000000033cfbc	fsub	d0, d0, d1
000000000033cfc0	ldr	q1, [x20]
000000000033cfc4	ldr	q2, [sp]
000000000033cfc8	fsub.2d	v1, v1, v2
000000000033cfcc	ldp	q2, q3, [x19, #0x110]
000000000033cfd0	fadd.2d	v2, v1, v2
000000000033cfd4	zip1.2d	v4, v0, v1
000000000033cfd8	fadd.2d	v3, v4, v3
000000000033cfdc	stp	q2, q3, [x19, #0x110]
000000000033cfe0	dup.2d	v2, v1[1]
000000000033cfe4	mov.d	v2[1], v0[0]
000000000033cfe8	ldp	q0, q3, [x19, #0x130]
000000000033cfec	fadd.2d	v0, v2, v0
000000000033cff0	fadd.2d	v1, v1, v3
000000000033cff4	stp	q0, q1, [x19, #0x130]
000000000033cff8	ldp	q0, q1, [x19, #0x150]
000000000033cffc	fadd.2d	v0, v4, v0
000000000033d000	fadd.2d	v1, v2, v1
000000000033d004	stp	q0, q1, [x19, #0x150]
000000000033d008	ldr	x8, [x19]
000000000033d00c	ldr	x8, [x8, #0xb0]
000000000033d010	mov	x0, x19
000000000033d014	blr	x8
000000000033d018	ldp	x29, x30, [sp, #0x40]
000000000033d01c	ldp	x20, x19, [sp, #0x30]
000000000033d020	ldp	x22, x21, [sp, #0x20]
000000000033d024	add	sp, sp, #0x50
000000000033d028	ret
000000000033d02c	mov	x19, x0
000000000033d030	mov	x0, x21
000000000033d034	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033d038	mov	x0, x19
000000000033d03c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::GetSelectionLogicalBounds() const`

- **符号原名**：`__ZNK11CDPlateBase25GetSelectionLogicalBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000033d694	sub	sp, sp, #0x80
000000000033d698	stp	x24, x23, [sp, #0x40]
000000000033d69c	stp	x22, x21, [sp, #0x50]
000000000033d6a0	stp	x20, x19, [sp, #0x60]
000000000033d6a4	stp	x29, x30, [sp, #0x70]
000000000033d6a8	add	x29, sp, #0x70
000000000033d6ac	mov	x19, x0
000000000033d6b0	mov	x20, x8
000000000033d6b4	ldr	x8, [x0, #0x18]
000000000033d6b8	cbz	x8, 0x33d794
000000000033d6bc	ldr	x8, [x19]
000000000033d6c0	ldr	x8, [x8, #0xb8]
000000000033d6c4	mov	x0, x19
000000000033d6c8	blr	x8
000000000033d6cc	movi.2d	v0, #0000000000000000
000000000033d6d0	stp	q0, q0, [x20]
000000000033d6d4	ldr	x22, [x19, #0x8]
000000000033d6d8	add	x21, x19, #0x10
000000000033d6dc	cmp	x22, x21
000000000033d6e0	b.eq	0x33d77c
000000000033d6e4	mov	w23, #0x0
000000000033d6e8	ldr	w1, [x22, #0x1c]
000000000033d6ec	ldr	x8, [x19]
000000000033d6f0	ldr	x8, [x8, #0x500]
000000000033d6f4	mov	x0, x19
000000000033d6f8	blr	x8
000000000033d6fc	cbz	x0, 0x33d744
000000000033d700	tbz	w23, #0x0, 0x33d728
000000000033d704	ldr	x8, [x0]
000000000033d708	ldr	x9, [x8, #0x1d0]
000000000033d70c	mov	x8, sp
000000000033d710	blr	x9
000000000033d714	add	x8, sp, #0x20
000000000033d718	mov	x1, sp
000000000033d71c	mov	x0, x20
000000000033d720	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000033d724	b	0x33d738
000000000033d728	ldr	x8, [x0]
000000000033d72c	ldr	x9, [x8, #0x1d0]
000000000033d730	add	x8, sp, #0x20
000000000033d734	blr	x9
000000000033d738	ldp	q0, q1, [sp, #0x20]
000000000033d73c	stp	q0, q1, [x20]
000000000033d740	mov	w23, #0x1
000000000033d744	ldr	x9, [x22, #0x8]
000000000033d748	cbz	x9, 0x33d75c
000000000033d74c	mov	x8, x9
000000000033d750	ldr	x9, [x9]
000000000033d754	cbnz	x9, 0x33d74c
000000000033d758	b	0x33d770
000000000033d75c	ldr	x8, [x22, #0x10]
000000000033d760	ldr	x9, [x8]
000000000033d764	cmp	x9, x22
000000000033d768	mov	x22, x8
000000000033d76c	b.ne	0x33d75c
000000000033d770	mov	x22, x8
000000000033d774	cmp	x8, x21
000000000033d778	b.ne	0x33d6e8
000000000033d77c	ldp	x29, x30, [sp, #0x70]
000000000033d780	ldp	x20, x19, [sp, #0x60]
000000000033d784	ldp	x22, x21, [sp, #0x50]
000000000033d788	ldp	x24, x23, [sp, #0x40]
000000000033d78c	add	sp, sp, #0x80
000000000033d790	ret
000000000033d794	ldr	x8, [x19]
000000000033d798	ldr	x1, [x8, #0x1d0]
000000000033d79c	mov	x8, x20
000000000033d7a0	mov	x0, x19
000000000033d7a4	ldp	x29, x30, [sp, #0x70]
000000000033d7a8	ldp	x20, x19, [sp, #0x60]
000000000033d7ac	ldp	x22, x21, [sp, #0x50]
000000000033d7b0	ldp	x24, x23, [sp, #0x40]
000000000033d7b4	add	sp, sp, #0x80
000000000033d7b8	br	x1
```

### `CDPlateBase::MoveLanes(int, int)`

- **符号原名**：`__ZN11CDPlateBase9MoveLanesEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000033c840	sub	sp, sp, #0x50
000000000033c844	stp	x24, x23, [sp, #0x10]
000000000033c848	stp	x22, x21, [sp, #0x20]
000000000033c84c	stp	x20, x19, [sp, #0x30]
000000000033c850	stp	x29, x30, [sp, #0x40]
000000000033c854	add	x29, sp, #0x40
000000000033c858	mov	x20, x0
000000000033c85c	ldp	x8, x9, [x20, #0xf8]!
000000000033c860	cmp	x8, x9
000000000033c864	b.eq	0x33c934
000000000033c868	mov	x22, x1
000000000033c86c	tbnz	w1, #0x1f, 0x33c934
000000000033c870	sub	x8, x9, x8
000000000033c874	lsr	x8, x8, #3
000000000033c878	cmp	w8, w22
000000000033c87c	b.le	0x33c934
000000000033c880	mov	x21, x2
000000000033c884	tbnz	w2, #0x1f, 0x33c934
000000000033c888	cmp	w8, w21
000000000033c88c	b.le	0x33c934
000000000033c890	mov	x19, x0
000000000033c894	mov	w0, #0x28
000000000033c898	bl	0x5759bc ; symbol stub for: __Znwm
000000000033c89c	mov	x23, x0
000000000033c8a0	ldr	x8, [x19, #0x70]
000000000033c8a4	ldr	x1, [x8, #0x8]
000000000033c8a8	mov	w2, #0x10e
000000000033c8ac	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000033c8b0	adrp	x8, 866 ; 0x69e000
000000000033c8b4	add	x8, x8, #0xe00
000000000033c8b8	add	x8, x8, #0x10
000000000033c8bc	str	x8, [x23]
000000000033c8c0	str	x19, [x23, #0x18]
000000000033c8c4	stp	w22, w21, [x23, #0x20]
000000000033c8c8	ldr	x8, [x19]
000000000033c8cc	ldr	x8, [x8, #0x1c8]
000000000033c8d0	mov	x0, x19
000000000033c8d4	mov	x1, x23
000000000033c8d8	mov	w2, #0x1
000000000033c8dc	blr	x8
000000000033c8e0	ldp	x8, x9, [x19, #0xf8]
000000000033c8e4	add	x22, x8, w22, uxtw #3
000000000033c8e8	mov	x1, x22
000000000033c8ec	ldr	x10, [x1], #0x8
000000000033c8f0	str	x10, [sp, #0x8]
000000000033c8f4	subs	x23, x9, x1
000000000033c8f8	b.eq	0x33c90c
000000000033c8fc	mov	x0, x22
000000000033c900	mov	x2, x23
000000000033c904	bl	0x575e9c ; symbol stub for: _memmove
000000000033c908	ldr	x8, [x20]
000000000033c90c	add	x9, x22, x23
000000000033c910	str	x9, [x19, #0x100]
000000000033c914	add	x1, x8, w21, uxtw #3
000000000033c918	add	x2, sp, #0x8
000000000033c91c	mov	x0, x20
000000000033c920	bl	__ZNSt3__16vectorIP9PlateLaneNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
000000000033c924	ldr	x8, [x19]
000000000033c928	ldr	x8, [x8, #0xb0]
000000000033c92c	mov	x0, x19
000000000033c930	blr	x8
000000000033c934	ldp	x29, x30, [sp, #0x40]
000000000033c938	ldp	x20, x19, [sp, #0x30]
000000000033c93c	ldp	x22, x21, [sp, #0x20]
000000000033c940	ldp	x24, x23, [sp, #0x10]
000000000033c944	add	sp, sp, #0x50
000000000033c948	ret
000000000033c94c	mov	x19, x0
000000000033c950	mov	x0, x23
000000000033c954	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033c958	mov	x0, x19
000000000033c95c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::SetShowScale(bool, NumericScale*, bool, double, bool, int, int, bool, bool)`

- **符号原名**：`__ZN11CDPlateBase12SetShowScaleEbP12NumericScalebdbiibb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
0000000000340004	sub	sp, sp, #0x80
0000000000340008	stp	d9, d8, [sp, #0x10]
000000000034000c	stp	x28, x27, [sp, #0x20]
0000000000340010	stp	x26, x25, [sp, #0x30]
0000000000340014	stp	x24, x23, [sp, #0x40]
0000000000340018	stp	x22, x21, [sp, #0x50]
000000000034001c	stp	x20, x19, [sp, #0x60]
0000000000340020	stp	x29, x30, [sp, #0x70]
0000000000340024	add	x29, sp, #0x70
0000000000340028	ldrb	w8, [x0, #0x172]
000000000034002c	cmp	w8, w1
0000000000340030	b.ne	0x340058
0000000000340034	ldp	x29, x30, [sp, #0x70]
0000000000340038	ldp	x20, x19, [sp, #0x60]
000000000034003c	ldp	x22, x21, [sp, #0x50]
0000000000340040	ldp	x24, x23, [sp, #0x40]
0000000000340044	ldp	x26, x25, [sp, #0x30]
0000000000340048	ldp	x28, x27, [sp, #0x20]
000000000034004c	ldp	d9, d8, [sp, #0x10]
0000000000340050	add	sp, sp, #0x80
0000000000340054	ret
0000000000340058	mov	x19, x1
000000000034005c	mov	x20, x0
0000000000340060	cbz	w1, 0x3400c4
0000000000340064	ldr	x8, [x20, #0xf0]
0000000000340068	cbnz	x8, 0x3400c4
000000000034006c	mov	x21, x7
0000000000340070	mov	x22, x6
0000000000340074	mov	x23, x5
0000000000340078	mov	x24, x4
000000000034007c	fmov	d8, d0
0000000000340080	mov	x25, x3
0000000000340084	mov	x26, x2
0000000000340088	ldrb	w28, [x29, #0x10]
000000000034008c	mov	w0, #0x98
0000000000340090	bl	0x5759bc ; symbol stub for: __Znwm
0000000000340094	mov	x27, x0
0000000000340098	strb	w28, [sp]
000000000034009c	mov	x1, x20
00000000003400a0	mov	x2, x26
00000000003400a4	mov	x3, x25
00000000003400a8	fmov	d0, d8
00000000003400ac	mov	x4, x24
00000000003400b0	mov	x5, x23
00000000003400b4	mov	x6, x22
00000000003400b8	mov	x7, x21
00000000003400bc	bl	__ZN11SXPlateViewC1EP11CDPlateBaseP12NumericScalebdbiibb
00000000003400c0	str	x27, [x20, #0xf0]
00000000003400c4	mov	x0, x20
00000000003400c8	mov	x1, x19
00000000003400cc	ldp	x29, x30, [sp, #0x70]
00000000003400d0	ldp	x20, x19, [sp, #0x60]
00000000003400d4	ldp	x22, x21, [sp, #0x50]
00000000003400d8	ldp	x24, x23, [sp, #0x40]
00000000003400dc	ldp	x26, x25, [sp, #0x30]
00000000003400e0	ldp	x28, x27, [sp, #0x20]
00000000003400e4	ldp	d9, d8, [sp, #0x10]
00000000003400e8	add	sp, sp, #0x80
00000000003400ec	b	__ZN11CDPlateBase12SetShowScaleEb
00000000003400f0	mov	x19, x0
00000000003400f4	mov	x0, x27
00000000003400f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003400fc	mov	x0, x19
0000000000340100	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK11CDPlateBase4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000033e0e8	sub	sp, sp, #0x40
000000000033e0ec	stp	x20, x19, [sp, #0x20]
000000000033e0f0	stp	x29, x30, [sp, #0x30]
000000000033e0f4	add	x29, sp, #0x30
000000000033e0f8	mov	x19, x1
000000000033e0fc	mov	x20, x0
000000000033e100	ldr	x8, [x0]
000000000033e104	ldr	x9, [x8, #0x1d0]
000000000033e108	mov	x8, sp
000000000033e10c	blr	x9
000000000033e110	mov	x0, x20
000000000033e114	bl	__ZNK8CDObject18GetInternToleranceEv
000000000033e118	ldp	d2, d1, [sp]
000000000033e11c	fsub	d1, d1, d0
000000000033e120	fsub	d2, d2, d0
000000000033e124	ldp	d4, d3, [sp, #0x10]
000000000033e128	fadd	d3, d0, d3
000000000033e12c	fadd	d0, d0, d4
000000000033e130	ldp	d4, d5, [x19]
000000000033e134	adrp	x8, 586 ; 0x588000
000000000033e138	ldr	d6, [x8, #0x3a0]
000000000033e13c	fadd	d7, d4, d6
000000000033e140	fadd	d3, d3, d6
000000000033e144	fadd	d16, d5, d6
000000000033e148	fadd	d0, d0, d6
000000000033e14c	fcmp	d1, d7
000000000033e150	fccmp	d3, d4, #0x4, ls
000000000033e154	fccmp	d2, d16, #0x2, gt
000000000033e158	fccmp	d0, d5, #0x4, ls
000000000033e15c	b.gt	0x33e168
000000000033e160	mov	w19, #0x0
000000000033e164	b	0x33e1b0
000000000033e168	ldr	x8, [x20]
000000000033e16c	ldr	x9, [x8, #0x378]
000000000033e170	mov	x8, sp
000000000033e174	mov	x0, x20
000000000033e178	blr	x9
000000000033e17c	mov	x0, x20
000000000033e180	bl	__ZNK8CDObject18GetInternToleranceEv
000000000033e184	mov	x0, sp
000000000033e188	fmov	d1, d0
000000000033e18c	bl	__ZN6CwPoly7InflateEdd
000000000033e190	ldp	d0, d1, [x19]
000000000033e194	mov	x0, sp
000000000033e198	bl	__ZNK6CwPoly8IsInsideEdd
000000000033e19c	mov	x19, x0
000000000033e1a0	ldr	x0, [sp]
000000000033e1a4	cbz	x0, 0x33e1b0
000000000033e1a8	str	x0, [sp, #0x8]
000000000033e1ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033e1b0	mov	x0, x19
000000000033e1b4	ldp	x29, x30, [sp, #0x30]
000000000033e1b8	ldp	x20, x19, [sp, #0x20]
000000000033e1bc	add	sp, sp, #0x40
000000000033e1c0	ret
000000000033e1c4	mov	x19, x0
000000000033e1c8	ldr	x0, [sp]
000000000033e1cc	cbz	x0, 0x33e1d8
000000000033e1d0	str	x0, [sp, #0x8]
000000000033e1d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033e1d8	mov	x0, x19
000000000033e1dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::GetLaneBase(int) const`

- **符号原名**：`__ZNK11CDPlateBase11GetLaneBaseEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000033dc48	sub	sp, sp, #0xa0
000000000033dc4c	stp	d9, d8, [sp, #0x70]
000000000033dc50	stp	x20, x19, [sp, #0x80]
000000000033dc54	stp	x29, x30, [sp, #0x90]
000000000033dc58	add	x29, sp, #0x90
000000000033dc5c	mov	x20, x0
000000000033dc60	mov	x19, x8
000000000033dc64	ldp	x8, x9, [x0, #0xf8]
000000000033dc68	cmp	x8, x9
000000000033dc6c	b.eq	0x33dc98
000000000033dc70	sub	x8, x9, x8
000000000033dc74	lsr	x8, x8, #3
000000000033dc78	cmp	w8, w1
000000000033dc7c	mov	w8, #-0x1
000000000033dc80	ccmp	w1, w8, #0x4, gt
000000000033dc84	scvtf	d0, w1
000000000033dc88	fmov	d1, #0.50000000
000000000033dc8c	fadd	d0, d0, d1
000000000033dc90	fcsel	d0, d0, d1, gt
000000000033dc94	b	0x33dc9c
000000000033dc98	fmov	d0, #0.50000000
000000000033dc9c	str	q0, [sp]
000000000033dca0	stp	xzr, xzr, [x19]
000000000033dca4	str	xzr, [x19, #0x10]
000000000033dca8	ldr	x8, [x20]
000000000033dcac	ldr	x9, [x8, #0x488]
000000000033dcb0	sub	x8, x29, #0x40
000000000033dcb4	mov	x0, x20
000000000033dcb8	blr	x9
000000000033dcbc	add	x8, sp, #0x30
000000000033dcc0	mov	x0, x20
000000000033dcc4	bl	__ZNK11CDPlateBase9LaneDeltaEv
000000000033dcc8	ldr	d0, [sp, #0x40]
000000000033dccc	ldr	q2, [sp]
000000000033dcd0	fmul	d0, d2, d0
000000000033dcd4	ldur	d1, [x29, #-0x30]
000000000033dcd8	fadd	d8, d0, d1
000000000033dcdc	ldr	q0, [sp, #0x30]
000000000033dce0	fmul.2d	v0, v0, v2[0]
000000000033dce4	ldur	q1, [x29, #-0x40]
000000000033dce8	fadd.2d	v0, v0, v1
000000000033dcec	str	q0, [sp]
000000000033dcf0	add	x8, sp, #0x10
000000000033dcf4	mov	x0, x20
000000000033dcf8	bl	__ZNK11CDPlateBase14GetPlateBorderEv
000000000033dcfc	ldp	q1, q0, [sp]
000000000033dd00	fadd.2d	v0, v1, v0
000000000033dd04	ldr	d1, [sp, #0x20]
000000000033dd08	fadd	d1, d8, d1
000000000033dd0c	str	q0, [x19]
000000000033dd10	str	d1, [x19, #0x10]
000000000033dd14	ldp	x29, x30, [sp, #0x90]
000000000033dd18	ldp	x20, x19, [sp, #0x80]
000000000033dd1c	ldp	d9, d8, [sp, #0x70]
000000000033dd20	add	sp, sp, #0xa0
000000000033dd24	ret
```

### `CDPlateBase::IsLegalTagTextWithExplanation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11CDPlateBase29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000034066c	stp	x20, x19, [sp, #-0x20]!
0000000000340670	stp	x29, x30, [sp, #0x10]
0000000000340674	add	x29, sp, #0x10
0000000000340678	mov	x19, x8
000000000034067c	ldrsb	w8, [x1, #0x17]
0000000000340680	tbnz	w8, #0x1f, 0x3406a0
0000000000340684	and	w9, w8, #0xff
0000000000340688	cmp	w9, #0x2
000000000034068c	b.eq	0x340700
0000000000340690	mov	x8, x1
0000000000340694	cmp	w9, #0x6
0000000000340698	b.eq	0x3406cc
000000000034069c	b	0x3406f0
00000000003406a0	ldr	x8, [x1, #0x8]
00000000003406a4	cmp	x8, #0x2
00000000003406a8	b.ne	0x3406c0
00000000003406ac	ldr	x9, [x1]
00000000003406b0	ldrh	w9, [x9]
00000000003406b4	mov	w10, #0x6672
00000000003406b8	cmp	w9, w10
00000000003406bc	b.eq	0x340710
00000000003406c0	cmp	x8, #0x6
00000000003406c4	b.ne	0x3406f0
00000000003406c8	ldr	x8, [x1]
00000000003406cc	ldr	w9, [x8]
00000000003406d0	mov	w10, #0x616d
00000000003406d4	movk	w10, #0x6b72, lsl #16
00000000003406d8	eor	w9, w9, w10
00000000003406dc	ldrh	w8, [x8, #0x4]
00000000003406e0	mov	w10, #0x7265
00000000003406e4	eor	w8, w8, w10
00000000003406e8	orr	w8, w9, w8
00000000003406ec	cbz	w8, 0x340710
00000000003406f0	mov	x8, x19
00000000003406f4	ldp	x29, x30, [sp, #0x10]
00000000003406f8	ldp	x20, x19, [sp], #0x20
00000000003406fc	b	__ZNK8CDObject29IsLegalTagTextWithExplanationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000340700	ldrh	w8, [x1]
0000000000340704	mov	w9, #0x6672
0000000000340708	cmp	w8, w9
000000000034070c	b.ne	0x3406f0
0000000000340710	mov	x1, x2
0000000000340714	mov	x2, #0x0
0000000000340718	bl	__ZNK11CDPlateBase15IsLegalDistanceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPd
000000000034071c	strb	w0, [x19]
0000000000340720	stp	xzr, xzr, [x19, #0x10]
0000000000340724	str	xzr, [x19, #0x8]
0000000000340728	ldp	x29, x30, [sp, #0x10]
000000000034072c	ldp	x20, x19, [sp], #0x20
0000000000340730	ret
```

### `CDPlateBase::LaneDelta() const`

- **符号原名**：`__ZNK11CDPlateBase9LaneDeltaEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
000000000033ce5c	sub	sp, sp, #0xa0
000000000033ce60	stp	d9, d8, [sp, #0x60]
000000000033ce64	stp	x22, x21, [sp, #0x70]
000000000033ce68	stp	x20, x19, [sp, #0x80]
000000000033ce6c	stp	x29, x30, [sp, #0x90]
000000000033ce70	add	x29, sp, #0x90
000000000033ce74	mov	x19, x0
000000000033ce78	mov	x20, x8
000000000033ce7c	ldp	x9, x8, [x0, #0xf8]
000000000033ce80	sub	x8, x8, x9
000000000033ce84	lsr	x8, x8, #3
000000000033ce88	cmp	w8, #0x1
000000000033ce8c	csinc	w21, w8, wzr, gt
000000000033ce90	add	x8, sp, #0x40
000000000033ce94	bl	__ZNK11CDPlateBase14GetPlateBorderEv
000000000033ce98	ldr	d0, [x19, #0x150]
000000000033ce9c	ldr	d1, [sp, #0x50]
000000000033cea0	fsub	d8, d0, d1
000000000033cea4	add	x22, x19, #0x158
000000000033cea8	scvtf	d2, w21
000000000033ceac	ldr	q0, [x19, #0x140]
000000000033ceb0	ldr	q1, [sp, #0x40]
000000000033ceb4	fsub.2d	v0, v0, v1
000000000033ceb8	stp	q0, q2, [sp]
000000000033cebc	add	x8, sp, #0x20
000000000033cec0	mov	x0, x19
000000000033cec4	bl	__ZNK11CDPlateBase14GetPlateBorderEv
000000000033cec8	ldr	q0, [x22]
000000000033cecc	ldp	q3, q1, [sp, #0x10]
000000000033ced0	fadd.2d	v0, v0, v1
000000000033ced4	ldr	d1, [x19, #0x168]
000000000033ced8	ldr	d2, [sp, #0x30]
000000000033cedc	fadd	d1, d1, d2
000000000033cee0	ldr	q2, [sp]
000000000033cee4	fsub.2d	v0, v2, v0
000000000033cee8	fsub	d1, d8, d1
000000000033ceec	dup.2d	v2, v3[0]
000000000033cef0	fdiv.2d	v0, v0, v2
000000000033cef4	fdiv	d1, d1, d3
000000000033cef8	str	q0, [x20]
000000000033cefc	str	d1, [x20, #0x10]
000000000033cf00	ldp	x29, x30, [sp, #0x90]
000000000033cf04	ldp	x20, x19, [sp, #0x80]
000000000033cf08	ldp	x22, x21, [sp, #0x70]
000000000033cf0c	ldp	d9, d8, [sp, #0x60]
000000000033cf10	add	sp, sp, #0xa0
000000000033cf14	ret
```

### `CDPlateBase::SetTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CDObjectTag*, bool)`

- **符号原名**：`__ZN11CDPlateBase6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
000000000033ff48	stp	x22, x21, [sp, #-0x30]!
000000000033ff4c	stp	x20, x19, [sp, #0x10]
000000000033ff50	stp	x29, x30, [sp, #0x20]
000000000033ff54	add	x29, sp, #0x20
000000000033ff58	mov	x19, x3
000000000033ff5c	mov	x20, x2
000000000033ff60	mov	x21, x1
000000000033ff64	mov	x22, x0
000000000033ff68	cbz	x2, 0x33ff8c
000000000033ff6c	mov	x0, x22
000000000033ff70	mov	x1, x21
000000000033ff74	mov	x2, x20
000000000033ff78	mov	x3, x19
000000000033ff7c	ldp	x29, x30, [sp, #0x20]
000000000033ff80	ldp	x20, x19, [sp, #0x10]
000000000033ff84	ldp	x22, x21, [sp], #0x30
000000000033ff88	b	__ZN8CDObject6SetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP11CDObjectTagb
000000000033ff8c	mov	x0, x22
000000000033ff90	mov	x1, x21
000000000033ff94	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000033ff98	cbz	x0, 0x33ff6c
000000000033ff9c	ldrsb	w9, [x21, #0x17]
000000000033ffa0	tbnz	w9, #0x1f, 0x33ffb4
000000000033ffa4	mov	x8, x21
000000000033ffa8	cmp	w9, #0x2
000000000033ffac	b.ne	0x33ff6c
000000000033ffb0	b	0x33ffc4
000000000033ffb4	ldr	x8, [x21, #0x8]
000000000033ffb8	cmp	x8, #0x2
000000000033ffbc	b.ne	0x33ff6c
000000000033ffc0	ldr	x8, [x21]
000000000033ffc4	ldrh	w8, [x8]
000000000033ffc8	mov	w9, #0x6672
000000000033ffcc	cmp	w8, w9
000000000033ffd0	b.ne	0x33ff6c
000000000033ffd4	mov	x0, x22
000000000033ffd8	bl	__ZNK8CDObject9IsUndoingEv
000000000033ffdc	tbnz	w0, #0x0, 0x33ff6c
000000000033ffe0	mov	x0, x22
000000000033ffe4	mov	x1, x21
000000000033ffe8	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000033ffec	mov	x1, x0
000000000033fff0	ldr	x8, [x22]
000000000033fff4	ldr	x8, [x8, #0x158]
000000000033fff8	mov	x0, x22
000000000033fffc	blr	x8
0000000000340000	b	0x33ff6c
```

### `CDPlateBase::GetItemFromSubIndex(int) const`

- **符号原名**：`__ZNK11CDPlateBase19GetItemFromSubIndexEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000033d5e4	stp	x22, x21, [sp, #-0x30]!
000000000033d5e8	stp	x20, x19, [sp, #0x10]
000000000033d5ec	stp	x29, x30, [sp, #0x20]
000000000033d5f0	add	x29, sp, #0x20
000000000033d5f4	cmp	w1, #0x100
000000000033d5f8	b.lt	0x33d680
000000000033d5fc	mov	x19, x1
000000000033d600	mov	x20, x0
000000000033d604	ldr	x8, [x0]
000000000033d608	ldr	x8, [x8, #0x4e0]
000000000033d60c	blr	x8
000000000033d610	ldp	x9, x10, [x20, #0xf8]
000000000033d614	cmp	x9, x10
000000000033d618	b.eq	0x33d680
000000000033d61c	mov	x8, x0
000000000033d620	mov	x0, #0x0
000000000033d624	tbnz	w8, #0x1f, 0x33d684
000000000033d628	sub	x10, x10, x9
000000000033d62c	lsr	x10, x10, #3
000000000033d630	cmp	w8, w10
000000000033d634	b.ge	0x33d684
000000000033d638	ldr	x21, [x9, w8, uxtw #3]
000000000033d63c	ldr	x8, [x20]
000000000033d640	ldr	x8, [x8, #0x4e8]
000000000033d644	mov	x0, x20
000000000033d648	mov	x1, x19
000000000033d64c	blr	x8
000000000033d650	ldp	x9, x10, [x21, #0x10]
000000000033d654	cmp	x9, x10
000000000033d658	b.eq	0x33d680
000000000033d65c	mov	x8, x0
000000000033d660	mov	x0, #0x0
000000000033d664	tbnz	w8, #0x1f, 0x33d684
000000000033d668	sub	x10, x10, x9
000000000033d66c	lsr	x10, x10, #3
000000000033d670	cmp	w8, w10
000000000033d674	b.gt	0x33d684
000000000033d678	ldr	x0, [x9, w8, uxtw #3]
000000000033d67c	b	0x33d684
000000000033d680	mov	x0, #0x0
000000000033d684	ldp	x29, x30, [sp, #0x20]
000000000033d688	ldp	x20, x19, [sp, #0x10]
000000000033d68c	ldp	x22, x21, [sp], #0x30
000000000033d690	ret
```

### `CDPlateBase::IsSubObjectSelected(int) const`

- **符号原名**：`__ZNK11CDPlateBase19IsSubObjectSelectedEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000003404e8	sub	sp, sp, #0x40
00000000003404ec	stp	x20, x19, [sp, #0x20]
00000000003404f0	stp	x29, x30, [sp, #0x30]
00000000003404f4	add	x29, sp, #0x30
00000000003404f8	mov	x19, x1
00000000003404fc	ldr	x8, [x0]
0000000000340500	ldr	x8, [x8, #0xd0]
0000000000340504	blr	x8
0000000000340508	mov	x1, x0
000000000034050c	add	x20, sp, #0x8
0000000000340510	add	x0, sp, #0x8
0000000000340514	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006ERKS5_
0000000000340518	ldr	x9, [sp, #0x8]
000000000034051c	add	x8, x20, #0x8
0000000000340520	cmp	x9, x8
0000000000340524	b.eq	0x340570
0000000000340528	ldr	w10, [x9, #0x1c]
000000000034052c	cmp	w10, w19
0000000000340530	b.eq	0x340570
0000000000340534	ldr	x11, [x9, #0x8]
0000000000340538	cbz	x11, 0x34054c
000000000034053c	mov	x10, x11
0000000000340540	ldr	x11, [x11]
0000000000340544	cbnz	x11, 0x34053c
0000000000340548	b	0x340560
000000000034054c	ldr	x10, [x9, #0x10]
0000000000340550	ldr	x11, [x10]
0000000000340554	cmp	x11, x9
0000000000340558	mov	x9, x10
000000000034055c	b.ne	0x34054c
0000000000340560	mov	x9, x10
0000000000340564	cmp	x10, x8
0000000000340568	b.ne	0x340528
000000000034056c	mov	x9, x8
0000000000340570	cmp	x9, x8
0000000000340574	cset	w19, ne
0000000000340578	ldr	x1, [sp, #0x10]
000000000034057c	add	x0, sp, #0x8
0000000000340580	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000340584	mov	x0, x19
0000000000340588	ldp	x29, x30, [sp, #0x30]
000000000034058c	ldp	x20, x19, [sp, #0x20]
0000000000340590	add	sp, sp, #0x40
0000000000340594	ret
```

### `CDPlateBase::InsertLane(PlateLane*, int)`

- **符号原名**：`__ZN11CDPlateBase10InsertLaneEP9PlateLanei`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000033cbb4	sub	sp, sp, #0x40
000000000033cbb8	stp	x22, x21, [sp, #0x10]
000000000033cbbc	stp	x20, x19, [sp, #0x20]
000000000033cbc0	stp	x29, x30, [sp, #0x30]
000000000033cbc4	add	x29, sp, #0x30
000000000033cbc8	mov	x20, x2
000000000033cbcc	mov	x21, x1
000000000033cbd0	mov	x19, x0
000000000033cbd4	str	x1, [sp, #0x8]
000000000033cbd8	bl	__ZNK8CDObject14IsUndoDisabledEv
000000000033cbdc	tbnz	w0, #0x0, 0x33cc14
000000000033cbe0	mov	w0, #0x48
000000000033cbe4	bl	0x5759bc ; symbol stub for: __Znwm
000000000033cbe8	mov	x22, x0
000000000033cbec	mov	x1, x19
000000000033cbf0	mov	x2, x21
000000000033cbf4	mov	w3, #0x1
000000000033cbf8	bl	__ZN17UndoAddRemoveLaneC2EP11CDPlateBaseP9PlateLaneb
000000000033cbfc	ldr	x8, [x19]
000000000033cc00	ldr	x8, [x8, #0x1c8]
000000000033cc04	mov	x0, x19
000000000033cc08	mov	x1, x22
000000000033cc0c	mov	w2, #0x1
000000000033cc10	blr	x8
000000000033cc14	mov	x0, x19
000000000033cc18	ldr	x8, [x0, #0xf8]!
000000000033cc1c	add	x1, x8, w20, sxtw #3
000000000033cc20	add	x2, sp, #0x8
000000000033cc24	bl	__ZNSt3__16vectorIP9PlateLaneNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
000000000033cc28	ldr	x8, [x19]
000000000033cc2c	ldr	x8, [x8, #0xb0]
000000000033cc30	mov	x0, x19
000000000033cc34	blr	x8
000000000033cc38	ldp	x29, x30, [sp, #0x30]
000000000033cc3c	ldp	x20, x19, [sp, #0x20]
000000000033cc40	ldp	x22, x21, [sp, #0x10]
000000000033cc44	add	sp, sp, #0x40
000000000033cc48	ret
000000000033cc4c	mov	x19, x0
000000000033cc50	mov	x0, x22
000000000033cc54	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033cc58	mov	x0, x19
000000000033cc5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::GetPlateBorder() const`

- **符号原名**：`__ZNK11CDPlateBase14GetPlateBorderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
000000000033f1f8	sub	sp, sp, #0x40
000000000033f1fc	stp	d9, d8, [sp, #0x10]
000000000033f200	stp	x20, x19, [sp, #0x20]
000000000033f204	stp	x29, x30, [sp, #0x30]
000000000033f208	add	x29, sp, #0x30
000000000033f20c	mov	x19, x8
000000000033f210	add	x8, x0, #0x158
000000000033f214	ldr	q0, [x0, #0x140]
000000000033f218	ldr	q1, [x8]
000000000033f21c	fsub.2d	v2, v0, v1
000000000033f220	str	q2, [sp]
000000000033f224	ldr	d0, [x0, #0x150]
000000000033f228	ldr	d1, [x0, #0x168]
000000000033f22c	fsub	d8, d0, d1
000000000033f230	str	q2, [x19]
000000000033f234	str	d8, [x19, #0x10]
000000000033f238	ldr	x8, [x0]
000000000033f23c	ldr	x8, [x8, #0x538]
000000000033f240	blr	x8
000000000033f244	ldr	q3, [sp]
000000000033f248	fmul.2d	v1, v3, v3
000000000033f24c	mov	d1, v1[1]
000000000033f250	fmla.d	d1, d3, v3[0]
000000000033f254	fmadd	d1, d8, d8, d1
000000000033f258	fsqrt	d1, d1
000000000033f25c	adrp	x8, 585 ; 0x588000
000000000033f260	ldr	d2, [x8, #0x3a0]
000000000033f264	fcmp	d1, d2
000000000033f268	b.le	0x33f288
000000000033f26c	fmov	d2, #0.50000000
000000000033f270	fmul	d0, d0, d2
000000000033f274	fdiv	d0, d0, d1
000000000033f278	fmul.2d	v1, v3, v0[0]
000000000033f27c	str	q1, [x19]
000000000033f280	fmul	d0, d8, d0
000000000033f284	str	d0, [x19, #0x10]
000000000033f288	ldp	x29, x30, [sp, #0x30]
000000000033f28c	ldp	x20, x19, [sp, #0x20]
000000000033f290	ldp	d9, d8, [sp, #0x10]
000000000033f294	add	sp, sp, #0x40
000000000033f298	ret
```

### `CDPlateBase::GetMinimumWidth() const`

- **符号原名**：`__ZNK11CDPlateBase15GetMinimumWidthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000340414	sub	sp, sp, #0x50
0000000000340418	stp	d9, d8, [sp, #0x20]
000000000034041c	stp	x20, x19, [sp, #0x30]
0000000000340420	stp	x29, x30, [sp, #0x40]
0000000000340424	add	x29, sp, #0x40
0000000000340428	mov	x19, x0
000000000034042c	ldp	x9, x8, [x0, #0xf8]
0000000000340430	subs	x8, x8, x9
0000000000340434	b.eq	0x340458
0000000000340438	asr	x8, x8, #3
000000000034043c	ucvtf	d8, x8
0000000000340440	ldr	x8, [x19]
0000000000340444	ldr	x8, [x8, #0x538]
0000000000340448	mov	x0, x19
000000000034044c	blr	x8
0000000000340450	fmul	d0, d0, d8
0000000000340454	b	0x340468
0000000000340458	ldr	x8, [x19]
000000000034045c	ldr	x8, [x8, #0x538]
0000000000340460	mov	x0, x19
0000000000340464	blr	x8
0000000000340468	fcvtzs	w20, d0
000000000034046c	add	x8, sp, #0x8
0000000000340470	mov	x0, x19
0000000000340474	bl	__ZNK11CDPlateBase14GetPlateBorderEv
0000000000340478	ldp	d0, d1, [sp, #0x8]
000000000034047c	fmul	d1, d1, d1
0000000000340480	fmadd	d0, d0, d0, d1
0000000000340484	fsqrt	d0, d0
0000000000340488	scvtf	d1, w20
000000000034048c	fmov	d2, #2.00000000
0000000000340490	fmadd	d0, d0, d2, d1
0000000000340494	fcvtzs	w8, d0
0000000000340498	scvtf	d0, w8
000000000034049c	ldp	x29, x30, [sp, #0x40]
00000000003404a0	ldp	x20, x19, [sp, #0x30]
00000000003404a4	ldp	d9, d8, [sp, #0x20]
00000000003404a8	add	sp, sp, #0x50
00000000003404ac	ret
```

### `CDPlateBase::CDPlateBase(Page const*)`

- **符号原名**：`__ZN11CDPlateBaseC2EPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000033c434	sub	sp, sp, #0x30
000000000033c438	stp	x20, x19, [sp, #0x10]
000000000033c43c	stp	x29, x30, [sp, #0x20]
000000000033c440	add	x29, sp, #0x20
000000000033c444	mov	x19, x0
000000000033c448	bl	__ZN8CDObjectC2EP4Page
000000000033c44c	adrp	x8, 866 ; 0x69e000
000000000033c450	add	x8, x8, #0x858
000000000033c454	str	x8, [x0]
000000000033c458	movi.2d	v0, #0000000000000000
000000000033c45c	stp	q0, q0, [x0, #0xf0]
000000000033c460	stp	q0, q0, [x0, #0x110]
000000000033c464	stp	q0, q0, [x0, #0x130]
000000000033c468	stp	q0, q0, [x0, #0x150]
000000000033c46c	mov	w8, #0x1
000000000033c470	strh	w8, [x0, #0x170]
000000000033c474	strb	wzr, [x0, #0x172]
000000000033c478	mov	x8, sp
000000000033c47c	bl	__ZNK8CDObject8GetColorEv
000000000033c480	ldr	x8, [x19]
000000000033c484	ldr	x8, [x8, #0x318]
000000000033c488	mov	x1, sp
000000000033c48c	mov	x0, x19
000000000033c490	blr	x8
000000000033c494	mov	x0, x19
000000000033c498	ldp	x29, x30, [sp, #0x20]
000000000033c49c	ldp	x20, x19, [sp, #0x10]
000000000033c4a0	add	sp, sp, #0x30
000000000033c4a4	ret
000000000033c4a8	mov	x20, x0
000000000033c4ac	ldr	x0, [x19, #0xf8]
000000000033c4b0	cbz	x0, 0x33c4bc
000000000033c4b4	str	x0, [x19, #0x100]
000000000033c4b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033c4bc	mov	x0, x19
000000000033c4c0	bl	__ZN8CDObjectD2Ev
000000000033c4c4	mov	x0, x20
000000000033c4c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::~CDPlateBase()`

- **符号原名**：`__ZN11CDPlateBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000033c4cc	stp	x20, x19, [sp, #-0x20]!
000000000033c4d0	stp	x29, x30, [sp, #0x10]
000000000033c4d4	add	x29, sp, #0x10
000000000033c4d8	mov	x19, x0
000000000033c4dc	adrp	x8, 866 ; 0x69e000
000000000033c4e0	add	x8, x8, #0x858
000000000033c4e4	str	x8, [x0]
000000000033c4e8	ldp	x20, x8, [x0, #0xf8]
000000000033c4ec	cmp	x20, x8
000000000033c4f0	b.eq	0x33c51c
000000000033c4f4	ldr	x0, [x20]
000000000033c4f8	cbz	x0, 0x33c50c
000000000033c4fc	ldr	x8, [x0]
000000000033c500	ldr	x8, [x8, #0x8]
000000000033c504	blr	x8
000000000033c508	ldr	x8, [x19, #0x100]
000000000033c50c	add	x20, x20, #0x8
000000000033c510	cmp	x20, x8
000000000033c514	b.ne	0x33c4f4
000000000033c518	ldr	x20, [x19, #0xf8]
000000000033c51c	str	x20, [x19, #0x100]
000000000033c520	ldr	x0, [x19, #0xf0]
000000000033c524	cbz	x0, 0x33c544
000000000033c528	ldrb	w8, [x19, #0x172]
000000000033c52c	cbz	w8, 0x33c544
000000000033c530	ldr	x8, [x0]
000000000033c534	ldr	x8, [x8, #0x8]
000000000033c538	blr	x8
000000000033c53c	str	xzr, [x19, #0xf0]
000000000033c540	ldr	x20, [x19, #0xf8]
000000000033c544	cbz	x20, 0x33c554
000000000033c548	str	x20, [x19, #0x100]
000000000033c54c	mov	x0, x20
000000000033c550	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033c554	mov	x0, x19
000000000033c558	ldp	x29, x30, [sp, #0x10]
000000000033c55c	ldp	x20, x19, [sp], #0x20
000000000033c560	b	__ZN8CDObjectD2Ev
```

### `CDPlateBase::IsLegalDistance(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*) const`

- **符号原名**：`__ZNK11CDPlateBase15IsLegalDistanceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000033c56c	sub	sp, sp, #0x40
000000000033c570	stp	x20, x19, [sp, #0x20]
000000000033c574	stp	x29, x30, [sp, #0x30]
000000000033c578	add	x29, sp, #0x30
000000000033c57c	mov	x19, x2
000000000033c580	mov	x0, x1
000000000033c584	add	x8, sp, #0x8
000000000033c588	bl	__ZN13PlateItemBase12GetValStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000033c58c	ldrb	w9, [sp, #0x1f]
000000000033c590	sxtb	w8, w9
000000000033c594	ldr	x10, [sp, #0x10]
000000000033c598	cmp	w8, #0x0
000000000033c59c	csel	x20, x10, x9, lt
000000000033c5a0	cbz	x19, 0x33c5c4
000000000033c5a4	cbz	x20, 0x33c5c4
000000000033c5a8	ldr	x9, [sp, #0x8]
000000000033c5ac	cmp	w8, #0x0
000000000033c5b0	add	x8, sp, #0x8
000000000033c5b4	csel	x0, x9, x8, lt
000000000033c5b8	bl	0x5743f0 ; symbol stub for: __ZN2cs8StrToDubEPKc
000000000033c5bc	str	d0, [x19]
000000000033c5c0	ldrb	w8, [sp, #0x1f]
000000000033c5c4	tbz	w8, #0x7, 0x33c5d0
000000000033c5c8	ldr	x0, [sp, #0x8]
000000000033c5cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033c5d0	cmp	x20, #0x0
000000000033c5d4	cset	w0, ne
000000000033c5d8	ldp	x29, x30, [sp, #0x30]
000000000033c5dc	ldp	x20, x19, [sp, #0x20]
000000000033c5e0	add	sp, sp, #0x40
000000000033c5e4	ret
000000000033c5e8	mov	x19, x0
000000000033c5ec	ldrsb	w8, [sp, #0x1f]
000000000033c5f0	tbz	w8, #0x1f, 0x33c5fc
000000000033c5f4	ldr	x0, [sp, #0x8]
000000000033c5f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033c5fc	mov	x0, x19
000000000033c600	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::IsEditableTag(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK11CDPlateBase13IsEditableTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
0000000000340734	ldrsb	w8, [x1, #0x17]
0000000000340738	tbnz	w8, #0x1f, 0x340754
000000000034073c	and	w8, w8, #0xff
0000000000340740	cmp	w8, #0x2
0000000000340744	b.eq	0x3407b0
0000000000340748	cmp	w8, #0x6
000000000034074c	b.eq	0x340780
0000000000340750	b	0x3407a8
0000000000340754	ldr	x8, [x1, #0x8]
0000000000340758	cmp	x8, #0x2
000000000034075c	b.ne	0x340774
0000000000340760	ldr	x9, [x1]
0000000000340764	ldrh	w9, [x9]
0000000000340768	mov	w10, #0x6672
000000000034076c	cmp	w9, w10
0000000000340770	b.eq	0x3407c4
0000000000340774	cmp	x8, #0x6
0000000000340778	b.ne	0x3407a8
000000000034077c	ldr	x1, [x1]
0000000000340780	ldr	w8, [x1]
0000000000340784	mov	w9, #0x616d
0000000000340788	movk	w9, #0x6b72, lsl #16
000000000034078c	eor	w8, w8, w9
0000000000340790	ldrh	w9, [x1, #0x4]
0000000000340794	mov	w10, #0x7265
0000000000340798	eor	w9, w9, w10
000000000034079c	orr	w8, w8, w9
00000000003407a0	cmp	w8, #0x0
00000000003407a4	b	0x3407bc
00000000003407a8	mov	w0, #0x0
00000000003407ac	ret
00000000003407b0	ldrh	w8, [x1]
00000000003407b4	mov	w9, #0x6672
00000000003407b8	cmp	w8, w9
00000000003407bc	cset	w0, eq
00000000003407c0	ret
00000000003407c4	mov	w0, #0x1
00000000003407c8	ret
```

### `CDPlateBase::SetShowScale(bool)`

- **符号原名**：`__ZN11CDPlateBase12SetShowScaleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000340104	stp	x22, x21, [sp, #-0x30]!
0000000000340108	stp	x20, x19, [sp, #0x10]
000000000034010c	stp	x29, x30, [sp, #0x20]
0000000000340110	add	x29, sp, #0x20
0000000000340114	ldrb	w8, [x0, #0x172]
0000000000340118	cmp	w8, w1
000000000034011c	b.ne	0x340130
0000000000340120	ldp	x29, x30, [sp, #0x20]
0000000000340124	ldp	x20, x19, [sp, #0x10]
0000000000340128	ldp	x22, x21, [sp], #0x30
000000000034012c	ret
0000000000340130	mov	x20, x1
0000000000340134	mov	x19, x0
0000000000340138	mov	w0, #0x28
000000000034013c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000340140	mov	x21, x0
0000000000340144	mov	x1, x19
0000000000340148	bl	__ZN19UndoChangeShowScaleC2EP11CDPlateBase
000000000034014c	ldr	x8, [x19]
0000000000340150	ldr	x8, [x8, #0x1c8]
0000000000340154	mov	x0, x19
0000000000340158	mov	x1, x21
000000000034015c	mov	w2, #0x1
0000000000340160	blr	x8
0000000000340164	strb	w20, [x19, #0x172]
0000000000340168	ldr	x8, [x19]
000000000034016c	ldr	x1, [x8, #0xb0]
0000000000340170	mov	x0, x19
0000000000340174	ldp	x29, x30, [sp, #0x20]
0000000000340178	ldp	x20, x19, [sp, #0x10]
000000000034017c	ldp	x22, x21, [sp], #0x30
0000000000340180	br	x1
0000000000340184	mov	x19, x0
0000000000340188	mov	x0, x21
000000000034018c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340190	mov	x0, x19
0000000000340194	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::GetBoundsAsPoly() const`

- **符号原名**：`__ZNK11CDPlateBase15GetBoundsAsPolyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000033d524	stp	x22, x21, [sp, #-0x30]!
000000000033d528	stp	x20, x19, [sp, #0x10]
000000000033d52c	stp	x29, x30, [sp, #0x20]
000000000033d530	add	x29, sp, #0x20
000000000033d534	mov	x21, x0
000000000033d538	mov	x19, x8
000000000033d53c	bl	__ZNK8CDObject8GetScaleEv
000000000033d540	mov	x1, x0
000000000033d544	mov	x0, x19
000000000033d548	bl	__ZN6CwPolyC1EPK8DocScale
000000000033d54c	add	x20, x21, #0x110
000000000033d550	mov	x1, x20
000000000033d554	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033d558	add	x1, x21, #0x128
000000000033d55c	mov	x0, x19
000000000033d560	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033d564	add	x1, x21, #0x140
000000000033d568	mov	x0, x19
000000000033d56c	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033d570	add	x1, x21, #0x158
000000000033d574	mov	x0, x19
000000000033d578	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033d57c	mov	x0, x19
000000000033d580	mov	x1, x20
000000000033d584	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
000000000033d588	ldp	x29, x30, [sp, #0x20]
000000000033d58c	ldp	x20, x19, [sp, #0x10]
000000000033d590	ldp	x22, x21, [sp], #0x30
000000000033d594	ret
000000000033d598	mov	x20, x0
000000000033d59c	ldr	x0, [x19]
000000000033d5a0	cbz	x0, 0x33d5ac
000000000033d5a4	str	x0, [x19, #0x8]
000000000033d5a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000033d5ac	mov	x0, x20
000000000033d5b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDPlateBase::ReadCDX(CDXGraphicObject const*, FontConversionTable&)`

- **符号原名**：`__ZN11CDPlateBase7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000340598	stp	x22, x21, [sp, #-0x30]!
000000000034059c	stp	x20, x19, [sp, #0x10]
00000000003405a0	stp	x29, x30, [sp, #0x20]
00000000003405a4	add	x29, sp, #0x20
00000000003405a8	cbz	x1, 0x340618
00000000003405ac	mov	x19, x2
00000000003405b0	mov	x20, x0
00000000003405b4	adrp	x8, 826 ; 0x67a000
00000000003405b8	ldr	x8, [x8, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
00000000003405bc	adrp	x2, 826 ; 0x67a000
00000000003405c0	ldr	x2, [x2, #0x790] ; literal pool symbol address: __ZTI12CDXPlateBase
00000000003405c4	mov	x0, x1
00000000003405c8	mov	x1, x8
00000000003405cc	mov	x3, #0x0
00000000003405d0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003405d4	cbz	x0, 0x340618
00000000003405d8	mov	x21, x0
00000000003405dc	ldrb	w1, [x0, #0x158]
00000000003405e0	mov	x0, x20
00000000003405e4	bl	__ZN11CDPlateBase14SetShowBordersEb
00000000003405e8	ldrb	w8, [x21, #0x15a]
00000000003405ec	cbz	w8, 0x3405fc
00000000003405f0	ldrb	w1, [x21, #0x159]
00000000003405f4	mov	x0, x20
00000000003405f8	bl	__ZN11CDPlateBase14SetTransparentEb
00000000003405fc	mov	x0, x20
0000000000340600	mov	x1, x21
0000000000340604	mov	x2, x19
0000000000340608	ldp	x29, x30, [sp, #0x20]
000000000034060c	ldp	x20, x19, [sp, #0x10]
0000000000340610	ldp	x22, x21, [sp], #0x30
0000000000340614	b	__ZN8CDObject7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable
0000000000340618	ldp	x29, x30, [sp, #0x20]
000000000034061c	ldp	x20, x19, [sp, #0x10]
0000000000340620	ldp	x22, x21, [sp], #0x30
0000000000340624	ret
```

