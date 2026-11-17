# 类反汇编规范：`PostScriptCanvas`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：41

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `PostScriptCanvas::PostScriptCanvas()` | 40 | Complex |
| `PostScriptCanvas::PostScriptCanvas()` | 1 | Trivial/Inline |
| `PostScriptCanvas::SetImageResolutionDPI(unsigned long)` | 2 | Trivial/Inline |
| `PostScriptCanvas::SetColorSpace(ColorSpace)` | 2 | Trivial/Inline |
| `PostScriptCanvas::GetEPS() const` | 138 | Complex |
| `PostScriptCanvas::GetHeaderString() const` | 344 | Complex |
| `PostScriptCanvas::SetSize(unsigned int, unsigned int)` | 54 | Complex |
| `PostScriptCanvas::GetWidth() const` | 2 | Trivial/Inline |
| `PostScriptCanvas::GetHeight() const` | 2 | Trivial/Inline |
| `PostScriptCanvas::SaveGraphicsState()` | 42 | Complex |
| `PostScriptCanvas::RestoreGraphicsState()` | 69 | Complex |
| `PostScriptCanvas::SetLineWidth(double)` | 37 | Complex |
| `PostScriptCanvas::SetLineDash(double)` | 65 | Complex |
| `PostScriptCanvas::SetFont(Font const&)` | 1366 | Complex |
| `PostScriptCanvas::Clear()` | 29 | Medium |
| `PostScriptCanvas::BeginPath()` | 36 | Complex |
| `PostScriptCanvas::ClosePath()` | 36 | Complex |
| `PostScriptCanvas::AddRect(cs::RectTemplate<double> const&)` | 168 | Complex |
| `PostScriptCanvas::AddRoundedRect(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)` | 331 | Complex |
| `PostScriptCanvas::AddEllipseInRect(cs::RectTemplate<double> const&)` | 302 | Complex |
| `PostScriptCanvas::AddArc(cs::RectTemplate<double> const&, double, double)` | 90 | Complex |
| `PostScriptCanvas::AddLineToPoint(cs::PointTemplate3D<double> const&)` | 45 | Complex |
| `PostScriptCanvas::AddCurveToPoint(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 70 | Complex |
| `PostScriptCanvas::MoveToPoint(cs::PointTemplate3D<double> const&)` | 45 | Complex |
| `PostScriptCanvas::StrokePath()` | 36 | Complex |
| `PostScriptCanvas::FillPath()` | 36 | Complex |
| `PostScriptCanvas::Clip()` | 36 | Complex |
| `PostScriptCanvas::EvenOddClip()` | 36 | Complex |
| `PostScriptCanvas::SetFillColor(CDColor const&)` | 1 | Trivial/Inline |
| `PostScriptCanvas::SetColor(CDColor const&)` | 154 | Complex |
| `PostScriptCanvas::SetStrokeColor(CDColor const&)` | 1 | Trivial/Inline |
| `PostScriptCanvas::ConcatTransform(double, double, double, double, double, double)` | 139 | Complex |
| `PostScriptCanvas::GetCurrentTransform() const` | 3 | Trivial/Inline |
| `PostScriptCanvas::SetCurrentTransform(ccMatrix const&)` | 84 | Complex |
| `PostScriptCanvas::SetShadow(double, CDColor const&)` | 22 | Medium |
| `PostScriptCanvas::StrokeText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&)` | 200 | Complex |
| `PostScriptCanvas::FillText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&)` | 178 | Complex |
| `PostScriptCanvas::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&)` | 750 | Complex |
| `PostScriptCanvas::~PostScriptCanvas()` | 1 | Trivial/Inline |
| `PostScriptCanvas::~PostScriptCanvas()` | 5 | Medium |
| `PostScriptCanvas::~PostScriptCanvas()` | 51 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `PostScriptCanvas::SetFont(Font const&)`

- **符号原名**：`__ZN16PostScriptCanvas7SetFontERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1366 行

```asm
00000000001ec8d4	stp	d9, d8, [sp, #-0x70]!
00000000001ec8d8	stp	x28, x27, [sp, #0x10]
00000000001ec8dc	stp	x26, x25, [sp, #0x20]
00000000001ec8e0	stp	x24, x23, [sp, #0x30]
00000000001ec8e4	stp	x22, x21, [sp, #0x40]
00000000001ec8e8	stp	x20, x19, [sp, #0x50]
00000000001ec8ec	stp	x29, x30, [sp, #0x60]
00000000001ec8f0	add	x29, sp, #0x60
00000000001ec8f4	sub	sp, sp, #0x790
00000000001ec8f8	mov	x26, x1
00000000001ec8fc	mov	x20, x0
00000000001ec900	adrp	x8, 1166 ; 0x67a000
00000000001ec904	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001ec908	ldr	x8, [x8]
00000000001ec90c	stur	x8, [x29, #-0x70]
00000000001ec910	ldrh	w21, [x1]
00000000001ec914	ldrb	w19, [x1, #0x10]
00000000001ec918	adrp	x8, 1252 ; 0x6d0000
00000000001ec91c	add	x8, x8, #0xa68
00000000001ec920	ldaprb	w8, [x8]
00000000001ec924	tbz	w8, #0x0, 0x1ed04c
00000000001ec928	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
00000000001ec92c	ldr	x8, [x0]
00000000001ec930	ldr	x9, [x8, #0x28]
00000000001ec934	sxth	w1, w21
00000000001ec938	add	x8, sp, #0x58
00000000001ec93c	blr	x9
00000000001ec940	ldrsb	w8, [sp, #0x6f]
00000000001ec944	tbnz	w8, #0x1f, 0x1ec95c
00000000001ec948	ldur	q0, [sp, #0x58]
00000000001ec94c	str	q0, [sp, #0x40]
00000000001ec950	ldr	x8, [sp, #0x68]
00000000001ec954	str	x8, [sp, #0x50]
00000000001ec958	b	0x1ec968
00000000001ec95c	ldp	x1, x2, [sp, #0x58]
00000000001ec960	add	x0, sp, #0x40
00000000001ec964	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001ec968	adrp	x8, 1252 ; 0x6d0000
00000000001ec96c	add	x8, x8, #0xa88
00000000001ec970	ldaprb	w8, [x8]
00000000001ec974	tbz	w8, #0x0, 0x1ed638
00000000001ec978	adrp	x8, 1252 ; 0x6d0000
00000000001ec97c	add	x8, x8, #0xa70
00000000001ec980	ldp	x21, x22, [x8]
00000000001ec984	cmp	x21, x22
00000000001ec988	b.eq	0x1eca7c
00000000001ec98c	add	x24, sp, #0x40
00000000001ec990	ldrsb	w8, [x21, #0x17]
00000000001ec994	cmp	w8, #0x0
00000000001ec998	ldp	x9, x10, [x21]
00000000001ec99c	csel	x9, x9, x21, lt
00000000001ec9a0	and	x8, x8, #0xff
00000000001ec9a4	csel	x10, x10, x8, lt
00000000001ec9a8	ldrsb	w11, [sp, #0x57]
00000000001ec9ac	cmp	w11, #0x0
00000000001ec9b0	ldp	x8, x12, [sp, #0x40]
00000000001ec9b4	csel	x8, x8, x24, lt
00000000001ec9b8	and	x11, x11, #0xff
00000000001ec9bc	csel	x11, x12, x11, lt
00000000001ec9c0	add	x12, x8, x11
00000000001ec9c4	cbz	x10, 0x1eca50
00000000001ec9c8	add	x13, x9, x10
00000000001ec9cc	mov	w14, #0x1
00000000001ec9d0	mov	x11, x12
00000000001ec9d4	cmp	x11, x8
00000000001ec9d8	b.eq	0x1eca50
00000000001ec9dc	mov	x17, x11
00000000001ec9e0	sub	x11, x11, #0x1
00000000001ec9e4	mov	x15, x12
00000000001ec9e8	mov	x16, x9
00000000001ec9ec	cmp	x11, x12
00000000001ec9f0	b.eq	0x1eca38
00000000001ec9f4	mov	x15, #0x0
00000000001ec9f8	add	x16, x9, x14
00000000001ec9fc	add	x0, x17, x15
00000000001eca00	cmp	x10, x15
00000000001eca04	b.eq	0x1eca48
00000000001eca08	ldurb	w0, [x0, #-0x1]
00000000001eca0c	ldrb	w1, [x9, x15]
00000000001eca10	cmp	w0, w1
00000000001eca14	b.ne	0x1eca2c
00000000001eca18	add	x15, x15, #0x1
00000000001eca1c	cmp	x14, x15
00000000001eca20	b.ne	0x1ec9fc
00000000001eca24	mov	x15, x12
00000000001eca28	b	0x1eca38
00000000001eca2c	add	x16, x9, x15
00000000001eca30	add	x15, x17, x15
00000000001eca34	sub	x15, x15, #0x1
00000000001eca38	add	x14, x14, #0x1
00000000001eca3c	cmp	x16, x13
00000000001eca40	b.ne	0x1ec9d4
00000000001eca44	b	0x1eca58
00000000001eca48	sub	x15, x0, #0x1
00000000001eca4c	b	0x1eca58
00000000001eca50	mov	x15, x12
00000000001eca54	mov	x11, x12
00000000001eca58	cmp	x11, x15
00000000001eca5c	b.eq	0x1eca70
00000000001eca60	sub	x1, x11, x8
00000000001eca64	sub	x2, x15, x11
00000000001eca68	add	x0, sp, #0x40
00000000001eca6c	bl	0x57547c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000001eca70	add	x21, x21, #0x18
00000000001eca74	cmp	x21, x22
00000000001eca78	b.ne	0x1ec990
00000000001eca7c	str	w19, [sp, #0x18]
00000000001eca80	adrp	x8, 1252 ; 0x6d0000
00000000001eca84	add	x8, x8, #0xa50
00000000001eca88	ldp	x24, x25, [x8]
00000000001eca8c	cmp	x24, x25
00000000001eca90	b.eq	0x1ecb88
00000000001eca94	stp	x20, x26, [sp, #0x8]
00000000001eca98	add	x0, sp, #0x38
00000000001eca9c	bl	0x575878 ; symbol stub for: __ZNSt3__16localeC1Ev
00000000001ecaa0	add	x0, sp, #0x70
00000000001ecaa4	add	x1, sp, #0x38
00000000001ecaa8	bl	0x57586c ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000001ecaac	ldrsb	w8, [sp, #0x57]
00000000001ecab0	cmp	w8, #0x0
00000000001ecab4	ldp	x9, x10, [sp, #0x40]
00000000001ecab8	add	x11, sp, #0x40
00000000001ecabc	csel	x27, x9, x11, lt
00000000001ecac0	and	x8, x8, #0xff
00000000001ecac4	csel	x28, x10, x8, lt
00000000001ecac8	ldrsb	w8, [x24, #0x17]
00000000001ecacc	cmp	w8, #0x0
00000000001ecad0	ldp	x9, x10, [x24]
00000000001ecad4	csel	x23, x9, x24, lt
00000000001ecad8	and	x8, x8, #0xff
00000000001ecadc	csel	x19, x10, x8, lt
00000000001ecae0	cmp	x28, #0x0
00000000001ecae4	ccmp	x19, #0x0, #0x4, ne
00000000001ecae8	b.ne	0x1ecb1c
00000000001ecaec	mov	x21, x27
00000000001ecaf0	mov	x22, x23
00000000001ecaf4	add	x20, x27, x28
00000000001ecaf8	add	x19, x23, x19
00000000001ecafc	add	x0, sp, #0x70
00000000001ecb00	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001ecb04	add	x0, sp, #0x38
00000000001ecb08	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001ecb0c	cmp	x22, x19
00000000001ecb10	ccmp	x21, x20, #0x0, eq
00000000001ecb14	b.ne	0x1ecb70
00000000001ecb18	b	0x1ecba8
00000000001ecb1c	sub	x20, x19, #0x1
00000000001ecb20	sub	x26, x28, #0x1
00000000001ecb24	mov	x22, x23
00000000001ecb28	mov	x21, x27
00000000001ecb2c	add	x0, sp, #0x70
00000000001ecb30	mov	x1, x21
00000000001ecb34	mov	x2, x22
00000000001ecb38	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000001ecb3c	cbz	w0, 0x1ecb60
00000000001ecb40	add	x21, x21, #0x1
00000000001ecb44	add	x22, x22, #0x1
00000000001ecb48	cbz	x26, 0x1ecaf4
00000000001ecb4c	mov	x8, x20
00000000001ecb50	sub	x20, x20, #0x1
00000000001ecb54	sub	x26, x26, #0x1
00000000001ecb58	cbnz	x8, 0x1ecb2c
00000000001ecb5c	b	0x1ecaf4
00000000001ecb60	add	x0, sp, #0x70
00000000001ecb64	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001ecb68	add	x0, sp, #0x38
00000000001ecb6c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000001ecb70	add	x24, x24, #0x78
00000000001ecb74	cmp	x24, x25
00000000001ecb78	b.ne	0x1eca98
00000000001ecb7c	adrp	x8, 1252 ; 0x6d0000
00000000001ecb80	ldr	x24, [x8, #0xa50]
00000000001ecb84	ldp	x20, x26, [sp, #0x8]
00000000001ecb88	ldrsb	w8, [x24, #0x2f]
00000000001ecb8c	tbnz	w8, #0x1f, 0x1ecb98
00000000001ecb90	add	x8, x24, #0x18
00000000001ecb94	b	0x1ecc00
00000000001ecb98	ldp	x1, x2, [x24, #0x18]
00000000001ecb9c	add	x0, sp, #0x20
00000000001ecba0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001ecba4	b	0x1ecc10
00000000001ecba8	mov	w8, #0x3
00000000001ecbac	ldr	w9, [sp, #0x18]
00000000001ecbb0	bics	wzr, w8, w9
00000000001ecbb4	ldr	x20, [sp, #0x8]
00000000001ecbb8	b.ne	0x1ecbd0
00000000001ecbbc	add	x8, x24, #0x60
00000000001ecbc0	ldrsb	w9, [x24, #0x77]
00000000001ecbc4	tbz	w9, #0x1f, 0x1ecbfc
00000000001ecbc8	add	x9, x24, #0x68
00000000001ecbcc	b	0x1ed034
00000000001ecbd0	tbnz	w9, #0x0, 0x1ecbf0
00000000001ecbd4	tbnz	w9, #0x1, 0x1ed018
00000000001ecbd8	add	x8, x24, #0x18
00000000001ecbdc	ldrsb	w9, [x24, #0x2f]
00000000001ecbe0	ldr	x26, [sp, #0x10]
00000000001ecbe4	tbz	w9, #0x1f, 0x1ecc00
00000000001ecbe8	add	x9, x24, #0x20
00000000001ecbec	b	0x1ed038
00000000001ecbf0	add	x8, x24, #0x30
00000000001ecbf4	ldrsb	w9, [x24, #0x47]
00000000001ecbf8	tbnz	w9, #0x1f, 0x1ed030
00000000001ecbfc	ldr	x26, [sp, #0x10]
00000000001ecc00	ldr	q0, [x8]
00000000001ecc04	str	q0, [sp, #0x20]
00000000001ecc08	ldr	x8, [x8, #0x10]
00000000001ecc0c	str	x8, [sp, #0x30]
00000000001ecc10	ldrsb	w8, [sp, #0x57]
00000000001ecc14	tbz	w8, #0x1f, 0x1ecc20
00000000001ecc18	ldr	x0, [sp, #0x40]
00000000001ecc1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ecc20	ldrsb	w8, [sp, #0x6f]
00000000001ecc24	tbz	w8, #0x1f, 0x1ecc30
00000000001ecc28	ldr	x0, [sp, #0x58]
00000000001ecc2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ecc30	ldrb	w8, [sp, #0x37]
00000000001ecc34	tbnz	w8, #0x7, 0x1ecc4c
00000000001ecc38	ldr	q0, [sp, #0x20]
00000000001ecc3c	str	q0, [sp, #0x70]
00000000001ecc40	ldr	x9, [sp, #0x30]
00000000001ecc44	str	x9, [sp, #0x80]
00000000001ecc48	b	0x1ecc64
00000000001ecc4c	ldp	x1, x2, [sp, #0x20]
00000000001ecc50	add	x0, sp, #0x70
00000000001ecc54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001ecc58	ldrsb	w8, [sp, #0x37]
00000000001ecc5c	tbnz	w8, #0x1f, 0x1ed004
00000000001ecc60	and	w8, w8, #0xff
00000000001ecc64	cmp	w8, #0x6
00000000001ecc68	b.ne	0x1ecc94
00000000001ecc6c	add	x8, sp, #0x20
00000000001ecc70	ldr	w9, [x8]
00000000001ecc74	mov	w10, #0x7953
00000000001ecc78	movk	w10, #0x626d, lsl #16
00000000001ecc7c	eor	w9, w9, w10
00000000001ecc80	ldrh	w8, [x8, #0x4]
00000000001ecc84	mov	w10, #0x6c6f
00000000001ecc88	eor	w8, w8, w10
00000000001ecc8c	orr	w8, w9, w8
00000000001ecc90	cbz	w8, 0x1ecd84
00000000001ecc94	add	x21, x20, #0x208
00000000001ecc98	add	x1, sp, #0x20
00000000001ecc9c	mov	x0, x21
00000000001ecca0	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE4findIS6_EENS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEERKT_
00000000001ecca4	add	x8, x20, #0x210
00000000001ecca8	cmp	x8, x0
00000000001eccac	b.ne	0x1ecd74
00000000001eccb0	add	x0, x20, #0x18
00000000001eccb4	adrp	x1, 1069 ; 0x619000
00000000001eccb8	add	x1, x1, #0xfc3 ; literal pool for: "/"
; ... (truncated 1116 instructions)
```

### `PostScriptCanvas::DrawImage(CwPictBase const&, cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas9DrawImageERK10CwPictBaseRKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：750 行

```asm
00000000001f04cc	sub	sp, sp, #0x130
00000000001f04d0	stp	d9, d8, [sp, #0xc0]
00000000001f04d4	stp	x28, x27, [sp, #0xd0]
00000000001f04d8	stp	x26, x25, [sp, #0xe0]
00000000001f04dc	stp	x24, x23, [sp, #0xf0]
00000000001f04e0	stp	x22, x21, [sp, #0x100]
00000000001f04e4	stp	x20, x19, [sp, #0x110]
00000000001f04e8	stp	x29, x30, [sp, #0x120]
00000000001f04ec	add	x29, sp, #0x120
00000000001f04f0	mov	x24, x2
00000000001f04f4	mov	x20, x1
00000000001f04f8	mov	x21, x0
00000000001f04fc	ldr	x8, [x1]
00000000001f0500	ldr	x8, [x8, #0x18]
00000000001f0504	mov	x0, x1
00000000001f0508	blr	x8
00000000001f050c	tbz	w0, #0x0, 0x1f098c
00000000001f0510	ldr	d0, [x21, #0x128]
00000000001f0514	ucvtf	d0, d0
00000000001f0518	adrp	x8, 920 ; 0x588000
00000000001f051c	ldr	d1, [x8, #0x3b8]
00000000001f0520	fdiv	d0, d0, d1
00000000001f0524	stur	xzr, [x29, #-0x78]
00000000001f0528	ldp	q2, q1, [x24]
00000000001f052c	fsub.2d	v1, v1, v2
00000000001f0530	fmul.2d	v0, v1, v0[0]
00000000001f0534	fcvtzs.2d	v0, v0
00000000001f0538	xtn.2s	v0, v0
00000000001f053c	stur	d0, [x29, #-0x70]
00000000001f0540	adrp	x1, 928 ; 0x590000
00000000001f0544	add	x1, x1, #0xa9c
00000000001f0548	sub	x0, x29, #0x88
00000000001f054c	bl	__ZN7CDColorC1ERK8RGBColor
00000000001f0550	ldr	x8, [x20]
00000000001f0554	ldr	x9, [x8, #0x10]
00000000001f0558	add	x8, sp, #0x70
00000000001f055c	sub	x1, x29, #0x78
00000000001f0560	sub	x2, x29, #0x88
00000000001f0564	mov	x0, x20
00000000001f0568	blr	x9
00000000001f056c	add	x0, sp, #0x70
00000000001f0570	bl	__ZNK10CwPictBase10BitmapData8GetWidthEv
00000000001f0574	mov	x19, x0
00000000001f0578	add	x0, sp, #0x70
00000000001f057c	bl	__ZNK10CwPictBase10BitmapData9GetHeightEv
00000000001f0580	str	x0, [sp, #0x10]
00000000001f0584	ldr	w8, [x21, #0x130]
00000000001f0588	cmp	w8, #0x2
00000000001f058c	mov	w9, #0x3
00000000001f0590	csinc	x9, x9, xzr, eq
00000000001f0594	cmp	w8, #0x3
00000000001f0598	mov	w10, #0x4
00000000001f059c	csel	x23, x10, x9, eq
00000000001f05a0	str	x19, [sp, #0x8]
00000000001f05a4	mul	x9, x23, x19
00000000001f05a8	add	x10, x9, #0x7
00000000001f05ac	lsr	x10, x10, #3
00000000001f05b0	cmp	w8, #0x0
00000000001f05b4	csel	x25, x10, x9, eq
00000000001f05b8	add	x22, x21, #0x18
00000000001f05bc	adrp	x1, 1074 ; 0x622000
00000000001f05c0	add	x1, x1, #0xd9e ; literal pool for: "gsave"
00000000001f05c4	mov	x0, x22
00000000001f05c8	mov	w2, #0x5
00000000001f05cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f05d0	mov	x26, x0
00000000001f05d4	add	x19, sp, #0x58
00000000001f05d8	add	x8, sp, #0x58
00000000001f05dc	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001f05e0	ldrb	w8, [sp, #0x6f]
00000000001f05e4	sxtb	w9, w8
00000000001f05e8	ldp	x10, x11, [sp, #0x58]
00000000001f05ec	cmp	w9, #0x0
00000000001f05f0	csel	x1, x10, x19, lt
00000000001f05f4	csel	x2, x11, x8, lt
00000000001f05f8	mov	x0, x26
00000000001f05fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0600	ldrsb	w8, [sp, #0x6f]
00000000001f0604	tbz	w8, #0x1f, 0x1f0610
00000000001f0608	ldr	x0, [sp, #0x58]
00000000001f060c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f0610	adrp	x1, 1074 ; 0x622000
00000000001f0614	add	x1, x1, #0xf90 ; literal pool for: "/pictstr"
00000000001f0618	mov	x0, x22
00000000001f061c	mov	w2, #0x8
00000000001f0620	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0624	adrp	x1, 1061 ; 0x615000
00000000001f0628	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f062c	mov	w2, #0x1
00000000001f0630	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0634	mov	x1, x25
00000000001f0638	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000001f063c	adrp	x1, 1074 ; 0x622000
00000000001f0640	add	x1, x1, #0xf99 ; literal pool for: " string def"
00000000001f0644	mov	w2, #0xb
00000000001f0648	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f064c	mov	x25, x0
00000000001f0650	add	x19, sp, #0x58
00000000001f0654	add	x8, sp, #0x58
00000000001f0658	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001f065c	ldrb	w8, [sp, #0x6f]
00000000001f0660	sxtb	w9, w8
00000000001f0664	ldp	x10, x11, [sp, #0x58]
00000000001f0668	cmp	w9, #0x0
00000000001f066c	csel	x1, x10, x19, lt
00000000001f0670	csel	x2, x11, x8, lt
00000000001f0674	mov	x0, x25
00000000001f0678	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f067c	ldr	x26, [sp, #0x8]
00000000001f0680	ldrsb	w8, [sp, #0x6f]
00000000001f0684	tbz	w8, #0x1f, 0x1f0690
00000000001f0688	ldr	x0, [sp, #0x58]
00000000001f068c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f0690	ldp	d8, d0, [x24]
00000000001f0694	mov	x0, x22
00000000001f0698	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001f069c	adrp	x1, 1061 ; 0x615000
00000000001f06a0	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f06a4	mov	w2, #0x1
00000000001f06a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f06ac	fmov	d0, d8
00000000001f06b0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001f06b4	adrp	x1, 1061 ; 0x615000
00000000001f06b8	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f06bc	mov	w2, #0x1
00000000001f06c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f06c4	adrp	x1, 1074 ; 0x622000
00000000001f06c8	add	x1, x1, #0xfa5 ; literal pool for: "translate"
00000000001f06cc	mov	w2, #0x9
00000000001f06d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f06d4	mov	x25, x0
00000000001f06d8	add	x19, sp, #0x58
00000000001f06dc	add	x8, sp, #0x58
00000000001f06e0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001f06e4	ldrb	w8, [sp, #0x6f]
00000000001f06e8	sxtb	w9, w8
00000000001f06ec	ldp	x10, x11, [sp, #0x58]
00000000001f06f0	cmp	w9, #0x0
00000000001f06f4	csel	x1, x10, x19, lt
00000000001f06f8	csel	x2, x11, x8, lt
00000000001f06fc	mov	x0, x25
00000000001f0700	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0704	ldrsb	w8, [sp, #0x6f]
00000000001f0708	tbz	w8, #0x1f, 0x1f0714
00000000001f070c	ldr	x0, [sp, #0x58]
00000000001f0710	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f0714	ldr	d0, [x24, #0x18]
00000000001f0718	ldr	d1, [x24, #0x8]
00000000001f071c	fsub	d0, d0, d1
00000000001f0720	mov	x0, x22
00000000001f0724	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001f0728	adrp	x1, 1061 ; 0x615000
00000000001f072c	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f0730	mov	w2, #0x1
00000000001f0734	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0738	ldr	d0, [x24, #0x10]
00000000001f073c	ldr	d1, [x24]
00000000001f0740	fsub	d0, d0, d1
00000000001f0744	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001f0748	adrp	x1, 1061 ; 0x615000
00000000001f074c	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f0750	mov	w2, #0x1
00000000001f0754	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0758	adrp	x1, 1066 ; 0x61a000
00000000001f075c	add	x1, x1, #0x691 ; literal pool for: "scale"
00000000001f0760	mov	w2, #0x5
00000000001f0764	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0768	mov	x24, x0
00000000001f076c	add	x19, sp, #0x58
00000000001f0770	add	x8, sp, #0x58
00000000001f0774	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001f0778	ldrb	w8, [sp, #0x6f]
00000000001f077c	sxtb	w9, w8
00000000001f0780	ldp	x10, x11, [sp, #0x58]
00000000001f0784	cmp	w9, #0x0
00000000001f0788	csel	x1, x10, x19, lt
00000000001f078c	csel	x2, x11, x8, lt
00000000001f0790	mov	x0, x24
00000000001f0794	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0798	ldrsb	w8, [sp, #0x6f]
00000000001f079c	tbz	w8, #0x1f, 0x1f07a8
00000000001f07a0	ldr	x0, [sp, #0x58]
00000000001f07a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f07a8	mov	x0, x22
00000000001f07ac	mov	x1, x26
00000000001f07b0	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000001f07b4	adrp	x1, 1061 ; 0x615000
00000000001f07b8	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f07bc	mov	w2, #0x1
00000000001f07c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f07c4	ldr	x1, [sp, #0x10]
00000000001f07c8	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000001f07cc	adrp	x1, 1061 ; 0x615000
00000000001f07d0	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f07d4	mov	w2, #0x1
00000000001f07d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f07dc	ldr	w8, [x21, #0x130]
00000000001f07e0	cmp	w8, #0x0
00000000001f07e4	mov	w8, #0x8
00000000001f07e8	csinc	w1, w8, wzr, ne
00000000001f07ec	mov	x0, x22
00000000001f07f0	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001f07f4	adrp	x1, 1061 ; 0x615000
00000000001f07f8	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f07fc	mov	w2, #0x1
00000000001f0800	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0804	adrp	x1, 1061 ; 0x615000
00000000001f0808	add	x1, x1, #0x8ff ; literal pool for: "["
00000000001f080c	mov	x0, x22
00000000001f0810	mov	w2, #0x1
00000000001f0814	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0818	mov	x1, x26
00000000001f081c	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000001f0820	adrp	x1, 1061 ; 0x615000
00000000001f0824	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f0828	mov	w2, #0x1
00000000001f082c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0830	mov	w1, #0x0
00000000001f0834	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001f0838	adrp	x1, 1061 ; 0x615000
00000000001f083c	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f0840	mov	w2, #0x1
00000000001f0844	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0848	mov	w1, #0x0
00000000001f084c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001f0850	adrp	x1, 1061 ; 0x615000
00000000001f0854	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f0858	mov	w2, #0x1
00000000001f085c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0860	ldr	x1, [sp, #0x10]
00000000001f0864	bl	0x5756e0 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000001f0868	adrp	x1, 1061 ; 0x615000
00000000001f086c	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f0870	mov	w2, #0x1
00000000001f0874	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0878	mov	w1, #0x0
00000000001f087c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001f0880	adrp	x1, 1061 ; 0x615000
00000000001f0884	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f0888	mov	w2, #0x1
00000000001f088c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0890	mov	w1, #0x0
00000000001f0894	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001f0898	adrp	x1, 1061 ; 0x615000
00000000001f089c	add	x1, x1, #0x901 ; literal pool for: "]"
00000000001f08a0	mov	w2, #0x1
00000000001f08a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f08a8	mov	x24, x0
00000000001f08ac	add	x19, sp, #0x58
00000000001f08b0	add	x8, sp, #0x58
; ... (truncated 500 instructions)
```

### `PostScriptCanvas::GetHeaderString() const`

- **符号原名**：`__ZNK16PostScriptCanvas15GetHeaderStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：344 行

```asm
00000000001ebdf0	sub	sp, sp, #0x1b0
00000000001ebdf4	stp	x24, x23, [sp, #0x170]
00000000001ebdf8	stp	x22, x21, [sp, #0x180]
00000000001ebdfc	stp	x20, x19, [sp, #0x190]
00000000001ebe00	stp	x29, x30, [sp, #0x1a0]
00000000001ebe04	add	x29, sp, #0x1a0
00000000001ebe08	mov	x20, x0
00000000001ebe0c	mov	x19, x8
00000000001ebe10	bl	0x5747f8 ; symbol stub for: __ZN7TimeRec11CurrentTimeEv
00000000001ebe14	stur	d0, [x29, #-0x38]
00000000001ebe18	add	x21, sp, #0x50
00000000001ebe1c	add	x0, sp, #0x50
00000000001ebe20	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001ebe24	add	x21, x21, #0x10
00000000001ebe28	adrp	x1, 1079 ; 0x622000
00000000001ebe2c	add	x1, x1, #0xfe4 ; literal pool for: "%!PS-Adobe-2.0 EPSF-1.2"
00000000001ebe30	mov	x0, x21
00000000001ebe34	mov	w2, #0x17
00000000001ebe38	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebe3c	mov	x22, x0
00000000001ebe40	add	x23, sp, #0x38
00000000001ebe44	add	x8, sp, #0x38
00000000001ebe48	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ebe4c	ldrb	w8, [sp, #0x4f]
00000000001ebe50	sxtb	w9, w8
00000000001ebe54	ldp	x10, x11, [sp, #0x38]
00000000001ebe58	cmp	w9, #0x0
00000000001ebe5c	csel	x1, x10, x23, lt
00000000001ebe60	csel	x2, x11, x8, lt
00000000001ebe64	mov	x0, x22
00000000001ebe68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebe6c	ldrsb	w8, [sp, #0x4f]
00000000001ebe70	tbz	w8, #0x1f, 0x1ebe7c
00000000001ebe74	ldr	x0, [sp, #0x38]
00000000001ebe78	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebe7c	adrp	x1, 1079 ; 0x622000
00000000001ebe80	add	x1, x1, #0xffc ; literal pool for: "%%Creator: ChemDraw"
00000000001ebe84	mov	x0, x21
00000000001ebe88	mov	w2, #0x13
00000000001ebe8c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebe90	mov	x22, x0
00000000001ebe94	add	x23, sp, #0x38
00000000001ebe98	add	x8, sp, #0x38
00000000001ebe9c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ebea0	ldrb	w8, [sp, #0x4f]
00000000001ebea4	sxtb	w9, w8
00000000001ebea8	ldp	x10, x11, [sp, #0x38]
00000000001ebeac	cmp	w9, #0x0
00000000001ebeb0	csel	x1, x10, x23, lt
00000000001ebeb4	csel	x2, x11, x8, lt
00000000001ebeb8	mov	x0, x22
00000000001ebebc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebec0	ldrsb	w8, [sp, #0x4f]
00000000001ebec4	tbz	w8, #0x1f, 0x1ebed0
00000000001ebec8	ldr	x0, [sp, #0x38]
00000000001ebecc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebed0	adrp	x1, 1080 ; 0x623000
00000000001ebed4	add	x1, x1, #0x10 ; literal pool for: "%%CreationDate: "
00000000001ebed8	mov	x0, x21
00000000001ebedc	mov	w2, #0x10
00000000001ebee0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebee4	mov	x22, x0
00000000001ebee8	add	x23, sp, #0x38
00000000001ebeec	add	x8, sp, #0x38
00000000001ebef0	sub	x0, x29, #0x38
00000000001ebef4	mov	w1, #0x0
00000000001ebef8	bl	0x575218 ; symbol stub for: __ZNK7TimeRec13GetDateStringENS_14DateStringTypeE
00000000001ebefc	ldrb	w8, [sp, #0x4f]
00000000001ebf00	sxtb	w9, w8
00000000001ebf04	ldp	x10, x11, [sp, #0x38]
00000000001ebf08	cmp	w9, #0x0
00000000001ebf0c	csel	x1, x10, x23, lt
00000000001ebf10	csel	x2, x11, x8, lt
00000000001ebf14	mov	x0, x22
00000000001ebf18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebf1c	adrp	x1, 1066 ; 0x615000
00000000001ebf20	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ebf24	mov	w2, #0x1
00000000001ebf28	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebf2c	mov	x22, x0
00000000001ebf30	add	x23, sp, #0x20
00000000001ebf34	add	x8, sp, #0x20
00000000001ebf38	sub	x0, x29, #0x38
00000000001ebf3c	mov	w1, #0x0
00000000001ebf40	bl	0x575224 ; symbol stub for: __ZNK7TimeRec13GetTimeStringEb
00000000001ebf44	ldrb	w8, [sp, #0x37]
00000000001ebf48	sxtb	w9, w8
00000000001ebf4c	ldp	x10, x11, [sp, #0x20]
00000000001ebf50	cmp	w9, #0x0
00000000001ebf54	csel	x1, x10, x23, lt
00000000001ebf58	csel	x2, x11, x8, lt
00000000001ebf5c	mov	x0, x22
00000000001ebf60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebf64	mov	x22, x0
00000000001ebf68	add	x23, sp, #0x8
00000000001ebf6c	add	x8, sp, #0x8
00000000001ebf70	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ebf74	ldrb	w8, [sp, #0x1f]
00000000001ebf78	sxtb	w9, w8
00000000001ebf7c	ldp	x10, x11, [sp, #0x8]
00000000001ebf80	cmp	w9, #0x0
00000000001ebf84	csel	x1, x10, x23, lt
00000000001ebf88	csel	x2, x11, x8, lt
00000000001ebf8c	mov	x0, x22
00000000001ebf90	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebf94	ldrsb	w8, [sp, #0x1f]
00000000001ebf98	tbz	w8, #0x1f, 0x1ebfa4
00000000001ebf9c	ldr	x0, [sp, #0x8]
00000000001ebfa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebfa4	ldrsb	w8, [sp, #0x37]
00000000001ebfa8	tbz	w8, #0x1f, 0x1ebfb4
00000000001ebfac	ldr	x0, [sp, #0x20]
00000000001ebfb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebfb4	ldrsb	w8, [sp, #0x4f]
00000000001ebfb8	tbz	w8, #0x1f, 0x1ebfc4
00000000001ebfbc	ldr	x0, [sp, #0x38]
00000000001ebfc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebfc4	adrp	x1, 1080 ; 0x623000
00000000001ebfc8	add	x1, x1, #0x21 ; literal pool for: "%%BoundingBox: "
00000000001ebfcc	mov	x0, x21
00000000001ebfd0	mov	w2, #0xf
00000000001ebfd4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebfd8	adrp	x1, 1073 ; 0x61c000
00000000001ebfdc	add	x1, x1, #0x5ab ; literal pool for: "0 "
00000000001ebfe0	mov	w2, #0x2
00000000001ebfe4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebfe8	adrp	x1, 1073 ; 0x61c000
00000000001ebfec	add	x1, x1, #0x5ab ; literal pool for: "0 "
00000000001ebff0	mov	w2, #0x2
00000000001ebff4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebff8	ldr	w1, [x20, #0x120]
00000000001ebffc	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000001ec000	adrp	x1, 1065 ; 0x615000
00000000001ec004	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ec008	mov	w2, #0x1
00000000001ec00c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec010	ldr	w1, [x20, #0x124]
00000000001ec014	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000001ec018	mov	x22, x0
00000000001ec01c	add	x23, sp, #0x38
00000000001ec020	add	x8, sp, #0x38
00000000001ec024	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec028	ldrb	w8, [sp, #0x4f]
00000000001ec02c	sxtb	w9, w8
00000000001ec030	ldp	x10, x11, [sp, #0x38]
00000000001ec034	cmp	w9, #0x0
00000000001ec038	csel	x1, x10, x23, lt
00000000001ec03c	csel	x2, x11, x8, lt
00000000001ec040	mov	x0, x22
00000000001ec044	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec048	ldrsb	w8, [sp, #0x4f]
00000000001ec04c	tbz	w8, #0x1f, 0x1ec058
00000000001ec050	ldr	x0, [sp, #0x38]
00000000001ec054	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec058	ldr	w8, [x20, #0x130]
00000000001ec05c	cmp	w8, #0x3
00000000001ec060	b.eq	0x1ec0b8
00000000001ec064	adrp	x1, 1079 ; 0x623000
00000000001ec068	add	x1, x1, #0x31 ; literal pool for: "%%DocumentProcessColors: Cyan Magenta Yellow Black"
00000000001ec06c	mov	x0, x21
00000000001ec070	mov	w2, #0x32
00000000001ec074	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec078	mov	x22, x0
00000000001ec07c	add	x23, sp, #0x38
00000000001ec080	add	x8, sp, #0x38
00000000001ec084	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec088	ldrb	w8, [sp, #0x4f]
00000000001ec08c	sxtb	w9, w8
00000000001ec090	ldp	x10, x11, [sp, #0x38]
00000000001ec094	cmp	w9, #0x0
00000000001ec098	csel	x1, x10, x23, lt
00000000001ec09c	csel	x2, x11, x8, lt
00000000001ec0a0	mov	x0, x22
00000000001ec0a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec0a8	ldrsb	w8, [sp, #0x4f]
00000000001ec0ac	tbz	w8, #0x1f, 0x1ec0b8
00000000001ec0b0	ldr	x0, [sp, #0x38]
00000000001ec0b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec0b8	adrp	x1, 1079 ; 0x623000
00000000001ec0bc	add	x1, x1, #0x64 ; literal pool for: "%%EndComments"
00000000001ec0c0	mov	x0, x21
00000000001ec0c4	mov	w2, #0xd
00000000001ec0c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec0cc	mov	x22, x0
00000000001ec0d0	add	x23, sp, #0x38
00000000001ec0d4	add	x8, sp, #0x38
00000000001ec0d8	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec0dc	ldrb	w8, [sp, #0x4f]
00000000001ec0e0	sxtb	w9, w8
00000000001ec0e4	ldp	x10, x11, [sp, #0x38]
00000000001ec0e8	cmp	w9, #0x0
00000000001ec0ec	csel	x1, x10, x23, lt
00000000001ec0f0	csel	x2, x11, x8, lt
00000000001ec0f4	mov	x0, x22
00000000001ec0f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec0fc	ldrsb	w8, [sp, #0x4f]
00000000001ec100	tbz	w8, #0x1f, 0x1ec10c
00000000001ec104	ldr	x0, [sp, #0x38]
00000000001ec108	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec10c	adrp	x1, 1079 ; 0x623000
00000000001ec110	add	x1, x1, #0x72 ; literal pool for: "%%BeginProlog"
00000000001ec114	mov	x0, x21
00000000001ec118	mov	w2, #0xd
00000000001ec11c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec120	adrp	x1, 1079 ; 0x623000
00000000001ec124	add	x1, x1, #0x80 ; literal pool for: "\n/ellipse {7 dict begin\n    /endangle exch def\n    /startangle exch def\n    /yradius exch def\n    /xradius exch def\n    /yC exch def\n    /xC exch def\n    /savematrix matrix currentmatrix def    % save current transformation matrix\n    xC yC translate                         % translate to center of ellipse\n    xradius yradius scale                   % scale by radius values\n    0 0 1 startangle endangle arc           % add arc to path\n    savematrix setmatrix                    % restore the transformation matrix\nend\n} def\n"
00000000001ec128	mov	x0, x21
00000000001ec12c	mov	w2, #0x211
00000000001ec130	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec134	adrp	x1, 1079 ; 0x623000
00000000001ec138	add	x1, x1, #0x292 ; literal pool for: "\n/Encoding1252\n[\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /space\n    /exclam\n    /quotedbl\n    /numbersign\n    /dollar\n    /percent\n    /ampersand\n    /quotesingle\n    /parenleft\n    /parenright\n    /asterisk\n    /plus\n    /comma\n    /hyphen\n    /period\n    /slash\n    /zero\n    /one\n    /two\n    /three\n    /four\n    /five\n    /six\n    /seven\n    /eight\n    /nine\n    /colon\n    /semicolon\n    /less\n    /equal\n    /greater\n    /question\n    /at\n    /A\n    /B\n    /C\n    /D\n    /E\n    /F\n    /G\n    /H\n    /I\n    /J\n    /K\n    /L\n    /M\n    /N\n    /O\n    /P\n    /Q\n    /R\n    /S\n    /T\n    /U\n    /V\n    /W\n    /X\n    /Y\n    /Z\n    /bracketleft\n    /backslash\n    /bracketright\n    /asciicircum\n    /underscore\n    /grave\n    /a\n    /b\n    /c\n    /d\n    /e\n    /f\n    /g\n    /h\n    /i\n    /j\n    /k\n    /l\n    /m\n    /n\n    /o\n    /p\n    /q\n    /r\n    /s\n    /t\n    /u\n    /v\n    /w\n    /x\n    /y\n    /z\n    /braceleft\n    /bar\n    /braceright\n    /asciitilde\n    /.notdef\n    /.notdef\n    /.notdef\n    /quotesinglbase\n    /florin\n    /quotedblbase\n    /ellipsis\n    /dagger\n    /daggerdbl\n    /circumflex\n    /perthousand\n    /Scaron\n    /guilsinglleft\n    /OE\n    /.notdef\n    /.notdef\n    /.notdef\n    /.notdef\n    /quoteleft\n    /quoteright\n    /quotedblleft\n    /quotedblright\n    /bullet\n    /endash\n    /emdash\n    /tilde\n    /trademark\n    /scaron\n    /guilsinglright\n    /oe\n    /dotlessi\n    /.notdef\n    /Ydieresis\n    /.notdef\n    /exclamdown\n    /cent\n    /sterling\n    /currency\n    /yen\n    /brokenbar\n    /section\n    /dieresis\n    /copyright\n    /ordfeminine\n    /guillemotleft\n    /logicalnot\n    /guilsinglright\n    /registered\n    /macron\n    /ring\n    /plusminus\n    /twosuperior\n    /threesuperior\n    /acute\n    /mu\n    /paragraph\n    /periodcentered\n    /cedilla\n    /onesuperior\n    /ordmasculine\n    /guillemotright\n    /onequarter\n    /onehalf\n    /threequarters\n    /questiondown\n    /Agrave\n    /Aacute\n    /Acircumflex\n    /Atilde\n    /Adieresis\n    /Aring\n    /AE\n    /Ccedilla\n    /Egrave\n    /Eacute\n    /Ecircumflex\n    /Edieresis\n    /Igrave\n    /Iacute\n    /Icircumflex\n    /Idieresis\n    /Eth\n    /Ntilde\n    /Ograve\n    /Oacute\n    /Ocircumflex\n    /Otilde\n    /Odieresis\n    /multiply\n    /Oslash\n    /Ugrave\n    /Uacute\n    /Ucircumflex\n    /Udieresis\n    /Yacute\n    /Thorn\n    /germandbls\n    /agrave\n    /aacute\n    /acircumflex\n    /atilde\n    /adieresis\n    /aring\n    /ae\n    /ccedilla\n    /egrave\n    /eacute\n    /ecircumflex\n    /edieresis\n    /igrave\n    /iacute\n    /icircumflex\n    /idieresis\n    /eth\n    /ntilde\n    /ograve\n    /oacute\n    /ocircumflex\n    /otilde\n    /odieresis\n    /divide\n    /oslash\n    /ugrave\n    /uacute\n    /ucircumflex\n    /udieresis\n    /yacute\n    /thorn\n    /ydieresis\n]\ndef\n    "
00000000001ec13c	mov	x0, x21
00000000001ec140	mov	w2, #0xc45
00000000001ec144	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec148	adrp	x1, 1079 ; 0x623000
00000000001ec14c	add	x1, x1, #0xed8 ; literal pool for: "\n    /reencode1252\n    {\n        findfont dup\n        length dict copy\n        dup /Encoding Encoding1252 put\n        definefont\n    } bind def\n"
00000000001ec150	mov	x0, x21
00000000001ec154	mov	w2, #0x90
00000000001ec158	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec15c	adrp	x1, 1079 ; 0x623000
00000000001ec160	add	x1, x1, #0xf69 ; literal pool for: "%%EndProlog"
00000000001ec164	mov	x0, x21
00000000001ec168	mov	w2, #0xb
00000000001ec16c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec170	mov	x22, x0
00000000001ec174	add	x23, sp, #0x38
00000000001ec178	add	x8, sp, #0x38
00000000001ec17c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec180	ldrb	w8, [sp, #0x4f]
00000000001ec184	sxtb	w9, w8
00000000001ec188	ldp	x10, x11, [sp, #0x38]
00000000001ec18c	cmp	w9, #0x0
00000000001ec190	csel	x1, x10, x23, lt
00000000001ec194	csel	x2, x11, x8, lt
00000000001ec198	mov	x0, x22
00000000001ec19c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec1a0	ldrsb	w8, [sp, #0x4f]
00000000001ec1a4	tbz	w8, #0x1f, 0x1ec1b0
00000000001ec1a8	ldr	x0, [sp, #0x38]
00000000001ec1ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec1b0	adrp	x1, 1079 ; 0x623000
00000000001ec1b4	add	x1, x1, #0xf75 ; literal pool for: "[1 0 0 -1 0 "
00000000001ec1b8	mov	x0, x21
00000000001ec1bc	mov	w2, #0xc
00000000001ec1c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec1c4	ldr	w1, [x20, #0x124]
00000000001ec1c8	bl	0x5756d4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000001ec1cc	adrp	x1, 1079 ; 0x623000
00000000001ec1d0	add	x1, x1, #0xf82 ; literal pool for: "] concat"
00000000001ec1d4	mov	w2, #0x8
; ... (truncated 94 instructions)
```

### `PostScriptCanvas::AddRoundedRect(cs::RectTemplate<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas14AddRoundedRectERKN2cs12RectTemplateIdEERKNS0_15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：331 行

```asm
00000000001ee260	sub	sp, sp, #0x90
00000000001ee264	stp	d15, d14, [sp, #0x20]
00000000001ee268	stp	d13, d12, [sp, #0x30]
00000000001ee26c	stp	d11, d10, [sp, #0x40]
00000000001ee270	stp	d9, d8, [sp, #0x50]
00000000001ee274	stp	x22, x21, [sp, #0x60]
00000000001ee278	stp	x20, x19, [sp, #0x70]
00000000001ee27c	stp	x29, x30, [sp, #0x80]
00000000001ee280	add	x29, sp, #0x80
00000000001ee284	mov	x20, x1
00000000001ee288	fmov	d9, #0.50000000
00000000001ee28c	ldp	d0, d14, [x2]
00000000001ee290	fmul	d8, d0, d9
00000000001ee294	ldp	d10, d11, [x1, #0x10]
00000000001ee298	ldp	d12, d13, [x1]
00000000001ee29c	add	x19, x0, #0x18
00000000001ee2a0	fadd	d0, d8, d13
00000000001ee2a4	mov	x0, x19
00000000001ee2a8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee2ac	adrp	x1, 1063 ; 0x615000
00000000001ee2b0	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee2b4	mov	w2, #0x1
00000000001ee2b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee2bc	ldr	d0, [x20]
00000000001ee2c0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee2c4	adrp	x1, 1076 ; 0x622000
00000000001ee2c8	add	x1, x1, #0xe4c ; literal pool for: " moveto"
00000000001ee2cc	mov	w2, #0x7
00000000001ee2d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee2d4	mov	x20, x0
00000000001ee2d8	add	x21, sp, #0x8
00000000001ee2dc	add	x8, sp, #0x8
00000000001ee2e0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee2e4	ldrb	w8, [sp, #0x1f]
00000000001ee2e8	sxtb	w9, w8
00000000001ee2ec	ldp	x10, x11, [sp, #0x8]
00000000001ee2f0	cmp	w9, #0x0
00000000001ee2f4	csel	x1, x10, x21, lt
00000000001ee2f8	csel	x2, x11, x8, lt
00000000001ee2fc	mov	x0, x20
00000000001ee300	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee304	fsub	d0, d11, d13
00000000001ee308	fmov	d13, #-2.00000000
00000000001ee30c	fmadd	d11, d8, d13, d0
00000000001ee310	ldrsb	w8, [sp, #0x1f]
00000000001ee314	tbz	w8, #0x1f, 0x1ee320
00000000001ee318	ldr	x0, [sp, #0x8]
00000000001ee31c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee320	mov	x0, x19
00000000001ee324	fmov	d0, d11
00000000001ee328	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee32c	adrp	x1, 1076 ; 0x622000
00000000001ee330	add	x1, x1, #0xe5c ; literal pool for: " 0 rlineto"
00000000001ee334	mov	w2, #0xa
00000000001ee338	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee33c	mov	x20, x0
00000000001ee340	add	x21, sp, #0x8
00000000001ee344	add	x8, sp, #0x8
00000000001ee348	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee34c	ldrb	w8, [sp, #0x1f]
00000000001ee350	sxtb	w9, w8
00000000001ee354	ldp	x10, x11, [sp, #0x8]
00000000001ee358	cmp	w9, #0x0
00000000001ee35c	csel	x1, x10, x21, lt
00000000001ee360	csel	x2, x11, x8, lt
00000000001ee364	mov	x0, x20
00000000001ee368	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee36c	fmul	d9, d14, d9
00000000001ee370	ldrsb	w8, [sp, #0x1f]
00000000001ee374	tbz	w8, #0x1f, 0x1ee380
00000000001ee378	ldr	x0, [sp, #0x8]
00000000001ee37c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee380	adrp	x1, 1076 ; 0x622000
00000000001ee384	add	x1, x1, #0xe67 ; literal pool for: "currentpoint "
00000000001ee388	mov	x0, x19
00000000001ee38c	mov	w2, #0xd
00000000001ee390	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee394	fmov	d0, d9
00000000001ee398	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee39c	adrp	x1, 1076 ; 0x622000
00000000001ee3a0	add	x1, x1, #0xe75 ; literal pool for: " add "
00000000001ee3a4	mov	w2, #0x5
00000000001ee3a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee3ac	fmov	d0, d8
00000000001ee3b0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee3b4	adrp	x1, 1063 ; 0x615000
00000000001ee3b8	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee3bc	mov	w2, #0x1
00000000001ee3c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee3c4	fmov	d0, d9
00000000001ee3c8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee3cc	adrp	x1, 1076 ; 0x622000
00000000001ee3d0	add	x1, x1, #0xe7b ; literal pool for: " 270 360 ellipse"
00000000001ee3d4	mov	w2, #0x10
00000000001ee3d8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee3dc	mov	x20, x0
00000000001ee3e0	add	x21, sp, #0x8
00000000001ee3e4	add	x8, sp, #0x8
00000000001ee3e8	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee3ec	ldrb	w8, [sp, #0x1f]
00000000001ee3f0	sxtb	w9, w8
00000000001ee3f4	ldp	x10, x11, [sp, #0x8]
00000000001ee3f8	cmp	w9, #0x0
00000000001ee3fc	csel	x1, x10, x21, lt
00000000001ee400	csel	x2, x11, x8, lt
00000000001ee404	mov	x0, x20
00000000001ee408	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee40c	fsub	d0, d10, d12
00000000001ee410	fmadd	d10, d9, d13, d0
00000000001ee414	ldrsb	w8, [sp, #0x1f]
00000000001ee418	tbz	w8, #0x1f, 0x1ee424
00000000001ee41c	ldr	x0, [sp, #0x8]
00000000001ee420	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee424	adrp	x1, 1070 ; 0x61c000
00000000001ee428	add	x1, x1, #0x5ab ; literal pool for: "0 "
00000000001ee42c	mov	x0, x19
00000000001ee430	mov	w2, #0x2
00000000001ee434	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee438	fmov	d0, d10
00000000001ee43c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee440	adrp	x1, 1076 ; 0x622000
00000000001ee444	add	x1, x1, #0xe8c ; literal pool for: " rlineto"
00000000001ee448	mov	w2, #0x8
00000000001ee44c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee450	mov	x20, x0
00000000001ee454	add	x21, sp, #0x8
00000000001ee458	add	x8, sp, #0x8
00000000001ee45c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee460	ldrb	w8, [sp, #0x1f]
00000000001ee464	sxtb	w9, w8
00000000001ee468	ldp	x10, x11, [sp, #0x8]
00000000001ee46c	cmp	w9, #0x0
00000000001ee470	csel	x1, x10, x21, lt
00000000001ee474	csel	x2, x11, x8, lt
00000000001ee478	mov	x0, x20
00000000001ee47c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee480	ldrsb	w8, [sp, #0x1f]
00000000001ee484	tbz	w8, #0x1f, 0x1ee490
00000000001ee488	ldr	x0, [sp, #0x8]
00000000001ee48c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee490	adrp	x1, 1076 ; 0x622000
00000000001ee494	add	x1, x1, #0xe95 ; literal pool for: "currentpoint exch "
00000000001ee498	mov	x0, x19
00000000001ee49c	mov	w2, #0x12
00000000001ee4a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee4a4	fmov	d0, d8
00000000001ee4a8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee4ac	adrp	x1, 1076 ; 0x622000
00000000001ee4b0	add	x1, x1, #0xea8 ; literal pool for: " sub exch "
00000000001ee4b4	mov	w2, #0xa
00000000001ee4b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee4bc	fmov	d0, d8
00000000001ee4c0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee4c4	adrp	x1, 1063 ; 0x615000
00000000001ee4c8	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee4cc	mov	w2, #0x1
00000000001ee4d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee4d4	fmov	d0, d9
00000000001ee4d8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee4dc	adrp	x1, 1076 ; 0x622000
00000000001ee4e0	add	x1, x1, #0xeb3 ; literal pool for: " 0 90 ellipse"
00000000001ee4e4	mov	w2, #0xd
00000000001ee4e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee4ec	mov	x20, x0
00000000001ee4f0	add	x21, sp, #0x8
00000000001ee4f4	add	x8, sp, #0x8
00000000001ee4f8	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee4fc	ldrb	w8, [sp, #0x1f]
00000000001ee500	sxtb	w9, w8
00000000001ee504	ldp	x10, x11, [sp, #0x8]
00000000001ee508	cmp	w9, #0x0
00000000001ee50c	csel	x1, x10, x21, lt
00000000001ee510	csel	x2, x11, x8, lt
00000000001ee514	mov	x0, x20
00000000001ee518	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee51c	ldrsb	w8, [sp, #0x1f]
00000000001ee520	tbz	w8, #0x1f, 0x1ee52c
00000000001ee524	ldr	x0, [sp, #0x8]
00000000001ee528	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee52c	fneg	d0, d11
00000000001ee530	mov	x0, x19
00000000001ee534	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee538	adrp	x1, 1076 ; 0x622000
00000000001ee53c	add	x1, x1, #0xe5c ; literal pool for: " 0 rlineto"
00000000001ee540	mov	w2, #0xa
00000000001ee544	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee548	mov	x20, x0
00000000001ee54c	add	x21, sp, #0x8
00000000001ee550	add	x8, sp, #0x8
00000000001ee554	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee558	ldrb	w8, [sp, #0x1f]
00000000001ee55c	sxtb	w9, w8
00000000001ee560	ldp	x10, x11, [sp, #0x8]
00000000001ee564	cmp	w9, #0x0
00000000001ee568	csel	x1, x10, x21, lt
00000000001ee56c	csel	x2, x11, x8, lt
00000000001ee570	mov	x0, x20
00000000001ee574	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee578	ldrsb	w8, [sp, #0x1f]
00000000001ee57c	tbz	w8, #0x1f, 0x1ee588
00000000001ee580	ldr	x0, [sp, #0x8]
00000000001ee584	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee588	adrp	x1, 1076 ; 0x622000
00000000001ee58c	add	x1, x1, #0xe67 ; literal pool for: "currentpoint "
00000000001ee590	mov	x0, x19
00000000001ee594	mov	w2, #0xd
00000000001ee598	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee59c	fmov	d0, d9
00000000001ee5a0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee5a4	adrp	x1, 1076 ; 0x622000
00000000001ee5a8	add	x1, x1, #0xec1 ; literal pool for: " sub "
00000000001ee5ac	mov	w2, #0x5
00000000001ee5b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee5b4	fmov	d0, d8
00000000001ee5b8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee5bc	adrp	x1, 1063 ; 0x615000
00000000001ee5c0	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee5c4	mov	w2, #0x1
00000000001ee5c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee5cc	fmov	d0, d9
00000000001ee5d0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee5d4	adrp	x1, 1076 ; 0x622000
00000000001ee5d8	add	x1, x1, #0xec7 ; literal pool for: " 90 180 ellipse"
00000000001ee5dc	mov	w2, #0xf
00000000001ee5e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee5e4	mov	x20, x0
00000000001ee5e8	add	x21, sp, #0x8
00000000001ee5ec	add	x8, sp, #0x8
00000000001ee5f0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee5f4	ldrb	w8, [sp, #0x1f]
00000000001ee5f8	sxtb	w9, w8
00000000001ee5fc	ldp	x10, x11, [sp, #0x8]
00000000001ee600	cmp	w9, #0x0
00000000001ee604	csel	x1, x10, x21, lt
00000000001ee608	csel	x2, x11, x8, lt
00000000001ee60c	mov	x0, x20
00000000001ee610	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee614	ldrsb	w8, [sp, #0x1f]
00000000001ee618	tbz	w8, #0x1f, 0x1ee624
00000000001ee61c	ldr	x0, [sp, #0x8]
00000000001ee620	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee624	adrp	x1, 1070 ; 0x61c000
00000000001ee628	add	x1, x1, #0x5ab ; literal pool for: "0 "
00000000001ee62c	mov	x0, x19
00000000001ee630	mov	w2, #0x2
00000000001ee634	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee638	fneg	d0, d10
00000000001ee63c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee640	adrp	x1, 1076 ; 0x622000
00000000001ee644	add	x1, x1, #0xe8c ; literal pool for: " rlineto"
; ... (truncated 81 instructions)
```

### `PostScriptCanvas::AddEllipseInRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas16AddEllipseInRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：302 行

```asm
00000000001ee78c	sub	sp, sp, #0xa0
00000000001ee790	stp	d15, d14, [sp, #0x30]
00000000001ee794	stp	d13, d12, [sp, #0x40]
00000000001ee798	stp	d11, d10, [sp, #0x50]
00000000001ee79c	stp	d9, d8, [sp, #0x60]
00000000001ee7a0	stp	x22, x21, [sp, #0x70]
00000000001ee7a4	stp	x20, x19, [sp, #0x80]
00000000001ee7a8	stp	x29, x30, [sp, #0x90]
00000000001ee7ac	add	x29, sp, #0x90
00000000001ee7b0	ldp	d11, d9, [x1]
00000000001ee7b4	ldp	d0, d12, [x1, #0x10]
00000000001ee7b8	fsub	d14, d0, d11
00000000001ee7bc	fmov	d13, #0.50000000
00000000001ee7c0	fmul	d10, d14, d13
00000000001ee7c4	fadd	d8, d11, d10
00000000001ee7c8	add	x19, x0, #0x18
00000000001ee7cc	mov	x0, x19
00000000001ee7d0	fmov	d0, d9
00000000001ee7d4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee7d8	adrp	x1, 1063 ; 0x615000
00000000001ee7dc	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee7e0	mov	w2, #0x1
00000000001ee7e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee7e8	fmov	d0, d8
00000000001ee7ec	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee7f0	adrp	x1, 1076 ; 0x622000
00000000001ee7f4	add	x1, x1, #0xe4c ; literal pool for: " moveto"
00000000001ee7f8	mov	w2, #0x7
00000000001ee7fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee800	mov	x20, x0
00000000001ee804	add	x21, sp, #0x18
00000000001ee808	add	x8, sp, #0x18
00000000001ee80c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee810	ldrb	w8, [sp, #0x2f]
00000000001ee814	sxtb	w9, w8
00000000001ee818	ldp	x10, x11, [sp, #0x18]
00000000001ee81c	cmp	w9, #0x0
00000000001ee820	csel	x1, x10, x21, lt
00000000001ee824	csel	x2, x11, x8, lt
00000000001ee828	mov	x0, x20
00000000001ee82c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee830	str	d14, [sp, #0x10]
00000000001ee834	fsub	d15, d12, d9
00000000001ee838	fmul	d0, d15, d13
00000000001ee83c	adrp	x8, 930 ; 0x590000
00000000001ee840	ldr	d1, [x8, #0x610]
00000000001ee844	fmul	d13, d0, d1
00000000001ee848	fmul	d10, d10, d1
00000000001ee84c	fadd	d12, d9, d0
00000000001ee850	ldrsb	w8, [sp, #0x2f]
00000000001ee854	tbz	w8, #0x1f, 0x1ee860
00000000001ee858	ldr	x0, [sp, #0x18]
00000000001ee85c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee860	mov	x0, x19
00000000001ee864	fmov	d0, d9
00000000001ee868	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee86c	adrp	x20, 1063 ; 0x615000
00000000001ee870	add	x20, x20, #0x774 ; literal pool for: " "
00000000001ee874	mov	x1, x20
00000000001ee878	mov	w2, #0x1
00000000001ee87c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee880	fsub	d14, d8, d10
00000000001ee884	fmov	d0, d14
00000000001ee888	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee88c	mov	x1, x20
00000000001ee890	mov	w2, #0x1
00000000001ee894	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee898	fsub	d0, d12, d13
00000000001ee89c	str	d0, [sp, #0x8]
00000000001ee8a0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee8a4	mov	x1, x20
00000000001ee8a8	mov	w2, #0x1
00000000001ee8ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee8b0	fmov	d0, d11
00000000001ee8b4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee8b8	mov	x1, x20
00000000001ee8bc	mov	w2, #0x1
00000000001ee8c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee8c4	fmov	d0, d12
00000000001ee8c8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee8cc	mov	x1, x20
00000000001ee8d0	mov	w2, #0x1
00000000001ee8d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee8d8	fmov	d0, d11
00000000001ee8dc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee8e0	adrp	x1, 1076 ; 0x622000
00000000001ee8e4	add	x1, x1, #0xef3 ; literal pool for: " curveto"
00000000001ee8e8	mov	w2, #0x8
00000000001ee8ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee8f0	mov	x20, x0
00000000001ee8f4	add	x21, sp, #0x18
00000000001ee8f8	add	x8, sp, #0x18
00000000001ee8fc	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee900	ldrb	w8, [sp, #0x2f]
00000000001ee904	sxtb	w9, w8
00000000001ee908	ldp	x10, x11, [sp, #0x18]
00000000001ee90c	cmp	w9, #0x0
00000000001ee910	csel	x1, x10, x21, lt
00000000001ee914	csel	x2, x11, x8, lt
00000000001ee918	mov	x0, x20
00000000001ee91c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee920	fadd	d15, d9, d15
00000000001ee924	ldrsb	w8, [sp, #0x2f]
00000000001ee928	tbz	w8, #0x1f, 0x1ee934
00000000001ee92c	ldr	x0, [sp, #0x18]
00000000001ee930	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee934	fadd	d13, d12, d13
00000000001ee938	mov	x0, x19
00000000001ee93c	fmov	d0, d13
00000000001ee940	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee944	adrp	x20, 1063 ; 0x615000
00000000001ee948	add	x20, x20, #0x774 ; literal pool for: " "
00000000001ee94c	mov	x1, x20
00000000001ee950	mov	w2, #0x1
00000000001ee954	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee958	fmov	d0, d11
00000000001ee95c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee960	mov	x1, x20
00000000001ee964	mov	w2, #0x1
00000000001ee968	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee96c	fmov	d0, d15
00000000001ee970	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee974	mov	x1, x20
00000000001ee978	mov	w2, #0x1
00000000001ee97c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee980	fmov	d0, d14
00000000001ee984	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee988	mov	x1, x20
00000000001ee98c	mov	w2, #0x1
00000000001ee990	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee994	fmov	d0, d15
00000000001ee998	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee99c	mov	x1, x20
00000000001ee9a0	mov	w2, #0x1
00000000001ee9a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee9a8	fmov	d0, d8
00000000001ee9ac	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee9b0	adrp	x1, 1076 ; 0x622000
00000000001ee9b4	add	x1, x1, #0xef3 ; literal pool for: " curveto"
00000000001ee9b8	mov	w2, #0x8
00000000001ee9bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee9c0	mov	x20, x0
00000000001ee9c4	add	x21, sp, #0x18
00000000001ee9c8	add	x8, sp, #0x18
00000000001ee9cc	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee9d0	ldrb	w8, [sp, #0x2f]
00000000001ee9d4	sxtb	w9, w8
00000000001ee9d8	ldp	x10, x11, [sp, #0x18]
00000000001ee9dc	cmp	w9, #0x0
00000000001ee9e0	csel	x1, x10, x21, lt
00000000001ee9e4	csel	x2, x11, x8, lt
00000000001ee9e8	mov	x0, x20
00000000001ee9ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee9f0	ldr	d0, [sp, #0x10]
00000000001ee9f4	fadd	d11, d11, d0
00000000001ee9f8	ldrsb	w8, [sp, #0x2f]
00000000001ee9fc	tbz	w8, #0x1f, 0x1eea08
00000000001eea00	ldr	x0, [sp, #0x18]
00000000001eea04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001eea08	mov	x0, x19
00000000001eea0c	fmov	d0, d15
00000000001eea10	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eea14	adrp	x20, 1063 ; 0x615000
00000000001eea18	add	x20, x20, #0x774 ; literal pool for: " "
00000000001eea1c	mov	x1, x20
00000000001eea20	mov	w2, #0x1
00000000001eea24	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eea28	fadd	d14, d8, d10
00000000001eea2c	fmov	d0, d14
00000000001eea30	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eea34	mov	x1, x20
00000000001eea38	mov	w2, #0x1
00000000001eea3c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eea40	fmov	d0, d13
00000000001eea44	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eea48	mov	x1, x20
00000000001eea4c	mov	w2, #0x1
00000000001eea50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eea54	fmov	d0, d11
00000000001eea58	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eea5c	mov	x1, x20
00000000001eea60	mov	w2, #0x1
00000000001eea64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eea68	fmov	d0, d12
00000000001eea6c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eea70	mov	x1, x20
00000000001eea74	mov	w2, #0x1
00000000001eea78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eea7c	fmov	d0, d11
00000000001eea80	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eea84	adrp	x1, 1076 ; 0x622000
00000000001eea88	add	x1, x1, #0xef3 ; literal pool for: " curveto"
00000000001eea8c	mov	w2, #0x8
00000000001eea90	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eea94	mov	x20, x0
00000000001eea98	add	x21, sp, #0x18
00000000001eea9c	add	x8, sp, #0x18
00000000001eeaa0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001eeaa4	ldrb	w8, [sp, #0x2f]
00000000001eeaa8	sxtb	w9, w8
00000000001eeaac	ldp	x10, x11, [sp, #0x18]
00000000001eeab0	cmp	w9, #0x0
00000000001eeab4	csel	x1, x10, x21, lt
00000000001eeab8	csel	x2, x11, x8, lt
00000000001eeabc	mov	x0, x20
00000000001eeac0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeac4	ldrsb	w8, [sp, #0x2f]
00000000001eeac8	tbz	w8, #0x1f, 0x1eead4
00000000001eeacc	ldr	x0, [sp, #0x18]
00000000001eead0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001eead4	mov	x0, x19
00000000001eead8	ldr	d0, [sp, #0x8]
00000000001eeadc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeae0	adrp	x20, 1063 ; 0x615000
00000000001eeae4	add	x20, x20, #0x774 ; literal pool for: " "
00000000001eeae8	mov	x1, x20
00000000001eeaec	mov	w2, #0x1
00000000001eeaf0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeaf4	fmov	d0, d11
00000000001eeaf8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeafc	mov	x1, x20
00000000001eeb00	mov	w2, #0x1
00000000001eeb04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeb08	fmov	d0, d9
00000000001eeb0c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeb10	mov	x1, x20
00000000001eeb14	mov	w2, #0x1
00000000001eeb18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeb1c	fmov	d0, d14
00000000001eeb20	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeb24	mov	x1, x20
00000000001eeb28	mov	w2, #0x1
00000000001eeb2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeb30	fmov	d0, d9
00000000001eeb34	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeb38	mov	x1, x20
00000000001eeb3c	mov	w2, #0x1
00000000001eeb40	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeb44	fmov	d0, d8
00000000001eeb48	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeb4c	adrp	x1, 1076 ; 0x622000
00000000001eeb50	add	x1, x1, #0xef3 ; literal pool for: " curveto"
00000000001eeb54	mov	w2, #0x8
00000000001eeb58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeb5c	mov	x20, x0
00000000001eeb60	add	x21, sp, #0x18
00000000001eeb64	add	x8, sp, #0x18
00000000001eeb68	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001eeb6c	ldrb	w8, [sp, #0x2f]
00000000001eeb70	sxtb	w9, w8
; ... (truncated 52 instructions)
```

### `PostScriptCanvas::StrokeText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas10StrokeTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：200 行

```asm
00000000001efa60	sub	sp, sp, #0xa0
00000000001efa64	stp	x28, x27, [sp, #0x40]
00000000001efa68	stp	x26, x25, [sp, #0x50]
00000000001efa6c	stp	x24, x23, [sp, #0x60]
00000000001efa70	stp	x22, x21, [sp, #0x70]
00000000001efa74	stp	x20, x19, [sp, #0x80]
00000000001efa78	stp	x29, x30, [sp, #0x90]
00000000001efa7c	add	x29, sp, #0x90
00000000001efa80	mov	x21, x2
00000000001efa84	mov	x20, x1
00000000001efa88	mov	x19, x0
00000000001efa8c	add	x1, x0, #0x8
00000000001efa90	add	x0, sp, #0x38
00000000001efa94	bl	__ZN12_GLOBAL__N_119SetupTextForDrawingC1ERNSt3__118basic_stringstreamIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001efa98	add	x19, x19, #0x18
00000000001efa9c	ldr	d0, [x21]
00000000001efaa0	mov	x0, x19
00000000001efaa4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001efaa8	adrp	x1, 1062 ; 0x615000
00000000001efaac	add	x1, x1, #0x774 ; literal pool for: " "
00000000001efab0	mov	w2, #0x1
00000000001efab4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efab8	ldr	d0, [x21, #0x8]
00000000001efabc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001efac0	adrp	x1, 1075 ; 0x622000
00000000001efac4	add	x1, x1, #0xe4c ; literal pool for: " moveto"
00000000001efac8	mov	w2, #0x7
00000000001efacc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efad0	mov	x21, x0
00000000001efad4	add	x22, sp, #0x20
00000000001efad8	add	x8, sp, #0x20
00000000001efadc	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001efae0	ldrb	w8, [sp, #0x37]
00000000001efae4	sxtb	w9, w8
00000000001efae8	ldp	x10, x11, [sp, #0x20]
00000000001efaec	cmp	w9, #0x0
00000000001efaf0	csel	x1, x10, x22, lt
00000000001efaf4	csel	x2, x11, x8, lt
00000000001efaf8	mov	x0, x21
00000000001efafc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efb00	ldrsb	w8, [sp, #0x37]
00000000001efb04	tbz	w8, #0x1f, 0x1efb10
00000000001efb08	ldr	x0, [sp, #0x20]
00000000001efb0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001efb10	stp	xzr, xzr, [sp, #0x20]
00000000001efb14	str	xzr, [sp, #0x30]
00000000001efb18	add	x1, sp, #0x20
00000000001efb1c	mov	x0, x20
00000000001efb20	bl	__ZN12_GLOBAL__N_135PostScriptCompatibleStringsFromUTF8ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorINS_13EncodedStringENS4_ISA_EEEE
00000000001efb24	ldp	x26, x27, [sp, #0x20]
00000000001efb28	cmp	x26, x27
00000000001efb2c	b.eq	0x1efcd8
00000000001efb30	mov	w28, #0x2731
00000000001efb34	add	x20, sp, #0x8
00000000001efb38	adrp	x21, 1062 ; 0x615000
00000000001efb3c	add	x21, x21, #0x82 ; literal pool for: "("
00000000001efb40	adrp	x22, 1075 ; 0x622000
00000000001efb44	add	x22, x22, #0xf79 ; literal pool for: ") true charpath"
00000000001efb48	adrp	x23, 1069 ; 0x61c000
00000000001efb4c	add	x23, x23, #0x48a ; literal pool for: "stroke"
00000000001efb50	adrp	x24, 1075 ; 0x622000
00000000001efb54	add	x24, x24, #0xda4 ; literal pool for: "grestore"
00000000001efb58	ldr	w8, [x26, #0x18]
00000000001efb5c	cmp	w8, w28
00000000001efb60	b.ne	0x1efbb4
00000000001efb64	mov	x0, x19
00000000001efb68	adrp	x1, 1075 ; 0x622000
00000000001efb6c	add	x1, x1, #0xf60 ; literal pool for: "gsave SymbolFont setfont"
00000000001efb70	mov	w2, #0x18
00000000001efb74	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efb78	mov	x25, x0
00000000001efb7c	add	x8, sp, #0x8
00000000001efb80	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001efb84	ldrb	w8, [sp, #0x1f]
00000000001efb88	sxtb	w9, w8
00000000001efb8c	ldp	x10, x11, [sp, #0x8]
00000000001efb90	cmp	w9, #0x0
00000000001efb94	csel	x1, x10, x20, lt
00000000001efb98	csel	x2, x11, x8, lt
00000000001efb9c	mov	x0, x25
00000000001efba0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efba4	ldrsb	w8, [sp, #0x1f]
00000000001efba8	tbz	w8, #0x1f, 0x1efbb4
00000000001efbac	ldr	x0, [sp, #0x8]
00000000001efbb0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001efbb4	mov	x0, x19
00000000001efbb8	mov	x1, x21
00000000001efbbc	mov	w2, #0x1
00000000001efbc0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efbc4	ldrb	w8, [x26, #0x17]
00000000001efbc8	sxtb	w9, w8
00000000001efbcc	ldp	x10, x11, [x26]
00000000001efbd0	cmp	w9, #0x0
00000000001efbd4	csel	x1, x10, x26, lt
00000000001efbd8	csel	x2, x11, x8, lt
00000000001efbdc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efbe0	mov	x1, x22
00000000001efbe4	mov	w2, #0xf
00000000001efbe8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efbec	mov	x25, x0
00000000001efbf0	add	x8, sp, #0x8
00000000001efbf4	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001efbf8	ldrb	w8, [sp, #0x1f]
00000000001efbfc	sxtb	w9, w8
00000000001efc00	ldp	x10, x11, [sp, #0x8]
00000000001efc04	cmp	w9, #0x0
00000000001efc08	csel	x1, x10, x20, lt
00000000001efc0c	csel	x2, x11, x8, lt
00000000001efc10	mov	x0, x25
00000000001efc14	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efc18	ldrsb	w8, [sp, #0x1f]
00000000001efc1c	tbz	w8, #0x1f, 0x1efc28
00000000001efc20	ldr	x0, [sp, #0x8]
00000000001efc24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001efc28	mov	x0, x19
00000000001efc2c	mov	x1, x23
00000000001efc30	mov	w2, #0x6
00000000001efc34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efc38	mov	x25, x0
00000000001efc3c	add	x8, sp, #0x8
00000000001efc40	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001efc44	ldrb	w8, [sp, #0x1f]
00000000001efc48	sxtb	w9, w8
00000000001efc4c	ldp	x10, x11, [sp, #0x8]
00000000001efc50	cmp	w9, #0x0
00000000001efc54	csel	x1, x10, x20, lt
00000000001efc58	csel	x2, x11, x8, lt
00000000001efc5c	mov	x0, x25
00000000001efc60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efc64	ldrsb	w8, [sp, #0x1f]
00000000001efc68	tbz	w8, #0x1f, 0x1efc74
00000000001efc6c	ldr	x0, [sp, #0x8]
00000000001efc70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001efc74	ldr	w8, [x26, #0x18]
00000000001efc78	cmp	w8, w28
00000000001efc7c	b.ne	0x1efccc
00000000001efc80	mov	x0, x19
00000000001efc84	mov	x1, x24
00000000001efc88	mov	w2, #0x8
00000000001efc8c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efc90	mov	x25, x0
00000000001efc94	add	x8, sp, #0x8
00000000001efc98	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001efc9c	ldrb	w8, [sp, #0x1f]
00000000001efca0	sxtb	w9, w8
00000000001efca4	ldp	x10, x11, [sp, #0x8]
00000000001efca8	cmp	w9, #0x0
00000000001efcac	csel	x1, x10, x20, lt
00000000001efcb0	csel	x2, x11, x8, lt
00000000001efcb4	mov	x0, x25
00000000001efcb8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001efcbc	ldrsb	w8, [sp, #0x1f]
00000000001efcc0	tbz	w8, #0x1f, 0x1efccc
00000000001efcc4	ldr	x0, [sp, #0x8]
00000000001efcc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001efccc	add	x26, x26, #0x20
00000000001efcd0	cmp	x26, x27
00000000001efcd4	b.ne	0x1efb58
00000000001efcd8	add	x0, sp, #0x20
00000000001efcdc	bl	__ZNSt3__16vectorIN12_GLOBAL__N_113EncodedStringENS_9allocatorIS2_EEED1B8ue170006Ev
00000000001efce0	add	x0, sp, #0x38
00000000001efce4	bl	__ZN12_GLOBAL__N_119SetupTextForDrawingD1Ev
00000000001efce8	ldp	x29, x30, [sp, #0x90]
00000000001efcec	ldp	x20, x19, [sp, #0x80]
00000000001efcf0	ldp	x22, x21, [sp, #0x70]
00000000001efcf4	ldp	x24, x23, [sp, #0x60]
00000000001efcf8	ldp	x26, x25, [sp, #0x50]
00000000001efcfc	ldp	x28, x27, [sp, #0x40]
00000000001efd00	add	sp, sp, #0xa0
00000000001efd04	ret
00000000001efd08	b	0x1efd64
00000000001efd0c	mov	x19, x0
00000000001efd10	ldrsb	w8, [sp, #0x37]
00000000001efd14	tbz	w8, #0x1f, 0x1efd70
00000000001efd18	ldr	x0, [sp, #0x20]
00000000001efd1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001efd20	b	0x1efd70
00000000001efd24	b	0x1efd28
00000000001efd28	mov	x19, x0
00000000001efd2c	b	0x1efd70
00000000001efd30	b	0x1efd48
00000000001efd34	b	0x1efd64
00000000001efd38	b	0x1efd48
00000000001efd3c	b	0x1efd64
00000000001efd40	b	0x1efd48
00000000001efd44	b	0x1efd64
00000000001efd48	mov	x19, x0
00000000001efd4c	ldrsb	w8, [sp, #0x1f]
00000000001efd50	tbz	w8, #0x1f, 0x1efd68
00000000001efd54	ldr	x0, [sp, #0x8]
00000000001efd58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001efd5c	b	0x1efd68
00000000001efd60	b	0x1efd64
00000000001efd64	mov	x19, x0
00000000001efd68	add	x0, sp, #0x20
00000000001efd6c	bl	__ZNSt3__16vectorIN12_GLOBAL__N_113EncodedStringENS_9allocatorIS2_EEED1B8ue170006Ev
00000000001efd70	add	x0, sp, #0x38
00000000001efd74	bl	__ZN12_GLOBAL__N_119SetupTextForDrawingD1Ev
00000000001efd78	mov	x0, x19
00000000001efd7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::FillText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas8FillTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：178 行

```asm
00000000001f0204	sub	sp, sp, #0xa0
00000000001f0208	stp	x28, x27, [sp, #0x40]
00000000001f020c	stp	x26, x25, [sp, #0x50]
00000000001f0210	stp	x24, x23, [sp, #0x60]
00000000001f0214	stp	x22, x21, [sp, #0x70]
00000000001f0218	stp	x20, x19, [sp, #0x80]
00000000001f021c	stp	x29, x30, [sp, #0x90]
00000000001f0220	add	x29, sp, #0x90
00000000001f0224	mov	x21, x2
00000000001f0228	mov	x20, x1
00000000001f022c	mov	x19, x0
00000000001f0230	add	x1, x0, #0x8
00000000001f0234	add	x0, sp, #0x38
00000000001f0238	bl	__ZN12_GLOBAL__N_119SetupTextForDrawingC1ERNSt3__118basic_stringstreamIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000001f023c	add	x19, x19, #0x18
00000000001f0240	ldr	d0, [x21]
00000000001f0244	mov	x0, x19
00000000001f0248	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001f024c	adrp	x1, 1061 ; 0x615000
00000000001f0250	add	x1, x1, #0x774 ; literal pool for: " "
00000000001f0254	mov	w2, #0x1
00000000001f0258	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f025c	ldr	d0, [x21, #0x8]
00000000001f0260	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001f0264	adrp	x1, 1074 ; 0x622000
00000000001f0268	add	x1, x1, #0xe4c ; literal pool for: " moveto"
00000000001f026c	mov	w2, #0x7
00000000001f0270	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0274	mov	x21, x0
00000000001f0278	add	x22, sp, #0x20
00000000001f027c	add	x8, sp, #0x20
00000000001f0280	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001f0284	ldrb	w8, [sp, #0x37]
00000000001f0288	sxtb	w9, w8
00000000001f028c	ldp	x10, x11, [sp, #0x20]
00000000001f0290	cmp	w9, #0x0
00000000001f0294	csel	x1, x10, x22, lt
00000000001f0298	csel	x2, x11, x8, lt
00000000001f029c	mov	x0, x21
00000000001f02a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f02a4	ldrsb	w8, [sp, #0x37]
00000000001f02a8	tbz	w8, #0x1f, 0x1f02b4
00000000001f02ac	ldr	x0, [sp, #0x20]
00000000001f02b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f02b4	stp	xzr, xzr, [sp, #0x20]
00000000001f02b8	str	xzr, [sp, #0x30]
00000000001f02bc	add	x1, sp, #0x20
00000000001f02c0	mov	x0, x20
00000000001f02c4	bl	__ZN12_GLOBAL__N_135PostScriptCompatibleStringsFromUTF8ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorINS_13EncodedStringENS4_ISA_EEEE
00000000001f02c8	ldp	x25, x26, [sp, #0x20]
00000000001f02cc	cmp	x25, x26
00000000001f02d0	b.eq	0x1f042c
00000000001f02d4	mov	w27, #0x2731
00000000001f02d8	adrp	x20, 1074 ; 0x622000
00000000001f02dc	add	x20, x20, #0xf60 ; literal pool for: "gsave SymbolFont setfont"
00000000001f02e0	add	x28, sp, #0x8
00000000001f02e4	adrp	x21, 1061 ; 0x615000
00000000001f02e8	add	x21, x21, #0x82 ; literal pool for: "("
00000000001f02ec	adrp	x22, 1074 ; 0x622000
00000000001f02f0	add	x22, x22, #0xf89 ; literal pool for: ") show"
00000000001f02f4	adrp	x23, 1074 ; 0x622000
00000000001f02f8	add	x23, x23, #0xda4 ; literal pool for: "grestore"
00000000001f02fc	ldr	w8, [x25, #0x18]
00000000001f0300	cmp	w8, w27
00000000001f0304	b.ne	0x1f0354
00000000001f0308	mov	x0, x19
00000000001f030c	mov	x1, x20
00000000001f0310	mov	w2, #0x18
00000000001f0314	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0318	mov	x24, x0
00000000001f031c	add	x8, sp, #0x8
00000000001f0320	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001f0324	ldrb	w8, [sp, #0x1f]
00000000001f0328	sxtb	w9, w8
00000000001f032c	ldp	x10, x11, [sp, #0x8]
00000000001f0330	cmp	w9, #0x0
00000000001f0334	csel	x1, x10, x28, lt
00000000001f0338	csel	x2, x11, x8, lt
00000000001f033c	mov	x0, x24
00000000001f0340	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0344	ldrsb	w8, [sp, #0x1f]
00000000001f0348	tbz	w8, #0x1f, 0x1f0354
00000000001f034c	ldr	x0, [sp, #0x8]
00000000001f0350	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f0354	mov	x0, x19
00000000001f0358	mov	x1, x21
00000000001f035c	mov	w2, #0x1
00000000001f0360	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0364	ldrb	w8, [x25, #0x17]
00000000001f0368	sxtb	w9, w8
00000000001f036c	ldp	x10, x11, [x25]
00000000001f0370	cmp	w9, #0x0
00000000001f0374	csel	x1, x10, x25, lt
00000000001f0378	csel	x2, x11, x8, lt
00000000001f037c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0380	mov	x1, x22
00000000001f0384	mov	w2, #0x6
00000000001f0388	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f038c	mov	x24, x0
00000000001f0390	add	x8, sp, #0x8
00000000001f0394	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001f0398	ldrb	w8, [sp, #0x1f]
00000000001f039c	sxtb	w9, w8
00000000001f03a0	ldp	x10, x11, [sp, #0x8]
00000000001f03a4	cmp	w9, #0x0
00000000001f03a8	csel	x1, x10, x28, lt
00000000001f03ac	csel	x2, x11, x8, lt
00000000001f03b0	mov	x0, x24
00000000001f03b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f03b8	ldrsb	w8, [sp, #0x1f]
00000000001f03bc	tbz	w8, #0x1f, 0x1f03c8
00000000001f03c0	ldr	x0, [sp, #0x8]
00000000001f03c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f03c8	ldr	w8, [x25, #0x18]
00000000001f03cc	cmp	w8, w27
00000000001f03d0	b.ne	0x1f0420
00000000001f03d4	mov	x0, x19
00000000001f03d8	mov	x1, x23
00000000001f03dc	mov	w2, #0x8
00000000001f03e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f03e4	mov	x24, x0
00000000001f03e8	add	x8, sp, #0x8
00000000001f03ec	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001f03f0	ldrb	w8, [sp, #0x1f]
00000000001f03f4	sxtb	w9, w8
00000000001f03f8	ldp	x10, x11, [sp, #0x8]
00000000001f03fc	cmp	w9, #0x0
00000000001f0400	csel	x1, x10, x28, lt
00000000001f0404	csel	x2, x11, x8, lt
00000000001f0408	mov	x0, x24
00000000001f040c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001f0410	ldrsb	w8, [sp, #0x1f]
00000000001f0414	tbz	w8, #0x1f, 0x1f0420
00000000001f0418	ldr	x0, [sp, #0x8]
00000000001f041c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f0420	add	x25, x25, #0x20
00000000001f0424	cmp	x25, x26
00000000001f0428	b.ne	0x1f02fc
00000000001f042c	add	x0, sp, #0x20
00000000001f0430	bl	__ZNSt3__16vectorIN12_GLOBAL__N_113EncodedStringENS_9allocatorIS2_EEED1B8ue170006Ev
00000000001f0434	add	x0, sp, #0x38
00000000001f0438	bl	__ZN12_GLOBAL__N_119SetupTextForDrawingD1Ev
00000000001f043c	ldp	x29, x30, [sp, #0x90]
00000000001f0440	ldp	x20, x19, [sp, #0x80]
00000000001f0444	ldp	x22, x21, [sp, #0x70]
00000000001f0448	ldp	x24, x23, [sp, #0x60]
00000000001f044c	ldp	x26, x25, [sp, #0x50]
00000000001f0450	ldp	x28, x27, [sp, #0x40]
00000000001f0454	add	sp, sp, #0xa0
00000000001f0458	ret
00000000001f045c	b	0x1f04b0
00000000001f0460	mov	x19, x0
00000000001f0464	ldrsb	w8, [sp, #0x37]
00000000001f0468	tbz	w8, #0x1f, 0x1f04bc
00000000001f046c	ldr	x0, [sp, #0x20]
00000000001f0470	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f0474	b	0x1f04bc
00000000001f0478	b	0x1f047c
00000000001f047c	mov	x19, x0
00000000001f0480	b	0x1f04bc
00000000001f0484	b	0x1f0494
00000000001f0488	b	0x1f04b0
00000000001f048c	b	0x1f0494
00000000001f0490	b	0x1f04b0
00000000001f0494	mov	x19, x0
00000000001f0498	ldrsb	w8, [sp, #0x1f]
00000000001f049c	tbz	w8, #0x1f, 0x1f04b4
00000000001f04a0	ldr	x0, [sp, #0x8]
00000000001f04a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f04a8	b	0x1f04b4
00000000001f04ac	b	0x1f04b0
00000000001f04b0	mov	x19, x0
00000000001f04b4	add	x0, sp, #0x20
00000000001f04b8	bl	__ZNSt3__16vectorIN12_GLOBAL__N_113EncodedStringENS_9allocatorIS2_EEED1B8ue170006Ev
00000000001f04bc	add	x0, sp, #0x38
00000000001f04c0	bl	__ZN12_GLOBAL__N_119SetupTextForDrawingD1Ev
00000000001f04c4	mov	x0, x19
00000000001f04c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::AddRect(cs::RectTemplate<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas7AddRectERKN2cs12RectTemplateIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：168 行

```asm
00000000001edfc0	sub	sp, sp, #0x50
00000000001edfc4	stp	x22, x21, [sp, #0x20]
00000000001edfc8	stp	x20, x19, [sp, #0x30]
00000000001edfcc	stp	x29, x30, [sp, #0x40]
00000000001edfd0	add	x29, sp, #0x40
00000000001edfd4	mov	x19, x1
00000000001edfd8	add	x20, x0, #0x18
00000000001edfdc	ldr	d0, [x1, #0x8]
00000000001edfe0	mov	x0, x20
00000000001edfe4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001edfe8	adrp	x1, 1064 ; 0x615000
00000000001edfec	add	x1, x1, #0x774 ; literal pool for: " "
00000000001edff0	mov	w2, #0x1
00000000001edff4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001edff8	ldr	d0, [x19]
00000000001edffc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee000	adrp	x1, 1076 ; 0x622000
00000000001ee004	add	x1, x1, #0xe4c ; literal pool for: " moveto"
00000000001ee008	mov	w2, #0x7
00000000001ee00c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee010	mov	x21, x0
00000000001ee014	add	x22, sp, #0x8
00000000001ee018	add	x8, sp, #0x8
00000000001ee01c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee020	ldrb	w8, [sp, #0x1f]
00000000001ee024	sxtb	w9, w8
00000000001ee028	ldp	x10, x11, [sp, #0x8]
00000000001ee02c	cmp	w9, #0x0
00000000001ee030	csel	x1, x10, x22, lt
00000000001ee034	csel	x2, x11, x8, lt
00000000001ee038	mov	x0, x21
00000000001ee03c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee040	ldrsb	w8, [sp, #0x1f]
00000000001ee044	tbz	w8, #0x1f, 0x1ee050
00000000001ee048	ldr	x0, [sp, #0x8]
00000000001ee04c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee050	ldr	d0, [x19, #0x18]
00000000001ee054	mov	x0, x20
00000000001ee058	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee05c	adrp	x1, 1063 ; 0x615000
00000000001ee060	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee064	mov	w2, #0x1
00000000001ee068	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee06c	ldr	d0, [x19]
00000000001ee070	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee074	adrp	x1, 1076 ; 0x622000
00000000001ee078	add	x1, x1, #0xe54 ; literal pool for: " lineto"
00000000001ee07c	mov	w2, #0x7
00000000001ee080	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee084	mov	x21, x0
00000000001ee088	add	x22, sp, #0x8
00000000001ee08c	add	x8, sp, #0x8
00000000001ee090	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee094	ldrb	w8, [sp, #0x1f]
00000000001ee098	sxtb	w9, w8
00000000001ee09c	ldp	x10, x11, [sp, #0x8]
00000000001ee0a0	cmp	w9, #0x0
00000000001ee0a4	csel	x1, x10, x22, lt
00000000001ee0a8	csel	x2, x11, x8, lt
00000000001ee0ac	mov	x0, x21
00000000001ee0b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee0b4	ldrsb	w8, [sp, #0x1f]
00000000001ee0b8	tbz	w8, #0x1f, 0x1ee0c4
00000000001ee0bc	ldr	x0, [sp, #0x8]
00000000001ee0c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee0c4	ldr	d0, [x19, #0x18]
00000000001ee0c8	mov	x0, x20
00000000001ee0cc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee0d0	adrp	x1, 1063 ; 0x615000
00000000001ee0d4	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee0d8	mov	w2, #0x1
00000000001ee0dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee0e0	ldr	d0, [x19, #0x10]
00000000001ee0e4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee0e8	adrp	x1, 1076 ; 0x622000
00000000001ee0ec	add	x1, x1, #0xe54 ; literal pool for: " lineto"
00000000001ee0f0	mov	w2, #0x7
00000000001ee0f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee0f8	mov	x21, x0
00000000001ee0fc	add	x22, sp, #0x8
00000000001ee100	add	x8, sp, #0x8
00000000001ee104	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee108	ldrb	w8, [sp, #0x1f]
00000000001ee10c	sxtb	w9, w8
00000000001ee110	ldp	x10, x11, [sp, #0x8]
00000000001ee114	cmp	w9, #0x0
00000000001ee118	csel	x1, x10, x22, lt
00000000001ee11c	csel	x2, x11, x8, lt
00000000001ee120	mov	x0, x21
00000000001ee124	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee128	ldrsb	w8, [sp, #0x1f]
00000000001ee12c	tbz	w8, #0x1f, 0x1ee138
00000000001ee130	ldr	x0, [sp, #0x8]
00000000001ee134	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee138	ldr	d0, [x19, #0x8]
00000000001ee13c	mov	x0, x20
00000000001ee140	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee144	adrp	x1, 1063 ; 0x615000
00000000001ee148	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee14c	mov	w2, #0x1
00000000001ee150	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee154	ldr	d0, [x19, #0x10]
00000000001ee158	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee15c	adrp	x1, 1076 ; 0x622000
00000000001ee160	add	x1, x1, #0xe54 ; literal pool for: " lineto"
00000000001ee164	mov	w2, #0x7
00000000001ee168	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee16c	mov	x21, x0
00000000001ee170	add	x22, sp, #0x8
00000000001ee174	add	x8, sp, #0x8
00000000001ee178	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee17c	ldrb	w8, [sp, #0x1f]
00000000001ee180	sxtb	w9, w8
00000000001ee184	ldp	x10, x11, [sp, #0x8]
00000000001ee188	cmp	w9, #0x0
00000000001ee18c	csel	x1, x10, x22, lt
00000000001ee190	csel	x2, x11, x8, lt
00000000001ee194	mov	x0, x21
00000000001ee198	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee19c	ldrsb	w8, [sp, #0x1f]
00000000001ee1a0	tbz	w8, #0x1f, 0x1ee1ac
00000000001ee1a4	ldr	x0, [sp, #0x8]
00000000001ee1a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee1ac	ldr	d0, [x19, #0x8]
00000000001ee1b0	mov	x0, x20
00000000001ee1b4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee1b8	adrp	x1, 1063 ; 0x615000
00000000001ee1bc	add	x1, x1, #0x774 ; literal pool for: " "
00000000001ee1c0	mov	w2, #0x1
00000000001ee1c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee1c8	ldr	d0, [x19]
00000000001ee1cc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ee1d0	adrp	x1, 1076 ; 0x622000
00000000001ee1d4	add	x1, x1, #0xe54 ; literal pool for: " lineto"
00000000001ee1d8	mov	w2, #0x7
00000000001ee1dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee1e0	mov	x19, x0
00000000001ee1e4	add	x20, sp, #0x8
00000000001ee1e8	add	x8, sp, #0x8
00000000001ee1ec	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ee1f0	ldrb	w8, [sp, #0x1f]
00000000001ee1f4	sxtb	w9, w8
00000000001ee1f8	ldp	x10, x11, [sp, #0x8]
00000000001ee1fc	cmp	w9, #0x0
00000000001ee200	csel	x1, x10, x20, lt
00000000001ee204	csel	x2, x11, x8, lt
00000000001ee208	mov	x0, x19
00000000001ee20c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ee210	ldrsb	w8, [sp, #0x1f]
00000000001ee214	tbz	w8, #0x1f, 0x1ee220
00000000001ee218	ldr	x0, [sp, #0x8]
00000000001ee21c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee220	ldp	x29, x30, [sp, #0x40]
00000000001ee224	ldp	x20, x19, [sp, #0x30]
00000000001ee228	ldp	x22, x21, [sp, #0x20]
00000000001ee22c	add	sp, sp, #0x50
00000000001ee230	ret
00000000001ee234	b	0x1ee244
00000000001ee238	b	0x1ee244
00000000001ee23c	b	0x1ee244
00000000001ee240	b	0x1ee244
00000000001ee244	mov	x19, x0
00000000001ee248	ldrsb	w8, [sp, #0x1f]
00000000001ee24c	tbz	w8, #0x1f, 0x1ee258
00000000001ee250	ldr	x0, [sp, #0x8]
00000000001ee254	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ee258	mov	x0, x19
00000000001ee25c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::SetColor(CDColor const&)`

- **符号原名**：`__ZN16PostScriptCanvas8SetColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
00000000001ef270	sub	sp, sp, #0x60
00000000001ef274	stp	d11, d10, [sp, #0x20]
00000000001ef278	stp	d9, d8, [sp, #0x30]
00000000001ef27c	stp	x20, x19, [sp, #0x40]
00000000001ef280	stp	x29, x30, [sp, #0x50]
00000000001ef284	add	x29, sp, #0x50
00000000001ef288	mov	x19, x1
00000000001ef28c	ldr	w8, [x0, #0x130]
00000000001ef290	cmp	w8, #0x3
00000000001ef294	b.hs	0x1ef338
00000000001ef298	add	x0, x0, #0x18
00000000001ef29c	ldr	b0, [x19, #0x1]
00000000001ef2a0	ucvtf	d0, d0
00000000001ef2a4	adrp	x8, 924 ; 0x58b000
00000000001ef2a8	ldr	d8, [x8, #0x630]
00000000001ef2ac	fdiv	d0, d0, d8
00000000001ef2b0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ef2b4	adrp	x20, 1062 ; 0x615000
00000000001ef2b8	add	x20, x20, #0x774 ; literal pool for: " "
00000000001ef2bc	mov	x1, x20
00000000001ef2c0	mov	w2, #0x1
00000000001ef2c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef2c8	ldr	b0, [x19, #0x3]
00000000001ef2cc	ucvtf	d0, d0
00000000001ef2d0	fdiv	d0, d0, d8
00000000001ef2d4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ef2d8	mov	x1, x20
00000000001ef2dc	mov	w2, #0x1
00000000001ef2e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef2e4	ldr	b0, [x19, #0x5]
00000000001ef2e8	ucvtf	d0, d0
00000000001ef2ec	fdiv	d0, d0, d8
00000000001ef2f0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ef2f4	adrp	x1, 1075 ; 0x622000
00000000001ef2f8	add	x1, x1, #0xf11 ; literal pool for: " setrgbcolor"
00000000001ef2fc	mov	w2, #0xc
00000000001ef300	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef304	mov	x19, x0
00000000001ef308	add	x20, sp, #0x8
00000000001ef30c	add	x8, sp, #0x8
00000000001ef310	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ef314	ldrb	w8, [sp, #0x1f]
00000000001ef318	sxtb	w9, w8
00000000001ef31c	ldp	x10, x11, [sp, #0x8]
00000000001ef320	cmp	w9, #0x0
00000000001ef324	csel	x1, x10, x20, lt
00000000001ef328	csel	x2, x11, x8, lt
00000000001ef32c	mov	x0, x19
00000000001ef330	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef334	b	0x1ef490
00000000001ef338	b.ne	0x1ef4a0
00000000001ef33c	ldrh	w8, [x19]
00000000001ef340	lsr	w12, w8, #8
00000000001ef344	ldrh	w9, [x19, #0x2]
00000000001ef348	lsr	w11, w9, #8
00000000001ef34c	ldrh	w10, [x19, #0x4]
00000000001ef350	lsr	w9, w10, #8
00000000001ef354	cmp	w11, w10, lsr #8
00000000001ef358	csel	w10, w11, w9, hi
00000000001ef35c	cmp	w10, w8, lsr #8
00000000001ef360	csel	w10, w10, w12, hi
00000000001ef364	mvn	w20, w10
00000000001ef368	adrp	x8, 924 ; 0x58b000
00000000001ef36c	cbz	w10, 0x1ef3e8
00000000001ef370	sub	w12, w10, w12
00000000001ef374	lsl	w13, w12, #8
00000000001ef378	sub	w12, w13, w12
00000000001ef37c	add	w12, w12, #0x7f
00000000001ef380	scvtf	d0, w12
00000000001ef384	ucvtf	d1, w10
00000000001ef388	fdiv	d0, d0, d1
00000000001ef38c	ldr	d2, [x8, #0x630]
00000000001ef390	fminnm	d0, d0, d2
00000000001ef394	fcvtzs	w12, d0
00000000001ef398	sub	w11, w10, w11
00000000001ef39c	lsl	w13, w11, #8
00000000001ef3a0	sub	w11, w13, w11
00000000001ef3a4	add	w11, w11, #0x7f
00000000001ef3a8	scvtf	d0, w11
00000000001ef3ac	fdiv	d0, d0, d1
00000000001ef3b0	fminnm	d0, d0, d2
00000000001ef3b4	fcvtzs	w11, d0
00000000001ef3b8	sub	w9, w10, w9
00000000001ef3bc	lsl	w10, w9, #8
00000000001ef3c0	sub	w9, w10, w9
00000000001ef3c4	add	w9, w9, #0x7f
00000000001ef3c8	scvtf	d0, w9
00000000001ef3cc	fdiv	d0, d0, d1
00000000001ef3d0	fminnm	d0, d0, d2
00000000001ef3d4	fcvtzs	w9, d0
00000000001ef3d8	ucvtf	d0, w12
00000000001ef3dc	ucvtf	d9, w11
00000000001ef3e0	ucvtf	d8, w9
00000000001ef3e4	b	0x1ef3f4
00000000001ef3e8	movi	d0, #0000000000000000
00000000001ef3ec	movi	d9, #0000000000000000
00000000001ef3f0	movi	d8, #0000000000000000
00000000001ef3f4	add	x0, x0, #0x18
00000000001ef3f8	ldr	d10, [x8, #0x630]
00000000001ef3fc	fdiv	d0, d0, d10
00000000001ef400	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ef404	adrp	x19, 1062 ; 0x615000
00000000001ef408	add	x19, x19, #0x774 ; literal pool for: " "
00000000001ef40c	mov	x1, x19
00000000001ef410	mov	w2, #0x1
00000000001ef414	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef418	fdiv	d0, d9, d10
00000000001ef41c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ef420	mov	x1, x19
00000000001ef424	mov	w2, #0x1
00000000001ef428	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef42c	fdiv	d0, d8, d10
00000000001ef430	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ef434	mov	x1, x19
00000000001ef438	mov	w2, #0x1
00000000001ef43c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef440	and	w8, w20, #0xff
00000000001ef444	ucvtf	d0, w8
00000000001ef448	fdiv	d0, d0, d10
00000000001ef44c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ef450	adrp	x1, 1075 ; 0x622000
00000000001ef454	add	x1, x1, #0xf1e ; literal pool for: " setcmykcolor"
00000000001ef458	mov	w2, #0xd
00000000001ef45c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef460	mov	x19, x0
00000000001ef464	add	x20, sp, #0x8
00000000001ef468	add	x8, sp, #0x8
00000000001ef46c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ef470	ldrb	w8, [sp, #0x1f]
00000000001ef474	sxtb	w9, w8
00000000001ef478	ldp	x10, x11, [sp, #0x8]
00000000001ef47c	cmp	w9, #0x0
00000000001ef480	csel	x1, x10, x20, lt
00000000001ef484	csel	x2, x11, x8, lt
00000000001ef488	mov	x0, x19
00000000001ef48c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef490	ldrsb	w8, [sp, #0x1f]
00000000001ef494	tbz	w8, #0x1f, 0x1ef4a0
00000000001ef498	ldr	x0, [sp, #0x8]
00000000001ef49c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef4a0	ldp	x29, x30, [sp, #0x50]
00000000001ef4a4	ldp	x20, x19, [sp, #0x40]
00000000001ef4a8	ldp	d9, d8, [sp, #0x30]
00000000001ef4ac	ldp	d11, d10, [sp, #0x20]
00000000001ef4b0	add	sp, sp, #0x60
00000000001ef4b4	ret
00000000001ef4b8	b	0x1ef4bc
00000000001ef4bc	mov	x19, x0
00000000001ef4c0	ldrsb	w8, [sp, #0x1f]
00000000001ef4c4	tbz	w8, #0x1f, 0x1ef4d0
00000000001ef4c8	ldr	x0, [sp, #0x8]
00000000001ef4cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef4d0	mov	x0, x19
00000000001ef4d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::ConcatTransform(double, double, double, double, double, double)`

- **符号原名**：`__ZN16PostScriptCanvas15ConcatTransformEdddddd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
00000000001ef4dc	sub	sp, sp, #0xf0
00000000001ef4e0	stp	d13, d12, [sp, #0xa0]
00000000001ef4e4	stp	d11, d10, [sp, #0xb0]
00000000001ef4e8	stp	d9, d8, [sp, #0xc0]
00000000001ef4ec	stp	x20, x19, [sp, #0xd0]
00000000001ef4f0	stp	x29, x30, [sp, #0xe0]
00000000001ef4f4	add	x29, sp, #0xe0
00000000001ef4f8	fmov	d8, d5
00000000001ef4fc	fmov	d9, d4
00000000001ef500	fmov	d10, d3
00000000001ef504	fmov	d11, d2
00000000001ef508	fmov	d12, d1
00000000001ef50c	fmov	d13, d0
00000000001ef510	mov	x19, x0
00000000001ef514	add	x0, sp, #0x18
00000000001ef518	mov	w1, #0x3
00000000001ef51c	mov	w2, #0x3
00000000001ef520	bl	0x574888 ; symbol stub for: __ZN8ccMatrixC1Eii
00000000001ef524	ldr	x8, [sp, #0x20]
00000000001ef528	stp	d13, d12, [x8]
00000000001ef52c	ldrsw	x9, [sp, #0x3c]
00000000001ef530	str	d11, [x8, x9, lsl #3]
00000000001ef534	add	w10, w9, #0x1
00000000001ef538	str	d10, [x8, w10, sxtw #3]
00000000001ef53c	str	d9, [x8, #0x10]
00000000001ef540	add	w10, w9, #0x2
00000000001ef544	str	d8, [x8, w10, sxtw #3]
00000000001ef548	lsl	w9, w9, #1
00000000001ef54c	add	w9, w9, #0x2
00000000001ef550	mov	x10, #0x3ff0000000000000
00000000001ef554	str	x10, [x8, w9, sxtw #3]
00000000001ef558	add	x0, x19, #0x198
00000000001ef55c	add	x1, sp, #0x18
00000000001ef560	bl	0x5748a0 ; symbol stub for: __ZN8ccMatrixmLERKS_
00000000001ef564	add	x8, sp, #0x68
00000000001ef568	add	x0, sp, #0x18
00000000001ef56c	bl	__ZN12_GLOBAL__N_111WriteMatrixERK8ccMatrix
00000000001ef570	adrp	x1, 1077 ; 0x624000
00000000001ef574	add	x1, x1, #0x26a ; literal pool for: " concat"
00000000001ef578	add	x0, sp, #0x68
00000000001ef57c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ef580	ldr	q0, [x0]
00000000001ef584	ldr	x8, [x0, #0x10]
00000000001ef588	stur	x8, [x29, #-0x50]
00000000001ef58c	stur	q0, [x29, #-0x60]
00000000001ef590	stp	xzr, xzr, [x0, #0x8]
00000000001ef594	str	xzr, [x0]
00000000001ef598	add	x20, sp, #0x50
00000000001ef59c	add	x8, sp, #0x50
00000000001ef5a0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ef5a4	ldrb	w8, [sp, #0x67]
00000000001ef5a8	sxtb	w9, w8
00000000001ef5ac	ldp	x10, x11, [sp, #0x50]
00000000001ef5b0	cmp	w9, #0x0
00000000001ef5b4	csel	x1, x10, x20, lt
00000000001ef5b8	csel	x2, x11, x8, lt
00000000001ef5bc	sub	x0, x29, #0x60
00000000001ef5c0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001ef5c4	ldr	q0, [x0]
00000000001ef5c8	ldr	x8, [x0, #0x10]
00000000001ef5cc	str	x8, [sp, #0x10]
00000000001ef5d0	str	q0, [sp]
00000000001ef5d4	stp	xzr, xzr, [x0, #0x8]
00000000001ef5d8	str	xzr, [x0]
00000000001ef5dc	ldrsb	w8, [sp, #0x67]
00000000001ef5e0	tbz	w8, #0x1f, 0x1ef5ec
00000000001ef5e4	ldr	x0, [sp, #0x50]
00000000001ef5e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef5ec	ldursb	w8, [x29, #-0x49]
00000000001ef5f0	tbz	w8, #0x1f, 0x1ef5fc
00000000001ef5f4	ldur	x0, [x29, #-0x60]
00000000001ef5f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef5fc	ldrsb	w8, [sp, #0x7f]
00000000001ef600	tbz	w8, #0x1f, 0x1ef60c
00000000001ef604	ldr	x0, [sp, #0x68]
00000000001ef608	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef60c	add	x0, x19, #0x18
00000000001ef610	ldrb	w8, [sp, #0x17]
00000000001ef614	sxtb	w9, w8
00000000001ef618	ldp	x10, x11, [sp]
00000000001ef61c	cmp	w9, #0x0
00000000001ef620	mov	x9, sp
00000000001ef624	csel	x1, x10, x9, lt
00000000001ef628	csel	x2, x11, x8, lt
00000000001ef62c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef630	ldrsb	w8, [sp, #0x17]
00000000001ef634	tbz	w8, #0x1f, 0x1ef640
00000000001ef638	ldr	x0, [sp]
00000000001ef63c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef640	adrp	x8, 1172 ; 0x683000
00000000001ef644	add	x8, x8, #0xc48
00000000001ef648	add	x8, x8, #0x10
00000000001ef64c	str	x8, [sp, #0x18]
00000000001ef650	ldr	x0, [sp, #0x20]
00000000001ef654	cbz	x0, 0x1ef660
00000000001ef658	str	x0, [sp, #0x28]
00000000001ef65c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef660	ldp	x29, x30, [sp, #0xe0]
00000000001ef664	ldp	x20, x19, [sp, #0xd0]
00000000001ef668	ldp	d9, d8, [sp, #0xc0]
00000000001ef66c	ldp	d11, d10, [sp, #0xb0]
00000000001ef670	ldp	d13, d12, [sp, #0xa0]
00000000001ef674	add	sp, sp, #0xf0
00000000001ef678	ret
00000000001ef67c	mov	x19, x0
00000000001ef680	ldrsb	w8, [sp, #0x17]
00000000001ef684	tbz	w8, #0x1f, 0x1ef6e0
00000000001ef688	ldr	x0, [sp]
00000000001ef68c	b	0x1ef6d0
00000000001ef690	mov	x19, x0
00000000001ef694	ldrsb	w8, [sp, #0x67]
00000000001ef698	tbz	w8, #0x1f, 0x1ef6ac
00000000001ef69c	ldr	x0, [sp, #0x50]
00000000001ef6a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef6a4	b	0x1ef6ac
00000000001ef6a8	mov	x19, x0
00000000001ef6ac	ldursb	w8, [x29, #-0x49]
00000000001ef6b0	tbz	w8, #0x1f, 0x1ef6c4
00000000001ef6b4	ldur	x0, [x29, #-0x60]
00000000001ef6b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef6bc	b	0x1ef6c4
00000000001ef6c0	mov	x19, x0
00000000001ef6c4	ldrsb	w8, [sp, #0x7f]
00000000001ef6c8	tbz	w8, #0x1f, 0x1ef6e0
00000000001ef6cc	ldr	x0, [sp, #0x68]
00000000001ef6d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef6d4	b	0x1ef6e0
00000000001ef6d8	b	0x1ef6dc
00000000001ef6dc	mov	x19, x0
00000000001ef6e0	adrp	x8, 1172 ; 0x683000
00000000001ef6e4	add	x8, x8, #0xc48
00000000001ef6e8	add	x8, x8, #0x10
00000000001ef6ec	str	x8, [sp, #0x18]
00000000001ef6f0	ldr	x0, [sp, #0x20]
00000000001ef6f4	cbz	x0, 0x1ef700
00000000001ef6f8	str	x0, [sp, #0x28]
00000000001ef6fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef700	mov	x0, x19
00000000001ef704	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::GetEPS() const`

- **符号原名**：`__ZNK16PostScriptCanvas6GetEPSEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
00000000001ebbc8	sub	sp, sp, #0x170
00000000001ebbcc	stp	x28, x27, [sp, #0x130]
00000000001ebbd0	stp	x22, x21, [sp, #0x140]
00000000001ebbd4	stp	x20, x19, [sp, #0x150]
00000000001ebbd8	stp	x29, x30, [sp, #0x160]
00000000001ebbdc	add	x29, sp, #0x160
00000000001ebbe0	mov	x21, x0
00000000001ebbe4	mov	x19, x8
00000000001ebbe8	add	x20, sp, #0x18
00000000001ebbec	add	x0, sp, #0x18
00000000001ebbf0	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001ebbf4	mov	x22, sp
00000000001ebbf8	mov	x8, sp
00000000001ebbfc	mov	x0, x21
00000000001ebc00	bl	__ZNK16PostScriptCanvas15GetHeaderStringEv
00000000001ebc04	add	x20, x20, #0x10
00000000001ebc08	ldrb	w8, [sp, #0x17]
00000000001ebc0c	sxtb	w9, w8
00000000001ebc10	ldp	x10, x11, [sp]
00000000001ebc14	cmp	w9, #0x0
00000000001ebc18	csel	x1, x10, x22, lt
00000000001ebc1c	csel	x2, x11, x8, lt
00000000001ebc20	mov	x0, x20
00000000001ebc24	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebc28	ldrsb	w8, [sp, #0x17]
00000000001ebc2c	tbz	w8, #0x1f, 0x1ebc38
00000000001ebc30	ldr	x0, [sp]
00000000001ebc34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebc38	add	x0, x21, #0x20
00000000001ebc3c	mov	x21, sp
00000000001ebc40	mov	x8, sp
00000000001ebc44	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001ebc48	ldrb	w8, [sp, #0x17]
00000000001ebc4c	sxtb	w9, w8
00000000001ebc50	ldp	x10, x11, [sp]
00000000001ebc54	cmp	w9, #0x0
00000000001ebc58	csel	x1, x10, x21, lt
00000000001ebc5c	csel	x2, x11, x8, lt
00000000001ebc60	mov	x0, x20
00000000001ebc64	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebc68	ldrsb	w8, [sp, #0x17]
00000000001ebc6c	tbz	w8, #0x1f, 0x1ebc78
00000000001ebc70	ldr	x0, [sp]
00000000001ebc74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebc78	adrp	x1, 1079 ; 0x622000
00000000001ebc7c	add	x1, x1, #0xd8b ; literal pool for: "%%Trailer"
00000000001ebc80	mov	x0, x20
00000000001ebc84	mov	w2, #0x9
00000000001ebc88	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebc8c	mov	x21, x0
00000000001ebc90	mov	x22, sp
00000000001ebc94	mov	x8, sp
00000000001ebc98	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ebc9c	ldrb	w8, [sp, #0x17]
00000000001ebca0	sxtb	w9, w8
00000000001ebca4	ldp	x10, x11, [sp]
00000000001ebca8	cmp	w9, #0x0
00000000001ebcac	csel	x1, x10, x22, lt
00000000001ebcb0	csel	x2, x11, x8, lt
00000000001ebcb4	mov	x0, x21
00000000001ebcb8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebcbc	ldrsb	w8, [sp, #0x17]
00000000001ebcc0	tbz	w8, #0x1f, 0x1ebccc
00000000001ebcc4	ldr	x0, [sp]
00000000001ebcc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebccc	adrp	x1, 1079 ; 0x622000
00000000001ebcd0	add	x1, x1, #0xd95 ; literal pool for: "showpage"
00000000001ebcd4	mov	x0, x20
00000000001ebcd8	mov	w2, #0x8
00000000001ebcdc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebce0	mov	x20, x0
00000000001ebce4	mov	x21, sp
00000000001ebce8	mov	x8, sp
00000000001ebcec	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ebcf0	ldrb	w8, [sp, #0x17]
00000000001ebcf4	sxtb	w9, w8
00000000001ebcf8	ldp	x10, x11, [sp]
00000000001ebcfc	cmp	w9, #0x0
00000000001ebd00	csel	x1, x10, x21, lt
00000000001ebd04	csel	x2, x11, x8, lt
00000000001ebd08	mov	x0, x20
00000000001ebd0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ebd10	ldrsb	w8, [sp, #0x17]
00000000001ebd14	tbz	w8, #0x1f, 0x1ebd20
00000000001ebd18	ldr	x0, [sp]
00000000001ebd1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebd20	add	x21, sp, #0x18
00000000001ebd24	add	x20, x21, #0x18
00000000001ebd28	mov	x8, x19
00000000001ebd2c	mov	x0, x20
00000000001ebd30	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001ebd34	adrp	x19, 1167 ; 0x67a000
00000000001ebd38	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001ebd3c	ldr	x8, [x19]
00000000001ebd40	str	x8, [sp, #0x18]
00000000001ebd44	ldur	x8, [x8, #-0x18]
00000000001ebd48	ldp	x9, x10, [x19, #0x40]
00000000001ebd4c	str	x9, [x21, x8]
00000000001ebd50	adrp	x8, 1167 ; 0x67a000
00000000001ebd54	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001ebd58	add	x8, x8, #0x10
00000000001ebd5c	stp	x10, x8, [sp, #0x28]
00000000001ebd60	ldrsb	w8, [sp, #0x87]
00000000001ebd64	tbz	w8, #0x1f, 0x1ebd70
00000000001ebd68	ldr	x0, [sp, #0x70]
00000000001ebd6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebd70	mov	x0, x20
00000000001ebd74	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001ebd78	add	x1, x19, #0x8
00000000001ebd7c	add	x19, sp, #0x18
00000000001ebd80	add	x0, sp, #0x18
00000000001ebd84	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000001ebd88	add	x0, x19, #0x80
00000000001ebd8c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001ebd90	ldp	x29, x30, [sp, #0x160]
00000000001ebd94	ldp	x20, x19, [sp, #0x150]
00000000001ebd98	ldp	x22, x21, [sp, #0x140]
00000000001ebd9c	ldp	x28, x27, [sp, #0x130]
00000000001ebda0	add	sp, sp, #0x170
00000000001ebda4	ret
00000000001ebda8	b	0x1ebdc0
00000000001ebdac	b	0x1ebddc
00000000001ebdb0	b	0x1ebdc0
00000000001ebdb4	b	0x1ebddc
00000000001ebdb8	b	0x1ebdc0
00000000001ebdbc	b	0x1ebddc
00000000001ebdc0	mov	x19, x0
00000000001ebdc4	ldrsb	w8, [sp, #0x17]
00000000001ebdc8	tbz	w8, #0x1f, 0x1ebde0
00000000001ebdcc	ldr	x0, [sp]
00000000001ebdd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ebdd4	b	0x1ebde0
00000000001ebdd8	b	0x1ebddc
00000000001ebddc	mov	x19, x0
00000000001ebde0	add	x0, sp, #0x18
00000000001ebde4	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001ebde8	mov	x0, x19
00000000001ebdec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::AddArc(cs::RectTemplate<double> const&, double, double)`

- **符号原名**：`__ZN16PostScriptCanvas6AddArcERKN2cs12RectTemplateIdEEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
00000000001eec44	sub	sp, sp, #0x70
00000000001eec48	stp	d13, d12, [sp, #0x20]
00000000001eec4c	stp	d11, d10, [sp, #0x30]
00000000001eec50	stp	d9, d8, [sp, #0x40]
00000000001eec54	stp	x20, x19, [sp, #0x50]
00000000001eec58	stp	x29, x30, [sp, #0x60]
00000000001eec5c	add	x29, sp, #0x60
00000000001eec60	ldp	d4, d3, [x1]
00000000001eec64	ldp	d6, d5, [x1, #0x10]
00000000001eec68	fadd	d2, d3, d5
00000000001eec6c	fmov	d7, #0.50000000
00000000001eec70	fmul	d2, d2, d7
00000000001eec74	fadd	d16, d4, d6
00000000001eec78	fmul	d9, d16, d7
00000000001eec7c	fsub	d3, d5, d3
00000000001eec80	fmul	d10, d3, d7
00000000001eec84	fsub	d3, d6, d4
00000000001eec88	fmul	d11, d3, d7
00000000001eec8c	adrp	x8, 922 ; 0x588000
00000000001eec90	ldr	d3, [x8, #0x580]
00000000001eec94	fmul	d0, d0, d3
00000000001eec98	adrp	x8, 924 ; 0x58a000
00000000001eec9c	ldr	d4, [x8, #0xa90]
00000000001eeca0	fdiv	d12, d0, d4
00000000001eeca4	fmul	d0, d1, d3
00000000001eeca8	add	x0, x0, #0x18
00000000001eecac	fdiv	d8, d0, d4
00000000001eecb0	fmov	d0, d2
00000000001eecb4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eecb8	adrp	x19, 1063 ; 0x615000
00000000001eecbc	add	x19, x19, #0x774 ; literal pool for: " "
00000000001eecc0	mov	x1, x19
00000000001eecc4	mov	w2, #0x1
00000000001eecc8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeccc	fmov	d0, d9
00000000001eecd0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eecd4	mov	x1, x19
00000000001eecd8	mov	w2, #0x1
00000000001eecdc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eece0	fmov	d0, d10
00000000001eece4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eece8	mov	x1, x19
00000000001eecec	mov	w2, #0x1
00000000001eecf0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eecf4	fmov	d0, d11
00000000001eecf8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eecfc	mov	x1, x19
00000000001eed00	mov	w2, #0x1
00000000001eed04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eed08	fmov	d0, d12
00000000001eed0c	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eed10	mov	x1, x19
00000000001eed14	mov	w2, #0x1
00000000001eed18	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eed1c	fmov	d0, d8
00000000001eed20	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eed24	adrp	x1, 1076 ; 0x622000
00000000001eed28	add	x1, x1, #0xefc ; literal pool for: " ellipse"
00000000001eed2c	mov	w2, #0x8
00000000001eed30	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eed34	mov	x19, x0
00000000001eed38	add	x20, sp, #0x8
00000000001eed3c	add	x8, sp, #0x8
00000000001eed40	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001eed44	ldrb	w8, [sp, #0x1f]
00000000001eed48	sxtb	w9, w8
00000000001eed4c	ldp	x10, x11, [sp, #0x8]
00000000001eed50	cmp	w9, #0x0
00000000001eed54	csel	x1, x10, x20, lt
00000000001eed58	csel	x2, x11, x8, lt
00000000001eed5c	mov	x0, x19
00000000001eed60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eed64	ldrsb	w8, [sp, #0x1f]
00000000001eed68	tbz	w8, #0x1f, 0x1eed74
00000000001eed6c	ldr	x0, [sp, #0x8]
00000000001eed70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001eed74	ldp	x29, x30, [sp, #0x60]
00000000001eed78	ldp	x20, x19, [sp, #0x50]
00000000001eed7c	ldp	d9, d8, [sp, #0x40]
00000000001eed80	ldp	d11, d10, [sp, #0x30]
00000000001eed84	ldp	d13, d12, [sp, #0x20]
00000000001eed88	add	sp, sp, #0x70
00000000001eed8c	ret
00000000001eed90	mov	x19, x0
00000000001eed94	ldrsb	w8, [sp, #0x1f]
00000000001eed98	tbz	w8, #0x1f, 0x1eeda4
00000000001eed9c	ldr	x0, [sp, #0x8]
00000000001eeda0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001eeda4	mov	x0, x19
00000000001eeda8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::SetCurrentTransform(ccMatrix const&)`

- **符号原名**：`__ZN16PostScriptCanvas19SetCurrentTransformERK8ccMatrix`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000001ef714	sub	sp, sp, #0x90
00000000001ef718	stp	x20, x19, [sp, #0x70]
00000000001ef71c	stp	x29, x30, [sp, #0x80]
00000000001ef720	add	x29, sp, #0x80
00000000001ef724	mov	x19, x0
00000000001ef728	add	x0, x0, #0x198
00000000001ef72c	bl	0x574894 ; symbol stub for: __ZN8ccMatrixaSERKS_
00000000001ef730	ldr	x8, [x19]
00000000001ef734	ldr	x9, [x8, #0x118]
00000000001ef738	add	x8, sp, #0x20
00000000001ef73c	mov	x0, x19
00000000001ef740	blr	x9
00000000001ef744	sub	x20, x29, #0x28
00000000001ef748	sub	x8, x29, #0x28
00000000001ef74c	add	x0, sp, #0x20
00000000001ef750	bl	__ZN12_GLOBAL__N_111WriteMatrixERK8ccMatrix
00000000001ef754	add	x0, x19, #0x18
00000000001ef758	ldurb	w8, [x29, #-0x11]
00000000001ef75c	sxtb	w9, w8
00000000001ef760	ldp	x10, x11, [x29, #-0x28]
00000000001ef764	cmp	w9, #0x0
00000000001ef768	csel	x1, x10, x20, lt
00000000001ef76c	csel	x2, x11, x8, lt
00000000001ef770	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef774	adrp	x1, 1075 ; 0x622000
00000000001ef778	add	x1, x1, #0xf2c ; literal pool for: " matrix defaultmatrix matrix concatmatrix setmatrix"
00000000001ef77c	mov	w2, #0x33
00000000001ef780	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef784	mov	x19, x0
00000000001ef788	add	x20, sp, #0x8
00000000001ef78c	add	x8, sp, #0x8
00000000001ef790	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ef794	ldrb	w8, [sp, #0x1f]
00000000001ef798	sxtb	w9, w8
00000000001ef79c	ldp	x10, x11, [sp, #0x8]
00000000001ef7a0	cmp	w9, #0x0
00000000001ef7a4	csel	x1, x10, x20, lt
00000000001ef7a8	csel	x2, x11, x8, lt
00000000001ef7ac	mov	x0, x19
00000000001ef7b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef7b4	ldrsb	w8, [sp, #0x1f]
00000000001ef7b8	tbz	w8, #0x1f, 0x1ef7c4
00000000001ef7bc	ldr	x0, [sp, #0x8]
00000000001ef7c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef7c4	ldursb	w8, [x29, #-0x11]
00000000001ef7c8	tbz	w8, #0x1f, 0x1ef7d4
00000000001ef7cc	ldur	x0, [x29, #-0x28]
00000000001ef7d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef7d4	adrp	x8, 1172 ; 0x683000
00000000001ef7d8	add	x8, x8, #0xc48
00000000001ef7dc	add	x8, x8, #0x10
00000000001ef7e0	str	x8, [sp, #0x20]
00000000001ef7e4	ldr	x0, [sp, #0x28]
00000000001ef7e8	cbz	x0, 0x1ef7f4
00000000001ef7ec	str	x0, [sp, #0x30]
00000000001ef7f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef7f4	ldp	x29, x30, [sp, #0x80]
00000000001ef7f8	ldp	x20, x19, [sp, #0x70]
00000000001ef7fc	add	sp, sp, #0x90
00000000001ef800	ret
00000000001ef804	mov	x19, x0
00000000001ef808	ldrsb	w8, [sp, #0x1f]
00000000001ef80c	tbz	w8, #0x1f, 0x1ef82c
00000000001ef810	ldr	x0, [sp, #0x8]
00000000001ef814	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef818	b	0x1ef82c
00000000001ef81c	b	0x1ef828
00000000001ef820	mov	x19, x0
00000000001ef824	b	0x1ef83c
00000000001ef828	mov	x19, x0
00000000001ef82c	ldursb	w8, [x29, #-0x11]
00000000001ef830	tbz	w8, #0x1f, 0x1ef83c
00000000001ef834	ldur	x0, [x29, #-0x28]
00000000001ef838	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef83c	adrp	x8, 1172 ; 0x683000
00000000001ef840	add	x8, x8, #0xc48
00000000001ef844	add	x8, x8, #0x10
00000000001ef848	str	x8, [sp, #0x20]
00000000001ef84c	ldr	x0, [sp, #0x28]
00000000001ef850	cbz	x0, 0x1ef85c
00000000001ef854	str	x0, [sp, #0x30]
00000000001ef858	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef85c	mov	x0, x19
00000000001ef860	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::AddCurveToPoint(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas15AddCurveToPointERKN2cs15PointTemplate3DIdEES4_S4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
00000000001eee60	sub	sp, sp, #0x50
00000000001eee64	stp	x22, x21, [sp, #0x20]
00000000001eee68	stp	x20, x19, [sp, #0x30]
00000000001eee6c	stp	x29, x30, [sp, #0x40]
00000000001eee70	add	x29, sp, #0x40
00000000001eee74	mov	x19, x3
00000000001eee78	mov	x21, x2
00000000001eee7c	mov	x22, x1
00000000001eee80	add	x0, x0, #0x18
00000000001eee84	ldr	d0, [x1]
00000000001eee88	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eee8c	adrp	x20, 1063 ; 0x615000
00000000001eee90	add	x20, x20, #0x774 ; literal pool for: " "
00000000001eee94	mov	x1, x20
00000000001eee98	mov	w2, #0x1
00000000001eee9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeea0	ldr	d0, [x22, #0x8]
00000000001eeea4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeea8	mov	x1, x20
00000000001eeeac	mov	w2, #0x1
00000000001eeeb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeeb4	ldr	d0, [x21]
00000000001eeeb8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeebc	mov	x1, x20
00000000001eeec0	mov	w2, #0x1
00000000001eeec4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeec8	ldr	d0, [x21, #0x8]
00000000001eeecc	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeed0	mov	x1, x20
00000000001eeed4	mov	w2, #0x1
00000000001eeed8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeedc	ldr	d0, [x19]
00000000001eeee0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeee4	mov	x1, x20
00000000001eeee8	mov	w2, #0x1
00000000001eeeec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeef0	ldr	d0, [x19, #0x8]
00000000001eeef4	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eeef8	adrp	x1, 1076 ; 0x622000
00000000001eeefc	add	x1, x1, #0xef3 ; literal pool for: " curveto"
00000000001eef00	mov	w2, #0x8
00000000001eef04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eef08	mov	x19, x0
00000000001eef0c	add	x20, sp, #0x8
00000000001eef10	add	x8, sp, #0x8
00000000001eef14	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001eef18	ldrb	w8, [sp, #0x1f]
00000000001eef1c	sxtb	w9, w8
00000000001eef20	ldp	x10, x11, [sp, #0x8]
00000000001eef24	cmp	w9, #0x0
00000000001eef28	csel	x1, x10, x20, lt
00000000001eef2c	csel	x2, x11, x8, lt
00000000001eef30	mov	x0, x19
00000000001eef34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eef38	ldrsb	w8, [sp, #0x1f]
00000000001eef3c	tbz	w8, #0x1f, 0x1eef48
00000000001eef40	ldr	x0, [sp, #0x8]
00000000001eef44	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001eef48	ldp	x29, x30, [sp, #0x40]
00000000001eef4c	ldp	x20, x19, [sp, #0x30]
00000000001eef50	ldp	x22, x21, [sp, #0x20]
00000000001eef54	add	sp, sp, #0x50
00000000001eef58	ret
00000000001eef5c	mov	x19, x0
00000000001eef60	ldrsb	w8, [sp, #0x1f]
00000000001eef64	tbz	w8, #0x1f, 0x1eef70
00000000001eef68	ldr	x0, [sp, #0x8]
00000000001eef6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001eef70	mov	x0, x19
00000000001eef74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::RestoreGraphicsState()`

- **符号原名**：`__ZN16PostScriptCanvas20RestoreGraphicsStateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000001ec58c	sub	sp, sp, #0x50
00000000001ec590	stp	x22, x21, [sp, #0x20]
00000000001ec594	stp	x20, x19, [sp, #0x30]
00000000001ec598	stp	x29, x30, [sp, #0x40]
00000000001ec59c	add	x29, sp, #0x40
00000000001ec5a0	mov	x19, x0
00000000001ec5a4	add	x0, x0, #0x18
00000000001ec5a8	adrp	x1, 1078 ; 0x622000
00000000001ec5ac	add	x1, x1, #0xda4 ; literal pool for: "grestore"
00000000001ec5b0	mov	w2, #0x8
00000000001ec5b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec5b8	mov	x20, x0
00000000001ec5bc	add	x21, sp, #0x8
00000000001ec5c0	add	x8, sp, #0x8
00000000001ec5c4	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec5c8	ldrb	w8, [sp, #0x1f]
00000000001ec5cc	sxtb	w9, w8
00000000001ec5d0	ldp	x10, x11, [sp, #0x8]
00000000001ec5d4	cmp	w9, #0x0
00000000001ec5d8	csel	x1, x10, x21, lt
00000000001ec5dc	csel	x2, x11, x8, lt
00000000001ec5e0	mov	x0, x20
00000000001ec5e4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec5e8	ldrsb	w8, [sp, #0x1f]
00000000001ec5ec	tbz	w8, #0x1f, 0x1ec5f8
00000000001ec5f0	ldr	x0, [sp, #0x8]
00000000001ec5f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec5f8	add	x20, x19, #0x1d8
00000000001ec5fc	ldr	x8, [x19, #0x1e0]
00000000001ec600	ldr	x9, [x19, #0x1f8]
00000000001ec604	mov	x10, #0xae15
00000000001ec608	movk	x10, #0xe147, lsl #16
00000000001ec60c	movk	x10, #0x147a, lsl #32
00000000001ec610	movk	x10, #0x47ae, lsl #48
00000000001ec614	umulh	x10, x9, x10
00000000001ec618	sub	x11, x9, x10
00000000001ec61c	add	x10, x10, x11, lsr #1
00000000001ec620	lsr	x10, x10, #4
00000000001ec624	ldr	x8, [x8, x10, lsl #3]
00000000001ec628	mov	w11, #0x19
00000000001ec62c	msub	x9, x10, x11, x9
00000000001ec630	mov	w10, #0xa0
00000000001ec634	madd	x21, x9, x10, x8
00000000001ec638	add	x8, x19, #0x138
00000000001ec63c	ldp	q1, q0, [x21]
00000000001ec640	stp	q1, q0, [x8]
00000000001ec644	ldp	q0, q1, [x21, #0x40]
00000000001ec648	ldp	q3, q2, [x21, #0x20]
00000000001ec64c	stp	q0, q1, [x8, #0x40]
00000000001ec650	stp	q3, q2, [x8, #0x20]
00000000001ec654	add	x0, x19, #0x198
00000000001ec658	add	x1, x21, #0x60
00000000001ec65c	bl	0x574894 ; symbol stub for: __ZN8ccMatrixaSERKS_
00000000001ec660	ldrb	w8, [x21, #0x98]
00000000001ec664	strb	w8, [x19, #0x1d0]
00000000001ec668	mov	x0, x20
00000000001ec66c	bl	__ZNSt3__15dequeIN13DrawingCanvas5StateENS_9allocatorIS2_EEE9pop_frontEv
00000000001ec670	ldp	x29, x30, [sp, #0x40]
00000000001ec674	ldp	x20, x19, [sp, #0x30]
00000000001ec678	ldp	x22, x21, [sp, #0x20]
00000000001ec67c	add	sp, sp, #0x50
00000000001ec680	ret
00000000001ec684	mov	x19, x0
00000000001ec688	ldrsb	w8, [sp, #0x1f]
00000000001ec68c	tbz	w8, #0x1f, 0x1ec698
00000000001ec690	ldr	x0, [sp, #0x8]
00000000001ec694	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec698	mov	x0, x19
00000000001ec69c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::SetLineDash(double)`

- **符号原名**：`__ZN16PostScriptCanvas11SetLineDashEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000001ec7d0	sub	sp, sp, #0x50
00000000001ec7d4	stp	d9, d8, [sp, #0x20]
00000000001ec7d8	stp	x20, x19, [sp, #0x30]
00000000001ec7dc	stp	x29, x30, [sp, #0x40]
00000000001ec7e0	add	x29, sp, #0x40
00000000001ec7e4	add	x0, x0, #0x18
00000000001ec7e8	fcmp	d0, #0.0
00000000001ec7ec	b.eq	0x1ec850
00000000001ec7f0	fmov	d8, d0
00000000001ec7f4	adrp	x1, 1065 ; 0x615000
00000000001ec7f8	add	x1, x1, #0x8ff ; literal pool for: "["
00000000001ec7fc	mov	w2, #0x1
00000000001ec800	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec804	fmov	d0, d8
00000000001ec808	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ec80c	adrp	x1, 1078 ; 0x622000
00000000001ec810	add	x1, x1, #0xdbb ; literal pool for: "] 0 setdash"
00000000001ec814	mov	w2, #0xb
00000000001ec818	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec81c	mov	x19, x0
00000000001ec820	add	x20, sp, #0x8
00000000001ec824	add	x8, sp, #0x8
00000000001ec828	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec82c	ldrb	w8, [sp, #0x1f]
00000000001ec830	sxtb	w9, w8
00000000001ec834	ldp	x10, x11, [sp, #0x8]
00000000001ec838	cmp	w9, #0x0
00000000001ec83c	csel	x1, x10, x20, lt
00000000001ec840	csel	x2, x11, x8, lt
00000000001ec844	mov	x0, x19
00000000001ec848	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec84c	b	0x1ec890
00000000001ec850	adrp	x1, 1078 ; 0x622000
00000000001ec854	add	x1, x1, #0xdc7 ; literal pool for: "[] 0 setdash"
00000000001ec858	mov	w2, #0xc
00000000001ec85c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec860	mov	x19, x0
00000000001ec864	add	x20, sp, #0x8
00000000001ec868	add	x8, sp, #0x8
00000000001ec86c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec870	ldrb	w8, [sp, #0x1f]
00000000001ec874	sxtb	w9, w8
00000000001ec878	ldp	x10, x11, [sp, #0x8]
00000000001ec87c	cmp	w9, #0x0
00000000001ec880	csel	x1, x10, x20, lt
00000000001ec884	csel	x2, x11, x8, lt
00000000001ec888	mov	x0, x19
00000000001ec88c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec890	ldrsb	w8, [sp, #0x1f]
00000000001ec894	tbz	w8, #0x1f, 0x1ec8a0
00000000001ec898	ldr	x0, [sp, #0x8]
00000000001ec89c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec8a0	ldp	x29, x30, [sp, #0x40]
00000000001ec8a4	ldp	x20, x19, [sp, #0x30]
00000000001ec8a8	ldp	d9, d8, [sp, #0x20]
00000000001ec8ac	add	sp, sp, #0x50
00000000001ec8b0	ret
00000000001ec8b4	b	0x1ec8b8
00000000001ec8b8	mov	x19, x0
00000000001ec8bc	ldrsb	w8, [sp, #0x1f]
00000000001ec8c0	tbz	w8, #0x1f, 0x1ec8cc
00000000001ec8c4	ldr	x0, [sp, #0x8]
00000000001ec8c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec8cc	mov	x0, x19
00000000001ec8d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::SetSize(unsigned int, unsigned int)`

- **符号原名**：`__ZN16PostScriptCanvas7SetSizeEjj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000001ec350	sub	sp, sp, #0x60
00000000001ec354	stp	x20, x19, [sp, #0x40]
00000000001ec358	stp	x29, x30, [sp, #0x50]
00000000001ec35c	add	x29, sp, #0x50
00000000001ec360	mov	x19, x0
00000000001ec364	str	w1, [x0, #0x120]
00000000001ec368	str	w2, [x0, #0x124]
00000000001ec36c	add	x0, sp, #0x8
00000000001ec370	mov	w1, #0x3
00000000001ec374	mov	w2, #0x3
00000000001ec378	bl	0x574888 ; symbol stub for: __ZN8ccMatrixC1Eii
00000000001ec37c	ldr	x8, [sp, #0x10]
00000000001ec380	adrp	x9, 924 ; 0x588000
00000000001ec384	ldr	q0, [x9, #0xd70]
00000000001ec388	str	q0, [x8]
00000000001ec38c	ldrsw	x9, [sp, #0x2c]
00000000001ec390	lsl	x10, x9, #3
00000000001ec394	adrp	x11, 932 ; 0x590000
00000000001ec398	ldr	q0, [x11, #0x600]
00000000001ec39c	str	q0, [x8, x10]
00000000001ec3a0	ldr	s0, [x19, #0x124]
00000000001ec3a4	ucvtf	d0, d0
00000000001ec3a8	add	w10, w9, #0x2
00000000001ec3ac	str	d0, [x8, w10, sxtw #3]
00000000001ec3b0	lsl	w9, w9, #1
00000000001ec3b4	add	w9, w9, #0x2
00000000001ec3b8	mov	x10, #0x3ff0000000000000
00000000001ec3bc	str	x10, [x8, w9, sxtw #3]
00000000001ec3c0	add	x0, x19, #0x198
00000000001ec3c4	add	x1, sp, #0x8
00000000001ec3c8	bl	0x574894 ; symbol stub for: __ZN8ccMatrixaSERKS_
00000000001ec3cc	adrp	x8, 1175 ; 0x683000
00000000001ec3d0	add	x8, x8, #0xc48
00000000001ec3d4	add	x8, x8, #0x10
00000000001ec3d8	str	x8, [sp, #0x8]
00000000001ec3dc	ldr	x0, [sp, #0x10]
00000000001ec3e0	cbz	x0, 0x1ec3ec
00000000001ec3e4	str	x0, [sp, #0x18]
00000000001ec3e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec3ec	ldp	x29, x30, [sp, #0x50]
00000000001ec3f0	ldp	x20, x19, [sp, #0x40]
00000000001ec3f4	add	sp, sp, #0x60
00000000001ec3f8	ret
00000000001ec3fc	mov	x19, x0
00000000001ec400	adrp	x8, 1175 ; 0x683000
00000000001ec404	add	x8, x8, #0xc48
00000000001ec408	add	x8, x8, #0x10
00000000001ec40c	str	x8, [sp, #0x8]
00000000001ec410	ldr	x0, [sp, #0x10]
00000000001ec414	cbz	x0, 0x1ec420
00000000001ec418	str	x0, [sp, #0x18]
00000000001ec41c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec420	mov	x0, x19
00000000001ec424	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::~PostScriptCanvas()`

- **符号原名**：`__ZN16PostScriptCanvasD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000001f189c	stp	x22, x21, [sp, #-0x30]!
00000000001f18a0	stp	x20, x19, [sp, #0x10]
00000000001f18a4	stp	x29, x30, [sp, #0x20]
00000000001f18a8	add	x29, sp, #0x20
00000000001f18ac	mov	x19, x0
00000000001f18b0	adrp	x8, 1185 ; 0x692000
00000000001f18b4	add	x8, x8, #0xc30
00000000001f18b8	str	x8, [x0]
00000000001f18bc	add	x0, x0, #0x208
00000000001f18c0	ldr	x1, [x19, #0x210]
00000000001f18c4	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000001f18c8	add	x0, x19, #0x1d8
00000000001f18cc	bl	__ZNSt3__15dequeIN13DrawingCanvas5StateENS_9allocatorIS2_EEED2B8ue170006Ev
00000000001f18d0	adrp	x8, 1170 ; 0x683000
00000000001f18d4	add	x8, x8, #0xc48
00000000001f18d8	add	x8, x8, #0x10
00000000001f18dc	str	x8, [x19, #0x198]
00000000001f18e0	ldr	x0, [x19, #0x1a0]
00000000001f18e4	cbz	x0, 0x1f18f0
00000000001f18e8	str	x0, [x19, #0x1a8]
00000000001f18ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f18f0	adrp	x22, 1161 ; 0x67a000
00000000001f18f4	ldr	x22, [x22, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001f18f8	ldr	x8, [x22]
00000000001f18fc	mov	x20, x19
00000000001f1900	str	x8, [x20, #0x8]!
00000000001f1904	ldur	x8, [x8, #-0x18]
00000000001f1908	ldp	x9, x10, [x22, #0x40]
00000000001f190c	str	x9, [x20, x8]
00000000001f1910	adrp	x8, 1161 ; 0x67a000
00000000001f1914	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001f1918	add	x8, x8, #0x10
00000000001f191c	mov	x21, x19
00000000001f1920	str	x8, [x21, #0x20]!
00000000001f1924	stur	x10, [x21, #-0x8]
00000000001f1928	ldrsb	w8, [x21, #0x57]
00000000001f192c	tbz	w8, #0x1f, 0x1f1938
00000000001f1930	ldr	x0, [x19, #0x60]
00000000001f1934	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f1938	mov	x0, x21
00000000001f193c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001f1940	add	x1, x22, #0x8
00000000001f1944	mov	x0, x20
00000000001f1948	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000001f194c	add	x0, x19, #0x88
00000000001f1950	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001f1954	mov	x0, x19
00000000001f1958	ldp	x29, x30, [sp, #0x20]
00000000001f195c	ldp	x20, x19, [sp, #0x10]
00000000001f1960	ldp	x22, x21, [sp], #0x30
00000000001f1964	b	__ZN13DrawingCanvasD2Ev
```

### `PostScriptCanvas::AddLineToPoint(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas14AddLineToPointERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000001eedac	sub	sp, sp, #0x40
00000000001eedb0	stp	x20, x19, [sp, #0x20]
00000000001eedb4	stp	x29, x30, [sp, #0x30]
00000000001eedb8	add	x29, sp, #0x30
00000000001eedbc	mov	x19, x1
00000000001eedc0	add	x0, x0, #0x18
00000000001eedc4	ldr	d0, [x1]
00000000001eedc8	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eedcc	adrp	x1, 1063 ; 0x615000
00000000001eedd0	add	x1, x1, #0x774 ; literal pool for: " "
00000000001eedd4	mov	w2, #0x1
00000000001eedd8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeddc	ldr	d0, [x19, #0x8]
00000000001eede0	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eede4	adrp	x1, 1076 ; 0x622000
00000000001eede8	add	x1, x1, #0xe54 ; literal pool for: " lineto"
00000000001eedec	mov	w2, #0x7
00000000001eedf0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eedf4	mov	x19, x0
00000000001eedf8	add	x20, sp, #0x8
00000000001eedfc	add	x8, sp, #0x8
00000000001eee00	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001eee04	ldrb	w8, [sp, #0x1f]
00000000001eee08	sxtb	w9, w8
00000000001eee0c	ldp	x10, x11, [sp, #0x8]
00000000001eee10	cmp	w9, #0x0
00000000001eee14	csel	x1, x10, x20, lt
00000000001eee18	csel	x2, x11, x8, lt
00000000001eee1c	mov	x0, x19
00000000001eee20	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eee24	ldrsb	w8, [sp, #0x1f]
00000000001eee28	tbz	w8, #0x1f, 0x1eee34
00000000001eee2c	ldr	x0, [sp, #0x8]
00000000001eee30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001eee34	ldp	x29, x30, [sp, #0x30]
00000000001eee38	ldp	x20, x19, [sp, #0x20]
00000000001eee3c	add	sp, sp, #0x40
00000000001eee40	ret
00000000001eee44	mov	x19, x0
00000000001eee48	ldrsb	w8, [sp, #0x1f]
00000000001eee4c	tbz	w8, #0x1f, 0x1eee58
00000000001eee50	ldr	x0, [sp, #0x8]
00000000001eee54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001eee58	mov	x0, x19
00000000001eee5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::MoveToPoint(cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN16PostScriptCanvas11MoveToPointERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000001eef78	sub	sp, sp, #0x40
00000000001eef7c	stp	x20, x19, [sp, #0x20]
00000000001eef80	stp	x29, x30, [sp, #0x30]
00000000001eef84	add	x29, sp, #0x30
00000000001eef88	mov	x19, x1
00000000001eef8c	add	x0, x0, #0x18
00000000001eef90	ldr	d0, [x1]
00000000001eef94	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eef98	adrp	x1, 1063 ; 0x615000
00000000001eef9c	add	x1, x1, #0x774 ; literal pool for: " "
00000000001eefa0	mov	w2, #0x1
00000000001eefa4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eefa8	ldr	d0, [x19, #0x8]
00000000001eefac	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001eefb0	adrp	x1, 1076 ; 0x622000
00000000001eefb4	add	x1, x1, #0xe4c ; literal pool for: " moveto"
00000000001eefb8	mov	w2, #0x7
00000000001eefbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eefc0	mov	x19, x0
00000000001eefc4	add	x20, sp, #0x8
00000000001eefc8	add	x8, sp, #0x8
00000000001eefcc	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001eefd0	ldrb	w8, [sp, #0x1f]
00000000001eefd4	sxtb	w9, w8
00000000001eefd8	ldp	x10, x11, [sp, #0x8]
00000000001eefdc	cmp	w9, #0x0
00000000001eefe0	csel	x1, x10, x20, lt
00000000001eefe4	csel	x2, x11, x8, lt
00000000001eefe8	mov	x0, x19
00000000001eefec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001eeff0	ldrsb	w8, [sp, #0x1f]
00000000001eeff4	tbz	w8, #0x1f, 0x1ef000
00000000001eeff8	ldr	x0, [sp, #0x8]
00000000001eeffc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef000	ldp	x29, x30, [sp, #0x30]
00000000001ef004	ldp	x20, x19, [sp, #0x20]
00000000001ef008	add	sp, sp, #0x40
00000000001ef00c	ret
00000000001ef010	mov	x19, x0
00000000001ef014	ldrsb	w8, [sp, #0x1f]
00000000001ef018	tbz	w8, #0x1f, 0x1ef024
00000000001ef01c	ldr	x0, [sp, #0x8]
00000000001ef020	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef024	mov	x0, x19
00000000001ef028	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::SaveGraphicsState()`

- **符号原名**：`__ZN16PostScriptCanvas17SaveGraphicsStateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000001ec438	sub	sp, sp, #0x50
00000000001ec43c	stp	x22, x21, [sp, #0x20]
00000000001ec440	stp	x20, x19, [sp, #0x30]
00000000001ec444	stp	x29, x30, [sp, #0x40]
00000000001ec448	add	x29, sp, #0x40
00000000001ec44c	mov	x19, x0
00000000001ec450	add	x0, x0, #0x18
00000000001ec454	adrp	x1, 1078 ; 0x622000
00000000001ec458	add	x1, x1, #0xd9e ; literal pool for: "gsave"
00000000001ec45c	mov	w2, #0x5
00000000001ec460	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec464	mov	x20, x0
00000000001ec468	add	x21, sp, #0x8
00000000001ec46c	add	x8, sp, #0x8
00000000001ec470	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec474	ldrb	w8, [sp, #0x1f]
00000000001ec478	sxtb	w9, w8
00000000001ec47c	ldp	x10, x11, [sp, #0x8]
00000000001ec480	cmp	w9, #0x0
00000000001ec484	csel	x1, x10, x21, lt
00000000001ec488	csel	x2, x11, x8, lt
00000000001ec48c	mov	x0, x20
00000000001ec490	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec494	ldrsb	w8, [sp, #0x1f]
00000000001ec498	tbz	w8, #0x1f, 0x1ec4a4
00000000001ec49c	ldr	x0, [sp, #0x8]
00000000001ec4a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec4a4	add	x0, x19, #0x1d8
00000000001ec4a8	add	x1, x19, #0x138
00000000001ec4ac	bl	__ZNSt3__15dequeIN13DrawingCanvas5StateENS_9allocatorIS2_EEE10push_frontERKS2_
00000000001ec4b0	ldp	x29, x30, [sp, #0x40]
00000000001ec4b4	ldp	x20, x19, [sp, #0x30]
00000000001ec4b8	ldp	x22, x21, [sp, #0x20]
00000000001ec4bc	add	sp, sp, #0x50
00000000001ec4c0	ret
00000000001ec4c4	mov	x19, x0
00000000001ec4c8	ldrsb	w8, [sp, #0x1f]
00000000001ec4cc	tbz	w8, #0x1f, 0x1ec4d8
00000000001ec4d0	ldr	x0, [sp, #0x8]
00000000001ec4d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec4d8	mov	x0, x19
00000000001ec4dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::PostScriptCanvas()`

- **符号原名**：`__ZN16PostScriptCanvasC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000001ebb14	stp	x22, x21, [sp, #-0x30]!
00000000001ebb18	stp	x20, x19, [sp, #0x10]
00000000001ebb1c	stp	x29, x30, [sp, #0x20]
00000000001ebb20	add	x29, sp, #0x20
00000000001ebb24	mov	x19, x0
00000000001ebb28	bl	__ZN13DrawingCanvasC2Ev
00000000001ebb2c	adrp	x8, 1191 ; 0x692000
00000000001ebb30	add	x8, x8, #0xc30
00000000001ebb34	mov	x20, x0
00000000001ebb38	str	x8, [x20], #0x8
00000000001ebb3c	mov	x0, x20
00000000001ebb40	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001ebb44	mov	w8, #0x12c
00000000001ebb48	stp	xzr, x8, [x19, #0x120]
00000000001ebb4c	mov	w8, #0x2
00000000001ebb50	str	w8, [x19, #0x130]
00000000001ebb54	add	x0, x19, #0x138
00000000001ebb58	bl	__ZN13DrawingCanvas5StateC1Ev
00000000001ebb5c	add	x8, x19, #0x1d8
00000000001ebb60	movi.2d	v0, #0000000000000000
00000000001ebb64	stp	q0, q0, [x8, #0x10]
00000000001ebb68	str	q0, [x8]
00000000001ebb6c	add	x8, x19, #0x210
00000000001ebb70	str	xzr, [x19, #0x218]
00000000001ebb74	str	xzr, [x19, #0x210]
00000000001ebb78	str	x8, [x19, #0x208]
00000000001ebb7c	mov	x0, x19
00000000001ebb80	ldp	x29, x30, [sp, #0x20]
00000000001ebb84	ldp	x20, x19, [sp, #0x10]
00000000001ebb88	ldp	x22, x21, [sp], #0x30
00000000001ebb8c	ret
00000000001ebb90	mov	x21, x0
00000000001ebb94	mov	x0, x20
00000000001ebb98	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001ebb9c	b	0x1ebba4
00000000001ebba0	mov	x21, x0
00000000001ebba4	mov	x0, x19
00000000001ebba8	bl	__ZN13DrawingCanvasD2Ev
00000000001ebbac	mov	x0, x21
00000000001ebbb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::SetLineWidth(double)`

- **符号原名**：`__ZN16PostScriptCanvas12SetLineWidthEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000001ec73c	sub	sp, sp, #0x40
00000000001ec740	stp	x20, x19, [sp, #0x20]
00000000001ec744	stp	x29, x30, [sp, #0x30]
00000000001ec748	add	x29, sp, #0x30
00000000001ec74c	add	x0, x0, #0x18
00000000001ec750	bl	0x5756bc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000001ec754	adrp	x1, 1078 ; 0x622000
00000000001ec758	add	x1, x1, #0xdad ; literal pool for: " setlinewidth"
00000000001ec75c	mov	w2, #0xd
00000000001ec760	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec764	mov	x19, x0
00000000001ec768	add	x20, sp, #0x8
00000000001ec76c	add	x8, sp, #0x8
00000000001ec770	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ec774	ldrb	w8, [sp, #0x1f]
00000000001ec778	sxtb	w9, w8
00000000001ec77c	ldp	x10, x11, [sp, #0x8]
00000000001ec780	cmp	w9, #0x0
00000000001ec784	csel	x1, x10, x20, lt
00000000001ec788	csel	x2, x11, x8, lt
00000000001ec78c	mov	x0, x19
00000000001ec790	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ec794	ldrsb	w8, [sp, #0x1f]
00000000001ec798	tbz	w8, #0x1f, 0x1ec7a4
00000000001ec79c	ldr	x0, [sp, #0x8]
00000000001ec7a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec7a4	ldp	x29, x30, [sp, #0x30]
00000000001ec7a8	ldp	x20, x19, [sp, #0x20]
00000000001ec7ac	add	sp, sp, #0x40
00000000001ec7b0	ret
00000000001ec7b4	mov	x19, x0
00000000001ec7b8	ldrsb	w8, [sp, #0x1f]
00000000001ec7bc	tbz	w8, #0x1f, 0x1ec7c8
00000000001ec7c0	ldr	x0, [sp, #0x8]
00000000001ec7c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ec7c8	mov	x0, x19
00000000001ec7cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::BeginPath()`

- **符号原名**：`__ZN16PostScriptCanvas9BeginPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001edea0	sub	sp, sp, #0x40
00000000001edea4	stp	x20, x19, [sp, #0x20]
00000000001edea8	stp	x29, x30, [sp, #0x30]
00000000001edeac	add	x29, sp, #0x30
00000000001edeb0	add	x0, x0, #0x18
00000000001edeb4	adrp	x1, 1077 ; 0x622000
00000000001edeb8	add	x1, x1, #0xe3a ; literal pool for: "newpath"
00000000001edebc	mov	w2, #0x7
00000000001edec0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001edec4	mov	x19, x0
00000000001edec8	add	x20, sp, #0x8
00000000001edecc	add	x8, sp, #0x8
00000000001eded0	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001eded4	ldrb	w8, [sp, #0x1f]
00000000001eded8	sxtb	w9, w8
00000000001ededc	ldp	x10, x11, [sp, #0x8]
00000000001edee0	cmp	w9, #0x0
00000000001edee4	csel	x1, x10, x20, lt
00000000001edee8	csel	x2, x11, x8, lt
00000000001edeec	mov	x0, x19
00000000001edef0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001edef4	ldrsb	w8, [sp, #0x1f]
00000000001edef8	tbz	w8, #0x1f, 0x1edf04
00000000001edefc	ldr	x0, [sp, #0x8]
00000000001edf00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001edf04	ldp	x29, x30, [sp, #0x30]
00000000001edf08	ldp	x20, x19, [sp, #0x20]
00000000001edf0c	add	sp, sp, #0x40
00000000001edf10	ret
00000000001edf14	mov	x19, x0
00000000001edf18	ldrsb	w8, [sp, #0x1f]
00000000001edf1c	tbz	w8, #0x1f, 0x1edf28
00000000001edf20	ldr	x0, [sp, #0x8]
00000000001edf24	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001edf28	mov	x0, x19
00000000001edf2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::ClosePath()`

- **符号原名**：`__ZN16PostScriptCanvas9ClosePathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001edf30	sub	sp, sp, #0x40
00000000001edf34	stp	x20, x19, [sp, #0x20]
00000000001edf38	stp	x29, x30, [sp, #0x30]
00000000001edf3c	add	x29, sp, #0x30
00000000001edf40	add	x0, x0, #0x18
00000000001edf44	adrp	x1, 1077 ; 0x622000
00000000001edf48	add	x1, x1, #0xe42 ; literal pool for: "closepath"
00000000001edf4c	mov	w2, #0x9
00000000001edf50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001edf54	mov	x19, x0
00000000001edf58	add	x20, sp, #0x8
00000000001edf5c	add	x8, sp, #0x8
00000000001edf60	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001edf64	ldrb	w8, [sp, #0x1f]
00000000001edf68	sxtb	w9, w8
00000000001edf6c	ldp	x10, x11, [sp, #0x8]
00000000001edf70	cmp	w9, #0x0
00000000001edf74	csel	x1, x10, x20, lt
00000000001edf78	csel	x2, x11, x8, lt
00000000001edf7c	mov	x0, x19
00000000001edf80	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001edf84	ldrsb	w8, [sp, #0x1f]
00000000001edf88	tbz	w8, #0x1f, 0x1edf94
00000000001edf8c	ldr	x0, [sp, #0x8]
00000000001edf90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001edf94	ldp	x29, x30, [sp, #0x30]
00000000001edf98	ldp	x20, x19, [sp, #0x20]
00000000001edf9c	add	sp, sp, #0x40
00000000001edfa0	ret
00000000001edfa4	mov	x19, x0
00000000001edfa8	ldrsb	w8, [sp, #0x1f]
00000000001edfac	tbz	w8, #0x1f, 0x1edfb8
00000000001edfb0	ldr	x0, [sp, #0x8]
00000000001edfb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001edfb8	mov	x0, x19
00000000001edfbc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::StrokePath()`

- **符号原名**：`__ZN16PostScriptCanvas10StrokePathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001ef02c	sub	sp, sp, #0x40
00000000001ef030	stp	x20, x19, [sp, #0x20]
00000000001ef034	stp	x29, x30, [sp, #0x30]
00000000001ef038	add	x29, sp, #0x30
00000000001ef03c	add	x0, x0, #0x18
00000000001ef040	adrp	x1, 1069 ; 0x61c000
00000000001ef044	add	x1, x1, #0x48a ; literal pool for: "stroke"
00000000001ef048	mov	w2, #0x6
00000000001ef04c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef050	mov	x19, x0
00000000001ef054	add	x20, sp, #0x8
00000000001ef058	add	x8, sp, #0x8
00000000001ef05c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ef060	ldrb	w8, [sp, #0x1f]
00000000001ef064	sxtb	w9, w8
00000000001ef068	ldp	x10, x11, [sp, #0x8]
00000000001ef06c	cmp	w9, #0x0
00000000001ef070	csel	x1, x10, x20, lt
00000000001ef074	csel	x2, x11, x8, lt
00000000001ef078	mov	x0, x19
00000000001ef07c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef080	ldrsb	w8, [sp, #0x1f]
00000000001ef084	tbz	w8, #0x1f, 0x1ef090
00000000001ef088	ldr	x0, [sp, #0x8]
00000000001ef08c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef090	ldp	x29, x30, [sp, #0x30]
00000000001ef094	ldp	x20, x19, [sp, #0x20]
00000000001ef098	add	sp, sp, #0x40
00000000001ef09c	ret
00000000001ef0a0	mov	x19, x0
00000000001ef0a4	ldrsb	w8, [sp, #0x1f]
00000000001ef0a8	tbz	w8, #0x1f, 0x1ef0b4
00000000001ef0ac	ldr	x0, [sp, #0x8]
00000000001ef0b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef0b4	mov	x0, x19
00000000001ef0b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::FillPath()`

- **符号原名**：`__ZN16PostScriptCanvas8FillPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001ef0bc	sub	sp, sp, #0x40
00000000001ef0c0	stp	x20, x19, [sp, #0x20]
00000000001ef0c4	stp	x29, x30, [sp, #0x30]
00000000001ef0c8	add	x29, sp, #0x30
00000000001ef0cc	add	x0, x0, #0x18
00000000001ef0d0	adrp	x1, 1069 ; 0x61c000
00000000001ef0d4	add	x1, x1, #0x49e ; literal pool for: "fill"
00000000001ef0d8	mov	w2, #0x4
00000000001ef0dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef0e0	mov	x19, x0
00000000001ef0e4	add	x20, sp, #0x8
00000000001ef0e8	add	x8, sp, #0x8
00000000001ef0ec	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ef0f0	ldrb	w8, [sp, #0x1f]
00000000001ef0f4	sxtb	w9, w8
00000000001ef0f8	ldp	x10, x11, [sp, #0x8]
00000000001ef0fc	cmp	w9, #0x0
00000000001ef100	csel	x1, x10, x20, lt
00000000001ef104	csel	x2, x11, x8, lt
00000000001ef108	mov	x0, x19
00000000001ef10c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef110	ldrsb	w8, [sp, #0x1f]
00000000001ef114	tbz	w8, #0x1f, 0x1ef120
00000000001ef118	ldr	x0, [sp, #0x8]
00000000001ef11c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef120	ldp	x29, x30, [sp, #0x30]
00000000001ef124	ldp	x20, x19, [sp, #0x20]
00000000001ef128	add	sp, sp, #0x40
00000000001ef12c	ret
00000000001ef130	mov	x19, x0
00000000001ef134	ldrsb	w8, [sp, #0x1f]
00000000001ef138	tbz	w8, #0x1f, 0x1ef144
00000000001ef13c	ldr	x0, [sp, #0x8]
00000000001ef140	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef144	mov	x0, x19
00000000001ef148	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::Clip()`

- **符号原名**：`__ZN16PostScriptCanvas4ClipEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001ef14c	sub	sp, sp, #0x40
00000000001ef150	stp	x20, x19, [sp, #0x20]
00000000001ef154	stp	x29, x30, [sp, #0x30]
00000000001ef158	add	x29, sp, #0x30
00000000001ef15c	add	x0, x0, #0x18
00000000001ef160	adrp	x1, 1075 ; 0x622000
00000000001ef164	add	x1, x1, #0xf05 ; literal pool for: "clip"
00000000001ef168	mov	w2, #0x4
00000000001ef16c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef170	mov	x19, x0
00000000001ef174	add	x20, sp, #0x8
00000000001ef178	add	x8, sp, #0x8
00000000001ef17c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ef180	ldrb	w8, [sp, #0x1f]
00000000001ef184	sxtb	w9, w8
00000000001ef188	ldp	x10, x11, [sp, #0x8]
00000000001ef18c	cmp	w9, #0x0
00000000001ef190	csel	x1, x10, x20, lt
00000000001ef194	csel	x2, x11, x8, lt
00000000001ef198	mov	x0, x19
00000000001ef19c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef1a0	ldrsb	w8, [sp, #0x1f]
00000000001ef1a4	tbz	w8, #0x1f, 0x1ef1b0
00000000001ef1a8	ldr	x0, [sp, #0x8]
00000000001ef1ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef1b0	ldp	x29, x30, [sp, #0x30]
00000000001ef1b4	ldp	x20, x19, [sp, #0x20]
00000000001ef1b8	add	sp, sp, #0x40
00000000001ef1bc	ret
00000000001ef1c0	mov	x19, x0
00000000001ef1c4	ldrsb	w8, [sp, #0x1f]
00000000001ef1c8	tbz	w8, #0x1f, 0x1ef1d4
00000000001ef1cc	ldr	x0, [sp, #0x8]
00000000001ef1d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef1d4	mov	x0, x19
00000000001ef1d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::EvenOddClip()`

- **符号原名**：`__ZN16PostScriptCanvas11EvenOddClipEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000001ef1dc	sub	sp, sp, #0x40
00000000001ef1e0	stp	x20, x19, [sp, #0x20]
00000000001ef1e4	stp	x29, x30, [sp, #0x30]
00000000001ef1e8	add	x29, sp, #0x30
00000000001ef1ec	add	x0, x0, #0x18
00000000001ef1f0	adrp	x1, 1075 ; 0x622000
00000000001ef1f4	add	x1, x1, #0xf0a ; literal pool for: "eoclip"
00000000001ef1f8	mov	w2, #0x6
00000000001ef1fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef200	mov	x19, x0
00000000001ef204	add	x20, sp, #0x8
00000000001ef208	add	x8, sp, #0x8
00000000001ef20c	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
00000000001ef210	ldrb	w8, [sp, #0x1f]
00000000001ef214	sxtb	w9, w8
00000000001ef218	ldp	x10, x11, [sp, #0x8]
00000000001ef21c	cmp	w9, #0x0
00000000001ef220	csel	x1, x10, x20, lt
00000000001ef224	csel	x2, x11, x8, lt
00000000001ef228	mov	x0, x19
00000000001ef22c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001ef230	ldrsb	w8, [sp, #0x1f]
00000000001ef234	tbz	w8, #0x1f, 0x1ef240
00000000001ef238	ldr	x0, [sp, #0x8]
00000000001ef23c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef240	ldp	x29, x30, [sp, #0x30]
00000000001ef244	ldp	x20, x19, [sp, #0x20]
00000000001ef248	add	sp, sp, #0x40
00000000001ef24c	ret
00000000001ef250	mov	x19, x0
00000000001ef254	ldrsb	w8, [sp, #0x1f]
00000000001ef258	tbz	w8, #0x1f, 0x1ef264
00000000001ef25c	ldr	x0, [sp, #0x8]
00000000001ef260	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ef264	mov	x0, x19
00000000001ef268	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::Clear()`

- **符号原名**：`__ZN16PostScriptCanvas5ClearEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000001ede2c	sub	sp, sp, #0x40
00000000001ede30	stp	x20, x19, [sp, #0x20]
00000000001ede34	stp	x29, x30, [sp, #0x30]
00000000001ede38	add	x29, sp, #0x30
00000000001ede3c	mov	x19, x0
00000000001ede40	adrp	x1, 1063 ; 0x614000
00000000001ede44	add	x1, x1, #0xcff ; literal pool for: ""
00000000001ede48	add	x0, sp, #0x8
00000000001ede4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ede50	add	x0, x19, #0x60
00000000001ede54	add	x1, sp, #0x8
00000000001ede58	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001ede5c	add	x0, x19, #0x20
00000000001ede60	bl	__ZNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE15__init_buf_ptrsB8ue170006Ev
00000000001ede64	ldrsb	w8, [sp, #0x1f]
00000000001ede68	tbz	w8, #0x1f, 0x1ede74
00000000001ede6c	ldr	x0, [sp, #0x8]
00000000001ede70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ede74	ldp	x29, x30, [sp, #0x30]
00000000001ede78	ldp	x20, x19, [sp, #0x20]
00000000001ede7c	add	sp, sp, #0x40
00000000001ede80	ret
00000000001ede84	mov	x19, x0
00000000001ede88	ldrsb	w8, [sp, #0x1f]
00000000001ede8c	tbz	w8, #0x1f, 0x1ede98
00000000001ede90	ldr	x0, [sp, #0x8]
00000000001ede94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001ede98	mov	x0, x19
00000000001ede9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `PostScriptCanvas::SetShadow(double, CDColor const&)`

- **符号原名**：`__ZN16PostScriptCanvas9SetShadowEdRK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001efa08	stp	d9, d8, [sp, #-0x30]!
00000000001efa0c	stp	x20, x19, [sp, #0x10]
00000000001efa10	stp	x29, x30, [sp, #0x20]
00000000001efa14	add	x29, sp, #0x20
00000000001efa18	mov	x19, x1
00000000001efa1c	fmov	d8, d0
00000000001efa20	mov	x20, x0
00000000001efa24	ldr	d0, [x0, #0x180]
00000000001efa28	fcmp	d0, d8
00000000001efa2c	b.ne	0x1efa40
00000000001efa30	add	x1, x20, #0x188
00000000001efa34	mov	x0, x19
00000000001efa38	bl	__ZNK7CDColoreqERKS_
00000000001efa3c	tbnz	w0, #0x0, 0x1efa50
00000000001efa40	str	d8, [x20, #0x180]
00000000001efa44	add	x8, x20, #0x188
00000000001efa48	ldr	q0, [x19]
00000000001efa4c	str	q0, [x8]
00000000001efa50	ldp	x29, x30, [sp, #0x20]
00000000001efa54	ldp	x20, x19, [sp, #0x10]
00000000001efa58	ldp	d9, d8, [sp], #0x30
00000000001efa5c	ret
```

### `PostScriptCanvas::~PostScriptCanvas()`

- **符号原名**：`__ZN16PostScriptCanvasD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000001f1108	stp	x29, x30, [sp, #-0x10]!
00000000001f110c	mov	x29, sp
00000000001f1110	bl	__ZN16PostScriptCanvasD2Ev
00000000001f1114	ldp	x29, x30, [sp], #0x10
00000000001f1118	b	0x5759a4 ; symbol stub for: __ZdlPv
```

