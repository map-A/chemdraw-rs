# 类反汇编规范：`DrawingCanvasPort`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：108

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DrawingCanvasPort::DrawingCanvasPort(std::__1::shared_ptr<DrawingCanvas>)` | 41 | Complex |
| `DrawingCanvasPort::DrawingCanvasPort(std::__1::shared_ptr<DrawingCanvas>)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::GetKind() const` | 2 | Trivial/Inline |
| `DrawingCanvasPort::SetCanvas(std::__1::shared_ptr<DrawingCanvas>)` | 2 | Trivial/Inline |
| `DrawingCanvasPort::GetCanvas() const` | 7 | Medium |
| `DrawingCanvasPort::GetClipRect() const` | 3 | Trivial/Inline |
| `DrawingCanvasPort::SetClipRect(cs::RectTemplate<int> const&)` | 26 | Medium |
| `DrawingCanvasPort::GetVisibleClipRect() const` | 3 | Trivial/Inline |
| `DrawingCanvasPort::BeginPath()` | 18 | Medium |
| `DrawingCanvasPort::ClosePath()` | 18 | Medium |
| `DrawingCanvasPort::AddRectToPath(cs::RectTemplate<double> const&)` | 30 | Medium |
| `DrawingCanvasPort::AddPolyToPath(CwPoly const&)` | 36 | Complex |
| `DrawingCanvasPort::AddPolygonToCurrentPath(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 82 | Complex |
| `DrawingCanvasPort::AddOvalToPath(cs::RectTemplate<double> const&)` | 30 | Medium |
| `DrawingCanvasPort::AddBezierSplineToPath(BezierSpline const&)` | 99 | Complex |
| `DrawingCanvasPort::FillPath()` | 36 | Complex |
| `DrawingCanvasPort::GraphicsStateSetup::GraphicsStateSetup(DrawingCanvasPort&, DrawingCanvasPort::CoordSystem, DrawingCanvasPort::GraphicsMode)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::EvenOddClip()` | 18 | Medium |
| `DrawingCanvasPort::InvalRect(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::ValidateRect(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::Validate()` | 1 | Trivial/Inline |
| `DrawingCanvasPort::GetOrigin() const` | 5 | Medium |
| `DrawingCanvasPort::SetOrigin(int, int)` | 33 | Complex |
| `DrawingCanvasPort::GetPenSize() const` | 2 | Trivial/Inline |
| `DrawingCanvasPort::GetPenLocX() const` | 3 | Trivial/Inline |
| `DrawingCanvasPort::GetPenPosition() const` | 5 | Medium |
| `DrawingCanvasPort::GetPenLocY() const` | 3 | Trivial/Inline |
| `DrawingCanvasPort::GetPenMode() const` | 2 | Trivial/Inline |
| `DrawingCanvasPort::ResetPenState()` | 1 | Trivial/Inline |
| `DrawingCanvasPort::GetPenState(void*&) const` | 1 | Trivial/Inline |
| `DrawingCanvasPort::SetColorPenMode(DrawMode)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::SetPenMode(DrawMode)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::SetPenState(void*&)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::SetPenSize(unsigned int)` | 2 | Trivial/Inline |
| `DrawingCanvasPort::GetHairlinePenSize() const` | 57 | Complex |
| `DrawingCanvasPort::SetRotationAngle(double)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::GetRotationAngle() const` | 2 | Trivial/Inline |
| `DrawingCanvasPort::DrawText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<int> const&, double)` | 14 | Medium |
| `DrawingCanvasPort::DrawText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&, double, DrawingCanvasPort::CoordSystem)` | 218 | Complex |
| `DrawingCanvasPort::DrawText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&, double)` | 2 | Trivial/Inline |
| `DrawingCanvasPort::GetScaleForCoordSystem(DrawingCanvasPort::CoordSystem) const` | 17 | Medium |
| `DrawingCanvasPort::EraseRect(cs::RectTemplate<int> const&)` | 55 | Complex |
| `DrawingCanvasPort::GraphicsStateSaver::GraphicsStateSaver(DrawingCanvasPort&)` | 13 | Medium |
| `DrawingCanvasPort::GraphicsStateSaver::~GraphicsStateSaver()` | 13 | Medium |
| `DrawingCanvasPort::Erase()` | 18 | Medium |
| `DrawingCanvasPort::RenderPrimitivesWithColor(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, CDColor const&)` | 347 | Complex |
| `DrawingCanvasPort::ApplyDocScale(DocScale const&)` | 20 | Medium |
| `DrawingCanvasPort::ClipAndHighlightPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, cs::RectTemplate<int>&, bool)` | 91 | Complex |
| `DrawingCanvasPort::FlushHighlightPrimitives()` | 48 | Complex |
| `DrawingCanvasPort::HiliteRect(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::HiliteFrameRect(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::FrameRect(cs::RectTemplate<int> const&)` | 44 | Complex |
| `DrawingCanvasPort::PaintRect(cs::RectTemplate<int> const&)` | 44 | Complex |
| `DrawingCanvasPort::PaintRect(cs::RectTemplate<double> const&)` | 38 | Complex |
| `DrawingCanvasPort::BannerRect(cs::RectTemplate<int> const&, bool)` | 1 | Trivial/Inline |
| `DrawingCanvasPort::FrameOval(cs::RectTemplate<double> const&)` | 46 | Complex |
| `DrawingCanvasPort::PaintOval(cs::RectTemplate<double> const&)` | 46 | Complex |
| `DrawingCanvasPort::EraseOval(cs::RectTemplate<double> const&)` | 46 | Complex |
| `DrawingCanvasPort::ShadowOval(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)` | 99 | Complex |
| `DrawingCanvasPort::FrameRoundRect(cs::RectTemplate<double> const&, double, double)` | 47 | Complex |
| `DrawingCanvasPort::FrameRoundRect(cs::RectTemplate<int> const&, int, int)` | 53 | Complex |
| `DrawingCanvasPort::FrameArc(cs::RectTemplate<double> const&, short, short)` | 56 | Complex |
| `DrawingCanvasPort::MovePenAbs(int, int)` | 35 | Complex |
| `DrawingCanvasPort::MovePenRel(int, int)` | 42 | Complex |
| `DrawingCanvasPort::DrawLineAbs(int, int)` | 35 | Complex |
| `DrawingCanvasPort::DrawLineRel(int, int)` | 42 | Complex |
| `DrawingCanvasPort::MovePenAbs(double, double)` | 3 | Trivial/Inline |
| `DrawingCanvasPort::MovePenRel(double, double)` | 6 | Medium |
| `DrawingCanvasPort::DrawLineAbs(double, double)` | 68 | Complex |
| `DrawingCanvasPort::DrawLineRel(double, double)` | 6 | Medium |
| `DrawingCanvasPort::SetClipPoly(CwPoly const&)` | 42 | Complex |
| `DrawingCanvasPort::ApplyInternCoordSystem()` | 14 | Medium |
| `DrawingCanvasPort::PaintPolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 48 | Complex |
| `DrawingCanvasPort::ErasePolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 48 | Complex |
| `DrawingCanvasPort::FramePolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 48 | Complex |
| `DrawingCanvasPort::DrawBeziersAbs(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, bool, bool, bool)` | 68 | Complex |
| `DrawingCanvasPort::AddClosedBezierToCurrentPath(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 31 | Medium |
| `DrawingCanvasPort::AddBezierToCurrentPathWithSmoothCorners(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 138 | Complex |
| `DrawingCanvasPort::AddBezierToCurrentPath(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 54 | Complex |
| `DrawingCanvasPort::DrawBezierShadowAbs(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::PointTemplate3D<double> const&)` | 143 | Complex |
| `DrawingCanvasPort::AddClosedBezierToCurrentPath(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, DocScale const&)` | 128 | Complex |
| `DrawingCanvasPort::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&, double)` | 63 | Complex |
| `DrawingCanvasPort::SetFont(short, double, unsigned char)` | 15 | Medium |
| `DrawingCanvasPort::SetFontSize(double)` | 16 | Medium |
| `DrawingCanvasPort::GetFontFamily() const` | 2 | Trivial/Inline |
| `DrawingCanvasPort::GetFontFace() const` | 2 | Trivial/Inline |
| `DrawingCanvasPort::SetFontFace(unsigned char)` | 17 | Medium |
| `DrawingCanvasPort::GetFontAscent() const` | 25 | Medium |
| `DrawingCanvasPort::GetFontDescent() const` | 25 | Medium |
| `DrawingCanvasPort::GetFontSize() const` | 2 | Trivial/Inline |
| `DrawingCanvasPort::GetFontHeight() const` | 3 | Trivial/Inline |
| `DrawingCanvasPort::GetFontLeading() const` | 25 | Medium |
| `DrawingCanvasPort::GetFontCapHeight() const` | 25 | Medium |
| `DrawingCanvasPort::GetCharWidth(unsigned char) const` | 31 | Medium |
| `DrawingCanvasPort::GetTextWidth(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 28 | Medium |
| `DrawingCanvasPort::SetUIFont()` | 39 | Complex |
| `DrawingCanvasPort::SetAppFont()` | 3 | Trivial/Inline |
| `DrawingCanvasPort::GetPointColor(cs::PointTemplate3D<int>, CDColor&, std::__1::vector<CDColor, std::__1::allocator<CDColor>>&) const` | 2 | Trivial/Inline |
| `DrawingCanvasPort::GetMousePos() const` | 3 | Trivial/Inline |
| `DrawingCanvasPort::SaveGraphicsState()` | 18 | Medium |
| `DrawingCanvasPort::RestoreGraphicsState()` | 18 | Medium |
| `DrawingCanvasPort::SetupGraphicsState(DrawingCanvasPort::CoordSystem, DrawingCanvasPort::GraphicsMode)` | 66 | Complex |
| `DrawingCanvasPort::GetInternPenSize() const` | 26 | Medium |
| `DrawingCanvasPort::GraphicsStateSaver::GraphicsStateSaver(DrawingCanvasPort&)` | 13 | Medium |
| `DrawingCanvasPort::GraphicsStateSaver::~GraphicsStateSaver()` | 13 | Medium |
| `DrawingCanvasPort::GraphicsStateSetup::GraphicsStateSetup(DrawingCanvasPort&, DrawingCanvasPort::CoordSystem, DrawingCanvasPort::GraphicsMode)` | 33 | Complex |
| `DrawingCanvasPort::~DrawingCanvasPort()` | 21 | Medium |
| `DrawingCanvasPort::~DrawingCanvasPort()` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DrawingCanvasPort::RenderPrimitivesWithColor(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, CDColor const&)`

- **符号原名**：`__ZN17DrawingCanvasPort25RenderPrimitivesWithColorERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：347 行

```asm
00000000000fe8c8	sub	sp, sp, #0x110
00000000000fe8cc	stp	x28, x27, [sp, #0xb0]
00000000000fe8d0	stp	x26, x25, [sp, #0xc0]
00000000000fe8d4	stp	x24, x23, [sp, #0xd0]
00000000000fe8d8	stp	x22, x21, [sp, #0xe0]
00000000000fe8dc	stp	x20, x19, [sp, #0xf0]
00000000000fe8e0	stp	x29, x30, [sp, #0x100]
00000000000fe8e4	add	x29, sp, #0x100
00000000000fe8e8	mov	x20, x2
00000000000fe8ec	mov	x21, x1
00000000000fe8f0	mov	x19, x0
00000000000fe8f4	ldr	x0, [x0, #0x88]
00000000000fe8f8	ldr	x8, [x0]
00000000000fe8fc	ldr	x8, [x8, #0x10]
00000000000fe900	blr	x8
00000000000fe904	cbz	w0, 0xfed18
00000000000fe908	sub	x0, x29, #0x60
00000000000fe90c	mov	x1, x19
00000000000fe910	mov	w2, #0x1
00000000000fe914	mov	w3, #0x3
00000000000fe918	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000fe91c	movi.2d	v0, #0000000000000000
00000000000fe920	stp	q0, q0, [sp, #0x80]
00000000000fe924	str	q0, [sp, #0x70]
00000000000fe928	mov	x0, x19
00000000000fe92c	bl	__ZNK10CwPortBase8GetScaleEv
00000000000fe930	str	x0, [sp, #0x68]
00000000000fe934	ldr	x0, [x19, #0x88]
00000000000fe938	ldr	x8, [x0]
00000000000fe93c	ldr	x8, [x8, #0xf0]
00000000000fe940	mov	x1, x20
00000000000fe944	blr	x8
00000000000fe948	ldr	x0, [x19, #0x88]
00000000000fe94c	ldr	x8, [x0]
00000000000fe950	ldr	x8, [x8, #0xe8]
00000000000fe954	mov	x1, x20
00000000000fe958	blr	x8
00000000000fe95c	add	x0, sp, #0x50
00000000000fe960	bl	__ZN7CDColorC1Ev
00000000000fe964	ldp	x20, x25, [x21]
00000000000fe968	cmp	x20, x25
00000000000fe96c	b.eq	0xfed00
00000000000fe970	adrp	x26, 1165 ; 0x58b000
00000000000fe974	add	x26, x26, #0x5f0
00000000000fe978	adrp	x21, 1404 ; 0x67a000
00000000000fe97c	ldr	x21, [x21, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
00000000000fe980	adrp	x22, 1306 ; 0x618000
00000000000fe984	add	x22, x22, #0x929 ; literal pool for: "NOT IMPLEMENTED: DrawingCanvasPort::RenderPrimitives kDrawTextOperation\n"
00000000000fe988	adrp	x27, 1165 ; 0x58b000
00000000000fe98c	add	x27, x27, #0x5e8
00000000000fe990	adrp	x23, 1306 ; 0x618000
00000000000fe994	add	x23, x23, #0x8eb ; literal pool for: "NOT IMPLEMENTED: DrawingCanvasPort::RenderPrimitives kBezier\n"
00000000000fe998	ldr	w8, [x20, #0x28]
00000000000fe99c	cmp	w8, #0x7
00000000000fe9a0	b.hi	0xfeb84
00000000000fe9a4	adr	x9, #16
00000000000fe9a8	ldrb	w10, [x27, x8]
00000000000fe9ac	add	x9, x9, x10, lsl #2
00000000000fe9b0	br	x9
00000000000fe9b4	ldr	x8, [x19]
00000000000fe9b8	ldr	x8, [x8, #0x360]
00000000000fe9bc	mov	x0, x19
00000000000fe9c0	blr	x8
00000000000fe9c4	ldr	x1, [sp, #0x68]
00000000000fe9c8	mov	x0, x19
00000000000fe9cc	bl	__ZN17DrawingCanvasPort13ApplyDocScaleERK8DocScale
00000000000fe9d0	ldr	x0, [x19, #0x88]
00000000000fe9d4	ldr	x8, [x0]
00000000000fe9d8	ldr	x8, [x8, #0x60]
00000000000fe9dc	blr	x8
00000000000fe9e0	ldr	x24, [x19, #0x88]
00000000000fe9e4	add	x8, sp, #0x30
00000000000fe9e8	mov	x0, x20
00000000000fe9ec	bl	__ZNK16GraphicPrimitive7GetRectEv
00000000000fe9f0	ldr	x8, [x24]
00000000000fe9f4	ldr	x8, [x8, #0x70]
00000000000fe9f8	add	x1, sp, #0x30
00000000000fe9fc	mov	x0, x24
00000000000fea00	blr	x8
00000000000fea04	ldr	x8, [x19]
00000000000fea08	ldr	x8, [x8, #0x368]
00000000000fea0c	mov	x0, x19
00000000000fea10	blr	x8
00000000000fea14	b	0xfeb84
00000000000fea18	ldr	d0, [x20, #0xd0]
00000000000fea1c	fcmp	d0, #0.0
00000000000fea20	b.le	0xfeb84
00000000000fea24	str	q0, [sp]
00000000000fea28	ldr	x8, [x19]
00000000000fea2c	ldr	x8, [x8, #0x360]
00000000000fea30	mov	x0, x19
00000000000fea34	blr	x8
00000000000fea38	ldr	x1, [sp, #0x68]
00000000000fea3c	mov	x0, x19
00000000000fea40	bl	__ZN17DrawingCanvasPort13ApplyDocScaleERK8DocScale
00000000000fea44	ldr	x0, [x19, #0x88]
00000000000fea48	ldr	x8, [x0]
00000000000fea4c	ldr	x8, [x8, #0x60]
00000000000fea50	blr	x8
00000000000fea54	ldr	x24, [x19, #0x88]
00000000000fea58	add	x8, sp, #0x30
00000000000fea5c	mov	x0, x20
00000000000fea60	bl	__ZNK16GraphicPrimitive7GetRectEv
00000000000fea64	ldr	q0, [sp]
00000000000fea68	dup.2d	v0, v0[0]
00000000000fea6c	str	q0, [sp, #0x10]
00000000000fea70	str	xzr, [sp, #0x20]
00000000000fea74	ldr	x8, [x24]
00000000000fea78	ldr	x8, [x8, #0x78]
00000000000fea7c	add	x1, sp, #0x30
00000000000fea80	add	x2, sp, #0x10
00000000000fea84	mov	x0, x24
00000000000fea88	blr	x8
00000000000fea8c	ldr	x8, [x19]
00000000000fea90	ldr	x8, [x8, #0x368]
00000000000fea94	mov	x0, x19
00000000000fea98	blr	x8
00000000000fea9c	b	0xfeb84
00000000000feaa0	ldr	x8, [x19]
00000000000feaa4	ldr	x8, [x8, #0x360]
00000000000feaa8	mov	x0, x19
00000000000feaac	blr	x8
00000000000feab0	ldr	x1, [sp, #0x68]
00000000000feab4	mov	x0, x19
00000000000feab8	bl	__ZN17DrawingCanvasPort13ApplyDocScaleERK8DocScale
00000000000feabc	ldr	x0, [x19, #0x88]
00000000000feac0	ldr	x8, [x0]
00000000000feac4	ldr	x8, [x8, #0x60]
00000000000feac8	blr	x8
00000000000feacc	ldr	x24, [x19, #0x88]
00000000000fead0	add	x8, sp, #0x30
00000000000fead4	mov	x0, x20
00000000000fead8	bl	__ZNK16GraphicPrimitive7GetRectEv
00000000000feadc	ldr	x8, [x24]
00000000000feae0	ldr	x8, [x8, #0x80]
00000000000feae4	add	x1, sp, #0x30
00000000000feae8	mov	x0, x24
00000000000feaec	blr	x8
00000000000feaf0	ldr	x8, [x19]
00000000000feaf4	ldr	x8, [x8, #0x368]
00000000000feaf8	mov	x0, x19
00000000000feafc	blr	x8
00000000000feb00	b	0xfeb84
00000000000feb04	ldr	x8, [x19]
00000000000feb08	ldr	x8, [x8, #0x360]
00000000000feb0c	mov	x0, x19
00000000000feb10	blr	x8
00000000000feb14	ldr	x1, [sp, #0x68]
00000000000feb18	mov	x0, x19
00000000000feb1c	bl	__ZN17DrawingCanvasPort13ApplyDocScaleERK8DocScale
00000000000feb20	ldr	x0, [x19, #0x88]
00000000000feb24	ldr	x8, [x0]
00000000000feb28	ldr	x8, [x8, #0x60]
00000000000feb2c	blr	x8
00000000000feb30	add	x1, x20, #0x30
00000000000feb34	mov	x0, x19
00000000000feb38	bl	__ZN17DrawingCanvasPort23AddPolygonToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000000feb3c	ldrb	w8, [x20, #0xd8]
00000000000feb40	cbz	w8, 0xfeb54
00000000000feb44	ldr	x0, [x19, #0x88]
00000000000feb48	ldr	x8, [x0]
00000000000feb4c	ldr	x8, [x8, #0x68]
00000000000feb50	blr	x8
00000000000feb54	ldr	x8, [x19]
00000000000feb58	ldr	x8, [x8, #0x368]
00000000000feb5c	mov	x0, x19
00000000000feb60	blr	x8
00000000000feb64	b	0xfeb84
00000000000feb68	mov	x0, x21
00000000000feb6c	mov	x1, x23
00000000000feb70	mov	w2, #0x3d
00000000000feb74	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000feb78	b	0xfeb84
00000000000feb7c	ldur	q0, [x20, #0xb8]
00000000000feb80	str	q0, [sp, #0x50]
00000000000feb84	ldr	w8, [x20, #0x2c]
00000000000feb88	cmp	w8, #0xb
00000000000feb8c	b.hi	0xfecf4
00000000000feb90	adr	x10, #28
00000000000feb94	ldrb	w9, [x26, x8]
00000000000feb98	add	x10, x10, x9, lsl #2
00000000000feb9c	mov	w9, #0x1d
00000000000feba0	mov	x0, x19
00000000000feba4	mov	w8, #0x6c
00000000000feba8	br	x10
00000000000febac	ldr	x0, [x19, #0x88]
00000000000febb0	ldr	w8, [x20, #0xc8]
00000000000febb4	scvtf	d0, w8
00000000000febb8	ldr	x8, [x0]
00000000000febbc	ldr	x8, [x8, #0x40]
00000000000febc0	blr	x8
00000000000febc4	ldr	x0, [x19, #0x88]
00000000000febc8	mov	w8, #0x15
00000000000febcc	b	0xfece8
00000000000febd0	ldr	x0, [x19, #0x88]
00000000000febd4	mov	w8, #0x16
00000000000febd8	b	0xfece8
00000000000febdc	ldr	x8, [x19]
00000000000febe0	ldr	x8, [x8, #0x360]
00000000000febe4	mov	x0, x19
00000000000febe8	blr	x8
00000000000febec	ldr	x24, [x19, #0x88]
00000000000febf0	add	x8, sp, #0x30
00000000000febf4	mov	x0, x19
00000000000febf8	bl	__ZNK10CwPortBase12GetBackColorEv
00000000000febfc	ldr	x8, [x24]
00000000000fec00	ldr	x8, [x8, #0xe8]
00000000000fec04	add	x1, sp, #0x30
00000000000fec08	mov	x0, x24
00000000000fec0c	blr	x8
00000000000fec10	ldr	x0, [x19, #0x88]
00000000000fec14	ldr	x8, [x0]
00000000000fec18	ldr	x8, [x8, #0xb0]
00000000000fec1c	blr	x8
00000000000fec20	ldr	x8, [x19]
00000000000fec24	ldr	x8, [x8, #0x368]
00000000000fec28	mov	x0, x19
00000000000fec2c	blr	x8
00000000000fec30	b	0xfecf4
00000000000fec34	ldr	x0, [x19, #0x88]
00000000000fec38	mov	w8, #0x1b
00000000000fec3c	b	0xfece8
00000000000fec40	mov	x0, x21
00000000000fec44	mov	x1, x22
00000000000fec48	mov	w2, #0x48
00000000000fec4c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000fec50	b	0xfecf4
00000000000fec54	mov	w9, #0x1e
00000000000fec58	ldr	x0, [x19, #0x88]
00000000000fec5c	ldr	x8, [x0]
00000000000fec60	ldr	x8, [x8, x9, lsl #3]
00000000000fec64	add	x1, sp, #0x50
00000000000fec68	blr	x8
00000000000fec6c	b	0xfecf4
00000000000fec70	ldr	x0, [x19, #0x88]
00000000000fec74	ldr	d0, [x20, #0x98]
00000000000fec78	ldr	x8, [x0]
00000000000fec7c	ldr	x8, [x8, #0x48]
00000000000fec80	blr	x8
00000000000fec84	b	0xfecf4
00000000000fec88	add	x0, sp, #0x70
00000000000fec8c	add	x1, sp, #0x68
00000000000fec90	bl	__ZNSt3__15dequeIPK8DocScaleNS_9allocatorIS3_EEE9push_backERKS3_
00000000000fec94	ldr	x8, [x20, #0xe0]
00000000000fec98	cbz	x8, 0xfecf4
00000000000fec9c	str	x8, [sp, #0x68]
00000000000feca0	b	0xfecf4
00000000000feca4	ldp	x9, x8, [sp, #0x90]
00000000000feca8	sub	x8, x8, #0x1
00000000000fecac	ldr	x10, [sp, #0x78]
; ... (truncated 97 instructions)
```

### `DrawingCanvasPort::DrawText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&, double, DrawingCanvasPort::CoordSystem)`

- **符号原名**：`__ZN17DrawingCanvasPort8DrawTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs15PointTemplate3DIdEEdNS_11CoordSystemE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：218 行

```asm
00000000000fe388	sub	sp, sp, #0x90
00000000000fe38c	stp	d13, d12, [sp, #0x30]
00000000000fe390	stp	d11, d10, [sp, #0x40]
00000000000fe394	stp	d9, d8, [sp, #0x50]
00000000000fe398	stp	x22, x21, [sp, #0x60]
00000000000fe39c	stp	x20, x19, [sp, #0x70]
00000000000fe3a0	stp	x29, x30, [sp, #0x80]
00000000000fe3a4	add	x29, sp, #0x80
00000000000fe3a8	ldrb	w8, [x1, #0x17]
00000000000fe3ac	sxtb	w9, w8
00000000000fe3b0	ldr	x10, [x1, #0x8]
00000000000fe3b4	cmp	w9, #0x0
00000000000fe3b8	csel	x8, x10, x8, lt
00000000000fe3bc	cbz	x8, 0xfe678
00000000000fe3c0	mov	x22, x3
00000000000fe3c4	fmov	d9, d0
00000000000fe3c8	mov	x21, x2
00000000000fe3cc	mov	x20, x1
00000000000fe3d0	mov	x19, x0
00000000000fe3d4	ldr	x0, [x0, #0x88]
00000000000fe3d8	ldr	x8, [x0]
00000000000fe3dc	ldr	x8, [x8, #0x10]
00000000000fe3e0	blr	x8
00000000000fe3e4	cbz	w0, 0xfe678
00000000000fe3e8	add	x0, sp, #0x20
00000000000fe3ec	mov	x1, x19
00000000000fe3f0	mov	x2, x22
00000000000fe3f4	mov	w3, #0x0
00000000000fe3f8	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000fe3fc	mov	x0, x19
00000000000fe400	mov	x1, x22
00000000000fe404	bl	__ZNK17DrawingCanvasPort22GetScaleForCoordSystemENS_11CoordSystemE
00000000000fe408	fmov	d8, d0
00000000000fe40c	mov	x0, x19
00000000000fe410	bl	__ZNK10CwPortBase8GetScaleEv
00000000000fe414	adrp	x8, 1484 ; 0x6ca000
00000000000fe418	add	x8, x8, #0xb18
00000000000fe41c	ldr	d10, [x8]
00000000000fe420	fcmp	d10, #0.0
00000000000fe424	fmov	d0, #-0.50000000
00000000000fe428	fmov	d1, #0.50000000
00000000000fe42c	fcsel	d11, d1, d0, ge
00000000000fe430	ldr	d0, [x0, #0x8]
00000000000fe434	fcmp	d0, #0.0
00000000000fe438	fmov	d1, #1.00000000
00000000000fe43c	fcsel	d12, d1, d0, eq
00000000000fe440	ldr	x22, [x19, #0x88]
00000000000fe444	add	x0, x19, #0xc0
00000000000fe448	ldr	d0, [x19, #0xc8]
00000000000fe44c	fmul	d0, d8, d0
00000000000fe450	add	x8, sp, #0x8
00000000000fe454	bl	__ZN4Font12FontWithSizeERKS_d
00000000000fe458	ldr	x8, [x22]
00000000000fe45c	ldr	x8, [x8, #0x50]
00000000000fe460	add	x1, sp, #0x8
00000000000fe464	mov	x0, x22
00000000000fe468	blr	x8
00000000000fe46c	adrp	x8, 1165 ; 0x58b000
00000000000fe470	ldr	d0, [x8, #0x5e0]
00000000000fe474	fmul	d0, d9, d0
00000000000fe478	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000000fe47c	fmov	d2, d0
00000000000fe480	fmov	d0, d1
00000000000fe484	ldr	x0, [x19, #0x88]
00000000000fe488	fneg	d1, d2
00000000000fe48c	ldp	d4, d5, [x21]
00000000000fe490	ldr	x8, [x0]
00000000000fe494	ldr	x8, [x8, #0xf8]
00000000000fe498	fmov	d3, d0
00000000000fe49c	blr	x8
00000000000fe4a0	ldrb	w8, [x19, #0xd0]
00000000000fe4a4	tbz	w8, #0x4, 0xfe4d4
00000000000fe4a8	ldr	x21, [x19, #0x88]
00000000000fe4ac	add	x8, sp, #0x8
00000000000fe4b0	mov	x0, x19
00000000000fe4b4	bl	__ZNK10CwPortBase14GetShadowColorEv
00000000000fe4b8	ldr	x8, [x21]
00000000000fe4bc	ldr	x8, [x8, #0x128]
00000000000fe4c0	fmov	d0, #3.00000000
00000000000fe4c4	add	x1, sp, #0x8
00000000000fe4c8	mov	x0, x21
00000000000fe4cc	blr	x8
00000000000fe4d0	ldrb	w8, [x19, #0xd0]
00000000000fe4d4	fdiv	d0, d10, d12
00000000000fe4d8	fadd	d0, d11, d0
00000000000fe4dc	fcvtzs	w9, d0
00000000000fe4e0	scvtf	d10, w9
00000000000fe4e4	tbnz	w8, #0x3, 0xfe530
00000000000fe4e8	ldr	x21, [x19, #0x88]
00000000000fe4ec	add	x8, sp, #0x8
00000000000fe4f0	mov	x0, x19
00000000000fe4f4	bl	__ZNK10CwPortBase12GetForeColorEv
00000000000fe4f8	ldr	x8, [x21]
00000000000fe4fc	ldr	x8, [x8, #0xe8]
00000000000fe500	add	x1, sp, #0x8
00000000000fe504	mov	x0, x21
00000000000fe508	blr	x8
00000000000fe50c	ldr	x0, [x19, #0x88]
00000000000fe510	stp	xzr, xzr, [sp, #0x10]
00000000000fe514	str	xzr, [sp, #0x8]
00000000000fe518	ldr	x8, [x0]
00000000000fe51c	ldr	x8, [x8, #0x138]
00000000000fe520	add	x2, sp, #0x8
00000000000fe524	mov	x1, x20
00000000000fe528	blr	x8
00000000000fe52c	b	0xfe5a8
00000000000fe530	fmul	d0, d8, d10
00000000000fe534	ldr	d1, [x19, #0xc8]
00000000000fe538	fdiv	d1, d1, d10
00000000000fe53c	fmov	d2, #0.75000000
00000000000fe540	fmul	d2, d0, d2
00000000000fe544	fmov	d3, #18.00000000
00000000000fe548	fcmp	d1, d3
00000000000fe54c	fcsel	d9, d2, d0, mi
00000000000fe550	ldr	x21, [x19, #0x88]
00000000000fe554	add	x8, sp, #0x8
00000000000fe558	mov	x0, x19
00000000000fe55c	bl	__ZNK10CwPortBase12GetForeColorEv
00000000000fe560	ldr	x8, [x21]
00000000000fe564	ldr	x8, [x8, #0xf0]
00000000000fe568	add	x1, sp, #0x8
00000000000fe56c	mov	x0, x21
00000000000fe570	blr	x8
00000000000fe574	ldr	x0, [x19, #0x88]
00000000000fe578	ldr	x8, [x0]
00000000000fe57c	ldr	x8, [x8, #0x40]
00000000000fe580	fmov	d0, d9
00000000000fe584	blr	x8
00000000000fe588	ldr	x0, [x19, #0x88]
00000000000fe58c	stp	xzr, xzr, [sp, #0x10]
00000000000fe590	str	xzr, [sp, #0x8]
00000000000fe594	ldr	x8, [x0]
00000000000fe598	ldr	x8, [x8, #0x130]
00000000000fe59c	add	x2, sp, #0x8
00000000000fe5a0	mov	x1, x20
00000000000fe5a4	blr	x8
00000000000fe5a8	ldrb	w8, [x19, #0xd0]
00000000000fe5ac	tbz	w8, #0x2, 0xfe668
00000000000fe5b0	ldr	x21, [x19, #0x88]
00000000000fe5b4	add	x8, sp, #0x8
00000000000fe5b8	mov	x0, x19
00000000000fe5bc	bl	__ZNK10CwPortBase12GetForeColorEv
00000000000fe5c0	ldr	x8, [x21]
00000000000fe5c4	ldr	x8, [x8, #0xf0]
00000000000fe5c8	add	x1, sp, #0x8
00000000000fe5cc	mov	x0, x21
00000000000fe5d0	blr	x8
00000000000fe5d4	fmul	d9, d8, d10
00000000000fe5d8	ldr	x0, [x19, #0x88]
00000000000fe5dc	ldr	x8, [x0]
00000000000fe5e0	ldr	x8, [x8, #0x40]
00000000000fe5e4	fmov	d0, d9
00000000000fe5e8	blr	x8
00000000000fe5ec	ldr	x0, [x19, #0x88]
00000000000fe5f0	ldr	x8, [x0]
00000000000fe5f4	ldr	x8, [x8, #0x60]
00000000000fe5f8	blr	x8
00000000000fe5fc	fadd	d9, d9, d9
00000000000fe600	ldr	x0, [x19, #0x88]
00000000000fe604	str	xzr, [sp, #0x8]
00000000000fe608	str	d9, [sp, #0x10]
00000000000fe60c	str	xzr, [sp, #0x18]
00000000000fe610	ldr	x8, [x0]
00000000000fe614	ldr	x8, [x8, #0xa0]
00000000000fe618	add	x1, sp, #0x8
00000000000fe61c	blr	x8
00000000000fe620	ldr	x21, [x19, #0x88]
00000000000fe624	ldr	x8, [x19]
00000000000fe628	ldr	x8, [x8, #0x328]
00000000000fe62c	mov	x0, x19
00000000000fe630	mov	x1, x20
00000000000fe634	blr	x8
00000000000fe638	fmul	d0, d8, d0
00000000000fe63c	stp	d0, d9, [sp, #0x8]
00000000000fe640	str	xzr, [sp, #0x18]
00000000000fe644	ldr	x8, [x21]
00000000000fe648	ldr	x8, [x8, #0x90]
00000000000fe64c	add	x1, sp, #0x8
00000000000fe650	mov	x0, x21
00000000000fe654	blr	x8
00000000000fe658	ldr	x0, [x19, #0x88]
00000000000fe65c	ldr	x8, [x0]
00000000000fe660	ldr	x8, [x8, #0xa8]
00000000000fe664	blr	x8
00000000000fe668	ldr	x0, [sp, #0x28]
00000000000fe66c	ldr	x8, [x0]
00000000000fe670	ldr	x8, [x8, #0x368]
00000000000fe674	blr	x8
00000000000fe678	ldp	x29, x30, [sp, #0x80]
00000000000fe67c	ldp	x20, x19, [sp, #0x70]
00000000000fe680	ldp	x22, x21, [sp, #0x60]
00000000000fe684	ldp	d9, d8, [sp, #0x50]
00000000000fe688	ldp	d11, d10, [sp, #0x40]
00000000000fe68c	ldp	d13, d12, [sp, #0x30]
00000000000fe690	add	sp, sp, #0x90
00000000000fe694	ret
00000000000fe698	b	0xfe6d0
00000000000fe69c	b	0xfe6d0
00000000000fe6a0	b	0xfe6d0
00000000000fe6a4	b	0xfe6d0
00000000000fe6a8	b	0xfe6d0
00000000000fe6ac	bl	___clang_call_terminate
00000000000fe6b0	b	0xfe6d0
00000000000fe6b4	b	0xfe6d0
00000000000fe6b8	b	0xfe6d0
00000000000fe6bc	b	0xfe6d0
00000000000fe6c0	b	0xfe6d0
00000000000fe6c4	b	0xfe6d0
00000000000fe6c8	b	0xfe6d0
00000000000fe6cc	b	0xfe6d0
00000000000fe6d0	mov	x19, x0
00000000000fe6d4	ldr	x0, [sp, #0x28]
00000000000fe6d8	ldr	x8, [x0]
00000000000fe6dc	ldr	x8, [x8, #0x368]
00000000000fe6e0	blr	x8
00000000000fe6e4	mov	x0, x19
00000000000fe6e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000fe6ec	bl	___clang_call_terminate
```

### `DrawingCanvasPort::DrawBezierShadowAbs(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort19DrawBezierShadowAbsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEERKS4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
0000000000100438	sub	sp, sp, #0xb0
000000000010043c	stp	x22, x21, [sp, #0x80]
0000000000100440	stp	x20, x19, [sp, #0x90]
0000000000100444	stp	x29, x30, [sp, #0xa0]
0000000000100448	add	x29, sp, #0xa0
000000000010044c	mov	x21, x2
0000000000100450	mov	x20, x1
0000000000100454	mov	x19, x0
0000000000100458	ldr	x0, [x0, #0x88]
000000000010045c	ldr	x8, [x0]
0000000000100460	ldr	x8, [x8, #0x10]
0000000000100464	blr	x8
0000000000100468	cbz	w0, 0x100600
000000000010046c	ldr	d0, [x21]
0000000000100470	fcmp	d0, #0.0
0000000000100474	b.ne	0x100490
0000000000100478	ldr	d0, [x21, #0x8]
000000000010047c	fcmp	d0, #0.0
0000000000100480	b.ne	0x100490
0000000000100484	ldr	d0, [x21, #0x10]
0000000000100488	fcmp	d0, #0.0
000000000010048c	b.eq	0x100600
0000000000100490	ldr	x8, [x19]
0000000000100494	ldr	x8, [x8, #0x360]
0000000000100498	mov	x0, x19
000000000010049c	blr	x8
00000000001004a0	mov	x0, x19
00000000001004a4	bl	__ZNK10CwPortBase8GetScaleEv
00000000001004a8	mov	x1, x0
00000000001004ac	sub	x0, x29, #0x40
00000000001004b0	mov	x2, x20
00000000001004b4	bl	__ZN6CwPolyC1EPK8DocScaleRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS3_9allocatorIS7_EEEE
00000000001004b8	ldp	d0, d1, [x21]
00000000001004bc	fneg	d0, d0
00000000001004c0	fneg	d1, d1
00000000001004c4	sub	x0, x29, #0x40
00000000001004c8	bl	__ZN6CwPoly6OffsetEdd
00000000001004cc	mov	x0, x19
00000000001004d0	bl	__ZNK10CwPortBase8GetScaleEv
00000000001004d4	mov	x1, x0
00000000001004d8	add	x0, sp, #0x40
00000000001004dc	mov	x2, x20
00000000001004e0	bl	__ZN6CwPolyC1EPK8DocScaleRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS3_9allocatorIS7_EEEE
00000000001004e4	add	x8, sp, #0x20
00000000001004e8	add	x0, sp, #0x40
00000000001004ec	bl	__ZNK6CwPoly9GetBoundsEv
00000000001004f0	mov	x8, sp
00000000001004f4	sub	x0, x29, #0x40
00000000001004f8	bl	__ZNK6CwPoly9GetBoundsEv
00000000001004fc	add	x0, sp, #0x20
0000000000100500	mov	x1, sp
0000000000100504	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
0000000000100508	mov	x8, #-0x3fa7000000000000
000000000010050c	dup.2d	v0, x8
0000000000100510	ldp	q1, q2, [sp, #0x20]
0000000000100514	fadd.2d	v0, v1, v0
0000000000100518	mov	x8, #0x4059000000000000
000000000010051c	dup.2d	v1, x8
0000000000100520	fadd.2d	v1, v2, v1
0000000000100524	stp	q0, q1, [sp, #0x20]
0000000000100528	ldr	x0, [x19, #0x88]
000000000010052c	ldr	x8, [x0]
0000000000100530	ldr	x8, [x8, #0x60]
0000000000100534	blr	x8
0000000000100538	ldr	x8, [x19]
000000000010053c	ldr	x8, [x8, #0x78]
0000000000100540	add	x1, sp, #0x20
0000000000100544	mov	x0, x19
0000000000100548	blr	x8
000000000010054c	mov	x0, x19
0000000000100550	bl	__ZNK10CwPortBase8GetScaleEv
0000000000100554	mov	x2, x0
0000000000100558	mov	x0, x19
000000000010055c	mov	x1, x20
0000000000100560	bl	__ZN17DrawingCanvasPort28AddClosedBezierToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEERK8DocScale
0000000000100564	ldr	x0, [x19, #0x88]
0000000000100568	ldr	x8, [x0]
000000000010056c	ldr	x8, [x8, #0xd8]
0000000000100570	blr	x8
0000000000100574	ldr	x20, [x19, #0x88]
0000000000100578	mov	x8, sp
000000000010057c	mov	x0, x19
0000000000100580	bl	__ZNK10CwPortBase14GetShadowColorEv
0000000000100584	ldr	x8, [x20]
0000000000100588	ldr	x8, [x8, #0xe8]
000000000010058c	mov	x1, sp
0000000000100590	mov	x0, x20
0000000000100594	blr	x8
0000000000100598	ldr	x0, [x19, #0x88]
000000000010059c	ldr	x8, [x0]
00000000001005a0	ldr	x8, [x8, #0x60]
00000000001005a4	blr	x8
00000000001005a8	mov	x0, x19
00000000001005ac	bl	__ZNK10CwPortBase8GetScaleEv
00000000001005b0	mov	x2, x0
00000000001005b4	sub	x1, x29, #0x40
00000000001005b8	mov	x0, x19
00000000001005bc	bl	__ZN17DrawingCanvasPort28AddClosedBezierToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEERK8DocScale
00000000001005c0	ldr	x0, [x19, #0x88]
00000000001005c4	ldr	x8, [x0]
00000000001005c8	ldr	x8, [x8, #0xb0]
00000000001005cc	blr	x8
00000000001005d0	ldr	x0, [sp, #0x40]
00000000001005d4	cbz	x0, 0x1005e0
00000000001005d8	str	x0, [sp, #0x48]
00000000001005dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001005e0	ldur	x0, [x29, #-0x40]
00000000001005e4	cbz	x0, 0x1005f0
00000000001005e8	stur	x0, [x29, #-0x38]
00000000001005ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001005f0	ldr	x8, [x19]
00000000001005f4	ldr	x8, [x8, #0x368]
00000000001005f8	mov	x0, x19
00000000001005fc	blr	x8
0000000000100600	ldp	x29, x30, [sp, #0xa0]
0000000000100604	ldp	x20, x19, [sp, #0x90]
0000000000100608	ldp	x22, x21, [sp, #0x80]
000000000010060c	add	sp, sp, #0xb0
0000000000100610	ret
0000000000100614	bl	___clang_call_terminate
0000000000100618	b	0x100624
000000000010061c	b	0x100634
0000000000100620	b	0x100634
0000000000100624	mov	x20, x0
0000000000100628	b	0x100648
000000000010062c	mov	x20, x0
0000000000100630	b	0x100658
0000000000100634	mov	x20, x0
0000000000100638	ldr	x0, [sp, #0x40]
000000000010063c	cbz	x0, 0x100648
0000000000100640	str	x0, [sp, #0x48]
0000000000100644	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000100648	ldur	x0, [x29, #-0x40]
000000000010064c	cbz	x0, 0x100658
0000000000100650	stur	x0, [x29, #-0x38]
0000000000100654	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000100658	ldr	x8, [x19]
000000000010065c	ldr	x8, [x8, #0x368]
0000000000100660	mov	x0, x19
0000000000100664	blr	x8
0000000000100668	mov	x0, x20
000000000010066c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000100670	bl	___clang_call_terminate
```

### `DrawingCanvasPort::AddBezierToCurrentPathWithSmoothCorners(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort39AddBezierToCurrentPathWithSmoothCornersERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
0000000000100138	sub	sp, sp, #0x70
000000000010013c	stp	x24, x23, [sp, #0x30]
0000000000100140	stp	x22, x21, [sp, #0x40]
0000000000100144	stp	x20, x19, [sp, #0x50]
0000000000100148	stp	x29, x30, [sp, #0x60]
000000000010014c	add	x29, sp, #0x60
0000000000100150	mov	x20, x1
0000000000100154	ldp	x1, x8, [x1]
0000000000100158	sub	x8, x8, x1
000000000010015c	asr	x8, x8, #3
0000000000100160	mov	x9, #-0x5555555555555556
0000000000100164	movk	x9, #0xaaab
0000000000100168	mul	x8, x8, x9
000000000010016c	cmp	x8, #0x5
0000000000100170	b.ls	0x100234
0000000000100174	and	x8, x8, #0x3
0000000000100178	cmp	x8, #0x2
000000000010017c	b.ne	0x100298
0000000000100180	mov	x19, x0
0000000000100184	ldr	x0, [x0, #0x88]
0000000000100188	ldr	x8, [x0]
000000000010018c	ldr	x8, [x8, #0xa0]
0000000000100190	blr	x8
0000000000100194	ldp	x9, x8, [x20]
0000000000100198	sub	x9, x8, x9
000000000010019c	asr	x9, x9, #3
00000000001001a0	mov	x10, #-0x5555555555555556
00000000001001a4	movk	x10, #0xaaab
00000000001001a8	mov	x11, #-0x2
00000000001001ac	madd	x21, x9, x10, x11
00000000001001b0	cbz	x21, 0x10020c
00000000001001b4	mov	w22, #0x1
00000000001001b8	mov	w23, #0x60
00000000001001bc	ldr	x0, [x19, #0x88]
00000000001001c0	ldr	x8, [x20]
00000000001001c4	add	x8, x8, x23
00000000001001c8	sub	x1, x8, #0x48
00000000001001cc	ldr	x8, [x0]
00000000001001d0	ldr	x8, [x8, #0x90]
00000000001001d4	blr	x8
00000000001001d8	ldr	x0, [x19, #0x88]
00000000001001dc	ldr	x8, [x20]
00000000001001e0	add	x3, x8, x23
00000000001001e4	sub	x1, x3, #0x30
00000000001001e8	sub	x2, x3, #0x18
00000000001001ec	ldr	x8, [x0]
00000000001001f0	ldr	x8, [x8, #0x98]
00000000001001f4	blr	x8
00000000001001f8	add	x22, x22, #0x4
00000000001001fc	add	x23, x23, #0x60
0000000000100200	cmp	x22, x21
0000000000100204	b.ls	0x1001bc
0000000000100208	ldr	x8, [x20, #0x8]
000000000010020c	ldr	x0, [x19, #0x88]
0000000000100210	sub	x1, x8, #0x18
0000000000100214	ldr	x8, [x0]
0000000000100218	ldr	x2, [x8, #0x90]
000000000010021c	ldp	x29, x30, [sp, #0x60]
0000000000100220	ldp	x20, x19, [sp, #0x50]
0000000000100224	ldp	x22, x21, [sp, #0x40]
0000000000100228	ldp	x24, x23, [sp, #0x30]
000000000010022c	add	sp, sp, #0x70
0000000000100230	br	x2
0000000000100234	mov	w0, #0x20
0000000000100238	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000010023c	mov	x19, x0
0000000000100240	adrp	x1, 1304 ; 0x618000
0000000000100244	add	x1, x1, #0x98b ; literal pool for: "points.size() >= 6"
0000000000100248	add	x0, sp, #0x18
000000000010024c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000100250	adrp	x1, 1304 ; 0x618000
0000000000100254	add	x1, x1, #0x877 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/DrawingCanvasPort.cpp"
0000000000100258	mov	x0, sp
000000000010025c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000100260	mov	w21, #0x1
0000000000100264	add	x1, sp, #0x18
0000000000100268	mov	x2, sp
000000000010026c	mov	x0, x19
0000000000100270	mov	w3, #0x532
0000000000100274	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000100278	mov	w21, #0x0
000000000010027c	adrp	x1, 1402 ; 0x67a000
0000000000100280	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000100284	adrp	x2, 1401 ; 0x679000
0000000000100288	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000010028c	mov	x0, x19
0000000000100290	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000100294	b	0x1002f8
0000000000100298	mov	w0, #0x20
000000000010029c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001002a0	mov	x19, x0
00000000001002a4	adrp	x1, 1304 ; 0x618000
00000000001002a8	add	x1, x1, #0x99e ; literal pool for: "(points.size() % 4) == 2"
00000000001002ac	add	x0, sp, #0x18
00000000001002b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001002b4	adrp	x1, 1304 ; 0x618000
00000000001002b8	add	x1, x1, #0x877 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/DrawingCanvasPort.cpp"
00000000001002bc	mov	x0, sp
00000000001002c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001002c4	mov	w21, #0x1
00000000001002c8	add	x1, sp, #0x18
00000000001002cc	mov	x2, sp
00000000001002d0	mov	x0, x19
00000000001002d4	mov	w3, #0x533
00000000001002d8	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000001002dc	mov	w21, #0x0
00000000001002e0	adrp	x1, 1402 ; 0x67a000
00000000001002e4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000001002e8	adrp	x2, 1401 ; 0x679000
00000000001002ec	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000001002f0	mov	x0, x19
00000000001002f4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001002f8	brk	#0x1
00000000001002fc	b	0x100304
0000000000100300	b	0x100330
0000000000100304	mov	x20, x0
0000000000100308	ldrsb	w8, [sp, #0x17]
000000000010030c	tbz	w8, #0x1f, 0x100318
0000000000100310	ldr	x0, [sp]
0000000000100314	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000100318	ldrsb	w8, [sp, #0x2f]
000000000010031c	tbz	w8, #0x1f, 0x100328
0000000000100320	ldr	x0, [sp, #0x18]
0000000000100324	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000100328	tbnz	w21, #0x0, 0x100350
000000000010032c	b	0x100358
0000000000100330	mov	x20, x0
0000000000100334	ldrsb	w8, [sp, #0x2f]
0000000000100338	tbz	w8, #0x1f, 0x100350
000000000010033c	ldr	x0, [sp, #0x18]
0000000000100340	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000100344	b	0x100350
0000000000100348	b	0x10034c
000000000010034c	mov	x20, x0
0000000000100350	mov	x0, x19
0000000000100354	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000100358	mov	x0, x20
000000000010035c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::AddClosedBezierToCurrentPath(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, DocScale const&)`

- **符号原名**：`__ZN17DrawingCanvasPort28AddClosedBezierToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEERK8DocScale`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：128 行

```asm
0000000000100674	sub	sp, sp, #0xc0
0000000000100678	stp	d13, d12, [sp, #0x50]
000000000010067c	stp	d11, d10, [sp, #0x60]
0000000000100680	stp	d9, d8, [sp, #0x70]
0000000000100684	stp	x24, x23, [sp, #0x80]
0000000000100688	stp	x22, x21, [sp, #0x90]
000000000010068c	stp	x20, x19, [sp, #0xa0]
0000000000100690	stp	x29, x30, [sp, #0xb0]
0000000000100694	add	x29, sp, #0xb0
0000000000100698	mov	x19, x2
000000000010069c	mov	x21, x1
00000000001006a0	mov	x20, x0
00000000001006a4	ldr	x8, [x1]
00000000001006a8	ldp	d0, d8, [x8, #0x18]
00000000001006ac	ldr	x22, [x0, #0x88]
00000000001006b0	mov	x0, x2
00000000001006b4	bl	__ZNK8DocScale18InternToPortXCoordEd
00000000001006b8	fmov	d9, d0
00000000001006bc	mov	x0, x19
00000000001006c0	fmov	d0, d8
00000000001006c4	bl	__ZNK8DocScale18InternToPortYCoordEd
00000000001006c8	stp	d9, d0, [sp, #0x38]
00000000001006cc	str	xzr, [sp, #0x48]
00000000001006d0	ldr	x8, [x22]
00000000001006d4	ldr	x8, [x8, #0xa0]
00000000001006d8	add	x1, sp, #0x38
00000000001006dc	mov	x0, x22
00000000001006e0	blr	x8
00000000001006e4	ldp	x10, x8, [x21]
00000000001006e8	add	x9, x10, #0x30
00000000001006ec	cmp	x9, x8
00000000001006f0	b.eq	0x1007bc
00000000001006f4	mov	x23, x9
00000000001006f8	add	x9, x9, #0x18
00000000001006fc	cmp	x9, x8
0000000000100700	add	x24, x9, #0x18
0000000000100704	ccmp	x24, x8, #0x4, ne
0000000000100708	b.eq	0x1007b4
000000000010070c	ldp	d0, d8, [x23]
0000000000100710	ldp	d10, d9, [x23, #0x18]
0000000000100714	ldp	d11, d12, [x23, #0x30]
0000000000100718	ldr	x22, [x20, #0x88]
000000000010071c	mov	x0, x19
0000000000100720	bl	__ZNK8DocScale18InternToPortXCoordEd
0000000000100724	fmov	d13, d0
0000000000100728	mov	x0, x19
000000000010072c	fmov	d0, d8
0000000000100730	bl	__ZNK8DocScale18InternToPortYCoordEd
0000000000100734	stp	d13, d0, [sp, #0x38]
0000000000100738	str	xzr, [sp, #0x48]
000000000010073c	mov	x0, x19
0000000000100740	fmov	d0, d10
0000000000100744	bl	__ZNK8DocScale18InternToPortXCoordEd
0000000000100748	fmov	d8, d0
000000000010074c	mov	x0, x19
0000000000100750	fmov	d0, d9
0000000000100754	bl	__ZNK8DocScale18InternToPortYCoordEd
0000000000100758	stp	d8, d0, [sp, #0x20]
000000000010075c	str	xzr, [sp, #0x30]
0000000000100760	mov	x0, x19
0000000000100764	fmov	d0, d11
0000000000100768	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000010076c	fmov	d8, d0
0000000000100770	mov	x0, x19
0000000000100774	fmov	d0, d12
0000000000100778	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000010077c	stp	d8, d0, [sp, #0x8]
0000000000100780	str	xzr, [sp, #0x18]
0000000000100784	ldr	x8, [x22]
0000000000100788	ldr	x8, [x8, #0x98]
000000000010078c	add	x1, sp, #0x38
0000000000100790	add	x2, sp, #0x20
0000000000100794	add	x3, sp, #0x8
0000000000100798	mov	x0, x22
000000000010079c	blr	x8
00000000001007a0	ldr	x8, [x21, #0x8]
00000000001007a4	add	x9, x24, #0x18
00000000001007a8	cmp	x9, x8
00000000001007ac	b.ne	0x1006f4
00000000001007b0	add	x8, x23, #0x48
00000000001007b4	ldr	x10, [x21]
00000000001007b8	mov	x9, x8
00000000001007bc	ldp	d0, d8, [x9, #-0x18]
00000000001007c0	ldp	d9, d10, [x10]
00000000001007c4	ldp	d11, d12, [x10, #0x18]
00000000001007c8	ldr	x20, [x20, #0x88]
00000000001007cc	mov	x0, x19
00000000001007d0	bl	__ZNK8DocScale18InternToPortXCoordEd
00000000001007d4	fmov	d13, d0
00000000001007d8	mov	x0, x19
00000000001007dc	fmov	d0, d8
00000000001007e0	bl	__ZNK8DocScale18InternToPortYCoordEd
00000000001007e4	stp	d13, d0, [sp, #0x38]
00000000001007e8	str	xzr, [sp, #0x48]
00000000001007ec	mov	x0, x19
00000000001007f0	fmov	d0, d9
00000000001007f4	bl	__ZNK8DocScale18InternToPortXCoordEd
00000000001007f8	fmov	d8, d0
00000000001007fc	mov	x0, x19
0000000000100800	fmov	d0, d10
0000000000100804	bl	__ZNK8DocScale18InternToPortYCoordEd
0000000000100808	stp	d8, d0, [sp, #0x20]
000000000010080c	str	xzr, [sp, #0x30]
0000000000100810	mov	x0, x19
0000000000100814	fmov	d0, d11
0000000000100818	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000010081c	fmov	d8, d0
0000000000100820	mov	x0, x19
0000000000100824	fmov	d0, d12
0000000000100828	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000010082c	stp	d8, d0, [sp, #0x8]
0000000000100830	str	xzr, [sp, #0x18]
0000000000100834	ldr	x8, [x20]
0000000000100838	ldr	x8, [x8, #0x98]
000000000010083c	add	x1, sp, #0x38
0000000000100840	add	x2, sp, #0x20
0000000000100844	add	x3, sp, #0x8
0000000000100848	mov	x0, x20
000000000010084c	blr	x8
0000000000100850	ldp	x29, x30, [sp, #0xb0]
0000000000100854	ldp	x20, x19, [sp, #0xa0]
0000000000100858	ldp	x22, x21, [sp, #0x90]
000000000010085c	ldp	x24, x23, [sp, #0x80]
0000000000100860	ldp	d9, d8, [sp, #0x70]
0000000000100864	ldp	d11, d10, [sp, #0x60]
0000000000100868	ldp	d13, d12, [sp, #0x50]
000000000010086c	add	sp, sp, #0xc0
0000000000100870	ret
```

### `DrawingCanvasPort::AddBezierSplineToPath(BezierSpline const&)`

- **符号原名**：`__ZN17DrawingCanvasPort21AddBezierSplineToPathERK12BezierSpline`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
00000000000fdebc	sub	sp, sp, #0x90
00000000000fdec0	stp	x22, x21, [sp, #0x60]
00000000000fdec4	stp	x20, x19, [sp, #0x70]
00000000000fdec8	stp	x29, x30, [sp, #0x80]
00000000000fdecc	add	x29, sp, #0x80
00000000000fded0	mov	x20, x1
00000000000fded4	mov	x19, x0
00000000000fded8	ldr	x0, [x0, #0x88]
00000000000fdedc	ldr	x8, [x0]
00000000000fdee0	ldr	x8, [x8, #0x10]
00000000000fdee4	blr	x8
00000000000fdee8	cbz	w0, 0xfdf5c
00000000000fdeec	mov	x0, x20
00000000000fdef0	bl	__ZNK12BezierSpline7IsValidEv
00000000000fdef4	tbz	w0, #0x0, 0xfdf70
00000000000fdef8	add	x0, sp, #0x8
00000000000fdefc	mov	x1, x19
00000000000fdf00	bl	__ZN12_GLOBAL__N_122InternCoordSystemSetupC1ER17DrawingCanvasPort
00000000000fdf04	mov	x0, x20
00000000000fdf08	bl	__ZNK12BezierSpline9GetCurvesEv
00000000000fdf0c	mov	x20, x0
00000000000fdf10	ldr	x0, [x19, #0x88]
00000000000fdf14	ldr	x1, [x20]
00000000000fdf18	ldr	x8, [x0]
00000000000fdf1c	ldr	x8, [x8, #0xa0]
00000000000fdf20	blr	x8
00000000000fdf24	ldp	x21, x20, [x20]
00000000000fdf28	cmp	x21, x20
00000000000fdf2c	b.eq	0xfdf54
00000000000fdf30	ldr	x0, [x19, #0x88]
00000000000fdf34	add	x1, x21, #0x18
00000000000fdf38	add	x2, x21, #0x30
00000000000fdf3c	add	x3, x21, #0x48
00000000000fdf40	ldr	x8, [x0]
00000000000fdf44	ldr	x8, [x8, #0x98]
00000000000fdf48	blr	x8
00000000000fdf4c	add	x21, x21, #0x60
00000000000fdf50	b	0xfdf28
00000000000fdf54	add	x0, sp, #0x8
00000000000fdf58	bl	__ZN13DrawingCanvas19TransformStateSaverD1Ev
00000000000fdf5c	ldp	x29, x30, [sp, #0x80]
00000000000fdf60	ldp	x20, x19, [sp, #0x70]
00000000000fdf64	ldp	x22, x21, [sp, #0x60]
00000000000fdf68	add	sp, sp, #0x90
00000000000fdf6c	ret
00000000000fdf70	mov	w0, #0x20
00000000000fdf74	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000fdf78	mov	x19, x0
00000000000fdf7c	adrp	x1, 1307 ; 0x618000
00000000000fdf80	add	x1, x1, #0x866 ; literal pool for: "spline.IsValid()"
00000000000fdf84	add	x0, sp, #0x8
00000000000fdf88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000fdf8c	adrp	x1, 1307 ; 0x618000
00000000000fdf90	add	x1, x1, #0x877 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/DrawingCanvasPort.cpp"
00000000000fdf94	sub	x0, x29, #0x38
00000000000fdf98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000fdf9c	mov	w21, #0x1
00000000000fdfa0	add	x1, sp, #0x8
00000000000fdfa4	sub	x2, x29, #0x38
00000000000fdfa8	mov	x0, x19
00000000000fdfac	mov	w3, #0xb9
00000000000fdfb0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000fdfb4	mov	w21, #0x0
00000000000fdfb8	adrp	x1, 1405 ; 0x67a000
00000000000fdfbc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000fdfc0	adrp	x2, 1404 ; 0x679000
00000000000fdfc4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000fdfc8	mov	x0, x19
00000000000fdfcc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000fdfd0	brk	#0x1
00000000000fdfd4	mov	x20, x0
00000000000fdfd8	ldursb	w8, [x29, #-0x21]
00000000000fdfdc	tbz	w8, #0x1f, 0xfdfe8
00000000000fdfe0	ldur	x0, [x29, #-0x38]
00000000000fdfe4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fdfe8	ldrsb	w8, [sp, #0x1f]
00000000000fdfec	tbz	w8, #0x1f, 0xfe000
00000000000fdff0	ldr	x0, [sp, #0x8]
00000000000fdff4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fdff8	tbnz	w21, #0x0, 0xfe024
00000000000fdffc	b	0xfe040
00000000000fe000	cbnz	w21, 0xfe024
00000000000fe004	b	0xfe040
00000000000fe008	mov	x20, x0
00000000000fe00c	ldrsb	w8, [sp, #0x1f]
00000000000fe010	tbz	w8, #0x1f, 0xfe024
00000000000fe014	ldr	x0, [sp, #0x8]
00000000000fe018	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fe01c	b	0xfe024
00000000000fe020	mov	x20, x0
00000000000fe024	mov	x0, x19
00000000000fe028	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000fe02c	b	0xfe040
00000000000fe030	b	0xfe034
00000000000fe034	mov	x20, x0
00000000000fe038	add	x0, sp, #0x8
00000000000fe03c	bl	__ZN13DrawingCanvas19TransformStateSaverD1Ev
00000000000fe040	mov	x0, x20
00000000000fe044	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::ShadowOval(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort10ShadowOvalERKN2cs12RectTemplateIdEERKNS0_15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
00000000000ff4dc	sub	sp, sp, #0x90
00000000000ff4e0	stp	x22, x21, [sp, #0x60]
00000000000ff4e4	stp	x20, x19, [sp, #0x70]
00000000000ff4e8	stp	x29, x30, [sp, #0x80]
00000000000ff4ec	add	x29, sp, #0x80
00000000000ff4f0	mov	x21, x2
00000000000ff4f4	mov	x20, x1
00000000000ff4f8	mov	x19, x0
00000000000ff4fc	ldr	x0, [x0, #0x88]
00000000000ff500	ldr	x8, [x0]
00000000000ff504	ldr	x8, [x8, #0x10]
00000000000ff508	blr	x8
00000000000ff50c	cbz	w0, 0xff62c
00000000000ff510	sub	x0, x29, #0x30
00000000000ff514	mov	x1, x19
00000000000ff518	mov	w2, #0x0
00000000000ff51c	mov	w3, #0x0
00000000000ff520	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff524	ldp	d0, d1, [x20]
00000000000ff528	ldp	d2, d3, [x20, #0x10]
00000000000ff52c	ldp	d4, d5, [x21]
00000000000ff530	fsub	d6, d1, d4
00000000000ff534	fsub	d7, d0, d5
00000000000ff538	stp	d7, d6, [sp, #0x30]
00000000000ff53c	fsub	d4, d3, d4
00000000000ff540	fsub	d5, d2, d5
00000000000ff544	stp	d5, d4, [sp, #0x40]
00000000000ff548	stp	d0, d1, [sp, #0x10]
00000000000ff54c	stp	d2, d3, [sp, #0x20]
00000000000ff550	add	x0, sp, #0x10
00000000000ff554	add	x1, sp, #0x30
00000000000ff558	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
00000000000ff55c	mov	x8, #-0x3fa7000000000000
00000000000ff560	dup.2d	v0, x8
00000000000ff564	ldp	q1, q2, [sp, #0x10]
00000000000ff568	fadd.2d	v0, v1, v0
00000000000ff56c	mov	x8, #0x4059000000000000
00000000000ff570	dup.2d	v1, x8
00000000000ff574	fadd.2d	v1, v2, v1
00000000000ff578	stp	q0, q1, [sp, #0x10]
00000000000ff57c	ldr	x0, [x19, #0x88]
00000000000ff580	ldr	x8, [x0]
00000000000ff584	ldr	x8, [x8, #0x60]
00000000000ff588	blr	x8
00000000000ff58c	ldr	x0, [x19, #0x88]
00000000000ff590	ldr	x8, [x0]
00000000000ff594	ldr	x8, [x8, #0x70]
00000000000ff598	add	x1, sp, #0x10
00000000000ff59c	blr	x8
00000000000ff5a0	ldr	x0, [x19, #0x88]
00000000000ff5a4	ldr	x8, [x0]
00000000000ff5a8	ldr	x8, [x8, #0x80]
00000000000ff5ac	mov	x1, x20
00000000000ff5b0	blr	x8
00000000000ff5b4	ldr	x0, [x19, #0x88]
00000000000ff5b8	ldr	x8, [x0]
00000000000ff5bc	ldr	x8, [x8, #0xd8]
00000000000ff5c0	blr	x8
00000000000ff5c4	ldr	x20, [x19, #0x88]
00000000000ff5c8	mov	x8, sp
00000000000ff5cc	mov	x0, x19
00000000000ff5d0	bl	__ZNK10CwPortBase14GetShadowColorEv
00000000000ff5d4	ldr	x8, [x20]
00000000000ff5d8	ldr	x8, [x8, #0xe8]
00000000000ff5dc	mov	x1, sp
00000000000ff5e0	mov	x0, x20
00000000000ff5e4	blr	x8
00000000000ff5e8	ldr	x0, [x19, #0x88]
00000000000ff5ec	ldr	x8, [x0]
00000000000ff5f0	ldr	x8, [x8, #0x60]
00000000000ff5f4	blr	x8
00000000000ff5f8	ldr	x0, [x19, #0x88]
00000000000ff5fc	ldr	x8, [x0]
00000000000ff600	ldr	x8, [x8, #0x80]
00000000000ff604	add	x1, sp, #0x30
00000000000ff608	blr	x8
00000000000ff60c	ldr	x0, [x19, #0x88]
00000000000ff610	ldr	x8, [x0]
00000000000ff614	ldr	x8, [x8, #0xb0]
00000000000ff618	blr	x8
00000000000ff61c	ldur	x0, [x29, #-0x28]
00000000000ff620	ldr	x8, [x0]
00000000000ff624	ldr	x8, [x8, #0x368]
00000000000ff628	blr	x8
00000000000ff62c	ldp	x29, x30, [sp, #0x80]
00000000000ff630	ldp	x20, x19, [sp, #0x70]
00000000000ff634	ldp	x22, x21, [sp, #0x60]
00000000000ff638	add	sp, sp, #0x90
00000000000ff63c	ret
00000000000ff640	bl	___clang_call_terminate
00000000000ff644	b	0xff648
00000000000ff648	mov	x19, x0
00000000000ff64c	ldur	x0, [x29, #-0x28]
00000000000ff650	ldr	x8, [x0]
00000000000ff654	ldr	x8, [x8, #0x368]
00000000000ff658	blr	x8
00000000000ff65c	mov	x0, x19
00000000000ff660	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff664	bl	___clang_call_terminate
```

### `DrawingCanvasPort::ClipAndHighlightPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, cs::RectTemplate<int>&, bool)`

- **符号原名**：`__ZN17DrawingCanvasPort26ClipAndHighlightPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEERN2cs12RectTemplateIiEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：91 行

```asm
00000000000fee84	sub	sp, sp, #0x70
00000000000fee88	stp	x22, x21, [sp, #0x40]
00000000000fee8c	stp	x20, x19, [sp, #0x50]
00000000000fee90	stp	x29, x30, [sp, #0x60]
00000000000fee94	add	x29, sp, #0x60
00000000000fee98	mov	x22, x3
00000000000fee9c	mov	x21, x2
00000000000feea0	mov	x20, x1
00000000000feea4	mov	x19, x0
00000000000feea8	ldr	x0, [x0, #0x88]
00000000000feeac	ldr	x8, [x0]
00000000000feeb0	ldr	x8, [x8, #0x10]
00000000000feeb4	blr	x8
00000000000feeb8	cbz	w0, 0xfeee0
00000000000feebc	mov	x0, x19
00000000000feec0	mov	x1, x20
00000000000feec4	mov	x2, x21
00000000000feec8	mov	x3, x22
00000000000feecc	ldp	x29, x30, [sp, #0x60]
00000000000feed0	ldp	x20, x19, [sp, #0x50]
00000000000feed4	ldp	x22, x21, [sp, #0x40]
00000000000feed8	add	sp, sp, #0x70
00000000000feedc	b	__ZN10CwPortBase26ClipAndHighlightPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEERN2cs12RectTemplateIiEEb
00000000000feee0	ldp	x1, x2, [x20]
00000000000feee4	cmp	x1, x2
00000000000feee8	b.eq	0xfefc4
00000000000feeec	stp	xzr, xzr, [sp, #0x18]
00000000000feef0	str	xzr, [sp, #0x28]
00000000000feef4	sub	x8, x2, x1
00000000000feef8	asr	x8, x8, #3
00000000000feefc	mov	x9, #0xc235
00000000000fef00	movk	x9, #0x4f72, lsl #16
00000000000fef04	movk	x9, #0x2c23, lsl #32
00000000000fef08	movk	x9, #0x34f7, lsl #48
00000000000fef0c	mul	x3, x8, x9
00000000000fef10	add	x0, sp, #0x18
00000000000fef14	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000000fef18	ldr	q0, [x21]
00000000000fef1c	stur	q0, [sp, #0x30]
00000000000fef20	ldp	x8, x9, [x19, #0xe0]
00000000000fef24	cmp	x8, x9
00000000000fef28	b.hs	0xfef68
00000000000fef2c	stp	xzr, xzr, [x8, #0x8]
00000000000fef30	str	xzr, [x8]
00000000000fef34	ldr	x9, [sp, #0x18]
00000000000fef38	str	x9, [x8]
00000000000fef3c	ldr	x9, [sp, #0x20]
00000000000fef40	str	x9, [x8, #0x8]
00000000000fef44	ldr	x9, [sp, #0x28]
00000000000fef48	str	x9, [x8, #0x10]
00000000000fef4c	stp	xzr, xzr, [sp, #0x18]
00000000000fef50	str	xzr, [sp, #0x28]
00000000000fef54	ldur	q0, [sp, #0x30]
00000000000fef58	stur	q0, [x8, #0x18]
00000000000fef5c	add	x8, x8, #0x28
00000000000fef60	str	x8, [x19, #0xe0]
00000000000fef64	b	0xfef78
00000000000fef68	add	x0, x19, #0xd8
00000000000fef6c	add	x21, sp, #0x18
00000000000fef70	add	x1, sp, #0x18
00000000000fef74	bl	__ZNSt3__16vectorINS_4pairINS0_I16GraphicPrimitiveNS_9allocatorIS2_EEEEN2cs12RectTemplateIiEEEENS3_IS9_EEE21__push_back_slow_pathIS9_EEvOT_
00000000000fef78	add	x8, sp, #0x18
00000000000fef7c	str	x8, [sp, #0x8]
00000000000fef80	add	x0, sp, #0x8
00000000000fef84	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000fef88	mov	x0, x19
00000000000fef8c	bl	__ZNK10CwPortBase8GetScaleEv
00000000000fef90	mov	x21, x0
00000000000fef94	add	x8, sp, #0x18
00000000000fef98	mov	x0, x20
00000000000fef9c	bl	__Z33CalculateBoundingRectangleForListRKNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEEE
00000000000fefa0	add	x8, sp, #0x8
00000000000fefa4	add	x1, sp, #0x18
00000000000fefa8	mov	x0, x21
00000000000fefac	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000000fefb0	ldr	x8, [x19]
00000000000fefb4	ldr	x8, [x8, #0xb0]
00000000000fefb8	add	x1, sp, #0x8
00000000000fefbc	mov	x0, x19
00000000000fefc0	blr	x8
00000000000fefc4	ldp	x29, x30, [sp, #0x60]
00000000000fefc8	ldp	x20, x19, [sp, #0x50]
00000000000fefcc	ldp	x22, x21, [sp, #0x40]
00000000000fefd0	add	sp, sp, #0x70
00000000000fefd4	ret
00000000000fefd8	mov	x19, x0
00000000000fefdc	str	x21, [sp, #0x8]
00000000000fefe0	add	x0, sp, #0x8
00000000000fefe4	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000fefe8	mov	x0, x19
00000000000fefec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::AddPolygonToCurrentPath(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort23AddPolygonToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000000fdcfc	sub	sp, sp, #0x60
00000000000fdd00	stp	x22, x21, [sp, #0x30]
00000000000fdd04	stp	x20, x19, [sp, #0x40]
00000000000fdd08	stp	x29, x30, [sp, #0x50]
00000000000fdd0c	add	x29, sp, #0x50
00000000000fdd10	mov	x19, x1
00000000000fdd14	mov	x20, x0
00000000000fdd18	ldr	x0, [x0, #0x88]
00000000000fdd1c	ldr	x8, [x0]
00000000000fdd20	ldr	x8, [x8, #0x10]
00000000000fdd24	blr	x8
00000000000fdd28	cbz	w0, 0xfdd6c
00000000000fdd2c	ldp	x21, x8, [x19]
00000000000fdd30	cmp	x8, x21
00000000000fdd34	b.eq	0xfdd80
00000000000fdd38	ldr	x0, [x20, #0x88]
00000000000fdd3c	ldr	x8, [x0]
00000000000fdd40	ldr	x8, [x8, #0xa0]
00000000000fdd44	mov	x1, x21
00000000000fdd48	blr	x8
00000000000fdd4c	add	x21, x21, #0x18
00000000000fdd50	ldr	x8, [x19, #0x8]
00000000000fdd54	cmp	x21, x8
00000000000fdd58	b.eq	0xfdd6c
00000000000fdd5c	ldr	x0, [x20, #0x88]
00000000000fdd60	ldr	x8, [x0]
00000000000fdd64	ldr	x8, [x8, #0x90]
00000000000fdd68	b	0xfdd44
00000000000fdd6c	ldp	x29, x30, [sp, #0x50]
00000000000fdd70	ldp	x20, x19, [sp, #0x40]
00000000000fdd74	ldp	x22, x21, [sp, #0x30]
00000000000fdd78	add	sp, sp, #0x60
00000000000fdd7c	ret
00000000000fdd80	mov	w0, #0x20
00000000000fdd84	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000fdd88	mov	x19, x0
00000000000fdd8c	adrp	x1, 1307 ; 0x618000
00000000000fdd90	add	x1, x1, #0x972 ; literal pool for: "points.size() > 0"
00000000000fdd94	add	x0, sp, #0x18
00000000000fdd98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000fdd9c	adrp	x1, 1307 ; 0x618000
00000000000fdda0	add	x1, x1, #0x877 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/DrawingCanvasPort.cpp"
00000000000fdda4	mov	x0, sp
00000000000fdda8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000fddac	mov	w21, #0x1
00000000000fddb0	add	x1, sp, #0x18
00000000000fddb4	mov	x2, sp
00000000000fddb8	mov	x0, x19
00000000000fddbc	mov	w3, #0x3a1
00000000000fddc0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000000fddc4	mov	w21, #0x0
00000000000fddc8	adrp	x1, 1405 ; 0x67a000
00000000000fddcc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000000fddd0	adrp	x2, 1404 ; 0x679000
00000000000fddd4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000000fddd8	mov	x0, x19
00000000000fdddc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000fdde0	brk	#0x1
00000000000fdde4	mov	x20, x0
00000000000fdde8	ldrsb	w8, [sp, #0x17]
00000000000fddec	tbz	w8, #0x1f, 0xfddf8
00000000000fddf0	ldr	x0, [sp]
00000000000fddf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fddf8	ldrsb	w8, [sp, #0x2f]
00000000000fddfc	tbz	w8, #0x1f, 0xfde10
00000000000fde00	ldr	x0, [sp, #0x18]
00000000000fde04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fde08	tbnz	w21, #0x0, 0xfde34
00000000000fde0c	b	0xfde3c
00000000000fde10	cbnz	w21, 0xfde34
00000000000fde14	b	0xfde3c
00000000000fde18	mov	x20, x0
00000000000fde1c	ldrsb	w8, [sp, #0x2f]
00000000000fde20	tbz	w8, #0x1f, 0xfde34
00000000000fde24	ldr	x0, [sp, #0x18]
00000000000fde28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fde2c	b	0xfde34
00000000000fde30	mov	x20, x0
00000000000fde34	mov	x0, x19
00000000000fde38	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000fde3c	mov	x0, x20
00000000000fde40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::DrawLineAbs(double, double)`

- **符号原名**：`__ZN17DrawingCanvasPort11DrawLineAbsEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000000ffb64	sub	sp, sp, #0x60
00000000000ffb68	stp	d9, d8, [sp, #0x30]
00000000000ffb6c	stp	x20, x19, [sp, #0x40]
00000000000ffb70	stp	x29, x30, [sp, #0x50]
00000000000ffb74	add	x29, sp, #0x50
00000000000ffb78	fmov	d8, d1
00000000000ffb7c	fmov	d9, d0
00000000000ffb80	mov	x19, x0
00000000000ffb84	ldr	x0, [x0, #0x88]
00000000000ffb88	ldr	x8, [x0]
00000000000ffb8c	ldr	x8, [x8, #0x10]
00000000000ffb90	blr	x8
00000000000ffb94	cbz	w0, 0xffc1c
00000000000ffb98	add	x0, sp, #0x20
00000000000ffb9c	mov	x1, x19
00000000000ffba0	mov	w2, #0x0
00000000000ffba4	mov	w3, #0x1
00000000000ffba8	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ffbac	ldr	x0, [x19, #0x88]
00000000000ffbb0	ldr	x8, [x0]
00000000000ffbb4	ldr	x8, [x8, #0x60]
00000000000ffbb8	blr	x8
00000000000ffbbc	ldr	x0, [x19, #0x88]
00000000000ffbc0	ldur	q0, [x19, #0xa8]
00000000000ffbc4	str	q0, [sp]
00000000000ffbc8	ldr	d0, [x19, #0xb8]
00000000000ffbcc	str	d0, [sp, #0x10]
00000000000ffbd0	ldr	x8, [x0]
00000000000ffbd4	ldr	x8, [x8, #0xa0]
00000000000ffbd8	mov	x1, sp
00000000000ffbdc	blr	x8
00000000000ffbe0	ldr	x0, [x19, #0x88]
00000000000ffbe4	stp	d9, d8, [sp]
00000000000ffbe8	str	xzr, [sp, #0x10]
00000000000ffbec	ldr	x8, [x0]
00000000000ffbf0	ldr	x8, [x8, #0x90]
00000000000ffbf4	mov	x1, sp
00000000000ffbf8	blr	x8
00000000000ffbfc	ldr	x0, [x19, #0x88]
00000000000ffc00	ldr	x8, [x0]
00000000000ffc04	ldr	x8, [x8, #0xa8]
00000000000ffc08	blr	x8
00000000000ffc0c	ldr	x0, [sp, #0x28]
00000000000ffc10	ldr	x8, [x0]
00000000000ffc14	ldr	x8, [x8, #0x368]
00000000000ffc18	blr	x8
00000000000ffc1c	ldr	x8, [x19]
00000000000ffc20	ldr	x8, [x8, #0x258]
00000000000ffc24	mov	x0, x19
00000000000ffc28	fmov	d0, d9
00000000000ffc2c	fmov	d1, d8
00000000000ffc30	blr	x8
00000000000ffc34	ldp	x29, x30, [sp, #0x50]
00000000000ffc38	ldp	x20, x19, [sp, #0x40]
00000000000ffc3c	ldp	d9, d8, [sp, #0x30]
00000000000ffc40	add	sp, sp, #0x60
00000000000ffc44	ret
00000000000ffc48	bl	___clang_call_terminate
00000000000ffc4c	b	0xffc54
00000000000ffc50	b	0xffc54
00000000000ffc54	mov	x19, x0
00000000000ffc58	ldr	x0, [sp, #0x28]
00000000000ffc5c	ldr	x8, [x0]
00000000000ffc60	ldr	x8, [x8, #0x368]
00000000000ffc64	blr	x8
00000000000ffc68	mov	x0, x19
00000000000ffc6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ffc70	bl	___clang_call_terminate
```

### `DrawingCanvasPort::DrawBeziersAbs(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, bool, bool, bool)`

- **符号原名**：`__ZN17DrawingCanvasPort14DrawBeziersAbsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEEbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
00000000000fffac	sub	sp, sp, #0x50
00000000000fffb0	stp	x24, x23, [sp, #0x10]
00000000000fffb4	stp	x22, x21, [sp, #0x20]
00000000000fffb8	stp	x20, x19, [sp, #0x30]
00000000000fffbc	stp	x29, x30, [sp, #0x40]
00000000000fffc0	add	x29, sp, #0x40
00000000000fffc4	mov	x22, x4
00000000000fffc8	mov	x20, x3
00000000000fffcc	mov	x23, x2
00000000000fffd0	mov	x21, x1
00000000000fffd4	mov	x19, x0
00000000000fffd8	ldr	x0, [x0, #0x88]
00000000000fffdc	ldr	x8, [x0]
00000000000fffe0	ldr	x8, [x8, #0x10]
00000000000fffe4	blr	x8
00000000000fffe8	cbz	w0, 0x100080
00000000000fffec	cmp	w20, #0x0
00000000000ffff0	mov	w8, #0x3
00000000000ffff4	csinc	w3, w8, wzr, ne
00000000000ffff8	mov	x0, sp
00000000000ffffc	mov	x1, x19
0000000000100000	mov	w2, #0x0
0000000000100004	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
0000000000100008	ldr	x0, [x19, #0x88]
000000000010000c	ldr	x8, [x0]
0000000000100010	ldr	x8, [x8, #0x60]
0000000000100014	blr	x8
0000000000100018	cbz	w23, 0x10002c
000000000010001c	mov	x0, x19
0000000000100020	mov	x1, x21
0000000000100024	bl	__ZN17DrawingCanvasPort28AddClosedBezierToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
0000000000100028	b	0x10004c
000000000010002c	cbz	w22, 0x100040
0000000000100030	mov	x0, x19
0000000000100034	mov	x1, x21
0000000000100038	bl	__ZN17DrawingCanvasPort39AddBezierToCurrentPathWithSmoothCornersERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
000000000010003c	b	0x10004c
0000000000100040	mov	x0, x19
0000000000100044	mov	x1, x21
0000000000100048	bl	__ZN17DrawingCanvasPort22AddBezierToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
000000000010004c	cbz	w20, 0x100060
0000000000100050	ldr	x0, [x19, #0x88]
0000000000100054	ldr	x8, [x0]
0000000000100058	ldr	x8, [x8, #0xb0]
000000000010005c	blr	x8
0000000000100060	ldr	x0, [x19, #0x88]
0000000000100064	ldr	x8, [x0]
0000000000100068	ldr	x8, [x8, #0xa8]
000000000010006c	blr	x8
0000000000100070	ldr	x0, [sp, #0x8]
0000000000100074	ldr	x8, [x0]
0000000000100078	ldr	x8, [x8, #0x368]
000000000010007c	blr	x8
0000000000100080	ldp	x29, x30, [sp, #0x40]
0000000000100084	ldp	x20, x19, [sp, #0x30]
0000000000100088	ldp	x22, x21, [sp, #0x20]
000000000010008c	ldp	x24, x23, [sp, #0x10]
0000000000100090	add	sp, sp, #0x50
0000000000100094	ret
0000000000100098	bl	___clang_call_terminate
000000000010009c	mov	x19, x0
00000000001000a0	ldr	x0, [sp, #0x8]
00000000001000a4	ldr	x8, [x0]
00000000001000a8	ldr	x8, [x8, #0x368]
00000000001000ac	blr	x8
00000000001000b0	mov	x0, x19
00000000001000b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000001000b8	bl	___clang_call_terminate
```

### `DrawingCanvasPort::SetupGraphicsState(DrawingCanvasPort::CoordSystem, DrawingCanvasPort::GraphicsMode)`

- **符号原名**：`__ZN17DrawingCanvasPort18SetupGraphicsStateENS_11CoordSystemENS_12GraphicsModeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
0000000000100e1c	sub	sp, sp, #0x50
0000000000100e20	stp	d9, d8, [sp, #0x10]
0000000000100e24	stp	x22, x21, [sp, #0x20]
0000000000100e28	stp	x20, x19, [sp, #0x30]
0000000000100e2c	stp	x29, x30, [sp, #0x40]
0000000000100e30	add	x29, sp, #0x40
0000000000100e34	mov	x21, x2
0000000000100e38	mov	x20, x1
0000000000100e3c	mov	x19, x0
0000000000100e40	tbnz	w2, #0x1, 0x100e5c
0000000000100e44	tbz	w21, #0x2, 0x100e80
0000000000100e48	ldr	x22, [x19, #0x88]
0000000000100e4c	mov	x8, sp
0000000000100e50	mov	x0, x19
0000000000100e54	bl	__ZNK10CwPortBase12GetBackColorEv
0000000000100e58	b	0x100e6c
0000000000100e5c	ldr	x22, [x19, #0x88]
0000000000100e60	mov	x8, sp
0000000000100e64	mov	x0, x19
0000000000100e68	bl	__ZNK10CwPortBase12GetForeColorEv
0000000000100e6c	ldr	x8, [x22]
0000000000100e70	ldr	x8, [x8, #0xe8]
0000000000100e74	mov	x1, sp
0000000000100e78	mov	x0, x22
0000000000100e7c	blr	x8
0000000000100e80	tbz	w21, #0x0, 0x100f0c
0000000000100e84	ldr	x21, [x19, #0x88]
0000000000100e88	mov	x8, sp
0000000000100e8c	mov	x0, x19
0000000000100e90	bl	__ZNK10CwPortBase12GetForeColorEv
0000000000100e94	ldr	x8, [x21]
0000000000100e98	ldr	x8, [x8, #0xf0]
0000000000100e9c	mov	x1, sp
0000000000100ea0	mov	x0, x21
0000000000100ea4	blr	x8
0000000000100ea8	mov	x0, x19
0000000000100eac	mov	x1, x20
0000000000100eb0	bl	__ZNK17DrawingCanvasPort22GetScaleForCoordSystemENS_11CoordSystemE
0000000000100eb4	fmov	d8, d0
0000000000100eb8	ldr	x8, [x19]
0000000000100ebc	ldr	x8, [x8, #0xd8]
0000000000100ec0	mov	x0, x19
0000000000100ec4	blr	x8
0000000000100ec8	scvtf	d0, w0
0000000000100ecc	fmul	d0, d8, d0
0000000000100ed0	ldr	x0, [x19, #0x88]
0000000000100ed4	ldr	x8, [x0]
0000000000100ed8	ldr	x8, [x8, #0x40]
0000000000100edc	blr	x8
0000000000100ee0	ldr	x20, [x19, #0x88]
0000000000100ee4	ldr	x8, [x19]
0000000000100ee8	ldr	x8, [x8, #0x150]
0000000000100eec	mov	x0, x19
0000000000100ef0	blr	x8
0000000000100ef4	scvtf	d0, w0
0000000000100ef8	fmul	d0, d8, d0
0000000000100efc	ldr	x8, [x20]
0000000000100f00	ldr	x8, [x8, #0x48]
0000000000100f04	mov	x0, x20
0000000000100f08	blr	x8
0000000000100f0c	ldp	x29, x30, [sp, #0x40]
0000000000100f10	ldp	x20, x19, [sp, #0x30]
0000000000100f14	ldp	x22, x21, [sp, #0x20]
0000000000100f18	ldp	d9, d8, [sp, #0x10]
0000000000100f1c	add	sp, sp, #0x50
0000000000100f20	ret
```

### `DrawingCanvasPort::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN17DrawingCanvasPort9DrawImageERK10CwPictBaseRKN2cs12RectTemplateIdEERKNS3_15PointTemplate3DIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
0000000000100874	sub	sp, sp, #0x50
0000000000100878	stp	d9, d8, [sp, #0x10]
000000000010087c	stp	x22, x21, [sp, #0x20]
0000000000100880	stp	x20, x19, [sp, #0x30]
0000000000100884	stp	x29, x30, [sp, #0x40]
0000000000100888	add	x29, sp, #0x40
000000000010088c	fmov	d8, d0
0000000000100890	mov	x22, x3
0000000000100894	mov	x19, x2
0000000000100898	mov	x20, x1
000000000010089c	mov	x21, x0
00000000001008a0	ldr	x0, [x0, #0x88]
00000000001008a4	ldr	x8, [x0]
00000000001008a8	ldr	x8, [x8, #0x10]
00000000001008ac	blr	x8
00000000001008b0	cbz	w0, 0x100934
00000000001008b4	mov	x0, sp
00000000001008b8	mov	x1, x21
00000000001008bc	mov	w2, #0x0
00000000001008c0	mov	w3, #0x0
00000000001008c4	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000001008c8	ldr	x0, [x21, #0x88]
00000000001008cc	ldp	d0, d1, [x22]
00000000001008d0	ldr	x8, [x0]
00000000001008d4	ldr	x8, [x8, #0x100]
00000000001008d8	blr	x8
00000000001008dc	ldr	x0, [x21, #0x88]
00000000001008e0	ldr	x8, [x0]
00000000001008e4	ldr	x8, [x8, #0x110]
00000000001008e8	fmov	d0, d8
00000000001008ec	blr	x8
00000000001008f0	ldr	x0, [x21, #0x88]
00000000001008f4	ldp	d0, d1, [x22]
00000000001008f8	fneg	d0, d0
00000000001008fc	fneg	d1, d1
0000000000100900	ldr	x8, [x0]
0000000000100904	ldr	x8, [x8, #0x100]
0000000000100908	blr	x8
000000000010090c	ldr	x0, [x21, #0x88]
0000000000100910	ldr	x8, [x0]
0000000000100914	ldr	x8, [x8, #0x140]
0000000000100918	mov	x1, x20
000000000010091c	mov	x2, x19
0000000000100920	blr	x8
0000000000100924	ldr	x0, [sp, #0x8]
0000000000100928	ldr	x8, [x0]
000000000010092c	ldr	x8, [x8, #0x368]
0000000000100930	blr	x8
0000000000100934	ldp	x29, x30, [sp, #0x40]
0000000000100938	ldp	x20, x19, [sp, #0x30]
000000000010093c	ldp	x22, x21, [sp, #0x20]
0000000000100940	ldp	d9, d8, [sp, #0x10]
0000000000100944	add	sp, sp, #0x50
0000000000100948	ret
000000000010094c	bl	___clang_call_terminate
0000000000100950	mov	x19, x0
0000000000100954	ldr	x0, [sp, #0x8]
0000000000100958	ldr	x8, [x0]
000000000010095c	ldr	x8, [x8, #0x368]
0000000000100960	blr	x8
0000000000100964	mov	x0, x19
0000000000100968	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000010096c	bl	___clang_call_terminate
```

### `DrawingCanvasPort::GetHairlinePenSize() const`

- **符号原名**：`__ZNK17DrawingCanvasPort18GetHairlinePenSizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000fe220	sub	sp, sp, #0x70
00000000000fe224	stp	x20, x19, [sp, #0x50]
00000000000fe228	stp	x29, x30, [sp, #0x60]
00000000000fe22c	add	x29, sp, #0x60
00000000000fe230	mov	x8, x0
00000000000fe234	ldr	x0, [x0, #0x88]
00000000000fe238	ldr	x8, [x8, #0x90]
00000000000fe23c	stp	x0, x8, [sp, #0x8]
00000000000fe240	cbz	x8, 0xfe250
00000000000fe244	add	x8, x8, #0x8
00000000000fe248	mov	w9, #0x1
00000000000fe24c	ldadd	x9, x8, [x8]
00000000000fe250	ldr	x8, [x0]
00000000000fe254	ldr	x9, [x8, #0x118]
00000000000fe258	add	x8, sp, #0x18
00000000000fe25c	blr	x9
00000000000fe260	ldr	x19, [sp, #0x10]
00000000000fe264	cbz	x19, 0xfe290
00000000000fe268	add	x8, x19, #0x8
00000000000fe26c	mov	x9, #-0x1
00000000000fe270	ldaddal	x9, x8, [x8]
00000000000fe274	cbnz	x8, 0xfe290
00000000000fe278	ldr	x8, [x19]
00000000000fe27c	ldr	x8, [x8, #0x10]
00000000000fe280	mov	x0, x19
00000000000fe284	blr	x8
00000000000fe288	mov	x0, x19
00000000000fe28c	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000000fe290	ldr	x0, [sp, #0x20]
00000000000fe294	ldrsw	x8, [sp, #0x3c]
00000000000fe298	ldr	d0, [x0, x8, lsl #3]
00000000000fe29c	ldr	d1, [x0]
00000000000fe2a0	fmul	d0, d0, d0
00000000000fe2a4	fmadd	d0, d1, d1, d0
00000000000fe2a8	lsl	x8, x8, #4
00000000000fe2ac	ldr	d1, [x0, x8]
00000000000fe2b0	fmadd	d0, d1, d1, d0
00000000000fe2b4	fsqrt	d0, d0
00000000000fe2b8	fmov	d1, #1.00000000
00000000000fe2bc	fdiv	d0, d1, d0
00000000000fe2c0	fcvtzu	w19, d0
00000000000fe2c4	adrp	x8, 1413 ; 0x683000
00000000000fe2c8	add	x8, x8, #0xc48
00000000000fe2cc	add	x8, x8, #0x10
00000000000fe2d0	str	x8, [sp, #0x18]
00000000000fe2d4	str	x0, [sp, #0x28]
00000000000fe2d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000fe2dc	mov	x0, x19
00000000000fe2e0	ldp	x29, x30, [sp, #0x60]
00000000000fe2e4	ldp	x20, x19, [sp, #0x50]
00000000000fe2e8	add	sp, sp, #0x70
00000000000fe2ec	ret
00000000000fe2f0	mov	x19, x0
00000000000fe2f4	add	x0, sp, #0x8
00000000000fe2f8	bl	__ZNSt3__110shared_ptrI13DrawingCanvasED2B8ue170006Ev
00000000000fe2fc	mov	x0, x19
00000000000fe300	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::FrameArc(cs::RectTemplate<double> const&, short, short)`

- **符号原名**：`__ZN17DrawingCanvasPort8FrameArcERKN2cs12RectTemplateIdEEss`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000000ff7f8	sub	sp, sp, #0x40
00000000000ff7fc	stp	x22, x21, [sp, #0x10]
00000000000ff800	stp	x20, x19, [sp, #0x20]
00000000000ff804	stp	x29, x30, [sp, #0x30]
00000000000ff808	add	x29, sp, #0x30
00000000000ff80c	mov	x22, x3
00000000000ff810	mov	x21, x2
00000000000ff814	mov	x20, x1
00000000000ff818	mov	x19, x0
00000000000ff81c	ldr	x0, [x0, #0x88]
00000000000ff820	ldr	x8, [x0]
00000000000ff824	ldr	x8, [x8, #0x10]
00000000000ff828	blr	x8
00000000000ff82c	cbz	w0, 0xff8a0
00000000000ff830	mov	x0, sp
00000000000ff834	mov	x1, x19
00000000000ff838	mov	w2, #0x0
00000000000ff83c	mov	w3, #0x1
00000000000ff840	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff844	ldr	x0, [x19, #0x88]
00000000000ff848	ldr	x8, [x0]
00000000000ff84c	ldr	x8, [x8, #0x60]
00000000000ff850	blr	x8
00000000000ff854	scvtf	d1, w22
00000000000ff858	scvtf	d0, w21
00000000000ff85c	adrp	x8, 1164 ; 0x58b000
00000000000ff860	ldr	d2, [x8, #0x5e0]
00000000000ff864	fmul	d0, d0, d2
00000000000ff868	fmadd	d1, d1, d2, d0
00000000000ff86c	ldr	x0, [x19, #0x88]
00000000000ff870	ldr	x8, [x0]
00000000000ff874	ldr	x8, [x8, #0x88]
00000000000ff878	mov	x1, x20
00000000000ff87c	blr	x8
00000000000ff880	ldr	x0, [x19, #0x88]
00000000000ff884	ldr	x8, [x0]
00000000000ff888	ldr	x8, [x8, #0xa8]
00000000000ff88c	blr	x8
00000000000ff890	ldr	x0, [sp, #0x8]
00000000000ff894	ldr	x8, [x0]
00000000000ff898	ldr	x8, [x8, #0x368]
00000000000ff89c	blr	x8
00000000000ff8a0	ldp	x29, x30, [sp, #0x30]
00000000000ff8a4	ldp	x20, x19, [sp, #0x20]
00000000000ff8a8	ldp	x22, x21, [sp, #0x10]
00000000000ff8ac	add	sp, sp, #0x40
00000000000ff8b0	ret
00000000000ff8b4	bl	___clang_call_terminate
00000000000ff8b8	mov	x19, x0
00000000000ff8bc	ldr	x0, [sp, #0x8]
00000000000ff8c0	ldr	x8, [x0]
00000000000ff8c4	ldr	x8, [x8, #0x368]
00000000000ff8c8	blr	x8
00000000000ff8cc	mov	x0, x19
00000000000ff8d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff8d4	bl	___clang_call_terminate
```

### `DrawingCanvasPort::EraseRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort9EraseRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000000fe73c	sub	sp, sp, #0x50
00000000000fe740	stp	x22, x21, [sp, #0x20]
00000000000fe744	stp	x20, x19, [sp, #0x30]
00000000000fe748	stp	x29, x30, [sp, #0x40]
00000000000fe74c	add	x29, sp, #0x40
00000000000fe750	mov	x20, x1
00000000000fe754	mov	x19, x0
00000000000fe758	ldr	x0, [x0, #0x88]
00000000000fe75c	ldr	x8, [x0]
00000000000fe760	ldr	x8, [x8, #0x10]
00000000000fe764	blr	x8
00000000000fe768	cbz	w0, 0xfe7dc
00000000000fe76c	ldr	x8, [x19]
00000000000fe770	ldr	x8, [x8, #0x360]
00000000000fe774	mov	x0, x19
00000000000fe778	blr	x8
00000000000fe77c	ldr	x21, [x19, #0x88]
00000000000fe780	mov	x8, sp
00000000000fe784	mov	x0, x19
00000000000fe788	bl	__ZNK10CwPortBase12GetBackColorEv
00000000000fe78c	ldr	x8, [x21]
00000000000fe790	ldr	x8, [x8, #0xe8]
00000000000fe794	mov	x1, sp
00000000000fe798	mov	x0, x21
00000000000fe79c	blr	x8
00000000000fe7a0	ldr	x0, [x19, #0x88]
00000000000fe7a4	ldp	d0, d1, [x20]
00000000000fe7a8	sshll.2d	v0, v0, #0x0
00000000000fe7ac	scvtf.2d	v0, v0
00000000000fe7b0	sshll.2d	v1, v1, #0x0
00000000000fe7b4	scvtf.2d	v1, v1
00000000000fe7b8	stp	q0, q1, [sp]
00000000000fe7bc	ldr	x8, [x0]
00000000000fe7c0	ldr	x8, [x8, #0xc0]
00000000000fe7c4	mov	x1, sp
00000000000fe7c8	blr	x8
00000000000fe7cc	ldr	x8, [x19]
00000000000fe7d0	ldr	x8, [x8, #0x368]
00000000000fe7d4	mov	x0, x19
00000000000fe7d8	blr	x8
00000000000fe7dc	ldp	x29, x30, [sp, #0x40]
00000000000fe7e0	ldp	x20, x19, [sp, #0x30]
00000000000fe7e4	ldp	x22, x21, [sp, #0x20]
00000000000fe7e8	add	sp, sp, #0x50
00000000000fe7ec	ret
00000000000fe7f0	bl	___clang_call_terminate
00000000000fe7f4	b	0xfe7f8
00000000000fe7f8	mov	x20, x0
00000000000fe7fc	ldr	x8, [x19]
00000000000fe800	ldr	x8, [x8, #0x368]
00000000000fe804	mov	x0, x19
00000000000fe808	blr	x8
00000000000fe80c	mov	x0, x20
00000000000fe810	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000fe814	bl	___clang_call_terminate
```

### `DrawingCanvasPort::AddBezierToCurrentPath(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort22AddBezierToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000100360	sub	sp, sp, #0xb0
0000000000100364	stp	x22, x21, [sp, #0x80]
0000000000100368	stp	x20, x19, [sp, #0x90]
000000000010036c	stp	x29, x30, [sp, #0xa0]
0000000000100370	add	x29, sp, #0xa0
0000000000100374	mov	x19, x1
0000000000100378	mov	x20, x0
000000000010037c	ldr	x8, [x1]
0000000000100380	ldur	q0, [x8, #0x18]
0000000000100384	stur	q0, [x29, #-0x40]
0000000000100388	ldr	d0, [x8, #0x28]
000000000010038c	stur	d0, [x29, #-0x30]
0000000000100390	ldr	x0, [x0, #0x88]
0000000000100394	ldr	x8, [x0]
0000000000100398	ldr	x8, [x8, #0xa0]
000000000010039c	sub	x1, x29, #0x40
00000000001003a0	blr	x8
00000000001003a4	ldp	x9, x8, [x19]
00000000001003a8	add	x9, x9, #0x30
00000000001003ac	cmp	x9, x8
00000000001003b0	b.eq	0x100424
00000000001003b4	ldr	q0, [x9]
00000000001003b8	str	q0, [sp, #0x40]
00000000001003bc	ldr	d0, [x9, #0x10]
00000000001003c0	str	d0, [sp, #0x50]
00000000001003c4	add	x9, x9, #0x18
00000000001003c8	cmp	x9, x8
00000000001003cc	b.eq	0x100424
00000000001003d0	ldr	q0, [x9]
00000000001003d4	str	q0, [sp, #0x20]
00000000001003d8	ldr	d0, [x9, #0x10]
00000000001003dc	str	d0, [sp, #0x30]
00000000001003e0	add	x21, x9, #0x18
00000000001003e4	cmp	x21, x8
00000000001003e8	b.eq	0x100424
00000000001003ec	ldr	q0, [x21]
00000000001003f0	str	q0, [sp]
00000000001003f4	ldr	d0, [x21, #0x10]
00000000001003f8	str	d0, [sp, #0x10]
00000000001003fc	ldr	x0, [x20, #0x88]
0000000000100400	ldr	x8, [x0]
0000000000100404	ldr	x8, [x8, #0x98]
0000000000100408	add	x1, sp, #0x40
000000000010040c	add	x2, sp, #0x20
0000000000100410	mov	x3, sp
0000000000100414	blr	x8
0000000000100418	ldr	x8, [x19, #0x8]
000000000010041c	add	x9, x21, #0x18
0000000000100420	b	0x1003ac
0000000000100424	ldp	x29, x30, [sp, #0xa0]
0000000000100428	ldp	x20, x19, [sp, #0x90]
000000000010042c	ldp	x22, x21, [sp, #0x80]
0000000000100430	add	sp, sp, #0xb0
0000000000100434	ret
```

### `DrawingCanvasPort::FrameRoundRect(cs::RectTemplate<int> const&, int, int)`

- **符号原名**：`__ZN17DrawingCanvasPort14FrameRoundRectERKN2cs12RectTemplateIiEEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000000ff724	sub	sp, sp, #0x80
00000000000ff728	stp	x22, x21, [sp, #0x50]
00000000000ff72c	stp	x20, x19, [sp, #0x60]
00000000000ff730	stp	x29, x30, [sp, #0x70]
00000000000ff734	add	x29, sp, #0x70
00000000000ff738	mov	x19, x3
00000000000ff73c	mov	x20, x2
00000000000ff740	mov	x22, x1
00000000000ff744	mov	x21, x0
00000000000ff748	ldr	x0, [x0, #0x88]
00000000000ff74c	ldr	x8, [x0]
00000000000ff750	ldr	x8, [x8, #0x10]
00000000000ff754	blr	x8
00000000000ff758	cbz	w0, 0xff7c0
00000000000ff75c	sub	x0, x29, #0x30
00000000000ff760	mov	x1, x21
00000000000ff764	mov	w2, #0x1
00000000000ff768	mov	w3, #0x1
00000000000ff76c	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff770	ldp	d0, d1, [x22]
00000000000ff774	sshll.2d	v0, v0, #0x0
00000000000ff778	scvtf.2d	v0, v0
00000000000ff77c	sshll.2d	v1, v1, #0x0
00000000000ff780	scvtf.2d	v1, v1
00000000000ff784	stp	q0, q1, [sp, #0x20]
00000000000ff788	scvtf	d0, w20
00000000000ff78c	scvtf	d1, w19
00000000000ff790	ldr	x0, [x21, #0x88]
00000000000ff794	stp	d0, d1, [sp, #0x8]
00000000000ff798	str	xzr, [sp, #0x18]
00000000000ff79c	ldr	x8, [x0]
00000000000ff7a0	ldr	x8, [x8, #0xc8]
00000000000ff7a4	add	x1, sp, #0x20
00000000000ff7a8	add	x2, sp, #0x8
00000000000ff7ac	blr	x8
00000000000ff7b0	ldur	x0, [x29, #-0x28]
00000000000ff7b4	ldr	x8, [x0]
00000000000ff7b8	ldr	x8, [x8, #0x368]
00000000000ff7bc	blr	x8
00000000000ff7c0	ldp	x29, x30, [sp, #0x70]
00000000000ff7c4	ldp	x20, x19, [sp, #0x60]
00000000000ff7c8	ldp	x22, x21, [sp, #0x50]
00000000000ff7cc	add	sp, sp, #0x80
00000000000ff7d0	ret
00000000000ff7d4	bl	___clang_call_terminate
00000000000ff7d8	mov	x19, x0
00000000000ff7dc	ldur	x0, [x29, #-0x28]
00000000000ff7e0	ldr	x8, [x0]
00000000000ff7e4	ldr	x8, [x8, #0x368]
00000000000ff7e8	blr	x8
00000000000ff7ec	mov	x0, x19
00000000000ff7f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff7f4	bl	___clang_call_terminate
```

### `DrawingCanvasPort::FlushHighlightPrimitives()`

- **符号原名**：`__ZN17DrawingCanvasPort24FlushHighlightPrimitivesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000000feff0	sub	sp, sp, #0x70
00000000000feff4	stp	x24, x23, [sp, #0x30]
00000000000feff8	stp	x22, x21, [sp, #0x40]
00000000000feffc	stp	x20, x19, [sp, #0x50]
00000000000ff000	stp	x29, x30, [sp, #0x60]
00000000000ff004	add	x29, sp, #0x60
00000000000ff008	mov	x19, x0
00000000000ff00c	ldp	x20, x22, [x0, #0xd8]
00000000000ff010	cmp	x20, x22
00000000000ff014	b.eq	0xff078
00000000000ff018	mov	x23, sp
00000000000ff01c	add	x21, x23, #0x18
00000000000ff020	mov	x0, sp
00000000000ff024	mov	x1, x20
00000000000ff028	bl	__ZNSt3__14pairINS_6vectorI16GraphicPrimitiveNS_9allocatorIS2_EEEEN2cs12RectTemplateIiEEEC2B8ue170006ERKS9_
00000000000ff02c	mov	x1, sp
00000000000ff030	mov	x0, x19
00000000000ff034	mov	x2, x21
00000000000ff038	mov	w3, #0x0
00000000000ff03c	bl	__ZN10CwPortBase26ClipAndHighlightPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEERN2cs12RectTemplateIiEEb
00000000000ff040	str	x23, [sp, #0x28]
00000000000ff044	add	x0, sp, #0x28
00000000000ff048	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000ff04c	add	x20, x20, #0x28
00000000000ff050	cmp	x20, x22
00000000000ff054	b.ne	0xff020
00000000000ff058	ldp	x20, x21, [x19, #0xd8]
00000000000ff05c	cmp	x21, x20
00000000000ff060	b.eq	0xff078
00000000000ff064	sub	x21, x21, #0x28
00000000000ff068	str	x21, [sp]
00000000000ff06c	mov	x0, sp
00000000000ff070	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000ff074	b	0xff05c
00000000000ff078	str	x20, [x19, #0xe0]
00000000000ff07c	ldp	x29, x30, [sp, #0x60]
00000000000ff080	ldp	x20, x19, [sp, #0x50]
00000000000ff084	ldp	x22, x21, [sp, #0x40]
00000000000ff088	ldp	x24, x23, [sp, #0x30]
00000000000ff08c	add	sp, sp, #0x70
00000000000ff090	ret
00000000000ff094	mov	x19, x0
00000000000ff098	mov	x8, sp
00000000000ff09c	str	x8, [sp, #0x28]
00000000000ff0a0	add	x0, sp, #0x28
00000000000ff0a4	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000ff0a8	mov	x0, x19
00000000000ff0ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::PaintPolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort12PaintPolygonERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000000ffd6c	sub	sp, sp, #0x30
00000000000ffd70	stp	x20, x19, [sp, #0x10]
00000000000ffd74	stp	x29, x30, [sp, #0x20]
00000000000ffd78	add	x29, sp, #0x20
00000000000ffd7c	mov	x20, x1
00000000000ffd80	mov	x19, x0
00000000000ffd84	ldr	x0, [x0, #0x88]
00000000000ffd88	ldr	x8, [x0]
00000000000ffd8c	ldr	x8, [x8, #0x10]
00000000000ffd90	blr	x8
00000000000ffd94	cbz	w0, 0xffdf8
00000000000ffd98	mov	x0, sp
00000000000ffd9c	mov	x1, x19
00000000000ffda0	mov	w2, #0x0
00000000000ffda4	mov	w3, #0x2
00000000000ffda8	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ffdac	ldr	x0, [x19, #0x88]
00000000000ffdb0	ldr	x8, [x0]
00000000000ffdb4	ldr	x8, [x8, #0x60]
00000000000ffdb8	blr	x8
00000000000ffdbc	mov	x0, x19
00000000000ffdc0	mov	x1, x20
00000000000ffdc4	bl	__ZN17DrawingCanvasPort23AddPolygonToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000000ffdc8	ldr	x0, [x19, #0x88]
00000000000ffdcc	ldr	x8, [x0]
00000000000ffdd0	ldr	x8, [x8, #0x68]
00000000000ffdd4	blr	x8
00000000000ffdd8	ldr	x0, [x19, #0x88]
00000000000ffddc	ldr	x8, [x0]
00000000000ffde0	ldr	x8, [x8, #0xb0]
00000000000ffde4	blr	x8
00000000000ffde8	ldr	x0, [sp, #0x8]
00000000000ffdec	ldr	x8, [x0]
00000000000ffdf0	ldr	x8, [x8, #0x368]
00000000000ffdf4	blr	x8
00000000000ffdf8	ldp	x29, x30, [sp, #0x20]
00000000000ffdfc	ldp	x20, x19, [sp, #0x10]
00000000000ffe00	add	sp, sp, #0x30
00000000000ffe04	ret
00000000000ffe08	bl	___clang_call_terminate
00000000000ffe0c	mov	x19, x0
00000000000ffe10	ldr	x0, [sp, #0x8]
00000000000ffe14	ldr	x8, [x0]
00000000000ffe18	ldr	x8, [x8, #0x368]
00000000000ffe1c	blr	x8
00000000000ffe20	mov	x0, x19
00000000000ffe24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ffe28	bl	___clang_call_terminate
```

### `DrawingCanvasPort::ErasePolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort12ErasePolygonERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000000ffe2c	sub	sp, sp, #0x30
00000000000ffe30	stp	x20, x19, [sp, #0x10]
00000000000ffe34	stp	x29, x30, [sp, #0x20]
00000000000ffe38	add	x29, sp, #0x20
00000000000ffe3c	mov	x20, x1
00000000000ffe40	mov	x19, x0
00000000000ffe44	ldr	x0, [x0, #0x88]
00000000000ffe48	ldr	x8, [x0]
00000000000ffe4c	ldr	x8, [x8, #0x10]
00000000000ffe50	blr	x8
00000000000ffe54	cbz	w0, 0xffeb8
00000000000ffe58	mov	x0, sp
00000000000ffe5c	mov	x1, x19
00000000000ffe60	mov	w2, #0x0
00000000000ffe64	mov	w3, #0x4
00000000000ffe68	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ffe6c	ldr	x0, [x19, #0x88]
00000000000ffe70	ldr	x8, [x0]
00000000000ffe74	ldr	x8, [x8, #0x60]
00000000000ffe78	blr	x8
00000000000ffe7c	mov	x0, x19
00000000000ffe80	mov	x1, x20
00000000000ffe84	bl	__ZN17DrawingCanvasPort23AddPolygonToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000000ffe88	ldr	x0, [x19, #0x88]
00000000000ffe8c	ldr	x8, [x0]
00000000000ffe90	ldr	x8, [x8, #0x68]
00000000000ffe94	blr	x8
00000000000ffe98	ldr	x0, [x19, #0x88]
00000000000ffe9c	ldr	x8, [x0]
00000000000ffea0	ldr	x8, [x8, #0xb0]
00000000000ffea4	blr	x8
00000000000ffea8	ldr	x0, [sp, #0x8]
00000000000ffeac	ldr	x8, [x0]
00000000000ffeb0	ldr	x8, [x8, #0x368]
00000000000ffeb4	blr	x8
00000000000ffeb8	ldp	x29, x30, [sp, #0x20]
00000000000ffebc	ldp	x20, x19, [sp, #0x10]
00000000000ffec0	add	sp, sp, #0x30
00000000000ffec4	ret
00000000000ffec8	bl	___clang_call_terminate
00000000000ffecc	mov	x19, x0
00000000000ffed0	ldr	x0, [sp, #0x8]
00000000000ffed4	ldr	x8, [x0]
00000000000ffed8	ldr	x8, [x8, #0x368]
00000000000ffedc	blr	x8
00000000000ffee0	mov	x0, x19
00000000000ffee4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ffee8	bl	___clang_call_terminate
```

### `DrawingCanvasPort::FramePolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort12FramePolygonERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000000ffeec	sub	sp, sp, #0x30
00000000000ffef0	stp	x20, x19, [sp, #0x10]
00000000000ffef4	stp	x29, x30, [sp, #0x20]
00000000000ffef8	add	x29, sp, #0x20
00000000000ffefc	mov	x20, x1
00000000000fff00	mov	x19, x0
00000000000fff04	ldr	x0, [x0, #0x88]
00000000000fff08	ldr	x8, [x0]
00000000000fff0c	ldr	x8, [x8, #0x10]
00000000000fff10	blr	x8
00000000000fff14	cbz	w0, 0xfff78
00000000000fff18	mov	x0, sp
00000000000fff1c	mov	x1, x19
00000000000fff20	mov	w2, #0x0
00000000000fff24	mov	w3, #0x1
00000000000fff28	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000fff2c	ldr	x0, [x19, #0x88]
00000000000fff30	ldr	x8, [x0]
00000000000fff34	ldr	x8, [x8, #0x60]
00000000000fff38	blr	x8
00000000000fff3c	mov	x0, x19
00000000000fff40	mov	x1, x20
00000000000fff44	bl	__ZN17DrawingCanvasPort23AddPolygonToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000000fff48	ldr	x0, [x19, #0x88]
00000000000fff4c	ldr	x8, [x0]
00000000000fff50	ldr	x8, [x8, #0x68]
00000000000fff54	blr	x8
00000000000fff58	ldr	x0, [x19, #0x88]
00000000000fff5c	ldr	x8, [x0]
00000000000fff60	ldr	x8, [x8, #0xa8]
00000000000fff64	blr	x8
00000000000fff68	ldr	x0, [sp, #0x8]
00000000000fff6c	ldr	x8, [x0]
00000000000fff70	ldr	x8, [x8, #0x368]
00000000000fff74	blr	x8
00000000000fff78	ldp	x29, x30, [sp, #0x20]
00000000000fff7c	ldp	x20, x19, [sp, #0x10]
00000000000fff80	add	sp, sp, #0x30
00000000000fff84	ret
00000000000fff88	bl	___clang_call_terminate
00000000000fff8c	mov	x19, x0
00000000000fff90	ldr	x0, [sp, #0x8]
00000000000fff94	ldr	x8, [x0]
00000000000fff98	ldr	x8, [x8, #0x368]
00000000000fff9c	blr	x8
00000000000fffa0	mov	x0, x19
00000000000fffa4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000fffa8	bl	___clang_call_terminate
```

### `DrawingCanvasPort::FrameRoundRect(cs::RectTemplate<double> const&, double, double)`

- **符号原名**：`__ZN17DrawingCanvasPort14FrameRoundRectERKN2cs12RectTemplateIdEEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000000ff668	sub	sp, sp, #0x80
00000000000ff66c	stp	d9, d8, [sp, #0x50]
00000000000ff670	stp	x20, x19, [sp, #0x60]
00000000000ff674	stp	x29, x30, [sp, #0x70]
00000000000ff678	add	x29, sp, #0x70
00000000000ff67c	fmov	d8, d1
00000000000ff680	fmov	d9, d0
00000000000ff684	mov	x19, x1
00000000000ff688	mov	x20, x0
00000000000ff68c	ldr	x0, [x0, #0x88]
00000000000ff690	ldr	x8, [x0]
00000000000ff694	ldr	x8, [x8, #0x10]
00000000000ff698	blr	x8
00000000000ff69c	cbz	w0, 0xff6ec
00000000000ff6a0	sub	x0, x29, #0x30
00000000000ff6a4	mov	x1, x20
00000000000ff6a8	mov	w2, #0x0
00000000000ff6ac	mov	w3, #0x1
00000000000ff6b0	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff6b4	ldr	x0, [x20, #0x88]
00000000000ff6b8	ldp	q0, q1, [x19]
00000000000ff6bc	stp	q0, q1, [sp, #0x20]
00000000000ff6c0	stp	d9, d8, [sp, #0x8]
00000000000ff6c4	str	xzr, [sp, #0x18]
00000000000ff6c8	ldr	x8, [x0]
00000000000ff6cc	ldr	x8, [x8, #0xc8]
00000000000ff6d0	add	x1, sp, #0x20
00000000000ff6d4	add	x2, sp, #0x8
00000000000ff6d8	blr	x8
00000000000ff6dc	ldur	x0, [x29, #-0x28]
00000000000ff6e0	ldr	x8, [x0]
00000000000ff6e4	ldr	x8, [x8, #0x368]
00000000000ff6e8	blr	x8
00000000000ff6ec	ldp	x29, x30, [sp, #0x70]
00000000000ff6f0	ldp	x20, x19, [sp, #0x60]
00000000000ff6f4	ldp	d9, d8, [sp, #0x50]
00000000000ff6f8	add	sp, sp, #0x80
00000000000ff6fc	ret
00000000000ff700	bl	___clang_call_terminate
00000000000ff704	mov	x19, x0
00000000000ff708	ldur	x0, [x29, #-0x28]
00000000000ff70c	ldr	x8, [x0]
00000000000ff710	ldr	x8, [x8, #0x368]
00000000000ff714	blr	x8
00000000000ff718	mov	x0, x19
00000000000ff71c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff720	bl	___clang_call_terminate
```

### `DrawingCanvasPort::FrameOval(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort9FrameOvalERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000000ff2b4	sub	sp, sp, #0x30
00000000000ff2b8	stp	x20, x19, [sp, #0x10]
00000000000ff2bc	stp	x29, x30, [sp, #0x20]
00000000000ff2c0	add	x29, sp, #0x20
00000000000ff2c4	mov	x20, x1
00000000000ff2c8	mov	x19, x0
00000000000ff2cc	ldr	x0, [x0, #0x88]
00000000000ff2d0	ldr	x8, [x0]
00000000000ff2d4	ldr	x8, [x8, #0x10]
00000000000ff2d8	blr	x8
00000000000ff2dc	cbz	w0, 0xff338
00000000000ff2e0	mov	x0, sp
00000000000ff2e4	mov	x1, x19
00000000000ff2e8	mov	w2, #0x0
00000000000ff2ec	mov	w3, #0x1
00000000000ff2f0	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff2f4	ldr	x0, [x19, #0x88]
00000000000ff2f8	ldr	x8, [x0]
00000000000ff2fc	ldr	x8, [x8, #0x60]
00000000000ff300	blr	x8
00000000000ff304	ldr	x0, [x19, #0x88]
00000000000ff308	ldr	x8, [x0]
00000000000ff30c	ldr	x8, [x8, #0x80]
00000000000ff310	mov	x1, x20
00000000000ff314	blr	x8
00000000000ff318	ldr	x0, [x19, #0x88]
00000000000ff31c	ldr	x8, [x0]
00000000000ff320	ldr	x8, [x8, #0xa8]
00000000000ff324	blr	x8
00000000000ff328	ldr	x0, [sp, #0x8]
00000000000ff32c	ldr	x8, [x0]
00000000000ff330	ldr	x8, [x8, #0x368]
00000000000ff334	blr	x8
00000000000ff338	ldp	x29, x30, [sp, #0x20]
00000000000ff33c	ldp	x20, x19, [sp, #0x10]
00000000000ff340	add	sp, sp, #0x30
00000000000ff344	ret
00000000000ff348	bl	___clang_call_terminate
00000000000ff34c	mov	x19, x0
00000000000ff350	ldr	x0, [sp, #0x8]
00000000000ff354	ldr	x8, [x0]
00000000000ff358	ldr	x8, [x8, #0x368]
00000000000ff35c	blr	x8
00000000000ff360	mov	x0, x19
00000000000ff364	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff368	bl	___clang_call_terminate
```

### `DrawingCanvasPort::PaintOval(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort9PaintOvalERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000000ff36c	sub	sp, sp, #0x30
00000000000ff370	stp	x20, x19, [sp, #0x10]
00000000000ff374	stp	x29, x30, [sp, #0x20]
00000000000ff378	add	x29, sp, #0x20
00000000000ff37c	mov	x20, x1
00000000000ff380	mov	x19, x0
00000000000ff384	ldr	x0, [x0, #0x88]
00000000000ff388	ldr	x8, [x0]
00000000000ff38c	ldr	x8, [x8, #0x10]
00000000000ff390	blr	x8
00000000000ff394	cbz	w0, 0xff3f0
00000000000ff398	mov	x0, sp
00000000000ff39c	mov	x1, x19
00000000000ff3a0	mov	w2, #0x0
00000000000ff3a4	mov	w3, #0x2
00000000000ff3a8	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff3ac	ldr	x0, [x19, #0x88]
00000000000ff3b0	ldr	x8, [x0]
00000000000ff3b4	ldr	x8, [x8, #0x60]
00000000000ff3b8	blr	x8
00000000000ff3bc	ldr	x0, [x19, #0x88]
00000000000ff3c0	ldr	x8, [x0]
00000000000ff3c4	ldr	x8, [x8, #0x80]
00000000000ff3c8	mov	x1, x20
00000000000ff3cc	blr	x8
00000000000ff3d0	ldr	x0, [x19, #0x88]
00000000000ff3d4	ldr	x8, [x0]
00000000000ff3d8	ldr	x8, [x8, #0xb0]
00000000000ff3dc	blr	x8
00000000000ff3e0	ldr	x0, [sp, #0x8]
00000000000ff3e4	ldr	x8, [x0]
00000000000ff3e8	ldr	x8, [x8, #0x368]
00000000000ff3ec	blr	x8
00000000000ff3f0	ldp	x29, x30, [sp, #0x20]
00000000000ff3f4	ldp	x20, x19, [sp, #0x10]
00000000000ff3f8	add	sp, sp, #0x30
00000000000ff3fc	ret
00000000000ff400	bl	___clang_call_terminate
00000000000ff404	mov	x19, x0
00000000000ff408	ldr	x0, [sp, #0x8]
00000000000ff40c	ldr	x8, [x0]
00000000000ff410	ldr	x8, [x8, #0x368]
00000000000ff414	blr	x8
00000000000ff418	mov	x0, x19
00000000000ff41c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff420	bl	___clang_call_terminate
```

### `DrawingCanvasPort::EraseOval(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort9EraseOvalERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000000ff424	sub	sp, sp, #0x30
00000000000ff428	stp	x20, x19, [sp, #0x10]
00000000000ff42c	stp	x29, x30, [sp, #0x20]
00000000000ff430	add	x29, sp, #0x20
00000000000ff434	mov	x20, x1
00000000000ff438	mov	x19, x0
00000000000ff43c	ldr	x0, [x0, #0x88]
00000000000ff440	ldr	x8, [x0]
00000000000ff444	ldr	x8, [x8, #0x10]
00000000000ff448	blr	x8
00000000000ff44c	cbz	w0, 0xff4a8
00000000000ff450	mov	x0, sp
00000000000ff454	mov	x1, x19
00000000000ff458	mov	w2, #0x0
00000000000ff45c	mov	w3, #0x4
00000000000ff460	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff464	ldr	x0, [x19, #0x88]
00000000000ff468	ldr	x8, [x0]
00000000000ff46c	ldr	x8, [x8, #0x60]
00000000000ff470	blr	x8
00000000000ff474	ldr	x0, [x19, #0x88]
00000000000ff478	ldr	x8, [x0]
00000000000ff47c	ldr	x8, [x8, #0x80]
00000000000ff480	mov	x1, x20
00000000000ff484	blr	x8
00000000000ff488	ldr	x0, [x19, #0x88]
00000000000ff48c	ldr	x8, [x0]
00000000000ff490	ldr	x8, [x8, #0xb0]
00000000000ff494	blr	x8
00000000000ff498	ldr	x0, [sp, #0x8]
00000000000ff49c	ldr	x8, [x0]
00000000000ff4a0	ldr	x8, [x8, #0x368]
00000000000ff4a4	blr	x8
00000000000ff4a8	ldp	x29, x30, [sp, #0x20]
00000000000ff4ac	ldp	x20, x19, [sp, #0x10]
00000000000ff4b0	add	sp, sp, #0x30
00000000000ff4b4	ret
00000000000ff4b8	bl	___clang_call_terminate
00000000000ff4bc	mov	x19, x0
00000000000ff4c0	ldr	x0, [sp, #0x8]
00000000000ff4c4	ldr	x8, [x0]
00000000000ff4c8	ldr	x8, [x8, #0x368]
00000000000ff4cc	blr	x8
00000000000ff4d0	mov	x0, x19
00000000000ff4d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff4d8	bl	___clang_call_terminate
```

### `DrawingCanvasPort::FrameRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort9FrameRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000000ff0b8	sub	sp, sp, #0x50
00000000000ff0bc	stp	x20, x19, [sp, #0x30]
00000000000ff0c0	stp	x29, x30, [sp, #0x40]
00000000000ff0c4	add	x29, sp, #0x40
00000000000ff0c8	mov	x19, x1
00000000000ff0cc	mov	x20, x0
00000000000ff0d0	ldr	x0, [x0, #0x88]
00000000000ff0d4	ldr	x8, [x0]
00000000000ff0d8	ldr	x8, [x8, #0x10]
00000000000ff0dc	blr	x8
00000000000ff0e0	cbz	w0, 0xff134
00000000000ff0e4	add	x0, sp, #0x20
00000000000ff0e8	mov	x1, x20
00000000000ff0ec	mov	w2, #0x1
00000000000ff0f0	mov	w3, #0x1
00000000000ff0f4	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff0f8	ldr	x0, [x20, #0x88]
00000000000ff0fc	ldp	d0, d1, [x19]
00000000000ff100	sshll.2d	v0, v0, #0x0
00000000000ff104	scvtf.2d	v0, v0
00000000000ff108	sshll.2d	v1, v1, #0x0
00000000000ff10c	scvtf.2d	v1, v1
00000000000ff110	stp	q0, q1, [sp]
00000000000ff114	ldr	x8, [x0]
00000000000ff118	ldr	x8, [x8, #0xb8]
00000000000ff11c	mov	x1, sp
00000000000ff120	blr	x8
00000000000ff124	ldr	x0, [sp, #0x28]
00000000000ff128	ldr	x8, [x0]
00000000000ff12c	ldr	x8, [x8, #0x368]
00000000000ff130	blr	x8
00000000000ff134	ldp	x29, x30, [sp, #0x40]
00000000000ff138	ldp	x20, x19, [sp, #0x30]
00000000000ff13c	add	sp, sp, #0x50
00000000000ff140	ret
00000000000ff144	bl	___clang_call_terminate
00000000000ff148	mov	x19, x0
00000000000ff14c	ldr	x0, [sp, #0x28]
00000000000ff150	ldr	x8, [x0]
00000000000ff154	ldr	x8, [x8, #0x368]
00000000000ff158	blr	x8
00000000000ff15c	mov	x0, x19
00000000000ff160	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff164	bl	___clang_call_terminate
```

### `DrawingCanvasPort::PaintRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort9PaintRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000000ff168	sub	sp, sp, #0x50
00000000000ff16c	stp	x20, x19, [sp, #0x30]
00000000000ff170	stp	x29, x30, [sp, #0x40]
00000000000ff174	add	x29, sp, #0x40
00000000000ff178	mov	x19, x1
00000000000ff17c	mov	x20, x0
00000000000ff180	ldr	x0, [x0, #0x88]
00000000000ff184	ldr	x8, [x0]
00000000000ff188	ldr	x8, [x8, #0x10]
00000000000ff18c	blr	x8
00000000000ff190	cbz	w0, 0xff1e4
00000000000ff194	add	x0, sp, #0x20
00000000000ff198	mov	x1, x20
00000000000ff19c	mov	w2, #0x1
00000000000ff1a0	mov	w3, #0x2
00000000000ff1a4	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff1a8	ldr	x0, [x20, #0x88]
00000000000ff1ac	ldp	d0, d1, [x19]
00000000000ff1b0	sshll.2d	v0, v0, #0x0
00000000000ff1b4	scvtf.2d	v0, v0
00000000000ff1b8	sshll.2d	v1, v1, #0x0
00000000000ff1bc	scvtf.2d	v1, v1
00000000000ff1c0	stp	q0, q1, [sp]
00000000000ff1c4	ldr	x8, [x0]
00000000000ff1c8	ldr	x8, [x8, #0xc0]
00000000000ff1cc	mov	x1, sp
00000000000ff1d0	blr	x8
00000000000ff1d4	ldr	x0, [sp, #0x28]
00000000000ff1d8	ldr	x8, [x0]
00000000000ff1dc	ldr	x8, [x8, #0x368]
00000000000ff1e0	blr	x8
00000000000ff1e4	ldp	x29, x30, [sp, #0x40]
00000000000ff1e8	ldp	x20, x19, [sp, #0x30]
00000000000ff1ec	add	sp, sp, #0x50
00000000000ff1f0	ret
00000000000ff1f4	bl	___clang_call_terminate
00000000000ff1f8	mov	x19, x0
00000000000ff1fc	ldr	x0, [sp, #0x28]
00000000000ff200	ldr	x8, [x0]
00000000000ff204	ldr	x8, [x8, #0x368]
00000000000ff208	blr	x8
00000000000ff20c	mov	x0, x19
00000000000ff210	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff214	bl	___clang_call_terminate
```

### `DrawingCanvasPort::MovePenRel(int, int)`

- **符号原名**：`__ZN17DrawingCanvasPort10MovePenRelEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000000ff964	stp	d9, d8, [sp, #-0x50]!
00000000000ff968	stp	x24, x23, [sp, #0x10]
00000000000ff96c	stp	x22, x21, [sp, #0x20]
00000000000ff970	stp	x20, x19, [sp, #0x30]
00000000000ff974	stp	x29, x30, [sp, #0x40]
00000000000ff978	add	x29, sp, #0x40
00000000000ff97c	mov	x20, x2
00000000000ff980	mov	x21, x1
00000000000ff984	mov	x19, x0
00000000000ff988	bl	__ZNK10CwPortBase8GetScaleEv
00000000000ff98c	cbz	x0, 0xff9e0
00000000000ff990	mov	x0, x19
00000000000ff994	bl	__ZNK10CwPortBase8GetScaleEv
00000000000ff998	mov	x22, x0
00000000000ff99c	ldp	d0, d8, [x19, #0xa8]
00000000000ff9a0	bl	__ZNK8DocScale17InternToCurXCoordEd
00000000000ff9a4	mov	x23, x0
00000000000ff9a8	mov	x0, x22
00000000000ff9ac	fmov	d0, d8
00000000000ff9b0	bl	__ZNK8DocScale17InternToCurYCoordEd
00000000000ff9b4	add	w1, w23, w21
00000000000ff9b8	add	w2, w0, w20
00000000000ff9bc	ldr	x8, [x19]
00000000000ff9c0	ldr	x3, [x8, #0x10]
00000000000ff9c4	mov	x0, x19
00000000000ff9c8	ldp	x29, x30, [sp, #0x40]
00000000000ff9cc	ldp	x20, x19, [sp, #0x30]
00000000000ff9d0	ldp	x22, x21, [sp, #0x20]
00000000000ff9d4	ldp	x24, x23, [sp, #0x10]
00000000000ff9d8	ldp	d9, d8, [sp], #0x50
00000000000ff9dc	br	x3
00000000000ff9e0	scvtf	d0, w21
00000000000ff9e4	scvtf	d1, w20
00000000000ff9e8	ldr	x8, [x19]
00000000000ff9ec	ldr	x1, [x8, #0x260]
00000000000ff9f0	mov	x0, x19
00000000000ff9f4	ldp	x29, x30, [sp, #0x40]
00000000000ff9f8	ldp	x20, x19, [sp, #0x30]
00000000000ff9fc	ldp	x22, x21, [sp, #0x20]
00000000000ffa00	ldp	x24, x23, [sp, #0x10]
00000000000ffa04	ldp	d9, d8, [sp], #0x50
00000000000ffa08	br	x1
```

### `DrawingCanvasPort::DrawLineRel(int, int)`

- **符号原名**：`__ZN17DrawingCanvasPort11DrawLineRelEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000000ffa98	stp	d9, d8, [sp, #-0x50]!
00000000000ffa9c	stp	x24, x23, [sp, #0x10]
00000000000ffaa0	stp	x22, x21, [sp, #0x20]
00000000000ffaa4	stp	x20, x19, [sp, #0x30]
00000000000ffaa8	stp	x29, x30, [sp, #0x40]
00000000000ffaac	add	x29, sp, #0x40
00000000000ffab0	mov	x20, x2
00000000000ffab4	mov	x21, x1
00000000000ffab8	mov	x19, x0
00000000000ffabc	bl	__ZNK10CwPortBase8GetScaleEv
00000000000ffac0	cbz	x0, 0xffb14
00000000000ffac4	mov	x0, x19
00000000000ffac8	bl	__ZNK10CwPortBase8GetScaleEv
00000000000ffacc	mov	x22, x0
00000000000ffad0	ldp	d0, d8, [x19, #0xa8]
00000000000ffad4	bl	__ZNK8DocScale17InternToCurXCoordEd
00000000000ffad8	mov	x23, x0
00000000000ffadc	mov	x0, x22
00000000000ffae0	fmov	d0, d8
00000000000ffae4	bl	__ZNK8DocScale17InternToCurYCoordEd
00000000000ffae8	add	w1, w23, w21
00000000000ffaec	add	w2, w0, w20
00000000000ffaf0	ldr	x8, [x19]
00000000000ffaf4	ldr	x3, [x8, #0x20]
00000000000ffaf8	mov	x0, x19
00000000000ffafc	ldp	x29, x30, [sp, #0x40]
00000000000ffb00	ldp	x20, x19, [sp, #0x30]
00000000000ffb04	ldp	x22, x21, [sp, #0x20]
00000000000ffb08	ldp	x24, x23, [sp, #0x10]
00000000000ffb0c	ldp	d9, d8, [sp], #0x50
00000000000ffb10	br	x3
00000000000ffb14	scvtf	d0, w21
00000000000ffb18	scvtf	d1, w20
00000000000ffb1c	ldr	x8, [x19]
00000000000ffb20	ldr	x1, [x8, #0x268]
00000000000ffb24	mov	x0, x19
00000000000ffb28	ldp	x29, x30, [sp, #0x40]
00000000000ffb2c	ldp	x20, x19, [sp, #0x30]
00000000000ffb30	ldp	x22, x21, [sp, #0x20]
00000000000ffb34	ldp	x24, x23, [sp, #0x10]
00000000000ffb38	ldp	d9, d8, [sp], #0x50
00000000000ffb3c	br	x1
```

### `DrawingCanvasPort::SetClipPoly(CwPoly const&)`

- **符号原名**：`__ZN17DrawingCanvasPort11SetClipPolyERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000000ffc8c	sub	sp, sp, #0x60
00000000000ffc90	stp	x20, x19, [sp, #0x40]
00000000000ffc94	stp	x29, x30, [sp, #0x50]
00000000000ffc98	add	x29, sp, #0x50
00000000000ffc9c	mov	x20, x1
00000000000ffca0	mov	x19, x0
00000000000ffca4	ldr	x0, [x0, #0x88]
00000000000ffca8	ldr	x8, [x0]
00000000000ffcac	ldr	x8, [x8, #0x10]
00000000000ffcb0	blr	x8
00000000000ffcb4	cbz	w0, 0xffd10
00000000000ffcb8	ldr	x1, [x19, #0x88]
00000000000ffcbc	mov	x0, sp
00000000000ffcc0	bl	__ZN13DrawingCanvas19TransformStateSaverC1ERS_
00000000000ffcc4	mov	x0, x19
00000000000ffcc8	bl	__ZN17DrawingCanvasPort22ApplyInternCoordSystemEv
00000000000ffccc	ldr	x0, [x19, #0x88]
00000000000ffcd0	ldr	x8, [x0]
00000000000ffcd4	ldr	x8, [x8, #0x60]
00000000000ffcd8	blr	x8
00000000000ffcdc	mov	x0, x19
00000000000ffce0	mov	x1, x20
00000000000ffce4	bl	__ZN17DrawingCanvasPort23AddPolygonToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000000ffce8	ldr	x0, [x19, #0x88]
00000000000ffcec	ldr	x8, [x0]
00000000000ffcf0	ldr	x8, [x8, #0x68]
00000000000ffcf4	blr	x8
00000000000ffcf8	ldr	x0, [x19, #0x88]
00000000000ffcfc	ldr	x8, [x0]
00000000000ffd00	ldr	x8, [x8, #0xd0]
00000000000ffd04	blr	x8
00000000000ffd08	mov	x0, sp
00000000000ffd0c	bl	__ZN13DrawingCanvas19TransformStateSaverD1Ev
00000000000ffd10	ldp	x29, x30, [sp, #0x50]
00000000000ffd14	ldp	x20, x19, [sp, #0x40]
00000000000ffd18	add	sp, sp, #0x60
00000000000ffd1c	ret
00000000000ffd20	mov	x19, x0
00000000000ffd24	mov	x0, sp
00000000000ffd28	bl	__ZN13DrawingCanvas19TransformStateSaverD1Ev
00000000000ffd2c	mov	x0, x19
00000000000ffd30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::DrawingCanvasPort(std::__1::shared_ptr<DrawingCanvas>)`

- **符号原名**：`__ZN17DrawingCanvasPortC2ENSt3__110shared_ptrI13DrawingCanvasEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
00000000000fd8e0	stp	x22, x21, [sp, #-0x30]!
00000000000fd8e4	stp	x20, x19, [sp, #0x10]
00000000000fd8e8	stp	x29, x30, [sp, #0x20]
00000000000fd8ec	add	x29, sp, #0x20
00000000000fd8f0	mov	x21, x1
00000000000fd8f4	mov	x19, x0
00000000000fd8f8	bl	__ZN10CwPortBaseC2Ev
00000000000fd8fc	adrp	x8, 1414 ; 0x683000
00000000000fd900	add	x8, x8, #0x860
00000000000fd904	str	x8, [x0]
00000000000fd908	mov	x20, x0
00000000000fd90c	ldp	x9, x8, [x21]
00000000000fd910	str	x9, [x20, #0x88]!
00000000000fd914	str	x8, [x0, #0x90]
00000000000fd918	cbz	x8, 0xfd928
00000000000fd91c	add	x8, x8, #0x8
00000000000fd920	mov	w9, #0x1
00000000000fd924	ldadd	x9, x8, [x8]
00000000000fd928	adrp	x8, 1166 ; 0x58b000
00000000000fd92c	ldr	q0, [x8, #0x5d0]
00000000000fd930	stur	q0, [x19, #0x98]
00000000000fd934	stp	xzr, xzr, [x19, #0xb0]
00000000000fd938	str	xzr, [x19, #0xa8]
00000000000fd93c	add	x0, x19, #0xc0
00000000000fd940	fmov	d0, #20.00000000
00000000000fd944	mov	w1, #-0x1
00000000000fd948	bl	__ZN4FontC1Esd
00000000000fd94c	stp	xzr, xzr, [x19, #0xd8]
00000000000fd950	str	xzr, [x19, #0xe8]
00000000000fd954	mov	x0, x19
00000000000fd958	ldp	x29, x30, [sp, #0x20]
00000000000fd95c	ldp	x20, x19, [sp, #0x10]
00000000000fd960	ldp	x22, x21, [sp], #0x30
00000000000fd964	ret
00000000000fd968	mov	x21, x0
00000000000fd96c	mov	x0, x20
00000000000fd970	bl	__ZNSt3__110shared_ptrI13DrawingCanvasED2B8ue170006Ev
00000000000fd974	mov	x0, x19
00000000000fd978	bl	__ZN10CwPortBaseD2Ev
00000000000fd97c	mov	x0, x21
00000000000fd980	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::SetUIFont()`

- **符号原名**：`__ZN17DrawingCanvasPort9SetUIFontEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000100cd0	sub	sp, sp, #0x40
0000000000100cd4	stp	x20, x19, [sp, #0x20]
0000000000100cd8	stp	x29, x30, [sp, #0x30]
0000000000100cdc	add	x29, sp, #0x30
0000000000100ce0	mov	x19, x0
0000000000100ce4	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
0000000000100ce8	mov	x20, x0
0000000000100cec	adrp	x1, 1304 ; 0x618000
0000000000100cf0	add	x1, x1, #0x984 ; literal pool for: "Tahoma"
0000000000100cf4	add	x0, sp, #0x8
0000000000100cf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000100cfc	ldr	x8, [x20]
0000000000100d00	ldr	x8, [x8, #0x20]
0000000000100d04	add	x1, sp, #0x8
0000000000100d08	mov	x0, x20
0000000000100d0c	mov	w2, #0x0
0000000000100d10	blr	x8
0000000000100d14	mov	x1, x0
0000000000100d18	ldr	x8, [x19]
0000000000100d1c	ldr	x8, [x8, #0x2c0]
0000000000100d20	fmov	d0, #12.00000000
0000000000100d24	mov	x0, x19
0000000000100d28	mov	w2, #0x0
0000000000100d2c	blr	x8
0000000000100d30	ldrsb	w8, [sp, #0x1f]
0000000000100d34	tbz	w8, #0x1f, 0x100d40
0000000000100d38	ldr	x0, [sp, #0x8]
0000000000100d3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000100d40	ldp	x29, x30, [sp, #0x30]
0000000000100d44	ldp	x20, x19, [sp, #0x20]
0000000000100d48	add	sp, sp, #0x40
0000000000100d4c	ret
0000000000100d50	mov	x19, x0
0000000000100d54	ldrsb	w8, [sp, #0x1f]
0000000000100d58	tbz	w8, #0x1f, 0x100d64
0000000000100d5c	ldr	x0, [sp, #0x8]
0000000000100d60	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000100d64	mov	x0, x19
0000000000100d68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::PaintRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN17DrawingCanvasPort9PaintRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000000ff218	sub	sp, sp, #0x30
00000000000ff21c	stp	x20, x19, [sp, #0x10]
00000000000ff220	stp	x29, x30, [sp, #0x20]
00000000000ff224	add	x29, sp, #0x20
00000000000ff228	mov	x19, x1
00000000000ff22c	mov	x20, x0
00000000000ff230	ldr	x0, [x0, #0x88]
00000000000ff234	ldr	x8, [x0]
00000000000ff238	ldr	x8, [x8, #0x10]
00000000000ff23c	blr	x8
00000000000ff240	cbz	w0, 0xff27c
00000000000ff244	mov	x0, sp
00000000000ff248	mov	x1, x20
00000000000ff24c	mov	w2, #0x0
00000000000ff250	mov	w3, #0x2
00000000000ff254	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000ff258	ldr	x0, [x20, #0x88]
00000000000ff25c	ldr	x8, [x0]
00000000000ff260	ldr	x8, [x8, #0xc0]
00000000000ff264	mov	x1, x19
00000000000ff268	blr	x8
00000000000ff26c	ldr	x0, [sp, #0x8]
00000000000ff270	ldr	x8, [x0]
00000000000ff274	ldr	x8, [x8, #0x368]
00000000000ff278	blr	x8
00000000000ff27c	ldp	x29, x30, [sp, #0x20]
00000000000ff280	ldp	x20, x19, [sp, #0x10]
00000000000ff284	add	sp, sp, #0x30
00000000000ff288	ret
00000000000ff28c	bl	___clang_call_terminate
00000000000ff290	mov	x19, x0
00000000000ff294	ldr	x0, [sp, #0x8]
00000000000ff298	ldr	x8, [x0]
00000000000ff29c	ldr	x8, [x8, #0x368]
00000000000ff2a0	blr	x8
00000000000ff2a4	mov	x0, x19
00000000000ff2a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000ff2ac	bl	___clang_call_terminate
```

### `DrawingCanvasPort::AddPolyToPath(CwPoly const&)`

- **符号原名**：`__ZN17DrawingCanvasPort13AddPolyToPathERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000000fdc6c	sub	sp, sp, #0x60
00000000000fdc70	stp	x20, x19, [sp, #0x40]
00000000000fdc74	stp	x29, x30, [sp, #0x50]
00000000000fdc78	add	x29, sp, #0x50
00000000000fdc7c	ldp	x9, x8, [x1]
00000000000fdc80	sub	x8, x8, x9
00000000000fdc84	lsr	x8, x8, #3
00000000000fdc88	mov	w9, #0xaaab
00000000000fdc8c	movk	w9, #0xaaaa, lsl #16
00000000000fdc90	mul	w8, w8, w9
00000000000fdc94	cmp	w8, #0x3
00000000000fdc98	b.lt	0xfdcd8
00000000000fdc9c	mov	x19, x1
00000000000fdca0	mov	x20, x0
00000000000fdca4	ldr	x0, [x0, #0x88]
00000000000fdca8	ldr	x8, [x0]
00000000000fdcac	ldr	x8, [x8, #0x10]
00000000000fdcb0	blr	x8
00000000000fdcb4	cbz	w0, 0xfdcd8
00000000000fdcb8	mov	x0, sp
00000000000fdcbc	mov	x1, x20
00000000000fdcc0	bl	__ZN12_GLOBAL__N_122InternCoordSystemSetupC1ER17DrawingCanvasPort
00000000000fdcc4	mov	x0, x20
00000000000fdcc8	mov	x1, x19
00000000000fdccc	bl	__ZN17DrawingCanvasPort23AddPolygonToCurrentPathERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE
00000000000fdcd0	mov	x0, sp
00000000000fdcd4	bl	__ZN13DrawingCanvas19TransformStateSaverD1Ev
00000000000fdcd8	ldp	x29, x30, [sp, #0x50]
00000000000fdcdc	ldp	x20, x19, [sp, #0x40]
00000000000fdce0	add	sp, sp, #0x60
00000000000fdce4	ret
00000000000fdce8	mov	x19, x0
00000000000fdcec	mov	x0, sp
00000000000fdcf0	bl	__ZN13DrawingCanvas19TransformStateSaverD1Ev
00000000000fdcf4	mov	x0, x19
00000000000fdcf8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DrawingCanvasPort::FillPath()`

- **符号原名**：`__ZN17DrawingCanvasPort8FillPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000000fe048	sub	sp, sp, #0x30
00000000000fe04c	stp	x20, x19, [sp, #0x10]
00000000000fe050	stp	x29, x30, [sp, #0x20]
00000000000fe054	add	x29, sp, #0x20
00000000000fe058	mov	x19, x0
00000000000fe05c	ldr	x0, [x0, #0x88]
00000000000fe060	ldr	x8, [x0]
00000000000fe064	ldr	x8, [x8, #0x10]
00000000000fe068	blr	x8
00000000000fe06c	cbz	w0, 0xfe0a4
00000000000fe070	mov	x0, sp
00000000000fe074	mov	x1, x19
00000000000fe078	mov	w2, #0x0
00000000000fe07c	mov	w3, #0x2
00000000000fe080	bl	__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE
00000000000fe084	ldr	x0, [x19, #0x88]
00000000000fe088	ldr	x8, [x0]
00000000000fe08c	ldr	x8, [x8, #0xb0]
00000000000fe090	blr	x8
00000000000fe094	ldr	x0, [sp, #0x8]
00000000000fe098	ldr	x8, [x0]
00000000000fe09c	ldr	x8, [x8, #0x368]
00000000000fe0a0	blr	x8
00000000000fe0a4	ldp	x29, x30, [sp, #0x20]
00000000000fe0a8	ldp	x20, x19, [sp, #0x10]
00000000000fe0ac	add	sp, sp, #0x30
00000000000fe0b0	ret
00000000000fe0b4	bl	___clang_call_terminate
00000000000fe0b8	mov	x19, x0
00000000000fe0bc	ldr	x0, [sp, #0x8]
00000000000fe0c0	ldr	x8, [x0]
00000000000fe0c4	ldr	x8, [x8, #0x368]
00000000000fe0c8	blr	x8
00000000000fe0cc	mov	x0, x19
00000000000fe0d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000fe0d4	bl	___clang_call_terminate
```

### `DrawingCanvasPort::MovePenAbs(int, int)`

- **符号原名**：`__ZN17DrawingCanvasPort10MovePenAbsEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000000ff8d8	stp	d9, d8, [sp, #-0x40]!
00000000000ff8dc	stp	x22, x21, [sp, #0x10]
00000000000ff8e0	stp	x20, x19, [sp, #0x20]
00000000000ff8e4	stp	x29, x30, [sp, #0x30]
00000000000ff8e8	add	x29, sp, #0x30
00000000000ff8ec	mov	x20, x2
00000000000ff8f0	mov	x21, x1
00000000000ff8f4	mov	x19, x0
00000000000ff8f8	bl	__ZNK10CwPortBase8GetScaleEv
00000000000ff8fc	cbz	x0, 0xff93c
00000000000ff900	mov	x0, x19
00000000000ff904	bl	__ZNK10CwPortBase8GetScaleEv
00000000000ff908	mov	x22, x0
00000000000ff90c	scvtf	d0, w21
00000000000ff910	bl	__ZNK8DocScale17CurToInternXCoordEd
00000000000ff914	fmov	d8, d0
00000000000ff918	scvtf	d0, w20
00000000000ff91c	mov	x0, x22
00000000000ff920	bl	__ZNK8DocScale17CurToInternYCoordEd
00000000000ff924	fmov	d1, d0
00000000000ff928	ldr	x8, [x19]
00000000000ff92c	ldr	x1, [x8, #0x258]
00000000000ff930	mov	x0, x19
00000000000ff934	fmov	d0, d8
00000000000ff938	b	0xff950
00000000000ff93c	scvtf	d0, w21
00000000000ff940	scvtf	d1, w20
00000000000ff944	ldr	x8, [x19]
00000000000ff948	ldr	x1, [x8, #0x258]
00000000000ff94c	mov	x0, x19
00000000000ff950	ldp	x29, x30, [sp, #0x30]
00000000000ff954	ldp	x20, x19, [sp, #0x20]
00000000000ff958	ldp	x22, x21, [sp, #0x10]
00000000000ff95c	ldp	d9, d8, [sp], #0x40
00000000000ff960	br	x1
```

### `DrawingCanvasPort::DrawLineAbs(int, int)`

- **符号原名**：`__ZN17DrawingCanvasPort11DrawLineAbsEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000000ffa0c	stp	d9, d8, [sp, #-0x40]!
00000000000ffa10	stp	x22, x21, [sp, #0x10]
00000000000ffa14	stp	x20, x19, [sp, #0x20]
00000000000ffa18	stp	x29, x30, [sp, #0x30]
00000000000ffa1c	add	x29, sp, #0x30
00000000000ffa20	mov	x20, x2
00000000000ffa24	mov	x21, x1
00000000000ffa28	mov	x19, x0
00000000000ffa2c	bl	__ZNK10CwPortBase8GetScaleEv
00000000000ffa30	cbz	x0, 0xffa70
00000000000ffa34	mov	x0, x19
00000000000ffa38	bl	__ZNK10CwPortBase8GetScaleEv
00000000000ffa3c	mov	x22, x0
00000000000ffa40	scvtf	d0, w21
00000000000ffa44	bl	__ZNK8DocScale17CurToInternXCoordEd
00000000000ffa48	fmov	d8, d0
00000000000ffa4c	scvtf	d0, w20
00000000000ffa50	mov	x0, x22
00000000000ffa54	bl	__ZNK8DocScale17CurToInternYCoordEd
00000000000ffa58	fmov	d1, d0
00000000000ffa5c	ldr	x8, [x19]
00000000000ffa60	ldr	x1, [x8, #0x268]
00000000000ffa64	mov	x0, x19
00000000000ffa68	fmov	d0, d8
00000000000ffa6c	b	0xffa84
00000000000ffa70	scvtf	d0, w21
00000000000ffa74	scvtf	d1, w20
00000000000ffa78	ldr	x8, [x19]
00000000000ffa7c	ldr	x1, [x8, #0x268]
00000000000ffa80	mov	x0, x19
00000000000ffa84	ldp	x29, x30, [sp, #0x30]
00000000000ffa88	ldp	x20, x19, [sp, #0x20]
00000000000ffa8c	ldp	x22, x21, [sp, #0x10]
00000000000ffa90	ldp	d9, d8, [sp], #0x40
00000000000ffa94	br	x1
```

### `DrawingCanvasPort::SetOrigin(int, int)`

- **符号原名**：`__ZN17DrawingCanvasPort9SetOriginEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000000fe144	stp	x22, x21, [sp, #-0x30]!
00000000000fe148	stp	x20, x19, [sp, #0x10]
00000000000fe14c	stp	x29, x30, [sp, #0x20]
00000000000fe150	add	x29, sp, #0x20
00000000000fe154	mov	x20, x2
00000000000fe158	mov	x21, x1
00000000000fe15c	mov	x19, x0
00000000000fe160	ldr	x0, [x0, #0x88]
00000000000fe164	ldr	x8, [x0]
00000000000fe168	ldr	x8, [x8, #0x10]
00000000000fe16c	blr	x8
00000000000fe170	cbz	w0, 0xfe1b0
00000000000fe174	ldr	x0, [x19, #0x88]
00000000000fe178	ldp	w8, w9, [x19, #0x98]
00000000000fe17c	scvtf	d0, w8
00000000000fe180	scvtf	d1, w9
00000000000fe184	ldr	x8, [x0]
00000000000fe188	ldr	x8, [x8, #0x100]
00000000000fe18c	blr	x8
00000000000fe190	neg	w8, w21
00000000000fe194	scvtf	d0, w8
00000000000fe198	ldr	x0, [x19, #0x88]
00000000000fe19c	neg	w8, w20
00000000000fe1a0	scvtf	d1, w8
00000000000fe1a4	ldr	x8, [x0]
00000000000fe1a8	ldr	x8, [x8, #0x100]
00000000000fe1ac	blr	x8
00000000000fe1b0	stp	w21, w20, [x19, #0x98]
00000000000fe1b4	str	wzr, [x19, #0xa0]
00000000000fe1b8	ldp	x29, x30, [sp, #0x20]
00000000000fe1bc	ldp	x20, x19, [sp, #0x10]
00000000000fe1c0	ldp	x22, x21, [sp], #0x30
00000000000fe1c4	ret
```

### `DrawingCanvasPort::GraphicsStateSetup::GraphicsStateSetup(DrawingCanvasPort&, DrawingCanvasPort::CoordSystem, DrawingCanvasPort::GraphicsMode)`

- **符号原名**：`__ZN17DrawingCanvasPort18GraphicsStateSetupC2ERS_NS_11CoordSystemENS_12GraphicsModeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
0000000000100ff4	stp	x22, x21, [sp, #-0x30]!
0000000000100ff8	stp	x20, x19, [sp, #0x10]
0000000000100ffc	stp	x29, x30, [sp, #0x20]
0000000000101000	add	x29, sp, #0x20
0000000000101004	mov	x20, x3
0000000000101008	mov	x21, x2
000000000010100c	mov	x19, x0
0000000000101010	stp	x1, x1, [x0]
0000000000101014	ldr	x8, [x1]
0000000000101018	ldr	x8, [x8, #0x360]
000000000010101c	mov	x0, x1
0000000000101020	blr	x8
0000000000101024	cbnz	w21, 0x101030
0000000000101028	ldr	x0, [x19]
000000000010102c	bl	__ZN17DrawingCanvasPort22ApplyInternCoordSystemEv
0000000000101030	cbz	w20, 0x101044
0000000000101034	ldr	x0, [x19]
0000000000101038	mov	x1, x21
000000000010103c	mov	x2, x20
0000000000101040	bl	__ZN17DrawingCanvasPort18SetupGraphicsStateENS_11CoordSystemENS_12GraphicsModeE
0000000000101044	mov	x0, x19
0000000000101048	ldp	x29, x30, [sp, #0x20]
000000000010104c	ldp	x20, x19, [sp, #0x10]
0000000000101050	ldp	x22, x21, [sp], #0x30
0000000000101054	ret
0000000000101058	mov	x20, x0
000000000010105c	ldr	x0, [x19, #0x8]
0000000000101060	ldr	x8, [x0]
0000000000101064	ldr	x8, [x8, #0x368]
0000000000101068	blr	x8
000000000010106c	mov	x0, x20
0000000000101070	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000101074	bl	___clang_call_terminate
```

