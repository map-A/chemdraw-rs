# 类反汇编规范：`CwCoreGraphicsPort`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：122

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwCoreGraphicsPort::IsNativelyDoubleBuffered() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::CwCoreGraphicsPort()` | 22 | Medium |
| `CwCoreGraphicsPort::CwCoreGraphicsPort()` | 22 | Medium |
| `CwCoreGraphicsPort::CwCoreGraphicsPort(CGContext*)` | 34 | Complex |
| `CwCoreGraphicsPort::SetQuartzContext(CGContext*)` | 15 | Medium |
| `CwCoreGraphicsPort::CwCoreGraphicsPort(CGContext*)` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::~CwCoreGraphicsPort()` | 15 | Medium |
| `CwCoreGraphicsPort::InvalidateCoreTextFontAttributes()` | 15 | Medium |
| `CwCoreGraphicsPort::~CwCoreGraphicsPort()` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::~CwCoreGraphicsPort()` | 5 | Medium |
| `CwCoreGraphicsPort::GetRawQuartzContext() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::GetQuartzContext() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::GetClipRect() const` | 20 | Medium |
| `CwCoreGraphicsPort::BeginPath()` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::ClosePath()` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::AddRectToPath(cs::RectTemplate<double> const&)` | 48 | Complex |
| `CwCoreGraphicsPort::AddPolyToPath(CwPoly const&)` | 84 | Complex |
| `CwCoreGraphicsPort::AddOvalToPath(cs::RectTemplate<double> const&)` | 48 | Complex |
| `CwCoreGraphicsPort::AddBezierSplineToPath(BezierSpline const&)` | 111 | Complex |
| `CwCoreGraphicsPort::FillPath()` | 50 | Complex |
| `CwCoreGraphicsPort::SetContextFillColor(CDColor const&) const` | 26 | Medium |
| `CwCoreGraphicsPort::EvenOddClip()` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::SaveGraphicsState()` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::RestoreGraphicsState()` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::SetClipRect(cs::RectTemplate<int> const&)` | 19 | Medium |
| `CwCoreGraphicsPort::GetVisibleClipRect() const` | 3 | Trivial/Inline |
| `CwCoreGraphicsPort::InvalAll()` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::InvalRect(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::ValidateRect(cs::RectTemplate<int> const&)` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::GetOrigin() const` | 5 | Medium |
| `CwCoreGraphicsPort::SetOrigin(int, int)` | 26 | Medium |
| `CwCoreGraphicsPort::GetPenSize() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::GetPenLocX() const` | 3 | Trivial/Inline |
| `CwCoreGraphicsPort::GetPenLocY() const` | 3 | Trivial/Inline |
| `CwCoreGraphicsPort::GetPenMode() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::ResetPenState()` | 39 | Complex |
| `CwCoreGraphicsPort::GetPenState(void*&) const` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::SetColorPenMode(DrawMode)` | 3 | Trivial/Inline |
| `CwCoreGraphicsPort::SetPenMode(DrawMode)` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::SetPenState(void*&)` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::SetPenSize(unsigned int)` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::SetRotationAngle(double)` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::GetRotationAngle() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::CanDoGradients() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::SetForeColor(CDColor const&)` | 9 | Medium |
| `CwCoreGraphicsPort::FlushBuffer()` | 4 | Trivial/Inline |
| `CwCoreGraphicsPort::DrawText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<int> const&, double)` | 133 | Complex |
| `CwCoreGraphicsPort::GetTextStyle() const` | 30 | Medium |
| `CwCoreGraphicsPort::GetCoreTextAttributes() const` | 17 | Medium |
| `CwCoreGraphicsPort::DrawCoreTextAtAngle(__CTLine const*, CGContext*, double)` | 85 | Complex |
| `CwCoreGraphicsPort::DrawText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&, double)` | 149 | Complex |
| `CwCoreGraphicsPort::GetInternCoreTextAttributes() const` | 31 | Medium |
| `CwCoreGraphicsPort::GetTextFudge() const` | 9 | Medium |
| `CwCoreGraphicsPort::EraseRect(cs::RectTemplate<int> const&)` | 61 | Complex |
| `CwCoreGraphicsPort::AddCurRectToPath(CGContext*, cs::RectTemplate<int> const&)` | 10 | Medium |
| `CwCoreGraphicsPort::Erase()` | 23 | Medium |
| `CwCoreGraphicsPort::RenderPrimitivesWithColor(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, CDColor const&)` | 437 | Complex |
| `CwCoreGraphicsPort::SetContextStrokeColor(CDColor const&) const` | 26 | Medium |
| `CwCoreGraphicsPort::AddRoundRectToPath(CGContext*, CGRect&, float, float)` | 88 | Complex |
| `CwCoreGraphicsPort::AddRectToPath(CGContext*, cs::RectTemplate<double> const&, DocScale const*)` | 11 | Medium |
| `CwCoreGraphicsPort::AddUnscaledPolygonToPath(CGContext*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, DocScale const*, bool)` | 76 | Complex |
| `CwCoreGraphicsPort::AddBezierToPath(CGContext*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, bool, DocScale const*)` | 166 | Complex |
| `CwCoreGraphicsPort::HiliteRect(cs::RectTemplate<int> const&)` | 90 | Complex |
| `CwCoreGraphicsPort::HiliteFrameRect(cs::RectTemplate<int> const&)` | 100 | Complex |
| `CwCoreGraphicsPort::FrameRect(cs::RectTemplate<int> const&)` | 63 | Complex |
| `CwCoreGraphicsPort::PaintRect(cs::RectTemplate<int> const&)` | 55 | Complex |
| `CwCoreGraphicsPort::PaintRect(cs::RectTemplate<double> const&)` | 56 | Complex |
| `CwCoreGraphicsPort::BannerRect(cs::RectTemplate<int> const&, bool)` | 74 | Complex |
| `CwCoreGraphicsPort::FrameOval(cs::RectTemplate<double> const&)` | 72 | Complex |
| `CwCoreGraphicsPort::GetInternPenSize() const` | 26 | Medium |
| `CwCoreGraphicsPort::PaintOval(cs::RectTemplate<double> const&)` | 67 | Complex |
| `CwCoreGraphicsPort::EraseOval(cs::RectTemplate<double> const&)` | 67 | Complex |
| `CwCoreGraphicsPort::ShadowOval(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)` | 168 | Complex |
| `CwCoreGraphicsPort::FrameRoundRect(cs::RectTemplate<double> const&, double, double)` | 103 | Complex |
| `CwCoreGraphicsPort::FrameRoundRect(cs::RectTemplate<int> const&, int, int)` | 77 | Complex |
| `CwCoreGraphicsPort::FrameArc(cs::RectTemplate<double> const&, short, short)` | 86 | Complex |
| `CwCoreGraphicsPort::AddArcToPath(CGContext*, CGRect const&, float, float)` | 46 | Complex |
| `CwCoreGraphicsPort::MovePenAbs(int, int)` | 32 | Medium |
| `CwCoreGraphicsPort::MovePenRel(int, int)` | 38 | Complex |
| `CwCoreGraphicsPort::DrawLineAbs(int, int)` | 131 | Complex |
| `CwCoreGraphicsPort::DrawLineRel(int, int)` | 162 | Complex |
| `CwCoreGraphicsPort::MovePenAbs(double, double)` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::MovePenRel(double, double)` | 6 | Medium |
| `CwCoreGraphicsPort::DrawLineAbs(double, double)` | 79 | Complex |
| `CwCoreGraphicsPort::DrawLineRel(double, double)` | 24 | Medium |
| `CwCoreGraphicsPort::SetClipPoly(CwPoly const&)` | 21 | Medium |
| `CwCoreGraphicsPort::PaintPolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 55 | Complex |
| `CwCoreGraphicsPort::AddPolygonToPath(DocScale const*, CGContext*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 71 | Complex |
| `CwCoreGraphicsPort::ErasePolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 55 | Complex |
| `CwCoreGraphicsPort::FramePolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 66 | Complex |
| `CwCoreGraphicsPort::ScalePolygon(std::__1::vector<cs::PointTemplate3D<int>, std::__1::allocator<cs::PointTemplate3D<int>>> const&, int, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&)` | 59 | Complex |
| `CwCoreGraphicsPort::DrawBeziersAbs(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, bool, bool, bool)` | 144 | Complex |
| `CwCoreGraphicsPort::AddBezierToPathWithSmoothCorners(CGContext*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)` | 131 | Complex |
| `CwCoreGraphicsPort::DrawBezierShadowAbs(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::PointTemplate3D<double> const&)` | 190 | Complex |
| `CwCoreGraphicsPort::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&, double)` | 67 | Complex |
| `CwCoreGraphicsPort::DrawCGImage(CGImage*, CGRect const&, double)` | 115 | Complex |
| `CwCoreGraphicsPort::DrawPDFDocument(CGPDFDocument*, CGRect const&, double)` | 123 | Complex |
| `CwCoreGraphicsPort::SetFont(short, double, unsigned char)` | 4 | Trivial/Inline |
| `CwCoreGraphicsPort::SetFontSize(double)` | 21 | Medium |
| `CwCoreGraphicsPort::GetFontFamily() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::GetFontFace() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::SetFontFace(unsigned char)` | 23 | Medium |
| `CwCoreGraphicsPort::GetFontAscent() const` | 25 | Medium |
| `CwCoreGraphicsPort::GetFontDescent() const` | 25 | Medium |
| `CwCoreGraphicsPort::GetFontSize() const` | 2 | Trivial/Inline |
| `CwCoreGraphicsPort::GetFontHeight() const` | 28 | Medium |
| `CwCoreGraphicsPort::GetFontLeading() const` | 25 | Medium |
| `CwCoreGraphicsPort::GetFontCapHeight() const` | 25 | Medium |
| `CwCoreGraphicsPort::GetCharWidth(unsigned char) const` | 34 | Complex |
| `CwCoreGraphicsPort::GetTextWidth(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 28 | Medium |
| `CwCoreGraphicsPort::SetUIFont()` | 17 | Medium |
| `CwCoreGraphicsPort::SetAppFont()` | 17 | Medium |
| `CwCoreGraphicsPort::GetPointColor(cs::PointTemplate3D<int>, CDColor&, std::__1::vector<CDColor, std::__1::allocator<CDColor>>&) const` | 30 | Medium |
| `CwCoreGraphicsPort::SetContextFillColor(RGBColorFloat const&) const` | 26 | Medium |
| `CwCoreGraphicsPort::SetContextStrokeColor(RGBColorFloat const&) const` | 26 | Medium |
| `CwCoreGraphicsPort::DrawCGImage(CGImage*, CGRect const&, CGRect const&, double)` | 48 | Complex |
| `CwCoreGraphicsPort::ContextLocker::ContextLocker(CwCoreGraphicsPort&, NSGraphicsContext*)` | 39 | Complex |
| `CwCoreGraphicsPort::ContextLocker::ContextLocker(CwCoreGraphicsPort&, NSGraphicsContext*)` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::ContextLocker::ContextLocker(CwCoreGraphicsPort&, CGContext*)` | 58 | Complex |
| `CwCoreGraphicsPort::ContextLocker::ContextLocker(CwCoreGraphicsPort&, CGContext*)` | 1 | Trivial/Inline |
| `CwCoreGraphicsPort::ContextLocker::~ContextLocker()` | 17 | Medium |
| `CwCoreGraphicsPort::ContextLocker::~ContextLocker()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwCoreGraphicsPort::RenderPrimitivesWithColor(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, CDColor const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort25RenderPrimitivesWithColorERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：437 行

```asm
000000000028d030	sub	sp, sp, #0x1c0
000000000028d034	stp	d13, d12, [sp, #0x130]
000000000028d038	stp	d11, d10, [sp, #0x140]
000000000028d03c	stp	d9, d8, [sp, #0x150]
000000000028d040	stp	x28, x27, [sp, #0x160]
000000000028d044	stp	x26, x25, [sp, #0x170]
000000000028d048	stp	x24, x23, [sp, #0x180]
000000000028d04c	stp	x22, x21, [sp, #0x190]
000000000028d050	stp	x20, x19, [sp, #0x1a0]
000000000028d054	stp	x29, x30, [sp, #0x1b0]
000000000028d058	add	x29, sp, #0x1b0
000000000028d05c	mov	x23, x2
000000000028d060	mov	x19, x1
000000000028d064	mov	x20, x0
000000000028d068	adrp	x8, 1005 ; 0x67a000
000000000028d06c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000028d070	ldr	x8, [x8]
000000000028d074	stur	x8, [x29, #-0x90]
000000000028d078	sub	x0, x29, #0xc0
000000000028d07c	mov	x1, x20
000000000028d080	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028d084	ldrb	w22, [x20, #0x20]
000000000028d088	ldr	x8, [x20]
000000000028d08c	ldr	x8, [x8, #0x150]
000000000028d090	mov	x0, x20
000000000028d094	blr	x8
000000000028d098	mov	x21, x0
000000000028d09c	ldr	x8, [x20]
000000000028d0a0	ldr	x8, [x8, #0x150]
000000000028d0a4	mov	x0, x20
000000000028d0a8	blr	x8
000000000028d0ac	cmp	w22, #0x0
000000000028d0b0	cset	w1, ne
000000000028d0b4	scvtf	d0, w21
000000000028d0b8	cmp	w0, #0x0
000000000028d0bc	cset	w2, eq
000000000028d0c0	sub	x0, x29, #0xc0
000000000028d0c4	mov	w3, #0x0
000000000028d0c8	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028d0cc	mov	x21, x0
000000000028d0d0	cbz	x0, 0x28d5f0
000000000028d0d4	add	x0, sp, #0xd0
000000000028d0d8	mov	x1, x20
000000000028d0dc	bl	__ZN15PenStateRestoreC1EP10CwPortBase
000000000028d0e0	ldr	x8, [x20]
000000000028d0e4	ldr	x9, [x8, #0x50]
000000000028d0e8	add	x8, sp, #0xc0
000000000028d0ec	mov	x0, x20
000000000028d0f0	blr	x9
000000000028d0f4	ldr	x8, [x20]
000000000028d0f8	ldr	x8, [x8, #0x2e0]
000000000028d0fc	mov	x0, x20
000000000028d100	blr	x8
000000000028d104	mov	x24, x0
000000000028d108	ldr	x22, [x19]
000000000028d10c	movi.2d	v0, #0000000000000000
000000000028d110	stp	q0, q0, [sp, #0xa0]
000000000028d114	str	q0, [sp, #0x90]
000000000028d118	mov	x0, x20
000000000028d11c	bl	__ZNK10CwPortBase8GetScaleEv
000000000028d120	str	x0, [sp, #0x88]
000000000028d124	add	x8, sp, #0x60
000000000028d128	add	x1, sp, #0xc0
000000000028d12c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
000000000028d130	mov	x0, x20
000000000028d134	mov	x1, x23
000000000028d138	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028d13c	mov	x0, x20
000000000028d140	mov	x1, x23
000000000028d144	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028d148	tbz	w24, #0x3, 0x28d170
000000000028d14c	mov	x0, x21
000000000028d150	mov	w1, #0x1
000000000028d154	bl	0x572bd8 ; symbol stub for: _CGContextSetTextDrawingMode
000000000028d158	sub	x8, x29, #0xb0
000000000028d15c	mov	x0, x20
000000000028d160	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028d164	sub	x1, x29, #0xb0
000000000028d168	mov	x0, x20
000000000028d16c	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028d170	add	x8, sp, #0x50
000000000028d174	mov	x0, x20
000000000028d178	bl	__ZNK10CwPortBase12GetBackColorEv
000000000028d17c	add	x0, sp, #0x40
000000000028d180	bl	__ZN7CDColorC1Ev
000000000028d184	ldr	x8, [x19, #0x8]
000000000028d188	cmp	x22, x8
000000000028d18c	b.eq	0x28d5e0
000000000028d190	sub	x8, x29, #0xb0
000000000028d194	add	x25, x8, #0x10
000000000028d198	adrp	x26, 775 ; 0x594000
000000000028d19c	add	x26, x26, #0x8e8
000000000028d1a0	adrp	x27, 1083 ; 0x6c8000
000000000028d1a4	fmov	d10, #1.00000000
000000000028d1a8	adrp	x28, 775 ; 0x594000
000000000028d1ac	add	x28, x28, #0x8e0
000000000028d1b0	fmov	d11, #-0.50000000
000000000028d1b4	fmov	d12, #0.50000000
000000000028d1b8	ldr	w8, [x22, #0x28]
000000000028d1bc	cmp	w8, #0x7
000000000028d1c0	b.hi	0x28d308
000000000028d1c4	adr	x9, #16
000000000028d1c8	ldrb	w10, [x28, x8]
000000000028d1cc	add	x9, x9, x10, lsl #2
000000000028d1d0	br	x9
000000000028d1d4	ldr	d8, [x22, #0xd0]
000000000028d1d8	fcmp	d8, #0.0
000000000028d1dc	b.le	0x28d258
000000000028d1e0	sub	x8, x29, #0xb0
000000000028d1e4	mov	x0, x22
000000000028d1e8	bl	__ZNK16GraphicPrimitive7GetRectEv
000000000028d1ec	ldp	q0, q1, [sp, #0x60]
000000000028d1f0	stp	q0, q1, [sp, #0x20]
000000000028d1f4	add	x0, sp, #0x20
000000000028d1f8	sub	x1, x29, #0xb0
000000000028d1fc	bl	__ZN2cs12RectTemplateIdE12IntersectionERKS1_
000000000028d200	cbz	w0, 0x28d5b4
000000000028d204	ldr	x1, [sp, #0x88]
000000000028d208	sub	x0, x29, #0xb0
000000000028d20c	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028d210	stp	d0, d1, [sp]
000000000028d214	stp	d2, d3, [sp, #0x10]
000000000028d218	mov	x0, x20
000000000028d21c	bl	__ZNK10CwPortBase8GetScaleEv
000000000028d220	fcmp	d8, #0.0
000000000028d224	fcsel	d0, d12, d11, ge
000000000028d228	ldr	d1, [x0, #0x8]
000000000028d22c	fcmp	d1, #0.0
000000000028d230	fcsel	d1, d10, d1, eq
000000000028d234	fdiv	d1, d8, d1
000000000028d238	fadd	d0, d0, d1
000000000028d23c	fcvtzs	w8, d0
000000000028d240	scvtf	s0, w8
000000000028d244	mov	x1, sp
000000000028d248	mov	x0, x21
000000000028d24c	fmov	s1, s0
000000000028d250	bl	__ZN18CwCoreGraphicsPort18AddRoundRectToPathEP9CGContextR6CGRectff
000000000028d254	b	0x28d308
000000000028d258	sub	x8, x29, #0xb0
000000000028d25c	mov	x0, x22
000000000028d260	bl	__ZNK16GraphicPrimitive7GetRectEv
000000000028d264	ldp	q0, q1, [sp, #0x60]
000000000028d268	stp	q0, q1, [sp, #0x20]
000000000028d26c	add	x0, sp, #0x20
000000000028d270	sub	x1, x29, #0xb0
000000000028d274	bl	__ZN2cs12RectTemplateIdE12IntersectionERKS1_
000000000028d278	cbz	w0, 0x28d5b4
000000000028d27c	ldr	x1, [sp, #0x88]
000000000028d280	sub	x0, x29, #0xb0
000000000028d284	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028d288	mov	x0, x21
000000000028d28c	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028d290	b	0x28d308
000000000028d294	sub	x8, x29, #0xb0
000000000028d298	mov	x0, x22
000000000028d29c	bl	__ZNK16GraphicPrimitive7GetRectEv
000000000028d2a0	ldp	q0, q1, [sp, #0x60]
000000000028d2a4	stp	q0, q1, [sp, #0x20]
000000000028d2a8	add	x0, sp, #0x20
000000000028d2ac	sub	x1, x29, #0xb0
000000000028d2b0	bl	__ZN2cs12RectTemplateIdE12IntersectionERKS1_
000000000028d2b4	cbz	w0, 0x28d5b4
000000000028d2b8	ldr	x1, [sp, #0x88]
000000000028d2bc	sub	x0, x29, #0xb0
000000000028d2c0	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028d2c4	mov	x0, x21
000000000028d2c8	bl	0x572a34 ; symbol stub for: _CGContextAddEllipseInRect
000000000028d2cc	b	0x28d308
000000000028d2d0	add	x1, x22, #0x30
000000000028d2d4	ldr	x2, [sp, #0x88]
000000000028d2d8	ldrb	w3, [x22, #0xd8]
000000000028d2dc	mov	x0, x21
000000000028d2e0	bl	__ZN18CwCoreGraphicsPort24AddUnscaledPolygonToPathEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEEPK8DocScaleb
000000000028d2e4	b	0x28d308
000000000028d2e8	add	x1, x22, #0x30
000000000028d2ec	ldr	x3, [sp, #0x88]
000000000028d2f0	mov	x0, x21
000000000028d2f4	mov	w2, #0x0
000000000028d2f8	bl	__ZN18CwCoreGraphicsPort15AddBezierToPathEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEEbPK8DocScale
000000000028d2fc	b	0x28d308
000000000028d300	ldur	q0, [x22, #0xb8]
000000000028d304	str	q0, [sp, #0x40]
000000000028d308	ldr	w8, [x22, #0x2c]
000000000028d30c	cmp	w8, #0xb
000000000028d310	b.hi	0x28d5b4
000000000028d314	adr	x9, #16
000000000028d318	ldrb	w10, [x26, x8]
000000000028d31c	add	x9, x9, x10, lsl #2
000000000028d320	br	x9
000000000028d324	ldr	w8, [x22, #0xc8]
000000000028d328	scvtf	d0, w8
000000000028d32c	mov	x0, x21
000000000028d330	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028d334	mov	x0, x21
000000000028d338	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028d33c	b	0x28d5b4
000000000028d340	mov	x0, x21
000000000028d344	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028d348	b	0x28d5b4
000000000028d34c	mov	x0, x21
000000000028d350	bl	0x572b54 ; symbol stub for: _CGContextSaveGState
000000000028d354	add	x1, sp, #0x50
000000000028d358	mov	x0, x20
000000000028d35c	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028d360	mov	x0, x21
000000000028d364	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028d368	mov	x0, x21
000000000028d36c	bl	0x572b30 ; symbol stub for: _CGContextRestoreGState
000000000028d370	b	0x28d5b4
000000000028d374	mov	x0, x21
000000000028d378	bl	0x572ac4 ; symbol stub for: _CGContextEOClip
000000000028d37c	b	0x28d5b4
000000000028d380	ldp	d8, d9, [x22, #0x98]
000000000028d384	mov	x0, x20
000000000028d388	bl	__ZNK10CwPortBase8GetScaleEv
000000000028d38c	fmov	d0, d8
000000000028d390	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028d394	fmov	d8, d0
000000000028d398	mov	x0, x20
000000000028d39c	bl	__ZNK10CwPortBase8GetScaleEv
000000000028d3a0	fmov	d0, d9
000000000028d3a4	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028d3a8	fmov	d9, d0
000000000028d3ac	ldr	w8, [x22, #0x28]
000000000028d3b0	cmp	w8, #0x6
000000000028d3b4	b.ne	0x28d484
000000000028d3b8	ldr	x0, [x27, #0x818]
000000000028d3bc	add	x2, x22, #0x68
000000000028d3c0	add	x3, x22, #0x80
000000000028d3c4	bl	"_objc_msgSend$attributedStringFromStdString:captionStyles:"
000000000028d3c8	mov	x29, x29
000000000028d3cc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000028d3d0	mov	x23, x0
000000000028d3d4	cbnz	x23, 0x28d544
000000000028d3d8	b	0x28d5ac
000000000028d3dc	add	x1, sp, #0x40
000000000028d3e0	mov	x0, x20
000000000028d3e4	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028d3e8	b	0x28d5b4
000000000028d3ec	add	x1, sp, #0x40
000000000028d3f0	mov	x0, x20
000000000028d3f4	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028d3f8	b	0x28d5b4
000000000028d3fc	ldr	d0, [x22, #0x98]
000000000028d400	fcmp	d0, #0.0
000000000028d404	b.ne	0x28d4a4
000000000028d408	movi	d0, #0000000000000000
000000000028d40c	mov	x0, x21
000000000028d410	mov	x1, #0x0
000000000028d414	mov	x2, #0x0
; ... (truncated 187 instructions)
```

### `CwCoreGraphicsPort::DrawBezierShadowAbs(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort19DrawBezierShadowAbsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEERKS4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：190 行

```asm
000000000028ff88	sub	sp, sp, #0xd0
000000000028ff8c	stp	x24, x23, [sp, #0x90]
000000000028ff90	stp	x22, x21, [sp, #0xa0]
000000000028ff94	stp	x20, x19, [sp, #0xb0]
000000000028ff98	stp	x29, x30, [sp, #0xc0]
000000000028ff9c	add	x29, sp, #0xc0
000000000028ffa0	mov	x22, x2
000000000028ffa4	mov	x21, x1
000000000028ffa8	mov	x19, x0
000000000028ffac	ldr	d0, [x2]
000000000028ffb0	fcmp	d0, #0.0
000000000028ffb4	b.ne	0x28ffc4
000000000028ffb8	ldr	d0, [x22, #0x8]
000000000028ffbc	fcmp	d0, #0.0
000000000028ffc0	b.eq	0x290154
000000000028ffc4	sub	x0, x29, #0x40
000000000028ffc8	mov	x1, x19
000000000028ffcc	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028ffd0	ldrb	w23, [x19, #0x20]
000000000028ffd4	ldr	x8, [x19]
000000000028ffd8	ldr	x8, [x8, #0x150]
000000000028ffdc	mov	x0, x19
000000000028ffe0	blr	x8
000000000028ffe4	mov	x20, x0
000000000028ffe8	ldr	x8, [x19]
000000000028ffec	ldr	x8, [x8, #0x150]
000000000028fff0	mov	x0, x19
000000000028fff4	blr	x8
000000000028fff8	cmp	w23, #0x0
000000000028fffc	cset	w1, ne
0000000000290000	scvtf	d0, w20
0000000000290004	cmp	w0, #0x0
0000000000290008	cset	w2, eq
000000000029000c	sub	x0, x29, #0x40
0000000000290010	mov	w3, #0x0
0000000000290014	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
0000000000290018	mov	x20, x0
000000000029001c	cbz	x0, 0x29016c
0000000000290020	mov	x0, x19
0000000000290024	bl	__ZNK10CwPortBase8GetScaleEv
0000000000290028	mov	x1, x0
000000000029002c	add	x0, sp, #0x60
0000000000290030	mov	x2, x21
0000000000290034	bl	__ZN6CwPolyC1EPK8DocScaleRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS3_9allocatorIS7_EEEE
0000000000290038	ldp	d0, d1, [x22]
000000000029003c	fneg	d0, d0
0000000000290040	fneg	d1, d1
0000000000290044	add	x0, sp, #0x60
0000000000290048	bl	__ZN6CwPoly6OffsetEdd
000000000029004c	mov	x0, x19
0000000000290050	bl	__ZNK10CwPortBase8GetScaleEv
0000000000290054	mov	x1, x0
0000000000290058	add	x0, sp, #0x40
000000000029005c	mov	x2, x21
0000000000290060	bl	__ZN6CwPolyC1EPK8DocScaleRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS3_9allocatorIS7_EEEE
0000000000290064	add	x8, sp, #0x20
0000000000290068	add	x0, sp, #0x40
000000000029006c	bl	__ZNK6CwPoly9GetBoundsEv
0000000000290070	mov	x8, sp
0000000000290074	add	x0, sp, #0x60
0000000000290078	bl	__ZNK6CwPoly9GetBoundsEv
000000000029007c	add	x0, sp, #0x20
0000000000290080	mov	x1, sp
0000000000290084	bl	__ZN2cs12RectTemplateIdE5UnionERKS1_
0000000000290088	mov	x8, #-0x3fa7000000000000
000000000029008c	dup.2d	v0, x8
0000000000290090	ldp	q1, q2, [sp, #0x20]
0000000000290094	fadd.2d	v0, v1, v0
0000000000290098	mov	x8, #0x4059000000000000
000000000029009c	dup.2d	v1, x8
00000000002900a0	fadd.2d	v1, v2, v1
00000000002900a4	stp	q0, q1, [sp, #0x20]
00000000002900a8	mov	x0, x20
00000000002900ac	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
00000000002900b0	ldr	x8, [x19]
00000000002900b4	ldr	x8, [x8, #0x78]
00000000002900b8	add	x1, sp, #0x20
00000000002900bc	mov	x0, x19
00000000002900c0	blr	x8
00000000002900c4	mov	x0, x19
00000000002900c8	bl	__ZNK10CwPortBase8GetScaleEv
00000000002900cc	mov	x3, x0
00000000002900d0	mov	x0, x20
00000000002900d4	mov	x1, x21
00000000002900d8	mov	w2, #0x1
00000000002900dc	bl	__ZN18CwCoreGraphicsPort15AddBezierToPathEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEEbPK8DocScale
00000000002900e0	mov	x0, x20
00000000002900e4	bl	0x572ac4 ; symbol stub for: _CGContextEOClip
00000000002900e8	mov	x8, sp
00000000002900ec	mov	x0, x19
00000000002900f0	bl	__ZNK10CwPortBase14GetShadowColorEv
00000000002900f4	mov	x1, sp
00000000002900f8	mov	x0, x19
00000000002900fc	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
0000000000290100	mov	x0, x20
0000000000290104	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
0000000000290108	mov	x0, x19
000000000029010c	bl	__ZNK10CwPortBase8GetScaleEv
0000000000290110	mov	x3, x0
0000000000290114	add	x1, sp, #0x60
0000000000290118	mov	x0, x20
000000000029011c	mov	w2, #0x1
0000000000290120	bl	__ZN18CwCoreGraphicsPort15AddBezierToPathEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEEbPK8DocScale
0000000000290124	mov	x0, x20
0000000000290128	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000029012c	ldr	x0, [sp, #0x40]
0000000000290130	cbz	x0, 0x29013c
0000000000290134	str	x0, [sp, #0x48]
0000000000290138	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000029013c	ldr	x0, [sp, #0x60]
0000000000290140	cbz	x0, 0x29014c
0000000000290144	str	x0, [sp, #0x68]
0000000000290148	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000029014c	sub	x0, x29, #0x40
0000000000290150	bl	__ZN25StCoreGraphicsPortContextD2Ev
0000000000290154	ldp	x29, x30, [sp, #0xc0]
0000000000290158	ldp	x20, x19, [sp, #0xb0]
000000000029015c	ldp	x22, x21, [sp, #0xa0]
0000000000290160	ldp	x24, x23, [sp, #0x90]
0000000000290164	add	sp, sp, #0xd0
0000000000290168	ret
000000000029016c	mov	w0, #0x20
0000000000290170	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000290174	mov	x20, x0
0000000000290178	adrp	x1, 920 ; 0x628000
000000000029017c	add	x1, x1, #0x56b ; literal pool for: "quartzContext"
0000000000290180	add	x0, sp, #0x60
0000000000290184	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000290188	adrp	x1, 920 ; 0x628000
000000000029018c	add	x1, x1, #0x4fe ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwCoreGraphicsPort.mm"
0000000000290190	add	x0, sp, #0x40
0000000000290194	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000290198	mov	w21, #0x1
000000000029019c	add	x1, sp, #0x60
00000000002901a0	add	x2, sp, #0x40
00000000002901a4	mov	x0, x20
00000000002901a8	mov	w3, #0x638
00000000002901ac	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002901b0	mov	w21, #0x0
00000000002901b4	adrp	x1, 1002 ; 0x67a000
00000000002901b8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002901bc	adrp	x2, 1001 ; 0x679000
00000000002901c0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002901c4	mov	x0, x20
00000000002901c8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002901cc	brk	#0x1
00000000002901d0	mov	x19, x0
00000000002901d4	ldrsb	w8, [sp, #0x57]
00000000002901d8	tbz	w8, #0x1f, 0x2901e4
00000000002901dc	ldr	x0, [sp, #0x40]
00000000002901e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002901e4	ldrsb	w8, [sp, #0x77]
00000000002901e8	tbz	w8, #0x1f, 0x2901fc
00000000002901ec	ldr	x0, [sp, #0x60]
00000000002901f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002901f4	tbnz	w21, #0x0, 0x290220
00000000002901f8	b	0x290270
00000000002901fc	cbnz	w21, 0x290220
0000000000290200	b	0x290270
0000000000290204	mov	x19, x0
0000000000290208	ldrsb	w8, [sp, #0x77]
000000000029020c	tbz	w8, #0x1f, 0x290220
0000000000290210	ldr	x0, [sp, #0x60]
0000000000290214	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000290218	b	0x290220
000000000029021c	mov	x19, x0
0000000000290220	mov	x0, x20
0000000000290224	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000290228	b	0x290270
000000000029022c	b	0x290238
0000000000290230	b	0x29024c
0000000000290234	b	0x29024c
0000000000290238	mov	x19, x0
000000000029023c	b	0x290260
0000000000290240	b	0x290244
0000000000290244	mov	x19, x0
0000000000290248	b	0x290270
000000000029024c	mov	x19, x0
0000000000290250	ldr	x0, [sp, #0x40]
0000000000290254	cbz	x0, 0x290260
0000000000290258	str	x0, [sp, #0x48]
000000000029025c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000290260	ldr	x0, [sp, #0x60]
0000000000290264	cbz	x0, 0x290270
0000000000290268	str	x0, [sp, #0x68]
000000000029026c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000290270	sub	x0, x29, #0x40
0000000000290274	bl	__ZN25StCoreGraphicsPortContextD2Ev
0000000000290278	mov	x0, x19
000000000029027c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::ShadowOval(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort10ShadowOvalERKN2cs12RectTemplateIdEERKNS0_15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：168 行

```asm
000000000028e738	sub	sp, sp, #0xe0
000000000028e73c	stp	d15, d14, [sp, #0x60]
000000000028e740	stp	d13, d12, [sp, #0x70]
000000000028e744	stp	d11, d10, [sp, #0x80]
000000000028e748	stp	d9, d8, [sp, #0x90]
000000000028e74c	stp	x24, x23, [sp, #0xa0]
000000000028e750	stp	x22, x21, [sp, #0xb0]
000000000028e754	stp	x20, x19, [sp, #0xc0]
000000000028e758	stp	x29, x30, [sp, #0xd0]
000000000028e75c	add	x29, sp, #0xd0
000000000028e760	mov	x21, x2
000000000028e764	mov	x22, x1
000000000028e768	mov	x19, x0
000000000028e76c	add	x0, sp, #0x50
000000000028e770	mov	x1, x19
000000000028e774	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028e778	ldrb	w23, [x19, #0x20]
000000000028e77c	ldr	x8, [x19]
000000000028e780	ldr	x8, [x8, #0x150]
000000000028e784	mov	x0, x19
000000000028e788	blr	x8
000000000028e78c	mov	x20, x0
000000000028e790	ldr	x8, [x19]
000000000028e794	ldr	x8, [x8, #0x150]
000000000028e798	mov	x0, x19
000000000028e79c	blr	x8
000000000028e7a0	cmp	w23, #0x0
000000000028e7a4	cset	w1, ne
000000000028e7a8	scvtf	d0, w20
000000000028e7ac	cmp	w0, #0x0
000000000028e7b0	cset	w2, eq
000000000028e7b4	add	x0, sp, #0x50
000000000028e7b8	mov	w3, #0x1
000000000028e7bc	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028e7c0	mov	x20, x0
000000000028e7c4	cbz	x0, 0x28e8f0
000000000028e7c8	mov	x0, x22
000000000028e7cc	mov	x1, #0x0
000000000028e7d0	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028e7d4	fmov	d12, d0
000000000028e7d8	fmov	d13, d1
000000000028e7dc	fmov	d14, d2
000000000028e7e0	fmov	d15, d3
000000000028e7e4	ldp	d0, d1, [x21]
000000000028e7e8	fneg	d4, d0
000000000028e7ec	fneg	d5, d1
000000000028e7f0	fmov	d0, d12
000000000028e7f4	fmov	d1, d13
000000000028e7f8	bl	0x572e00 ; symbol stub for: _CGRectOffset
000000000028e7fc	fmov	d4, d0
000000000028e800	fmov	d5, d1
000000000028e804	fmov	d6, d2
000000000028e808	fmov	d7, d3
000000000028e80c	fmov	d0, d12
000000000028e810	fmov	d1, d13
000000000028e814	fmov	d2, d14
000000000028e818	fmov	d3, d15
000000000028e81c	stp	d5, d4, [sp, #0x10]
000000000028e820	stp	d7, d6, [sp]
000000000028e824	bl	0x572e0c ; symbol stub for: _CGRectUnion
000000000028e828	mov	x8, #-0x3fa7000000000000
000000000028e82c	fmov	d4, x8
000000000028e830	fmov	d5, d4
000000000028e834	bl	0x572df4 ; symbol stub for: _CGRectInset
000000000028e838	fmov	d8, d0
000000000028e83c	fmov	d9, d1
000000000028e840	fmov	d10, d2
000000000028e844	fmov	d11, d3
000000000028e848	mov	x0, x20
000000000028e84c	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028e850	mov	x0, x20
000000000028e854	fmov	d0, d8
000000000028e858	fmov	d1, d9
000000000028e85c	fmov	d2, d10
000000000028e860	fmov	d3, d11
000000000028e864	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028e868	mov	x0, x20
000000000028e86c	fmov	d0, d12
000000000028e870	fmov	d1, d13
000000000028e874	fmov	d2, d14
000000000028e878	fmov	d3, d15
000000000028e87c	bl	0x572a34 ; symbol stub for: _CGContextAddEllipseInRect
000000000028e880	mov	x0, x20
000000000028e884	bl	0x572ac4 ; symbol stub for: _CGContextEOClip
000000000028e888	add	x8, sp, #0x38
000000000028e88c	mov	x0, x19
000000000028e890	bl	__ZNK10CwPortBase14GetShadowColorEv
000000000028e894	add	x1, sp, #0x38
000000000028e898	mov	x0, x19
000000000028e89c	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028e8a0	mov	x0, x20
000000000028e8a4	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028e8a8	mov	x0, x20
000000000028e8ac	ldp	d1, d0, [sp, #0x10]
000000000028e8b0	ldp	d3, d2, [sp]
000000000028e8b4	bl	0x572a34 ; symbol stub for: _CGContextAddEllipseInRect
000000000028e8b8	mov	x0, x20
000000000028e8bc	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028e8c0	add	x0, sp, #0x50
000000000028e8c4	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e8c8	ldp	x29, x30, [sp, #0xd0]
000000000028e8cc	ldp	x20, x19, [sp, #0xc0]
000000000028e8d0	ldp	x22, x21, [sp, #0xb0]
000000000028e8d4	ldp	x24, x23, [sp, #0xa0]
000000000028e8d8	ldp	d9, d8, [sp, #0x90]
000000000028e8dc	ldp	d11, d10, [sp, #0x80]
000000000028e8e0	ldp	d13, d12, [sp, #0x70]
000000000028e8e4	ldp	d15, d14, [sp, #0x60]
000000000028e8e8	add	sp, sp, #0xe0
000000000028e8ec	ret
000000000028e8f0	mov	w0, #0x20
000000000028e8f4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000028e8f8	mov	x19, x0
000000000028e8fc	adrp	x1, 922 ; 0x628000
000000000028e900	add	x1, x1, #0x56b ; literal pool for: "quartzContext"
000000000028e904	add	x0, sp, #0x38
000000000028e908	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028e90c	adrp	x1, 922 ; 0x628000
000000000028e910	add	x1, x1, #0x4fe ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwCoreGraphicsPort.mm"
000000000028e914	add	x0, sp, #0x20
000000000028e918	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028e91c	mov	w21, #0x1
000000000028e920	add	x1, sp, #0x38
000000000028e924	add	x2, sp, #0x20
000000000028e928	mov	x0, x19
000000000028e92c	mov	w3, #0x47c
000000000028e930	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000028e934	mov	w21, #0x0
000000000028e938	adrp	x1, 1004 ; 0x67a000
000000000028e93c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000028e940	adrp	x2, 1003 ; 0x679000
000000000028e944	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000028e948	mov	x0, x19
000000000028e94c	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000028e950	brk	#0x1
000000000028e954	mov	x20, x0
000000000028e958	ldrsb	w8, [sp, #0x37]
000000000028e95c	tbz	w8, #0x1f, 0x28e968
000000000028e960	ldr	x0, [sp, #0x20]
000000000028e964	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028e968	ldrsb	w8, [sp, #0x4f]
000000000028e96c	tbz	w8, #0x1f, 0x28e980
000000000028e970	ldr	x0, [sp, #0x38]
000000000028e974	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028e978	tbnz	w21, #0x0, 0x28e9a4
000000000028e97c	b	0x28e9c8
000000000028e980	cbnz	w21, 0x28e9a4
000000000028e984	b	0x28e9c8
000000000028e988	mov	x20, x0
000000000028e98c	ldrsb	w8, [sp, #0x4f]
000000000028e990	tbz	w8, #0x1f, 0x28e9a4
000000000028e994	ldr	x0, [sp, #0x38]
000000000028e998	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028e99c	b	0x28e9a4
000000000028e9a0	mov	x20, x0
000000000028e9a4	mov	x0, x19
000000000028e9a8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000028e9ac	b	0x28e9c8
000000000028e9b0	b	0x28e9c4
000000000028e9b4	b	0x28e9c4
000000000028e9b8	b	0x28e9c4
000000000028e9bc	b	0x28e9c4
000000000028e9c0	b	0x28e9c4
000000000028e9c4	mov	x20, x0
000000000028e9c8	add	x0, sp, #0x50
000000000028e9cc	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e9d0	mov	x0, x20
000000000028e9d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::AddBezierToPath(CGContext*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, bool, DocScale const*)`

- **符号原名**：`__ZN18CwCoreGraphicsPort15AddBezierToPathEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEEbPK8DocScale`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：166 行

```asm
000000000028da28	stp	d13, d12, [sp, #-0x70]!
000000000028da2c	stp	d11, d10, [sp, #0x10]
000000000028da30	stp	d9, d8, [sp, #0x20]
000000000028da34	stp	x24, x23, [sp, #0x30]
000000000028da38	stp	x22, x21, [sp, #0x40]
000000000028da3c	stp	x20, x19, [sp, #0x50]
000000000028da40	stp	x29, x30, [sp, #0x60]
000000000028da44	add	x29, sp, #0x60
000000000028da48	ldp	x8, x9, [x1]
000000000028da4c	sub	x9, x9, x8
000000000028da50	asr	x9, x9, #3
000000000028da54	mov	x10, #-0x5555555555555556
000000000028da58	movk	x10, #0xaaab
000000000028da5c	mul	x9, x9, x10
000000000028da60	cmp	x9, #0x3
000000000028da64	b.lo	0x28dca0
000000000028da68	mov	x22, x3
000000000028da6c	mov	x21, x2
000000000028da70	mov	x20, x1
000000000028da74	mov	x19, x0
000000000028da78	ldp	d0, d8, [x8, #0x18]
000000000028da7c	cbz	x3, 0x28db70
000000000028da80	mov	x0, x22
000000000028da84	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028da88	fmov	d9, d0
000000000028da8c	mov	x0, x22
000000000028da90	fmov	d0, d8
000000000028da94	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028da98	fmov	d1, d0
000000000028da9c	mov	x0, x19
000000000028daa0	fmov	d0, d9
000000000028daa4	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028daa8	ldp	x9, x8, [x20]
000000000028daac	add	x9, x9, #0x30
000000000028dab0	cmp	x9, x8
000000000028dab4	b.eq	0x28dbd4
000000000028dab8	mov	x23, x9
000000000028dabc	add	x9, x9, #0x18
000000000028dac0	cmp	x9, x8
000000000028dac4	add	x24, x9, #0x18
000000000028dac8	ccmp	x24, x8, #0x4, ne
000000000028dacc	b.eq	0x28db68
000000000028dad0	ldp	d0, d8, [x23]
000000000028dad4	ldp	d10, d9, [x23, #0x18]
000000000028dad8	ldp	d11, d12, [x23, #0x30]
000000000028dadc	mov	x0, x22
000000000028dae0	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028dae4	fmov	d13, d0
000000000028dae8	mov	x0, x22
000000000028daec	fmov	d0, d8
000000000028daf0	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028daf4	fmov	d8, d0
000000000028daf8	mov	x0, x22
000000000028dafc	fmov	d0, d10
000000000028db00	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028db04	fmov	d10, d0
000000000028db08	mov	x0, x22
000000000028db0c	fmov	d0, d9
000000000028db10	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028db14	fmov	d9, d0
000000000028db18	mov	x0, x22
000000000028db1c	fmov	d0, d11
000000000028db20	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028db24	fmov	d11, d0
000000000028db28	mov	x0, x22
000000000028db2c	fmov	d0, d12
000000000028db30	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028db34	fmov	d5, d0
000000000028db38	mov	x0, x19
000000000028db3c	fmov	d0, d13
000000000028db40	fmov	d1, d8
000000000028db44	fmov	d2, d10
000000000028db48	fmov	d3, d9
000000000028db4c	fmov	d4, d11
000000000028db50	bl	0x572a28 ; symbol stub for: _CGContextAddCurveToPoint
000000000028db54	ldr	x8, [x20, #0x8]
000000000028db58	add	x9, x24, #0x18
000000000028db5c	cmp	x9, x8
000000000028db60	b.ne	0x28dab8
000000000028db64	add	x8, x23, #0x48
000000000028db68	cbnz	w21, 0x28dbdc
000000000028db6c	b	0x28dca0
000000000028db70	mov	x0, x19
000000000028db74	fmov	d1, d8
000000000028db78	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028db7c	ldp	x9, x8, [x20]
000000000028db80	add	x9, x9, #0x30
000000000028db84	cmp	x9, x8
000000000028db88	b.eq	0x28dc64
000000000028db8c	mov	x22, x9
000000000028db90	add	x9, x9, #0x18
000000000028db94	cmp	x9, x8
000000000028db98	add	x23, x9, #0x18
000000000028db9c	ccmp	x23, x8, #0x4, ne
000000000028dba0	b.eq	0x28dbcc
000000000028dba4	ldp	d0, d1, [x22]
000000000028dba8	ldp	d2, d3, [x22, #0x18]
000000000028dbac	ldp	d4, d5, [x22, #0x30]
000000000028dbb0	mov	x0, x19
000000000028dbb4	bl	0x572a28 ; symbol stub for: _CGContextAddCurveToPoint
000000000028dbb8	ldr	x8, [x20, #0x8]
000000000028dbbc	add	x9, x23, #0x18
000000000028dbc0	cmp	x9, x8
000000000028dbc4	b.ne	0x28db8c
000000000028dbc8	add	x8, x22, #0x48
000000000028dbcc	cbnz	w21, 0x28dc6c
000000000028dbd0	b	0x28dca0
000000000028dbd4	mov	x8, x9
000000000028dbd8	cbz	w21, 0x28dca0
000000000028dbdc	ldp	d0, d8, [x8, #-0x18]
000000000028dbe0	ldr	x8, [x20]
000000000028dbe4	ldp	d9, d10, [x8]
000000000028dbe8	ldp	d11, d12, [x8, #0x18]
000000000028dbec	mov	x0, x22
000000000028dbf0	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028dbf4	fmov	d13, d0
000000000028dbf8	mov	x0, x22
000000000028dbfc	fmov	d0, d8
000000000028dc00	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028dc04	fmov	d8, d0
000000000028dc08	mov	x0, x22
000000000028dc0c	fmov	d0, d9
000000000028dc10	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028dc14	fmov	d9, d0
000000000028dc18	mov	x0, x22
000000000028dc1c	fmov	d0, d10
000000000028dc20	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028dc24	fmov	d10, d0
000000000028dc28	mov	x0, x22
000000000028dc2c	fmov	d0, d11
000000000028dc30	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028dc34	fmov	d11, d0
000000000028dc38	mov	x0, x22
000000000028dc3c	fmov	d0, d12
000000000028dc40	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028dc44	fmov	d5, d0
000000000028dc48	mov	x0, x19
000000000028dc4c	fmov	d0, d13
000000000028dc50	fmov	d1, d8
000000000028dc54	fmov	d2, d9
000000000028dc58	fmov	d3, d10
000000000028dc5c	fmov	d4, d11
000000000028dc60	b	0x28dc80
000000000028dc64	mov	x8, x9
000000000028dc68	cbz	w21, 0x28dca0
000000000028dc6c	ldp	d0, d1, [x8, #-0x18]
000000000028dc70	ldr	x8, [x20]
000000000028dc74	ldp	d2, d3, [x8]
000000000028dc78	ldp	d4, d5, [x8, #0x18]
000000000028dc7c	mov	x0, x19
000000000028dc80	ldp	x29, x30, [sp, #0x60]
000000000028dc84	ldp	x20, x19, [sp, #0x50]
000000000028dc88	ldp	x22, x21, [sp, #0x40]
000000000028dc8c	ldp	x24, x23, [sp, #0x30]
000000000028dc90	ldp	d9, d8, [sp, #0x20]
000000000028dc94	ldp	d11, d10, [sp, #0x10]
000000000028dc98	ldp	d13, d12, [sp], #0x70
000000000028dc9c	b	0x572a28 ; symbol stub for: _CGContextAddCurveToPoint
000000000028dca0	ldp	x29, x30, [sp, #0x60]
000000000028dca4	ldp	x20, x19, [sp, #0x50]
000000000028dca8	ldp	x22, x21, [sp, #0x40]
000000000028dcac	ldp	x24, x23, [sp, #0x30]
000000000028dcb0	ldp	d9, d8, [sp, #0x20]
000000000028dcb4	ldp	d11, d10, [sp, #0x10]
000000000028dcb8	ldp	d13, d12, [sp], #0x70
000000000028dcbc	ret
```

### `CwCoreGraphicsPort::DrawLineRel(int, int)`

- **符号原名**：`__ZN18CwCoreGraphicsPort11DrawLineRelEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：162 行

```asm
000000000028f1dc	sub	sp, sp, #0x60
000000000028f1e0	stp	x24, x23, [sp, #0x20]
000000000028f1e4	stp	x22, x21, [sp, #0x30]
000000000028f1e8	stp	x20, x19, [sp, #0x40]
000000000028f1ec	stp	x29, x30, [sp, #0x50]
000000000028f1f0	add	x29, sp, #0x50
000000000028f1f4	mov	x19, x2
000000000028f1f8	mov	x20, x1
000000000028f1fc	mov	x21, x0
000000000028f200	add	x0, sp, #0x10
000000000028f204	mov	x1, x21
000000000028f208	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028f20c	ldrb	w23, [x21, #0x20]
000000000028f210	ldr	x8, [x21]
000000000028f214	ldr	x8, [x8, #0x150]
000000000028f218	mov	x0, x21
000000000028f21c	blr	x8
000000000028f220	mov	x22, x0
000000000028f224	ldr	x8, [x21]
000000000028f228	ldr	x8, [x8, #0x140]
000000000028f22c	mov	x0, x21
000000000028f230	blr	x8
000000000028f234	mov	x2, x0
000000000028f238	cmp	w23, #0x0
000000000028f23c	cset	w1, ne
000000000028f240	scvtf	d0, w22
000000000028f244	add	x0, sp, #0x10
000000000028f248	mov	w3, #0x0
000000000028f24c	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028f250	mov	x22, x0
000000000028f254	cbz	x0, 0x28f410
000000000028f258	ldr	x8, [x21]
000000000028f25c	ldr	x8, [x8, #0xd8]
000000000028f260	mov	x0, x21
000000000028f264	blr	x8
000000000028f268	mov	x23, x0
000000000028f26c	mov	x0, x22
000000000028f270	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028f274	scvtf	s0, w23
000000000028f278	fcvt	d0, s0
000000000028f27c	mov	x0, x22
000000000028f280	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028f284	mov	x8, sp
000000000028f288	mov	x0, x21
000000000028f28c	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028f290	mov	x1, sp
000000000028f294	mov	x0, x21
000000000028f298	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028f29c	mov	x0, x21
000000000028f2a0	bl	__ZNK10CwPortBase8GetScaleEv
000000000028f2a4	cbz	x0, 0x28f37c
000000000028f2a8	mov	x0, x21
000000000028f2ac	bl	__ZNK10CwPortBase8GetScaleEv
000000000028f2b0	mov	x23, x0
000000000028f2b4	ldr	x8, [x21]
000000000028f2b8	ldr	x8, [x8, #0xe0]
000000000028f2bc	mov	x0, x21
000000000028f2c0	blr	x8
000000000028f2c4	scvtf	d0, w0
000000000028f2c8	mov	x0, x23
000000000028f2cc	bl	__ZNK8DocScale17InternToCurXCoordEd
000000000028f2d0	mov	x23, x0
000000000028f2d4	mov	x0, x21
000000000028f2d8	bl	__ZNK10CwPortBase8GetScaleEv
000000000028f2dc	mov	x24, x0
000000000028f2e0	ldr	x8, [x21]
000000000028f2e4	ldr	x8, [x8, #0xe8]
000000000028f2e8	mov	x0, x21
000000000028f2ec	blr	x8
000000000028f2f0	scvtf	d0, w0
000000000028f2f4	mov	x0, x24
000000000028f2f8	bl	__ZNK8DocScale17InternToCurYCoordEd
000000000028f2fc	scvtf	d0, w23
000000000028f300	add	w8, w0, #0x1
000000000028f304	scvtf	d1, w8
000000000028f308	mov	x0, x22
000000000028f30c	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028f310	mov	x0, x21
000000000028f314	bl	__ZNK10CwPortBase8GetScaleEv
000000000028f318	mov	x23, x0
000000000028f31c	ldr	x8, [x21]
000000000028f320	ldr	x8, [x8, #0xe0]
000000000028f324	mov	x0, x21
000000000028f328	blr	x8
000000000028f32c	scvtf	d0, w0
000000000028f330	mov	x0, x23
000000000028f334	bl	__ZNK8DocScale17InternToCurXCoordEd
000000000028f338	mov	x23, x0
000000000028f33c	mov	x0, x21
000000000028f340	bl	__ZNK10CwPortBase8GetScaleEv
000000000028f344	mov	x24, x0
000000000028f348	ldr	x8, [x21]
000000000028f34c	ldr	x8, [x8, #0xe8]
000000000028f350	mov	x0, x21
000000000028f354	blr	x8
000000000028f358	scvtf	d0, w0
000000000028f35c	mov	x0, x24
000000000028f360	bl	__ZNK8DocScale17InternToCurYCoordEd
000000000028f364	add	w8, w23, w20
000000000028f368	scvtf	s0, w8
000000000028f36c	add	w8, w19, w0
000000000028f370	add	w8, w8, #0x1
000000000028f374	scvtf	s1, w8
000000000028f378	b	0x28f3f8
000000000028f37c	ldr	x8, [x21]
000000000028f380	ldr	x8, [x8, #0xe0]
000000000028f384	mov	x0, x21
000000000028f388	blr	x8
000000000028f38c	mov	x23, x0
000000000028f390	ldr	x8, [x21]
000000000028f394	ldr	x8, [x8, #0xe8]
000000000028f398	mov	x0, x21
000000000028f39c	blr	x8
000000000028f3a0	scvtf	d0, w23
000000000028f3a4	add	w8, w0, #0x1
000000000028f3a8	scvtf	d1, w8
000000000028f3ac	mov	x0, x22
000000000028f3b0	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028f3b4	ldr	x8, [x21]
000000000028f3b8	ldr	x8, [x8, #0xe0]
000000000028f3bc	mov	x0, x21
000000000028f3c0	blr	x8
000000000028f3c4	mov	x23, x0
000000000028f3c8	ldr	x8, [x21]
000000000028f3cc	ldr	x8, [x8, #0xe8]
000000000028f3d0	mov	x0, x21
000000000028f3d4	blr	x8
000000000028f3d8	scvtf	s0, w23
000000000028f3dc	scvtf	s1, w20
000000000028f3e0	scvtf	s2, w0
000000000028f3e4	fadd	s0, s1, s0
000000000028f3e8	scvtf	s1, w19
000000000028f3ec	fadd	s1, s1, s2
000000000028f3f0	fmov	s2, #1.00000000
000000000028f3f4	fadd	s1, s1, s2
000000000028f3f8	fcvt	d0, s0
000000000028f3fc	fcvt	d1, s1
000000000028f400	mov	x0, x22
000000000028f404	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028f408	mov	x0, x22
000000000028f40c	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028f410	add	x0, sp, #0x10
000000000028f414	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f418	ldr	x8, [x21]
000000000028f41c	ldr	x8, [x8, #0x18]
000000000028f420	mov	x0, x21
000000000028f424	mov	x1, x20
000000000028f428	mov	x2, x19
000000000028f42c	blr	x8
000000000028f430	ldp	x29, x30, [sp, #0x50]
000000000028f434	ldp	x20, x19, [sp, #0x40]
000000000028f438	ldp	x22, x21, [sp, #0x30]
000000000028f43c	ldp	x24, x23, [sp, #0x20]
000000000028f440	add	sp, sp, #0x60
000000000028f444	ret
000000000028f448	b	0x28f450
000000000028f44c	b	0x28f450
000000000028f450	mov	x19, x0
000000000028f454	add	x0, sp, #0x10
000000000028f458	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f45c	mov	x0, x19
000000000028f460	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN18CwCoreGraphicsPort8DrawTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs15PointTemplate3DIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：149 行

```asm
000000000028cbc4	sub	sp, sp, #0xc0
000000000028cbc8	stp	d9, d8, [sp, #0x70]
000000000028cbcc	stp	x24, x23, [sp, #0x80]
000000000028cbd0	stp	x22, x21, [sp, #0x90]
000000000028cbd4	stp	x20, x19, [sp, #0xa0]
000000000028cbd8	stp	x29, x30, [sp, #0xb0]
000000000028cbdc	add	x29, sp, #0xb0
000000000028cbe0	ldrb	w8, [x1, #0x17]
000000000028cbe4	sxtb	w9, w8
000000000028cbe8	ldr	x10, [x1, #0x8]
000000000028cbec	cmp	w9, #0x0
000000000028cbf0	csel	x8, x10, x8, lt
000000000028cbf4	cbz	x8, 0x28cdc8
000000000028cbf8	fmov	d8, d0
000000000028cbfc	mov	x21, x2
000000000028cc00	mov	x22, x1
000000000028cc04	mov	x19, x0
000000000028cc08	sub	x0, x29, #0x50
000000000028cc0c	mov	x1, x19
000000000028cc10	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028cc14	ldrb	w23, [x19, #0x20]
000000000028cc18	ldr	x8, [x19]
000000000028cc1c	ldr	x8, [x8, #0x150]
000000000028cc20	mov	x0, x19
000000000028cc24	blr	x8
000000000028cc28	mov	x20, x0
000000000028cc2c	ldr	x8, [x19]
000000000028cc30	ldr	x8, [x8, #0x150]
000000000028cc34	mov	x0, x19
000000000028cc38	blr	x8
000000000028cc3c	cmp	w23, #0x0
000000000028cc40	cset	w1, ne
000000000028cc44	scvtf	d0, w20
000000000028cc48	cmp	w0, #0x0
000000000028cc4c	cset	w2, eq
000000000028cc50	sub	x0, x29, #0x50
000000000028cc54	mov	w3, #0x1
000000000028cc58	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028cc5c	mov	x20, x0
000000000028cc60	cbz	x0, 0x28cdc0
000000000028cc64	fcmp	d8, #0.0
000000000028cc68	b.ne	0x28cc80
000000000028cc6c	ldr	x8, [x19]
000000000028cc70	ldr	x8, [x8, #0x128]
000000000028cc74	mov	x0, x19
000000000028cc78	blr	x8
000000000028cc7c	fmov	d8, d0
000000000028cc80	adrp	x8, 767 ; 0x58b000
000000000028cc84	ldr	d0, [x8, #0x5e0]
000000000028cc88	fmul	d0, d8, d0
000000000028cc8c	fcmp	d8, #0.0
000000000028cc90	fcsel	d8, d0, d8, ne
000000000028cc94	mov	x0, x19
000000000028cc98	bl	__ZNK10CwPortBase8GetScaleEv
000000000028cc9c	mov	x23, x0
000000000028cca0	add	x24, sp, #0x8
000000000028cca4	add	x8, sp, #0x8
000000000028cca8	mov	x0, x19
000000000028ccac	bl	__ZNK18CwCoreGraphicsPort12GetTextStyleEv
000000000028ccb0	ldur	q0, [sp, #0x8]
000000000028ccb4	str	q0, [sp, #0x30]
000000000028ccb8	ldrb	w8, [sp, #0x18]
000000000028ccbc	strb	w8, [sp, #0x40]
000000000028ccc0	add	x8, sp, #0x30
000000000028ccc4	add	x0, x8, #0x14
000000000028ccc8	add	x1, x24, #0x14
000000000028cccc	bl	__ZN7CDColorC1ERKS_
000000000028ccd0	mov	x0, x19
000000000028ccd4	bl	__ZNK18CwCoreGraphicsPort27GetInternCoreTextAttributesEv
000000000028ccd8	mov	x2, x0
000000000028ccdc	add	x0, sp, #0x8
000000000028cce0	mov	x1, x22
000000000028cce4	bl	__ZN15StCoreTextGuardC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK14__CFDictionary
000000000028cce8	add	x0, sp, #0x8
000000000028ccec	bl	__ZNK15StCoreTextGuard15GetCoreTextLineEv
000000000028ccf0	mov	x22, x0
000000000028ccf4	cbz	x0, 0x28cdb8
000000000028ccf8	cbz	x23, 0x28cdb8
000000000028ccfc	mov	x0, x20
000000000028cd00	bl	0x572b54 ; symbol stub for: _CGContextSaveGState
000000000028cd04	ldp	d0, d1, [x21]
000000000028cd08	mov	x0, x20
000000000028cd0c	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
000000000028cd10	fmov	d0, #1.00000000
000000000028cd14	fmov	d1, #-1.00000000
000000000028cd18	mov	x0, x20
000000000028cd1c	bl	0x572b60 ; symbol stub for: _CGContextScaleCTM
000000000028cd20	ldrb	w8, [x19, #0x20]
000000000028cd24	cbz	w8, 0x28cd54
000000000028cd28	mov	x0, x19
000000000028cd2c	bl	__ZNK10CwPortBase8GetScaleEv
000000000028cd30	cbz	x0, 0x28cd44
000000000028cd34	ldr	d0, [x0, #0x8]
000000000028cd38	fmov	d1, #0.50000000
000000000028cd3c	fmul	d1, d0, d1
000000000028cd40	b	0x28cd48
000000000028cd44	movi	d1, #0000000000000000
000000000028cd48	movi	d0, #0000000000000000
000000000028cd4c	mov	x0, x20
000000000028cd50	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
000000000028cd54	fneg	d8, d8
000000000028cd58	ldrb	w8, [sp, #0x40]
000000000028cd5c	tbnz	w8, #0x3, 0x28cd84
000000000028cd60	mov	x0, x20
000000000028cd64	mov	w1, #0x0
000000000028cd68	bl	0x572bd8 ; symbol stub for: _CGContextSetTextDrawingMode
000000000028cd6c	mov	x0, x19
000000000028cd70	mov	x1, x22
000000000028cd74	mov	x2, x20
000000000028cd78	fmov	d0, d8
000000000028cd7c	bl	__ZN18CwCoreGraphicsPort19DrawCoreTextAtAngleEPK8__CTLineP9CGContextd
000000000028cd80	b	0x28cdb0
000000000028cd84	mov	x0, x20
000000000028cd88	mov	w1, #0x1
000000000028cd8c	bl	0x572bd8 ; symbol stub for: _CGContextSetTextDrawingMode
000000000028cd90	mov	x0, x19
000000000028cd94	mov	x1, x22
000000000028cd98	mov	x2, x20
000000000028cd9c	fmov	d0, d8
000000000028cda0	bl	__ZN18CwCoreGraphicsPort19DrawCoreTextAtAngleEPK8__CTLineP9CGContextd
000000000028cda4	mov	x0, x20
000000000028cda8	mov	w1, #0x0
000000000028cdac	bl	0x572bd8 ; symbol stub for: _CGContextSetTextDrawingMode
000000000028cdb0	mov	x0, x20
000000000028cdb4	bl	0x572b30 ; symbol stub for: _CGContextRestoreGState
000000000028cdb8	add	x0, sp, #0x8
000000000028cdbc	bl	__ZN15StCoreTextGuardD1Ev
000000000028cdc0	sub	x0, x29, #0x50
000000000028cdc4	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028cdc8	ldp	x29, x30, [sp, #0xb0]
000000000028cdcc	ldp	x20, x19, [sp, #0xa0]
000000000028cdd0	ldp	x22, x21, [sp, #0x90]
000000000028cdd4	ldp	x24, x23, [sp, #0x80]
000000000028cdd8	ldp	d9, d8, [sp, #0x70]
000000000028cddc	add	sp, sp, #0xc0
000000000028cde0	ret
000000000028cde4	b	0x28cdf4
000000000028cde8	b	0x28ce04
000000000028cdec	b	0x28ce04
000000000028cdf0	b	0x28ce04
000000000028cdf4	mov	x19, x0
000000000028cdf8	add	x0, sp, #0x8
000000000028cdfc	bl	__ZN15StCoreTextGuardD1Ev
000000000028ce00	b	0x28ce08
000000000028ce04	mov	x19, x0
000000000028ce08	sub	x0, x29, #0x50
000000000028ce0c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028ce10	mov	x0, x19
000000000028ce14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawBeziersAbs(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, bool, bool, bool)`

- **符号原名**：`__ZN18CwCoreGraphicsPort14DrawBeziersAbsERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEEbbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
000000000028fb3c	sub	sp, sp, #0x90
000000000028fb40	stp	x26, x25, [sp, #0x40]
000000000028fb44	stp	x24, x23, [sp, #0x50]
000000000028fb48	stp	x22, x21, [sp, #0x60]
000000000028fb4c	stp	x20, x19, [sp, #0x70]
000000000028fb50	stp	x29, x30, [sp, #0x80]
000000000028fb54	add	x29, sp, #0x80
000000000028fb58	mov	x22, x4
000000000028fb5c	mov	x19, x3
000000000028fb60	mov	x20, x2
000000000028fb64	mov	x21, x1
000000000028fb68	mov	x24, x0
000000000028fb6c	add	x0, sp, #0x30
000000000028fb70	mov	x1, x24
000000000028fb74	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028fb78	ldrb	w25, [x24, #0x20]
000000000028fb7c	ldr	x8, [x24]
000000000028fb80	ldr	x8, [x8, #0x150]
000000000028fb84	mov	x0, x24
000000000028fb88	blr	x8
000000000028fb8c	mov	x23, x0
000000000028fb90	ldr	x8, [x24]
000000000028fb94	ldr	x8, [x8, #0x150]
000000000028fb98	mov	x0, x24
000000000028fb9c	blr	x8
000000000028fba0	cmp	w25, #0x0
000000000028fba4	cset	w1, ne
000000000028fba8	scvtf	d0, w23
000000000028fbac	cmp	w0, #0x0
000000000028fbb0	cset	w2, eq
000000000028fbb4	add	x0, sp, #0x30
000000000028fbb8	mov	w3, #0x1
000000000028fbbc	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028fbc0	mov	x23, x0
000000000028fbc4	cbz	x0, 0x28fca0
000000000028fbc8	mov	x0, x24
000000000028fbcc	bl	__ZNK18CwCoreGraphicsPort16GetInternPenSizeEv
000000000028fbd0	mov	x0, x23
000000000028fbd4	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028fbd8	ldr	x8, [x24]
000000000028fbdc	ldr	x8, [x8, #0x140]
000000000028fbe0	mov	x0, x24
000000000028fbe4	blr	x8
000000000028fbe8	tbnz	w0, #0x0, 0x28fbf8
000000000028fbec	mov	x0, x23
000000000028fbf0	mov	w1, #0x0
000000000028fbf4	bl	0x572b84 ; symbol stub for: _CGContextSetLineCap
000000000028fbf8	add	x8, sp, #0x18
000000000028fbfc	mov	x0, x24
000000000028fc00	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028fc04	add	x1, sp, #0x18
000000000028fc08	mov	x0, x24
000000000028fc0c	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028fc10	cbz	w19, 0x28fc2c
000000000028fc14	add	x8, sp, #0x18
000000000028fc18	mov	x0, x24
000000000028fc1c	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028fc20	add	x1, sp, #0x18
000000000028fc24	mov	x0, x24
000000000028fc28	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028fc2c	mov	x0, x23
000000000028fc30	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028fc34	tbz	w22, #0x0, 0x28fc48
000000000028fc38	mov	x0, x23
000000000028fc3c	mov	x1, x21
000000000028fc40	bl	__ZN18CwCoreGraphicsPort32AddBezierToPathWithSmoothCornersEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEE
000000000028fc44	b	0x28fc5c
000000000028fc48	mov	x0, x23
000000000028fc4c	mov	x1, x21
000000000028fc50	mov	x2, x20
000000000028fc54	mov	x3, #0x0
000000000028fc58	bl	__ZN18CwCoreGraphicsPort15AddBezierToPathEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEEbPK8DocScale
000000000028fc5c	cbz	w20, 0x28fc68
000000000028fc60	mov	x0, x23
000000000028fc64	bl	0x572a88 ; symbol stub for: _CGContextClosePath
000000000028fc68	cbz	w19, 0x28fc74
000000000028fc6c	mov	x0, x23
000000000028fc70	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028fc74	mov	x0, x23
000000000028fc78	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028fc7c	add	x0, sp, #0x30
000000000028fc80	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028fc84	ldp	x29, x30, [sp, #0x80]
000000000028fc88	ldp	x20, x19, [sp, #0x70]
000000000028fc8c	ldp	x22, x21, [sp, #0x60]
000000000028fc90	ldp	x24, x23, [sp, #0x50]
000000000028fc94	ldp	x26, x25, [sp, #0x40]
000000000028fc98	add	sp, sp, #0x90
000000000028fc9c	ret
000000000028fca0	mov	w0, #0x20
000000000028fca4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000028fca8	mov	x19, x0
000000000028fcac	adrp	x1, 921 ; 0x628000
000000000028fcb0	add	x1, x1, #0x56b ; literal pool for: "quartzContext"
000000000028fcb4	add	x0, sp, #0x18
000000000028fcb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028fcbc	adrp	x1, 921 ; 0x628000
000000000028fcc0	add	x1, x1, #0x4fe ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwCoreGraphicsPort.mm"
000000000028fcc4	mov	x0, sp
000000000028fcc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028fccc	mov	w21, #0x1
000000000028fcd0	add	x1, sp, #0x18
000000000028fcd4	mov	x2, sp
000000000028fcd8	mov	x0, x19
000000000028fcdc	mov	w3, #0x604
000000000028fce0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000028fce4	mov	w21, #0x0
000000000028fce8	adrp	x1, 1003 ; 0x67a000
000000000028fcec	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000028fcf0	adrp	x2, 1002 ; 0x679000
000000000028fcf4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000028fcf8	mov	x0, x19
000000000028fcfc	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000028fd00	brk	#0x1
000000000028fd04	mov	x20, x0
000000000028fd08	ldrsb	w8, [sp, #0x17]
000000000028fd0c	tbz	w8, #0x1f, 0x28fd18
000000000028fd10	ldr	x0, [sp]
000000000028fd14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028fd18	ldrsb	w8, [sp, #0x2f]
000000000028fd1c	tbz	w8, #0x1f, 0x28fd30
000000000028fd20	ldr	x0, [sp, #0x18]
000000000028fd24	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028fd28	tbnz	w21, #0x0, 0x28fd54
000000000028fd2c	b	0x28fd6c
000000000028fd30	cbnz	w21, 0x28fd54
000000000028fd34	b	0x28fd6c
000000000028fd38	mov	x20, x0
000000000028fd3c	ldrsb	w8, [sp, #0x2f]
000000000028fd40	tbz	w8, #0x1f, 0x28fd54
000000000028fd44	ldr	x0, [sp, #0x18]
000000000028fd48	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028fd4c	b	0x28fd54
000000000028fd50	mov	x20, x0
000000000028fd54	mov	x0, x19
000000000028fd58	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000028fd5c	b	0x28fd6c
000000000028fd60	b	0x28fd68
000000000028fd64	b	0x28fd68
000000000028fd68	mov	x20, x0
000000000028fd6c	add	x0, sp, #0x30
000000000028fd70	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028fd74	mov	x0, x20
000000000028fd78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<int> const&, double)`

- **符号原名**：`__ZN18CwCoreGraphicsPort8DrawTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs15PointTemplate3DIiEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
000000000028c7a0	sub	sp, sp, #0xa0
000000000028c7a4	stp	d9, d8, [sp, #0x50]
000000000028c7a8	stp	x24, x23, [sp, #0x60]
000000000028c7ac	stp	x22, x21, [sp, #0x70]
000000000028c7b0	stp	x20, x19, [sp, #0x80]
000000000028c7b4	stp	x29, x30, [sp, #0x90]
000000000028c7b8	add	x29, sp, #0x90
000000000028c7bc	ldrb	w8, [x1, #0x17]
000000000028c7c0	sxtb	w9, w8
000000000028c7c4	ldr	x10, [x1, #0x8]
000000000028c7c8	cmp	w9, #0x0
000000000028c7cc	csel	x8, x10, x8, lt
000000000028c7d0	cbz	x8, 0x28c968
000000000028c7d4	fmov	d8, d0
000000000028c7d8	mov	x21, x2
000000000028c7dc	mov	x22, x1
000000000028c7e0	mov	x19, x0
000000000028c7e4	add	x0, sp, #0x40
000000000028c7e8	mov	x1, x19
000000000028c7ec	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028c7f0	ldrb	w23, [x19, #0x20]
000000000028c7f4	ldr	x8, [x19]
000000000028c7f8	ldr	x8, [x8, #0x150]
000000000028c7fc	mov	x0, x19
000000000028c800	blr	x8
000000000028c804	mov	x20, x0
000000000028c808	ldr	x8, [x19]
000000000028c80c	ldr	x8, [x8, #0x150]
000000000028c810	mov	x0, x19
000000000028c814	blr	x8
000000000028c818	cmp	w23, #0x0
000000000028c81c	cset	w1, ne
000000000028c820	scvtf	d0, w20
000000000028c824	cmp	w0, #0x0
000000000028c828	cset	w2, eq
000000000028c82c	add	x0, sp, #0x40
000000000028c830	mov	w3, #0x0
000000000028c834	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028c838	mov	x20, x0
000000000028c83c	cbz	x0, 0x28c960
000000000028c840	ldp	w1, w2, [x21]
000000000028c844	ldr	x8, [x19]
000000000028c848	ldr	x8, [x8, #0x10]
000000000028c84c	mov	x0, x19
000000000028c850	blr	x8
000000000028c854	fcmp	d8, #0.0
000000000028c858	b.ne	0x28c870
000000000028c85c	ldr	x8, [x19]
000000000028c860	ldr	x8, [x8, #0x128]
000000000028c864	mov	x0, x19
000000000028c868	blr	x8
000000000028c86c	fmov	d8, d0
000000000028c870	fneg	d0, d8
000000000028c874	adrp	x8, 775 ; 0x593000
000000000028c878	ldr	d1, [x8, #0x128]
000000000028c87c	fmul	d1, d8, d1
000000000028c880	fcmp	d8, #0.0
000000000028c884	fcsel	d8, d1, d0, ne
000000000028c888	add	x8, sp, #0x18
000000000028c88c	mov	x0, x19
000000000028c890	bl	__ZNK18CwCoreGraphicsPort12GetTextStyleEv
000000000028c894	mov	x0, x19
000000000028c898	bl	__ZNK18CwCoreGraphicsPort21GetCoreTextAttributesEv
000000000028c89c	mov	x2, x0
000000000028c8a0	mov	x0, sp
000000000028c8a4	mov	x1, x22
000000000028c8a8	bl	__ZN15StCoreTextGuardC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK14__CFDictionary
000000000028c8ac	mov	x0, sp
000000000028c8b0	bl	__ZNK15StCoreTextGuard15GetCoreTextLineEv
000000000028c8b4	cbz	x0, 0x28c958
000000000028c8b8	ldp	w22, w21, [x21]
000000000028c8bc	mov	x0, x20
000000000028c8c0	bl	0x572b54 ; symbol stub for: _CGContextSaveGState
000000000028c8c4	fmov	d0, #1.00000000
000000000028c8c8	fmov	d1, #-1.00000000
000000000028c8cc	mov	x0, x20
000000000028c8d0	bl	0x572b60 ; symbol stub for: _CGContextScaleCTM
000000000028c8d4	neg	w8, w21
000000000028c8d8	scvtf	d0, w22
000000000028c8dc	scvtf	d1, w8
000000000028c8e0	mov	x0, x20
000000000028c8e4	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
000000000028c8e8	ldrb	w8, [sp, #0x28]
000000000028c8ec	tbnz	w8, #0x3, 0x28c91c
000000000028c8f0	mov	x0, x20
000000000028c8f4	mov	w1, #0x0
000000000028c8f8	bl	0x572bd8 ; symbol stub for: _CGContextSetTextDrawingMode
000000000028c8fc	mov	x0, sp
000000000028c900	bl	__ZNK15StCoreTextGuard15GetCoreTextLineEv
000000000028c904	mov	x1, x0
000000000028c908	mov	x0, x19
000000000028c90c	mov	x2, x20
000000000028c910	fmov	d0, d8
000000000028c914	bl	__ZN18CwCoreGraphicsPort19DrawCoreTextAtAngleEPK8__CTLineP9CGContextd
000000000028c918	b	0x28c950
000000000028c91c	mov	x0, x20
000000000028c920	mov	w1, #0x1
000000000028c924	bl	0x572bd8 ; symbol stub for: _CGContextSetTextDrawingMode
000000000028c928	mov	x0, sp
000000000028c92c	bl	__ZNK15StCoreTextGuard15GetCoreTextLineEv
000000000028c930	mov	x1, x0
000000000028c934	mov	x0, x19
000000000028c938	mov	x2, x20
000000000028c93c	fmov	d0, d8
000000000028c940	bl	__ZN18CwCoreGraphicsPort19DrawCoreTextAtAngleEPK8__CTLineP9CGContextd
000000000028c944	mov	x0, x20
000000000028c948	mov	w1, #0x0
000000000028c94c	bl	0x572bd8 ; symbol stub for: _CGContextSetTextDrawingMode
000000000028c950	mov	x0, x20
000000000028c954	bl	0x572b30 ; symbol stub for: _CGContextRestoreGState
000000000028c958	mov	x0, sp
000000000028c95c	bl	__ZN15StCoreTextGuardD1Ev
000000000028c960	add	x0, sp, #0x40
000000000028c964	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028c968	ldp	x29, x30, [sp, #0x90]
000000000028c96c	ldp	x20, x19, [sp, #0x80]
000000000028c970	ldp	x22, x21, [sp, #0x70]
000000000028c974	ldp	x24, x23, [sp, #0x60]
000000000028c978	ldp	d9, d8, [sp, #0x50]
000000000028c97c	add	sp, sp, #0xa0
000000000028c980	ret
000000000028c984	b	0x28c990
000000000028c988	b	0x28c9a0
000000000028c98c	b	0x28c9a0
000000000028c990	mov	x19, x0
000000000028c994	mov	x0, sp
000000000028c998	bl	__ZN15StCoreTextGuardD1Ev
000000000028c99c	b	0x28c9a4
000000000028c9a0	mov	x19, x0
000000000028c9a4	add	x0, sp, #0x40
000000000028c9a8	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028c9ac	mov	x0, x19
000000000028c9b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawLineAbs(int, int)`

- **符号原名**：`__ZN18CwCoreGraphicsPort11DrawLineAbsEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
000000000028efd0	sub	sp, sp, #0x60
000000000028efd4	stp	x24, x23, [sp, #0x20]
000000000028efd8	stp	x22, x21, [sp, #0x30]
000000000028efdc	stp	x20, x19, [sp, #0x40]
000000000028efe0	stp	x29, x30, [sp, #0x50]
000000000028efe4	add	x29, sp, #0x50
000000000028efe8	mov	x19, x2
000000000028efec	mov	x20, x1
000000000028eff0	mov	x21, x0
000000000028eff4	add	x0, sp, #0x10
000000000028eff8	mov	x1, x21
000000000028effc	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028f000	ldrb	w23, [x21, #0x20]
000000000028f004	ldr	x8, [x21]
000000000028f008	ldr	x8, [x8, #0x150]
000000000028f00c	mov	x0, x21
000000000028f010	blr	x8
000000000028f014	mov	x22, x0
000000000028f018	ldr	x8, [x21]
000000000028f01c	ldr	x8, [x8, #0x140]
000000000028f020	mov	x0, x21
000000000028f024	blr	x8
000000000028f028	cbz	w0, 0x28f048
000000000028f02c	ldr	x8, [x21]
000000000028f030	ldr	x8, [x8, #0x150]
000000000028f034	mov	x0, x21
000000000028f038	blr	x8
000000000028f03c	cmp	w0, #0x0
000000000028f040	cset	w2, eq
000000000028f044	b	0x28f04c
000000000028f048	mov	w2, #0x0
000000000028f04c	scvtf	d0, w22
000000000028f050	cmp	w23, #0x0
000000000028f054	cset	w1, ne
000000000028f058	add	x0, sp, #0x10
000000000028f05c	mov	w3, #0x0
000000000028f060	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028f064	mov	x22, x0
000000000028f068	cbz	x0, 0x28f188
000000000028f06c	ldr	x8, [x21]
000000000028f070	ldr	x8, [x8, #0xd8]
000000000028f074	mov	x0, x21
000000000028f078	blr	x8
000000000028f07c	mov	x23, x0
000000000028f080	mov	x0, x22
000000000028f084	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028f088	scvtf	s0, w23
000000000028f08c	fcvt	d0, s0
000000000028f090	mov	x0, x22
000000000028f094	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028f098	mov	x8, sp
000000000028f09c	mov	x0, x21
000000000028f0a0	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028f0a4	mov	x1, sp
000000000028f0a8	mov	x0, x21
000000000028f0ac	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028f0b0	mov	x0, x21
000000000028f0b4	bl	__ZNK10CwPortBase8GetScaleEv
000000000028f0b8	cbz	x0, 0x28f12c
000000000028f0bc	mov	x0, x21
000000000028f0c0	bl	__ZNK10CwPortBase8GetScaleEv
000000000028f0c4	mov	x23, x0
000000000028f0c8	ldr	x8, [x21]
000000000028f0cc	ldr	x8, [x8, #0xe0]
000000000028f0d0	mov	x0, x21
000000000028f0d4	blr	x8
000000000028f0d8	scvtf	d0, w0
000000000028f0dc	mov	x0, x23
000000000028f0e0	bl	__ZNK8DocScale17InternToCurXCoordEd
000000000028f0e4	mov	x23, x0
000000000028f0e8	mov	x0, x21
000000000028f0ec	bl	__ZNK10CwPortBase8GetScaleEv
000000000028f0f0	mov	x24, x0
000000000028f0f4	ldr	x8, [x21]
000000000028f0f8	ldr	x8, [x8, #0xe8]
000000000028f0fc	mov	x0, x21
000000000028f100	blr	x8
000000000028f104	scvtf	d0, w0
000000000028f108	mov	x0, x24
000000000028f10c	bl	__ZNK8DocScale17InternToCurYCoordEd
000000000028f110	scvtf	s0, w23
000000000028f114	fcvt	d0, s0
000000000028f118	scvtf	s1, w0
000000000028f11c	fmov	s2, #1.00000000
000000000028f120	fadd	s1, s1, s2
000000000028f124	fcvt	d1, s1
000000000028f128	b	0x28f158
000000000028f12c	ldr	x8, [x21]
000000000028f130	ldr	x8, [x8, #0xe0]
000000000028f134	mov	x0, x21
000000000028f138	blr	x8
000000000028f13c	mov	x23, x0
000000000028f140	ldr	x8, [x21]
000000000028f144	ldr	x8, [x8, #0xe8]
000000000028f148	mov	x0, x21
000000000028f14c	blr	x8
000000000028f150	scvtf	d0, w23
000000000028f154	scvtf	d1, w0
000000000028f158	mov	x0, x22
000000000028f15c	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028f160	scvtf	s0, w20
000000000028f164	fcvt	d0, s0
000000000028f168	scvtf	s1, w19
000000000028f16c	fmov	s2, #1.00000000
000000000028f170	fadd	s1, s1, s2
000000000028f174	fcvt	d1, s1
000000000028f178	mov	x0, x22
000000000028f17c	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028f180	mov	x0, x22
000000000028f184	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028f188	add	x0, sp, #0x10
000000000028f18c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f190	ldr	x8, [x21]
000000000028f194	ldr	x8, [x8, #0x10]
000000000028f198	mov	x0, x21
000000000028f19c	mov	x1, x20
000000000028f1a0	mov	x2, x19
000000000028f1a4	blr	x8
000000000028f1a8	ldp	x29, x30, [sp, #0x50]
000000000028f1ac	ldp	x20, x19, [sp, #0x40]
000000000028f1b0	ldp	x22, x21, [sp, #0x30]
000000000028f1b4	ldp	x24, x23, [sp, #0x20]
000000000028f1b8	add	sp, sp, #0x60
000000000028f1bc	ret
000000000028f1c0	b	0x28f1c8
000000000028f1c4	b	0x28f1c8
000000000028f1c8	mov	x19, x0
000000000028f1cc	add	x0, sp, #0x10
000000000028f1d0	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f1d4	mov	x0, x19
000000000028f1d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::AddBezierToPathWithSmoothCorners(CGContext*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort32AddBezierToPathWithSmoothCornersEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
000000000028fd7c	sub	sp, sp, #0x70
000000000028fd80	stp	x24, x23, [sp, #0x30]
000000000028fd84	stp	x22, x21, [sp, #0x40]
000000000028fd88	stp	x20, x19, [sp, #0x50]
000000000028fd8c	stp	x29, x30, [sp, #0x60]
000000000028fd90	add	x29, sp, #0x60
000000000028fd94	ldp	x8, x9, [x1]
000000000028fd98	sub	x9, x9, x8
000000000028fd9c	asr	x9, x9, #3
000000000028fda0	mov	x10, #-0x5555555555555556
000000000028fda4	movk	x10, #0xaaab
000000000028fda8	mul	x9, x9, x10
000000000028fdac	cmp	x9, #0x5
000000000028fdb0	b.ls	0x28fe5c
000000000028fdb4	and	x9, x9, #0x3
000000000028fdb8	cmp	x9, #0x2
000000000028fdbc	b.ne	0x28fec0
000000000028fdc0	mov	x20, x1
000000000028fdc4	mov	x19, x0
000000000028fdc8	ldp	d0, d1, [x8]
000000000028fdcc	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028fdd0	ldp	x9, x8, [x20]
000000000028fdd4	sub	x9, x8, x9
000000000028fdd8	asr	x9, x9, #3
000000000028fddc	mov	x10, #-0x5555555555555556
000000000028fde0	movk	x10, #0xaaab
000000000028fde4	mov	x11, #-0x2
000000000028fde8	madd	x21, x9, x10, x11
000000000028fdec	cbz	x21, 0x28fe3c
000000000028fdf0	mov	x22, #0x0
000000000028fdf4	mov	w23, #0x1
000000000028fdf8	ldr	x8, [x20]
000000000028fdfc	add	x8, x8, x22
000000000028fe00	ldp	d0, d1, [x8, #0x18]
000000000028fe04	mov	x0, x19
000000000028fe08	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028fe0c	ldr	x8, [x20]
000000000028fe10	add	x8, x8, x22
000000000028fe14	ldp	d0, d1, [x8, #0x30]
000000000028fe18	ldp	d2, d3, [x8, #0x48]
000000000028fe1c	ldp	d4, d5, [x8, #0x60]
000000000028fe20	mov	x0, x19
000000000028fe24	bl	0x572a28 ; symbol stub for: _CGContextAddCurveToPoint
000000000028fe28	add	x23, x23, #0x4
000000000028fe2c	add	x22, x22, #0x60
000000000028fe30	cmp	x23, x21
000000000028fe34	b.ls	0x28fdf8
000000000028fe38	ldr	x8, [x20, #0x8]
000000000028fe3c	ldp	d0, d1, [x8, #-0x18]
000000000028fe40	mov	x0, x19
000000000028fe44	ldp	x29, x30, [sp, #0x60]
000000000028fe48	ldp	x20, x19, [sp, #0x50]
000000000028fe4c	ldp	x22, x21, [sp, #0x40]
000000000028fe50	ldp	x24, x23, [sp, #0x30]
000000000028fe54	add	sp, sp, #0x70
000000000028fe58	b	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028fe5c	mov	w0, #0x20
000000000028fe60	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000028fe64	mov	x19, x0
000000000028fe68	adrp	x1, 905 ; 0x618000
000000000028fe6c	add	x1, x1, #0x98b ; literal pool for: "points.size() >= 6"
000000000028fe70	add	x0, sp, #0x18
000000000028fe74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028fe78	adrp	x1, 921 ; 0x628000
000000000028fe7c	add	x1, x1, #0x4fe ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwCoreGraphicsPort.mm"
000000000028fe80	mov	x0, sp
000000000028fe84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028fe88	mov	w21, #0x1
000000000028fe8c	add	x1, sp, #0x18
000000000028fe90	mov	x2, sp
000000000028fe94	mov	x0, x19
000000000028fe98	mov	w3, #0x955
000000000028fe9c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000028fea0	mov	w21, #0x0
000000000028fea4	adrp	x1, 1003 ; 0x67a000
000000000028fea8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000028feac	adrp	x2, 1002 ; 0x679000
000000000028feb0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000028feb4	mov	x0, x19
000000000028feb8	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000028febc	b	0x28ff20
000000000028fec0	mov	w0, #0x20
000000000028fec4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000028fec8	mov	x19, x0
000000000028fecc	adrp	x1, 905 ; 0x618000
000000000028fed0	add	x1, x1, #0x99e ; literal pool for: "(points.size() % 4) == 2"
000000000028fed4	add	x0, sp, #0x18
000000000028fed8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028fedc	adrp	x1, 921 ; 0x628000
000000000028fee0	add	x1, x1, #0x4fe ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwCoreGraphicsPort.mm"
000000000028fee4	mov	x0, sp
000000000028fee8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028feec	mov	w21, #0x1
000000000028fef0	add	x1, sp, #0x18
000000000028fef4	mov	x2, sp
000000000028fef8	mov	x0, x19
000000000028fefc	mov	w3, #0x956
000000000028ff00	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000028ff04	mov	w21, #0x0
000000000028ff08	adrp	x1, 1003 ; 0x67a000
000000000028ff0c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000028ff10	adrp	x2, 1002 ; 0x679000
000000000028ff14	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000028ff18	mov	x0, x19
000000000028ff1c	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000028ff20	brk	#0x1
000000000028ff24	b	0x28ff2c
000000000028ff28	b	0x28ff58
000000000028ff2c	mov	x20, x0
000000000028ff30	ldrsb	w8, [sp, #0x17]
000000000028ff34	tbz	w8, #0x1f, 0x28ff40
000000000028ff38	ldr	x0, [sp]
000000000028ff3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028ff40	ldrsb	w8, [sp, #0x2f]
000000000028ff44	tbz	w8, #0x1f, 0x28ff50
000000000028ff48	ldr	x0, [sp, #0x18]
000000000028ff4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028ff50	tbnz	w21, #0x0, 0x28ff78
000000000028ff54	b	0x28ff80
000000000028ff58	mov	x20, x0
000000000028ff5c	ldrsb	w8, [sp, #0x2f]
000000000028ff60	tbz	w8, #0x1f, 0x28ff78
000000000028ff64	ldr	x0, [sp, #0x18]
000000000028ff68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028ff6c	b	0x28ff78
000000000028ff70	b	0x28ff74
000000000028ff74	mov	x20, x0
000000000028ff78	mov	x0, x19
000000000028ff7c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000028ff80	mov	x0, x20
000000000028ff84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawPDFDocument(CGPDFDocument*, CGRect const&, double)`

- **符号原名**：`__ZN18CwCoreGraphicsPort15DrawPDFDocumentEP13CGPDFDocumentRK6CGRectd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
0000000000290558	sub	sp, sp, #0x90
000000000029055c	stp	d15, d14, [sp, #0x10]
0000000000290560	stp	d13, d12, [sp, #0x20]
0000000000290564	stp	d11, d10, [sp, #0x30]
0000000000290568	stp	d9, d8, [sp, #0x40]
000000000029056c	stp	x24, x23, [sp, #0x50]
0000000000290570	stp	x22, x21, [sp, #0x60]
0000000000290574	stp	x20, x19, [sp, #0x70]
0000000000290578	stp	x29, x30, [sp, #0x80]
000000000029057c	add	x29, sp, #0x80
0000000000290580	cbz	x1, 0x290700
0000000000290584	fmov	d8, d0
0000000000290588	mov	x20, x2
000000000029058c	mov	x21, x0
0000000000290590	mov	x0, x1
0000000000290594	mov	w1, #0x1
0000000000290598	bl	0x572d4c ; symbol stub for: _CGPDFDocumentGetPage
000000000029059c	cbz	x0, 0x290700
00000000002905a0	mov	x19, x0
00000000002905a4	mov	w1, #0x0
00000000002905a8	bl	0x572d88 ; symbol stub for: _CGPDFPageGetBoxRect
00000000002905ac	fmov	d10, d0
00000000002905b0	fmov	d9, d1
00000000002905b4	fmov	d12, d2
00000000002905b8	fmov	d13, d3
00000000002905bc	bl	0x572de8 ; symbol stub for: _CGRectGetWidth
00000000002905c0	fmov	d11, d0
00000000002905c4	fmov	d0, d10
00000000002905c8	fmov	d1, d9
00000000002905cc	fmov	d2, d12
00000000002905d0	fmov	d3, d13
00000000002905d4	bl	0x572dc4 ; symbol stub for: _CGRectGetHeight
00000000002905d8	fcmp	d11, #0.0
00000000002905dc	b.le	0x290700
00000000002905e0	fmov	d12, d0
00000000002905e4	fcmp	d0, #0.0
00000000002905e8	b.le	0x290700
00000000002905ec	ldp	d0, d1, [x20]
00000000002905f0	ldp	d2, d3, [x20, #0x10]
00000000002905f4	bl	0x572de8 ; symbol stub for: _CGRectGetWidth
00000000002905f8	fmov	d13, d0
00000000002905fc	ldp	d0, d1, [x20]
0000000000290600	ldp	d2, d3, [x20, #0x10]
0000000000290604	bl	0x572dc4 ; symbol stub for: _CGRectGetHeight
0000000000290608	fcmp	d13, #0.0
000000000029060c	b.le	0x290700
0000000000290610	fmov	d14, d0
0000000000290614	fcmp	d0, #0.0
0000000000290618	b.le	0x290700
000000000029061c	mov	x0, sp
0000000000290620	mov	x1, x21
0000000000290624	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
0000000000290628	ldrb	w23, [x21, #0x20]
000000000029062c	ldr	x8, [x21]
0000000000290630	ldr	x8, [x8, #0x150]
0000000000290634	mov	x0, x21
0000000000290638	blr	x8
000000000029063c	mov	x22, x0
0000000000290640	ldr	x8, [x21]
0000000000290644	ldr	x8, [x8, #0x150]
0000000000290648	mov	x0, x21
000000000029064c	blr	x8
0000000000290650	cmp	w23, #0x0
0000000000290654	cset	w1, ne
0000000000290658	scvtf	d0, w22
000000000029065c	cmp	w0, #0x0
0000000000290660	cset	w2, eq
0000000000290664	mov	x0, sp
0000000000290668	mov	w3, #0x0
000000000029066c	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
0000000000290670	mov	x21, x0
0000000000290674	cbz	x0, 0x2906f8
0000000000290678	ldp	d0, d1, [x20]
000000000029067c	ldp	d2, d3, [x20, #0x10]
0000000000290680	bl	0x572dd0 ; symbol stub for: _CGRectGetMidX
0000000000290684	fmov	d15, d0
0000000000290688	ldp	d0, d1, [x20]
000000000029068c	ldp	d2, d3, [x20, #0x10]
0000000000290690	bl	0x572ddc ; symbol stub for: _CGRectGetMidY
0000000000290694	fmov	d1, d0
0000000000290698	mov	x0, x21
000000000029069c	fmov	d0, d15
00000000002906a0	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
00000000002906a4	fdiv	d0, d13, d11
00000000002906a8	fdiv	d1, d14, d12
00000000002906ac	mov	x0, x21
00000000002906b0	bl	0x572b60 ; symbol stub for: _CGContextScaleCTM
00000000002906b4	mov	x0, x21
00000000002906b8	fmov	d0, d8
00000000002906bc	bl	0x572b48 ; symbol stub for: _CGContextRotateCTM
00000000002906c0	fmov	d0, #1.00000000
00000000002906c4	fmov	d1, #-1.00000000
00000000002906c8	mov	x0, x21
00000000002906cc	bl	0x572b60 ; symbol stub for: _CGContextScaleCTM
00000000002906d0	fmov	d1, #-0.50000000
00000000002906d4	fmul	d0, d11, d1
00000000002906d8	fsub	d0, d0, d10
00000000002906dc	fmul	d1, d12, d1
00000000002906e0	fsub	d1, d1, d9
00000000002906e4	mov	x0, x21
00000000002906e8	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
00000000002906ec	mov	x0, x21
00000000002906f0	mov	x1, x19
00000000002906f4	bl	0x572ab8 ; symbol stub for: _CGContextDrawPDFPage
00000000002906f8	mov	x0, sp
00000000002906fc	bl	__ZN25StCoreGraphicsPortContextD2Ev
0000000000290700	ldp	x29, x30, [sp, #0x80]
0000000000290704	ldp	x20, x19, [sp, #0x70]
0000000000290708	ldp	x22, x21, [sp, #0x60]
000000000029070c	ldp	x24, x23, [sp, #0x50]
0000000000290710	ldp	d9, d8, [sp, #0x40]
0000000000290714	ldp	d11, d10, [sp, #0x30]
0000000000290718	ldp	d13, d12, [sp, #0x20]
000000000029071c	ldp	d15, d14, [sp, #0x10]
0000000000290720	add	sp, sp, #0x90
0000000000290724	ret
0000000000290728	b	0x290730
000000000029072c	b	0x290730
0000000000290730	mov	x19, x0
0000000000290734	mov	x0, sp
0000000000290738	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000029073c	mov	x0, x19
0000000000290740	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawCGImage(CGImage*, CGRect const&, double)`

- **符号原名**：`__ZN18CwCoreGraphicsPort11DrawCGImageEP7CGImageRK6CGRectd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
000000000029038c	sub	sp, sp, #0x70
0000000000290390	stp	d11, d10, [sp, #0x10]
0000000000290394	stp	d9, d8, [sp, #0x20]
0000000000290398	stp	x24, x23, [sp, #0x30]
000000000029039c	stp	x22, x21, [sp, #0x40]
00000000002903a0	stp	x20, x19, [sp, #0x50]
00000000002903a4	stp	x29, x30, [sp, #0x60]
00000000002903a8	add	x29, sp, #0x60
00000000002903ac	fmov	d8, d0
00000000002903b0	mov	x20, x2
00000000002903b4	mov	x19, x1
00000000002903b8	mov	x21, x0
00000000002903bc	adrp	x8, 1080 ; 0x6c8000
00000000002903c0	ldr	x0, [x8, #0x840] ; Objc class ref: bad class ref
00000000002903c4	bl	_objc_msgSend$destinationColorSpace
00000000002903c8	mov	x29, x29
00000000002903cc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002903d0	mov	x22, x0
00000000002903d4	mov	x0, x19
00000000002903d8	mov	x1, x22
00000000002903dc	bl	__Z21GetImageForColorSpaceP7CGImageP12NSColorSpace
00000000002903e0	mov	x23, x0
00000000002903e4	mov	x0, x22
00000000002903e8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002903ec	cmp	x23, #0x0
00000000002903f0	csel	x19, x19, x23, eq
00000000002903f4	mov	x0, x19
00000000002903f8	bl	0x572cbc ; symbol stub for: _CGImageGetWidth
00000000002903fc	mov	x22, x0
0000000000290400	mov	x0, x19
0000000000290404	bl	0x572cb0 ; symbol stub for: _CGImageGetHeight
0000000000290408	cmp	x22, #0x0
000000000029040c	ccmp	x0, #0x0, #0x4, ne
0000000000290410	b.eq	0x290500
0000000000290414	mov	x0, sp
0000000000290418	mov	x1, x21
000000000029041c	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
0000000000290420	ldrb	w23, [x21, #0x20]
0000000000290424	ldr	x8, [x21]
0000000000290428	ldr	x8, [x8, #0x150]
000000000029042c	mov	x0, x21
0000000000290430	blr	x8
0000000000290434	mov	x22, x0
0000000000290438	ldr	x8, [x21]
000000000029043c	ldr	x8, [x8, #0x150]
0000000000290440	mov	x0, x21
0000000000290444	blr	x8
0000000000290448	cmp	w23, #0x0
000000000029044c	cset	w1, ne
0000000000290450	scvtf	d0, w22
0000000000290454	cmp	w0, #0x0
0000000000290458	cset	w2, eq
000000000029045c	mov	x0, sp
0000000000290460	mov	w3, #0x0
0000000000290464	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
0000000000290468	mov	x21, x0
000000000029046c	cbz	x0, 0x2904f8
0000000000290470	ldp	d0, d1, [x20]
0000000000290474	ldp	d2, d3, [x20, #0x10]
0000000000290478	bl	0x572de8 ; symbol stub for: _CGRectGetWidth
000000000029047c	fmov	d9, d0
0000000000290480	ldp	d0, d1, [x20]
0000000000290484	ldp	d2, d3, [x20, #0x10]
0000000000290488	bl	0x572dc4 ; symbol stub for: _CGRectGetHeight
000000000029048c	fmov	d10, d0
0000000000290490	ldp	d0, d1, [x20]
0000000000290494	ldp	d2, d3, [x20, #0x10]
0000000000290498	bl	0x572dd0 ; symbol stub for: _CGRectGetMidX
000000000029049c	fmov	d11, d0
00000000002904a0	ldp	d0, d1, [x20]
00000000002904a4	ldp	d2, d3, [x20, #0x10]
00000000002904a8	bl	0x572ddc ; symbol stub for: _CGRectGetMidY
00000000002904ac	fmov	d1, d0
00000000002904b0	mov	x0, x21
00000000002904b4	fmov	d0, d11
00000000002904b8	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
00000000002904bc	mov	x0, x21
00000000002904c0	fmov	d0, d8
00000000002904c4	bl	0x572b48 ; symbol stub for: _CGContextRotateCTM
00000000002904c8	fmov	d0, #1.00000000
00000000002904cc	fmov	d1, #-1.00000000
00000000002904d0	mov	x0, x21
00000000002904d4	bl	0x572b60 ; symbol stub for: _CGContextScaleCTM
00000000002904d8	fmov	d1, #-0.50000000
00000000002904dc	fmul	d0, d9, d1
00000000002904e0	fmul	d1, d10, d1
00000000002904e4	mov	x0, x21
00000000002904e8	fmov	d2, d9
00000000002904ec	fmov	d3, d10
00000000002904f0	mov	x1, x19
00000000002904f4	bl	0x572aa0 ; symbol stub for: _CGContextDrawImage
00000000002904f8	mov	x0, sp
00000000002904fc	bl	__ZN25StCoreGraphicsPortContextD2Ev
0000000000290500	ldp	x29, x30, [sp, #0x60]
0000000000290504	ldp	x20, x19, [sp, #0x50]
0000000000290508	ldp	x22, x21, [sp, #0x40]
000000000029050c	ldp	x24, x23, [sp, #0x30]
0000000000290510	ldp	d9, d8, [sp, #0x20]
0000000000290514	ldp	d11, d10, [sp, #0x10]
0000000000290518	add	sp, sp, #0x70
000000000029051c	ret
0000000000290520	b	0x290544
0000000000290524	b	0x290544
0000000000290528	b	0x290544
000000000029052c	b	0x290544
0000000000290530	mov	x19, x0
0000000000290534	mov	x0, x22
0000000000290538	bl	0x575fd4 ; symbol stub for: _objc_release
000000000029053c	b	0x290550
0000000000290540	b	0x290544
0000000000290544	mov	x19, x0
0000000000290548	mov	x0, sp
000000000029054c	bl	__ZN25StCoreGraphicsPortContextD2Ev
0000000000290550	mov	x0, x19
0000000000290554	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::AddBezierSplineToPath(BezierSpline const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort21AddBezierSplineToPathERK12BezierSpline`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：111 行

```asm
000000000028c28c	sub	sp, sp, #0x60
000000000028c290	stp	x22, x21, [sp, #0x30]
000000000028c294	stp	x20, x19, [sp, #0x40]
000000000028c298	stp	x29, x30, [sp, #0x50]
000000000028c29c	add	x29, sp, #0x50
000000000028c2a0	mov	x19, x1
000000000028c2a4	mov	x20, x0
000000000028c2a8	mov	x0, x1
000000000028c2ac	bl	__ZNK12BezierSpline7IsValidEv
000000000028c2b0	tbz	w0, #0x0, 0x28c370
000000000028c2b4	mov	x0, x19
000000000028c2b8	bl	__ZNK12BezierSpline9GetCurvesEv
000000000028c2bc	mov	x19, x0
000000000028c2c0	add	x0, sp, #0x18
000000000028c2c4	mov	x1, x20
000000000028c2c8	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028c2cc	ldrb	w22, [x20, #0x20]
000000000028c2d0	ldr	x8, [x20]
000000000028c2d4	ldr	x8, [x8, #0x150]
000000000028c2d8	mov	x0, x20
000000000028c2dc	blr	x8
000000000028c2e0	mov	x21, x0
000000000028c2e4	ldr	x8, [x20]
000000000028c2e8	ldr	x8, [x8, #0x150]
000000000028c2ec	mov	x0, x20
000000000028c2f0	blr	x8
000000000028c2f4	cmp	w22, #0x0
000000000028c2f8	cset	w1, ne
000000000028c2fc	scvtf	d0, w21
000000000028c300	cmp	w0, #0x0
000000000028c304	cset	w2, eq
000000000028c308	add	x0, sp, #0x18
000000000028c30c	mov	w3, #0x1
000000000028c310	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028c314	mov	x20, x0
000000000028c318	cbz	x0, 0x28c354
000000000028c31c	ldr	x8, [x19]
000000000028c320	ldp	d0, d1, [x8]
000000000028c324	mov	x0, x20
000000000028c328	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028c32c	ldp	x21, x19, [x19]
000000000028c330	cmp	x21, x19
000000000028c334	b.eq	0x28c354
000000000028c338	ldp	d0, d1, [x21, #0x18]
000000000028c33c	ldp	d2, d3, [x21, #0x30]
000000000028c340	ldp	d4, d5, [x21, #0x48]
000000000028c344	mov	x0, x20
000000000028c348	bl	0x572a28 ; symbol stub for: _CGContextAddCurveToPoint
000000000028c34c	add	x21, x21, #0x60
000000000028c350	b	0x28c330
000000000028c354	add	x0, sp, #0x18
000000000028c358	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028c35c	ldp	x29, x30, [sp, #0x50]
000000000028c360	ldp	x20, x19, [sp, #0x40]
000000000028c364	ldp	x22, x21, [sp, #0x30]
000000000028c368	add	sp, sp, #0x60
000000000028c36c	ret
000000000028c370	mov	w0, #0x20
000000000028c374	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000028c378	mov	x19, x0
000000000028c37c	adrp	x1, 908 ; 0x618000
000000000028c380	add	x1, x1, #0x866 ; literal pool for: "spline.IsValid()"
000000000028c384	add	x0, sp, #0x18
000000000028c388	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028c38c	adrp	x1, 924 ; 0x628000
000000000028c390	add	x1, x1, #0x4fe ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/Mac/CwCoreGraphicsPort.mm"
000000000028c394	mov	x0, sp
000000000028c398	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028c39c	mov	w21, #0x1
000000000028c3a0	add	x1, sp, #0x18
000000000028c3a4	mov	x2, sp
000000000028c3a8	mov	x0, x19
000000000028c3ac	mov	w3, #0xdb
000000000028c3b0	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000028c3b4	mov	w21, #0x0
000000000028c3b8	adrp	x1, 1006 ; 0x67a000
000000000028c3bc	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000028c3c0	adrp	x2, 1005 ; 0x679000
000000000028c3c4	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000028c3c8	mov	x0, x19
000000000028c3cc	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000028c3d0	brk	#0x1
000000000028c3d4	mov	x20, x0
000000000028c3d8	ldrsb	w8, [sp, #0x17]
000000000028c3dc	tbz	w8, #0x1f, 0x28c3e8
000000000028c3e0	ldr	x0, [sp]
000000000028c3e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028c3e8	ldrsb	w8, [sp, #0x2f]
000000000028c3ec	tbz	w8, #0x1f, 0x28c400
000000000028c3f0	ldr	x0, [sp, #0x18]
000000000028c3f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028c3f8	tbnz	w21, #0x0, 0x28c424
000000000028c3fc	b	0x28c440
000000000028c400	cbnz	w21, 0x28c424
000000000028c404	b	0x28c440
000000000028c408	mov	x20, x0
000000000028c40c	ldrsb	w8, [sp, #0x2f]
000000000028c410	tbz	w8, #0x1f, 0x28c424
000000000028c414	ldr	x0, [sp, #0x18]
000000000028c418	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028c41c	b	0x28c424
000000000028c420	mov	x20, x0
000000000028c424	mov	x0, x19
000000000028c428	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000028c42c	b	0x28c440
000000000028c430	b	0x28c434
000000000028c434	mov	x20, x0
000000000028c438	add	x0, sp, #0x18
000000000028c43c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028c440	mov	x0, x20
000000000028c444	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::FrameRoundRect(cs::RectTemplate<double> const&, double, double)`

- **符号原名**：`__ZN18CwCoreGraphicsPort14FrameRoundRectERKN2cs12RectTemplateIdEEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
000000000028e9d8	sub	sp, sp, #0xb0
000000000028e9dc	stp	d15, d14, [sp, #0x40]
000000000028e9e0	stp	d13, d12, [sp, #0x50]
000000000028e9e4	stp	d11, d10, [sp, #0x60]
000000000028e9e8	stp	d9, d8, [sp, #0x70]
000000000028e9ec	stp	x22, x21, [sp, #0x80]
000000000028e9f0	stp	x20, x19, [sp, #0x90]
000000000028e9f4	stp	x29, x30, [sp, #0xa0]
000000000028e9f8	add	x29, sp, #0xa0
000000000028e9fc	fmov	d8, d1
000000000028ea00	fmov	d9, d0
000000000028ea04	mov	x21, x1
000000000028ea08	mov	x19, x0
000000000028ea0c	bl	__ZNK10CwPortBase8GetScaleEv
000000000028ea10	fcmp	d9, #0.0
000000000028ea14	fmov	d10, #-0.50000000
000000000028ea18	fmov	d13, #0.50000000
000000000028ea1c	fcsel	d11, d13, d10, ge
000000000028ea20	ldr	d0, [x0, #0x8]
000000000028ea24	fcmp	d0, #0.0
000000000028ea28	fmov	d14, #1.00000000
000000000028ea2c	fcsel	d12, d14, d0, eq
000000000028ea30	mov	x0, x19
000000000028ea34	bl	__ZNK10CwPortBase8GetScaleEv
000000000028ea38	fcmp	d8, #0.0
000000000028ea3c	fcsel	d13, d13, d10, ge
000000000028ea40	ldr	d0, [x0, #0x8]
000000000028ea44	fcmp	d0, #0.0
000000000028ea48	fcsel	d14, d14, d0, eq
000000000028ea4c	add	x0, sp, #0x30
000000000028ea50	mov	x1, x19
000000000028ea54	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028ea58	ldrb	w22, [x19, #0x20]
000000000028ea5c	ldr	x8, [x19]
000000000028ea60	ldr	x8, [x8, #0x150]
000000000028ea64	mov	x0, x19
000000000028ea68	blr	x8
000000000028ea6c	mov	x20, x0
000000000028ea70	ldr	x8, [x19]
000000000028ea74	ldr	x8, [x8, #0x150]
000000000028ea78	mov	x0, x19
000000000028ea7c	blr	x8
000000000028ea80	cmp	w22, #0x0
000000000028ea84	cset	w1, ne
000000000028ea88	scvtf	d0, w20
000000000028ea8c	cmp	w0, #0x0
000000000028ea90	cset	w2, eq
000000000028ea94	add	x0, sp, #0x30
000000000028ea98	mov	w3, #0x1
000000000028ea9c	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028eaa0	mov	x20, x0
000000000028eaa4	cbz	x0, 0x28eb28
000000000028eaa8	mov	x0, x21
000000000028eaac	mov	x1, #0x0
000000000028eab0	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028eab4	stp	d0, d1, [sp, #0x10]
000000000028eab8	stp	d2, d3, [sp, #0x20]
000000000028eabc	mov	x0, x19
000000000028eac0	bl	__ZNK18CwCoreGraphicsPort16GetInternPenSizeEv
000000000028eac4	fmov	d10, d0
000000000028eac8	mov	x0, x20
000000000028eacc	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028ead0	mov	x0, x20
000000000028ead4	fmov	d0, d10
000000000028ead8	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028eadc	mov	x8, sp
000000000028eae0	mov	x0, x19
000000000028eae4	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028eae8	mov	x1, sp
000000000028eaec	mov	x0, x19
000000000028eaf0	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028eaf4	fdiv	d0, d9, d12
000000000028eaf8	fadd	d0, d11, d0
000000000028eafc	fcvtzs	w8, d0
000000000028eb00	fdiv	d0, d8, d14
000000000028eb04	fadd	d0, d13, d0
000000000028eb08	fcvtzs	w9, d0
000000000028eb0c	scvtf	s0, w9
000000000028eb10	scvtf	s1, w8
000000000028eb14	add	x1, sp, #0x10
000000000028eb18	mov	x0, x20
000000000028eb1c	bl	__ZN18CwCoreGraphicsPort18AddRoundRectToPathEP9CGContextR6CGRectff
000000000028eb20	mov	x0, x20
000000000028eb24	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028eb28	add	x0, sp, #0x30
000000000028eb2c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028eb30	ldp	x29, x30, [sp, #0xa0]
000000000028eb34	ldp	x20, x19, [sp, #0x90]
000000000028eb38	ldp	x22, x21, [sp, #0x80]
000000000028eb3c	ldp	d9, d8, [sp, #0x70]
000000000028eb40	ldp	d11, d10, [sp, #0x60]
000000000028eb44	ldp	d13, d12, [sp, #0x50]
000000000028eb48	ldp	d15, d14, [sp, #0x40]
000000000028eb4c	add	sp, sp, #0xb0
000000000028eb50	ret
000000000028eb54	b	0x28eb60
000000000028eb58	b	0x28eb60
000000000028eb5c	b	0x28eb60
000000000028eb60	mov	x19, x0
000000000028eb64	add	x0, sp, #0x30
000000000028eb68	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028eb6c	mov	x0, x19
000000000028eb70	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::HiliteFrameRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort15HiliteFrameRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
000000000028de28	sub	sp, sp, #0x80
000000000028de2c	stp	x22, x21, [sp, #0x50]
000000000028de30	stp	x20, x19, [sp, #0x60]
000000000028de34	stp	x29, x30, [sp, #0x70]
000000000028de38	add	x29, sp, #0x70
000000000028de3c	mov	x19, x1
000000000028de40	mov	x20, x0
000000000028de44	ldr	x8, [x0]
000000000028de48	ldr	x9, [x8, #0x50]
000000000028de4c	add	x8, sp, #0x30
000000000028de50	blr	x9
000000000028de54	ldp	d0, d1, [sp, #0x30]
000000000028de58	shl.2s	v0, v0, #0x10
000000000028de5c	sshr.2s	v0, v0, #0x10
000000000028de60	shl.2s	v1, v1, #0x10
000000000028de64	sshr.2s	v1, v1, #0x10
000000000028de68	ldp	d2, d3, [x19]
000000000028de6c	smax.2s	v0, v0, v2
000000000028de70	smin.2s	v1, v1, v3
000000000028de74	cmgt.2s	v0, v1, v0
000000000028de78	mov.s	w8, v0[1]
000000000028de7c	fmov	w9, s0
000000000028de80	and	w8, w8, w9
000000000028de84	tbz	w8, #0x0, 0x28df74
000000000028de88	add	x0, sp, #0x30
000000000028de8c	mov	x1, x20
000000000028de90	bl	__ZN15PenStateRestoreC1EP10CwPortBase
000000000028de94	add	x0, sp, #0x20
000000000028de98	mov	x1, x20
000000000028de9c	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028dea0	ldrb	w22, [x20, #0x20]
000000000028dea4	ldr	x8, [x20]
000000000028dea8	ldr	x8, [x8, #0x150]
000000000028deac	mov	x0, x20
000000000028deb0	blr	x8
000000000028deb4	mov	x21, x0
000000000028deb8	ldr	x8, [x20]
000000000028debc	ldr	x8, [x8, #0x150]
000000000028dec0	mov	x0, x20
000000000028dec4	blr	x8
000000000028dec8	cmp	w22, #0x0
000000000028decc	cset	w1, ne
000000000028ded0	scvtf	d0, w21
000000000028ded4	cmp	w0, #0x0
000000000028ded8	cset	w2, eq
000000000028dedc	add	x0, sp, #0x20
000000000028dee0	mov	w3, #0x0
000000000028dee4	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028dee8	mov	x21, x0
000000000028deec	cbz	x0, 0x28df64
000000000028def0	ldr	x8, [x20]
000000000028def4	ldr	x8, [x8, #0xd8]
000000000028def8	mov	x0, x20
000000000028defc	blr	x8
000000000028df00	mov	x22, x0
000000000028df04	mov	x0, x21
000000000028df08	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028df0c	scvtf	s0, w22
000000000028df10	fcvt	d0, s0
000000000028df14	mov	x0, x21
000000000028df18	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028df1c	bl	__ZN17LocatableServiceTI18EnvironmentServiceE10GetServiceEv
000000000028df20	mov	x22, x0
000000000028df24	mov	x8, sp
000000000028df28	mov	x0, x20
000000000028df2c	bl	__ZNK10CwPortBase12GetBackColorEv
000000000028df30	add	x8, sp, #0x10
000000000028df34	mov	x1, sp
000000000028df38	mov	x0, x22
000000000028df3c	bl	__ZNK18EnvironmentService28GetContrastingSelectionColorERK7CDColor
000000000028df40	add	x1, sp, #0x10
000000000028df44	mov	x0, x20
000000000028df48	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028df4c	mov	x0, x19
000000000028df50	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
000000000028df54	mov	x0, x21
000000000028df58	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028df5c	mov	x0, x21
000000000028df60	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028df64	add	x0, sp, #0x20
000000000028df68	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028df6c	add	x0, sp, #0x30
000000000028df70	bl	__ZN15PenStateRestoreD1Ev
000000000028df74	ldp	x29, x30, [sp, #0x70]
000000000028df78	ldp	x20, x19, [sp, #0x60]
000000000028df7c	ldp	x22, x21, [sp, #0x50]
000000000028df80	add	sp, sp, #0x80
000000000028df84	ret
000000000028df88	b	0x28df9c
000000000028df8c	mov	x19, x0
000000000028df90	b	0x28dfa8
000000000028df94	b	0x28df9c
000000000028df98	b	0x28df9c
000000000028df9c	mov	x19, x0
000000000028dfa0	add	x0, sp, #0x20
000000000028dfa4	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028dfa8	add	x0, sp, #0x30
000000000028dfac	bl	__ZN15PenStateRestoreD1Ev
000000000028dfb0	mov	x0, x19
000000000028dfb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::HiliteRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort10HiliteRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000028dcc0	sub	sp, sp, #0x70
000000000028dcc4	stp	x22, x21, [sp, #0x40]
000000000028dcc8	stp	x20, x19, [sp, #0x50]
000000000028dccc	stp	x29, x30, [sp, #0x60]
000000000028dcd0	add	x29, sp, #0x60
000000000028dcd4	mov	x19, x1
000000000028dcd8	mov	x20, x0
000000000028dcdc	ldr	x8, [x0]
000000000028dce0	ldr	x9, [x8, #0x50]
000000000028dce4	add	x8, sp, #0x30
000000000028dce8	blr	x9
000000000028dcec	ldp	d0, d1, [sp, #0x30]
000000000028dcf0	ldp	d2, d3, [x19]
000000000028dcf4	smax.2s	v0, v0, v2
000000000028dcf8	smin.2s	v1, v1, v3
000000000028dcfc	smax.2s	v2, v1, v0
000000000028dd00	stp	d0, d2, [sp, #0x30]
000000000028dd04	cmgt.2s	v0, v1, v0
000000000028dd08	mov.s	w8, v0[1]
000000000028dd0c	fmov	w9, s0
000000000028dd10	and	w8, w8, w9
000000000028dd14	tbz	w8, #0x0, 0x28ddf4
000000000028dd18	add	x0, sp, #0x20
000000000028dd1c	mov	x1, x20
000000000028dd20	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028dd24	ldrb	w22, [x20, #0x20]
000000000028dd28	ldr	x8, [x20]
000000000028dd2c	ldr	x8, [x8, #0x150]
000000000028dd30	mov	x0, x20
000000000028dd34	blr	x8
000000000028dd38	mov	x21, x0
000000000028dd3c	ldr	x8, [x20]
000000000028dd40	ldr	x8, [x8, #0x150]
000000000028dd44	mov	x0, x20
000000000028dd48	blr	x8
000000000028dd4c	cmp	w22, #0x0
000000000028dd50	cset	w1, ne
000000000028dd54	scvtf	d0, w21
000000000028dd58	cmp	w0, #0x0
000000000028dd5c	cset	w2, eq
000000000028dd60	add	x0, sp, #0x20
000000000028dd64	mov	w3, #0x0
000000000028dd68	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028dd6c	mov	x21, x0
000000000028dd70	cbz	x0, 0x28ddec
000000000028dd74	ldr	x8, [x20]
000000000028dd78	ldr	x8, [x8, #0xd8]
000000000028dd7c	mov	x0, x20
000000000028dd80	blr	x8
000000000028dd84	scvtf	s0, w0
000000000028dd88	fcvt	d0, s0
000000000028dd8c	mov	x0, x21
000000000028dd90	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028dd94	mov	x0, x21
000000000028dd98	bl	0x572b54 ; symbol stub for: _CGContextSaveGState
000000000028dd9c	bl	__ZN17LocatableServiceTI18EnvironmentServiceE10GetServiceEv
000000000028dda0	mov	x22, x0
000000000028dda4	mov	x8, sp
000000000028dda8	mov	x0, x20
000000000028ddac	bl	__ZNK10CwPortBase12GetBackColorEv
000000000028ddb0	add	x8, sp, #0x10
000000000028ddb4	mov	x1, sp
000000000028ddb8	mov	x0, x22
000000000028ddbc	bl	__ZNK18EnvironmentService28GetContrastingSelectionColorERK7CDColor
000000000028ddc0	add	x1, sp, #0x10
000000000028ddc4	mov	x0, x20
000000000028ddc8	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028ddcc	mov	x0, x19
000000000028ddd0	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
000000000028ddd4	mov	x0, x21
000000000028ddd8	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028dddc	mov	x0, x21
000000000028dde0	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028dde4	mov	x0, x21
000000000028dde8	bl	0x572b30 ; symbol stub for: _CGContextRestoreGState
000000000028ddec	add	x0, sp, #0x20
000000000028ddf0	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028ddf4	ldp	x29, x30, [sp, #0x60]
000000000028ddf8	ldp	x20, x19, [sp, #0x50]
000000000028ddfc	ldp	x22, x21, [sp, #0x40]
000000000028de00	add	sp, sp, #0x70
000000000028de04	ret
000000000028de08	b	0x28de14
000000000028de0c	b	0x28de14
000000000028de10	b	0x28de14
000000000028de14	mov	x19, x0
000000000028de18	add	x0, sp, #0x20
000000000028de1c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028de20	mov	x0, x19
000000000028de24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::AddRoundRectToPath(CGContext*, CGRect&, float, float)`

- **符号原名**：`__ZN18CwCoreGraphicsPort18AddRoundRectToPathEP9CGContextR6CGRectff`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
000000000028d76c	sub	sp, sp, #0x50
000000000028d770	stp	d9, d8, [sp, #0x20]
000000000028d774	stp	x20, x19, [sp, #0x30]
000000000028d778	stp	x29, x30, [sp, #0x40]
000000000028d77c	add	x29, sp, #0x40
000000000028d780	mov	x20, x1
000000000028d784	mov	x19, x0
000000000028d788	fcvt	d4, s0
000000000028d78c	fmov	d5, #0.50000000
000000000028d790	ldp	d2, d3, [x1, #0x10]
000000000028d794	fcmp	d3, d4
000000000028d798	fmul	d4, d3, d5
000000000028d79c	fcvt	s4, d4
000000000028d7a0	fcsel	s0, s4, s0, mi
000000000028d7a4	fcvt	d4, s1
000000000028d7a8	fmul	d5, d2, d5
000000000028d7ac	fcvt	s5, d5
000000000028d7b0	fcmp	d2, d4
000000000028d7b4	fcsel	s1, s5, s1, mi
000000000028d7b8	fmov	s4, #1.00000000
000000000028d7bc	fcmp	s1, s4
000000000028d7c0	fccmp	s0, s4, #0x4, gt
000000000028d7c4	b.gt	0x28d7e4
000000000028d7c8	ldp	d0, d1, [x20]
000000000028d7cc	mov	x0, x19
000000000028d7d0	ldp	x29, x30, [sp, #0x40]
000000000028d7d4	ldp	x20, x19, [sp, #0x30]
000000000028d7d8	ldp	d9, d8, [sp, #0x20]
000000000028d7dc	add	sp, sp, #0x50
000000000028d7e0	b	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028d7e4	fcvt	d8, s1
000000000028d7e8	ldr	q1, [x20]
000000000028d7ec	fcvt	d9, s0
000000000028d7f0	str	q1, [sp]
000000000028d7f4	stp	d8, d9, [sp, #0x10]
000000000028d7f8	mov	x0, x19
000000000028d7fc	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028d800	ldp	d0, d1, [x20]
000000000028d804	fadd	d0, d0, d8
000000000028d808	mov	x0, x19
000000000028d80c	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028d810	ldr	d0, [x20]
000000000028d814	ldr	d1, [x20, #0x10]
000000000028d818	fadd	d0, d0, d1
000000000028d81c	fsub	d0, d0, d8
000000000028d820	str	d0, [sp]
000000000028d824	adrp	x8, 775 ; 0x594000
000000000028d828	ldr	s8, [x8, #0x914]
000000000028d82c	mov	x1, sp
000000000028d830	movi	d0, #0000000000000000
000000000028d834	mov	x0, x19
000000000028d838	fmov	s1, s8
000000000028d83c	bl	__ZN18CwCoreGraphicsPort12AddArcToPathEP9CGContextRK6CGRectff
000000000028d840	ldr	d0, [x20, #0x18]
000000000028d844	ldr	d1, [sp, #0x8]
000000000028d848	fadd	d0, d0, d1
000000000028d84c	fsub	d0, d0, d9
000000000028d850	str	d0, [sp, #0x8]
000000000028d854	adrp	x8, 775 ; 0x594000
000000000028d858	ldr	s9, [x8, #0x918]
000000000028d85c	mov	x1, sp
000000000028d860	mov	x0, x19
000000000028d864	fmov	s0, s8
000000000028d868	fmov	s1, s9
000000000028d86c	bl	__ZN18CwCoreGraphicsPort12AddArcToPathEP9CGContextRK6CGRectff
000000000028d870	ldr	d0, [x20]
000000000028d874	str	d0, [sp]
000000000028d878	adrp	x8, 775 ; 0x594000
000000000028d87c	ldr	s8, [x8, #0x91c]
000000000028d880	mov	x1, sp
000000000028d884	mov	x0, x19
000000000028d888	fmov	s0, s9
000000000028d88c	fmov	s1, s8
000000000028d890	bl	__ZN18CwCoreGraphicsPort12AddArcToPathEP9CGContextRK6CGRectff
000000000028d894	ldr	d0, [x20, #0x8]
000000000028d898	str	d0, [sp, #0x8]
000000000028d89c	adrp	x8, 775 ; 0x594000
000000000028d8a0	ldr	s1, [x8, #0x920]
000000000028d8a4	mov	x1, sp
000000000028d8a8	mov	x0, x19
000000000028d8ac	fmov	s0, s8
000000000028d8b0	bl	__ZN18CwCoreGraphicsPort12AddArcToPathEP9CGContextRK6CGRectff
000000000028d8b4	mov	x0, x19
000000000028d8b8	ldp	x29, x30, [sp, #0x40]
000000000028d8bc	ldp	x20, x19, [sp, #0x30]
000000000028d8c0	ldp	d9, d8, [sp, #0x20]
000000000028d8c4	add	sp, sp, #0x50
000000000028d8c8	b	0x572a88 ; symbol stub for: _CGContextClosePath
```

### `CwCoreGraphicsPort::FrameArc(cs::RectTemplate<double> const&, short, short)`

- **符号原名**：`__ZN18CwCoreGraphicsPort8FrameArcERKN2cs12RectTemplateIdEEss`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：86 行

```asm
000000000028eca8	sub	sp, sp, #0x90
000000000028ecac	stp	d9, d8, [sp, #0x40]
000000000028ecb0	stp	x24, x23, [sp, #0x50]
000000000028ecb4	stp	x22, x21, [sp, #0x60]
000000000028ecb8	stp	x20, x19, [sp, #0x70]
000000000028ecbc	stp	x29, x30, [sp, #0x80]
000000000028ecc0	add	x29, sp, #0x80
000000000028ecc4	mov	x19, x3
000000000028ecc8	mov	x20, x2
000000000028eccc	mov	x23, x1
000000000028ecd0	mov	x21, x0
000000000028ecd4	add	x0, sp, #0x30
000000000028ecd8	mov	x1, x21
000000000028ecdc	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028ece0	ldrb	w24, [x21, #0x20]
000000000028ece4	ldr	x8, [x21]
000000000028ece8	ldr	x8, [x8, #0x150]
000000000028ecec	mov	x0, x21
000000000028ecf0	blr	x8
000000000028ecf4	mov	x22, x0
000000000028ecf8	ldr	x8, [x21]
000000000028ecfc	ldr	x8, [x8, #0x150]
000000000028ed00	mov	x0, x21
000000000028ed04	blr	x8
000000000028ed08	cmp	w24, #0x0
000000000028ed0c	cset	w1, ne
000000000028ed10	scvtf	d0, w22
000000000028ed14	cmp	w0, #0x0
000000000028ed18	cset	w2, eq
000000000028ed1c	add	x0, sp, #0x30
000000000028ed20	mov	w3, #0x1
000000000028ed24	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028ed28	mov	x22, x0
000000000028ed2c	cbz	x0, 0x28edbc
000000000028ed30	mov	x0, x23
000000000028ed34	mov	x1, #0x0
000000000028ed38	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028ed3c	stp	d0, d1, [sp, #0x10]
000000000028ed40	stp	d2, d3, [sp, #0x20]
000000000028ed44	mov	x0, x21
000000000028ed48	bl	__ZNK18CwCoreGraphicsPort16GetInternPenSizeEv
000000000028ed4c	fmov	d8, d0
000000000028ed50	mov	x0, x22
000000000028ed54	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028ed58	mov	x0, x22
000000000028ed5c	fmov	d0, d8
000000000028ed60	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028ed64	mov	x8, sp
000000000028ed68	mov	x0, x21
000000000028ed6c	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028ed70	mov	x1, sp
000000000028ed74	mov	x0, x21
000000000028ed78	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028ed7c	add	w8, w20, #0x5a
000000000028ed80	sxth	w8, w8
000000000028ed84	scvtf	d0, w8
000000000028ed88	adrp	x8, 765 ; 0x58b000
000000000028ed8c	ldr	d1, [x8, #0x5e0]
000000000028ed90	fmul	d0, d0, d1
000000000028ed94	fcvt	s0, d0
000000000028ed98	scvtf	d2, w19
000000000028ed9c	fmul	d1, d2, d1
000000000028eda0	fcvt	s1, d1
000000000028eda4	fadd	s1, s0, s1
000000000028eda8	add	x1, sp, #0x10
000000000028edac	mov	x0, x22
000000000028edb0	bl	__ZN18CwCoreGraphicsPort12AddArcToPathEP9CGContextRK6CGRectff
000000000028edb4	mov	x0, x22
000000000028edb8	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028edbc	add	x0, sp, #0x30
000000000028edc0	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028edc4	ldp	x29, x30, [sp, #0x80]
000000000028edc8	ldp	x20, x19, [sp, #0x70]
000000000028edcc	ldp	x22, x21, [sp, #0x60]
000000000028edd0	ldp	x24, x23, [sp, #0x50]
000000000028edd4	ldp	d9, d8, [sp, #0x40]
000000000028edd8	add	sp, sp, #0x90
000000000028eddc	ret
000000000028ede0	b	0x28edec
000000000028ede4	b	0x28edec
000000000028ede8	b	0x28edec
000000000028edec	mov	x19, x0
000000000028edf0	add	x0, sp, #0x30
000000000028edf4	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028edf8	mov	x0, x19
000000000028edfc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawCoreTextAtAngle(__CTLine const*, CGContext*, double)`

- **符号原名**：`__ZN18CwCoreGraphicsPort19DrawCoreTextAtAngleEPK8__CTLineP9CGContextd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
000000000028ca70	sub	sp, sp, #0xd0
000000000028ca74	stp	d13, d12, [sp, #0x80]
000000000028ca78	stp	d11, d10, [sp, #0x90]
000000000028ca7c	stp	d9, d8, [sp, #0xa0]
000000000028ca80	stp	x20, x19, [sp, #0xb0]
000000000028ca84	stp	x29, x30, [sp, #0xc0]
000000000028ca88	add	x29, sp, #0xc0
000000000028ca8c	fmov	d8, d0
000000000028ca90	mov	x19, x2
000000000028ca94	mov	x20, x1
000000000028ca98	add	x8, sp, #0x58
000000000028ca9c	bl	__ZNK18CwCoreGraphicsPort12GetTextStyleEv
000000000028caa0	mov	x0, x19
000000000028caa4	bl	0x572b54 ; symbol stub for: _CGContextSaveGState
000000000028caa8	adrp	x8, 1004 ; 0x678000
000000000028caac	ldr	x8, [x8, #0x178] ; literal pool symbol address: _CGAffineTransformIdentity
000000000028cab0	ldp	q0, q1, [x8]
000000000028cab4	stp	q0, q1, [sp, #0x20]
000000000028cab8	ldr	q0, [x8, #0x20]
000000000028cabc	str	q0, [sp, #0x40]
000000000028cac0	add	x1, sp, #0x20
000000000028cac4	mov	x0, x19
000000000028cac8	bl	0x572be4 ; symbol stub for: _CGContextSetTextMatrix
000000000028cacc	adrp	x8, 1004 ; 0x678000
000000000028cad0	ldr	x8, [x8, #0x430] ; literal pool symbol address: _CGPointZero
000000000028cad4	ldp	d9, d11, [x8]
000000000028cad8	stp	xzr, xzr, [sp, #0x10]
000000000028cadc	str	xzr, [sp, #0x8]
000000000028cae0	add	x1, sp, #0x18
000000000028cae4	add	x2, sp, #0x10
000000000028cae8	add	x3, sp, #0x8
000000000028caec	mov	x0, x20
000000000028caf0	bl	0x572ef0 ; symbol stub for: _CTLineGetTypographicBounds
000000000028caf4	fmov	d10, d0
000000000028caf8	ldrb	w8, [sp, #0x68]
000000000028cafc	movi	d12, #0000000000000000
000000000028cb00	ands	w9, w8, #0x60
000000000028cb04	b.eq	0x28cb3c
000000000028cb08	cmp	w9, #0x60
000000000028cb0c	b.eq	0x28cb3c
000000000028cb10	tbnz	w8, #0x5, 0x28cb24
000000000028cb14	ldr	d0, [sp, #0x18]
000000000028cb18	fmov	d1, #-0.50000000
000000000028cb1c	fmul	d0, d0, d1
000000000028cb20	b	0x28cb38
000000000028cb24	ldr	d0, [sp, #0x10]
000000000028cb28	fmov	d1, #4.00000000
000000000028cb2c	fmul	d0, d0, d1
000000000028cb30	fmov	d1, #3.00000000
000000000028cb34	fdiv	d0, d0, d1
000000000028cb38	fcvt	s12, d0
000000000028cb3c	tbz	w8, #0x4, 0x28cb54
000000000028cb40	fmov	d0, #3.00000000
000000000028cb44	fmov	d1, #3.00000000
000000000028cb48	fmov	d2, #1.00000000
000000000028cb4c	mov	x0, x19
000000000028cb50	bl	0x572bb4 ; symbol stub for: _CGContextSetShadow
000000000028cb54	fcvt	d0, s12
000000000028cb58	fsub	d1, d11, d0
000000000028cb5c	mov	x0, x19
000000000028cb60	fmov	d0, d9
000000000028cb64	bl	0x572c14 ; symbol stub for: _CGContextTranslateCTM
000000000028cb68	movi	d0, #0000000000000000
000000000028cb6c	movi	d1, #0000000000000000
000000000028cb70	mov	x0, x19
000000000028cb74	bl	0x572bf0 ; symbol stub for: _CGContextSetTextPosition
000000000028cb78	mov	x0, x19
000000000028cb7c	fmov	d0, d8
000000000028cb80	bl	0x572b48 ; symbol stub for: _CGContextRotateCTM
000000000028cb84	mov	x0, x20
000000000028cb88	mov	x1, x19
000000000028cb8c	bl	0x572ec0 ; symbol stub for: _CTLineDraw
000000000028cb90	mov	x0, x19
000000000028cb94	bl	0x572b30 ; symbol stub for: _CGContextRestoreGState
000000000028cb98	fadd	d0, d9, d10
000000000028cb9c	movi	d1, #0000000000000000
000000000028cba0	mov	x0, x19
000000000028cba4	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028cba8	ldp	x29, x30, [sp, #0xc0]
000000000028cbac	ldp	x20, x19, [sp, #0xb0]
000000000028cbb0	ldp	d9, d8, [sp, #0xa0]
000000000028cbb4	ldp	d11, d10, [sp, #0x90]
000000000028cbb8	ldp	d13, d12, [sp, #0x80]
000000000028cbbc	add	sp, sp, #0xd0
000000000028cbc0	ret
```

### `CwCoreGraphicsPort::AddPolyToPath(CwPoly const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort13AddPolyToPathERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
000000000028c07c	sub	sp, sp, #0x60
000000000028c080	stp	x22, x21, [sp, #0x30]
000000000028c084	stp	x20, x19, [sp, #0x40]
000000000028c088	stp	x29, x30, [sp, #0x50]
000000000028c08c	add	x29, sp, #0x50
000000000028c090	ldp	x9, x8, [x1]
000000000028c094	sub	x8, x8, x9
000000000028c098	lsr	x8, x8, #3
000000000028c09c	mov	w9, #0xaaab
000000000028c0a0	movk	w9, #0xaaaa, lsl #16
000000000028c0a4	mul	w8, w8, w9
000000000028c0a8	cmp	w8, #0x3
000000000028c0ac	b.lt	0x28c184
000000000028c0b0	mov	x19, x1
000000000028c0b4	mov	x20, x0
000000000028c0b8	add	x0, sp, #0x20
000000000028c0bc	mov	x1, x20
000000000028c0c0	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028c0c4	ldrb	w22, [x20, #0x20]
000000000028c0c8	ldr	x8, [x20]
000000000028c0cc	ldr	x8, [x8, #0x150]
000000000028c0d0	mov	x0, x20
000000000028c0d4	blr	x8
000000000028c0d8	mov	x21, x0
000000000028c0dc	ldr	x8, [x20]
000000000028c0e0	ldr	x8, [x8, #0x150]
000000000028c0e4	mov	x0, x20
000000000028c0e8	blr	x8
000000000028c0ec	cmp	w22, #0x0
000000000028c0f0	cset	w1, ne
000000000028c0f4	scvtf	d0, w21
000000000028c0f8	cmp	w0, #0x0
000000000028c0fc	cset	w2, eq
000000000028c100	add	x0, sp, #0x20
000000000028c104	mov	w3, #0x1
000000000028c108	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028c10c	mov	x20, x0
000000000028c110	cbz	x0, 0x28c17c
000000000028c114	stp	xzr, xzr, [sp, #0x8]
000000000028c118	str	xzr, [sp, #0x18]
000000000028c11c	ldp	x1, x2, [x19]
000000000028c120	sub	x8, x2, x1
000000000028c124	asr	x8, x8, #3
000000000028c128	mov	x9, #-0x5555555555555556
000000000028c12c	movk	x9, #0xaaab
000000000028c130	mul	x3, x8, x9
000000000028c134	add	x0, sp, #0x8
000000000028c138	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
000000000028c13c	ldr	x19, [sp, #0x8]
000000000028c140	ldp	d0, d1, [x19]
000000000028c144	mov	x0, x20
000000000028c148	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028c14c	add	x19, x19, #0x18
000000000028c150	ldr	x8, [sp, #0x10]
000000000028c154	cmp	x19, x8
000000000028c158	b.eq	0x28c16c
000000000028c15c	ldp	d0, d1, [x19], #0x18
000000000028c160	mov	x0, x20
000000000028c164	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028c168	b	0x28c150
000000000028c16c	ldr	x0, [sp, #0x8]
000000000028c170	cbz	x0, 0x28c17c
000000000028c174	str	x0, [sp, #0x10]
000000000028c178	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028c17c	add	x0, sp, #0x20
000000000028c180	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028c184	ldp	x29, x30, [sp, #0x50]
000000000028c188	ldp	x20, x19, [sp, #0x40]
000000000028c18c	ldp	x22, x21, [sp, #0x30]
000000000028c190	add	sp, sp, #0x60
000000000028c194	ret
000000000028c198	b	0x28c1a8
000000000028c19c	b	0x28c1a0
000000000028c1a0	mov	x19, x0
000000000028c1a4	b	0x28c1bc
000000000028c1a8	mov	x19, x0
000000000028c1ac	ldr	x0, [sp, #0x8]
000000000028c1b0	cbz	x0, 0x28c1bc
000000000028c1b4	str	x0, [sp, #0x10]
000000000028c1b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028c1bc	add	x0, sp, #0x20
000000000028c1c0	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028c1c4	mov	x0, x19
000000000028c1c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawLineAbs(double, double)`

- **符号原名**：`__ZN18CwCoreGraphicsPort11DrawLineAbsEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：79 行

```asm
000000000028f484	sub	sp, sp, #0x60
000000000028f488	stp	d9, d8, [sp, #0x20]
000000000028f48c	stp	x22, x21, [sp, #0x30]
000000000028f490	stp	x20, x19, [sp, #0x40]
000000000028f494	stp	x29, x30, [sp, #0x50]
000000000028f498	add	x29, sp, #0x50
000000000028f49c	fmov	d8, d1
000000000028f4a0	fmov	d9, d0
000000000028f4a4	mov	x19, x0
000000000028f4a8	add	x0, sp, #0x10
000000000028f4ac	mov	x1, x19
000000000028f4b0	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028f4b4	ldrb	w21, [x19, #0x20]
000000000028f4b8	ldr	x8, [x19]
000000000028f4bc	ldr	x8, [x8, #0x150]
000000000028f4c0	mov	x0, x19
000000000028f4c4	blr	x8
000000000028f4c8	mov	x20, x0
000000000028f4cc	ldr	x8, [x19]
000000000028f4d0	ldr	x8, [x8, #0x140]
000000000028f4d4	mov	x0, x19
000000000028f4d8	blr	x8
000000000028f4dc	cbz	w0, 0x28f4fc
000000000028f4e0	ldr	x8, [x19]
000000000028f4e4	ldr	x8, [x8, #0x150]
000000000028f4e8	mov	x0, x19
000000000028f4ec	blr	x8
000000000028f4f0	cmp	w0, #0x0
000000000028f4f4	cset	w2, eq
000000000028f4f8	b	0x28f500
000000000028f4fc	mov	w2, #0x0
000000000028f500	scvtf	d0, w20
000000000028f504	cmp	w21, #0x0
000000000028f508	cset	w1, ne
000000000028f50c	add	x0, sp, #0x10
000000000028f510	mov	w3, #0x1
000000000028f514	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028f518	mov	x20, x0
000000000028f51c	cbz	x0, 0x28f56c
000000000028f520	mov	x0, x19
000000000028f524	bl	__ZNK18CwCoreGraphicsPort16GetInternPenSizeEv
000000000028f528	mov	x0, x20
000000000028f52c	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028f530	mov	x8, sp
000000000028f534	mov	x0, x19
000000000028f538	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028f53c	mov	x1, sp
000000000028f540	mov	x0, x19
000000000028f544	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028f548	ldp	d0, d1, [x19, #0xb8]
000000000028f54c	mov	x0, x20
000000000028f550	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028f554	mov	x0, x20
000000000028f558	fmov	d0, d9
000000000028f55c	fmov	d1, d8
000000000028f560	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028f564	mov	x0, x20
000000000028f568	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028f56c	add	x0, sp, #0x10
000000000028f570	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f574	ldr	x8, [x19]
000000000028f578	ldr	x8, [x8, #0x258]
000000000028f57c	mov	x0, x19
000000000028f580	fmov	d0, d9
000000000028f584	fmov	d1, d8
000000000028f588	blr	x8
000000000028f58c	ldp	x29, x30, [sp, #0x50]
000000000028f590	ldp	x20, x19, [sp, #0x40]
000000000028f594	ldp	x22, x21, [sp, #0x30]
000000000028f598	ldp	d9, d8, [sp, #0x20]
000000000028f59c	add	sp, sp, #0x60
000000000028f5a0	ret
000000000028f5a4	b	0x28f5ac
000000000028f5a8	b	0x28f5ac
000000000028f5ac	mov	x19, x0
000000000028f5b0	add	x0, sp, #0x10
000000000028f5b4	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f5b8	mov	x0, x19
000000000028f5bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::FrameRoundRect(cs::RectTemplate<int> const&, int, int)`

- **符号原名**：`__ZN18CwCoreGraphicsPort14FrameRoundRectERKN2cs12RectTemplateIiEEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
000000000028eb74	sub	sp, sp, #0x80
000000000028eb78	stp	x24, x23, [sp, #0x40]
000000000028eb7c	stp	x22, x21, [sp, #0x50]
000000000028eb80	stp	x20, x19, [sp, #0x60]
000000000028eb84	stp	x29, x30, [sp, #0x70]
000000000028eb88	add	x29, sp, #0x70
000000000028eb8c	mov	x20, x3
000000000028eb90	mov	x19, x2
000000000028eb94	mov	x23, x1
000000000028eb98	mov	x21, x0
000000000028eb9c	add	x0, sp, #0x30
000000000028eba0	mov	x1, x21
000000000028eba4	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028eba8	ldrb	w24, [x21, #0x20]
000000000028ebac	ldr	x8, [x21]
000000000028ebb0	ldr	x8, [x8, #0x150]
000000000028ebb4	mov	x0, x21
000000000028ebb8	blr	x8
000000000028ebbc	mov	x22, x0
000000000028ebc0	ldr	x8, [x21]
000000000028ebc4	ldr	x8, [x8, #0x150]
000000000028ebc8	mov	x0, x21
000000000028ebcc	blr	x8
000000000028ebd0	cmp	w24, #0x0
000000000028ebd4	cset	w1, ne
000000000028ebd8	scvtf	d0, w22
000000000028ebdc	cmp	w0, #0x0
000000000028ebe0	cset	w2, eq
000000000028ebe4	add	x0, sp, #0x30
000000000028ebe8	mov	w3, #0x0
000000000028ebec	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028ebf0	mov	x22, x0
000000000028ebf4	cbz	x0, 0x28ec68
000000000028ebf8	mov	x0, x23
000000000028ebfc	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
000000000028ec00	stp	d0, d1, [sp, #0x10]
000000000028ec04	stp	d2, d3, [sp, #0x20]
000000000028ec08	ldr	x8, [x21]
000000000028ec0c	ldr	x8, [x8, #0xd8]
000000000028ec10	mov	x0, x21
000000000028ec14	blr	x8
000000000028ec18	mov	x23, x0
000000000028ec1c	mov	x0, x22
000000000028ec20	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028ec24	scvtf	s0, w23
000000000028ec28	fcvt	d0, s0
000000000028ec2c	mov	x0, x22
000000000028ec30	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028ec34	mov	x8, sp
000000000028ec38	mov	x0, x21
000000000028ec3c	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028ec40	mov	x1, sp
000000000028ec44	mov	x0, x21
000000000028ec48	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028ec4c	scvtf	s0, w20
000000000028ec50	scvtf	s1, w19
000000000028ec54	add	x1, sp, #0x10
000000000028ec58	mov	x0, x22
000000000028ec5c	bl	__ZN18CwCoreGraphicsPort18AddRoundRectToPathEP9CGContextR6CGRectff
000000000028ec60	mov	x0, x22
000000000028ec64	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028ec68	add	x0, sp, #0x30
000000000028ec6c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028ec70	ldp	x29, x30, [sp, #0x70]
000000000028ec74	ldp	x20, x19, [sp, #0x60]
000000000028ec78	ldp	x22, x21, [sp, #0x50]
000000000028ec7c	ldp	x24, x23, [sp, #0x40]
000000000028ec80	add	sp, sp, #0x80
000000000028ec84	ret
000000000028ec88	b	0x28ec94
000000000028ec8c	b	0x28ec94
000000000028ec90	b	0x28ec94
000000000028ec94	mov	x19, x0
000000000028ec98	add	x0, sp, #0x30
000000000028ec9c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028eca0	mov	x0, x19
000000000028eca4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::AddUnscaledPolygonToPath(CGContext*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, DocScale const*, bool)`

- **符号原名**：`__ZN18CwCoreGraphicsPort24AddUnscaledPolygonToPathEP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS2_9allocatorIS6_EEEEPK8DocScaleb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
000000000028d8f8	stp	d9, d8, [sp, #-0x50]!
000000000028d8fc	stp	x24, x23, [sp, #0x10]
000000000028d900	stp	x22, x21, [sp, #0x20]
000000000028d904	stp	x20, x19, [sp, #0x30]
000000000028d908	stp	x29, x30, [sp, #0x40]
000000000028d90c	add	x29, sp, #0x40
000000000028d910	ldp	x8, x9, [x1]
000000000028d914	sub	x9, x9, x8
000000000028d918	asr	x9, x9, #3
000000000028d91c	mov	x10, #-0x5555555555555556
000000000028d920	movk	x10, #0xaaab
000000000028d924	mul	x9, x9, x10
000000000028d928	cmp	x9, #0x2
000000000028d92c	b.lo	0x28da10
000000000028d930	mov	x20, x3
000000000028d934	mov	x22, x2
000000000028d938	mov	x21, x1
000000000028d93c	mov	x19, x0
000000000028d940	ldp	d9, d8, [x8]
000000000028d944	add	x23, x8, #0x18
000000000028d948	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028d94c	cbz	x22, 0x28d9c0
000000000028d950	mov	x0, x22
000000000028d954	fmov	d0, d9
000000000028d958	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028d95c	fmov	d9, d0
000000000028d960	mov	x0, x22
000000000028d964	fmov	d0, d8
000000000028d968	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028d96c	fmov	d1, d0
000000000028d970	mov	x0, x19
000000000028d974	fmov	d0, d9
000000000028d978	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028d97c	ldr	x8, [x21, #0x8]
000000000028d980	cmp	x23, x8
000000000028d984	b.eq	0x28d9f0
000000000028d988	ldr	d0, [x23]
000000000028d98c	mov	x0, x22
000000000028d990	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028d994	fmov	d8, d0
000000000028d998	ldr	d0, [x23, #0x8]
000000000028d99c	mov	x0, x22
000000000028d9a0	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028d9a4	fmov	d1, d0
000000000028d9a8	mov	x0, x19
000000000028d9ac	fmov	d0, d8
000000000028d9b0	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028d9b4	ldr	x8, [x21, #0x8]
000000000028d9b8	add	x23, x23, #0x18
000000000028d9bc	b	0x28d980
000000000028d9c0	mov	x0, x19
000000000028d9c4	fmov	d0, d9
000000000028d9c8	fmov	d1, d8
000000000028d9cc	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028d9d0	ldr	x8, [x21, #0x8]
000000000028d9d4	cmp	x23, x8
000000000028d9d8	b.eq	0x28d9f0
000000000028d9dc	ldp	d0, d1, [x23], #0x18
000000000028d9e0	mov	x0, x19
000000000028d9e4	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028d9e8	ldr	x8, [x21, #0x8]
000000000028d9ec	b	0x28d9d4
000000000028d9f0	cbz	w20, 0x28da10
000000000028d9f4	mov	x0, x19
000000000028d9f8	ldp	x29, x30, [sp, #0x40]
000000000028d9fc	ldp	x20, x19, [sp, #0x30]
000000000028da00	ldp	x22, x21, [sp, #0x20]
000000000028da04	ldp	x24, x23, [sp, #0x10]
000000000028da08	ldp	d9, d8, [sp], #0x50
000000000028da0c	b	0x572a88 ; symbol stub for: _CGContextClosePath
000000000028da10	ldp	x29, x30, [sp, #0x40]
000000000028da14	ldp	x20, x19, [sp, #0x30]
000000000028da18	ldp	x22, x21, [sp, #0x20]
000000000028da1c	ldp	x24, x23, [sp, #0x10]
000000000028da20	ldp	d9, d8, [sp], #0x50
000000000028da24	ret
```

### `CwCoreGraphicsPort::BannerRect(cs::RectTemplate<int> const&, bool)`

- **符号原名**：`__ZN18CwCoreGraphicsPort10BannerRectERKN2cs12RectTemplateIiEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000028e270	sub	sp, sp, #0xd0
000000000028e274	stp	x22, x21, [sp, #0xa0]
000000000028e278	stp	x20, x19, [sp, #0xb0]
000000000028e27c	stp	x29, x30, [sp, #0xc0]
000000000028e280	add	x29, sp, #0xc0
000000000028e284	mov	x19, x2
000000000028e288	mov	x21, x1
000000000028e28c	mov	x20, x0
000000000028e290	sub	x0, x29, #0x30
000000000028e294	mov	x1, x20
000000000028e298	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028e29c	ldrb	w1, [x20, #0x20]
000000000028e2a0	sub	x0, x29, #0x30
000000000028e2a4	movi	d0, #0000000000000000
000000000028e2a8	mov	w2, #0x0
000000000028e2ac	mov	w3, #0x1
000000000028e2b0	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028e2b4	mov	x20, x0
000000000028e2b8	cbz	x0, 0x28e360
000000000028e2bc	mov	w8, #0x8
000000000028e2c0	sturh	w8, [x29, #-0x48]
000000000028e2c4	mov	w8, #0x20
000000000028e2c8	stur	w8, [x29, #-0x46]
000000000028e2cc	mov	x8, #0x4034000000000000
000000000028e2d0	stur	x8, [x29, #-0x42]
000000000028e2d4	ldp	w9, w8, [x21]
000000000028e2d8	ldp	w11, w10, [x21, #0x8]
000000000028e2dc	sub	w10, w10, w8
000000000028e2e0	scvtf	d0, w10
000000000028e2e4	stp	wzr, w19, [x29, #-0x50]
000000000028e2e8	stur	d0, [x29, #-0x3a]
000000000028e2ec	scvtf	d1, w8
000000000028e2f0	scvtf	d2, w9
000000000028e2f4	sub	w8, w11, w9
000000000028e2f8	scvtf	d3, w8
000000000028e2fc	stp	d1, d2, [sp, #0x50]
000000000028e300	stp	d0, d3, [sp, #0x60]
000000000028e304	add	x0, sp, #0x50
000000000028e308	sub	x1, x29, #0x50
000000000028e30c	add	x4, sp, #0x30
000000000028e310	mov	x2, x20
000000000028e314	mov	w3, #0x0
000000000028e318	bl	0x572f98 ; symbol stub for: _HIThemeDrawWindowFrame
000000000028e31c	cbnz	w0, 0x28e360
000000000028e320	stp	wzr, w19, [sp, #0x8]
000000000028e324	stur	w19, [sp, #0x12]
000000000028e328	strh	wzr, [sp, #0x10]
000000000028e32c	mov	w8, #0x8
000000000028e330	strh	w8, [sp, #0x16]
000000000028e334	mov	w8, #0x20
000000000028e338	str	w8, [sp, #0x18]
000000000028e33c	mov	x8, #0x4034000000000000
000000000028e340	stur	x8, [sp, #0x1c]
000000000028e344	ldr	d0, [sp, #0x40]
000000000028e348	stur	d0, [sp, #0x24]
000000000028e34c	add	x0, sp, #0x30
000000000028e350	add	x1, sp, #0x8
000000000028e354	mov	x2, x20
000000000028e358	mov	w3, #0x0
000000000028e35c	bl	0x572f8c ; symbol stub for: _HIThemeDrawTitleBarWidget
000000000028e360	sub	x0, x29, #0x30
000000000028e364	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e368	ldp	x29, x30, [sp, #0xc0]
000000000028e36c	ldp	x20, x19, [sp, #0xb0]
000000000028e370	ldp	x22, x21, [sp, #0xa0]
000000000028e374	add	sp, sp, #0xd0
000000000028e378	ret
000000000028e37c	b	0x28e384
000000000028e380	b	0x28e384
000000000028e384	mov	x19, x0
000000000028e388	sub	x0, x29, #0x30
000000000028e38c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e390	mov	x0, x19
000000000028e394	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::FrameOval(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort9FrameOvalERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000028e398	sub	sp, sp, #0x70
000000000028e39c	stp	d11, d10, [sp, #0x20]
000000000028e3a0	stp	d9, d8, [sp, #0x30]
000000000028e3a4	stp	x22, x21, [sp, #0x40]
000000000028e3a8	stp	x20, x19, [sp, #0x50]
000000000028e3ac	stp	x29, x30, [sp, #0x60]
000000000028e3b0	add	x29, sp, #0x60
000000000028e3b4	mov	x21, x1
000000000028e3b8	mov	x19, x0
000000000028e3bc	add	x0, sp, #0x10
000000000028e3c0	mov	x1, x19
000000000028e3c4	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028e3c8	ldrb	w22, [x19, #0x20]
000000000028e3cc	ldr	x8, [x19]
000000000028e3d0	ldr	x8, [x8, #0x150]
000000000028e3d4	mov	x0, x19
000000000028e3d8	blr	x8
000000000028e3dc	mov	x20, x0
000000000028e3e0	ldr	x8, [x19]
000000000028e3e4	ldr	x8, [x8, #0x150]
000000000028e3e8	mov	x0, x19
000000000028e3ec	blr	x8
000000000028e3f0	cmp	w22, #0x0
000000000028e3f4	cset	w1, ne
000000000028e3f8	scvtf	d0, w20
000000000028e3fc	cmp	w0, #0x0
000000000028e400	cset	w2, eq
000000000028e404	add	x0, sp, #0x10
000000000028e408	mov	w3, #0x1
000000000028e40c	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028e410	mov	x20, x0
000000000028e414	cbz	x0, 0x28e474
000000000028e418	mov	x0, x21
000000000028e41c	mov	x1, #0x0
000000000028e420	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028e424	fmov	d8, d0
000000000028e428	fmov	d9, d1
000000000028e42c	fmov	d10, d2
000000000028e430	fmov	d11, d3
000000000028e434	mov	x0, x19
000000000028e438	bl	__ZNK18CwCoreGraphicsPort16GetInternPenSizeEv
000000000028e43c	mov	x0, x20
000000000028e440	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028e444	mov	x8, sp
000000000028e448	mov	x0, x19
000000000028e44c	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028e450	mov	x1, sp
000000000028e454	mov	x0, x19
000000000028e458	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028e45c	mov	x0, x20
000000000028e460	fmov	d0, d8
000000000028e464	fmov	d1, d9
000000000028e468	fmov	d2, d10
000000000028e46c	fmov	d3, d11
000000000028e470	bl	0x572bfc ; symbol stub for: _CGContextStrokeEllipseInRect
000000000028e474	add	x0, sp, #0x10
000000000028e478	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e47c	ldp	x29, x30, [sp, #0x60]
000000000028e480	ldp	x20, x19, [sp, #0x50]
000000000028e484	ldp	x22, x21, [sp, #0x40]
000000000028e488	ldp	d9, d8, [sp, #0x30]
000000000028e48c	ldp	d11, d10, [sp, #0x20]
000000000028e490	add	sp, sp, #0x70
000000000028e494	ret
000000000028e498	b	0x28e4a4
000000000028e49c	b	0x28e4a4
000000000028e4a0	b	0x28e4a4
000000000028e4a4	mov	x19, x0
000000000028e4a8	add	x0, sp, #0x10
000000000028e4ac	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e4b0	mov	x0, x19
000000000028e4b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::AddPolygonToPath(DocScale const*, CGContext*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort16AddPolygonToPathEPK8DocScaleP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS5_9allocatorIS9_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
000000000028f750	stp	d9, d8, [sp, #-0x40]!
000000000028f754	stp	x22, x21, [sp, #0x10]
000000000028f758	stp	x20, x19, [sp, #0x20]
000000000028f75c	stp	x29, x30, [sp, #0x30]
000000000028f760	add	x29, sp, #0x30
000000000028f764	ldp	x9, x8, [x2]
000000000028f768	sub	x8, x8, x9
000000000028f76c	asr	x8, x8, #3
000000000028f770	mov	x9, #-0x5555555555555556
000000000028f774	movk	x9, #0xaaab
000000000028f778	mul	x8, x8, x9
000000000028f77c	cmp	x8, #0x2
000000000028f780	b.lo	0x28f814
000000000028f784	mov	x20, x2
000000000028f788	mov	x19, x1
000000000028f78c	mov	x21, x0
000000000028f790	mov	x0, x1
000000000028f794	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028f798	ldr	x8, [x20]
000000000028f79c	ldp	d0, d8, [x8]
000000000028f7a0	add	x22, x8, #0x18
000000000028f7a4	cbz	x21, 0x28f828
000000000028f7a8	mov	x0, x21
000000000028f7ac	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028f7b0	fmov	d9, d0
000000000028f7b4	mov	x0, x21
000000000028f7b8	fmov	d0, d8
000000000028f7bc	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028f7c0	fmov	d1, d0
000000000028f7c4	mov	x0, x19
000000000028f7c8	fmov	d0, d9
000000000028f7cc	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028f7d0	ldr	x8, [x20, #0x8]
000000000028f7d4	cmp	x22, x8
000000000028f7d8	b.eq	0x28f854
000000000028f7dc	ldr	d0, [x22]
000000000028f7e0	mov	x0, x21
000000000028f7e4	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028f7e8	fmov	d8, d0
000000000028f7ec	ldr	d0, [x22, #0x8]
000000000028f7f0	mov	x0, x21
000000000028f7f4	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028f7f8	fmov	d1, d0
000000000028f7fc	mov	x0, x19
000000000028f800	fmov	d0, d8
000000000028f804	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028f808	ldr	x8, [x20, #0x8]
000000000028f80c	add	x22, x22, #0x18
000000000028f810	b	0x28f7d4
000000000028f814	ldp	x29, x30, [sp, #0x30]
000000000028f818	ldp	x20, x19, [sp, #0x20]
000000000028f81c	ldp	x22, x21, [sp, #0x10]
000000000028f820	ldp	d9, d8, [sp], #0x40
000000000028f824	ret
000000000028f828	mov	x0, x19
000000000028f82c	fmov	d1, d8
000000000028f830	bl	0x572b18 ; symbol stub for: _CGContextMoveToPoint
000000000028f834	ldr	x8, [x20, #0x8]
000000000028f838	cmp	x22, x8
000000000028f83c	b.eq	0x28f854
000000000028f840	ldp	d0, d1, [x22], #0x18
000000000028f844	mov	x0, x19
000000000028f848	bl	0x572a40 ; symbol stub for: _CGContextAddLineToPoint
000000000028f84c	ldr	x8, [x20, #0x8]
000000000028f850	b	0x28f838
000000000028f854	mov	x0, x19
000000000028f858	ldp	x29, x30, [sp, #0x30]
000000000028f85c	ldp	x20, x19, [sp, #0x20]
000000000028f860	ldp	x22, x21, [sp, #0x10]
000000000028f864	ldp	d9, d8, [sp], #0x40
000000000028f868	b	0x572a88 ; symbol stub for: _CGContextClosePath
```

### `CwCoreGraphicsPort::PaintOval(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort9PaintOvalERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000028e520	sub	sp, sp, #0x70
000000000028e524	stp	d11, d10, [sp, #0x20]
000000000028e528	stp	d9, d8, [sp, #0x30]
000000000028e52c	stp	x22, x21, [sp, #0x40]
000000000028e530	stp	x20, x19, [sp, #0x50]
000000000028e534	stp	x29, x30, [sp, #0x60]
000000000028e538	add	x29, sp, #0x60
000000000028e53c	mov	x20, x1
000000000028e540	mov	x19, x0
000000000028e544	add	x0, sp, #0x10
000000000028e548	mov	x1, x19
000000000028e54c	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028e550	ldrb	w22, [x19, #0x20]
000000000028e554	ldr	x8, [x19]
000000000028e558	ldr	x8, [x8, #0x150]
000000000028e55c	mov	x0, x19
000000000028e560	blr	x8
000000000028e564	mov	x21, x0
000000000028e568	ldr	x8, [x19]
000000000028e56c	ldr	x8, [x8, #0x150]
000000000028e570	mov	x0, x19
000000000028e574	blr	x8
000000000028e578	cmp	w22, #0x0
000000000028e57c	cset	w1, ne
000000000028e580	scvtf	d0, w21
000000000028e584	cmp	w0, #0x0
000000000028e588	cset	w2, eq
000000000028e58c	add	x0, sp, #0x10
000000000028e590	mov	w3, #0x1
000000000028e594	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028e598	mov	x21, x0
000000000028e59c	cbz	x0, 0x28e5ec
000000000028e5a0	mov	x0, x20
000000000028e5a4	mov	x1, #0x0
000000000028e5a8	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028e5ac	fmov	d8, d0
000000000028e5b0	fmov	d9, d1
000000000028e5b4	fmov	d10, d2
000000000028e5b8	fmov	d11, d3
000000000028e5bc	mov	x8, sp
000000000028e5c0	mov	x0, x19
000000000028e5c4	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028e5c8	mov	x1, sp
000000000028e5cc	mov	x0, x19
000000000028e5d0	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028e5d4	mov	x0, x21
000000000028e5d8	fmov	d0, d8
000000000028e5dc	fmov	d1, d9
000000000028e5e0	fmov	d2, d10
000000000028e5e4	fmov	d3, d11
000000000028e5e8	bl	0x572ad0 ; symbol stub for: _CGContextFillEllipseInRect
000000000028e5ec	add	x0, sp, #0x10
000000000028e5f0	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e5f4	ldp	x29, x30, [sp, #0x60]
000000000028e5f8	ldp	x20, x19, [sp, #0x50]
000000000028e5fc	ldp	x22, x21, [sp, #0x40]
000000000028e600	ldp	d9, d8, [sp, #0x30]
000000000028e604	ldp	d11, d10, [sp, #0x20]
000000000028e608	add	sp, sp, #0x70
000000000028e60c	ret
000000000028e610	b	0x28e618
000000000028e614	b	0x28e618
000000000028e618	mov	x19, x0
000000000028e61c	add	x0, sp, #0x10
000000000028e620	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e624	mov	x0, x19
000000000028e628	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::EraseOval(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort9EraseOvalERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000028e62c	sub	sp, sp, #0x70
000000000028e630	stp	d11, d10, [sp, #0x20]
000000000028e634	stp	d9, d8, [sp, #0x30]
000000000028e638	stp	x22, x21, [sp, #0x40]
000000000028e63c	stp	x20, x19, [sp, #0x50]
000000000028e640	stp	x29, x30, [sp, #0x60]
000000000028e644	add	x29, sp, #0x60
000000000028e648	mov	x20, x1
000000000028e64c	mov	x19, x0
000000000028e650	add	x0, sp, #0x10
000000000028e654	mov	x1, x19
000000000028e658	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028e65c	ldrb	w22, [x19, #0x20]
000000000028e660	ldr	x8, [x19]
000000000028e664	ldr	x8, [x8, #0x150]
000000000028e668	mov	x0, x19
000000000028e66c	blr	x8
000000000028e670	mov	x21, x0
000000000028e674	ldr	x8, [x19]
000000000028e678	ldr	x8, [x8, #0x150]
000000000028e67c	mov	x0, x19
000000000028e680	blr	x8
000000000028e684	cmp	w22, #0x0
000000000028e688	cset	w1, ne
000000000028e68c	scvtf	d0, w21
000000000028e690	cmp	w0, #0x0
000000000028e694	cset	w2, eq
000000000028e698	add	x0, sp, #0x10
000000000028e69c	mov	w3, #0x1
000000000028e6a0	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028e6a4	mov	x21, x0
000000000028e6a8	cbz	x0, 0x28e6f8
000000000028e6ac	mov	x0, x20
000000000028e6b0	mov	x1, #0x0
000000000028e6b4	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028e6b8	fmov	d8, d0
000000000028e6bc	fmov	d9, d1
000000000028e6c0	fmov	d10, d2
000000000028e6c4	fmov	d11, d3
000000000028e6c8	mov	x8, sp
000000000028e6cc	mov	x0, x19
000000000028e6d0	bl	__ZNK10CwPortBase12GetBackColorEv
000000000028e6d4	mov	x1, sp
000000000028e6d8	mov	x0, x19
000000000028e6dc	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028e6e0	mov	x0, x21
000000000028e6e4	fmov	d0, d8
000000000028e6e8	fmov	d1, d9
000000000028e6ec	fmov	d2, d10
000000000028e6f0	fmov	d3, d11
000000000028e6f4	bl	0x572ad0 ; symbol stub for: _CGContextFillEllipseInRect
000000000028e6f8	add	x0, sp, #0x10
000000000028e6fc	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e700	ldp	x29, x30, [sp, #0x60]
000000000028e704	ldp	x20, x19, [sp, #0x50]
000000000028e708	ldp	x22, x21, [sp, #0x40]
000000000028e70c	ldp	d9, d8, [sp, #0x30]
000000000028e710	ldp	d11, d10, [sp, #0x20]
000000000028e714	add	sp, sp, #0x70
000000000028e718	ret
000000000028e71c	b	0x28e724
000000000028e720	b	0x28e724
000000000028e724	mov	x19, x0
000000000028e728	add	x0, sp, #0x10
000000000028e72c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e730	mov	x0, x19
000000000028e734	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN18CwCoreGraphicsPort9DrawImageERK10CwPictBaseRKN2cs12RectTemplateIdEERKNS3_15PointTemplate3DIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
0000000000290280	sub	sp, sp, #0x80
0000000000290284	stp	d9, d8, [sp, #0x30]
0000000000290288	stp	x24, x23, [sp, #0x40]
000000000029028c	stp	x22, x21, [sp, #0x50]
0000000000290290	stp	x20, x19, [sp, #0x60]
0000000000290294	stp	x29, x30, [sp, #0x70]
0000000000290298	add	x29, sp, #0x70
000000000029029c	fmov	d8, d0
00000000002902a0	mov	x20, x3
00000000002902a4	mov	x21, x2
00000000002902a8	mov	x22, x1
00000000002902ac	mov	x19, x0
00000000002902b0	adrp	x1, 1044 ; 0x6a4000
00000000002902b4	add	x1, x1, #0x2f0
00000000002902b8	adrp	x2, 1040 ; 0x6a0000
00000000002902bc	add	x2, x2, #0x290
00000000002902c0	mov	x0, x22
00000000002902c4	mov	x3, #0x0
00000000002902c8	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002902cc	cbz	x0, 0x290370
00000000002902d0	mov	x23, x0
00000000002902d4	mov	x0, x19
00000000002902d8	bl	__ZNK10CwPortBase8GetScaleEv
00000000002902dc	add	x8, sp, #0x20
00000000002902e0	mov	x1, x21
00000000002902e4	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000002902e8	add	x0, sp, #0x20
00000000002902ec	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
00000000002902f0	stp	d0, d1, [sp]
00000000002902f4	stp	d2, d3, [sp, #0x10]
00000000002902f8	mov	x0, x23
00000000002902fc	bl	__ZNK9CwPictMac13GetCGImageRefEv
0000000000290300	cbz	x0, 0x290324
0000000000290304	mov	x0, x23
0000000000290308	bl	__ZNK9CwPictMac13GetCGImageRefEv
000000000029030c	mov	x1, x0
0000000000290310	mov	x2, sp
0000000000290314	mov	x0, x19
0000000000290318	fmov	d0, d8
000000000029031c	bl	__ZN18CwCoreGraphicsPort11DrawCGImageEP7CGImageRK6CGRectd
0000000000290320	b	0x290370
0000000000290324	ldr	x8, [x23, #0x40]
0000000000290328	cbz	x8, 0x290358
000000000029032c	mov	x0, x23
0000000000290330	bl	__ZNK9CwPictMac14GetPDFDocumentEv
0000000000290334	cbz	x0, 0x290358
0000000000290338	mov	x0, x23
000000000029033c	bl	__ZNK9CwPictMac14GetPDFDocumentEv
0000000000290340	mov	x1, x0
0000000000290344	mov	x2, sp
0000000000290348	mov	x0, x19
000000000029034c	fmov	d0, d8
0000000000290350	bl	__ZN18CwCoreGraphicsPort15DrawPDFDocumentEP13CGPDFDocumentRK6CGRectd
0000000000290354	b	0x290370
0000000000290358	mov	x0, x19
000000000029035c	mov	x1, x22
0000000000290360	mov	x2, x21
0000000000290364	mov	x3, x20
0000000000290368	fmov	d0, d8
000000000029036c	bl	__ZN10CwPortBase9DrawImageERK10CwPictBaseRKN2cs12RectTemplateIdEERKNS3_15PointTemplate3DIdEEd
0000000000290370	ldp	x29, x30, [sp, #0x70]
0000000000290374	ldp	x20, x19, [sp, #0x60]
0000000000290378	ldp	x22, x21, [sp, #0x50]
000000000029037c	ldp	x24, x23, [sp, #0x40]
0000000000290380	ldp	d9, d8, [sp, #0x30]
0000000000290384	add	sp, sp, #0x80
0000000000290388	ret
```

### `CwCoreGraphicsPort::FramePolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort12FramePolygonERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
000000000028f948	sub	sp, sp, #0x60
000000000028f94c	stp	d9, d8, [sp, #0x20]
000000000028f950	stp	x22, x21, [sp, #0x30]
000000000028f954	stp	x20, x19, [sp, #0x40]
000000000028f958	stp	x29, x30, [sp, #0x50]
000000000028f95c	add	x29, sp, #0x50
000000000028f960	mov	x19, x1
000000000028f964	mov	x20, x0
000000000028f968	add	x0, sp, #0x10
000000000028f96c	mov	x1, x20
000000000028f970	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028f974	ldrb	w22, [x20, #0x20]
000000000028f978	ldr	x8, [x20]
000000000028f97c	ldr	x8, [x8, #0x150]
000000000028f980	mov	x0, x20
000000000028f984	blr	x8
000000000028f988	mov	x21, x0
000000000028f98c	ldr	x8, [x20]
000000000028f990	ldr	x8, [x8, #0x150]
000000000028f994	mov	x0, x20
000000000028f998	blr	x8
000000000028f99c	cmp	w22, #0x0
000000000028f9a0	cset	w1, ne
000000000028f9a4	scvtf	d0, w21
000000000028f9a8	cmp	w0, #0x0
000000000028f9ac	cset	w2, eq
000000000028f9b0	add	x0, sp, #0x10
000000000028f9b4	mov	w3, #0x1
000000000028f9b8	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028f9bc	mov	x21, x0
000000000028f9c0	cbz	x0, 0x28fa14
000000000028f9c4	mov	x0, x20
000000000028f9c8	bl	__ZNK18CwCoreGraphicsPort16GetInternPenSizeEv
000000000028f9cc	fmov	d8, d0
000000000028f9d0	mov	x0, x21
000000000028f9d4	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028f9d8	mov	x0, x21
000000000028f9dc	fmov	d0, d8
000000000028f9e0	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028f9e4	mov	x8, sp
000000000028f9e8	mov	x0, x20
000000000028f9ec	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028f9f0	mov	x1, sp
000000000028f9f4	mov	x0, x20
000000000028f9f8	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028f9fc	mov	x0, #0x0
000000000028fa00	mov	x1, x21
000000000028fa04	mov	x2, x19
000000000028fa08	bl	__ZN18CwCoreGraphicsPort16AddPolygonToPathEPK8DocScaleP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS5_9allocatorIS9_EEEE
000000000028fa0c	mov	x0, x21
000000000028fa10	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028fa14	add	x0, sp, #0x10
000000000028fa18	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028fa1c	ldp	x29, x30, [sp, #0x50]
000000000028fa20	ldp	x20, x19, [sp, #0x40]
000000000028fa24	ldp	x22, x21, [sp, #0x30]
000000000028fa28	ldp	d9, d8, [sp, #0x20]
000000000028fa2c	add	sp, sp, #0x60
000000000028fa30	ret
000000000028fa34	b	0x28fa3c
000000000028fa38	b	0x28fa3c
000000000028fa3c	mov	x19, x0
000000000028fa40	add	x0, sp, #0x10
000000000028fa44	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028fa48	mov	x0, x19
000000000028fa4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::FrameRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort9FrameRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
000000000028dfb8	sub	sp, sp, #0x50
000000000028dfbc	stp	x22, x21, [sp, #0x20]
000000000028dfc0	stp	x20, x19, [sp, #0x30]
000000000028dfc4	stp	x29, x30, [sp, #0x40]
000000000028dfc8	add	x29, sp, #0x40
000000000028dfcc	mov	x19, x1
000000000028dfd0	mov	x20, x0
000000000028dfd4	ldr	x8, [x0]
000000000028dfd8	ldr	x8, [x8, #0xd8]
000000000028dfdc	blr	x8
000000000028dfe0	mov	x22, x0
000000000028dfe4	add	x0, sp, #0x10
000000000028dfe8	mov	x1, x20
000000000028dfec	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028dff0	ldr	x8, [x20]
000000000028dff4	ldr	x8, [x8, #0x150]
000000000028dff8	mov	x0, x20
000000000028dffc	blr	x8
000000000028e000	mov	x21, x0
000000000028e004	ldr	x8, [x20]
000000000028e008	ldr	x8, [x8, #0x150]
000000000028e00c	mov	x0, x20
000000000028e010	blr	x8
000000000028e014	scvtf	d0, w21
000000000028e018	cmp	w0, #0x0
000000000028e01c	cset	w2, eq
000000000028e020	add	x0, sp, #0x10
000000000028e024	mov	w1, #0x0
000000000028e028	mov	w3, #0x0
000000000028e02c	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028e030	mov	x21, x0
000000000028e034	cbz	x0, 0x28e080
000000000028e038	mov	x0, x21
000000000028e03c	bl	0x572a58 ; symbol stub for: _CGContextBeginPath
000000000028e040	scvtf	s0, w22
000000000028e044	fcvt	d0, s0
000000000028e048	mov	x0, x21
000000000028e04c	bl	0x572b9c ; symbol stub for: _CGContextSetLineWidth
000000000028e050	mov	x8, sp
000000000028e054	mov	x0, x20
000000000028e058	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028e05c	mov	x1, sp
000000000028e060	mov	x0, x20
000000000028e064	bl	__ZNK18CwCoreGraphicsPort21SetContextStrokeColorERK7CDColor
000000000028e068	mov	x0, x19
000000000028e06c	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
000000000028e070	mov	x0, x21
000000000028e074	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028e078	mov	x0, x21
000000000028e07c	bl	0x572c08 ; symbol stub for: _CGContextStrokePath
000000000028e080	add	x0, sp, #0x10
000000000028e084	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e088	ldp	x29, x30, [sp, #0x40]
000000000028e08c	ldp	x20, x19, [sp, #0x30]
000000000028e090	ldp	x22, x21, [sp, #0x20]
000000000028e094	add	sp, sp, #0x50
000000000028e098	ret
000000000028e09c	b	0x28e0a0
000000000028e0a0	mov	x19, x0
000000000028e0a4	add	x0, sp, #0x10
000000000028e0a8	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e0ac	mov	x0, x19
000000000028e0b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::EraseRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort9EraseRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000028ceb8	sub	sp, sp, #0x50
000000000028cebc	stp	x22, x21, [sp, #0x20]
000000000028cec0	stp	x20, x19, [sp, #0x30]
000000000028cec4	stp	x29, x30, [sp, #0x40]
000000000028cec8	add	x29, sp, #0x40
000000000028cecc	mov	x19, x1
000000000028ced0	mov	x20, x0
000000000028ced4	add	x0, sp, #0x10
000000000028ced8	mov	x1, x20
000000000028cedc	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028cee0	ldrb	w22, [x20, #0x20]
000000000028cee4	ldr	x8, [x20]
000000000028cee8	ldr	x8, [x8, #0x150]
000000000028ceec	mov	x0, x20
000000000028cef0	blr	x8
000000000028cef4	mov	x21, x0
000000000028cef8	ldr	x8, [x20]
000000000028cefc	ldr	x8, [x8, #0x150]
000000000028cf00	mov	x0, x20
000000000028cf04	blr	x8
000000000028cf08	cmp	w22, #0x0
000000000028cf0c	cset	w1, ne
000000000028cf10	scvtf	d0, w21
000000000028cf14	cmp	w0, #0x0
000000000028cf18	cset	w2, eq
000000000028cf1c	add	x0, sp, #0x10
000000000028cf20	mov	w3, #0x0
000000000028cf24	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028cf28	mov	x21, x0
000000000028cf2c	cbz	x0, 0x28cf74
000000000028cf30	mov	x8, sp
000000000028cf34	mov	x0, x20
000000000028cf38	bl	__ZNK10CwPortBase12GetBackColorEv
000000000028cf3c	mov	x1, sp
000000000028cf40	mov	x0, x20
000000000028cf44	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028cf48	ldr	q0, [x19]
000000000028cf4c	adrp	x8, 766 ; 0x58a000
000000000028cf50	ldr	q1, [x8, #0xa80]
000000000028cf54	add.4s	v0, v0, v1
000000000028cf58	str	q0, [sp]
000000000028cf5c	mov	x0, sp
000000000028cf60	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
000000000028cf64	mov	x0, x21
000000000028cf68	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028cf6c	mov	x0, x21
000000000028cf70	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028cf74	add	x0, sp, #0x10
000000000028cf78	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028cf7c	ldp	x29, x30, [sp, #0x40]
000000000028cf80	ldp	x20, x19, [sp, #0x30]
000000000028cf84	ldp	x22, x21, [sp, #0x20]
000000000028cf88	add	sp, sp, #0x50
000000000028cf8c	ret
000000000028cf90	b	0x28cf98
000000000028cf94	b	0x28cf98
000000000028cf98	mov	x19, x0
000000000028cf9c	add	x0, sp, #0x10
000000000028cfa0	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028cfa4	mov	x0, x19
000000000028cfa8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::ScalePolygon(std::__1::vector<cs::PointTemplate3D<int>, std::__1::allocator<cs::PointTemplate3D<int>>> const&, int, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort12ScalePolygonERKNSt3__16vectorIN2cs15PointTemplate3DIiEENS0_9allocatorIS4_EEEEiRNS1_INS3_IdEENS5_ISA_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
000000000028fa50	sub	sp, sp, #0x80
000000000028fa54	stp	d9, d8, [sp, #0x20]
000000000028fa58	stp	x26, x25, [sp, #0x30]
000000000028fa5c	stp	x24, x23, [sp, #0x40]
000000000028fa60	stp	x22, x21, [sp, #0x50]
000000000028fa64	stp	x20, x19, [sp, #0x60]
000000000028fa68	stp	x29, x30, [sp, #0x70]
000000000028fa6c	add	x29, sp, #0x70
000000000028fa70	mov	x19, x3
000000000028fa74	mov	x20, x2
000000000028fa78	mov	x21, x1
000000000028fa7c	bl	__ZNK10CwPortBase8GetScaleEv
000000000028fa80	cmp	w20, #0x1
000000000028fa84	b.lt	0x28fb1c
000000000028fa88	ldp	x23, x8, [x21]
000000000028fa8c	cmp	x23, x8
000000000028fa90	b.eq	0x28fb1c
000000000028fa94	mov	x22, x0
000000000028fa98	mov	w24, #0x1
000000000028fa9c	ldp	w25, w8, [x23]
000000000028faa0	scvtf	d0, w8
000000000028faa4	mov	x0, x22
000000000028faa8	bl	__ZNK8DocScale17CurToInternYCoordEd
000000000028faac	mov	x0, x22
000000000028fab0	bl	__ZNK8DocScale18InternToPortYCoordEd
000000000028fab4	fmov	d8, d0
000000000028fab8	scvtf	d0, w25
000000000028fabc	mov	x0, x22
000000000028fac0	bl	__ZNK8DocScale17CurToInternXCoordEd
000000000028fac4	mov	x0, x22
000000000028fac8	bl	__ZNK8DocScale18InternToPortXCoordEd
000000000028facc	stp	d0, d8, [sp, #0x8]
000000000028fad0	str	xzr, [sp, #0x18]
000000000028fad4	ldp	x8, x9, [x19, #0x8]
000000000028fad8	cmp	x8, x9
000000000028fadc	b.eq	0x28faf4
000000000028fae0	stp	d0, d8, [x8]
000000000028fae4	str	xzr, [x8, #0x10]
000000000028fae8	add	x8, x8, #0x18
000000000028faec	str	x8, [x19, #0x8]
000000000028faf0	b	0x28fb00
000000000028faf4	add	x1, sp, #0x8
000000000028faf8	mov	x0, x19
000000000028fafc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000028fb00	cmp	w24, w20
000000000028fb04	b.ge	0x28fb1c
000000000028fb08	ldr	x8, [x21, #0x8]
000000000028fb0c	add	x23, x23, #0xc
000000000028fb10	add	w24, w24, #0x1
000000000028fb14	cmp	x23, x8
000000000028fb18	b.ne	0x28fa9c
000000000028fb1c	ldp	x29, x30, [sp, #0x70]
000000000028fb20	ldp	x20, x19, [sp, #0x60]
000000000028fb24	ldp	x22, x21, [sp, #0x50]
000000000028fb28	ldp	x24, x23, [sp, #0x40]
000000000028fb2c	ldp	x26, x25, [sp, #0x30]
000000000028fb30	ldp	d9, d8, [sp, #0x20]
000000000028fb34	add	sp, sp, #0x80
000000000028fb38	ret
```

### `CwCoreGraphicsPort::ContextLocker::ContextLocker(CwCoreGraphicsPort&, CGContext*)`

- **符号原名**：`__ZN18CwCoreGraphicsPort13ContextLockerC2ERS_P9CGContext`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000290e44	stp	x24, x23, [sp, #-0x40]!
0000000000290e48	stp	x22, x21, [sp, #0x10]
0000000000290e4c	stp	x20, x19, [sp, #0x20]
0000000000290e50	stp	x29, x30, [sp, #0x30]
0000000000290e54	add	x29, sp, #0x30
0000000000290e58	mov	x22, x2
0000000000290e5c	mov	x21, x1
0000000000290e60	mov	x19, x0
0000000000290e64	str	x1, [x0]
0000000000290e68	adrp	x23, 1080 ; 0x6c8000
0000000000290e6c	ldr	x0, [x23, #0x868] ; Objc class ref: bad class ref
0000000000290e70	bl	_objc_msgSend$saveGraphicsState
0000000000290e74	ldr	x0, [x23, #0x868]
0000000000290e78	bl	_objc_msgSend$currentContext
0000000000290e7c	mov	x29, x29
0000000000290e80	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000290e84	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
0000000000290e88	mov	x20, x0
0000000000290e8c	bl	_objc_msgSend$CGContext
0000000000290e90	cmp	x0, x22
0000000000290e94	b.eq	0x290ecc
0000000000290e98	ldr	x0, [x23, #0x868]
0000000000290e9c	mov	x2, x22
0000000000290ea0	mov	w3, #0x1
0000000000290ea4	bl	"_objc_msgSend$graphicsContextWithCGContext:flipped:"
0000000000290ea8	mov	x29, x29
0000000000290eac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000290eb0	mov	x22, x0
0000000000290eb4	mov	x0, x20
0000000000290eb8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000290ebc	ldr	x0, [x23, #0x868]
0000000000290ec0	mov	x20, x22
0000000000290ec4	mov	x2, x22
0000000000290ec8	bl	"_objc_msgSend$setCurrentContext:"
0000000000290ecc	ldr	x0, [x21, #0x88]
0000000000290ed0	bl	0x572b3c ; symbol stub for: _CGContextRetain
0000000000290ed4	str	x0, [x19, #0x8]
0000000000290ed8	ldr	x21, [x19]
0000000000290edc	mov	x0, x20
0000000000290ee0	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
0000000000290ee4	mov	x20, x0
0000000000290ee8	bl	_objc_msgSend$CGContext
0000000000290eec	mov	x1, x0
0000000000290ef0	mov	x0, x21
0000000000290ef4	bl	__ZN18CwCoreGraphicsPort16SetQuartzContextEP9CGContext
0000000000290ef8	mov	x0, x20
0000000000290efc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000290f00	mov	x0, x19
0000000000290f04	ldp	x29, x30, [sp, #0x30]
0000000000290f08	ldp	x20, x19, [sp, #0x20]
0000000000290f0c	ldp	x22, x21, [sp, #0x10]
0000000000290f10	ldp	x24, x23, [sp], #0x40
0000000000290f14	ret
0000000000290f18	mov	x19, x0
0000000000290f1c	mov	x0, x20
0000000000290f20	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000290f24	mov	x0, x19
0000000000290f28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::PaintRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort9PaintRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000028e190	sub	sp, sp, #0x50
000000000028e194	stp	x22, x21, [sp, #0x20]
000000000028e198	stp	x20, x19, [sp, #0x30]
000000000028e19c	stp	x29, x30, [sp, #0x40]
000000000028e1a0	add	x29, sp, #0x40
000000000028e1a4	mov	x19, x1
000000000028e1a8	mov	x20, x0
000000000028e1ac	add	x0, sp, #0x10
000000000028e1b0	mov	x1, x20
000000000028e1b4	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028e1b8	ldrb	w22, [x20, #0x20]
000000000028e1bc	ldr	x8, [x20]
000000000028e1c0	ldr	x8, [x8, #0x150]
000000000028e1c4	mov	x0, x20
000000000028e1c8	blr	x8
000000000028e1cc	mov	x21, x0
000000000028e1d0	ldr	x8, [x20]
000000000028e1d4	ldr	x8, [x8, #0x150]
000000000028e1d8	mov	x0, x20
000000000028e1dc	blr	x8
000000000028e1e0	cmp	w22, #0x0
000000000028e1e4	cset	w1, ne
000000000028e1e8	scvtf	d0, w21
000000000028e1ec	cmp	w0, #0x0
000000000028e1f0	cset	w2, eq
000000000028e1f4	add	x0, sp, #0x10
000000000028e1f8	mov	w3, #0x1
000000000028e1fc	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028e200	mov	x21, x0
000000000028e204	cbz	x0, 0x28e23c
000000000028e208	mov	x8, sp
000000000028e20c	mov	x0, x20
000000000028e210	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028e214	mov	x1, sp
000000000028e218	mov	x0, x20
000000000028e21c	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028e220	mov	x0, x19
000000000028e224	mov	x1, #0x0
000000000028e228	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028e22c	mov	x0, x21
000000000028e230	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028e234	mov	x0, x21
000000000028e238	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028e23c	add	x0, sp, #0x10
000000000028e240	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e244	ldp	x29, x30, [sp, #0x40]
000000000028e248	ldp	x20, x19, [sp, #0x30]
000000000028e24c	ldp	x22, x21, [sp, #0x20]
000000000028e250	add	sp, sp, #0x50
000000000028e254	ret
000000000028e258	b	0x28e25c
000000000028e25c	mov	x19, x0
000000000028e260	add	x0, sp, #0x10
000000000028e264	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e268	mov	x0, x19
000000000028e26c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::PaintRect(cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort9PaintRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000028e0b4	sub	sp, sp, #0x50
000000000028e0b8	stp	x22, x21, [sp, #0x20]
000000000028e0bc	stp	x20, x19, [sp, #0x30]
000000000028e0c0	stp	x29, x30, [sp, #0x40]
000000000028e0c4	add	x29, sp, #0x40
000000000028e0c8	mov	x19, x1
000000000028e0cc	mov	x20, x0
000000000028e0d0	add	x0, sp, #0x10
000000000028e0d4	mov	x1, x20
000000000028e0d8	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028e0dc	ldrb	w22, [x20, #0x20]
000000000028e0e0	ldr	x8, [x20]
000000000028e0e4	ldr	x8, [x8, #0x150]
000000000028e0e8	mov	x0, x20
000000000028e0ec	blr	x8
000000000028e0f0	mov	x21, x0
000000000028e0f4	ldr	x8, [x20]
000000000028e0f8	ldr	x8, [x8, #0x150]
000000000028e0fc	mov	x0, x20
000000000028e100	blr	x8
000000000028e104	cmp	w22, #0x0
000000000028e108	cset	w1, ne
000000000028e10c	scvtf	d0, w21
000000000028e110	cmp	w0, #0x0
000000000028e114	cset	w2, eq
000000000028e118	add	x0, sp, #0x10
000000000028e11c	mov	w3, #0x0
000000000028e120	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028e124	mov	x21, x0
000000000028e128	cbz	x0, 0x28e15c
000000000028e12c	mov	x8, sp
000000000028e130	mov	x0, x20
000000000028e134	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028e138	mov	x1, sp
000000000028e13c	mov	x0, x20
000000000028e140	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028e144	mov	x0, x19
000000000028e148	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
000000000028e14c	mov	x0, x21
000000000028e150	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028e154	mov	x0, x21
000000000028e158	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028e15c	add	x0, sp, #0x10
000000000028e160	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e164	ldp	x29, x30, [sp, #0x40]
000000000028e168	ldp	x20, x19, [sp, #0x30]
000000000028e16c	ldp	x22, x21, [sp, #0x20]
000000000028e170	add	sp, sp, #0x50
000000000028e174	ret
000000000028e178	b	0x28e17c
000000000028e17c	mov	x19, x0
000000000028e180	add	x0, sp, #0x10
000000000028e184	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028e188	mov	x0, x19
000000000028e18c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::PaintPolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort12PaintPolygonERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000028f674	sub	sp, sp, #0x50
000000000028f678	stp	x22, x21, [sp, #0x20]
000000000028f67c	stp	x20, x19, [sp, #0x30]
000000000028f680	stp	x29, x30, [sp, #0x40]
000000000028f684	add	x29, sp, #0x40
000000000028f688	mov	x19, x1
000000000028f68c	mov	x20, x0
000000000028f690	add	x0, sp, #0x10
000000000028f694	mov	x1, x20
000000000028f698	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028f69c	ldrb	w22, [x20, #0x20]
000000000028f6a0	ldr	x8, [x20]
000000000028f6a4	ldr	x8, [x8, #0x150]
000000000028f6a8	mov	x0, x20
000000000028f6ac	blr	x8
000000000028f6b0	mov	x21, x0
000000000028f6b4	ldr	x8, [x20]
000000000028f6b8	ldr	x8, [x8, #0x150]
000000000028f6bc	mov	x0, x20
000000000028f6c0	blr	x8
000000000028f6c4	cmp	w22, #0x0
000000000028f6c8	cset	w1, ne
000000000028f6cc	scvtf	d0, w21
000000000028f6d0	cmp	w0, #0x0
000000000028f6d4	cset	w2, eq
000000000028f6d8	add	x0, sp, #0x10
000000000028f6dc	mov	w3, #0x1
000000000028f6e0	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028f6e4	mov	x21, x0
000000000028f6e8	cbz	x0, 0x28f71c
000000000028f6ec	mov	x8, sp
000000000028f6f0	mov	x0, x20
000000000028f6f4	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028f6f8	mov	x1, sp
000000000028f6fc	mov	x0, x20
000000000028f700	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028f704	mov	x0, #0x0
000000000028f708	mov	x1, x21
000000000028f70c	mov	x2, x19
000000000028f710	bl	__ZN18CwCoreGraphicsPort16AddPolygonToPathEPK8DocScaleP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS5_9allocatorIS9_EEEE
000000000028f714	mov	x0, x21
000000000028f718	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028f71c	add	x0, sp, #0x10
000000000028f720	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f724	ldp	x29, x30, [sp, #0x40]
000000000028f728	ldp	x20, x19, [sp, #0x30]
000000000028f72c	ldp	x22, x21, [sp, #0x20]
000000000028f730	add	sp, sp, #0x50
000000000028f734	ret
000000000028f738	b	0x28f73c
000000000028f73c	mov	x19, x0
000000000028f740	add	x0, sp, #0x10
000000000028f744	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f748	mov	x0, x19
000000000028f74c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::ErasePolygon(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort12ErasePolygonERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000028f86c	sub	sp, sp, #0x50
000000000028f870	stp	x22, x21, [sp, #0x20]
000000000028f874	stp	x20, x19, [sp, #0x30]
000000000028f878	stp	x29, x30, [sp, #0x40]
000000000028f87c	add	x29, sp, #0x40
000000000028f880	mov	x19, x1
000000000028f884	mov	x20, x0
000000000028f888	add	x0, sp, #0x10
000000000028f88c	mov	x1, x20
000000000028f890	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028f894	ldrb	w22, [x20, #0x20]
000000000028f898	ldr	x8, [x20]
000000000028f89c	ldr	x8, [x8, #0x150]
000000000028f8a0	mov	x0, x20
000000000028f8a4	blr	x8
000000000028f8a8	mov	x21, x0
000000000028f8ac	ldr	x8, [x20]
000000000028f8b0	ldr	x8, [x8, #0x150]
000000000028f8b4	mov	x0, x20
000000000028f8b8	blr	x8
000000000028f8bc	cmp	w22, #0x0
000000000028f8c0	cset	w1, ne
000000000028f8c4	scvtf	d0, w21
000000000028f8c8	cmp	w0, #0x0
000000000028f8cc	cset	w2, eq
000000000028f8d0	add	x0, sp, #0x10
000000000028f8d4	mov	w3, #0x1
000000000028f8d8	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028f8dc	mov	x21, x0
000000000028f8e0	cbz	x0, 0x28f914
000000000028f8e4	mov	x8, sp
000000000028f8e8	mov	x0, x20
000000000028f8ec	bl	__ZNK10CwPortBase12GetBackColorEv
000000000028f8f0	mov	x1, sp
000000000028f8f4	mov	x0, x20
000000000028f8f8	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028f8fc	mov	x0, #0x0
000000000028f900	mov	x1, x21
000000000028f904	mov	x2, x19
000000000028f908	bl	__ZN18CwCoreGraphicsPort16AddPolygonToPathEPK8DocScaleP9CGContextRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS5_9allocatorIS9_EEEE
000000000028f90c	mov	x0, x21
000000000028f910	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028f914	add	x0, sp, #0x10
000000000028f918	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f91c	ldp	x29, x30, [sp, #0x40]
000000000028f920	ldp	x20, x19, [sp, #0x30]
000000000028f924	ldp	x22, x21, [sp, #0x20]
000000000028f928	add	sp, sp, #0x50
000000000028f92c	ret
000000000028f930	b	0x28f934
000000000028f934	mov	x19, x0
000000000028f938	add	x0, sp, #0x10
000000000028f93c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028f940	mov	x0, x19
000000000028f944	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::FillPath()`

- **符号原名**：`__ZN18CwCoreGraphicsPort8FillPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000028c448	sub	sp, sp, #0x50
000000000028c44c	stp	x22, x21, [sp, #0x20]
000000000028c450	stp	x20, x19, [sp, #0x30]
000000000028c454	stp	x29, x30, [sp, #0x40]
000000000028c458	add	x29, sp, #0x40
000000000028c45c	mov	x19, x0
000000000028c460	add	x0, sp, #0x10
000000000028c464	mov	x1, x19
000000000028c468	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028c46c	ldrb	w21, [x19, #0x20]
000000000028c470	ldr	x8, [x19]
000000000028c474	ldr	x8, [x8, #0x150]
000000000028c478	mov	x0, x19
000000000028c47c	blr	x8
000000000028c480	mov	x20, x0
000000000028c484	ldr	x8, [x19]
000000000028c488	ldr	x8, [x8, #0x150]
000000000028c48c	mov	x0, x19
000000000028c490	blr	x8
000000000028c494	cmp	w21, #0x0
000000000028c498	cset	w1, ne
000000000028c49c	scvtf	d0, w20
000000000028c4a0	cmp	w0, #0x0
000000000028c4a4	cset	w2, eq
000000000028c4a8	add	x0, sp, #0x10
000000000028c4ac	mov	w3, #0x1
000000000028c4b0	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028c4b4	mov	x20, x0
000000000028c4b8	cbz	x0, 0x28c4dc
000000000028c4bc	mov	x8, sp
000000000028c4c0	mov	x0, x19
000000000028c4c4	bl	__ZNK10CwPortBase12GetForeColorEv
000000000028c4c8	mov	x1, sp
000000000028c4cc	mov	x0, x19
000000000028c4d0	bl	__ZNK18CwCoreGraphicsPort19SetContextFillColorERK7CDColor
000000000028c4d4	mov	x0, x20
000000000028c4d8	bl	0x572adc ; symbol stub for: _CGContextFillPath
000000000028c4dc	add	x0, sp, #0x10
000000000028c4e0	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028c4e4	ldp	x29, x30, [sp, #0x40]
000000000028c4e8	ldp	x20, x19, [sp, #0x30]
000000000028c4ec	ldp	x22, x21, [sp, #0x20]
000000000028c4f0	add	sp, sp, #0x50
000000000028c4f4	ret
000000000028c4f8	b	0x28c4fc
000000000028c4fc	mov	x19, x0
000000000028c500	add	x0, sp, #0x10
000000000028c504	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028c508	mov	x0, x19
000000000028c50c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwCoreGraphicsPort::AddRectToPath(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN18CwCoreGraphicsPort13AddRectToPathERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000028be98	sub	sp, sp, #0x40
000000000028be9c	stp	x22, x21, [sp, #0x10]
000000000028bea0	stp	x20, x19, [sp, #0x20]
000000000028bea4	stp	x29, x30, [sp, #0x30]
000000000028bea8	add	x29, sp, #0x30
000000000028beac	mov	x19, x1
000000000028beb0	mov	x20, x0
000000000028beb4	mov	x0, sp
000000000028beb8	mov	x1, x20
000000000028bebc	bl	__ZN25StCoreGraphicsPortContextC2ERK18CwCoreGraphicsPort
000000000028bec0	ldrb	w22, [x20, #0x20]
000000000028bec4	ldr	x8, [x20]
000000000028bec8	ldr	x8, [x8, #0x150]
000000000028becc	mov	x0, x20
000000000028bed0	blr	x8
000000000028bed4	mov	x21, x0
000000000028bed8	ldr	x8, [x20]
000000000028bedc	ldr	x8, [x8, #0x150]
000000000028bee0	mov	x0, x20
000000000028bee4	blr	x8
000000000028bee8	cmp	w22, #0x0
000000000028beec	cset	w1, ne
000000000028bef0	scvtf	d0, w21
000000000028bef4	cmp	w0, #0x0
000000000028bef8	cset	w2, eq
000000000028befc	mov	x0, sp
000000000028bf00	mov	w3, #0x1
000000000028bf04	bl	__ZNK25StCoreGraphicsPortContext10GetContextEbdbb
000000000028bf08	mov	x20, x0
000000000028bf0c	cbz	x0, 0x28bf24
000000000028bf10	mov	x0, x19
000000000028bf14	mov	x1, #0x0
000000000028bf18	bl	__ZN17CoreGraphicsUtils18InternRectToCGRectERKN2cs12RectTemplateIdEEPK8DocScale
000000000028bf1c	mov	x0, x20
000000000028bf20	bl	0x572a4c ; symbol stub for: _CGContextAddRect
000000000028bf24	mov	x0, sp
000000000028bf28	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028bf2c	ldp	x29, x30, [sp, #0x30]
000000000028bf30	ldp	x20, x19, [sp, #0x20]
000000000028bf34	ldp	x22, x21, [sp, #0x10]
000000000028bf38	add	sp, sp, #0x40
000000000028bf3c	ret
000000000028bf40	b	0x28bf44
000000000028bf44	mov	x19, x0
000000000028bf48	mov	x0, sp
000000000028bf4c	bl	__ZN25StCoreGraphicsPortContextD2Ev
000000000028bf50	mov	x0, x19
000000000028bf54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

