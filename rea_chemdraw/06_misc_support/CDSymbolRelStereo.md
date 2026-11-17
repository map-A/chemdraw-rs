# 类反汇编规范：`CDSymbolRelStereo`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：16

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDSymbolRelStereo::Near(cs::PointTemplate3D<double> const&) const` | 38 | Complex |
| `CDSymbolRelStereo::HighlightError(ObjectHighlighterBase const&) const` | 18 | Medium |
| `CDSymbolRelStereo::~CDSymbolRelStereo()` | 32 | Medium |
| `CDSymbolRelStereo::~CDSymbolRelStereo()` | 1 | Trivial/Inline |
| `CDSymbolRelStereo::~CDSymbolRelStereo()` | 5 | Medium |
| `CDSymbolRelStereo::ValidSetting(CDXDatumID) const` | 13 | Medium |
| `CDSymbolRelStereo::SetText(CDText*)` | 18 | Medium |
| `CDSymbolRelStereo::Validate() const` | 337 | Complex |
| `CDSymbolRelStereo::UpdateAbsoluteText() const` | 124 | Complex |
| `CDSymbolRelStereo::DrawGraphic(CwPortBase&) const` | 25 | Medium |
| `CDSymbolRelStereo::DrawNonGraphic(CwPortBase&) const` | 15 | Medium |
| `CDSymbolRelStereo::WillDrawWithNonGraphic() const` | 2 | Trivial/Inline |
| `CDSymbolRelStereo::GetFrameType() const` | 2 | Trivial/Inline |
| `CDSymbolRelStereo::GetText() const` | 2 | Trivial/Inline |
| `CDSymbolRelStereo::SetFrame(CDXFrameType) const` | 2 | Trivial/Inline |
| `CDSymbolRelStereo::IsRelStereo() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDSymbolRelStereo::Validate() const`

- **符号原名**：`__ZNK17CDSymbolRelStereo8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：337 行

```asm
000000000009c914	sub	sp, sp, #0xd0
000000000009c918	stp	d9, d8, [sp, #0x80]
000000000009c91c	stp	x24, x23, [sp, #0x90]
000000000009c920	stp	x22, x21, [sp, #0xa0]
000000000009c924	stp	x20, x19, [sp, #0xb0]
000000000009c928	stp	x29, x30, [sp, #0xc0]
000000000009c92c	add	x29, sp, #0xc0
000000000009c930	mov	x19, x0
000000000009c934	ldrb	w8, [x0, #0x39]
000000000009c938	cbnz	w8, 0x9cda8
000000000009c93c	ldr	d0, [x19, #0x138]
000000000009c940	mov	x23, x19
000000000009c944	str	d0, [x23, #0xf8]!
000000000009c948	ldr	d1, [x23, #0x38]
000000000009c94c	stp	d1, d0, [x23, #0x8]
000000000009c950	str	d1, [x23, #0x18]
000000000009c954	ldur	x8, [x23, #-0x88]
000000000009c958	ldr	x1, [x8, #0x8]
000000000009c95c	sub	x0, x29, #0x50
000000000009c960	bl	__ZN12UndoDisablerC1EP12DocumentBase
000000000009c964	ldr	x0, [x23, #0x50]
000000000009c968	cbnz	x0, 0x9cacc
000000000009c96c	adrp	x21, 1648 ; 0x70c000
000000000009c970	add	x21, x21, #0x768
000000000009c974	ldrh	w8, [x21]
000000000009c978	add	w8, w8, #0x1
000000000009c97c	strh	w8, [x21]
000000000009c980	mov	w0, #0x210
000000000009c984	bl	0x5759bc ; symbol stub for: __Znwm
000000000009c988	mov	x20, x0
000000000009c98c	ldr	x1, [x19, #0x70]
000000000009c990	bl	__ZN6CDTextC1EP4Page
000000000009c994	ldr	x8, [x19]
000000000009c998	ldr	x8, [x8, #0x460]
000000000009c99c	mov	x0, x19
000000000009c9a0	mov	x1, x20
000000000009c9a4	blr	x8
000000000009c9a8	ldr	x22, [x19, #0x148]
000000000009c9ac	str	wzr, [sp, #0x40]
000000000009c9b0	str	xzr, [sp, #0x48]
000000000009c9b4	strb	wzr, [sp, #0x50]
000000000009c9b8	add	x8, sp, #0x40
000000000009c9bc	add	x20, x8, #0x14
000000000009c9c0	mov	x0, x20
000000000009c9c4	mov	w1, #0x3
000000000009c9c8	bl	__ZN7CDColorC1E11ColorMethod
000000000009c9cc	ldp	x24, x8, [x22, #0x110]
000000000009c9d0	cmp	x24, x8
000000000009c9d4	b.hs	0x9ca00
000000000009c9d8	ldr	q0, [sp, #0x40]
000000000009c9dc	ldrb	w8, [sp, #0x50]
000000000009c9e0	strb	w8, [x24, #0x10]
000000000009c9e4	str	q0, [x24]
000000000009c9e8	add	x0, x24, #0x14
000000000009c9ec	mov	x1, x20
000000000009c9f0	bl	__ZN7CDColorC1ERKS_
000000000009c9f4	add	x8, x24, #0x28
000000000009c9f8	str	x8, [x22, #0x110]
000000000009c9fc	b	0x9ca0c
000000000009ca00	add	x0, x22, #0x108
000000000009ca04	add	x1, sp, #0x40
000000000009ca08	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
000000000009ca0c	ldr	w8, [x19, #0xf0]
000000000009ca10	cmp	w8, #0xb
000000000009ca14	b.eq	0x9ca50
000000000009ca18	cmp	w8, #0xa
000000000009ca1c	b.ne	0x9ca80
000000000009ca20	ldr	x20, [x19, #0x148]
000000000009ca24	adrp	x1, 1402 ; 0x616000
000000000009ca28	add	x1, x1, #0xfb1 ; literal pool for: "Rac"
000000000009ca2c	add	x0, sp, #0x40
000000000009ca30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009ca34	ldr	x8, [x20]
000000000009ca38	ldr	x8, [x8, #0x480]
000000000009ca3c	add	x1, sp, #0x40
000000000009ca40	mov	x0, x20
000000000009ca44	mov	w2, #0x0
000000000009ca48	blr	x8
000000000009ca4c	b	0x9caac
000000000009ca50	ldr	x20, [x19, #0x148]
000000000009ca54	adrp	x1, 1402 ; 0x616000
000000000009ca58	add	x1, x1, #0xfb5 ; literal pool for: "Abs"
000000000009ca5c	add	x0, sp, #0x40
000000000009ca60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009ca64	ldr	x8, [x20]
000000000009ca68	ldr	x8, [x8, #0x480]
000000000009ca6c	add	x1, sp, #0x40
000000000009ca70	mov	x0, x20
000000000009ca74	mov	w2, #0x0
000000000009ca78	blr	x8
000000000009ca7c	b	0x9caac
000000000009ca80	ldr	x20, [x19, #0x148]
000000000009ca84	adrp	x1, 1402 ; 0x616000
000000000009ca88	add	x1, x1, #0xfb9 ; literal pool for: "Rel"
000000000009ca8c	add	x0, sp, #0x40
000000000009ca90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009ca94	ldr	x8, [x20]
000000000009ca98	ldr	x8, [x8, #0x480]
000000000009ca9c	add	x1, sp, #0x40
000000000009caa0	mov	x0, x20
000000000009caa4	mov	w2, #0x0
000000000009caa8	blr	x8
000000000009caac	ldrsb	w8, [sp, #0x57]
000000000009cab0	tbz	w8, #0x1f, 0x9cabc
000000000009cab4	ldr	x0, [sp, #0x40]
000000000009cab8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009cabc	ldrh	w8, [x21]
000000000009cac0	sub	w8, w8, #0x1
000000000009cac4	strh	w8, [x21]
000000000009cac8	ldr	x0, [x19, #0x148]
000000000009cacc	add	x20, x19, #0x98
000000000009cad0	mov	x1, x20
000000000009cad4	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
000000000009cad8	add	x24, x19, #0x108
000000000009cadc	ldr	x0, [x19, #0x148]
000000000009cae0	add	x21, x24, #0x10
000000000009cae4	mov	x1, x21
000000000009cae8	bl	__ZN6CDText16SetTitleDefaultsERKN2cs15PointTemplate3DIdEE
000000000009caec	ldr	x8, [x19]
000000000009caf0	ldr	x9, [x8, #0x3c0]
000000000009caf4	add	x8, sp, #0x40
000000000009caf8	mov	x0, x19
000000000009cafc	blr	x9
000000000009cb00	ldr	x8, [x19, #0x148]
000000000009cb04	ldr	x8, [x8, #0x108]
000000000009cb08	ldr	q0, [sp, #0x40]
000000000009cb0c	stur	q0, [x8, #0x14]
000000000009cb10	ldr	x0, [x19, #0x148]
000000000009cb14	ldr	x8, [x0]
000000000009cb18	ldr	x8, [x8, #0xb0]
000000000009cb1c	blr	x8
000000000009cb20	ldr	x0, [x19, #0x148]
000000000009cb24	ldr	x8, [x0]
000000000009cb28	ldr	x8, [x8, #0xb8]
000000000009cb2c	blr	x8
000000000009cb30	ldr	x22, [x19, #0x148]
000000000009cb34	ldr	x8, [x22]
000000000009cb38	ldr	x9, [x8, #0x1d0]
000000000009cb3c	add	x8, sp, #0x40
000000000009cb40	mov	x0, x22
000000000009cb44	blr	x9
000000000009cb48	ldr	d0, [x19, #0x128]
000000000009cb4c	fadd	d0, d0, d0
000000000009cb50	ldp	q1, q2, [sp, #0x40]
000000000009cb54	fadd.2d	v1, v1, v2
000000000009cb58	fmov.2d	v2, #0.50000000
000000000009cb5c	str	q2, [sp, #0x10]
000000000009cb60	fmul.2d	v1, v1, v2
000000000009cb64	ext.16b	v1, v1, v1, #0x8
000000000009cb68	ldr	q2, [x21]
000000000009cb6c	fsub.2d	v1, v2, v1
000000000009cb70	fadd.2d	v1, v2, v1
000000000009cb74	str	q1, [sp, #0x20]
000000000009cb78	str	d0, [sp, #0x30]
000000000009cb7c	ldr	x8, [x22]
000000000009cb80	ldr	x8, [x8, #0x200]
000000000009cb84	add	x1, sp, #0x20
000000000009cb88	mov	x0, x22
000000000009cb8c	blr	x8
000000000009cb90	ldr	x0, [x19, #0x148]
000000000009cb94	ldr	x8, [x0]
000000000009cb98	ldr	x8, [x8, #0xb8]
000000000009cb9c	blr	x8
000000000009cba0	ldr	x0, [x19, #0x148]
000000000009cba4	ldr	x8, [x0]
000000000009cba8	ldr	x9, [x8, #0x1d0]
000000000009cbac	add	x8, sp, #0x40
000000000009cbb0	blr	x9
000000000009cbb4	ldp	q0, q1, [sp, #0x40]
000000000009cbb8	stp	q0, q1, [x23]
000000000009cbbc	sub	x0, x29, #0x50
000000000009cbc0	bl	__ZN12UndoDisablerD1Ev
000000000009cbc4	ldr	x8, [x19]
000000000009cbc8	ldr	x8, [x8, #0x440]
000000000009cbcc	mov	x0, x19
000000000009cbd0	blr	x8
000000000009cbd4	cmp	w0, #0x1
000000000009cbd8	b.eq	0x9cda0
000000000009cbdc	ldp	d0, d1, [x19, #0x118]
000000000009cbe0	ldp	d3, d2, [x19, #0x130]
000000000009cbe4	fcmp	d0, d3
000000000009cbe8	b.ne	0x9cbf4
000000000009cbec	fabd	d8, d1, d2
000000000009cbf0	b	0x9cc18
000000000009cbf4	fcmp	d1, d2
000000000009cbf8	b.ne	0x9cc04
000000000009cbfc	fabd	d8, d0, d3
000000000009cc00	b	0x9cc18
000000000009cc04	fsub	d0, d3, d0
000000000009cc08	fsub	d1, d2, d1
000000000009cc0c	fmul	d1, d1, d1
000000000009cc10	fmadd	d0, d0, d0, d1
000000000009cc14	fsqrt	d8, d0
000000000009cc18	mov	x0, x19
000000000009cc1c	bl	__ZNK8CDObject8GetScaleEv
000000000009cc20	ldr	d0, [x0, #0x8]
000000000009cc24	fcmp	d8, d0
000000000009cc28	fcsel	d0, d0, d8, mi
000000000009cc2c	fmov	d1, #0.25000000
000000000009cc30	fmul	d3, d0, d1
000000000009cc34	ldr	x0, [x19, #0x148]
000000000009cc38	cbz	x0, 0x9cc60
000000000009cc3c	ldr	x8, [x0]
000000000009cc40	ldr	x9, [x8, #0x1f8]
000000000009cc44	add	x8, sp, #0x40
000000000009cc48	str	q3, [sp]
000000000009cc4c	blr	x9
000000000009cc50	ldr	q3, [sp]
000000000009cc54	ldr	d0, [sp, #0x48]
000000000009cc58	str	d0, [x24]
000000000009cc5c	b	0x9cc64
000000000009cc60	ldr	d0, [x24]
000000000009cc64	ldur	q1, [x19, #0xf8]
000000000009cc68	dup.2d	v2, v3[0]
000000000009cc6c	fsub.2d	v1, v1, v2
000000000009cc70	stur	q1, [x19, #0xf8]
000000000009cc74	ldr	d1, [x19, #0x110]
000000000009cc78	fadd	d1, d3, d1
000000000009cc7c	fadd	d0, d3, d0
000000000009cc80	stp	d0, d1, [x19, #0x108]
000000000009cc84	ldr	x21, [x19, #0x150]
000000000009cc88	cbnz	x21, 0x9ccb8
000000000009cc8c	mov	w0, #0x1b0
000000000009cc90	bl	0x5759bc ; symbol stub for: __Znwm
000000000009cc94	mov	x21, x0
000000000009cc98	ldr	x1, [x19, #0x70]
000000000009cc9c	bl	__ZN9CDGraphicC2EPK4Page
000000000009cca0	adrp	x8, 1533 ; 0x699000
000000000009cca4	add	x8, x8, #0xa00
000000000009cca8	add	x8, x8, #0x10
000000000009ccac	str	x8, [x21]
000000000009ccb0	str	xzr, [x21, #0x1a8]
000000000009ccb4	str	x21, [x19, #0x150]
000000000009ccb8	mov	x8, #0x4010000000000000
000000000009ccbc	str	x8, [x21, #0x1a8]
000000000009ccc0	ldr	x8, [x19]
000000000009ccc4	ldr	x9, [x8, #0x3c0]
000000000009ccc8	add	x8, sp, #0x40
000000000009cccc	mov	x0, x19
000000000009ccd0	blr	x9
000000000009ccd4	ldr	x8, [x21]
000000000009ccd8	ldr	x8, [x8, #0x318]
000000000009ccdc	add	x1, sp, #0x40
000000000009cce0	mov	x0, x21
000000000009cce4	blr	x8
000000000009cce8	ldr	x0, [x19, #0x150]
000000000009ccec	ldur	q0, [x19, #0xf8]
000000000009ccf0	ldr	q1, [x24]
000000000009ccf4	fadd.2d	v0, v0, v1
000000000009ccf8	ldr	q1, [sp, #0x10]
; ... (truncated 87 instructions)
```

### `CDSymbolRelStereo::UpdateAbsoluteText() const`

- **符号原名**：`__ZNK17CDSymbolRelStereo18UpdateAbsoluteTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：124 行

```asm
000000000009ce58	sub	sp, sp, #0x50
000000000009ce5c	stp	x22, x21, [sp, #0x20]
000000000009ce60	stp	x20, x19, [sp, #0x30]
000000000009ce64	stp	x29, x30, [sp, #0x40]
000000000009ce68	add	x29, sp, #0x40
000000000009ce6c	mov	x19, x0
000000000009ce70	adrp	x0, 1402 ; 0x616000
000000000009ce74	add	x0, x0, #0xfbd ; literal pool for: "showChiralInPlaceOfABS"
000000000009ce78	bl	__Z11GetPrefBoolPKc
000000000009ce7c	cbz	w0, 0x9ced4
000000000009ce80	ldr	x9, [x19, #0x148]
000000000009ce84	add	x8, x9, #0xf0
000000000009ce88	ldrsb	w10, [x9, #0x107]
000000000009ce8c	tbnz	w10, #0x1f, 0x9ce9c
000000000009ce90	cmp	w10, #0x3
000000000009ce94	b.eq	0x9ceac
000000000009ce98	b	0x9ced4
000000000009ce9c	ldr	x9, [x9, #0xf8]
000000000009cea0	cmp	x9, #0x3
000000000009cea4	b.ne	0x9ced4
000000000009cea8	ldr	x8, [x8]
000000000009ceac	ldrh	w9, [x8]
000000000009ceb0	mov	w10, #0x6241
000000000009ceb4	eor	w9, w9, w10
000000000009ceb8	ldrb	w8, [x8, #0x2]
000000000009cebc	mov	w10, #0x73
000000000009cec0	eor	w8, w8, w10
000000000009cec4	orr	w8, w9, w8
000000000009cec8	cmp	w8, #0x0
000000000009cecc	cset	w20, eq
000000000009ced0	b	0x9ced8
000000000009ced4	mov	w20, #0x0
000000000009ced8	adrp	x0, 1402 ; 0x616000
000000000009cedc	add	x0, x0, #0xfbd ; literal pool for: "showChiralInPlaceOfABS"
000000000009cee0	bl	__Z11GetPrefBoolPKc
000000000009cee4	tbnz	w0, #0x0, 0x9cf48
000000000009cee8	ldr	x9, [x19, #0x148]
000000000009ceec	add	x8, x9, #0xf0
000000000009cef0	ldrsb	w10, [x9, #0x107]
000000000009cef4	tbnz	w10, #0x1f, 0x9cf04
000000000009cef8	cmp	w10, #0x6
000000000009cefc	b.eq	0x9cf14
000000000009cf00	b	0x9cf48
000000000009cf04	ldr	x9, [x9, #0xf8]
000000000009cf08	cmp	x9, #0x6
000000000009cf0c	b.ne	0x9cf48
000000000009cf10	ldr	x8, [x8]
000000000009cf14	ldr	w9, [x8]
000000000009cf18	mov	w10, #0x6843
000000000009cf1c	movk	w10, #0x7269, lsl #16
000000000009cf20	eor	w9, w9, w10
000000000009cf24	ldrh	w8, [x8, #0x4]
000000000009cf28	mov	w10, #0x6c61
000000000009cf2c	eor	w8, w8, w10
000000000009cf30	orr	w8, w9, w8
000000000009cf34	cmp	w8, #0x0
000000000009cf38	cset	w21, eq
000000000009cf3c	cbnz	w20, 0x9cf50
000000000009cf40	cbnz	w21, 0x9cfb4
000000000009cf44	b	0x9d014
000000000009cf48	mov	w21, #0x0
000000000009cf4c	cbz	w20, 0x9cf40
000000000009cf50	ldr	x20, [x19, #0x148]
000000000009cf54	adrp	x1, 1402 ; 0x616000
000000000009cf58	add	x1, x1, #0xfd4 ; literal pool for: "Chiral"
000000000009cf5c	add	x0, sp, #0x8
000000000009cf60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009cf64	ldr	x8, [x20]
000000000009cf68	ldr	x8, [x8, #0x480]
000000000009cf6c	add	x1, sp, #0x8
000000000009cf70	mov	x0, x20
000000000009cf74	mov	w2, #0x0
000000000009cf78	blr	x8
000000000009cf7c	ldrsb	w8, [sp, #0x1f]
000000000009cf80	tbz	w8, #0x1f, 0x9cf8c
000000000009cf84	ldr	x0, [sp, #0x8]
000000000009cf88	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009cf8c	ldr	x8, [x19]
000000000009cf90	ldr	x8, [x8, #0x458]
000000000009cf94	mov	x0, x19
000000000009cf98	mov	w1, #0x1
000000000009cf9c	blr	x8
000000000009cfa0	ldr	x8, [x19]
000000000009cfa4	ldr	x8, [x8, #0xb0]
000000000009cfa8	mov	x0, x19
000000000009cfac	blr	x8
000000000009cfb0	cbz	w21, 0x9d014
000000000009cfb4	ldr	x20, [x19, #0x148]
000000000009cfb8	adrp	x1, 1402 ; 0x616000
000000000009cfbc	add	x1, x1, #0xfb5 ; literal pool for: "Abs"
000000000009cfc0	add	x0, sp, #0x8
000000000009cfc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009cfc8	ldr	x8, [x20]
000000000009cfcc	ldr	x8, [x8, #0x480]
000000000009cfd0	add	x1, sp, #0x8
000000000009cfd4	mov	x0, x20
000000000009cfd8	mov	w2, #0x0
000000000009cfdc	blr	x8
000000000009cfe0	ldrsb	w8, [sp, #0x1f]
000000000009cfe4	tbz	w8, #0x1f, 0x9cff0
000000000009cfe8	ldr	x0, [sp, #0x8]
000000000009cfec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009cff0	ldr	x8, [x19]
000000000009cff4	ldr	x8, [x8, #0x458]
000000000009cff8	mov	x0, x19
000000000009cffc	mov	w1, #0x4
000000000009d000	blr	x8
000000000009d004	ldr	x8, [x19]
000000000009d008	ldr	x8, [x8, #0xb0]
000000000009d00c	mov	x0, x19
000000000009d010	blr	x8
000000000009d014	ldp	x29, x30, [sp, #0x40]
000000000009d018	ldp	x20, x19, [sp, #0x30]
000000000009d01c	ldp	x22, x21, [sp, #0x20]
000000000009d020	add	sp, sp, #0x50
000000000009d024	ret
000000000009d028	b	0x9d02c
000000000009d02c	mov	x19, x0
000000000009d030	ldrsb	w8, [sp, #0x1f]
000000000009d034	tbz	w8, #0x1f, 0x9d040
000000000009d038	ldr	x0, [sp, #0x8]
000000000009d03c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009d040	mov	x0, x19
000000000009d044	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDSymbolRelStereo::Near(cs::PointTemplate3D<double> const&) const`

- **符号原名**：`__ZNK17CDSymbolRelStereo4NearERKN2cs15PointTemplate3DIdEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000009be90	stp	d11, d10, [sp, #-0x40]!
000000000009be94	stp	d9, d8, [sp, #0x10]
000000000009be98	stp	x20, x19, [sp, #0x20]
000000000009be9c	stp	x29, x30, [sp, #0x30]
000000000009bea0	add	x29, sp, #0x30
000000000009bea4	mov	x19, x1
000000000009bea8	mov	x20, x0
000000000009beac	ldr	x8, [x0]
000000000009beb0	ldr	x8, [x8, #0xb8]
000000000009beb4	blr	x8
000000000009beb8	ldp	d9, d10, [x20, #0xf8]
000000000009bebc	ldp	d8, d11, [x20, #0x108]
000000000009bec0	mov	x0, x20
000000000009bec4	bl	__ZNK8CDObject18GetInternToleranceEv
000000000009bec8	fsub	d3, d10, d0
000000000009becc	fsub	d4, d9, d0
000000000009bed0	fadd	d5, d11, d0
000000000009bed4	ldp	d6, d1, [x19]
000000000009bed8	adrp	x8, 1261 ; 0x588000
000000000009bedc	ldr	d2, [x8, #0x3a0]
000000000009bee0	fadd	d7, d6, d2
000000000009bee4	fadd	d5, d5, d2
000000000009bee8	fadd	d16, d1, d2
000000000009beec	fcmp	d3, d7
000000000009bef0	fccmp	d5, d6, #0x4, ls
000000000009bef4	fccmp	d4, d16, #0x2, gt
000000000009bef8	b.ls	0x9bf04
000000000009befc	mov	w0, #0x0
000000000009bf00	b	0x9bf14
000000000009bf04	fadd	d0, d8, d0
000000000009bf08	fadd	d0, d0, d2
000000000009bf0c	fcmp	d0, d1
000000000009bf10	cset	w0, gt
000000000009bf14	ldp	x29, x30, [sp, #0x30]
000000000009bf18	ldp	x20, x19, [sp, #0x20]
000000000009bf1c	ldp	d9, d8, [sp, #0x10]
000000000009bf20	ldp	d11, d10, [sp], #0x40
000000000009bf24	ret
```

### `CDSymbolRelStereo::~CDSymbolRelStereo()`

- **符号原名**：`__ZN17CDSymbolRelStereoD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000009c800	sub	sp, sp, #0x30
000000000009c804	stp	x20, x19, [sp, #0x10]
000000000009c808	stp	x29, x30, [sp, #0x20]
000000000009c80c	add	x29, sp, #0x20
000000000009c810	mov	x19, x0
000000000009c814	adrp	x8, 1508 ; 0x680000
000000000009c818	add	x8, x8, #0x8c8
000000000009c81c	str	x8, [x0]
000000000009c820	mov	x0, sp
000000000009c824	mov	x1, x19
000000000009c828	bl	__ZN12UndoDisablerC1EPK8CDObject
000000000009c82c	ldr	x0, [x19, #0x150]
000000000009c830	cbz	x0, 0x9c840
000000000009c834	ldr	x8, [x0]
000000000009c838	ldr	x8, [x8, #0x8]
000000000009c83c	blr	x8
000000000009c840	str	xzr, [x19, #0x150]
000000000009c844	ldr	x0, [x19, #0x148]
000000000009c848	cbz	x0, 0x9c858
000000000009c84c	ldr	x8, [x0]
000000000009c850	ldr	x8, [x8, #0x8]
000000000009c854	blr	x8
000000000009c858	str	xzr, [x19, #0x148]
000000000009c85c	mov	x0, sp
000000000009c860	bl	__ZN12UndoDisablerD1Ev
000000000009c864	mov	x0, x19
000000000009c868	bl	__ZN8CDObjectD2Ev
000000000009c86c	ldp	x29, x30, [sp, #0x20]
000000000009c870	ldp	x20, x19, [sp, #0x10]
000000000009c874	add	sp, sp, #0x30
000000000009c878	ret
000000000009c87c	bl	___clang_call_terminate
```

### `CDSymbolRelStereo::DrawGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK17CDSymbolRelStereo11DrawGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000009d9c4	stp	x20, x19, [sp, #-0x20]!
000000000009d9c8	stp	x29, x30, [sp, #0x10]
000000000009d9cc	add	x29, sp, #0x10
000000000009d9d0	mov	x19, x1
000000000009d9d4	mov	x20, x0
000000000009d9d8	ldr	x8, [x0]
000000000009d9dc	ldr	x8, [x8, #0xb8]
000000000009d9e0	blr	x8
000000000009d9e4	ldr	x8, [x20]
000000000009d9e8	ldr	x8, [x8, #0x440]
000000000009d9ec	mov	x0, x20
000000000009d9f0	blr	x8
000000000009d9f4	cmp	w0, #0x1
000000000009d9f8	b.eq	0x9da1c
000000000009d9fc	ldr	x0, [x20, #0x150]
000000000009da00	cbz	x0, 0x9da1c
000000000009da04	ldr	x8, [x0]
000000000009da08	ldr	x2, [x8, #0x240]
000000000009da0c	mov	x1, x19
000000000009da10	ldp	x29, x30, [sp, #0x10]
000000000009da14	ldp	x20, x19, [sp], #0x20
000000000009da18	br	x2
000000000009da1c	ldp	x29, x30, [sp, #0x10]
000000000009da20	ldp	x20, x19, [sp], #0x20
000000000009da24	ret
```

### `CDSymbolRelStereo::HighlightError(ObjectHighlighterBase const&) const`

- **符号原名**：`__ZNK17CDSymbolRelStereo14HighlightErrorERK21ObjectHighlighterBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000009c21c	sub	sp, sp, #0x40
000000000009c220	stp	x20, x19, [sp, #0x20]
000000000009c224	stp	x29, x30, [sp, #0x30]
000000000009c228	add	x29, sp, #0x30
000000000009c22c	mov	x19, x1
000000000009c230	ldr	x8, [x0]
000000000009c234	ldr	x9, [x8, #0x1d0]
000000000009c238	mov	x8, sp
000000000009c23c	blr	x9
000000000009c240	ldr	x8, [x19]
000000000009c244	ldr	x8, [x8, #0x60]
000000000009c248	mov	x1, sp
000000000009c24c	mov	x0, x19
000000000009c250	blr	x8
000000000009c254	ldp	x29, x30, [sp, #0x30]
000000000009c258	ldp	x20, x19, [sp, #0x20]
000000000009c25c	add	sp, sp, #0x40
000000000009c260	ret
```

### `CDSymbolRelStereo::SetText(CDText*)`

- **符号原名**：`__ZN17CDSymbolRelStereo7SetTextEP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000009c8cc	stp	x20, x19, [sp, #-0x20]!
000000000009c8d0	stp	x29, x30, [sp, #0x10]
000000000009c8d4	add	x29, sp, #0x10
000000000009c8d8	mov	x19, x1
000000000009c8dc	mov	x20, x0
000000000009c8e0	ldr	x0, [x0, #0x148]
000000000009c8e4	cbz	x0, 0x9c8f4
000000000009c8e8	ldr	x8, [x0]
000000000009c8ec	ldr	x8, [x8, #0x8]
000000000009c8f0	blr	x8
000000000009c8f4	str	xzr, [x20, #0x148]
000000000009c8f8	mov	x0, x19
000000000009c8fc	mov	x1, x20
000000000009c900	bl	__ZN8CDObject9SetParentEPS_
000000000009c904	str	x19, [x20, #0x148]
000000000009c908	ldp	x29, x30, [sp, #0x10]
000000000009c90c	ldp	x20, x19, [sp], #0x20
000000000009c910	ret
```

### `CDSymbolRelStereo::DrawNonGraphic(CwPortBase&) const`

- **符号原名**：`__ZNK17CDSymbolRelStereo14DrawNonGraphicER10CwPortBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000009da28	stp	x20, x19, [sp, #-0x20]!
000000000009da2c	stp	x29, x30, [sp, #0x10]
000000000009da30	add	x29, sp, #0x10
000000000009da34	mov	x19, x1
000000000009da38	mov	x20, x0
000000000009da3c	ldr	x8, [x0]
000000000009da40	ldr	x8, [x8, #0xb8]
000000000009da44	blr	x8
000000000009da48	ldr	x0, [x20, #0x148]
000000000009da4c	ldr	x8, [x0]
000000000009da50	ldr	x2, [x8, #0x248]
000000000009da54	mov	x1, x19
000000000009da58	ldp	x29, x30, [sp, #0x10]
000000000009da5c	ldp	x20, x19, [sp], #0x20
000000000009da60	br	x2
```

### `CDSymbolRelStereo::ValidSetting(CDXDatumID) const`

- **符号原名**：`__ZNK17CDSymbolRelStereo12ValidSettingE10CDXDatumID`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000009c898	mov	w0, #0x1
000000000009c89c	sub	w8, w1, #0x807
000000000009c8a0	cmp	w8, #0x18
000000000009c8a4	b.hi	0x9c8c0
000000000009c8a8	lsl	w8, w0, w8
000000000009c8ac	mov	w9, #0x1
000000000009c8b0	movk	w9, #0x150, lsl #16
000000000009c8b4	tst	w8, w9
000000000009c8b8	b.eq	0x9c8c0
000000000009c8bc	ret
000000000009c8c0	cmp	w1, #0x301
000000000009c8c4	csel	w0, w0, wzr, eq
000000000009c8c8	ret
```

### `CDSymbolRelStereo::~CDSymbolRelStereo()`

- **符号原名**：`__ZN17CDSymbolRelStereoD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000009c884	stp	x29, x30, [sp, #-0x10]!
000000000009c888	mov	x29, sp
000000000009c88c	bl	__ZN17CDSymbolRelStereoD2Ev
000000000009c890	ldp	x29, x30, [sp], #0x10
000000000009c894	b	0x5759a4 ; symbol stub for: __ZdlPv
```

