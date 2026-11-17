# 类反汇编规范：`CDArrow`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：101

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDArrow::GetApparentDirection() const` | 23 | Medium |
| `CDArrow::GetApparentTailPoint() const` | 26 | Medium |
| `CDArrow::GetApparentStartPoint() const` | 31 | Medium |
| `CDArrow::GetApparentEndPoint() const` | 31 | Medium |
| `CDArrow::CDArrow(Page const*)` | 35 | Complex |
| `CDArrow::Init()` | 22 | Medium |
| `CDArrow::CDArrow(Page const*)` | 1 | Trivial/Inline |
| `CDArrow::~CDArrow()` | 20 | Medium |
| `CDArrow::~CDArrow()` | 1 | Trivial/Inline |
| `CDArrow::~CDArrow()` | 5 | Medium |
| `CDArrow::GetOwnBounds() const` | 13 | Medium |
| `CDArrow::SetFilled(bool)` | 52 | Complex |
| `CDArrow::SetShaded(bool)` | 52 | Complex |
| `CDArrow::SetFadePercent(double)` | 39 | Complex |
| `CDArrow::SetArcAngle(double)` | 34 | Complex |
| `CDArrow::SetHeadPositionStart(CDXArrowHeadPosition)` | 73 | Complex |
| `CDArrow::SetHeadPositionTail(CDXArrowHeadPosition)` | 78 | Complex |
| `CDArrow::SetArrowHeadType(CDXArrowHeadType)` | 34 | Complex |
| `CDArrow::SetHeadSize(double)` | 34 | Complex |
| `CDArrow::SetHeadCenterSize(double)` | 34 | Complex |
| `CDArrow::SetHeadWidth(double)` | 34 | Complex |
| `CDArrow::SetShaftSpacing(double)` | 44 | Complex |
| `CDArrow::SetEquilibriumRatio(double)` | 34 | Complex |
| `CDArrow::ApplySubtype(ArrowType)` | 451 | Complex |
| `CDArrow::IsEquilibrium() const` | 20 | Medium |
| `CDArrow::SetPos(cs::PointTemplate3D<double> const&)` | 54 | Complex |
| `CDArrow::SetStartAndEnd(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 262 | Complex |
| `CDArrow::Validate() const` | 807 | Complex |
| `CDArrow::ComputeHeadPoly() const` | 2011 | Complex |
| `CDArrow::GetTailPoint() const` | 102 | Complex |
| `CDArrow::GetTailBase() const` | 189 | Complex |
| `CDArrow::GetHeadBase() const` | 33 | Complex |
| `CDArrow::GetHeadBarb(bool) const` | 214 | Complex |
| `CDArrow::GetTailBarb(bool) const` | 206 | Complex |
| `CDArrow::GetMidPoint() const` | 303 | Complex |
| `CDArrow::CalcBlockArrowSplines() const` | 1289 | Complex |
| `CDArrow::AlignWithTarget(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 197 | Complex |
| `CDArrow::Invalidate() const` | 40 | Complex |
| `CDArrow::GetSubObjectHitPoint(int) const` | 326 | Complex |
| `CDArrow::ComputeHeadSize(int, cs::PointTemplate3D<double>)` | 610 | Complex |
| `CDArrow::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const` | 402 | Complex |
| `CDArrow::GetEquilibriumAdjustmentPoints(cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&) const` | 110 | Complex |
| `CDArrow::SetPaletteTool() const` | 20 | Medium |
| `CDArrow::GetSubtype() const` | 571 | Complex |
| `CDArrow::ValidSetting(CDXDatumID) const` | 8 | Medium |
| `CDArrow::Near(cs::PointTemplate3D<double> const&) const` | 405 | Complex |
| `CDArrow::GetCurvedEquilibriumSubarrows(CDArrow&, CDArrow&) const` | 343 | Complex |
| `CDArrow::IsInPolygon(CwPoly const&) const` | 39 | Complex |
| `CDArrow::GetShaftEnd(bool, bool) const` | 306 | Complex |
| `CDArrow::HighlightObject(ObjectHighlighterBase const&) const` | 53 | Complex |
| `CDArrow::HighlightError(ObjectHighlighterBase const&) const` | 39 | Complex |
| `CDArrow::OnMouseEnter()` | 21 | Medium |
| `CDArrow::IsHitByTool(ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 26 | Medium |
| `CDArrow::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const` | 189 | Complex |
| `CDArrow::SnapWhenDragging(cs::PointTemplate3D<double> const&) const` | 155 | Complex |
| `CDArrow::OnChemistryChange(CDObject const*)` | 76 | Complex |
| `CDArrow::SetStartAndTail(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 98 | Complex |
| `CDArrow::SetBold(bool, bool)` | 70 | Complex |
| `CDArrow::SetDashed(bool)` | 45 | Complex |
| `CDArrow::SetDotted(bool)` | 45 | Complex |
| `CDArrow::SetShadowed(bool)` | 36 | Complex |
| `CDArrow::SetWavy(bool)` | 56 | Complex |
| `CDArrow::SetNoGo(CDXNoGoType)` | 57 | Complex |
| `CDArrow::SetDefaultHeadSize()` | 19 | Medium |
| `CDArrow::SetDipole(bool)` | 67 | Complex |
| `CDArrow::SetFaded(bool)` | 32 | Medium |
| `CDArrow::FinalizeRemovalFromPage()` | 29 | Medium |
| `CDArrow::AddToPage(Page&)` | 4 | Trivial/Inline |
| `CDArrow::GetSubObjectHit(cs::PointTemplate3D<double> const&) const` | 539 | Complex |
| `CDArrow::DrawGraphic(CwPortBase&) const` | 1861 | Complex |
| `CDArrow::DrawBlockArrow(CwPortBase&) const` | 108 | Complex |
| `CDArrow::DrawCurvedEquilibriumArrows(CwPortBase&) const` | 96 | Complex |
| `CDArrow::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)` | 159 | Complex |
| `CDArrow::FlipHead()` | 29 | Medium |
| `CDArrow::Flatten()` | 21 | Medium |
| `CDArrow::Transform(cs::MatrixTemplate2D<double> const&)` | 73 | Complex |
| `CDArrow::Transform(cs::MatrixTemplate3D<double> const&)` | 91 | Complex |
| `CDArrow::GetArc(cs::PointTemplate3D<double> const&) const` | 583 | Complex |
| `CDArrow::SetFillType(CDXFillType const&)` | 34 | Complex |
| `CDArrow::GetBlockHeadBarb(bool) const` | 151 | Complex |
| `CDArrow::GetBlockTailBarb(bool) const` | 154 | Complex |
| `CDArrow::HighlightLinkedObjects(ObjectHighlighterBase const&) const` | 27 | Medium |
| `CDArrow::UnHighlightLinkedObjects() const` | 24 | Medium |
| `CDArrow::InvalidateChildHighlighting() const` | 74 | Complex |
| `CDArrow::DrawChildHighlightObjects(ObjectHighlighterBase const&) const` | 114 | Complex |
| `CDArrow::ReadCDX(CDXGraphicObject const*, FontConversionTable&)` | 238 | Complex |
| `CDArrow::WriteCDXSuperseded(CdSelection const&, int&) const` | 364 | Complex |
| `CDArrow::WriteCDX(CdSelection const&, int&) const` | 42 | Complex |
| `CDArrow::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const` | 265 | Complex |
| `CDArrow::IsStraightWithHead(ArrowType)` | 23 | Medium |
| `CDArrow::GetDescription() const` | 25 | Medium |
| `CDArrow::CreateUndoDeleteObject()` | 24 | Medium |
| `CDArrow::CanRotate() const` | 9 | Medium |
| `CDArrow::CanScale() const` | 9 | Medium |
| `CDArrow::CanBeFlattened() const` | 9 | Medium |
| `CDArrow::CanBeInFragment() const` | 4 | Trivial/Inline |
| `CDArrow::GetPos() const` | 6 | Medium |
| `CDArrow::WillDrawWithGraphic() const` | 2 | Trivial/Inline |
| `CDArrow::CanRotate3D() const` | 9 | Medium |
| `CDArrow::Select()` | 1 | Trivial/Inline |
| `CDArrow::MakeSquareWhenTransforming() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDArrow::ComputeHeadPoly() const`

- **符号原名**：`__ZNK7CDArrow15ComputeHeadPolyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：2011 行

```asm
0000000000293aa4	stp	d15, d14, [sp, #-0x90]!
0000000000293aa8	stp	d13, d12, [sp, #0x10]
0000000000293aac	stp	d11, d10, [sp, #0x20]
0000000000293ab0	stp	d9, d8, [sp, #0x30]
0000000000293ab4	stp	x28, x27, [sp, #0x40]
0000000000293ab8	stp	x24, x23, [sp, #0x50]
0000000000293abc	stp	x22, x21, [sp, #0x60]
0000000000293ac0	stp	x20, x19, [sp, #0x70]
0000000000293ac4	stp	x29, x30, [sp, #0x80]
0000000000293ac8	add	x29, sp, #0x80
0000000000293acc	sub	sp, sp, #0x180
0000000000293ad0	ldr	d0, [x0, #0x168]
0000000000293ad4	fcmp	d0, #0.0
0000000000293ad8	b.eq	0x295850
0000000000293adc	mov	x19, x0
0000000000293ae0	ldr	w8, [x0, #0x150]
0000000000293ae4	cmp	w8, #0x1
0000000000293ae8	b.ne	0x293af8
0000000000293aec	ldr	w8, [x19, #0x154]
0000000000293af0	cmp	w8, #0x1
0000000000293af4	b.eq	0x295850
0000000000293af8	ldr	d0, [x19, #0x170]
0000000000293afc	fcmp	d0, #0.0
0000000000293b00	b.eq	0x295850
0000000000293b04	sub	x0, x29, #0x90
0000000000293b08	mov	x1, x19
0000000000293b0c	bl	__ZN12UndoDisablerC1EPK8CDObject
0000000000293b10	ldr	d10, [x19, #0x168]
0000000000293b14	fcmp	d10, #0.0
0000000000293b18	b.eq	0x293b48
0000000000293b1c	ldr	w8, [x19, #0x150]
0000000000293b20	sub	w8, w8, #0x2
0000000000293b24	cmp	w8, #0x2
0000000000293b28	b.hi	0x293b48
0000000000293b2c	mov	w0, #0x48
0000000000293b30	bl	0x5759bc ; symbol stub for: __Znwm
0000000000293b34	mov	x20, x0
0000000000293b38	mov	x1, x19
0000000000293b3c	bl	__ZN11CDArrowHeadC2EPK7CDArrow
0000000000293b40	str	x20, [x19, #0x1f0]
0000000000293b44	ldr	d10, [x19, #0x168]
0000000000293b48	fcmp	d10, #0.0
0000000000293b4c	b.eq	0x293b88
0000000000293b50	ldr	w8, [x19, #0x150]
0000000000293b54	cmp	w8, #0x1
0000000000293b58	ldr	w9, [x19, #0x154]
0000000000293b5c	ccmp	w9, #0x1, #0x0, eq
0000000000293b60	cset	w8, ne
0000000000293b64	sub	w10, w9, #0x3
0000000000293b68	cmp	w10, #0x2
0000000000293b6c	cset	w10, lo
0000000000293b70	and	w10, w8, w10
0000000000293b74	cmp	w9, #0x2
0000000000293b78	cset	w9, eq
0000000000293b7c	tbnz	w10, #0x0, 0x293b9c
0000000000293b80	and	w8, w8, w9
0000000000293b84	tbnz	w8, #0x0, 0x293b9c
0000000000293b88	ldrb	w8, [x19, #0x19c]
0000000000293b8c	cbz	w8, 0x293bb8
0000000000293b90	ldr	d0, [x19, #0x160]
0000000000293b94	fcmp	d0, #0.0
0000000000293b98	b.ne	0x293bb8
0000000000293b9c	mov	w0, #0x48
0000000000293ba0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000293ba4	mov	x20, x0
0000000000293ba8	mov	x1, x19
0000000000293bac	bl	__ZN11CDArrowHeadC2EPK7CDArrow
0000000000293bb0	str	x20, [x19, #0x1f8]
0000000000293bb4	ldr	d10, [x19, #0x168]
0000000000293bb8	mov	x0, x19
0000000000293bbc	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000293bc0	fmov	d8, d0
0000000000293bc4	ldr	d11, [x19, #0x170]
0000000000293bc8	mov	x0, x19
0000000000293bcc	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000293bd0	fmov	d9, d0
0000000000293bd4	mov	x0, x19
0000000000293bd8	bl	__ZNK8CDObject8GetScaleEv
0000000000293bdc	add	x23, x19, #0x1a8
0000000000293be0	fabs	d0, d10
0000000000293be4	fmul	d0, d0, d8
0000000000293be8	fabs	d1, d11
0000000000293bec	fmul	d8, d1, d9
0000000000293bf0	ldr	d1, [x0, #0x8]
0000000000293bf4	fmov	d2, #8.00000000
0000000000293bf8	fmul	d1, d1, d2
0000000000293bfc	fcmp	d0, d1
0000000000293c00	fcsel	d2, d1, d0, mi
0000000000293c04	ldr	d0, [x19, #0x160]
0000000000293c08	add	x21, x19, #0x1a0
0000000000293c0c	add	x20, x23, #0x10
0000000000293c10	stp	d2, d0, [sp, #0x70]
0000000000293c14	fcmp	d0, #0.0
0000000000293c18	b.eq	0x2940d0
0000000000293c1c	mov	x0, x21
0000000000293c20	mov	x1, x20
0000000000293c24	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
0000000000293c28	fmov	d10, d0
0000000000293c2c	adrp	x0, 898 ; 0x615000
0000000000293c30	add	x0, x0, #0x2ed ; literal pool for: "tolerance"
0000000000293c34	bl	__Z13GetPrefDoublePKc
0000000000293c38	str	d0, [sp, #0x98]
0000000000293c3c	adrp	x8, 760 ; 0x58b000
0000000000293c40	ldr	d1, [x8, #0x5e0]
0000000000293c44	ldr	d0, [sp, #0x78]
0000000000293c48	str	d1, [sp, #0xc0]
0000000000293c4c	fmul	d0, d0, d1
0000000000293c50	fmov	d1, #3.00000000
0000000000293c54	fdiv	d0, d0, d1
0000000000293c58	str	d0, [sp, #0xb0]
0000000000293c5c	fmul	d0, d8, d8
0000000000293c60	fmov	d1, #-0.25000000
0000000000293c64	fmul	d0, d0, d1
0000000000293c68	fmadd	d0, d10, d10, d0
0000000000293c6c	movi	d1, #0000000000000000
0000000000293c70	fmaxnm	d0, d0, d1
0000000000293c74	fsqrt	d0, d0
0000000000293c78	str	d0, [sp, #0x68]
0000000000293c7c	ldr	x8, [x19, #0x1f0]
0000000000293c80	adrp	x24, 760 ; 0x58b000
0000000000293c84	str	d8, [sp, #0xa0]
0000000000293c88	cbz	x8, 0x293ea0
0000000000293c8c	ldr	d9, [sp, #0xb0]
0000000000293c90	fabs	d10, d9
0000000000293c94	fmov	d0, #0.50000000
0000000000293c98	fmul	d0, d8, d0
0000000000293c9c	ldr	d1, [sp, #0x68]
0000000000293ca0	bl	0x575b54 ; symbol stub for: _atan2
0000000000293ca4	fadd	d0, d0, d0
0000000000293ca8	fneg	d1, d0
0000000000293cac	fcmp	d9, #0.0
0000000000293cb0	fcsel	d0, d1, d0, mi
0000000000293cb4	fcmp	d0, d10
0000000000293cb8	fcsel	d0, d10, d0, gt
0000000000293cbc	movi	d1, #0000000000000000
0000000000293cc0	fmax	d14, d0, d1
0000000000293cc4	movi	d9, #0000000000000000
0000000000293cc8	mov	x0, x19
0000000000293ccc	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000293cd0	ldr	x0, [x19, #0x148]
0000000000293cd4	sub	x8, x29, #0xb0
0000000000293cd8	mov	x1, x20
0000000000293cdc	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000293ce0	str	d9, [sp, #0x80]
0000000000293ce4	fmov	d9, d10
0000000000293ce8	ldp	d8, d15, [x29, #-0xb0]
0000000000293cec	fneg	d0, d14
0000000000293cf0	ldr	d1, [sp, #0xb0]
0000000000293cf4	fcmp	d1, #0.0
0000000000293cf8	fcsel	d0, d0, d14, mi
0000000000293cfc	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000293d00	fmov	d11, d0
0000000000293d04	fmov	d12, d1
0000000000293d08	mov	x0, x19
0000000000293d0c	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000293d10	ldr	x0, [x19, #0x148]
0000000000293d14	sub	x8, x29, #0xb0
0000000000293d18	mov	x1, x20
0000000000293d1c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000293d20	ldp	d10, d13, [x29, #-0xb0]
0000000000293d24	mov	x0, x19
0000000000293d28	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000293d2c	ldr	x22, [x19, #0x140]
0000000000293d30	mov	x0, x19
0000000000293d34	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000293d38	ldr	x0, [x19, #0x148]
0000000000293d3c	sub	x8, x29, #0xf0
0000000000293d40	mov	x1, x21
0000000000293d44	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000293d48	movi	d6, #0000000000000000
0000000000293d4c	fsub	d0, d6, d8
0000000000293d50	fsub	d1, d6, d15
0000000000293d54	fneg	d2, d11
0000000000293d58	fmul	d3, d11, d6
0000000000293d5c	fsub	d4, d12, d3
0000000000293d60	fmadd	d5, d12, d6, d11
0000000000293d64	fnmsub	d6, d12, d6, d11
0000000000293d68	fadd	d3, d12, d3
0000000000293d6c	fmul	d2, d1, d2
0000000000293d70	fmadd	d2, d12, d0, d2
0000000000293d74	fmul	d0, d11, d0
0000000000293d78	fmadd	d0, d12, d1, d0
0000000000293d7c	fadd	d1, d2, d10
0000000000293d80	fadd	d0, d0, d13
0000000000293d84	ldp	d2, d7, [x29, #-0xf0]
0000000000293d88	fmul	d6, d6, d7
0000000000293d8c	fmadd	d4, d4, d2, d6
0000000000293d90	fadd	d1, d1, d4
0000000000293d94	fmul	d3, d3, d7
0000000000293d98	fmadd	d2, d5, d2, d3
0000000000293d9c	fadd	d0, d0, d2
0000000000293da0	stp	d1, d0, [x29, #-0xd0]
0000000000293da4	ldur	d0, [x29, #-0xe0]
0000000000293da8	stur	d0, [x29, #-0xc0]
0000000000293dac	sub	x8, x29, #0xb0
0000000000293db0	sub	x1, x29, #0xd0
0000000000293db4	mov	x0, x22
0000000000293db8	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000293dbc	ldr	x8, [x19, #0x1f0]
0000000000293dc0	ldur	q0, [x29, #-0xb0]
0000000000293dc4	stur	q0, [x8, #0x8]
0000000000293dc8	ldur	d0, [x29, #-0xa0]
0000000000293dcc	str	d0, [x8, #0x18]
0000000000293dd0	ldp	d0, d1, [x8, #0x8]
0000000000293dd4	ldp	d3, d2, [x19, #0x1a0]
0000000000293dd8	fcmp	d0, d3
0000000000293ddc	b.ne	0x293df4
0000000000293de0	fabd	d0, d1, d2
0000000000293de4	ldr	d8, [sp, #0xa0]
0000000000293de8	fmov	d10, d9
0000000000293dec	ldr	d9, [sp, #0x80]
0000000000293df0	b	0x293e24
0000000000293df4	fcmp	d1, d2
0000000000293df8	ldr	d8, [sp, #0xa0]
0000000000293dfc	fmov	d10, d9
0000000000293e00	ldr	d9, [sp, #0x80]
0000000000293e04	b.ne	0x293e10
0000000000293e08	fabd	d0, d0, d3
0000000000293e0c	b	0x293e24
0000000000293e10	fsub	d0, d3, d0
0000000000293e14	fsub	d1, d2, d1
0000000000293e18	fmul	d1, d1, d1
0000000000293e1c	fmadd	d0, d0, d0, d1
0000000000293e20	fsqrt	d0, d0
0000000000293e24	fcmp	d0, d8
0000000000293e28	b.le	0x293e50
0000000000293e2c	fadd	d1, d14, d9
0000000000293e30	fmov	d2, #-0.50000000
0000000000293e34	fmul	d1, d1, d2
0000000000293e38	fadd	d1, d14, d1
0000000000293e3c	ldr	d2, [sp, #0xc0]
0000000000293e40	fmin	d1, d1, d2
0000000000293e44	fneg	d1, d1
0000000000293e48	fmov	d10, d14
0000000000293e4c	b	0x293e74
0000000000293e50	movi	d1, #0000000000000000
0000000000293e54	b.pl	0x293e74
0000000000293e58	fadd	d1, d10, d14
0000000000293e5c	fmov	d2, #0.50000000
0000000000293e60	fmul	d1, d1, d2
0000000000293e64	fsub	d1, d1, d14
0000000000293e68	ldr	d2, [sp, #0xc0]
0000000000293e6c	fmin	d1, d1, d2
0000000000293e70	fmov	d9, d14
0000000000293e74	fadd	d14, d14, d1
0000000000293e78	fabd	d0, d0, d8
0000000000293e7c	ldr	d2, [sp, #0x98]
0000000000293e80	fcmp	d0, d2
0000000000293e84	fccmp	d14, d9, #0x4, gt
0000000000293e88	fccmp	d14, d10, #0x0, gt
; ... (truncated 1761 instructions)
```

### `CDArrow::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK7CDArrow11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1861 行

```asm
000000000029d0ac	stp	d15, d14, [sp, #-0x80]!
000000000029d0b0	stp	d13, d12, [sp, #0x10]
000000000029d0b4	stp	d11, d10, [sp, #0x20]
000000000029d0b8	stp	d9, d8, [sp, #0x30]
000000000029d0bc	stp	x24, x23, [sp, #0x40]
000000000029d0c0	stp	x22, x21, [sp, #0x50]
000000000029d0c4	stp	x20, x19, [sp, #0x60]
000000000029d0c8	stp	x29, x30, [sp, #0x70]
000000000029d0cc	add	x29, sp, #0x70
000000000029d0d0	sub	sp, sp, #0x520
000000000029d0d4	ldrb	w8, [x0, #0x3c]
000000000029d0d8	cbz	w8, 0x29ebf8
000000000029d0dc	mov	x19, x1
000000000029d0e0	mov	x20, x0
000000000029d0e4	ldrb	w8, [x0, #0x190]
000000000029d0e8	cbz	w8, 0x29d0f8
000000000029d0ec	mov	x0, x20
000000000029d0f0	bl	__ZNK8CDObject14GetPropBoldWidEv
000000000029d0f4	b	0x29d114
000000000029d0f8	ldrb	w8, [x20, #0x192]
000000000029d0fc	cbz	w8, 0x29d10c
000000000029d100	mov	x0, x20
000000000029d104	bl	__ZNK8CDObject20GetPropDottedLineWidEv
000000000029d108	b	0x29d114
000000000029d10c	mov	x0, x20
000000000029d110	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029d114	fmov	d14, d0
000000000029d118	sub	x0, x29, #0x90
000000000029d11c	mov	x1, x19
000000000029d120	bl	__ZN15PenStateRestoreC1EP10CwPortBase
000000000029d124	ldr	x8, [x19]
000000000029d128	ldr	x8, [x8, #0x138]
000000000029d12c	mov	x0, x19
000000000029d130	mov	w1, #0x1
000000000029d134	blr	x8
000000000029d138	ldr	x8, [x20]
000000000029d13c	ldr	x9, [x8, #0x3c0]
000000000029d140	add	x8, sp, #0x110
000000000029d144	mov	x0, x20
000000000029d148	blr	x9
000000000029d14c	ldrb	w2, [x20, #0x3b]
000000000029d150	add	x1, sp, #0x110
000000000029d154	mov	x0, x19
000000000029d158	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
000000000029d15c	ldr	x8, [x20]
000000000029d160	ldr	x8, [x8, #0xb8]
000000000029d164	mov	x0, x20
000000000029d168	blr	x8
000000000029d16c	add	x23, x20, #0x1a8
000000000029d170	ldr	d0, [x20, #0x180]
000000000029d174	fcmp	d0, #0.0
000000000029d178	b.eq	0x29d210
000000000029d17c	ldr	d1, [x20, #0x168]
000000000029d180	fcmp	d1, #0.0
000000000029d184	b.eq	0x29d1c0
000000000029d188	ldr	w8, [x20, #0x150]
000000000029d18c	sub	w8, w8, #0x3
000000000029d190	cmp	w8, #0x1
000000000029d194	b.hi	0x29d1c0
000000000029d198	ldr	w8, [x20, #0x154]
000000000029d19c	sub	w8, w8, #0x3
000000000029d1a0	cmp	w8, #0x1
000000000029d1a4	b.hi	0x29d1c0
000000000029d1a8	ldr	d2, [x20, #0x188]
000000000029d1ac	fcmp	d2, #0.0
000000000029d1b0	b.eq	0x29d1c0
000000000029d1b4	fcmp	d0, #0.0
000000000029d1b8	b.gt	0x29d1e0
000000000029d1bc	b	0x29d2c8
000000000029d1c0	ldr	w8, [x20, #0x158]
000000000029d1c4	orr	w8, w8, #0x2
000000000029d1c8	cmp	w8, #0x3
000000000029d1cc	b.ne	0x29d4d8
000000000029d1d0	fcmp	d0, #0.0
000000000029d1d4	b.le	0x29d2c8
000000000029d1d8	fcmp	d1, #0.0
000000000029d1dc	b.eq	0x29d214
000000000029d1e0	ldr	w8, [x20, #0x150]
000000000029d1e4	sub	w8, w8, #0x3
000000000029d1e8	cmp	w8, #0x1
000000000029d1ec	b.hi	0x29d214
000000000029d1f0	ldr	w8, [x20, #0x154]
000000000029d1f4	sub	w8, w8, #0x3
000000000029d1f8	cmp	w8, #0x1
000000000029d1fc	b.hi	0x29d214
000000000029d200	ldr	d0, [x20, #0x188]
000000000029d204	fcmp	d0, #0.0
000000000029d208	b.ne	0x29d2c8
000000000029d20c	b	0x29d214
000000000029d210	b.le	0x29d2c8
000000000029d214	ldr	w8, [x20, #0x158]
000000000029d218	cmp	w8, #0x3
000000000029d21c	b.ne	0x29d2c8
000000000029d220	add	x8, sp, #0x110
000000000029d224	mov	x0, x20
000000000029d228	bl	__ZNK7CDArrow12GetTailPointEv
000000000029d22c	ldr	d0, [x20, #0x1a0]
000000000029d230	ldr	d1, [sp, #0x110]
000000000029d234	fsub	d1, d1, d0
000000000029d238	fcmp	d1, d14
000000000029d23c	b.pl	0x29d268
000000000029d240	fneg	d0, d14
000000000029d244	fcmp	d1, d0
000000000029d248	b.le	0x29d268
000000000029d24c	ldr	d1, [x20, #0x1a8]
000000000029d250	ldr	d2, [sp, #0x118]
000000000029d254	fsub	d1, d2, d1
000000000029d258	fcmp	d1, d14
000000000029d25c	b.pl	0x29d268
000000000029d260	fcmp	d1, d0
000000000029d264	b.gt	0x29ebf0
000000000029d268	add	x8, sp, #0x110
000000000029d26c	mov	x0, x20
000000000029d270	bl	__ZNK7CDArrow12GetTailPointEv
000000000029d274	ldr	d0, [x20, #0x1a0]
000000000029d278	ldr	d1, [sp, #0x110]
000000000029d27c	fsub	d2, d1, d0
000000000029d280	ldr	q0, [x23]
000000000029d284	add	x8, sp, #0x19
000000000029d288	ldur	q1, [x8, #0xff]
000000000029d28c	fsub.2d	v3, v1, v0
000000000029d290	fmul.2d	v0, v3, v3
000000000029d294	fmadd	d0, d2, d2, d0
000000000029d298	mov	d1, v3[1]
000000000029d29c	fmla.d	d0, d1, v3[1]
000000000029d2a0	fsqrt	d0, d0
000000000029d2a4	adrp	x8, 747 ; 0x588000
000000000029d2a8	ldr	d1, [x8, #0x3a0]
000000000029d2ac	fcmp	d0, d1
000000000029d2b0	b.le	0x29d4e8
000000000029d2b4	dup.2d	v1, v0[0]
000000000029d2b8	fdiv.2d	v3, v3, v1
000000000029d2bc	str	q3, [sp, #0x50]
000000000029d2c0	fdiv	d2, d2, d0
000000000029d2c4	b	0x29d4ec
000000000029d2c8	ldr	d0, [x20, #0x160]
000000000029d2cc	fcmp	d0, #0.0
000000000029d2d0	b.eq	0x29d438
000000000029d2d4	ldr	q0, [x20, #0x1a0]
000000000029d2d8	stur	q0, [x29, #-0xb0]
000000000029d2dc	ldr	d0, [x20, #0x1b0]
000000000029d2e0	stur	d0, [x29, #-0xa0]
000000000029d2e4	sub	x8, x29, #0xf0
000000000029d2e8	mov	x0, x20
000000000029d2ec	bl	__ZNK7CDArrow12GetTailPointEv
000000000029d2f0	ldp	d8, d9, [x29, #-0xb0]
000000000029d2f4	ldp	d10, d11, [x29, #-0xf0]
000000000029d2f8	ldur	d12, [x29, #-0xa0]
000000000029d2fc	ldur	d13, [x29, #-0xe0]
000000000029d300	mov	x0, x20
000000000029d304	bl	__ZNK8CDObject8GetScaleEv
000000000029d308	fsub	d10, d8, d10
000000000029d30c	fsub	d11, d9, d11
000000000029d310	fsub	d9, d12, d13
000000000029d314	fmul	d0, d11, d11
000000000029d318	fmadd	d0, d10, d10, d0
000000000029d31c	fmadd	d0, d9, d9, d0
000000000029d320	fsqrt	d0, d0
000000000029d324	adrp	x8, 747 ; 0x588000
000000000029d328	ldr	d1, [x8, #0x3a0]
000000000029d32c	fcmp	d0, d1
000000000029d330	b.le	0x29d348
000000000029d334	ldr	d1, [x0, #0x8]
000000000029d338	fdiv	d0, d1, d0
000000000029d33c	fmul	d10, d10, d0
000000000029d340	fmul	d11, d11, d0
000000000029d344	fmul	d9, d9, d0
000000000029d348	ldr	d0, [x20, #0x168]
000000000029d34c	fcmp	d0, #0.0
000000000029d350	b.eq	0x29d39c
000000000029d354	ldr	w8, [x20, #0x150]
000000000029d358	sub	w8, w8, #0x2
000000000029d35c	cmp	w8, #0x2
000000000029d360	b.hi	0x29d39c
000000000029d364	ldr	w8, [x20, #0x158]
000000000029d368	cmp	w8, #0x3
000000000029d36c	b.eq	0x29d39c
000000000029d370	add	x8, sp, #0x110
000000000029d374	mov	x0, x20
000000000029d378	bl	__ZNK7CDArrow11GetHeadBaseEv
000000000029d37c	ldp	d0, d1, [sp, #0x110]
000000000029d380	fadd	d0, d10, d0
000000000029d384	fadd	d1, d11, d1
000000000029d388	ldr	d2, [sp, #0x120]
000000000029d38c	fadd	d2, d9, d2
000000000029d390	stp	d0, d1, [x29, #-0xb0]
000000000029d394	stur	d2, [x29, #-0xa0]
000000000029d398	ldr	d0, [x20, #0x168]
000000000029d39c	fcmp	d0, #0.0
000000000029d3a0	b.eq	0x29d410
000000000029d3a4	ldr	w8, [x20, #0x150]
000000000029d3a8	cmp	w8, #0x1
000000000029d3ac	ldr	w9, [x20, #0x154]
000000000029d3b0	ccmp	w9, #0x1, #0x0, eq
000000000029d3b4	cset	w8, ne
000000000029d3b8	sub	w10, w9, #0x3
000000000029d3bc	cmp	w10, #0x2
000000000029d3c0	cset	w10, lo
000000000029d3c4	and	w10, w8, w10
000000000029d3c8	cmp	w9, #0x2
000000000029d3cc	cset	w9, eq
000000000029d3d0	tbnz	w10, #0x0, 0x29d3dc
000000000029d3d4	and	w8, w8, w9
000000000029d3d8	cbz	w8, 0x29d410
000000000029d3dc	ldr	w8, [x20, #0x158]
000000000029d3e0	cmp	w8, #0x3
000000000029d3e4	b.eq	0x29d410
000000000029d3e8	add	x8, sp, #0x110
000000000029d3ec	mov	x0, x20
000000000029d3f0	bl	__ZNK7CDArrow11GetTailBaseEv
000000000029d3f4	ldp	d0, d1, [sp, #0x110]
000000000029d3f8	fsub	d0, d0, d10
000000000029d3fc	fsub	d1, d1, d11
000000000029d400	ldr	d2, [sp, #0x120]
000000000029d404	fsub	d2, d2, d9
000000000029d408	stp	d0, d1, [x29, #-0xf0]
000000000029d40c	stur	d2, [x29, #-0xe0]
000000000029d410	ldr	d8, [x20, #0x180]
000000000029d414	fcmp	d8, #0.0
000000000029d418	b.le	0x29d488
000000000029d41c	ldr	d0, [x20, #0x160]
000000000029d420	fcmp	d0, #0.0
000000000029d424	b.eq	0x29da9c
000000000029d428	mov	x0, x20
000000000029d42c	mov	x1, x19
000000000029d430	bl	__ZNK7CDArrow27DrawCurvedEquilibriumArrowsER10CwPortBase
000000000029d434	b	0x29e624
000000000029d438	ldr	d0, [x20, #0x168]
000000000029d43c	fcmp	d0, #0.0
000000000029d440	b.eq	0x29da50
000000000029d444	ldr	w8, [x20, #0x150]
000000000029d448	cmp	w8, #0x1
000000000029d44c	b.ne	0x29d464
000000000029d450	ldr	w8, [x20, #0x154]
000000000029d454	cmp	w8, #0x1
000000000029d458	b.ne	0x29d464
000000000029d45c	ldrb	w8, [x20, #0x191]
000000000029d460	cbnz	w8, 0x29da58
000000000029d464	ldr	w8, [x20, #0x150]
000000000029d468	cmp	w8, #0x1
000000000029d46c	b.ne	0x29e018
000000000029d470	ldr	w8, [x20, #0x154]
000000000029d474	cmp	w8, #0x1
000000000029d478	b.ne	0x29e018
000000000029d47c	ldrb	w8, [x20, #0x190]
000000000029d480	cbnz	w8, 0x29e444
000000000029d484	b	0x29e018
000000000029d488	ldrb	w8, [x20, #0x192]
000000000029d48c	cbz	w8, 0x29dbc4
000000000029d490	mov	x0, x20
; ... (truncated 1611 instructions)
```

### `CDArrow::CalcBlockArrowSplines() const`

- **符号原名**：`__ZNK7CDArrow21CalcBlockArrowSplinesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1289 行

```asm
0000000000296a6c	stp	d13, d12, [sp, #-0x70]!
0000000000296a70	stp	d11, d10, [sp, #0x10]
0000000000296a74	stp	d9, d8, [sp, #0x20]
0000000000296a78	stp	x24, x23, [sp, #0x30]
0000000000296a7c	stp	x22, x21, [sp, #0x40]
0000000000296a80	stp	x20, x19, [sp, #0x50]
0000000000296a84	stp	x29, x30, [sp, #0x60]
0000000000296a88	add	x29, sp, #0x60
0000000000296a8c	sub	sp, sp, #0x560
0000000000296a90	mov	x19, x0
0000000000296a94	add	x21, sp, #0xe0
0000000000296a98	ldr	d8, [x0, #0x160]
0000000000296a9c	add	x8, sp, #0x380
0000000000296aa0	fcmp	d8, #0.0
0000000000296aa4	b.eq	0x296cd0
0000000000296aa8	bl	__ZNK7CDArrow11GetHeadBaseEv
0000000000296aac	ldr	d0, [sp, #0x380]
0000000000296ab0	ldr	d2, [sp, #0x388]
0000000000296ab4	ldp	d1, d3, [x19, #0x1b8]
0000000000296ab8	fsub	d1, d0, d1
0000000000296abc	fsub	d0, d2, d3
0000000000296ac0	ldr	d2, [sp, #0x390]
0000000000296ac4	ldr	d3, [x19, #0x1c8]
0000000000296ac8	fsub	d2, d2, d3
0000000000296acc	fmul	d3, d0, d0
0000000000296ad0	fmadd	d3, d1, d1, d3
0000000000296ad4	fmadd	d3, d2, d2, d3
0000000000296ad8	fsqrt	d3, d3
0000000000296adc	adrp	x8, 754 ; 0x588000
0000000000296ae0	ldr	d11, [x8, #0x3a0]
0000000000296ae4	fcmp	d3, d11
0000000000296ae8	b.le	0x296af8
0000000000296aec	fdiv	d1, d1, d3
0000000000296af0	fdiv	d0, d0, d3
0000000000296af4	fdiv	d2, d2, d3
0000000000296af8	fcmp	d8, #0.0
0000000000296afc	fmov	d3, #1.00000000
0000000000296b00	fmov	d4, #-1.00000000
0000000000296b04	fcsel	d3, d4, d3, gt
0000000000296b08	fmul	d9, d3, d1
0000000000296b0c	fmul	d10, d3, d0
0000000000296b10	fmul	d8, d3, d2
0000000000296b14	ldr	d12, [x19, #0x180]
0000000000296b18	mov	x0, x19
0000000000296b1c	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000296b20	fmul	d1, d10, d10
0000000000296b24	fmadd	d1, d9, d9, d1
0000000000296b28	fmadd	d1, d8, d8, d1
0000000000296b2c	fsqrt	d1, d1
0000000000296b30	fcmp	d1, d11
0000000000296b34	b.le	0x296b54
0000000000296b38	fmov	d2, #0.50000000
0000000000296b3c	fmul	d2, d12, d2
0000000000296b40	fmul	d0, d2, d0
0000000000296b44	fdiv	d0, d0, d1
0000000000296b48	fmul	d9, d9, d0
0000000000296b4c	fmul	d10, d10, d0
0000000000296b50	fmul	d8, d8, d0
0000000000296b54	mov	x0, x19
0000000000296b58	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000296b5c	stp	xzr, xzr, [x29, #-0x78]
0000000000296b60	mov	w20, #0x3
0000000000296b64	stur	xzr, [x29, #-0x68]
0000000000296b68	add	x8, sp, #0x380
0000000000296b6c	mov	x0, x19
0000000000296b70	bl	__ZNK7CDArrow12GetTailPointEv
0000000000296b74	ldp	x8, x9, [x29, #-0x70]
0000000000296b78	cmp	x8, x9
0000000000296b7c	b.hs	0x296b9c
0000000000296b80	ldr	q0, [x21, #0x2a0]
0000000000296b84	str	q0, [x8]
0000000000296b88	ldr	d0, [sp, #0x390]
0000000000296b8c	str	d0, [x8, #0x10]
0000000000296b90	add	x8, x8, #0x18
0000000000296b94	stur	x8, [x29, #-0x70]
0000000000296b98	b	0x296ba8
0000000000296b9c	sub	x0, x29, #0x78
0000000000296ba0	add	x1, sp, #0x380
0000000000296ba4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000296ba8	subs	w20, w20, #0x1
0000000000296bac	b.ne	0x296b68
0000000000296bb0	ldr	d0, [x19, #0x168]
0000000000296bb4	fcmp	d0, #0.0
0000000000296bb8	b.eq	0x296c2c
0000000000296bbc	ldr	w9, [x19, #0x150]
0000000000296bc0	ldr	w8, [x19, #0x154]
0000000000296bc4	cmp	w8, #0x1
0000000000296bc8	ccmp	w9, #0x1, #0x0, eq
0000000000296bcc	b.eq	0x296c2c
0000000000296bd0	and	w8, w8, #0xfffffffe
0000000000296bd4	cmp	w8, #0x2
0000000000296bd8	b.ne	0x296c2c
0000000000296bdc	mov	w20, #0x3
0000000000296be0	add	x8, sp, #0x380
0000000000296be4	mov	x0, x19
0000000000296be8	mov	w1, #0x0
0000000000296bec	bl	__ZNK7CDArrow11GetTailBarbEb
0000000000296bf0	ldp	x8, x9, [x29, #-0x70]
0000000000296bf4	cmp	x8, x9
0000000000296bf8	b.hs	0x296c18
0000000000296bfc	ldr	q0, [x21, #0x2a0]
0000000000296c00	str	q0, [x8]
0000000000296c04	ldr	d0, [sp, #0x390]
0000000000296c08	str	d0, [x8, #0x10]
0000000000296c0c	add	x8, x8, #0x18
0000000000296c10	stur	x8, [x29, #-0x70]
0000000000296c14	b	0x296c24
0000000000296c18	sub	x0, x29, #0x78
0000000000296c1c	add	x1, sp, #0x380
0000000000296c20	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000296c24	subs	w20, w20, #0x1
0000000000296c28	b.ne	0x296be0
0000000000296c2c	ldr	x8, [x19, #0x70]
0000000000296c30	ldr	x1, [x8, #0x8]
0000000000296c34	add	x0, sp, #0x130
0000000000296c38	bl	__ZN12UndoDisablerC1EP12DocumentBase
0000000000296c3c	ldr	x1, [x19, #0x70]
0000000000296c40	add	x0, sp, #0x380
0000000000296c44	bl	__ZN8CDSplineC1EPK4Page
0000000000296c48	add	x8, sp, #0x360
0000000000296c4c	mov	x0, x19
0000000000296c50	bl	__ZNK7CDArrow11GetHeadBaseEv
0000000000296c54	ldr	d0, [sp, #0x360]
0000000000296c58	ldr	d1, [sp, #0x368]
0000000000296c5c	fadd	d0, d9, d0
0000000000296c60	fadd	d1, d10, d1
0000000000296c64	ldr	d2, [sp, #0x370]
0000000000296c68	fadd	d2, d8, d2
0000000000296c6c	stp	d0, d1, [sp, #0x1a0]
0000000000296c70	str	d2, [sp, #0x1b0]
0000000000296c74	add	x1, sp, #0x1a0
0000000000296c78	mov	x0, x19
0000000000296c7c	bl	__ZNK7CDArrow6GetArcERKN2cs15PointTemplate3DIdEE
0000000000296c80	mov	x20, x0
0000000000296c84	add	x1, x0, #0x148
0000000000296c88	add	x0, sp, #0x380
0000000000296c8c	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
0000000000296c90	cbz	x20, 0x296ca4
0000000000296c94	ldr	x8, [x20]
0000000000296c98	ldr	x8, [x8, #0x8]
0000000000296c9c	mov	x0, x20
0000000000296ca0	blr	x8
0000000000296ca4	add	x8, sp, #0x1a0
0000000000296ca8	mov	x0, x19
0000000000296cac	mov	w1, #0x1
0000000000296cb0	bl	__ZNK7CDArrow11GetHeadBarbEb
0000000000296cb4	ldr	x8, [sp, #0x4c8]
0000000000296cb8	ldp	d0, d1, [sp, #0x1a0]
0000000000296cbc	ldp	d3, d2, [x8, #0x18]
0000000000296cc0	fcmp	d0, d3
0000000000296cc4	b.ne	0x296d38
0000000000296cc8	fabd	d11, d1, d2
0000000000296ccc	b	0x2970ac
0000000000296cd0	bl	__ZNK7CDArrow12GetTailPointEv
0000000000296cd4	ldp	d0, d1, [x19, #0x1a0]
0000000000296cd8	ldr	d2, [sp, #0x380]
0000000000296cdc	ldr	d3, [sp, #0x388]
0000000000296ce0	fsub	d4, d2, d0
0000000000296ce4	fsub	d8, d3, d1
0000000000296ce8	fmul	d0, d8, d8
0000000000296cec	fmadd	d0, d4, d4, d0
0000000000296cf0	fsqrt	d1, d0
0000000000296cf4	fmov	d2, #1.00000000
0000000000296cf8	fcmp	d1, d2
0000000000296cfc	b.mi	0x297d28
0000000000296d00	ldr	d1, [x19, #0x1b0]
0000000000296d04	ldr	d2, [sp, #0x390]
0000000000296d08	fsub	d9, d2, d1
0000000000296d0c	fmadd	d0, d9, d9, d0
0000000000296d10	fsqrt	d0, d0
0000000000296d14	adrp	x8, 754 ; 0x588000
0000000000296d18	ldr	d10, [x8, #0x3a0]
0000000000296d1c	fcmp	d0, d10
0000000000296d20	b.le	0x296d48
0000000000296d24	fdiv	d4, d4, d0
0000000000296d28	str	q4, [sp, #0x30]
0000000000296d2c	fdiv	d8, d8, d0
0000000000296d30	fdiv	d9, d9, d0
0000000000296d34	b	0x296d4c
0000000000296d38	fcmp	d1, d2
0000000000296d3c	b.ne	0x297098
0000000000296d40	fabd	d11, d0, d3
0000000000296d44	b	0x2970ac
0000000000296d48	str	q4, [sp, #0x30]
0000000000296d4c	add	x20, x19, #0x1a8
0000000000296d50	fneg	d0, d8
0000000000296d54	str	q0, [sp, #0x50]
0000000000296d58	ldr	d11, [x19, #0x180]
0000000000296d5c	mov	x0, x19
0000000000296d60	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000296d64	ldr	q4, [sp, #0x30]
0000000000296d68	fmul	d1, d4, d4
0000000000296d6c	fmadd	d1, d8, d8, d1
0000000000296d70	movi	d2, #0000000000000000
0000000000296d74	fadd	d1, d1, d2
0000000000296d78	fsqrt	d1, d1
0000000000296d7c	movi.2d	v3, #0000000000000000
0000000000296d80	mov.d	v3[0], v4[0]
0000000000296d84	fcmp	d1, d10
0000000000296d88	b.le	0x296dac
0000000000296d8c	fmov	d2, #0.50000000
0000000000296d90	fmul	d2, d11, d2
0000000000296d94	fmul	d0, d2, d0
0000000000296d98	fdiv	d0, d0, d1
0000000000296d9c	ldr	q1, [sp, #0x50]
0000000000296da0	fmul	d1, d0, d1
0000000000296da4	str	q1, [sp, #0x50]
0000000000296da8	fmul.2d	v3, v3, v0[0]
0000000000296dac	str	q3, [sp, #0x40]
0000000000296db0	add	x8, sp, #0x380
0000000000296db4	mov	x0, x19
0000000000296db8	mov	w1, #0x1
0000000000296dbc	bl	__ZNK7CDArrow11GetHeadBarbEb
0000000000296dc0	add	x8, sp, #0x1a0
0000000000296dc4	mov	x0, x19
0000000000296dc8	mov	w1, #0x1
0000000000296dcc	bl	__ZNK7CDArrow11GetTailBarbEb
0000000000296dd0	stp	xzr, xzr, [x29, #-0x78]
0000000000296dd4	stur	xzr, [x29, #-0x68]
0000000000296dd8	str	xzr, [sp, #0x368]
0000000000296ddc	str	xzr, [sp, #0x360]
0000000000296de0	str	xzr, [sp, #0x370]
0000000000296de4	add	x8, sp, #0x180
0000000000296de8	mov	x0, x19
0000000000296dec	bl	__ZNK7CDArrow12GetTailPointEv
0000000000296df0	ldr	d0, [sp, #0x190]
0000000000296df4	ldp	q2, q3, [sp, #0x40]
0000000000296df8	mov	d10, v2[1]
0000000000296dfc	fadd	d0, d10, d0
0000000000296e00	ldr	q1, [x21, #0xa0]
0000000000296e04	zip1.2d	v2, v3, v2
0000000000296e08	fadd.2d	v1, v2, v1
0000000000296e0c	str	q1, [x21, #0x80]
0000000000296e10	str	d0, [sp, #0x170]
0000000000296e14	add	x8, sp, #0x130
0000000000296e18	mov	x0, x19
0000000000296e1c	bl	__ZNK7CDArrow12GetTailPointEv
0000000000296e20	ldp	d0, d1, [sp, #0x130]
0000000000296e24	ldr	q2, [sp, #0x50]
0000000000296e28	fadd	d0, d2, d0
0000000000296e2c	ldp	q3, q2, [sp, #0x30]
0000000000296e30	fadd	d1, d2, d1
0000000000296e34	ldr	d2, [sp, #0x140]
0000000000296e38	fadd	d2, d10, d2
0000000000296e3c	fadd	d0, d3, d0
0000000000296e40	fadd	d1, d8, d1
0000000000296e44	fadd	d2, d9, d2
0000000000296e48	stp	d0, d1, [sp, #0x148]
0000000000296e4c	str	d2, [sp, #0x158]
0000000000296e50	ldr	q0, [x21, #0x2a0]
; ... (truncated 1039 instructions)
```

### `CDArrow::Validate() const`

- **符号原名**：`__ZNK7CDArrow8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：807 行

```asm
0000000000292e08	sub	sp, sp, #0x120
0000000000292e0c	stp	d13, d12, [sp, #0xb0]
0000000000292e10	stp	d11, d10, [sp, #0xc0]
0000000000292e14	stp	d9, d8, [sp, #0xd0]
0000000000292e18	stp	x28, x27, [sp, #0xe0]
0000000000292e1c	stp	x22, x21, [sp, #0xf0]
0000000000292e20	stp	x20, x19, [sp, #0x100]
0000000000292e24	stp	x29, x30, [sp, #0x110]
0000000000292e28	add	x29, sp, #0x110
0000000000292e2c	ldrb	w8, [x0, #0x39]
0000000000292e30	cbnz	w8, 0x293a40
0000000000292e34	mov	x19, x0
0000000000292e38	bl	__ZNK8CDObject8ValidateEv
0000000000292e3c	mov	x0, x19
0000000000292e40	bl	__ZNK7CDArrow15ComputeHeadPolyEv
0000000000292e44	ldp	d9, d8, [x19, #0x1a0]
0000000000292e48	sub	x8, x29, #0x80
0000000000292e4c	mov	x0, x19
0000000000292e50	bl	__ZNK7CDArrow12GetTailPointEv
0000000000292e54	ldp	d1, d0, [x29, #-0x80]
0000000000292e58	stp	d8, d9, [x19, #0x1d0]
0000000000292e5c	stp	d0, d1, [x19, #0x1e0]
0000000000292e60	fcmp	d9, d1
0000000000292e64	b.le	0x292e70
0000000000292e68	str	d1, [x19, #0x1d8]
0000000000292e6c	str	d9, [x19, #0x1e8]
0000000000292e70	fcmp	d8, d0
0000000000292e74	b.le	0x292e80
0000000000292e78	str	d0, [x19, #0x1d0]
0000000000292e7c	str	d8, [x19, #0x1e0]
0000000000292e80	add	x20, x19, #0x1d0
0000000000292e84	ldr	d0, [x19, #0x160]
0000000000292e88	fcmp	d0, #0.0
0000000000292e8c	b.eq	0x292edc
0000000000292e90	add	x21, x19, #0x1a0
0000000000292e94	mov	x0, x19
0000000000292e98	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000292e9c	ldr	x0, [x19, #0x148]
0000000000292ea0	add	x8, sp, #0x70
0000000000292ea4	mov	x1, x21
0000000000292ea8	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000292eac	mov	x0, x19
0000000000292eb0	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000292eb4	ldr	x0, [x19, #0x148]
0000000000292eb8	add	x1, x19, #0x1b8
0000000000292ebc	add	x8, sp, #0x58
0000000000292ec0	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000292ec4	ldp	d1, d0, [sp, #0x58]
0000000000292ec8	ldp	d2, d3, [sp, #0x70]
0000000000292ecc	fcmp	d1, d2
0000000000292ed0	b.ne	0x292ef8
0000000000292ed4	fabd	d9, d0, d3
0000000000292ed8	b	0x292f40
0000000000292edc	ldr	d8, [x19, #0x180]
0000000000292ee0	fcmp	d8, #0.0
0000000000292ee4	b.le	0x292f08
0000000000292ee8	mov	x0, x19
0000000000292eec	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000292ef0	fmul	d4, d8, d0
0000000000292ef4	b	0x2932d8
0000000000292ef8	fcmp	d0, d3
0000000000292efc	b.ne	0x292f2c
0000000000292f00	fabd	d9, d1, d2
0000000000292f04	b	0x292f40
0000000000292f08	ldrb	w8, [x19, #0x194]
0000000000292f0c	cbz	w8, 0x2932b8
0000000000292f10	mov	x0, x19
0000000000292f14	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000292f18	fmov	d8, d0
0000000000292f1c	mov	x0, x19
0000000000292f20	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000292f24	fadd	d4, d8, d0
0000000000292f28	b	0x2932d8
0000000000292f2c	fsub	d4, d2, d1
0000000000292f30	fsub	d5, d3, d0
0000000000292f34	fmul	d5, d5, d5
0000000000292f38	fmadd	d4, d4, d4, d5
0000000000292f3c	fsqrt	d9, d4
0000000000292f40	fsub	d0, d3, d0
0000000000292f44	fsub	d1, d2, d1
0000000000292f48	bl	0x575b54 ; symbol stub for: _atan2
0000000000292f4c	adrp	x8, 758 ; 0x588000
0000000000292f50	ldr	d11, [x8, #0x578]
0000000000292f54	fmul	d10, d0, d11
0000000000292f58	ldr	d8, [x19, #0x160]
0000000000292f5c	ldr	w8, [x19, #0x158]
0000000000292f60	cmp	w8, #0x3
0000000000292f64	b.eq	0x2930f4
0000000000292f68	ldr	d0, [x19, #0x168]
0000000000292f6c	fcmp	d0, #0.0
0000000000292f70	b.eq	0x2930ac
0000000000292f74	ldr	w8, [x19, #0x150]
0000000000292f78	cmp	w8, #0x1
0000000000292f7c	ldr	w11, [x19, #0x154]
0000000000292f80	ccmp	w11, #0x1, #0x0, eq
0000000000292f84	cset	w10, ne
0000000000292f88	sub	w9, w11, #0x3
0000000000292f8c	cmp	w9, #0x2
0000000000292f90	cset	w12, lo
0000000000292f94	and	w12, w10, w12
0000000000292f98	cmp	w11, #0x2
0000000000292f9c	cset	w11, eq
0000000000292fa0	tbnz	w12, #0x0, 0x292fac
0000000000292fa4	and	w10, w10, w11
0000000000292fa8	cbz	w10, 0x2930ac
0000000000292fac	ldr	d1, [x19, #0x180]
0000000000292fb0	fcmp	d1, #0.0
0000000000292fb4	b.eq	0x292fd8
0000000000292fb8	sub	w8, w8, #0x5
0000000000292fbc	cmn	w8, #0x2
0000000000292fc0	b.lo	0x292fd8
0000000000292fc4	cmp	w9, #0x1
0000000000292fc8	b.hi	0x292fd8
0000000000292fcc	ldr	d1, [x19, #0x188]
0000000000292fd0	fcmp	d1, #0.0
0000000000292fd4	b.ne	0x2930ac
0000000000292fd8	mov	x0, x19
0000000000292fdc	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000292fe0	ldr	x21, [x19, #0x148]
0000000000292fe4	add	x8, sp, #0x10
0000000000292fe8	mov	x0, x19
0000000000292fec	bl	__ZNK7CDArrow12GetTailPointEv
0000000000292ff0	sub	x8, x29, #0x80
0000000000292ff4	add	x1, sp, #0x10
0000000000292ff8	mov	x0, x21
0000000000292ffc	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000293000	ldp	d1, d0, [x29, #-0x80]
0000000000293004	ldp	d3, d2, [sp, #0x58]
0000000000293008	fsub	d0, d0, d2
000000000029300c	fsub	d1, d1, d3
0000000000293010	bl	0x575b54 ; symbol stub for: _atan2
0000000000293014	fmul	d12, d0, d11
0000000000293018	mov	x0, x19
000000000029301c	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000293020	ldr	x21, [x19, #0x148]
0000000000293024	add	x8, sp, #0x40
0000000000293028	mov	x0, x19
000000000029302c	bl	__ZNK7CDArrow11GetTailBaseEv
0000000000293030	add	x8, sp, #0x10
0000000000293034	add	x1, sp, #0x40
0000000000293038	mov	x0, x21
000000000029303c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000293040	ldp	d1, d0, [sp, #0x10]
0000000000293044	ldp	d3, d2, [sp, #0x58]
0000000000293048	fsub	d0, d0, d2
000000000029304c	fsub	d1, d1, d3
0000000000293050	bl	0x575b54 ; symbol stub for: _atan2
0000000000293054	fmul	d0, d0, d11
0000000000293058	fsub	d0, d12, d0
000000000029305c	adrp	x8, 769 ; 0x594000
0000000000293060	ldr	d1, [x8, #0x930]
0000000000293064	fcmp	d0, d1
0000000000293068	b.hi	0x293080
000000000029306c	adrp	x8, 757 ; 0x588000
0000000000293070	ldr	d2, [x8, #0xc68]
0000000000293074	fadd	d0, d0, d2
0000000000293078	fcmp	d0, d1
000000000029307c	b.ls	0x293074
0000000000293080	adrp	x8, 757 ; 0x588000
0000000000293084	ldr	d1, [x8, #0x580]
0000000000293088	fcmp	d0, d1
000000000029308c	b.le	0x2930a4
0000000000293090	adrp	x8, 760 ; 0x58b000
0000000000293094	ldr	d2, [x8, #0x638]
0000000000293098	fadd	d0, d0, d2
000000000029309c	fcmp	d0, d1
00000000002930a0	b.gt	0x293098
00000000002930a4	fsub	d8, d8, d0
00000000002930a8	ldr	d0, [x19, #0x168]
00000000002930ac	fcmp	d0, #0.0
00000000002930b0	b.eq	0x2930f4
00000000002930b4	ldr	w8, [x19, #0x150]
00000000002930b8	sub	w9, w8, #0x2
00000000002930bc	cmp	w9, #0x2
00000000002930c0	b.hi	0x2930f4
00000000002930c4	ldr	d0, [x19, #0x180]
00000000002930c8	sub	w8, w8, #0x3
00000000002930cc	fcmp	d0, #0.0
00000000002930d0	ccmp	w8, #0x1, #0x2, ne
00000000002930d4	b.hi	0x293224
00000000002930d8	ldr	w8, [x19, #0x154]
00000000002930dc	sub	w8, w8, #0x3
00000000002930e0	cmp	w8, #0x1
00000000002930e4	b.hi	0x293224
00000000002930e8	ldr	d0, [x19, #0x188]
00000000002930ec	fcmp	d0, #0.0
00000000002930f0	b.eq	0x293224
00000000002930f4	fmov	d11, d10
00000000002930f8	ldr	x8, [x19, #0x70]
00000000002930fc	ldr	x1, [x8, #0x8]
0000000000293100	add	x0, sp, #0x30
0000000000293104	bl	__ZN12UndoDisablerC1EP12DocumentBase
0000000000293108	ldr	x21, [x19, #0x200]
000000000029310c	cbnz	x21, 0x293128
0000000000293110	mov	w0, #0x1c0
0000000000293114	bl	0x5759bc ; symbol stub for: __Znwm
0000000000293118	mov	x21, x0
000000000029311c	ldr	x1, [x19, #0x70]
0000000000293120	bl	__ZN8CDSplineC1EPK4Page
0000000000293124	str	x21, [x19, #0x200]
0000000000293128	stp	xzr, xzr, [x29, #-0x80]
000000000029312c	stur	xzr, [x29, #-0x70]
0000000000293130	sub	x1, x29, #0x80
0000000000293134	mov	x0, x21
0000000000293138	bl	__ZN8CDSpline9SetPointsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
000000000029313c	ldur	x0, [x29, #-0x80]
0000000000293140	cbz	x0, 0x29314c
0000000000293144	stur	x0, [x29, #-0x78]
0000000000293148	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000029314c	ldr	x0, [x19, #0x200]
0000000000293150	add	x1, x19, #0x98
0000000000293154	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
0000000000293158	ldr	x0, [x19, #0x200]
000000000029315c	ldrb	w1, [x19, #0x191]
0000000000293160	bl	__ZN8CDSpline9SetDashedEb
0000000000293164	ldr	x0, [x19, #0x200]
0000000000293168	ldrb	w1, [x19, #0x190]
000000000029316c	bl	__ZN8CDSpline7SetBoldEb
0000000000293170	ldr	x0, [x19, #0x200]
0000000000293174	mov	w1, #0x0
0000000000293178	bl	__ZN8CDSpline9SetClosedEb
000000000029317c	ldr	x21, [x19, #0x200]
0000000000293180	mov	x0, x19
0000000000293184	bl	__ZNK8CDObject14HasPerspectiveEv
0000000000293188	mov	x1, x0
000000000029318c	ldr	x8, [x21]
0000000000293190	ldr	x8, [x8, #0x3b8]
0000000000293194	mov	x0, x21
0000000000293198	blr	x8
000000000029319c	ldp	d0, d1, [sp, #0x58]
00000000002931a0	fadd	d0, d9, d0
00000000002931a4	stp	d0, d1, [sp, #0x40]
00000000002931a8	str	xzr, [sp, #0x50]
00000000002931ac	ldr	x0, [x19, #0x200]
00000000002931b0	adrp	x8, 757 ; 0x588000
00000000002931b4	ldr	d0, [x8, #0x588]
00000000002931b8	fadd	d0, d11, d0
00000000002931bc	add	x1, sp, #0x58
00000000002931c0	add	x2, sp, #0x40
00000000002931c4	fmov	d1, d8
00000000002931c8	bl	__ZN8CDSpline10ComputeArcERKN2cs15PointTemplate3DIdEES4_dd
00000000002931cc	ldr	x21, [x19, #0x200]
00000000002931d0	mov	x0, x19
00000000002931d4	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
00000000002931d8	ldr	x1, [x19, #0x140]
00000000002931dc	ldr	x8, [x21]
00000000002931e0	ldr	x8, [x8, #0x2e8]
00000000002931e4	mov	x0, x21
00000000002931e8	blr	x8
00000000002931ec	ldr	x0, [x19, #0x200]
; ... (truncated 557 instructions)
```

### `CDArrow::ComputeHeadSize(int, cs::PointTemplate3D<double>)`

- **符号原名**：`__ZN7CDArrow15ComputeHeadSizeEiN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：610 行

```asm
000000000029875c	sub	sp, sp, #0xd0
0000000000298760	stp	d13, d12, [sp, #0x70]
0000000000298764	stp	d11, d10, [sp, #0x80]
0000000000298768	stp	d9, d8, [sp, #0x90]
000000000029876c	stp	x22, x21, [sp, #0xa0]
0000000000298770	stp	x20, x19, [sp, #0xb0]
0000000000298774	stp	x29, x30, [sp, #0xc0]
0000000000298778	add	x29, sp, #0xc0
000000000029877c	mov	x20, x2
0000000000298780	mov	x21, x1
0000000000298784	mov	x19, x0
0000000000298788	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029878c	fmov	d8, d0
0000000000298790	sub	w8, w21, #0x3
0000000000298794	cmp	w8, #0x2
0000000000298798	b.hi	0x298814
000000000029879c	ldr	q0, [x19, #0x1a0]
00000000002987a0	str	q0, [sp, #0x50]
00000000002987a4	ldr	d0, [x19, #0x1b0]
00000000002987a8	str	d0, [sp, #0x60]
00000000002987ac	ldr	d0, [x19, #0x180]
00000000002987b0	fcmp	d0, #0.0
00000000002987b4	b.eq	0x2988ac
00000000002987b8	ldr	d0, [x19, #0x168]
00000000002987bc	fcmp	d0, #0.0
00000000002987c0	b.eq	0x2988a8
00000000002987c4	ldr	w8, [x19, #0x150]
00000000002987c8	sub	w9, w8, #0x3
00000000002987cc	cmp	w9, #0x1
00000000002987d0	b.hi	0x2988a8
00000000002987d4	ldr	w9, [x19, #0x154]
00000000002987d8	sub	w9, w9, #0x3
00000000002987dc	cmp	w9, #0x1
00000000002987e0	b.hi	0x2988a8
00000000002987e4	ldr	d0, [x19, #0x188]
00000000002987e8	fcmp	d0, #0.0
00000000002987ec	fmov	d1, #1.00000000
00000000002987f0	fccmp	d0, d1, #0x4, ne
00000000002987f4	b.eq	0x2988a8
00000000002987f8	and	w8, w8, #0xfffffffe
00000000002987fc	cmp	w8, #0x2
0000000000298800	b.ne	0x298888
0000000000298804	add	x8, sp, #0x30
0000000000298808	mov	x0, x19
000000000029880c	mov	w1, #0x9
0000000000298810	b	0x298894
0000000000298814	add	x8, sp, #0x50
0000000000298818	mov	x0, x19
000000000029881c	bl	__ZNK7CDArrow12GetTailPointEv
0000000000298820	ldr	d0, [x19, #0x180]
0000000000298824	fcmp	d0, #0.0
0000000000298828	b.eq	0x298ac0
000000000029882c	ldr	d0, [x19, #0x168]
0000000000298830	fcmp	d0, #0.0
0000000000298834	b.eq	0x298abc
0000000000298838	ldr	w8, [x19, #0x150]
000000000029883c	sub	w8, w8, #0x3
0000000000298840	cmp	w8, #0x1
0000000000298844	b.hi	0x298abc
0000000000298848	ldr	w8, [x19, #0x154]
000000000029884c	sub	w9, w8, #0x3
0000000000298850	cmp	w9, #0x1
0000000000298854	b.hi	0x298abc
0000000000298858	ldr	d0, [x19, #0x188]
000000000029885c	fcmp	d0, #0.0
0000000000298860	fmov	d1, #1.00000000
0000000000298864	fccmp	d0, d1, #0x4, ne
0000000000298868	b.eq	0x298abc
000000000029886c	and	w8, w8, #0xfffffffe
0000000000298870	cmp	w8, #0x2
0000000000298874	b.ne	0x298a9c
0000000000298878	add	x8, sp, #0x30
000000000029887c	mov	x0, x19
0000000000298880	mov	w1, #0xb
0000000000298884	b	0x298aa8
0000000000298888	add	x8, sp, #0x30
000000000029888c	mov	x0, x19
0000000000298890	mov	w1, #0xa
0000000000298894	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
0000000000298898	ldr	q0, [sp, #0x30]
000000000029889c	str	q0, [sp, #0x50]
00000000002988a0	ldr	d0, [sp, #0x40]
00000000002988a4	str	d0, [sp, #0x60]
00000000002988a8	ldr	d0, [x19, #0x180]
00000000002988ac	fcmp	d0, #0.0
00000000002988b0	b.eq	0x298a04
00000000002988b4	ldr	d0, [x19, #0x168]
00000000002988b8	fcmp	d0, #0.0
00000000002988bc	b.eq	0x298928
00000000002988c0	ldr	w8, [x19, #0x150]
00000000002988c4	sub	w8, w8, #0x3
00000000002988c8	cmp	w8, #0x1
00000000002988cc	b.hi	0x2988ec
00000000002988d0	ldr	w8, [x19, #0x154]
00000000002988d4	sub	w8, w8, #0x3
00000000002988d8	cmp	w8, #0x1
00000000002988dc	b.hi	0x2988ec
00000000002988e0	ldr	d0, [x19, #0x188]
00000000002988e4	fcmp	d0, #0.0
00000000002988e8	b.ne	0x2988f8
00000000002988ec	ldr	w8, [x19, #0x158]
00000000002988f0	cmp	w8, #0x3
00000000002988f4	b.ne	0x298940
00000000002988f8	ldr	w8, [x19, #0x150]
00000000002988fc	sub	w8, w8, #0x3
0000000000298900	cmp	w8, #0x1
0000000000298904	b.hi	0x298934
0000000000298908	ldr	w8, [x19, #0x154]
000000000029890c	sub	w8, w8, #0x3
0000000000298910	cmp	w8, #0x1
0000000000298914	b.hi	0x298934
0000000000298918	ldr	d0, [x19, #0x188]
000000000029891c	fcmp	d0, #0.0
0000000000298920	b.ne	0x298a04
0000000000298924	b	0x298934
0000000000298928	ldr	w8, [x19, #0x158]
000000000029892c	cmp	w8, #0x3
0000000000298930	b.ne	0x298940
0000000000298934	ldr	w8, [x19, #0x158]
0000000000298938	cmp	w8, #0x3
000000000029893c	b.ne	0x298a04
0000000000298940	add	x8, sp, #0x30
0000000000298944	mov	x0, x19
0000000000298948	bl	__ZNK7CDArrow11GetHeadBaseEv
000000000029894c	add	x8, sp, #0x18
0000000000298950	mov	x0, x19
0000000000298954	mov	w1, #0x1
0000000000298958	bl	__ZNK7CDArrow11GetHeadBarbEb
000000000029895c	ldp	d0, d1, [sp, #0x30]
0000000000298960	ldp	d3, d2, [sp, #0x18]
0000000000298964	fcmp	d0, d3
0000000000298968	b.ne	0x298974
000000000029896c	fabd	d9, d1, d2
0000000000298970	b	0x298998
0000000000298974	fcmp	d1, d2
0000000000298978	b.ne	0x298984
000000000029897c	fabd	d9, d0, d3
0000000000298980	b	0x298998
0000000000298984	fsub	d0, d3, d0
0000000000298988	fsub	d1, d2, d1
000000000029898c	fmul	d1, d1, d1
0000000000298990	fmadd	d0, d0, d0, d1
0000000000298994	fsqrt	d9, d0
0000000000298998	add	x8, sp, #0x30
000000000029899c	mov	x0, x19
00000000002989a0	bl	__ZNK7CDArrow11GetHeadBaseEv
00000000002989a4	ldp	d0, d1, [x20]
00000000002989a8	ldp	d3, d2, [sp, #0x30]
00000000002989ac	fcmp	d0, d3
00000000002989b0	b.ne	0x2989bc
00000000002989b4	fabd	d0, d1, d2
00000000002989b8	b	0x2989e0
00000000002989bc	fcmp	d1, d2
00000000002989c0	b.ne	0x2989cc
00000000002989c4	fabd	d0, d0, d3
00000000002989c8	b	0x2989e0
00000000002989cc	fsub	d0, d3, d0
00000000002989d0	fsub	d1, d2, d1
00000000002989d4	fmul	d1, d1, d1
00000000002989d8	fmadd	d0, d0, d0, d1
00000000002989dc	fsqrt	d0, d0
00000000002989e0	fcmp	d0, d9
00000000002989e4	b.le	0x298a04
00000000002989e8	add	x8, sp, #0x30
00000000002989ec	mov	x0, x19
00000000002989f0	bl	__ZNK7CDArrow11GetHeadBaseEv
00000000002989f4	add	x1, sp, #0x30
00000000002989f8	mov	x0, x20
00000000002989fc	fmov	d0, d9
0000000000298a00	bl	__ZN2cs12FixedScale2DINS_15PointTemplate3DIdEEdEEvPT_RKS3_T0_
0000000000298a04	add	x8, sp, #0x18
0000000000298a08	mov	x0, x19
0000000000298a0c	bl	__ZNK7CDArrow11GetHeadBaseEv
0000000000298a10	add	x8, sp, #0x30
0000000000298a14	add	x1, sp, #0x50
0000000000298a18	add	x2, sp, #0x18
0000000000298a1c	mov	x0, x20
0000000000298a20	mov	w3, #0x1
0000000000298a24	mov	w4, #0x1
0000000000298a28	bl	__ZN2cs20NearestPointOnLine2DINS_15PointTemplate3DIdEEEET_RKS3_S5_S5_bb
0000000000298a2c	ldp	d10, d11, [sp, #0x30]
0000000000298a30	add	x8, sp, #0x30
0000000000298a34	mov	x0, x19
0000000000298a38	bl	__ZNK7CDArrow11GetHeadBaseEv
0000000000298a3c	ldp	d0, d1, [sp, #0x30]
0000000000298a40	fsub	d0, d0, d10
0000000000298a44	fsub	d1, d1, d11
0000000000298a48	fmul	d1, d1, d1
0000000000298a4c	fmadd	d9, d0, d0, d1
0000000000298a50	add	x8, sp, #0x18
0000000000298a54	mov	x0, x19
0000000000298a58	bl	__ZNK7CDArrow11GetHeadBaseEv
0000000000298a5c	ldp	d2, d3, [sp, #0x18]
0000000000298a60	ldp	d1, d0, [sp, #0x50]
0000000000298a64	fsub	d2, d2, d1
0000000000298a68	fsub	d3, d3, d0
0000000000298a6c	fmul	d3, d3, d3
0000000000298a70	fmadd	d2, d2, d2, d3
0000000000298a74	fcmp	d9, d2
0000000000298a78	b.le	0x298cd0
0000000000298a7c	fsub	d1, d1, d10
0000000000298a80	fsub	d0, d0, d11
0000000000298a84	fmul	d0, d0, d0
0000000000298a88	fmadd	d9, d1, d1, d0
0000000000298a8c	mov	x8, sp
0000000000298a90	mov	x0, x19
0000000000298a94	bl	__ZNK7CDArrow11GetHeadBaseEv
0000000000298a98	b	0x298cac
0000000000298a9c	add	x8, sp, #0x30
0000000000298aa0	mov	x0, x19
0000000000298aa4	mov	w1, #0xc
0000000000298aa8	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
0000000000298aac	ldr	q0, [sp, #0x30]
0000000000298ab0	str	q0, [sp, #0x50]
0000000000298ab4	ldr	d0, [sp, #0x40]
0000000000298ab8	str	d0, [sp, #0x60]
0000000000298abc	ldr	d0, [x19, #0x180]
0000000000298ac0	fcmp	d0, #0.0
0000000000298ac4	b.eq	0x298c18
0000000000298ac8	ldr	d0, [x19, #0x168]
0000000000298acc	fcmp	d0, #0.0
0000000000298ad0	b.eq	0x298b3c
0000000000298ad4	ldr	w8, [x19, #0x150]
0000000000298ad8	sub	w8, w8, #0x3
0000000000298adc	cmp	w8, #0x1
0000000000298ae0	b.hi	0x298b00
0000000000298ae4	ldr	w8, [x19, #0x154]
0000000000298ae8	sub	w8, w8, #0x3
0000000000298aec	cmp	w8, #0x1
0000000000298af0	b.hi	0x298b00
0000000000298af4	ldr	d0, [x19, #0x188]
0000000000298af8	fcmp	d0, #0.0
0000000000298afc	b.ne	0x298b0c
0000000000298b00	ldr	w8, [x19, #0x158]
0000000000298b04	cmp	w8, #0x3
0000000000298b08	b.ne	0x298b54
0000000000298b0c	ldr	w8, [x19, #0x150]
0000000000298b10	sub	w8, w8, #0x3
0000000000298b14	cmp	w8, #0x1
0000000000298b18	b.hi	0x298b48
0000000000298b1c	ldr	w8, [x19, #0x154]
0000000000298b20	sub	w8, w8, #0x3
0000000000298b24	cmp	w8, #0x1
0000000000298b28	b.hi	0x298b48
0000000000298b2c	ldr	d0, [x19, #0x188]
0000000000298b30	fcmp	d0, #0.0
0000000000298b34	b.ne	0x298c18
0000000000298b38	b	0x298b48
0000000000298b3c	ldr	w8, [x19, #0x158]
0000000000298b40	cmp	w8, #0x3
; ... (truncated 360 instructions)
```

### `CDArrow::GetArc(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7CDArrow6GetArcERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：583 行

```asm
000000000029f900	sub	sp, sp, #0x190
000000000029f904	stp	d15, d14, [sp, #0x120]
000000000029f908	stp	d13, d12, [sp, #0x130]
000000000029f90c	stp	d11, d10, [sp, #0x140]
000000000029f910	stp	d9, d8, [sp, #0x150]
000000000029f914	stp	x22, x21, [sp, #0x160]
000000000029f918	stp	x20, x19, [sp, #0x170]
000000000029f91c	stp	x29, x30, [sp, #0x180]
000000000029f920	add	x29, sp, #0x180
000000000029f924	mov	x21, x1
000000000029f928	mov	x20, x0
000000000029f92c	ldr	x8, [x0, #0x70]
000000000029f930	ldr	x1, [x8, #0x8]
000000000029f934	sub	x0, x29, #0x70
000000000029f938	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000029f93c	mov	w0, #0x1c0
000000000029f940	bl	0x5759bc ; symbol stub for: __Znwm
000000000029f944	mov	x19, x0
000000000029f948	ldr	x1, [x20, #0x70]
000000000029f94c	bl	__ZN8CDSplineC1EPK4Page
000000000029f950	ldr	d0, [x20, #0x160]
000000000029f954	fcmp	d0, #0.0
000000000029f958	b.eq	0x2a0050
000000000029f95c	mov	x0, x20
000000000029f960	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029f964	ldr	x0, [x20, #0x148]
000000000029f968	sub	x8, x29, #0x88
000000000029f96c	mov	x1, x21
000000000029f970	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029f974	mov	x0, x20
000000000029f978	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029f97c	ldr	x0, [x20, #0x148]
000000000029f980	add	x1, x20, #0x1a0
000000000029f984	sub	x8, x29, #0xa0
000000000029f988	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029f98c	mov	x0, x20
000000000029f990	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029f994	ldr	x0, [x20, #0x148]
000000000029f998	add	x1, x20, #0x1b8
000000000029f99c	sub	x8, x29, #0xb8
000000000029f9a0	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029f9a4	ldp	d1, d0, [x29, #-0xb8]
000000000029f9a8	ldp	d3, d2, [x29, #-0x88]
000000000029f9ac	fcmp	d1, d3
000000000029f9b0	b.ne	0x29f9bc
000000000029f9b4	fabd	d8, d0, d2
000000000029f9b8	b	0x29f9e0
000000000029f9bc	fcmp	d0, d2
000000000029f9c0	b.ne	0x29f9cc
000000000029f9c4	fabd	d8, d1, d3
000000000029f9c8	b	0x29f9e0
000000000029f9cc	fsub	d3, d3, d1
000000000029f9d0	fsub	d2, d2, d0
000000000029f9d4	fmul	d2, d2, d2
000000000029f9d8	fmadd	d2, d3, d3, d2
000000000029f9dc	fsqrt	d8, d2
000000000029f9e0	ldp	d3, d2, [x29, #-0xa0]
000000000029f9e4	fsub	d0, d2, d0
000000000029f9e8	fsub	d1, d3, d1
000000000029f9ec	bl	0x575b54 ; symbol stub for: _atan2
000000000029f9f0	adrp	x8, 745 ; 0x588000
000000000029f9f4	ldr	d12, [x8, #0x578]
000000000029f9f8	fmul	d11, d0, d12
000000000029f9fc	ldr	d9, [x20, #0x160]
000000000029fa00	ldr	d0, [x20, #0x180]
000000000029fa04	fcmp	d0, #0.0
000000000029fa08	b.eq	0x29fb90
000000000029fa0c	ldr	d0, [x20, #0x168]
000000000029fa10	fcmp	d0, #0.0
000000000029fa14	b.eq	0x29fb84
000000000029fa18	ldr	w8, [x20, #0x150]
000000000029fa1c	sub	w8, w8, #0x3
000000000029fa20	cmp	w8, #0x1
000000000029fa24	b.hi	0x29fa44
000000000029fa28	ldr	w8, [x20, #0x154]
000000000029fa2c	sub	w8, w8, #0x3
000000000029fa30	cmp	w8, #0x1
000000000029fa34	b.hi	0x29fa44
000000000029fa38	ldr	d1, [x20, #0x188]
000000000029fa3c	fcmp	d1, #0.0
000000000029fa40	b.ne	0x29fb90
000000000029fa44	ldr	w8, [x20, #0x158]
000000000029fa48	cmp	w8, #0x3
000000000029fa4c	b.eq	0x29fb90
000000000029fa50	ldr	w8, [x20, #0x150]
000000000029fa54	cmp	w8, #0x1
000000000029fa58	ldr	w9, [x20, #0x154]
000000000029fa5c	ccmp	w9, #0x1, #0x0, eq
000000000029fa60	cset	w8, ne
000000000029fa64	sub	w10, w9, #0x3
000000000029fa68	cmp	w10, #0x2
000000000029fa6c	cset	w10, lo
000000000029fa70	and	w10, w8, w10
000000000029fa74	cmp	w9, #0x2
000000000029fa78	cset	w9, eq
000000000029fa7c	tbnz	w10, #0x0, 0x29fa88
000000000029fa80	and	w8, w8, w9
000000000029fa84	cbz	w8, 0x29fe98
000000000029fa88	mov	x0, x20
000000000029fa8c	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029fa90	ldr	x21, [x20, #0x148]
000000000029fa94	add	x8, sp, #0x98
000000000029fa98	mov	x0, x20
000000000029fa9c	mov	w1, #0x1
000000000029faa0	bl	__ZNK7CDArrow11GetTailBarbEb
000000000029faa4	add	x8, sp, #0xb0
000000000029faa8	add	x1, sp, #0x98
000000000029faac	mov	x0, x21
000000000029fab0	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029fab4	mov	x0, x20
000000000029fab8	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029fabc	ldr	x21, [x20, #0x148]
000000000029fac0	add	x8, sp, #0x80
000000000029fac4	mov	x0, x20
000000000029fac8	mov	w1, #0x0
000000000029facc	bl	__ZNK7CDArrow11GetTailBarbEb
000000000029fad0	add	x8, sp, #0x98
000000000029fad4	add	x1, sp, #0x80
000000000029fad8	mov	x0, x21
000000000029fadc	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029fae0	mov	x0, x20
000000000029fae4	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029fae8	ldr	x21, [x20, #0x148]
000000000029faec	ldr	x8, [x20]
000000000029faf0	ldr	x9, [x8, #0x440]
000000000029faf4	add	x8, sp, #0x68
000000000029faf8	mov	x0, x20
000000000029fafc	blr	x9
000000000029fb00	add	x8, sp, #0x80
000000000029fb04	add	x1, sp, #0x68
000000000029fb08	mov	x0, x21
000000000029fb0c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029fb10	stp	xzr, xzr, [sp, #0x68]
000000000029fb14	str	xzr, [sp, #0x78]
000000000029fb18	stp	xzr, xzr, [sp, #0x50]
000000000029fb1c	str	xzr, [sp, #0x60]
000000000029fb20	add	x0, sp, #0xb0
000000000029fb24	add	x1, sp, #0x98
000000000029fb28	add	x2, sp, #0x80
000000000029fb2c	add	x3, sp, #0x68
000000000029fb30	add	x4, sp, #0x50
000000000029fb34	fmov	d0, d8
000000000029fb38	bl	0x574360 ; symbol stub for: __ZN2cs24LineIntersectionOfCircleERKNS_15PointTemplate3DIdEES3_S3_dRS1_S4_
000000000029fb3c	cmp	w0, #0x2
000000000029fb40	b.ne	0x29fe94
000000000029fb44	mov	x0, x20
000000000029fb48	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029fb4c	ldr	x21, [x20, #0x148]
000000000029fb50	add	x8, sp, #0x20
000000000029fb54	mov	x0, x20
000000000029fb58	bl	__ZNK7CDArrow11GetTailBaseEv
000000000029fb5c	add	x8, sp, #0x38
000000000029fb60	add	x1, sp, #0x20
000000000029fb64	mov	x0, x21
000000000029fb68	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029fb6c	ldp	d2, d3, [sp, #0x38]
000000000029fb70	ldp	d1, d0, [sp, #0x68]
000000000029fb74	fcmp	d2, d1
000000000029fb78	b.ne	0x29fd68
000000000029fb7c	fabd	d4, d3, d0
000000000029fb80	b	0x29fd8c
000000000029fb84	ldr	w8, [x20, #0x158]
000000000029fb88	cmp	w8, #0x3
000000000029fb8c	b.ne	0x29fe98
000000000029fb90	ldr	w8, [x20, #0x158]
000000000029fb94	cmp	w8, #0x3
000000000029fb98	b.eq	0x29ffac
000000000029fb9c	ldr	d0, [x20, #0x168]
000000000029fba0	fcmp	d0, #0.0
000000000029fba4	b.eq	0x29fcc0
000000000029fba8	ldr	w8, [x20, #0x150]
000000000029fbac	cmp	w8, #0x1
000000000029fbb0	ldr	w9, [x20, #0x154]
000000000029fbb4	ccmp	w9, #0x1, #0x0, eq
000000000029fbb8	cset	w8, ne
000000000029fbbc	sub	w10, w9, #0x3
000000000029fbc0	cmp	w10, #0x2
000000000029fbc4	cset	w10, lo
000000000029fbc8	and	w10, w8, w10
000000000029fbcc	cmp	w9, #0x2
000000000029fbd0	cset	w9, eq
000000000029fbd4	tbnz	w10, #0x0, 0x29fbe0
000000000029fbd8	and	w8, w8, w9
000000000029fbdc	cbz	w8, 0x29fcc0
000000000029fbe0	mov	x0, x20
000000000029fbe4	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029fbe8	ldr	x21, [x20, #0x148]
000000000029fbec	add	x8, sp, #0x98
000000000029fbf0	mov	x0, x20
000000000029fbf4	bl	__ZNK7CDArrow12GetTailPointEv
000000000029fbf8	add	x8, sp, #0xb0
000000000029fbfc	add	x1, sp, #0x98
000000000029fc00	mov	x0, x21
000000000029fc04	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029fc08	ldp	d1, d0, [sp, #0xb0]
000000000029fc0c	ldp	d3, d2, [x29, #-0xb8]
000000000029fc10	fsub	d0, d0, d2
000000000029fc14	fsub	d1, d1, d3
000000000029fc18	bl	0x575b54 ; symbol stub for: _atan2
000000000029fc1c	fmov	d10, d0
000000000029fc20	mov	x0, x20
000000000029fc24	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029fc28	ldr	x21, [x20, #0x148]
000000000029fc2c	add	x8, sp, #0x80
000000000029fc30	mov	x0, x20
000000000029fc34	bl	__ZNK7CDArrow11GetTailBaseEv
000000000029fc38	add	x8, sp, #0x98
000000000029fc3c	add	x1, sp, #0x80
000000000029fc40	mov	x0, x21
000000000029fc44	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029fc48	fmul	d10, d10, d12
000000000029fc4c	ldp	d1, d0, [sp, #0x98]
000000000029fc50	ldp	d3, d2, [x29, #-0xb8]
000000000029fc54	fsub	d0, d0, d2
000000000029fc58	fsub	d1, d1, d3
000000000029fc5c	bl	0x575b54 ; symbol stub for: _atan2
000000000029fc60	adrp	x8, 757 ; 0x594000
000000000029fc64	ldr	d1, [x8, #0x968]
000000000029fc68	fmul	d0, d0, d1
000000000029fc6c	fadd	d0, d10, d0
000000000029fc70	adrp	x8, 757 ; 0x594000
000000000029fc74	ldr	d1, [x8, #0x930]
000000000029fc78	fcmp	d0, d1
000000000029fc7c	b.hi	0x29fc94
000000000029fc80	adrp	x8, 745 ; 0x588000
000000000029fc84	ldr	d2, [x8, #0xc68]
000000000029fc88	fadd	d0, d0, d2
000000000029fc8c	fcmp	d0, d1
000000000029fc90	b.ls	0x29fc88
000000000029fc94	adrp	x8, 745 ; 0x588000
000000000029fc98	ldr	d1, [x8, #0x580]
000000000029fc9c	fcmp	d0, d1
000000000029fca0	b.le	0x29fcb8
000000000029fca4	adrp	x8, 748 ; 0x58b000
000000000029fca8	ldr	d2, [x8, #0x638]
000000000029fcac	fadd	d0, d0, d2
000000000029fcb0	fcmp	d0, d1
000000000029fcb4	b.gt	0x29fcac
000000000029fcb8	fsub	d9, d9, d0
000000000029fcbc	ldr	d0, [x20, #0x168]
000000000029fcc0	fcmp	d0, #0.0
000000000029fcc4	b.eq	0x29ffac
000000000029fcc8	ldr	w8, [x20, #0x150]
000000000029fccc	sub	w8, w8, #0x2
000000000029fcd0	cmp	w8, #0x2
000000000029fcd4	b.hi	0x29ffac
000000000029fcd8	mov	x0, x20
000000000029fcdc	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
000000000029fce0	ldr	x21, [x20, #0x148]
000000000029fce4	add	x8, sp, #0x98
; ... (truncated 333 instructions)
```

### `CDArrow::GetSubtype() const`

- **符号原名**：`__ZNK7CDArrow10GetSubtypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：571 行

```asm
0000000000299c2c	sub	sp, sp, #0x90
0000000000299c30	stp	d9, d8, [sp, #0x60]
0000000000299c34	stp	x20, x19, [sp, #0x70]
0000000000299c38	stp	x29, x30, [sp, #0x80]
0000000000299c3c	add	x29, sp, #0x80
0000000000299c40	mov	x19, x0
0000000000299c44	ldp	d1, d0, [x0, #0x160]
0000000000299c48	fcmp	d1, #0.0
0000000000299c4c	b.eq	0x299cec
0000000000299c50	fcmp	d0, #0.0
0000000000299c54	b.eq	0x299de8
0000000000299c58	ldr	w8, [x19, #0x150]
0000000000299c5c	sub	w9, w8, #0x3
0000000000299c60	cmp	w9, #0x1
0000000000299c64	b.hi	0x299d1c
0000000000299c68	adrp	x8, 763 ; 0x594000
0000000000299c6c	ldr	d0, [x8, #0x948]
0000000000299c70	fcmp	d1, d0
0000000000299c74	b.le	0x299dbc
0000000000299c78	ldr	x8, [x19]
0000000000299c7c	ldr	x9, [x8, #0x448]
0000000000299c80	sub	x8, x29, #0x38
0000000000299c84	mov	x0, x19
0000000000299c88	blr	x9
0000000000299c8c	ldp	d0, d1, [x29, #-0x38]
0000000000299c90	fmul	d1, d1, d1
0000000000299c94	fmadd	d0, d0, d0, d1
0000000000299c98	ldur	d1, [x29, #-0x28]
0000000000299c9c	fmadd	d0, d1, d1, d0
0000000000299ca0	fsqrt	d9, d0
0000000000299ca4	ldr	x8, [x19]
0000000000299ca8	ldr	x9, [x8, #0x450]
0000000000299cac	add	x8, sp, #0x30
0000000000299cb0	mov	x0, x19
0000000000299cb4	blr	x9
0000000000299cb8	ldp	d0, d1, [sp, #0x30]
0000000000299cbc	fmul	d1, d1, d1
0000000000299cc0	fmadd	d0, d0, d0, d1
0000000000299cc4	ldr	d1, [sp, #0x40]
0000000000299cc8	fmadd	d0, d1, d1, d0
0000000000299ccc	fsqrt	d0, d0
0000000000299cd0	adrp	x8, 759 ; 0x590000
0000000000299cd4	ldr	d8, [x8, #0x40]
0000000000299cd8	fmul	d0, d0, d8
0000000000299cdc	fcmp	d9, d0
0000000000299ce0	b.pl	0x299f68
0000000000299ce4	mov	w0, #0x8f
0000000000299ce8	b	0x29a4f0
0000000000299cec	fcmp	d0, #0.0
0000000000299cf0	b.eq	0x299d0c
0000000000299cf4	ldr	w8, [x19, #0x150]
0000000000299cf8	cmp	w8, #0x1
0000000000299cfc	b.ne	0x299d54
0000000000299d00	ldr	w9, [x19, #0x154]
0000000000299d04	cmp	w9, #0x1
0000000000299d08	b.ne	0x299d54
0000000000299d0c	ldrb	w8, [x19, #0x190]
0000000000299d10	cbz	w8, 0x299f10
0000000000299d14	mov	w0, #0x3b
0000000000299d18	b	0x29a4f0
0000000000299d1c	sub	w9, w8, #0x2
0000000000299d20	cmp	w9, #0x2
0000000000299d24	b.hi	0x299dd4
0000000000299d28	ldr	w8, [x19, #0x154]
0000000000299d2c	sub	w8, w8, #0x2
0000000000299d30	cmp	w8, #0x2
0000000000299d34	b.hi	0x299e14
0000000000299d38	fabs	d0, d1
0000000000299d3c	adrp	x8, 763 ; 0x594000
0000000000299d40	ldr	d1, [x8, #0x948]
0000000000299d44	fcmp	d0, d1
0000000000299d48	b.le	0x29a08c
0000000000299d4c	mov	w0, #0x87
0000000000299d50	b	0x29a4f0
0000000000299d54	ldr	d1, [x19, #0x180]
0000000000299d58	fcmp	d1, #0.0
0000000000299d5c	b.eq	0x299edc
0000000000299d60	sub	w9, w8, #0x3
0000000000299d64	cmp	w9, #0x1
0000000000299d68	b.hi	0x299eb0
0000000000299d6c	ldr	w9, [x19, #0x154]
0000000000299d70	sub	w9, w9, #0x3
0000000000299d74	cmp	w9, #0x1
0000000000299d78	b.hi	0x299eb0
0000000000299d7c	ldr	d1, [x19, #0x188]
0000000000299d80	fcmp	d1, #0.0
0000000000299d84	b.eq	0x299eb0
0000000000299d88	fmov	d2, #-1.00000000
0000000000299d8c	fadd	d1, d1, d2
0000000000299d90	fabs	d1, d1
0000000000299d94	fabs	d0, d0
0000000000299d98	adrp	x8, 753 ; 0x58a000
0000000000299d9c	ldr	d2, [x8, #0xe60]
0000000000299da0	fcmp	d1, d2
0000000000299da4	b.pl	0x29a224
0000000000299da8	fmov	d1, #12.50000000
0000000000299dac	fcmp	d0, d1
0000000000299db0	b.pl	0x29a38c
0000000000299db4	mov	w0, #0x49
0000000000299db8	b	0x29a4f0
0000000000299dbc	adrp	x8, 751 ; 0x588000
0000000000299dc0	ldr	d0, [x8, #0xd28]
0000000000299dc4	fcmp	d1, d0
0000000000299dc8	b.le	0x299fd4
0000000000299dcc	mov	w0, #0x20
0000000000299dd0	b	0x29a4f0
0000000000299dd4	cmp	w8, #0x1
0000000000299dd8	b.ne	0x299e14
0000000000299ddc	ldr	w8, [x19, #0x154]
0000000000299de0	cmp	w8, #0x1
0000000000299de4	b.ne	0x299e14
0000000000299de8	ldrb	w9, [x19, #0x190]
0000000000299dec	ldrb	w8, [x19, #0x191]
0000000000299df0	fabs	d0, d1
0000000000299df4	cbz	w9, 0x299e94
0000000000299df8	cbz	w8, 0x299f38
0000000000299dfc	adrp	x8, 763 ; 0x594000
0000000000299e00	ldr	d1, [x8, #0x948]
0000000000299e04	fcmp	d0, d1
0000000000299e08	b.le	0x299f50
0000000000299e0c	mov	w0, #0x79
0000000000299e10	b	0x29a4f0
0000000000299e14	adrp	x8, 763 ; 0x594000
0000000000299e18	ldr	d0, [x8, #0x948]
0000000000299e1c	fcmp	d1, d0
0000000000299e20	b.le	0x299f20
0000000000299e24	ldr	x8, [x19]
0000000000299e28	ldr	x9, [x8, #0x448]
0000000000299e2c	sub	x8, x29, #0x38
0000000000299e30	mov	x0, x19
0000000000299e34	blr	x9
0000000000299e38	ldp	d0, d1, [x29, #-0x38]
0000000000299e3c	fmul	d1, d1, d1
0000000000299e40	fmadd	d0, d0, d0, d1
0000000000299e44	ldur	d1, [x29, #-0x28]
0000000000299e48	fmadd	d0, d1, d1, d0
0000000000299e4c	fsqrt	d8, d0
0000000000299e50	ldr	x8, [x19]
0000000000299e54	ldr	x9, [x8, #0x450]
0000000000299e58	add	x8, sp, #0x30
0000000000299e5c	mov	x0, x19
0000000000299e60	blr	x9
0000000000299e64	ldp	d0, d1, [sp, #0x30]
0000000000299e68	fmul	d1, d1, d1
0000000000299e6c	fmadd	d0, d0, d0, d1
0000000000299e70	ldr	d1, [sp, #0x40]
0000000000299e74	fmadd	d0, d1, d1, d0
0000000000299e78	fsqrt	d0, d0
0000000000299e7c	adrp	x8, 753 ; 0x58a000
0000000000299e80	ldr	d1, [x8, #0xd90]
0000000000299e84	fmul	d0, d0, d1
0000000000299e88	fcmp	d8, d0
0000000000299e8c	mov	w8, #0xc
0000000000299e90	b	0x299fcc
0000000000299e94	cbz	w8, 0x299fec
0000000000299e98	adrp	x8, 763 ; 0x594000
0000000000299e9c	ldr	d1, [x8, #0x948]
0000000000299ea0	fcmp	d0, d1
0000000000299ea4	b.le	0x29a034
0000000000299ea8	mov	w0, #0x69
0000000000299eac	b	0x29a4f0
0000000000299eb0	ldr	w9, [x19, #0x158]
0000000000299eb4	cmp	w9, #0x2
0000000000299eb8	b.eq	0x29a004
0000000000299ebc	cmp	w9, #0x3
0000000000299ec0	b.ne	0x299edc
0000000000299ec4	fabs	d0, d0
0000000000299ec8	fmov	d1, #9.00000000
0000000000299ecc	fcmp	d0, d1
0000000000299ed0	mov	w8, #0x10
0000000000299ed4	mov	w9, #0xa
0000000000299ed8	b	0x29a4ec
0000000000299edc	sub	w9, w8, #0x2
0000000000299ee0	cmp	w9, #0x2
0000000000299ee4	b.hi	0x29a2d8
0000000000299ee8	ldr	w9, [x19, #0x154]
0000000000299eec	sub	w9, w9, #0x2
0000000000299ef0	cmp	w9, #0x2
0000000000299ef4	b.hi	0x29a0b4
0000000000299ef8	fabs	d0, d0
0000000000299efc	fmov	d1, #12.50000000
0000000000299f00	fcmp	d0, d1
0000000000299f04	b.pl	0x29a13c
0000000000299f08	mov	w0, #0x46
0000000000299f0c	b	0x29a4f0
0000000000299f10	ldrb	w8, [x19, #0x191]
0000000000299f14	cbz	w8, 0x29a064
0000000000299f18	mov	w0, #0x3c
0000000000299f1c	b	0x29a4f0
0000000000299f20	adrp	x8, 751 ; 0x588000
0000000000299f24	ldr	d0, [x8, #0xd28]
0000000000299f28	fcmp	d1, d0
0000000000299f2c	b.le	0x29a01c
0000000000299f30	mov	w0, #0xd
0000000000299f34	b	0x29a4f0
0000000000299f38	adrp	x8, 763 ; 0x594000
0000000000299f3c	ldr	d1, [x8, #0x948]
0000000000299f40	fcmp	d0, d1
0000000000299f44	b.le	0x29a04c
0000000000299f48	mov	w0, #0x71
0000000000299f4c	b	0x29a4f0
0000000000299f50	adrp	x8, 751 ; 0x588000
0000000000299f54	ldr	d1, [x8, #0xd28]
0000000000299f58	fcmp	d0, d1
0000000000299f5c	b.le	0x29a074
0000000000299f60	mov	w0, #0x7a
0000000000299f64	b	0x29a4f0
0000000000299f68	ldr	x8, [x19]
0000000000299f6c	ldr	x9, [x8, #0x450]
0000000000299f70	add	x8, sp, #0x18
0000000000299f74	mov	x0, x19
0000000000299f78	blr	x9
0000000000299f7c	ldp	d0, d1, [sp, #0x18]
0000000000299f80	fmul	d1, d1, d1
0000000000299f84	fmadd	d0, d0, d0, d1
0000000000299f88	ldr	d1, [sp, #0x28]
0000000000299f8c	fmadd	d0, d1, d1, d0
0000000000299f90	fsqrt	d9, d0
0000000000299f94	ldr	x8, [x19]
0000000000299f98	ldr	x9, [x8, #0x448]
0000000000299f9c	mov	x8, sp
0000000000299fa0	mov	x0, x19
0000000000299fa4	blr	x9
0000000000299fa8	ldp	d0, d1, [sp]
0000000000299fac	fmul	d1, d1, d1
0000000000299fb0	fmadd	d0, d0, d0, d1
0000000000299fb4	ldr	d1, [sp, #0x10]
0000000000299fb8	fmadd	d0, d1, d1, d0
0000000000299fbc	fsqrt	d0, d0
0000000000299fc0	fmul	d0, d0, d8
0000000000299fc4	fcmp	d9, d0
0000000000299fc8	mov	w8, #0x1f
0000000000299fcc	mov	w9, #0x8f
0000000000299fd0	b	0x29a4ec
0000000000299fd4	adrp	x8, 763 ; 0x594000
0000000000299fd8	ldr	d0, [x8, #0x950]
0000000000299fdc	fcmp	d1, d0
0000000000299fe0	b.le	0x29a0a4
0000000000299fe4	mov	w0, #0x21
0000000000299fe8	b	0x29a4f0
0000000000299fec	adrp	x8, 763 ; 0x594000
0000000000299ff0	ldr	d1, [x8, #0x948]
0000000000299ff4	fcmp	d0, d1
0000000000299ff8	b.le	0x29a0e4
0000000000299ffc	mov	w0, #0x23
000000000029a000	b	0x29a4f0
000000000029a004	fabs	d0, d0
000000000029a008	fmov	d1, #9.00000000
000000000029a00c	fcmp	d0, d1
000000000029a010	mov	w8, #0x11
; ... (truncated 321 instructions)
```

### `CDArrow::GetSubObjectHit(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7CDArrow15GetSubObjectHitERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：539 行

```asm
000000000029c840	sub	sp, sp, #0x50
000000000029c844	stp	d9, d8, [sp, #0x20]
000000000029c848	stp	x20, x19, [sp, #0x30]
000000000029c84c	stp	x29, x30, [sp, #0x40]
000000000029c850	add	x29, sp, #0x40
000000000029c854	mov	x20, x1
000000000029c858	mov	x19, x0
000000000029c85c	bl	__ZNK8CDObject18GetInternToleranceEv
000000000029c860	fmov	d8, d0
000000000029c864	mov	x0, x19
000000000029c868	bl	__ZNK8CDObject8GetScaleEv
000000000029c86c	ldr	d0, [x0, #0x8]
000000000029c870	fadd	d8, d8, d0
000000000029c874	ldr	w8, [x19, #0x220]
000000000029c878	cmn	w8, #0x1
000000000029c87c	b.ne	0x29c88c
000000000029c880	ldr	w8, [x19, #0x224]
000000000029c884	cmn	w8, #0x1
000000000029c888	b.eq	0x29ca28
000000000029c88c	ldr	d0, [x19, #0x168]
000000000029c890	fcmp	d0, #0.0
000000000029c894	b.eq	0x29c8e8
000000000029c898	ldr	w8, [x19, #0x150]
000000000029c89c	cmp	w8, #0x1
000000000029c8a0	b.ne	0x29c8b0
000000000029c8a4	ldr	w8, [x19, #0x154]
000000000029c8a8	cmp	w8, #0x1
000000000029c8ac	b	0x29c8e8
000000000029c8b0	and	w8, w8, #0xfffffffe
000000000029c8b4	cmp	w8, #0x2
000000000029c8b8	b.ne	0x29c8e8
000000000029c8bc	add	x8, sp, #0x8
000000000029c8c0	mov	x0, x19
000000000029c8c4	mov	w1, #0x1
000000000029c8c8	bl	__ZNK7CDArrow11GetHeadBarbEb
000000000029c8cc	ldr	d0, [sp, #0x8]
000000000029c8d0	ldr	d1, [x20]
000000000029c8d4	fsub	d1, d0, d1
000000000029c8d8	fcmp	d1, d8
000000000029c8dc	fneg	d0, d8
000000000029c8e0	fccmp	d1, d0, #0x4, mi
000000000029c8e4	b.gt	0x29cba8
000000000029c8e8	ldr	d0, [x19, #0x168]
000000000029c8ec	fcmp	d0, #0.0
000000000029c8f0	b.eq	0x29c948
000000000029c8f4	ldr	w8, [x19, #0x150]
000000000029c8f8	cmp	w8, #0x1
000000000029c8fc	b.ne	0x29c90c
000000000029c900	ldr	w8, [x19, #0x154]
000000000029c904	cmp	w8, #0x1
000000000029c908	b	0x29c948
000000000029c90c	cmp	w8, #0x4
000000000029c910	b.eq	0x29c91c
000000000029c914	cmp	w8, #0x2
000000000029c918	b.ne	0x29c948
000000000029c91c	add	x8, sp, #0x8
000000000029c920	mov	x0, x19
000000000029c924	mov	w1, #0x0
000000000029c928	bl	__ZNK7CDArrow11GetHeadBarbEb
000000000029c92c	ldr	d0, [sp, #0x8]
000000000029c930	ldr	d1, [x20]
000000000029c934	fsub	d1, d0, d1
000000000029c938	fcmp	d1, d8
000000000029c93c	fneg	d0, d8
000000000029c940	fccmp	d1, d0, #0x4, mi
000000000029c944	b.gt	0x29cb0c
000000000029c948	ldr	d0, [x19, #0x168]
000000000029c94c	fcmp	d0, #0.0
000000000029c950	b.eq	0x29c9a4
000000000029c954	ldr	w9, [x19, #0x150]
000000000029c958	ldr	w8, [x19, #0x154]
000000000029c95c	cmp	w9, #0x1
000000000029c960	b.ne	0x29c96c
000000000029c964	cmp	w8, #0x1
000000000029c968	b.eq	0x29c9a4
000000000029c96c	and	w8, w8, #0xfffffffe
000000000029c970	cmp	w8, #0x2
000000000029c974	b.ne	0x29c9a4
000000000029c978	add	x8, sp, #0x8
000000000029c97c	mov	x0, x19
000000000029c980	mov	w1, #0x1
000000000029c984	bl	__ZNK7CDArrow11GetTailBarbEb
000000000029c988	ldr	d0, [sp, #0x8]
000000000029c98c	ldr	d1, [x20]
000000000029c990	fsub	d1, d0, d1
000000000029c994	fcmp	d1, d8
000000000029c998	fneg	d0, d8
000000000029c99c	fccmp	d1, d0, #0x4, mi
000000000029c9a0	b.gt	0x29cbcc
000000000029c9a4	ldr	d0, [x19, #0x168]
000000000029c9a8	fcmp	d0, #0.0
000000000029c9ac	b.eq	0x29d060
000000000029c9b0	ldr	w9, [x19, #0x150]
000000000029c9b4	ldr	w8, [x19, #0x154]
000000000029c9b8	cmp	w9, #0x1
000000000029c9bc	b.ne	0x29c9c8
000000000029c9c0	cmp	w8, #0x1
000000000029c9c4	b.eq	0x29d060
000000000029c9c8	cmp	w8, #0x4
000000000029c9cc	b.eq	0x29c9d8
000000000029c9d0	cmp	w8, #0x2
000000000029c9d4	b.ne	0x29d060
000000000029c9d8	add	x8, sp, #0x8
000000000029c9dc	mov	x0, x19
000000000029c9e0	mov	w1, #0x0
000000000029c9e4	bl	__ZNK7CDArrow11GetTailBarbEb
000000000029c9e8	ldr	d0, [sp, #0x8]
000000000029c9ec	ldr	d1, [x20]
000000000029c9f0	fsub	d1, d0, d1
000000000029c9f4	fcmp	d1, d8
000000000029c9f8	fneg	d0, d8
000000000029c9fc	fccmp	d1, d0, #0x4, mi
000000000029ca00	b.le	0x29d060
000000000029ca04	ldr	d1, [sp, #0x10]
000000000029ca08	ldr	d2, [x20, #0x8]
000000000029ca0c	fsub	d1, d1, d2
000000000029ca10	fcmp	d1, d8
000000000029ca14	b.pl	0x29d060
000000000029ca18	fcmp	d1, d0
000000000029ca1c	b.le	0x29d060
000000000029ca20	mov	w0, #0x8
000000000029ca24	b	0x29d064
000000000029ca28	ldr	d0, [x19, #0x1a0]
000000000029ca2c	ldr	d1, [x20]
000000000029ca30	fsub	d0, d0, d1
000000000029ca34	fcmp	d0, d8
000000000029ca38	fneg	d9, d8
000000000029ca3c	fccmp	d0, d9, #0x4, mi
000000000029ca40	b.gt	0x29cb88
000000000029ca44	add	x8, sp, #0x8
000000000029ca48	mov	x0, x19
000000000029ca4c	bl	__ZNK7CDArrow12GetTailPointEv
000000000029ca50	ldr	d0, [sp, #0x8]
000000000029ca54	ldr	d1, [x20]
000000000029ca58	fsub	d0, d0, d1
000000000029ca5c	fcmp	d0, d8
000000000029ca60	fccmp	d0, d9, #0x4, mi
000000000029ca64	b.gt	0x29cbf0
000000000029ca68	ldrb	w8, [x19, #0x194]
000000000029ca6c	cbnz	w8, 0x29cae4
000000000029ca70	ldr	d0, [x19, #0x180]
000000000029ca74	fcmp	d0, #0.0
000000000029ca78	b.eq	0x29cac0
000000000029ca7c	ldr	d0, [x19, #0x168]
000000000029ca80	fcmp	d0, #0.0
000000000029ca84	b.eq	0x29cab4
000000000029ca88	ldr	w8, [x19, #0x150]
000000000029ca8c	sub	w8, w8, #0x3
000000000029ca90	cmp	w8, #0x1
000000000029ca94	b.hi	0x29cab4
000000000029ca98	ldr	w8, [x19, #0x154]
000000000029ca9c	sub	w8, w8, #0x3
000000000029caa0	cmp	w8, #0x1
000000000029caa4	b.hi	0x29cab4
000000000029caa8	ldr	d0, [x19, #0x188]
000000000029caac	fcmp	d0, #0.0
000000000029cab0	b.ne	0x29cac0
000000000029cab4	ldr	w8, [x19, #0x158]
000000000029cab8	cmp	w8, #0x3
000000000029cabc	b.eq	0x29cae4
000000000029cac0	add	x8, sp, #0x8
000000000029cac4	mov	x0, x19
000000000029cac8	bl	__ZNK7CDArrow11GetMidPointEv
000000000029cacc	ldr	d0, [sp, #0x8]
000000000029cad0	ldr	d1, [x20]
000000000029cad4	fsub	d0, d0, d1
000000000029cad8	fcmp	d0, d8
000000000029cadc	fccmp	d0, d9, #0x4, mi
000000000029cae0	b.gt	0x29ced4
000000000029cae4	ldr	d0, [x19, #0x168]
000000000029cae8	fcmp	d0, #0.0
000000000029caec	b.eq	0x29d060
000000000029caf0	ldr	w8, [x19, #0x150]
000000000029caf4	cmp	w8, #0x1
000000000029caf8	b.ne	0x29cb30
000000000029cafc	ldr	w8, [x19, #0x154]
000000000029cb00	cmp	w8, #0x1
000000000029cb04	b.ne	0x29cb64
000000000029cb08	b	0x29d060
000000000029cb0c	ldr	d1, [sp, #0x10]
000000000029cb10	ldr	d2, [x20, #0x8]
000000000029cb14	fsub	d1, d1, d2
000000000029cb18	fcmp	d1, d8
000000000029cb1c	b.pl	0x29c948
000000000029cb20	fcmp	d1, d0
000000000029cb24	b.le	0x29c948
000000000029cb28	mov	w0, #0x5
000000000029cb2c	b	0x29d064
000000000029cb30	and	w8, w8, #0xfffffffe
000000000029cb34	cmp	w8, #0x2
000000000029cb38	b.ne	0x29cb64
000000000029cb3c	add	x8, sp, #0x8
000000000029cb40	mov	x0, x19
000000000029cb44	mov	w1, #0x1
000000000029cb48	bl	__ZNK7CDArrow11GetHeadBarbEb
000000000029cb4c	ldr	d0, [sp, #0x8]
000000000029cb50	ldr	d1, [x20]
000000000029cb54	fsub	d0, d0, d1
000000000029cb58	fcmp	d0, d8
000000000029cb5c	fccmp	d0, d9, #0x4, mi
000000000029cb60	b.gt	0x29cfc0
000000000029cb64	ldr	d0, [x19, #0x168]
000000000029cb68	fcmp	d0, #0.0
000000000029cb6c	b.eq	0x29cc6c
000000000029cb70	ldr	w8, [x19, #0x150]
000000000029cb74	cmp	w8, #0x1
000000000029cb78	b.ne	0x29cc14
000000000029cb7c	ldr	w8, [x19, #0x154]
000000000029cb80	cmp	w8, #0x1
000000000029cb84	b	0x29cc6c
000000000029cb88	ldr	d0, [x19, #0x1a8]
000000000029cb8c	ldr	d1, [x20, #0x8]
000000000029cb90	fsub	d0, d0, d1
000000000029cb94	fcmp	d0, d8
000000000029cb98	fccmp	d0, d9, #0x4, mi
000000000029cb9c	b.le	0x29ca44
000000000029cba0	mov	w0, #0x0
000000000029cba4	b	0x29d064
000000000029cba8	ldr	d1, [sp, #0x10]
000000000029cbac	ldr	d2, [x20, #0x8]
000000000029cbb0	fsub	d1, d1, d2
000000000029cbb4	fcmp	d1, d8
000000000029cbb8	b.pl	0x29c8e8
000000000029cbbc	fcmp	d1, d0
000000000029cbc0	b.le	0x29c8e8
000000000029cbc4	mov	w0, #0x4
000000000029cbc8	b	0x29d064
000000000029cbcc	ldr	d1, [sp, #0x10]
000000000029cbd0	ldr	d2, [x20, #0x8]
000000000029cbd4	fsub	d1, d1, d2
000000000029cbd8	fcmp	d1, d8
000000000029cbdc	b.pl	0x29c9a4
000000000029cbe0	fcmp	d1, d0
000000000029cbe4	b.le	0x29c9a4
000000000029cbe8	mov	w0, #0x7
000000000029cbec	b	0x29d064
000000000029cbf0	ldr	d0, [sp, #0x10]
000000000029cbf4	ldr	d1, [x20, #0x8]
000000000029cbf8	fsub	d0, d0, d1
000000000029cbfc	fcmp	d0, d8
000000000029cc00	b.pl	0x29ca68
000000000029cc04	fcmp	d0, d9
000000000029cc08	b.le	0x29ca68
000000000029cc0c	mov	w0, #0x1
000000000029cc10	b	0x29d064
000000000029cc14	cmp	w8, #0x4
000000000029cc18	b.eq	0x29cc24
000000000029cc1c	cmp	w8, #0x2
000000000029cc20	b.ne	0x29cc6c
000000000029cc24	add	x8, sp, #0x8
; ... (truncated 289 instructions)
```

### `CDArrow::ApplySubtype(ArrowType)`

- **符号原名**：`__ZN7CDArrow12ApplySubtypeE9ArrowType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：451 行

```asm
00000000002921bc	sub	sp, sp, #0x80
00000000002921c0	stp	d9, d8, [sp, #0x40]
00000000002921c4	stp	x22, x21, [sp, #0x50]
00000000002921c8	stp	x20, x19, [sp, #0x60]
00000000002921cc	stp	x29, x30, [sp, #0x70]
00000000002921d0	add	x29, sp, #0x70
00000000002921d4	mov	x20, x1
00000000002921d8	mov	x19, x0
00000000002921dc	mov	w0, #0x90
00000000002921e0	bl	0x5759bc ; symbol stub for: __Znwm
00000000002921e4	mov	x21, x0
00000000002921e8	mov	x1, x19
00000000002921ec	bl	__ZN19UndoChangeArrowTypeC2EP7CDArrow
00000000002921f0	ldr	x8, [x19]
00000000002921f4	ldr	x8, [x8, #0x1c8]
00000000002921f8	mov	w22, #0x1
00000000002921fc	mov	x0, x19
0000000000292200	mov	x1, x21
0000000000292204	mov	w2, #0x1
0000000000292208	blr	x8
000000000029220c	movi.2s	v0, #0x1
0000000000292210	str	d0, [x19, #0x150]
0000000000292214	str	w22, [x19, #0x158]
0000000000292218	movi.2d	v0, #0000000000000000
000000000029221c	stp	q0, q0, [x19, #0x160]
0000000000292220	mov	x8, #0x3ff0000000000000
0000000000292224	stp	xzr, x8, [x19, #0x180]
0000000000292228	str	wzr, [x19, #0x190]
000000000029222c	strb	wzr, [x19, #0x194]
0000000000292230	str	w22, [x19, #0x198]
0000000000292234	strb	wzr, [x19, #0x19c]
0000000000292238	stp	xzr, xzr, [x19, #0x1f8]
000000000029223c	str	xzr, [x19, #0x1f0]
0000000000292240	mov	x8, #0x4059000000000000
0000000000292244	str	x8, [x19, #0x210]
0000000000292248	strh	wzr, [x19, #0x208]
000000000029224c	str	xzr, [x19, #0x218]
0000000000292250	movi.2d	v0, #0xffffffffffffffff
0000000000292254	str	w22, [x19, #0x20c]
0000000000292258	and	w8, w20, #0xfffffff7
000000000029225c	sub	w8, w8, #0x71
0000000000292260	str	d0, [x19, #0x220]
0000000000292264	cmp	w8, #0x4
0000000000292268	b.lo	0x292294
000000000029226c	mov	w8, #0x1
0000000000292270	cmp	w20, #0x3b
0000000000292274	b.hi	0x2922a0
0000000000292278	mov	w9, w20
000000000029227c	mov	w10, #0x1
0000000000292280	lsl	x9, x10, x9
0000000000292284	mov	x10, #0x38
0000000000292288	movk	x10, #0x800, lsl #48
000000000029228c	tst	x9, x10
0000000000292290	b.eq	0x2922a0
0000000000292294	mov	w8, #0x0
0000000000292298	add	x9, x19, #0x190
000000000029229c	strb	w22, [x9]
00000000002922a0	and	w9, w20, #0xffffffef
00000000002922a4	sub	w10, w9, #0x69
00000000002922a8	adrp	x9, 770 ; 0x594000
00000000002922ac	cmp	w10, #0x4
00000000002922b0	b.hs	0x2922f4
00000000002922b4	mov	w10, #0x1
00000000002922b8	strb	w10, [x19, #0x191]
00000000002922bc	ldr	d0, [x9, #0x928]
00000000002922c0	cmp	w20, #0x68
00000000002922c4	b.le	0x292324
00000000002922c8	cmp	w20, #0x7f
00000000002922cc	b.gt	0x292378
00000000002922d0	sub	w9, w20, #0x69
00000000002922d4	cmp	w9, #0x9
00000000002922d8	b.hi	0x2923e4
00000000002922dc	adrp	x10, 770 ; 0x594000
00000000002922e0	add	x10, x10, #0x9f1
00000000002922e4	adr	x11, #272
00000000002922e8	ldrb	w12, [x10, x9]
00000000002922ec	add	x11, x11, x12, lsl #2
00000000002922f0	br	x11
00000000002922f4	ldr	d0, [x9, #0x928]
00000000002922f8	sub	w10, w20, #0x6
00000000002922fc	cmp	w10, #0x36
0000000000292300	b.hi	0x292348
0000000000292304	adrp	x11, 770 ; 0x594000
0000000000292308	add	x11, x11, #0x980
000000000029230c	adr	x12, #-88
0000000000292310	ldrb	w13, [x11, x10]
0000000000292314	add	x12, x12, x13, lsl #2
0000000000292318	br	x12
000000000029231c	mov	x9, #0x405e000000000000
0000000000292320	b	0x292370
0000000000292324	sub	w9, w20, #0x1b
0000000000292328	cmp	w9, #0x9
000000000029232c	b.hi	0x2923a8
0000000000292330	adrp	x10, 770 ; 0x594000
0000000000292334	add	x10, x10, #0x9e7
0000000000292338	adr	x11, #148
000000000029233c	ldrb	w12, [x10, x9]
0000000000292340	add	x11, x11, x12, lsl #2
0000000000292344	br	x11
0000000000292348	sub	w9, w20, #0x69
000000000029234c	cmp	w9, #0x27
0000000000292350	b.hi	0x2924e0
0000000000292354	adrp	x10, 770 ; 0x594000
0000000000292358	add	x10, x10, #0x9b7
000000000029235c	adr	x11, #16
0000000000292360	ldrb	w12, [x10, x9]
0000000000292364	add	x11, x11, x12, lsl #2
0000000000292368	br	x11
000000000029236c	mov	x9, #-0x3fa2000000000000
0000000000292370	fmov	d0, x9
0000000000292374	b	0x2924d8
0000000000292378	sub	w9, w20, #0x87
000000000029237c	cmp	w9, #0x9
0000000000292380	b.hi	0x292400
0000000000292384	adrp	x10, 770 ; 0x594000
0000000000292388	add	x10, x10, #0x9fb
000000000029238c	adr	x11, #16
0000000000292390	ldrb	w12, [x10, x9]
0000000000292394	add	x11, x11, x12, lsl #2
0000000000292398	br	x11
000000000029239c	mov	w9, #0x1
00000000002923a0	strb	w9, [x19, #0x192]
00000000002923a4	b	0x29252c
00000000002923a8	sub	w9, w20, #0x6
00000000002923ac	cmp	w9, #0x7
00000000002923b0	b.hi	0x292418
00000000002923b4	adrp	x10, 770 ; 0x594000
00000000002923b8	add	x10, x10, #0x9df
00000000002923bc	adr	x11, #16
00000000002923c0	ldrb	w12, [x10, x9]
00000000002923c4	add	x11, x11, x12, lsl #2
00000000002923c8	br	x11
00000000002923cc	adrp	x9, 765 ; 0x58f000
00000000002923d0	ldr	d0, [x9, #0x7a8]
00000000002923d4	b	0x2924d8
00000000002923d8	adrp	x9, 758 ; 0x588000
00000000002923dc	ldr	d0, [x9, #0x580]
00000000002923e0	b	0x2924d8
00000000002923e4	cmp	w20, #0x79
00000000002923e8	b.eq	0x2924d8
00000000002923ec	cmp	w20, #0x7a
00000000002923f0	b.ne	0x292418
00000000002923f4	adrp	x9, 770 ; 0x594000
00000000002923f8	ldr	d0, [x9, #0x930]
00000000002923fc	b	0x2924d8
0000000000292400	cmp	w20, #0x80
0000000000292404	b.ne	0x292418
0000000000292408	mov	w9, #0x1
000000000029240c	strb	w9, [x19, #0x194]
0000000000292410	movi	d0, #0000000000000000
0000000000292414	b	0x29255c
0000000000292418	cmp	w20, #0x6a
000000000029241c	b.gt	0x292444
0000000000292420	sub	w9, w20, #0x1d
0000000000292424	cmp	w9, #0x9
0000000000292428	b.hi	0x292470
000000000029242c	adrp	x10, 770 ; 0x594000
0000000000292430	add	x10, x10, #0xa0d
0000000000292434	adr	x11, #-280
0000000000292438	ldrb	w12, [x10, x9]
000000000029243c	add	x11, x11, x12, lsl #2
0000000000292440	br	x11
0000000000292444	cmp	w20, #0x7a
0000000000292448	b.gt	0x2924a0
000000000029244c	sub	w9, w20, #0x6b
0000000000292450	cmp	w9, #0x9
0000000000292454	b.hi	0x2924e0
0000000000292458	adrp	x10, 770 ; 0x594000
000000000029245c	add	x10, x10, #0xa17
0000000000292460	adr	x11, #-244
0000000000292464	ldrb	w12, [x10, x9]
0000000000292468	add	x11, x11, x12, lsl #2
000000000029246c	br	x11
0000000000292470	sub	w9, w20, #0x8
0000000000292474	cmp	w9, #0x7
0000000000292478	b.hi	0x2924e0
000000000029247c	adrp	x10, 770 ; 0x594000
0000000000292480	add	x10, x10, #0xa05
0000000000292484	adr	x11, #-360
0000000000292488	ldrb	w12, [x10, x9]
000000000029248c	add	x11, x11, x12, lsl #2
0000000000292490	br	x11
0000000000292494	adrp	x9, 758 ; 0x588000
0000000000292498	ldr	d0, [x9, #0x588]
000000000029249c	b	0x2924d8
00000000002924a0	cmp	w20, #0x88
00000000002924a4	b.gt	0x2924bc
00000000002924a8	cmp	w20, #0x7b
00000000002924ac	b.eq	0x29236c
00000000002924b0	cmp	w20, #0x7c
00000000002924b4	b.eq	0x2924d0
00000000002924b8	b	0x2924e0
00000000002924bc	cmp	w20, #0x8a
00000000002924c0	b.eq	0x2924d0
00000000002924c4	cmp	w20, #0x89
00000000002924c8	b.eq	0x29236c
00000000002924cc	b	0x2924e0
00000000002924d0	adrp	x9, 765 ; 0x58f000
00000000002924d4	ldr	d0, [x9, #0x708]
00000000002924d8	add	x9, x19, #0x160
00000000002924dc	str	d0, [x9]
00000000002924e0	fmov	d0, #8.00000000
00000000002924e4	cmp	w20, #0x49
00000000002924e8	b.hi	0x292508
00000000002924ec	mov	w9, w20
00000000002924f0	adrp	x10, 770 ; 0x594000
00000000002924f4	add	x10, x10, #0xa21
00000000002924f8	adr	x11, #52
00000000002924fc	ldrb	w12, [x10, x9]
0000000000292500	add	x11, x11, x12, lsl #2
0000000000292504	br	x11
0000000000292508	sub	w9, w20, #0x81
000000000029250c	cmp	w9, #0xf
0000000000292510	b.hi	0x29287c
0000000000292514	adrp	x10, 770 ; 0x594000
0000000000292518	add	x10, x10, #0xa6b
000000000029251c	adr	x11, #16
0000000000292520	ldrb	w12, [x10, x9]
0000000000292524	add	x11, x11, x12, lsl #2
0000000000292528	br	x11
000000000029252c	fmov	d0, #15.00000000
0000000000292530	b	0x292544
0000000000292534	adrp	x9, 768 ; 0x592000
0000000000292538	ldr	d0, [x9, #0xb0]
000000000029253c	b	0x292544
0000000000292540	fmov	d0, #10.00000000
0000000000292544	str	d0, [x19, #0x168]
0000000000292548	sub	w9, w20, #0x18
000000000029254c	cmp	w9, #0x2
0000000000292550	b.hi	0x29255c
0000000000292554	fneg	d0, d0
0000000000292558	str	d0, [x19, #0x168]
000000000029255c	tbnz	w8, #0x0, 0x292568
0000000000292560	fadd	d0, d0, d0
0000000000292564	str	d0, [x19, #0x168]
0000000000292568	cmp	w20, #0x46
000000000029256c	b.gt	0x2925a0
0000000000292570	sub	w9, w20, #0xa
0000000000292574	cmp	w9, #0x18
0000000000292578	b.hi	0x2925ec
000000000029257c	mov	w8, #0x2
0000000000292580	adrp	x10, 770 ; 0x594000
0000000000292584	add	x10, x10, #0xa7b
0000000000292588	adr	x11, #16
000000000029258c	ldrb	w12, [x10, x9]
0000000000292590	add	x11, x11, x12, lsl #2
0000000000292594	br	x11
0000000000292598	mov	w8, #0x3
000000000029259c	b	0x2925e4
00000000002925a0	sub	w8, w20, #0x87
; ... (truncated 201 instructions)
```

### `CDArrow::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7CDArrow4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：405 行

```asm
000000000029a538	stp	d11, d10, [sp, #-0x60]!
000000000029a53c	stp	d9, d8, [sp, #0x10]
000000000029a540	stp	x28, x27, [sp, #0x20]
000000000029a544	stp	x22, x21, [sp, #0x30]
000000000029a548	stp	x20, x19, [sp, #0x40]
000000000029a54c	stp	x29, x30, [sp, #0x50]
000000000029a550	add	x29, sp, #0x50
000000000029a554	sub	sp, sp, #0x520
000000000029a558	mov	x19, x1
000000000029a55c	mov	x20, x0
000000000029a560	bl	__ZNK8CDObject18GetInternToleranceEv
000000000029a564	fmov	d8, d0
000000000029a568	ldr	x8, [x20]
000000000029a56c	ldr	x9, [x8, #0x1d0]
000000000029a570	sub	x8, x29, #0x70
000000000029a574	mov	x0, x20
000000000029a578	blr	x9
000000000029a57c	ldp	d1, d0, [x29, #-0x70]
000000000029a580	fsub	d2, d0, d8
000000000029a584	fsub	d3, d1, d8
000000000029a588	stp	d3, d2, [x29, #-0x70]
000000000029a58c	ldp	d1, d0, [x29, #-0x60]
000000000029a590	fadd	d4, d8, d0
000000000029a594	fadd	d5, d8, d1
000000000029a598	stp	d5, d4, [x29, #-0x60]
000000000029a59c	ldp	d0, d1, [x19]
000000000029a5a0	adrp	x8, 750 ; 0x588000
000000000029a5a4	ldr	d6, [x8, #0x3a0]
000000000029a5a8	fadd	d7, d0, d6
000000000029a5ac	fadd	d4, d4, d6
000000000029a5b0	fadd	d16, d1, d6
000000000029a5b4	fadd	d5, d5, d6
000000000029a5b8	fcmp	d2, d7
000000000029a5bc	fccmp	d4, d0, #0x4, ls
000000000029a5c0	fccmp	d3, d16, #0x2, gt
000000000029a5c4	fccmp	d5, d1, #0x4, ls
000000000029a5c8	b.gt	0x29a5d4
000000000029a5cc	mov	w19, #0x0
000000000029a5d0	b	0x29ab08
000000000029a5d4	ldr	d2, [x20, #0x160]
000000000029a5d8	fcmp	d2, #0.0
000000000029a5dc	b.eq	0x29a6f0
000000000029a5e0	stp	d0, d1, [x29, #-0x88]
000000000029a5e4	ldr	d0, [x19, #0x10]
000000000029a5e8	stur	d0, [x29, #-0x78]
000000000029a5ec	ldr	q0, [x20, #0x1a0]
000000000029a5f0	stur	q0, [x29, #-0xa0]
000000000029a5f4	ldr	d0, [x20, #0x1b0]
000000000029a5f8	stur	d0, [x29, #-0x90]
000000000029a5fc	sub	x0, x29, #0x88
000000000029a600	sub	x1, x29, #0xa0
000000000029a604	fmov	d0, d8
000000000029a608	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000029a60c	tbnz	w0, #0x0, 0x29ab04
000000000029a610	ldr	q0, [x19]
000000000029a614	stur	q0, [x29, #-0xc0]
000000000029a618	ldr	d0, [x19, #0x10]
000000000029a61c	stur	d0, [x29, #-0xb0]
000000000029a620	sub	x8, x29, #0xd8
000000000029a624	mov	x0, x20
000000000029a628	bl	__ZNK7CDArrow12GetTailPointEv
000000000029a62c	sub	x0, x29, #0xc0
000000000029a630	sub	x1, x29, #0xd8
000000000029a634	fmov	d0, d8
000000000029a638	bl	__Z4NearN2cs15PointTemplate3DIdEES1_d
000000000029a63c	tbnz	w0, #0x0, 0x29ab04
000000000029a640	ldr	x0, [x20, #0x218]
000000000029a644	cbz	x0, 0x29a65c
000000000029a648	ldr	x8, [x0]
000000000029a64c	ldr	x8, [x8, #0x280]
000000000029a650	mov	x1, x19
000000000029a654	blr	x8
000000000029a658	tbnz	w0, #0x0, 0x29ab04
000000000029a65c	ldr	d0, [x20, #0x180]
000000000029a660	fcmp	d0, #0.0
000000000029a664	b.eq	0x29a730
000000000029a668	ldr	d0, [x20, #0x168]
000000000029a66c	fcmp	d0, #0.0
000000000029a670	b.eq	0x29a730
000000000029a674	ldr	w8, [x20, #0x150]
000000000029a678	sub	w8, w8, #0x3
000000000029a67c	cmp	w8, #0x1
000000000029a680	b.hi	0x29a730
000000000029a684	ldr	w8, [x20, #0x154]
000000000029a688	sub	w8, w8, #0x3
000000000029a68c	cmp	w8, #0x1
000000000029a690	b.hi	0x29a730
000000000029a694	ldr	d0, [x20, #0x188]
000000000029a698	fcmp	d0, #0.0
000000000029a69c	b.eq	0x29a730
000000000029a6a0	ldr	x8, [x20, #0x70]
000000000029a6a4	ldr	x1, [x8, #0x8]
000000000029a6a8	mov	x0, sp
000000000029a6ac	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000029a6b0	ldr	x1, [x20, #0x70]
000000000029a6b4	add	x0, sp, #0x258
000000000029a6b8	bl	__ZN7CDArrowC2EPK4Page
000000000029a6bc	ldr	x1, [x20, #0x70]
000000000029a6c0	add	x0, sp, #0x18
000000000029a6c4	bl	__ZN7CDArrowC2EPK4Page
000000000029a6c8	add	x1, sp, #0x258
000000000029a6cc	add	x2, sp, #0x18
000000000029a6d0	mov	x0, x20
000000000029a6d4	bl	__ZNK7CDArrow29GetCurvedEquilibriumSubarrowsERS_S0_
000000000029a6d8	add	x0, sp, #0x258
000000000029a6dc	mov	x1, x19
000000000029a6e0	bl	__ZNK7CDArrow4NearERKN2cs15PointTemplate3DIdEE
000000000029a6e4	tbz	w0, #0x0, 0x29ab2c
000000000029a6e8	mov	w19, #0x1
000000000029a6ec	b	0x29ab3c
000000000029a6f0	ldr	d9, [x20, #0x180]
000000000029a6f4	fcmp	d9, #0.0
000000000029a6f8	b.le	0x29a70c
000000000029a6fc	mov	x0, x20
000000000029a700	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029a704	fmul	d9, d9, d0
000000000029a708	b	0x29a838
000000000029a70c	ldrb	w8, [x20, #0x194]
000000000029a710	cbz	w8, 0x29a750
000000000029a714	mov	x0, x20
000000000029a718	bl	__ZNK8CDObject14GetPropBoldWidEv
000000000029a71c	fmov	d9, d0
000000000029a720	mov	x0, x20
000000000029a724	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029a728	fadd	d9, d9, d0
000000000029a72c	b	0x29a838
000000000029a730	ldr	x0, [x20, #0x200]
000000000029a734	cbz	x0, 0x29a764
000000000029a738	ldr	x8, [x0]
000000000029a73c	ldr	x8, [x8, #0x280]
000000000029a740	mov	x1, x19
000000000029a744	blr	x8
000000000029a748	tbz	w0, #0x0, 0x29aad4
000000000029a74c	b	0x29ab04
000000000029a750	ldrb	w8, [x20, #0x190]
000000000029a754	cbz	w8, 0x29a82c
000000000029a758	mov	x0, x20
000000000029a75c	bl	__ZNK8CDObject14GetPropBoldWidEv
000000000029a760	b	0x29a834
000000000029a764	add	x21, x20, #0x1a0
000000000029a768	add	x22, x20, #0x1b8
000000000029a76c	mov	x0, x19
000000000029a770	mov	x1, x22
000000000029a774	bl	__ZN2cs10Distance2DINS_15PointTemplate3DIdEEEEdRKT_S5_
000000000029a778	fmov	d9, d0
000000000029a77c	mov	x0, x21
000000000029a780	mov	x1, x22
000000000029a784	bl	__ZN2cs10Distance2DINS_15PointTemplate3DIdEEEEdRKT_S5_
000000000029a788	fabd	d0, d9, d0
000000000029a78c	fcmp	d0, d8
000000000029a790	b.hi	0x29aad4
000000000029a794	ldp	d1, d0, [x19]
000000000029a798	ldp	d11, d10, [x20, #0x1b8]
000000000029a79c	fsub	d0, d0, d10
000000000029a7a0	fsub	d1, d1, d11
000000000029a7a4	bl	0x575b54 ; symbol stub for: _atan2
000000000029a7a8	fmov	d9, d0
000000000029a7ac	ldp	d1, d0, [x20, #0x1a0]
000000000029a7b0	fsub	d0, d0, d10
000000000029a7b4	fsub	d1, d1, d11
000000000029a7b8	bl	0x575b54 ; symbol stub for: _atan2
000000000029a7bc	ldr	d1, [x20, #0x160]
000000000029a7c0	adrp	x8, 753 ; 0x58b000
000000000029a7c4	ldr	d2, [x8, #0x5e0]
000000000029a7c8	fmadd	d1, d1, d2, d0
000000000029a7cc	fcmp	d1, d0
000000000029a7d0	fcsel	d2, d1, d0, mi
000000000029a7d4	fcmp	d9, d2
000000000029a7d8	b.pl	0x29a7f0
000000000029a7dc	adrp	x8, 750 ; 0x588000
000000000029a7e0	ldr	d3, [x8, #0x538]
000000000029a7e4	fadd	d9, d9, d3
000000000029a7e8	fcmp	d9, d2
000000000029a7ec	b.mi	0x29a7e4
000000000029a7f0	fcmp	d0, d1
000000000029a7f4	fcsel	d2, d1, d0, mi
000000000029a7f8	fcmp	d9, d2
000000000029a7fc	b.le	0x29a814
000000000029a800	adrp	x8, 752 ; 0x58a000
000000000029a804	ldr	d3, [x8, #0xd30]
000000000029a808	fadd	d9, d9, d3
000000000029a80c	fcmp	d9, d2
000000000029a810	b.gt	0x29a808
000000000029a814	fcmp	d0, d1
000000000029a818	b.pl	0x29aac8
000000000029a81c	fcmp	d9, d0
000000000029a820	fccmp	d9, d1, #0x2, ge
000000000029a824	b.hi	0x29aad4
000000000029a828	b	0x29ab04
000000000029a82c	mov	x0, x20
000000000029a830	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029a834	fmov	d9, d0
000000000029a838	str	xzr, [sp, #0x260]
000000000029a83c	str	xzr, [sp, #0x258]
000000000029a840	str	xzr, [sp, #0x268]
000000000029a844	add	x21, x20, #0x1a0
000000000029a848	ldp	d0, d1, [x20, #0x1a0]
000000000029a84c	add	x22, x20, #0x1b8
000000000029a850	ldp	d2, d3, [x20, #0x1b8]
000000000029a854	add	x0, sp, #0x258
000000000029a858	fmov	d4, d9
000000000029a85c	bl	__Z9LineDeltadddddPN2cs15PointTemplate3DIdEE
000000000029a860	mov	x0, x19
000000000029a864	mov	x1, x21
000000000029a868	mov	x2, x22
000000000029a86c	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
000000000029a870	fadd	d1, d8, d9
000000000029a874	fcmp	d0, d1
000000000029a878	b.ls	0x29ab04
000000000029a87c	ldr	d0, [x20, #0x180]
000000000029a880	fcmp	d0, #0.0
000000000029a884	b.le	0x29aad4
000000000029a888	ldr	d0, [x20, #0x168]
000000000029a88c	b.eq	0x29a8c4
000000000029a890	fcmp	d0, #0.0
000000000029a894	b.eq	0x29a8c4
000000000029a898	ldr	w8, [x20, #0x150]
000000000029a89c	sub	w8, w8, #0x3
000000000029a8a0	cmp	w8, #0x1
000000000029a8a4	b.hi	0x29a8c4
000000000029a8a8	ldr	w8, [x20, #0x154]
000000000029a8ac	sub	w8, w8, #0x3
000000000029a8b0	cmp	w8, #0x1
000000000029a8b4	b.hi	0x29a8c4
000000000029a8b8	ldr	d1, [x20, #0x188]
000000000029a8bc	fcmp	d1, #0.0
000000000029a8c0	b.ne	0x29aad4
000000000029a8c4	fcmp	d0, #0.0
000000000029a8c8	b.eq	0x29a940
000000000029a8cc	ldr	w8, [x20, #0x150]
000000000029a8d0	cmp	w8, #0x1
000000000029a8d4	b.eq	0x29a940
000000000029a8d8	and	w8, w8, #0xfffffffe
000000000029a8dc	cmp	w8, #0x2
000000000029a8e0	b.ne	0x29a940
000000000029a8e4	add	x8, sp, #0x18
000000000029a8e8	mov	x0, x20
000000000029a8ec	mov	w1, #0x1
000000000029a8f0	bl	__ZNK7CDArrow11GetHeadBarbEb
000000000029a8f4	add	x2, sp, #0x18
000000000029a8f8	mov	x0, x19
000000000029a8fc	mov	x1, x21
000000000029a900	bl	__ZN2cs19DistToLineSegment2DINS_15PointTemplate3DIdEEEEdRKT_S5_S5_
000000000029a904	fcmp	d0, d8
000000000029a908	b.ls	0x29ab04
000000000029a90c	ldr	w8, [x20, #0x158]
000000000029a910	cmp	w8, #0x2
000000000029a914	b.ne	0x29a93c
000000000029a918	mov	x8, sp
000000000029a91c	mov	x0, x20
; ... (truncated 155 instructions)
```

### `CDArrow::GetAdjustmentPoints(bool, bool, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&) const`

- **符号原名**：`__ZNK7CDArrow19GetAdjustmentPointsEbbRNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：402 行

```asm
0000000000299254	sub	sp, sp, #0x70
0000000000299258	stp	x22, x21, [sp, #0x40]
000000000029925c	stp	x20, x19, [sp, #0x50]
0000000000299260	stp	x29, x30, [sp, #0x60]
0000000000299264	add	x29, sp, #0x60
0000000000299268	mov	x19, x3
000000000029926c	mov	x22, x2
0000000000299270	mov	x21, x1
0000000000299274	mov	x20, x0
0000000000299278	bl	__Z14GetCurrentToolv
000000000029927c	cmp	w0, #0x6
0000000000299280	b.eq	0x299290
0000000000299284	bl	__Z14GetCurrentToolv
0000000000299288	cmp	w0, #0x1
000000000029928c	b.ne	0x299548
0000000000299290	cbz	w22, 0x29932c
0000000000299294	ldr	d0, [x20, #0x180]
0000000000299298	fcmp	d0, #0.0
000000000029929c	b.eq	0x29932c
00000000002992a0	ldr	d0, [x20, #0x168]
00000000002992a4	fcmp	d0, #0.0
00000000002992a8	b.eq	0x29932c
00000000002992ac	ldr	w8, [x20, #0x150]
00000000002992b0	sub	w8, w8, #0x3
00000000002992b4	cmp	w8, #0x1
00000000002992b8	b.hi	0x29932c
00000000002992bc	ldr	w8, [x20, #0x154]
00000000002992c0	sub	w8, w8, #0x3
00000000002992c4	cmp	w8, #0x1
00000000002992c8	b.hi	0x29932c
00000000002992cc	ldr	d0, [x20, #0x188]
00000000002992d0	fcmp	d0, #0.0
00000000002992d4	b.eq	0x29932c
00000000002992d8	stp	xzr, xzr, [sp, #0x20]
00000000002992dc	str	xzr, [sp, #0x30]
00000000002992e0	stp	xzr, xzr, [sp]
00000000002992e4	str	xzr, [sp, #0x10]
00000000002992e8	add	x1, sp, #0x20
00000000002992ec	mov	x2, sp
00000000002992f0	mov	x0, x20
00000000002992f4	bl	__ZNK7CDArrow30GetEquilibriumAdjustmentPointsERN2cs15PointTemplate3DIdEES3_
00000000002992f8	cmp	w0, #0x1
00000000002992fc	b.lt	0x299548
0000000000299300	mov	x20, x0
0000000000299304	ldp	x8, x9, [x19, #0x8]
0000000000299308	cmp	x8, x9
000000000029930c	b.eq	0x29985c
0000000000299310	ldr	q0, [sp, #0x20]
0000000000299314	str	q0, [x8]
0000000000299318	ldr	d0, [sp, #0x30]
000000000029931c	str	d0, [x8, #0x10]
0000000000299320	add	x8, x8, #0x18
0000000000299324	str	x8, [x19, #0x8]
0000000000299328	b	0x299868
000000000029932c	tbnz	w21, #0x0, 0x29933c
0000000000299330	bl	__Z14GetCurrentToolv
0000000000299334	cmp	w0, #0x1
0000000000299338	b.eq	0x299348
000000000029933c	bl	__Z14GetCurrentToolv
0000000000299340	cmp	w0, #0x6
0000000000299344	b.ne	0x299548
0000000000299348	ldr	w8, [x20, #0x220]
000000000029934c	cmn	w8, #0x1
0000000000299350	b.ne	0x299360
0000000000299354	ldr	w8, [x20, #0x224]
0000000000299358	cmn	w8, #0x1
000000000029935c	b.eq	0x2993bc
0000000000299360	ldr	d0, [x20, #0x168]
0000000000299364	fcmp	d0, #0.0
0000000000299368	b.eq	0x299400
000000000029936c	ldr	w8, [x20, #0x150]
0000000000299370	cmp	w8, #0x1
0000000000299374	b.eq	0x299400
0000000000299378	and	w8, w8, #0xfffffffe
000000000029937c	cmp	w8, #0x2
0000000000299380	b.ne	0x299400
0000000000299384	add	x8, sp, #0x20
0000000000299388	mov	x0, x20
000000000029938c	mov	w1, #0x1
0000000000299390	bl	__ZNK7CDArrow11GetHeadBarbEb
0000000000299394	ldp	x8, x9, [x19, #0x8]
0000000000299398	cmp	x8, x9
000000000029939c	b.hs	0x2993f0
00000000002993a0	ldr	q0, [sp, #0x20]
00000000002993a4	str	q0, [x8]
00000000002993a8	ldr	d0, [sp, #0x30]
00000000002993ac	str	d0, [x8, #0x10]
00000000002993b0	add	x8, x8, #0x18
00000000002993b4	str	x8, [x19, #0x8]
00000000002993b8	b	0x2993fc
00000000002993bc	add	x8, sp, #0x20
00000000002993c0	mov	x0, x20
00000000002993c4	bl	__ZNK7CDArrow12GetTailPointEv
00000000002993c8	ldp	x8, x9, [x19, #0x8]
00000000002993cc	cmp	x8, x9
00000000002993d0	b.hs	0x29955c
00000000002993d4	ldr	q0, [sp, #0x20]
00000000002993d8	str	q0, [x8]
00000000002993dc	ldr	d0, [sp, #0x30]
00000000002993e0	str	d0, [x8, #0x10]
00000000002993e4	add	x8, x8, #0x18
00000000002993e8	str	x8, [x19, #0x8]
00000000002993ec	b	0x299568
00000000002993f0	add	x1, sp, #0x20
00000000002993f4	mov	x0, x19
00000000002993f8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000002993fc	ldr	d0, [x20, #0x168]
0000000000299400	fcmp	d0, #0.0
0000000000299404	b.eq	0x299464
0000000000299408	ldr	w8, [x20, #0x150]
000000000029940c	cmp	w8, #0x4
0000000000299410	b.eq	0x29941c
0000000000299414	cmp	w8, #0x2
0000000000299418	b.ne	0x299464
000000000029941c	add	x8, sp, #0x20
0000000000299420	mov	x0, x20
0000000000299424	mov	w1, #0x0
0000000000299428	bl	__ZNK7CDArrow11GetHeadBarbEb
000000000029942c	ldp	x8, x9, [x19, #0x8]
0000000000299430	cmp	x8, x9
0000000000299434	b.hs	0x299454
0000000000299438	ldr	q0, [sp, #0x20]
000000000029943c	str	q0, [x8]
0000000000299440	ldr	d0, [sp, #0x30]
0000000000299444	str	d0, [x8, #0x10]
0000000000299448	add	x8, x8, #0x18
000000000029944c	str	x8, [x19, #0x8]
0000000000299450	b	0x299460
0000000000299454	add	x1, sp, #0x20
0000000000299458	mov	x0, x19
000000000029945c	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000299460	ldr	d0, [x20, #0x168]
0000000000299464	fcmp	d0, #0.0
0000000000299468	b.eq	0x2994d4
000000000029946c	ldr	w9, [x20, #0x150]
0000000000299470	ldr	w8, [x20, #0x154]
0000000000299474	cmp	w8, #0x1
0000000000299478	ccmp	w9, #0x1, #0x0, eq
000000000029947c	b.eq	0x2994d4
0000000000299480	and	w8, w8, #0xfffffffe
0000000000299484	cmp	w8, #0x2
0000000000299488	b.ne	0x2994d4
000000000029948c	add	x8, sp, #0x20
0000000000299490	mov	x0, x20
0000000000299494	mov	w1, #0x1
0000000000299498	bl	__ZNK7CDArrow11GetTailBarbEb
000000000029949c	ldp	x8, x9, [x19, #0x8]
00000000002994a0	cmp	x8, x9
00000000002994a4	b.hs	0x2994c4
00000000002994a8	ldr	q0, [sp, #0x20]
00000000002994ac	str	q0, [x8]
00000000002994b0	ldr	d0, [sp, #0x30]
00000000002994b4	str	d0, [x8, #0x10]
00000000002994b8	add	x8, x8, #0x18
00000000002994bc	str	x8, [x19, #0x8]
00000000002994c0	b	0x2994d0
00000000002994c4	add	x1, sp, #0x20
00000000002994c8	mov	x0, x19
00000000002994cc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000002994d0	ldr	d0, [x20, #0x168]
00000000002994d4	fcmp	d0, #0.0
00000000002994d8	b.eq	0x299548
00000000002994dc	ldr	w9, [x20, #0x150]
00000000002994e0	ldr	w8, [x20, #0x154]
00000000002994e4	cmp	w9, #0x1
00000000002994e8	b.ne	0x2994f4
00000000002994ec	cmp	w8, #0x1
00000000002994f0	b.eq	0x299548
00000000002994f4	cmp	w8, #0x4
00000000002994f8	b.eq	0x299504
00000000002994fc	cmp	w8, #0x2
0000000000299500	b.ne	0x299548
0000000000299504	add	x8, sp, #0x20
0000000000299508	mov	x0, x20
000000000029950c	mov	w1, #0x0
0000000000299510	bl	__ZNK7CDArrow11GetTailBarbEb
0000000000299514	ldp	x8, x9, [x19, #0x8]
0000000000299518	cmp	x8, x9
000000000029951c	b.hs	0x29953c
0000000000299520	ldr	q0, [sp, #0x20]
0000000000299524	str	q0, [x8]
0000000000299528	ldr	d0, [sp, #0x30]
000000000029952c	str	d0, [x8, #0x10]
0000000000299530	add	x8, x8, #0x18
0000000000299534	str	x8, [x19, #0x8]
0000000000299538	b	0x299548
000000000029953c	add	x1, sp, #0x20
0000000000299540	mov	x0, x19
0000000000299544	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000299548	ldp	x29, x30, [sp, #0x60]
000000000029954c	ldp	x20, x19, [sp, #0x50]
0000000000299550	ldp	x22, x21, [sp, #0x40]
0000000000299554	add	sp, sp, #0x70
0000000000299558	ret
000000000029955c	add	x1, sp, #0x20
0000000000299560	mov	x0, x19
0000000000299564	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000299568	ldrb	w8, [x20, #0x194]
000000000029956c	cbz	w8, 0x29964c
0000000000299570	ldp	d0, d1, [x20, #0x1a0]
0000000000299574	stp	d0, d1, [sp, #0x20]
0000000000299578	ldr	d2, [x20, #0x1b0]
000000000029957c	str	d2, [sp, #0x30]
0000000000299580	ldp	x8, x9, [x19, #0x8]
0000000000299584	cmp	x8, x9
0000000000299588	b.hs	0x2995a0
000000000029958c	stp	d0, d1, [x8]
0000000000299590	str	d2, [x8, #0x10]
0000000000299594	add	x8, x8, #0x18
0000000000299598	str	x8, [x19, #0x8]
000000000029959c	b	0x2995ac
00000000002995a0	add	x1, sp, #0x20
00000000002995a4	mov	x0, x19
00000000002995a8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
00000000002995ac	ldr	d1, [x20, #0x180]
00000000002995b0	fcmp	d1, #0.0
00000000002995b4	b.eq	0x2995f4
00000000002995b8	ldr	d0, [x20, #0x168]
00000000002995bc	fcmp	d0, #0.0
00000000002995c0	b.eq	0x2995f4
00000000002995c4	ldr	w8, [x20, #0x150]
00000000002995c8	sub	w8, w8, #0x3
00000000002995cc	cmp	w8, #0x1
00000000002995d0	b.hi	0x2995f4
00000000002995d4	ldr	w8, [x20, #0x154]
00000000002995d8	sub	w8, w8, #0x3
00000000002995dc	cmp	w8, #0x1
00000000002995e0	b.hi	0x2995f4
00000000002995e4	ldr	d1, [x20, #0x188]
00000000002995e8	fcmp	d1, #0.0
00000000002995ec	b.ne	0x299600
00000000002995f0	b	0x2996ec
00000000002995f4	fcmp	d1, #0.0
00000000002995f8	b.ne	0x2996ec
00000000002995fc	ldr	d0, [x20, #0x168]
0000000000299600	fcmp	d0, #0.0
0000000000299604	b.eq	0x2996ec
0000000000299608	ldr	w8, [x20, #0x150]
000000000029960c	sub	w8, w8, #0x2
0000000000299610	cmp	w8, #0x2
0000000000299614	b.hi	0x2996ec
0000000000299618	add	x8, sp, #0x20
000000000029961c	mov	x0, x20
0000000000299620	bl	__ZNK7CDArrow11GetHeadBaseEv
0000000000299624	ldp	x8, x9, [x19, #0x8]
0000000000299628	cmp	x8, x9
000000000029962c	b.hs	0x2996e0
0000000000299630	ldr	q0, [sp, #0x20]
0000000000299634	str	q0, [x8]
0000000000299638	ldr	d0, [sp, #0x30]
; ... (truncated 152 instructions)
```

### `CDArrow::WriteCDXSuperseded(CdSelection const&, int&) const`

- **符号原名**：`__ZNK7CDArrow18WriteCDXSupersededERK11CdSelectionRi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：364 行

```asm
00000000002a110c	stp	x22, x21, [sp, #-0x30]!
00000000002a1110	stp	x20, x19, [sp, #0x10]
00000000002a1114	stp	x29, x30, [sp, #0x20]
00000000002a1118	add	x29, sp, #0x20
00000000002a111c	mov	x20, x2
00000000002a1120	mov	x22, x1
00000000002a1124	mov	x21, x0
00000000002a1128	mov	w0, #0x1c0
00000000002a112c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002a1130	mov	x19, x0
00000000002a1134	ldr	w1, [x21, #0x2c]
00000000002a1138	bl	0x573430 ; symbol stub for: __ZN10CDXGraphicC1Ei
00000000002a113c	ldr	w8, [x21, #0x28]
00000000002a1140	tbnz	w8, #0x1f, 0x2a1154
00000000002a1144	ldr	w9, [x19, #0xf0]
00000000002a1148	orr	w9, w9, #0x8
00000000002a114c	str	w9, [x19, #0xf0]
00000000002a1150	strh	w8, [x19, #0x58]
00000000002a1154	ldr	d0, [x21, #0x160]
00000000002a1158	fcmp	d0, #0.0
00000000002a115c	mov	w8, #0x2
00000000002a1160	csinc	w8, w8, wzr, ne
00000000002a1164	str	w8, [x19, #0x138]
00000000002a1168	ldr	d1, [x21, #0x180]
00000000002a116c	fcmp	d1, #0.0
00000000002a1170	b.eq	0x2a11bc
00000000002a1174	ldr	d2, [x21, #0x168]
00000000002a1178	fcmp	d2, #0.0
00000000002a117c	b.eq	0x2a11bc
00000000002a1180	ldr	w8, [x21, #0x150]
00000000002a1184	sub	w8, w8, #0x3
00000000002a1188	cmp	w8, #0x1
00000000002a118c	b.hi	0x2a11bc
00000000002a1190	ldr	w8, [x21, #0x154]
00000000002a1194	sub	w8, w8, #0x3
00000000002a1198	cmp	w8, #0x1
00000000002a119c	b.hi	0x2a11bc
00000000002a11a0	ldr	d2, [x21, #0x188]
00000000002a11a4	fcmp	d2, #0.0
00000000002a11a8	b.eq	0x2a11bc
00000000002a11ac	fcmp	d0, #0.0
00000000002a11b0	b.ne	0x2a11bc
00000000002a11b4	mov	w8, #0x8
00000000002a11b8	b	0x2a1250
00000000002a11bc	fcmp	d1, #0.0
00000000002a11c0	b.le	0x2a11e8
00000000002a11c4	ldr	w8, [x21, #0x158]
00000000002a11c8	cmp	w8, #0x2
00000000002a11cc	b.ne	0x2a11e0
00000000002a11d0	fcmp	d0, #0.0
00000000002a11d4	b.ne	0x2a11e8
00000000002a11d8	mov	w8, #0x10
00000000002a11dc	b	0x2a1250
00000000002a11e0	fcmp	d0, #0.0
00000000002a11e4	b.eq	0x2a1244
00000000002a11e8	ldr	d1, [x21, #0x168]
00000000002a11ec	fcmp	d1, #0.0
00000000002a11f0	b.eq	0x2a1224
00000000002a11f4	ldr	w8, [x21, #0x150]
00000000002a11f8	sub	w9, w8, #0x2
00000000002a11fc	cmp	w9, #0x2
00000000002a1200	b.hi	0x2a1224
00000000002a1204	ldr	w9, [x21, #0x154]
00000000002a1208	sub	w9, w9, #0x5
00000000002a120c	cmn	w9, #0x3
00000000002a1210	b.lo	0x2a1230
00000000002a1214	fcmp	d0, #0.0
00000000002a1218	b.ne	0x2a1230
00000000002a121c	mov	w8, #0x4
00000000002a1220	b	0x2a1250
00000000002a1224	mov	w8, #0x0
00000000002a1228	str	wzr, [x19, #0x13c]
00000000002a122c	b	0x2a1254
00000000002a1230	sub	w8, w8, #0x3
00000000002a1234	cmp	w8, #0x1
00000000002a1238	b.hi	0x2a124c
00000000002a123c	mov	w8, #0x1
00000000002a1240	b	0x2a1250
00000000002a1244	mov	w8, #0x20
00000000002a1248	b	0x2a1250
00000000002a124c	mov	w8, #0x2
00000000002a1250	str	w8, [x19, #0x13c]
00000000002a1254	ldrb	w9, [x21, #0x191]
00000000002a1258	cbz	w9, 0x2a1294
00000000002a125c	ldr	d1, [x21, #0x168]
00000000002a1260	fcmp	d1, #0.0
00000000002a1264	b.eq	0x2a1288
00000000002a1268	ldr	w9, [x21, #0x150]
00000000002a126c	cmp	w9, #0x1
00000000002a1270	b.ne	0x2a1280
00000000002a1274	ldr	w9, [x21, #0x154]
00000000002a1278	cmp	w9, #0x1
00000000002a127c	b.eq	0x2a1288
00000000002a1280	fcmp	d0, #0.0
00000000002a1284	b.ne	0x2a1294
00000000002a1288	ldr	w9, [x19, #0xe8]
00000000002a128c	orr	w9, w9, #0x1
00000000002a1290	str	w9, [x19, #0xe8]
00000000002a1294	ldrb	w9, [x21, #0x190]
00000000002a1298	cbz	w9, 0x2a12d4
00000000002a129c	ldr	d1, [x21, #0x168]
00000000002a12a0	fcmp	d1, #0.0
00000000002a12a4	b.eq	0x2a12c8
00000000002a12a8	ldr	w10, [x21, #0x150]
00000000002a12ac	cmp	w10, #0x1
00000000002a12b0	b.ne	0x2a12c0
00000000002a12b4	ldr	w10, [x21, #0x154]
00000000002a12b8	cmp	w10, #0x1
00000000002a12bc	b.eq	0x2a12c8
00000000002a12c0	fcmp	d0, #0.0
00000000002a12c4	b.ne	0x2a12d4
00000000002a12c8	ldr	w10, [x19, #0xe8]
00000000002a12cc	orr	w10, w10, #0x2
00000000002a12d0	str	w10, [x19, #0xe8]
00000000002a12d4	ldrb	w10, [x21, #0x194]
00000000002a12d8	cbz	w10, 0x2a1314
00000000002a12dc	ldr	d1, [x21, #0x168]
00000000002a12e0	fcmp	d1, #0.0
00000000002a12e4	b.eq	0x2a1308
00000000002a12e8	ldr	w10, [x21, #0x150]
00000000002a12ec	cmp	w10, #0x1
00000000002a12f0	b.ne	0x2a1300
00000000002a12f4	ldr	w10, [x21, #0x154]
00000000002a12f8	cmp	w10, #0x1
00000000002a12fc	b.eq	0x2a1308
00000000002a1300	fcmp	d0, #0.0
00000000002a1304	b.ne	0x2a1314
00000000002a1308	ldr	w10, [x19, #0xe8]
00000000002a130c	orr	w10, w10, #0x4
00000000002a1310	str	w10, [x19, #0xe8]
00000000002a1314	fcmp	d0, #0.0
00000000002a1318	fmov	d2, #-0.50000000
00000000002a131c	fmov	d1, #0.50000000
00000000002a1320	fcsel	d2, d1, d2, gt
00000000002a1324	fmov	d3, #10.00000000
00000000002a1328	fmadd	d2, d0, d3, d2
00000000002a132c	fcvtzs	w10, d2
00000000002a1330	strh	w10, [x19, #0x15a]
00000000002a1334	cbz	w10, 0x2a147c
00000000002a1338	cmp	w10, #0xe11
00000000002a133c	b.lt	0x2a137c
00000000002a1340	mov	w11, #0x1c20
00000000002a1344	cmp	w10, w11
00000000002a1348	csel	w11, w10, w11, lt
00000000002a134c	sub	w11, w10, w11
00000000002a1350	add	w11, w11, #0xe0f
00000000002a1354	and	w12, w11, #0xffff
00000000002a1358	mov	w13, #0x91a3
00000000002a135c	mul	w12, w12, w13
00000000002a1360	lsr	w12, w12, #27
00000000002a1364	mov	w13, #0xe10
00000000002a1368	msub	w12, w12, w13, w11
00000000002a136c	sub	w11, w12, w11
00000000002a1370	add	w10, w10, w11
00000000002a1374	sub	w10, w10, #0xe10
00000000002a1378	strh	w10, [x19, #0x15a]
00000000002a137c	mov	w11, #-0xe11
00000000002a1380	cmp	w11, w10, sxth
00000000002a1384	b.lt	0x2a13d0
00000000002a1388	sxth	w11, w10
00000000002a138c	mov	w12, #-0x1c20
00000000002a1390	cmp	w11, w12
00000000002a1394	csel	w11, w11, w12, gt
00000000002a1398	ubfx	w12, w10, #5, #11
00000000002a139c	cmp	w12, #0x71f
00000000002a13a0	cinc	w13, w10, lo
00000000002a13a4	sub	w11, w11, w13
00000000002a13a8	cmp	w12, #0x71f
00000000002a13ac	and	w11, w11, #0xffff
00000000002a13b0	mov	w12, #0x91a3
00000000002a13b4	mul	w11, w11, w12
00000000002a13b8	lsr	w11, w11, #27
00000000002a13bc	cinc	w11, w11, lo
00000000002a13c0	mov	w12, #0xe10
00000000002a13c4	madd	w10, w11, w12, w10
00000000002a13c8	add	w10, w10, #0xe10
00000000002a13cc	strh	w10, [x19, #0x15a]
00000000002a13d0	sxth	w11, w10
00000000002a13d4	cmp	w11, #0x8ca
00000000002a13d8	b.le	0x2a13e8
00000000002a13dc	mov	w10, #0xf574
00000000002a13e0	mov	w11, #0xa8c
00000000002a13e4	b	0x2a1478
00000000002a13e8	cmp	w11, #0x5dc
00000000002a13ec	b.le	0x2a13fc
00000000002a13f0	mov	w10, #0xf8f8
00000000002a13f4	mov	w11, #0x708
00000000002a13f8	b	0x2a1478
00000000002a13fc	cmp	w11, #0x41a
00000000002a1400	b.le	0x2a1410
00000000002a1404	mov	w10, #0xfb50
00000000002a1408	mov	w11, #0x4b0
00000000002a140c	b	0x2a1478
00000000002a1410	cmp	w11, #0x0
00000000002a1414	b.le	0x2a1424
00000000002a1418	mov	w10, #0xfc7c
00000000002a141c	mov	w11, #0x384
00000000002a1420	b	0x2a1478
00000000002a1424	mov	w11, #-0x41a
00000000002a1428	cmp	w11, w10, sxth
00000000002a142c	b.ge	0x2a143c
00000000002a1430	mov	w10, #0x384
00000000002a1434	mov	w11, #0xfc7c
00000000002a1438	b	0x2a1478
00000000002a143c	mov	w11, #0xfa24
00000000002a1440	cmp	w11, w10, uxth
00000000002a1444	b.hs	0x2a1454
00000000002a1448	mov	w10, #0x4b0
00000000002a144c	mov	w11, #0xfb50
00000000002a1450	b	0x2a1478
00000000002a1454	and	w10, w10, #0xffff
00000000002a1458	mov	w11, #0xf736
00000000002a145c	mov	w12, #-0xa8c
00000000002a1460	mov	w13, #-0x708
00000000002a1464	cmp	w10, w11
00000000002a1468	csel	w11, w13, w12, hi
00000000002a146c	mov	w10, #0xa8c
00000000002a1470	mov	w12, #0x708
00000000002a1474	csel	w10, w12, w10, hi
00000000002a1478	strh	w11, [x19, #0x15a]
00000000002a147c	ldr	d2, [x21, #0x168]
00000000002a1480	mov	x11, #0x4059000000000000
00000000002a1484	fmov	d3, x11
00000000002a1488	fmadd	d1, d2, d3, d1
00000000002a148c	fabs	d1, d1
00000000002a1490	fcvtzs	w12, d1
00000000002a1494	strh	w12, [x19, #0x158]
00000000002a1498	ldr	w11, [x21, #0x150]
00000000002a149c	cmp	w11, #0x4
00000000002a14a0	b.ne	0x2a14b8
00000000002a14a4	ldr	w13, [x21, #0x154]
00000000002a14a8	cmp	w13, #0x1
00000000002a14ac	b.ne	0x2a14b8
00000000002a14b0	neg	w12, w12
00000000002a14b4	strh	w12, [x19, #0x158]
00000000002a14b8	cmp	w8, #0x20
00000000002a14bc	b.eq	0x2a14c8
00000000002a14c0	cmp	w8, #0x10
00000000002a14c4	b.ne	0x2a14e0
00000000002a14c8	sxth	w8, w12
00000000002a14cc	mov	w9, #0x4b0
00000000002a14d0	mov	w12, #0x258
00000000002a14d4	cmp	w8, #0x384
00000000002a14d8	csel	w8, w12, w9, lt
00000000002a14dc	b	0x2a1584
00000000002a14e0	tst	w12, #0xffff
00000000002a14e4	b.eq	0x2a1588
00000000002a14e8	sxth	w8, w12
00000000002a14ec	mov	w13, #0x8ca
00000000002a14f0	mov	w14, #0x5dc
; ... (truncated 114 instructions)
```

### `CDArrow::GetCurvedEquilibriumSubarrows(CDArrow&, CDArrow&) const`

- **符号原名**：`__ZNK7CDArrow29GetCurvedEquilibriumSubarrowsERS_S0_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：343 行

```asm
000000000029ab8c	sub	sp, sp, #0x160
000000000029ab90	stp	d15, d14, [sp, #0xe0]
000000000029ab94	stp	d13, d12, [sp, #0xf0]
000000000029ab98	stp	d11, d10, [sp, #0x100]
000000000029ab9c	stp	d9, d8, [sp, #0x110]
000000000029aba0	stp	x28, x27, [sp, #0x120]
000000000029aba4	stp	x22, x21, [sp, #0x130]
000000000029aba8	stp	x20, x19, [sp, #0x140]
000000000029abac	stp	x29, x30, [sp, #0x150]
000000000029abb0	add	x29, sp, #0x150
000000000029abb4	mov	x19, x2
000000000029abb8	mov	x20, x1
000000000029abbc	mov	x21, x0
000000000029abc0	add	x22, x0, #0x98
000000000029abc4	mov	x0, x1
000000000029abc8	mov	x1, x22
000000000029abcc	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
000000000029abd0	ldrb	w1, [x21, #0x191]
000000000029abd4	ldr	x8, [x20]
000000000029abd8	ldr	x8, [x8, #0x4a8]
000000000029abdc	mov	x0, x20
000000000029abe0	blr	x8
000000000029abe4	ldrb	w1, [x21, #0x190]
000000000029abe8	ldr	x8, [x20]
000000000029abec	ldr	x8, [x8, #0x4a0]
000000000029abf0	mov	x0, x20
000000000029abf4	mov	w2, #0x0
000000000029abf8	blr	x8
000000000029abfc	ldr	d0, [x21, #0x160]
000000000029ac00	mov	x0, x20
000000000029ac04	bl	__ZN7CDArrow11SetArcAngleEd
000000000029ac08	movi	d0, #0000000000000000
000000000029ac0c	mov	x0, x20
000000000029ac10	bl	__ZN7CDArrow15SetShaftSpacingEd
000000000029ac14	ldr	w1, [x21, #0x158]
000000000029ac18	mov	x0, x20
000000000029ac1c	bl	__ZN7CDArrow16SetArrowHeadTypeE16CDXArrowHeadType
000000000029ac20	ldr	d0, [x21, #0x170]
000000000029ac24	mov	x0, x20
000000000029ac28	bl	__ZN7CDArrow17SetHeadCenterSizeEd
000000000029ac2c	ldr	d0, [x21, #0x168]
000000000029ac30	mov	x0, x20
000000000029ac34	bl	__ZN7CDArrow11SetHeadSizeEd
000000000029ac38	ldr	d0, [x21, #0x178]
000000000029ac3c	mov	x0, x20
000000000029ac40	bl	__ZN7CDArrow12SetHeadWidthEd
000000000029ac44	mov	x0, x19
000000000029ac48	mov	x1, x22
000000000029ac4c	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
000000000029ac50	ldrb	w1, [x21, #0x191]
000000000029ac54	ldr	x8, [x19]
000000000029ac58	ldr	x8, [x8, #0x4a8]
000000000029ac5c	mov	x0, x19
000000000029ac60	blr	x8
000000000029ac64	ldrb	w1, [x21, #0x190]
000000000029ac68	ldr	x8, [x19]
000000000029ac6c	ldr	x8, [x8, #0x4a0]
000000000029ac70	mov	x0, x19
000000000029ac74	mov	w2, #0x0
000000000029ac78	blr	x8
000000000029ac7c	ldr	d0, [x21, #0x160]
000000000029ac80	mov	x0, x19
000000000029ac84	bl	__ZN7CDArrow11SetArcAngleEd
000000000029ac88	movi	d0, #0000000000000000
000000000029ac8c	mov	x0, x19
000000000029ac90	bl	__ZN7CDArrow15SetShaftSpacingEd
000000000029ac94	ldr	w1, [x21, #0x158]
000000000029ac98	mov	x0, x19
000000000029ac9c	bl	__ZN7CDArrow16SetArrowHeadTypeE16CDXArrowHeadType
000000000029aca0	ldr	d0, [x21, #0x170]
000000000029aca4	mov	x0, x19
000000000029aca8	bl	__ZN7CDArrow17SetHeadCenterSizeEd
000000000029acac	ldr	d0, [x21, #0x168]
000000000029acb0	mov	x0, x19
000000000029acb4	bl	__ZN7CDArrow11SetHeadSizeEd
000000000029acb8	ldr	d0, [x21, #0x178]
000000000029acbc	mov	x0, x19
000000000029acc0	bl	__ZN7CDArrow12SetHeadWidthEd
000000000029acc4	ldr	d1, [x21, #0x188]
000000000029acc8	add	x22, x21, #0x1b8
000000000029accc	ldp	d0, d2, [x21, #0x1a0]
000000000029acd0	ldp	d4, d3, [x21, #0x1b0]
000000000029acd4	fsub	d12, d0, d3
000000000029acd8	ldp	d0, d3, [x21, #0x1c0]
000000000029acdc	fsub	d11, d2, d0
000000000029ace0	fsub	d8, d4, d3
000000000029ace4	fmul	d0, d11, d11
000000000029ace8	fmadd	d0, d12, d12, d0
000000000029acec	fmadd	d0, d8, d8, d0
000000000029acf0	fsqrt	d0, d0
000000000029acf4	fmov	d2, #1.00000000
000000000029acf8	adrp	x8, 750 ; 0x588000
000000000029acfc	fcmp	d1, d2
000000000029ad00	b.ne	0x29adc8
000000000029ad04	ldr	d1, [x8, #0x3a0]
000000000029ad08	fcmp	d0, d1
000000000029ad0c	b.le	0x29ad1c
000000000029ad10	fdiv	d12, d12, d0
000000000029ad14	fdiv	d11, d11, d0
000000000029ad18	fdiv	d8, d8, d0
000000000029ad1c	ldr	d0, [x21, #0x180]
000000000029ad20	fmov	d1, #0.50000000
000000000029ad24	fmul	d9, d0, d1
000000000029ad28	mov	x0, x21
000000000029ad2c	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029ad30	fmul	d0, d9, d0
000000000029ad34	fmul	d1, d12, d0
000000000029ad38	fmul	d2, d11, d0
000000000029ad3c	fmul	d0, d8, d0
000000000029ad40	ldr	d3, [x21, #0x160]
000000000029ad44	fcmp	d3, #0.0
000000000029ad48	fmov	d3, #1.00000000
000000000029ad4c	fmov	d4, #-1.00000000
000000000029ad50	fcsel	d3, d4, d3, gt
000000000029ad54	fmul	d8, d1, d3
000000000029ad58	fmul	d9, d2, d3
000000000029ad5c	fmul	d10, d0, d3
000000000029ad60	ldp	d0, d1, [x21, #0x1a0]
000000000029ad64	fadd	d0, d0, d8
000000000029ad68	fadd	d1, d9, d1
000000000029ad6c	ldr	d2, [x21, #0x1b0]
000000000029ad70	fadd	d2, d10, d2
000000000029ad74	stp	d0, d1, [sp, #0x80]
000000000029ad78	str	d2, [sp, #0x90]
000000000029ad7c	add	x1, sp, #0x80
000000000029ad80	mov	x0, x20
000000000029ad84	mov	x2, x22
000000000029ad88	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000029ad8c	mov	x0, x20
000000000029ad90	mov	w1, #0x1
000000000029ad94	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
000000000029ad98	ldr	w1, [x21, #0x150]
000000000029ad9c	mov	x0, x20
000000000029ada0	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
000000000029ada4	ldp	d0, d1, [x21, #0x1a0]
000000000029ada8	fsub	d0, d0, d8
000000000029adac	fsub	d1, d1, d9
000000000029adb0	ldr	d2, [x21, #0x1b0]
000000000029adb4	fsub	d2, d2, d10
000000000029adb8	stp	d0, d1, [sp, #0x80]
000000000029adbc	str	d2, [sp, #0x90]
000000000029adc0	add	x1, sp, #0x80
000000000029adc4	b	0x29afa0
000000000029adc8	ldr	d9, [x8, #0x3a0]
000000000029adcc	fcmp	d0, d9
000000000029add0	b.le	0x29ade0
000000000029add4	fdiv	d12, d12, d0
000000000029add8	fdiv	d11, d11, d0
000000000029addc	fdiv	d8, d8, d0
000000000029ade0	ldr	d0, [x21, #0x180]
000000000029ade4	fmov	d10, #0.50000000
000000000029ade8	fmul	d13, d0, d10
000000000029adec	mov	x0, x21
000000000029adf0	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029adf4	fmul	d0, d13, d0
000000000029adf8	fmul	d1, d12, d0
000000000029adfc	fmul	d2, d11, d0
000000000029ae00	fmul	d0, d8, d0
000000000029ae04	ldr	d8, [x21, #0x160]
000000000029ae08	fcmp	d8, #0.0
000000000029ae0c	fmov	d11, #1.00000000
000000000029ae10	fmov	d3, #-1.00000000
000000000029ae14	fcsel	d12, d3, d11, gt
000000000029ae18	fmul	d1, d1, d12
000000000029ae1c	fmul	d2, d2, d12
000000000029ae20	fmul	d0, d0, d12
000000000029ae24	ldp	d3, d4, [x21, #0x1a0]
000000000029ae28	fadd	d5, d3, d1
000000000029ae2c	fadd	d6, d2, d4
000000000029ae30	ldr	d7, [x21, #0x1b0]
000000000029ae34	fadd	d16, d0, d7
000000000029ae38	stp	d5, d6, [x29, #-0x88]
000000000029ae3c	stur	d16, [x29, #-0x78]
000000000029ae40	fsub	d1, d3, d1
000000000029ae44	fsub	d2, d4, d2
000000000029ae48	fsub	d0, d7, d0
000000000029ae4c	stp	d1, d2, [x29, #-0xa0]
000000000029ae50	stur	d0, [x29, #-0x90]
000000000029ae54	mov	x0, x20
000000000029ae58	fmov	d0, d8
000000000029ae5c	bl	__ZN7CDArrow11SetArcAngleEd
000000000029ae60	sub	x1, x29, #0x88
000000000029ae64	mov	x0, x20
000000000029ae68	mov	x2, x22
000000000029ae6c	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000029ae70	mov	x0, x20
000000000029ae74	mov	w1, #0x1
000000000029ae78	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
000000000029ae7c	ldr	w1, [x21, #0x150]
000000000029ae80	mov	x0, x20
000000000029ae84	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
000000000029ae88	add	x8, sp, #0x80
000000000029ae8c	mov	x0, x21
000000000029ae90	bl	__ZNK7CDArrow11GetMidPointEv
000000000029ae94	ldp	d0, d1, [sp, #0x80]
000000000029ae98	ldp	d2, d3, [x21, #0x1b8]
000000000029ae9c	fsub	d14, d0, d2
000000000029aea0	fsub	d13, d1, d3
000000000029aea4	ldr	d0, [sp, #0x90]
000000000029aea8	ldr	d1, [x21, #0x1c8]
000000000029aeac	fsub	d0, d0, d1
000000000029aeb0	fmul	d1, d13, d13
000000000029aeb4	fmadd	d1, d14, d14, d1
000000000029aeb8	fmadd	d0, d0, d0, d1
000000000029aebc	fsqrt	d0, d0
000000000029aec0	fcmp	d0, d9
000000000029aec4	b.le	0x29aed0
000000000029aec8	fdiv	d14, d14, d0
000000000029aecc	fdiv	d13, d13, d0
000000000029aed0	ldr	d0, [x21, #0x180]
000000000029aed4	fmul	d9, d0, d10
000000000029aed8	mov	x0, x21
000000000029aedc	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029aee0	fmul	d0, d9, d0
000000000029aee4	fmul	d1, d14, d0
000000000029aee8	fmul	d0, d13, d0
000000000029aeec	fmul	d9, d12, d1
000000000029aef0	fmul	d10, d12, d0
000000000029aef4	ldr	d0, [x21, #0x188]
000000000029aef8	fabs	d0, d0
000000000029aefc	fcmp	d0, d11
000000000029af00	b.pl	0x29afc8
000000000029af04	fmul	d0, d8, d0
000000000029af08	mov	x0, x20
000000000029af0c	bl	__ZN7CDArrow11SetArcAngleEd
000000000029af10	mov	x8, #0x3ff0000000000000
000000000029af14	stp	x8, xzr, [sp, #0x80]
000000000029af18	stp	xzr, x8, [sp, #0x90]
000000000029af1c	stp	xzr, xzr, [sp, #0xa0]
000000000029af20	add	x8, x20, #0x1b8
000000000029af24	ldr	q0, [x8]
000000000029af28	str	q0, [sp, #0x70]
000000000029af2c	add	x8, sp, #0x40
000000000029af30	mov	x0, x20
000000000029af34	bl	__ZNK7CDArrow11GetMidPointEv
000000000029af38	ldr	q0, [sp, #0x40]
000000000029af3c	str	q0, [sp, #0x60]
000000000029af40	ldr	q0, [x22]
000000000029af44	str	q0, [sp, #0x30]
000000000029af48	add	x8, sp, #0x8
000000000029af4c	mov	x0, x21
000000000029af50	bl	__ZNK7CDArrow11GetMidPointEv
000000000029af54	ldp	d0, d1, [sp, #0x8]
000000000029af58	fadd	d0, d9, d0
000000000029af5c	fadd	d1, d10, d1
000000000029af60	stp	d0, d1, [sp, #0x20]
000000000029af64	add	x0, sp, #0x80
000000000029af68	add	x1, sp, #0x70
000000000029af6c	add	x2, sp, #0x60
000000000029af70	add	x3, sp, #0x30
; ... (truncated 93 instructions)
```

### `CDArrow::GetSubObjectHitPoint(int) const`

- **符号原名**：`__ZNK7CDArrow20GetSubObjectHitPointEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：326 行

```asm
0000000000298244	stp	x22, x21, [sp, #-0x30]!
0000000000298248	stp	x20, x19, [sp, #0x10]
000000000029824c	stp	x29, x30, [sp, #0x20]
0000000000298250	add	x29, sp, #0x20
0000000000298254	sub	sp, sp, #0x490
0000000000298258	mov	x20, x0
000000000029825c	mov	x19, x8
0000000000298260	cmp	w1, #0x1
0000000000298264	b.eq	0x29834c
0000000000298268	mov	x21, x1
000000000029826c	cbz	w1, 0x2986dc
0000000000298270	ldrb	w8, [x20, #0x194]
0000000000298274	cbz	w8, 0x298368
0000000000298278	ldr	d0, [x20, #0x168]
000000000029827c	fcmp	d0, #0.0
0000000000298280	b.le	0x2986dc
0000000000298284	ldr	d1, [x20, #0x180]
0000000000298288	fcmp	d1, #0.0
000000000029828c	b.eq	0x2983e8
0000000000298290	fcmp	d0, #0.0
0000000000298294	b.eq	0x298440
0000000000298298	ldr	w8, [x20, #0x150]
000000000029829c	sub	w8, w8, #0x3
00000000002982a0	cmp	w8, #0x1
00000000002982a4	b.hi	0x29840c
00000000002982a8	ldr	w8, [x20, #0x154]
00000000002982ac	sub	w8, w8, #0x3
00000000002982b0	cmp	w8, #0x1
00000000002982b4	b.hi	0x29840c
00000000002982b8	ldr	d1, [x20, #0x188]
00000000002982bc	fcmp	d1, #0.0
00000000002982c0	b.eq	0x29840c
00000000002982c4	ldr	d1, [x20, #0x160]
00000000002982c8	fcmp	d1, #0.0
00000000002982cc	b.eq	0x29840c
00000000002982d0	ldr	x8, [x20, #0x70]
00000000002982d4	ldr	x1, [x8, #0x8]
00000000002982d8	sub	x0, x29, #0x30
00000000002982dc	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000002982e0	ldr	x1, [x20, #0x70]
00000000002982e4	add	x0, sp, #0x240
00000000002982e8	bl	__ZN7CDArrowC2EPK4Page
00000000002982ec	ldr	x1, [x20, #0x70]
00000000002982f0	mov	x0, sp
00000000002982f4	bl	__ZN7CDArrowC2EPK4Page
00000000002982f8	add	x1, sp, #0x240
00000000002982fc	mov	x2, sp
0000000000298300	mov	x0, x20
0000000000298304	bl	__ZNK7CDArrow29GetCurvedEquilibriumSubarrowsERS_S0_
0000000000298308	sub	w9, w21, #0x9
000000000029830c	cmp	w9, #0x3
0000000000298310	b.hi	0x298608
0000000000298314	mov	x0, sp
0000000000298318	add	x8, sp, #0x240
000000000029831c	adrp	x10, 764 ; 0x594000
0000000000298320	add	x10, x10, #0xa98
0000000000298324	adr	x11, #16
0000000000298328	ldrb	w12, [x10, x9]
000000000029832c	add	x11, x11, x12, lsl #2
0000000000298330	br	x11
0000000000298334	mov	x8, sp
0000000000298338	ldr	q0, [x8, #0x1a0]
000000000029833c	str	q0, [x19]
0000000000298340	ldr	d0, [x8, #0x1b0]
0000000000298344	str	d0, [x19, #0x10]
0000000000298348	b	0x298668
000000000029834c	mov	x8, x19
0000000000298350	mov	x0, x20
0000000000298354	add	sp, sp, #0x490
0000000000298358	ldp	x29, x30, [sp, #0x20]
000000000029835c	ldp	x20, x19, [sp, #0x10]
0000000000298360	ldp	x22, x21, [sp], #0x30
0000000000298364	b	__ZNK7CDArrow12GetTailPointEv
0000000000298368	ldr	d0, [x20, #0x180]
000000000029836c	fcmp	d0, #0.0
0000000000298370	b.eq	0x2983ac
0000000000298374	ldr	d0, [x20, #0x168]
0000000000298378	fcmp	d0, #0.0
000000000029837c	b.eq	0x2983b4
0000000000298380	ldr	w8, [x20, #0x150]
0000000000298384	sub	w8, w8, #0x3
0000000000298388	cmp	w8, #0x1
000000000029838c	b.hi	0x2983b4
0000000000298390	ldr	w8, [x20, #0x154]
0000000000298394	sub	w8, w8, #0x3
0000000000298398	cmp	w8, #0x1
000000000029839c	b.hi	0x2983b4
00000000002983a0	ldr	d0, [x20, #0x188]
00000000002983a4	fcmp	d0, #0.0
00000000002983a8	b.eq	0x2983b4
00000000002983ac	mov	w8, #0x1
00000000002983b0	b	0x2983c0
00000000002983b4	ldr	w8, [x20, #0x158]
00000000002983b8	cmp	w8, #0x3
00000000002983bc	cset	w8, ne
00000000002983c0	cmp	w21, #0x2
00000000002983c4	b.ne	0x298278
00000000002983c8	cbz	w8, 0x298278
00000000002983cc	mov	x8, x19
00000000002983d0	mov	x0, x20
00000000002983d4	add	sp, sp, #0x490
00000000002983d8	ldp	x29, x30, [sp, #0x20]
00000000002983dc	ldp	x20, x19, [sp, #0x10]
00000000002983e0	ldp	x22, x21, [sp], #0x30
00000000002983e4	b	__ZNK7CDArrow11GetMidPointEv
00000000002983e8	cmp	w21, #0x3
00000000002983ec	b.ne	0x298440
00000000002983f0	mov	x8, x19
00000000002983f4	mov	x0, x20
00000000002983f8	add	sp, sp, #0x490
00000000002983fc	ldp	x29, x30, [sp, #0x20]
0000000000298400	ldp	x20, x19, [sp, #0x10]
0000000000298404	ldp	x22, x21, [sp], #0x30
0000000000298408	b	__ZNK7CDArrow11GetHeadBaseEv
000000000029840c	ldr	w8, [x20, #0x150]
0000000000298410	sub	w8, w8, #0x3
0000000000298414	cmp	w8, #0x1
0000000000298418	b.hi	0x298440
000000000029841c	ldr	w8, [x20, #0x154]
0000000000298420	sub	w8, w8, #0x3
0000000000298424	cmp	w8, #0x1
0000000000298428	b.hi	0x298440
000000000029842c	cmp	w21, #0x3
0000000000298430	b.ne	0x298440
0000000000298434	ldr	d1, [x20, #0x188]
0000000000298438	fcmp	d1, #0.0
000000000029843c	b.ne	0x2983f0
0000000000298440	fcmp	d0, #0.0
0000000000298444	b.eq	0x298530
0000000000298448	ldr	w8, [x20, #0x150]
000000000029844c	cmp	w8, #0x1
0000000000298450	b.ne	0x298468
0000000000298454	ldr	w9, [x20, #0x154]
0000000000298458	cmp	w9, #0x1
000000000029845c	b.ne	0x29848c
0000000000298460	mov	w10, #0x0
0000000000298464	b	0x2984ec
0000000000298468	cmp	w21, #0x4
000000000029846c	b.ne	0x29848c
0000000000298470	and	w9, w8, #0xfffffffe
0000000000298474	cmp	w9, #0x2
0000000000298478	b.ne	0x29848c
000000000029847c	mov	x8, x19
0000000000298480	mov	x0, x20
0000000000298484	mov	w1, #0x1
0000000000298488	b	0x2984b0
000000000029848c	cmp	w8, #0x2
0000000000298490	ccmp	w8, #0x4, #0x4, ne
0000000000298494	cset	w9, eq
0000000000298498	cmp	w21, #0x5
000000000029849c	b.ne	0x2984c4
00000000002984a0	cbz	w9, 0x2984c4
00000000002984a4	mov	x8, x19
00000000002984a8	mov	x0, x20
00000000002984ac	mov	w1, #0x0
00000000002984b0	add	sp, sp, #0x490
00000000002984b4	ldp	x29, x30, [sp, #0x20]
00000000002984b8	ldp	x20, x19, [sp, #0x10]
00000000002984bc	ldp	x22, x21, [sp], #0x30
00000000002984c0	b	__ZNK7CDArrow11GetHeadBarbEb
00000000002984c4	ldr	w9, [x20, #0x154]
00000000002984c8	cmp	w8, #0x1
00000000002984cc	ccmp	w9, #0x1, #0x0, eq
00000000002984d0	cset	w10, ne
00000000002984d4	b.eq	0x2984ec
00000000002984d8	sub	w11, w9, #0x3
00000000002984dc	cmp	w11, #0x2
00000000002984e0	b.hs	0x2984ec
00000000002984e4	mov	w10, #0x1
00000000002984e8	b	0x2984f8
00000000002984ec	cmp	w9, #0x2
00000000002984f0	cset	w11, eq
00000000002984f4	and	w10, w10, w11
00000000002984f8	cmp	w21, #0x6
00000000002984fc	b.ne	0x298520
0000000000298500	cbz	w10, 0x298520
0000000000298504	mov	x8, x19
0000000000298508	mov	x0, x20
000000000029850c	add	sp, sp, #0x490
0000000000298510	ldp	x29, x30, [sp, #0x20]
0000000000298514	ldp	x20, x19, [sp, #0x10]
0000000000298518	ldp	x22, x21, [sp], #0x30
000000000029851c	b	__ZNK7CDArrow11GetTailBaseEv
0000000000298520	cmp	w8, #0x1
0000000000298524	b.ne	0x2985ac
0000000000298528	cmp	w9, #0x1
000000000029852c	b.ne	0x2985ac
0000000000298530	sub	w8, w21, #0x9
0000000000298534	cmp	w8, #0x3
0000000000298538	b.hi	0x2986dc
000000000029853c	adrp	x9, 764 ; 0x594000
0000000000298540	add	x9, x9, #0xa94
0000000000298544	adr	x10, #16
0000000000298548	ldrb	w11, [x9, x8]
000000000029854c	add	x10, x10, x11, lsl #2
0000000000298550	br	x10
0000000000298554	mov	x8, x19
0000000000298558	mov	x0, x20
000000000029855c	mov	w1, #0x1
0000000000298560	b	0x298580
0000000000298564	mov	x8, x19
0000000000298568	mov	x0, x20
000000000029856c	mov	w1, #0x1
0000000000298570	b	0x298594
0000000000298574	mov	x8, x19
0000000000298578	mov	x0, x20
000000000029857c	mov	w1, #0x0
0000000000298580	mov	w2, #0x1
0000000000298584	b	0x298598
0000000000298588	mov	x8, x19
000000000029858c	mov	x0, x20
0000000000298590	mov	w1, #0x0
0000000000298594	mov	w2, #0x0
0000000000298598	add	sp, sp, #0x490
000000000029859c	ldp	x29, x30, [sp, #0x20]
00000000002985a0	ldp	x20, x19, [sp, #0x10]
00000000002985a4	ldp	x22, x21, [sp], #0x30
00000000002985a8	b	__ZNK7CDArrow11GetShaftEndEbb
00000000002985ac	cmp	w21, #0x7
00000000002985b0	b.ne	0x2985d0
00000000002985b4	and	w8, w9, #0xfffffffe
00000000002985b8	cmp	w8, #0x2
00000000002985bc	b.ne	0x2985d0
00000000002985c0	mov	x8, x19
00000000002985c4	mov	x0, x20
00000000002985c8	mov	w1, #0x1
00000000002985cc	b	0x2985f4
00000000002985d0	cmp	w9, #0x2
00000000002985d4	ccmp	w9, #0x4, #0x4, ne
00000000002985d8	cset	w8, eq
00000000002985dc	cmp	w21, #0x8
00000000002985e0	b.ne	0x298530
00000000002985e4	cbz	w8, 0x298530
00000000002985e8	mov	x8, x19
00000000002985ec	mov	x0, x20
00000000002985f0	mov	w1, #0x0
00000000002985f4	add	sp, sp, #0x490
00000000002985f8	ldp	x29, x30, [sp, #0x20]
00000000002985fc	ldp	x20, x19, [sp, #0x10]
0000000000298600	ldp	x22, x21, [sp], #0x30
0000000000298604	b	__ZNK7CDArrow11GetTailBarbEb
0000000000298608	ldr	d0, [x20, #0x168]
000000000029860c	fcmp	d0, #0.0
0000000000298610	b.eq	0x298684
0000000000298614	ldr	w8, [x20, #0x150]
0000000000298618	cmp	w8, #0x1
000000000029861c	b.eq	0x298684
0000000000298620	and	w8, w8, #0xfffffffe
0000000000298624	cmp	w8, #0x2
0000000000298628	b.ne	0x298684
; ... (truncated 76 instructions)
```

### `CDArrow::GetShaftEnd(bool, bool) const`

- **符号原名**：`__ZNK7CDArrow11GetShaftEndEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：306 行

```asm
000000000029b184	sub	sp, sp, #0xb0
000000000029b188	stp	d15, d14, [sp, #0x40]
000000000029b18c	stp	d13, d12, [sp, #0x50]
000000000029b190	stp	d11, d10, [sp, #0x60]
000000000029b194	stp	d9, d8, [sp, #0x70]
000000000029b198	stp	x22, x21, [sp, #0x80]
000000000029b19c	stp	x20, x19, [sp, #0x90]
000000000029b1a0	stp	x29, x30, [sp, #0xa0]
000000000029b1a4	add	x29, sp, #0xa0
000000000029b1a8	mov	x22, x2
000000000029b1ac	mov	x21, x1
000000000029b1b0	mov	x20, x0
000000000029b1b4	mov	x19, x8
000000000029b1b8	ldr	d0, [x0, #0x180]
000000000029b1bc	fcmp	d0, #0.0
000000000029b1c0	b.eq	0x29b218
000000000029b1c4	ldr	d1, [x20, #0x168]
000000000029b1c8	fcmp	d1, #0.0
000000000029b1cc	b.eq	0x29b218
000000000029b1d0	ldr	w8, [x20, #0x150]
000000000029b1d4	sub	w8, w8, #0x3
000000000029b1d8	cmp	w8, #0x1
000000000029b1dc	b.hi	0x29b218
000000000029b1e0	ldr	w8, [x20, #0x154]
000000000029b1e4	sub	w8, w8, #0x3
000000000029b1e8	cmp	w8, #0x1
000000000029b1ec	b.hi	0x29b218
000000000029b1f0	ldr	d1, [x20, #0x188]
000000000029b1f4	fcmp	d1, #0.0
000000000029b1f8	b.eq	0x29b218
000000000029b1fc	ldr	d1, [x20, #0x160]
000000000029b200	fcmp	d1, #0.0
000000000029b204	b.eq	0x29b218
000000000029b208	cmp	w22, #0x0
000000000029b20c	cbz	w21, 0x29b3cc
000000000029b210	mov	w8, #0x9
000000000029b214	b	0x29b3d0
000000000029b218	fcmp	d0, #0.0
000000000029b21c	b.ne	0x29b238
000000000029b220	cbz	w21, 0x29b3a0
000000000029b224	ldr	q0, [x20, #0x1a0]
000000000029b228	str	q0, [x19]
000000000029b22c	ldr	d0, [x20, #0x1b0]
000000000029b230	str	d0, [x19, #0x10]
000000000029b234	b	0x29b628
000000000029b238	add	x8, sp, #0x28
000000000029b23c	mov	x0, x20
000000000029b240	bl	__ZNK7CDArrow12GetTailPointEv
000000000029b244	ldr	d0, [sp, #0x30]
000000000029b248	ldp	d9, d1, [x20, #0x1a0]
000000000029b24c	fsub	d8, d0, d1
000000000029b250	add	x8, sp, #0x10
000000000029b254	mov	x0, x20
000000000029b258	bl	__ZNK7CDArrow12GetTailPointEv
000000000029b25c	ldr	d0, [sp, #0x10]
000000000029b260	fsub	d9, d9, d0
000000000029b264	ldr	d10, [x20, #0x180]
000000000029b268	mov	x0, x20
000000000029b26c	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029b270	fmul	d1, d9, d9
000000000029b274	fmadd	d2, d8, d8, d1
000000000029b278	movi	d1, #0000000000000000
000000000029b27c	fadd	d2, d2, d1
000000000029b280	fsqrt	d2, d2
000000000029b284	adrp	x8, 749 ; 0x588000
000000000029b288	ldr	d3, [x8, #0x3a0]
000000000029b28c	fcmp	d2, d3
000000000029b290	b.le	0x29b2b4
000000000029b294	fmul	d0, d10, d0
000000000029b298	fmov	d1, #0.50000000
000000000029b29c	fmul	d0, d0, d1
000000000029b2a0	fdiv	d0, d0, d2
000000000029b2a4	fmul	d8, d8, d0
000000000029b2a8	fmul	d9, d9, d0
000000000029b2ac	movi	d1, #0000000000000000
000000000029b2b0	fmul	d1, d0, d1
000000000029b2b4	fneg	d0, d8
000000000029b2b8	fneg	d2, d9
000000000029b2bc	fneg	d3, d1
000000000029b2c0	cmp	w22, #0x0
000000000029b2c4	fcsel	d10, d0, d8, ne
000000000029b2c8	fcsel	d9, d2, d9, ne
000000000029b2cc	fcsel	d8, d3, d1, ne
000000000029b2d0	ldr	d0, [x20, #0x180]
000000000029b2d4	fcmp	d0, #0.0
000000000029b2d8	b.eq	0x29b5e4
000000000029b2dc	ldr	d0, [x20, #0x168]
000000000029b2e0	fcmp	d0, #0.0
000000000029b2e4	b.eq	0x29b5e4
000000000029b2e8	ldr	w8, [x20, #0x150]
000000000029b2ec	sub	w8, w8, #0x3
000000000029b2f0	cmp	w8, #0x1
000000000029b2f4	b.hi	0x29b5e4
000000000029b2f8	ldr	w8, [x20, #0x154]
000000000029b2fc	sub	w8, w8, #0x3
000000000029b300	cmp	w8, #0x1
000000000029b304	b.hi	0x29b5e4
000000000029b308	ldr	d0, [x20, #0x188]
000000000029b30c	fcmp	d0, #0.0
000000000029b310	b.eq	0x29b5e4
000000000029b314	fmov	d1, #1.00000000
000000000029b318	fcmp	d0, d1
000000000029b31c	b.eq	0x29b5e4
000000000029b320	b.pl	0x29b45c
000000000029b324	ldp	d11, d12, [x20, #0x1a0]
000000000029b328	ldr	d13, [x20, #0x1b0]
000000000029b32c	add	x8, sp, #0x28
000000000029b330	mov	x0, x20
000000000029b334	bl	__ZNK7CDArrow12GetTailPointEv
000000000029b338	ldp	d0, d1, [sp, #0x28]
000000000029b33c	fsub	d0, d11, d0
000000000029b340	fsub	d1, d12, d1
000000000029b344	ldr	d2, [sp, #0x38]
000000000029b348	fsub	d2, d13, d2
000000000029b34c	fmov	d3, #0.50000000
000000000029b350	fmul	d4, d0, d3
000000000029b354	fmul	d1, d1, d3
000000000029b358	fmul	d2, d2, d3
000000000029b35c	ldr	d0, [x20, #0x188]
000000000029b360	fmov	d3, #1.00000000
000000000029b364	fsub	d3, d3, d0
000000000029b368	fmul	d13, d4, d3
000000000029b36c	fmul	d12, d1, d3
000000000029b370	fmul	d11, d2, d3
000000000029b374	ldr	d1, [x20, #0x168]
000000000029b378	fcmp	d1, #0.0
000000000029b37c	b.eq	0x29b400
000000000029b380	ldr	w8, [x20, #0x150]
000000000029b384	cmp	w8, #0x2
000000000029b388	b.eq	0x29b394
000000000029b38c	cmp	w8, #0x4
000000000029b390	b.ne	0x29b418
000000000029b394	cbz	w21, 0x29b42c
000000000029b398	cbnz	w22, 0x29b578
000000000029b39c	b	0x29b42c
000000000029b3a0	mov	x8, x19
000000000029b3a4	mov	x0, x20
000000000029b3a8	ldp	x29, x30, [sp, #0xa0]
000000000029b3ac	ldp	x20, x19, [sp, #0x90]
000000000029b3b0	ldp	x22, x21, [sp, #0x80]
000000000029b3b4	ldp	d9, d8, [sp, #0x70]
000000000029b3b8	ldp	d11, d10, [sp, #0x60]
000000000029b3bc	ldp	d13, d12, [sp, #0x50]
000000000029b3c0	ldp	d15, d14, [sp, #0x40]
000000000029b3c4	add	sp, sp, #0xb0
000000000029b3c8	b	__ZNK7CDArrow12GetTailPointEv
000000000029b3cc	mov	w8, #0xb
000000000029b3d0	cinc	w1, w8, eq
000000000029b3d4	mov	x8, x19
000000000029b3d8	mov	x0, x20
000000000029b3dc	ldp	x29, x30, [sp, #0xa0]
000000000029b3e0	ldp	x20, x19, [sp, #0x90]
000000000029b3e4	ldp	x22, x21, [sp, #0x80]
000000000029b3e8	ldp	d9, d8, [sp, #0x70]
000000000029b3ec	ldp	d11, d10, [sp, #0x60]
000000000029b3f0	ldp	d13, d12, [sp, #0x50]
000000000029b3f4	ldp	d15, d14, [sp, #0x40]
000000000029b3f8	add	sp, sp, #0xb0
000000000029b3fc	b	__ZNK7CDArrow20GetSubObjectHitPointEi
000000000029b400	ldr	w8, [x20, #0x158]
000000000029b404	cmp	w8, #0x3
000000000029b408	b.ne	0x29b44c
000000000029b40c	cbz	w22, 0x29b44c
000000000029b410	tbnz	w21, #0x0, 0x29b578
000000000029b414	b	0x29b44c
000000000029b418	ldr	w9, [x20, #0x158]
000000000029b41c	cmp	w9, #0x3
000000000029b420	b.ne	0x29b42c
000000000029b424	cbz	w22, 0x29b42c
000000000029b428	tbnz	w21, #0x0, 0x29b578
000000000029b42c	ldr	w9, [x20, #0x154]
000000000029b430	cmp	w9, #0x1
000000000029b434	ccmp	w8, #0x1, #0x0, eq
000000000029b438	b.eq	0x29b448
000000000029b43c	and	w8, w9, #0xfffffffe
000000000029b440	cmp	w8, #0x2
000000000029b444	b.eq	0x29b454
000000000029b448	ldr	w8, [x20, #0x158]
000000000029b44c	cmp	w8, #0x3
000000000029b450	b.ne	0x29b45c
000000000029b454	tbnz	w21, #0x0, 0x29b45c
000000000029b458	tbz	w22, #0x0, 0x29b5b8
000000000029b45c	fmov	d1, #1.00000000
000000000029b460	fcmp	d0, d1
000000000029b464	b.le	0x29b5e4
000000000029b468	ldp	d12, d13, [x20, #0x1a0]
000000000029b46c	ldr	d14, [x20, #0x1b0]
000000000029b470	add	x8, sp, #0x28
000000000029b474	mov	x0, x20
000000000029b478	bl	__ZNK7CDArrow12GetTailPointEv
000000000029b47c	ldp	d0, d1, [sp, #0x28]
000000000029b480	fsub	d0, d12, d0
000000000029b484	fsub	d1, d13, d1
000000000029b488	ldr	d2, [sp, #0x38]
000000000029b48c	fsub	d2, d14, d2
000000000029b490	fmov	d12, #0.50000000
000000000029b494	fmul	d3, d0, d12
000000000029b498	fmul	d0, d1, d12
000000000029b49c	stp	d0, d3, [sp]
000000000029b4a0	fmul	d15, d2, d12
000000000029b4a4	ldp	d11, d13, [x20, #0x1a0]
000000000029b4a8	ldr	d14, [x20, #0x1b0]
000000000029b4ac	add	x8, sp, #0x10
000000000029b4b0	mov	x0, x20
000000000029b4b4	bl	__ZNK7CDArrow11GetHeadBaseEv
000000000029b4b8	ldp	d0, d1, [sp, #0x10]
000000000029b4bc	fsub	d0, d11, d0
000000000029b4c0	fsub	d1, d13, d1
000000000029b4c4	ldr	d2, [sp, #0x20]
000000000029b4c8	fsub	d2, d14, d2
000000000029b4cc	fmul	d0, d0, d12
000000000029b4d0	fmul	d1, d1, d12
000000000029b4d4	fmul	d2, d2, d12
000000000029b4d8	ldr	d3, [sp, #0x8]
000000000029b4dc	fsub	d0, d3, d0
000000000029b4e0	ldr	d3, [sp]
000000000029b4e4	fsub	d1, d3, d1
000000000029b4e8	fsub	d2, d15, d2
000000000029b4ec	ldr	d3, [x20, #0x188]
000000000029b4f0	fmov	d4, #1.00000000
000000000029b4f4	fdiv	d3, d4, d3
000000000029b4f8	fsub	d3, d4, d3
000000000029b4fc	fmul	d13, d0, d3
000000000029b500	fmul	d12, d1, d3
000000000029b504	fmul	d11, d2, d3
000000000029b508	ldr	d0, [x20, #0x168]
000000000029b50c	fcmp	d0, #0.0
000000000029b510	b.eq	0x29b54c
000000000029b514	ldr	w8, [x20, #0x150]
000000000029b518	cmp	w8, #0x1
000000000029b51c	b.eq	0x29b564
000000000029b520	and	w9, w8, #0xfffffffe
000000000029b524	cmp	w9, #0x2
000000000029b528	b.ne	0x29b564
000000000029b52c	cbz	w21, 0x29b534
000000000029b530	cbz	w22, 0x29b578
000000000029b534	ldr	w9, [x20, #0x154]
000000000029b538	cmp	w9, #0x2
000000000029b53c	b.eq	0x29b5b0
000000000029b540	cmp	w9, #0x4
000000000029b544	b.eq	0x29b5b0
000000000029b548	b	0x29b5a4
000000000029b54c	ldr	w8, [x20, #0x158]
000000000029b550	cmp	w8, #0x3
000000000029b554	b.ne	0x29b5a4
000000000029b558	cbz	w21, 0x29b5a4
000000000029b55c	tbz	w22, #0x0, 0x29b578
000000000029b560	b	0x29b5a4
000000000029b564	ldr	w9, [x20, #0x158]
000000000029b568	cmp	w9, #0x3
; ... (truncated 56 instructions)
```

### `CDArrow::GetMidPoint() const`

- **符号原名**：`__ZNK7CDArrow11GetMidPointEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：303 行

```asm
00000000002965b0	sub	sp, sp, #0x120
00000000002965b4	stp	d15, d14, [sp, #0xa0]
00000000002965b8	stp	d13, d12, [sp, #0xb0]
00000000002965bc	stp	d11, d10, [sp, #0xc0]
00000000002965c0	stp	d9, d8, [sp, #0xd0]
00000000002965c4	stp	x24, x23, [sp, #0xe0]
00000000002965c8	stp	x22, x21, [sp, #0xf0]
00000000002965cc	stp	x20, x19, [sp, #0x100]
00000000002965d0	stp	x29, x30, [sp, #0x110]
00000000002965d4	add	x29, sp, #0x110
00000000002965d8	mov	x20, x0
00000000002965dc	mov	x19, x8
00000000002965e0	ldr	d0, [x0, #0x160]
00000000002965e4	fcmp	d0, #0.0
00000000002965e8	b.eq	0x2967fc
00000000002965ec	mov	x0, x20
00000000002965f0	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
00000000002965f4	ldr	x0, [x20, #0x148]
00000000002965f8	add	x21, x20, #0x1b8
00000000002965fc	add	x8, sp, #0x80
0000000000296600	mov	x1, x21
0000000000296604	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000296608	ldp	d0, d1, [sp, #0x80]
000000000029660c	movi	d8, #0000000000000000
0000000000296610	fsub	d9, d8, d0
0000000000296614	fsub	d10, d8, d1
0000000000296618	ldr	d0, [x20, #0x160]
000000000029661c	fmov	d1, #0.50000000
0000000000296620	fmul	d0, d0, d1
0000000000296624	adrp	x8, 757 ; 0x58b000
0000000000296628	ldr	d1, [x8, #0x5e0]
000000000029662c	fmul	d0, d0, d1
0000000000296630	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000296634	fneg	d2, d0
0000000000296638	fmul	d3, d0, d8
000000000029663c	fsub	d11, d1, d3
0000000000296640	fmadd	d12, d1, d8, d0
0000000000296644	fnmsub	d8, d1, d8, d0
0000000000296648	fadd	d13, d1, d3
000000000029664c	fmul	d2, d10, d2
0000000000296650	fmadd	d14, d1, d9, d2
0000000000296654	fmul	d0, d9, d0
0000000000296658	fmadd	d9, d1, d10, d0
000000000029665c	mov	x0, x20
0000000000296660	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000296664	ldr	x0, [x20, #0x148]
0000000000296668	add	x8, sp, #0x80
000000000029666c	mov	x1, x21
0000000000296670	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000296674	ldp	d0, d1, [sp, #0x80]
0000000000296678	fadd	d10, d0, d14
000000000029667c	fadd	d9, d9, d1
0000000000296680	mov	x0, x20
0000000000296684	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000296688	ldr	x21, [x20, #0x140]
000000000029668c	mov	x0, x20
0000000000296690	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000296694	ldr	x0, [x20, #0x148]
0000000000296698	add	x1, x20, #0x1a0
000000000029669c	add	x8, sp, #0x40
00000000002966a0	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
00000000002966a4	ldp	d0, d1, [sp, #0x40]
00000000002966a8	fmul	d2, d8, d1
00000000002966ac	fmadd	d2, d11, d0, d2
00000000002966b0	fadd	d2, d10, d2
00000000002966b4	fmul	d1, d13, d1
00000000002966b8	fmadd	d0, d12, d0, d1
00000000002966bc	fadd	d0, d9, d0
00000000002966c0	stp	d2, d0, [sp, #0x60]
00000000002966c4	ldr	d0, [sp, #0x50]
00000000002966c8	str	d0, [sp, #0x70]
00000000002966cc	add	x8, sp, #0x80
00000000002966d0	add	x1, sp, #0x60
00000000002966d4	mov	x0, x21
00000000002966d8	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
00000000002966dc	ldr	x8, [x20]
00000000002966e0	ldr	x8, [x8, #0xb8]
00000000002966e4	mov	x0, x20
00000000002966e8	blr	x8
00000000002966ec	ldr	x22, [x20, #0x200]
00000000002966f0	cbz	x22, 0x2967ec
00000000002966f4	ldp	x23, x8, [x22, #0x180]
00000000002966f8	cmp	x23, x8
00000000002966fc	b.eq	0x2967ec
0000000000296700	sub	x8, x8, x23
0000000000296704	asr	x8, x8, #3
0000000000296708	mov	x9, #-0x5555555555555556
000000000029670c	movk	x9, #0xaaab
0000000000296710	mul	x8, x8, x9
0000000000296714	lsr	x9, x8, #1
0000000000296718	mov	w10, #0x18
000000000029671c	madd	x21, x9, x10, x23
0000000000296720	ldr	q0, [x21]
0000000000296724	str	q0, [sp, #0x60]
0000000000296728	ldr	d0, [x21, #0x10]
000000000029672c	str	d0, [sp, #0x70]
0000000000296730	ldp	d0, d1, [sp, #0x80]
0000000000296734	ldp	d2, d3, [x21]
0000000000296738	fsub	d0, d0, d2
000000000029673c	fsub	d1, d1, d3
0000000000296740	fmul	d1, d1, d1
0000000000296744	fmadd	d9, d0, d0, d1
0000000000296748	cmp	x8, #0x2
000000000029674c	b.lo	0x296848
0000000000296750	mov	x23, x21
0000000000296754	ldr	q0, [x23, #-0x18]!
0000000000296758	str	q0, [sp, #0x40]
000000000029675c	ldur	d0, [x21, #-0x8]
0000000000296760	str	d0, [sp, #0x50]
0000000000296764	add	x0, sp, #0x80
0000000000296768	add	x2, sp, #0x40
000000000029676c	mov	x1, x21
0000000000296770	bl	__ZN2cs12PointBetweenIdEEbRKNS_15PointTemplate3DIT_EES5_S5_
0000000000296774	tbz	w0, #0x0, 0x2967a8
0000000000296778	add	x8, sp, #0x20
000000000029677c	add	x0, sp, #0x80
0000000000296780	add	x2, sp, #0x40
0000000000296784	mov	x1, x21
0000000000296788	mov	w3, #0x1
000000000029678c	mov	w4, #0x1
0000000000296790	bl	__ZN2cs20NearestPointOnLine2DINS_15PointTemplate3DIdEEEET_RKS3_S5_S5_bb
0000000000296794	ldr	d0, [sp, #0x20]
0000000000296798	str	d0, [sp, #0x40]
000000000029679c	ldur	q1, [sp, #0x28]
00000000002967a0	stur	q1, [sp, #0x48]
00000000002967a4	b	0x2967ac
00000000002967a8	ldp	d0, d1, [sp, #0x40]
00000000002967ac	ldp	d2, d3, [sp, #0x80]
00000000002967b0	fsub	d2, d2, d0
00000000002967b4	fsub	d3, d3, d1
00000000002967b8	fmul	d3, d3, d3
00000000002967bc	fmadd	d8, d2, d2, d3
00000000002967c0	fcmp	d8, d9
00000000002967c4	b.gt	0x296844
00000000002967c8	stp	d0, d1, [sp, #0x60]
00000000002967cc	ldr	d0, [sp, #0x50]
00000000002967d0	str	d0, [sp, #0x70]
00000000002967d4	ldr	x8, [x22, #0x180]
00000000002967d8	fmov	d9, d8
00000000002967dc	mov	x21, x23
00000000002967e0	cmp	x23, x8
00000000002967e4	b.ne	0x296754
00000000002967e8	b	0x29684c
00000000002967ec	ldr	q0, [sp, #0x80]
00000000002967f0	str	q0, [x19]
00000000002967f4	ldr	d0, [sp, #0x90]
00000000002967f8	b	0x296a40
00000000002967fc	ldr	d8, [x20, #0x1b0]
0000000000296800	ldr	q0, [x20, #0x1a0]
0000000000296804	str	q0, [sp, #0x10]
0000000000296808	add	x8, sp, #0x80
000000000029680c	mov	x0, x20
0000000000296810	bl	__ZNK7CDArrow12GetTailPointEv
0000000000296814	ldr	q0, [sp, #0x80]
0000000000296818	ldr	q1, [sp, #0x10]
000000000029681c	fadd.2d	v0, v1, v0
0000000000296820	ldr	d1, [sp, #0x90]
0000000000296824	fadd	d1, d8, d1
0000000000296828	fmov.2d	v2, #0.50000000
000000000029682c	fmul.2d	v0, v0, v2
0000000000296830	fmov	d2, #0.50000000
0000000000296834	fmul	d1, d1, d2
0000000000296838	str	q0, [x19]
000000000029683c	str	d1, [x19, #0x10]
0000000000296840	b	0x296a44
0000000000296844	mov	x23, x21
0000000000296848	fmov	d8, d9
000000000029684c	ldr	x8, [x22, #0x188]
0000000000296850	cmp	x23, x8
0000000000296854	b.eq	0x296900
0000000000296858	add	x23, x23, #0x18
000000000029685c	cmp	x23, x8
0000000000296860	b.eq	0x296900
0000000000296864	sub	x21, x23, #0x18
0000000000296868	ldr	q0, [x23]
000000000029686c	str	q0, [sp, #0x40]
0000000000296870	ldr	d0, [x23, #0x10]
0000000000296874	str	d0, [sp, #0x50]
0000000000296878	add	x0, sp, #0x80
000000000029687c	add	x2, sp, #0x40
0000000000296880	mov	x1, x21
0000000000296884	bl	__ZN2cs12PointBetweenIdEEbRKNS_15PointTemplate3DIT_EES5_S5_
0000000000296888	tbz	w0, #0x0, 0x2968bc
000000000029688c	add	x8, sp, #0x20
0000000000296890	add	x0, sp, #0x80
0000000000296894	add	x2, sp, #0x40
0000000000296898	mov	x1, x21
000000000029689c	mov	w3, #0x1
00000000002968a0	mov	w4, #0x1
00000000002968a4	bl	__ZN2cs20NearestPointOnLine2DINS_15PointTemplate3DIdEEEET_RKS3_S5_S5_bb
00000000002968a8	ldr	d0, [sp, #0x20]
00000000002968ac	str	d0, [sp, #0x40]
00000000002968b0	ldur	q1, [sp, #0x28]
00000000002968b4	stur	q1, [sp, #0x48]
00000000002968b8	b	0x2968c0
00000000002968bc	ldp	d0, d1, [sp, #0x40]
00000000002968c0	ldp	d2, d3, [sp, #0x80]
00000000002968c4	fsub	d2, d2, d0
00000000002968c8	fsub	d3, d3, d1
00000000002968cc	fmul	d3, d3, d3
00000000002968d0	fmadd	d2, d2, d2, d3
00000000002968d4	fcmp	d2, d8
00000000002968d8	b.gt	0x296900
00000000002968dc	stp	d0, d1, [sp, #0x60]
00000000002968e0	ldr	d0, [sp, #0x50]
00000000002968e4	str	d0, [sp, #0x70]
00000000002968e8	ldr	x8, [x22, #0x188]
00000000002968ec	add	x9, x23, #0x18
00000000002968f0	fmov	d8, d2
00000000002968f4	cmp	x23, x8
00000000002968f8	mov	x23, x9
00000000002968fc	b.ne	0x29685c
0000000000296900	ldrb	w8, [x20, #0x190]
0000000000296904	cbz	w8, 0x296914
0000000000296908	mov	x0, x20
000000000029690c	bl	__ZNK8CDObject14GetPropBoldWidEv
0000000000296910	b	0x29691c
0000000000296914	mov	x0, x20
0000000000296918	bl	__ZNK8CDObject14GetPropLineWidEv
000000000029691c	fmov	d1, #0.50000000
0000000000296920	fmul	d0, d0, d1
0000000000296924	add	x0, sp, #0x60
0000000000296928	bl	__Z22CDArrowGetMidPointImplRN2cs15PointTemplate3DIdEEd
000000000029692c	ldr	x8, [x20]
0000000000296930	ldr	x9, [x8, #0x440]
0000000000296934	add	x8, sp, #0x40
0000000000296938	mov	x0, x20
000000000029693c	blr	x9
0000000000296940	ldp	d0, d1, [sp, #0x60]
0000000000296944	ldp	d3, d2, [sp, #0x40]
0000000000296948	fcmp	d0, d3
000000000029694c	b.ne	0x296958
0000000000296950	fabd	d0, d1, d2
0000000000296954	b	0x29697c
0000000000296958	fcmp	d1, d2
000000000029695c	b.ne	0x296968
0000000000296960	fabd	d0, d0, d3
0000000000296964	b	0x29697c
0000000000296968	fsub	d0, d3, d0
000000000029696c	fsub	d1, d2, d1
0000000000296970	fmul	d1, d1, d1
0000000000296974	fmadd	d0, d0, d0, d1
0000000000296978	fsqrt	d0, d0
000000000029697c	str	q0, [sp, #0x10]
0000000000296980	ldr	x8, [x20]
0000000000296984	ldr	x9, [x8, #0x440]
0000000000296988	add	x8, sp, #0x40
000000000029698c	mov	x0, x20
0000000000296990	blr	x9
0000000000296994	ldp	d0, d1, [sp, #0x80]
; ... (truncated 53 instructions)
```

### `CDArrow::WriteCDX(CdSelection const&, int&, CDXGraphicObject*) const`

- **符号原名**：`__ZNK7CDArrow8WriteCDXERK11CdSelectionRiP16CDXGraphicObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：265 行

```asm
00000000002a1764	sub	sp, sp, #0xe0
00000000002a1768	stp	d11, d10, [sp, #0x80]
00000000002a176c	stp	d9, d8, [sp, #0x90]
00000000002a1770	stp	x24, x23, [sp, #0xa0]
00000000002a1774	stp	x22, x21, [sp, #0xb0]
00000000002a1778	stp	x20, x19, [sp, #0xc0]
00000000002a177c	stp	x29, x30, [sp, #0xd0]
00000000002a1780	add	x29, sp, #0xd0
00000000002a1784	cbz	x3, 0x2a1b68
00000000002a1788	mov	x19, x0
00000000002a178c	adrp	x1, 985 ; 0x67a000
00000000002a1790	ldr	x1, [x1, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
00000000002a1794	adrp	x2, 985 ; 0x67a000
00000000002a1798	ldr	x2, [x2, #0x8b8] ; literal pool symbol address: __ZTI8CDXArrow
00000000002a179c	mov	x0, x3
00000000002a17a0	mov	x3, #0x0
00000000002a17a4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002a17a8	cbz	x0, 0x2a1b68
00000000002a17ac	mov	x20, x0
00000000002a17b0	add	x21, x0, #0x13c
00000000002a17b4	ldr	w8, [x19, #0x28]
00000000002a17b8	tbnz	w8, #0x1f, 0x2a17cc
00000000002a17bc	ldr	w9, [x20, #0xf0]
00000000002a17c0	orr	w9, w9, #0x8
00000000002a17c4	str	w9, [x20, #0xf0]
00000000002a17c8	strh	w8, [x20, #0x58]
00000000002a17cc	ldr	d0, [x19, #0x1b0]
00000000002a17d0	mov	x8, #0x40f0000000000000
00000000002a17d4	dup.2d	v1, x8
00000000002a17d8	str	q1, [sp, #0x10]
00000000002a17dc	fmov	d8, x8
00000000002a17e0	fmul	d0, d0, d8
00000000002a17e4	fmov	d9, #20.00000000
00000000002a17e8	fdiv	d0, d0, d9
00000000002a17ec	fcvtzs	w8, d0
00000000002a17f0	ldr	q0, [x19, #0x1a0]
00000000002a17f4	fmul.2d	v0, v0, v1
00000000002a17f8	fmov.2d	v1, #20.00000000
00000000002a17fc	str	q1, [sp, #0x20]
00000000002a1800	fdiv.2d	v0, v0, v1
00000000002a1804	fcvtzs.2d	v0, v0
00000000002a1808	xtn.2s	v0, v0
00000000002a180c	str	d0, [x21, #0x20]
00000000002a1810	str	w8, [x20, #0x164]
00000000002a1814	mov	w22, #0x1
00000000002a1818	strb	w22, [x20, #0x168]
00000000002a181c	add	x8, sp, #0x30
00000000002a1820	mov	x0, x19
00000000002a1824	bl	__ZNK7CDArrow12GetTailPointEv
00000000002a1828	add	x23, sp, #0x68
00000000002a182c	add	x8, sp, #0x68
00000000002a1830	mov	x0, x19
00000000002a1834	bl	__ZNK7CDArrow12GetTailPointEv
00000000002a1838	add	x23, x23, #0x8
00000000002a183c	add	x8, sp, #0x50
00000000002a1840	mov	x0, x19
00000000002a1844	bl	__ZNK7CDArrow12GetTailPointEv
00000000002a1848	ldr	d0, [sp, #0x60]
00000000002a184c	fmul	d0, d0, d8
00000000002a1850	fdiv	d0, d0, d9
00000000002a1854	fcvtzs	w8, d0
00000000002a1858	ldr	d0, [sp, #0x30]
00000000002a185c	ld1.d	{ v0 }[1], [x23]
00000000002a1860	ldr	q1, [sp, #0x10]
00000000002a1864	fmul.2d	v0, v0, v1
00000000002a1868	ldr	q1, [sp, #0x20]
00000000002a186c	fdiv.2d	v0, v0, v1
00000000002a1870	fcvtzs.2d	v0, v0
00000000002a1874	xtn.2s	v0, v0
00000000002a1878	str	d0, [x21, #0x30]
00000000002a187c	str	w8, [x20, #0x174]
00000000002a1880	strb	w22, [x20, #0x178]
00000000002a1884	ldrb	w8, [x19, #0x191]
00000000002a1888	cbz	w8, 0x2a1898
00000000002a188c	ldr	w8, [x20, #0xe8]
00000000002a1890	orr	w8, w8, #0x1
00000000002a1894	str	w8, [x20, #0xe8]
00000000002a1898	ldrb	w8, [x19, #0x190]
00000000002a189c	cbz	w8, 0x2a18ac
00000000002a18a0	ldr	w8, [x20, #0xe8]
00000000002a18a4	orr	w8, w8, #0x2
00000000002a18a8	str	w8, [x20, #0xe8]
00000000002a18ac	ldrb	w8, [x19, #0x194]
00000000002a18b0	cbz	w8, 0x2a18c0
00000000002a18b4	ldr	w8, [x20, #0xe8]
00000000002a18b8	orr	w8, w8, #0x4
00000000002a18bc	str	w8, [x20, #0xe8]
00000000002a18c0	ldrb	w8, [x19, #0x209]
00000000002a18c4	cbz	w8, 0x2a18d0
00000000002a18c8	mov	w8, #0x4
00000000002a18cc	b	0x2a18e0
00000000002a18d0	ldrb	w8, [x19, #0x208]
00000000002a18d4	cmp	w8, #0x0
00000000002a18d8	mov	w8, #0x1
00000000002a18dc	cinc	w8, w8, ne
00000000002a18e0	str	w8, [x20, #0xec]
00000000002a18e4	ldr	d0, [x19, #0x210]
00000000002a18e8	mov	x8, #0x4059000000000000
00000000002a18ec	fmov	d1, x8
00000000002a18f0	fcmp	d0, d1
00000000002a18f4	b.eq	0x2a1908
00000000002a18f8	fmov	d1, #10.00000000
00000000002a18fc	fmul	d0, d0, d1
00000000002a1900	fcvtzs	w9, d0
00000000002a1904	strh	w9, [x20, #0x150]
00000000002a1908	ldp	q1, q0, [x19, #0x160]
00000000002a190c	fcmp	d1, #0.0
00000000002a1910	fmov	d2, #-0.50000000
00000000002a1914	fmov	d3, #0.50000000
00000000002a1918	fcsel	d2, d3, d2, gt
00000000002a191c	fmov.2d	v4, #0.50000000
00000000002a1920	mov.16b	v5, v4
00000000002a1924	mov.d	v5[0], v2[0]
00000000002a1928	adrp	x9, 755 ; 0x594000
00000000002a192c	ldr	q2, [x9, #0x970]
00000000002a1930	fmla.2d	v5, v2, v1
00000000002a1934	dup.2d	v1, x8
00000000002a1938	fcvtzs.2d	v2, v5
00000000002a193c	xtn.2s	v2, v2
00000000002a1940	mov.s	w9, v2[1]
00000000002a1944	fmla.2d	v4, v1, v0
00000000002a1948	fmov	w10, s2
00000000002a194c	fcvtzs.2d	v0, v4
00000000002a1950	xtn.2s	v0, v0
00000000002a1954	mov.s	w11, v0[1]
00000000002a1958	fmov	w12, s0
00000000002a195c	fmov	s0, w9
00000000002a1960	mov.h	v0[1], w12
00000000002a1964	mov.h	v0[2], w11
00000000002a1968	mov.h	v0[3], w10
00000000002a196c	str	d0, [x21, #0x8]
00000000002a1970	ldr	d0, [x19, #0x150]
00000000002a1974	str	d0, [x21]
00000000002a1978	ldr	w9, [x19, #0x158]
00000000002a197c	str	w9, [x20, #0x138]
00000000002a1980	ldr	d0, [x19, #0x180]
00000000002a1984	fmov	d1, x8
00000000002a1988	fmadd	d0, d0, d1, d3
00000000002a198c	fcvtzs	w8, d0
00000000002a1990	strh	w8, [x20, #0x14c]
00000000002a1994	ldr	d0, [x19, #0x188]
00000000002a1998	fmadd	d0, d0, d1, d3
00000000002a199c	fcvtzs	w8, d0
00000000002a19a0	strh	w8, [x20, #0x14e]
00000000002a19a4	ldr	w8, [x19, #0x198]
00000000002a19a8	str	w8, [x20, #0x154]
00000000002a19ac	ldrb	w8, [x19, #0x19c]
00000000002a19b0	strb	w8, [x20, #0x158]
00000000002a19b4	ldr	x8, [x19]
00000000002a19b8	ldr	x9, [x8, #0x1d0]
00000000002a19bc	add	x22, sp, #0x30
00000000002a19c0	add	x8, sp, #0x30
00000000002a19c4	mov	x0, x19
00000000002a19c8	blr	x9
00000000002a19cc	add	x8, x22, #0x10
00000000002a19d0	add	x9, x22, #0x18
00000000002a19d4	ldr	w10, [x20, #0xf0]
00000000002a19d8	orr	w10, w10, #0x4
00000000002a19dc	ldp	d0, d1, [sp, #0x30]
00000000002a19e0	ld1.d	{ v0 }[1], [x8]
00000000002a19e4	mov	x8, #0x40f0000000000000
00000000002a19e8	dup.2d	v2, x8
00000000002a19ec	str	w10, [x20, #0xf0]
00000000002a19f0	fmul.2d	v0, v0, v2
00000000002a19f4	ldr	q3, [sp, #0x20]
00000000002a19f8	fdiv.2d	v0, v0, v3
00000000002a19fc	fcvtzs.2d	v0, v0
00000000002a1a00	ld1.d	{ v1 }[1], [x9]
00000000002a1a04	fmul.2d	v1, v1, v2
00000000002a1a08	str	q2, [sp, #0x10]
00000000002a1a0c	fdiv.2d	v1, v1, v3
00000000002a1a10	fcvtzs.2d	v1, v1
00000000002a1a14	sli.2d	v0, v1, #0x20
00000000002a1a18	stur	q0, [x20, #0x48]
00000000002a1a1c	ldr	d0, [x19, #0x100]
00000000002a1a20	fmov	d8, x8
00000000002a1a24	fmul	d0, d0, d8
00000000002a1a28	fmov	d9, #20.00000000
00000000002a1a2c	fdiv	d0, d0, d9
00000000002a1a30	fcvtzs	w8, d0
00000000002a1a34	ldr	q0, [x19, #0xf0]
00000000002a1a38	fmul.2d	v0, v0, v2
00000000002a1a3c	fdiv.2d	v0, v0, v3
00000000002a1a40	fcvtzs.2d	v0, v0
00000000002a1a44	xtn.2s	v0, v0
00000000002a1a48	str	d0, [x21, #0x40]
00000000002a1a4c	str	w8, [x20, #0x184]
00000000002a1a50	mov	w22, #0x1
00000000002a1a54	strb	w22, [x20, #0x188]
00000000002a1a58	ldr	x8, [x19]
00000000002a1a5c	ldr	x9, [x8, #0x458]
00000000002a1a60	add	x8, sp, #0x30
00000000002a1a64	mov	x0, x19
00000000002a1a68	blr	x9
00000000002a1a6c	ldr	x8, [x19]
00000000002a1a70	ldr	x9, [x8, #0x458]
00000000002a1a74	add	x8, sp, #0x68
00000000002a1a78	add	x23, x8, #0x8
00000000002a1a7c	ldr	d0, [sp, #0x30]
00000000002a1a80	str	q0, [sp]
00000000002a1a84	add	x8, sp, #0x68
00000000002a1a88	mov	x0, x19
00000000002a1a8c	blr	x9
00000000002a1a90	ldp	q1, q0, [sp]
00000000002a1a94	ld1.d	{ v1 }[1], [x23]
00000000002a1a98	fmul.2d	v0, v1, v0
00000000002a1a9c	ldr	q1, [sp, #0x20]
00000000002a1aa0	fdiv.2d	v0, v0, v1
00000000002a1aa4	fcvtzs.2d	v0, v0
00000000002a1aa8	xtn.2s	v10, v0
00000000002a1aac	ldr	x8, [x19]
00000000002a1ab0	ldr	x9, [x8, #0x458]
00000000002a1ab4	add	x8, sp, #0x50
00000000002a1ab8	mov	x0, x19
00000000002a1abc	blr	x9
00000000002a1ac0	ldr	d0, [sp, #0x60]
00000000002a1ac4	fmul	d0, d0, d8
00000000002a1ac8	fdiv	d0, d0, d9
00000000002a1acc	fcvtzs	w8, d0
00000000002a1ad0	str	d10, [x21, #0x50]
00000000002a1ad4	str	w8, [x20, #0x194]
00000000002a1ad8	strb	w22, [x20, #0x198]
00000000002a1adc	ldr	x8, [x19]
00000000002a1ae0	ldr	x9, [x8, #0x460]
00000000002a1ae4	add	x8, sp, #0x30
00000000002a1ae8	mov	x0, x19
00000000002a1aec	blr	x9
00000000002a1af0	ldr	x8, [x19]
00000000002a1af4	ldr	x9, [x8, #0x460]
00000000002a1af8	ldr	d0, [sp, #0x30]
00000000002a1afc	str	q0, [sp]
00000000002a1b00	add	x8, sp, #0x68
00000000002a1b04	mov	x0, x19
00000000002a1b08	blr	x9
00000000002a1b0c	ldp	q1, q0, [sp]
00000000002a1b10	ld1.d	{ v1 }[1], [x23]
00000000002a1b14	fmul.2d	v0, v1, v0
00000000002a1b18	ldr	q1, [sp, #0x20]
00000000002a1b1c	fdiv.2d	v0, v0, v1
00000000002a1b20	fcvtzs.2d	v0, v0
00000000002a1b24	xtn.2s	v10, v0
00000000002a1b28	ldr	x8, [x19]
00000000002a1b2c	ldr	x9, [x8, #0x460]
00000000002a1b30	add	x8, sp, #0x50
00000000002a1b34	mov	x0, x19
00000000002a1b38	blr	x9
00000000002a1b3c	ldr	d0, [sp, #0x60]
00000000002a1b40	fmul	d0, d0, d8
00000000002a1b44	fdiv	d0, d0, d9
00000000002a1b48	fcvtzs	w8, d0
; ... (truncated 15 instructions)
```

### `CDArrow::SetStartAndEnd(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：262 行

```asm
00000000002929f0	sub	sp, sp, #0xa0
00000000002929f4	stp	d11, d10, [sp, #0x40]
00000000002929f8	stp	d9, d8, [sp, #0x50]
00000000002929fc	stp	x24, x23, [sp, #0x60]
0000000000292a00	stp	x22, x21, [sp, #0x70]
0000000000292a04	stp	x20, x19, [sp, #0x80]
0000000000292a08	stp	x29, x30, [sp, #0x90]
0000000000292a0c	add	x29, sp, #0x90
0000000000292a10	mov	x19, x2
0000000000292a14	mov	x21, x1
0000000000292a18	mov	x20, x0
0000000000292a1c	add	x22, x0, #0x1a0
0000000000292a20	mov	x0, x22
0000000000292a24	bl	__ZN12_GLOBAL__N_120IsApproximatelyEqualERKN2cs15PointTemplate3DIdEES4_
0000000000292a28	cbz	w0, 0x292a3c
0000000000292a2c	add	x0, x20, #0x1b8
0000000000292a30	mov	x1, x19
0000000000292a34	bl	__ZN12_GLOBAL__N_120IsApproximatelyEqualERKN2cs15PointTemplate3DIdEES4_
0000000000292a38	tbnz	w0, #0x0, 0x292dd4
0000000000292a3c	mov	w0, #0x70
0000000000292a40	bl	0x5759bc ; symbol stub for: __Znwm
0000000000292a44	mov	x23, x0
0000000000292a48	mov	x1, x20
0000000000292a4c	mov	w2, #0xcb
0000000000292a50	bl	__ZN13UndoMoveArrowC2EP7CDArrowi
0000000000292a54	ldr	x8, [x20]
0000000000292a58	ldr	x8, [x8, #0x1c8]
0000000000292a5c	mov	x0, x20
0000000000292a60	mov	x1, x23
0000000000292a64	mov	w2, #0x1
0000000000292a68	blr	x8
0000000000292a6c	mov	x0, x20
0000000000292a70	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000292a74	ldr	x0, [x20, #0x148]
0000000000292a78	add	x8, sp, #0x20
0000000000292a7c	mov	x1, x21
0000000000292a80	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000292a84	mov	x0, x20
0000000000292a88	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000292a8c	ldr	x0, [x20, #0x148]
0000000000292a90	add	x8, sp, #0x8
0000000000292a94	mov	x1, x19
0000000000292a98	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000292a9c	add	x0, sp, #0x20
0000000000292aa0	add	x1, sp, #0x8
0000000000292aa4	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
0000000000292aa8	fmov	d8, d0
0000000000292aac	mov	x0, x20
0000000000292ab0	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000292ab4	ldr	x0, [x20, #0x148]
0000000000292ab8	add	x8, sp, #0x20
0000000000292abc	mov	x1, x22
0000000000292ac0	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000292ac4	mov	x0, x20
0000000000292ac8	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000292acc	ldr	x0, [x20, #0x148]
0000000000292ad0	add	x22, x20, #0x1b8
0000000000292ad4	add	x8, sp, #0x8
0000000000292ad8	mov	x1, x22
0000000000292adc	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000292ae0	add	x0, sp, #0x20
0000000000292ae4	add	x1, sp, #0x8
0000000000292ae8	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
0000000000292aec	fmov	d9, d0
0000000000292af0	ldr	x8, [x20]
0000000000292af4	ldr	x8, [x8, #0xb0]
0000000000292af8	mov	x0, x20
0000000000292afc	blr	x8
0000000000292b00	fcmp	d9, #0.0
0000000000292b04	b.ne	0x292b9c
0000000000292b08	ldr	x8, [x20]
0000000000292b0c	ldr	x9, [x8, #0x448]
0000000000292b10	add	x8, sp, #0x20
0000000000292b14	mov	x0, x20
0000000000292b18	blr	x9
0000000000292b1c	ldp	d0, d1, [sp, #0x20]
0000000000292b20	fmul	d1, d1, d1
0000000000292b24	fmadd	d0, d0, d0, d1
0000000000292b28	ldr	d1, [sp, #0x30]
0000000000292b2c	fmadd	d0, d1, d1, d0
0000000000292b30	fsqrt	d0, d0
0000000000292b34	fcmp	d0, #0.0
0000000000292b38	b.eq	0x292b9c
0000000000292b3c	ldr	x8, [x20]
0000000000292b40	ldr	x9, [x8, #0x450]
0000000000292b44	add	x8, sp, #0x8
0000000000292b48	mov	x0, x20
0000000000292b4c	blr	x9
0000000000292b50	ldp	d0, d1, [sp, #0x8]
0000000000292b54	fmul	d1, d1, d1
0000000000292b58	fmadd	d0, d0, d0, d1
0000000000292b5c	ldr	d1, [sp, #0x18]
0000000000292b60	fmadd	d0, d1, d1, d0
0000000000292b64	fsqrt	d0, d0
0000000000292b68	fcmp	d0, #0.0
0000000000292b6c	b.eq	0x292b9c
0000000000292b70	ldr	x8, [x20]
0000000000292b74	ldr	x9, [x8, #0x448]
0000000000292b78	add	x8, sp, #0x20
0000000000292b7c	mov	x0, x20
0000000000292b80	blr	x9
0000000000292b84	ldp	d0, d1, [sp, #0x20]
0000000000292b88	fmul	d1, d1, d1
0000000000292b8c	fmadd	d0, d0, d0, d1
0000000000292b90	ldr	d1, [sp, #0x30]
0000000000292b94	fmadd	d0, d1, d1, d0
0000000000292b98	fsqrt	d9, d0
0000000000292b9c	fcmp	d8, d9
0000000000292ba0	b.eq	0x292cd4
0000000000292ba4	fcmp	d8, #0.0
0000000000292ba8	b.eq	0x292d0c
0000000000292bac	fcmp	d9, #0.0
0000000000292bb0	b.eq	0x292d0c
0000000000292bb4	ldr	x8, [x20]
0000000000292bb8	ldr	x9, [x8, #0x448]
0000000000292bbc	add	x8, sp, #0x20
0000000000292bc0	mov	x0, x20
0000000000292bc4	blr	x9
0000000000292bc8	ldr	x8, [x20]
0000000000292bcc	ldr	x9, [x8, #0x448]
0000000000292bd0	add	x8, sp, #0x8
0000000000292bd4	mov	x0, x20
0000000000292bd8	blr	x9
0000000000292bdc	ldp	d1, d0, [sp, #0x20]
0000000000292be0	fmul	d2, d0, d0
0000000000292be4	fmadd	d3, d1, d1, d2
0000000000292be8	ldr	d2, [sp, #0x30]
0000000000292bec	fmadd	d3, d2, d2, d3
0000000000292bf0	fsqrt	d3, d3
0000000000292bf4	adrp	x8, 758 ; 0x588000
0000000000292bf8	ldr	d10, [x8, #0x3a0]
0000000000292bfc	fcmp	d3, d10
0000000000292c00	b.le	0x292c3c
0000000000292c04	ldp	d6, d4, [sp, #0x10]
0000000000292c08	ldr	d5, [sp, #0x8]
0000000000292c0c	fmul	d6, d6, d6
0000000000292c10	fmadd	d5, d5, d5, d6
0000000000292c14	fmadd	d4, d4, d4, d5
0000000000292c18	fsqrt	d4, d4
0000000000292c1c	fmul	d4, d8, d4
0000000000292c20	fdiv	d4, d4, d9
0000000000292c24	fdiv	d3, d4, d3
0000000000292c28	fmul	d1, d1, d3
0000000000292c2c	fmul	d0, d0, d3
0000000000292c30	stp	d1, d0, [sp, #0x20]
0000000000292c34	fmul	d0, d2, d3
0000000000292c38	str	d0, [sp, #0x30]
0000000000292c3c	ldr	x8, [x20]
0000000000292c40	ldr	x8, [x8, #0x470]
0000000000292c44	add	x1, sp, #0x20
0000000000292c48	mov	x0, x20
0000000000292c4c	blr	x8
0000000000292c50	ldr	x8, [x20]
0000000000292c54	ldr	x9, [x8, #0x450]
0000000000292c58	add	x8, sp, #0x20
0000000000292c5c	mov	x0, x20
0000000000292c60	blr	x9
0000000000292c64	ldr	x8, [x20]
0000000000292c68	ldr	x9, [x8, #0x450]
0000000000292c6c	add	x8, sp, #0x8
0000000000292c70	mov	x0, x20
0000000000292c74	blr	x9
0000000000292c78	ldp	d1, d0, [sp, #0x20]
0000000000292c7c	fmul	d2, d0, d0
0000000000292c80	fmadd	d3, d1, d1, d2
0000000000292c84	ldr	d2, [sp, #0x30]
0000000000292c88	fmadd	d3, d2, d2, d3
0000000000292c8c	fsqrt	d3, d3
0000000000292c90	fcmp	d3, d10
0000000000292c94	b.le	0x292d3c
0000000000292c98	ldp	d6, d4, [sp, #0x10]
0000000000292c9c	ldr	d5, [sp, #0x8]
0000000000292ca0	fmul	d6, d6, d6
0000000000292ca4	fmadd	d5, d5, d5, d6
0000000000292ca8	fmadd	d4, d4, d4, d5
0000000000292cac	fsqrt	d4, d4
0000000000292cb0	fmul	d4, d8, d4
0000000000292cb4	fdiv	d4, d4, d9
0000000000292cb8	fdiv	d3, d4, d3
0000000000292cbc	fmul	d1, d1, d3
0000000000292cc0	fmul	d0, d0, d3
0000000000292cc4	stp	d1, d0, [sp, #0x20]
0000000000292cc8	fmul	d0, d2, d3
0000000000292ccc	str	d0, [sp, #0x30]
0000000000292cd0	b	0x292d3c
0000000000292cd4	fcmp	d8, #0.0
0000000000292cd8	b.ne	0x292d50
0000000000292cdc	mov	x8, #0x3ff0000000000000
0000000000292ce0	stp	xzr, xzr, [sp, #0x28]
0000000000292ce4	str	x8, [sp, #0x20]
0000000000292ce8	ldr	x8, [x20]
0000000000292cec	ldr	x8, [x8, #0x470]
0000000000292cf0	add	x1, sp, #0x20
0000000000292cf4	mov	x0, x20
0000000000292cf8	blr	x8
0000000000292cfc	adrp	x8, 764 ; 0x58e000
0000000000292d00	ldr	q0, [x8, #0x450]
0000000000292d04	str	q0, [sp, #0x20]
0000000000292d08	b	0x292d38
0000000000292d0c	fcmp	d9, #0.0
0000000000292d10	b.ne	0x292d50
0000000000292d14	str	d8, [sp, #0x20]
0000000000292d18	stp	xzr, xzr, [sp, #0x28]
0000000000292d1c	ldr	x8, [x20]
0000000000292d20	ldr	x8, [x8, #0x470]
0000000000292d24	add	x1, sp, #0x20
0000000000292d28	mov	x0, x20
0000000000292d2c	blr	x8
0000000000292d30	str	xzr, [sp, #0x20]
0000000000292d34	str	d8, [sp, #0x28]
0000000000292d38	str	xzr, [sp, #0x30]
0000000000292d3c	ldr	x8, [x20]
0000000000292d40	ldr	x8, [x8, #0x478]
0000000000292d44	add	x1, sp, #0x20
0000000000292d48	mov	x0, x20
0000000000292d4c	blr	x8
0000000000292d50	ldr	d0, [x20, #0x160]
0000000000292d54	fcmp	d0, #0.0
0000000000292d58	b.eq	0x292d70
0000000000292d5c	ldr	x8, [x20]
0000000000292d60	ldr	x8, [x8, #0x468]
0000000000292d64	mov	x0, x20
0000000000292d68	mov	x1, x19
0000000000292d6c	b	0x292db0
0000000000292d70	ldr	d0, [x21, #0x10]
0000000000292d74	ldr	d1, [x19, #0x10]
0000000000292d78	fadd	d0, d0, d1
0000000000292d7c	fmov	d1, #0.50000000
0000000000292d80	fmul	d0, d0, d1
0000000000292d84	ldr	q1, [x21]
0000000000292d88	ldr	q2, [x19]
0000000000292d8c	fadd.2d	v1, v1, v2
0000000000292d90	fmov.2d	v2, #0.50000000
0000000000292d94	fmul.2d	v1, v1, v2
0000000000292d98	str	q1, [sp, #0x20]
0000000000292d9c	str	d0, [sp, #0x30]
0000000000292da0	ldr	x8, [x20]
0000000000292da4	ldr	x8, [x8, #0x468]
0000000000292da8	add	x1, sp, #0x20
0000000000292dac	mov	x0, x20
0000000000292db0	blr	x8
0000000000292db4	ldr	q0, [x21]
0000000000292db8	str	q0, [x20, #0x1a0]
0000000000292dbc	ldr	d0, [x21, #0x10]
0000000000292dc0	str	d0, [x20, #0x1b0]
0000000000292dc4	ldr	q0, [x19]
0000000000292dc8	str	q0, [x22]
0000000000292dcc	ldr	d0, [x19, #0x10]
0000000000292dd0	str	d0, [x20, #0x1c8]
0000000000292dd4	ldp	x29, x30, [sp, #0x90]
; ... (truncated 12 instructions)
```

### `CDArrow::ReadCDX(CDXGraphicObject const*, FontConversionTable&)`

- **符号原名**：`__ZN7CDArrow7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：238 行

```asm
00000000002a0d54	sub	sp, sp, #0x70
00000000002a0d58	stp	x22, x21, [sp, #0x40]
00000000002a0d5c	stp	x20, x19, [sp, #0x50]
00000000002a0d60	stp	x29, x30, [sp, #0x60]
00000000002a0d64	add	x29, sp, #0x60
00000000002a0d68	cbz	x1, 0x2a10f8
00000000002a0d6c	mov	x19, x2
00000000002a0d70	mov	x20, x0
00000000002a0d74	adrp	x8, 986 ; 0x67a000
00000000002a0d78	ldr	x8, [x8, #0x808] ; literal pool symbol address: __ZTI16CDXGraphicObject
00000000002a0d7c	adrp	x2, 986 ; 0x67a000
00000000002a0d80	ldr	x2, [x2, #0x8b8] ; literal pool symbol address: __ZTI8CDXArrow
00000000002a0d84	mov	x0, x1
00000000002a0d88	mov	x1, x8
00000000002a0d8c	mov	x3, #0x0
00000000002a0d90	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002a0d94	cbz	x0, 0x2a10f8
00000000002a0d98	mov	x21, x0
00000000002a0d9c	ldr	w8, [x0, #0xe8]
00000000002a0da0	and	w1, w8, #0x1
00000000002a0da4	ldr	x8, [x20]
00000000002a0da8	ldr	x8, [x8, #0x4a8]
00000000002a0dac	mov	x0, x20
00000000002a0db0	blr	x8
00000000002a0db4	ldr	w8, [x21, #0xe8]
00000000002a0db8	ubfx	w1, w8, #1, #1
00000000002a0dbc	ldr	x8, [x20]
00000000002a0dc0	ldr	x8, [x8, #0x4a0]
00000000002a0dc4	mov	x0, x20
00000000002a0dc8	mov	w2, #0x0
00000000002a0dcc	blr	x8
00000000002a0dd0	ldr	w8, [x21, #0xe8]
00000000002a0dd4	ubfx	w1, w8, #2, #1
00000000002a0dd8	ldr	x8, [x20]
00000000002a0ddc	ldr	x8, [x8, #0x4c0]
00000000002a0de0	mov	x0, x20
00000000002a0de4	blr	x8
00000000002a0de8	ldrsh	w8, [x21, #0x14a]
00000000002a0dec	scvtf	d0, w8
00000000002a0df0	fmov	d1, #10.00000000
00000000002a0df4	fdiv	d0, d0, d1
00000000002a0df8	mov	x0, x20
00000000002a0dfc	bl	__ZN7CDArrow11SetArcAngleEd
00000000002a0e00	ldrsh	w8, [x21, #0x144]
00000000002a0e04	scvtf	d0, w8
00000000002a0e08	mov	x8, #0x4059000000000000
00000000002a0e0c	fmov	d1, x8
00000000002a0e10	fdiv	d0, d0, d1
00000000002a0e14	mov	x0, x20
00000000002a0e18	bl	__ZN7CDArrow11SetHeadSizeEd
00000000002a0e1c	ldr	w1, [x21, #0x13c]
00000000002a0e20	cbz	w1, 0x2a0e2c
00000000002a0e24	mov	x0, x20
00000000002a0e28	bl	__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition
00000000002a0e2c	ldr	w1, [x21, #0x140]
00000000002a0e30	cbz	w1, 0x2a0e3c
00000000002a0e34	mov	x0, x20
00000000002a0e38	bl	__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition
00000000002a0e3c	ldr	w1, [x21, #0x138]
00000000002a0e40	cbz	w1, 0x2a0e4c
00000000002a0e44	mov	x0, x20
00000000002a0e48	bl	__ZN7CDArrow16SetArrowHeadTypeE16CDXArrowHeadType
00000000002a0e4c	ldrsh	w8, [x21, #0x14c]
00000000002a0e50	scvtf	d0, w8
00000000002a0e54	mov	x8, #0x4059000000000000
00000000002a0e58	fmov	d1, x8
00000000002a0e5c	fdiv	d0, d0, d1
00000000002a0e60	fabs	d0, d0
00000000002a0e64	mov	x0, x20
00000000002a0e68	bl	__ZN7CDArrow15SetShaftSpacingEd
00000000002a0e6c	ldrh	w8, [x21, #0x14e]
00000000002a0e70	cbz	w8, 0x2a0e94
00000000002a0e74	sxth	w8, w8
00000000002a0e78	scvtf	d0, w8
00000000002a0e7c	mov	x8, #0x4059000000000000
00000000002a0e80	fmov	d1, x8
00000000002a0e84	fdiv	d0, d0, d1
00000000002a0e88	fabs	d0, d0
00000000002a0e8c	mov	x0, x20
00000000002a0e90	bl	__ZN7CDArrow19SetEquilibriumRatioEd
00000000002a0e94	ldrh	w8, [x21, #0x146]
00000000002a0e98	cbz	w8, 0x2a0eb8
00000000002a0e9c	sxth	w8, w8
00000000002a0ea0	scvtf	d0, w8
00000000002a0ea4	mov	x8, #0x4059000000000000
00000000002a0ea8	fmov	d1, x8
00000000002a0eac	fdiv	d0, d0, d1
00000000002a0eb0	fabs	d0, d0
00000000002a0eb4	b	0x2a0ef0
00000000002a0eb8	ldr	d0, [x20, #0x168]
00000000002a0ebc	fcmp	d0, #0.0
00000000002a0ec0	b.eq	0x2a0edc
00000000002a0ec4	ldr	w8, [x20, #0x150]
00000000002a0ec8	cmp	w8, #0x2
00000000002a0ecc	b.ne	0x2a0edc
00000000002a0ed0	ldr	d1, [x20, #0x180]
00000000002a0ed4	fcmp	d1, #0.0
00000000002a0ed8	b.gt	0x2a0eb0
00000000002a0edc	fabs	d0, d0
00000000002a0ee0	fmov	d1, #7.00000000
00000000002a0ee4	fmul	d0, d0, d1
00000000002a0ee8	fmov	d1, #0.12500000
00000000002a0eec	fmul	d0, d0, d1
00000000002a0ef0	mov	x0, x20
00000000002a0ef4	bl	__ZN7CDArrow17SetHeadCenterSizeEd
00000000002a0ef8	ldrh	w8, [x21, #0x148]
00000000002a0efc	cbz	w8, 0x2a0f1c
00000000002a0f00	sxth	w8, w8
00000000002a0f04	scvtf	d0, w8
00000000002a0f08	mov	x8, #0x4059000000000000
00000000002a0f0c	fmov	d1, x8
00000000002a0f10	fdiv	d0, d0, d1
00000000002a0f14	fabs	d0, d0
00000000002a0f18	b	0x2a0f2c
00000000002a0f1c	ldr	d0, [x20, #0x168]
00000000002a0f20	fabs	d0, d0
00000000002a0f24	fmov	d1, #0.25000000
00000000002a0f28	fmul	d0, d0, d1
00000000002a0f2c	mov	x0, x20
00000000002a0f30	bl	__ZN7CDArrow12SetHeadWidthEd
00000000002a0f34	ldr	w1, [x21, #0x154]
00000000002a0f38	ldr	x8, [x20]
00000000002a0f3c	ldr	x8, [x8, #0x4c8]
00000000002a0f40	mov	x0, x20
00000000002a0f44	blr	x8
00000000002a0f48	ldrb	w1, [x21, #0x158]
00000000002a0f4c	ldr	x8, [x20]
00000000002a0f50	ldr	x8, [x8, #0x4d0]
00000000002a0f54	mov	x0, x20
00000000002a0f58	blr	x8
00000000002a0f5c	add	x1, x21, #0xec
00000000002a0f60	mov	x0, x20
00000000002a0f64	bl	__ZN7CDArrow11SetFillTypeERK11CDXFillType
00000000002a0f68	ldr	w8, [x21, #0xec]
00000000002a0f6c	ubfx	w1, w8, #1, #1
00000000002a0f70	mov	x0, x20
00000000002a0f74	bl	__ZN7CDArrow9SetFilledEb
00000000002a0f78	ldr	w8, [x21, #0xec]
00000000002a0f7c	ubfx	w1, w8, #2, #1
00000000002a0f80	mov	x0, x20
00000000002a0f84	bl	__ZN7CDArrow9SetShadedEb
00000000002a0f88	ldrsh	w8, [x21, #0x150]
00000000002a0f8c	cmp	w8, #0x0
00000000002a0f90	cneg	w8, w8, mi
00000000002a0f94	and	w8, w8, #0xffff
00000000002a0f98	cmp	w8, #0x3e8
00000000002a0f9c	b.eq	0x2a0fb4
00000000002a0fa0	ucvtf	d0, w8
00000000002a0fa4	fmov	d1, #10.00000000
00000000002a0fa8	fdiv	d0, d0, d1
00000000002a0fac	mov	x0, x20
00000000002a0fb0	bl	__ZN7CDArrow14SetFadePercentEd
00000000002a0fb4	ldrb	w8, [x21, #0x168]
00000000002a0fb8	cbz	w8, 0x2a10d8
00000000002a0fbc	add	x8, x21, #0x15c
00000000002a0fc0	ldrb	w9, [x21, #0x188]
00000000002a0fc4	cbz	w9, 0x2a1054
00000000002a0fc8	ldr	d0, [x20, #0x160]
00000000002a0fcc	fcmp	d0, #0.0
00000000002a0fd0	b.eq	0x2a1054
00000000002a0fd4	ldr	w9, [x21, #0x164]
00000000002a0fd8	scvtf	d0, w9
00000000002a0fdc	fmov	d1, #20.00000000
00000000002a0fe0	fmul	d0, d0, d1
00000000002a0fe4	mov	x9, #0x3ef0000000000000
00000000002a0fe8	dup.2d	v2, x9
00000000002a0fec	fmov	d3, x9
00000000002a0ff0	fmul	d0, d0, d3
00000000002a0ff4	ldr	d4, [x8]
00000000002a0ff8	sshll.2d	v4, v4, #0x0
00000000002a0ffc	scvtf.2d	v4, v4
00000000002a1000	fmov.2d	v5, #20.00000000
00000000002a1004	fmul.2d	v4, v4, v5
00000000002a1008	fmul.2d	v4, v4, v2
00000000002a100c	str	q4, [sp, #0x20]
00000000002a1010	str	d0, [sp, #0x30]
00000000002a1014	ldr	w9, [x21, #0x184]
00000000002a1018	scvtf	d0, w9
00000000002a101c	fmul	d0, d0, d1
00000000002a1020	fmul	d0, d0, d3
00000000002a1024	ldr	d1, [x8, #0x20]
00000000002a1028	sshll.2d	v1, v1, #0x0
00000000002a102c	scvtf.2d	v1, v1
00000000002a1030	fmul.2d	v1, v1, v5
00000000002a1034	fmul.2d	v1, v1, v2
00000000002a1038	str	q1, [sp]
00000000002a103c	str	d0, [sp, #0x10]
00000000002a1040	add	x1, sp, #0x20
00000000002a1044	mov	x2, sp
00000000002a1048	mov	x0, x20
00000000002a104c	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
00000000002a1050	b	0x2a10d8
00000000002a1054	ldrb	w9, [x21, #0x178]
00000000002a1058	cbz	w9, 0x2a10d8
00000000002a105c	ldr	w9, [x21, #0x164]
00000000002a1060	scvtf	d0, w9
00000000002a1064	fmov	d1, #20.00000000
00000000002a1068	fmul	d0, d0, d1
00000000002a106c	mov	x9, #0x3ef0000000000000
00000000002a1070	dup.2d	v2, x9
00000000002a1074	fmov	d3, x9
00000000002a1078	fmul	d0, d0, d3
00000000002a107c	ldr	d4, [x8]
00000000002a1080	sshll.2d	v4, v4, #0x0
00000000002a1084	scvtf.2d	v4, v4
00000000002a1088	fmov.2d	v5, #20.00000000
00000000002a108c	fmul.2d	v4, v4, v5
00000000002a1090	fmul.2d	v4, v4, v2
00000000002a1094	str	q4, [sp, #0x20]
00000000002a1098	str	d0, [sp, #0x30]
00000000002a109c	ldr	w9, [x21, #0x174]
00000000002a10a0	scvtf	d0, w9
00000000002a10a4	fmul	d0, d0, d1
00000000002a10a8	fmul	d0, d0, d3
00000000002a10ac	ldr	d1, [x8, #0x10]
00000000002a10b0	sshll.2d	v1, v1, #0x0
00000000002a10b4	scvtf.2d	v1, v1
00000000002a10b8	fmul.2d	v1, v1, v5
00000000002a10bc	fmul.2d	v1, v1, v2
00000000002a10c0	str	q1, [sp]
00000000002a10c4	str	d0, [sp, #0x10]
00000000002a10c8	add	x1, sp, #0x20
00000000002a10cc	mov	x2, sp
00000000002a10d0	mov	x0, x20
00000000002a10d4	bl	__ZN7CDArrow15SetStartAndTailERKN2cs15PointTemplate3DIdEES4_
00000000002a10d8	ldrsh	w8, [x21, #0x1aa]
00000000002a10dc	str	w8, [x20, #0x220]
00000000002a10e0	ldrsh	w8, [x21, #0x1ac]
00000000002a10e4	str	w8, [x20, #0x224]
00000000002a10e8	mov	x0, x20
00000000002a10ec	mov	x1, x21
00000000002a10f0	mov	x2, x19
00000000002a10f4	bl	__ZN8CDObject7ReadCDXEPK16CDXGraphicObjectR19FontConversionTable
00000000002a10f8	ldp	x29, x30, [sp, #0x60]
00000000002a10fc	ldp	x20, x19, [sp, #0x50]
00000000002a1100	ldp	x22, x21, [sp, #0x40]
00000000002a1104	add	sp, sp, #0x70
00000000002a1108	ret
```

### `CDArrow::GetHeadBarb(bool) const`

- **符号原名**：`__ZNK7CDArrow11GetHeadBarbEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：214 行

```asm
0000000000295f20	sub	sp, sp, #0xf0
0000000000295f24	stp	d15, d14, [sp, #0x80]
0000000000295f28	stp	d13, d12, [sp, #0x90]
0000000000295f2c	stp	d11, d10, [sp, #0xa0]
0000000000295f30	stp	d9, d8, [sp, #0xb0]
0000000000295f34	stp	x22, x21, [sp, #0xc0]
0000000000295f38	stp	x20, x19, [sp, #0xd0]
0000000000295f3c	stp	x29, x30, [sp, #0xe0]
0000000000295f40	add	x29, sp, #0xe0
0000000000295f44	mov	x20, x1
0000000000295f48	mov	x21, x0
0000000000295f4c	mov	x19, x8
0000000000295f50	ldr	d0, [x0, #0x180]
0000000000295f54	fcmp	d0, #0.0
0000000000295f58	b.eq	0x295fd8
0000000000295f5c	ldr	d0, [x21, #0x168]
0000000000295f60	fcmp	d0, #0.0
0000000000295f64	b.eq	0x295fd8
0000000000295f68	ldr	w8, [x21, #0x150]
0000000000295f6c	sub	w8, w8, #0x3
0000000000295f70	cmp	w8, #0x1
0000000000295f74	b.hi	0x295fec
0000000000295f78	ldr	w8, [x21, #0x154]
0000000000295f7c	sub	w8, w8, #0x3
0000000000295f80	cmp	w8, #0x1
0000000000295f84	b.hi	0x295fec
0000000000295f88	ldr	d0, [x21, #0x188]
0000000000295f8c	fcmp	d0, #0.0
0000000000295f90	b.eq	0x295fec
0000000000295f94	ldr	d0, [x21, #0x160]
0000000000295f98	fcmp	d0, #0.0
0000000000295f9c	b.eq	0x295fec
0000000000295fa0	cmp	w20, #0x0
0000000000295fa4	mov	w8, #0x4
0000000000295fa8	cinc	w1, w8, eq
0000000000295fac	mov	x8, x19
0000000000295fb0	mov	x0, x21
0000000000295fb4	ldp	x29, x30, [sp, #0xe0]
0000000000295fb8	ldp	x20, x19, [sp, #0xd0]
0000000000295fbc	ldp	x22, x21, [sp, #0xc0]
0000000000295fc0	ldp	d9, d8, [sp, #0xb0]
0000000000295fc4	ldp	d11, d10, [sp, #0xa0]
0000000000295fc8	ldp	d13, d12, [sp, #0x90]
0000000000295fcc	ldp	d15, d14, [sp, #0x80]
0000000000295fd0	add	sp, sp, #0xf0
0000000000295fd4	b	__ZNK7CDArrow20GetSubObjectHitPointEi
0000000000295fd8	ldr	q0, [x21, #0x1a0]
0000000000295fdc	str	q0, [sp, #0x10]
0000000000295fe0	ldr	d8, [x21, #0x1b0]
0000000000295fe4	add	x22, x21, #0x188
0000000000295fe8	b	0x296040
0000000000295fec	ldr	q2, [x21, #0x1a0]
0000000000295ff0	ldr	d8, [x21, #0x1b0]
0000000000295ff4	add	x22, x21, #0x188
0000000000295ff8	ldr	w8, [x21, #0x150]
0000000000295ffc	sub	w8, w8, #0x3
0000000000296000	cmp	w8, #0x1
0000000000296004	b.hi	0x29603c
0000000000296008	ldr	w8, [x21, #0x154]
000000000029600c	sub	w8, w8, #0x3
0000000000296010	cmp	w8, #0x1
0000000000296014	b.hi	0x29603c
0000000000296018	ldr	d0, [x21, #0x188]
000000000029601c	fmov	d1, #1.00000000
0000000000296020	fcmp	d0, d1
0000000000296024	cset	w8, pl
0000000000296028	eor	w8, w8, w20
000000000029602c	fcmp	d0, #0.0
0000000000296030	fccmp	d0, d1, #0x4, ne
0000000000296034	ccmp	w8, #0x0, #0x4, ne
0000000000296038	b.ne	0x296220
000000000029603c	str	q2, [sp, #0x10]
0000000000296040	add	x8, sp, #0x60
0000000000296044	mov	x0, x21
0000000000296048	bl	__ZNK7CDArrow11GetHeadBaseEv
000000000029604c	ldp	d0, d1, [sp, #0x60]
0000000000296050	ldr	q16, [sp, #0x10]
0000000000296054	fsub	d0, d0, d16
0000000000296058	mov	d10, v16[1]
000000000029605c	fsub	d9, d1, d10
0000000000296060	ldr	d1, [sp, #0x70]
0000000000296064	fsub	d3, d1, d8
0000000000296068	ldp	d1, d2, [x21, #0x168]
000000000029606c	fdiv	d4, d1, d2
0000000000296070	fabs	d4, d4
0000000000296074	fmul	d13, d0, d4
0000000000296078	fmul	d14, d9, d4
000000000029607c	fmul	d7, d3, d4
0000000000296080	fneg	d11, d0
0000000000296084	ldr	d12, [x21, #0x180]
0000000000296088	fcmp	d12, #0.0
000000000029608c	b.ne	0x296154
0000000000296090	str	d8, [sp, #0x8]
0000000000296094	fmov	d8, d7
0000000000296098	ldr	d0, [x21, #0x178]
000000000029609c	fdiv	d0, d0, d2
00000000002960a0	fabs	d0, d0
00000000002960a4	fmul	d9, d9, d0
00000000002960a8	fmul	d11, d0, d11
00000000002960ac	movi	d2, #0000000000000000
00000000002960b0	fmul	d15, d0, d2
00000000002960b4	ldrb	w8, [x21, #0x190]
00000000002960b8	cbz	w8, 0x2960f8
00000000002960bc	fcmp	d12, #0.0
00000000002960c0	b.eq	0x296104
00000000002960c4	fcmp	d1, #0.0
00000000002960c8	b.eq	0x296104
00000000002960cc	ldr	w8, [x21, #0x150]
00000000002960d0	sub	w8, w8, #0x3
00000000002960d4	cmp	w8, #0x1
00000000002960d8	b.hi	0x296104
00000000002960dc	ldr	w8, [x21, #0x154]
00000000002960e0	sub	w8, w8, #0x3
00000000002960e4	cmp	w8, #0x1
00000000002960e8	b.hi	0x296104
00000000002960ec	ldr	d0, [x22]
00000000002960f0	fcmp	d0, #0.0
00000000002960f4	b.eq	0x296104
00000000002960f8	mov	x0, x21
00000000002960fc	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000296100	b	0x29610c
0000000000296104	mov	x0, x21
0000000000296108	bl	__ZNK8CDObject14GetPropBoldWidEv
000000000029610c	fmul	d1, d11, d11
0000000000296110	fmadd	d1, d9, d9, d1
0000000000296114	fmadd	d1, d15, d15, d1
0000000000296118	fsqrt	d1, d1
000000000029611c	adrp	x8, 754 ; 0x588000
0000000000296120	ldr	d2, [x8, #0x3a0]
0000000000296124	fcmp	d1, d2
0000000000296128	ldr	q4, [sp, #0x10]
000000000029612c	fmov	d7, d8
0000000000296130	b.le	0x2961a0
0000000000296134	fmov	d2, #0.50000000
0000000000296138	fmul	d2, d12, d2
000000000029613c	fmul	d0, d2, d0
0000000000296140	fdiv	d2, d0, d1
0000000000296144	fmul	d0, d9, d2
0000000000296148	fmul	d1, d11, d2
000000000029614c	fmul	d2, d15, d2
0000000000296150	b	0x2961ac
0000000000296154	mov.16b	v4, v16
0000000000296158	movi	d0, #0000000000000000
000000000029615c	fcmp	d1, #0.0
0000000000296160	b.eq	0x296190
0000000000296164	ldr	w8, [x21, #0x150]
0000000000296168	sub	w8, w8, #0x3
000000000029616c	cmp	w8, #0x1
0000000000296170	b.hi	0x296190
0000000000296174	ldr	w8, [x21, #0x154]
0000000000296178	sub	w8, w8, #0x3
000000000029617c	cmp	w8, #0x1
0000000000296180	b.hi	0x296190
0000000000296184	ldr	d3, [x22]
0000000000296188	fcmp	d3, #0.0
000000000029618c	b.ne	0x296090
0000000000296190	movi	d1, #0000000000000000
0000000000296194	movi	d2, #0000000000000000
0000000000296198	movi	d15, #0000000000000000
000000000029619c	b	0x2961b0
00000000002961a0	fmov	d0, d9
00000000002961a4	fmov	d1, d11
00000000002961a8	fmov	d2, d15
00000000002961ac	ldr	d8, [sp, #0x8]
00000000002961b0	fadd	d5, d4, d13
00000000002961b4	fadd	d4, d10, d14
00000000002961b8	fadd	d3, d8, d7
00000000002961bc	cbz	w20, 0x2961dc
00000000002961c0	fsub	d5, d5, d9
00000000002961c4	fsub	d4, d4, d11
00000000002961c8	fsub	d3, d3, d15
00000000002961cc	fsub	d0, d5, d0
00000000002961d0	fsub	d1, d4, d1
00000000002961d4	fsub	d2, d3, d2
00000000002961d8	b	0x2961f4
00000000002961dc	fadd	d5, d5, d9
00000000002961e0	fadd	d4, d4, d11
00000000002961e4	fadd	d3, d3, d15
00000000002961e8	fadd	d0, d0, d5
00000000002961ec	fadd	d1, d1, d4
00000000002961f0	fadd	d2, d2, d3
00000000002961f4	stp	d0, d1, [x19]
00000000002961f8	str	d2, [x19, #0x10]
00000000002961fc	ldp	x29, x30, [sp, #0xe0]
0000000000296200	ldp	x20, x19, [sp, #0xd0]
0000000000296204	ldp	x22, x21, [sp, #0xc0]
0000000000296208	ldp	d9, d8, [sp, #0xb0]
000000000029620c	ldp	d11, d10, [sp, #0xa0]
0000000000296210	ldp	d13, d12, [sp, #0x90]
0000000000296214	ldp	d15, d14, [sp, #0x80]
0000000000296218	add	sp, sp, #0xf0
000000000029621c	ret
0000000000296220	add	x8, sp, #0x60
0000000000296224	mov	x0, x21
0000000000296228	bl	__ZNK7CDArrow11GetHeadBaseEv
000000000029622c	add	x8, sp, #0x40
0000000000296230	mov	x0, x21
0000000000296234	bl	__ZNK7CDArrow11GetTailBaseEv
0000000000296238	ldr	d0, [sp, #0x70]
000000000029623c	ldr	d1, [sp, #0x50]
0000000000296240	fadd	d8, d0, d1
0000000000296244	ldr	q0, [sp, #0x60]
0000000000296248	ldr	q1, [sp, #0x40]
000000000029624c	fadd.2d	v0, v0, v1
0000000000296250	str	q0, [sp, #0x10]
0000000000296254	add	x8, sp, #0x20
0000000000296258	mov	x0, x21
000000000029625c	bl	__ZNK7CDArrow12GetTailPointEv
0000000000296260	ldp	q1, q0, [sp, #0x10]
0000000000296264	fsub.2d	v0, v1, v0
0000000000296268	str	q0, [sp, #0x10]
000000000029626c	ldr	d0, [sp, #0x30]
0000000000296270	fsub	d8, d8, d0
0000000000296274	b	0x296040
```

### `CDArrow::GetTailBarb(bool) const`

- **符号原名**：`__ZNK7CDArrow11GetTailBarbEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：206 行

```asm
0000000000296278	sub	sp, sp, #0xd0
000000000029627c	stp	d15, d14, [sp, #0x60]
0000000000296280	stp	d13, d12, [sp, #0x70]
0000000000296284	stp	d11, d10, [sp, #0x80]
0000000000296288	stp	d9, d8, [sp, #0x90]
000000000029628c	stp	x22, x21, [sp, #0xa0]
0000000000296290	stp	x20, x19, [sp, #0xb0]
0000000000296294	stp	x29, x30, [sp, #0xc0]
0000000000296298	add	x29, sp, #0xc0
000000000029629c	mov	x20, x1
00000000002962a0	mov	x21, x0
00000000002962a4	mov	x19, x8
00000000002962a8	ldr	d0, [x0, #0x180]
00000000002962ac	fcmp	d0, #0.0
00000000002962b0	b.eq	0x296330
00000000002962b4	ldr	d0, [x21, #0x168]
00000000002962b8	fcmp	d0, #0.0
00000000002962bc	b.eq	0x296330
00000000002962c0	ldr	w8, [x21, #0x150]
00000000002962c4	sub	w8, w8, #0x3
00000000002962c8	cmp	w8, #0x1
00000000002962cc	b.hi	0x296330
00000000002962d0	ldr	w8, [x21, #0x154]
00000000002962d4	sub	w8, w8, #0x3
00000000002962d8	cmp	w8, #0x1
00000000002962dc	b.hi	0x296330
00000000002962e0	ldr	d0, [x21, #0x188]
00000000002962e4	fcmp	d0, #0.0
00000000002962e8	b.eq	0x296330
00000000002962ec	ldr	d0, [x21, #0x160]
00000000002962f0	fcmp	d0, #0.0
00000000002962f4	b.eq	0x296330
00000000002962f8	cmp	w20, #0x0
00000000002962fc	mov	w8, #0x7
0000000000296300	cinc	w1, w8, eq
0000000000296304	mov	x8, x19
0000000000296308	mov	x0, x21
000000000029630c	ldp	x29, x30, [sp, #0xc0]
0000000000296310	ldp	x20, x19, [sp, #0xb0]
0000000000296314	ldp	x22, x21, [sp, #0xa0]
0000000000296318	ldp	d9, d8, [sp, #0x90]
000000000029631c	ldp	d11, d10, [sp, #0x80]
0000000000296320	ldp	d13, d12, [sp, #0x70]
0000000000296324	ldp	d15, d14, [sp, #0x60]
0000000000296328	add	sp, sp, #0xd0
000000000029632c	b	__ZNK7CDArrow20GetSubObjectHitPointEi
0000000000296330	add	x8, sp, #0x40
0000000000296334	mov	x0, x21
0000000000296338	bl	__ZNK7CDArrow12GetTailPointEv
000000000029633c	ldr	d0, [x21, #0x180]
0000000000296340	fcmp	d0, #0.0
0000000000296344	b.eq	0x2963e0
0000000000296348	ldr	d0, [x21, #0x168]
000000000029634c	fcmp	d0, #0.0
0000000000296350	b.eq	0x2963e0
0000000000296354	ldr	w8, [x21, #0x150]
0000000000296358	sub	w8, w8, #0x3
000000000029635c	cmp	w8, #0x1
0000000000296360	b.hi	0x2963e0
0000000000296364	ldr	w8, [x21, #0x154]
0000000000296368	sub	w8, w8, #0x3
000000000029636c	cmp	w8, #0x1
0000000000296370	b.hi	0x2963e0
0000000000296374	ldr	d0, [x21, #0x188]
0000000000296378	fmov	d1, #1.00000000
000000000029637c	fcmp	d0, d1
0000000000296380	cset	w8, le
0000000000296384	eor	w8, w8, w20
0000000000296388	fcmp	d0, #0.0
000000000029638c	fccmp	d0, d1, #0x4, ne
0000000000296390	ccmp	w8, #0x0, #0x4, ne
0000000000296394	b.eq	0x2963e0
0000000000296398	add	x8, sp, #0x20
000000000029639c	mov	x0, x21
00000000002963a0	bl	__ZNK7CDArrow11GetTailBaseEv
00000000002963a4	mov	x8, sp
00000000002963a8	mov	x0, x21
00000000002963ac	bl	__ZNK7CDArrow11GetHeadBaseEv
00000000002963b0	ldr	d0, [sp, #0x30]
00000000002963b4	ldr	d1, [sp, #0x10]
00000000002963b8	fadd	d0, d0, d1
00000000002963bc	ldr	d1, [x21, #0x1b0]
00000000002963c0	fsub	d0, d0, d1
00000000002963c4	ldr	q1, [sp, #0x20]
00000000002963c8	ldr	q2, [sp]
00000000002963cc	fadd.2d	v1, v1, v2
00000000002963d0	ldr	q2, [x21, #0x1a0]
00000000002963d4	fsub.2d	v1, v1, v2
00000000002963d8	str	q1, [sp, #0x40]
00000000002963dc	str	d0, [sp, #0x50]
00000000002963e0	add	x8, sp, #0x20
00000000002963e4	mov	x0, x21
00000000002963e8	bl	__ZNK7CDArrow11GetTailBaseEv
00000000002963ec	ldp	d0, d1, [sp, #0x20]
00000000002963f0	ldp	d3, d4, [sp, #0x40]
00000000002963f4	fsub	d0, d0, d3
00000000002963f8	fsub	d8, d1, d4
00000000002963fc	ldr	d1, [sp, #0x30]
0000000000296400	ldr	d5, [sp, #0x50]
0000000000296404	fsub	d6, d1, d5
0000000000296408	ldp	d1, d2, [x21, #0x168]
000000000029640c	fdiv	d7, d1, d2
0000000000296410	fabs	d7, d7
0000000000296414	fmul	d16, d0, d7
0000000000296418	fmul	d17, d8, d7
000000000029641c	fmul	d6, d6, d7
0000000000296420	fadd	d9, d3, d16
0000000000296424	fadd	d10, d4, d17
0000000000296428	fadd	d11, d5, d6
000000000029642c	fneg	d12, d0
0000000000296430	ldr	d14, [x21, #0x180]
0000000000296434	fcmp	d14, #0.0
0000000000296438	b.ne	0x2964f0
000000000029643c	ldr	d0, [x21, #0x178]
0000000000296440	fdiv	d0, d0, d2
0000000000296444	fabs	d0, d0
0000000000296448	fmul	d8, d8, d0
000000000029644c	fmul	d12, d0, d12
0000000000296450	movi	d2, #0000000000000000
0000000000296454	fmul	d13, d0, d2
0000000000296458	ldrb	w8, [x21, #0x190]
000000000029645c	cbz	w8, 0x29649c
0000000000296460	fcmp	d14, #0.0
0000000000296464	b.eq	0x2964a8
0000000000296468	fcmp	d1, #0.0
000000000029646c	b.eq	0x2964a8
0000000000296470	ldr	w8, [x21, #0x150]
0000000000296474	sub	w8, w8, #0x3
0000000000296478	cmp	w8, #0x1
000000000029647c	b.hi	0x2964a8
0000000000296480	ldr	w8, [x21, #0x154]
0000000000296484	sub	w8, w8, #0x3
0000000000296488	cmp	w8, #0x1
000000000029648c	b.hi	0x2964a8
0000000000296490	ldr	d0, [x21, #0x188]
0000000000296494	fcmp	d0, #0.0
0000000000296498	b.eq	0x2964a8
000000000029649c	mov	x0, x21
00000000002964a0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002964a4	b	0x2964b0
00000000002964a8	mov	x0, x21
00000000002964ac	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000002964b0	fmul	d1, d12, d12
00000000002964b4	fmadd	d1, d8, d8, d1
00000000002964b8	fmadd	d1, d13, d13, d1
00000000002964bc	fsqrt	d1, d1
00000000002964c0	adrp	x8, 754 ; 0x588000
00000000002964c4	ldr	d2, [x8, #0x3a0]
00000000002964c8	fcmp	d1, d2
00000000002964cc	b.le	0x296538
00000000002964d0	fmov	d2, #0.50000000
00000000002964d4	fmul	d2, d14, d2
00000000002964d8	fmul	d0, d2, d0
00000000002964dc	fdiv	d0, d0, d1
00000000002964e0	fmul	d2, d8, d0
00000000002964e4	fmul	d1, d12, d0
00000000002964e8	fmul	d0, d13, d0
00000000002964ec	b	0x296544
00000000002964f0	movi	d0, #0000000000000000
00000000002964f4	fcmp	d1, #0.0
00000000002964f8	b.eq	0x296528
00000000002964fc	ldr	w8, [x21, #0x150]
0000000000296500	sub	w8, w8, #0x3
0000000000296504	cmp	w8, #0x1
0000000000296508	b.hi	0x296528
000000000029650c	ldr	w8, [x21, #0x154]
0000000000296510	sub	w8, w8, #0x3
0000000000296514	cmp	w8, #0x1
0000000000296518	b.hi	0x296528
000000000029651c	ldr	d3, [x21, #0x188]
0000000000296520	fcmp	d3, #0.0
0000000000296524	b.ne	0x29643c
0000000000296528	movi	d1, #0000000000000000
000000000029652c	movi	d2, #0000000000000000
0000000000296530	movi	d13, #0000000000000000
0000000000296534	b	0x296544
0000000000296538	fmov	d0, d13
000000000029653c	fmov	d1, d12
0000000000296540	fmov	d2, d8
0000000000296544	fadd	d3, d9, d8
0000000000296548	fadd	d4, d10, d12
000000000029654c	fadd	d5, d11, d13
0000000000296550	fadd	d3, d2, d3
0000000000296554	fadd	d4, d1, d4
0000000000296558	fadd	d5, d0, d5
000000000029655c	fsub	d6, d9, d8
0000000000296560	fsub	d7, d10, d12
0000000000296564	fsub	d16, d11, d13
0000000000296568	fsub	d2, d6, d2
000000000029656c	fsub	d1, d7, d1
0000000000296570	fsub	d0, d16, d0
0000000000296574	cmp	w20, #0x0
0000000000296578	fcsel	d2, d3, d2, eq
000000000029657c	fcsel	d1, d4, d1, eq
0000000000296580	fcsel	d0, d5, d0, eq
0000000000296584	stp	d2, d1, [x19]
0000000000296588	str	d0, [x19, #0x10]
000000000029658c	ldp	x29, x30, [sp, #0xc0]
0000000000296590	ldp	x20, x19, [sp, #0xb0]
0000000000296594	ldp	x22, x21, [sp, #0xa0]
0000000000296598	ldp	d9, d8, [sp, #0x90]
000000000029659c	ldp	d11, d10, [sp, #0x80]
00000000002965a0	ldp	d13, d12, [sp, #0x70]
00000000002965a4	ldp	d15, d14, [sp, #0x60]
00000000002965a8	add	sp, sp, #0xd0
00000000002965ac	ret
```

### `CDArrow::AlignWithTarget(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN7CDArrow15AlignWithTargetERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：197 行

```asm
0000000000297e90	sub	sp, sp, #0x100
0000000000297e94	stp	d15, d14, [sp, #0x70]
0000000000297e98	stp	d13, d12, [sp, #0x80]
0000000000297e9c	stp	d11, d10, [sp, #0x90]
0000000000297ea0	stp	d9, d8, [sp, #0xa0]
0000000000297ea4	stp	x26, x25, [sp, #0xb0]
0000000000297ea8	stp	x24, x23, [sp, #0xc0]
0000000000297eac	stp	x22, x21, [sp, #0xd0]
0000000000297eb0	stp	x20, x19, [sp, #0xe0]
0000000000297eb4	stp	x29, x30, [sp, #0xf0]
0000000000297eb8	add	x29, sp, #0xf0
0000000000297ebc	mov	x20, x2
0000000000297ec0	mov	x21, x1
0000000000297ec4	mov	x19, x0
0000000000297ec8	ldr	d0, [x1]
0000000000297ecc	ldr	d1, [x2]
0000000000297ed0	fcmp	d0, d1
0000000000297ed4	b.ne	0x297ef8
0000000000297ed8	ldr	d0, [x21, #0x8]
0000000000297edc	ldr	d1, [x20, #0x8]
0000000000297ee0	fcmp	d0, d1
0000000000297ee4	b.ne	0x297ef8
0000000000297ee8	ldr	d0, [x21, #0x10]
0000000000297eec	ldr	d1, [x20, #0x10]
0000000000297ef0	fcmp	d0, d1
0000000000297ef4	b.eq	0x2980f4
0000000000297ef8	add	x0, sp, #0x60
0000000000297efc	mov	x1, x19
0000000000297f00	bl	__ZN12UndoDisablerC1EPK8CDObject
0000000000297f04	adrp	x22, 1141 ; 0x70c000
0000000000297f08	add	x22, x22, #0x76b
0000000000297f0c	ldrb	w23, [x22]
0000000000297f10	strb	wzr, [x22]
0000000000297f14	adrp	x24, 1141 ; 0x70c000
0000000000297f18	add	x24, x24, #0x76a
0000000000297f1c	ldrb	w25, [x24]
0000000000297f20	strb	wzr, [x24]
0000000000297f24	ldr	x8, [x19]
0000000000297f28	ldr	x9, [x8, #0x1d0]
0000000000297f2c	add	x8, sp, #0x40
0000000000297f30	mov	x0, x19
0000000000297f34	blr	x9
0000000000297f38	ldp	d0, d1, [x21]
0000000000297f3c	ldp	d3, d2, [x20]
0000000000297f40	fcmp	d0, d3
0000000000297f44	b.ne	0x297f50
0000000000297f48	fabd	d15, d1, d2
0000000000297f4c	b	0x297f74
0000000000297f50	fcmp	d1, d2
0000000000297f54	b.ne	0x297f60
0000000000297f58	fabd	d15, d0, d3
0000000000297f5c	b	0x297f74
0000000000297f60	fsub	d0, d3, d0
0000000000297f64	fsub	d1, d2, d1
0000000000297f68	fmul	d1, d1, d1
0000000000297f6c	fmadd	d0, d0, d0, d1
0000000000297f70	fsqrt	d15, d0
0000000000297f74	ldr	d14, [x19, #0x160]
0000000000297f78	ldp	d13, d12, [x19, #0x1a0]
0000000000297f7c	ldp	d11, d10, [x19, #0x1b0]
0000000000297f80	ldp	d9, d8, [x19, #0x1c0]
0000000000297f84	ldr	x8, [x19]
0000000000297f88	ldr	x8, [x8, #0x50]
0000000000297f8c	mov	x0, x19
0000000000297f90	mov	w1, #0x805
0000000000297f94	blr	x8
0000000000297f98	bl	__ZNK9CDVariant8AsDoubleEv
0000000000297f9c	fcmp	d0, #0.0
0000000000297fa0	fmov	d1, #1.00000000
0000000000297fa4	fcsel	d0, d0, d1, ne
0000000000297fa8	fdiv	d0, d15, d0
0000000000297fac	adrp	x8, 760 ; 0x58f000
0000000000297fb0	ldr	d1, [x8, #0x7a0]
0000000000297fb4	mov	x8, #-0x3fb2000000000000
0000000000297fb8	fmov	d2, x8
0000000000297fbc	fmadd	d0, d0, d2, d1
0000000000297fc0	fmov	d1, #30.00000000
0000000000297fc4	fmax	d0, d0, d1
0000000000297fc8	ldr	d1, [x19, #0x160]
0000000000297fcc	fneg	d2, d0
0000000000297fd0	fcmp	d1, #0.0
0000000000297fd4	fcsel	d0, d2, d0, mi
0000000000297fd8	mov	x0, x19
0000000000297fdc	bl	__ZN7CDArrow11SetArcAngleEd
0000000000297fe0	ldp	d0, d1, [x21]
0000000000297fe4	ldp	d7, d5, [x20]
0000000000297fe8	fsub	d2, d0, d7
0000000000297fec	fsub	d17, d1, d5
0000000000297ff0	ldr	d3, [x21, #0x10]
0000000000297ff4	ldr	d16, [x20, #0x10]
0000000000297ff8	fsub	d4, d3, d16
0000000000297ffc	fneg	d6, d17
0000000000298000	fmul	d18, d2, d2
0000000000298004	fmadd	d17, d17, d17, d18
0000000000298008	fmadd	d17, d4, d4, d17
000000000029800c	fsqrt	d17, d17
0000000000298010	adrp	x8, 752 ; 0x588000
0000000000298014	ldr	d18, [x8, #0x3a0]
0000000000298018	fcmp	d17, d18
000000000029801c	b.le	0x298038
0000000000298020	adrp	x8, 764 ; 0x594000
0000000000298024	ldr	d18, [x8, #0x938]
0000000000298028	fdiv	d17, d18, d17
000000000029802c	fmul	d6, d17, d6
0000000000298030	fmul	d2, d2, d17
0000000000298034	fmul	d4, d4, d17
0000000000298038	fadd	d7, d7, d6
000000000029803c	fadd	d5, d5, d2
0000000000298040	fadd	d16, d16, d4
0000000000298044	stp	d7, d5, [sp, #0x20]
0000000000298048	str	d16, [sp, #0x30]
000000000029804c	fadd	d0, d0, d6
0000000000298050	fadd	d1, d1, d2
0000000000298054	fadd	d2, d3, d4
0000000000298058	stp	d0, d1, [sp]
000000000029805c	str	d2, [sp, #0x10]
0000000000298060	add	x1, sp, #0x20
0000000000298064	mov	x2, sp
0000000000298068	mov	x0, x19
000000000029806c	bl	__ZN7CDArrow15SetStartAndTailERKN2cs15PointTemplate3DIdEES4_
0000000000298070	ldr	d0, [x19, #0x160]
0000000000298074	fcmp	d0, d14
0000000000298078	b.ne	0x2980c4
000000000029807c	ldr	d0, [x19, #0x1a0]
0000000000298080	fcmp	d0, d13
0000000000298084	b.ne	0x2980c4
0000000000298088	ldr	d0, [x19, #0x1a8]
000000000029808c	fcmp	d0, d12
0000000000298090	b.ne	0x2980c4
0000000000298094	ldr	d0, [x19, #0x1b0]
0000000000298098	fcmp	d0, d11
000000000029809c	b.ne	0x2980c4
00000000002980a0	ldr	d0, [x19, #0x1b8]
00000000002980a4	fcmp	d0, d10
00000000002980a8	b.ne	0x2980c4
00000000002980ac	ldr	d0, [x19, #0x1c0]
00000000002980b0	fcmp	d0, d9
00000000002980b4	b.ne	0x2980c4
00000000002980b8	ldr	d0, [x19, #0x1c8]
00000000002980bc	fcmp	d0, d8
00000000002980c0	b.eq	0x2980e4
00000000002980c4	ldr	x8, [x19]
00000000002980c8	ldr	x8, [x8, #0xb0]
00000000002980cc	mov	x0, x19
00000000002980d0	blr	x8
00000000002980d4	adrp	x8, 1140 ; 0x70c000
00000000002980d8	add	x8, x8, #0x768
00000000002980dc	ldrh	w8, [x8]
00000000002980e0	cbz	w8, 0x298120
00000000002980e4	strb	w25, [x24]
00000000002980e8	strb	w23, [x22]
00000000002980ec	add	x0, sp, #0x60
00000000002980f0	bl	__ZN12UndoDisablerD1Ev
00000000002980f4	ldp	x29, x30, [sp, #0xf0]
00000000002980f8	ldp	x20, x19, [sp, #0xe0]
00000000002980fc	ldp	x22, x21, [sp, #0xd0]
0000000000298100	ldp	x24, x23, [sp, #0xc0]
0000000000298104	ldp	x26, x25, [sp, #0xb0]
0000000000298108	ldp	d9, d8, [sp, #0xa0]
000000000029810c	ldp	d11, d10, [sp, #0x90]
0000000000298110	ldp	d13, d12, [sp, #0x80]
0000000000298114	ldp	d15, d14, [sp, #0x70]
0000000000298118	add	sp, sp, #0x100
000000000029811c	ret
0000000000298120	ldr	x8, [x19, #0x70]
0000000000298124	cbz	x8, 0x2980e4
0000000000298128	ldr	x8, [x19]
000000000029812c	ldr	x8, [x8, #0xc0]
0000000000298130	mov	x0, x19
0000000000298134	blr	x8
0000000000298138	cbz	w0, 0x2980e4
000000000029813c	ldr	x20, [x19, #0x70]
0000000000298140	ldr	x8, [x19]
0000000000298144	ldr	x9, [x8, #0x1d0]
0000000000298148	mov	x8, sp
000000000029814c	mov	x0, x19
0000000000298150	blr	x9
0000000000298154	add	x8, sp, #0x20
0000000000298158	add	x0, sp, #0x40
000000000029815c	mov	x1, sp
0000000000298160	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
0000000000298164	add	x1, sp, #0x20
0000000000298168	mov	x0, x20
000000000029816c	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
0000000000298170	b	0x2980e4
0000000000298174	b	0x298188
0000000000298178	b	0x298188
000000000029817c	b	0x298188
0000000000298180	b	0x298188
0000000000298184	b	0x298188
0000000000298188	mov	x19, x0
000000000029818c	strb	w25, [x24]
0000000000298190	strb	w23, [x22]
0000000000298194	add	x0, sp, #0x60
0000000000298198	bl	__ZN12UndoDisablerD1Ev
000000000029819c	mov	x0, x19
00000000002981a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::GetTailBase() const`

- **符号原名**：`__ZNK7CDArrow11GetTailBaseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：189 行

```asm
0000000000295ba8	sub	sp, sp, #0xc0
0000000000295bac	stp	d15, d14, [sp, #0x50]
0000000000295bb0	stp	d13, d12, [sp, #0x60]
0000000000295bb4	stp	d11, d10, [sp, #0x70]
0000000000295bb8	stp	d9, d8, [sp, #0x80]
0000000000295bbc	stp	x22, x21, [sp, #0x90]
0000000000295bc0	stp	x20, x19, [sp, #0xa0]
0000000000295bc4	stp	x29, x30, [sp, #0xb0]
0000000000295bc8	add	x29, sp, #0xb0
0000000000295bcc	mov	x20, x0
0000000000295bd0	mov	x19, x8
0000000000295bd4	ldr	d0, [x0, #0x180]
0000000000295bd8	fcmp	d0, #0.0
0000000000295bdc	b.eq	0x295c54
0000000000295be0	ldr	d0, [x20, #0x168]
0000000000295be4	fcmp	d0, #0.0
0000000000295be8	b.eq	0x295c54
0000000000295bec	ldr	w8, [x20, #0x150]
0000000000295bf0	sub	w8, w8, #0x3
0000000000295bf4	cmp	w8, #0x1
0000000000295bf8	b.hi	0x295c54
0000000000295bfc	ldr	w8, [x20, #0x154]
0000000000295c00	sub	w8, w8, #0x3
0000000000295c04	cmp	w8, #0x1
0000000000295c08	b.hi	0x295c54
0000000000295c0c	ldr	d0, [x20, #0x188]
0000000000295c10	fcmp	d0, #0.0
0000000000295c14	b.eq	0x295c54
0000000000295c18	ldr	d0, [x20, #0x160]
0000000000295c1c	fcmp	d0, #0.0
0000000000295c20	b.eq	0x295c54
0000000000295c24	mov	x8, x19
0000000000295c28	mov	x0, x20
0000000000295c2c	mov	w1, #0x6
0000000000295c30	ldp	x29, x30, [sp, #0xb0]
0000000000295c34	ldp	x20, x19, [sp, #0xa0]
0000000000295c38	ldp	x22, x21, [sp, #0x90]
0000000000295c3c	ldp	d9, d8, [sp, #0x80]
0000000000295c40	ldp	d11, d10, [sp, #0x70]
0000000000295c44	ldp	d13, d12, [sp, #0x60]
0000000000295c48	ldp	d15, d14, [sp, #0x50]
0000000000295c4c	add	sp, sp, #0xc0
0000000000295c50	b	__ZNK7CDArrow20GetSubObjectHitPointEi
0000000000295c54	ldr	x8, [x20, #0x1f8]
0000000000295c58	cbz	x8, 0x295c90
0000000000295c5c	ldur	q0, [x8, #0x8]
0000000000295c60	str	q0, [x19]
0000000000295c64	ldr	d0, [x8, #0x18]
0000000000295c68	str	d0, [x19, #0x10]
0000000000295c6c	ldp	x29, x30, [sp, #0xb0]
0000000000295c70	ldp	x20, x19, [sp, #0xa0]
0000000000295c74	ldp	x22, x21, [sp, #0x90]
0000000000295c78	ldp	d9, d8, [sp, #0x80]
0000000000295c7c	ldp	d11, d10, [sp, #0x70]
0000000000295c80	ldp	d13, d12, [sp, #0x60]
0000000000295c84	ldp	d15, d14, [sp, #0x50]
0000000000295c88	add	sp, sp, #0xc0
0000000000295c8c	ret
0000000000295c90	ldrb	w8, [x20, #0x19c]
0000000000295c94	cbz	w8, 0x295d18
0000000000295c98	add	x21, x20, #0x1b8
0000000000295c9c	ldr	d0, [x20, #0x160]
0000000000295ca0	fcmp	d0, #0.0
0000000000295ca4	b.eq	0x295d44
0000000000295ca8	mov	x0, x20
0000000000295cac	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000295cb0	ldr	x0, [x20, #0x148]
0000000000295cb4	add	x8, sp, #0x38
0000000000295cb8	mov	x1, x21
0000000000295cbc	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000295cc0	ldp	d0, d1, [sp, #0x38]
0000000000295cc4	movi	d2, #0000000000000000
0000000000295cc8	fsub	d8, d2, d0
0000000000295ccc	fsub	d9, d2, d1
0000000000295cd0	ldr	d0, [x20, #0x178]
0000000000295cd4	adrp	x8, 755 ; 0x588000
0000000000295cd8	ldr	d1, [x8, #0x580]
0000000000295cdc	fmul	d10, d0, d1
0000000000295ce0	mov	x0, x20
0000000000295ce4	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000295ce8	fmul	d1, d10, d0
0000000000295cec	ldr	d0, [x20, #0x160]
0000000000295cf0	adrp	x8, 757 ; 0x58a000
0000000000295cf4	ldr	d2, [x8, #0xa90]
0000000000295cf8	fmul	d2, d0, d2
0000000000295cfc	add	x22, x20, #0x1a0
0000000000295d00	ldp	d3, d4, [x20, #0x1b8]
0000000000295d04	ldp	d6, d5, [x20, #0x1a0]
0000000000295d08	fcmp	d3, d6
0000000000295d0c	b.ne	0x295d90
0000000000295d10	fabd	d3, d4, d5
0000000000295d14	b	0x295db4
0000000000295d18	mov	x8, x19
0000000000295d1c	mov	x0, x20
0000000000295d20	ldp	x29, x30, [sp, #0xb0]
0000000000295d24	ldp	x20, x19, [sp, #0xa0]
0000000000295d28	ldp	x22, x21, [sp, #0x90]
0000000000295d2c	ldp	d9, d8, [sp, #0x80]
0000000000295d30	ldp	d11, d10, [sp, #0x70]
0000000000295d34	ldp	d13, d12, [sp, #0x60]
0000000000295d38	ldp	d15, d14, [sp, #0x50]
0000000000295d3c	add	sp, sp, #0xc0
0000000000295d40	b	__ZNK7CDArrow12GetTailPointEv
0000000000295d44	mov	x8, x19
0000000000295d48	mov	x0, x20
0000000000295d4c	bl	__ZNK7CDArrow11GetHeadBaseEv
0000000000295d50	ldr	d0, [x20, #0x178]
0000000000295d54	fabs	d8, d0
0000000000295d58	mov	x0, x20
0000000000295d5c	bl	__ZNK8CDObject14GetPropLineWidEv
0000000000295d60	fmul	d0, d8, d0
0000000000295d64	mov	x0, x19
0000000000295d68	mov	x1, x21
0000000000295d6c	ldp	x29, x30, [sp, #0xb0]
0000000000295d70	ldp	x20, x19, [sp, #0xa0]
0000000000295d74	ldp	x22, x21, [sp, #0x90]
0000000000295d78	ldp	d9, d8, [sp, #0x80]
0000000000295d7c	ldp	d11, d10, [sp, #0x70]
0000000000295d80	ldp	d13, d12, [sp, #0x60]
0000000000295d84	ldp	d15, d14, [sp, #0x50]
0000000000295d88	add	sp, sp, #0xc0
0000000000295d8c	b	__ZN2cs12FixedScale2DINS_15PointTemplate3DIdEEdEEvPT_RKS3_T0_
0000000000295d90	fcmp	d4, d5
0000000000295d94	b.ne	0x295da0
0000000000295d98	fabd	d3, d3, d6
0000000000295d9c	b	0x295db4
0000000000295da0	fsub	d3, d6, d3
0000000000295da4	fsub	d4, d5, d4
0000000000295da8	fmul	d4, d4, d4
0000000000295dac	fmadd	d3, d3, d3, d4
0000000000295db0	fsqrt	d3, d3
0000000000295db4	fmul	d2, d2, d3
0000000000295db8	fdiv	d1, d1, d2
0000000000295dbc	fabs	d1, d1
0000000000295dc0	fmov	d2, #1.00000000
0000000000295dc4	fsub	d1, d2, d1
0000000000295dc8	fmul	d0, d0, d1
0000000000295dcc	adrp	x8, 758 ; 0x58b000
0000000000295dd0	ldr	d1, [x8, #0x5e0]
0000000000295dd4	fmul	d0, d0, d1
0000000000295dd8	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000295ddc	fneg	d2, d0
0000000000295de0	movi	d3, #0000000000000000
0000000000295de4	fmul	d4, d0, d3
0000000000295de8	fsub	d10, d1, d4
0000000000295dec	fmadd	d11, d1, d3, d0
0000000000295df0	fnmsub	d12, d1, d3, d0
0000000000295df4	fadd	d13, d1, d4
0000000000295df8	fmul	d2, d9, d2
0000000000295dfc	fmadd	d14, d1, d8, d2
0000000000295e00	fmul	d0, d8, d0
0000000000295e04	fmadd	d8, d1, d9, d0
0000000000295e08	mov	x0, x20
0000000000295e0c	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000295e10	ldr	x0, [x20, #0x148]
0000000000295e14	add	x8, sp, #0x38
0000000000295e18	mov	x1, x21
0000000000295e1c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000295e20	ldp	d0, d1, [sp, #0x38]
0000000000295e24	fadd	d9, d0, d14
0000000000295e28	fadd	d8, d1, d8
0000000000295e2c	mov	x0, x20
0000000000295e30	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000295e34	ldr	x21, [x20, #0x140]
0000000000295e38	mov	x0, x20
0000000000295e3c	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000295e40	ldr	x0, [x20, #0x148]
0000000000295e44	add	x8, sp, #0x8
0000000000295e48	mov	x1, x22
0000000000295e4c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000295e50	ldp	d0, d1, [sp, #0x8]
0000000000295e54	fmul	d2, d12, d1
0000000000295e58	fmadd	d2, d10, d0, d2
0000000000295e5c	fadd	d2, d9, d2
0000000000295e60	fmul	d1, d13, d1
0000000000295e64	fmadd	d0, d11, d0, d1
0000000000295e68	fadd	d0, d8, d0
0000000000295e6c	stp	d2, d0, [sp, #0x20]
0000000000295e70	ldr	d0, [sp, #0x18]
0000000000295e74	str	d0, [sp, #0x30]
0000000000295e78	add	x8, sp, #0x38
0000000000295e7c	add	x1, sp, #0x20
0000000000295e80	mov	x0, x21
0000000000295e84	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000295e88	ldur	q0, [sp, #0x38]
0000000000295e8c	ldr	d1, [sp, #0x48]
0000000000295e90	str	q0, [x19]
0000000000295e94	str	d1, [x19, #0x10]
0000000000295e98	b	0x295c6c
```

### `CDArrow::UpdateCursor(short&, ToolID, short, cs::PointTemplate3D<double> const&, bool, bool) const`

- **符号原名**：`__ZNK7CDArrow12UpdateCursorERs6ToolIDsRKN2cs15PointTemplate3DIdEEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：189 行

```asm
000000000029b8f8	sub	sp, sp, #0x80
000000000029b8fc	stp	d9, d8, [sp, #0x30]
000000000029b900	stp	x24, x23, [sp, #0x40]
000000000029b904	stp	x22, x21, [sp, #0x50]
000000000029b908	stp	x20, x19, [sp, #0x60]
000000000029b90c	stp	x29, x30, [sp, #0x70]
000000000029b910	add	x29, sp, #0x70
000000000029b914	mov	x22, x6
000000000029b918	mov	x21, x4
000000000029b91c	mov	x19, x1
000000000029b920	mov	x20, x0
000000000029b924	cmp	w2, #0x27
000000000029b928	b.eq	0x29b974
000000000029b92c	mov	x23, x5
000000000029b930	cmp	w2, #0x1
000000000029b934	b.ne	0x29b93c
000000000029b938	cbz	w23, 0x29b974
000000000029b93c	bl	__Z14GetCurrentToolv
000000000029b940	cmp	w0, #0x6
000000000029b944	b.eq	0x29b954
000000000029b948	bl	__Z14GetCurrentToolv
000000000029b94c	cmp	w0, #0x1
000000000029b950	b.ne	0x29bb2c
000000000029b954	ldr	x8, [x20]
000000000029b958	ldr	x8, [x8, #0x2b0]
000000000029b95c	mov	x0, x20
000000000029b960	mov	x1, x21
000000000029b964	mov	x2, x23
000000000029b968	mov	x3, x22
000000000029b96c	blr	x8
000000000029b970	cbz	w0, 0x29bb2c
000000000029b974	cbz	w22, 0x29ba14
000000000029b978	stp	xzr, xzr, [sp, #0x18]
000000000029b97c	str	xzr, [sp, #0x28]
000000000029b980	stp	xzr, xzr, [sp]
000000000029b984	str	xzr, [sp, #0x10]
000000000029b988	add	x1, sp, #0x18
000000000029b98c	mov	x2, sp
000000000029b990	mov	x0, x20
000000000029b994	bl	__ZNK7CDArrow30GetEquilibriumAdjustmentPointsERN2cs15PointTemplate3DIdEES3_
000000000029b998	cmp	w0, #0x1
000000000029b99c	b.lt	0x29bb2c
000000000029b9a0	mov	x22, x0
000000000029b9a4	mov	x0, x20
000000000029b9a8	bl	__ZNK8CDObject18GetInternToleranceEv
000000000029b9ac	fmov	d8, d0
000000000029b9b0	mov	x0, x20
000000000029b9b4	bl	__ZNK8CDObject8GetScaleEv
000000000029b9b8	ldr	d0, [x0, #0x8]
000000000029b9bc	fadd	d0, d8, d0
000000000029b9c0	ldr	d2, [x21]
000000000029b9c4	ldr	d1, [sp, #0x18]
000000000029b9c8	fsub	d3, d2, d1
000000000029b9cc	fcmp	d3, d0
000000000029b9d0	fneg	d1, d0
000000000029b9d4	fccmp	d3, d1, #0x4, mi
000000000029b9d8	b.gt	0x29baf0
000000000029b9dc	cmp	w22, #0x2
000000000029b9e0	b.lo	0x29bb2c
000000000029b9e4	ldr	d3, [sp]
000000000029b9e8	fsub	d2, d2, d3
000000000029b9ec	fcmp	d2, d0
000000000029b9f0	fccmp	d2, d1, #0x4, mi
000000000029b9f4	b.le	0x29bb2c
000000000029b9f8	ldr	d2, [x21, #0x8]
000000000029b9fc	ldr	d3, [sp, #0x8]
000000000029ba00	fsub	d2, d2, d3
000000000029ba04	fcmp	d2, d0
000000000029ba08	fccmp	d2, d1, #0x4, mi
000000000029ba0c	b.gt	0x29bb24
000000000029ba10	b	0x29bb2c
000000000029ba14	ldr	x8, [x20]
000000000029ba18	ldr	x8, [x8, #0x2c0]
000000000029ba1c	mov	x0, x20
000000000029ba20	mov	x1, x21
000000000029ba24	blr	x8
000000000029ba28	cmp	w0, #0x1
000000000029ba2c	b.hi	0x29ba38
000000000029ba30	mov	w8, #0x88
000000000029ba34	b	0x29bb28
000000000029ba38	ldrb	w8, [x20, #0x194]
000000000029ba3c	cbz	w8, 0x29baa4
000000000029ba40	ldr	d0, [x20, #0x168]
000000000029ba44	fcmp	d0, #0.0
000000000029ba48	b.eq	0x29bb2c
000000000029ba4c	ldr	w8, [x20, #0x150]
000000000029ba50	cmp	w8, #0x1
000000000029ba54	b.ne	0x29ba64
000000000029ba58	ldr	w9, [x20, #0x154]
000000000029ba5c	cmp	w9, #0x1
000000000029ba60	b.eq	0x29bb2c
000000000029ba64	sub	w9, w0, #0x3
000000000029ba68	cmp	w9, #0x5
000000000029ba6c	b.hi	0x29bb2c
000000000029ba70	adrp	x10, 761 ; 0x594000
000000000029ba74	add	x10, x10, #0xaa7
000000000029ba78	adr	x11, #16
000000000029ba7c	ldrb	w12, [x10, x9]
000000000029ba80	add	x11, x11, x12, lsl #2
000000000029ba84	br	x11
000000000029ba88	ldr	d0, [x20, #0x180]
000000000029ba8c	fcmp	d0, #0.0
000000000029ba90	b.eq	0x29bb24
000000000029ba94	mov	x0, x20
000000000029ba98	bl	__ZNK7CDArrow13IsEquilibriumEv
000000000029ba9c	tbnz	w0, #0x0, 0x29bb24
000000000029baa0	b	0x29bb2c
000000000029baa4	ldr	d0, [x20, #0x180]
000000000029baa8	fcmp	d0, #0.0
000000000029baac	b.eq	0x29bae8
000000000029bab0	ldr	d0, [x20, #0x168]
000000000029bab4	fcmp	d0, #0.0
000000000029bab8	b.eq	0x29bb0c
000000000029babc	ldr	w8, [x20, #0x150]
000000000029bac0	sub	w8, w8, #0x3
000000000029bac4	cmp	w8, #0x1
000000000029bac8	b.hi	0x29bb0c
000000000029bacc	ldr	w8, [x20, #0x154]
000000000029bad0	sub	w8, w8, #0x3
000000000029bad4	cmp	w8, #0x1
000000000029bad8	b.hi	0x29bb0c
000000000029badc	ldr	d0, [x20, #0x188]
000000000029bae0	fcmp	d0, #0.0
000000000029bae4	b.eq	0x29bb0c
000000000029bae8	mov	w8, #0x1
000000000029baec	b	0x29bb18
000000000029baf0	ldr	d3, [x21, #0x8]
000000000029baf4	ldr	d4, [sp, #0x20]
000000000029baf8	fsub	d3, d3, d4
000000000029bafc	fcmp	d3, d0
000000000029bb00	fccmp	d3, d1, #0x4, mi
000000000029bb04	b.le	0x29b9dc
000000000029bb08	b	0x29bb24
000000000029bb0c	ldr	w8, [x20, #0x158]
000000000029bb10	cmp	w8, #0x3
000000000029bb14	cset	w8, ne
000000000029bb18	cbz	w8, 0x29ba40
000000000029bb1c	cmp	w0, #0x2
000000000029bb20	b.ne	0x29ba40
000000000029bb24	mov	w8, #0x87
000000000029bb28	strh	w8, [x19]
000000000029bb2c	ldp	x29, x30, [sp, #0x70]
000000000029bb30	ldp	x20, x19, [sp, #0x60]
000000000029bb34	ldp	x22, x21, [sp, #0x50]
000000000029bb38	ldp	x24, x23, [sp, #0x40]
000000000029bb3c	ldp	d9, d8, [sp, #0x30]
000000000029bb40	add	sp, sp, #0x80
000000000029bb44	ret
000000000029bb48	cmp	w8, #0x1
000000000029bb4c	b.eq	0x29bb2c
000000000029bb50	and	w8, w8, #0xfffffffe
000000000029bb54	b	0x29bbb8
000000000029bb58	cmp	w8, #0x2
000000000029bb5c	b.eq	0x29ba30
000000000029bb60	cmp	w8, #0x4
000000000029bb64	b.eq	0x29ba30
000000000029bb68	b	0x29bb2c
000000000029bb6c	cmp	w8, #0x1
000000000029bb70	ldr	w9, [x20, #0x154]
000000000029bb74	ccmp	w9, #0x1, #0x0, eq
000000000029bb78	cset	w8, ne
000000000029bb7c	sub	w10, w9, #0x3
000000000029bb80	cmp	w10, #0x2
000000000029bb84	cset	w10, lo
000000000029bb88	and	w10, w8, w10
000000000029bb8c	cmp	w9, #0x2
000000000029bb90	cset	w9, eq
000000000029bb94	tbnz	w10, #0x0, 0x29bb24
000000000029bb98	and	w8, w8, w9
000000000029bb9c	cbz	w8, 0x29bb2c
000000000029bba0	b	0x29bb24
000000000029bba4	ldr	w9, [x20, #0x154]
000000000029bba8	cmp	w9, #0x1
000000000029bbac	ccmp	w8, #0x1, #0x0, eq
000000000029bbb0	b.eq	0x29bb2c
000000000029bbb4	and	w8, w9, #0xfffffffe
000000000029bbb8	cmp	w8, #0x2
000000000029bbbc	b.eq	0x29ba30
000000000029bbc0	b	0x29bb2c
000000000029bbc4	ldr	w9, [x20, #0x154]
000000000029bbc8	cmp	w8, #0x1
000000000029bbcc	b.ne	0x29bbd8
000000000029bbd0	cmp	w9, #0x1
000000000029bbd4	b.eq	0x29bb2c
000000000029bbd8	cmp	w9, #0x4
000000000029bbdc	b.eq	0x29ba30
000000000029bbe0	cmp	w9, #0x2
000000000029bbe4	b.eq	0x29ba30
000000000029bbe8	b	0x29bb2c
```

### `CDArrow::Flip(FlipType, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN7CDArrow4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：159 行

```asm
000000000029f25c	sub	sp, sp, #0xa0
000000000029f260	stp	d13, d12, [sp, #0x30]
000000000029f264	stp	d11, d10, [sp, #0x40]
000000000029f268	stp	d9, d8, [sp, #0x50]
000000000029f26c	stp	x24, x23, [sp, #0x60]
000000000029f270	stp	x22, x21, [sp, #0x70]
000000000029f274	stp	x20, x19, [sp, #0x80]
000000000029f278	stp	x29, x30, [sp, #0x90]
000000000029f27c	add	x29, sp, #0x90
000000000029f280	mov	x19, x3
000000000029f284	mov	x20, x2
000000000029f288	mov	x21, x1
000000000029f28c	mov	x22, x0
000000000029f290	ldr	x8, [x0]
000000000029f294	ldr	x8, [x8, #0xb0]
000000000029f298	blr	x8
000000000029f29c	mov	w0, #0x70
000000000029f2a0	bl	0x5759bc ; symbol stub for: __Znwm
000000000029f2a4	mov	x23, x0
000000000029f2a8	mov	x1, x22
000000000029f2ac	mov	w2, #0xda
000000000029f2b0	bl	__ZN13UndoMoveArrowC2EP7CDArrowi
000000000029f2b4	ldr	x8, [x22]
000000000029f2b8	ldr	x8, [x8, #0x1c8]
000000000029f2bc	mov	x0, x22
000000000029f2c0	mov	x1, x23
000000000029f2c4	mov	w2, #0x1
000000000029f2c8	blr	x8
000000000029f2cc	mov	w0, #0x90
000000000029f2d0	bl	0x5759bc ; symbol stub for: __Znwm
000000000029f2d4	mov	x23, x0
000000000029f2d8	mov	x1, x22
000000000029f2dc	bl	__ZN19UndoChangeArrowTypeC2EP7CDArrow
000000000029f2e0	ldr	x8, [x22]
000000000029f2e4	ldr	x8, [x8, #0x1c8]
000000000029f2e8	mov	x0, x22
000000000029f2ec	mov	x1, x23
000000000029f2f0	mov	w2, #0x1
000000000029f2f4	blr	x8
000000000029f2f8	ldp	d8, d9, [x22, #0x1a0]
000000000029f2fc	stp	d8, d9, [sp, #0x18]
000000000029f300	ldp	d12, d11, [x22, #0x1b0]
000000000029f304	str	d12, [sp, #0x28]
000000000029f308	ldp	d10, d13, [x22, #0x1c0]
000000000029f30c	stp	d11, d10, [sp]
000000000029f310	str	d13, [sp, #0x10]
000000000029f314	cbz	w21, 0x29f348
000000000029f318	ldr	d0, [x20, #0x8]
000000000029f31c	fmov	d1, #2.00000000
000000000029f320	fnmsub	d9, d0, d1, d9
000000000029f324	str	d9, [sp, #0x20]
000000000029f328	fnmsub	d10, d0, d1, d10
000000000029f32c	str	d10, [sp, #0x8]
000000000029f330	ldr	d0, [x22, #0x188]
000000000029f334	fmov	d1, #1.00000000
000000000029f338	fdiv	d0, d1, d0
000000000029f33c	mov	x0, x22
000000000029f340	bl	__ZN7CDArrow19SetEquilibriumRatioEd
000000000029f344	b	0x29f3c4
000000000029f348	ldr	d0, [x22, #0x180]
000000000029f34c	fcmp	d0, #0.0
000000000029f350	b.eq	0x29f3ac
000000000029f354	ldr	d0, [x22, #0x168]
000000000029f358	fcmp	d0, #0.0
000000000029f35c	b.eq	0x29f3ac
000000000029f360	ldr	w8, [x22, #0x150]
000000000029f364	sub	w8, w8, #0x3
000000000029f368	cmp	w8, #0x1
000000000029f36c	b.hi	0x29f3ac
000000000029f370	ldr	w8, [x22, #0x154]
000000000029f374	sub	w8, w8, #0x3
000000000029f378	cmp	w8, #0x1
000000000029f37c	b.hi	0x29f3ac
000000000029f380	ldr	d0, [x22, #0x188]
000000000029f384	fcmp	d0, #0.0
000000000029f388	b.eq	0x29f3ac
000000000029f38c	ldr	d0, [x20]
000000000029f390	fmov	d1, #2.00000000
000000000029f394	fnmsub	d2, d0, d1, d8
000000000029f398	str	d2, [sp]
000000000029f39c	fnmsub	d8, d0, d1, d11
000000000029f3a0	str	d8, [sp, #0x18]
000000000029f3a4	fmov	d11, d2
000000000029f3a8	b	0x29f3c4
000000000029f3ac	ldr	d0, [x20]
000000000029f3b0	fmov	d1, #2.00000000
000000000029f3b4	fnmsub	d8, d0, d1, d8
000000000029f3b8	str	d8, [sp, #0x18]
000000000029f3bc	fnmsub	d11, d0, d1, d11
000000000029f3c0	str	d11, [sp]
000000000029f3c4	cbz	w19, 0x29f3e0
000000000029f3c8	ldr	d0, [x20, #0x10]
000000000029f3cc	fmov	d1, #2.00000000
000000000029f3d0	fnmsub	d2, d0, d1, d12
000000000029f3d4	str	d2, [sp, #0x28]
000000000029f3d8	fnmsub	d0, d0, d1, d13
000000000029f3dc	str	d0, [sp, #0x10]
000000000029f3e0	ldr	x8, [x22]
000000000029f3e4	ldr	x8, [x8, #0xb0]
000000000029f3e8	mov	x0, x22
000000000029f3ec	blr	x8
000000000029f3f0	ldr	d12, [x22, #0x160]
000000000029f3f4	fcmp	d12, #0.0
000000000029f3f8	b.eq	0x29f468
000000000029f3fc	ldr	d0, [x22, #0x168]
000000000029f400	fcmp	d0, #0.0
000000000029f404	b.eq	0x29f420
000000000029f408	ldr	w8, [x22, #0x150]
000000000029f40c	cmp	w8, #0x1
000000000029f410	b.ne	0x29f460
000000000029f414	ldr	w8, [x22, #0x154]
000000000029f418	cmp	w8, #0x1
000000000029f41c	b.ne	0x29f460
000000000029f420	fsub	d8, d8, d11
000000000029f424	fsub	d9, d9, d10
000000000029f428	fmov	d0, d9
000000000029f42c	fmov	d1, d8
000000000029f430	bl	0x575b54 ; symbol stub for: _atan2
000000000029f434	fmul	d1, d9, d9
000000000029f438	fmadd	d1, d8, d8, d1
000000000029f43c	fsqrt	d8, d1
000000000029f440	adrp	x8, 756 ; 0x593000
000000000029f444	ldr	d1, [x8, #0x128]
000000000029f448	fmadd	d0, d12, d1, d0
000000000029f44c	bl	0x575aac ; symbol stub for: ___sincos_stret
000000000029f450	fmadd	d1, d8, d1, d11
000000000029f454	fmadd	d0, d8, d0, d10
000000000029f458	stp	d1, d0, [sp, #0x18]
000000000029f45c	b	0x29f468
000000000029f460	fneg	d0, d12
000000000029f464	str	d0, [x22, #0x160]
000000000029f468	add	x1, sp, #0x18
000000000029f46c	mov	x2, sp
000000000029f470	mov	x0, x22
000000000029f474	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000029f478	ldr	x8, [x22]
000000000029f47c	ldr	x8, [x8, #0x498]
000000000029f480	mov	x0, x22
000000000029f484	blr	x8
000000000029f488	mov	x0, x22
000000000029f48c	mov	x1, x21
000000000029f490	mov	x2, x20
000000000029f494	mov	x3, x19
000000000029f498	bl	__ZN14CDPlanarObject4FlipE8FlipTypeRKN2cs15PointTemplate3DIdEEb
000000000029f49c	ldp	x29, x30, [sp, #0x90]
000000000029f4a0	ldp	x20, x19, [sp, #0x80]
000000000029f4a4	ldp	x22, x21, [sp, #0x70]
000000000029f4a8	ldp	x24, x23, [sp, #0x60]
000000000029f4ac	ldp	d9, d8, [sp, #0x50]
000000000029f4b0	ldp	d11, d10, [sp, #0x40]
000000000029f4b4	ldp	d13, d12, [sp, #0x30]
000000000029f4b8	add	sp, sp, #0xa0
000000000029f4bc	ret
000000000029f4c0	b	0x29f4c4
000000000029f4c4	mov	x19, x0
000000000029f4c8	mov	x0, x23
000000000029f4cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000029f4d0	mov	x0, x19
000000000029f4d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::SnapWhenDragging(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK7CDArrow16SnapWhenDraggingERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：155 行

```asm
000000000029bbec	sub	sp, sp, #0xa0
000000000029bbf0	stp	x24, x23, [sp, #0x60]
000000000029bbf4	stp	x22, x21, [sp, #0x70]
000000000029bbf8	stp	x20, x19, [sp, #0x80]
000000000029bbfc	stp	x29, x30, [sp, #0x90]
000000000029bc00	add	x29, sp, #0x90
000000000029bc04	mov	x19, x8
000000000029bc08	ldr	x8, [x0, #0x70]
000000000029bc0c	ldp	x8, x9, [x8, #0x50]
000000000029bc10	sub	x8, x9, x8
000000000029bc14	cmp	x8, #0x9
000000000029bc18	b.lo	0x29bd94
000000000029bc1c	mov	x20, x1
000000000029bc20	mov	x21, x0
000000000029bc24	ldr	x8, [x0]
000000000029bc28	ldr	x9, [x8, #0x1d0]
000000000029bc2c	add	x8, sp, #0x20
000000000029bc30	blr	x9
000000000029bc34	mov	x0, x21
000000000029bc38	bl	__ZNK8CDObject18GetInternToleranceEv
000000000029bc3c	fadd	d0, d0, d0
000000000029bc40	ldp	d2, d1, [sp, #0x20]
000000000029bc44	fsub	d1, d1, d0
000000000029bc48	fsub	d2, d2, d0
000000000029bc4c	ldp	d4, d3, [sp, #0x30]
000000000029bc50	fadd	d3, d0, d3
000000000029bc54	fadd	d0, d0, d4
000000000029bc58	ldp	d4, d5, [x20]
000000000029bc5c	fadd	d1, d1, d4
000000000029bc60	fadd	d2, d2, d5
000000000029bc64	stp	d2, d1, [sp, #0x40]
000000000029bc68	fadd	d1, d3, d4
000000000029bc6c	fadd	d0, d0, d5
000000000029bc70	stp	d0, d1, [sp, #0x50]
000000000029bc74	ldr	x8, [x21, #0x70]
000000000029bc78	ldr	x23, [x8, #0x50]
000000000029bc7c	ldr	x8, [x8, #0x58]
000000000029bc80	cmp	x23, x8
000000000029bc84	b.eq	0x29bd94
000000000029bc88	ldr	x0, [x23]
000000000029bc8c	cmp	x0, x21
000000000029bc90	b.eq	0x29bd88
000000000029bc94	ldr	x8, [x0]
000000000029bc98	ldr	x9, [x8, #0x1d0]
000000000029bc9c	add	x8, sp, #0x20
000000000029bca0	blr	x9
000000000029bca4	add	x0, sp, #0x40
000000000029bca8	add	x1, sp, #0x20
000000000029bcac	bl	__ZNK2cs12RectTemplateIdE8OverlapsERKS1_
000000000029bcb0	cbz	w0, 0x29bd88
000000000029bcb4	ldr	x0, [x23]
000000000029bcb8	ldr	d0, [x21, #0x1b0]
000000000029bcbc	ldr	d1, [x20, #0x10]
000000000029bcc0	fadd	d0, d0, d1
000000000029bcc4	ldr	q1, [x21, #0x1a0]
000000000029bcc8	ldr	q2, [x20]
000000000029bccc	fadd.2d	v1, v1, v2
000000000029bcd0	str	q1, [sp, #0x20]
000000000029bcd4	str	d0, [sp, #0x30]
000000000029bcd8	ldr	x8, [x0]
000000000029bcdc	ldr	x8, [x8, #0x2c0]
000000000029bce0	add	x1, sp, #0x20
000000000029bce4	blr	x8
000000000029bce8	cmp	w0, #0x2
000000000029bcec	b.ls	0x29bdb4
000000000029bcf0	ldr	x22, [x23]
000000000029bcf4	mov	x8, sp
000000000029bcf8	mov	x0, x21
000000000029bcfc	bl	__ZNK7CDArrow12GetTailPointEv
000000000029bd00	ldr	d0, [sp, #0x10]
000000000029bd04	ldr	d1, [x20, #0x10]
000000000029bd08	fadd	d0, d0, d1
000000000029bd0c	ldr	q1, [sp]
000000000029bd10	ldr	q2, [x20]
000000000029bd14	fadd.2d	v1, v1, v2
000000000029bd18	str	q1, [sp, #0x20]
000000000029bd1c	str	d0, [sp, #0x30]
000000000029bd20	ldr	x8, [x22]
000000000029bd24	ldr	x8, [x8, #0x2c0]
000000000029bd28	add	x1, sp, #0x20
000000000029bd2c	mov	x0, x22
000000000029bd30	blr	x8
000000000029bd34	cmp	w0, #0x2
000000000029bd38	b.ls	0x29bde8
000000000029bd3c	ldr	x22, [x23]
000000000029bd40	mov	x8, sp
000000000029bd44	mov	x0, x21
000000000029bd48	bl	__ZNK7CDArrow11GetMidPointEv
000000000029bd4c	ldr	d0, [sp, #0x10]
000000000029bd50	ldr	d1, [x20, #0x10]
000000000029bd54	fadd	d0, d0, d1
000000000029bd58	ldr	q1, [sp]
000000000029bd5c	ldr	q2, [x20]
000000000029bd60	fadd.2d	v1, v1, v2
000000000029bd64	str	q1, [sp, #0x20]
000000000029bd68	str	d0, [sp, #0x30]
000000000029bd6c	ldr	x8, [x22]
000000000029bd70	ldr	x8, [x8, #0x2c0]
000000000029bd74	add	x1, sp, #0x20
000000000029bd78	mov	x0, x22
000000000029bd7c	blr	x8
000000000029bd80	cmp	w0, #0x2
000000000029bd84	b.ls	0x29be08
000000000029bd88	add	x23, x23, #0x8
000000000029bd8c	ldr	x8, [x21, #0x70]
000000000029bd90	b	0x29bc7c
000000000029bd94	stp	xzr, xzr, [x19]
000000000029bd98	str	xzr, [x19, #0x10]
000000000029bd9c	ldp	x29, x30, [sp, #0x90]
000000000029bda0	ldp	x20, x19, [sp, #0x80]
000000000029bda4	ldp	x22, x21, [sp, #0x70]
000000000029bda8	ldp	x24, x23, [sp, #0x60]
000000000029bdac	add	sp, sp, #0xa0
000000000029bdb0	ret
000000000029bdb4	mov	x1, x0
000000000029bdb8	ldr	x0, [x23]
000000000029bdbc	add	x8, sp, #0x20
000000000029bdc0	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
000000000029bdc4	ldr	d0, [x21, #0x1b0]
000000000029bdc8	ldr	d1, [sp, #0x30]
000000000029bdcc	fsub	d0, d1, d0
000000000029bdd0	ldr	d1, [x20, #0x10]
000000000029bdd4	fsub	d0, d0, d1
000000000029bdd8	ldr	q1, [x21, #0x1a0]
000000000029bddc	ldr	q2, [sp, #0x20]
000000000029bde0	fsub.2d	v1, v2, v1
000000000029bde4	b	0x29be44
000000000029bde8	mov	x1, x0
000000000029bdec	ldr	x0, [x23]
000000000029bdf0	add	x8, sp, #0x20
000000000029bdf4	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
000000000029bdf8	mov	x8, sp
000000000029bdfc	mov	x0, x21
000000000029be00	bl	__ZNK7CDArrow12GetTailPointEv
000000000029be04	b	0x29be24
000000000029be08	mov	x1, x0
000000000029be0c	ldr	x0, [x23]
000000000029be10	add	x8, sp, #0x20
000000000029be14	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
000000000029be18	mov	x8, sp
000000000029be1c	mov	x0, x21
000000000029be20	bl	__ZNK7CDArrow11GetMidPointEv
000000000029be24	ldr	d0, [sp, #0x30]
000000000029be28	ldr	d1, [sp, #0x10]
000000000029be2c	fsub	d0, d0, d1
000000000029be30	ldr	d1, [x20, #0x10]
000000000029be34	fsub	d0, d0, d1
000000000029be38	ldr	q1, [sp, #0x20]
000000000029be3c	ldr	q2, [sp]
000000000029be40	fsub.2d	v1, v1, v2
000000000029be44	ldr	q2, [x20]
000000000029be48	fsub.2d	v1, v1, v2
000000000029be4c	str	q1, [x19]
000000000029be50	str	d0, [x19, #0x10]
000000000029be54	b	0x29bd9c
```

### `CDArrow::GetBlockTailBarb(bool) const`

- **符号原名**：`__ZNK7CDArrow16GetBlockTailBarbEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
00000000002a0500	sub	sp, sp, #0xb0
00000000002a0504	stp	d15, d14, [sp, #0x40]
00000000002a0508	stp	d13, d12, [sp, #0x50]
00000000002a050c	stp	d11, d10, [sp, #0x60]
00000000002a0510	stp	d9, d8, [sp, #0x70]
00000000002a0514	stp	x22, x21, [sp, #0x80]
00000000002a0518	stp	x20, x19, [sp, #0x90]
00000000002a051c	stp	x29, x30, [sp, #0xa0]
00000000002a0520	add	x29, sp, #0xa0
00000000002a0524	mov	x20, x1
00000000002a0528	mov	x21, x0
00000000002a052c	mov	x19, x8
00000000002a0530	add	x8, sp, #0x28
00000000002a0534	bl	__ZNK7CDArrow12GetTailPointEv
00000000002a0538	add	x8, sp, #0x10
00000000002a053c	mov	x0, x21
00000000002a0540	bl	__ZNK7CDArrow11GetTailBaseEv
00000000002a0544	ldp	d0, d1, [sp, #0x10]
00000000002a0548	ldp	d2, d3, [sp, #0x28]
00000000002a054c	fsub	d4, d0, d2
00000000002a0550	fsub	d0, d1, d3
00000000002a0554	ldr	d1, [sp, #0x20]
00000000002a0558	ldr	d5, [sp, #0x38]
00000000002a055c	fsub	d1, d1, d5
00000000002a0560	ldp	d6, d7, [x21, #0x168]
00000000002a0564	fdiv	d6, d6, d7
00000000002a0568	fabs	d6, d6
00000000002a056c	fmul	d7, d4, d6
00000000002a0570	fmul	d16, d0, d6
00000000002a0574	fmul	d1, d1, d6
00000000002a0578	fadd	d8, d2, d7
00000000002a057c	fadd	d9, d3, d16
00000000002a0580	fadd	d10, d5, d1
00000000002a0584	fneg	d1, d4
00000000002a0588	ldr	d2, [x21, #0x180]
00000000002a058c	movi	d11, #0000000000000000
00000000002a0590	fcmp	d2, #0.0
00000000002a0594	b.le	0x2a0654
00000000002a0598	ldr	d2, [x21, #0x160]
00000000002a059c	fcmp	d2, #0.0
00000000002a05a0	movi	d12, #0000000000000000
00000000002a05a4	movi	d13, #0000000000000000
00000000002a05a8	movi	d2, #0000000000000000
00000000002a05ac	b.eq	0x2a06fc
00000000002a05b0	add	x8, sp, #0x10
00000000002a05b4	mov	x0, x21
00000000002a05b8	bl	__ZNK7CDArrow11GetTailBaseEv
00000000002a05bc	ldp	d8, d9, [sp, #0x10]
00000000002a05c0	ldr	d10, [sp, #0x20]
00000000002a05c4	ldr	d11, [x21, #0x160]
00000000002a05c8	add	x8, sp, #0x10
00000000002a05cc	mov	x0, x21
00000000002a05d0	bl	__ZNK7CDArrow11GetTailBaseEv
00000000002a05d4	ldp	d0, d2, [sp, #0x10]
00000000002a05d8	ldp	d1, d3, [x21, #0x1b8]
00000000002a05dc	fsub	d1, d0, d1
00000000002a05e0	fsub	d0, d2, d3
00000000002a05e4	ldr	d2, [sp, #0x20]
00000000002a05e8	ldr	d3, [x21, #0x1c8]
00000000002a05ec	fsub	d2, d2, d3
00000000002a05f0	fmul	d3, d0, d0
00000000002a05f4	fmadd	d3, d1, d1, d3
00000000002a05f8	fmadd	d3, d2, d2, d3
00000000002a05fc	fsqrt	d3, d3
00000000002a0600	adrp	x8, 744 ; 0x588000
00000000002a0604	ldr	d14, [x8, #0x3a0]
00000000002a0608	fcmp	d3, d14
00000000002a060c	b.le	0x2a061c
00000000002a0610	fdiv	d1, d1, d3
00000000002a0614	fdiv	d0, d0, d3
00000000002a0618	fdiv	d2, d2, d3
00000000002a061c	fcmp	d11, #0.0
00000000002a0620	fmov	d3, #1.00000000
00000000002a0624	fmov	d4, #-1.00000000
00000000002a0628	fcsel	d3, d4, d3, gt
00000000002a062c	fmul	d13, d3, d1
00000000002a0630	fmul	d12, d3, d0
00000000002a0634	fmul	d11, d3, d2
00000000002a0638	ldr	d0, [x21, #0x180]
00000000002a063c	str	d0, [sp]
00000000002a0640	ldrb	w8, [x21, #0x190]
00000000002a0644	cbz	w8, 0x2a0664
00000000002a0648	mov	x0, x21
00000000002a064c	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000002a0650	b	0x2a066c
00000000002a0654	movi	d12, #0000000000000000
00000000002a0658	movi	d13, #0000000000000000
00000000002a065c	movi	d2, #0000000000000000
00000000002a0660	b	0x2a06fc
00000000002a0664	mov	x0, x21
00000000002a0668	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a066c	fmul	d1, d12, d12
00000000002a0670	fmadd	d1, d13, d13, d1
00000000002a0674	fmadd	d1, d11, d11, d1
00000000002a0678	fsqrt	d15, d1
00000000002a067c	fcmp	d15, d14
00000000002a0680	str	d14, [sp, #0x8]
00000000002a0684	b.le	0x2a06b8
00000000002a0688	fmov	d1, #0.50000000
00000000002a068c	ldr	d2, [sp]
00000000002a0690	fmul	d1, d2, d1
00000000002a0694	fmul	d0, d1, d0
00000000002a0698	fdiv	d0, d0, d15
00000000002a069c	fmul	d13, d13, d0
00000000002a06a0	fmul	d12, d12, d0
00000000002a06a4	fmul	d11, d11, d0
00000000002a06a8	fmul	d0, d12, d12
00000000002a06ac	fmadd	d0, d13, d13, d0
00000000002a06b0	fmadd	d0, d11, d11, d0
00000000002a06b4	fsqrt	d15, d0
00000000002a06b8	ldr	d14, [x21, #0x168]
00000000002a06bc	mov	x0, x21
00000000002a06c0	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a06c4	ldr	d1, [sp, #0x8]
00000000002a06c8	fcmp	d15, d1
00000000002a06cc	b.le	0x2a06f0
00000000002a06d0	fmov	d1, #0.50000000
00000000002a06d4	fmul	d1, d14, d1
00000000002a06d8	fmul	d0, d1, d0
00000000002a06dc	fdiv	d2, d0, d15
00000000002a06e0	fmul	d0, d13, d2
00000000002a06e4	fmul	d1, d12, d2
00000000002a06e8	fmul	d2, d11, d2
00000000002a06ec	b	0x2a06fc
00000000002a06f0	fmov	d0, d13
00000000002a06f4	fmov	d1, d12
00000000002a06f8	fmov	d2, d11
00000000002a06fc	fadd	d3, d13, d8
00000000002a0700	fadd	d4, d12, d9
00000000002a0704	fadd	d5, d11, d10
00000000002a0708	fadd	d3, d0, d3
00000000002a070c	fadd	d4, d1, d4
00000000002a0710	fadd	d5, d2, d5
00000000002a0714	fsub	d6, d8, d13
00000000002a0718	fsub	d7, d9, d12
00000000002a071c	fsub	d16, d10, d11
00000000002a0720	fsub	d0, d6, d0
00000000002a0724	fsub	d1, d7, d1
00000000002a0728	fsub	d2, d16, d2
00000000002a072c	cmp	w20, #0x0
00000000002a0730	fcsel	d0, d3, d0, eq
00000000002a0734	fcsel	d1, d4, d1, eq
00000000002a0738	fcsel	d2, d5, d2, eq
00000000002a073c	stp	d0, d1, [x19]
00000000002a0740	str	d2, [x19, #0x10]
00000000002a0744	ldp	x29, x30, [sp, #0xa0]
00000000002a0748	ldp	x20, x19, [sp, #0x90]
00000000002a074c	ldp	x22, x21, [sp, #0x80]
00000000002a0750	ldp	d9, d8, [sp, #0x70]
00000000002a0754	ldp	d11, d10, [sp, #0x60]
00000000002a0758	ldp	d13, d12, [sp, #0x50]
00000000002a075c	ldp	d15, d14, [sp, #0x40]
00000000002a0760	add	sp, sp, #0xb0
00000000002a0764	ret
```

### `CDArrow::GetBlockHeadBarb(bool) const`

- **符号原名**：`__ZNK7CDArrow16GetBlockHeadBarbEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：151 行

```asm
00000000002a02a4	sub	sp, sp, #0xa0
00000000002a02a8	stp	d15, d14, [sp, #0x30]
00000000002a02ac	stp	d13, d12, [sp, #0x40]
00000000002a02b0	stp	d11, d10, [sp, #0x50]
00000000002a02b4	stp	d9, d8, [sp, #0x60]
00000000002a02b8	stp	x22, x21, [sp, #0x70]
00000000002a02bc	stp	x20, x19, [sp, #0x80]
00000000002a02c0	stp	x29, x30, [sp, #0x90]
00000000002a02c4	add	x29, sp, #0x90
00000000002a02c8	mov	x20, x1
00000000002a02cc	mov	x21, x0
00000000002a02d0	mov	x19, x8
00000000002a02d4	ldp	d8, d9, [x0, #0x1a0]
00000000002a02d8	ldr	d10, [x0, #0x1b0]
00000000002a02dc	add	x8, sp, #0x18
00000000002a02e0	bl	__ZNK7CDArrow11GetHeadBaseEv
00000000002a02e4	ldp	d0, d1, [sp, #0x18]
00000000002a02e8	fsub	d2, d0, d8
00000000002a02ec	fsub	d0, d1, d9
00000000002a02f0	ldr	d1, [sp, #0x28]
00000000002a02f4	fsub	d1, d1, d10
00000000002a02f8	ldp	d3, d4, [x21, #0x168]
00000000002a02fc	fdiv	d3, d3, d4
00000000002a0300	fabs	d3, d3
00000000002a0304	fmul	d4, d2, d3
00000000002a0308	fmul	d5, d0, d3
00000000002a030c	fmul	d1, d1, d3
00000000002a0310	fadd	d8, d8, d4
00000000002a0314	fadd	d9, d9, d5
00000000002a0318	fadd	d10, d10, d1
00000000002a031c	fneg	d1, d2
00000000002a0320	ldr	d2, [x21, #0x180]
00000000002a0324	movi	d11, #0000000000000000
00000000002a0328	fcmp	d2, #0.0
00000000002a032c	b.le	0x2a03ec
00000000002a0330	ldr	d2, [x21, #0x160]
00000000002a0334	fcmp	d2, #0.0
00000000002a0338	movi	d12, #0000000000000000
00000000002a033c	movi	d13, #0000000000000000
00000000002a0340	movi	d2, #0000000000000000
00000000002a0344	b.eq	0x2a0494
00000000002a0348	add	x8, sp, #0x18
00000000002a034c	mov	x0, x21
00000000002a0350	bl	__ZNK7CDArrow11GetHeadBaseEv
00000000002a0354	ldp	d8, d9, [sp, #0x18]
00000000002a0358	ldr	d10, [sp, #0x28]
00000000002a035c	ldr	d11, [x21, #0x160]
00000000002a0360	add	x8, sp, #0x18
00000000002a0364	mov	x0, x21
00000000002a0368	bl	__ZNK7CDArrow11GetHeadBaseEv
00000000002a036c	ldp	d0, d2, [sp, #0x18]
00000000002a0370	ldp	d1, d3, [x21, #0x1b8]
00000000002a0374	fsub	d1, d0, d1
00000000002a0378	fsub	d0, d2, d3
00000000002a037c	ldr	d2, [sp, #0x28]
00000000002a0380	ldr	d3, [x21, #0x1c8]
00000000002a0384	fsub	d2, d2, d3
00000000002a0388	fmul	d3, d0, d0
00000000002a038c	fmadd	d3, d1, d1, d3
00000000002a0390	fmadd	d3, d2, d2, d3
00000000002a0394	fsqrt	d3, d3
00000000002a0398	adrp	x8, 744 ; 0x588000
00000000002a039c	ldr	d14, [x8, #0x3a0]
00000000002a03a0	fcmp	d3, d14
00000000002a03a4	b.le	0x2a03b4
00000000002a03a8	fdiv	d1, d1, d3
00000000002a03ac	fdiv	d0, d0, d3
00000000002a03b0	fdiv	d2, d2, d3
00000000002a03b4	fcmp	d11, #0.0
00000000002a03b8	fmov	d3, #-1.00000000
00000000002a03bc	fmov	d4, #1.00000000
00000000002a03c0	fcsel	d3, d4, d3, gt
00000000002a03c4	fmul	d13, d3, d1
00000000002a03c8	fmul	d12, d3, d0
00000000002a03cc	fmul	d11, d3, d2
00000000002a03d0	ldr	d0, [x21, #0x180]
00000000002a03d4	str	d0, [sp, #0x8]
00000000002a03d8	ldrb	w8, [x21, #0x190]
00000000002a03dc	cbz	w8, 0x2a03fc
00000000002a03e0	mov	x0, x21
00000000002a03e4	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000002a03e8	b	0x2a0404
00000000002a03ec	movi	d12, #0000000000000000
00000000002a03f0	movi	d13, #0000000000000000
00000000002a03f4	movi	d2, #0000000000000000
00000000002a03f8	b	0x2a0494
00000000002a03fc	mov	x0, x21
00000000002a0400	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a0404	fmul	d1, d12, d12
00000000002a0408	fmadd	d1, d13, d13, d1
00000000002a040c	fmadd	d1, d11, d11, d1
00000000002a0410	fsqrt	d15, d1
00000000002a0414	fcmp	d15, d14
00000000002a0418	str	d14, [sp, #0x10]
00000000002a041c	b.le	0x2a0450
00000000002a0420	fmov	d1, #0.50000000
00000000002a0424	ldr	d2, [sp, #0x8]
00000000002a0428	fmul	d1, d2, d1
00000000002a042c	fmul	d0, d1, d0
00000000002a0430	fdiv	d0, d0, d15
00000000002a0434	fmul	d13, d13, d0
00000000002a0438	fmul	d12, d12, d0
00000000002a043c	fmul	d11, d11, d0
00000000002a0440	fmul	d0, d12, d12
00000000002a0444	fmadd	d0, d13, d13, d0
00000000002a0448	fmadd	d0, d11, d11, d0
00000000002a044c	fsqrt	d15, d0
00000000002a0450	ldr	d14, [x21, #0x168]
00000000002a0454	mov	x0, x21
00000000002a0458	bl	__ZNK8CDObject14GetPropLineWidEv
00000000002a045c	ldr	d1, [sp, #0x10]
00000000002a0460	fcmp	d15, d1
00000000002a0464	b.le	0x2a0488
00000000002a0468	fmov	d1, #0.50000000
00000000002a046c	fmul	d1, d14, d1
00000000002a0470	fmul	d0, d1, d0
00000000002a0474	fdiv	d2, d0, d15
00000000002a0478	fmul	d0, d13, d2
00000000002a047c	fmul	d1, d12, d2
00000000002a0480	fmul	d2, d11, d2
00000000002a0484	b	0x2a0494
00000000002a0488	fmov	d0, d13
00000000002a048c	fmov	d1, d12
00000000002a0490	fmov	d2, d11
00000000002a0494	fadd	d3, d0, d8
00000000002a0498	fadd	d4, d1, d9
00000000002a049c	fadd	d5, d2, d10
00000000002a04a0	fadd	d3, d13, d3
00000000002a04a4	fadd	d4, d12, d4
00000000002a04a8	fadd	d5, d11, d5
00000000002a04ac	fsub	d0, d8, d0
00000000002a04b0	fsub	d1, d9, d1
00000000002a04b4	fsub	d2, d10, d2
00000000002a04b8	fsub	d0, d0, d13
00000000002a04bc	fsub	d1, d1, d12
00000000002a04c0	fsub	d2, d2, d11
00000000002a04c4	cmp	w20, #0x0
00000000002a04c8	fcsel	d0, d3, d0, eq
00000000002a04cc	fcsel	d1, d4, d1, eq
00000000002a04d0	fcsel	d2, d5, d2, eq
00000000002a04d4	stp	d0, d1, [x19]
00000000002a04d8	str	d2, [x19, #0x10]
00000000002a04dc	ldp	x29, x30, [sp, #0x90]
00000000002a04e0	ldp	x20, x19, [sp, #0x80]
00000000002a04e4	ldp	x22, x21, [sp, #0x70]
00000000002a04e8	ldp	d9, d8, [sp, #0x60]
00000000002a04ec	ldp	d11, d10, [sp, #0x50]
00000000002a04f0	ldp	d13, d12, [sp, #0x40]
00000000002a04f4	ldp	d15, d14, [sp, #0x30]
00000000002a04f8	add	sp, sp, #0xa0
00000000002a04fc	ret
```

### `CDArrow::DrawChildHighlightObjects(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK7CDArrow25DrawChildHighlightObjectsERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：114 行

```asm
00000000002a0aac	sub	sp, sp, #0x80
00000000002a0ab0	stp	x26, x25, [sp, #0x30]
00000000002a0ab4	stp	x24, x23, [sp, #0x40]
00000000002a0ab8	stp	x22, x21, [sp, #0x50]
00000000002a0abc	stp	x20, x19, [sp, #0x60]
00000000002a0ac0	stp	x29, x30, [sp, #0x70]
00000000002a0ac4	add	x29, sp, #0x70
00000000002a0ac8	mov	x19, x1
00000000002a0acc	mov	x20, x0
00000000002a0ad0	bl	__Z14GetCurrentToolv
00000000002a0ad4	cmp	w0, #0x27
00000000002a0ad8	b.ne	0x2a0b18
00000000002a0adc	ldr	w8, [x20, #0x220]
00000000002a0ae0	cmn	w8, #0x1
00000000002a0ae4	b.ne	0x2a0af4
00000000002a0ae8	ldr	w8, [x20, #0x224]
00000000002a0aec	cmn	w8, #0x1
00000000002a0af0	b.eq	0x2a0b18
00000000002a0af4	mov	x0, x20
00000000002a0af8	mov	x1, x19
00000000002a0afc	ldp	x29, x30, [sp, #0x70]
00000000002a0b00	ldp	x20, x19, [sp, #0x60]
00000000002a0b04	ldp	x22, x21, [sp, #0x50]
00000000002a0b08	ldp	x24, x23, [sp, #0x40]
00000000002a0b0c	ldp	x26, x25, [sp, #0x30]
00000000002a0b10	add	sp, sp, #0x80
00000000002a0b14	b	__ZNK7CDArrow22HighlightLinkedObjectsERK21ObjectHighlighterBase
00000000002a0b18	adrp	x0, 904 ; 0x628000
00000000002a0b1c	add	x0, x0, #0x579 ; literal pool for: "showRxnInterpretation"
00000000002a0b20	bl	__Z11GetPrefBoolPKc
00000000002a0b24	cbz	w0, 0x2a0c30
00000000002a0b28	ldr	x8, [x20, #0x70]
00000000002a0b2c	add	x0, x8, #0x518
00000000002a0b30	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000002a0b34	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
00000000002a0b38	stp	xzr, xzr, [sp, #0x20]
00000000002a0b3c	str	xzr, [sp, #0x18]
00000000002a0b40	ldp	x1, x2, [x0]
00000000002a0b44	sub	x8, x2, x1
00000000002a0b48	asr	x8, x8, #5
00000000002a0b4c	mov	x9, #0x6db7
00000000002a0b50	movk	x9, #0xb6db, lsl #16
00000000002a0b54	movk	x9, #0xdb6d, lsl #32
00000000002a0b58	movk	x9, #0x6db6, lsl #48
00000000002a0b5c	mul	x3, x8, x9
00000000002a0b60	add	x26, sp, #0x18
00000000002a0b64	add	x0, sp, #0x18
00000000002a0b68	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000002a0b6c	ldp	x21, x8, [sp, #0x18]
00000000002a0b70	cmp	x21, x8
00000000002a0b74	b.eq	0x2a0c24
00000000002a0b78	adrp	x22, 756 ; 0x594000
00000000002a0b7c	add	x22, x22, #0xaae
00000000002a0b80	adrp	x23, 756 ; 0x594000
00000000002a0b84	add	x23, x23, #0xab4
00000000002a0b88	adrp	x24, 756 ; 0x594000
00000000002a0b8c	add	x24, x24, #0xaba
00000000002a0b90	adrp	x25, 756 ; 0x594000
00000000002a0b94	add	x25, x25, #0xac0
00000000002a0b98	ldr	x9, [x21, #0xd8]
00000000002a0b9c	cmp	x9, x20
00000000002a0ba0	b.ne	0x2a0c18
00000000002a0ba4	add	x0, sp, #0x8
00000000002a0ba8	mov	x1, x22
00000000002a0bac	bl	__ZN7CDColorC1ERK8RGBColor
00000000002a0bb0	add	x2, sp, #0x8
00000000002a0bb4	mov	x0, x19
00000000002a0bb8	mov	x1, x21
00000000002a0bbc	bl	__ZN12_GLOBAL__N_117HighlightReactionERK21ObjectHighlighterBaseRKNSt3__16vectorIP8CDObjectNS3_9allocatorIS6_EEEERK7CDColor
00000000002a0bc0	add	x0, sp, #0x8
00000000002a0bc4	mov	x1, x23
00000000002a0bc8	bl	__ZN7CDColorC1ERK8RGBColor
00000000002a0bcc	add	x1, x21, #0x18
00000000002a0bd0	add	x2, sp, #0x8
00000000002a0bd4	mov	x0, x19
00000000002a0bd8	bl	__ZN12_GLOBAL__N_117HighlightReactionERK21ObjectHighlighterBaseRKNSt3__16vectorIP8CDObjectNS3_9allocatorIS6_EEEERK7CDColor
00000000002a0bdc	add	x0, sp, #0x8
00000000002a0be0	mov	x1, x24
00000000002a0be4	bl	__ZN7CDColorC1ERK8RGBColor
00000000002a0be8	add	x1, x21, #0x30
00000000002a0bec	add	x2, sp, #0x8
00000000002a0bf0	mov	x0, x19
00000000002a0bf4	bl	__ZN12_GLOBAL__N_117HighlightReactionERK21ObjectHighlighterBaseRKNSt3__16vectorIP8CDObjectNS3_9allocatorIS6_EEEERK7CDColor
00000000002a0bf8	add	x0, sp, #0x8
00000000002a0bfc	mov	x1, x25
00000000002a0c00	bl	__ZN7CDColorC1ERK8RGBColor
00000000002a0c04	add	x1, x21, #0x48
00000000002a0c08	add	x2, sp, #0x8
00000000002a0c0c	mov	x0, x19
00000000002a0c10	bl	__ZN12_GLOBAL__N_117HighlightReactionERK21ObjectHighlighterBaseRKNSt3__16vectorIP8CDObjectNS3_9allocatorIS6_EEEERK7CDColor
00000000002a0c14	ldr	x8, [sp, #0x20]
00000000002a0c18	add	x21, x21, #0xe0
00000000002a0c1c	cmp	x21, x8
00000000002a0c20	b.ne	0x2a0b98
00000000002a0c24	str	x26, [sp, #0x8]
00000000002a0c28	add	x0, sp, #0x8
00000000002a0c2c	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002a0c30	ldp	x29, x30, [sp, #0x70]
00000000002a0c34	ldp	x20, x19, [sp, #0x60]
00000000002a0c38	ldp	x22, x21, [sp, #0x50]
00000000002a0c3c	ldp	x24, x23, [sp, #0x40]
00000000002a0c40	ldp	x26, x25, [sp, #0x30]
00000000002a0c44	add	sp, sp, #0x80
00000000002a0c48	ret
00000000002a0c4c	b	0x2a0c58
00000000002a0c50	b	0x2a0c58
00000000002a0c54	b	0x2a0c58
00000000002a0c58	mov	x19, x0
00000000002a0c5c	add	x8, sp, #0x18
00000000002a0c60	str	x8, [sp, #0x8]
00000000002a0c64	add	x0, sp, #0x8
00000000002a0c68	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002a0c6c	mov	x0, x19
00000000002a0c70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::GetEquilibriumAdjustmentPoints(cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&) const`

- **符号原名**：`__ZNK7CDArrow30GetEquilibriumAdjustmentPointsERN2cs15PointTemplate3DIdEES3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
000000000029989c	sub	sp, sp, #0x50
00000000002998a0	stp	x22, x21, [sp, #0x20]
00000000002998a4	stp	x20, x19, [sp, #0x30]
00000000002998a8	stp	x29, x30, [sp, #0x40]
00000000002998ac	add	x29, sp, #0x40
00000000002998b0	ldr	d0, [x0, #0x180]
00000000002998b4	fcmp	d0, #0.0
00000000002998b8	b.eq	0x2999c4
00000000002998bc	mov	x20, x0
00000000002998c0	ldr	d0, [x0, #0x168]
00000000002998c4	fcmp	d0, #0.0
00000000002998c8	b.eq	0x2999c4
00000000002998cc	ldr	w8, [x20, #0x150]
00000000002998d0	sub	w9, w8, #0x3
00000000002998d4	cmp	w9, #0x1
00000000002998d8	b.hi	0x2999c4
00000000002998dc	ldr	w9, [x20, #0x154]
00000000002998e0	sub	w9, w9, #0x3
00000000002998e4	cmp	w9, #0x1
00000000002998e8	b.hi	0x2999c4
00000000002998ec	ldr	d1, [x20, #0x188]
00000000002998f0	fcmp	d1, #0.0
00000000002998f4	b.eq	0x2999c4
00000000002998f8	mov	x19, x1
00000000002998fc	fmov	d2, #1.00000000
0000000000299900	fcmp	d1, d2
0000000000299904	b.ne	0x2999dc
0000000000299908	mov	x21, x2
000000000029990c	cmp	w8, #0x4
0000000000299910	b.ne	0x299958
0000000000299914	mov	x8, sp
0000000000299918	mov	x0, x20
000000000029991c	mov	w1, #0x9
0000000000299920	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
0000000000299924	ldr	q0, [sp]
0000000000299928	str	q0, [x19]
000000000029992c	ldr	d0, [sp, #0x10]
0000000000299930	str	d0, [x19, #0x10]
0000000000299934	mov	x8, sp
0000000000299938	mov	x0, x20
000000000029993c	mov	w1, #0xb
0000000000299940	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
0000000000299944	ldr	q0, [sp]
0000000000299948	str	q0, [x21]
000000000029994c	ldr	d0, [sp, #0x10]
0000000000299950	str	d0, [x21, #0x10]
0000000000299954	ldr	d0, [x20, #0x168]
0000000000299958	fcmp	d0, #0.0
000000000029995c	b.eq	0x2999bc
0000000000299960	ldr	w8, [x20, #0x150]
0000000000299964	mov	w0, #0x2
0000000000299968	cmp	w8, #0x1
000000000029996c	b.eq	0x2999c8
0000000000299970	and	w8, w8, #0xfffffffe
0000000000299974	cmp	w8, #0x2
0000000000299978	b.ne	0x2999c8
000000000029997c	mov	x8, sp
0000000000299980	mov	x0, x20
0000000000299984	mov	w1, #0xa
0000000000299988	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
000000000029998c	ldr	q0, [sp]
0000000000299990	str	q0, [x19]
0000000000299994	ldr	d0, [sp, #0x10]
0000000000299998	str	d0, [x19, #0x10]
000000000029999c	mov	x8, sp
00000000002999a0	mov	x0, x20
00000000002999a4	mov	w1, #0xc
00000000002999a8	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
00000000002999ac	ldr	q0, [sp]
00000000002999b0	str	q0, [x21]
00000000002999b4	ldr	d0, [sp, #0x10]
00000000002999b8	str	d0, [x21, #0x10]
00000000002999bc	mov	w0, #0x2
00000000002999c0	b	0x2999c8
00000000002999c4	mov	w0, #0x0
00000000002999c8	ldp	x29, x30, [sp, #0x40]
00000000002999cc	ldp	x20, x19, [sp, #0x30]
00000000002999d0	ldp	x22, x21, [sp, #0x20]
00000000002999d4	add	sp, sp, #0x50
00000000002999d8	ret
00000000002999dc	b.pl	0x2999f8
00000000002999e0	cmp	w8, #0x4
00000000002999e4	b.ne	0x299a1c
00000000002999e8	mov	x8, sp
00000000002999ec	mov	x0, x20
00000000002999f0	mov	w1, #0x9
00000000002999f4	b	0x299a38
00000000002999f8	fmov	d0, #1.00000000
00000000002999fc	fcmp	d1, d0
0000000000299a00	b.le	0x299a4c
0000000000299a04	cmp	w8, #0x4
0000000000299a08	b.ne	0x299a2c
0000000000299a0c	mov	x8, sp
0000000000299a10	mov	x0, x20
0000000000299a14	mov	w1, #0xb
0000000000299a18	b	0x299a38
0000000000299a1c	mov	x8, sp
0000000000299a20	mov	x0, x20
0000000000299a24	mov	w1, #0xc
0000000000299a28	b	0x299a38
0000000000299a2c	mov	x8, sp
0000000000299a30	mov	x0, x20
0000000000299a34	mov	w1, #0xa
0000000000299a38	bl	__ZNK7CDArrow20GetSubObjectHitPointEi
0000000000299a3c	ldr	q0, [sp]
0000000000299a40	str	q0, [x19]
0000000000299a44	ldr	d0, [sp, #0x10]
0000000000299a48	str	d0, [x19, #0x10]
0000000000299a4c	mov	w0, #0x1
0000000000299a50	b	0x2999c8
```

### `CDArrow::DrawBlockArrow(CwPortBase&) const`

- **符号原名**：`__ZNK7CDArrow14DrawBlockArrowER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
000000000029edc0	sub	sp, sp, #0xa0
000000000029edc4	stp	x22, x21, [sp, #0x70]
000000000029edc8	stp	x20, x19, [sp, #0x80]
000000000029edcc	stp	x29, x30, [sp, #0x90]
000000000029edd0	add	x29, sp, #0x90
000000000029edd4	mov	x19, x1
000000000029edd8	mov	x20, x0
000000000029eddc	sub	x0, x29, #0x40
000000000029ede0	bl	__ZN15PenStateRestoreC1EP10CwPortBase
000000000029ede4	ldr	x8, [x19]
000000000029ede8	ldr	x8, [x8, #0x138]
000000000029edec	mov	x0, x19
000000000029edf0	mov	w1, #0x1
000000000029edf4	blr	x8
000000000029edf8	ldr	x8, [x20]
000000000029edfc	ldr	x9, [x8, #0x3c0]
000000000029ee00	mov	x8, sp
000000000029ee04	mov	x0, x20
000000000029ee08	blr	x9
000000000029ee0c	ldrb	w2, [x20, #0x3b]
000000000029ee10	mov	x1, sp
000000000029ee14	mov	x0, x19
000000000029ee18	bl	__ZN10CwPortBase14ChoosePenColorERK7CDColorb
000000000029ee1c	mov	x0, x20
000000000029ee20	bl	__ZNK7CDArrow21CalcBlockArrowSplinesEv
000000000029ee24	ldr	x0, [x20, #0x218]
000000000029ee28	cbz	x0, 0x29ef30
000000000029ee2c	add	x1, x20, #0x98
000000000029ee30	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
000000000029ee34	ldr	x0, [x20, #0x218]
000000000029ee38	ldrb	w1, [x20, #0x191]
000000000029ee3c	bl	__ZN8CDSpline9SetDashedEb
000000000029ee40	ldr	x0, [x20, #0x218]
000000000029ee44	ldrb	w1, [x20, #0x190]
000000000029ee48	bl	__ZN8CDSpline7SetBoldEb
000000000029ee4c	ldr	x0, [x20, #0x218]
000000000029ee50	mov	w1, #0x1
000000000029ee54	bl	__ZN8CDSpline9SetClosedEb
000000000029ee58	ldr	x0, [x20, #0x218]
000000000029ee5c	ldr	d0, [x20, #0x210]
000000000029ee60	mov	x8, #0x4059000000000000
000000000029ee64	fmov	d1, x8
000000000029ee68	fcmp	d0, d1
000000000029ee6c	cset	w1, ne
000000000029ee70	bl	__ZN8CDSpline8SetFadedEb
000000000029ee74	ldr	x0, [x20, #0x218]
000000000029ee78	ldrb	w1, [x20, #0x209]
000000000029ee7c	bl	__ZN8CDSpline9SetShadedEb
000000000029ee80	ldr	x0, [x20, #0x218]
000000000029ee84	ldrb	w1, [x20, #0x208]
000000000029ee88	bl	__ZN8CDSpline9SetFilledEb
000000000029ee8c	ldr	x0, [x20, #0x218]
000000000029ee90	ldr	w8, [x20, #0x20c]
000000000029ee94	str	w8, [sp]
000000000029ee98	mov	x1, sp
000000000029ee9c	bl	__ZN8CDSpline11SetFillTypeERK11CDXFillType
000000000029eea0	ldr	x21, [x20, #0x218]
000000000029eea4	mov	x0, x20
000000000029eea8	bl	__ZNK8CDObject14HasPerspectiveEv
000000000029eeac	mov	x1, x0
000000000029eeb0	ldr	x8, [x21]
000000000029eeb4	ldr	x8, [x8, #0x3b8]
000000000029eeb8	mov	x0, x21
000000000029eebc	blr	x8
000000000029eec0	ldr	x0, [x20, #0x218]
000000000029eec4	ldr	x8, [x0]
000000000029eec8	ldr	x9, [x8, #0x1d0]
000000000029eecc	add	x8, sp, #0x30
000000000029eed0	blr	x9
000000000029eed4	add	x21, x20, #0x1d0
000000000029eed8	mov	x8, sp
000000000029eedc	add	x1, sp, #0x30
000000000029eee0	mov	x0, x21
000000000029eee4	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000029eee8	ldp	q0, q1, [sp]
000000000029eeec	stp	q0, q1, [x21]
000000000029eef0	ldr	x0, [x20, #0x218]
000000000029eef4	str	xzr, [sp]
000000000029eef8	mov	w8, #0x1
000000000029eefc	strb	w8, [sp, #0x4]
000000000029ef00	mov	x8, #0x10000000000000
000000000029ef04	dup.2d	v0, x8
000000000029ef08	stur	q0, [sp, #0x8]
000000000029ef0c	mov	x8, #0x7fefffffffffffff
000000000029ef10	dup.2d	v0, x8
000000000029ef14	stur	q0, [sp, #0x18]
000000000029ef18	str	xzr, [sp, #0x28]
000000000029ef1c	ldr	x8, [x0]
000000000029ef20	ldr	x8, [x8, #0x238]
000000000029ef24	mov	x2, sp
000000000029ef28	mov	x1, x19
000000000029ef2c	blr	x8
000000000029ef30	sub	x0, x29, #0x40
000000000029ef34	bl	__ZN15PenStateRestoreD1Ev
000000000029ef38	ldp	x29, x30, [sp, #0x90]
000000000029ef3c	ldp	x20, x19, [sp, #0x80]
000000000029ef40	ldp	x22, x21, [sp, #0x70]
000000000029ef44	add	sp, sp, #0xa0
000000000029ef48	ret
000000000029ef4c	b	0x29ef5c
000000000029ef50	b	0x29ef5c
000000000029ef54	b	0x29ef5c
000000000029ef58	b	0x29ef5c
000000000029ef5c	mov	x19, x0
000000000029ef60	sub	x0, x29, #0x40
000000000029ef64	bl	__ZN15PenStateRestoreD1Ev
000000000029ef68	mov	x0, x19
000000000029ef6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::GetTailPoint() const`

- **符号原名**：`__ZNK7CDArrow12GetTailPointEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
0000000000295a10	sub	sp, sp, #0xc0
0000000000295a14	stp	d15, d14, [sp, #0x50]
0000000000295a18	stp	d13, d12, [sp, #0x60]
0000000000295a1c	stp	d11, d10, [sp, #0x70]
0000000000295a20	stp	d9, d8, [sp, #0x80]
0000000000295a24	stp	x22, x21, [sp, #0x90]
0000000000295a28	stp	x20, x19, [sp, #0xa0]
0000000000295a2c	stp	x29, x30, [sp, #0xb0]
0000000000295a30	add	x29, sp, #0xb0
0000000000295a34	add	x21, x0, #0x1b8
0000000000295a38	ldr	q0, [x21]
0000000000295a3c	str	q0, [x8]
0000000000295a40	ldr	d0, [x0, #0x1c8]
0000000000295a44	str	d0, [x8, #0x10]
0000000000295a48	ldr	d0, [x0, #0x160]
0000000000295a4c	fcmp	d0, #0.0
0000000000295a50	b.eq	0x295b84
0000000000295a54	mov	x20, x0
0000000000295a58	mov	x19, x8
0000000000295a5c	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000295a60	ldr	x0, [x20, #0x148]
0000000000295a64	add	x8, sp, #0x38
0000000000295a68	mov	x1, x21
0000000000295a6c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000295a70	ldp	d0, d1, [sp, #0x38]
0000000000295a74	movi	d8, #0000000000000000
0000000000295a78	fsub	d9, d8, d0
0000000000295a7c	fsub	d10, d8, d1
0000000000295a80	ldr	d0, [x20, #0x160]
0000000000295a84	adrp	x8, 758 ; 0x58b000
0000000000295a88	ldr	d1, [x8, #0x5e0]
0000000000295a8c	fmul	d0, d0, d1
0000000000295a90	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000295a94	fneg	d2, d0
0000000000295a98	fmul	d3, d0, d8
0000000000295a9c	fsub	d11, d1, d3
0000000000295aa0	fmadd	d12, d1, d8, d0
0000000000295aa4	fnmsub	d8, d1, d8, d0
0000000000295aa8	fadd	d13, d1, d3
0000000000295aac	fmul	d2, d10, d2
0000000000295ab0	fmadd	d14, d1, d9, d2
0000000000295ab4	fmul	d0, d9, d0
0000000000295ab8	fmadd	d9, d1, d10, d0
0000000000295abc	mov	x0, x20
0000000000295ac0	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000295ac4	ldr	x0, [x20, #0x148]
0000000000295ac8	add	x8, sp, #0x38
0000000000295acc	mov	x1, x21
0000000000295ad0	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000295ad4	ldp	d0, d1, [sp, #0x38]
0000000000295ad8	fadd	d10, d14, d0
0000000000295adc	fadd	d9, d9, d1
0000000000295ae0	mov	x0, x20
0000000000295ae4	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000295ae8	ldr	x21, [x20, #0x140]
0000000000295aec	mov	x0, x20
0000000000295af0	bl	__ZNK14CDPlanarObject17CalculateMatrixesEv
0000000000295af4	ldr	x0, [x20, #0x148]
0000000000295af8	add	x1, x20, #0x1a0
0000000000295afc	add	x8, sp, #0x8
0000000000295b00	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000295b04	ldp	d0, d1, [sp, #0x8]
0000000000295b08	fmul	d2, d8, d1
0000000000295b0c	fmadd	d2, d11, d0, d2
0000000000295b10	fadd	d2, d10, d2
0000000000295b14	fmul	d1, d13, d1
0000000000295b18	fmadd	d0, d12, d0, d1
0000000000295b1c	fadd	d0, d9, d0
0000000000295b20	stp	d2, d0, [sp, #0x20]
0000000000295b24	ldr	d0, [sp, #0x18]
0000000000295b28	str	d0, [sp, #0x30]
0000000000295b2c	add	x8, sp, #0x38
0000000000295b30	add	x1, sp, #0x20
0000000000295b34	mov	x0, x21
0000000000295b38	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
0000000000295b3c	ldp	d2, d3, [sp, #0x38]
0000000000295b40	stp	d2, d3, [x19]
0000000000295b44	ldr	d4, [sp, #0x48]
0000000000295b48	str	d4, [x19, #0x10]
0000000000295b4c	ldp	d0, d1, [x20, #0x1b8]
0000000000295b50	fsub	d2, d0, d2
0000000000295b54	fsub	d3, d1, d3
0000000000295b58	fmul	d3, d3, d3
0000000000295b5c	fmadd	d3, d2, d2, d3
0000000000295b60	ldr	d2, [x20, #0x1c8]
0000000000295b64	fsub	d4, d2, d4
0000000000295b68	fmadd	d3, d4, d4, d3
0000000000295b6c	adrp	x8, 755 ; 0x588000
0000000000295b70	ldr	d4, [x8, #0x3a0]
0000000000295b74	fcmp	d3, d4
0000000000295b78	b.pl	0x295b84
0000000000295b7c	stp	d0, d1, [x19]
0000000000295b80	str	d2, [x19, #0x10]
0000000000295b84	ldp	x29, x30, [sp, #0xb0]
0000000000295b88	ldp	x20, x19, [sp, #0xa0]
0000000000295b8c	ldp	x22, x21, [sp, #0x90]
0000000000295b90	ldp	d9, d8, [sp, #0x80]
0000000000295b94	ldp	d11, d10, [sp, #0x70]
0000000000295b98	ldp	d13, d12, [sp, #0x60]
0000000000295b9c	ldp	d15, d14, [sp, #0x50]
0000000000295ba0	add	sp, sp, #0xc0
0000000000295ba4	ret
```

### `CDArrow::SetStartAndTail(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN7CDArrow15SetStartAndTailERKN2cs15PointTemplate3DIdEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
000000000029bf88	sub	sp, sp, #0x90
000000000029bf8c	stp	d15, d14, [sp, #0x30]
000000000029bf90	stp	d13, d12, [sp, #0x40]
000000000029bf94	stp	d11, d10, [sp, #0x50]
000000000029bf98	stp	d9, d8, [sp, #0x60]
000000000029bf9c	stp	x20, x19, [sp, #0x70]
000000000029bfa0	stp	x29, x30, [sp, #0x80]
000000000029bfa4	add	x29, sp, #0x80
000000000029bfa8	mov	x19, x1
000000000029bfac	mov	x20, x0
000000000029bfb0	ldr	d0, [x0, #0x160]
000000000029bfb4	fcmp	d0, #0.0
000000000029bfb8	b.eq	0x29c00c
000000000029bfbc	ldp	d8, d9, [x19]
000000000029bfc0	ldp	d11, d10, [x2]
000000000029bfc4	fsub	d1, d8, d11
000000000029bfc8	fsub	d2, d9, d10
000000000029bfcc	fneg	d12, d1
000000000029bfd0	fmul	d3, d1, d1
000000000029bfd4	fmadd	d3, d2, d2, d3
000000000029bfd8	movi	d13, #0000000000000000
000000000029bfdc	fadd	d3, d3, d13
000000000029bfe0	fsqrt	d3, d3
000000000029bfe4	adrp	x8, 749 ; 0x588000
000000000029bfe8	ldr	d4, [x8, #0x3a0]
000000000029bfec	fcmp	d3, d4
000000000029bff0	b.le	0x29c034
000000000029bff4	fdiv	d4, d2, d3
000000000029bff8	str	d4, [sp, #0x10]
000000000029bffc	fdiv	d12, d12, d3
000000000029c000	movi	d4, #0000000000000000
000000000029c004	fdiv	d13, d4, d3
000000000029c008	b	0x29c038
000000000029c00c	mov	x0, x20
000000000029c010	mov	x1, x19
000000000029c014	ldp	x29, x30, [sp, #0x80]
000000000029c018	ldp	x20, x19, [sp, #0x70]
000000000029c01c	ldp	d9, d8, [sp, #0x60]
000000000029c020	ldp	d11, d10, [sp, #0x50]
000000000029c024	ldp	d13, d12, [sp, #0x40]
000000000029c028	ldp	d15, d14, [sp, #0x30]
000000000029c02c	add	sp, sp, #0x90
000000000029c030	b	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000029c034	str	d2, [sp, #0x10]
000000000029c038	ldr	d4, [x19, #0x10]
000000000029c03c	ldr	d3, [x2, #0x10]
000000000029c040	stp	d3, d4, [sp]
000000000029c044	fcmp	d8, d11
000000000029c048	b.ne	0x29c054
000000000029c04c	fabs	d1, d2
000000000029c050	b	0x29c078
000000000029c054	fcmp	d9, d10
000000000029c058	b.ne	0x29c064
000000000029c05c	fabs	d1, d1
000000000029c060	b	0x29c078
000000000029c064	fsub	d1, d11, d8
000000000029c068	fsub	d2, d10, d9
000000000029c06c	fmul	d2, d2, d2
000000000029c070	fmadd	d1, d1, d1, d2
000000000029c074	fsqrt	d1, d1
000000000029c078	fmov	d15, #0.50000000
000000000029c07c	fmul	d14, d1, d15
000000000029c080	adrp	x8, 750 ; 0x58a000
000000000029c084	ldr	d1, [x8, #0xa90]
000000000029c088	adrp	x8, 759 ; 0x593000
000000000029c08c	ldr	d2, [x8, #0x128]
000000000029c090	fmadd	d0, d0, d2, d1
000000000029c094	fmul	d0, d0, d15
000000000029c098	bl	0x57631c ; symbol stub for: _tan
000000000029c09c	fmul	d0, d14, d0
000000000029c0a0	ldp	d5, d1, [sp, #0x8]
000000000029c0a4	fmul	d1, d1, d0
000000000029c0a8	fmul	d2, d12, d0
000000000029c0ac	fmul	d0, d13, d0
000000000029c0b0	fadd	d3, d8, d11
000000000029c0b4	fadd	d4, d9, d10
000000000029c0b8	ldr	d6, [sp]
000000000029c0bc	fadd	d5, d5, d6
000000000029c0c0	fmul	d3, d3, d15
000000000029c0c4	fmul	d4, d4, d15
000000000029c0c8	fmul	d5, d5, d15
000000000029c0cc	fadd	d1, d3, d1
000000000029c0d0	fadd	d2, d4, d2
000000000029c0d4	fadd	d0, d5, d0
000000000029c0d8	stp	d1, d2, [sp, #0x18]
000000000029c0dc	str	d0, [sp, #0x28]
000000000029c0e0	add	x2, sp, #0x18
000000000029c0e4	mov	x0, x20
000000000029c0e8	mov	x1, x19
000000000029c0ec	bl	__ZN7CDArrow14SetStartAndEndERKN2cs15PointTemplate3DIdEES4_
000000000029c0f0	ldp	x29, x30, [sp, #0x80]
000000000029c0f4	ldp	x20, x19, [sp, #0x70]
000000000029c0f8	ldp	d9, d8, [sp, #0x60]
000000000029c0fc	ldp	d11, d10, [sp, #0x50]
000000000029c100	ldp	d13, d12, [sp, #0x40]
000000000029c104	ldp	d15, d14, [sp, #0x30]
000000000029c108	add	sp, sp, #0x90
000000000029c10c	ret
```

### `CDArrow::DrawCurvedEquilibriumArrows(CwPortBase&) const`

- **符号原名**：`__ZNK7CDArrow27DrawCurvedEquilibriumArrowsER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：96 行

```asm
000000000029ef70	stp	x28, x27, [sp, #-0x30]!
000000000029ef74	stp	x20, x19, [sp, #0x10]
000000000029ef78	stp	x29, x30, [sp, #0x20]
000000000029ef7c	add	x29, sp, #0x20
000000000029ef80	sub	sp, sp, #0x4e0
000000000029ef84	mov	x19, x1
000000000029ef88	mov	x20, x0
000000000029ef8c	ldr	x8, [x0, #0x70]
000000000029ef90	ldr	x1, [x8, #0x8]
000000000029ef94	sub	x0, x29, #0x30
000000000029ef98	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000029ef9c	ldr	x1, [x20, #0x70]
000000000029efa0	add	x0, sp, #0x290
000000000029efa4	bl	__ZN7CDArrowC2EPK4Page
000000000029efa8	ldr	x1, [x20, #0x70]
000000000029efac	add	x0, sp, #0x50
000000000029efb0	bl	__ZN7CDArrowC2EPK4Page
000000000029efb4	add	x1, sp, #0x290
000000000029efb8	add	x2, sp, #0x50
000000000029efbc	mov	x0, x20
000000000029efc0	bl	__ZNK7CDArrow29GetCurvedEquilibriumSubarrowsERS_S0_
000000000029efc4	add	x8, sp, #0x30
000000000029efc8	add	x0, sp, #0x290
000000000029efcc	bl	__ZNK8CDObject16GetLogicalBoundsEv
000000000029efd0	add	x20, x20, #0x1d0
000000000029efd4	mov	x8, sp
000000000029efd8	add	x1, sp, #0x30
000000000029efdc	mov	x0, x20
000000000029efe0	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000029efe4	ldp	q0, q1, [sp]
000000000029efe8	stp	q0, q1, [x20]
000000000029efec	str	xzr, [sp]
000000000029eff0	mov	w8, #0x1
000000000029eff4	strb	w8, [sp, #0x4]
000000000029eff8	mov	x8, #0x10000000000000
000000000029effc	dup.2d	v0, x8
000000000029f000	stur	q0, [sp, #0x8]
000000000029f004	mov	x8, #0x7fefffffffffffff
000000000029f008	dup.2d	v0, x8
000000000029f00c	stur	q0, [sp, #0x18]
000000000029f010	str	xzr, [sp, #0x28]
000000000029f014	add	x0, sp, #0x290
000000000029f018	mov	x2, sp
000000000029f01c	mov	x1, x19
000000000029f020	bl	__ZNK8CDObject4DrawER10CwPortBaseRK11DrawOptions
000000000029f024	add	x8, sp, #0x30
000000000029f028	add	x0, sp, #0x50
000000000029f02c	bl	__ZNK8CDObject16GetLogicalBoundsEv
000000000029f030	mov	x8, sp
000000000029f034	add	x1, sp, #0x30
000000000029f038	mov	x0, x20
000000000029f03c	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
000000000029f040	ldp	q0, q1, [sp]
000000000029f044	stp	q0, q1, [x20]
000000000029f048	str	xzr, [sp]
000000000029f04c	mov	w8, #0x1
000000000029f050	strb	w8, [sp, #0x4]
000000000029f054	mov	x8, #0x10000000000000
000000000029f058	dup.2d	v0, x8
000000000029f05c	stur	q0, [sp, #0x8]
000000000029f060	mov	x8, #0x7fefffffffffffff
000000000029f064	dup.2d	v0, x8
000000000029f068	stur	q0, [sp, #0x18]
000000000029f06c	str	xzr, [sp, #0x28]
000000000029f070	add	x0, sp, #0x50
000000000029f074	mov	x2, sp
000000000029f078	mov	x1, x19
000000000029f07c	bl	__ZNK8CDObject4DrawER10CwPortBaseRK11DrawOptions
000000000029f080	add	x0, sp, #0x50
000000000029f084	bl	__ZN7CDArrowD2Ev
000000000029f088	add	x0, sp, #0x290
000000000029f08c	bl	__ZN7CDArrowD2Ev
000000000029f090	sub	x0, x29, #0x30
000000000029f094	bl	__ZN12UndoDisablerD1Ev
000000000029f098	add	sp, sp, #0x4e0
000000000029f09c	ldp	x29, x30, [sp, #0x20]
000000000029f0a0	ldp	x20, x19, [sp, #0x10]
000000000029f0a4	ldp	x28, x27, [sp], #0x30
000000000029f0a8	ret
000000000029f0ac	b	0x29f0cc
000000000029f0b0	b	0x29f0cc
000000000029f0b4	b	0x29f0cc
000000000029f0b8	mov	x19, x0
000000000029f0bc	b	0x29f0d8
000000000029f0c0	mov	x19, x0
000000000029f0c4	b	0x29f0e0
000000000029f0c8	b	0x29f0cc
000000000029f0cc	mov	x19, x0
000000000029f0d0	add	x0, sp, #0x50
000000000029f0d4	bl	__ZN7CDArrowD2Ev
000000000029f0d8	add	x0, sp, #0x290
000000000029f0dc	bl	__ZN7CDArrowD2Ev
000000000029f0e0	sub	x0, x29, #0x30
000000000029f0e4	bl	__ZN12UndoDisablerD1Ev
000000000029f0e8	mov	x0, x19
000000000029f0ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::Transform(cs::MatrixTemplate3D<double> const&)`

- **符号原名**：`__ZN7CDArrow9TransformERKN2cs16MatrixTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
000000000029f6c4	sub	sp, sp, #0x60
000000000029f6c8	stp	x22, x21, [sp, #0x30]
000000000029f6cc	stp	x20, x19, [sp, #0x40]
000000000029f6d0	stp	x29, x30, [sp, #0x50]
000000000029f6d4	add	x29, sp, #0x50
000000000029f6d8	mov	x20, x1
000000000029f6dc	mov	x19, x0
000000000029f6e0	bl	__ZN14CDPlanarObject9TransformERKN2cs16MatrixTemplate3DIdEE
000000000029f6e4	ldr	x8, [x19]
000000000029f6e8	ldr	x8, [x8, #0x300]
000000000029f6ec	mov	x0, x19
000000000029f6f0	blr	x8
000000000029f6f4	cbz	w0, 0x29f808
000000000029f6f8	ldr	x8, [x19]
000000000029f6fc	ldr	x8, [x8, #0x2f8]
000000000029f700	mov	x0, x19
000000000029f704	mov	x1, x20
000000000029f708	blr	x8
000000000029f70c	mov	w0, #0x70
000000000029f710	bl	0x5759bc ; symbol stub for: __Znwm
000000000029f714	mov	x21, x0
000000000029f718	mov	x1, x19
000000000029f71c	mov	w2, #0xcb
000000000029f720	bl	__ZN13UndoMoveArrowC2EP7CDArrowi
000000000029f724	ldr	x8, [x19]
000000000029f728	ldr	x8, [x8, #0x1c8]
000000000029f72c	mov	x0, x19
000000000029f730	mov	x1, x21
000000000029f734	mov	w2, #0x1
000000000029f738	blr	x8
000000000029f73c	add	x1, x19, #0x1a0
000000000029f740	mov	x8, sp
000000000029f744	mov	x0, x20
000000000029f748	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029f74c	ldr	q0, [sp]
000000000029f750	str	q0, [x19, #0x1a0]
000000000029f754	ldr	d0, [sp, #0x10]
000000000029f758	str	d0, [x19, #0x1b0]
000000000029f75c	add	x21, x19, #0x1b8
000000000029f760	mov	x8, sp
000000000029f764	mov	x0, x20
000000000029f768	mov	x1, x21
000000000029f76c	bl	__ZNK2cs16MatrixTemplate3DIdEmlERKNS_15PointTemplate3DIdEE
000000000029f770	ldr	q0, [sp]
000000000029f774	str	q0, [x21]
000000000029f778	ldr	d0, [sp, #0x10]
000000000029f77c	str	d0, [x19, #0x1c8]
000000000029f780	mov	x0, x20
000000000029f784	bl	__ZNK2cs16MatrixTemplate3DIdE9IsScalingEv
000000000029f788	tbnz	w0, #0x0, 0x29f798
000000000029f78c	mov	x0, x20
000000000029f790	bl	__ZNK2cs16MatrixTemplate3DIdE12IsDistortingEv
000000000029f794	cbz	w0, 0x29f7f8
000000000029f798	adrp	x8, 1133 ; 0x70c000
000000000029f79c	add	x8, x8, #0x782
000000000029f7a0	ldrb	w8, [x8]
000000000029f7a4	cbz	w8, 0x29f7f8
000000000029f7a8	ldp	d1, d0, [x20, #0x28]
000000000029f7ac	fmul	d0, d0, d0
000000000029f7b0	ldp	d3, d2, [x20, #0x8]
000000000029f7b4	fmadd	d0, d2, d2, d0
000000000029f7b8	ldp	d4, d2, [x20, #0x48]
000000000029f7bc	fmadd	d0, d2, d2, d0
000000000029f7c0	fsqrt	d0, d0
000000000029f7c4	fmul	d1, d1, d1
000000000029f7c8	fmadd	d1, d3, d3, d1
000000000029f7cc	fmadd	d1, d4, d4, d1
000000000029f7d0	fsqrt	d1, d1
000000000029f7d4	movi	d2, #0000000000000000
000000000029f7d8	fmul	d3, d0, d2
000000000029f7dc	stp	d1, d3, [sp]
000000000029f7e0	fmul	d1, d1, d2
000000000029f7e4	stp	d1, d0, [sp, #0x10]
000000000029f7e8	stp	d1, d3, [sp, #0x20]
000000000029f7ec	mov	x1, sp
000000000029f7f0	mov	x0, x19
000000000029f7f4	bl	__ZN8CDObject9TransformERKN2cs16MatrixTemplate2DIdEE
000000000029f7f8	ldr	x8, [x19]
000000000029f7fc	ldr	x8, [x8, #0xb0]
000000000029f800	mov	x0, x19
000000000029f804	blr	x8
000000000029f808	ldp	x29, x30, [sp, #0x50]
000000000029f80c	ldp	x20, x19, [sp, #0x40]
000000000029f810	ldp	x22, x21, [sp, #0x30]
000000000029f814	add	sp, sp, #0x60
000000000029f818	ret
000000000029f81c	mov	x19, x0
000000000029f820	mov	x0, x21
000000000029f824	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000029f828	mov	x0, x19
000000000029f82c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::SetHeadPositionTail(CDXArrowHeadPosition)`

- **符号原名**：`__ZN7CDArrow19SetHeadPositionTailE20CDXArrowHeadPosition`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
0000000000291d2c	stp	x22, x21, [sp, #-0x30]!
0000000000291d30	stp	x20, x19, [sp, #0x10]
0000000000291d34	stp	x29, x30, [sp, #0x20]
0000000000291d38	add	x29, sp, #0x20
0000000000291d3c	ldr	w8, [x0, #0x154]
0000000000291d40	cmp	w8, w1
0000000000291d44	b.ne	0x291d58
0000000000291d48	ldp	x29, x30, [sp, #0x20]
0000000000291d4c	ldp	x20, x19, [sp, #0x10]
0000000000291d50	ldp	x22, x21, [sp], #0x30
0000000000291d54	ret
0000000000291d58	mov	x20, x1
0000000000291d5c	mov	x19, x0
0000000000291d60	mov	w0, #0x90
0000000000291d64	bl	0x5759bc ; symbol stub for: __Znwm
0000000000291d68	mov	x21, x0
0000000000291d6c	mov	x1, x19
0000000000291d70	bl	__ZN19UndoChangeArrowTypeC2EP7CDArrow
0000000000291d74	ldr	x8, [x19]
0000000000291d78	ldr	x8, [x8, #0x1c8]
0000000000291d7c	mov	x0, x19
0000000000291d80	mov	x1, x21
0000000000291d84	mov	w2, #0x1
0000000000291d88	blr	x8
0000000000291d8c	ldr	x8, [x19]
0000000000291d90	ldr	x8, [x8, #0xb0]
0000000000291d94	mov	x0, x19
0000000000291d98	blr	x8
0000000000291d9c	str	w20, [x19, #0x154]
0000000000291da0	cmp	w20, #0x1
0000000000291da4	b.ne	0x291ddc
0000000000291da8	ldr	w8, [x19, #0x150]
0000000000291dac	cmp	w8, #0x1
0000000000291db0	b.ne	0x291d48
0000000000291db4	ldr	x8, [x19]
0000000000291db8	ldr	x8, [x8, #0x4d0]
0000000000291dbc	mov	x0, x19
0000000000291dc0	mov	w1, #0x0
0000000000291dc4	blr	x8
0000000000291dc8	ldr	x8, [x19]
0000000000291dcc	ldr	x2, [x8, #0x4c8]
0000000000291dd0	mov	x0, x19
0000000000291dd4	mov	w1, #0x1
0000000000291dd8	b	0x291e40
0000000000291ddc	ldr	d0, [x19, #0x168]
0000000000291de0	fcmp	d0, #0.0
0000000000291de4	b.ne	0x291e30
0000000000291de8	ldr	d0, [x19, #0x160]
0000000000291dec	fcmp	d0, #0.0
0000000000291df0	fmov	d0, #10.00000000
0000000000291df4	fmov	d1, #8.00000000
0000000000291df8	fcsel	d0, d1, d0, ne
0000000000291dfc	str	d0, [x19, #0x168]
0000000000291e00	ldrb	w8, [x19, #0x190]
0000000000291e04	cbz	w8, 0x291e10
0000000000291e08	fadd	d0, d0, d0
0000000000291e0c	str	d0, [x19, #0x168]
0000000000291e10	fabs	d0, d0
0000000000291e14	fmov	d1, #7.00000000
0000000000291e18	fmul	d1, d0, d1
0000000000291e1c	fmov	d2, #0.12500000
0000000000291e20	fmul	d1, d1, d2
0000000000291e24	fmov	d2, #0.25000000
0000000000291e28	fmul	d0, d0, d2
0000000000291e2c	stp	d1, d0, [x19, #0x170]
0000000000291e30	ldr	x8, [x19]
0000000000291e34	ldr	x2, [x8, #0x4d0]
0000000000291e38	mov	x0, x19
0000000000291e3c	mov	w1, #0x0
0000000000291e40	ldp	x29, x30, [sp, #0x20]
0000000000291e44	ldp	x20, x19, [sp, #0x10]
0000000000291e48	ldp	x22, x21, [sp], #0x30
0000000000291e4c	br	x2
0000000000291e50	mov	x19, x0
0000000000291e54	mov	x0, x21
0000000000291e58	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000291e5c	mov	x0, x19
0000000000291e60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::OnChemistryChange(CDObject const*)`

- **符号原名**：`__ZN7CDArrow17OnChemistryChangeEPK8CDObject`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
000000000029be58	sub	sp, sp, #0xb0
000000000029be5c	stp	x24, x23, [sp, #0x70]
000000000029be60	stp	x22, x21, [sp, #0x80]
000000000029be64	stp	x20, x19, [sp, #0x90]
000000000029be68	stp	x29, x30, [sp, #0xa0]
000000000029be6c	add	x29, sp, #0xa0
000000000029be70	cbz	x1, 0x29bf54
000000000029be74	mov	x19, x0
000000000029be78	ldr	x8, [x0, #0x70]
000000000029be7c	ldr	x8, [x8, #0x8]
000000000029be80	ldrb	w8, [x8, #0x288]
000000000029be84	cbz	w8, 0x29bf54
000000000029be88	mov	x20, x1
000000000029be8c	ldr	w8, [x1, #0x2c]
000000000029be90	ldr	w9, [x19, #0x224]
000000000029be94	cmp	w8, w9
000000000029be98	b.ne	0x29bf54
000000000029be9c	adrp	x21, 1137 ; 0x70c000
000000000029bea0	add	x21, x21, #0x76b
000000000029bea4	ldrb	w22, [x21]
000000000029bea8	strb	wzr, [x21]
000000000029beac	adrp	x23, 1137 ; 0x70c000
000000000029beb0	add	x23, x23, #0x76a
000000000029beb4	ldrb	w24, [x23]
000000000029beb8	strb	wzr, [x23]
000000000029bebc	ldr	x8, [x19]
000000000029bec0	ldr	x8, [x8, #0x1c0]
000000000029bec4	mov	x0, x19
000000000029bec8	blr	x8
000000000029becc	ldr	x0, [x19, #0x70]
000000000029bed0	ldr	w1, [x19, #0x220]
000000000029bed4	bl	__ZN4Page13GetObjectByIDEi
000000000029bed8	cbz	x0, 0x29bf4c
000000000029bedc	ldr	x8, [x0]
000000000029bee0	ldr	x9, [x8, #0x1d0]
000000000029bee4	add	x8, sp, #0x30
000000000029bee8	blr	x9
000000000029beec	ldp	q0, q1, [sp, #0x30]
000000000029bef0	fadd.2d	v0, v0, v1
000000000029bef4	fmov.2d	v1, #0.50000000
000000000029bef8	str	q1, [sp]
000000000029befc	fmul.2d	v0, v0, v1
000000000029bf00	ext.16b	v0, v0, v0, #0x8
000000000029bf04	str	q0, [sp, #0x50]
000000000029bf08	str	xzr, [sp, #0x60]
000000000029bf0c	ldr	x8, [x20]
000000000029bf10	ldr	x9, [x8, #0x1d0]
000000000029bf14	add	x8, sp, #0x30
000000000029bf18	mov	x0, x20
000000000029bf1c	blr	x9
000000000029bf20	ldp	q0, q1, [sp, #0x30]
000000000029bf24	fadd.2d	v0, v0, v1
000000000029bf28	ldr	q1, [sp]
000000000029bf2c	fmul.2d	v0, v0, v1
000000000029bf30	ext.16b	v0, v0, v0, #0x8
000000000029bf34	str	q0, [sp, #0x10]
000000000029bf38	str	xzr, [sp, #0x20]
000000000029bf3c	add	x1, sp, #0x50
000000000029bf40	add	x2, sp, #0x10
000000000029bf44	mov	x0, x19
000000000029bf48	bl	__ZN7CDArrow15AlignWithTargetERKN2cs15PointTemplate3DIdEES4_
000000000029bf4c	strb	w24, [x23]
000000000029bf50	strb	w22, [x21]
000000000029bf54	ldp	x29, x30, [sp, #0xa0]
000000000029bf58	ldp	x20, x19, [sp, #0x90]
000000000029bf5c	ldp	x22, x21, [sp, #0x80]
000000000029bf60	ldp	x24, x23, [sp, #0x70]
000000000029bf64	add	sp, sp, #0xb0
000000000029bf68	ret
000000000029bf6c	b	0x29bf7c
000000000029bf70	b	0x29bf7c
000000000029bf74	b	0x29bf7c
000000000029bf78	b	0x29bf7c
000000000029bf7c	strb	w24, [x23]
000000000029bf80	strb	w22, [x21]
000000000029bf84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::InvalidateChildHighlighting() const`

- **符号原名**：`__ZNK7CDArrow27InvalidateChildHighlightingEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000002a08b8	sub	sp, sp, #0x50
00000000002a08bc	stp	x22, x21, [sp, #0x20]
00000000002a08c0	stp	x20, x19, [sp, #0x30]
00000000002a08c4	stp	x29, x30, [sp, #0x40]
00000000002a08c8	add	x29, sp, #0x40
00000000002a08cc	mov	x19, x0
00000000002a08d0	bl	__Z14GetCurrentToolv
00000000002a08d4	cmp	w0, #0x27
00000000002a08d8	b.ne	0x2a090c
00000000002a08dc	ldr	w8, [x19, #0x220]
00000000002a08e0	cmn	w8, #0x1
00000000002a08e4	b.ne	0x2a08f4
00000000002a08e8	ldr	w8, [x19, #0x224]
00000000002a08ec	cmn	w8, #0x1
00000000002a08f0	b.eq	0x2a090c
00000000002a08f4	mov	x0, x19
00000000002a08f8	ldp	x29, x30, [sp, #0x40]
00000000002a08fc	ldp	x20, x19, [sp, #0x30]
00000000002a0900	ldp	x22, x21, [sp, #0x20]
00000000002a0904	add	sp, sp, #0x50
00000000002a0908	b	__ZNK7CDArrow24UnHighlightLinkedObjectsEv
00000000002a090c	adrp	x0, 904 ; 0x628000
00000000002a0910	add	x0, x0, #0x579 ; literal pool for: "showRxnInterpretation"
00000000002a0914	bl	__Z11GetPrefBoolPKc
00000000002a0918	cbz	w0, 0x2a09b0
00000000002a091c	ldr	x8, [x19, #0x70]
00000000002a0920	add	x0, x8, #0x518
00000000002a0924	bl	__ZNK11CdSelection17GetRxnInterpreterEv
00000000002a0928	bl	__ZNK14RxnInterpreter21GetAllRxnReactionStepEv
00000000002a092c	stp	xzr, xzr, [sp, #0x8]
00000000002a0930	str	xzr, [sp]
00000000002a0934	ldp	x1, x2, [x0]
00000000002a0938	sub	x8, x2, x1
00000000002a093c	asr	x8, x8, #5
00000000002a0940	mov	x9, #0x6db7
00000000002a0944	movk	x9, #0xb6db, lsl #16
00000000002a0948	movk	x9, #0xdb6d, lsl #32
00000000002a094c	movk	x9, #0x6db6, lsl #48
00000000002a0950	mul	x3, x8, x9
00000000002a0954	mov	x21, sp
00000000002a0958	mov	x0, sp
00000000002a095c	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000002a0960	ldp	x20, x8, [sp]
00000000002a0964	cmp	x20, x8
00000000002a0968	b.eq	0x2a09a4
00000000002a096c	ldr	x9, [x20, #0xd8]
00000000002a0970	cmp	x9, x19
00000000002a0974	b.ne	0x2a099c
00000000002a0978	mov	x0, x20
00000000002a097c	bl	__ZN12_GLOBAL__N_119UnHighlightReactionERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEE
00000000002a0980	add	x0, x20, #0x18
00000000002a0984	bl	__ZN12_GLOBAL__N_119UnHighlightReactionERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEE
00000000002a0988	add	x0, x20, #0x30
00000000002a098c	bl	__ZN12_GLOBAL__N_119UnHighlightReactionERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEE
00000000002a0990	add	x0, x20, #0x48
00000000002a0994	bl	__ZN12_GLOBAL__N_119UnHighlightReactionERKNSt3__16vectorIP8CDObjectNS0_9allocatorIS3_EEEE
00000000002a0998	ldr	x8, [sp, #0x8]
00000000002a099c	add	x20, x20, #0xe0
00000000002a09a0	b	0x2a0964
00000000002a09a4	str	x21, [sp, #0x18]
00000000002a09a8	add	x0, sp, #0x18
00000000002a09ac	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002a09b0	ldp	x29, x30, [sp, #0x40]
00000000002a09b4	ldp	x20, x19, [sp, #0x30]
00000000002a09b8	ldp	x22, x21, [sp, #0x20]
00000000002a09bc	add	sp, sp, #0x50
00000000002a09c0	ret
00000000002a09c4	mov	x19, x0
00000000002a09c8	mov	x8, sp
00000000002a09cc	str	x8, [sp, #0x18]
00000000002a09d0	add	x0, sp, #0x18
00000000002a09d4	bl	__ZNSt3__16vectorI15RxnReactionStepNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002a09d8	mov	x0, x19
00000000002a09dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::SetHeadPositionStart(CDXArrowHeadPosition)`

- **符号原名**：`__ZN7CDArrow20SetHeadPositionStartE20CDXArrowHeadPosition`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
0000000000291c08	stp	x22, x21, [sp, #-0x30]!
0000000000291c0c	stp	x20, x19, [sp, #0x10]
0000000000291c10	stp	x29, x30, [sp, #0x20]
0000000000291c14	add	x29, sp, #0x20
0000000000291c18	ldr	w8, [x0, #0x150]
0000000000291c1c	cmp	w8, w1
0000000000291c20	b.eq	0x291d08
0000000000291c24	mov	x20, x1
0000000000291c28	mov	x19, x0
0000000000291c2c	mov	w0, #0x90
0000000000291c30	bl	0x5759bc ; symbol stub for: __Znwm
0000000000291c34	mov	x21, x0
0000000000291c38	mov	x1, x19
0000000000291c3c	bl	__ZN19UndoChangeArrowTypeC2EP7CDArrow
0000000000291c40	ldr	x8, [x19]
0000000000291c44	ldr	x8, [x8, #0x1c8]
0000000000291c48	mov	x0, x19
0000000000291c4c	mov	x1, x21
0000000000291c50	mov	w2, #0x1
0000000000291c54	blr	x8
0000000000291c58	ldr	x8, [x19]
0000000000291c5c	ldr	x8, [x8, #0xb0]
0000000000291c60	mov	x0, x19
0000000000291c64	blr	x8
0000000000291c68	str	w20, [x19, #0x150]
0000000000291c6c	cmp	w20, #0x1
0000000000291c70	b.ne	0x291cb4
0000000000291c74	ldr	w8, [x19, #0x154]
0000000000291c78	cmp	w8, #0x1
0000000000291c7c	b.ne	0x291d08
0000000000291c80	ldr	x8, [x19]
0000000000291c84	ldr	x8, [x8, #0x4d0]
0000000000291c88	mov	x0, x19
0000000000291c8c	mov	w1, #0x0
0000000000291c90	blr	x8
0000000000291c94	ldr	x8, [x19]
0000000000291c98	ldr	x2, [x8, #0x4c8]
0000000000291c9c	mov	x0, x19
0000000000291ca0	mov	w1, #0x1
0000000000291ca4	ldp	x29, x30, [sp, #0x20]
0000000000291ca8	ldp	x20, x19, [sp, #0x10]
0000000000291cac	ldp	x22, x21, [sp], #0x30
0000000000291cb0	br	x2
0000000000291cb4	ldr	d0, [x19, #0x168]
0000000000291cb8	fcmp	d0, #0.0
0000000000291cbc	b.ne	0x291d08
0000000000291cc0	ldr	d0, [x19, #0x160]
0000000000291cc4	fcmp	d0, #0.0
0000000000291cc8	fmov	d0, #10.00000000
0000000000291ccc	fmov	d1, #8.00000000
0000000000291cd0	fcsel	d0, d1, d0, ne
0000000000291cd4	str	d0, [x19, #0x168]
0000000000291cd8	ldrb	w8, [x19, #0x190]
0000000000291cdc	cbz	w8, 0x291ce8
0000000000291ce0	fadd	d0, d0, d0
0000000000291ce4	str	d0, [x19, #0x168]
0000000000291ce8	fabs	d0, d0
0000000000291cec	fmov	d1, #7.00000000
0000000000291cf0	fmul	d1, d0, d1
0000000000291cf4	fmov	d2, #0.12500000
0000000000291cf8	fmul	d1, d1, d2
0000000000291cfc	fmov	d2, #0.25000000
0000000000291d00	fmul	d0, d0, d2
0000000000291d04	stp	d1, d0, [x19, #0x170]
0000000000291d08	ldp	x29, x30, [sp, #0x20]
0000000000291d0c	ldp	x20, x19, [sp, #0x10]
0000000000291d10	ldp	x22, x21, [sp], #0x30
0000000000291d14	ret
0000000000291d18	mov	x19, x0
0000000000291d1c	mov	x0, x21
0000000000291d20	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000291d24	mov	x0, x19
0000000000291d28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDArrow::Transform(cs::MatrixTemplate2D<double> const&)`

- **符号原名**：`__ZN7CDArrow9TransformERKN2cs16MatrixTemplate2DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000029f5a0	sub	sp, sp, #0x70
000000000029f5a4	stp	x22, x21, [sp, #0x40]
000000000029f5a8	stp	x20, x19, [sp, #0x50]
000000000029f5ac	stp	x29, x30, [sp, #0x60]
000000000029f5b0	add	x29, sp, #0x60
000000000029f5b4	mov	x20, x1
000000000029f5b8	mov	x19, x0
000000000029f5bc	bl	__ZN14CDPlanarObject9TransformERKN2cs16MatrixTemplate2DIdEE
000000000029f5c0	mov	w0, #0x70
000000000029f5c4	bl	0x5759bc ; symbol stub for: __Znwm
000000000029f5c8	mov	x21, x0
000000000029f5cc	mov	x1, x19
000000000029f5d0	mov	w2, #0xcb
000000000029f5d4	bl	__ZN13UndoMoveArrowC2EP7CDArrowi
000000000029f5d8	ldr	x8, [x19]
000000000029f5dc	ldr	x8, [x8, #0x1c8]
000000000029f5e0	mov	x0, x19
000000000029f5e4	mov	x1, x21
000000000029f5e8	mov	w2, #0x1
000000000029f5ec	blr	x8
000000000029f5f0	ldr	x8, [x19]
000000000029f5f4	ldr	x8, [x8, #0xb0]
000000000029f5f8	mov	x0, x19
000000000029f5fc	blr	x8
000000000029f600	ldp	d0, d1, [x19, #0x1a0]
000000000029f604	ldp	q2, q3, [x20]
000000000029f608	fmul.2d	v1, v3, v1[0]
000000000029f60c	fmla.2d	v1, v2, v0[0]
000000000029f610	ldr	q0, [x20, #0x20]
000000000029f614	fadd.2d	v0, v0, v1
000000000029f618	str	q0, [sp]
000000000029f61c	ldr	d0, [x19, #0x1b0]
000000000029f620	str	d0, [sp, #0x10]
000000000029f624	add	x8, sp, #0x20
000000000029f628	mov	x1, sp
000000000029f62c	mov	x0, x19
000000000029f630	bl	__ZNK14CDPlanarObject18PointToObjectPlaneERKN2cs15PointTemplate3DIdEE
000000000029f634	ldr	q0, [sp, #0x20]
000000000029f638	str	q0, [x19, #0x1a0]
000000000029f63c	ldr	d0, [sp, #0x30]
000000000029f640	str	d0, [x19, #0x1b0]
000000000029f644	add	x21, x19, #0x1b8
000000000029f648	ldp	d0, d1, [x19, #0x1b8]
000000000029f64c	ldp	q2, q3, [x20]
000000000029f650	fmul.2d	v1, v3, v1[0]
000000000029f654	fmla.2d	v1, v2, v0[0]
000000000029f658	ldr	q0, [x20, #0x20]
000000000029f65c	fadd.2d	v0, v0, v1
000000000029f660	str	q0, [sp]
000000000029f664	ldr	d0, [x19, #0x1c8]
000000000029f668	str	d0, [sp, #0x10]
000000000029f66c	add	x8, sp, #0x20
000000000029f670	mov	x1, sp
000000000029f674	mov	x0, x19
000000000029f678	bl	__ZNK14CDPlanarObject18PointToObjectPlaneERKN2cs15PointTemplate3DIdEE
000000000029f67c	ldr	q0, [sp, #0x20]
000000000029f680	str	q0, [x21]
000000000029f684	ldr	d0, [sp, #0x30]
000000000029f688	str	d0, [x19, #0x1c8]
000000000029f68c	ldr	x8, [x19]
000000000029f690	ldr	x8, [x8, #0xb0]
000000000029f694	mov	x0, x19
000000000029f698	blr	x8
000000000029f69c	ldp	x29, x30, [sp, #0x60]
000000000029f6a0	ldp	x20, x19, [sp, #0x50]
000000000029f6a4	ldp	x22, x21, [sp, #0x40]
000000000029f6a8	add	sp, sp, #0x70
000000000029f6ac	ret
000000000029f6b0	mov	x19, x0
000000000029f6b4	mov	x0, x21
000000000029f6b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000029f6bc	mov	x0, x19
000000000029f6c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

