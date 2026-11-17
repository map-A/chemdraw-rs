# 类反汇编规范：`ScrapTextStyle`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：3

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ScrapTextStyle::~ScrapTextStyle()` | 1229 | Complex |
| `ScrapTextStyle::ScrapTextStyle()` | 27 | Medium |
| `ScrapTextStyle::~ScrapTextStyle()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ScrapTextStyle::~ScrapTextStyle()`

- **符号原名**：`__ZN14ScrapTextStyleD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1229 行

```asm
000000000005b0f4	ret
+[NSAttributedString(NSAttributedStringChemDrawAdditions) scrapStyleElementFromAttributes:withRange:]:
000000000005b0f8	sub	sp, sp, #0x70
000000000005b0fc	stp	d9, d8, [sp, #0x10]
000000000005b100	stp	x26, x25, [sp, #0x20]
000000000005b104	stp	x24, x23, [sp, #0x30]
000000000005b108	stp	x22, x21, [sp, #0x40]
000000000005b10c	stp	x20, x19, [sp, #0x50]
000000000005b110	stp	x29, x30, [sp, #0x60]
000000000005b114	add	x29, sp, #0x60
000000000005b118	mov	x21, x4
000000000005b11c	mov	x20, x3
000000000005b120	mov	x0, x2
000000000005b124	mov	x22, x8
000000000005b128	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000005b12c	mov	x19, x0
000000000005b130	mov	x0, x22
000000000005b134	bl	__ZN14ScrapTextStyleC2Ev
000000000005b138	add	w8, w20, w21
000000000005b13c	sub	w8, w8, #0x1
000000000005b140	stp	w20, w8, [x22, #0x8]
000000000005b144	adrp	x8, 1565 ; 0x678000
000000000005b148	ldr	x8, [x8, #0x658] ; literal pool symbol address: _NSForegroundColorAttributeName
000000000005b14c	ldr	x2, [x8]
000000000005b150	mov	x0, x19
000000000005b154	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b158	mov	x29, x29
000000000005b15c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b160	mov	x20, x0
000000000005b164	cbz	x0, 0x5b17c
000000000005b168	mov	x8, sp
000000000005b16c	mov	x0, x20
000000000005b170	bl	_objc_msgSend$CDColor
000000000005b174	ldr	q0, [sp]
000000000005b178	stur	q0, [x22, #0x28]
000000000005b17c	adrp	x8, 1565 ; 0x678000
000000000005b180	ldr	x8, [x8, #0x650] ; literal pool symbol address: _NSFontAttributeName
000000000005b184	ldr	x2, [x8]
000000000005b188	mov	x0, x19
000000000005b18c	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b190	mov	x29, x29
000000000005b194	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b198	mov	x23, x0
000000000005b19c	bl	_objc_msgSend$fontFamilyType
000000000005b1a0	strh	w0, [x22, #0x18]
000000000005b1a4	mov	x0, x23
000000000005b1a8	bl	_objc_msgSend$pointSize
000000000005b1ac	adrp	x8, 1647 ; 0x6ca000
000000000005b1b0	add	x8, x8, #0xb18
000000000005b1b4	ldr	d1, [x8]
000000000005b1b8	fmul	d0, d0, d1
000000000005b1bc	str	d0, [x22, #0x20]
000000000005b1c0	adrp	x25, 1645 ; 0x6c8000
000000000005b1c4	ldr	x0, [x25, #0x848] ; Objc class ref: bad class ref
000000000005b1c8	bl	_objc_msgSend$sharedFontManager
000000000005b1cc	mov	x29, x29
000000000005b1d0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b1d4	mov	x24, x0
000000000005b1d8	ldr	d0, [x22, #0x20]
000000000005b1dc	mov	x2, x23
000000000005b1e0	bl	"_objc_msgSend$convertFont:toSize:"
000000000005b1e4	mov	x29, x29
000000000005b1e8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b1ec	mov	x21, x0
000000000005b1f0	mov	x0, x23
000000000005b1f4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b1f8	mov	x0, x24
000000000005b1fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b200	mov	x23, x21
000000000005b204	mov	x0, x21
000000000005b208	bl	_objc_msgSend$ascender
000000000005b20c	fmov	d8, d0
000000000005b210	mov	x23, x21
000000000005b214	mov	x0, x21
000000000005b218	bl	_objc_msgSend$descender
000000000005b21c	fadd	d0, d8, d0
000000000005b220	fcvtzs	w8, d0
000000000005b224	str	w8, [x22, #0x10]
000000000005b228	mov	x23, x21
000000000005b22c	mov	x0, x21
000000000005b230	bl	_objc_msgSend$ascender
000000000005b234	fcvtzs	w8, d0
000000000005b238	str	w8, [x22, #0x14]
000000000005b23c	ldr	x0, [x25, #0x848]
000000000005b240	bl	_objc_msgSend$sharedFontManager
000000000005b244	mov	x29, x29
000000000005b248	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b24c	mov	x24, x0
000000000005b250	mov	x2, x21
000000000005b254	bl	"_objc_msgSend$traitsOfFont:"
000000000005b258	mov	x23, x0
000000000005b25c	mov	x0, x24
000000000005b260	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b264	tbnz	w23, #0x0, 0x5b2a0
000000000005b268	adrp	x8, 1565 ; 0x678000
000000000005b26c	ldr	x8, [x8, #0x710] ; literal pool symbol address: _NSObliquenessAttributeName
000000000005b270	ldr	x2, [x8]
000000000005b274	mov	x0, x19
000000000005b278	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b27c	mov	x29, x29
000000000005b280	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b284	mov	x24, x0
000000000005b288	bl	_objc_msgSend$doubleValue
000000000005b28c	fmov	d8, d0
000000000005b290	mov	x0, x24
000000000005b294	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b298	fcmp	d8, #0.0
000000000005b29c	b.eq	0x5b2ac
000000000005b2a0	ldrb	w8, [x22, #0x1a]
000000000005b2a4	orr	w8, w8, #0x2
000000000005b2a8	strb	w8, [x22, #0x1a]
000000000005b2ac	tbz	w23, #0x1, 0x5b2bc
000000000005b2b0	ldrb	w8, [x22, #0x1a]
000000000005b2b4	orr	w8, w8, #0x1
000000000005b2b8	strb	w8, [x22, #0x1a]
000000000005b2bc	adrp	x8, 1565 ; 0x678000
000000000005b2c0	ldr	x8, [x8, #0x7f0] ; literal pool symbol address: _NSUnderlineStyleAttributeName
000000000005b2c4	ldr	x2, [x8]
000000000005b2c8	mov	x0, x19
000000000005b2cc	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b2d0	mov	x29, x29
000000000005b2d4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b2d8	mov	x23, x0
000000000005b2dc	bl	_objc_msgSend$intValue
000000000005b2e0	mov	x24, x0
000000000005b2e4	mov	x0, x23
000000000005b2e8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b2ec	cmp	w24, #0x1
000000000005b2f0	b.ne	0x5b300
000000000005b2f4	ldrb	w8, [x22, #0x1a]
000000000005b2f8	orr	w8, w8, #0x4
000000000005b2fc	strb	w8, [x22, #0x1a]
000000000005b300	adrp	x8, 1565 ; 0x678000
000000000005b304	ldr	x8, [x8, #0x7a0] ; literal pool symbol address: _NSStrokeWidthAttributeName
000000000005b308	ldr	x2, [x8]
000000000005b30c	mov	x0, x19
000000000005b310	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b314	mov	x29, x29
000000000005b318	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b31c	mov	x23, x0
000000000005b320	bl	_objc_msgSend$doubleValue
000000000005b324	fmov	d8, d0
000000000005b328	mov	x0, x23
000000000005b32c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b330	fmov	d0, #1.00000000
000000000005b334	fcmp	d8, d0
000000000005b338	b.le	0x5b348
000000000005b33c	ldrb	w8, [x22, #0x1a]
000000000005b340	orr	w8, w8, #0x8
000000000005b344	strb	w8, [x22, #0x1a]
000000000005b348	adrp	x24, 1565 ; 0x678000
000000000005b34c	ldr	x24, [x24, #0x788] ; literal pool symbol address: _NSShadowAttributeName
000000000005b350	ldr	x2, [x24]
000000000005b354	mov	x0, x19
000000000005b358	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b35c	mov	x29, x29
000000000005b360	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b364	mov	x23, x0
000000000005b368	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b36c	cbz	x23, 0x5b3e4
000000000005b370	ldr	x2, [x24]
000000000005b374	mov	x0, x19
000000000005b378	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b37c	mov	x29, x29
000000000005b380	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b384	mov	x23, x0
000000000005b388	bl	_objc_msgSend$shadowOffset
000000000005b38c	fcmp	d0, #0.0
000000000005b390	b.eq	0x5b3a0
000000000005b394	mov	x0, x23
000000000005b398	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b39c	b	0x5b3d8
000000000005b3a0	ldr	x2, [x24]
000000000005b3a4	mov	x0, x19
000000000005b3a8	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b3ac	mov	x29, x29
000000000005b3b0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b3b4	mov	x24, x0
000000000005b3b8	bl	_objc_msgSend$shadowOffset
000000000005b3bc	fmov	d8, d1
000000000005b3c0	mov	x0, x24
000000000005b3c4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b3c8	mov	x0, x23
000000000005b3cc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b3d0	fcmp	d8, #0.0
000000000005b3d4	b.eq	0x5b3e4
000000000005b3d8	ldrb	w8, [x22, #0x1a]
000000000005b3dc	orr	w8, w8, #0x10
000000000005b3e0	strb	w8, [x22, #0x1a]
000000000005b3e4	adrp	x2, 1622 ; 0x6b1000
000000000005b3e8	add	x2, x2, #0x98 ; Objc cfstring ref: @"bad cfstring ref"
000000000005b3ec	mov	x0, x19
000000000005b3f0	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b3f4	mov	x29, x29
000000000005b3f8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b3fc	mov	x23, x0
000000000005b400	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b404	cbz	x23, 0x5b450
000000000005b408	mov	w8, #0x60
000000000005b40c	ldrb	w9, [x22, #0x1a]
000000000005b410	orr	w8, w9, w8
000000000005b414	strb	w8, [x22, #0x1a]
000000000005b418	mov	x0, x21
000000000005b41c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b420	mov	x0, x20
000000000005b424	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b428	mov	x0, x19
000000000005b42c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b430	ldp	x29, x30, [sp, #0x60]
000000000005b434	ldp	x20, x19, [sp, #0x50]
000000000005b438	ldp	x22, x21, [sp, #0x40]
000000000005b43c	ldp	x24, x23, [sp, #0x30]
000000000005b440	ldp	x26, x25, [sp, #0x20]
000000000005b444	ldp	d9, d8, [sp, #0x10]
000000000005b448	add	sp, sp, #0x70
000000000005b44c	ret
000000000005b450	adrp	x8, 1565 ; 0x678000
000000000005b454	ldr	x8, [x8, #0x7a8] ; literal pool symbol address: _NSSuperscriptAttributeName
000000000005b458	ldr	x2, [x8]
000000000005b45c	mov	x0, x19
000000000005b460	bl	"_objc_msgSend$objectForKeyedSubscript:"
000000000005b464	mov	x29, x29
000000000005b468	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005b46c	mov	x23, x0
000000000005b470	bl	_objc_msgSend$intValue
000000000005b474	mov	x24, x0
000000000005b478	mov	x0, x23
000000000005b47c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b480	tbnz	w24, #0x1f, 0x5b490
000000000005b484	cbz	w24, 0x5b418
000000000005b488	mov	w8, #0x40
000000000005b48c	b	0x5b40c
000000000005b490	mov	w8, #0x20
000000000005b494	b	0x5b40c
000000000005b498	mov	x22, x0
000000000005b49c	mov	x0, x24
000000000005b4a0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005b4a4	b	0x5b4cc
000000000005b4a8	b	0x5b4c8
000000000005b4ac	b	0x5b4c8
000000000005b4b0	b	0x5b508
000000000005b4b4	b	0x5b4d4
000000000005b4b8	b	0x5b4c8
000000000005b4bc	b	0x5b508
000000000005b4c0	b	0x5b4f4
000000000005b4c4	b	0x5b4c8
000000000005b4c8	mov	x22, x0
000000000005b4cc	mov	x0, x23
000000000005b4d0	b	0x5b4dc
000000000005b4d4	mov	x22, x0
; ... (truncated 979 instructions)
```

### `ScrapTextStyle::ScrapTextStyle()`

- **符号原名**：`__ZN14ScrapTextStyleC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000005cd80	sub	sp, sp, #0x30
000000000005cd84	stp	x20, x19, [sp, #0x10]
000000000005cd88	stp	x29, x30, [sp, #0x20]
000000000005cd8c	add	x29, sp, #0x20
000000000005cd90	mov	x19, x0
000000000005cd94	adrp	x8, 1570 ; 0x67e000
000000000005cd98	add	x8, x8, #0x9a8
000000000005cd9c	add	x8, x8, #0x10
000000000005cda0	str	x8, [x0]
000000000005cda4	adrp	x8, 1325 ; 0x589000
000000000005cda8	ldr	d0, [x8, #0x7a0]
000000000005cdac	str	d0, [x0, #0x8]
000000000005cdb0	str	xzr, [x0, #0x20]
000000000005cdb4	add	x0, x0, #0x28
000000000005cdb8	str	xzr, [x19, #0x10]
000000000005cdbc	stur	wzr, [x19, #0x17]
000000000005cdc0	bl	__ZN7CDColorC1Ev
000000000005cdc4	mov	x0, sp
000000000005cdc8	mov	w1, #0x3
000000000005cdcc	bl	__ZN7CDColorC1E11ColorMethod
000000000005cdd0	ldr	q0, [sp]
000000000005cdd4	stur	q0, [x19, #0x28]
000000000005cdd8	mov	x0, x19
000000000005cddc	ldp	x29, x30, [sp, #0x20]
000000000005cde0	ldp	x20, x19, [sp, #0x10]
000000000005cde4	add	sp, sp, #0x30
000000000005cde8	ret
```

