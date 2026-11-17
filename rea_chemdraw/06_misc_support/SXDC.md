# 类反汇编规范：`SXDC`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：17

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SXDC::DrawLineRel(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, bool)` | 20 | Medium |
| `SXDC::~SXDC()` | 16 | Medium |
| `SXDC::~SXDC()` | 16 | Medium |
| `SXDC::SXDC(ObjectHighlighterBase const*, cs::PointTemplate3D<double> const&, SXWhatToDraw, short, double, unsigned char)` | 20 | Medium |
| `SXDC::SXDC(ObjectHighlighterBase const*, cs::PointTemplate3D<double> const&, SXWhatToDraw, short, double, unsigned char)` | 20 | Medium |
| `SXDC::SXDC(Page*, CwPortBase*, cs::PointTemplate3D<double> const&, SXWhatToDraw, short, double, unsigned char)` | 22 | Medium |
| `SXDC::SXDC(Page*, CwPortBase*, cs::PointTemplate3D<double> const&, SXWhatToDraw, short, double, unsigned char)` | 22 | Medium |
| `SXDC::MoveTo(double, double)` | 53 | Complex |
| `SXDC::StrokeHighlight()` | 43 | Complex |
| `SXDC::LineTo(double, double, bool)` | 51 | Complex |
| `SXDC::SetPenSize(unsigned int)` | 7 | Medium |
| `SXDC::SetForeColor(CDColor const&)` | 7 | Medium |
| `SXDC::GetForeColor() const` | 2 | Trivial/Inline |
| `SXDC::SetTextSize(double)` | 10 | Medium |
| `SXDC::GetFontHeight() const` | 18 | Medium |
| `SXDC::DrawText(double, Offset, double, Offset, char const*, double, CDColor)` | 188 | Complex |
| `SXDC::GetHairlinePenSize() const` | 382 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SXDC::GetHairlinePenSize() const`

- **符号原名**：`__ZNK4SXDC18GetHairlinePenSizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：382 行

```asm
0000000000356e94	ldr	x8, [x0, #0x60]
0000000000356e98	cbz	x8, 0x356ea4
0000000000356e9c	mov	w0, #0x1
0000000000356ea0	ret
0000000000356ea4	ldr	x0, [x0, #0x58]
0000000000356ea8	cbz	x0, 0x356e9c
0000000000356eac	ldr	x8, [x0]
0000000000356eb0	ldr	x1, [x8, #0x130]
0000000000356eb4	br	x1
+[NSCharacterSet(SuperSubScriptCharaters) superSubscriptCharacterSet]:
0000000000356eb8	stp	x29, x30, [sp, #-0x10]!
0000000000356ebc	mov	x29, sp
0000000000356ec0	adrp	x8, 890 ; 0x6d0000
0000000000356ec4	ldr	x8, [x8, #0xfe8]
0000000000356ec8	cmn	x8, #0x1
0000000000356ecc	b.ne	0x356ee0
0000000000356ed0	adrp	x8, 890 ; 0x6d0000
0000000000356ed4	ldr	x0, [x8, #0xfe0]
0000000000356ed8	ldp	x29, x30, [sp], #0x10
0000000000356edc	b	0x575ff8 ; symbol stub for: _objc_retainAutoreleaseReturnValue
0000000000356ee0	adrp	x0, 890 ; 0x6d0000
0000000000356ee4	add	x0, x0, #0xfe8
0000000000356ee8	adrp	x1, 841 ; 0x69f000
0000000000356eec	add	x1, x1, #0x768
0000000000356ef0	bl	0x575c08 ; symbol stub for: _dispatch_once
0000000000356ef4	b	0x356ed0
___69+[NSCharacterSet(SuperSubScriptCharaters) superSubscriptCharacterSet]_block_invoke:
0000000000356ef8	stp	x22, x21, [sp, #-0x30]!
0000000000356efc	stp	x20, x19, [sp, #0x10]
0000000000356f00	stp	x29, x30, [sp, #0x20]
0000000000356f04	add	x29, sp, #0x20
0000000000356f08	adrp	x8, 882 ; 0x6c8000
0000000000356f0c	ldr	x0, [x8, #0xae8] ; Objc class ref: bad class ref
0000000000356f10	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
0000000000356f14	mov	x19, x0
0000000000356f18	adrp	x20, 577 ; 0x597000
0000000000356f1c	add	x20, x20, #0x7c6
0000000000356f20	adrp	x22, 882 ; 0x6c8000
0000000000356f24	ldr	x0, [x22, #0x778] ; Objc class ref: bad class ref
0000000000356f28	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000356f2c	mov	x2, x20
0000000000356f30	mov	w3, #0x1
0000000000356f34	bl	"_objc_msgSend$initWithCharacters:length:"
0000000000356f38	mov	x21, x0
0000000000356f3c	mov	x0, x19
0000000000356f40	mov	x2, x21
0000000000356f44	bl	"_objc_msgSend$addCharactersInString:"
0000000000356f48	mov	x0, x21
0000000000356f4c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000356f50	ldrh	w8, [x20, #0x6]!
0000000000356f54	cbnz	w8, 0x356f24
0000000000356f58	mov	x0, x19
0000000000356f5c	bl	_objc_msgSend$copy
0000000000356f60	adrp	x9, 890 ; 0x6d0000
0000000000356f64	ldr	x8, [x9, #0xfe0]
0000000000356f68	str	x0, [x9, #0xfe0]
0000000000356f6c	mov	x0, x8
0000000000356f70	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000356f74	mov	x0, x19
0000000000356f78	ldp	x29, x30, [sp, #0x20]
0000000000356f7c	ldp	x20, x19, [sp, #0x10]
0000000000356f80	ldp	x22, x21, [sp], #0x30
0000000000356f84	b	0x575fd4 ; symbol stub for: _objc_release
0000000000356f88	b	0x356f9c
0000000000356f8c	mov	x20, x0
0000000000356f90	mov	x0, x21
0000000000356f94	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000356f98	b	0x356fa0
0000000000356f9c	mov	x20, x0
0000000000356fa0	mov	x0, x19
0000000000356fa4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000356fa8	mov	x0, x20
0000000000356fac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
+[NSCharacterSet(SuperSubScriptCharaters) dashCharacterSet]:
0000000000356fb0	stp	x29, x30, [sp, #-0x10]!
0000000000356fb4	mov	x29, sp
0000000000356fb8	adrp	x8, 890 ; 0x6d0000
0000000000356fbc	ldr	x8, [x8, #0xff8]
0000000000356fc0	cmn	x8, #0x1
0000000000356fc4	b.ne	0x356fd8
0000000000356fc8	adrp	x8, 890 ; 0x6d0000
0000000000356fcc	ldr	x0, [x8, #0xff0]
0000000000356fd0	ldp	x29, x30, [sp], #0x10
0000000000356fd4	b	0x575ff8 ; symbol stub for: _objc_retainAutoreleaseReturnValue
0000000000356fd8	adrp	x0, 890 ; 0x6d0000
0000000000356fdc	add	x0, x0, #0xff8
0000000000356fe0	adrp	x1, 841 ; 0x69f000
0000000000356fe4	add	x1, x1, #0x788
0000000000356fe8	bl	0x575c08 ; symbol stub for: _dispatch_once
0000000000356fec	b	0x356fc8
___59+[NSCharacterSet(SuperSubScriptCharaters) dashCharacterSet]_block_invoke:
0000000000356ff0	sub	sp, sp, #0x50
0000000000356ff4	stp	x22, x21, [sp, #0x20]
0000000000356ff8	stp	x20, x19, [sp, #0x30]
0000000000356ffc	stp	x29, x30, [sp, #0x40]
0000000000357000	add	x29, sp, #0x40
0000000000357004	adrp	x8, 881 ; 0x6c8000
0000000000357008	ldr	x0, [x8, #0xae8] ; Objc class ref: bad class ref
000000000035700c	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
0000000000357010	mov	x19, x0
0000000000357014	adrp	x2, 860 ; 0x6b3000
0000000000357018	add	x2, x2, #0xeb8 ; Objc cfstring ref: @"bad cfstring ref"
000000000035701c	bl	"_objc_msgSend$addCharactersInString:"
0000000000357020	adrp	x21, 881 ; 0x6c8000
0000000000357024	ldr	x20, [x21, #0x778] ; Objc class ref: bad class ref
0000000000357028	adrp	x8, 802 ; 0x679000
000000000035702c	ldr	x8, [x8, #0x518] ; literal pool symbol address: __ZN2cs13kSymbolEnDashE
0000000000357030	ldr	x1, [x8]
0000000000357034	add	x0, sp, #0x8
0000000000357038	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000035703c	add	x2, sp, #0x8
0000000000357040	mov	x0, x20
0000000000357044	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000357048	mov	x29, x29
000000000035704c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000357050	mov	x20, x0
0000000000357054	mov	x0, x19
0000000000357058	mov	x2, x20
000000000035705c	bl	"_objc_msgSend$addCharactersInString:"
0000000000357060	mov	x0, x20
0000000000357064	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357068	ldrsb	w8, [sp, #0x1f]
000000000035706c	tbz	w8, #0x1f, 0x357078
0000000000357070	ldr	x0, [sp, #0x8]
0000000000357074	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000357078	ldr	x20, [x21, #0x778]
000000000035707c	adrp	x8, 802 ; 0x679000
0000000000357080	ldr	x8, [x8, #0x510] ; literal pool symbol address: __ZN2cs13kSymbolEmDashE
0000000000357084	ldr	x1, [x8]
0000000000357088	add	x0, sp, #0x8
000000000035708c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000357090	add	x2, sp, #0x8
0000000000357094	mov	x0, x20
0000000000357098	bl	"_objc_msgSend$stringWithStdUTF8String:"
000000000035709c	mov	x29, x29
00000000003570a0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003570a4	mov	x20, x0
00000000003570a8	mov	x0, x19
00000000003570ac	mov	x2, x20
00000000003570b0	bl	"_objc_msgSend$addCharactersInString:"
00000000003570b4	mov	x0, x20
00000000003570b8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003570bc	ldrsb	w8, [sp, #0x1f]
00000000003570c0	tbz	w8, #0x1f, 0x3570cc
00000000003570c4	ldr	x0, [sp, #0x8]
00000000003570c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003570cc	mov	x0, x19
00000000003570d0	bl	_objc_msgSend$copy
00000000003570d4	adrp	x9, 889 ; 0x6d0000
00000000003570d8	ldr	x8, [x9, #0xff0]
00000000003570dc	str	x0, [x9, #0xff0]
00000000003570e0	mov	x0, x8
00000000003570e4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003570e8	mov	x0, x19
00000000003570ec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003570f0	ldp	x29, x30, [sp, #0x40]
00000000003570f4	ldp	x20, x19, [sp, #0x30]
00000000003570f8	ldp	x22, x21, [sp, #0x20]
00000000003570fc	add	sp, sp, #0x50
0000000000357100	ret
0000000000357104	b	0x357110
0000000000357108	b	0x357124
000000000035710c	b	0x357140
0000000000357110	mov	x1, x20
0000000000357114	mov	x20, x0
0000000000357118	mov	x0, x1
000000000035711c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357120	b	0x357128
0000000000357124	mov	x20, x0
0000000000357128	ldrsb	w8, [sp, #0x1f]
000000000035712c	tbz	w8, #0x1f, 0x357144
0000000000357130	ldr	x0, [sp, #0x8]
0000000000357134	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000357138	b	0x357144
000000000035713c	b	0x357140
0000000000357140	mov	x20, x0
0000000000357144	mov	x0, x19
0000000000357148	bl	0x575fd4 ; symbol stub for: _objc_release
000000000035714c	mov	x0, x20
0000000000357150	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
+[NSCharacterSet(SuperSubScriptCharaters) wordBreakCharacterSet]:
0000000000357154	stp	x29, x30, [sp, #-0x10]!
0000000000357158	mov	x29, sp
000000000035715c	adrp	x8, 890 ; 0x6d1000
0000000000357160	ldr	x8, [x8, #0x8]
0000000000357164	cmn	x8, #0x1
0000000000357168	b.ne	0x35717c
000000000035716c	adrp	x8, 890 ; 0x6d1000
0000000000357170	ldr	x0, [x8]
0000000000357174	ldp	x29, x30, [sp], #0x10
0000000000357178	b	0x575ff8 ; symbol stub for: _objc_retainAutoreleaseReturnValue
000000000035717c	adrp	x0, 890 ; 0x6d1000
0000000000357180	add	x0, x0, #0x8
0000000000357184	adrp	x1, 840 ; 0x69f000
0000000000357188	add	x1, x1, #0x7a8
000000000035718c	bl	0x575c08 ; symbol stub for: _dispatch_once
0000000000357190	b	0x35716c
___64+[NSCharacterSet(SuperSubScriptCharaters) wordBreakCharacterSet]_block_invoke:
0000000000357194	stp	x22, x21, [sp, #-0x30]!
0000000000357198	stp	x20, x19, [sp, #0x10]
000000000035719c	stp	x29, x30, [sp, #0x20]
00000000003571a0	add	x29, sp, #0x20
00000000003571a4	adrp	x8, 881 ; 0x6c8000
00000000003571a8	ldr	x0, [x8, #0xae8] ; Objc class ref: bad class ref
00000000003571ac	bl	_objc_msgSend$whitespaceCharacterSet
00000000003571b0	mov	x29, x29
00000000003571b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003571b8	mov	x19, x0
00000000003571bc	adrp	x8, 881 ; 0x6c8000
00000000003571c0	ldr	x0, [x8, #0x850] ; Objc class ref: bad class ref
00000000003571c4	bl	_objc_msgSend$dashCharacterSet
00000000003571c8	mov	x29, x29
00000000003571cc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003571d0	mov	x20, x0
00000000003571d4	mov	x0, x19
00000000003571d8	mov	x2, x20
00000000003571dc	bl	"_objc_msgSend$formUnionWithCharacterSet:"
00000000003571e0	mov	x0, x20
00000000003571e4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003571e8	mov	x0, x19
00000000003571ec	bl	_objc_msgSend$copy
00000000003571f0	adrp	x9, 890 ; 0x6d1000
00000000003571f4	ldr	x8, [x9]
00000000003571f8	str	x0, [x9]
00000000003571fc	mov	x0, x8
0000000000357200	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357204	mov	x0, x19
0000000000357208	ldp	x29, x30, [sp, #0x20]
000000000035720c	ldp	x20, x19, [sp, #0x10]
0000000000357210	ldp	x22, x21, [sp], #0x30
0000000000357214	b	0x575fd4 ; symbol stub for: _objc_release
0000000000357218	mov	x21, x0
000000000035721c	mov	x0, x20
0000000000357220	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357224	b	0x35722c
0000000000357228	mov	x21, x0
000000000035722c	mov	x0, x19
0000000000357230	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000357234	mov	x0, x21
0000000000357238	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
+[NSCharacterSet(SuperSubScriptCharaters) isValidAtomLabelAttachmentCharacter:hasNoHorizBonds:isSuperscript:]:
000000000035723c	stp	x22, x21, [sp, #-0x30]!
0000000000357240	stp	x20, x19, [sp, #0x10]
0000000000357244	stp	x29, x30, [sp, #0x20]
0000000000357248	add	x29, sp, #0x20
000000000035724c	mov	x19, x2
0000000000357250	cbz	w3, 0x357280
0000000000357254	adrp	x8, 890 ; 0x6d1000
0000000000357258	ldr	x8, [x8, #0x18]
000000000035725c	cmn	x8, #0x1
; ... (truncated 132 instructions)
```

### `SXDC::DrawText(double, Offset, double, Offset, char const*, double, CDColor)`

- **符号原名**：`__ZN4SXDC8DrawTextEd6OffsetdS0_PKcd7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：188 行

```asm
0000000000356ba4	sub	sp, sp, #0x100
0000000000356ba8	stp	d15, d14, [sp, #0x70]
0000000000356bac	stp	d13, d12, [sp, #0x80]
0000000000356bb0	stp	d11, d10, [sp, #0x90]
0000000000356bb4	stp	d9, d8, [sp, #0xa0]
0000000000356bb8	stp	x26, x25, [sp, #0xb0]
0000000000356bbc	stp	x24, x23, [sp, #0xc0]
0000000000356bc0	stp	x22, x21, [sp, #0xd0]
0000000000356bc4	stp	x20, x19, [sp, #0xe0]
0000000000356bc8	stp	x29, x30, [sp, #0xf0]
0000000000356bcc	add	x29, sp, #0xf0
0000000000356bd0	fmov	d8, d2
0000000000356bd4	mov	x20, x3
0000000000356bd8	mov	x22, x2
0000000000356bdc	stp	q0, q1, [sp, #0x20]
0000000000356be0	mov	x23, x1
0000000000356be4	mov	x21, x0
0000000000356be8	mov	x19, x8
0000000000356bec	ldp	x8, x24, [x0, #0x50]
0000000000356bf0	ldr	x25, [x8, #0x2b0]
0000000000356bf4	add	x0, sp, #0x58
0000000000356bf8	mov	x1, x3
0000000000356bfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000356c00	ldr	x8, [x24]
0000000000356c04	ldr	x8, [x8, #0x328]
0000000000356c08	add	x1, sp, #0x58
0000000000356c0c	mov	x0, x24
0000000000356c10	blr	x8
0000000000356c14	fmov	d9, d0
0000000000356c18	ldr	d11, [x25, #0x8]
0000000000356c1c	ldrsb	w8, [sp, #0x6f]
0000000000356c20	tbz	w8, #0x1f, 0x356c2c
0000000000356c24	ldr	x0, [sp, #0x58]
0000000000356c28	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000356c2c	ldr	x8, [x21, #0x50]
0000000000356c30	fmov	d10, #12.00000000
0000000000356c34	cbz	x8, 0x356c5c
0000000000356c38	ldr	x24, [x8, #0x2b0]
0000000000356c3c	cbz	x24, 0x356c5c
0000000000356c40	ldr	x0, [x21, #0x58]
0000000000356c44	cbz	x0, 0x356c5c
0000000000356c48	ldr	x8, [x0]
0000000000356c4c	ldr	x8, [x8, #0x2f0]
0000000000356c50	blr	x8
0000000000356c54	ldr	d1, [x24, #0x8]
0000000000356c58	fmul	d10, d0, d1
0000000000356c5c	fmul	d11, d9, d11
0000000000356c60	ldur	q2, [x21, #0x28]
0000000000356c64	ldr	q4, [x21, #0x40]
0000000000356c68	ldr	d9, [x21, #0x38]
0000000000356c6c	ldr	d12, [x21, #0x20]
0000000000356c70	fneg	d0, d2
0000000000356c74	fmul	d0, d9, d0
0000000000356c78	fmla.d	d0, d12, v4[0]
0000000000356c7c	fcmp	d0, #0.0
0000000000356c80	b.pl	0x356ca0
0000000000356c84	mov	w8, #0x3
0000000000356c88	cmp	w23, #0x1
0000000000356c8c	csel	w8, w8, w23, eq
0000000000356c90	fneg	d5, d8
0000000000356c94	cmp	w23, #0x3
0000000000356c98	csinc	w23, w8, wzr, ne
0000000000356c9c	b	0x356ca4
0000000000356ca0	fmov	d5, d8
0000000000356ca4	ldp	q1, q3, [sp, #0x20]
0000000000356ca8	fmul	d0, d12, d1
0000000000356cac	fmul.2d	v1, v2, v1[0]
0000000000356cb0	str	q2, [sp, #0x20]
0000000000356cb4	ldr	d2, [x21, #0x8]
0000000000356cb8	fadd	d0, d0, d2
0000000000356cbc	ldr	q2, [x21, #0x10]
0000000000356cc0	fadd.2d	v1, v1, v2
0000000000356cc4	fmul	d2, d9, d3
0000000000356cc8	fmul.2d	v3, v4, v3[0]
0000000000356ccc	fadd	d13, d2, d0
0000000000356cd0	fadd.2d	v0, v3, v1
0000000000356cd4	str	q0, [sp, #0x10]
0000000000356cd8	movi	d14, #0000000000000000
0000000000356cdc	fsub	d0, d14, d11
0000000000356ce0	cmp	w23, #0x2
0000000000356ce4	fmov	d1, #-0.50000000
0000000000356ce8	fmul	d1, d11, d1
0000000000356cec	fadd	d1, d1, d14
0000000000356cf0	fcsel	d1, d14, d1, ne
0000000000356cf4	cmp	w23, #0x3
0000000000356cf8	fcsel	d15, d0, d1, eq
0000000000356cfc	fmov	d0, #0.50000000
0000000000356d00	fmul	d0, d10, d0
0000000000356d04	fadd	d0, d0, d14
0000000000356d08	cmp	w22, #0x4
0000000000356d0c	fmov	d1, #3.00000000
0000000000356d10	fmul	d1, d10, d1
0000000000356d14	fmov	d2, #0.25000000
0000000000356d18	fmul	d1, d1, d2
0000000000356d1c	fadd	d1, d1, d14
0000000000356d20	fcsel	d1, d14, d1, ne
0000000000356d24	cmp	w22, #0x2
0000000000356d28	fcsel	d8, d0, d1, eq
0000000000356d2c	adrp	x8, 565 ; 0x58b000
0000000000356d30	ldr	d0, [x8, #0x5e0]
0000000000356d34	str	d5, [sp, #0x8]
0000000000356d38	fmul	d0, d5, d0
0000000000356d3c	str	q4, [sp, #0x30]
0000000000356d40	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000356d44	mov	x8, #-0x8000000000000000
0000000000356d48	fmov	d2, x8
0000000000356d4c	fmul	d2, d0, d2
0000000000356d50	fadd	d3, d1, d2
0000000000356d54	fmadd	d4, d1, d14, d0
0000000000356d58	fnmsub	d5, d1, d14, d0
0000000000356d5c	fmul	d0, d0, d14
0000000000356d60	fadd	d6, d1, d0
0000000000356d64	fmadd	d2, d1, d14, d2
0000000000356d68	fmadd	d7, d1, d14, d0
0000000000356d6c	fmul	d1, d5, d8
0000000000356d70	fmadd	d1, d3, d15, d1
0000000000356d74	fadd	d1, d2, d1
0000000000356d78	fmul	d2, d6, d8
0000000000356d7c	fmadd	d2, d4, d15, d2
0000000000356d80	fadd	d4, d7, d2
0000000000356d84	fmul	d2, d12, d1
0000000000356d88	fmul	d3, d9, d4
0000000000356d8c	fadd	d2, d2, d3
0000000000356d90	fadd	d2, d13, d2
0000000000356d94	str	d2, [sp, #0x58]
0000000000356d98	ldp	q2, q0, [sp, #0x20]
0000000000356d9c	fmul.2d	v1, v2, v1[0]
0000000000356da0	fmul.2d	v2, v0, v4[0]
0000000000356da4	fadd.2d	v1, v1, v2
0000000000356da8	ldr	q2, [sp, #0x10]
0000000000356dac	fadd.2d	v1, v2, v1
0000000000356db0	stur	q1, [sp, #0x60]
0000000000356db4	ldr	w8, [x21, #0x80]
0000000000356db8	sub	w8, w8, #0x1
0000000000356dbc	cmp	w8, #0x1
0000000000356dc0	b.hi	0x356e28
0000000000356dc4	fmov	d1, d9
0000000000356dc8	bl	0x575b54 ; symbol stub for: _atan2
0000000000356dcc	adrp	x8, 562 ; 0x588000
0000000000356dd0	ldr	d1, [x8, #0x560]
0000000000356dd4	fadd	d0, d0, d1
0000000000356dd8	adrp	x8, 562 ; 0x588000
0000000000356ddc	ldr	d1, [x8, #0x578]
0000000000356de0	fmul	d0, d0, d1
0000000000356de4	ldr	d1, [sp, #0x8]
0000000000356de8	fadd	d8, d1, d0
0000000000356dec	ldr	x21, [x21, #0x58]
0000000000356df0	add	x0, sp, #0x40
0000000000356df4	mov	x1, x20
0000000000356df8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000356dfc	ldr	x8, [x21]
0000000000356e00	ldr	x8, [x8, #0x1a8]
0000000000356e04	add	x1, sp, #0x40
0000000000356e08	add	x2, sp, #0x58
0000000000356e0c	mov	x0, x21
0000000000356e10	fmov	d0, d8
0000000000356e14	blr	x8
0000000000356e18	ldrsb	w8, [sp, #0x57]
0000000000356e1c	tbz	w8, #0x1f, 0x356e28
0000000000356e20	ldr	x0, [sp, #0x40]
0000000000356e24	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000356e28	fcvtzs	w8, d11
0000000000356e2c	fcvtzs	w9, d10
0000000000356e30	stp	w8, w9, [x19]
0000000000356e34	str	wzr, [x19, #0x8]
0000000000356e38	ldp	x29, x30, [sp, #0xf0]
0000000000356e3c	ldp	x20, x19, [sp, #0xe0]
0000000000356e40	ldp	x22, x21, [sp, #0xd0]
0000000000356e44	ldp	x24, x23, [sp, #0xc0]
0000000000356e48	ldp	x26, x25, [sp, #0xb0]
0000000000356e4c	ldp	d9, d8, [sp, #0xa0]
0000000000356e50	ldp	d11, d10, [sp, #0x90]
0000000000356e54	ldp	d13, d12, [sp, #0x80]
0000000000356e58	ldp	d15, d14, [sp, #0x70]
0000000000356e5c	add	sp, sp, #0x100
0000000000356e60	ret
0000000000356e64	mov	x19, x0
0000000000356e68	ldrsb	w8, [sp, #0x57]
0000000000356e6c	tbz	w8, #0x1f, 0x356e8c
0000000000356e70	ldr	x0, [sp, #0x40]
0000000000356e74	b	0x356e88
0000000000356e78	mov	x19, x0
0000000000356e7c	ldrsb	w8, [sp, #0x6f]
0000000000356e80	tbz	w8, #0x1f, 0x356e8c
0000000000356e84	ldr	x0, [sp, #0x58]
0000000000356e88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000356e8c	mov	x0, x19
0000000000356e90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SXDC::MoveTo(double, double)`

- **符号原名**：`__ZN4SXDC6MoveToEdd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000003568a8	sub	sp, sp, #0x60
00000000003568ac	stp	d9, d8, [sp, #0x30]
00000000003568b0	stp	x20, x19, [sp, #0x40]
00000000003568b4	stp	x29, x30, [sp, #0x50]
00000000003568b8	add	x29, sp, #0x50
00000000003568bc	mov	x19, x0
00000000003568c0	ldr	d2, [x0, #0x30]
00000000003568c4	fmul	d2, d2, d0
00000000003568c8	ldr	d3, [x0, #0x18]
00000000003568cc	fadd	d2, d2, d3
00000000003568d0	ldr	d3, [x0, #0x48]
00000000003568d4	fmul	d3, d3, d1
00000000003568d8	ldr	q4, [x0, #0x20]
00000000003568dc	fmul.2d	v0, v4, v0[0]
00000000003568e0	ldur	q4, [x0, #0x8]
00000000003568e4	fadd.2d	v0, v0, v4
00000000003568e8	ldur	q4, [x0, #0x38]
00000000003568ec	fmul.2d	v1, v4, v1[0]
00000000003568f0	fadd.2d	v0, v0, v1
00000000003568f4	fadd	d8, d2, d3
00000000003568f8	str	q0, [sp, #0x10]
00000000003568fc	str	d8, [sp, #0x20]
0000000000356900	ldr	x8, [x0, #0x60]
0000000000356904	cbz	x8, 0x356938
0000000000356908	str	q0, [sp]
000000000035690c	mov	x0, x19
0000000000356910	bl	__ZN4SXDC15StrokeHighlightEv
0000000000356914	ldp	x8, x9, [x19, #0x70]
0000000000356918	cmp	x8, x9
000000000035691c	b.eq	0x35695c
0000000000356920	ldr	q0, [sp]
0000000000356924	str	q0, [x8]
0000000000356928	str	d8, [x8, #0x10]
000000000035692c	add	x8, x8, #0x18
0000000000356930	str	x8, [x19, #0x70]
0000000000356934	b	0x356968
0000000000356938	ldr	x0, [x19, #0x58]
000000000035693c	ldr	x8, [x0]
0000000000356940	ldr	x1, [x8, #0x258]
0000000000356944	mov	d1, v0[1]
0000000000356948	ldp	x29, x30, [sp, #0x50]
000000000035694c	ldp	x20, x19, [sp, #0x40]
0000000000356950	ldp	d9, d8, [sp, #0x30]
0000000000356954	add	sp, sp, #0x60
0000000000356958	br	x1
000000000035695c	add	x0, x19, #0x68
0000000000356960	add	x1, sp, #0x10
0000000000356964	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000356968	ldp	x29, x30, [sp, #0x50]
000000000035696c	ldp	x20, x19, [sp, #0x40]
0000000000356970	ldp	d9, d8, [sp, #0x30]
0000000000356974	add	sp, sp, #0x60
0000000000356978	ret
```

### `SXDC::LineTo(double, double, bool)`

- **符号原名**：`__ZN4SXDC6LineToEddb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
0000000000356a28	sub	sp, sp, #0x40
0000000000356a2c	stp	x20, x19, [sp, #0x20]
0000000000356a30	stp	x29, x30, [sp, #0x30]
0000000000356a34	add	x29, sp, #0x30
0000000000356a38	mov	x19, x0
0000000000356a3c	ldr	d2, [x0, #0x30]
0000000000356a40	fmul	d2, d2, d0
0000000000356a44	ldr	d3, [x0, #0x18]
0000000000356a48	fadd	d2, d2, d3
0000000000356a4c	ldr	d3, [x0, #0x48]
0000000000356a50	fmul	d3, d3, d1
0000000000356a54	ldr	q4, [x0, #0x20]
0000000000356a58	fmul.2d	v0, v4, v0[0]
0000000000356a5c	ldur	q4, [x0, #0x8]
0000000000356a60	fadd.2d	v0, v0, v4
0000000000356a64	ldur	q4, [x0, #0x38]
0000000000356a68	fmul.2d	v1, v4, v1[0]
0000000000356a6c	fadd.2d	v0, v0, v1
0000000000356a70	fadd	d1, d2, d3
0000000000356a74	str	q0, [sp]
0000000000356a78	str	d1, [sp, #0x10]
0000000000356a7c	ldr	x8, [x0, #0x60]
0000000000356a80	cbz	x8, 0x356ac0
0000000000356a84	mov	x20, x1
0000000000356a88	ldp	x8, x9, [x19, #0x70]
0000000000356a8c	cmp	x8, x9
0000000000356a90	b.eq	0x356ae0
0000000000356a94	str	q0, [x8]
0000000000356a98	str	d1, [x8, #0x10]
0000000000356a9c	add	x8, x8, #0x18
0000000000356aa0	str	x8, [x19, #0x70]
0000000000356aa4	tbnz	w20, #0x0, 0x356ab0
0000000000356aa8	mov	x0, x19
0000000000356aac	bl	__ZN4SXDC15StrokeHighlightEv
0000000000356ab0	ldp	x29, x30, [sp, #0x30]
0000000000356ab4	ldp	x20, x19, [sp, #0x20]
0000000000356ab8	add	sp, sp, #0x40
0000000000356abc	ret
0000000000356ac0	ldr	x0, [x19, #0x58]
0000000000356ac4	ldr	x8, [x0]
0000000000356ac8	ldr	x1, [x8, #0x268]
0000000000356acc	mov	d1, v0[1]
0000000000356ad0	ldp	x29, x30, [sp, #0x30]
0000000000356ad4	ldp	x20, x19, [sp, #0x20]
0000000000356ad8	add	sp, sp, #0x40
0000000000356adc	br	x1
0000000000356ae0	add	x0, x19, #0x68
0000000000356ae4	mov	x1, sp
0000000000356ae8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000356aec	tbz	w20, #0x0, 0x356aa8
0000000000356af0	b	0x356ab0
```

### `SXDC::StrokeHighlight()`

- **符号原名**：`__ZN4SXDC15StrokeHighlightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000035697c	sub	sp, sp, #0x120
0000000000356980	stp	x28, x27, [sp, #0xf0]
0000000000356984	stp	x20, x19, [sp, #0x100]
0000000000356988	stp	x29, x30, [sp, #0x110]
000000000035698c	add	x29, sp, #0x110
0000000000356990	mov	x19, x0
0000000000356994	mov	x20, x0
0000000000356998	ldp	x8, x9, [x20, #0x68]!
000000000035699c	cmp	x8, x9
00000000003569a0	b.eq	0x3569fc
00000000003569a4	sub	x9, x9, x8
00000000003569a8	asr	x9, x9, #3
00000000003569ac	mov	x10, #-0x5555555555555556
00000000003569b0	movk	x10, #0xaaab
00000000003569b4	mul	x9, x9, x10
00000000003569b8	cmp	x9, #0x2
00000000003569bc	b.lo	0x3569fc
00000000003569c0	add	x0, sp, #0x8
00000000003569c4	mov	x1, x20
00000000003569c8	mov	w2, #0x0
00000000003569cc	mov	w3, #0x1
00000000003569d0	mov	w4, #0x3
00000000003569d4	mov	w5, #0x1
00000000003569d8	bl	__ZN16GraphicPrimitiveC1ERKNSt3__16vectorIN2cs15PointTemplate3DIdEENS0_9allocatorIS4_EEEENS_18PrimitiveOperationEiNS_13PrimitiveTypeEb
00000000003569dc	ldr	x0, [x19, #0x60]
00000000003569e0	ldr	x8, [x0]
00000000003569e4	ldr	x8, [x8, #0x98]
00000000003569e8	add	x1, sp, #0x8
00000000003569ec	blr	x8
00000000003569f0	add	x0, sp, #0x8
00000000003569f4	bl	__ZN16GraphicPrimitiveD2Ev
00000000003569f8	ldr	x8, [x20]
00000000003569fc	str	x8, [x19, #0x70]
0000000000356a00	ldp	x29, x30, [sp, #0x110]
0000000000356a04	ldp	x20, x19, [sp, #0x100]
0000000000356a08	ldp	x28, x27, [sp, #0xf0]
0000000000356a0c	add	sp, sp, #0x120
0000000000356a10	ret
0000000000356a14	mov	x19, x0
0000000000356a18	add	x0, sp, #0x8
0000000000356a1c	bl	__ZN16GraphicPrimitiveD2Ev
0000000000356a20	mov	x0, x19
0000000000356a24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SXDC::SXDC(Page*, CwPortBase*, cs::PointTemplate3D<double> const&, SXWhatToDraw, short, double, unsigned char)`

- **符号原名**：`__ZN4SXDCC2EP4PageP10CwPortBaseRKN2cs15PointTemplate3DIdEE12SXWhatToDrawsdh`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000003567f8	adrp	x8, 832 ; 0x696000
00000000003567fc	add	x8, x8, #0xd50
0000000000356800	add	x8, x8, #0x10
0000000000356804	str	x8, [x0]
0000000000356808	ldr	q1, [x3]
000000000035680c	stur	q1, [x0, #0x8]
0000000000356810	ldr	d1, [x3, #0x10]
0000000000356814	str	d1, [x0, #0x18]
0000000000356818	mov	x8, #0x3ff0000000000000
000000000035681c	stp	xzr, xzr, [x0, #0x30]
0000000000356820	stp	x8, xzr, [x0, #0x20]
0000000000356824	adrp	x8, 562 ; 0x588000
0000000000356828	ldr	q1, [x8, #0xd70]
000000000035682c	str	q1, [x0, #0x40]
0000000000356830	stp	x1, x2, [x0, #0x50]
0000000000356834	movi.2d	v1, #0000000000000000
0000000000356838	stp	q1, q1, [x0, #0x60]
000000000035683c	str	w4, [x0, #0x80]
0000000000356840	strh	w5, [x0, #0x84]
0000000000356844	str	d0, [x0, #0x88]
0000000000356848	strb	w6, [x0, #0x90]
000000000035684c	ret
```

### `SXDC::SXDC(Page*, CwPortBase*, cs::PointTemplate3D<double> const&, SXWhatToDraw, short, double, unsigned char)`

- **符号原名**：`__ZN4SXDCC1EP4PageP10CwPortBaseRKN2cs15PointTemplate3DIdEE12SXWhatToDrawsdh`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000356850	adrp	x8, 832 ; 0x696000
0000000000356854	add	x8, x8, #0xd50
0000000000356858	add	x8, x8, #0x10
000000000035685c	str	x8, [x0]
0000000000356860	ldr	q1, [x3]
0000000000356864	stur	q1, [x0, #0x8]
0000000000356868	ldr	d1, [x3, #0x10]
000000000035686c	str	d1, [x0, #0x18]
0000000000356870	mov	x8, #0x3ff0000000000000
0000000000356874	stp	xzr, xzr, [x0, #0x30]
0000000000356878	stp	x8, xzr, [x0, #0x20]
000000000035687c	adrp	x8, 562 ; 0x588000
0000000000356880	ldr	q1, [x8, #0xd70]
0000000000356884	str	q1, [x0, #0x40]
0000000000356888	stp	x1, x2, [x0, #0x50]
000000000035688c	movi.2d	v1, #0000000000000000
0000000000356890	stp	q1, q1, [x0, #0x60]
0000000000356894	str	w4, [x0, #0x80]
0000000000356898	strh	w5, [x0, #0x84]
000000000035689c	str	d0, [x0, #0x88]
00000000003568a0	strb	w6, [x0, #0x90]
00000000003568a4	ret
```

### `SXDC::DrawLineRel(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, bool)`

- **符号原名**：`__ZN4SXDC11DrawLineRelERKN2cs15PointTemplate3DIdEES4_b`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000001a72b0	stp	x22, x21, [sp, #-0x30]!
00000000001a72b4	stp	x20, x19, [sp, #0x10]
00000000001a72b8	stp	x29, x30, [sp, #0x20]
00000000001a72bc	add	x29, sp, #0x20
00000000001a72c0	mov	x19, x3
00000000001a72c4	mov	x20, x2
00000000001a72c8	mov	x21, x1
00000000001a72cc	mov	x22, x0
00000000001a72d0	ldp	d0, d1, [x1]
00000000001a72d4	bl	__ZN4SXDC6MoveToEdd
00000000001a72d8	ldp	d0, d1, [x21]
00000000001a72dc	ldp	d2, d3, [x20]
00000000001a72e0	fadd	d0, d0, d2
00000000001a72e4	fadd	d1, d1, d3
00000000001a72e8	mov	x0, x22
00000000001a72ec	mov	x1, x19
00000000001a72f0	ldp	x29, x30, [sp, #0x20]
00000000001a72f4	ldp	x20, x19, [sp, #0x10]
00000000001a72f8	ldp	x22, x21, [sp], #0x30
00000000001a72fc	b	__ZN4SXDC6LineToEddb
```

### `SXDC::SXDC(ObjectHighlighterBase const*, cs::PointTemplate3D<double> const&, SXWhatToDraw, short, double, unsigned char)`

- **符号原名**：`__ZN4SXDCC2EPK21ObjectHighlighterBaseRKN2cs15PointTemplate3DIdEE12SXWhatToDrawsdh`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000356758	adrp	x8, 832 ; 0x696000
000000000035675c	add	x8, x8, #0xd50
0000000000356760	add	x8, x8, #0x10
0000000000356764	str	x8, [x0]
0000000000356768	ldr	q1, [x2]
000000000035676c	stur	q1, [x0, #0x8]
0000000000356770	ldr	d1, [x2, #0x10]
0000000000356774	str	d1, [x0, #0x18]
0000000000356778	mov	x8, #0x3ff0000000000000
000000000035677c	stp	xzr, xzr, [x0, #0x30]
0000000000356780	stp	x8, xzr, [x0, #0x20]
0000000000356784	stp	xzr, xzr, [x0, #0x50]
0000000000356788	stp	x8, xzr, [x0, #0x40]
000000000035678c	stp	xzr, xzr, [x0, #0x70]
0000000000356790	stp	x1, xzr, [x0, #0x60]
0000000000356794	str	w3, [x0, #0x80]
0000000000356798	strh	w4, [x0, #0x84]
000000000035679c	str	d0, [x0, #0x88]
00000000003567a0	strb	w5, [x0, #0x90]
00000000003567a4	ret
```

### `SXDC::SXDC(ObjectHighlighterBase const*, cs::PointTemplate3D<double> const&, SXWhatToDraw, short, double, unsigned char)`

- **符号原名**：`__ZN4SXDCC1EPK21ObjectHighlighterBaseRKN2cs15PointTemplate3DIdEE12SXWhatToDrawsdh`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003567a8	adrp	x8, 832 ; 0x696000
00000000003567ac	add	x8, x8, #0xd50
00000000003567b0	add	x8, x8, #0x10
00000000003567b4	str	x8, [x0]
00000000003567b8	ldr	q1, [x2]
00000000003567bc	stur	q1, [x0, #0x8]
00000000003567c0	ldr	d1, [x2, #0x10]
00000000003567c4	str	d1, [x0, #0x18]
00000000003567c8	mov	x8, #0x3ff0000000000000
00000000003567cc	stp	xzr, xzr, [x0, #0x30]
00000000003567d0	stp	x8, xzr, [x0, #0x20]
00000000003567d4	stp	xzr, xzr, [x0, #0x50]
00000000003567d8	stp	x8, xzr, [x0, #0x40]
00000000003567dc	stp	xzr, xzr, [x0, #0x70]
00000000003567e0	stp	x1, xzr, [x0, #0x60]
00000000003567e4	str	w3, [x0, #0x80]
00000000003567e8	strh	w4, [x0, #0x84]
00000000003567ec	str	d0, [x0, #0x88]
00000000003567f0	strb	w5, [x0, #0x90]
00000000003567f4	ret
```

### `SXDC::GetFontHeight() const`

- **符号原名**：`__ZNK4SXDC13GetFontHeightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
0000000000356b5c	stp	x20, x19, [sp, #-0x20]!
0000000000356b60	stp	x29, x30, [sp, #0x10]
0000000000356b64	add	x29, sp, #0x10
0000000000356b68	ldr	x8, [x0, #0x50]
0000000000356b6c	fmov	d0, #12.00000000
0000000000356b70	cbz	x8, 0x356b98
0000000000356b74	ldr	x19, [x8, #0x2b0]
0000000000356b78	cbz	x19, 0x356b98
0000000000356b7c	ldr	x0, [x0, #0x58]
0000000000356b80	cbz	x0, 0x356b98
0000000000356b84	ldr	x8, [x0]
0000000000356b88	ldr	x8, [x8, #0x2f0]
0000000000356b8c	blr	x8
0000000000356b90	ldr	d1, [x19, #0x8]
0000000000356b94	fmul	d0, d0, d1
0000000000356b98	ldp	x29, x30, [sp, #0x10]
0000000000356b9c	ldp	x20, x19, [sp], #0x20
0000000000356ba0	ret
```

### `SXDC::~SXDC()`

- **符号原名**：`__ZN4SXDCD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000026c850	stp	x20, x19, [sp, #-0x20]!
000000000026c854	stp	x29, x30, [sp, #0x10]
000000000026c858	add	x29, sp, #0x10
000000000026c85c	mov	x19, x0
000000000026c860	adrp	x8, 1066 ; 0x696000
000000000026c864	add	x8, x8, #0xd50
000000000026c868	add	x8, x8, #0x10
000000000026c86c	str	x8, [x0]
000000000026c870	ldr	x0, [x0, #0x68]
000000000026c874	cbz	x0, 0x26c880
000000000026c878	str	x0, [x19, #0x70]
000000000026c87c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026c880	mov	x0, x19
000000000026c884	ldp	x29, x30, [sp, #0x10]
000000000026c888	ldp	x20, x19, [sp], #0x20
000000000026c88c	ret
```

### `SXDC::~SXDC()`

- **符号原名**：`__ZN4SXDCD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000026dd14	stp	x20, x19, [sp, #-0x20]!
000000000026dd18	stp	x29, x30, [sp, #0x10]
000000000026dd1c	add	x29, sp, #0x10
000000000026dd20	mov	x19, x0
000000000026dd24	adrp	x8, 1065 ; 0x696000
000000000026dd28	add	x8, x8, #0xd50
000000000026dd2c	add	x8, x8, #0x10
000000000026dd30	str	x8, [x0]
000000000026dd34	ldr	x0, [x0, #0x68]
000000000026dd38	cbz	x0, 0x26dd44
000000000026dd3c	str	x0, [x19, #0x70]
000000000026dd40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026dd44	mov	x0, x19
000000000026dd48	ldp	x29, x30, [sp, #0x10]
000000000026dd4c	ldp	x20, x19, [sp], #0x20
000000000026dd50	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `SXDC::SetTextSize(double)`

- **符号原名**：`__ZN4SXDC11SetTextSizeEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000356b34	mov	x8, x0
0000000000356b38	ldr	x0, [x0, #0x58]
0000000000356b3c	cbz	x0, 0x356b58
0000000000356b40	ldrsh	w1, [x8, #0x84]
0000000000356b44	ldr	d0, [x8, #0x88]
0000000000356b48	ldrb	w2, [x8, #0x90]
0000000000356b4c	ldr	x8, [x0]
0000000000356b50	ldr	x3, [x8, #0x2c0]
0000000000356b54	br	x3
0000000000356b58	ret
```

### `SXDC::SetPenSize(unsigned int)`

- **符号原名**：`__ZN4SXDC10SetPenSizeEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000356af4	ldr	x8, [x0, #0x60]
0000000000356af8	cbz	x8, 0x356b00
0000000000356afc	ret
0000000000356b00	ldr	x0, [x0, #0x58]
0000000000356b04	ldr	x8, [x0]
0000000000356b08	ldr	x2, [x8, #0x38]
0000000000356b0c	br	x2
```

### `SXDC::SetForeColor(CDColor const&)`

- **符号原名**：`__ZN4SXDC12SetForeColorERK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000356b10	ldr	x8, [x0, #0x60]
0000000000356b14	cbz	x8, 0x356b1c
0000000000356b18	ret
0000000000356b1c	ldr	x0, [x0, #0x58]
0000000000356b20	ldr	x8, [x0]
0000000000356b24	ldr	x2, [x8, #0x30]
0000000000356b28	br	x2
```

