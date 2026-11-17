# 类反汇编规范：`CDSpline`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：86

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDSpline::SetPoints(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 21 | Medium |
| `CDSpline::AppendCorner(cs::PointTemplate3D<double> const&)` | 14 | Medium |
| `CDSpline::AppendPoint(cs::PointTemplate3D<double> const&)` | 22 | Medium |
| `CDSpline::~CDSpline()` | 20 | Medium |
| `CDSpline::SetCorners(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 33 | Complex |
| `CDSpline::CDSpline(Page const*)` | 28 | Medium |
| `CDSpline::Init()` | 15 | Medium |
| `CDSpline::CDSpline(Page const*)` | 1 | Trivial/Inline |
| `CDSpline::Modified() const` | 6 | Medium |
| `CDSpline::SetPaletteTool() const` | 14 | Medium |
| `CDSpline::CanBeFlattened() const` | 22 | Medium |
| `CDSpline::Select()` | 39 | Complex |
| `CDSpline::OnMouseEnter()` | 11 | Medium |
| `CDSpline::DrawHighlightedObjectHighlights(ObjectHighlighterBase const&, bool, bool) const` | 31 | Medium |
| `CDSpline::IsPagesCurrentSpline() const` | 12 | Medium |
| `CDSpline::FindCrossedBonds(CdSelection const&) const` | 92 | Complex |
| `CDSpline::CompSplinePts() const` | 430 | Complex |
| `CDSpline::HighlightObject(ObjectHighlighterBase const&) const` | 37 | Complex |
| `CDSpline::HighlightError(ObjectHighlighterBase const&) const` | 56 | Complex |
| `CDSpline::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 7 | Medium |
| `CDSpline::GetPos() const` | 11 | Medium |
| `CDSpline::SetPos(cs::PointTemplate3D<double> const&)` | 34 | Complex |
| `CDSpline::SaveSplineForUndo()` | 27 | Medium |
| `CDSpline::ChemistryChanged()` | 43 | Complex |
| `CDSpline::GetOwnBounds() const` | 97 | Complex |
| `CDSpline::AsPoly(CwPoly&) const` | 22 | Medium |
| `CDSpline::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDSpline::IsInPolygon(CwPoly const&) const` | 33 | Complex |
| `CDSpline::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 57 | Complex |
| `CDSpline::Transform(cs::MatrixTemplate2D<double> const&)` | 294 | Complex |
| `CDSpline::FindAromaticBonds(CdSelection const&, bool, std::__1::map<CDBond*, CDObject*, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, CDObject*>>>*) const` | 437 | Complex |
| `CDSpline::Transform(cs::MatrixTemplate3D<double> const&)` | 192 | Complex |
| `CDSpline::WillTrack(cs::PointTemplate3D<double> const&, unsigned int, bool, bool, bool, bool) const` | 13 | Medium |
| `CDSpline::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 157 | Complex |
| `CDSpline::SetBold(bool)` | 46 | Complex |
| `CDSpline::SetDashed(bool)` | 50 | Complex |
| `CDSpline::SetClosed(bool)` | 56 | Complex |
| `CDSpline::SetFilled(bool)` | 61 | Complex |
| `CDSpline::SetShaded(bool)` | 61 | Complex |
| `CDSpline::SetSpacing(double)` | 36 | Complex |
| `CDSpline::SetFadePercent(int)` | 42 | Complex |
| `CDSpline::SetHeadPositionAtStart(CDXArrowHeadPosition)` | 61 | Complex |
| `CDSpline::SetHeadPositionAtEnd(CDXArrowHeadPosition)` | 61 | Complex |
| `CDSpline::SetHeadSize(double)` | 36 | Complex |
| `CDSpline::SetHeadCenterSize(double)` | 36 | Complex |
| `CDSpline::SetHeadWidth(double)` | 36 | Complex |
| `CDSpline::WriteCDX(CdSelection const&, int&) const` | 315 | Complex |
| `CDSpline::FlipHead()` | 44 | Complex |
| `CDSpline::Flatten()` | 14 | Medium |
| `CDSpline::ValidSetting(CDXDatumID) const` | 8 | Medium |
| `CDSpline::SetDefaults()` | 58 | Complex |
| `CDSpline::SetArrowHeadType(CDXArrowHeadType)` | 36 | Complex |
| `CDSpline::SetFaded(bool)` | 72 | Complex |
| `CDSpline::SetDoubled(bool)` | 58 | Complex |
| `CDSpline::SetFillType(CDXFillType const&)` | 3 | Trivial/Inline |
| `CDSpline::SetPlain()` | 69 | Complex |
| `CDSpline::SetShadowForMajorAndMinorAxes(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 47 | Complex |
| `CDSpline::SetShadowedVector(cs::PointTemplate3D<double> const&)` | 21 | Medium |
| `CDSpline::SetShadowed(bool)` | 46 | Complex |
| `CDSpline::SetShadowRatio(double)` | 36 | Complex |
| `CDSpline::AddSplinePt(double, double) const` | 105 | Complex |
| `CDSpline::SplineArrowPoints(CDXArrowHeadPosition, cs::PointTemplate3D<double>, cs::PointTemplate3D<double>, bool) const` | 254 | Complex |
| `CDSpline::SplineArrowRect(CDSpline::SplineEndIndicator) const` | 139 | Complex |
| `CDSpline::Validate() const` | 91 | Complex |
| `CDSpline::SplineArrow(CwPortBase&) const` | 252 | Complex |
| `CDSpline::GetShadowVector() const` | 27 | Medium |
| `CDSpline::DrawGraphic(CwPortBase&) const` | 438 | Complex |
| `CDSpline::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const` | 64 | Complex |
| `CDSpline::DrawAdjustmentPoints(ObjectHighlighterBase const&, bool, bool) const` | 331 | Complex |
| `CDSpline::Near(cs::PointTemplate3D<double> const&) const` | 379 | Complex |
| `CDSpline::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDSpline::ComputeOval(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double)` | 150 | Complex |
| `CDSpline::ComputeArc(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double)` | 264 | Complex |
| `CDSpline::ComputeArc3D(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, bool)` | 240 | Complex |
| `CDSpline::ComputeRRect(cs::RectTemplate<double> const&, double)` | 451 | Complex |
| `CDSpline::Invalidate() const` | 59 | Complex |
| `CDSpline::DeleteInternal()` | 81 | Complex |
| `CDSpline::CreateUndoDeleteObject()` | 25 | Medium |
| `CDSpline::GetDrawColor() const` | 39 | Complex |
| `CDSpline::SetOwnerPerspectivePosition(cs::PointTemplate3D<double>)` | 6 | Medium |
| `CDSpline::~CDSpline()` | 20 | Medium |
| `CDSpline::CanBeInFragment() const` | 2 | Trivial/Inline |
| `CDSpline::CanRotate3D() const` | 2 | Trivial/Inline |
| `CDSpline::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDSpline::GetUnitaryShadowVector() const` | 5 | Medium |
| `CDSpline::OffsetPoint(int, cs::PointTemplate3D<double> const&)` | 23 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDSpline::ComputeRRect(cs::RectTemplate<double> const&, double)`

- **符号原名**：`__ZN8CDSpline12ComputeRRectERKN2cs12RectTemplateIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：451 行

```asm
00000000003769a8	sub	sp, sp, #0xa0
00000000003769ac	stp	d15, d14, [sp, #0x20]
00000000003769b0	stp	d13, d12, [sp, #0x30]
00000000003769b4	stp	d11, d10, [sp, #0x40]
00000000003769b8	stp	d9, d8, [sp, #0x50]
00000000003769bc	stp	x24, x23, [sp, #0x60]
00000000003769c0	stp	x22, x21, [sp, #0x70]
00000000003769c4	stp	x20, x19, [sp, #0x80]
00000000003769c8	stp	x29, x30, [sp, #0x90]
00000000003769cc	add	x29, sp, #0x90
00000000003769d0	fmov	d8, d0
00000000003769d4	mov	x20, x1
00000000003769d8	mov	x21, x0
00000000003769dc	add	x19, x0, #0x148
00000000003769e0	mov	x0, x19
00000000003769e4	mov	w1, #0x18
00000000003769e8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE7reserveEm
00000000003769ec	ldp	d2, d1, [x20, #0x10]
00000000003769f0	ldp	d3, d0, [x20]
00000000003769f4	fsub	d1, d1, d0
00000000003769f8	fmov	d4, #0.50000000
00000000003769fc	fmul	d10, d1, d4
0000000000376a00	fcmp	d10, d8
0000000000376a04	fcsel	d9, d10, d8, mi
0000000000376a08	fsub	d1, d2, d3
0000000000376a0c	fmul	d14, d1, d4
0000000000376a10	fcmp	d14, d8
0000000000376a14	fcsel	d12, d14, d8, mi
0000000000376a18	adrp	x8, 533 ; 0x58b000
0000000000376a1c	ldr	d11, [x8, #0xea8]
0000000000376a20	fmul	d13, d12, d11
0000000000376a24	fsub	d1, d2, d12
0000000000376a28	fadd	d2, d1, d13
0000000000376a2c	stp	d0, d2, [sp, #0x8]
0000000000376a30	str	xzr, [sp, #0x18]
0000000000376a34	add	x22, x21, #0x150
0000000000376a38	add	x23, x21, #0x158
0000000000376a3c	ldp	x9, x8, [x21, #0x150]
0000000000376a40	cmp	x9, x8
0000000000376a44	b.hs	0x376a5c
0000000000376a48	stp	d0, d2, [x9]
0000000000376a4c	str	xzr, [x9, #0x10]
0000000000376a50	add	x9, x9, #0x18
0000000000376a54	str	x9, [x22]
0000000000376a58	b	0x376a78
0000000000376a5c	add	x1, sp, #0x8
0000000000376a60	mov	x0, x19
0000000000376a64	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376a68	ldp	d0, d1, [x20, #0x8]
0000000000376a6c	ldr	x9, [x22]
0000000000376a70	ldr	x8, [x23]
0000000000376a74	fsub	d1, d1, d12
0000000000376a78	stp	d0, d1, [sp, #0x8]
0000000000376a7c	str	xzr, [sp, #0x18]
0000000000376a80	cmp	x9, x8
0000000000376a84	b.hs	0x376a9c
0000000000376a88	stp	d0, d1, [x9]
0000000000376a8c	str	xzr, [x9, #0x10]
0000000000376a90	add	x8, x9, #0x18
0000000000376a94	str	x8, [x22]
0000000000376a98	b	0x376aa8
0000000000376a9c	add	x1, sp, #0x8
0000000000376aa0	mov	x0, x19
0000000000376aa4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376aa8	fcmp	d14, d8
0000000000376aac	b.mi	0x376b74
0000000000376ab0	ldp	d0, d1, [x20, #0x8]
0000000000376ab4	fsub	d1, d1, d12
0000000000376ab8	stp	d0, d1, [sp, #0x8]
0000000000376abc	str	xzr, [sp, #0x18]
0000000000376ac0	ldr	x9, [x22]
0000000000376ac4	ldr	x8, [x23]
0000000000376ac8	cmp	x9, x8
0000000000376acc	b.hs	0x376ae4
0000000000376ad0	stp	d0, d1, [x9]
0000000000376ad4	str	xzr, [x9, #0x10]
0000000000376ad8	add	x9, x9, #0x18
0000000000376adc	str	x9, [x22]
0000000000376ae0	b	0x376afc
0000000000376ae4	add	x1, sp, #0x8
0000000000376ae8	mov	x0, x19
0000000000376aec	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376af0	ldr	d0, [x20, #0x8]
0000000000376af4	ldr	x9, [x22]
0000000000376af8	ldr	x8, [x23]
0000000000376afc	ldr	d1, [x20]
0000000000376b00	fadd	d1, d12, d1
0000000000376b04	stp	d0, d1, [sp, #0x8]
0000000000376b08	str	xzr, [sp, #0x18]
0000000000376b0c	cmp	x9, x8
0000000000376b10	b.hs	0x376b28
0000000000376b14	stp	d0, d1, [x9]
0000000000376b18	str	xzr, [x9, #0x10]
0000000000376b1c	add	x9, x9, #0x18
0000000000376b20	str	x9, [x22]
0000000000376b24	b	0x376b44
0000000000376b28	add	x1, sp, #0x8
0000000000376b2c	mov	x0, x19
0000000000376b30	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376b34	ldp	d1, d0, [x20]
0000000000376b38	ldr	x9, [x22]
0000000000376b3c	ldr	x8, [x23]
0000000000376b40	fadd	d1, d12, d1
0000000000376b44	stp	d0, d1, [sp, #0x8]
0000000000376b48	str	xzr, [sp, #0x18]
0000000000376b4c	cmp	x9, x8
0000000000376b50	b.hs	0x376b68
0000000000376b54	stp	d0, d1, [x9]
0000000000376b58	str	xzr, [x9, #0x10]
0000000000376b5c	add	x8, x9, #0x18
0000000000376b60	str	x8, [x22]
0000000000376b64	b	0x376b74
0000000000376b68	add	x1, sp, #0x8
0000000000376b6c	mov	x0, x19
0000000000376b70	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376b74	fmul	d11, d9, d11
0000000000376b78	ldp	d0, d1, [x20]
0000000000376b7c	fadd	d2, d12, d0
0000000000376b80	fsub	d2, d2, d13
0000000000376b84	stp	d1, d2, [sp, #0x8]
0000000000376b88	str	xzr, [sp, #0x18]
0000000000376b8c	ldr	x9, [x22]
0000000000376b90	ldr	x8, [x23]
0000000000376b94	cmp	x9, x8
0000000000376b98	b.hs	0x376bb0
0000000000376b9c	stp	d1, d2, [x9]
0000000000376ba0	str	xzr, [x9, #0x10]
0000000000376ba4	add	x9, x9, #0x18
0000000000376ba8	str	x9, [x22]
0000000000376bac	b	0x376bc8
0000000000376bb0	add	x1, sp, #0x8
0000000000376bb4	mov	x0, x19
0000000000376bb8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376bbc	ldp	d0, d1, [x20]
0000000000376bc0	ldr	x9, [x22]
0000000000376bc4	ldr	x8, [x23]
0000000000376bc8	fadd	d1, d9, d1
0000000000376bcc	fsub	d2, d1, d11
0000000000376bd0	stp	d2, d0, [sp, #0x8]
0000000000376bd4	str	xzr, [sp, #0x18]
0000000000376bd8	cmp	x9, x8
0000000000376bdc	b.hs	0x376bf4
0000000000376be0	stp	d2, d0, [x9]
0000000000376be4	str	xzr, [x9, #0x10]
0000000000376be8	add	x9, x9, #0x18
0000000000376bec	str	x9, [x22]
0000000000376bf0	b	0x376c10
0000000000376bf4	add	x1, sp, #0x8
0000000000376bf8	mov	x0, x19
0000000000376bfc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376c00	ldp	d0, d1, [x20]
0000000000376c04	ldr	x9, [x22]
0000000000376c08	ldr	x8, [x23]
0000000000376c0c	fadd	d1, d9, d1
0000000000376c10	stp	d1, d0, [sp, #0x8]
0000000000376c14	str	xzr, [sp, #0x18]
0000000000376c18	cmp	x9, x8
0000000000376c1c	b.hs	0x376c34
0000000000376c20	stp	d1, d0, [x9]
0000000000376c24	str	xzr, [x9, #0x10]
0000000000376c28	add	x8, x9, #0x18
0000000000376c2c	str	x8, [x22]
0000000000376c30	b	0x376c40
0000000000376c34	add	x1, sp, #0x8
0000000000376c38	mov	x0, x19
0000000000376c3c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376c40	fcmp	d10, d8
0000000000376c44	b.mi	0x376d10
0000000000376c48	ldp	d0, d1, [x20]
0000000000376c4c	fadd	d1, d9, d1
0000000000376c50	stp	d1, d0, [sp, #0x8]
0000000000376c54	str	xzr, [sp, #0x18]
0000000000376c58	ldr	x9, [x22]
0000000000376c5c	ldr	x8, [x23]
0000000000376c60	cmp	x9, x8
0000000000376c64	b.hs	0x376c7c
0000000000376c68	stp	d1, d0, [x9]
0000000000376c6c	str	xzr, [x9, #0x10]
0000000000376c70	add	x9, x9, #0x18
0000000000376c74	str	x9, [x22]
0000000000376c78	b	0x376c94
0000000000376c7c	add	x1, sp, #0x8
0000000000376c80	mov	x0, x19
0000000000376c84	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376c88	ldr	d0, [x20]
0000000000376c8c	ldr	x9, [x22]
0000000000376c90	ldr	x8, [x23]
0000000000376c94	ldr	d1, [x20, #0x18]
0000000000376c98	fsub	d1, d1, d9
0000000000376c9c	stp	d1, d0, [sp, #0x8]
0000000000376ca0	str	xzr, [sp, #0x18]
0000000000376ca4	cmp	x9, x8
0000000000376ca8	b.hs	0x376cc0
0000000000376cac	stp	d1, d0, [x9]
0000000000376cb0	str	xzr, [x9, #0x10]
0000000000376cb4	add	x9, x9, #0x18
0000000000376cb8	str	x9, [x22]
0000000000376cbc	b	0x376ce0
0000000000376cc0	add	x1, sp, #0x8
0000000000376cc4	mov	x0, x19
0000000000376cc8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376ccc	ldr	d1, [x20, #0x18]
0000000000376cd0	ldr	d0, [x20]
0000000000376cd4	ldr	x9, [x22]
0000000000376cd8	ldr	x8, [x23]
0000000000376cdc	fsub	d1, d1, d9
0000000000376ce0	stp	d1, d0, [sp, #0x8]
0000000000376ce4	str	xzr, [sp, #0x18]
0000000000376ce8	cmp	x9, x8
0000000000376cec	b.hs	0x376d04
0000000000376cf0	stp	d1, d0, [x9]
0000000000376cf4	str	xzr, [x9, #0x10]
0000000000376cf8	add	x8, x9, #0x18
0000000000376cfc	str	x8, [x22]
0000000000376d00	b	0x376d10
0000000000376d04	add	x1, sp, #0x8
0000000000376d08	mov	x0, x19
0000000000376d0c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376d10	ldr	d0, [x20, #0x18]
0000000000376d14	fsub	d1, d0, d9
0000000000376d18	fadd	d2, d11, d1
0000000000376d1c	ldr	d1, [x20]
0000000000376d20	stp	d2, d1, [sp, #0x8]
0000000000376d24	str	xzr, [sp, #0x18]
0000000000376d28	ldr	x9, [x22]
0000000000376d2c	ldr	x8, [x23]
0000000000376d30	cmp	x9, x8
0000000000376d34	b.hs	0x376d4c
0000000000376d38	stp	d2, d1, [x9]
0000000000376d3c	str	xzr, [x9, #0x10]
0000000000376d40	add	x9, x9, #0x18
0000000000376d44	str	x9, [x22]
0000000000376d48	b	0x376d68
0000000000376d4c	add	x1, sp, #0x8
0000000000376d50	mov	x0, x19
0000000000376d54	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000376d58	ldr	d0, [x20, #0x18]
0000000000376d5c	ldr	d1, [x20]
0000000000376d60	ldr	x9, [x22]
0000000000376d64	ldr	x8, [x23]
0000000000376d68	fadd	d1, d12, d1
0000000000376d6c	fsub	d2, d1, d13
0000000000376d70	stp	d0, d2, [sp, #0x8]
0000000000376d74	str	xzr, [sp, #0x18]
0000000000376d78	cmp	x9, x8
0000000000376d7c	b.hs	0x376d94
0000000000376d80	stp	d0, d2, [x9]
0000000000376d84	str	xzr, [x9, #0x10]
0000000000376d88	add	x9, x9, #0x18
0000000000376d8c	str	x9, [x22]
; ... (truncated 201 instructions)
```

### `CDSpline::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK8CDSpline11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：438 行

```asm
0000000000374b78	sub	sp, sp, #0x120
0000000000374b7c	stp	d11, d10, [sp, #0xb0]
0000000000374b80	stp	d9, d8, [sp, #0xc0]
0000000000374b84	stp	x28, x27, [sp, #0xd0]
0000000000374b88	stp	x24, x23, [sp, #0xe0]
0000000000374b8c	stp	x22, x21, [sp, #0xf0]
0000000000374b90	stp	x20, x19, [sp, #0x100]
0000000000374b94	stp	x29, x30, [sp, #0x110]
0000000000374b98	add	x29, sp, #0x110
0000000000374b9c	ldrb	w8, [x0, #0x3c]
0000000000374ba0	cbz	w8, 0x375194
0000000000374ba4	mov	x20, x1
0000000000374ba8	mov	x19, x0
0000000000374bac	bl	__ZNK8CDObject18GetPropHashSpacingEv
0000000000374bb0	fmov	d9, d0
0000000000374bb4	mov	x0, x19
0000000000374bb8	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000374bbc	fmov	d8, d0
0000000000374bc0	stp	xzr, xzr, [x29, #-0x78]
0000000000374bc4	stur	xzr, [x29, #-0x68]
0000000000374bc8	ldrb	w8, [x19, #0x129]
0000000000374bcc	cbz	w8, 0x374be0
0000000000374bd0	ldr	d0, [x19, #0x118]
0000000000374bd4	fcmp	d0, #0.0
0000000000374bd8	cset	w22, eq
0000000000374bdc	b	0x374be4
0000000000374be0	mov	w22, #0x0
0000000000374be4	ldr	x8, [x19]
0000000000374be8	ldr	x9, [x8, #0x3c0]
0000000000374bec	add	x8, sp, #0x78
0000000000374bf0	mov	x0, x19
0000000000374bf4	blr	x9
0000000000374bf8	ldrb	w2, [x19, #0x3b]
0000000000374bfc	add	x1, sp, #0x78
0000000000374c00	mov	x0, x20
0000000000374c04	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
0000000000374c08	add	x21, x19, #0x180
0000000000374c0c	sub	x8, x29, #0x78
0000000000374c10	cmp	x8, x21
0000000000374c14	b.eq	0x374c38
0000000000374c18	ldp	x1, x2, [x19, #0x180]
0000000000374c1c	sub	x8, x2, x1
0000000000374c20	asr	x8, x8, #3
0000000000374c24	mov	x9, #-0x5555555555555556
0000000000374c28	movk	x9, #0xaaab
0000000000374c2c	mul	x3, x8, x9
0000000000374c30	sub	x0, x29, #0x78
0000000000374c34	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
0000000000374c38	adrp	x24, 920 ; 0x70c000
0000000000374c3c	add	x24, x24, #0x76c
0000000000374c40	ldrb	w8, [x24]
0000000000374c44	adrp	x23, 854 ; 0x6ca000
0000000000374c48	add	x23, x23, #0xb18
0000000000374c4c	cbz	w8, 0x374c78
0000000000374c50	mov	x0, x19
0000000000374c54	bl	__ZNK8CDObject8GetScaleEv
0000000000374c58	ldr	d0, [x0, #0x8]
0000000000374c5c	ldr	d1, [x23]
0000000000374c60	fcmp	d0, d1
0000000000374c64	b.eq	0x374c78
0000000000374c68	ldr	x8, [x19]
0000000000374c6c	ldr	x8, [x8, #0xb0]
0000000000374c70	mov	x0, x19
0000000000374c74	blr	x8
0000000000374c78	ldr	x8, [x19]
0000000000374c7c	ldr	x8, [x8, #0xb8]
0000000000374c80	mov	x0, x19
0000000000374c84	blr	x8
0000000000374c88	ldp	x8, x9, [x19, #0x180]
0000000000374c8c	cmp	x8, x9
0000000000374c90	b.eq	0x375134
0000000000374c94	mov	x0, x19
0000000000374c98	bl	__ZNK8CDObject8GetScaleEv
0000000000374c9c	mov	x1, x0
0000000000374ca0	add	x0, sp, #0x78
0000000000374ca4	mov	x2, x21
0000000000374ca8	bl	__ZN6CwPolyC1EPK8DocScaleRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS3_9allocatorIS7_EEEE
0000000000374cac	ldrb	w8, [x19, #0x12a]
0000000000374cb0	cbnz	w8, 0x374cbc
0000000000374cb4	ldrb	w8, [x19, #0x12b]
0000000000374cb8	cbz	w8, 0x374cc8
0000000000374cbc	ldr	d0, [x19, #0x118]
0000000000374cc0	fcmp	d0, #0.0
0000000000374cc4	b.eq	0x374ce0
0000000000374cc8	ldrb	w8, [x19, #0x128]
0000000000374ccc	cbz	w8, 0x374cfc
0000000000374cd0	mov	x0, x19
0000000000374cd4	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000374cd8	fmov	d10, d0
0000000000374cdc	b	0x374d00
0000000000374ce0	ldrb	w8, [x19, #0x128]
0000000000374ce4	cbz	w8, 0x3751b8
0000000000374ce8	mov	x0, x19
0000000000374cec	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000374cf0	fmov	d10, d0
0000000000374cf4	cbnz	w22, 0x374d0c
0000000000374cf8	b	0x374d54
0000000000374cfc	fmov	d10, d8
0000000000374d00	mov	x0, x19
0000000000374d04	bl	__ZNK8CDObject8GetScaleEv
0000000000374d08	cbz	w22, 0x374d54
0000000000374d0c	mov	x8, #0x4059000000000000
0000000000374d10	fmov	d0, x8
0000000000374d14	fmul	d9, d9, d0
0000000000374d18	ldrb	w8, [x19, #0x128]
0000000000374d1c	cbz	w8, 0x374d38
0000000000374d20	fcmp	d8, #0.0
0000000000374d24	b.eq	0x374d38
0000000000374d28	mov	x0, x19
0000000000374d2c	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000374d30	fdiv	d0, d0, d8
0000000000374d34	fmul	d9, d9, d0
0000000000374d38	mov	x8, #0x4049000000000000
0000000000374d3c	fmov	d0, x8
0000000000374d40	fcmp	d9, d0
0000000000374d44	b.ls	0x374d50
0000000000374d48	mov	w22, #0x1
0000000000374d4c	b	0x374d54
0000000000374d50	mov	w22, #0x0
0000000000374d54	add	x0, sp, #0x58
0000000000374d58	mov	x1, x20
0000000000374d5c	bl	__ZN15PenStateRestoreC1EP10CwPortBase
0000000000374d60	mov	x0, x19
0000000000374d64	bl	__ZNK8CDObject8GetScaleEv
0000000000374d68	ldr	d0, [x0, #0x8]
0000000000374d6c	fcmp	d10, d0
0000000000374d70	b.ls	0x374dac
0000000000374d74	mov	x0, x19
0000000000374d78	bl	__ZNK8CDObject8GetScaleEv
0000000000374d7c	fcmp	d10, #0.0
0000000000374d80	fmov	d0, #-0.50000000
0000000000374d84	fmov	d1, #0.50000000
0000000000374d88	fcsel	d0, d1, d0, ge
0000000000374d8c	ldr	d1, [x0, #0x8]
0000000000374d90	fcmp	d1, #0.0
0000000000374d94	fmov	d2, #1.00000000
0000000000374d98	fcsel	d1, d2, d1, eq
0000000000374d9c	fdiv	d1, d10, d1
0000000000374da0	fadd	d0, d0, d1
0000000000374da4	fcvtzs	w1, d0
0000000000374da8	b	0x374db0
0000000000374dac	mov	w1, #0x1
0000000000374db0	ldr	x8, [x20]
0000000000374db4	ldr	x8, [x8, #0x38]
0000000000374db8	mov	x0, x20
0000000000374dbc	blr	x8
0000000000374dc0	ldrb	w8, [x19, #0x12d]
0000000000374dc4	cbz	w8, 0x374df4
0000000000374dc8	ldr	x8, [x19]
0000000000374dcc	ldr	x9, [x8, #0x448]
0000000000374dd0	add	x8, sp, #0x38
0000000000374dd4	mov	x0, x19
0000000000374dd8	blr	x9
0000000000374ddc	add	x1, x19, #0x148
0000000000374de0	ldr	x8, [x20]
0000000000374de4	ldr	x8, [x8, #0x2a8]
0000000000374de8	add	x2, sp, #0x38
0000000000374dec	mov	x0, x20
0000000000374df0	blr	x8
0000000000374df4	ldr	d0, [x19, #0x198]
0000000000374df8	mov	x8, #0x4059000000000000
0000000000374dfc	fmov	d1, x8
0000000000374e00	fcmp	d0, d1
0000000000374e04	b.eq	0x374e74
0000000000374e08	add	x0, sp, #0x38
0000000000374e0c	mov	x1, x20
0000000000374e10	bl	__ZN15PenStateRestoreC1EP10CwPortBase
0000000000374e14	ldr	d0, [x19, #0x198]
0000000000374e18	mov	x8, #0x4059000000000000
0000000000374e1c	fmov	d1, x8
0000000000374e20	fcmp	d0, d1
0000000000374e24	b.eq	0x374e5c
0000000000374e28	add	x8, sp, #0x28
0000000000374e2c	mov	x0, x20
0000000000374e30	bl	__ZNK10CwPortBase12GetForeColorEv
0000000000374e34	ldr	d0, [x19, #0x198]
0000000000374e38	fcvtzs	w1, d0
0000000000374e3c	add	x8, sp, #0x8
0000000000374e40	add	x0, sp, #0x28
0000000000374e44	bl	__ZNK7CDColor4FadeEi
0000000000374e48	ldr	x8, [x20]
0000000000374e4c	ldr	x8, [x8, #0x30]
0000000000374e50	add	x1, sp, #0x8
0000000000374e54	mov	x0, x20
0000000000374e58	blr	x8
0000000000374e5c	add	x1, sp, #0x78
0000000000374e60	mov	x0, x20
0000000000374e64	bl	__ZN10CwPortBase9PaintPolyERK6CwPoly
0000000000374e68	add	x0, sp, #0x38
0000000000374e6c	bl	__ZN15PenStateRestoreD1Ev
0000000000374e70	b	0x374ed8
0000000000374e74	ldrb	w8, [x19, #0x12b]
0000000000374e78	cbz	w8, 0x374ed8
0000000000374e7c	ldr	x8, [x19]
0000000000374e80	ldr	x9, [x8, #0x1d0]
0000000000374e84	add	x8, sp, #0x38
0000000000374e88	mov	x0, x19
0000000000374e8c	blr	x9
0000000000374e90	ldr	d8, [sp, #0x48]
0000000000374e94	ldr	d9, [sp, #0x38]
0000000000374e98	ldr	x8, [x19]
0000000000374e9c	ldr	x9, [x8, #0x1d0]
0000000000374ea0	add	x8, sp, #0x8
0000000000374ea4	mov	x0, x19
0000000000374ea8	blr	x9
0000000000374eac	fsub	d0, d8, d9
0000000000374eb0	ldr	d1, [sp, #0x20]
0000000000374eb4	ldr	d2, [sp, #0x10]
0000000000374eb8	fsub	d1, d1, d2
0000000000374ebc	fcmp	d0, d1
0000000000374ec0	fcsel	d0, d1, d0, mi
0000000000374ec4	ldr	x8, [x20]
0000000000374ec8	ldr	x8, [x8, #0x278]
0000000000374ecc	add	x1, sp, #0x78
0000000000374ed0	mov	x0, x20
0000000000374ed4	blr	x8
0000000000374ed8	cbz	w22, 0x374f44
0000000000374edc	mov	x0, x19
0000000000374ee0	bl	__ZNK8CDObject8GetScaleEv
0000000000374ee4	mov	x22, x0
0000000000374ee8	ldr	x8, [x19]
0000000000374eec	ldr	x8, [x8, #0x50]
0000000000374ef0	mov	x0, x19
0000000000374ef4	mov	w1, #0x809
0000000000374ef8	blr	x8
0000000000374efc	bl	__ZNK9CDVariant8AsDoubleEv
0000000000374f00	fcmp	d0, #0.0
0000000000374f04	fmov	d1, #-0.50000000
0000000000374f08	fmov	d2, #0.50000000
0000000000374f0c	fcsel	d1, d2, d1, ge
0000000000374f10	ldr	d2, [x22, #0x8]
0000000000374f14	fcmp	d2, #0.0
0000000000374f18	fmov	d3, #1.00000000
0000000000374f1c	fcsel	d2, d3, d2, eq
0000000000374f20	fdiv	d0, d0, d2
0000000000374f24	fadd	d0, d1, d0
0000000000374f28	fcvtzs	w8, d0
0000000000374f2c	str	w8, [sp, #0x38]
0000000000374f30	ldr	x8, [x20]
0000000000374f34	ldr	x8, [x8, #0x148]
0000000000374f38	add	x1, sp, #0x38
0000000000374f3c	mov	x0, x20
0000000000374f40	blr	x8
0000000000374f44	ldr	d0, [x19, #0x118]
0000000000374f48	fcmp	d0, #0.0
0000000000374f4c	b.eq	0x374f70
0000000000374f50	add	x0, sp, #0x38
0000000000374f54	mov	x1, x20
0000000000374f58	bl	__ZN15PenStateRestoreC1EP10CwPortBase
0000000000374f5c	ldrb	w8, [x19, #0x128]
; ... (truncated 188 instructions)
```

### `CDSpline::FindAromaticBonds(CdSelection const&, bool, std::__1::map<CDBond*, CDObject*, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, CDObject*>>>*) const`

- **符号原名**：`__ZNK8CDSpline17FindAromaticBondsERK11CdSelectionbPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：437 行

```asm
0000000000371b68	sub	sp, sp, #0x180
0000000000371b6c	stp	d15, d14, [sp, #0xe0]
0000000000371b70	stp	d13, d12, [sp, #0xf0]
0000000000371b74	stp	d11, d10, [sp, #0x100]
0000000000371b78	stp	d9, d8, [sp, #0x110]
0000000000371b7c	stp	x28, x27, [sp, #0x120]
0000000000371b80	stp	x26, x25, [sp, #0x130]
0000000000371b84	stp	x24, x23, [sp, #0x140]
0000000000371b88	stp	x22, x21, [sp, #0x150]
0000000000371b8c	stp	x20, x19, [sp, #0x160]
0000000000371b90	stp	x29, x30, [sp, #0x170]
0000000000371b94	add	x29, sp, #0x170
0000000000371b98	mov	x19, x8
0000000000371b9c	mov	x27, x8
0000000000371ba0	str	xzr, [x27, #0x8]!
0000000000371ba4	str	xzr, [x8, #0x10]
0000000000371ba8	str	x27, [x8]
0000000000371bac	ldrb	w8, [x0, #0x12a]
0000000000371bb0	cbnz	w8, 0x371bcc
0000000000371bb4	mov	x21, x0
0000000000371bb8	ldrb	w8, [x0, #0x12b]
0000000000371bbc	cbnz	w8, 0x371bcc
0000000000371bc0	ldr	d0, [x21, #0x118]
0000000000371bc4	fcmp	d0, #0.0
0000000000371bc8	b.eq	0x371bfc
0000000000371bcc	ldp	x29, x30, [sp, #0x170]
0000000000371bd0	ldp	x20, x19, [sp, #0x160]
0000000000371bd4	ldp	x22, x21, [sp, #0x150]
0000000000371bd8	ldp	x24, x23, [sp, #0x140]
0000000000371bdc	ldp	x26, x25, [sp, #0x130]
0000000000371be0	ldp	x28, x27, [sp, #0x120]
0000000000371be4	ldp	d9, d8, [sp, #0x110]
0000000000371be8	ldp	d11, d10, [sp, #0x100]
0000000000371bec	ldp	d13, d12, [sp, #0xf0]
0000000000371bf0	ldp	d15, d14, [sp, #0xe0]
0000000000371bf4	add	sp, sp, #0x180
0000000000371bf8	ret
0000000000371bfc	mov	x20, x3
0000000000371c00	mov	x22, x2
0000000000371c04	mov	x23, x1
0000000000371c08	ldr	w8, [x21, #0xf4]
0000000000371c0c	sub	w8, w8, #0x2
0000000000371c10	cmp	w8, #0x2
0000000000371c14	b.hi	0x371c20
0000000000371c18	ldrb	w8, [x21, #0x12c]
0000000000371c1c	cbz	w8, 0x371bcc
0000000000371c20	ldr	w8, [x21, #0xf8]
0000000000371c24	sub	w8, w8, #0x2
0000000000371c28	cmp	w8, #0x2
0000000000371c2c	b.hi	0x371c38
0000000000371c30	ldrb	w8, [x21, #0x12c]
0000000000371c34	cbz	w8, 0x371bcc
0000000000371c38	ldrb	w8, [x21, #0x12e]
0000000000371c3c	cbnz	w8, 0x371bcc
0000000000371c40	ldr	x8, [x21]
0000000000371c44	ldr	x9, [x8, #0x1d0]
0000000000371c48	add	x8, sp, #0xb8
0000000000371c4c	mov	x0, x21
0000000000371c50	blr	x9
0000000000371c54	mov	x0, x23
0000000000371c58	bl	__ZNK11CdSelection14FindMedianBondEv
0000000000371c5c	fadd	d0, d0, d0
0000000000371c60	ldp	d2, d1, [sp, #0xb8]
0000000000371c64	fsub	d13, d1, d0
0000000000371c68	fsub	d11, d2, d0
0000000000371c6c	stp	d11, d13, [sp, #0xb8]
0000000000371c70	ldp	d2, d1, [sp, #0xc8]
0000000000371c74	fadd	d9, d0, d1
0000000000371c78	fadd	d8, d0, d2
0000000000371c7c	stp	d8, d9, [sp, #0xc8]
0000000000371c80	mov	x0, x21
0000000000371c84	bl	__ZNK8CDObject8GetScaleEv
0000000000371c88	mov	x1, x0
0000000000371c8c	add	x0, sp, #0x98
0000000000371c90	bl	__ZN6CwPolyC1EPK8DocScale
0000000000371c94	add	x1, sp, #0x98
0000000000371c98	mov	x0, x21
0000000000371c9c	bl	__ZNK8CDSpline6AsPolyER6CwPoly
0000000000371ca0	ldr	x8, [x23]
0000000000371ca4	ldr	x8, [x8, #0xf0]
0000000000371ca8	mov	x0, x23
0000000000371cac	blr	x8
0000000000371cb0	ldr	x1, [x23, #0x28]
0000000000371cb4	add	x25, sp, #0x80
0000000000371cb8	add	x0, sp, #0x80
0000000000371cbc	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000371cc0	ldr	x24, [sp, #0x80]
0000000000371cc4	add	x28, x25, #0x8
0000000000371cc8	cmp	x24, x28
0000000000371ccc	b.eq	0x37211c
0000000000371cd0	adrp	x8, 535 ; 0x588000
0000000000371cd4	ldr	d12, [x8, #0x3a0]
0000000000371cd8	fadd	d14, d9, d12
0000000000371cdc	fadd	d15, d8, d12
0000000000371ce0	fmov	d10, #5.00000000
0000000000371ce4	ldr	x0, [x24, #0x20]
0000000000371ce8	str	x0, [sp, #0x78]
0000000000371cec	cbz	x0, 0x371d58
0000000000371cf0	ldrb	w8, [x0, #0x38]
0000000000371cf4	cbnz	w8, 0x371d58
0000000000371cf8	ldr	x8, [x0]
0000000000371cfc	ldr	x9, [x8, #0x1f8]
0000000000371d00	add	x8, sp, #0x60
0000000000371d04	blr	x9
0000000000371d08	ldp	d1, d0, [sp, #0x60]
0000000000371d0c	fadd	d2, d1, d12
0000000000371d10	fadd	d3, d0, d12
0000000000371d14	fcmp	d13, d2
0000000000371d18	fccmp	d14, d1, #0x4, ls
0000000000371d1c	fccmp	d11, d3, #0x2, gt
0000000000371d20	b.hi	0x371d58
0000000000371d24	fcmp	d15, d0
0000000000371d28	b.le	0x371d58
0000000000371d2c	ldr	x8, [x21]
0000000000371d30	ldr	x8, [x8, #0x40]
0000000000371d34	mov	x0, x21
0000000000371d38	blr	x8
0000000000371d3c	mov	x25, x0
0000000000371d40	ldr	x0, [sp, #0x78]
0000000000371d44	ldr	x8, [x0]
0000000000371d48	ldr	x8, [x8, #0x40]
0000000000371d4c	blr	x8
0000000000371d50	cmp	x25, x0
0000000000371d54	b.eq	0x371d94
0000000000371d58	ldr	x9, [x24, #0x8]
0000000000371d5c	cbz	x9, 0x371d70
0000000000371d60	mov	x8, x9
0000000000371d64	ldr	x9, [x9]
0000000000371d68	cbnz	x9, 0x371d60
0000000000371d6c	b	0x371d84
0000000000371d70	ldr	x8, [x24, #0x10]
0000000000371d74	ldr	x9, [x8]
0000000000371d78	cmp	x9, x24
0000000000371d7c	mov	x24, x8
0000000000371d80	b.ne	0x371d70
0000000000371d84	mov	x24, x8
0000000000371d88	cmp	x8, x28
0000000000371d8c	b.ne	0x371ce4
0000000000371d90	b	0x37211c
0000000000371d94	ldrb	w8, [x21, #0x12c]
0000000000371d98	cbz	w8, 0x371dec
0000000000371d9c	ldr	x8, [sp, #0x78]
0000000000371da0	ldr	x0, [x8, #0xf0]
0000000000371da4	ldr	x8, [x0]
0000000000371da8	ldr	x9, [x8, #0x1f8]
0000000000371dac	add	x8, sp, #0x60
0000000000371db0	blr	x9
0000000000371db4	ldp	d0, d1, [sp, #0x60]
0000000000371db8	add	x0, sp, #0x98
0000000000371dbc	bl	__ZNK6CwPoly8IsInsideEdd
0000000000371dc0	tbnz	w0, #0x0, 0x371d58
0000000000371dc4	ldr	x8, [sp, #0x78]
0000000000371dc8	ldr	x0, [x8, #0xf8]
0000000000371dcc	ldr	x8, [x0]
0000000000371dd0	ldr	x9, [x8, #0x1f8]
0000000000371dd4	add	x8, sp, #0x48
0000000000371dd8	blr	x9
0000000000371ddc	ldp	d0, d1, [sp, #0x48]
0000000000371de0	add	x0, sp, #0x98
0000000000371de4	bl	__ZNK6CwPoly8IsInsideEdd
0000000000371de8	tbnz	w0, #0x0, 0x371d58
0000000000371dec	ldr	x8, [sp, #0x78]
0000000000371df0	ldp	x25, x26, [x8, #0xf0]
0000000000371df4	ldr	x8, [x25]
0000000000371df8	ldr	x9, [x8, #0x1f8]
0000000000371dfc	add	x8, sp, #0x60
0000000000371e00	mov	x0, x25
0000000000371e04	blr	x9
0000000000371e08	ldr	x8, [x26]
0000000000371e0c	ldr	x9, [x8, #0x1f8]
0000000000371e10	add	x8, sp, #0x48
0000000000371e14	mov	x0, x26
0000000000371e18	blr	x9
0000000000371e1c	ldr	d0, [sp, #0x60]
0000000000371e20	ldr	d1, [sp, #0x48]
0000000000371e24	fcmp	d0, d1
0000000000371e28	b.ne	0x371e4c
0000000000371e2c	ldr	d0, [sp, #0x68]
0000000000371e30	ldr	d1, [sp, #0x50]
0000000000371e34	fcmp	d0, d1
0000000000371e38	b.ne	0x371e4c
0000000000371e3c	ldr	d0, [sp, #0x70]
0000000000371e40	ldr	d1, [sp, #0x58]
0000000000371e44	fcmp	d0, d1
0000000000371e48	b.eq	0x371d58
0000000000371e4c	ldr	x8, [sp, #0x78]
0000000000371e50	ldrsb	w1, [x8, #0x100]
0000000000371e54	add	x8, sp, #0x60
0000000000371e58	mov	x0, x25
0000000000371e5c	bl	__ZNK6CDAtom9CharPointEa
0000000000371e60	ldr	x8, [sp, #0x78]
0000000000371e64	ldrsb	w1, [x8, #0x104]
0000000000371e68	add	x8, sp, #0x48
0000000000371e6c	mov	x0, x26
0000000000371e70	bl	__ZNK6CDAtom9CharPointEa
0000000000371e74	ldp	d0, d1, [sp, #0x60]
0000000000371e78	ldp	d3, d2, [sp, #0x48]
0000000000371e7c	fcmp	d0, d3
0000000000371e80	b.ne	0x371e8c
0000000000371e84	fabd	d0, d1, d2
0000000000371e88	b	0x371eb0
0000000000371e8c	fcmp	d1, d2
0000000000371e90	b.ne	0x371e9c
0000000000371e94	fabd	d0, d0, d3
0000000000371e98	b	0x371eb0
0000000000371e9c	fsub	d0, d3, d0
0000000000371ea0	fsub	d1, d2, d1
0000000000371ea4	fmul	d1, d1, d1
0000000000371ea8	fmadd	d0, d0, d0, d1
0000000000371eac	fsqrt	d0, d0
0000000000371eb0	str	d0, [sp, #0x30]
0000000000371eb4	ldr	x0, [sp, #0x78]
0000000000371eb8	ldr	x8, [x0]
0000000000371ebc	ldr	x8, [x8, #0x50]
0000000000371ec0	mov	w1, #0x805
0000000000371ec4	blr	x8
0000000000371ec8	bl	__ZNK9CDVariant8AsDoubleEv
0000000000371ecc	fmov	d9, d0
0000000000371ed0	ldr	x0, [sp, #0x78]
0000000000371ed4	bl	__ZNK6CDBond26GetPropAromaticityDistanceEv
0000000000371ed8	fmov	d8, d0
0000000000371edc	str	x28, [sp, #0x20]
0000000000371ee0	mov	x0, x25
0000000000371ee4	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000371ee8	ldr	x28, [x0]
0000000000371eec	fdiv	d0, d9, d10
0000000000371ef0	str	d0, [sp, #0x28]
0000000000371ef4	mov	x0, x25
0000000000371ef8	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000371efc	ldr	x8, [x0, #0x8]
0000000000371f00	cmp	x28, x8
0000000000371f04	b.eq	0x371f3c
0000000000371f08	ldr	x0, [x28]
0000000000371f0c	ldp	x8, x9, [x0, #0xf0]
0000000000371f10	cmp	x9, x25
0000000000371f14	csel	x10, x8, xzr, eq
0000000000371f18	cmp	x8, x25
0000000000371f1c	csel	x8, x9, x10, eq
0000000000371f20	cmp	x8, x26
0000000000371f24	b.eq	0x371f34
0000000000371f28	bl	__ZNK6CDBond26GetPropAromaticityDistanceEv
0000000000371f2c	fcmp	d8, d0
0000000000371f30	fcsel	d8, d0, d8, mi
0000000000371f34	add	x28, x28, #0x8
0000000000371f38	b	0x371ef4
0000000000371f3c	mov	x0, x26
0000000000371f40	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000371f44	ldr	x28, [x0]
0000000000371f48	mov	x0, x26
0000000000371f4c	bl	__ZNK6CDAtom16GetChemicalBondsEv
; ... (truncated 187 instructions)
```

### `CDSpline::CompSplinePts() const`

- **符号原名**：`__ZNK8CDSpline13CompSplinePtsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：430 行

```asm
0000000000370970	sub	sp, sp, #0xf0
0000000000370974	stp	d15, d14, [sp, #0x50]
0000000000370978	stp	d13, d12, [sp, #0x60]
000000000037097c	stp	d11, d10, [sp, #0x70]
0000000000370980	stp	d9, d8, [sp, #0x80]
0000000000370984	stp	x28, x27, [sp, #0x90]
0000000000370988	stp	x26, x25, [sp, #0xa0]
000000000037098c	stp	x24, x23, [sp, #0xb0]
0000000000370990	stp	x22, x21, [sp, #0xc0]
0000000000370994	stp	x20, x19, [sp, #0xd0]
0000000000370998	stp	x29, x30, [sp, #0xe0]
000000000037099c	add	x29, sp, #0xe0
00000000003709a0	ldp	x9, x8, [x0, #0x148]
00000000003709a4	sub	x8, x8, x9
00000000003709a8	lsr	x8, x8, #3
00000000003709ac	mov	w10, #0xaaab
00000000003709b0	movk	w10, #0xaaaa, lsl #16
00000000003709b4	mul	w8, w8, w10
00000000003709b8	cmp	w8, #0x1
00000000003709bc	b.lt	0x370fa8
00000000003709c0	mov	x20, x0
00000000003709c4	stp	xzr, xzr, [sp, #0x38]
00000000003709c8	str	xzr, [sp, #0x48]
00000000003709cc	add	x19, x9, #0x18
00000000003709d0	ldrb	w9, [x0, #0x1a1]
00000000003709d4	umull	x10, w8, w10
00000000003709d8	lsr	x10, x10, #33
00000000003709dc	cmp	w9, #0x0
00000000003709e0	csel	w8, w10, w8, eq
00000000003709e4	ldrsb	x9, [x0, #0x12c]
00000000003709e8	add	x8, x9, w8, sxtw
00000000003709ec	sub	x22, x8, #0x1
00000000003709f0	ldr	w8, [x0, #0x28]
00000000003709f4	adrp	x23, 924 ; 0x70c000
00000000003709f8	add	x23, x23, #0x7a2
00000000003709fc	tbnz	w8, #0x1f, 0x370a30
0000000000370a00	bl	__Z16GetIndexedSplinev
0000000000370a04	cmp	x0, x20
0000000000370a08	b.eq	0x370e28
0000000000370a0c	bl	__Z16GetScrPointIndexv
0000000000370a10	ldr	x8, [x0]
0000000000370a14	str	x8, [x0, #0x8]
0000000000370a18	bl	__Z16GetScrPointIndexv
0000000000370a1c	mov	x1, x22
0000000000370a20	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
0000000000370a24	mov	x0, x20
0000000000370a28	bl	__Z16SetIndexedSplinePK8CDSpline
0000000000370a2c	b	0x370a38
0000000000370a30	mov	x0, #0x0
0000000000370a34	bl	__Z16SetIndexedSplinePK8CDSpline
0000000000370a38	strh	wzr, [x23]
0000000000370a3c	mov	x24, x22
0000000000370a40	add	x0, x20, #0x180
0000000000370a44	ldr	x8, [x20, #0x180]
0000000000370a48	str	x8, [x20, #0x188]
0000000000370a4c	ldr	x9, [x20, #0x190]
0000000000370a50	cmp	x8, x9
0000000000370a54	str	x0, [sp, #0x8]
0000000000370a58	b.eq	0x370a78
0000000000370a5c	ldr	q0, [x19]
0000000000370a60	str	q0, [x8]
0000000000370a64	ldr	d0, [x19, #0x10]
0000000000370a68	str	d0, [x8, #0x10]
0000000000370a6c	add	x8, x8, #0x18
0000000000370a70	str	x8, [x20, #0x188]
0000000000370a74	b	0x370a80
0000000000370a78	mov	x1, x19
0000000000370a7c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000370a80	str	x22, [sp, #0x18]
0000000000370a84	ldp	x10, x8, [x20, #0x148]
0000000000370a88	sub	x9, x19, x10
0000000000370a8c	asr	x9, x9, #3
0000000000370a90	mov	x15, #-0x5555555555555556
0000000000370a94	movk	x15, #0xaaab
0000000000370a98	mul	x11, x9, x15
0000000000370a9c	sub	x9, x8, x10
0000000000370aa0	asr	x9, x9, #3
0000000000370aa4	mul	x12, x9, x15
0000000000370aa8	sxtw	x9, w12
0000000000370aac	add	x13, x19, #0x18
0000000000370ab0	sub	x14, x13, x10
0000000000370ab4	asr	x14, x14, #3
0000000000370ab8	mul	x14, x14, x15
0000000000370abc	cmp	x11, w12, sxtw
0000000000370ac0	csel	x11, x12, x14, ge
0000000000370ac4	csel	x26, x8, x13, ge
0000000000370ac8	add	x13, x19, #0x30
0000000000370acc	sub	x10, x13, x10
0000000000370ad0	asr	x10, x10, #3
0000000000370ad4	mul	x10, x10, x15
0000000000370ad8	cmp	x11, x9
0000000000370adc	csel	x10, x12, x10, ge
0000000000370ae0	csel	x28, x8, x13, ge
0000000000370ae4	ldrsh	w27, [x23]
0000000000370ae8	cmp	w24, w27
0000000000370aec	b.le	0x370de0
0000000000370af0	add	x11, x19, #0x48
0000000000370af4	cmp	x10, x9
0000000000370af8	csel	x9, x11, x8, lt
0000000000370afc	ldr	x10, [sp, #0x18]
0000000000370b00	sub	w23, w10, #0x1
0000000000370b04	adrp	x10, 538 ; 0x58a000
0000000000370b08	ldr	d0, [x10, #0xdb8]
0000000000370b0c	str	d0, [sp, #0x10]
0000000000370b10	mov	x21, x19
0000000000370b14	cmp	w27, w23
0000000000370b18	b.ne	0x370b34
0000000000370b1c	ldrb	w10, [x20, #0x12c]
0000000000370b20	mov	x19, x9
0000000000370b24	cbz	w10, 0x370b38
0000000000370b28	ldr	x28, [x20, #0x148]
0000000000370b2c	add	x19, x28, #0x18
0000000000370b30	b	0x370b38
0000000000370b34	mov	x19, x9
0000000000370b38	ldr	x9, [x20, #0x148]
0000000000370b3c	sub	x10, x19, x9
0000000000370b40	asr	x10, x10, #3
0000000000370b44	mov	x11, #-0x5555555555555556
0000000000370b48	movk	x11, #0xaaab
0000000000370b4c	mul	x10, x10, x11
0000000000370b50	sub	x9, x8, x9
0000000000370b54	lsr	x9, x9, #3
0000000000370b58	mov	w11, #0xaaab
0000000000370b5c	movk	w11, #0xaaaa, lsl #16
0000000000370b60	mul	w9, w9, w11
0000000000370b64	cmp	x10, w9, sxtw
0000000000370b68	ccmp	x19, x8, #0x4, le
0000000000370b6c	b.eq	0x370de0
0000000000370b70	ldp	d13, d14, [x21]
0000000000370b74	ldp	d1, d2, [x26]
0000000000370b78	fsub	d4, d1, d13
0000000000370b7c	fsub	d0, d2, d14
0000000000370b80	fcmp	d13, d1
0000000000370b84	str	d0, [sp, #0x28]
0000000000370b88	b.ne	0x370b94
0000000000370b8c	fabd	d0, d14, d2
0000000000370b90	b	0x370bb0
0000000000370b94	fcmp	d14, d2
0000000000370b98	b.ne	0x370ba4
0000000000370b9c	fabd	d0, d13, d1
0000000000370ba0	b	0x370bb0
0000000000370ba4	fmul	d0, d0, d0
0000000000370ba8	fmadd	d0, d4, d4, d0
0000000000370bac	fsqrt	d0, d0
0000000000370bb0	str	d0, [sp, #0x30]
0000000000370bb4	ldp	d0, d3, [x28]
0000000000370bb8	fcmp	d1, d0
0000000000370bbc	str	d4, [sp, #0x20]
0000000000370bc0	b.ne	0x370bcc
0000000000370bc4	fabd	d12, d2, d3
0000000000370bc8	b	0x370bf0
0000000000370bcc	fcmp	d2, d3
0000000000370bd0	b.ne	0x370bdc
0000000000370bd4	fabd	d12, d1, d0
0000000000370bd8	b	0x370bf0
0000000000370bdc	fsub	d1, d0, d1
0000000000370be0	fsub	d2, d3, d2
0000000000370be4	fmul	d2, d2, d2
0000000000370be8	fmadd	d1, d1, d1, d2
0000000000370bec	fsqrt	d12, d1
0000000000370bf0	ldp	d8, d15, [x19]
0000000000370bf4	fsub	d10, d8, d0
0000000000370bf8	fsub	d9, d15, d3
0000000000370bfc	fcmp	d0, d8
0000000000370c00	b.ne	0x370c0c
0000000000370c04	fabd	d11, d3, d15
0000000000370c08	b	0x370c24
0000000000370c0c	fcmp	d3, d15
0000000000370c10	fmul	d1, d9, d9
0000000000370c14	fmadd	d1, d10, d10, d1
0000000000370c18	fsqrt	d1, d1
0000000000370c1c	fabd	d0, d0, d8
0000000000370c20	fcsel	d11, d1, d0, ne
0000000000370c24	mov	x0, x20
0000000000370c28	bl	__ZNK8CDObject8GetScaleEv
0000000000370c2c	ldr	d0, [sp, #0x30]
0000000000370c30	fadd	d0, d0, d12
0000000000370c34	fadd	d12, d0, d11
0000000000370c38	ldr	d0, [x0, #0x8]
0000000000370c3c	fmov	d1, #20.00000000
0000000000370c40	fmul	d0, d0, d1
0000000000370c44	fmov	d11, #0.12500000
0000000000370c48	fcmp	d12, d0
0000000000370c4c	b.mi	0x370c90
0000000000370c50	mov	x0, x20
0000000000370c54	bl	__ZNK8CDObject8GetScaleEv
0000000000370c58	ldr	d0, [x0, #0x8]
0000000000370c5c	fmov	d1, #20.00000000
0000000000370c60	fmul	d0, d0, d1
0000000000370c64	fdiv	d0, d0, d12
0000000000370c68	fmov	d11, #0.12500000
0000000000370c6c	fcmp	d0, d11
0000000000370c70	b.gt	0x370c90
0000000000370c74	ldr	d11, [sp, #0x10]
0000000000370c78	fcmp	d0, d11
0000000000370c7c	b.mi	0x370c90
0000000000370c80	fmov	d1, #1.00000000
0000000000370c84	fcmp	d0, d1
0000000000370c88	fmov	d11, d0
0000000000370c8c	b.pl	0x370d18
0000000000370c90	fsub	d0, d8, d13
0000000000370c94	fsub	d1, d15, d14
0000000000370c98	fmov	d5, #3.00000000
0000000000370c9c	ldr	d2, [sp, #0x20]
0000000000370ca0	fmul	d8, d2, d5
0000000000370ca4	ldr	d2, [sp, #0x28]
0000000000370ca8	fmul	d13, d2, d5
0000000000370cac	fmul	d2, d10, d5
0000000000370cb0	fmul	d3, d9, d5
0000000000370cb4	fmov	d6, #-2.00000000
0000000000370cb8	fmadd	d4, d0, d6, d8
0000000000370cbc	fadd	d9, d4, d2
0000000000370cc0	fmadd	d4, d1, d6, d13
0000000000370cc4	fadd	d10, d4, d3
0000000000370cc8	fmul	d4, d8, d6
0000000000370ccc	fmadd	d0, d0, d5, d4
0000000000370cd0	fsub	d14, d0, d2
0000000000370cd4	fmul	d0, d13, d6
0000000000370cd8	fmadd	d0, d1, d5, d0
0000000000370cdc	fsub	d15, d0, d3
0000000000370ce0	fmov	d12, d11
0000000000370ce4	fmadd	d0, d9, d12, d14
0000000000370ce8	fmadd	d0, d0, d12, d8
0000000000370cec	ldp	d1, d2, [x21]
0000000000370cf0	fmadd	d0, d0, d12, d1
0000000000370cf4	fmadd	d1, d10, d12, d15
0000000000370cf8	fmadd	d1, d1, d12, d13
0000000000370cfc	fmadd	d1, d1, d12, d2
0000000000370d00	mov	x0, x20
0000000000370d04	bl	__ZNK8CDSpline11AddSplinePtEdd
0000000000370d08	fadd	d12, d11, d12
0000000000370d0c	fmov	d0, #1.00000000
0000000000370d10	fcmp	d12, d0
0000000000370d14	b.mi	0x370ce4
0000000000370d18	ldp	d0, d1, [x19]
0000000000370d1c	mov	x0, x20
0000000000370d20	bl	__ZNK8CDSpline11AddSplinePtEdd
0000000000370d24	bl	__Z16GetIndexedSplinev
0000000000370d28	cbz	x0, 0x370da0
0000000000370d2c	adrp	x8, 858 ; 0x6ca000
0000000000370d30	add	x8, x8, #0xb12
0000000000370d34	ldrsh	w8, [x8]
0000000000370d38	tbz	w8, #0x1f, 0x370da0
0000000000370d3c	bl	__Z16GetScrPointIndexv
0000000000370d40	ldp	x9, x8, [x0]
0000000000370d44	cmp	x8, x9
0000000000370d48	b.eq	0x370da0
0000000000370d4c	ldp	x25, x22, [x20, #0x180]
0000000000370d50	bl	__Z16GetScrPointIndexv
0000000000370d54	sub	x8, x22, x25
; ... (truncated 180 instructions)
```

### `CDSpline::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK8CDSpline4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：379 行

```asm
000000000037587c	sub	sp, sp, #0x110
0000000000375880	stp	d11, d10, [sp, #0xb0]
0000000000375884	stp	d9, d8, [sp, #0xc0]
0000000000375888	stp	x28, x27, [sp, #0xd0]
000000000037588c	stp	x22, x21, [sp, #0xe0]
0000000000375890	stp	x20, x19, [sp, #0xf0]
0000000000375894	stp	x29, x30, [sp, #0x100]
0000000000375898	add	x29, sp, #0x100
000000000037589c	mov	x19, x1
00000000003758a0	mov	x20, x0
00000000003758a4	ldp	d8, d9, [x0, #0x160]
00000000003758a8	ldp	d10, d11, [x0, #0x170]
00000000003758ac	bl	__ZNK8CDObject18GetInternToleranceEv
00000000003758b0	fsub	d1, d9, d0
00000000003758b4	fsub	d2, d8, d0
00000000003758b8	fadd	d3, d11, d0
00000000003758bc	fadd	d0, d10, d0
00000000003758c0	ldp	d4, d5, [x19]
00000000003758c4	adrp	x8, 531 ; 0x588000
00000000003758c8	ldr	d6, [x8, #0x3a0]
00000000003758cc	fadd	d7, d4, d6
00000000003758d0	fadd	d3, d3, d6
00000000003758d4	fadd	d16, d5, d6
00000000003758d8	fadd	d0, d0, d6
00000000003758dc	fcmp	d1, d7
00000000003758e0	fccmp	d3, d4, #0x4, ls
00000000003758e4	fccmp	d2, d16, #0x2, gt
00000000003758e8	fccmp	d0, d5, #0x4, ls
00000000003758ec	b.gt	0x3758f8
00000000003758f0	mov	w19, #0x0
00000000003758f4	b	0x375934
00000000003758f8	ldr	d0, [x20, #0x160]
00000000003758fc	ldr	d1, [x20, #0x170]
0000000000375900	fabd	d8, d0, d1
0000000000375904	mov	x0, x20
0000000000375908	bl	__ZNK8CDObject18GetInternToleranceEv
000000000037590c	fcmp	d8, d0
0000000000375910	b.mi	0x375930
0000000000375914	ldr	d0, [x20, #0x168]
0000000000375918	ldr	d1, [x20, #0x178]
000000000037591c	fabd	d8, d0, d1
0000000000375920	mov	x0, x20
0000000000375924	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000375928	fcmp	d8, d0
000000000037592c	b.pl	0x375958
0000000000375930	mov	w19, #0x1
0000000000375934	and	w0, w19, #0x1
0000000000375938	ldp	x29, x30, [sp, #0x100]
000000000037593c	ldp	x20, x19, [sp, #0xf0]
0000000000375940	ldp	x22, x21, [sp, #0xe0]
0000000000375944	ldp	x28, x27, [sp, #0xd0]
0000000000375948	ldp	d9, d8, [sp, #0xc0]
000000000037594c	ldp	d11, d10, [sp, #0xb0]
0000000000375950	add	sp, sp, #0x110
0000000000375954	ret
0000000000375958	ldp	x8, x9, [x20, #0x180]
000000000037595c	cmp	x8, x9
0000000000375960	b.ne	0x375980
0000000000375964	ldr	x8, [x20]
0000000000375968	ldr	x8, [x8, #0xb8]
000000000037596c	mov	x0, x20
0000000000375970	blr	x8
0000000000375974	ldp	x8, x9, [x20, #0x180]
0000000000375978	cmp	x8, x9
000000000037597c	b.eq	0x3758f0
0000000000375980	ldr	d0, [x20, #0x118]
0000000000375984	fcmp	d0, #0.0
0000000000375988	b.eq	0x375a0c
000000000037598c	mov	x0, x20
0000000000375990	bl	__ZNK8CDObject8GetScaleEv
0000000000375994	mov	x1, x0
0000000000375998	sub	x0, x29, #0x70
000000000037599c	bl	__ZN6CwPolyC1EPK8DocScale
00000000003759a0	sub	x1, x29, #0x70
00000000003759a4	mov	x0, x20
00000000003759a8	bl	__ZNK8CDSpline6AsPolyER6CwPoly
00000000003759ac	ldp	x0, x8, [x29, #-0x70]
00000000003759b0	sub	x8, x8, x0
00000000003759b4	lsr	x9, x8, #3
00000000003759b8	mov	w8, #0xaaab
00000000003759bc	movk	w8, #0xaaaa, lsl #16
00000000003759c0	mul	w9, w9, w8
00000000003759c4	cbz	w9, 0x3759e0
00000000003759c8	ldp	x10, x9, [x20, #0x148]
00000000003759cc	sub	x9, x9, x10
00000000003759d0	lsr	x9, x9, #3
00000000003759d4	mul	w8, w9, w8
00000000003759d8	cmp	w8, #0x2
00000000003759dc	b.ge	0x375ac8
00000000003759e0	mov	w21, #0x0
00000000003759e4	mov	w19, #0x0
00000000003759e8	mov	w20, #0x1
00000000003759ec	cbz	x0, 0x3759f8
00000000003759f0	stur	x0, [x29, #-0x68]
00000000003759f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003759f8	cmp	w21, #0x0
00000000003759fc	cset	w8, ne
0000000000375a00	cbnz	w20, 0x375934
0000000000375a04	mov	x19, x8
0000000000375a08	b	0x375934
0000000000375a0c	ldrb	w8, [x20, #0x12a]
0000000000375a10	cbnz	w8, 0x375a30
0000000000375a14	ldrb	w8, [x20, #0x12b]
0000000000375a18	cbnz	w8, 0x375a30
0000000000375a1c	ldr	d0, [x20, #0x198]
0000000000375a20	mov	x8, #0x4059000000000000
0000000000375a24	fmov	d1, x8
0000000000375a28	fcmp	d0, d1
0000000000375a2c	b.eq	0x375aa8
0000000000375a30	ldp	x9, x8, [x20, #0x148]
0000000000375a34	sub	x8, x8, x9
0000000000375a38	lsr	x8, x8, #3
0000000000375a3c	mov	w9, #0xaaab
0000000000375a40	movk	w9, #0xaaaa, lsl #16
0000000000375a44	mul	w8, w8, w9
0000000000375a48	cmp	w8, #0x4
0000000000375a4c	b.lt	0x375aa8
0000000000375a50	mov	x0, x20
0000000000375a54	bl	__ZNK8CDObject8GetScaleEv
0000000000375a58	mov	x1, x0
0000000000375a5c	sub	x0, x29, #0x70
0000000000375a60	bl	__ZN6CwPolyC1EPK8DocScale
0000000000375a64	sub	x1, x29, #0x70
0000000000375a68	mov	x0, x20
0000000000375a6c	bl	__ZNK8CDSpline6AsPolyER6CwPoly
0000000000375a70	mov	x0, x20
0000000000375a74	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000375a78	sub	x0, x29, #0x70
0000000000375a7c	fmov	d1, d0
0000000000375a80	bl	__ZN6CwPoly7InflateEdd
0000000000375a84	ldp	d0, d1, [x19]
0000000000375a88	sub	x0, x29, #0x70
0000000000375a8c	bl	__ZNK6CwPoly8IsInsideEdd
0000000000375a90	mov	x21, x0
0000000000375a94	ldur	x0, [x29, #-0x70]
0000000000375a98	cbz	x0, 0x375aa4
0000000000375a9c	stur	x0, [x29, #-0x68]
0000000000375aa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000375aa4	tbnz	w21, #0x0, 0x375930
0000000000375aa8	mov	x0, x20
0000000000375aac	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000375ab0	fmov	d8, d0
0000000000375ab4	ldrb	w8, [x20, #0x128]
0000000000375ab8	cbz	w8, 0x375b64
0000000000375abc	mov	x0, x20
0000000000375ac0	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000375ac4	b	0x375b6c
0000000000375ac8	mov	x0, x20
0000000000375acc	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000375ad0	add	x8, sp, #0x78
0000000000375ad4	sub	x0, x29, #0x70
0000000000375ad8	bl	__ZN6CwPoly6OutsetEd
0000000000375adc	ldp	x0, x8, [sp, #0x78]
0000000000375ae0	cmp	x0, x8
0000000000375ae4	b.eq	0x375c88
0000000000375ae8	ldrb	w8, [x20, #0x12a]
0000000000375aec	cbnz	w8, 0x375b0c
0000000000375af0	ldrb	w8, [x20, #0x12b]
0000000000375af4	cbnz	w8, 0x375b0c
0000000000375af8	ldr	d0, [x20, #0x198]
0000000000375afc	mov	x8, #0x4059000000000000
0000000000375b00	fmov	d1, x8
0000000000375b04	fcmp	d0, d1
0000000000375b08	b.eq	0x375cd0
0000000000375b0c	add	x8, sp, #0x20
0000000000375b10	bl	__ZNK6CwPoly9GetBoundsEv
0000000000375b14	ldr	d8, [sp, #0x38]
0000000000375b18	ldr	d9, [sp, #0x28]
0000000000375b1c	ldr	x8, [sp, #0x78]
0000000000375b20	add	x0, x8, #0x20
0000000000375b24	mov	x8, sp
0000000000375b28	bl	__ZNK6CwPoly9GetBoundsEv
0000000000375b2c	fsub	d0, d8, d9
0000000000375b30	ldr	d1, [sp, #0x18]
0000000000375b34	ldr	d2, [sp, #0x8]
0000000000375b38	fsub	d1, d1, d2
0000000000375b3c	fcmp	d0, d1
0000000000375b40	cset	w8, pl
0000000000375b44	ldr	x9, [sp, #0x78]
0000000000375b48	add	x0, x9, x8, lsl #5
0000000000375b4c	ldp	d0, d1, [x19]
0000000000375b50	bl	__ZNK6CwPoly8IsInsideEdd
0000000000375b54	tbz	w0, #0x0, 0x375cd0
0000000000375b58	mov	w20, #0x0
0000000000375b5c	mov	w21, #0x1
0000000000375b60	b	0x375dfc
0000000000375b64	mov	x0, x20
0000000000375b68	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000375b6c	fmov	d1, #0.50000000
0000000000375b70	fmul	d0, d0, d1
0000000000375b74	fadd	d8, d8, d0
0000000000375b78	fadd	d9, d8, d8
0000000000375b7c	fcmp	d9, d8
0000000000375b80	b.le	0x375c7c
0000000000375b84	ldr	x8, [x20, #0x180]
0000000000375b88	mov	x22, x8
0000000000375b8c	ldr	x10, [x20, #0x188]
0000000000375b90	cmp	x22, x10
0000000000375b94	b.eq	0x375c7c
0000000000375b98	add	x21, x22, #0x18
0000000000375b9c	mov	x9, x21
0000000000375ba0	cmp	x21, x10
0000000000375ba4	b.ne	0x375bb4
0000000000375ba8	ldrb	w10, [x20, #0x12c]
0000000000375bac	mov	x9, x8
0000000000375bb0	cbz	w10, 0x375c7c
0000000000375bb4	ldr	d0, [x19]
0000000000375bb8	ldr	d2, [x22]
0000000000375bbc	ldr	d3, [x9]
0000000000375bc0	fcmp	d2, d3
0000000000375bc4	fcsel	d1, d3, d2, mi
0000000000375bc8	fadd	d1, d9, d1
0000000000375bcc	fcmp	d0, d1
0000000000375bd0	b.gt	0x375c70
0000000000375bd4	ldr	d1, [x19, #0x8]
0000000000375bd8	mov	x10, x22
0000000000375bdc	ldr	d4, [x10, #0x8]!
0000000000375be0	mov	x11, x9
0000000000375be4	ldr	d5, [x11, #0x8]!
0000000000375be8	fcmp	d4, d5
0000000000375bec	fcsel	d6, d5, d4, mi
0000000000375bf0	fadd	d6, d9, d6
0000000000375bf4	fcmp	d1, d6
0000000000375bf8	b.gt	0x375c70
0000000000375bfc	fcmp	d3, d2
0000000000375c00	csel	x12, x9, x22, mi
0000000000375c04	ldr	d2, [x12]
0000000000375c08	fsub	d2, d2, d9
0000000000375c0c	fcmp	d0, d2
0000000000375c10	b.mi	0x375c70
0000000000375c14	fcmp	d5, d4
0000000000375c18	csel	x10, x11, x10, mi
0000000000375c1c	ldr	d2, [x10]
0000000000375c20	fsub	d2, d2, d9
0000000000375c24	fcmp	d1, d2
0000000000375c28	b.mi	0x375c70
0000000000375c2c	stp	d0, d1, [x29, #-0x70]
0000000000375c30	ldr	d0, [x19, #0x10]
0000000000375c34	stur	d0, [x29, #-0x60]
0000000000375c38	ldr	q0, [x22]
0000000000375c3c	str	q0, [sp, #0x20]
0000000000375c40	str	xzr, [sp, #0x30]
0000000000375c44	ldr	q0, [x9]
0000000000375c48	str	q0, [sp]
0000000000375c4c	str	xzr, [sp, #0x10]
0000000000375c50	sub	x0, x29, #0x70
0000000000375c54	add	x1, sp, #0x20
0000000000375c58	mov	x2, sp
0000000000375c5c	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
0000000000375c60	ldr	x8, [x20, #0x180]
; ... (truncated 129 instructions)
```

### `CDSpline::DrawAdjustmentPoints(ObjectHighlighterBase const&, bool, bool) const`

- **符号原名**：`__ZNK8CDSpline20DrawAdjustmentPointsERK21ObjectHighlighterBasebb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：331 行

```asm
0000000000375350	stp	d9, d8, [sp, #-0x70]!
0000000000375354	stp	x28, x27, [sp, #0x10]
0000000000375358	stp	x26, x25, [sp, #0x20]
000000000037535c	stp	x24, x23, [sp, #0x30]
0000000000375360	stp	x22, x21, [sp, #0x40]
0000000000375364	stp	x20, x19, [sp, #0x50]
0000000000375368	stp	x29, x30, [sp, #0x60]
000000000037536c	add	x29, sp, #0x60
0000000000375370	sub	sp, sp, #0x250
0000000000375374	mov	x8, x3
0000000000375378	mov	x19, x1
000000000037537c	mov	x20, x0
0000000000375380	stp	xzr, xzr, [x29, #-0x78]
0000000000375384	stur	xzr, [x29, #-0x68]
0000000000375388	ldr	x9, [x0]
000000000037538c	ldr	x9, [x9, #0x2a8]
0000000000375390	sub	x3, x29, #0x78
0000000000375394	mov	x1, x2
0000000000375398	mov	x2, x8
000000000037539c	blr	x9
00000000003753a0	ldp	x21, x22, [x29, #-0x78]
00000000003753a4	cmp	x21, x22
00000000003753a8	b.eq	0x3755f4
00000000003753ac	mov	x0, x20
00000000003753b0	bl	__ZNK8CDObject8GetScaleEv
00000000003753b4	ldp	x23, x8, [x29, #-0x78]
00000000003753b8	cmp	x23, x8
00000000003753bc	b.eq	0x3755a4
00000000003753c0	mov	w24, #0x0
00000000003753c4	ldr	d0, [x0, #0x8]
00000000003753c8	fmov	d1, #3.00000000
00000000003753cc	fmul	d8, d0, d1
00000000003753d0	adrp	x8, 546 ; 0x597000
00000000003753d4	ldr	d0, [x8, #0xa90]
00000000003753d8	fmul	d9, d8, d0
00000000003753dc	ldrb	w25, [x20, #0x12c]
00000000003753e0	mov	w26, #0xaaab
00000000003753e4	movk	w26, #0xaaaa, lsl #16
00000000003753e8	umull	x8, w24, w26
00000000003753ec	lsr	x8, x8, #33
00000000003753f0	add	w8, w8, w8, lsl #1
00000000003753f4	cmn	w25, w8
00000000003753f8	b.eq	0x375454
00000000003753fc	ldp	d0, d1, [x23]
0000000000375400	fsub	d2, d0, d8
0000000000375404	fsub	d3, d1, d8
0000000000375408	stp	d3, d2, [sp]
000000000037540c	fadd	d0, d8, d0
0000000000375410	fadd	d1, d8, d1
0000000000375414	stp	d1, d0, [sp, #0x10]
0000000000375418	add	x0, sp, #0x150
000000000037541c	mov	x1, sp
0000000000375420	movi	d0, #0000000000000000
0000000000375424	mov	w2, #0x0
0000000000375428	mov	w3, #0x2
000000000037542c	mov	w4, #0x2
0000000000375430	bl	__ZN16GraphicPrimitiveC1ERKN2cs12RectTemplateIdEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEd
0000000000375434	ldr	x8, [x19]
0000000000375438	ldr	x8, [x8, #0x98]
000000000037543c	add	x1, sp, #0x150
0000000000375440	mov	x0, x19
0000000000375444	blr	x8
0000000000375448	add	x0, sp, #0x150
000000000037544c	bl	__ZN16GraphicPrimitiveD2Ev
0000000000375450	b	0x37558c
0000000000375454	stp	xzr, xzr, [sp]
0000000000375458	str	xzr, [sp, #0x10]
000000000037545c	ldr	d0, [x23]
0000000000375460	str	d0, [sp, #0x130]
0000000000375464	ldp	d0, d1, [x23, #0x8]
0000000000375468	fadd	d0, d9, d0
000000000037546c	stp	d0, d1, [sp, #0x138]
0000000000375470	mov	x0, sp
0000000000375474	add	x1, sp, #0x130
0000000000375478	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000037547c	ldp	x9, x8, [sp, #0x8]
0000000000375480	ldp	d2, d0, [x23]
0000000000375484	str	d0, [sp, #0x120]
0000000000375488	ldr	d1, [x23, #0x10]
000000000037548c	fadd	d2, d9, d2
0000000000375490	str	d1, [sp, #0x128]
0000000000375494	str	d2, [sp, #0x118]
0000000000375498	cmp	x9, x8
000000000037549c	b.eq	0x3754b4
00000000003754a0	stp	d2, d0, [x9]
00000000003754a4	str	d1, [x9, #0x10]
00000000003754a8	add	x9, x9, #0x18
00000000003754ac	str	x9, [sp, #0x8]
00000000003754b0	b	0x3754c4
00000000003754b4	mov	x0, sp
00000000003754b8	add	x1, sp, #0x118
00000000003754bc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000003754c0	ldp	x9, x8, [sp, #0x8]
00000000003754c4	ldr	d0, [x23]
00000000003754c8	str	d0, [sp, #0x100]
00000000003754cc	ldp	d2, d1, [x23, #0x8]
00000000003754d0	fsub	d2, d2, d9
00000000003754d4	stp	d2, d1, [sp, #0x108]
00000000003754d8	cmp	x9, x8
00000000003754dc	b.eq	0x3754f4
00000000003754e0	stp	d0, d2, [x9]
00000000003754e4	str	d1, [x9, #0x10]
00000000003754e8	add	x9, x9, #0x18
00000000003754ec	str	x9, [sp, #0x8]
00000000003754f0	b	0x375504
00000000003754f4	mov	x0, sp
00000000003754f8	add	x1, sp, #0x100
00000000003754fc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000375500	ldp	x9, x8, [sp, #0x8]
0000000000375504	ldp	d2, d0, [x23]
0000000000375508	str	d0, [sp, #0xf0]
000000000037550c	ldr	d1, [x23, #0x10]
0000000000375510	fsub	d2, d2, d9
0000000000375514	str	d1, [sp, #0xf8]
0000000000375518	str	d2, [sp, #0xe8]
000000000037551c	cmp	x9, x8
0000000000375520	b.eq	0x375538
0000000000375524	stp	d2, d0, [x9]
0000000000375528	str	d1, [x9, #0x10]
000000000037552c	add	x8, x9, #0x18
0000000000375530	str	x8, [sp, #0x8]
0000000000375534	b	0x375544
0000000000375538	mov	x0, sp
000000000037553c	add	x1, sp, #0xe8
0000000000375540	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000375544	add	x0, sp, #0x150
0000000000375548	mov	x1, sp
000000000037554c	mov	w2, #0x0
0000000000375550	mov	w3, #0x2
0000000000375554	mov	w4, #0x3
0000000000375558	mov	w5, #0x1
000000000037555c	bl	__ZN16GraphicPrimitiveC1ERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEb
0000000000375560	ldr	x8, [x19]
0000000000375564	ldr	x8, [x8, #0x98]
0000000000375568	add	x1, sp, #0x150
000000000037556c	mov	x0, x19
0000000000375570	blr	x8
0000000000375574	add	x0, sp, #0x150
0000000000375578	bl	__ZN16GraphicPrimitiveD2Ev
000000000037557c	ldr	x0, [sp]
0000000000375580	cbz	x0, 0x37558c
0000000000375584	str	x0, [sp, #0x8]
0000000000375588	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037558c	add	x23, x23, #0x18
0000000000375590	add	w24, w24, #0x1
0000000000375594	ldur	x8, [x29, #-0x70]
0000000000375598	sub	w25, w25, #0x1
000000000037559c	cmp	x23, x8
00000000003755a0	b.ne	0x3753e8
00000000003755a4	add	x0, sp, #0x150
00000000003755a8	fmov	d0, #5.00000000
00000000003755ac	bl	__ZN16GraphicPrimitiveC1Ed
00000000003755b0	ldr	x8, [x19]
00000000003755b4	ldr	x8, [x8, #0x98]
00000000003755b8	add	x1, sp, #0x150
00000000003755bc	mov	x0, x19
00000000003755c0	blr	x8
00000000003755c4	ldrb	w8, [x20, #0x12c]
00000000003755c8	cbz	w8, 0x375600
00000000003755cc	ldp	x20, x8, [x20, #0x148]
00000000003755d0	sub	x8, x8, x20
00000000003755d4	lsr	x8, x8, #3
00000000003755d8	mov	w9, #0xaaab
00000000003755dc	movk	w9, #0xaaaa, lsl #16
00000000003755e0	mul	w8, w8, w9
00000000003755e4	movi	d0, #0000000000000000
00000000003755e8	mov	w23, #0x2
00000000003755ec	movi	d8, #0000000000000000
00000000003755f0	b	0x375668
00000000003755f4	mov	x0, x21
00000000003755f8	cbnz	x0, 0x37578c
00000000003755fc	b	0x375794
0000000000375600	bl	__Z20IsInExtendSplineModev
0000000000375604	cbz	w0, 0x37563c
0000000000375608	ldp	x24, x23, [x20, #0x148]
000000000037560c	bl	__Z19GetExtendSplineModev
0000000000375610	sub	x8, x23, x24
0000000000375614	lsr	x8, x8, #3
0000000000375618	mov	w9, #0xaaab
000000000037561c	movk	w9, #0xaaaa, lsl #16
0000000000375620	mov	w10, #-0x1
0000000000375624	madd	w8, w8, w9, w10
0000000000375628	ldr	x20, [x20, #0x148]
000000000037562c	cmp	w0, #0x1
0000000000375630	b.eq	0x3755e4
0000000000375634	ldp	d0, d8, [x20, #0x18]!
0000000000375638	b	0x375664
000000000037563c	ldp	x8, x9, [x20, #0x148]
0000000000375640	ldr	d8, [x8, #0x20]
0000000000375644	mov	x20, x8
0000000000375648	ldr	d0, [x20, #0x18]!
000000000037564c	sub	x8, x9, x8
0000000000375650	lsr	x8, x8, #3
0000000000375654	mov	w9, #0xaaab
0000000000375658	movk	w9, #0xaaaa, lsl #16
000000000037565c	mov	w10, #-0x2
0000000000375660	madd	w8, w8, w9, w10
0000000000375664	mov	w23, #0x1
0000000000375668	add	w24, w8, #0x1
000000000037566c	mov	w25, #0x3
0000000000375670	ldr	d9, [x20]
0000000000375674	str	d9, [sp, #0x130]
0000000000375678	ldur	q1, [x20, #0x8]
000000000037567c	add	x8, sp, #0x39
0000000000375680	stur	q1, [x8, #0xff]
0000000000375684	sub	w8, w23, #0x1
0000000000375688	cmp	w8, #0x1
000000000037568c	b.ne	0x37569c
0000000000375690	mov	w23, #0x1
0000000000375694	fmov	d8, d1
0000000000375698	b	0x375740
000000000037569c	cmp	w8, #0x0
00000000003756a0	csel	w23, w25, w8, eq
00000000003756a4	stp	xzr, xzr, [sp, #0x118]
00000000003756a8	str	xzr, [sp, #0x128]
00000000003756ac	stp	d0, d8, [sp]
00000000003756b0	str	xzr, [sp, #0x10]
00000000003756b4	add	x0, sp, #0x118
00000000003756b8	mov	x1, sp
00000000003756bc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000003756c0	ldp	x8, x9, [sp, #0x120]
00000000003756c4	cmp	x8, x9
00000000003756c8	b.eq	0x3756e8
00000000003756cc	ldr	q0, [sp, #0x130]
00000000003756d0	str	q0, [x8]
00000000003756d4	ldr	d0, [sp, #0x140]
00000000003756d8	str	d0, [x8, #0x10]
00000000003756dc	add	x8, x8, #0x18
00000000003756e0	str	x8, [sp, #0x120]
00000000003756e4	b	0x3756f4
00000000003756e8	add	x0, sp, #0x118
00000000003756ec	add	x1, sp, #0x130
00000000003756f0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000003756f4	ldp	d9, d8, [sp, #0x130]
00000000003756f8	mov	x0, sp
00000000003756fc	add	x1, sp, #0x118
0000000000375700	mov	w2, #0x0
0000000000375704	mov	w3, #0x1
0000000000375708	mov	w4, #0x3
000000000037570c	mov	w5, #0x0
0000000000375710	bl	__ZN16GraphicPrimitiveC1ERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEb
0000000000375714	ldr	x8, [x19]
0000000000375718	ldr	x8, [x8, #0x98]
000000000037571c	mov	x1, sp
0000000000375720	mov	x0, x19
0000000000375724	blr	x8
0000000000375728	mov	x0, sp
000000000037572c	bl	__ZN16GraphicPrimitiveD2Ev
0000000000375730	ldr	x0, [sp, #0x118]
0000000000375734	cbz	x0, 0x375740
; ... (truncated 81 instructions)
```

### `CDSpline::WriteCDX(CdSelection const&, int&) const`

- **符号原名**：`__ZNK8CDSpline8WriteCDXERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：315 行

```asm
00000000003730fc	sub	sp, sp, #0xb0
0000000000373100	stp	d9, d8, [sp, #0x40]
0000000000373104	stp	x28, x27, [sp, #0x50]
0000000000373108	stp	x26, x25, [sp, #0x60]
000000000037310c	stp	x24, x23, [sp, #0x70]
0000000000373110	stp	x22, x21, [sp, #0x80]
0000000000373114	stp	x20, x19, [sp, #0x90]
0000000000373118	stp	x29, x30, [sp, #0xa0]
000000000037311c	add	x29, sp, #0xa0
0000000000373120	mov	x20, x2
0000000000373124	mov	x22, x1
0000000000373128	mov	x21, x0
000000000037312c	mov	w0, #0x188
0000000000373130	bl	0x5759bc ; symbol stub for: __Znwm
0000000000373134	mov	x19, x0
0000000000373138	ldr	w1, [x21, #0x2c]
000000000037313c	bl	0x574840 ; symbol stub for: __ZN8CDXCurveC1Ei
0000000000373140	stp	x22, x20, [sp, #0x8]
0000000000373144	ldr	w8, [x21, #0x28]
0000000000373148	tbnz	w8, #0x1f, 0x37315c
000000000037314c	ldr	w9, [x19, #0xf0]
0000000000373150	orr	w9, w9, #0x8
0000000000373154	str	w9, [x19, #0xf0]
0000000000373158	strh	w8, [x19, #0x58]
000000000037315c	ldp	x25, x8, [x21, #0x148]
0000000000373160	cmp	x25, x8
0000000000373164	b.eq	0x3733b8
0000000000373168	mov	w26, #0x0
000000000037316c	add	x23, x19, #0x158
0000000000373170	add	x24, x19, #0x168
0000000000373174	mov	x27, #0x40f0000000000000
0000000000373178	fmov	d8, #20.00000000
000000000037317c	mov	x20, #0x1fffffffffffffff
0000000000373180	fmov	d0, x27
0000000000373184	ldp	d1, d2, [x25]
0000000000373188	fmul	d1, d1, d0
000000000037318c	fdiv	d1, d1, d8
0000000000373190	fcvtzs	w22, d1
0000000000373194	fmul	d0, d2, d0
0000000000373198	fdiv	d0, d0, d8
000000000037319c	fcvtzs	w8, d0
00000000003731a0	bfi	x22, x8, #32, #32
00000000003731a4	ldp	x9, x8, [x19, #0x160]
00000000003731a8	cmp	x9, x8
00000000003731ac	b.hs	0x3731bc
00000000003731b0	str	x22, [x9], #0x8
00000000003731b4	str	x9, [x19, #0x160]
00000000003731b8	b	0x373248
00000000003731bc	ldr	x10, [x23]
00000000003731c0	sub	x9, x9, x10
00000000003731c4	asr	x28, x9, #3
00000000003731c8	add	x9, x28, #0x1
00000000003731cc	lsr	x11, x9, #61
00000000003731d0	cbnz	x11, 0x373594
00000000003731d4	sub	x8, x8, x10
00000000003731d8	asr	x10, x8, #2
00000000003731dc	cmp	x10, x9
00000000003731e0	csel	x9, x10, x9, hi
00000000003731e4	mov	x10, #0x7ffffffffffffff8
00000000003731e8	cmp	x8, x10
00000000003731ec	csel	x1, x9, x20, lo
00000000003731f0	cbz	x1, 0x373200
00000000003731f4	mov	x0, x24
00000000003731f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI10CDXPoint2DEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000003731fc	b	0x373204
0000000000373200	mov	x0, #0x0
0000000000373204	add	x9, x0, x28, lsl #3
0000000000373208	mov	x10, x9
000000000037320c	str	x22, [x10], #0x8
0000000000373210	ldp	x11, x8, [x19, #0x158]
0000000000373214	cmp	x8, x11
0000000000373218	b.eq	0x373230
000000000037321c	ldr	x12, [x8, #-0x8]!
0000000000373220	str	x12, [x9, #-0x8]!
0000000000373224	cmp	x8, x11
0000000000373228	b.ne	0x37321c
000000000037322c	ldr	x8, [x23]
0000000000373230	add	x11, x0, x1, lsl #3
0000000000373234	stp	x9, x10, [x19, #0x158]
0000000000373238	str	x11, [x19, #0x168]
000000000037323c	cbz	x8, 0x373248
0000000000373240	mov	x0, x8
0000000000373244	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000373248	ldr	d0, [x25, #0x10]
000000000037324c	fcmp	d0, #0.0
0000000000373250	cset	w8, ne
0000000000373254	orr	w26, w8, w26
0000000000373258	add	x25, x25, #0x18
000000000037325c	ldr	x8, [x21, #0x150]
0000000000373260	cmp	x25, x8
0000000000373264	b.ne	0x373180
0000000000373268	tbz	w26, #0x0, 0x3733b8
000000000037326c	ldr	x26, [x21, #0x148]
0000000000373270	cmp	x26, x25
0000000000373274	b.eq	0x3733b8
0000000000373278	mov	x25, #0x5555555555555555
000000000037327c	movk	x25, #0x1555, lsl #48
0000000000373280	add	x23, x19, #0x170
0000000000373284	mov	x27, #0x40f0000000000000
0000000000373288	dup.2d	v1, x27
000000000037328c	add	x8, x19, #0x180
0000000000373290	str	x8, [sp, #0x18]
0000000000373294	fmov.2d	v0, #20.00000000
0000000000373298	stp	q0, q1, [sp, #0x20]
000000000037329c	fmov	d8, #20.00000000
00000000003732a0	mov	x20, #-0x5555555555555556
00000000003732a4	movk	x20, #0xaaab
00000000003732a8	mov	w22, #0xc
00000000003732ac	ldr	q0, [x26]
00000000003732b0	ldr	q1, [sp, #0x30]
00000000003732b4	fmul.2d	v0, v0, v1
00000000003732b8	ldr	q1, [sp, #0x20]
00000000003732bc	fdiv.2d	v0, v0, v1
00000000003732c0	fcvtzs.2d	v0, v0
00000000003732c4	xtn.2s	v9, v0
00000000003732c8	ldr	d0, [x26, #0x10]
00000000003732cc	fmov	d1, x27
00000000003732d0	fmul	d0, d0, d1
00000000003732d4	fdiv	d0, d0, d8
00000000003732d8	fcvtzs	w28, d0
00000000003732dc	ldp	x9, x8, [x19, #0x178]
00000000003732e0	cmp	x9, x8
00000000003732e4	b.hs	0x3732fc
00000000003732e8	str	d9, [x9]
00000000003732ec	str	w28, [x9, #0x8]
00000000003732f0	add	x8, x9, #0xc
00000000003732f4	str	x8, [x19, #0x178]
00000000003732f8	b	0x3733a8
00000000003732fc	ldr	x10, [x23]
0000000000373300	sub	x9, x9, x10
0000000000373304	asr	x9, x9, #2
0000000000373308	mul	x24, x9, x20
000000000037330c	add	x9, x24, #0x1
0000000000373310	cmp	x9, x25
0000000000373314	b.hi	0x3735a0
0000000000373318	sub	x8, x8, x10
000000000037331c	asr	x8, x8, #2
0000000000373320	mul	x8, x8, x20
0000000000373324	lsl	x10, x8, #1
0000000000373328	cmp	x10, x9
000000000037332c	csel	x9, x10, x9, hi
0000000000373330	mov	x10, #-0x5555555555555556
0000000000373334	movk	x10, #0xaaa, lsl #48
0000000000373338	cmp	x8, x10
000000000037333c	csel	x1, x9, x25, lo
0000000000373340	cbz	x1, 0x373350
0000000000373344	ldr	x0, [sp, #0x18]
0000000000373348	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI10CDXPoint3DEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000037334c	b	0x373354
0000000000373350	mov	x0, #0x0
0000000000373354	madd	x9, x24, x22, x0
0000000000373358	str	d9, [x9]
000000000037335c	str	w28, [x9, #0x8]
0000000000373360	ldp	x11, x8, [x19, #0x170]
0000000000373364	mov	x10, x9
0000000000373368	cmp	x8, x11
000000000037336c	b.eq	0x37338c
0000000000373370	ldr	x12, [x8, #-0xc]!
0000000000373374	ldr	w13, [x8, #0x8]
0000000000373378	str	x12, [x10, #-0xc]!
000000000037337c	str	w13, [x10, #0x8]
0000000000373380	cmp	x8, x11
0000000000373384	b.ne	0x373370
0000000000373388	ldr	x8, [x23]
000000000037338c	madd	x11, x1, x22, x0
0000000000373390	add	x9, x9, #0xc
0000000000373394	stp	x10, x9, [x19, #0x170]
0000000000373398	str	x11, [x19, #0x180]
000000000037339c	cbz	x8, 0x3733a8
00000000003733a0	mov	x0, x8
00000000003733a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003733a8	add	x26, x26, #0x18
00000000003733ac	ldr	x8, [x21, #0x150]
00000000003733b0	cmp	x26, x8
00000000003733b4	b.ne	0x3732ac
00000000003733b8	ldrb	w8, [x21, #0x129]
00000000003733bc	cbz	w8, 0x3733e4
00000000003733c0	ldr	d0, [x21, #0x118]
00000000003733c4	fcmp	d0, #0.0
00000000003733c8	b.ne	0x3733e4
00000000003733cc	ldr	w8, [x19, #0xe8]
00000000003733d0	orr	w8, w8, #0x1
00000000003733d4	str	w8, [x19, #0xe8]
00000000003733d8	ldrh	w8, [x19, #0x138]
00000000003733dc	orr	w8, w8, #0x2
00000000003733e0	strh	w8, [x19, #0x138]
00000000003733e4	ldrb	w8, [x21, #0x128]
00000000003733e8	cbz	w8, 0x373404
00000000003733ec	ldr	w8, [x19, #0xe8]
00000000003733f0	orr	w8, w8, #0x2
00000000003733f4	str	w8, [x19, #0xe8]
00000000003733f8	ldrh	w8, [x19, #0x138]
00000000003733fc	orr	w8, w8, #0x4
0000000000373400	strh	w8, [x19, #0x138]
0000000000373404	ldrb	w8, [x21, #0x12c]
0000000000373408	cbz	w8, 0x373420
000000000037340c	mov	w8, #0x1
0000000000373410	strb	w8, [x19, #0x152]
0000000000373414	ldrh	w8, [x19, #0x138]
0000000000373418	orr	w8, w8, #0x1
000000000037341c	strh	w8, [x19, #0x138]
0000000000373420	ldrb	w8, [x21, #0x12a]
0000000000373424	ldp	x0, x1, [sp, #0x8]
0000000000373428	cbz	w8, 0x373444
000000000037342c	ldr	w8, [x19, #0xec]
0000000000373430	orr	w8, w8, #0x2
0000000000373434	str	w8, [x19, #0xec]
0000000000373438	ldrh	w8, [x19, #0x138]
000000000037343c	orr	w8, w8, #0x80
0000000000373440	strh	w8, [x19, #0x138]
0000000000373444	ldrb	w8, [x21, #0x12b]
0000000000373448	cbz	w8, 0x373464
000000000037344c	ldr	w8, [x19, #0xec]
0000000000373450	orr	w8, w8, #0x4
0000000000373454	str	w8, [x19, #0xec]
0000000000373458	ldrh	w8, [x19, #0x138]
000000000037345c	orr	w8, w8, #0x100
0000000000373460	strh	w8, [x19, #0x138]
0000000000373464	ldr	d0, [x21, #0x118]
0000000000373468	fcmp	d0, #0.0
000000000037346c	b.eq	0x373498
0000000000373470	mov	x8, #0x40f0000000000000
0000000000373474	fmov	d1, x8
0000000000373478	fmul	d1, d0, d1
000000000037347c	fmov	d2, #20.00000000
0000000000373480	fdiv	d1, d1, d2
0000000000373484	fcvtzs	w8, d1
0000000000373488	strh	w8, [x19, #0x14e]
000000000037348c	ldrh	w8, [x19, #0x138]
0000000000373490	orr	w8, w8, #0x200
0000000000373494	strh	w8, [x19, #0x138]
0000000000373498	ldr	w8, [x21, #0xf4]
000000000037349c	sub	w9, w8, #0x2
00000000003734a0	cmp	w9, #0x2
00000000003734a4	b.hi	0x3734c8
00000000003734a8	ubfiz	x9, x9, #4, #32
00000000003734ac	mov	x10, #0x10
00000000003734b0	movk	x10, #0x40, lsl #16
00000000003734b4	movk	x10, #0x40, lsl #32
00000000003734b8	lsr	x9, x10, x9
00000000003734bc	ldrh	w10, [x19, #0x138]
00000000003734c0	orr	w9, w10, w9
00000000003734c4	strh	w9, [x19, #0x138]
00000000003734c8	ldr	w9, [x21, #0xf8]
00000000003734cc	sub	w10, w9, #0x2
00000000003734d0	cmp	w10, #0x2
00000000003734d4	b.hi	0x3734f8
00000000003734d8	ubfiz	x10, x10, #4, #32
00000000003734dc	mov	x11, #0x8
00000000003734e0	movk	x11, #0x20, lsl #16
; ... (truncated 65 instructions)
```

### `CDSpline::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN8CDSpline9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：294 行

```asm
00000000003716d0	sub	sp, sp, #0x90
00000000003716d4	stp	x24, x23, [sp, #0x50]
00000000003716d8	stp	x22, x21, [sp, #0x60]
00000000003716dc	stp	x20, x19, [sp, #0x70]
00000000003716e0	stp	x29, x30, [sp, #0x80]
00000000003716e4	add	x29, sp, #0x80
00000000003716e8	mov	x20, x1
00000000003716ec	mov	x19, x0
00000000003716f0	add	x8, sp, #0x38
00000000003716f4	add	x21, x8, #0x8
00000000003716f8	stp	xzr, xzr, [sp, #0x40]
00000000003716fc	str	x21, [sp, #0x38]
0000000000371700	ldr	x8, [x0, #0x70]
0000000000371704	add	x0, x8, #0x2b8
0000000000371708	mov	x1, x19
000000000037170c	bl	__ZNK13CdLassoedOnly8ContainsEPK8CDObject
0000000000371710	cbz	w0, 0x37176c
0000000000371714	ldr	x8, [x19, #0x70]
0000000000371718	add	x0, x8, #0x2b8
000000000037171c	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
0000000000371720	cmp	w0, #0x1
0000000000371724	b.ne	0x37176c
0000000000371728	ldr	x8, [x19, #0x70]
000000000037172c	add	x1, x8, #0x518
0000000000371730	add	x22, sp, #0x20
0000000000371734	add	x8, sp, #0x20
0000000000371738	mov	x0, x19
000000000037173c	mov	w2, #0x1
0000000000371740	mov	x3, #0x0
0000000000371744	bl	__ZNK8CDSpline17FindAromaticBondsERK11CdSelectionbPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE
0000000000371748	ldr	x1, [sp, #0x20]
000000000037174c	add	x2, x22, #0x8
0000000000371750	add	x0, sp, #0x38
0000000000371754	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
0000000000371758	ldr	x1, [sp, #0x28]
000000000037175c	add	x0, sp, #0x20
0000000000371760	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000371764	mov	w22, #0x1
0000000000371768	b	0x371770
000000000037176c	mov	w22, #0x0
0000000000371770	add	x8, sp, #0x20
0000000000371774	add	x23, x8, #0x8
0000000000371778	stp	xzr, xzr, [sp, #0x28]
000000000037177c	str	x23, [sp, #0x20]
0000000000371780	ldrb	w8, [x19, #0x12e]
0000000000371784	cbz	w8, 0x3717bc
0000000000371788	ldr	x8, [x19, #0x70]
000000000037178c	add	x1, x8, #0x518
0000000000371790	add	x24, sp, #0x8
0000000000371794	add	x8, sp, #0x8
0000000000371798	mov	x0, x19
000000000037179c	bl	__ZNK8CDSpline16FindCrossedBondsERK11CdSelection
00000000003717a0	ldr	x1, [sp, #0x8]
00000000003717a4	add	x2, x24, #0x8
00000000003717a8	add	x0, sp, #0x20
00000000003717ac	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000003717b0	ldr	x1, [sp, #0x10]
00000000003717b4	add	x0, sp, #0x8
00000000003717b8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003717bc	mov	x0, x19
00000000003717c0	mov	x1, x20
00000000003717c4	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
00000000003717c8	mov	x0, x19
00000000003717cc	bl	__ZN8CDSpline17SaveSplineForUndoEv
00000000003717d0	ldp	x8, x9, [x19, #0x148]
00000000003717d4	cmp	x8, x9
00000000003717d8	b.eq	0x371804
00000000003717dc	mov	x10, x8
00000000003717e0	ld1r.2d	{ v0 }, [x10], #8
00000000003717e4	ldr	d1, [x10]
00000000003717e8	ldp	q2, q3, [x20]
00000000003717ec	fmul.2d	v1, v3, v1[0]
00000000003717f0	fmla.2d	v1, v0, v2
00000000003717f4	ldr	q0, [x20, #0x20]
00000000003717f8	fadd.2d	v0, v0, v1
00000000003717fc	str	q0, [x8], #0x18
0000000000371800	b	0x3717d4
0000000000371804	ldr	x8, [x19]
0000000000371808	ldr	x8, [x8, #0xb0]
000000000037180c	mov	x0, x19
0000000000371810	blr	x8
0000000000371814	ldr	x8, [x19]
0000000000371818	ldr	x8, [x8, #0xb8]
000000000037181c	mov	x0, x19
0000000000371820	blr	x8
0000000000371824	ldrb	w8, [x19, #0x12e]
0000000000371828	cbz	w8, 0x371914
000000000037182c	ldr	x8, [x19, #0x70]
0000000000371830	add	x1, x8, #0x518
0000000000371834	add	x8, sp, #0x8
0000000000371838	mov	x0, x19
000000000037183c	bl	__ZNK8CDSpline16FindCrossedBondsERK11CdSelection
0000000000371840	ldr	x8, [sp, #0x30]
0000000000371844	ldr	x9, [sp, #0x18]
0000000000371848	cmp	x8, x9
000000000037184c	b.ne	0x371860
0000000000371850	add	x0, sp, #0x20
0000000000371854	add	x1, sp, #0x8
0000000000371858	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000037185c	tbnz	w0, #0x0, 0x371908
0000000000371860	ldr	x20, [sp, #0x20]
0000000000371864	cmp	x20, x23
0000000000371868	b.eq	0x3718b4
000000000037186c	ldr	x0, [x20, #0x20]
0000000000371870	ldr	x8, [x0]
0000000000371874	ldr	x8, [x8, #0xb0]
0000000000371878	blr	x8
000000000037187c	ldr	x9, [x20, #0x8]
0000000000371880	cbz	x9, 0x371894
0000000000371884	mov	x8, x9
0000000000371888	ldr	x9, [x9]
000000000037188c	cbnz	x9, 0x371884
0000000000371890	b	0x3718a8
0000000000371894	ldr	x8, [x20, #0x10]
0000000000371898	ldr	x9, [x8]
000000000037189c	cmp	x9, x20
00000000003718a0	mov	x20, x8
00000000003718a4	b.ne	0x371894
00000000003718a8	mov	x20, x8
00000000003718ac	cmp	x8, x23
00000000003718b0	b.ne	0x37186c
00000000003718b4	ldr	x8, [sp, #0x18]
00000000003718b8	cbz	x8, 0x3718dc
00000000003718bc	ldr	x8, [sp, #0x8]
00000000003718c0	ldr	x0, [x8, #0x20]
00000000003718c4	bl	__ZNK8CDObject11GetFragmentEv
00000000003718c8	mov	x1, x0
00000000003718cc	ldr	x8, [x19]
00000000003718d0	ldr	x8, [x8, #0x48]
00000000003718d4	mov	x0, x19
00000000003718d8	blr	x8
00000000003718dc	mov	x0, x19
00000000003718e0	bl	__ZNK8CDObject11GetFragmentEv
00000000003718e4	cbz	x0, 0x371908
00000000003718e8	mov	x0, x19
00000000003718ec	bl	__ZNK8CDObject11GetFragmentEv
00000000003718f0	ldr	x8, [x0]
00000000003718f4	ldr	x8, [x8, #0xb0]
00000000003718f8	blr	x8
00000000003718fc	mov	x0, x19
0000000000371900	bl	__ZNK8CDObject11GetFragmentEv
0000000000371904	bl	__ZN10CDFragment31InvalidateFragmentationAnalyzerEv
0000000000371908	ldr	x1, [sp, #0x10]
000000000037190c	add	x0, sp, #0x8
0000000000371910	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000371914	cbz	w22, 0x371a78
0000000000371918	ldr	x8, [x19, #0x70]
000000000037191c	add	x1, x8, #0x518
0000000000371920	add	x8, sp, #0x8
0000000000371924	mov	x0, x19
0000000000371928	mov	w2, #0x1
000000000037192c	mov	x3, #0x0
0000000000371930	bl	__ZNK8CDSpline17FindAromaticBondsERK11CdSelectionbPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE
0000000000371934	ldr	x8, [sp, #0x48]
0000000000371938	ldr	x9, [sp, #0x18]
000000000037193c	cmp	x8, x9
0000000000371940	b.ne	0x371954
0000000000371944	add	x0, sp, #0x38
0000000000371948	add	x1, sp, #0x8
000000000037194c	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE8ContainsERKS3_
0000000000371950	tbnz	w0, #0x0, 0x371a6c
0000000000371954	ldr	x20, [sp, #0x38]
0000000000371958	cmp	x20, x21
000000000037195c	b.eq	0x3719d8
0000000000371960	ldr	x0, [x20, #0x20]
0000000000371964	ldr	x8, [x0]
0000000000371968	ldr	x8, [x8, #0x348]
000000000037196c	blr	x8
0000000000371970	ldr	x8, [x20, #0x20]
0000000000371974	ldr	x0, [x8, #0xf0]
0000000000371978	mov	x1, #0x0
000000000037197c	mov	w2, #0x0
0000000000371980	mov	x3, #0x0
0000000000371984	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
0000000000371988	ldr	x8, [x20, #0x20]
000000000037198c	ldr	x0, [x8, #0xf8]
0000000000371990	mov	x1, #0x0
0000000000371994	mov	w2, #0x0
0000000000371998	mov	x3, #0x0
000000000037199c	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000003719a0	ldr	x9, [x20, #0x8]
00000000003719a4	cbz	x9, 0x3719b8
00000000003719a8	mov	x8, x9
00000000003719ac	ldr	x9, [x9]
00000000003719b0	cbnz	x9, 0x3719a8
00000000003719b4	b	0x3719cc
00000000003719b8	ldr	x8, [x20, #0x10]
00000000003719bc	ldr	x9, [x8]
00000000003719c0	cmp	x9, x20
00000000003719c4	mov	x20, x8
00000000003719c8	b.ne	0x3719b8
00000000003719cc	mov	x20, x8
00000000003719d0	cmp	x8, x21
00000000003719d4	b.ne	0x371960
00000000003719d8	ldr	x21, [sp, #0x8]
00000000003719dc	add	x8, sp, #0x8
00000000003719e0	add	x20, x8, #0x8
00000000003719e4	cmp	x21, x20
00000000003719e8	b.eq	0x371a64
00000000003719ec	ldr	x0, [x21, #0x20]
00000000003719f0	ldr	x8, [x0]
00000000003719f4	ldr	x8, [x8, #0x348]
00000000003719f8	blr	x8
00000000003719fc	ldr	x8, [x21, #0x20]
0000000000371a00	ldr	x0, [x8, #0xf0]
0000000000371a04	mov	x1, #0x0
0000000000371a08	mov	w2, #0x0
0000000000371a0c	mov	x3, #0x0
0000000000371a10	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
0000000000371a14	ldr	x8, [x21, #0x20]
0000000000371a18	ldr	x0, [x8, #0xf8]
0000000000371a1c	mov	x1, #0x0
0000000000371a20	mov	w2, #0x0
0000000000371a24	mov	x3, #0x0
0000000000371a28	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
0000000000371a2c	ldr	x9, [x21, #0x8]
0000000000371a30	cbz	x9, 0x371a44
0000000000371a34	mov	x8, x9
0000000000371a38	ldr	x9, [x9]
0000000000371a3c	cbnz	x9, 0x371a34
0000000000371a40	b	0x371a58
0000000000371a44	ldr	x8, [x21, #0x10]
0000000000371a48	ldr	x9, [x8]
0000000000371a4c	cmp	x9, x21
0000000000371a50	mov	x21, x8
0000000000371a54	b.ne	0x371a44
0000000000371a58	mov	x21, x8
0000000000371a5c	cmp	x8, x20
0000000000371a60	b.ne	0x3719ec
0000000000371a64	ldr	x8, [sp, #0x18]
0000000000371a68	cbz	x8, 0x371ab8
0000000000371a6c	ldr	x1, [sp, #0x10]
0000000000371a70	add	x0, sp, #0x8
0000000000371a74	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000371a78	ldr	x8, [x19]
0000000000371a7c	ldr	x8, [x8, #0x348]
0000000000371a80	mov	x0, x19
0000000000371a84	blr	x8
0000000000371a88	ldr	x1, [sp, #0x28]
0000000000371a8c	add	x0, sp, #0x20
0000000000371a90	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000371a94	ldr	x1, [sp, #0x40]
0000000000371a98	add	x0, sp, #0x38
0000000000371a9c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000371aa0	ldp	x29, x30, [sp, #0x80]
0000000000371aa4	ldp	x20, x19, [sp, #0x70]
0000000000371aa8	ldp	x22, x21, [sp, #0x60]
0000000000371aac	ldp	x24, x23, [sp, #0x50]
0000000000371ab0	add	sp, sp, #0x90
0000000000371ab4	ret
; ... (truncated 44 instructions)
```

### `CDSpline::ComputeArc(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, double)`

- **符号原名**：`__ZN8CDSpline10ComputeArcERKN2cs15PointTemplate3DIdEES4_dd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：264 行

```asm
0000000000376134	sub	sp, sp, #0xd0
0000000000376138	stp	d15, d14, [sp, #0x30]
000000000037613c	stp	d13, d12, [sp, #0x40]
0000000000376140	stp	d11, d10, [sp, #0x50]
0000000000376144	stp	d9, d8, [sp, #0x60]
0000000000376148	stp	x28, x27, [sp, #0x70]
000000000037614c	stp	x26, x25, [sp, #0x80]
0000000000376150	stp	x24, x23, [sp, #0x90]
0000000000376154	stp	x22, x21, [sp, #0xa0]
0000000000376158	stp	x20, x19, [sp, #0xb0]
000000000037615c	stp	x29, x30, [sp, #0xc0]
0000000000376160	add	x29, sp, #0xc0
0000000000376164	fmov	d8, d1
0000000000376168	fmov	d9, d0
000000000037616c	mov	x20, x2
0000000000376170	mov	x19, x1
0000000000376174	mov	x21, x0
0000000000376178	fmov	d0, #1.00000000
000000000037617c	bl	__ZN8CDSpline11ComputeOvalERKN2cs15PointTemplate3DIdEES4_d
0000000000376180	fneg	d0, d8
0000000000376184	fcmp	d8, #0.0
0000000000376188	fcsel	d0, d0, d8, mi
000000000037618c	mov	x8, #-0x8000000000000000
0000000000376190	fmov	d1, x8
0000000000376194	fcsel	d15, d1, d8, mi
0000000000376198	adrp	x8, 530 ; 0x588000
000000000037619c	ldr	d2, [x8, #0x580]
00000000003761a0	fdiv	d0, d0, d2
00000000003761a4	adrp	x8, 532 ; 0x58a000
00000000003761a8	ldr	d14, [x8, #0xa90]
00000000003761ac	fmul	d8, d0, d14
00000000003761b0	fabs	d0, d8
00000000003761b4	adrp	x8, 530 ; 0x588000
00000000003761b8	ldr	d1, [x8, #0x538]
00000000003761bc	fcmp	d0, d1
00000000003761c0	b.gt	0x376524
00000000003761c4	adrp	x8, 533 ; 0x58b000
00000000003761c8	ldr	d11, [x8, #0x6f8]
00000000003761cc	fcmp	d8, d11
00000000003761d0	str	d2, [sp, #0x28]
00000000003761d4	b.ls	0x376218
00000000003761d8	fcmp	d8, d14
00000000003761dc	b.ls	0x376228
00000000003761e0	adrp	x8, 545 ; 0x597000
00000000003761e4	ldr	d0, [x8, #0xa98]
00000000003761e8	fcmp	d8, d0
00000000003761ec	b.le	0x376238
00000000003761f0	add	x0, x21, #0x148
00000000003761f4	ldp	x9, x8, [x21, #0x148]
00000000003761f8	sub	x8, x8, x9
00000000003761fc	asr	x8, x8, #3
0000000000376200	mov	x9, #-0x5555555555555556
0000000000376204	movk	x9, #0xaaab
0000000000376208	mov	x10, #0x3
000000000037620c	madd	x1, x8, x9, x10
0000000000376210	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE6resizeEm
0000000000376214	b	0x376238
0000000000376218	add	x0, x21, #0x148
000000000037621c	ldp	x8, x2, [x21, #0x148]
0000000000376220	add	x1, x8, #0x90
0000000000376224	b	0x376234
0000000000376228	add	x0, x21, #0x148
000000000037622c	ldp	x8, x2, [x21, #0x148]
0000000000376230	add	x1, x8, #0xd8
0000000000376234	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE5eraseENS_11__wrap_iterIPKS3_EESA_
0000000000376238	ldp	x21, x22, [x21, #0x148]
000000000037623c	sub	x8, x22, x21
0000000000376240	asr	x8, x8, #3
0000000000376244	mov	x9, #-0x5555555555555556
0000000000376248	movk	x9, #0xaaab
000000000037624c	mul	x27, x8, x9
0000000000376250	sub	x8, x22, #0x78
0000000000376254	str	x8, [sp, #0x20]
0000000000376258	sub	x24, x22, #0x60
000000000037625c	fcmp	d8, d11
0000000000376260	adrp	x26, 530 ; 0x588000
0000000000376264	fmov	d10, d8
0000000000376268	b.le	0x376280
000000000037626c	ldr	d0, [x26, #0x560]
0000000000376270	fmov	d10, d8
0000000000376274	fadd	d10, d10, d0
0000000000376278	fcmp	d10, d11
000000000037627c	b.gt	0x376274
0000000000376280	sub	x28, x22, #0x48
0000000000376284	sub	x25, x22, #0x30
0000000000376288	sub	x23, x22, #0x18
000000000037628c	sub	x8, x27, #0x5
0000000000376290	str	x8, [sp, #0x8]
0000000000376294	sub	x8, x27, #0x4
0000000000376298	str	x8, [sp, #0x18]
000000000037629c	fmov	d0, d10
00000000003762a0	bl	0x576238 ; symbol stub for: _sin
00000000003762a4	fmov	d11, d0
00000000003762a8	fmov	d0, #0.50000000
00000000003762ac	fmul	d0, d10, d0
00000000003762b0	bl	0x576238 ; symbol stub for: _sin
00000000003762b4	fmov	d12, d0
00000000003762b8	fmov	d0, #0.25000000
00000000003762bc	fmul	d0, d10, d0
00000000003762c0	bl	0x576238 ; symbol stub for: _sin
00000000003762c4	fadd	d1, d11, d11
00000000003762c8	movi	d2, #0000000000000000
00000000003762cc	fsub	d1, d2, d1
00000000003762d0	fmov	d3, #20.00000000
00000000003762d4	fmadd	d1, d12, d3, d1
00000000003762d8	mov	x8, #-0x3fc0000000000000
00000000003762dc	fmov	d3, x8
00000000003762e0	fmadd	d0, d0, d3, d1
00000000003762e4	fmov	d1, #4.00000000
00000000003762e8	fmadd	d1, d11, d1, d2
00000000003762ec	fmov	d2, #-8.00000000
00000000003762f0	fmadd	d1, d12, d2, d1
00000000003762f4	fmov	d2, #-2.00000000
00000000003762f8	fmadd	d1, d0, d2, d1
00000000003762fc	fmov	d2, #3.00000000
0000000000376300	fdiv	d1, d1, d2
0000000000376304	fsub	d1, d11, d1
0000000000376308	fsub	d0, d1, d0
000000000037630c	fdiv	d2, d0, d2
0000000000376310	ldp	d1, d0, [x19]
0000000000376314	ldp	d4, d3, [x20]
0000000000376318	fcmp	d1, d4
000000000037631c	str	x25, [sp, #0x10]
0000000000376320	mov	x25, x28
0000000000376324	b.ne	0x376330
0000000000376328	fabd	d3, d0, d3
000000000037632c	b	0x376354
0000000000376330	fcmp	d0, d3
0000000000376334	b.ne	0x376340
0000000000376338	fabd	d3, d1, d4
000000000037633c	b	0x376354
0000000000376340	fsub	d4, d4, d1
0000000000376344	fsub	d3, d3, d0
0000000000376348	fmul	d3, d3, d3
000000000037634c	fmadd	d3, d4, d4, d3
0000000000376350	fsqrt	d3, d3
0000000000376354	ldr	x9, [sp, #0x20]
0000000000376358	ldr	x10, [sp, #0x8]
000000000037635c	fadd	d4, d15, d9
0000000000376360	str	d4, [sp, #0x20]
0000000000376364	sub	x11, x27, #0x3
0000000000376368	sub	x8, x27, #0x2
000000000037636c	stp	x8, x11, [sp]
0000000000376370	sub	x27, x27, #0x1
0000000000376374	fmul	d2, d2, d3
0000000000376378	fabs	d10, d2
000000000037637c	mov	w28, #0x18
0000000000376380	madd	x8, x10, x28, x21
0000000000376384	ldr	d9, [x8, #0x8]
0000000000376388	fsub	d0, d9, d0
000000000037638c	ldr	d12, [x9]
0000000000376390	fsub	d1, d12, d1
0000000000376394	bl	0x575b54 ; symbol stub for: _atan2
0000000000376398	ldr	d11, [x26, #0x560]
000000000037639c	fadd	d0, d0, d11
00000000003763a0	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003763a4	fmadd	d1, d1, d10, d12
00000000003763a8	str	d1, [x24]
00000000003763ac	fmadd	d0, d0, d10, d9
00000000003763b0	ldr	x8, [sp, #0x18]
00000000003763b4	madd	x8, x8, x28, x21
00000000003763b8	str	d0, [x8, #0x8]
00000000003763bc	ldr	d13, [x19]
00000000003763c0	fmov	d0, d8
00000000003763c4	bl	0x575bd8 ; symbol stub for: _cos
00000000003763c8	ldr	d12, [x19, #0x8]
00000000003763cc	ldp	d1, d9, [x20]
00000000003763d0	fcmp	d13, d1
00000000003763d4	fabd	d15, d12, d9
00000000003763d8	b.ne	0x3763e4
00000000003763dc	fmov	d1, d15
00000000003763e0	b	0x376408
00000000003763e4	fcmp	d12, d9
00000000003763e8	b.ne	0x3763f4
00000000003763ec	fabd	d1, d13, d1
00000000003763f0	b	0x376408
00000000003763f4	fsub	d1, d1, d13
00000000003763f8	fsub	d2, d9, d12
00000000003763fc	fmul	d2, d2, d2
0000000000376400	fmadd	d1, d1, d1, d2
0000000000376404	fsqrt	d1, d1
0000000000376408	mov	x24, x25
000000000037640c	ldp	x26, x25, [sp, #0x8]
0000000000376410	ldr	x28, [sp]
0000000000376414	fmsub	d13, d0, d1, d13
0000000000376418	str	d13, [x25]
000000000037641c	fmov	d0, d8
0000000000376420	bl	0x576238 ; symbol stub for: _sin
0000000000376424	ldr	d1, [x19]
0000000000376428	ldr	d2, [x20]
000000000037642c	fcmp	d12, d9
0000000000376430	fsub	d3, d2, d1
0000000000376434	fsub	d4, d9, d12
0000000000376438	fmul	d4, d4, d4
000000000037643c	fmadd	d3, d3, d3, d4
0000000000376440	fsqrt	d3, d3
0000000000376444	fabd	d4, d1, d2
0000000000376448	fcsel	d3, d3, d4, ne
000000000037644c	fcmp	d1, d2
0000000000376450	fcsel	d1, d3, d15, ne
0000000000376454	fmadd	d9, d0, d1, d12
0000000000376458	mov	w20, #0x18
000000000037645c	madd	x8, x28, x20, x21
0000000000376460	str	d9, [x8, #0x8]
0000000000376464	fadd	d0, d8, d11
0000000000376468	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000037646c	fmsub	d2, d1, d10, d13
0000000000376470	str	d2, [x24]
0000000000376474	fmadd	d2, d0, d10, d9
0000000000376478	madd	x8, x26, x20, x21
000000000037647c	str	d2, [x8, #0x8]
0000000000376480	fmadd	d1, d1, d10, d13
0000000000376484	str	d1, [x23]
0000000000376488	fmsub	d0, d0, d10, d9
000000000037648c	madd	x8, x27, x20, x21
0000000000376490	str	d0, [x8, #0x8]
0000000000376494	ldp	d8, d9, [x19]
0000000000376498	adrp	x8, 530 ; 0x588000
000000000037649c	ldr	d0, [x8, #0x588]
00000000003764a0	ldr	d1, [sp, #0x20]
00000000003764a4	fadd	d0, d1, d0
00000000003764a8	ldr	d1, [sp, #0x28]
00000000003764ac	fdiv	d0, d0, d1
00000000003764b0	fmul	d0, d0, d14
00000000003764b4	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000003764b8	cmp	x21, x22
00000000003764bc	b.eq	0x376524
00000000003764c0	movi	d4, #0000000000000000
00000000003764c4	fsub	d6, d4, d8
00000000003764c8	fsub	d7, d4, d9
00000000003764cc	fneg	d16, d0
00000000003764d0	fmul	d5, d0, d4
00000000003764d4	fsub	d2, d1, d5
00000000003764d8	fmadd	d3, d1, d4, d0
00000000003764dc	fnmsub	d4, d1, d4, d0
00000000003764e0	fadd	d5, d1, d5
00000000003764e4	fmul	d16, d7, d16
00000000003764e8	fmadd	d16, d1, d6, d16
00000000003764ec	fmul	d0, d0, d6
00000000003764f0	fmadd	d1, d1, d7, d0
00000000003764f4	fadd	d0, d8, d16
00000000003764f8	fadd	d1, d9, d1
00000000003764fc	ldp	d6, d7, [x21]
0000000000376500	fmul	d16, d4, d7
0000000000376504	fmadd	d16, d2, d6, d16
0000000000376508	fadd	d16, d0, d16
000000000037650c	fmul	d7, d5, d7
0000000000376510	fmadd	d6, d3, d6, d7
0000000000376514	fadd	d6, d1, d6
0000000000376518	stp	d16, d6, [x21], #0x18
; ... (truncated 14 instructions)
```

### `CDSpline::SplineArrowPoints(CDXArrowHeadPosition, cs::PointTemplate3D<double>, cs::PointTemplate3D<double>, bool) const`

- **符号原名**：`__ZNK8CDSpline17SplineArrowPointsE20CDXArrowHeadPositionN2cs15PointTemplate3DIdEES3_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：254 行

```asm
0000000000373f8c	sub	sp, sp, #0xf0
0000000000373f90	stp	d13, d12, [sp, #0x80]
0000000000373f94	stp	d11, d10, [sp, #0x90]
0000000000373f98	stp	d9, d8, [sp, #0xa0]
0000000000373f9c	stp	x24, x23, [sp, #0xb0]
0000000000373fa0	stp	x22, x21, [sp, #0xc0]
0000000000373fa4	stp	x20, x19, [sp, #0xd0]
0000000000373fa8	stp	x29, x30, [sp, #0xe0]
0000000000373fac	add	x29, sp, #0xe0
0000000000373fb0	mov	x21, x3
0000000000373fb4	mov	x23, x2
0000000000373fb8	mov	x22, x1
0000000000373fbc	mov	x20, x0
0000000000373fc0	mov	x19, x8
0000000000373fc4	stp	xzr, xzr, [x8]
0000000000373fc8	str	xzr, [x8, #0x10]
0000000000373fcc	cbz	w4, 0x373fdc
0000000000373fd0	mov	x0, x20
0000000000373fd4	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000373fd8	b	0x373fe4
0000000000373fdc	mov	x0, x20
0000000000373fe0	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000373fe4	fmov	d8, d0
0000000000373fe8	mov	x0, x20
0000000000373fec	bl	__ZNK8CDObject8GetScaleEv
0000000000373ff0	fmov	d0, #8.00000000
0000000000373ff4	fmul	d1, d8, d0
0000000000373ff8	ldr	d2, [x0, #0x8]
0000000000373ffc	fmul	d0, d2, d0
0000000000374000	fcmp	d1, d0
0000000000374004	fcsel	d0, d0, d1, mi
0000000000374008	mov	x0, x23
000000000037400c	mov	x1, x21
0000000000374010	bl	__ZN2cs12FixedScale2DINS_15PointTemplate3DIdEEdEEvPT_RKS3_T0_
0000000000374014	ldr	q1, [x21]
0000000000374018	ldr	q0, [x23]
000000000037401c	str	q1, [sp, #0x10]
0000000000374020	fsub.2d	v1, v1, v0
0000000000374024	adrp	x8, 547 ; 0x597000
0000000000374028	ldr	q2, [x8, #0xaa0]
000000000037402c	fmul.2d	v1, v1, v2
0000000000374030	mov	x8, #0x3fb0000000000000
0000000000374034	dup.2d	v2, x8
0000000000374038	fmul.2d	v2, v1, v2
000000000037403c	fmov.2d	v1, #0.50000000
0000000000374040	str	q2, [sp, #0x20]
0000000000374044	fmul.2d	v2, v2, v1
0000000000374048	fsub.2d	v1, v0, v2
000000000037404c	str	q2, [sp]
0000000000374050	fadd.2d	v0, v0, v2
0000000000374054	mov.d	v1[1], v0[1]
0000000000374058	str	q1, [x23]
000000000037405c	mov	x0, x20
0000000000374060	bl	__ZNK8CDObject8GetScaleEv
0000000000374064	ldp	q2, q1, [sp]
0000000000374068	fsub.2d	v0, v1, v2
000000000037406c	str	q0, [sp, #0x30]
0000000000374070	fadd.2d	v0, v1, v2
0000000000374074	mov	d8, v0[1]
0000000000374078	ldr	q7, [sp, #0x20]
000000000037407c	mov	d0, v7[1]
0000000000374080	fneg	d1, d0
0000000000374084	fneg	d2, d7
0000000000374088	ldr	d3, [x0, #0x8]
000000000037408c	fcmp	d0, #0.0
0000000000374090	fsub	d4, d3, d0
0000000000374094	fadd	d5, d0, d3
0000000000374098	fcsel	d5, d0, d5, le
000000000037409c	fcsel	d4, d4, d1, le
00000000003740a0	fcmp	d7, #0.0
00000000003740a4	fcsel	d5, d0, d5, ne
00000000003740a8	fcsel	d4, d1, d4, ne
00000000003740ac	fsub	d6, d3, d7
00000000003740b0	fadd	d3, d7, d3
00000000003740b4	fcsel	d3, d7, d3, le
00000000003740b8	fcsel	d6, d6, d2, le
00000000003740bc	fcmp	d0, #0.0
00000000003740c0	fcsel	d12, d5, d0, ne
00000000003740c4	fcsel	d11, d7, d3, ne
00000000003740c8	fcsel	d10, d4, d1, ne
00000000003740cc	fcsel	d9, d2, d6, ne
00000000003740d0	cmp	w22, #0x4
00000000003740d4	b.ne	0x3740ec
00000000003740d8	fneg	d12, d12
00000000003740dc	fneg	d11, d11
00000000003740e0	fneg	d10, d10
00000000003740e4	fneg	d9, d9
00000000003740e8	b	0x3740f8
00000000003740ec	sub	w8, w22, #0x3
00000000003740f0	cmp	w8, #0x1
00000000003740f4	b.hi	0x374124
00000000003740f8	fmov	d0, #6.00000000
00000000003740fc	fdiv	d1, d12, d0
0000000000374100	ldp	d2, d3, [x23]
0000000000374104	fadd	d2, d2, d1
0000000000374108	fdiv	d0, d11, d0
000000000037410c	fadd	d3, d0, d3
0000000000374110	stp	d2, d3, [x23]
0000000000374114	ldp	d2, d3, [x21]
0000000000374118	fadd	d1, d1, d2
000000000037411c	fadd	d0, d0, d3
0000000000374120	stp	d1, d0, [x21]
0000000000374124	ldp	x8, x9, [x19, #0x8]
0000000000374128	cmp	x8, x9
000000000037412c	b.eq	0x37414c
0000000000374130	ldr	q0, [x23]
0000000000374134	str	q0, [x8]
0000000000374138	ldr	d0, [x23, #0x10]
000000000037413c	str	d0, [x8, #0x10]
0000000000374140	add	x8, x8, #0x18
0000000000374144	str	x8, [x19, #0x8]
0000000000374148	b	0x374158
000000000037414c	mov	x0, x19
0000000000374150	mov	x1, x23
0000000000374154	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000374158	cmp	w22, #0x2
000000000037415c	b.ne	0x3741a0
0000000000374160	ldr	q0, [sp, #0x30]
0000000000374164	fadd	d0, d0, d12
0000000000374168	fadd	d1, d8, d11
000000000037416c	stp	d0, d1, [sp, #0x48]
0000000000374170	str	xzr, [sp, #0x58]
0000000000374174	ldp	x8, x9, [x19, #0x8]
0000000000374178	cmp	x8, x9
000000000037417c	b.eq	0x374194
0000000000374180	stp	d0, d1, [x8]
0000000000374184	str	xzr, [x8, #0x10]
0000000000374188	add	x8, x8, #0x18
000000000037418c	str	x8, [x19, #0x8]
0000000000374190	b	0x3741a0
0000000000374194	add	x1, sp, #0x48
0000000000374198	mov	x0, x19
000000000037419c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000003741a0	ldp	x9, x8, [x19, #0x8]
00000000003741a4	cmp	x9, x8
00000000003741a8	b.eq	0x3741c8
00000000003741ac	ldr	q0, [x21]
00000000003741b0	str	q0, [x9]
00000000003741b4	ldr	d0, [x21, #0x10]
00000000003741b8	str	d0, [x9, #0x10]
00000000003741bc	add	x9, x9, #0x18
00000000003741c0	str	x9, [x19, #0x8]
00000000003741c4	b	0x3741d8
00000000003741c8	mov	x0, x19
00000000003741cc	mov	x1, x21
00000000003741d0	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000003741d4	ldp	x9, x8, [x19, #0x8]
00000000003741d8	ldr	q0, [sp, #0x30]
00000000003741dc	fadd	d0, d0, d10
00000000003741e0	fadd	d1, d8, d9
00000000003741e4	stp	d0, d1, [sp, #0x68]
00000000003741e8	str	xzr, [sp, #0x78]
00000000003741ec	cmp	x9, x8
00000000003741f0	b.eq	0x374208
00000000003741f4	stp	d0, d1, [x9]
00000000003741f8	str	xzr, [x9, #0x10]
00000000003741fc	add	x8, x9, #0x18
0000000000374200	str	x8, [x19, #0x8]
0000000000374204	b	0x374214
0000000000374208	add	x1, sp, #0x68
000000000037420c	mov	x0, x19
0000000000374210	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000374214	ldr	d0, [x20, #0x118]
0000000000374218	fcmp	d0, #0.0
000000000037421c	b.eq	0x374314
0000000000374220	mov	x0, x20
0000000000374224	bl	__ZNK8CDObject8GetScaleEv
0000000000374228	mov	x1, x0
000000000037422c	add	x0, sp, #0x48
0000000000374230	bl	__ZN6CwPolyC1EPK8DocScale
0000000000374234	ldp	x1, x8, [x19]
0000000000374238	sub	x8, x8, x1
000000000037423c	asr	x8, x8, #3
0000000000374240	mov	x21, #-0x5555555555555556
0000000000374244	movk	x21, #0xaaab
0000000000374248	mul	x8, x8, x21
000000000037424c	cmp	x8, #0x2
0000000000374250	b.lo	0x374288
0000000000374254	mov	w22, #0x1
0000000000374258	mov	w23, #0x18
000000000037425c	add	x1, x1, x23
0000000000374260	add	x0, sp, #0x48
0000000000374264	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000374268	add	x22, x22, #0x1
000000000037426c	ldp	x1, x8, [x19]
0000000000374270	sub	x8, x8, x1
0000000000374274	asr	x8, x8, #3
0000000000374278	mul	x8, x8, x21
000000000037427c	add	x23, x23, #0x18
0000000000374280	cmp	x8, x22
0000000000374284	b.hi	0x37425c
0000000000374288	add	x0, sp, #0x48
000000000037428c	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000374290	mov	x0, x20
0000000000374294	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000374298	fadd	d0, d0, d0
000000000037429c	add	x0, sp, #0x48
00000000003742a0	fmov	d1, d0
00000000003742a4	bl	__ZN6CwPoly7InflateEdd
00000000003742a8	ldp	x0, x8, [sp, #0x48]
00000000003742ac	sub	x8, x8, x0
00000000003742b0	asr	x8, x8, #3
00000000003742b4	mov	x9, #-0x5555555555555556
00000000003742b8	movk	x9, #0xaaab
00000000003742bc	mov	x10, #-0x1
00000000003742c0	madd	x9, x8, x9, x10
00000000003742c4	ldr	x8, [x19]
00000000003742c8	cbz	x9, 0x3742f4
00000000003742cc	add	x10, x0, #0x10
00000000003742d0	add	x11, x8, #0x28
00000000003742d4	mov	x12, x9
00000000003742d8	ldur	q0, [x10, #-0x10]
00000000003742dc	stur	q0, [x11, #-0x10]
00000000003742e0	ldr	d0, [x10], #0x18
00000000003742e4	str	d0, [x11], #0x18
00000000003742e8	subs	x12, x12, #0x1
00000000003742ec	b.ne	0x3742d8
00000000003742f0	and	x9, x9, #0xffffffff
00000000003742f4	mov	w10, #0x18
00000000003742f8	madd	x9, x9, x10, x0
00000000003742fc	ldr	q0, [x9]
0000000000374300	str	q0, [x8]
0000000000374304	ldr	d0, [x9, #0x10]
0000000000374308	str	d0, [x8, #0x10]
000000000037430c	str	x0, [sp, #0x50]
0000000000374310	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000374314	ldp	x29, x30, [sp, #0xe0]
0000000000374318	ldp	x20, x19, [sp, #0xd0]
000000000037431c	ldp	x22, x21, [sp, #0xc0]
0000000000374320	ldp	x24, x23, [sp, #0xb0]
0000000000374324	ldp	d9, d8, [sp, #0xa0]
0000000000374328	ldp	d11, d10, [sp, #0x90]
000000000037432c	ldp	d13, d12, [sp, #0x80]
0000000000374330	add	sp, sp, #0xf0
0000000000374334	ret
0000000000374338	b	0x374350
000000000037433c	b	0x374350
0000000000374340	b	0x374350
0000000000374344	b	0x374350
0000000000374348	b	0x374350
000000000037434c	b	0x374358
0000000000374350	mov	x20, x0
0000000000374354	b	0x37436c
0000000000374358	mov	x20, x0
000000000037435c	ldr	x0, [sp, #0x48]
0000000000374360	cbz	x0, 0x37436c
0000000000374364	str	x0, [sp, #0x50]
0000000000374368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037436c	ldr	x0, [x19]
0000000000374370	cbz	x0, 0x37437c
; ... (truncated 4 instructions)
```

### `CDSpline::SplineArrow(CwPortBase&) const`

- **符号原名**：`__ZNK8CDSpline11SplineArrowER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：252 行

```asm
000000000037471c	sub	sp, sp, #0x120
0000000000374720	stp	x28, x27, [sp, #0xd0]
0000000000374724	stp	x24, x23, [sp, #0xe0]
0000000000374728	stp	x22, x21, [sp, #0xf0]
000000000037472c	stp	x20, x19, [sp, #0x100]
0000000000374730	stp	x29, x30, [sp, #0x110]
0000000000374734	add	x29, sp, #0x110
0000000000374738	mov	x19, x1
000000000037473c	mov	x20, x0
0000000000374740	bl	__ZNK8CDObject8GetScaleEv
0000000000374744	mov	x1, x0
0000000000374748	sub	x0, x29, #0x78
000000000037474c	bl	__ZN6CwPolyC1EPK8DocScale
0000000000374750	mov	x0, x20
0000000000374754	bl	__ZNK8CDObject8GetScaleEv
0000000000374758	mov	x1, x0
000000000037475c	add	x0, sp, #0x78
0000000000374760	bl	__ZN6CwPolyC1EPK8DocScale
0000000000374764	ldp	x8, x9, [x20, #0x148]
0000000000374768	cmp	x8, x9
000000000037476c	b.eq	0x374a60
0000000000374770	ldrb	w21, [x20, #0x128]
0000000000374774	ldr	w1, [x20, #0xf4]
0000000000374778	sub	w10, w1, #0x2
000000000037477c	cmp	w10, #0x2
0000000000374780	b.hi	0x37478c
0000000000374784	ldrb	w11, [x20, #0x12c]
0000000000374788	cbz	w11, 0x3747ac
000000000037478c	ldr	w11, [x20, #0xf8]
0000000000374790	sub	w11, w11, #0x2
0000000000374794	cmp	w11, #0x2
0000000000374798	b.hi	0x374a60
000000000037479c	ldrb	w11, [x20, #0x12c]
00000000003747a0	cbnz	w11, 0x374a60
00000000003747a4	cmp	w10, #0x2
00000000003747a8	b.hi	0x3748bc
00000000003747ac	ldp	d4, d5, [x8]
00000000003747b0	ldp	d3, d0, [x8, #0x10]
00000000003747b4	ldp	d1, d2, [x8, #0x20]
00000000003747b8	fcmp	d4, d0
00000000003747bc	fccmp	d5, d1, #0x0, eq
00000000003747c0	fccmp	d3, d2, #0x0, eq
00000000003747c4	b.ne	0x374814
00000000003747c8	ldp	d4, d5, [x8, #0x30]
00000000003747cc	ldr	d3, [x8, #0x40]
00000000003747d0	fcmp	d4, d0
00000000003747d4	fccmp	d5, d1, #0x0, eq
00000000003747d8	fccmp	d3, d2, #0x0, eq
00000000003747dc	b.ne	0x374804
00000000003747e0	sub	x9, x9, x8
00000000003747e4	lsr	x9, x9, #3
00000000003747e8	mov	w10, #0xaaab
00000000003747ec	movk	w10, #0xaaaa, lsl #16
00000000003747f0	mul	w9, w9, w10
00000000003747f4	cmp	w9, #0x4
00000000003747f8	b.lt	0x374804
00000000003747fc	ldp	d4, d5, [x8, #0x48]
0000000000374800	ldr	d3, [x8, #0x58]
0000000000374804	fsub	d4, d0, d4
0000000000374808	fsub	d5, d1, d5
000000000037480c	fadd	d4, d0, d4
0000000000374810	fadd	d5, d1, d5
0000000000374814	cmp	w21, #0x0
0000000000374818	cset	w4, ne
000000000037481c	stp	d4, d5, [sp, #0x48]
0000000000374820	str	d3, [sp, #0x58]
0000000000374824	stp	d0, d1, [sp, #0x30]
0000000000374828	str	d2, [sp, #0x40]
000000000037482c	add	x8, sp, #0x60
0000000000374830	add	x2, sp, #0x48
0000000000374834	add	x3, sp, #0x30
0000000000374838	mov	x0, x20
000000000037483c	bl	__ZNK8CDSpline17SplineArrowPointsE20CDXArrowHeadPositionN2cs15PointTemplate3DIdEES3_b
0000000000374840	ldp	x8, x9, [sp, #0x60]
0000000000374844	sub	x9, x9, x8
0000000000374848	asr	x9, x9, #3
000000000037484c	mov	x22, #-0x5555555555555556
0000000000374850	movk	x22, #0xaaab
0000000000374854	mul	x9, x9, x22
0000000000374858	cmp	x9, #0x2
000000000037485c	b.lo	0x374894
0000000000374860	mov	w23, #0x1
0000000000374864	mov	w24, #0x18
0000000000374868	add	x1, x8, x24
000000000037486c	sub	x0, x29, #0x78
0000000000374870	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000374874	add	x23, x23, #0x1
0000000000374878	ldp	x8, x9, [sp, #0x60]
000000000037487c	sub	x9, x9, x8
0000000000374880	asr	x9, x9, #3
0000000000374884	mul	x9, x9, x22
0000000000374888	add	x24, x24, #0x18
000000000037488c	cmp	x9, x23
0000000000374890	b.hi	0x374868
0000000000374894	ldp	d0, d1, [x8]
0000000000374898	stp	d0, d1, [x29, #-0x58]
000000000037489c	stur	xzr, [x29, #-0x48]
00000000003748a0	sub	x0, x29, #0x78
00000000003748a4	sub	x1, x29, #0x58
00000000003748a8	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
00000000003748ac	ldr	x0, [sp, #0x60]
00000000003748b0	cbz	x0, 0x3748bc
00000000003748b4	str	x0, [sp, #0x68]
00000000003748b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003748bc	ldr	w1, [x20, #0xf8]
00000000003748c0	sub	w8, w1, #0x2
00000000003748c4	cmp	w8, #0x2
00000000003748c8	b.hi	0x374a48
00000000003748cc	ldrb	w8, [x20, #0x12c]
00000000003748d0	cbnz	w8, 0x374a48
00000000003748d4	ldp	x8, x9, [x20, #0x148]
00000000003748d8	sub	x9, x9, x8
00000000003748dc	asr	x9, x9, #3
00000000003748e0	mov	x10, #-0x5555555555555556
00000000003748e4	movk	x10, #0xaaab
00000000003748e8	mul	x9, x9, x10
00000000003748ec	mov	x10, #-0x100000000
00000000003748f0	add	x10, x10, x9, lsl #32
00000000003748f4	asr	x10, x10, #32
00000000003748f8	mov	w11, #0x18
00000000003748fc	smaddl	x10, w10, w11, x8
0000000000374900	ldp	d4, d5, [x10]
0000000000374904	ldr	d3, [x10, #0x10]
0000000000374908	mov	x10, #-0x200000000
000000000037490c	add	x10, x10, x9, lsl #32
0000000000374910	asr	x10, x10, #32
0000000000374914	smaddl	x10, w10, w11, x8
0000000000374918	ldp	d0, d1, [x10]
000000000037491c	ldr	d2, [x10, #0x10]
0000000000374920	fcmp	d4, d0
0000000000374924	fccmp	d5, d1, #0x0, eq
0000000000374928	fccmp	d3, d2, #0x0, eq
000000000037492c	b.ne	0x3749b0
0000000000374930	lsl	x10, x9, #32
0000000000374934	mov	x11, #0xfffd00000000
0000000000374938	movk	x11, #0xffff, lsl #48
000000000037493c	add	x10, x10, x11
0000000000374940	asr	x11, x10, #32
0000000000374944	mov	w10, #0x18
0000000000374948	smaddl	x11, w11, w10, x8
000000000037494c	ldp	d4, d5, [x11]
0000000000374950	ldr	d3, [x11, #0x10]
0000000000374954	fcmp	d4, d0
0000000000374958	fccmp	d5, d1, #0x0, eq
000000000037495c	fccmp	d3, d2, #0x0, eq
0000000000374960	ccmp	w9, #0x4, #0x8, eq
0000000000374964	b.lt	0x374978
0000000000374968	sub	w11, w9, #0x4
000000000037496c	umaddl	x10, w11, w10, x8
0000000000374970	ldp	d4, d5, [x10]
0000000000374974	ldr	d3, [x10, #0x10]
0000000000374978	fcmp	d4, d0
000000000037497c	fccmp	d5, d1, #0x0, eq
0000000000374980	fccmp	d3, d2, #0x0, eq
0000000000374984	ccmp	w9, #0x5, #0x8, eq
0000000000374988	b.lt	0x3749a0
000000000037498c	sub	w9, w9, #0x5
0000000000374990	mov	w10, #0x18
0000000000374994	umaddl	x8, w9, w10, x8
0000000000374998	ldp	d4, d5, [x8]
000000000037499c	ldr	d3, [x8, #0x10]
00000000003749a0	fsub	d4, d0, d4
00000000003749a4	fsub	d5, d1, d5
00000000003749a8	fadd	d4, d0, d4
00000000003749ac	fadd	d5, d1, d5
00000000003749b0	cmp	w21, #0x0
00000000003749b4	cset	w4, ne
00000000003749b8	stp	d4, d5, [sp, #0x18]
00000000003749bc	str	d3, [sp, #0x28]
00000000003749c0	stp	d0, d1, [sp]
00000000003749c4	str	d2, [sp, #0x10]
00000000003749c8	sub	x8, x29, #0x58
00000000003749cc	add	x2, sp, #0x18
00000000003749d0	mov	x3, sp
00000000003749d4	mov	x0, x20
00000000003749d8	bl	__ZNK8CDSpline17SplineArrowPointsE20CDXArrowHeadPositionN2cs15PointTemplate3DIdEES3_b
00000000003749dc	ldp	x1, x8, [x29, #-0x58]
00000000003749e0	sub	x8, x8, x1
00000000003749e4	asr	x8, x8, #3
00000000003749e8	mov	x20, #-0x5555555555555556
00000000003749ec	movk	x20, #0xaaab
00000000003749f0	mul	x8, x8, x20
00000000003749f4	cmp	x8, #0x2
00000000003749f8	b.lo	0x374a30
00000000003749fc	mov	w21, #0x1
0000000000374a00	mov	w22, #0x18
0000000000374a04	add	x1, x1, x22
0000000000374a08	add	x0, sp, #0x78
0000000000374a0c	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000374a10	add	x21, x21, #0x1
0000000000374a14	ldp	x1, x8, [x29, #-0x58]
0000000000374a18	sub	x8, x8, x1
0000000000374a1c	asr	x8, x8, #3
0000000000374a20	mul	x8, x8, x20
0000000000374a24	add	x22, x22, #0x18
0000000000374a28	cmp	x8, x21
0000000000374a2c	b.hi	0x374a04
0000000000374a30	add	x0, sp, #0x78
0000000000374a34	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
0000000000374a38	ldur	x0, [x29, #-0x58]
0000000000374a3c	cbz	x0, 0x374a48
0000000000374a40	stur	x0, [x29, #-0x50]
0000000000374a44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000374a48	sub	x1, x29, #0x78
0000000000374a4c	mov	x0, x19
0000000000374a50	bl	__ZN10CwPortBase9PaintPolyERK6CwPoly
0000000000374a54	add	x1, sp, #0x78
0000000000374a58	mov	x0, x19
0000000000374a5c	bl	__ZN10CwPortBase9PaintPolyERK6CwPoly
0000000000374a60	ldr	x0, [sp, #0x78]
0000000000374a64	cbz	x0, 0x374a70
0000000000374a68	str	x0, [sp, #0x80]
0000000000374a6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000374a70	ldur	x0, [x29, #-0x78]
0000000000374a74	cbz	x0, 0x374a80
0000000000374a78	stur	x0, [x29, #-0x70]
0000000000374a7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000374a80	ldp	x29, x30, [sp, #0x110]
0000000000374a84	ldp	x20, x19, [sp, #0x100]
0000000000374a88	ldp	x22, x21, [sp, #0xf0]
0000000000374a8c	ldp	x24, x23, [sp, #0xe0]
0000000000374a90	ldp	x28, x27, [sp, #0xd0]
0000000000374a94	add	sp, sp, #0x120
0000000000374a98	ret
0000000000374a9c	b	0x374ab4
0000000000374aa0	b	0x374aac
0000000000374aa4	b	0x374ad0
0000000000374aa8	b	0x374aac
0000000000374aac	mov	x19, x0
0000000000374ab0	b	0x374ae4
0000000000374ab4	mov	x19, x0
0000000000374ab8	ldur	x0, [x29, #-0x58]
0000000000374abc	cbz	x0, 0x374ae4
0000000000374ac0	stur	x0, [x29, #-0x50]
0000000000374ac4	b	0x374ae0
0000000000374ac8	mov	x19, x0
0000000000374acc	b	0x374af4
0000000000374ad0	mov	x19, x0
0000000000374ad4	ldr	x0, [sp, #0x60]
0000000000374ad8	cbz	x0, 0x374ae4
0000000000374adc	str	x0, [sp, #0x68]
0000000000374ae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000374ae4	ldr	x0, [sp, #0x78]
0000000000374ae8	cbz	x0, 0x374af4
0000000000374aec	str	x0, [sp, #0x80]
0000000000374af0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000374af4	ldur	x0, [x29, #-0x78]
0000000000374af8	cbz	x0, 0x374b04
0000000000374afc	stur	x0, [x29, #-0x70]
0000000000374b00	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 2 instructions)
```

### `CDSpline::ComputeArc3D(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN8CDSpline12ComputeArc3DERKN2cs15PointTemplate3DIdEES4_S4_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：240 行

```asm
0000000000376554	stp	d15, d14, [sp, #-0x80]!
0000000000376558	stp	d13, d12, [sp, #0x10]
000000000037655c	stp	d11, d10, [sp, #0x20]
0000000000376560	stp	d9, d8, [sp, #0x30]
0000000000376564	stp	x24, x23, [sp, #0x40]
0000000000376568	stp	x22, x21, [sp, #0x50]
000000000037656c	stp	x20, x19, [sp, #0x60]
0000000000376570	stp	x29, x30, [sp, #0x70]
0000000000376574	add	x29, sp, #0x70
0000000000376578	sub	sp, sp, #0x180
000000000037657c	mov	x22, x4
0000000000376580	mov	x20, x2
0000000000376584	mov	x21, x1
0000000000376588	mov	x19, x0
000000000037658c	add	x23, sp, #0xc8
0000000000376590	ldp	d0, d1, [x2]
0000000000376594	ldp	d2, d3, [x1]
0000000000376598	fsub	d8, d0, d2
000000000037659c	fsub	d9, d1, d3
00000000003765a0	ldr	d0, [x2, #0x10]
00000000003765a4	ldr	d1, [x1, #0x10]
00000000003765a8	fsub	d10, d0, d1
00000000003765ac	stp	d8, d9, [x29, #-0x88]
00000000003765b0	stur	d10, [x29, #-0x78]
00000000003765b4	ldp	d0, d4, [x3]
00000000003765b8	fsub	d12, d0, d2
00000000003765bc	fsub	d11, d4, d3
00000000003765c0	ldr	d0, [x3, #0x10]
00000000003765c4	fsub	d13, d0, d1
00000000003765c8	stp	d12, d11, [x29, #-0xa0]
00000000003765cc	stur	d13, [x29, #-0x90]
00000000003765d0	fneg	d0, d10
00000000003765d4	fmul	d0, d11, d0
00000000003765d8	str	d0, [sp, #0x8]
00000000003765dc	fneg	d0, d8
00000000003765e0	fmul	d15, d13, d0
00000000003765e4	fneg	d0, d9
00000000003765e8	fmul	d14, d12, d0
00000000003765ec	sub	x0, x29, #0x88
00000000003765f0	sub	x1, x29, #0xa0
00000000003765f4	bl	__ZN2cs10GetAngle3DIdEEdRKNS_15PointTemplate3DIT_EES5_
00000000003765f8	mov	x8, #0x0
00000000003765fc	adrp	x9, 530 ; 0x588000
0000000000376600	ldr	d1, [x9, #0x538]
0000000000376604	fsub	d1, d1, d0
0000000000376608	adrp	x9, 774 ; 0x67c000
000000000037660c	add	x9, x9, #0x728
0000000000376610	add	x9, x9, #0x10
0000000000376614	str	x9, [sp, #0xc8]
0000000000376618	add	x9, sp, #0xc8
000000000037661c	mov	x10, #0x3ff0000000000000
0000000000376620	cmp	x8, #0x2
0000000000376624	b.hi	0x37664c
0000000000376628	mov	w11, #0x28
000000000037662c	mov	w12, #0x2
0000000000376630	str	xzr, [x9, x11]
0000000000376634	str	xzr, [x9, x12, lsl #3]
0000000000376638	add	x12, x12, #0x1
000000000037663c	add	x13, x8, x12
0000000000376640	add	x11, x11, #0x20
0000000000376644	cmp	x13, #0x5
0000000000376648	b.ne	0x376630
000000000037664c	add	x11, x23, x8, lsl #5
0000000000376650	add	x11, x11, x8, lsl #3
0000000000376654	add	x12, x8, #0x1
0000000000376658	str	x10, [x11, #0x8]
000000000037665c	add	x9, x9, #0x28
0000000000376660	mov	x8, x12
0000000000376664	cmp	x12, #0x4
0000000000376668	b.ne	0x376620
000000000037666c	ldr	d2, [sp, #0x8]
0000000000376670	fmadd	d13, d9, d13, d2
0000000000376674	fmadd	d9, d10, d12, d15
0000000000376678	fmadd	d8, d8, d11, d14
000000000037667c	cmp	w22, #0x0
0000000000376680	fcsel	d10, d1, d0, ne
0000000000376684	ldr	d0, [x21, #0x10]
0000000000376688	ldr	q1, [x21]
000000000037668c	ldur	q2, [x23, #0x68]
0000000000376690	fsub.2d	v1, v2, v1
0000000000376694	stur	q1, [x23, #0x68]
0000000000376698	ldr	d1, [sp, #0x140]
000000000037669c	fsub	d0, d1, d0
00000000003766a0	str	d0, [sp, #0x140]
00000000003766a4	fmul	d0, d9, d9
00000000003766a8	fmadd	d0, d13, d13, d0
00000000003766ac	fmadd	d0, d8, d8, d0
00000000003766b0	fsqrt	d0, d0
00000000003766b4	adrp	x8, 530 ; 0x588000
00000000003766b8	ldr	d1, [x8, #0x3a0]
00000000003766bc	fcmp	d0, d1
00000000003766c0	b.mi	0x376748
00000000003766c4	fcmp	d0, #0.0
00000000003766c8	b.eq	0x376748
00000000003766cc	fmov	d0, d9
00000000003766d0	fmov	d1, d8
00000000003766d4	bl	0x575b54 ; symbol stub for: _atan2
00000000003766d8	add	x0, sp, #0xc8
00000000003766dc	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
00000000003766e0	ldp	d0, d1, [x21]
00000000003766e4	fadd	d0, d13, d0
00000000003766e8	fadd	d1, d9, d1
00000000003766ec	ldr	d2, [x21, #0x10]
00000000003766f0	fadd	d2, d8, d2
00000000003766f4	ldr	d3, [sp, #0xf0]
00000000003766f8	ldr	d4, [sp, #0x100]
00000000003766fc	fmul	d3, d1, d3
0000000000376700	ldr	d5, [sp, #0xd0]
0000000000376704	ldr	d6, [sp, #0xe0]
0000000000376708	fmadd	d3, d0, d5, d3
000000000037670c	ldr	d5, [sp, #0x110]
0000000000376710	ldr	d7, [sp, #0x120]
0000000000376714	fmadd	d3, d2, d5, d3
0000000000376718	fmul	d1, d1, d4
000000000037671c	fmadd	d1, d0, d6, d1
0000000000376720	ldr	d0, [sp, #0x130]
0000000000376724	ldr	d4, [sp, #0x140]
0000000000376728	fadd	d0, d0, d3
000000000037672c	fmadd	d1, d2, d7, d1
0000000000376730	fadd	d1, d4, d1
0000000000376734	bl	0x575b54 ; symbol stub for: _atan2
0000000000376738	fneg	d0, d0
000000000037673c	add	x0, sp, #0xc8
0000000000376740	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByYEd
0000000000376744	b	0x376760
0000000000376748	ldur	d0, [x29, #-0x78]
000000000037674c	ldur	d1, [x29, #-0x88]
0000000000376750	bl	0x575b54 ; symbol stub for: _atan2
0000000000376754	fneg	d0, d0
0000000000376758	add	x0, sp, #0xc8
000000000037675c	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByZEd
0000000000376760	ldp	d0, d1, [x21]
0000000000376764	ldr	d2, [sp, #0xf0]
0000000000376768	ldp	d6, d3, [sp, #0xd8]
000000000037676c	fmul	d4, d1, d2
0000000000376770	ldr	d5, [sp, #0xd0]
0000000000376774	fmadd	d4, d0, d5, d4
0000000000376778	ldr	d7, [x21, #0x10]
000000000037677c	ldp	d16, d17, [sp, #0x110]
0000000000376780	fmadd	d4, d7, d16, d4
0000000000376784	ldp	d18, d22, [sp, #0x130]
0000000000376788	ldr	d19, [sp, #0x120]
000000000037678c	fadd	d8, d4, d18
0000000000376790	ldp	d4, d20, [sp, #0xf8]
0000000000376794	fmul	d21, d1, d4
0000000000376798	fmadd	d21, d0, d6, d21
000000000037679c	fmadd	d21, d7, d17, d21
00000000003767a0	ldr	d23, [sp, #0x140]
00000000003767a4	fadd	d9, d22, d21
00000000003767a8	stp	d8, d9, [sp, #0xb0]
00000000003767ac	fmul	d1, d1, d20
00000000003767b0	fmadd	d0, d0, d3, d1
00000000003767b4	fmadd	d0, d7, d19, d0
00000000003767b8	fadd	d11, d23, d0
00000000003767bc	str	d11, [sp, #0xc0]
00000000003767c0	ldp	d0, d1, [x20]
00000000003767c4	fmul	d2, d2, d1
00000000003767c8	fmadd	d2, d0, d5, d2
00000000003767cc	ldr	d5, [x20, #0x10]
00000000003767d0	fmadd	d2, d5, d16, d2
00000000003767d4	fadd	d12, d18, d2
00000000003767d8	fmul	d2, d4, d1
00000000003767dc	fmadd	d2, d0, d6, d2
00000000003767e0	fmadd	d2, d5, d17, d2
00000000003767e4	fadd	d13, d22, d2
00000000003767e8	fmul	d1, d20, d1
00000000003767ec	fmadd	d0, d0, d3, d1
00000000003767f0	fmadd	d0, d5, d19, d0
00000000003767f4	fadd	d14, d23, d0
00000000003767f8	fsub	d0, d13, d9
00000000003767fc	fsub	d1, d12, d8
0000000000376800	bl	0x575b54 ; symbol stub for: _atan2
0000000000376804	adrp	x8, 530 ; 0x588000
0000000000376808	ldr	d1, [x8, #0x580]
000000000037680c	fmul	d0, d0, d1
0000000000376810	adrp	x8, 532 ; 0x58a000
0000000000376814	ldr	d1, [x8, #0xa90]
0000000000376818	fdiv	d0, d0, d1
000000000037681c	adrp	x8, 530 ; 0x588000
0000000000376820	ldr	d2, [x8, #0x588]
0000000000376824	fadd	d0, d0, d2
0000000000376828	adrp	x8, 542 ; 0x594000
000000000037682c	ldr	d2, [x8, #0x930]
0000000000376830	fmul	d2, d10, d2
0000000000376834	fdiv	d1, d2, d1
0000000000376838	fneg	d2, d1
000000000037683c	fcmp	d1, #0.0
0000000000376840	fcsel	d1, d2, d1, mi
0000000000376844	fmul	d2, d13, d13
0000000000376848	fmadd	d2, d12, d12, d2
000000000037684c	fmadd	d2, d14, d14, d2
0000000000376850	fsqrt	d2, d2
0000000000376854	fadd	d2, d8, d2
0000000000376858	movi	d3, #0000000000000000
000000000037685c	fadd	d4, d9, d3
0000000000376860	fadd	d3, d11, d3
0000000000376864	stp	d2, d4, [sp, #0x98]
0000000000376868	str	d3, [sp, #0xa8]
000000000037686c	add	x1, sp, #0xb0
0000000000376870	add	x2, sp, #0x98
0000000000376874	mov	x0, x19
0000000000376878	bl	__ZN8CDSpline10ComputeArcERKN2cs15PointTemplate3DIdEES4_dd
000000000037687c	add	x8, sp, #0x10
0000000000376880	add	x0, sp, #0xc8
0000000000376884	bl	__ZNK2cs16MatrixTemplate3DIdE16GetInverseMatrixEv
0000000000376888	ldp	x8, x9, [x19, #0x148]
000000000037688c	cmp	x8, x9
0000000000376890	b.eq	0x3768ec
0000000000376894	ldr	d0, [sp, #0x18]
0000000000376898	ldp	d1, d2, [x8]
000000000037689c	ldr	d3, [sp, #0x38]
00000000003768a0	fmul	d3, d2, d3
00000000003768a4	fmadd	d0, d1, d0, d3
00000000003768a8	ldr	d3, [x8, #0x10]
00000000003768ac	ldr	d4, [sp, #0x58]
00000000003768b0	fmadd	d0, d3, d4, d0
00000000003768b4	ldr	d4, [sp, #0x78]
00000000003768b8	fadd	d0, d0, d4
00000000003768bc	ldr	q4, [sp, #0x20]
00000000003768c0	ldr	q5, [sp, #0x40]
00000000003768c4	fmul.2d	v2, v5, v2[0]
00000000003768c8	fmla.2d	v2, v4, v1[0]
00000000003768cc	ldr	q1, [sp, #0x60]
00000000003768d0	fmla.2d	v2, v1, v3[0]
00000000003768d4	ldr	q1, [sp, #0x80]
00000000003768d8	fadd.2d	v1, v1, v2
00000000003768dc	str	d0, [x8]
00000000003768e0	stur	q1, [x8, #0x8]
00000000003768e4	add	x8, x8, #0x18
00000000003768e8	b	0x37688c
00000000003768ec	add	sp, sp, #0x180
00000000003768f0	ldp	x29, x30, [sp, #0x70]
00000000003768f4	ldp	x20, x19, [sp, #0x60]
00000000003768f8	ldp	x22, x21, [sp, #0x50]
00000000003768fc	ldp	x24, x23, [sp, #0x40]
0000000000376900	ldp	d9, d8, [sp, #0x30]
0000000000376904	ldp	d11, d10, [sp, #0x20]
0000000000376908	ldp	d13, d12, [sp, #0x10]
000000000037690c	ldp	d15, d14, [sp], #0x80
0000000000376910	ret
```

### `CDSpline::Transform(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN8CDSpline9TransformERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：192 行

```asm
000000000037223c	sub	sp, sp, #0x70
0000000000372240	stp	x24, x23, [sp, #0x30]
0000000000372244	stp	x22, x21, [sp, #0x40]
0000000000372248	stp	x20, x19, [sp, #0x50]
000000000037224c	stp	x29, x30, [sp, #0x60]
0000000000372250	add	x29, sp, #0x60
0000000000372254	mov	x20, x1
0000000000372258	mov	x19, x0
000000000037225c	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate3DIdEE
0000000000372260	add	x8, sp, #0x18
0000000000372264	add	x22, x8, #0x8
0000000000372268	stp	xzr, xzr, [sp, #0x20]
000000000037226c	str	x22, [sp, #0x18]
0000000000372270	ldr	x8, [x19, #0x70]
0000000000372274	add	x0, x8, #0x2b8
0000000000372278	mov	x1, x19
000000000037227c	bl	__ZNK13CdLassoedOnly8ContainsEPK8CDObject
0000000000372280	cbz	w0, 0x3722dc
0000000000372284	ldr	x8, [x19, #0x70]
0000000000372288	add	x0, x8, #0x2b8
000000000037228c	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
0000000000372290	cmp	w0, #0x1
0000000000372294	b.ne	0x3722dc
0000000000372298	ldr	x8, [x19, #0x70]
000000000037229c	add	x1, x8, #0x518
00000000003722a0	mov	x21, sp
00000000003722a4	mov	x8, sp
00000000003722a8	mov	x0, x19
00000000003722ac	mov	w2, #0x1
00000000003722b0	mov	x3, #0x0
00000000003722b4	bl	__ZNK8CDSpline17FindAromaticBondsERK11CdSelectionbPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE
00000000003722b8	ldr	x1, [sp]
00000000003722bc	add	x2, x21, #0x8
00000000003722c0	add	x0, sp, #0x18
00000000003722c4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000003722c8	ldr	x1, [sp, #0x8]
00000000003722cc	mov	x0, sp
00000000003722d0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003722d4	mov	w23, #0x1
00000000003722d8	b	0x3722e0
00000000003722dc	mov	w23, #0x0
00000000003722e0	ldr	x8, [x19]
00000000003722e4	ldr	x8, [x8, #0x2f8]
00000000003722e8	mov	x0, x19
00000000003722ec	mov	x1, x20
00000000003722f0	blr	x8
00000000003722f4	mov	x0, x19
00000000003722f8	bl	__ZN8CDSpline17SaveSplineForUndoEv
00000000003722fc	ldp	x21, x8, [x19, #0x148]
0000000000372300	cmp	x21, x8
0000000000372304	b.eq	0x372334
0000000000372308	mov	x8, sp
000000000037230c	mov	x0, x20
0000000000372310	mov	x1, x21
0000000000372314	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000372318	ldr	q0, [sp]
000000000037231c	str	q0, [x21]
0000000000372320	ldr	d0, [sp, #0x10]
0000000000372324	str	d0, [x21, #0x10]
0000000000372328	ldr	x8, [x19, #0x150]
000000000037232c	add	x21, x21, #0x18
0000000000372330	b	0x372300
0000000000372334	ldr	x8, [x19]
0000000000372338	ldr	x8, [x8, #0xb0]
000000000037233c	mov	x0, x19
0000000000372340	blr	x8
0000000000372344	cbz	w23, 0x3724c4
0000000000372348	ldr	x8, [x19, #0x70]
000000000037234c	add	x1, x8, #0x518
0000000000372350	mov	x8, sp
0000000000372354	mov	x0, x19
0000000000372358	mov	w2, #0x1
000000000037235c	mov	x3, #0x0
0000000000372360	bl	__ZNK8CDSpline17FindAromaticBondsERK11CdSelectionbPNSt3__13mapIP6CDBondP8CDObjectNS3_4lessIS6_EENS3_9allocatorINS3_4pairIKS6_S8_EEEEEE
0000000000372364	ldr	x8, [sp, #0x28]
0000000000372368	ldr	x9, [sp, #0x10]
000000000037236c	cmp	x8, x9
0000000000372370	b.ne	0x372384
0000000000372374	add	x0, sp, #0x18
0000000000372378	mov	x1, sp
000000000037237c	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE8ContainsERKS3_
0000000000372380	tbnz	w0, #0x0, 0x372494
0000000000372384	ldr	x20, [sp, #0x18]
0000000000372388	cmp	x20, x22
000000000037238c	b.eq	0x372408
0000000000372390	ldr	x0, [x20, #0x20]
0000000000372394	ldr	x8, [x0]
0000000000372398	ldr	x8, [x8, #0x348]
000000000037239c	blr	x8
00000000003723a0	ldr	x8, [x20, #0x20]
00000000003723a4	ldr	x0, [x8, #0xf0]
00000000003723a8	mov	x1, #0x0
00000000003723ac	mov	w2, #0x0
00000000003723b0	mov	x3, #0x0
00000000003723b4	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000003723b8	ldr	x8, [x20, #0x20]
00000000003723bc	ldr	x0, [x8, #0xf8]
00000000003723c0	mov	x1, #0x0
00000000003723c4	mov	w2, #0x0
00000000003723c8	mov	x3, #0x0
00000000003723cc	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
00000000003723d0	ldr	x9, [x20, #0x8]
00000000003723d4	cbz	x9, 0x3723e8
00000000003723d8	mov	x8, x9
00000000003723dc	ldr	x9, [x9]
00000000003723e0	cbnz	x9, 0x3723d8
00000000003723e4	b	0x3723fc
00000000003723e8	ldr	x8, [x20, #0x10]
00000000003723ec	ldr	x9, [x8]
00000000003723f0	cmp	x9, x20
00000000003723f4	mov	x20, x8
00000000003723f8	b.ne	0x3723e8
00000000003723fc	mov	x20, x8
0000000000372400	cmp	x8, x22
0000000000372404	b.ne	0x372390
0000000000372408	ldr	x21, [sp]
000000000037240c	mov	x8, sp
0000000000372410	add	x20, x8, #0x8
0000000000372414	cmp	x21, x20
0000000000372418	b.eq	0x372494
000000000037241c	ldr	x0, [x21, #0x20]
0000000000372420	ldr	x8, [x0]
0000000000372424	ldr	x8, [x8, #0x348]
0000000000372428	blr	x8
000000000037242c	ldr	x8, [x21, #0x20]
0000000000372430	ldr	x0, [x8, #0xf0]
0000000000372434	mov	x1, #0x0
0000000000372438	mov	w2, #0x0
000000000037243c	mov	x3, #0x0
0000000000372440	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
0000000000372444	ldr	x8, [x21, #0x20]
0000000000372448	ldr	x0, [x8, #0xf8]
000000000037244c	mov	x1, #0x0
0000000000372450	mov	w2, #0x0
0000000000372454	mov	x3, #0x0
0000000000372458	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
000000000037245c	ldr	x9, [x21, #0x8]
0000000000372460	cbz	x9, 0x372474
0000000000372464	mov	x8, x9
0000000000372468	ldr	x9, [x9]
000000000037246c	cbnz	x9, 0x372464
0000000000372470	b	0x372488
0000000000372474	ldr	x8, [x21, #0x10]
0000000000372478	ldr	x9, [x8]
000000000037247c	cmp	x9, x21
0000000000372480	mov	x21, x8
0000000000372484	b.ne	0x372474
0000000000372488	mov	x21, x8
000000000037248c	cmp	x8, x20
0000000000372490	b.ne	0x37241c
0000000000372494	ldr	x8, [sp, #0x10]
0000000000372498	cbnz	x8, 0x3724b8
000000000037249c	ldrb	w8, [x19, #0x12e]
00000000003724a0	cbnz	w8, 0x3724b8
00000000003724a4	ldr	x8, [x19]
00000000003724a8	ldr	x8, [x8, #0x1a0]
00000000003724ac	mov	x0, x19
00000000003724b0	mov	x1, #0x0
00000000003724b4	blr	x8
00000000003724b8	ldr	x1, [sp, #0x8]
00000000003724bc	mov	x0, sp
00000000003724c0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003724c4	ldr	x8, [x19]
00000000003724c8	ldr	x8, [x8, #0x348]
00000000003724cc	mov	x0, x19
00000000003724d0	blr	x8
00000000003724d4	ldr	x1, [sp, #0x20]
00000000003724d8	add	x0, sp, #0x18
00000000003724dc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003724e0	ldp	x29, x30, [sp, #0x60]
00000000003724e4	ldp	x20, x19, [sp, #0x50]
00000000003724e8	ldp	x22, x21, [sp, #0x40]
00000000003724ec	ldp	x24, x23, [sp, #0x30]
00000000003724f0	add	sp, sp, #0x70
00000000003724f4	ret
00000000003724f8	b	0x372518
00000000003724fc	b	0x37250c
0000000000372500	b	0x372518
0000000000372504	b	0x37250c
0000000000372508	b	0x37250c
000000000037250c	mov	x19, x0
0000000000372510	b	0x372528
0000000000372514	b	0x372518
0000000000372518	mov	x19, x0
000000000037251c	ldr	x1, [sp, #0x8]
0000000000372520	mov	x0, sp
0000000000372524	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000372528	ldr	x1, [sp, #0x20]
000000000037252c	add	x0, sp, #0x18
0000000000372530	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000372534	mov	x0, x19
0000000000372538	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::ReadCDX(CDXGraphicObject const*, FontConversionTable&)`

- **符号原名**：`__ZN8CDSpline7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
0000000000372570	stp	x22, x21, [sp, #-0x30]!
0000000000372574	stp	x20, x19, [sp, #0x10]
0000000000372578	stp	x29, x30, [sp, #0x20]
000000000037257c	add	x29, sp, #0x20
0000000000372580	cbz	x1, 0x3725d8
0000000000372584	mov	x21, x2
0000000000372588	mov	x19, x0
000000000037258c	adrp	x8, 776 ; 0x67a000
0000000000372590	ldr	x8, [x8, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
0000000000372594	adrp	x2, 776 ; 0x67a000
0000000000372598	ldr	x2, [x2, #0x8c0] ; literal pool symbol address: __ZTI8CDXCurve
000000000037259c	mov	x0, x1
00000000003725a0	mov	x1, x8
00000000003725a4	mov	x3, #0x0
00000000003725a8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000003725ac	cbz	x0, 0x3725d8
00000000003725b0	mov	x20, x0
00000000003725b4	mov	x0, x19
00000000003725b8	mov	x1, x20
00000000003725bc	mov	x2, x21
00000000003725c0	bl	__ZN8CDObject7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable
00000000003725c4	ldrh	w8, [x20, #0x138]
00000000003725c8	tbnz	w8, #0x2, 0x3725e8
00000000003725cc	ldrb	w8, [x20, #0xe8]
00000000003725d0	ubfx	w1, w8, #1, #1
00000000003725d4	b	0x3725ec
00000000003725d8	ldp	x29, x30, [sp, #0x20]
00000000003725dc	ldp	x20, x19, [sp, #0x10]
00000000003725e0	ldp	x22, x21, [sp], #0x30
00000000003725e4	ret
00000000003725e8	mov	w1, #0x1
00000000003725ec	mov	x0, x19
00000000003725f0	bl	__ZN8CDSpline7SetBoldEb
00000000003725f4	ldrh	w8, [x20, #0x138]
00000000003725f8	tbnz	w8, #0x1, 0x372608
00000000003725fc	ldrb	w8, [x20, #0xe8]
0000000000372600	and	w1, w8, #0x1
0000000000372604	b	0x37260c
0000000000372608	mov	w1, #0x1
000000000037260c	mov	x0, x19
0000000000372610	bl	__ZN8CDSpline9SetDashedEb
0000000000372614	ldrh	w8, [x20, #0x138]
0000000000372618	tbnz	w8, #0x0, 0x37262c
000000000037261c	ldrb	w8, [x20, #0x152]
0000000000372620	cmp	w8, #0x0
0000000000372624	cset	w1, ne
0000000000372628	b	0x372630
000000000037262c	mov	w1, #0x1
0000000000372630	mov	x0, x19
0000000000372634	bl	__ZN8CDSpline9SetClosedEb
0000000000372638	ldrh	w8, [x20, #0x138]
000000000037263c	tbnz	w8, #0x7, 0x37264c
0000000000372640	ldrb	w8, [x20, #0xec]
0000000000372644	ubfx	w1, w8, #1, #1
0000000000372648	b	0x372650
000000000037264c	mov	w1, #0x1
0000000000372650	mov	x0, x19
0000000000372654	bl	__ZN8CDSpline9SetFilledEb
0000000000372658	ldrh	w8, [x20, #0x138]
000000000037265c	tbnz	w8, #0x8, 0x37266c
0000000000372660	ldrb	w8, [x20, #0xec]
0000000000372664	ubfx	w1, w8, #2, #1
0000000000372668	b	0x372670
000000000037266c	mov	w1, #0x1
0000000000372670	mov	x0, x19
0000000000372674	bl	__ZN8CDSpline9SetShadedEb
0000000000372678	ldrh	w8, [x20, #0x14e]
000000000037267c	cbz	w8, 0x3726a0
0000000000372680	sxth	w8, w8
0000000000372684	scvtf	d0, w8
0000000000372688	fmov	d1, #20.00000000
000000000037268c	fmul	d0, d0, d1
0000000000372690	mov	x8, #0x3ef0000000000000
0000000000372694	fmov	d1, x8
0000000000372698	fmul	d0, d0, d1
000000000037269c	b	0x3726b0
00000000003726a0	ldrh	w8, [x20, #0x138]
00000000003726a4	tbz	w8, #0x9, 0x3726b8
00000000003726a8	mov	x0, x19
00000000003726ac	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000003726b0	mov	x0, x19
00000000003726b4	bl	__ZN8CDSpline10SetSpacingEd
00000000003726b8	ldrh	w8, [x20, #0x150]
00000000003726bc	cmp	w8, #0x3e8
00000000003726c0	b.eq	0x3726ec
00000000003726c4	sxth	w8, w8
00000000003726c8	cmp	w8, #0x0
00000000003726cc	cneg	w8, w8, mi
00000000003726d0	and	w8, w8, #0xffff
00000000003726d4	ucvtf	d0, w8
00000000003726d8	fmov	d1, #10.00000000
00000000003726dc	fdiv	d0, d0, d1
00000000003726e0	fcvtzs	w1, d0
00000000003726e4	mov	x0, x19
00000000003726e8	bl	__ZN8CDSpline14SetFadePercentEi
00000000003726ec	ldr	w1, [x20, #0x144]
00000000003726f0	cbnz	w1, 0x37270c
00000000003726f4	ldrh	w8, [x20, #0x138]
00000000003726f8	tbnz	w8, #0x4, 0x372708
00000000003726fc	tbz	w8, #0x6, 0x372714
0000000000372700	mov	w1, #0x3
0000000000372704	b	0x37270c
0000000000372708	mov	w1, #0x2
000000000037270c	mov	x0, x19
0000000000372710	bl	__ZN8CDSpline22SetHeadPositionAtStartE20CDXArrowHeadPosition
0000000000372714	ldr	w1, [x20, #0x140]
0000000000372718	cbnz	w1, 0x372734
000000000037271c	ldrh	w8, [x20, #0x138]
0000000000372720	tbnz	w8, #0x3, 0x372730
0000000000372724	tbz	w8, #0x5, 0x37273c
0000000000372728	mov	w1, #0x3
000000000037272c	b	0x372734
0000000000372730	mov	w1, #0x2
0000000000372734	mov	x0, x19
0000000000372738	bl	__ZN8CDSpline20SetHeadPositionAtEndE20CDXArrowHeadPosition
000000000037273c	ldrsh	w8, [x20, #0x148]
0000000000372740	scvtf	d0, w8
0000000000372744	mov	x8, #0x4059000000000000
0000000000372748	fmov	d1, x8
000000000037274c	fdiv	d0, d0, d1
0000000000372750	mov	x0, x19
0000000000372754	bl	__ZN8CDSpline11SetHeadSizeEd
0000000000372758	ldrh	w8, [x20, #0x14a]
000000000037275c	cbz	w8, 0x37277c
0000000000372760	sxth	w8, w8
0000000000372764	scvtf	d0, w8
0000000000372768	mov	x8, #0x4059000000000000
000000000037276c	fmov	d1, x8
0000000000372770	fdiv	d0, d0, d1
0000000000372774	fabs	d0, d0
0000000000372778	b	0x372794
000000000037277c	ldr	d0, [x19, #0x100]
0000000000372780	fabs	d0, d0
0000000000372784	fmov	d1, #7.00000000
0000000000372788	fmul	d0, d0, d1
000000000037278c	fmov	d1, #0.12500000
0000000000372790	fmul	d0, d0, d1
0000000000372794	mov	x0, x19
0000000000372798	bl	__ZN8CDSpline17SetHeadCenterSizeEd
000000000037279c	ldrh	w8, [x20, #0x14c]
00000000003727a0	cbz	w8, 0x3727c0
00000000003727a4	sxth	w8, w8
00000000003727a8	scvtf	d0, w8
00000000003727ac	mov	x8, #0x4059000000000000
00000000003727b0	fmov	d1, x8
00000000003727b4	fdiv	d0, d0, d1
00000000003727b8	fabs	d0, d0
00000000003727bc	b	0x3727d0
00000000003727c0	ldr	d0, [x19, #0x100]
00000000003727c4	fabs	d0, d0
00000000003727c8	fmov	d1, #0.25000000
00000000003727cc	fmul	d0, d0, d1
00000000003727d0	mov	x0, x19
00000000003727d4	ldp	x29, x30, [sp, #0x20]
00000000003727d8	ldp	x20, x19, [sp, #0x10]
00000000003727dc	ldp	x22, x21, [sp], #0x30
00000000003727e0	b	__ZN8CDSpline12SetHeadWidthEd
```

### `CDSpline::ComputeOval(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN8CDSpline11ComputeOvalERKN2cs15PointTemplate3DIdEES4_d`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：150 行

```asm
0000000000375edc	sub	sp, sp, #0x70
0000000000375ee0	stp	d13, d12, [sp, #0x20]
0000000000375ee4	stp	d11, d10, [sp, #0x30]
0000000000375ee8	stp	d9, d8, [sp, #0x40]
0000000000375eec	stp	x20, x19, [sp, #0x50]
0000000000375ef0	stp	x29, x30, [sp, #0x60]
0000000000375ef4	add	x29, sp, #0x60
0000000000375ef8	mov	x19, x1
0000000000375efc	mov	x20, x0
0000000000375f00	ldp	d1, d2, [x2]
0000000000375f04	ldp	d3, d4, [x1]
0000000000375f08	fsub	d8, d1, d3
0000000000375f0c	fsub	d2, d2, d4
0000000000375f10	fmov	d1, #1.00000000
0000000000375f14	fcmp	d0, d1
0000000000375f18	b.eq	0x375f2c
0000000000375f1c	fmul	d11, d2, d0
0000000000375f20	fneg	d1, d8
0000000000375f24	fmul	d1, d1, d0
0000000000375f28	b	0x375f50
0000000000375f2c	fmul	d0, d2, d2
0000000000375f30	fmadd	d0, d8, d8, d0
0000000000375f34	fsqrt	d0, d0
0000000000375f38	fneg	d1, d0
0000000000375f3c	fcmp	d2, #0.0
0000000000375f40	fcsel	d11, d1, d0, mi
0000000000375f44	movi	d1, #0000000000000000
0000000000375f48	fmov	d2, d11
0000000000375f4c	movi	d8, #0000000000000000
0000000000375f50	stp	q1, q2, [sp]
0000000000375f54	adrp	x8, 534 ; 0x58b000
0000000000375f58	ldr	d0, [x8, #0xea8]
0000000000375f5c	fmul	d12, d8, d0
0000000000375f60	fmul	d13, d2, d0
0000000000375f64	fmul	d9, d11, d0
0000000000375f68	fmul	d10, d1, d0
0000000000375f6c	add	x0, x20, #0x148
0000000000375f70	mov	w1, #0xc
0000000000375f74	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE6resizeEm
0000000000375f78	ldp	d0, d1, [x19]
0000000000375f7c	fsub	d0, d0, d11
0000000000375f80	ldr	q3, [sp]
0000000000375f84	fsub	d1, d1, d3
0000000000375f88	ldr	d2, [x19, #0x10]
0000000000375f8c	fsub	d0, d0, d12
0000000000375f90	fsub	d1, d1, d13
0000000000375f94	ldr	x8, [x20, #0x148]
0000000000375f98	stp	d0, d1, [x8]
0000000000375f9c	ldp	d0, d1, [x19]
0000000000375fa0	fsub	d0, d0, d11
0000000000375fa4	fsub	d1, d1, d3
0000000000375fa8	str	d2, [x8, #0x10]
0000000000375fac	ldr	d2, [x19, #0x10]
0000000000375fb0	stp	d0, d1, [x8, #0x18]
0000000000375fb4	str	d2, [x8, #0x28]
0000000000375fb8	ldp	d0, d1, [x19]
0000000000375fbc	fsub	d0, d0, d11
0000000000375fc0	fsub	d1, d1, d3
0000000000375fc4	mov.16b	v6, v3
0000000000375fc8	ldr	d2, [x19, #0x10]
0000000000375fcc	fadd	d3, d12, d0
0000000000375fd0	fadd	d1, d13, d1
0000000000375fd4	movi	d0, #0000000000000000
0000000000375fd8	fadd	d2, d2, d0
0000000000375fdc	stp	d3, d1, [x8, #0x30]
0000000000375fe0	ldp	d1, d3, [x19]
0000000000375fe4	fadd	d1, d8, d1
0000000000375fe8	ldr	q4, [sp, #0x10]
0000000000375fec	fadd	d3, d4, d3
0000000000375ff0	fsub	d1, d1, d9
0000000000375ff4	str	d2, [x8, #0x40]
0000000000375ff8	ldr	d2, [x19, #0x10]
0000000000375ffc	fadd	d2, d2, d0
0000000000376000	fsub	d3, d3, d10
0000000000376004	stp	d1, d3, [x8, #0x48]
0000000000376008	str	d2, [x8, #0x58]
000000000037600c	ldr	d1, [x19]
0000000000376010	fadd	d1, d8, d1
0000000000376014	str	d1, [x8, #0x60]
0000000000376018	ldur	q1, [x19, #0x8]
000000000037601c	movi.2d	v2, #0000000000000000
0000000000376020	movi.2d	v3, #0000000000000000
0000000000376024	mov.d	v3[0], v4[0]
0000000000376028	fadd.2d	v1, v3, v1
000000000037602c	stur	q1, [x8, #0x68]
0000000000376030	ldp	d1, d3, [x19]
0000000000376034	fadd	d1, d8, d1
0000000000376038	fadd	d3, d4, d3
000000000037603c	mov.16b	v5, v4
0000000000376040	ldr	d4, [x19, #0x10]
0000000000376044	fadd	d4, d4, d0
0000000000376048	fadd	d1, d9, d1
000000000037604c	fadd	d3, d10, d3
0000000000376050	stp	d1, d3, [x8, #0x78]
0000000000376054	ldp	d1, d3, [x19]
0000000000376058	fadd	d1, d11, d1
000000000037605c	fadd	d3, d6, d3
0000000000376060	fadd	d1, d12, d1
0000000000376064	str	d4, [x8, #0x88]
0000000000376068	ldr	d4, [x19, #0x10]
000000000037606c	fadd	d4, d4, d0
0000000000376070	fadd	d3, d13, d3
0000000000376074	stp	d1, d3, [x8, #0x90]
0000000000376078	str	d4, [x8, #0xa0]
000000000037607c	ldr	d1, [x19]
0000000000376080	fadd	d1, d11, d1
0000000000376084	str	d1, [x8, #0xa8]
0000000000376088	ldur	q1, [x19, #0x8]
000000000037608c	mov.d	v2[0], v6[0]
0000000000376090	fadd.2d	v1, v2, v1
0000000000376094	str	q1, [x8, #0xb0]
0000000000376098	ldp	d1, d2, [x19]
000000000037609c	fadd	d1, d11, d1
00000000003760a0	fadd	d2, d6, d2
00000000003760a4	ldr	d3, [x19, #0x10]
00000000003760a8	fadd	d3, d3, d0
00000000003760ac	fsub	d1, d1, d12
00000000003760b0	fsub	d2, d2, d13
00000000003760b4	stp	d1, d2, [x8, #0xc0]
00000000003760b8	ldp	d1, d2, [x19]
00000000003760bc	fsub	d1, d1, d8
00000000003760c0	fsub	d2, d2, d5
00000000003760c4	fadd	d1, d9, d1
00000000003760c8	str	d3, [x8, #0xd0]
00000000003760cc	ldr	d3, [x19, #0x10]
00000000003760d0	fadd	d2, d10, d2
00000000003760d4	fadd	d0, d3, d0
00000000003760d8	stp	d1, d2, [x8, #0xd8]
00000000003760dc	str	d0, [x8, #0xe8]
00000000003760e0	ldp	d0, d1, [x19]
00000000003760e4	fsub	d0, d0, d8
00000000003760e8	fsub	d1, d1, d5
00000000003760ec	ldr	d2, [x19, #0x10]
00000000003760f0	stp	d0, d1, [x8, #0xf0]
00000000003760f4	ldp	d0, d1, [x19]
00000000003760f8	fsub	d0, d0, d8
00000000003760fc	fsub	d1, d1, d5
0000000000376100	fsub	d0, d0, d9
0000000000376104	str	d2, [x8, #0x100]
0000000000376108	ldr	d2, [x19, #0x10]
000000000037610c	fsub	d1, d1, d10
0000000000376110	stp	d0, d1, [x8, #0x108]
0000000000376114	str	d2, [x8, #0x118]
0000000000376118	ldp	x29, x30, [sp, #0x60]
000000000037611c	ldp	x20, x19, [sp, #0x50]
0000000000376120	ldp	d9, d8, [sp, #0x40]
0000000000376124	ldp	d11, d10, [sp, #0x30]
0000000000376128	ldp	d13, d12, [sp, #0x20]
000000000037612c	add	sp, sp, #0x70
0000000000376130	ret
```

### `CDSpline::SplineArrowRect(CDSpline::SplineEndIndicator) const`

- **符号原名**：`__ZNK8CDSpline15SplineArrowRectENS_18SplineEndIndicatorE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
0000000000374384	sub	sp, sp, #0xb0
0000000000374388	stp	x20, x19, [sp, #0x90]
000000000037438c	stp	x29, x30, [sp, #0xa0]
0000000000374390	add	x29, sp, #0xa0
0000000000374394	mov	x19, x0
0000000000374398	cbz	w1, 0x374458
000000000037439c	ldp	x8, x9, [x19, #0x148]
00000000003743a0	sub	x9, x9, x8
00000000003743a4	asr	x9, x9, #3
00000000003743a8	mov	x10, #-0x5555555555555556
00000000003743ac	movk	x10, #0xaaab
00000000003743b0	mul	x9, x9, x10
00000000003743b4	mov	x10, #-0x100000000
00000000003743b8	add	x10, x10, x9, lsl #32
00000000003743bc	asr	x10, x10, #32
00000000003743c0	mov	w11, #0x18
00000000003743c4	smaddl	x10, w10, w11, x8
00000000003743c8	ldp	d4, d5, [x10]
00000000003743cc	ldr	d3, [x10, #0x10]
00000000003743d0	mov	x10, #-0x200000000
00000000003743d4	add	x10, x10, x9, lsl #32
00000000003743d8	asr	x10, x10, #32
00000000003743dc	smaddl	x10, w10, w11, x8
00000000003743e0	ldp	d0, d1, [x10]
00000000003743e4	ldr	d2, [x10, #0x10]
00000000003743e8	fcmp	d4, d0
00000000003743ec	fccmp	d5, d1, #0x0, eq
00000000003743f0	fccmp	d3, d2, #0x0, eq
00000000003743f4	b.ne	0x374450
00000000003743f8	lsl	x10, x9, #32
00000000003743fc	mov	x11, #0xfffd00000000
0000000000374400	movk	x11, #0xffff, lsl #48
0000000000374404	add	x10, x10, x11
0000000000374408	asr	x11, x10, #32
000000000037440c	mov	w10, #0x18
0000000000374410	smaddl	x11, w11, w10, x8
0000000000374414	ldp	d4, d5, [x11]
0000000000374418	ldr	d3, [x11, #0x10]
000000000037441c	fcmp	d4, d0
0000000000374420	fccmp	d5, d1, #0x0, eq
0000000000374424	fccmp	d3, d2, #0x0, eq
0000000000374428	ccmp	w9, #0x4, #0x8, eq
000000000037442c	b.lt	0x374440
0000000000374430	sub	w9, w9, #0x4
0000000000374434	umaddl	x8, w9, w10, x8
0000000000374438	ldp	d4, d5, [x8]
000000000037443c	ldr	d3, [x8, #0x10]
0000000000374440	fsub	d4, d0, d4
0000000000374444	fsub	d5, d1, d5
0000000000374448	fadd	d4, d0, d4
000000000037444c	fadd	d5, d1, d5
0000000000374450	add	x8, x19, #0xf8
0000000000374454	b	0x3744cc
0000000000374458	ldr	x8, [x19, #0x148]
000000000037445c	ldp	d4, d5, [x8]
0000000000374460	ldp	d3, d0, [x8, #0x10]
0000000000374464	ldp	d1, d2, [x8, #0x20]
0000000000374468	fcmp	d4, d0
000000000037446c	fccmp	d5, d1, #0x0, eq
0000000000374470	fccmp	d3, d2, #0x0, eq
0000000000374474	b.ne	0x3744c8
0000000000374478	ldp	d4, d5, [x8, #0x30]
000000000037447c	ldr	d3, [x8, #0x40]
0000000000374480	fcmp	d4, d0
0000000000374484	fccmp	d5, d1, #0x0, eq
0000000000374488	fccmp	d3, d2, #0x0, eq
000000000037448c	b.ne	0x3744b8
0000000000374490	ldr	x9, [x19, #0x150]
0000000000374494	sub	x9, x9, x8
0000000000374498	lsr	x9, x9, #3
000000000037449c	mov	w10, #0xaaab
00000000003744a0	movk	w10, #0xaaaa, lsl #16
00000000003744a4	mul	w9, w9, w10
00000000003744a8	cmp	w9, #0x4
00000000003744ac	b.lt	0x3744b8
00000000003744b0	ldp	d4, d5, [x8, #0x48]
00000000003744b4	ldr	d3, [x8, #0x58]
00000000003744b8	fsub	d4, d0, d4
00000000003744bc	fsub	d5, d1, d5
00000000003744c0	fadd	d4, d0, d4
00000000003744c4	fadd	d5, d1, d5
00000000003744c8	add	x8, x19, #0xf4
00000000003744cc	ldr	w1, [x8]
00000000003744d0	stp	d4, d5, [sp, #0x40]
00000000003744d4	str	d3, [sp, #0x50]
00000000003744d8	stp	d0, d1, [sp, #0x28]
00000000003744dc	str	d2, [sp, #0x38]
00000000003744e0	ldrb	w4, [x19, #0x128]
00000000003744e4	sub	x8, x29, #0x48
00000000003744e8	add	x2, sp, #0x40
00000000003744ec	add	x3, sp, #0x28
00000000003744f0	mov	x0, x19
00000000003744f4	bl	__ZNK8CDSpline17SplineArrowPointsE20CDXArrowHeadPositionN2cs15PointTemplate3DIdEES3_b
00000000003744f8	ldp	x9, x8, [x29, #-0x48]
00000000003744fc	ldr	d1, [x9, #0x8]
0000000000374500	str	d1, [sp, #0x18]
0000000000374504	str	d1, [sp, #0x8]
0000000000374508	ldr	d0, [x9], #0x18
000000000037450c	str	d0, [sp, #0x10]
0000000000374510	cmp	x9, x8
0000000000374514	b.eq	0x374554
0000000000374518	fmov	d2, d0
000000000037451c	fmov	d3, d1
0000000000374520	ldp	d4, d5, [x9], #0x18
0000000000374524	fcmp	d1, d5
0000000000374528	fcsel	d1, d1, d5, mi
000000000037452c	fcmp	d2, d4
0000000000374530	fcsel	d2, d2, d4, mi
0000000000374534	fcmp	d3, d5
0000000000374538	fcsel	d3, d3, d5, gt
000000000037453c	fcmp	d0, d4
0000000000374540	fcsel	d0, d0, d4, gt
0000000000374544	cmp	x9, x8
0000000000374548	b.ne	0x374520
000000000037454c	stp	d1, d2, [sp, #0x8]
0000000000374550	str	d3, [sp, #0x18]
0000000000374554	str	d0, [sp, #0x20]
0000000000374558	add	x19, x19, #0x160
000000000037455c	sub	x8, x29, #0x30
0000000000374560	add	x1, sp, #0x8
0000000000374564	mov	x0, x19
0000000000374568	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000037456c	ldp	q0, q1, [x29, #-0x30]
0000000000374570	stp	q0, q1, [x19]
0000000000374574	ldur	x0, [x29, #-0x48]
0000000000374578	cbz	x0, 0x374584
000000000037457c	stur	x0, [x29, #-0x40]
0000000000374580	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000374584	ldp	x29, x30, [sp, #0xa0]
0000000000374588	ldp	x20, x19, [sp, #0x90]
000000000037458c	add	sp, sp, #0xb0
0000000000374590	ret
0000000000374594	mov	x19, x0
0000000000374598	ldur	x0, [x29, #-0x48]
000000000037459c	cbz	x0, 0x3745a8
00000000003745a0	stur	x0, [x29, #-0x40]
00000000003745a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003745a8	mov	x0, x19
00000000003745ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::AddSplinePt(double, double) const`

- **符号原名**：`__ZNK8CDSpline11AddSplinePtEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
0000000000373de8	sub	sp, sp, #0x90
0000000000373dec	stp	d9, d8, [sp, #0x20]
0000000000373df0	stp	x28, x27, [sp, #0x30]
0000000000373df4	stp	x26, x25, [sp, #0x40]
0000000000373df8	stp	x24, x23, [sp, #0x50]
0000000000373dfc	stp	x22, x21, [sp, #0x60]
0000000000373e00	stp	x20, x19, [sp, #0x70]
0000000000373e04	stp	x29, x30, [sp, #0x80]
0000000000373e08	add	x29, sp, #0x80
0000000000373e0c	fmov	d8, d1
0000000000373e10	fmov	d9, d0
0000000000373e14	mov	x19, x0
0000000000373e18	stp	d0, d1, [sp, #0x8]
0000000000373e1c	str	xzr, [sp, #0x18]
0000000000373e20	ldr	x27, [x0, #0x188]
0000000000373e24	bl	__ZNK8CDObject8GetScaleEv
0000000000373e28	mov	x20, x0
0000000000373e2c	ldur	d0, [x27, #-0x18]
0000000000373e30	bl	__ZNK8DocScale17InternToCurXCoordEd
0000000000373e34	mov	x22, x0
0000000000373e38	ldur	d0, [x27, #-0x10]
0000000000373e3c	mov	x0, x20
0000000000373e40	bl	__ZNK8DocScale17InternToCurYCoordEd
0000000000373e44	mov	x21, x0
0000000000373e48	mov	x0, x19
0000000000373e4c	bl	__ZNK8CDObject8GetScaleEv
0000000000373e50	mov	x20, x0
0000000000373e54	fmov	d0, d9
0000000000373e58	bl	__ZNK8DocScale17InternToCurXCoordEd
0000000000373e5c	mov	x23, x0
0000000000373e60	mov	x0, x20
0000000000373e64	fmov	d0, d8
0000000000373e68	bl	__ZNK8DocScale17InternToCurYCoordEd
0000000000373e6c	subs	w28, w23, w22
0000000000373e70	ccmp	w0, w21, #0x0, eq
0000000000373e74	b.eq	0x373f64
0000000000373e78	add	x20, x19, #0x180
0000000000373e7c	ldp	x9, x8, [x19, #0x180]
0000000000373e80	sub	x9, x8, x9
0000000000373e84	asr	x9, x9, #3
0000000000373e88	mov	x10, #-0x5555555555555556
0000000000373e8c	movk	x10, #0xaaab
0000000000373e90	mul	x9, x9, x10
0000000000373e94	cmp	x9, #0x2
0000000000373e98	b.lo	0x373f38
0000000000373e9c	mov	x24, x0
0000000000373ea0	mov	x0, x19
0000000000373ea4	bl	__ZNK8CDObject8GetScaleEv
0000000000373ea8	mov	x26, x0
0000000000373eac	ldur	d0, [x27, #-0x30]
0000000000373eb0	bl	__ZNK8DocScale17InternToCurXCoordEd
0000000000373eb4	mov	x25, x0
0000000000373eb8	ldur	d0, [x27, #-0x28]
0000000000373ebc	mov	x0, x26
0000000000373ec0	bl	__ZNK8DocScale17InternToCurYCoordEd
0000000000373ec4	subs	w8, w24, w21
0000000000373ec8	ccmp	w24, w0, #0x0, eq
0000000000373ecc	cset	w9, eq
0000000000373ed0	cmp	w23, w25
0000000000373ed4	ccmp	w23, w22, #0x0, eq
0000000000373ed8	b.eq	0x373ef8
0000000000373edc	tbnz	w9, #0x0, 0x373ef8
0000000000373ee0	sub	w9, w25, w22
0000000000373ee4	cmn	w9, w28
0000000000373ee8	b.ne	0x373f34
0000000000373eec	sub	w9, w0, w21
0000000000373ef0	cmn	w9, w8
0000000000373ef4	b.ne	0x373f34
0000000000373ef8	cmp	w28, #0x1
0000000000373efc	cset	w9, lt
0000000000373f00	cmp	w25, w22
0000000000373f04	cset	w10, lt
0000000000373f08	cmp	w9, w10
0000000000373f0c	b.eq	0x373f34
0000000000373f10	cmp	w8, #0x1
0000000000373f14	cset	w8, lt
0000000000373f18	cmp	w0, w21
0000000000373f1c	cset	w9, lt
0000000000373f20	cmp	w8, w9
0000000000373f24	b.eq	0x373f34
0000000000373f28	stp	d9, d8, [x27, #-0x18]
0000000000373f2c	stur	xzr, [x27, #-0x8]
0000000000373f30	b	0x373f64
0000000000373f34	ldr	x8, [x19, #0x188]
0000000000373f38	ldr	x9, [x19, #0x190]
0000000000373f3c	cmp	x8, x9
0000000000373f40	b.eq	0x373f58
0000000000373f44	stp	d9, d8, [x8]
0000000000373f48	str	xzr, [x8, #0x10]
0000000000373f4c	add	x8, x8, #0x18
0000000000373f50	str	x8, [x19, #0x188]
0000000000373f54	b	0x373f64
0000000000373f58	add	x1, sp, #0x8
0000000000373f5c	mov	x0, x20
0000000000373f60	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000373f64	mov	w0, #0x0
0000000000373f68	ldp	x29, x30, [sp, #0x80]
0000000000373f6c	ldp	x20, x19, [sp, #0x70]
0000000000373f70	ldp	x22, x21, [sp, #0x60]
0000000000373f74	ldp	x24, x23, [sp, #0x50]
0000000000373f78	ldp	x26, x25, [sp, #0x40]
0000000000373f7c	ldp	x28, x27, [sp, #0x30]
0000000000373f80	ldp	d9, d8, [sp, #0x20]
0000000000373f84	add	sp, sp, #0x90
0000000000373f88	ret
```

### `CDSpline::GetOwnBounds() const`

- **符号原名**：`__ZNK8CDSpline12GetOwnBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：97 行

```asm
0000000000371384	sub	sp, sp, #0x40
0000000000371388	stp	x20, x19, [sp, #0x20]
000000000037138c	stp	x29, x30, [sp, #0x30]
0000000000371390	add	x29, sp, #0x30
0000000000371394	movi.2d	v0, #0000000000000000
0000000000371398	stp	q0, q0, [x8]
000000000037139c	cbz	x0, 0x3714d8
00000000003713a0	mov	x20, x0
00000000003713a4	mov	x19, x8
00000000003713a8	ldp	x9, x8, [x0, #0x148]
00000000003713ac	sub	x8, x8, x9
00000000003713b0	lsr	x8, x8, #3
00000000003713b4	mov	w9, #0xaaab
00000000003713b8	movk	w9, #0xaaaa, lsl #16
00000000003713bc	mul	w8, w8, w9
00000000003713c0	cmp	w8, #0x1
00000000003713c4	b.lt	0x3714d8
00000000003713c8	ldr	x8, [x20]
00000000003713cc	ldr	x8, [x8, #0xb8]
00000000003713d0	mov	x0, x20
00000000003713d4	blr	x8
00000000003713d8	ldp	q0, q1, [x20, #0x160]
00000000003713dc	stp	q0, q1, [x19]
00000000003713e0	ldr	x0, [x20, #0x70]
00000000003713e4	cbz	x0, 0x371484
00000000003713e8	bl	__ZNK4Page16GetCurrentSplineEv
00000000003713ec	cmp	x0, x20
00000000003713f0	b.ne	0x371484
00000000003713f4	stp	xzr, xzr, [sp, #0x8]
00000000003713f8	str	xzr, [sp, #0x18]
00000000003713fc	ldr	x8, [x20]
0000000000371400	ldr	x8, [x8, #0x2a8]
0000000000371404	add	x3, sp, #0x8
0000000000371408	mov	x0, x20
000000000037140c	mov	w1, #0x0
0000000000371410	mov	w2, #0x0
0000000000371414	blr	x8
0000000000371418	ldp	x8, x9, [sp, #0x8]
000000000037141c	cmp	x8, x9
0000000000371420	b.eq	0x37144c
0000000000371424	ldp	q0, q1, [x19]
0000000000371428	ldr	q2, [x8], #0x18
000000000037142c	ext.16b	v2, v2, v2, #0x8
0000000000371430	fcmgt.2d	v3, v2, v0
0000000000371434	bif.16b	v0, v2, v3
0000000000371438	fcmgt.2d	v3, v1, v2
000000000037143c	bif.16b	v1, v2, v3
0000000000371440	cmp	x8, x9
0000000000371444	b.ne	0x371428
0000000000371448	stp	q0, q1, [x19]
000000000037144c	mov	x0, x20
0000000000371450	bl	__ZNK8CDObject8GetScaleEv
0000000000371454	ldr	d0, [x0, #0x8]
0000000000371458	fmov	d1, #4.00000000
000000000037145c	fmul	d0, d0, d1
0000000000371460	dup.2d	v0, v0[0]
0000000000371464	ldp	q1, q2, [x19]
0000000000371468	fsub.2d	v1, v1, v0
000000000037146c	fadd.2d	v0, v0, v2
0000000000371470	stp	q1, q0, [x19]
0000000000371474	ldr	x0, [sp, #0x8]
0000000000371478	cbz	x0, 0x371484
000000000037147c	str	x0, [sp, #0x10]
0000000000371480	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000371484	ldrb	w8, [x20, #0x12d]
0000000000371488	cbz	w8, 0x3714d8
000000000037148c	ldr	x8, [x20]
0000000000371490	ldr	x9, [x8, #0x448]
0000000000371494	add	x8, sp, #0x8
0000000000371498	mov	x0, x20
000000000037149c	blr	x9
00000000003714a0	ldp	d0, d1, [sp, #0x8]
00000000003714a4	fcmp	d0, #0.0
00000000003714a8	mov	w8, #0x18
00000000003714ac	mov	w9, #0x8
00000000003714b0	csel	x8, x9, x8, gt
00000000003714b4	ldr	d2, [x19, x8]
00000000003714b8	fsub	d0, d2, d0
00000000003714bc	str	d0, [x19, x8]
00000000003714c0	fcmp	d1, #0.0
00000000003714c4	cset	w8, le
00000000003714c8	ubfiz	x8, x8, #4, #32
00000000003714cc	ldr	d0, [x19, x8]
00000000003714d0	fsub	d0, d0, d1
00000000003714d4	str	d0, [x19, x8]
00000000003714d8	ldp	x29, x30, [sp, #0x30]
00000000003714dc	ldp	x20, x19, [sp, #0x20]
00000000003714e0	add	sp, sp, #0x40
00000000003714e4	ret
00000000003714e8	b	0x3714ec
00000000003714ec	mov	x19, x0
00000000003714f0	ldr	x0, [sp, #0x8]
00000000003714f4	cbz	x0, 0x371500
00000000003714f8	str	x0, [sp, #0x10]
00000000003714fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000371500	mov	x0, x19
0000000000371504	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::FindCrossedBonds(CdSelection const&) const`

- **符号原名**：`__ZNK8CDSpline16FindCrossedBondsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
0000000000370800	sub	sp, sp, #0x60
0000000000370804	stp	x24, x23, [sp, #0x20]
0000000000370808	stp	x22, x21, [sp, #0x30]
000000000037080c	stp	x20, x19, [sp, #0x40]
0000000000370810	stp	x29, x30, [sp, #0x50]
0000000000370814	add	x29, sp, #0x50
0000000000370818	mov	x22, x1
000000000037081c	mov	x20, x0
0000000000370820	mov	x19, x8
0000000000370824	ldp	x21, x8, [x0, #0x180]
0000000000370828	cmp	x21, x8
000000000037082c	b.ne	0x37083c
0000000000370830	mov	x0, x20
0000000000370834	bl	__ZNK8CDSpline13CompSplinePtsEv
0000000000370838	ldp	x21, x8, [x20, #0x180]
000000000037083c	str	xzr, [x19, #0x10]
0000000000370840	mov	x9, x19
0000000000370844	str	xzr, [x9, #0x8]!
0000000000370848	str	x9, [x19]
000000000037084c	sub	x8, x8, x21
0000000000370850	asr	x8, x8, #3
0000000000370854	mov	x9, #-0x5555555555555556
0000000000370858	movk	x9, #0xaaab
000000000037085c	mul	x8, x8, x9
0000000000370860	cmp	x8, #0x2
0000000000370864	b.lo	0x37092c
0000000000370868	ldr	x8, [x22]
000000000037086c	ldr	x8, [x8, #0xf0]
0000000000370870	mov	x0, x22
0000000000370874	blr	x8
0000000000370878	ldr	x1, [x22, #0x28]
000000000037087c	mov	x0, sp
0000000000370880	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000370884	add	x22, x21, #0x18
0000000000370888	ldr	x8, [x20, #0x188]
000000000037088c	cmp	x22, x8
0000000000370890	b.eq	0x370920
0000000000370894	mov	x9, sp
0000000000370898	add	x23, x9, #0x8
000000000037089c	ldr	x24, [sp]
00000000003708a0	cmp	x24, x23
00000000003708a4	b.eq	0x370910
00000000003708a8	ldr	x0, [x24, #0x20]
00000000003708ac	mov	x1, x21
00000000003708b0	mov	x2, x22
00000000003708b4	bl	__Z14CrossCheckBondP6CDBondRKN2cs15PointTemplate3DIdEES5_
00000000003708b8	cbz	w0, 0x3708d4
00000000003708bc	ldr	x8, [x24, #0x20]
00000000003708c0	str	x8, [sp, #0x18]
00000000003708c4	add	x1, sp, #0x18
00000000003708c8	add	x2, sp, #0x18
00000000003708cc	mov	x0, x19
00000000003708d0	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003708d4	ldr	x9, [x24, #0x8]
00000000003708d8	cbz	x9, 0x3708ec
00000000003708dc	mov	x8, x9
00000000003708e0	ldr	x9, [x9]
00000000003708e4	cbnz	x9, 0x3708dc
00000000003708e8	b	0x370900
00000000003708ec	ldr	x8, [x24, #0x10]
00000000003708f0	ldr	x9, [x8]
00000000003708f4	cmp	x9, x24
00000000003708f8	mov	x24, x8
00000000003708fc	b.ne	0x3708ec
0000000000370900	mov	x24, x8
0000000000370904	cmp	x8, x23
0000000000370908	b.ne	0x3708a8
000000000037090c	ldr	x8, [x20, #0x188]
0000000000370910	add	x21, x21, #0x18
0000000000370914	add	x22, x22, #0x18
0000000000370918	cmp	x22, x8
000000000037091c	b.ne	0x37089c
0000000000370920	ldr	x1, [sp, #0x8]
0000000000370924	mov	x0, sp
0000000000370928	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000037092c	ldp	x29, x30, [sp, #0x50]
0000000000370930	ldp	x20, x19, [sp, #0x40]
0000000000370934	ldp	x22, x21, [sp, #0x30]
0000000000370938	ldp	x24, x23, [sp, #0x20]
000000000037093c	add	sp, sp, #0x60
0000000000370940	ret
0000000000370944	mov	x20, x0
0000000000370948	b	0x37095c
000000000037094c	mov	x20, x0
0000000000370950	ldr	x1, [sp, #0x8]
0000000000370954	mov	x0, sp
0000000000370958	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000037095c	ldr	x1, [x19, #0x8]
0000000000370960	mov	x0, x19
0000000000370964	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000370968	mov	x0, x20
000000000037096c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::Validate() const`

- **符号原名**：`__ZNK8CDSpline8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000003745b0	stp	d9, d8, [sp, #-0x30]!
00000000003745b4	stp	x20, x19, [sp, #0x10]
00000000003745b8	stp	x29, x30, [sp, #0x20]
00000000003745bc	add	x29, sp, #0x20
00000000003745c0	ldrb	w8, [x0, #0x39]
00000000003745c4	cbz	w8, 0x3745d8
00000000003745c8	ldp	x29, x30, [sp, #0x20]
00000000003745cc	ldp	x20, x19, [sp, #0x10]
00000000003745d0	ldp	d9, d8, [sp], #0x30
00000000003745d4	ret
00000000003745d8	mov	x19, x0
00000000003745dc	ldp	x9, x8, [x0, #0x180]
00000000003745e0	cmp	x9, x8
00000000003745e4	b.ne	0x3745f4
00000000003745e8	mov	x0, x19
00000000003745ec	bl	__ZNK8CDSpline13CompSplinePtsEv
00000000003745f0	ldp	x9, x8, [x19, #0x180]
00000000003745f4	cmp	x9, x8
00000000003745f8	b.eq	0x374708
00000000003745fc	ldp	d0, d1, [x9], #0x18
0000000000374600	cmp	x9, x8
0000000000374604	b.eq	0x374640
0000000000374608	fmov	d3, d0
000000000037460c	fmov	d2, d1
0000000000374610	ldp	d4, d5, [x9], #0x18
0000000000374614	fcmp	d1, d5
0000000000374618	fcsel	d1, d1, d5, mi
000000000037461c	fcmp	d3, d4
0000000000374620	fcsel	d3, d3, d4, mi
0000000000374624	fcmp	d2, d5
0000000000374628	fcsel	d2, d2, d5, gt
000000000037462c	fcmp	d0, d4
0000000000374630	fcsel	d0, d0, d4, gt
0000000000374634	cmp	x9, x8
0000000000374638	b.ne	0x374610
000000000037463c	b	0x374648
0000000000374640	fmov	d2, d1
0000000000374644	fmov	d3, d0
0000000000374648	stp	d1, d3, [x19, #0x160]
000000000037464c	stp	d2, d0, [x19, #0x170]
0000000000374650	ldrb	w8, [x19, #0x128]
0000000000374654	cbz	w8, 0x374664
0000000000374658	mov	x0, x19
000000000037465c	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000374660	b	0x37466c
0000000000374664	mov	x0, x19
0000000000374668	bl	__ZNK8CDObject14GetPropLineWidEv
000000000037466c	fmov	d1, #0.50000000
0000000000374670	fmul	d8, d0, d1
0000000000374674	mov	x0, x19
0000000000374678	bl	__ZNK8CDObject8GetScaleEv
000000000037467c	ldr	d0, [x0, #0x8]
0000000000374680	fadd	d0, d8, d0
0000000000374684	dup.2d	v0, v0[0]
0000000000374688	ldp	q1, q2, [x19, #0x160]
000000000037468c	fsub.2d	v1, v1, v0
0000000000374690	fadd.2d	v0, v0, v2
0000000000374694	stp	q1, q0, [x19, #0x160]
0000000000374698	ldr	d0, [x19, #0x118]
000000000037469c	fcmp	d0, #0.0
00000000003746a0	b.eq	0x3746c0
00000000003746a4	mov	x0, x19
00000000003746a8	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000003746ac	dup.2d	v0, v0[0]
00000000003746b0	ldp	q1, q2, [x19, #0x160]
00000000003746b4	fsub.2d	v1, v1, v0
00000000003746b8	fadd.2d	v0, v0, v2
00000000003746bc	stp	q1, q0, [x19, #0x160]
00000000003746c0	ldr	w8, [x19, #0xf4]
00000000003746c4	sub	w8, w8, #0x2
00000000003746c8	cmp	w8, #0x2
00000000003746cc	b.hi	0x3746e4
00000000003746d0	ldrb	w8, [x19, #0x12c]
00000000003746d4	cbnz	w8, 0x3746e4
00000000003746d8	mov	x0, x19
00000000003746dc	mov	w1, #0x0
00000000003746e0	bl	__ZNK8CDSpline15SplineArrowRectENS_18SplineEndIndicatorE
00000000003746e4	ldr	w8, [x19, #0xf8]
00000000003746e8	sub	w8, w8, #0x2
00000000003746ec	cmp	w8, #0x2
00000000003746f0	b.hi	0x374708
00000000003746f4	ldrb	w8, [x19, #0x12c]
00000000003746f8	cbnz	w8, 0x374708
00000000003746fc	mov	x0, x19
0000000000374700	mov	w1, #0x1
0000000000374704	bl	__ZNK8CDSpline15SplineArrowRectENS_18SplineEndIndicatorE
0000000000374708	mov	x0, x19
000000000037470c	ldp	x29, x30, [sp, #0x20]
0000000000374710	ldp	x20, x19, [sp, #0x10]
0000000000374714	ldp	d9, d8, [sp], #0x30
0000000000374718	b	__ZNK8CDObject8ValidateEv
```

### `CDSpline::DeleteInternal()`

- **符号原名**：`__ZN8CDSpline14DeleteInternalEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
00000000003771a0	sub	sp, sp, #0x50
00000000003771a4	stp	x22, x21, [sp, #0x20]
00000000003771a8	stp	x20, x19, [sp, #0x30]
00000000003771ac	stp	x29, x30, [sp, #0x40]
00000000003771b0	add	x29, sp, #0x40
00000000003771b4	mov	x19, x0
00000000003771b8	ldrb	w8, [x0, #0x12e]
00000000003771bc	cbz	w8, 0x377274
00000000003771c0	ldr	x8, [x19, #0x70]
00000000003771c4	add	x1, x8, #0x518
00000000003771c8	add	x20, sp, #0x8
00000000003771cc	add	x8, sp, #0x8
00000000003771d0	mov	x0, x19
00000000003771d4	bl	__ZNK8CDSpline16FindCrossedBondsERK11CdSelection
00000000003771d8	ldr	x21, [sp, #0x8]
00000000003771dc	add	x20, x20, #0x8
00000000003771e0	cmp	x21, x20
00000000003771e4	b.eq	0x377230
00000000003771e8	ldr	x0, [x21, #0x20]
00000000003771ec	ldr	x8, [x0]
00000000003771f0	ldr	x8, [x8, #0xb0]
00000000003771f4	blr	x8
00000000003771f8	ldr	x9, [x21, #0x8]
00000000003771fc	cbz	x9, 0x377210
0000000000377200	mov	x8, x9
0000000000377204	ldr	x9, [x9]
0000000000377208	cbnz	x9, 0x377200
000000000037720c	b	0x377224
0000000000377210	ldr	x8, [x21, #0x10]
0000000000377214	ldr	x9, [x8]
0000000000377218	cmp	x9, x21
000000000037721c	mov	x21, x8
0000000000377220	b.ne	0x377210
0000000000377224	mov	x21, x8
0000000000377228	cmp	x8, x20
000000000037722c	b.ne	0x3771e8
0000000000377230	mov	x0, x19
0000000000377234	bl	__ZNK8CDObject11GetFragmentEv
0000000000377238	mov	x20, x0
000000000037723c	cbz	x0, 0x377268
0000000000377240	mov	x0, x20
0000000000377244	bl	__ZN10CDFragment31InvalidateFragmentationAnalyzerEv
0000000000377248	ldr	x8, [x20]
000000000037724c	ldr	x8, [x8, #0x480]
0000000000377250	mov	x0, x20
0000000000377254	mov	x1, x19
0000000000377258	blr	x8
000000000037725c	mov	x0, x20
0000000000377260	mov	w1, #0x1
0000000000377264	bl	__ZN10CDFragment24GetFragmentationAnalyzerEb
0000000000377268	ldr	x1, [sp, #0x10]
000000000037726c	add	x0, sp, #0x8
0000000000377270	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000377274	mov	x0, x19
0000000000377278	bl	__ZNK8CDObject9IsUndoingEv
000000000037727c	tbnz	w0, #0x0, 0x377298
0000000000377280	ldrb	w8, [x19, #0x39]
0000000000377284	cbz	w8, 0x377298
0000000000377288	ldr	x8, [x19]
000000000037728c	ldr	x8, [x8, #0x1c0]
0000000000377290	mov	x0, x19
0000000000377294	blr	x8
0000000000377298	ldr	x0, [x19, #0x70]
000000000037729c	bl	__ZNK4Page16GetCurrentSplineEv
00000000003772a0	cmp	x0, x19
00000000003772a4	b.ne	0x3772b4
00000000003772a8	ldr	x0, [x19, #0x70]
00000000003772ac	mov	x1, #0x0
00000000003772b0	bl	__ZN4Page16SetCurrentSplineEP8CDSpline
00000000003772b4	ldp	x29, x30, [sp, #0x40]
00000000003772b8	ldp	x20, x19, [sp, #0x30]
00000000003772bc	ldp	x22, x21, [sp, #0x20]
00000000003772c0	add	sp, sp, #0x50
00000000003772c4	ret
00000000003772c8	b	0x3772cc
00000000003772cc	mov	x19, x0
00000000003772d0	ldr	x1, [sp, #0x10]
00000000003772d4	add	x0, sp, #0x8
00000000003772d8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003772dc	mov	x0, x19
00000000003772e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetFaded(bool)`

- **符号原名**：`__ZN8CDSpline8SetFadedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
0000000000373868	stp	x22, x21, [sp, #-0x30]!
000000000037386c	stp	x20, x19, [sp, #0x10]
0000000000373870	stp	x29, x30, [sp, #0x20]
0000000000373874	add	x29, sp, #0x20
0000000000373878	mov	x20, x1
000000000037387c	mov	x19, x0
0000000000373880	ldr	x0, [x0, #0x70]
0000000000373884	cbz	x0, 0x37389c
0000000000373888	bl	__ZNK4Page16GetCurrentSplineEv
000000000037388c	cmp	x0, x19
0000000000373890	b.ne	0x37389c
0000000000373894	mov	x0, x20
0000000000373898	bl	__Z14SetCurObjFadedb
000000000037389c	ldr	d0, [x19, #0x198]
00000000003738a0	mov	x8, #0x4059000000000000
00000000003738a4	fmov	d1, x8
00000000003738a8	fcmp	d0, d1
00000000003738ac	cset	w8, ne
00000000003738b0	cmp	w8, w20
00000000003738b4	b.eq	0x37394c
00000000003738b8	mov	x0, x19
00000000003738bc	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000003738c0	tbnz	w0, #0x0, 0x3738f0
00000000003738c4	mov	w0, #0x68
00000000003738c8	bl	0x5759bc ; symbol stub for: __Znwm
00000000003738cc	mov	x21, x0
00000000003738d0	mov	x1, x19
00000000003738d4	bl	__ZN14UndoSplineTypeC1EP8CDSpline
00000000003738d8	ldr	x8, [x19]
00000000003738dc	ldr	x8, [x8, #0x1c8]
00000000003738e0	mov	x0, x19
00000000003738e4	mov	x1, x21
00000000003738e8	mov	w2, #0x1
00000000003738ec	blr	x8
00000000003738f0	ldr	x8, [x19]
00000000003738f4	ldr	x8, [x8, #0xb0]
00000000003738f8	mov	x0, x19
00000000003738fc	blr	x8
0000000000373900	cbz	w20, 0x37395c
0000000000373904	mov	x0, x19
0000000000373908	mov	w1, #0x0
000000000037390c	bl	__ZN8CDSpline9SetFilledEb
0000000000373910	mov	x0, x19
0000000000373914	mov	w1, #0x0
0000000000373918	bl	__ZN8CDSpline9SetShadedEb
000000000037391c	mov	x0, x19
0000000000373920	mov	w1, #0x1e
0000000000373924	bl	__ZN8CDSpline14SetFadePercentEi
0000000000373928	mov	x0, x19
000000000037392c	mov	w1, #0x1
0000000000373930	bl	__ZN8CDSpline22SetHeadPositionAtStartE20CDXArrowHeadPosition
0000000000373934	mov	x0, x19
0000000000373938	mov	w1, #0x1
000000000037393c	ldp	x29, x30, [sp, #0x20]
0000000000373940	ldp	x20, x19, [sp, #0x10]
0000000000373944	ldp	x22, x21, [sp], #0x30
0000000000373948	b	__ZN8CDSpline20SetHeadPositionAtEndE20CDXArrowHeadPosition
000000000037394c	ldp	x29, x30, [sp, #0x20]
0000000000373950	ldp	x20, x19, [sp, #0x10]
0000000000373954	ldp	x22, x21, [sp], #0x30
0000000000373958	ret
000000000037395c	mov	x0, x19
0000000000373960	mov	w1, #0x64
0000000000373964	ldp	x29, x30, [sp, #0x20]
0000000000373968	ldp	x20, x19, [sp, #0x10]
000000000037396c	ldp	x22, x21, [sp], #0x30
0000000000373970	b	__ZN8CDSpline14SetFadePercentEi
0000000000373974	mov	x19, x0
0000000000373978	mov	x0, x21
000000000037397c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000373980	mov	x0, x19
0000000000373984	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetPlain()`

- **符号原名**：`__ZN8CDSpline8SetPlainEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
0000000000373a7c	stp	x20, x19, [sp, #-0x20]!
0000000000373a80	stp	x29, x30, [sp, #0x10]
0000000000373a84	add	x29, sp, #0x10
0000000000373a88	mov	x19, x0
0000000000373a8c	ldrb	w8, [x0, #0x128]
0000000000373a90	cbz	w8, 0x373b20
0000000000373a94	mov	x0, x19
0000000000373a98	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000373a9c	tbnz	w0, #0x0, 0x373acc
0000000000373aa0	mov	w0, #0x68
0000000000373aa4	bl	0x5759bc ; symbol stub for: __Znwm
0000000000373aa8	mov	x20, x0
0000000000373aac	mov	x1, x19
0000000000373ab0	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000373ab4	ldr	x8, [x19]
0000000000373ab8	ldr	x8, [x8, #0x1c8]
0000000000373abc	mov	x0, x19
0000000000373ac0	mov	x1, x20
0000000000373ac4	mov	w2, #0x1
0000000000373ac8	blr	x8
0000000000373acc	ldr	x8, [x19]
0000000000373ad0	ldr	x8, [x8, #0xb0]
0000000000373ad4	mov	x0, x19
0000000000373ad8	blr	x8
0000000000373adc	add	x8, x19, #0x100
0000000000373ae0	movi.2d	v0, #0000000000000000
0000000000373ae4	stur	q0, [x8, #0x1e]
0000000000373ae8	stp	q0, q0, [x19, #0x100]
0000000000373aec	fmov.2d	v1, #-1.00000000
0000000000373af0	str	q1, [x19, #0x130]
0000000000373af4	str	xzr, [x19, #0x140]
0000000000373af8	mov	x8, #0x4059000000000000
0000000000373afc	str	x8, [x19, #0x198]
0000000000373b00	mov	w8, #0x1
0000000000373b04	strh	w8, [x19, #0x1a0]
0000000000373b08	movi.4s	v1, #0x1
0000000000373b0c	str	q1, [x19, #0xf0]
0000000000373b10	strb	wzr, [x19, #0x12e]
0000000000373b14	ldp	x29, x30, [sp, #0x10]
0000000000373b18	ldp	x20, x19, [sp], #0x20
0000000000373b1c	ret
0000000000373b20	ldrb	w8, [x19, #0x129]
0000000000373b24	cbz	w8, 0x373b34
0000000000373b28	ldr	d0, [x19, #0x118]
0000000000373b2c	fcmp	d0, #0.0
0000000000373b30	b.eq	0x373a94
0000000000373b34	ldrb	w8, [x19, #0x12a]
0000000000373b38	cbnz	w8, 0x373a94
0000000000373b3c	ldrb	w8, [x19, #0x12b]
0000000000373b40	cbnz	w8, 0x373a94
0000000000373b44	ldrb	w8, [x19, #0x12c]
0000000000373b48	cbnz	w8, 0x373a94
0000000000373b4c	ldr	d0, [x19, #0x118]
0000000000373b50	fcmp	d0, #0.0
0000000000373b54	b.ne	0x373a94
0000000000373b58	ldr	w8, [x19, #0xf4]
0000000000373b5c	sub	w8, w8, #0x2
0000000000373b60	cmp	w8, #0x3
0000000000373b64	b.lo	0x373a94
0000000000373b68	ldr	w8, [x19, #0xf8]
0000000000373b6c	sub	w8, w8, #0x5
0000000000373b70	cmn	w8, #0x3
0000000000373b74	b.hs	0x373a94
0000000000373b78	b	0x373b14
0000000000373b7c	mov	x19, x0
0000000000373b80	mov	x0, x20
0000000000373b84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000373b88	mov	x0, x19
0000000000373b8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const`

- **符号原名**：`__ZNK8CDSpline19GetAdjustmentPointsEbbRNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
0000000000375250	stp	x22, x21, [sp, #-0x30]!
0000000000375254	stp	x20, x19, [sp, #0x10]
0000000000375258	stp	x29, x30, [sp, #0x20]
000000000037525c	add	x29, sp, #0x20
0000000000375260	ldp	x9, x8, [x0, #0x148]
0000000000375264	sub	x8, x8, x9
0000000000375268	asr	x8, x8, #3
000000000037526c	mov	x9, #-0x5555555555555556
0000000000375270	movk	x9, #0xaaab
0000000000375274	mul	x8, x8, x9
0000000000375278	cmp	x8, #0x3
000000000037527c	b.lo	0x37529c
0000000000375280	mov	x20, x0
0000000000375284	ldr	x0, [x0, #0x70]
0000000000375288	cbz	x0, 0x37529c
000000000037528c	mov	x19, x3
0000000000375290	bl	__ZNK4Page16GetCurrentSplineEv
0000000000375294	cmp	x0, x20
0000000000375298	b.eq	0x3752ac
000000000037529c	ldp	x29, x30, [sp, #0x20]
00000000003752a0	ldp	x20, x19, [sp, #0x10]
00000000003752a4	ldp	x22, x21, [sp], #0x30
00000000003752a8	ret
00000000003752ac	add	x21, x20, #0x148
00000000003752b0	ldrb	w8, [x20, #0x12c]
00000000003752b4	cbz	w8, 0x3752ec
00000000003752b8	cmp	x21, x19
00000000003752bc	b.eq	0x37529c
00000000003752c0	ldp	x1, x2, [x20, #0x148]
00000000003752c4	sub	x8, x2, x1
00000000003752c8	asr	x8, x8, #3
00000000003752cc	mov	x9, #-0x5555555555555556
00000000003752d0	movk	x9, #0xaaab
00000000003752d4	mul	x3, x8, x9
00000000003752d8	mov	x0, x19
00000000003752dc	ldp	x29, x30, [sp, #0x20]
00000000003752e0	ldp	x20, x19, [sp, #0x10]
00000000003752e4	ldp	x22, x21, [sp], #0x30
00000000003752e8	b	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
00000000003752ec	bl	__Z20IsInExtendSplineModev
00000000003752f0	cbz	w0, 0x375310
00000000003752f4	bl	__Z19GetExtendSplineModev
00000000003752f8	ldr	x1, [x21]
00000000003752fc	cmp	w0, #0x1
0000000000375300	b.ne	0x375320
0000000000375304	ldr	x8, [x20, #0x150]
0000000000375308	sub	x2, x8, #0x18
000000000037530c	b	0x375328
0000000000375310	ldp	x8, x9, [x20, #0x148]
0000000000375314	add	x1, x8, #0x18
0000000000375318	sub	x2, x9, #0x18
000000000037531c	b	0x375328
0000000000375320	add	x1, x1, #0x18
0000000000375324	ldr	x2, [x20, #0x150]
0000000000375328	sub	x8, x2, x1
000000000037532c	asr	x8, x8, #3
0000000000375330	mov	x9, #-0x5555555555555556
0000000000375334	movk	x9, #0xaaab
0000000000375338	mul	x3, x8, x9
000000000037533c	mov	x0, x19
0000000000375340	ldp	x29, x30, [sp, #0x20]
0000000000375344	ldp	x20, x19, [sp, #0x10]
0000000000375348	ldp	x22, x21, [sp], #0x30
000000000037534c	b	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006INS_11__wrap_iterIPKS3_EESB_EEvT_T0_l
```

### `CDSpline::SetFilled(bool)`

- **符号原名**：`__ZN8CDSpline9SetFilledEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000372a44	stp	x22, x21, [sp, #-0x30]!
0000000000372a48	stp	x20, x19, [sp, #0x10]
0000000000372a4c	stp	x29, x30, [sp, #0x20]
0000000000372a50	add	x29, sp, #0x20
0000000000372a54	mov	x20, x1
0000000000372a58	mov	x19, x0
0000000000372a5c	ldr	x0, [x0, #0x70]
0000000000372a60	cbz	x0, 0x372a78
0000000000372a64	bl	__ZNK4Page16GetCurrentSplineEv
0000000000372a68	cmp	x0, x19
0000000000372a6c	b.ne	0x372a78
0000000000372a70	mov	x0, x20
0000000000372a74	bl	__Z15SetCurObjFilledb
0000000000372a78	ldrb	w8, [x19, #0x12a]
0000000000372a7c	cmp	w8, #0x0
0000000000372a80	cset	w8, ne
0000000000372a84	cmp	w8, w20
0000000000372a88	b.eq	0x372b14
0000000000372a8c	mov	x0, x19
0000000000372a90	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000372a94	tbnz	w0, #0x0, 0x372ac4
0000000000372a98	mov	w0, #0x68
0000000000372a9c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000372aa0	mov	x21, x0
0000000000372aa4	mov	x1, x19
0000000000372aa8	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000372aac	ldr	x8, [x19]
0000000000372ab0	ldr	x8, [x8, #0x1c8]
0000000000372ab4	mov	x0, x19
0000000000372ab8	mov	x1, x21
0000000000372abc	mov	w2, #0x1
0000000000372ac0	blr	x8
0000000000372ac4	ldr	x8, [x19]
0000000000372ac8	ldr	x8, [x8, #0xb0]
0000000000372acc	mov	x0, x19
0000000000372ad0	blr	x8
0000000000372ad4	strb	w20, [x19, #0x12a]
0000000000372ad8	cbz	w20, 0x372b14
0000000000372adc	mov	x0, x19
0000000000372ae0	mov	w1, #0x0
0000000000372ae4	bl	__ZN8CDSpline9SetShadedEb
0000000000372ae8	mov	x0, x19
0000000000372aec	mov	w1, #0x0
0000000000372af0	bl	__ZN8CDSpline8SetFadedEb
0000000000372af4	mov	x0, x19
0000000000372af8	mov	w1, #0x1
0000000000372afc	bl	__ZN8CDSpline22SetHeadPositionAtStartE20CDXArrowHeadPosition
0000000000372b00	mov	x0, x19
0000000000372b04	mov	w1, #0x1
0000000000372b08	bl	__ZN8CDSpline20SetHeadPositionAtEndE20CDXArrowHeadPosition
0000000000372b0c	mov	w8, #0x2
0000000000372b10	str	w8, [x19, #0xf0]
0000000000372b14	ldp	x29, x30, [sp, #0x20]
0000000000372b18	ldp	x20, x19, [sp, #0x10]
0000000000372b1c	ldp	x22, x21, [sp], #0x30
0000000000372b20	ret
0000000000372b24	mov	x19, x0
0000000000372b28	mov	x0, x21
0000000000372b2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000372b30	mov	x0, x19
0000000000372b34	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetShaded(bool)`

- **符号原名**：`__ZN8CDSpline9SetShadedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000372b38	stp	x22, x21, [sp, #-0x30]!
0000000000372b3c	stp	x20, x19, [sp, #0x10]
0000000000372b40	stp	x29, x30, [sp, #0x20]
0000000000372b44	add	x29, sp, #0x20
0000000000372b48	mov	x20, x1
0000000000372b4c	mov	x19, x0
0000000000372b50	ldr	x0, [x0, #0x70]
0000000000372b54	cbz	x0, 0x372b6c
0000000000372b58	bl	__ZNK4Page16GetCurrentSplineEv
0000000000372b5c	cmp	x0, x19
0000000000372b60	b.ne	0x372b6c
0000000000372b64	mov	x0, x20
0000000000372b68	bl	__Z15SetCurObjShadedb
0000000000372b6c	ldrb	w8, [x19, #0x12b]
0000000000372b70	cmp	w8, #0x0
0000000000372b74	cset	w8, ne
0000000000372b78	cmp	w8, w20
0000000000372b7c	b.eq	0x372c08
0000000000372b80	mov	x0, x19
0000000000372b84	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000372b88	tbnz	w0, #0x0, 0x372bb8
0000000000372b8c	mov	w0, #0x68
0000000000372b90	bl	0x5759bc ; symbol stub for: __Znwm
0000000000372b94	mov	x21, x0
0000000000372b98	mov	x1, x19
0000000000372b9c	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000372ba0	ldr	x8, [x19]
0000000000372ba4	ldr	x8, [x8, #0x1c8]
0000000000372ba8	mov	x0, x19
0000000000372bac	mov	x1, x21
0000000000372bb0	mov	w2, #0x1
0000000000372bb4	blr	x8
0000000000372bb8	ldr	x8, [x19]
0000000000372bbc	ldr	x8, [x8, #0xb0]
0000000000372bc0	mov	x0, x19
0000000000372bc4	blr	x8
0000000000372bc8	strb	w20, [x19, #0x12b]
0000000000372bcc	cbz	w20, 0x372c08
0000000000372bd0	mov	x0, x19
0000000000372bd4	mov	w1, #0x0
0000000000372bd8	bl	__ZN8CDSpline8SetFadedEb
0000000000372bdc	mov	x0, x19
0000000000372be0	mov	w1, #0x0
0000000000372be4	bl	__ZN8CDSpline9SetFilledEb
0000000000372be8	mov	x0, x19
0000000000372bec	mov	w1, #0x1
0000000000372bf0	bl	__ZN8CDSpline22SetHeadPositionAtStartE20CDXArrowHeadPosition
0000000000372bf4	mov	x0, x19
0000000000372bf8	mov	w1, #0x1
0000000000372bfc	bl	__ZN8CDSpline20SetHeadPositionAtEndE20CDXArrowHeadPosition
0000000000372c00	mov	w8, #0x4
0000000000372c04	str	w8, [x19, #0xf0]
0000000000372c08	ldp	x29, x30, [sp, #0x20]
0000000000372c0c	ldp	x20, x19, [sp, #0x10]
0000000000372c10	ldp	x22, x21, [sp], #0x30
0000000000372c14	ret
0000000000372c18	mov	x19, x0
0000000000372c1c	mov	x0, x21
0000000000372c20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000372c24	mov	x0, x19
0000000000372c28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetHeadPositionAtStart(CDXArrowHeadPosition)`

- **符号原名**：`__ZN8CDSpline22SetHeadPositionAtStartE20CDXArrowHeadPosition`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000372d64	stp	x22, x21, [sp, #-0x30]!
0000000000372d68	stp	x20, x19, [sp, #0x10]
0000000000372d6c	stp	x29, x30, [sp, #0x20]
0000000000372d70	add	x29, sp, #0x20
0000000000372d74	mov	x20, x1
0000000000372d78	mov	x19, x0
0000000000372d7c	ldr	x0, [x0, #0x70]
0000000000372d80	cbz	x0, 0x372d98
0000000000372d84	bl	__ZNK4Page16GetCurrentSplineEv
0000000000372d88	cmp	x0, x19
0000000000372d8c	b.ne	0x372d98
0000000000372d90	mov	x0, x20
0000000000372d94	bl	__Z23SetCurObjArrowheadStart20CDXArrowHeadPosition
0000000000372d98	ldr	w8, [x19, #0xf4]
0000000000372d9c	cmp	w8, w20
0000000000372da0	b.eq	0x372e34
0000000000372da4	mov	x0, x19
0000000000372da8	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000372dac	tbnz	w0, #0x0, 0x372ddc
0000000000372db0	mov	w0, #0x68
0000000000372db4	bl	0x5759bc ; symbol stub for: __Znwm
0000000000372db8	mov	x21, x0
0000000000372dbc	mov	x1, x19
0000000000372dc0	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000372dc4	ldr	x8, [x19]
0000000000372dc8	ldr	x8, [x8, #0x1c8]
0000000000372dcc	mov	x0, x19
0000000000372dd0	mov	x1, x21
0000000000372dd4	mov	w2, #0x1
0000000000372dd8	blr	x8
0000000000372ddc	ldr	x8, [x19]
0000000000372de0	ldr	x8, [x8, #0xb0]
0000000000372de4	mov	x0, x19
0000000000372de8	blr	x8
0000000000372dec	str	w20, [x19, #0xf4]
0000000000372df0	cmp	w20, #0x2
0000000000372df4	b.lo	0x372e34
0000000000372df8	mov	x0, x19
0000000000372dfc	mov	w1, #0x0
0000000000372e00	bl	__ZN8CDSpline9SetFilledEb
0000000000372e04	mov	x0, x19
0000000000372e08	mov	w1, #0x0
0000000000372e0c	bl	__ZN8CDSpline9SetShadedEb
0000000000372e10	mov	x0, x19
0000000000372e14	mov	w1, #0x0
0000000000372e18	bl	__ZN8CDSpline8SetFadedEb
0000000000372e1c	mov	x0, x19
0000000000372e20	mov	w1, #0x0
0000000000372e24	ldp	x29, x30, [sp, #0x20]
0000000000372e28	ldp	x20, x19, [sp, #0x10]
0000000000372e2c	ldp	x22, x21, [sp], #0x30
0000000000372e30	b	__ZN8CDSpline9SetClosedEb
0000000000372e34	ldp	x29, x30, [sp, #0x20]
0000000000372e38	ldp	x20, x19, [sp, #0x10]
0000000000372e3c	ldp	x22, x21, [sp], #0x30
0000000000372e40	ret
0000000000372e44	mov	x19, x0
0000000000372e48	mov	x0, x21
0000000000372e4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000372e50	mov	x0, x19
0000000000372e54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetHeadPositionAtEnd(CDXArrowHeadPosition)`

- **符号原名**：`__ZN8CDSpline20SetHeadPositionAtEndE20CDXArrowHeadPosition`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000372e58	stp	x22, x21, [sp, #-0x30]!
0000000000372e5c	stp	x20, x19, [sp, #0x10]
0000000000372e60	stp	x29, x30, [sp, #0x20]
0000000000372e64	add	x29, sp, #0x20
0000000000372e68	mov	x20, x1
0000000000372e6c	mov	x19, x0
0000000000372e70	ldr	x0, [x0, #0x70]
0000000000372e74	cbz	x0, 0x372e8c
0000000000372e78	bl	__ZNK4Page16GetCurrentSplineEv
0000000000372e7c	cmp	x0, x19
0000000000372e80	b.ne	0x372e8c
0000000000372e84	mov	x0, x20
0000000000372e88	bl	__Z21SetCurObjArrowheadEnd20CDXArrowHeadPosition
0000000000372e8c	ldr	w8, [x19, #0xf8]
0000000000372e90	cmp	w8, w20
0000000000372e94	b.eq	0x372f28
0000000000372e98	mov	x0, x19
0000000000372e9c	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000372ea0	tbnz	w0, #0x0, 0x372ed0
0000000000372ea4	mov	w0, #0x68
0000000000372ea8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000372eac	mov	x21, x0
0000000000372eb0	mov	x1, x19
0000000000372eb4	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000372eb8	ldr	x8, [x19]
0000000000372ebc	ldr	x8, [x8, #0x1c8]
0000000000372ec0	mov	x0, x19
0000000000372ec4	mov	x1, x21
0000000000372ec8	mov	w2, #0x1
0000000000372ecc	blr	x8
0000000000372ed0	ldr	x8, [x19]
0000000000372ed4	ldr	x8, [x8, #0xb0]
0000000000372ed8	mov	x0, x19
0000000000372edc	blr	x8
0000000000372ee0	str	w20, [x19, #0xf8]
0000000000372ee4	cmp	w20, #0x2
0000000000372ee8	b.lo	0x372f28
0000000000372eec	mov	x0, x19
0000000000372ef0	mov	w1, #0x0
0000000000372ef4	bl	__ZN8CDSpline9SetFilledEb
0000000000372ef8	mov	x0, x19
0000000000372efc	mov	w1, #0x0
0000000000372f00	bl	__ZN8CDSpline9SetShadedEb
0000000000372f04	mov	x0, x19
0000000000372f08	mov	w1, #0x0
0000000000372f0c	bl	__ZN8CDSpline8SetFadedEb
0000000000372f10	mov	x0, x19
0000000000372f14	mov	w1, #0x0
0000000000372f18	ldp	x29, x30, [sp, #0x20]
0000000000372f1c	ldp	x20, x19, [sp, #0x10]
0000000000372f20	ldp	x22, x21, [sp], #0x30
0000000000372f24	b	__ZN8CDSpline9SetClosedEb
0000000000372f28	ldp	x29, x30, [sp, #0x20]
0000000000372f2c	ldp	x20, x19, [sp, #0x10]
0000000000372f30	ldp	x22, x21, [sp], #0x30
0000000000372f34	ret
0000000000372f38	mov	x19, x0
0000000000372f3c	mov	x0, x21
0000000000372f40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000372f44	mov	x0, x19
0000000000372f48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::Invalidate() const`

- **符号原名**：`__ZNK8CDSpline10InvalidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
00000000003770b4	sub	sp, sp, #0x50
00000000003770b8	stp	x22, x21, [sp, #0x20]
00000000003770bc	stp	x20, x19, [sp, #0x30]
00000000003770c0	stp	x29, x30, [sp, #0x40]
00000000003770c4	add	x29, sp, #0x40
00000000003770c8	ldrb	w8, [x0, #0x39]
00000000003770cc	cbz	w8, 0x377174
00000000003770d0	mov	x19, x0
00000000003770d4	bl	__ZNK8CDObject10InvalidateEv
00000000003770d8	ldr	x8, [x19, #0x180]
00000000003770dc	str	x8, [x19, #0x188]
00000000003770e0	mov	x0, x19
00000000003770e4	bl	__ZNK8CDObject11GetFragmentEv
00000000003770e8	ldrb	w8, [x19, #0x12e]
00000000003770ec	cmp	w8, #0x0
00000000003770f0	ccmp	x0, #0x0, #0x4, ne
00000000003770f4	b.eq	0x377174
00000000003770f8	ldr	x8, [x19, #0x70]
00000000003770fc	add	x1, x8, #0x518
0000000000377100	add	x21, sp, #0x8
0000000000377104	add	x8, sp, #0x8
0000000000377108	mov	x0, x19
000000000037710c	bl	__ZNK8CDSpline16FindCrossedBondsERK11CdSelection
0000000000377110	ldr	x20, [sp, #0x8]
0000000000377114	add	x19, x21, #0x8
0000000000377118	cmp	x20, x19
000000000037711c	b.eq	0x377168
0000000000377120	ldr	x0, [x20, #0x20]
0000000000377124	ldr	x8, [x0]
0000000000377128	ldr	x8, [x8, #0xb0]
000000000037712c	blr	x8
0000000000377130	ldr	x9, [x20, #0x8]
0000000000377134	cbz	x9, 0x377148
0000000000377138	mov	x8, x9
000000000037713c	ldr	x9, [x9]
0000000000377140	cbnz	x9, 0x377138
0000000000377144	b	0x37715c
0000000000377148	ldr	x8, [x20, #0x10]
000000000037714c	ldr	x9, [x8]
0000000000377150	cmp	x9, x20
0000000000377154	mov	x20, x8
0000000000377158	b.ne	0x377148
000000000037715c	mov	x20, x8
0000000000377160	cmp	x8, x19
0000000000377164	b.ne	0x377120
0000000000377168	ldr	x1, [sp, #0x10]
000000000037716c	add	x0, sp, #0x8
0000000000377170	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000377174	ldp	x29, x30, [sp, #0x40]
0000000000377178	ldp	x20, x19, [sp, #0x30]
000000000037717c	ldp	x22, x21, [sp, #0x20]
0000000000377180	add	sp, sp, #0x50
0000000000377184	ret
0000000000377188	mov	x19, x0
000000000037718c	ldr	x1, [sp, #0x10]
0000000000377190	add	x0, sp, #0x8
0000000000377194	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000377198	mov	x0, x19
000000000037719c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetDefaults()`

- **符号原名**：`__ZN8CDSpline11SetDefaultsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000003736f0	stp	x20, x19, [sp, #-0x20]!
00000000003736f4	stp	x29, x30, [sp, #0x10]
00000000003736f8	add	x29, sp, #0x10
00000000003736fc	mov	x19, x0
0000000000373700	mov	x8, #0x4059000000000000
0000000000373704	str	x8, [x0, #0x198]
0000000000373708	mov	w8, #0x1
000000000037370c	strb	w8, [x0, #0x1a0]
0000000000373710	bl	__Z23GetCurObjArrowheadStartv
0000000000373714	mov	x1, x0
0000000000373718	mov	x0, x19
000000000037371c	bl	__ZN8CDSpline22SetHeadPositionAtStartE20CDXArrowHeadPosition
0000000000373720	bl	__Z21GetCurObjArrowheadEndv
0000000000373724	mov	x1, x0
0000000000373728	mov	x0, x19
000000000037372c	bl	__ZN8CDSpline20SetHeadPositionAtEndE20CDXArrowHeadPosition
0000000000373730	mov	x0, x19
0000000000373734	mov	w1, #0x1
0000000000373738	bl	__ZN8CDSpline16SetArrowHeadTypeE16CDXArrowHeadType
000000000037373c	bl	__Z13GetCurObjBoldv
0000000000373740	mov	x1, x0
0000000000373744	mov	x0, x19
0000000000373748	bl	__ZN8CDSpline7SetBoldEb
000000000037374c	bl	__Z15GetCurObjClosedv
0000000000373750	mov	x1, x0
0000000000373754	mov	x0, x19
0000000000373758	bl	__ZN8CDSpline9SetClosedEb
000000000037375c	bl	__Z15GetCurObjDashedv
0000000000373760	mov	x1, x0
0000000000373764	mov	x0, x19
0000000000373768	bl	__ZN8CDSpline9SetDashedEb
000000000037376c	bl	__Z15GetCurObjFilledv
0000000000373770	mov	x1, x0
0000000000373774	mov	x0, x19
0000000000373778	bl	__ZN8CDSpline9SetFilledEb
000000000037377c	bl	__Z15GetCurObjShadedv
0000000000373780	mov	x1, x0
0000000000373784	mov	x0, x19
0000000000373788	bl	__ZN8CDSpline9SetShadedEb
000000000037378c	bl	__Z14GetCurObjFadedv
0000000000373790	mov	x1, x0
0000000000373794	mov	x0, x19
0000000000373798	bl	__ZN8CDSpline8SetFadedEb
000000000037379c	bl	__Z16GetCurObjDoubledv
00000000003737a0	mov	x1, x0
00000000003737a4	mov	x0, x19
00000000003737a8	bl	__ZN8CDSpline10SetDoubledEb
00000000003737ac	bl	__Z17GetCurObjGradientv
00000000003737b0	cbz	w0, 0x3737bc
00000000003737b4	mov	w8, #0x8
00000000003737b8	str	w8, [x19, #0xf0]
00000000003737bc	bl	__Z16GetCurObjPatternv
00000000003737c0	cbz	w0, 0x3737cc
00000000003737c4	mov	w8, #0x10
00000000003737c8	str	w8, [x19, #0xf0]
00000000003737cc	ldp	x29, x30, [sp, #0x10]
00000000003737d0	ldp	x20, x19, [sp], #0x20
00000000003737d4	ret
```

### `CDSpline::SetDoubled(bool)`

- **符号原名**：`__ZN8CDSpline10SetDoubledEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000373988	stp	d9, d8, [sp, #-0x30]!
000000000037398c	stp	x20, x19, [sp, #0x10]
0000000000373990	stp	x29, x30, [sp, #0x20]
0000000000373994	add	x29, sp, #0x20
0000000000373998	mov	x20, x1
000000000037399c	mov	x19, x0
00000000003739a0	ldr	x0, [x0, #0x70]
00000000003739a4	cbz	x0, 0x3739bc
00000000003739a8	bl	__ZNK4Page16GetCurrentSplineEv
00000000003739ac	cmp	x0, x19
00000000003739b0	b.ne	0x3739bc
00000000003739b4	mov	x0, x20
00000000003739b8	bl	__Z16SetCurObjDoubledb
00000000003739bc	ldr	d0, [x19, #0x118]
00000000003739c0	fcmp	d0, #0.0
00000000003739c4	cset	w8, ne
00000000003739c8	cmp	w8, w20
00000000003739cc	b.eq	0x373a4c
00000000003739d0	movi	d0, #0000000000000000
00000000003739d4	cbz	w20, 0x3739f0
00000000003739d8	mov	x0, x19
00000000003739dc	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000003739e0	fmov	d8, d0
00000000003739e4	mov	x0, x19
00000000003739e8	bl	__ZNK8CDObject14GetPropLineWidEv
00000000003739ec	fdiv	d0, d8, d0
00000000003739f0	mov	x0, x19
00000000003739f4	bl	__ZN8CDSpline10SetSpacingEd
00000000003739f8	mov	x0, x19
00000000003739fc	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000373a00	tbnz	w0, #0x0, 0x373a30
0000000000373a04	mov	w0, #0x68
0000000000373a08	bl	0x5759bc ; symbol stub for: __Znwm
0000000000373a0c	mov	x20, x0
0000000000373a10	mov	x1, x19
0000000000373a14	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000373a18	ldr	x8, [x19]
0000000000373a1c	ldr	x8, [x8, #0x1c8]
0000000000373a20	mov	x0, x19
0000000000373a24	mov	x1, x20
0000000000373a28	mov	w2, #0x1
0000000000373a2c	blr	x8
0000000000373a30	ldr	x8, [x19]
0000000000373a34	ldr	x1, [x8, #0xb0]
0000000000373a38	mov	x0, x19
0000000000373a3c	ldp	x29, x30, [sp, #0x20]
0000000000373a40	ldp	x20, x19, [sp, #0x10]
0000000000373a44	ldp	d9, d8, [sp], #0x30
0000000000373a48	br	x1
0000000000373a4c	ldp	x29, x30, [sp, #0x20]
0000000000373a50	ldp	x20, x19, [sp, #0x10]
0000000000373a54	ldp	d9, d8, [sp], #0x30
0000000000373a58	ret
0000000000373a5c	mov	x19, x0
0000000000373a60	mov	x0, x20
0000000000373a64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000373a68	mov	x0, x19
0000000000373a6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN8CDSpline4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000003715ec	stp	x22, x21, [sp, #-0x30]!
00000000003715f0	stp	x20, x19, [sp, #0x10]
00000000003715f4	stp	x29, x30, [sp, #0x20]
00000000003715f8	add	x29, sp, #0x20
00000000003715fc	mov	x20, x3
0000000000371600	mov	x21, x2
0000000000371604	mov	x22, x1
0000000000371608	mov	x19, x0
000000000037160c	bl	__ZN8CDSpline17SaveSplineForUndoEv
0000000000371610	ldr	x8, [x19]
0000000000371614	ldr	x8, [x8, #0x1c0]
0000000000371618	mov	x0, x19
000000000037161c	blr	x8
0000000000371620	ldp	x9, x8, [x19, #0x148]
0000000000371624	sub	x8, x8, x9
0000000000371628	asr	x8, x8, #3
000000000037162c	mov	x10, #-0x5555555555555556
0000000000371630	movk	x10, #0xaaab
0000000000371634	mul	x8, x8, x10
0000000000371638	cmp	w8, #0x1
000000000037163c	b.lt	0x371690
0000000000371640	and	x8, x8, #0xffffffff
0000000000371644	add	x9, x9, #0x8
0000000000371648	fmov	d0, #2.00000000
000000000037164c	add	x10, x21, #0x8
0000000000371650	sub	x11, x9, #0x8
0000000000371654	cmp	w22, #0x0
0000000000371658	csel	x11, x11, x9, eq
000000000037165c	csel	x10, x21, x10, eq
0000000000371660	ldr	d1, [x10]
0000000000371664	ldr	d2, [x11]
0000000000371668	fnmsub	d1, d1, d0, d2
000000000037166c	str	d1, [x11]
0000000000371670	cbz	w20, 0x371684
0000000000371674	ldr	d1, [x21, #0x10]
0000000000371678	ldr	d2, [x9, #0x8]
000000000037167c	fnmsub	d1, d1, d0, d2
0000000000371680	str	d1, [x9, #0x8]
0000000000371684	add	x9, x9, #0x18
0000000000371688	subs	x8, x8, #0x1
000000000037168c	b.ne	0x37164c
0000000000371690	ldr	x8, [x19]
0000000000371694	ldr	x8, [x8, #0x440]
0000000000371698	mov	x0, x19
000000000037169c	blr	x8
00000000003716a0	mov	x0, x19
00000000003716a4	mov	x1, x22
00000000003716a8	mov	x2, x21
00000000003716ac	mov	x3, x20
00000000003716b0	bl	__ZN8CDObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
00000000003716b4	ldr	x8, [x19]
00000000003716b8	ldr	x1, [x8, #0xb0]
00000000003716bc	mov	x0, x19
00000000003716c0	ldp	x29, x30, [sp, #0x20]
00000000003716c4	ldp	x20, x19, [sp, #0x10]
00000000003716c8	ldp	x22, x21, [sp], #0x30
00000000003716cc	br	x1
```

### `CDSpline::HighlightError(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK8CDSpline14HighlightErrorERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000003710bc	sub	sp, sp, #0x60
00000000003710c0	stp	x20, x19, [sp, #0x40]
00000000003710c4	stp	x29, x30, [sp, #0x50]
00000000003710c8	add	x29, sp, #0x50
00000000003710cc	mov	x19, x1
00000000003710d0	mov	x20, x0
00000000003710d4	ldr	x8, [x0]
00000000003710d8	ldr	x8, [x8, #0xb8]
00000000003710dc	blr	x8
00000000003710e0	ldr	x8, [x20]
00000000003710e4	ldr	x9, [x8, #0x1f8]
00000000003710e8	add	x8, sp, #0x20
00000000003710ec	mov	x0, x20
00000000003710f0	blr	x9
00000000003710f4	ldp	x8, x9, [x20, #0x180]
00000000003710f8	cmp	x8, x9
00000000003710fc	b.eq	0x371134
0000000000371100	sub	x9, x9, x8
0000000000371104	asr	x9, x9, #3
0000000000371108	mov	x10, #-0x5555555555555556
000000000037110c	movk	x10, #0xaaab
0000000000371110	mov	x11, #-0x1
0000000000371114	madd	x9, x9, x10, x11
0000000000371118	lsr	x9, x9, #1
000000000037111c	mov	w10, #0x18
0000000000371120	madd	x8, x9, x10, x8
0000000000371124	ldr	q0, [x8]
0000000000371128	str	q0, [sp, #0x20]
000000000037112c	ldr	d0, [x8, #0x10]
0000000000371130	str	d0, [sp, #0x30]
0000000000371134	ldr	x8, [x20]
0000000000371138	ldr	x9, [x8, #0x3d0]
000000000037113c	mov	x8, sp
0000000000371140	add	x1, sp, #0x20
0000000000371144	mov	x0, x20
0000000000371148	blr	x9
000000000037114c	ldr	x8, [x19]
0000000000371150	ldr	x8, [x8, #0x70]
0000000000371154	mov	x1, sp
0000000000371158	mov	x0, x19
000000000037115c	blr	x8
0000000000371160	ldr	x0, [sp]
0000000000371164	cbz	x0, 0x371170
0000000000371168	str	x0, [sp, #0x8]
000000000037116c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000371170	ldp	x29, x30, [sp, #0x50]
0000000000371174	ldp	x20, x19, [sp, #0x40]
0000000000371178	add	sp, sp, #0x60
000000000037117c	ret
0000000000371180	mov	x19, x0
0000000000371184	ldr	x0, [sp]
0000000000371188	cbz	x0, 0x371194
000000000037118c	str	x0, [sp, #0x8]
0000000000371190	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000371194	mov	x0, x19
0000000000371198	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetClosed(bool)`

- **符号原名**：`__ZN8CDSpline9SetClosedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
0000000000372964	stp	x22, x21, [sp, #-0x30]!
0000000000372968	stp	x20, x19, [sp, #0x10]
000000000037296c	stp	x29, x30, [sp, #0x20]
0000000000372970	add	x29, sp, #0x20
0000000000372974	mov	x20, x1
0000000000372978	mov	x19, x0
000000000037297c	ldr	x0, [x0, #0x70]
0000000000372980	cbz	x0, 0x372998
0000000000372984	bl	__ZNK4Page16GetCurrentSplineEv
0000000000372988	cmp	x0, x19
000000000037298c	b.ne	0x372998
0000000000372990	mov	x0, x20
0000000000372994	bl	__Z15SetCurObjClosedb
0000000000372998	ldrb	w8, [x19, #0x12c]
000000000037299c	cmp	w8, #0x0
00000000003729a0	cset	w8, ne
00000000003729a4	cmp	w8, w20
00000000003729a8	b.eq	0x372a20
00000000003729ac	mov	x0, x19
00000000003729b0	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000003729b4	tbnz	w0, #0x0, 0x3729e4
00000000003729b8	mov	w0, #0x68
00000000003729bc	bl	0x5759bc ; symbol stub for: __Znwm
00000000003729c0	mov	x21, x0
00000000003729c4	mov	x1, x19
00000000003729c8	bl	__ZN14UndoSplineTypeC1EP8CDSpline
00000000003729cc	ldr	x8, [x19]
00000000003729d0	ldr	x8, [x8, #0x1c8]
00000000003729d4	mov	x0, x19
00000000003729d8	mov	x1, x21
00000000003729dc	mov	w2, #0x1
00000000003729e0	blr	x8
00000000003729e4	ldr	x8, [x19]
00000000003729e8	ldr	x8, [x8, #0xb0]
00000000003729ec	mov	x0, x19
00000000003729f0	blr	x8
00000000003729f4	strb	w20, [x19, #0x12c]
00000000003729f8	cbz	w20, 0x372a20
00000000003729fc	mov	x0, x19
0000000000372a00	mov	w1, #0x1
0000000000372a04	bl	__ZN8CDSpline22SetHeadPositionAtStartE20CDXArrowHeadPosition
0000000000372a08	mov	x0, x19
0000000000372a0c	mov	w1, #0x1
0000000000372a10	ldp	x29, x30, [sp, #0x20]
0000000000372a14	ldp	x20, x19, [sp, #0x10]
0000000000372a18	ldp	x22, x21, [sp], #0x30
0000000000372a1c	b	__ZN8CDSpline20SetHeadPositionAtEndE20CDXArrowHeadPosition
0000000000372a20	ldp	x29, x30, [sp, #0x20]
0000000000372a24	ldp	x20, x19, [sp, #0x10]
0000000000372a28	ldp	x22, x21, [sp], #0x30
0000000000372a2c	ret
0000000000372a30	mov	x19, x0
0000000000372a34	mov	x0, x21
0000000000372a38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000372a3c	mov	x0, x19
0000000000372a40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetDashed(bool)`

- **符号原名**：`__ZN8CDSpline9SetDashedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000037289c	stp	x22, x21, [sp, #-0x30]!
00000000003728a0	stp	x20, x19, [sp, #0x10]
00000000003728a4	stp	x29, x30, [sp, #0x20]
00000000003728a8	add	x29, sp, #0x20
00000000003728ac	mov	x19, x1
00000000003728b0	mov	x20, x0
00000000003728b4	ldr	x0, [x0, #0x70]
00000000003728b8	cbz	x0, 0x3728d0
00000000003728bc	bl	__ZNK4Page16GetCurrentSplineEv
00000000003728c0	cmp	x0, x20
00000000003728c4	b.ne	0x3728d0
00000000003728c8	mov	x0, x19
00000000003728cc	bl	__Z15SetCurObjDashedb
00000000003728d0	ldrb	w8, [x20, #0x129]
00000000003728d4	cbz	w8, 0x3728f0
00000000003728d8	ldr	d0, [x20, #0x118]
00000000003728dc	fcmp	d0, #0.0
00000000003728e0	cset	w8, eq
00000000003728e4	cmp	w8, w19
00000000003728e8	b.ne	0x3728f4
00000000003728ec	b	0x372940
00000000003728f0	tbz	w19, #0x0, 0x372940
00000000003728f4	mov	x0, x20
00000000003728f8	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000003728fc	tbnz	w0, #0x0, 0x37292c
0000000000372900	mov	w0, #0x68
0000000000372904	bl	0x5759bc ; symbol stub for: __Znwm
0000000000372908	mov	x21, x0
000000000037290c	mov	x1, x20
0000000000372910	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000372914	ldr	x8, [x20]
0000000000372918	ldr	x8, [x8, #0x1c8]
000000000037291c	mov	x0, x20
0000000000372920	mov	x1, x21
0000000000372924	mov	w2, #0x1
0000000000372928	blr	x8
000000000037292c	ldr	x8, [x20]
0000000000372930	ldr	x8, [x8, #0xb0]
0000000000372934	mov	x0, x20
0000000000372938	blr	x8
000000000037293c	strb	w19, [x20, #0x129]
0000000000372940	ldp	x29, x30, [sp, #0x20]
0000000000372944	ldp	x20, x19, [sp, #0x10]
0000000000372948	ldp	x22, x21, [sp], #0x30
000000000037294c	ret
0000000000372950	mov	x19, x0
0000000000372954	mov	x0, x21
0000000000372958	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037295c	mov	x0, x19
0000000000372960	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetShadowForMajorAndMinorAxes(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN8CDSpline29SetShadowForMajorAndMinorAxesERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
0000000000373b90	ldp	d1, d2, [x1]
0000000000373b94	ldr	d3, [x1, #0x10]
0000000000373b98	fmul	d0, d2, d2
0000000000373b9c	fmadd	d0, d1, d1, d0
0000000000373ba0	fmadd	d0, d3, d3, d0
0000000000373ba4	fsqrt	d4, d0
0000000000373ba8	adrp	x8, 533 ; 0x588000
0000000000373bac	ldr	d0, [x8, #0x3a0]
0000000000373bb0	fcmp	d4, d0
0000000000373bb4	b.le	0x373bc4
0000000000373bb8	fdiv	d1, d1, d4
0000000000373bbc	fdiv	d2, d2, d4
0000000000373bc0	fdiv	d3, d3, d4
0000000000373bc4	ldp	d4, d5, [x2]
0000000000373bc8	ldr	d6, [x2, #0x10]
0000000000373bcc	fmul	d7, d5, d5
0000000000373bd0	fmadd	d7, d4, d4, d7
0000000000373bd4	fmadd	d7, d6, d6, d7
0000000000373bd8	fsqrt	d7, d7
0000000000373bdc	fcmp	d7, d0
0000000000373be0	b.le	0x373bf0
0000000000373be4	fdiv	d4, d4, d7
0000000000373be8	fdiv	d5, d5, d7
0000000000373bec	fdiv	d6, d6, d7
0000000000373bf0	fneg	d1, d1
0000000000373bf4	fneg	d2, d2
0000000000373bf8	fneg	d7, d3
0000000000373bfc	fsub	d3, d1, d4
0000000000373c00	fsub	d2, d2, d5
0000000000373c04	fsub	d1, d7, d6
0000000000373c08	stp	d3, d2, [x0, #0x130]
0000000000373c0c	str	d1, [x0, #0x140]
0000000000373c10	fmul	d4, d2, d2
0000000000373c14	fmadd	d4, d3, d3, d4
0000000000373c18	fmadd	d4, d1, d1, d4
0000000000373c1c	fsqrt	d4, d4
0000000000373c20	fcmp	d4, d0
0000000000373c24	b.le	0x373c48
0000000000373c28	adrp	x8, 535 ; 0x58a000
0000000000373c2c	ldr	d0, [x8, #0xea8]
0000000000373c30	fdiv	d0, d0, d4
0000000000373c34	fmul	d3, d3, d0
0000000000373c38	fmul	d2, d2, d0
0000000000373c3c	stp	d3, d2, [x0, #0x130]
0000000000373c40	fmul	d0, d1, d0
0000000000373c44	str	d0, [x0, #0x140]
0000000000373c48	ret
```

### `CDSpline::SetBold(bool)`

- **符号原名**：`__ZN8CDSpline7SetBoldEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000003727e4	stp	x22, x21, [sp, #-0x30]!
00000000003727e8	stp	x20, x19, [sp, #0x10]
00000000003727ec	stp	x29, x30, [sp, #0x20]
00000000003727f0	add	x29, sp, #0x20
00000000003727f4	mov	x19, x1
00000000003727f8	mov	x20, x0
00000000003727fc	ldr	x0, [x0, #0x70]
0000000000372800	cbz	x0, 0x372818
0000000000372804	bl	__ZNK4Page16GetCurrentSplineEv
0000000000372808	cmp	x0, x20
000000000037280c	b.ne	0x372818
0000000000372810	mov	x0, x19
0000000000372814	bl	__Z13SetCurObjBoldb
0000000000372818	ldrb	w8, [x20, #0x128]
000000000037281c	cmp	w8, #0x0
0000000000372820	cset	w8, ne
0000000000372824	cmp	w8, w19
0000000000372828	b.eq	0x372878
000000000037282c	mov	x0, x20
0000000000372830	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000372834	tbnz	w0, #0x0, 0x372864
0000000000372838	mov	w0, #0x68
000000000037283c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000372840	mov	x21, x0
0000000000372844	mov	x1, x20
0000000000372848	bl	__ZN14UndoSplineTypeC1EP8CDSpline
000000000037284c	ldr	x8, [x20]
0000000000372850	ldr	x8, [x8, #0x1c8]
0000000000372854	mov	x0, x20
0000000000372858	mov	x1, x21
000000000037285c	mov	w2, #0x1
0000000000372860	blr	x8
0000000000372864	ldr	x8, [x20]
0000000000372868	ldr	x8, [x8, #0xb0]
000000000037286c	mov	x0, x20
0000000000372870	blr	x8
0000000000372874	strb	w19, [x20, #0x128]
0000000000372878	ldp	x29, x30, [sp, #0x20]
000000000037287c	ldp	x20, x19, [sp, #0x10]
0000000000372880	ldp	x22, x21, [sp], #0x30
0000000000372884	ret
0000000000372888	mov	x19, x0
000000000037288c	mov	x0, x21
0000000000372890	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000372894	mov	x0, x19
0000000000372898	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::SetShadowed(bool)`

- **符号原名**：`__ZN8CDSpline11SetShadowedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
0000000000373ca0	stp	x22, x21, [sp, #-0x30]!
0000000000373ca4	stp	x20, x19, [sp, #0x10]
0000000000373ca8	stp	x29, x30, [sp, #0x20]
0000000000373cac	add	x29, sp, #0x20
0000000000373cb0	mov	x19, x1
0000000000373cb4	mov	x20, x0
0000000000373cb8	ldr	x0, [x0, #0x70]
0000000000373cbc	cbz	x0, 0x373cd4
0000000000373cc0	bl	__ZNK4Page16GetCurrentSplineEv
0000000000373cc4	cmp	x0, x20
0000000000373cc8	b.ne	0x373cd4
0000000000373ccc	mov	x0, x19
0000000000373cd0	bl	__Z17SetCurObjShadowedb
0000000000373cd4	ldrb	w8, [x20, #0x12d]
0000000000373cd8	cmp	w8, #0x0
0000000000373cdc	cset	w8, ne
0000000000373ce0	cmp	w8, w19
0000000000373ce4	b.eq	0x373d34
0000000000373ce8	mov	x0, x20
0000000000373cec	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000373cf0	tbnz	w0, #0x0, 0x373d20
0000000000373cf4	mov	w0, #0x68
0000000000373cf8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000373cfc	mov	x21, x0
0000000000373d00	mov	x1, x20
0000000000373d04	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000373d08	ldr	x8, [x20]
0000000000373d0c	ldr	x8, [x8, #0x1c8]
0000000000373d10	mov	x0, x20
0000000000373d14	mov	x1, x21
0000000000373d18	mov	w2, #0x1
0000000000373d1c	blr	x8
0000000000373d20	ldr	x8, [x20]
0000000000373d24	ldr	x8, [x8, #0xb0]
0000000000373d28	mov	x0, x20
0000000000373d2c	blr	x8
0000000000373d30	strb	w19, [x20, #0x12d]
0000000000373d34	ldp	x29, x30, [sp, #0x20]
0000000000373d38	ldp	x20, x19, [sp, #0x10]
0000000000373d3c	ldp	x22, x21, [sp], #0x30
0000000000373d40	ret
0000000000373d44	mov	x19, x0
0000000000373d48	mov	x0, x21
0000000000373d4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000373d50	mov	x0, x19
0000000000373d54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::FlipHead()`

- **符号原名**：`__ZN8CDSpline8FlipHeadEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000003735e8	stp	x20, x19, [sp, #-0x20]!
00000000003735ec	stp	x29, x30, [sp, #0x10]
00000000003735f0	add	x29, sp, #0x10
00000000003735f4	mov	x19, x0
00000000003735f8	bl	__ZNK8CDObject14IsUndoDisabledEv
00000000003735fc	tbnz	w0, #0x0, 0x37362c
0000000000373600	mov	w0, #0x68
0000000000373604	bl	0x5759bc ; symbol stub for: __Znwm
0000000000373608	mov	x20, x0
000000000037360c	mov	x1, x19
0000000000373610	bl	__ZN14UndoSplineTypeC1EP8CDSpline
0000000000373614	ldr	x8, [x19]
0000000000373618	ldr	x8, [x8, #0x1c8]
000000000037361c	mov	x0, x19
0000000000373620	mov	x1, x20
0000000000373624	mov	w2, #0x1
0000000000373628	blr	x8
000000000037362c	ldr	w8, [x19, #0xf4]
0000000000373630	cmp	w8, #0x4
0000000000373634	b.eq	0x373648
0000000000373638	cmp	w8, #0x3
000000000037363c	b.ne	0x373654
0000000000373640	mov	w8, #0x4
0000000000373644	b	0x37364c
0000000000373648	mov	w8, #0x3
000000000037364c	str	w8, [x19, #0xf4]
0000000000373650	b	0x373678
0000000000373654	ldr	w8, [x19, #0xf8]
0000000000373658	cmp	w8, #0x4
000000000037365c	b.eq	0x373670
0000000000373660	cmp	w8, #0x3
0000000000373664	b.ne	0x373678
0000000000373668	mov	w8, #0x4
000000000037366c	b	0x373674
0000000000373670	mov	w8, #0x3
0000000000373674	str	w8, [x19, #0xf8]
0000000000373678	ldp	x29, x30, [sp, #0x10]
000000000037367c	ldp	x20, x19, [sp], #0x20
0000000000373680	ret
0000000000373684	mov	x19, x0
0000000000373688	mov	x0, x20
000000000037368c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000373690	mov	x0, x19
0000000000373694	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSpline::ChemistryChanged()`

- **符号原名**：`__ZN8CDSpline16ChemistryChangedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000003712d8	sub	sp, sp, #0x30
00000000003712dc	stp	x20, x19, [sp, #0x10]
00000000003712e0	stp	x29, x30, [sp, #0x20]
00000000003712e4	add	x29, sp, #0x20
00000000003712e8	ldr	x8, [x0, #0x70]
00000000003712ec	cbz	x8, 0x371374
00000000003712f0	mov	x19, x0
00000000003712f4	add	x0, x8, #0xc8
00000000003712f8	str	x19, [sp, #0x8]
00000000003712fc	add	x1, sp, #0x8
0000000000371300	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000371304	ldr	x8, [x19, #0x70]
0000000000371308	add	x8, x8, #0xd0
000000000037130c	cmp	x8, x0
0000000000371310	b.eq	0x371374
0000000000371314	mov	x0, x19
0000000000371318	mov	w1, #0x0
000000000037131c	bl	__ZNK8CDObject15RecalculateTagsEb
0000000000371320	ldr	x8, [x19, #0x68]
0000000000371324	cbnz	x8, 0x371340
0000000000371328	ldr	x8, [x19, #0x70]
000000000037132c	add	x0, x8, #0xd98
0000000000371330	str	x19, [sp, #0x8]
0000000000371334	add	x1, sp, #0x8
0000000000371338	add	x2, sp, #0x8
000000000037133c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000371340	ldr	x0, [x19, #0x30]
0000000000371344	cbz	x0, 0x37135c
0000000000371348	ldrb	w8, [x19, #0x12e]
000000000037134c	cbnz	w8, 0x37135c
0000000000371350	ldr	x8, [x0]
0000000000371354	ldr	x8, [x8, #0x348]
0000000000371358	blr	x8
000000000037135c	ldr	x8, [x19, #0x70]
0000000000371360	add	x0, x8, #0x518
0000000000371364	bl	__ZNK12CdAllObjects19InvalidateChemistryEv
0000000000371368	ldr	x8, [x19, #0x70]
000000000037136c	add	x0, x8, #0x2b8
0000000000371370	bl	__ZNK13CdLassoedOnly19InvalidateChemistryEv
0000000000371374	ldp	x29, x30, [sp, #0x20]
0000000000371378	ldp	x20, x19, [sp, #0x10]
000000000037137c	add	sp, sp, #0x30
0000000000371380	ret
```

