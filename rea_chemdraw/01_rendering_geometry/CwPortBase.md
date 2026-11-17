# 类反汇编规范：`CwPortBase`

- **所属子系统**：`01_rendering_geometry`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：71

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwPortBase::CwPortBase()` | 42 | Complex |
| `CwPortBase::~CwPortBase()` | 20 | Medium |
| `CwPortBase::~CwPortBase()` | 1 | Trivial/Inline |
| `CwPortBase::~CwPortBase()` | 1 | Trivial/Inline |
| `CwPortBase::GetRect() const` | 31 | Medium |
| `CwPortBase::InvalidateRects(std::__1::vector<cs::RectTemplate<int>, std::__1::allocator<cs::RectTemplate<int>>> const&)` | 22 | Medium |
| `CwPortBase::GetHairlinePenSize() const` | 2 | Trivial/Inline |
| `CwPortBase::SetBackColor(CDColor const&)` | 3 | Trivial/Inline |
| `CwPortBase::SetForeColor(CDColor const&)` | 3 | Trivial/Inline |
| `CwPortBase::SetContrastingGrayColor(bool)` | 21 | Medium |
| `CwPortBase::GetDefaultBGColor() const` | 9 | Medium |
| `CwPortBase::SetComplementColor()` | 24 | Medium |
| `CwPortBase::CalcBackgroundComplementColor() const` | 30 | Medium |
| `CwPortBase::UseRoundLineEnds(bool)` | 2 | Trivial/Inline |
| `CwPortBase::UseDashedLine(int const&)` | 3 | Trivial/Inline |
| `CwPortBase::GetDashSpacing() const` | 2 | Trivial/Inline |
| `CwPortBase::IsUsingRoundLineEnds() const` | 2 | Trivial/Inline |
| `CwPortBase::DoAntiAliasing(bool)` | 5 | Medium |
| `CwPortBase::CurToGlobalRect(cs::RectTemplate<int> const&) const` | 37 | Complex |
| `CwPortBase::GlobalToCurRect(cs::RectTemplate<short> const&) const` | 37 | Complex |
| `CwPortBase::RenderPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&)` | 18 | Medium |
| `CwPortBase::GetForeColor() const` | 32 | Medium |
| `CwPortBase::HighlightPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&)` | 27 | Medium |
| `CwPortBase::GetBackColor() const` | 32 | Medium |
| `CwPortBase::ClipAndHighlightPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, cs::RectTemplate<int>&, bool)` | 44 | Complex |
| `CwPortBase::ClearHighlightPrimitives()` | 33 | Complex |
| `CwPortBase::FramePoly(CwPoly const&)` | 12 | Medium |
| `CwPortBase::ErasePoly(CwPoly const&)` | 12 | Medium |
| `CwPortBase::PaintPoly(CwPoly const&)` | 12 | Medium |
| `CwPortBase::FadePoly(CwPoly const&, double)` | 297 | Complex |
| `CwPortBase::SetPage(Page const*)` | 5 | Medium |
| `CwPortBase::GetDefaultFGColor() const` | 9 | Medium |
| `CwPortBase::ChoosePenColor(CDColor const&, bool)` | 26 | Medium |
| `CwPortBase::EnsureContrast(CDColor const&, CDColor const&)` | 54 | Complex |
| `CwPortBase::SetDefaultBGColor(CDColor const&)` | 3 | Trivial/Inline |
| `CwPortBase::SetDefaultFGColor(CDColor const&)` | 3 | Trivial/Inline |
| `CwPortBase::GetShadowColor() const` | 17 | Medium |
| `CwPortBase::BevelRect(FrameMode, cs::RectTemplate<int> const&)` | 70 | Complex |
| `CwPortBase::MakeFontMeasurer() const` | 36 | Complex |
| `CwPortBase::SetFont(Font const&)` | 7 | Medium |
| `CwPortBase::GetScale() const` | 7 | Medium |
| `CwPortBase::SetScale(DocScale const&)` | 26 | Medium |
| `CwPortBase::CurToGlobalPoint(cs::PointTemplate3D<int> const&) const` | 3 | Trivial/Inline |
| `CwPortBase::GlobalToCurPoint(cs::PointTemplate3D<short> const&) const` | 3 | Trivial/Inline |
| `CwPortBase::SetTextRenderingIntent(CwPortBase::TextRenderingIntent)` | 2 | Trivial/Inline |
| `CwPortBase::GetTextRenderingIntent() const` | 2 | Trivial/Inline |
| `CwPortBase::PageSetter::PageSetter(CwPortBase&, Page const*)` | 7 | Medium |
| `CwPortBase::PageSetter::PageSetter(CwPortBase&, Page const*)` | 7 | Medium |
| `CwPortBase::PageSetter::~PageSetter()` | 6 | Medium |
| `CwPortBase::PageSetter::~PageSetter()` | 6 | Medium |
| `CwPortBase::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&, double)` | 44 | Complex |
| `CwPortBase::GetKind() const` | 2 | Trivial/Inline |
| `CwPortBase::InvalAll()` | 18 | Medium |
| `CwPortBase::CanDoGradients() const` | 2 | Trivial/Inline |
| `CwPortBase::IsNativelyDoubleBuffered() const` | 2 | Trivial/Inline |
| `CwPortBase::GetDepth() const` | 2 | Trivial/Inline |
| `CwPortBase::IsColorPort() const` | 9 | Medium |
| `CwPortBase::FlushBuffer()` | 1 | Trivial/Inline |
| `CwPortBase::FinalizePrimitives()` | 1 | Trivial/Inline |
| `CwPortBase::InvalidateHighlightLayer()` | 1 | Trivial/Inline |
| `CwPortBase::OnDraw()` | 1 | Trivial/Inline |
| `CwPortBase::ClosePicture()` | 1 | Trivial/Inline |
| `CwPortBase::InsertPictureApplicationComment(short, void*)` | 1 | Trivial/Inline |
| `CwPortBase::IsPictureBeingDefined() const` | 2 | Trivial/Inline |
| `CwPortBase::GetWindow() const` | 2 | Trivial/Inline |
| `CwPortBase::SetNativeWindow(void*)` | 1 | Trivial/Inline |
| `CwPortBase::SetStatics()` | 1 | Trivial/Inline |
| `CwPortBase::GetMousePos() const` | 3 | Trivial/Inline |
| `CwPortBase::PopUpMenuSelect(GUIVisitor*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, cs::PointTemplate3D<int>&, short, bool&)` | 2 | Trivial/Inline |
| `CwPortBase::Cleanup()` | 1 | Trivial/Inline |
| `CwPortBase::ClipToAll()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwPortBase::FadePoly(CwPoly const&, double)`

- **符号原名**：`__ZN10CwPortBase8FadePolyERK6CwPolyd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：297 行

```asm
00000000000edf64	sub	sp, sp, #0x190
00000000000edf68	stp	d13, d12, [sp, #0x110]
00000000000edf6c	stp	d11, d10, [sp, #0x120]
00000000000edf70	stp	d9, d8, [sp, #0x130]
00000000000edf74	stp	x26, x25, [sp, #0x140]
00000000000edf78	stp	x24, x23, [sp, #0x150]
00000000000edf7c	stp	x22, x21, [sp, #0x160]
00000000000edf80	stp	x20, x19, [sp, #0x170]
00000000000edf84	stp	x29, x30, [sp, #0x180]
00000000000edf88	add	x29, sp, #0x180
00000000000edf8c	fmov	d8, d0
00000000000edf90	mov	x20, x1
00000000000edf94	mov	x19, x0
00000000000edf98	sub	x0, x29, #0x78
00000000000edf9c	mov	x1, x19
00000000000edfa0	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
00000000000edfa4	sub	x8, x29, #0x88
00000000000edfa8	mov	x0, x19
00000000000edfac	bl	__ZNK10CwPortBase12GetForeColorEv
00000000000edfb0	sub	x8, x29, #0x98
00000000000edfb4	mov	x0, x19
00000000000edfb8	bl	__ZNK10CwPortBase12GetBackColorEv
00000000000edfbc	sub	x8, x29, #0xb8
00000000000edfc0	mov	x0, x20
00000000000edfc4	bl	__ZNK6CwPoly9GetBoundsEv
00000000000edfc8	add	x21, sp, #0xa0
00000000000edfcc	movi.2d	v0, #0000000000000000
00000000000edfd0	stp	q0, q0, [x21]
00000000000edfd4	stp	xzr, xzr, [sp, #0x80]
00000000000edfd8	str	xzr, [sp, #0x90]
00000000000edfdc	ldp	x1, x2, [x20]
00000000000edfe0	sub	x8, x2, x1
00000000000edfe4	asr	x8, x8, #3
00000000000edfe8	mov	x9, #-0x5555555555555556
00000000000edfec	movk	x9, #0xaaab
00000000000edff0	mul	x3, x8, x9
00000000000edff4	add	x0, sp, #0x80
00000000000edff8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000000edffc	ldr	x8, [x20, #0x18]
00000000000ee000	str	x8, [sp, #0x98]
00000000000ee004	ldp	x1, x2, [sp, #0x80]
00000000000ee008	ldr	d0, [x1]
00000000000ee00c	ldur	d1, [x2, #-0x18]
00000000000ee010	fcmp	d0, d1
00000000000ee014	b.ne	0xee038
00000000000ee018	ldr	d0, [x1, #0x8]
00000000000ee01c	ldur	d1, [x2, #-0x10]
00000000000ee020	fcmp	d0, d1
00000000000ee024	b.ne	0xee038
00000000000ee028	ldr	d0, [x1, #0x10]
00000000000ee02c	ldur	d1, [x2, #-0x8]
00000000000ee030	fcmp	d0, d1
00000000000ee034	b.eq	0xee044
00000000000ee038	add	x0, sp, #0x80
00000000000ee03c	bl	__ZN6CwPoly3AddERKN2cs15PointTemplate3DIdEE
00000000000ee040	ldp	x1, x2, [sp, #0x80]
00000000000ee044	stp	xzr, xzr, [sp, #0x60]
00000000000ee048	str	xzr, [sp, #0x70]
00000000000ee04c	sub	x8, x2, x1
00000000000ee050	asr	x8, x8, #3
00000000000ee054	mov	x9, #-0x5555555555555556
00000000000ee058	movk	x9, #0xaaab
00000000000ee05c	mul	x3, x8, x9
00000000000ee060	add	x0, sp, #0x60
00000000000ee064	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000000ee068	ldr	x8, [sp, #0x98]
00000000000ee06c	str	x8, [sp, #0x78]
00000000000ee070	add	x0, sp, #0x60
00000000000ee074	mov	w1, #0x2
00000000000ee078	mov	w2, #0x2
00000000000ee07c	bl	__ZN6CwPoly7DeflateEii
00000000000ee080	add	x8, sp, #0x40
00000000000ee084	add	x0, sp, #0x60
00000000000ee088	bl	__ZNK6CwPoly9GetBoundsEv
00000000000ee08c	ldr	d0, [sp, #0x58]
00000000000ee090	ldr	d1, [sp, #0x48]
00000000000ee094	fsub	d0, d0, d1
00000000000ee098	fneg	d1, d0
00000000000ee09c	fcmp	d0, #0.0
00000000000ee0a0	fcsel	d1, d1, d0, mi
00000000000ee0a4	adrp	x8, 1178 ; 0x588000
00000000000ee0a8	ldr	d0, [x8, #0x3a0]
00000000000ee0ac	fcmp	d1, d0
00000000000ee0b0	b.ls	0xee314
00000000000ee0b4	ldr	d1, [sp, #0x50]
00000000000ee0b8	ldr	d2, [sp, #0x40]
00000000000ee0bc	fsub	d1, d1, d2
00000000000ee0c0	fneg	d2, d1
00000000000ee0c4	fcmp	d1, #0.0
00000000000ee0c8	fcsel	d1, d2, d1, mi
00000000000ee0cc	fcmp	d1, d0
00000000000ee0d0	b.ls	0xee314
00000000000ee0d4	add	x1, sp, #0x28
00000000000ee0d8	add	x2, sp, #0x20
00000000000ee0dc	add	x3, sp, #0x38
00000000000ee0e0	add	x4, sp, #0x30
00000000000ee0e4	mov	x0, x20
00000000000ee0e8	fmov	d0, d8
00000000000ee0ec	bl	__ZNK6CwPoly13FindFadePointEdPdS0_S0_S0_
00000000000ee0f0	cbz	w0, 0xee314
00000000000ee0f4	add	x0, sp, #0x18
00000000000ee0f8	mov	x1, x19
00000000000ee0fc	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
00000000000ee100	ldr	x8, [x19]
00000000000ee104	ldr	x8, [x8, #0x280]
00000000000ee108	add	x1, sp, #0x60
00000000000ee10c	mov	x0, x19
00000000000ee110	blr	x8
00000000000ee114	ldp	x9, x8, [sp, #0x80]
00000000000ee118	sub	x8, x8, x9
00000000000ee11c	lsr	x8, x8, #3
00000000000ee120	mov	w9, #0xaaab
00000000000ee124	movk	w9, #0xaaaa, lsl #16
00000000000ee128	mul	w8, w8, w9
00000000000ee12c	cmp	w8, #0x2
00000000000ee130	b.lt	0xee148
00000000000ee134	ldr	x8, [x19]
00000000000ee138	ldr	x8, [x8, #0x288]
00000000000ee13c	add	x1, sp, #0x80
00000000000ee140	mov	x0, x19
00000000000ee144	blr	x8
00000000000ee148	fcvtzs	w8, d8
00000000000ee14c	fmov	d0, #31.00000000
00000000000ee150	fcmp	d8, d0
00000000000ee154	mov	w9, #0x20
00000000000ee158	csel	w8, w9, w8, gt
00000000000ee15c	cmp	w8, #0x2
00000000000ee160	b.lt	0xee30c
00000000000ee164	scvtf	d0, w8
00000000000ee168	fmov	d9, #1.00000000
00000000000ee16c	fdiv	d10, d9, d0
00000000000ee170	ldr	d1, [sp, #0x38]
00000000000ee174	fmul	d1, d1, d8
00000000000ee178	fdiv	d11, d1, d0
00000000000ee17c	ldr	d1, [sp, #0x30]
00000000000ee180	fmul	d1, d1, d8
00000000000ee184	add	w20, w8, #0x1
00000000000ee188	mov	w22, #0x1
00000000000ee18c	fmov	d8, #-1.00000000
00000000000ee190	mov	x23, #-0x5555555555555556
00000000000ee194	movk	x23, #0xaaab
00000000000ee198	mov	w24, #0xaaab
00000000000ee19c	movk	w24, #0xaaaa, lsl #16
00000000000ee1a0	mov	w25, #0x1
00000000000ee1a4	fdiv	d12, d1, d0
00000000000ee1a8	add	x0, sp, #0x8
00000000000ee1ac	bl	__ZN7CDColorC1Ev
00000000000ee1b0	fsub	d9, d9, d10
00000000000ee1b4	ldurh	w8, [x29, #-0x98]
00000000000ee1b8	ucvtf	d0, w8
00000000000ee1bc	ldurh	w9, [x29, #-0x88]
00000000000ee1c0	sub	x8, x9, x8
00000000000ee1c4	scvtf	d1, x8
00000000000ee1c8	fmul	d2, d9, d9
00000000000ee1cc	fmadd	d0, d2, d1, d0
00000000000ee1d0	fcvtzs	w8, d0
00000000000ee1d4	strh	w8, [sp, #0x8]
00000000000ee1d8	ldurh	w8, [x29, #-0x96]
00000000000ee1dc	ucvtf	d0, w8
00000000000ee1e0	ldurh	w9, [x29, #-0x86]
00000000000ee1e4	sub	x8, x9, x8
00000000000ee1e8	scvtf	d1, x8
00000000000ee1ec	fmadd	d0, d2, d1, d0
00000000000ee1f0	fcvtzs	w8, d0
00000000000ee1f4	ldurh	w9, [x29, #-0x94]
00000000000ee1f8	ucvtf	d0, w9
00000000000ee1fc	strh	w8, [sp, #0xa]
00000000000ee200	ldurh	w8, [x29, #-0x84]
00000000000ee204	sub	x8, x8, x9
00000000000ee208	scvtf	d1, x8
00000000000ee20c	fmadd	d0, d2, d1, d0
00000000000ee210	fcvtzs	w8, d0
00000000000ee214	strh	w8, [sp, #0xc]
00000000000ee218	str	w22, [sp, #0x10]
00000000000ee21c	ldr	x8, [x19]
00000000000ee220	ldr	x8, [x8, #0x30]
00000000000ee224	add	x1, sp, #0x8
00000000000ee228	mov	x0, x19
00000000000ee22c	blr	x8
00000000000ee230	ldur	q0, [x29, #-0xb8]
00000000000ee234	ldur	q1, [x29, #-0xa8]
00000000000ee238	stp	q0, q1, [x21]
00000000000ee23c	scvtf	d0, w25
00000000000ee240	fmul	d1, d11, d0
00000000000ee244	fmul	d0, d12, d0
00000000000ee248	ldp	d3, d2, [sp, #0xa0]
00000000000ee24c	fadd	d2, d1, d2
00000000000ee250	fadd	d3, d0, d3
00000000000ee254	ldp	d5, d4, [sp, #0xb0]
00000000000ee258	fsub	d1, d4, d1
00000000000ee25c	fsub	d0, d5, d0
00000000000ee260	fadd	d4, d9, d8
00000000000ee264	ldp	d6, d5, [sp, #0x20]
00000000000ee268	fmul	d5, d4, d5
00000000000ee26c	fmul	d4, d4, d6
00000000000ee270	fadd	d2, d2, d5
00000000000ee274	fadd	d3, d3, d4
00000000000ee278	stp	d3, d2, [sp, #0xa0]
00000000000ee27c	fadd	d1, d1, d5
00000000000ee280	fadd	d0, d0, d4
00000000000ee284	stp	d0, d1, [sp, #0xb0]
00000000000ee288	stp	xzr, xzr, [sp, #0x40]
00000000000ee28c	str	xzr, [sp, #0x50]
00000000000ee290	ldp	x1, x2, [sp, #0x80]
00000000000ee294	sub	x8, x2, x1
00000000000ee298	asr	x8, x8, #3
00000000000ee29c	mul	x3, x8, x23
00000000000ee2a0	add	x0, sp, #0x40
00000000000ee2a4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
00000000000ee2a8	ldr	x8, [sp, #0x98]
00000000000ee2ac	str	x8, [sp, #0x58]
00000000000ee2b0	add	x0, sp, #0x40
00000000000ee2b4	sub	x1, x29, #0xb8
00000000000ee2b8	add	x2, sp, #0xa0
00000000000ee2bc	bl	__ZN6CwPoly3MapERKN2cs12RectTemplateIdEES4_
00000000000ee2c0	ldp	x0, x8, [sp, #0x40]
00000000000ee2c4	sub	x8, x8, x0
00000000000ee2c8	lsr	x8, x8, #3
00000000000ee2cc	mul	w8, w8, w24
00000000000ee2d0	cmp	w8, #0x2
00000000000ee2d4	b.lt	0xee2f0
00000000000ee2d8	ldr	x8, [x19]
00000000000ee2dc	ldr	x8, [x8, #0x288]
00000000000ee2e0	add	x1, sp, #0x40
00000000000ee2e4	mov	x0, x19
00000000000ee2e8	blr	x8
00000000000ee2ec	ldr	x0, [sp, #0x40]
00000000000ee2f0	cbz	x0, 0xee2fc
00000000000ee2f4	str	x0, [sp, #0x48]
00000000000ee2f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ee2fc	sub	w20, w20, #0x1
00000000000ee300	add	w25, w25, #0x1
00000000000ee304	cmp	w20, #0x2
00000000000ee308	b.hi	0xee1a8
00000000000ee30c	add	x0, sp, #0x18
00000000000ee310	bl	__ZN17ClipRegionRestoreD1Ev
00000000000ee314	ldr	x8, [x19]
00000000000ee318	ldr	x8, [x8, #0x30]
00000000000ee31c	sub	x1, x29, #0x88
00000000000ee320	mov	x0, x19
00000000000ee324	blr	x8
00000000000ee328	ldr	x0, [sp, #0x60]
00000000000ee32c	cbz	x0, 0xee338
00000000000ee330	str	x0, [sp, #0x68]
00000000000ee334	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ee338	ldr	x0, [sp, #0x80]
00000000000ee33c	cbz	x0, 0xee348
00000000000ee340	str	x0, [sp, #0x88]
00000000000ee344	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ee348	sub	x0, x29, #0x78
; ... (truncated 47 instructions)
```

### `CwPortBase::BevelRect(FrameMode, cs::RectTemplate<int> const&)`

- **符号原名**：`__ZN10CwPortBase9BevelRectE9FrameModeRKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000000ee5dc	sub	sp, sp, #0x40
00000000000ee5e0	stp	x22, x21, [sp, #0x10]
00000000000ee5e4	stp	x20, x19, [sp, #0x20]
00000000000ee5e8	stp	x29, x30, [sp, #0x30]
00000000000ee5ec	add	x29, sp, #0x30
00000000000ee5f0	mov	x20, x2
00000000000ee5f4	mov	x21, x1
00000000000ee5f8	mov	x19, x0
00000000000ee5fc	cmp	w1, #0x1
00000000000ee600	b.eq	0xee614
00000000000ee604	cbnz	w21, 0xee638
00000000000ee608	adrp	x1, 1500 ; 0x6ca000
00000000000ee60c	add	x1, x1, #0xb28
00000000000ee610	b	0xee61c
00000000000ee614	adrp	x1, 1500 ; 0x6ca000
00000000000ee618	add	x1, x1, #0xb2e
00000000000ee61c	mov	x0, sp
00000000000ee620	bl	__ZN7CDColorC1ERK8RGBColor
00000000000ee624	ldr	x8, [x19]
00000000000ee628	ldr	x8, [x8, #0x30]
00000000000ee62c	mov	x1, sp
00000000000ee630	mov	x0, x19
00000000000ee634	blr	x8
00000000000ee638	ldp	w1, w8, [x20, #0x4]
00000000000ee63c	sub	w2, w8, #0x1
00000000000ee640	ldr	x8, [x19]
00000000000ee644	ldr	x8, [x8, #0x10]
00000000000ee648	mov	x0, x19
00000000000ee64c	blr	x8
00000000000ee650	ldp	w2, w1, [x20]
00000000000ee654	ldr	x8, [x19]
00000000000ee658	ldr	x8, [x8, #0x20]
00000000000ee65c	mov	x0, x19
00000000000ee660	blr	x8
00000000000ee664	ldr	w1, [x20, #0xc]
00000000000ee668	ldr	w2, [x20]
00000000000ee66c	ldr	x8, [x19]
00000000000ee670	ldr	x8, [x8, #0x20]
00000000000ee674	mov	x0, x19
00000000000ee678	blr	x8
00000000000ee67c	cmp	w21, #0x1
00000000000ee680	b.eq	0xee694
00000000000ee684	cbnz	w21, 0xee6b8
00000000000ee688	adrp	x1, 1500 ; 0x6ca000
00000000000ee68c	add	x1, x1, #0xb2e
00000000000ee690	b	0xee69c
00000000000ee694	adrp	x1, 1500 ; 0x6ca000
00000000000ee698	add	x1, x1, #0xb28
00000000000ee69c	mov	x0, sp
00000000000ee6a0	bl	__ZN7CDColorC1ERK8RGBColor
00000000000ee6a4	ldr	x8, [x19]
00000000000ee6a8	ldr	x8, [x8, #0x30]
00000000000ee6ac	mov	x1, sp
00000000000ee6b0	mov	x0, x19
00000000000ee6b4	blr	x8
00000000000ee6b8	ldp	w2, w1, [x20, #0x8]
00000000000ee6bc	ldr	x8, [x19]
00000000000ee6c0	ldr	x8, [x8, #0x20]
00000000000ee6c4	mov	x0, x19
00000000000ee6c8	blr	x8
00000000000ee6cc	ldp	w1, w2, [x20, #0x4]
00000000000ee6d0	ldr	x8, [x19]
00000000000ee6d4	ldr	x8, [x8, #0x20]
00000000000ee6d8	mov	x0, x19
00000000000ee6dc	blr	x8
00000000000ee6e0	ldp	x29, x30, [sp, #0x30]
00000000000ee6e4	ldp	x20, x19, [sp, #0x20]
00000000000ee6e8	ldp	x22, x21, [sp, #0x10]
00000000000ee6ec	add	sp, sp, #0x40
00000000000ee6f0	ret
```

### `CwPortBase::EnsureContrast(CDColor const&, CDColor const&)`

- **符号原名**：`__ZN10CwPortBase14EnsureContrastERK7CDColorS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000000ee4a8	sub	sp, sp, #0x50
00000000000ee4ac	stp	x22, x21, [sp, #0x20]
00000000000ee4b0	stp	x20, x19, [sp, #0x30]
00000000000ee4b4	stp	x29, x30, [sp, #0x40]
00000000000ee4b8	add	x29, sp, #0x40
00000000000ee4bc	mov	x21, x2
00000000000ee4c0	mov	x20, x1
00000000000ee4c4	mov	x19, x8
00000000000ee4c8	add	x0, sp, #0x10
00000000000ee4cc	bl	__ZN7CDColorC1ERKS_
00000000000ee4d0	mov	x0, sp
00000000000ee4d4	mov	x1, x21
00000000000ee4d8	bl	__ZN7CDColorC1ERKS_
00000000000ee4dc	ldrh	w8, [sp, #0x10]
00000000000ee4e0	fmov	s0, w8
00000000000ee4e4	ldrh	w8, [sp, #0x12]
00000000000ee4e8	mov.s	v0[1], w8
00000000000ee4ec	ushr.2s	v0, v0, #0x8
00000000000ee4f0	ldrh	w8, [sp]
00000000000ee4f4	fmov	s1, w8
00000000000ee4f8	ldrh	w8, [sp, #0x2]
00000000000ee4fc	mov.s	v1[1], w8
00000000000ee500	ushr.2s	v1, v1, #0x8
00000000000ee504	uabd.2s	v2, v0, v1
00000000000ee508	dup.2s	v2, v2[1]
00000000000ee50c	uaba.2s	v2, v0, v1
00000000000ee510	fmov	w8, s2
00000000000ee514	ldrb	w9, [sp, #0x15]
00000000000ee518	ldrb	w10, [sp, #0x5]
00000000000ee51c	subs	w9, w9, w10
00000000000ee520	cneg	w9, w9, mi
00000000000ee524	add	w8, w8, w9
00000000000ee528	cmp	w8, #0x64
00000000000ee52c	b.lo	0xee540
00000000000ee530	mov	x0, x19
00000000000ee534	mov	x1, x20
00000000000ee538	bl	__ZN7CDColorC1ERKS_
00000000000ee53c	b	0xee56c
00000000000ee540	mov	x0, sp
00000000000ee544	bl	__Z14Color_RGBToHSLRK8RGBColor
00000000000ee548	ubfx	x8, x0, #32, #16
00000000000ee54c	adrp	x9, 1181 ; 0x58b000
00000000000ee550	add	x9, x9, #0x4ae
00000000000ee554	adrp	x10, 1181 ; 0x58b000
00000000000ee558	add	x10, x10, #0x4a8
00000000000ee55c	cmp	w8, #0x8, lsl #12
00000000000ee560	csel	x1, x10, x9, hi
00000000000ee564	mov	x0, x19
00000000000ee568	bl	__ZN7CDColorC1ERK8RGBColor
00000000000ee56c	ldp	x29, x30, [sp, #0x40]
00000000000ee570	ldp	x20, x19, [sp, #0x30]
00000000000ee574	ldp	x22, x21, [sp, #0x20]
00000000000ee578	add	sp, sp, #0x50
00000000000ee57c	ret
```

### `CwPortBase::ClipAndHighlightPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&, cs::RectTemplate<int>&, bool)`

- **符号原名**：`__ZN10CwPortBase26ClipAndHighlightPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEERN2cs12RectTemplateIiEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000000edda0	sub	sp, sp, #0x40
00000000000edda4	stp	x22, x21, [sp, #0x10]
00000000000edda8	stp	x20, x19, [sp, #0x20]
00000000000eddac	stp	x29, x30, [sp, #0x30]
00000000000eddb0	add	x29, sp, #0x30
00000000000eddb4	ldp	x8, x9, [x1]
00000000000eddb8	cmp	x8, x9
00000000000eddbc	b.eq	0xede28
00000000000eddc0	mov	x21, x2
00000000000eddc4	mov	x19, x1
00000000000eddc8	mov	x20, x0
00000000000eddcc	add	x0, sp, #0x8
00000000000eddd0	mov	x1, x20
00000000000eddd4	bl	__ZN17ClipRegionRestoreC1EP10CwPortBase
00000000000eddd8	ldr	w8, [x21, #0xc]
00000000000edddc	ldr	w9, [x21, #0x4]
00000000000edde0	cmp	w8, w9
00000000000edde4	b.eq	0xede0c
00000000000edde8	ldr	w8, [x21, #0x8]
00000000000eddec	ldr	w9, [x21]
00000000000eddf0	cmp	w8, w9
00000000000eddf4	b.eq	0xede0c
00000000000eddf8	ldr	x8, [x20]
00000000000eddfc	ldr	x8, [x8, #0x58]
00000000000ede00	mov	x0, x20
00000000000ede04	mov	x1, x21
00000000000ede08	blr	x8
00000000000ede0c	ldr	x8, [x20]
00000000000ede10	ldr	x8, [x8, #0x1c8]
00000000000ede14	mov	x0, x20
00000000000ede18	mov	x1, x19
00000000000ede1c	blr	x8
00000000000ede20	add	x0, sp, #0x8
00000000000ede24	bl	__ZN17ClipRegionRestoreD1Ev
00000000000ede28	ldp	x29, x30, [sp, #0x30]
00000000000ede2c	ldp	x20, x19, [sp, #0x20]
00000000000ede30	ldp	x22, x21, [sp, #0x10]
00000000000ede34	add	sp, sp, #0x40
00000000000ede38	ret
00000000000ede3c	mov	x19, x0
00000000000ede40	add	x0, sp, #0x8
00000000000ede44	bl	__ZN17ClipRegionRestoreD1Ev
00000000000ede48	mov	x0, x19
00000000000ede4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPortBase::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&, double)`

- **符号原名**：`__ZN10CwPortBase9DrawImageERK10CwPictBaseRKN2cs12RectTemplateIdEERKNS3_15PointTemplate3DIdEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000000ee8b4	sub	sp, sp, #0x30
00000000000ee8b8	stp	x20, x19, [sp, #0x10]
00000000000ee8bc	stp	x29, x30, [sp, #0x20]
00000000000ee8c0	add	x29, sp, #0x20
00000000000ee8c4	mov	x20, x2
00000000000ee8c8	mov	x19, x0
00000000000ee8cc	ldr	x8, [x0, #0x68]
00000000000ee8d0	cbz	x8, 0xee8dc
00000000000ee8d4	ldr	x0, [x8, #0x2b0]
00000000000ee8d8	cbnz	x0, 0xee8e0
00000000000ee8dc	ldr	x0, [x19, #0x70]
00000000000ee8e0	mov	x8, sp
00000000000ee8e4	mov	x1, x20
00000000000ee8e8	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
00000000000ee8ec	ldr	x8, [x19]
00000000000ee8f0	ldr	x8, [x8, #0x200]
00000000000ee8f4	mov	x1, sp
00000000000ee8f8	mov	x0, x19
00000000000ee8fc	blr	x8
00000000000ee900	ldp	d1, d0, [x20]
00000000000ee904	ldr	x8, [x19]
00000000000ee908	ldr	x8, [x8, #0x258]
00000000000ee90c	mov	x0, x19
00000000000ee910	blr	x8
00000000000ee914	ldp	d1, d0, [x20, #0x10]
00000000000ee918	ldr	x8, [x19]
00000000000ee91c	ldr	x8, [x8, #0x268]
00000000000ee920	mov	x0, x19
00000000000ee924	blr	x8
00000000000ee928	ldr	d0, [x20, #0x18]
00000000000ee92c	ldr	d1, [x20]
00000000000ee930	ldr	x8, [x19]
00000000000ee934	ldr	x8, [x8, #0x258]
00000000000ee938	mov	x0, x19
00000000000ee93c	blr	x8
00000000000ee940	ldp	d0, d1, [x20, #0x8]
00000000000ee944	ldr	x8, [x19]
00000000000ee948	ldr	x8, [x8, #0x268]
00000000000ee94c	mov	x0, x19
00000000000ee950	blr	x8
00000000000ee954	ldp	x29, x30, [sp, #0x20]
00000000000ee958	ldp	x20, x19, [sp, #0x10]
00000000000ee95c	add	sp, sp, #0x30
00000000000ee960	ret
```

### `CwPortBase::CwPortBase()`

- **符号原名**：`__ZN10CwPortBaseC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000000ed6c8	stp	x22, x21, [sp, #-0x30]!
00000000000ed6cc	stp	x20, x19, [sp, #0x10]
00000000000ed6d0	stp	x29, x30, [sp, #0x20]
00000000000ed6d4	add	x29, sp, #0x20
00000000000ed6d8	mov	x19, x0
00000000000ed6dc	adrp	x8, 1430 ; 0x683000
00000000000ed6e0	add	x8, x8, #0x310
00000000000ed6e4	str	x8, [x0]
00000000000ed6e8	mov	x21, x0
00000000000ed6ec	str	xzr, [x21, #0x8]!
00000000000ed6f0	stp	xzr, xzr, [x0, #0x10]
00000000000ed6f4	adrp	x0, 1323 ; 0x618000
00000000000ed6f8	add	x0, x0, #0x7ce ; literal pool for: "displayAntialiased"
00000000000ed6fc	bl	__Z11GetPrefBoolPKc
00000000000ed700	strb	w0, [x19, #0x20]
00000000000ed704	add	x0, x19, #0x24
00000000000ed708	bl	__ZN7CDColorC1Ev
00000000000ed70c	add	x0, x19, #0x34
00000000000ed710	mov	w1, #0x0
00000000000ed714	bl	__ZN7CDColorC1E11ColorMethod
00000000000ed718	add	x0, x19, #0x44
00000000000ed71c	bl	__ZN7CDColorC1Ev
00000000000ed720	add	x0, x19, #0x54
00000000000ed724	mov	w1, #0x2
00000000000ed728	bl	__ZN7CDColorC1E11ColorMethod
00000000000ed72c	stp	xzr, xzr, [x19, #0x68]
00000000000ed730	stur	xzr, [x19, #0x75]
00000000000ed734	adrp	x8, 1182 ; 0x58b000
00000000000ed738	ldr	d0, [x8, #0x498]
00000000000ed73c	str	d0, [x19, #0x80]
00000000000ed740	mov	x0, x19
00000000000ed744	ldp	x29, x30, [sp, #0x20]
00000000000ed748	ldp	x20, x19, [sp, #0x10]
00000000000ed74c	ldp	x22, x21, [sp], #0x30
00000000000ed750	ret
00000000000ed754	mov	x20, x0
00000000000ed758	ldrsb	w8, [x19, #0x1f]
00000000000ed75c	tbz	w8, #0x1f, 0xed768
00000000000ed760	ldr	x0, [x21]
00000000000ed764	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ed768	mov	x0, x20
00000000000ed76c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPortBase::CurToGlobalRect(cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK10CwPortBase15CurToGlobalRectERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000000eda44	sub	sp, sp, #0x50
00000000000eda48	stp	x22, x21, [sp, #0x20]
00000000000eda4c	stp	x20, x19, [sp, #0x30]
00000000000eda50	stp	x29, x30, [sp, #0x40]
00000000000eda54	add	x29, sp, #0x40
00000000000eda58	mov	x19, x1
00000000000eda5c	mov	x20, x0
00000000000eda60	mov	x21, x8
00000000000eda64	ldr	d0, [x1]
00000000000eda68	rev64.2s	v0, v0
00000000000eda6c	str	d0, [sp, #0x8]
00000000000eda70	str	wzr, [sp, #0x10]
00000000000eda74	ldr	x8, [x0]
00000000000eda78	ldr	x9, [x8, #0x3c0]
00000000000eda7c	add	x8, sp, #0x18
00000000000eda80	add	x1, sp, #0x8
00000000000eda84	blr	x9
00000000000eda88	ldr	d0, [x19, #0x8]
00000000000eda8c	rev64.2s	v0, v0
00000000000eda90	str	d0, [sp, #0x8]
00000000000eda94	str	wzr, [sp, #0x10]
00000000000eda98	ldr	x8, [x20]
00000000000eda9c	ldr	x9, [x8, #0x3c0]
00000000000edaa0	mov	x8, sp
00000000000edaa4	add	x1, sp, #0x8
00000000000edaa8	mov	x0, x20
00000000000edaac	blr	x9
00000000000edab0	ldr	w8, [sp, #0x18]
00000000000edab4	ror	w8, w8, #0x10
00000000000edab8	ldr	w9, [sp]
00000000000edabc	ror	w9, w9, #0x10
00000000000edac0	stp	w8, w9, [x21]
00000000000edac4	ldp	x29, x30, [sp, #0x40]
00000000000edac8	ldp	x20, x19, [sp, #0x30]
00000000000edacc	ldp	x22, x21, [sp, #0x20]
00000000000edad0	add	sp, sp, #0x50
00000000000edad4	ret
```

### `CwPortBase::GlobalToCurRect(cs::RectTemplate<short> const&) const`

- **符号原名**：`__ZNK10CwPortBase15GlobalToCurRectERKN2cs12RectTemplateIsEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000000edad8	sub	sp, sp, #0x60
00000000000edadc	stp	x22, x21, [sp, #0x30]
00000000000edae0	stp	x20, x19, [sp, #0x40]
00000000000edae4	stp	x29, x30, [sp, #0x50]
00000000000edae8	add	x29, sp, #0x50
00000000000edaec	mov	x19, x1
00000000000edaf0	mov	x20, x0
00000000000edaf4	mov	x21, x8
00000000000edaf8	ldr	w8, [x1]
00000000000edafc	ror	w8, w8, #0x10
00000000000edb00	str	w8, [sp, #0x10]
00000000000edb04	strh	wzr, [sp, #0x14]
00000000000edb08	ldr	x8, [x0]
00000000000edb0c	ldr	x9, [x8, #0x3c8]
00000000000edb10	add	x8, sp, #0x20
00000000000edb14	add	x1, sp, #0x10
00000000000edb18	blr	x9
00000000000edb1c	ldr	w8, [x19, #0x4]
00000000000edb20	ror	w8, w8, #0x10
00000000000edb24	str	w8, [sp, #0x8]
00000000000edb28	strh	wzr, [sp, #0xc]
00000000000edb2c	ldr	x8, [x20]
00000000000edb30	ldr	x9, [x8, #0x3c8]
00000000000edb34	add	x8, sp, #0x10
00000000000edb38	add	x1, sp, #0x8
00000000000edb3c	mov	x0, x20
00000000000edb40	blr	x9
00000000000edb44	ldr	d0, [sp, #0x20]
00000000000edb48	ldr	d1, [sp, #0x10]
00000000000edb4c	mov.d	v0[1], v1[0]
00000000000edb50	rev64.4s	v0, v0
00000000000edb54	str	q0, [x21]
00000000000edb58	ldp	x29, x30, [sp, #0x50]
00000000000edb5c	ldp	x20, x19, [sp, #0x40]
00000000000edb60	ldp	x22, x21, [sp, #0x30]
00000000000edb64	add	sp, sp, #0x60
00000000000edb68	ret
```

### `CwPortBase::MakeFontMeasurer() const`

- **符号原名**：`__ZNK10CwPortBase16MakeFontMeasurerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000000ee6f4	sub	sp, sp, #0x60
00000000000ee6f8	stp	d9, d8, [sp, #0x20]
00000000000ee6fc	stp	x22, x21, [sp, #0x30]
00000000000ee700	stp	x20, x19, [sp, #0x40]
00000000000ee704	stp	x29, x30, [sp, #0x50]
00000000000ee708	add	x29, sp, #0x50
00000000000ee70c	mov	x19, x0
00000000000ee710	mov	x20, x8
00000000000ee714	ldr	x8, [x0]
00000000000ee718	ldr	x8, [x8, #0x2d8]
00000000000ee71c	blr	x8
00000000000ee720	mov	x21, x0
00000000000ee724	ldr	x8, [x19]
00000000000ee728	ldr	x8, [x8, #0x300]
00000000000ee72c	mov	x0, x19
00000000000ee730	blr	x8
00000000000ee734	fmov	d8, d0
00000000000ee738	ldr	x8, [x19]
00000000000ee73c	ldr	x8, [x8, #0x2e0]
00000000000ee740	mov	x0, x19
00000000000ee744	blr	x8
00000000000ee748	mov	x2, x0
00000000000ee74c	add	x0, sp, #0x8
00000000000ee750	mov	x1, x21
00000000000ee754	fmov	d0, d8
00000000000ee758	bl	__ZN4FontC1Esdh
00000000000ee75c	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
00000000000ee760	add	x1, sp, #0x8
00000000000ee764	mov	x8, x20
00000000000ee768	bl	__ZN11FontService11GetMeasurerERK4Font
00000000000ee76c	ldp	x29, x30, [sp, #0x50]
00000000000ee770	ldp	x20, x19, [sp, #0x40]
00000000000ee774	ldp	x22, x21, [sp, #0x30]
00000000000ee778	ldp	d9, d8, [sp, #0x20]
00000000000ee77c	add	sp, sp, #0x60
00000000000ee780	ret
```

### `CwPortBase::ClearHighlightPrimitives()`

- **符号原名**：`__ZN10CwPortBase24ClearHighlightPrimitivesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000000ede50	sub	sp, sp, #0x50
00000000000ede54	stp	x20, x19, [sp, #0x30]
00000000000ede58	stp	x29, x30, [sp, #0x40]
00000000000ede5c	add	x29, sp, #0x40
00000000000ede60	mov	x19, x0
00000000000ede64	stp	xzr, xzr, [sp, #0x18]
00000000000ede68	str	xzr, [sp, #0x28]
00000000000ede6c	stp	xzr, xzr, [sp, #0x8]
00000000000ede70	ldr	x8, [x0]
00000000000ede74	ldr	x8, [x8, #0x1d0]
00000000000ede78	add	x20, sp, #0x18
00000000000ede7c	add	x1, sp, #0x18
00000000000ede80	add	x2, sp, #0x8
00000000000ede84	mov	w3, #0x1
00000000000ede88	blr	x8
00000000000ede8c	ldr	x8, [x19]
00000000000ede90	ldr	x8, [x8, #0x1d8]
00000000000ede94	mov	x0, x19
00000000000ede98	blr	x8
00000000000ede9c	add	x8, sp, #0x18
00000000000edea0	str	x8, [sp, #0x8]
00000000000edea4	add	x0, sp, #0x8
00000000000edea8	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000edeac	ldp	x29, x30, [sp, #0x40]
00000000000edeb0	ldp	x20, x19, [sp, #0x30]
00000000000edeb4	add	sp, sp, #0x50
00000000000edeb8	ret
00000000000edebc	mov	x19, x0
00000000000edec0	str	x20, [sp, #0x8]
00000000000edec4	add	x0, sp, #0x8
00000000000edec8	bl	__ZNSt3__16vectorI16GraphicPrimitiveNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000edecc	mov	x0, x19
00000000000eded0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPortBase::GetForeColor() const`

- **符号原名**：`__ZNK10CwPortBase12GetForeColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000000edbb4	sub	sp, sp, #0x30
00000000000edbb8	stp	x20, x19, [sp, #0x10]
00000000000edbbc	stp	x29, x30, [sp, #0x20]
00000000000edbc0	add	x29, sp, #0x20
00000000000edbc4	mov	x20, x0
00000000000edbc8	mov	x19, x8
00000000000edbcc	mov	x0, x8
00000000000edbd0	bl	__ZN7CDColorC1Ev
00000000000edbd4	ldr	w8, [x20, #0x4c]
00000000000edbd8	cmp	w8, #0x3
00000000000edbdc	b.eq	0xedbf8
00000000000edbe0	cmp	w8, #0x2
00000000000edbe4	b.eq	0xedc08
00000000000edbe8	cmp	w8, #0x1
00000000000edbec	b.ne	0xedc1c
00000000000edbf0	ldur	q0, [x20, #0x44]
00000000000edbf4	b	0xedc18
00000000000edbf8	mov	x8, sp
00000000000edbfc	mov	x0, x20
00000000000edc00	bl	__ZNK10CwPortBase17GetDefaultFGColorEv
00000000000edc04	b	0xedc14
00000000000edc08	mov	x8, sp
00000000000edc0c	mov	x0, x20
00000000000edc10	bl	__ZNK10CwPortBase17GetDefaultBGColorEv
00000000000edc14	ldr	q0, [sp]
00000000000edc18	str	q0, [x19]
00000000000edc1c	ldr	w8, [x20, #0x4c]
00000000000edc20	str	w8, [x19, #0x8]
00000000000edc24	ldp	x29, x30, [sp, #0x20]
00000000000edc28	ldp	x20, x19, [sp, #0x10]
00000000000edc2c	add	sp, sp, #0x30
00000000000edc30	ret
```

### `CwPortBase::GetBackColor() const`

- **符号原名**：`__ZNK10CwPortBase12GetBackColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000000edd20	sub	sp, sp, #0x30
00000000000edd24	stp	x20, x19, [sp, #0x10]
00000000000edd28	stp	x29, x30, [sp, #0x20]
00000000000edd2c	add	x29, sp, #0x20
00000000000edd30	mov	x20, x0
00000000000edd34	mov	x19, x8
00000000000edd38	mov	x0, x8
00000000000edd3c	bl	__ZN7CDColorC1Ev
00000000000edd40	ldr	w8, [x20, #0x5c]
00000000000edd44	cmp	w8, #0x3
00000000000edd48	b.eq	0xedd64
00000000000edd4c	cmp	w8, #0x2
00000000000edd50	b.eq	0xedd74
00000000000edd54	cmp	w8, #0x1
00000000000edd58	b.ne	0xedd88
00000000000edd5c	ldur	q0, [x20, #0x54]
00000000000edd60	b	0xedd84
00000000000edd64	mov	x8, sp
00000000000edd68	mov	x0, x20
00000000000edd6c	bl	__ZNK10CwPortBase17GetDefaultFGColorEv
00000000000edd70	b	0xedd80
00000000000edd74	mov	x8, sp
00000000000edd78	mov	x0, x20
00000000000edd7c	bl	__ZNK10CwPortBase17GetDefaultBGColorEv
00000000000edd80	ldr	q0, [sp]
00000000000edd84	str	q0, [x19]
00000000000edd88	ldr	w8, [x20, #0x5c]
00000000000edd8c	str	w8, [x19, #0x8]
00000000000edd90	ldp	x29, x30, [sp, #0x20]
00000000000edd94	ldp	x20, x19, [sp, #0x10]
00000000000edd98	add	sp, sp, #0x30
00000000000edd9c	ret
```

### `CwPortBase::GetRect() const`

- **符号原名**：`__ZNK10CwPortBase7GetRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000ed7c8	stp	x22, x21, [sp, #-0x30]!
00000000000ed7cc	stp	x20, x19, [sp, #0x10]
00000000000ed7d0	stp	x29, x30, [sp, #0x20]
00000000000ed7d4	add	x29, sp, #0x20
00000000000ed7d8	stp	xzr, xzr, [x8]
00000000000ed7dc	ldr	x20, [x0, #0x68]
00000000000ed7e0	cbz	x20, 0xed834
00000000000ed7e4	mov	x19, x8
00000000000ed7e8	ldr	x8, [x20, #0x10]
00000000000ed7ec	cbz	x8, 0xed800
00000000000ed7f0	ldr	x0, [x20, #0x8]
00000000000ed7f4	cbz	x0, 0xed800
00000000000ed7f8	bl	__ZNK12DocumentBase11GetMainPageEv
00000000000ed7fc	mov	x20, x0
00000000000ed800	ldr	x0, [x20, #0x2b0]
00000000000ed804	ldr	d0, [x20, #0x2a0]
00000000000ed808	ldr	d1, [x20, #0x290]
00000000000ed80c	fsub	d0, d0, d1
00000000000ed810	bl	__ZNK8DocScale17InternToCurYCoordEd
00000000000ed814	mov	x21, x0
00000000000ed818	ldr	x0, [x20, #0x2b0]
00000000000ed81c	ldr	d0, [x20, #0x2a8]
00000000000ed820	ldr	d1, [x20, #0x298]
00000000000ed824	fsub	d0, d0, d1
00000000000ed828	bl	__ZNK8DocScale17InternToCurXCoordEd
00000000000ed82c	str	xzr, [x19]
00000000000ed830	stp	w21, w0, [x19, #0x8]
00000000000ed834	ldp	x29, x30, [sp, #0x20]
00000000000ed838	ldp	x20, x19, [sp, #0x10]
00000000000ed83c	ldp	x22, x21, [sp], #0x30
00000000000ed840	ret
```

### `CwPortBase::CalcBackgroundComplementColor() const`

- **符号原名**：`__ZNK10CwPortBase29CalcBackgroundComplementColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000000ed994	sub	sp, sp, #0x40
00000000000ed998	stp	x20, x19, [sp, #0x20]
00000000000ed99c	stp	x29, x30, [sp, #0x30]
00000000000ed9a0	add	x29, sp, #0x30
00000000000ed9a4	mov	x19, x8
00000000000ed9a8	add	x8, sp, #0x8
00000000000ed9ac	bl	__ZNK10CwPortBase17GetDefaultBGColorEv
00000000000ed9b0	ldr	w8, [sp, #0x8]
00000000000ed9b4	str	w8, [sp, #0x18]
00000000000ed9b8	ldrh	w8, [sp, #0xc]
00000000000ed9bc	strh	w8, [sp, #0x1c]
00000000000ed9c0	add	x0, sp, #0x18
00000000000ed9c4	bl	__Z14Color_RGBToHSLRK8RGBColor
00000000000ed9c8	ubfx	x20, x0, #32, #16
00000000000ed9cc	adrp	x1, 1182 ; 0x58b000
00000000000ed9d0	add	x1, x1, #0x4a8
00000000000ed9d4	mov	x0, x19
00000000000ed9d8	bl	__ZN7CDColorC1ERK8RGBColor
00000000000ed9dc	cmp	w20, #0x8, lsl #12
00000000000ed9e0	b.hi	0xed9fc
00000000000ed9e4	adrp	x1, 1182 ; 0x58b000
00000000000ed9e8	add	x1, x1, #0x4ae
00000000000ed9ec	add	x0, sp, #0x8
00000000000ed9f0	bl	__ZN7CDColorC1ERK8RGBColor
00000000000ed9f4	ldur	q0, [sp, #0x8]
00000000000ed9f8	str	q0, [x19]
00000000000ed9fc	ldp	x29, x30, [sp, #0x30]
00000000000eda00	ldp	x20, x19, [sp, #0x20]
00000000000eda04	add	sp, sp, #0x40
00000000000eda08	ret
```

### `CwPortBase::HighlightPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&)`

- **符号原名**：`__ZN10CwPortBase19HighlightPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000000edc34	sub	sp, sp, #0x50
00000000000edc38	stp	x22, x21, [sp, #0x20]
00000000000edc3c	stp	x20, x19, [sp, #0x30]
00000000000edc40	stp	x29, x30, [sp, #0x40]
00000000000edc44	add	x29, sp, #0x40
00000000000edc48	mov	x19, x1
00000000000edc4c	mov	x20, x0
00000000000edc50	bl	__ZN17LocatableServiceTI18EnvironmentServiceE10GetServiceEv
00000000000edc54	mov	x21, x0
00000000000edc58	mov	x8, sp
00000000000edc5c	mov	x0, x20
00000000000edc60	bl	__ZNK10CwPortBase12GetBackColorEv
00000000000edc64	add	x8, sp, #0x10
00000000000edc68	mov	x1, sp
00000000000edc6c	mov	x0, x21
00000000000edc70	bl	__ZNK18EnvironmentService28GetContrastingSelectionColorERK7CDColor
00000000000edc74	ldr	x8, [x20]
00000000000edc78	ldr	x8, [x8, #0x1c0]
00000000000edc7c	add	x2, sp, #0x10
00000000000edc80	mov	x0, x20
00000000000edc84	mov	x1, x19
00000000000edc88	blr	x8
00000000000edc8c	ldp	x29, x30, [sp, #0x40]
00000000000edc90	ldp	x20, x19, [sp, #0x30]
00000000000edc94	ldp	x22, x21, [sp, #0x20]
00000000000edc98	add	sp, sp, #0x50
00000000000edc9c	ret
```

### `CwPortBase::ChoosePenColor(CDColor const&, bool)`

- **符号原名**：`__ZN10CwPortBase14ChoosePenColorERK7CDColorb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000000ee440	sub	sp, sp, #0x30
00000000000ee444	stp	x20, x19, [sp, #0x10]
00000000000ee448	stp	x29, x30, [sp, #0x20]
00000000000ee44c	add	x29, sp, #0x20
00000000000ee450	mov	x19, x0
00000000000ee454	cbz	w2, 0xee48c
00000000000ee458	adrp	x1, 1181 ; 0x58b000
00000000000ee45c	add	x1, x1, #0x4b4
00000000000ee460	mov	x0, sp
00000000000ee464	bl	__ZN7CDColorC1ERK8RGBColor
00000000000ee468	ldr	x8, [x19]
00000000000ee46c	ldr	x8, [x8, #0x30]
00000000000ee470	mov	x1, sp
00000000000ee474	mov	x0, x19
00000000000ee478	blr	x8
00000000000ee47c	ldp	x29, x30, [sp, #0x20]
00000000000ee480	ldp	x20, x19, [sp, #0x10]
00000000000ee484	add	sp, sp, #0x30
00000000000ee488	ret
00000000000ee48c	ldr	x8, [x19]
00000000000ee490	ldr	x2, [x8, #0x30]
00000000000ee494	mov	x0, x19
00000000000ee498	ldp	x29, x30, [sp, #0x20]
00000000000ee49c	ldp	x20, x19, [sp, #0x10]
00000000000ee4a0	add	sp, sp, #0x30
00000000000ee4a4	br	x2
```

### `CwPortBase::SetScale(DocScale const&)`

- **符号原名**：`__ZN10CwPortBase8SetScaleERK8DocScale`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000000ee7bc	stp	x22, x21, [sp, #-0x30]!
00000000000ee7c0	stp	x20, x19, [sp, #0x10]
00000000000ee7c4	stp	x29, x30, [sp, #0x20]
00000000000ee7c8	add	x29, sp, #0x20
00000000000ee7cc	mov	x20, x1
00000000000ee7d0	mov	x19, x0
00000000000ee7d4	ldr	x0, [x0, #0x70]
00000000000ee7d8	cbz	x0, 0xee7e8
00000000000ee7dc	ldr	x8, [x0]
00000000000ee7e0	ldr	x8, [x8, #0x8]
00000000000ee7e4	blr	x8
00000000000ee7e8	mov	w0, #0x38
00000000000ee7ec	bl	0x5759bc ; symbol stub for: __Znwm
00000000000ee7f0	mov	x21, x0
00000000000ee7f4	mov	x1, x20
00000000000ee7f8	bl	__ZN8DocScaleC1ERKS_
00000000000ee7fc	str	x21, [x19, #0x70]
00000000000ee800	ldp	x29, x30, [sp, #0x20]
00000000000ee804	ldp	x20, x19, [sp, #0x10]
00000000000ee808	ldp	x22, x21, [sp], #0x30
00000000000ee80c	ret
00000000000ee810	mov	x19, x0
00000000000ee814	mov	x0, x21
00000000000ee818	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ee81c	mov	x0, x19
00000000000ee820	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwPortBase::SetComplementColor()`

- **符号原名**：`__ZN10CwPortBase18SetComplementColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000000ed934	sub	sp, sp, #0x40
00000000000ed938	stp	x20, x19, [sp, #0x20]
00000000000ed93c	stp	x29, x30, [sp, #0x30]
00000000000ed940	add	x29, sp, #0x30
00000000000ed944	mov	x19, x0
00000000000ed948	add	x8, sp, #0x10
00000000000ed94c	bl	__ZNK10CwPortBase29CalcBackgroundComplementColorEv
00000000000ed950	ldr	x8, [x19]
00000000000ed954	ldr	x8, [x8, #0x30]
00000000000ed958	add	x1, sp, #0x10
00000000000ed95c	mov	x0, x19
00000000000ed960	blr	x8
00000000000ed964	mov	x0, sp
00000000000ed968	mov	w1, #0x2
00000000000ed96c	bl	__ZN7CDColorC1E11ColorMethod
00000000000ed970	ldr	x8, [x19]
00000000000ed974	ldr	x8, [x8, #0x180]
00000000000ed978	mov	x1, sp
00000000000ed97c	mov	x0, x19
00000000000ed980	blr	x8
00000000000ed984	ldp	x29, x30, [sp, #0x30]
00000000000ed988	ldp	x20, x19, [sp, #0x20]
00000000000ed98c	add	sp, sp, #0x40
00000000000ed990	ret
```

### `CwPortBase::InvalidateRects(std::__1::vector<cs::RectTemplate<int>, std::__1::allocator<cs::RectTemplate<int>>> const&)`

- **符号原名**：`__ZN10CwPortBase15InvalidateRectsERKNSt3__16vectorIN2cs12RectTemplateIiEENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000000ed844	stp	x22, x21, [sp, #-0x30]!
00000000000ed848	stp	x20, x19, [sp, #0x10]
00000000000ed84c	stp	x29, x30, [sp, #0x20]
00000000000ed850	add	x29, sp, #0x20
00000000000ed854	ldp	x21, x8, [x1]
00000000000ed858	cmp	x21, x8
00000000000ed85c	b.eq	0xed88c
00000000000ed860	mov	x19, x1
00000000000ed864	mov	x20, x0
00000000000ed868	ldr	x8, [x20]
00000000000ed86c	ldr	x8, [x8, #0xb0]
00000000000ed870	mov	x0, x20
00000000000ed874	mov	x1, x21
00000000000ed878	blr	x8
00000000000ed87c	add	x21, x21, #0x10
00000000000ed880	ldr	x8, [x19, #0x8]
00000000000ed884	cmp	x21, x8
00000000000ed888	b.ne	0xed868
00000000000ed88c	ldp	x29, x30, [sp, #0x20]
00000000000ed890	ldp	x20, x19, [sp, #0x10]
00000000000ed894	ldp	x22, x21, [sp], #0x30
00000000000ed898	ret
```

### `CwPortBase::SetContrastingGrayColor(bool)`

- **符号原名**：`__ZN10CwPortBase23SetContrastingGrayColorEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000000ed8bc	sub	sp, sp, #0x40
00000000000ed8c0	stp	x20, x19, [sp, #0x20]
00000000000ed8c4	stp	x29, x30, [sp, #0x30]
00000000000ed8c8	add	x29, sp, #0x30
00000000000ed8cc	mov	x19, x1
00000000000ed8d0	mov	x20, x0
00000000000ed8d4	mov	x8, sp
00000000000ed8d8	bl	__ZNK10CwPortBase17GetDefaultBGColorEv
00000000000ed8dc	add	x8, sp, #0x10
00000000000ed8e0	mov	x0, sp
00000000000ed8e4	mov	x1, x19
00000000000ed8e8	bl	__ZNK7CDColor12ContrastGrayEb
00000000000ed8ec	ldr	x8, [x20]
00000000000ed8f0	ldr	x8, [x8, #0x30]
00000000000ed8f4	add	x1, sp, #0x10
00000000000ed8f8	mov	x0, x20
00000000000ed8fc	blr	x8
00000000000ed900	ldp	x29, x30, [sp, #0x30]
00000000000ed904	ldp	x20, x19, [sp, #0x20]
00000000000ed908	add	sp, sp, #0x40
00000000000ed90c	ret
```

### `CwPortBase::~CwPortBase()`

- **符号原名**：`__ZN10CwPortBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000000ed770	stp	x20, x19, [sp, #-0x20]!
00000000000ed774	stp	x29, x30, [sp, #0x10]
00000000000ed778	add	x29, sp, #0x10
00000000000ed77c	mov	x19, x0
00000000000ed780	adrp	x8, 1430 ; 0x683000
00000000000ed784	add	x8, x8, #0x310
00000000000ed788	str	x8, [x0]
00000000000ed78c	ldr	x0, [x0, #0x70]
00000000000ed790	cbz	x0, 0xed7a0
00000000000ed794	ldr	x8, [x0]
00000000000ed798	ldr	x8, [x8, #0x8]
00000000000ed79c	blr	x8
00000000000ed7a0	ldrsb	w8, [x19, #0x1f]
00000000000ed7a4	tbz	w8, #0x1f, 0xed7b0
00000000000ed7a8	ldr	x0, [x19, #0x8]
00000000000ed7ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000ed7b0	mov	x0, x19
00000000000ed7b4	ldp	x29, x30, [sp, #0x10]
00000000000ed7b8	ldp	x20, x19, [sp], #0x20
00000000000ed7bc	ret
```

### `CwPortBase::RenderPrimitives(std::__1::vector<GraphicPrimitive, std::__1::allocator<GraphicPrimitive>> const&)`

- **符号原名**：`__ZN10CwPortBase16RenderPrimitivesERKNSt3__16vectorI16GraphicPrimitiveNS0_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000000edb6c	sub	sp, sp, #0x30
00000000000edb70	stp	x20, x19, [sp, #0x10]
00000000000edb74	stp	x29, x30, [sp, #0x20]
00000000000edb78	add	x29, sp, #0x20
00000000000edb7c	mov	x19, x1
00000000000edb80	mov	x20, x0
00000000000edb84	mov	x8, sp
00000000000edb88	bl	__ZNK10CwPortBase12GetForeColorEv
00000000000edb8c	ldr	x8, [x20]
00000000000edb90	ldr	x8, [x8, #0x1c0]
00000000000edb94	mov	x2, sp
00000000000edb98	mov	x0, x20
00000000000edb9c	mov	x1, x19
00000000000edba0	blr	x8
00000000000edba4	ldp	x29, x30, [sp, #0x20]
00000000000edba8	ldp	x20, x19, [sp, #0x10]
00000000000edbac	add	sp, sp, #0x30
00000000000edbb0	ret
```

### `CwPortBase::InvalAll()`

- **符号原名**：`__ZN10CwPortBase8InvalAllEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000000ee96c	sub	sp, sp, #0x30
00000000000ee970	stp	x20, x19, [sp, #0x10]
00000000000ee974	stp	x29, x30, [sp, #0x20]
00000000000ee978	add	x29, sp, #0x20
00000000000ee97c	mov	x19, x0
00000000000ee980	ldr	x8, [x0]
00000000000ee984	ldr	x9, [x8, #0x50]
00000000000ee988	mov	x8, sp
00000000000ee98c	blr	x9
00000000000ee990	ldr	x8, [x19]
00000000000ee994	ldr	x8, [x8, #0xb0]
00000000000ee998	mov	x1, sp
00000000000ee99c	mov	x0, x19
00000000000ee9a0	blr	x8
00000000000ee9a4	ldp	x29, x30, [sp, #0x20]
00000000000ee9a8	ldp	x20, x19, [sp, #0x10]
00000000000ee9ac	add	sp, sp, #0x30
00000000000ee9b0	ret
```

### `CwPortBase::GetShadowColor() const`

- **符号原名**：`__ZNK10CwPortBase14GetShadowColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000ee598	stp	x20, x19, [sp, #-0x20]!
00000000000ee59c	stp	x29, x30, [sp, #0x10]
00000000000ee5a0	add	x29, sp, #0x10
00000000000ee5a4	mov	x19, x8
00000000000ee5a8	bl	__ZNK10CwPortBase12GetForeColorEv
00000000000ee5ac	adrp	x0, 1322 ; 0x618000
00000000000ee5b0	add	x0, x0, #0x7e1 ; literal pool for: "shadowRatio"
00000000000ee5b4	bl	__Z13GetPrefDoublePKc
00000000000ee5b8	adrp	x8, 1181 ; 0x58b000
00000000000ee5bc	ldr	d1, [x8, #0x4a0]
00000000000ee5c0	fmul	d0, d0, d1
00000000000ee5c4	fcvtzs	w8, d0
00000000000ee5c8	and	w8, w8, #0xffff
00000000000ee5cc	str	w8, [x19, #0xc]
00000000000ee5d0	ldp	x29, x30, [sp, #0x10]
00000000000ee5d4	ldp	x20, x19, [sp], #0x20
00000000000ee5d8	ret
```

### `CwPortBase::FramePoly(CwPoly const&)`

- **符号原名**：`__ZN10CwPortBase9FramePolyERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000eded4	ldp	x9, x8, [x1]
00000000000eded8	sub	x8, x8, x9
00000000000ededc	lsr	x8, x8, #3
00000000000edee0	mov	w9, #0xaaab
00000000000edee4	movk	w9, #0xaaaa, lsl #16
00000000000edee8	mul	w8, w8, w9
00000000000edeec	cmp	w8, #0x2
00000000000edef0	b.lt	0xedf00
00000000000edef4	ldr	x8, [x0]
00000000000edef8	ldr	x2, [x8, #0x298]
00000000000edefc	br	x2
00000000000edf00	ret
```

### `CwPortBase::ErasePoly(CwPoly const&)`

- **符号原名**：`__ZN10CwPortBase9ErasePolyERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000edf04	ldp	x9, x8, [x1]
00000000000edf08	sub	x8, x8, x9
00000000000edf0c	lsr	x8, x8, #3
00000000000edf10	mov	w9, #0xaaab
00000000000edf14	movk	w9, #0xaaaa, lsl #16
00000000000edf18	mul	w8, w8, w9
00000000000edf1c	cmp	w8, #0x2
00000000000edf20	b.lt	0xedf30
00000000000edf24	ldr	x8, [x0]
00000000000edf28	ldr	x2, [x8, #0x290]
00000000000edf2c	br	x2
00000000000edf30	ret
```

### `CwPortBase::PaintPoly(CwPoly const&)`

- **符号原名**：`__ZN10CwPortBase9PaintPolyERK6CwPoly`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000edf34	ldp	x9, x8, [x1]
00000000000edf38	sub	x8, x8, x9
00000000000edf3c	lsr	x8, x8, #3
00000000000edf40	mov	w9, #0xaaab
00000000000edf44	movk	w9, #0xaaaa, lsl #16
00000000000edf48	mul	w8, w8, w9
00000000000edf4c	cmp	w8, #0x2
00000000000edf50	b.lt	0xedf60
00000000000edf54	ldr	x8, [x0]
00000000000edf58	ldr	x2, [x8, #0x288]
00000000000edf5c	br	x2
00000000000edf60	ret
```

### `CwPortBase::GetDefaultBGColor() const`

- **符号原名**：`__ZNK10CwPortBase17GetDefaultBGColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000ed910	mov	x9, x0
00000000000ed914	mov	x0, x8
00000000000ed918	ldr	w8, [x9, #0x3c]
00000000000ed91c	cbz	w8, 0xed928
00000000000ed920	add	x1, x9, #0x34
00000000000ed924	b	__ZN7CDColorC1ERKS_
00000000000ed928	adrp	x1, 1182 ; 0x58b000
00000000000ed92c	add	x1, x1, #0x4ae
00000000000ed930	b	__ZN7CDColorC1ERK8RGBColor
```

### `CwPortBase::GetDefaultFGColor() const`

- **符号原名**：`__ZNK10CwPortBase17GetDefaultFGColorEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000ee41c	mov	x9, x0
00000000000ee420	mov	x0, x8
00000000000ee424	ldr	w8, [x9, #0x2c]
00000000000ee428	cbz	w8, 0xee434
00000000000ee42c	add	x1, x9, #0x24
00000000000ee430	b	__ZN7CDColorC1ERKS_
00000000000ee434	adrp	x1, 1181 ; 0x58b000
00000000000ee438	add	x1, x1, #0x4a8
00000000000ee43c	b	__ZN7CDColorC1ERK8RGBColor
```

### `CwPortBase::IsColorPort() const`

- **符号原名**：`__ZNK10CwPortBase11IsColorPortEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000ee9cc	stp	x29, x30, [sp, #-0x10]!
00000000000ee9d0	mov	x29, sp
00000000000ee9d4	ldr	x8, [x0]
00000000000ee9d8	ldr	x8, [x8, #0x170]
00000000000ee9dc	blr	x8
00000000000ee9e0	cmp	w0, #0x1
00000000000ee9e4	cset	w0, gt
00000000000ee9e8	ldp	x29, x30, [sp], #0x10
00000000000ee9ec	ret
```

### `CwPortBase::SetFont(Font const&)`

- **符号原名**：`__ZN10CwPortBase7SetFontERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000ee784	ldrsh	w8, [x1]
00000000000ee788	ldr	d0, [x1, #0x8]
00000000000ee78c	ldrb	w2, [x1, #0x10]
00000000000ee790	ldr	x9, [x0]
00000000000ee794	ldr	x3, [x9, #0x2c0]
00000000000ee798	mov	x1, x8
00000000000ee79c	br	x3
```

### `CwPortBase::GetScale() const`

- **符号原名**：`__ZNK10CwPortBase8GetScaleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000ee7a0	ldr	x8, [x0, #0x68]
00000000000ee7a4	cbz	x8, 0xee7b0
00000000000ee7a8	ldr	x8, [x8, #0x2b0]
00000000000ee7ac	cbnz	x8, 0xee7b4
00000000000ee7b0	ldr	x8, [x0, #0x70]
00000000000ee7b4	mov	x0, x8
00000000000ee7b8	ret
```

### `CwPortBase::PageSetter::PageSetter(CwPortBase&, Page const*)`

- **符号原名**：`__ZN10CwPortBase10PageSetterC2ERS_PK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000ee84c	str	x1, [x0]
00000000000ee850	ldr	x8, [x1, #0x68]
00000000000ee854	str	x8, [x0, #0x8]
00000000000ee858	cmp	x8, x2
00000000000ee85c	b.eq	0xee864
00000000000ee860	str	x2, [x1, #0x68]
00000000000ee864	ret
```

### `CwPortBase::PageSetter::PageSetter(CwPortBase&, Page const*)`

- **符号原名**：`__ZN10CwPortBase10PageSetterC1ERS_PK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
00000000000ee868	str	x1, [x0]
00000000000ee86c	ldr	x8, [x1, #0x68]
00000000000ee870	str	x8, [x0, #0x8]
00000000000ee874	cmp	x8, x2
00000000000ee878	b.eq	0xee880
00000000000ee87c	str	x2, [x1, #0x68]
00000000000ee880	ret
```

### `CwPortBase::PageSetter::~PageSetter()`

- **符号原名**：`__ZN10CwPortBase10PageSetterD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000000ee884	ldp	x8, x9, [x0]
00000000000ee888	ldr	x10, [x8, #0x68]
00000000000ee88c	cmp	x10, x9
00000000000ee890	b.eq	0xee898
00000000000ee894	str	x9, [x8, #0x68]
00000000000ee898	ret
```

### `CwPortBase::PageSetter::~PageSetter()`

- **符号原名**：`__ZN10CwPortBase10PageSetterD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
00000000000ee89c	ldp	x8, x9, [x0]
00000000000ee8a0	ldr	x10, [x8, #0x68]
00000000000ee8a4	cmp	x10, x9
00000000000ee8a8	b.eq	0xee8b0
00000000000ee8ac	str	x9, [x8, #0x68]
00000000000ee8b0	ret
```

### `CwPortBase::DoAntiAliasing(bool)`

- **符号原名**：`__ZN10CwPortBase14DoAntiAliasingEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000eda30	ldrb	w8, [x0, #0x20]
00000000000eda34	cmp	w8, w1
00000000000eda38	b.eq	0xeda40
00000000000eda3c	strb	w1, [x0, #0x20]
00000000000eda40	ret
```

### `CwPortBase::SetPage(Page const*)`

- **符号原名**：`__ZN10CwPortBase7SetPageEPK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000ee408	ldr	x8, [x0, #0x68]
00000000000ee40c	cmp	x8, x1
00000000000ee410	b.eq	0xee418
00000000000ee414	str	x1, [x0, #0x68]
00000000000ee418	ret
```

